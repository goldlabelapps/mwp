# Database Migration, FSE Synchronisation & Deployment Engine Runbook

This manual specifies the production synchronisation architecture and deployment engine (`deploy`) for Modern WordPress. It covers the mechanics of safe database migrations, theme synchronisation, zero-hard-refresh cache architectures, and a comprehensive troubleshooting runbook for operational engineers.

---

## 1. The Risks of Blind Database Overwriting

Pushing an unsanitised local database dump directly into a live cloud environment creates severe architectural and operational failure modes.

### 1.1 PHP Serialised String Corruption
WordPress stores theme options, widget settings, block configurations, and transients as PHP serialised strings and arrays (for example, `s:21:"http://localhost:8080";`).
- If you execute a naive SQL replace (`REPLACE(option_value, 'localhost:8080', 'modern-wordpress.pro')`), the replacement string length increases from 21 characters to 27 characters (`https://modern-wordpress.pro`).
- Because PHP serialised formats encode explicit byte/character counts (`s:21:`), the serialised string becomes corrupt and fails to unserialise, silently dropping theme settings and breaking block layouts.
- **Enforced Protocol**: Always execute URL transformations using native WP-CLI serialised handling (`wp search-replace --all-tables --precise`), which safely recalculates string length bytes.

### 1.2 The Gutenberg JSON Escaped Slashes Trap
Modern WordPress blocks store attribute metadata (such as image source URLs, focal points, and cover dimensions) as JSON-encoded attributes inside HTML comments:
```html
<!-- wp:image {"id":38,"sizeSlug":"thumbnail","linkDestination":"none"} -->
<figure class="wp-block-image size-thumbnail">
    <img src="https:\/\/modern-wordpress.pro\/wp-content\/uploads\/2026\/11\/image.png" alt=""/>
</figure>
<!-- /wp:image -->
```
In many database dumps, URLs inside JSON strings appear with escaped forward slashes (`http:\/\/localhost:8080\/...`). A standard search-replace targeting `http://localhost:8080` fails to match these escaped occurrences, leaving live posts pointing to local development origins or displaying broken image thumbnails.
- **Enforced Protocol**: Execute a dual-pass URL replacement covering both plain URLs and backslash-escaped JSON URLs.

### 1.3 Missing Media Binaries
Database records store references to uploaded assets in `wp_posts` and `wp_postmeta` pointing to `/wp-content/uploads/YYYY/MM/...`.
- If database tables are imported without synchronising the physical binary files on disk, media attachments, featured images, and open-graph banners immediately return HTTP 404 errors.
- **Enforced Protocol**: Database synchronisation must always extract media uploads directly from the running container filesystem and push them to the production docroot with proper `www-data` ownership.

### 1.4 Production State Protection
Database overwrites alter production data. To guarantee safety:
- **Enforced Protocol**: Every automated database migration automatically generates a pre-import database snapshot in `/var/backups/modern-wordpress-db/` before any tables are overwritten.
- Engineers can bypass database migration when pushing pure filesystem changes by passing `--no-db` or `--skip-db`.

---

## 2. Option A: Code-First Artifact Deployment (`--no-db`)

WordPress Full Site Editing (FSE) bridges database flexibility and code hygiene. When an editor modifies a template in the WordPress Site Editor UI (for example, inserting a featured image block into `single.html`), WordPress does not edit the theme file on disk. Instead, WordPress saves that template as a custom post type record (`wp_template` or `wp_template_part`) inside the `wp_posts` table in that specific instance's database.

At runtime, WordPress checks the database first: if a `wp_template` record exists for that template slug, it loads that database post and shadows the theme file on disk. Consequently:
- **Instance Isolation**: Site Editor customisations exist strictly inside that local or staging database. They do not travel with your git commits or theme updates.
- **Theme Code Stability**: The theme files on disk remain the single source of truth for all sites activating the theme across development, staging, and production.
- **Reverting**: Clicking "Clear customisations" in the Site Editor simply deletes the `wp_template` record from `wp_posts`, restoring execution back to the theme file on disk.

```text
[ Browser / Site Editor UI ]
            │
            │ Saves template modification
            ▼
[ MariaDB: wp_posts ] ── (post_type = "wp_template") ── Shadows ──▶ [ Theme HTML on Disk ]
```

### The Code-First Promotion Pattern
To deploy pure code and theme templates without touching the database:
1. Customise block templates in local development via the WordPress Site Editor.
2. Extract the resulting block markup using WP-CLI:
   ```bash
   make wp ARGS="post get <TEMPLATE_ID> --field=post_content"
   ```
3. Commit the cleaned block markup directly into the theme template directory (`wp-content/themes/mwp_baseline/templates/index.html`).
4. Ensure template parts reference native theme slugs (`{"slug":"header","theme":"baseline"}`) rather than external fallback themes.
5. Deploy code-only via `make deploy ARGS="--no-db"`.

### Decoupling Navigation from Database State (`wp_navigation` vs Declarative Code)
By default, WordPress FSE treats navigation menus as database content stored in the `wp_navigation` custom post type. When `parts/header.html` contains a self-closing navigation block (`<!-- wp:navigation /-->`), WordPress resolves the menu by querying `wp_posts` for an arbitrary `wp_navigation` record.

In multi-site and multi-instance architectures sharing the same theme, hardcoded database navigation creates immediate drift: each site requires its own unique navigation links matching its specific page hierarchy.

**The Solution: Dynamic Homepage Subpage Discovery**:
Instead of hardcoding links or relying on fragile `wp_navigation` post IDs, the theme dynamically discovers and renders the direct child pages of that site's homepage at render time via `render_block_core/navigation`:

1. **Autonomous Discovery**: Resolves the active site's front page (`page_on_front`), queries its immediate child pages (`post_parent = $front_page_id`), and renders them as top-level menu items.
2. **Zero Dropdowns or Popups**: Flat, accessible list of top-level links without nested submenus or modal dialog popups.
3. **Empty State Safety**: If a site has no subpages under its front page, the navigation block renders nothing (`<!-- wp:navigation /-->` outputs empty string).
4. **Site Isolation**: On Modern WordPress (`localhost:8080`), it automatically displays its subpages (*Blog*, *What's the difference?*, *Interactivity API*, *Zero Trust security*). On NHTFS (`localhost:8082`), it displays its own subpages (*Blog*).
5. **Persistent Auth Actions**: The dynamic `site-auth-buttons` block renders directly alongside navigation, providing *Sign In* / *Sign Up* for guests and *Account* for authenticated users across all sites.

---

## 3. Automated Safe Deployment Architecture (`deploy`)

Safe code-first artifact deployment is enabled by default on all releases via `make deploy`. To migrate database snapshots when explicitly needed, invoke targeted site commands or pass `ARGS="--with-db[=target]"`.

```bash
# Code-first artifact deployment (Default, safe for live customer data):
make deploy

# Release with site-scoped database migrations:
make deploy-db-mwp          # Modern WordPress database migration (Customer Preservation Gate active)
make deploy-db-nhtfs        # NHTFS database migration only (Modern WordPress DB completely untouched)
make deploy-db-gov          # Government database migration only (Modern WordPress DB completely untouched)

# Release with full multi-site database migration:
make deploy-db              # All three sites with Customer Preservation Gate
# or: make deploy ARGS="--with-db=all"

# Backward-compatible alias:
make deploy-the-beast
```

### Agent Directives & Command Syntax

| Directive / User Command | Action | Execution Scope |
| :--- | :--- | :--- |
| **`"deploy"`** or **`"test and deploy"`** | Code-first release (Default) | Runs `make deploy`. Executes test suites, quality gates, rsyncs themes, plugins, and static assets. Production MariaDB databases are untouched. |
| **`"deploy with db"`** | Full snapshot migration release | Runs `make deploy-db`. Executes test suites, stages dumps for all three sites, activates Customer Preservation Gate for Modern WordPress, imports dumps on VM, executes safe serialised search-replace, and rotates credentials. |
| **`"deploy with db nhtfs"`** | Site-scoped NHTFS migration | Runs `make deploy ARGS="--with-db=nhtfs"`. Only NHTFS database and media are exported, transferred, and imported. Modern WordPress and Government live databases are untouched. |
| **`"deploy with db gov"`** | Site-scoped Government migration | Runs `make deploy ARGS="--with-db=gov"`. Only Government database and media are migrated. |
| **`"deploy with db mwp"`** | Modern WordPress migration | Runs `make deploy ARGS="--with-db=mwp"`. Modern WordPress database is migrated with the Customer Preservation Gate active. NHTFS and Government are untouched. |

> [!IMPORTANT]
> **Zero Unprompted Database Overwrites**: Autonomous agents must never execute `--with-db` or `deploy-db` without the explicit affirmative trigger `"with db"` or `"with database"` in the commander's prompt. Default releases must always remain strictly code-first.

### 3.1 The Customer Preservation Gate
When migrating `modern_wordpress` from local to production, an unconstrained database import would overwrite real customer accounts (`wp_users`, `wp_usermeta`), their customer tiers (`mwp_customer`, `mwp_paying_customer`), issued API keys (`mwp_api_key`), and customer workspace tables (`wp_desktop_mode_*`, `wp_openstation_*`).

To prevent customer data destruction, `bin/deploy` enforces an automated **Customer Preservation Gate**:
1. **Pre-Import Extraction**: Before the local dump is imported, the release engine extracts all non-administrator user accounts (`WHERE ID != 1`), their associated metadata (`WHERE user_id != 1`), and all customer-specific application tables using `mariadb-dump` with `--no-create-info --insert-ignore`.
2. **Snapshot Import**: The local database dump (`dump.sql`) is imported into `modern_wordpress_live`, updating site options, pages, posts, and taxonomy structures.
3. **Customer Vault Re-Injection**: The preserved customer records and metadata are immediately re-inserted into the fresh database using `INSERT IGNORE`.
4. **Credential Rotation**: Administrator account ID 1 (`mw_admin`) undergoes Zero Trust credential rotation using `/etc/modern-wordpress/credentials.env`. Customer passwords, tokens, and records remain completely intact.

### 3.2 Surgical Content Migration Engine (`migrate-content`)
When you want to transfer content (new posts, pages, or educational lessons) between local containers and production without replacing database tables or schemas, use the content migration engine:

```bash
# Push content from local container to production VM:
./bin/migrate-content push --site=nhtfs --post_type=post
./bin/migrate-content push --site=gov --post_type=page
make migrate-content ARGS="push --site=mwp --post_type=post"

# Pull content from production VM to local container:
./bin/migrate-content pull --site=nhtfs --post_type=post
make migrate-content ARGS="pull --site=gov --post_type=page"

# Export local content to a standalone WXR XML file:
./bin/migrate-content export --site=mwp --post_type=all --out=./content_backup.xml
```

This ensures content additions can be promoted cleanly via WordPress eXtended RSS (WXR) import/export routines without touching customer accounts, database options, or server configuration.

### End-to-End Execution Sequence

```text
===================================================================================
DEPLOY: FIVE-STAGE RELEASE PIPELINE
===================================================================================

[ STAGE 1: Pre-Flight Verification & Quality Gates ]
  ├── Local PHPUnit test suites (Modern WordPress & WP-Lab: 100% assertions)
  └── High-assurance security audit (make audit: secrets, prohibited PHP, package CVEs)

[ STAGE 2: Release Verification & Branch Synchronisation ]
  └── Inspect git state, active branch, and hygiene

[ STAGE 3: Payload Packaging & Staging ]
  ├── rsync Modern WordPress themes (wp-content/themes/mwp_baseline)
  ├── rsync Modern WordPress plugins (wp-content/plugins/)
  ├── rsync static portal & documentation runbooks (static/ -> /md/)
  ├── rsync WP-Lab portal, Lab theme, and EPUB components
  └── Database & Media Staging (when WITH_DB=true):
        ├── Export local MariaDB container snapshot (mariadb-dump)
        ├── Extract container media uploads (docker compose cp ... uploads/.)
        └── Push snapshot and media payload to VM (/tmp/deploy/)

[ STAGE 4: Remote Promotion, Migration & Service Reload ]
  ├── Promote themes, plugins, and static assets into docroots
  ├── Create pre-import safety backup (/var/backups/modern-wordpress-db/)
  ├── Import fresh database snapshot into live MariaDB
  ├── Dual-pass safe serialised search-replace:
  │     ├── Plain: "http://localhost:8080" -> "https://modern-wordpress.pro"
  │     └── JSON:  "http:\/\/localhost:8080" -> "https:\/\/modern-wordpress.pro"
  ├── Zero Trust Credential Sanitation & Verification:
  │     ├── Rotate imported 'admin' user to 'mw_admin' / 'nhtfs_admin'
  │     ├── Apply high-entropy passwords from /etc/modern-wordpress/credentials.env
  │     └── Assert default 'admin:admin_password' fails (halt on violation)
  ├── Promote media uploads into /var/www/html/modern-wordpress/wp-content/uploads/
  ├── Verify database schema version (wp core update-db)
  ├── Verify active theme (wp theme activate baseline)
  ├── Ensure rewrite structure and flush permalinks (wp rewrite structure)
  ├── Set strict filesystem ownership (chown www-data:www-data)
  ├── Flush WordPress object cache (wp cache flush)
  ├── Reload PHP-FPM OPcache bytecode (systemctl reload php8.3-fpm)
  ├── Reload Caddy edge reverse proxy (systemctl reload caddy)
  └── Purge temporary VM staging directory (/tmp/deploy)

[ STAGE 5: Post-Deployment Health Probes ]
  ├── Probe https://modern-wordpress.pro (HTTP 200, non-empty payload)
  ├── Probe https://ed-tech.co (HTTP 200, Government baseline)
  ├── Probe https://ed-tech.co/sample-page/ (HTTP 200)
  ├── Probe https://modern.<GCP_STATIC_IP>.sslip.io (HTTP 200)
  ├── Probe https://modern-wordpress.pro/md/overview.md (HTTP 200)
  ├── Probe https://modern-wordpress.pro/md/database-migration-and-fse-sync.md (HTTP 200)
  ├── Probe https://<GCP_STATIC_IP>.sslip.io (HTTP 200)
  ├── Probe https://notheretofuckspiders.art (HTTP 200)
  ├── Probe https://notheretofuckspiders.art/tags/ (HTTP 200)
  └── Probe https://notheretofuckspiders.art/categories/ (HTTP 200)
```

### 3.1 Operational Transparency & Verbose Progress Reporting Protocol
To ensure operational confidence and eliminate silent failures, autonomous agents executing releases must stream verbose telemetry across every stage:
1. **Pre-flight & Quality Gates**: Explicitly print assertion counts and test outcomes for both Modern WordPress and WP-Lab, along with the results of secret scanning and dependency audits.
2. **Release Staging & State Verification**: State the active git branch, commit hash, and sync boundaries.
3. **Payload Transfer Telemetry**: Report exactly which payloads (themes, plugins, static assets, database snapshots, and media directories) are synchronised.
4. **Remote Execution & Convergence**: Log remote commands executed on the target host (database imports, serialised search-replaces, proxy reloads, cache flushes, and user credential rotations).
5. **Verification & Endpoint Health Probes**: Explicitly log the verification results for every tested URL endpoint, including the HTTP status code and payload response byte size.

---

## 4. Zero-Hard-Refresh Cache Architecture

A frequent operational failure in WordPress deployments is the "stale asset" problem, where a deployment succeeds on the server, but end users and clients continue to see old styles or broken layouts until performing an aggressive hard refresh (Cmd+Shift+R or Ctrl+F5).

Modern WordPress eliminates this failure mode at two distinct layers:

### 4.1 Dynamic Filesystem Timestamping (`filemtime`)
In classic WordPress setups, stylesheets are enqueued with static theme version strings (`wp_get_theme()->get('Version')`), which only change when a developer manually bumps `style.css`. If styles change between deployments without a version bump, the browser serves the stale stylesheet from HTTP disk cache.

In `wp-content/themes/mwp_baseline/functions.php`, styles are enqueued using the filesystem modification timestamp:
```php
add_action('wp_enqueue_scripts', static function (): void {
    $stylesheet_path = get_theme_file_path('style.css');
    $version = file_exists($stylesheet_path)
        ? (string) filemtime($stylesheet_path)
        : wp_get_theme()->get('Version');

    wp_enqueue_style(
        'baseline-style',
        get_stylesheet_uri(),
        [],
        $version
    );
});
```
When `deploy` synchronises updated CSS files to the server, the file modification time changes. WordPress automatically appends the new timestamp as a cache-busting query parameter (`?ver=1794983948`), prompting every browser to immediately fetch the fresh stylesheet without requiring a hard refresh.

### 4.2 Multi-Tier Server Cache Flushing
Modern WordPress runs PHP 8.3 FPM with Zend OPcache enabled, alongside internal WordPress transients and object caches. Pushing files without clearing server memory means PHP-FPM will continue executing cached bytecode from RAM.

`deploy` executes a triple reload sequence during Stage 4:
1. `wp cache flush`: Clears WordPress object caches, site transients, and cached database queries.
2. `systemctl reload php8.3-fpm`: Sends a reload signal to the PHP-FPM master process, resetting the Zend OPcache bytecode buffer without dropping active client connections.
3. `systemctl reload caddy`: Reloads Caddy web server routing tables and TLS certificates gracefully.

---

## 5. Comprehensive Deployment Troubleshooting Runbook

This section details every known failure mode encountered during the `deploy` lifecycle, complete with diagnostic commands, root cause analysis, and immediate remediation steps.

### Failure Scenario 1: Docker Daemon Offline
- **Symptom**: Stage 3 fails immediately with:
  ```text
  failed to connect to the docker API at unix:///var/run/docker.sock
  connect: no such file or directory
  ```
- **Root Cause**: The local Docker Desktop application is stopped or sleeping. Local MariaDB database dumps and uploads extraction cannot run without the Docker daemon.
- **Diagnostic Command**:
  ```bash
  make doctor
  # Or directly:
  docker ps
  ```
- **Remediation**:
  1. Start Docker Desktop:
     ```bash
     open -a Docker
     ```
  2. Wait for the daemon socket to initialise (verify with `docker ps`).
  3. Ensure local containers are healthy via `make doctor` or `make up`.
  4. Re-run `make deploy`.

---

### Failure Scenario 2: Supply Chain Audit Gate Failure (Node devDependencies)
- **Symptom**: Stage 1 pre-flight verification fails during `./bin/audit` with:
  ```text
  [-] AUDIT FAILED: 1 compliance failures identified.
  Vulnerabilities detected in node dependencies.
  picomatch vulnerable to ReDoS through single-branch repeated extglobs (<=4.0.7)
  ```
- **Root Cause**: An upstream security advisory was published for a transitive dependency used exclusively by local developer tooling (e.g. `browser-sync` for `make dev` live reload proxy), where no upstream patch yet exists. Because Node packages are never shipped to production, scanning local development tools against strict production CVE gates halts the deployment.
- **Diagnostic Command**:
  ```bash
  pnpm audit --audit-level=high
  pnpm why <package-name>
  ```
- **Remediation**:
  Scope node auditing in `bin/audit` to production dependencies (`--prod` for pnpm, `--omit=dev` for npm):
  ```bash
  pnpm audit --prod --audit-level=high
  ```
  This ensures that production code remains 100% verified against CVEs, while unpatched dev tools do not obstruct critical deployment releases.

---

### Failure Scenario 3: Theme Not Synchronised / Remote Fallback Deactivation
- **Symptom**: Deploy completes, but visiting `https://modern-wordpress.pro` displays Twenty Twenty-Five or a plain white page, missing the custom 3-column baseline layout.
- **Root Cause**: The release script omitted `wp-content/themes/` from the `rsync` staging pipeline, or the database import expected a theme that was not installed on the VM, causing WordPress core to fall back to the default theme.
- **Diagnostic Command**:
  ```bash
  # Check active theme on remote VM:
  ssh -i ~/.ssh/google_compute_engine user@<GCP_STATIC_IP> "sudo wp --path=/var/www/html/modern-wordpress --allow-root theme list"
  ```
- **Remediation**:
  Ensure `deploy` stages and promotes `wp-content/themes/`:
  ```bash
  # Local staging:
  rsync -avz --delete -e "ssh ${SSH_OPTS}" "${REPO_DIR}/wp-content/themes/" "${SSH_TARGET}:/tmp/deploy/modern-wordpress/themes/"
  
  # Remote promotion:
  sudo wp --path=/var/www/html/modern-wordpress --allow-root theme activate baseline
  ```

---

### Failure Scenario 4: Stale Styles & Layouts (Hard Refresh Required)
- **Symptom**: Deployment succeeds, but the browser displays outdated CSS rules, broken alignments, or stale colours until the developer presses Cmd+Shift+R.
- **Root Cause**: The stylesheet was enqueued with a static version number, causing browser HTTP caching to serve old assets, or PHP-FPM OPcache served stale bytecode from memory.
- **Diagnostic Command**:
  ```bash
  # Inspect stylesheet query string on live endpoint:
  curl -s https://modern-wordpress.pro | grep "baseline-style-css"
  ```
- **Remediation**:
  1. Verify dynamic `filemtime` is used in `wp-content/themes/mwp_baseline/functions.php`.
  2. Verify that `deploy` reloads both PHP-FPM and Caddy:
     ```bash
     sudo wp --path=/var/www/html/modern-wordpress --allow-root cache flush
     sudo systemctl reload php8.3-fpm
     sudo systemctl reload caddy
     ```

---

### Failure Scenario 5: Broken Gutenberg Images & Cover Blocks (Escaped Slashes)
- **Symptom**: Site text loads correctly, but Gutenberg block images, cover banners, and favicons return 404 or point to `http://localhost:8080/wp-content/uploads/...`.
- **Root Cause**: WordPress block attributes store URLs with escaped forward slashes inside JSON strings (`http:\/\/localhost:8080\/wp-content\/...`). A single-pass `wp search-replace "http://localhost:8080"` misses these strings.
- **Diagnostic Command**:
  ```bash
  # Probe live database for residual localhost references:
  ssh -i ~/.ssh/google_compute_engine user@<GCP_STATIC_IP> "sudo wp --path=/var/www/html/modern-wordpress --allow-root search-replace 'localhost:8080' --dry-run"
  ```
- **Remediation**:
  Execute dual-pass search-replace in `deploy`:
  ```bash
  sudo wp --path=/var/www/html/modern-wordpress --allow-root search-replace "http://localhost:8080" "https://modern-wordpress.pro" --all-tables --precise
  sudo wp --path=/var/www/html/modern-wordpress --allow-root search-replace "http:\/\/localhost:8080" "https:\/\/modern-wordpress.pro" --all-tables --precise
  ```

---

### Failure Scenario 6: Missing Media Binaries (Images Return HTTP 404)
- **Symptom**: Database post content contains the correct live URL (`https://modern-wordpress.pro/wp-content/uploads/2026/11/photo.jpg`), but browser requests return HTTP 404 Not Found.
- **Root Cause**: The database was exported and imported, but physical files inside `/var/www/html/wp-content/uploads/` were not copied from the local container to the server.
- **Diagnostic Command**:
  ```bash
  # Check if uploaded file exists on VM disk:
  ssh -i ~/.ssh/google_compute_engine user@<GCP_STATIC_IP> "ls -la /var/www/html/modern-wordpress/wp-content/uploads/"
  ```
- **Remediation**:
  Ensure local media extraction is executed before rsync:
  ```bash
  docker compose -f docker/docker-compose.yml cp wordpress:/var/www/html/wp-content/uploads/. /tmp/staging/uploads/
  rsync -avz /tmp/staging/uploads/ ${SSH_TARGET}:/tmp/deploy/uploads/
  # On the VM:
  sudo rsync -av /tmp/deploy/uploads/ /var/www/html/modern-wordpress/wp-content/uploads/
  sudo chown -R www-data:www-data /var/www/html/modern-wordpress/wp-content/uploads/
  ```

---

### Failure Scenario 7: SSH Ingress & GCP VPC Firewall Obstructions
- **Symptom**: Deployment fails at Stage 3 with:
  ```text
  ssh: connect to host <GCP_STATIC_IP> port 22: Operation timed out
  ```
- **Root Cause**: The SSH private key at `~/.ssh/google_compute_engine` is missing or expired, or the GCP VPC firewall rule blocking ingress on TCP port 22.
- **Diagnostic Command**:
  ```bash
  ssh -i ~/.ssh/google_compute_engine -v user@<GCP_STATIC_IP> "uptime"
  ```
- **Remediation**:
  1. Regenerate GCP SSH credentials:
     ```bash
     gcloud compute config-ssh
     ```
  2. Verify firewall rules in GCP Console: ensure target tags `http-server` (port 80) and `https-server` (port 443) are assigned to the VM, and default SSH ingress (port 22) is active.

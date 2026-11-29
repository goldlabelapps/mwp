# Multi-Site Architecture & Site Provisioning Runbook

This runbook defines the architecture and operational procedure for provisioning isolated WordPress sites within the Modern WordPress container topology.

---

## 1. Architectural Philosophy: Isolated Containers vs WordPress Multisite

WordPress historically offers a built-in "Multisite" network mode that shares a single PHP runtime and database schema, relying on prefixed tables (`wp_2_posts`, `wp_2_options`) and internal routing tables (`wp_blogs`, `wp_site`). While suitable for unified blogging networks, traditional WordPress Multisite introduces distinct architectural drawbacks in high-assurance engineering environments:

1. **Shared Failure Domain**: A fatal PHP error, infinite loop, or crashed worker in one subsite immediately degrades all other sites in the network.
2. **Database Contention & Security Boundary Collapses**: Leaked credentials or SQL vulnerabilities in a single plugin expose data across every tenant in the shared database.
3. **Configuration Chod**: Multisite alters core option lookups, rewrites plugin initialization hooks, and disables standard theme activation flows.

Modern WordPress replaces this legacy approach with an **isolated container topology**. Each site operates as an independent WordPress application server with dedicated ingress ports, isolated MariaDB databases, and distinct persistent volumes, while sharing version-controlled themes and plugins directly from the host filesystem.

---

## 2. Ingress & Port Topology

The local development stack orchestrates multiple isolated services bound to dedicated ports:

| Service | Local Port | Production Host | Database | Primary Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Static Portal (Caddy)** | `8000` | `modern-wordpress.pro/md/` | N/A | High-speed static asset server and technical runbook browser (`/md/`) |
| **Modern WordPress** | `8080` | `modern-wordpress.pro` | `modern_wordpress` / `modern_wordpress_live` | Primary engineering laboratory and published lesson archive |
| **Government** | `8081` | `ed-tech.co` | `wpgovernment` / `wpgovernment_live` | Baseline public-sector evaluation site with out-of-the-box defaults |
| **Not Here To Fuck Spiders** | `8082` | `notheretofuckspiders.art` | `wpnotheretofuckspiders` / `notheretofuckspiders_live` | Cyber-noir brutalist storytelling laboratory (`nhtfs`) |
| **Mailpit Web UI** | `8025` | N/A | N/A | Local SMTP inbox inspection and transactional email capture (SMTP on `1025`) |
| **MariaDB 10.11** | `3307` | Localhost (VM) | Multiple | Centralised relational database container with segregated schemas |

---

## 3. The "create new site" Automation Harness

Site provisioning is codified into a single deterministic command:

```bash
make create-site ARGS="--name=government --port=8081 --title=Government"
```

Or executed directly via the provisioning binary:

```bash
./bin/create-new-site \
  --name=government \
  --title="Government" \
  --port=8081 \
  --theme=baseline \
  --plugins=mwp-core
```

### Provisioning Sequence

1. **Schema Provisioning**: Connects to the MariaDB container (`modern-wordpress-db`), creates the target schema (`wpgovernment`) with `utf8mb4_unicode_ci` encoding, and grants full privileges to `modern_wordpress_user`.
2. **Service Orchestration**: Starts the dedicated application server (`wordpress_government`) and CLI companion (`wp-cli-government`) via Docker Compose.
3. **Core Installation**: Detects installation state. If uninstalled, executes `wp core install` with configured administrative credentials and URL.
4. **Theme Activation**: Activates the requested Full Site Editing theme (`baseline`).
5. **Clean Permalinks**: Hard-configures the standard REST-compliant permalink structure (`/%postname%/`).
6. **Plugin Activation**: Activates required plugins, specifically Modern WordPress Core (`mwp-core`).
7. **Health Probe**: Executes an immediate HTTP probe against the local endpoint to verify an HTTP 200 response.

---

## 4. The Out-of-the-Box Invariant

When evaluating themes and architectural baselines, developers need to observe WordPress precisely as delivered out of the box. 

Unlike the primary Modern WordPress laboratory (`8080`), which seeds extensive curriculum lessons and taxonomies, newly provisioned evaluation sites like **Government** (`8081`) preserve standard core fixtures:

- The default **Hello world!** post (`/hello-world/`).
- The default **Sample Page** (`/sample-page/`).
- The default **Uncategorized** category.

This guarantees that the Baseline block theme (`wp-content/themes/mwp_baseline`), its Full Site Editing templates, CSS resets, and frosted header components can be inspected against standard WordPress core markup without interference from synthetic database fixtures.

---

## 5. WP-CLI Management Across Sites

Management commands can be dispatched to specific sites using targeted Makefile commands:

```bash
# Check plugins on Government site (8081)
make wp-gov ARGS="plugin list"

# Check active theme on Government site (8081)
make wp-gov ARGS="theme list"

# Query posts on Government site (8081)
make wp-gov ARGS="post list"

# Query primary laboratory site (8080)
make wp ARGS="post list"

# Query NHTFS storytelling site (8082)
make wp-nhtfs ARGS="post list"
```

---

## 6. Security & Credential Hygiene

In alignment with Zero Trust standards:
- All database passwords and keys remain container-internal.
- Ingress ports `8080`, `8081`, and `8082` are restricted to local loopback bindings during development.
- Production deployments map isolated domains via Caddy reverse proxies with automated TLS certificate management.

---

## 7. Canonical Runbook: Provisioning a New Site Across the Fleet

To spin up a new isolated site deterministically (such as `mysite` on port `8085`), execute this 6-step procedure:

### Step 1: Scaffold the Theme
Create the new block theme under `wp-content/themes/<theme_slug>`:
1. `style.css`: Theme metadata, text-domain, strict resets (<2KB), and WCAG 2.2 AA focus indicators.
2. `theme.json`: FSE schema v3 design tokens, typography, and palette.
3. `functions.php`: Strict types (`declare(strict_types=1);`), theme supports, and presentation asset hooks.
4. `templates/` and `parts/`: FSE block templates (`front-page.html`, `index.html`, `single.html`, `page.html`, `header.html`, `footer.html`).

### Step 2: Register Container Topology
Update `docker/docker-compose.yml`:
1. Mount the new theme across all WordPress application servers and WP-CLI containers:
   `- ../wp-content/themes/<theme_slug>:/var/www/html/wp-content/themes/<theme_slug>`
2. Define the dedicated application container `wordpress_<slug>` with port mapping (e.g. `8083:80`), database target (`wp<slug>`), and named volume (`wp_<slug>_data`).
3. Define the companion CLI container `wp-cli-<slug>`.
4. Register the new volume under top-level `volumes:`.

### Step 3: Register Makefile Ingress
Add the WP-CLI command shortcut to `Makefile`:
```makefile
wp-<slug>: ## Execute WP-CLI command on <Title> site
	@if [ -f "$(COMPOSE_FILE)" ]; then \
		if $(DOCKER_COMPOSE) ps --status running -q wp-cli-<slug> 2>/dev/null | grep -q .; then \
			$(DOCKER_COMPOSE) exec wp-cli-<slug> wp $(ARGS); \
		else \
			$(DOCKER_COMPOSE) run --rm --entrypoint wp wp-cli-<slug> $(ARGS); \
		fi; \
	fi
```

### Step 4: Automate Provisioning via CLI
Enhance `bin/create-new-site` to recognise the site slug, assign default ingress ports, and default plugins. Execute local provisioning:
```bash
./bin/create-new-site --name=<slug> --title="<Title>"
```
This idempotently creates the MariaDB schema, launches the container pair, installs WordPress core, activates the theme, sets REST permalinks (`/%postname%/`), and probes the endpoint.

### Step 5: Production VM Provisioning & Caddy Edge Ingress
1. Create the webroot `/var/www/html/<slug>` on the production VM.
2. Provision the production database `wp<slug>_live` in MariaDB and grant privileges to `wplab_user`.
3. Configure `/var/www/html/<slug>/wp-config.php` with dynamic sslip.io and subdomain resolution.
4. Install WordPress core using `wp core install`.
5. Add reverse proxy block to `/etc/caddy/Caddyfile` and `docker/caddy/Caddyfile`:
   ```caddy
   <subdomain>.modern-wordpress.pro, <subdomain>.34.16.50.74.sslip.io {
       root * /var/www/html/<slug>
       encode gzip zstd
       php_fastcgi unix//run/php/php8.3-fpm.sock
       file_server
       header {
           Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
           X-Content-Type-Options "nosniff"
           X-Frame-Options "SAMEORIGIN"
           Referrer-Policy "strict-origin-when-cross-origin"
       }
   }
   ```
6. Update `bin/deploy` to synchronise themes, plugins, and static assets to `/var/www/html/<slug>`, flush cache, and probe health.

### Step 6: DNS Subdomain Mapping
Add the DNS record at your authoritative DNS provider (Cloudflare or GoDaddy):
- **Type**: `A`
- **Name**: `<subdomain>` (e.g. `gov`)
- **Target**: `34.16.50.74`
- **Proxy Status**: DNS only (or Full/Strict TLS in Cloudflare).

Caddy automatically provisions and binds a valid Let's Encrypt TLS certificate upon the first HTTPS request.

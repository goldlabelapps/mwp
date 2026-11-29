# Safe Plugin Lifecycle & Update Engineering Runbook

This runbook establishes the production engineering standard for managing, auditing, and updating WordPress plugins within Modern WordPress. It details the risks of updating in live production dashboards, the architectural five-stage safe update pipeline, Composer-managed dependency governance, and automated rollback protocols.

---

## 1. The Anti-Pattern: Updating in Production Dashboards

Clicking "Update Now" in a live production WordPress admin dashboard (`/wp-admin/plugins.php`) is an anti-pattern in professional software engineering.

### 1.1 The White Screen of Death (WSOD)
When an update runs via the web server (Apache/PHP-FPM):
- The process runs under web request timeouts (typically 30 to 60 seconds). If package extraction or network retrieval stalls, the script halts mid-execution.
- The file system is left in a corrupted intermediate state. WordPress enters a persistent maintenance mode (`.maintenance` file remains in root), locking out visitors and administrators.
- If the new plugin release contains a fatal error, an unhandled exception on PHP 8.2+, or an incompatible database migration, the site crashes immediately with zero automated recovery.

### 1.2 Destructive Database Migrations
Many commercial and directory plugins execute implicit database schema updates when activated or upgraded. If an update alters table columns or serialized transients without an automated database snapshot, rolling back the files on disk leaves the database schema desynchronised and permanently broken.

### 1.3 Supply Chain & Malware Infiltration
Third-party plugin accounts on public repositories are occasionally compromised or acquired by malicious actors who push obfuscated tracking scripts or backdoors disguised as routine updates. Upgrading without automated diffing, changelog reviews, and vulnerability scanning introduces critical vulnerabilities into production.

---

## 2. Dependency Architecture: Code-Managed vs Runtime-Managed

Modern WordPress strictly bifurcates plugins into two categories:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        Plugin Governance Model                         │
├───────────────────────────────────┬────────────────────────────────────┤
│ Custom & Bespoke Plugins          │ Third-Party Ecosystem Plugins      │
│ (mwp-core, mwp-customers)         │ (Public Repository / Commercial)   │
├───────────────────────────────────┼────────────────────────────────────┤
│ • Git version-controlled          │ • Declarative dependency in        │
│ • PSR-4 autoloaded via Composer   │   composer.json via wpackagist     │
│ • Strict typing (declare strict)  │ • Strict version lock in           │
│ • Unit tested with PHPUnit        │   composer.lock                    │
│ • Never updated via WP-Admin      │ • Validated by composer audit      │
└───────────────────────────────────┴────────────────────────────────────┘
```

By declaring third-party plugins as Composer dependencies (or managing them deterministically in code), plugin versions become immutable build artifacts. Nothing changes in production without passing through version control and automated verification.

---

## 3. The Five-Stage Safe Update Pipeline

To ensure zero downtime and prevent regressions, all updates must traverse the five-stage update pipeline:

```text
  [ Stage 1: Pre-Flight Audit ]
           │
           │ Changelog & CVE Scan
           ▼
  [ Stage 2: Staging Reproduction ]
           │
           │ Fresh Database & Media Mirror
           ▼
  [ Stage 3: Automated Verification ]
           │
           │ Static Checks (PHPStan) + Playwright E2E
           ▼
  [ Stage 4: Snapshot & Deployment Gate ]
           │
           │ Snapshot DB + Maintenance Mode + WP-CLI Update
           ▼
  [ Stage 5: Synthetic Smoke Probing & Rapid Rollback ]
```

### Stage 1: Pre-Flight Audit & Advisory Review
Before initiating any plugin update:
1. **Inspect Changelogs**: Review release notes for breaking changes, deprecated hooks, schema adjustments, and minimum PHP requirements.
2. **Security Vulnerability Scan**: Query national vulnerability databases and run security checks:
   ```bash
   make audit
   ```
3. **PHP 8.2+ Compatibility**: Ensure the new release does not rely on dynamic properties or untyped parameters deprecated in modern PHP.

### Stage 2: Local & Staging Environment Reproduction
Never test updates on production first.
1. Pull the latest production database snapshot and media into the local containerised environment:
   ```bash
   make up
   ```
2. Create a dedicated git feature branch:
   ```bash
   git checkout -b chore/update-<plugin-slug>-to-v<version>
   ```

### Stage 3: Automated Verification & Health Checks
Run the verification suite to ensure behavioural equivalence:
1. **System Health**: Verify container states and runtime diagnostics:
   ```bash
   make doctor
   ```
2. **Automated Unit Tests**: Execute PHPUnit test suites:
   ```bash
   make test
   ```
3. **Coding Standards & Static Analysis**: Confirm strict compliance:
   ```bash
   make lint
   ```
4. **End-to-End Verification**: Run headless browser tests to verify critical paths (authentication, navigation, form submissions, and WCAG 2.2 AA accessibility):
   ```bash
   make test-e2e
   ```
5. **Log Inspection**: Inspect `wp-content/debug.log` to confirm no warnings, notices, or deprecated calls were triggered.

### Stage 4: Snapshot & Deployment Gate
When applying updates via the deployment pipeline (`deploy`) or WP-CLI:
1. **Capture Pre-Update Database Snapshot**:
   ```bash
   make wp ARGS="db export /var/www/html/backup-pre-update-$(date +%Y%m%d%H%M%S).sql"
   ```
2. **Activate Maintenance Mode**:
   ```bash
   make wp ARGS="maintenance-mode activate"
   ```
3. **Execute Targeted Update**:
   Update only the specific target plugin rather than executing broad unverified sweeps:
   ```bash
   make wp ARGS="plugin update <plugin-slug>"
   ```
4. **Trigger Database Upgrades**:
   ```bash
   make wp ARGS="core update-db"
   ```
5. **Purge Caches & Transients**:
   Prevent stale cache objects and template transients from serving corrupted state:
   ```bash
   make wp ARGS="cache flush"
   make wp ARGS="transient delete --all"
   ```
6. **Deactivate Maintenance Mode**:
   ```bash
   make wp ARGS="maintenance-mode deactivate"
   ```

### Stage 5: Synthetic Smoke Probing & Rapid Rollback
1. **Probe HTTP Ingress Endpoints**: Validate that public endpoints, REST routes, and admin login return HTTP 200 responses with valid content.
2. **Rapid Rollback Protocol**: If any smoke probe fails:
   - Restore the pre-update database snapshot:
     ```bash
     make wp ARGS="db import /var/www/html/backup-pre-update-*.sql"
     ```
   - Roll back the code artifact or revert the plugin version.
   - Deactivate maintenance mode.

---

## 4. Standard Operational WP-CLI Recipes

All environment interactions are dispatched using the unified `Makefile` interface:

### 4.1 Check Available Updates Without Modifying State
```bash
# Check plugin updates
make wp ARGS="plugin list --update=available"

# Check theme updates
make wp ARGS="theme list --update=available"

# Check core update status
make wp ARGS="core check-update"
```

### 4.2 Safe Single-Plugin Update Execution
```bash
# 1. Export database snapshot
make wp ARGS="db export /var/www/html/pre-plugin-update.sql"

# 2. Update the target plugin
make wp ARGS="plugin update <plugin-slug>"

# 3. Flush transient cache
make wp ARGS="cache flush"
```

### 4.3 Emergency Rescue from Corrupted Updates
If an update stalls or leaves a site locked:
```bash
# Force deactivation of maintenance mode
make wp ARGS="maintenance-mode deactivate"

# Check for stuck .maintenance file directly
docker compose -f docker/docker-compose.yml exec wordpress rm -f /var/www/html/.maintenance

# Deactivate offending plugin immediately
make wp ARGS="plugin deactivate <plugin-slug>"
```

---

## 5. Bespoke Plugins Invariant (`mwp-core` & `mwp-customers`)

Custom plugins authored for Modern WordPress reside directly in `wp-content/plugins/` and adhere strictly to these engineering constraints:

### 5.1 Bespoke Plugin Roster
- **`mwp-core`**: The foundational client runtime engine. Implements the unified administrative settings portal (`/wp-admin/admin.php?page=modern-wordpress-settings`), Resend transactional email routing (`MailService`), and client-side licence verification with 24-hour transient caching (`ApiKeyService`).
- **`mwp-customers`**: The server-side customer and licensing authority. Governs customer roles (`mwp_customer` and `mwp_paying_customer`), automagic CSPRNG API key issuance (`mwp_live_<hex>`), user profile admin integration, fair usage compliance tracking, and public REST validation endpoints (`POST /wp-json/mwp/v1/validate-key`).

### 5.2 Architectural Rules
- Every PHP file must lead with `declare(strict_types=1);`.
- Use PSR-4 modular service architectures managed via Composer with fallback SPL autoloaders for isolated testing.
- Bespoke plugins must never be updated or overwritten by the public WordPress.org plugin directory.
- All code changes must be introduced strictly via Git commits, peer-reviewed pull requests, and automated continuous integration.
- Full test coverage required: all services and controllers must be validated via `composer test` and audited via `make audit` prior to release.

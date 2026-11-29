# Monorepo Topology & Cross-Subdomain Security Architecture

This document specifies the architectural topology, cross-subdomain security boundaries, and supply chain controls for managing multiple WordPress properties (such as `modern-wordpress.pro` and `learn.modern-wordpress.pro`) within a single unified monorepo.

---

## 1. Architectural Topology: Code Unification vs Runtime Isolation

```text
================================================================================
SOURCE LAYER (Unified Git Monorepo)
================================================================================
modern-wordpress/
├── Makefile                       <-- Unified command interface & verification
├── composer.json                  <-- Shared PHP tooling (PHPStan, WPCS, PHPUnit)
├── package.json                   <-- Shared JS tooling (Playwright, ESLint)
│
├── packages/                      <-- Reusable internal packages
│   ├── modern-theme/              <-- Full Site Editing block theme (theme.json v3)
│   ├── plugin-core/               <-- Shared PSR-4 engine (auth, logging, security)
│   └── plugin-lms-bridge/         <-- Learning management logic & course APIs
│
└── sites/                         <-- Per-site configuration & runtime boundaries
    ├── portal/                    <-- modern-wordpress.pro (Documentation & landing)
    └── learn/                     <-- learn.modern-wordpress.pro (LMS & course app)

================================================================================
DEPLOYMENT & RUNTIME LAYER (Isolated Production Containers)
================================================================================
[ Reverse Proxy / Caddy or Nginx (TLS Termination) ]
       │                                     │
       │ https://modern-wordpress.pro        │ https://learn.modern-wordpress.pro
       ▼                                     ▼
[ Container: portal-wp ]              [ Container: learn-wp ]
  ├── Docroot: /var/www/html/portal     ├── Docroot: /var/www/html/learn
  ├── PHP-FPM Pool                      ├── PHP-FPM Pool
  ├── Isolated WP Salts                 ├── Isolated WP Salts
  ▼                                     ▼
[ Network: portal-net ]               [ Network: learn-net ]
  ├── Container: portal-db (MariaDB)    ├── Container: learn-db (MariaDB)
  └── Container: portal-redis           └── Container: learn-redis
```

A monorepo provides a single source of truth for packages, tests, and agent directives. However, running these properties as a single shared WordPress Multisite (WPMU) runtime creates catastrophic security and operational failure modes. Production deployments must keep container runtimes, databases, and networks strictly separated.

---

## 2. Cross-Subdomain Security Threat Model

Deploying services on adjacent subdomains under the same apex domain (`modern-wordpress.pro`) exposes applications to specific cross-subdomain attacks unless strict isolation is configured.

### Vector 1: Cross-Subdomain Cookie & Session Hijacking
By default, cookies set without an explicit domain attribute are bound to the host that issued them. However:
- If a plugin or misconfigured server directive issues session or auth cookies with `Domain=.modern-wordpress.pro`, those cookies become readable by scripts and HTTP requests across all subdomains.
- An arbitrary file upload or Cross-Site Scripting (XSS) vulnerability on `learn.modern-wordpress.pro` could therefore harvest administrative session tokens belonging to `modern-wordpress.pro`.

**Enforced Mitigation**:
1. Never set the cookie domain wildcard (`.modern-wordpress.pro`).
2. Bind cookies strictly to the full Fully Qualified Domain Name (FQDN) in `wp-config.php`:
   ```php
   // sites/portal/wp-config.php
   define('COOKIE_DOMAIN', 'modern-wordpress.pro');

   // sites/learn/wp-config.php
   define('COOKIE_DOMAIN', 'learn.modern-wordpress.pro');
   ```
3. Enforce `HttpOnly`, `Secure`, and `SameSite=Lax` (or `SameSite=Strict`) on all authentication cookies.

---

### Vector 2: Cryptographic Salt & Nonce Collisions
WordPress uses cryptographic salt strings (`AUTH_KEY`, `SECURE_AUTH_SALT`, `NONCE_KEY`, `NONCE_SALT`) to generate password hashes and cross-site request forgery (CSRF) nonces.

If multiple sites share the same codebase without independent salt configuration:
- An administrative nonce generated on `learn.modern-wordpress.pro` could remain valid if replayed against an identical action hook on `modern-wordpress.pro`.
- A compromised database credential on one instance allows pre-computed offline hash attacks against users across the other domain.

**Enforced Mitigation**:
- Every site declared in `sites/` must generate completely distinct, high-entropy salts fetched independently from cloud secret managers (e.g. GCP Secret Manager) at container startup.
- Sharing salt strings across sites is strictly prohibited.

---

### Vector 3: Shared Database Blast Radius
In legacy WordPress Multisite setups, all subdomains share one database instance with prefixed tables (`wp_`, `wp_2_`). This creates severe security issues:
- **Privilege Escalation**: SQL injection in any single plugin compromises the entire network across all subdomains.
- **Data Cross-Contamination**: A student user in the course database could be escalated into an administrator on the primary apex site if a plugin performs un-scoped database queries.
- **Denial of Service**: Heavy course queries or student test workloads on `learn.` can lock tables or exhaust database connection pools, bringing down the primary site.

**Enforced Mitigation**:
- Strict container network isolation. `sites/portal` and `sites/learn` communicate exclusively with their own dedicated database containers across private, non-overlapping Docker bridge networks.

---

### Vector 4: Object Cache (Redis / Memcached) Key Pollution
If multiple WordPress installations point to a single Redis instance:
- By default, WordPress uses standard numerical object cache keys (`wp:options:alloptions`).
- Without strict namespace segregation, cache writes from `learn.` can overwrite cached options, user roles, or transients on `modern-wordpress.pro`.

**Enforced Mitigation**:
- Prefer dedicated Redis container instances per site.
- If Redis is shared across services, mandatory distinct database numbers and unique cache salts must be declared in `wp-config.php`:
  ```php
  // sites/learn/wp-config.php
  define('WP_REDIS_DATABASE', 2);
  define('WP_CACHE_KEY_SALT', 'mwp_learn_');
  ```

---

## 3. Webroot Hardening & Source Protection

In a monorepo setup, the web server docroot must never point to the repository root. Exposing the repository root to HTTP traffic exposes internal build scripts, agent directives, and dependencies.

### Document Root Confinement
The web server (Caddy or Nginx) must configure its document root strictly to the public directory of the specific site:
- Correct: `/var/www/html/sites/portal/public` (or `/var/www/html/sites/portal`)
- Strictly Prohibited: `/var/www/html/modern-wordpress`

### Nginx / Caddy Block Rules
Production configurations must block access to repository metadata and Composer files:
```nginx
# Block access to hidden files, git metadata, and agent contracts
location ~ /\.(?!well-known) {
    deny all;
    return 404;
}

# Block Composer and build definitions from HTTP access
location ~* /(composer\.(json|lock)|package\.json|pnpm-lock\.yaml|Makefile|AGENTS\.md)$ {
    deny all;
    return 404;
}

# Block direct access to raw PHP scripts in uploads
location ~* /wp-content/uploads/.*\.php$ {
    deny all;
    return 404;
}
```

---

## 4. Shared Package Supply Chain Security

Because internal packages in `packages/` are consumed by multiple production sites, a vulnerability introduced in a shared package propagates across all properties.

```text
[ Developer / Agent Edit ]
           │
           ▼
[ packages/plugin-core ]
           │
           ├── Quality Gate 1: PHPStan Level 6+ (Zero type flaws)
           ├── Quality Gate 2: PHPCS WPCS (Zero escaping / nonce violations)
           ├── Quality Gate 3: make audit (Dependency CVE & secret scanner)
           └── Quality Gate 4: Playwright E2E & WCAG 2.2 AA Verification
           │
           ▼ (Compilation & Artifact Packaging)
[ sites/portal ] ─── Deploy ───► modern-wordpress.pro
[ sites/learn ]  ─── Deploy ───► learn.modern-wordpress.pro
```

### Verification Pipeline
1. **Automated Static Analysis**: Every shared package must pass PHPStan Level 6+ and WPCS rules prior to release.
2. **Contextual Escaping & Nonces**: All public endpoints exposed by `plugin-core` or `plugin-lms-bridge` must enforce capability checks (`current_user_can`) and nonce verification (`wp_verify_nonce`).
3. **Artifact Compilation for Production**: While local development uses Composer symlinks (`"type": "path"`), production deployment pipelines must compile production artifacts:
   - Development dependencies (`require-dev`) must be stripped (`composer install --no-dev --optimize-autoloader`).
   - Unit tests, mocks, and markdown documentation must be excluded from production container builds to prevent surface area expansion.

---

## 5. Cross-Origin Resource Sharing (CORS) & REST API Security

When `learn.modern-wordpress.pro` requests resources or dispatches API queries to `modern-wordpress.pro`:
- Never use wildcard CORS headers (`Access-Control-Allow-Origin: *`) on authenticated endpoints.
- Declare explicit origin allowlists verifying the exact requesting subdomain.
- Enforce custom HTTP headers or application tokens for server-to-server webhook communications between subdomains.

---

## 6. Shared Core Plugin Distribution & Must-Use Loaders

When sharing architectural plugins (such as `mwp-core`) across isolated tenant runtimes (for example, the NHTFS story laboratory or learning subdomains), standard manual activation in `/wp-admin/plugins.php` is prohibited. Foundational services (PSR-4 autoloading, Zero Trust filters, taxonomy registrations on standard pages) must be enforced at the runtime level.

### 6.1 Container Volume Binding
Each tenant service in `docker-compose.yml` (and its corresponding CLI container) must declare explicit bind mounts to the shared plugin source:

```yaml
  wordpress_notheretofuckspiders:
    image: wordpress:6.7-php8.2-apache
    volumes:
      - wp_notheretofuckspiders_data:/var/www/html
      - ../wp-content/themes/mwp_brutalist:/var/www/html/wp-content/themes/mwp_brutalist
      - ../wp-content/plugins/mwp-core:/var/www/html/wp-content/plugins/mwp-core:ro
      - ./mu-plugins/00-core-loader.php:/var/www/html/wp-content/mu-plugins/00-core-loader.php:ro
```

### 6.2 Must-Use (MU) Plugin Loader Pattern
To guarantee zero-touch activation and prevent accidental administrator deactivation, the core plugin is loaded via `wp-content/mu-plugins/00-core-loader.php`:

```php
<?php
/**
 * Plugin Name: Modern WordPress Core MU Loader
 * Description: Automatically loads core infrastructure into tenant runtimes.
 * Version: 1.0.0
 * Author: Modern WordPress
 */

declare(strict_types=1);

$core_bootstrap = dirname( __DIR__ ) . '/plugins/mwp-core/mwp-core.php';

if ( file_exists( $core_bootstrap ) ) {
    require_once $core_bootstrap;
}
```

This guarantees that essential taxonomy bindings (such as binding `category` and `post_tag` to hierarchical `page` objects for Markdown importers) are active before any content ingestion runs.

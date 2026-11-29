# Modern WordPress: Container Orchestration & Local Development

This guide details the containerised runtime architecture, Docker Desktop artifact naming conventions, and local developer lifecycle for Modern WordPress.

---

## 1. Architectural Principles & Docker Desktop Visibility

When working across multiple repositories and microservices, generic container names such as `web`, `db`, or `wordpress` create confusion in the Docker Desktop application. You cannot easily identify which running processes, volumes, or bridge networks belong to which project.

Modern WordPress enforces explicit artifact labelling and slugs across the entire Docker Compose specification:

```text
================================================================================
DOCKER COMPOSE TOPOLOGY (name: modern-wordpress)
================================================================================
[ Host Ports ]
  ├── 8000 ──▶ [ modern-wordpress-caddy ]                  : Caddy 2 reverse proxy & static portal
  ├── 8080 ──▶ [ modern-wordpress-wordpress ]              : Modern WordPress portal (baseline theme)
  ├── 8082 ──▶ [ modern-wordpress-notheretofuckspiders ]   : NHTFS cyber-noir laboratory (brutalist theme)
  ├── 3307 ──▶ [ modern-wordpress-db ]                     : MariaDB 10.11 storage
  ├── 8025 ──▶ [ modern-wordpress-mailpit ]                : Mailpit web testing UI
  └── 1025 ──▶ [ modern-wordpress-mailpit ]                : Mailpit SMTP ingress
               [ modern-wordpress-cli ]                    : Primary WP-CLI utility
               [ modern-wordpress-notheretofuckspiders-cli]: NHTFS WP-CLI utility

[ Named Persistent Volumes ]
  ├── modern-wordpress-wp-data                             : Modern WordPress docroot (/var/www/html)
  ├── modern-wordpress-notheretofuckspiders-data            : NHTFS docroot (/var/www/html)
  └── modern-wordpress-db-data                             : MariaDB database files (/var/lib/mysql)

[ Isolated Bridge Network ]
  └── modern-wordpress-network                            : Dedicated container communication
```

### 1.1 Standard Port Ingress
Modern WordPress operates on standard local development ports:

- **Portal Ingress**: Port `8000` (maps to Caddy port 80).
- **Modern WordPress Ingress**: Port `8080` (maps to Apache port 80).
- **Not Here To Fuck Spiders Ingress**: Port `8082` (maps to Apache port 80).
- **MariaDB Host Port**: Port `3307` (maps to MariaDB internal 3306, avoiding host port 3306 collision).
- **Mailpit Web UI**: Port `8025` (maps to web UI 8025).
- **Mailpit SMTP**: Port `1025` (maps to SMTP 1025).

All ports are fully configurable in `.env` via `PORTAL_PORT`, `WEB_PORT`, `NOTHERETOFUCKSPIDERS_PORT`, `DB_PORT`, `MAILPIT_UI_PORT`, and `MAILPIT_SMTP_PORT`.

---

## 2. Directory Scaffolding & Live Volume Mounts

To ensure hot-reloading during theme and plugin development without polluting git history with core WordPress files, the local container mounts only the active code directories into the container:

```text
modern-wordpress/
├── docker/
│   ├── docker-compose.yml             <-- Local orchestration definition
│   ├── docker-compose.prod.yml        <-- Hardened production specification
│   ├── caddy/
│   │   ├── Caddyfile.local            <-- Local static portal routing
│   │   └── Caddyfile                  <-- Production TLS edge configuration
│   └── mariadb-init/
│       └── 01-init-databases.sql      <-- Bootstraps schemas (modern_wordpress, wpnotheretofuckspiders)
├── wp-content/
│   ├── themes/
│   │   ├── baseline/                  <-- High-assurance 3-column baseline block theme
│   │   └── brutalist/                 <-- Cyber-noir brutalist theme (NHTFS laboratory)
│   └── plugins/
│       ├── mwp-core/                  <-- Modular PSR-4 core runtime (settings, mail, client licence service)
│       └── mwp-customers/             <-- Customer role governance, API key issuance & remote validation
├── static/                            <-- Static HTML portal files & technical runbooks (/md/)
├── bin/                               <-- Operational scripts (doctor, audit, seed, deploy)
├── .env.example                       <-- Canonical environment defaults
└── Makefile                           <-- Unified command interface
```

In `docker/docker-compose.yml`, volumes are mounted as follows:
```yaml
volumes:
  - wp_data:/var/www/html
  - ../wp-content/themes/mwp_baseline:/var/www/html/wp-content/themes/mwp_baseline
  - ../wp-content/themes/mwp_brutalist:/var/www/html/wp-content/themes/mwp_brutalist
  - ../wp-content/plugins/mwp-core:/var/www/html/wp-content/plugins/mwp-core
  - ../wp-content/plugins/mwp-customers:/var/www/html/wp-content/plugins/mwp-customers
  - ../static/png:/var/www/html/png:ro
  - ../static/svg:/var/www/html/svg:ro
  - ../static/webp:/var/www/html/webp:ro
  - ../static/jpg:/var/www/html/jpg:ro
```

This guarantees that edits made locally in VS Code or Antigravity reflect immediately inside the running Apache container.

---

## 3. Daily Developer Lifecycle (`make`)

All routine operations are dispatched through the unified `Makefile`:

### 3.1 Initial Setup
```bash
# 1. Copy local environment variables
cp .env.example .env

# 2. Run diagnostic health checks
make doctor

# 3. Boot containers in the background
make up

# 4. Initialise database and install WordPress core
make seed

# 5. Start live reload development proxy with CSS hot injection (port 3000)
make dev
```

### 3.2 Routine Commands
- `make doctor`: Verifies Docker daemon health, container online states, and port listeners in under 500ms.
- `make audit`: Executes security scanner for hardcoded credentials, prohibited PHP constructs, and package CVEs.
- `make dev`: Starts BrowserSync live-reload proxy on port 3000 proxying port 8080 with CSS hot-injection.
- `make shell`: Opens an interactive bash terminal inside `modern-wordpress-wordpress`.
- `make wp ARGS="<command>"`: Executes arbitrary WP-CLI commands inside `modern-wordpress-cli` (for example, `make wp ARGS="plugin list"`).
- `make logs`: Streams aggregated container logs.
- `make down`: Gracefully stops and halts container networks.
- `make deploy`: Executes pre-flight test suites, security audit, code payload synchronisation, and edge proxy reload on Google Cloud VM (optional `ARGS="--with-db"`).

---

## 4. Production Orchestration Parity

For production deployment on cloud instances (e.g. Google Cloud Compute Engine or Hetzner Cloud), use `docker/docker-compose.prod.yml`:
- Uses the `modern-wordpress-prod` project slug.
- Terminates TLS automatically with Let's Encrypt via Caddy on ports 80 and 443.
- Enforces HTTP Strict Transport Security (HSTS), MIME type sniffing protection (`X-Content-Type-Options: nosniff`), and frame isolation.
- Disables automatic background updates in WordPress core so deployments remain fully deterministic.

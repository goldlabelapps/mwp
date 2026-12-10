# MWP: Shared Modern WordPress Plugins & Themes

Shared PSR-4 WordPress plugins and Full Site Editing (FSE) block themes consumed across `modern-wordpress` and `modern-publishing`.

## Contents

### Plugins (`plugins/`)
- `mwp-core`: Core architecture, settings, admin bar, mail, and SVG helpers.
- `mwp-agentic-browsing`: Machine discovery endpoints (`/llms.txt`, markdown feeds).
- `mwp-customers`: Customer directory and API key management.
- `mwp-lingua`: Multilingual content and translation support.
- `mwp-pwa`: Progressive Web App manifest and service worker support.
- `mwp-share`: Social and direct sharing controls.
- `mp-svg-sanitiser`: Strict XML/DOM allowlist sanitiser for Media Library SVG uploads.

### Themes (`themes/`)
- `mwp_baseline`: Primary FSE block theme for Modern WordPress and Modern Publishing.
- `mwp_brutalist`: High-contrast brutalist FSE block theme.
- `mwp_govmint`: GOV.UK Design System FSE block theme.

## Installation

### 1. GitHub Releases (ZIP Archives)
Every tagged release (`v*.*.*`) publishes individual `.zip` files for each plugin and theme on the Releases page. Upload them via **WordPress Admin > Plugins / Appearance** or install with WP-CLI:

```bash
wp plugin install https://github.com/modern-techstack/mwp/releases/latest/download/mwp-core.zip --activate
wp theme install https://github.com/modern-techstack/mwp/releases/latest/download/mwp_baseline.zip --activate
```

### 2. GitHub Packages (OCI Bundle via GHCR)
Consume the full bundle in a multi-stage `Dockerfile`:

```dockerfile
FROM wordpress:6.7-php8.2-apache
COPY --from=ghcr.io/modern-techstack/mwp:latest /plugins /var/www/html/wp-content/plugins
COPY --from=ghcr.io/modern-techstack/mwp:latest /themes /var/www/html/wp-content/themes
```

### 3. Local Development & Verification

```bash
composer install
composer run lint
composer run analyse
composer test
```

## Licence

GPL-2.0-or-later.

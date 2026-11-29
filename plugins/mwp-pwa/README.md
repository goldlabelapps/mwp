# Modern WordPress PWA (`mwp-pwa`)

Native-grade Progressive Web App engine delivering dynamic web app manifest compilation, service worker orchestration, and intelligent offline caching for Modern WordPress.

---

## Architectural Overview

Modern WordPress PWA (`mwp-pwa`) brings native-grade Progressive Web App capabilities to WordPress without the bloated JavaScript libraries or intrusive installation popups found in legacy plugins. It delivers dynamic web app manifest compilation, service worker orchestration, and intelligent offline caching. Crucially, MWP PWA requires an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, PWA features and all sibling suite plugins remain completely inactive.

### Core Invariants & Capabilities
1. **Zero Bloat & No Intrusive Popups**: Pure native browser implementation without heavy third-party framework chod or synthetic install modal nagware.
2. **Dynamic Web App Manifest Compilation**: Generates a standards-compliant W3C Web App Manifest exposed via REST route `/wp-json/mwp-pwa/v1/manifest` and linked automatically in the HTML `<head>`.
3. **Service Worker Lifecycle Orchestration**: Provides a scoped service worker (`/wp-json/mwp-pwa/v1/sw.js` and `assets/js/sw.js`) caching core static assets, handling navigation requests network-first, and supplying offline fallback handling.
4. **MWP Core API Key Validation Gate**: Enforces mandatory active key verification via `ModernWordPress\Core\Services\ApiKeyService`. If MWP Core lacks an active key, PWA manifest emission, service worker registration, and frontend hooks remain completely dormant.
5. **Mobile Shell Metadata**: Injects canonical mobile meta tags (`theme-color`, `apple-mobile-web-app-capable`, `apple-touch-icon`, `mobile-web-app-capable`).
6. **Lockstep Versioning**: Synchronised with root package and plugin releases via `./bin/bump-version`.

---

## Directory Structure

```text
mwp-pwa/
├── mwp-pwa.php               # Plugin entrypoint and autoloader fallback
├── composer.json             # PSR-4 autoload definition (ModernWordPress\PWA\)
├── README.md                 # Plugin technical specification
├── assets/
│   └── js/
│       ├── register-sw.js    # Client-side service worker registration helper
│       └── sw.js             # High-performance vanilla Service Worker script
└── src/
    ├── Plugin.php            # Singleton container and lifecycle orchestration
    └── Services/
        ├── ManifestService.php       # W3C Web App Manifest generator & meta injector
        └── ServiceWorkerService.php  # Service worker endpoint and script delivery
```

---

## Integration & Autoloading

The plugin adheres strictly to PSR-4 standards under the `ModernWordPress\PWA\` namespace:

```json
{
  "autoload": {
    "psr-4": {
      "ModernWordPress\\PWA\\": "src/"
    }
  }
}
```

Autoloading is registered at the project root in `composer.json` and mirrored via a fallback SPL autoloader in `mwp-pwa.php` for isolated container runs.

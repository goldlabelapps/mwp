# MWP Lingua

Modern WordPress content translation and localisation settings engine delivering multi-locale resolution, translation group linkage, hreflang injection, and localisation administration.

---

## Overview

**MWP Lingua** (`mwp-lingua`) is a high-assurance, PSR-4 compliant WordPress plugin designed to orchestrate multilingual content and localisation settings across Modern WordPress sites.

### Key Capabilities

1. **Locale Resolution & Filtering**:
   - Resolves active locale from request parameters (`?lang=fr` or `/fr/`), secure cookies (`mwp_lingua_lang`), or browser `Accept-Language` headers.
   - Filters core WordPress `locale` and `determine_locale` hooks dynamically.
2. **Translation Group Management**:
   - Associates translations of posts and pages under deterministic translation group identifiers (`_mwp_lingua_group`).
   - Tracks individual post language locales (`_mwp_lingua_lang`) and links source posts.
3. **Automated SEO & Hreflang Injection**:
   - Injects canonical `<link rel="alternate" hreflang="..." href="..." />` tags in `wp_head` for all translations in a group.
   - Outputs `hreflang="x-default"` pointing to the default baseline language.
4. **Administration & Meta Box Interface**:
   - Integrated settings panel under the top-level **Modern** menu (`/wp-admin/admin.php?page=mwp-lingua-settings`).
   - Post editor meta box for assigning post languages, viewing existing translations, and creating translation drafts with a single click.
5. **Accessible Frontend Language Switcher**:
   - Semantic HTML5 `<nav>` with WCAG 2.2 Level AA compliance, 44x44px touch targets, and high-visibility focus states.
   - Available via shortcode `[mwp_lingua_switcher]` or optional footer injection.

---

## Architecture & Topology

```text
wp-content/plugins/mwp-lingua/
├── mwp-lingua.php            <-- Plugin bootstrap and lifecycle entry point
├── composer.json             <-- Component manifest & PSR-4 namespace mapping
├── README.md                 <-- Plugin documentation
├── assets/
│   ├── css/
│   │   └── admin.css         <-- Accessible administration and switcher styles
│   └── svg/
│       └── flags/            <-- Comprehensive vector flag SVGs library
└── src/
    ├── Plugin.php            <-- Singleton service orchestrator
    ├── Cli/
    │   └── RetranslateCommand.php    <-- WP-CLI retranslate & sweep harness
    ├── Admin/
    │   ├── SettingsController.php    <-- Administration settings panel controller
    │   └── PostMetaBoxController.php <-- Editor meta box & translation draft creator
    └── Services/
        ├── DictionaryService.php     <-- Static JSON and transient dictionary matrices
        ├── EngineService.php         <-- Pluggable batch translation adapter
        ├── LocaleService.php         <-- Locale detection, resolution, and cookie persistence
        ├── PageTranslationService.php<-- Server-side DOM translation pipeline
        ├── SettingsService.php       <-- Options persistence, defaults, and sanitisation
        ├── SwitcherService.php       <-- Front-end language switcher & shortcode handler
        └── TranslationService.php    <-- Post translation mapping, content hashing, and hreflang tag injection
```

---

## Configuration & Usage

### Shortcode

Place the language switcher in any post, page, or block pattern:

```text
[mwp_lingua_switcher]
```

### Programmatic Access

Retrieve the active locale or post translations via the singleton services:

```php
use ModernWordPress\Lingua\Services\LocaleService;
use ModernWordPress\Lingua\Services\TranslationService;

// Get current active locale (e.g. 'en_GB', 'fr_FR', 'cy_GB')
$current_locale = LocaleService::get_instance()->get_current_locale();

// Get translation map for a post
$translations = TranslationService::get_instance()->get_translations( $post_id );
```

### WP-CLI & Fleet Sweep Commands

Perform bounded, surgical retranslation sweeps across options, taxonomies, content blocks, and static dictionaries:

```bash
# Dry-run audit across all vectors (no writes)
wp lingua retranslate --dry-run

# Targeted locale and vector sweep
wp lingua retranslate --locale=cy --vector=options,taxonomies

# Full forced sweep with dictionary asset export
wp lingua retranslate --force --export-dictionaries
```

Or orchestrate across the entire multi-site container fleet (`localhost:8080`, `localhost:8081`, `localhost:8082`):

```bash
# Fleet-wide dry-run audit
make retranslate ARGS="--dry-run"

# Sweep specific site
make retranslate ARGS="--site=gov --locale=cy"
```

---

## Security & Compliance

- **Zero Raw SQL Queries**: Group lookup queries leverage `$wpdb->prepare()`.
- **Capability Verification**: All settings modifications require `manage_options`, and post translation authoring requires `edit_post`.
- **CSRF Protection**: All mutations verify cryptographically signed WordPress nonces.
- **Contextual Escaping**: All rendered attributes and HTML use `esc_html`, `esc_attr`, and `esc_url`.
- **Accessibility**: 100% WCAG 2.2 Level AA compliant markup and focus state governance.

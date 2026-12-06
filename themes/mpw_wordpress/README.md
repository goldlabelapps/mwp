# Modern WordPress (`mpw_wordpress`)

A clean, engineering-first Full Site Editing (FSE) block theme for Modern WordPress, inspired by the WordPress.org design system and colour palette. It surfaces structured guides, core reference pages, and automated related-content pathways whilst meeting WCAG 2.2 Level AA accessibility and Government Standard controls.

---

## Design Tokens & Visual System

- **Blueberry (`#3858e9`)**: Primary interactive accent, focus outlines, and call-to-action controls.
- **Deep Blueberry (`#213fd4`)**: Hover and active button states.
- **Charcoal (`#1e1e1e`)**: Header, hero canvas, and footer surfaces.
- **Light Surface (`#f6f6f6`)**: Alternating content bands and article headers.
- **Canvas (`#ffffff`) & Body Text (`#2c3338`)**: High-contrast reading surface exceeding WCAG 2.2 Level AA ratios.
- **Brand Mark**: Uses `assets/modern-wordpress.svg` across the header, hero overview card, footer, and Open Graph metadata.

---

## Related Content Architecture

Every template surfaces connected reading rather than leaving visitors at dead ends:

- **Front Page (`templates/front-page.html`)**: Combines a Charcoal hero with live site metrics, a 4-column Topic Hubs grid, a Featured Engineering Guides grid, and a Core Platform Directory.
- **Single Posts (`templates/single.html`)**: Displays breadcrumb navigation, reading time, Previous/Next guide cards, and a **Related Content** band querying shared categories/tags alongside Plain English Concepts.
- **Core Pages (`templates/page.html`)**: Matches page topics to relevant engineering guides and Plain English Concepts.
- **Archives & Search (`templates/archive.html`, `templates/search.html`, `templates/index.html`)**: Provides an accessible topic filter bar, live search form, and cross-topic discovery.
- **404 (`templates/404.html`)**: Provides search recovery and recommended reading.

---

## Government Standard Conformance Report

This theme conforms to [Government Standard](https://github.com/goldlabelapps/government-standard) (`v0.3.0`), applying the core principle: **Control, don't assume trust.**

| Domain | Control Area | Implementation in `mpw_wordpress` | Status |
| :--- | :--- | :--- | :--- |
| **GOV** | Governance & Ownership | Authored under the Modern Trilogy contract (`AGENTS.md`) with clear theme ownership (`mpw_wordpress`). | Conformant |
| **DATA** | Information Handling | Zero hardcoded secrets, API keys, or credentials in theme files. All dynamic outputs are escaped (`esc_html`, `esc_url`, `esc_attr`). | Conformant |
| **TOOL** | Service & Tool Configuration | Pure WordPress 6.5+ FSE and PHP 8.2+ theme; zero third-party runtime CDN dependencies or external tracking scripts. | Conformant |
| **ACCESS** | Identity & Least Privilege | Read-only public presentation layer. Enforces `ABSPATH` direct-access guards and zero unauthenticated state mutations. | Conformant |
| **EXEC** | Execution Boundaries | Runs inside isolated Docker containerisation (`modern-wordpress-wordpress`) with strict file-mount boundaries. | Conformant |
| **GATE** | Human Approval Gates | Clarified target directory and site binding prior to implementation; all releases require explicit deployment triggers. | Conformant |
| **CODE** | Code Verification | Strict PHP 8.2+ typing (`declare(strict_types=1)`), PHP syntax linting (`php -l`), JSON schema validation for `theme.json`, and WCAG 2.2 AA semantics. | Conformant |
| **SUPPLY** | Software Supply Chain | Zero external npm, Composer, or CDN runtime packages required by the theme. | Conformant |
| **AUDIT** | Audit Records | Every file creation, edit, and verification step is recorded in Git commit history. | Conformant |
| **INC** | Incident Response | Stateless theme templates allow instant rollback or theme switching without database schema side effects. | Conformant |
| **REV** | Ongoing Review | Subject to `verify-hygiene.py`, `phpcs`, and live container verification on `http://localhost:8080/`. | Conformant |

---

## Agentic Guidelines & Git Audit Trail

All AI-assisted engineering on this theme is governed by explicit, version-controlled guardrails rather than unverified prompt promises:

1. **Root & Pack Directives (`AGENTS.md`)**: Enforces British English, zero em-dashes, semantic HTML5, WCAG 2.2 Level AA contrast and focus visibility, and surgical code modifications.
2. **Modern WordPress Skill (`modern-wordpress`)**: Enforces FSE block theme structure, PHP 8.2+ strict types, and WordPress Escaping/Sanitisation APIs.
3. **Security Gate (`security-gate`)**: Enforces automated secret detection, link integrity, and supply-chain hygiene before commits.
4. **Immutable Git History**: Because all theme code, conformance declarations, and agentic rules live in Git, every modification carries a cryptographic SHA-1/SHA-256 commit history, author attribution, and diff trail that cannot be silently altered without breaking repository history.

---

## Local Verification

```bash
# Verify PHP syntax
php -l functions.php

# Validate theme.json
python3 -m json.tool theme.json > /dev/null
```

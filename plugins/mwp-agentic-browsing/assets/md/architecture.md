# Platform Architecture Overview

Modern WordPress is an engineering-first platform engineered for high-assurance public sector digital services, modern Full Site Editing block themes, and PSR-4 modular plugins.

## System Topology

- **Web Server & Edge Proxy**: Caddy reverse proxy providing automated TLS 1.3 termination, HTTP/3, and zero-trust header governance.
- **PHP Runtime**: PHP 8.2+ with strict typing (`declare(strict_types=1);`), OPcache preloading, and JIT compilation.
- **Database Layer**: MariaDB 10.11+ LTS with utf8mb4 collation and non-locking transactional snapshot backups.
- **WordPress Core**: WordPress 6.7+ adhering strictly to Full Site Editing block theme architecture and modern Interactivity API signals.

## Modular Component Separation

1. `mwp-core`: Foundation settings, transactional email delivery, and client-side licence key verification gateway (`ApiKeyService`).
2. `mwp-customers`: Developer accounts, custom roles, API key lifecycle, and remote REST validation.
3. `mwp-pwa`: Native-grade Progressive Web App engine delivering dynamic web app manifest compilation, service worker orchestration, and intelligent offline caching. Requires active MWP Core API key.
4. `mwp-agentic-browsing`: WebMCP tool engine, `/llms.txt` machine discovery, and accessibility tree integrity. Requires active MWP Core API key.
5. `mwp-lingua`: Multilingual locale governance, full-page DOM translation pipeline, post draft synchronisation, and frontend language switcher (see [multilingual-localisation-and-dom-translation.md](multilingual-localisation-and-dom-translation.md)). Requires active MWP Core API key.
6. `mwp-share`: High-assurance social sharing, Action Dialogs, and native vector QR code generation. Requires active MWP Core API key.

Crucially, MWP PWA, MWP Agentic Browsing, MWP Lingua, and MWP Share require an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, PWA features and all sibling suite plugins remain completely inactive.

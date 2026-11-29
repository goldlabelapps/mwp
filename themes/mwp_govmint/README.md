# Govmint (`mwp_govmint`)

Canonical GOV.UK Design System (GDS) Full Site Editing block theme engineered for [Modern WordPress](https://modern-wordpress.pro/) and high-assurance public sector digital services.

## Design & Engineering Invariants

- **GOV.UK Design System (GDS) Visual Baseline**: Authentic GDS palette (Royal Blue `#1d70b8`, contrast black `#0b0c0c`, muted surface `#f3f2f1`, border `#b1b4b6`, GDS green `#00703c`, focus yellow `#ffdd00`, error red `#d4351c`).
- **GDS Transport Typography**: Official GDS Transport font family declarations with fallback to system sans-serif and monospace stacks.
- **Interactivity API Super Navigation Header**: Fine-grained reactive state via `@wordpress/interactivity` (`govuk/header` store) supporting mega-menu drawer toggling, search input focusing, progressive enhancement (`js-enabled`), and `Escape` key dismissal.
- **Zero Monolithic CSS Chod**: `style.css` contains strictly theme metadata. All per-block styles are modularised into `assets/css/blocks/` and conditionally enqueued via `wp_enqueue_block_style()` on demand.
- **Strict WCAG 2.2 Level AA Accessibility**: Screen reader skip links (`#main-content`), high-contrast focus indicators with GDS yellow highlight, 44x44px minimum touch targets, and `@media (prefers-reduced-motion: reduce)` respect.
- **Crown Copyright & Open Government Licence v3.0**: Standard GDS footer layout adhering to the 960px width container.

## Structure

```text
mwp_govmint/
├── README.md                          <-- Theme documentation and engineering invariants
├── style.css                          <-- Theme metadata and header declaration
├── theme.json                         <-- Schema v3: GDS color palette, typography tokens, layout sizes
├── functions.php                      <-- Theme supports, block style registration, script modules
├── assets/
│   ├── css/
│   │   ├── blocks/                    <-- On-demand per-block modular styles
│   │   └── global/                    <-- Global accessibility and focus rules
│   └── js/
│       └── header.js                  <-- WordPress Interactivity API super-nav module
├── parts/
│   ├── header.html                    <-- Accessible GOV.UK header with crown logo and drawer toggles
│   ├── footer.html                    <-- GDS two-column footer with OGL v3.0 licence
│   └── post-meta.html                 <-- Publication date and category metadata
├── patterns/                          <-- Standard GDS block patterns (callouts, terminal, warning, buttons)
├── styles/                            <-- Alternative style variations (Obsidian Dark)
└── templates/                         <-- FSE block templates (single, page, index, archive, 404)
```

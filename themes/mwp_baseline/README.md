# Baseline

High-assurance, Google Antigravity-inspired Full Site Editing (FSE) block theme designed by [Modern WordPress](https://modern-wordpress.pro/).

## Design & Engineering Invariants

- **Antigravity Dark Surface Hierarchy**: Obsidian canvas (`#111111`), deep container surfaces (`#181818`), and elevated interactive cards (`#222222`) paired with monochrome accents (`#ffffff`) and subtle border strokes (`rgba(255, 255, 255, 0.08)`).
- **Google Sans Typography**: Dynamic typography declarations leveraging Google Sans Flex for fluid, high-contrast headings and Google Sans Code for developer diagnostics and code blocks.
- **Atmospheric Hero & Card Grid Matrix**: Replaces rigid old-school columns with a modern hero liftoff section, radial aura, and responsive query card grid matrix.
- **Frosted Glass Sticky Header**: Translucent navbar with 16px backdrop blur, status beacon pill, site brand, and accessible keyboard navigation.
- **Zero Legacy Chod**: Zero legacy PHP template loops (`header.php`, `footer.php`, `index.php`). Built exclusively with semantic HTML5 block templates and template parts.
- **High-Assurance WCAG 2.2 Level AA**: Minimum 4.5:1 text contrast, high-visibility 2px solid focus rings with 3px offset, native skip links (`#main-content`), and reduced motion support.

## Structure

```text
mwp_baseline/
├── screenshot.png                     <-- Theme preview for WordPress dashboard
├── style.css                          <-- Theme declaration metadata, micro-reset, and frosted card utilities
├── theme.json                         <-- Schema v3: Antigravity colour palette, font families, and tokens
├── functions.php                      <-- Google Fonts preconnect, style registration, and block support
├── templates/
│   ├── index.html                     <-- Hero liftoff and query loop card matrix template
│   ├── single.html                    <-- Modern technical documentation and lesson template
│   ├── page.html                      <-- Clean documentation page template
│   └── 404.html                       <-- High-contrast diagnostic 404 error template
└── parts/
    ├── header.html                    <-- Accessible sticky frosted header with status beacon
    ├── footer.html                    <-- Accessible multi-column obsidian footer
    ├── sidebar-left.html              <-- Supplementary navigation aside
    └── sidebar-right.html             <-- Supplementary resources aside
```

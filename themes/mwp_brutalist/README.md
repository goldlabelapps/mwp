# Brutalist

A high-assurance, brutalist block theme featuring Tokyo cyber-noir aesthetics, atmospheric dark-mode architecture, and strict WCAG 2.2 Level AA accessibility compliance.

Designed by [Modern WordPress](https://modern-wordpress.pro/) for [Not Here To Fuck Spiders](http://localhost:8082/) (`nhtfs`).

## Design & Engineering Invariants

- **Tokyo Cyber-Noir Aesthetic**: Raw geometric framing, monolithic borders, terminal-grade typography, and high-contrast atmospheric surfaces.
- **Full Site Editing (FSE)**: Native block theme governed by `theme.json` (v3 schema). Zero legacy PHP template hierarchies (`header.php`, `footer.php`, `index.php`).
- **Dark Mode Exclusivity**: Invariant dark-mode palette declaring high-contrast tokens for dark canvas, elevated surfaces, light text, and neon border accents. Light mode is intentionally not offered.
- **High-Assurance WCAG 2.2 Level AA**: Minimum 4.5:1 text contrast ratio, high-visibility 2px solid focus rings with offset, native skip links (`#main-content`), and reduced motion support.
- **Zero jQuery & Zero Monolithic CSS Chod**: Built cleanly on modern web standards and native WordPress block styles.

## Structure

```text
mwp_brutalist/
├── screenshot.png                     <-- Theme preview for WordPress dashboard
├── style.css                          <-- Theme declaration metadata & micro-reset
├── theme.json                         <-- Schema v3: tokens, palettes, and typography
├── functions.php                      <-- Block styles registration and asset enqueuing
├── templates/                         <-- Semantic HTML5 block templates
│   ├── index.html                     <-- Main query loop template
│   ├── single.html                    <-- Single narrative/post template
│   ├── page.html                      <-- Standard page template
│   └── 404.html                       <-- Brutalist diagnostic 404 template
└── parts/                             <-- Composable block template parts
    ├── header.html                    <-- Accessible brutalist header
    └── footer.html                    <-- Semantic landmark footer
```

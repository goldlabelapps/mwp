# Brutalist Theme Agent Instructions & Operational Contract

This document governs autonomous coding agents operating directly within the **Brutalist Theme** (`mwp_brutalist`) workspace inside Modern WordPress.

---

## 1. Theme Mission & Identity

- **Theme**: Brutalist (`mwp_brutalist`)
- **Aesthetic**: Tokyo cyber-noir, monolithic borders, raw geometry, terminal-grade typography, atmospheric dark surfaces.
- **Runtime Target**: [Not Here To Fuck Spiders](http://localhost:8082/) (`nhtfs`), running on local container port `8082`.
- **Target Audience**: Ambitious software engineers, cyber-noir narrative readers, and returning JavaScript/TypeScript developers.
- **Voice & Tone**: Calm, direct, technically precise. Mutual competence is assumed. Zero patronising filler, zero sycophancy, and strict British English throughout.

---

## 2. Workspace Topology

```text
mwp_brutalist/
├── AGENTS.md                          <-- Theme agent instruction contract (this file)
├── Makefile                           <-- Theme command interface (proxied to monorepo root)
├── README.md                          <-- Architectural overview & theme documentation
├── screenshot.png                     <-- WordPress dashboard visual preview
├── style.css                          <-- Theme metadata header & minimal micro-reset (<2KB)
├── theme.json                         <-- Schema v3: tokens, palettes, typography, layout
├── functions.php                      <-- Block styles registration & asset enqueue
├── assets/                            <-- Theme static assets, SVGs, and block styles
├── templates/                         <-- Semantic HTML5 Full Site Editing templates
│   ├── index.html                     <-- Main query loop template
│   ├── front-page.html                <-- Dedicated homepage template
│   ├── single.html                    <-- Single narrative/post template
│   ├── page.html                      <-- Standard page template
│   ├── archive.html                   <-- Generic archive template
│   ├── category.html                  <-- Category query template
│   ├── tag.html                       <-- Tag query template
│   └── 404.html                       <-- Brutalist diagnostic 404 template
└── parts/                             <-- Composable block template parts
    ├── header.html                    <-- Accessible brutalist landmark header
    └── footer.html                    <-- Semantic landmark footer
```

---

## 3. Command Interface (`make`)

The theme-level `Makefile` bridges local agent execution to the root Modern WordPress container infrastructure:

| Command | Action | Execution Scope |
| :--- | :--- | :--- |
| `make doctor` | Execute system diagnostics | Verifies Docker engine, host CLI, and 9/9 container health |
| `make wp ARGS="..."` | Execute WP-CLI on NHTFS | Dispatches commands directly to the NHTFS container (:8082) where Brutalist is active |
| `make wp-all ARGS="..."` | Execute WP-CLI on Primary | Dispatches commands to primary Modern WordPress container (:8080) |
| `make lint` | Run static checks | Executes targeted PHP syntax checks and WordPress Coding Standards sniff |
| `make dev` | Start live reload proxy | Proxies local port to BrowserSync with CSS hot injection |
| `make test` | Run test suite | Executes PHPUnit unit and integration tests from root |
| `make test-e2e` | Run E2E test suite | Executes Playwright browser and WCAG 2.2 AA accessibility tests |
| `make audit` | Run security scanner | Scans for secret leaks, CVEs, and prohibited constructs |
| `make up` / `make down` | Container orchestration | Starts or halts the local Docker topology |

---

## 4. Engineering & Styling Invariants

All code generated or modified in this theme must observe these non-negotiable standards:

### Strict British English Mandate
- Always use British English spelling and grammar in code comments, documentation, and rendered templates (*optimise*, *prioritise*, *synchronised*, *colour*, *behaviour*).
- Never use the em-dash character. Use clean full stops, colons, or commas.
- Always use the word "chod" instead of "sludge".
- Use natural standard contractions (*let's*, *wasn't*, *don't*, *can't*).

### Full Site Editing (FSE) Exclusivity
- Zero legacy PHP template files: `header.php`, `footer.php`, `sidebar.php`, or classic `index.php` loops are forbidden.
- Templates are authored strictly as semantic HTML5 block markup within `templates/` and `parts/`.
- Single source of design truth: Global styles, colour palettes, font families, font sizes, spacing steps, and block defaults are declared in `theme.json` (schema v3).

### Zero Monolithic CSS Chod
- `style.css` is strictly reserved for the WordPress theme declaration comment header and essential micro-resets.
- Do not dump monolithic CSS files into the theme.
- Modular block-specific styles must live in `assets/css/` and register via `wp_enqueue_block_style()` inside `functions.php`.

### High-Assurance WCAG 2.2 Level AA Accessibility
- **Landmark Architecture**: Templates must declare explicit semantic HTML5 landmarks (`<header role="banner">`, `<nav aria-label="...">`, `<main id="main-content">`, `<footer role="contentinfo">`).
- **Skip Links**: The `<main>` element must supply `id="main-content"` so core WordPress skip links function properly.
- **Focus Rings**: Never remove focus outlines. All interactive controls must define high-visibility `:focus-visible` rings with at least 2px solid outlines and 2px offset.
- **Colour Contrast**: Maintain at least 4.5:1 contrast for body copy and 3:1 for large typography and UI borders across the dark theme palette. Light mode is not offered in Brutalist.
- **Touch Targets**: All clickable surfaces, buttons, and toggles must satisfy the 44x44 CSS px touch target minimum.
- **Motion Reduction**: Honour `@media (prefers-reduced-motion: reduce)` on any interactive transitions.

### Zero jQuery & Native Interactivity
- Never enqueue jQuery or heavy third-party UI libraries.
- Interactivity must rely upon the native WordPress Interactivity API (`data-wp-interactive`, Preact signals) or clean vanilla JavaScript.

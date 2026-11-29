# Neo-Brutalist Theme & Speech Bubble Architecture

A technical specification of the `mwp_brutalist` theme, the comic speech bubble design system, and Full Site Editing block templates powering the **Not Here To Fuck Spiders** storytelling laboratory running on local port `8082`.

---

## 1. Architectural Ethos

Conventional approaches to digital brutalism and comic-style narratives often rely on heavy JavaScript positioning engines, brittle slice images, or monolithic stylesheets overflowing with CSS overrides.

In Modern WordPress, the `mwp_brutalist` theme demonstrates that radical visual design and high-assurance web standards can co-exist harmoniously:
- **Pure Full Site Editing (FSE):** Zero PHP rendering templates. Every view is composed using semantic HTML block templates (`templates/*.html`) and modular block parts (`parts/*.html`).
- **Zero Monolithic CSS Chod:** The root stylesheet (`style.css`) is strictly restricted to theme headers and an essential micro-reset (<2KB). Visual enhancements are modularised in `assets/css/blocks/` and enqueued conditionally.
- **High-Assurance Accessibility (WCAG 2.2 AA):** All contrast ratios exceed 4.5:1, touch targets satisfy the 44x44 CSS pixel minimum, and decorative tails declare `pointer-events: none;` to prevent selection obstruction.

---

## 2. Design Tokens and Theme Topology

Visual tokens are declared natively in `theme.json` (schema v3), providing an immutable design system across block themes:

```text
wp-content/themes/mwp_brutalist/
├── style.css                          <-- Metadata header and micro-reset (<2KB)
├── theme.json                         <-- Canonical design tokens (v3 schema)
├── functions.php                      <-- Scoped block style enqueuing
├── assets/
│   ├── css/
│   │   └── blocks/
│   │       ├── speech-bubble.css      <-- Comic bubble styling and geometric tail
│   │       └── terminal-window.css    <-- Terminal chrome and status controls
│   └── fonts/                         <-- Pruned Google Sans Flex and Code variable fonts
├── parts/
│   ├── header.html                    <-- Accessible masthead and navigation
│   └── footer.html                    <-- Semantic footer and taxonomy hubs
└── templates/
    ├── front-page.html                <-- Hero stage with speech bubble header
    ├── single.html                    <-- Narrative single view inside speech bubble
    ├── page.html                      <-- Static content page inside speech bubble
    ├── archive.html                   <-- Terminal index with tag filtering
    ├── category.html                  <-- Category index stream
    └── 404.html                       <-- Diagnostic status view
```

### Color Palette Matrix

| Slug | Hex Value | Semantic Purpose |
| :--- | :--- | :--- |
| `base` | `#0B0D13` | Deep space black ground canvas |
| `surface` | `#171717` | Elevated terminal card and speech bubble fill |
| `ink` | `#2A2A2A` | High-contrast structural border and tail outline |
| `teal` | `#15868F` | Offset neo-brutalist drop shadow and accent indicator |
| `contrast` | `#FFFFFF` | Primary accessible narrative copy |
| `muted` | `#9CA3AF` | Supporting metadata and dates |

---

## 3. Geometric Speech Bubble Tail Architecture

The defining visual flourish of `mwp_brutalist` is the authentic comic speech bubble tail featured on single posts (`templates/single.html`) and content pages (`templates/page.html`).

Rather than introducing extra DOM wrapper chod or raster images, the tail is engineered using stacked CSS pseudo-elements:

```css
/* Outer structural border pointer */
.brutalist-speech-bubble.has-tail::before,
article.brutalist-speech-bubble::before {
  content: "";
  position: absolute;
  bottom: -24px;
  left: 48px;
  width: 0;
  height: 0;
  border-left: 14px solid transparent;
  border-right: 22px solid transparent;
  border-top: 24px solid var(--wp--preset--color--ink, #2A2A2A);
  z-index: 2;
  pointer-events: none;
}

/* Inner surface fill overlay */
.brutalist-speech-bubble.has-tail::after,
article.brutalist-speech-bubble::after {
  content: "";
  position: absolute;
  bottom: -18px;
  left: 51px;
  width: 0;
  height: 0;
  border-left: 11px solid transparent;
  border-right: 19px solid transparent;
  border-top: 20px solid var(--wp--preset--color--surface, #171717);
  z-index: 3;
  pointer-events: none;
}
```

### Responsive Adaptation

On mobile viewports (`max-width: 860px`), the tail geometry contracts smoothly to maintain balance:
- The downward pointer projects 18px with a 10px / 16px lateral angle.
- The anchor offset shifts to `left: 32px` to accommodate narrower card margins.
- Card padding tightens from `clamp(1.75rem, 4vw, 3rem)` to `1.5rem 1.25rem`.

---

## 4. Full Site Editing Template Composition

In `templates/single.html` and `templates/page.html`, content is declared using semantic WordPress block primitives without procedural PHP:

```html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","role":"main","id":"main-content","layout":{"type":"constrained"},"style":{"spacing":{"padding":{"top":"3.5rem","bottom":"5rem","left":"1.5rem","right":"1.5rem"}}}} -->
<main id="main-content" role="main" class="wp-block-group" style="padding-top:3.5rem;padding-right:1.5rem;padding-bottom:5rem;padding-left:1.5rem">

  <!-- wp:group {"tagName":"article","className":"brutalist-speech-bubble has-tail","layout":{"type":"default"}} -->
  <article class="wp-block-group brutalist-speech-bubble has-tail">
    <!-- wp:post-terms {"term":"category","className":"speech-bubble-category"} /-->
    <!-- wp:post-title {"level":1,"className":"speech-bubble-title"} /-->
    
    <div class="wp-block-group speech-bubble-meta">
      <!-- wp:post-date /-->
      <!-- wp:post-author {"showAvatar":false} /-->
    </div>

    <!-- wp:post-featured-image {"align":"wide"} /-->
    <!-- wp:post-content {"layout":{"type":"constrained"}} /-->
    <!-- wp:post-terms {"term":"post_tag","className":"speech-bubble-tags"} /-->
  </article>
  <!-- /wp:group -->

</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
```

---

## 5. Verification and Runtime Operations

The brutalist theme is verified through targeted Makefile targets:

```bash
# Verify container runtime states
make doctor

# Execute PHPUnit and structural static checks
make test

# Dispatch targeted WP-CLI commands into NHTFS (:8082)
make wp-nhtfs ARGS="theme list"

# Deploy code and database synchronisation to live environment
make deploy-db-nhtfs
```

# Production Fleet Lighthouse & PWA Audit

Automated quality auditing, Core Web Vitals benchmarking, Progressive Web App (PWA) verification, and problem diagnosis across the Modern WordPress production topology.

---

## 1. Executive Summary

Autonomous quality verification is executed against all three active production domains within the Modern WordPress infrastructure:

1. **Modern WordPress Platform** (`https://modern-wordpress.pro`): Core engineering and educational ecosystem.
2. **Not Here To Fuck Spiders** (`https://notheretofuckspiders.art`): Cyber-noir brutalist storytelling and audio-visual laboratory.
3. **Govmint** (`https://ed-tech.co`): Public sector baseline platform implementing the GOV.UK Design System.

Audits are executed deterministically via headless Google Chrome using Google Lighthouse 13.6 across throttled mobile emulation and unthrottled desktop presets, complemented by runtime Chromium Playwright tests verifying Service Worker lifecycles and cache storage.

---

## 2. Autonomous Command Interface (`make lighthouse`)

The production fleet audit and publishing workflow is encapsulated in the `lighthouse` harness:

```bash
# Execute full mobile and desktop audits across all three domains,
# publish results to WordPress, and output an Antigravity problem overview:
make lighthouse

# Or run directly via the binary with operational flags:
./bin/lighthouse

# Reuse existing audit reports for rapid content re-compilation:
./bin/lighthouse --skip-audit

# Restrict publishing exclusively to the local WordPress container:
./bin/lighthouse --local-only

# Execute audits without modifying WordPress content items:
./bin/lighthouse --no-publish

# Target an individual platform:
./bin/lighthouse --domain=mwp
./bin/lighthouse --domain=nhtfs
./bin/lighthouse --domain=gov
```

### Problem Classification & Seriousness Ordering

The audit harness extracts performance metrics and category benchmarks to rank identified anomalies strictly in order of operational seriousness:

1. **CRITICAL DEFECTS**:
   - HTTP status failures or network timeouts.
   - Performance scores below 50 / 100.
   - Accessibility or Best Practices scores below 80 / 100.
   - Insecure origins, mixed content, or unhandled runtime exceptions.

2. **HIGH SEVERITY ISSUES**:
   - Cumulative Layout Shift (CLS) exceeding 0.25 (severe visual instability).
   - Largest Contentful Paint (LCP) exceeding 3.0 seconds.
   - Total Blocking Time (TBT) exceeding 300 ms on mobile.
   - Mobile performance scores between 50 and 69.

3. **MEDIUM SEVERITY ITEMS**:
   - Suboptimal mobile performance (70 to 89 / 100).
   - Cumulative Layout Shift between 0.10 and 0.25.
   - LCP between 2.5 and 3.0 seconds.
   - Accessibility or SEO scores between 90 and 94.
   - Missing explicit image dimensions or unoptimised static assets.

4. **LOW SEVERITY SUGGESTIONS**:
   - Minor caching TTL opportunities.
   - Passive event listener recommendations.
   - Non-critical font display optimizations (`font-display: swap`).

---

## 3. Production Fleet Scorecard

### Post-Remediation Benchmark Matrix

> **Agentic Browsing Metric:** Evaluates website readiness for autonomous AI agents rather than human eyes alone. It audits deterministic tool discovery through Chrome's WebMCP standard, token-efficient knowledge ingestion via `/llms.txt`, and Accessibility Tree integrity with zero coordinate layout shift. Learn more in our dedicated guide: [Lighthouse Agentic Browsing Scoring](/lighthouse-agentic-browsing-scoring/) (or explore the [MWP Agentic Browsing Plugin Specification](/mwp-agentic-browsing-webmcp-llms-txt-and-ai-readiness/)).

| Platform / Domain | Preset | Performance | Accessibility | Best Practices | SEO | Agentic Browsing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Modern WordPress**<br>`https://modern-wordpress.pro` | Mobile<br>Desktop | 66 / 100<br>81 / 100 | 95 / 100<br>95 / 100 | 100 / 100<br>100 / 100 | 100 / 100<br>100 / 100 | 79 / 100<br>76 / 100 |
| **Not Here To Fuck Spiders**<br>`https://notheretofuckspiders.art` | Mobile<br>Desktop | 84 / 100<br>98 / 100 | 94 / 100<br>94 / 100 | 100 / 100<br>100 / 100 | 100 / 100<br>100 / 100 | 100 / 100<br>100 / 100 |
| **Govmint**<br>`https://ed-tech.co` | Mobile<br>Desktop | 100 / 100<br>100 / 100 | 100 / 100<br>100 / 100 | 100 / 100<br>100 / 100 | 100 / 100<br>100 / 100 | 100 / 100<br>78 / 100 |

### Core Web Vitals Telemetry

| Domain & Form Factor | First Contentful Paint (FCP) | Largest Contentful Paint (LCP) | Total Blocking Time (TBT) | Cumulative Layout Shift (CLS) | Speed Index |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Modern WordPress (Mobile)** | 1.8 s | 3.4 s | 1,250 ms | 0.055 | 1.8 s |
| **Modern WordPress (Desktop)** | 0.6 s | 1.0 s | 80 ms | 0.346 | 0.6 s |
| **NHTFS (Mobile)** | 1.8 s | 4.3 s | 0 ms | 0.004 | 2.1 s |
| **NHTFS (Desktop)** | 0.6 s | 1.1 s | 0 ms | 0.013 | 0.9 s |
| **Govmint (Mobile)** | 1.1 s | 1.1 s | 0 ms | 0.000 | 1.4 s |
| **Govmint (Desktop)** | 0.4 s | 0.4 s | 0 ms | 0.000 | 0.6 s |

---

## 4. Remediation Engineering Runbook

### A. Universal Document Meta Description (`mwp-core`)

To eliminate the `meta-description` audit failure across all production domains, `FeaturedImageService::render_open_graph_meta` in `mwp-core` was extended to dynamically compile and output document meta tags:

- **Singular Views**: Automatically extracts and strips HTML markup from `get_the_excerpt()`.
- **Archive & Home Views**: Falls back to `get_bloginfo('description')` or the site identity name.
- **Output Declarations**: Renders standard `<meta name="description">`, Open Graph `<meta property="og:description">`, and Twitter `<meta name="twitter:description">`.

### B. W3C Manifest Credentials Compliance (`mwp-pwa`)

When WordPress REST API routes emit `Access-Control-Allow-Credentials: true`, Chromium requires `<link rel="manifest">` requests to declare explicit credential mode matching. `ManifestService::inject_head_tags` was patched to append `crossorigin="use-credentials"`:

```html
<link rel="manifest" href="https://modern-wordpress.pro/wp-json/mwp-pwa/v1/manifest" crossorigin="use-credentials">
```

This resolved the browser console warning on Govmint and restored a flawless 100/100 Best Practices score.

### C. Super-Navigation Layout Shift Elimination (`mwp_govmint`)

Govmint previously exhibited a 0.334 Desktop CLS caused by progressive enhancement styles. The CSS rule `html:not(.js-enabled) .govuk-header__mega-menu[hidden]` displayed navigation drawers as `block !important` prior to JavaScript execution.

Because `@wordpress/interactivity` modules are deferred, the mega-menu expanded during initial layout and collapsed once the module evaluated. This was resolved by injecting an early synchronous marker script at priority 0 in `wp_head`:

```php
add_action('wp_head', static function (): void {
    echo "<script>document.documentElement.classList.add('js-enabled');</script>\n";
}, 0);
```

This ensures `js-enabled` is active from the first paint, driving Govmint Desktop CLS to 0.000.

### D. Cyber-Noir Contrast & Accessibility (`mwp_brutalist`)

NHTFS previously recorded a 93/100 Accessibility score due to dark teal contrast against black backgrounds. The following design tokens were upgraded:

- `.speech-bubble-badge`: Text color set to `var(--wp--preset--color--teal-light, #26C6D3)`, lifting contrast from 3.67:1 to > 7.0:1.
- `.speech-bubble-tagline`: Upgraded to `#26C6D3` (7.5:1 ratio against `#171717`).
- `.wp-block-button__link`: Background tuned to `#10676E`, lifting white text contrast from 4.34:1 to 5.25:1 (well above the 4.5:1 WCAG AA threshold).

### E. Baseline Layout Stability & Touch Targets (`mwp_baseline`)

Modern WordPress mobile CLS dropped from 0.306 to 0.055 through two architectural updates:

1. **Hero Stage Pre-Reservation**: Hero stage container in `mwp_baseline` outputs explicit inline geometry reservation prior to client-side element mount.
2. **Hero Viewport Anchor Alignment**: `.hero-glow-container--viewport` in `mwp_baseline` replaced dynamic `justify-content: center` with `justify-content: flex-start` and steady top padding, preventing content re-centering when elements hydrate.
3. **Accessibility**: Aligned visible label with accessible name on the header pill (`aria-label="wp-admin: WordPress Administration"`), elevated card timestamp contrast to `#B0B0B0`, and ensured minimum 24px vertical touch padding on footer taxonomy links.

---

## 5. Live WordPress Report Pages

Comprehensive individual breakdowns, Core Web Vitals telemetry, and Progressive Web App audit results are maintained live across all environments:

- **Parent Fleet Overview**: [https://modern-wordpress.pro/lighthouse-report/](https://modern-wordpress.pro/lighthouse-report/)
- **Modern WordPress Platform**: [https://modern-wordpress.pro/lighthouse-report/lighthouse/](https://modern-wordpress.pro/lighthouse-report/lighthouse/)
- **Not Here To Fuck Spiders**: [https://modern-wordpress.pro/lighthouse-report/lighthouse-notheretofuckspiders/](https://modern-wordpress.pro/lighthouse-report/lighthouse-notheretofuckspiders/)
- **Govmint**: [https://modern-wordpress.pro/lighthouse-report/lighthouse-govmint/](https://modern-wordpress.pro/lighthouse-report/lighthouse-govmint/)

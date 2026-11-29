# MWP Lingua: Autonomous Polyglot Localisation & Full-Page DOM Translation

Modern WordPress Lingua (`mwp-lingua`) is an engineering-first multilingual orchestration plugin designed for high-assurance public sector digital services, Full Site Editing block themes, and zero-loss dynamic content translation.

---

## 1. The Full-Page Translation Challenge

In standard WordPress multi-lingual setups, content translation is tied exclusively to post-level cloning (`post_parent` or translation group IDs). While effective for standard blog posts, this classic model fails in modern Full Site Editing (FSE) block themes:

1. **FSE Template Parts**: Global headers, sidebars, footers, and callout blocks contain static strings authored directly in HTML block templates (e.g. `parts/sidebar.html`, `parts/header.html`).
2. **Dynamic System Chrome**: Buttons ("Share", "Settings"), phase badges ("ALPHA"), and statutory notices ("Open Government Licence v3.0", "Crown copyright") are rendered outside the singular post loop.
3. **Tri-State Site-Wide Switching**: When a user selects Simplified Chinese (`zh`) or Welsh (`cy`) in Govmint, they expect every visible element across the entire screen to adopt that language, not merely the article body.

To achieve total page translation without maintaining thousands of redundant post clones or polluting database tables with translation chod, `mwp-lingua` implements a hybrid **Server-Side DOM Translation Pipeline**.

---

## 2. System Architecture: The Three Vectors

```text
[ Browser Request: ?lang=zh or Cookie: mwp_lingua_lang=zh_CN ]
                             │
                             ▼
     [ WordPress Core + FSE renders full HTML page in English ]
                             │
                             ▼
     [ PageTranslationService Output Interceptor (template_include) ]
                             │
                             ▼
     [ HTML5 DOM Parser extracts visible text nodes ]
     [ (Quarantines <code>, <pre>, <script>, <style>, <svg>, attributes) ]
                             │
                             ▼
     [ DictionaryService: Fast In-Memory Hash Lookup ]
         ├── HIT:  Replace with cached translation (0ms overhead)
         └── MISS: Batch uncached nodes -> EngineService -> Store in Cache
                             │
                             ▼
     [ Re-assembled HTML returned with <html lang="zh-CN" dir="ltr"> ]
```

### Vector 1: Server-Side DOM Output Interceptor & Cache
- Intercepts rendered output via `template_include` and PHP output buffers (`ob_start()`).
- Employs PHP `DOMDocument` to traverse visible text nodes.
- Preserves technical syntax: all `<code>`, `<pre>`, `<kbd>`, `<svg>`, `<script>`, `<style>`, and raw HTML attributes are strictly excluded from translation.
- Each extracted text node is trimmed and hashed (`md5($text)`).
- Cached translations are resolved from in-memory arrays and persistent WordPress transients (`mwp_lingua_dict_{locale}`).

### Vector 2: Static System Dictionaries for Instant Chrome
- Common public sector and theme strings are pre-bundled in JSON matrices (`assets/dictionaries/zh_CN.json` and `assets/dictionaries/cy.json`).
- Delivers instant, 0ms translation for site headers, sidebars, navigation labels, and statutory licensing statements on the very first page visit.

### Vector 3: Pluggable AI Engine & Pre-Warmer Command
- For arbitrary user content and dynamic lesson text, `EngineService` provides a pluggable adapter architecture.
- Adapters can leverage local rule sets, LLM pipelines (Gemini API), or machine translation endpoints.
- A dedicated CLI pre-warmer crawls fleet pages and pre-populates translation caches, eliminating first-time loading latency for end users.

### Vector 4: Editorial Content Translation & Typographic Normalisation
- **Typographic Normalisation**: Resolves discrepancies caused by WordPress render filters converting straight quotes to curly apostrophes (`’`, `‘`), smart quotes (`“`, `”`), and ellipsis (`…`). Candidate strings and dictionary keys are normalised bidirectionally to ensure high hit rates.
- **Inline Element Preservation**: Retains inline elements (`<strong>`, `<em>`, `<a>`, `<code>`) without element fragmentation or tag corruption.
- **Code Syntax Quarantine Invariant**: Strictly ignores technical tokens, URLs, and code blocks (`(<code>gov.uk/personal-tax-account</code>)`), ensuring software engineering syntax remains pristine while surrounding prose translates into the target language.

---

## 3. Statutory Compliance: Welsh Language Scheme & Govmint

Under the Welsh Language Act 1993 and the Welsh Language (Wales) Measure 2011, UK public sector digital services must treat the Welsh and English languages on a basis of equality.

In `mwp_govmint` (running on local port 8081), `mwp-lingua` delivers:
- **Immediate Language Switching**: The `[mwp_lingua_switcher]` shortcode and template integration in `parts/header.html` and `parts/sidebar.html` enable single-click switching between English (`en`), Simplified Chinese (`zh`), Welsh (`cy`), and Arabic (`ar`).
- **Right-to-Left (RTL) Bi-Directionality**: When switching to Arabic (`ar`), the document element automatically adopts `<html dir="rtl" lang="ar">`, with bidirectional CSS styling ensuring compliant readability for right-to-left scripts.
- **Session Persistence**: Language selection persists via the secure `mwp_lingua_lang` HTTP-only cookie for 30 days.
- **Accessible Mark-up**: Switchers declare WCAG 2.2 AA compliant `aria-label`, `hreflang`, and `:focus-visible` outlines.

---

## 4. Configuration & Settings

Configuration is managed under the **Modern -> Lingua** administrative menu:

- **Default Locale**: `en_GB` (immutable baseline fallback).
- **Enabled Locales**: `en_GB` (Default), `zh_CN` (Simplified Chinese), `cy` (Welsh), `ar` (Arabic with RTL script support).
- **Full Page DOM Translation**: Toggled dynamically to transform all visible template chrome and content via server-side DOM parsing.
- **Cookie Persistence**: 30-day session retention toggle for visitor language choice.
- **Hreflang Injection**: Automated `<link rel="alternate" hreflang="..." />` generation in `<head>` for search engine indexing.

---

## 5. Fleet Retranslation Harness (`make retranslate`)

Updating translations across multiple containerised sites, taxonomies, and post types can quickly become an expensive, resource-intensive operation if executed indiscriminately. Without safeguards, fleet-wide translation sweeps risk API rate-limiting, database lock contention, and process timeouts.

To keep sweeps fast, deterministic, and resource-efficient, `mwp-lingua` pairs a WP-CLI command (`wp lingua retranslate`) with a container orchestrator (`bin/retranslate` and `make retranslate`).

### The Cost-Containment Model

1. **SHA-256 Delta Hashing**: Source post titles, excerpts, and block contents are hashed into a deterministic SHA-256 checksum stored in post meta (`_mwp_lingua_src_hash`). Translation updates are triggered only when the source content hash changes or when forced with `--force`. Unchanged content is bypassed in 0ms without external API calls.
2. **Chunked Pagination & Cache Hygiene**: Content sweeps query master posts in bounded chunks (default: 25 items). The WordPress object cache is recycled via `wp_cache_flush()` between batches to cap PHP process memory beneath 64MB.
3. **Dry-Run Audit Vector**: The `--dry-run` flag audits candidate items across every vector without writing to the database or making chargeable model API calls, reporting exact counts of missing drafts, term labels, and out-of-date records.
4. **Static Dictionary Asset Sync**: Newly resolved dynamic terms can be exported directly back into version-controlled static JSON files (`assets/dictionaries/<locale>.json`) via `--export-dictionaries`, keeping static build assets in lockstep.

---

## 6. Retranslation Vectors

The retranslation harness operates across five discrete vectors:

| Vector | Scope | Mechanism |
| :--- | :--- | :--- |
| `options` | Site Title & Tagline | Inspects `blogname` and `blogdescription`. Translates missing values and stores them in the dynamic transient dictionary. |
| `taxonomies` | Terms & Descriptions | Discovers public terms (categories, tags, curriculum stages), batches untranslated strings, and resolves them via `DictionaryService`. |
| `content` | Posts, Pages & Lessons | Compares source `_mwp_lingua_src_hash` against target translation hashes. Updates linked translation records or creates linked drafts. |
| `templates` | FSE Footers & Headers | Discovers HTML block template parts (`parts/footer.html`, `parts/header.html`), parses text nodes/attributes, and caches translations in dictionaries. |
| `dictionaries` | Static Asset Files | Validates in-memory dictionary matrices, sorts keys alphabetically, and exports formatted JSON to `assets/dictionaries/<locale>.json`. |

---

## 7. Command Reference

### WP-CLI Syntax

Execute directly within any running WordPress container:

```bash
# Dry-run audit for all enabled non-default locales
wp lingua retranslate --dry-run

# Targeted locale and vector sweep for Welsh terms
wp lingua retranslate --locale=cy --vector=taxonomies,options

# Forced content sweep with smaller batch chunks
wp lingua retranslate --vector=content --force --batch-size=10

# Full sweep with dictionary asset export
wp lingua retranslate --locale=all --export-dictionaries
```

### Fleet-Wide Orchestration (`make retranslate`)

Dispatch sweeps across the multi-site container fleet (`localhost:8080`, `localhost:8081`, `localhost:8082`):

```bash
# Audit entire fleet without persisting changes
make retranslate ARGS="--dry-run"

# Retranslate Welsh terms and options on Govmint only
make retranslate ARGS="--site=gov --locale=cy --vector=options,taxonomies"

# Force content update on Modern WordPress core site
make retranslate ARGS="--site=mwp --vector=content --force"

# Full fleet sweep exporting resolved dictionaries to disk
make retranslate ARGS="--site=all --export-dictionaries"
```

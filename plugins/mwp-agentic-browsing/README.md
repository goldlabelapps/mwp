# MWP Agentic Browsing (`mwp-agentic-browsing`)

High-assurance WordPress plugin delivering complete compatibility with **Google Chrome's Lighthouse Agentic Browsing** scoring criteria, the **WebMCP (Web Model Context Protocol)** standard, automated `/llms.txt` machine discovery, and zero-chod markdown ingestion via `assets/md/`.

---

## 1. Overview & Google Lighthouse Alignment

Google Chrome's Lighthouse Agentic Browsing category evaluates how effectively a website can be navigated, understood, and actuated by autonomous AI agents. Unlike classic performance categories, agentic readiness relies on deterministic machine signals rather than a weighted 0 to 100 benchmark.

This plugin delivers the core capabilities required to pass Lighthouse agentic audits:

| Lighthouse Signal | Implementation Vector |
| :--- | :--- |
| **WebMCP Integration** | Issues `Permissions-Policy: tools=(self)` header, injects origin trial tokens, registers declarative form tools, and client-side imperative tools via `document.modelContext.registerTool()`. |
| **Curated Markdown Ingestion** | Scans `assets/md/*.md` to auto-discover clean technical documentation, stream markdown via REST, and expose the `get_documentation` tool to AI agents. |
| **Machine Discovery (`llms.txt`)** | Serves structured, markdown-formatted platform summaries and documentation indices at `/llms.txt` and `/llms-full.txt` without trailing-slash redirects. |
| **Agent-Centric Accessibility** | Enforces programmatic name resolution across interactive nodes, valid ARIA landmark hierarchies, and visibility compliance in the accessibility tree. |
| **Visual Stability (CLS)** | Protects automated agent coordinate clicks by eliminating Cumulative Layout Shift through explicit media bounds and CSS aspect ratio guards. |

---

## 2. Curated Markdown Assets (`assets/md/`) & LLM Ingestion

To allow autonomous agents and LLMs to ingest complex platform documentation without scraping HTML chrome or navigating multi-level menus, the plugin provides a zero-chod markdown ingestion engine.

### How It Works

1. **Drop Markdown Files**:
   Place any `.md` file in `wp-content/plugins/mwp-agentic-browsing/assets/md/`:
   ```text
   assets/md/
   ├── architecture.md
   ├── agentic-browsing.md
   └── zero-trust-security.md
   ```

2. **Automated Title & Slug Discovery**:
   The `LlmsTxtService` scans the directory, extracts the document slug (e.g. `architecture`), and parses the top-level `# Heading` as the human-readable title.

3. **Automatic Listing in `/llms.txt`**:
   Discovered documents are automatically published to `/llms.txt` under `## Curated Machine Documentation` with direct REST endpoints.

4. **Dedicated REST Streaming Endpoint**:
   Files are served directly via:
   `GET /wp-json/mwp-agentic/v1/md/<slug>`
   Returning `Content-Type: text/markdown; charset=utf-8` and `X-Robots-Tag: noindex, follow` with strict traversal sanitisation (`sanitize_file_name()`).

5. **Direct WebMCP Tool Call**:
   AI agents can call `get_documentation` via `document.modelContext` with `{ "slug": "<slug>" }` to receive the full markdown payload directly in their context window.

---

## 3. WebMCP Protocol Architecture

[WebMCP](https://github.com/webmachinelearning/webmcp) is the web standard bridging autonomous AI models and web applications. It allows websites to expose structured tools directly to the browser agent without relying on fragile DOM scraping or heuristic element clicking.

### Declarative API (HTML Form Annotations)

The plugin automatically enriches standard WordPress forms with declarative attributes:
- `toolname="searchSite"`
- `tooldescription="Searches lessons, concepts, and documentation across the website."`
- `toolparamdescription="The search keyword or topic phrase to look up."`

When an AI agent interacts with the form, the browser brings the element into focus and populates fields programmatically while keeping the interface visible to the human user.

### Imperative API (JavaScript Tool Registration)

On client-side execution, `assets/js/webmcp-agent.js` detects the presence of `document.modelContext` (Chrome 149+) and registers callable tools with strict JSON schemas:

1. `search_content`: Dispatches keyword searches against WordPress REST endpoints.
2. `get_site_context`: Returns platform capabilities, curriculum stages, and API maps.
3. `navigate_to`: Safely transitions viewport focus to anchor links or relative documentation paths.
4. `submit_inquiry`: Dispatches structured customer support or developer feedback payloads.
5. `get_documentation`: Retrieves authoritative markdown documentation by topic slug directly into the model context.

---

## 4. Machine Discovery (`llms.txt` & `llms-full.txt`)

Lighthouse verifies the presence of an `/llms.txt` manifest at the domain root. This plugin establishes URL rewrite rules and endpoint handlers to serve:

- `https://your-domain.pro/llms.txt`: High-density executive overview, curriculum taxonomy, active WebMCP tools, curated markdown documents, and security constraints.
- `https://your-domain.pro/llms-full.txt`: Comprehensive technical index including all published architecture runbooks and concept deep dives.
- `<link rel="alternate" type="text/markdown" href="/llms.txt">`: Programmatic discovery tag injected into the HTML document `<head>`.

---

## 5. Local Testing & Verification in Google Chrome

To evaluate WebMCP tools and Lighthouse agentic scoring locally prior to public rollout:

1. Launch **Google Chrome 149+**.
2. Navigate to `chrome://flags/#enable-webmcp-testing`.
3. Set the experiment flag to **Enabled** and relaunch the browser.
4. Open Chrome DevTools (`Cmd + Option + I` or `F12`) and select **Application > WebMCP**.
5. Verify that `search_content`, `get_site_context`, `navigate_to`, and `get_documentation` are registered.
6. Open the Console and test tool invocation:
   ```javascript
   await document.modelContext.executeTool('get_documentation', { slug: 'architecture' });
   ```
7. Run the experimental Lighthouse **Agentic Browsing** audit to observe the deterministic pass ratio.

---

## 6. Developer Extension Hooks

### Custom Tool Registration
Other plugins and themes can inject custom WebMCP tool schemas via the `mwp_agentic_browsing_registered_tools` filter:

```php
add_filter(
    'mwp_agentic_browsing_registered_tools',
    function ( array $tools ): array {
        $tools[] = array(
            'name'        => 'calculate_tax',
            'description' => 'Calculates regional tax estimates based on postal code.',
            'inputSchema' => array(
                'type'       => 'object',
                'properties' => array(
                    'postcode' => array(
                        'type'        => 'string',
                        'description' => 'Target postal code.',
                    ),
                ),
                'required'   => array( 'postcode' ),
            ),
        );
        return $tools;
    }
);
```

### Custom `llms.txt` Content
Filter the generated markdown manifest using `mwp_agentic_browsing_llms_content`:

```php
add_filter(
    'mwp_agentic_browsing_llms_content',
    function ( string $markdown, bool $is_full ): string {
        return $markdown . "\n## Custom Enterprise Section\nAdditional documentation here.\n";
    },
    10,
    2
);
```

---

## 7. Zero Trust Security & Permissions Policy

- WebMCP execution is strictly gated by `Permissions-Policy: tools=(self)`. Cross-origin iframes cannot invoke registered tools unless explicitly delegated via `allow="tools"`.
- Mutation endpoints require authenticated nonces (`X-WP-Nonce`) and capability validation.
- All file reads in `assets/md/` enforce strict filename sanitisation (`sanitize_file_name()`) and directory confinement, preventing path traversal attacks.
- All dynamic inputs are sanitized and escaped in compliance with WordPress VIP and WPCS standards.

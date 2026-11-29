# Agentic Browsing & WebMCP Engineering Manual

This manual documents the architecture, scoring models, and integration runbook for **Google Chrome's Lighthouse Agentic Browsing** audit and the **WebMCP (Web Model Context Protocol)** standard within Modern WordPress.

---

## 1. The Agentic Web Paradigm

Traditional web applications are engineered for visual human engagement: client-rendered JavaScript hydration, layout wrappers, visual transitions, and hover-triggered interactions. 

Autonomous AI agents (such as Google Antigravity, Chrome DevTools Protocol automation engines, and custom model actuators) interact with web applications through:
1. **The Accessibility (A11y) Tree**: The programmatic hierarchy representing interactive roles, names, states, and focus bounds.
2. **Deterministic Tool Calling (WebMCP)**: Calling native application actions through explicit JSON schemas rather than simulating mouse clicks.
3. **Structured Machine Manifests (`llms.txt`)**: Reading concise, markdown-formatted summaries at the domain root rather than crawling megabytes of bloated DOM trees.

---

## 2. Google Lighthouse Agentic Browsing Scoring Criteria

Unlike traditional performance metrics that yield a 0 to 100 aggregate score, the Lighthouse Agentic Browsing category uses **deterministic pass ratios and binary verification signals**:

| Evaluation Vector | Audit Requirement | Modern WordPress Implementation |
| :--- | :--- | :--- |
| **CDP WebMCP Domain** | Browser discovers declared imperative or declarative tools during initial page execution. | Injects `Permissions-Policy: tools=(self)` and registers tools via `document.modelContext.registerTool()`. |
| **`llms.txt` Discovery** | `https://domain/llms.txt` responds with 200 OK without redirects, serving valid markdown. | Handled via rewrite rules and early template redirects in `LlmsTxtService`. |
| **A11y Tree Integrity** | Interactive nodes have non-empty accessible names, valid roles, and no orphaned nodes. | `AgentTreeService` guarantees programmatic labels and presentation fallbacks for media. |
| **Coordinate Stability (CLS)** | Zero unexpected layout shifts during agent interaction. | Explicit media dimension bounds, decoding attributes, and aspect ratio declarations. |

---

## 3. Zero-Chod Markdown Ingestion via `assets/md/`

To feed high-density technical knowledge directly to LLMs without HTML noise, `mwp-agentic-browsing` provides native auto-discovery for Markdown assets.

```text
wp-content/plugins/mwp-agentic-browsing/assets/md/
├── architecture.md             # System topology and modular design
├── agentic-browsing.md         # Lighthouse agentic criteria
└── zero-trust-security.md      # Nonce governance and VIP standards
```

### Adding New Documentation
Developers simply drop any `.md` file into `assets/md/`. The plugin automatically:
1. Extracts the slug from the filename.
2. Extracts the top-level `# Heading` as the document title.
3. Publishes a direct link in `/llms.txt`.
4. Exposes the document to AI agents via the `get_documentation` WebMCP tool:
   ```json
   {
     "name": "get_documentation",
     "params": {
       "slug": "architecture"
     }
   }
   ```
5. Serves raw markdown via `/wp-json/mwp-agentic/v1/md/<slug>` with `Content-Type: text/markdown; charset=utf-8`.

---

## 4. Local Testing in Chrome 149+

1. Open **Google Chrome** and navigate to `chrome://flags/#enable-webmcp-testing`.
2. Toggle the flag to **Enabled** and restart Chrome.
3. Open DevTools (`Cmd + Option + I`), navigate to **Application > WebMCP**, and verify that the 5 registered tools appear:
   - `search_content`
   - `get_site_context`
   - `navigate_to`
   - `submit_inquiry`
   - `get_documentation`
4. Test direct execution in the Console:
   ```javascript
   const doc = await document.modelContext.executeTool('get_documentation', { slug: 'zero-trust-security' });
   console.log(doc.content);
   ```
5. Run the Lighthouse audit with the **Agentic Browsing** category enabled to verify a 100% pass ratio.

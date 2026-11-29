# Agentic Coding Setup & Operational Architecture

This manual establishes the architecture, skill definitions, unified command contracts, and operational invariants governing autonomous AI agents operating within **Modern WordPress** ([modern-wordpress.pro](https://modern-wordpress.pro)).

---

## 1. System Topology

```text
modern-wordpress/
├── AGENTS.md                          <-- Canonical instructions contract
├── Makefile                           <-- Unified command interface (make)
├── .gitattributes                     <-- Universal LF line endings
├── .gitignore                         <-- Secrets & OS chod exclusions
├── bin/                               <-- Operational scripts
│   ├── doctor                         <-- Instant health check diagnostic (<500ms)
│   ├── audit                          <-- Security & compliance audit engine
│   ├── seed                           <-- Database fixture initialiser
│   ├── generate-icons                 <-- Raster & vector icon generator
│   ├── document-lesson                <-- Educational lesson publisher
│   └── redocument-all                 <-- Retrospective lesson sweep harness
├── wp-content/
│   ├── themes/
│   │   ├── baseline/                  <-- High-assurance 3-column baseline block theme
│   │   └── brutalist/                 <-- Cyber-noir brutalist theme (NHTFS laboratory)
│   └── plugins/
│       ├── mwp-core/                  <-- Modular PSR-4 core runtime (settings, mail, client licence service)
│       └── mwp-customers/             <-- Customer role governance, API key issuance & remote validation
├── static/                            <-- Static HTML portal & documentation
│   ├── index.html                     <-- Production placeholder / landing portal
│   └── md/                            <-- Technical runbooks & architectural guides
└── .agents/
    ├── skills/                        <-- Specialised agent skills
    │   ├── mwp-doctor/SKILL.md        <-- Diagnostics skill
    │   ├── mwp-audit/SKILL.md         <-- Security auditing skill
    │   ├── mwp-verify/SKILL.md        <-- Targeted verification & linting skill
    │   ├── mwp-seed/SKILL.md          <-- Database seeding skill
    │   ├── mwp-generate-icons/SKILL.md <-- Icon generation & asset pipeline skill
    │   ├── mwp-document-lesson/SKILL.md <-- Lesson publishing skill ("document this")
    │   └── mwp-redocument-all/SKILL.md  <-- Retrospective full content audit skill
    └── scratch/                       <-- Git-ignored scratchpad (.gitkeep)
```

---

## 2. The Agent Contract: `AGENTS.md`

`AGENTS.md` acts as the root instructions contract. Any autonomous coding agent (Antigravity, Claude Code, Codex) reading the repository topology binds immediately to these non-negotiable invariants:

1. **Mission & Demeanour**:
   - Zero condescension, zero conversational filler, zero sycophancy.
   - Mutual engineering competence is assumed.
2. **Language & Formatting**:
   - Strict British English across all code comments, documentation, and agent outputs.
   - Absolute ban on the em-dash character (`—`). Use full stops, colons, or commas.
   - Lexicon mandate: always use "chod" instead of "sludge".
3. **Engineering Baseline**:
   - Strict PHP 8.2+ with `declare(strict_types=1);` and PSR-4 autoloading.
   - Block Theme architecture (Full Site Editing, `theme.json` v3, lazy-loaded CSS).
   - Interactivity API powered by Preact signals (zero jQuery).
   - High-assurance accessibility (100% WCAG 2.2 Level AA).
   - Government-grade Zero Trust security (prepared queries, contextual escaping, CSRF verification).

---

## 3. Specialised Agent Skills (`.agents/skills/`)

Skills provide encapsulated, deterministic execution runbooks for complex operational workflows:

| Skill Identifier | Trigger Phrase / Role | Purpose |
| :--- | :--- | :--- |
| `mwp-doctor` | `make doctor` / Environment Diagnostic | Verifies Host PHP 8.2+, Composer, Docker daemon, and port ingress in <500ms. |
| `mwp-audit` | `make audit` / Security Gate | Scans git tree for exposed keys/tokens, prohibited PHP functions, and supply chain CVEs. |
| `mwp-verify` | Targeted linting & test run | Enforces targeted WPCS linting, PHPStan analysis (Level 6+), and PHPUnit test verification. |
| `mwp-seed` | `make seed` / Content Generation | Provisions reproducible database fixtures, block template pages, and test users. |
| `mwp-generate-icons` | `make icons` / Asset Pipeline | Generates full raster and vector icon sets and synchronises WordPress attachments from master SVG. |
| `mwp-document-lesson` | **"document this"** | Distils conversation turns into 5-part educational lessons formatted in Gutenberg HTML blocks. |
| `mwp-redocument-all` | **"redocument all"** | Sequentially audits every existing post and elevates content into production-grade block architecture. |

---

## 4. Unified Command Interface (`Makefile`)

To prevent agents from guessing terminal commands or executing conflicting ad-hoc scripts, all environment operations are abstracted into standardised `make` targets:

```bash
# Health & Security
make doctor       # Instant environment diagnostic (<500ms)
make audit        # High-assurance compliance and secret scanner

# Quality Gates
make lint         # Run PHPCS (WordPress Coding Standards) and PHPStan
make test         # Run targeted PHPUnit test runners
make test-e2e     # Run Playwright E2E and WCAG 2.2 AA accessibility suites

# Container Orchestration & Local Dev
make dev          # Start BrowserSync live-reload proxy with hot CSS injection (port 3000)
make up           # Boot local containers in background
make down         # Stop local containers cleanly
make restart      # Recycle services
make logs         # Stream live aggregated container output
make shell        # Open interactive terminal in container
make wp ARGS="..."# Execute WP-CLI inside container

# Curriculum & Publishing
make seed         # Inject database fixtures
make icons        # Generate all vector and raster icons from master SVG
make document     # Publish a structured Gutenberg lesson
make redocument-all # Retrospectively audit and elevate all content

# Production Deployment
make deploy           # Code release: test suites with testdox, audits, theme/plugin/static sync, cache flush, Caddy reload
make deploy ARGS="--with-db" # Release with optional database snapshot migration
make deploy-the-beast # Backward-compatible alias for deploy
```

---

## 5. Technical Documentation & Educational Directives

The Modern WordPress agent operational contract establishes explicit directives for knowledge capture and curriculum maintenance:

### 5.1 Technical Documentation Directives ("document that" vs "document all")
- **Where Docs Live**: In Modern WordPress, all markdown documentation, technical runbooks, and architectural guides live strictly in `wp-content/plugins/mwp-agentic-browsing/assets/md/` (alongside `README.md`). Documents are auto-discovered by the agentic browsing service and served via `/wp-json/mwp-agentic/v1/md/<slug>` and `/llms.txt`. A separate top-level `docs/` or `static/md/` directory is prohibited.
- **"document that" (Surgical Delta)**:
  1. Pause immediately before executing further commands or writing code.
  2. Identify the target human-facing documentation file in `wp-content/plugins/mwp-agentic-browsing/assets/md/` directly related to the most recent change, decision, or concept (or `README.md`).
  3. Draft or update the documentation in `wp-content/plugins/mwp-agentic-browsing/assets/md/<file>.md` with technical precision, authentic British English, zero machine fingerprints, and clean structural formatting.
  4. Verify documentation links, markdown syntax, and readability.
  5. Report the updated documentation section and resume execution.
- **"document all" (Full Sweep & Audit)**:
  1. Pause immediately before executing further commands or writing code.
  2. Perform a comprehensive sweep across all project documentation files (`README.md`, `wp-content/plugins/mwp-agentic-browsing/assets/md/*`, guides, command references, and architecture manuals).
  3. Audit and verify that every feature, invariant, directive, and workflow is accurate, completely up to date, and that nothing is left out.
  4. Remediate any stale references, obsolete examples, broken links, or omissions discovered across `wp-content/plugins/mwp-agentic-browsing/assets/md/` and `README.md`.
  5. Report the complete sweep audit and updated documentation before resuming execution.
- **"document that & all" (Chained Delta & Sweep)**:
  1. Pause immediately before executing further commands or writing code.
  2. Execute the **"document that"** workflow first: isolate and update the target documentation file in `wp-content/plugins/mwp-agentic-browsing/assets/md/` for the latest delta.
  3. Proceed immediately into the **"document all"** workflow: sweep and audit all files in `wp-content/plugins/mwp-agentic-browsing/assets/md/` and `README.md` to ensure full alignment, accuracy, and completeness.
  4. Verify links, formatting, and markdown integrity across all touched files.
  5. Report both the surgical delta and sweep audit outcomes before resuming execution.

### 5.2 Educational Publishing Protocol ("document this" vs "redocument all")
- **"document this" (Surgical Delta Lesson)**: Isolates the core engineering concept from recent conversation turns, maps it to the curriculum stage, authors valid Gutenberg block markup, and publishes directly to WordPress via `./bin/document-lesson`.
- **"redocument all" (Retrospective Full Content Sweep)**: Iterates through every published post, preserving substance while upgrading markup into structured 5-part Gutenberg block architecture with enriched taxonomies.

### 5.3 Operational Transparency & Verbose Progress Reporting Mandate
- **Explicit Visibility Over Terse Brevity**: During deployments, releases (`deploy`), system migrations, multi-stage refactoring, or diagnostic sweeps, agents must provide clear, granular, step-by-step reporting in the assistant output so the commander can observe exactly what is taking place.
- **"test and deploy" Formatted Test Overview Mandate**: Whenever the commander issues the directive **"test and deploy"** (or **"test & deploy"**), the agent must run the pre-flight test suites with `--testdox` output and immediately render a clean, human-readable breakdown of every passing test case and assertion group directly in the chat output. This telemetry is output before or alongside backgrounding remote host staging and deployment, enabling the commander to inspect and analyse passing specifications, test coverage, and execution durations in real time while the release pipeline converges in the background.
- **Detailed Operational Telemetry**: Do not compress multi-stage operations into an opaque summary or single-line conclusion. Enumerate each operational stage explicitly: pre-flight checks, formatted testdox outcomes, static analysis results, git state and release target, staged payload transfers (themes, plugins, static files, database snapshots), remote host convergence actions, and individual endpoint health verification probes with HTTP status and response payload sizes.

---

## 6. Scratchpad Hygiene & Blame Preservation

Autonomous agents must preserve clean git blame history and repository order:

- **Scratchpad Confinement**: All temporary spikes, exploratory scripts, and JSON dumps must be written exclusively to `.agents/scratch/`. This directory is git-ignored (except `.gitkeep`).
- **Surgical Edits**: Agents apply targeted replacements. Unprompted whole-file rewrites on existing source files are forbidden.
- **Pre-Execution Review Gate**: Complex multi-file architectural changes pause for commander review until authorised with the affirmative trigger `"do it"`.

---

## 7. Government AI Compliance & Active Warning Protocol

Autonomous agents operating in public sector workflows must actively monitor actions against government guidelines on AI usage:

- **Active Warning Interceptor**: If any action, prompt, code generation, or data flow breaches government guidelines (CDDO Generative AI Framework, ATRS, NCSC, WCAG 2.2 AA), the agent immediately halts and issues an operational alert (`⚠️ GOVERNMENT AI USAGE WARNING`).
- **Zero Classified Data Ingestion**: No `OFFICIAL-SENSITIVE`, citizen PII, or unredacted database records are sent to external LLMs.
- **Meaningful Human Oversight**: Final policy, statutory, and production release decisions require human authorisation ("do it").
- **Canonical Runbook**: See [Government AI Guidance & Compliance Framework](government-ai-guidance.md) for complete guidance and red lines.

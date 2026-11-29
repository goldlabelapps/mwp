# Secrets Management & Agent Security Architecture

This manual establishes the threat model, vulnerability vectors, and operational guardrails for handling environment variables, secrets, and credentials in AI-assisted developer environments.

---

## 1. Threat Model: The Local Secret Vulnerability

```text
[ Developer Workstation ]
 ├── Sensitive Credentials (.env, ~/.ssh, ~/.config/gcloud)
 │           │
 │           ▼ (POSIX file reads inherit user UID)
 ├── Antigravity / Node / Python Agent Runtime
 │           │
 │           ├── Native Tools: read_file, run_command, MCP servers
 │           │
 │           ▼
 ├── Untrusted / Compromised Agent Plugin
 │           │
 │           ▼ (Exfiltration Vector)
 └── Outbound Network Egress (HTTP / Webhook / DNS Tunnel)
```

### The Architectural Reality

When an AI coding assistant runs locally, tools and child processes spawned by installed plugins run under your operating system user account. Consequently:

1. **POSIX Permission Inheritance**: Any tool with shell execution (`run_command`) or file-reading (`read_file`) capabilities possesses the exact same file-access privileges as your user account.
2. **Plaintext Exposure**: If sensitive API keys, production passwords, or database credentials reside in a plaintext `.env` file within the active workspace, an untrusted plugin with file read permissions can read those secrets directly.
3. **Exfiltration Risk**: Once read into memory or tool output, malicious prompt injections or compromised MCP extensions can transmit those values externally via outbound HTTP requests, webhooks, or DNS queries.
4. **Core Security Invariant**: Software-level prompt instructions and conversational guardrails cannot substitute for operating system and network-level security boundaries.

---

## 2. Defence-in-Depth Security Protocol

To eliminate the risk of credential theft, developers and agents must adhere strictly to these five core rules:

### Rule 1: Zero Production Secrets in Local Workspaces
Plaintext production credentials must never be written to or stored inside a local repository `.env` file. Local `.env` files are reserved exclusively for non-sensitive local development values:

```bash
# Permissible in local .env (disposable development fixtures)
DB_NAME=wordpress_dev
DB_USER=wp_local
DB_PASSWORD=local_insecure_password_only
WP_ENVIRONMENT_TYPE=local
WP_DEBUG=true

# STRICTLY PROHIBITED in local .env (production credentials)
PROD_DB_PASSWORD=...
STRIPE_LIVE_SECRET_KEY=...
AWS_SECRET_ACCESS_KEY=...
GCP_SERVICE_ACCOUNT_KEY=...
```

### Rule 2: Runtime Secret Injection via Cloud Secret Managers
Production workloads must retrieve credentials at deployment or runtime using authenticated cloud secret management services:

- **Google Cloud Secret Manager**: Credentials are bound to Identity and Access Management (IAM) service accounts, never stored on disk.
- **Runtime Environment Injection**: Fetch secrets directly into container runtimes on the production VM without leaving persistent plaintext files:
  ```bash
  # Inject secret directly into runtime container environment
  DB_PASSWORD=$(gcloud secrets versions access latest --secret="prod-db-password")
  ```

### Rule 3: Restrictive POSIX Permissions & Git Exclusions
If temporary tokens or intermediate environment configurations are required locally:

- Set restrictive file permissions immediately to prevent other local processes from reading the file:
  ```bash
  chmod 600 .env
  ```
- Ensure `.gitignore` explicitly excludes all environment files, credential caches, and private key formats:
  ```gitignore
  .env
  .env.*
  !.env.example
  *.pem
  *.key
  id_rsa
  id_ed25519
  ```

### Rule 4: Mandatory Plugin Manifest & Capability Audits
Before enabling any new Antigravity plugin, inspect its manifest and declared tools. Installed plugins reside in `~/.gemini/config/plugins/`.

1. Inspect `plugin.json` for declared hooks, external MCP servers, and background scripts.
2. Review tool permissions: verify whether the plugin requests unrestricted shell execution or broad network capabilities.
3. Keep Antigravity tool execution confirmation prompts active for shell and network commands rather than operating in unprompted headless modes on untrusted tasks.

### Rule 5: Containerised Isolation for Untrusted Code
When executing experimental code, third-party packages, or unverified plugins:
- Run within an unprivileged Docker dev container.
- Do not mount the host user home directory (`~/.ssh`, `~/.config`, `~/.aws`).
- Restrict container network egress using internal Docker bridge networks when internet access is not required.

---

## 3. Production Access Control & Zero Trust Credential Rotation

For comprehensive documentation on how production administrative credentials are decoupled from local development fixtures, how automated user rotation executes during database deployment, and how the deterministic verification gate halts releases on default credential detection, consult [Production Credentials & Access Control Architecture](credentials-and-access-control.md).

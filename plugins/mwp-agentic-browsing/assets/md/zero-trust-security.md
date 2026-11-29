# Zero Trust Security & Nonce Governance

Modern WordPress operates under government-grade Zero Trust principles, treating all incoming network traffic and user inputs as untrusted.

## Security Invariants

### 1. Zero Raw SQL Queries
All database mutations and queries must utilise `$wpdb->prepare()`. Direct variable interpolation in SQL strings is strictly forbidden.

### 2. Contextual Output Escaping
Markup emission requires explicit escaping:
- `esc_html()` for inner text content.
- `esc_attr()` for HTML attribute values.
- `esc_url()` for URI endpoints.
- `wp_kses_*()` for rich block fragments.

### 3. Nonce & Capability Verification
Every mutation endpoint (REST routes, POST submissions, AJAX handlers) must verify:
- `current_user_can()` check for role authorisation.
- `check_admin_referer()` or `wp_verify_nonce()` with `X-WP-Nonce` header.

### 4. Prohibited PHP Constructs
The following constructs are strictly forbidden across all plugins and themes:
- `eval()`
- `unserialize()` on untrusted input
- `extract()`
- Direct process execution (`exec()`, `shell_exec()`, `system()`, `passthru()`)

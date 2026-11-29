# Customer Accounts, API Keys & Remote Licensing Architecture

This document specifies the architecture, security invariants, role governance, and verification protocols for customer accounts, cryptographic API key issuance, and remote licence validation in Modern WordPress.

---

## 1. Architectural Overview & Dual-Plugin Topology

Modern WordPress separates customer account governance and client-side licence consumption into two decoupled, modular PSR-4 plugins:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        MODERN WORDPRESS LICENSING ECOSYSTEM                            │
└────────────────────────────────────────────────────────────────────────────────────────┘
                                            │
        ┌───────────────────────────────────┴───────────────────────────────────┐
        ▼                                                                       ▼
┌───────────────────────────────────────────────┐       ┌───────────────────────────────────────────────┐
│              SERVER AUTHORITY                 │       │               CLIENT CONSUMER                 │
│                mwp-customers                  │       │                   mwp-core                    │
│          (modern-wordpress.pro)               │       │         (Distributed Installations)           │
├───────────────────────────────────────────────┤       ├───────────────────────────────────────────────┤
│ • Governs customer roles                      │       │ • Consumes API Key via Admin UI               │
│   (mwp_customer & mwp_paying_customer)        │       │ • Dispatches remote verification request      │
│ • Automagic cryptographic key issuance        │       │ • Implements 24-hour transient caching        │
│   (mwp_live_<hex> via CSPRNG)                 │       │   (mwp_licence_status)                        │
│ • User meta persistence & fair usage tracking │       │ • Fail-open resilience posture                │
│ • Public REST endpoint:                       │       │ • Interactive connection & status dashboard   │
│   POST /wp-json/mwp/v1/validate-key           │       │ • Transactional email & telemetry integration │
│ • Admin customer profile management           │       │                                               │
└───────────────────────────────────────────────┘       └───────────────────────────────────────────────┘
                                                ▲                       │
                                                │  POST /validate-key   │
                                                └───────────────────────┘
                                                    JSON Verification
```

### Separation of Concerns
1. **Server Authority (`mwp-customers`)**:
   - Runs exclusively on the flagship platform (`modern-wordpress.pro`).
   - Acts as the single source of truth for customer identities, tier entitlement, and cryptographic key validity.
   - Enforces terms of service and fair usage policy acknowledgement.
2. **Client Consumer (`mwp-core`)**:
   - Installed across any Modern WordPress runtime, client development environment, or downstream tenant.
   - Accepts customer API keys, verifies connectivity against the remote licensing authority, and caches verification status locally to eliminate latency and network brittleness.

---

## 2. Customer Roles & Capability Governance

WordPress core user roles (`subscriber`, `contributor`, `author`, `editor`, `administrator`) are tailored for publishing workflows rather than digital commerce, API access, or subscription tiers. 

`mwp-customers` defines dedicated customer roles within `ModernWordPress\Customers\Roles\CustomerRoleManager`:

| Role Identifier | Display Label | Capabilities | Purpose |
| :--- | :--- | :--- | :--- |
| `mwp_customer` | Customer | `read`, `view_mwp_account` | Free tier account. Granted access to free documentation, public API sandbox, and community features. |
| `mwp_paying_customer` | Paying Customer | `read`, `view_mwp_account`, `download_mwp_plugins`, `access_mwp_support` | Commercial subscriber. Entitled to premium plugin downloads, priority support, and production API rate limits. |

### Capability Protection Matrix
- **`view_mwp_account`**: Governs access to the frontend account dashboard (`[mwp_account]` shortcode) and customer profile self-service tools.
- **`download_mwp_plugins`**: Authorises release zip package retrieval from protected endpoints.
- **`access_mwp_support`**: Unlocks authenticated priority ticket dispatch.

Roles are registered cleanly during plugin activation via `CustomerRoleManager::ensure_roles_exist()` and safely cleaned up during uninstallation.

---

## 3. Cryptographic API Key Issuance

API keys in Modern WordPress are generated using a cryptographically secure pseudo-random number generator (CSPRNG) to guarantee collision resistance and prevent predictability.

### 3.1 Key Generation Algorithm
Implemented in `ModernWordPress\Customers\Services\ApiKeyService::generate_key()`:

```php
public function generate_key(): string {
    return self::KEY_PREFIX . bin2hex( random_bytes( 16 ) );
}
```

- **Prefix**: `mwp_live_` provides immediate human and machine readability, allowing security scanners and log filters to detect key leakage deterministically.
- **Entropy**: 16 bytes (128 bits) of raw cryptographic randomness from `random_bytes()`, encoded into a 32-character hexadecimal string.
- **Format**: `mwp_live_[a-f0-9]{32}` (total string length: 41 characters).

### 3.2 User Metadata Storage Schema
API key credentials and audit timestamps are stored in `wp_usermeta`:

| Meta Key | Data Type | Description |
| :--- | :--- | :--- |
| `mwp_api_key` | `string` | Unique active API key for the user. |
| `mwp_api_key_created_at` | `int` | Unix timestamp of key creation or last regeneration. |
| `mwp_fair_usage_accepted` | `string` | Boolean indicator (`1` or `0`) recording user agreement to fair usage terms. |

### 3.3 Automagic Key Provisioning
When a user is created with or promoted to `mwp_customer` or `mwp_paying_customer`:
1. The `ApiKeyService` listens on `user_register` and `profile_update` hooks.
2. If the user possesses a customer role and lacks an existing API key, a new key is minted and persisted automatically.
3. If an existing key is present, it is preserved to avoid disrupting existing client deployments.

---

## 4. Remote Licence Verification REST API

`mwp-customers` exposes a public, unauthenticated REST API endpoint for remote key validation within `ModernWordPress\Customers\Api\LicenseValidationController`:

```text
POST /wp-json/mwp/v1/validate-key
```

### 4.1 Request Payload
The endpoint expects a JSON payload containing the client API key:

```json
{
  "api_key": "mwp_live_9a7b3c2d1e0f4a5b6c7d8e9f0a1b2c3d"
}
```

### 4.2 Validation Logic & Status Codes
1. **Input Sanitisation**: The incoming key is stripped of whitespace and normalised via `sanitize_text_field()`.
2. **Format Assertion**: The key must match the regex `^mwp_live_[a-f0-9]{32}$`. Malformed keys return immediate HTTP 400 (`mwp_invalid_key_format`).
3. **Database Lookup**: Queries `wp_usermeta` using `$wpdb->prepare()` to identify the user associated with `mwp_api_key`.
4. **Account State Verification**: Asserts the user exists, is active, and possesses an authorised role (`mwp_customer`, `mwp_paying_customer`, or `administrator`).

### 4.3 Response Payloads

#### Valid Commercial Subscription (HTTP 200 OK)
```json
{
  "valid": true,
  "status": "active",
  "tier": "paying",
  "role": "mwp_paying_customer",
  "user_id": 42,
  "fair_usage_accepted": true,
  "message": "Licence key verified successfully."
}
```

#### Valid Free Account (HTTP 200 OK)
```json
{
  "valid": true,
  "status": "active",
  "tier": "free",
  "role": "mwp_customer",
  "user_id": 88,
  "fair_usage_accepted": true,
  "message": "Licence key verified successfully."
}
```

#### Unknown or Revoked Key (HTTP 200 OK with `valid: false` or HTTP 404)
```json
{
  "valid": false,
  "status": "invalid",
  "message": "The provided API key is invalid or has been revoked."
}
```

---

## 5. Client Consumption & Transient Caching (`mwp-core`)

Querying a remote server on every page load or administrative request is an operational anti-pattern. It introduces high latency, consumes external server bandwidth, and risks crashing the client site if the remote licensing server experiences downtime.

`ModernWordPress\Core\Services\ApiKeyService` implements a robust caching and fail-safe strategy:

```text
[ Client Request: is_valid() ]
             │
             ▼
[ Check WordPress Transient: mwp_licence_status ]
             │
       ┌─────┴─────┐
       │           │
   Cached?      Expired / Empty?
       │           │
       │ (Hit)     ▼
       │      [ Remote HTTP POST to /validate-key ]
       │           │
       │     ┌─────┴─────┐
       │     │           │
       │  Success?    Network Error?
       │     │           │
       │     ▼           ▼
       │  [ Store in Transient ]    [ Fail-Open Grace Posture ]
       │  (TTL: 86400 seconds)      (Serve cached fallback / log error)
       │     │           │
       └─────┬───────────┘
             │
             ▼
[ Return Validation State ]
```

### 5.1 Transient Storage Architecture
- **Transient Key**: `mwp_licence_status`
- **Time to Live (TTL)**: 86,400 seconds (24 hours).
- **Cache Eviction**: The cache is evicted immediately when an administrator updates or regenerates their API key in `/wp-admin/admin.php?page=modern-wordpress-settings`.

### 5.2 Fail-Open Resilience Posture
If the remote licensing server is temporarily unreachable due to network partitions, maintenance, or edge routing issues:
- `mwp-core` logs the network diagnostic warning to `error_log`.
- Client sites do not halt with fatal errors or lock administrators out of their dashboard.
- The service enters a grace evaluation state, ensuring zero site downtime.

### 5.3 Suite-Wide Sibling Invariant: MWP Core Licensing Gate
Crucially, Modern WordPress PWA (`mwp-pwa`), Modern WordPress Agentic Browsing (`mwp-agentic-browsing`), and Modern WordPress Lingua (`mwp-lingua`) require an active API key validated through MWP Core (`mwp-core`) to operate.

If the core plugin lacks a valid key:
- **MWP PWA**: Dynamic web app manifest compilation, service worker orchestration, and intelligent offline caching remain completely inactive.
- **MWP Agentic Browsing**: Machine discovery via `/llms.txt`, WebMCP declarative and imperative tools, and accessibility tree integrity services remain completely inactive.
- **MWP Lingua**: Locale switching, multi-lingual post draft synchronisation, and language switcher rendering remain completely inactive.
- **Administrative Telemetry**: Each sibling plugin displays an actionable warning banner and administrative notice directing administrators to configure an API key within MWP Core settings (`/wp-admin/admin.php?page=modern-wordpress-settings`).

---

## 6. WordPress Administrative Interfaces

### 6.1 Server Authority: Customer Profile Screen
Administrators managing customers in `mwp-customers` can view and govern API keys directly on `/wp-admin/user-edit.php`:

- **API Key Display**: Read-only display of the user active `mwp_live_*` key with quick-copy clipboard support.
- **Key Generation & Regeneration**: Administrative controls to reissue a compromised or expired key.
- **Audit Timestamp**: Displays the exact ISO date and time the key was generated.
- **Fair Usage Status**: Displays whether the customer has acknowledged the fair usage terms.

### 6.2 Client Consumer: Modern WordPress Dashboard
On client installations running `mwp-core`, administrators manage their connection at `/wp-admin/admin.php?page=modern-wordpress-settings`:

- **Connection Card**: Displays active server origin (`https://modern-wordpress.pro`) and live connection health.
- **Key Input & Masking**: Sensitive key input field with secure masking and validation indicators.
- **Instant Verification Trigger**: Dispatches a real-time validation probe to update transient status on demand.
- **Fair Usage Modal**: Requires affirmative user consent before enabling automated synchronisation pipelines.

---

## 7. Verification & Automated Test Suite

Both plugins are covered by high-assurance automated tests ensuring 100% assertion validity:

### 7.1 Automated Tests Summary
- **`tests/ApiKeyServiceTest.php`**: Verifies cryptographic key generation, prefix assertions, transient caching behaviour, and fail-open handling.
- **`tests/CustomersPluginTest.php`**: Tests customer role registration, user creation hooks, REST API `/validate-key` endpoints, and capability checks.
- **`tests/SettingsControllerTest.php`**: Validates admin settings sanitisation, nonce verification, and settings rendering.

### 7.2 Running Test Suites
```bash
# Run unit and integration tests across all plugins
make test

# Run security audit on customer data models
make audit
```

---

## 8. Production Customer Preservation Gate (Deployment Protection)

Because production customer accounts, customer tiers (`mwp_customer`, `mwp_paying_customer`), and issued API keys (`mwp_api_key`) reside exclusively in the live database on the server, local development database snapshots must never overwrite customer records.

The deployment engine (`bin/deploy` / `make deploy`) enforces a strict two-layer defence:
1. **Code-First Releases by Default (`make deploy`)**: The live database is completely untouched during routine releases.
2. **Automated Customer Preservation Gate (`make deploy-db-mwp` or `make deploy ARGS="--with-db"`)**: When a database migration is explicitly requested, the release engine automatically extracts all customer accounts (`WHERE ID != 1`), user metadata (`WHERE user_id != 1`), and customer application state (`wp_desktop_mode_*`, `wp_openstation_*`) using `mariadb-dump` before import, and restores them immediately post-import using `INSERT IGNORE`. Customer logins, API keys, and access tiers are 100% preserved.

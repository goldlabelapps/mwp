# Transactional Email Architecture: WordPress & Resend Integration

This runbook documents the engineering architecture, configuration, and security controls for sending production transactional email via [Resend](https://resend.com) across **Modern WordPress** (`modern-wordpress.pro`) and **Not Here To Fuck Spiders** (`notheretofuckspiders.art`).

---

## 1. Why WordPress Email is Notoriously Tricky

Email delivery in WordPress has historically been one of the most fragile and misunderstood aspects of the platform. In traditional hosting environments, WordPress relies on its pluggable `wp_mail()` function, which acts as a wrapper around the open-source `PHPMailer` library.

When unconfigured, three systemic failures occur:

1. **The PHP `mail()` Fallback & Lack of MTA**: By default, `PHPMailer` delegates delivery to the native PHP `mail()` function. In modern containerised architectures (Docker, Kubernetes, Alpine, or minimal PHP-FPM images), there is no local Mail Transfer Agent (such as Postfix or Sendmail) installed. Consequently, calls to `wp_mail()` silently fail or throw unhandled exceptions.
2. **Arbitrary Cloud IP Reputation**: Even if a local MTA is running on a cloud virtual machine (e.g. Google Cloud Platform, AWS, or Hetzner), modern cloud provider IP ranges have low or non-existent sender reputations. In addition, major cloud providers strictly block outbound traffic on port 25 to prevent spam. Emails sent directly from a VM IP are almost universally discarded or marked as spam by Gmail, Microsoft 365, and Yahoo.
3. **The `wordpress@` Sender Identity Mismatch**: By default, WordPress constructs the `From` address using `wordpress@` concatenated with the host server name (e.g. `wordpress@localhost` or `wordpress@<SERVER_IP>`). Modern email infrastructure rejects unaligned senders because the `From` address does not match authenticated DKIM, SPF, or DMARC identities.
4. **Third-Party Plugin Chod**: The common ecosystem response to this problem is installing bloated third-party plugins (such as WP Mail SMTP or FluentSMTP). These plugins frequently introduce database bloat, tracking telemetry, upgrade nag screens, and security vulnerabilities. None of this chod is required when modern PHP 8.2+ and native WordPress hooks can resolve the problem in fewer than 60 lines of clean, testable code.

---

## 2. Architectural Blueprint

Our architecture enforces a zero-third-party-plugin policy. We resolve transactional email using native WordPress hooks orchestrated by our modular PSR-4 core plugins (`ModernWordPress\Core` and `Nhtfs\Core`).

### Dual-Environment Behaviour

```text
                               +-----------------------------+
                               |     WordPress Core Call     |
                               |          wp_mail()          |
                               +--------------+--------------+
                                              |
                                              v
                               +-----------------------------+
                               |     Modern MailService      |
                               |    (phpmailer_init hook)    |
                               +--------------+--------------+
                                              |
                     +------------------------+------------------------+
                     |                                                 |
         [Local Environment]                                  [Production Environment]
     WP_ENVIRONMENT_TYPE === 'local'                     WP_ENVIRONMENT_TYPE === 'production'
                     |                                                 |
                     v                                                 v
       +----------------------------+                    +----------------------------+
       |       Mailpit Relay        |                    |        Resend Relay        |
       |  Host: mailpit             |                    |  Host: smtp.resend.com     |
       |  Port: 1025                |                    |  Port: 465 (SMTPS)         |
       |  Auth: None                |                    |  Auth: User 'resend'       |
       |  UI:   http://localhost:8025|                   |  Pass: RESEND_API_KEY      |
       +----------------------------+                    +----------------------------+
```

1. **Development & Testing (`local`)**:
   - Outbound emails route through our local containerised Mailpit instance (`host: mailpit`, `port: 1025`).
   - Emails never leak to real recipients during development.
   - Developers inspect rendered HTML, raw MIME headers, and multipart boundaries in the local web UI (`http://localhost:8025`).

2. **Production (`production`)**:
   - Outbound emails route securely to `smtp.resend.com` on port 465 using implicit SSL/TLS encryption.
   - Authentication uses username `resend` and the production `RESEND_API_KEY`.
   - Sender identities are strictly bound to authenticated domain records.

---

## 3. Domain Alignment & Cryptographic Verification

Resend enforces RFC-compliant email authentication. Both production domains require three complementary DNS records configured in Cloudflare.

### Domain 1: Modern WordPress (`modern-wordpress.pro`)

| Record Type | Hostname / Name | Value / Target | Purpose |
| :--- | :--- | :--- | :--- |
| **TXT** | `resend._domainkey` | `p=MIGfMA0GCS...IDAQAB` | **DKIM**: Cryptographic signature proving email authenticity. |
| **MX** | `bounces` | `send.forge.rmta.net` (Priority 10) | **Custom Return-Path**: Directs delivery status and bounce handling. |
| **TXT** | `bounces` | `v=spf1 ip4:52.3.252.119 ... ~all` | **SPF**: Authorises Resend delivery infrastructure to send on behalf of the domain. |
| **TXT** | `_dmarc` | `v=DMARC1; p=quarantine; ...` | **DMARC**: Instructs receivers to quarantine unauthenticated messages. |

* **Canonical Sender**: `noreply@modern-wordpress.pro` or `hello@modern-wordpress.pro`
* **Sender Name**: `Modern WordPress`

### Domain 2: Not Here To Fuck Spiders (`notheretofuckspiders.art`)

| Record Type | Hostname / Name | Value / Target | Purpose |
| :--- | :--- | :--- | :--- |
| **TXT** | `resend._domainkey` | `p=MIGfMA0GCS...IDAQAB` | **DKIM**: Cryptographic signature proving email authenticity. |
| **MX** | `bounces` | `send.forge.rmta.net` (Priority 10) | **Custom Return-Path**: Directs delivery status and bounce handling. |
| **TXT** | `bounces` | `v=spf1 ip4:52.3.252.119 ... ~all` | **SPF**: Authorises Resend delivery infrastructure to send on behalf of the domain. |
| **TXT** | `_dmarc` | `v=DMARC1; p=none;` | **DMARC**: Informs mailbox providers that SPF and DKIM are monitored. |

* **Canonical Sender**: `noreply@notheretofuckspiders.art` or `contact@notheretofuckspiders.art`
* **Sender Name**: `Not Here To Fuck Spiders`

> [!NOTE]
> Cloudflare proxying must remain **DNS only** (grey cloud) for all mail-related DNS records. Cloudflare cannot proxy SMTP traffic on free or standard tiers.

---

## 4. Native Service Implementation (`MailService`)

Instead of relying on third-party plugins, we introduce a dedicated, singleton `MailService` inside the PSR-4 core plugin: `ModernWordPress\Core\Services\MailService` (and its counterpart `Nhtfs\Core\Services\MailService`).

### The Hooks Utilised

1. **`phpmailer_init` (Action)**:
   Receives a reference to the global `PHPMailer` instance immediately before transmission. If running in production with a valid `RESEND_API_KEY`, it switches `PHPMailer` to SMTP mode, targets `smtp.resend.com:465`, enables SSL encryption, and passes authentication credentials. In local environments, it points directly to `mailpit:1025`.

2. **`wp_mail_from` (Filter)**:
   Intercepts the envelope and header sender address. If WordPress attempts to use its default `wordpress@...` pattern, the filter overwrites it with the authenticated environment address (`RESEND_FROM_EMAIL` or `WP_MAIL_FROM`).

3. **`wp_mail_from_name` (Filter)**:
   Replaces the generic "WordPress" sender name with the configured site title (`RESEND_FROM_NAME` or `WP_MAIL_FROM_NAME`).

4. **`wp_mail_failed` (Action)**:
   Catches any `WP_Error` instances returned during transmission failure and logs the specific SMTP transcript code to standard error or debug logs for deterministic troubleshooting.

---

## 5. Environment Variables & Secret Management

All sensitive credentials and environment overrides are injected via standard environment variables or defined in `wp-config.php`.

```bash
# ==============================================================================
# Transactional Email (Resend & Local Mailpit)
# ==============================================================================
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxxxxxxxxx"
RESEND_FROM_EMAIL="noreply@modern-wordpress.pro"
RESEND_FROM_NAME="Modern WordPress"
RESEND_SMTP_HOST="smtp.resend.com"
RESEND_SMTP_PORT="465"
```

In accordance with our Zero Trust security contract:
- The `RESEND_API_KEY` is strictly confined to server-side environment variables and is never checked into Git.
- Local development automatically defaults to Mailpit when `RESEND_API_KEY` is omitted.

---

## 6. Verification & Operational Testing Runbook

### Administrative Interface & Live Telemetry

Administrators can configure and verify outbound mail delivery directly through the Modern WordPress dashboard at [`/wp-admin/admin.php?page=modern-wordpress-settings`](http://localhost:8080/wp-admin/admin.php?page=modern-wordpress-settings):

1. **Routing Modes**: Toggle between Automatic Domain Routing, Force Containerised Mailpit (port 1025), and Force Resend SMTP (port 465).
2. **Sender Identity**: Customise the sender address and display name with automatic domain alignment fallbacks.
3. **One-Click Diagnostic Dispatch**: Trigger an instant test email directly from the sidebar diagnostic card to confirm PHPMailer connectivity without leaving the admin interface.
4. **Live Telemetry & Diagnostics**: View live relay status, authenticated sending domain, and environment parameters in real time.

### Command-Line Dispatch (WP-CLI)

To test email delivery via WP-CLI inside the container:

```bash
# 1. Dispatch a test message via WP-CLI inside the container
make wp ARGS="eval '\$sent = wp_mail(\"test@example.com\", \"Test Dispatch\", \"Testing Resend transactional delivery\"); var_dump(\$sent);'"

# 2. Check WordPress error logs if transmission fails
docker compose logs wordpress --tail=50

# 3. For local testing, verify the message arrived in Mailpit
open http://localhost:8025
```

By following this pattern, both sites achieve zero-chod, production-grade transactional email delivery with 100% cryptographic alignment and zero third-party plugin overhead.

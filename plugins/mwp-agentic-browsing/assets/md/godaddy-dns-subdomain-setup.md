# Configuring Subdomains in GoDaddy DNS

This runbook provides the step-by-step operational procedure for binding a subdomain (such as `learn.modern-wordpress.pro`) to the Modern WordPress production server via GoDaddy DNS.

---

## 1. Architecture Overview

```text
[ Browser / Client ]
          │
          │ Resolves learn.modern-wordpress.pro
          ▼
[ GoDaddy Authoritative Nameservers ]
(e.g. ns01.domaincontrol.com / ns02.domaincontrol.com)
          │
          │ Returns GCP Static External IP: 34.16.50.74
          ▼
[ Google Cloud VM (wp-lab-live: 34.16.50.74) ]
          │
          │ Ingress Ports 80 (HTTP) & 443 (HTTPS TCP/UDP)
          ▼
   [ Caddy v2 Reverse Proxy ]
   (Automatic TLS Termination & Let's Encrypt ACME)
          │
          ▼
   [ Isolated WordPress Webroot ]
   (/var/www/html/modern-wordpress)
```

---

## 2. Crucial GoDaddy DNS Invariants

When adding host records in GoDaddy, keep these operational rules in mind:

### The Subdomain Name Prefix Rule (Avoid FQDN Appending)
In GoDaddy's DNS interface, the **Name** field expects only the subdomain prefix.
- **Correct**: Enter `learn`
- **Incorrect**: Do not enter `learn.modern-wordpress.pro`

> [!WARNING]
> If you enter `learn.modern-wordpress.pro` into GoDaddy's Name field, GoDaddy automatically appends your apex domain, creating the broken record `learn.modern-wordpress.pro.modern-wordpress.pro`. This results in an immediate `NXDOMAIN` failure for your intended URL.

### Record Type: Direct A Record vs CNAME
- **Recommended (A Record)**: Map the host directly to the static external IPv4 address (`34.16.50.74`). This ensures single-hop DNS resolution with zero CNAME lookup latency.
- **Alternative (CNAME Record)**: Points `learn` to the apex alias `@`. Whilst valid, direct A records avoid aliasing complexity across older recursive resolvers.

---

## 3. Step-by-Step GoDaddy Dashboard Configuration

### Step 1: Access Domain Portfolio
1. Log in to your [GoDaddy Account](https://account.godaddy.com/).
2. Navigate to **My Products** or open the [Domain Portfolio](https://dcc.godaddy.com/control/portfolio).
3. Locate **`modern-wordpress.pro`** in your domain list.

### Step 2: Open DNS Management
1. Click on the domain name or select the ellipsis menu (`...`) and click **Manage DNS** (or navigate to the **DNS** tab).
2. Verify that **DNS Records** table is visible and that your nameservers are set to default GoDaddy nameservers (`domaincontrol.com`).

### Step 3: Add the Subdomain Record
1. Click the **Add New Record** (or **Add**) button above the DNS table.
2. Complete the form with the following values:

| Field | Setting / Value | Technical Purpose |
| :--- | :--- | :--- |
| **Type** | `A` | Maps IPv4 host directly to server IP |
| **Name** | `learn` | Yields target subdomain `learn.modern-wordpress.pro` |
| **Value** / **Data** | `34.16.50.74` | Static external IP address of Google Cloud VM |
| **TTL** | `1/2 Hour` (or `600 seconds`) | Minimises DNS propagation latency |

3. Click **Save** (or **Add Record**).

---

## 4. Automated Certificate Issuance (Let's Encrypt via Caddy)

Once the GoDaddy DNS record is saved:

1. **Zero Manual SSL Generation**: You do not need to install certbot, create certificate signing requests, or upload SSL certificates to GoDaddy.
2. **On-Demand ACME Handshake**: The production Caddy reverse proxy on the Google Cloud VM is already configured for `learn.modern-wordpress.pro`.
3. **Automated Validation**: As soon as traffic hits `https://learn.modern-wordpress.pro`, Caddy automatically performs the ACME HTTP-01 challenge against Let's Encrypt over port 80.
4. **Certificate Storage**: Caddy signs, fetches, and installs the certificate into `/var/lib/caddy/.local/share/caddy/certificates/` in under 5 seconds.

---

## 5. Verification & Diagnostic Commands

Run these targeted commands from your local terminal to verify propagation and endpoint health:

### 1. Verify DNS Propagation
```bash
# Check resolution via your default resolver
host learn.modern-wordpress.pro

# Query Google Public DNS directly
dig @8.8.8.8 +short learn.modern-wordpress.pro

# Query Cloudflare Public DNS directly
dig @1.1.1.1 +short learn.modern-wordpress.pro
```

Expected output:
```text
34.16.50.74
```

### 2. Verify HTTPS Response & TLS Handshake
Once DNS resolves to `34.16.50.74`, probe the live production endpoint:

```bash
curl -I https://learn.modern-wordpress.pro
```

Expected HTTP response headers:
```http
HTTP/2 200
content-type: text/html; charset=UTF-8
server: Caddy
```

---

## 6. Multi-Site Fleet Summary

All subdomains on the Google Cloud host share the single static IP address and are routed to their respective containerised or isolated docroots via Caddy host matching:

| Subdomain | Environment / Purpose | Production Docroot | Database |
| :--- | :--- | :--- | :--- |
| `modern-wordpress.pro` | Primary Engineering Ecosystem | `/var/www/html/modern-wordpress` | `modern_wordpress_live` |
| `learn.modern-wordpress.pro` | Educational Curriculum Portal | `/var/www/html/modern-wordpress` | `modern_wordpress_live` |
| `ed-tech.co` | GOV.UK Design System Baseline | `/var/www/html/government` | `wpgovernment_live` |
| `notheretofuckspiders.art` | Cyber-Noir Storytelling Laboratory | `/var/www/html/notheretofuckspiders` | `wpnotheretofuckspiders_live` |

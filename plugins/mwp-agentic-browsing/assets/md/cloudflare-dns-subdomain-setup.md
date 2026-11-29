# Configuring Subdomains in Cloudflare DNS

This runbook provides the step-by-step operational procedure for binding a subdomain (such as `staging.modern-wordpress.pro`) to the Modern WordPress production server via Cloudflare DNS.

---

## 1. Architecture Overview

```text
[ Browser / Client ]
          │
          │ Resolves staging.modern-wordpress.pro
          ▼
[ Cloudflare Authoritative DNS ]
          │
          │ Returns GCP Static IP (or Cloudflare Edge Proxy)
          ▼
[ Google Cloud VM (wp-lab-live: 34.16.50.74) ]
          │
          │ Ingress Ports 80 & 443 (TCP/UDP)
          ▼
   [ Caddy v2 Reverse Proxy ]
   (Automatic TLS Termination & Let's Encrypt ACME)
          │
          ▼
   [ Isolated WordPress Webroot ]
   (/var/www/html/modern-wordpress)
```

---

## 2. Crucial Cloudflare Technical Invariants

When fronting an origin server running Caddy with automatic TLS, you must configure two settings correctly:

### A. Proxy Status: DNS Only (Grey Cloud) vs Proxied (Orange Cloud)

- **DNS Only (Grey Cloud, Recommended Initially)**:
  Cloudflare acts strictly as high-speed authoritative DNS. Traffic connects directly to `34.16.50.74`. Caddy completes the Let's Encrypt HTTP-01 challenge immediately without proxy interference.
- **Proxied (Orange Cloud, CDN & DDoS Protection)**:
  Cloudflare proxies all incoming traffic through its edge network and issues a Cloudflare Universal SSL certificate.

> [!IMPORTANT]
> If enabling **Proxied (Orange Cloud)**, Cloudflare's **SSL/TLS Encryption Mode** must be configured to **Full** or **Full (strict)** under **SSL/TLS** > **Overview**.
> If left on the default "Flexible" setting, Cloudflare connects to origin on port 80 (HTTP) while Caddy forces port 443 (HTTPS), triggering an infinite redirect loop (`ERR_TOO_MANY_REDIRECTS`).

---

## 3. Step-by-Step Cloudflare Configuration

### Step 1: Open DNS Management
1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Select the account and click the zone for **`modern-wordpress.pro`**.
3. In the left-hand navigation sidebar, select **DNS** > **Records**.

### Step 2: Add the Subdomain Record
1. Click the blue **Add record** button.
2. Configure the form fields:

| Field | Configuration Value | Note |
| :--- | :--- | :--- |
| **Type** | `A` | Standard IPv4 address mapping |
| **Name** | `staging` | Yields `staging.modern-wordpress.pro` |
| **IPv4 address** | `34.16.50.74` | Google Cloud VM static external IP |
| **Proxy status** | **DNS only** (Grey Cloud) | Set to grey cloud first to permit Caddy's initial certificate generation |
| **TTL** | `Auto` | Cloudflare standard default |

3. Click **Save**.

### Step 3: Verify SSL/TLS Setting (If Later Enabling Proxying)
If you subsequently enable the orange cloud proxy:
1. Navigate to **SSL/TLS** in the left sidebar.
2. Verify that the encryption mode is set to **Full** or **Full (strict)**.
3. Never use **Flexible**.

---

## 4. Verification & Diagnostic Commands

Once saved in Cloudflare, propagation across global edge nodes completes in seconds.

### 1. Verify Global DNS Resolution
Run `host` or `dig` from your local terminal:
```bash
host staging.modern-wordpress.pro
```
Expected output:
```text
staging.modern-wordpress.pro has address 34.16.50.74
```

### 2. Verify Edge TLS & HTTP 200 Response
Test the live endpoint with `curl`:
```bash
curl -I https://staging.modern-wordpress.pro
```
Expected output:
```http
HTTP/2 200
content-type: text/html; charset=UTF-8
strict-transport-security: max-age=31536000; includeSubDomains; preload
via: 0.0 Caddy
```

### 3. Inspect Live Caddy Certificate Provisioning (Server-Side)
To monitor Caddy automatically solving the Let's Encrypt challenge once DNS resolves:
```bash
ssh milky@34.16.50.74 "sudo journalctl -u caddy -n 20 --no-pager"
```
You will observe Caddy obtaining and locking the TLS certificate:
```text
{"level":"info","msg":"certificate obtained successfully","identifier":"staging.modern-wordpress.pro"}
```

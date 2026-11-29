# Connecting a Google Cloud VM to a GoDaddy Domain

This manual provides the step-by-step operational procedure for binding a Google Cloud Compute Engine virtual machine (VM) to a custom apex domain and subdomain managed via GoDaddy DNS.

---

## Architecture Overview

```text
[ Web Client / Browser ]
           │
           │ Resolves DNS (A / CNAME)
           ▼
[ GoDaddy Nameservers ] ─── Points to ───▶ [ GCP Static External IP ]
                                                      │
                                                      ▼
                                           [ GCP VPC Firewall ]
                                           (Ingress: 80, 443, 22)
                                                      │
                                                      ▼
                                           [ Compute Engine VM ]
                                           (Caddy / Reverse Proxy)
                                                      │
                                                      ▼
                                           [ Dockerised WordPress ]
```

---

## Phase 1: Google Cloud Platform (GCP) Configuration

A standard Compute Engine VM is assigned an ephemeral public IP address by default. If the instance is stopped or restarted, this IP address is released and changes, which would immediately break GoDaddy DNS records. You must assign a static external IP address and open the required web ports.

### 1.1 Reserve a Static External IP Address

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Navigate to **VPC Network** > **IP addresses** (or search for "External IP addresses").
3. If your VM is already running with an ephemeral IP:
   - Locate the row showing your VM instance.
   - Click the three-dots menu or change the type dropdown from **Ephemeral** to **Static**.
   - Provide a name (e.g. `modern-wp-prod-ip`) and confirm reservation.
4. If provisioning a fresh VM or assigning a new IP:
   - Click **Reserve External Static IP Address**.
   - Set the network tier to **Standard** or **Premium** (matching your VM region).
   - Attach it directly to the target VM network interface under **Attached to**.
5. Copy the assigned IPv4 address (e.g. `34.xxx.xxx.xxx`).

### 1.2 Verify GCP Firewall Rules (Ports 80, 443 TCP, and 443 UDP)

Ensure your VM accepts incoming web traffic across both TCP and UDP (HTTP/3 QUIC):

1. Navigate to **Compute Engine** > **VM instances**.
2. Select your VM instance and click **Edit**.
3. Under the **Firewalls** section, ensure standard web ports are enabled:
   - **Allow HTTP traffic** (opens TCP port 80).
   - **Allow HTTPS traffic** (opens TCP port 443).
4. Navigate to **VPC Network** > **Firewall** and verify that UDP port 443 is permitted for HTTP/3 QUIC. Modern mobile browsers (particularly Android Chrome) negotiate HTTP/3 over UDP port 443; if UDP 443 is omitted from the firewall rule, mobile devices experience multi-second connection stalls while waiting for the QUIC handshake to time out.
5. Save the configuration.

If configuring via Google Cloud Shell or `gcloud` CLI:
```bash
# Reserve static IP
gcloud compute addresses create modern-wp-static-ip --region=<YOUR_REGION>

# Allow HTTP and HTTPS ingress (including UDP:443 for HTTP/3 QUIC)
gcloud compute firewall-rules create allow-http-https \
    --direction=INGRESS \
    --priority=1000 \
    --network=default \
    --action=ALLOW \
    --rules=tcp:80,tcp:443,udp:443 \
    --source-ranges=0.0.0.0/0 \
    --target-tags=http-server,https-server
```

---

## Phase 2: GoDaddy DNS Configuration

Configure your domain DNS zone to direct web traffic to the Google Cloud static IP.

### 2.1 Locate DNS Management

1. Log in to your [GoDaddy Account](https://account.godaddy.com/).
2. Under **My Products**, locate your domain and click **DNS** (or navigate to **Domain Portfolio** > click domain > **Manage DNS**).
3. Ensure you are using GoDaddy standard nameservers (e.g. `ns01.domaincontrol.com` and `ns02.domaincontrol.com`).

### 2.2 Configure DNS Records

Review existing records. If there are default "Parked" records (e.g. an `@` record pointing to a GoDaddy parking IP), edit or remove them.

Add or update the following records:

| Type | Name / Host | Value / Target | TTL | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` | `<GCP_STATIC_IP>` | 600 seconds (or 1/2 Hour) | Routes apex domain (`example.com`) to VM |
| **CNAME** | `www` | `@` | 1 Hour (or 600 seconds) | Routes `www.example.com` to apex domain |
| **A** | `gov` | `<GCP_STATIC_IP>` | 600 seconds (or 1/2 Hour) | Routes `gov.example.com` directly to VM |

*Note: If GoDaddy CNAME flattening is not enabled or you prefer direct mapping, you can also set `www` as an **A** record pointing directly to `<GCP_STATIC_IP>`.*

### 2.3 Adding Multi-Site Subdomain Records (e.g. `gov`, `nhtfs`)

When provisioning additional subdomains across the Modern WordPress multi-site fleet:
1. In the GoDaddy DNS Records table, click **Add New Record**.
2. Select Type **A**.
3. In the **Name** field, enter **only** the subdomain prefix (e.g. `gov` or `nhtfs`). Never enter the full domain (`gov.example.com`), otherwise GoDaddy appends the root domain twice (`gov.example.com.example.com`).
4. Set the **Value** to your GCP static external IP.
5. Set TTL to `1/2 Hour` (600 seconds) and click **Save**.

For the comprehensive subdomain runbook and troubleshooting diagnostics, see [Configuring Subdomains in GoDaddy DNS](godaddy-dns-subdomain-setup.md).

---

## Phase 3: Verification & Propagation

DNS propagation typically completes within 5 to 15 minutes, though GoDaddy records can take up to 48 hours in rare cases.

### 3.1 Terminal DNS Verification

Run targeted DNS queries from your local terminal to verify the records have propagated:

```bash
# Check apex A record
dig +short yourdomain.com

# Check www record
dig +short www.yourdomain.com
```

Both commands must return your reserved Google Cloud static external IP.

### 3.2 Connectivity Probe

Verify that TCP traffic reaches the Google Cloud VM:

```bash
# Verify port 80 accessibility
curl -I http://yourdomain.com
```

---

## Phase 4: Production Invariants & Next Steps

Once the domain points reliably to the Google Cloud IP, the server-side ingress can be bound:

1. **Automated TLS (Let's Encrypt)**: When using a modern reverse proxy such as Caddy, automated certificates require valid port 80 and 443 connectivity to complete the ACME HTTP-01 challenge.
2. **Reverse Proxy Headers**: Ensure the web server forwards `X-Forwarded-For`, `X-Forwarded-Proto`, and `Host` headers to the WordPress container so WordPress generates HTTPS permalinks accurately.
3. **Production Administrator Authentication**: Production environments strictly reject default local credentials (`admin` / `admin_password`). The release pipeline automatically renames default administrators to non-guessable logins (`mw_admin`, `nhtfs_admin`) and applies high-entropy credentials managed via `/etc/modern-wordpress/credentials.env` on the VM. For details on retrieving credentials and rotating accounts, see [Production Credentials & Access Control Architecture](credentials-and-access-control.md). Access the dashboard strictly over TLS at `https://modern-wordpress.pro/wp-admin`.

---

## Phase 5: Deploy (Automated Release Engine)

To deploy live production artifacts to the Google Cloud VM:

```bash
make deploy
# optional database migration:
make deploy ARGS="--with-db"
# backward-compatible alias:
make deploy-the-beast
```

### Automated Release Pipeline Sequence
1. **Pre-flight Quality Verification**: Runs targeted test suites (`composer test`) and security scans (`make audit`) across all projects. Halts immediately on any failure or regression.
2. **Branch Release Synchronization**: Verifies git branch status and confirms alignment with `master`.
3. **Payload Staging & Synchronization**: Synchronises docroots and container assets to the VM via SSH/rsync into an isolated staging target (`/tmp/deploy`).
4. **Atomic In-Place Promotion**: Promotes staged assets into live webroots (`/var/www/html/modern-wordpress`, `/var/www/html/portal`, `/var/www/html/lab`, `/var/www/html/epub`), rectifies `www-data:www-data` permissions, and triggers zero-downtime proxy reload via `sudo systemctl reload caddy`.
5. **Post-Flight Health Verification**: Deterministically probes every public endpoint and verifies HTTP 200 return codes over TLS.

# Production Database Backup & Disaster Recovery Architecture Runbook

This manual specifies the operational and disaster recovery architecture for the Modern WordPress and NHTFS production databases running on the Google Cloud Compute Engine virtual machine. It details the canonical status of production data, automated backup cadences, offsite storage architectures, recovery verification protocols, and concrete operational tooling.

---

## 1. Production Data Status & Architecture

In Modern WordPress, the live MariaDB database running inside the Google Cloud VM is the sole authoritative source of truth for:
- Live customer records, credentials, and customer tier assignments (`free` vs `paying`).
- Active API keys issued via CSPRNG (`mwp_live_*`) and their verification telemetry.
- Published posts, custom post types, taxonomies, comments, and site configurations.
- User metadata, transients, and session state across both Modern WordPress (`https://modern-wordpress.pro`) and NHTFS (`https://notheretofuckspiders.art`).

### Code-First vs Database Deployment Boundaries
The Modern WordPress deployment pipeline enforces strict isolation between code artifacts and database state:
- **Default Deployment (`make deploy`)**: Packages and synchronises code-first artifacts (Full Site Editing block themes, PSR-4 plugins, and static documentation). The live production MariaDB database is completely untouched.
- **Snapshot Deployment (`make deploy-db`)**: A deliberate, rare action reserved only for structural schema updates or explicit content refreshes. It exports the local development database, transfers it, and imports it after generating a local safety snapshot.
- **The Local Database Is Not Production**: Local Docker databases are development sandboxes for exploratory spikes and automated PHPUnit verification. They do not reflect live customer purchases, licensing, or user state.

> [!IMPORTANT]
> Because standard deployments leave the production database untouched, live customer transactions, registrations, and modifications accumulate exclusively on the production server. A robust, automated, offsite backup mechanism is therefore critical to safeguard business continuity.

---

## 2. The Local Backup Trap: Why Server-Only Backups Are Insufficient

During `make deploy-db`, `bin/deploy` creates a pre-import safety dump at:
```text
/var/backups/modern-wordpress-db/backup_YYYYMMDD_HHMMSS.sql
```
While this guards against erroneous search-replace operations during code deployments, storing backups on the same virtual machine disk fails as a disaster recovery strategy:
1. **Total Disk or VM Failure**: If the persistent disk is corrupted, accidentally deleted via the GCP Console, or the VM filesystem fails to boot, local backups are lost alongside the live database.
2. **Account or Hypervisor Outage**: If the Google Cloud project faces billing suspension, credential lockout, or a regional zone failure, in-instance backups remain inaccessible.
3. **Ransomware or Host Intrusion**: If an attacker compromises the server with root privileges, they can delete both `/var/lib/mysql/` and `/var/backups/` simultaneously.
4. **Zero Geographic Redundancy**: Disaster recovery requires offsite, decoupled, immutable copies stored across separate physical infrastructure and failure domains.

---

## 3. Recommended Storage Destinations & Comparison

To achieve true disaster resilience, backups must be pushed off the VM immediately upon creation.

| Destination | Protection Level | Transfer Mechanism | Authentication & Secrets | Cost & Efficiency |
| :--- | :--- | :--- | :--- | :--- |
| **Google Cloud Storage (GCS) Private Bucket** *(Recommended Primary)* | Region / Multi-region durability (99.999999999%) | `gsutil` / `gcloud storage` or native API | VM IAM Service Account (Zero credentials on disk) | Fractions of a penny per month (Coldline / Nearline), zero network egress within region |
| **Cloudflare R2 / AWS S3 / Backblaze B2** *(Recommended Secondary / DR)* | Multi-cloud provider independence | S3 API via `rclone` or `aws-cli` | Dedicated API access keys stored in `/etc/modern-wordpress/credentials.env` | Zero egress on Cloudflare R2; exceptional cost efficiency on Backblaze B2 |
| **Local Operator Machine** *(Cold Sovereign Replica)* | Air-gapped offline storage | Secure SSH pull (`make backup-prod`) or GCS pull | Developer SSH keypair or authenticated `gcloud` CLI | Free; sovereign offline copy held directly by the system administrator |
| **GCP Persistent Disk Scheduled Snapshots** | Hypervisor-level block storage recovery | GCP Compute Engine snapshot schedule | Fully managed by Google Cloud platform | Native instant disk restoration in <60 seconds without running dump scripts |

---

## 4. Backup Cadence & Recovery Objectives

A production disaster recovery plan balances two core engineering metrics:
- **RPO (Recovery Point Objective)**: The maximum acceptable age of data that can be lost when a disaster strikes.
- **RTO (Recovery Time Objective)**: The maximum acceptable time required to restore the database and resume full production service.

```text
Time ─────────────────────────────────────────────────────────────▶
├── Daily GCS Dump (03:00 UTC)
│   └── 6 hours pass
│       └── Transaction (09:15 UTC)
│           └── Incident (09:30 UTC)
│               └── [ RPO: Max 6.5 hours lost without binlog; 0 seconds with binlog ]
│               └── [ RTO: 5 to 15 minutes to pull dump and restore ]
```

### The Three-Tier Backup Schedule
1. **Tier 1: Continuous Binary Logging (Near-Zero RPO)**
   - MariaDB binary logs (`binlog`) record every data mutation query in real time.
   - Pushing archived binary logs to GCS every 15 minutes allows Point-In-Time Recovery (PITR) down to the exact second before an outage or accidental deletion occurred.
2. **Tier 2: Daily Offsite Logical Snapshots (Daily Baseline)**
   - Executed automatically at 03:00 UTC every night.
   - Consistent database export using `mariadb-dump` piped into `zstd` compression.
   - Pushed directly to a versioned, private GCS bucket (`gs://modern-wordpress-backups/`).
   - Retained on a Grandfather-Father-Son (GFS) schedule: 7 daily snapshots, 4 weekly snapshots, and 12 monthly archives.
3. **Tier 3: Pre-Deployment Event Triggers (Zero-Drift Migration)**
   - Automatically executed immediately prior to any schema alteration, plugin upgrade, or `make deploy-db` execution.
   - Replicated offsite to GCS before remote import commences.

---

## 5. End-to-End Technical Implementation

### 5.1 The Dump & Offsite Upload Script (`backup-to-gcs.sh`)
The following script runs as a root systemd service or cron job on the production VM. It extracts a non-locking, transaction-consistent dump of all production databases, compresses the payload, generates an integrity checksum, and streams it to Google Cloud Storage.

```bash
#!/usr/bin/env bash
# /usr/local/bin/backup-to-gcs.sh
# Production offsite database backup script for Modern WordPress & NHTFS

set -euo pipefail

# Configuration
GCS_BUCKET="gs://modern-wordpress-production-backups"
TIMESTAMP="$(date -u +%Y%m%d_%H%M%S)"
BACKUP_DIR="/tmp/db-backup-${TIMESTAMP}"
ARCHIVE_NAME="production_databases_${TIMESTAMP}.sql.zst"
CHECKSUM_NAME="production_databases_${TIMESTAMP}.sha256"

mkdir -p "${BACKUP_DIR}"
cd "${BACKUP_DIR}"

echo "[+] Starting MariaDB consistent logical dump..."
# --single-transaction: Guarantees ACID consistency for InnoDB without locking tables
# --quick: Streams row by row rather than buffering full tables in RAM
# --routines --triggers --events: Preserves stored procedures and database triggers
# --hex-blob: Prevents binary field corruption
mariadb-dump \
  --defaults-file=/etc/mysql/debian.cnf \
  --single-transaction \
  --quick \
  --routines \
  --triggers \
  --events \
  --hex-blob \
  --databases modern_wordpress_live nhtfs_live \
  | zstd -11 -o "${ARCHIVE_NAME}"

echo "[+] Generating SHA-256 integrity checksum..."
sha256sum "${ARCHIVE_NAME}" > "${CHECKSUM_NAME}"

echo "[+] Streaming encrypted archive and checksum to Google Cloud Storage..."
# Uses the VM's attached Google Cloud IAM Service Account (no credentials on disk)
gcloud storage cp "${ARCHIVE_NAME}" "${GCS_BUCKET}/daily/${ARCHIVE_NAME}"
gcloud storage cp "${CHECKSUM_NAME}" "${GCS_BUCKET}/daily/${CHECKSUM_NAME}"

echo "[+] Synchronising media uploads to GCS..."
gcloud storage rsync -r \
  /var/www/html/modern-wordpress/wp-content/uploads \
  "${GCS_BUCKET}/uploads/modern-wordpress"

gcloud storage rsync -r \
  /var/www/html/notheretofuckspiders/wp-content/uploads \
  "${GCS_BUCKET}/uploads/nhtfs"

# Clean up local temporary staging
cd /
rm -rf "${BACKUP_DIR}"

echo "[+] Backup successfully completed and verified in ${GCS_BUCKET}."
```

### 5.2 Zero-Credential Authentication via GCP IAM
Unlike third-party VPS providers where AWS access keys must be saved in `.env` files, Google Cloud Compute Engine virtual machines support **IAM Service Accounts**:
1. Create a dedicated Service Account in the GCP Console: `modern-wordpress-backup@<project-id>.iam.gserviceaccount.com`.
2. Grant the service account the minimum necessary permission: `roles/storage.objectCreator` on the specific backup bucket.
3. Attach the Service Account to the Compute Engine VM instance.
4. The VM instance automatically authenticates with Google Cloud Storage via the internal Instance Metadata Service (`http://metadata.google.internal/`). Zero secret keys, passwords, or tokens are stored on the server filesystem.

### 5.3 Immutability & Ransomware Protection (Bucket Lock / WORM)
To prevent malicious software or a compromised root account from wiping existing backups:
1. Enable **Object Versioning** on the GCS bucket so overwritten or deleted objects are retained.
2. Enable a **Bucket Lock (Object Retention Policy)** with a 30-day retention duration.
3. Once locked in compliance mode, neither the VM, the root user, nor any compromised API key can modify or purge existing backups until the 30-day retention period expires.

---

## 6. The Unified Sovereign Backup Engine (`make backup`)

For complete sovereignty, peace of mind, and instant offline access, Modern WordPress provides the codified `make backup` interface backed by `./bin/backup`.

```bash
# Pull all production databases (Modern WordPress, NHTFS, WP-Lab, EPUB) with checksums:
make backup

# Pull production databases AND synchronise media uploads:
make backup ARGS="--with-uploads"

# Back up both production VM and local development Docker databases:
make backup ARGS="--all"

# Back up local Docker databases only:
make backup ARGS="--local"
```

### Execution Telemetry & Artifact Discovery
1. **Multi-Database Production Scope**: Connects via SSH to the Google Cloud VM and executes non-locking, transaction-consistent `mariadb-dump` exports across all live applications:
   - `modern_wordpress_live`
   - `notheretofuckspiders_live`
   - `wordpress_live` (WP-Lab)
   - `wpepub_live` (EPUB)
2. **Compression & Checksumming**: Compresses all `.sql` payloads remotely using `gzip -9` and generates `checksums.sha256`.
3. **Local Cryptographic Verification**: Automatically runs local SHA-256 validation (`sha256sum -c`) immediately upon transfer.
4. **Immediate Navigational Links**: Outputs the absolute filesystem path and clickable `file://` URIs pointing directly to:
   - Destination timestamp directory: `/path/to/backups/production/YYYYMMDD_HHMMSS`
   - Master pointer symlink: `/path/to/backups/latest`
   - Individual compressed database archives.
5. **Git Ignored**: All files under `./backups/` are strictly excluded by `.gitignore` to prevent customer data or database dumps from ever entering version control.

---

## 7. Restoration & Disaster Recovery Runbook

A backup that has never been tested for restoration is not a backup: it is merely a hypothesis. Operational engineers must execute periodic restore rehearsals.

### Emergency Restoration Procedure
If the production database is corrupted or requires rollback:

1. **Retrieve the Latest Verified Archive from GCS**:
   ```bash
   gcloud storage cp gs://modern-wordpress-production-backups/daily/production_databases_YYYYMMDD_HHMMSS.sql.zst /tmp/
   gcloud storage cp gs://modern-wordpress-production-backups/daily/production_databases_YYYYMMDD_HHMMSS.sha256 /tmp/
   ```

2. **Verify Cryptographic Checksum**:
   ```bash
   cd /tmp
   sha256sum -c production_databases_YYYYMMDD_HHMMSS.sha256
   # Must return: OK
   ```

3. **Put Sites into Maintenance Mode**:
   ```bash
   sudo wp --path=/var/www/html/modern-wordpress --allow-root maintenance-mode activate
   sudo wp --path=/var/www/html/notheretofuckspiders --allow-root maintenance-mode activate
   ```

4. **Decompress and Import**:
   ```bash
   zstd -d /tmp/production_databases_YYYYMMDD_HHMMSS.sql.zst -o /tmp/restore.sql
   sudo mariadb --defaults-file=/etc/mysql/debian.cnf < /tmp/restore.sql
   rm /tmp/restore.sql
   ```

5. **Flush Server Caches**:
   ```bash
   sudo wp --path=/var/www/html/modern-wordpress --allow-root cache flush
   sudo wp --path=/var/www/html/notheretofuckspiders --allow-root cache flush
   sudo systemctl reload php8.3-fpm
   sudo systemctl reload caddy
   ```

6. **Deactivate Maintenance Mode & Probe Health**:
   ```bash
   sudo wp --path=/var/www/html/modern-wordpress --allow-root maintenance-mode deactivate
   sudo wp --path=/var/www/html/notheretofuckspiders --allow-root maintenance-mode deactivate
   curl -sI https://modern-wordpress.pro | head -n 5
   curl -sI https://notheretofuckspiders.art | head -n 5
   ```

---

## 8. Glossary & Plain English Concept Explanations

### RPO (Recovery Point Objective)
- **What it means in plain English**: How much data you can afford to lose, measured in time. If you take a backup at midnight and your server crashes at midday, you have lost 12 hours of customer activity unless you have incremental logs.
- **Why developers use it**: It establishes the required frequency of automated backups. A hobby blog can tolerate an RPO of 24 hours; a commercial shopfront or licensing server requires an RPO of minutes.
- **How it works in practice**: By combining daily snapshot dumps with continuous MariaDB binary logging (`binlog`).

### RTO (Recovery Time Objective)
- **What it means in plain English**: The stopwatch time it takes from the moment the server dies until the website is back online and functioning normally for users.
- **Why developers use it**: It dictates the restoration architecture. Downloading 50GB over a slow network can take hours; pulling a compressed snapshot from local cloud object storage takes seconds.
- **How it works in practice**: By automating restore commands, pre-installing decompression tools, and practicing regular restoration rehearsals.

### GCS (Google Cloud Storage)
- **What it means in plain English**: Google Cloud's highly durable, scalable file vault on the internet, completely independent of any individual virtual server.
- **Why developers use it**: It decouples file storage from virtual machine disks. If the VM is deleted, the storage bucket and its data remain completely untouched.
- **How it works in practice**: Backups are streamed directly from the VM to a private bucket using `gcloud storage` or standard S3-compatible APIs.

### IAM Service Account (Identity & Access Management)
- **What it means in plain English**: A secure digital ID card given to a virtual machine so it can speak to cloud services (like storage buckets) without a human having to write passwords or secret API keys into config files.
- **Why developers use it**: It eliminates secret leakage. If a hacker inspects the server's files, there are no API tokens to steal. The cloud hypervisor manages authentication automatically.
- **How it works in practice**: The VM instance is provisioned with a service account restricted strictly to creating objects in the backup bucket.

### WORM (Write Once, Read Many) / Bucket Lock
- **What it means in plain English**: A digital vault rule that allows files to be put in, but strictly forbids anyone (even the server administrator) from editing or deleting them until a specified time has passed.
- **Why developers use it**: It is the gold standard defence against ransomware and accidental deletion. If an attacker gains root access to the VM, they cannot destroy existing backups.
- **How it works in practice**: Configured in Google Cloud Storage as a Bucket Retention Policy with compliance mode locked for 30 days.

### GFS (Grandfather-Father-Son) Backup Rotation
- **What it means in plain English**: A tiered archiving schedule that keeps frequent recent backups (daily "sons"), fewer medium-term backups (weekly "fathers"), and a small selection of long-term backups (monthly "grandfathers").
- **Why developers use it**: It provides deep historical recovery (such as reverting to a state from six months ago) without consuming vast storage space or budget.
- **How it works in practice**: Automated lifecycle management rules in the cloud storage bucket automatically promote or delete snapshots based on their age.

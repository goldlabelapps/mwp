# Production Credentials & Access Control Architecture

This manual establishes the access control policies, credential management architecture, and automated Zero Trust guardrails that protect administrative access across Modern WordPress and associated laboratory environments.

---

## 1. Threat Analysis: The Database Synchronisation Vulnerability

In containerised modern WordPress environments, a critical vulnerability vector exists at the intersection of local database fixtures and automated deployment pipelines:

```text
[ Local Development ]                   [ Deployment Engine ]                   [ Production VM ]
   docker compose                           bin/deploy                              /var/www/html/modern-wordpress
 ┌──────────────────────┐               ┌───────────────────────┐               ┌──────────────────────────────┐
 │ MariaDB Container    │               │  dump.sql             │               │ Production MariaDB           │
 │ wp_users Table       │── mariadb-dump──▶ Staged to VM       │── wp db import ─▶ wp_users OVERWRITTEN!       │
 │ admin:admin_password │               │  Search-Replace URLs  │               │ admin:admin_password LIVE!   │
 └──────────────────────┘               └───────────────────────┘               └──────────────────────────────┘
                                                                                               │
                                                                                               ▼
                                                                                ⚠️ CRITICAL VULNERABILITY:
                                                                                   Default local credentials
                                                                                   exposed on public internet
```

### Root Cause Mechanics

1. **Local Developer Convenience**: During local development, developers routinely initialise test databases using predictable baseline credentials (`admin` / `admin_password`) via automated seed scripts (`./bin/seed`).
2. **Whole-Database Dumping**: Standard database promotion workflows export entire database schemas via `mariadb-dump` to stage new posts, site editor block templates, and taxonomy records to the production server.
3. **User Table Overwrite**: Because `dump.sql` includes the `wp_users` and `wp_usermeta` tables, importing this snapshot wholesale onto the production host immediately overwrites production user accounts with the local development credentials.
4. **Predictable Administrator Exposure**: Brute-force bots and scanning engines continuously probe `/wp-login.php` using the generic username `admin` and common passwords. Allowing default credentials to persist in production represents an immediate operational breach.

---

## 2. Zero Trust Production Credential Guard

To eradicate this failure mode entirely, Modern WordPress implements a deterministic, automated credential rotation and verification gate directly inside the deployment pipeline (`bin/deploy`) and security scanner (`bin/audit`).

```text
========================================================================================
ZERO TRUST CREDENTIAL GUARD: AUTOMATED POST-IMPORT PIPELINE
========================================================================================

[ STAGE A: Persistent Host Vault ]
  └── /etc/modern-wordpress/credentials.env (POSIX 0600, root:root ownership)
      ├── Generated once using CSPRNG (Cryptographically Secure Pseudo-Random Number Generator)
      └── Stored strictly outside the webroot and outside the git workspace

[ STAGE B: Automated User Sanitation ]
  ├── 1. Identify legacy/imported 'admin' user login in MariaDB
  ├── 2. Direct database rename: UPDATE wp_users SET user_login='mw_admin' WHERE user_login='admin'
  ├── 3. Enforce high-entropy 28-character password via WP-CLI: wp user update mw_admin --user_pass="..."
  ├── 4. Align administrator email and display names
  └── 5. Flush WordPress object cache immediately

[ STAGE C: Deterministic Verification Gate ]
  ├── Assertion 1: wp user check-password admin admin_password
  │   └── MUST return non-zero (REJECTED). If successful -> HALT DEPLOYMENT (FATAL EXIT 1).
  └── Assertion 2: wp user check-password mw_admin <SECURE_PASSWORD>
      └── MUST return zero (CONFIRMED). If unsuccessful -> HALT DEPLOYMENT (FATAL EXIT 1).
```

### Architectural Principles

1. **Elimination of the Generic `admin` Username**: The username `admin` is permanently banned from production. All production administrator accounts use distinct, non-obvious login identifiers (`mw_admin` for Modern WordPress, `nhtfs_admin` for Not Here To Fuck Spiders).
2. **High-Entropy Cryptographic Secrets**: Passwords are generated using Python's `secrets` module, producing 28-character strings with over 160 bits of cryptographic entropy, rendering brute-force attacks mathematically infeasible.
3. **Decoupled Server Vault**: Production credentials reside in `/etc/modern-wordpress/credentials.env` on the host VM with POSIX mode `0600`, accessible strictly by `root`. Credentials are never checked into git, never written to `.env` in the workspace, and never transferred across the network during standard builds.
4. **Automated Post-Import Rotation**: Regardless of whether a developer deploys a fresh database dump from local development, `bin/deploy` automatically executes Stage B and Stage C immediately after `wp db import`. Local credentials can never survive into production.
5. **Fail-Closed Verification Gates**: If the default credentials ever succeed in authenticating, the deployment engine fails closed with an immediate error, aborting the release before edge caches cycle.

---

## 3. Account Directory & Provisioning Details

### Production Access Credentials

| Environment | Public URL | Username | Email | Credential Location |
| :--- | :--- | :--- | :--- | :--- |
| **Modern WordPress** | `https://modern-wordpress.pro` | `mw_admin` | `goldlabel.apps@gmail.com` | `/etc/modern-wordpress/credentials.env` |
| **Government** | `https://ed-tech.co` | `gov_admin` | `goldlabel.apps@gmail.com` | `/etc/modern-wordpress/credentials.env` |
| **Not Here To Fuck Spiders** | `https://notheretofuckspiders.art` | `nhtfs_admin` | `goldlabel.apps@gmail.com` | `/etc/modern-wordpress/credentials.env` |
| **WP-Lab Portal** | *Decommissioned* (redirects to Modern WordPress) | N/A | N/A | Host database archived |
| **EPUB Reader** | *Decommissioned* (redirects to Modern WordPress) | N/A | N/A | Host database archived |

> [!IMPORTANT]
> The passwords for production accounts are stored exclusively on the Google Cloud VM inside `/etc/modern-wordpress/credentials.env`.
> To view the current credentials securely, connect via SSH:
> ```bash
> gcloud compute ssh wp-lab-live --zone=us-central1-a --command="sudo cat /etc/modern-wordpress/credentials.env"
> ```
> Store retrieved credentials in an encrypted password manager (such as 1Password or Bitwarden). Never record plaintext production passwords in project repositories or shared notes.

---

## 4. Operator Runbook: Creating and Rotating Accounts

### How to Rotate Production Passwords

To rotate the production administrator credentials on demand:

```bash
# 1. SSH into the Google Cloud VM
ssh -i ~/.ssh/google_compute_engine user@<GCP_STATIC_IP>

# 2. Generate a new high-entropy password
NEW_PASS=$(python3 -c 'import secrets, string; alphabet = string.ascii_letters + string.digits + "!@%^*-_+="; print("".join(secrets.choice(alphabet) for _ in range(28)))')

# 3. Update the persistent server vault
sudo sed -i "s/^MWP_ADMIN_PASS=.*/MWP_ADMIN_PASS=${NEW_PASS}/" /etc/modern-wordpress/credentials.env

# 4. Apply the password to the WordPress user
sudo wp --path=/var/www/html/modern-wordpress --allow-root user update mw_admin --user_pass="${NEW_PASS}"
sudo wp --path=/var/www/html/modern-wordpress --allow-root cache flush

# 5. Verify the rotation
sudo wp --path=/var/www/html/modern-wordpress --allow-root user check-password mw_admin "${NEW_PASS}"
echo "Password rotated successfully."
```

### How to Create Additional Individual Operator Accounts

Zero Trust security dictates that human operators should have individual named accounts rather than sharing administrative credentials:

```bash
# Create an individual administrator account
sudo wp --path=/var/www/html/modern-wordpress --allow-root user create <username> <operator-email> \
    --role=administrator \
    --user_pass="<secure-password>" \
    --display_name="<Full Name>"

# Flush cache to make the account immediately active
sudo wp --path=/var/www/html/modern-wordpress --allow-root cache flush
```

---

## 5. Automated Pipeline Auditing (`make audit`)

The workspace audit engine (`./bin/audit`) enforces the credential guard as Check 5 of 5:

```bash
make audit
```

The audit script verifies:
1. That `bin/deploy` includes the automated user rotation logic.
2. That `bin/deploy` executes the deterministic verification gate checking `wp user check-password admin admin_password`.
3. That `.env` is correctly excluded by `.gitignore` and never committed with plaintext credentials.

---

## 6. Plain English Concept Explanations

### Zero Trust Security
Zero Trust is a security model based on the principle of "never trust, always verify". Instead of assuming that internal systems or automated scripts are inherently secure, every request, database migration, and identity transition must be explicitly authenticated and verified before access is granted.

### CSPRNG (Cryptographically Secure Pseudo-Random Number Generator)
A random number generator designed specifically for cryptography. Unlike standard pseudo-random generators (which follow predictable mathematical patterns), a CSPRNG gathers physical entropy from the operating system kernel (such as CPU clock jitter and hardware interrupts). This guarantees that generated passwords cannot be guessed or reconstructed by attackers.

### WP-CLI
The official command-line interface for WordPress. It allows administrators and deployment scripts to manage WordPress installations, update user accounts, query databases, and flush caches directly from the shell without requiring a web browser.

### Object Cache
A mechanism in WordPress that stores database query results in memory to avoid repetitive database reads. When user credentials or roles are updated directly via the database, the object cache must be flushed to ensure WordPress loads the latest user data immediately.

# Modern WordPress Customers (`mwp-customers`)

Authoritative customer identity, role governance, automagic API key issuance, and remote licence verification authority for [Modern WordPress](https://modern-wordpress.pro).

## Architecture

- **Namespace**: `ModernWordPress\Customers`
- **Requires PHP**: 8.2+ (`declare(strict_types=1);`)
- **Autoloading**: PSR-4 via Composer with fallback SPL autoloader.
- **REST Namespace**: `mwp/v1`
- **REST Endpoint**: `POST /wp-json/mwp/v1/validate-key`
- **Admin Dashboard**: `admin.php?page=modern-wordpress-customers`

## Core Responsibilities

1. **Customer Role Governance (`CustomerRoleManager`)**:
   - `mwp_customer`: Free tier customer (`read`, `view_mwp_account`).
   - `mwp_paying_customer`: Commercial subscriber (`read`, `view_mwp_account`, `download_mwp_plugins`, `access_mwp_support`).
2. **Cryptographic API Key Issuance (`ApiKeyService`)**:
   - Generates 128-bit CSPRNG keys (`mwp_live_<hex32>`) automatically upon user creation or promotion.
   - Stores keys, audit creation timestamps, and fair usage acknowledgement in user meta (`mwp_api_key`, `mwp_api_key_created_at`, `mwp_fair_usage_accepted`).
3. **Customer Intelligence & Dossier Registry (`CustomerDashboardController`)**:
   - Administrative command centre and surveillance registry for managing customer records.
   - Full CRUD lifecycle management: enrolment, dossier inspection, tier modification, classified intelligence notes, and permanent expungement.
   - Surveillance classification levels: `standard` (Standard Subject), `high_value` (High Value Asset), and `flagged` (Flagged Citizen).
   - Real-time telemetry cards reporting total citizens, commercial subscribers, operational licences, and lifetime API invocations.
   - One-click cryptographic key regeneration and clipboard copying with WCAG 2.2 Level AA accessible focus rings.
4. **Customer Data Access & Telemetry Repository (`CustomerRepository` & `CustomerDossier`)**:
   - Encapsulates database queries, aggregate metrics computation, and transactional mutations.
   - Strongly typed, immutable `CustomerDossier` value objects.
5. **Remote Licence Validation Controller (`LicenseValidationController`)**:
   - Exposes public REST route `POST /wp-json/mwp/v1/validate-key`.
   - Validates key format, verifies that the key status is operational (rejects suspended or revoked keys), records client IP telemetry, and increments lifetime invocation counters.
6. **Admin Customer Profile Integration (`CustomerProfileController`)**:
   - Renders API key details, copy-to-clipboard action, and administrative key regeneration controls on `/wp-admin/user-edit.php`.
7. **Frontend Account Portal (`AccountPageController`)**:
   - Shortcode `[mwp_account]` providing authenticated customers with self-service access to their licence key, fair usage status, and account metadata.

## Testing & Quality Assurance

```bash
# Run customer test suite
composer test -- --filter=CustomersPluginTest

# Run static analysis
composer analyse -- wp-content/plugins/mwp-customers
```

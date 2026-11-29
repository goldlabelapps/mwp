# Modern WordPress Core (`mwp-core`)

Foundational client-side runtime engine, administrative settings portal, Resend transactional email relay, and licence verification service for Modern WordPress.

## Architecture

- **Namespace**: `ModernWordPress\Core`
- **Requires PHP**: 8.2+ (`declare(strict_types=1);`)
- **Autoloading**: PSR-4 via Composer with fallback SPL autoloader for isolated execution.
- **Admin Interface**: `/wp-admin/admin.php?page=modern-wordpress-settings`

## Core Services

- **`SettingsController`**: Unified admin dashboard combining API key and licence management, general configuration, branding and logo adaptivity, and transactional email routing on a single Core Settings page.
- **`MailService`**: Native `phpmailer_init` hook interceptor routing transactional email to Resend (production) or Mailpit (local) with zero third-party plugin chod.
- **`ApiKeyService`**: Client-side licence validation service querying `https://modern-wordpress.pro/wp-json/mwp/v1/validate-key` with 24-hour transient caching (`mwp_licence_status`) and fail-open resilience.
- **`SettingsService`**: Type-safe options manager persisting encrypted and sanitised settings in WordPress options.

## Testing & Quality Assurance

```bash
# Run unit and integration tests
composer test -- --filter=PluginTest
composer test -- --filter=SettingsControllerTest
composer test -- --filter=MailServiceTest
composer test -- --filter=ApiKeyServiceTest
```

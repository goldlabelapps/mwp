<?php
/**
 * Modern WordPress Core ApiKeyService Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\ApiKeyService;
use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

final class ApiKeyServiceTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_options']         = [];
        $GLOBALS['wp_transients']      = [];
        unset($GLOBALS['wp_remote_post_handler']);
        putenv('MWP_API_KEY');
    }

    protected function tearDown(): void
    {
        unset($GLOBALS['wp_remote_post_handler']);
        $GLOBALS['wp_transients'] = [];
        putenv('MWP_API_KEY');
        parent::tearDown();
    }

    public function test_get_instance_returns_singleton(): void
    {
        $instance1 = ApiKeyService::get_instance();
        $instance2 = ApiKeyService::get_instance();

        $this->assertSame($instance1, $instance2);
    }

    public function test_get_api_key_reads_from_settings(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('a', 32);
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'api_key' => $valid_key,
        ];

        $service = ApiKeyService::get_instance();
        $this->assertSame($valid_key, $service->get_api_key());
    }

    public function test_get_api_key_prefers_environment_variable(): void
    {
        $env_key = 'mwp_live_' . str_repeat('b', 32);
        putenv("MWP_API_KEY={$env_key}");

        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'api_key' => 'mwp_live_' . str_repeat('a', 32),
        ];

        $service = ApiKeyService::get_instance();
        $this->assertSame($env_key, $service->get_api_key());
    }

    public function test_is_valid_format_matches_patterns(): void
    {
        $service = ApiKeyService::get_instance();

        $this->assertTrue($service->is_valid_format('mwp_live_' . str_repeat('f', 32)));
        $this->assertTrue($service->is_valid_format('mwp_test_' . str_repeat('0', 32)));

        $this->assertFalse($service->is_valid_format(''));
        $this->assertFalse($service->is_valid_format('invalid_key_string'));
        $this->assertFalse($service->is_valid_format('mwp_live_short'));
        $this->assertFalse($service->is_valid_format('mwp_other_' . str_repeat('a', 32)));
    }

    public function test_is_active_returns_true_by_default_due_to_temporary_gate_bypass(): void
    {
        $service = ApiKeyService::get_instance();
        $this->assertTrue($service->is_gate_bypassed());
        $this->assertTrue($service->is_active());
    }

    public function test_is_active_returns_false_when_key_is_empty_and_gate_enforced(): void
    {
        add_filter('mwp_bypass_api_key_gate', static fn(): bool => false);
        $service = ApiKeyService::get_instance();
        $this->assertFalse($service->is_gate_bypassed());
        $this->assertFalse($service->is_active());
        unset($GLOBALS['wp_filters']['mwp_bypass_api_key_gate']);
    }

    public function test_is_active_returns_true_when_key_is_valid_and_endpoint_approves(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('c', 32);
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'api_key' => $valid_key,
        ];

        $service = ApiKeyService::get_instance();
        $this->assertTrue($service->is_active());
    }

    public function test_validate_key_uses_transient_cache(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('d', 32);
        $cache_key = ApiKeyService::TRANSIENT_KEY . '_' . md5($valid_key);

        $GLOBALS['wp_transients'][$cache_key] = [
            'valid'      => true,
            'status'     => 'active',
            'tier'       => 'paying_customer',
            'tier_label' => 'Paying Customer',
            'message'    => 'Cached validation',
        ];

        $service = ApiKeyService::get_instance();
        $result  = $service->validate_key($valid_key);

        $this->assertTrue($result['valid']);
        $this->assertSame('paying_customer', $result['tier']);
        $this->assertSame('Cached validation', $result['message']);
    }

    public function test_validate_key_handles_invalid_remote_response(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('e', 32);
        $GLOBALS['wp_remote_post_handler'] = function () {
            return [
                'response' => ['code' => 200],
                'body'     => json_encode([
                    'valid'   => false,
                    'status'  => 'revoked',
                    'message' => 'Key has been revoked',
                ]),
            ];
        };

        $service = ApiKeyService::get_instance();
        $result  = $service->validate_key($valid_key, true);

        $this->assertFalse($result['valid']);
        $this->assertSame('revoked', $result['status']);
    }

    public function test_clear_cache_removes_transient(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('7', 32);
        $cache_key = ApiKeyService::TRANSIENT_KEY . '_' . md5($valid_key);
        $GLOBALS['wp_transients'][$cache_key] = ['valid' => true];

        $service = ApiKeyService::get_instance();
        $service->clear_cache($valid_key);

        $this->assertArrayNotHasKey($cache_key, $GLOBALS['wp_transients']);
    }

    public function test_get_validation_endpoint_respects_filter_and_env(): void
    {
        $service = ApiKeyService::get_instance();
        $this->assertSame(ApiKeyService::VALIDATION_ENDPOINT, $service->get_validation_endpoint());

        putenv('MWP_VALIDATION_ENDPOINT=http://localhost:8080/wp-json/mwp/v1/validate-key');
        $this->assertSame('http://localhost:8080/wp-json/mwp/v1/validate-key', $service->get_validation_endpoint());
        putenv('MWP_VALIDATION_ENDPOINT');

        add_filter('mwp_licence_validation_endpoint', function () {
            return 'https://custom.endpoint/validate';
        });

        $this->assertSame('https://custom.endpoint/validate', $service->get_validation_endpoint());
        unset($GLOBALS['wp_filters']['mwp_licence_validation_endpoint']);
    }

    public function test_in_process_verification_succeeds_when_customers_plugin_matches_user(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('8', 32);
        $GLOBALS['wp_users'][10] = (object) [
            'ID'    => 10,
            'roles' => ['mwp_customer'],
        ];
        $GLOBALS['wp_user_meta'][10]['mwp_api_key'] = $valid_key;

        $service = ApiKeyService::get_instance();
        $result  = $service->validate_key($valid_key, true);

        $this->assertTrue($result['valid']);
        $this->assertSame('active', $result['status']);
        $this->assertSame('customer', $result['tier']);
    }
}

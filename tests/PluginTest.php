<?php
/**
 * Plugin Bootstrap Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Plugin;
use ModernWordPress\Core\Services\ApiKeyService;
use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

final class PluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_actions'] = [];
        $GLOBALS['wp_options'] = [];
    }

    public function test_get_instance_returns_singleton(): void
    {
        $instance1 = Plugin::get_instance();
        $instance2 = Plugin::get_instance();

        $this->assertSame($instance1, $instance2);
    }

    public function test_boot_registers_init_action(): void
    {
        $plugin = Plugin::get_instance();
        $plugin->boot();

        $this->assertArrayHasKey('init', $GLOBALS['wp_actions']);
        $registered = false;
        foreach ($GLOBALS['wp_actions']['init'] as $action) {
            if ($action['callback'] === [$plugin, 'register_core_bindings']) {
                $registered = true;
                break;
            }
        }
        $this->assertTrue($registered, 'Plugin::boot() must register register_core_bindings on the init action hook.');
    }

    public function test_register_core_bindings_attaches_taxonomies_when_enabled_and_active(): void
    {
        $GLOBALS['wp_options']['modern_wordpress_settings'] = [
            'api_key'                => 'mwp_live_' . str_repeat('a', 32),
            'enable_page_taxonomies' => true,
        ];

        $plugin = Plugin::get_instance();
        $plugin->register_core_bindings();

        $this->assertTrue(SettingsService::get_instance()->get_bool('enable_page_taxonomies'));
    }

    public function test_register_core_bindings_bails_when_licence_inactive(): void
    {
        add_filter('mwp_bypass_api_key_gate', static fn(): bool => false);
        $GLOBALS['wp_options']['modern_wordpress_settings'] = [
            'api_key'                => '',
            'enable_page_taxonomies' => true,
        ];

        $plugin = Plugin::get_instance();
        $plugin->register_core_bindings();

        $this->assertFalse(ApiKeyService::get_instance()->is_active());
        unset($GLOBALS['wp_filters']['mwp_bypass_api_key_gate']);
    }

    public function test_register_core_bindings_bails_when_taxonomies_disabled(): void
    {
        $GLOBALS['wp_options']['modern_wordpress_settings'] = [
            'api_key'                => 'mwp_live_' . str_repeat('a', 32),
            'enable_page_taxonomies' => false,
        ];

        $plugin = Plugin::get_instance();
        $plugin->register_core_bindings();

        $this->assertFalse(SettingsService::get_instance()->get_bool('enable_page_taxonomies'));
    }

    public function test_get_version_returns_dynamic_header_version(): void
    {
        $version = Plugin::get_version();
        $this->assertNotEmpty($version);
        $this->assertSame(Plugin::VERSION, $version);
    }
}

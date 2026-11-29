<?php
/**
 * Modern Flash Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernFlash\Plugin;
use PHPUnit\Framework\TestCase;

final class ModernFlashPluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_actions'] = [];
        $GLOBALS['wp_registered_scripts'] = [];
        $GLOBALS['wp_enqueued_scripts'] = [];

        if (!defined('MODERN_FLASH_FILE')) {
            define('MODERN_FLASH_FILE', dirname(__DIR__) . '/plugins/modern-flash/modern-flash.php');
        }
        if (!defined('MODERN_FLASH_DIR')) {
            define('MODERN_FLASH_DIR', dirname(__DIR__) . '/plugins/modern-flash/');
        }
        if (!defined('MODERN_FLASH_URL')) {
            define('MODERN_FLASH_URL', 'https://example.com/wp-content/plugins/modern-flash/');
        }
    }

    public function test_instance_returns_singleton(): void
    {
        $instance1 = Plugin::instance();
        $instance2 = Plugin::instance();

        $this->assertSame($instance1, $instance2);
    }

    public function test_enqueue_frontend_assets_registers_runtime_and_alias(): void
    {
        $plugin = Plugin::instance();
        $plugin->enqueueFrontendAssets();

        $this->assertTrue(
            wp_script_is('modern-flash-runtime', 'registered'),
            'modern-flash-runtime script handle must be registered.'
        );
        $this->assertTrue(
            wp_script_is('modern-flash-runtime', 'enqueued'),
            'modern-flash-runtime script handle must be enqueued.'
        );
        $this->assertTrue(
            wp_script_is('mwp-flash-bundle', 'registered'),
            'mwp-flash-bundle backward-compatibility alias must be registered.'
        );

        $alias = $GLOBALS['wp_registered_scripts']['mwp-flash-bundle'];
        $this->assertContains('modern-flash-runtime', $alias['deps']);
    }
}

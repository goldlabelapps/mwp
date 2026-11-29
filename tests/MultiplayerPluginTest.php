<?php
/**
 * Modern Flash Multiplayer Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernFlash\Multiplayer\Admin\SettingsController;
use ModernFlash\Multiplayer\Plugin;
use ModernFlash\Multiplayer\Services\MultiplayerService;
use PHPUnit\Framework\TestCase;

/**
 * Class MultiplayerPluginTest
 */
final class MultiplayerPluginTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_actions']          = array();
		$GLOBALS['wp_filters']          = array();
		$GLOBALS['wp_options']          = array();
		$GLOBALS['wp_settings']         = array();
		$GLOBALS['wp_settings_sections'] = array();
		$GLOBALS['wp_settings_fields']   = array();
		$GLOBALS['wp_submenu_pages']    = array();
		$GLOBALS['wp_current_user_can'] = array( 'manage_options' => true );
	}

	public function test_plugin_singleton_and_version(): void {
		$instance1 = Plugin::get_instance();
		$instance2 = Plugin::get_instance();
		$this->assertSame( $instance1, $instance2 );
		$this->assertSame( '0.7.0', Plugin::VERSION );
	}

	public function test_service_defaults_and_sanitization(): void {
		$service  = MultiplayerService::get_instance();
		$defaults = $service->get_defaults();

		$this->assertSame( 'wss://relay.modern-flash.pro/ws', $defaults['relay_url'] );
		$this->assertSame( 'flash_stage_', $defaults['room_prefix'] );
		$this->assertSame( 8, $defaults['max_players'] );
		$this->assertSame( 5, $defaults['heartbeat_interval'] );
		$this->assertTrue( $defaults['auto_connect'] );
		$this->assertTrue( $defaults['sync_actionscript'] );

		$clean = $service->sanitize(
			array(
				'relay_url'          => 'ws://localhost:3880/ws',
				'room_prefix'        => 'custom_room_$',
				'max_players'        => 120, // should clamp to 64
				'heartbeat_interval' => 0,   // should clamp to 1
				'auto_connect'       => '1',
				'sync_actionscript'  => '1',
				'debug_telemetry'    => '1',
			)
		);

		$this->assertSame( 'ws://localhost:3880/ws', $clean['relay_url'] );
		$this->assertSame( 'custom_room_', $clean['room_prefix'] );
		$this->assertSame( 64, $clean['max_players'] );
		$this->assertSame( 1, $clean['heartbeat_interval'] );
		$this->assertTrue( $clean['auto_connect'] );
		$this->assertTrue( $clean['debug_telemetry'] );
	}

	public function test_admin_menu_registration(): void {
		global $submenu;
		$submenu[ SettingsController::PARENT_PAGE_SLUG ] = array();

		$controller = new SettingsController();
		$controller->register_menu();

		$this->assertArrayHasKey( SettingsController::PARENT_PAGE_SLUG, $GLOBALS['wp_submenu_pages'] );
		$this->assertArrayHasKey( SettingsController::PAGE_SLUG, $GLOBALS['wp_submenu_pages'][ SettingsController::PARENT_PAGE_SLUG ] );
		$item = $GLOBALS['wp_submenu_pages'][ SettingsController::PARENT_PAGE_SLUG ][ SettingsController::PAGE_SLUG ];

		$this->assertSame( 'Multiplayer', $item['menu_title'] );
		$this->assertSame( 'manage_options', $item['capability'] );
	}

	public function test_menu_category_filter_maps_to_flash(): void {
		SettingsController::register_menu_category_filter();

		$this->assertArrayHasKey( 'mwp_admin_menu_categories', $GLOBALS['wp_filters'] );

		// Simulate filter execution.
		$categories = array( 'test-page' => 'wordpress' );
		foreach ( $GLOBALS['wp_filters']['mwp_admin_menu_categories'] as $hook ) {
			$categories = call_user_func( $hook['callback'], $categories );
		}

		$this->assertArrayHasKey( SettingsController::PAGE_SLUG, $categories );
		$this->assertSame( 'flash', $categories[ SettingsController::PAGE_SLUG ] );
		$this->assertSame( 'flash', $categories[ SettingsController::ALT_PAGE_SLUG ] );
	}

	public function test_add_settings_link(): void {
		$controller = new SettingsController();
		$links      = array( 'deactivate' => '<a href="#">Deactivate</a>' );
		$updated    = $controller->add_settings_link( $links );

		$this->assertCount( 2, $updated );
		$this->assertStringContainsString( 'Settings', $updated[0] );
		$this->assertStringContainsString( SettingsController::PAGE_SLUG, $updated[0] );
	}

	public function test_filter_stage_options(): void {
		$service = MultiplayerService::get_instance();
		$options = array( 'speed' => 1.0 );
		$result  = $service->filter_stage_options( $options );

		$this->assertArrayHasKey( 'multiplayer', $result );
		$this->assertTrue( $result['multiplayer']['enabled'] );
		$this->assertSame( 'wss://relay.modern-flash.pro/ws', $result['multiplayer']['relay'] );
		$this->assertSame( 'flash_stage_', $result['multiplayer']['roomPrefix'] );
		$this->assertSame( 8, $result['multiplayer']['maxPlayers'] );
	}

	public function test_render_page(): void {
		$controller = new SettingsController();
		$controller->register_settings();

		ob_start();
		$controller->render_page();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'Modern Flash Multiplayer', $output );
		$this->assertStringContainsString( 'action="options.php"', $output );
		$this->assertStringContainsString( 'Relay Gateway &amp; Room Presence', $output );
		$this->assertStringContainsString( 'Gateway Telemetry', $output );
		$this->assertStringContainsString( 'window.mwpMultiplayer', $output );
		$this->assertStringContainsString( '⚡ Flash', $output );
	}
}

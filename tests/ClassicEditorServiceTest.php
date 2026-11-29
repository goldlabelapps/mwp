<?php
/**
 * Classic Editor Service Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\ClassicEditorService;
use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

final class ClassicEditorServiceTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_actions']               = array();
		$GLOBALS['wp_filters']               = array();
		$GLOBALS['wp_options']               = array();
		$GLOBALS['wp_removed_submenu_pages'] = array();
	}

	public function test_get_instance_returns_singleton(): void {
		$instance1 = ClassicEditorService::get_instance();
		$instance2 = ClassicEditorService::get_instance();

		$this->assertSame( $instance1, $instance2 );
	}

	public function test_register_attaches_lifecycle_hooks(): void {
		$service = ClassicEditorService::get_instance();
		$service->register();

		$this->assertArrayHasKey( 'use_block_editor_for_post_type', $GLOBALS['wp_filters'] );
		$this->assertArrayHasKey( 'use_block_editor_for_post', $GLOBALS['wp_filters'] );
		$this->assertArrayHasKey( 'use_widgets_block_editor', $GLOBALS['wp_filters'] );
		$this->assertArrayHasKey( 'admin_menu', $GLOBALS['wp_actions'] );
		$this->assertArrayHasKey( 'admin_init', $GLOBALS['wp_actions'] );
		$this->assertArrayHasKey( 'wp_before_admin_bar_render', $GLOBALS['wp_actions'] );
	}

	public function test_filter_use_block_editor_returns_true_by_default(): void {
		$service = ClassicEditorService::get_instance();

		$this->assertTrue( $service->filter_use_block_editor( true, 'post' ) );
		$this->assertTrue( $service->filter_use_block_editor( true, 'page' ) );
	}

	public function test_filter_use_block_editor_respects_setting_when_enabled(): void {
		$service = ClassicEditorService::get_instance();

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_classic_editor' => true,
		);

		$this->assertFalse( $service->filter_use_block_editor( true, 'post' ) );
	}

	public function test_filter_use_widgets_block_editor_returns_true_by_default(): void {
		$service = ClassicEditorService::get_instance();

		$this->assertTrue( $service->filter_use_widgets_block_editor( true ) );
	}

	public function test_remove_site_editor_menu_keeps_menu_by_default(): void {
		$service = ClassicEditorService::get_instance();
		$service->remove_site_editor_menu();

		$this->assertEmpty( $GLOBALS['wp_removed_submenu_pages'] );
	}

	public function test_remove_site_editor_menu_when_classic_editor_enabled(): void {
		$service = ClassicEditorService::get_instance();
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_classic_editor' => true,
		);
		$service->remove_site_editor_menu();

		$this->assertContains( 'site-editor.php', $GLOBALS['wp_removed_submenu_pages']['themes.php'] ?? array() );
	}

	public function test_remove_admin_bar_site_editor_keeps_node_by_default(): void {
		$admin_bar = new class() {
			public array $removed = array();

			public function remove_node( string $id ): void {
				$this->removed[] = $id;
			}
		};

		$GLOBALS['wp_admin_bar'] = $admin_bar;

		$service = ClassicEditorService::get_instance();
		$service->remove_admin_bar_site_editor();

		$this->assertEmpty( $admin_bar->removed );
	}

	public function test_remove_admin_bar_site_editor_when_classic_editor_enabled(): void {
		$admin_bar = new class() {
			public array $removed = array();

			public function remove_node( string $id ): void {
				$this->removed[] = $id;
			}
		};

		$GLOBALS['wp_admin_bar'] = $admin_bar;
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_classic_editor' => true,
		);

		$service = ClassicEditorService::get_instance();
		$service->remove_admin_bar_site_editor();

		$this->assertContains( 'site-editor', $admin_bar->removed );
	}

	public function test_filter_tiny_mce_before_init_injects_light_mode_styles_when_enabled(): void {
		$service = ClassicEditorService::get_instance();
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_classic_editor' => true,
		);
		$init = array( 'content_style' => 'p { font-size: 14px; }' );

		$filtered = $service->filter_tiny_mce_before_init( $init, 'content' );

		$this->assertArrayHasKey( 'content_style', $filtered );
		$this->assertStringContainsString( 'background: #ffffff !important', $filtered['content_style'] );
		$this->assertStringContainsString( 'color-scheme: light !important', $filtered['content_style'] );
		$this->assertStringContainsString( 'p { font-size: 14px; }', $filtered['content_style'] );
	}

	public function test_render_admin_editor_light_mode_styles_outputs_css_on_post_screens(): void {
		global $pagenow;
		$pagenow = 'post.php';

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_classic_editor' => true,
		);

		$service = ClassicEditorService::get_instance();

		ob_start();
		$service->render_admin_editor_light_mode_styles();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'mwp-classic-editor-light-mode', $output );
		$this->assertStringContainsString( 'background-color: #ffffff !important', $output );
	}
}

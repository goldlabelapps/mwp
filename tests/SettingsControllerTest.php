<?php
/**
 * SettingsController Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Admin\SettingsController;
use ModernWordPress\Core\Services\ApiKeyService;
use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

/**
 * Class SettingsControllerTest
 */
final class SettingsControllerTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_actions']          = array();
		$GLOBALS['wp_options']          = array();
		$GLOBALS['wp_settings']         = array();
		$GLOBALS['wp_settings_sections'] = array();
		$GLOBALS['wp_settings_fields']   = array();
		$GLOBALS['wp_menu_pages']       = array();
		$GLOBALS['wp_submenu_pages']    = array();
		$GLOBALS['wp_transients']       = array();
		$GLOBALS['wp_current_user_can'] = array( 'manage_options' => true );
	}

	private function activate_valid_api_key(): void {
		$key = 'mwp_live_' . str_repeat( 'a', 32 );
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array( 'api_key' => $key );
		$GLOBALS['wp_transients'][ ApiKeyService::TRANSIENT_KEY . '_' . md5( $key ) ] = array(
			'valid'      => true,
			'status'     => 'active',
			'tier'       => 'customer',
			'tier_label' => 'FREE',
			'message'    => 'Active',
		);
	}

	public function test_singleton_instance(): void {
		$instance1 = SettingsController::get_instance();
		$instance2 = SettingsController::get_instance();
		$this->assertSame( $instance1, $instance2 );
	}

	public function test_register_hooks(): void {
		$controller = SettingsController::get_instance();
		$controller->register();

		$this->assertArrayHasKey( 'admin_menu', $GLOBALS['wp_actions'] );
		$this->assertArrayHasKey( 'admin_init', $GLOBALS['wp_actions'] );
	}

	public function test_register_admin_menu_without_valid_api_key_shows_only_api_key(): void {
		\add_filter( 'mwp_bypass_api_key_gate', static fn(): bool => false );
		$controller = SettingsController::get_instance();
		$controller->register_admin_menu();

		$this->assertArrayHasKey( SettingsController::PAGE_SLUG, $GLOBALS['wp_menu_pages'] );
		$page = $GLOBALS['wp_menu_pages'][ SettingsController::PAGE_SLUG ];
		$this->assertSame( 'manage_options', $page['capability'] );
		$this->assertSame( 'Modern', $page['menu_title'] );
		$this->assertSame( 'Modern', $page['page_title'] );
		$this->assertStringStartsWith( 'data:image/svg+xml;base64,', $page['icon_url'] );
		$this->assertSame( 3, $page['position'] );

		$this->assertArrayHasKey( SettingsController::PAGE_SLUG, $GLOBALS['wp_submenu_pages'] );
		$submenus = $GLOBALS['wp_submenu_pages'][ SettingsController::PAGE_SLUG ];
		$this->assertSame( array( SettingsController::PAGE_SLUG ), array_keys( $submenus ) );
		$this->assertSame( 'API Key', $submenus[ SettingsController::PAGE_SLUG ]['menu_title'] );
		unset( $GLOBALS['wp_filters']['mwp_bypass_api_key_gate'] );
	}

	public function test_register_admin_menu_without_api_key_registers_categories_when_gate_bypassed(): void {
		$controller = SettingsController::get_instance();
		$controller->register_admin_menu();

		$submenus = $GLOBALS['wp_submenu_pages'][ SettingsController::PAGE_SLUG ];
		$this->assertArrayHasKey( SettingsController::PAGE_SLUG, $submenus );
		$this->assertArrayHasKey( SettingsController::CATEGORY_WORDPRESS_SLUG, $submenus );
		$this->assertArrayHasKey( SettingsController::CATEGORY_FLASH_SLUG, $submenus );
		$this->assertArrayHasKey( SettingsController::CATEGORY_PUBLISHING_SLUG, $submenus );
	}

	public function test_register_admin_menu_with_valid_api_key_registers_categories(): void {
		$this->activate_valid_api_key();

		$controller = SettingsController::get_instance();
		$controller->register_admin_menu();

		$submenus = $GLOBALS['wp_submenu_pages'][ SettingsController::PAGE_SLUG ];
		$this->assertArrayHasKey( SettingsController::PAGE_SLUG, $submenus );
		$this->assertSame( 'API Key', $submenus[ SettingsController::PAGE_SLUG ]['menu_title'] );

		$this->assertArrayHasKey( SettingsController::CATEGORY_WORDPRESS_SLUG, $submenus );
		$this->assertSame( 'WordPress', $submenus[ SettingsController::CATEGORY_WORDPRESS_SLUG ]['menu_title'] );

		$this->assertArrayHasKey( SettingsController::CATEGORY_FLASH_SLUG, $submenus );
		$this->assertSame( 'Flash', $submenus[ SettingsController::CATEGORY_FLASH_SLUG ]['menu_title'] );

		$this->assertArrayHasKey( SettingsController::CATEGORY_PUBLISHING_SLUG, $submenus );
		$this->assertSame( 'Publishing', $submenus[ SettingsController::CATEGORY_PUBLISHING_SLUG ]['menu_title'] );

		$this->assertArrayHasKey( SettingsController::EXPERIMENTAL_PAGE_SLUG, $submenus );
		$this->assertSame( 'Experimental', $submenus[ SettingsController::EXPERIMENTAL_PAGE_SLUG ]['menu_title'] );
		$this->assertSame( 'Experimental', $submenus[ SettingsController::EXPERIMENTAL_PAGE_SLUG ]['page_title'] );
	}

	public function test_position_experimental_submenu_strips_all_except_api_key_when_unverified(): void {
		\add_filter( 'mwp_bypass_api_key_gate', static fn(): bool => false );
		global $submenu;
		$controller = SettingsController::get_instance();

		$submenu = array(
			SettingsController::PAGE_SLUG => array(
				0  => array( 'API Key', 'manage_options', SettingsController::PAGE_SLUG, 'API Key' ),
				10 => array( 'Agentic', 'manage_options', 'mwp-agentic-browsing-settings', 'Agentic' ),
				20 => array( 'PWA', 'manage_options', 'mwp-pwa-settings', 'PWA' ),
				30 => array( 'Share', 'manage_options', 'mwp-share-settings', 'Share' ),
				40 => array( 'Experimental', 'manage_options', SettingsController::EXPERIMENTAL_PAGE_SLUG, 'Experimental' ),
			),
		);

		$controller->position_experimental_submenu();

		$slugs = array_values( array_map( static fn( array $item ): string => (string) $item[2], $submenu[ SettingsController::PAGE_SLUG ] ) );
		$this->assertSame( array( SettingsController::PAGE_SLUG ), $slugs );
		unset( $GLOBALS['wp_filters']['mwp_bypass_api_key_gate'] );
	}

	public function test_position_experimental_submenu_groups_categories_when_verified(): void {
		global $submenu;
		$this->activate_valid_api_key();
		$controller = SettingsController::get_instance();

		$submenu = array(
			SettingsController::PAGE_SLUG => array(
				0  => array( 'API Key', 'manage_options', SettingsController::PAGE_SLUG, 'API Key' ),
				1  => array( 'Experimental', 'manage_options', SettingsController::EXPERIMENTAL_PAGE_SLUG, 'Experimental' ),
				2  => array( 'WordPress', 'manage_options', SettingsController::CATEGORY_WORDPRESS_SLUG, 'WordPress' ),
				3  => array( 'Share', 'manage_options', 'mwp-share-settings', 'Share' ),
				4  => array( 'Flash', 'manage_options', SettingsController::CATEGORY_FLASH_SLUG, 'Flash' ),
				5  => array( 'PWA', 'manage_options', 'mwp-pwa-settings', 'PWA' ),
				6  => array( 'Publishing', 'manage_options', SettingsController::CATEGORY_PUBLISHING_SLUG, 'Publishing' ),
				7  => array( 'Agentic', 'manage_options', 'mwp-agentic-browsing-settings', 'Agentic' ),
			),
		);

		$controller->position_experimental_submenu();

		$slugs = array_values( array_map( static fn( array $item ): string => (string) $item[2], $submenu[ SettingsController::PAGE_SLUG ] ) );
		$this->assertSame(
			array(
				SettingsController::PAGE_SLUG,
				SettingsController::CATEGORY_WORDPRESS_SLUG,
				'mwp-agentic-browsing-settings',
				'mwp-pwa-settings',
				'mwp-share-settings',
				SettingsController::EXPERIMENTAL_PAGE_SLUG,
				SettingsController::CATEGORY_FLASH_SLUG,
				SettingsController::CATEGORY_PUBLISHING_SLUG,
			),
			$slugs
		);

		$classes = array();
		foreach ( $submenu[ SettingsController::PAGE_SLUG ] as $item ) {
			$classes[ $item[2] ] = $item[4] ?? '';
		}
		$this->assertStringContainsString( 'mwp-menu-category', $classes[ SettingsController::CATEGORY_WORDPRESS_SLUG ] );
		$this->assertStringContainsString( 'mwp-menu-category', $classes[ SettingsController::CATEGORY_FLASH_SLUG ] );
		$this->assertStringContainsString( 'mwp-menu-category', $classes[ SettingsController::CATEGORY_PUBLISHING_SLUG ] );
		$this->assertStringContainsString( 'mwp-menu-child', $classes['mwp-agentic-browsing-settings'] );
		$this->assertStringContainsString( 'mwp-menu-child', $classes['mwp-pwa-settings'] );
		$this->assertStringContainsString( 'mwp-menu-child', $classes['mwp-share-settings'] );
		$this->assertStringContainsString( 'mwp-menu-child', $classes[ SettingsController::EXPERIMENTAL_PAGE_SLUG ] );
	}

	public function test_get_submenu_category_categorises_ping_and_multiplayer(): void {
		$controller = SettingsController::get_instance();
		$this->assertSame( 'wordpress', $controller->get_submenu_category( SettingsController::PING_PAGE_SLUG ) );
		$this->assertSame( 'flash', $controller->get_submenu_category( 'mwp-multiplayer-settings' ) );
		$this->assertSame( 'flash', $controller->get_submenu_category( 'mpw-multiplayer-settings' ) );
	}

	public function test_position_experimental_submenu_positions_ping_and_multiplayer(): void {
		global $submenu;
		$this->activate_valid_api_key();
		$controller = SettingsController::get_instance();

		$submenu = array(
			SettingsController::PAGE_SLUG => array(
				0  => array( 'API Key', 'manage_options', SettingsController::PAGE_SLUG, 'API Key' ),
				1  => array( 'WordPress', 'manage_options', SettingsController::CATEGORY_WORDPRESS_SLUG, 'WordPress' ),
				2  => array( 'Ping', 'manage_options', SettingsController::PING_PAGE_SLUG, 'Ping' ),
				3  => array( 'Flash', 'manage_options', SettingsController::CATEGORY_FLASH_SLUG, 'Flash' ),
				4  => array( 'Multiplayer', 'manage_options', 'mwp-multiplayer-settings', 'Multiplayer' ),
				5  => array( 'Publishing', 'manage_options', SettingsController::CATEGORY_PUBLISHING_SLUG, 'Publishing' ),
				6  => array( 'Experimental', 'manage_options', SettingsController::EXPERIMENTAL_PAGE_SLUG, 'Experimental' ),
			),
		);

		$controller->position_experimental_submenu();

		$slugs = array_values( array_map( static fn( array $item ): string => (string) $item[2], $submenu[ SettingsController::PAGE_SLUG ] ) );
		$this->assertSame(
			array(
				SettingsController::PAGE_SLUG,
				SettingsController::CATEGORY_WORDPRESS_SLUG,
				SettingsController::PING_PAGE_SLUG,
				SettingsController::EXPERIMENTAL_PAGE_SLUG,
				SettingsController::CATEGORY_FLASH_SLUG,
				'mwp-multiplayer-settings',
				SettingsController::CATEGORY_PUBLISHING_SLUG,
			),
			$slugs
		);
	}

	public function test_render_category_pages(): void {
		$controller = SettingsController::get_instance();

		ob_start();
		$controller->render_wordpress_category_page();
		$wp_output = ob_get_clean();
		$this->assertStringContainsString( 'WordPress', $wp_output );
		$this->assertStringContainsString( 'mwp-settings-wrap', $wp_output );

		ob_start();
		$controller->render_flash_category_page();
		$flash_output = ob_get_clean();
		$this->assertStringContainsString( 'Flash', $flash_output );

		ob_start();
		$controller->render_publishing_category_page();
		$pub_output = ob_get_clean();
		$this->assertStringContainsString( 'Publishing', $pub_output );
	}

	public function test_render_experimental_page(): void {
		$controller = SettingsController::get_instance();
		$controller->register_settings();

		ob_start();
		$controller->render_experimental_page();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'Experimental', $output );
		$this->assertStringContainsString( 'mwp-settings-wrap', $output );
		$this->assertStringContainsString( 'action="options.php"', $output );
		$this->assertStringContainsString( 'mwp-experimental-settings-form', $output );
		$this->assertStringContainsString( 'Save Experimental Settings', $output );
		$this->assertStringNotContainsString( 'Back to API Key', $output );

		// Verify migrated sections are rendered in experimental page.
		$this->assertStringContainsString( 'General Configuration', $output );
		$this->assertStringContainsString( 'mwp_enable_page_taxonomies', $output );
		$this->assertStringContainsString( 'Branding &amp; Header Logo', $output );
		$this->assertStringContainsString( 'mwp_header_logo_light_id', $output );
		$this->assertStringContainsString( 'Resend &amp; Mailpit', $output );
		$this->assertStringContainsString( 'mwp_mail_mode_auto', $output );
		$this->assertStringContainsString( 'mwp-test-dispatch-section', $output );
		$this->assertStringContainsString( 'Dispatch Test Email', $output );
		$this->assertStringContainsString( 'mwp_show_footer_github_link', $output );

		// API Key section must NOT be rendered on experimental page.
		$this->assertStringNotContainsString( 'mwp_api_key', $output );
	}

	public function test_render_ping_settings_page(): void {
		$controller = SettingsController::get_instance();
		$controller->register_settings();

		ob_start();
		$controller->render_ping_settings_page();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'Ping', $output );
		$this->assertStringContainsString( 'mwp-settings-wrap', $output );
		$this->assertStringContainsString( 'action="options.php"', $output );
		$this->assertStringContainsString( 'mwp-ping-settings-form', $output );
		$this->assertStringContainsString( 'Health Monitoring &amp; Heartbeat Ping', $output );
		$this->assertStringContainsString( 'mwp_ping_enable_endpoint', $output );
		$this->assertStringContainsString( 'mwp_ping_disable_xmlrpc', $output );
		$this->assertStringContainsString( 'Heartbeat Telemetry', $output );
		$this->assertStringContainsString( '/wp-json/mwp/v1/ping', $output );
	}

	public function test_get_menu_icon_returns_svg_data_uri(): void {
		$controller = SettingsController::get_instance();
		$icon       = $controller->get_menu_icon();

		$this->assertStringStartsWith( 'data:image/svg+xml;base64,', $icon );
		$payload = substr( $icon, strlen( 'data:image/svg+xml;base64,' ) );
		$decoded = base64_decode( $payload, true );
		$this->assertIsString( $decoded );
		$this->assertStringContainsString( '<svg', $decoded );
		$this->assertStringContainsString( 'three_hooks', $decoded );
		$this->assertStringNotContainsString( 'id="Path"', $decoded );
	}

	public function test_register_settings_and_fields(): void {
		$controller = SettingsController::get_instance();
		$controller->register_settings();

		// Verify settings group registration.
		$this->assertArrayHasKey( SettingsController::SETTINGS_GROUP, $GLOBALS['wp_settings'] );
		$this->assertArrayHasKey( SettingsService::OPTION_NAME, $GLOBALS['wp_settings'][ SettingsController::SETTINGS_GROUP ] );

		// Verify core page sections (ONLY mwp_home_section / API Key).
		$core_sections = $GLOBALS['wp_settings_sections'][ SettingsController::PAGE_SLUG ];
		$this->assertArrayHasKey( 'mwp_home_section', $core_sections );
		$this->assertArrayNotHasKey( 'mwp_general_section', $core_sections );
		$this->assertArrayNotHasKey( 'mwp_branding_section', $core_sections );
		$this->assertArrayNotHasKey( 'mwp_mail_section', $core_sections );

		// Verify experimental section registration.
		$this->assertArrayHasKey( SettingsController::EXPERIMENTAL_PAGE_SLUG, $GLOBALS['wp_settings_sections'] );
		$exp_sections = $GLOBALS['wp_settings_sections'][ SettingsController::EXPERIMENTAL_PAGE_SLUG ];
		$this->assertArrayHasKey( 'mwp_general_section', $exp_sections );
		$this->assertArrayHasKey( 'mwp_branding_section', $exp_sections );
		$this->assertArrayHasKey( 'mwp_mail_section', $exp_sections );
		$this->assertArrayHasKey( 'mwp_experimental_section', $exp_sections );

		// Verify core fields.
		$core_fields = $GLOBALS['wp_settings_fields'][ SettingsController::PAGE_SLUG ];
		$this->assertArrayHasKey( 'api_key', $core_fields['mwp_home_section'] );

		// Verify experimental fields and insertion order.
		$exp_fields = $GLOBALS['wp_settings_fields'][ SettingsController::EXPERIMENTAL_PAGE_SLUG ];
		$this->assertArrayHasKey( 'show_client_admin_bar', $exp_fields['mwp_general_section'] );
		$this->assertArrayHasKey( 'enable_page_taxonomies', $exp_fields['mwp_general_section'] );
		$this->assertArrayHasKey( 'enable_debug_logging', $exp_fields['mwp_general_section'] );
		$this->assertArrayHasKey( 'header_logo_light_id', $exp_fields['mwp_branding_section'] );
		$this->assertArrayHasKey( 'invert_logo_on_light', $exp_fields['mwp_branding_section'] );
		$this->assertArrayHasKey( 'mail_from_email', $exp_fields['mwp_mail_section'] );
		$this->assertArrayHasKey( 'mail_from_name', $exp_fields['mwp_mail_section'] );
		$this->assertArrayHasKey( 'mail_delivery_mode', $exp_fields['mwp_mail_section'] );
		$this->assertSame(
			array( 'mail_from_email', 'mail_from_name', 'mail_delivery_mode' ),
			array_keys( $exp_fields['mwp_mail_section'] )
		);
	}

	public function test_render_settings_page_authorised(): void {
		$controller = SettingsController::get_instance();

		ob_start();
		$controller->render_settings_page();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'API Key', $output );
		$this->assertStringContainsString( 'mwp-masthead-icon', $output );
		$this->assertStringContainsString( 'mwp-masthead-actions', $output );
		$this->assertStringContainsString( 'mwp-chip-version', $output );
		$this->assertStringContainsString( 'v' . \ModernWordPress\Core\Plugin::get_version(), $output );
		$this->assertStringContainsString( 'three_hooks', $output );
		$this->assertStringContainsString( 'width="28"', $output );
		$this->assertStringContainsString( 'height="28"', $output );
		$this->assertStringContainsString( 'fill="#1d2327"', $output );
		$this->assertStringNotContainsString( 'id="Path"', $output );
		$this->assertStringContainsString( 'action="options.php"', $output );
		$this->assertStringContainsString( SettingsController::SETTINGS_GROUP, $output );

		// Verify tabs are NOT present.
		$this->assertStringNotContainsString( 'mwp-tabs-nav', $output );
		$this->assertStringNotContainsString( 'mwp-tab-btn', $output );
		$this->assertStringNotContainsString( 'mwp-tab-panel', $output );

		$this->assertStringContainsString( 'API Key', $output );
		$this->assertStringContainsString( 'Save API Key', $output );

		// Verify repeated section title is not rendered in the content.
		$this->assertStringNotContainsString( '<h2 class="mwp-section-heading">', $output );
		$this->assertStringContainsString( 'mwp_copy_api_key', $output );
		$this->assertStringContainsString( 'navigator.clipboard.writeText', $output );

		// Verify subheader and Experimental button are removed from API Key page masthead.
		$this->assertStringNotContainsString( '<p class="mwp-masthead-subtitle">', $output );
		$this->assertStringNotContainsString( 'dashicons-beaker', $output );
		$this->assertStringNotContainsString( 'page=' . SettingsController::EXPERIMENTAL_PAGE_SLUG, $output );

		// Verify System panel is removed from page column layout.
		$this->assertStringNotContainsString( 'mwp-col-secondary', $output );
		$this->assertStringContainsString( 'mwp-dashboard-grid-single', $output );

		// Verify version trigger button and initially hidden system dialog are in the header.
		$this->assertStringContainsString( 'mwp-version-trigger', $output );
		$this->assertStringContainsString( 'aria-controls="mwp-system-dialog"', $output );
		$this->assertStringContainsString( '<dialog id="mwp-system-dialog"', $output );
		$this->assertStringContainsString( 'id="mwp-dialog-close"', $output );

		// General, Branding, and Mail sections must NOT be on API Key page.
		$this->assertStringNotContainsString( 'General Configuration', $output );
		$this->assertStringNotContainsString( 'Branding &amp; Header Logo', $output );
		$this->assertStringNotContainsString( 'Resend &amp; Mailpit', $output );
		$this->assertStringNotContainsString( 'The Engineering-First WordPress Ecosystem', $output );
		$this->assertStringNotContainsString( 'Explore Modern WordPress Pro', $output );
		$this->assertStringNotContainsString( 'mwp-advert-grid', $output );
	}

	public function test_render_settings_page_unauthorised_aborts(): void {
		$GLOBALS['wp_current_user_can']['manage_options'] = false;
		$controller = SettingsController::get_instance();

		$this->expectException( \RuntimeException::class );
		$this->expectExceptionMessage( 'You do not have sufficient permissions to access this page.' );

		$controller->render_settings_page();
	}

	public function test_render_field_outputs(): void {
		$controller = SettingsController::get_instance();

		ob_start();
		$controller->render_home_section_header();
		$home_header_output = ob_get_clean();
		$this->assertStringContainsString( 'Modern WordPress API Key', $home_header_output );

		ob_start();
		$controller->render_api_key_field();
		$api_key_output = ob_get_clean();
		$this->assertStringContainsString( 'mwp_api_key', $api_key_output );
		$this->assertStringContainsString( 'type="password"', $api_key_output );
		$this->assertStringContainsString( 'id="mwp_toggle_api_key"', $api_key_output );
		$this->assertStringContainsString( 'aria-controls="mwp_api_key"', $api_key_output );
		$this->assertStringContainsString( 'dashicons-visibility', $api_key_output );
		$this->assertStringContainsString( 'id="mwp_copy_api_key"', $api_key_output );
		$this->assertStringContainsString( 'dashicons-admin-page', $api_key_output );
		$this->assertStringContainsString( 'id="mwp_copy_api_key_text"', $api_key_output );
		$this->assertStringContainsString( 'API Key Required', $api_key_output );
		$this->assertStringContainsString( 'target="_blank"', $api_key_output );
		$this->assertStringContainsString( 'https://modern-wordpress.pro/account/', $api_key_output );

		ob_start();
		$controller->render_page_taxonomies_field();
		$tax_output = ob_get_clean();
		$this->assertStringContainsString( 'mwp_enable_page_taxonomies', $tax_output );

		ob_start();
		$controller->render_mail_delivery_mode_field();
		$mode_output = ob_get_clean();
		$this->assertStringContainsString( 'mwp_mail_mode_auto', $mode_output );
		$this->assertStringContainsString( 'mwp_mail_mode_mailpit', $mode_output );
		$this->assertStringContainsString( 'mwp_mail_mode_resend', $mode_output );

		ob_start();
		$controller->render_mail_from_email_field();
		$email_output = ob_get_clean();
		$this->assertStringContainsString( 'mwp_mail_from_email', $email_output );

		ob_start();
		$controller->render_mail_from_name_field();
		$name_output = ob_get_clean();
		$this->assertStringContainsString( 'mwp_mail_from_name', $name_output );
	}

	public function test_filter_plugin_action_links(): void {
		$controller = SettingsController::get_instance();
		$existing   = array( 'deactivate' => '<a href="#">Deactivate</a>' );
		$filtered   = $controller->filter_plugin_action_links( $existing );

		$this->assertCount( 2, $filtered );
		$this->assertStringContainsString( 'admin.php?page=modern-wordpress-settings', $filtered[0] );
		$this->assertStringContainsString( 'Settings', $filtered[0] );
	}

	public function test_render_settings_page_contains_telemetry(): void {
		$controller = SettingsController::get_instance();

		ob_start();
		$controller->render_settings_page();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'System', $output );
		$this->assertStringContainsString( 'WCAG 2.2 Level AA', $output );
		$this->assertStringContainsString( 'Zero plugins', $output );
		$this->assertStringContainsString( 'mwp-pill-env-local', $output );
		$this->assertStringContainsString( 'mwp-masthead-icon', $output );
		$this->assertStringNotContainsString( 'id="mwp_test_email_target"', $output );
		$this->assertStringNotContainsString( 'id="mwp-test-mail-form"', $output );
		$this->assertStringNotContainsString( 'Resend &amp; Mailpit', $output );
		$this->assertStringNotContainsString( 'Dispatch Test Email', $output );
		$this->assertStringNotContainsString( 'mwp-card-docs', $output );
		$this->assertStringNotContainsString( '/md/transactional-email-with-resend.md', $output );

		// Verify chips are positioned below the System panel.
		$system_panel_pos = strpos( $output, 'class="mwp-card mwp-card-telemetry"' );
		$status_pills_pos = strpos( $output, 'class="mwp-status-pills"' );
		$this->assertNotFalse( $system_panel_pos );
		$this->assertNotFalse( $status_pills_pos );
		$this->assertGreaterThan( $system_panel_pos, $status_pills_pos );

		// Verify dynamic plugin version is displayed, not hardcoded.
		$actual_version = \ModernWordPress\Core\Plugin::get_version();
		$this->assertNotEmpty( $actual_version );
		$this->assertStringContainsString( 'v' . $actual_version, $output );
		$this->assertStringNotContainsString( 'v0.3.1', $output );
	}

	public function test_render_settings_page_production_environment_chip(): void {
		$GLOBALS['wp_environment_type'] = 'production';
		$controller                     = SettingsController::get_instance();

		ob_start();
		$controller->render_settings_page();
		$output = ob_get_clean();

		$this->assertStringContainsString( 'class="mwp-pill mwp-pill-env mwp-pill-env-production"', $output );
		$this->assertStringNotContainsString( 'class="mwp-pill mwp-pill-env mwp-pill-env-local"', $output );
		unset( $GLOBALS['wp_environment_type'] );
	}

	public function test_render_masthead_renders_system_dialog(): void {
		ob_start();
		SettingsController::render_masthead( 'Test Masthead', '', 'Test Subtitle', '1.2.3' );
		$output = ob_get_clean();

		// Verify header title and version button trigger.
		$this->assertStringContainsString( 'Test Masthead', $output );
		$this->assertStringContainsString( 'Test Subtitle', $output );
		$this->assertStringContainsString( 'v1.2.3', $output );
		$this->assertStringContainsString( 'button', $output );
		$this->assertStringContainsString( 'class="mwp-chip mwp-chip-version mwp-version-trigger"', $output );
		$this->assertStringContainsString( 'id="mwp-version-trigger"', $output );
		$this->assertStringContainsString( 'aria-controls="mwp-system-dialog"', $output );

		// Verify initially hidden dialog and its contents.
		$this->assertStringContainsString( '<dialog id="mwp-system-dialog"', $output );
		$this->assertStringContainsString( 'id="mwp-dialog-close"', $output );
		$this->assertStringContainsString( 'mwp-card-telemetry', $output );
		$this->assertStringContainsString( 'Customer Licence', $output );
		$this->assertStringContainsString( 'Runtime Environment', $output );
		$this->assertStringContainsString( 'Active Mail Relay', $output );
		$this->assertStringContainsString( 'PHP Strict Types', $output );
		$this->assertStringContainsString( 'Zero Trust Baseline', $output );
		$this->assertStringContainsString( 'mwp-status-pills', $output );
	}

	public function test_render_settings_page_combines_only_api_key(): void {
		$controller = SettingsController::get_instance();
		$controller->register_settings();

		ob_start();
		$controller->render_settings_page();
		$output = ob_get_clean();

		// Only API Key section and its key fields must be rendered on the main page.
		$this->assertStringContainsString( 'API Key', $output );
		$this->assertStringContainsString( 'mwp_api_key', $output );
		$this->assertStringContainsString( 'Save API Key', $output );

		// Migrated sections must NOT be rendered on main API Key page.
		$this->assertStringNotContainsString( 'General Configuration', $output );
		$this->assertStringNotContainsString( 'mwp_enable_page_taxonomies', $output );
		$this->assertStringNotContainsString( 'Branding &amp; Header Logo', $output );
		$this->assertStringNotContainsString( 'mwp-logo-branding-wrap', $output );
		$this->assertStringNotContainsString( 'name="modern_wordpress_settings[header_logo_light_id]"', $output );
		$this->assertStringNotContainsString( 'Resend &amp; Mailpit', $output );
		$this->assertStringNotContainsString( 'mwp_mail_mode_auto', $output );
		$this->assertStringNotContainsString( 'mwp-tabs-nav', $output );
		$this->assertStringNotContainsString( 'mwp-tab-btn', $output );
		$this->assertStringNotContainsString( 'mwp-tab-panel', $output );
	}

	public function test_handle_send_test_email_success(): void {
		$GLOBALS['wp_mail_sent']   = array();
		$GLOBALS['wp_redirect_url'] = '';
		$_POST['test_email']       = 'test@modern-wordpress.pro';

		$controller = SettingsController::get_instance();
		$controller->handle_send_test_email();

		$this->assertCount( 1, $GLOBALS['wp_mail_sent'] );
		$this->assertStringContainsString( 'page=' . SettingsController::EXPERIMENTAL_PAGE_SLUG, $GLOBALS['wp_redirect_url'] );
		$this->assertStringNotContainsString( 'page=' . SettingsController::PAGE_SLUG, $GLOBALS['wp_redirect_url'] );
		$this->assertStringContainsString( 'test_mail=success', $GLOBALS['wp_redirect_url'] );
	}

	public function test_handle_send_test_email_invalid_address(): void {
		$GLOBALS['wp_mail_sent']   = array();
		$GLOBALS['wp_redirect_url'] = '';
		$_POST['test_email']       = 'not-a-valid-email';

		$controller = SettingsController::get_instance();
		$controller->handle_send_test_email();

		$this->assertCount( 0, $GLOBALS['wp_mail_sent'] );
		$this->assertStringContainsString( 'page=' . SettingsController::EXPERIMENTAL_PAGE_SLUG, $GLOBALS['wp_redirect_url'] );
		$this->assertStringNotContainsString( 'page=' . SettingsController::PAGE_SLUG, $GLOBALS['wp_redirect_url'] );
		$this->assertStringContainsString( 'test_mail=invalid_email', $GLOBALS['wp_redirect_url'] );
	}

	public function test_handle_send_test_email_unauthorised_aborts(): void {
		$GLOBALS['wp_current_user_can']['manage_options'] = false;
		$controller = SettingsController::get_instance();

		$this->expectException( \RuntimeException::class );
		$this->expectExceptionMessage( 'You do not have sufficient permissions to access this page.' );

		$controller->handle_send_test_email();
	}

	public function test_on_settings_updated_clears_cache_and_revalidates(): void {
		$controller = SettingsController::get_instance();
		$old_key    = 'mwp_live_' . str_repeat( '1', 32 );
		$new_key    = 'mwp_live_' . str_repeat( '2', 32 );

		$old_cache_key = \ModernWordPress\Core\Services\ApiKeyService::TRANSIENT_KEY . '_' . md5( $old_key );
		$new_cache_key = \ModernWordPress\Core\Services\ApiKeyService::TRANSIENT_KEY . '_' . md5( $new_key );

		$GLOBALS['wp_transients'][ $old_cache_key ] = array( 'valid' => false );
		$GLOBALS['wp_transients'][ $new_cache_key ] = array( 'valid' => false );

		$controller->on_settings_updated(
			array( 'api_key' => $old_key ),
			array( 'api_key' => $new_key )
		);

		$this->assertArrayNotHasKey( $old_cache_key, $GLOBALS['wp_transients'] );
	}
}

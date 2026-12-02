<?php
/**
 * SettingsService Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

/**
 * Class SettingsServiceTest
 */
final class SettingsServiceTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_options'] = array();
	}

	public function test_singleton_instance(): void {
		$instance1 = SettingsService::get_instance();
		$instance2 = SettingsService::get_instance();
		$this->assertSame( $instance1, $instance2 );
	}

	public function test_defaults(): void {
		$service  = SettingsService::get_instance();
		$defaults = $service->get_defaults();

		$this->assertFalse( $defaults['show_client_admin_bar'] );
		$this->assertTrue( $defaults['enable_page_taxonomies'] );
		$this->assertFalse( $defaults['enable_classic_editor'] );
		$this->assertSame( 0, $defaults['header_logo_light_id'] );
		$this->assertTrue( $defaults['invert_logo_on_light'] );
		$this->assertSame( 'auto', $defaults['mail_delivery_mode'] );
		$this->assertSame( '', $defaults['mail_from_email'] );
		$this->assertSame( '', $defaults['mail_from_name'] );
		$this->assertFalse( $defaults['enable_debug_logging'] );
		$this->assertFalse( $defaults['show_footer_github_link'] );
	}

	public function test_get_with_persisted_options(): void {
		$service = SettingsService::get_instance();

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'mail_delivery_mode'   => 'resend',
			'mail_from_email'      => 'admin@modern-wordpress.pro',
			'mail_from_name'       => 'MWP Administrator',
			'enable_debug_logging' => true,
		);

		$this->assertTrue( $service->get_bool( 'enable_page_taxonomies', false ) ); // Merged default.
		$this->assertSame( 'resend', $service->get_string( 'mail_delivery_mode' ) );
		$this->assertSame( 'admin@modern-wordpress.pro', $service->get_string( 'mail_from_email' ) );
		$this->assertSame( 'MWP Administrator', $service->get_string( 'mail_from_name' ) );
		$this->assertTrue( $service->get_bool( 'enable_debug_logging' ) );
	}

	public function test_sanitize_valid_payload(): void {
		$service = SettingsService::get_instance();

		$raw = array(
			'show_client_admin_bar'  => '1',
			'enable_page_taxonomies' => '1',
			'enable_classic_editor'  => '1',
			'header_logo_light_id'   => '108',
			'invert_logo_on_light'   => '1',
			'mail_delivery_mode'     => 'mailpit',
			'mail_from_email'        => 'hello@example.co.uk',
			'mail_from_name'          => 'Test Sender <script>alert(1)</script>',
			'enable_debug_logging'    => '1',
			'show_footer_github_link' => '1',
		);

		$sanitised = $service->sanitize( $raw );

		$this->assertTrue( $sanitised['show_client_admin_bar'] );
		$this->assertTrue( $sanitised['enable_page_taxonomies'] );
		$this->assertTrue( $sanitised['enable_classic_editor'] );
		$this->assertSame( 108, $sanitised['header_logo_light_id'] );
		$this->assertTrue( $sanitised['invert_logo_on_light'] );
		$this->assertSame( 'mailpit', $sanitised['mail_delivery_mode'] );
		$this->assertSame( 'hello@example.co.uk', $sanitised['mail_from_email'] );
		$this->assertSame( 'Test Sender alert(1)', $sanitised['mail_from_name'] );
		$this->assertTrue( $sanitised['enable_debug_logging'] );
		$this->assertTrue( $sanitised['show_footer_github_link'] );
	}

	public function test_sanitize_invalid_delivery_mode_falls_back(): void {
		$service = SettingsService::get_instance();

		$raw = array(
			'mail_delivery_mode' => 'chod_mode_invalid',
		);

		$sanitised = $service->sanitize( $raw );
		$this->assertSame( 'auto', $sanitised['mail_delivery_mode'] );
	}

	public function test_sanitize_api_key_only_preserves_existing_settings(): void {
		$service = SettingsService::get_instance();

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => false,
			'mail_delivery_mode'     => 'resend',
			'mail_from_email'        => 'ops@agency.gov.uk',
			'api_key'                => 'old_key',
		);

		$sanitised = $service->sanitize( array( 'api_key' => 'new_key_123' ) );

		$this->assertSame( 'new_key_123', $sanitised['api_key'] );
		$this->assertFalse( $sanitised['enable_page_taxonomies'] );
		$this->assertSame( 'resend', $sanitised['mail_delivery_mode'] );
		$this->assertSame( 'ops@agency.gov.uk', $sanitised['mail_from_email'] );
	}

	public function test_sanitize_experimental_only_preserves_api_key(): void {
		$service = SettingsService::get_instance();

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'api_key'                => 'preserved_key_999',
			'mail_delivery_mode'     => 'auto',
		);

		$sanitised = $service->sanitize( array(
			'mail_delivery_mode'   => 'mailpit',
			'enable_debug_logging' => '1',
		) );

		$this->assertSame( 'preserved_key_999', $sanitised['api_key'] );
		$this->assertSame( 'mailpit', $sanitised['mail_delivery_mode'] );
		$this->assertTrue( $sanitised['enable_debug_logging'] );
	}

	/**
	 * Verify that get_bool reliably handles string booleans such as "false" and "0".
	 *
	 * @return void
	 */
	public function test_get_bool_handles_string_representations(): void {
		$service = SettingsService::get_instance();

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'string_false' => 'false',
			'string_zero'  => '0',
			'string_true'  => 'true',
			'string_one'   => '1',
		);

		$this->assertFalse( $service->get_bool( 'string_false' ) );
		$this->assertFalse( $service->get_bool( 'string_zero' ) );
		$this->assertTrue( $service->get_bool( 'string_true' ) );
		$this->assertTrue( $service->get_bool( 'string_one' ) );
	}
}

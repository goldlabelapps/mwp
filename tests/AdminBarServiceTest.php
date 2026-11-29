<?php
/**
 * AdminBarService Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\AdminBarService;
use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

/**
 * Class AdminBarServiceTest
 */
final class AdminBarServiceTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_options']  = array();
		$GLOBALS['wp_actions']  = array();
		$GLOBALS['wp_filters']  = array();
		$GLOBALS['wp_is_admin'] = false;
	}

	public function test_singleton_instance(): void {
		$instance1 = AdminBarService::get_instance();
		$instance2 = AdminBarService::get_instance();
		$this->assertSame( $instance1, $instance2 );
	}

	public function test_register_hooks_into_init(): void {
		$service = AdminBarService::get_instance();
		$service->register();

		$this->assertNotEmpty( $GLOBALS['wp_actions']['init'] );
	}

	public function test_configure_admin_bar_suppresses_when_disabled(): void {
		$service = AdminBarService::get_instance();

		// Setting is false (hidden on front-end).
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'show_client_admin_bar' => false,
		);

		$service->configure_admin_bar();

		$this->assertNotEmpty( $GLOBALS['wp_filters']['show_admin_bar'] );
	}

	public function test_configure_admin_bar_does_not_suppress_when_enabled(): void {
		$service = AdminBarService::get_instance();

		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'show_client_admin_bar' => true,
		);

		$service->configure_admin_bar();

		$this->assertEmpty( $GLOBALS['wp_filters']['show_admin_bar'] ?? array() );
	}

	public function test_configure_admin_bar_noop_when_is_admin(): void {
		$service = AdminBarService::get_instance();

		$GLOBALS['wp_is_admin'] = true;
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'show_client_admin_bar' => false,
		);

		$service->configure_admin_bar();

		$this->assertEmpty( $GLOBALS['wp_filters']['show_admin_bar'] ?? array() );
	}
}

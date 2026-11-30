<?php
/**
 * Modern WordPress Ping Service Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\PingService;
use PHPUnit\Framework\TestCase;

/**
 * Class PingServiceTest
 */
final class PingServiceTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_actions']     = array();
		$GLOBALS['wp_filters']     = array();
		$GLOBALS['wp_options']     = array();
		$GLOBALS['wp_rest_routes'] = array();
	}

	public function test_singleton_instance(): void {
		$instance1 = PingService::get_instance();
		$instance2 = PingService::get_instance();
		$this->assertSame( $instance1, $instance2 );
	}

	public function test_defaults(): void {
		$service  = PingService::get_instance();
		$defaults = $service->get_defaults();

		$this->assertTrue( $defaults['enable_endpoint'] );
		$this->assertTrue( $defaults['disable_xmlrpc_pingbacks'] );
		$this->assertFalse( $defaults['require_auth'] );
		$this->assertSame( '', $defaults['secret_token'] );
		$this->assertTrue( $defaults['record_latency'] );
	}

	public function test_sanitize(): void {
		$service = PingService::get_instance();

		$payload = array(
			'enable_endpoint'          => '1',
			'disable_xmlrpc_pingbacks' => '1',
			'require_auth'             => '1',
			'record_latency'           => '1',
			'secret_token'             => 'Secret_Token-123!@#',
		);

		$clean = $service->sanitize( $payload );

		$this->assertTrue( $clean['enable_endpoint'] );
		$this->assertTrue( $clean['disable_xmlrpc_pingbacks'] );
		$this->assertTrue( $clean['require_auth'] );
		$this->assertSame( 'Secret_Token-123', $clean['secret_token'] );
	}

	public function test_register_hooks(): void {
		$service = PingService::get_instance();
		$service->register();

		$this->assertArrayHasKey( 'rest_api_init', $GLOBALS['wp_actions'] );
		$this->assertArrayHasKey( 'xmlrpc_methods', $GLOBALS['wp_filters'] );
		$this->assertArrayHasKey( 'pings_open', $GLOBALS['wp_filters'] );
	}

	public function test_register_rest_route(): void {
		$service = PingService::get_instance();
		$service->register_rest_route();

		$this->assertArrayHasKey( PingService::REST_NAMESPACE, $GLOBALS['wp_rest_routes'] );
		$this->assertArrayHasKey( PingService::REST_ROUTE, $GLOBALS['wp_rest_routes'][ PingService::REST_NAMESPACE ] );
	}

	public function test_handle_rest_ping_payload(): void {
		$service  = PingService::get_instance();
		$response = $service->handle_rest_ping();

		$data = is_object( $response ) && method_exists( $response, 'get_data' )
			? $response->get_data()
			: (array) $response;

		$this->assertSame( 'healthy', $data['status'] );
		$this->assertSame( 200, $data['code'] );
		$this->assertSame( 'mwp_ping', $data['service'] );
		$this->assertArrayHasKey( 'timestamp', $data );
		$this->assertArrayHasKey( 'memory', $data );
		$this->assertArrayHasKey( 'checks', $data );
		$this->assertTrue( $data['checks']['rest_api'] );
	}

	public function test_check_rest_permissions(): void {
		$service = PingService::get_instance();

		// Case 1: require_auth disabled.
		$GLOBALS['wp_options'][ PingService::OPTION_NAME ] = array(
			'require_auth' => false,
			'secret_token' => 'my-token',
		);
		$this->assertTrue( $service->check_rest_permissions() );

		// Case 2: require_auth enabled without matching token.
		$GLOBALS['wp_options'][ PingService::OPTION_NAME ] = array(
			'require_auth' => true,
			'secret_token' => 'valid-secret',
		);
		$this->assertFalse( $service->check_rest_permissions() );

		// Case 3: matching token supplied via server header.
		$_SERVER['HTTP_X_MWP_PING_TOKEN'] = 'valid-secret';
		$this->assertTrue( $service->check_rest_permissions() );
		unset( $_SERVER['HTTP_X_MWP_PING_TOKEN'] );
	}

	public function test_filter_xmlrpc_methods_removes_pingback(): void {
		$service = PingService::get_instance();

		$methods = array(
			'wp.getPosts'                     => 'wp_getPosts',
			'pingback.ping'                   => 'pingback_ping',
			'pingback.extensions.getPingbacks' => 'pingback_extensions_getPingbacks',
		);

		$filtered = $service->filter_xmlrpc_methods( $methods );

		$this->assertArrayHasKey( 'wp.getPosts', $filtered );
		$this->assertArrayNotHasKey( 'pingback.ping', $filtered );
		$this->assertArrayNotHasKey( 'pingback.extensions.getPingbacks', $filtered );
	}
}

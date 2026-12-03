<?php
/**
 * Modern WordPress Ping Service.
 *
 * Implements sovereign health ping monitoring, REST heartbeat telemetry,
 * and XML-RPC pingback protection for Modern WordPress Core.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class PingService
 */
final class PingService {

	/**
	 * Option key stored in WordPress options table.
	 */
	public const OPTION_NAME = 'mwp_ping';

	/**
	 * REST API route namespace.
	 */
	public const REST_NAMESPACE = 'mwp/v1';

	/**
	 * REST API endpoint route.
	 */
	public const REST_ROUTE = '/ping';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Prevent direct construction.
	 */
	private function __construct() {
	}

	/**
	 * Retrieve singleton instance.
	 *
	 * @return self
	 */
	public static function get_instance(): self {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Retrieve default options for the Ping service.
	 *
	 * @return array<string, mixed>
	 */
	public function get_defaults(): array {
		return array(
			'enable_endpoint'          => true,
			'disable_xmlrpc_pingbacks' => true,
			'secret_token'             => '',
			'require_auth'             => false,
			'record_latency'           => true,
		);
	}

	/**
	 * Retrieve all current settings merged with defaults.
	 *
	 * @return array<string, mixed>
	 */
	public function get_all(): array {
		$defaults = $this->get_defaults();

		if ( ! function_exists( 'get_option' ) ) {
			return $defaults;
		}

		$options = \get_option( self::OPTION_NAME, array() );
		if ( ! is_array( $options ) ) {
			$options = array();
		}

		return array_merge( $defaults, $options );
	}

	/**
	 * Retrieve a specific setting value.
	 *
	 * @param string $key     Setting key identifier.
	 * @param mixed  $default Optional fallback if key is undefined.
	 * @return mixed
	 */
	public function get( string $key, mixed $default = null ): mixed {
		$all = $this->get_all();
		return $all[ $key ] ?? $default;
	}

	/**
	 * Sanitise settings input array.
	 *
	 * @param array<string, mixed> $input Raw input payload.
	 * @return array<string, mixed> Validated configuration map.
	 */
	public function sanitize( array $input ): array {
		$defaults = $this->get_defaults();
		$clean    = array();

		$clean['enable_endpoint']          = ! empty( $input['enable_endpoint'] );
		$clean['disable_xmlrpc_pingbacks'] = ! empty( $input['disable_xmlrpc_pingbacks'] );
		$clean['require_auth']             = ! empty( $input['require_auth'] );
		$clean['record_latency']           = ! empty( $input['record_latency'] );

		$token = isset( $input['secret_token'] ) ? trim( (string) $input['secret_token'] ) : '';
		$clean['secret_token'] = preg_replace( '/[^a-zA-Z0-9_\-]/', '', $token ) ?? '';

		return array_merge( $defaults, $clean );
	}

	/**
	 * Initialise WordPress actions and filters.
	 *
	 * @return void
	 */
	public function register(): void {
		if ( function_exists( 'add_action' ) ) {
			\add_action( 'rest_api_init', array( $this, 'register_rest_route' ) );
		}

		if ( function_exists( 'add_filter' ) && $this->get( 'disable_xmlrpc_pingbacks', true ) ) {
			\add_filter( 'xmlrpc_methods', array( $this, 'filter_xmlrpc_methods' ) );
			\add_filter( 'pings_open', '__return_false', 999 );
		}
	}

	/**
	 * Register the REST API heartbeat ping route.
	 *
	 * @return void
	 */
	public function register_rest_route(): void {
		if ( ! function_exists( 'register_rest_route' ) || ! $this->get( 'enable_endpoint', true ) ) {
			return;
		}

		\register_rest_route(
			self::REST_NAMESPACE,
			self::REST_ROUTE,
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'handle_rest_ping' ),
				'permission_callback' => array( $this, 'check_rest_permissions' ),
			)
		);
	}

	/**
	 * Verify request authorization if secret token is enforced.
	 *
	 * @param mixed $request Optional REST request object.
	 * @return bool
	 */
	public function check_rest_permissions( mixed $request = null ): bool {
		$require_auth = (bool) $this->get( 'require_auth', false );
		$secret_token = (string) $this->get( 'secret_token', '' );

		if ( ! $require_auth || '' === $secret_token ) {
			return true;
		}

		$provided = '';
		if ( is_object( $request ) && method_exists( $request, 'get_header' ) ) {
			$provided = (string) $request->get_header( 'x-mwp-ping-token' );
		}

		if ( '' === $provided && is_object( $request ) && method_exists( $request, 'get_param' ) ) {
			$provided = (string) $request->get_param( 'token' );
		}

		if ( '' === $provided && isset( $_SERVER['HTTP_X_MWP_PING_TOKEN'] ) ) {
			// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
			$provided = (string) \wp_unslash( $_SERVER['HTTP_X_MWP_PING_TOKEN'] );
		}

		return hash_equals( $secret_token, $provided );
	}

	/**
	 * Handle REST API ping request and compile health telemetry payload.
	 *
	 * @param mixed $request Optional REST request instance.
	 * @return mixed WP_REST_Response or array.
	 */
	public function handle_rest_ping( mixed $request = null ): mixed {
		$metrics = $this->get_health_metrics();

		$payload = array(
			'status'      => 'healthy',
			'code'        => 200,
			'service'     => 'mwp_ping',
			'timestamp'   => gmdate( 'c' ),
			'database'    => $metrics['database_connected'] ? 'connected' : 'disconnected',
			'environment' => defined( 'WP_ENVIRONMENT_TYPE' ) ? WP_ENVIRONMENT_TYPE : 'production',
			'version'     => $metrics['core_version'],
			'php_version' => PHP_VERSION,
			'memory'      => array(
				'usage' => $metrics['memory_usage'],
				'limit' => $metrics['memory_limit'],
			),
			'checks'      => array(
				'database'       => $metrics['database_connected'],
				'rest_api'       => true,
				'xmlrpc_locked'  => (bool) $this->get( 'disable_xmlrpc_pingbacks', true ),
			),
		);

		if ( class_exists( 'WP_REST_Response' ) ) {
			return new \WP_REST_Response( $payload, 200 );
		}

		return $payload;
	}

	/**
	 * Compile operational health metrics for admin telemetry and heartbeat.
	 *
	 * @return array<string, mixed>
	 */
	public function get_health_metrics(): array {
		global $wpdb;

		$db_connected = false;
		if ( isset( $wpdb ) && is_object( $wpdb ) ) {
			$db_connected = ! empty( $wpdb->ready ) || ( method_exists( $wpdb, 'check_connection' ) && $wpdb->check_connection() );
		}

		$memory_bytes = memory_get_usage( true );
		$memory_mb    = round( $memory_bytes / 1048576, 1 ) . ' MB';
		$ini_limit    = (string) ini_get( 'memory_limit' );
		$memory_limit = '' !== $ini_limit ? $ini_limit : '256M';

		$core_version = defined( '\ModernWordPress\Core\Plugin::VERSION' )
			? \ModernWordPress\Core\Plugin::VERSION
			: '1.0.0';

		return array(
			'database_connected' => $db_connected,
			'memory_usage'       => $memory_mb,
			'memory_limit'       => $memory_limit,
			'core_version'       => $core_version,
			'server_time'        => gmdate( 'Y-m-d H:i:s' ) . ' UTC',
			'endpoint_url'       => function_exists( 'rest_url' )
				? \rest_url( self::REST_NAMESPACE . self::REST_ROUTE )
				: '/wp-json/' . self::REST_NAMESPACE . self::REST_ROUTE,
		);
	}

	/**
	 * Remove pingback methods from XML-RPC method registration.
	 *
	 * @param array<string, string> $methods Active XML-RPC methods.
	 * @return array<string, string> Filtered method list.
	 */
	public function filter_xmlrpc_methods( array $methods ): array {
		unset( $methods['pingback.ping'] );
		unset( $methods['pingback.extensions.getPingbacks'] );
		return $methods;
	}
}

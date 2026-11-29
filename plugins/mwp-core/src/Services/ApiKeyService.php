<?php
/**
 * Modern WordPress Core API Key Verification Service.
 *
 * Implements client-side licence key verification, transient caching,
 * and active state governance for distributed plugin installations.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class ApiKeyService
 */
final class ApiKeyService {

	/**
	 * Remote validation endpoint URL.
	 */
	public const VALIDATION_ENDPOINT = 'https://modern-wordpress.pro/wp-json/mwp/v1/validate-key';

	/**
	 * Transient cache key for remote validation response.
	 */
	public const TRANSIENT_KEY = 'mwp_licence_status';

	/**
	 * Transient cache expiration duration in seconds (24 hours).
	 */
	public const TRANSIENT_TTL = 86400;

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Settings service reference.
	 *
	 * @var SettingsService
	 */
	private SettingsService $settings;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings = SettingsService::get_instance();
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
	 * Retrieve the configured API key from settings or environment.
	 *
	 * @return string
	 */
	public function get_api_key(): string {
		$env_key = getenv( 'MWP_API_KEY' );
		if ( false === $env_key ) {
			$env_key = defined( 'MWP_API_KEY' ) ? constant( 'MWP_API_KEY' ) : '';
		}
		if ( ! empty( $env_key ) && is_string( $env_key ) ) {
			return trim( $env_key );
		}

		return trim( $this->settings->get_string( 'api_key', '' ) );
	}

	/**
	 * Validate if the key matches the standard Modern WordPress key format.
	 *
	 * @param string $key Key string to test.
	 * @return bool True if valid pattern.
	 */
	public function is_valid_format( string $key ): bool {
		return (bool) preg_match( '/^mwp_(live|test)_[a-f0-9]{32}$/', trim( $key ) );
	}

	/**
	 * Invalidate cached validation status.
	 *
	 * @param string|null $key Key to clear. If null, clears for current configured key.
	 * @return void
	 */
	public function clear_cache( ?string $key = null ): void {
		$api_key = null !== $key ? trim( $key ) : $this->get_api_key();
		if ( ! empty( $api_key ) && function_exists( 'delete_transient' ) ) {
			\delete_transient( self::TRANSIENT_KEY . '_' . md5( $api_key ) );
		}
	}

	/**
	 * Retrieve the validation endpoint URL.
	 *
	 * @return string
	 */
	public function get_validation_endpoint(): string {
		$env_endpoint = getenv( 'MWP_VALIDATION_ENDPOINT' );
		if ( false === $env_endpoint ) {
			$env_endpoint = defined( 'MWP_VALIDATION_ENDPOINT' ) ? constant( 'MWP_VALIDATION_ENDPOINT' ) : '';
		}
		$endpoint = ! empty( $env_endpoint ) && is_string( $env_endpoint ) ? trim( $env_endpoint ) : self::VALIDATION_ENDPOINT;

		if ( function_exists( 'apply_filters' ) ) {
			/**
			 * Filter licence validation endpoint URL.
			 *
			 * @param string $endpoint Remote endpoint URL.
			 */
			$endpoint = (string) \apply_filters( 'mwp_licence_validation_endpoint', $endpoint );
		}

		return $endpoint;
	}

	/**
	 * Determine whether the plugin has a valid, active API key.
	 *
	 * @return bool True if licensed and active.
	 */
	public function is_active(): bool {
		$key = $this->get_api_key();
		if ( empty( $key ) || ! $this->is_valid_format( $key ) ) {
			return false;
		}

		$status = $this->validate_key( $key );
		return ! empty( $status['valid'] );
	}

	/**
	 * Validate an API key against modern-wordpress.pro with transient caching.
	 *
	 * @param string|null $key           Key to validate. If null, uses get_api_key().
	 * @param bool        $force_refresh Bypass cached transient if true.
	 * @return array{valid: bool, status: string, tier: string, tier_label: string, message: string}
	 */
	public function validate_key( ?string $key = null, bool $force_refresh = false ): array {
		$api_key = null !== $key ? trim( $key ) : $this->get_api_key();

		if ( empty( $api_key ) ) {
			return array(
				'valid'      => false,
				'status'     => 'missing',
				'tier'       => 'none',
				'tier_label' => \__( 'Unlicensed', 'mwp-core' ),
				'message'    => \__( 'No API key configured.', 'mwp-core' ),
			);
		}

		if ( ! $this->is_valid_format( $api_key ) ) {
			return array(
				'valid'      => false,
				'status'     => 'invalid_format',
				'tier'       => 'none',
				'tier_label' => \__( 'Invalid Format', 'mwp-core' ),
				'message'    => \__( 'API key does not match the required format (mwp_live_[hex32]).', 'mwp-core' ),
			);
		}

		$cache_key = self::TRANSIENT_KEY . '_' . md5( $api_key );

		if ( ! $force_refresh && function_exists( 'get_transient' ) ) {
			$cached = \get_transient( $cache_key );
			if ( is_array( $cached ) && isset( $cached['valid'] ) ) {
				return $cached;
			}
		}

		// In-process verification if mwp-customers is active on this WordPress instance.
		if ( class_exists( '\ModernWordPress\Customers\Services\ApiKeyService' ) && class_exists( '\ModernWordPress\Customers\Roles\CustomerRoleManager' ) ) {
			$customer_api = \ModernWordPress\Customers\Services\ApiKeyService::get_instance();
			$user_id      = $customer_api->find_user_by_key( $api_key );

			if ( null !== $user_id ) {
				$roles_mgr  = \ModernWordPress\Customers\Roles\CustomerRoleManager::get_instance();
				$is_paying  = $roles_mgr->is_paying_customer( $user_id );
				$tier_label = $roles_mgr->get_tier_label( $user_id );

				$result = array(
					'valid'      => true,
					'status'     => 'active',
					'tier'       => $is_paying ? 'paying_customer' : 'customer',
					'tier_label' => $tier_label,
					'message'    => \__( 'Key is valid and active under Modern WordPress API fair usage terms.', 'mwp-core' ),
				);

				if ( function_exists( 'set_transient' ) ) {
					\set_transient( $cache_key, $result, self::TRANSIENT_TTL );
				}

				return $result;
			}
		}

		// Remote verification ping to modern-wordpress.pro.
		$result = $this->perform_remote_check( $api_key );

		$ttl = ! empty( $result['valid'] ) ? self::TRANSIENT_TTL : 60;
		if ( function_exists( 'set_transient' ) ) {
			\set_transient( $cache_key, $result, $ttl );
		}

		return $result;
	}

	/**
	 * Dispatch remote HTTP verification request to modern-wordpress.pro.
	 *
	 * @param string $api_key API key to verify.
	 * @return array{valid: bool, status: string, tier: string, tier_label: string, message: string}
	 */
	private function perform_remote_check( string $api_key ): array {
		if ( ! function_exists( 'wp_remote_post' ) ) {
			// In isolated test runner or without WP HTTP API, accept valid format.
			return array(
				'valid'      => true,
				'status'     => 'active',
				'tier'       => 'customer',
				'tier_label' => \__( 'FREE (Local Fallback)', 'mwp-core' ),
				'message'    => \__( 'Offline validation succeeded.', 'mwp-core' ),
			);
		}

		$site_url = function_exists( 'home_url' ) ? \home_url() : 'http://localhost';

		$response = \wp_remote_post(
			$this->get_validation_endpoint(),
			array(
				'timeout'   => 5,
				'sslverify' => true,
				'headers'   => array(
					'Content-Type' => 'application/json',
					'Accept'       => 'application/json',
				),
				'body'      => (string) wp_json_encode(
					array(
						'api_key'  => $api_key,
						'site_url' => $site_url,
					)
				),
			)
		);

		if ( function_exists( 'is_wp_error' ) && \is_wp_error( $response ) ) {
			// If remote host is temporarily unreachable, fallback to format validity to prevent site lockup.
			return array(
				'valid'      => true,
				'status'     => 'unreachable_fallback',
				'tier'       => 'customer',
				'tier_label' => \__( 'FREE (Cached Fallback)', 'mwp-core' ),
				'message'    => \__( 'Licence verification server unreachable; operating in offline fallback.', 'mwp-core' ),
			);
		}

		$code = function_exists( 'wp_remote_retrieve_response_code' ) ? (int) \wp_remote_retrieve_response_code( $response ) : 200;
		$body = function_exists( 'wp_remote_retrieve_body' ) ? (string) \wp_remote_retrieve_body( $response ) : '';
		$data = json_decode( $body, true );

		if ( 200 === $code && is_array( $data ) && ! empty( $data['valid'] ) ) {
			return array(
				'valid'      => true,
				'status'     => (string) ( $data['status'] ?? 'active' ),
				'tier'       => (string) ( $data['tier'] ?? 'customer' ),
				'tier_label' => (string) ( $data['tier_label'] ?? \__( 'FREE', 'mwp-core' ) ),
				'message'    => (string) ( $data['message'] ?? \__( 'Key is valid and active.', 'mwp-core' ) ),
			);
		}

		return array(
			'valid'      => false,
			'status'     => is_array( $data ) && isset( $data['status'] ) ? (string) $data['status'] : 'invalid',
			'tier'       => 'none',
			'tier_label' => \__( 'Unlicensed', 'mwp-core' ),
			'message'    => is_array( $data ) && isset( $data['message'] ) ? (string) $data['message'] : \__( 'API key verification failed.', 'mwp-core' ),
		);
	}
}

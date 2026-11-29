<?php
/**
 * Modern WordPress Customer API Key Service.
 *
 * Implements cryptographically secure API key generation, persistence in user meta,
 * and key lookup for remote licence validation.
 *
 * @package ModernWordPress\Customers\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Services;

use ModernWordPress\Customers\Roles\CustomerRoleManager;

/**
 * Class ApiKeyService
 */
final class ApiKeyService {

	/**
	 * User meta key for persisted API key.
	 */
	public const META_API_KEY = 'mwp_api_key';

	/**
	 * User meta key for creation timestamp.
	 */
	public const META_CREATED_AT = 'mwp_api_key_created_at';

	/**
	 * User meta key for fair usage terms acknowledgement.
	 */
	public const META_FAIR_USAGE_ACCEPTED = 'mwp_fair_usage_accepted';

	/**
	 * Key prefix for production keys.
	 */
	public const KEY_PREFIX = 'mwp_live_';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Private constructor.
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
	 * Register hooks for automagic user key issuance.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action(
			'user_register',
			static function ( int $user_id ): void {
				ApiKeyService::get_instance()->handle_user_registration( $user_id );
			}
		);
	}

	/**
	 * Automagically issue an API key and assign customer role on user registration.
	 *
	 * @param int $user_id Newly registered user ID.
	 * @return string Generated API key.
	 */
	public function handle_user_registration( int $user_id ): string {
		$key = $this->generate_secure_key();

		if ( function_exists( 'update_user_meta' ) ) {
			\update_user_meta( $user_id, self::META_API_KEY, $key );
			\update_user_meta( $user_id, self::META_CREATED_AT, time() );
			\update_user_meta( $user_id, self::META_FAIR_USAGE_ACCEPTED, 1 );
		}

		// Ensure the user has the mwp_customer role if not already an administrator.
		if ( function_exists( 'get_userdata' ) ) {
			$user = \get_userdata( $user_id );
			if ( $user ) {
				if ( ! in_array( 'administrator', $user->roles, true ) && ! in_array( CustomerRoleManager::ROLE_PAYING_CUSTOMER, $user->roles, true ) ) {
					$user->add_role( CustomerRoleManager::ROLE_CUSTOMER );
				}
			}
		}

		return $key;
	}

	/**
	 * Generate a cryptographically secure API key string.
	 *
	 * @return string Secure key string matching mwp_live_[a-f0-9]{32}.
	 */
	public function generate_secure_key(): string {
		try {
			$bytes = random_bytes( 16 );
		} catch ( \Throwable ) {
			// Fallback with openssl if random_bytes fails unexpectedly.
			$bytes = openssl_random_pseudo_bytes( 16 );
		}
		return self::KEY_PREFIX . bin2hex( $bytes );
	}

	/**
	 * Validate if a given string conforms to the expected API key format.
	 *
	 * @param string $key Potential API key string.
	 * @return bool True if valid format.
	 */
	public function is_valid_key_format( string $key ): bool {
		return (bool) preg_match( '/^mwp_(live|test)_[a-f0-9]{32}$/', trim( $key ) );
	}

	/**
	 * Retrieve existing API key for a user, or generate one if missing.
	 *
	 * @param int $user_id Target user ID.
	 * @return string Valid API key string.
	 */
	public function get_or_create_key( int $user_id ): string {
		if ( $user_id <= 0 ) {
			return '';
		}

		if ( function_exists( 'get_user_meta' ) ) {
			$existing = (string) \get_user_meta( $user_id, self::META_API_KEY, true );
			if ( ! empty( $existing ) && $this->is_valid_key_format( $existing ) ) {
				return $existing;
			}
		}

		return $this->handle_user_registration( $user_id );
	}

	/**
	 * Regenerate a new API key for an existing user.
	 *
	 * @param int $user_id Target user ID.
	 * @return string Newly generated API key string.
	 */
	public function regenerate_key( int $user_id ): string {
		if ( $user_id <= 0 ) {
			return '';
		}

		$new_key = $this->generate_secure_key();

		if ( function_exists( 'update_user_meta' ) ) {
			\update_user_meta( $user_id, self::META_API_KEY, $new_key );
			\update_user_meta( $user_id, self::META_CREATED_AT, time() );
		}

		return $new_key;
	}

	/**
	 * Locate a WordPress user ID by an exact API key string.
	 *
	 * @param string $key API key to search for.
	 * @return int|null User ID if matched and active, null otherwise.
	 */
	public function find_user_by_key( string $key ): ?int {
		$clean_key = trim( $key );
		if ( ! $this->is_valid_key_format( $clean_key ) ) {
			return null;
		}

		if ( ! function_exists( 'get_users' ) ) {
			return null;
		}

		$users = \get_users(
			array(
				'meta_key'   => self::META_API_KEY,
				'meta_value' => $clean_key,
				'number'     => 1,
				'fields'     => 'ids',
			)
		);

		if ( ! empty( $users ) ) {
			$user_id = (int) reset( $users );
			return $user_id > 0 ? $user_id : null;
		}

		return null;
	}
}

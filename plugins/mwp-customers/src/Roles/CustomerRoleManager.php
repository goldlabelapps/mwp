<?php
/**
 * Modern WordPress Customer Role Manager.
 *
 * Implements custom customer roles and capability governance.
 *
 * @package ModernWordPress\Customers\Roles
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Roles;

/**
 * Class CustomerRoleManager
 */
final class CustomerRoleManager {

	/**
	 * Role slug for standard free customer.
	 */
	public const ROLE_CUSTOMER = 'mwp_customer';

	/**
	 * Role slug for paying customer.
	 */
	public const ROLE_PAYING_CUSTOMER = 'mwp_paying_customer';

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
	 * Register hooks for customer roles.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'ensure_roles_exist' ) );
	}

	/**
	 * Register customer roles on plugin activation or init check.
	 *
	 * @return void
	 */
	public function ensure_roles_exist(): void {
		if ( ! function_exists( 'add_role' ) ) {
			return;
		}

		\add_role(
			self::ROLE_CUSTOMER,
			\__( 'Customer', 'mwp-customers' ),
			array(
				'read'                => true,
				'mwp_api_access'      => true,
				'mwp_fair_usage_tier' => true,
			)
		);

		\add_role(
			self::ROLE_PAYING_CUSTOMER,
			\__( 'Paying Customer', 'mwp-customers' ),
			array(
				'read'              => true,
				'mwp_api_access'    => true,
				'mwp_priority_tier' => true,
			)
		);
	}

	/**
	 * Remove customer roles on deactivation if required.
	 *
	 * @return void
	 */
	public function remove_roles(): void {
		if ( ! function_exists( 'remove_role' ) ) {
			return;
		}

		\remove_role( self::ROLE_CUSTOMER );
		\remove_role( self::ROLE_PAYING_CUSTOMER );
	}

	/**
	 * Inspect whether a given user is a paying customer.
	 *
	 * @param int $user_id User ID to inspect.
	 * @return bool True if paying customer.
	 */
	public function is_paying_customer( int $user_id ): bool {
		$user = function_exists( 'get_userdata' ) ? \get_userdata( $user_id ) : null;
		if ( ! $user ) {
			return false;
		}
		return in_array( self::ROLE_PAYING_CUSTOMER, $user->roles, true );
	}

	/**
	 * Retrieve a human-readable customer tier label.
	 *
	 * @param int $user_id Target user ID.
	 * @return string Display tier label.
	 */
	public function get_tier_label( int $user_id ): string {
		if ( $this->is_paying_customer( $user_id ) ) {
			return \__( 'Paying Customer', 'mwp-customers' );
		}
		return \__( 'FREE', 'mwp-customers' );
	}
}

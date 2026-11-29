<?php
/**
 * Modern WordPress Customer Repository.
 *
 * Implements data access abstraction for customer dossiers, queries,
 * telemetry aggregations, and CRUD lifecycle mutations.
 *
 * @package ModernWordPress\Customers\Repositories
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Repositories;

use ModernWordPress\Customers\Models\CustomerDossier;
use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;
use WP_Error;

/**
 * Class CustomerRepository
 */
final class CustomerRepository {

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
	 * Retrieve a single CustomerDossier by user ID.
	 *
	 * @param int $user_id Target user ID.
	 * @return CustomerDossier|null Hydrated dossier or null.
	 */
	public function get_dossier( int $user_id ): ?CustomerDossier {
		return CustomerDossier::from_user_id( $user_id );
	}

	/**
	 * Query dossiers matching search, role, and pagination parameters.
	 *
	 * @param array<string, mixed> $params Query parameters.
	 * @return array<CustomerDossier> List of dossiers.
	 */
	public function find_dossiers( array $params = array() ): array {
		if ( ! function_exists( 'get_users' ) ) {
			return array();
		}

		$search       = isset( $params['search'] ) ? trim( (string) $params['search'] ) : '';
		$role_filter  = isset( $params['role'] ) ? trim( (string) $params['role'] ) : '';
		$level_filter = isset( $params['surveillance_level'] ) ? trim( (string) $params['surveillance_level'] ) : '';
		$number       = isset( $params['number'] ) ? (int) $params['number'] : 20;
		$offset       = isset( $params['offset'] ) ? (int) $params['offset'] : 0;

		$query_args = array(
			'number'  => $number,
			'offset'  => $offset,
			'orderby' => 'registered',
			'order'   => 'DESC',
			'fields'  => 'ids',
		);

		if ( ! empty( $role_filter ) ) {
			$query_args['role'] = $role_filter;
		} else {
			$query_args['role__in'] = array(
				CustomerRoleManager::ROLE_CUSTOMER,
				CustomerRoleManager::ROLE_PAYING_CUSTOMER,
			);
		}

		if ( ! empty( $search ) ) {
			$query_args['search']         = '*' . $search . '*';
			$query_args['search_columns'] = array( 'user_login', 'user_email', 'user_nicename', 'display_name' );
		}

		if ( ! empty( $level_filter ) ) {
			$query_args['meta_query'] = array(
				array(
					'key'   => CustomerDossier::META_SURVEILLANCE_LEVEL,
					'value' => $level_filter,
				),
			);
		}

		$user_ids = \get_users( $query_args );
		$dossiers = array();

		foreach ( $user_ids as $id ) {
			$dossier = CustomerDossier::from_user_id( (int) $id );
			if ( null !== $dossier ) {
				$dossiers[] = $dossier;
			}
		}

		return $dossiers;
	}

	/**
	 * Count total dossiers matching query filters.
	 *
	 * @param array<string, mixed> $params Query parameters.
	 * @return int Total matching records.
	 */
	public function count_dossiers( array $params = array() ): int {
		if ( ! function_exists( 'get_users' ) ) {
			return 0;
		}

		$search       = isset( $params['search'] ) ? trim( (string) $params['search'] ) : '';
		$role_filter  = isset( $params['role'] ) ? trim( (string) $params['role'] ) : '';
		$level_filter = isset( $params['surveillance_level'] ) ? trim( (string) $params['surveillance_level'] ) : '';

		$query_args = array(
			'fields'      => 'ids',
			'count_total' => true,
		);

		if ( ! empty( $role_filter ) ) {
			$query_args['role'] = $role_filter;
		} else {
			$query_args['role__in'] = array(
				CustomerRoleManager::ROLE_CUSTOMER,
				CustomerRoleManager::ROLE_PAYING_CUSTOMER,
			);
		}

		if ( ! empty( $search ) ) {
			$query_args['search']         = '*' . $search . '*';
			$query_args['search_columns'] = array( 'user_login', 'user_email', 'user_nicename', 'display_name' );
		}

		if ( ! empty( $level_filter ) ) {
			$query_args['meta_query'] = array(
				array(
					'key'   => CustomerDossier::META_SURVEILLANCE_LEVEL,
					'value' => $level_filter,
				),
			);
		}

		$user_ids = \get_users( $query_args );
		return count( $user_ids );
	}

	/**
	 * Compute aggregate customer telemetry metrics for executive monitoring.
	 *
	 * @return array<string, int> Telemetry metrics.
	 */
	public function get_telemetry_metrics(): array {
		if ( ! function_exists( 'get_users' ) ) {
			return array(
				'total_customers'   => 0,
				'paying_customers'  => 0,
				'active_keys'       => 0,
				'total_validations' => 0,
			);
		}

		$all_customer_ids = \get_users(
			array(
				'role__in' => array(
					CustomerRoleManager::ROLE_CUSTOMER,
					CustomerRoleManager::ROLE_PAYING_CUSTOMER,
				),
				'fields'   => 'ids',
			)
		);

		$total_customers   = count( $all_customer_ids );
		$paying_customers  = 0;
		$active_keys       = 0;
		$total_validations = 0;

		$role_manager = CustomerRoleManager::get_instance();
		foreach ( $all_customer_ids as $uid ) {
				$uid = (int) $uid;
			if ( $role_manager->is_paying_customer( $uid ) ) {
				++$paying_customers;
			}

				$key_status = function_exists( 'get_user_meta' )
					? (string) \get_user_meta( $uid, CustomerDossier::META_KEY_STATUS, true )
					: '';
			if ( empty( $key_status ) || CustomerDossier::STATUS_ACTIVE === $key_status ) {
				++$active_keys;
			}

				$hits               = function_exists( 'get_user_meta' )
					? (int) \get_user_meta( $uid, CustomerDossier::META_VALIDATION_COUNT, true )
					: 0;
				$total_validations += $hits;
		}

		return array(
			'total_customers'   => $total_customers,
			'paying_customers'  => $paying_customers,
			'active_keys'       => $active_keys,
			'total_validations' => $total_validations,
		);
	}

	/**
	 * Enrol a new customer dossier into the vault.
	 *
	 * @param array<string, mixed> $data Input payload.
	 * @return int|WP_Error User ID on success or WP_Error on failure.
	 */
	public function create_customer( array $data ): int|WP_Error {
		$username = isset( $data['username'] ) ? sanitize_user( (string) $data['username'], true ) : '';
		$email    = isset( $data['email'] ) ? sanitize_email( (string) $data['email'] ) : '';
		$role     = isset( $data['role'] ) && CustomerRoleManager::ROLE_PAYING_CUSTOMER === $data['role']
			? CustomerRoleManager::ROLE_PAYING_CUSTOMER
			: CustomerRoleManager::ROLE_CUSTOMER;

		if ( empty( $username ) ) {
			return new WP_Error( 'missing_username', \__( 'A valid username is mandatory to open a dossier.', 'mwp-customers' ) );
		}

		if ( empty( $email ) || ! is_email( $email ) ) {
			return new WP_Error( 'invalid_email', \__( 'A valid email address is required.', 'mwp-customers' ) );
		}

		if ( function_exists( 'username_exists' ) && \username_exists( $username ) ) {
			return new WP_Error( 'username_taken', \__( 'A dossier already exists for this username.', 'mwp-customers' ) );
		}

		if ( function_exists( 'email_exists' ) && \email_exists( $email ) ) {
			return new WP_Error( 'email_taken', \__( 'A dossier already exists for this email address.', 'mwp-customers' ) );
		}

		$random_password = function_exists( 'wp_generate_password' )
			? \wp_generate_password( 24, true, true )
			: bin2hex( random_bytes( 12 ) );

		$user_args = array(
			'user_login'   => $username,
			'user_email'   => $email,
			'user_pass'    => $random_password,
			'display_name' => isset( $data['display_name'] ) ? sanitize_text_field( (string) $data['display_name'] ) : $username,
			'first_name'   => isset( $data['first_name'] ) ? sanitize_text_field( (string) $data['first_name'] ) : '',
			'last_name'    => isset( $data['last_name'] ) ? sanitize_text_field( (string) $data['last_name'] ) : '',
			'role'         => $role,
		);

		$user_id = function_exists( 'wp_insert_user' )
			? \wp_insert_user( $user_args )
			: 0;

		if ( is_wp_error( $user_id ) || $user_id <= 0 ) {
			return is_wp_error( $user_id )
				? $user_id
				: new WP_Error( 'insert_failed', \__( 'Could not persist customer dossier.', 'mwp-customers' ) );
		}

		// Initialise cryptographic key and metadata.
		$api_service = ApiKeyService::get_instance();
		$api_key     = $api_service->generate_secure_key();

		if ( function_exists( 'update_user_meta' ) ) {
			\update_user_meta( $user_id, ApiKeyService::META_API_KEY, $api_key );
			\update_user_meta( $user_id, ApiKeyService::META_CREATED_AT, time() );
			\update_user_meta( $user_id, ApiKeyService::META_FAIR_USAGE_ACCEPTED, 1 );
			\update_user_meta( $user_id, CustomerDossier::META_KEY_STATUS, CustomerDossier::STATUS_ACTIVE );

			$notes = isset( $data['dossier_notes'] ) ? sanitize_textarea_field( (string) $data['dossier_notes'] ) : '';
			\update_user_meta( $user_id, CustomerDossier::META_DOSSIER_NOTES, $notes );

			$surveillance = isset( $data['surveillance_level'] ) ? sanitize_key( (string) $data['surveillance_level'] ) : CustomerDossier::LEVEL_STANDARD;
			\update_user_meta( $user_id, CustomerDossier::META_SURVEILLANCE_LEVEL, $surveillance );
		}

		return $user_id;
	}

	/**
	 * Update an existing customer dossier record.
	 *
	 * @param int                  $user_id Target user ID.
	 * @param array<string, mixed> $data Updated fields.
	 * @return bool True on success.
	 */
	public function update_dossier( int $user_id, array $data ): bool {
		if ( $user_id <= 0 ) {
			return false;
		}

		if ( function_exists( 'wp_update_user' ) ) {
			$update_args = array( 'ID' => $user_id );

			if ( isset( $data['email'] ) && is_email( (string) $data['email'] ) ) {
				$update_args['user_email'] = sanitize_email( (string) $data['email'] );
			}

			if ( isset( $data['display_name'] ) ) {
				$update_args['display_name'] = sanitize_text_field( (string) $data['display_name'] );
			}

			if ( isset( $data['role'] ) ) {
				$role = (string) $data['role'];
				if ( in_array( $role, array( CustomerRoleManager::ROLE_CUSTOMER, CustomerRoleManager::ROLE_PAYING_CUSTOMER ), true ) ) {
					$update_args['role'] = $role;
				}
			}

			if ( count( $update_args ) > 1 ) {
				$result = \wp_update_user( $update_args );
				if ( is_wp_error( $result ) ) {
					return false;
				}
			}
		}

		if ( function_exists( 'update_user_meta' ) ) {
			if ( isset( $data['dossier_notes'] ) ) {
				\update_user_meta( $user_id, CustomerDossier::META_DOSSIER_NOTES, sanitize_textarea_field( (string) $data['dossier_notes'] ) );
			}

			if ( isset( $data['surveillance_level'] ) ) {
				$level = sanitize_key( (string) $data['surveillance_level'] );
				if ( in_array( $level, array( CustomerDossier::LEVEL_STANDARD, CustomerDossier::LEVEL_FLAGGED, CustomerDossier::LEVEL_HIGH_VALUE ), true ) ) {
					\update_user_meta( $user_id, CustomerDossier::META_SURVEILLANCE_LEVEL, $level );
				}
			}

			if ( isset( $data['key_status'] ) ) {
				$status = sanitize_key( (string) $data['key_status'] );
				if ( in_array( $status, array( CustomerDossier::STATUS_ACTIVE, CustomerDossier::STATUS_SUSPENDED, CustomerDossier::STATUS_REVOKED ), true ) ) {
					\update_user_meta( $user_id, CustomerDossier::META_KEY_STATUS, $status );
				}
			}
		}

		return true;
	}

	/**
	 * Regenerate the customer's cryptographic API key.
	 *
	 * @param int $user_id Target user ID.
	 * @return string Newly generated key.
	 */
	public function regenerate_customer_key( int $user_id ): string {
		$new_key = ApiKeyService::get_instance()->regenerate_key( $user_id );
		if ( function_exists( 'update_user_meta' ) ) {
			\update_user_meta( $user_id, CustomerDossier::META_KEY_STATUS, CustomerDossier::STATUS_ACTIVE );
		}
		return $new_key;
	}

	/**
	 * Permanently expunge a customer dossier from the system.
	 *
	 * @param int $user_id User ID to purge.
	 * @param int $reassign User ID to reassign any authored content to.
	 * @return bool True if deleted successfully.
	 */
	public function delete_customer( int $user_id, int $reassign = 0 ): bool {
		if ( $user_id <= 0 ) {
			return false;
		}

		if ( function_exists( 'wp_delete_user' ) ) {
			return (bool) \wp_delete_user( $user_id, $reassign > 0 ? $reassign : null );
		}

		return false;
	}
}

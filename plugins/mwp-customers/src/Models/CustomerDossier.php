<?php
/**
 * Modern WordPress Customer Dossier Model.
 *
 * Immutable typed value object representing an individual customer dossier record,
 * identity attributes, cryptographic licence material, API telemetry, and internal notes.
 *
 * @package ModernWordPress\Customers\Models
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Models;

use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;
use WP_User;

/**
 * Class CustomerDossier
 */
final class CustomerDossier {

	/**
	 * Meta key constants.
	 */
	public const META_KEY_STATUS         = 'mwp_key_status';
	public const META_LAST_VALIDATED_AT  = 'mwp_last_validated_at';
	public const META_LAST_VALIDATED_IP  = 'mwp_last_validated_ip';
	public const META_VALIDATION_COUNT   = 'mwp_validation_count';
	public const META_DOSSIER_NOTES      = 'mwp_dossier_notes';
	public const META_SURVEILLANCE_LEVEL = 'mwp_surveillance_level';

	/**
	 * Key status constants.
	 */
	public const STATUS_ACTIVE    = 'active';
	public const STATUS_SUSPENDED = 'suspended';
	public const STATUS_REVOKED   = 'revoked';

	/**
	 * Surveillance classification constants.
	 */
	public const LEVEL_STANDARD   = 'standard';
	public const LEVEL_FLAGGED    = 'flagged';
	public const LEVEL_HIGH_VALUE = 'high_value';

	/**
	 * Constructor.
	 *
	 * @param int    $id User ID.
	 * @param string $username User login slug.
	 * @param string $email Email address.
	 * @param string $display_name Public display name.
	 * @param string $registered_at ISO or MySQL registration timestamp.
	 * @param string $role Primary customer role.
	 * @param string $tier_label Human-readable customer tier label.
	 * @param string $api_key Cryptographic API key.
	 * @param int    $api_key_created_at Key generation timestamp.
	 * @param string $key_status Key lifecycle state (active, suspended, revoked).
	 * @param bool   $fair_usage_accepted Whether fair usage terms were accepted.
	 * @param int    $last_validated_at Timestamp of most recent API validation.
	 * @param string $last_validated_ip Origin IP address of last API request.
	 * @param int    $validation_count Aggregate lifetime validation count.
	 * @param string $dossier_notes Confidential administrative notes.
	 * @param string $surveillance_level Intelligence classification tier.
	 */
	public function __construct(
		public readonly int $id,
		public readonly string $username,
		public readonly string $email,
		public readonly string $display_name,
		public readonly string $registered_at,
		public readonly string $role,
		public readonly string $tier_label,
		public readonly string $api_key,
		public readonly int $api_key_created_at,
		public readonly string $key_status,
		public readonly bool $fair_usage_accepted,
		public readonly int $last_validated_at,
		public readonly string $last_validated_ip,
		public readonly int $validation_count,
		public readonly string $dossier_notes,
		public readonly string $surveillance_level
	) {
	}

	/**
	 * Hydrate a CustomerDossier value object from a WordPress User ID.
	 *
	 * @param int $user_id Target user ID.
	 * @return self|null Hydrated dossier or null if user does not exist.
	 */
	public static function from_user_id( int $user_id ): ?self {
		if ( $user_id <= 0 ) {
			return null;
		}

		$user = function_exists( 'get_userdata' ) ? \get_userdata( $user_id ) : null;
		if ( ! $user ) {
			return null;
		}

		$roles_manager = CustomerRoleManager::get_instance();
		$api_service   = ApiKeyService::get_instance();

		$roles = $user->roles;
		$role  = CustomerRoleManager::ROLE_CUSTOMER;
		if ( in_array( CustomerRoleManager::ROLE_PAYING_CUSTOMER, $roles, true ) ) {
			$role = CustomerRoleManager::ROLE_PAYING_CUSTOMER;
		} elseif ( in_array( 'administrator', $roles, true ) ) {
			$role = 'administrator';
		} elseif ( ! empty( $roles ) ) {
			$role = (string) reset( $roles );
		}

		$tier_label = $roles_manager->get_tier_label( $user_id );
		$api_key    = function_exists( 'get_user_meta' )
			? (string) \get_user_meta( $user_id, ApiKeyService::META_API_KEY, true )
			: '';

		if ( empty( $api_key ) ) {
			$api_key = $api_service->get_or_create_key( $user_id );
		}

		$api_key_created_at = function_exists( 'get_user_meta' )
			? (int) \get_user_meta( $user_id, ApiKeyService::META_CREATED_AT, true )
			: 0;

		$key_status = function_exists( 'get_user_meta' )
			? (string) \get_user_meta( $user_id, self::META_KEY_STATUS, true )
			: '';
		if ( empty( $key_status ) ) {
			$key_status = self::STATUS_ACTIVE;
		}

		$fair_usage = function_exists( 'get_user_meta' )
			? (bool) \get_user_meta( $user_id, ApiKeyService::META_FAIR_USAGE_ACCEPTED, true )
			: false;

		$last_validated_at = function_exists( 'get_user_meta' )
			? (int) \get_user_meta( $user_id, self::META_LAST_VALIDATED_AT, true )
			: 0;

		$last_validated_ip = function_exists( 'get_user_meta' )
			? (string) \get_user_meta( $user_id, self::META_LAST_VALIDATED_IP, true )
			: '';

		$validation_count = function_exists( 'get_user_meta' )
			? (int) \get_user_meta( $user_id, self::META_VALIDATION_COUNT, true )
			: 0;

		$dossier_notes = function_exists( 'get_user_meta' )
			? (string) \get_user_meta( $user_id, self::META_DOSSIER_NOTES, true )
			: '';

		$surveillance_level = function_exists( 'get_user_meta' )
			? (string) \get_user_meta( $user_id, self::META_SURVEILLANCE_LEVEL, true )
			: '';
		if ( empty( $surveillance_level ) ) {
			$surveillance_level = self::LEVEL_STANDARD;
		}

		return new self(
			id: $user_id,
			username: (string) ( $user->user_login ?? '' ),
			email: (string) ( $user->user_email ?? '' ),
			display_name: (string) ( $user->display_name ?? '' ),
			registered_at: (string) ( $user->user_registered ?? '' ),
			role: $role,
			tier_label: $tier_label,
			api_key: $api_key,
			api_key_created_at: $api_key_created_at,
			key_status: $key_status,
			fair_usage_accepted: $fair_usage,
			last_validated_at: $last_validated_at,
			last_validated_ip: $last_validated_ip,
			validation_count: $validation_count,
			dossier_notes: $dossier_notes,
			surveillance_level: $surveillance_level
		);
	}

	/**
	 * Inspect whether the customer is a commercial paying subscriber.
	 *
	 * @return bool True if paying customer.
	 */
	public function is_paying(): bool {
		return CustomerRoleManager::ROLE_PAYING_CUSTOMER === $this->role;
	}

	/**
	 * Inspect whether the customer API key is in good standing.
	 *
	 * @return bool True if active.
	 */
	public function is_key_active(): bool {
		return self::STATUS_ACTIVE === $this->key_status;
	}

	/**
	 * Retrieve a human-readable surveillance classification label.
	 *
	 * @return string Classification label.
	 */
	public function get_surveillance_label(): string {
		return match ( $this->surveillance_level ) {
			self::LEVEL_FLAGGED    => 'Flagged Citizen',
			self::LEVEL_HIGH_VALUE => 'High Value Asset',
			default                => 'Standard Subject',
		};
	}

	/**
	 * Retrieve hex colour badge for surveillance status.
	 *
	 * @return string Hex colour string.
	 */
	public function get_surveillance_badge_colour(): string {
		return match ( $this->surveillance_level ) {
			self::LEVEL_FLAGGED    => '#dc2626', // Red.
			self::LEVEL_HIGH_VALUE => '#7c3aed', // Purple.
			default                => '#475569', // Slate.
		};
	}

	/**
	 * Retrieve hex colour badge for key status.
	 *
	 * @return string Hex colour string.
	 */
	public function get_key_status_badge_colour(): string {
		return match ( $this->key_status ) {
			self::STATUS_SUSPENDED => '#d97706', // Amber.
			self::STATUS_REVOKED   => '#dc2626', // Red.
			default                => '#059669', // Green.
		};
	}

	/**
	 * Convert dossier to associative array.
	 *
	 * @return array<string, mixed> Array representation.
	 */
	public function to_array(): array {
		return array(
			'id'                  => $this->id,
			'username'            => $this->username,
			'email'               => $this->email,
			'display_name'        => $this->display_name,
			'registered_at'       => $this->registered_at,
			'role'                => $this->role,
			'tier_label'          => $this->tier_label,
			'api_key'             => $this->api_key,
			'api_key_created_at'  => $this->api_key_created_at,
			'key_status'          => $this->key_status,
			'fair_usage_accepted' => $this->fair_usage_accepted,
			'last_validated_at'   => $this->last_validated_at,
			'last_validated_ip'   => $this->last_validated_ip,
			'validation_count'    => $this->validation_count,
			'dossier_notes'       => $this->dossier_notes,
			'surveillance_level'  => $this->surveillance_level,
		);
	}
}

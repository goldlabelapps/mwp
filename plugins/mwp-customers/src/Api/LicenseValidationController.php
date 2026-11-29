<?php
/**
 * Modern WordPress Customer Licence Validation REST Controller.
 *
 * Implements public REST API endpoint for remote licence verification.
 *
 * @package ModernWordPress\Customers\Api
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Api;

use ModernWordPress\Customers\Models\CustomerDossier;
use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Class LicenseValidationController
 */
final class LicenseValidationController {

	/**
	 * REST route namespace.
	 */
	public const REST_NAMESPACE = 'mwp/v1';

	/**
	 * REST route resource path.
	 */
	public const REST_ROUTE = '/validate-key';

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
	 * Register REST routes.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'rest_api_init', array( $this, 'register_routes' ) );
	}

	/**
	 * Register the /wp-json/mwp/v1/validate-key route.
	 *
	 * @return void
	 */
	public function register_routes(): void {
		if ( ! function_exists( 'register_rest_route' ) ) {
			return;
		}

		\register_rest_route(
			self::REST_NAMESPACE,
			self::REST_ROUTE,
			array(
				'methods'             => 'POST',
				'callback'            => array( $this, 'handle_validation_request' ),
				'permission_callback' => '__return_true', // Public verification endpoint.
				'args'                => array(
					'api_key' => array(
						'required'          => true,
						'type'              => 'string',
						'sanitize_callback' => 'sanitize_text_field',
					),
				),
			)
		);
	}

	/**
	 * Handle inbound licence validation request from client plugins.
	 *
	 * @param WP_REST_Request|mixed $request REST request object.
	 * @return WP_REST_Response Validated response payload.
	 */
	public function handle_validation_request( mixed $request ): mixed {
		$raw_key = '';
		if ( is_object( $request ) && method_exists( $request, 'get_param' ) ) {
			$raw_key = (string) $request->get_param( 'api_key' );
		} elseif ( is_array( $request ) && isset( $request['api_key'] ) ) {
			$raw_key = (string) $request['api_key'];
		}

		$api_key = trim( $raw_key );

		if ( empty( $api_key ) || ! ApiKeyService::get_instance()->is_valid_key_format( $api_key ) ) {
			return new WP_REST_Response(
				array(
					'valid'      => false,
					'status'     => 'invalid_format',
					'tier'       => 'unknown',
					'tier_label' => \__( 'Unknown', 'mwp-customers' ),
					'fair_usage' => false,
					'message'    => \__( 'Invalid API key format. Expected mwp_live_[hex32].', 'mwp-customers' ),
				),
				400
			);
		}

		$user_id = ApiKeyService::get_instance()->find_user_by_key( $api_key );

		if ( null === $user_id ) {
			return new WP_REST_Response(
				array(
					'valid'      => false,
					'status'     => 'not_found',
					'tier'       => 'unknown',
					'tier_label' => \__( 'Unknown', 'mwp-customers' ),
					'fair_usage' => false,
					'message'    => \__( 'API key not recognised or inactive. Please verify in your modern-wordpress.pro account.', 'mwp-customers' ),
				),
				200
			);
		}

		$key_status = function_exists( 'get_user_meta' )
			? (string) \get_user_meta( $user_id, CustomerDossier::META_KEY_STATUS, true )
			: CustomerDossier::STATUS_ACTIVE;

		if ( ! empty( $key_status ) && CustomerDossier::STATUS_ACTIVE !== $key_status ) {
			return new WP_REST_Response(
				array(
					'valid'      => false,
					'status'     => $key_status,
					'tier'       => 'unknown',
					'tier_label' => \__( 'Unknown', 'mwp-customers' ),
					'fair_usage' => false,
					'message'    => \sprintf(
						/* translators: %s: status string */
						\__( 'This API key has been %s by administrative authority.', 'mwp-customers' ),
						$key_status
					),
				),
				200
			);
		}

		// Record validation telemetry onto the subject's dossier.
		if ( function_exists( 'update_user_meta' ) ) {
			\update_user_meta( $user_id, CustomerDossier::META_LAST_VALIDATED_AT, time() );

			$current_count = function_exists( 'get_user_meta' )
				? (int) \get_user_meta( $user_id, CustomerDossier::META_VALIDATION_COUNT, true )
				: 0;
			\update_user_meta( $user_id, CustomerDossier::META_VALIDATION_COUNT, $current_count + 1 );

			$client_ip = '';
			if ( ! empty( $_SERVER['HTTP_X_FORWARDED_FOR'] ) ) {
				// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
				$raw_forwarded = sanitize_text_field( \wp_unslash( (string) $_SERVER['HTTP_X_FORWARDED_FOR'] ) );
				$ips           = explode( ',', $raw_forwarded );
				$client_ip     = trim( (string) reset( $ips ) );
			} elseif ( ! empty( $_SERVER['REMOTE_ADDR'] ) ) {
				$client_ip = sanitize_text_field( \wp_unslash( (string) $_SERVER['REMOTE_ADDR'] ) );
			}
			if ( ! empty( $client_ip ) ) {
				\update_user_meta( $user_id, CustomerDossier::META_LAST_VALIDATED_IP, $client_ip );
			}
		}

		$roles_manager = CustomerRoleManager::get_instance();
		$is_paying     = $roles_manager->is_paying_customer( $user_id );
		$tier_slug     = $is_paying ? 'paying_customer' : 'customer';
		$tier_label    = $roles_manager->get_tier_label( $user_id );

		return new WP_REST_Response(
			array(
				'valid'      => true,
				'status'     => 'active',
				'tier'       => $tier_slug,
				'tier_label' => $tier_label,
				'fair_usage' => true,
				'message'    => \__( 'Key is valid and active under Modern WordPress API fair usage terms.', 'mwp-customers' ),
			),
			200
		);
	}
}

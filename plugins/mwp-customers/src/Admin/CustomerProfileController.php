<?php
/**
 * Modern WordPress Customer Profile Controller.
 *
 * Implements user profile presentation of the API key, customer tier badges,
 * one-click copy accessibility, and key regeneration.
 *
 * @package ModernWordPress\Customers\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Admin;

use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;
use WP_User;

/**
 * Class CustomerProfileController
 */
final class CustomerProfileController {

	/**
	 * Nonce action for regenerating an API key.
	 */
	public const REGENERATE_NONCE_ACTION = 'mwp_regenerate_api_key_action';

	/**
	 * Nonce field name.
	 */
	public const REGENERATE_NONCE_FIELD = 'mwp_regenerate_nonce';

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
	 * Register profile presentation hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'show_user_profile', array( $this, 'render_customer_section' ) );
		\add_action( 'edit_user_profile', array( $this, 'render_customer_section' ) );
		\add_action( 'personal_options_update', array( $this, 'handle_profile_updates' ) );
		\add_action( 'edit_user_profile_update', array( $this, 'handle_profile_updates' ) );
	}

	/**
	 * Render the Modern WordPress Customer API Key section on user profiles.
	 *
	 * @param WP_User|mixed $user Current user object being edited.
	 * @return void
	 */
	public function render_customer_section( mixed $user ): void {
		if ( ! is_object( $user ) || ! isset( $user->ID ) ) {
			return;
		}

		$user_id       = (int) $user->ID;
		$api_service   = ApiKeyService::get_instance();
		$roles_manager = CustomerRoleManager::get_instance();

		$api_key    = $api_service->get_or_create_key( $user_id );
		$tier_label = $roles_manager->get_tier_label( $user_id );
		$is_paying  = $roles_manager->is_paying_customer( $user_id );
		$badge_bg   = $is_paying ? '#10b981' : '#2563eb';
		?>
		<h2><?php \esc_html_e( 'Modern WordPress Customer & API Licence', 'mwp-customers' ); ?></h2>
		<table class="form-table" role="presentation">
			<tr>
				<th scope="row">
					<label for="mwp_customer_tier"><?php \esc_html_e( 'Customer Status', 'mwp-customers' ); ?></label>
				</th>
				<td>
					<span
						id="mwp_customer_tier"
						style="display: inline-block; padding: 4px 12px; border-radius: 9999px; background: <?php echo \esc_attr( $badge_bg ); ?>; color: #ffffff; font-weight: 600; font-size: 13px;"
					>
						<?php echo \esc_html( $tier_label ); ?>
					</span>
					<p class="description">
						<?php
						if ( $is_paying ) {
							\esc_html_e( 'Thank you for being a Paying Customer. You enjoy elevated priority rate limits.', 'mwp-customers' );
						} else {
							\esc_html_e( 'Free Customer tier. No credit card required. Usage is governed by our API Fair Usage Policy.', 'mwp-customers' );
						}
						?>
					</p>
				</td>
			</tr>
			<tr>
				<th scope="row">
					<label for="mwp_user_api_key"><?php \esc_html_e( 'Your API Key', 'mwp-customers' ); ?></label>
				</th>
				<td>
					<div style="display: flex; gap: 8px; align-items: center; max-width: 580px;">
						<input
							type="text"
							id="mwp_user_api_key"
							value="<?php echo \esc_attr( $api_key ); ?>"
							readonly
							class="regular-text code"
							style="min-height: 40px; font-family: monospace; font-size: 14px; width: 100%;"
						/>
						<button
							type="button"
							class="button button-secondary"
							id="mwp-copy-key-btn"
							onclick="navigator.clipboard.writeText(document.getElementById('mwp_user_api_key').value).then(function(){alert('API key copied to clipboard.');});"
							style="min-height: 40px;"
						>
							<?php \esc_html_e( 'Copy', 'mwp-customers' ); ?>
						</button>
					</div>
					<p class="description">
						<?php \esc_html_e( 'Copy and paste this API key into the Modern WordPress Core plugin settings on any of your sites to activate full functionality.', 'mwp-customers' ); ?>
					</p>
					<?php if ( \current_user_can( 'edit_user', $user_id ) ) : ?>
						<p style="margin-top: 10px;">
							<label>
								<input type="checkbox" name="mwp_regenerate_key" value="1" />
								<?php \esc_html_e( 'Regenerate API Key (revokes the previous key immediately)', 'mwp-customers' ); ?>
							</label>
							<?php \wp_nonce_field( self::REGENERATE_NONCE_ACTION, self::REGENERATE_NONCE_FIELD ); ?>
						</p>
					<?php endif; ?>
				</td>
			</tr>
			<tr>
				<th scope="row">
					<?php \esc_html_e( 'Fair Usage Terms', 'mwp-customers' ); ?>
				</th>
				<td>
					<p class="description">
						<?php \esc_html_e( 'By using this API key, you agree to the Modern WordPress API Fair Usage terms and conditions. The service is provided without charge for verified community accounts. Automated abusive queries or unauthorised redistribution of key material will result in key suspension.', 'mwp-customers' ); ?>
					</p>
				</td>
			</tr>
		</table>
		<?php
	}

	/**
	 * Handle key regeneration if requested via profile submission.
	 *
	 * @param int $user_id ID of user being saved.
	 * @return void
	 */
	public function handle_profile_updates( int $user_id ): void {
		if ( ! \current_user_can( 'edit_user', $user_id ) ) {
			return;
		}

		if ( empty( $_POST['mwp_regenerate_key'] ) ) {
			return;
		}

		$nonce = isset( $_POST[ self::REGENERATE_NONCE_FIELD ] )
			? \sanitize_text_field( \wp_unslash( $_POST[ self::REGENERATE_NONCE_FIELD ] ) )
			: '';
		if ( '' === $nonce || ! \wp_verify_nonce( $nonce, self::REGENERATE_NONCE_ACTION ) ) {
			return;
		}

		ApiKeyService::get_instance()->regenerate_key( $user_id );
	}
}

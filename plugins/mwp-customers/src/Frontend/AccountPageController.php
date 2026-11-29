<?php
/**
 * Modern WordPress Customer Account Page Controller.
 *
 * Implements the front-end customer account dashboard, access authentication guard,
 * API key display, one-click copy accessibility, and secure key regeneration.
 *
 * @package ModernWordPress\Customers\Frontend
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Frontend;

use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;
use WP_User;

/**
 * Class AccountPageController
 */
final class AccountPageController {

	/**
	 * Nonce action for regenerating an API key on the account page.
	 */
	public const REGENERATE_NONCE_ACTION = 'mwp_regenerate_account_key';

	/**
	 * Nonce field name for key regeneration.
	 */
	public const REGENERATE_NONCE_FIELD = 'mwp_account_nonce';

	/**
	 * Slug for the customer account page.
	 */
	public const ACCOUNT_PAGE_SLUG = 'account';

	/**
	 * Shortcode tag for the customer account dashboard.
	 */
	public const SHORTCODE_TAG = 'mwp_customer_account';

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
	 * Register hooks for customer account routing, authentication guard, and shortcode.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'ensure_account_page_exists' ) );
		\add_action( 'template_redirect', array( $this, 'handle_account_access_and_actions' ) );
		\add_shortcode( self::SHORTCODE_TAG, array( $this, 'render_account_dashboard' ) );
	}

	/**
	 * Automatically provision the published Account page if it does not already exist.
	 *
	 * @return void
	 */
	public function ensure_account_page_exists(): void {
		if ( ! function_exists( 'get_page_by_path' ) || ! function_exists( 'wp_insert_post' ) ) {
			return;
		}

		$existing_page = \get_page_by_path( self::ACCOUNT_PAGE_SLUG );
		if ( null !== $existing_page ) {
			return;
		}

		\wp_insert_post(
			array(
				'post_title'     => \__( 'Account', 'mwp-customers' ),
				'post_name'      => self::ACCOUNT_PAGE_SLUG,
				'post_content'   => '<!-- wp:shortcode -->[' . self::SHORTCODE_TAG . ']<!-- /wp:shortcode -->',
				'post_status'    => 'publish',
				'post_type'      => 'page',
				'comment_status' => 'closed',
				'ping_status'    => 'closed',
			)
		);
	}

	/**
	 * Intercept access to the account page to enforce login and handle POST actions.
	 *
	 * @return void
	 */
	public function handle_account_access_and_actions(): void {
		if ( ! function_exists( 'is_page' ) || ! \is_page( self::ACCOUNT_PAGE_SLUG ) ) {
			return;
		}

		// Enforce login: redirect unauthenticated visitors to login with return URL.
		if ( ! function_exists( 'is_user_logged_in' ) || ! \is_user_logged_in() ) {
			$account_url = function_exists( 'home_url' ) ? \home_url( '/' . self::ACCOUNT_PAGE_SLUG . '/' ) : '/' . self::ACCOUNT_PAGE_SLUG . '/';
			$login_url   = function_exists( 'wp_login_url' ) ? \wp_login_url( $account_url ) : '/wp-login.php?redirect_to=' . rawurlencode( $account_url );
			\wp_safe_redirect( $login_url );
			exit;
		}

		// Process key regeneration POST action if submitted.
		$request_action = isset( $_POST['mwp_action'] )
			? \sanitize_key( \wp_unslash( $_POST['mwp_action'] ) )
			: '';
		$nonce           = isset( $_POST[ self::REGENERATE_NONCE_FIELD ] )
			? \sanitize_text_field( \wp_unslash( $_POST[ self::REGENERATE_NONCE_FIELD ] ) )
			: '';
		if (
			isset( $_SERVER['REQUEST_METHOD'] )
			&& 'POST' === $_SERVER['REQUEST_METHOD']
			&& 'regenerate_key' === $request_action
			&& '' !== $nonce
			&& \wp_verify_nonce( $nonce, self::REGENERATE_NONCE_ACTION )
		) {
			$this->process_key_regeneration();
		}
	}

	/**
	 * Process CSRF-protected API key regeneration and redirect cleanly.
	 *
	 * @return void
	 */
	private function process_key_regeneration(): void {
		if ( ! function_exists( 'get_current_user_id' ) || ! function_exists( 'wp_verify_nonce' ) ) {
			return;
		}

		$user_id = \get_current_user_id();
		if ( $user_id <= 0 ) {
			return;
		}

		$nonce = isset( $_POST[ self::REGENERATE_NONCE_FIELD ] )
			? \sanitize_text_field( \wp_unslash( $_POST[ self::REGENERATE_NONCE_FIELD ] ) )
			: '';
		if ( '' === $nonce || ! \wp_verify_nonce( $nonce, self::REGENERATE_NONCE_ACTION ) ) {
			\wp_die( \esc_html__( 'Security check failed. Please refresh and try again.', 'mwp-customers' ), \esc_html__( 'Forbidden', 'mwp-customers' ), array( 'response' => 403 ) );
		}

		ApiKeyService::get_instance()->regenerate_key( $user_id );

		$redirect_url = function_exists( 'home_url' )
			? \add_query_arg( 'regenerated', '1', \home_url( '/' . self::ACCOUNT_PAGE_SLUG . '/' ) )
			: '/' . self::ACCOUNT_PAGE_SLUG . '/?regenerated=1';

		\wp_safe_redirect( $redirect_url );
		exit;
	}

	/**
	 * Render the modern front-end customer account dashboard.
	 *
	 * @return string Rendered HTML markup.
	 */
	public function render_account_dashboard(): string {
		if ( ! function_exists( 'is_user_logged_in' ) || ! \is_user_logged_in() ) {
			return '';
		}

		$user = function_exists( 'wp_get_current_user' ) ? \wp_get_current_user() : null;
		if ( ! ( $user instanceof WP_User ) || $user->ID <= 0 ) {
			return '';
		}

		$user_id       = (int) $user->ID;
		$api_service   = ApiKeyService::get_instance();
		$roles_manager = CustomerRoleManager::get_instance();

		$api_key        = $api_service->get_or_create_key( $user_id );
		$tier_label     = $roles_manager->get_tier_label( $user_id );
		$is_paying      = $roles_manager->is_paying_customer( $user_id );
		$registered_fmt = function_exists( 'date_i18n' ) && function_exists( 'get_option' )
			? \date_i18n( (string) \get_option( 'date_format' ), strtotime( (string) $user->user_registered ) )
			: gmdate( 'j F Y', strtotime( (string) $user->user_registered ) );

		$logout_url     = function_exists( 'wp_logout_url' ) ? \wp_logout_url( \home_url( '/' ) ) : '/wp-login.php?action=logout';
		$reset_pwd_url  = function_exists( 'wp_lostpassword_url' ) ? \wp_lostpassword_url( \home_url( '/' . self::ACCOUNT_PAGE_SLUG . '/' ) ) : '/wp-login.php?action=lostpassword';
		$badge_bg       = $is_paying ? '#10b981' : '#2563eb';
		$is_regenerated = isset( $_GET['regenerated'] ) && '1' === $_GET['regenerated'];

		ob_start();
		?>
		<div class="mwp-account-dashboard" id="customer-account">
			<?php if ( $is_regenerated ) : ?>
				<div class="mwp-account-alert mwp-account-alert--success" role="alert">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
						<polyline points="22 4 12 14.01 9 11.01"></polyline>
					</svg>
					<span><?php \esc_html_e( 'Your API key has been regenerated successfully. Previous keys are immediately revoked.', 'mwp-customers' ); ?></span>
				</div>
			<?php endif; ?>

			<div class="mwp-account-grid">
				<!-- API Key Management Card -->
				<section class="mwp-account-card mwp-account-card--full" aria-labelledby="heading-api-licence">
					<header class="mwp-account-card__header">
						<h2 id="heading-api-licence" class="mwp-account-card__title">
							<?php \esc_html_e( 'API Key', 'mwp-customers' ); ?>
						</h2>
					</header>

					<p class="mwp-account-card__description">
						<?php \esc_html_e( 'Use this secret API key to authenticate with Modern WordPress APIs, the CLI client, and the Modern WordPress Core plugin.', 'mwp-customers' ); ?>
					</p>

					<div class="mwp-account-key-container">
						<label for="mwp-live-api-key" class="screen-reader-text">
							<?php \esc_html_e( 'Modern WordPress Live API Key', 'mwp-customers' ); ?>
						</label>
						<input
							type="text"
							id="mwp-live-api-key"
							class="mwp-account-key-input"
							readonly
							value="<?php echo \esc_attr( $api_key ); ?>"
							spellcheck="false"
						/>
						<button
							type="button"
							class="mwp-account-button mwp-account-button--copy"
							id="mwp-copy-key-btn"
							aria-label="<?php \esc_attr_e( 'Copy API key to clipboard', 'mwp-customers' ); ?>"
						>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
								<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
								<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
							</svg>
							<span id="mwp-copy-label"><?php \esc_html_e( 'Copy Key', 'mwp-customers' ); ?></span>
						</button>
					</div>

					<form method="post" action="<?php echo \esc_url( \home_url( '/' . self::ACCOUNT_PAGE_SLUG . '/' ) ); ?>" class="mwp-account-key-form">
						<input type="hidden" name="mwp_action" value="regenerate_key" />
						<?php \wp_nonce_field( self::REGENERATE_NONCE_ACTION, self::REGENERATE_NONCE_FIELD ); ?>
						<button
							type="submit"
							class="mwp-account-button mwp-account-button--danger"
							onclick="return confirm('<?php echo \esc_js( __( 'Are you sure you want to regenerate your API key? The existing key will stop working immediately.', 'mwp-customers' ) ); ?>');"
						>
							<?php \esc_html_e( 'Regenerate API Key', 'mwp-customers' ); ?>
						</button>
						<p class="mwp-account-form-note">
							<?php \esc_html_e( 'Regenerating immediately revokes the current key. All client requests using the previous key will be rejected.', 'mwp-customers' ); ?>
						</p>
					</form>
				</section>

				<!-- Profile Overview Card -->
				<section class="mwp-account-card" aria-labelledby="heading-profile-overview">
					<header class="mwp-account-card__header">
						<h2 id="heading-profile-overview" class="mwp-account-card__title">
							<?php \esc_html_e( 'Customer Profile', 'mwp-customers' ); ?>
						</h2>
						<span class="mwp-account-badge" style="background: <?php echo \esc_attr( $badge_bg ); ?>;">
							<?php echo \esc_html( $tier_label ); ?>
						</span>
					</header>

					<div class="mwp-account-profile-summary">
						<div class="mwp-account-avatar" aria-hidden="true">
							<?php
							$display_name = '' !== (string) $user->display_name ? (string) $user->display_name : (string) $user->user_login;
							echo \esc_html( strtoupper( substr( $display_name, 0, 1 ) ) );
							?>
						</div>
						<div class="mwp-account-identity">
							<span class="mwp-account-name"><?php echo \esc_html( (string) $user->display_name ); ?></span>
							<span class="mwp-account-username">@<?php echo \esc_html( (string) $user->user_login ); ?></span>
						</div>
					</div>

					<dl class="mwp-account-details-list">
						<div class="mwp-account-detail-item">
							<dt><?php \esc_html_e( 'Email Address', 'mwp-customers' ); ?></dt>
							<dd><?php echo \esc_html( (string) $user->user_email ); ?></dd>
						</div>
						<div class="mwp-account-detail-item">
							<dt><?php \esc_html_e( 'Member Since', 'mwp-customers' ); ?></dt>
							<dd><?php echo \esc_html( $registered_fmt ); ?></dd>
						</div>
						<div class="mwp-account-detail-item">
							<dt><?php \esc_html_e( 'Account Entitlement', 'mwp-customers' ); ?></dt>
							<dd>
								<?php
								if ( $is_paying ) {
									\esc_html_e( 'Priority SLA, elevated rate limits, and dedicated support.', 'mwp-customers' );
								} else {
									\esc_html_e( 'Standard community rate limits under the API Fair Usage Policy.', 'mwp-customers' );
								}
								?>
							</dd>
						</div>
					</dl>
				</section>

				<!-- Security & Session Card -->
				<section class="mwp-account-card" aria-labelledby="heading-security-session">
					<header class="mwp-account-card__header">
						<h2 id="heading-security-session" class="mwp-account-card__title">
							<?php \esc_html_e( 'Security & Session Management', 'mwp-customers' ); ?>
						</h2>
					</header>

					<div class="mwp-account-actions-flex">
						<div class="mwp-account-action-info">
							<h3><?php \esc_html_e( 'Credentials & Access', 'mwp-customers' ); ?></h3>
							<p><?php \esc_html_e( 'Manage your password and active session status.', 'mwp-customers' ); ?></p>
						</div>
						<div class="mwp-account-action-buttons">
							<a href="<?php echo \esc_url( $reset_pwd_url ); ?>" class="mwp-account-button mwp-account-button--outline">
								<?php \esc_html_e( 'Reset Password', 'mwp-customers' ); ?>
							</a>
							<a href="<?php echo \esc_url( $logout_url ); ?>" class="mwp-account-button mwp-account-button--secondary">
								<?php \esc_html_e( 'Sign Out', 'mwp-customers' ); ?>
							</a>
						</div>
					</div>
				</section>
			</div>

			<script>
			(function() {
				var btn = document.getElementById('mwp-copy-key-btn');
				var input = document.getElementById('mwp-live-api-key');
				var label = document.getElementById('mwp-copy-label');
				if (!btn || !input || !label) return;

				btn.addEventListener('click', function() {
					var text = input.value;
					if (navigator.clipboard && navigator.clipboard.writeText) {
						navigator.clipboard.writeText(text).then(function() {
							showCopied();
						}).catch(function() {
							fallbackCopy();
						});
					} else {
						fallbackCopy();
					}

					function fallbackCopy() {
						input.focus();
						input.select();
						try {
							document.execCommand('copy');
							showCopied();
						} catch (e) {
							// Ignored
						}
					}

					function showCopied() {
						var prev = label.textContent;
						label.textContent = '<?php echo \esc_js( __( 'Copied!', 'mwp-customers' ) ); ?>';
						btn.classList.add('is-copied');
						setTimeout(function() {
							label.textContent = prev;
							btn.classList.remove('is-copied');
						}, 2500);
					}
				});
			})();
			</script>
		</div>
		<?php
		return (string) ob_get_clean();
	}
}

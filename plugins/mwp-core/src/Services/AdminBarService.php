<?php
/**
 * Modern WordPress Client Admin Bar Governance Service.
 *
 * Governs front-end visibility of the WordPress admin toolbar for authenticated sessions.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class AdminBarService
 */
final class AdminBarService {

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
	 * Register admin bar filtering hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'configure_admin_bar' ) );
	}

	/**
	 * Apply filter to show or hide the admin toolbar on the client-side front-end.
	 *
	 * @return void
	 */
	public function configure_admin_bar(): void {
		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return;
		}

		$show_admin_bar = SettingsService::get_instance()->get_bool( 'show_client_admin_bar', false );

		if ( ! $show_admin_bar ) {
			\add_filter( 'show_admin_bar', '__return_false' );
		}
	}
}

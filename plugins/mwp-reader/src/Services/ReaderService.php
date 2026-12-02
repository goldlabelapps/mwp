<?php
/**
 * Core Reader Domain Service.
 *
 * @package ModernWordPress\Reader\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Reader\Services;

use ModernWordPress\Reader\Admin\SettingsController;
use ModernWordPress\Reader\Plugin;

/**
 * Class ReaderService
 */
final class ReaderService {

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
	 * Retrieve the singleton instance.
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
	 * Register frontend hooks for the Reader surface.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_assets' ) );
	}

	/**
	 * Enqueue Reader frontend assets when enabled.
	 *
	 * @return void
	 */
	public function enqueue_assets(): void {
		$settings = SettingsController::get_settings();
		if ( empty( $settings['enabled'] ) ) {
			return;
		}

		$base_url = \plugin_dir_url( dirname( __DIR__ ) . '/mwp-reader.php' );

		\wp_register_style(
			'mwp-reader',
			$base_url . 'assets/css/reader.css',
			array(),
			Plugin::VERSION
		);

		\wp_register_script(
			'mwp-reader',
			$base_url . 'assets/js/reader.js',
			array(),
			Plugin::VERSION,
			true
		);
	}
}

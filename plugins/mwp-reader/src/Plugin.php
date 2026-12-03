<?php
/**
 * Modern WordPress Reader Plugin Bootstrap Class.
 *
 * @package ModernWordPress\Reader
 */

declare(strict_types=1);

namespace ModernWordPress\Reader;

use ModernWordPress\Reader\Admin\SettingsController;
use ModernWordPress\Reader\Services\ReaderService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 */
	public const VERSION = '0.1.0';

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
	 * Retrieve the singleton plugin instance.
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
	 * Initialise plugin services and hooks.
	 *
	 * @return void
	 */
	public function boot(): void {
		ReaderService::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}
	}

	/**
	 * Plugin activation hook.
	 *
	 * @return void
	 */
	public static function activate(): void {
		if ( false === \get_option( SettingsController::OPTION_KEY, false ) ) {
			\add_option( SettingsController::OPTION_KEY, SettingsController::get_defaults() );
		}
		\flush_rewrite_rules();
	}

	/**
	 * Plugin deactivation hook.
	 *
	 * @return void
	 */
	public static function deactivate(): void {
		\flush_rewrite_rules();
	}
}

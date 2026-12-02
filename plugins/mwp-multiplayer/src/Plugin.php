<?php
/**
 * Modern Flash Multiplayer Plugin Bootstrap Class
 *
 * Implements singleton lifecycle orchestration for multiplayer vector stage synchronization.
 *
 * @package ModernFlash\Multiplayer
 */

declare(strict_types=1);

namespace ModernFlash\Multiplayer;

use ModernFlash\Multiplayer\Admin\SettingsController;
use ModernFlash\Multiplayer\Services\MultiplayerService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 */
	public const VERSION = '1.0.0';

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
	 * Retrieve singleton plugin instance.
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
		MultiplayerService::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::register();
		} else {
			SettingsController::register_menu_category_filter();
		}
	}

	/**
	 * Activation callback.
	 *
	 * @return void
	 */
	public static function activate(): void {
	}

	/**
	 * Deactivation callback.
	 *
	 * @return void
	 */
	public static function deactivate(): void {
	}
}

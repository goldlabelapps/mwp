<?php
/**
 * Modern WordPress Publishing Plugin Bootstrap Class.
 *
 * @package ModernWordPress\Publishing
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing;

use ModernWordPress\Publishing\Admin\SettingsController;
use ModernWordPress\Publishing\Cli\SyncCommand;
use ModernWordPress\Publishing\Services\BookBlockService;
use ModernWordPress\Publishing\Services\BookPostTypeService;
use ModernWordPress\Publishing\Services\ChapterPostTypeService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 */
	public const VERSION = '0.7.1';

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
		BookPostTypeService::get_instance()->register();
		ChapterPostTypeService::get_instance()->register();
		BookBlockService::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}

		if ( defined( 'WP_CLI' ) && \WP_CLI ) {
			SyncCommand::register();
		}
	}

	/**
	 * Plugin activation hook.
	 *
	 * @return void
	 */
	public static function activate(): void {
		BookPostTypeService::get_instance()->register_post_type();
		ChapterPostTypeService::get_instance()->register_post_type();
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

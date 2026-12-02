<?php
/**
 * Modern WordPress Core Plugin Bootstrap Class
 *
 * Implements singleton service container registration and lifecycle orchestration.
 *
 * @package ModernWordPress\Core
 */

declare(strict_types=1);

namespace ModernWordPress\Core;

use ModernWordPress\Core\Admin\SettingsController;
use ModernWordPress\Core\Services\AdminBarService;
use ModernWordPress\Core\Services\ApiKeyService;
use ModernWordPress\Core\Services\ClassicEditorService;
use ModernWordPress\Core\Services\FeaturedImageService;
use ModernWordPress\Core\Services\MailService;
use ModernWordPress\Core\Services\PageTaxonomyService;
use ModernWordPress\Core\Services\PingService;
use ModernWordPress\Core\Services\SettingsService;
use ModernWordPress\Core\Services\SvgService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 *
	 * @var string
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
	 * Retrieve the active plugin version dynamically.
	 *
	 * Reads the Version header directly from mwp-core.php,
	 * falling back to the class constant.
	 *
	 * @return string
	 */
	public static function get_version(): string {
		$plugin_file = dirname( __DIR__ ) . '/mwp-core.php';

		if ( function_exists( 'get_file_data' ) && file_exists( $plugin_file ) ) {
			$headers = \get_file_data( $plugin_file, array( 'Version' => 'Version' ) );
			if ( ! empty( $headers['Version'] ) ) {
				return (string) $headers['Version'];
			}
		}

		if ( file_exists( $plugin_file ) ) {
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local filesystem header reading.
			$content = (string) file_get_contents( $plugin_file, false, null, 0, 8192 );
			if ( preg_match( '/^[ \t\/*#@]*Version:(.*)$/mi', $content, $matches ) ) {
				return trim( $matches[1] );
			}
		}

		return self::VERSION;
	}

	/**
	 * Initialise plugin services and hooks.
	 *
	 * @return void
	 */
	public function boot(): void {
		\add_action( 'init', array( $this, 'register_core_bindings' ) );
		MailService::get_instance()->register();
		FeaturedImageService::get_instance()->register();
		SvgService::get_instance()->register();
		ClassicEditorService::get_instance()->register();
		PageTaxonomyService::get_instance()->register();
		AdminBarService::get_instance()->register();
		PingService::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}
	}

	/**
	 * Register core bindings and custom features.
	 *
	 * @return void
	 */
	public function register_core_bindings(): void {
		PageTaxonomyService::get_instance()->register_taxonomies();
	}
}

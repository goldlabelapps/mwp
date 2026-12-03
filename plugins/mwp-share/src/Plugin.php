<?php
/**
 * Modern WordPress Share Plugin Bootstrap Class.
 *
 * Implements singleton service container registration and lifecycle orchestration.
 *
 * @package ModernWordPress\Share
 */

declare(strict_types=1);

namespace ModernWordPress\Share;

use ModernWordPress\Share\Admin\SettingsController;
use ModernWordPress\Share\Services\BlockService;
use ModernWordPress\Share\Services\ShareService;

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
	 * Retrieve the active plugin version dynamically.
	 *
	 * Reads the Version header directly from mwp-share.php,
	 * falling back to the class constant.
	 *
	 * @return string
	 */
	public static function get_version(): string {
		$plugin_file = dirname( __DIR__ ) . '/mwp-share.php';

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
	 * Lifecycle activation handler.
	 *
	 * @return void
	 */
	public static function activate(): void {
		if ( function_exists( 'flush_rewrite_rules' ) ) {
			\flush_rewrite_rules();
		}
	}

	/**
	 * Lifecycle deactivation handler.
	 *
	 * @return void
	 */
	public static function deactivate(): void {
		if ( function_exists( 'flush_rewrite_rules' ) ) {
			\flush_rewrite_rules();
		}
	}

	/**
	 * Determine whether the Share engine is active.
	 *
	 * Crucially, requires an active API key validated through MWP Core to operate;
	 * if the core plugin lacks a valid key, Share features and all sibling suite plugins remain completely inactive.
	 *
	 * @return bool True if licensed and active, false otherwise.
	 */
	public static function is_active(): bool {
		$active = false;
		if ( class_exists( '\ModernWordPress\Core\Services\ApiKeyService' ) ) {
			$active = \ModernWordPress\Core\Services\ApiKeyService::get_instance()->is_active();
		}

		if ( function_exists( 'apply_filters' ) ) {
			/**
			 * Filter whether Modern WordPress Share is active.
			 *
			 * @param bool $active Active status derived from Modern WordPress Core API key validation.
			 */
			$active = (bool) \apply_filters( 'mwp_share_is_active', $active );
			$active = (bool) \apply_filters( 'mwp_suite_is_active', $active );
		}

		return $active;
	}

	/**
	 * Initialise Share services and hooks.
	 *
	 * Crucially, requires an active API key validated through MWP Core to operate;
	 * if the core plugin lacks a valid key, front-facing Share features remain completely inactive.
	 *
	 * @return void
	 */
	public function boot(): void {
		if ( ! self::is_active() ) {
			if ( function_exists( 'is_admin' ) && \is_admin() ) {
				SettingsController::get_instance()->register();
			}
			return;
		}

		ShareService::get_instance()->register();
		BlockService::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}
	}
}

<?php
/**
 * Modern WordPress Agentic Browsing Plugin Bootstrap Class.
 *
 * Implements singleton service container registration and lifecycle orchestration.
 *
 * @package ModernWordPress\AgenticBrowsing
 */

declare(strict_types=1);

namespace ModernWordPress\AgenticBrowsing;

use ModernWordPress\AgenticBrowsing\Admin\SettingsController;
use ModernWordPress\AgenticBrowsing\Services\AgentTreeService;
use ModernWordPress\AgenticBrowsing\Services\LlmsTxtService;
use ModernWordPress\AgenticBrowsing\Services\ToolRegistryService;
use ModernWordPress\AgenticBrowsing\Services\WebMcpService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 *
	 * @var string
	 */
	public const VERSION = '0.7.0';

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
	 * Reads the Version header directly from mwp-agentic-browsing.php,
	 * falling back to the class constant.
	 *
	 * @return string
	 */
	public static function get_version(): string {
		$plugin_file = dirname( __DIR__ ) . '/mwp-agentic-browsing.php';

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
		LlmsTxtService::get_instance()->add_rewrite_rules();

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
	 * Determine whether the Agentic Browsing engine is active.
	 *
	 * Crucially, requires an active API key validated through MWP Core to operate;
	 * if the core plugin lacks a valid key, Agentic Browsing features and all sibling suite plugins remain completely inactive.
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
			 * Filter whether Modern WordPress Agentic Browsing is active.
			 *
			 * @param bool $active Active status derived from Modern WordPress Core API key validation.
			 */
			$active = (bool) \apply_filters( 'mwp_agentic_browsing_is_active', $active );
			$active = (bool) \apply_filters( 'mwp_suite_is_active', $active );
		}

		return $active;
	}

	/**
	 * Initialise Agentic Browsing services and hooks.
	 *
	 * Crucially, requires an active API key validated through MWP Core to operate;
	 * if the core plugin lacks a valid key, Agentic Browsing features remain completely inactive.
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

		WebMcpService::get_instance()->register();
		LlmsTxtService::get_instance()->register();
		AgentTreeService::get_instance()->register();
		ToolRegistryService::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}
	}
}

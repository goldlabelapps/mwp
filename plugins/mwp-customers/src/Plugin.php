<?php
/**
 * Modern WordPress Customers Plugin Bootstrap Class.
 *
 * Implements singleton service container registration and lifecycle orchestration.
 *
 * @package ModernWordPress\Customers
 */

declare(strict_types=1);

namespace ModernWordPress\Customers;

use ModernWordPress\Customers\Admin\CustomerDashboardController;
use ModernWordPress\Customers\Admin\CustomerProfileController;
use ModernWordPress\Customers\Api\LicenseValidationController;
use ModernWordPress\Customers\Frontend\AccountPageController;
use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;

/**
 * Class Plugin
 */
final class Plugin {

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
	 * Lifecycle activation handler.
	 *
	 * @return void
	 */
	public static function activate(): void {
		CustomerRoleManager::get_instance()->ensure_roles_exist();
		AccountPageController::get_instance()->ensure_account_page_exists();
	}

	/**
	 * Lifecycle deactivation handler.
	 *
	 * @return void
	 */
	public static function deactivate(): void {
		// Cleanly retain user data while allowing graceful shutdown.
	}

	/**
	 * Initialise customer services and hooks.
	 *
	 * @return void
	 */
	public function boot(): void {
		CustomerRoleManager::get_instance()->register();
		ApiKeyService::get_instance()->register();
		LicenseValidationController::get_instance()->register();
		AccountPageController::get_instance()->register();

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			CustomerProfileController::get_instance()->register();
			CustomerDashboardController::get_instance()->register();
		}
	}
}

<?php
/**
 * Plugin Name: MWP Share
 * Plugin URI: https://modern-wordpress.pro
 * Description: High-assurance social sharing and accessible Action Dialog modal engine delivering zero-dependency multi-channel sharing, Web Share API integration, and sovereign vector QR generation.
 * Version: 0.7.0
 * Requires at least: 6.7
 * Tested up to: 7.1.5
 * Requires PHP: 8.2
 * Author: Modern WordPress
 * Author URI: https://modern-wordpress.pro
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: mwp-share
 *
 * @package ModernWordPress\Share
 */

declare(strict_types=1);

namespace ModernWordPress\Share;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Autoload local PSR-4 namespace if Composer autoloading is present.
if ( file_exists( __DIR__ . '/vendor/autoload.php' ) ) {
	require_once __DIR__ . '/vendor/autoload.php';
} elseif ( file_exists( dirname( __DIR__, 2 ) . '/vendor/autoload.php' ) ) {
	require_once dirname( __DIR__, 2 ) . '/vendor/autoload.php';
} else {
	// Fallback SPL autoloader for isolated execution without root vendor.
	spl_autoload_register(
		static function ( string $class_name ): void {
			$prefix   = 'ModernWordPress\\Share\\';
			$base_dir = __DIR__ . '/src/';

			$len = strlen( $prefix );
			if ( strncmp( $prefix, $class_name, $len ) !== 0 ) {
				return;
			}

			$relative_class = substr( $class_name, $len );
			$file           = $base_dir . str_replace( '\\', '/', $relative_class ) . '.php';

			if ( file_exists( $file ) ) {
				require_once $file;
			}
		}
	);
}

// Bootstrap plugin services upon WordPress plugins_loaded hook.
\add_action(
	'plugins_loaded',
	static function (): void {
		Plugin::get_instance()->boot();
	}
);

// Register activation and deactivation hooks.
\register_activation_hook( __FILE__, array( Plugin::class, 'activate' ) );
\register_deactivation_hook( __FILE__, array( Plugin::class, 'deactivate' ) );

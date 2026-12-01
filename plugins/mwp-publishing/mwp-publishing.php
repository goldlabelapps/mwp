<?php
/**
 * Plugin Name: MWP Publishing
 * Plugin URI: https://modern-wordpress.pro
 * Description: Custom Book post type, Modern admin settings integration, home content cards, and library sync for Modern Publishing.
 * Version: 0.7.1
 * Requires at least: 6.7
 * Tested up to: 7.1.5
 * Requires PHP: 8.2
 * Author: Modern WordPress
 * Author URI: https://modern-wordpress.pro
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: mwp-publishing
 *
 * @package ModernWordPress\Publishing
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( file_exists( __DIR__ . '/vendor/autoload.php' ) ) {
	require_once __DIR__ . '/vendor/autoload.php';
} elseif ( file_exists( dirname( __DIR__, 2 ) . '/vendor/autoload.php' ) ) {
	require_once dirname( __DIR__, 2 ) . '/vendor/autoload.php';
} else {
	spl_autoload_register(
		static function ( string $class_name ): void {
			$prefix   = 'ModernWordPress\\Publishing\\';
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

\add_action(
	'plugins_loaded',
	static function (): void {
		Plugin::get_instance()->boot();
	}
);

\register_activation_hook( __FILE__, array( Plugin::class, 'activate' ) );
\register_deactivation_hook( __FILE__, array( Plugin::class, 'deactivate' ) );

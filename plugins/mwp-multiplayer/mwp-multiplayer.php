<?php
/**
 * Plugin Name:       Modern Flash Multiplayer
 * Plugin URI:        https://modern-flash.pro
 * Description:       Real-time multiplayer synchronization and presence engine for Modern Flash vector stages and ActionScript MovieClips.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      8.2
 * Author:            Modern Flash
 * Author URI:        https://modern-flash.pro
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       mpw_multiplayer
 * Domain Path:       /languages
 *
 * @package ModernFlash\Multiplayer
 */

declare(strict_types=1);

namespace ModernFlash\Multiplayer;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Runtime constants.
define( 'MWP_MULTIPLAYER_VERSION', '1.0.0' );
define( 'MPW_MULTIPLAYER_VERSION', '1.0.0' );
define( 'MWP_MULTIPLAYER_FILE', __FILE__ );
define( 'MWP_MULTIPLAYER_DIR', plugin_dir_path( __FILE__ ) );
define( 'MWP_MULTIPLAYER_URL', plugin_dir_url( __FILE__ ) );

// Autoload local PSR-4 namespace.
if ( file_exists( MWP_MULTIPLAYER_DIR . 'vendor/autoload.php' ) ) {
	require_once MWP_MULTIPLAYER_DIR . 'vendor/autoload.php';
} elseif ( file_exists( dirname( __DIR__, 2 ) . '/vendor/autoload.php' ) ) {
	require_once dirname( __DIR__, 2 ) . '/vendor/autoload.php';
} else {
	spl_autoload_register(
		static function ( string $class_name ): void {
			$prefix   = 'ModernFlash\\Multiplayer\\';
			$base_dir = MWP_MULTIPLAYER_DIR . 'src/';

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

// Initialise plugin lifecycle.
add_action(
	'plugins_loaded',
	static function (): void {
		Plugin::get_instance()->boot();
	}
);

// Register activation and deactivation hooks.
register_activation_hook( __FILE__, array( Plugin::class, 'activate' ) );
register_deactivation_hook( __FILE__, array( Plugin::class, 'deactivate' ) );

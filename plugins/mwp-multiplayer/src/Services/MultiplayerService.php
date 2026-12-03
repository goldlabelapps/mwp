<?php
/**
 * Modern Flash Multiplayer Service.
 *
 * Implements real-time room presence, ActionScript stage synchronisation,
 * and WebSocket relay orchestration.
 *
 * @package ModernFlash\Multiplayer\Services
 */

declare(strict_types=1);

namespace ModernFlash\Multiplayer\Services;

/**
 * Class MultiplayerService
 */
final class MultiplayerService {

	/**
	 * Primary option key stored in WordPress options table.
	 */
	public const OPTION_NAME = 'mpw_multiplayer_settings';

	/**
	 * Fallback option key.
	 */
	public const LEGACY_OPTION_NAME = 'mwp_multiplayer';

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
	 * Retrieve singleton instance.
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
	 * Retrieve default options for the Multiplayer service.
	 *
	 * @return array<string, mixed>
	 */
	public function get_defaults(): array {
		return array(
			'relay_url'          => 'wss://relay.modern-flash.pro/ws',
			'room_prefix'        => 'flash_stage_',
			'max_players'        => 8,
			'heartbeat_interval' => 5,
			'auto_connect'       => true,
			'sync_actionscript'  => true,
			'debug_telemetry'    => false,
		);
	}

	/**
	 * Retrieve all current settings merged with defaults.
	 *
	 * @return array<string, mixed>
	 */
	public function get_all(): array {
		$defaults = $this->get_defaults();

		if ( ! function_exists( 'get_option' ) ) {
			return $defaults;
		}

		$options = \get_option( self::OPTION_NAME, array() );
		if ( empty( $options ) || ! is_array( $options ) ) {
			$options = \get_option( self::LEGACY_OPTION_NAME, array() );
		}

		if ( ! is_array( $options ) ) {
			$options = array();
		}

		return array_merge( $defaults, $options );
	}

	/**
	 * Retrieve a specific setting value.
	 *
	 * @param string $key     Setting key identifier.
	 * @param mixed  $default Optional fallback if key is undefined.
	 * @return mixed
	 */
	public function get( string $key, mixed $default = null ): mixed {
		$all = $this->get_all();
		return $all[ $key ] ?? $default;
	}

	/**
	 * Sanitise settings input array.
	 *
	 * @param array<string, mixed> $input Raw input payload.
	 * @return array<string, mixed> Validated configuration map.
	 */
	public function sanitize( array $input ): array {
		$defaults = $this->get_defaults();
		$clean    = array();

		$url = isset( $input['relay_url'] ) ? trim( (string) $input['relay_url'] ) : '';
		if ( '' !== $url && ( str_starts_with( $url, 'ws://' ) || str_starts_with( $url, 'wss://' ) || str_starts_with( $url, 'http://' ) || str_starts_with( $url, 'https://' ) ) ) {
			$clean['relay_url'] = esc_url_raw( $url, array( 'ws', 'wss', 'http', 'https' ) );
		} else {
			$clean['relay_url'] = $defaults['relay_url'];
		}

		$prefix = isset( $input['room_prefix'] ) ? trim( (string) $input['room_prefix'] ) : '';
		$clean_prefix = (string) preg_replace( '/[^a-zA-Z0-9_\-]/', '', $prefix );
		$clean['room_prefix'] = '' !== $clean_prefix ? $clean_prefix : $defaults['room_prefix'];

		$max_players = isset( $input['max_players'] ) ? (int) $input['max_players'] : $defaults['max_players'];
		$clean['max_players'] = max( 2, min( 64, $max_players ) );

		$heartbeat = isset( $input['heartbeat_interval'] ) ? (int) $input['heartbeat_interval'] : $defaults['heartbeat_interval'];
		$clean['heartbeat_interval'] = max( 1, min( 60, $heartbeat ) );

		$clean['auto_connect']      = ! empty( $input['auto_connect'] );
		$clean['sync_actionscript'] = ! empty( $input['sync_actionscript'] );
		$clean['debug_telemetry']   = ! empty( $input['debug_telemetry'] );

		return array_merge( $defaults, $clean );
	}

	/**
	 * Initialise WordPress actions and filters.
	 *
	 * @return void
	 */
	public function register(): void {
		if ( function_exists( 'add_action' ) ) {
			\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_frontend_scripts' ), 20 );
		}

		if ( function_exists( 'add_filter' ) ) {
			\add_filter( 'modern_flash_stage_options', array( $this, 'filter_stage_options' ) );
		}
	}

	/**
	 * Enqueue client-side multiplayer configuration and runtime binding.
	 *
	 * @return void
	 */
	public function enqueue_frontend_scripts(): void {
		if ( ! function_exists( 'wp_add_inline_script' ) ) {
			return;
		}

		$config = array(
			'enabled'           => true,
			'relayUrl'          => $this->get( 'relay_url' ),
			'roomPrefix'        => $this->get( 'room_prefix' ),
			'maxPlayers'        => (int) $this->get( 'max_players' ),
			'heartbeatInterval' => (int) $this->get( 'heartbeat_interval' ),
			'autoConnect'       => (bool) $this->get( 'auto_connect' ),
			'syncActionScript'  => (bool) $this->get( 'sync_actionscript' ),
			'debugTelemetry'    => (bool) $this->get( 'debug_telemetry' ),
			'version'           => defined( 'MWP_MULTIPLAYER_VERSION' ) ? MWP_MULTIPLAYER_VERSION : '1.0.0',
		);

		$script = sprintf(
			'window.mwpMultiplayer = window.mwpMultiplayer || %s;',
			(string) wp_json_encode( $config )
		);

		if ( function_exists( 'wp_script_is' ) && \wp_script_is( 'modern-flash-runtime', 'registered' ) ) {
			\wp_add_inline_script( 'modern-flash-runtime', $script, 'before' );
		}
	}

	/**
	 * Inject multiplayer configuration into Flash stage attributes.
	 *
	 * @param array<string, mixed> $options Existing stage options.
	 * @return array<string, mixed> Enriched stage options.
	 */
	public function filter_stage_options( array $options ): array {
		$options['multiplayer'] = array(
			'enabled'    => true,
			'relay'      => $this->get( 'relay_url' ),
			'roomPrefix' => $this->get( 'room_prefix' ),
			'maxPlayers' => $this->get( 'max_players' ),
		);
		return $options;
	}

	/**
	 * Compile operational telemetry for admin presentation.
	 *
	 * @return array<string, mixed>
	 */
	public function get_telemetry(): array {
		return array(
			'category'         => 'Flash',
			'engine_target'    => 'React 19 + GSAP 3 + WebSockets',
			'global_handle'    => 'window.mwpMultiplayer',
			'protocol_version' => 'ActionScript 3 Vector State Sync v1',
			'relay_url'        => (string) $this->get( 'relay_url' ),
			'room_prefix'      => (string) $this->get( 'room_prefix' ),
			'max_players'      => (int) $this->get( 'max_players' ),
			'version'          => defined( 'MWP_MULTIPLAYER_VERSION' ) ? MWP_MULTIPLAYER_VERSION : '1.0.0',
		);
	}
}

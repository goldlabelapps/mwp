<?php
/**
 * Modern WordPress PWA Settings Service.
 *
 * Implements type-safe settings management, default options governance,
 * and input sanitisation for the PWA plugin.
 *
 * @package ModernWordPress\PWA\Services
 */

declare(strict_types=1);

namespace ModernWordPress\PWA\Services;

/**
 * Class SettingsService
 */
final class SettingsService {

	/**
	 * Option name stored in WordPress options table.
	 */
	public const OPTION_NAME = 'mwp_pwa_settings';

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
	 * Retrieve default PWA options.
	 *
	 * @return array<string, mixed> Default settings map.
	 */
	public function get_defaults(): array {
		$site_name = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
		$site_desc = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'description' ) : 'Agentic Engineering for WordPress';
		$start_url = function_exists( 'home_url' ) ? (string) \home_url( '/' ) : '/';

		if ( '' === $site_name ) {
			$site_name = 'Modern WordPress';
		}

		return array(
			'app_name'              => $site_name,
			'short_name'            => mb_substr( $site_name, 0, 12 ),
			'description'           => $site_desc,
			'start_url'             => $start_url,
			'display'               => 'standalone',
			'orientation'           => 'portrait-primary',
			'theme_color'           => '#0B0F19',
			'background_color'      => '#0B0F19',
			'enable_service_worker' => true,
			'offline_message'       => 'Offline: Connection unavailable.',
			'site_slug'             => '',
		);
	}

	/**
	 * Retrieve all current settings merged with defaults.
	 *
	 * @return array<string, mixed> Merged configuration options.
	 */
	public function get_all(): array {
		$defaults = $this->get_defaults();

		if ( ! function_exists( 'get_option' ) ) {
			return $defaults;
		}

		$options = \get_option( self::OPTION_NAME, array() );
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
	 * Retrieve a boolean setting value.
	 *
	 * @param string $key     Setting key identifier.
	 * @param bool   $default Fallback boolean value.
	 * @return bool
	 */
	public function get_bool( string $key, bool $default = false ): bool {
		$val = $this->get( $key, $default );
		return (bool) $val;
	}

	/**
	 * Retrieve a string setting value.
	 *
	 * @param string $key     Setting key identifier.
	 * @param string $default Fallback string value.
	 * @return string
	 */
	public function get_string( string $key, string $default = '' ): string {
		$val = $this->get( $key, $default );
		return is_scalar( $val ) ? (string) $val : $default;
	}

	/**
	 * Sanitise incoming settings array before persisting to options table.
	 *
	 * @param mixed $input Raw form submissions.
	 * @return array<string, mixed> Cleaned settings array.
	 */
	public function sanitize( mixed $input ): array {
		if ( ! is_array( $input ) ) {
			return $this->get_defaults();
		}

		$defaults = $this->get_defaults();
		$clean    = array();

		// Text fields.
		$clean['app_name']        = isset( $input['app_name'] ) ? \sanitize_text_field( (string) $input['app_name'] ) : $defaults['app_name'];
		$clean['short_name']      = isset( $input['short_name'] ) ? mb_substr( \sanitize_text_field( (string) $input['short_name'] ), 0, 12 ) : $defaults['short_name'];
		$clean['description']     = isset( $input['description'] ) ? \sanitize_textarea_field( (string) $input['description'] ) : $defaults['description'];
		$clean['start_url']       = isset( $input['start_url'] ) ? \esc_url_raw( (string) $input['start_url'] ) : $defaults['start_url'];
		$clean['offline_message'] = isset( $input['offline_message'] ) ? \sanitize_text_field( (string) $input['offline_message'] ) : $defaults['offline_message'];
		$clean['site_slug']       = isset( $input['site_slug'] ) ? ( function_exists( 'sanitize_key' ) ? \sanitize_key( (string) $input['site_slug'] ) : strtolower( trim( (string) $input['site_slug'] ) ) ) : $defaults['site_slug'];

		// Hex colours.
		$clean['theme_color']      = isset( $input['theme_color'] ) && preg_match( '/^#([a-fA-F0-9]{3}){1,2}$/', (string) $input['theme_color'] ) ? (string) $input['theme_color'] : $defaults['theme_color'];
		$clean['background_color'] = isset( $input['background_color'] ) && preg_match( '/^#([a-fA-F0-9]{3}){1,2}$/', (string) $input['background_color'] ) ? (string) $input['background_color'] : $defaults['background_color'];

		// Enums.
		$valid_displays  = array( 'standalone', 'fullscreen', 'minimal-ui', 'browser' );
		$clean['display'] = isset( $input['display'] ) && in_array( $input['display'], $valid_displays, true ) ? (string) $input['display'] : $defaults['display'];

		$valid_orientations  = array( 'portrait-primary', 'portrait', 'landscape-primary', 'landscape', 'any' );
		$clean['orientation'] = isset( $input['orientation'] ) && in_array( $input['orientation'], $valid_orientations, true ) ? (string) $input['orientation'] : $defaults['orientation'];

		// Boolean flags.
		$clean['enable_service_worker'] = ! empty( $input['enable_service_worker'] );

		return $clean;
	}
}

<?php
/**
 * Modern WordPress Share Settings Service.
 *
 * Manages configuration storage, defaults, and sanitisation for the share suite.
 *
 * @package ModernWordPress\Share\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Share\Services;

/**
 * Class SettingsService
 */
final class SettingsService {

	/**
	 * WordPress option identifier.
	 */
	public const OPTION_KEY = 'mwp_share_settings';

	/**
	 * Supported social and sharing channels.
	 */
	public const ALL_CHANNELS = array(
		'copy',
		'native',
		'x',
		'linkedin',
		'whatsapp',
		'bluesky',
		'reddit',
		'facebook',
		'email',
		'qr',
	);

	/**
	 * Supported display positions.
	 */
	public const POSITIONS = array(
		'bottom',
		'top',
		'both',
	);

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * In-memory settings cache.
	 *
	 * @var array<string, mixed>|null
	 */
	private ?array $settings_cache = null;

	/**
	 * Private constructor.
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
	 * Retrieve default configuration array.
	 *
	 * @return array<string, mixed>
	 */
	public function get_default_settings(): array {
		return array(
			'enabled_channels' => self::ALL_CHANNELS,
			'auto_display'     => true,
			'display_position' => 'bottom',
			'post_types'       => array( 'post', 'lesson', 'page' ),
			'dialog_title'     => 'Share this article',
			'button_label'     => 'Share',
			'twitter_handle'   => '@modern_wp',
			'show_labels'      => true,
			'enable_qr'        => true,
		);
	}

	/**
	 * Retrieve all active settings merged with defaults.
	 *
	 * @return array<string, mixed>
	 */
	public function get_settings(): array {
		if ( null !== $this->settings_cache ) {
			return $this->settings_cache;
		}

		$stored = array();
		if ( function_exists( 'get_option' ) ) {
			$raw = \get_option( self::OPTION_KEY, array() );
			if ( is_array( $raw ) ) {
				$stored = $raw;
			}
		}

		$this->settings_cache = array_merge( $this->get_default_settings(), $stored );
		return $this->settings_cache;
	}

	/**
	 * Retrieve a specific configuration value.
	 *
	 * @param string $key Setting key.
	 * @param mixed  $default_value Optional fallback value.
	 * @return mixed
	 */
	public function get( string $key, mixed $default_value = null ): mixed {
		$settings = $this->get_settings();
		return $settings[ $key ] ?? $default_value;
	}

	/**
	 * Persist updated settings to WordPress options.
	 *
	 * @param array<string, mixed> $settings New configuration payload.
	 * @return bool
	 */
	public function update_settings( array $settings ): bool {
		$sanitized = $this->sanitize_settings( $settings );
		$this->clear_cache();

		if ( function_exists( 'update_option' ) ) {
			return \update_option( self::OPTION_KEY, $sanitized );
		}

		$this->settings_cache = $sanitized;
		return true;
	}

	/**
	 * Sanitise settings payload before database persistence.
	 *
	 * @param mixed $input Raw input data.
	 * @return array<string, mixed>
	 */
	public function sanitize_settings( mixed $input ): array {
		$defaults = $this->get_default_settings();
		if ( ! is_array( $input ) ) {
			return $defaults;
		}

		$sanitized = array();

		// Sanitise enabled channels.
		if ( isset( $input['enabled_channels'] ) && is_array( $input['enabled_channels'] ) ) {
			$valid_channels = array();
			foreach ( $input['enabled_channels'] as $channel ) {
				$channel_slug = sanitize_key( (string) $channel );
				if ( in_array( $channel_slug, self::ALL_CHANNELS, true ) ) {
					$valid_channels[] = $channel_slug;
				}
			}
			$sanitized['enabled_channels'] = array_values( array_unique( $valid_channels ) );
		} else {
			$sanitized['enabled_channels'] = $defaults['enabled_channels'];
		}

		// Sanitise boolean flags.
		$sanitized['auto_display'] = ! empty( $input['auto_display'] );
		$sanitized['show_labels']  = ! empty( $input['show_labels'] );
		$sanitized['enable_qr']    = ! empty( $input['enable_qr'] );

		// Sanitise display position.
		$position                      = isset( $input['display_position'] ) ? sanitize_key( (string) $input['display_position'] ) : 'bottom';
		$sanitized['display_position'] = in_array( $position, self::POSITIONS, true ) ? $position : 'bottom';

		// Sanitise post types.
		if ( isset( $input['post_types'] ) && is_array( $input['post_types'] ) ) {
			$valid_post_types = array();
			foreach ( $input['post_types'] as $pt ) {
				$clean_pt = sanitize_key( (string) $pt );
				if ( '' !== $clean_pt ) {
					$valid_post_types[] = $clean_pt;
				}
			}
			$sanitized['post_types'] = array_values( array_unique( $valid_post_types ) );
		} else {
			$sanitized['post_types'] = $defaults['post_types'];
		}

		// Sanitise strings.
		$sanitized['dialog_title']   = isset( $input['dialog_title'] ) ? sanitize_text_field( (string) $input['dialog_title'] ) : $defaults['dialog_title'];
		$sanitized['button_label']   = isset( $input['button_label'] ) ? sanitize_text_field( (string) $input['button_label'] ) : $defaults['button_label'];
		$sanitized['twitter_handle'] = isset( $input['twitter_handle'] ) ? sanitize_text_field( (string) $input['twitter_handle'] ) : $defaults['twitter_handle'];

		return array_merge( $defaults, $sanitized );
	}

	/**
	 * Flush local in-memory cache.
	 *
	 * @return void
	 */
	public function clear_cache(): void {
		$this->settings_cache = null;
	}
}

<?php
/**
 * Modern WordPress Settings Service.
 *
 * Implements type-safe settings management, default options governance,
 * and input sanitisation for Modern WordPress Core.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class SettingsService
 */
final class SettingsService {

	/**
	 * Option name stored in WordPress options table.
	 */
	public const OPTION_NAME = 'modern_wordpress_settings';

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
	 * Retrieve default plugin options.
	 *
	 * @return array<string, mixed> Default settings map.
	 */
	public function get_defaults(): array {
		return array(
			'api_key'                => '',
			'show_client_admin_bar'  => false,
			'enable_page_taxonomies' => true,
			'enable_svg_uploads'     => true,
			'enable_classic_editor'  => false,
			'header_logo_light_id'   => 0,
			'invert_logo_on_light'   => true,
			'mail_delivery_mode'     => 'auto',
			'mail_from_email'        => '',
			'mail_from_name'          => '',
			'enable_debug_logging'    => false,
			'show_footer_github_link' => false,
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
		return filter_var( $val, FILTER_VALIDATE_BOOLEAN );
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
		return is_string( $val ) ? $val : $default;
	}

	/**
	 * Sanitise raw form input prior to persisting in the options table.
	 *
	 * @param mixed $input Raw input payload from WordPress admin submission.
	 * @return array<string, mixed> Sanitised settings array.
	 */
	public function sanitize( mixed $input ): array {
		if ( ! is_array( $input ) ) {
			$input = array();
		}

		$existing  = $this->get_all();
		$sanitised = $existing;

		$is_api_key_submission = array_key_exists( 'api_key', $input );
		$is_exp_submission     = array_key_exists( 'mail_delivery_mode', $input )
			|| array_key_exists( 'enable_page_taxonomies', $input )
			|| array_key_exists( 'show_client_admin_bar', $input )
			|| array_key_exists( 'enable_debug_logging', $input )
			|| array_key_exists( 'header_logo_light_id', $input )
			|| array_key_exists( 'show_footer_github_link', $input );

		if ( $is_exp_submission || ! $is_api_key_submission ) {
			// Client-side admin bar front-end visibility toggle.
			$sanitised['show_client_admin_bar'] = ! empty( $input['show_client_admin_bar'] );

			// Page taxonomies toggle.
			$sanitised['enable_page_taxonomies'] = ! empty( $input['enable_page_taxonomies'] );

			// SVG media uploads toggle.
			$sanitised['enable_svg_uploads'] = ! empty( $input['enable_svg_uploads'] );

			// Classic TinyMCE editor & Anti-FSE governance toggle.
			$sanitised['enable_classic_editor'] = ! empty( $input['enable_classic_editor'] );

			// Header logo light mode variant attachment ID.
			$sanitised['header_logo_light_id'] = isset( $input['header_logo_light_id'] ) ? (int) abs( (int) $input['header_logo_light_id'] ) : 0;

			// Invert primary logo on light mode toggle (defaults to true if omitted).
			if ( array_key_exists( 'invert_logo_on_light', $input ) ) {
				$sanitised['invert_logo_on_light'] = ! empty( $input['invert_logo_on_light'] );
			} else {
				$sanitised['invert_logo_on_light'] = false;
			}

			// Mail delivery mode validation (auto, mailpit, resend).
			$mode = isset( $input['mail_delivery_mode'] ) ? (string) $input['mail_delivery_mode'] : 'auto';
			if ( ! in_array( $mode, array( 'auto', 'mailpit', 'resend' ), true ) ) {
				$mode = 'auto';
			}
			$sanitised['mail_delivery_mode'] = $mode;

			// Mail from email.
			$email = isset( $input['mail_from_email'] ) ? (string) $input['mail_from_email'] : '';
			$email = function_exists( 'sanitize_email' ) ? \sanitize_email( $email ) : trim( $email );
			$sanitised['mail_from_email'] = $email;

			// Mail from name.
			$name = isset( $input['mail_from_name'] ) ? (string) $input['mail_from_name'] : '';
			$name = function_exists( 'sanitize_text_field' ) ? \sanitize_text_field( $name ) : trim( strip_tags( $name ) );
			$sanitised['mail_from_name'] = $name;

			// Debug logging toggle.
			$sanitised['enable_debug_logging'] = ! empty( $input['enable_debug_logging'] );

			// Baseline footer GitHub repository link toggle.
			$sanitised['show_footer_github_link'] = ! empty( $input['show_footer_github_link'] );
		}

		if ( $is_api_key_submission ) {
			// API Key sanitisation.
			$api_key = isset( $input['api_key'] ) ? (string) $input['api_key'] : '';
			$api_key = function_exists( 'sanitize_text_field' ) ? \sanitize_text_field( $api_key ) : trim( strip_tags( $api_key ) );
			$sanitised['api_key'] = trim( $api_key );

			if ( ! empty( $sanitised['api_key'] ) && function_exists( 'delete_transient' ) ) {
				\delete_transient( ApiKeyService::TRANSIENT_KEY . '_' . md5( $sanitised['api_key'] ) );
			}
		}

		return $sanitised;
	}
}

<?php
/**
 * Modern WordPress Lingua Settings Service.
 *
 * Manages configuration persistence, default values, and sanitisation for localisation and translation settings.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

/**
 * Class SettingsService
 */
final class SettingsService {

	/**
	 * WordPress option identifier.
	 */
	public const OPTION_NAME = 'mwp_lingua_settings';

	/**
	 * Cookie name for storing language preference.
	 */
	public const COOKIE_NAME = 'mwp_lingua_lang';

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
	private ?array $cache = null;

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
	 * Retrieve default plugin settings.
	 *
	 * @return array<string, mixed>
	 */
	public function get_defaults(): array {
		return array(
			'default_locale'               => 'en_GB',
			'enabled_locales'              => array( 'en_GB', 'zh_CN', 'cy', 'ar' ),
			'url_mode'                     => 'query', // Supports query parameters or directory path segments.
			'detect_browser_locale'        => true,
			'cookie_persistence'           => true,
			'auto_hreflang'                => true,
			'hide_default_in_url'          => true,
			'show_switcher_in_footer'      => false,
			'enable_full_page_translation' => true,
		);
	}

	/**
	 * Retrieve catalog of supported locales with metadata.
	 *
	 * @return array<string, array{label: string, native: string, code: string, flag: string, flag_file: string, dir: string, status: string, status_label: string, description: string, is_default: bool, is_locked: bool}>
	 */
	public function get_supported_locales(): array {
		return array(
			'en_GB' => array(
				'label'        => 'English (UK)',
				'native'       => 'English (UK)',
				'code'         => 'en',
				'flag'         => '🇬🇧',
				'flag_file'    => 'gb.svg',
				'dir'          => 'ltr',
				'status'       => 'default',
				'status_label' => 'Default & Always On',
				'description'  => 'Baseline site locality. Default and always on.',
				'is_default'   => true,
				'is_locked'    => true,
			),
			'zh_CN' => array(
				'label'        => 'Simplified Chinese',
				'native'       => '简体中文',
				'code'         => 'zh',
				'flag'         => '🇨🇳',
				'flag_file'    => 'zh.svg',
				'dir'          => 'ltr',
				'status'       => 'active',
				'status_label' => 'Selectable',
				'description'  => 'Simplified Chinese localisation for Chinese readers.',
				'is_default'   => false,
				'is_locked'    => false,
			),
			'cy'    => array(
				'label'        => 'Welsh',
				'native'       => 'Cymraeg',
				'code'         => 'cy',
				'flag'         => '🏴󠁧󠁢󠁷󠁬󠁳󠁿',
				'flag_file'    => 'gb-wls.svg',
				'dir'          => 'ltr',
				'status'       => 'active',
				'status_label' => 'Selectable',
				'description'  => 'Cymraeg localisation for Wales and Welsh language users.',
				'is_default'   => false,
				'is_locked'    => false,
			),
			'ar'    => array(
				'label'        => 'Arabic',
				'native'       => 'العربية',
				'code'         => 'ar',
				'flag'         => '🇸🇦',
				'flag_file'    => 'sa.svg',
				'dir'          => 'rtl',
				'status'       => 'active',
				'status_label' => 'Selectable',
				'description'  => 'Arabic localisation with native right-to-left (RTL) reading layout.',
				'is_default'   => false,
				'is_locked'    => false,
			),
		);
	}

	/**
	 * Retrieve URL for a locale flag SVG if it exists.
	 *
	 * @param string $locale Locale identifier.
	 * @return string|null
	 */
	public function get_flag_svg_url( string $locale ): ?string {
		$supported = $this->get_supported_locales();
		$file      = $supported[ $locale ]['flag_file'] ?? null;
		if ( ! $file ) {
			return null;
		}

		$relative_path   = 'assets/svg/flags/' . $file;
		$filesystem_path = dirname( __DIR__, 2 ) . '/' . $relative_path;

		if ( ! file_exists( $filesystem_path ) ) {
			return null;
		}

		if ( function_exists( 'plugins_url' ) ) {
			return \plugins_url( $relative_path, dirname( __DIR__, 2 ) . '/mwp-lingua.php' );
		}

		return null;
	}

	/**
	 * Retrieve all configured settings, merged over defaults.
	 *
	 * @return array<string, mixed>
	 */
	public function get_all(): array {
		if ( null !== $this->cache ) {
			return $this->cache;
		}

		$options = \get_option( self::OPTION_NAME, array() );

		if ( ! is_array( $options ) ) {
			$options = array();
		}

		$this->cache = array_merge( $this->get_defaults(), $options );

		return $this->cache;
	}

	/**
	 * Retrieve a specific setting value.
	 *
	 * @param string $key Setting key identifier.
	 * @param mixed  $fallback Optional fallback default.
	 * @return mixed
	 */
	public function get( string $key, mixed $fallback = null ): mixed {
		$all = $this->get_all();
		return $all[ $key ] ?? $fallback;
	}

	/**
	 * Update settings.
	 *
	 * @param array<string, mixed> $settings Settings array.
	 * @return bool
	 */
	public function update( array $settings ): bool {
		$sanitized   = $this->sanitize( $settings );
		$this->cache = $sanitized;
		return \update_option( self::OPTION_NAME, $sanitized );
	}

	/**
	 * Sanitize raw input into valid settings array.
	 *
	 * @param mixed $input Raw input.
	 * @return array<string, mixed>
	 */
	public function sanitize( mixed $input ): array {
		$defaults = $this->get_defaults();

		if ( ! is_array( $input ) ) {
			return $defaults;
		}

		$output = array();

		// Default locale (UK English is default and always on).
		$supported = $this->get_supported_locales();
		if ( isset( $input['default_locale'] ) && array_key_exists( (string) $input['default_locale'], $supported ) ) {
			$output['default_locale'] = (string) $input['default_locale'];
		} else {
			$output['default_locale'] = $defaults['default_locale'];
		}

		// Enabled locales.
		$enabled = array();
		if ( isset( $input['enabled_locales'] ) && is_array( $input['enabled_locales'] ) ) {
			foreach ( $input['enabled_locales'] as $loc ) {
				$loc_str = (string) $loc;
				// Locality must be recognized and not already added.
				if ( array_key_exists( $loc_str, $supported ) && ! in_array( $loc_str, $enabled, true ) ) {
					$status = $supported[ $loc_str ]['status'];
					if ( 'disabled' !== $status ) {
						$enabled[] = $loc_str;
					}
				}
			}
		}
		// Always ensure default locale (en_GB) is in enabled locales.
		if ( ! in_array( $output['default_locale'], $enabled, true ) ) {
			array_unshift( $enabled, $output['default_locale'] );
		}
		$output['enabled_locales'] = $enabled;

		// URL mode.
		$url_mode           = isset( $input['url_mode'] ) ? (string) $input['url_mode'] : '';
		$output['url_mode'] = in_array( $url_mode, array( 'query', 'directory' ), true ) ? $url_mode : $defaults['url_mode'];

		// Booleans.
		$output['detect_browser_locale']        = isset( $input['detect_browser_locale'] ) ? ! empty( $input['detect_browser_locale'] ) : (bool) $this->get( 'detect_browser_locale', true );
		$output['cookie_persistence']           = isset( $input['cookie_persistence'] ) ? ! empty( $input['cookie_persistence'] ) : (bool) $this->get( 'cookie_persistence', true );
		$output['auto_hreflang']                = isset( $input['auto_hreflang'] ) ? ! empty( $input['auto_hreflang'] ) : (bool) $this->get( 'auto_hreflang', true );
		$output['hide_default_in_url']          = isset( $input['hide_default_in_url'] ) ? ! empty( $input['hide_default_in_url'] ) : (bool) $this->get( 'hide_default_in_url', true );
		$output['show_switcher_in_footer']      = ! empty( $input['show_switcher_in_footer'] );
		$output['enable_full_page_translation'] = isset( $input['enable_full_page_translation'] ) ? ! empty( $input['enable_full_page_translation'] ) : (bool) $this->get( 'enable_full_page_translation', true );

		return $output;
	}

	/**
	 * Clear in-memory settings cache.
	 *
	 * @return void
	 */
	public function clear_cache(): void {
		$this->cache = null;
	}
}

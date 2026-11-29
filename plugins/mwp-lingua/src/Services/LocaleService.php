<?php
/**
 * Modern WordPress Lingua Locale Service.
 *
 * Resolves the active request locale, filters WordPress locale hooks, and manages language persistence.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

/**
 * Class LocaleService
 */
final class LocaleService {

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Resolved active locale cache.
	 *
	 * @var string|null
	 */
	private ?string $current_locale = null;

	/**
	 * Settings service reference.
	 *
	 * @var SettingsService
	 */
	private SettingsService $settings;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings = SettingsService::get_instance();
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
	 * Register locale filter hooks with WordPress.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_filter( 'locale', array( $this, 'filter_locale' ), 99 );
		\add_filter( 'determine_locale', array( $this, 'filter_locale' ), 99 );
		\add_action( 'init', array( $this, 'handle_locale_cookie' ), 1 );
	}

	/**
	 * Filter WordPress locale callback.
	 *
	 * @param string $locale Incoming WordPress locale.
	 * @return string
	 */
	public function filter_locale( string $locale ): string {
		// Do not interfere in admin area unless specifically reviewing front-end translations or previewing.
		if ( function_exists( 'is_admin' ) && \is_admin() && ! ( function_exists( 'wp_doing_ajax' ) && \wp_doing_ajax() ) ) {
			return $locale;
		}

		return $this->get_current_locale();
	}

	/**
	 * Resolve and return active request locale.
	 *
	 * @return string
	 */
	public function get_current_locale(): string {
		if ( null !== $this->current_locale ) {
			return $this->current_locale;
		}

		$enabled_locales = $this->settings->get( 'enabled_locales', array( 'en_GB' ) );
		$default_locale  = (string) $this->settings->get( 'default_locale', 'en_GB' );

		// Always ensure default locale (English) is present in enabled locales.
		if ( ! in_array( $default_locale, $enabled_locales, true ) ) {
			array_unshift( $enabled_locales, $default_locale );
		}

		// 1. Check explicit GET query parameter.
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Public query param reading.
		if ( ! empty( $_GET['lang'] ) ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$query_lang = sanitize_key( (string) $_GET['lang'] );
			$matched    = $this->match_locale( $query_lang, $enabled_locales );
			if ( null !== $matched ) {
				$this->current_locale = $matched;
				return $this->current_locale;
			}
		}

		// 2. Check Directory URL mode if enabled.
		if ( 'directory' === $this->settings->get( 'url_mode' ) && ! empty( $_SERVER['REQUEST_URI'] ) ) {
			$raw_uri  = sanitize_text_field( wp_unslash( $_SERVER['REQUEST_URI'] ) );
			$uri_path = (string) wp_parse_url( $raw_uri, PHP_URL_PATH );
			if ( preg_match( '#^/([a-z]{2}(?:_[a-z0-9]+)?)(?:/|$)#i', $uri_path, $matches ) ) {
				$matched = $this->match_locale( $matches[1], $enabled_locales );
				if ( null !== $matched ) {
					$this->current_locale = $matched;
					return $this->current_locale;
				}
			}
		}

		// 3. Check Cookie persistence.
		if ( $this->settings->get( 'cookie_persistence' ) && ! empty( $_COOKIE[ SettingsService::COOKIE_NAME ] ) ) {
			$cookie_lang = sanitize_key( (string) $_COOKIE[ SettingsService::COOKIE_NAME ] );
			$matched     = $this->match_locale( $cookie_lang, $enabled_locales );
			if ( null !== $matched ) {
				$this->current_locale = $matched;
				return $this->current_locale;
			}
		}

		// 4. Check Browser Accept-Language header if enabled.
		if ( $this->settings->get( 'detect_browser_locale' ) && ! empty( $_SERVER['HTTP_ACCEPT_LANGUAGE'] ) ) {
			$raw_accept     = sanitize_text_field( wp_unslash( $_SERVER['HTTP_ACCEPT_LANGUAGE'] ) );
			$browser_locale = $this->detect_browser_locale( $raw_accept, $enabled_locales );
			if ( null !== $browser_locale ) {
				$this->current_locale = $browser_locale;
				return $this->current_locale;
			}
		}

		// 5. Fallback to default locale.
		$this->current_locale = in_array( $default_locale, $enabled_locales, true ) ? $default_locale : 'en_GB';

		return $this->current_locale;
	}

	/**
	 * Persist chosen locale to cookie when requested.
	 *
	 * @return void
	 */
	public function handle_locale_cookie(): void {
		if ( ! $this->settings->get( 'cookie_persistence' ) || headers_sent() ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		if ( empty( $_GET['lang'] ) ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$query_lang      = sanitize_key( (string) $_GET['lang'] );
		$enabled_locales = $this->settings->get( 'enabled_locales', array( 'en_GB' ) );
		$default_locale  = (string) $this->settings->get( 'default_locale', 'en_GB' );

		// Always ensure default locale (English) is present in enabled locales.
		if ( ! in_array( $default_locale, $enabled_locales, true ) ) {
			array_unshift( $enabled_locales, $default_locale );
		}

		$matched = $this->match_locale( $query_lang, $enabled_locales );

		if ( null !== $matched ) {
			$cookie_options = array(
				'expires'  => time() + ( 30 * DAY_IN_SECONDS ),
				'path'     => defined( 'COOKIEPATH' ) ? (string) COOKIEPATH : '/',
				'domain'   => defined( 'COOKIE_DOMAIN' ) ? (string) COOKIE_DOMAIN : '',
				'secure'   => is_ssl(),
				'httponly' => true,
				'samesite' => 'Lax',
			);
			setcookie( SettingsService::COOKIE_NAME, $matched, $cookie_options );
		}
	}

	/**
	 * Match user input code against list of enabled locales.
	 *
	 * @param string        $input Raw code (e.g. 'fr', 'fr_fr', 'fr_FR').
	 * @param array<string> $enabled_locales Enabled locale identifiers.
	 * @return string|null
	 */
	public function match_locale( string $input, array $enabled_locales ): ?string {
		$clean_input = strtolower( str_replace( '-', '_', trim( $input ) ) );

		// Exact case-insensitive match on full locale.
		foreach ( $enabled_locales as $loc ) {
			if ( strtolower( $loc ) === $clean_input ) {
				return $loc;
			}
		}

		// Language prefix or country match in both directions (e.g. 'zh' matches 'zh_CN', 'en' or 'gb' matches 'en_GB').
		$input_prefix = strtolower( (string) strtok( $clean_input, '_' ) );
		foreach ( $enabled_locales as $loc ) {
			$loc_clean = strtolower( $loc );
			$parts     = explode( '_', $loc_clean );
			$loc_lang  = $parts[0];
			$loc_code  = $parts[1] ?? '';

			if ( $loc_lang === $clean_input || $loc_lang === $input_prefix ) {
				return $loc;
			}
			if ( ! empty( $loc_code ) && ( $loc_code === $clean_input || $loc_code === $input_prefix ) ) {
				return $loc;
			}
		}

		return null;
	}

	/**
	 * Detect best matching locale from HTTP Accept-Language string.
	 *
	 * @param string        $header Raw Accept-Language string.
	 * @param array<string> $enabled_locales Enabled locales.
	 * @return string|null
	 */
	private function detect_browser_locale( string $header, array $enabled_locales ): ?string {
		$languages = explode( ',', $header );
		foreach ( $languages as $lang_entry ) {
			$parts = explode( ';', $lang_entry );
			$code  = trim( $parts[0] );
			if ( empty( $code ) ) {
				continue;
			}
			$match = $this->match_locale( $code, $enabled_locales );
			if ( null !== $match ) {
				return $match;
			}
		}
		return null;
	}

	/**
	 * Extract two-character ISO language code from locale string.
	 *
	 * @param string|null $locale Full locale or null for active locale.
	 * @return string
	 */
	public function get_language_code( ?string $locale = null ): string {
		$loc   = $locale ?? $this->get_current_locale();
		$parts = explode( '_', $loc );
		return strtolower( $parts[0] );
	}

	/**
	 * Determine if current or specified locale is Right-To-Left (RTL).
	 *
	 * @param string|null $locale Full locale or null for active locale.
	 * @return bool
	 */
	public function is_rtl( ?string $locale = null ): bool {
		$loc       = $locale ?? $this->get_current_locale();
		$supported = $this->settings->get_supported_locales();

		return isset( $supported[ $loc ]['dir'] ) && 'rtl' === $supported[ $loc ]['dir'];
	}

	/**
	 * Force set current locale in memory (useful for testing or sub-query switching).
	 *
	 * @param string|null $locale Locale string or null to reset.
	 * @return void
	 */
	public function set_current_locale( ?string $locale ): void {
		$this->current_locale = $locale;
	}
}

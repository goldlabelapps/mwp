<?php
/**
 * Modern WordPress Lingua Switcher Service.
 *
 * Renders high-assurance accessible language switchers for the front-end with semantic HTML5 and WCAG 2.2 AA compliance.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

use ModernWordPress\Lingua\Plugin;

/**
 * Class SwitcherService
 */
final class SwitcherService {

	/**
	 * Shortcode identifier.
	 */
	public const SHORTCODE_TAG = 'mwp_lingua_switcher';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Settings service reference.
	 *
	 * @var SettingsService
	 */
	private SettingsService $settings;

	/**
	 * Locale service reference.
	 *
	 * @var LocaleService
	 */
	private LocaleService $locale;

	/**
	 * Translation service reference.
	 *
	 * @var TranslationService
	 */
	private TranslationService $translations;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings     = SettingsService::get_instance();
		$this->locale       = LocaleService::get_instance();
		$this->translations = TranslationService::get_instance();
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
	 * Register hooks with WordPress lifecycle.
	 *
	 * @return void
	 */
	public function register(): void {
		if ( function_exists( 'add_shortcode' ) ) {
			\add_shortcode( self::SHORTCODE_TAG, array( $this, 'render_shortcode' ) );
		}

		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_frontend_assets' ) );
		\add_action( 'wp_footer', array( $this, 'render_footer_switcher' ), 20 );
	}

	/**
	 * Enqueue front-end switcher styles.
	 *
	 * @return void
	 */
	public function enqueue_frontend_assets(): void {
		if ( function_exists( 'wp_enqueue_style' ) && function_exists( 'plugins_url' ) ) {
			$css_url = \plugins_url( 'assets/css/switcher.css', dirname( __DIR__, 2 ) . '/mwp-lingua.php' );
			\wp_enqueue_style(
				'mwp-lingua-switcher',
				$css_url,
				array(),
				Plugin::get_version()
			);
		}
	}

	/**
	 * Render switcher shortcode callback.
	 *
	 * @param array<string, mixed>|string $atts Shortcode attributes.
	 * @return string
	 */
	public function render_shortcode( mixed $atts = array() ): string {
		$parsed = is_array( $atts ) ? $atts : array();
		return $this->render_switcher( $parsed );
	}

	/**
	 * Render footer language switcher if configured.
	 *
	 * @return void
	 */
	public function render_footer_switcher(): void {
		if ( ! $this->settings->get( 'show_switcher_in_footer' ) ) {
			return;
		}

		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Output is properly escaped inside render_switcher.
		echo $this->render_switcher( array( 'class' => 'mwp-lingua-footer-switcher' ) );
	}

	/**
	 * Retrieve prepared switcher items with URLs and active state.
	 *
	 * @return array<int, array{locale: string, label: string, native: string, flag: string, flag_url: string|null, code: string, url: string, is_current: bool}>
	 */
	public function get_switcher_items(): array {
		$enabled_locales = $this->settings->get( 'enabled_locales', array( 'en_GB' ) );
		$supported       = $this->settings->get_supported_locales();
		$current_locale  = $this->locale->get_current_locale();
		$default_locale  = (string) $this->settings->get( 'default_locale', 'en_GB' );

		// English (default baseline) is always one of the available options.
		if ( ! in_array( $default_locale, $enabled_locales, true ) ) {
			array_unshift( $enabled_locales, $default_locale );
		}

		// Check if singular post with translation map.
		$current_post_id   = function_exists( 'is_singular' ) && \is_singular() && function_exists( 'get_the_ID' ) ? (int) \get_the_ID() : 0;
		$post_translations = $current_post_id > 0 ? $this->translations->get_translations( $current_post_id ) : array();

		$current_url = '';
		if ( ! empty( $_SERVER['REQUEST_URI'] ) && function_exists( 'home_url' ) ) {
			$raw_uri      = sanitize_text_field( wp_unslash( $_SERVER['REQUEST_URI'] ) );
			$parsed_path  = (string) wp_parse_url( $raw_uri, PHP_URL_PATH );
			$parsed_query = (string) wp_parse_url( $raw_uri, PHP_URL_QUERY );
			$clean_url    = \home_url( $parsed_path );
			if ( ! empty( $parsed_query ) ) {
				$query_args = array();
				parse_str( $parsed_query, $query_args );
				unset( $query_args['lang'] );
				if ( ! empty( $query_args ) && function_exists( 'add_query_arg' ) ) {
					$clean_url = \add_query_arg( $query_args, $clean_url );
				}
			}
			$current_url = $clean_url;
		}

		$items = array();

		foreach ( $enabled_locales as $loc ) {
			$meta = $supported[ $loc ] ?? array(
				'label'  => $loc,
				'native' => $loc,
				'flag'   => '🌐',
				'code'   => substr( $loc, 0, 2 ),
				'dir'    => 'ltr',
			);

			$target_url = '';

			// If specific published post translation exists, direct to that permalink.
			if ( ! empty( $post_translations[ $loc ] ) && function_exists( 'get_permalink' ) && function_exists( 'get_post_status' ) ) {
				$status = \get_post_status( $post_translations[ $loc ] );
				if ( 'publish' === $status ) {
					$permalink = \get_permalink( $post_translations[ $loc ] );
					if ( ! empty( $permalink ) ) {
						$target_url = (string) $permalink;
					}
				}
			}

			// Otherwise build localized URL from current URL.
			if ( empty( $target_url ) ) {
				$target_url = ! empty( $current_url ) ? $current_url : ( function_exists( 'home_url' ) ? \home_url( '/' ) : '/' );
			}

			// Ensure explicit language parameter is always attached so clicking any flag reliably switches locale and updates session cookies.
			if ( function_exists( 'add_query_arg' ) ) {
				$target_url = \add_query_arg( 'lang', strtolower( $meta['code'] ), $target_url );
			} else {
				$separator   = str_contains( $target_url, '?' ) ? '&' : '?';
				$target_url .= $separator . 'lang=' . rawurlencode( strtolower( $meta['code'] ) );
			}

			$items[] = array(
				'locale'     => $loc,
				'label'      => $meta['label'],
				'native'     => $meta['native'],
				'flag'       => $meta['flag'],
				'flag_url'   => $this->settings->get_flag_svg_url( $loc ),
				'code'       => $meta['code'],
				'url'        => $target_url,
				'is_current' => ( $loc === $current_locale ),
			);
		}

		return $items;
	}

	/**
	 * Render HTML language switcher widget.
	 *
	 * @param array<string, mixed> $args Display arguments.
	 * @return string
	 */
	public function render_switcher( array $args = array() ): string {
		$items = $this->get_switcher_items();
		if ( count( $items ) <= 1 ) {
			return '';
		}

		$extra_class = ! empty( $args['class'] ) ? sanitize_html_class( (string) $args['class'] ) : '';
		$show_labels = ! empty( $args['show_labels'] );

		$html  = '<nav class="mwp-lingua-switcher ' . esc_attr( $extra_class ) . '" aria-label="' . esc_attr__( 'Language Switcher', 'mwp-lingua' ) . '">';
		$html .= '<ul class="mwp-lingua-list mwp-lingua-toggle-group" role="list">';

		foreach ( $items as $item ) {
			$active_class = $item['is_current'] ? ' is-active' : '';
			$active_attr  = $item['is_current'] ? ' aria-current="page"' : '';

			$flag_markup = ! empty( $item['flag_url'] )
				? sprintf( '<img src="%s" alt="" class="mwp-lingua-flag-img mwp-lingua-flag-icon" width="24" height="24" aria-hidden="true" />', esc_url( $item['flag_url'] ) )
				: sprintf( '<span class="mwp-lingua-flag" aria-hidden="true">%s</span>', esc_html( $item['flag'] ) );

			// Prevent duplicate labels such as "English (UK) (English (UK))".
			$display_title = ( $item['label'] === $item['native'] )
				? $item['native']
				: sprintf( '%s (%s)', $item['label'], $item['native'] );

			$sr_text = $item['is_current']
				? sprintf( /* translators: %s: Language name */ esc_html__( '%s (Current language)', 'mwp-lingua' ), $display_title )
				: sprintf( /* translators: %s: Language name */ esc_html__( 'Switch language to %s', 'mwp-lingua' ), $display_title );

			$label_markup = $show_labels ? sprintf( ' <span class="mwp-lingua-name">%s</span>', esc_html( $item['native'] ) ) : '';

			$html .= '<li class="mwp-lingua-item">';
			$html .= sprintf(
				'<a href="%s" hreflang="%s" lang="%s" class="mwp-lingua-toggle-btn%s"%s title="%s" aria-label="%s">%s%s<span class="mwp-lingua-sr-only">%s</span></a>',
				esc_url( $item['url'] ),
				esc_attr( strtolower( str_replace( '_', '-', $item['locale'] ) ) ),
				esc_attr( $item['code'] ),
				esc_attr( $active_class ),
				$active_attr,
				esc_attr( $display_title ),
				esc_attr( $display_title ),
				$flag_markup,
				$label_markup,
				esc_html( $sr_text )
			);
			$html .= '</li>';
		}

		$html .= '</ul>';
		$html .= '</nav>';

		return $html;
	}
}

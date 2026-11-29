<?php
/**
 * Modern WordPress Lingua Page Translation Service.
 *
 * Implements the Server-Side DOM Translation Pipeline, intercepting full-page HTML output
 * to translate visible text and accessibility attributes while protecting code and syntax.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

use DOMDocument;
use DOMXPath;

/**
 * Class PageTranslationService
 */
final class PageTranslationService {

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
	 * Engine service reference.
	 *
	 * @var EngineService
	 */
	private EngineService $engine;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings = SettingsService::get_instance();
		$this->locale   = LocaleService::get_instance();
		$this->engine   = EngineService::get_instance();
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
	 * Register output buffering hook with WordPress lifecycle.
	 *
	 * @return void
	 */
	public function register(): void {
		if ( function_exists( 'add_filter' ) ) {
			\add_filter( 'template_include', array( $this, 'intercept_template_output' ), 99 );
		}
	}

	/**
	 * Intercept template include to start output buffering for non-default locales.
	 *
	 * @param string $template Template path.
	 * @return string
	 */
	public function intercept_template_output( string $template ): string {
		if ( ! $this->should_translate_request() ) {
			return $template;
		}

		ob_start( array( $this, 'filter_page_html' ) );
		return $template;
	}

	/**
	 * Determine whether the current request is eligible for full-page DOM translation.
	 *
	 * @return bool
	 */
	public function should_translate_request(): bool {
		// Do not translate in administrative or background contexts.
		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return false;
		}
		if (
			( function_exists( 'wp_doing_ajax' ) && \wp_doing_ajax() )
			|| ( function_exists( 'wp_doing_cron' ) && \wp_doing_cron() )
			|| ( defined( 'REST_REQUEST' ) && REST_REQUEST )
		) {
			return false;
		}
		if ( function_exists( 'is_feed' ) && \is_feed() ) {
			return false;
		}

		// Check settings flag.
		if ( ! $this->settings->get( 'enable_full_page_translation', true ) ) {
			return false;
		}

		// Only translate when current session locale differs from default.
		$current_locale = $this->locale->get_current_locale();
		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );

		return $current_locale !== $default_locale;
	}

	/**
	 * Output buffer callback filtering the complete HTML response.
	 *
	 * @param string $html Rendered HTML content.
	 * @return string
	 */
	public function filter_page_html( string $html ): string {
		if ( '' === trim( $html ) ) {
			return $html;
		}

		// Ensure content is actually HTML.
		if ( false === stripos( $html, '<html' ) && false === stripos( $html, '<!DOCTYPE' ) ) {
			return $html;
		}

		$current_locale = $this->locale->get_current_locale();
		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );

		return $this->translate_html( $html, $current_locale, $default_locale );
	}

	/**
	 * Transform full HTML document by translating visible text and accessibility attributes.
	 *
	 * @param string $html           Source HTML document.
	 * @param string $target_locale  Target locale (e.g. 'zh_CN', 'cy').
	 * @param string $source_locale  Source locale (default 'en_GB').
	 * @return string
	 */
	public function translate_html( string $html, string $target_locale, string $source_locale = 'en_GB' ): string {
		if ( ! class_exists( 'DOMDocument' ) || ! class_exists( 'DOMXPath' ) ) {
			return $html;
		}

		$dom = new DOMDocument();
		libxml_use_internal_errors( true );

		// Preserve UTF-8 multibyte characters cleanly.
		$encoded = mb_encode_numericentity( $html, array( 0x80, 0x10FFFF, 0, 0x1FFFFF ), 'UTF-8' );
		$loaded  = $dom->loadHTML( $encoded, LIBXML_HTML_NODEFDTD );
		libxml_clear_errors();

		if ( ! $loaded ) {
			return $html;
		}

		$xpath = new DOMXPath( $dom );

		// 1. Gather all candidate text nodes, strictly excluding code, pre, script, style, svg, and textarea.
		$text_query = '//text()[not(ancestor::script) and not(ancestor::style) and not(ancestor::code) and not(ancestor::pre) and not(ancestor::svg) and not(ancestor::textarea)]';
		$text_nodes = $xpath->query( $text_query );

		$strings_to_translate = array();

		// phpcs:disable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOMDocument text nodes and attributes expose camelCase $nodeValue.
		if ( false !== $text_nodes ) {
			foreach ( $text_nodes as $node ) {
				$trimmed = trim( $node->nodeValue );
				if ( '' !== $trimmed && ! is_numeric( $trimmed ) && strlen( $trimmed ) > 1 ) {
					$strings_to_translate[] = $trimmed;
				}
			}
		}

		// 2. Gather accessibility attributes (aria-label, title, placeholder).
		$attr_query = '//@aria-label | //@title | //@placeholder';
		$attr_nodes = $xpath->query( $attr_query );

		if ( false !== $attr_nodes ) {
			foreach ( $attr_nodes as $attr ) {
				$trimmed = trim( $attr->nodeValue );
				if ( '' !== $trimmed && ! is_numeric( $trimmed ) && strlen( $trimmed ) > 1 ) {
					$strings_to_translate[] = $trimmed;
				}
			}
		}

		// 3. Resolve batch translations through EngineService (which leverages DictionaryService first).
		$translations = $this->engine->translate_batch( $strings_to_translate, $target_locale, $source_locale );
		if ( empty( $translations ) ) {
			return $html;
		}

		// Sort translations by string length descending to avoid partial prefix collisions.
		uksort(
			$translations,
			static function ( string $a, string $b ): int {
				return strlen( $b ) <=> strlen( $a );
			}
		);

		// 4. Substitute text nodes.
		if ( false !== $text_nodes ) {
			foreach ( $text_nodes as $node ) {
				$val        = $node->nodeValue;
				$trimmed    = trim( $val );
				$normalized = str_replace(
					array( '’', '‘', '“', '”', '…', '&amp;' ),
					array( "'", "'", '"', '"', '...', '&' ),
					$trimmed
				);

				if ( isset( $translations[ $trimmed ] ) ) {
					$node->nodeValue = str_replace( $trimmed, $translations[ $trimmed ], $val );
				} elseif ( isset( $translations[ $normalized ] ) ) {
					$node->nodeValue = str_replace( $trimmed, $translations[ $normalized ], $val );
				} else {
					// Check for substring phrase replacements.
					foreach ( $translations as $source => $replacement ) {
						if ( '' !== $source && false !== strpos( $node->nodeValue, $source ) ) {
							$node->nodeValue = str_replace( $source, $replacement, $node->nodeValue );
						}
					}
				}
			}
		}

		// 5. Substitute accessibility attributes.
		if ( false !== $attr_nodes ) {
			foreach ( $attr_nodes as $attr ) {
				$trimmed    = trim( $attr->nodeValue );
				$normalized = str_replace(
					array( '’', '‘', '“', '”', '…', '&amp;' ),
					array( "'", "'", '"', '"', '...', '&' ),
					$trimmed
				);

				if ( isset( $translations[ $trimmed ] ) ) {
					$attr->nodeValue = $translations[ $trimmed ];
				} elseif ( isset( $translations[ $normalized ] ) ) {
					$attr->nodeValue = $translations[ $normalized ];
				}
			}
		}
		// phpcs:enable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase

		// 6. Update root <html lang="..."> attribute and directionality.
		$html_nodes = $xpath->query( '//html' );
		if ( false !== $html_nodes && $html_nodes->length > 0 ) {
			$html_elem = $html_nodes->item( 0 );
			if ( $html_elem instanceof \DOMElement ) {
				$lang_code = strtolower( str_replace( '_', '-', $target_locale ) );
				$html_elem->setAttribute( 'lang', $lang_code );
				if ( $this->locale->is_rtl( $target_locale ) ) {
					$html_elem->setAttribute( 'dir', 'rtl' );
				}
			}
		}

		$output = $dom->saveHTML();
		if ( false === $output ) {
			return $html;
		}

		$decoded = mb_decode_numericentity( $output, array( 0x80, 0x10FFFF, 0, 0x1FFFFF ), 'UTF-8' );

		// Decode character entities (such as &eacute;, &copy;) while preserving essential HTML markup delimiters.
		return (string) preg_replace_callback(
			'/&([a-zA-Z0-9]+);/',
			static function ( array $matches ): string {
				$entity = $matches[0];
				if ( in_array( $entity, array( '&amp;', '&lt;', '&gt;', '&quot;', '&#039;', '&apos;' ), true ) ) {
					return $entity;
				}
				return html_entity_decode( $entity, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
			},
			$decoded
		);
	}
}

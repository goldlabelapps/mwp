<?php
/**
 * Modern WordPress Lingua Dictionary Service.
 *
 * Manages static and dynamic translation dictionaries for fast in-memory text resolution.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

/**
 * Class DictionaryService
 */
final class DictionaryService {

	/**
	 * Transient key prefix for dynamic dictionary storage.
	 */
	public const TRANSIENT_PREFIX = 'mwp_lingua_dict_';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * In-memory dictionary cache indexed by locale.
	 *
	 * @var array<string, array<string, string>>
	 */
	private array $dictionaries = array();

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
	 * Resolve normalized locale code.
	 *
	 * @param string $locale Raw locale or language code.
	 * @return string Normalized locale key.
	 */
	public function normalize_locale( string $locale ): string {
		$clean = strtolower( str_replace( '-', '_', trim( $locale ) ) );
		if ( 'zh' === $clean || 'zh_cn' === $clean ) {
			return 'zh_CN';
		}
		if ( 'cy' === $clean || 'cy_gb' === $clean ) {
			return 'cy';
		}
		if ( 'en' === $clean || 'en_gb' === $clean ) {
			return 'en_GB';
		}
		if ( 'ar' === $clean || 'ar_sa' === $clean || 'ar_ae' === $clean || 'ar_eg' === $clean ) {
			return 'ar';
		}
		return $locale;
	}

	/**
	 * Load dictionary for a specific locale into memory.
	 *
	 * @param string $locale Target locale.
	 * @return array<string, string>
	 */
	public function get_dictionary( string $locale ): array {
		$norm = $this->normalize_locale( $locale );
		if ( isset( $this->dictionaries[ $norm ] ) ) {
			return $this->dictionaries[ $norm ];
		}

		$entries = array();

		// 1. Load pre-bundled static JSON dictionary if available.
		$file_candidates = array(
			$norm . '.json',
			strtolower( $norm ) . '.json',
			strtok( $norm, '_' ) . '.json',
		);

		$base_dir = dirname( __DIR__, 2 ) . '/assets/dictionaries/';

		foreach ( $file_candidates as $candidate ) {
			$file_path = $base_dir . $candidate;
			if ( file_exists( $file_path ) ) {
				// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local file reading.
				$json = file_get_contents( $file_path );
				if ( false !== $json ) {
					$data = json_decode( $json, true );
					if ( is_array( $data ) && isset( $data['translations'] ) && is_array( $data['translations'] ) ) {
						foreach ( $data['translations'] as $source => $translated ) {
							if ( is_string( $source ) && is_string( $translated ) ) {
								$entries[ trim( $source ) ] = trim( $translated );
							}
						}
					}
				}
				break;
			}
		}

		// 2. Load dynamic translations from WordPress transient or option.
		if ( function_exists( 'get_transient' ) ) {
			$dynamic = \get_transient( self::TRANSIENT_PREFIX . $norm );
			if ( is_array( $dynamic ) ) {
				foreach ( $dynamic as $source => $translated ) {
					if ( is_string( $source ) && is_string( $translated ) ) {
						$entries[ trim( $source ) ] = trim( $translated );
					}
				}
			}
		}

		$this->dictionaries[ $norm ] = $entries;
		return $this->dictionaries[ $norm ];
	}

	/**
	 * Translate a single source text segment.
	 *
	 * @param string $text Source text string.
	 * @param string $locale Target locale.
	 * @return string|null Translated string if found, null otherwise.
	 */
	public function translate( string $text, string $locale ): ?string {
		$trimmed = trim( $text );
		if ( '' === $trimmed ) {
			return $text;
		}

		$dict = $this->get_dictionary( $locale );
		if ( isset( $dict[ $trimmed ] ) ) {
			return $dict[ $trimmed ];
		}

		// Check typography normalisation (curly apostrophes, smart quotes, ellipsis, HTML ampersands).
		$normalized = str_replace(
			array( '’', '‘', '“', '”', '…', '&amp;' ),
			array( "'", "'", '"', '"', '...', '&' ),
			$trimmed
		);

		return $dict[ $normalized ] ?? null;
	}

	/**
	 * Check if a translation exists in the dictionary.
	 *
	 * @param string $text Source text.
	 * @param string $locale Target locale.
	 * @return bool
	 */
	public function has_translation( string $text, string $locale ): bool {
		$trimmed = trim( $text );
		if ( '' === $trimmed ) {
			return false;
		}

		$dict = $this->get_dictionary( $locale );
		if ( isset( $dict[ $trimmed ] ) ) {
			return true;
		}

		$normalized = str_replace(
			array( '’', '‘', '“', '”', '…', '&amp;' ),
			array( "'", "'", '"', '"', '...', '&' ),
			$trimmed
		);

		return isset( $dict[ $normalized ] );
	}

	/**
	 * Persist a dynamic translation for a given string and locale.
	 *
	 * @param string $source_text Source text.
	 * @param string $translated_text Translated text.
	 * @param string $locale Target locale.
	 * @return void
	 */
	public function set_translation( string $source_text, string $translated_text, string $locale ): void {
		$norm          = $this->normalize_locale( $locale );
		$trimmed_src   = trim( $source_text );
		$trimmed_trans = trim( $translated_text );

		if ( '' === $trimmed_src || '' === $trimmed_trans ) {
			return;
		}

		$dict                        = $this->get_dictionary( $norm );
		$dict[ $trimmed_src ]        = $trimmed_trans;
		$this->dictionaries[ $norm ] = $dict;

		if ( function_exists( 'set_transient' ) ) {
			\set_transient( self::TRANSIENT_PREFIX . $norm, $dict, 30 * DAY_IN_SECONDS );
		}
	}

	/**
	 * Export merged static and dynamic dictionary to asset file.
	 *
	 * Sorts keys alphabetically and writes formatted JSON to assets/dictionaries/<locale>.json.
	 *
	 * @param string $locale Target locale.
	 * @return bool True on success, false on failure.
	 */
	public function export_dictionary_file( string $locale ): bool {
		$norm     = $this->normalize_locale( $locale );
		$entries  = $this->get_dictionary( $norm );
		$base_dir = dirname( __DIR__, 2 ) . '/assets/dictionaries/';

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_mkdir -- Local dictionary directory verification.
		if ( ! is_dir( $base_dir ) && ! mkdir( $base_dir, 0755, true ) && ! is_dir( $base_dir ) ) {
			return false;
		}

		$file_path = $base_dir . $norm . '.json';
		ksort( $entries, SORT_NATURAL | SORT_FLAG_CASE );

		$label = 'cy' === $norm ? 'Welsh' : ( 'zh_CN' === $norm ? 'Simplified Chinese' : ( 'ar' === $norm ? 'Arabic' : $norm ) );

		$data = array(
			'locale'       => $norm,
			'label'        => $label,
			'translations' => $entries,
		);

		$json = wp_json_encode( $data );
		if ( false === $json ) {
			return false;
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_file_put_contents -- Local dictionary export.
		return false !== file_put_contents( $file_path, $json . "\n" );
	}

	/**
	 * Clear in-memory dictionary cache.
	 *
	 * @param string|null $locale Optional locale to clear, or null for all.
	 * @return void
	 */
	public function clear_cache( ?string $locale = null ): void {
		if ( null !== $locale ) {
			$norm = $this->normalize_locale( $locale );
			unset( $this->dictionaries[ $norm ] );
		} else {
			$this->dictionaries = array();
		}
	}
}

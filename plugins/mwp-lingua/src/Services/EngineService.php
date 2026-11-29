<?php
/**
 * Modern WordPress Lingua Translation Engine Service.
 *
 * Provides a pluggable translation adapter interface supporting dictionary lookup,
 * external API integration (Gemini, Google Cloud Translation), and batch dispatch.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

/**
 * Class EngineService
 */
final class EngineService {

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Dictionary service reference.
	 *
	 * @var DictionaryService
	 */
	private DictionaryService $dictionary;

	/**
	 * Custom driver callback.
	 *
	 * @var callable|null
	 */
	private $custom_driver = null;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->dictionary = DictionaryService::get_instance();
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
	 * Assign custom translation driver (useful for tests or API integrations).
	 *
	 * @param callable|null $driver Callback with signature: function(array $texts, string $target, string $source): array.
	 * @return void
	 */
	public function set_driver( ?callable $driver ): void {
		$this->custom_driver = $driver;
	}

	/**
	 * Translate a batch of text segments.
	 *
	 * Checks DictionaryService first. For any missing strings, dispatches to custom driver
	 * or WordPress filter hook `mwp_lingua_translate_batch`.
	 *
	 * @param array<int, string> $texts Array of text strings to translate.
	 * @param string             $target_locale Target locale (e.g. 'zh_CN', 'cy').
	 * @param string             $source_locale Source locale (default 'en_GB').
	 * @return array<string, string> Map of source_text => translated_text.
	 */
	public function translate_batch( array $texts, string $target_locale, string $source_locale = 'en_GB' ): array {
		$results = array();
		$missing = array();

		// 1. Resolve from DictionaryService.
		foreach ( $texts as $text ) {
			$trimmed = trim( $text );
			if ( '' === $trimmed ) {
				continue;
			}

			$cached = $this->dictionary->translate( $trimmed, $target_locale );
			if ( null !== $cached ) {
				$results[ $trimmed ] = $cached;
			} else {
				$missing[] = $trimmed;
			}
		}

		$missing = array_unique( $missing );
		if ( empty( $missing ) ) {
			return $results;
		}

		// 2. Dispatch to custom driver if registered.
		$translated_missing = array();
		if ( null !== $this->custom_driver ) {
			$driver_results = call_user_func( $this->custom_driver, $missing, $target_locale, $source_locale );
			if ( is_array( $driver_results ) ) {
				$translated_missing = $driver_results;
			}
		}

		// 3. Dispatch to WordPress filter hook.
		if ( empty( $translated_missing ) && function_exists( 'apply_filters' ) ) {
			/**
			 * Filter batch translations via external AI / API.
			 *
			 * @param array<string, string> $translated_missing Map of source => translation.
			 * @param array<int, string>    $missing            Array of untranslated text strings.
			 * @param string                $target_locale      Target locale.
			 * @param string                $source_locale      Source locale.
			 */
			$filtered = \apply_filters( 'mwp_lingua_translate_batch', array(), $missing, $target_locale, $source_locale );
			$translated_missing = $filtered;
		}

		// 4. Save newly resolved translations into DictionaryService cache.
		foreach ( $translated_missing as $src => $trans ) {
			if ( is_string( $src ) && is_string( $trans ) && '' !== trim( $trans ) ) {
				$this->dictionary->set_translation( $src, $trans, $target_locale );
				$results[ $src ] = $trans;
			}
		}

		return $results;
	}
}

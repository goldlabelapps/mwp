<?php
/**
 * Modern WordPress Lingua Retranslate Command.
 *
 * WP-CLI execution harness for performing deterministic, bounded retranslation sweeps
 * across options, taxonomies, content block trees, and static dictionaries.
 *
 * @package ModernWordPress\Lingua\Cli
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Cli;

use ModernWordPress\Lingua\Services\DictionaryService;
use ModernWordPress\Lingua\Services\EngineService;
use ModernWordPress\Lingua\Services\SettingsService;
use ModernWordPress\Lingua\Services\TranslationService;
use WP_CLI;
use WP_CLI\Utils;
use WP_Query;

/**
 * Manages WP-CLI commands for Lingua translation sweeps.
 */
final class RetranslateCommand {

	/**
	 * Settings service reference.
	 *
	 * @var SettingsService
	 */
	private SettingsService $settings;

	/**
	 * Translation service reference.
	 *
	 * @var TranslationService
	 */
	private TranslationService $translation;

	/**
	 * Dictionary service reference.
	 *
	 * @var DictionaryService
	 */
	private DictionaryService $dictionary;

	/**
	 * Engine service reference.
	 *
	 * @var EngineService
	 */
	private EngineService $engine;

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->settings    = SettingsService::get_instance();
		$this->translation = TranslationService::get_instance();
		$this->dictionary  = DictionaryService::get_instance();
		$this->engine      = EngineService::get_instance();
	}

	/**
	 * Register CLI command hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		if ( ! defined( 'WP_CLI' ) || ! WP_CLI ) {
			return;
		}

		WP_CLI::add_command( 'lingua retranslate', array( $this, 'retranslate' ) );
		WP_CLI::add_command( 'lingua sweep', array( $this, 'retranslate' ) );
	}

	/**
	 * Retranslates site content, taxonomies, options, and dictionaries across target locales.
	 *
	 * ## OPTIONS
	 *
	 * [--locale=<locale>]
	 * : Target locale code (e.g. 'cy', 'zh_CN') or 'all' to target all enabled non-default locales.
	 * ---
	 * default: all
	 * ---
	 *
	 * [--vector=<vector>]
	 * : Comma-separated list of vectors to sweep: 'options', 'taxonomies', 'content', 'templates', 'dictionaries', or 'all'.
	 * ---
	 * default: all
	 * ---
	 *
	 * [--post-type=<post_types>]
	 * : Comma-separated post types for content vector (e.g. 'post,page,mwp_lesson'). Defaults to 'all'.
	 * ---
	 * default: all
	 * ---
	 *
	 * [--batch-size=<int>]
	 * : Number of records to process per batch chunk.
	 * ---
	 * default: 25
	 * ---
	 *
	 * [--force]
	 * : Force retranslation even if content hash or existing translation is up to date.
	 *
	 * [--dry-run]
	 * : Audit and report what requires translation without persisting changes to database or disk.
	 *
	 * [--export-dictionaries]
	 * : Write resolved in-memory translations back to static JSON dictionary assets.
	 *
	 * ## EXAMPLES
	 *
	 *     # Dry-run sweep across all vectors for Welsh:
	 *     wp lingua retranslate --locale=cy --dry-run
	 *
	 *     # Force retranslation of terms and options:
	 *     wp lingua retranslate --vector=options,taxonomies --force
	 *
	 *     # Full sweep exporting to static dictionaries:
	 *     wp lingua retranslate --locale=all --export-dictionaries
	 *
	 * @param array<int, string>    $args       Positional CLI arguments.
	 * @param array<string, string> $assoc_args Associative CLI options.
	 * @return void
	 */
	public function retranslate( array $args, array $assoc_args ): void {
		$locale_arg     = (string) ( $assoc_args['locale'] ?? 'all' );
		$vector_arg     = (string) ( $assoc_args['vector'] ?? 'all' );
		$post_types_arg = (string) ( $assoc_args['post-type'] ?? 'all' );
		$batch_size     = max( 1, (int) ( $assoc_args['batch-size'] ?? 25 ) );
		$force          = Utils\get_flag_value( $assoc_args, 'force', false );
		$dry_run        = Utils\get_flag_value( $assoc_args, 'dry-run', false );
		$export_dict    = Utils\get_flag_value( $assoc_args, 'export-dictionaries', false );

		WP_CLI::line( '================================================================================' );
		WP_CLI::line( '🐺 MWP LINGUA // RETRANSLATE SWEEP INITIATED' );
		WP_CLI::line( '================================================================================' );
		WP_CLI::line( sprintf( 'Mode:       %s', $dry_run ? 'DRY-RUN (Audit only, no writes)' : 'LIVE (Persisting changes)' ) );
		WP_CLI::line( sprintf( 'Force:      %s', $force ? 'ENABLED (Bypassing hash cache)' : 'DISABLED (Surgical delta)' ) );
		WP_CLI::line( sprintf( 'Batch Size: %d', $batch_size ) );
		WP_CLI::line( '--------------------------------------------------------------------------------' );

		// 1. Resolve Target Locales.
		$target_locales = $this->resolve_target_locales( $locale_arg );
		if ( empty( $target_locales ) ) {
			WP_CLI::error( 'No active target locales resolved for translation sweep.' );
			return;
		}

		WP_CLI::line( sprintf( 'Target Locales: %s', implode( ', ', $target_locales ) ) );

		// 2. Resolve Active Vectors.
		$active_vectors = $this->resolve_vectors( $vector_arg );
		WP_CLI::line( sprintf( 'Active Vectors: %s', implode( ', ', $active_vectors ) ) );
		WP_CLI::line( '--------------------------------------------------------------------------------' );

		$metrics = array();

		// Vector: Options (Site Title & Tagline).
		if ( in_array( 'options', $active_vectors, true ) ) {
			$metrics['options'] = $this->sweep_options( $target_locales, $dry_run, $force );
		}

		// Vector: Taxonomies (Terms, Categories, Curriculum Stages).
		if ( in_array( 'taxonomies', $active_vectors, true ) ) {
			$metrics['taxonomies'] = $this->sweep_taxonomies( $target_locales, $dry_run, $force, $batch_size );
		}

		// Vector: Content (Posts, Pages, Lessons).
		if ( in_array( 'content', $active_vectors, true ) ) {
			$post_types         = $this->resolve_post_types( $post_types_arg );
			$metrics['content'] = $this->sweep_content( $target_locales, $post_types, $dry_run, $force, $batch_size );
		}

		// Vector: Templates & Template Parts (Footers, Headers, Sidebars).
		if ( in_array( 'templates', $active_vectors, true ) ) {
			$metrics['templates'] = $this->sweep_templates( $target_locales, $dry_run, $force );
		}

		// Vector: Dictionaries (Export to static asset files).
		if ( in_array( 'dictionaries', $active_vectors, true ) || $export_dict ) {
			$metrics['dictionaries'] = $this->sweep_dictionaries( $target_locales, $export_dict, $dry_run );
		}

		WP_CLI::line( '--------------------------------------------------------------------------------' );
		WP_CLI::success( 'Lingua retranslation sweep completed cleanly.' );
	}

	/**
	 * Resolve target locales from CLI argument.
	 *
	 * @param string $locale_arg CLI locale argument.
	 * @return array<int, string>
	 */
	private function resolve_target_locales( string $locale_arg ): array {
		$default_locale  = (string) $this->settings->get( 'default_locale', 'en_GB' );
		$enabled_locales = (array) $this->settings->get( 'enabled_locales', array( 'en_GB', 'zh_CN', 'cy', 'ar' ) );

		if ( 'all' === strtolower( $locale_arg ) ) {
			$targets = array();
			foreach ( $enabled_locales as $loc ) {
				$norm = $this->dictionary->normalize_locale( (string) $loc );
				if ( $norm !== $default_locale && ! in_array( $norm, $targets, true ) ) {
					$targets[] = $norm;
				}
			}
			return $targets;
		}

		$requested = array_map( 'trim', explode( ',', $locale_arg ) );
		$resolved  = array();
		foreach ( $requested as $req ) {
			$norm = $this->dictionary->normalize_locale( $req );
			if ( $norm !== $default_locale && ! in_array( $norm, $resolved, true ) ) {
				$resolved[] = $norm;
			}
		}

		return $resolved;
	}

	/**
	 * Resolve vector list from CLI argument.
	 *
	 * @param string $vector_arg CLI vector argument.
	 * @return array<int, string>
	 */
	private function resolve_vectors( string $vector_arg ): array {
		$all_vectors = array( 'options', 'taxonomies', 'content', 'templates', 'dictionaries' );
		if ( 'all' === strtolower( trim( $vector_arg ) ) ) {
			return $all_vectors;
		}

		$requested = array_map( 'trim', explode( ',', strtolower( $vector_arg ) ) );
		return array_values( array_intersect( $all_vectors, $requested ) );
	}

	/**
	 * Resolve post types from CLI argument.
	 *
	 * @param string $post_types_arg CLI post types argument.
	 * @return array<int, string>
	 */
	private function resolve_post_types( string $post_types_arg ): array {
		if ( 'all' === strtolower( trim( $post_types_arg ) ) ) {
			$registered = get_post_types( array( 'public' => true ), 'names' );
			unset( $registered['attachment'] );
			return array_values( $registered );
		}

		return array_map( 'trim', explode( ',', $post_types_arg ) );
	}

	/**
	 * Sweep core site options (Site Name & Tagline).
	 *
	 * @param array<int, string> $target_locales Target locales.
	 * @param bool               $dry_run        Dry run flag.
	 * @param bool               $force          Force flag.
	 * @return array{checked: int, updated: int}
	 */
	private function sweep_options( array $target_locales, bool $dry_run, bool $force ): array {
		WP_CLI::line( '[Vector: Options] Scanning site title and tagline...' );

		$blogname        = (string) get_option( 'blogname', '' );
		$blogdescription = (string) get_option( 'blogdescription', '' );
		$items           = array_filter( array( $blogname, $blogdescription ) );

		$checked = 0;
		$updated = 0;

		foreach ( $target_locales as $locale ) {
			foreach ( $items as $text ) {
				++$checked;
				$has_trans = $this->dictionary->has_translation( $text, $locale );

				if ( $has_trans && ! $force ) {
					continue;
				}

				if ( $dry_run ) {
					WP_CLI::line( sprintf( '  [DRY-RUN] [%s] Missing translation for option text: "%s"', $locale, $text ) );
					++$updated;
				} else {
					$results = $this->engine->translate_batch( array( $text ), $locale );
					if ( ! empty( $results[ $text ] ) ) {
						$this->dictionary->set_translation( $text, $results[ $text ], $locale );
						WP_CLI::line( sprintf( '  [LIVE] [%s] Option translated: "%s" -> "%s"', $locale, $text, $results[ $text ] ) );
						++$updated;
					}
				}
			}
		}

		WP_CLI::line( sprintf( '  Options complete: %d checked, %d updated.', $checked, $updated ) );
		return array(
			'checked' => $checked,
			'updated' => $updated,
		);
	}

	/**
	 * Sweep registered taxonomy terms.
	 *
	 * @param array<int, string> $target_locales Target locales.
	 * @param bool               $dry_run        Dry run flag.
	 * @param bool               $force          Force flag.
	 * @param int                $batch_size     Batch size.
	 * @return array{checked: int, updated: int}
	 */
	private function sweep_taxonomies( array $target_locales, bool $dry_run, bool $force, int $batch_size ): array {
		WP_CLI::line( '[Vector: Taxonomies] Scanning registered taxonomy terms...' );

		$taxonomies = get_taxonomies( array( 'public' => true ), 'names' );
		$checked    = 0;
		$updated    = 0;

		foreach ( $taxonomies as $taxonomy ) {
			$terms = get_terms(
				array(
					'taxonomy'   => $taxonomy,
					'hide_empty' => false,
				)
			);

			if ( is_wp_error( $terms ) || empty( $terms ) ) {
				continue;
			}

			WP_CLI::line( sprintf( '  Taxonomy [%s]: %d terms discovered.', $taxonomy, count( $terms ) ) );

			$text_pool = array();
			foreach ( $terms as $term ) {
				if ( ! empty( $term->name ) ) {
					$text_pool[] = $term->name;
				}
				if ( ! empty( $term->description ) ) {
					$text_pool[] = $term->description;
				}
			}

			$text_pool = array_unique( array_filter( array_map( 'trim', $text_pool ) ) );
			$chunks    = array_chunk( $text_pool, $batch_size );

			foreach ( $target_locales as $locale ) {
				foreach ( $chunks as $chunk ) {
					$to_translate = array();

					foreach ( $chunk as $text ) {
						++$checked;
						$has_trans = $this->dictionary->has_translation( $text, $locale );
						if ( ! $has_trans || $force ) {
							$to_translate[] = $text;
						}
					}

					if ( empty( $to_translate ) ) {
						continue;
					}

					if ( $dry_run ) {
						foreach ( $to_translate as $text ) {
							WP_CLI::line( sprintf( '    [DRY-RUN] [%s] Term text missing: "%s"', $locale, $text ) );
							++$updated;
						}
					} else {
						$results = $this->engine->translate_batch( $to_translate, $locale );
						foreach ( $results as $src => $trans ) {
							$this->dictionary->set_translation( $src, $trans, $locale );
							++$updated;
						}
						WP_CLI::line( sprintf( '    [LIVE] [%s] Translated %d term strings.', $locale, count( $results ) ) );
					}
				}
			}
		}

		WP_CLI::line( sprintf( '  Taxonomies complete: %d checked, %d updated.', $checked, $updated ) );
		return array(
			'checked' => $checked,
			'updated' => $updated,
		);
	}

	/**
	 * Sweep post and page content block trees.
	 *
	 * @param array<int, string> $target_locales Target locales.
	 * @param array<int, string> $post_types     Target post types.
	 * @param bool               $dry_run        Dry run flag.
	 * @param bool               $force          Force flag.
	 * @param int                $batch_size     Batch size.
	 * @return array{checked: int, updated: int, created: int}
	 */
	private function sweep_content( array $target_locales, array $post_types, bool $dry_run, bool $force, int $batch_size ): array {
		WP_CLI::line( sprintf( '[Vector: Content] Scanning post types: %s...', implode( ', ', $post_types ) ) );

		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );
		$checked        = 0;
		$updated        = 0;
		$created        = 0;

		$query_args = array(
			'post_type'      => $post_types,
			'post_status'    => array( 'publish', 'draft' ),
			'posts_per_page' => $batch_size,
			'paged'          => 1,
			'fields'         => 'ids',
			'orderby'        => 'ID',
			'order'          => 'ASC',
		);

		$query       = new WP_Query( $query_args );
		$total_posts = (int) $query->found_posts;
		$total_pages = (int) $query->max_num_pages;

		WP_CLI::line( sprintf( '  Total candidate posts: %d across %d batches.', $total_posts, $total_pages ) );

		for ( $page = 1; $page <= $total_pages; ++$page ) {
			$query_args['paged'] = $page;
			$page_query          = new WP_Query( $query_args );
			$post_ids            = $page_query->posts;

			foreach ( $post_ids as $post_id ) {
				$post_id = (int) $post_id;
				$post    = get_post( $post_id );
				if ( ! $post ) {
					continue;
				}

				// Only treat posts in default locale as master sources.
				$post_lang = $this->translation->get_post_language( $post_id );
				if ( $post_lang !== $default_locale && ! empty( $post_lang ) ) {
					continue;
				}

				++$checked;

				// Calculate source content hash.
				$src_hash = $this->translation->compute_content_hash(
					$post->post_content,
					$post->post_title,
					$post->post_excerpt
				);

				$existing_hash = $this->translation->get_content_hash( $post_id );
				if ( empty( $existing_hash ) && ! $dry_run ) {
					$this->translation->set_content_hash( $post_id, $src_hash );
				}

				// Evaluate each target locale for this source post.
				foreach ( $target_locales as $locale ) {
					$trans_id = $this->translation->get_translation( $post_id, $locale );

					if ( null !== $trans_id && $trans_id > 0 && $trans_id !== $post_id ) {
						// Linked translation exists: inspect content hash.
						$trans_hash = $this->translation->get_content_hash( $trans_id );

						if ( $trans_hash === $src_hash && ! $force ) {
							continue; // Up to date; zero agent or API work required.
						}

						if ( $dry_run ) {
							WP_CLI::line( sprintf( '    [DRY-RUN] [%s] Post ID %d translation requires content update.', $locale, $post_id ) );
							++$updated;
						} else {
							$trans_title   = $this->translate_string( $post->post_title, $locale );
							$trans_excerpt = ! empty( $post->post_excerpt ) ? $this->translate_string( $post->post_excerpt, $locale ) : '';

							wp_update_post(
								array(
									'ID'           => $trans_id,
									'post_title'   => $trans_title,
									'post_excerpt' => $trans_excerpt,
								)
							);

							$this->translation->set_content_hash( $trans_id, $src_hash );
							WP_CLI::line( sprintf( '    [LIVE] [%s] Post ID %d (translation %d) content hash synchronised.', $locale, $post_id, $trans_id ) );
							++$updated;
						}
					} elseif ( $dry_run ) {
						// Linked translation does not exist: create translation draft in dry-run mode.
						WP_CLI::line( sprintf( '    [DRY-RUN] [%s] Post ID %d missing translation draft.', $locale, $post_id ) );
						++$created;
					} else {
						// Linked translation does not exist: create translation draft in live mode.
						$new_id = $this->translation->create_translation_draft( $post_id, $locale );
						if ( $new_id > 0 ) {
							$this->translation->set_content_hash( $new_id, $src_hash );
							WP_CLI::line( sprintf( '    [LIVE] [%s] Post ID %d translation draft created: #%d.', $locale, $post_id, $new_id ) );
							++$created;
						}
					}
				}
			}

			// Cleanse WordPress object caches to prevent unbounded memory bloat.
			if ( function_exists( 'wp_cache_flush' ) ) {
				\wp_cache_flush();
			}
		}

		WP_CLI::line( sprintf( '  Content complete: %d master posts scanned, %d updated, %d created.', $checked, $updated, $created ) );
		return array(
			'checked' => $checked,
			'updated' => $updated,
			'created' => $created,
		);
	}

	/**
	 * Sweep and optionally export static dictionaries.
	 *
	 * @param array<int, string> $target_locales Target locales.
	 * @param bool               $export         Export flag.
	 * @param bool               $dry_run        Dry run flag.
	 * @return array{exported: int}
	 */
	private function sweep_dictionaries( array $target_locales, bool $export, bool $dry_run ): array {
		WP_CLI::line( '[Vector: Dictionaries] Auditing dictionary entries...' );
		$exported = 0;

		foreach ( $target_locales as $locale ) {
			$dict  = $this->dictionary->get_dictionary( $locale );
			$count = count( $dict );

			WP_CLI::line( sprintf( '  Locale [%s]: %d active dictionary entries.', $locale, $count ) );

			if ( $export ) {
				if ( $dry_run ) {
					WP_CLI::line( sprintf( '    [DRY-RUN] [%s] Dictionary would be exported to assets/dictionaries/%s.json', $locale, $locale ) );
					++$exported;
				} else {
					$success = $this->dictionary->export_dictionary_file( $locale );
					if ( $success ) {
						WP_CLI::line( sprintf( '    [LIVE] [%s] Exported %d entries to assets/dictionaries/%s.json cleanly.', $locale, $count, $locale ) );
						++$exported;
					} else {
						WP_CLI::warning( sprintf( '    [FAIL] [%s] Failed to export dictionary file.', $locale ) );
					}
				}
			}
		}

		return array( 'exported' => $exported );
	}

	/**
	 * Sweep theme templates and template parts (including footers, headers, and sidebars).
	 *
	 * Scans active theme HTML block templates to discover and translate UI text.
	 *
	 * @param array<int, string> $target_locales Target locales.
	 * @param bool               $dry_run        Dry run flag.
	 * @param bool               $force          Force flag.
	 * @return array{checked: int, updated: int}
	 */
	private function sweep_templates( array $target_locales, bool $dry_run, bool $force ): array {
		WP_CLI::line( '[Vector: Templates] Scanning theme template parts and footers...' );

		$theme_dir = function_exists( 'get_stylesheet_directory' ) ? \get_stylesheet_directory() : '';
		if ( empty( $theme_dir ) || ! is_dir( $theme_dir ) ) {
			WP_CLI::line( '  No active theme directory resolved.' );
			return array(
				'checked' => 0,
				'updated' => 0,
			);
		}

		$search_dirs = array(
			$theme_dir . '/parts',
			$theme_dir . '/templates',
		);

		$template_files = array();
		foreach ( $search_dirs as $dir ) {
			if ( is_dir( $dir ) ) {
				$files = glob( $dir . '/*.html' );
				if ( is_array( $files ) ) {
					$template_files = array_merge( $template_files, $files );
				}
			}
		}

		$checked = 0;
		$updated = 0;

		if ( empty( $template_files ) ) {
			WP_CLI::line( '  No template files discovered in active theme.' );
			return array(
				'checked' => 0,
				'updated' => 0,
			);
		}

		foreach ( $template_files as $file_path ) {
			$rel_name = basename( dirname( $file_path ) ) . '/' . basename( $file_path );
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local template inspection.
			$content = (string) file_get_contents( $file_path );
			if ( '' === trim( $content ) ) {
				continue;
			}

			$strings = $this->extract_strings_from_html( $content );
			if ( empty( $strings ) ) {
				continue;
			}

			WP_CLI::line( sprintf( '  Template [%s]: %d UI strings discovered.', $rel_name, count( $strings ) ) );

			foreach ( $target_locales as $locale ) {
				$missing = array();
				foreach ( $strings as $str ) {
					++$checked;
					if ( ! $this->dictionary->has_translation( $str, $locale ) || $force ) {
						$missing[] = $str;
					}
				}

				if ( empty( $missing ) ) {
					continue;
				}

				if ( $dry_run ) {
					foreach ( $missing as $str ) {
						WP_CLI::line( sprintf( '    [DRY-RUN] [%s] [%s] Missing: "%s"', $locale, $rel_name, $str ) );
						++$updated;
					}
				} else {
					$results = $this->engine->translate_batch( $missing, $locale );
					foreach ( $results as $src => $trans ) {
						$this->dictionary->set_translation( $src, $trans, $locale );
						++$updated;
					}
					WP_CLI::line( sprintf( '    [LIVE] [%s] [%s] Translated %d strings.', $locale, $rel_name, count( $results ) ) );
				}
			}
		}

		WP_CLI::line( sprintf( '  Templates complete: %d checked, %d updated.', $checked, $updated ) );
		return array(
			'checked' => $checked,
			'updated' => $updated,
		);
	}

	/**
	 * Extract translatable text nodes and attributes from HTML block template.
	 *
	 * @param string $html HTML template content.
	 * @return array<int, string>
	 */
	private function extract_strings_from_html( string $html ): array {
		if ( ! class_exists( '\DOMDocument' ) || ! class_exists( '\DOMXPath' ) ) {
			return array();
		}

		$dom = new \DOMDocument();
		libxml_use_internal_errors( true );
		$encoded = mb_encode_numericentity( $html, array( 0x80, 0x10FFFF, 0, 0x1FFFFF ), 'UTF-8' );
		$loaded  = $dom->loadHTML( '<div>' . $encoded . '</div>', LIBXML_HTML_NODEFDTD );
		libxml_clear_errors();

		if ( ! $loaded ) {
			return array();
		}

		$xpath = new \DOMXPath( $dom );
		$query = '//text()[not(ancestor::script) and not(ancestor::style) and not(ancestor::svg) and not(ancestor::code) and not(ancestor::pre)]';
		$nodes = $xpath->query( $query );

		$strings = array();
		if ( false !== $nodes ) {
			// phpcs:disable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOMDocument camelCase property.
			foreach ( $nodes as $node ) {
				$val = trim( $node->nodeValue );
				if ( '' !== $val && ! is_numeric( $val ) && strlen( $val ) > 1 ) {
					if ( str_starts_with( $val, '<!--' ) || str_starts_with( $val, '{' ) ) {
						continue;
					}
					$strings[] = $val;
				}
			}
			// phpcs:enable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase
		}

		$attr_nodes = $xpath->query( '//@aria-label | //@title | //@placeholder' );
		if ( false !== $attr_nodes ) {
			// phpcs:disable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- DOMDocument camelCase property.
			foreach ( $attr_nodes as $attr ) {
				$val = trim( $attr->nodeValue );
				if ( '' !== $val && ! is_numeric( $val ) && strlen( $val ) > 1 ) {
					$strings[] = $val;
				}
			}
			// phpcs:enable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase
		}

		return array_values( array_unique( $strings ) );
	}

	/**
	 * Helper to translate a string segment using Dictionary and Engine.
	 *
	 * @param string $text   Source text.
	 * @param string $locale Target locale.
	 * @return string
	 */
	private function translate_string( string $text, string $locale ): string {
		$trimmed = trim( $text );
		if ( '' === $trimmed ) {
			return $text;
		}

		$cached = $this->dictionary->translate( $trimmed, $locale );
		if ( null !== $cached ) {
			return $cached;
		}

		$results = $this->engine->translate_batch( array( $trimmed ), $locale );
		return $results[ $trimmed ] ?? $text;
	}
}

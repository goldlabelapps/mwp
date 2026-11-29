<?php
/**
 * Modern WordPress Lingua Translation Service.
 *
 * Manages translation group associations between posts, content translation metadata, and hreflang injection.
 *
 * @package ModernWordPress\Lingua\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Services;

/**
 * Class TranslationService
 */
final class TranslationService {

	/**
	 * Post meta key for post locale.
	 */
	public const META_LANG = '_mwp_lingua_lang';

	/**
	 * Post meta key for translation group identifier.
	 */
	public const META_GROUP = '_mwp_lingua_group';

	/**
	 * Post meta key for original source post.
	 */
	public const META_SOURCE = '_mwp_lingua_source_id';

	/**
	 * Post meta key for content source hash.
	 */
	public const META_HASH = '_mwp_lingua_src_hash';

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
	 * Dictionary service reference.
	 *
	 * @var DictionaryService
	 */
	private DictionaryService $dictionary;

	/**
	 * Cached check for whether published posts exist in the given locale.
	 *
	 * @var array<string, bool>
	 */
	private array $published_translations_cache = array();

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings   = SettingsService::get_instance();
		$this->locale     = LocaleService::get_instance();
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
	 * Register hooks with WordPress lifecycle.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'wp_head', array( $this, 'inject_hreflang_tags' ), 2 );
		\add_action( 'save_post', array( $this, 'handle_save_post' ), 10, 2 );
		\add_action( 'pre_get_posts', array( $this, 'filter_posts_by_locale' ) );
		\add_filter( 'option_blogname', array( $this, 'filter_blogname' ), 10, 1 );
		\add_filter( 'option_blogdescription', array( $this, 'filter_blogdescription' ), 10, 1 );
		\add_filter( 'bloginfo', array( $this, 'filter_bloginfo' ), 10, 2 );
	}

	/**
	 * Retrieve post language or return default configured locale.
	 *
	 * @param int $post_id Post ID.
	 * @return string
	 */
	public function get_post_language( int $post_id ): string {
		if ( function_exists( 'get_post_meta' ) ) {
			$lang = (string) \get_post_meta( $post_id, self::META_LANG, true );
			if ( ! empty( $lang ) ) {
				return $lang;
			}
		}

		return (string) $this->settings->get( 'default_locale', 'en_GB' );
	}

	/**
	 * Assign language locale to post.
	 *
	 * @param int    $post_id Post ID.
	 * @param string $locale  Locale code.
	 * @return bool
	 */
	public function set_post_language( int $post_id, string $locale ): bool {
		if ( ! function_exists( 'update_post_meta' ) ) {
			return false;
		}

		$enabled = $this->settings->get( 'enabled_locales', array( 'en_GB' ) );
		$matched = $this->locale->match_locale( $locale, $enabled );
		$valid   = $matched ?? (string) $this->settings->get( 'default_locale', 'en_GB' );

		$this->clear_cache();
		return (bool) \update_post_meta( $post_id, self::META_LANG, $valid );
	}

	/**
	 * Retrieve translation group identifier for post.
	 *
	 * @param int $post_id Post ID.
	 * @return string|null
	 */
	public function get_translation_group( int $post_id ): ?string {
		if ( ! function_exists( 'get_post_meta' ) ) {
			return null;
		}

		$group = (string) \get_post_meta( $post_id, self::META_GROUP, true );
		return ! empty( $group ) ? $group : null;
	}

	/**
	 * Assign or generate a translation group for a post.
	 *
	 * @param int         $post_id Post ID.
	 * @param string|null $group   Group ID or null to generate unique UUID.
	 * @return string
	 */
	public function ensure_translation_group( int $post_id, ?string $group = null ): string {
		$existing = $this->get_translation_group( $post_id );
		if ( null !== $existing && null === $group ) {
			return $existing;
		}

		$group_id = ! empty( $group ) ? $group : $this->generate_group_id( $post_id );
		if ( function_exists( 'update_post_meta' ) ) {
			\update_post_meta( $post_id, self::META_GROUP, $group_id );
		}

		return $group_id;
	}

	/**
	 * Generate deterministic unique group identifier.
	 *
	 * @param int $seed_id Seed post ID.
	 * @return string
	 */
	public function generate_group_id( int $seed_id ): string {
		return sprintf( 'grp_%d_%s', $seed_id, wp_generate_password( 8, false, false ) );
	}

	/**
	 * Retrieve all translations in the group for a post.
	 *
	 * Returns array mapping locale => post_id (e.g. ['en_GB' => 10, 'fr_FR' => 24]).
	 *
	 * @param int $post_id Post ID.
	 * @return array<string, int>
	 */
	public function get_translations( int $post_id ): array {
		$group = $this->get_translation_group( $post_id );
		if ( null === $group ) {
			$post_lang = $this->get_post_language( $post_id );
			return array( $post_lang => $post_id );
		}

		global $wpdb;

		if ( isset( $wpdb ) && is_object( $wpdb ) && method_exists( $wpdb, 'prepare' ) && method_exists( $wpdb, 'get_results' ) ) {
			// Zero raw SQL queries invariant: strictly use $wpdb->prepare().
			$sql = $wpdb->prepare(
				"SELECT p.ID, pm_lang.meta_value AS lang
				 FROM {$wpdb->posts} p
				 INNER JOIN {$wpdb->postmeta} pm_grp ON p.ID = pm_grp.post_id AND pm_grp.meta_key = %s
				 INNER JOIN {$wpdb->postmeta} pm_lang ON p.ID = pm_lang.post_id AND pm_lang.meta_key = %s
				 WHERE pm_grp.meta_value = %s
				   AND p.post_status NOT IN ('trash', 'auto-draft')",
				self::META_GROUP,
				self::META_LANG,
				$group
			);

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared
			$results = $wpdb->get_results( $sql, ARRAY_A );
			if ( is_array( $results ) && ! empty( $results ) ) {
				$translations = array();
				foreach ( $results as $row ) {
					if ( isset( $row['lang'], $row['ID'] ) ) {
						$translations[ (string) $row['lang'] ] = (int) $row['ID'];
					}
				}
				if ( ! empty( $translations ) ) {
					return $translations;
				}
			}
		}

		// Fallback for isolated unit tests or single post.
		$post_lang = $this->get_post_language( $post_id );
		return array( $post_lang => $post_id );
	}

	/**
	 * Retrieve the translated post ID for a target locale.
	 *
	 * @param int    $post_id       Source post ID.
	 * @param string $target_locale Target locale (e.g. 'fr_FR').
	 * @return int|null
	 */
	public function get_translation( int $post_id, string $target_locale ): ?int {
		$translations = $this->get_translations( $post_id );
		return $translations[ $target_locale ] ?? null;
	}

	/**
	 * Link two posts into the same translation group.
	 *
	 * @param int    $source_post_id Source post ID.
	 * @param int    $target_post_id Target post ID.
	 * @param string $target_locale  Target locale.
	 * @return void
	 */
	public function link_posts( int $source_post_id, int $target_post_id, string $target_locale ): void {
		$group_id = $this->ensure_translation_group( $source_post_id );

		$this->ensure_translation_group( $target_post_id, $group_id );
		$this->set_post_language( $target_post_id, $target_locale );

		if ( function_exists( 'update_post_meta' ) ) {
			\update_post_meta( $target_post_id, self::META_SOURCE, $source_post_id );
		}
	}

	/**
	 * Compute deterministic SHA-256 fingerprint of content, title, and excerpt.
	 *
	 * @param string $content Post content.
	 * @param string $title   Post title.
	 * @param string $excerpt Post excerpt.
	 * @return string SHA-256 hash.
	 */
	public function compute_content_hash( string $content, string $title = '', string $excerpt = '' ): string {
		return hash( 'sha256', trim( $title ) . '::' . trim( $excerpt ) . '::' . trim( $content ) );
	}

	/**
	 * Retrieve stored content source hash for a post.
	 *
	 * @param int $post_id Post ID.
	 * @return string|null
	 */
	public function get_content_hash( int $post_id ): ?string {
		if ( function_exists( 'get_post_meta' ) ) {
			$hash = (string) \get_post_meta( $post_id, self::META_HASH, true );
			return ! empty( $hash ) ? $hash : null;
		}
		return null;
	}

	/**
	 * Persist content source hash for a post.
	 *
	 * @param int    $post_id Post ID.
	 * @param string $hash    Content hash.
	 * @return bool
	 */
	public function set_content_hash( int $post_id, string $hash ): bool {
		if ( function_exists( 'update_post_meta' ) ) {
			return (bool) \update_post_meta( $post_id, self::META_HASH, $hash );
		}
		return false;
	}

	/**
	 * Create a new draft post as a translation of a source post.
	 *
	 * @param int    $source_post_id Source post ID.
	 * @param string $target_locale  Target locale code.
	 * @return int Created draft post ID, or 0 on failure.
	 */
	public function create_translation_draft( int $source_post_id, string $target_locale ): int {
		if ( ! function_exists( 'get_post' ) || ! function_exists( 'wp_insert_post' ) ) {
			return 0;
		}

		$source = \get_post( $source_post_id );
		if ( ! $source ) {
			return 0;
		}

		$supported = $this->settings->get_supported_locales();
		$native    = $supported[ $target_locale ]['native'] ?? $target_locale;

		$title = sprintf( '[%s] %s', $native, $source->post_title );

		$new_post_args = array(
			'post_title'   => $title,
			'post_content' => $source->post_content,
			'post_excerpt' => $source->post_excerpt,
			'post_status'  => 'draft',
			'post_type'    => $source->post_type,
			'post_author'  => (int) $source->post_author,
		);

		$new_id = (int) \wp_insert_post( $new_post_args );
		if ( $new_id > 0 ) {
			$this->link_posts( $source_post_id, $new_id, $target_locale );
		}

		return $new_id;
	}

	/**
	 * Automatically inject hreflang and alternate links into HTML head.
	 *
	 * @return void
	 */
	public function inject_hreflang_tags(): void {
		if ( ! $this->settings->get( 'auto_hreflang' ) ) {
			return;
		}

		if ( ! function_exists( 'is_singular' ) || ! \is_singular() ) {
			return;
		}

		$current_id = function_exists( 'get_the_ID' ) ? (int) \get_the_ID() : 0;
		if ( $current_id <= 0 ) {
			return;
		}

		$translations   = $this->get_translations( $current_id );
		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );
		$default_url    = null;

		echo "\n<!-- MWP Lingua: Alternate Language Metadata -->\n";

		foreach ( $translations as $locale => $post_id ) {
			$permalink = function_exists( 'get_permalink' ) ? \get_permalink( $post_id ) : '';
			if ( empty( $permalink ) ) {
				continue;
			}

			// Format hreflang code, e.g. en-gb or fr.
			$hreflang = strtolower( str_replace( '_', '-', $locale ) );

			printf(
				"<link rel=\"alternate\" hreflang=\"%s\" href=\"%s\" />\n",
				esc_attr( $hreflang ),
				esc_url( (string) $permalink )
			);

			if ( $locale === $default_locale ) {
				$default_url = (string) $permalink;
			}
		}

		// Inject x-default alternate.
		if ( ! empty( $default_url ) ) {
			printf(
				"<link rel=\"alternate\" hreflang=\"x-default\" href=\"%s\" />\n",
				esc_url( $default_url )
			);
		}
	}

	/**
	 * Save post hook handler for updating language and group.
	 *
	 * @param int           $post_id Post ID.
	 * @param \WP_Post|null $post    Post object.
	 * @return void
	 */
	public function handle_save_post( int $post_id, ?\WP_Post $post = null ): void { // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}

		// Verify nonce if submitted via admin meta box.
		// phpcs:ignore WordPress.Security.NonceVerification.Missing
		if ( ! isset( $_POST['mwp_lingua_meta_nonce'] ) ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Missing
		$nonce = sanitize_text_field( wp_unslash( (string) $_POST['mwp_lingua_meta_nonce'] ) );
		if ( ! function_exists( 'wp_verify_nonce' ) || ! \wp_verify_nonce( $nonce, 'mwp_lingua_save_post_' . $post_id ) ) {
			return;
		}

		if ( function_exists( 'current_user_can' ) && ! \current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		// Save language.
		// phpcs:ignore WordPress.Security.NonceVerification.Missing
		if ( isset( $_POST['mwp_lingua_lang'] ) ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Missing
			$lang = sanitize_text_field( wp_unslash( (string) $_POST['mwp_lingua_lang'] ) );
			$this->set_post_language( $post_id, $lang );
		}

		// Ensure group.
		$this->ensure_translation_group( $post_id );
	}

	/**
	 * Filter blogname option to return localised site name when applicable.
	 *
	 * Protects administration contexts and returns untranslated baseline if locale matches default.
	 *
	 * @param mixed $value Incoming blogname option value.
	 * @return mixed Localised or original site name.
	 */
	public function filter_blogname( mixed $value ): mixed {
		if ( ! is_string( $value ) || '' === trim( $value ) ) {
			return $value;
		}

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return $value;
		}

		$current_locale = $this->locale->get_current_locale();
		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );

		if ( $current_locale === $default_locale ) {
			return $value;
		}

		$translated = $this->dictionary->translate( $value, $current_locale );
		return ! empty( $translated ) ? $translated : $value;
	}

	/**
	 * Filter blogdescription option to return localised tagline when applicable.
	 *
	 * Protects administration contexts and returns untranslated baseline if locale matches default.
	 *
	 * @param mixed $value Incoming blogdescription option value.
	 * @return mixed Localised or original tagline.
	 */
	public function filter_blogdescription( mixed $value ): mixed {
		if ( ! is_string( $value ) || '' === trim( $value ) ) {
			return $value;
		}

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return $value;
		}

		$current_locale = $this->locale->get_current_locale();
		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );

		if ( $current_locale === $default_locale ) {
			return $value;
		}

		$translated = $this->dictionary->translate( $value, $current_locale );
		return ! empty( $translated ) ? $translated : $value;
	}

	/**
	 * Filter get_bloginfo output for site name and description.
	 *
	 * @param string $output Filtered bloginfo string.
	 * @param string $show   Requested bloginfo key.
	 * @return string
	 */
	public function filter_bloginfo( string $output, string $show ): string {
		if ( 'name' === $show ) {
			$filtered = $this->filter_blogname( $output );
			return is_string( $filtered ) ? $filtered : $output;
		}

		if ( 'description' === $show ) {
			$filtered = $this->filter_blogdescription( $output );
			return is_string( $filtered ) ? $filtered : $output;
		}

		return $output;
	}

	/**
	 * Reset in-memory translation caches.
	 *
	 * @return void
	 */
	public function clear_cache(): void {
		$this->published_translations_cache = array();
	}

	/**
	 * Determine whether published posts exist in the database for the given locale.
	 *
	 * @param string $locale Locale identifier.
	 * @return bool
	 */
	public function has_published_translations( string $locale ): bool {
		if ( isset( $this->published_translations_cache[ $locale ] ) ) {
			return $this->published_translations_cache[ $locale ];
		}

		global $wpdb;

		if ( isset( $wpdb ) && is_object( $wpdb ) && method_exists( $wpdb, 'prepare' ) && method_exists( $wpdb, 'get_var' ) ) {
			$sql = $wpdb->prepare(
				"SELECT 1 FROM {$wpdb->postmeta} pm
				 INNER JOIN {$wpdb->posts} p ON p.ID = pm.post_id
				 WHERE pm.meta_key = %s AND pm.meta_value = %s
				   AND p.post_status = 'publish'
				 LIMIT 1",
				self::META_LANG,
				$locale
			);

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared
			$has = (bool) $wpdb->get_var( $sql );
			$this->published_translations_cache[ $locale ] = $has;
			return $has;
		}

		// Unit test harness fallback when $wpdb is not available.
		if ( isset( $GLOBALS['wp_post_meta'] ) && is_array( $GLOBALS['wp_post_meta'] ) ) {
			foreach ( $GLOBALS['wp_post_meta'] as $meta ) {
				if ( isset( $meta[ self::META_LANG ] ) && $meta[ self::META_LANG ] === $locale ) {
					$this->published_translations_cache[ $locale ] = true;
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * Filter frontend WordPress post queries by the active session locale.
	 *
	 * Ensures that default locale queries strictly surface default locale (or untagged) content,
	 * preventing dedicated translations from polluting other language archives.
	 *
	 * @param \WP_Query $query WordPress query instance.
	 * @return void
	 */
	public function filter_posts_by_locale( \WP_Query $query ): void {
		// Do not filter administrative requests.
		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return;
		}

		// Do not filter CLI, cron, or background tasks.
		if ( defined( 'WP_CLI' ) && WP_CLI ) {
			return;
		}
		if ( function_exists( 'wp_doing_cron' ) && \wp_doing_cron() ) {
			return;
		}

		// Do not filter singular post queries (post by ID or slug).
		if (
			$query->is_singular()
			|| $query->is_single()
			|| $query->is_page()
			|| ! empty( $query->get( 'p' ) )
			|| ! empty( $query->get( 'name' ) )
			|| ! empty( $query->get( 'page_id' ) )
			|| ! empty( $query->get( 'pagename' ) )
		) {
			return;
		}

		// Do not filter internal WordPress post types (templates, attachments, nav items).
		$post_type = $query->get( 'post_type' );
		if ( ! empty( $post_type ) ) {
			$types          = (array) $post_type;
			$internal_types = array( 'attachment', 'nav_menu_item', 'wp_block', 'wp_template', 'wp_template_part', 'wp_global_styles', 'wp_navigation', 'revision', 'custom_css' );
			if ( empty( array_diff( $types, $internal_types ) ) ) {
				return;
			}
		}

		// Allow queries to explicitly bypass locale filtering if requested.
		if ( false === $query->get( 'mwp_lingua_filter' ) ) {
			return;
		}

		$current_locale = $this->locale->get_current_locale();
		$default_locale = (string) $this->settings->get( 'default_locale', 'en_GB' );

		$meta_query = $query->get( 'meta_query' );
		if ( ! is_array( $meta_query ) ) {
			$meta_query = array();
		}

		if ( $current_locale === $default_locale ) {
			// In default locale (e.g. en_GB), only return default locale posts or untagged posts.
			$meta_query[] = array(
				'relation' => 'OR',
				array(
					'key'     => self::META_LANG,
					'value'   => $default_locale,
					'compare' => '=',
				),
				array(
					'key'     => self::META_LANG,
					'compare' => 'NOT EXISTS',
				),
			);
		} elseif ( $this->has_published_translations( $current_locale ) ) {
			// In non-default locale: filter by locale if dedicated published translations exist.
			$meta_query[] = array(
				'key'     => self::META_LANG,
				'value'   => $current_locale,
				'compare' => '=',
			);
		} else {
			// Fallback to default locale posts for full-page DOM translation.
			$meta_query[] = array(
				'relation' => 'OR',
				array(
					'key'     => self::META_LANG,
					'value'   => $default_locale,
					'compare' => '=',
				),
				array(
					'key'     => self::META_LANG,
					'compare' => 'NOT EXISTS',
				),
			);
		}

		$query->set( 'meta_query', $meta_query );
	}
}

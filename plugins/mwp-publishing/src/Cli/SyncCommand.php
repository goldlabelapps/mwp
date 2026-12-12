<?php
/**
 * WP-CLI Book Library Sync Command.
 *
 * Imports and updates `book` custom post type entries from the Modern Publishing
 * books directory (`library.json`, `book.json`, chapter headings, and Cover.jpg).
 *
 * @package ModernWordPress\Publishing\Cli
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing\Cli;

use ModernWordPress\Publishing\Admin\SettingsController;
use ModernWordPress\Publishing\Services\BookPostTypeService;
use ModernWordPress\Publishing\Services\ChapterPostTypeService;

/**
 * Class SyncCommand
 */
final class SyncCommand {

	/**
	 * Register the WP-CLI command.
	 *
	 * @return void
	 */
	public static function register(): void {
		\WP_CLI::add_command( 'mwp-publishing sync', array( self::class, 'run' ) );
	}

	/**
	 * Execute the library sync.
	 *
	 * ## OPTIONS
	 *
	 * [--books-dir=<path>]
	 * : Path to the books directory containing library.json.
	 *
	 * [--book=<slug>]
	 * : Sync only the specified book slug (also syncs its chapters).
	 *
	 * [--chapters]
	 * : Also sync individual `chapter` posts for each synced book.
	 *
	 * @param array<int, string>    $args       Positional arguments.
	 * @param array<string, string> $assoc_args Associative arguments.
	 * @return void
	 */
	public static function run( array $args, array $assoc_args ): void {
		$options    = \get_option( SettingsController::OPTION_KEY, array() );
		$default    = is_array( $options ) && ! empty( $options['books_path'] )
			? (string) $options['books_path']
			: '/Users/milky/My Drive/GitHub/modern/modern-publishing/books';
		$books_root   = rtrim( (string) ( $assoc_args['books-dir'] ?? $default ), '/' );
		$only_book    = isset( $assoc_args['book'] ) ? \sanitize_title( (string) $assoc_args['book'] ) : '';
		$sync_chapters = isset( $assoc_args['chapters'] ) || '' !== $only_book;

		$library_file = $books_root . '/library.json';
		if ( ! file_exists( $library_file ) ) {
			\WP_CLI::error( sprintf( 'library.json not found at %s', $library_file ) );
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local CLI file read.
		$library = json_decode( (string) file_get_contents( $library_file ), true );
		if ( ! is_array( $library ) || empty( $library['books'] ) || ! is_array( $library['books'] ) ) {
			\WP_CLI::error( 'Invalid library.json structure.' );
		}

		if ( ! function_exists( 'wp_generate_attachment_metadata' ) ) {
			require_once ABSPATH . 'wp-admin/includes/image.php';
			require_once ABSPATH . 'wp-admin/includes/file.php';
			require_once ABSPATH . 'wp-admin/includes/media.php';
		}

		foreach ( $library['books'] as $entry ) {
			if ( ! is_array( $entry ) || empty( $entry['slug'] ) ) {
				continue;
			}

			$slug      = \sanitize_title( (string) $entry['slug'] );
			if ( '' !== $only_book && $slug !== $only_book ) {
				continue;
			}
			$book_dir  = $books_root . '/' . $slug;
			$book_json = $book_dir . '/book.json';
			if ( ! file_exists( $book_json ) ) {
				$matches = glob( $books_root . '/*/' . $slug . '/book.json' );
				if ( is_array( $matches ) && ! empty( $matches[0] ) ) {
					$book_json = $matches[0];
					$book_dir  = dirname( $book_json );
				}
			}

			if ( ! file_exists( $book_json ) ) {
				\WP_CLI::warning( sprintf( 'Skipping %s: book.json not found.', $slug ) );
				continue;
			}

			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local CLI file read.
			$meta = json_decode( (string) file_get_contents( $book_json ), true );
			if ( ! is_array( $meta ) ) {
				\WP_CLI::warning( sprintf( 'Skipping %s: invalid book.json.', $slug ) );
				continue;
			}

			$title       = (string) ( $meta['title'] ?? $entry['title'] ?? $slug );
			$description = (string) ( $meta['description'] ?? '' );
			$content     = '' !== $description
				? sprintf( "<!-- wp:paragraph -->\n<p>%s</p>\n<!-- /wp:paragraph -->", \esc_html( $description ) )
				: '';

			$existing = \get_page_by_path( $slug, OBJECT, BookPostTypeService::POST_TYPE );
			$post_arr = array(
				'post_type'    => BookPostTypeService::POST_TYPE,
				'post_status'  => 'publish',
				'post_title'   => $title,
				'post_name'    => $slug,
				'post_excerpt' => $description,
				'post_content' => $content,
			);

			if ( $existing instanceof \WP_Post ) {
				$post_arr['ID'] = $existing->ID;
				$post_id        = \wp_update_post( $post_arr, true );
			} else {
				$post_id = \wp_insert_post( $post_arr, true );
			}

			if ( \is_wp_error( $post_id ) ) {
				\WP_CLI::warning( sprintf( 'Failed saving %s: %s', $slug, $post_id->get_error_message() ) );
				continue;
			}

			$post_id = (int) $post_id;

			\update_post_meta( $post_id, '_mwp_book_subtitle', (string) ( $meta['subtitle'] ?? $entry['subtitle'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_author', (string) ( $meta['author'] ?? $entry['author'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_publisher', (string) ( $meta['publisher'] ?? $entry['publisher'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_language', (string) ( $meta['language'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_version', (string) ( $meta['version'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_year', (int) ( $meta['year'] ?? 0 ) );
			\update_post_meta( $post_id, '_mwp_book_status', (string) ( $meta['status'] ?? $entry['status'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_scrivener', (string) ( $meta['scrivener'] ?? '' ) );

			$price    = isset( $meta['price'] ) ? (float) $meta['price'] : ( isset( $entry['price'] ) ? (float) $entry['price'] : 0.0 );
			$currency = strtoupper( trim( (string) ( $meta['currency'] ?? $entry['currency'] ?? 'GBP' ) ) );
			if ( '' === $currency ) {
				$currency = 'GBP';
			}
			\update_post_meta( $post_id, '_mwp_book_price', $price );
			\update_post_meta( $post_id, '_mwp_book_currency', $currency );

			if ( ! empty( $meta['preview'] ) || ! empty( $entry['preview'] ) ) {
				\update_post_meta( $post_id, '_mwp_book_preview', '1' );
			} else {
				\delete_post_meta( $post_id, '_mwp_book_preview' );
			}

			$chapters_dir = (string) ( $meta['chaptersDirectory'] ?? 'chapters' );
			\update_post_meta( $post_id, '_mwp_book_chapters_directory', $chapters_dir );

			$amazon_url = (string) ( $meta['amazonUrl'] ?? $entry['amazonUrl'] ?? '' );
			if ( '' !== trim( $amazon_url ) ) {
				\update_post_meta( $post_id, '_mwp_book_amazon_url', \esc_url_raw( $amazon_url ) );
			}

			$repo_url = (string) ( $meta['repo'] ?? $entry['repo'] ?? '' );
			if ( '' !== trim( $repo_url ) ) {
				\update_post_meta( $post_id, '_mwp_book_repo', \esc_url_raw( $repo_url ) );
			}

			$book_icon = trim( (string) ( $meta['icon'] ?? $entry['icon'] ?? '' ) );
			if ( '' !== $book_icon ) {
				if ( preg_match( '#^(https?:)?//#i', $book_icon ) ) {
					\update_post_meta( $post_id, '_mwp_book_icon', \esc_url_raw( $book_icon ) );
				} else {
					$icon_path = $book_dir . '/' . ltrim( $book_icon, '/' );
					if ( file_exists( $icon_path ) ) {
						self::attach_book_icon( $post_id, $slug, $title, $icon_path );
					}
				}
			}

			if ( isset( $meta['zeroCodeBlocks'] ) ) {
				\update_post_meta( $post_id, '_mwp_book_zero_code_blocks', (bool) $meta['zeroCodeBlocks'] );
			} else {
				\delete_post_meta( $post_id, '_mwp_book_zero_code_blocks' );
			}

			$toc = array();
			if ( ! empty( $meta['chapters'] ) && is_array( $meta['chapters'] ) ) {
				foreach ( $meta['chapters'] as $chapter_file ) {
					$chapter_file = (string) $chapter_file;
					if ( false !== stripos( $chapter_file, 'front-matter' ) ) {
						continue;
					}
					$chapter_path = $book_dir . '/' . $chapters_dir . '/' . $chapter_file;
					$chapter_name = self::extract_chapter_title( $chapter_path, $chapter_file );
					if ( 0 === strcasecmp( trim( $chapter_name ), 'Front Matter' ) ) {
						continue;
					}
					$toc[]        = array(
						'file'  => $chapter_file,
						'title' => $chapter_name,
					);
				}
			}
			\update_post_meta( $post_id, '_mwp_book_chapters', (string) \wp_json_encode( $toc ) );

			$author_tag = trim( (string) ( $meta['author'] ?? $entry['author'] ?? '' ) );
			if ( '' !== $author_tag ) {
				\wp_set_post_tags( $post_id, array( $author_tag ), false );
			}

			$category_name = trim( (string) ( $meta['category'] ?? $entry['category'] ?? '' ) );
			if ( '' !== $category_name ) {
				\wp_set_object_terms( $post_id, array( $category_name ), 'category', false );
			}

			$cover_rel  = (string) ( $meta['cover'] ?? 'Images/Cover.jpg' );
			$cover_path = $book_dir . '/' . ltrim( $cover_rel, '/' );
			if ( file_exists( $cover_path ) ) {
				self::attach_cover_image( $post_id, $slug, $title, $cover_path );
			}

			$og_rel = isset( $meta['ogImage'] ) ? trim( (string) $meta['ogImage'] ) : '';
			if ( '' !== $og_rel ) {
				$og_path = $book_dir . '/' . ltrim( $og_rel, '/' );
				if ( file_exists( $og_path ) ) {
					self::attach_og_image( $post_id, $slug, $title, $og_path );
				}
			}

			$interior_pdfs = glob( $book_dir . '/published/pdfs/*Paperback Interior.pdf' );
			if ( is_array( $interior_pdfs ) && ! empty( $interior_pdfs[0] ) && file_exists( $interior_pdfs[0] ) ) {
				self::attach_interior_pdf( $post_id, $slug, $title, $interior_pdfs[0] );
			}

			$epubs = glob( $book_dir . '/published/epubs/*.epub' );
			if ( is_array( $epubs ) && ! empty( $epubs[0] ) && file_exists( $epubs[0] ) ) {
				self::attach_epub( $post_id, $slug, $title, $epubs[0] );
			}

			if ( $sync_chapters && ! empty( $meta['chapters'] ) && is_array( $meta['chapters'] ) ) {
				$synced_count = self::sync_book_chapters( $post_id, $slug, $book_dir, $chapters_dir, $meta );
				\WP_CLI::log( sprintf( 'Synced %d chapter posts for %s', $synced_count, $title ) );
			}

			\WP_CLI::log( sprintf( 'Synced book [%d] %s (%d chapters)', $post_id, $title, count( $toc ) ) );
		}

		\flush_rewrite_rules();
		\WP_CLI::success( 'Book library sync complete.' );
	}

	/**
	 * Extract the first H1 heading from a chapter markdown file.
	 *
	 * @param string $path     Full filesystem path to chapter markdown.
	 * @param string $fallback Fallback filename.
	 * @return string
	 */
	private static function extract_chapter_title( string $path, string $fallback ): string {
		if ( file_exists( $path ) ) {
			$handle = fopen( $path, 'r' );
			if ( false !== $handle ) {
				for ( $i = 0; $i < 25; $i++ ) {
					$line = fgets( $handle );
					if ( false === $line ) {
						break;
					}
					if ( preg_match( '/^#\s+(.+)$/', trim( $line ), $matches ) ) {
						fclose( $handle );
						return trim( $matches[1] );
					}
				}
				fclose( $handle );
			}
		}

		$clean = preg_replace( '/^\d+_/', '', pathinfo( $fallback, PATHINFO_FILENAME ) );
		return ucwords( str_replace( '_', ' ', (string) $clean ) );
	}

	/**
	 * Upload and attach Cover.jpg as the Featured Image if not already attached.
	 *
	 * @param int    $post_id    Book post ID.
	 * @param string $slug       Book slug.
	 * @param string $title      Book title.
	 * @param string $cover_path Filesystem path to Cover.jpg.
	 * @return void
	 */
	private static function attach_cover_image( int $post_id, string $slug, string $title, string $cover_path ): void {
		self::attach_image_for_meta( $post_id, $slug, sprintf( '%s Cover', $title ), $cover_path, 'book-cover', '_thumbnail_id' );
	}

	/**
	 * Upload and attach an Open Graph image to `_mwp_og_image_id` if not already attached.
	 *
	 * @param int    $post_id Book post ID.
	 * @param string $slug    Book slug.
	 * @param string $title   Book title.
	 * @param string $og_path Filesystem path to Open Graph image.
	 * @return void
	 */
	private static function attach_og_image( int $post_id, string $slug, string $title, string $og_path ): void {
		self::attach_image_for_meta( $post_id, $slug, sprintf( '%s Open Graph', $title ), $og_path, 'book-og', '_mwp_og_image_id' );
	}

	/**
	 * Upload and attach the Paperback Interior PDF to `_mwp_book_interior_pdf_id` if not already attached.
	 *
	 * @param int    $post_id  Book post ID.
	 * @param string $slug     Book slug.
	 * @param string $title    Book title.
	 * @param string $pdf_path Filesystem path to the interior PDF.
	 * @return void
	 */
	private static function attach_interior_pdf( int $post_id, string $slug, string $title, string $pdf_path ): void {
		self::attach_image_for_meta( $post_id, $slug, sprintf( '%s Interior PDF', $title ), $pdf_path, 'book-interior', '_mwp_book_interior_pdf_id' );
	}

	/**
	 * Upload and attach the compiled EPUB to `_mwp_book_epub_id` if not already attached.
	 *
	 * @param int    $post_id   Book post ID.
	 * @param string $slug      Book slug.
	 * @param string $title     Book title.
	 * @param string $epub_path Filesystem path to the EPUB file.
	 * @return void
	 */
	private static function attach_epub( int $post_id, string $slug, string $title, string $epub_path ): void {
		self::attach_image_for_meta( $post_id, $slug, sprintf( '%s EPUB', $title ), $epub_path, 'book-epub', '_mwp_book_epub_id' );
	}

	/**
	 * Upload and attach a book icon image and store its URL in `_mwp_book_icon`.
	 *
	 * @param int    $post_id   Book post ID.
	 * @param string $slug      Book slug.
	 * @param string $title     Book title.
	 * @param string $icon_path Filesystem path to the icon image.
	 * @return void
	 */
	private static function attach_book_icon( int $post_id, string $slug, string $title, string $icon_path ): void {
		self::attach_image_for_meta( $post_id, $slug, sprintf( '%s Icon', $title ), $icon_path, 'book-icon', '_mwp_book_icon_id' );
		$attach_id = (int) \get_post_meta( $post_id, '_mwp_book_icon_id', true );
		if ( $attach_id > 0 ) {
			$icon_url = (string) \wp_get_attachment_url( $attach_id );
			if ( '' !== $icon_url ) {
				\update_post_meta( $post_id, '_mwp_book_icon', \esc_url_raw( $icon_url ) );
			}
		}
	}

	/**
	 * Upload and attach an image to a post meta key (`_thumbnail_id` or `_mwp_og_image_id`).
	 *
	 * @param int    $post_id     Post ID.
	 * @param string $slug        Slug suffix for deterministic filename.
	 * @param string $attach_name Attachment post title.
	 * @param string $image_path  Filesystem path to source image.
	 * @param string $prefix      Filename prefix (e.g. `book-cover` or `book-og`).
	 * @param string $meta_key    Target post meta key.
	 * @return void
	 */
	private static function attach_image_for_meta(
		int $post_id,
		string $slug,
		string $attach_name,
		string $image_path,
		string $prefix,
		string $meta_key
	): void {
		$ext         = strtolower( pathinfo( $image_path, PATHINFO_EXTENSION ) );
		$target_stem = sprintf( '%s-%s', $prefix, $slug );
		$target_name = sprintf( '%s.%s', $target_stem, '' !== $ext ? $ext : 'jpg' );
		$existing_id = '_thumbnail_id' === $meta_key
			? (int) \get_post_thumbnail_id( $post_id )
			: (int) \get_post_meta( $post_id, $meta_key, true );

		if ( $existing_id > 0 ) {
			$attached = (string) \get_attached_file( $existing_id );
			if ( '' !== $attached ) {
				$attached_base = basename( $attached );
				$attached_stem = pathinfo( $attached_base, PATHINFO_FILENAME );
				if (
					$attached_base === $target_name
					|| $attached_stem === $target_stem
					|| $attached_stem === $target_stem . '-scaled'
				) {
					return;
				}
			}
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local CLI file read.
		$bits = file_get_contents( $image_path );
		if ( false === $bits ) {
			return;
		}

		$upload = \wp_upload_bits( $target_name, null, $bits );
		if ( ! empty( $upload['error'] ) || empty( $upload['file'] ) ) {
			return;
		}

		$filetype = \wp_check_filetype( $upload['file'], null );
		$attach   = array(
			'post_mime_type' => $filetype['type'] ?? 'image/jpeg',
			'post_title'     => $attach_name,
			'post_content'   => '',
			'post_status'    => 'inherit',
		);

		$attach_id = \wp_insert_attachment( $attach, $upload['file'], $post_id );
		if ( ! \is_wp_error( $attach_id ) && $attach_id > 0 ) {
			$attach_data = \wp_generate_attachment_metadata( $attach_id, $upload['file'] );
			\wp_update_attachment_metadata( $attach_id, $attach_data );
			if ( '_thumbnail_id' === $meta_key ) {
				\set_post_thumbnail( $post_id, $attach_id );
			} else {
				\update_post_meta( $post_id, $meta_key, $attach_id );
			}
		}
	}

	/**
	 * Sync individual `chapter` posts for a book from its markdown files.
	 *
	 * @param int                  $book_id      Parent `book` post ID.
	 * @param string               $book_slug    Book slug.
	 * @param string               $book_dir     Filesystem path to the book directory.
	 * @param string               $chapters_dir Relative chapters directory name.
	 * @param array<string, mixed> $meta         Decoded `book.json` array.
	 * @return int Number of synced chapter posts.
	 */
	private static function sync_book_chapters(
		int $book_id,
		string $book_slug,
		string $book_dir,
		string $chapters_dir,
		array $meta
	): int {
		$chapters_list = isset( $meta['chapters'] ) && is_array( $meta['chapters'] ) ? $meta['chapters'] : array();
		$chapters_meta = isset( $meta['chaptersMeta'] ) && is_array( $meta['chaptersMeta'] ) ? $meta['chaptersMeta'] : array();
		$book_thumb_id = (int) \get_post_thumbnail_id( $book_id );
		$synced        = 0;

		foreach ( $chapters_list as $index => $chapter_file ) {
			$chapter_file = (string) $chapter_file;
			$chapter_path = $book_dir . '/' . $chapters_dir . '/' . $chapter_file;
			if ( ! file_exists( $chapter_path ) ) {
				\WP_CLI::warning( sprintf( 'Chapter file missing for %s: %s', $book_slug, $chapter_file ) );
				continue;
			}

			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local CLI file read.
			$raw_markdown = (string) file_get_contents( $chapter_path );
			$item_meta    = isset( $chapters_meta[ $chapter_file ] ) && is_array( $chapters_meta[ $chapter_file ] )
				? $chapters_meta[ $chapter_file ]
				: array();

			$title     = self::extract_chapter_title( $chapter_path, $chapter_file );
			$order     = isset( $item_meta['order'] ) ? (int) $item_meta['order'] : ( $index + 1 );
			$icon      = isset( $item_meta['icon'] ) ? trim( (string) $item_meta['icon'] ) : '';
			$subheader = isset( $item_meta['subheader'] )
				? trim( (string) $item_meta['subheader'] )
				: self::extract_chapter_subheader( $raw_markdown );

			$blocks_content = self::markdown_to_gutenberg_blocks( $raw_markdown );
			$chapter_slug   = \sanitize_title( $book_slug . '-' . pathinfo( $chapter_file, PATHINFO_FILENAME ) );
			$existing       = self::find_existing_chapter( $book_id, $chapter_file, $chapter_slug );

			$post_arr = array(
				'post_type'    => ChapterPostTypeService::POST_TYPE,
				'post_status'  => 'publish',
				'post_title'   => $title,
				'post_name'    => $chapter_slug,
				'post_excerpt' => $subheader,
				'post_content' => $blocks_content,
				'menu_order'   => $order,
			);

			if ( $existing instanceof \WP_Post ) {
				$post_arr['ID'] = $existing->ID;
				$chapter_id     = \wp_update_post( $post_arr, true );
			} else {
				$chapter_id = \wp_insert_post( $post_arr, true );
			}

			if ( \is_wp_error( $chapter_id ) ) {
				\WP_CLI::warning( sprintf( 'Failed saving chapter %s: %s', $chapter_file, $chapter_id->get_error_message() ) );
				continue;
			}

			$chapter_id = (int) $chapter_id;
			\update_post_meta( $chapter_id, '_mwp_chapter_book_id', $book_id );
			\update_post_meta( $chapter_id, '_mwp_chapter_subheader', $subheader );
			\update_post_meta( $chapter_id, '_mwp_chapter_order', $order );
			\update_post_meta( $chapter_id, '_mwp_chapter_source_file', $chapter_file );

			if ( '' !== $icon ) {
				\update_post_meta( $chapter_id, '_mwp_chapter_icon', \esc_url_raw( $icon ) );
			} else {
				\delete_post_meta( $chapter_id, '_mwp_chapter_icon' );
			}

			$chapter_image_rel = isset( $item_meta['featuredImage'] ) ? trim( (string) $item_meta['featuredImage'] ) : '';
			if ( '' !== $chapter_image_rel && file_exists( $book_dir . '/' . ltrim( $chapter_image_rel, '/' ) ) ) {
				self::attach_cover_image(
					$chapter_id,
					$chapter_slug,
					$title,
					$book_dir . '/' . ltrim( $chapter_image_rel, '/' )
				);
			} elseif ( $book_thumb_id > 0 && ! \has_post_thumbnail( $chapter_id ) ) {
				\set_post_thumbnail( $chapter_id, $book_thumb_id );
			}

			++$synced;
		}

		return $synced;
	}

	/**
	 * Locate an existing `chapter` post by book ID and source file or slug.
	 *
	 * @param int    $book_id      Parent book ID.
	 * @param string $chapter_file Source markdown filename.
	 * @param string $chapter_slug Deterministic chapter slug.
	 * @return \WP_Post|null
	 */
	private static function find_existing_chapter( int $book_id, string $chapter_file, string $chapter_slug ): ?\WP_Post {
		$matches = \get_posts(
			array(
				'post_type'      => ChapterPostTypeService::POST_TYPE,
				'post_status'    => array( 'publish', 'draft', 'pending', 'private' ),
				'posts_per_page' => 1,
				'meta_query'     => array(
					'relation' => 'AND',
					array(
						'key'   => '_mwp_chapter_book_id',
						'value' => (string) $book_id,
					),
					array(
						'key'   => '_mwp_chapter_source_file',
						'value' => $chapter_file,
					),
				),
			)
		);

		if ( ! empty( $matches ) && $matches[0] instanceof \WP_Post ) {
			return $matches[0];
		}

		$by_slug = \get_page_by_path( $chapter_slug, OBJECT, ChapterPostTypeService::POST_TYPE );
		return $by_slug instanceof \WP_Post ? $by_slug : null;
	}

	/**
	 * Extract a concise subheader (meta description) from chapter markdown.
	 *
	 * @param string $markdown Raw chapter markdown.
	 * @return string
	 */
	private static function extract_chapter_subheader( string $markdown ): string {
		if ( preg_match( '/<!--\s*subheader:\s*(.+?)\s*-->/i', $markdown, $matches ) ) {
			return trim( $matches[1] );
		}

		$lines = preg_split( '/\r\n|\r|\n/', $markdown ) ?: array();
		foreach ( $lines as $line ) {
			$trimmed = trim( $line );
			if ( '' === $trimmed || str_starts_with( $trimmed, '#' ) || str_starts_with( $trimmed, '>' ) || str_starts_with( $trimmed, '<!--' ) || str_starts_with( $trimmed, '- ' ) || str_starts_with( $trimmed, '* ' ) ) {
				continue;
			}
			$plain = preg_replace( '/\[([^\]]+)\]\([^)]+\)/', '$1', $trimmed );
			$plain = str_replace( array( '**', '__', '`', '*' ), '', (string) $plain );
			$plain = trim( (string) $plain );
			if ( mb_strlen( $plain ) > 155 ) {
				$cut   = mb_substr( $plain, 0, 152 );
				$space = mb_strrpos( $cut, ' ' );
				$plain = ( false !== $space ? mb_substr( $cut, 0, $space ) : $cut ) . '...';
			}
			return $plain;
		}

		return '';
	}

	/**
	 * Convert chapter markdown into clean Gutenberg block markup.
	 *
	 * Strips the leading H1 heading (rendered by the template `post-title` block)
	 * and metadata HTML comments.
	 *
	 * @param string $markdown Raw chapter markdown.
	 * @return string
	 */
	private static function markdown_to_gutenberg_blocks( string $markdown ): string {
		$lines        = preg_split( '/\r\n|\r|\n/', $markdown ) ?: array();
		$blocks       = array();
		$para_lines   = array();
		$list_items   = array();
		$list_ordered = false;
		$quote_lines  = array();
		$skipped_h1   = false;

		$flush_paragraph = static function () use ( &$para_lines, &$blocks ): void {
			if ( empty( $para_lines ) ) {
				return;
			}
			$text     = self::format_inline_markdown( implode( ' ', $para_lines ) );
			$blocks[] = "<!-- wp:paragraph -->\n<p>" . $text . "</p>\n<!-- /wp:paragraph -->";
			$para_lines = array();
		};

		$flush_quote = static function () use ( &$quote_lines, &$blocks ): void {
			if ( empty( $quote_lines ) ) {
				return;
			}
			$text     = self::format_inline_markdown( implode( ' ', $quote_lines ) );
			$blocks[] = "<!-- wp:quote -->\n<blockquote class=\"wp-block-quote\"><p>" . $text . "</p></blockquote>\n<!-- /wp:quote -->";
			$quote_lines = array();
		};

		$flush_list = static function () use ( &$list_items, &$list_ordered, &$blocks ): void {
			if ( empty( $list_items ) ) {
				return;
			}
			$tag   = $list_ordered ? 'ol' : 'ul';
			$attrs = $list_ordered ? ' {"ordered":true}' : '';
			$items = array_map(
				static fn( string $item ): string => '<!-- wp:list-item --><li>' . self::format_inline_markdown( $item ) . '</li><!-- /wp:list-item -->',
				$list_items
			);
			$blocks[]     = sprintf( "<!-- wp:list%s -->\n<%s>%s</%s>\n<!-- /wp:list -->", $attrs, $tag, implode( '', $items ), $tag );
			$list_items   = array();
			$list_ordered = false;
		};

		foreach ( $lines as $line ) {
			$trimmed = trim( $line );

			if ( '' === $trimmed ) {
				$flush_paragraph();
				$flush_quote();
				$flush_list();
				continue;
			}

			if ( preg_match( '/^<!--.*-->$/', $trimmed ) ) {
				continue;
			}

			if ( ! $skipped_h1 && preg_match( '/^#\s+(.+)$/', $trimmed ) ) {
				$skipped_h1 = true;
				continue;
			}

			if ( preg_match( '/^(#{2,6})\s+(.+)$/', $trimmed, $m ) ) {
				$flush_paragraph();
				$flush_quote();
				$flush_list();
				$level    = strlen( $m[1] );
				$heading  = self::format_inline_markdown( trim( $m[2] ) );
				$blocks[] = sprintf(
					"<!-- wp:heading {\"level\":%d} -->\n<h%d class=\"wp-block-heading\">%s</h%d>\n<!-- /wp:heading -->",
					$level,
					$level,
					$heading,
					$level
				);
				continue;
			}

			if ( preg_match( '/^>\s?(.*)$/', $trimmed, $m ) ) {
				$flush_paragraph();
				$flush_list();
				$quote_lines[] = trim( $m[1] );
				continue;
			}

			if ( preg_match( '/^[-*]\s+(.+)$/', $trimmed, $m ) ) {
				$flush_paragraph();
				$flush_quote();
				if ( $list_ordered ) {
					$flush_list();
				}
				$list_ordered = false;
				$list_items[] = trim( $m[1] );
				continue;
			}

			if ( preg_match( '/^\d+\.\s+(.+)$/', $trimmed, $m ) ) {
				$flush_paragraph();
				$flush_quote();
				if ( ! $list_ordered && ! empty( $list_items ) ) {
					$flush_list();
				}
				$list_ordered = true;
				$list_items[] = trim( $m[1] );
				continue;
			}

			$flush_quote();
			$flush_list();
			$para_lines[] = $trimmed;
		}

		$flush_paragraph();
		$flush_quote();
		$flush_list();

		return implode( "\n\n", $blocks );
	}

	/**
	 * Format inline markdown (bold, italic, inline code, links) as safe HTML.
	 *
	 * @param string $text Raw inline markdown text.
	 * @return string
	 */
	private static function format_inline_markdown( string $text ): string {
		$escaped = \esc_html( $text );
		$escaped = (string) preg_replace( '/\*\*(.+?)\*\*/', '<strong>$1</strong>', $escaped );
		$escaped = (string) preg_replace( '/\*(.+?)\*/', '<em>$1</em>', $escaped );
		$escaped = (string) preg_replace( '/`([^`]+)`/', '<code>$1</code>', $escaped );
		$escaped = (string) preg_replace_callback(
			'/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/',
			static fn( array $m ): string => sprintf( '<a href="%s">%s</a>', \esc_url( $m[2] ), $m[1] ),
			$escaped
		);
		return $escaped;
	}
}

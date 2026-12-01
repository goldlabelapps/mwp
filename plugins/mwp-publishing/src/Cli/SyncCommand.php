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
	 * @param array<int, string>    $args       Positional arguments.
	 * @param array<string, string> $assoc_args Associative arguments.
	 * @return void
	 */
	public static function run( array $args, array $assoc_args ): void {
		$options    = \get_option( SettingsController::OPTION_KEY, array() );
		$default    = is_array( $options ) && ! empty( $options['books_path'] )
			? (string) $options['books_path']
			: '/Users/milky/My Drive/GitHub/modern/modern-publishing/books';
		$books_root = rtrim( (string) ( $assoc_args['books-dir'] ?? $default ), '/' );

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
			$book_dir  = $books_root . '/' . $slug;
			$book_json = $book_dir . '/book.json';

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
			\update_post_meta( $post_id, '_mwp_book_status', (string) ( $entry['status'] ?? '' ) );
			\update_post_meta( $post_id, '_mwp_book_scrivener', (string) ( $meta['scrivener'] ?? '' ) );

			$chapters_dir = (string) ( $meta['chaptersDirectory'] ?? 'chapters' );
			\update_post_meta( $post_id, '_mwp_book_chapters_directory', $chapters_dir );

			$amazon_url = (string) ( $meta['amazonUrl'] ?? $entry['amazonUrl'] ?? '' );
			if ( '' !== trim( $amazon_url ) ) {
				\update_post_meta( $post_id, '_mwp_book_amazon_url', \esc_url_raw( $amazon_url ) );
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
					$chapter_path = $book_dir . '/' . $chapters_dir . '/' . $chapter_file;
					$chapter_name = self::extract_chapter_title( $chapter_path, $chapter_file );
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

			$cover_rel  = (string) ( $meta['cover'] ?? 'Images/Cover.jpg' );
			$cover_path = $book_dir . '/' . ltrim( $cover_rel, '/' );
			if ( file_exists( $cover_path ) ) {
				self::attach_cover_image( $post_id, $slug, $title, $cover_path );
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
		$ext          = strtolower( pathinfo( $cover_path, PATHINFO_EXTENSION ) );
		$target_name  = sprintf( 'book-cover-%s.%s', $slug, '' !== $ext ? $ext : 'jpg' );
		$existing_id  = (int) \get_post_thumbnail_id( $post_id );

		if ( $existing_id > 0 ) {
			$attached = (string) \get_attached_file( $existing_id );
			if ( '' !== $attached && basename( $attached ) === $target_name ) {
				return;
			}
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local CLI file read.
		$bits = file_get_contents( $cover_path );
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
			'post_title'     => sprintf( '%s Cover', $title ),
			'post_content'   => '',
			'post_status'    => 'inherit',
		);

		$attach_id = \wp_insert_attachment( $attach, $upload['file'], $post_id );
		if ( ! \is_wp_error( $attach_id ) && $attach_id > 0 ) {
			$attach_data = \wp_generate_attachment_metadata( $attach_id, $upload['file'] );
			\wp_update_attachment_metadata( $attach_id, $attach_data );
			\set_post_thumbnail( $post_id, $attach_id );
		}
	}
}

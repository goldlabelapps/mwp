<?php
/**
 * Core Reader Domain Service.
 *
 * @package ModernWordPress\Reader\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Reader\Services;

use ModernWordPress\Reader\Admin\SettingsController;
use ModernWordPress\Reader\Plugin;

/**
 * Class ReaderService
 */
final class ReaderService {

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Prevent direct construction.
	 */
	private function __construct() {
	}

	/**
	 * Retrieve the singleton instance.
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
	 * Register frontend hooks for the Reader surface.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_assets' ) );
		\add_action( 'wp_footer', array( $this, 'render_dialog_shell' ) );
		\add_action( 'rest_api_init', array( $this, 'register_rest_routes' ) );
	}

	/**
	 * Register REST API routes for fetching book metadata.
	 *
	 * @return void
	 */
	public function register_rest_routes(): void {
		\register_rest_route(
			'mwp-reader/v1',
			'/book/(?P<id>\d+)',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'get_book_meta_endpoint' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'id' => array(
						'type'              => 'integer',
						'required'          => true,
						'sanitize_callback' => 'absint',
					),
				),
			)
		);
	}

	/**
	 * Return WordPress book post metadata and custom fields for the Reader.
	 *
	 * @param \WP_REST_Request $request Incoming REST request.
	 * @return \WP_REST_Response|\WP_Error
	 */
	public function get_book_meta_endpoint( \WP_REST_Request $request ) {
		$book_id = (int) $request->get_param( 'id' );
		$post    = \get_post( $book_id );

		if ( ! $post instanceof \WP_Post ) {
			return new \WP_Error( 'mwp_reader_not_found', \__( 'Book not found.', 'mwp-reader' ), array( 'status' => 404 ) );
		}

		if ( 'publish' !== $post->post_status && ! \current_user_can( 'read_post', $book_id ) ) {
			return new \WP_Error( 'mwp_reader_forbidden', \__( 'Book is not accessible.', 'mwp-reader' ), array( 'status' => 403 ) );
		}

		$icon_url = trim( (string) \get_post_meta( $book_id, '_mwp_book_icon', true ) );
		if ( '' === $icon_url ) {
			$icon_id = (int) \get_post_meta( $book_id, '_mwp_book_icon_id', true );
			if ( $icon_id > 0 ) {
				$icon_url = (string) \wp_get_attachment_image_url( $icon_id, 'full' );
			}
		}

		$og_id   = (int) \get_post_meta( $book_id, '_mwp_og_image_id', true );
		$og_url  = $og_id > 0 ? (string) \wp_get_attachment_image_url( $og_id, 'full' ) : '';
		if ( '' !== $og_url ) {
			$og_url = \add_query_arg( 'v', (string) $og_id, $og_url );
		}
		$cover_id = (int) \get_post_thumbnail_id( $book_id );
		$cover    = $cover_id > 0 ? (string) \wp_get_attachment_image_url( $cover_id, 'large' ) : '';
		if ( '' !== $cover ) {
			$cover = \add_query_arg( 'v', (string) $cover_id, $cover );
		}
		$pdf_id         = (int) \get_post_meta( $book_id, '_mwp_book_interior_pdf_id', true );
		$pdf_url        = $pdf_id > 0 ? (string) \wp_get_attachment_url( $pdf_id ) : '';
		$pdf_path       = $pdf_id > 0 ? (string) \get_attached_file( $pdf_id ) : '';
		$pdf_size       = ( '' !== $pdf_path && is_file( $pdf_path ) ) ? (int) filesize( $pdf_path ) : 0;
		$pdf_filename   = $pdf_size > 0 ? basename( $pdf_path ) : '';
		$pdf_size_label = $pdf_size > 0 ? (string) \size_format( $pdf_size, 1 ) : '';
		$max_pdf_bytes  = defined( 'ModernWordPress\Share\Services\ShareService::MAX_EMAIL_ATTACHMENT_BYTES' )
			? \ModernWordPress\Share\Services\ShareService::MAX_EMAIL_ATTACHMENT_BYTES
			: 15728640;
		$pdf_too_large  = $pdf_size > $max_pdf_bytes;
		$epub_id        = (int) \get_post_meta( $book_id, '_mwp_book_epub_id', true );
		$epub_url       = $epub_id > 0 ? (string) \wp_get_attachment_url( $epub_id ) : '';

		$subtitle    = (string) \get_post_meta( $book_id, '_mwp_book_subtitle', true );
		$description = trim( (string) $post->post_excerpt );
		if ( '' === $description ) {
			$description = trim( \wp_trim_words( \wp_strip_all_tags( (string) $post->post_content ), 30 ) );
		}
		if ( '' === $description ) {
			$description = $subtitle;
		}

		$chapters_raw  = (string) \get_post_meta( $book_id, '_mwp_book_chapters', true );
		$chapters      = json_decode( $chapters_raw, true );
		$chapter_count = is_array( $chapters ) ? count( $chapters ) : 0;

		return \rest_ensure_response(
			array(
				'id'                => $book_id,
				'slug'              => (string) $post->post_name,
				'permalink'         => (string) \get_permalink( $book_id ),
				'title'             => (string) \get_the_title( $book_id ),
				'subtitle'          => $subtitle,
				'description'       => $description,
				'author'            => (string) \get_post_meta( $book_id, '_mwp_book_author', true ),
				'publisher'         => (string) \get_post_meta( $book_id, '_mwp_book_publisher', true ),
				'language'          => (string) \get_post_meta( $book_id, '_mwp_book_language', true ),
				'version'           => (string) \get_post_meta( $book_id, '_mwp_book_version', true ),
				'year'              => (string) \get_post_meta( $book_id, '_mwp_book_year', true ),
				'status'            => (string) \get_post_meta( $book_id, '_mwp_book_status', true ),
				'scrivener'         => (string) \get_post_meta( $book_id, '_mwp_book_scrivener', true ),
				'chaptersDirectory' => (string) \get_post_meta( $book_id, '_mwp_book_chapters_directory', true ),
				'chapterCount'      => $chapter_count,
				'amazonUrl'         => (string) \get_post_meta( $book_id, '_mwp_book_amazon_url', true ),
				'repoUrl'           => (string) \get_post_meta( $book_id, '_mwp_book_repo', true ),
				'icon'              => $icon_url,
				'cover'             => $cover,
				'ogImage'           => $og_url,
				'pdfUrl'            => $pdf_url,
				'pdfFilename'       => $pdf_filename,
				'pdfSize'           => $pdf_size,
				'pdfSizeLabel'      => $pdf_size_label,
				'pdfTooLarge'       => $pdf_too_large,
				'epubUrl'           => $epub_url,
			)
		);
	}

	/**
	 * Enqueue Reader frontend assets when enabled.
	 *
	 * @return void
	 */
	public function enqueue_assets(): void {
		$settings = SettingsController::get_settings();
		if ( empty( $settings['enabled'] ) ) {
			return;
		}

		$plugin_dir = dirname( __DIR__, 2 );
		$base_url   = \plugin_dir_url( $plugin_dir . '/mwp-reader.php' );
		$css_ver       = (string) ( @filemtime( $plugin_dir . '/assets/css/reader.css' ) ?: Plugin::VERSION );
		$share_js_ver  = (string) ( @filemtime( $plugin_dir . '/assets/js/share-widget.js' ) ?: Plugin::VERSION );
		$js_ver        = (string) ( @filemtime( $plugin_dir . '/assets/js/reader.js' ) ?: Plugin::VERSION );

		\wp_enqueue_style(
			'mwp-reader',
			$base_url . 'assets/css/reader.css',
			array(),
			$css_ver
		);

		\wp_enqueue_script(
			'mwp-reader-share',
			$base_url . 'assets/js/share-widget.js',
			array(),
			$share_js_ver,
			true
		);

		\wp_enqueue_script(
			'mwp-reader',
			$base_url . 'assets/js/reader.js',
			array( 'mwp-reader-share' ),
			$js_ver,
			true
		);

		\wp_localize_script(
			'mwp-reader',
			'mwpReaderConfig',
			array(
				'restBase' => \esc_url_raw( \rest_url( 'mwp-reader/v1/book/' ) ),
			)
		);
	}

	/**
	 * Render the full-screen Reader dialog container in the footer.
	 *
	 * @return void
	 */
	public function render_dialog_shell(): void {
		if ( \is_admin() ) {
			return;
		}

		$settings = SettingsController::get_settings();
		if ( empty( $settings['enabled'] ) ) {
			return;
		}
		?>
		<dialog id="mwp-reader-dialog" class="mwp-reader-dialog" aria-label="<?php \esc_attr_e( 'Book Reader', 'mwp-reader' ); ?>" aria-modal="true">
			<button type="button" id="mwp-reader-close" class="mwp-reader-close" aria-label="<?php \esc_attr_e( 'Close reader', 'mwp-reader' ); ?>">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<line x1="18" y1="6" x2="6" y2="18"></line>
					<line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</button>
			<main id="mwp-reader-viewport" class="mwp-reader-viewport" tabindex="0"></main>
		</dialog>
		<?php
	}
}

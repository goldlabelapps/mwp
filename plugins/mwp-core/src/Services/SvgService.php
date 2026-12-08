<?php
/**
 * Modern WordPress SVG Upload & Zero Trust Sanitisation Service.
 *
 * Implements high-assurance SVG upload permissions, sanitisation,
 * dimension extraction, and Media Library rendering for Modern WordPress.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class SvgService
 */
final class SvgService {

	/**
	 * Prohibited HTML / XML elements capable of code execution or external embedding.
	 *
	 * @var string[]
	 */
	private const PROHIBITED_TAGS = array(
		'script',
		'foreignobject',
		'iframe',
		'object',
		'embed',
		'applet',
		'meta',
		'link',
	);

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
	 * Register hooks and filters into WordPress lifecycle.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_filter( 'upload_mimes', array( $this, 'filter_upload_mimes' ), 10, 1 );
		\add_filter( 'wp_check_filetype_and_ext', array( $this, 'filter_filetype_and_ext' ), 10, 5 );
		\add_filter( 'wp_handle_upload_prefilter', array( $this, 'filter_handle_upload_prefilter' ) );
		\add_filter( 'wp_handle_sideload_prefilter', array( $this, 'filter_handle_upload_prefilter' ) );
		\add_filter( 'wp_generate_attachment_metadata', array( $this, 'filter_attachment_metadata' ), 10, 2 );
		\add_filter( 'wp_prepare_attachment_for_js', array( $this, 'filter_prepare_attachment_for_js' ), 10, 3 );
		\add_action( 'admin_head', array( $this, 'render_admin_css' ) );
	}

	/**
	 * Filter permitted upload MIME types to include SVG.
	 *
	 * @param array<string, string> $mimes Existing permitted MIME types.
	 * @return array<string, string> Updated MIME types.
	 */
	public function filter_upload_mimes( array $mimes ): array {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_svg_uploads', true ) ) {
			return $mimes;
		}

		if ( function_exists( 'current_user_can' ) && ! \current_user_can( 'upload_files' ) ) {
			return $mimes;
		}

		$mimes['svg']  = 'image/svg+xml';
		$mimes['svgz'] = 'image/svg+xml';

		return $mimes;
	}

	/**
	 * Verify and correct file type and extension for SVG uploads.
	 *
	 * @param array<string, mixed>       $data       File type detection data ('ext', 'type', 'proper_filename').
	 * @param string                     $file       Full path to the file.
	 * @param string                     $filename   Original uploaded file name.
	 * @param array<string, string>|null $mimes      Optional allowed MIME types map.
	 * @param string|false|null          $real_mime  Real MIME type detected by PHP finfo.
	 * @return array<string, mixed> Corrected file type data.
	 */
	public function filter_filetype_and_ext( array $data, string $file, string $filename, ?array $mimes = null, string|false|null $real_mime = null ): array {
		unset( $file, $mimes, $real_mime );

		if ( ! empty( $data['ext'] ) && ! empty( $data['type'] ) ) {
			return $data;
		}

		$ext = strtolower( pathinfo( $filename, PATHINFO_EXTENSION ) );
		if ( 'svg' === $ext || 'svgz' === $ext ) {
			if ( ! SettingsService::get_instance()->get_bool( 'enable_svg_uploads', true ) ) {
				return $data;
			}

			$data['ext']  = $ext;
			$data['type'] = 'image/svg+xml';
			if ( ! isset( $data['proper_filename'] ) ) {
				$data['proper_filename'] = false;
			}
		}

		return $data;
	}

	/**
	 * Intercept file upload pre-filter to enforce zero-trust SVG sanitisation.
	 *
	 * @param array<string, mixed> $file Uploaded file descriptor array.
	 * @return array<string, mixed> Validated or error-flagged file array.
	 */
	public function filter_handle_upload_prefilter( array $file ): array {
		if ( ! empty( $file['error'] ) ) {
			return $file;
		}

		$filename = (string) ( $file['name'] ?? '' );
		$ext      = strtolower( pathinfo( $filename, PATHINFO_EXTENSION ) );

		if ( 'svg' !== $ext && 'svgz' !== $ext ) {
			return $file;
		}

		if ( ! SettingsService::get_instance()->get_bool( 'enable_svg_uploads', true ) ) {
			$file['error'] = 'SVG uploads are currently disabled in Modern WordPress settings.';
			return $file;
		}

		if ( function_exists( 'current_user_can' ) && ! \current_user_can( 'upload_files' ) ) {
			$file['error'] = 'You do not have permission to upload files.';
			return $file;
		}

		$tmp_name = (string) ( $file['tmp_name'] ?? '' );
		if ( '' === $tmp_name || ! file_exists( $tmp_name ) ) {
			$file['error'] = 'Temporary upload file not found.';
			return $file;
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local upload inspection.
		$raw_content = file_get_contents( $tmp_name );
		if ( false === $raw_content || '' === trim( $raw_content ) ) {
			$file['error'] = 'Uploaded SVG file is empty.';
			return $file;
		}

		$is_gzipped = 'svgz' === $ext || ( str_starts_with( $raw_content, "\x1f\x8b" ) );
		if ( $is_gzipped ) {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Safe decompression probe.
			$decompressed = @gzdecode( $raw_content );
			if ( false === $decompressed ) {
				$file['error'] = 'Failed to decompress gzipped SVGZ file.';
				return $file;
			}
			$raw_content = $decompressed;
		}

		$sanitised = $this->sanitise_svg( $raw_content );
		if ( null === $sanitised ) {
			$file['error'] = 'Security verification failed: prohibited script or external entity detected in SVG.';
			return $file;
		}

		$final_payload = $is_gzipped ? (string) gzencode( $sanitised ) : $sanitised;

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_file_put_contents -- Overwrite temp upload with clean payload.
		file_put_contents( $tmp_name, $final_payload );

		return $file;
	}

	/**
	 * Sanitise SVG content to neutralise Stored XSS, XXE, and script injection.
	 *
	 * @param string $svg Raw SVG markup.
	 * @return string|null Cleaned SVG string, or null if malicious and unrecoverable.
	 */
	public function sanitise_svg( string $svg ): ?string {
		$clean = trim( $svg );

		// Guard against XML External Entity (XXE) and billion laughs attacks.
		if ( preg_match( '/<!ENTITY/i', $clean ) || preg_match( '/<!DOCTYPE[^>]*\[/i', $clean ) ) {
			return null;
		}

		// Strip DOCTYPE declarations safely.
		$clean = (string) preg_replace( '/<!DOCTYPE[^>]*>/i', '', $clean );

		// Neutralise prohibited executable elements.
		foreach ( self::PROHIBITED_TAGS as $tag ) {
			// Strip pairs: <tag ...>...</tag>.
			$clean = (string) preg_replace( '#<' . $tag . '\b[^>]*>(.*?)<\/' . $tag . '>#is', '', $clean );
			// Strip self-closing or lone tags: <tag ... />.
			$clean = (string) preg_replace( '#<' . $tag . '\b[^>]*\/?>#is', '', $clean );
		}

		// Strip inline JavaScript event attributes (e.g. onload, onerror, onclick, onmouseover).
		$clean = (string) preg_replace( '/\s*on[a-z0-9_-]+\s*=\s*(["\'][^"\']*["\']|[^\s>]+)/i', '', $clean );

		// Neutralise dangerous URI schemes in href, xlink:href, src, and action attributes.
		$clean = (string) preg_replace(
			'/(href|xlink:href|src)\s*=\s*(["\'])\s*(javascript:|vbscript:|data:text\/html|data:application\/xhtml\+xml)/i',
			'$1=$2#disabled-script-scheme',
			$clean
		);

		// Neutralise CSS expression() or javascript: within style attributes or blocks.
		$clean = (string) preg_replace( '/style\s*=\s*(["\'][^"\']*(?:expression|javascript:)[^"\']*["\'])/i', '', $clean );

		// Validate XML syntactic integrity and ensure root element is <svg>.
		$internal_errors = libxml_use_internal_errors( true );
		$xml             = simplexml_load_string( $clean, 'SimpleXMLElement', LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING );
		libxml_clear_errors();
		libxml_use_internal_errors( $internal_errors );

		if ( false === $xml || 'svg' !== strtolower( $xml->getName() ) ) {
			return null;
		}

		return trim( $clean );
	}

	/**
	 * Extract intrinsic dimensions from an SVG file or markup.
	 *
	 * Inspects width/height attributes first, falling back to viewBox dimensions.
	 *
	 * @param string $filepath Absolute path to SVG file.
	 * @return array{width: int, height: int} Computed dimensions.
	 */
	public function extract_svg_dimensions( string $filepath ): array {
		$fallback = array(
			'width'  => 512,
			'height' => 512,
		);

		if ( ! file_exists( $filepath ) ) {
			return $fallback;
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local dimension calculation.
		$content = (string) file_get_contents( $filepath, false, null, 0, 16384 );
		if ( '' === $content ) {
			return $fallback;
		}

		if ( str_starts_with( $content, "\x1f\x8b" ) ) {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Safe decompression probe.
			$decompressed = @gzdecode( $content );
			if ( false !== $decompressed ) {
				$content = $decompressed;
			}
		}

		$internal_errors = libxml_use_internal_errors( true );
		$xml             = simplexml_load_string( $content, 'SimpleXMLElement', LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING );
		libxml_clear_errors();
		libxml_use_internal_errors( $internal_errors );

		if ( false === $xml ) {
			return $fallback;
		}

		$attributes = $xml->attributes();
		$width      = null;
		$height     = null;

		if ( isset( $attributes['width'] ) ) {
			$raw_w = (string) $attributes['width'];
			if ( ! str_contains( $raw_w, '%' ) ) {
				$parsed = (float) preg_replace( '/[^0-9.]/', '', $raw_w );
				if ( $parsed > 0 ) {
					$width = (int) round( $parsed );
				}
			}
		}

		if ( isset( $attributes['height'] ) ) {
			$raw_h = (string) $attributes['height'];
			if ( ! str_contains( $raw_h, '%' ) ) {
				$parsed = (float) preg_replace( '/[^0-9.]/', '', $raw_h );
				if ( $parsed > 0 ) {
					$height = (int) round( $parsed );
				}
			}
		}

		// If width or height are missing, derive from viewBox (min-x min-y width height).
		if ( ( null === $width || null === $height ) && isset( $attributes['viewBox'] ) ) {
			$parts = preg_split( '/[\s,]+/', trim( (string) $attributes['viewBox'] ) );
			if ( false !== $parts && count( $parts ) >= 4 ) {
				$vb_width  = (float) $parts[2];
				$vb_height = (float) $parts[3];
				if ( $vb_width > 0 && $vb_height > 0 ) {
					$width  = $width ?? (int) round( $vb_width );
					$height = $height ?? (int) round( $vb_height );
				}
			}
		}

		return array(
			'width'  => $width ?? 512,
			'height' => $height ?? 512,
		);
	}

	/**
	 * Intercept attachment metadata generation to bypass raster thumbnail failures.
	 *
	 * Prevents GD/Imagick errors by supplying clean metadata without raster subsizes.
	 *
	 * @param mixed $metadata      Attachment metadata array or boolean false.
	 * @param int   $attachment_id Target attachment ID.
	 * @return mixed
	 */
	public function filter_attachment_metadata( mixed $metadata, int $attachment_id ): mixed {
		if ( ! function_exists( 'get_post_mime_type' ) ) {
			return $metadata;
		}

		$mime = \get_post_mime_type( $attachment_id );
		if ( 'image/svg+xml' !== $mime ) {
			return $metadata;
		}

		$file = function_exists( 'get_attached_file' ) ? \get_attached_file( $attachment_id ) : '';
		if ( ! is_string( $file ) || ! file_exists( $file ) ) {
			return $metadata;
		}

		// Enforce defense-in-depth sanitisation on attached file to catch direct insertions and CLI imports.
		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local file verification.
		$raw = file_get_contents( $file );
		if ( false !== $raw && '' !== trim( $raw ) ) {
			$sanitised = $this->sanitise_svg( $raw );
			if ( null === $sanitised ) {
				if ( function_exists( 'wp_delete_file' ) ) {
					\wp_delete_file( $file );
				} else {
					// phpcs:ignore WordPress.WP.AlternativeFunctions.unlink_unlink, WordPress.PHP.NoSilencedErrors.Discouraged -- Direct unlinking of rejected malicious payload.
					@unlink( $file );
				}
				return false;
			}
			if ( $sanitised !== $raw ) {
				// phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_file_put_contents -- Overwrite with sanitised payload.
				file_put_contents( $file, $sanitised );
			}
		}

		$dimensions    = $this->extract_svg_dimensions( $file );
		$relative_file = function_exists( '_wp_relative_upload_path' )
			? \_wp_relative_upload_path( $file )
			: basename( $file );

		return array(
			'width'  => $dimensions['width'],
			'height' => $dimensions['height'],
			'file'   => $relative_file,
			'sizes'  => array(),
		);
	}

	/**
	 * Enrich JavaScript attachment representation for the Media Library grid.
	 *
	 * Guarantees that SVG attachments render crisp vector previews instead of blank document icons.
	 *
	 * @param array<string, mixed> $response   Prepared attachment data for JS.
	 * @param \WP_Post             $attachment Attachment post object.
	 * @param mixed                $meta       Attachment meta array.
	 * @return array<string, mixed>
	 */
	public function filter_prepare_attachment_for_js( array $response, \WP_Post $attachment, mixed $meta ): array {
		unset( $meta );

		if ( ( $response['mime'] ?? '' ) !== 'image/svg+xml' ) {
			return $response;
		}

		$url = $response['url'] ?? '';
		if ( empty( $url ) && function_exists( 'wp_get_attachment_url' ) ) {
			$url = \wp_get_attachment_url( $attachment->ID );
		}

		if ( ! empty( $url ) ) {
			$width  = (int) ( $response['width'] ?? 512 );
			$height = (int) ( $response['height'] ?? 512 );

			if ( ! isset( $response['sizes'] ) || ! is_array( $response['sizes'] ) ) {
				$response['sizes'] = array();
			}

			$response['sizes']['full'] = array(
				'url'         => $url,
				'width'       => $width,
				'height'      => $height,
				'orientation' => ( $width >= $height ) ? 'landscape' : 'portrait',
			);

			$response['sizes']['thumbnail'] = array(
				'url'         => $url,
				'width'       => $width,
				'height'      => $height,
				'orientation' => ( $width >= $height ) ? 'landscape' : 'portrait',
			);

			$response['icon'] = $url;
		}

		return $response;
	}

	/**
	 * Output responsive CSS for SVG thumbnail rendering in the admin media modal and grid.
	 *
	 * @return void
	 */
	public function render_admin_css(): void {
		echo '<style>
			.media-modal-content .attachment-preview .thumbnail img[src$=".svg"],
			.attachments-browser .attachment-preview .thumbnail img[src$=".svg"],
			.media-frame .attachment-media-view .thumbnail img[src$=".svg"],
			.attachment-details .thumbnail-image img[src$=".svg"] {
				width: 100%;
				height: auto;
			}
		</style>';
	}
}

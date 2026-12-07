<?php
/**
 * Modern WordPress Featured Image & Open Graph Fallback Service.
 *
 * Guarantees that every page in the Modern WordPress ecosystem has a featured image,
 * seamlessly serving the post's thumbnail when assigned or dynamically falling back
 * to a randomised 1672x941 default image from static/png/mwp on every request.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class FeaturedImageService
 */
final class FeaturedImageService {

	/**
	 * Available default Open Graph and featured images.
	 *
	 * @var string[]
	 */
	public const DEFAULT_IMAGES = array(
		'Coding Standards and PSR-4.png',
		'Docker Topology.png',
		'Full Site Editing.png',
		'Lighthouse Agentic Browsing Score.png',
		'Modern WordPress Development Hub.png',
		'MWP Lingua Localisation Engine.png',
		'PHP 8_ Modern, Faster, Smarter.png',
		'WCAG 2.2 AA Accessibility.png',
		'Zero Trust Security.png',
	);

	/**
	 * Default image subdirectory within the static directory or web root.
	 *
	 * @var string
	 */
	public const DEFAULT_IMAGE_SUBDIR = 'png/mwp';

	/**
	 * Singleton instance.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Per-post fallback image cache for the active request lifecycle.
	 *
	 * @var array<int, array<string, mixed>>
	 */
	private array $fallbacks = array();

	/**
	 * Global fallback image for non-post singular requests.
	 *
	 * @var array<string, mixed>|null
	 */
	private ?array $global_fallback = null;

	/**
	 * Tracks if a featured image block or content image was rendered.
	 *
	 * @var bool
	 */
	private bool $rendered = false;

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
	 * Register hooks and filters.
	 *
	 * @return void
	 */
	public function register(): void {
		// Filter Full Site Editing core/post-featured-image block rendering.
		\add_filter( 'render_block_core/post-featured-image', array( $this, 'filter_featured_image_block' ), 10, 3 );

		// Filter standard post_thumbnail_html for classic/PHP template tags.
		\add_filter( 'post_thumbnail_html', array( $this, 'filter_post_thumbnail_html' ), 10, 5 );

		// Ensure pages lacking a featured image block in their template still display an image.
		\add_filter( 'the_content', array( $this, 'filter_the_content' ), 1 );

		// Render Open Graph and Twitter Card image meta tags in head.
		\add_action( 'wp_head', array( $this, 'render_open_graph_meta' ), 5 );
	}

	/**
	 * Resolve the directory path containing default featured images.
	 *
	 * @return string
	 */
	public function get_default_images_directory(): string {
		$paths = array(
			// Inside container web root.
			defined( 'ABSPATH' ) ? ABSPATH . self::DEFAULT_IMAGE_SUBDIR : '',
			// Sibling to wp-content on host.
			defined( 'WP_CONTENT_DIR' ) ? dirname( WP_CONTENT_DIR ) . '/static/' . self::DEFAULT_IMAGE_SUBDIR : '',
			// Relative to mwp-core plugin source on filesystem.
			dirname( __DIR__, 5 ) . '/static/' . self::DEFAULT_IMAGE_SUBDIR,
		);

		foreach ( $paths as $path ) {
			if ( '' !== $path && is_dir( $path ) ) {
				return $path;
			}
		}

		return dirname( __DIR__, 5 ) . '/static/' . self::DEFAULT_IMAGE_SUBDIR;
	}

	/**
	 * Retrieve list of available default image filenames.
	 *
	 * Discovers raster assets from static/png/mwp/ with natural sorting.
	 *
	 * @return string[]
	 */
	public function get_default_images(): array {
		$dir = $this->get_default_images_directory();
		if ( is_dir( $dir ) ) {
			$files = glob( $dir . '/*.{png,PNG,webp,WEBP,jpg,JPG,jpeg,JPEG}', GLOB_BRACE );
			if ( ! empty( $files ) ) {
				natsort( $files );
				$filenames = array();
				foreach ( $files as $file ) {
					$base = basename( $file );
					if ( str_starts_with( $base, 'favicon' ) || str_starts_with( $base, 'apple-touch-icon' ) ) {
						continue;
					}
					$filenames[] = $base;
				}
				if ( ! empty( $filenames ) ) {
					return $filenames;
				}
			}
		}

		return self::DEFAULT_IMAGES;
	}

	/**
	 * Select a randomised fallback image for the request or specific post.
	 *
	 * @param int|null $post_id Optional post ID.
	 * @return array<string, mixed>
	 */
	public function get_random_fallback_image( ?int $post_id = null ): array {
		if ( null !== $post_id && $post_id > 0 && isset( $this->fallbacks[ $post_id ] ) ) {
			return $this->fallbacks[ $post_id ];
		}

		if ( null === $post_id && null !== $this->global_fallback ) {
			return $this->global_fallback;
		}

		$custom_url = (string) \apply_filters( 'mwp_featured_image_fallback_url', '', $post_id );
		if ( '' === $custom_url && \function_exists( 'baseline_get_default_featured_image_url' ) ) {
			$custom_url = (string) \baseline_get_default_featured_image_url( $post_id );
		}

		if ( '' !== $custom_url ) {
			$path      = (string) \wp_parse_url( $custom_url, PHP_URL_PATH );
			$filename  = basename( rawurldecode( $path ) );
			$width     = 1672;
			$height    = 941;
			$mime_type = str_ends_with( strtolower( $filename ), '.webp' ) ? 'image/webp' : 'image/png';

			$dir       = $this->get_default_images_directory();
			$file_path = $dir . '/' . $filename;
			if ( ! file_exists( $file_path ) && '' !== $path ) {
				if ( defined( 'WP_CONTENT_DIR' ) && str_contains( $path, '/wp-content/' ) ) {
					$rel       = substr( $path, strpos( $path, '/wp-content/' ) + strlen( '/wp-content' ) );
					$candidate = WP_CONTENT_DIR . $rel;
					if ( file_exists( $candidate ) ) {
						$file_path = $candidate;
					}
				} elseif ( defined( 'ABSPATH' ) ) {
					$candidate = ABSPATH . ltrim( $path, '/' );
					if ( file_exists( $candidate ) ) {
						$file_path = $candidate;
					}
				}
			}
			if ( file_exists( $file_path ) && is_readable( $file_path ) && function_exists( 'getimagesize' ) ) {
				$img_info = getimagesize( $file_path );
				if ( false !== $img_info ) {
					$width     = $img_info[0];
					$height    = $img_info[1];
					$mime_type = $img_info['mime'];
				}
			}

			$fallback = array(
				'filename'  => $filename,
				'url'       => $custom_url,
				'width'     => $width,
				'height'    => $height,
				'mime_type' => $mime_type,
				'alt'       => (string) \get_bloginfo( 'name' ) . ' - Featured Image',
			);

			if ( null !== $post_id && $post_id > 0 ) {
				$this->fallbacks[ $post_id ] = $fallback;
			} else {
				$this->global_fallback = $fallback;
			}

			return $fallback;
		}

		$images   = $this->get_default_images();
		$index    = ( null !== $post_id && $post_id > 0 )
			? ( $post_id % count( $images ) )
			: (int) array_rand( $images );
		$filename = $images[ $index ];
		$url      = \home_url( '/' . self::DEFAULT_IMAGE_SUBDIR . '/' . rawurlencode( $filename ) );

		$dir       = $this->get_default_images_directory();
		$file_path = $dir . '/' . $filename;
		$width     = 1672;
		$height    = 941;
		$mime_type = 'image/png';

		if ( file_exists( $file_path ) && is_readable( $file_path ) && function_exists( 'getimagesize' ) ) {
			$img_info = getimagesize( $file_path );
			if ( false !== $img_info ) {
				$width     = $img_info[0];
				$height    = $img_info[1];
				$mime_type = $img_info['mime'];
			}
		} elseif ( str_ends_with( strtolower( $filename ), '.webp' ) ) {
			$mime_type = 'image/webp';
		}

		$fallback = array(
			'filename'  => $filename,
			'url'       => $url,
			'width'     => $width,
			'height'    => $height,
			'mime_type' => $mime_type,
			'alt'       => (string) \get_bloginfo( 'name' ) . ' - Featured Image',
		);

		if ( null !== $post_id && $post_id > 0 ) {
			$this->fallbacks[ $post_id ] = $fallback;
		} else {
			$this->global_fallback = $fallback;
		}

		return $fallback;
	}

	/**
	 * Determine if featured images are suppressed for the active theme or filtered out.
	 *
	 * Govmint theme strictly omits featured images to adhere to GDS editorial standards.
	 *
	 * @return bool
	 */
	public function is_featured_image_disabled(): bool {
		$template   = \function_exists( 'get_template' ) ? (string) \get_template() : '';
		$stylesheet = \function_exists( 'get_stylesheet' ) ? (string) \get_stylesheet() : '';

		if ( 'mwp_govmint' === $template || 'mwp_govmint' === $stylesheet ) {
			return true;
		}

		return ! (bool) \apply_filters( 'mwp_display_featured_images', true );
	}

	/**
	 * Determine if fallback featured images are enabled when a post has no thumbnail.
	 *
	 * @return bool
	 */
	public function is_fallback_enabled(): bool {
		return (bool) \apply_filters( 'mwp_featured_image_fallback_enabled', true );
	}

	/**
	 * Filter the core/post-featured-image block content.
	 *
	 * If the post has no featured image, inject a randomised WebP fallback.
	 * Suppressed entirely in Govmint theme.
	 *
	 * @param string               $block_content The block HTML output.
	 * @param array<string, mixed> $block         The parsed block array.
	 * @param \WP_Block|null       $instance      The block instance.
	 * @return string
	 */
	public function filter_featured_image_block( string $block_content, array $block, ?\WP_Block $instance = null ): string {
		if ( $this->is_featured_image_disabled() ) {
			return '';
		}

		if ( ! empty( trim( $block_content ) ) ) {
			$this->rendered = true;
			return $block_content;
		}

		if ( ! $this->is_fallback_enabled() ) {
			return '';
		}

		$post_id = 0;
		if ( null !== $instance && isset( $instance->context['postId'] ) ) {
			$post_id = (int) $instance->context['postId'];
		} elseif ( \get_the_ID() ) {
			$post_id = (int) \get_the_ID();
		}

		$fallback = $this->get_random_fallback_image( $post_id > 0 ? $post_id : null );
		$this->rendered = true;

		$align   = isset( $block['attrs']['align'] ) ? 'align' . \sanitize_html_class( (string) $block['attrs']['align'] ) : 'aligncenter';
		$classes = array( 'wp-block-post-featured-image', $align, 'mwp-featured-image-fallback' );

		if ( ! empty( $block['attrs']['className'] ) ) {
			foreach ( explode( ' ', (string) $block['attrs']['className'] ) as $class_name ) {
				$sanitized = \sanitize_html_class( trim( $class_name ) );
				if ( ! empty( $sanitized ) && ! in_array( $sanitized, $classes, true ) ) {
					$classes[] = $sanitized;
				}
			}
		}

		$alt = $post_id > 0 ? \get_the_title( $post_id ) : (string) $fallback['alt'];
		if ( empty( $alt ) ) {
			$alt = (string) $fallback['alt'];
		}

		$img_html = sprintf(
			'<img src="%1$s" alt="%2$s" class="attachment-post-thumbnail size-post-thumbnail wp-post-image" width="%3$d" height="%4$d" loading="lazy" />',
			\esc_url( (string) $fallback['url'] ),
			\esc_attr( (string) $alt ),
			(int) ( $fallback['width'] ?? 1672 ),
			(int) ( $fallback['height'] ?? 941 )
		);

		if ( ! empty( $block['attrs']['isLink'] ) && $post_id > 0 ) {
			$img_html = sprintf(
				'<a href="%1$s" target="_self">%2$s</a>',
				\esc_url( (string) \get_permalink( $post_id ) ),
				$img_html
			);
		}

		return sprintf(
			'<figure class="%1$s">%2$s</figure>',
			\esc_attr( implode( ' ', $classes ) ),
			$img_html
		);
	}

	/**
	 * Filter get_the_post_thumbnail() HTML output.
	 *
	 * @param string       $html              The post thumbnail HTML.
	 * @param int          $post_id           The post ID.
	 * @param int          $post_thumbnail_id The thumbnail attachment ID.
	 * @param string|int[] $size              The requested image size.
	 * @param mixed        $attr              Query string or array of attributes.
	 * @return string
	 */
	public function filter_post_thumbnail_html( string $html, int $post_id, int $post_thumbnail_id, $size, $attr ): string {
		if ( $this->is_featured_image_disabled() ) {
			return '';
		}

		if ( ! empty( trim( $html ) ) ) {
			return $html;
		}

		if ( ! $this->is_fallback_enabled() ) {
			return '';
		}

		$fallback = $this->get_random_fallback_image( $post_id );
		$alt      = \get_the_title( $post_id );
		if ( empty( $alt ) ) {
			$alt = (string) $fallback['alt'];
		}

		return sprintf(
			'<img src="%1$s" alt="%2$s" class="attachment-post-thumbnail size-post-thumbnail wp-post-image mwp-featured-image-fallback" width="%3$d" height="%4$d" loading="lazy" />',
			\esc_url( (string) $fallback['url'] ),
			\esc_attr( (string) $alt ),
			(int) ( $fallback['width'] ?? 1672 ),
			(int) ( $fallback['height'] ?? 941 )
		);
	}

	/**
	 * Prepend a featured image or fallback to singular content if no block was rendered.
	 *
	 * @param string $content The post or page content.
	 * @return string
	 */
	public function filter_the_content( string $content ): string {
		if ( ! \is_singular( array( 'page', 'post' ) ) || ! \in_the_loop() || ! \is_main_query() ) {
			return $content;
		}

		if ( $this->is_featured_image_disabled() ) {
			return $content;
		}

		// Avoid double rendering if the template already has a post-featured-image block.
		if ( $this->rendered ) {
			return $content;
		}

		$post_id = (int) \get_the_ID();

		if ( \has_post_thumbnail( $post_id ) ) {
			$this->rendered = true;
			$image_html     = (string) \get_the_post_thumbnail(
				$post_id,
				'full',
				array( 'class' => 'attachment-post-thumbnail size-post-thumbnail wp-post-image' )
			);
		} elseif ( ! $this->is_fallback_enabled() ) {
			return $content;
		} else {
			$this->rendered = true;
			$fallback       = $this->get_random_fallback_image( $post_id );
			$alt        = \get_the_title( $post_id );
			if ( empty( $alt ) ) {
				$alt = (string) $fallback['alt'];
			}
			$image_html = sprintf(
				'<img src="%1$s" alt="%2$s" class="attachment-post-thumbnail size-post-thumbnail wp-post-image mwp-featured-image-fallback" width="%3$d" height="%4$d" loading="lazy" />',
				\esc_url( (string) $fallback['url'] ),
				\esc_attr( (string) $alt ),
				(int) ( $fallback['width'] ?? 1672 ),
				(int) ( $fallback['height'] ?? 941 )
			);
		}

		$figure = sprintf(
			'<figure class="wp-block-post-featured-image aligncenter" style="margin-bottom: 2.5rem;">%s</figure>',
			$image_html
		);

		return $figure . $content;
	}

	/**
	 * Render Open Graph and Twitter card meta tags in the document head.
	 *
	 * @return void
	 */
	public function render_open_graph_meta(): void {
		$template   = \function_exists( 'get_template' ) ? (string) \get_template() : '';
		$stylesheet = \function_exists( 'get_stylesheet' ) ? (string) \get_stylesheet() : '';
		$is_govmint = ( 'mwp_govmint' === $template || 'mwp_govmint' === $stylesheet );

		$post_id      = ( \is_singular() || \is_front_page() || \is_home() ) && function_exists( 'get_queried_object_id' )
			? (int) \get_queried_object_id()
			: ( \is_singular() ? (int) \get_the_ID() : 0 );
		$image_url    = '';
		$fallback     = null;
		$thumb_width  = 0;
		$thumb_height = 0;
		$thumb_mime   = '';

		if ( $is_govmint ) {
			$custom_url = (string) \apply_filters( 'mwp_featured_image_fallback_url', '', $post_id > 0 ? $post_id : null );
			if ( '' !== $custom_url ) {
				$image_url = $custom_url;
			} elseif ( \function_exists( 'ModernWordPress\Theme\Govmint\get_default_og_image_url' ) ) {
				$image_url = \ModernWordPress\Theme\Govmint\get_default_og_image_url();
			} else {
				$image_url = \function_exists( 'get_template_directory_uri' )
					? \get_template_directory_uri() . '/assets/images/og-govmint.png'
					: \home_url( '/wp-content/themes/mwp_govmint/assets/images/og-govmint.png' );
			}
			$og_width  = 1200;
			$og_height = 630;
			$mime_type = 'image/png';
		} else {
			$og_thumb_id = $post_id > 0 ? (int) \get_post_meta( $post_id, '_mwp_og_image_id', true ) : 0;
			$thumb_id    = $og_thumb_id > 0
				? $og_thumb_id
				: ( $post_id > 0 && \has_post_thumbnail( $post_id ) ? (int) \get_post_thumbnail_id( $post_id ) : 0 );
			if ( $thumb_id > 0 ) {
				$thumb = \wp_get_attachment_image_url( $thumb_id, 'full' );
				if ( is_string( $thumb ) && ! empty( $thumb ) ) {
					$image_url = $thumb;
					if ( function_exists( 'wp_get_attachment_metadata' ) ) {
						$attach_meta = \wp_get_attachment_metadata( $thumb_id );
						if ( is_array( $attach_meta ) ) {
							$thumb_width  = (int) ( $attach_meta['width'] ?? 0 );
							$thumb_height = (int) ( $attach_meta['height'] ?? 0 );
						}
					}
					if ( str_ends_with( strtolower( $image_url ), '.webp' ) ) {
						$thumb_mime = 'image/webp';
					} elseif ( function_exists( 'get_post_mime_type' ) ) {
						$mime = \get_post_mime_type( $thumb_id );
						if ( is_string( $mime ) && '' !== $mime ) {
							$thumb_mime = $mime;
						}
					}
				}
			}

			if ( empty( $image_url ) ) {
				$fallback  = $this->get_random_fallback_image( $post_id > 0 ? $post_id : null );
				$image_url = (string) $fallback['url'];
			}
		}

		if ( empty( $image_url ) ) {
			return;
		}

		if ( \is_singular() && $post_id > 0 ) {
			$title = (string) \get_the_title( $post_id );
			$type  = 'article';
		} elseif ( \function_exists( 'wp_get_document_title' ) ) {
			$doc_title = (string) \wp_get_document_title();
			$title     = '' !== trim( $doc_title ) ? $doc_title : (string) \get_bloginfo( 'name' );
			$type      = 'website';
		} else {
			$title = (string) \get_bloginfo( 'name' );
			$type  = 'website';
		}

		if ( ! $is_govmint ) {
			$og_width  = $thumb_width > 0 ? $thumb_width : ( isset( $fallback['width'] ) ? (int) $fallback['width'] : 1672 );
			$og_height = $thumb_height > 0 ? $thumb_height : ( isset( $fallback['height'] ) ? (int) $fallback['height'] : 941 );
			$mime_type = '' !== $thumb_mime
				? $thumb_mime
				: ( isset( $fallback['mime_type'] )
					? (string) $fallback['mime_type']
					: ( str_ends_with( strtolower( (string) ( $fallback['filename'] ?? '' ) ), '.webp' ) ? 'image/webp' : 'image/png' ) );
		}

		echo "\n<!-- Modern WordPress // Open Graph & Social Cards -->\n";
		$description = '';
		if ( \is_singular() && $post_id > 0 && function_exists( 'get_the_excerpt' ) ) {
			$excerpt = \get_the_excerpt( $post_id );
			if ( '' !== trim( $excerpt ) ) {
				$description = function_exists( 'wp_strip_all_tags' ) ? \wp_strip_all_tags( $excerpt ) : (string) \preg_replace( '@<[^>]*?>@u', '', $excerpt );
			}
		} elseif ( ( ( function_exists( 'is_category' ) && \is_category() ) || ( function_exists( 'is_tag' ) && \is_tag() ) || ( function_exists( 'is_tax' ) && \is_tax() ) ) && function_exists( 'term_description' ) ) {
			$term_desc = (string) \term_description();
			if ( '' !== trim( $term_desc ) ) {
				$description = function_exists( 'wp_strip_all_tags' ) ? \wp_strip_all_tags( $term_desc ) : (string) \preg_replace( '@<[^>]*?>@u', '', $term_desc );
			}
		}
		if ( '' === $description && function_exists( 'get_bloginfo' ) ) {
			$desc = (string) \get_bloginfo( 'description' );
			if ( '' !== trim( $desc ) ) {
				$description = $desc;
			}
		}
		if ( '' === $description && function_exists( 'get_bloginfo' ) ) {
			$description = (string) \get_bloginfo( 'name' );
		}

		if ( '' !== $description ) {
			printf( '<meta name="description" content="%s" />' . "\n", \esc_attr( $description ) );
			printf( '<meta property="og:description" content="%s" />' . "\n", \esc_attr( $description ) );
			printf( '<meta name="twitter:description" content="%s" />' . "\n", \esc_attr( $description ) );
		}

		printf( '<meta property="og:title" content="%s" />' . "\n", \esc_attr( $title ) );
		printf( '<meta property="og:type" content="%s" />' . "\n", \esc_attr( $type ) );
		printf( '<meta property="og:image" content="%s" />' . "\n", \esc_url( $image_url ) );
		printf( '<meta property="og:image:width" content="%d" />' . "\n", \absint( $og_width ) );
		printf( '<meta property="og:image:height" content="%d" />' . "\n", \absint( $og_height ) );
		printf( '<meta property="og:image:type" content="%s" />' . "\n", \esc_attr( $mime_type ) );
		echo '<meta name="twitter:card" content="summary_large_image" />' . "\n";
		printf( '<meta name="twitter:title" content="%s" />' . "\n", \esc_attr( $title ) );
		printf( '<meta name="twitter:image" content="%s" />' . "\n", \esc_url( $image_url ) );
	}

	/**
	 * Reset internal state for test fixtures.
	 *
	 * @return void
	 */
	public function reset_state(): void {
		$this->fallbacks       = array();
		$this->global_fallback = null;
		$this->rendered        = false;
	}
}

<?php
/**
 * Modern WordPress Publishing Plugin Bootstrap Class.
 *
 * @package ModernWordPress\Publishing
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing;

use ModernWordPress\Publishing\Admin\SettingsController;
use ModernWordPress\Publishing\Cli\SyncCommand;
use ModernWordPress\Publishing\Services\BookBlockService;
use ModernWordPress\Publishing\Services\BookPostTypeService;
use ModernWordPress\Publishing\Services\ChapterPostTypeService;

/**
 * Class Plugin
 */
final class Plugin {

	/**
	 * Plugin version baseline constant.
	 */
	public const VERSION = '0.7.1';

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
	 * Retrieve the singleton plugin instance.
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
	 * Initialise plugin services and hooks.
	 *
	 * @return void
	 */
	public function boot(): void {
		BookPostTypeService::get_instance()->register();
		ChapterPostTypeService::get_instance()->register();
		BookBlockService::get_instance()->register();

		\add_filter( 'mwp_featured_image_fallback_url', array( $this, 'filter_featured_image_fallback_url' ), 20, 2 );
		\add_action( 'wp_head', array( $this, 'render_standalone_og_meta' ), 5 );

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}

		if ( defined( 'WP_CLI' ) && \WP_CLI ) {
			SyncCommand::register();
		}
	}

	/**
	 * Retrieve the default Modern Publishing Open Graph image URL.
	 *
	 * @return string Image URL.
	 */
	public function get_default_og_image_url(): string {
		$plugin_file = dirname( __DIR__ ) . '/mwp-publishing.php';
		if ( \function_exists( 'plugins_url' ) ) {
			return \plugins_url( 'assets/images/og-modern-publishing.png', $plugin_file );
		}
		return \home_url( '/wp-content/plugins/mwp-publishing/assets/images/og-modern-publishing.png' );
	}

	/**
	 * Override the featured image fallback URL with the Modern Publishing default Open Graph image.
	 *
	 * @param string   $url     Existing fallback image URL.
	 * @param int|null $post_id Optional post ID.
	 * @return string Resolved image URL.
	 */
	public function filter_featured_image_fallback_url( string $url, ?int $post_id = null ): string {
		unset( $url, $post_id );
		return $this->get_default_og_image_url();
	}

	/**
	 * Render fallback Open Graph and Twitter card meta tags if mwp-core is inactive.
	 *
	 * @return void
	 */
	public function render_standalone_og_meta(): void {
		if ( \class_exists( '\ModernWordPress\Core\Services\FeaturedImageService' ) ) {
			return;
		}

		$post_id   = ( \is_singular() || \is_front_page() || \is_home() ) && \function_exists( 'get_queried_object_id' )
			? (int) \get_queried_object_id()
			: ( \is_singular() ? (int) \get_the_ID() : 0 );
		$image_url = '';
		$og_width  = 1200;
		$og_height = 630;
		$mime_type = 'image/png';

		$og_thumb_id = $post_id > 0 ? (int) \get_post_meta( $post_id, '_mwp_og_image_id', true ) : 0;
		$thumb_id    = $og_thumb_id > 0
			? $og_thumb_id
			: ( $post_id > 0 && \has_post_thumbnail( $post_id ) ? (int) \get_post_thumbnail_id( $post_id ) : 0 );
		if ( $thumb_id > 0 ) {
			$thumb = \wp_get_attachment_image_url( $thumb_id, 'full' );
			if ( is_string( $thumb ) && '' !== $thumb ) {
				$image_url = $thumb;
				$meta      = \function_exists( 'wp_get_attachment_metadata' ) ? \wp_get_attachment_metadata( $thumb_id ) : null;
				if ( is_array( $meta ) ) {
					$og_width  = (int) ( $meta['width'] ?? 1200 );
					$og_height = (int) ( $meta['height'] ?? 630 );
				}
				$mime = \function_exists( 'get_post_mime_type' ) ? \get_post_mime_type( $thumb_id ) : '';
				if ( is_string( $mime ) && '' !== $mime ) {
					$mime_type = $mime;
				}
			}
		}

		if ( '' === $image_url ) {
			$image_url = $this->get_default_og_image_url();
		}

		$title = \is_singular() && $post_id > 0
			? (string) \get_the_title( $post_id )
			: ( \function_exists( 'wp_get_document_title' ) ? (string) \wp_get_document_title() : (string) \get_bloginfo( 'name' ) );
		$type  = \is_singular() && $post_id > 0 ? 'article' : 'website';

		echo "\n<!-- Modern Publishing // Open Graph & Social Cards -->\n";
		\printf( '<meta property="og:title" content="%s" />' . "\n", \esc_attr( $title ) );
		\printf( '<meta property="og:type" content="%s" />' . "\n", \esc_attr( $type ) );
		\printf( '<meta property="og:image" content="%s" />' . "\n", \esc_url( $image_url ) );
		\printf( '<meta property="og:image:width" content="%d" />' . "\n", \absint( $og_width ) );
		\printf( '<meta property="og:image:height" content="%d" />' . "\n", \absint( $og_height ) );
		\printf( '<meta property="og:image:type" content="%s" />' . "\n", \esc_attr( $mime_type ) );
		echo '<meta name="twitter:card" content="summary_large_image" />' . "\n";
		\printf( '<meta name="twitter:title" content="%s" />' . "\n", \esc_attr( $title ) );
		\printf( '<meta name="twitter:image" content="%s" />' . "\n", \esc_url( $image_url ) );
	}

	/**
	 * Plugin activation hook.
	 *
	 * @return void
	 */
	public static function activate(): void {
		BookPostTypeService::get_instance()->register_post_type();
		ChapterPostTypeService::get_instance()->register_post_type();
		\flush_rewrite_rules();
	}

	/**
	 * Plugin deactivation hook.
	 *
	 * @return void
	 */
	public static function deactivate(): void {
		\flush_rewrite_rules();
	}
}

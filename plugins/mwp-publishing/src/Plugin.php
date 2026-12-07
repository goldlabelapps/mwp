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
		\add_filter( 'render_block_core/template-part', array( $this, 'filter_footer_categories_heading' ), 10, 2 );
		\add_filter( 'get_site_icon_url', array( $this, 'filter_site_icon_url' ), 15, 2 );
		\add_filter( 'site_icon_meta_tags', array( $this, 'filter_site_icon_meta_tags' ), 15 );
		\add_filter( 'render_block_core/site-logo', array( $this, 'filter_site_logo_block' ), 15, 2 );
		\add_filter( 'mwp_pwa_manifest_icons', array( $this, 'filter_pwa_manifest_icons' ), 15, 2 );
		\add_filter( 'mwp_pwa_apple_touch_icon', array( $this, 'filter_pwa_apple_touch_icon' ), 15, 2 );
		\add_action( 'wp_head', array( $this, 'render_standalone_og_meta' ), 5 );

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			SettingsController::get_instance()->register();
		}

		if ( defined( 'WP_CLI' ) && \WP_CLI ) {
			SyncCommand::register();
		}
	}

	/**
	 * Retrieve the URL for an asset inside the mwp-publishing plugin.
	 *
	 * @param string $relative_path Relative path under assets/.
	 * @return string Asset URL.
	 */
	public function get_asset_url( string $relative_path ): string {
		$clean_path  = ltrim( $relative_path, '/' );
		$plugin_file = dirname( __DIR__ ) . '/mwp-publishing.php';
		if ( \function_exists( 'plugins_url' ) ) {
			return \plugins_url( 'assets/' . $clean_path, $plugin_file );
		}
		return \home_url( '/wp-content/plugins/mwp-publishing/assets/' . $clean_path );
	}

	/**
	 * Resolve the nearest Modern Publishing PNG or SVG icon URL for a requested size.
	 *
	 * @param int $size Requested icon size in pixels.
	 * @return string Icon URL.
	 */
	public function get_site_icon_asset_url( int $size = 512 ): string {
		if ( $size <= 0 ) {
			return $this->get_asset_url( 'favicon.svg' );
		}

		$available_sizes = array( 16, 32, 48, 64, 96, 128, 150, 180, 192, 256, 270, 384, 512 );
		$matched         = 512;
		foreach ( $available_sizes as $candidate ) {
			if ( $candidate >= $size ) {
				$matched = $candidate;
				break;
			}
		}

		return $this->get_asset_url( 'icons/favicon-' . $matched . '.png' );
	}

	/**
	 * Override the default site icon URL with the Modern Publishing brand icon.
	 *
	 * @param string $url  Existing site icon URL.
	 * @param int    $size Requested icon size.
	 * @return string
	 */
	public function filter_site_icon_url( string $url, int $size = 512 ): string {
		unset( $url );
		return $this->get_site_icon_asset_url( $size );
	}

	/**
	 * Override site icon meta tags with Modern Publishing icons.
	 *
	 * @param array<int, string> $meta_tags Existing meta tags.
	 * @return array<int, string>
	 */
	public function filter_site_icon_meta_tags( array $meta_tags ): array {
		unset( $meta_tags );

		return array(
			sprintf( '<link rel="icon" type="image/svg+xml" href="%s" />', \esc_url( $this->get_asset_url( 'favicon.svg' ) ) ),
			sprintf( '<link rel="icon" type="image/png" sizes="32x32" href="%s" />', \esc_url( $this->get_asset_url( 'icons/favicon-32.png' ) ) ),
			sprintf( '<link rel="icon" type="image/png" sizes="192x192" href="%s" />', \esc_url( $this->get_asset_url( 'icons/favicon-192.png' ) ) ),
			sprintf( '<link rel="icon" type="image/png" sizes="512x512" href="%s" />', \esc_url( $this->get_asset_url( 'icons/favicon-512.png' ) ) ),
			sprintf( '<link rel="apple-touch-icon" sizes="180x180" href="%s" />', \esc_url( $this->get_asset_url( 'icons/apple-touch-icon.png' ) ) ),
			sprintf( '<meta name="msapplication-TileImage" content="%s" />', \esc_url( $this->get_asset_url( 'icons/favicon-270.png' ) ) ),
			sprintf( '<link rel="manifest" href="%s" />', \esc_url( \home_url( '/site.webmanifest' ) ) ),
		);
	}

	/**
	 * Render the Modern Publishing vector SVG in the header site-logo block.
	 *
	 * @param string               $block_content Rendered block HTML.
	 * @param array<string, mixed> $block         Parsed block array.
	 * @return string
	 */
	public function filter_site_logo_block( string $block_content, array $block ): string {
		unset( $block );

		$svg_path = dirname( __DIR__ ) . '/assets/favicon.svg';
		if ( ! file_exists( $svg_path ) ) {
			return $block_content;
		}

		$raw_svg = file_get_contents( $svg_path );
		if ( false === $raw_svg ) {
			return $block_content;
		}

		$site_title = \esc_attr( (string) \get_bloginfo( 'name', 'display' ) );
		$clean_svg  = preg_replace( '/<\?xml.*?\?>/i', '', $raw_svg );
		$clean_svg  = preg_replace( '/<!--.*?-->/s', '', (string) $clean_svg );
		$clean_svg  = preg_replace(
			'/<svg\b([^>]*)>/i',
			'<svg$1 class="custom-logo site-logo-svg" role="img" aria-label="' . $site_title . '" width="35" height="35" style="width:35px;height:35px;vertical-align:middle;display:block;">',
			(string) $clean_svg,
			1
		);

		return sprintf(
			'<div class="wp-block-site-logo"><a href="%s" class="custom-logo-link" rel="home" aria-label="%s">%s</a></div>',
			\esc_url( \home_url( '/' ) ),
			$site_title,
			trim( (string) $clean_svg )
		);
	}

	/**
	 * Override PWA manifest icons with Modern Publishing icons.
	 *
	 * @param array<int, array<string, string>> $icons     Existing manifest icons.
	 * @param string                            $site_slug Active site slug.
	 * @return array<int, array<string, string>>
	 */
	public function filter_pwa_manifest_icons( array $icons, string $site_slug = '' ): array {
		unset( $icons, $site_slug );

		return array(
			array(
				'src'     => $this->get_asset_url( 'icons/favicon-192.png' ),
				'sizes'   => '192x192',
				'type'    => 'image/png',
				'purpose' => 'any',
			),
			array(
				'src'     => $this->get_asset_url( 'icons/favicon-512.png' ),
				'sizes'   => '512x512',
				'type'    => 'image/png',
				'purpose' => 'any',
			),
			array(
				'src'     => $this->get_asset_url( 'favicon.svg' ),
				'sizes'   => 'any',
				'type'    => 'image/svg+xml',
				'purpose' => 'maskable',
			),
		);
	}

	/**
	 * Override the PWA Apple Touch Icon with the Modern Publishing 180x180 icon.
	 *
	 * @param string $apple_icon Existing Apple Touch Icon URL.
	 * @param string $site_slug  Active site slug.
	 * @return string
	 */
	public function filter_pwa_apple_touch_icon( string $apple_icon, string $site_slug = '' ): string {
		unset( $apple_icon, $site_slug );
		return $this->get_asset_url( 'icons/apple-touch-icon.png' );
	}

	/**
	 * Retrieve the default Modern Publishing Open Graph image URL.
	 *
	 * @return string Image URL.
	 */
	public function get_default_og_image_url(): string {
		return $this->get_asset_url( 'images/og-modern-publishing.png' );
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
	 * Rename the footer Categories menu heading to Authors on publishing sites.
	 *
	 * @param string               $block_content Rendered template-part HTML.
	 * @param array<string, mixed> $block         Parsed block data.
	 * @return string Filtered template-part HTML.
	 */
	public function filter_footer_categories_heading( string $block_content, array $block ): string {
		$attrs = isset( $block['attrs'] ) && is_array( $block['attrs'] ) ? $block['attrs'] : array();
		if ( ( $attrs['slug'] ?? '' ) !== 'footer' ) {
			return $block_content;
		}

		$updated = preg_replace(
			'/(<a\b[^>]*href=["\']\/categories\/["\'][^>]*>)\s*(?:Categories|Tags)\s*(<\/a>)/i',
			'$1Authors$2',
			$block_content,
			1
		);

		return is_string( $updated ) ? $updated : $block_content;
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

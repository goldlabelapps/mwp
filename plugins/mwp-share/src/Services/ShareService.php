<?php
/**
 * Modern WordPress Share Service.
 *
 * Implements core sharing orchestration, channel resolution, SVG icon mapping,
 * Action Dialog modal rendering, and front-end asset registration.
 *
 * @package ModernWordPress\Share\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Share\Services;

use ModernWordPress\Share\Plugin;

/**
 * Class ShareService
 */
final class ShareService {

	/**
	 * Script handle identifier.
	 */
	public const SCRIPT_HANDLE = 'mwp-share-script';

	/**
	 * Style handle identifier.
	 */
	public const STYLE_HANDLE = 'mwp-share-style';

	/**
	 * Maximum PDF attachment size in bytes (15 MB raw -> ~20 MB MIME-encoded).
	 */
	public const MAX_EMAIL_ATTACHMENT_BYTES = 15728640;

	/**
	 * REST API namespace for share actions.
	 */
	public const REST_NAMESPACE = 'mwp-share/v1';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Tracks whether the modal markup has already been rendered on the current request.
	 *
	 * @var bool
	 */
	private bool $modal_rendered = false;

	/**
	 * Settings service reference.
	 *
	 * @var SettingsService
	 */
	private SettingsService $settings;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings = SettingsService::get_instance();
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
	 * Register front-end hooks and asset delivery.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_assets' ) );
		\add_action( 'wp_footer', array( $this, 'render_footer_modal' ) );
		\add_action( 'rest_api_init', array( $this, 'register_rest_routes' ) );
	}

	/**
	 * Enqueue front-end CSS styles and JavaScript ES module.
	 *
	 * @return void
	 */
	public function enqueue_assets(): void {
		if ( ! $this->should_load_assets() ) {
			return;
		}

		$plugin_dir_url = function_exists( 'plugin_dir_url' )
			? \plugin_dir_url( dirname( __DIR__, 2 ) . '/mwp-share.php' )
			: '/wp-content/plugins/mwp-share/';

		$plugin_dir_path = dirname( __DIR__, 2 ) . '/';

		$css_path = $plugin_dir_path . 'assets/css/share.css';
		$js_path  = $plugin_dir_path . 'assets/js/share.js';

		$css_version = file_exists( $css_path ) ? (string) filemtime( $css_path ) : Plugin::get_version();
		$js_version  = file_exists( $js_path ) ? (string) filemtime( $js_path ) : Plugin::get_version();

		if ( function_exists( 'wp_enqueue_style' ) ) {
			\wp_enqueue_style(
				self::STYLE_HANDLE,
				$plugin_dir_url . 'assets/css/share.css',
				array(),
				$css_version
			);
		}

		if ( function_exists( 'wp_enqueue_script' ) ) {
			\wp_enqueue_script(
				self::SCRIPT_HANDLE,
				$plugin_dir_url . 'assets/js/share.js',
				array(),
				$js_version,
				true
			);
		}

		if ( function_exists( 'wp_localize_script' ) ) {
			\wp_localize_script(
				self::SCRIPT_HANDLE,
				'mwpShareConfig',
				array(
					'sendEndpoint' => function_exists( 'rest_url' ) ? \esc_url_raw( \rest_url( self::REST_NAMESPACE . '/send' ) ) : '/wp-json/' . self::REST_NAMESPACE . '/send',
					'nonce'        => function_exists( 'wp_create_nonce' ) ? \wp_create_nonce( 'wp_rest' ) : '',
					'maxPdfBytes'  => self::MAX_EMAIL_ATTACHMENT_BYTES,
				)
			);
		}
	}

	/**
	 * Determine whether assets should be enqueued on the current request.
	 *
	 * Front-end sharing is globally accessible via the header Settings modal.
	 *
	 * @return bool
	 */
	public function should_load_assets(): bool {
		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return false;
		}

		$load = true;
		if ( function_exists( 'is_singular' ) ) {
			$post_types = (array) $this->settings->get( 'post_types', array( 'post', 'lesson', 'page' ) );
			$load       = \is_singular( $post_types );
		}

		/**
		 * Filters whether mwp-share assets and footer modal should load.
		 *
		 * @param bool $load Whether to load assets.
		 */
		return (bool) apply_filters( 'mwp_share_should_load_assets', true );
	}

	/**
	 * Retrieve all supported sharing channels and metadata.
	 *
	 * @return array<string, array<string, mixed>>
	 */
	public function get_channels(): array {
		return array(
			'copy'     => array(
				'id'         => 'copy',
				'label'      => 'Copy link',
				'type'       => 'action',
				'aria_label' => 'Copy article link to clipboard',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
			),
			'native'   => array(
				'id'         => 'native',
				'label'      => 'Device share',
				'type'       => 'action',
				'aria_label' => 'Device share: Open system share sheet',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>',
			),
			'x'        => array(
				'id'         => 'x',
				'label'      => 'X (Twitter)',
				'type'       => 'link',
				'aria_label' => 'Share on X (Twitter)',
				'url'        => 'https://twitter.com/intent/tweet?url={url}&text={title}',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
			),
			'linkedin' => array(
				'id'         => 'linkedin',
				'label'      => 'LinkedIn',
				'type'       => 'link',
				'aria_label' => 'Share on LinkedIn',
				'url'        => 'https://www.linkedin.com/sharing/share-offsite/?url={url}',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',
			),
			'whatsapp' => array(
				'id'         => 'whatsapp',
				'label'      => 'WhatsApp',
				'type'       => 'link',
				'aria_label' => 'Share on WhatsApp',
				'url'        => 'https://api.whatsapp.com/send?text={title}%20{url}',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>',
			),
			'bluesky'  => array(
				'id'         => 'bluesky',
				'label'      => 'Bluesky',
				'type'       => 'link',
				'aria_label' => 'Share on Bluesky',
				'url'        => 'https://bsky.app/intent/compose?text={title}%20{url}',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 568 501" fill="currentColor" aria-hidden="true"><path d="M123.12 35.77C186.72 82.52 264.44 191.03 284 231.54c19.56-40.51 97.28-149.02 160.88-195.77C490.72-2.92 568-24.81 568 64.24c0 17.81-10.2 149.77-16.19 171.18-20.8 74.37-96.67 93.36-163.81 81.95 117.27 20 147.28 86.42 82.69 152.92-78.29 80.6-160.29-21.75-186.69-79.52-26.4 57.77-108.4 160.12-186.69 79.52-64.59-66.5-34.58-132.92 82.69-152.92C112.86 328.78 37 309.79 16.19 235.42 10.2 214.01 0 82.05 0 64.24 0-24.81 77.28-2.92 123.12 35.77z"/></svg>',
			),
			'reddit'   => array(
				'id'         => 'reddit',
				'label'      => 'Reddit',
				'type'       => 'link',
				'aria_label' => 'Share on Reddit',
				'url'        => 'https://reddit.com/submit?url={url}&title={title}',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.702zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>',
			),
			'facebook' => array(
				'id'         => 'facebook',
				'label'      => 'Facebook',
				'type'       => 'link',
				'aria_label' => 'Share on Facebook',
				'url'        => 'https://www.facebook.com/sharer/sharer.php?u={url}',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
			),
			'qr'       => array(
				'id'         => 'qr',
				'label'      => 'QR code',
				'type'       => 'action',
				'aria_label' => 'Display QR code for mobile scanning',
				'icon'       => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
			),
		);
	}

	/**
	 * Build the outbound URL for a specific sharing channel.
	 *
	 * @param string $channel Channel key.
	 * @param string $url Target post URL.
	 * @param string $title Target post title.
	 * @return string Outbound URL.
	 */
	public function get_share_url( string $channel, string $url, string $title ): string {
		$channels = $this->get_channels();
		if ( ! isset( $channels[ $channel ]['url'] ) ) {
			return '';
		}

		$raw_template = (string) $channels[ $channel ]['url'];
		$encoded_url  = rawurlencode( $url );
		$encoded_tit  = rawurlencode( $title );

		$replaced = str_replace(
			array( '{url}', '{title}' ),
			array( $encoded_url, $encoded_tit ),
			$raw_template
		);

		return $replaced;
	}

	/**
	 * Render the primary Action Dialog trigger button or compact share bar.
	 *
	 * @param int|\WP_Post|null    $post Target post object or ID.
	 * @param array<string, mixed> $args Presentation arguments.
	 * @return string HTML mark-up.
	 */
	public function render_share_bar( mixed $post = null, array $args = array() ): string {
		unset( $args );
		$resolved_post = $this->resolve_post( $post );
		if ( ! $resolved_post ) {
			return '';
		}

		$post_id    = (int) ( $resolved_post->ID ?? 0 );
		$post_url   = function_exists( 'get_permalink' ) ? (string) \get_permalink( $post_id ) : '';
		$post_title = function_exists( 'get_the_title' ) ? (string) \get_the_title( $post_id ) : '';
		$preview    = $this->resolve_preview_meta( $post_id );

		$button_label = (string) $this->settings->get( 'button_label', 'Share' );
		$dialog_title = (string) $this->settings->get( 'dialog_title', 'Share' );
		if ( 'Share this article' === $dialog_title ) {
			$dialog_title = 'Share';
		}

		// Assemble share bar wrapper.
		$output  = '<div class="mwp-share-container" data-post-id="' . esc_attr( (string) $post_id ) . '" data-url="' . esc_url( $post_url ) . '" data-title="' . esc_attr( $post_title ) . '" data-description="' . esc_attr( $preview['description'] ) . '" data-image="' . esc_url( $preview['image'] ) . '">';
		$output .= '<div class="mwp-share-bar" role="region" aria-label="' . esc_attr__( 'Article sharing options', 'mwp-share' ) . '">';

		// Primary Action Dialog trigger button.
		$output .= sprintf(
			'<button type="button" class="mwp-share-trigger-btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="mwp-share-dialog" aria-label="%1$s">',
			esc_attr( sprintf( '%s: %s', $button_label, $post_title ) )
		);
		$output .= '<svg class="mwp-share-btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>';
		$output .= '<span class="mwp-share-btn-text">' . esc_html( $button_label ) . '</span>';
		$output .= '</button>';

		// Direct quick copy link trigger button.
		$output .= sprintf(
			'<button type="button" class="mwp-share-quick-copy-btn" data-url="%1$s" aria-label="%2$s" title="%2$s">',
			esc_url( $post_url ),
			esc_attr__( 'Copy link to clipboard', 'mwp-share' )
		);
		$output .= '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
		$output .= '<span class="mwp-share-quick-copy-feedback" aria-live="polite"></span>';
		$output .= '</button>';

		$output .= '</div>'; // .mwp-share-bar
		$output .= '</div>'; // .mwp-share-container

		return $output;
	}

	/**
	 * Render the unified Action Dialog modal markup into the footer.
	 *
	 * Adheres to Invariant 23:
	 * - Mobile: fullscreen sheet or bottom drawer with smooth dismiss and scroll lock.
	 * - Desktop: clean anchored popover / modal dialog with branded icon badge, clear heading, close triggers, and outside-click listeners.
	 *
	 * @return void
	 */
	public function render_footer_modal(): void {
		if ( $this->modal_rendered || ! $this->should_load_assets() ) {
			return;
		}

		$post_id    = function_exists( 'get_the_ID' ) ? (int) \get_the_ID() : 0;
		$post_url   = function_exists( 'get_permalink' ) && $post_id > 0 ? (string) \get_permalink( $post_id ) : '';
		$post_title = function_exists( 'get_the_title' ) && $post_id > 0 ? (string) \get_the_title( $post_id ) : '';

		if ( empty( $post_url ) && function_exists( 'home_url' ) ) {
			$post_url = \home_url( '/' );
		}
		if ( empty( $post_title ) && function_exists( 'get_bloginfo' ) ) {
			$post_title = (string) \get_bloginfo( 'name' );
		}

		$preview = $this->resolve_preview_meta( $post_id );

		echo $this->render_action_dialog( $post_url, $post_title, $preview['description'], $preview['image'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Sanitised by render_action_dialog.
		$this->modal_rendered = true;
	}

	/**
	 * Resolve Open Graph and Twitter card preview metadata for a post or site.
	 *
	 * @param int $post_id WordPress post ID, or 0 for non-singular views.
	 * @return array{description: string, image: string}
	 */
	private function resolve_preview_meta( int $post_id ): array {
		$description = '';
		if ( $post_id > 0 && function_exists( 'get_the_excerpt' ) ) {
			$excerpt = (string) \get_the_excerpt( $post_id );
			if ( '' !== trim( $excerpt ) ) {
				$description = function_exists( 'wp_strip_all_tags' )
					? (string) \wp_strip_all_tags( $excerpt )
					: (string) preg_replace( '@<[^>]*?>@u', '', $excerpt );
			}
		}
		if ( '' === $description && function_exists( 'get_bloginfo' ) ) {
			$description = (string) \get_bloginfo( 'description' );
		}

		$image = '';
		if ( $post_id > 0 && function_exists( 'get_the_post_thumbnail_url' ) ) {
			$thumb = \get_the_post_thumbnail_url( $post_id, 'full' );
			if ( is_string( $thumb ) && '' !== $thumb ) {
				$image = $thumb;
			}
		}
		if ( '' === $image && function_exists( 'apply_filters' ) ) {
			$fallback = (string) \apply_filters( 'mwp_featured_image_fallback_url', '', $post_id > 0 ? $post_id : null );
			if ( '' !== $fallback ) {
				$image = $fallback;
			}
		}

		return array(
			'description' => trim( $description ),
			'image'       => trim( $image ),
		);
	}

	/**
	 * Construct the Action Dialog modal HTML.
	 *
	 * @param string $url         Canonical URL to share.
	 * @param string $title       Canonical article title.
	 * @param string $description Optional Open Graph / Twitter card description.
	 * @param string $image       Optional Open Graph / Twitter card image URL.
	 * @return string HTML mark-up.
	 */
	public function render_action_dialog( string $url = '', string $title = '', string $description = '', string $image = '' ): string {
		$all_channels  = $this->get_channels();
		$enabled_slugs = (array) $this->settings->get( 'enabled_channels', array_keys( $all_channels ) );
		$dialog_title  = (string) $this->settings->get( 'dialog_title', 'Share' );
		if ( 'Share this article' === $dialog_title ) {
			$dialog_title = 'Share';
		}
		$enable_qr     = (bool) $this->settings->get( 'enable_qr', true );
		$qr_svg        = ( $enable_qr && '' !== $url ) ? QrCodeService::get_instance()->generate_svg( $url, 160 ) : '';

		$output  = '<div id="mwp-share-modal-root" class="mwp-action-dialog-overlay" aria-hidden="true" style="display:none;">';
		$output .= '<div class="mwp-action-dialog-backdrop" tabindex="-1"></div>';
		$output .= '<div class="mwp-action-dialog-frame" role="dialog" aria-modal="true" aria-labelledby="mwp-share-dialog-title" id="mwp-share-dialog">';

		// Dialog header.
		$output .= '<div class="mwp-action-dialog-header">';
		$output .= '<div class="mwp-action-dialog-badge mwp-share-dialog-badge">';
		$output .= '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>';
		$output .= '</div>'; // .mwp-action-dialog-badge
		$output .= '<h2 id="mwp-share-dialog-title" class="mwp-action-dialog-title screen-reader-text">' . esc_html( $dialog_title ) . '</h2>';
		$output .= '<button type="button" class="mwp-action-dialog-close-btn" aria-label="' . esc_attr__( 'Close share dialog', 'mwp-share' ) . '">';
		$output .= '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
		$output .= '</button>';
		$output .= '</div>'; // .mwp-action-dialog-header

		// Dialog body.
		$output .= '<div class="mwp-action-dialog-body">';

		// Social link preview card (Open Graph / Twitter card).
		$parsed_host = '' !== $url ? (string) parse_url( $url, PHP_URL_HOST ) : '';
		$domain      = (string) preg_replace( '/^www\./i', '', $parsed_host );
		$has_image   = '' !== trim( $image );
		$has_desc    = '' !== trim( $description );

		$output .= '<figure class="mwp-share-preview-card" id="mwp-share-preview-card">';
		$output .= '<div class="mwp-share-preview-media" id="mwp-share-preview-media"' . ( $has_image ? '' : ' style="display:none;"' ) . '>';
		$output .= '<img class="mwp-share-preview-image" id="mwp-share-preview-image" src="' . ( $has_image ? esc_url( $image ) : '' ) . '" alt="' . esc_attr( $title ) . '" loading="lazy" />';
		$output .= '</div>';
		$output .= '<figcaption class="mwp-share-preview-meta">';
		$output .= '<span class="mwp-share-preview-domain" id="mwp-share-preview-domain">' . esc_html( $domain ) . '</span>';
		$output .= '<p class="mwp-share-preview-title" id="mwp-share-preview-title">' . esc_html( $title ) . '</p>';
		$output .= '<p class="mwp-share-preview-description" id="mwp-share-preview-description"' . ( $has_desc ? '' : ' style="display:none;"' ) . '>' . esc_html( $description ) . '</p>';
		$output .= '</figcaption>';
		$output .= '</figure>';

		// Copy link section.
		$output .= '<div class="mwp-share-copy-row">';
		$output .= '<label for="mwp-share-copy-input" class="screen-reader-text">' . esc_html__( 'Article link', 'mwp-share' ) . '</label>';
		$output .= '<input type="text" id="mwp-share-copy-input" class="mwp-share-copy-input" readonly value="' . esc_url( $url ) . '" />';
		$output .= '<button type="button" class="mwp-share-copy-btn" id="mwp-share-copy-btn" aria-label="' . esc_attr__( 'Copy link', 'mwp-share' ) . '">';
		$output .= '<span class="mwp-share-copy-btn-text">' . esc_html__( 'Copy', 'mwp-share' ) . '</span>';
		$output .= '</button>';
		$output .= '</div>'; // .mwp-share-copy-row
		$output .= '<div id="mwp-share-copy-announcement" class="screen-reader-text" aria-live="polite"></div>';

		// Channels grid.
		$output .= '<div class="mwp-share-channels-grid" role="list">';
		foreach ( $enabled_slugs as $slug ) {
			if ( ! isset( $all_channels[ $slug ] ) ) {
				continue;
			}
			$ch = $all_channels[ $slug ];

			if ( 'action' === $ch['type'] ) {
				if ( 'copy' === $slug ) {
					continue; // Handled prominently above.
				}
				if ( 'qr' === $slug && ! $enable_qr ) {
					continue;
				}
				$output .= sprintf(
					'<div class="mwp-share-channel-item" role="listitem"><button type="button" class="mwp-share-channel-btn mwp-share-action-%1$s" data-action="%1$s" aria-label="%2$s">%3$s<span class="mwp-share-channel-label">%4$s</span></button></div>',
					esc_attr( $slug ),
					esc_attr( (string) $ch['aria_label'] ),
					$ch['icon'],
					esc_html( (string) $ch['label'] )
				);
			} else {
				$share_url = $this->get_share_url( $slug, $url, $title );
				$output   .= sprintf(
					'<div class="mwp-share-channel-item" role="listitem"><a href="%1$s" class="mwp-share-channel-btn mwp-share-link-%2$s" target="_blank" rel="noopener noreferrer" aria-label="%3$s">%4$s<span class="mwp-share-channel-label">%5$s</span></a></div>',
					esc_url( $share_url ),
					esc_attr( $slug ),
					esc_attr( (string) $ch['aria_label'] ),
					$ch['icon'],
					esc_html( (string) $ch['label'] )
				);
			}
		}
		$output .= '</div>'; // .mwp-share-channels-grid

		// Sovereign QR code drawer/panel.
		if ( $enable_qr ) {
			$output .= '<div class="mwp-share-qr-drawer" id="mwp-share-qr-drawer" style="display:none;" aria-hidden="true">';
			$output .= '<h3 class="mwp-share-qr-heading">' . esc_html__( 'Scan with mobile device', 'mwp-share' ) . '</h3>';
			$output .= '<div class="mwp-share-qr-container" id="mwp-share-qr-container">' . $qr_svg . '</div>';
			$output .= '</div>';
		}

		// Send mode email panel.
		$output .= '<div class="mwp-share-send-panel" id="mwp-share-send-panel" style="display:none;" aria-hidden="true">';
		$output .= '<form class="mwp-share-send-form" id="mwp-share-send-form" novalidate>';
		$output .= '<div class="mwp-share-send-field">';
		$output .= '<label for="mwp-share-send-email" class="mwp-share-send-label">' . esc_html__( 'Recipient email address', 'mwp-share' ) . '</label>';
		$output .= '<input type="email" id="mwp-share-send-email" name="email" class="mwp-share-send-input" required autocomplete="email" placeholder="name@example.com" />';
		$output .= '</div>';
		$output .= '<div class="mwp-share-send-attach-row" id="mwp-share-send-attach-row" style="display:none;">';
		$output .= '<label for="mwp-share-send-attach" class="mwp-share-send-checkbox-label">';
		$output .= '<input type="checkbox" id="mwp-share-send-attach" name="attach_pdf" value="1" class="mwp-share-send-checkbox" />';
		$output .= '<span id="mwp-share-send-attach-text" class="mwp-share-send-attach-text"></span>';
		$output .= '</label>';
		$output .= '</div>';
		$output .= '<div class="mwp-share-send-actions">';
		$output .= '<button type="submit" class="mwp-share-copy-btn mwp-share-send-submit-btn" id="mwp-share-send-submit">';
		$output .= '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>';
		$output .= '<span class="mwp-share-send-submit-text">' . esc_html__( 'Send', 'mwp-share' ) . '</span>';
		$output .= '</button>';
		$output .= '</div>';
		$output .= '<div id="mwp-share-send-status" class="mwp-share-send-status" role="status" aria-live="polite"></div>';
		$output .= '</form>';
		$output .= '</div>'; // .mwp-share-send-panel

		$output .= '</div>'; // .mwp-action-dialog-body

		// Bottom sheet mobile dismissal.
		$output .= '<div class="mwp-action-dialog-footer mwp-mobile-only">';
		$output .= '<button type="button" class="mwp-action-dialog-dismiss-btn">' . esc_html__( 'Done', 'mwp-share' ) . '</button>';
		$output .= '</div>';

		$output .= '</div>'; // .mwp-action-dialog-frame
		$output .= '</div>'; // #mwp-share-modal-root

		return $output;
	}

	/**
	 * Register REST API routes for Share actions.
	 *
	 * @return void
	 */
	public function register_rest_routes(): void {
		if ( ! function_exists( 'register_rest_route' ) ) {
			return;
		}

		\register_rest_route(
			self::REST_NAMESPACE,
			'/send',
			array(
				'methods'             => 'POST',
				'callback'            => array( $this, 'handle_send_request' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'email'      => array(
						'required'          => true,
						'type'              => 'string',
						'sanitize_callback' => 'sanitize_email',
					),
					'book_id'    => array(
						'required'          => false,
						'type'              => 'integer',
						'default'           => 0,
						'sanitize_callback' => 'absint',
					),
					'url'        => array(
						'required'          => false,
						'type'              => 'string',
						'default'           => '',
						'sanitize_callback' => 'esc_url_raw',
					),
					'title'      => array(
						'required'          => false,
						'type'              => 'string',
						'default'           => '',
						'sanitize_callback' => 'sanitize_text_field',
					),
					'attach_pdf' => array(
						'required'          => false,
						'type'              => 'boolean',
						'default'           => false,
						'sanitize_callback' => 'rest_sanitize_boolean',
					),
				),
			)
		);
	}

	/**
	 * Handle POST /mwp-share/v1/send to email a book/page link and optional PDF attachment.
	 *
	 * @param \WP_REST_Request $request REST request instance.
	 * @return \WP_REST_Response|\WP_Error
	 */
	public function handle_send_request( \WP_REST_Request $request ) {
		$email = \sanitize_email( (string) $request->get_param( 'email' ) );
		if ( '' === $email || ! \is_email( $email ) ) {
			return new \WP_Error(
				'mwp_share_invalid_email',
				\__( 'Please enter a valid email address.', 'mwp-share' ),
				array( 'status' => 400 )
			);
		}

		// Basic IP rate limiting (max 10 emails per 10 minutes).
		$remote_ip = isset( $_SERVER['REMOTE_ADDR'] ) ? (string) $_SERVER['REMOTE_ADDR'] : 'unknown';
		$rate_key  = 'mwp_share_send_' . md5( $remote_ip );
		$attempts  = (int) \get_transient( $rate_key );
		if ( $attempts >= 10 ) {
			return new \WP_Error(
				'mwp_share_rate_limited',
				\__( 'Too many emails sent recently. Please try again in a few minutes.', 'mwp-share' ),
				array( 'status' => 429 )
			);
		}

		$book_id    = \absint( $request->get_param( 'book_id' ) );
		$attach_pdf = (bool) $request->get_param( 'attach_pdf' );
		$raw_url    = \esc_url_raw( (string) $request->get_param( 'url' ) );
		$raw_title  = \sanitize_text_field( (string) $request->get_param( 'title' ) );

		$site_name = \wp_specialchars_decode( (string) \get_bloginfo( 'name' ), ENT_QUOTES );
		$home_url  = \home_url( '/' );
		$home_host = (string) \wp_parse_url( $home_url, PHP_URL_HOST );

		$url    = $home_url;
		$title  = $raw_title !== '' ? $raw_title : $site_name;
		$author = '';

		if ( $book_id > 0 ) {
			if ( 'book' !== \get_post_type( $book_id ) || 'publish' !== \get_post_status( $book_id ) ) {
				return new \WP_Error(
					'mwp_share_invalid_book',
					\__( 'The requested book could not be found.', 'mwp-share' ),
					array( 'status' => 404 )
				);
			}
			$url    = (string) \get_permalink( $book_id );
			$title  = \wp_specialchars_decode( (string) \get_the_title( $book_id ), ENT_QUOTES );
			$author = trim( (string) \get_post_meta( $book_id, '_mwp_book_author', true ) );
		} elseif ( '' !== $raw_url ) {
			$url_host = (string) \wp_parse_url( $raw_url, PHP_URL_HOST );
			if ( '' !== $url_host && strtolower( $url_host ) === strtolower( $home_host ) ) {
				$url = $raw_url;
			}
		}

		$attachments = array();
		if ( $attach_pdf ) {
			if ( $book_id <= 0 ) {
				return new \WP_Error(
					'mwp_share_no_pdf',
					\__( 'No PDF is available to attach for this item.', 'mwp-share' ),
					array( 'status' => 400 )
				);
			}

			$pdf_id   = (int) \get_post_meta( $book_id, '_mwp_book_interior_pdf_id', true );
			$pdf_path = $pdf_id > 0 ? (string) \get_attached_file( $pdf_id ) : '';
			if ( '' === $pdf_path || ! is_file( $pdf_path ) || ! is_readable( $pdf_path ) ) {
				return new \WP_Error(
					'mwp_share_pdf_missing',
					\__( 'The PDF file could not be found on the server.', 'mwp-share' ),
					array( 'status' => 404 )
				);
			}

			$pdf_size = (int) filesize( $pdf_path );
			if ( $pdf_size > self::MAX_EMAIL_ATTACHMENT_BYTES ) {
				return new \WP_Error(
					'mwp_share_pdf_too_large',
					sprintf(
						/* translators: %s: formatted maximum file size */
						\__( 'The PDF exceeds the %s email attachment limit. Uncheck Attach PDF to send the link instead.', 'mwp-share' ),
						\size_format( self::MAX_EMAIL_ATTACHMENT_BYTES )
					),
					array( 'status' => 400 )
				);
			}

			$attachments[] = $pdf_path;
		}

		$subject = $site_name !== '' ? sprintf( '%s — %s', $title, $site_name ) : $title;
		$lines   = array();
		$lines[] = $title . ( '' !== $author ? ' by ' . $author : '' );
		$lines[] = '';
		if ( ! empty( $attachments ) ) {
			$lines[] = \__( 'The PDF copy is attached to this email.', 'mwp-share' );
			$lines[] = '';
		}
		$lines[] = sprintf( '%s %s', \__( 'Read online:', 'mwp-share' ), $url );
		$lines[] = '';
		$lines[] = sprintf( '— %s', $site_name !== '' ? $site_name : $home_host );

		$headers = array( 'Content-Type: text/plain; charset=UTF-8' );
		$sent    = (bool) \wp_mail( $email, $subject, implode( "\n", $lines ), $headers, $attachments );

		if ( ! $sent ) {
			return new \WP_Error(
				'mwp_share_send_failed',
				\__( 'Unable to send the email right now. Please try again later.', 'mwp-share' ),
				array( 'status' => 500 )
			);
		}

		\set_transient( $rate_key, $attempts + 1, 10 * MINUTE_IN_SECONDS );

		return new \WP_REST_Response(
			array(
				'success' => true,
				'message' => sprintf(
					/* translators: %s: recipient email address */
					\__( 'Sent to %s.', 'mwp-share' ),
					$email
				),
			),
			200
		);
	}

	/**
	 * Resolve WordPress post object from varied input types.
	 *
	 * @param mixed $post Post ID or WP_Post object.
	 * @return object|null
	 */
	private function resolve_post( mixed $post ): ?object {
		if ( is_object( $post ) ) {
			return $post;
		}

		if ( is_numeric( $post ) && (int) $post > 0 && function_exists( 'get_post' ) ) {
			$resolved = \get_post( (int) $post );
			return is_object( $resolved ) ? $resolved : null;
		}

		if ( function_exists( 'get_the_ID' ) ) {
			$current_id = (int) \get_the_ID();
			if ( $current_id > 0 && function_exists( 'get_post' ) ) {
				$resolved = \get_post( $current_id );
				if ( is_object( $resolved ) ) {
					return $resolved;
				}
			}
		}

		if ( function_exists( 'get_post' ) ) {
			$global_post = \get_post();
			return is_object( $global_post ) ? $global_post : null;
		}

		return null;
	}
}

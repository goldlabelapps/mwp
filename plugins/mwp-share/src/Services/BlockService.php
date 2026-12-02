<?php
/**
 * Modern WordPress Share Block & Content Integration Service.
 *
 * Implements the [mwp_share] shortcode, Gutenberg block registration,
 * and automated single content injection.
 *
 * @package ModernWordPress\Share\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Share\Services;

/**
 * Class BlockService
 */
final class BlockService {

	/**
	 * Shortcode identifier.
	 */
	public const SHORTCODE_TAG = 'mwp_share';

	/**
	 * Gutenberg block name.
	 */
	public const BLOCK_NAME = 'mwp-share/buttons';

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
	 * Re-entrancy guard to prevent infinite recursion when rendering excerpts.
	 *
	 * @var bool
	 */
	private bool $is_filtering = false;

	/**
	 * Share service reference.
	 *
	 * @var ShareService
	 */
	private ShareService $share;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings = SettingsService::get_instance();
		$this->share    = ShareService::get_instance();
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
	 * Register shortcode, block type, and content filter hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_shortcode( self::SHORTCODE_TAG, array( $this, 'render_shortcode' ) );
		\add_action( 'init', array( $this, 'register_block' ) );
		\add_filter( 'the_content', array( $this, 'filter_content' ), 20 );
	}

	/**
	 * Register Gutenberg dynamic block.
	 *
	 * @return void
	 */
	public function register_block(): void {
		if ( function_exists( 'register_block_type' ) ) {
			\register_block_type(
				self::BLOCK_NAME,
				array(
					'api_version'     => '3',
					'title'           => 'MWP Share Buttons',
					'category'        => 'widgets',
					'description'     => 'Accessible social sharing button and Action Dialog modal trigger.',
					'render_callback' => array( $this, 'render_block' ),
					'supports'        => array(
						'align' => array( 'wide', 'full', 'center' ),
					),
				)
			);
		}
	}

	/**
	 * Render callback for Gutenberg block.
	 *
	 * @param array<string, mixed> $attributes Block attributes.
	 * @param string               $content Existing block content.
	 * @return string HTML output.
	 */
	public function render_block( array $attributes = array(), string $content = '' ): string {
		unset( $content );
		return $this->share->render_share_bar( null, $attributes );
	}

	/**
	 * Render callback for shortcode [mwp_share].
	 *
	 * @param array<string, mixed>|string $atts Shortcode attributes.
	 * @return string HTML output.
	 */
	public function render_shortcode( mixed $atts = array() ): string {
		$attributes = is_array( $atts ) ? $atts : array();
		return $this->share->render_share_bar( null, $attributes );
	}

	/**
	 * Filter the_content to automatically inject the share bar on single views.
	 *
	 * @param string $content Post content HTML.
	 * @return string Enriched post content.
	 */
	public function filter_content( string $content ): string {
		if ( $this->is_filtering || ! $this->should_auto_inject() ) {
			return $content;
		}

		$this->is_filtering = true;
		try {
			$share_markup = $this->share->render_share_bar();
		} finally {
			$this->is_filtering = false;
		}

		if ( '' === $share_markup ) {
			return $content;
		}

		$position = (string) $this->settings->get( 'display_position', 'bottom' );

		switch ( $position ) {
			case 'top':
				return $share_markup . $content;
			case 'both':
				return $share_markup . $content . $share_markup;
			case 'bottom':
			default:
				return $content . $share_markup;
		}
	}

	/**
	 * Determine whether content should be automatically enriched.
	 *
	 * @return bool
	 */
	private function should_auto_inject(): bool {
		if ( ! (bool) $this->settings->get( 'auto_display', true ) ) {
			return false;
		}

		if ( function_exists( 'is_feed' ) && \is_feed() ) {
			return false;
		}

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return false;
		}

		if ( function_exists( 'doing_filter' ) && \doing_filter( 'get_the_excerpt' ) ) {
			return false;
		}

		if ( function_exists( 'is_singular' ) ) {
			$post_types = (array) $this->settings->get( 'post_types', array( 'post', 'lesson', 'page' ) );
			if ( ! \is_singular( $post_types ) ) {
				return false;
			}
		}

		return true;
	}
}

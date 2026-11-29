<?php
/**
 * Modern WordPress Lingua Post Meta Box Controller.
 *
 * Provides editor UI for managing post language assignment, translation group linkage, and translation creation.
 *
 * @package ModernWordPress\Lingua\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Admin;

use ModernWordPress\Lingua\Services\SettingsService;
use ModernWordPress\Lingua\Services\TranslationService;

/**
 * Class PostMetaBoxController
 */
final class PostMetaBoxController {

	/**
	 * Meta box ID.
	 */
	public const META_BOX_ID = 'mwp_lingua_translations_box';

	/**
	 * Action identifier for creating translation drafts.
	 */
	public const ACTION_CREATE_TRANSLATION = 'mwp_lingua_create_translation';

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
	 * Translation service reference.
	 *
	 * @var TranslationService
	 */
	private TranslationService $translations;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->settings     = SettingsService::get_instance();
		$this->translations = TranslationService::get_instance();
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
	 * Register meta box hooks with WordPress.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'add_meta_boxes', array( $this, 'register_meta_box' ) );
		\add_action( 'admin_post_' . self::ACTION_CREATE_TRANSLATION, array( $this, 'handle_create_translation' ) );
	}

	/**
	 * Register meta box on post types.
	 *
	 * @return void
	 */
	public function register_meta_box(): void {
		$post_types = array( 'post', 'page' );

		foreach ( $post_types as $pt ) {
			if ( function_exists( 'add_meta_box' ) ) {
				\add_meta_box(
					self::META_BOX_ID,
					\__( 'Lingua // Translations & Localisation', 'mwp-lingua' ),
					array( $this, 'render_meta_box' ),
					$pt,
					'side',
					'default'
				);
			}
		}
	}

	/**
	 * Render the post meta box HTML.
	 *
	 * @param \WP_Post|object $post Active post object.
	 * @return void
	 */
	public function render_meta_box( mixed $post ): void {
		$post_obj = (object) $post;
		$post_id  = isset( $post_obj->ID ) ? (int) $post_obj->ID : 0;

		if ( $post_id <= 0 ) {
			echo '<p>' . esc_html__( 'Please save this post first to configure translations.', 'mwp-lingua' ) . '</p>';
			return;
		}

		$enabled_locales = $this->settings->get( 'enabled_locales', array( 'en_GB' ) );
		$supported       = $this->settings->get_supported_locales();
		$current_lang    = $this->translations->get_post_language( $post_id );
		$group_id        = $this->translations->get_translation_group( $post_id );
		$all_trans       = $this->translations->get_translations( $post_id );

		if ( function_exists( 'wp_nonce_field' ) ) {
			\wp_nonce_field( 'mwp_lingua_save_post_' . $post_id, 'mwp_lingua_meta_nonce' );
		}

		echo '<div class="mwp-lingua-metabox-content">';

		// Language select.
		echo '<p><strong><label for="mwp_lingua_lang">' . esc_html__( 'Language of this post:', 'mwp-lingua' ) . '</label></strong><br />';
		echo '<select name="mwp_lingua_lang" id="mwp_lingua_lang" style="width: 100%; margin-top: 4px;">';
		foreach ( $enabled_locales as $loc ) {
			$meta = $supported[ $loc ] ?? array(
				'flag'   => '🌐',
				'native' => $loc,
			);
			printf(
				'<option value="%s"%s>%s %s (%s)</option>',
				esc_attr( $loc ),
				selected( $current_lang, $loc, false ),
				esc_html( $meta['flag'] ),
				esc_html( $meta['native'] ),
				esc_html( $loc )
			);
		}
		echo '</select></p>';

		// Translation Group Info.
		if ( ! empty( $group_id ) ) {
			echo '<p style="font-size: 11px; color: #666; margin-bottom: 8px;">' . esc_html__( 'Group ID:', 'mwp-lingua' ) . ' <code>' . esc_html( $group_id ) . '</code></p>';
		}

		// Existing translations.
		echo '<div class="mwp-lingua-translations-list" style="margin-top: 12px; border-top: 1px solid #ddd; padding-top: 8px;">';
		echo '<strong>' . esc_html__( 'Translations:', 'mwp-lingua' ) . '</strong>';
		echo '<ul style="margin: 6px 0 12px 16px; list-style-type: disc;">';

		foreach ( $enabled_locales as $loc ) {
			$meta = $supported[ $loc ] ?? array(
				'flag'   => '🌐',
				'native' => $loc,
			);

			if ( isset( $all_trans[ $loc ] ) ) {
				$t_id       = $all_trans[ $loc ];
				$is_current = ( $t_id === $post_id );

				if ( $is_current ) {
					printf(
						'<li>%s <strong>%s</strong> <em>(%s)</em></li>',
						esc_html( $meta['flag'] ),
						esc_html( $meta['native'] ),
						esc_html__( 'current', 'mwp-lingua' )
					);
				} else {
					$edit_url = function_exists( 'admin_url' ) ? \admin_url( 'post.php?post=' . $t_id . '&action=edit' ) : '#';
					printf(
						'<li>%s <a href="%s">%s</a></li>',
						esc_html( $meta['flag'] ),
						esc_url( $edit_url ),
						esc_html( $meta['native'] )
					);
				}
			} else {
				// Missing translation: render create link.
				$create_nonce = function_exists( 'wp_create_nonce' ) ? \wp_create_nonce( 'mwp_lingua_create_' . $post_id . '_' . $loc ) : '';
				$create_url   = function_exists( 'admin_url' )
					? \admin_url(
						sprintf(
							'admin-post.php?action=%s&source_id=%d&target_locale=%s&_wpnonce=%s',
							self::ACTION_CREATE_TRANSLATION,
							$post_id,
							rawurlencode( $loc ),
							$create_nonce
						)
					)
					: '#';

				printf(
					'<li>%s %s &mdash; <a href="%s" style="text-decoration: underline;">+ %s</a></li>',
					esc_html( $meta['flag'] ),
					esc_html( $meta['native'] ),
					esc_url( $create_url ),
					esc_html__( 'Add translation', 'mwp-lingua' )
				);
			}
		}

		echo '</ul>';
		echo '</div>';

		echo '</div>';
	}

	/**
	 * Handle admin action for creating translation draft.
	 *
	 * @return void
	 */
	public function handle_create_translation(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$source_id = isset( $_GET['source_id'] ) ? (int) $_GET['source_id'] : 0;
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$target_locale = isset( $_GET['target_locale'] ) ? sanitize_text_field( wp_unslash( (string) $_GET['target_locale'] ) ) : '';
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$nonce = isset( $_GET['_wpnonce'] ) ? sanitize_text_field( wp_unslash( (string) $_GET['_wpnonce'] ) ) : '';

		if ( $source_id <= 0 || empty( $target_locale ) ) {
			if ( function_exists( 'wp_die' ) ) {
				\wp_die( esc_html__( 'Invalid source post or target locale.', 'mwp-lingua' ) );
			}
			return;
		}

		if ( ! function_exists( 'wp_verify_nonce' ) || ! \wp_verify_nonce( $nonce, 'mwp_lingua_create_' . $source_id . '_' . $target_locale ) ) {
			if ( function_exists( 'wp_die' ) ) {
				\wp_die( esc_html__( 'Security check failed. Please try again.', 'mwp-lingua' ) );
			}
			return;
		}

		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'edit_post', $source_id ) ) {
			if ( function_exists( 'wp_die' ) ) {
				\wp_die( esc_html__( 'You do not have permission to edit this post.', 'mwp-lingua' ) );
			}
			return;
		}

		$new_id = $this->translations->create_translation_draft( $source_id, $target_locale );

		if ( $new_id > 0 && function_exists( 'admin_url' ) && function_exists( 'wp_safe_redirect' ) ) {
			\wp_safe_redirect( \admin_url( 'post.php?post=' . $new_id . '&action=edit' ) );
			exit;
		}

		if ( function_exists( 'wp_die' ) ) {
			\wp_die( esc_html__( 'Failed to create translation draft.', 'mwp-lingua' ) );
		}
	}
}

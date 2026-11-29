<?php
/**
 * Modern WordPress Classic Editor & Anti-FSE Governance Service.
 *
 * Implements traditional WordPress editing screen enforcement (TinyMCE)
 * and Full Site Editing (FSE) Site Editor bypass across all instances.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class ClassicEditorService
 */
final class ClassicEditorService {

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
		\add_filter( 'use_block_editor_for_post_type', array( $this, 'filter_use_block_editor' ), 100, 2 );
		\add_filter( 'use_block_editor_for_post', array( $this, 'filter_use_block_editor' ), 100, 2 );
		\add_filter( 'use_widgets_block_editor', array( $this, 'filter_use_widgets_block_editor' ), 100, 1 );
		\add_action( 'admin_menu', array( $this, 'remove_site_editor_menu' ), 999 );
		\add_action( 'admin_init', array( $this, 'redirect_site_editor_screen' ) );
		\add_action( 'wp_before_admin_bar_render', array( $this, 'remove_admin_bar_site_editor' ) );
		\add_filter( 'tiny_mce_before_init', array( $this, 'filter_tiny_mce_before_init' ), 100, 2 );
		\add_action( 'admin_head', array( $this, 'render_admin_editor_light_mode_styles' ) );
	}

	/**
	 * Filter whether to use the block editor for a post or post type.
	 *
	 * @param bool  $use_block_editor Whether block editor is active.
	 * @param mixed $post_or_type     Post type slug or WP_Post instance.
	 * @return bool False when classic editor is enabled.
	 */
	public function filter_use_block_editor( bool $use_block_editor, mixed $post_or_type = null ): bool {
		unset( $post_or_type );
		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return $use_block_editor;
		}

		return false;
	}

	/**
	 * Filter whether to use the block editor for widgets.
	 *
	 * @param bool $use_widgets_block_editor Whether block editor is active for widgets.
	 * @return bool False when classic editor is enabled.
	 */
	public function filter_use_widgets_block_editor( bool $use_widgets_block_editor ): bool {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return $use_widgets_block_editor;
		}

		return false;
	}

	/**
	 * Remove the Appearance > Editor (Site Editor) submenu page to prevent trapping in FSE canvas.
	 *
	 * @return void
	 */
	public function remove_site_editor_menu(): void {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return;
		}

		if ( function_exists( 'remove_submenu_page' ) ) {
			\remove_submenu_page( 'themes.php', 'site-editor.php' );
		}
	}

	/**
	 * Redirect any direct navigation to site-editor.php back to the traditional post edit list.
	 *
	 * @return void
	 */
	public function redirect_site_editor_screen(): void {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return;
		}

		global $pagenow;
		if ( 'site-editor.php' === $pagenow && function_exists( 'wp_safe_redirect' ) && function_exists( 'admin_url' ) ) {
			\wp_safe_redirect( \admin_url( 'edit.php' ) );
			exit;
		}
	}

	/**
	 * Remove the "Edit site" node from the admin bar on the front end.
	 *
	 * @return void
	 */
	public function remove_admin_bar_site_editor(): void {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return;
		}

		global $wp_admin_bar;
		if ( is_object( $wp_admin_bar ) && method_exists( $wp_admin_bar, 'remove_node' ) ) {
			$wp_admin_bar->remove_node( 'site-editor' );
		}
	}

	/**
	 * Configure TinyMCE editor initialization settings to force light mode styling in the editing iframe.
	 *
	 * @param array<string, mixed> $init_array TinyMCE initialization parameters.
	 * @param string               $editor_id  Editor instance identifier (defaults to 'content').
	 * @return array<string, mixed> Filtered initialization array.
	 */
	public function filter_tiny_mce_before_init( array $init_array, string $editor_id = 'content' ): array {
		unset( $editor_id );

		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return $init_array;
		}

		$light_mode_css = 'html, body#tinymce.wp-editor { background: #ffffff !important; background-color: #ffffff !important; color: #111111 !important; color-scheme: light !important; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif !important; } '
			. 'body#tinymce.wp-editor p, body#tinymce.wp-editor li, body#tinymce.wp-editor td, body#tinymce.wp-editor th, body#tinymce.wp-editor blockquote { color: #111111 !important; } '
			. 'body#tinymce.wp-editor h1, body#tinymce.wp-editor h2, body#tinymce.wp-editor h3, body#tinymce.wp-editor h4, body#tinymce.wp-editor h5, body#tinymce.wp-editor h6 { color: #111111 !important; } '
			. 'body#tinymce.wp-editor a { color: #0073aa !important; } '
			. 'body#tinymce.wp-editor code, body#tinymce.wp-editor pre { background: #f6f7f7 !important; color: #111111 !important; border: 1px solid #dcdcde !important; }';

		if ( isset( $init_array['content_style'] ) && is_string( $init_array['content_style'] ) ) {
			$init_array['content_style'] .= ' ' . $light_mode_css;
		} else {
			$init_array['content_style'] = $light_mode_css;
		}

		return $init_array;
	}

	/**
	 * Render light mode CSS overrides for the classic editor textarea in the administrative head.
	 *
	 * @return void
	 */
	public function render_admin_editor_light_mode_styles(): void {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_classic_editor', false ) ) {
			return;
		}

		global $pagenow;
		if ( ! in_array( $pagenow, array( 'post.php', 'post-new.php' ), true ) ) {
			return;
		}

		?>
		<style id="mwp-classic-editor-light-mode">
			#wp-content-editor-container,
			#postdivrich textarea.wp-editor-area,
			.wp-editor-container textarea.wp-editor-area {
				background-color: #ffffff !important;
				color: #111111 !important;
				color-scheme: light !important;
			}
		</style>
		<?php
	}
}

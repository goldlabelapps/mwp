<?php
/**
 * Chapter Custom Post Type and Metadata Service.
 *
 * Registers the `chapter` post type under the Modern -> Publishing admin menu,
 * binds chapter metadata (parent book ID, subheader/meta description, icon,
 * order, and source file), and provides an editor sidebar and Classic fallback.
 *
 * @package ModernWordPress\Publishing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing\Services;

/**
 * Class ChapterPostTypeService
 */
final class ChapterPostTypeService {

	/**
	 * Custom post type slug.
	 */
	public const POST_TYPE = 'chapter';

	/**
	 * Meta box nonce action.
	 */
	private const NONCE_ACTION = 'mwp_publishing_save_chapter_meta';

	/**
	 * Meta box nonce field name.
	 */
	private const NONCE_NAME = 'mwp_publishing_chapter_nonce';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Private constructor.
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
	 * Register WordPress lifecycle hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'register_post_type' ) );
		\add_action( 'init', array( $this, 'register_post_meta' ) );
		\add_filter( 'mwp_admin_menu_categories', array( $this, 'register_menu_category' ) );
		\add_action( 'add_meta_boxes_' . self::POST_TYPE, array( $this, 'add_meta_box' ) );
		\add_action( 'save_post_' . self::POST_TYPE, array( $this, 'save_meta_box' ) );
		\add_action( 'save_post_' . self::POST_TYPE, array( $this, 'sync_excerpt_and_order' ), 20 );
		\add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_editor_assets' ) );
	}

	/**
	 * Register the `chapter` custom post type.
	 *
	 * @return void
	 */
	public function register_post_type(): void {
		$labels = array(
			'name'                  => \__( 'Chapters', 'mwp-publishing' ),
			'singular_name'         => \__( 'Chapter', 'mwp-publishing' ),
			'menu_name'             => \__( 'Chapters', 'mwp-publishing' ),
			'name_admin_bar'        => \__( 'Chapter', 'mwp-publishing' ),
			'add_new'               => \__( 'Add New', 'mwp-publishing' ),
			'add_new_item'          => \__( 'Add New Chapter', 'mwp-publishing' ),
			'new_item'              => \__( 'New Chapter', 'mwp-publishing' ),
			'edit_item'             => \__( 'Edit Chapter', 'mwp-publishing' ),
			'view_item'             => \__( 'View Chapter', 'mwp-publishing' ),
			'all_items'             => \__( 'Chapters', 'mwp-publishing' ),
			'search_items'          => \__( 'Search Chapters', 'mwp-publishing' ),
			'not_found'             => \__( 'No chapters found.', 'mwp-publishing' ),
			'not_found_in_trash'    => \__( 'No chapters found in Trash.', 'mwp-publishing' ),
			'featured_image'        => \__( 'Featured Image', 'mwp-publishing' ),
			'set_featured_image'    => \__( 'Set featured image', 'mwp-publishing' ),
			'remove_featured_image' => \__( 'Remove featured image', 'mwp-publishing' ),
			'use_featured_image'    => \__( 'Use as featured image', 'mwp-publishing' ),
		);

		\register_post_type(
			self::POST_TYPE,
			array(
				'labels'             => $labels,
				'public'             => true,
				'publicly_queryable' => true,
				'show_ui'            => true,
				'show_in_menu'       => 'modern-wordpress-settings',
				'show_in_rest'       => true,
				'query_var'          => true,
				'rewrite'            => array(
					'slug'       => 'chapters',
					'with_front' => false,
				),
				'capability_type'    => 'post',
				'has_archive'        => false,
				'hierarchical'       => false,
				'menu_position'      => null,
				'supports'           => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'page-attributes' ),
				'taxonomies'         => array( 'category', 'post_tag' ),
			)
		);
	}

	/**
	 * Route the Chapters post type into Modern -> Publishing.
	 *
	 * @param array<string, string> $map Existing submenu category map.
	 * @return array<string, string>
	 */
	public function register_menu_category( array $map ): array {
		$map[ 'edit.php?post_type=' . self::POST_TYPE ] = 'publishing';
		return $map;
	}

	/**
	 * Register post meta fields for `chapter` posts.
	 *
	 * @return void
	 */
	public function register_post_meta(): void {
		\register_post_meta(
			self::POST_TYPE,
			'_mwp_chapter_book_id',
			array(
				'type'              => 'integer',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'absint',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_chapter_subheader',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'sanitize_text_field',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_chapter_icon',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'esc_url_raw',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_chapter_order',
			array(
				'type'              => 'integer',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'absint',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);

		\register_post_meta(
			self::POST_TYPE,
			'_mwp_chapter_source_file',
			array(
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'sanitize_text_field',
				'auth_callback'     => static fn(): bool => \current_user_can( 'edit_posts' ),
			)
		);
	}

	/**
	 * Retrieve ordered `chapter` posts belonging to a given `book` post ID.
	 *
	 * @param int $book_id Parent book post ID.
	 * @return array<int, \WP_Post>
	 */
	public static function get_chapters_for_book( int $book_id ): array {
		if ( $book_id <= 0 ) {
			return array();
		}

		$posts = \get_posts(
			array(
				'post_type'      => self::POST_TYPE,
				'post_status'    => 'publish',
				'posts_per_page' => -1,
				'meta_key'       => '_mwp_chapter_book_id',
				'meta_value'     => (string) $book_id,
				'orderby'        => array(
					'menu_order' => 'ASC',
					'ID'         => 'ASC',
				),
			)
		);

		return is_array( $posts ) ? $posts : array();
	}

	/**
	 * Resolve the chapter icon URL, inheriting the parent book icon and defaulting to the site favicon when unset.
	 *
	 * @param int $chapter_id Chapter post ID.
	 * @return string
	 */
	public static function get_icon_url( int $chapter_id ): string {
		$icon = trim( (string) \get_post_meta( $chapter_id, '_mwp_chapter_icon', true ) );
		if ( '' !== $icon ) {
			return $icon;
		}

		$book_id = (int) \get_post_meta( $chapter_id, '_mwp_chapter_book_id', true );
		if ( $book_id > 0 ) {
			$book_icon = BookPostTypeService::get_icon_url( $book_id );
			if ( '' !== $book_icon ) {
				return $book_icon;
			}
		}

		if ( function_exists( 'get_site_icon_url' ) ) {
			return (string) \get_site_icon_url( 64 );
		}

		return '';
	}

	/**
	 * Keep `post_excerpt` and `menu_order` aligned with chapter metadata on save.
	 *
	 * @param int $post_id Saved post ID.
	 * @return void
	 */
	public function sync_excerpt_and_order( int $post_id ): void {
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}
		if ( \wp_is_post_revision( $post_id ) ) {
			return;
		}

		$post = \get_post( $post_id );
		if ( ! $post instanceof \WP_Post || self::POST_TYPE !== $post->post_type ) {
			return;
		}

		$subheader = trim( (string) \get_post_meta( $post_id, '_mwp_chapter_subheader', true ) );
		$order     = (int) \get_post_meta( $post_id, '_mwp_chapter_order', true );

		$updates = array();
		if ( '' !== $subheader && $post->post_excerpt !== $subheader ) {
			$updates['post_excerpt'] = $subheader;
		}
		if ( $order > 0 && (int) $post->menu_order !== $order ) {
			$updates['menu_order'] = $order;
		}

		if ( ! empty( $updates ) ) {
			$updates['ID'] = $post_id;
			\remove_action( 'save_post_' . self::POST_TYPE, array( $this, 'sync_excerpt_and_order' ), 20 );
			\wp_update_post( $updates );
			\add_action( 'save_post_' . self::POST_TYPE, array( $this, 'sync_excerpt_and_order' ), 20 );
		}
	}

	/**
	 * Enqueue the Gutenberg Document Setting Panel script for `chapter` posts.
	 *
	 * @return void
	 */
	public function enqueue_editor_assets(): void {
		$screen = \function_exists( 'get_current_screen' ) ? \get_current_screen() : null;
		if ( ! $screen || self::POST_TYPE !== $screen->post_type ) {
			return;
		}

		$plugin_file = dirname( __DIR__, 2 ) . '/mwp-publishing.php';
		$script_path = dirname( __DIR__, 2 ) . '/assets/js/chapter-metadata-sidebar.js';
		$version     = file_exists( $script_path ) ? (string) filemtime( $script_path ) : \ModernWordPress\Publishing\Plugin::VERSION;

		\wp_enqueue_script(
			'mwp-publishing-chapter-metadata-sidebar',
			\plugins_url( 'assets/js/chapter-metadata-sidebar.js', $plugin_file ),
			array( 'wp-plugins', 'wp-editor', 'wp-element', 'wp-components', 'wp-data', 'wp-core-data', 'wp-i18n' ),
			$version,
			true
		);
	}

	/**
	 * Register the Chapter Metadata meta box (Classic Editor fallback only).
	 *
	 * @return void
	 */
	public function add_meta_box(): void {
		$screen = \function_exists( 'get_current_screen' ) ? \get_current_screen() : null;
		if ( $screen && $screen->is_block_editor() ) {
			return;
		}

		\add_meta_box(
			'mwp-publishing-chapter-metadata',
			\__( 'Chapter Metadata', 'mwp-publishing' ),
			array( $this, 'render_meta_box' ),
			self::POST_TYPE,
			'normal',
			'high'
		);
	}

	/**
	 * Render the Chapter Metadata meta box.
	 *
	 * @param \WP_Post $post Current post object.
	 * @return void
	 */
	public function render_meta_box( \WP_Post $post ): void {
		\wp_nonce_field( self::NONCE_ACTION, self::NONCE_NAME );

		$book_id     = (int) \get_post_meta( $post->ID, '_mwp_chapter_book_id', true );
		$subheader   = (string) \get_post_meta( $post->ID, '_mwp_chapter_subheader', true );
		$icon        = (string) \get_post_meta( $post->ID, '_mwp_chapter_icon', true );
		$order       = (int) \get_post_meta( $post->ID, '_mwp_chapter_order', true );
		$source_file = (string) \get_post_meta( $post->ID, '_mwp_chapter_source_file', true );
		$books       = \get_posts(
			array(
				'post_type'      => BookPostTypeService::POST_TYPE,
				'post_status'    => array( 'publish', 'draft' ),
				'posts_per_page' => -1,
				'orderby'        => 'title',
				'order'          => 'ASC',
			)
		);
		?>
		<table class="form-table" role="presentation">
			<tbody>
				<tr>
					<th scope="row"><label for="mwp_chapter_book_id"><?php \esc_html_e( 'Book', 'mwp-publishing' ); ?></label></th>
					<td>
						<select id="mwp_chapter_book_id" name="mwp_chapter_book_id">
							<option value="0"><?php \esc_html_e( '— Select Book —', 'mwp-publishing' ); ?></option>
							<?php foreach ( $books as $book ) : ?>
								<option value="<?php echo \esc_attr( (string) $book->ID ); ?>" <?php \selected( $book_id, $book->ID ); ?>>
									<?php echo \esc_html( $book->post_title ); ?>
								</option>
							<?php endforeach; ?>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_chapter_subheader"><?php \esc_html_e( 'Subheader (Meta Description)', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_chapter_subheader" name="mwp_chapter_subheader" value="<?php echo \esc_attr( $subheader ); ?>" class="large-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_chapter_order"><?php \esc_html_e( 'Order', 'mwp-publishing' ); ?></label></th>
					<td><input type="number" id="mwp_chapter_order" name="mwp_chapter_order" value="<?php echo \esc_attr( (string) $order ); ?>" class="small-text" min="0" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_chapter_icon"><?php \esc_html_e( 'Icon URL', 'mwp-publishing' ); ?></label></th>
					<td><input type="url" id="mwp_chapter_icon" name="mwp_chapter_icon" value="<?php echo \esc_attr( $icon ); ?>" class="large-text" placeholder="<?php echo \esc_attr( \get_site_icon_url( 64 ) ); ?>" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="mwp_chapter_source_file"><?php \esc_html_e( 'Source File', 'mwp-publishing' ); ?></label></th>
					<td><input type="text" id="mwp_chapter_source_file" name="mwp_chapter_source_file" value="<?php echo \esc_attr( $source_file ); ?>" class="regular-text" /></td>
				</tr>
			</tbody>
		</table>
		<?php
	}

	/**
	 * Persist Chapter Metadata fields on post save.
	 *
	 * @param int $post_id Saved post ID.
	 * @return void
	 */
	public function save_meta_box( int $post_id ): void {
		if ( ! isset( $_POST[ self::NONCE_NAME ] ) ) {
			return;
		}

		$nonce = \sanitize_text_field( \wp_unslash( $_POST[ self::NONCE_NAME ] ) );
		if ( ! \wp_verify_nonce( $nonce, self::NONCE_ACTION ) ) {
			return;
		}

		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}

		if ( ! \current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		if ( isset( $_POST['mwp_chapter_book_id'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_chapter_book_id',
				\absint( \wp_unslash( $_POST['mwp_chapter_book_id'] ) )
			);
		}

		if ( isset( $_POST['mwp_chapter_subheader'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_chapter_subheader',
				\sanitize_text_field( \wp_unslash( $_POST['mwp_chapter_subheader'] ) )
			);
		}

		if ( isset( $_POST['mwp_chapter_icon'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_chapter_icon',
				\esc_url_raw( (string) \wp_unslash( $_POST['mwp_chapter_icon'] ) )
			);
		}

		if ( isset( $_POST['mwp_chapter_order'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_chapter_order',
				\absint( \wp_unslash( $_POST['mwp_chapter_order'] ) )
			);
		}

		if ( isset( $_POST['mwp_chapter_source_file'] ) ) {
			\update_post_meta(
				$post_id,
				'_mwp_chapter_source_file',
				\sanitize_text_field( \wp_unslash( $_POST['mwp_chapter_source_file'] ) )
			);
		}
	}
}

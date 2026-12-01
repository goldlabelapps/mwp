<?php
/**
 * Modern WordPress Publishing Settings Controller.
 *
 * Implements the canonical two-column settings page under Modern -> Publishing.
 *
 * @package ModernWordPress\Publishing\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing\Admin;

use ModernWordPress\Publishing\Plugin;
use ModernWordPress\Publishing\Services\BookPostTypeService;

/**
 * Class SettingsController
 */
final class SettingsController {

	/**
	 * Parent menu slug for the 'Modern' navigation menu.
	 */
	public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';

	/**
	 * Unique page slug identifier.
	 */
	public const PAGE_SLUG = 'mwp-publishing-settings';

	/**
	 * Settings group identifier for Options API registration.
	 */
	public const SETTINGS_GROUP = 'mwp_publishing_settings_group';

	/**
	 * Option key for Publishing settings.
	 */
	public const OPTION_KEY = 'mwp_publishing_settings';

	/**
	 * Plugin basename for action links filter.
	 */
	public const PLUGIN_BASENAME = 'mwp-publishing/mwp-publishing.php';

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
	 * Register admin menu and settings hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'admin_init', array( $this, 'register_settings' ) );
		\add_action( 'admin_menu', array( $this, 'register_admin_menu' ) );
		\add_filter(
			'plugin_action_links_' . self::PLUGIN_BASENAME,
			array( $this, 'filter_plugin_action_links' )
		);
	}

	/**
	 * Register settings via the WordPress Settings API.
	 *
	 * @return void
	 */
	public function register_settings(): void {
		if ( ! function_exists( 'register_setting' ) ) {
			return;
		}

		\register_setting(
			self::SETTINGS_GROUP,
			self::OPTION_KEY,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this, 'sanitize_settings' ),
				'default'           => array(
					'books_path' => '/Users/milky/My Drive/GitHub/modern/modern-publishing/books',
				),
			)
		);

		\add_settings_section(
			'mwp_publishing_library_section',
			\__( 'Book Library Configuration', 'mwp-publishing' ),
			static function (): void {
				echo '<p>' . \esc_html__( 'Configure the source directory for book manuscripts and metadata.', 'mwp-publishing' ) . '</p>';
			},
			self::PAGE_SLUG
		);

		\add_settings_field(
			'books_path',
			\__( 'Books Directory', 'mwp-publishing' ),
			array( $this, 'render_books_path_field' ),
			self::PAGE_SLUG,
			'mwp_publishing_library_section',
			array( 'label_for' => 'mwp_publishing_books_path' )
		);
	}

	/**
	 * Sanitise Publishing settings array.
	 *
	 * @param mixed $input Raw input values.
	 * @return array<string, string>
	 */
	public function sanitize_settings( mixed $input ): array {
		$raw        = is_array( $input ) ? $input : array();
		$books_path = isset( $raw['books_path'] )
			? \sanitize_text_field( (string) $raw['books_path'] )
			: '/Users/milky/My Drive/GitHub/modern/modern-publishing/books';

		return array(
			'books_path' => $books_path,
		);
	}

	/**
	 * Render the Books Directory input field.
	 *
	 * @return void
	 */
	public function render_books_path_field(): void {
		$options    = \get_option( self::OPTION_KEY, array() );
		$books_path = is_array( $options ) && ! empty( $options['books_path'] )
			? (string) $options['books_path']
			: '/Users/milky/My Drive/GitHub/modern/modern-publishing/books';
		?>
		<input
			type="text"
			id="mwp_publishing_books_path"
			name="<?php echo \esc_attr( self::OPTION_KEY ); ?>[books_path]"
			value="<?php echo \esc_attr( $books_path ); ?>"
			class="large-text code"
		/>
		<p class="description">
			<?php \esc_html_e( 'Absolute path to the publishing platform books directory containing library.json.', 'mwp-publishing' ); ?>
		</p>
		<?php
	}

	/**
	 * Register submenu under Modern -> Publishing.
	 *
	 * @return void
	 */
	public function register_admin_menu(): void {
		global $submenu;

		$has_parent = isset( $submenu[ self::PARENT_PAGE_SLUG ] );

		if ( $has_parent ) {
			\add_submenu_page(
				self::PARENT_PAGE_SLUG,
				\__( 'Publishing Settings', 'mwp-publishing' ),
				\__( 'Publishing Settings', 'mwp-publishing' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_page' ),
				620
			);
		} else {
			\add_menu_page(
				\__( 'Publishing Settings', 'mwp-publishing' ),
				\__( 'Publishing', 'mwp-publishing' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_page' ),
				'dashicons-book-alt',
				60
			);
		}
	}

	/**
	 * Prepend a Settings link on the Plugins list table.
	 *
	 * @param array<int, string> $links Existing action links.
	 * @return array<int, string>
	 */
	public function filter_plugin_action_links( array $links ): array {
		$url  = \admin_url( 'admin.php?page=' . self::PAGE_SLUG );
		$link = sprintf(
			'<a href="%s">%s</a>',
			\esc_url( $url ),
			\esc_html__( 'Settings', 'mwp-publishing' )
		);
		array_unshift( $links, $link );
		return $links;
	}

	/**
	 * Render the canonical two-column Publishing Settings screen.
	 *
	 * @return void
	 */
	public function render_page(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-publishing' ) );
		}

		$books = \get_posts(
			array(
				'post_type'      => BookPostTypeService::POST_TYPE,
				'post_status'    => array( 'publish', 'draft', 'pending' ),
				'posts_per_page' => -1,
				'orderby'        => 'title',
				'order'          => 'ASC',
			)
		);
		?>
		<div class="wrap mwp-settings-wrap" id="main-content" role="main">
			<div class="mwp-masthead">
				<div class="mwp-masthead-title">
					<h1><?php \esc_html_e( 'Publishing Settings', 'mwp-publishing' ); ?></h1>
					<span class="mwp-version-chip">v<?php echo \esc_html( Plugin::VERSION ); ?></span>
				</div>
				<p class="description">
					<?php \esc_html_e( 'Manage the Book post type, catalogue metadata, and home page book cards.', 'mwp-publishing' ); ?>
				</p>
			</div>

			<div class="mwp-dashboard-grid">
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<form method="post" action="options.php">
							<?php
							\settings_fields( self::SETTINGS_GROUP );
							\do_settings_sections( self::PAGE_SLUG );
							\submit_button( \__( 'Save Publishing Settings', 'mwp-publishing' ), 'primary mwp-btn-primary' );
							?>
						</form>
					</div>
				</div>

				<div class="mwp-col-secondary">
					<div class="mwp-card">
						<h2 style="margin-top: 0;"><?php \esc_html_e( 'Book Catalogue Telemetry', 'mwp-publishing' ); ?></h2>
						<p>
							<strong><?php \esc_html_e( 'Published & Draft Books:', 'mwp-publishing' ); ?></strong>
							<?php echo \esc_html( (string) count( $books ) ); ?>
						</p>
						<p>
							<a href="<?php echo \esc_url( \admin_url( 'edit.php?post_type=' . BookPostTypeService::POST_TYPE ) ); ?>" class="button button-secondary">
								<?php \esc_html_e( 'Manage Books', 'mwp-publishing' ); ?>
							</a>
						</p>
						<?php if ( ! empty( $books ) ) : ?>
							<ul style="margin: 12px 0 0; padding-left: 18px;">
								<?php foreach ( $books as $book ) : ?>
									<?php
									$author = (string) \get_post_meta( $book->ID, '_mwp_book_author', true );
									$status = (string) \get_post_meta( $book->ID, '_mwp_book_status', true );
									?>
									<li>
										<a href="<?php echo \esc_url( (string) \get_edit_post_link( $book->ID ) ); ?>">
											<strong><?php echo \esc_html( $book->post_title ); ?></strong>
										</a>
										<?php if ( '' !== $author ) : ?>
											<span> — <?php echo \esc_html( $author ); ?></span>
										<?php endif; ?>
										<?php if ( '' !== $status ) : ?>
											<code><?php echo \esc_html( $status ); ?></code>
										<?php endif; ?>
									</li>
								<?php endforeach; ?>
							</ul>
						<?php endif; ?>
					</div>
				</div>
			</div>
		</div>
		<?php
	}
}

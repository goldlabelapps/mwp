<?php
/**
 * Modern WordPress Reader Settings Controller.
 *
 * Implements the canonical two-column settings page under Modern -> Publishing.
 *
 * @package ModernWordPress\Reader\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Reader\Admin;

use ModernWordPress\Reader\Plugin;

/**
 * Class SettingsController
 */
final class SettingsController {

	/**
	 * Parent Modern admin menu slug.
	 */
	public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';

	/**
	 * Settings page slug.
	 */
	public const PAGE_SLUG = 'mwp-reader-settings';

	/**
	 * Settings group name.
	 */
	public const SETTINGS_GROUP = 'mwp_reader_settings_group';

	/**
	 * Option key for Reader settings.
	 */
	public const OPTION_KEY = 'mwp_reader_settings';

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
	 * Retrieve the singleton instance.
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
	 * Default Reader settings.
	 *
	 * @return array<string, mixed>
	 */
	public static function get_defaults(): array {
		return array(
			'enabled'       => true,
			'default_theme' => 'paper',
			'show_progress' => true,
		);
	}

	/**
	 * Retrieve merged Reader settings.
	 *
	 * @return array<string, mixed>
	 */
	public static function get_settings(): array {
		$saved = \get_option( self::OPTION_KEY, array() );
		if ( ! is_array( $saved ) ) {
			$saved = array();
		}
		return array_merge( self::get_defaults(), $saved );
	}

	/**
	 * Register admin hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_filter( 'mwp_admin_menu_categories', array( $this, 'register_menu_category' ) );
		\add_action( 'admin_menu', array( $this, 'register_admin_menu' ), 25 );
		\add_action( 'admin_init', array( $this, 'register_settings' ) );

		$plugin_file = dirname( __DIR__, 2 ) . '/mwp-reader.php';
		\add_filter(
			'plugin_action_links_' . \plugin_basename( $plugin_file ),
			array( $this, 'filter_plugin_action_links' )
		);
	}

	/**
	 * Assign Reader settings to the Publishing category in Modern admin nav.
	 *
	 * @param array<string, string> $categories Existing category map.
	 * @return array<string, string>
	 */
	public function register_menu_category( array $categories ): array {
		$categories[ self::PAGE_SLUG ] = 'publishing';
		return $categories;
	}

	/**
	 * Register Settings API option, section, and fields.
	 *
	 * @return void
	 */
	public function register_settings(): void {
		\register_setting(
			self::SETTINGS_GROUP,
			self::OPTION_KEY,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this, 'sanitise_settings' ),
				'default'           => self::get_defaults(),
			)
		);

		\add_settings_section(
			'mwp_reader_general',
			\__( 'Reader Configuration', 'mwp-reader' ),
			static function (): void {
				echo '<p>' . \esc_html__( 'Configure the distraction-free reader experience for published books and chapters.', 'mwp-reader' ) . '</p>';
			},
			self::PAGE_SLUG
		);

		\add_settings_field(
			'mwp_reader_enabled',
			\__( 'Enable Reader', 'mwp-reader' ),
			array( $this, 'render_enabled_field' ),
			self::PAGE_SLUG,
			'mwp_reader_general',
			array( 'label_for' => 'mwp_reader_enabled' )
		);

		\add_settings_field(
			'mwp_reader_default_theme',
			\__( 'Default Theme', 'mwp-reader' ),
			array( $this, 'render_default_theme_field' ),
			self::PAGE_SLUG,
			'mwp_reader_general',
			array( 'label_for' => 'mwp_reader_default_theme' )
		);

		\add_settings_field(
			'mwp_reader_show_progress',
			\__( 'Reading Progress', 'mwp-reader' ),
			array( $this, 'render_show_progress_field' ),
			self::PAGE_SLUG,
			'mwp_reader_general',
			array( 'label_for' => 'mwp_reader_show_progress' )
		);
	}

	/**
	 * Sanitise Reader settings array.
	 *
	 * @param mixed $input Raw input value.
	 * @return array<string, mixed>
	 */
	public function sanitise_settings( mixed $input ): array {
		if ( ! \current_user_can( 'manage_options' ) ) {
			return self::get_settings();
		}

		$raw            = is_array( $input ) ? $input : array();
		$allowed_themes = array( 'paper', 'sepia', 'night' );
		$theme          = isset( $raw['default_theme'] ) ? \sanitize_key( (string) $raw['default_theme'] ) : 'paper';

		return array(
			'enabled'       => ! empty( $raw['enabled'] ),
			'default_theme' => in_array( $theme, $allowed_themes, true ) ? $theme : 'paper',
			'show_progress' => ! empty( $raw['show_progress'] ),
		);
	}

	/**
	 * Render the Enable Reader checkbox field.
	 *
	 * @return void
	 */
	public function render_enabled_field(): void {
		$settings = self::get_settings();
		?>
		<label for="mwp_reader_enabled">
			<input
				type="checkbox"
				id="mwp_reader_enabled"
				name="<?php echo \esc_attr( self::OPTION_KEY . '[enabled]' ); ?>"
				value="1"
				<?php \checked( ! empty( $settings['enabled'] ) ); ?>
			/>
			<?php \esc_html_e( 'Activate the Modern Reader interface on book and chapter views.', 'mwp-reader' ); ?>
		</label>
		<?php
	}

	/**
	 * Render the Default Theme select field.
	 *
	 * @return void
	 */
	public function render_default_theme_field(): void {
		$settings = self::get_settings();
		$current  = (string) ( $settings['default_theme'] ?? 'paper' );
		$themes   = array(
			'paper' => \__( 'Paper (Light)', 'mwp-reader' ),
			'sepia' => \__( 'Sepia (Warm)', 'mwp-reader' ),
			'night' => \__( 'Night (Dark)', 'mwp-reader' ),
		);
		?>
		<select
			id="mwp_reader_default_theme"
			name="<?php echo \esc_attr( self::OPTION_KEY . '[default_theme]' ); ?>"
		>
			<?php foreach ( $themes as $value => $label ) : ?>
				<option value="<?php echo \esc_attr( $value ); ?>" <?php \selected( $current, $value ); ?>>
					<?php echo \esc_html( $label ); ?>
				</option>
			<?php endforeach; ?>
		</select>
		<p class="description">
			<?php \esc_html_e( 'Initial colour palette applied before a reader chooses a personal preference.', 'mwp-reader' ); ?>
		</p>
		<?php
	}

	/**
	 * Render the Reading Progress checkbox field.
	 *
	 * @return void
	 */
	public function render_show_progress_field(): void {
		$settings = self::get_settings();
		?>
		<label for="mwp_reader_show_progress">
			<input
				type="checkbox"
				id="mwp_reader_show_progress"
				name="<?php echo \esc_attr( self::OPTION_KEY . '[show_progress]' ); ?>"
				value="1"
				<?php \checked( ! empty( $settings['show_progress'] ) ); ?>
			/>
			<?php \esc_html_e( 'Display a subtle reading progress indicator whilst scrolling.', 'mwp-reader' ); ?>
		</label>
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
				\__( 'Reader', 'mwp-reader' ),
				\__( 'Reader', 'mwp-reader' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_page' ),
				630
			);
		} else {
			\add_menu_page(
				\__( 'Reader', 'mwp-reader' ),
				\__( 'Reader', 'mwp-reader' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_page' ),
				'dashicons-book',
				61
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
			\esc_html__( 'Settings', 'mwp-reader' )
		);
		array_unshift( $links, $link );
		return $links;
	}

	/**
	 * Render the canonical two-column Reader Settings screen.
	 *
	 * @return void
	 */
	public function render_page(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-reader' ) );
		}

		$settings = self::get_settings();
		$enabled  = ! empty( $settings['enabled'] );
		?>
		<div class="wrap mwp-settings-wrap">
			<main id="main-content" role="main">
				<div class="mwp-masthead">
					<div class="mwp-masthead-title">
						<h1><?php \esc_html_e( 'Reader', 'mwp-reader' ); ?></h1>
						<span class="mwp-version-chip">v<?php echo \esc_html( Plugin::VERSION ); ?></span>
					</div>
					<p class="description">
						<?php \esc_html_e( 'Distraction-free reading surface, typography, and progress telemetry for Modern Publishing.', 'mwp-reader' ); ?>
					</p>
				</div>

				<div class="mwp-dashboard-grid">
					<div class="mwp-col-primary">
						<div class="mwp-card mwp-card-form">
							<form method="post" action="options.php">
								<?php
								\settings_fields( self::SETTINGS_GROUP );
								\do_settings_sections( self::PAGE_SLUG );
								\submit_button( \__( 'Save Reader Settings', 'mwp-reader' ), 'primary mwp-btn-primary' );
								?>
							</form>
						</div>
					</div>

					<div class="mwp-col-secondary">
						<div class="mwp-card">
							<h2 style="margin-top: 0;"><?php \esc_html_e( 'Reader Telemetry', 'mwp-reader' ); ?></h2>
							<p>
								<strong><?php \esc_html_e( 'Status:', 'mwp-reader' ); ?></strong>
								<?php echo $enabled ? \esc_html__( 'Active', 'mwp-reader' ) : \esc_html__( 'Inactive', 'mwp-reader' ); ?>
							</p>
							<p>
								<strong><?php \esc_html_e( 'Default Theme:', 'mwp-reader' ); ?></strong>
								<code><?php echo \esc_html( (string) $settings['default_theme'] ); ?></code>
							</p>
							<p>
								<strong><?php \esc_html_e( 'Progress Indicator:', 'mwp-reader' ); ?></strong>
								<?php echo ! empty( $settings['show_progress'] ) ? \esc_html__( 'Enabled', 'mwp-reader' ) : \esc_html__( 'Disabled', 'mwp-reader' ); ?>
							</p>
						</div>
					</div>
				</div>
			</main>
		</div>
		<?php
	}
}

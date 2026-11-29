<?php
/**
 * Modern WordPress PWA Settings Controller.
 *
 * Implements the PWA administration screen under the top-level 'Modern' navigation menu.
 *
 * @package ModernWordPress\PWA\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\PWA\Admin;

use ModernWordPress\PWA\Plugin;
use ModernWordPress\PWA\Services\ManifestService;
use ModernWordPress\PWA\Services\ServiceWorkerService;
use ModernWordPress\PWA\Services\SettingsService;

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
	public const PAGE_SLUG = 'mwp-pwa-settings';

	/**
	 * Main plugin basename for action links filter.
	 */
	public const PLUGIN_BASENAME = 'mwp-pwa/mwp-pwa.php';

	/**
	 * Settings group identifier for options.php registration.
	 */
	public const SETTINGS_GROUP = 'mwp_pwa_settings_group';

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
	 * Register admin menu and settings hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'admin_menu', array( $this, 'register_admin_menu' ) );
		\add_action( 'admin_init', array( $this, 'register_settings' ) );
		\add_action( 'admin_notices', array( $this, 'render_licence_admin_notice' ) );
		\add_filter(
			'plugin_action_links_' . self::PLUGIN_BASENAME,
			array( $this, 'filter_plugin_action_links' )
		);
	}

	/**
	 * Render an administrative notice when Modern WordPress Core lacks an active API key.
	 *
	 * @return void
	 */
	public function render_licence_admin_notice(): void {
		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'manage_options' ) ) {
			return;
		}

		if ( Plugin::is_active() ) {
			return;
		}

		$screen        = function_exists( 'get_current_screen' ) ? \get_current_screen() : null;
		$is_pwa_screen = $screen && false !== strpos( $screen->id, self::PAGE_SLUG );

		if ( ! $is_pwa_screen && ( ! $screen || 'plugins' !== $screen->id ) ) {
			return;
		}

		$core_url = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PARENT_PAGE_SLUG )
			: 'admin.php?page=' . self::PARENT_PAGE_SLUG;
		?>
		<div class="notice notice-warning is-dismissible mwp-notice">
			<p>
				<strong><?php \esc_html_e( 'Modern WordPress PWA is Inactive:', 'mwp-pwa' ); ?></strong>
				<?php \esc_html_e( 'MWP PWA requires an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, PWA features and all sibling suite plugins remain completely inactive.', 'mwp-pwa' ); ?>
				<a href="<?php echo \esc_url( $core_url ); ?>"><strong><?php \esc_html_e( 'Configure API key in Core settings', 'mwp-pwa' ); ?></strong></a> |
				<a href="https://modern-wordpress.pro/account/" target="_blank" rel="noopener noreferrer"><strong><?php \esc_html_e( 'Get free API key', 'mwp-pwa' ); ?></strong></a>.
			</p>
		</div>
		<?php
	}

	/**
	 * Prepend direct Settings link to plugin action links.
	 *
	 * @param array<int|string, string> $links Existing action links.
	 * @return array<int|string, string> Enriched action links.
	 */
	public function filter_plugin_action_links( array $links ): array {
		$url           = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PAGE_SLUG )
			: 'admin.php?page=' . self::PAGE_SLUG;
		$settings_link = sprintf(
			'<a href="%s">%s</a>',
			\esc_url( $url ),
			\esc_html__( 'Settings', 'mwp-pwa' )
		);
		\array_unshift( $links, $settings_link );
		return $links;
	}

	/**
	 * Register submenu page under 'Modern' top-level menu.
	 *
	 * @return void
	 */
	public function register_admin_menu(): void {
		global $submenu;

		$has_parent = false;
		if ( isset( $submenu[ self::PARENT_PAGE_SLUG ] ) ) {
			$has_parent = true;
		} elseif ( function_exists( 'menu_page_url' ) ) {
			$parent_url = \menu_page_url( self::PARENT_PAGE_SLUG, false );
			$has_parent = ! empty( $parent_url );
		}

		if ( $has_parent ) {
			\add_submenu_page(
				self::PARENT_PAGE_SLUG,
				\__( 'PWA Settings', 'mwp-pwa' ),
				\__( 'PWA', 'mwp-pwa' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_settings_page' ),
				20
			);
		} else {
			\add_menu_page(
				\__( 'PWA Settings', 'mwp-pwa' ),
				\__( 'PWA', 'mwp-pwa' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_settings_page' ),
				'dashicons-smartphone',
				5
			);
		}
	}

	/**
	 * Register settings sections and fields via the WordPress Settings API.
	 *
	 * @return void
	 */
	public function register_settings(): void {
		\register_setting(
			self::SETTINGS_GROUP,
			SettingsService::OPTION_NAME,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this->settings, 'sanitize' ),
				'default'           => $this->settings->get_defaults(),
			)
		);

		// Section 1: Manifest Identity.
		\add_settings_section(
			'mwp_pwa_identity_section',
			\__( 'Web App Manifest Identity', 'mwp-pwa' ),
			array( $this, 'render_identity_section_header' ),
			self::PAGE_SLUG
		);

		\add_settings_field(
			'app_name',
			\__( 'Application Name', 'mwp-pwa' ),
			array( $this, 'render_app_name_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_identity_section'
		);

		\add_settings_field(
			'short_name',
			\__( 'Short Name', 'mwp-pwa' ),
			array( $this, 'render_short_name_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_identity_section'
		);

		\add_settings_field(
			'description',
			\__( 'Application Description', 'mwp-pwa' ),
			array( $this, 'render_description_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_identity_section'
		);

		\add_settings_field(
			'start_url',
			\__( 'Start URL', 'mwp-pwa' ),
			array( $this, 'render_start_url_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_identity_section'
		);

		\add_settings_field(
			'site_slug',
			\__( 'Site Identity & Icon Slug', 'mwp-pwa' ),
			array( $this, 'render_site_slug_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_identity_section'
		);

		// Section 2: Display & Presentation.
		\add_settings_section(
			'mwp_pwa_display_section',
			\__( 'Display & Appearance', 'mwp-pwa' ),
			array( $this, 'render_display_section_header' ),
			self::PAGE_SLUG
		);

		\add_settings_field(
			'display',
			\__( 'Display Mode', 'mwp-pwa' ),
			array( $this, 'render_display_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_display_section'
		);

		\add_settings_field(
			'orientation',
			\__( 'Screen Orientation', 'mwp-pwa' ),
			array( $this, 'render_orientation_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_display_section'
		);

		\add_settings_field(
			'theme_color',
			\__( 'Theme Colour', 'mwp-pwa' ),
			array( $this, 'render_theme_color_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_display_section'
		);

		\add_settings_field(
			'background_color',
			\__( 'Splash Background Colour', 'mwp-pwa' ),
			array( $this, 'render_background_color_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_display_section'
		);

		// Section 3: Service Worker & Offline.
		\add_settings_section(
			'mwp_pwa_sw_section',
			\__( 'Service Worker & Offline Engine', 'mwp-pwa' ),
			array( $this, 'render_sw_section_header' ),
			self::PAGE_SLUG
		);

		\add_settings_field(
			'enable_service_worker',
			\__( 'Enable Service Worker', 'mwp-pwa' ),
			array( $this, 'render_enable_sw_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_sw_section'
		);

		\add_settings_field(
			'offline_message',
			\__( 'Offline Fallback Notice', 'mwp-pwa' ),
			array( $this, 'render_offline_message_field' ),
			self::PAGE_SLUG,
			'mwp_pwa_sw_section'
		);
	}

	/**
	 * Section Header: Manifest Identity.
	 */
	public function render_identity_section_header(): void {
		echo '<p class="mwp-section-desc">' .
			\esc_html__( 'Configure identity attributes delivered via the W3C Web App Manifest.', 'mwp-pwa' ) .
			'</p>';
	}

	/**
	 * Section Header: Display & Appearance.
	 */
	public function render_display_section_header(): void {
		echo '<p class="mwp-section-desc">' .
			\esc_html__( 'Manage mobile viewport presentation, chrome colours, and orientation preferences.', 'mwp-pwa' ) .
			'</p>';
	}

	/**
	 * Section Header: Service Worker & Offline.
	 */
	public function render_sw_section_header(): void {
		echo '<p class="mwp-section-desc">' .
			\esc_html__( 'Control client-side caching, background asset updates, and offline fallback behaviour.', 'mwp-pwa' ) .
			'</p>';
	}

	/**
	 * Field: Application Name.
	 */
	public function render_app_name_field(): void {
		$val = $this->settings->get_string( 'app_name' );
		echo '<input type="text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[app_name]" value="' . \esc_attr( $val ) . '" class="regular-text mwp-input" required>';
		echo '<p class="description">' . \esc_html__( 'Full application title displayed on install prompts.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Short Name.
	 */
	public function render_short_name_field(): void {
		$val = $this->settings->get_string( 'short_name' );
		echo '<input type="text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[short_name]" value="' . \esc_attr( $val ) . '" class="regular-text mwp-input" maxlength="12" required>';
		echo '<p class="description">' . \esc_html__( 'Concise name (up to 12 characters) displayed underneath the homescreen launcher icon.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Description.
	 */
	public function render_description_field(): void {
		$val = $this->settings->get_string( 'description' );
		echo '<textarea name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[description]" rows="3" class="large-text mwp-input">' . \esc_textarea( $val ) . '</textarea>';
		echo '<p class="description">' . \esc_html__( 'Brief summary of application purpose and capabilities.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Start URL.
	 */
	public function render_start_url_field(): void {
		$val = $this->settings->get_string( 'start_url', '/' );
		echo '<input type="text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[start_url]" value="' . \esc_attr( $val ) . '" class="regular-text mwp-input">';
		echo '<p class="description">' . \esc_html__( 'Default relative path loaded when launched from the home screen (typically "/").', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Site Identity & Icon Slug.
	 */
	public function render_site_slug_field(): void {
		$val             = $this->settings->get_string( 'site_slug', '' );
		$manifest_svc    = ManifestService::get_instance();
		$detected_slug   = $manifest_svc->get_active_site_slug();
		$resolved        = $manifest_svc->resolve_icons();
		$resolved_source = $resolved['source'];
		$preview_icon    = $resolved['icons'][0]['src'] ?? '/png/favicon-192.png';

		echo '<input type="text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[site_slug]" value="' . \esc_attr( $val ) . '" class="regular-text mwp-input" placeholder="' . \esc_attr( $detected_slug ) . '">';
		echo '<p class="description">' . \esc_html__( 'Site folder slug identifier for custom static icons (e.g. "mwp", "govmint", "nhtfs"). Leave empty for automatic multi-site detection.', 'mwp-pwa' ) . '</p>';

		echo '<div style="margin-top: 10px; display: inline-flex; align-items: center; gap: 12px; padding: 10px 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px;">';
		echo '<img src="' . \esc_url( $preview_icon ) . '" width="36" height="36" style="border-radius: 6px; background: #000; padding: 2px; border: 1px solid rgba(255,255,255,0.2);" alt="' . \esc_attr__( 'Active PWA Icon', 'mwp-pwa' ) . '">';
		echo '<div style="font-size: 12px; line-height: 1.4;">';
		echo '<div><strong>' . \esc_html__( 'Active Site Slug', 'mwp-pwa' ) . ':</strong> <code>' . \esc_html( $detected_slug ) . '</code></div>';
		echo '<div><strong>' . \esc_html__( 'Resolved Icon Vector', 'mwp-pwa' ) . ':</strong> <code>' . \esc_html( $resolved_source ) . '</code></div>';
		echo '</div>';
		echo '</div>';
	}

	/**
	 * Field: Display Mode.
	 */
	public function render_display_field(): void {
		$current = $this->settings->get_string( 'display', 'standalone' );
		$options = array(
			'standalone' => \__( 'Standalone (native app feel with hidden browser chrome)', 'mwp-pwa' ),
			'fullscreen' => \__( 'Fullscreen (entire display space utilized)', 'mwp-pwa' ),
			'minimal-ui' => \__( 'Minimal UI (simplified navigation controls)', 'mwp-pwa' ),
			'browser'    => \__( 'Browser (standard browser tab experience)', 'mwp-pwa' ),
		);
		echo '<select name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[display]" class="mwp-select">';
		foreach ( $options as $key => $label ) {
			echo '<option value="' . \esc_attr( $key ) . '" ' . \selected( $current, $key, false ) . '>' . \esc_html( $label ) . '</option>';
		}
		echo '</select>';
	}

	/**
	 * Field: Screen Orientation.
	 */
	public function render_orientation_field(): void {
		$current = $this->settings->get_string( 'orientation', 'portrait-primary' );
		$options = array(
			'portrait-primary'  => \__( 'Portrait Primary (standard vertical orientation)', 'mwp-pwa' ),
			'portrait'          => \__( 'Portrait (any vertical angle)', 'mwp-pwa' ),
			'landscape-primary' => \__( 'Landscape Primary (standard horizontal orientation)', 'mwp-pwa' ),
			'landscape'         => \__( 'Landscape (any horizontal angle)', 'mwp-pwa' ),
			'any'               => \__( 'Any (freely rotate with device)', 'mwp-pwa' ),
		);
		echo '<select name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[orientation]" class="mwp-select">';
		foreach ( $options as $key => $label ) {
			echo '<option value="' . \esc_attr( $key ) . '" ' . \selected( $current, $key, false ) . '>' . \esc_html( $label ) . '</option>';
		}
		echo '</select>';
	}

	/**
	 * Field: Theme Colour.
	 */
	public function render_theme_color_field(): void {
		$val = $this->settings->get_string( 'theme_color', '#0B0F19' );
		echo '<div class="mwp-color-row">';
		echo '<input type="color" value="' . \esc_attr( $val ) . '" oninput="document.getElementById(\'mwp_pwa_theme_color_text\').value = this.value;" class="mwp-color-picker">';
		echo '<input type="text" id="mwp_pwa_theme_color_text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[theme_color]" value="' . \esc_attr( $val ) . '" class="small-text mwp-input" style="width: 100px; text-transform: uppercase;">';
		echo '</div>';
		echo '<p class="description">' . \esc_html__( 'Applied to the mobile status bar and OS navigation accents.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Background Colour.
	 */
	public function render_background_color_field(): void {
		$val = $this->settings->get_string( 'background_color', '#0B0F19' );
		echo '<div class="mwp-color-row">';
		echo '<input type="color" value="' . \esc_attr( $val ) . '" oninput="document.getElementById(\'mwp_pwa_bg_color_text\').value = this.value;" class="mwp-color-picker">';
		echo '<input type="text" id="mwp_pwa_bg_color_text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[background_color]" value="' . \esc_attr( $val ) . '" class="small-text mwp-input" style="width: 100px; text-transform: uppercase;">';
		echo '</div>';
		echo '<p class="description">' . \esc_html__( 'Splash screen backdrop displayed while the application launches.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Enable Service Worker.
	 */
	public function render_enable_sw_field(): void {
		$checked = $this->settings->get_bool( 'enable_service_worker', true );
		echo '<label class="mwp-checkbox-label">';
		echo '<input type="checkbox" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[enable_service_worker]" value="1" ' . \checked( $checked, true, false ) . ' class="mwp-checkbox">';
		echo ' <strong>' . \esc_html__( 'Register and activate offline service worker', 'mwp-pwa' ) . '</strong>';
		echo '</label>';
		echo '<p class="description">' . \esc_html__( 'When enabled, the service worker caches core assets and provides offline resilience.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Field: Offline Fallback Notice.
	 */
	public function render_offline_message_field(): void {
		$val = $this->settings->get_string( 'offline_message', 'Offline: Connection unavailable.' );
		echo '<input type="text" name="' . \esc_attr( SettingsService::OPTION_NAME ) . '[offline_message]" value="' . \esc_attr( $val ) . '" class="regular-text mwp-input">';
		echo '<p class="description">' . \esc_html__( 'Fallback message served when requests cannot reach the network or cache store.', 'mwp-pwa' ) . '</p>';
	}

	/**
	 * Render the canonical Modern WordPress vector brand icon.
	 *
	 * Dynamically loads the master favicon.svg asset if present,
	 * falling back to the canonical inline vector markup.
	 *
	 * @return void
	 */
	public function render_brand_icon(): void {
		if ( class_exists( '\ModernWordPress\Core\Admin\SettingsController' ) ) {
			\ModernWordPress\Core\Admin\SettingsController::get_instance()->render_brand_icon();
			return;
		}

		$svg_path = dirname( __DIR__, 3 ) . '/mwp-core/assets/favicon.svg';
		if ( file_exists( $svg_path ) ) {
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
			$raw_svg = file_get_contents( $svg_path );
			if ( false !== $raw_svg ) {
				$clean_svg = preg_replace( '/<\?xml.*?\?>/i', '', $raw_svg );
				$clean_svg = preg_replace( '/<!--.*?-->/s', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<title>.*?<\/title>/i', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/\bwidth="[^"]*"/i', '', (string) $clean_svg, 1 );
				$clean_svg = preg_replace( '/\bheight="[^"]*"/i', '', (string) $clean_svg, 1 );
				// Strip solid squircle background element so icon renders with no background.
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*>.*?<\/path>/is', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*\/?>/is', '', (string) $clean_svg );
				// Invert white glyph fill to dark text colour.
				$clean_svg = preg_replace( '/fill="#[Ff]{6}"/i', 'fill="#1d2327"', (string) $clean_svg );
				$clean_svg = preg_replace(
					'/<svg\b([^>]*)>/i',
					'<svg$1 width="28" height="28" role="img" aria-hidden="true" class="mwp-masthead-icon">',
					(string) $clean_svg,
					1
				);
				echo trim( (string) $clean_svg ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				return;
			}
		}

		// Fallback canonical inline SVG with three hooks.
		?>
		<svg width="28" height="28" viewBox="0 0 512 512" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="mwp-masthead-icon">
			<g id="favicon" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
				<path d="M153.751868,418.199838 C126.221052,418.199838 102.68021,408.490903 83.1293403,389.073033 C63.5784711,369.655163 53.869536,346.11432 54.0011872,318.450505 C54.0011872,294.111668 61.5834844,272.89831 76.745383,254.810431 C91.9072816,236.722552 110.926154,225.351128 133.802001,220.696159 L133.802001,261.992383 C122.09808,265.982356 112.522144,273.164308 105.074194,283.538239 C97.6262433,293.912169 93.9022682,305.549592 93.9022682,318.450505 C93.9022682,335.075394 99.7542291,349.239799 111.458151,360.943721 C123.162073,372.647643 137.259978,378.433104 153.751868,378.300105 C170.243758,378.167106 184.408163,372.315145 196.245084,360.744222 C208.082004,349.1733 213.867466,335.075394 213.601468,318.450505 L213.601468,298.500639 L330.906683,298.500639 C333.566665,295.574658 336.825143,293.180674 340.682118,291.318687 C344.539092,289.456699 348.728564,288.525706 353.250533,288.525706 C361.629477,288.525706 368.67843,291.451686 374.397392,297.303647 C380.116354,303.155608 383.042334,310.204561 383.175333,318.450505 C383.308332,326.69645 380.382352,333.745403 374.397392,339.597364 C368.412432,345.449325 361.363479,348.375305 353.250533,348.375305 C348.595565,348.375305 344.339593,347.444311 340.482619,345.582324 C336.625645,343.720336 333.433666,341.326352 330.906683,338.400372 L251.506214,338.400372 C246.851245,361.409218 235.479821,380.428091 217.391942,395.45699 C199.304063,410.618889 178.090705,418.199838 153.751868,418.199838 Z M353.250533,418.201186 C334.630658,418.201186 317.739771,413.611369 302.577872,404.43443 C287.415974,395.257492 275.579053,383.221072 267.06711,368.325172 L320.532752,368.325172 C325.187721,371.650149 330.308187,374.177133 335.89415,375.906121 C341.480112,377.635109 347.265573,378.433104 353.250533,378.300105 C369.875422,378.300105 384.039827,372.448144 395.743749,360.744222 C407.447671,349.040301 413.233132,334.942395 413.100133,318.450505 C412.967134,301.958616 407.115173,287.79421 395.544251,275.95729 C383.973328,264.120369 369.875422,258.334907 353.250533,258.600906 C346.600578,258.600906 340.416119,259.531899 334.697158,261.393887 C328.978196,263.255875 323.658231,265.982356 318.737264,269.573332 L258.08967,168.427509 C251.040717,167.097518 245.188756,163.77254 240.533787,158.452576 C235.878819,153.132611 233.551334,146.615655 233.551334,138.901706 C233.551334,130.522762 236.477315,123.47381 242.329275,117.754848 C248.181236,112.035886 255.230189,109.109906 263.476134,108.976907 C271.722079,108.843907 278.771032,111.769888 284.622993,117.754848 C290.474953,123.739808 293.400934,130.788761 293.400934,138.901706 L293.400934,143.091178 C293.400934,144.155171 293.068436,145.618161 292.40344,147.480149 L335.694651,220.297162 C338.354633,219.632166 341.214114,219.233169 344.273094,219.10017 C347.332073,218.967171 350.324553,218.834172 353.250533,218.701173 C380.781349,218.701173 404.322192,228.410108 423.873061,247.827978 C443.290931,267.378847 452.999866,290.91969 452.999866,318.450505 C452.999866,345.981321 443.290931,369.522164 423.873061,389.073033 C404.455191,408.623902 380.914348,418.332837 353.250533,418.201186 Z M153.751868,348.375305 C145.372924,348.375305 138.323971,345.449325 132.605009,339.597364 C126.886048,333.745403 123.960067,326.69645 123.827068,318.450505 C123.827068,311.135554 126.154553,304.818097 130.809521,299.498132 C135.46449,294.178168 141.116952,290.720191 147.766908,289.124202 L194.649094,211.319722 C185.073158,202.275782 177.492209,191.502855 171.906246,179.000938 C166.320284,166.499022 163.593802,153.132611 163.726801,138.901706 C163.726801,111.370891 173.435736,87.830048 192.853606,68.2791788 C212.271476,48.7283095 235.812319,39.0193745 263.476134,39.1510256 C291.139949,39.2853727 314.680791,48.9943078 334.098662,68.2791788 C353.516532,87.830048 363.225467,111.370891 363.225467,138.901706 L323.325734,138.901706 C323.325734,122.276818 317.473773,108.112412 305.769851,96.4084906 C294.065929,84.7045689 279.968024,78.9191076 263.476134,79.0521067 C246.984244,79.1851058 232.886339,85.0370667 221.182417,96.6079893 C209.478495,108.178912 203.626534,122.276818 203.626534,138.901706 C203.626534,153.132611 207.949005,165.701027 216.593948,176.606954 C225.23889,187.512881 236.211316,194.362335 249.511227,197.155317 L182.280177,309.473065 C182.945173,311.202054 183.34417,312.731544 183.477169,314.061535 C183.610168,315.391526 183.676668,316.854516 183.676668,318.450505 C183.676668,326.829449 180.750687,333.878402 174.898726,339.597364 C169.046766,345.316326 161.997813,348.242306 153.751868,348.375305 Z" id="three_hooks" fill="#1d2327" fill-rule="nonzero"></path>
			</g>
		</svg>
		<?php
	}

	/**
	 * Render the primary PWA settings screen.
	 *
	 * @return void
	 */
	public function render_settings_page(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'Unauthorised clearance: Access to PWA configuration is restricted to administrators.', 'mwp-pwa' ) );
		}

		$manifest_url = ManifestService::get_instance()->get_manifest_url();
		$sw_url       = ServiceWorkerService::get_instance()->get_sw_url();
		$version      = Plugin::get_version();
		$sw_active    = $this->settings->get_bool( 'enable_service_worker', true );
		?>
		<div class="wrap mwp-pwa-wrap" id="main-content" role="main">

			<!-- Hero Header Banner -->
			<header class="mwp-masthead">
				<div class="mwp-masthead-top">
					<div class="mwp-masthead-brand">
						<div class="mwp-brand-badge" aria-hidden="true">
							<?php $this->render_brand_icon(); ?>
						</div>
						<div class="mwp-masthead-title-block">
							<h1 class="mwp-masthead-title"><?php \esc_html_e( 'PWA Settings', 'mwp-pwa' ); ?></h1>
						</div>
					</div>
					<div class="mwp-masthead-actions">
						<span class="mwp-chip mwp-chip-version"><?php echo \esc_html( 'v' . $version ); ?></span>
					</div>
				</div>
			</header>
			<hr class="wp-header-end">

			<!-- Notifications -->
			<?php \settings_errors(); ?>

			<?php if ( ! Plugin::is_active() ) : ?>
				<div class="notice notice-warning inline" role="alert" style="margin: 0 0 24px 0; padding: 14px 18px; border-left: 4px solid #dba617; background: #fff8e5; border-radius: 4px;">
					<p style="margin: 0 0 6px 0; font-size: 14px; font-weight: 600; color: #1e293b;">
						<?php \esc_html_e( 'PWA Engine Inactive', 'mwp-pwa' ); ?>
					</p>
					<p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">
						<?php \esc_html_e( 'MWP PWA requires an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, PWA features and all sibling suite plugins remain completely inactive.', 'mwp-pwa' ); ?>
						<a href="<?php echo \esc_url( \admin_url( 'admin.php?page=' . self::PARENT_PAGE_SLUG ) ); ?>" style="font-weight: 600; color: #15868F; text-decoration: underline;">
							<?php \esc_html_e( 'Configure your API key in Modern WordPress Core Settings', 'mwp-pwa' ); ?> &rarr;
						</a>
					</p>
				</div>
			<?php endif; ?>

			<!-- Main Two-Column Layout -->
			<div class="mwp-pwa-grid">

				<!-- Left Primary Column: Settings Form -->
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<form action="options.php" method="post" id="mwp-pwa-settings-form">
							<?php
							\settings_fields( self::SETTINGS_GROUP );
							\do_settings_sections( self::PAGE_SLUG );
							?>
							<div class="mwp-form-actions">
								<button type="submit" class="mwp-btn-primary">
									<?php \esc_html_e( 'Save PWA Settings', 'mwp-pwa' ); ?>
								</button>
							</div>
						</form>
					</div>
				</div>

				<!-- Right Secondary Column: Live Telemetry & Verification -->
				<div class="mwp-col-secondary">

					<!-- Live Endpoints Card -->
					<div class="mwp-card mwp-card-telemetry">
						<h2 class="mwp-card-title"><?php \esc_html_e( 'Runtime Telemetry', 'mwp-pwa' ); ?></h2>
						<p class="mwp-card-desc"><?php \esc_html_e( 'Direct endpoints registered across the WordPress REST API.', 'mwp-pwa' ); ?></p>

						<div class="mwp-endpoint-item">
							<div class="mwp-endpoint-label">
								<span><?php \esc_html_e( 'Web App Manifest', 'mwp-pwa' ); ?></span>
								<a href="<?php echo \esc_url( $manifest_url ); ?>" target="_blank" rel="noopener noreferrer" class="mwp-link-inspect">
									<?php \esc_html_e( 'Inspect JSON', 'mwp-pwa' ); ?> &rarr;
								</a>
							</div>
							<code class="mwp-code-snippet"><?php echo \esc_html( $manifest_url ); ?></code>
						</div>

						<div class="mwp-endpoint-item">
							<div class="mwp-endpoint-label">
								<span><?php \esc_html_e( 'Service Worker Script', 'mwp-pwa' ); ?></span>
								<a href="<?php echo \esc_url( $sw_url ); ?>" target="_blank" rel="noopener noreferrer" class="mwp-link-inspect">
									<?php \esc_html_e( 'Inspect Script', 'mwp-pwa' ); ?> &rarr;
								</a>
							</div>
							<code class="mwp-code-snippet"><?php echo \esc_html( $sw_url ); ?></code>
						</div>

						<div class="mwp-endpoint-item">
							<div class="mwp-endpoint-label">
								<span><?php \esc_html_e( 'Active Cache Name', 'mwp-pwa' ); ?></span>
							</div>
							<code class="mwp-code-snippet">mwp-pwa-cache-v<?php echo \esc_html( $version ); ?></code>
						</div>
					</div>

					<div class="mwp-status-pills" role="region" aria-label="<?php \esc_attr_e( 'PWA Status Indicators', 'mwp-pwa' ); ?>">
						<span class="mwp-pill <?php echo Plugin::is_active() ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
							<?php echo Plugin::is_active() ? \esc_html__( 'Core Key Validated', 'mwp-pwa' ) : \esc_html__( 'Core Key Inactive', 'mwp-pwa' ); ?>
						</span>
						<span class="mwp-pill <?php echo ( Plugin::is_active() && $sw_active ) ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
							<?php echo ( Plugin::is_active() && $sw_active ) ? \esc_html__( 'SW Active', 'mwp-pwa' ) : \esc_html__( 'SW Inactive', 'mwp-pwa' ); ?>
						</span>
						<div class="mwp-pill-group">
							<span class="mwp-pill">v<?php echo \esc_html( $version ); ?></span>
						</div>
					</div>

					<!-- Installability Invariants Card -->
					<div class="mwp-card mwp-card-checklist">
						<h2 class="mwp-card-title"><?php \esc_html_e( 'PWA Invariants Checklist', 'mwp-pwa' ); ?></h2>
						<ul class="mwp-check-list">
							<li class="mwp-check-item">
								<span class="mwp-check-icon">&#10003;</span>
								<div>
									<strong><?php \esc_html_e( 'W3C Manifest Header Link', 'mwp-pwa' ); ?></strong>
									<p><?php \esc_html_e( 'Automatically enqueued in document <head> at priority 2.', 'mwp-pwa' ); ?></p>
								</div>
							</li>
							<li class="mwp-check-item">
								<span class="mwp-check-icon">&#10003;</span>
								<div>
									<strong><?php \esc_html_e( 'Service-Worker-Allowed Header', 'mwp-pwa' ); ?></strong>
									<p><?php \esc_html_e( 'Emitted on REST response allowing root "/" scope execution.', 'mwp-pwa' ); ?></p>
								</div>
							</li>
							<li class="mwp-check-item">
								<span class="mwp-check-icon">&#10003;</span>
								<div>
									<strong><?php \esc_html_e( 'High-Resolution PWA Icons', 'mwp-pwa' ); ?></strong>
									<p><?php \esc_html_e( 'Manifest binds 192x192, 512x512, and maskable SVG vector icons.', 'mwp-pwa' ); ?></p>
								</div>
							</li>
						</ul>
					</div>

				</div>

			</div>
		</div>

		<!-- Scoped Admin Styles -->
		<style>
			:root {
				--mwp-color-primary: #2271b1;
				--mwp-color-primary-hover: #135e96;
				--mwp-color-text: #1d2327;
				--mwp-color-text-muted: #50575e;
				--mwp-color-surface: #ffffff;
				--mwp-color-surface-subtle: #f6f7f7;
				--mwp-color-border: #dcdcde;
				--mwp-color-border-subtle: #f0f0f1;
				--mwp-color-success: #007017;
				--mwp-color-success-bg: #edfaef;
				--mwp-radius-sm: 4px;
				--mwp-radius-md: 8px;
				--mwp-shadow-card: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02);
			}

			.mwp-pwa-wrap {
				max-width: 1280px;
				margin: 20px 20px 40px 0;
				font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
				color: var(--mwp-color-text);
			}

			/* Masthead */
			.mwp-masthead {
				display: flex;
				flex-direction: column;
				gap: 16px;
				background: var(--mwp-color-surface);
				border: 1px solid var(--mwp-color-border);
				border-radius: var(--mwp-radius-md);
				padding: 24px;
				margin-bottom: 24px;
				box-shadow: var(--mwp-shadow-card);
			}

			.mwp-masthead-top {
				display: flex;
				flex-wrap: wrap;
				align-items: center;
				justify-content: space-between;
				gap: 16px;
				width: 100%;
			}

			.mwp-masthead-brand {
				display: flex;
				align-items: center;
				gap: 12px;
			}

			.mwp-brand-badge {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 28px;
				height: 28px;
				background: transparent !important;
				border: none !important;
				border-radius: 0 !important;
				flex-shrink: 0;
				overflow: visible;
				box-shadow: none !important;
			}

			.mwp-masthead-icon {
				width: 28px !important;
				height: 28px !important;
				display: block !important;
				border: none !important;
				box-shadow: none !important;
				filter: none !important;
			}

			.mwp-masthead-title-block {
				display: flex;
				flex-direction: column;
				justify-content: center;
			}

			.wrap .mwp-masthead-title,
			.mwp-masthead-title {
				margin: 0 !important;
				padding: 0 !important;
				font-size: 24px;
				font-weight: 700;
				line-height: 28px !important;
				color: var(--mwp-color-text);
			}

			.mwp-masthead-actions {
				display: flex;
				align-items: center;
				gap: 12px;
				margin-left: auto;
			}

			.mwp-chip-version {
				display: inline-flex;
				align-items: center;
				padding: 4px 10px;
				background: var(--mwp-color-surface-subtle);
				border: 1px solid var(--mwp-color-border);
				border-radius: 12px;
				font-size: 12px;
				font-weight: 600;
				font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
				color: var(--mwp-color-text-muted);
				line-height: 1;
				letter-spacing: 0.02em;
			}

			.mwp-status-pills {
				display: flex;
				flex-wrap: wrap;
				align-items: center;
				gap: 8px;
				margin-bottom: 24px;
			}

			.mwp-pill-group {
				display: inline-flex;
				flex-wrap: wrap;
				align-items: center;
				gap: 8px;
			}

			.mwp-pill {
				display: inline-flex;
				align-items: center;
				gap: 6px;
				padding: 6px 12px;
				background: var(--mwp-color-surface-subtle);
				border: 1px solid var(--mwp-color-border);
				border-radius: 20px;
				font-size: 13px;
				font-weight: 500;
				color: var(--mwp-color-text);
			}

			.mwp-pill-active {
				background: var(--mwp-color-success-bg);
				color: var(--mwp-color-success);
				border-color: #bcf0c2;
			}

			.mwp-pill-inactive {
				background: #fcf0f0;
				color: #d63638;
				border-color: #f5c6cb;
			}

			.mwp-pwa-grid {
				display: grid;
				grid-template-columns: 2fr 1fr;
				gap: 24px;
			}
			@media (max-width: 960px) {
				.mwp-pwa-grid {
					grid-template-columns: 1fr;
				}
			}
			.mwp-card {
				background: #FFFFFF;
				border: 1px solid #CBD5E1;
				border-radius: 8px;
				padding: 24px;
				box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
				margin-bottom: 24px;
			}
			.mwp-card-title {
				font-size: 16px;
				font-weight: 600;
				color: #0F172A;
				margin: 0 0 4px 0;
			}
			.mwp-card-desc {
				font-size: 13px;
				color: #64748B;
				margin: 0 0 20px 0;
			}
			.mwp-card-form h2 {
				font-size: 16px;
				font-weight: 600;
				color: #0F172A;
				padding-bottom: 8px;
				border-bottom: 1px solid #E2E8F0;
				margin-top: 24px;
				margin-bottom: 8px;
			}
			.mwp-card-form h2:first-of-type {
				margin-top: 0;
			}
			.mwp-section-desc {
				font-size: 13px;
				color: #64748B;
				margin: 0 0 16px 0;
			}
			.mwp-input, .mwp-select {
				border: 1px solid #CBD5E1;
				border-radius: 4px;
				padding: 6px 10px;
				font-size: 13px;
			}
			.mwp-input:focus-visible, .mwp-select:focus-visible, .mwp-checkbox:focus-visible {
				outline: 2px solid #15868F;
				outline-offset: 2px;
				border-color: #15868F;
			}
			.mwp-color-row {
				display: flex;
				align-items: center;
				gap: 10px;
			}
			.mwp-color-picker {
				width: 38px;
				height: 38px;
				padding: 0;
				border: 1px solid #CBD5E1;
				border-radius: 4px;
				cursor: pointer;
			}
			.mwp-form-actions {
				margin-top: 28px;
				padding-top: 20px;
				border-top: 1px solid #E2E8F0;
			}
			/* Subtle Modern Looking Glass UI Buttons - Baseline Theme Contract */
			.mwp-btn-primary,
			.mwp-pwa-wrap input[type="submit"],
			.mwp-pwa-wrap .button-primary {
				background: linear-gradient(135deg, #15868F 0%, #11727a 100%);
				color: #FFFFFF;
				font-weight: 600;
				font-size: 14px;
				line-height: 1.2;
				border: 1px solid rgba(255, 255, 255, 0.32);
				border-radius: 9999px;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.45), 0 4px 16px -2px rgba(21, 134, 143, 0.4), 0 0 12px 0 rgba(21, 134, 143, 0.2);
				padding: 10px 24px;
				cursor: pointer;
				min-height: 44px;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				gap: 8px;
				text-decoration: none;
				user-select: none;
				backdrop-filter: blur(16px) saturate(180%);
				-webkit-backdrop-filter: blur(16px) saturate(180%);
				transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
			}
			.mwp-btn-primary:hover,
			.mwp-pwa-wrap input[type="submit"]:hover,
			.mwp-pwa-wrap .button-primary:hover {
				background: linear-gradient(135deg, #17949e 0%, #136E75 100%);
				color: #FFFFFF;
				border-color: rgba(255, 255, 255, 0.55);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.65), 0 8px 24px -2px rgba(21, 134, 143, 0.5), 0 0 20px 0 rgba(21, 134, 143, 0.3);
				transform: translateY(-1.5px);
			}
			.mwp-btn-primary:active,
			.mwp-pwa-wrap input[type="submit"]:active,
			.mwp-pwa-wrap .button-primary:active {
				transform: translateY(0) scale(0.98);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.25), 0 2px 8px -1px rgba(21, 134, 143, 0.4);
			}
			.mwp-btn-primary:focus-visible,
			.mwp-pwa-wrap input[type="submit"]:focus-visible,
			.mwp-pwa-wrap .button-primary:focus-visible {
				outline: 2px solid #15868F;
				outline-offset: 2px;
			}
			:root[data-theme="dark"] .mwp-btn-primary,
			:root[data-theme="dark"] .mwp-pwa-wrap input[type="submit"],
			:root[data-theme="dark"] .mwp-pwa-wrap .button-primary {
				background: linear-gradient(135deg, #15868F 0%, #0e5b61 100%);
				color: #ffffff;
				border: 1px solid rgba(255, 255, 255, 0.35);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.45), 0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 0 16px 0 rgba(21, 134, 143, 0.3);
			}
			:root[data-theme="dark"] .mwp-btn-primary:hover,
			:root[data-theme="dark"] .mwp-pwa-wrap input[type="submit"]:hover,
			:root[data-theme="dark"] .mwp-pwa-wrap .button-primary:hover {
				background: linear-gradient(135deg, #1898a2 0%, #15868F 100%);
				color: #ffffff;
				border-color: rgba(255, 255, 255, 0.6);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.7), 0 8px 28px -2px rgba(0, 0, 0, 0.45), 0 0 24px 0 rgba(21, 134, 143, 0.45);
				transform: translateY(-1.5px);
			}
			:root[data-theme="dark"] .mwp-btn-primary:active,
			:root[data-theme="dark"] .mwp-pwa-wrap input[type="submit"]:active,
			:root[data-theme="dark"] .mwp-pwa-wrap .button-primary:active {
				transform: translateY(0) scale(0.98);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.2), 0 2px 8px -1px rgba(0, 0, 0, 0.4);
			}
			.mwp-endpoint-item {
				margin-bottom: 16px;
				padding-bottom: 16px;
				border-bottom: 1px solid #F1F5F9;
			}
			.mwp-endpoint-item:last-child {
				margin-bottom: 0;
				padding-bottom: 0;
				border-bottom: none;
			}
			.mwp-endpoint-label {
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 12px;
				font-weight: 600;
				color: #334155;
				margin-bottom: 6px;
			}
			.mwp-link-inspect {
				color: #15868F;
				text-decoration: none;
				font-size: 11px;
			}
			.mwp-link-inspect:hover {
				text-decoration: underline;
			}
			.mwp-code-snippet {
				display: block;
				background: #F8FAFC;
				border: 1px solid #E2E8F0;
				border-radius: 4px;
				padding: 6px 10px;
				font-size: 11px;
				color: #0F172A;
				word-break: break-all;
			}
			.mwp-check-list {
				list-style: none;
				margin: 0;
				padding: 0;
			}
			.mwp-check-item {
				display: flex;
				gap: 12px;
				margin-bottom: 16px;
			}
			.mwp-check-item:last-child {
				margin-bottom: 0;
			}
			.mwp-check-icon {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 20px;
				height: 20px;
				background: rgba(21, 134, 143, 0.15);
				color: #15868F;
				border-radius: 50%;
				font-weight: bold;
				font-size: 12px;
				flex-shrink: 0;
			}
			.mwp-check-item strong {
				display: block;
				font-size: 13px;
				color: #1E293B;
				margin-bottom: 2px;
			}
			.mwp-check-item p {
				font-size: 12px;
				color: #64748B;
				margin: 0;
			}
		</style>
		<?php
	}
}

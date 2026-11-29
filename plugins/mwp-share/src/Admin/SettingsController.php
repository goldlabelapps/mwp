<?php
/**
 * Modern WordPress Share Settings Controller.
 *
 * Implements the administrative interface under the top-level 'Modern' menu.
 *
 * @package ModernWordPress\Share\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Share\Admin;

use ModernWordPress\Share\Plugin;
use ModernWordPress\Share\Services\SettingsService;
use ModernWordPress\Share\Services\ShareService;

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
	public const PAGE_SLUG = 'mwp-share-settings';

	/**
	 * Settings group identifier for Options API registration.
	 */
	public const SETTINGS_GROUP = 'mwp_share_settings_group';

	/**
	 * Main plugin basename for action links filter.
	 */
	public const PLUGIN_BASENAME = 'mwp-share/mwp-share.php';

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
		\add_action( 'admin_init', array( $this, 'register_settings' ) );
		\add_action( 'admin_menu', array( $this, 'register_admin_menu' ) );
		\add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_assets' ) );
		\add_action( 'admin_notices', array( $this, 'render_licence_admin_notice' ) );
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
			SettingsService::OPTION_KEY,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this->settings, 'sanitize_settings' ),
				'default'           => $this->settings->get_default_settings(),
			)
		);
	}

	/**
	 * Enqueue administration CSS on the Share settings screen.
	 *
	 * @param string $hook_suffix Current screen hook identifier.
	 * @return void
	 */
	public function enqueue_admin_assets( string $hook_suffix ): void {
		if ( false === strpos( $hook_suffix, self::PAGE_SLUG ) ) {
			return;
		}

		$plugin_dir_url = function_exists( 'plugin_dir_url' )
			? \plugin_dir_url( dirname( __DIR__, 2 ) . '/mwp-share.php' )
			: '/wp-content/plugins/mwp-share/';

		$plugin_dir_path = dirname( __DIR__, 2 ) . '/';
		$css_path        = $plugin_dir_path . 'assets/css/admin-share.css';
		$version         = file_exists( $css_path ) ? (string) filemtime( $css_path ) : Plugin::get_version();

		if ( function_exists( 'wp_enqueue_style' ) ) {
			\wp_enqueue_style(
				'mwp-share-admin-style',
				$plugin_dir_url . 'assets/css/admin-share.css',
				array(),
				$version
			);
		}
	}

	/**
	 * Register submenu page under the Modern WordPress menu.
	 *
	 * @return void
	 */
	public function register_admin_menu(): void {
		\add_submenu_page(
			self::PARENT_PAGE_SLUG,
			\__( 'Share', 'mwp-share' ),
			\__( 'Share', 'mwp-share' ),
			'manage_options',
			self::PAGE_SLUG,
			array( $this, 'render_settings_page' )
		);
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
			\esc_html__( 'Settings', 'mwp-share' )
		);
		array_unshift( $links, $settings_link );
		return $links;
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
		$is_our_screen = $screen && false !== strpos( $screen->id, self::PAGE_SLUG );

		if ( ! $is_our_screen && ( ! $screen || 'plugins' !== $screen->id ) ) {
			return;
		}

		$core_url = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PARENT_PAGE_SLUG )
			: 'admin.php?page=' . self::PARENT_PAGE_SLUG;
		?>
		<div class="notice notice-warning is-dismissible mwp-notice">
			<p>
				<strong><?php \esc_html_e( 'Modern WordPress Share is Inactive:', 'mwp-share' ); ?></strong>
				<?php \esc_html_e( 'MWP Share requires an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, Share features and all sibling suite plugins remain completely inactive.', 'mwp-share' ); ?>
				<a href="<?php echo \esc_url( $core_url ); ?>"><strong><?php \esc_html_e( 'Configure API key in Core settings', 'mwp-share' ); ?></strong></a> |
				<a href="https://modern-wordpress.pro/account/" target="_blank" rel="noopener noreferrer"><strong><?php \esc_html_e( 'Get free API key', 'mwp-share' ); ?></strong></a>.
			</p>
		</div>
		<?php
	}

	/**
	 * Render canonical masthead banner.
	 *
	 * @param string $title Page title.
	 * @param string $actions_html Optional action controls.
	 * @param string $subtitle Optional subtitle description.
	 * @param string $version Optional version string.
	 * @return void
	 */
	public function render_masthead( string $title, string $actions_html = '', string $subtitle = '', string $version = '' ): void {
		if ( class_exists( \ModernWordPress\Core\Admin\SettingsController::class ) ) {
			\ModernWordPress\Core\Admin\SettingsController::render_masthead( $title, $actions_html, $subtitle, $version );
			return;
		}

		if ( '' === $version ) {
			$version = Plugin::get_version();
		}
		?>
		<header class="mwp-masthead">
			<div class="mwp-masthead-top">
				<div class="mwp-masthead-brand">
					<div class="mwp-brand-badge" aria-hidden="true">
						<?php $this->render_brand_icon(); ?>
					</div>
					<div class="mwp-masthead-title-block">
						<h1 class="mwp-masthead-title"><?php echo \esc_html( $title ); ?></h1>
						<?php if ( '' !== $subtitle ) : ?>
							<p class="mwp-masthead-subtitle"><?php echo \esc_html( $subtitle ); ?></p>
						<?php endif; ?>
					</div>
				</div>
				<div class="mwp-masthead-actions">
					<?php if ( ! empty( $actions_html ) ) : ?>
						<?php echo $actions_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					<?php endif; ?>
					<span class="mwp-chip mwp-chip-version"><?php echo \esc_html( 'v' . $version ); ?></span>
				</div>
			</div>
		</header>
		<hr class="wp-header-end">
		<?php
	}

	/**
	 * Render the brand icon SVG.
	 *
	 * @return void
	 */
	public function render_brand_icon(): void {
		if ( class_exists( \ModernWordPress\Core\Admin\SettingsController::class ) ) {
			\ModernWordPress\Core\Admin\SettingsController::get_instance()->render_brand_icon();
			return;
		}

		$svg_path = dirname( __DIR__, 4 ) . '/mwp-core/assets/favicon.svg';
		if ( file_exists( $svg_path ) ) {
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
			$raw_svg = file_get_contents( $svg_path );
			if ( false !== $raw_svg ) {
				$clean_svg = preg_replace( '/<\?xml.*?\?>/i', '', $raw_svg );
				$clean_svg = preg_replace( '/<!--.*?-->/s', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<title>.*?<\/title>/i', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/\bwidth="[^"]*"/i', '', (string) $clean_svg, 1 );
				$clean_svg = preg_replace( '/\bheight="[^"]*"/i', '', (string) $clean_svg, 1 );
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*>.*?<\/path>/is', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*\/?>/is', '', (string) $clean_svg );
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

		// Fallback canonical inline SVG.
		?>
		<svg width="28" height="28" viewBox="0 0 512 512" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="mwp-masthead-icon">
			<g id="favicon" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
				<path d="M153.751868,418.199838 C126.221052,418.199838 102.68021,408.490903 83.1293403,389.073033 C63.5784711,369.655163 53.869536,346.11432 54.0011872,318.450505 C54.0011872,294.111668 61.5834844,272.89831 76.745383,254.810431 C91.9072816,236.722552 110.926154,225.351128 133.802001,220.696159 L133.802001,261.992383 C122.09808,265.982356 112.522144,273.164308 105.074194,283.538239 C97.6262433,293.912169 93.9022682,305.549592 93.9022682,318.450505 C93.9022682,335.075394 99.7542291,349.239799 111.458151,360.943721 C123.162073,372.647643 137.259978,378.433104 153.751868,378.300105 C170.243758,378.167106 184.408163,372.315145 196.245084,360.744222 C208.082004,349.1733 213.867466,335.075394 213.601468,318.450505 L213.601468,298.500639 L330.906683,298.500639 C333.566665,295.574658 336.825143,293.180674 340.682118,291.318687 C344.539092,289.456699 348.728564,288.525706 353.250533,288.525706 C361.629477,288.525706 368.67843,291.451686 374.397392,297.303647 C380.116354,303.155608 383.042334,310.204561 383.175333,318.450505 C383.308332,326.69645 380.382352,333.745403 374.397392,339.597364 C368.412432,345.449325 361.363479,348.375305 353.250533,348.375305 C348.595565,348.375305 344.339593,347.444311 340.482619,345.582324 C336.625645,343.720336 333.433666,341.326352 330.906683,338.400372 L251.506214,338.400372 C246.851245,361.409218 235.479821,380.428091 217.391942,395.45699 C199.304063,410.618889 178.090705,418.199838 153.751868,418.199838 Z M353.250533,418.201186 C334.630658,418.201186 317.739771,413.611369 302.577872,404.43443 C287.415974,395.257492 275.579053,383.221072 267.06711,368.325172 L320.532752,368.325172 C325.187721,371.650149 330.308187,374.177133 335.89415,375.906121 C341.480112,377.635109 347.265573,378.433104 353.250533,378.300105 C369.875422,378.300105 384.039827,372.448144 395.743749,360.744222 C407.447671,349.040301 413.233132,334.942395 413.100133,318.450505 C412.967134,301.958616 407.115173,287.79421 395.544251,275.95729 C383.973328,264.120369 369.875422,258.334907 353.250533,258.600906 C346.600578,258.600906 340.416119,259.531899 334.697158,261.393887 C328.978196,263.255875 323.658231,265.982356 318.737264,269.573332 L258.08967,168.427509 C251.040717,167.097518 245.188756,163.77254 240.533787,158.452576 C235.878819,153.132611 233.551334,146.615655 233.551334,138.901706 C233.551334,130.522762 236.477315,123.47381 242.329275,117.754848 C248.181236,112.035886 255.230189,109.109906 263.476134,108.976907 C271.722079,108.843907 278.771032,111.769888 284.622993,117.754848 C290.474953,123.739808 293.400934,130.788761 293.400934,138.901706 L293.400934,143.091178 C293.400934,144.155171 293.068436,145.618161 292.40344,147.480149 L335.694651,220.297162 C338.354633,219.632166 341.214114,219.233169 344.273094,219.10017 C347.332073,218.967171 350.324553,218.834172 353.250533,218.701173 C380.781349,218.701173 404.322192,228.410108 423.873061,247.827978 C443.290931,267.378847 452.999866,290.91969 452.999866,318.450505 C452.999866,345.981321 443.290931,369.522164 423.873061,389.073033 C404.455191,408.623902 380.914348,418.332837 353.250533,418.201186 Z M153.751868,348.375305 C145.372924,348.375305 138.323971,345.449325 132.605009,339.597364 C126.886048,333.745403 123.960067,326.69645 123.827068,318.450505 C123.827068,311.135554 126.154553,304.818097 130.809521,299.498132 C135.46449,294.178168 141.116952,290.720191 147.766908,289.124202 L194.649094,211.319722 C185.073158,202.275782 177.492209,191.502855 171.906246,179.000938 C166.320284,166.499022 163.593802,153.132611 163.726801,138.901706 C163.726801,111.370891 173.435736,87.830048 192.853606,68.2791788 C212.271476,48.7283095 235.812319,39.0193745 263.476134,39.1510256 C291.139949,39.2853727 314.680791,48.9943078 334.098662,68.2791788 C353.516532,87.830048 363.225467,111.370891 363.225467,138.901706 L323.325734,138.901706 C323.325734,122.276818 317.473773,108.112412 305.769851,96.4084906 C294.065929,84.7045689 279.968024,78.9191076 263.476134,79.0521067 C246.984244,79.1851058 232.886339,85.0370667 221.182417,96.6079893 C209.478495,108.178912 203.626534,122.276818 203.626534,138.901706 C203.626534,153.132611 207.949005,165.701027 216.593948,176.606954 C225.23889,187.512881 236.211316,194.362335 249.511227,197.155317 L182.280177,309.473065 C182.945173,311.202054 183.34417,312.731544 183.477169,314.061535 C183.610168,315.391526 183.676668,316.854516 183.676668,318.450505 C183.676668,326.829449 180.750687,333.878402 174.898726,339.597364 C169.046766,345.316326 161.997813,348.242306 153.751868,348.375305 Z" id="three_hooks" fill="#1d2327" fill-rule="nonzero"></path>
			</g>
		</svg>
		<?php
	}

	/**
	 * Render settings page.
	 *
	 * @return void
	 */
	public function render_settings_page(): void {
		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'Access denied. Administrator privileges required.', 'mwp-share' ) );
		}

		$settings         = $this->settings->get_settings();
		$all_channels     = ShareService::get_instance()->get_channels();
		$enabled_channels = (array) ( $settings['enabled_channels'] ?? array() );
		$all_post_types   = function_exists( 'get_post_types' )
			? \get_post_types( array( 'public' => true ), 'objects' )
			: array();
		$active_types     = (array) ( $settings['post_types'] ?? array( 'post', 'lesson', 'page' ) );

		?>
		<div class="wrap mwp-share-wrap" id="main-content" role="main">
			<!-- Hero Header Banner -->
			<?php $this->render_masthead( \__( 'Share', 'mwp-share' ), '', \__( 'Configure high-assurance, privacy-respecting content sharing, Web Share API triggers, and Action Dialog popups across your publication.', 'mwp-share' ) ); ?>

			<!-- Action Feedback & Notices -->
			<?php
			if ( function_exists( 'settings_errors' ) ) {
				\settings_errors();
			}
			?>

			<form method="post" action="options.php" class="mwp-settings-form">
				<?php
				if ( function_exists( 'settings_fields' ) ) {
					\settings_fields( self::SETTINGS_GROUP );
				}
				?>

				<div class="mwp-card">
					<h2><?php \esc_html_e( 'Enabled Channels', 'mwp-share' ); ?></h2>
					<p class="description">
						<?php \esc_html_e( 'Select which sharing vectors appear in the Action Dialog modal and inline button bar.', 'mwp-share' ); ?>
					</p>

					<div class="mwp-channels-selection-grid">
						<?php foreach ( $all_channels as $slug => $data ) : ?>
							<label class="mwp-channel-checkbox-card">
								<input
									type="checkbox"
									name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[enabled_channels][]"
									value="<?php echo \esc_attr( $slug ); ?>"
									<?php checked( in_array( $slug, $enabled_channels, true ) ); ?>
								/>
								<span class="mwp-channel-card-icon"><?php echo $data['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
								<span class="mwp-channel-card-label"><?php echo \esc_html( $data['label'] ); ?></span>
							</label>
						<?php endforeach; ?>
					</div>
				</div>

				<div class="mwp-card">
					<h2><?php \esc_html_e( 'Display & Automation', 'mwp-share' ); ?></h2>
					<p class="description">
						<?php \esc_html_e( 'Control automatic injection into single articles and supported content types.', 'mwp-share' ); ?>
					</p>

					<table class="form-table" role="presentation">
						<tr>
							<th scope="row"><?php \esc_html_e( 'Automatic Display', 'mwp-share' ); ?></th>
							<td>
								<label for="mwp_share_auto_display">
									<input
										type="checkbox"
										id="mwp_share_auto_display"
										name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[auto_display]"
										value="1"
										<?php checked( ! empty( $settings['auto_display'] ) ); ?>
									/>
									<?php \esc_html_e( 'Automatically append sharing bar to post content', 'mwp-share' ); ?>
								</label>
								<p class="description">
									<?php \esc_html_e( 'You can also use the Gutenberg block "MWP Share Buttons" or shortcode [mwp_share] for bespoke placement.', 'mwp-share' ); ?>
								</p>
							</td>
						</tr>

						<tr>
							<th scope="row"><?php \esc_html_e( 'Display Position', 'mwp-share' ); ?></th>
							<td>
								<fieldset>
									<legend class="screen-reader-text"><?php \esc_html_e( 'Display Position', 'mwp-share' ); ?></legend>
									<label>
										<input
											type="radio"
											name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[display_position]"
											value="bottom"
											<?php checked( ( $settings['display_position'] ?? 'bottom' ) === 'bottom' ); ?>
										/>
										<?php \esc_html_e( 'Bottom of article content (Recommended)', 'mwp-share' ); ?>
									</label><br />
									<label>
										<input
											type="radio"
											name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[display_position]"
											value="top"
											<?php checked( ( $settings['display_position'] ?? 'bottom' ) === 'top' ); ?>
										/>
										<?php \esc_html_e( 'Top of article content', 'mwp-share' ); ?>
									</label><br />
									<label>
										<input
											type="radio"
											name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[display_position]"
											value="both"
											<?php checked( ( $settings['display_position'] ?? 'bottom' ) === 'both' ); ?>
										/>
										<?php \esc_html_e( 'Both top and bottom', 'mwp-share' ); ?>
									</label>
								</fieldset>
							</td>
						</tr>

						<tr>
							<th scope="row"><?php \esc_html_e( 'Supported Post Types', 'mwp-share' ); ?></th>
							<td>
								<fieldset>
									<legend class="screen-reader-text"><?php \esc_html_e( 'Supported Post Types', 'mwp-share' ); ?></legend>
									<?php
									$active_types = (array) ( $settings['post_types'] ?? array( 'post', 'lesson', 'page' ) );
									foreach ( $all_post_types as $pt_slug => $pt_obj ) :
										if ( in_array( $pt_slug, array( 'attachment', 'revision', 'nav_menu_item' ), true ) ) {
											continue;
										}
										?>
										<label style="margin-right: 1.5rem; display: inline-block;">
											<input
												type="checkbox"
												name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[post_types][]"
												value="<?php echo \esc_attr( $pt_slug ); ?>"
												<?php checked( in_array( $pt_slug, $active_types, true ) ); ?>
											/>
											<?php echo \esc_html( $pt_obj->labels->singular_name ?? $pt_slug ); ?>
										</label>
									<?php endforeach; ?>
								</fieldset>
							</td>
						</tr>
					</table>
				</div>

				<div class="mwp-card">
					<h2><?php \esc_html_e( 'Labels & Social Attribution', 'mwp-share' ); ?></h2>

					<table class="form-table" role="presentation">
						<tr>
							<th scope="row">
								<label for="mwp_share_button_label"><?php \esc_html_e( 'Button Label', 'mwp-share' ); ?></label>
							</th>
							<td>
								<input
									type="text"
									id="mwp_share_button_label"
									name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[button_label]"
									value="<?php echo \esc_attr( (string) ( $settings['button_label'] ?? 'Share' ) ); ?>"
									class="regular-text"
								/>
								<p class="description"><?php \esc_html_e( 'Label displayed inside the trigger button.', 'mwp-share' ); ?></p>
							</td>
						</tr>

						<tr>
							<th scope="row">
								<label for="mwp_share_dialog_title"><?php \esc_html_e( 'Dialog Title', 'mwp-share' ); ?></label>
							</th>
							<td>
								<input
									type="text"
									id="mwp_share_dialog_title"
									name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[dialog_title]"
									value="<?php echo \esc_attr( (string) ( $settings['dialog_title'] ?? 'Share this article' ) ); ?>"
									class="regular-text"
								/>
								<p class="description"><?php \esc_html_e( 'Heading announced when opening the Action Dialog modal.', 'mwp-share' ); ?></p>
							</td>
						</tr>

						<tr>
							<th scope="row">
								<label for="mwp_share_twitter_handle"><?php \esc_html_e( 'X / Twitter Attribution', 'mwp-share' ); ?></label>
							</th>
							<td>
								<input
									type="text"
									id="mwp_share_twitter_handle"
									name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[twitter_handle]"
									value="<?php echo \esc_attr( (string) ( $settings['twitter_handle'] ?? '@modern_wp' ) ); ?>"
									class="regular-text"
								/>
								<p class="description"><?php \esc_html_e( 'Optional handle appended to tweets.', 'mwp-share' ); ?></p>
							</td>
						</tr>

						<tr>
							<th scope="row"><?php \esc_html_e( 'Sovereign Vector QR Code', 'mwp-share' ); ?></th>
							<td>
								<label for="mwp_share_enable_qr">
									<input
										type="checkbox"
										id="mwp_share_enable_qr"
										name="<?php echo \esc_attr( SettingsService::OPTION_KEY ); ?>[enable_qr]"
										value="1"
										<?php checked( ! empty( $settings['enable_qr'] ) ); ?>
									/>
									<?php \esc_html_e( 'Enable instant offline SVG QR code generator in Action Dialog', 'mwp-share' ); ?>
								</label>
								<p class="description">
									<?php \esc_html_e( 'Zero third-party tracking, 100% generated in pure PHP without external dependencies.', 'mwp-share' ); ?>
								</p>
							</td>
						</tr>
					</table>
				</div>

				<?php if ( function_exists( 'submit_button' ) ) : ?>
					<?php \submit_button( \__( 'Save Configuration', 'mwp-share' ), 'primary', 'submit', true ); ?>
				<?php endif; ?>
			</form>
		</div>
		<?php
	}
}

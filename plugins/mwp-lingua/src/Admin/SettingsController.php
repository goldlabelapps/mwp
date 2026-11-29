<?php
/**
 * Modern WordPress Lingua Settings Controller.
 *
 * Implements the Lingua administration screen under the top-level 'Modern' navigation menu.
 *
 * @package ModernWordPress\Lingua\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Lingua\Admin;

use ModernWordPress\Lingua\Plugin;
use ModernWordPress\Lingua\Services\SettingsService;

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
	public const PAGE_SLUG = 'mwp-lingua-settings';

	/**
	 * Settings group identifier for Options API registration.
	 */
	public const SETTINGS_GROUP = 'mwp_lingua_settings_group';

	/**
	 * Main plugin basename for action links filter.
	 */
	public const PLUGIN_BASENAME = 'mwp-lingua/mwp-lingua.php';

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
	 * Register admin menu and assets hooks.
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
				<strong><?php \esc_html_e( 'Modern WordPress Lingua is Inactive:', 'mwp-lingua' ); ?></strong>
				<?php \esc_html_e( 'MWP Lingua requires an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, Lingua features and all sibling suite plugins remain completely inactive.', 'mwp-lingua' ); ?>
				<a href="<?php echo \esc_url( $core_url ); ?>"><strong><?php \esc_html_e( 'Configure API key in Core settings', 'mwp-lingua' ); ?></strong></a> |
				<a href="https://modern-wordpress.pro/account/" target="_blank" rel="noopener noreferrer"><strong><?php \esc_html_e( 'Get free API key', 'mwp-lingua' ); ?></strong></a>.
			</p>
		</div>
		<?php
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
			SettingsService::OPTION_NAME,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this->settings, 'sanitize' ),
				'default'           => $this->settings->get_defaults(),
			)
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
			\esc_html__( 'Settings', 'mwp-lingua' )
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
				\__( 'Lingua', 'mwp-lingua' ),
				\__( 'Lingua', 'mwp-lingua' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_settings_page' ),
				30
			);
		} else {
			\add_menu_page(
				\__( 'Lingua', 'mwp-lingua' ),
				\__( 'Lingua', 'mwp-lingua' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_settings_page' ),
				'dashicons-translation',
				30
			);
		}
	}

	/**
	 * Enqueue admin styles.
	 *
	 * @param string $hook Admin page hook.
	 * @return void
	 */
	public function enqueue_admin_assets( string $hook ): void {
		if ( strpos( $hook, self::PAGE_SLUG ) === false ) {
			return;
		}

		if ( function_exists( 'wp_enqueue_style' ) && function_exists( 'plugins_url' ) ) {
			$switcher_url = \plugins_url( 'assets/css/switcher.css', dirname( __DIR__, 2 ) . '/mwp-lingua.php' );
			\wp_enqueue_style(
				'mwp-lingua-switcher',
				$switcher_url,
				array(),
				Plugin::get_version()
			);

			$css_url = \plugins_url( 'assets/css/admin.css', dirname( __DIR__, 2 ) . '/mwp-lingua.php' );
			\wp_enqueue_style(
				'mwp-lingua-admin',
				$css_url,
				array( 'mwp-lingua-switcher' ),
				Plugin::get_version()
			);
		}
	}

	/**
	 * Render the canonical Modern WordPress settings masthead banner.
	 *
	 * @param string $title Screen title.
	 * @param string $actions_html Optional action controls markup.
	 * @param string $subtitle Optional subtitle description.
	 * @param string $version Optional version override.
	 * @return void
	 */
	public function render_masthead( string $title, string $actions_html = '', string $subtitle = '', string $version = '' ): void {
		if ( class_exists( \ModernWordPress\Core\Admin\SettingsController::class ) ) {
			\ModernWordPress\Core\Admin\SettingsController::render_masthead( $title, $actions_html, $subtitle, '' !== $version ? $version : Plugin::get_version() );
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
	 * Render main settings administration page.
	 *
	 * @return void
	 */
	public function render_settings_page(): void {
		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'manage_options' ) ) {
			if ( function_exists( 'wp_die' ) ) {
				\wp_die( esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-lingua' ) );
			}
			return;
		}

		$settings_data   = $this->settings->get_all();
		$enabled_locales = (array) ( $settings_data['enabled_locales'] ?? array( 'en_GB', 'zh_CN', 'cy', 'ar' ) );
		$supported       = $this->settings->get_supported_locales();
		$default_locale  = (string) ( $settings_data['default_locale'] ?? 'en_GB' );
		$default_loc     = $supported[ $default_locale ] ?? $supported['en_GB'];
		$default_flag    = $this->settings->get_flag_svg_url( $default_locale );
		?>
		<div class="wrap mwp-lingua-wrap" id="main-content" role="main">

			<?php
			$this->render_masthead(
				\__( 'Lingua', 'mwp-lingua' ),
				'',
				''
			);
			?>

			<!-- Action Feedback & Notices -->
			<?php
			if ( function_exists( 'settings_errors' ) ) {
				\settings_errors();
			}
			?>

			<!-- Main Two-Column Layout -->
			<div class="mwp-lingua-grid">

				<!-- Left Primary Column: Settings Form -->
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<header class="mwp-card-header">
							<h2 id="mwp-localities-title" class="mwp-card-title"><?php \esc_html_e( 'Enabled Locales', 'mwp-lingua' ); ?></h2>
							<p class="mwp-card-desc"><?php \esc_html_e( 'Configure the active languages and regional locales for your publication. English is the default baseline for all sites and is permanently available. You can enable additional languages by selecting them from the list below.', 'mwp-lingua' ); ?></p>
						</header>

						<form action="options.php" method="post" id="mwp-lingua-settings-form">
							<?php
							if ( function_exists( 'settings_fields' ) ) {
								\settings_fields( self::SETTINGS_GROUP );
							}
							?>

							<!-- Preserved Automated Invariants -->
							<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[url_mode]" value="<?php echo \esc_attr( (string) ( $settings_data['url_mode'] ?? 'query' ) ); ?>" />
							<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[detect_browser_locale]" value="1" />
							<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[auto_hreflang]" value="1" />
							<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[hide_default_in_url]" value="1" />
							<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[show_switcher_in_footer]" value="<?php echo ! empty( $settings_data['show_switcher_in_footer'] ) ? '1' : '0'; ?>" />

							<!-- Section 1: Default Baseline Language (English) -->
							<div class="mwp-section-eyebrow"><?php \esc_html_e( 'Default Site Language', 'mwp-lingua' ); ?></div>
							<div class="mwp-default-locale-card">
								<div class="mwp-locale-flag-col">
									<?php if ( $default_flag ) : ?>
										<img src="<?php echo \esc_url( $default_flag ); ?>" alt="" class="mwp-locale-flag-icon" width="36" height="26" loading="lazy" />
									<?php else : ?>
										<span class="mwp-locale-emoji" aria-hidden="true"><?php echo \esc_html( $default_loc['flag'] ); ?></span>
									<?php endif; ?>
								</div>
								<div class="mwp-locale-info-col">
									<div class="mwp-locale-title-row">
										<strong class="mwp-locale-title"><?php echo \esc_html( $default_loc['label'] ); ?></strong>
										<?php if ( ! empty( $default_loc['native'] ) && $default_loc['native'] !== $default_loc['label'] ) : ?>
											<span class="mwp-locale-native">(<?php echo \esc_html( $default_loc['native'] ); ?>)</span>
										<?php endif; ?>
										<span class="mwp-locale-code-badge"><code><?php echo \esc_html( $default_loc['code'] ); ?></code></span>
										<span class="mwp-pill mwp-pill-default">
											<span class="dashicons dashicons-lock" aria-hidden="true" style="font-size: 13px; width: 13px; height: 13px; line-height: 1; margin-right: 2px;"></span>
											<?php \esc_html_e( 'Default & Always Available', 'mwp-lingua' ); ?>
										</span>
									</div>
									<div class="mwp-locale-summary">
										<?php \esc_html_e( 'All sites default to English. This baseline option is permanently active and serves as the canonical source for translations, URLs, and SEO fallbacks.', 'mwp-lingua' ); ?>
									</div>
								</div>
								<div class="mwp-locale-toggle-col">
									<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enabled_locales][]" value="<?php echo \esc_attr( $default_locale ); ?>" />
									<span class="mwp-badge-locked">
										<span class="dashicons dashicons-yes" aria-hidden="true" style="font-size: 14px; width: 14px; height: 14px; line-height: 1;"></span>
										<?php \esc_html_e( 'Always Active', 'mwp-lingua' ); ?>
									</span>
								</div>
							</div>

							<!-- Section 2: Additional Locales List -->
							<div class="mwp-section-eyebrow" style="margin-top: 24px;"><?php \esc_html_e( 'Additional Locales List', 'mwp-lingua' ); ?></div>
							<p class="mwp-section-subdesc"><?php \esc_html_e( 'Select the additional languages you wish to enable. Enabling a locale unlocks its flag toggle in the switcher, sovereign URL routing, and Gutenberg translation drafts.', 'mwp-lingua' ); ?></p>

							<div class="mwp-locale-list">
								<?php
								foreach ( $supported as $locale_key => $loc ) :
									if ( $locale_key === $default_locale ) {
										continue;
									}
									$is_checked = in_array( $locale_key, $enabled_locales, true );
									$flag_url   = $this->settings->get_flag_svg_url( $locale_key );
									?>
									<div class="mwp-locale-item<?php echo $is_checked ? ' is-active' : ''; ?>" data-locale="<?php echo \esc_attr( $locale_key ); ?>">
										<div class="mwp-locale-flag-col">
											<?php if ( $flag_url ) : ?>
												<img src="<?php echo \esc_url( $flag_url ); ?>" alt="" class="mwp-locale-flag-icon" width="36" height="26" loading="lazy" />
											<?php else : ?>
												<span class="mwp-locale-emoji" aria-hidden="true"><?php echo \esc_html( $loc['flag'] ); ?></span>
											<?php endif; ?>
										</div>
										<div class="mwp-locale-info-col">
											<div class="mwp-locale-title-row">
												<strong class="mwp-locale-title"><?php echo \esc_html( $loc['label'] ); ?></strong>
												<?php if ( ! empty( $loc['native'] ) && $loc['native'] !== $loc['label'] ) : ?>
													<span class="mwp-locale-native">(<?php echo \esc_html( $loc['native'] ); ?>)</span>
												<?php endif; ?>
												<span class="mwp-locale-code-badge"><code><?php echo \esc_html( $loc['code'] ); ?></code></span>
												<span class="mwp-pill <?php echo $is_checked ? 'mwp-pill-active' : 'mwp-pill-disabled'; ?> mwp-status-indicator">
													<?php echo $is_checked ? \esc_html__( 'Enabled', 'mwp-lingua' ) : \esc_html__( 'Disabled', 'mwp-lingua' ); ?>
												</span>
											</div>
											<div class="mwp-locale-summary"><?php echo \esc_html( $loc['description'] ); ?></div>
										</div>
										<div class="mwp-locale-toggle-col">
											<label class="mwp-toggle-switch" for="mwp_locale_<?php echo \esc_attr( $locale_key ); ?>">
												<input
													type="checkbox"
													name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enabled_locales][]"
													value="<?php echo \esc_attr( $locale_key ); ?>"
													<?php checked( $is_checked ); ?>
													id="mwp_locale_<?php echo \esc_attr( $locale_key ); ?>"
													class="mwp-locale-checkbox"
												/>
												<span class="mwp-toggle-slider" aria-hidden="true"></span>
												<?php
												/* translators: %s: Locality name */
												$enable_label = sprintf( __( 'Enable %s', 'mwp-lingua' ), $loc['label'] );
												?>
												<span class="screen-reader-text"><?php echo \esc_html( $enable_label ); ?></span>
											</label>
										</div>
									</div>
								<?php endforeach; ?>
							</div>

							<!-- Section 3: Translation & Delivery Pipeline -->
							<div class="mwp-section-eyebrow" style="margin-top: 24px;"><?php \esc_html_e( 'Translation & Delivery Pipeline', 'mwp-lingua' ); ?></div>
							<p class="mwp-section-subdesc"><?php \esc_html_e( 'Configure dynamic server-side DOM translation and language persistence.', 'mwp-lingua' ); ?></p>

							<div class="mwp-locale-list">
								<div class="mwp-locale-item<?php echo ! empty( $settings_data['enable_full_page_translation'] ) ? ' is-active' : ''; ?>" style="display:flex;align-items:center;justify-content:space-between;padding:16px;">
									<div class="mwp-locale-info-col" style="flex:1;">
										<div class="mwp-locale-title-row">
											<strong class="mwp-locale-title"><?php \esc_html_e( 'Full-Page Dynamic Translation', 'mwp-lingua' ); ?></strong>
										</div>
										<div class="mwp-locale-summary">
											<?php \esc_html_e( 'Intercepts HTML responses and translates text nodes and accessibility attributes on the fly from translation dictionaries.', 'mwp-lingua' ); ?>
										</div>
									</div>
									<div class="mwp-locale-toggle-col">
										<label class="mwp-toggle-switch" for="mwp_enable_full_page_translation">
											<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enable_full_page_translation]" value="0" />
											<input
												type="checkbox"
												name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enable_full_page_translation]"
												value="1"
												<?php checked( ! empty( $settings_data['enable_full_page_translation'] ) ); ?>
												id="mwp_enable_full_page_translation"
											/>
											<span class="mwp-toggle-slider" aria-hidden="true"></span>
											<span class="screen-reader-text"><?php \esc_html_e( 'Enable Full-Page Dynamic Translation', 'mwp-lingua' ); ?></span>
										</label>
									</div>
								</div>
								<div class="mwp-locale-item<?php echo ! empty( $settings_data['cookie_persistence'] ) ? ' is-active' : ''; ?>" style="display:flex;align-items:center;justify-content:space-between;padding:16px;margin-top:8px;">
									<div class="mwp-locale-info-col" style="flex:1;">
										<div class="mwp-locale-title-row">
											<strong class="mwp-locale-title"><?php \esc_html_e( 'Cookie Language Persistence', 'mwp-lingua' ); ?></strong>
										</div>
										<div class="mwp-locale-summary">
											<?php \esc_html_e( 'Remembers the visitor’s language choice in a secure session cookie across subsequent page visits.', 'mwp-lingua' ); ?>
										</div>
									</div>
									<div class="mwp-locale-toggle-col">
										<label class="mwp-toggle-switch" for="mwp_cookie_persistence">
											<input type="hidden" name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[cookie_persistence]" value="0" />
											<input
												type="checkbox"
												name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[cookie_persistence]"
												value="1"
												<?php checked( ! empty( $settings_data['cookie_persistence'] ) ); ?>
												id="mwp_cookie_persistence"
											/>
											<span class="mwp-toggle-slider" aria-hidden="true"></span>
											<span class="screen-reader-text"><?php \esc_html_e( 'Enable Cookie Language Persistence', 'mwp-lingua' ); ?></span>
										</label>
									</div>
								</div>
							</div>

							<!-- Section 4: Form Actions with Canonical Primary Button -->
							<div class="mwp-form-actions">
								<button type="submit" name="submit" id="mwp-submit-btn-lingua" class="mwp-btn-primary">
									<?php \esc_html_e( 'Save Lingua Settings', 'mwp-lingua' ); ?>
								</button>
							</div>
						</form>
					</div>
				</div>

				<!-- Right Secondary Column: Live Switcher Preview & Translation Architecture -->
				<div class="mwp-col-secondary">

					<!-- Theme Switcher Shortcode Card -->
					<div class="mwp-card mwp-card-switcher" aria-labelledby="mwp-switcher-title">
						<header class="mwp-card-header">
							<h3 id="mwp-switcher-title" class="mwp-card-title"><?php \esc_html_e( 'Theme Switcher Shortcode', 'mwp-lingua' ); ?></h3>
							<p class="mwp-card-desc"><?php \esc_html_e( 'Include this shortcode anywhere in your block theme templates, patterns, or navigation to render the flag toggle select:', 'mwp-lingua' ); ?></p>
						</header>

						<div class="mwp-shortcode-display">
							<code>[mwp_lingua_switcher]</code>
						</div>

						<div class="mwp-switcher-preview-box">
							<h4 class="mwp-preview-eyebrow"><?php \esc_html_e( 'Live Flag Toggle Preview', 'mwp-lingua' ); ?></h4>
							<div class="mwp-preview-stage">
								<?php
								$switcher_html = \ModernWordPress\Lingua\Services\SwitcherService::get_instance()->render_switcher();
								if ( ! empty( $switcher_html ) ) {
									echo $switcher_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
								} else {
									echo '<p class="description">' . \esc_html__( 'Enable at least two locales to display the language switcher toggle.', 'mwp-lingua' ) . '</p>';
								}
								?>
							</div>
						</div>
					</div>

					<!-- Content Translation Architecture Card -->
					<div class="mwp-card mwp-card-workflow" aria-labelledby="mwp-workflow-title">
						<header class="mwp-card-header">
							<h3 id="mwp-workflow-title" class="mwp-card-title"><?php \esc_html_e( 'How Translation Works', 'mwp-lingua' ); ?></h3>
							<p class="mwp-card-desc"><?php \esc_html_e( 'Modern WordPress Lingua operates on a sovereign, code-first translation architecture with zero monolithic database overhead:', 'mwp-lingua' ); ?></p>
						</header>

						<div class="mwp-workflow-list">
							<div class="mwp-workflow-step">
								<h4><?php \esc_html_e( '1. Sovereign Linked Posts', 'mwp-lingua' ); ?></h4>
								<p><?php \esc_html_e( 'Each translation is an authentic WordPress post linked via translation group metadata (_mwp_lingua_group) and tagged with its locale (_mwp_lingua_lang). No proprietary tables or runtime intercepts.', 'mwp-lingua' ); ?></p>
							</div>
							<div class="mwp-workflow-step">
								<h4><?php \esc_html_e( '2. 1-Click Gutenberg Drafts', 'mwp-lingua' ); ?></h4>
								<p><?php \esc_html_e( 'When authoring any post or page, the Lingua meta box in the editor sidebar displays all enabled locales with instant 1-click buttons to spin up linked drafts.', 'mwp-lingua' ); ?></p>
							</div>
							<div class="mwp-workflow-step">
								<h4><?php \esc_html_e( '3. Agentic & CLI Translation', 'mwp-lingua' ); ?></h4>
								<p><?php \esc_html_e( 'Translate draft content cleanly using the agentic pipeline or WP-CLI. Gutenberg block structures, HTML attributes, and code snippets are strictly preserved without human translation drag.', 'mwp-lingua' ); ?></p>
							</div>
						</div>
					</div>

				</div>

			</div>

		</div>

		<script>
		document.addEventListener('DOMContentLoaded', function() {
			var checkboxes = document.querySelectorAll('.mwp-locale-checkbox, #mwp_enable_full_page_translation, #mwp_cookie_persistence');
			checkboxes.forEach(function(cb) {
				cb.addEventListener('change', function() {
					var item = cb.closest('.mwp-locale-item');
					var indicator = item ? item.querySelector('.mwp-status-indicator') : null;
					if (cb.checked) {
						if (item) item.classList.add('is-active');
						if (indicator) {
							indicator.textContent = <?php echo wp_json_encode( __( 'Enabled', 'mwp-lingua' ) ); ?>;
							indicator.classList.remove('mwp-pill-disabled');
							indicator.classList.add('mwp-pill-active');
						}
					} else {
						if (item) item.classList.remove('is-active');
						if (indicator) {
							indicator.textContent = <?php echo wp_json_encode( __( 'Disabled', 'mwp-lingua' ) ); ?>;
							indicator.classList.remove('mwp-pill-active');
							indicator.classList.add('mwp-pill-disabled');
						}
					}
				});
			});
		});
		</script>
		<?php
	}
}

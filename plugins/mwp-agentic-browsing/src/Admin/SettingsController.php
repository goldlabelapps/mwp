<?php
/**
 * Modern WordPress Agentic Browsing Admin Settings Controller.
 *
 * Provides settings interface, WebMCP origin trial registration,
 * and Google Lighthouse Agentic Browsing diagnostic matrix.
 *
 * @package ModernWordPress\AgenticBrowsing\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\AgenticBrowsing\Admin;

use ModernWordPress\AgenticBrowsing\Plugin;
use ModernWordPress\AgenticBrowsing\Services\ToolRegistryService;
use ModernWordPress\AgenticBrowsing\Services\WebMcpService;

/**
 * Class SettingsController
 */
final class SettingsController {

	/**
	 * Parent menu slug for the 'Modern' navigation menu.
	 */
	public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';

	/**
	 * Settings group constant.
	 *
	 * @var string
	 */
	public const SETTINGS_GROUP = 'mwp_agentic_browsing_group';

	/**
	 * Menu page slug constant.
	 *
	 * @var string
	 */
	public const PAGE_SLUG = 'mwp-agentic-browsing-settings';

	/**
	 * Main plugin basename for action links filter.
	 *
	 * @var string
	 */
	public const PLUGIN_BASENAME = 'mwp-agentic-browsing/mwp-agentic-browsing.php';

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
	 * Register hooks with WordPress admin.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'admin_menu', array( $this, 'register_admin_menu' ) );
		\add_action( 'admin_init', array( $this, 'register_settings' ) );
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
				<strong><?php \esc_html_e( 'Modern WordPress Agentic Browsing is Inactive:', 'mwp-agentic-browsing' ); ?></strong>
				<?php \esc_html_e( 'MWP Agentic Browsing requires an active API key validated through MWP Core to operate; if the core plugin lacks a valid key, Agentic Browsing features and all sibling suite plugins remain completely inactive.', 'mwp-agentic-browsing' ); ?>
				<a href="<?php echo \esc_url( $core_url ); ?>"><strong><?php \esc_html_e( 'Configure API key in Core settings', 'mwp-agentic-browsing' ); ?></strong></a> |
				<a href="https://modern-wordpress.pro/account/" target="_blank" rel="noopener noreferrer"><strong><?php \esc_html_e( 'Get free API key', 'mwp-agentic-browsing' ); ?></strong></a>.
			</p>
		</div>
		<?php
	}

	/**
	 * Prepend direct Settings link to plugin row action links.
	 *
	 * @param array<int|string, string> $links Existing action links.
	 * @return array<int|string, string> Enriched action links.
	 */
	public function filter_plugin_action_links( array $links ): array {
		$settings_url  = \admin_url( 'admin.php?page=' . self::PAGE_SLUG );
		$settings_link = sprintf(
			'<a href="%s">%s</a>',
			\esc_url( $settings_url ),
			\esc_html__( 'Settings', 'mwp-agentic-browsing' )
		);
		\array_unshift( $links, $settings_link );
		return $links;
	}

	/**
	 * Register admin menu entry as submenu under Modern WordPress parent menu.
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

		if ( $has_parent && function_exists( 'add_submenu_page' ) ) {
			\add_submenu_page(
				self::PARENT_PAGE_SLUG,
				__( 'Agentic', 'mwp-agentic-browsing' ),
				__( 'Agentic', 'mwp-agentic-browsing' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_settings_page' ),
				40
			);
		} elseif ( function_exists( 'add_menu_page' ) ) {
			\add_menu_page(
				__( 'Agentic', 'mwp-agentic-browsing' ),
				__( 'Agentic', 'mwp-agentic-browsing' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_settings_page' ),
				'dashicons-visibility',
				80
			);
		}
	}

	/**
	 * Enqueue admin styling if on the plugin settings page.
	 *
	 * @param string $hook_suffix Admin page hook.
	 * @return void
	 */
	public function enqueue_admin_assets( string $hook_suffix ): void {
		if ( ! str_contains( $hook_suffix, self::PAGE_SLUG ) ) {
			return;
		}

		$plugin_dir_url = function_exists( 'plugin_dir_url' )
			? \plugin_dir_url( dirname( __DIR__, 2 ) . '/mwp-agentic-browsing.php' )
			: '/wp-content/plugins/mwp-agentic-browsing/';

		if ( function_exists( 'wp_enqueue_style' ) ) {
			\wp_enqueue_style(
				'mwp-agentic-admin-css',
				$plugin_dir_url . 'assets/css/admin.css',
				array(),
				Plugin::get_version()
			);
		}
	}

	/**
	 * Register settings and configuration fields.
	 *
	 * @return void
	 */
	public function register_settings(): void {
		if ( ! function_exists( 'register_setting' ) ) {
			return;
		}

		\register_setting(
			self::SETTINGS_GROUP,
			WebMcpService::OPTION_KEY,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this, 'sanitize_options' ),
				'default'           => array(
					'enable_webmcp'            => true,
					'enable_declarative_forms' => true,
					'enable_llms_txt'          => true,
					'enable_a11y_tree'         => true,
					'enable_cls_stability'     => true,
					'origin_trial_token'       => '',
				),
			)
		);

		\add_settings_section(
			'mwp_agentic_section_core',
			__( 'Google Lighthouse Agentic Browsing & WebMCP Engine', 'mwp-agentic-browsing' ),
			static function (): void {
				echo '<p>' . \esc_html__(
					'Configure WebMCP tool registration, Permissions-Policy headers, llms.txt endpoints, and accessibility tree guards to satisfy Google Chrome agentic browsing criteria.',
					'mwp-agentic-browsing'
				) . '</p>';
			},
			self::PAGE_SLUG
		);

		\add_settings_field(
			'enable_webmcp',
			__( 'Enable WebMCP Integration', 'mwp-agentic-browsing' ),
			array( $this, 'render_checkbox_field' ),
			self::PAGE_SLUG,
			'mwp_agentic_section_core',
			array(
				'key'   => 'enable_webmcp',
				'label' => __( 'Emit Permissions-Policy: tools=(self) and register client-side WebMCP tools.', 'mwp-agentic-browsing' ),
			)
		);

		\add_settings_field(
			'origin_trial_token',
			__( 'WebMCP Origin Trial Token', 'mwp-agentic-browsing' ),
			array( $this, 'render_text_field' ),
			self::PAGE_SLUG,
			'mwp_agentic_section_core',
			array(
				'key'         => 'origin_trial_token',
				'description' => __( 'Optional Chrome Origin Trial token for testing WebMCP in Chrome 149+ before public release.', 'mwp-agentic-browsing' ),
			)
		);

		\add_settings_field(
			'enable_declarative_forms',
			__( 'Declarative Form Annotations', 'mwp-agentic-browsing' ),
			array( $this, 'render_checkbox_field' ),
			self::PAGE_SLUG,
			'mwp_agentic_section_core',
			array(
				'key'   => 'enable_declarative_forms',
				'label' => __( 'Automatically annotate search and core forms with toolname and tooldescription attributes.', 'mwp-agentic-browsing' ),
			)
		);

		\add_settings_field(
			'enable_llms_txt',
			__( 'Enable /llms.txt Discovery', 'mwp-agentic-browsing' ),
			array( $this, 'render_checkbox_field' ),
			self::PAGE_SLUG,
			'mwp_agentic_section_core',
			array(
				'key'   => 'enable_llms_txt',
				'label' => __( 'Serve structured machine-readable summaries at /llms.txt and /llms-full.txt.', 'mwp-agentic-browsing' ),
			)
		);

		\add_settings_field(
			'enable_a11y_tree',
			__( 'Agent Accessibility Tree Integrity', 'mwp-agentic-browsing' ),
			array( $this, 'render_checkbox_field' ),
			self::PAGE_SLUG,
			'mwp_agentic_section_core',
			array(
				'key'   => 'enable_a11y_tree',
				'label' => __( 'Enforce non-empty programmatic names, image alt fallback, and valid role landmarks.', 'mwp-agentic-browsing' ),
			)
		);

		\add_settings_field(
			'enable_cls_stability',
			__( 'Visual Stability & CLS Guards', 'mwp-agentic-browsing' ),
			array( $this, 'render_checkbox_field' ),
			self::PAGE_SLUG,
			'mwp_agentic_section_core',
			array(
				'key'   => 'enable_cls_stability',
				'label' => __( 'Enforce explicit image dimensions and aspect ratios to prevent layout shifts during agent actuation.', 'mwp-agentic-browsing' ),
			)
		);
	}

	/**
	 * Sanitize submitted settings array.
	 *
	 * @param mixed $input Raw input.
	 * @return array<string, mixed> Sanitized options.
	 */
	public function sanitize_options( mixed $input ): array {
		if ( ! is_array( $input ) ) {
			return array();
		}

		return array(
			'enable_webmcp'            => ! empty( $input['enable_webmcp'] ),
			'enable_declarative_forms' => ! empty( $input['enable_declarative_forms'] ),
			'enable_llms_txt'          => ! empty( $input['enable_llms_txt'] ),
			'enable_a11y_tree'         => ! empty( $input['enable_a11y_tree'] ),
			'enable_cls_stability'     => ! empty( $input['enable_cls_stability'] ),
			'origin_trial_token'       => sanitize_text_field( (string) ( $input['origin_trial_token'] ?? '' ) ),
		);
	}

	/**
	 * Render checkbox field markup.
	 *
	 * @param array<string, string> $args Field arguments.
	 * @return void
	 */
	public function render_checkbox_field( array $args ): void {
		$options = WebMcpService::get_instance()->get_options();
		$key     = $args['key'] ?? '';
		$checked = ! empty( $options[ $key ] );

		printf(
			'<label><input type="checkbox" name="%s[%s]" value="1" %s> %s</label>',
			\esc_attr( WebMcpService::OPTION_KEY ),
			\esc_attr( $key ),
			\checked( $checked, true, false ),
			\esc_html( $args['label'] ?? '' )
		);
	}

	/**
	 * Render text input field markup.
	 *
	 * @param array<string, string> $args Field arguments.
	 * @return void
	 */
	public function render_text_field( array $args ): void {
		$options = WebMcpService::get_instance()->get_options();
		$key     = $args['key'] ?? '';
		$value   = (string) ( $options[ $key ] ?? '' );

		printf(
			'<input type="text" class="regular-text" name="%s[%s]" value="%s">' . "\n",
			\esc_attr( WebMcpService::OPTION_KEY ),
			\esc_attr( $key ),
			\esc_attr( $value )
		);

		if ( ! empty( $args['description'] ) ) {
			printf( '<p class="description">%s</p>', \esc_html( $args['description'] ) );
		}
	}

	/**
	 * Render the canonical Modern WordPress vector brand icon.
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
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*>.*?<\/path>/is', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*\/?>/is', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/fill="#[Ff]{6}"/i', 'fill="#15868F"', (string) $clean_svg );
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

		?>
		<svg width="28" height="28" viewBox="0 0 512 512" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="mwp-masthead-icon">
			<g id="favicon" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
				<path d="M153.751868,418.199838 C126.221052,418.199838 102.68021,408.490903 83.1293403,389.073033 C63.5784711,369.655163 53.869536,346.11432 54.0011872,318.450505 C54.0011872,294.111668 61.5834844,272.89831 76.745383,254.810431 C91.9072816,236.722552 110.926154,225.351128 133.802001,220.696159 L133.802001,261.992383 C122.09808,265.982356 112.522144,273.164308 105.074194,283.538239 C97.6262433,293.912169 93.9022682,305.549592 93.9022682,318.450505 C93.9022682,335.075394 99.7542291,349.239799 111.458151,360.943721 C123.162073,372.647643 137.259978,378.433104 153.751868,378.300105 C170.243758,378.167106 184.408163,372.315145 196.245084,360.744222 C208.082004,349.1733 213.867466,335.075394 213.601468,318.450505 L213.601468,298.500639 L330.906683,298.500639 C333.566665,295.574658 336.825143,293.180674 340.682118,291.318687 C344.539092,289.456699 348.728564,288.525706 353.250533,288.525706 C361.629477,288.525706 368.67843,291.451686 374.397392,297.303647 C380.116354,303.155608 383.042334,310.204561 383.175333,318.450505 C383.308332,326.69645 380.382352,333.745403 374.397392,339.597364 C368.412432,345.449325 361.363479,348.375305 353.250533,348.375305 C348.595565,348.375305 344.339593,347.444311 340.482619,345.582324 C336.625645,343.720336 333.433666,341.326352 330.906683,338.400372 L251.506214,338.400372 C246.851245,361.409218 235.479821,380.428091 217.391942,395.45699 C199.304063,410.618889 178.090705,418.199838 153.751868,418.199838 Z M353.250533,418.201186 C334.630658,418.201186 317.739771,413.611369 302.577872,404.43443 C287.415974,395.257492 275.579053,383.221072 267.06711,368.325172 L320.532752,368.325172 C325.187721,371.650149 330.308187,374.177133 335.89415,375.906121 C341.480112,377.635109 347.265573,378.433104 353.250533,378.300105 C369.875422,378.300105 384.039827,372.448144 395.743749,360.744222 C407.447671,349.040301 413.233132,334.942395 413.100133,318.450505 C412.967134,301.958616 407.115173,287.79421 395.544251,275.95729 C383.973328,264.120369 369.875422,258.334907 353.250533,258.600906 C346.600578,258.600906 340.416119,259.531899 334.697158,261.393887 C328.978196,263.255875 323.658231,265.982356 318.737264,269.573332 L258.08967,168.427509 C251.040717,167.097518 245.188756,163.77254 240.533787,158.452576 C235.878819,153.132611 233.551334,146.615655 233.551334,138.901706 C233.551334,130.522762 236.477315,123.47381 242.329275,117.754848 C248.181236,112.035886 255.230189,109.109906 263.476134,108.976907 C271.722079,108.843907 278.771032,111.769888 284.622993,117.754848 C290.474953,123.739808 293.400934,130.788761 293.400934,138.901706 L293.400934,143.091178 C293.400934,144.155171 293.068436,145.618161 292.40344,147.480149 L335.694651,220.297162 C338.354633,219.632166 341.214114,219.233169 344.273094,219.10017 C347.332073,218.967171 350.324553,218.834172 353.250533,218.701173 C380.781349,218.701173 404.322192,228.410108 423.873061,247.827978 C443.290931,267.378847 452.999866,290.91969 452.999866,318.450505 C452.999866,345.981321 443.290931,369.522164 423.873061,389.073033 C404.455191,408.623902 380.914348,418.332837 353.250533,418.201186 Z M153.751868,348.375305 C145.372924,348.375305 138.323971,345.449325 132.605009,339.597364 C126.886048,333.745403 123.960067,326.69645 123.827068,318.450505 C123.827068,311.135554 126.154553,304.818097 130.809521,299.498132 C135.46449,294.178168 141.116952,290.720191 147.766908,289.124202 L194.649094,211.319722 C185.073158,202.275782 177.492209,191.502855 171.906246,179.000938 C166.320284,166.499022 163.593802,153.132611 163.726801,138.901706 C163.726801,111.370891 173.435736,87.830048 192.853606,68.2791788 C212.271476,48.7283095 235.812319,39.0193745 263.476134,39.1510256 C291.139949,39.2853727 314.680791,48.9943078 334.098662,68.2791788 C353.516532,87.830048 363.225467,111.370891 363.225467,138.901706 L323.325734,138.901706 C323.325734,122.276818 317.473773,108.112412 305.769851,96.4084906 C294.065929,84.7045689 279.968024,78.9191076 263.476134,79.0521067 C246.984244,79.1851058 232.886339,85.0370667 221.182417,96.6079893 C209.478495,108.178912 203.626534,122.276818 203.626534,138.901706 C203.626534,153.132611 207.949005,165.701027 216.593948,176.606954 C225.23889,187.512881 236.211316,194.362335 249.511227,197.155317 L182.280177,309.473065 C182.945173,311.202054 183.34417,312.731544 183.477169,314.061535 C183.610168,315.391526 183.676668,316.854516 183.676668,318.450505 C183.676668,326.829449 180.750687,333.878402 174.898726,339.597364 C169.046766,345.316326 161.997813,348.242306 153.751868,348.375305 Z" id="three_hooks" fill="#15868F" fill-rule="nonzero"></path>
			</g>
		</svg>
		<?php
	}

	/**
	 * Retrieve curated Markdown documents in assets/md/.
	 *
	 * @return array<int, array{slug: string, title: string, path: string, size: int, url: string}>
	 */
	public function get_curated_documents(): array {
		$md_dir = dirname( __DIR__, 2 ) . '/assets/md';
		if ( ! is_dir( $md_dir ) ) {
			return array();
		}

		$files = glob( $md_dir . '/*.md' );
		if ( false === $files || empty( $files ) ) {
			return array();
		}

		$docs = array();
		foreach ( $files as $filepath ) {
			$basename = basename( $filepath, '.md' );
			$size     = (int) filesize( $filepath );
			$title    = ucwords( str_replace( array( '-', '_' ), ' ', $basename ) );
			$rest_url = function_exists( 'rest_url' )
				? \rest_url( 'mwp-agentic/v1/md/' . $basename )
				: '/wp-json/mwp-agentic/v1/md/' . $basename;

			$docs[] = array(
				'slug'  => $basename,
				'title' => $title,
				'path'  => $filepath,
				'size'  => $size,
				'url'   => $rest_url,
			);
		}

		return $docs;
	}

	/**
	 * Render main admin settings page.
	 *
	 * @return void
	 */
	public function render_settings_page(): void {
		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'manage_options' ) ) {
			return;
		}

		$options       = WebMcpService::get_instance()->get_options();
		$registered    = ToolRegistryService::get_instance()->get_registered_tools();
		$docs          = $this->get_curated_documents();
		$version       = Plugin::get_version();
		$llms_txt_url  = function_exists( 'home_url' ) ? \home_url( '/llms.txt' ) : '/llms.txt';
		$llms_full_url = function_exists( 'home_url' ) ? \home_url( '/llms-full.txt' ) : '/llms-full.txt';
		$tools_api_url = function_exists( 'rest_url' ) ? \rest_url( 'mwp-agentic/v1/tools' ) : '/wp-json/mwp-agentic/v1/tools';
		?>
		<div class="wrap mwp-agentic-wrap" id="main-content" role="main">

			<!-- Hero Header Banner -->
			<header class="mwp-masthead">
				<div class="mwp-masthead-top">
					<div class="mwp-masthead-brand">
						<div class="mwp-brand-badge" aria-hidden="true">
							<?php $this->render_brand_icon(); ?>
						</div>
						<div class="mwp-masthead-title-block">
							<h1 class="mwp-masthead-title"><?php \esc_html_e( 'Agentic Browsing', 'mwp-agentic-browsing' ); ?></h1>
						</div>
					</div>
					<div class="mwp-masthead-actions">
						<span class="mwp-chip mwp-chip-version"><?php echo \esc_html( 'v' . $version ); ?></span>
					</div>
				</div>
			</header>
			<hr class="wp-header-end">

			<!-- Notifications -->
			<?php
			if ( function_exists( 'settings_errors' ) ) {
				\settings_errors();
			}
			?>

			<!-- Main Two-Column Layout -->
			<div class="mwp-agentic-grid">

				<!-- Left Primary Column: Settings Form -->
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<h2 class="mwp-card-title"><?php \esc_html_e( 'Protocol & Engine Configuration', 'mwp-agentic-browsing' ); ?></h2>
						<p class="mwp-card-desc"><?php \esc_html_e( 'Configure WebMCP tool registration, Permissions-Policy headers, and Lighthouse agent verification guards.', 'mwp-agentic-browsing' ); ?></p>

						<!-- Status Indicator Row -->
						<div class="mwp-status-pills">
							<div class="mwp-pill-group">
								<span class="mwp-pill <?php echo ! empty( $options['enable_webmcp'] ) ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
									<span class="dashicons <?php echo ! empty( $options['enable_webmcp'] ) ? 'dashicons-yes' : 'dashicons-no'; ?>"></span>
									<?php \esc_html_e( 'WebMCP Protocol', 'mwp-agentic-browsing' ); ?>
								</span>
								<span class="mwp-pill <?php echo ! empty( $options['enable_declarative_forms'] ) ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
									<span class="dashicons <?php echo ! empty( $options['enable_declarative_forms'] ) ? 'dashicons-yes' : 'dashicons-no'; ?>"></span>
									<?php \esc_html_e( 'Declarative Forms', 'mwp-agentic-browsing' ); ?>
								</span>
								<span class="mwp-pill <?php echo ! empty( $options['enable_llms_txt'] ) ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
									<span class="dashicons <?php echo ! empty( $options['enable_llms_txt'] ) ? 'dashicons-yes' : 'dashicons-no'; ?>"></span>
									<?php \esc_html_e( '/llms.txt Discovery', 'mwp-agentic-browsing' ); ?>
								</span>
								<span class="mwp-pill <?php echo ! empty( $options['enable_a11y_tree'] ) ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
									<span class="dashicons <?php echo ! empty( $options['enable_a11y_tree'] ) ? 'dashicons-yes' : 'dashicons-no'; ?>"></span>
									<?php \esc_html_e( 'A11y Tree Integrity', 'mwp-agentic-browsing' ); ?>
								</span>
								<span class="mwp-pill <?php echo ! empty( $options['enable_cls_stability'] ) ? 'mwp-pill-active' : 'mwp-pill-inactive'; ?>">
									<span class="dashicons <?php echo ! empty( $options['enable_cls_stability'] ) ? 'dashicons-yes' : 'dashicons-no'; ?>"></span>
									<?php \esc_html_e( 'CLS Visual Stability', 'mwp-agentic-browsing' ); ?>
								</span>
							</div>
						</div>

						<form action="options.php" method="post" id="mwp-agentic-settings-form">
							<?php
							if ( function_exists( 'settings_fields' ) ) {
								\settings_fields( self::SETTINGS_GROUP );
							}
							if ( function_exists( 'do_settings_sections' ) ) {
								\do_settings_sections( self::PAGE_SLUG );
							}
							?>
							<div class="mwp-form-actions">
								<button type="submit" class="mwp-btn-primary">
									<?php \esc_html_e( 'Save Agentic Settings', 'mwp-agentic-browsing' ); ?>
								</button>
							</div>
						</form>
					</div>
				</div>

				<!-- Right Secondary Column: Live Telemetry & Verification -->
				<div class="mwp-col-secondary">

					<!-- Live Endpoints Card -->
					<div class="mwp-card mwp-card-telemetry">
						<h2 class="mwp-card-title"><?php \esc_html_e( 'Runtime Telemetry', 'mwp-agentic-browsing' ); ?></h2>
						<p class="mwp-card-desc"><?php \esc_html_e( 'Direct discovery and execution endpoints registered across the platform.', 'mwp-agentic-browsing' ); ?></p>

						<div class="mwp-endpoint-item">
							<div class="mwp-endpoint-label">
								<span><?php \esc_html_e( 'LLMs Summary (/llms.txt)', 'mwp-agentic-browsing' ); ?></span>
								<a href="<?php echo \esc_url( $llms_txt_url ); ?>" target="_blank" rel="noopener noreferrer" class="mwp-link-inspect">
									<?php \esc_html_e( 'Inspect Text', 'mwp-agentic-browsing' ); ?> &rarr;
								</a>
							</div>
							<code class="mwp-code-snippet"><?php echo \esc_html( $llms_txt_url ); ?></code>
						</div>

						<div class="mwp-endpoint-item">
							<div class="mwp-endpoint-label">
								<span><?php \esc_html_e( 'LLMs Full Corpus (/llms-full.txt)', 'mwp-agentic-browsing' ); ?></span>
								<a href="<?php echo \esc_url( $llms_full_url ); ?>" target="_blank" rel="noopener noreferrer" class="mwp-link-inspect">
									<?php \esc_html_e( 'Inspect Full', 'mwp-agentic-browsing' ); ?> &rarr;
								</a>
							</div>
							<code class="mwp-code-snippet"><?php echo \esc_html( $llms_full_url ); ?></code>
						</div>

						<div class="mwp-endpoint-item">
							<div class="mwp-endpoint-label">
								<span><?php \esc_html_e( 'WebMCP Tool Schemas', 'mwp-agentic-browsing' ); ?></span>
								<a href="<?php echo \esc_url( $tools_api_url ); ?>" target="_blank" rel="noopener noreferrer" class="mwp-link-inspect">
									<?php \esc_html_e( 'Inspect JSON', 'mwp-agentic-browsing' ); ?> &rarr;
								</a>
							</div>
							<code class="mwp-code-snippet"><?php echo \esc_html( $tools_api_url ); ?></code>
						</div>
					</div>

					<!-- Curated Markdown Knowledge Base Card -->
					<div class="mwp-card mwp-card-docs">
						<h2 class="mwp-card-title"><?php \esc_html_e( 'Curated Markdown Knowledge Base', 'mwp-agentic-browsing' ); ?></h2>
						<p class="mwp-card-desc"><?php \esc_html_e( 'Structured engineering documents auto-discovered from assets/md/.', 'mwp-agentic-browsing' ); ?></p>

						<?php if ( empty( $docs ) ) : ?>
							<p class="description"><?php \esc_html_e( 'No markdown documents found in assets/md/.', 'mwp-agentic-browsing' ); ?></p>
						<?php else : ?>
							<ul class="mwp-docs-list">
								<?php foreach ( $docs as $doc ) : ?>
									<li class="mwp-doc-item">
										<div class="mwp-doc-meta">
											<strong><?php echo \esc_html( $doc['title'] ); ?></strong>
											<span class="mwp-doc-size"><?php echo \esc_html( (string) round( $doc['size'] / 1024, 1 ) . ' KB' ); ?></span>
										</div>
										<div class="mwp-doc-links">
											<code><?php echo \esc_html( $doc['slug'] . '.md' ); ?></code>
											<a href="<?php echo \esc_url( $doc['url'] ); ?>" target="_blank" rel="noopener noreferrer" class="mwp-link-inspect">
												<?php \esc_html_e( 'REST Endpoint', 'mwp-agentic-browsing' ); ?> &rarr;
											</a>
										</div>
									</li>
								<?php endforeach; ?>
							</ul>
						<?php endif; ?>
					</div>

					<!-- Registered WebMCP Tools Card -->
					<div class="mwp-card mwp-card-tools">
						<h2 class="mwp-card-title">
							<?php \esc_html_e( 'Registered WebMCP Tools', 'mwp-agentic-browsing' ); ?>
							<span class="mwp-chip"><?php echo (int) count( $registered ); ?></span>
						</h2>
						<p class="mwp-card-desc"><?php \esc_html_e( 'Client-side tools published via document.modelContext.', 'mwp-agentic-browsing' ); ?></p>

						<ul class="mwp-tools-list">
							<?php foreach ( $registered as $tool ) : ?>
								<li class="mwp-tool-item">
									<code><?php echo \esc_html( (string) $tool['name'] ); ?></code>
									<p><?php echo \esc_html( (string) $tool['description'] ); ?></p>
								</li>
							<?php endforeach; ?>
						</ul>
					</div>

					<!-- Local Testing Card -->
					<div class="mwp-card mwp-card-testing">
						<h2 class="mwp-card-title"><?php \esc_html_e( 'Chrome Canary & Origin Trial', 'mwp-agentic-browsing' ); ?></h2>
						<p class="mwp-card-desc"><?php \esc_html_e( 'Verify WebMCP in Google Chrome before public stable release:', 'mwp-agentic-browsing' ); ?></p>
						<ol class="mwp-test-steps">
							<li><?php echo \wp_kses_post( __( 'Open <code>chrome://flags/#enable-webmcp-testing</code> in Chrome 149+.', 'mwp-agentic-browsing' ) ); ?></li>
							<li><?php \esc_html_e( 'Set flag to Enabled and relaunch Chrome.', 'mwp-agentic-browsing' ); ?></li>
							<li><?php echo \wp_kses_post( __( 'Open <strong>DevTools &gt; Application &gt; WebMCP</strong> to verify registered tools.', 'mwp-agentic-browsing' ) ); ?></li>
						</ol>
					</div>

				</div>
			</div>
		</div>
		<?php
	}
}

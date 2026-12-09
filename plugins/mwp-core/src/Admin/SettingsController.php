<?php
/**
 * Modern WordPress Admin Settings Controller.
 *
 * Implements WordPress Settings API registration, administrative presentation,
 * live telemetry diagnostics, and accessible WCAG 2.2 AA compliant forms.
 *
 * @package ModernWordPress\Core\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Admin;

use ModernWordPress\Core\Plugin;
use ModernWordPress\Core\Services\ApiKeyService;
use ModernWordPress\Core\Services\MailService;
use ModernWordPress\Core\Services\PingService;
use ModernWordPress\Core\Services\SettingsService;

/**
 * Class SettingsController
 */
final class SettingsController {

	/**
	 * Settings page slug.
	 */
	public const PAGE_SLUG = 'modern-wordpress-settings';

	/**
	 * Submenu page slug for experimental settings.
	 */
	public const EXPERIMENTAL_PAGE_SLUG = 'modern-wordpress-experimental';

	/**
	 * Submenu page slug for the WordPress category.
	 */
	public const CATEGORY_WORDPRESS_SLUG = 'modern-wordpress';

	/**
	 * Submenu page slug for Ping settings.
	 */
	public const PING_PAGE_SLUG = 'mwp-ping-settings';

	/**
	 * Settings group identifier for Ping Options API registration.
	 */
	public const PING_OPTION_GROUP = 'mwp_ping_options';

	/**
	 * Submenu page slug for the Flash category.
	 */
	public const CATEGORY_FLASH_SLUG = 'modern-flash';

	/**
	 * Submenu page slug for the Publishing category.
	 */
	public const CATEGORY_PUBLISHING_SLUG = 'modern-publishing';

	/**
	 * Main plugin basename for action links filter.
	 */
	public const PLUGIN_BASENAME = 'mwp-core/mwp-core.php';

	/**
	 * Settings group identifier for options.php registration.
	 */
	public const SETTINGS_GROUP = 'modern_wordpress_settings_group';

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
	 * Register admin hooks and request handlers.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'admin_menu', array( $this, 'register_admin_menu' ), 9 );
		\add_action( 'admin_menu', array( $this, 'position_experimental_submenu' ), PHP_INT_MAX );
		\add_action( 'admin_head', array( $this, 'render_admin_menu_styles' ) );
		\add_action( 'admin_init', array( $this, 'enforce_api_key_gate' ) );
		\add_action( 'admin_init', array( $this, 'register_settings' ) );
		\add_action( 'admin_notices', array( $this, 'render_licence_admin_notice' ) );
		\add_action( 'admin_post_mwp_send_test_email', array( $this, 'handle_send_test_email' ) );
		\add_action(
			'update_option_' . SettingsService::OPTION_NAME,
			array( $this, 'on_settings_updated' ),
			10,
			2
		);
		\add_filter(
			'plugin_action_links_' . self::PLUGIN_BASENAME,
			array( $this, 'filter_plugin_action_links' )
		);
	}

	/**
	 * Handle settings update event to invalidate cached licence validation.
	 *
	 * @param mixed $old_value Previous settings option array.
	 * @param mixed $new_value Newly saved settings option array.
	 * @return void
	 */
	public function on_settings_updated( mixed $old_value, mixed $new_value ): void {
		$api_service = ApiKeyService::get_instance();

		if ( is_array( $old_value ) && ! empty( $old_value['api_key'] ) ) {
			$api_service->clear_cache( (string) $old_value['api_key'] );
		}

		if ( is_array( $new_value ) && ! empty( $new_value['api_key'] ) ) {
			$api_service->clear_cache( (string) $new_value['api_key'] );
			$api_service->validate_key( (string) $new_value['api_key'], true );
		}
	}

	/**
	 * Inject settings shortcut into the plugins list table actions.
	 *
	 * @param array<string|int, string> $actions Existing action links.
	 * @return array<string|int, string> Filtered action links.
	 */
	public function filter_plugin_action_links( array $actions ): array {
		$url           = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PAGE_SLUG )
			: 'admin.php?page=' . self::PAGE_SLUG;
		$settings_link = \sprintf(
			'<a href="%s">%s</a>',
			\esc_url( $url ),
			\esc_html__( 'Settings', 'mwp-core' )
		);

		\array_unshift( $actions, $settings_link );
		return $actions;
	}

	/**
	 * Retrieve base64-encoded SVG data URI for the top-level admin menu icon.
	 *
	 * Uses the transparent menu-icon.svg asset (or favicon with background removed)
	 * so it blends seamlessly with WordPress admin sidebar navigation themes.
	 *
	 * @return string Base64-encoded SVG data URI.
	 */
	public function get_menu_icon(): string {
		$menu_icon_path = dirname( __DIR__, 2 ) . '/assets/menu-icon.svg';
		if ( file_exists( $menu_icon_path ) ) {
			$raw_svg = file_get_contents( $menu_icon_path );
			if ( false !== $raw_svg && '' !== trim( $raw_svg ) ) {
				return 'data:image/svg+xml;base64,' . base64_encode( trim( $raw_svg ) );
			}
		}

		$favicon_path = dirname( __DIR__, 2 ) . '/assets/favicon.svg';
		if ( file_exists( $favicon_path ) ) {
			$raw_svg = file_get_contents( $favicon_path );
			if ( false !== $raw_svg && '' !== trim( $raw_svg ) ) {
				// Strip solid squircle background element so icon renders with no background in admin nav.
				$transparent_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*>.*?<\/path>/is', '', $raw_svg );
				$transparent_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*\/?>/is', '', (string) $transparent_svg );
				return 'data:image/svg+xml;base64,' . base64_encode( trim( (string) $transparent_svg ) );
			}
		}

		$fallback_svg = '<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path id="three_hooks" d="M153.75,418.2 C126.22,418.2 102.68,408.49 83.13,389.07 C63.58,369.66 53.87,346.11 54,318.45 C54,294.11 61.58,272.9 76.75,254.81 C91.91,236.72 110.93,225.35 133.8,220.7 L133.8,261.99 C122.1,265.98 112.52,273.16 105.07,283.54 C97.63,293.91 93.9,305.55 93.9,318.45 C93.9,335.08 99.75,349.24 111.46,360.94 C123.16,372.65 137.26,378.43 153.75,378.3 C170.24,378.17 184.41,372.32 196.25,360.74 C208.08,349.17 213.87,335.08 213.6,318.45 L213.6,298.5 L330.91,298.5 C333.57,295.57 336.83,293.18 340.68,291.32 C344.54,289.46 348.73,288.53 353.25,288.53 C361.63,288.53 368.68,291.45 374.4,297.3 C380.12,303.16 383.04,310.2 383.18,318.45 C383.31,326.7 380.38,333.75 374.4,339.6 C368.41,345.45 361.36,348.38 353.25,348.38 C348.6,348.38 344.34,347.44 340.48,345.58 C336.63,343.72 333.43,341.33 330.91,338.4 L251.51,338.4 C246.85,361.41 235.48,380.43 217.39,395.46 C199.3,410.62 178.09,418.2 153.75,418.2 Z M353.25,418.2 C334.63,418.2 317.74,413.61 302.58,404.43 C287.42,395.26 275.58,383.22 267.07,368.33 L320.53,368.33 C325.19,371.65 330.31,374.18 335.89,375.91 C341.48,377.64 347.27,378.43 353.25,378.3 C369.88,378.3 384.04,372.45 395.74,360.74 C407.45,349.04 413.23,334.94 413.1,318.45 C412.97,301.96 407.12,287.79 395.54,275.96 C383.97,264.12 369.88,258.33 353.25,258.6 C346.6,258.6 340.42,259.53 334.7,261.39 C328.98,263.26 323.66,265.98 318.74,269.57 L258.09,168.43 C251.04,167.1 245.19,163.77 240.53,158.45 C235.88,153.13 233.55,146.62 233.55,138.9 C233.55,130.52 236.48,123.47 242.33,117.75 C248.18,112.04 255.23,109.11 263.48,108.98 C271.72,108.84 278.77,111.77 284.62,117.75 C290.47,123.74 293.4,130.79 293.4,138.9 L293.4,143.09 C293.4,144.16 293.07,145.62 292.4,147.48 L335.69,220.3 C338.35,219.63 341.21,219.23 344.27,219.1 C347.33,218.97 350.32,218.83 353.25,218.7 C380.78,218.7 404.32,228.41 423.87,247.83 C443.29,267.38 453,290.92 453,318.45 C453,345.98 443.29,369.52 423.87,389.07 C404.46,408.62 380.91,418.33 353.25,418.2 Z M153.75,348.38 C145.37,348.38 138.32,345.45 132.61,339.6 C126.89,333.75 123.96,326.7 123.83,318.45 C123.83,311.14 126.15,304.82 130.81,299.5 C135.46,294.18 141.12,290.72 147.77,289.12 L194.65,211.32 C185.07,202.28 177.49,191.5 171.91,179 C166.32,166.5 163.59,153.13 163.73,138.9 C163.73,111.37 173.44,87.83 192.85,68.28 C212.27,48.73 235.81,39.02 263.48,39.15 C291.14,39.29 314.68,48.99 334.1,68.28 C353.52,87.83 363.23,111.37 363.23,138.9 L323.33,138.9 C323.33,122.28 317.47,108.11 305.77,96.41 C294.07,84.7 279.97,78.92 263.48,79.05 C246.98,79.19 232.89,85.04 221.18,96.61 C209.48,108.18 203.63,122.28 203.63,138.9 C203.63,153.13 207.95,165.7 216.59,176.61 C225.24,187.51 236.21,194.36 249.51,197.16 L182.28,309.47 C182.95,311.2 183.34,312.73 183.48,314.06 C183.61,315.39 183.68,316.85 183.68,318.45 C183.68,326.83 180.75,333.88 174.9,339.6 C169.05,345.32 162,348.24 153.75,348.38 Z" fill="#FFFFFF"/></svg>';
		return 'data:image/svg+xml;base64,' . base64_encode( $fallback_svg );
	}

	/**
	 * Register the top-level dashboard menu and submenus.
	 *
	 * @return void
	 */
	/**
	 * Determine whether a verified, active API key is configured.
	 *
	 * @return bool
	 */
	public function is_api_key_active(): bool {
		return ApiKeyService::get_instance()->is_active();
	}

	/**
	 * Return the list of admin page slugs gated behind a verified API key.
	 *
	 * @return array<int, string>
	 */
	public function get_gated_page_slugs(): array {
		$slugs = array(
			self::CATEGORY_WORDPRESS_SLUG,
			self::CATEGORY_FLASH_SLUG,
			self::CATEGORY_PUBLISHING_SLUG,
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp-agentic-browsing-settings',
			'mwp-pwa-settings',
			'mwp-share-settings',
			'mwp-lingua-settings',
		);

		if ( function_exists( 'apply_filters' ) ) {
			$slugs = (array) \apply_filters( 'mwp_gated_admin_pages', $slugs );
		}

		return array_values( array_unique( array_map( 'strval', $slugs ) ) );
	}

	/**
	 * Resolve which Modern menu category a submenu slug belongs to.
	 *
	 * @param string $slug Submenu page slug.
	 * @return string One of 'wordpress', 'flash', or 'publishing'.
	 */
	public function get_submenu_category( string $slug ): string {
		$map = array(
			'mwp-agentic-browsing-settings' => 'wordpress',
			'mwp-pwa-settings'              => 'wordpress',
			'mwp-share-settings'            => 'wordpress',
			'mwp-lingua-settings'           => 'wordpress',
			self::PING_PAGE_SLUG            => 'wordpress',
			'mwp-multiplayer-settings'      => 'flash',
			'mpw-multiplayer-settings'      => 'flash',
			self::EXPERIMENTAL_PAGE_SLUG    => 'wordpress',
		);

		if ( function_exists( 'apply_filters' ) ) {
			$map = (array) \apply_filters( 'mwp_admin_menu_categories', $map );
		}

		if ( isset( $map[ $slug ] ) && in_array( $map[ $slug ], array( 'wordpress', 'flash', 'publishing' ), true ) ) {
			return (string) $map[ $slug ];
		}

		if ( str_starts_with( $slug, 'modern-flash' ) || str_starts_with( $slug, 'mwp-flash' ) ) {
			return 'flash';
		}

		if ( str_starts_with( $slug, 'modern-publishing' ) || str_starts_with( $slug, 'mwp-publishing' ) ) {
			return 'publishing';
		}

		return 'wordpress';
	}

	/**
	 * Redirect direct visits to gated Modern pages when no verified API key is active.
	 *
	 * @return void
	 */
	public function enforce_api_key_gate(): void {
		if ( ApiKeyService::get_instance()->is_gate_bypassed() || $this->is_api_key_active() ) {
			return;
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only page slug inspection for admin menu gate.
		$page = isset( $_GET['page'] ) ? \sanitize_key( (string) \wp_unslash( $_GET['page'] ) ) : '';
		if ( '' === $page || self::PAGE_SLUG === $page ) {
			return;
		}

		if ( ! in_array( $page, $this->get_gated_page_slugs(), true ) ) {
			return;
		}

		if ( function_exists( 'wp_safe_redirect' ) && function_exists( 'admin_url' ) ) {
			\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&mwp_key_required=1' ) );
			exit;
		}
	}

	/**
	 * Register Modern top-level admin menu and submenus.
	 *
	 * @return void
	 */
	public function register_admin_menu(): void {
		\add_menu_page(
			\__( 'Modern', 'mwp-core' ),
			\__( 'Modern', 'mwp-core' ),
			'manage_options',
			self::PAGE_SLUG,
			array( $this, 'render_settings_page' ),
			$this->get_menu_icon(),
			3
		);

		\add_submenu_page(
			self::PAGE_SLUG,
			\__( 'API Key', 'mwp-core' ),
			\__( 'API Key', 'mwp-core' ),
			'manage_options',
			self::PAGE_SLUG,
			array( $this, 'render_settings_page' ),
			0
		);

		if ( ! $this->is_api_key_active() ) {
			return;
		}

		\add_submenu_page(
			self::PAGE_SLUG,
			\__( 'WordPress', 'mwp-core' ),
			\__( 'WordPress', 'mwp-core' ),
			'manage_options',
			self::CATEGORY_WORDPRESS_SLUG,
			array( $this, 'render_wordpress_category_page' ),
			10
		);

		\add_submenu_page(
			self::PAGE_SLUG,
			\__( 'Ping', 'mwp-core' ),
			\__( 'Ping', 'mwp-core' ),
			'manage_options',
			self::PING_PAGE_SLUG,
			array( $this, 'render_ping_settings_page' ),
			20
		);

		\add_submenu_page(
			self::PAGE_SLUG,
			\__( 'Experimental', 'mwp-core' ),
			\__( 'Experimental', 'mwp-core' ),
			'manage_options',
			self::EXPERIMENTAL_PAGE_SLUG,
			array( $this, 'render_experimental_page' ),
			9999
		);

		\add_submenu_page(
			self::PAGE_SLUG,
			\__( 'Flash', 'mwp-core' ),
			\__( 'Flash', 'mwp-core' ),
			'manage_options',
			self::CATEGORY_FLASH_SLUG,
			array( $this, 'render_flash_category_page' ),
			500
		);

		\add_submenu_page(
			self::PAGE_SLUG,
			\__( 'Publishing', 'mwp-core' ),
			\__( 'Publishing', 'mwp-core' ),
			'manage_options',
			self::CATEGORY_PUBLISHING_SLUG,
			array( $this, 'render_publishing_category_page' ),
			600
		);
	}

	/**
	 * Enforce the API key gate and organise Modern submenus into WordPress, Flash, and Publishing categories,
	 * keeping Experimental at the bottom of the WordPress category.
	 *
	 * @return void
	 */
	public function position_experimental_submenu(): void {
		// phpcs:disable WordPress.WP.GlobalVariablesOverride.Prohibited
		global $submenu;

		$is_active = $this->is_api_key_active();

		if ( isset( $submenu[ self::PAGE_SLUG ] ) && is_array( $submenu[ self::PAGE_SLUG ] ) ) {
			$items_by_slug = array();
			foreach ( $submenu[ self::PAGE_SLUG ] as $item ) {
				if ( isset( $item[2] ) && is_string( $item[2] ) ) {
					$items_by_slug[ $item[2] ] = $item;
				}
			}

			if ( ! $is_active ) {
				$ordered = array();
				if ( isset( $items_by_slug[ self::PAGE_SLUG ] ) ) {
					$ordered[0] = $items_by_slug[ self::PAGE_SLUG ];
				}
				$submenu[ self::PAGE_SLUG ] = $ordered;
			} else {
				$ordered = array();
				$pos     = 0;

				if ( isset( $items_by_slug[ self::PAGE_SLUG ] ) ) {
					$ordered[ $pos ] = $items_by_slug[ self::PAGE_SLUG ];
					$pos            += 10;
					unset( $items_by_slug[ self::PAGE_SLUG ] );
				}

				$categories = array(
					'wordpress'  => self::CATEGORY_WORDPRESS_SLUG,
					'flash'      => self::CATEGORY_FLASH_SLUG,
					'publishing' => self::CATEGORY_PUBLISHING_SLUG,
				);

				$category_headers = array();
				foreach ( $categories as $cat_key => $cat_slug ) {
					if ( isset( $items_by_slug[ $cat_slug ] ) ) {
						$header_item                  = $items_by_slug[ $cat_slug ];
						$header_item[4]               = isset( $header_item[4] ) && '' !== (string) $header_item[4]
							? trim( (string) $header_item[4] . ' mwp-menu-category' )
							: 'mwp-menu-category';
						$category_headers[ $cat_key ] = $header_item;
						unset( $items_by_slug[ $cat_slug ] );
					}
				}

				$experimental_item = null;
				if ( isset( $items_by_slug[ self::EXPERIMENTAL_PAGE_SLUG ] ) ) {
					$experimental_item    = $items_by_slug[ self::EXPERIMENTAL_PAGE_SLUG ];
					$experimental_item[4] = isset( $experimental_item[4] ) && '' !== (string) $experimental_item[4]
						? trim( (string) $experimental_item[4] . ' mwp-menu-child' )
						: 'mwp-menu-child';
					unset( $items_by_slug[ self::EXPERIMENTAL_PAGE_SLUG ] );
				}

				$grouped = array(
					'wordpress'  => array(),
					'flash'      => array(),
					'publishing' => array(),
				);

				$wp_priority_order = array(
					'mwp-agentic-browsing-settings',
					'mwp-pwa-settings',
					'mwp-share-settings',
					'mwp-lingua-settings',
					self::PING_PAGE_SLUG,
				);

				foreach ( $wp_priority_order as $priority_slug ) {
					if ( isset( $items_by_slug[ $priority_slug ] ) ) {
						$child                  = $items_by_slug[ $priority_slug ];
						$child[4]               = isset( $child[4] ) && '' !== (string) $child[4]
							? trim( (string) $child[4] . ' mwp-menu-child' )
							: 'mwp-menu-child';
						$grouped['wordpress'][] = $child;
						unset( $items_by_slug[ $priority_slug ] );
					}
				}

				foreach ( $items_by_slug as $slug => $item ) {
					$cat              = $this->get_submenu_category( $slug );
					$item[4]          = isset( $item[4] ) && '' !== (string) $item[4]
						? trim( (string) $item[4] . ' mwp-menu-child' )
						: 'mwp-menu-child';
					$grouped[ $cat ][] = $item;
				}

				if ( null !== $experimental_item ) {
					$grouped['wordpress'][] = $experimental_item;
				}

				foreach ( array( 'wordpress', 'flash', 'publishing' ) as $cat_key ) {
					if ( isset( $category_headers[ $cat_key ] ) ) {
						$ordered[ $pos ] = $category_headers[ $cat_key ];
						$pos            += 10;
					}
					foreach ( $grouped[ $cat_key ] as $child_item ) {
						$ordered[ $pos ] = $child_item;
						$pos            += 10;
					}
				}

				$submenu[ self::PAGE_SLUG ] = $ordered;
			}
		}
		// phpcs:enable WordPress.WP.GlobalVariablesOverride.Prohibited

		if ( isset( $GLOBALS['wp_submenu_pages'][ self::PAGE_SLUG ] ) && is_array( $GLOBALS['wp_submenu_pages'][ self::PAGE_SLUG ] ) ) {
			$mock_pages = $GLOBALS['wp_submenu_pages'][ self::PAGE_SLUG ];

			if ( ! $is_active ) {
				$GLOBALS['wp_submenu_pages'][ self::PAGE_SLUG ] = isset( $mock_pages[ self::PAGE_SLUG ] )
					? array( self::PAGE_SLUG => $mock_pages[ self::PAGE_SLUG ] )
					: array();
			} else {
				$ordered_mock = array();
				if ( isset( $mock_pages[ self::PAGE_SLUG ] ) ) {
					$ordered_mock[ self::PAGE_SLUG ] = $mock_pages[ self::PAGE_SLUG ];
					unset( $mock_pages[ self::PAGE_SLUG ] );
				}

				$mock_experimental = $mock_pages[ self::EXPERIMENTAL_PAGE_SLUG ] ?? null;
				unset( $mock_pages[ self::EXPERIMENTAL_PAGE_SLUG ] );

				$mock_headers = array(
					'wordpress'  => $mock_pages[ self::CATEGORY_WORDPRESS_SLUG ] ?? null,
					'flash'      => $mock_pages[ self::CATEGORY_FLASH_SLUG ] ?? null,
					'publishing' => $mock_pages[ self::CATEGORY_PUBLISHING_SLUG ] ?? null,
				);
				unset(
					$mock_pages[ self::CATEGORY_WORDPRESS_SLUG ],
					$mock_pages[ self::CATEGORY_FLASH_SLUG ],
					$mock_pages[ self::CATEGORY_PUBLISHING_SLUG ]
				);

				$mock_grouped = array(
					'wordpress'  => array(),
					'flash'      => array(),
					'publishing' => array(),
				);

				foreach ( array( 'mwp-agentic-browsing-settings', 'mwp-pwa-settings', 'mwp-share-settings', 'mwp-lingua-settings', self::PING_PAGE_SLUG ) as $priority_slug ) {
					if ( isset( $mock_pages[ $priority_slug ] ) ) {
						$mock_grouped['wordpress'][ $priority_slug ] = $mock_pages[ $priority_slug ];
						unset( $mock_pages[ $priority_slug ] );
					}
				}

				foreach ( $mock_pages as $slug => $entry ) {
					$cat                              = $this->get_submenu_category( (string) $slug );
					$mock_grouped[ $cat ][ $slug ]    = $entry;
				}

				if ( null !== $mock_experimental ) {
					$mock_grouped['wordpress'][ self::EXPERIMENTAL_PAGE_SLUG ] = $mock_experimental;
				}

				$category_slugs = array(
					'wordpress'  => self::CATEGORY_WORDPRESS_SLUG,
					'flash'      => self::CATEGORY_FLASH_SLUG,
					'publishing' => self::CATEGORY_PUBLISHING_SLUG,
				);

				foreach ( array( 'wordpress', 'flash', 'publishing' ) as $cat_key ) {
					if ( null !== $mock_headers[ $cat_key ] ) {
						$ordered_mock[ $category_slugs[ $cat_key ] ] = $mock_headers[ $cat_key ];
					}
					foreach ( $mock_grouped[ $cat_key ] as $slug => $entry ) {
						$ordered_mock[ $slug ] = $entry;
					}
				}

				$GLOBALS['wp_submenu_pages'][ self::PAGE_SLUG ] = $ordered_mock;
			}
		}
	}

	/**
	 * Output lightweight admin menu CSS to visually group Modern categories and child pages.
	 *
	 * @return void
	 */
	public function render_admin_menu_styles(): void {
		?>
		<style id="mwp-admin-menu-styles">
			#toplevel_page_modern-wordpress-settings .wp-submenu li.mwp-menu-category {
				margin-top: 6px;
				padding-top: 6px;
				border-top: 1px solid rgba(255, 255, 255, 0.12);
			}
			#toplevel_page_modern-wordpress-settings .wp-submenu li.mwp-menu-category > a {
				font-weight: 600;
				letter-spacing: 0.02em;
			}
			#toplevel_page_modern-wordpress-settings .wp-submenu li.mwp-menu-child > a {
				padding-left: 22px;
				font-size: 12.5px;
			}
			#toplevel_page_modern-wordpress-settings .wp-submenu li.mwp-menu-category > a:focus-visible,
			#toplevel_page_modern-wordpress-settings .wp-submenu li.mwp-menu-child > a:focus-visible {
				outline: 2px solid #72aee6;
				outline-offset: -2px;
			}
		</style>
		<?php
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

		\register_setting(
			self::PING_OPTION_GROUP,
			PingService::OPTION_NAME,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( PingService::get_instance(), 'sanitize' ),
				'default'           => PingService::get_instance()->get_defaults(),
			)
		);

		// Section: Home / API Key.
		\add_settings_section(
			'mwp_home_section',
			\__( 'API Key', 'mwp-core' ),
			array( $this, 'render_home_section_header' ),
			self::PAGE_SLUG
		);

		\add_settings_field(
			'api_key',
			\__( 'Customer API Key', 'mwp-core' ),
			array( $this, 'render_api_key_field' ),
			self::PAGE_SLUG,
			'mwp_home_section'
		);

		// Section: General Configuration (Experimental).
		\add_settings_section(
			'mwp_general_section',
			\__( 'General Configuration', 'mwp-core' ),
			array( $this, 'render_general_section_header' ),
			self::EXPERIMENTAL_PAGE_SLUG
		);

		\add_settings_field(
			'show_client_admin_bar',
			\__( 'Client Admin Bar', 'mwp-core' ),
			array( $this, 'render_show_client_admin_bar_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_general_section'
		);

		\add_settings_field(
			'enable_page_taxonomies',
			\__( 'Page Taxonomies', 'mwp-core' ),
			array( $this, 'render_page_taxonomies_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_general_section'
		);

		\add_settings_field(
			'enable_svg_uploads',
			\__( 'SVG Uploads', 'mwp-core' ),
			array( $this, 'render_svg_uploads_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_general_section'
		);

		\add_settings_field(
			'enable_classic_editor',
			\__( 'Classic TinyMCE Editor', 'mwp-core' ),
			array( $this, 'render_classic_editor_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_general_section'
		);

		\add_settings_field(
			'enable_debug_logging',
			\__( 'Debug Telemetry', 'mwp-core' ),
			array( $this, 'render_debug_logging_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_general_section'
		);

		// Section: Branding & Header Logo (Experimental).
		\add_settings_section(
			'mwp_branding_section',
			\__( 'Branding & Header Logo', 'mwp-core' ),
			array( $this, 'render_branding_section_header' ),
			self::EXPERIMENTAL_PAGE_SLUG
		);

		\add_settings_field(
			'header_logo_light_id',
			\__( 'Light Mode Logo', 'mwp-core' ),
			array( $this, 'render_header_logo_light_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_branding_section'
		);

		\add_settings_field(
			'invert_logo_on_light',
			\__( 'Auto-Invert on Light Mode', 'mwp-core' ),
			array( $this, 'render_invert_logo_on_light_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_branding_section'
		);

		// Section: Transactional Email (Experimental).
		\add_settings_section(
			'mwp_mail_section',
			\__( 'Resend & Mailpit', 'mwp-core' ),
			array( $this, 'render_mail_section_header' ),
			self::EXPERIMENTAL_PAGE_SLUG
		);

		\add_settings_field(
			'mail_from_email',
			\__( 'Sender Email Address', 'mwp-core' ),
			array( $this, 'render_mail_from_email_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_mail_section'
		);

		\add_settings_field(
			'mail_from_name',
			\__( 'Sender Name', 'mwp-core' ),
			array( $this, 'render_mail_from_name_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_mail_section'
		);

		\add_settings_field(
			'mail_delivery_mode',
			\__( 'Delivery Mode', 'mwp-core' ),
			array( $this, 'render_mail_delivery_mode_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_mail_section'
		);

		// Section: Experimental Features.
		\add_settings_section(
			'mwp_experimental_section',
			\__( 'Experimental Options', 'mwp-core' ),
			array( $this, 'render_experimental_section_header' ),
			self::EXPERIMENTAL_PAGE_SLUG
		);

		\add_settings_field(
			'show_footer_github_link',
			\__( 'Footer GitHub Link', 'mwp-core' ),
			array( $this, 'render_footer_github_link_field' ),
			self::EXPERIMENTAL_PAGE_SLUG,
			'mwp_general_section'
		);
	}

	/**
	 * Handle admin-post diagnostic test email dispatch.
	 *
	 * @return void
	 */
	public function handle_send_test_email(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-core' ) );
		}

		\check_admin_referer( 'mwp_send_test_email_action', 'mwp_test_email_nonce' );

		$raw_email = isset( $_POST['test_email'] )
			? \sanitize_email( \wp_unslash( $_POST['test_email'] ) )
			: '';
		$email     = function_exists( 'sanitize_email' ) ? \sanitize_email( $raw_email ) : trim( $raw_email );

		if ( empty( $email ) || ! function_exists( 'is_email' ) || ! \is_email( $email ) ) {
			$redirect_url = \add_query_arg(
				array(
					'page'      => self::EXPERIMENTAL_PAGE_SLUG,
					'test_mail' => 'invalid_email',
				),
				\admin_url( 'admin.php' )
			);
			$this->redirect_and_exit( $redirect_url );
			return;
		}

		$sent = MailService::get_instance()->send_test_email( $email );

		$redirect_url = \add_query_arg(
			array(
				'page'      => self::EXPERIMENTAL_PAGE_SLUG,
				'test_mail' => $sent ? 'success' : 'failed',
			),
			\admin_url( 'admin.php' )
		);

		$this->redirect_and_exit( $redirect_url );
	}

	/**
	 * Safe redirect helper with test runner bypass.
	 *
	 * @param string $url Target redirect URL.
	 * @return void
	 */
	private function redirect_and_exit( string $url ): void {
		\wp_safe_redirect( $url );
		if ( ! defined( 'PHPUNIT_COMPOSER_INSTALL' ) && ! defined( 'MWP_TESTING' ) ) {
			exit;
		}
	}

	/**
	 * Render introductory header for home licence and API key section.
	 *
	 * @return void
	 */
	public function render_home_section_header(): void {
		echo '<p class="description mwp-section-desc">' .
			\esc_html__( 'Configure your Modern WordPress API Key to license this installation and enable platform capabilities.', 'mwp-core' ) .
			'</p>';
	}

	/**
	 * Render introductory header for general settings section.
	 *
	 * @return void
	 */
	public function render_general_section_header(): void {
		$env = function_exists( 'wp_get_environment_type' ) ? \wp_get_environment_type() : 'local';
		echo '<p class="description mwp-section-desc">' . \sprintf(
			/* translators: %s: current WordPress environment */
			\esc_html__( 'Configure core features and architectural behaviours. Detected runtime environment: %s.', 'mwp-core' ),
			'<strong>' . \esc_html( $env ) . '</strong>'
		) . '</p>';
	}

	/**
	 * Render introductory header for branding settings section.
	 *
	 * @return void
	 */
	public function render_branding_section_header(): void {
		echo '<p class="description mwp-section-desc">' .
			\esc_html__( 'Configure header logo presentation and light mode adaptivity. The primary logo is inherited from the WordPress Site Icon or Site Logo setting.', 'mwp-core' ) .
			'</p>';
	}

	/**
	 * Render introductory header for transactional mail section.
	 *
	 * @return void
	 */
	public function render_mail_section_header(): void {
		$domain = MailService::get_instance()->get_sending_domain();
		echo '<p class="description mwp-section-desc">' . \sprintf(
			/* translators: %s: active sending domain */
			\esc_html__( 'Manage outbound transactional email dispatch. Authenticated sending domain: %s.', 'mwp-core' ),
			'<strong>' . \esc_html( $domain ) . '</strong>'
		) . '</p>';
	}

	/**
	 * Render introductory header for experimental settings section.
	 *
	 * @return void
	 */
	public function render_experimental_section_header(): void {
		echo '<p class="description mwp-section-desc">' .
			\esc_html__( 'Experimental configurations and features under active development.', 'mwp-core' ) .
			'</p>';
	}

	/**
	 * Render global admin warning notice when the plugin is unlicensed.
	 *
	 * @return void
	 */
	public function render_licence_admin_notice(): void {
		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'manage_options' ) ) {
			return;
		}

		if ( ApiKeyService::get_instance()->is_gate_bypassed() || ApiKeyService::get_instance()->is_active() ) {
			return;
		}

		$settings_url = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PAGE_SLUG )
			: 'admin.php?page=' . self::PAGE_SLUG;
		?>
		<div class="notice notice-warning is-dismissible mwp-notice">
			<p>
				<strong><?php \esc_html_e( 'Modern WordPress Core is Inactive:', 'mwp-core' ); ?></strong>
				<?php \esc_html_e( 'An API Key is required for the plugin to be fully active. Customers do not have to pay for an account (no credit card required).', 'mwp-core' ); ?>
				<a href="https://modern-wordpress.pro/account/" target="_blank" rel="noopener noreferrer"><strong><?php \esc_html_e( 'Sign up at modern-wordpress.pro', 'mwp-core' ); ?></strong></a>
				<?php \esc_html_e( 'to receive your free API key, then', 'mwp-core' ); ?>
				<a href="<?php echo \esc_url( $settings_url ); ?>"><strong><?php \esc_html_e( 'enter it in settings', 'mwp-core' ); ?></strong></a>.
			</p>
		</div>
		<?php
	}

	/**
	 * Render the Customer API Key input field.
	 *
	 * @return void
	 */
	public function render_api_key_field(): void {
		$api_service = ApiKeyService::get_instance();
		$api_key     = $api_service->get_api_key();
		$validation  = $api_service->validate_key( $api_key );
		$is_valid    = ! empty( $validation['valid'] );
		$badge_color = $is_valid ? '#10b981' : '#f59e0b';
		?>
		<div class="mwp-field-control">
			<?php if ( ! $is_valid ) : ?>
				<div class="mwp-key-notice mwp-key-notice-warning" style="background: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 6px; margin-bottom: 18px; width: 100%; box-sizing: border-box;">
					<div style="display: flex; gap: 12px; align-items: flex-start;">
						<span class="dashicons dashicons-warning" style="color: #d97706; font-size: 24px; width: 24px; height: 24px; line-height: 24px; flex-shrink: 0;" aria-hidden="true"></span>
						<div>
							<strong style="color: #92400e; font-size: 14px; display: block; margin-bottom: 6px;">
								<?php \esc_html_e( 'API Key Required', 'mwp-core' ); ?>
							</strong>
							<p style="margin: 0 0 10px 0; color: #78350f; font-size: 13px; line-height: 1.5;">
								<?php \esc_html_e( 'Your installation does not have a valid API key. An active key is required to enable all plugin services, taxonomies, and updates.', 'mwp-core' ); ?>
							</p>
							<div style="margin-top: 10px;">
								<a
									href="https://modern-wordpress.pro/account/"
									target="_blank"
									rel="noopener noreferrer"
									class="button button-secondary"
									style="font-weight: 600; min-height: 36px; display: inline-flex; align-items: center; gap: 6px;"
								>
									<span><?php \esc_html_e( 'Get Your Free API Key at modern-wordpress.pro', 'mwp-core' ); ?></span>
									<span class="dashicons dashicons-external" aria-hidden="true" style="font-size: 14px; width: 14px; height: 14px; line-height: 14px;"></span>
								</a>
							</div>
							<p style="margin: 8px 0 0 0; color: #92400e; font-size: 12px;">
								<?php \esc_html_e( 'Customer accounts are 100% free with zero credit card required. Generate your key on your account page, paste it below, and click Save API Key.', 'mwp-core' ); ?>
							</p>
						</div>
					</div>
				</div>
			<?php else : ?>
				<div class="mwp-key-notice mwp-key-notice-success" style="background: #ecfdf5; border: 1px solid #a7f3d0; border-left: 4px solid #10b981; padding: 14px 16px; border-radius: 6px; margin-bottom: 18px; width: 100%; box-sizing: border-box;">
					<div style="display: flex; gap: 12px; align-items: center;">
						<span class="dashicons dashicons-yes-alt" style="color: #059669; font-size: 22px; width: 22px; height: 22px; line-height: 22px;" aria-hidden="true"></span>
						<div>
							<strong style="color: #065f46; font-size: 13px;">
								<?php \esc_html_e( 'Active Licence Connected', 'mwp-core' ); ?>
							</strong>
							<span style="color: #047857; font-size: 13px; margin-left: 6px;">
								&ndash; <?php echo \esc_html( $validation['tier_label'] ); ?>
							</span>
							<a
								href="https://modern-wordpress.pro/account/"
								target="_blank"
								rel="noopener noreferrer"
								style="margin-left: 10px; font-size: 12px; color: #047857; text-decoration: underline;"
							>
								<?php \esc_html_e( 'Manage Account &rarr;', 'mwp-core' ); ?>
							</a>
						</div>
					</div>
				</div>
			<?php endif; ?>

			<div style="display: flex; gap: 10px; align-items: center; width: 100%; margin-bottom: 8px; flex-wrap: wrap;">
				<div style="position: relative; display: flex; align-items: center; flex: 1; min-width: 280px; max-width: 600px;">
					<input
						type="password"
						id="mwp_api_key"
						name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[api_key]"
						value="<?php echo \esc_attr( $api_key ); ?>"
						class="regular-text code mwp-text-input"
						style="min-height: 40px; font-family: monospace; width: 100%; padding-right: 42px;"
						placeholder="mwp_live_..."
						autocomplete="off"
						autocapitalize="off"
						spellcheck="false"
						aria-describedby="mwp_api_key_desc"
					/>
					<button
						type="button"
						id="mwp_toggle_api_key"
						class="button button-secondary mwp-reveal-btn"
						aria-label="<?php \esc_attr_e( 'Reveal API key', 'mwp-core' ); ?>"
						aria-controls="mwp_api_key"
						aria-pressed="false"
						style="position: absolute; right: 2px; top: 2px; bottom: 2px; min-height: 36px; width: 38px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border: none; background: transparent; cursor: pointer; color: #64748b;"
					>
						<span class="dashicons dashicons-visibility" aria-hidden="true" style="font-size: 18px; width: 18px; height: 18px; line-height: 18px;"></span>
					</button>
				</div>
				<button
					type="button"
					id="mwp_copy_api_key"
					class="button button-secondary mwp-copy-btn"
					aria-label="<?php \esc_attr_e( 'Copy API key to clipboard', 'mwp-core' ); ?>"
					title="<?php \esc_attr_e( 'Copy API key to clipboard', 'mwp-core' ); ?>"
					style="min-height: 40px; display: inline-flex; align-items: center; gap: 6px; font-weight: 500;"
				>
					<span class="dashicons dashicons-admin-page" aria-hidden="true" style="font-size: 18px; width: 18px; height: 18px; line-height: 18px;"></span>
					<span id="mwp_copy_api_key_text"><?php \esc_html_e( 'Copy', 'mwp-core' ); ?></span>
				</button>
				<span
					style="display: inline-block; padding: 6px 12px; border-radius: 9999px; background: <?php echo \esc_attr( $badge_color ); ?>; color: #ffffff; font-weight: 600; font-size: 12px; white-space: nowrap;"
				>
					<?php echo \esc_html( $is_valid ? $validation['tier_label'] : \__( 'Unlicensed / Key Required', 'mwp-core' ) ); ?>
				</span>
			</div>
			<p id="mwp_api_key_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'Enter your Modern WordPress API Key to activate plugin services and taxonomies. Free accounts with zero credit card required.', 'mwp-core' ); ?>
				<br />
				<a href="https://modern-wordpress.pro/account/" target="_blank" rel="noopener noreferrer">
					<strong><?php \esc_html_e( 'Sign up or retrieve your key at modern-wordpress.pro/account', 'mwp-core' ); ?> &rarr;</strong>
				</a>
			</p>
			<p class="description mwp-field-help" style="font-size: 12px; color: #64748b; margin-top: 4px;">
				<?php \esc_html_e( 'API key usage is subject to the Modern WordPress Fair Usage terms and conditions.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render checkbox field for client-side admin bar.
	 *
	 * @return void
	 */
	public function render_show_client_admin_bar_field(): void {
		$enabled = $this->settings->get_bool( 'show_client_admin_bar', false );
		?>
		<div class="mwp-field-control">
			<label for="mwp_show_client_admin_bar" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_show_client_admin_bar"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[show_client_admin_bar]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_show_client_admin_bar_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Show WordPress admin toolbar on the client-side front-end when logged in.', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_show_client_admin_bar_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'When disabled, suppresses the admin toolbar on front-facing pages for authenticated sessions, preventing viewport layout shifts. When enabled, pages dynamically account for the toolbar height (32px desktop / 46px mobile).', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render checkbox field for page taxonomies.
	 *
	 * @return void
	 */
	public function render_page_taxonomies_field(): void {
		$enabled = $this->settings->get_bool( 'enable_page_taxonomies', true );
		?>
		<div class="mwp-field-control">
			<label for="mwp_enable_page_taxonomies" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_enable_page_taxonomies"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enable_page_taxonomies]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_page_taxonomies_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Bind standard categories and tags to hierarchical pages.', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_page_taxonomies_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'When active, WordPress registers standard category and post_tag taxonomies for the page post type, allowing hierarchical content to be categorized alongside editorial posts.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render checkbox field for SVG media uploads.
	 *
	 * @return void
	 */
	public function render_svg_uploads_field(): void {
		$enabled = $this->settings->get_bool( 'enable_svg_uploads', true );
		?>
		<div class="mwp-field-control">
			<label for="mwp_enable_svg_uploads" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_enable_svg_uploads"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enable_svg_uploads]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_svg_uploads_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Enable sanitised SVG uploads in the Media Library.', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_svg_uploads_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'Permits administrators and authors to upload SVG vector graphics. Uploads undergo zero-trust XML sanitisation, neutralising script injections, dangerous attributes, and external entity exploits.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render checkbox field for Classic TinyMCE Editor & Anti-FSE governance.
	 *
	 * @return void
	 */
	public function render_classic_editor_field(): void {
		$enabled = $this->settings->get_bool( 'enable_classic_editor', false );
		?>
		<div class="mwp-field-control">
			<label for="mwp_enable_classic_editor" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_enable_classic_editor"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enable_classic_editor]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_classic_editor_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Enforce traditional TinyMCE editor for all posts and bypass Full Site Editing.', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_classic_editor_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'Disables the block editor on all posts and pages, restoring the classic TinyMCE post editing view and hiding the FSE Site Editor.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render checkbox field for debug logging.
	 *
	 * @return void
	 */
	public function render_debug_logging_field(): void {
		$enabled = $this->settings->get_bool( 'enable_debug_logging', false );
		?>
		<div class="mwp-field-control">
			<label for="mwp_enable_debug_logging" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_enable_debug_logging"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[enable_debug_logging]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_debug_logging_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Enable verbose telemetry and failure logging to debug.log.', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_debug_logging_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'Logs detailed outbound email transmission results and operational failures to wp-content/debug.log for diagnostic tracing.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render checkbox field for baseline footer GitHub repository link visibility.
	 *
	 * @return void
	 */
	public function render_footer_github_link_field(): void {
		$enabled = $this->settings->get_bool( 'show_footer_github_link', false );
		?>
		<div class="mwp-field-control">
			<label for="mwp_show_footer_github_link" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_show_footer_github_link"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[show_footer_github_link]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_footer_github_link_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Display the modern-techstack/mwp GitHub link in the baseline theme footer.', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_footer_github_link_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'Shows the GitHub repository icon link in the mwp_baseline footer. Disabled by default.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render light mode logo upload field.
	 *
	 * @return void
	 */
	public function render_header_logo_light_field(): void {
		$light_logo_id = (int) $this->settings->get( 'header_logo_light_id', 0 );
		$image_url     = '';
		if ( $light_logo_id > 0 && function_exists( 'wp_get_attachment_url' ) ) {
			$image_url = (string) \wp_get_attachment_url( $light_logo_id );
		}

		// Also resolve primary logo for comparison preview.
		$primary_id = (int) \get_option( 'site_icon', 0 );
		if ( $primary_id <= 0 ) {
			$primary_id = (int) \get_option( 'site_logo', 0 );
		}
		$primary_url = ( $primary_id > 0 && function_exists( 'wp_get_attachment_url' ) ) ? (string) \wp_get_attachment_url( $primary_id ) : '';
		?>
		<div class="mwp-field-control mwp-logo-branding-wrap">
			<div style="display: flex; gap: 24px; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap;">
				<!-- Primary Logo Preview (Dark Mode / Default) -->
				<div style="background: #111111; padding: 12px 16px; border-radius: 8px; border: 1px solid #2a2a2a; text-align: center; min-width: 140px;">
					<span style="font-size: 11px; text-transform: uppercase; color: #a3a3a3; font-weight: 600; display: block; margin-bottom: 8px;">
						<?php \esc_html_e( 'Dark Mode / Primary', 'mwp-core' ); ?>
					</span>
					<?php if ( ! empty( $primary_url ) ) : ?>
						<img src="<?php echo \esc_url( $primary_url ); ?>" alt="<?php \esc_attr_e( 'Primary Logo Preview', 'mwp-core' ); ?>" style="max-height: 48px; max-width: 48px; object-fit: contain; display: inline-block;" />
					<?php else : ?>
						<span style="font-size: 12px; color: #737373;"><?php \esc_html_e( 'WordPress Site Icon', 'mwp-core' ); ?></span>
					<?php endif; ?>
				</div>

				<!-- Light Mode Logo Preview -->
				<div style="background: #f8f8f8; padding: 12px 16px; border-radius: 8px; border: 1px solid #e5e5e5; text-align: center; min-width: 140px;">
					<span style="font-size: 11px; text-transform: uppercase; color: #525252; font-weight: 600; display: block; margin-bottom: 8px;">
						<?php \esc_html_e( 'Light Mode Variant', 'mwp-core' ); ?>
					</span>
					<div id="mwp-light-logo-preview" style="min-height: 48px; display: flex; align-items: center; justify-content: center;">
						<?php if ( ! empty( $image_url ) ) : ?>
							<img src="<?php echo \esc_url( $image_url ); ?>" alt="<?php \esc_attr_e( 'Light Mode Logo Preview', 'mwp-core' ); ?>" style="max-height: 48px; max-width: 48px; object-fit: contain;" />
						<?php else : ?>
							<span style="font-size: 12px; color: #8c8f94; font-style: italic;"><?php \esc_html_e( 'None uploaded', 'mwp-core' ); ?></span>
						<?php endif; ?>
					</div>
				</div>
			</div>

			<input
				type="hidden"
				id="mwp_header_logo_light_id"
				name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[header_logo_light_id]"
				value="<?php echo (int) $light_logo_id; ?>"
			/>

			<div style="display: flex; gap: 8px; align-items: center;">
				<button type="button" class="button button-secondary" id="mwp-upload-light-logo-btn" style="min-height: 38px;">
					<span class="dashicons dashicons-upload" style="margin-top: 3px;" aria-hidden="true"></span>
					<?php \esc_html_e( 'Select Light Mode Logo', 'mwp-core' ); ?>
				</button>
				<button type="button" class="button button-link-delete" id="mwp-remove-light-logo-btn" style="min-height: 38px; color: #b32d2e; text-decoration: none;<?php echo empty( $image_url ) ? ' display: none;' : ''; ?>">
					<?php \esc_html_e( 'Remove', 'mwp-core' ); ?>
				</button>
			</div>

			<p class="description mwp-field-help" style="margin-top: 8px;">
				<?php \esc_html_e( 'Optional: Upload an inverted, dark-contrast SVG or PNG for light mode. If omitted, the primary logo will be used (and optionally inverted via CSS).', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render auto-invert logo checkbox field.
	 *
	 * @return void
	 */
	public function render_invert_logo_on_light_field(): void {
		$enabled = $this->settings->get_bool( 'invert_logo_on_light', true );
		?>
		<div class="mwp-field-control">
			<label for="mwp_invert_logo_on_light" class="mwp-checkbox-label">
				<input
					type="checkbox"
					id="mwp_invert_logo_on_light"
					name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[invert_logo_on_light]"
					value="1"
					<?php \checked( $enabled, true ); ?>
					class="mwp-checkbox-input"
					aria-describedby="mwp_invert_logo_on_light_desc"
				/>
				<span class="mwp-label-text"><?php \esc_html_e( 'Auto-invert primary logo on light mode (CSS filter)', 'mwp-core' ); ?></span>
			</label>
			<p id="mwp_invert_logo_on_light_desc" class="description mwp-field-help">
				<?php \esc_html_e( 'When enabled and no dedicated light-mode logo is uploaded, CSS filter: invert(1) is applied to the header logo when light mode is active. Recommended for monochrome, white, and transparent icons.', 'mwp-core' ); ?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render sender email input field.
	 *
	 * @return void
	 */
	public function render_mail_from_email_field(): void {
		$value       = $this->settings->get_string( 'mail_from_email', '' );
		$domain      = MailService::get_instance()->get_sending_domain();
		$placeholder = 'noreply@' . $domain;
		?>
		<div class="mwp-field-control">
			<input
				type="email"
				id="mwp_mail_from_email"
				name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[mail_from_email]"
				value="<?php echo \esc_attr( $value ); ?>"
				placeholder="<?php echo \esc_attr( $placeholder ); ?>"
				class="regular-text mwp-text-input"
				aria-describedby="mwp_mail_from_email_desc"
			/>
			<p id="mwp_mail_from_email_desc" class="description mwp-field-help">
				<?php
				\printf(
					/* translators: %s: default sender address */
					\esc_html__( 'Leave empty to automatically use %s matching the authenticated domain.', 'mwp-core' ),
					'<code>' . \esc_html( $placeholder ) . '</code>'
				);
				?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render sender name input field.
	 *
	 * @return void
	 */
	public function render_mail_from_name_field(): void {
		$value       = $this->settings->get_string( 'mail_from_name', '' );
		$placeholder = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
		?>
		<div class="mwp-field-control">
			<input
				type="text"
				id="mwp_mail_from_name"
				name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[mail_from_name]"
				value="<?php echo \esc_attr( $value ); ?>"
				placeholder="<?php echo \esc_attr( $placeholder ); ?>"
				class="regular-text mwp-text-input"
				aria-describedby="mwp_mail_from_name_desc"
			/>
			<p id="mwp_mail_from_name_desc" class="description mwp-field-help">
				<?php
				\printf(
					/* translators: %s: default site name */
					\esc_html__( 'Leave empty to automatically use %s.', 'mwp-core' ),
					'<code>' . \esc_html( $placeholder ) . '</code>'
				);
				?>
			</p>
		</div>
		<?php
	}

	/**
	 * Render radio buttons for mail delivery routing mode.
	 *
	 * @return void
	 */
	public function render_mail_delivery_mode_field(): void {
		$current = $this->settings->get_string( 'mail_delivery_mode', 'auto' );
		$modes   = array(
			'auto'    => array(
				'title' => \__( 'Automatic Domain Routing (Recommended)', 'mwp-core' ),
				'desc'  => \__( 'Dynamically routes via Resend SMTP in production or staging, and Mailpit in local development.', 'mwp-core' ),
			),
			'mailpit' => array(
				'title' => \__( 'Force Containerised Mailpit (port 1025)', 'mwp-core' ),
				'desc'  => \__( 'Forces local Mailpit relay regardless of environment, bypassing external Resend dispatch.', 'mwp-core' ),
			),
			'resend'  => array(
				'title' => \__( 'Force Resend SMTP (port 465)', 'mwp-core' ),
				'desc'  => \__( 'Forces outbound Resend SMTPS delivery. Requires valid RESEND_API_KEY environment variable.', 'mwp-core' ),
			),
		);
		?>
		<fieldset class="mwp-radio-group">
			<legend class="screen-reader-text"><?php \esc_html_e( 'Mail Delivery Mode Selection', 'mwp-core' ); ?></legend>
			<?php foreach ( $modes as $key => $mode ) : ?>
				<div class="mwp-radio-card <?php echo ( $current === $key ) ? 'is-selected' : ''; ?>">
					<label for="mwp_mail_mode_<?php echo \esc_attr( $key ); ?>" class="mwp-radio-label">
						<input
							type="radio"
							id="mwp_mail_mode_<?php echo \esc_attr( $key ); ?>"
							name="<?php echo \esc_attr( SettingsService::OPTION_NAME ); ?>[mail_delivery_mode]"
							value="<?php echo \esc_attr( $key ); ?>"
							<?php \checked( $current, $key ); ?>
							class="mwp-radio-input"
						/>
						<span class="mwp-radio-content">
							<strong class="mwp-radio-title"><?php echo \esc_html( $mode['title'] ); ?></strong>
							<span class="mwp-radio-desc"><?php echo \esc_html( $mode['desc'] ); ?></span>
						</span>
					</label>
				</div>
			<?php endforeach; ?>
		</fieldset>
		<?php
	}

	/**
	 * Retrieve runtime telemetry facts.
	 *
	 * @return array<string, string> Key-value telemetry facts.
	 */
	public function get_telemetry(): array {
		$env       = function_exists( 'wp_get_environment_type' ) ? \wp_get_environment_type() : 'local';
		$domain    = MailService::get_instance()->get_sending_domain();
		$api_key   = getenv( 'RESEND_API_KEY' ) ? (string) getenv( 'RESEND_API_KEY' ) : ( defined( 'RESEND_API_KEY' ) ? constant( 'RESEND_API_KEY' ) : '' );
		$mode      = $this->settings->get_string( 'mail_delivery_mode', 'auto' );
		$theme_obj = function_exists( 'wp_get_theme' ) ? \wp_get_theme() : null;
		$theme     = $theme_obj ? $theme_obj->get( 'Name' ) : 'Modern WordPress';

		$relay_str = 'Mailpit Relay (port 1025)';
		if ( 'resend' === $mode || ( 'auto' === $mode && 'local' !== $env && 'development' !== $env && ! empty( $api_key ) ) ) {
			$relay_str = 'Resend SMTP (smtp.resend.com:465)';
		}

		$api_service = ApiKeyService::get_instance();
		$lic_active  = $api_service->is_active();
		$validation  = $api_service->validate_key();
		$lic_status  = $lic_active ? $validation['tier_label'] : 'Inactive (Unlicensed)';

		return array(
			'environment'    => $env,
			'licence_status' => $lic_status,
			'relay'          => $relay_str,
			'domain'         => $domain,
			'resend_status'  => ! empty( $api_key ) ? 'Configured in Environment' : 'Unset (Mailpit Sandbox Fallback)',
			'theme'          => (string) $theme,
			'php_version'    => PHP_VERSION,
			'plugin_version' => class_exists( Plugin::class ) ? Plugin::get_version() : '0.5.1',
		);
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
		$svg_path = dirname( __DIR__, 2 ) . '/assets/favicon.svg';
		if ( file_exists( $svg_path ) ) {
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
	 * Render the canonical Modern WordPress settings masthead banner.
	 *
	 * Used across all Modern WordPress plugin settings screens for visual consistency.
	 *
	 * @param string $title Page title to display in the masthead.
	 * @param string $actions_html Optional HTML markup for action controls (buttons, links) aligned to the right.
	 * @param string $subtitle Optional subtitle description.
	 * @param string $version Optional version override. If empty, retrieves active plugin version.
	 * @return void
	 */
	public static function render_masthead( string $title, string $actions_html = '', string $subtitle = '', string $version = '' ): void {
		if ( '' === $version ) {
			$version = class_exists( Plugin::class ) ? Plugin::get_version() : '0.5.1';
		}

		$instance       = self::get_instance();
		$telemetry      = $instance->get_telemetry();
		$is_production  = 'production' === strtolower( (string) $telemetry['environment'] );
		$env_pill_class = $is_production ? 'mwp-pill-env-production' : 'mwp-pill-env-local';
		?>
		<!-- Hero Header Banner -->
		<header class="mwp-masthead">
			<div class="mwp-masthead-top">
				<div class="mwp-masthead-brand">
					<div class="mwp-brand-badge" aria-hidden="true">
						<?php $instance->render_brand_icon(); ?>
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
					<button type="button" class="mwp-chip mwp-chip-version mwp-version-trigger" id="mwp-version-trigger" aria-haspopup="dialog" aria-expanded="false" aria-controls="mwp-system-dialog" title="<?php \esc_attr_e( 'View System Information', 'mwp-core' ); ?>">
						<?php echo \esc_html( 'v' . $version ); ?>
					</button>
				</div>
			</div>
		</header>
		<hr class="wp-header-end">

		<!-- System Dialog Modal -->
		<dialog id="mwp-system-dialog" class="mwp-system-dialog" aria-labelledby="mwp-system-dialog-title">
			<div class="mwp-dialog-inner">
				<div class="mwp-dialog-header">
					<h2 id="mwp-system-dialog-title" class="mwp-dialog-title">
						<span class="dashicons dashicons-dashboard" aria-hidden="true"></span>
						<?php \esc_html_e( 'System', 'mwp-core' ); ?>
					</h2>
					<button type="button" class="mwp-dialog-close" id="mwp-dialog-close" aria-label="<?php \esc_attr_e( 'Close System Dialog', 'mwp-core' ); ?>">
						<span class="dashicons dashicons-no-alt" aria-hidden="true"></span>
					</button>
				</div>

				<div class="mwp-dialog-body">
					<!-- Live Telemetry Card -->
					<section class="mwp-card mwp-card-telemetry">
						<dl class="mwp-telemetry-list">
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Customer Licence', 'mwp-core' ); ?></dt>
								<dd><span class="mwp-chip"><?php echo \esc_html( $telemetry['licence_status'] ); ?></span></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Runtime Environment', 'mwp-core' ); ?></dt>
								<dd><span class="mwp-chip"><?php echo \esc_html( $telemetry['environment'] ); ?></span></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Active Mail Relay', 'mwp-core' ); ?></dt>
								<dd><span class="mwp-chip mwp-chip-active"><?php echo \esc_html( $telemetry['relay'] ); ?></span></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Sending Domain', 'mwp-core' ); ?></dt>
								<dd><code><?php echo \esc_html( $telemetry['domain'] ); ?></code></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Resend API Key', 'mwp-core' ); ?></dt>
								<dd><?php echo \esc_html( $telemetry['resend_status'] ); ?></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Active Block Theme', 'mwp-core' ); ?></dt>
								<dd><?php echo \esc_html( $telemetry['theme'] ); ?></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'PHP Strict Types', 'mwp-core' ); ?></dt>
								<dd><span class="mwp-chip mwp-chip-verified"><?php \esc_html_e( 'Enforced (declare(strict_types=1))', 'mwp-core' ); ?></span></dd>
							</div>
							<div class="mwp-telemetry-item">
								<dt><?php \esc_html_e( 'Zero Trust Baseline', 'mwp-core' ); ?></dt>
								<dd><span class="mwp-chip mwp-chip-verified"><?php \esc_html_e( 'Active (Zero Raw SQL)', 'mwp-core' ); ?></span></dd>
							</div>
						</dl>
					</section>

					<div class="mwp-status-pills" role="region" aria-label="<?php \esc_attr_e( 'System Status Indicators', 'mwp-core' ); ?>">
						<span class="mwp-pill mwp-pill-env <?php echo \esc_attr( $env_pill_class ); ?>">
							<span class="mwp-status-dot" aria-hidden="true"></span>
							<?php echo \esc_html( ucfirst( $telemetry['environment'] ) ); ?>
						</span>
						<div class="mwp-pill-group">
							<span class="mwp-pill">
								<?php echo \esc_html( 'v' . $telemetry['plugin_version'] ); ?>
							</span>
							<span class="mwp-pill">
								<?php echo \esc_html( 'PHP ' . PHP_MAJOR_VERSION . '.' . PHP_MINOR_VERSION . ' Strict' ); ?>
							</span>
							<span class="mwp-pill">
								<?php \esc_html_e( 'FSE & PSR-4', 'mwp-core' ); ?>
							</span>
							<span class="mwp-pill">
								<?php \esc_html_e( 'WCAG 2.2 Level AA', 'mwp-core' ); ?>
							</span>
							<span class="mwp-pill">
								<?php \esc_html_e( 'Zero plugins', 'mwp-core' ); ?>
							</span>
						</div>
					</div>
				</div>
			</div>
		</dialog>
		<script>
			(function() {
				var trigger  = document.getElementById('mwp-version-trigger');
				var dialog   = document.getElementById('mwp-system-dialog');
				var closeBtn = document.getElementById('mwp-dialog-close');

				if (!trigger || !dialog) {
					return;
				}

				function openDialog() {
					if (typeof dialog.showModal === 'function') {
						dialog.showModal();
					} else {
						dialog.setAttribute('open', '');
					}
					trigger.setAttribute('aria-expanded', 'true');
				}

				function closeDialog() {
					if (typeof dialog.close === 'function') {
						dialog.close();
					} else {
						dialog.removeAttribute('open');
					}
					trigger.setAttribute('aria-expanded', 'false');
					trigger.focus();
				}

				trigger.addEventListener('click', function(e) {
					e.preventDefault();
					openDialog();
				});

				if (closeBtn) {
					closeBtn.addEventListener('click', function(e) {
						e.preventDefault();
						closeDialog();
					});
				}

				dialog.addEventListener('close', function() {
					trigger.setAttribute('aria-expanded', 'false');
				});

				dialog.addEventListener('click', function(e) {
					if (e.target === dialog) {
						closeDialog();
					}
				});
			})();
		</script>
		<?php
		$instance->render_admin_styles();
	}

	/**
	 * Render full administrative settings page markup.
	 *
	 * @return void
	 */
	public function render_settings_page(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-core' ) );
		}

		?>
		<div class="wrap mwp-settings-wrap" id="main-content" role="main">

			<!-- Hero Header Banner -->
			<?php self::render_masthead( \__( 'API Key', 'mwp-core' ) ); ?>

			<!-- Action Feedback & Notices -->
			<?php \settings_errors(); ?>
			<?php
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Read-only redirect notice flag.
			$key_required = isset( $_GET['mwp_key_required'] ) && '1' === (string) \wp_unslash( $_GET['mwp_key_required'] );
			if ( $key_required && ! ApiKeyService::get_instance()->is_gate_bypassed() ) :
				?>
				<div class="notice notice-warning mwp-notice">
					<p>
						<strong><?php \esc_html_e( 'Verified API Key Required:', 'mwp-core' ); ?></strong>
						<?php \esc_html_e( 'Enter and verify a valid, up-to-date API key below to unlock the WordPress, Flash, and Publishing modules.', 'mwp-core' ); ?>
					</p>
				</div>
			<?php endif; ?>

			<!-- Main Single Column Dashboard Grid -->
			<div class="mwp-dashboard-grid mwp-dashboard-grid-single">

				<!-- Left Primary Column: Settings API Form -->
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<form action="options.php" method="post" id="mwp-settings-form">
							<?php \settings_fields( self::SETTINGS_GROUP ); ?>

							<!-- Section 1: API Key -->
							<div class="mwp-settings-section">
								<div class="mwp-section-header-block">
									<?php $this->render_home_section_header(); ?>
								</div>

								<table class="form-table" role="presentation">
									<?php
									if ( function_exists( 'do_settings_fields' ) ) {
										\do_settings_fields( self::PAGE_SLUG, 'mwp_home_section' );
									}
									?>
								</table>
							</div>

							<div class="mwp-form-actions">
								<?php
								\submit_button(
									\__( 'Save API Key', 'mwp-core' ),
									'primary mwp-submit-button',
									'submit',
									false,
									array(
										'id'    => 'mwp-submit-btn-api-key',
										'style' => 'min-height: 44px; padding: 0 24px; font-size: 14px; font-weight: 600;',
									)
								);
								?>
							</div>
						</form>
					</div>
				</div>

			</div>

		</div>

		<script>
			(function() {
				// API Key Reveal Toggle.
				var toggleBtn = document.getElementById('mwp_toggle_api_key');
				var keyInput = document.getElementById('mwp_api_key');
				if (toggleBtn && keyInput) {
					toggleBtn.addEventListener('click', function() {
						var isPassword = keyInput.type === 'password';
						keyInput.type = isPassword ? 'text' : 'password';
						toggleBtn.setAttribute('aria-pressed', isPassword ? 'true' : 'false');
						toggleBtn.setAttribute('aria-label', isPassword ? '<?php echo \esc_js( \__( 'Hide API key', 'mwp-core' ) ); ?>' : '<?php echo \esc_js( \__( 'Reveal API key', 'mwp-core' ) ); ?>');
						var icon = toggleBtn.querySelector('.dashicons');
						if (icon) {
							icon.className = isPassword ? 'dashicons dashicons-hidden' : 'dashicons dashicons-visibility';
						}
					});
				}

				// API Key Copy to Clipboard.
				var copyBtn = document.getElementById('mwp_copy_api_key');
				var copyText = document.getElementById('mwp_copy_api_key_text');
				if (copyBtn && keyInput) {
					copyBtn.addEventListener('click', function() {
						var val = keyInput.value ? keyInput.value.trim() : '';
						if (!val) {
							return;
						}
						var onCopied = function() {
							var icon = copyBtn.querySelector('.dashicons');
							if (icon) {
								icon.className = 'dashicons dashicons-yes';
							}
							if (copyText) {
								copyText.textContent = '<?php echo \esc_js( \__( 'Copied!', 'mwp-core' ) ); ?>';
							}
							copyBtn.setAttribute('aria-label', '<?php echo \esc_js( \__( 'Copied to clipboard', 'mwp-core' ) ); ?>');
							setTimeout(function() {
								if (icon) {
									icon.className = 'dashicons dashicons-admin-page';
								}
								if (copyText) {
									copyText.textContent = '<?php echo \esc_js( \__( 'Copy', 'mwp-core' ) ); ?>';
								}
								copyBtn.setAttribute('aria-label', '<?php echo \esc_js( \__( 'Copy API key to clipboard', 'mwp-core' ) ); ?>');
							}, 2000);
						};

						if (navigator.clipboard && navigator.clipboard.writeText) {
							navigator.clipboard.writeText(val).then(onCopied).catch(function() {
								fallbackCopy(val, onCopied);
							});
						} else {
							fallbackCopy(val, onCopied);
						}
					});
				}

				function fallbackCopy(text, callback) {
					var ta = document.createElement('textarea');
					ta.value = text;
					ta.setAttribute('readonly', '');
					ta.style.position = 'fixed';
					ta.style.top = '-9999px';
					ta.style.left = '-9999px';
					document.body.appendChild(ta);
					ta.focus();
					ta.select();
					try {
						document.execCommand('copy');
						if (callback) {
							callback();
						}
					} catch (e) {}
					document.body.removeChild(ta);
				}
			})();
		</script>
		<?php
		$this->render_admin_styles();
	}

	/**
	 * Render administrative styling for Modern WordPress settings screens.
	 *
	 * @return void
	 */
	public function render_admin_styles(): void {
		static $rendered = false;
		if ( $rendered ) {
			return;
		}
		$rendered = true;
		?>
		<style>
			/* Scoped Modern WordPress Settings Styling */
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

			.mwp-settings-wrap {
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

			.mwp-masthead-subtitle {
				margin: 4px 0 0 0;
				font-size: 14px;
				line-height: 1.4;
				color: var(--mwp-color-text-muted);
			}

			.mwp-masthead-actions {
				display: flex;
				align-items: center;
				gap: 12px;
				margin-left: auto;
			}

			.mwp-status-pills {
				display: flex;
				flex-wrap: wrap;
				align-items: center;
				gap: 8px;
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

			.mwp-pill-env {
				font-weight: 600;
			}

			.mwp-pill-env-local {
				background: #fff8e5;
				border-color: #f0b849;
				color: #7a5200;
			}

			.mwp-pill-env-local .mwp-status-dot {
				background: #dba617;
			}

			.mwp-pill-env-production {
				background: var(--mwp-color-success-bg);
				border-color: #c3e6cb;
				color: var(--mwp-color-success);
			}

			.mwp-pill-env-production .mwp-status-dot {
				background: var(--mwp-color-success);
			}

			.mwp-status-dot {
				width: 8px;
				height: 8px;
				border-radius: 50%;
				display: inline-block;
			}

			/* Grid Layout */
			.mwp-dashboard-grid {
				display: grid;
				grid-template-columns: minmax(0, 1.8fr) minmax(320px, 1fr);
				gap: 24px;
				align-items: start;
			}

			.mwp-dashboard-grid-single {
				grid-template-columns: 1fr;
				max-width: 100%;
			}

			.mwp-dashboard-grid-single .mwp-field-control {
				max-width: 100%;
			}

			.mwp-dashboard-grid-single .form-table th {
				display: block;
				width: 100%;
				padding: 12px 0 6px 0;
				font-size: 15px;
			}

			.mwp-dashboard-grid-single .form-table td {
				display: block;
				width: 100%;
				padding: 0 0 16px 0;
			}

			/* Cards */
			.mwp-card {
				background: var(--mwp-color-surface);
				border: 1px solid var(--mwp-color-border);
				border-radius: var(--mwp-radius-md);
				padding: 24px;
				margin-bottom: 24px;
				box-shadow: var(--mwp-shadow-card);
			}

			.mwp-card-title {
				display: flex;
				align-items: center;
				gap: 8px;
				margin: 0 0 16px 0;
				padding-bottom: 12px;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
				font-size: 16px;
				font-weight: 600;
				color: var(--mwp-color-text);
			}

			.mwp-card-title .dashicons {
				color: var(--mwp-color-primary);
				font-size: 20px;
				width: 20px;
				height: 20px;
			}

			.mwp-card-desc {
				font-size: 13px;
				color: var(--mwp-color-text-muted);
				margin: 0 0 16px 0;
				line-height: 1.5;
			}

			/* Settings Sections */
			.mwp-settings-section {
				margin-bottom: 32px;
				padding-bottom: 24px;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
			}

			.mwp-settings-section:last-of-type {
				border-bottom: 0;
				margin-bottom: 0;
				padding-bottom: 0;
			}

			.mwp-section-header-block {
				margin-bottom: 16px;
			}

			.mwp-section-heading {
				font-size: 18px;
				font-weight: 600;
				color: var(--mwp-color-text);
				margin: 0 0 8px 0;
				padding-bottom: 8px;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
			}

			/* Modern WordPress Advert Presentation */
			.mwp-advert-card {
				padding: 4px 0 8px 0;
			}

			.mwp-advert-hero {
				background: linear-gradient(135deg, #1d2327 0%, #2c3338 100%);
				color: #ffffff;
				padding: 32px 28px;
				border-radius: var(--mwp-radius-md);
				margin-bottom: 0;
				box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
			}

			.mwp-advert-badge {
				display: inline-flex;
				align-items: center;
				gap: 6px;
				background: rgba(34, 113, 177, 0.35);
				border: 1px solid rgba(255, 255, 255, 0.2);
				padding: 4px 12px;
				border-radius: 20px;
				font-size: 12px;
				font-weight: 600;
				color: #72aee6;
				margin-bottom: 14px;
			}

			.mwp-advert-badge .dashicons {
				font-size: 16px;
				width: 16px;
				height: 16px;
			}

			.mwp-advert-title {
				font-size: 24px;
				font-weight: 700;
				color: #ffffff;
				margin: 0 0 10px 0;
				line-height: 1.25;
			}

			.mwp-advert-subtitle {
				font-size: 15px;
				line-height: 1.6;
				color: #c3c4c7;
				margin: 0;
				max-width: 680px;
			}

			/* Form Styling */
			.mwp-card-form h2 {
				font-size: 18px;
				font-weight: 600;
				color: var(--mwp-color-text);
				margin: 28px 0 8px 0;
				padding-bottom: 8px;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
			}

			.mwp-card-form h2:first-of-type {
				margin-top: 0;
			}

			.mwp-section-desc {
				font-size: 14px;
				color: var(--mwp-color-text-muted);
				margin: 0 0 16px 0;
			}

			.mwp-card-form .form-table {
				margin-top: 0;
				margin-bottom: 20px;
			}

			.mwp-card-form .form-table th {
				width: 220px;
				padding: 20px 16px 20px 0;
				font-weight: 600;
				color: var(--mwp-color-text);
				vertical-align: top;
			}

			.mwp-card-form .form-table td {
				padding: 16px 0;
			}

			.mwp-field-control {
				max-width: 580px;
			}

			.mwp-text-input {
				min-height: 44px;
				padding: 8px 12px;
				font-size: 14px;
				border-radius: var(--mwp-radius-sm);
				border: 1px solid #8c8f94;
				width: 100%;
			}

			.mwp-field-help {
				margin-top: 8px;
				font-size: 13px;
				color: var(--mwp-color-text-muted);
				line-height: 1.4;
			}

			/* Checkboxes & Radios */
			.mwp-checkbox-label {
				display: inline-flex;
				align-items: center;
				gap: 10px;
				min-height: 44px;
				cursor: pointer;
			}

			.mwp-checkbox-input {
				width: 20px !important;
				height: 20px !important;
				margin: 0 !important;
				flex-shrink: 0;
			}

			.mwp-label-text {
				font-size: 14px;
				font-weight: 500;
				color: var(--mwp-color-text);
			}

			.mwp-radio-group {
				display: flex;
				flex-direction: column;
				gap: 10px;
				border: 0;
				padding: 0;
				margin: 0;
			}

			.mwp-radio-card {
				background: var(--mwp-color-surface-subtle);
				border: 1px solid var(--mwp-color-border);
				border-radius: var(--mwp-radius-sm);
				transition: border-color 0.15s ease, background-color 0.15s ease;
			}

			.mwp-radio-card.is-selected {
				background: #f0f6fc;
				border-color: var(--mwp-color-primary);
			}

			.mwp-radio-label {
				display: flex;
				align-items: flex-start;
				gap: 12px;
				padding: 12px 16px;
				min-height: 44px;
				cursor: pointer;
			}

			.mwp-radio-input {
				width: 20px !important;
				height: 20px !important;
				margin: 2px 0 0 0 !important;
				flex-shrink: 0;
			}

			.mwp-radio-content {
				display: flex;
				flex-direction: column;
				gap: 4px;
			}

			.mwp-radio-title {
				font-size: 14px;
				font-weight: 600;
				color: var(--mwp-color-text);
			}

			.mwp-radio-desc {
				font-size: 13px;
				color: var(--mwp-color-text-muted);
				line-height: 1.4;
			}

			.mwp-form-actions {
				padding-top: 20px;
				border-top: 1px solid var(--mwp-color-border-subtle);
				margin-top: 24px;
			}

			/* Telemetry List */
			.mwp-telemetry-list {
				margin: 0;
				padding: 0;
			}

			.mwp-telemetry-item {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 10px 0;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
				font-size: 13px;
			}

			.mwp-telemetry-item:last-child {
				border-bottom: 0;
			}

			.mwp-telemetry-item dt {
				color: var(--mwp-color-text-muted);
				font-weight: 500;
			}

			.mwp-telemetry-item dd {
				margin: 0;
				font-weight: 600;
				text-align: right;
			}

			.mwp-chip {
				display: inline-block;
				padding: 2px 8px;
				background: var(--mwp-color-surface-subtle);
				border: 1px solid var(--mwp-color-border);
				border-radius: 12px;
				font-size: 12px;
			}

			.mwp-chip-active {
				background: #f0f6fc;
				border-color: #b6d4fe;
				color: var(--mwp-color-primary);
			}

			.mwp-chip-verified {
				background: var(--mwp-color-success-bg);
				border-color: #c3e6cb;
				color: var(--mwp-color-success);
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

			button.mwp-chip-version {
				cursor: pointer;
				background: var(--mwp-color-surface-subtle);
				border: 1px solid var(--mwp-color-border);
				font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
				transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
			}

			button.mwp-chip-version:hover {
				background: #f0f6fc;
				border-color: var(--mwp-color-primary);
				color: var(--mwp-color-primary);
			}

			button.mwp-chip-version:focus-visible {
				outline: 2px solid var(--mwp-color-primary);
				outline-offset: 2px;
			}

			/* System Dialog Modal */
			dialog.mwp-system-dialog {
				border: 1px solid var(--mwp-color-border);
				border-radius: var(--mwp-radius-md);
				padding: 0;
				background: var(--mwp-color-surface);
				color: var(--mwp-color-text);
				box-shadow: 0 16px 48px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.08);
				max-width: 560px;
				width: calc(100% - 32px);
				margin: auto;
				z-index: 100000;
			}

			dialog.mwp-system-dialog:not([open]) {
				display: none;
			}

			dialog.mwp-system-dialog::backdrop {
				background: rgba(0, 0, 0, 0.5);
				backdrop-filter: blur(2px);
			}

			.mwp-dialog-inner {
				padding: 24px;
			}

			.mwp-dialog-header {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding-bottom: 16px;
				margin-bottom: 16px;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
			}

			.mwp-dialog-title {
				display: flex;
				align-items: center;
				gap: 8px;
				margin: 0 !important;
				padding: 0 !important;
				font-size: 18px;
				font-weight: 600;
				color: var(--mwp-color-text);
			}

			.mwp-dialog-title .dashicons {
				color: var(--mwp-color-primary);
				font-size: 20px;
				width: 20px;
				height: 20px;
			}

			.mwp-dialog-close {
				background: transparent;
				border: none;
				cursor: pointer;
				width: 44px;
				height: 44px;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				color: var(--mwp-color-text-muted);
				border-radius: var(--mwp-radius-sm);
				transition: background-color 0.15s ease, color 0.15s ease;
				padding: 0;
			}

			.mwp-dialog-close:hover {
				background: var(--mwp-color-surface-subtle);
				color: var(--mwp-color-text);
			}

			.mwp-dialog-close:focus-visible {
				outline: 2px solid var(--mwp-color-primary);
				outline-offset: 2px;
			}

			.mwp-dialog-body {
				display: flex;
				flex-direction: column;
				gap: 20px;
			}

			.mwp-system-dialog .mwp-card {
				border: none;
				padding: 0;
				margin-bottom: 0;
				box-shadow: none;
				background: transparent;
			}

			.mwp-system-dialog .mwp-status-pills {
				padding-top: 16px;
				border-top: 1px solid var(--mwp-color-border-subtle);
			}

			/* External tool link */
			.mwp-external-tool-link {
				margin-top: 12px;
				font-size: 13px;
			}

			.mwp-external-tool-link a {
				display: inline-flex;
				align-items: center;
				gap: 4px;
				color: var(--mwp-color-primary);
				text-decoration: none;
				font-weight: 500;
			}

			.mwp-external-tool-link a:hover {
				text-decoration: underline;
			}

			/* Test Dispatch Section in Email Tab */
			.mwp-test-dispatch-section {
				margin-bottom: 32px;
				padding-bottom: 24px;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
			}

			.mwp-test-heading {
				display: flex;
				align-items: center;
				gap: 8px;
				margin: 0 0 8px 0;
				font-size: 16px;
				font-weight: 600;
				color: var(--mwp-color-text);
			}

			.mwp-test-heading .dashicons {
				color: var(--mwp-color-primary);
				font-size: 20px;
				width: 20px;
				height: 20px;
			}

			/* ==========================================================================
			   Subtle Modern Looking Glass UI Buttons
			   Break brutalist linkages: Translucent frosted glass, subtle luminous borders,
			   diffused ambient refraction, and fluid micro-kinetics.
			   ========================================================================== */

			/* Glass Primary Pill Button */
			.mwp-settings-wrap input[type="submit"],
			.mwp-settings-wrap .button-primary,
			.mwp-settings-wrap .mwp-submit-button,
			.mwp-settings-wrap .mwp-btn-primary,
			.mwp-settings-wrap button.button-primary {
				display: inline-flex !important;
				align-items: center !important;
				justify-content: center !important;
				gap: 8px !important;
				min-height: 44px !important;
				padding: 10px 24px !important;
				font-family: inherit !important;
				font-size: 14px !important;
				font-weight: 600 !important;
				line-height: 1.2 !important;
				text-decoration: none !important;
				border-radius: 9999px !important;
				backdrop-filter: blur(16px) saturate(180%) !important;
				-webkit-backdrop-filter: blur(16px) saturate(180%) !important;
				cursor: pointer !important;
				user-select: none !important;
				transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
				background: linear-gradient(135deg, #15868F 0%, #11727a 100%) !important;
				color: #FFFFFF !important;
				border: 1px solid rgba(255, 255, 255, 0.32) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.45), 0 4px 16px -2px rgba(21, 134, 143, 0.4), 0 0 12px 0 rgba(21, 134, 143, 0.2) !important;
			}

			.mwp-settings-wrap input[type="submit"]:hover,
			.mwp-settings-wrap .button-primary:hover,
			.mwp-settings-wrap .mwp-submit-button:hover,
			.mwp-settings-wrap .mwp-btn-primary:hover,
			.mwp-settings-wrap button.button-primary:hover {
				background: linear-gradient(135deg, #17949e 0%, #136E75 100%) !important;
				color: #FFFFFF !important;
				border-color: rgba(255, 255, 255, 0.55);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.65), 0 8px 24px -2px rgba(21, 134, 143, 0.5), 0 0 20px 0 rgba(21, 134, 143, 0.3) !important;
				transform: translateY(-1.5px) !important;
			}

			.mwp-settings-wrap input[type="submit"]:active,
			.mwp-settings-wrap .button-primary:active,
			.mwp-settings-wrap .mwp-submit-button:active,
			.mwp-settings-wrap .mwp-btn-primary:active,
			.mwp-settings-wrap button.button-primary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.25), 0 2px 8px -1px rgba(21, 134, 143, 0.4) !important;
			}

			/* Glass Secondary / Action Button */
			.mwp-settings-wrap .button-secondary,
			.mwp-settings-wrap .mwp-action-btn,
			.mwp-settings-wrap button.button-secondary {
				display: inline-flex !important;
				align-items: center !important;
				justify-content: center !important;
				gap: 8px !important;
				min-height: 44px !important;
				padding: 10px 20px !important;
				font-family: inherit !important;
				font-size: 13px !important;
				font-weight: 500 !important;
				line-height: 1.2 !important;
				text-decoration: none !important;
				border-radius: 9999px !important;
				backdrop-filter: blur(12px) !important;
				-webkit-backdrop-filter: blur(12px) !important;
				cursor: pointer !important;
				user-select: none !important;
				transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
				border: 1px solid rgba(0, 0, 0, 0.12) !important;
				color: #171717 !important;
				background: rgba(0, 0, 0, 0.02) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.8) !important;
			}

			.mwp-settings-wrap .button-secondary:hover,
			.mwp-settings-wrap .mwp-action-btn:hover,
			.mwp-settings-wrap button.button-secondary:hover {
				border-color: rgba(0, 0, 0, 0.22) !important;
				color: #000000 !important;
				background: rgba(0, 0, 0, 0.06) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 1), 0 4px 16px rgba(0, 0, 0, 0.06) !important;
				transform: translateY(-1.5px) !important;
			}

			.mwp-settings-wrap .button-secondary:active,
			.mwp-settings-wrap .mwp-action-btn:active,
			.mwp-settings-wrap button.button-secondary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 8px -1px rgba(0, 0, 0, 0.06) !important;
			}

			/* Dark mode glass support */
			:root[data-theme="dark"] .mwp-settings-wrap input[type="submit"],
			:root[data-theme="dark"] .mwp-settings-wrap .button-primary,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-submit-button,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-btn-primary,
			:root[data-theme="dark"] .mwp-settings-wrap button.button-primary {
				background: linear-gradient(135deg, #15868F 0%, #0e5b61 100%) !important;
				color: #ffffff !important;
				border: 1px solid rgba(255, 255, 255, 0.35) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.45), 0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 0 16px 0 rgba(21, 134, 143, 0.3) !important;
			}

			:root[data-theme="dark"] .mwp-settings-wrap input[type="submit"]:hover,
			:root[data-theme="dark"] .mwp-settings-wrap .button-primary:hover,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-submit-button:hover,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-btn-primary:hover,
			:root[data-theme="dark"] .mwp-settings-wrap button.button-primary:hover {
				background: linear-gradient(135deg, #1898a2 0%, #15868F 100%) !important;
				color: #ffffff !important;
				border-color: rgba(255, 255, 255, 0.6);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.7), 0 8px 28px -2px rgba(0, 0, 0, 0.45), 0 0 24px 0 rgba(21, 134, 143, 0.45);
				transform: translateY(-1.5px) !important;
			}

			:root[data-theme="dark"] .mwp-settings-wrap input[type="submit"]:active,
			:root[data-theme="dark"] .mwp-settings-wrap .button-primary:active,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-submit-button:active,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-btn-primary:active,
			:root[data-theme="dark"] .mwp-settings-wrap button.button-primary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.2), 0 2px 8px -1px rgba(0, 0, 0, 0.4);
			}

			:root[data-theme="dark"] .mwp-settings-wrap .button-secondary,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-action-btn,
			:root[data-theme="dark"] .mwp-settings-wrap button.button-secondary {
				border: 1px solid rgba(255, 255, 255, 0.16) !important;
				color: rgba(255, 255, 255, 0.92) !important;
				background: rgba(255, 255, 255, 0.03) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.12) !important;
			}

			:root[data-theme="dark"] .mwp-settings-wrap .button-secondary:hover,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-action-btn:hover,
			:root[data-theme="dark"] .mwp-settings-wrap button.button-secondary:hover {
				border-color: rgba(255, 255, 255, 0.35) !important;
				color: #ffffff !important;
				background: rgba(255, 255, 255, 0.09) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.25), 0 4px 16px rgba(0, 0, 0, 0.25) !important;
				transform: translateY(-1.5px) !important;
			}

			:root[data-theme="dark"] .mwp-settings-wrap .button-secondary:active,
			:root[data-theme="dark"] .mwp-settings-wrap .mwp-action-btn:active,
			:root[data-theme="dark"] .mwp-settings-wrap button.button-secondary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 8px -1px rgba(0, 0, 0, 0.06) !important;
			}

			/* High-Assurance Accessibility Focus Rings */
			.mwp-settings-wrap input[type="text"]:focus-visible,
			.mwp-settings-wrap input[type="password"]:focus-visible,
			.mwp-settings-wrap input[type="email"]:focus-visible,
			.mwp-settings-wrap input[type="checkbox"]:focus-visible,
			.mwp-settings-wrap input[type="radio"]:focus-visible,
			.mwp-settings-wrap button:focus-visible,
			.mwp-settings-wrap .button:focus-visible,
			.mwp-settings-wrap .mwp-reveal-btn:focus-visible,
			.mwp-settings-wrap .mwp-copy-btn:focus-visible,
			.mwp-settings-wrap a:focus-visible {
				outline: 2px solid var(--mwp-color-primary) !important;
				outline-offset: 2px !important;
			}

			.mwp-reveal-btn:hover {
				color: var(--mwp-color-primary) !important;
			}

			/* Responsive Fluidity */
			@media (max-width: 960px) {
				.mwp-dashboard-grid {
					grid-template-columns: 1fr;
				}
				.mwp-card-form .form-table th {
					width: 100%;
					display: block;
					padding-bottom: 6px;
				}
				.mwp-card-form .form-table td {
					display: block;
					padding-top: 0;
				}
			}

			@media (prefers-reduced-motion: reduce) {
				.mwp-radio-card {
					transition: none !important;
				}
			}
		</style>
		<?php
	}

	/**
	 * Render full experimental settings page markup.
	 *
	 * @return void
	 */
	public function render_experimental_page(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-core' ) );
		}

		if ( function_exists( 'wp_enqueue_media' ) ) {
			\wp_enqueue_media();
		}

		$current_user = function_exists( 'wp_get_current_user' ) ? \wp_get_current_user() : null;
		$user_email   = $current_user && isset( $current_user->user_email ) ? (string) $current_user->user_email : 'admin@modern-wordpress.pro';
		$test_mail    = isset( $_GET['test_mail'] ) ? \sanitize_key( (string) \wp_unslash( $_GET['test_mail'] ) ) : '';
		?>
		<div class="wrap mwp-settings-wrap" id="main-content" role="main">

			<!-- Hero Header Banner -->
			<?php self::render_masthead( \__( 'Experimental', 'mwp-core' ) ); ?>

			<!-- Action Feedback & Notices -->
			<?php \settings_errors(); ?>

			<?php if ( 'success' === $test_mail ) : ?>
				<div class="notice notice-success is-dismissible mwp-notice">
					<p>
						<strong><?php \esc_html_e( 'Diagnostic Test Email Dispatched:', 'mwp-core' ); ?></strong>
						<?php \esc_html_e( 'Outbound email accepted by PHPMailer. In local development, verify transmission in the ', 'mwp-core' ); ?>
						<a href="http://localhost:8025" target="_blank" rel="noopener noreferrer"><strong><?php \esc_html_e( 'Mailpit Web UI (port 8025)', 'mwp-core' ); ?></strong></a>.
					</p>
				</div>
			<?php elseif ( 'failed' === $test_mail ) : ?>
				<div class="notice notice-error is-dismissible mwp-notice">
					<p>
						<strong><?php \esc_html_e( 'Diagnostic Test Email Failed:', 'mwp-core' ); ?></strong>
						<?php \esc_html_e( 'PHPMailer encountered an error during dispatch. Enable debug telemetry below and check wp-content/debug.log.', 'mwp-core' ); ?>
					</p>
				</div>
			<?php elseif ( 'invalid_email' === $test_mail ) : ?>
				<div class="notice notice-warning is-dismissible mwp-notice">
					<p>
						<strong><?php \esc_html_e( 'Invalid Email Address:', 'mwp-core' ); ?></strong>
						<?php \esc_html_e( 'Please provide a valid recipient email address for diagnostic dispatch.', 'mwp-core' ); ?>
					</p>
				</div>
			<?php endif; ?>

			<!-- Main Two-Column Dashboard Grid -->
			<div class="mwp-dashboard-grid">

				<!-- Left Primary Column: Settings API Form -->
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<form action="options.php" method="post" id="mwp-experimental-settings-form">
							<?php \settings_fields( self::SETTINGS_GROUP ); ?>

							<!-- Section 1: General Configuration -->
							<div class="mwp-settings-section">
								<div class="mwp-section-header-block">
									<h2 class="mwp-section-heading"><?php \esc_html_e( 'General Configuration', 'mwp-core' ); ?></h2>
									<?php $this->render_general_section_header(); ?>
								</div>

								<table class="form-table" role="presentation">
									<?php
									if ( function_exists( 'do_settings_fields' ) ) {
										\do_settings_fields( self::EXPERIMENTAL_PAGE_SLUG, 'mwp_general_section' );
									}
									?>
								</table>
							</div>

							<!-- Section 2: Branding & Header Logo -->
							<div class="mwp-settings-section">
								<div class="mwp-section-header-block">
									<h2 class="mwp-section-heading"><?php \esc_html_e( 'Branding & Header Logo', 'mwp-core' ); ?></h2>
									<?php $this->render_branding_section_header(); ?>
								</div>

								<table class="form-table" role="presentation">
									<?php
									if ( function_exists( 'do_settings_fields' ) ) {
										\do_settings_fields( self::EXPERIMENTAL_PAGE_SLUG, 'mwp_branding_section' );
									}
									?>
								</table>
							</div>

							<!-- Section 3: Transactional Email -->
							<div class="mwp-settings-section">
								<!-- Test Dispatch Section -->
								<div class="mwp-test-dispatch-section">
									<h3 class="mwp-test-heading">
										<span class="dashicons dashicons-email-alt" aria-hidden="true"></span>
										<?php \esc_html_e( 'Test Dispatch', 'mwp-core' ); ?>
									</h3>
									<p class="mwp-card-desc">
										<?php \esc_html_e( 'Send a live diagnostic payload through wp_mail() to verify PHPMailer routing and inspect delivery.', 'mwp-core' ); ?>
									</p>

									<div class="mwp-test-mail-input-wrap">
										<label for="mwp_test_email_target" class="screen-reader-text"><?php \esc_html_e( 'Recipient Email Address', 'mwp-core' ); ?></label>
										<input
											type="email"
											id="mwp_test_email_target"
											name="test_email"
											form="mwp-test-mail-form"
											value="<?php echo \esc_attr( $user_email ); ?>"
											required
											class="regular-text mwp-text-input"
											style="max-width: 420px; min-height: 44px; margin-bottom: 12px; display: block;"
										/>
									</div>

									<button type="submit" form="mwp-test-mail-form" class="button button-secondary mwp-action-btn" style="min-height: 44px; padding: 0 20px; font-weight: 600;">
										<span class="dashicons dashicons-arrow-right-alt" aria-hidden="true"></span>
										<?php \esc_html_e( 'Dispatch Test Email', 'mwp-core' ); ?>
									</button>

									<div class="mwp-external-tool-link" style="margin-top: 14px;">
										<a href="http://localhost:8025" target="_blank" rel="noopener noreferrer">
											<span class="dashicons dashicons-external" aria-hidden="true"></span>
											<?php \esc_html_e( 'Open Local Mailpit Web Interface (port 8025)', 'mwp-core' ); ?>
										</a>
									</div>
								</div>

								<div class="mwp-section-header-block">
									<h2 class="mwp-section-heading"><?php \esc_html_e( 'Resend & Mailpit', 'mwp-core' ); ?></h2>
									<?php $this->render_mail_section_header(); ?>
								</div>

								<table class="form-table" role="presentation">
									<?php
									if ( function_exists( 'do_settings_fields' ) ) {
										\do_settings_fields( self::EXPERIMENTAL_PAGE_SLUG, 'mwp_mail_section' );
									}
									?>
								</table>
							</div>

							<div class="mwp-form-actions" style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--mwp-color-border-subtle);">
								<?php
								\submit_button(
									\__( 'Save Experimental Settings', 'mwp-core' ),
									'primary mwp-submit-button',
									'submit',
									false,
									array(
										'id'    => 'mwp-submit-btn-experimental',
										'style' => 'min-height: 44px; padding: 0 24px; font-size: 14px; font-weight: 600;',
									)
								);
								?>
							</div>
						</form>

						<form action="<?php echo \esc_url( \admin_url( 'admin-post.php' ) ); ?>" method="post" id="mwp-test-mail-form" style="display:none;">
							<input type="hidden" name="action" value="mwp_send_test_email" />
							<?php \wp_nonce_field( 'mwp_send_test_email_action', 'mwp_test_email_nonce' ); ?>
						</form>
					</div>
				</div>

				<!-- Right Secondary Column: Telemetry & Advisory -->
				<aside class="mwp-col-secondary" aria-label="<?php \esc_attr_e( 'Experimental Advisory', 'mwp-core' ); ?>">
					<section class="mwp-card mwp-card-telemetry">
						<h2 class="mwp-card-title">
							<span class="dashicons dashicons-beaker" aria-hidden="true"></span>
							<?php \esc_html_e( 'Laboratory Staging', 'mwp-core' ); ?>
						</h2>
						<p style="font-size: 13px; color: #50575e; line-height: 1.5; margin: 0 0 16px;">
							<?php \esc_html_e( 'This area holds isolated configurations and features under active development. Options configured here operate under experimental status.', 'mwp-core' ); ?>
						</p>
						<div class="mwp-status-pills" role="region" aria-label="<?php \esc_attr_e( 'Experimental Status Indicators', 'mwp-core' ); ?>">
							<span class="mwp-pill mwp-pill-env mwp-pill-env-local">
								<span class="mwp-status-dot" aria-hidden="true"></span>
								<?php \esc_html_e( 'Staging Scope', 'mwp-core' ); ?>
							</span>
							<span class="mwp-pill">
								<?php \esc_html_e( 'WCAG 2.2 Level AA', 'mwp-core' ); ?>
							</span>
						</div>
					</section>
				</aside>

			</div>

		</div>
		<script>
			(function() {
				// Light Mode Logo Media Uploader.
				var uploadLogoBtn = document.getElementById('mwp-upload-light-logo-btn');
				var removeLogoBtn = document.getElementById('mwp-remove-light-logo-btn');
				var logoInput     = document.getElementById('mwp_header_logo_light_id');
				var logoPreview   = document.getElementById('mwp-light-logo-preview');

				if (uploadLogoBtn && typeof wp !== 'undefined' && wp.media) {
					var mediaModal;
					uploadLogoBtn.addEventListener('click', function(e) {
						e.preventDefault();
						if (mediaModal) {
							mediaModal.open();
							return;
						}
						mediaModal = wp.media({
							title: '<?php echo \esc_js( \__( 'Select Light Mode Logo', 'mwp-core' ) ); ?>',
							button: {
								text: '<?php echo \esc_js( \__( 'Use as Light Mode Logo', 'mwp-core' ) ); ?>'
							},
							multiple: false
						});
						mediaModal.on('select', function() {
							var selected = mediaModal.state().get('selection').first().toJSON();
							if (logoInput) {
								logoInput.value = selected.id;
							}
							if (logoPreview) {
								logoPreview.innerHTML = '<img src="' + selected.url + '" style="max-height: 48px; max-width: 48px; object-fit: contain;" alt="Light Mode Logo" />';
							}
							if (removeLogoBtn) {
								removeLogoBtn.style.display = 'inline-block';
							}
						});
						mediaModal.open();
					});
				}

				if (removeLogoBtn) {
					removeLogoBtn.addEventListener('click', function(e) {
						e.preventDefault();
						if (logoInput) {
							logoInput.value = '0';
						}
						if (logoPreview) {
							logoPreview.innerHTML = '<span style="font-size: 12px; color: #8c8f94; font-style: italic;"><?php echo \esc_js( \__( 'None uploaded', 'mwp-core' ) ); ?></span>';
						}
						removeLogoBtn.style.display = 'none';
					});
				}
			})();
		</script>
		<?php
		$this->render_admin_styles();
	}

	/**
	 * Render the WordPress category overview page.
	 *
	 * @return void
	 */
	public function render_wordpress_category_page(): void {
		$this->render_category_page(
			\__( 'WordPress', 'mwp-core' ),
			\__( 'Core WordPress engineering modules active under your verified Modern licence.', 'mwp-core' ),
			'wordpress'
		);
	}

	/**
	 * Render the Flash category overview page.
	 *
	 * @return void
	 */
	public function render_flash_category_page(): void {
		$this->render_category_page(
			\__( 'Flash', 'mwp-core' ),
			\__( 'Modern Flash stage runtimes, MovieClips, and interactive vector modules.', 'mwp-core' ),
			'flash'
		);
	}

	/**
	 * Render the Publishing category overview page.
	 *
	 * @return void
	 */
	public function render_publishing_category_page(): void {
		$this->render_category_page(
			\__( 'Publishing', 'mwp-core' ),
			\__( 'Modern Publishing editorial workflows, manuscripts, and reader tools.', 'mwp-core' ),
			'publishing'
		);
	}

	/**
	 * Render a shared Modern category overview screen listing registered child pages.
	 *
	 * @param string $title        Category heading label.
	 * @param string $description  Short plain-English summary for the category.
	 * @param string $category_key Category identifier ('wordpress', 'flash', or 'publishing').
	 * @return void
	 */
	private function render_category_page( string $title, string $description, string $category_key ): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-core' ) );
		}

		global $submenu;
		$children = array();

		if ( isset( $submenu[ self::PAGE_SLUG ] ) && is_array( $submenu[ self::PAGE_SLUG ] ) ) {
			$category_slugs = array(
				self::PAGE_SLUG,
				self::CATEGORY_WORDPRESS_SLUG,
				self::CATEGORY_FLASH_SLUG,
				self::CATEGORY_PUBLISHING_SLUG,
			);

			foreach ( $submenu[ self::PAGE_SLUG ] as $item ) {
				if ( ! isset( $item[2] ) || ! is_string( $item[2] ) ) {
					continue;
				}
				$slug = $item[2];
				if ( in_array( $slug, $category_slugs, true ) ) {
					continue;
				}
				if ( $this->get_submenu_category( $slug ) === $category_key ) {
					$children[] = array(
						'title' => (string) ( $item[0] ?? $slug ),
						'slug'  => $slug,
					);
				}
			}
		}
		?>
		<div class="wrap mwp-settings-wrap" id="main-content" role="main">
			<?php self::render_masthead( $title ); ?>

			<div class="mwp-dashboard-grid mwp-dashboard-grid-single">
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<p class="description" style="margin-top: 0; font-size: 14px;"><?php echo \esc_html( $description ); ?></p>
						<?php if ( ! empty( $children ) ) : ?>
							<ul style="list-style: none; margin: 16px 0 0; padding: 0; display: grid; gap: 10px;">
								<?php foreach ( $children as $child ) : ?>
									<?php
									$url = function_exists( 'admin_url' )
										? \admin_url( 'admin.php?page=' . $child['slug'] )
										: 'admin.php?page=' . $child['slug'];
									?>
									<li>
										<a href="<?php echo \esc_url( $url ); ?>" class="button button-secondary" style="min-height: 44px; display: inline-flex; align-items: center; padding: 0 18px; font-weight: 600;">
											<?php echo \esc_html( \wp_strip_all_tags( $child['title'] ) ); ?>
										</a>
									</li>
								<?php endforeach; ?>
							</ul>
						<?php else : ?>
							<p style="margin: 16px 0 0; color: #50575e;">
								<?php \esc_html_e( 'No modules are currently active in this category.', 'mwp-core' ); ?>
							</p>
						<?php endif; ?>
					</div>
				</div>
			</div>
		</div>
		<?php
		$this->render_admin_styles();
	}

	/**
	 * Render the Modern WordPress Ping settings and telemetry page.
	 *
	 * @return void
	 */
	public function render_ping_settings_page(): void {
		if ( ! \current_user_can( 'manage_options' ) ) {
			\wp_die( \esc_html__( 'You do not have sufficient permissions to access this page.', 'mwp-core' ) );
		}

		$ping_service = PingService::get_instance();
		$settings     = $ping_service->get_all();
		$metrics      = $ping_service->get_health_metrics();
		?>
		<div class="wrap mwp-settings-wrap" id="main-content" role="main">
			<?php self::render_masthead( \__( 'Ping', 'mwp-core' ) ); ?>

			<?php \settings_errors(); ?>

			<div class="mwp-dashboard-grid">
				<!-- Primary Column: Settings Form -->
				<div class="mwp-col-primary">
					<div class="mwp-card mwp-card-form">
						<form action="options.php" method="post" id="mwp-ping-settings-form">
							<?php \settings_fields( self::PING_OPTION_GROUP ); ?>

							<div class="mwp-settings-section">
								<div class="mwp-section-header-block">
									<h2 class="mwp-section-heading"><?php \esc_html_e( 'Health Monitoring & Heartbeat Ping', 'mwp-core' ); ?></h2>
									<p class="mwp-section-desc">
										<?php \esc_html_e( 'Configure sovereign uptime heartbeat responses, REST health telemetry endpoints, and XML-RPC pingback attack protection.', 'mwp-core' ); ?>
									</p>
								</div>

								<table class="form-table" role="presentation">
									<tr>
										<th scope="row"><?php \esc_html_e( 'Public REST Endpoint', 'mwp-core' ); ?></th>
										<td>
											<label for="mwp_ping_enable_endpoint">
												<input
													type="checkbox"
													id="mwp_ping_enable_endpoint"
													name="<?php echo \esc_attr( PingService::OPTION_NAME ); ?>[enable_endpoint]"
													value="1"
													<?php checked( ! empty( $settings['enable_endpoint'] ) ); ?>
												/>
												<?php \esc_html_e( 'Enable REST API health ping at /wp-json/mwp/v1/ping', 'mwp-core' ); ?>
											</label>
											<p class="description">
												<?php \esc_html_e( 'Provides instant JSON diagnostics for external synthetic monitors, load balancers, and container orchestrators.', 'mwp-core' ); ?>
											</p>
										</td>
									</tr>

									<tr>
										<th scope="row"><?php \esc_html_e( 'XML-RPC Pingback Defence', 'mwp-core' ); ?></th>
										<td>
											<label for="mwp_ping_disable_xmlrpc">
												<input
													type="checkbox"
													id="mwp_ping_disable_xmlrpc"
													name="<?php echo \esc_attr( PingService::OPTION_NAME ); ?>[disable_xmlrpc_pingbacks]"
													value="1"
													<?php checked( ! empty( $settings['disable_xmlrpc_pingbacks'] ) ); ?>
												/>
												<?php \esc_html_e( 'Disable legacy XML-RPC pingbacks and close external ping discovery', 'mwp-core' ); ?>
											</label>
											<p class="description">
												<?php \esc_html_e( 'Eliminates amplification and reflection attack vectors targeting xmlrpc.php pingback methods.', 'mwp-core' ); ?>
											</p>
										</td>
									</tr>

									<tr>
										<th scope="row"><?php \esc_html_e( 'Token Authentication', 'mwp-core' ); ?></th>
										<td>
											<label for="mwp_ping_require_auth">
												<input
													type="checkbox"
													id="mwp_ping_require_auth"
													name="<?php echo \esc_attr( PingService::OPTION_NAME ); ?>[require_auth]"
													value="1"
													<?php checked( ! empty( $settings['require_auth'] ) ); ?>
												/>
												<?php \esc_html_e( 'Require pre-shared secret token to query health telemetry', 'mwp-core' ); ?>
											</label>
											<p class="description">
												<?php \esc_html_e( 'When checked, requests must supply the X-MWP-Ping-Token header or ?token= query parameter.', 'mwp-core' ); ?>
											</p>
										</td>
									</tr>

									<tr>
										<th scope="row">
											<label for="mwp_ping_secret_token"><?php \esc_html_e( 'Secret Token', 'mwp-core' ); ?></label>
										</th>
										<td>
											<input
												type="text"
												id="mwp_ping_secret_token"
												name="<?php echo \esc_attr( PingService::OPTION_NAME ); ?>[secret_token]"
												value="<?php echo \esc_attr( (string) ( $settings['secret_token'] ?? '' ) ); ?>"
												class="regular-text"
												placeholder="mwp_secret_token_abc123"
											/>
											<p class="description">
												<?php \esc_html_e( 'Shared authentication secret for secure infrastructure heartbeat polling.', 'mwp-core' ); ?>
											</p>
										</td>
									</tr>
								</table>
							</div>

							<?php if ( function_exists( 'submit_button' ) ) : ?>
								<?php
								\submit_button(
									\__( 'Save Configuration', 'mwp-core' ),
									'primary',
									'submit',
									true,
									array(
										'style' => 'background: #15868F; border-color: #2A2A2A; border-width: 2px; box-shadow: 2px 2px 0 0 #2A2A2A; font-weight: 600; text-shadow: none; min-height: 44px; padding: 0 20px;',
									)
								);
								?>
							<?php endif; ?>
						</form>

						<hr style="margin: 24px 0; border: 0; border-top: 1px solid #e2e8f0;" />

						<h3 style="margin-top: 0; font-size: 15px; font-weight: 600;"><?php \esc_html_e( 'Synthetic Probe Execution', 'mwp-core' ); ?></h3>
						<p style="font-size: 13px; color: #64748b; margin-bottom: 8px;">
							<?php \esc_html_e( 'Test the live endpoint directly from your terminal or monitoring agent:', 'mwp-core' ); ?>
						</p>
						<pre style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 6px; font-size: 12px; overflow-x: auto;"><code>curl -s <?php echo \esc_url( $metrics['endpoint_url'] ); ?> | jq .</code></pre>
					</div>
				</div>

				<!-- Secondary Column: Telemetry -->
				<div class="mwp-col-secondary">
					<div class="mwp-card mwp-card-telemetry">
						<div class="mwp-card-header">
							<span class="dashicons dashicons-heart" aria-hidden="true" style="color: #15868F;"></span>
							<h3 class="mwp-card-title"><?php \esc_html_e( 'Heartbeat Telemetry', 'mwp-core' ); ?></h3>
						</div>

						<table class="mwp-telemetry-table" role="presentation">
							<tbody>
								<tr>
									<th><?php \esc_html_e( 'Service Status', 'mwp-core' ); ?></th>
									<td>
										<span class="mwp-status-pill mwp-status-verified">
											<span class="mwp-dot"></span>
											<?php \esc_html_e( 'Operational', 'mwp-core' ); ?>
										</span>
									</td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'REST Route', 'mwp-core' ); ?></th>
									<td><code>/wp-json/mwp/v1/ping</code></td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'Database Engine', 'mwp-core' ); ?></th>
									<td>
										<?php if ( $metrics['database_connected'] ) : ?>
											<span style="color: #059669; font-weight: 600;">● <?php \esc_html_e( 'Connected', 'mwp-core' ); ?></span>
										<?php else : ?>
											<span style="color: #dc2626; font-weight: 600;">● <?php \esc_html_e( 'Standby', 'mwp-core' ); ?></span>
										<?php endif; ?>
									</td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'XML-RPC Lock', 'mwp-core' ); ?></th>
									<td>
										<?php if ( ! empty( $settings['disable_xmlrpc_pingbacks'] ) ) : ?>
											<span style="color: #059669; font-weight: 600;">● <?php \esc_html_e( 'Protected', 'mwp-core' ); ?></span>
										<?php else : ?>
											<span style="color: #d97706; font-weight: 600;">● <?php \esc_html_e( 'Open', 'mwp-core' ); ?></span>
										<?php endif; ?>
									</td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'Core Version', 'mwp-core' ); ?></th>
									<td>v<?php echo \esc_html( (string) $metrics['core_version'] ); ?></td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'PHP Version', 'mwp-core' ); ?></th>
									<td>PHP <?php echo \esc_html( PHP_VERSION ); ?></td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'Memory Usage', 'mwp-core' ); ?></th>
									<td><?php echo \esc_html( (string) $metrics['memory_usage'] ); ?> / <?php echo \esc_html( (string) $metrics['memory_limit'] ); ?></td>
								</tr>
								<tr>
									<th><?php \esc_html_e( 'Server Timestamp', 'mwp-core' ); ?></th>
									<td><?php echo \esc_html( (string) $metrics['server_time'] ); ?></td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
		<?php
		$this->render_admin_styles();
	}
}

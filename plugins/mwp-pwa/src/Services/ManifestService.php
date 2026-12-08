<?php
/**
 * PWA Web App Manifest Service.
 *
 * Generates and serves standards-compliant Web App Manifests
 * and injects PWA head tags into the frontend HTML document.
 *
 * @package ModernWordPress\PWA\Services
 */

declare(strict_types=1);

namespace ModernWordPress\PWA\Services;

use ModernWordPress\PWA\Plugin;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Class ManifestService
 */
final class ManifestService {

	/**
	 * REST route namespace.
	 *
	 * @var string
	 */
	public const REST_NAMESPACE = 'mwp-pwa/v1';

	/**
	 * REST manifest route.
	 *
	 * @var string
	 */
	public const MANIFEST_ROUTE = '/manifest';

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
	 * Register actions and filters.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'rest_api_init', array( $this, 'register_routes' ) );
		\add_action( 'wp_head', array( $this, 'inject_head_tags' ), 2 );
	}

	/**
	 * Register REST API routes.
	 *
	 * @return void
	 */
	public function register_routes(): void {
		if ( ! function_exists( 'register_rest_route' ) ) {
			return;
		}

		\register_rest_route(
			self::REST_NAMESPACE,
			self::MANIFEST_ROUTE,
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'get_manifest_response' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * Retrieve manifest endpoint URL.
	 *
	 * @return string
	 */
	public function get_manifest_url(): string {
		if ( function_exists( 'rest_url' ) ) {
			$url = \rest_url( self::REST_NAMESPACE . self::MANIFEST_ROUTE );
		} else {
			$base = function_exists( 'home_url' ) ? \home_url( '/wp-json/' ) : '/wp-json/';
			$url  = rtrim( $base, '/' ) . '/' . self::REST_NAMESPACE . self::MANIFEST_ROUTE;
		}

		if ( function_exists( 'apply_filters' ) ) {
			$url = (string) \apply_filters( 'mwp_pwa_manifest_url', $url );
		}

		return $url;
	}

	/**
	 * Detect active site identifier slug.
	 *
	 * Checks in sequence:
	 * 1. PWA configuration setting ('site_slug').
	 * 2. Active theme stylesheet or template name.
	 * 3. Home URL / Server host and port.
	 * 4. Site title heuristics.
	 * 5. Default fallback ('mwp').
	 *
	 * @return string Active site slug.
	 */
	public function get_active_site_slug(): string {
		$settings        = SettingsService::get_instance();
		$configured_slug = $settings->get_string( 'site_slug', '' );
		if ( '' !== $configured_slug ) {
			return function_exists( 'sanitize_key' ) ? \sanitize_key( $configured_slug ) : strtolower( trim( $configured_slug ) );
		}

		if ( function_exists( 'wp_get_theme' ) ) {
			$theme      = \wp_get_theme();
			$theme_slug = (string) $theme->get_stylesheet();
			if ( str_contains( $theme_slug, 'govmint' ) || str_contains( $theme_slug, 'government' ) ) {
				return 'govmint';
			}
			if ( str_contains( $theme_slug, 'brutalist' ) || str_contains( $theme_slug, 'nhtfs' ) ) {
				return 'nhtfs';
			}
			if ( str_contains( $theme_slug, 'baseline' ) || str_contains( $theme_slug, 'mwp' ) ) {
				return 'mwp';
			}
		}

		if ( function_exists( 'get_stylesheet' ) ) {
			$stylesheet = (string) \get_stylesheet();
			if ( str_contains( $stylesheet, 'govmint' ) || str_contains( $stylesheet, 'government' ) ) {
				return 'govmint';
			}
			if ( str_contains( $stylesheet, 'brutalist' ) || str_contains( $stylesheet, 'nhtfs' ) ) {
				return 'nhtfs';
			}
			if ( str_contains( $stylesheet, 'baseline' ) || str_contains( $stylesheet, 'mwp' ) ) {
				return 'mwp';
			}
		}

		$home = function_exists( 'home_url' ) ? (string) \home_url() : '';
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized, WordPress.Security.ValidatedSanitizedInput.MissingUnslash -- Local environment host check.
		$host  = isset( $_SERVER['HTTP_HOST'] ) ? (string) $_SERVER['HTTP_HOST'] : '';
		$check = $home . ' ' . $host;

		if ( str_contains( $check, ':8082' ) || str_contains( $check, 'notheretofuckspiders' ) || str_contains( $check, 'nhtfs' ) ) {
			return 'nhtfs';
		}
		if ( str_contains( $check, ':8081' ) || str_contains( $check, 'government' ) || str_contains( $check, 'govmint' ) ) {
			return 'govmint';
		}
		if ( str_contains( $check, ':8080' ) || str_contains( $check, 'modern-wordpress' ) ) {
			return 'mwp';
		}

		if ( function_exists( 'get_bloginfo' ) ) {
			$name = (string) \get_bloginfo( 'name' );
			if ( str_contains( $name, 'Government' ) ) {
				return 'govmint';
			}
			if ( str_contains( $name, 'Spiders' ) || str_contains( $name, 'NHTFS' ) ) {
				return 'nhtfs';
			}
		}

		$detected = 'mwp';
		if ( function_exists( 'apply_filters' ) ) {
			$detected = (string) \apply_filters( 'mwp_pwa_site_slug', $detected );
		}

		return function_exists( 'sanitize_key' ) ? \sanitize_key( $detected ) : strtolower( trim( $detected ) );
	}

	/**
	 * Verify if a static asset path exists on the host filesystem or container docroot.
	 *
	 * @param string $relative_path Path relative to static/ or docroot (e.g. 'png/govmint/favicon-192.png').
	 * @return bool True if file exists and is readable, false otherwise.
	 */
	public function static_file_exists( string $relative_path ): bool {
		$clean_rel = ltrim( $relative_path, '/' );

		if ( defined( 'ABSPATH' ) && file_exists( ABSPATH . $clean_rel ) ) {
			return true;
		}

		$static_dir = dirname( __DIR__, 5 ) . '/static/' . $clean_rel;
		if ( file_exists( $static_dir ) ) {
			return true;
		}

		if ( defined( 'WP_CONTENT_DIR' ) ) {
			$content_static = dirname( WP_CONTENT_DIR ) . '/static/' . $clean_rel;
			if ( file_exists( $content_static ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Resolve icons for the Web App Manifest and Apple Touch Icon.
	 *
	 * Supports site-specific icon folders under static/png/{slug}/, WordPress
	 * custom site icon (get_site_icon_url), and default Modern WordPress fallback.
	 *
	 * @return array{
	 *     icons: array<int, array{src: string, sizes: string, type: string, purpose: string}>,
	 *     apple_touch_icon: string,
	 *     source: string,
	 *     site_slug: string
	 * }
	 */
	public function resolve_icons(): array {
		$site_slug = $this->get_active_site_slug();

		$candidates = array( $site_slug );
		if ( 'govmint' === $site_slug ) {
			$candidates[] = 'government';
		} elseif ( 'nhtfs' === $site_slug ) {
			$candidates[] = 'notheretofuckspiders';
		}

		// 1. Check site-specific static folders under static/png/{folder}/
		foreach ( $candidates as $folder ) {
			$icon_192_rel = "png/{$folder}/favicon-192.png";
			if ( $this->static_file_exists( $icon_192_rel ) ) {
				$icon_512_src = $this->static_file_exists( "png/{$folder}/favicon-512.png" )
					? "/png/{$folder}/favicon-512.png"
					: ( $this->static_file_exists( "png/{$folder}/favicon.png" ) ? "/png/{$folder}/favicon.png" : '/png/favicon-512.png' );

				$svg_src = $this->static_file_exists( "svg/{$folder}/favicon.svg" )
					? "/svg/{$folder}/favicon.svg"
					: '/svg/favicon.svg';

				$apple_icon = $this->static_file_exists( "png/{$folder}/apple-touch-icon.png" )
					? "/png/{$folder}/apple-touch-icon.png"
					: "/png/{$folder}/favicon-192.png";

				$icons = array(
					array(
						'src'     => "/png/{$folder}/favicon-192.png",
						'sizes'   => '192x192',
						'type'    => 'image/png',
						'purpose' => 'any',
					),
					array(
						'src'     => $icon_512_src,
						'sizes'   => '512x512',
						'type'    => 'image/png',
						'purpose' => 'any',
					),
					array(
						'src'     => $svg_src,
						'sizes'   => 'any',
						'type'    => 'image/svg+xml',
						'purpose' => 'maskable',
					),
				);

				if ( function_exists( 'apply_filters' ) ) {
					$icons      = (array) \apply_filters( 'mwp_pwa_manifest_icons', $icons, $folder );
					$apple_icon = (string) \apply_filters( 'mwp_pwa_apple_touch_icon', $apple_icon, $folder );
				}

				return array(
					'icons'            => $icons,
					'apple_touch_icon' => $apple_icon,
					'source'           => "static_folder:{$folder}",
					'site_slug'        => $site_slug,
				);
			}
		}

		// 2. Check WordPress Core Site Icon (if custom and not default brand attachment 105).
		if ( function_exists( 'has_site_icon' ) && \has_site_icon() ) {
			$icon_id    = function_exists( 'get_option' ) ? (int) \get_option( 'site_icon' ) : 0;
			$is_default = ( 105 === $icon_id );

			if ( ! $is_default && function_exists( 'get_site_icon_url' ) ) {
				$url_192 = (string) \get_site_icon_url( 192 );
				$url_512 = (string) \get_site_icon_url( 512 );
				$url_180 = (string) \get_site_icon_url( 180 );

				if ( '' !== $url_192 && '' !== $url_512 ) {
					$apple_icon = '' !== $url_180 ? $url_180 : $url_192;
					$icons      = array(
						array(
							'src'     => $url_192,
							'sizes'   => '192x192',
							'type'    => 'image/png',
							'purpose' => 'any',
						),
						array(
							'src'     => $url_512,
							'sizes'   => '512x512',
							'type'    => 'image/png',
							'purpose' => 'any',
						),
						array(
							'src'     => '/svg/favicon.svg',
							'sizes'   => 'any',
							'type'    => 'image/svg+xml',
							'purpose' => 'maskable',
						),
					);

					if ( function_exists( 'apply_filters' ) ) {
						$icons      = (array) \apply_filters( 'mwp_pwa_manifest_icons', $icons, $site_slug );
						$apple_icon = (string) \apply_filters( 'mwp_pwa_apple_touch_icon', $apple_icon, $site_slug );
					}

					return array(
						'icons'            => $icons,
						'apple_touch_icon' => $apple_icon,
						'source'           => 'wp_site_icon',
						'site_slug'        => $site_slug,
					);
				}
			}
		}

		// 3. Fallback to default Modern WordPress icons.
		$icons      = array(
			array(
				'src'     => '/png/favicon-192.png',
				'sizes'   => '192x192',
				'type'    => 'image/png',
				'purpose' => 'any',
			),
			array(
				'src'     => '/png/favicon-512.png',
				'sizes'   => '512x512',
				'type'    => 'image/png',
				'purpose' => 'any',
			),
			array(
				'src'     => '/svg/favicon.svg',
				'sizes'   => 'any',
				'type'    => 'image/svg+xml',
				'purpose' => 'maskable',
			),
		);
		$apple_icon = '/png/apple-touch-icon.png';

		if ( function_exists( 'apply_filters' ) ) {
			$icons      = (array) \apply_filters( 'mwp_pwa_manifest_icons', $icons, 'default' );
			$apple_icon = (string) \apply_filters( 'mwp_pwa_apple_touch_icon', $apple_icon, 'default' );
		}

		return array(
			'icons'            => $icons,
			'apple_touch_icon' => $apple_icon,
			'source'           => 'default_fallback',
			'site_slug'        => $site_slug,
		);
	}

	/**
	 * Generate manifest specification payload.
	 *
	 * @param WP_REST_Request|null $request Optional REST request.
	 * @return array<string, mixed>
	 */
	public function get_manifest_data( ?WP_REST_Request $request = null ): array {
		$settings  = SettingsService::get_instance();
		$site_name = $settings->get_string( 'app_name' );
		if ( '' === $site_name ) {
			$site_name = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
		}
		if ( '' === $site_name ) {
			$site_name = 'Modern WordPress';
		}

		$short_name = $settings->get_string( 'short_name' );
		if ( '' === $short_name ) {
			$short_name = mb_substr( $site_name, 0, 12 );
		}

		$description = $settings->get_string( 'description' );
		if ( '' === $description && function_exists( 'get_bloginfo' ) ) {
			$description = (string) \get_bloginfo( 'description' );
		}

		$start_url      = $settings->get_string( 'start_url', '/' );
		$scope          = function_exists( 'home_url' ) ? (string) \home_url( '/' ) : '/';
		$resolved_icons = $this->resolve_icons();
		$theme_color    = $settings->get_string( 'theme_color', '#3858E9' );
		$bg_color       = $settings->get_string( 'background_color', '#3858E9' );

		$data = array(
			'name'             => $site_name,
			'short_name'       => $short_name,
			'description'      => $description,
			'start_url'        => $start_url,
			'scope'            => $scope,
			'display'          => $settings->get_string( 'display', 'standalone' ),
			'orientation'      => $settings->get_string( 'orientation', 'portrait-primary' ),
			'background_color' => $bg_color,
			'theme_color'      => $theme_color,
			'icons'            => $resolved_icons['icons'],
		);

		if ( function_exists( 'apply_filters' ) ) {
			$data = (array) \apply_filters( 'mwp_pwa_manifest_data', $data, $request );
		}

		return $data;
	}

	/**
	 * REST manifest response handler.
	 *
	 * @param WP_REST_Request $request Request instance.
	 * @return WP_REST_Response
	 */
	public function get_manifest_response( WP_REST_Request $request ): WP_REST_Response {
		if ( ! Plugin::is_active() ) {
			$response = new WP_REST_Response(
				array(
					'code'    => 'mwp_pwa_inactive',
					'message' => \__( 'Modern WordPress PWA is inactive. Modern WordPress Core requires an active API key.', 'mwp-pwa' ),
					'data'    => array( 'status' => 403 ),
				),
				403
			);
			$response->header( 'Content-Type', 'application/json; charset=utf-8' );
			return $response;
		}

		$data     = $this->get_manifest_data( $request );
		$response = new WP_REST_Response( $data, 200 );
		$response->header( 'Content-Type', 'application/manifest+json; charset=utf-8' );
		return $response;
	}

	/**
	 * Output PWA meta and link elements into HTML head.
	 *
	 * If MWP Core lacks an active API key, head tags remain dormant.
	 *
	 * @return void
	 */
	public function inject_head_tags(): void {
		if ( ! Plugin::is_active() ) {
			return;
		}

		$settings     = SettingsService::get_instance();
		$manifest_url = $this->get_manifest_url();
		$site_name    = $settings->get_string( 'app_name' );
		if ( '' === $site_name && function_exists( 'get_bloginfo' ) ) {
			$site_name = (string) \get_bloginfo( 'name' );
		}
		if ( '' === $site_name ) {
			$site_name = 'Modern WordPress';
		}
		$theme_color    = $settings->get_string( 'theme_color', '#3858E9' );
		$resolved_icons = $this->resolve_icons();

		if ( function_exists( 'apply_filters' ) ) {
			$site_name   = (string) \apply_filters( 'mwp_pwa_head_app_name', $site_name );
			$theme_color = (string) \apply_filters( 'mwp_pwa_head_theme_color', $theme_color );
		}

		echo "\n<!-- Modern WordPress PWA -->\n";
		echo '<link rel="manifest" href="' . \esc_url( $manifest_url ) . "\" crossorigin=\"use-credentials\">\n";
		echo '<meta name="theme-color" content="' . \esc_attr( $theme_color ) . "\">\n";
		echo "<meta name=\"mobile-web-app-capable\" content=\"yes\">\n";
		echo "<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n";
		echo "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\">\n";
		echo '<meta name="apple-mobile-web-app-title" content="' . \esc_attr( $site_name ) . "\">\n";
		echo '<link rel="apple-touch-icon" href="' . \esc_url( $resolved_icons['apple_touch_icon'] ) . "\">\n";
		echo "<!-- /Modern WordPress PWA -->\n";
	}
}

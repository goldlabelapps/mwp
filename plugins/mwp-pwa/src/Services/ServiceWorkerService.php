<?php
/**
 * PWA Service Worker Service.
 *
 * Manages Service Worker registration, lifecycle hooks, and offline orchestration.
 *
 * @package ModernWordPress\PWA\Services
 */

declare(strict_types=1);

namespace ModernWordPress\PWA\Services;

use ModernWordPress\PWA\Plugin;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Class ServiceWorkerService
 */
final class ServiceWorkerService {

	/**
	 * REST route namespace.
	 *
	 * @var string
	 */
	public const REST_NAMESPACE = 'mwp-pwa/v1';

	/**
	 * REST service worker route.
	 *
	 * @var string
	 */
	public const SW_ROUTE = '/sw.js';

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
	 * Register hooks and endpoints.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'rest_api_init', array( $this, 'register_routes' ) );
		\add_action( 'wp_footer', array( $this, 'inject_registration_script' ), 20 );
		\add_filter( 'rest_pre_serve_request', array( $this, 'serve_raw_sw_script' ), 10, 4 );
	}

	/**
	 * Register REST API route for service worker script.
	 *
	 * @return void
	 */
	public function register_routes(): void {
		if ( ! function_exists( 'register_rest_route' ) ) {
			return;
		}

		\register_rest_route(
			self::REST_NAMESPACE,
			self::SW_ROUTE,
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'get_sw_response' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * Retrieve service worker endpoint URL.
	 *
	 * @return string
	 */
	public function get_sw_url(): string {
		if ( function_exists( 'rest_url' ) ) {
			return \rest_url( self::REST_NAMESPACE . self::SW_ROUTE );
		}

		$base = function_exists( 'home_url' ) ? \home_url( '/wp-json/' ) : '/wp-json/';
		return rtrim( $base, '/' ) . '/' . self::REST_NAMESPACE . self::SW_ROUTE;
	}

	/**
	 * Generate service worker JavaScript contents.
	 *
	 * @return string
	 */
	public function get_sw_content(): string {
		$version = Plugin::get_version();
		$sw_file = dirname( __DIR__, 2 ) . '/assets/js/sw.js';

		if ( file_exists( $sw_file ) ) {
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
			$content = (string) file_get_contents( $sw_file );
			$content = str_replace( '{{VERSION}}', $version, $content );

			$resolved        = ManifestService::get_instance()->resolve_icons();
			$precache_assets = array( '/' );
			foreach ( $resolved['icons'] as $icon_entry ) {
				if ( ! empty( $icon_entry['src'] ) && ! in_array( $icon_entry['src'], $precache_assets, true ) ) {
					$precache_assets[] = (string) $icon_entry['src'];
				}
			}
			$precache_lines = "const PRECACHE_ASSETS = [\n\t'" . implode( "',\n\t'", $precache_assets ) . "'\n];";
			return (string) preg_replace(
				'/const PRECACHE_ASSETS = \[[^\]]*\];/s',
				$precache_lines,
				$content
			);
		}

		return "/* Modern WordPress PWA Service Worker v{$version} */\n" .
			"self.addEventListener('install', (e) => { self.skipWaiting(); });\n" .
			"self.addEventListener('activate', (e) => { e.waitUntil(clients.claim()); });\n";
	}

	/**
	 * REST handler returning service worker script with required headers.
	 *
	 * @param WP_REST_Request $request Request instance.
	 * @return WP_REST_Response
	 */
	public function get_sw_response( WP_REST_Request $request ): WP_REST_Response {
		if ( ! Plugin::is_active() ) {
			$response = new WP_REST_Response(
				"/* Modern WordPress PWA is inactive. Modern WordPress Core requires an active API key. */\n",
				403
			);
			$response->header( 'Content-Type', 'application/javascript; charset=utf-8' );
			return $response;
		}

		$content  = $this->get_sw_content();
		$response = new WP_REST_Response( $content, 200 );
		$response->header( 'Content-Type', 'application/javascript; charset=utf-8' );
		$response->header( 'Service-Worker-Allowed', '/' );
		return $response;
	}

	/**
	 * Pre-serve filter to stream raw JavaScript without JSON encoding.
	 *
	 * @param bool                   $served  Whether the request has already been served.
	 * @param WP_REST_Response|mixed $result  Result to send to the client.
	 * @param WP_REST_Request        $request Request used to generate the response.
	 * @param mixed                  $server  Server instance.
	 * @return bool
	 */
	public function serve_raw_sw_script( bool $served, $result, $request, $server ): bool {
		$target_route = '/' . ltrim( self::REST_NAMESPACE, '/' ) . self::SW_ROUTE;
		if ( $request->get_route() === $target_route ) {
			if ( ! Plugin::is_active() ) {
				if ( ! headers_sent() ) {
					if ( function_exists( 'status_header' ) ) {
						\status_header( 403 );
					}
					header( 'Content-Type: application/javascript; charset=utf-8' );
				}
				echo "/* Modern WordPress PWA is inactive. Modern WordPress Core requires an active API key. */\n";
				return true;
			}

			if ( ! headers_sent() ) {
				header( 'Content-Type: application/javascript; charset=utf-8' );
				header( 'Service-Worker-Allowed: /' );
			}
			// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo $this->get_sw_content();
			return true;
		}
		return $served;
	}

	/**
	 * Output service worker registration script in footer.
	 *
	 * If MWP Core lacks an active API key, script injection remains dormant.
	 *
	 * @return void
	 */
	public function inject_registration_script(): void {
		if ( ! Plugin::is_active() ) {
			return;
		}

		if ( ! SettingsService::get_instance()->get_bool( 'enable_service_worker', true ) ) {
			return;
		}

		$sw_url = $this->get_sw_url();
		$scope  = function_exists( 'home_url' ) ? \home_url( '/' ) : '/';
		?>
<!-- Modern WordPress PWA Service Worker Registration -->
<script>
if ('serviceWorker' in navigator) {
	window.addEventListener('load', function() {
		navigator.serviceWorker.register('<?php echo \esc_url( $sw_url ); ?>', { scope: '<?php echo \esc_js( $scope ); ?>' })
			.then(function(reg) {
				if (reg.installing) {
					// Service worker installing.
				} else if (reg.active) {
					// Service worker active and controlling scope.
				}
			})
			.catch(function(err) {
				console.warn('MWP PWA Service Worker registration failed:', err);
			});
	});
}
</script>
<!-- /Modern WordPress PWA Service Worker Registration -->
		<?php
	}
}

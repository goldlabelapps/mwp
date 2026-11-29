<?php
/**
 * Modern WordPress WebMCP Service.
 *
 * Implements WebMCP declarative annotations, origin trial meta injection,
 * Permissions-Policy header issuance, and client-side tool script orchestration.
 *
 * @package ModernWordPress\AgenticBrowsing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\AgenticBrowsing\Services;

use ModernWordPress\AgenticBrowsing\Plugin;

/**
 * Class WebMcpService
 */
final class WebMcpService {

	/**
	 * Permissions Policy directive constant.
	 *
	 * @var string
	 */
	public const PERMISSIONS_POLICY_DIRECTIVE = 'tools=(self)';

	/**
	 * Option key for WebMCP configuration.
	 *
	 * @var string
	 */
	public const OPTION_KEY = 'mwp_agentic_browsing_options';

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
		\add_action( 'send_headers', array( $this, 'send_permissions_policy_header' ) );
		\add_action( 'wp_head', array( $this, 'inject_head_tags' ), 2 );
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_agent_assets' ) );
		\add_filter( 'get_search_form', array( $this, 'annotate_search_form' ), 20 );
	}

	/**
	 * Emit Permissions-Policy header enabling the tools directive.
	 *
	 * @return void
	 */
	public function send_permissions_policy_header(): void {
		if ( headers_sent() ) {
			return;
		}

		$options = $this->get_options();
		if ( empty( $options['enable_webmcp'] ) ) {
			return;
		}

		$policy = \apply_filters( 'mwp_agentic_browsing_permissions_policy', self::PERMISSIONS_POLICY_DIRECTIVE );

		if ( ! empty( $policy ) ) {
			header( 'Permissions-Policy: ' . $policy, false );
		}
	}

	/**
	 * Inject WebMCP head tags and discovery links.
	 *
	 * @return void
	 */
	public function inject_head_tags(): void {
		$options = $this->get_options();
		if ( empty( $options['enable_webmcp'] ) ) {
			return;
		}

		// Inject WebMCP Origin Trial token if provided.
		$origin_trial_token = $options['origin_trial_token'] ?? '';
		if ( ! empty( $origin_trial_token ) ) {
			printf(
				'<meta http-equiv="origin-trial" content="%s">' . "\n",
				\esc_attr( (string) $origin_trial_token )
			);
		}

		// Inject WebMCP Tools discovery link pointing to the REST API schema.
		$tools_rest_url = function_exists( 'rest_url' )
			? \rest_url( 'mwp-agentic/v1/tools' )
			: '/wp-json/mwp-agentic/v1/tools';

		printf(
			'<link rel="webmcp-tools" type="application/json" href="%s" title="%s">' . "\n",
			\esc_url( $tools_rest_url ),
			\esc_attr__( 'WebMCP Tools Manifest', 'mwp-agentic-browsing' )
		);
	}

	/**
	 * Enqueue WebMCP imperative tool client script.
	 *
	 * @return void
	 */
	public function enqueue_agent_assets(): void {
		$options = $this->get_options();
		if ( empty( $options['enable_webmcp'] ) ) {
			return;
		}

		$plugin_dir_url = function_exists( 'plugin_dir_url' )
			? \plugin_dir_url( dirname( __DIR__, 2 ) . '/mwp-agentic-browsing.php' )
			: '/wp-content/plugins/mwp-agentic-browsing/';

		$script_url = $plugin_dir_url . 'assets/js/webmcp-agent.js';
		$version    = Plugin::get_version();

		if ( function_exists( 'wp_enqueue_script' ) ) {
			\wp_enqueue_script(
				'mwp-webmcp-agent',
				$script_url,
				array(),
				$version,
				array(
					'strategy'  => 'defer',
					'in_footer' => true,
				)
			);

			$site_name = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
			$rest_url  = function_exists( 'rest_url' ) ? (string) \rest_url() : '/wp-json/';
			$nonce     = function_exists( 'wp_create_nonce' ) ? (string) \wp_create_nonce( 'wp_rest' ) : '';

			$tool_registry = ToolRegistryService::get_instance()->get_registered_tools();

			\wp_localize_script(
				'mwp-webmcp-agent',
				'mwpAgenticBrowsingConfig',
				array(
					'restUrl'   => $rest_url,
					'restNonce' => $nonce,
					'siteName'  => $site_name,
					'tools'     => $tool_registry,
					'version'   => $version,
				)
			);
		}
	}

	/**
	 * Annotate WordPress core search forms with declarative WebMCP attributes.
	 *
	 * @param string $form_html Search form markup.
	 * @return string Annotated form markup.
	 */
	public function annotate_search_form( string $form_html ): string {
		$options = $this->get_options();
		if ( empty( $options['enable_declarative_forms'] ) ) {
			return $form_html;
		}

		// Inject toolname and tooldescription if not already present.
		if ( ! str_contains( $form_html, 'toolname=' ) ) {
			$form_html = preg_replace(
				'/<form\b/i',
				'<form toolname="searchSite" tooldescription="Searches lessons, concepts, and documentation across the website."',
				$form_html,
				1
			) ?? $form_html;
		}

		// Inject toolparamdescription into the search input if not present.
		if ( ! str_contains( $form_html, 'toolparamdescription=' ) ) {
			$form_html = preg_replace(
				'/(<input\b[^>]*name=["\']s["\'][^>]*)/i',
				'$1 toolparamdescription="The search keyword or topic phrase to look up."',
				$form_html,
				1
			) ?? $form_html;
		}

		return (string) \apply_filters( 'mwp_agentic_browsing_search_form_html', $form_html );
	}

	/**
	 * Retrieve plugin options with safe defaults.
	 *
	 * @return array<string, mixed>
	 */
	public function get_options(): array {
		$defaults = array(
			'enable_webmcp'            => true,
			'enable_declarative_forms' => true,
			'enable_llms_txt'          => true,
			'enable_a11y_tree'         => true,
			'enable_cls_stability'     => true,
			'origin_trial_token'       => '',
		);

		if ( ! function_exists( 'get_option' ) ) {
			return $defaults;
		}

		$options = \get_option( self::OPTION_KEY, $defaults );
		if ( ! is_array( $options ) ) {
			return $defaults;
		}

		return array_merge( $defaults, $options );
	}
}

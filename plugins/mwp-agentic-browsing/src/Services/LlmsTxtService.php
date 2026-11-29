<?php
/**
 * Modern WordPress LLMS.txt Service.
 *
 * Serves machine-readable summaries at domain root (/llms.txt and /llms-full.txt)
 * to satisfy Lighthouse agentic discoverability criteria and guide AI agents.
 *
 * @package ModernWordPress\AgenticBrowsing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\AgenticBrowsing\Services;

use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Class LlmsTxtService
 */
final class LlmsTxtService {

	/**
	 * Query variable name.
	 *
	 * @var string
	 */
	public const QUERY_VAR = 'mwp_llms_txt';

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
		\add_action( 'init', array( $this, 'add_rewrite_rules' ) );
		\add_filter( 'query_vars', array( $this, 'register_query_vars' ) );
		\add_action( 'template_redirect', array( $this, 'handle_request' ), 1 );
		\add_action( 'wp_head', array( $this, 'inject_head_link' ), 3 );
		\add_action( 'rest_api_init', array( $this, 'register_routes' ) );
	}

	/**
	 * Add rewrite rules for /llms.txt and /llms-full.txt.
	 *
	 * @return void
	 */
	public function add_rewrite_rules(): void {
		if ( function_exists( 'add_rewrite_rule' ) ) {
			\add_rewrite_rule( '^llms\.txt$', 'index.php?' . self::QUERY_VAR . '=standard', 'top' );
			\add_rewrite_rule( '^llms-full\.txt$', 'index.php?' . self::QUERY_VAR . '=full', 'top' );
		}
	}

	/**
	 * Register query variables with WordPress.
	 *
	 * @param array<int, string> $vars Existing query vars.
	 * @return array<int, string> Filtered query vars.
	 */
	public function register_query_vars( array $vars ): array {
		$vars[] = self::QUERY_VAR;
		return $vars;
	}

	/**
	 * Inject link tag into HTML head pointing to /llms.txt.
	 *
	 * @return void
	 */
	public function inject_head_link(): void {
		$home_url = function_exists( 'home_url' ) ? \home_url( '/llms.txt' ) : '/llms.txt';
		printf(
			'<link rel="alternate" type="text/markdown" href="%s" title="%s">' . "\n",
			\esc_url( $home_url ),
			\esc_attr__( 'LLM Machine Summary', 'mwp-agentic-browsing' )
		);
	}

	/**
	 * Intercept /llms.txt or /llms-full.txt requests and render text payload.
	 *
	 * @return void
	 */
	public function handle_request(): void {
		$query_val = function_exists( 'get_query_var' ) ? \get_query_var( self::QUERY_VAR ) : '';

		if ( empty( $query_val ) && isset( $_SERVER['REQUEST_URI'] ) ) {
			// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
			$raw_uri = wp_unslash( (string) $_SERVER['REQUEST_URI'] );
			$path    = (string) wp_parse_url( $raw_uri, PHP_URL_PATH );
			$trimmed = rtrim( $path, '/' );
			if ( '/llms.txt' === $trimmed ) {
				$query_val = 'standard';
			} elseif ( '/llms-full.txt' === $trimmed ) {
				$query_val = 'full';
			}
		}

		if ( 'standard' !== $query_val && 'full' !== $query_val ) {
			return;
		}

		$is_full = 'full' === $query_val;
		$content = $this->generate_llms_content( $is_full );

		if ( ! headers_sent() ) {
			header( 'Content-Type: text/plain; charset=utf-8' );
			header( 'X-Robots-Tag: noindex, follow' );
		}

		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Plain text markdown payload.
		echo $content;
		exit;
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
			'mwp-agentic/v1',
			'/llms.txt',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_get_llms_txt' ),
				'permission_callback' => '__return_true',
			)
		);

		\register_rest_route(
			'mwp-agentic/v1',
			'/md/(?P<slug>[a-zA-Z0-9_-]+)',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_get_markdown_doc' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * REST route callback for /llms.txt.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response REST response object.
	 */
	public function rest_get_llms_txt( WP_REST_Request $request ): WP_REST_Response {
		unset( $request );
		$content  = $this->generate_llms_content( false );
		$response = new WP_REST_Response( array( 'content' => $content ), 200 );
		$response->header( 'Content-Type', 'text/plain; charset=utf-8' );
		return $response;
	}

	/**
	 * REST route callback for streaming a curated markdown document.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response|WP_Error REST response or WP_Error.
	 */
	public function rest_get_markdown_doc( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$raw_slug = (string) $request->get_param( 'slug' );
		$slug     = function_exists( 'sanitize_file_name' ) ? \sanitize_file_name( $raw_slug ) : basename( $raw_slug );

		if ( empty( $slug ) ) {
			return new WP_Error( 'invalid_slug', 'Missing or invalid markdown slug.', array( 'status' => 400 ) );
		}

		$file = dirname( __DIR__, 2 ) . '/assets/md/' . $slug . '.md';

		if ( ! file_exists( $file ) || ! is_readable( $file ) ) {
			return new WP_Error( 'not_found', sprintf( 'Markdown document "%s" was not found.', $slug ), array( 'status' => 404 ) );
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$content  = (string) file_get_contents( $file );
		$response = new WP_REST_Response(
			array(
				'slug'    => $slug,
				'content' => $content,
			),
			200
		);
		$response->header( 'Content-Type', 'text/markdown; charset=utf-8' );
		$response->header( 'X-Robots-Tag', 'noindex, follow' );

		return $response;
	}

	/**
	 * Discover and parse curated markdown documents from assets/md/.
	 *
	 * @return array<int, array<string, string>> Array of document descriptor arrays.
	 */
	public function get_curated_markdown_documents(): array {
		$md_dir = dirname( __DIR__, 2 ) . '/assets/md';
		if ( ! is_dir( $md_dir ) ) {
			return array();
		}

		$files = glob( $md_dir . '/*.md' );
		if ( false === $files || empty( $files ) ) {
			return array();
		}

		$docs     = array();
		$site_url = function_exists( 'home_url' ) ? (string) \home_url() : 'https://modern-wordpress.pro';

		foreach ( $files as $file ) {
			$slug  = basename( $file, '.md' );
			$title = ucfirst( str_replace( array( '-', '_' ), ' ', $slug ) );

			// Read first line to check for markdown heading.
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
			$content = (string) file_get_contents( $file, false, null, 0, 1024 );
			if ( preg_match( '/^#[ \t]+(.+)$/m', $content, $matches ) ) {
				$title = trim( $matches[1] );
			}

			$docs[] = array(
				'slug'  => $slug,
				'title' => $title,
				'url'   => $site_url . '/wp-json/mwp-agentic/v1/md/' . $slug,
				'path'  => $file,
			);
		}

		return $docs;
	}

	/**
	 * Generate structured llms.txt content.
	 *
	 * @param bool $is_full Whether to generate the full comprehensive documentation index.
	 * @return string Markdown formatted content.
	 */
	public function generate_llms_content( bool $is_full = false ): string {
		$site_name = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
		$site_desc = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'description' ) : 'Agentic Engineering for Modern WordPress';
		$site_url  = function_exists( 'home_url' ) ? (string) \home_url() : 'https://modern-wordpress.pro';

		$out   = array();
		$out[] = '# ' . $site_name;
		$out[] = '';
		$out[] = '> ' . $site_desc;
		$out[] = '';
		$out[] = '## Overview';
		$out[] = '';
		$out[] = 'This site implements Google Lighthouse Agentic Browsing standards, WebMCP tool declarations, and clean semantic architecture for autonomous AI agents and returning developers.';
		$out[] = '';
		$out[] = '- Site URL: ' . $site_url;
		$out[] = '- WebMCP Tools: ' . $site_url . '/wp-json/mwp-agentic/v1/tools';
		$out[] = '- Full Documentation: ' . $site_url . '/llms-full.txt';
		$out[] = '';
		$out[] = '## Core Sections & Curriculum';
		$out[] = '';
		$out[] = '- [' . $site_name . ' Home](' . $site_url . '/): Primary platform laboratory and reference architecture.';
		$out[] = '- [Architecture & Runbooks](' . $site_url . '/wp-json/mwp-agentic/v1/md/monorepo-security-and-architecture): Container topology, Caddy reverse proxy, and zero-trust guidelines.';
		$out[] = '- [Curriculum Tags & Taxonomies](' . $site_url . '/tags/): Plain British English explanations of modern WordPress concepts.';
		$out[] = '';
		$out[] = '## Available WebMCP Tools';
		$out[] = '';
		$out[] = 'AI agents navigating this site can invoke structured WebMCP tools via `document.modelContext`:';
		$out[] = '';
		$out[] = '1. `search_content`: Search lessons, engineering concepts, and architectural runbooks by query keyword.';
		$out[] = '2. `get_site_context`: Retrieve current platform state, active curriculum stages, and REST endpoints.';
		$out[] = '3. `navigate_to`: Programmatically transition to target lessons or documentation anchors.';
		$out[] = '4. `submit_inquiry`: Submit structured inquiries or developer feedback directly to the backend.';
		$out[] = '5. `get_documentation`: Retrieve curated markdown specifications directly into the model context by slug.';
		$out[] = '';
		$out[] = '## Curated Machine Documentation';
		$out[] = '';
		$out[] = 'Authoritative markdown specifications stored in plugin assets for autonomous agents:';
		$out[] = '';

		$curated = $this->get_curated_markdown_documents();
		if ( ! empty( $curated ) ) {
			foreach ( $curated as $doc ) {
				$out[] = '- [' . $doc['title'] . '](' . $doc['url'] . ') (slug: `' . $doc['slug'] . '`)';
			}
		} else {
			$out[] = '- [Architecture Overview](' . $site_url . '/wp-json/mwp-agentic/v1/md/architecture) (slug: `architecture`)';
		}
		$out[] = '';
		$out[] = '## Agent Guidance & Interaction Rules';
		$out[] = '';
		$out[] = '- Rely on semantic landmark regions (`<header role="banner">`, `<main id="main-content">`, `<footer role="contentinfo">`).';
		$out[] = '- Form fields declare programmatic names and `toolparamdescription` annotations for direct actuation.';
		$out[] = '- All interactive targets maintain minimum 44x44 CSS px dimensions with visible focus rings.';

		if ( $is_full ) {
			$out[] = '';
			$out[] = '## Comprehensive Technical Manuals';
			$out[] = '';
			$out[] = '- [Full Site Editing Theme Architecture](' . $site_url . '/wp-json/mwp-agentic/v1/md/child-themes-vs-modern-block-themes): Modern block themes vs legacy child themes.';
			$out[] = '- [PSR-4 Plugin Modularization & Safe Updates](' . $site_url . '/wp-json/mwp-agentic/v1/md/plugin-lifecycle-and-safe-updates): PSR-4 autoloading and third-party plugin hygiene.';
			$out[] = '- [Zero Trust Security & Nonce Verification](' . $site_url . '/wp-json/mwp-agentic/v1/md/zero-trust-security): Nonce governance, contextual output escaping, and prepared queries.';
			$out[] = '- [Agentic Browsing & WebMCP Engineering](' . $site_url . '/wp-json/mwp-agentic/v1/md/agentic-browsing-and-webmcp): Google Lighthouse agentic browsing and WebMCP tools.';
			$out[] = '- [Government AI Guidance & Compliance Framework](' . $site_url . '/wp-json/mwp-agentic/v1/md/government-ai-guidance): CDDO framework, ATRS transparency, and public sector standards.';
		}

		$markdown = implode( "\n", $out ) . "\n";

		if ( function_exists( 'apply_filters' ) ) {
			return (string) \apply_filters( 'mwp_agentic_browsing_llms_content', $markdown, $is_full );
		}

		return $markdown;
	}
}

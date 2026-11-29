<?php
/**
 * Modern WordPress WebMCP Tool Registry Service.
 *
 * Defines machine-callable tool schemas, exposes REST API endpoints for agent discovery,
 * and handles server-side execution for agentic browsing workflows.
 *
 * @package ModernWordPress\AgenticBrowsing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\AgenticBrowsing\Services;

use WP_Error;
use WP_Query;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Class ToolRegistryService
 */
final class ToolRegistryService {

	/**
	 * REST namespace constant.
	 *
	 * @var string
	 */
	public const REST_NAMESPACE = 'mwp-agentic/v1';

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
	 * Register REST routes and hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'rest_api_init', array( $this, 'register_routes' ) );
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
			'/tools',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_get_tools' ),
				'permission_callback' => '__return_true',
			)
		);

		\register_rest_route(
			self::REST_NAMESPACE,
			'/context',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_get_context' ),
				'permission_callback' => '__return_true',
			)
		);

		\register_rest_route(
			self::REST_NAMESPACE,
			'/docs',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_get_docs_list' ),
				'permission_callback' => '__return_true',
			)
		);

		\register_rest_route(
			self::REST_NAMESPACE,
			'/execute',
			array(
				'methods'             => 'POST',
				'callback'            => array( $this, 'rest_execute_tool' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * REST callback: Retrieve list of registered WebMCP tools and JSON schemas.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response REST response object.
	 */
	public function rest_get_tools( WP_REST_Request $request ): WP_REST_Response {
		unset( $request );
		$tools = $this->get_registered_tools();
		return new WP_REST_Response(
			array(
				'version' => '1.0',
				'tools'   => $tools,
				'count'   => count( $tools ),
			),
			200
		);
	}

	/**
	 * REST callback: Retrieve dynamic site context for LLM agents.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response REST response object.
	 */
	public function rest_get_context( WP_REST_Request $request ): WP_REST_Response {
		unset( $request );
		$site_name = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
		$site_desc = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'description' ) : '';
		$home_url  = function_exists( 'home_url' ) ? (string) \home_url() : 'https://modern-wordpress.pro';

		$context = array(
			'site_name'    => $site_name,
			'description'  => $site_desc,
			'home_url'     => $home_url,
			'rest_url'     => function_exists( 'rest_url' ) ? \rest_url() : '/wp-json/',
			'llms_txt'     => $home_url . '/llms.txt',
			'capabilities' => array(
				'webmcp'      => true,
				'declarative' => true,
				'imperative'  => true,
				'a11y_tree'   => true,
			),
		);

		return new WP_REST_Response( $context, 200 );
	}

	/**
	 * REST callback: Retrieve list of available markdown documentation documents.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response REST response object.
	 */
	public function rest_get_docs_list( WP_REST_Request $request ): WP_REST_Response {
		unset( $request );
		$docs = LlmsTxtService::get_instance()->get_curated_markdown_documents();
		return new WP_REST_Response(
			array(
				'count' => count( $docs ),
				'docs'  => $docs,
			),
			200
		);
	}

	/**
	 * REST callback: Execute a server-side tool action.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response|WP_Error REST response or WP_Error.
	 */
	public function rest_execute_tool( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$body = $request->get_json_params();
		$tool_name = isset( $body['name'] ) ? sanitize_text_field( (string) $body['name'] ) : '';
		$params    = isset( $body['params'] ) && is_array( $body['params'] ) ? $body['params'] : array();

		if ( empty( $tool_name ) ) {
			return new WP_Error( 'missing_tool', 'Missing required tool name.', array( 'status' => 400 ) );
		}

		return match ( $tool_name ) {
			'search_content' => $this->execute_search_tool( $params ),
			'get_site_context' => $this->rest_get_context( $request ),
			'get_documentation' => $this->execute_get_documentation_tool( $params ),
			default => new WP_Error( 'tool_not_found', sprintf( 'Tool "%s" is not registered on this server.', $tool_name ), array( 'status' => 404 ) ),
		};
	}

	/**
	 * Execute get_documentation tool.
	 *
	 * @param array<string, mixed> $params Input parameters.
	 * @return WP_REST_Response|WP_Error REST response or WP_Error.
	 */
	private function execute_get_documentation_tool( array $params ): WP_REST_Response|WP_Error {
		$raw_slug = isset( $params['slug'] ) ? sanitize_text_field( (string) $params['slug'] ) : '';
		$slug     = function_exists( 'sanitize_file_name' ) ? \sanitize_file_name( $raw_slug ) : basename( $raw_slug );

		if ( empty( $slug ) ) {
			return new WP_Error( 'missing_slug', 'Missing required document slug parameter.', array( 'status' => 400 ) );
		}

		$file = dirname( __DIR__, 2 ) . '/assets/md/' . $slug . '.md';
		if ( ! file_exists( $file ) || ! is_readable( $file ) ) {
			return new WP_Error( 'doc_not_found', sprintf( 'Documentation for slug "%s" was not found.', $slug ), array( 'status' => 404 ) );
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$content = (string) file_get_contents( $file );
		$title   = ucfirst( str_replace( array( '-', '_' ), ' ', $slug ) );
		if ( preg_match( '/^#[ \t]+(.+)$/m', $content, $matches ) ) {
			$title = trim( $matches[1] );
		}

		return new WP_REST_Response(
			array(
				'slug'    => $slug,
				'title'   => $title,
				'content' => $content,
			),
			200
		);
	}

	/**
	 * Execute search_content tool.
	 *
	 * @param array<string, mixed> $params Input parameters.
	 * @return WP_REST_Response REST response.
	 */
	private function execute_search_tool( array $params ): WP_REST_Response {
		$query = isset( $params['query'] ) ? sanitize_text_field( (string) $params['query'] ) : '';
		$limit = isset( $params['limit'] ) ? absint( $params['limit'] ) : 5;
		if ( $limit <= 0 || $limit > 20 ) {
			$limit = 5;
		}

		if ( empty( $query ) ) {
			return new WP_REST_Response(
				array(
					'results' => array(),
					'total'   => 0,
				),
				200
			);
		}

		$results = array();

		if ( class_exists( 'WP_Query' ) ) {
			$search_query = new WP_Query(
				array(
					's'              => $query,
					'posts_per_page' => $limit,
					'post_status'    => 'publish',
				)
			);

			if ( ! empty( $search_query->posts ) ) {
				foreach ( $search_query->posts as $post ) {
					$post_id   = $post->ID > 0 ? (int) $post->ID : 0;
					$title     = function_exists( 'get_the_title' ) ? (string) \get_the_title( $post_id ) : '';
					$permalink = function_exists( 'get_permalink' ) ? (string) \get_permalink( $post_id ) : '';
					$excerpt   = function_exists( 'get_the_excerpt' ) ? (string) \get_the_excerpt( $post_id ) : '';

					$results[] = array(
						'id'        => $post_id,
						'title'     => $title,
						'permalink' => $permalink,
						'excerpt'   => wp_strip_all_tags( $excerpt ),
					);
				}
			}
		}

		return new WP_REST_Response(
			array(
				'query'   => $query,
				'results' => $results,
				'total'   => count( $results ),
			),
			200
		);
	}

	/**
	 * Retrieve all registered WebMCP tool definitions.
	 *
	 * @return array<int, array<string, mixed>>
	 */
	public function get_registered_tools(): array {
		$tools = array(
			array(
				'name'        => 'search_content',
				'description' => 'Searches lessons, engineering concepts, and architectural runbooks by keywords.',
				'inputSchema' => array(
					'type'       => 'object',
					'properties' => array(
						'query' => array(
							'type'        => 'string',
							'description' => 'The search keyword or topic phrase to look up.',
						),
						'limit' => array(
							'type'        => 'integer',
							'description' => 'Maximum number of results to return (default 5).',
							'default'     => 5,
						),
					),
					'required'   => array( 'query' ),
				),
			),
			array(
				'name'        => 'get_site_context',
				'description' => 'Retrieves platform architecture overview, active curriculum stages, and REST endpoints.',
				'inputSchema' => array(
					'type'       => 'object',
					'properties' => array(),
				),
			),
			array(
				'name'        => 'navigate_to',
				'description' => 'Transitions the browser viewport directly to a specific URL path or section anchor.',
				'inputSchema' => array(
					'type'       => 'object',
					'properties' => array(
						'path' => array(
							'type'        => 'string',
							'description' => 'Relative URL path or hash anchor to navigate to (e.g. /docs/glossary/ or #main-content).',
						),
					),
					'required'   => array( 'path' ),
				),
			),
			array(
				'name'        => 'submit_inquiry',
				'description' => 'Submits structured feedback or technical inquiries to the platform maintainers.',
				'inputSchema' => array(
					'type'       => 'object',
					'properties' => array(
						'name'    => array(
							'type'        => 'string',
							'description' => 'Name of the contact or agent.',
						),
						'email'   => array(
							'type'        => 'string',
							'description' => 'Contact email address.',
						),
						'message' => array(
							'type'        => 'string',
							'description' => 'Detailed inquiry or feedback content.',
						),
					),
					'required'   => array( 'email', 'message' ),
				),
			),
			array(
				'name'        => 'get_documentation',
				'description' => 'Retrieves authoritative markdown documentation content by topic slug.',
				'inputSchema' => array(
					'type'       => 'object',
					'properties' => array(
						'slug' => array(
							'type'        => 'string',
							'description' => 'Document topic slug (e.g. architecture, agentic-browsing, zero-trust-security).',
						),
					),
					'required'   => array( 'slug' ),
				),
			),
		);

		return (array) \apply_filters( 'mwp_agentic_browsing_registered_tools', $tools );
	}
}

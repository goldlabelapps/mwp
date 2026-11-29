<?php
/**
 * Modern WordPress Page Taxonomies Service.
 *
 * Enables standard categories and tags on hierarchical pages and ensures
 * pages are seamlessly included in category and tag archive queries.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

/**
 * Class PageTaxonomyService
 */
final class PageTaxonomyService {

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
	 * Register hooks and filters into WordPress lifecycle.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'register_taxonomies' ) );
		\add_action( 'pre_get_posts', array( $this, 'filter_archive_queries' ) );
	}

	/**
	 * Register category and post_tag taxonomies for pages.
	 *
	 * @return void
	 */
	public function register_taxonomies(): void {
		if ( ! SettingsService::get_instance()->get_bool( 'enable_page_taxonomies', true ) ) {
			return;
		}

		// Bind standard categories and tags to hierarchical pages.
		\register_taxonomy_for_object_type( 'category', 'page' );
		\register_taxonomy_for_object_type( 'post_tag', 'page' );
	}

	/**
	 * Include pages in category and tag archive queries alongside posts.
	 *
	 * @param mixed $query The active query instance.
	 * @return void
	 */
	public function filter_archive_queries( mixed $query ): void {
		if ( ! is_object( $query ) || ! method_exists( $query, 'is_main_query' ) ) {
			return;
		}

		if ( function_exists( 'is_admin' ) && \is_admin() ) {
			return;
		}

		if ( ! $query->is_main_query() ) {
			return;
		}

		if ( ! SettingsService::get_instance()->get_bool( 'enable_page_taxonomies', true ) ) {
			return;
		}

		$is_category = method_exists( $query, 'is_category' ) && (bool) $query->is_category();
		$is_tag      = method_exists( $query, 'is_tag' ) && (bool) $query->is_tag();

		if ( $is_category || $is_tag ) {
			$post_type = method_exists( $query, 'get' ) ? $query->get( 'post_type' ) : null;

			if ( empty( $post_type ) || 'post' === $post_type ) {
				if ( method_exists( $query, 'set' ) ) {
					$query->set( 'post_type', array( 'post', 'page' ) );
				}
			} elseif ( is_array( $post_type ) && ! in_array( 'page', $post_type, true ) ) {
				$post_type[] = 'page';
				if ( method_exists( $query, 'set' ) ) {
					$query->set( 'post_type', $post_type );
				}
			}
		}
	}
}

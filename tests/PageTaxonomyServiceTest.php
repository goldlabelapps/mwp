<?php
/**
 * PageTaxonomyService Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\PageTaxonomyService;
use ModernWordPress\Core\Services\SettingsService;
use PHPUnit\Framework\TestCase;

/**
 * Class PageTaxonomyServiceTest
 */
final class PageTaxonomyServiceTest extends TestCase {

	protected function setUp(): void {
		parent::setUp();
		$GLOBALS['wp_actions']                   = array();
		$GLOBALS['wp_options']                   = array();
		$GLOBALS['wp_taxonomies_for_object_type'] = array();
		$GLOBALS['wp_is_admin']                  = false;
	}

	public function test_singleton_instance(): void {
		$instance1 = PageTaxonomyService::get_instance();
		$instance2 = PageTaxonomyService::get_instance();
		$this->assertSame( $instance1, $instance2 );
	}

	public function test_register_attaches_lifecycle_hooks(): void {
		$service = PageTaxonomyService::get_instance();
		$service->register();

		$this->assertArrayHasKey( 'init', $GLOBALS['wp_actions'] );
		$this->assertArrayHasKey( 'pre_get_posts', $GLOBALS['wp_actions'] );

		$has_init_hook = false;
		foreach ( $GLOBALS['wp_actions']['init'] as $action ) {
			if ( $action['callback'] === array( $service, 'register_taxonomies' ) ) {
				$has_init_hook = true;
				break;
			}
		}
		$this->assertTrue( $has_init_hook );

		$has_query_hook = false;
		foreach ( $GLOBALS['wp_actions']['pre_get_posts'] as $action ) {
			if ( $action['callback'] === array( $service, 'filter_archive_queries' ) ) {
				$has_query_hook = true;
				break;
			}
		}
		$this->assertTrue( $has_query_hook );
	}

	public function test_register_taxonomies_binds_category_and_tag_when_enabled(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => true,
		);

		$service = PageTaxonomyService::get_instance();
		$service->register_taxonomies();

		$this->assertArrayHasKey( 'page', $GLOBALS['wp_taxonomies_for_object_type'] );
		$this->assertContains( 'category', $GLOBALS['wp_taxonomies_for_object_type']['page'] );
		$this->assertContains( 'post_tag', $GLOBALS['wp_taxonomies_for_object_type']['page'] );
	}

	public function test_register_taxonomies_bails_when_disabled(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => false,
		);

		$service = PageTaxonomyService::get_instance();
		$service->register_taxonomies();

		$this->assertArrayNotHasKey( 'page', $GLOBALS['wp_taxonomies_for_object_type'] );
	}

	public function test_filter_archive_queries_augments_category_query(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => true,
		);

		$query                = new \WP_Query();
		$query->is_main_query = true;
		$query->is_category   = true;
		$query->set( 'post_type', 'post' );

		$service = PageTaxonomyService::get_instance();
		$service->filter_archive_queries( $query );

		$this->assertSame( array( 'post', 'page' ), $query->get( 'post_type' ) );
	}

	public function test_filter_archive_queries_augments_tag_query(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => true,
		);

		$query                = new \WP_Query();
		$query->is_main_query = true;
		$query->is_tag        = true;

		$service = PageTaxonomyService::get_instance();
		$service->filter_archive_queries( $query );

		$this->assertSame( array( 'post', 'page' ), $query->get( 'post_type' ) );
	}

	public function test_filter_archive_queries_preserves_custom_array(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => true,
		);

		$query                = new \WP_Query();
		$query->is_main_query = true;
		$query->is_category   = true;
		$query->set( 'post_type', array( 'post', 'custom_cpt' ) );

		$service = PageTaxonomyService::get_instance();
		$service->filter_archive_queries( $query );

		$this->assertSame( array( 'post', 'custom_cpt', 'page' ), $query->get( 'post_type' ) );
	}

	public function test_filter_archive_queries_bails_on_secondary_query(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => true,
		);

		$query                = new \WP_Query();
		$query->is_main_query = false;
		$query->is_category   = true;
		$query->set( 'post_type', 'post' );

		$service = PageTaxonomyService::get_instance();
		$service->filter_archive_queries( $query );

		$this->assertSame( 'post', $query->get( 'post_type' ) );
	}

	public function test_filter_archive_queries_bails_when_disabled(): void {
		$GLOBALS['wp_options'][ SettingsService::OPTION_NAME ] = array(
			'enable_page_taxonomies' => false,
		);

		$query                = new \WP_Query();
		$query->is_main_query = true;
		$query->is_category   = true;
		$query->set( 'post_type', 'post' );

		$service = PageTaxonomyService::get_instance();
		$service->filter_archive_queries( $query );

		$this->assertSame( 'post', $query->get( 'post_type' ) );
	}
}

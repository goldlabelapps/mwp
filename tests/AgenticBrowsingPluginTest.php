<?php
/**
 * Modern WordPress Agentic Browsing Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\AgenticBrowsing\Admin\SettingsController;
use ModernWordPress\AgenticBrowsing\Plugin;
use ModernWordPress\AgenticBrowsing\Services\AgentTreeService;
use ModernWordPress\AgenticBrowsing\Services\LlmsTxtService;
use ModernWordPress\AgenticBrowsing\Services\ToolRegistryService;
use ModernWordPress\AgenticBrowsing\Services\WebMcpService;
use PHPUnit\Framework\TestCase;
use WP_REST_Request;

final class AgenticBrowsingPluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_is_admin']           = true;
        $GLOBALS['wp_actions']            = [];
        $GLOBALS['wp_filters']            = [];
        $GLOBALS['wp_rest_routes']        = [];
        $GLOBALS['wp_options']            = [];
        $GLOBALS['wp_menu_pages']         = [];
        $GLOBALS['wp_submenu_pages']      = [];
        $GLOBALS['wp_settings']           = [];
        $GLOBALS['wp_settings_sections']  = [];
        $GLOBALS['wp_settings_fields']    = [];
        $GLOBALS['wp_enqueued_scripts']   = [];
        $GLOBALS['wp_localized_scripts']  = [];
        $GLOBALS['wp_current_user_can']   = ['manage_options' => true];
        $GLOBALS['wp_bloginfo']           = [
            'name'        => 'Modern WordPress Test Platform',
            'description' => 'Agentic Engineering & Architecture Lab',
        ];
    }

    public function test_plugin_singleton_and_version(): void
    {
        $instance1 = Plugin::get_instance();
        $instance2 = Plugin::get_instance();

        $this->assertSame($instance1, $instance2);
        $this->assertNotEmpty(Plugin::get_version());
        $this->assertSame(Plugin::VERSION, Plugin::get_version());
    }

    public function test_plugin_remains_inactive_when_core_lacks_valid_key(): void
    {
        \add_filter('mwp_bypass_api_key_gate', static fn(): bool => false);
        $this->assertFalse(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        // Agentic browsing features must NOT be registered when core is unlicensed
        $this->assertArrayNotHasKey('send_headers', $GLOBALS['wp_actions']);
        $this->assertArrayNotHasKey('wp_head', $GLOBALS['wp_actions']);
        $this->assertArrayNotHasKey('init', $GLOBALS['wp_actions']);
        $this->assertArrayNotHasKey('the_content', $GLOBALS['wp_filters']);
        unset($GLOBALS['wp_filters']['mwp_bypass_api_key_gate']);
    }

    public function test_plugin_boot_registers_orchestrated_hooks(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('a', 32);
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = ['api_key' => $valid_key];
        $this->assertTrue(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        // WebMcpService hooks
        $this->assertArrayHasKey('send_headers', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('wp_head', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('wp_enqueue_scripts', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('get_search_form', $GLOBALS['wp_filters']);

        // LlmsTxtService hooks
        $this->assertArrayHasKey('init', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('query_vars', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('template_redirect', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('rest_api_init', $GLOBALS['wp_actions']);

        // AgentTreeService hooks
        $this->assertArrayHasKey('the_content', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('wp_get_attachment_image_attributes', $GLOBALS['wp_filters']);

        // SettingsController admin hooks
        $this->assertArrayHasKey('admin_menu', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_init', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('plugin_action_links_' . SettingsController::PLUGIN_BASENAME, $GLOBALS['wp_filters']);
    }

    public function test_webmcp_service_options_and_defaults(): void
    {
        $service = WebMcpService::get_instance();
        $options = $service->get_options();

        $this->assertTrue($options['enable_webmcp']);
        $this->assertTrue($options['enable_declarative_forms']);
        $this->assertTrue($options['enable_llms_txt']);
        $this->assertTrue($options['enable_a11y_tree']);
        $this->assertTrue($options['enable_cls_stability']);
        $this->assertSame('', $options['origin_trial_token']);
    }

    public function test_webmcp_declarative_search_form_annotation(): void
    {
        $service = WebMcpService::get_instance();

        $original_html = '<form role="search" method="get" class="search-form" action="/"><label><input type="search" class="search-field" name="s" value=""></label><input type="submit" value="Search"></form>';
        $annotated     = $service->annotate_search_form($original_html);

        $this->assertStringContainsString('toolname="searchSite"', $annotated);
        $this->assertStringContainsString('tooldescription=', $annotated);
        $this->assertStringContainsString('toolparamdescription=', $annotated);
    }

    public function test_webmcp_head_tags_injection(): void
    {
        $service = WebMcpService::get_instance();

        ob_start();
        $service->inject_head_tags();
        $output = ob_get_clean();

        $this->assertStringContainsString('rel="webmcp-tools"', $output);
        $this->assertStringContainsString('/wp-json/mwp-agentic/v1/tools', $output);
    }

    public function test_webmcp_enqueue_agent_assets(): void
    {
        $service = WebMcpService::get_instance();
        $service->enqueue_agent_assets();

        $this->assertArrayHasKey('mwp-webmcp-agent', $GLOBALS['wp_enqueued_scripts']);
        $this->assertArrayHasKey('mwp-webmcp-agent', $GLOBALS['wp_localized_scripts']);
        $this->assertArrayHasKey('mwpAgenticBrowsingConfig', $GLOBALS['wp_localized_scripts']['mwp-webmcp-agent']);

        $config = $GLOBALS['wp_localized_scripts']['mwp-webmcp-agent']['mwpAgenticBrowsingConfig'];
        $this->assertNotEmpty($config['tools']);
        $this->assertSame(Plugin::VERSION, $config['version']);
    }

    public function test_llms_txt_service_content_generation(): void
    {
        $service = LlmsTxtService::get_instance();

        $standard_content = $service->generate_llms_content(false);
        $this->assertStringContainsString('# Modern WordPress Test Platform', $standard_content);
        $this->assertStringContainsString('## Core Sections & Curriculum', $standard_content);
        $this->assertStringContainsString('## Available WebMCP Tools', $standard_content);
        $this->assertStringContainsString('search_content', $standard_content);
        $this->assertStringNotContainsString('## Comprehensive Technical Manuals', $standard_content);

        $full_content = $service->generate_llms_content(true);
        $this->assertStringContainsString('## Comprehensive Technical Manuals', $full_content);
        $this->assertStringContainsString('child-themes-vs-modern-block-themes', $full_content);
    }

    public function test_llms_txt_rest_route(): void
    {
        $service = LlmsTxtService::get_instance();
        $service->register_routes();

        $this->assertArrayHasKey('mwp-agentic/v1', $GLOBALS['wp_rest_routes']);
        $this->assertArrayHasKey('/llms.txt', $GLOBALS['wp_rest_routes']['mwp-agentic/v1']);

        $request  = new WP_REST_Request([], '/wp-json/mwp-agentic/v1/llms.txt');
        $response = $service->rest_get_llms_txt($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertIsArray($data);
        $this->assertArrayHasKey('content', $data);
        $this->assertStringContainsString('# Modern WordPress Test Platform', $data['content']);
    }

    public function test_tool_registry_definitions_and_schemas(): void
    {
        $registry = ToolRegistryService::get_instance();
        $tools    = $registry->get_registered_tools();

        $this->assertCount(5, $tools);

        $tool_names = array_column($tools, 'name');
        $this->assertContains('search_content', $tool_names);
        $this->assertContains('get_site_context', $tool_names);
        $this->assertContains('navigate_to', $tool_names);
        $this->assertContains('submit_inquiry', $tool_names);
        $this->assertContains('get_documentation', $tool_names);

        foreach ($tools as $tool) {
            $this->assertArrayHasKey('name', $tool);
            $this->assertArrayHasKey('description', $tool);
            $this->assertArrayHasKey('inputSchema', $tool);
            $this->assertSame('object', $tool['inputSchema']['type']);
        }
    }

    public function test_tool_registry_rest_get_tools(): void
    {
        $registry = ToolRegistryService::get_instance();
        $registry->register_routes();

        $this->assertArrayHasKey('mwp-agentic/v1', $GLOBALS['wp_rest_routes']);
        $this->assertArrayHasKey('/tools', $GLOBALS['wp_rest_routes']['mwp-agentic/v1']);

        $request  = new WP_REST_Request([], '/wp-json/mwp-agentic/v1/tools');
        $response = $registry->rest_get_tools($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertSame('1.0', $data['version']);
        $this->assertSame(5, $data['count']);
    }

    public function test_tool_registry_rest_get_context(): void
    {
        $registry = ToolRegistryService::get_instance();
        $request  = new WP_REST_Request([], '/wp-json/mwp-agentic/v1/context');
        $response = $registry->rest_get_context($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertSame('Modern WordPress Test Platform', $data['site_name']);
        $this->assertTrue($data['capabilities']['webmcp']);
        $this->assertTrue($data['capabilities']['declarative']);
    }

    public function test_tool_registry_execute_validation(): void
    {
        $registry = ToolRegistryService::get_instance();

        // Missing tool name error
        $request1  = new WP_REST_Request(['params' => []], '/wp-json/mwp-agentic/v1/execute');
        $response1 = $registry->rest_execute_tool($request1);
        $this->assertInstanceOf(\WP_Error::class, $response1);
        $this->assertSame('missing_tool', $response1->get_error_code());

        // Unregistered tool error
        $request2  = new WP_REST_Request(['name' => 'nonexistent_tool'], '/wp-json/mwp-agentic/v1/execute');
        $response2 = $registry->rest_execute_tool($request2);
        $this->assertInstanceOf(\WP_Error::class, $response2);
        $this->assertSame('tool_not_found', $response2->get_error_code());

        // Valid search execution with empty query
        $request3  = new WP_REST_Request(['name' => 'search_content', 'params' => ['query' => '']], '/wp-json/mwp-agentic/v1/execute');
        $response3 = $registry->rest_execute_tool($request3);
        $this->assertInstanceOf(\WP_REST_Response::class, $response3);
        $this->assertSame(200, $response3->get_status());
        $data3 = $response3->get_data();
        $this->assertSame(0, $data3['total']);

        // Valid get_documentation execution
        $request4  = new WP_REST_Request(['name' => 'get_documentation', 'params' => ['slug' => 'architecture']], '/wp-json/mwp-agentic/v1/execute');
        $response4 = $registry->rest_execute_tool($request4);
        $this->assertInstanceOf(\WP_REST_Response::class, $response4);
        $this->assertSame(200, $response4->get_status());
        $data4 = $response4->get_data();
        $this->assertSame('architecture', $data4['slug']);
        $this->assertStringContainsString('Platform Architecture Overview', $data4['content']);

        // Invalid get_documentation execution (missing slug)
        $request5  = new WP_REST_Request(['name' => 'get_documentation', 'params' => []], '/wp-json/mwp-agentic/v1/execute');
        $response5 = $registry->rest_execute_tool($request5);
        $this->assertInstanceOf(\WP_Error::class, $response5);
        $this->assertSame('missing_slug', $response5->get_error_code());

        // Nonexistent document slug
        $request6  = new WP_REST_Request(['name' => 'get_documentation', 'params' => ['slug' => 'unknown_topic']], '/wp-json/mwp-agentic/v1/execute');
        $response6 = $registry->rest_execute_tool($request6);
        $this->assertInstanceOf(\WP_Error::class, $response6);
        $this->assertSame('doc_not_found', $response6->get_error_code());
    }

    public function test_agent_tree_service_content_filtering(): void
    {
        $service = AgentTreeService::get_instance();

        // Image without alt gets empty alt and presentation role for a11y tree node guarantee
        $raw_html  = '<p>Sample <img src="/test.jpg"> element.</p>';
        $filtered  = $service->filter_content_tree($raw_html);
        $this->assertStringContainsString('alt="" role="presentation"', $filtered);

        // Iframe without title gets title attribute
        $raw_iframe = '<iframe src="https://example.com"></iframe>';
        $filtered_iframe = $service->filter_content_tree($raw_iframe);
        $this->assertStringContainsString('title="Embedded Content"', $filtered_iframe);
    }

    public function test_agent_tree_service_image_attributes(): void
    {
        $service = AgentTreeService::get_instance();

        $attrs = $service->enforce_image_dimensions(['src' => 'test.png']);
        $this->assertSame('async', $attrs['decoding']);
        $this->assertSame('lazy', $attrs['loading']);

        $high_priority_attrs = $service->enforce_image_dimensions([
            'src'           => 'hero.png',
            'fetchpriority' => 'high',
        ]);
        $this->assertSame('async', $high_priority_attrs['decoding']);
        $this->assertArrayNotHasKey('loading', $high_priority_attrs);
    }

    public function test_settings_controller_sanitization(): void
    {
        $controller = SettingsController::get_instance();

        $raw_input = [
            'enable_webmcp'            => '1',
            'enable_declarative_forms' => '1',
            'enable_llms_txt'          => '1',
            'enable_a11y_tree'         => '0',
            'origin_trial_token'       => 'test-token-12345',
        ];

        $sanitized = $controller->sanitize_options($raw_input);
        $this->assertTrue($sanitized['enable_webmcp']);
        $this->assertTrue($sanitized['enable_declarative_forms']);
        $this->assertTrue($sanitized['enable_llms_txt']);
        $this->assertFalse($sanitized['enable_a11y_tree']);
        $this->assertSame('test-token-12345', $sanitized['origin_trial_token']);
    }

    public function test_settings_controller_registers_admin_menu(): void
    {
        $GLOBALS['submenu'] = [SettingsController::PARENT_PAGE_SLUG => []];
        $controller = SettingsController::get_instance();
        $controller->register_admin_menu();

        $this->assertArrayHasKey(SettingsController::PARENT_PAGE_SLUG, $GLOBALS['wp_submenu_pages']);
        $this->assertArrayHasKey(SettingsController::PAGE_SLUG, $GLOBALS['wp_submenu_pages'][SettingsController::PARENT_PAGE_SLUG]);

        $entry = $GLOBALS['wp_submenu_pages'][SettingsController::PARENT_PAGE_SLUG][SettingsController::PAGE_SLUG];
        $this->assertSame('Agentic', $entry['page_title']);
        $this->assertSame('Agentic', $entry['menu_title']);
        $this->assertSame('manage_options', $entry['capability']);
    }

    public function test_settings_controller_fallback_menu(): void
    {
        $GLOBALS['submenu'] = [];
        $controller = SettingsController::get_instance();
        $controller->register_admin_menu();

        $this->assertArrayHasKey(SettingsController::PAGE_SLUG, $GLOBALS['wp_menu_pages']);
        $entry = $GLOBALS['wp_menu_pages'][SettingsController::PAGE_SLUG];
        $this->assertSame('Agentic', $entry['page_title']);
        $this->assertSame('dashicons-visibility', $entry['icon_url']);
    }

    public function test_settings_controller_action_links_filter(): void
    {
        $controller = SettingsController::get_instance();
        $links = array_values($controller->filter_plugin_action_links(['deactivate' => '<a href="#">Deactivate</a>']));

        $this->assertCount(2, $links);
        $this->assertStringContainsString('admin.php?page=' . SettingsController::PAGE_SLUG, $links[0]);
        $this->assertStringContainsString('Settings', $links[0]);
    }

    public function test_settings_controller_curated_documents(): void
    {
        $controller = SettingsController::get_instance();
        $docs = $controller->get_curated_documents();

        $this->assertNotEmpty($docs);
        $slugs = array_column($docs, 'slug');
        $this->assertContains('architecture', $slugs);
        $this->assertContains('agentic-browsing-and-webmcp', $slugs);
        $this->assertContains('zero-trust-security', $slugs);
    }

    public function test_settings_controller_render_page(): void
    {
        $controller = SettingsController::get_instance();

        ob_start();
        $controller->render_settings_page();
        $html = (string) ob_get_clean();

        $this->assertNotEmpty($html);
        $this->assertStringContainsString('Agentic Browsing', $html);
        $this->assertStringNotContainsString('Agentic Browsing Settings', $html);
        $this->assertStringContainsString(SettingsController::SETTINGS_GROUP, $html);
        $this->assertStringContainsString('WebMCP Protocol', $html);
        $this->assertStringContainsString('/llms.txt', $html);
        $this->assertStringContainsString('Curated Markdown Knowledge Base', $html);
    }
}

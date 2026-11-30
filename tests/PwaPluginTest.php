<?php
/**
 * Modern WordPress PWA Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\PWA\Admin\SettingsController;
use ModernWordPress\PWA\Plugin;
use ModernWordPress\PWA\Services\ManifestService;
use ModernWordPress\PWA\Services\ServiceWorkerService;
use ModernWordPress\PWA\Services\SettingsService;
use PHPUnit\Framework\TestCase;
use WP_REST_Request;

final class PwaPluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_is_admin']         = true;
        $GLOBALS['submenu']             = [SettingsController::PARENT_PAGE_SLUG => []];
        $GLOBALS['wp_actions']          = [];
        $GLOBALS['wp_rest_routes']      = [];
        $GLOBALS['wp_options']          = [];
        $GLOBALS['wp_menu_pages']       = [];
        $GLOBALS['wp_submenu_pages']    = [];
        $GLOBALS['wp_settings']         = [];
        $GLOBALS['wp_settings_sections']= [];
        $GLOBALS['wp_settings_fields']  = [];
        $GLOBALS['wp_current_user_can'] = ['manage_options' => true];
        $GLOBALS['wp_bloginfo']         = [
            'name'        => 'Modern WordPress Test Site',
            'description' => 'Test Site Description',
        ];
    }

    private function enable_active_core_licence(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('a', 32);
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = [
            'api_key' => $valid_key,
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

    public function test_plugin_remains_completely_inactive_when_core_lacks_valid_key(): void
    {
        \add_filter('mwp_bypass_api_key_gate', static fn(): bool => false);
        $this->assertFalse(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        // PWA feature hooks must NOT be registered when core is unlicensed
        $this->assertArrayNotHasKey('rest_api_init', $GLOBALS['wp_actions']);
        $this->assertArrayNotHasKey('wp_head', $GLOBALS['wp_actions']);
        $this->assertArrayNotHasKey('wp_footer', $GLOBALS['wp_actions']);

        // REST endpoints return 403 inactive
        $manifest_service = ManifestService::get_instance();
        $manifest_resp    = $manifest_service->get_manifest_response(new WP_REST_Request());
        $this->assertSame(403, $manifest_resp->get_status());
        $this->assertSame('mwp_pwa_inactive', $manifest_resp->get_data()['code']);

        // Head tags remain completely empty
        ob_start();
        $manifest_service->inject_head_tags();
        $this->assertEmpty(ob_get_clean());

        // Service worker response returns 403 inactive
        $sw_service = ServiceWorkerService::get_instance();
        $sw_resp    = $sw_service->get_sw_response(new WP_REST_Request());
        $this->assertSame(403, $sw_resp->get_status());

        // Service worker footer registration remains empty
        ob_start();
        $sw_service->inject_registration_script();
        $this->assertEmpty(ob_get_clean());
        unset($GLOBALS['wp_filters']['mwp_bypass_api_key_gate']);
    }

    public function test_plugin_activates_without_api_key_when_gate_is_bypassed(): void
    {
        $this->assertTrue(Plugin::is_active());
        $plugin = Plugin::get_instance();
        $plugin->boot();
        $this->assertArrayHasKey('rest_api_init', $GLOBALS['wp_actions']);
    }

    public function test_plugin_boot_registers_hooks(): void
    {
        $this->enable_active_core_licence();
        $this->assertTrue(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        $this->assertArrayHasKey('rest_api_init', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('wp_head', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('wp_footer', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_menu', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_init', $GLOBALS['wp_actions']);
    }

    public function test_manifest_service_routes_and_data(): void
    {
        $service = ManifestService::get_instance();
        $service->register_routes();

        $this->assertArrayHasKey(ManifestService::REST_NAMESPACE, $GLOBALS['wp_rest_routes']);
        $this->assertArrayHasKey(ManifestService::MANIFEST_ROUTE, $GLOBALS['wp_rest_routes'][ManifestService::REST_NAMESPACE]);

        $data = $service->get_manifest_data();
        $this->assertSame('Modern WordPress Test Site', $data['name']);
        $this->assertSame('standalone', $data['display']);
        $this->assertSame('#0B0F19', $data['theme_color']);
        $this->assertSame('#0B0F19', $data['background_color']);
        $this->assertNotEmpty($data['icons']);
        $this->assertCount(3, $data['icons']);
    }

    public function test_manifest_rest_response(): void
    {
        $this->enable_active_core_licence();

        $service  = ManifestService::get_instance();
        $request  = new WP_REST_Request();
        $response = $service->get_manifest_response($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertSame('Modern WordPress Test Site', $data['name']);

        $headers = $response->get_headers();
        $this->assertArrayHasKey('Content-Type', $headers);
        $this->assertStringContainsString('application/manifest+json', $headers['Content-Type']);
    }

    public function test_manifest_head_tags_injection(): void
    {
        $this->enable_active_core_licence();

        $service = ManifestService::get_instance();

        ob_start();
        $service->inject_head_tags();
        $output = ob_get_clean();

        $this->assertIsString($output);
        $this->assertStringContainsString('<link rel="manifest"', $output);
        $this->assertStringContainsString('name="theme-color" content="#0B0F19"', $output);
        $this->assertStringContainsString('name="mobile-web-app-capable" content="yes"', $output);
        $this->assertStringContainsString('name="apple-mobile-web-app-capable" content="yes"', $output);
    }

    public function test_service_worker_routes_and_response(): void
    {
        $this->enable_active_core_licence();

        $service = ServiceWorkerService::get_instance();
        $service->register_routes();

        $this->assertArrayHasKey(ServiceWorkerService::REST_NAMESPACE, $GLOBALS['wp_rest_routes']);
        $this->assertArrayHasKey(ServiceWorkerService::SW_ROUTE, $GLOBALS['wp_rest_routes'][ServiceWorkerService::REST_NAMESPACE]);

        $content = $service->get_sw_content();
        $this->assertNotEmpty($content);
        $this->assertStringContainsString('mwp-pwa-cache-v' . Plugin::get_version(), $content);

        $request  = new WP_REST_Request();
        $response = $service->get_sw_response($request);

        $this->assertSame(200, $response->get_status());
        $headers = $response->get_headers();
        $this->assertArrayHasKey('Content-Type', $headers);
        $this->assertStringContainsString('application/javascript', $headers['Content-Type']);
        $this->assertArrayHasKey('Service-Worker-Allowed', $headers);
        $this->assertSame('/', $headers['Service-Worker-Allowed']);
    }

    public function test_service_worker_registration_script_injection(): void
    {
        $this->enable_active_core_licence();

        $service = ServiceWorkerService::get_instance();

        ob_start();
        $service->inject_registration_script();
        $output = ob_get_clean();

        $this->assertIsString($output);
        $this->assertStringContainsString('navigator.serviceWorker.register', $output);
        $this->assertStringContainsString('/wp-json/mwp-pwa/v1/sw.js', $output);
    }

    public function test_service_worker_pre_serve_filter(): void
    {
        $this->enable_active_core_licence();

        $service = ServiceWorkerService::get_instance();

        $unrelated_request = new WP_REST_Request([], '/mwp-pwa/v1/unrelated');
        $this->assertFalse($service->serve_raw_sw_script(false, null, $unrelated_request, null));

        $sw_request = new WP_REST_Request([], '/' . ltrim(ServiceWorkerService::REST_NAMESPACE, '/') . ServiceWorkerService::SW_ROUTE);
        ob_start();
        $result = $service->serve_raw_sw_script(false, null, $sw_request, null);
        $output = ob_get_clean();

        $this->assertTrue($result);
        $this->assertIsString($output);
        $this->assertStringContainsString('mwp-pwa-cache-v' . Plugin::get_version(), $output);
    }

    public function test_settings_service_defaults_and_sanitisation(): void
    {
        $service  = SettingsService::get_instance();
        $defaults = $service->get_defaults();

        $this->assertSame('Modern WordPress Test Site', $defaults['app_name']);
        $this->assertSame('standalone', $defaults['display']);
        $this->assertTrue($defaults['enable_service_worker']);
        $this->assertSame('#0B0F19', $defaults['theme_color']);

        // Test sanitisation.
        $raw = [
            'app_name'              => '  Custom App Name  ',
            'short_name'            => 'ExcessivelyLongShortName',
            'description'           => 'Custom App Description',
            'start_url'             => '/custom-start',
            'display'               => 'minimal-ui',
            'orientation'           => 'landscape',
            'theme_color'           => '#15868F',
            'background_color'      => '#111827',
            'enable_service_worker' => '1',
            'offline_message'       => 'Custom offline text.',
        ];

        $cleaned = $service->sanitize($raw);
        $this->assertSame('Custom App Name', $cleaned['app_name']);
        $this->assertSame(12, strlen($cleaned['short_name']));
        $this->assertSame('ExcessivelyL', $cleaned['short_name']);
        $this->assertSame('minimal-ui', $cleaned['display']);
        $this->assertSame('#15868F', $cleaned['theme_color']);
        $this->assertTrue($cleaned['enable_service_worker']);

        // Test invalid values fallback.
        $invalid = [
            'theme_color' => 'invalid-hex-code',
            'display'     => 'nonexistent-display-mode',
        ];
        $sanitized_invalid = $service->sanitize($invalid);
        $this->assertSame('#0B0F19', $sanitized_invalid['theme_color']);
        $this->assertSame('standalone', $sanitized_invalid['display']);
    }

    public function test_settings_controller_registers_admin_menu(): void
    {
        $controller = SettingsController::get_instance();
        $controller->register_admin_menu();

        $this->assertArrayHasKey(SettingsController::PARENT_PAGE_SLUG, $GLOBALS['wp_submenu_pages']);
        $this->assertArrayHasKey(SettingsController::PAGE_SLUG, $GLOBALS['wp_submenu_pages'][SettingsController::PARENT_PAGE_SLUG]);

        $entry = $GLOBALS['wp_submenu_pages'][SettingsController::PARENT_PAGE_SLUG][SettingsController::PAGE_SLUG];
        $this->assertSame('PWA Settings', $entry['page_title']);
        $this->assertSame('PWA', $entry['menu_title']);
        $this->assertSame('manage_options', $entry['capability']);
    }

    public function test_settings_controller_registers_settings_and_fields(): void
    {
        $controller = SettingsController::get_instance();
        $controller->register_settings();

        $this->assertArrayHasKey(SettingsController::SETTINGS_GROUP, $GLOBALS['wp_settings']);
        $this->assertArrayHasKey(SettingsController::PAGE_SLUG, $GLOBALS['wp_settings_sections']);
        $this->assertArrayHasKey('mwp_pwa_identity_section', $GLOBALS['wp_settings_sections'][SettingsController::PAGE_SLUG]);
        $this->assertArrayHasKey('mwp_pwa_display_section', $GLOBALS['wp_settings_sections'][SettingsController::PAGE_SLUG]);
        $this->assertArrayHasKey('mwp_pwa_sw_section', $GLOBALS['wp_settings_sections'][SettingsController::PAGE_SLUG]);
    }

    public function test_settings_controller_render_page_output(): void
    {
        $controller = SettingsController::get_instance();

        ob_start();
        $controller->render_settings_page();
        $html = ob_get_clean();

        $this->assertIsString($html);
        $this->assertStringContainsString('mwp-masthead', $html);
        $this->assertStringContainsString('mwp-brand-badge', $html);
        $this->assertStringContainsString('mwp-masthead-icon', $html);
        $this->assertStringContainsString('three_hooks', $html);
        $this->assertStringContainsString('PWA Settings', $html);
        $this->assertStringContainsString('Web App Manifest', $html);
        $this->assertStringContainsString('Save PWA Settings', $html);
        $this->assertStringContainsString('Runtime Telemetry', $html);
        $this->assertStringContainsString('/wp-json/mwp-pwa/v1/manifest', $html);
        $this->assertStringContainsString('/wp-json/mwp-pwa/v1/sw.js', $html);

        $links = array_values($controller->filter_plugin_action_links(['deactivate' => '<a href="#">Deactivate</a>']));
        $this->assertCount(2, $links);
        $this->assertStringContainsString('admin.php?page=' . SettingsController::PAGE_SLUG, $links[0]);
        $this->assertStringContainsString('Settings', $links[0]);
    }

    public function test_manifest_and_sw_respect_settings(): void
    {
        // Customise settings via option.
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'app_name'              => 'Configured PWA App',
            'short_name'            => 'ConfigPWA',
            'theme_color'           => '#00FFCC',
            'display'               => 'fullscreen',
            'enable_service_worker' => false,
        ];

        $manifest_data = ManifestService::get_instance()->get_manifest_data();
        $this->assertSame('Configured PWA App', $manifest_data['name']);
        $this->assertSame('ConfigPWA', $manifest_data['short_name']);
        $this->assertSame('#00FFCC', $manifest_data['theme_color']);
        $this->assertSame('fullscreen', $manifest_data['display']);

        // When SW is disabled, registration script should not be injected.
        ob_start();
        ServiceWorkerService::get_instance()->inject_registration_script();
        $sw_output = ob_get_clean();
        $this->assertEmpty($sw_output);
    }

    public function test_manifest_resolves_site_icons_for_govmint_and_nhtfs(): void
    {
        $manifest = ManifestService::get_instance();

        // 1. Govmint site context (theme: mwp_govmint)
        $GLOBALS['wp_current_stylesheet'] = 'mwp_govmint';
        $gov_icons = $manifest->resolve_icons();
        $this->assertSame('govmint', $gov_icons['site_slug']);
        $this->assertSame('static_folder:govmint', $gov_icons['source']);
        $this->assertSame('/png/govmint/favicon-192.png', $gov_icons['icons'][0]['src']);
        $this->assertSame('/png/govmint/favicon-512.png', $gov_icons['icons'][1]['src']);
        $this->assertSame('/svg/govmint/favicon.svg', $gov_icons['icons'][2]['src']);
        $this->assertSame('/png/govmint/apple-touch-icon.png', $gov_icons['apple_touch_icon']);

        // 2. NHTFS site context (theme: mwp_brutalist)
        $GLOBALS['wp_current_stylesheet'] = 'mwp_brutalist';
        $nhtfs_icons = $manifest->resolve_icons();
        $this->assertSame('nhtfs', $nhtfs_icons['site_slug']);
        $this->assertSame('static_folder:nhtfs', $nhtfs_icons['source']);
        $this->assertSame('/png/nhtfs/favicon-192.png', $nhtfs_icons['icons'][0]['src']);
        $this->assertSame('/png/nhtfs/favicon-512.png', $nhtfs_icons['icons'][1]['src']);
        $this->assertSame('/svg/nhtfs/favicon.svg', $nhtfs_icons['icons'][2]['src']);
        $this->assertSame('/png/nhtfs/apple-touch-icon.png', $nhtfs_icons['apple_touch_icon']);

        // 3. Modern WordPress site context (theme: mwp_baseline)
        $GLOBALS['wp_current_stylesheet'] = 'mwp_baseline';
        $mwp_icons = $manifest->resolve_icons();
        $this->assertSame('mwp', $mwp_icons['site_slug']);
        $this->assertSame('static_folder:mwp', $mwp_icons['source']);
        $this->assertSame('/png/mwp/favicon-192.png', $mwp_icons['icons'][0]['src']);
    }

    public function test_manifest_resolves_wordpress_custom_site_icon_when_no_static_folder_exists(): void
    {
        $manifest = ManifestService::get_instance();

        // Unknown site slug without a static/png folder
        $GLOBALS['wp_current_stylesheet'] = 'custom_unknown_theme';
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'site_slug' => 'custom-site-without-folder',
        ];

        // Simulate WordPress site icon
        $GLOBALS['wp_site_icon'] = 999;
        $GLOBALS['wp_options']['site_icon'] = 999;
        $GLOBALS['wp_site_icon_urls'] = [
            192 => 'https://example.com/wp-content/uploads/icon-192.png',
            512 => 'https://example.com/wp-content/uploads/icon-512.png',
            180 => 'https://example.com/wp-content/uploads/icon-180.png',
        ];

        $resolved = $manifest->resolve_icons();
        $this->assertSame('wp_site_icon', $resolved['source']);
        $this->assertSame('https://example.com/wp-content/uploads/icon-192.png', $resolved['icons'][0]['src']);
        $this->assertSame('https://example.com/wp-content/uploads/icon-512.png', $resolved['icons'][1]['src']);
        $this->assertSame('https://example.com/wp-content/uploads/icon-180.png', $resolved['apple_touch_icon']);
    }

    public function test_manifest_falls_back_to_default_mwp_icons_when_no_site_icon_available(): void
    {
        $manifest = ManifestService::get_instance();

        // Unknown site slug without a folder, no WP site icon
        $GLOBALS['wp_current_stylesheet'] = 'unknown_theme';
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'site_slug' => 'completely_empty_slug',
        ];
        $GLOBALS['wp_site_icon'] = null;
        $GLOBALS['wp_options']['site_icon'] = 0;

        $resolved = $manifest->resolve_icons();
        $this->assertSame('default_fallback', $resolved['source']);
        $this->assertSame('/png/favicon-192.png', $resolved['icons'][0]['src']);
        $this->assertSame('/png/favicon-512.png', $resolved['icons'][1]['src']);
        $this->assertSame('/svg/favicon.svg', $resolved['icons'][2]['src']);
        $this->assertSame('/png/apple-touch-icon.png', $resolved['apple_touch_icon']);
    }

    public function test_service_worker_dynamically_precaches_active_site_icons(): void
    {
        $this->enable_active_core_licence();

        // Set site to govmint
        $GLOBALS['wp_current_stylesheet'] = 'mwp_govmint';

        $sw_service = ServiceWorkerService::get_instance();
        $sw_content = $sw_service->get_sw_content();

        $this->assertStringContainsString('/png/govmint/favicon-192.png', $sw_content);
        $this->assertStringContainsString('/png/govmint/favicon-512.png', $sw_content);
        $this->assertStringContainsString('/svg/govmint/favicon.svg', $sw_content);
    }
}

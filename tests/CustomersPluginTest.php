<?php
/**
 * Modern WordPress Customers Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Customers\Admin\CustomerDashboardController;
use ModernWordPress\Customers\Admin\CustomerProfileController;
use ModernWordPress\Customers\Api\LicenseValidationController;
use ModernWordPress\Customers\Frontend\AccountPageController;
use ModernWordPress\Customers\Models\CustomerDossier;
use ModernWordPress\Customers\Plugin;
use ModernWordPress\Customers\Repositories\CustomerRepository;
use ModernWordPress\Customers\Roles\CustomerRoleManager;
use ModernWordPress\Customers\Services\ApiKeyService;
use PHPUnit\Framework\TestCase;
use WP_REST_Request;
use WP_User;

final class CustomersPluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_roles']       = [];
        $GLOBALS['wp_users']       = [];
        $GLOBALS['wp_user_meta']   = [];
        $GLOBALS['wp_rest_routes'] = [];
        $GLOBALS['wp_actions']     = [];
    }

    public function test_plugin_singleton_and_boot(): void
    {
        $plugin1 = Plugin::get_instance();
        $plugin2 = Plugin::get_instance();

        $this->assertSame($plugin1, $plugin2);

        $plugin1->boot();

        $this->assertArrayHasKey('user_register', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('rest_api_init', $GLOBALS['wp_actions']);
    }

    public function test_plugin_activate_registers_roles(): void
    {
        Plugin::activate();

        $this->assertArrayHasKey(CustomerRoleManager::ROLE_CUSTOMER, $GLOBALS['wp_roles']);
        $this->assertArrayHasKey(CustomerRoleManager::ROLE_PAYING_CUSTOMER, $GLOBALS['wp_roles']);
    }

    public function test_customer_role_manager_tier_labels(): void
    {
        $manager = CustomerRoleManager::get_instance();
        $manager->ensure_roles_exist();

        $user_standard        = new WP_User(10);
        $user_standard->roles = [CustomerRoleManager::ROLE_CUSTOMER];
        $GLOBALS['wp_users'][10] = $user_standard;

        $user_paying        = new WP_User(20);
        $user_paying->roles = [CustomerRoleManager::ROLE_PAYING_CUSTOMER];
        $GLOBALS['wp_users'][20] = $user_paying;

        $this->assertFalse($manager->is_paying_customer(10));
        $this->assertSame('FREE', $manager->get_tier_label(10));

        $this->assertTrue($manager->is_paying_customer(20));
        $this->assertSame('Paying Customer', $manager->get_tier_label(20));
    }

    public function test_api_key_service_generates_and_persists_key(): void
    {
        $service = ApiKeyService::get_instance();
        $key = $service->handle_user_registration(101);

        $this->assertTrue($service->is_valid_key_format($key));
        $this->assertSame($key, $GLOBALS['wp_user_meta'][101][ApiKeyService::META_API_KEY]);
        $this->assertSame(1, $GLOBALS['wp_user_meta'][101][ApiKeyService::META_FAIR_USAGE_ACCEPTED]);
        $this->assertNotEmpty($GLOBALS['wp_user_meta'][101][ApiKeyService::META_CREATED_AT]);
    }

    public function test_api_key_service_find_user_by_key(): void
    {
        $service = ApiKeyService::get_instance();
        $key = $service->handle_user_registration(102);

        $found_id = $service->find_user_by_key($key);
        $this->assertSame(102, $found_id);

        $not_found = $service->find_user_by_key('mwp_live_' . str_repeat('9', 32));
        $this->assertNull($not_found);

        $invalid_format = $service->find_user_by_key('not_a_valid_key');
        $this->assertNull($invalid_format);
    }

    public function test_api_key_service_regenerate_key(): void
    {
        $service  = ApiKeyService::get_instance();
        $old_key  = $service->handle_user_registration(103);
        $new_key  = $service->regenerate_key(103);

        $this->assertNotSame($old_key, $new_key);
        $this->assertTrue($service->is_valid_key_format($new_key));
        $this->assertSame($new_key, $service->get_or_create_key(103));
    }

    public function test_license_validation_controller_rejects_invalid_format(): void
    {
        $controller = LicenseValidationController::get_instance();
        $request    = new WP_REST_Request(['api_key' => 'bad_format']);

        $response = $controller->handle_validation_request($request);

        $this->assertSame(400, $response->get_status());
        $data = $response->get_data();
        $this->assertFalse($data['valid']);
        $this->assertSame('invalid_format', $data['status']);
    }

    public function test_license_validation_controller_rejects_unknown_key(): void
    {
        $controller  = LicenseValidationController::get_instance();
        $unknown_key = 'mwp_live_' . str_repeat('8', 32);
        $request     = new WP_REST_Request(['api_key' => $unknown_key]);

        $response = $controller->handle_validation_request($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertFalse($data['valid']);
        $this->assertSame('not_found', $data['status']);
    }

    public function test_license_validation_controller_approves_valid_customer_key(): void
    {
        $api_service = ApiKeyService::get_instance();
        $valid_key   = $api_service->handle_user_registration(105);

        $user        = new WP_User(105);
        $user->roles = [CustomerRoleManager::ROLE_CUSTOMER];
        $GLOBALS['wp_users'][105] = $user;

        $controller = LicenseValidationController::get_instance();
        $request    = new WP_REST_Request(['api_key' => $valid_key]);

        $response = $controller->handle_validation_request($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertTrue($data['valid']);
        $this->assertSame('active', $data['status']);
        $this->assertSame('customer', $data['tier']);
        $this->assertTrue($data['fair_usage']);
    }

    public function test_license_validation_controller_approves_paying_customer_key(): void
    {
        $api_service = ApiKeyService::get_instance();
        $valid_key   = $api_service->handle_user_registration(106);

        $user        = new WP_User(106);
        $user->roles = [CustomerRoleManager::ROLE_PAYING_CUSTOMER];
        $GLOBALS['wp_users'][106] = $user;

        $controller = LicenseValidationController::get_instance();
        $request    = new WP_REST_Request(['api_key' => $valid_key]);

        $response = $controller->handle_validation_request($request);

        $this->assertSame(200, $response->get_status());
        $data = $response->get_data();
        $this->assertTrue($data['valid']);
        $this->assertSame('paying_customer', $data['tier']);
        $this->assertSame('Paying Customer', $data['tier_label']);
    }

    public function test_customer_profile_controller_renders_key_section(): void
    {
        $user        = new WP_User(107);
        $user->roles = [CustomerRoleManager::ROLE_CUSTOMER];
        $GLOBALS['wp_users'][107] = $user;

        $controller = CustomerProfileController::get_instance();

        ob_start();
        $controller->render_customer_section($user);
        $output = ob_get_clean();

        $this->assertStringContainsString('Modern WordPress Customer', $output);
        $this->assertStringContainsString('API Licence', $output);
        $this->assertStringContainsString('FREE', $output);
        $this->assertStringContainsString('API Fair Usage', $output);
        $this->assertStringContainsString('mwp_live_', $output);
    }

    public function test_account_page_controller_singleton_and_registration(): void
    {
        $controller1 = AccountPageController::get_instance();
        $controller2 = AccountPageController::get_instance();
        $this->assertSame($controller1, $controller2);

        $controller1->register();
        $this->assertArrayHasKey('init', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('template_redirect', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('mwp_customer_account', $GLOBALS['wp_shortcodes']);
    }

    public function test_account_page_controller_ensures_page_exists(): void
    {
        $controller = AccountPageController::get_instance();
        $controller->ensure_account_page_exists();

        $this->assertArrayHasKey(AccountPageController::ACCOUNT_PAGE_SLUG, $GLOBALS['wp_pages'] ?? []);
        $page = $GLOBALS['wp_pages'][AccountPageController::ACCOUNT_PAGE_SLUG];
        $this->assertSame('Account', $page->post_title);
        $this->assertStringContainsString('[mwp_customer_account]', $page->post_content);
    }

    public function test_account_page_controller_renders_dashboard_for_logged_in_user(): void
    {
        $user = new WP_User(108);
        $user->display_name = 'Alex Engineer';
        $user->user_login   = 'alex';
        $user->user_email   = 'alex@example.com';
        $user->roles        = [CustomerRoleManager::ROLE_PAYING_CUSTOMER];
        $GLOBALS['wp_users'][108]   = $user;
        $GLOBALS['wp_current_user'] = $user;
        $GLOBALS['wp_is_user_logged_in'] = true;

        $controller = AccountPageController::get_instance();
        $output = $controller->render_account_dashboard();

        $this->assertStringContainsString('Customer Profile', $output);
        $this->assertStringContainsString('Alex Engineer', $output);
        $this->assertStringContainsString('@alex', $output);
        $this->assertStringContainsString('alex@example.com', $output);
        $this->assertStringContainsString('Paying Customer', $output);
        $this->assertStringContainsString('Security &amp; Session Management', $output);
        $this->assertStringContainsString('API Key', $output);
        $this->assertStringContainsString('mwp_live_', $output);
        $this->assertStringContainsString('Copy Key', $output);
        $this->assertStringContainsString('Regenerate API Key', $output);
        $this->assertStringNotContainsString('API Runbooks', $output);

        $profile_pos  = strpos($output, 'heading-profile-overview');
        $security_pos = strpos($output, 'heading-security-session');
        $licence_pos  = strpos($output, 'heading-api-licence');
        $this->assertNotFalse($profile_pos);
        $this->assertNotFalse($security_pos);
        $this->assertNotFalse($licence_pos);
        $this->assertLessThan($profile_pos, $licence_pos);
        $this->assertLessThan($security_pos, $licence_pos);
    }

    public function test_account_page_controller_returns_empty_when_not_logged_in(): void
    {
        $GLOBALS['wp_is_user_logged_in'] = false;
        $controller = AccountPageController::get_instance();
        $output = $controller->render_account_dashboard();

        $this->assertSame('', $output);
    }

    public function test_customer_dossier_hydration_and_methods(): void
    {
        $user = new WP_User(201);
        $user->user_login   = 'agent_smith';
        $user->user_email   = 'smith@agency.gov.uk';
        $user->display_name = 'Smith Agent';
        $user->roles        = [CustomerRoleManager::ROLE_PAYING_CUSTOMER];
        $GLOBALS['wp_users'][201] = $user;

        $GLOBALS['wp_user_meta'][201] = [
            ApiKeyService::META_API_KEY               => 'mwp_live_' . str_repeat('a', 32),
            ApiKeyService::META_CREATED_AT            => 1700000000,
            ApiKeyService::META_FAIR_USAGE_ACCEPTED   => 1,
            CustomerDossier::META_KEY_STATUS          => CustomerDossier::STATUS_ACTIVE,
            CustomerDossier::META_LAST_VALIDATED_AT   => 1700001000,
            CustomerDossier::META_LAST_VALIDATED_IP   => '192.168.1.10',
            CustomerDossier::META_VALIDATION_COUNT    => 42,
            CustomerDossier::META_DOSSIER_NOTES       => 'Subject monitored for excessive queries.',
            CustomerDossier::META_SURVEILLANCE_LEVEL  => CustomerDossier::LEVEL_FLAGGED,
        ];

        $dossier = CustomerDossier::from_user_id(201);
        $this->assertNotNull($dossier);
        $this->assertSame(201, $dossier->id);
        $this->assertSame('agent_smith', $dossier->username);
        $this->assertSame('smith@agency.gov.uk', $dossier->email);
        $this->assertTrue($dossier->is_paying());
        $this->assertTrue($dossier->is_key_active());
        $this->assertSame('Flagged Citizen', $dossier->get_surveillance_label());
        $this->assertSame('#dc2626', $dossier->get_surveillance_badge_colour());
        $this->assertSame('#059669', $dossier->get_key_status_badge_colour());
        $this->assertSame(42, $dossier->validation_count);
        $this->assertSame('192.168.1.10', $dossier->last_validated_ip);

        $arr = $dossier->to_array();
        $this->assertSame(201, $arr['id']);
        $this->assertSame('agent_smith', $arr['username']);
        $this->assertSame('Subject monitored for excessive queries.', $arr['dossier_notes']);
    }

    public function test_customer_repository_crud_lifecycle(): void
    {
        $repo = CustomerRepository::get_instance();

        // 1. Create Customer
        $created_id = $repo->create_customer([
            'username'           => 'citizen_k',
            'email'              => 'k@prague.org',
            'display_name'       => 'Josef K',
            'role'               => CustomerRoleManager::ROLE_PAYING_CUSTOMER,
            'surveillance_level' => CustomerDossier::LEVEL_HIGH_VALUE,
            'dossier_notes'      => 'Awaiting trial proceedings.',
        ]);

        $this->assertIsInt($created_id);
        $this->assertGreaterThan(0, $created_id);

        // 2. Read Dossier
        $dossier = $repo->get_dossier($created_id);
        $this->assertNotNull($dossier);
        $this->assertSame('citizen_k', $dossier->username);
        $this->assertSame('k@prague.org', $dossier->email);
        $this->assertTrue($dossier->is_paying());
        $this->assertSame('High Value Asset', $dossier->get_surveillance_label());
        $this->assertStringStartsWith('mwp_live_', $dossier->api_key);

        // 3. Update Dossier
        $updated = $repo->update_dossier($created_id, [
            'display_name'       => 'Josef K. (Updated)',
            'surveillance_level' => CustomerDossier::LEVEL_FLAGGED,
            'dossier_notes'      => 'Case escalated to higher tribunal.',
            'key_status'         => CustomerDossier::STATUS_SUSPENDED,
        ]);
        $this->assertTrue($updated);

        $reloaded = $repo->get_dossier($created_id);
        $this->assertSame('Josef K. (Updated)', $reloaded->display_name);
        $this->assertSame('Flagged Citizen', $reloaded->get_surveillance_label());
        $this->assertSame(CustomerDossier::STATUS_SUSPENDED, $reloaded->key_status);
        $this->assertFalse($reloaded->is_key_active());

        // 4. Regenerate Key
        $old_key = $reloaded->api_key;
        $new_key = $repo->regenerate_customer_key($created_id);
        $this->assertNotSame($old_key, $new_key);
        $this->assertStringStartsWith('mwp_live_', $new_key);

        // 5. Delete Customer
        $deleted = $repo->delete_customer($created_id);
        $this->assertTrue($deleted);
        $this->assertNull($repo->get_dossier($created_id));
    }

    public function test_customer_repository_validation_metrics(): void
    {
        $repo = CustomerRepository::get_instance();

        // Populate mock users in $GLOBALS['wp_users']
        $u1 = new WP_User(301);
        $u1->roles = [CustomerRoleManager::ROLE_CUSTOMER];
        $GLOBALS['wp_users'][301] = $u1;
        $GLOBALS['wp_user_meta'][301] = [
            CustomerDossier::META_KEY_STATUS       => CustomerDossier::STATUS_ACTIVE,
            CustomerDossier::META_VALIDATION_COUNT => 10,
        ];

        $u2 = new WP_User(302);
        $u2->roles = [CustomerRoleManager::ROLE_PAYING_CUSTOMER];
        $GLOBALS['wp_users'][302] = $u2;
        $GLOBALS['wp_user_meta'][302] = [
            CustomerDossier::META_KEY_STATUS       => CustomerDossier::STATUS_SUSPENDED,
            CustomerDossier::META_VALIDATION_COUNT => 25,
        ];

        $GLOBALS['wp_get_users_handler'] = function (array $args) {
            return [301, 302];
        };

        $metrics = $repo->get_telemetry_metrics();
        $this->assertSame(2, $metrics['total_customers']);
        $this->assertSame(1, $metrics['paying_customers']);
        $this->assertSame(1, $metrics['active_keys']);
        $this->assertSame(35, $metrics['total_validations']);

        unset($GLOBALS['wp_get_users_handler']);
    }

    public function test_license_validation_records_telemetry_and_checks_status(): void
    {
        $api_service = ApiKeyService::get_instance();
        $valid_key   = $api_service->handle_user_registration(401);

        $user        = new WP_User(401);
        $user->roles = [CustomerRoleManager::ROLE_CUSTOMER];
        $GLOBALS['wp_users'][401] = $user;
        $_SERVER['REMOTE_ADDR']   = '203.0.113.195';

        $controller = LicenseValidationController::get_instance();
        $request    = new WP_REST_Request(['api_key' => $valid_key]);

        // First validation should succeed and record count = 1
        $res1 = $controller->handle_validation_request($request);
        $this->assertSame(200, $res1->get_status());
        $this->assertTrue($res1->get_data()['valid']);
        $this->assertSame(1, $GLOBALS['wp_user_meta'][401][CustomerDossier::META_VALIDATION_COUNT]);
        $this->assertSame('203.0.113.195', $GLOBALS['wp_user_meta'][401][CustomerDossier::META_LAST_VALIDATED_IP]);
        $this->assertNotEmpty($GLOBALS['wp_user_meta'][401][CustomerDossier::META_LAST_VALIDATED_AT]);

        // Second validation should increment count to 2
        $controller->handle_validation_request($request);
        $this->assertSame(2, $GLOBALS['wp_user_meta'][401][CustomerDossier::META_VALIDATION_COUNT]);

        // Now suspend key
        $GLOBALS['wp_user_meta'][401][CustomerDossier::META_KEY_STATUS] = CustomerDossier::STATUS_SUSPENDED;
        $res3 = $controller->handle_validation_request($request);
        $this->assertSame(200, $res3->get_status());
        $this->assertFalse($res3->get_data()['valid']);
        $this->assertSame('suspended', $res3->get_data()['status']);
    }

    public function test_customer_dashboard_controller_menu_and_rendering(): void
    {
        $controller = CustomerDashboardController::get_instance();
        $this->assertSame($controller, CustomerDashboardController::get_instance());

        $controller->register();
        $this->assertArrayHasKey('admin_menu', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_post_mwp_save_customer', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_post_mwp_delete_customer', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_post_mwp_regen_customer_key', $GLOBALS['wp_actions']);

        // Test rendering without exception
        $GLOBALS['wp_current_user_can']['manage_options'] = true;
        $_GET['page'] = CustomerDashboardController::PAGE_SLUG;
        $_GET['action'] = 'list';

        ob_start();
        $controller->render_dashboard();
        $html = ob_get_clean();

        $this->assertStringContainsString('mwp-masthead', $html);
        $this->assertStringContainsString('mwp-brand-badge', $html);
        $this->assertStringContainsString('mwp-masthead-icon', $html);
        $this->assertStringContainsString('three_hooks', $html);
        $this->assertStringContainsString('mwp-masthead-title">Customers</h1>', $html);
        $this->assertStringContainsString('Telemetry Summary', $html);
        $this->assertStringContainsString('+ Enrol Citizen', $html);

        // Test plugin action links
        $links = array_values($controller->filter_plugin_action_links(['deactivate' => '<a href="#">Deactivate</a>']));
        $this->assertCount(2, $links);
        $this->assertStringContainsString('admin.php?page=' . CustomerDashboardController::PAGE_SLUG, $links[0]);
        $this->assertStringContainsString('Customers', $links[0]);
    }
}

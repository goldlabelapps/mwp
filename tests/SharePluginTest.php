<?php
/**
 * Modern WordPress Share Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Share\Admin\SettingsController;
use ModernWordPress\Share\Plugin;
use ModernWordPress\Share\Services\BlockService;
use ModernWordPress\Share\Services\QrCodeService;
use ModernWordPress\Share\Services\SettingsService;
use ModernWordPress\Share\Services\ShareService;
use PHPUnit\Framework\TestCase;

final class SharePluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_is_admin']          = true;
        $GLOBALS['submenu']              = [SettingsController::PARENT_PAGE_SLUG => []];
        $GLOBALS['wp_actions']           = [];
        $GLOBALS['wp_filters']           = [];
        $GLOBALS['wp_options']           = [];
        $GLOBALS['wp_menu_pages']        = [];
        $GLOBALS['wp_submenu_pages']     = [];
        $GLOBALS['wp_settings']          = [];
        $GLOBALS['wp_settings_sections'] = [];
        $GLOBALS['wp_settings_fields']   = [];
        $GLOBALS['wp_posts']             = [];
        $GLOBALS['wp_current_user_can']  = ['manage_options' => true, 'edit_post' => true];
        $GLOBALS['wp_rewrite_flushed']   = false;
        $_GET                            = [];
        $_POST                           = [];
        $_COOKIE                         = [];
        $_SERVER['REQUEST_URI']          = '/';

        SettingsService::get_instance()->clear_cache();
    }

    public function test_plugin_singleton_and_version(): void
    {
        $instance1 = Plugin::get_instance();
        $instance2 = Plugin::get_instance();

        $this->assertSame($instance1, $instance2);
        $this->assertNotEmpty(Plugin::get_version());
        $this->assertSame(Plugin::VERSION, Plugin::get_version());
    }

    public function test_plugin_activation_and_deactivation_flushes_rewrites(): void
    {
        Plugin::activate();
        $this->assertTrue($GLOBALS['wp_rewrite_flushed']);

        $GLOBALS['wp_rewrite_flushed'] = false;
        Plugin::deactivate();
        $this->assertTrue($GLOBALS['wp_rewrite_flushed']);
    }

    public function test_plugin_remains_inactive_when_core_lacks_valid_key(): void
    {
        \add_filter('mwp_bypass_api_key_gate', static fn(): bool => false);
        $this->assertFalse(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        // Front-end share services must NOT register when core is unlicensed
        $this->assertArrayNotHasKey('wp_enqueue_scripts', $GLOBALS['wp_actions']);
        unset($GLOBALS['wp_filters']['mwp_bypass_api_key_gate']);
    }

    public function test_plugin_activates_with_filter_override(): void
    {
        \add_filter('mwp_share_is_active', static fn(): bool => true);
        $this->assertTrue(Plugin::is_active());

        Plugin::get_instance()->boot();

        $this->assertArrayHasKey('wp_enqueue_scripts', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('the_content', $GLOBALS['wp_filters']);
    }

    public function test_settings_service_defaults_and_sanitization(): void
    {
        $service  = SettingsService::get_instance();
        $defaults = $service->get_default_settings();

        $this->assertIsArray($defaults);
        $this->assertContains('copy', $defaults['enabled_channels']);
        $this->assertContains('native', $defaults['enabled_channels']);
        $this->assertContains('x', $defaults['enabled_channels']);
        $this->assertContains('qr', $defaults['enabled_channels']);
        $this->assertTrue($defaults['auto_display']);
        $this->assertSame('bottom', $defaults['display_position']);
        $this->assertContains('lesson', $defaults['post_types']);

        // Sanitisation testing with invalid inputs
        $raw = [
            'enabled_channels' => ['x', 'invalid_channel', 'linkedin'],
            'auto_display'     => '1',
            'display_position' => 'invalid_position',
            'post_types'       => ['post', '<script>alert(1)</script>'],
            'button_label'     => '<b>Share Now</b>',
            'dialog_title'     => 'Share This Article!',
            'twitter_handle'   => '@modern_wp',
            'enable_qr'        => '1',
        ];

        $sanitized = $service->sanitize_settings($raw);

        $this->assertSame(['x', 'linkedin'], $sanitized['enabled_channels']);
        $this->assertTrue($sanitized['auto_display']);
        $this->assertSame('bottom', $sanitized['display_position']);
        $this->assertContains('post', $sanitized['post_types']);
        $this->assertNotContains('<script>alert(1)</script>', $sanitized['post_types']);
        $this->assertSame('Share Now', $sanitized['button_label']);
    }

    public function test_settings_service_persistence(): void
    {
        $service = SettingsService::get_instance();
        $updated = [
            'button_label'     => 'Custom Share',
            'display_position' => 'top',
        ];

        $service->update_settings($updated);
        $this->assertSame('Custom Share', $service->get('button_label'));
        $this->assertSame('top', $service->get('display_position'));
    }

    public function test_share_service_channels_and_urls(): void
    {
        $shareService = ShareService::get_instance();
        $channels     = $shareService->get_channels();

        $this->assertArrayHasKey('copy', $channels);
        $this->assertArrayHasKey('native', $channels);
        $this->assertArrayHasKey('x', $channels);
        $this->assertArrayHasKey('linkedin', $channels);
        $this->assertArrayHasKey('whatsapp', $channels);
        $this->assertArrayHasKey('bluesky', $channels);
        $this->assertArrayHasKey('reddit', $channels);
        $this->assertArrayHasKey('facebook', $channels);
        $this->assertArrayNotHasKey('email', $channels);
        $this->assertArrayHasKey('qr', $channels);

        $url   = 'https://modern-wordpress.pro/lessons/test-lesson/';
        $title = 'Testing WordPress Sharing';

        $xUrl = $shareService->get_share_url('x', $url, $title);
        $this->assertStringContainsString('twitter.com/intent/tweet', $xUrl);
        $this->assertStringContainsString(rawurlencode($url), $xUrl);

        $linkedInUrl = $shareService->get_share_url('linkedin', $url, $title);
        $this->assertStringContainsString('linkedin.com/sharing/share-offsite', $linkedInUrl);

        $waUrl = $shareService->get_share_url('whatsapp', $url, $title);
        $this->assertStringContainsString('api.whatsapp.com/send', $waUrl);

        $bskyUrl = $shareService->get_share_url('bluesky', $url, $title);
        $this->assertStringContainsString('bsky.app/intent/compose', $bskyUrl);

        $qrUrl = $shareService->get_share_url('qr', $url, $title);
        $this->assertSame('', $qrUrl); // Action channels do not produce outbound web URLs
    }

    public function test_qr_code_service_svg_generation(): void
    {
        $qrService = QrCodeService::get_instance();

        // 1. Empty string returns empty mark-up
        $this->assertSame('', $qrService->generate_svg(''));

        // 2. Normal URL produces valid SVG mark-up
        $svg = $qrService->generate_svg('https://modern-wordpress.pro/lessons/theme-development/', 220);

        $this->assertStringStartsWith('<svg', $svg);
        $this->assertStringEndsWith('</svg>', $svg);
        $this->assertStringContainsString('viewBox="0 0', $svg);
        $this->assertStringContainsString('width="220"', $svg);
        $this->assertStringContainsString('height="220"', $svg);
        $this->assertStringContainsString('<rect', $svg);
        $this->assertStringContainsString('<path', $svg);
        $this->assertStringContainsString('class="mwp-share-qr-svg"', $svg);
    }

    public function test_share_service_markup_rendering(): void
    {
        $shareService = ShareService::get_instance();

        // Test Action Dialog rendering with Open Graph / Twitter card preview metadata
        $dialogMarkup = $shareService->render_action_dialog(
            'https://modern-wordpress.pro/post-1/',
            'Accessible WordPress Engineering',
            'Engineering-first WordPress systems and WCAG 2.2 AA patterns.',
            'https://modern-wordpress.pro/wp-content/uploads/og-card.png'
        );

        $this->assertStringContainsString('id="mwp-share-modal-root"', $dialogMarkup);
        $this->assertStringContainsString('role="dialog"', $dialogMarkup);
        $this->assertStringContainsString('aria-modal="true"', $dialogMarkup);
        $this->assertStringContainsString('mwp-action-dialog-badge', $dialogMarkup);
        $this->assertStringContainsString('mwp-share-copy-row', $dialogMarkup);
        $this->assertStringContainsString('id="mwp-share-preview-card"', $dialogMarkup);
        $this->assertStringContainsString('id="mwp-share-preview-image"', $dialogMarkup);
        $this->assertStringContainsString('https://modern-wordpress.pro/wp-content/uploads/og-card.png', $dialogMarkup);
        $this->assertStringContainsString('>modern-wordpress.pro<', $dialogMarkup);
        $this->assertStringContainsString('>Accessible WordPress Engineering<', $dialogMarkup);
        $this->assertStringContainsString('>Engineering-first WordPress systems and WCAG 2.2 AA patterns.<', $dialogMarkup);
        $this->assertStringContainsString('mwp-share-channels-grid', $dialogMarkup);
        $this->assertStringContainsString('mwp-share-qr-drawer', $dialogMarkup);

        // Test Share Bar rendering
        $barMarkup = $shareService->render_share_bar();
        $this->assertStringContainsString('mwp-share-container', $barMarkup);
        $this->assertStringContainsString('mwp-share-trigger-btn', $barMarkup);
        $this->assertStringContainsString('mwp-share-quick-copy-btn', $barMarkup);
    }

    public function test_block_service_shortcode_and_filter(): void
    {
        $blockService = BlockService::get_instance();

        // Shortcode rendering
        $shortcodeOutput = $blockService->render_shortcode();
        $this->assertStringContainsString('mwp-share-container', $shortcodeOutput);

        // Content filter auto-append
        $content  = '<p>Lesson contents here.</p>';
        $filtered = $blockService->filter_content($content);

        // In test harness without active post loop, filter preserves content safely
        $this->assertIsString($filtered);
    }

    public function test_admin_settings_controller_registration_and_links(): void
    {
        $controller = SettingsController::get_instance();
        $controller->register();

        $this->assertArrayHasKey('admin_init', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_menu', $GLOBALS['wp_actions']);

        // Action links filter
        $links = ['deactivate' => '<a href="#">Deactivate</a>'];
        $filtered = $controller->filter_plugin_action_links($links);

        $this->assertCount(2, $filtered);
        $this->assertStringContainsString('page=mwp-share-settings', $filtered[0]);
    }
}

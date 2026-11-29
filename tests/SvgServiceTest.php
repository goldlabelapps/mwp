<?php
/**
 * SVG Service Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\SettingsService;
use ModernWordPress\Core\Services\SvgService;
use PHPUnit\Framework\TestCase;
use WP_Post;

final class SvgServiceTest extends TestCase
{
    private string $temp_dir;

    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_filters'] = [];
        $GLOBALS['wp_actions'] = [];
        $GLOBALS['wp_options'] = [];
        $GLOBALS['wp_current_user_can'] = ['upload_files' => true];
        $GLOBALS['wp_post_mime_types'] = [];
        $GLOBALS['wp_attached_files'] = [];
        $GLOBALS['wp_attachment_urls'] = [];

        $this->temp_dir = sys_get_temp_dir() . '/mwp_svg_test_' . uniqid();
        mkdir($this->temp_dir, 0777, true);
    }

    protected function tearDown(): void
    {
        if (is_dir($this->temp_dir)) {
            $files = glob($this->temp_dir . '/*');
            if ($files) {
                foreach ($files as $file) {
                    @unlink($file);
                }
            }
            @rmdir($this->temp_dir);
        }
        parent::tearDown();
    }

    public function test_get_instance_returns_singleton(): void
    {
        $instance1 = SvgService::get_instance();
        $instance2 = SvgService::get_instance();

        $this->assertSame($instance1, $instance2);
    }

    public function test_register_hooks_into_wordpress(): void
    {
        $service = SvgService::get_instance();
        $service->register();

        $this->assertArrayHasKey('upload_mimes', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('wp_check_filetype_and_ext', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('wp_handle_upload_prefilter', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('wp_generate_attachment_metadata', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('wp_prepare_attachment_for_js', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('admin_head', $GLOBALS['wp_actions']);
    }

    public function test_filter_upload_mimes_adds_svg_when_enabled(): void
    {
        $service = SvgService::get_instance();
        $mimes = ['jpg' => 'image/jpeg', 'png' => 'image/png'];
        $updated = $service->filter_upload_mimes($mimes);

        $this->assertArrayHasKey('svg', $updated);
        $this->assertArrayHasKey('svgz', $updated);
        $this->assertSame('image/svg+xml', $updated['svg']);
        $this->assertSame('image/svg+xml', $updated['svgz']);
    }

    public function test_filter_upload_mimes_omitted_when_disabled(): void
    {
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'enable_svg_uploads' => false,
        ];

        $service = SvgService::get_instance();
        $mimes = ['jpg' => 'image/jpeg'];
        $updated = $service->filter_upload_mimes($mimes);

        $this->assertArrayNotHasKey('svg', $updated);
    }

    public function test_filter_upload_mimes_omitted_when_user_lacks_capability(): void
    {
        $GLOBALS['wp_current_user_can']['upload_files'] = false;

        $service = SvgService::get_instance();
        $mimes = ['jpg' => 'image/jpeg'];
        $updated = $service->filter_upload_mimes($mimes);

        $this->assertArrayNotHasKey('svg', $updated);
    }

    public function test_filter_filetype_and_ext_resolves_svg(): void
    {
        $service = SvgService::get_instance();
        $data = ['ext' => '', 'type' => '', 'proper_filename' => false];
        $result = $service->filter_filetype_and_ext($data, '/tmp/favicon.svg', 'favicon.svg');

        $this->assertSame('svg', $result['ext']);
        $this->assertSame('image/svg+xml', $result['type']);
    }

    public function test_filter_filetype_and_ext_ignores_non_svg(): void
    {
        $service = SvgService::get_instance();
        $data = ['ext' => '', 'type' => '', 'proper_filename' => false];
        $result = $service->filter_filetype_and_ext($data, '/tmp/photo.jpg', 'photo.jpg');

        $this->assertSame('', $result['ext']);
        $this->assertSame('', $result['type']);
    }

    public function test_sanitise_svg_preserves_clean_vector_markup(): void
    {
        $service = SvgService::get_instance();
        $clean_svg = '<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="green"/></svg>';

        $result = $service->sanitise_svg($clean_svg);
        $this->assertNotNull($result);
        $this->assertStringContainsString('<circle cx="50" cy="50" r="40" fill="green"/>', $result);
    }

    public function test_sanitise_svg_neutralises_script_tags(): void
    {
        $service = SvgService::get_instance();
        $malicious_svg = '<svg xmlns="http://www.w3.org/2000/svg"><script>alert("XSS")</script><rect width="50" height="50"/></svg>';

        $result = $service->sanitise_svg($malicious_svg);
        $this->assertNotNull($result);
        $this->assertStringNotContainsString('<script', $result);
        $this->assertStringNotContainsString('alert("XSS")', $result);
        $this->assertStringContainsString('<rect width="50" height="50"/>', $result);
    }

    public function test_sanitise_svg_neutralises_inline_event_handlers(): void
    {
        $service = SvgService::get_instance();
        $malicious_svg = '<svg xmlns="http://www.w3.org/2000/svg" onload="evilPayload()"><circle cx="10" cy="10" r="5" onclick="attack()"/></svg>';

        $result = $service->sanitise_svg($malicious_svg);
        $this->assertNotNull($result);
        $this->assertStringNotContainsString('onload', $result);
        $this->assertStringNotContainsString('onclick', $result);
        $this->assertStringNotContainsString('evilPayload', $result);
    }

    public function test_sanitise_svg_neutralises_javascript_urls(): void
    {
        $service = SvgService::get_instance();
        $malicious_svg = '<svg xmlns="http://www.w3.org/2000/svg"><a href="javascript:alert(1)"><text y="20">Click</text></a></svg>';

        $result = $service->sanitise_svg($malicious_svg);
        $this->assertNotNull($result);
        $this->assertStringNotContainsString('javascript:alert(1)', $result);
        $this->assertStringContainsString('#disabled-script-scheme', $result);
    }

    public function test_sanitise_svg_blocks_xxe_and_entity_injection(): void
    {
        $service = SvgService::get_instance();
        $xxe_svg = '<!DOCTYPE svg [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><svg xmlns="http://www.w3.org/2000/svg">&xxe;</svg>';

        $result = $service->sanitise_svg($xxe_svg);
        $this->assertNull($result, 'SVG containing ENTITY definitions must fail sanitisation completely.');
    }

    public function test_extract_svg_dimensions_from_width_height(): void
    {
        $service = SvgService::get_instance();
        $file = $this->temp_dir . '/test-dims.svg';
        file_put_contents($file, '<svg width="640px" height="480px" xmlns="http://www.w3.org/2000/svg"></svg>');

        $dims = $service->extract_svg_dimensions($file);
        $this->assertSame(640, $dims['width']);
        $this->assertSame(480, $dims['height']);
    }

    public function test_extract_svg_dimensions_from_viewbox(): void
    {
        $service = SvgService::get_instance();
        $file = $this->temp_dir . '/test-viewbox.svg';
        file_put_contents($file, '<svg viewBox="0 0 1024 768" xmlns="http://www.w3.org/2000/svg"></svg>');

        $dims = $service->extract_svg_dimensions($file);
        $this->assertSame(1024, $dims['width']);
        $this->assertSame(768, $dims['height']);
    }

    public function test_filter_handle_upload_prefilter_sanitises_and_passes_clean_file(): void
    {
        $service = SvgService::get_instance();
        $temp_svg = $this->temp_dir . '/upload_clean.svg';
        file_put_contents($temp_svg, '<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"><polygon points="10,10 20,20 30,10"/></svg>');

        $file_array = [
            'name'     => 'clean-icon.svg',
            'type'     => 'image/svg+xml',
            'tmp_name' => $temp_svg,
            'error'    => 0,
            'size'     => filesize($temp_svg),
        ];

        $processed = $service->filter_handle_upload_prefilter($file_array);
        $this->assertSame(0, $processed['error']);
        $content = file_get_contents($temp_svg);
        $this->assertStringContainsString('<polygon points="10,10 20,20 30,10"/>', $content);
    }

    public function test_filter_handle_upload_prefilter_rejects_xxe_injection(): void
    {
        $service = SvgService::get_instance();
        $temp_svg = $this->temp_dir . '/upload_xxe.svg';
        file_put_contents($temp_svg, '<!DOCTYPE svg [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><svg xmlns="http://www.w3.org/2000/svg">&xxe;</svg>');

        $file_array = [
            'name'     => 'evil.svg',
            'type'     => 'image/svg+xml',
            'tmp_name' => $temp_svg,
            'error'    => 0,
            'size'     => filesize($temp_svg),
        ];

        $processed = $service->filter_handle_upload_prefilter($file_array);
        $this->assertNotEmpty($processed['error']);
        $this->assertStringContainsString('Security verification failed', $processed['error']);
    }

    public function test_filter_attachment_metadata_computes_dimensions_without_subsizes(): void
    {
        $service = SvgService::get_instance();
        $temp_svg = $this->temp_dir . '/meta.svg';
        file_put_contents($temp_svg, '<svg width="300" height="150" xmlns="http://www.w3.org/2000/svg"></svg>');

        $GLOBALS['wp_post_mime_types'][42] = 'image/svg+xml';
        $GLOBALS['wp_attached_files'][42] = $temp_svg;

        $meta = $service->filter_attachment_metadata([], 42);

        $this->assertIsArray($meta);
        $this->assertSame(300, $meta['width']);
        $this->assertSame(150, $meta['height']);
        $this->assertSame([], $meta['sizes']);
    }

    public function test_filter_prepare_attachment_for_js_populates_full_and_thumbnail_sizes(): void
    {
        $service = SvgService::get_instance();
        $post = new WP_Post();
        $post->ID = 99;

        $response = [
            'id'     => 99,
            'mime'   => 'image/svg+xml',
            'url'    => 'https://example.com/wp-content/uploads/logo.svg',
            'width'  => 512,
            'height' => 512,
        ];

        $enriched = $service->filter_prepare_attachment_for_js($response, $post, []);

        $this->assertArrayHasKey('sizes', $enriched);
        $this->assertArrayHasKey('full', $enriched['sizes']);
        $this->assertArrayHasKey('thumbnail', $enriched['sizes']);
        $this->assertSame('https://example.com/wp-content/uploads/logo.svg', $enriched['sizes']['thumbnail']['url']);
        $this->assertSame('https://example.com/wp-content/uploads/logo.svg', $enriched['icon']);
    }
}

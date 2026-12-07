<?php
/**
 * Modern WordPress Featured Image Fallback Service Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\FeaturedImageService;
use PHPUnit\Framework\TestCase;

/**
 * Class FeaturedImageServiceTest
 */
final class FeaturedImageServiceTest extends TestCase
{
    private FeaturedImageService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = FeaturedImageService::get_instance();
        $this->service->reset_state();

        $GLOBALS['wp_current_post_id'] = 101;
        $GLOBALS['wp_post_titles'] = [101 => 'Unit Test Page'];
        $GLOBALS['wp_post_thumbnails'] = [];
        $GLOBALS['wp_is_singular'] = true;
        $GLOBALS['wp_current_theme'] = 'mwp_baseline';
    }

    protected function tearDown(): void
    {
        $this->service->reset_state();
        $GLOBALS['wp_filters'] = [];
        unset(
            $GLOBALS['wp_current_post_id'],
            $GLOBALS['wp_post_titles'],
            $GLOBALS['wp_post_thumbnails'],
            $GLOBALS['wp_is_singular'],
            $GLOBALS['wp_current_theme'],
            $GLOBALS['wp_current_stylesheet']
        );
        parent::tearDown();
    }

    public function testSingletonInstanceReturnsService(): void
    {
        $this->assertInstanceOf(FeaturedImageService::class, $this->service);
        $this->assertSame($this->service, FeaturedImageService::get_instance());
    }

    public function testGetRandomFallbackImageReturnsValidDefaultPayload(): void
    {
        $fallback = $this->service->get_random_fallback_image(101);

        $this->assertIsArray($fallback);
        $this->assertArrayHasKey('filename', $fallback);
        $this->assertArrayHasKey('url', $fallback);
        $this->assertArrayHasKey('width', $fallback);
        $this->assertArrayHasKey('height', $fallback);
        $this->assertArrayHasKey('alt', $fallback);

        $this->assertContains($fallback['filename'], FeaturedImageService::DEFAULT_IMAGES);
        $this->assertStringEndsWith('.png', $fallback['filename']);
        $this->assertStringContainsString('/png/mwp/', $fallback['url']);
        $this->assertSame(1672, $fallback['width']);
        $this->assertSame(941, $fallback['height']);
    }

    public function testFallbackIsCachedPerPostDuringRequest(): void
    {
        $first = $this->service->get_random_fallback_image(101);
        $second = $this->service->get_random_fallback_image(101);

        $this->assertSame($first['filename'], $second['filename']);
        $this->assertSame($first['url'], $second['url']);
    }

    public function testFilterFeaturedImageBlockPreservesExistingThumbnail(): void
    {
        $existing = '<figure class="wp-block-post-featured-image"><img src="https://example.com/custom.png" alt="Custom" /></figure>';
        $filtered = $this->service->filter_featured_image_block($existing, []);

        $this->assertSame($existing, $filtered);
    }

    public function testFilterFeaturedImageBlockGeneratesFallbackWhenEmpty(): void
    {
        $filtered = $this->service->filter_featured_image_block('', ['attrs' => ['align' => 'center']]);

        $this->assertStringContainsString('<figure class="wp-block-post-featured-image aligncenter mwp-featured-image-fallback">', $filtered);
        $this->assertStringContainsString('<img src="http://localhost:8080/png/mwp/', $filtered);
        $this->assertStringContainsString('width="1672" height="941"', $filtered);
        $this->assertStringContainsString('.png', $filtered);
    }

    public function testFilterPostThumbnailHtmlFallback(): void
    {
        $existing = '<img src="https://example.com/existing.jpg" />';
        $this->assertSame($existing, $this->service->filter_post_thumbnail_html($existing, 101, 5, 'full', ''));

        $fallback = $this->service->filter_post_thumbnail_html('', 101, 0, 'full', '');
        $this->assertStringContainsString('<img src="http://localhost:8080/png/mwp/', $fallback);
        $this->assertStringContainsString('mwp-featured-image-fallback', $fallback);
        $this->assertStringContainsString('width="1672" height="941"', $fallback);
    }

    public function testFilterTheContentInjectsFallbackIfNoBlockRendered(): void
    {
        $content = '<p>Page body text.</p>';
        $output = $this->service->filter_the_content($content);

        $this->assertStringContainsString('<figure class="wp-block-post-featured-image aligncenter"', $output);
        $this->assertStringContainsString('<p>Page body text.</p>', $output);
    }

    public function testRenderOpenGraphMetaOutputsTags(): void
    {
        ob_start();
        $this->service->render_open_graph_meta();
        $output = ob_get_clean();

        $this->assertStringContainsString('<meta property="og:image"', $output);
        $this->assertStringContainsString('<meta property="og:image:width" content="1672"', $output);
        $this->assertStringContainsString('<meta property="og:image:height" content="941"', $output);
        $this->assertStringContainsString('<meta property="og:image:type" content="image/png"', $output);
        $this->assertStringContainsString('<meta name="twitter:card" content="summary_large_image"', $output);
        $this->assertStringContainsString('<meta name="twitter:image"', $output);
        $this->assertStringContainsString('.png', $output);
    }

    public function testFilterFeaturedImageBlockPreservesCustomClassesAndWrapsLink(): void
    {
        $filtered = $this->service->filter_featured_image_block('', [
            'attrs' => [
                'className' => 'antigravity-card__media custom-card-class',
                'isLink'    => true,
            ],
        ]);

        $this->assertStringContainsString('antigravity-card__media', $filtered);
        $this->assertStringContainsString('custom-card-class', $filtered);
        $this->assertStringContainsString('mwp-featured-image-fallback', $filtered);
        $this->assertStringContainsString('<a href="http://localhost:8080/?p=101" target="_self">', $filtered);
    }

    public function testGovmintThemeDisablesFeaturedImages(): void
    {
        $GLOBALS['wp_current_theme'] = 'mwp_govmint';

        $this->assertTrue($this->service->is_featured_image_disabled());

        // Featured image block returns empty string in Govmint.
        $this->assertSame('', $this->service->filter_featured_image_block('', []));

        // Even with existing content, block is suppressed in Govmint.
        $existing = '<figure class="wp-block-post-featured-image"><img src="https://example.com/custom.png" alt="Custom" /></figure>';
        $this->assertSame('', $this->service->filter_featured_image_block($existing, []));

        // Post thumbnail HTML returns empty string in Govmint.
        $this->assertSame('', $this->service->filter_post_thumbnail_html('<img src="test.jpg" />', 101, 1, 'full', ''));

        // Singular content is not prepended with featured image in Govmint.
        $content = '<p>Govmint content body.</p>';
        $this->assertSame($content, $this->service->filter_the_content($content));
    }

    public function testGovmintThemeRendersSingleOpenGraphAndTwitterCardForAllPages(): void
    {
        $GLOBALS['wp_current_theme'] = 'mwp_govmint';
        $GLOBALS['wp_current_stylesheet'] = 'mwp_govmint';

        // 1. Singular post context
        $GLOBALS['wp_is_singular'] = true;
        $GLOBALS['wp_post_id'] = 101;
        $GLOBALS['wp_post_titles'][101] = 'Govmint Guidance Post';

        ob_start();
        $this->service->render_open_graph_meta();
        $output_singular = (string) ob_get_clean();

        $this->assertStringContainsString('og-govmint.png', $output_singular);
        $this->assertStringContainsString('twitter:card" content="summary_large_image"', $output_singular);
        $this->assertStringContainsString('og:image:width" content="1200"', $output_singular);
        $this->assertStringContainsString('og:image:height" content="630"', $output_singular);

        // 2. Non-singular archive context (e.g. category or tag page)
        $GLOBALS['wp_is_singular'] = false;
        $GLOBALS['wp_is_front_page'] = false;
        $GLOBALS['wp_is_home'] = false;
        $GLOBALS['wp_post_id'] = 0;

        ob_start();
        $this->service->render_open_graph_meta();
        $output_archive = (string) ob_get_clean();

        $this->assertStringContainsString('og-govmint.png', $output_archive);
        $this->assertStringContainsString('twitter:card" content="summary_large_image"', $output_archive);
        $this->assertStringContainsString('og:image:width" content="1200"', $output_archive);
        $this->assertStringContainsString('og:image:height" content="630"', $output_archive);
    }

    public function testFilterCanDisableFeaturedImagesGlobally(): void
    {
        $GLOBALS['wp_current_theme'] = 'mwp_baseline';
        $GLOBALS['wp_filters']['mwp_display_featured_images'] = [
            ['callback' => static fn(): bool => false, 'priority' => 10, 'args' => 1],
        ];

        $this->assertTrue($this->service->is_featured_image_disabled());
        $this->assertSame('', $this->service->filter_featured_image_block('', []));
        $this->assertSame('', $this->service->filter_post_thumbnail_html('<img src="test.jpg" />', 101, 1, 'full', ''));

        $content = '<p>Baseline content body.</p>';
        $this->assertSame($content, $this->service->filter_the_content($content));
    }

    public function testCustomFallbackUrlFilterOverridesDefaults(): void
    {
        $custom_url = 'https://example.com/defaults/placeholders/placeholder-01.webp';
        $GLOBALS['wp_filters']['mwp_featured_image_fallback_url'] = [
            ['callback' => static fn(): string => $custom_url, 'priority' => 10, 'args' => 2],
        ];

        $fallback = $this->service->get_random_fallback_image(101);

        $this->assertSame('placeholder-01.webp', $fallback['filename']);
        $this->assertSame($custom_url, $fallback['url']);
    }

    public function testFilterCanDisableFallbackImagesWhileKeepingRealThumbnails(): void
    {
        $GLOBALS['wp_current_theme'] = 'mwp_baseline';
        $GLOBALS['wp_filters']['mwp_featured_image_fallback_enabled'] = [
            ['callback' => static fn(): bool => false, 'priority' => 10, 'args' => 1],
        ];

        $this->assertFalse($this->service->is_fallback_enabled());

        $existing_block = '<figure class="wp-block-post-featured-image"><img src="https://example.com/custom.png" alt="Custom" /></figure>';
        $this->assertSame($existing_block, $this->service->filter_featured_image_block($existing_block, []));
        $this->assertSame('', $this->service->filter_featured_image_block('', []));

        $existing_thumb = '<img src="https://example.com/existing.jpg" />';
        $this->assertSame($existing_thumb, $this->service->filter_post_thumbnail_html($existing_thumb, 101, 5, 'full', ''));
        $this->assertSame('', $this->service->filter_post_thumbnail_html('', 101, 0, 'full', ''));

        $content = '<p>Baseline content body.</p>';
        $this->assertSame($content, $this->service->filter_the_content($content));
    }
}

<?php
/**
 * Modern WordPress (mpw_wordpress) theme functions and related-content engine.
 *
 * @package mpw_wordpress
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

define('MPW_WORDPRESS_VERSION', '1.1.16');

/**
 * Register core theme supports.
 */
add_action('after_setup_theme', static function (): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('wp-block-styles');
    add_theme_support('responsive-embeds');
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
});

/**
 * Omit fallback featured images in page/post bodies when no thumbnail is assigned.
 */
add_filter('mwp_featured_image_fallback_enabled', '__return_false');

/**
 * Suppress automatic full-width featured image injection on The Book page,
 * where the cover is rendered in a dedicated sidebar frame.
 */
add_filter('mwp_display_featured_images', static function (bool $enabled): bool {
    return is_page(['buy-the-book', 'the-book']) ? false : $enabled;
});

/**
 * Position the MWP Share bar below the featured image (if present) and above the body content.
 */
add_filter('the_content', static function (string $content): string {
    if (!is_singular() || !in_the_loop() || !is_main_query()) {
        return $content;
    }

    if (!preg_match('/<div class="mwp-share-container"[\s\S]*?<\/div>\s*<\/div>/i', $content, $share_match)) {
        return $content;
    }

    $share_html = $share_match[0];
    $content    = str_replace($share_html, '', $content);

    if (preg_match('/^\s*<figure\b[^>]*class="[^"]*wp-block-post-featured-image[^"]*"[^>]*>[\s\S]*?<\/figure>\s*/i', $content, $fig_match)) {
        return $fig_match[0] . "\n" . $share_html . "\n" . substr($content, strlen($fig_match[0]));
    }

    return $share_html . "\n" . $content;
}, 25);

/**
 * Enqueue theme stylesheet.
 */
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style(
        'mpw_wordpress-fonts',
        'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..600;1,400&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap',
        [],
        null
    );

    $style_path = get_stylesheet_directory() . '/style.css';
    $style_ver  = is_readable($style_path) ? MPW_WORDPRESS_VERSION . '.' . (string) filemtime($style_path) : MPW_WORDPRESS_VERSION;

    wp_enqueue_style(
        'mpw_wordpress-style',
        get_stylesheet_uri(),
        ['mpw_wordpress-fonts'],
        $style_ver
    );
});

/**
 * Emit accessible skip-link immediately after opening <body>.
 */
add_action('wp_body_open', static function (): void {
    echo '<a class="skip-link" href="#main-content">' . esc_html__('Skip to main content', 'mpw_wordpress') . '</a>';
});

/**
 * Emit baseline Open Graph metadata.
 */
add_action('wp_head', static function (): void {
    $title = wp_get_document_title();
    $desc  = get_bloginfo('description');
    $url   = is_singular() ? (string) get_permalink() : home_url('/');
    $img   = get_theme_file_uri('assets/modern-wordpress.svg');

    if (is_singular() && has_post_thumbnail()) {
        $thumb = get_the_post_thumbnail_url(get_queried_object_id(), 'large');
        if (is_string($thumb) && $thumb !== '') {
            $img = $thumb;
        }
    }

    printf(
        "<meta name=\"color-scheme\" content=\"light only\" />\n<meta property=\"og:type\" content=\"%s\" />\n<meta property=\"og:title\" content=\"%s\" />\n<meta property=\"og:description\" content=\"%s\" />\n<meta property=\"og:url\" content=\"%s\" />\n<meta property=\"og:image\" content=\"%s\" />\n",
        esc_attr(is_singular() ? 'article' : 'website'),
        esc_attr($title),
        esc_attr($desc !== '' ? $desc : 'Modern WordPress: engineering-first WordPress architecture and guides.'),
        esc_url($url),
        esc_url($img)
    );
});

/**
 * Return the Government Standard badge markup.
 */
function mpw_wordpress_gov_crown_svg(int $size = 20): string
{
    $height = max(16, $size);
    $width  = (int) round($height * 215 / 20);
    return sprintf(
        '<img class="mpw-gov-badge" src="%1$s" width="%2$d" height="%3$d" alt="" aria-hidden="true" decoding="async" />',
        esc_url(get_theme_file_uri('assets/government-standard-badge.svg')),
        $width,
        $height
    );
}

/**
 * Compact multi-line shortcode HTML so wpautop does not inject <br> or <p> tags.
 */
function mpw_wordpress_compact_html(string $html): string
{
    return (string) preg_replace(['/>\s+</', '/\s{2,}/'], ['><', ' '], trim($html));
}

/**
 * Return the theme logo URL.
 */
function mpw_wordpress_logo_url(): string
{
    return get_theme_file_uri('assets/modern-wordpress.svg');
}

/**
 * Return the inline header brand SVG mark (no background, inherits currentColor).
 */
function mpw_wordpress_brand_svg(int $size = 30): string
{
    $size = max(16, $size);
    $svg_path = get_theme_file_path('assets/modern-wordpress.svg');
    $inner = '';

    if (is_readable($svg_path)) {
        $raw = (string) file_get_contents($svg_path);
        if (preg_match('/<svg\b[^>]*>(.*)<\/svg>/s', $raw, $matches)) {
            $body = $matches[1];
            // Strip title and the squircle background path (#Path / #3858E9).
            $body = (string) preg_replace('/<title>.*?<\/title>/s', '', $body);
            $body = (string) preg_replace('/<path\b[^>]*\bid=["\']Path["\'][^>]*>(?:<\/path>)?/i', '', $body);
            $body = (string) preg_replace('/<path\b[^>]*\bfill=["\']#3858E9["\'][^>]*>(?:<\/path>)?/i', '', $body);
            $body = str_ireplace('fill="#FFFFFF"', 'fill="currentColor"', $body);
            $inner = trim($body);
        }
    }

    if ($inner === '') {
        $inner = '<path d="M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z" fill="currentColor" fill-rule="nonzero"/>';
    }

    return sprintf(
        '<svg class="mpw-brand-logo" width="%1$d" height="%1$d" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">%2$s</svg>',
        $size,
        $inner
    );
}

/**
 * Calculate estimated reading time in minutes.
 */
function mpw_wordpress_reading_time(int $post_id): int
{
    $content = (string) get_post_field('post_content', $post_id);
    $words   = str_word_count(wp_strip_all_tags($content));
    return max(1, (int) ceil($words / 220));
}

/**
 * Build a clean plain-text excerpt for a post or page.
 */
function mpw_wordpress_excerpt(int $post_id, int $word_limit = 24): string
{
    $excerpt = (string) get_post_field('post_excerpt', $post_id);
    if ($excerpt === '') {
        $excerpt = (string) get_post_field('post_content', $post_id);
    }
    $clean = wp_strip_all_tags(strip_shortcodes($excerpt));
    return wp_trim_words($clean, $word_limit, '...');
}

/**
 * Render a reusable article/guide card.
 */
function mpw_wordpress_render_card(\WP_Post $item, bool $show_date = true): string
{
    $post_id   = (int) $item->ID;
    $permalink = (string) get_permalink($post_id);
    $title     = get_the_title($post_id);
    $excerpt   = mpw_wordpress_excerpt($post_id, 22);
    $cats      = get_the_category($post_id);
    $badge     = '';

    if (!empty($cats) && $cats[0] instanceof \WP_Term) {
        $badge = sprintf(
            '<a class="mpw-badge" href="%s">%s</a>',
            esc_url((string) get_category_link($cats[0]->term_id)),
            esc_html($cats[0]->name)
        );
    } elseif ($item->post_type === 'page') {
        $badge = '<span class="mpw-badge">' . esc_html__('Core Guide', 'mpw_wordpress') . '</span>';
    }

    ob_start();
    ?>
    <article class="mpw-card">
        <div>
            <?php if ($badge !== '') : ?>
                <div class="mpw-card-meta">
                    <?php echo $badge; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                </div>
            <?php endif; ?>
            <h3 class="mpw-card-title" style="margin-top: 0.75rem;">
                <a href="<?php echo esc_url($permalink); ?>"><?php echo esc_html($title); ?></a>
            </h3>
            <p class="mpw-card-excerpt" style="margin-top: 0.5rem;">
                <?php echo esc_html($excerpt); ?>
            </p>
        </div>
        <div class="mpw-card-footer">
            <span></span>
            <a class="mpw-card-arrow" href="<?php echo esc_url($permalink); ?>" aria-label="<?php echo esc_attr(sprintf('Read %s', $title)); ?>">
                <span aria-hidden="true">&#8594;</span>
            </a>
        </div>
    </article>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
}

/**
 * Retrieve populated categories sorted by post count descending.
 *
 * @return \WP_Term[]
 */
function mpw_wordpress_get_active_categories(int $limit = 8): array
{
    $terms = get_categories([
        'orderby'    => 'count',
        'order'      => 'DESC',
        'hide_empty' => true,
        'number'     => $limit,
    ]);

    return is_array($terms) ? $terms : [];
}

/**
 * Query related posts for a given post or page.
 *
 * @return \WP_Post[]
 */
function mpw_wordpress_query_related_posts(int $current_id, int $limit = 4): array
{
    $post_type = get_post_type($current_id);
    $exclude   = [$current_id];
    $results   = [];

    if ($post_type === 'post') {
        $cat_ids = wp_get_post_categories($current_id);
        $tag_ids = wp_get_post_tags($current_id, ['fields' => 'ids']);

        $tax_query = ['relation' => 'OR'];
        if (!empty($cat_ids)) {
            $tax_query[] = [
                'taxonomy' => 'category',
                'field'    => 'term_id',
                'terms'    => $cat_ids,
            ];
        }
        if (!empty($tag_ids)) {
            $tax_query[] = [
                'taxonomy' => 'post_tag',
                'field'    => 'term_id',
                'terms'    => $tag_ids,
            ];
        }

        if (count($tax_query) > 1) {
            $results = get_posts([
                'post_type'      => 'post',
                'post_status'    => 'publish',
                'posts_per_page' => $limit,
                'post__not_in'   => $exclude,
                'tax_query'      => $tax_query,
                'orderby'        => 'date',
                'order'          => 'DESC',
            ]);
        }
    } elseif ($post_type === 'page') {
        $title_words = preg_split('/\s+/', wp_strip_all_tags(get_the_title($current_id)));
        $keywords    = array_filter(is_array($title_words) ? $title_words : [], static fn(string $w): bool => strlen($w) >= 4);
        if (!empty($keywords)) {
            $results = get_posts([
                'post_type'      => 'post',
                'post_status'    => 'publish',
                'posts_per_page' => $limit,
                's'              => implode(' ', array_slice($keywords, 0, 2)),
            ]);
        }
    }

    if (count($results) < $limit) {
        foreach ($results as $found) {
            $exclude[] = (int) $found->ID;
        }
        $fallback = get_posts([
            'post_type'      => 'post',
            'post_status'    => 'publish',
            'posts_per_page' => $limit - count($results),
            'post__not_in'   => $exclude,
            'orderby'        => 'date',
            'order'          => 'DESC',
        ]);
        $results = array_merge($results, $fallback);
    }

    return $results;
}

/**
 * Render an icon-only Share button wired to the MWP Share Action Dialog.
 *
 * Mirrors the Modern Publishing share icon button pattern while aligning with
 * mpw_wordpress design tokens (no border or background).
 *
 * @param string $extra_class Optional extra CSS class(es).
 */
function mpw_wordpress_share_icon_btn_html(string $extra_class = ''): string
{
    $url   = is_singular() ? (string) get_permalink() : home_url('/');
    $title = is_singular() ? (string) get_the_title() : (string) get_bloginfo('name');

    $classes = trim('mpw-share-icon-btn mwp-share-trigger-btn ' . $extra_class);
    $label   = $title !== ''
        ? sprintf(
            /* translators: %s: page or post title */
            __('Share: %s', 'mpw_wordpress'),
            $title
        )
        : __('Share this page', 'mpw_wordpress');

    $svg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        . '<circle cx="18" cy="5" r="3"></circle>'
        . '<circle cx="6" cy="12" r="3"></circle>'
        . '<circle cx="18" cy="19" r="3"></circle>'
        . '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>'
        . '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>'
        . '</svg>';

    return sprintf(
        '<button type="button" class="%1$s" data-url="%2$s" data-title="%3$s" aria-haspopup="dialog" aria-expanded="false" aria-controls="mwp-share-dialog" aria-label="%4$s" title="%4$s">%5$s</button>',
        esc_attr($classes),
        esc_url($url),
        esc_attr($title),
        esc_attr($label),
        $svg
    );
}

add_shortcode('mpw_wordpress_share_icon_btn', static function (): string {
    return mpw_wordpress_share_icon_btn_html();
});

/**
 * Return the Government Standard conformance banner markup.
 */
function mpw_wordpress_gov_banner_html(): string {
    ob_start();
    ?>
    <section class="mpw-gov-banner" aria-label="<?php esc_attr_e('Government Standard Conformance', 'mpw_wordpress'); ?>">
        <div class="mpw-container">
            <div class="mpw-gov-banner-inner">
                <div class="mpw-gov-banner-brand">
                    <a href="<?php echo esc_url(home_url('/government-standard-audit/')); ?>" aria-label="<?php esc_attr_e('Government Standard Audit', 'mpw_wordpress'); ?>" class="mpw-gov-banner-icon">
                        <?php echo mpw_wordpress_gov_crown_svg(20); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    </a>
                </div>
            </div>
        </div>
    </section>
    <?php
    return (string) ob_get_clean();
}

/**
 * Shortcode: Site Header.
 */
add_shortcode('mpw_wordpress_header', static function (): string {
    $site_name = get_bloginfo('name');
    $home_url  = home_url('/');
    $cats      = mpw_wordpress_get_active_categories(4);
    $glossary  = get_page_by_path('plain-english-glossary');
    $pathway   = get_page_by_path('modernise-your-wordpress-site') ?? get_page_by_path('modernise-today') ?? get_page_by_path('modernise');
    $pricing   = get_page_by_path('pricing');
    $work      = get_page_by_path('work-with-us');

    $excluded_slugs = ['architecture', 'seo'];
    $nav_cats = array_values(array_filter(
        $cats,
        static fn (\WP_Term $cat): bool => !in_array($cat->slug, $excluded_slugs, true)
            && !($pathway instanceof \WP_Post && ($cat->slug === 'modernise' || $cat->slug === 'modernise-today' || $cat->slug === 'modernise-your-wordpress-site' || $cat->name === $pathway->post_title))
    ));
    $nav_items = [];
    foreach (array_slice($nav_cats, 0, 3) as $cat) {
        $nav_items[] = [
            'label'   => $cat->name,
            'url'     => (string) get_category_link($cat->term_id),
            'current' => is_category($cat->term_id),
        ];
    }
    if ($pathway instanceof \WP_Post) {
        $nav_items[] = [
            'label'   => $pathway->post_title,
            'url'     => (string) get_permalink($pathway->ID),
            'current' => is_page($pathway->ID),
        ];
    }
    if ($glossary instanceof \WP_Post) {
        $nav_items[] = [
            'label'   => __('Glossary', 'mpw_wordpress'),
            'url'     => (string) get_permalink($glossary->ID),
            'current' => is_page($glossary->ID),
        ];
    }
    if ($pricing instanceof \WP_Post) {
        $nav_items[] = [
            'label'   => $pricing->post_title,
            'url'     => (string) get_permalink($pricing->ID),
            'current' => is_page($pricing->ID),
        ];
    }

    ob_start();
    ?>
    <header class="mpw-site-header" role="banner">
        <div class="mpw-header-inner">
            <div class="mpw-header-left">
                <div class="mpw-brand-wrap">
                    <a class="mpw-brand-link" href="<?php echo esc_url($home_url); ?>">
                        <?php echo mpw_wordpress_brand_svg(30); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        <span><?php echo esc_html($site_name !== '' ? $site_name : 'Modern WordPress'); ?></span>
                    </a>
                </div>

                <nav class="mpw-primary-nav" aria-label="<?php esc_attr_e('Primary Navigation', 'mpw_wordpress'); ?>">
                    <ul class="mpw-nav-list">
                        <?php foreach ($nav_items as $item) : ?>
                            <li>
                                <a class="mpw-nav-link" href="<?php echo esc_url($item['url']); ?>"<?php echo $item['current'] ? ' aria-current="page"' : ''; ?>>
                                    <?php echo esc_html($item['label']); ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </nav>
            </div>

            <div class="mpw-header-right">
                <?php echo mpw_wordpress_share_icon_btn_html('mpw-nav-share'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                <a class="mpw-nav-search" href="<?php echo esc_url(home_url('/?s=')); ?>" aria-label="<?php esc_attr_e('Search guides', 'mpw_wordpress'); ?>">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </a>
                <?php if ($work instanceof \WP_Post) : ?>
                    <a class="mpw-nav-cta" href="<?php echo esc_url((string) get_permalink($work->ID)); ?>">
                        <?php echo esc_html($work->post_title); ?>
                    </a>
                <?php endif; ?>
                <button
                    type="button"
                    class="mpw-mobile-menu-toggle"
                    aria-expanded="false"
                    aria-controls="mpw-mobile-nav-drawer"
                    aria-label="<?php esc_attr_e('Toggle navigation menu', 'mpw_wordpress'); ?>"
                >
                    <svg class="mpw-menu-icon-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    <svg class="mpw-menu-icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>

        <nav id="mpw-mobile-nav-drawer" class="mpw-mobile-nav-drawer" aria-label="<?php esc_attr_e('Mobile Navigation', 'mpw_wordpress'); ?>" hidden>
            <ul class="mpw-mobile-nav-list">
                <?php foreach ($nav_items as $item) : ?>
                    <li>
                        <a class="mpw-mobile-nav-link" href="<?php echo esc_url($item['url']); ?>"<?php echo $item['current'] ? ' aria-current="page"' : ''; ?>>
                            <?php echo esc_html($item['label']); ?>
                        </a>
                    </li>
                <?php endforeach; ?>
                <?php if ($work instanceof \WP_Post) : ?>
                    <li class="mpw-mobile-nav-cta-item">
                        <a class="mpw-mobile-nav-cta" href="<?php echo esc_url((string) get_permalink($work->ID)); ?>">
                            <?php echo esc_html($work->post_title); ?>
                        </a>
                    </li>
                <?php endif; ?>
            </ul>
        </nav>
    </header>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

add_action('wp_footer', static function (): void {
    ?>
    <script>
    (function () {
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var link = document.querySelector('.mpw-site-header .mpw-brand-link');
        var logo = link ? link.querySelector('.mpw-brand-logo') : null;
        if (!reduced && link && logo && typeof logo.animate === 'function') {
            var nudge = function () {
                logo.animate(
                    [
                        { transform: 'scale(1)' },
                        { transform: 'scale(0.92) rotate(-3deg)', offset: 0.35 },
                        { transform: 'scale(1.03) rotate(0deg)', offset: 0.75 },
                        { transform: 'scale(1)' }
                    ],
                    { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            };
            link.addEventListener('click', function (e) {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) { return; }
                nudge();
                var target = link.getAttribute('href');
                if (target && window.location.href !== target) {
                    e.preventDefault();
                    window.setTimeout(function () { window.location.href = target; }, 140);
                }
            });
        }

        var toggle = document.querySelector('.mpw-mobile-menu-toggle');
        var drawer = document.getElementById('mpw-mobile-nav-drawer');
        if (toggle && drawer) {
            var closeMenu = function () {
                toggle.setAttribute('aria-expanded', 'false');
                drawer.setAttribute('hidden', '');
            };
            toggle.addEventListener('click', function () {
                var expanded = toggle.getAttribute('aria-expanded') === 'true';
                if (expanded) {
                    closeMenu();
                } else {
                    toggle.setAttribute('aria-expanded', 'true');
                    drawer.removeAttribute('hidden');
                }
            });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                    closeMenu();
                    toggle.focus();
                }
            });
            document.addEventListener('click', function (e) {
                if (toggle.getAttribute('aria-expanded') === 'true' && !drawer.contains(e.target) && !toggle.contains(e.target)) {
                    closeMenu();
                }
            });
            window.addEventListener('resize', function () {
                if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') {
                    closeMenu();
                }
            });
        }
    })();
    </script>
    <?php
});

/**
 * Shortcode: Site Footer.
 */
add_shortcode('mpw_wordpress_footer', static function (): string {
    $site_name = get_bloginfo('name');
    $cats      = mpw_wordpress_get_active_categories(4);

    $start_here_slugs = [
        'modernise-your-wordpress-site' => __('Update your WordPress site', 'mpw_wordpress'),
        'managed-modernisation-service' => __('Our managed service', 'mpw_wordpress'),
        'pricing'                       => __('Pricing', 'mpw_wordpress'),
        'buy-the-book'                  => __('Buy The Book', 'mpw_wordpress'),
    ];
    $start_here_links = [];
    foreach ($start_here_slugs as $slug => $fallback_label) {
        $pg = get_page_by_path($slug);
        $start_here_links[] = [
            'label' => in_array($slug, ['modernise-your-wordpress-site', 'managed-modernisation-service'], true)
                ? $fallback_label
                : ($pg instanceof \WP_Post ? $pg->post_title : $fallback_label),
            'url'   => $pg instanceof \WP_Post ? (string) get_permalink($pg->ID) : home_url('/' . $slug . '/'),
        ];
    }

    $audit_page = get_page_by_path('government-standard-audit');
    $audit_url  = $audit_page instanceof \WP_Post
        ? (string) get_permalink($audit_page->ID)
        : home_url('/government-standard-audit/');

    $lighthouse_page = get_page_by_path('lighthouse-report');
    $lighthouse_url  = $lighthouse_page instanceof \WP_Post
        ? (string) get_permalink($lighthouse_page->ID)
        : home_url('/lighthouse-report/');

    ob_start();
    ?>
    <footer class="mpw-site-footer" role="contentinfo">
        <div class="mpw-container">
            <div class="mpw-footer-grid">
                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Categories', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <?php foreach ($cats as $cat) : ?>
                            <li>
                                <a href="<?php echo esc_url((string) get_category_link($cat->term_id)); ?>">
                                    <?php echo esc_html($cat->name); ?> (<?php echo esc_html((string) $cat->count); ?>)
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Start Here', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <?php foreach ($start_here_links as $item) : ?>
                            <li>
                                <a href="<?php echo esc_url($item['url']); ?>">
                                    <?php echo esc_html($item['label']); ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Standards & more', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <li><a href="<?php echo esc_url($audit_url); ?>"><?php esc_html_e('Standards Audit', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url($lighthouse_url); ?>"><?php esc_html_e('Lighthouse Report', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/wp-json/wp/v2/posts')); ?>"><?php esc_html_e('REST API Feed', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/llms.txt')); ?>"><?php esc_html_e('LLMs', 'mpw_wordpress'); ?></a></li>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Ecosystem', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <li><a href="https://modern-techstack.pro/"><?php esc_html_e('Modern Techstack', 'mpw_wordpress'); ?></a></li>
                        <li><a href="https://modern-publishing.pro/"><?php esc_html_e('Modern Publishing', 'mpw_wordpress'); ?></a></li>
                        <li><a href="https://modern-flash.pro/"><?php esc_html_e('Modern Flash', 'mpw_wordpress'); ?></a></li>
                    </ul>
                </div>
            </div>

            <div class="mpw-footer-bottom">
                <a class="mpw-brand-link" href="<?php echo esc_url(home_url('/')); ?>">
                    <?php echo mpw_wordpress_brand_svg(30); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    <span><?php echo esc_html($site_name !== '' ? $site_name : 'Modern WordPress'); ?></span>
                </a>
                <span class="mpw-footer-tagline"><?php esc_html_e('Code is Free.', 'mpw_wordpress'); ?></span>
                <a href="<?php echo esc_url($audit_url); ?>" aria-label="<?php esc_attr_e('Standards Audit', 'mpw_wordpress'); ?>" class="mpw-gov-banner-icon">
                    <?php echo mpw_wordpress_gov_crown_svg(20); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                </a>
            </div>
        </div>
    </footer>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: WordPress.org-inspired Front Page with Related Content Discovery.
 */
add_shortcode('mpw_wordpress_front_page', static function (): string {
    $cats        = mpw_wordpress_get_active_categories(4);
    $recent      = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 6,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ]);
    $pages       = get_pages([
        'sort_column' => 'menu_order,post_title',
        'number'      => 9,
    ]);
    $post_counts = wp_count_posts('post');
    $pub_posts   = isset($post_counts->publish) ? (int) $post_counts->publish : count($recent);
    $pathway     = get_page_by_path('modernise-your-wordpress-site') ?? get_page_by_path('modernise-today') ?? get_page_by_path('modernise');
    $toolkit     = get_page_by_path('the-open-source-toolkit');
    $work        = get_page_by_path('work-with-us');

    ob_start();
    $random_posts = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 1,
        'orderby'        => 'rand',
    ]);
    $lead_post = $random_posts[0] ?? ($recent[0] ?? null);
    ?>
    <?php if ($lead_post instanceof \WP_Post) : ?>
        <div class="mpw-announcement">
            <a href="<?php echo esc_url((string) get_permalink($lead_post->ID)); ?>">
                <?php echo esc_html($lead_post->post_title); ?> &#8594;
            </a>
        </div>
    <?php endif; ?>

    <section class="mpw-hero" id="intro" aria-labelledby="mpw-hero-heading">
        <div class="mpw-container">
            <div class="mpw-hero-grid">
                <div>
                    <h1 id="mpw-hero-heading" class="mpw-hero-title">
                        <?php esc_html_e('Meet Modern WordPress', 'mpw_wordpress'); ?>
                    </h1>
                    <p class="mpw-hero-subtitle">
                        <?php esc_html_e('Keep your WordPress CMS and years of SEO whilst moving to a fast, portable, government standards architecture.', 'mpw_wordpress'); ?>
                    </p>
                    <div class="mpw-hero-actions">
                        <?php if ($pathway instanceof \WP_Post) : ?>
                            <a class="mpw-btn mpw-btn--primary" href="<?php echo esc_url((string) get_permalink($pathway->ID)); ?>">
                                <?php esc_html_e('Modernise Your Site', 'mpw_wordpress'); ?>
                            </a>
                        <?php else : ?>
                            <a class="mpw-btn mpw-btn--primary" href="#latest-guides">
                                <?php esc_html_e('Explore Guides', 'mpw_wordpress'); ?>
                            </a>
                        <?php endif; ?>

                        <?php if ($toolkit instanceof \WP_Post) : ?>
                            <a class="mpw-hero-link" href="<?php echo esc_url((string) get_permalink($toolkit->ID)); ?>">
                                <?php esc_html_e('Open-Source Toolkit', 'mpw_wordpress'); ?> <span aria-hidden="true">&#8594;</span>
                            </a>
                        <?php endif; ?>
                    </div>
                </div>

                <?php
                $cover_posts = get_posts([
                    'post_type'      => 'attachment',
                    'name'           => 'modern-wordpress-book-cover',
                    'post_status'    => 'inherit',
                    'posts_per_page' => 1,
                ]);
                $cover_id = !empty($cover_posts) ? (int) $cover_posts[0]->ID : 0;
                ?>
                <aside class="mpw-hero-book-aside" aria-label="<?php esc_attr_e('Modern WordPress Book', 'mpw_wordpress'); ?>">
                    <a class="mpw-hero-showcase mpw-hero-showcase--link" href="<?php echo esc_url(home_url('/buy-the-book/')); ?>"><span class="mpw-hero-book"><span class="mpw-hero-book-body"><span class="mpw-hero-showcase-title"><?php esc_html_e('Read The Book', 'mpw_wordpress'); ?></span><span class="mpw-hero-showcase-lead"><?php esc_html_e('Turn legacy WordPress codebases and messy databases into clean, containerised, type-safe web applications.', 'mpw_wordpress'); ?></span></span><?php if ($cover_id > 0) : ?><span class="mpw-hero-book-cover"><?php echo wp_get_attachment_image($cover_id, 'medium', false, ['class' => 'mpw-hero-book-img', 'loading' => 'eager', 'alt' => __('Modern WordPress: Agentic Engineering for WordPress book cover', 'mpw_wordpress')]); ?></span><?php endif; ?></span></a>
                </aside>
            </div>
        </div>
    </section>

    <section id="latest-guides" class="mpw-section mpw-section--light" aria-labelledby="mpw-guides-heading">
        <div class="mpw-container">
            <div class="mpw-section-header">
                <div>
                    <span class="mpw-section-eyebrow"><?php esc_html_e('How to', 'mpw_wordpress'); ?></span>
                    <h2 id="mpw-guides-heading" class="mpw-section-title"><?php esc_html_e('The easy path to modernising your WordPress site', 'mpw_wordpress'); ?></h2>
                </div>
            </div>

            <div class="mpw-grid-3">
                <?php
                foreach ($recent as $post_item) {
                    echo mpw_wordpress_render_card($post_item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                }
                ?>
            </div>
        </div>
    </section>

    <section class="mpw-section mpw-section--slate" aria-labelledby="mpw-directory-heading">
        <div class="mpw-container">
            <div class="mpw-section-header">
                <div>
                    <span class="mpw-section-eyebrow"><?php esc_html_e('Documentation & Reference', 'mpw_wordpress'); ?></span>
                    <h2 id="mpw-directory-heading" class="mpw-section-title"><?php esc_html_e('Core platform directory', 'mpw_wordpress'); ?></h2>
                    <p class="mpw-section-lead">
                        <?php esc_html_e('Start from the foundational pathway, inspect the open-source toolkit, or look up plain-English terminology.', 'mpw_wordpress'); ?>
                    </p>
                </div>
            </div>

            <div class="mpw-directory-list">
                <?php
                foreach ($pages as $page_item) {
                    if ((int) $page_item->ID === (int) get_option('page_on_front')) {
                        continue;
                    }
                    ?>
                    <a class="mpw-directory-item" href="<?php echo esc_url((string) get_permalink($page_item->ID)); ?>">
                        <span class="mpw-directory-title"><?php echo esc_html($page_item->post_title); ?></span>
                        <span class="mpw-directory-desc"><?php echo esc_html(mpw_wordpress_excerpt((int) $page_item->ID, 18)); ?></span>
                    </a>
                    <?php
                }
                ?>
            </div>
        </div>
    </section>

    <section class="mpw-cta-band" aria-labelledby="mpw-cta-heading">
        <div class="mpw-container">
            <?php $cta_target = ($work instanceof \WP_Post) ? (string) get_permalink($work->ID) : (($pathway instanceof \WP_Post) ? (string) get_permalink($pathway->ID) : home_url('/?s=')); ?>
            <a id="mpw-cta-heading" class="mpw-cta-giant" href="<?php echo esc_url($cta_target); ?>">
                <span><?php esc_html_e('Get started', 'mpw_wordpress'); ?></span>
                <span class="mpw-cta-giant-arrow" aria-hidden="true">&#8594;</span>
            </a>
            <p class="mpw-cta-sub">
                <?php esc_html_e('Bring your WordPress site up to modern PHP, Full Site Editing, and WCAG 2.2 AA standards.', 'mpw_wordpress'); ?>
            </p>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Render a reusable, accessible breadcrumb trail using theme tokens.
 *
 * @param array<int, array{label: string, url?: string}> $items Ordered breadcrumb items.
 * @return string Compact HTML breadcrumb navigation.
 */
function mpw_wordpress_breadcrumbs_html(array $items): string {
    if (empty($items)) {
        return '';
    }

    $home_icon = '<svg class="mpw-breadcrumbs-home-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>';
    $sep_icon  = '<svg class="mpw-breadcrumbs-sep-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 18 15 12 9 6"/></svg>';

    $total = count($items);
    ob_start();
    ?>
    <nav class="mpw-breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'mpw_wordpress'); ?>">
        <ol class="mpw-breadcrumbs-list">
            <?php foreach ($items as $index => $item) : ?>
                <?php
                $is_last = ($index === $total - 1);
                $label   = trim((string) ($item['label'] ?? ''));
                $url     = trim((string) ($item['url'] ?? ''));
                if ($label === '') {
                    continue;
                }
                ?>
                <?php if ($index > 0) : ?>
                    <li class="mpw-breadcrumbs-sep" aria-hidden="true"><?php echo $sep_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></li>
                <?php endif; ?>
                <li class="mpw-breadcrumbs-item">
                    <?php if (!$is_last && $url !== '') : ?>
                        <a class="mpw-breadcrumbs-link" href="<?php echo esc_url($url); ?>">
                            <?php if ($index === 0) : ?>
                                <?php echo $home_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            <?php endif; ?>
                            <span><?php echo esc_html($label); ?></span>
                        </a>
                    <?php else : ?>
                        <span class="mpw-breadcrumbs-current" aria-current="page">
                            <?php if ($index === 0) : ?>
                                <?php echo $home_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            <?php endif; ?>
                            <span><?php echo esc_html($label); ?></span>
                        </span>
                    <?php endif; ?>
                </li>
            <?php endforeach; ?>
        </ol>
    </nav>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
}

/**
 * Shortcode: Single Post / Page Header with Breadcrumbs.
 */
add_shortcode('mpw_wordpress_post_header', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $cats            = get_the_category($post_id);
    $container_class = is_page(['buy-the-book', 'the-book']) ? 'mpw-book-container' : 'mpw-container';
    $crumbs          = [
        [
            'label' => __('Home', 'mpw_wordpress'),
            'url'   => home_url('/'),
        ],
    ];

    if (!empty($cats) && $cats[0] instanceof \WP_Term) {
        $crumbs[] = [
            'label' => $cats[0]->name,
            'url'   => (string) get_category_link($cats[0]->term_id),
        ];
    } elseif (is_page()) {
        $ancestors = array_reverse(get_post_ancestors($post_id));
        foreach ($ancestors as $ancestor_id) {
            $crumbs[] = [
                'label' => get_the_title($ancestor_id),
                'url'   => (string) get_permalink($ancestor_id),
            ];
        }
    }

    $crumbs[] = [
        'label' => get_the_title($post_id),
    ];

    ob_start();
    ?>
    <header class="mpw-article-header">
        <div class="<?php echo esc_attr($container_class); ?>">
            <div class="mpw-article-header-top">
                <?php echo mpw_wordpress_breadcrumbs_html($crumbs); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                <?php echo mpw_wordpress_share_icon_btn_html('mpw-article-share'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
            </div>

            <?php if (!empty($cats) && $cats[0] instanceof \WP_Term) : ?>
                <div class="mpw-card-meta">
                    <a class="mpw-badge" href="<?php echo esc_url((string) get_category_link($cats[0]->term_id)); ?>">
                        <?php echo esc_html($cats[0]->name); ?>
                    </a>
                </div>
            <?php endif; ?>

            <h1 class="mpw-article-title"><?php echo esc_html(get_the_title($post_id)); ?></h1>
        </div>
    </header>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Left Metadata Sidebar for Single Posts & Pages.
 */
add_shortcode('mpw_wordpress_post_sidebar', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $post_obj = get_post($post_id);
    if (!$post_obj instanceof \WP_Post) {
        return '';
    }

    $is_single_post = $post_obj->post_type === 'post';
    $word_count     = str_word_count(wp_strip_all_tags((string) $post_obj->post_content));
    $read_mins      = max(1, (int) ceil($word_count / 200));
    $published_date = get_the_date('j F Y', $post_id);
    $modified_ts    = (int) get_post_modified_time('U', true, $post_id);
    $modified_ago   = sprintf(
        /* translators: %s: human-readable time difference */
        __('%s ago', 'mpw_wordpress'),
        human_time_diff($modified_ts, time())
    );
    $cats           = $is_single_post ? get_the_category($post_id) : [];
    $tags           = $is_single_post ? get_the_tags($post_id) : [];
    $archive_url    = (string) get_post_type_archive_link('post');

    ob_start();
    ?>
    <div class="mpw-single-meta-card">
        <div class="mpw-single-meta-row mpw-single-meta-contact">
            <?php echo mpw_wordpress_render_contact_form(true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
        </div>

        <?php if (!empty($tags) && !is_wp_error($tags)) : ?>
            <div class="mpw-single-meta-row">
                <span class="mpw-single-meta-label"><?php esc_html_e('Tags', 'mpw_wordpress'); ?></span>
                <div class="mpw-single-tags">
                    <?php foreach ($tags as $tag_item) : ?>
                        <a class="mpw-filter-pill mpw-single-tag-pill" href="<?php echo esc_url((string) get_tag_link($tag_item->term_id)); ?>">
                            <?php echo esc_html($tag_item->name); ?>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endif; ?>

        <?php if ($is_single_post) : ?>
            <div class="mpw-single-meta-row">
                <span class="mpw-single-meta-label"><?php esc_html_e('Published', 'mpw_wordpress'); ?></span>
                <time class="mpw-single-meta-value" datetime="<?php echo esc_attr((string) get_the_date('c', $post_id)); ?>">
                    <?php echo esc_html((string) $published_date); ?>
                </time>
            </div>
        <?php endif; ?>

        <div class="mpw-single-meta-row">
            <span class="mpw-single-meta-label"><?php esc_html_e('Updated', 'mpw_wordpress'); ?></span>
            <time class="mpw-single-meta-value" datetime="<?php echo esc_attr((string) get_the_modified_date('c', $post_id)); ?>">
                <?php echo esc_html($modified_ago); ?>
            </time>
        </div>
    </div>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Framed Book Cover & Metadata Aside for /buy-the-book/.
 */
add_shortcode('mpw_wordpress_book_aside', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $thumb_id = get_post_thumbnail_id($post_id);
    if (!$thumb_id) {
        $cover_posts = get_posts([
            'post_type'      => 'attachment',
            'name'           => 'modern-wordpress-book-cover',
            'post_status'    => 'inherit',
            'posts_per_page' => 1,
        ]);
        $thumb_id = !empty($cover_posts) ? (int) $cover_posts[0]->ID : 0;
    }

    ob_start();
    ?>
    <aside class="mpw-book-aside" aria-label="<?php esc_attr_e('Book Details', 'mpw_wordpress'); ?>">
        <?php if ($thumb_id > 0) : ?>
            <figure class="mpw-book-cover-frame">
                <?php
                echo wp_get_attachment_image(
                    (int) $thumb_id,
                    'medium_large',
                    false,
                    [
                        'class'   => 'mpw-book-cover-img',
                        'loading' => 'eager',
                        'alt'     => __('Modern WordPress: Agentic Engineering for WordPress book cover', 'mpw_wordpress'),
                    ]
                );
                ?>
            </figure>
        <?php endif; ?>

        <div class="mpw-book-cta-wrap"><a class="mpw-btn mpw-btn--outline-dark mpw-book-cta" href="<?php echo esc_url('https://modern-publishing.pro/books/modern-wordpress/'); ?>" target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg><span><?php esc_html_e('Buy The Book', 'mpw_wordpress'); ?></span></a></div>
        <dl class="mpw-book-meta">
            <div class="mpw-book-meta-row">
                <dt><?php esc_html_e('Author', 'mpw_wordpress'); ?></dt>
                <dd><?php esc_html_e('Chris Dorward', 'mpw_wordpress'); ?></dd>
            </div>
            <div class="mpw-book-meta-row">
                <dt><?php esc_html_e('Publisher', 'mpw_wordpress'); ?></dt>
                <dd><?php esc_html_e('Modern Publishing', 'mpw_wordpress'); ?></dd>
            </div>
            <div class="mpw-book-meta-row">
                <dt><?php esc_html_e('Extent', 'mpw_wordpress'); ?></dt>
                <dd><?php esc_html_e('21 Chapters · ~48,000 Words', 'mpw_wordpress'); ?></dd>
            </div>
        </dl>
    </aside>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Previous / Next Post Navigation.
 */
add_shortcode('mpw_wordpress_post_nav', static function (): string {
    $prev = get_previous_post();
    $next = get_next_post();

    if (!$prev instanceof \WP_Post && !$next instanceof \WP_Post) {
        return '';
    }

    ob_start();
    ?>
    <nav class="mpw-post-nav" aria-label="<?php esc_attr_e('Article Navigation', 'mpw_wordpress'); ?>">
        <?php if ($prev instanceof \WP_Post) : ?>
            <a class="mpw-post-nav-link" href="<?php echo esc_url((string) get_permalink($prev->ID)); ?>">
                <span class="mpw-post-nav-dir"><?php esc_html_e('Previous Guide', 'mpw_wordpress'); ?></span>
                <span class="mpw-post-nav-label"><?php echo esc_html($prev->post_title); ?></span>
            </a>
        <?php else : ?>
            <div></div>
        <?php endif; ?>

        <?php if ($next instanceof \WP_Post) : ?>
            <a class="mpw-post-nav-link" href="<?php echo esc_url((string) get_permalink($next->ID)); ?>" style="text-align: right;">
                <span class="mpw-post-nav-dir"><?php esc_html_e('Next Guide', 'mpw_wordpress'); ?></span>
                <span class="mpw-post-nav-label"><?php echo esc_html($next->post_title); ?></span>
            </a>
        <?php endif; ?>
    </nav>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Related Content Discovery Engine.
 */
add_shortcode('mpw_wordpress_related_content', static function (): string {
    $current_id = get_queried_object_id();
    $related    = $current_id > 0 ? mpw_wordpress_query_related_posts($current_id, 4) : [];
    if (count($related) > 1 && count($related) % 2 !== 0) {
        $related = array_slice($related, 0, count($related) - 1);
    }

    if (empty($related)) {
        return '';
    }

    ob_start();
    ?>
    <aside class="mpw-section mpw-section--light" aria-labelledby="mpw-related-heading">
        <div class="mpw-container">
            <div class="mpw-section-header">
                <div>
                    <span id="mpw-related-heading" class="mpw-section-eyebrow"><?php esc_html_e('More like this', 'mpw_wordpress'); ?></span>
                </div>
            </div>
            <div class="mpw-grid-2">
                <?php
                foreach ($related as $item) {
                    echo mpw_wordpress_render_card($item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                }
                ?>
            </div>
        </div>
    </aside>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Archive & Search Topic Filter Bar.
 */
add_shortcode('mpw_wordpress_archive_bar', static function (): string {
    $cats       = mpw_wordpress_get_active_categories(20);
    $active_id  = is_category() ? get_queried_object_id() : (is_tag() ? -1 : 0);
    $title_text = __('All Tags', 'mpw_wordpress');

    if (is_category()) {
        $title_text = single_cat_title('', false);
    } elseif (is_search()) {
        $q_str      = trim((string) get_search_query());
        $title_text = $q_str !== ''
            ? sprintf(__('Search: %s', 'mpw_wordpress'), $q_str)
            : __('Search', 'mpw_wordpress');
    } elseif (is_tag()) {
        $title_text = single_tag_title('', false);
    }

    $crumbs = [
        [
            'label' => __('Home', 'mpw_wordpress'),
            'url'   => home_url('/'),
        ],
    ];
    if (is_category()) {
        $crumbs[] = [
            'label' => __('Categories', 'mpw_wordpress'),
            'url'   => home_url('/categories/'),
        ];
    } elseif (is_tag()) {
        $crumbs[] = [
            'label' => __('Tags', 'mpw_wordpress'),
            'url'   => home_url('/tags/'),
        ];
    }
    $crumbs[] = [
        'label' => (string) $title_text,
    ];

    ob_start();
    ?>
    <header class="mpw-article-header">
        <div class="mpw-container">
            <?php echo mpw_wordpress_breadcrumbs_html($crumbs); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
            <h1 class="mpw-article-title" style="margin-bottom: 1.25rem;"><?php echo esc_html((string) $title_text); ?></h1>

            <?php if (!is_search()) : ?>
                <div class="mpw-filter-bar" role="navigation" aria-label="<?php esc_attr_e('Filter by Tag', 'mpw_wordpress'); ?>">
                    <a class="mpw-filter-pill<?php echo $active_id === 0 ? ' mpw-filter-pill--active' : ''; ?>" href="<?php echo esc_url((string) get_post_type_archive_link('post')); ?>">
                        <?php esc_html_e('All Tags', 'mpw_wordpress'); ?>
                    </a>
                    <?php foreach ($cats as $cat) : ?>
                        <a
                            class="mpw-filter-pill<?php echo $active_id === (int) $cat->term_id ? ' mpw-filter-pill--active' : ''; ?>"
                            href="<?php echo esc_url((string) get_category_link($cat->term_id)); ?>"
                        >
                            <?php echo esc_html($cat->name); ?> (<?php echo esc_html((string) $cat->count); ?>)
                        </a>
                    <?php endforeach; ?>
                </div>
                <?php
                if (is_home()) :
                    $all_tags = get_tags([
                        'hide_empty' => true,
                        'orderby'    => 'count',
                        'order'      => 'DESC',
                    ]);
                    if (!empty($all_tags) && !is_wp_error($all_tags)) :
                        ?>
                        <div class="mpw-filter-bar" style="margin-top: 1.25rem;" role="navigation" aria-label="<?php esc_attr_e('Filter by Tag', 'mpw_wordpress'); ?>">
                            <?php foreach ($all_tags as $tag_item) : ?>
                                <a
                                    class="mpw-filter-pill"
                                    href="<?php echo esc_url((string) get_tag_link($tag_item->term_id)); ?>"
                                >
                                    <?php echo esc_html($tag_item->name); ?> (<?php echo esc_html((string) $tag_item->count); ?>)
                                </a>
                            <?php endforeach; ?>
                        </div>
                        <?php
                    endif;
                endif;
                ?>
            <?php endif; ?>

            <?php if (is_search()) : ?>
                <form class="mpw-search-form" role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>">
                    <label class="skip-link" for="mpw-archive-search"><?php esc_html_e('Search guides', 'mpw_wordpress'); ?></label>
                    <input
                        id="mpw-archive-search"
                        class="mpw-search-input"
                        type="search"
                        name="s"
                        value="<?php echo esc_attr(get_search_query()); ?>"
                        placeholder="<?php esc_attr_e('Search guides, architecture, concepts...', 'mpw_wordpress'); ?>"
                        autocomplete="off"
                    />
                    <button class="mpw-btn mpw-btn--primary" type="submit"><?php esc_html_e('Search', 'mpw_wordpress'); ?></button>
                </form>
            <?php endif; ?>
        </div>
    </header>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: Archive & Search Grid.
 */
add_shortcode('mpw_wordpress_archive_grid', static function (): string {
    $is_search_view = is_search();
    $search_query   = $is_search_view ? trim((string) get_search_query()) : '';

    ob_start();
    ?>
    <section class="mpw-section">
        <div class="mpw-container">
            <?php if ($is_search_view) : ?>
                <div
                    id="mpw-live-search-results"
                    data-endpoint="<?php echo esc_url(rest_url('mpw-wordpress/v1/search')); ?>"
                    aria-live="polite"
                >
                    <?php if ($search_query !== '') : ?>
                        <?php if (have_posts()) : ?>
                            <div class="mpw-grid-3">
                                <?php
                                while (have_posts()) {
                                    the_post();
                                    $post_obj = get_post();
                                    if ($post_obj instanceof \WP_Post) {
                                        echo mpw_wordpress_render_card($post_obj, $post_obj->post_type === 'post'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                                    }
                                }
                                ?>
                            </div>
                            <div style="margin-top: 2.5rem;">
                                <?php
                                the_posts_pagination([
                                    'mid_size'  => 2,
                                    'prev_text' => __('Previous', 'mpw_wordpress'),
                                    'next_text' => __('Next', 'mpw_wordpress'),
                                ]);
                                ?>
                            </div>
                        <?php else : ?>
                            <p><?php esc_html_e('No matching guides were found. Try another keyword.', 'mpw_wordpress'); ?></p>
                        <?php endif; ?>
                    <?php endif; ?>
                </div>
            <?php else : ?>
                <?php if (have_posts()) : ?>
                    <div class="mpw-grid-3">
                        <?php
                        while (have_posts()) {
                            the_post();
                            $post_obj = get_post();
                            if ($post_obj instanceof \WP_Post) {
                                echo mpw_wordpress_render_card($post_obj, $post_obj->post_type === 'post'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                            }
                        }
                        ?>
                    </div>
                    <div style="margin-top: 2.5rem;">
                        <?php
                        the_posts_pagination([
                            'mid_size'  => 2,
                            'prev_text' => __('Previous', 'mpw_wordpress'),
                            'next_text' => __('Next', 'mpw_wordpress'),
                        ]);
                        ?>
                    </div>
                <?php else : ?>
                    <p><?php esc_html_e('No matching guides were found. Try another keyword.', 'mpw_wordpress'); ?></p>
                <?php endif; ?>
            <?php endif; ?>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Shortcode: 404 Suggested Reading.
 */
add_shortcode('mpw_wordpress_404_suggestions', static function (): string {
    $recent = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 3,
    ]);

    ob_start();
    ?>
    <section class="mpw-section">
        <div class="mpw-container">
            <div style="max-width: 640px; margin-bottom: 3rem;">
                <span class="mpw-section-eyebrow"><?php esc_html_e('Error 404', 'mpw_wordpress'); ?></span>
                <h1 class="mpw-article-title"><?php esc_html_e('Page not found', 'mpw_wordpress'); ?></h1>
                <p class="mpw-section-lead">
                    <?php esc_html_e('The page you requested could not be found. Search our engineering library or jump into one of the guides below.', 'mpw_wordpress'); ?>
                </p>
                <form class="mpw-search-form" role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>" style="margin-top: 1.5rem;">
                    <label class="skip-link" for="mpw-404-search"><?php esc_html_e('Search guides', 'mpw_wordpress'); ?></label>
                    <input
                        id="mpw-404-search"
                        class="mpw-search-input"
                        type="search"
                        name="s"
                        placeholder="<?php esc_attr_e('Search guides...', 'mpw_wordpress'); ?>"
                    />
                    <button class="mpw-btn mpw-btn--primary" type="submit"><?php esc_html_e('Search', 'mpw_wordpress'); ?></button>
                </form>
            </div>

            <?php if (!empty($recent)) : ?>
                <h2 class="mpw-section-title" style="margin-bottom: 1.5rem; font-size: 1.5rem;">
                    <?php esc_html_e('Recommended Reading', 'mpw_wordpress'); ?>
                </h2>
                <div class="mpw-grid-3">
                    <?php
                    foreach ($recent as $item) {
                        echo mpw_wordpress_render_card($item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                    }
                    ?>
                </div>
            <?php endif; ?>
        </div>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * REST endpoint: Live debounced search lookup returning rendered card grid HTML.
 */
add_action('rest_api_init', static function (): void {
    register_rest_route('mpw-wordpress/v1', '/search', [
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'args'                => [
            'q' => [
                'type'              => 'string',
                'required'          => false,
                'default'           => '',
                'sanitize_callback' => 'sanitize_text_field',
            ],
        ],
        'callback'            => static function (\WP_REST_Request $request): \WP_REST_Response {
            $term = trim((string) $request->get_param('q'));
            if ($term === '') {
                return rest_ensure_response([
                    'query' => '',
                    'count' => 0,
                    'html'  => '',
                ]);
            }

            $query = new \WP_Query([
                's'              => $term,
                'post_type'      => ['post', 'page'],
                'post_status'    => 'publish',
                'posts_per_page' => 24,
            ]);

            ob_start();
            if ($query->have_posts()) {
                echo '<div class="mpw-grid-3">';
                while ($query->have_posts()) {
                    $query->the_post();
                    $post_obj = get_post();
                    if ($post_obj instanceof \WP_Post) {
                        echo mpw_wordpress_render_card($post_obj, $post_obj->post_type === 'post'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                    }
                }
                echo '</div>';
                wp_reset_postdata();
            } else {
                echo '<p>' . esc_html__('No matching guides were found. Try another keyword.', 'mpw_wordpress') . '</p>';
            }

            return rest_ensure_response([
                'query' => $term,
                'count' => (int) $query->found_posts,
                'html'  => mpw_wordpress_compact_html((string) ob_get_clean()),
            ]);
        },
    ]);

    register_rest_route('mpw-wordpress/v1', '/contact', [
        'methods'             => 'POST',
        'permission_callback' => '__return_true',
        'callback'            => static function (\WP_REST_Request $request): \WP_REST_Response|\WP_Error {
            $nonce = (string) ($request->get_param('nonce') ?? '');
            if (!wp_verify_nonce($nonce, 'mpw_wordpress_contact')) {
                return new \WP_Error(
                    'invalid_nonce',
                    __('Security check failed. Please refresh the page and try again.', 'mpw_wordpress'),
                    ['status' => 403]
                );
            }

            // Honeypot check: silently succeed for bots without sending mail.
            $honeypot = trim((string) ($request->get_param('website') ?? ''));
            if ($honeypot !== '') {
                return rest_ensure_response([
                    'success' => true,
                    'message' => __('Thank you. Your enquiry has been received.', 'mpw_wordpress'),
                ]);
            }

            // Rate limit: max 5 submissions per 10 minutes per IP.
            $remote_addr = isset($_SERVER['REMOTE_ADDR']) ? sanitize_text_field(wp_unslash((string) $_SERVER['REMOTE_ADDR'])) : 'unknown';
            $rate_key    = 'mpw_contact_rl_' . md5($remote_addr);
            $attempts    = (int) get_transient($rate_key);
            if ($attempts >= 5) {
                return new \WP_Error(
                    'rate_limited',
                    __('Too many requests. Please wait a few minutes before trying again.', 'mpw_wordpress'),
                    ['status' => 429]
                );
            }

            $raw_email = (string) ($request->get_param('email') ?? '');
            $email     = sanitize_email(str_replace(["\r", "\n"], '', trim($raw_email)));
            if ($email === '' || !is_email($email)) {
                return new \WP_Error(
                    'invalid_email',
                    __('Please enter a valid email address.', 'mpw_wordpress'),
                    ['status' => 400]
                );
            }

            $name     = mb_substr(sanitize_text_field(str_replace(["\r", "\n"], '', (string) ($request->get_param('name') ?? ''))), 0, 120);
            $site_raw = trim(sanitize_text_field((string) ($request->get_param('site_url') ?? '')));
            $site_url = '';
            if ($site_raw !== '') {
                $candidate = preg_match('#^https?://#i', $site_raw) ? $site_raw : 'https://' . $site_raw;
                $site_url  = esc_url_raw($candidate);
            }
            $message = mb_substr(sanitize_textarea_field((string) ($request->get_param('message') ?? '')), 0, 5000);

            $recipient = (string) apply_filters('mpw_wordpress_contact_recipient', 'goldlabel.apps@gmail.com');
            $subject   = __('[Modern WordPress] Managed Modernisation Enquiry', 'mpw_wordpress');

            $lines = [
                'New Managed Modernisation enquiry from Modern WordPress:',
                '==================================================',
                '',
                'Email:    ' . $email,
                'Name:     ' . ($name !== '' ? $name : '(not provided)'),
                'Site URL: ' . ($site_url !== '' ? $site_url : '(not provided)'),
                '',
                'Message:',
                $message !== '' ? $message : '(not provided)',
                '',
                'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC',
            ];

            $reply_to = $name !== '' ? sprintf('%s <%s>', $name, $email) : $email;
            $headers  = [
                'Content-Type: text/plain; charset=UTF-8',
                'Reply-To: ' . $reply_to,
            ];

            $sent = wp_mail($recipient, $subject, implode("\n", $lines), $headers);
            if (!$sent) {
                return new \WP_Error(
                    'mail_failed',
                    __('Unable to send your message right now. Please email goldlabel.apps@gmail.com directly.', 'mpw_wordpress'),
                    ['status' => 500]
                );
            }

            set_transient($rate_key, $attempts + 1, 10 * MINUTE_IN_SECONDS);

            return rest_ensure_response([
                'success' => true,
                'message' => __('Thank you. Your enquiry has been sent and we will reply shortly.', 'mpw_wordpress'),
            ]);
        },
    ]);
});

/**
 * Inline debounced live search script on search pages.
 */
add_action('wp_footer', static function (): void {
    if (!is_search()) {
        return;
    }
    ?>
    <script>
    (function () {
        var input = document.getElementById('mpw-archive-search');
        var resultsEl = document.getElementById('mpw-live-search-results');
        if (!input || !resultsEl) {
            return;
        }

        var endpoint = resultsEl.getAttribute('data-endpoint') || '/wp-json/mpw-wordpress/v1/search';
        var form = input.closest('form');
        var heading = document.querySelector('.mpw-article-title');
        var timer = null;
        var controller = null;
        var lastQuery = input.value.trim();

        if (lastQuery === '') {
            input.focus();
        }

        function updateHeadingAndUrl(q) {
            if (heading) {
                heading.textContent = q ? 'Search: ' + q : 'Search';
            }
            if (window.history && window.history.replaceState) {
                var url = new URL(window.location.href);
                url.searchParams.set('s', q);
                window.history.replaceState(null, '', url.toString());
            }
        }

        function executeSearch(rawQuery) {
            var q = rawQuery.trim();
            if (controller) {
                controller.abort();
                controller = null;
            }

            updateHeadingAndUrl(q);

            if (q === '') {
                lastQuery = '';
                resultsEl.removeAttribute('aria-busy');
                resultsEl.innerHTML = '';
                return;
            }

            lastQuery = q;
            controller = new AbortController();
            resultsEl.setAttribute('aria-busy', 'true');

            fetch(endpoint + '?q=' + encodeURIComponent(q), {
                signal: controller.signal,
                headers: { 'Accept': 'application/json' }
            })
                .then(function (res) {
                    if (!res.ok) {
                        throw new Error('Search request failed');
                    }
                    return res.json();
                })
                .then(function (data) {
                    if (input.value.trim() !== q) {
                        return;
                    }
                    resultsEl.removeAttribute('aria-busy');
                    resultsEl.innerHTML = typeof data.html === 'string' ? data.html : '';
                })
                .catch(function (err) {
                    if (err && err.name === 'AbortError') {
                        return;
                    }
                    resultsEl.removeAttribute('aria-busy');
                });
        }

        input.addEventListener('input', function () {
            var q = input.value.trim();
            if (q === lastQuery && q !== '') {
                return;
            }
            if (timer) {
                window.clearTimeout(timer);
            }
            if (q === '') {
                executeSearch('');
                return;
            }
            timer = window.setTimeout(function () {
                executeSearch(input.value);
            }, 250);
        });

        if (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                if (timer) {
                    window.clearTimeout(timer);
                }
                executeSearch(input.value);
            });
        }
    })();
    </script>
    <?php
}, 30);

/**
 * Shortcode: Modern three-tier pricing grid for /pricing/.
 */
add_shortcode('mpw_wordpress_pricing', static function (): string {
    $tiers = [
        [
            'id'           => 'managed-migration',
            'badge'        => __('Limited-Time Launch Offer', 'mpw_wordpress'),
            'title'        => __('Managed Modernisation', 'mpw_wordpress'),
            'price'        => __('£2,450', 'mpw_wordpress'),
            'was_price'    => __('£4,950', 'mpw_wordpress'),
            'period'       => __('Estimated fixed-scope fee · Save £2,500', 'mpw_wordpress'),
            'description'  => sprintf(
                /* translators: %s: link to Modernise your WordPress site */
                esc_html__('We do everything outlined in %s end-to-end whilst your live WordPress site keeps running.', 'mpw_wordpress'),
                '<a href="' . esc_url(home_url('/modernise-your-wordpress-site/')) . '">' . esc_html__('Modernise your WordPress site', 'mpw_wordpress') . '</a>'
            ),
            'features'     => [
                __('Full SEO baseline, URL audit & redirect mapping', 'mpw_wordpress'),
                __('Legacy plugin chod removal & clean data migration', 'mpw_wordpress'),
                __('Custom FSE block theme or decoupled front end', 'mpw_wordpress'),
                __('Portable Docker container & CI/CD deployment', 'mpw_wordpress'),
                __('Editorial team keeps the familiar WordPress CMS', 'mpw_wordpress'),
            ],
            'cta_label'    => __('Request Assessment', 'mpw_wordpress'),
            'cta_url'      => '#pricing-contact',
            'external'     => false,
            'featured'     => true,
        ],
        [
            'id'          => 'buy-the-book',
            'badge'       => __('The Manual', 'mpw_wordpress'),
            'title'       => __('Buy The Book', 'mpw_wordpress'),
            'price'       => __('£25', 'mpw_wordpress'),
            'period'      => __('One-time purchase', 'mpw_wordpress'),
            'description' => __('Using the book you can actually use the free code to create something you really want. It costs £25. Consider the value that represents.', 'mpw_wordpress'),
            'features'    => [
                __('~48,000-word, 21-chapter engineering manual', 'mpw_wordpress'),
                __('Step-by-step legacy database & SEO rescue', 'mpw_wordpress'),
                __('Full Site Editing & theme.json v3 architecture', 'mpw_wordpress'),
                __('Zero Trust security, WCAG 2.2 AA & agentic discovery', 'mpw_wordpress'),
            ],
            'cta_label'   => __('Buy The Book', 'mpw_wordpress'),
            'cta_url'     => home_url('/buy-the-book/'),
            'cta_icon'    => 'bag',
            'external'    => false,
            'featured'    => false,
        ],
        [
            'id'          => 'open-source',
            'badge'       => __('Do it yourself', 'mpw_wordpress'),
            'title'       => __('Open Source', 'mpw_wordpress'),
            'price'       => __('£0', 'mpw_wordpress'),
            'period'      => __('Free forever', 'mpw_wordpress'),
            'description' => __('Code is free, portable, and available on GitHub for you to use yourself as you wish.', 'mpw_wordpress'),
            'features'    => [
                __('Full PSR-4 plugin suite & FSE block themes', 'mpw_wordpress'),
                __('Portable Docker Compose & CI/CD blueprints', 'mpw_wordpress'),
                __('Zero vendor lock-in or proprietary runtime', 'mpw_wordpress'),
                __('Production-tested reference implementations', 'mpw_wordpress'),
            ],
            'cta_label'   => __('Download', 'mpw_wordpress'),
            'cta_url'     => 'https://github.com/modern-techstack/mwp',
            'cta_icon'    => 'github',
            'external'    => true,
            'featured'    => false,
        ],
    ];

    $check_svg  = '<svg class="mpw-pricing-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    $bag_svg    = '<svg class="mpw-pricing-cta-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>';
    $github_svg = '<svg class="mpw-pricing-cta-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>';

    ob_start();
    ?>
    <section class="mpw-pricing-section" aria-label="<?php esc_attr_e('Pricing tiers', 'mpw_wordpress'); ?>">
        <p class="mpw-pricing-intro">
            <?php esc_html_e('Take the open-source code and build it yourself, pick up the £25 engineering manual to master the architecture, or let our engineers deliver your modernisation end-to-end.', 'mpw_wordpress'); ?>
        </p>

        <div class="mpw-pricing-grid">
            <?php foreach ($tiers as $tier) : ?>
                <?php
                $card_classes = 'mpw-pricing-card' . (!empty($tier['featured']) ? ' mpw-pricing-card--featured' : '');
                $btn_classes  = 'mpw-btn mpw-pricing-cta ' . (!empty($tier['featured']) ? 'mpw-btn--primary' : 'mpw-btn--outline-dark');
                ?>
                <div class="<?php echo esc_attr($card_classes); ?>">
                    <div class="mpw-pricing-card-top">
                        <div class="mpw-pricing-badge-row">
                            <span class="mpw-badge<?php echo !empty($tier['featured']) ? ' mpw-badge--accent' : ''; ?>">
                                <?php echo esc_html($tier['badge']); ?>
                            </span>
                        </div>

                        <h2 class="mpw-pricing-title"><?php echo esc_html($tier['title']); ?></h2>

                        <div class="mpw-pricing-price-block">
                            <?php if (!empty($tier['was_price'])) : ?>
                                <div class="mpw-pricing-price-row">
                                    <s class="mpw-pricing-was" aria-label="<?php echo esc_attr(sprintf(__('Original price %s', 'mpw_wordpress'), $tier['was_price'])); ?>">
                                        <?php echo esc_html($tier['was_price']); ?>
                                    </s>
                                    <span class="mpw-pricing-price"><?php echo esc_html($tier['price']); ?></span>
                                </div>
                            <?php else : ?>
                                <div class="mpw-pricing-price-row">
                                    <span class="mpw-pricing-price"><?php echo esc_html($tier['price']); ?></span>
                                </div>
                            <?php endif; ?>
                            <p class="mpw-pricing-period"><?php echo esc_html($tier['period']); ?></p>
                        </div>

                        <p class="mpw-pricing-desc"><?php echo wp_kses($tier['description'], ['a' => ['href' => []]]); ?></p>

                        <ul class="mpw-pricing-features">
                            <?php foreach ($tier['features'] as $feature) : ?>
                                <li>
                                    <?php echo $check_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                    <span><?php echo esc_html($feature); ?></span>
                                </li>
                            <?php endforeach; ?>
                        </ul>
                    </div>

                    <?php if (!empty($tier['cta_label']) && !empty($tier['cta_url'])) : ?>
                        <div class="mpw-pricing-card-bottom">
                            <a
                                class="<?php echo esc_attr($btn_classes); ?>"
                                href="<?php echo esc_url($tier['cta_url']); ?>"
                                <?php echo !empty($tier['external']) ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                            >
                                <?php
                                if (!empty($tier['cta_icon'])) {
                                    if ('github' === $tier['cta_icon']) {
                                        echo $github_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                                    } elseif ('bag' === $tier['cta_icon']) {
                                        echo $bag_svg; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                                    }
                                }
                                ?>
                                <span><?php echo esc_html($tier['cta_label']); ?></span>
                            </a>
                        </div>
                    <?php endif; ?>
                </div>
            <?php endforeach; ?>
        </div>

        <div id="pricing-contact" class="mpw-pricing-contact">
            <?php echo do_shortcode('[mpw_wordpress_contact_form]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
        </div>

        <p class="mpw-pricing-footnote">
            <?php
            printf(
                /* translators: %s: link to Modernise your WordPress site */
                esc_html__('Managed Modernisation is an initial estimate based on the four-stage %s pathway. Final scope and fixed pricing are confirmed after a free site assessment.', 'mpw_wordpress'),
                '<a href="' . esc_url(home_url('/modernise-your-wordpress-site/')) . '">' . esc_html__('Modernise your WordPress site', 'mpw_wordpress') . '</a>'
            );
            ?>
        </p>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
});

/**
 * Render the Managed Modernisation contact form (full or compact sidebar variant).
 */
function mpw_wordpress_render_contact_form(bool $compact = false): string
{
    $GLOBALS['mpw_wordpress_has_contact_form'] = true;

    $uid           = wp_unique_id('mpw-contact-');
    $section_class = 'mpw-contact-section' . ($compact ? ' mpw-contact-section--compact' : '');

    ob_start();
    ?>
    <section class="<?php echo esc_attr($section_class); ?>"<?php echo $compact ? ' aria-label="' . esc_attr__('Quick enquiry', 'mpw_wordpress') . '"' : ' aria-labelledby="' . esc_attr($uid . '-heading') . '"'; ?>>
        <?php if ($compact) : ?>
            <button
                type="button"
                class="mpw-btn mpw-btn--outline-dark mpw-contact-toggle"
                aria-expanded="false"
                aria-controls="<?php echo esc_attr($uid . '-panel'); ?>"
            >
                <?php esc_html_e('Contact Us', 'mpw_wordpress'); ?>
            </button>
            <div id="<?php echo esc_attr($uid . '-panel'); ?>" class="mpw-contact-panel" hidden>
        <?php else : ?>
            <h2 id="<?php echo esc_attr($uid . '-heading'); ?>" class="mpw-contact-heading">
                <?php esc_html_e('Request a Modernisation Assessment', 'mpw_wordpress'); ?>
            </h2>
            <p class="mpw-contact-intro">
                <?php esc_html_e('Leave your email address and optional details about your site. We will reply directly.', 'mpw_wordpress'); ?>
            </p>
        <?php endif; ?>

        <form
            class="mpw-contact-form"
            method="post"
            action="<?php echo esc_url(rest_url('mpw-wordpress/v1/contact')); ?>"
            data-endpoint="<?php echo esc_url(rest_url('mpw-wordpress/v1/contact')); ?>"
            data-nonce="<?php echo esc_attr(wp_create_nonce('mpw_wordpress_contact')); ?>"
            novalidate
        >
            <div class="mpw-contact-hp" aria-hidden="true">
                <label for="<?php echo esc_attr($uid . '-website'); ?>"><?php esc_html_e('Website', 'mpw_wordpress'); ?></label>
                <input type="text" id="<?php echo esc_attr($uid . '-website'); ?>" name="website" tabindex="-1" autocomplete="off" value="" />
            </div>

            <div class="mpw-contact-status" role="status" aria-live="polite" hidden></div>

            <div class="mpw-contact-field mpw-contact-field--email">
                <label for="<?php echo esc_attr($uid . '-email'); ?>" class="mpw-contact-label">
                    <?php esc_html_e('Email', 'mpw_wordpress'); ?>
                    <span class="mpw-contact-required"><?php esc_html_e('(required)', 'mpw_wordpress'); ?></span>
                </label>
                <input
                    type="email"
                    id="<?php echo esc_attr($uid . '-email'); ?>"
                    name="email"
                    class="mpw-contact-input"
                    autocomplete="email"
                    required
                    aria-required="true"
                    placeholder="you@example.com"
                />
            </div>

            <?php if (!$compact) : ?>
                <div class="mpw-contact-row">
                    <div class="mpw-contact-field">
                        <label for="<?php echo esc_attr($uid . '-name'); ?>" class="mpw-contact-label">
                            <?php esc_html_e('Name', 'mpw_wordpress'); ?>
                        </label>
                        <input
                            type="text"
                            id="<?php echo esc_attr($uid . '-name'); ?>"
                            name="name"
                            class="mpw-contact-input"
                            autocomplete="name"
                        />
                    </div>

                    <div class="mpw-contact-field">
                        <label for="<?php echo esc_attr($uid . '-site'); ?>" class="mpw-contact-label">
                            <?php esc_html_e('WordPress URL', 'mpw_wordpress'); ?>
                        </label>
                        <input
                            type="url"
                            id="<?php echo esc_attr($uid . '-site'); ?>"
                            name="site_url"
                            class="mpw-contact-input"
                            placeholder="https://example.com"
                        />
                    </div>
                </div>
            <?php endif; ?>

            <div class="mpw-contact-field mpw-contact-field--message">
                <label for="<?php echo esc_attr($uid . '-message'); ?>" class="mpw-contact-label">
                    <?php esc_html_e($compact ? 'Message' : "What's stopping you?", 'mpw_wordpress'); ?>
                </label>
                <textarea
                    id="<?php echo esc_attr($uid . '-message'); ?>"
                    name="message"
                    class="mpw-contact-input mpw-contact-textarea"
                    rows="<?php echo $compact ? '3' : '5'; ?>"
                ></textarea>
            </div>

            <div class="mpw-contact-actions">
                <button type="submit" class="mpw-btn <?php echo $compact ? 'mpw-btn--outline-dark' : 'mpw-btn--primary'; ?> mpw-contact-submit">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    <span class="mpw-contact-submit-label"><?php esc_html_e('Send', 'mpw_wordpress'); ?></span>
                </button>
            </div>
        </form>
        <?php if ($compact) : ?>
            </div>
        <?php endif; ?>
    </section>
    <?php
    return mpw_wordpress_compact_html((string) ob_get_clean());
}

/**
 * Shortcode: Accessible Managed Migration contact form.
 */
add_shortcode('mpw_wordpress_contact_form', static function (): string {
    return mpw_wordpress_render_contact_form(false);
});

/**
 * Inline progressive-enhancement script for the Managed Migration contact form.
 */
add_action('wp_footer', static function (): void {
    if (empty($GLOBALS['mpw_wordpress_has_contact_form'])) {
        return;
    }
    ?>
    <script>
    (() => {
        document.querySelectorAll('.mpw-contact-toggle').forEach((toggle) => {
            const panelId = toggle.getAttribute('aria-controls');
            const panel = panelId ? document.getElementById(panelId) : null;
            if (!panel) return;
            toggle.addEventListener('click', () => {
                const isOpen = toggle.getAttribute('aria-expanded') === 'true';
                const nextOpen = !isOpen;
                toggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
                panel.hidden = !nextOpen;
                if (nextOpen) {
                    const email = panel.querySelector('[name="email"]');
                    if (email) {
                        email.focus();
                    }
                }
            });
        });

        document.querySelectorAll('a[href="#pricing-contact"]').forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                const target = document.getElementById('pricing-contact');
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const email = target.querySelector('[name="email"]');
                if (email) {
                    email.focus({ preventScroll: true });
                }
            });
        });

        const forms = document.querySelectorAll('.mpw-contact-form');
        forms.forEach((form) => {
            const emailInput = form.querySelector('[name="email"]');
            const submitBtn = form.querySelector('.mpw-contact-submit');
            const statusBox = form.querySelector('.mpw-contact-status');
            if (!emailInput || !submitBtn || !statusBox) return;

            const showStatus = (text, type, scrollTarget = null) => {
                statusBox.textContent = text;
                statusBox.className = 'mpw-contact-status mpw-contact-status--' + type;
                statusBox.hidden = false;
                if (type === 'error') {
                    const target = scrollTarget || statusBox;
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            };

            form.querySelectorAll('input, textarea').forEach((field) => {
                field.addEventListener('input', () => {
                    field.removeAttribute('aria-invalid');
                });
            });

            form.addEventListener('submit', async (event) => {
                event.preventDefault();
                form.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
                    el.removeAttribute('aria-invalid');
                });

                const emailVal = emailInput.value.trim();
                const siteUrlInput = form.querySelector('[name="site_url"]');
                const siteUrlVal = siteUrlInput ? siteUrlInput.value.trim() : '';

                let firstInvalid = null;
                let errorMessage = '';

                if (!emailVal || !emailInput.checkValidity()) {
                    firstInvalid = emailInput;
                    errorMessage = 'Please enter a valid email address.';
                } else if (siteUrlInput && siteUrlVal && !siteUrlInput.checkValidity()) {
                    firstInvalid = siteUrlInput;
                    errorMessage = 'Please enter a valid WordPress URL (for example, https://example.com).';
                } else {
                    const fallbackInvalid = form.querySelector(':invalid');
                    if (fallbackInvalid) {
                        firstInvalid = fallbackInvalid;
                        errorMessage = fallbackInvalid.validationMessage || 'Please check the highlighted field.';
                    }
                }

                if (firstInvalid) {
                    firstInvalid.setAttribute('aria-invalid', 'true');
                    showStatus(errorMessage, 'error', firstInvalid);
                    firstInvalid.focus({ preventScroll: true });
                    return;
                }

                const submitLabel = submitBtn.querySelector('.mpw-contact-submit-label') || submitBtn;
                const defaultLabel = submitLabel.textContent;
                submitBtn.disabled = true;
                submitLabel.textContent = 'Sending...';
                statusBox.hidden = true;

                try {
                    const payload = {
                        nonce: form.dataset.nonce || '',
                        email: emailVal,
                        name: (form.querySelector('[name="name"]')?.value || '').trim(),
                        site_url: (form.querySelector('[name="site_url"]')?.value || '').trim(),
                        message: (form.querySelector('[name="message"]')?.value || '').trim(),
                        website: (form.querySelector('[name="website"]')?.value || '').trim(),
                    };

                    const res = await fetch(form.dataset.endpoint || form.action, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    });
                    const data = await res.json();

                    if (!res.ok || !data.success) {
                        showStatus(data.message || 'Unable to send your enquiry. Please try again.', 'error');
                    } else {
                        showStatus(data.message || 'Thank you. Your enquiry has been sent.', 'success');
                        form.reset();
                    }
                } catch (err) {
                    showStatus('Network error. Please email goldlabel.apps@gmail.com directly.', 'error');
                } finally {
                    submitBtn.disabled = false;
                    submitLabel.textContent = defaultLabel;
                }
            });
        });
    })();
    </script>
    <?php
});

/**
 * Append Modern WordPress key platform pages to /llms.txt and /llms-full.txt.
 */
add_filter('mwp_agentic_browsing_llms_content', static function (string $markdown): string {
    $pages = [
        'modernise-your-wordpress-site' => ['Modernise your WordPress site', 'Four-stage engineering playbook for upgrading legacy WordPress sites without losing SEO.'],
        'managed-modernisation-service' => ['Our managed service', 'End-to-end fixed-scope WordPress modernisation with zero downtime.'],
        'pricing'                       => ['Pricing', 'Plans and fixed-scope modernisation options.'],
        'buy-the-book'                  => ['Buy The Book', 'Agentic Engineering for WordPress.'],
        'government-standard-audit'     => ['Standards Audit', 'WCAG 2.2 AA, Zero Trust security, and public-sector compliance audit.'],
        'lighthouse-report'             => ['Lighthouse Report', 'Live production Core Web Vitals, accessibility, best practices, and SEO benchmarks.'],
        'plain-english-glossary'        => ['Plain-English Glossary', 'Jargon-free explanations of modern WordPress and web engineering terms.'],
    ];

    $lines = ['', '## Key Platform Pages', ''];
    foreach ($pages as $slug => $meta) {
        $pg  = get_page_by_path($slug);
        $url = $pg instanceof \WP_Post ? (string) get_permalink($pg->ID) : home_url('/' . $slug . '/');
        $lines[] = '- [' . $meta[0] . '](' . $url . '): ' . $meta[1];
    }

    return rtrim($markdown) . "\n" . implode("\n", $lines) . "\n";
});

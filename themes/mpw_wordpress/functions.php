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

define('MPW_WORDPRESS_VERSION', '1.1.0');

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
 * Enqueue theme stylesheet.
 */
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style(
        'mpw_wordpress-fonts',
        'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..600;1,400&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'mpw_wordpress-style',
        get_stylesheet_uri(),
        ['mpw_wordpress-fonts'],
        MPW_WORDPRESS_VERSION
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
        "<meta property=\"og:type\" content=\"%s\" />\n<meta property=\"og:title\" content=\"%s\" />\n<meta property=\"og:description\" content=\"%s\" />\n<meta property=\"og:url\" content=\"%s\" />\n<meta property=\"og:image\" content=\"%s\" />\n",
        esc_attr(is_singular() ? 'article' : 'website'),
        esc_attr($title),
        esc_attr($desc !== '' ? $desc : 'Modern WordPress: engineering-first WordPress architecture and guides.'),
        esc_url($url),
        esc_url($img)
    );
});

/**
 * Return the theme logo URL.
 */
function mpw_wordpress_logo_url(): string
{
    return get_theme_file_uri('assets/modern-wordpress.svg');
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

    $read_mins = mpw_wordpress_reading_time($post_id);
    $date_html = $show_date
        ? '<time datetime="' . esc_attr((string) get_the_date('c', $post_id)) . '">' . esc_html((string) get_the_date('j M Y', $post_id)) . '</time>'
        : esc_html__('Reference Page', 'mpw_wordpress');

    ob_start();
    ?>
    <article class="mpw-card">
        <div>
            <div class="mpw-card-meta">
                <?php echo $badge; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                <span><?php echo esc_html(sprintf('%d min read', $read_mins)); ?></span>
            </div>
            <h3 class="mpw-card-title" style="margin-top: 0.75rem;">
                <a href="<?php echo esc_url($permalink); ?>"><?php echo esc_html($title); ?></a>
            </h3>
            <p class="mpw-card-excerpt" style="margin-top: 0.5rem;">
                <?php echo esc_html($excerpt); ?>
            </p>
        </div>
        <div class="mpw-card-footer">
            <span><?php echo $date_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
            <a class="mpw-card-arrow" href="<?php echo esc_url($permalink); ?>" aria-label="<?php echo esc_attr(sprintf('Read %s', $title)); ?>">
                <span aria-hidden="true">&#8594;</span>
            </a>
        </div>
    </article>
    <?php
    return (string) ob_get_clean();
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
function mpw_wordpress_query_related_posts(int $current_id, int $limit = 3): array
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
 * Shortcode: Site Header.
 */
add_shortcode('mpw_wordpress_header', static function (): string {
    $site_name = get_bloginfo('name');
    $home_url  = home_url('/');
    $cats      = mpw_wordpress_get_active_categories(4);
    $glossary  = get_page_by_path('plain-english-glossary');
    $pathway   = get_page_by_path('the-pathway');
    $work      = get_page_by_path('work-with-us');

    ob_start();
    ?>
    <header class="mpw-site-header" role="banner">
        <div class="mpw-header-inner">
            <a class="mpw-brand-link" href="<?php echo esc_url($home_url); ?>">
                <img
                    class="mpw-brand-logo"
                    src="<?php echo esc_url(mpw_wordpress_logo_url()); ?>"
                    alt="<?php echo esc_attr($site_name); ?>"
                    width="34"
                    height="34"
                />
                <span><?php echo esc_html($site_name !== '' ? $site_name : 'Modern WordPress'); ?></span>
            </a>

            <nav class="mpw-primary-nav" aria-label="<?php esc_attr_e('Primary Navigation', 'mpw_wordpress'); ?>">
                <ul class="mpw-nav-list">
                    <li>
                        <a class="mpw-nav-link" href="<?php echo esc_url($home_url); ?>"<?php echo is_front_page() ? ' aria-current="page"' : ''; ?>>
                            <?php esc_html_e('Home', 'mpw_wordpress'); ?>
                        </a>
                    </li>
                    <?php if ($pathway instanceof \WP_Post) : ?>
                        <li>
                            <a class="mpw-nav-link" href="<?php echo esc_url((string) get_permalink($pathway->ID)); ?>"<?php echo is_page($pathway->ID) ? ' aria-current="page"' : ''; ?>>
                                <?php echo esc_html($pathway->post_title); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                    <?php foreach (array_slice($cats, 0, 2) as $cat) : ?>
                        <li>
                            <a class="mpw-nav-link" href="<?php echo esc_url((string) get_category_link($cat->term_id)); ?>"<?php echo is_category($cat->term_id) ? ' aria-current="page"' : ''; ?>>
                                <?php echo esc_html($cat->name); ?>
                            </a>
                        </li>
                    <?php endforeach; ?>
                    <?php if ($glossary instanceof \WP_Post) : ?>
                        <li>
                            <a class="mpw-nav-link" href="<?php echo esc_url((string) get_permalink($glossary->ID)); ?>"<?php echo is_page($glossary->ID) ? ' aria-current="page"' : ''; ?>>
                                <?php esc_html_e('Glossary', 'mpw_wordpress'); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                </ul>
                <?php if ($work instanceof \WP_Post) : ?>
                    <a class="mpw-nav-cta" href="<?php echo esc_url((string) get_permalink($work->ID)); ?>">
                        <?php echo esc_html($work->post_title); ?>
                    </a>
                <?php endif; ?>
            </nav>
        </div>
    </header>
    <?php
    return (string) ob_get_clean();
});

/**
 * Shortcode: Site Footer.
 */
add_shortcode('mpw_wordpress_footer', static function (): string {
    $site_name = get_bloginfo('name');
    $cats      = mpw_wordpress_get_active_categories(6);
    $pages     = get_pages([
        'sort_column' => 'menu_order,post_title',
        'number'      => 6,
    ]);

    ob_start();
    ?>
    <footer class="mpw-site-footer" role="contentinfo">
        <div class="mpw-container">
            <div class="mpw-footer-grid">
                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Topic Hubs', 'mpw_wordpress'); ?></h2>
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
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Core Guides', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <?php foreach ($pages as $pg) : ?>
                            <li>
                                <a href="<?php echo esc_url((string) get_permalink($pg->ID)); ?>">
                                    <?php echo esc_html($pg->post_title); ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Standards', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <li><a href="https://github.com/goldlabelapps/government-standard" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Government Standard', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/wp-json/wp/v2/posts')); ?>"><?php esc_html_e('REST API Feed', 'mpw_wordpress'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/?s=')); ?>"><?php esc_html_e('Search All Guides', 'mpw_wordpress'); ?></a></li>
                    </ul>
                </div>

                <div>
                    <h2 class="mpw-footer-heading"><?php esc_html_e('Platform', 'mpw_wordpress'); ?></h2>
                    <ul class="mpw-footer-links">
                        <li><a href="https://modern-wordpress.pro/"><?php esc_html_e('Modern WordPress', 'mpw_wordpress'); ?></a></li>
                        <li><a href="https://modern-publishing.pro/"><?php esc_html_e('Modern Publishing', 'mpw_wordpress'); ?></a></li>
                        <li><a href="https://modern-flash.pro/"><?php esc_html_e('Modern Flash', 'mpw_wordpress'); ?></a></li>
                    </ul>
                </div>
            </div>

            <div class="mpw-footer-bottom">
                <a class="mpw-brand-link" href="<?php echo esc_url(home_url('/')); ?>">
                    <img
                        class="mpw-brand-logo"
                        src="<?php echo esc_url(mpw_wordpress_logo_url()); ?>"
                        alt="<?php echo esc_attr($site_name); ?>"
                        width="30"
                        height="30"
                    />
                    <span><?php echo esc_html($site_name !== '' ? $site_name : 'Modern WordPress'); ?></span>
                </a>
                <span class="mpw-footer-tagline"><?php esc_html_e('Code is Portable.', 'mpw_wordpress'); ?></span>
                <span>&copy; <?php echo esc_html(gmdate('Y')); ?> <?php esc_html_e('WCAG 2.2 Level AA & Government Standard.', 'mpw_wordpress'); ?></span>
            </div>
        </div>
    </footer>
    <?php
    return (string) ob_get_clean();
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
    $pathway     = get_page_by_path('the-pathway');
    $toolkit     = get_page_by_path('the-open-source-toolkit');
    $work        = get_page_by_path('work-with-us');

    ob_start();
    $lead_post = $recent[0] ?? null;
    ?>
    <?php if ($lead_post instanceof \WP_Post) : ?>
        <div class="mpw-announcement">
            <?php esc_html_e('Latest guide:', 'mpw_wordpress'); ?>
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
                        <?php esc_html_e('Keep your WordPress CMS and years of SEO whilst moving to a fast, portable, standards-grade architecture.', 'mpw_wordpress'); ?>
                    </p>
                    <div class="mpw-hero-actions">
                        <?php if ($pathway instanceof \WP_Post) : ?>
                            <a class="mpw-btn mpw-btn--primary" href="<?php echo esc_url((string) get_permalink($pathway->ID)); ?>">
                                <?php esc_html_e('Explore The Pathway', 'mpw_wordpress'); ?>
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

                <aside class="mpw-hero-showcase" aria-label="<?php esc_attr_e('Featured Architecture Guides', 'mpw_wordpress'); ?>">
                    <div class="mpw-hero-showcase-head">
                        <div class="mpw-hero-showcase-brand">
                            <img
                                class="mpw-hero-showcase-mark"
                                src="<?php echo esc_url(mpw_wordpress_logo_url()); ?>"
                                alt=""
                                width="44"
                                height="44"
                            />
                            <div>
                                <p class="mpw-hero-showcase-title"><?php esc_html_e('Engineering Index', 'mpw_wordpress'); ?></p>
                                <span class="mpw-hero-showcase-meta"><?php echo esc_html(sprintf('%d guides · %d hubs', $pub_posts, count($cats))); ?></span>
                            </div>
                        </div>
                    </div>
                    <ul class="mpw-hero-showcase-list">
                        <?php foreach (array_slice($recent, 0, 4) as $item) : ?>
                            <li>
                                <a href="<?php echo esc_url((string) get_permalink($item->ID)); ?>">
                                    <span><?php echo esc_html($item->post_title); ?></span>
                                    <span class="mpw-hero-showcase-tag"><?php echo esc_html(sprintf('%d min', mpw_wordpress_reading_time((int) $item->ID))); ?></span>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </aside>
            </div>
        </div>
    </section>

    <section class="mpw-section mpw-section--dark" aria-labelledby="mpw-pillars-heading">
        <div class="mpw-container">
            <h2 id="mpw-pillars-heading" class="skip-link"><?php esc_html_e('Platform Pillars and Topic Hubs', 'mpw_wordpress'); ?></h2>
            <div class="mpw-pillars">
                <div>
                    <h3 class="mpw-pillar-title"><?php esc_html_e('Architect', 'mpw_wordpress'); ?></h3>
                    <p class="mpw-pillar-copy">
                        <?php esc_html_e('Clean Full Site Editing block themes, theme.json design tokens, and PSR-4 plugins with zero template bloat.', 'mpw_wordpress'); ?>
                    </p>
                </div>
                <div>
                    <h3 class="mpw-pillar-title"><?php esc_html_e('Modernise', 'mpw_wordpress'); ?></h3>
                    <p class="mpw-pillar-copy">
                        <?php esc_html_e('Rescue legacy databases, escape hosting lock-in, and protect years of organic SEO without rebuilding from scratch.', 'mpw_wordpress'); ?>
                    </p>
                </div>
                <div>
                    <h3 class="mpw-pillar-title"><?php esc_html_e('Own', 'mpw_wordpress'); ?></h3>
                    <p class="mpw-pillar-copy">
                        <?php esc_html_e('Containerised portability, WCAG 2.2 Level AA accessibility, and full Government Standard auditability.', 'mpw_wordpress'); ?>
                    </p>
                </div>
            </div>

            <div class="mpw-hubs-strip" aria-label="<?php esc_attr_e('Connected Knowledge Hubs', 'mpw_wordpress'); ?>">
                <?php foreach ($cats as $cat) : ?>
                    <a class="mpw-hub-link-card" href="<?php echo esc_url((string) get_category_link($cat->term_id)); ?>">
                        <div>
                            <span class="mpw-hub-count"><?php echo esc_html(sprintf('%d guides', (int) $cat->count)); ?></span>
                            <div class="mpw-hub-name" style="margin-top: 0.35rem;"><?php echo esc_html($cat->name); ?></div>
                        </div>
                        <p class="mpw-hub-desc">
                            <?php
                            $desc = trim((string) $cat->description);
                            echo esc_html($desc !== '' ? $desc : sprintf('Engineering guides and notes in %s.', $cat->name));
                            ?>
                        </p>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <section id="latest-guides" class="mpw-section mpw-section--light" aria-labelledby="mpw-guides-heading">
        <div class="mpw-container">
            <div class="mpw-section-header">
                <div>
                    <span class="mpw-section-eyebrow"><?php esc_html_e('Latest Publications', 'mpw_wordpress'); ?></span>
                    <h2 id="mpw-guides-heading" class="mpw-section-title"><?php esc_html_e('One platform, practical engineering guides', 'mpw_wordpress'); ?></h2>
                </div>
                <a class="mpw-btn mpw-btn--outline-dark" href="<?php echo esc_url(home_url('/?s=')); ?>">
                    <?php esc_html_e('View All Guides', 'mpw_wordpress'); ?>
                </a>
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
                <?php esc_html_e('Every template, query, and style rule adheres to Government Standard and WCAG 2.2 Level AA.', 'mpw_wordpress'); ?>
            </p>
        </div>
    </section>
    <?php
    return (string) ob_get_clean();
});

/**
 * Shortcode: Single Post / Page Header with Breadcrumbs.
 */
add_shortcode('mpw_wordpress_post_header', static function (): string {
    $post_id = get_queried_object_id();
    if ($post_id <= 0) {
        return '';
    }

    $cats      = get_the_category($post_id);
    $read_mins = mpw_wordpress_reading_time($post_id);

    ob_start();
    ?>
    <header class="mpw-article-header">
        <div class="mpw-container--narrow">
            <nav class="mpw-breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'mpw_wordpress'); ?>">
                <a href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'mpw_wordpress'); ?></a>
                <?php if (!empty($cats) && $cats[0] instanceof \WP_Term) : ?>
                    <span aria-hidden="true"> / </span>
                    <a href="<?php echo esc_url((string) get_category_link($cats[0]->term_id)); ?>"><?php echo esc_html($cats[0]->name); ?></a>
                <?php endif; ?>
                <span aria-hidden="true"> / </span>
                <span aria-current="page"><?php echo esc_html(get_the_title($post_id)); ?></span>
            </nav>

            <div class="mpw-card-meta">
                <?php if (!empty($cats) && $cats[0] instanceof \WP_Term) : ?>
                    <a class="mpw-badge" href="<?php echo esc_url((string) get_category_link($cats[0]->term_id)); ?>">
                        <?php echo esc_html($cats[0]->name); ?>
                    </a>
                <?php endif; ?>
                <span><?php echo esc_html(sprintf('%d min read', $read_mins)); ?></span>
                <time datetime="<?php echo esc_attr((string) get_the_date('c', $post_id)); ?>">
                    <?php echo esc_html((string) get_the_date('j F Y', $post_id)); ?>
                </time>
            </div>

            <h1 class="mpw-article-title"><?php echo esc_html(get_the_title($post_id)); ?></h1>
        </div>
    </header>
    <?php
    return (string) ob_get_clean();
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
    return (string) ob_get_clean();
});

/**
 * Shortcode: Related Content Discovery Engine.
 */
add_shortcode('mpw_wordpress_related_content', static function (): string {
    $current_id = get_queried_object_id();
    $related    = $current_id > 0 ? mpw_wordpress_query_related_posts($current_id, 3) : [];
    $concepts   = get_posts([
        'post_type'      => 'post',
        'post_status'    => 'publish',
        'posts_per_page' => 3,
        'category_name'  => 'concepts',
        'post__not_in'   => $current_id > 0 ? [$current_id] : [],
        'orderby'        => 'date',
        'order'          => 'DESC',
    ]);

    if (empty($related) && empty($concepts)) {
        return '';
    }

    ob_start();
    ?>
    <aside class="mpw-section mpw-section--light" aria-labelledby="mpw-related-heading">
        <div class="mpw-container">
            <?php if (!empty($related)) : ?>
                <div class="mpw-section-header">
                    <div>
                        <span class="mpw-section-eyebrow"><?php esc_html_e('Continue Reading', 'mpw_wordpress'); ?></span>
                        <h2 id="mpw-related-heading" class="mpw-section-title"><?php esc_html_e('Related Content', 'mpw_wordpress'); ?></h2>
                    </div>
                </div>
                <div class="mpw-grid-3">
                    <?php
                    foreach ($related as $item) {
                        echo mpw_wordpress_render_card($item, true); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                    }
                    ?>
                </div>
            <?php endif; ?>

            <?php if (!empty($concepts)) : ?>
                <div style="margin-top: 3rem;">
                    <h3 style="margin: 0 0 1.25rem; font-size: 1.25rem; letter-spacing: -0.015em;">
                        <?php esc_html_e('Related Plain English Concepts', 'mpw_wordpress'); ?>
                    </h3>
                    <div class="mpw-grid-3">
                        <?php
                        foreach ($concepts as $concept) {
                            echo mpw_wordpress_render_card($concept, false); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                        }
                        ?>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </aside>
    <?php
    return (string) ob_get_clean();
});

/**
 * Shortcode: Archive & Search Topic Filter Bar.
 */
add_shortcode('mpw_wordpress_archive_bar', static function (): string {
    $cats       = mpw_wordpress_get_active_categories(8);
    $active_id  = is_category() ? get_queried_object_id() : 0;
    $title_text = __('All Guides', 'mpw_wordpress');

    if (is_category()) {
        $title_text = single_cat_title('', false);
    } elseif (is_search()) {
        $title_text = sprintf(__('Search: %s', 'mpw_wordpress'), get_search_query());
    } elseif (is_tag()) {
        $title_text = single_tag_title('', false);
    }

    ob_start();
    ?>
    <header class="mpw-article-header">
        <div class="mpw-container">
            <nav class="mpw-breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'mpw_wordpress'); ?>">
                <a href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'mpw_wordpress'); ?></a>
                <span aria-hidden="true"> / </span>
                <span aria-current="page"><?php echo esc_html((string) $title_text); ?></span>
            </nav>
            <h1 class="mpw-article-title" style="margin-bottom: 1.25rem;"><?php echo esc_html((string) $title_text); ?></h1>

            <div class="mpw-filter-bar" role="navigation" aria-label="<?php esc_attr_e('Filter by Topic', 'mpw_wordpress'); ?>">
                <a class="mpw-filter-pill<?php echo $active_id === 0 ? ' mpw-filter-pill--active' : ''; ?>" href="<?php echo esc_url(home_url('/?s=')); ?>">
                    <?php esc_html_e('All Topics', 'mpw_wordpress'); ?>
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

            <form class="mpw-search-form" role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>">
                <label class="skip-link" for="mpw-archive-search"><?php esc_html_e('Search guides', 'mpw_wordpress'); ?></label>
                <input
                    id="mpw-archive-search"
                    class="mpw-search-input"
                    type="search"
                    name="s"
                    value="<?php echo esc_attr(get_search_query()); ?>"
                    placeholder="<?php esc_attr_e('Search guides, architecture, concepts...', 'mpw_wordpress'); ?>"
                />
                <button class="mpw-btn mpw-btn--primary" type="submit"><?php esc_html_e('Search', 'mpw_wordpress'); ?></button>
            </form>
        </div>
    </header>
    <?php
    return (string) ob_get_clean();
});

/**
 * Shortcode: Archive & Search Grid.
 */
add_shortcode('mpw_wordpress_archive_grid', static function (): string {
    ob_start();
    ?>
    <section class="mpw-section">
        <div class="mpw-container">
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
                <p><?php esc_html_e('No matching guides were found. Try another keyword or browse the topic hubs below.', 'mpw_wordpress'); ?></p>
            <?php endif; ?>
        </div>
    </section>
    <?php
    return (string) ob_get_clean();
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
    return (string) ob_get_clean();
});

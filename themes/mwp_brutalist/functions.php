<?php
/**
 * Brutalist Theme Setup: Modern Full Site Editing Foundation
 *
 * @package Brutalist
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', static function (): void {
    add_theme_support('wp-block-styles');
    add_theme_support('editor-styles');
    add_editor_style('style.css');
    add_theme_support('responsive-embeds');
    add_theme_support('post-thumbnails');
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

add_action('wp_enqueue_scripts', static function (): void {
    // Space Grotesk and Space Mono font loading: pruned weights to prevent font chod
    wp_enqueue_style(
        'brutalist-google-fonts',
        'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap',
        [],
        null
    );

    $stylesheet_path = get_theme_file_path('style.css');
    $version = file_exists($stylesheet_path)
        ? (string) filemtime($stylesheet_path)
        : wp_get_theme()->get('Version');

    wp_enqueue_style(
        'brutalist-style',
        get_stylesheet_uri(),
        ['brutalist-google-fonts'],
        $version
    );

    $bubble_path = get_theme_file_path('assets/css/blocks/speech-bubble.css');
    if (file_exists($bubble_path)) {
        wp_enqueue_style(
            'brutalist-speech-bubble',
            get_theme_file_uri('assets/css/blocks/speech-bubble.css'),
            ['brutalist-style'],
            (string) filemtime($bubble_path)
        );
    }

    // Conditionally enqueue Modern Flash standalone runtime on the front page for the Ident hero
    if (is_front_page()) {
        $flash_bundle_path = get_theme_file_path('assets/js/flash-bundle.min.js');
        if (file_exists($flash_bundle_path)) {
            wp_enqueue_script(
                'mwp-flash-bundle',
                get_theme_file_uri('assets/js/flash-bundle.min.js'),
                [],
                (string) filemtime($flash_bundle_path),
                [
                    'in_footer' => true,
                    'strategy'  => 'defer',
                ]
            );
        }
    }
});

add_filter('wp_resource_hints', static function (array $urls, string $relation_type): array {
    if ($relation_type === 'preconnect') {
        $urls[] = [
            'href' => 'https://fonts.googleapis.com',
            'crossorigin' => 'anonymous',
        ];
        $urls[] = [
            'href' => 'https://fonts.gstatic.com',
            'crossorigin' => 'anonymous',
        ];
    }
    return $urls;
}, 10, 2);

/**
 * Enable categories and tags for standard pages.
 */
add_action('init', static function (): void {
    register_taxonomy_for_object_type('category', 'page');
    register_taxonomy_for_object_type('post_tag', 'page');
});

/**
 * Register modular block styles without monolithic stylesheet loading.
 */
add_action('init', static function (): void {
    $blocks = ['navigation', 'button', 'post-title', 'group', 'query', 'page-list'];
    $theme_version = wp_get_theme()->get('Version');

    foreach ($blocks as $block) {
        $style_path = get_theme_file_path("assets/css/blocks/{$block}.css");
        if (file_exists($style_path)) {
            wp_enqueue_block_style(
                "core/{$block}",
                [
                    'handle' => "brutalist-{$block}",
                    'src'    => get_theme_file_uri("assets/css/blocks/{$block}.css"),
                    'path'   => $style_path,
                    'ver'    => $theme_version,
                ]
            );
        }
    }
});

/**
 * Invariant Dark Mode Initialisation: Enforces data-theme="dark" and dark color-scheme synchronously at byte 0 in head.
 * Light mode is not offered in Brutalist.
 */
add_action('wp_head', static function (): void {
    ?>
    <script>
    (function () {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.documentElement.style.colorScheme = 'dark';
    })();
    </script>
    <?php
}, 1);

/**
 * Render dynamic header navigation containing direct subpages of the active homepage.
 *
 * @param string               $block_content Rendered block markup.
 * @param array<string, mixed> $block         Parsed block array.
 * @return string Filtered navigation markup or empty string.
 */
function brutalist_render_homepage_subpages_nav(string $block_content, array $block): string {
    $front_page_id = (int) get_option('page_on_front');
    if ($front_page_id <= 0) {
        $home_page = get_page_by_path('home');
        if ($home_page instanceof WP_Post) {
            $front_page_id = (int) $home_page->ID;
        }
    }

    if ($front_page_id <= 0) {
        return '';
    }

    $child_pages = get_posts([
        'post_type'        => 'page',
        'post_parent'      => $front_page_id,
        'post_status'      => 'publish',
        'orderby'          => ['menu_order' => 'ASC', 'post_title' => 'ASC'],
        'posts_per_page'   => 100,
        'suppress_filters' => false,
    ]);

    if (empty($child_pages) || !is_array($child_pages)) {
        return '';
    }

    $current_id = is_singular() ? (int) get_queried_object_id() : 0;
    $items_html = '';

    foreach ($child_pages as $page) {
        if (!($page instanceof WP_Post)) {
            continue;
        }
        $is_current = ($current_id === (int) $page->ID);
        if (!$is_current && is_page() && $current_id > 0) {
            $ancestors = get_post_ancestors($current_id);
            if (is_array($ancestors) && in_array((int) $page->ID, $ancestors, true)) {
                $is_current = true;
            }
        }

        $aria_attr = $is_current ? ' aria-current="page"' : '';
        $permalink = get_permalink($page->ID);
        $title     = apply_filters('the_title', $page->post_title, $page->ID);

        $items_html .= sprintf(
            '<li class="wp-block-navigation-item wp-block-navigation-link%s"><a class="wp-block-navigation-item__content" href="%s"%s><span class="wp-block-navigation-item__label">%s</span></a></li>',
            $is_current ? ' current-menu-item' : '',
            esc_url((string) $permalink),
            $aria_attr,
            esc_html((string) $title)
        );
    }

    if ('' === $items_html) {
        return '';
    }

    return sprintf(
        '<nav class="wp-block-navigation is-layout-flex wp-block-navigation-is-layout-flex" aria-label="%s"><ul class="wp-block-navigation__container is-layout-flex wp-block-navigation-is-layout-flex">%s</ul></nav>',
        esc_attr__('Primary Navigation', 'mwp_brutalist'),
        $items_html
    );
}
add_filter('render_block_core/navigation', 'brutalist_render_homepage_subpages_nav', 10, 2);

/**
 * Include both posts and pages in taxonomy archive queries (categories, tags, custom taxonomies).
 *
 * Ensures all taxonomy-assigned content items across the laboratory appear in archive views.
 */
add_action('pre_get_posts', static function (WP_Query $query): void {
    if (!is_admin() && $query->is_main_query()) {
        if ($query->is_category() || $query->is_tag() || $query->is_tax() || $query->is_archive()) {
            $query->set('post_type', ['post', 'page']);
        }
    }
});

/**
 * Remove "Category: " and "Tag: " prefixes from archive titles across the theme.
 */
add_filter('get_the_archive_title_prefix', static function (string $prefix): string {
    if (is_category() || is_tag()) {
        return '';
    }
    return $prefix;
});

add_filter('get_the_archive_title', static function (string $title): string {
    if (is_category()) {
        return single_cat_title('', false);
    }
    if (is_tag()) {
        return single_tag_title('', false);
    }
    return $title;
});

/**
 * Support numberOfCategories attribute for core/categories block.
 *
 * Limits rendered category list items to the requested count while preserving valid HTML markup.
 */
add_filter('pre_render_block', static function ($pre_render, array $parsed_block) {
    if (($parsed_block['blockName'] ?? '') === 'core/categories' && !empty($parsed_block['attrs']['numberOfCategories'])) {
        $limit = (int) $parsed_block['attrs']['numberOfCategories'];
        $filter = static function (array $args) use ($limit, &$filter): array {
            $args['number'] = $limit;
            remove_filter('wp_list_categories_args', $filter);
            return $args;
        };
        add_filter('wp_list_categories_args', $filter);
    }
    return $pre_render;
}, 10, 2);

add_filter('render_block_core/categories', static function (string $block_content, array $block): string {
    if (!empty($block['attrs']['numberOfCategories'])) {
        $limit = (int) $block['attrs']['numberOfCategories'];
        if ($limit > 0 && preg_match_all('/<li\b[^>]*>.*?<\/li>/is', $block_content, $matches)) {
            $items = $matches[0];
            if (count($items) > $limit) {
                $kept = implode('', array_slice($items, 0, $limit));
                $block_content = (string) preg_replace('/(<ul\b[^>]*>).*?(<\/ul>)/is', '$1' . $kept . '$2', $block_content);
            }
        }
    }
    return $block_content;
}, 10, 2);

/**
 * Register dynamic child pages block.
 */
add_action('init', static function (): void {
    register_block_type('mwp-brutalist/child-pages', [
        'render_callback' => 'mwp_brutalist_render_child_pages',
    ]);
});

/**
 * Render dynamic child page cards for the current queried page.
 *
 * @param array<string, mixed> $attributes Block attributes.
 * @return string Rendered HTML markup or empty string if no children exist.
 */
function mwp_brutalist_render_child_pages(array $attributes = []): string {
    $parent_id = 0;
    if (is_front_page()) {
        $parent_id = (int) get_option('page_on_front');
        if ($parent_id <= 0) {
            $home_page = get_page_by_path('home');
            if ($home_page instanceof WP_Post) {
                $parent_id = (int) $home_page->ID;
            }
        }
    } elseif (is_page()) {
        $parent_id = (int) get_queried_object_id();
    }

    if ($parent_id <= 0) {
        $parent_id = (int) get_the_ID();
    }

    if ($parent_id <= 0) {
        return '';
    }

    $children = get_posts([
        'post_type'        => 'page',
        'post_parent'      => $parent_id,
        'post_status'      => 'publish',
        'orderby'          => ['menu_order' => 'ASC', 'post_title' => 'ASC'],
        'posts_per_page'   => 100,
        'suppress_filters' => false,
    ]);

    if (empty($children) || !is_array($children)) {
        return '';
    }

    $default_images = [
        'superhero.jpg',
        'ice-cream.jpg',
        'bench.jpg',
        'hair-and-teeth.jpg',
        'surprised.jpg',
    ];

    $cards_html = '';
    $index = 0;

    foreach ($children as $child) {
        if (!($child instanceof WP_Post)) {
            continue;
        }

        $permalink = (string) get_permalink($child->ID);
        $title     = esc_html((string) apply_filters('the_title', $child->post_title, $child->ID));

        // Featured Image with fallback to superhero collection
        $thumb_url = '';
        if (has_post_thumbnail($child->ID)) {
            $img_url = get_the_post_thumbnail_url($child->ID, 'large');
            if (!empty($img_url)) {
                $thumb_url = (string) $img_url;
            }
        }

        if (empty($thumb_url)) {
            $fallback_file = $default_images[$index % count($default_images)];
            $thumb_url = (string) get_theme_file_uri('assets/images/superhero/' . $fallback_file);
        }

        // Two lines max of content/excerpt
        $raw_text = !empty($child->post_excerpt) ? $child->post_excerpt : $child->post_content;
        $clean_text = wp_strip_all_tags(strip_shortcodes((string) $raw_text));
        $excerpt = esc_html((string) wp_trim_words($clean_text, 25, '…'));

        $cards_html .= sprintf(
            '<article class="brutalist-story-card">
              <a href="%s" class="brutalist-card-link" aria-label="%s">
                <div class="brutalist-card-thumb">
                  <img src="%s" alt="%s" width="1792" height="1024" loading="lazy" />
                  <h3 class="card-pill">%s</h3>
                </div>
                <div class="brutalist-card-content">
                  <p class="brutalist-card-excerpt">%s</p>
                </div>
              </a>
            </article>',
            esc_url($permalink),
            esc_attr(sprintf('Read %s', $child->post_title)),
            esc_url($thumb_url),
            esc_attr($child->post_title),
            $title,
            $excerpt
        );

        $index++;
    }

    if (empty($cards_html)) {
        return '';
    }

    return sprintf(
        '<section class="wp-block-group alignwide brutalist-stories-section is-layout-flow" aria-label="Child pages" style="margin-top:1.5rem;">
          <div class="brutalist-stories-grid">
            %s
          </div>
        </section>',
        $cards_html
    );
}

/**
 * Retrieve the canonical WordPress page/post title for the current view.
 *
 * @return string The clean title of the current WordPress page/post.
 */
function mwp_brutalist_get_page_title(): string {
    if (is_front_page()) {
        $front_id = (int) get_option('page_on_front');
        if ($front_id > 0) {
            $title = get_the_title($front_id);
            if (!empty($title)) {
                return $title;
            }
        }
        return 'Not Here To Fuck Spiders';
    }

    if (is_singular()) {
        $title = get_the_title();
        if (!empty($title)) {
            return $title;
        }
    }

    if (is_category() || is_tag() || is_tax()) {
        $title = single_term_title('', false);
        if (!empty($title)) {
            return $title;
        }
    }

    if (is_archive()) {
        $title = get_the_archive_title();
        if (!empty($title)) {
            return $title;
        }
    }

    if (is_search()) {
        return sprintf(__('Search: %s', 'mwp_brutalist'), get_search_query());
    }

    if (is_404()) {
        return __('Page Not Found', 'mwp_brutalist');
    }

    $title = get_the_title();
    return !empty($title) ? $title : 'Not Here To Fuck Spiders';
}

/**
 * Synchronise header CleverText initial markup with current WordPress page title.
 */
add_filter('render_block_core/template-part', static function (string $block_content, array $block): string {
    if (isset($block['attrs']['slug']) && $block['attrs']['slug'] === 'header') {
        $title = mwp_brutalist_get_page_title();
        if (!empty($title)) {
            $clean_title = esc_html(wp_strip_all_tags(html_entity_decode((string) $title, ENT_QUOTES, 'UTF-8')));
            $block_content = (string) preg_replace(
                '/(<h1[^>]*class="([^"]*nhtfs-clever-title[^"]*)"[^>]*>)(.*?)(<\/h1>)/is',
                '<h1 class="$2" data-page-title="' . esc_attr($clean_title) . '">' . $clean_title . '</h1>',
                $block_content
            );
        }
    }
    return $block_content;
}, 10, 2);






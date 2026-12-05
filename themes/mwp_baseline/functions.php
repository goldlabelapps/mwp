<?php
declare(strict_types=1);

/**
 * Modern WordPress Theme Setup - Antigravity Modern Foundation
 *
 * @package ModernWordPress\Theme
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', static function (): void {
    add_theme_support('wp-block-styles');
    add_theme_support('editor-styles');
    add_editor_style('style.css');
    add_theme_support('responsive-embeds');
    add_theme_support('custom-logo', [
        'height'      => 70,
        'width'       => 70,
        'flex-height' => true,
        'flex-width'  => true,
    ]);
});

/**
 * High-Assurance Head Optimisation:
 * Strips legacy WordPress core chod (emojis, RSD, WLW manifest, shortlinks, generator tags)
 * to minimise HTML document size, eliminate blocking scripts, and boost FCP.
 */
add_action('init', static function (): void {
    if (is_admin()) {
        return;
    }
    remove_action('wp_head', 'print_emoji_detection_script', 7);
    remove_action('admin_print_scripts', 'print_emoji_detection_script');
    remove_action('wp_print_styles', 'print_emoji_styles');
    remove_action('admin_print_styles', 'print_emoji_styles');
    remove_filter('the_content_feed', 'wp_staticize_emoji');
    remove_filter('comment_text_rss', 'wp_staticize_emoji');
    remove_filter('wp_mail', 'wp_staticize_emoji_for_email');
    add_filter('tiny_mce_plugins', static fn(array $plugins): array => array_diff($plugins, ['wpemoji']));
    add_filter('wp_resource_hints', static function (array $urls, string $relation_type): array {
        if ($relation_type === 'dns-prefetch') {
            $urls = array_filter(
                $urls,
                static fn($url): bool => !str_contains(is_array($url) ? ($url['href'] ?? '') : (string) $url, 's.w.org')
            );
        }
        return $urls;
    }, 10, 2);

    remove_action('wp_head', 'rsd_link');
    remove_action('wp_head', 'wlwmanifest_link');
    remove_action('wp_head', 'wp_generator');
    remove_action('wp_head', 'wp_shortlink_wp_head');
});

/**
 * Removes the site name suffix from document titles so page titles render
 * without trailing "- Modern WordPress" or "- Modern Publishing" branding.
 */
add_filter('document_title_parts', static function (array $parts): array {
    unset($parts['site']);
    return $parts;
});

/**
 * Enforces modern WebP image generation for uploaded media sub-sizes.
 */
add_filter('image_editor_output_format', static function (array $formats): array {
    $formats['image/jpeg'] = 'image/webp';
    $formats['image/png']  = 'image/webp';
    return $formats;
});

/**
 * Resolves the default fallback site icon / logo URL:
 * 1. mwp-core plugin favicon.svg
 * 2. baseline theme assets/favicon.svg
 */
function baseline_get_default_icon_url(): string {
    if (defined('WP_PLUGIN_DIR')) {
        foreach (array('mwp-core', 'modern-wordpress-core') as $slug) {
            $plugin_file = WP_PLUGIN_DIR . '/' . $slug . '/assets/favicon.svg';
            if (file_exists($plugin_file)) {
                return plugins_url('assets/favicon.svg', $slug . '/' . $slug . '.php');
            }
        }
    }
    return get_theme_file_uri('assets/favicon.svg');
}

/**
 * Resolves inline vector SVG markup for the site logo.
 * Enables zero-latency rendering, backgroundless header display, and dynamic light/dark mode colour switching.
 */
function baseline_get_site_logo_svg(): string {
    $svg_path = get_theme_file_path('assets/favicon.svg');
    if (!file_exists($svg_path) && defined('WP_PLUGIN_DIR')) {
        $svg_path = WP_PLUGIN_DIR . '/mwp-core/assets/favicon.svg';
    }

    $site_title = esc_attr(get_bloginfo('name', 'display'));

    if (file_exists($svg_path)) {
        $raw_svg = file_get_contents($svg_path);
        if ($raw_svg !== false) {
            $clean_svg = preg_replace('/<\?xml.*?\?>/i', '', $raw_svg);
            $clean_svg = preg_replace('/<!--.*?-->/s', '', (string) $clean_svg);
            $clean_svg = str_replace('id="Path"', 'id="Path" class="site-logo-bg"', (string) $clean_svg);
            $clean_svg = str_replace('id="three_hooks"', 'id="three_hooks" class="site-logo-hooks"', (string) $clean_svg);
            $clean_svg = preg_replace(
                '/<svg\b([^>]*)>/i',
                '<svg$1 class="custom-logo site-logo-svg" role="img" aria-label="' . $site_title . '" width="35" height="35" style="width:35px;height:35px;vertical-align:middle;display:block;">',
                (string) $clean_svg,
                1
            );
            return trim((string) $clean_svg);
        }
    }

    return sprintf(
        '<svg class="custom-logo site-logo-svg" width="35" height="35" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="%1$s"><title>%1$s</title><path class="site-logo-bg" d="M182.4,0 L329.6,0 C393.445986,0 425.368979,0 449.754917,12.4252562 C471.205396,23.354821 488.645179,40.7946044 499.574744,62.245083 C512,86.6310215 512,118.554014 512,182.4 L512,329.6 C512,393.445986 512,425.368979 499.574744,449.754917 C488.645179,471.205396 488.645179,488.645179 449.754917,499.574744 C425.368979,512 393.445986,512 329.6,512 L182.4,512 C118.554014,512 86.6310215,512 62.245083,499.574744 C40.7946044,488.645179 23.354821,471.205396 12.4252562,449.754917 C0,425.368979 0,393.445986 0,329.6 L0,182.4 C0,118.554014 0,86.6310215 12.4252562,62.245083 C23.354821,40.7946044 40.7946044,23.354821 62.245083,12.4252562 C86.6310215,0 118.554014,0 182.4,0 Z" /><path class="site-logo-hooks" d="M153.751868,418.199838 C126.221052,418.199838 102.68021,408.490903 83.1293403,389.073033 C63.5784711,369.655163 53.869536,346.11432 54.0011872,318.450505 C54.0011872,294.111668 61.5834844,272.89831 76.745383,254.810431 C91.9072816,236.722552 110.926154,225.351128 133.802001,220.696159 L133.802001,261.992383 C122.09808,265.982356 112.522144,273.164308 105.074194,283.538239 C97.6262433,293.912169 93.9022682,305.549592 93.9022682,318.450505 C93.9022682,335.075394 99.7542291,349.239799 111.458151,360.943721 C123.162073,372.647643 137.259978,378.433104 153.751868,378.300105 C170.243758,378.167106 184.408163,372.315145 196.245084,360.744222 C208.082004,349.1733 213.867466,335.075394 213.601468,318.450505 L213.601468,298.500639 L330.906683,298.500639 C333.566665,295.574658 336.825143,293.180674 340.682118,291.318687 C344.539092,289.456699 348.728564,288.525706 353.250533,288.525706 C361.629477,288.525706 368.67843,291.451686 374.397392,297.303647 C380.116354,303.155608 383.042334,310.204561 383.175333,318.450505 C383.308332,326.69645 380.382352,333.745403 374.397392,339.597364 C368.412432,345.449325 361.363479,348.375305 353.250533,348.375305 C348.595565,348.375305 344.339593,347.444311 340.482619,345.582324 C336.625645,343.720336 333.433666,341.326352 330.906683,338.400372 L251.506214,338.400372 C246.851245,361.409218 235.479821,380.428091 217.391942,395.45699 C199.304063,410.618889 178.090705,418.199838 153.751868,418.199838 Z M353.250533,418.201186 C334.630658,418.201186 317.739771,413.611369 302.577872,404.43443 C287.415974,395.257492 275.579053,383.221072 267.06711,368.325172 L320.532752,368.325172 C325.187721,371.650149 330.308187,374.177133 335.89415,375.906121 C341.480112,377.635109 347.265573,378.433104 353.250533,378.300105 C369.875422,378.300105 384.039827,372.448144 395.743749,360.744222 C407.447671,349.040301 413.233132,334.942395 413.100133,318.450505 C412.967134,301.958616 407.115173,287.79421 395.544251,275.95729 C383.973328,264.120369 369.875422,258.334907 353.250533,258.600906 C346.600578,258.600906 340.416119,259.531899 334.697158,261.393887 C328.978196,263.255875 323.658231,265.982356 318.737264,269.573332 L258.08967,168.427509 C251.040717,167.097518 245.188756,163.77254 240.533787,158.452576 C235.878819,153.132611 233.551334,146.615655 233.551334,138.901706 C233.551334,130.522762 236.477315,123.47381 242.329275,117.754848 C248.181236,112.035886 255.230189,109.109906 263.476134,108.976907 C271.722079,108.843907 278.771032,111.769888 284.622993,117.754848 C290.474953,123.739808 293.400934,130.788761 293.400934,138.901706 L293.400934,143.091178 C293.400934,144.155171 293.068436,145.618161 292.40344,147.480149 L335.694651,220.297162 C338.354633,219.632166 341.214114,219.233169 344.273094,219.10017 C347.332073,218.967171 350.324553,218.834172 353.250533,218.701173 C380.781349,218.701173 404.322192,228.410108 423.873061,247.827978 C443.290931,267.378847 452.999866,290.91969 452.999866,318.450505 C452.999866,345.981321 443.290931,369.522164 423.873061,389.073033 C404.455191,408.623902 380.914348,418.332837 353.250533,418.201186 Z M153.751868,348.375305 C145.372924,348.375305 138.323971,345.449325 132.605009,339.597364 C126.886048,333.745403 123.960067,326.69645 123.827068,318.450505 C123.827068,311.135554 126.154553,304.818097 130.809521,299.498132 C135.46449,294.178168 141.116952,290.720191 147.766908,289.124202 L194.649094,211.319722 C185.073158,202.275782 177.492209,191.502855 171.906246,179.000938 C166.320284,166.499022 163.593802,153.132611 163.726801,138.901706 C163.726801,111.370891 173.435736,87.830048 192.853606,68.2791788 C212.271476,48.7283095 235.812319,39.0193745 263.476134,39.1510256 C291.139949,39.2853727 314.680791,48.9943078 334.098662,68.2791788 C353.516532,87.830048 363.225467,111.370891 363.225467,138.901706 L323.325734,138.901706 C323.325734,122.276818 317.473773,108.112412 305.769851,96.4084906 C294.065929,84.7045689 279.968024,78.9191076 263.476134,79.0521067 C246.984244,79.1851058 232.886339,85.0370667 221.182417,96.6079893 C209.478495,108.178912 203.626534,122.276818 203.626534,138.901706 C203.626534,153.132611 207.949005,165.701027 216.593948,176.606954 C225.23889,187.512881 236.211316,194.362335 249.511227,197.155317 L182.280177,309.473065 C182.945173,311.202054 183.34417,312.731544 183.477169,314.061535 C183.610168,315.391526 183.676668,316.854516 183.676668,318.450505 C183.676668,326.829449 180.750687,333.878402 174.898726,339.597364 C169.046766,345.316326 161.997813,348.242306 153.751868,348.375305 Z" fill="currentColor" fill-rule="nonzero" /></svg>',
        $site_title
    );
}

/**
 * Determines whether an attachment represents the default MWP brand icon or favicon.
 *
 * Ensures the default raster favicon (attachment 105 / favicon192) does not override
 * the backgroundless vector SVG brand mark in the frosted header.
 *
 * @param int $attachment_id Attachment ID to verify.
 * @return bool True if default brand asset, false otherwise.
 */
function baseline_is_default_brand_attachment(int $attachment_id): bool {
    if ($attachment_id <= 0) {
        return false;
    }
    if ($attachment_id === 105) {
        return true;
    }
    $file = (string) get_attached_file($attachment_id);
    $url  = (string) wp_get_attachment_url($attachment_id);
    return str_contains($file, 'favicon192')
        || str_contains($url, 'favicon192')
        || str_contains($file, 'favicon-512')
        || str_contains($url, 'favicon-512')
        || str_contains($file, 'favicon.png')
        || str_contains($url, 'favicon.png');
}

/**
 * Resolves the configured icon or logo attachment ID across all WordPress settings:
 * 1. custom_logo theme mod
 * 2. site_logo option
 * 3. site_icon option
 *
 * Ensures a single selection unifies the header navigation logo, favicon, and PWA icons,
 * whilst safeguarding the default vector brand icon in the frosted header navigation.
 */
function baseline_get_configured_icon_id(): int {
    $custom_logo_id = (int) get_theme_mod('custom_logo');
    if ($custom_logo_id > 0 && !baseline_is_default_brand_attachment($custom_logo_id) && wp_get_attachment_url($custom_logo_id)) {
        return $custom_logo_id;
    }

    $site_logo_id = (int) get_option('site_logo');
    if ($site_logo_id > 0 && !baseline_is_default_brand_attachment($site_logo_id) && wp_get_attachment_url($site_logo_id)) {
        return $site_logo_id;
    }

    $site_icon_id = (int) get_option('site_icon');
    if ($site_icon_id > 0 && !baseline_is_default_brand_attachment($site_icon_id) && wp_get_attachment_url($site_icon_id)) {
        return $site_icon_id;
    }

    return 0;
}

/**
 * Resolves HTML markup for the site logo in the header navigation.
 * Renders the user-configured icon / logo if selected, falling back to the MWP brand vector icon.
 */
function baseline_get_site_logo_html(): string {
    $home_url     = home_url('/');
    $aria_current = !is_paged() && (is_front_page() || is_home()) ? ' aria-current="page"' : '';
    $site_title   = esc_attr(get_bloginfo('name', 'display'));
    $icon_id      = baseline_get_configured_icon_id();

    // MWP branding settings.
    $mwp_settings      = get_option('modern_wordpress_settings', []);
    $light_logo_id     = !empty($mwp_settings['header_logo_light_id']) ? (int) $mwp_settings['header_logo_light_id'] : 0;
    $invert_on_light   = !isset($mwp_settings['invert_logo_on_light']) || !empty($mwp_settings['invert_logo_on_light']);
    $has_light_variant = $light_logo_id > 0 && (bool) wp_get_attachment_url($light_logo_id);

    $primary_classes = 'custom-logo site-logo-primary';
    if ($has_light_variant) {
        $primary_classes .= ' has-light-variant';
    } elseif ($invert_on_light) {
        $primary_classes .= ' site-logo-invert-on-light';
    }

    $primary_markup = '';

    if ($icon_id > 0) {
        $attachment_url = wp_get_attachment_url($icon_id);
        if ($attachment_url) {
            $file_type = wp_check_filetype($attachment_url);
            $is_svg    = str_ends_with(strtolower((string) ($file_type['ext'] ?? '')), 'svg');

            if ($is_svg) {
                $file_path = get_attached_file($icon_id);
                if ($file_path && file_exists($file_path)) {
                    $raw_svg = file_get_contents($file_path);
                    if ($raw_svg !== false) {
                        $clean_svg = preg_replace('/<\?xml.*?\?>/i', '', $raw_svg);
                        $clean_svg = preg_replace('/<!--.*?-->/s', '', (string) $clean_svg);
                        $clean_svg = preg_replace(
                            '/<svg\b([^>]*)>/i',
                            '<svg$1 class="' . esc_attr($primary_classes) . ' site-logo-svg" role="img" aria-label="' . $site_title . '" width="35" height="35" style="width:35px;height:35px;vertical-align:middle;display:block;">',
                            (string) $clean_svg,
                            1
                        );
                        $primary_markup = trim((string) $clean_svg);
                    }
                }
            }

            if (empty($primary_markup)) {
                $primary_markup = (string) wp_get_attachment_image($icon_id, [70, 70], false, [
                    'class'    => esc_attr($primary_classes) . ' site-logo-img',
                    'alt'      => $site_title,
                    'loading'  => 'eager',
                    'decoding' => 'async',
                    'width'    => '35',
                    'height'   => '35',
                    'style'    => 'width:35px;height:35px;vertical-align:middle;display:block;border-radius:6px;object-fit:cover;',
                ]);
            }
        }
    }

    if (empty($primary_markup)) {
        $logo_svg = baseline_get_site_logo_svg();
        if ($has_light_variant) {
            $logo_svg = str_replace('class="custom-logo site-logo-svg"', 'class="custom-logo site-logo-primary has-light-variant site-logo-svg"', $logo_svg);
        }
        $primary_markup = $logo_svg;
    }

    $light_markup = '';
    if ($has_light_variant) {
        $light_url = wp_get_attachment_url($light_logo_id);
        if ($light_url) {
            $light_type   = wp_check_filetype($light_url);
            $is_light_svg = str_ends_with(strtolower((string) ($light_type['ext'] ?? '')), 'svg');
            if ($is_light_svg) {
                $light_path = get_attached_file($light_logo_id);
                if ($light_path && file_exists($light_path)) {
                    $raw_light = file_get_contents($light_path);
                    if ($raw_light !== false) {
                        $clean_light = preg_replace('/<\?xml.*?\?>/i', '', $raw_light);
                        $clean_light = preg_replace('/<!--.*?-->/s', '', (string) $clean_light);
                        $clean_light = preg_replace(
                            '/<svg\b([^>]*)>/i',
                            '<svg$1 class="custom-logo site-logo-light site-logo-svg" role="img" aria-label="' . $site_title . ' (Light Mode)" width="35" height="35" style="width:35px;height:35px;vertical-align:middle;display:none;">',
                            (string) $clean_light,
                            1
                        );
                        $light_markup = trim((string) $clean_light);
                    }
                }
            }

            if (empty($light_markup)) {
                $light_markup = (string) wp_get_attachment_image($light_logo_id, [70, 70], false, [
                    'class'    => 'custom-logo site-logo-light site-logo-img',
                    'alt'      => $site_title . ' (Light Mode)',
                    'loading'  => 'eager',
                    'decoding' => 'async',
                    'width'    => '35',
                    'height'   => '35',
                    'style'    => 'width:35px;height:35px;vertical-align:middle;display:none;border-radius:6px;object-fit:cover;',
                ]);
            }
        }
    }

    return sprintf(
        '<a href="%1$s" class="custom-logo-link" rel="home"%2$s>%3$s%4$s</a>',
        esc_url($home_url),
        $aria_current,
        $primary_markup,
        $light_markup
    );
}

/**
 * Site logo filters: Ensure configured icon or MWP fallback is rendered.
 */
add_filter('get_custom_logo', static function (string $html): string {
    return baseline_get_site_logo_html();
});

add_filter('render_block_core/site-logo', static function (string $block_content, array $block): string {
    return sprintf(
        '<div class="wp-block-site-logo">%s</div>',
        baseline_get_site_logo_html()
    );
}, 10, 2);

/**
 * Unify icon selection: changing Site Icon automatically synchronises Site Logo and theme mod, and vice versa.
 * Default MWP brand favicon attachments are ignored to preserve backgroundless vector header presentation.
 */
add_action('update_option_site_icon', static function ($old_value, $new_value): void {
    $icon_id = (int) $new_value;
    if ($icon_id > 0 && !baseline_is_default_brand_attachment($icon_id)) {
        if ((int) get_theme_mod('custom_logo') !== $icon_id) {
            set_theme_mod('custom_logo', $icon_id);
        }
        if ((int) get_option('site_logo') !== $icon_id) {
            update_option('site_logo', $icon_id);
        }
    }
}, 10, 2);

add_action('update_option_site_logo', static function ($old_value, $new_value): void {
    $logo_id = (int) $new_value;
    if ($logo_id > 0) {
        if ((int) get_option('site_icon') !== $logo_id) {
            update_option('site_icon', $logo_id);
        }
        if ((int) get_theme_mod('custom_logo') !== $logo_id) {
            set_theme_mod('custom_logo', $logo_id);
        }
    }
}, 10, 2);

add_filter('pre_set_theme_mod_custom_logo', static function ($new_value) {
    $logo_id = (int) $new_value;
    if ($logo_id > 0) {
        if ((int) get_option('site_icon') !== $logo_id) {
            update_option('site_icon', $logo_id);
        }
        if ((int) get_option('site_logo') !== $logo_id) {
            update_option('site_logo', $logo_id);
        }
    }
    return $new_value;
});

/**
 * Render dynamic header navigation containing direct subpages of the active homepage.
 *
 * Enforces the site architecture contract:
 * 1. Only direct child pages of the active homepage are shown as top-level menu items.
 * 2. No nested dropdowns, popups, or modal menus.
 * 3. If there are no child pages, returns an empty string (shows none).
 * 4. Completely decoupled from database wp_navigation post IDs across all sites.
 *
 * @param string               $block_content Rendered block markup.
 * @param array<string, mixed> $block         Parsed block array.
 * @return string Filtered navigation markup or empty string.
 */
function baseline_render_homepage_subpages_nav(string $block_content, array $block): string {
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
        esc_attr__('Primary Navigation', 'mwp_baseline'),
        $items_html
    );
}
add_filter('render_block_core/navigation', 'baseline_render_homepage_subpages_nav', 10, 2);

/**
 * Site icon (favicon) URL filter:
 * 1. Returns existing site icon if valid.
 * 2. Checks configured icon ID (custom_logo / site_logo / site_icon).
 * 3. Falls back to default vector brand icon.
 */
add_filter('get_site_icon_url', static function (string $url, int $size = 512): string {
    if (!empty($url)) {
        return $url;
    }
    $icon_id = baseline_get_configured_icon_id();
    if ($icon_id > 0) {
        $attachment_url = wp_get_attachment_image_url($icon_id, $size > 0 ? [$size, $size] : 'full');
        if (!empty($attachment_url)) {
            return $attachment_url;
        }
    }
    return baseline_get_default_icon_url();
}, 10, 2);

/**
 * Site icon meta tags filter:
 * Outputs comprehensive favicon, touch icons, PWA manifest link, and tiles.
 */
add_filter('site_icon_meta_tags', static function (array $meta_tags): array {
    $icon_id = baseline_get_configured_icon_id();
    if ($icon_id > 0) {
        $url_32  = get_site_icon_url(32);
        $url_180 = get_site_icon_url(180);
        $url_192 = get_site_icon_url(192);
        $url_512 = get_site_icon_url(512);

        $tags = [];
        if (!empty($url_32)) {
            $tags[] = sprintf('<link rel="icon" href="%s" sizes="32x32" />', esc_url($url_32));
        }
        if (!empty($url_192)) {
            $tags[] = sprintf('<link rel="icon" href="%s" sizes="192x192" />', esc_url($url_192));
        }
        if (!empty($url_512)) {
            $tags[] = sprintf('<link rel="icon" href="%s" sizes="512x512" />', esc_url($url_512));
        }
        if (!empty($url_180)) {
            $tags[] = sprintf('<link rel="apple-touch-icon" href="%s" />', esc_url($url_180));
        }
        if (!empty($url_192)) {
            $tags[] = sprintf('<meta name="msapplication-TileImage" content="%s" />', esc_url($url_192));
        }
        $tags[] = sprintf('<link rel="manifest" href="%s" />', esc_url(home_url('/site.webmanifest')));
        return $tags;
    }

    if (!empty($meta_tags)) {
        return $meta_tags;
    }

    $icon_url = baseline_get_default_icon_url();
    return [
        sprintf('<link rel="icon" href="%s" type="image/svg+xml" sizes="any" />', esc_url($icon_url)),
    ];
});

/**
 * Dynamic Web App Manifest Endpoint (/site.webmanifest, /manifest.json, /manifest.webmanifest).
 * Serves PWA icons dynamically synchronised with the selected icon.
 */
add_action('template_redirect', static function (): void {
    $request_uri = $_SERVER['REQUEST_URI'] ?? '';
    if (preg_match('#^/(site\.webmanifest|manifest\.json|manifest\.webmanifest)(\?.*)?$#', $request_uri)) {
        $icon_192  = get_site_icon_url(192);
        $icon_512  = get_site_icon_url(512);
        $site_name = (string) get_bloginfo('name');

        $manifest = [
            'name'             => $site_name,
            'short_name'       => $site_name,
            'description'      => (string) get_bloginfo('description'),
            'start_url'        => home_url('/'),
            'display'          => 'standalone',
            'background_color' => '#0a0a0a',
            'theme_color'      => '#0a0a0a',
            'icons'            => [
                [
                    'src'     => $icon_192,
                    'sizes'   => '192x192',
                    'type'    => 'image/png',
                    'purpose' => 'any maskable',
                ],
                [
                    'src'     => $icon_512,
                    'sizes'   => '512x512',
                    'type'    => 'image/png',
                    'purpose' => 'any maskable',
                ],
            ],
        ];

        header('Content-Type: application/manifest+json; charset=utf-8');
        echo (string) wp_json_encode($manifest, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    }
});

add_action('wp_enqueue_scripts', static function (): void {
    // Inter and Google Sans Code font loading
    wp_enqueue_style(
        'baseline-google-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Google+Sans+Code:wght@400;600&display=swap',
        [],
        null
    );

    $stylesheet_path = get_theme_file_path('style.css');
    $version = file_exists($stylesheet_path)
        ? (string) filemtime($stylesheet_path)
        : wp_get_theme()->get('Version');

    wp_enqueue_style(
        'baseline-style',
        get_stylesheet_uri(),
        [],
        $version
    );

    // Conditionally enqueue account styles only when viewing customer account dashboard
    $account_css_path = get_theme_file_path('assets/css/account.css');
    $is_account_view = is_page('account')
        || is_page_template('page-account.html')
        || (is_singular() && has_shortcode((string) (get_post()->post_content ?? ''), 'mwp_customer_account'));

    if ($is_account_view && file_exists($account_css_path)) {
        wp_enqueue_style(
            'baseline-account',
            get_theme_file_uri('assets/css/account.css'),
            ['baseline-style'],
            (string) filemtime($account_css_path)
        );
    }

    // Enqueue Modern Flash standalone runtime whenever registered for the Ident hero
    if (wp_script_is('modern-flash-runtime', 'registered')) {
        wp_enqueue_script('modern-flash-runtime');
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
 * Service Worker Cache Invalidation (Manual Diagnostic Gate):
 * Executes unregister only when explicitly triggered via ?purge_sw=1 query parameter.
 */
add_action('wp_head', static function (): void {
    if (!isset($_GET['purge_sw'])) {
        return;
    }
    ?>
    <script>
    (function () {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistrations().then(function (registrations) {
                return Promise.all(registrations.map(function (reg) {
                    return reg.unregister();
                }));
            }).then(function () {
                if ('caches' in window) {
                    return caches.keys().then(function (keys) {
                        return Promise.all(keys.map(function (key) {
                            return caches.delete(key);
                        }));
                    });
                }
            }).then(function () {
                window.location.href = window.location.pathname;
            });
        }
    })();
    </script>
    <?php
}, 0);

/**
 * Anti-FOUC Theme Initialisation: Executes synchronously at byte 0 in head.
 */
add_action('wp_head', static function (): void {
    ?>
    <script>
    (function () {
        try {
            var saved = localStorage.getItem('mwp_theme');
            if (saved === 'light' || saved === 'dark') {
                document.documentElement.setAttribute('data-theme', saved);
            }
        } catch (e) {}
    })();
    </script>
    <?php
}, 1);

/**
 * Client-Side Header Theme Toggle & Share Controller.
 */
add_action('wp_footer', static function (): void {
    ?>
    <script>
    (function () {
        'use strict';

        function initSettingsSuite() {
            var themeToggleBtn = document.getElementById('mwp-theme-toggle-btn');
            var shareBtn = document.getElementById('mwp-header-share-btn');

            function animateLogo() {
                var logos = document.querySelectorAll('.site-header-frosted .wp-block-site-logo svg, .site-header-frosted .custom-logo');
                logos.forEach(function (logo) {
                    logo.classList.remove('site-logo-theme-flip');
                    void logo.offsetWidth;
                    logo.classList.add('site-logo-theme-flip');
                });
            }

            function getEffectiveTheme() {
                var saved = null;
                try { saved = localStorage.getItem('mwp_theme'); } catch (e) {}
                if (saved === 'light' || saved === 'dark') {
                    return saved;
                }
                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
                    return 'light';
                }
                return 'dark';
            }

            function syncThemeToggle() {
                if (!themeToggleBtn) return;
                var current = getEffectiveTheme();
                var label = current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
                themeToggleBtn.setAttribute('aria-label', label);
                themeToggleBtn.setAttribute('title', label);
            }

            if (themeToggleBtn) {
                themeToggleBtn.addEventListener('click', function () {
                    var current = getEffectiveTheme();
                    var nextTheme = current === 'dark' ? 'light' : 'dark';
                    document.documentElement.setAttribute('data-theme', nextTheme);
                    try { localStorage.setItem('mwp_theme', nextTheme); } catch (e) {}
                    syncThemeToggle();
                    animateLogo();
                });
            }

            syncThemeToggle();

            if (window.matchMedia) {
                window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function () {
                    var saved = null;
                    try { saved = localStorage.getItem('mwp_theme'); } catch (e) {}
                    if (saved !== 'light' && saved !== 'dark') {
                        syncThemeToggle();
                        animateLogo();
                    }
                });
            }

            if (shareBtn) {
                shareBtn.addEventListener('click', function (e) {
                    e.preventDefault();
                    var shareModalRoot = document.getElementById('mwp-share-modal-root');
                    if (shareModalRoot) {
                        var inlineShareTrigger = document.querySelector('.mwp-share-container .mwp-share-trigger-btn');
                        if (inlineShareTrigger) {
                            inlineShareTrigger.click();
                        } else {
                            shareModalRoot.style.display = 'flex';
                            shareModalRoot.setAttribute('aria-hidden', 'false');
                            document.body.classList.add('mwp-action-dialog-open');
                            var closeBtn = shareModalRoot.querySelector('.mwp-action-dialog-close-btn');
                            if (closeBtn) {
                                closeBtn.focus();
                            }
                        }
                        return;
                    }

                    var url = window.location.href;
                    var title = document.title;
                    if (navigator.share) {
                        navigator.share({ title: title, url: url }).catch(function () {});
                    } else if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(url).catch(function () {});
                    }
                });
            }
        }

        function initBlogPostsScroll() {
            function getBlogPostsTarget() {
                return document.getElementById('blog-posts') ||
                       document.querySelector('.baseline-blog-posts-section') ||
                       document.querySelector('.wp-block-query') ||
                       document.querySelector('.wp-block-post-template');
            }

            function scrollToBlogPosts() {
                var target = getBlogPostsTarget();
                if (!target) {
                    return false;
                }

                var header = document.querySelector('.site-header-frosted') || document.querySelector('header');
                var headerHeight = header ? header.offsetHeight : 0;
                var targetRect = target.getBoundingClientRect();
                var targetTop = targetRect.top + window.pageYOffset - headerHeight - 16;

                var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({
                    top: Math.max(0, targetTop),
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });

                if (window.history && window.history.pushState) {
                    window.history.pushState(null, '', '#blog-posts');
                }

                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });

                return true;
            }

            // Bind site logo click: scroll blog posts into view if present on current page
            var logoLinks = document.querySelectorAll('.site-header-frosted .wp-block-site-logo a, .wp-block-site-logo a, a.custom-logo-link');
            logoLinks.forEach(function (link) {
                link.addEventListener('click', function (e) {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                        return;
                    }
                    if (getBlogPostsTarget()) {
                        e.preventDefault();
                        scrollToBlogPosts();
                    }
                });
            });

            // Bind site tagline click and keyboard interactions
            var taglines = document.querySelectorAll('.wp-block-site-tagline');
            taglines.forEach(function (tagline) {
                var hasPosts = !!getBlogPostsTarget();
                if (hasPosts) {
                    tagline.setAttribute('role', 'button');
                    tagline.setAttribute('tabindex', '0');
                    tagline.setAttribute('title', 'Scroll to blog posts');
                    tagline.setAttribute('aria-label', (tagline.textContent || '').trim() + ' - Scroll to blog posts');
                }

                tagline.addEventListener('click', function (e) {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                        return;
                    }
                    if (getBlogPostsTarget()) {
                        e.preventDefault();
                        scrollToBlogPosts();
                    } else {
                        window.location.href = '/#blog-posts';
                    }
                });

                tagline.addEventListener('keydown', function (e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (getBlogPostsTarget()) {
                            scrollToBlogPosts();
                        } else {
                            window.location.href = '/#blog-posts';
                        }
                    }
                });
            });

            // Handle hash link on initial page load
            if (window.location.hash === '#blog-posts') {
                setTimeout(function () {
                    scrollToBlogPosts();
                }, 150);
            }
        }

        function initBaselineInteractive() {
            initSettingsSuite();
            initBlogPostsScroll();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initBaselineInteractive);
        } else {
            initBaselineInteractive();
        }
    })();
    </script>
    <?php
}, 100);

/**
 * Dynamic Auth Buttons Filter for Header and Templates.
 *
 * Renders "Sign In" for unauthenticated visitors and "Account" for authenticated users.
 */
add_filter('render_block', static function (string $block_content, array $block): string {
    if (isset($block['attrs']['className']) && is_string($block['attrs']['className']) && str_contains($block['attrs']['className'], 'site-auth-buttons')) {
        if (function_exists('is_user_logged_in') && is_user_logged_in()) {
            $account_url = function_exists('home_url') ? home_url('/account/') : '/account/';
            return sprintf(
                '<div class="wp-block-buttons site-auth-buttons"><div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="%1$s" style="padding-top:0.5rem;padding-right:1rem;padding-bottom:0.5rem;padding-left:1rem;font-size:0.875rem">%2$s</a></div></div>',
                esc_url($account_url),
                esc_html__('Account', 'mwp_baseline')
            );
        }

        $login_url = function_exists('wp_login_url') ? wp_login_url() : '/wp-login.php';
        return sprintf(
            '<div class="wp-block-buttons site-auth-buttons"><div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="%1$s" style="padding-top:0.5rem;padding-right:1rem;padding-bottom:0.5rem;padding-left:1rem;font-size:0.875rem">%2$s</a></div></div>',
            esc_url($login_url),
            esc_html__('Sign In', 'mwp_baseline')
        );
    }

    return $block_content;
}, 10, 2);

/**
 * Render shortcode blocks within Full Site Editing block templates and template parts.
 *
 * Core shortcode blocks wrap content in <p> via wpautop() and do not execute
 * callbacks during block template rendering. This filter executes registered shortcodes
 * without paragraph wrapping and suppresses unrecognised shortcode tags.
 */
add_filter('render_block_core/shortcode', static function (string $block_content, array $block): string {
    $raw = trim($block['innerHTML'] ?? $block_content);
    if ($raw === '') {
        return '';
    }
    if (str_contains($raw, '[mwp_lingua_switcher') && !shortcode_exists('mwp_lingua_switcher')) {
        return '';
    }
    return do_shortcode($raw);
}, 10, 2);

/**
 * Expose the active theme version as a lightweight shortcode for FSE template parts.
 */
add_shortcode('mwp_baseline_version', static function (): string {
    $version = trim((string) wp_get_theme()->get('Version'));
    if ($version === '') {
        return '';
    }
    return 'v' . esc_html($version);
});

/**
 * Render the goldlabelapps/mwp GitHub link in the footer when enabled in Experimental settings.
 */
add_shortcode('mwp_baseline_github_link', static function (): string {
    $settings = get_option('modern_wordpress_settings', []);
    if (!is_array($settings) || empty($settings['show_footer_github_link'])) {
        return '';
    }

    return '<div class="wp-block-group" style="display:flex;align-items:center;justify-content:flex-start;gap:0.75rem;margin-top:0.75rem">'
        . '<a href="https://github.com/goldlabelapps/mwp" target="_blank" rel="noopener noreferrer" class="theme-toggle-btn" aria-label="Modern WordPress on GitHub (opens in a new tab)" title="GitHub: goldlabelapps/mwp">'
        . '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
        . '</a>'
        . '</div>';
});

/**
 * Filter template parts to evaluate shortcodes embedded directly within header or footer parts.
 */
add_filter('render_block_core/template-part', static function (string $block_content, array $block): string {
    if (str_contains($block_content, '[mwp_lingua_switcher')) {
        if (shortcode_exists('mwp_lingua_switcher')) {
            $block_content = do_shortcode($block_content);
        } else {
            $block_content = (string) preg_replace('/\[mwp_lingua_switcher[^\]]*\]/i', '', $block_content);
        }
    }
    if (str_contains($block_content, '[mwp_baseline_version') || str_contains($block_content, '[mwp_baseline_github_link')) {
        $block_content = do_shortcode($block_content);
    }
    return $block_content;
}, 10, 2);

/**
 * Include posts, pages, and books (when registered) in taxonomy archive queries.
 *
 * Ensures all taxonomy-assigned content items across the laboratory appear in archive views.
 */
add_action('pre_get_posts', static function (WP_Query $query): void {
    if (!is_admin() && $query->is_main_query()) {
        if ($query->is_category() || $query->is_tag() || $query->is_tax() || ($query->is_archive() && !$query->is_post_type_archive() && !$query->is_author())) {
            $post_types = ['post', 'page'];
            if (post_type_exists('book')) {
                $post_types[] = 'book';
            }
            $query->set('post_type', $post_types);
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
 * Resolves a default fallback image URL for featured image cards.
 *
 * Supports interchangeable image pack folders under assets/images/defaults/<pack>/,
 * deterministically associating a fallback image with the post ID to ensure
 * consistency between query loop cards, singular templates, and social meta.
 * Defaults to the static/png/mwp asset folder.
 *
 * Swapping packs is achieved via the 'baseline_default_image_pack' filter.
 *
 * @param int|null $post_id Post ID or null.
 * @return string Fallback image URL.
 */
function baseline_get_default_featured_image_url(?int $post_id = null): string {
    // 1. Resolve active image pack (defaults to 'mwp', can be filtered to 'webps', 'rebirth', etc.)
    $pack = (string) apply_filters('baseline_default_image_pack', 'mwp');
    $pack = sanitize_key($pack);

    if ($pack === 'mwp') {
        $mwp_dir = defined('ABSPATH') && is_dir(ABSPATH . 'png/mwp')
            ? ABSPATH . 'png/mwp'
            : dirname(get_template_directory(), 3) . '/static/png/mwp';

        if (!is_dir($mwp_dir)) {
            $mwp_dir = dirname(get_theme_root(), 3) . '/static/png/mwp';
        }

        if (is_dir($mwp_dir)) {
            $files = glob($mwp_dir . '/*.{png,PNG,webp,WEBP,jpg,JPG,jpeg,JPEG}', GLOB_BRACE);
            if (!empty($files)) {
                $files = array_values(array_filter($files, static function (string $f): bool {
                    $base = basename($f);
                    return !str_starts_with($base, 'favicon') && !str_starts_with($base, 'apple-touch-icon');
                }));
                if (!empty($files)) {
                    natsort($files);
                    $files = array_values($files);

                    $index    = ($post_id !== null && $post_id > 0)
                        ? ($post_id % count($files))
                        : 0;
                    $filename = basename($files[$index]);

                    return home_url('/png/mwp/' . rawurlencode($filename));
                }
            }
        }

        // Canonical filenames fallback if directory is unreadable
        $defaults = [
            'Coding Standards and PSR-4.png',
            'Docker Topology.png',
            'Full Site Editing.png',
            'Lighthouse Agentic Browsing Score.png',
            'Modern WordPress Development Hub.png',
            'MWP Lingua Localisation Engine.png',
            'PHP 8_ Modern, Faster, Smarter.png',
            'WCAG 2.2 AA Accessibility.png',
            'Zero Trust Security.png',
        ];
        $index = ($post_id !== null && $post_id > 0)
            ? ($post_id % count($defaults))
            : 0;
        return home_url('/png/mwp/' . rawurlencode($defaults[$index]));
    }

    if ($pack !== '') {
        $pack_rel_path = 'assets/images/defaults/' . $pack;
        $pack_dir      = get_theme_file_path($pack_rel_path);

        if (is_dir($pack_dir)) {
            $files = glob($pack_dir . '/*.webp');
            if (empty($files)) {
                $files = glob($pack_dir . '/*.{png,jpg,jpeg}', GLOB_BRACE);
            }
            if (!empty($files)) {
                // Natural sort to ensure stable 01, 02, 03 ordering.
                natsort($files);
                $files = array_values($files);

                $index    = ($post_id !== null && $post_id > 0)
                    ? ($post_id % count($files))
                    : 0;
                $filename = basename($files[$index]);

                return get_theme_file_uri($pack_rel_path . '/' . $filename);
            }
        }
    }

    // 2. Fallback to mwp png folder if pack not found.
    return home_url('/png/mwp/' . rawurlencode('Modern WordPress Development Hub.png'));
}

// Integrate with mwp-core fallback filter to unify Open Graph, thumbnails, and content fallbacks.
add_filter('mwp_featured_image_fallback_url', static function (string $current_url, ?int $post_id = null): string {
    return baseline_get_default_featured_image_url($post_id);
}, 10, 2);

/**
 * Post featured image optimiser and fallback handler for Baseline theme:
 * 1. Prioritises LCP by assigning fetchpriority="high" and eager loading to the first featured image on archive/home.
 * 2. Ensures subsequent images employ loading="lazy" and decoding="async".
 * 3. Injects high-assurance deterministic WebP fallback if the post lacks an assigned featured image.
 */
add_filter('render_block_core/post-featured-image', static function (string $block_content, array $block, ?WP_Block $instance = null): string {
    static $featured_image_count = 0;
    $featured_image_count++;

    $is_first_card = $featured_image_count === 1 && (is_front_page() || is_home() || is_archive());

    if (!empty(trim($block_content))) {
        if ($is_first_card) {
            $block_content = str_replace('loading="lazy"', 'loading="eager"', $block_content);
            if (!str_contains($block_content, 'fetchpriority=')) {
                $block_content = str_replace('<img ', '<img fetchpriority="high" ', $block_content);
            }
        } else {
            if (!str_contains($block_content, 'decoding=')) {
                $block_content = str_replace('<img ', '<img decoding="async" ', $block_content);
            }
        }
        return $block_content;
    }

    $post_id = 0;
    if ($instance !== null && isset($instance->context['postId'])) {
        $post_id = (int) $instance->context['postId'];
    } elseif (get_the_ID()) {
        $post_id = (int) get_the_ID();
    }

    $fallback_url = baseline_get_default_featured_image_url($post_id > 0 ? $post_id : null);
    $alt = $post_id > 0 ? get_the_title($post_id) : esc_attr(get_bloginfo('name')) . ' - Featured Image';
    if (empty($alt)) {
        $alt = esc_attr(get_bloginfo('name')) . ' - Featured Image';
    }

    $classes = ['wp-block-post-featured-image'];
    if (!empty($block['attrs']['align'])) {
        $classes[] = 'align' . sanitize_html_class((string) $block['attrs']['align']);
    } else {
        $classes[] = 'aligncenter';
    }
    $classes[] = 'mwp-featured-image-fallback';

    if (!empty($block['attrs']['className'])) {
        foreach (explode(' ', (string) $block['attrs']['className']) as $cls) {
            $sanitized = sanitize_html_class(trim($cls));
            if (!empty($sanitized) && !in_array($sanitized, $classes, true)) {
                $classes[] = $sanitized;
            }
        }
    }

    $loading_attr = $is_first_card
        ? 'loading="eager" fetchpriority="high"'
        : 'loading="lazy" decoding="async"';

    $img_html = sprintf(
        '<img src="%1$s" alt="%2$s" class="attachment-post-thumbnail size-post-thumbnail wp-post-image" width="1672" height="941" %3$s />',
        esc_url($fallback_url),
        esc_attr($alt),
        $loading_attr
    );

    if (!empty($block['attrs']['isLink']) && $post_id > 0) {
        $img_html = sprintf(
            '<a href="%1$s" target="_self">%2$s</a>',
            esc_url((string) get_permalink($post_id)),
            $img_html
        );
    }

    return sprintf(
        '<figure class="%1$s">%2$s</figure>',
        esc_attr(implode(' ', $classes)),
        $img_html
    );
}, 20, 3);

/**
 * Injects button element classes into post navigation links styled as buttons.
 */
add_filter('render_block_core/post-navigation-link', static function (string $block_content, array $block): string {
    $class_name = (string) ($block['attrs']['className'] ?? '');
    if (str_contains($class_name, 'wp-block-button')) {
        return str_replace('<a ', '<a class="wp-block-button__link wp-element-button" ', $block_content);
    }
    if (str_contains($class_name, 'single-book-nav-btn') && $block_content !== '') {
        $type    = (string) ($block['attrs']['type'] ?? 'next');
        $is_prev = ($type === 'previous');
        $label   = $is_prev ? 'Previous Book' : 'Next Book';
        $svg     = $is_prev
            ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>'
            : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

        $updated = preg_replace(
            '/<a\s+([^>]*)>.*?<\/a>/s',
            '<a $1 class="theme-toggle-btn" aria-label="' . esc_attr($label) . '" title="' . esc_attr($label) . '">' . $svg . '</a>',
            $block_content,
            1
        );
        return $updated ?? $block_content;
    }
    return $block_content;
}, 10, 2);

/**
 * Resolves the canonical URL for all blog posts.
 *
 * Checks in order:
 * 1. Configured 'page_for_posts' option permalink.
 * 2. Published page with slug 'blog'.
 * 3. Core post-type archive link if non-root.
 * 4. Fallback to home anchor '/#blog-posts'.
 */
function baseline_get_posts_archive_url(): string {
    $page_for_posts = (int) get_option('page_for_posts');
    if ($page_for_posts > 0) {
        $url = get_permalink($page_for_posts);
        if (!empty($url)) {
            return $url;
        }
    }

    $blog_page = get_page_by_path('blog');
    if ($blog_page instanceof WP_Post && $blog_page->post_status === 'publish') {
        $url = get_permalink($blog_page);
        if (!empty($url)) {
            return $url;
        }
    }

    $archive_url = get_post_type_archive_link('post');
    if (!empty($archive_url) && untrailingslashit($archive_url) !== untrailingslashit(home_url())) {
        return $archive_url;
    }

    return home_url('/#blog-posts');
}

/**
 * Dynamically resolves "All" blog archive links in template buttons and post navigation.
 */
add_filter('render_block_core/button', static function (string $block_content, array $block): string {
    if (str_contains($block_content, 'href="/blog"') || str_contains($block_content, 'href="/blog/"')) {
        $target_url = esc_url(baseline_get_posts_archive_url());
        return preg_replace('/href="\/blog\/?(?:"|\')/', 'href="' . $target_url . '"', $block_content) ?? $block_content;
    }
    return $block_content;
}, 10, 2);

add_filter('render_block_core/paragraph', static function (string $block_content, array $block): string {
    if (!empty($block['attrs']['className']) && str_contains((string) $block['attrs']['className'], 'single-post-navigation__all')) {
        $target_url = esc_url(baseline_get_posts_archive_url());
        return preg_replace('/href="\/blog\/?(?:"|\')/', 'href="' . $target_url . '"', $block_content) ?? $block_content;
    }
    return $block_content;
}, 10, 2);

/**
 * Dynamic block: Random published page cards.
 * Formatted exactly as the original layout:
 * - Top grid: 2 items in wp-block-columns (padding: 2rem, badge-pill, 1.375rem title, excerpt).
 * - Bottom grid: 3 items in wp-block-columns (padding: 1.5rem, uppercase muted label, 1.125rem title, excerpt).
 */
add_action('init', static function (): void {
    register_block_type('mwp-baseline/random-pages', [
        'render_callback' => 'baseline_render_random_pages',
    ]);
});

function baseline_render_random_pages(): string {
    $excluded_slugs = ['home', 'account', 'categories', 'tags', 'blog'];
    $excluded_ids   = [18, 47, 188, 206, 207];

    $front_page_id = (int) get_option('page_on_front');
    if ($front_page_id > 0) {
        $excluded_ids[] = $front_page_id;
    }
    $posts_page_id = (int) get_option('page_for_posts');
    if ($posts_page_id > 0) {
        $excluded_ids[] = $posts_page_id;
    }

    foreach ($excluded_slugs as $slug) {
        $page = get_page_by_path($slug);
        if ($page instanceof WP_Post) {
            $excluded_ids[] = $page->ID;
        }
    }

    $pages = get_posts([
        'post_type'      => 'page',
        'post_status'    => 'publish',
        'posts_per_page' => 5,
        'orderby'        => 'rand',
        'post__not_in'   => array_values(array_unique($excluded_ids)),
    ]);

    if (count($pages) < 5) {
        return '';
    }

    $top_pages    = array_slice($pages, 0, 2);
    $bottom_pages = array_slice($pages, 2, 3);

    ob_start();
    ?>
    <section class="wp-block-group alignwide is-layout-constrained" style="padding-top:4rem;padding-right:2rem;padding-bottom:2rem;padding-left:2rem">
      <div class="wp-block-columns" style="gap:2rem;margin-bottom:2rem">
        <?php foreach ($top_pages as $page) :
            $raw_label = $page->post_parent > 0 ? get_the_title($page->post_parent) : 'Architecture';
            $label     = wp_strip_all_tags(html_entity_decode((string) $raw_label, ENT_QUOTES, 'UTF-8'));
            $title     = wp_strip_all_tags(html_entity_decode((string) $page->post_title, ENT_QUOTES, 'UTF-8'));
            $excerpt   = get_the_excerpt($page);
            if (empty(trim($excerpt))) {
                $excerpt = wp_trim_words(wp_strip_all_tags($page->post_content), 26);
            }
            $clean_excerpt = wp_strip_all_tags(html_entity_decode((string) $excerpt, ENT_QUOTES, 'UTF-8'));
        ?>
          <div class="wp-block-column">
            <a href="<?php echo esc_url((string) get_permalink($page)); ?>" class="hero-card" style="padding:2rem;text-decoration:none;color:inherit;" aria-label="<?php echo esc_attr($title); ?>">
              <div style="margin-bottom:1rem">
                <span class="badge-pill"><?php echo esc_html($label); ?></span>
              </div>
              <h3 class="wp-block-heading" style="margin-top:0;margin-bottom:0.75rem;font-size:1.375rem;font-weight:600"><?php echo esc_html($title); ?></h3>
              <p class="hero-card__excerpt" style="color:var(--wp--preset--color--contrast-secondary);font-size:0.9375rem;line-height:1.65;margin:0"><?php echo esc_html($clean_excerpt); ?></p>
            </a>
          </div>
        <?php endforeach; ?>
      </div>
    </section>

    <section class="wp-block-group alignwide is-layout-constrained" style="padding-top:1rem;padding-right:2rem;padding-bottom:4.5rem;padding-left:2rem">
      <div class="wp-block-columns" style="gap:1.5rem">
        <?php foreach ($bottom_pages as $page) :
            $raw_label = $page->post_parent > 0 ? get_the_title($page->post_parent) : 'Specification';
            $label     = wp_strip_all_tags(html_entity_decode((string) $raw_label, ENT_QUOTES, 'UTF-8'));
            $title     = wp_strip_all_tags(html_entity_decode((string) $page->post_title, ENT_QUOTES, 'UTF-8'));
            $excerpt   = get_the_excerpt($page);
            if (empty(trim($excerpt))) {
                $excerpt = wp_trim_words(wp_strip_all_tags($page->post_content), 20);
            }
            $clean_excerpt = wp_strip_all_tags(html_entity_decode((string) $excerpt, ENT_QUOTES, 'UTF-8'));
        ?>
          <div class="wp-block-column">
            <a href="<?php echo esc_url((string) get_permalink($page)); ?>" class="hero-card" style="padding:1.5rem;text-decoration:none;color:inherit;" aria-label="<?php echo esc_attr($title); ?>">
              <p style="color:var(--wp--preset--color--muted);font-size:0.75rem;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;margin:0"><?php echo esc_html($label); ?></p>
              <h3 class="wp-block-heading" style="margin-top:0.25rem;margin-bottom:0.5rem;font-size:1.125rem;font-weight:600"><?php echo esc_html($title); ?></h3>
              <p class="hero-card__excerpt" style="color:var(--wp--preset--color--contrast-secondary);font-size:0.875rem;line-height:1.6;margin:0"><?php echo esc_html($clean_excerpt); ?></p>
            </a>
          </div>
        <?php endforeach; ?>
      </div>
    </section>
    <?php
    return (string) ob_get_clean();
}

/**
 * Dynamic block: Related content sidebar for single posts and pages.
 *
 * Implements tiered resolution:
 * - Posts: 1. Shared tags -> 2. Shared category -> 3. Fallback to recent published lessons.
 * - Pages: 1. Sibling pages -> 2. Child subpages -> 3. Page taxonomies -> 4. Fallback to recent lessons.
 */
add_action('init', static function (): void {
    register_block_type('mwp-baseline/related-content', [
        'render_callback' => 'baseline_render_related_content',
    ]);

    if (function_exists('wp_enqueue_block_style')) {
        $css_path = get_theme_file_path('assets/css/blocks/related-content.css');
        wp_enqueue_block_style('mwp-baseline/related-content', [
            'handle' => 'mwp-baseline-related-content',
            'src'    => get_theme_file_uri('assets/css/blocks/related-content.css'),
            'path'   => $css_path,
            'ver'    => file_exists($css_path) ? (string) filemtime($css_path) : '1.0.0',
        ]);
    }
});

/**
 * Resolves the most descriptive category for a given post or page.
 *
 * Prioritises:
 * 1. Primary category meta (_yoast_wpseo_primary_category or rank_math_primary_category_id).
 * 2. Assigned categories (excluding 'uncategorized' and default).
 *    Sorts child categories first, then by lower post count (higher specificity).
 * 3. Ancestor / parent post or page categories.
 *
 * @param int $post_id Post or page ID.
 * @return WP_Term|null The most specific category term, or null.
 */
function baseline_get_best_category(int $post_id): ?WP_Term {
    if ($post_id <= 0) {
        return null;
    }

    $primary_id = (int) get_post_meta($post_id, '_yoast_wpseo_primary_category', true);
    if ($primary_id <= 0) {
        $primary_id = (int) get_post_meta($post_id, 'rank_math_primary_category_id', true);
    }
    if ($primary_id > 0) {
        $term = get_term($primary_id, 'category');
        if ($term instanceof WP_Term && !is_wp_error($term)) {
            return $term;
        }
    }

    $categories = get_the_category($post_id);
    if (!empty($categories) && is_array($categories)) {
        $default_cat_id = (int) get_option('default_category');
        $valid = array_values(array_filter($categories, static function ($cat): bool {
            return ($cat instanceof WP_Term)
                && strtolower($cat->slug) !== 'uncategorized'
                && strtolower($cat->slug) !== 'default';
        }));

        $pool = !empty($valid) ? $valid : $categories;

        if (count($pool) > 1) {
            $non_default = array_values(array_filter($pool, static function ($cat) use ($default_cat_id): bool {
                return ($cat instanceof WP_Term) && (int) $cat->term_id !== $default_cat_id;
            }));
            if (!empty($non_default)) {
                $pool = $non_default;
            }

            usort($pool, static function (WP_Term $a, WP_Term $b): int {
                $a_is_child = ($a->parent > 0) ? 1 : 0;
                $b_is_child = ($b->parent > 0) ? 1 : 0;
                if ($a_is_child !== $b_is_child) {
                    return $b_is_child <=> $a_is_child;
                }
                if ($a->count !== $b->count) {
                    return $a->count <=> $b->count;
                }
                return $a->term_id <=> $b->term_id;
            });
        }

        if (isset($pool[0]) && $pool[0] instanceof WP_Term) {
            return $pool[0];
        }
    }

    $parent_id = (int) wp_get_post_parent_id($post_id);
    if ($parent_id > 0) {
        $parent_cat = baseline_get_best_category($parent_id);
        if ($parent_cat instanceof WP_Term) {
            return $parent_cat;
        }
    }

    return null;
}

function baseline_render_related_content(): string {
    $current_id = (int) get_the_ID();
    if ($current_id <= 0) {
        return '';
    }

    $post_type     = (string) get_post_type($current_id);
    $related_items = [];
    $max_items     = 8;

    if ('page' === $post_type) {
        $parent_id = (int) wp_get_post_parent_id($current_id);

        if ($parent_id > 0) {
            $related_items = get_posts([
                'post_type'        => 'page',
                'post_status'      => 'publish',
                'posts_per_page'   => $max_items,
                'post_parent'      => $parent_id,
                'post__not_in'     => [$current_id],
                'orderby'          => ['menu_order' => 'ASC', 'post_title' => 'ASC'],
                'suppress_filters' => false,
            ]);
        } else {
            $related_items = get_posts([
                'post_type'        => 'page',
                'post_status'      => 'publish',
                'posts_per_page'   => $max_items,
                'post_parent'      => $current_id,
                'orderby'          => ['menu_order' => 'ASC', 'post_title' => 'ASC'],
                'suppress_filters' => false,
            ]);
        }

        // If fewer than max_items, top up using tags
        if (count($related_items) < $max_items) {
            $needed      = $max_items - count($related_items);
            $exclude_ids = array_merge([$current_id], wp_list_pluck($related_items, 'ID'));
            $raw_tags    = wp_get_post_tags($current_id, ['fields' => 'ids']);
            $tags        = is_array($raw_tags) ? array_map('intval', $raw_tags) : [];
            if (!empty($tags)) {
                $tag_items = get_posts([
                    'post_type'        => 'page',
                    'post_status'      => 'publish',
                    'posts_per_page'   => $needed,
                    'post__not_in'     => $exclude_ids,
                    'tag__in'          => $tags,
                    'orderby'          => ['menu_order' => 'ASC', 'post_date' => 'DESC'],
                    'suppress_filters' => false,
                ]);
                if (!empty($tag_items)) {
                    $related_items = array_merge($related_items, $tag_items);
                }
            }
        }

        // Top up with recent lessons if still needed
        if (count($related_items) < $max_items) {
            $needed       = $max_items - count($related_items);
            $exclude_ids  = array_merge([$current_id], wp_list_pluck($related_items, 'ID'));
            $recent_items = get_posts([
                'post_type'        => 'post',
                'post_status'      => 'publish',
                'posts_per_page'   => $needed,
                'post__not_in'     => $exclude_ids,
                'orderby'          => 'date',
                'order'            => 'DESC',
                'suppress_filters' => false,
            ]);
            if (!empty($recent_items)) {
                $related_items = array_merge($related_items, $recent_items);
            }
        }
    } else {
        $raw_tags = wp_get_post_tags($current_id, ['fields' => 'ids']);
        $tags     = is_array($raw_tags) ? array_map('intval', $raw_tags) : [];

        if (!empty($tags)) {
            $related_items = get_posts([
                'post_type'        => 'post',
                'post_status'      => 'publish',
                'posts_per_page'   => $max_items,
                'post__not_in'     => [$current_id],
                'tag__in'          => $tags,
                'orderby'          => 'date',
                'order'            => 'DESC',
                'suppress_filters' => false,
            ]);
        }

        if (count($related_items) < $max_items) {
            $raw_cats    = wp_get_post_categories($current_id, ['fields' => 'ids']);
            $categories  = is_array($raw_cats) ? array_map('intval', $raw_cats) : [];
            if (!empty($categories)) {
                $needed      = $max_items - count($related_items);
                $exclude_ids = array_merge([$current_id], wp_list_pluck($related_items, 'ID'));
                $cat_items   = get_posts([
                    'post_type'        => 'post',
                    'post_status'      => 'publish',
                    'posts_per_page'   => $needed,
                    'post__not_in'     => $exclude_ids,
                    'category__in'     => $categories,
                    'orderby'          => 'date',
                    'order'            => 'DESC',
                    'suppress_filters' => false,
                ]);
                if (!empty($cat_items)) {
                    $related_items = array_merge($related_items, $cat_items);
                }
            }
        }

        // Top up with recent lessons if still under max
        if (count($related_items) < $max_items) {
            $needed       = $max_items - count($related_items);
            $exclude_ids  = array_merge([$current_id], wp_list_pluck($related_items, 'ID'));
            $recent_items = get_posts([
                'post_type'        => 'post',
                'post_status'      => 'publish',
                'posts_per_page'   => $needed,
                'post__not_in'     => $exclude_ids,
                'orderby'          => 'date',
                'order'            => 'DESC',
                'suppress_filters' => false,
            ]);
            if (!empty($recent_items)) {
                $related_items = array_merge($related_items, $recent_items);
            }
        }
    }

    if (empty($related_items)) {
        return '';
    }

    if (count($related_items) > $max_items) {
        $related_items = array_slice($related_items, 0, $max_items);
    }

    // Resolve the best Category for the superheader
    $best_category = baseline_get_best_category($current_id);
    if (null === $best_category) {
        foreach ($related_items as $rel) {
            if ($rel instanceof WP_Post) {
                $rel_cat = baseline_get_best_category((int) $rel->ID);
                if ($rel_cat instanceof WP_Term) {
                    $best_category = $rel_cat;
                    break;
                }
            }
        }
    }

    $superheader_label = '';
    $superheader_link  = '';
    if ($best_category instanceof WP_Term) {
        $superheader_label = $best_category->name;
        $term_link = get_term_link($best_category);
        if (!is_wp_error($term_link)) {
            $superheader_link = (string) $term_link;
        }
    }

    if (empty($superheader_label)) {
        $superheader_label = 'Related';
    }

    ob_start();
    ?>
    <aside class="mwp-related-sidebar" aria-label="<?php echo esc_attr($superheader_label); ?>">
        <div class="mwp-related-header">
            <?php if (!empty($superheader_link)) : ?>
                <h2 class="mwp-related-header-title"><a href="<?php echo esc_url($superheader_link); ?>" class="mwp-related-superheader"><?php echo esc_html($superheader_label); ?></a></h2>
            <?php else : ?>
                <h2 class="mwp-related-header-title"><span class="mwp-related-superheader"><?php echo esc_html($superheader_label); ?></span></h2>
            <?php endif; ?>
        </div>
        <ul class="mwp-related-list" role="list">
            <?php foreach ($related_items as $item) :
                if (!($item instanceof WP_Post)) {
                    continue;
                }
                $item_id   = (int) $item->ID;
                $title     = get_the_title($item_id);
                $permalink = get_permalink($item_id);
                $date      = get_the_date('jS M Y', $item_id);

                $tag_label = '';
                if ('page' === $item->post_type) {
                    if ($item->post_parent > 0) {
                        $tag_label = get_the_title($item->post_parent);
                    } else {
                        $tag_label = 'Page';
                    }
                } else {
                    $item_cats = get_the_category($item_id);
                    if (!empty($item_cats) && isset($item_cats[0]->name)) {
                        $tag_label = $item_cats[0]->name;
                    } else {
                        $item_tags = get_the_tags($item_id);
                        if (!empty($item_tags) && isset($item_tags[0]->name)) {
                            $tag_label = $item_tags[0]->name;
                        } else {
                            $tag_label = 'Lesson';
                        }
                    }
                }
            ?>
                <li class="mwp-related-item">
                    <a href="<?php echo esc_url((string) $permalink); ?>" class="mwp-related-link" aria-label="<?php echo esc_attr($title); ?>">
                        <div class="mwp-related-item__meta">
                            <span class="mwp-related-item__tag"><?php echo esc_html($tag_label); ?></span>
                            <?php if ('page' !== $item->post_type && !empty($date)) : ?>
                                <time class="mwp-related-item__date" datetime="<?php echo esc_attr(get_the_date('c', $item_id)); ?>"><?php echo esc_html($date); ?></time>
                            <?php endif; ?>
                        </div>
                        <h3 class="mwp-related-item__title"><?php echo esc_html($title); ?></h3>
                    </a>
                </li>
            <?php endforeach; ?>
        </ul>
    </aside>
    <?php
    return (string) ob_get_clean();
}

/**
 * Dynamic blocks: MWP Plugins & Themes Directories, plus virtual route fallback
 * for /plugins/ and /themes/ when no matching WordPress Page exists.
 */
add_action('init', static function (): void {
    register_block_type('mwp-baseline/breadcrumbs', [
        'render_callback' => 'baseline_render_breadcrumbs',
    ]);
    register_block_type('mwp-baseline/hero-pathways', [
        'render_callback' => 'baseline_render_hero_pathways',
    ]);
    register_block_type('mwp-baseline/plugins-directory', [
        'render_callback' => 'baseline_render_plugins_directory',
    ]);
    register_block_type('mwp-baseline/plugin-detail', [
        'render_callback' => 'baseline_render_plugin_detail',
    ]);
    register_block_type('mwp-baseline/themes-directory', [
        'render_callback' => 'baseline_render_themes_directory',
    ]);
    register_block_type('mwp-baseline/theme-detail', [
        'render_callback' => 'baseline_render_theme_detail',
    ]);
});

function baseline_clean_plugin_label(string $text): string {
    $cleaned = preg_replace('/\bMWP\s+/i', '', $text) ?? $text;
    $cleaned = preg_replace('/\s{2,}/', ' ', $cleaned) ?? $cleaned;
    return trim($cleaned);
}

function baseline_public_plugin_slug(string $dir_slug): string {
    $slug = preg_replace('/^(?:mwp|mpw|mp)-/', '', $dir_slug) ?? $dir_slug;
    return sanitize_title($slug !== '' ? $slug : $dir_slug);
}

/**
 * @return array<int, array<string, string>>
 */
function baseline_get_directory_plugins(): array {
    if (!function_exists('get_plugins')) {
        require_once ABSPATH . 'wp-admin/includes/plugin.php';
    }

    $all_plugins = get_plugins();
    if (empty($all_plugins)) {
        return [];
    }

    $filtered = array_filter(
        $all_plugins,
        static fn(array $data, string $file): bool => str_starts_with($file, 'mwp-') || str_starts_with($file, 'mp-'),
        ARRAY_FILTER_USE_BOTH
    );

    $source  = !empty($filtered) ? $filtered : $all_plugins;
    $seen    = [];
    $plugins = [];

    foreach ($source as $plugin_file => $plugin_data) {
        $dir_slug    = dirname($plugin_file);
        $public_slug = baseline_public_plugin_slug($dir_slug);
        $real_dir    = realpath(WP_PLUGIN_DIR . '/' . $dir_slug) ?: $dir_slug;

        if (isset($seen[$real_dir]) || isset($seen[$public_slug])) {
            continue;
        }
        $seen[$real_dir]    = true;
        $seen[$public_slug] = true;

        $raw_title = (string) ($plugin_data['Name'] ?? $dir_slug);
        $title     = baseline_clean_plugin_label($raw_title);
        $raw_desc  = wp_strip_all_tags((string) ($plugin_data['Description'] ?? ''));
        $desc      = baseline_clean_plugin_label($raw_desc);

        $plugins[] = [
            'file'         => $plugin_file,
            'dir_slug'     => $dir_slug,
            'public_slug'  => $public_slug,
            'title'        => $title !== '' ? $title : $public_slug,
            'version'      => (string) ($plugin_data['Version'] ?? ''),
            'description'  => $desc,
            'author'       => wp_strip_all_tags((string) ($plugin_data['Author'] ?? '')),
            'requires_php' => (string) ($plugin_data['RequiresPHP'] ?? ''),
            'plugin_uri'   => (string) ($plugin_data['PluginURI'] ?? ''),
            'readme_path'  => WP_PLUGIN_DIR . '/' . $dir_slug . '/README.md',
        ];
    }

    usort($plugins, static fn(array $a, array $b): int => strcasecmp($a['title'], $b['title']));

    return $plugins;
}

/**
 * @return array<string, string>|null
 */
function baseline_find_directory_plugin(string $public_slug): ?array {
    foreach (baseline_get_directory_plugins() as $plugin) {
        if ($plugin['public_slug'] === $public_slug) {
            return $plugin;
        }
    }
    return null;
}

add_filter('document_title_parts', static function (array $title): array {
    $path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    if (is_404() && in_array($path, ['plugins', 'themes'], true)) {
        $title['title'] = ucfirst($path);
    } elseif (is_404() && preg_match('#^plugins/([a-z0-9-]+)$#', $path, $matches)) {
        $plugin = baseline_find_directory_plugin($matches[1]);
        if ($plugin !== null) {
            $title['title'] = $plugin['title'] . ' | Plugins';
        }
    } elseif (is_404() && preg_match('#^themes/([a-z0-9-]+)$#', $path, $matches)) {
        $theme = baseline_find_directory_theme($matches[1]);
        if ($theme !== null) {
            $title['title'] = $theme['title'] . ' | Themes';
        }
    }
    return $title;
});

add_filter('template_include', static function (string $template): string {
    if (!is_404()) {
        return $template;
    }

    $path          = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    $template_slug = null;

    if (in_array($path, ['plugins', 'themes'], true)) {
        $template_slug = 'page-' . $path;
    } elseif (preg_match('#^plugins/([a-z0-9-]+)$#', $path, $matches)) {
        if (baseline_find_directory_plugin($matches[1]) !== null) {
            $template_slug = 'page-plugin-detail';
        }
    } elseif (preg_match('#^themes/([a-z0-9-]+)$#', $path, $matches)) {
        if (baseline_find_directory_theme($matches[1]) !== null) {
            $template_slug = 'page-theme-detail';
        }
    }

    if ($template_slug === null) {
        return $template;
    }

    $block_template = get_block_template(get_stylesheet() . '//' . $template_slug, 'wp_template');
    if (!$block_template) {
        return $template;
    }

    global $_wp_current_template_content, $_wp_current_template_id;
    status_header(200);
    $GLOBALS['wp_query']->is_404 = false;
    $GLOBALS['wp_query']->is_page = true;
    $_wp_current_template_id = $block_template->id;
    $_wp_current_template_content = $block_template->content;

    return ABSPATH . WPINC . '/template-canvas.php';
});

function baseline_render_hero_pathways(): string {
    $plugins_img = wp_get_attachment_image_url(276, 'large') ?: get_theme_file_uri('assets/images/default-og-work.webp');
    $themes_img  = wp_get_attachment_image_url(232, 'large') ?: get_theme_file_uri('assets/images/default-og-cyber.webp');

    ob_start();
    ?>
    <nav class="mwp-hero-pathways" aria-label="Primary pathways">
        <a href="<?php echo esc_url(home_url('/plugins/')); ?>" class="hero-card mwp-hero-pathway">
            <div class="mwp-hero-pathway__media">
                <img src="<?php echo esc_url($plugins_img); ?>" alt="Modern WordPress PSR-4 plugins" loading="eager" />
            </div>
            <span class="mwp-hero-pathway__header">
                <span class="mwp-hero-pathway__title">Plugins</span>
                <svg class="mwp-hero-pathway__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
            <span class="mwp-hero-pathway__desc">PSR-4 WordPress plugins for core architecture, publishing, PWA, and agentic discovery.</span>
        </a>

        <a href="<?php echo esc_url(home_url('/themes/')); ?>" class="hero-card mwp-hero-pathway">
            <div class="mwp-hero-pathway__media">
                <img src="<?php echo esc_url($themes_img); ?>" alt="Modern WordPress Full Site Editing block themes" loading="eager" />
            </div>
            <span class="mwp-hero-pathway__header">
                <span class="mwp-hero-pathway__title">Themes</span>
                <svg class="mwp-hero-pathway__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
            <span class="mwp-hero-pathway__desc">Full Site Editing block themes with declarative design tokens and WCAG 2.2 AA compliance.</span>
        </a>
    </nav>
    <?php
    return (string) ob_get_clean();
}

function baseline_render_plugins_directory(): string {
    $plugins = baseline_get_directory_plugins();
    if (empty($plugins)) {
        return '<p>No plugins found.</p>';
    }

    ob_start();
    ?>
    <ul class="mwp-directory-grid" aria-label="Plugins">
        <?php foreach ($plugins as $plugin) :
            $url = home_url('/plugins/' . $plugin['public_slug'] . '/');
        ?>
            <li class="mwp-directory-grid__item">
                <a class="antigravity-card mwp-directory-card mwp-directory-card--link" href="<?php echo esc_url($url); ?>">
                    <div class="mwp-directory-card__header">
                        <?php if ($plugin['version'] !== '') : ?>
                            <span class="mwp-directory-card__version">v<?php echo esc_html($plugin['version']); ?></span>
                        <?php else : ?>
                            <span></span>
                        <?php endif; ?>
                        <svg class="mwp-hero-pathway__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </div>
                    <h2 class="mwp-directory-card__title"><?php echo esc_html($plugin['title']); ?></h2>
                    <code class="mwp-directory-card__slug"><?php echo esc_html($plugin['public_slug']); ?></code>
                    <?php if ($plugin['description'] !== '') : ?>
                        <p class="mwp-directory-card__desc"><?php echo esc_html($plugin['description']); ?></p>
                    <?php endif; ?>
                </a>
            </li>
        <?php endforeach; ?>
    </ul>
    <?php
    return (string) ob_get_clean();
}

function baseline_render_plugin_readme_html(string $readme_path): string {
    if (!is_file($readme_path) || !is_readable($readme_path)) {
        return '';
    }

    $markdown = (string) file_get_contents($readme_path);
    if (trim($markdown) === '') {
        return '';
    }

    $lines      = preg_split('/\R/', $markdown) ?: [];
    $html       = '';
    $in_list    = false;
    $in_code    = false;
    $code_lines = [];
    $skipped_h1 = false;

    $close_list = static function () use (&$in_list, &$html): void {
        if ($in_list) {
            $html .= "</ul>\n";
            $in_list = false;
        }
    };

    foreach ($lines as $line) {
        if (str_starts_with(trim($line), '```')) {
            $close_list();
            if ($in_code) {
                $html .= '<pre class="wp-block-code"><code>' . esc_html(implode("\n", $code_lines)) . "</code></pre>\n";
                $code_lines = [];
                $in_code    = false;
            } else {
                $in_code = true;
            }
            continue;
        }

        if ($in_code) {
            $code_lines[] = $line;
            continue;
        }

        $trimmed = trim($line);
        if ($trimmed === '') {
            $close_list();
            continue;
        }

        if (preg_match('/^(#{1,4})\s+(.+)$/', $trimmed, $m)) {
            $close_list();
            $level = strlen($m[1]);
            $text  = baseline_clean_plugin_label($m[2]);
            if ($level === 1 && !$skipped_h1) {
                $skipped_h1 = true;
                continue;
            }
            $tag   = 'h' . min(4, max(2, $level));
            $html .= '<' . $tag . '>' . esc_html($text) . '</' . $tag . ">\n";
            continue;
        }

        if (preg_match('/^[-*]\s+(.+)$/', $trimmed, $m)) {
            if (!$in_list) {
                $html .= "<ul>\n";
                $in_list = true;
            }
            $item  = baseline_clean_plugin_label($m[1]);
            $html .= '<li>' . esc_html($item) . "</li>\n";
            continue;
        }

        $close_list();
        $para  = baseline_clean_plugin_label($trimmed);
        $html .= '<p>' . esc_html($para) . "</p>\n";
    }

    $close_list();
    return $html;
}

function baseline_render_plugin_detail(): string {
    $path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    if (!preg_match('#^plugins/([a-z0-9-]+)$#', $path, $matches)) {
        return '';
    }

    $plugin = baseline_find_directory_plugin($matches[1]);
    if ($plugin === null) {
        return '<p>Plugin not found.</p>';
    }

    $readme_html = baseline_render_plugin_readme_html($plugin['readme_path']);

    ob_start();
    ?>
    <section class="wp-block-group alignfull hero-glow-container" style="padding:2.5rem 2rem 2rem">
        <div class="wp-block-group is-layout-constrained" style="max-width:52rem;margin:0 auto">
            <h1 class="wp-block-heading" style="margin-top:0;margin-bottom:0.5rem;font-size:var(--wp--preset--font-size--2x-large);font-weight:400;line-height:1.2;letter-spacing:-0.02em"><?php echo esc_html($plugin['title']); ?></h1>
            <?php if ($plugin['description'] !== '') : ?>
                <p style="margin:0 0 1.25rem;color:var(--wp--preset--color--contrast-secondary);max-width:65ch"><?php echo esc_html($plugin['description']); ?></p>
            <?php endif; ?>
            <div class="mwp-plugin-detail__meta">
                <?php if ($plugin['version'] !== '') : ?>
                    <span class="mwp-directory-card__slug">v<?php echo esc_html($plugin['version']); ?></span>
                <?php endif; ?>
                <code class="mwp-directory-card__slug"><?php echo esc_html($plugin['public_slug']); ?></code>
                <?php if ($plugin['requires_php'] !== '') : ?>
                    <span class="mwp-directory-card__slug">PHP <?php echo esc_html($plugin['requires_php']); ?>+</span>
                <?php endif; ?>
                <span class="mwp-directory-card__slug">GPL-2.0-or-later</span>
            </div>
        </div>
    </section>

    <section class="wp-block-group alignwide" style="padding:2rem 2rem 3.5rem">
        <div class="mwp-plugin-detail__body" style="max-width:52rem;margin:0 auto">
            <?php if ($readme_html !== '') : ?>
                <div class="mwp-plugin-detail__readme">
                    <?php echo $readme_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped per node in baseline_render_plugin_readme_html(). ?>
                </div>
            <?php endif; ?>
            <nav class="mwp-plugin-detail__actions" aria-label="Plugin navigation">
                <a class="wp-block-button__link wp-element-button" href="<?php echo esc_url(home_url('/plugins/')); ?>">All Plugins</a>
                <a class="wp-block-button__link wp-element-button is-style-outline" href="https://github.com/goldlabelapps/mwp" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
            </nav>
        </div>
    </section>
    <?php
    return (string) ob_get_clean();
}

function baseline_public_theme_slug(string $dir_slug): string {
    $slug = preg_replace('/^mwp_/', '', $dir_slug) ?? $dir_slug;
    return sanitize_title($slug !== '' ? $slug : $dir_slug);
}

/**
 * @return array<int, array<string, string>>
 */
function baseline_get_directory_themes(): array {
    $all_themes = wp_get_themes();
    if (empty($all_themes)) {
        return [];
    }

    $filtered = array_filter(
        $all_themes,
        static fn(WP_Theme $theme, string $slug): bool => str_starts_with($slug, 'mwp_'),
        ARRAY_FILTER_USE_BOTH
    );

    $source = !empty($filtered) ? $filtered : $all_themes;
    $themes = [];

    foreach ($source as $dir_slug => $theme) {
        $public_slug = baseline_public_theme_slug((string) $dir_slug);
        $raw_title   = (string) $theme->get('Name');
        $title       = baseline_clean_plugin_label($raw_title);
        $raw_desc    = wp_strip_all_tags((string) $theme->get('Description'));
        $desc        = baseline_clean_plugin_label($raw_desc);

        $themes[] = [
            'dir_slug'     => (string) $dir_slug,
            'public_slug'  => $public_slug,
            'title'        => $title !== '' ? $title : $public_slug,
            'version'      => (string) $theme->get('Version'),
            'description'  => $desc,
            'requires_php' => (string) $theme->get('RequiresPHP'),
            'readme_path'  => trailingslashit($theme->get_stylesheet_directory()) . 'README.md',
        ];
    }

    usort($themes, static fn(array $a, array $b): int => strcasecmp($a['title'], $b['title']));

    return $themes;
}

/**
 * @return array<string, string>|null
 */
function baseline_find_directory_theme(string $public_slug): ?array {
    foreach (baseline_get_directory_themes() as $theme) {
        if ($theme['public_slug'] === $public_slug) {
            return $theme;
        }
    }
    return null;
}

function baseline_render_themes_directory(): string {
    $themes = baseline_get_directory_themes();
    if (empty($themes)) {
        return '<p>No themes found.</p>';
    }

    ob_start();
    ?>
    <ul class="mwp-directory-grid" aria-label="Themes">
        <?php foreach ($themes as $theme) :
            $url = home_url('/themes/' . $theme['public_slug'] . '/');
        ?>
            <li class="mwp-directory-grid__item">
                <a class="antigravity-card mwp-directory-card mwp-directory-card--link" href="<?php echo esc_url($url); ?>">
                    <div class="mwp-directory-card__header">
                        <?php if ($theme['version'] !== '') : ?>
                            <span class="mwp-directory-card__version">v<?php echo esc_html($theme['version']); ?></span>
                        <?php else : ?>
                            <span></span>
                        <?php endif; ?>
                        <svg class="mwp-hero-pathway__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </div>
                    <h2 class="mwp-directory-card__title"><?php echo esc_html($theme['title']); ?></h2>
                    <code class="mwp-directory-card__slug"><?php echo esc_html($theme['public_slug']); ?></code>
                    <?php if ($theme['description'] !== '') : ?>
                        <p class="mwp-directory-card__desc"><?php echo esc_html($theme['description']); ?></p>
                    <?php endif; ?>
                </a>
            </li>
        <?php endforeach; ?>
    </ul>
    <?php
    return (string) ob_get_clean();
}

function baseline_render_theme_detail(): string {
    $path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    if (!preg_match('#^themes/([a-z0-9-]+)$#', $path, $matches)) {
        return '';
    }

    $theme = baseline_find_directory_theme($matches[1]);
    if ($theme === null) {
        return '<p>Theme not found.</p>';
    }

    $readme_html = baseline_render_plugin_readme_html($theme['readme_path']);

    ob_start();
    ?>
    <section class="wp-block-group alignfull hero-glow-container" style="padding:2.5rem 2rem 2rem">
        <div class="wp-block-group is-layout-constrained" style="max-width:52rem;margin:0 auto">
            <h1 class="wp-block-heading" style="margin-top:0;margin-bottom:0.5rem;font-size:var(--wp--preset--font-size--2x-large);font-weight:400;line-height:1.2;letter-spacing:-0.02em"><?php echo esc_html($theme['title']); ?></h1>
            <?php if ($theme['description'] !== '') : ?>
                <p style="margin:0 0 1.25rem;color:var(--wp--preset--color--contrast-secondary);max-width:65ch"><?php echo esc_html($theme['description']); ?></p>
            <?php endif; ?>
            <div class="mwp-plugin-detail__meta">
                <?php if ($theme['version'] !== '') : ?>
                    <span class="mwp-directory-card__slug">v<?php echo esc_html($theme['version']); ?></span>
                <?php endif; ?>
                <code class="mwp-directory-card__slug"><?php echo esc_html($theme['public_slug']); ?></code>
                <?php if ($theme['requires_php'] !== '') : ?>
                    <span class="mwp-directory-card__slug">PHP <?php echo esc_html($theme['requires_php']); ?>+</span>
                <?php endif; ?>
                <span class="mwp-directory-card__slug">GPL-2.0-or-later</span>
            </div>
        </div>
    </section>

    <section class="wp-block-group alignwide" style="padding:2rem 2rem 3.5rem">
        <div class="mwp-plugin-detail__body" style="max-width:52rem;margin:0 auto">
            <?php if ($readme_html !== '') : ?>
                <div class="mwp-plugin-detail__readme">
                    <?php echo $readme_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped per node in baseline_render_plugin_readme_html(). ?>
                </div>
            <?php endif; ?>
            <nav class="mwp-plugin-detail__actions" aria-label="Theme navigation">
                <a class="wp-block-button__link wp-element-button" href="<?php echo esc_url(home_url('/themes/')); ?>">All Themes</a>
                <a class="wp-block-button__link wp-element-button is-style-outline" href="https://github.com/goldlabelapps/mwp" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
            </nav>
        </div>
    </section>
    <?php
    return (string) ob_get_clean();
}

function baseline_render_breadcrumbs(): string {
    if (is_front_page()) {
        return '';
    }

    $items = [
        [
            'label' => 'Home',
            'url'   => home_url('/'),
        ],
    ];

    $request_path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    if (in_array($request_path, ['plugins', 'themes'], true) && !is_singular()) {
        $items[] = [
            'label' => ucfirst($request_path),
            'url'   => '',
        ];
    } elseif (preg_match('#^plugins/([a-z0-9-]+)$#', $request_path, $matches) && !is_singular()) {
        $items[] = [
            'label' => 'Plugins',
            'url'   => home_url('/plugins/'),
        ];
        $plugin  = baseline_find_directory_plugin($matches[1]);
        $items[] = [
            'label' => $plugin !== null ? $plugin['title'] : $matches[1],
            'url'   => '',
        ];
    } elseif (preg_match('#^themes/([a-z0-9-]+)$#', $request_path, $matches) && !is_singular()) {
        $items[] = [
            'label' => 'Themes',
            'url'   => home_url('/themes/'),
        ];
        $theme   = baseline_find_directory_theme($matches[1]);
        $items[] = [
            'label' => $theme !== null ? $theme['title'] : $matches[1],
            'url'   => '',
        ];
    } elseif (is_home()) {
        $items[] = [
            'label' => 'Blog',
            'url'   => '',
        ];
    } elseif (is_page()) {
        $post = get_queried_object();
        if ($post instanceof WP_Post) {
            $ancestors = array_reverse(get_post_ancestors($post->ID));
            foreach ($ancestors as $ancestor_id) {
                $items[] = [
                    'label' => wp_strip_all_tags(get_the_title($ancestor_id)),
                    'url'   => get_permalink($ancestor_id) ?: '',
                ];
            }
            $items[] = [
                'label' => wp_strip_all_tags(get_the_title($post->ID)),
                'url'   => '',
            ];
        }
    } elseif (is_singular('post')) {
        $posts_page_id = (int) get_option('page_for_posts');
        if ($posts_page_id > 0) {
            $posts_page_url = get_permalink($posts_page_id);
            if ($posts_page_url) {
                $items[] = [
                    'label' => wp_strip_all_tags(get_the_title($posts_page_id)),
                    'url'   => $posts_page_url,
                ];
            }
        }
        $cats = get_the_category();
        if (!empty($cats) && $cats[0] instanceof WP_Term) {
            $items[] = [
                'label' => $cats[0]->name,
                'url'   => get_category_link($cats[0]->term_id) ?: '',
            ];
        }
        $items[] = [
            'label' => wp_strip_all_tags(get_the_title()),
            'url'   => '',
        ];
    } elseif (is_singular()) {
        $post = get_queried_object();
        if ($post instanceof WP_Post) {
            $post_type_obj = get_post_type_object($post->post_type);
            $archive_link  = get_post_type_archive_link($post->post_type);
            if ($post_type_obj && $archive_link) {
                $items[] = [
                    'label' => $post_type_obj->labels->name,
                    'url'   => $archive_link,
                ];
            }
            if ($post->post_parent > 0) {
                $ancestors = array_reverse(get_post_ancestors($post->ID));
                foreach ($ancestors as $ancestor_id) {
                    $items[] = [
                        'label' => wp_strip_all_tags(get_the_title($ancestor_id)),
                        'url'   => get_permalink($ancestor_id) ?: '',
                    ];
                }
            }
            $items[] = [
                'label' => wp_strip_all_tags(get_the_title($post->ID)),
                'url'   => '',
            ];
        }
    } elseif (is_category() || is_tag() || is_tax()) {
        $term = get_queried_object();
        if ($term instanceof WP_Term) {
            if (in_array($term->taxonomy, ['category', 'post_tag'], true)) {
                $posts_page_id = (int) get_option('page_for_posts');
                if ($posts_page_id > 0) {
                    $posts_page_url = get_permalink($posts_page_id);
                    if ($posts_page_url) {
                        $items[] = [
                            'label' => wp_strip_all_tags(get_the_title($posts_page_id)),
                            'url'   => $posts_page_url,
                        ];
                    }
                }
            }
            if (is_taxonomy_hierarchical($term->taxonomy) && $term->parent > 0) {
                $ancestors = array_reverse(get_ancestors($term->term_id, $term->taxonomy, 'taxonomy'));
                foreach ($ancestors as $ancestor_id) {
                    $ancestor = get_term($ancestor_id, $term->taxonomy);
                    if ($ancestor instanceof WP_Term) {
                        $items[] = [
                            'label' => $ancestor->name,
                            'url'   => get_term_link($ancestor) ?: '',
                        ];
                    }
                }
            }
            $items[] = [
                'label' => $term->name,
                'url'   => '',
            ];
        }
    } elseif (is_archive()) {
        $items[] = [
            'label' => wp_strip_all_tags(get_the_archive_title()),
            'url'   => '',
        ];
    } elseif (is_search()) {
        $items[] = [
            'label' => 'Search: ' . get_search_query(),
            'url'   => '',
        ];
    } elseif (is_404()) {
        $items[] = [
            'label' => 'Not Found',
            'url'   => '',
        ];
    }

    if (count($items) < 2) {
        return '';
    }

    ob_start();
    ?>
    <nav class="mwp-breadcrumbs alignwide" aria-label="Breadcrumb">
        <ol class="mwp-breadcrumbs__list">
            <?php
            $last_index = count($items) - 1;
            foreach ($items as $index => $item) :
                $is_current = ($index === $last_index);
                $label      = (string) ($item['label'] ?? '');
                $url        = (string) ($item['url'] ?? '');
            ?>
                <li class="mwp-breadcrumbs__item">
                    <?php if (!$is_current && $url !== '') : ?>
                        <a class="mwp-breadcrumbs__link" href="<?php echo esc_url($url); ?>"><?php echo esc_html($label); ?></a>
                    <?php else : ?>
                        <span class="mwp-breadcrumbs__current"<?php echo $is_current ? ' aria-current="page"' : ''; ?>><?php echo esc_html($label); ?></span>
                    <?php endif; ?>
                </li>
            <?php endforeach; ?>
        </ol>
    </nav>
    <?php
    return (string) ob_get_clean();
}







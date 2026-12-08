<?php
/**
 * Per-Book Progressive Web App (PWA) Support
 *
 * Gives each book its own Web App Manifest, scope, start_url (?book_mode=1),
 * square PNG icons, iOS meta tags, and Save App install banner.
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Resolve the current book ID on single book or single chapter views.
 */
function mwp_reads_get_current_book_id(): int
{
    if (is_singular('book')) {
        return (int) get_queried_object_id();
    }

    if (is_singular('chapter')) {
        return (int) get_post_meta(get_queried_object_id(), '_mwp_chapter_book_id', true);
    }

    return 0;
}

/**
 * Resolve the local filesystem path for a book's icon (or cover fallback).
 */
function mwp_reads_get_book_icon_path(int $book_id): string
{
    $icon_id = (int) get_post_meta($book_id, '_mwp_book_icon_id', true);
    if ($icon_id > 0) {
        $path = get_attached_file($icon_id);
        if (is_string($path) && '' !== $path && is_readable($path)) {
            return $path;
        }
    }

    $icon_url = trim((string) get_post_meta($book_id, '_mwp_book_icon', true));
    if ('' !== $icon_url && function_exists('attachment_url_to_postid')) {
        $resolved_id = (int) attachment_url_to_postid($icon_url);
        if ($resolved_id > 0) {
            $path = get_attached_file($resolved_id);
            if (is_string($path) && '' !== $path && is_readable($path)) {
                return $path;
            }
        }
    }

    $thumb_id = (int) get_post_thumbnail_id($book_id);
    if ($thumb_id > 0) {
        $path = get_attached_file($thumb_id);
        if (is_string($path) && '' !== $path && is_readable($path)) {
            return $path;
        }
    }

    $fallback = get_theme_file_path('assets/images/milky-avatar-helmet.jpg');
    return is_readable($fallback) ? $fallback : '';
}

/**
 * Build the REST icon URL for a specific book and square pixel size.
 */
function mwp_reads_get_book_icon_url(int $book_id, int $size = 512): string
{
    return add_query_arg(
        ['size' => $size],
        rest_url('mwp-reads/v1/book/' . $book_id . '/icon')
    );
}

/**
 * Register the per-book PNG icon REST route.
 */
add_action('rest_api_init', static function (): void {
    register_rest_route(
        'mwp-reads/v1',
        '/book/(?P<id>\d+)/icon',
        [
            'methods'             => 'GET',
            'permission_callback' => '__return_true',
            'callback'            => static function (WP_REST_Request $request): WP_REST_Response {
                $book_id = (int) $request->get_param('id');
                $post    = get_post($book_id);
                if (!$post instanceof WP_Post || 'book' !== $post->post_type) {
                    return new WP_REST_Response(['message' => 'Book not found.'], 404);
                }

                return new WP_REST_Response(['ok' => true], 200);
            },
        ]
    );
});

/**
 * Stream raw PNG binary for the book icon REST route.
 */
add_filter('rest_pre_serve_request', static function (bool $served, $result, WP_REST_Request $request): bool {
    if (!preg_match('#^/mwp-reads/v1/book/(\d+)/icon$#', $request->get_route(), $matches)) {
        return $served;
    }

    $book_id = (int) $matches[1];
    $post    = get_post($book_id);
    if (!$post instanceof WP_Post || 'book' !== $post->post_type) {
        return $served;
    }

    $requested_size = (int) $request->get_param('size');
    $allowed_sizes  = [180, 192, 512];
    $size           = in_array($requested_size, $allowed_sizes, true) ? $requested_size : 512;

    $source_path = mwp_reads_get_book_icon_path($book_id);
    if ('' === $source_path || !function_exists('imagecreatefromstring')) {
        return $served;
    }

    // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
    $raw = @file_get_contents($source_path);
    if (false === $raw) {
        return $served;
    }

    $src = @imagecreatefromstring($raw);
    if (!$src) {
        return $served;
    }

    $src_w = imagesx($src);
    $src_h = imagesy($src);
    $side  = min($src_w, $src_h);
    $src_x = (int) floor(($src_w - $side) / 2);
    $src_y = (int) floor(($src_h - $side) / 2);

    $dst = imagecreatetruecolor($size, $size);
    if (!$dst) {
        imagedestroy($src);
        return $served;
    }

    imagealphablending($dst, false);
    imagesavealpha($dst, true);
    $transparent = imagecolorallocatealpha($dst, 0, 0, 0, 127);
    imagefilledrectangle($dst, 0, 0, $size, $size, $transparent);
    imagecopyresampled($dst, $src, 0, 0, $src_x, $src_y, $size, $size, $side, $side);

    if (!headers_sent()) {
        header('Content-Type: image/png');
        header('Cache-Control: public, max-age=86400');
    }

    imagepng($dst);
    imagedestroy($src);
    imagedestroy($dst);

    return true;
}, 10, 3);

/**
 * Append ?book_id=<id> to the manifest link on single book and chapter pages.
 */
add_filter('mwp_pwa_manifest_url', static function (string $url): string {
    $book_id = mwp_reads_get_current_book_id();
    if ($book_id > 0) {
        return add_query_arg('book_id', $book_id, $url);
    }
    return $url;
});

/**
 * Override the Web App Manifest payload when ?book_id=<id> is requested.
 */
add_filter('mwp_pwa_manifest_data', static function (array $data, ?WP_REST_Request $request = null): array {
    if (!$request instanceof WP_REST_Request) {
        return $data;
    }

    $book_id = (int) $request->get_param('book_id');
    if ($book_id <= 0) {
        return $data;
    }

    $book = get_post($book_id);
    if (!$book instanceof WP_Post || 'book' !== $book->post_type) {
        return $data;
    }

    $book_url  = (string) get_permalink($book_id);
    $book_path = (string) wp_parse_url($book_url, PHP_URL_PATH);
    if ('' === $book_path) {
        $book_path = '/';
    }
    $book_path = trailingslashit($book_path);

    $title      = html_entity_decode((string) get_the_title($book_id), ENT_QUOTES, 'UTF-8');
    $subtitle   = trim((string) get_post_meta($book_id, '_mwp_book_subtitle', true));
    $desc       = '' !== $subtitle ? $subtitle : wp_strip_all_tags((string) get_the_excerpt($book_id));
    $short_name = mb_strlen($title) > 16 ? trim(mb_substr($title, 0, 15)) . '…' : $title;

    return [
        'id'               => $book_path,
        'name'             => $title,
        'short_name'       => $short_name,
        'description'      => $desc,
        'start_url'        => add_query_arg('book_mode', '1', $book_path),
        'scope'            => $book_path,
        'display'          => 'standalone',
        'orientation'      => 'portrait-primary',
        'background_color' => '#F9F8F4',
        'theme_color'      => '#00635D',
        'icons'            => [
            [
                'src'     => mwp_reads_get_book_icon_url($book_id, 192),
                'sizes'   => '192x192',
                'type'    => 'image/png',
                'purpose' => 'any maskable',
            ],
            [
                'src'     => mwp_reads_get_book_icon_url($book_id, 512),
                'sizes'   => '512x512',
                'type'    => 'image/png',
                'purpose' => 'any maskable',
            ],
        ],
    ];
}, 10, 2);

/**
 * Point iOS apple-touch-icon, app title, and theme-color to the current book.
 */
add_filter('mwp_pwa_apple_touch_icon', static function (string $icon_url): string {
    $book_id = mwp_reads_get_current_book_id();
    return $book_id > 0 ? mwp_reads_get_book_icon_url($book_id, 180) : $icon_url;
}, 20);

add_filter('mwp_pwa_head_app_name', static function (string $app_name): string {
    $book_id = mwp_reads_get_current_book_id();
    if ($book_id > 0) {
        $title = html_entity_decode((string) get_the_title($book_id), ENT_QUOTES, 'UTF-8');
        if ('' !== $title) {
            return $title;
        }
    }
    return $app_name;
});

add_filter('mwp_pwa_head_theme_color', static function (string $color): string {
    return mwp_reads_get_current_book_id() > 0 ? '#00635D' : $color;
});

/**
 * Render the Save App install banner on single book and chapter pages.
 */
add_action('wp_footer', static function (): void {
    $book_id = mwp_reads_get_current_book_id();
    if ($book_id <= 0) {
        return;
    }

    $title    = (string) get_the_title($book_id);
    $icon_url = mwp_reads_get_book_icon_url($book_id, 192);
    if ('' === $title) {
        return;
    }

    printf(
        '<aside id="reads-pwa-banner" class="reads-pwa-banner" data-book-id="%d" aria-label="Save book as app" hidden>'
        . '<img class="reads-pwa-banner__icon" src="%s" alt="" width="44" height="44" />'
        . '<div class="reads-pwa-banner__body">'
        . '<p class="reads-pwa-banner__title">Save %s</p>'
        . '<p class="reads-pwa-banner__subtitle" data-pwa-subtitle>Install this book to open straight into book mode and keep your place.</p>'
        . '</div>'
        . '<div class="reads-pwa-banner__actions">'
        . '<button type="button" class="reads-btn reads-btn--primary reads-pwa-banner__install" data-pwa-install>Save App</button>'
        . '<button type="button" class="reads-pwa-banner__dismiss" data-pwa-dismiss aria-label="Dismiss save app banner">&times;</button>'
        . '</div>'
        . '</aside>' . "\n",
        $book_id,
        esc_url($icon_url),
        esc_html($title)
    );
}, 25);

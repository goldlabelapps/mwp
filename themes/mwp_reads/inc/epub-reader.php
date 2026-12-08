<?php
/**
 * EPUB Reader REST Endpoint & Parser with WordPress Fallback
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Resolve a relative path against a base directory inside a ZIP archive.
 */
function mwp_reads_resolve_zip_path(string $base_dir, string $relative): string
{
    $relative = preg_replace('/#.*$/', '', $relative) ?? $relative;
    $combined = '' !== $base_dir ? $base_dir . '/' . $relative : $relative;
    $parts    = [];

    foreach (explode('/', str_replace('\\', '/', $combined)) as $segment) {
        if ('' === $segment || '.' === $segment) {
            continue;
        }
        if ('..' === $segment) {
            array_pop($parts);
            continue;
        }
        $parts[] = $segment;
    }

    return implode('/', $parts);
}

/**
 * Extract body inner HTML and document title from an EPUB XHTML entry.
 *
 * @return array{title: string, html: string}
 */
function mwp_reads_extract_xhtml_section(ZipArchive $zip, string $entry_path, string $raw_xhtml): array
{
    $title     = '';
    $entry_dir = dirname($entry_path);
    if ('.' === $entry_dir) {
        $entry_dir = '';
    }

    $prev_errors = libxml_use_internal_errors(true);
    $dom         = new DOMDocument();
    $loaded      = $dom->loadHTML('<?xml encoding="utf-8" ?>' . $raw_xhtml, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
    libxml_clear_errors();
    libxml_use_internal_errors($prev_errors);

    if (!$loaded) {
        return ['title' => '', 'html' => ''];
    }

    $title_nodes = $dom->getElementsByTagName('title');
    if ($title_nodes->length > 0) {
        $title = trim((string) $title_nodes->item(0)?->textContent);
    }

    $body_nodes = $dom->getElementsByTagName('body');
    if ($body_nodes->length === 0) {
        return ['title' => $title, 'html' => ''];
    }

    $body = $body_nodes->item(0);
    if (!$body instanceof DOMElement) {
        return ['title' => $title, 'html' => ''];
    }

    foreach (['script', 'style', 'img', 'svg', 'figure'] as $tag_name) {
        $remove = [];
        foreach ($body->getElementsByTagName($tag_name) as $node) {
            $remove[] = $node;
        }
        foreach ($remove as $node) {
            $node->parentNode?->removeChild($node);
        }
    }

    $html = '';
    foreach ($body->childNodes as $child) {
        $html .= (string) $dom->saveHTML($child);
    }

    if ('' === $title) {
        foreach (['h1', 'h2'] as $heading_tag) {
            $headings = $body->getElementsByTagName($heading_tag);
            if ($headings->length > 0) {
                $title = trim((string) $headings->item(0)?->textContent);
                if ('' !== $title) {
                    break;
                }
            }
        }
    }

    return [
        'title' => $title,
        'html'  => trim($html),
    ];
}

/**
 * Parse an EPUB archive into ordered spine sections.
 *
 * @return array<int, array{id: string, href: string, title: string, html: string}>
 */
function mwp_reads_parse_epub_sections(string $epub_path): array
{
    if (!class_exists('ZipArchive') || '' === $epub_path || !is_readable($epub_path)) {
        return [];
    }

    $zip = new ZipArchive();
    if (true !== $zip->open($epub_path)) {
        return [];
    }

    $container_xml = $zip->getFromName('META-INF/container.xml');
    if (false === $container_xml) {
        $zip->close();
        return [];
    }

    $prev_errors = libxml_use_internal_errors(true);
    $container   = simplexml_load_string($container_xml, 'SimpleXMLElement', LIBXML_NONET);
    libxml_clear_errors();
    libxml_use_internal_errors($prev_errors);

    if (!$container) {
        $zip->close();
        return [];
    }

    $container->registerXPathNamespace('c', 'urn:oasis:names:tc:opendocument:xmlns:container');
    $rootfiles = $container->xpath('//c:rootfile/@full-path');
    $opf_path  = !empty($rootfiles) ? (string) $rootfiles[0] : '';
    if ('' === $opf_path) {
        $zip->close();
        return [];
    }

    $opf_xml = $zip->getFromName($opf_path);
    if (false === $opf_xml) {
        $zip->close();
        return [];
    }

    $prev_errors = libxml_use_internal_errors(true);
    $opf         = simplexml_load_string($opf_xml, 'SimpleXMLElement', LIBXML_NONET);
    libxml_clear_errors();
    libxml_use_internal_errors($prev_errors);

    if (!$opf) {
        $zip->close();
        return [];
    }

    $opf_dir = dirname($opf_path);
    if ('.' === $opf_dir) {
        $opf_dir = '';
    }

    $manifest = [];
    if (isset($opf->manifest->item)) {
        foreach ($opf->manifest->item as $item) {
            $id         = (string) ($item['id'] ?? '');
            $href       = (string) ($item['href'] ?? '');
            $media_type = (string) ($item['media-type'] ?? '');
            if ('' !== $id && '' !== $href) {
                $manifest[$id] = [
                    'href'       => $href,
                    'media-type' => $media_type,
                ];
            }
        }
    }

    $sections = [];
    if (isset($opf->spine->itemref)) {
        foreach ($opf->spine->itemref as $itemref) {
            if ('no' === (string) ($itemref['linear'] ?? '')) {
                continue;
            }
            $idref = (string) ($itemref['idref'] ?? '');
            if ('' === $idref || !isset($manifest[$idref])) {
                continue;
            }
            $entry = $manifest[$idref];
            if (!in_array($entry['media-type'], ['application/xhtml+xml', 'text/html'], true)) {
                continue;
            }

            $entry_path = mwp_reads_resolve_zip_path($opf_dir, $entry['href']);
            $raw_xhtml  = $zip->getFromName($entry_path);
            if (false === $raw_xhtml) {
                continue;
            }

            $parsed = mwp_reads_extract_xhtml_section($zip, $entry_path, $raw_xhtml);
            if ('' === $parsed['html'] || '' === trim(wp_strip_all_tags($parsed['html']))) {
                continue;
            }

            $sections[] = [
                'id'    => $idref,
                'href'  => $entry['href'],
                'title' => $parsed['title'],
                'html'  => $parsed['html'],
            ];
        }
    }

    $zip->close();
    return $sections;
}

/**
 * Fallback: build reader sections from published WordPress chapter posts (or book content).
 *
 * @return array<int, array{id: string, href: string, title: string, html: string}>
 */
function mwp_reads_fallback_book_sections(int $book_id): array
{
    $chapters = get_posts([
        'post_type'      => 'chapter',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'meta_key'       => '_mwp_chapter_book_id',
        'meta_value'     => $book_id,
        'orderby'        => ['menu_order' => 'ASC', 'ID' => 'ASC'],
    ]);

    $sections = [];
    foreach ($chapters as $chapter) {
        $content = (string) apply_filters('the_content', (string) $chapter->post_content);
        if ('' === trim($content)) {
            continue;
        }
        $title = (string) get_the_title($chapter);
        $sections[] = [
            'id'    => 'chapter-' . $chapter->ID,
            'href'  => '',
            'title' => $title,
            'html'  => '<h1>' . esc_html($title) . '</h1>' . $content,
        ];
    }

    if (!empty($sections)) {
        return $sections;
    }

    $book_content = (string) apply_filters('the_content', (string) get_post_field('post_content', $book_id));
    if ('' !== trim($book_content)) {
        $title = (string) get_the_title($book_id);
        $sections[] = [
            'id'    => 'book-' . $book_id,
            'href'  => '',
            'title' => $title,
            'html'  => '<h1>' . esc_html($title) . '</h1>' . $book_content,
        ];
    }

    return $sections;
}

add_action('rest_api_init', static function (): void {
    register_rest_route('mwp-reads/v1', '/book/(?P<id>\d+)/epub', [
        'methods'             => WP_REST_Server::READABLE,
        'permission_callback' => '__return_true',
        'callback'            => static function (WP_REST_Request $request) {
            $book_id = (int) $request->get_param('id');
            if ($book_id <= 0 || 'book' !== get_post_type($book_id) || 'publish' !== get_post_status($book_id)) {
                return new WP_Error('mwp_reads_book_not_found', 'Book not found.', ['status' => 404]);
            }

            $epub_id   = (int) get_post_meta($book_id, '_mwp_book_epub_id', true);
            $epub_path = $epub_id > 0 ? (string) get_attached_file($epub_id) : '';
            $mtime     = ('' !== $epub_path && file_exists($epub_path)) ? (int) filemtime($epub_path) : 0;
            $cache_key = sprintf('mwp_reads_epub_v2_%d_%d', $book_id, $mtime);

            $cached = get_transient($cache_key);
            if (is_array($cached) && !empty($cached['sections'])) {
                return rest_ensure_response($cached);
            }

            $source   = 'epub';
            $sections = '' !== $epub_path ? mwp_reads_parse_epub_sections($epub_path) : [];

            if (empty($sections)) {
                $source   = 'wordpress';
                $sections = mwp_reads_fallback_book_sections($book_id);
            }

            if (empty($sections)) {
                return new WP_Error('mwp_reads_empty_book', 'No readable content found for this book.', ['status' => 404]);
            }

            $payload = [
                'bookId'   => $book_id,
                'title'    => (string) get_the_title($book_id),
                'source'   => $source,
                'sections' => $sections,
            ];

            set_transient($cache_key, $payload, HOUR_IN_SECONDS);

            return rest_ensure_response($payload);
        },
    ]);
});

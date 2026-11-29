<?php

declare(strict_types=1);

namespace ModernPublishing\SvgSanitiser;

/**
 * WordPress hooks enabling sanitised SVG uploads and Media Library previews.
 */
final class Plugin
{
    public function __construct(private readonly Sanitiser $sanitiser)
    {
    }

    public function register(): void
    {
        add_filter('upload_mimes', [$this, 'allowSvgMime']);
        add_filter('wp_check_filetype_and_ext', [$this, 'verifySvgFiletype'], 10, 5);
        add_filter('wp_handle_upload_prefilter', [$this, 'sanitiseUpload']);
        add_filter('wp_prepare_attachment_for_js', [$this, 'prepareSvgAttachment'], 10, 3);
        add_action('admin_head', [$this, 'renderAdminPreviewStyles']);
    }

    /**
     * Allow image/svg+xml uploads for users who can upload files.
     *
     * @param array<string, string> $mimes
     * @return array<string, string>
     */
    public function allowSvgMime(array $mimes): array
    {
        if (current_user_can('upload_files')) {
            $mimes['svg'] = 'image/svg+xml';
        }

        return $mimes;
    }

    /**
     * Ensure WordPress recognises .svg files cleanly as image/svg+xml.
     *
     * @param array{ext: string|false, type: string|false, proper_filename: string|false} $data
     * @param array<string, string>|null $mimes
     * @return array{ext: string|false, type: string|false, proper_filename: string|false}
     */
    public function verifySvgFiletype(array $data, string $file, string $filename, ?array $mimes, string|false $realMime = false): array
    {
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        if ($ext !== 'svg') {
            return $data;
        }

        if (!current_user_can('upload_files')) {
            return $data;
        }

        return [
            'ext'             => 'svg',
            'type'            => 'image/svg+xml',
            'proper_filename' => $data['proper_filename'],
        ];
    }

    /**
     * Sanitise every uploaded SVG file before WordPress moves it into uploads/.
     *
     * @param array{name?: string, type?: string, tmp_name?: string, error?: int|string, size?: int} $file
     * @return array{name?: string, type?: string, tmp_name?: string, error?: int|string, size?: int}
     */
    public function sanitiseUpload(array $file): array
    {
        $ext = strtolower(pathinfo($file['name'] ?? '', PATHINFO_EXTENSION));
        $isSvgMime = ($file['type'] ?? '') === 'image/svg+xml';

        if ($ext !== 'svg' && !$isSvgMime) {
            return $file;
        }

        if (!current_user_can('upload_files')) {
            $file['error'] = 'You do not have permission to upload SVG files.';
            return $file;
        }

        $tmpPath = $file['tmp_name'] ?? '';
        if ($tmpPath === '' || !is_readable($tmpPath)) {
            $file['error'] = 'Uploaded SVG file could not be read for sanitisation.';
            return $file;
        }

        $raw = file_get_contents($tmpPath);
        if (!is_string($raw)) {
            $file['error'] = 'Uploaded SVG file could not be inspected.';
            return $file;
        }

        $clean = $this->sanitiser->sanitise($raw);
        if ($clean === null) {
            $file['error'] = 'SVG upload rejected: file is malformed or contains disallowed XML/script content.';
            return $file;
        }

        if (file_put_contents($tmpPath, $clean) === false) {
            $file['error'] = 'Failed to write sanitised SVG file.';
            return $file;
        }

        $file['size'] = strlen($clean);
        $file['type'] = 'image/svg+xml';

        return $file;
    }

    /**
     * Provide image dimensions and preview data for SVGs in the Media Library grid.
     *
     * @param array<string, mixed> $response
     * @param \WP_Post             $attachment
     * @param array<string, mixed>|false $meta
     * @return array<string, mixed>
     */
    public function prepareSvgAttachment(array $response, $attachment, $meta): array
    {
        if (($response['mime'] ?? '') !== 'image/svg+xml') {
            return $response;
        }

        $path = get_attached_file($attachment->ID);
        if (is_string($path) && is_readable($path)) {
            $svg = file_get_contents($path);
            if (is_string($svg)) {
                $dims = $this->sanitiser->extractDimensions($svg);
                if ($dims !== null) {
                    $response['width'] = $dims['width'];
                    $response['height'] = $dims['height'];
                    $response['sizes'] = [
                        'full' => [
                            'url'         => $response['url'],
                            'width'       => $dims['width'],
                            'height'      => $dims['height'],
                            'orientation' => $dims['width'] >= $dims['height'] ? 'landscape' : 'portrait',
                        ],
                    ];
                }
            }
        }

        return $response;
    }

    /**
     * Ensure SVG thumbnails render cleanly inside the WordPress Media Library.
     */
    public function renderAdminPreviewStyles(): void
    {
        echo '<style>.attachment-266x266, .thumbnail img[src$=".svg"], img[src$=".svg"].attachment-post-thumbnail { width: 100% !important; height: auto !important; }</style>';
    }
}

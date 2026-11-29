<?php
/**
 * Plugin Name: Modern Publishing SVG Sanitiser
 * Plugin URI:  https://modern-publishing.pro
 * Description: Enables SVG uploads in the WordPress Media Library with strict XML/DOM allowlist sanitisation against XSS and XXE.
 * Version:     0.7.0
 * Author:      Modern Publishing
 * Requires PHP: 8.2
 * License:     GPL-2.0-or-later
 *
 * @package ModernPublishing\SvgSanitiser
 */

declare(strict_types=1);

namespace ModernPublishing\SvgSanitiser;

if (!defined('ABSPATH')) {
    exit;
}

require_once __DIR__ . '/src/Sanitiser.php';
require_once __DIR__ . '/src/Plugin.php';

(new Plugin(new Sanitiser()))->register();

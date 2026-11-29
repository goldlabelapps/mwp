<?php

declare(strict_types=1);

namespace ModernPublishing\SvgSanitiser;

use DOMDocument;
use DOMElement;
use DOMNode;

/**
 * Strict allowlist SVG sanitiser protecting against XSS, XXE, and external fetches.
 */
final class Sanitiser
{
    /**
     * Permitted SVG element names (lowercase).
     *
     * @var array<string, true>
     */
    private const ALLOWED_TAGS = [
        'svg'                 => true,
        'g'                   => true,
        'defs'                => true,
        'title'               => true,
        'desc'                => true,
        'symbol'              => true,
        'use'                 => true,
        'path'                => true,
        'circle'              => true,
        'ellipse'             => true,
        'rect'                => true,
        'line'                => true,
        'polyline'            => true,
        'polygon'             => true,
        'text'                => true,
        'tspan'               => true,
        'lineargradient'      => true,
        'radialgradient'      => true,
        'stop'                => true,
        'clippath'            => true,
        'mask'                => true,
        'pattern'             => true,
        'filter'              => true,
        'fegaussianblur'      => true,
        'feoffset'            => true,
        'feblend'             => true,
        'fecolormatrix'       => true,
        'fecomponenttransfer' => true,
        'fecomposite'         => true,
        'fedropshadow'        => true,
        'feflood'             => true,
        'femerge'             => true,
        'femergenode'         => true,
    ];

    /**
     * Permitted SVG attribute names (lowercase).
     *
     * @var array<string, true>
     */
    private const ALLOWED_ATTRIBUTES = [
        'id'                  => true,
        'class'               => true,
        'xmlns'               => true,
        'xmlns:xlink'         => true,
        'version'             => true,
        'viewbox'             => true,
        'preserveaspectratio' => true,
        'width'               => true,
        'height'              => true,
        'x'                   => true,
        'y'                   => true,
        'x1'                  => true,
        'y1'                  => true,
        'x2'                  => true,
        'y2'                  => true,
        'cx'                  => true,
        'cy'                  => true,
        'r'                   => true,
        'rx'                  => true,
        'ry'                  => true,
        'dx'                  => true,
        'dy'                  => true,
        'd'                   => true,
        'points'              => true,
        'fill'                => true,
        'fill-opacity'        => true,
        'fill-rule'           => true,
        'stroke'              => true,
        'stroke-width'        => true,
        'stroke-linecap'      => true,
        'stroke-linejoin'     => true,
        'stroke-miterlimit'   => true,
        'stroke-dasharray'    => true,
        'stroke-dashoffset'   => true,
        'stroke-opacity'      => true,
        'opacity'             => true,
        'transform'           => true,
        'clip-path'           => true,
        'clip-rule'           => true,
        'mask'                => true,
        'filter'              => true,
        'offset'              => true,
        'stop-color'          => true,
        'stop-opacity'        => true,
        'gradientunits'       => true,
        'gradienttransform'   => true,
        'spreadmethod'        => true,
        'patternunits'        => true,
        'patterntransform'    => true,
        'font-family'         => true,
        'font-size'           => true,
        'font-weight'         => true,
        'font-style'          => true,
        'letter-spacing'      => true,
        'text-anchor'         => true,
        'dominant-baseline'   => true,
        'role'                => true,
        'aria-label'          => true,
        'aria-labelledby'     => true,
        'aria-hidden'         => true,
        'focusable'           => true,
        'href'                => true,
        'xlink:href'          => true,
        'stddeviation'        => true,
        'in'                  => true,
        'in2'                 => true,
        'result'              => true,
        'mode'                => true,
        'operator'            => true,
        'values'              => true,
        'type'                => true,
        'flood-color'         => true,
        'flood-opacity'       => true,
    ];

    /**
     * Sanitise raw SVG XML string.
     *
     * Returns clean UTF-8 SVG markup or null if the input is unsafe or malformed.
     */
    public function sanitise(string $raw): ?string
    {
        $trimmed = trim($raw);
        if ($trimmed === '') {
            return null;
        }

        // Reject DOCTYPE and ENTITY declarations outright to block XXE / entity expansion.
        if (preg_match('/<!\s*(DOCTYPE|ENTITY)\b/i', $trimmed) === 1) {
            return null;
        }

        // Strip non-XML processing instructions (such as xml-stylesheet).
        $cleaned = preg_replace('/<\?(?!xml\b)[\s\S]*?\?>/i', '', $trimmed);
        if (!is_string($cleaned) || $cleaned === '') {
            return null;
        }

        $previousErrors = libxml_use_internal_errors(true);
        $dom = new DOMDocument('1.0', 'UTF-8');
        $dom->resolveExternals = false;
        $dom->substituteEntities = false;

        $loaded = $dom->loadXML($cleaned, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
        libxml_clear_errors();
        libxml_use_internal_errors($previousErrors);

        if (!$loaded || !($dom->documentElement instanceof DOMElement)) {
            return null;
        }

        if (strtolower($dom->documentElement->localName) !== 'svg') {
            return null;
        }

        $this->cleanNode($dom->documentElement);

        $output = $dom->saveXML($dom->documentElement);
        if (!is_string($output) || trim($output) === '') {
            return null;
        }

        return $output;
    }

    /**
     * Extract width and height from an SVG string using width/height attributes or viewBox.
     *
     * @return array{width: int, height: int}|null
     */
    public function extractDimensions(string $svg): ?array
    {
        $previousErrors = libxml_use_internal_errors(true);
        $dom = new DOMDocument('1.0', 'UTF-8');
        $loaded = $dom->loadXML($svg, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
        libxml_clear_errors();
        libxml_use_internal_errors($previousErrors);

        if (!$loaded || !($dom->documentElement instanceof DOMElement)) {
            return null;
        }

        $root = $dom->documentElement;
        $width = (int) round((float) $root->getAttribute('width'));
        $height = (int) round((float) $root->getAttribute('height'));

        if ($width > 0 && $height > 0) {
            return ['width' => $width, 'height' => $height];
        }

        $viewBox = trim($root->getAttribute('viewBox'));
        if ($viewBox !== '') {
            $parts = preg_split('/[\s,]+/', $viewBox);
            if (is_array($parts) && count($parts) === 4) {
                $vbWidth = (int) round((float) $parts[2]);
                $vbHeight = (int) round((float) $parts[3]);
                if ($vbWidth > 0 && $vbHeight > 0) {
                    return ['width' => $vbWidth, 'height' => $vbHeight];
                }
            }
        }

        return null;
    }

    /**
     * Recursively prune disallowed elements, comments, processing instructions, and unsafe attributes.
     */
    private function cleanNode(DOMNode $node): void
    {
        if ($node instanceof DOMElement) {
            $this->cleanAttributes($node);
        }

        for ($i = $node->childNodes->length - 1; $i >= 0; $i--) {
            $child = $node->childNodes->item($i);
            if ($child === null) {
                continue;
            }

            if ($child->nodeType === XML_COMMENT_NODE || $child->nodeType === XML_PI_NODE) {
                $node->removeChild($child);
                continue;
            }

            if ($child instanceof DOMElement) {
                $tagName = strtolower($child->localName);
                if (!isset(self::ALLOWED_TAGS[$tagName])) {
                    $node->removeChild($child);
                    continue;
                }
                $this->cleanNode($child);
            }
        }
    }

    /**
     * Remove any disallowed or potentially dangerous attributes from an element.
     */
    private function cleanAttributes(DOMElement $element): void
    {
        if (!$element->hasAttributes()) {
            return;
        }

        $toRemove = [];

        foreach ($element->attributes as $attr) {
            $name = strtolower($attr->nodeName);
            $value = trim($attr->nodeValue ?? '');

            // Always strip event handlers.
            if (str_starts_with($name, 'on')) {
                $toRemove[] = $attr->nodeName;
                continue;
            }

            if (!isset(self::ALLOWED_ATTRIBUTES[$name])) {
                $toRemove[] = $attr->nodeName;
                continue;
            }

            // Permit only local fragment identifiers (#id) in href / xlink:href.
            if ($name === 'href' || $name === 'xlink:href') {
                if (!preg_match('/^#[A-Za-z_][A-Za-z0-9_.:-]*$/', $value)) {
                    $toRemove[] = $attr->nodeName;
                }
                continue;
            }

            // Permit url(#local-id) references only (no external URLs or javascript:/data:).
            if (preg_match('/\b(javascript|vbscript|data)\s*:/i', $value) === 1) {
                $toRemove[] = $attr->nodeName;
                continue;
            }

            if (stripos($value, 'url(') !== false && !preg_match('/^url\(\s*#[A-Za-z_][A-Za-z0-9_.:-]*\s*\)$/i', $value)) {
                $toRemove[] = $attr->nodeName;
                continue;
            }
        }

        foreach ($toRemove as $attrName) {
            $element->removeAttribute($attrName);
        }
    }
}

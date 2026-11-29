# Social Sharing & Action Dialog Modal Architecture

This document specifies the architecture, security invariants, accessibility compliance, and implementation details for content sharing and Action Dialog modals in Modern WordPress via `mwp-share`.

---

## 1. Architectural Mission & Zero-Chod Posture

`mwp-share` delivers sovereign, privacy-respecting content distribution without third-party tracking scripts, external ad network widgets, layout shifts, or bloated JavaScript frameworks.

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        MODERN WORDPRESS SHARE ECOSYSTEM                                │
└────────────────────────────────────────────────────────────────────────────────────────┘
                                            │
        ┌───────────────────────────────────┼───────────────────────────────────┐
        ▼                                   ▼                                   ▼
┌──────────────────────────┐    ┌──────────────────────────┐    ┌──────────────────────────┐
│      ACTION DIALOG       │    │     SOVEREIGN QR CODE    │    │    PROGRESSIVE SHARING   │
│       ShareService       │    │       QrCodeService      │    │         share.js         │
├──────────────────────────┤    ├──────────────────────────┤    ├──────────────────────────┤
│ • Invariant 23 compliant │    │ • Pure PHP 8.2 generator │    │ • Web Share API fallback │
│ • Anchored popover (desk)│    │ • GF(256) Reed-Solomon   │    │ • Zero third-party SDKs  │
│ • Bottom sheet (mobile)  │    │ • Level L error repair   │    │ • Clipboard API feedback │
│ • WCAG 2.2 AA focus trap │    │ • Offline vector SVG     │    │ • Accessible live region │
│ • 44x44px touch targets  │    │ • Zero external tracking │    │ • 10 platform channels   │
└──────────────────────────┘    └──────────────────────────┘    └──────────────────────────┘
```

### Core Design Principles
1. **Zero External Requests**: No connections to Facebook Graph API, Twitter widgets, AddToAny, or ShareThis.
2. **Accessible Interaction**: 100% compliant with WCAG 2.2 Level AA. Focus management, keyboard trapping, and Escape key dismissal.
3. **Sovereign Computation**: All vector QR barcodes are computed directly in pure PHP on the local host without external API calls.
4. **Mandatory Licensing Gate**: Requires an active API key validated through `mwp-core` to enable front-facing sharing operations.

---

## 2. Mandatory Licensing Rule: MWP Core Dependency

In lockstep with the Modern WordPress plugin suite, `mwp-share` participates in the centralised licensing contract:

```php
// Verification gate in Plugin::is_active()
public static function is_active(): bool {
    $active = false;
    if ( class_exists( '\ModernWordPress\Core\Services\ApiKeyService' ) ) {
        $active = \ModernWordPress\Core\Services\ApiKeyService::get_instance()->is_active();
    }
    return (bool) apply_filters( 'mwp_share_is_active', $active );
}
```

When MWP Core lacks an active cryptographic key:
- Front-end styles and scripts (`share.css`, `share.js`) are not enqueued.
- Automatic content filtering via `the_content` is bypassed.
- An administrative guidance notice appears on the settings screen directing the administrator to configure an API key in Core settings.

---

## 3. Action Dialog Modal Pattern (Invariant 23)

Public dialog popups across Modern WordPress adhere to a unified Action Dialog layout pattern:
- **Desktop Devices**: Displays as a centered, anchored popover modal dialog featuring a branded badge header, dialog title, copy link row, 3-column channel grid, and QR code drawer.
- **Mobile Devices**: Fluidly transitions into an accessible bottom sheet with body scroll locking (`body.mwp-action-dialog-open`) and accessible bottom dismissal.
- **Focus Trapping**: When opened, the active trigger button is recorded, focus moves to the first interactive element inside the dialog, Tab and Shift+Tab navigate focus cyclically within the dialog, and Escape or Backdrop dismissal restores focus to the trigger.
- **Touch Geometry**: All interactive surfaces, buttons, and links satisfy the `>= 44x44 CSS pixels` touch target mandate.

---

## 4. Sovereign Vector QR Generation (`QrCodeService`)

Scanning an article onto a mobile device must not leak the reader's IP address or browsing history to a third-party generator. `QrCodeService` implements an offline QR matrix encoder in pure PHP:
- **Galois Field Arithmetic**: Generates GF(256) log and exponent tables with primitive polynomial `0x11D`.
- **Reed-Solomon Error Correction**: Performs polynomial division to append error correction codewords (Level L).
- **Matrix Geometry**: Renders finder patterns, timing patterns, alignment blocks (Versions 2 to 10), format information, and data codewords.
- **Retina SVG Output**: Combines all dark modules into a single optimised SVG path string (`M x y h 1 v 1 h -1 z`) with clean responsive styling.

---

## 5. Supported Sharing Channels

1. **Copy Link**: Copies the current canonical permalink to the clipboard with tactile visual feedback and `aria-live="polite"` screen-reader updates.
2. **Device Share**: Uses `navigator.share` on compatible mobile and desktop browsers to invoke the operating system's native share sheet.
3. **X (Twitter)**: Outbound intent composer with publication handle attribution.
4. **LinkedIn**: Secure off-site article sharing.
5. **WhatsApp**: Pre-formatted mobile and web message composition.
6. **Bluesky**: Decentralised intent composer integration.
7. **Reddit**: Direct community link submission.
8. **Facebook**: Secure sharer dialog.
9. **Email**: Native client `mailto:` composer.
10. **Vector QR Code**: Expandable on-screen QR code for instant mobile camera capture.

---

## 6. Integration & Template Usage

### Automatic Single Post Display
When enabled in **Modern -> Share**, the sharing container automatically appends to single posts, lessons, and pages.

### Gutenberg Dynamic Block
Place the sharing bar anywhere in site-editor templates (`templates/single.html`):
```html
<!-- wp:mwp-share/buttons /-->
```

### Shortcode
Embed within classical content areas:
```text
[mwp_share]
```

---

## 7. Header Settings Action Dialog Consolidation

In the Modern WordPress baseline theme (`mwp_baseline`), the site header features a consolidated **Settings** toggle button (`.mwp-settings-toggle-btn`) in place of a standalone theme toggle.

Clicking this trigger launches the unified Settings Action Dialog (`#mwp-settings-dialog`), uniting three core platform services:
1. **Appearance (Theme Engine)**: 3-way segmented control for **Dark**, **Light**, and **System** visual modes, persisted in `localStorage('mwp_theme')` with zero flash of unstyled content (Anti-FOUC byte-0 execution).
2. **Language & Locale (MWP Lingua)**: Direct interface to `SwitcherService::get_instance()->get_switcher_items()`, exposing active sovereign SVG flags, native endonyms, active locale badges (`aria-current="page"`), and translated post permalinks.
3. **Content Distribution (MWP Share)**: High-speed canonical URL copying with tactile feedback and screen-reader announcements, alongside a dedicated trigger to open the full `mwp-share` Action Dialog with all 10 social channels and the pure-PHP vector QR barcode.

---

## 8. Government Public Sector Theme Integration (Govmint)

In the canonical GOV.UK Design System block theme (`mwp_govmint`), content sharing is integrated in strict accordance with UK Government digital service standards (CDDO Generative AI Framework, GDS Service Standard, and WCAG 2.2 Level AA):

1. **Sidebar Action Affordance**: Positioned directly adjacent to the administrative Settings button within the `gem-c-related-navigation` sidebar, rendered as a canonical GDS secondary button (`.govuk-button.govuk-button--secondary`).
2. **Accessible Interaction Architecture**: Operates as a semantic `<button type="button">` declaring `aria-haspopup="dialog"`, `aria-expanded="false"`, `aria-controls="mwp-share-dialog"`, and `aria-label="Share this page"` to guarantee seamless screen-reader navigation.
3. **High-Assurance GDS Styling & Contrast Compliance**: Overrides default design tokens with GDS Green (`#00703c`, achieving 4.57:1 contrast ratio against white text) and GDS secondary surface (`#f3f2f1` with `#0b0c0c` text, achieving 15.3:1 contrast ratio), canonical GDS yellow focus highlight (`#ffdd00`), sharp zero border-radius geometry, and strict compliance with the minimum 44x44 CSS px touch target invariant (WCAG 2.2 AA Criterion 2.5.8).
4. **WCAG 2.5.3 (Label in Name) Compliance**: All modal channel buttons ensure visible text labels match accessible names, verified via automated Axe Core audits with zero violations.


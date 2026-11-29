# Modern WordPress Share (`mwp-share`)

High-assurance social sharing and accessible Action Dialog modal engine for Modern WordPress.

---

## 1. Architecture Overview

`mwp-share` delivers sovereign, privacy-respecting content sharing without third-party tracking scripts, external API calls, or bloated client libraries.

```text
mwp-share/
├── composer.json               <-- Standalone package definition and PSR-4 mapping
├── mwp-share.php               <-- Plugin entrypoint, SPL fallback autoloader, lifecycle hooks
├── README.md                   <-- Technical specifications and operational runbook
├── assets/
│   ├── css/
│   │   ├── share.css           <-- Accessible Action Dialog modal, responsive bottom sheet
│   │   └── admin-share.css     <-- Admin settings styling
│   └── js/
│       └── share.js            <-- Vanilla ES controller: focus trap, Web Share API, clipboard
└── src/
    ├── Plugin.php              <-- Singleton orchestrator and licence gate
    ├── Admin/
    │   └── SettingsController.php <-- Settings screen under 'Modern' top-level menu
    └── Services/
        ├── SettingsService.php <-- Configuration storage, sanitisation, and caching
        ├── ShareService.php    <-- Channel registry, dialog rendering, and asset queue
        ├── QrCodeService.php   <-- Sovereign pure-PHP vector QR code generator
        └── BlockService.php    <-- Gutenberg dynamic block, shortcode, and content filter
```

---

## 2. Standards & Invariants

### High-Assurance Accessibility (WCAG 2.2 Level AA)
- **Action Dialog Pattern**: Responsive modal on desktop with smooth backdrop blur, branded badge header, keyboard focus trap, and Escape key dismissal; converts into a native bottom sheet on mobile devices.
- **Accessible Touch Targets**: All interactive triggers, channel buttons, and close controls satisfy the minimum dimension of 44x44 CSS pixels.
- **Live Regions**: Clipboard copy operations update screen-reader polite live regions (`aria-live="polite"`).
- **Reduced Motion**: All transitions and dialog keyframes honour `@media (prefers-reduced-motion: reduce)`.

### Government-Grade Privacy & Zero Trust
- **Zero Third-Party Trackers**: No external JavaScript tracking pixels or external SDKs (Facebook SDK, Twitter widgets, AddToAny, or ShareThis).
- **Sovereign QR Generation**: Pure PHP vector SVG QR code generation computed locally on the server without pinging external QR APIs.
- **Strict Output Escaping**: All URLs and post titles pass through contextual escaping (`esc_url`, `esc_attr`, `esc_html`).

### Strict British English Mandate
- Complies strictly with British English spelling across all options, code comments, and documentation.
- Zero em-dash characters throughout all documentation and user interfaces.

---

## 3. Channels Supported

1. **Copy Link**: Copies the canonical permalink directly to the system clipboard with tactile tick feedback.
2. **Device Share (Web Share API)**: Invokes the native mobile or desktop operating system share sheet when supported by the client browser.
3. **X (Twitter)**: Direct intent composer with custom handle attribution.
4. **LinkedIn**: Secure off-site article sharing.
5. **WhatsApp**: Pre-formatted mobile and web message composition.
6. **Bluesky**: Open social protocol composer integration.
7. **Reddit**: Direct link submission.
8. **Facebook**: Secure sharer endpoint.
9. **Email**: Native client `mailto:` composer.
10. **Vector QR Code**: Expandable offline SVG QR code for frictionless mobile scanning.

---

## 4. Usage & Integration

### Automatic Single Post Display
When enabled in **Modern -> Share**, the sharing bar automatically appends to single posts, lessons, and pages.

### Gutenberg Dynamic Block
Add the block anywhere in Full Site Editing templates (`templates/single.html`) or post content:
```html
<!-- wp:mwp-share/buttons /-->
```

### Shortcode
Embed within classical content areas or widget areas:
```text
[mwp_share]
```

### Programmatic Invocation
```php
<?php
use ModernWordPress\Share\Services\ShareService;

echo ShareService::get_instance()->render_share_bar( $post_id );
```

---

## 5. Administration & Settings

Navigate to **Modern -> Share** in the WordPress admin panel:
- Configure enabled channels.
- Configure automatic display positions (bottom, top, or both).
- Select enabled public post types (`post`, `lesson`, `page`).
- Customise button labels, dialog titles, and X/Twitter attribution handles.
- Toggle sovereign vector QR code generation.

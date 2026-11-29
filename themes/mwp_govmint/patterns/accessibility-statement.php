<?php
/**
 * Title: Accessibility Statement (GOV.UK Standard)
 * Slug: mwp_govmint/accessibility-statement
 * Categories: text
 * Description: Canonical UK Government Digital Service accessibility statement compliant with the Public Sector Bodies Regulations 2018.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

?>
<!-- wp:paragraph {"style":{"typography":{"fontSize":"1.25rem","lineHeight":"1.4"}},"textColor":"contrast"} -->
<p class="has-contrast-color has-text-color" style="font-size:1.25rem;line-height:1.4">This accessibility statement applies to Govmint, the UK Government Digital Service (GDS) reference implementation for Modern WordPress.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>This website is run by the Modern WordPress engineering laboratory team. We want as many people as possible to be able to use this website. For example, that means you should be able to:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list">
  <li>change colours, contrast levels, and fonts using browser or device settings</li>
  <li>zoom in up to 300% without the text spilling off the screen</li>
  <li>navigate most of the website using just a keyboard</li>
  <li>navigate most of the website using speech recognition software</li>
  <li>listen to most of the website using a screen reader, including the most recent versions of JAWS, NVDA, and VoiceOver</li>
</ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p>We've also made the website text as simple as possible to understand.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><a href="https://mcmw.abilitynet.org.uk/" target="_blank" rel="noopener noreferrer">AbilityNet</a> has advice on making your device easier to use if you have a disability.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">How accessible this website is</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>This website is fully compliant with the Web Content Accessibility Guidelines (WCAG) version 2.2 AA standard.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Our architectural and theme engineering invariants guarantee the following baseline capabilities:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list">
  <li><strong>High-visibility focus rings:</strong> All interactive elements implement canonical GDS focus indicators (3px solid transparent outline with yellow highlight and 4px black drop shadow). Focus outlines are never suppressed.</li>
  <li><strong>Landmark architecture &amp; skip links:</strong> Every template provides semantic HTML5 landmarks (<code>&lt;header role="banner"&gt;</code>, <code>&lt;nav aria-label="..."&gt;</code>, <code>&lt;main id="main-content"&gt;</code>, <code>&lt;footer role="contentinfo"&gt;</code>) and native skip links directing users straight to the main content area.</li>
  <li><strong>Fluid responsive typography &amp; reflow:</strong> Layouts adapt seamlessly from 320px to 1440px and beyond without horizontal scrolling or text clipping.</li>
  <li><strong>Colour contrast:</strong> All text maintains a contrast ratio exceeding 4.5:1 against page backgrounds, and interactive controls exceed 3:1 contrast against adjacent colours.</li>
  <li><strong>Touch targets:</strong> All interactive controls, navigation items, buttons, and links satisfy the minimum touch target dimension of 44 by 44 CSS pixels.</li>
  <li><strong>Reduced motion:</strong> All animations and transitions respect user preferences set via <code>prefers-reduced-motion: reduce</code>.</li>
</ul>
<!-- /wp:list -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"1rem","bottom":"1rem","left":"1.25rem","right":"1rem"},"margin":{"top":"1.5rem","bottom":"1.5rem"}},"border":{"left":{"color":"var(--wp--preset--color--border)","width":"10px"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="border-left-color:var(--wp--preset--color--border);border-left-width:10px;margin-top:1.5rem;margin-bottom:1.5rem;padding-top:1rem;padding-bottom:1rem;padding-left:1.25rem;padding-right:1rem">
  <!-- wp:paragraph {"style":{"typography":{"fontSize":"1.1875rem","lineHeight":"1.4"}},"textColor":"contrast"} -->
  <p class="has-contrast-color has-text-color" style="font-size:1.1875rem;line-height:1.4;margin:0">If you experience any barriers accessing content on this website, please report them so our engineering team can investigate and remediate promptly.</p>
  <!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Feedback and contact information</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>If you need information on this website in a different format like accessible PDF, large print, easy read, audio recording, or braille:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list">
  <li>email: <a href="mailto:accessibility@modern-wordpress.pro">accessibility@modern-wordpress.pro</a></li>
  <li>portal support: contact the administration team via the <a href="/account/">Account dashboard</a></li>
</ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p>We'll consider your request and get back to you within 5 working days.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Reporting accessibility problems with this website</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>We're always looking to improve the accessibility of this website. If you find any problems not listed on this page or think we're not meeting accessibility requirements, contact our accessibility lead at <a href="mailto:accessibility@modern-wordpress.pro">accessibility@modern-wordpress.pro</a> with details of the page URL and the issue encountered.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Enforcement procedure</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The Equality and Human Rights Commission (EHRC) is responsible for enforcing the Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018 (the 'accessibility regulations').</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>If you're not happy with how we respond to your complaint, <a href="https://www.equalityadvisoryservice.com/" target="_blank" rel="noopener noreferrer">contact the Equality Advisory and Support Service (EASS)</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>If you are in Northern Ireland, contact the <a href="https://www.equalityni.org/" target="_blank" rel="noopener noreferrer">Equality Commission for Northern Ireland (ECNI)</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Technical information about this website's accessibility</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The Modern WordPress project is committed to making its website accessible, in accordance with the Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Compliance status</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>This website is fully compliant with the <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">Web Content Accessibility Guidelines version 2.2</a> AA standard.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">How we tested this website</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>This website was last tested on 20 November 2026. The test was carried out internally by the Modern WordPress engineering pack.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>We used both automated tools and manual exploratory testing methods:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list">
  <li>automated browser testing using Playwright with Axe-core accessibility scanners</li>
  <li>static code analysis against WordPress Coding Standards and WCAG 2.2 AA rulesets</li>
  <li>manual keyboard-only navigation testing across all primary flows and interactive modals</li>
  <li>screen reader verification using VoiceOver on macOS and iOS, and NVDA on Windows</li>
  <li>device simulation tests across viewport dimensions from 320px to 2560px</li>
</ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p>We tested our core templates and pages, including the homepage, single guidance posts, category and tag archives, search results, and error pages.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Preparation of this accessibility statement</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>This statement was prepared on 20 November 2026. It was last reviewed on 20 November 2026.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"1rem","right":"1.25rem","bottom":"1rem","left":"1.25rem"},"margin":{"top":"2rem","bottom":"1rem"}},"border":{"left":{"color":"var(--wp--preset--color--primary)","width":"4px"}}},"backgroundColor":"surface-secondary"} -->
<div class="wp-block-group has-surface-secondary-background-color has-background" style="border-left-color:var(--wp--preset--color--primary);border-left-width:4px;padding:1rem 1.25rem;margin-top:2rem;margin-bottom:1rem">
  <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.925rem","lineHeight":"1.5"}}} -->
  <p style="font-size:0.925rem;line-height:1.5"><strong>Licensing &amp; Public Domain Attribution:</strong> This accessibility statement incorporates sample text and structural guidance from the UK Central Digital and Data Office (CDDO) sample accessibility statement published on GOV.UK, available under the <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0</a>.</p>
  <!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

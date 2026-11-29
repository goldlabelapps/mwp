<?php
/**
 * Title: Notification Banner (GOV.UK Standard)
 * Slug: mwp_govmint/notification-banner
 * Categories: featured, text
 * Description: Canonical GOV.UK notification banner with bold blue title bar and accessible content frame.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

?>
<!-- wp:group {"style":{"border":{"width":"5px","color":"var(--wp--preset--color--primary)"},"spacing":{"margin":{"top":"2rem","bottom":"2rem"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="border-color:var(--wp--preset--color--primary);border-width:5px;margin-top:2rem;margin-bottom:2rem">
  <!-- wp:group {"style":{"color":{"background":"var(--wp--preset--color--primary)","text":"#ffffff"},"spacing":{"padding":{"top":"0.5rem","bottom":"0.5rem","left":"1.25rem","right":"1.25rem"}}},"layout":{"type":"constrained"}} -->
  <div class="wp-block-group has-text-color has-background" style="background-color:var(--wp--preset--color--primary);color:#ffffff;padding-top:0.5rem;padding-bottom:0.5rem;padding-left:1.25rem;padding-right:1.25rem">
    <!-- wp:heading {"level":2,"style":{"typography":{"fontSize":"1rem","fontWeight":"700"}},"textColor":"base"} -->
    <h2 class="wp-block-heading has-base-color has-text-color" style="font-size:1rem;font-weight:700;margin:0">Important</h2>
    <!-- /wp:heading -->
  </div>
  <!-- /wp:group -->

  <!-- wp:group {"style":{"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.25rem","right":"1.25rem"}}},"layout":{"type":"constrained"}} -->
  <div class="wp-block-group" style="padding-top:1.25rem;padding-bottom:1.25rem;padding-left:1.25rem;padding-right:1.25rem">
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"1.1875rem","fontWeight":"700","lineHeight":"1.35"}},"textColor":"contrast"} -->
    <p class="has-contrast-color has-text-color" style="font-size:1.1875rem;font-weight:700;line-height:1.35;margin-bottom:0.5rem">Service Assessment Clearance: Beta Milestone Passed</p>
    <!-- /wp:paragraph -->
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"1rem","lineHeight":"1.45"}},"textColor":"contrast"} -->
    <p class="has-contrast-color has-text-color" style="font-size:1rem;line-height:1.45;margin:0">The Govmint reference architecture has been evaluated against the 14 points of the Government Digital Service Standard. Review the full assessment report in the guidance archives.</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:group -->
</div>
<!-- /wp:group -->

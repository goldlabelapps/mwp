<?php
/**
 * Title: Warning Text (GOV.UK Standard)
 * Slug: mwp_govmint/warning-text
 * Categories: featured, text
 * Description: Canonical GOV.UK warning text component featuring circular exclamation icon and high-contrast bold warning message.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

?>
<!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap","alignItems":"center"},"style":{"spacing":{"padding":{"top":"1rem","bottom":"1rem"},"margin":{"top":"1.5rem","bottom":"1.5rem"},"blockGap":"1rem"}}} -->
<div class="wp-block-group" style="display:flex;align-items:center;margin-top:1.5rem;margin-bottom:1.5rem;padding-top:1rem;padding-bottom:1rem">
  <!-- wp:html -->
  <span style="display:inline-flex;align-items:center;justify-content:center;width:35px;height:35px;min-width:35px;border-radius:50%;background-color:#0b0c0c;color:#ffffff;font-size:1.5rem;font-weight:700;line-height:1" aria-hidden="true">!</span>
  <!-- /wp:html -->
  <!-- wp:paragraph {"style":{"typography":{"fontSize":"1.1875rem","fontWeight":"700","lineHeight":"1.35"}},"textColor":"contrast"} -->
  <p class="has-contrast-color has-text-color" style="font-size:1.1875rem;font-weight:700;line-height:1.35;margin:0"><strong style="clip:rect(0 0 0 0);clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px">Warning: </strong>Deploying unaudited third-party WordPress plugins to public sector production environments breaches the Technology Code of Practice.</p>
  <!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<?php
/**
 * Title: Inset Text (GOV.UK Standard)
 * Slug: mwp_govmint/callout-box
 * Categories: featured, text
 * Description: Canonical GOV.UK inset text component with 10px solid border and high-contrast typography.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

?>
<!-- wp:group {"style":{"spacing":{"padding":{"top":"1rem","bottom":"1rem","left":"1.25rem","right":"1rem"},"margin":{"top":"1.5rem","bottom":"1.5rem"}},"border":{"left":{"color":"var(--wp--preset--color--border)","width":"10px"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="border-left-color:var(--wp--preset--color--border);border-left-width:10px;margin-top:1.5rem;margin-bottom:1.5rem;padding-top:1rem;padding-bottom:1rem;padding-left:1.25rem;padding-right:1rem">
  <!-- wp:paragraph {"style":{"typography":{"fontSize":"1.1875rem","lineHeight":"1.4"}},"textColor":"contrast"} -->
  <p class="has-contrast-color has-text-color" style="font-size:1.1875rem;line-height:1.4;margin:0">It can take up to 8 weeks to complete a digital service standard assessment. You can prepare by conducting user research and auditing code against WCAG 2.2 Level AA.</p>
  <!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

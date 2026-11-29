<?php
/**
 * Title: Code Terminal Window
 * Slug: mwp_govmint/code-terminal
 * Categories: featured, code
 * Description: Terminal window container with window controls, header metadata, and preformatted command line.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

?>
<!-- wp:group {"style":{"spacing":{"padding":{"top":"1rem","bottom":"1.25rem","left":"1.5rem","right":"1.5rem"},"margin":{"top":"2rem","bottom":"2rem"}},"border":{"width":"1px","color":"var(--wp--preset--color--border)","radius":"8px"},"color":{"background":"var(--wp--preset--color--code-dark)"}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;background-color:var(--wp--preset--color--code-dark);margin-top:2rem;margin-bottom:2rem;padding-top:1rem;padding-bottom:1.25rem;padding-left:1.5rem;padding-right:1.5rem">
  <!-- wp:group {"layout":{"type":"flex","justifyContent":"space-between","alignItems":"center"},"style":{"spacing":{"margin":{"bottom":"0.75rem"}}}} -->
  <div class="wp-block-group" style="margin-bottom:0.75rem">
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.75rem","fontFamily":"var(--wp--preset--font-family--system-mono)"}},"textColor":"secondary"} -->
    <p class="has-secondary-color has-text-color" style="font-size:0.75rem;font-family:var(--wp--preset--font-family--system-mono);margin:0">bash // container runtime</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:group -->
  <!-- wp:code {"style":{"color":{"text":"#f8fafc"}}} -->
  <pre class="wp-block-code has-text-color" style="color:#f8fafc;margin:0;padding:0;background:transparent"><code>make audit &amp;&amp; composer run lint &amp;&amp; composer test</code></pre>
  <!-- /wp:code -->
</div>
<!-- /wp:group -->

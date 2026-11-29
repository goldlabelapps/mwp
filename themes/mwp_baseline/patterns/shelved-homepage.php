<?php
/**
 * Title: Shelved Homepage (Legacy Baseline)
 * Slug: mwp-baseline/shelved-homepage
 * Categories: featured, pages
 * Description: Preserved snapshot of the initial Modern WordPress baseline homepage containing Query Loop Blog and Dynamic Specifications Grid.
 *
 * @package ModernWordPress\Baseline
 */

declare(strict_types=1);
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hero-glow-container hero-glow-container--viewport","layout":{"type":"constrained"},"style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"2rem","right":"2rem"}}}} -->
<section class="wp-block-group alignfull hero-glow-container hero-glow-container--viewport" style="padding-top:0;padding-right:2rem;padding-bottom:0;padding-left:2rem">
  <!-- wp:group {"align":"wide","layout":{"type":"constrained","contentSize":"920px"},"style":{"spacing":{"blockGap":"1rem"}}} -->
  <div class="wp-block-group alignwide">

    <!-- Hero Headline (Site Tagline) -->
    <!-- wp:site-tagline {"textAlign":"center","level":2,"style":{"typography":{"fontSize":"var:preset|font-size|4x-large","fontWeight":"400","lineHeight":"1.1","letterSpacing":"-0.035em"},"spacing":{"margin":{"top":"2rem","bottom":"2rem"}}}} /-->


  </div>
  <!-- /wp:group -->
</section>
<!-- /wp:group -->

<!-- wp:group {"tagName":"section","align":"wide","anchor":"blog-posts","layout":{"type":"constrained"},"style":{"spacing":{"padding":{"top":"3rem","bottom":"2rem","left":"2rem","right":"2rem"}}}} -->
<section id="blog-posts" class="wp-block-group alignwide" style="padding-top:3rem;padding-right:2rem;padding-bottom:2rem;padding-left:2rem">

  <!-- Query Loop: 4 Latest Posts -->
  <!-- wp:query {"queryId":2,"query":{"perPage":4,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","author":"","search":"","exclude":[],"sticky":"","inherit":false}} -->
  <div class="wp-block-query">
    <!-- wp:post-template {"layout":{"type":"default"}} -->
      <!-- wp:group {"className":"antigravity-card antigravity-card--full-width","layout":{"type":"default"},"style":{"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.75rem","right":"1.75rem"},"margin":{"bottom":"1.25rem"}}}} -->
      <div class="wp-block-group antigravity-card antigravity-card--full-width" style="margin-bottom:1.25rem;padding-top:1.25rem;padding-right:1.75rem;padding-bottom:1.25rem;padding-left:1.75rem">
        <!-- wp:group {"className":"antigravity-card__content","layout":{"type":"default"}} -->
        <div class="wp-block-group antigravity-card__content">
          <!-- wp:post-title {"isLink":true,"level":3,"style":{"typography":{"fontSize":"1.5rem","fontWeight":"400","lineHeight":"1.25"},"spacing":{"margin":{"top":"0","bottom":"0.25rem"}}}} /-->

          <!-- wp:post-date {"format":"jS F Y","textAlign":"left","style":{"typography":{"fontSize":"0.75rem"},"color":{"text":"var:preset|color|muted"},"spacing":{"margin":{"top":"0","bottom":"0.15rem"}}}} /-->

          <!-- wp:post-terms {"term":"category","style":{"typography":{"fontSize":"0.75rem","fontWeight":"600","textTransform":"uppercase"},"spacing":{"margin":{"top":"0","bottom":"0.15rem"}}}} /-->

          <!-- wp:post-terms {"term":"post_tag","style":{"typography":{"fontSize":"0.75rem"},"color":{"text":"var:preset|color|muted"},"spacing":{"margin":{"top":"0","bottom":"0.35rem"}}}} /-->
        </div>
        <!-- /wp:group -->

        <!-- wp:post-featured-image {"isLink":true,"className":"antigravity-card__media"} /-->
      </div>
      <!-- /wp:group -->
    <!-- /wp:post-template -->

    <!-- wp:query-no-results -->
      <!-- wp:paragraph {"style":{"color":{"text":"var:preset|color|contrast-secondary"}}} -->
      <p style="color:var(--wp--preset--color--contrast-secondary)">No published blog posts discovered.</p>
      <!-- /wp:paragraph -->
    <!-- /wp:query-no-results -->
  </div>
  <!-- /wp:query -->

  <!-- Centered Link to /blog -->
  <!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"2rem"}}}} -->
  <div class="wp-block-buttons" style="margin-top:2rem">
    <!-- wp:button -->
    <div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/blog">All</a></div>
    <!-- /wp:button -->
  </div>
  <!-- /wp:buttons -->
</section>
<!-- /wp:group -->

<!-- wp:mwp-baseline/random-pages /-->

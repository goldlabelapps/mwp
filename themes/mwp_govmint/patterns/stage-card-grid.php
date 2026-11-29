<?php
/**
 * Title: Stage Card Grid
 * Slug: mwp_govmint/stage-card-grid
 * Categories: featured, layout
 * Description: Responsive 5-column grid showcasing curriculum stages with accessible focus indicators, subtle borders, and semantic headings.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

?>
<!-- wp:columns {"align":"wide","style":{"spacing":{"margin":{"top":"2rem"}}}} -->
<div class="wp-block-columns alignwide" style="margin-top:2rem">
  <!-- wp:column {"style":{"border":{"width":"1px","color":"var(--wp--preset--color--border)","radius":"8px"},"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.25rem","right":"1.25rem"}},"color":{"background":"var(--wp--preset--color--muted-surface)"}}} -->
  <div class="wp-block-column" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;background-color:var(--wp--preset--color--muted-surface);padding:1.25rem">
    <!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1rem","textTransform":"uppercase","letterSpacing":"0.05em"}},"textColor":"primary"} -->
    <h3 class="has-primary-color has-text-color" style="font-size:1rem;text-transform:uppercase;letter-spacing:0.05em"><a href="/category/stage-1-fundamentals/">Stage 1: Fundamentals</a></h3>
    <!-- /wp:heading -->
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.85rem"}},"textColor":"secondary"} -->
    <p class="has-secondary-color has-text-color" style="font-size:0.85rem">Core request lifecycle, database schemas, and runtime isolation.</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:column -->

  <!-- wp:column {"style":{"border":{"width":"1px","color":"var(--wp--preset--color--border)","radius":"8px"},"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.25rem","right":"1.25rem"}},"color":{"background":"var(--wp--preset--color--muted-surface)"}}} -->
  <div class="wp-block-column" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;background-color:var(--wp--preset--color--muted-surface);padding:1.25rem">
    <!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1rem","textTransform":"uppercase","letterSpacing":"0.05em"}},"textColor":"primary"} -->
    <h3 class="has-primary-color has-text-color" style="font-size:1rem;text-transform:uppercase;letter-spacing:0.05em"><a href="/category/stage-2-modern-php/">Stage 2: Modern PHP</a></h3>
    <!-- /wp:heading -->
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.85rem"}},"textColor":"secondary"} -->
    <p class="has-secondary-color has-text-color" style="font-size:0.85rem">Strict typing, Composer PSR-4, and modular architecture.</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:column -->

  <!-- wp:column {"style":{"border":{"width":"1px","color":"var(--wp--preset--color--border)","radius":"8px"},"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.25rem","right":"1.25rem"}},"color":{"background":"var(--wp--preset--color--muted-surface)"}}} -->
  <div class="wp-block-column" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;background-color:var(--wp--preset--color--muted-surface);padding:1.25rem">
    <!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1rem","textTransform":"uppercase","letterSpacing":"0.05em"}},"textColor":"primary"} -->
    <h3 class="has-primary-color has-text-color" style="font-size:1rem;text-transform:uppercase;letter-spacing:0.05em"><a href="/category/stage-3-theme-development/">Stage 3: Themes</a></h3>
    <!-- /wp:heading -->
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.85rem"}},"textColor":"secondary"} -->
    <p class="has-secondary-color has-text-color" style="font-size:0.85rem">Full Site Editing, theme.json v3 tokens, and HTML templates.</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:column -->

  <!-- wp:column {"style":{"border":{"width":"1px","color":"var(--wp--preset--color--border)","radius":"8px"},"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.25rem","right":"1.25rem"}},"color":{"background":"var(--wp--preset--color--muted-surface)"}}} -->
  <div class="wp-block-column" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;background-color:var(--wp--preset--color--muted-surface);padding:1.25rem">
    <!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1rem","textTransform":"uppercase","letterSpacing":"0.05em"}},"textColor":"primary"} -->
    <h3 class="has-primary-color has-text-color" style="font-size:1rem;text-transform:uppercase;letter-spacing:0.05em"><a href="/category/stage-4-plugin-development/">Stage 4: Plugins</a></h3>
    <!-- /wp:heading -->
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.85rem"}},"textColor":"secondary"} -->
    <p class="has-secondary-color has-text-color" style="font-size:0.85rem">CPTs, Block Bindings API, REST routes, and nonces.</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:column -->

  <!-- wp:column {"style":{"border":{"width":"1px","color":"var(--wp--preset--color--border)","radius":"8px"},"spacing":{"padding":{"top":"1.25rem","bottom":"1.25rem","left":"1.25rem","right":"1.25rem"}},"color":{"background":"var(--wp--preset--color--muted-surface)"}}} -->
  <div class="wp-block-column" style="border-color:var(--wp--preset--color--border);border-width:1px;border-radius:8px;background-color:var(--wp--preset--color--muted-surface);padding:1.25rem">
    <!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1rem","textTransform":"uppercase","letterSpacing":"0.05em"}},"textColor":"primary"} -->
    <h3 class="has-primary-color has-text-color" style="font-size:1rem;text-transform:uppercase;letter-spacing:0.05em"><a href="/category/stage-5-production-engineering/">Stage 5: Production</a></h3>
    <!-- /wp:heading -->
    <!-- wp:paragraph {"style":{"typography":{"fontSize":"0.85rem"}},"textColor":"secondary"} -->
    <p class="has-secondary-color has-text-color" style="font-size:0.85rem">Zero Trust audits, GitHub Actions CI/CD, and Caddy SSL.</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:column -->
</div>
<!-- /wp:columns -->

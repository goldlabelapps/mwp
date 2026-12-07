<?php
/**
 * Tag archive template for /tag/{slug}/ matching the author profile layout.
 */

global $wp_query;

$term        = get_queried_object();
$tag_name    = ($term instanceof WP_Term) ? $term->name : single_tag_title('', false);
$tag_desc    = ($term instanceof WP_Term) ? trim(wp_strip_all_tags((string) term_description($term))) : '';
$total_count = isset($wp_query->found_posts) ? (int) $wp_query->found_posts : 0;
$posts       = is_array($wp_query->posts ?? null) ? $wp_query->posts : [];

$header_html = do_blocks('<!-- wp:template-part {"slug":"header","tagName":"div"} /-->');
$footer_html = do_blocks('<!-- wp:template-part {"slug":"footer","tagName":"div"} /-->');
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div class="wp-site-blocks">
  <?php echo $header_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>

  <main id="main-content" tabindex="-1">
    <div class="reads-single-wrap">
      <div>
        <section class="reads-panel" aria-label="Tag overview">
          <h1 class="reads-book-hero__title" style="margin-bottom:0.35rem;"><?php echo esc_html($tag_name); ?></h1>
          <?php if ('' !== $tag_desc) : ?>
            <p style="margin:0 0 0.5rem;color:#59524C;font-size:0.9375rem;"><?php echo esc_html($tag_desc); ?></p>
          <?php endif; ?>
          <p style="margin:0;font-size:0.8125rem;color:#59524C;">
            <strong><?php echo (int) $total_count; ?></strong> <?php echo 1 === $total_count ? 'title' : 'titles'; ?> tagged
          </p>
        </section>

        <section class="reads-panel" aria-label="Tagged with <?php echo esc_attr($tag_name); ?>">
          <h2 class="reads-section-title">Tagged &ldquo;<?php echo esc_html($tag_name); ?>&rdquo;</h2>
          <?php if (empty($posts)) : ?>
            <p style="margin:0;color:#59524C;">No books or articles found for this tag yet.</p>
          <?php else : ?>
            <?php foreach ($posts as $item) :
                $is_book  = ('book' === $item->post_type);
                $cover    = get_the_post_thumbnail_url($item->ID, 'medium') ?: ($is_book ? mwp_reads_asset_url('images/older_avatar.jpg') : '');
                $subtitle = $is_book ? (string) get_post_meta($item->ID, '_mwp_book_subtitle', true) : trim(wp_strip_all_tags((string) get_the_excerpt($item)));
                $author   = $is_book ? (string) get_post_meta($item->ID, '_mwp_book_author', true) : get_the_author_meta('display_name', (int) $item->post_author);
                $year     = $is_book
                    ? ((string) get_post_meta($item->ID, '_mwp_book_year', true) ?: get_the_date('Y', $item))
                    : get_the_date('', $item);
                $meta_parts = array_filter([
                    '' !== $author ? 'by ' . $author : '',
                    $year,
                ]);
                $item_url = get_permalink($item->ID);
                ?>
              <a class="reads-book-card" href="<?php echo esc_url($item_url); ?>">
                <div class="reads-update__body reads-book-card__body">
                  <?php if ('' !== $cover) : ?>
                    <img class="reads-update__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($item->post_title . ' cover'); ?>" loading="lazy" />
                  <?php endif; ?>
                  <div style="flex:1;min-width:0;">
                    <span class="reads-update__book-title reads-book-card__title"><?php echo esc_html($item->post_title); ?></span>
                    <?php if ('' !== $subtitle) : ?>
                      <p style="margin:0.25rem 0 0.5rem;color:#59524C;font-size:0.875rem;"><?php echo esc_html($subtitle); ?></p>
                    <?php endif; ?>
                    <?php if (!empty($meta_parts)) : ?>
                      <p style="margin:0;font-size:0.8125rem;color:#59524C;"><?php echo esc_html(implode(' · ', $meta_parts)); ?></p>
                    <?php endif; ?>
                  </div>
                </div>
              </a>
            <?php endforeach; ?>

            <?php if (($wp_query->max_num_pages ?? 1) > 1) : ?>
              <nav class="reads-pagination" aria-label="Tag archive pagination" style="margin-top:1.25rem;display:flex;gap:0.75rem;justify-content:space-between;align-items:center;font-size:0.875rem;">
                <?php
                echo paginate_links([
                    'prev_text' => '&larr; Previous',
                    'next_text' => 'Next &rarr;',
                ]); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
                ?>
              </nav>
            <?php endif; ?>
          <?php endif; ?>
        </section>
      </div>

      <?php echo do_shortcode('[mwp_reads_sidebar_ads]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
    </div>
  </main>

  <?php echo $footer_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
<?php wp_footer(); ?>
</body>
</html>

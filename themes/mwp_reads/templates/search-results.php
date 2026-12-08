<?php
/**
 * Search results template matching the tag archive and author profile layout.
 */

global $wp_query;

$search_query = trim((string) get_search_query(false));
$total_count  = isset($wp_query->found_posts) ? (int) $wp_query->found_posts : 0;
$posts        = is_array($wp_query->posts ?? null) ? $wp_query->posts : [];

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
        <section class="reads-panel" aria-label="Search summary">
          <h1 class="reads-book-hero__title" style="margin-bottom:0.35rem;">
            <?php if ('' !== $search_query) : ?>
              Search: &ldquo;<?php echo esc_html($search_query); ?>&rdquo;
            <?php else : ?>
              Search
            <?php endif; ?>
          </h1>
          <p style="margin:0;font-size:0.8125rem;color:#59524C;">
            <strong><?php echo (int) $total_count; ?></strong> <?php echo 1 === $total_count ? 'result' : 'results'; ?> found
          </p>
        </section>

        <section class="reads-panel" aria-label="Search results">
          <h2 class="reads-section-title">
            <?php if ('' !== $search_query) : ?>
              Results for &ldquo;<?php echo esc_html($search_query); ?>&rdquo;
            <?php else : ?>
              Results
            <?php endif; ?>
          </h2>
          <?php if (empty($posts)) : ?>
            <p style="margin:0;color:#59524C;">No books, chapters, or articles matched your search. Try another keyword.</p>
          <?php else : ?>
            <?php foreach ($posts as $item) :
                $post_type  = (string) $item->post_type;
                $is_book    = ('book' === $post_type);
                $is_chapter = ('chapter' === $post_type);
                $book_id    = $is_chapter ? (int) get_post_meta($item->ID, '_mwp_chapter_book_id', true) : 0;

                $cover = get_the_post_thumbnail_url($item->ID, 'medium');
                if (!$cover && $is_chapter && $book_id > 0) {
                    $cover = get_the_post_thumbnail_url($book_id, 'medium');
                }
                if (!$cover && ($is_book || $is_chapter)) {
                    $cover = mwp_reads_asset_url('images/older_avatar.jpg');
                }

                if ($is_book) {
                    $subtitle = (string) get_post_meta($item->ID, '_mwp_book_subtitle', true);
                    $author   = (string) get_post_meta($item->ID, '_mwp_book_author', true);
                    $year     = (string) get_post_meta($item->ID, '_mwp_book_year', true) ?: get_the_date('Y', $item);
                } elseif ($is_chapter) {
                    $subtitle = (string) get_post_meta($item->ID, '_mwp_chapter_subheader', true);
                    if ('' === $subtitle) {
                        $subtitle = trim(wp_strip_all_tags((string) get_the_excerpt($item)));
                    }
                    $author = $book_id > 0 ? (string) get_post_meta($book_id, '_mwp_book_author', true) : '';
                    $year   = $book_id > 0 ? get_the_title($book_id) : get_the_date('', $item);
                } else {
                    $subtitle = trim(wp_strip_all_tags((string) get_the_excerpt($item)));
                    $author   = get_the_author_meta('display_name', (int) $item->post_author);
                    $year     = get_the_date('', $item);
                }

                $meta_parts = array_filter([
                    '' !== $author ? 'by ' . $author : '',
                    $year,
                ]);
                $item_url = get_permalink($item->ID);
                ?>
              <a class="reads-book-card" href="<?php echo esc_url($item_url); ?>">
                <div class="reads-update__body reads-book-card__body">
                  <?php if ($cover) : ?>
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
              <nav class="reads-pagination" aria-label="Search results pagination" style="margin-top:1.25rem;display:flex;gap:0.75rem;justify-content:space-between;align-items:center;font-size:0.875rem;">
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

<?php
/**
 * Author profile template for /authors/{slug}/.
 */

$author_slug = (string) get_query_var('mwp_author_slug');
$profile     = mwp_reads_author_profile($author_slug);
$book_count  = count($profile['books']);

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
        <section class="reads-panel" aria-label="Author profile">
          <div style="display:flex;gap:1.25rem;align-items:center;flex-wrap:wrap;">
            <img
              src="<?php echo esc_url($profile['avatar']); ?>"
              alt="<?php echo esc_attr($profile['name'] . ' avatar'); ?>"
              style="width:88px;height:88px;border-radius:50%;object-fit:cover;border:2px solid #E2DDD5;flex-shrink:0;"
            />
            <div style="flex:1;min-width:220px;">
              <h1 class="reads-book-hero__title" style="margin-bottom:0.35rem;"><?php echo esc_html($profile['name']); ?></h1>
              <p style="margin:0 0 0.5rem;color:#59524C;font-size:0.9375rem;"><?php echo esc_html($profile['bio']); ?></p>
              <p style="margin:0;font-size:0.8125rem;color:#59524C;">
                <strong><?php echo (int) $book_count; ?></strong> <?php echo 1 === $book_count ? 'book' : 'books'; ?> published
              </p>
            </div>
          </div>
        </section>

        <section class="reads-panel" aria-label="Books by <?php echo esc_attr($profile['name']); ?>">
          <h2 class="reads-section-title">Books by <?php echo esc_html($profile['name']); ?></h2>
          <?php if (empty($profile['books'])) : ?>
            <p style="margin:0;color:#59524C;">No books found for this author yet.</p>
          <?php else : ?>
            <?php foreach ($profile['books'] as $book) :
                $cover    = get_the_post_thumbnail_url($book->ID, 'medium') ?: mwp_reads_asset_url('images/older_avatar.jpg');
                $subtitle = (string) get_post_meta($book->ID, '_mwp_book_subtitle', true);
                $year     = (string) get_post_meta($book->ID, '_mwp_book_year', true) ?: get_the_date('Y', $book);
                $book_url = get_permalink($book->ID);
                ?>
              <article class="reads-update" style="margin-bottom:1rem;">
                <div class="reads-update__body">
                  <a href="<?php echo esc_url($book_url); ?>">
                    <img class="reads-update__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($book->post_title . ' cover'); ?>" loading="lazy" />
                  </a>
                  <div style="flex:1;min-width:0;">
                    <a class="reads-update__book-title" href="<?php echo esc_url($book_url); ?>"><?php echo esc_html($book->post_title); ?></a>
                    <?php if ('' !== $subtitle) : ?>
                      <p style="margin:0.25rem 0 0.5rem;color:#59524C;font-size:0.875rem;"><?php echo esc_html($subtitle); ?></p>
                    <?php endif; ?>
                    <p style="margin:0 0 0.75rem;font-size:0.8125rem;color:#59524C;"><?php echo esc_html($year); ?></p>
                    <a class="reads-btn reads-btn--primary" href="<?php echo esc_url($book_url); ?>">Read Book</a>
                  </div>
                </div>
              </article>
            <?php endforeach; ?>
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

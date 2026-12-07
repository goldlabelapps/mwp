<?php
/**
 * Community Reviews Component
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Render the Community Reviews section for a book detail page.
 */
function mwp_reads_community_reviews_html(): string {
    $reviews = [
        [
            'name'   => 'Bez',
            'avatar' => mwp_reads_asset_url('images/bez.jpg'),
            'rating' => 5,
            'date'   => '3 days ago',
            'text'   => 'Brisk, opinionated, and grounded in real-world practice. Every chapter earns its keep without filler.',
        ],
        [
            'name'   => 'Simon Little',
            'avatar' => mwp_reads_asset_url('images/simon_little.png'),
            'rating' => 5,
            'date'   => '1 week ago',
            'text'   => 'Shared this with two colleagues on Monday morning. The structure makes it easy to dip straight into the sections you need.',
        ],
        [
            'name'   => 'Wei Zang',
            'avatar' => mwp_reads_asset_url('images/伟张-(Wei-Zang).jpg'),
            'rating' => 4,
            'date'   => '2 weeks ago',
            'text'   => 'Solid technical clarity and refreshingly direct prose. Worth keeping on the reference shelf.',
        ],
    ];

    ob_start();
    ?>
    <section id="reviews" class="reads-panel" aria-label="Community reviews">
      <h2 class="reads-section-title">Community Reviews</h2>
      <?php foreach ($reviews as $review) : ?>
        <article style="padding:0.85rem 0;border-bottom:1px solid #EFECE4;">
          <div style="display:flex;align-items:center;gap:0.65rem;margin-bottom:0.45rem;">
            <img class="reads-author-row__avatar" src="<?php echo esc_url($review['avatar']); ?>" alt="<?php echo esc_attr($review['name'] . ' avatar'); ?>" loading="lazy" />
            <div>
              <strong><?php echo esc_html($review['name']); ?></strong>
              <span style="font-size:0.75rem;color:#59524C;margin-left:0.4rem;"><?php echo esc_html($review['date']); ?></span>
              <div><?php echo mwp_reads_stars_html($review['rating']); ?></div>
            </div>
          </div>
          <p style="margin:0;font-size:0.9375rem;line-height:1.55;"><?php echo esc_html($review['text']); ?></p>
        </article>
      <?php endforeach; ?>
    </section>
    <?php
    return (string) ob_get_clean();
}

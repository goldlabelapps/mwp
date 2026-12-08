<?php
/**
 * Reads Theme Functions & Community Components
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

define('MWP_READS_VERSION', '1.0.6');

require_once __DIR__ . '/inc/community-reviews.php';
require_once __DIR__ . '/inc/reading-challenge.php';
require_once __DIR__ . '/inc/reader-poll.php';
require_once __DIR__ . '/inc/epub-reader.php';
require_once __DIR__ . '/inc/book-pwa.php';

/**
 * Resolve a theme asset URL with safe encoding for non-ASCII filenames.
 */
function mwp_reads_asset_url(string $filename): string {
    $segments = array_map('rawurlencode', explode('/', ltrim($filename, '/')));
    return get_theme_file_uri('assets/' . implode('/', $segments));
}

/**
 * Theme setup.
 */
add_action('after_setup_theme', static function (): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('wp-block-styles');
    add_theme_support('responsive-embeds');
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
});

/**
 * Enqueue theme stylesheets and progressive-enhancement script.
 */
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style(
        'mwp-reads-style',
        get_stylesheet_uri(),
        [],
        MWP_READS_VERSION
    );

    wp_enqueue_style(
        'mwp-reads-layout',
        get_theme_file_uri('assets/css/reads.css'),
        ['mwp-reads-style'],
        MWP_READS_VERSION
    );

    wp_enqueue_script(
        'mwp-reads-app',
        get_theme_file_uri('assets/js/reads.js'),
        [],
        MWP_READS_VERSION,
        true
    );
});

/**
 * Query published books from Modern Publishing.
 *
 * @return WP_Post[]
 */
function mwp_reads_get_books(int $limit = 12): array {
    $query = new WP_Query([
        'post_type'      => 'book',
        'post_status'    => 'publish',
        'posts_per_page' => $limit,
        'orderby'        => 'date',
        'order'          => 'DESC',
        'no_found_rows'  => true,
    ]);

    return $query->posts;
}

/**
 * Resolve the primary OG / cover image URL for the current request.
 */
function mwp_reads_get_og_image(): string {
    if (is_singular()) {
        $post_id = get_queried_object_id();
        $thumb   = get_the_post_thumbnail_url($post_id, 'full');
        if ($thumb) {
            return $thumb;
        }
    }

    $books = mwp_reads_get_books(5);
    foreach ($books as $book) {
        $thumb = get_the_post_thumbnail_url($book->ID, 'full');
        if ($thumb) {
            return $thumb;
        }
    }

    return mwp_reads_asset_url('images/milky-avatar-helmet.jpg');
}

/**
 * Emit Open Graph and Twitter Card meta tags when not handled by a plugin.
 */
add_action('wp_head', static function (): void {
    if (is_singular('book') && class_exists('ModernWordPress\\Publishing\\Plugin')) {
        return;
    }

    $og_image = mwp_reads_get_og_image();
    $og_title = is_singular() ? get_the_title() : get_bloginfo('name');
    $og_desc  = is_singular()
        ? wp_strip_all_tags(get_the_excerpt())
        : get_bloginfo('description');
    if (!$og_desc) {
        $og_desc = 'Modern Publishing reader community: book discussions, ratings, and notes.';
    }
    $og_url = is_singular() ? get_permalink() : home_url(add_query_arg([]));

    echo '<meta property="og:title" content="' . esc_attr($og_title) . '" />' . "\n";
    echo '<meta property="og:description" content="' . esc_attr(wp_trim_words($og_desc, 28)) . '" />' . "\n";
    echo '<meta property="og:type" content="' . (is_singular() ? 'article' : 'website') . '" />' . "\n";
    echo '<meta property="og:url" content="' . esc_url($og_url) . '" />' . "\n";
    echo '<meta property="og:image" content="' . esc_url($og_image) . '" />' . "\n";
    echo '<meta name="twitter:card" content="summary_large_image" />' . "\n";
    echo '<meta name="twitter:image" content="' . esc_url($og_image) . '" />' . "\n";
}, 5);

/**
 * Evaluate shortcodes inside FSE shortcode blocks and template parts.
 */
add_filter('render_block_core/shortcode', static function (string $block_content): string {
    return do_shortcode(trim($block_content));
});

add_filter('render_block_core/template-part', static function (string $block_content): string {
    return do_shortcode($block_content);
});

/**
 * Helper to render accessible star ratings.
 */
function mwp_reads_stars_html(int $rating): string {
    $rating     = max(1, min(5, $rating));
    $stars_html = '';

    for ($i = 1; $i <= 5; $i++) {
        $is_filled   = $i <= $rating;
        $stars_html .= sprintf(
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="%s" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
            $is_filled ? 'currentColor' : 'none'
        );
    }

    return sprintf(
        '<span class="reads-stars" role="img" aria-label="%d out of 5 stars">%s <span class="reads-stars__label">%d.0</span></span>',
        $rating,
        $stars_html,
        $rating
    );
}

function mwp_reads_clean_html(string $html): string {
    return trim((string) preg_replace('/\s*\R+\s*/u', ' ', $html));
}

/**
 * Header user pill shortcode.
 */
add_shortcode('mwp_reads_user_pill', static function (): string {
    $avatar = mwp_reads_asset_url('images/milky-avatar-helmet.jpg');
    return sprintf(
        '<a class="reads-user-pill" href="%s"><img src="%s" alt="Reader profile avatar" width="28" height="28" /><span>My Shelf</span></a>',
        esc_url(home_url('/books/')),
        esc_url($avatar)
    );
});

/**
 * Left Sidebar: Reading Challenge, Currently Reading, Bookshelves, Author Spotlight.
 */
add_shortcode('mwp_reads_sidebar_left', static function (): string {
    $books = mwp_reads_get_books(5);
    ob_start();
    ?>
    <aside class="reads-col-left" aria-label="Reading progress and bookshelves">
      <section class="reads-panel">
        <h2 class="reads-section-title">Featured Authors (2)</h2>
        <div class="reads-author-row">
          <img class="reads-author-row__avatar" src="<?php echo esc_url(mwp_reads_asset_url('images/sixsixone.jpeg')); ?>" alt="Chris Dorward avatar" loading="lazy" />
          <div>
            <p class="reads-author-row__name"><a href="<?php echo esc_url(mwp_reads_author_url('Chris Dorward')); ?>">Chris Dorward</a></p>
          </div>
        </div>
        <div class="reads-author-row">
          <img class="reads-author-row__avatar" src="<?php echo esc_url(mwp_reads_asset_url('images/伟张-(Wei-Zang)-color.jpg')); ?>" alt="Wei Zang avatar" loading="lazy" />
          <div>
            <p class="reads-author-row__name"><a href="<?php echo esc_url(mwp_reads_author_url('Wei Zang')); ?>">Wei Zang</a></p>
          </div>
        </div>
      </section>

      <?php // echo mwp_reads_reading_challenge_html(); ?>

      <section class="reads-panel">
        <h2 class="reads-section-title">Topics</h2>
        <?php
        $topics = get_tags([
            'orderby'    => 'count',
            'order'      => 'DESC',
            'number'     => 5,
            'hide_empty' => false,
        ]);
        ?>
        <?php if (!empty($topics) && !is_wp_error($topics)) : ?>
          <ul class="reads-shelf-list">
            <?php foreach ($topics as $topic) :
                $topic_url = get_tag_link($topic);
                if (is_wp_error($topic_url)) {
                    continue;
                }
                ?>
              <li><a href="<?php echo esc_url($topic_url); ?>"><?php echo esc_html($topic->name); ?></a><span class="reads-shelf-count"><?php echo esc_html((string) $topic->count); ?></span></li>
            <?php endforeach; ?>
          </ul>
        <?php endif; ?>
      </section>

      <section class="reads-panel">
        <h2 class="reads-section-title">Reading</h2>
        <?php foreach (array_slice($books, 0, 2) as $index => $book) :
            $cover  = get_the_post_thumbnail_url($book->ID, 'medium') ?: mwp_reads_asset_url('images/older_avatar.jpg');
            $author = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
            $pct    = $index === 0 ? '64%' : '28%';
            ?>
          <div class="reads-mini-book">
            <a href="<?php echo esc_url(get_permalink($book->ID)); ?>">
              <img class="reads-mini-book__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($book->post_title . ' cover'); ?>" loading="lazy" />
            </a>
            <div style="flex:1;min-width:0;">
              <a class="reads-mini-book__title" href="<?php echo esc_url(get_permalink($book->ID)); ?>"><?php echo esc_html($book->post_title); ?></a>
              <p class="reads-mini-book__author">by <a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></p>
              <div class="reads-progress" aria-hidden="true">
                <div class="reads-progress__bar" style="width:<?php echo esc_attr($pct); ?>"></div>
              </div>
              <span style="font-size:0.75rem;color:#59524C;"><?php echo esc_html($pct); ?> complete</span>
            </div>
          </div>
        <?php endforeach; ?>
      </section>

    </aside>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Centre Column: Book Shelf Strip + Lively Community Discussion Feed.
 */
add_shortcode('mwp_reads_feed', static function (): string {
    $books = mwp_reads_get_books(10);
    $books_by_slug = [];
    foreach ($books as $b) {
        $books_by_slug[$b->post_name] = $b;
    }

    $discussions = [
        [
            'reader'   => 'Bez',
            'avatar'   => mwp_reads_asset_url('images/bez.jpg'),
            'action'   => 'rated it 5 stars and added to engineering-craft',
            'time'     => '18 minutes ago',
            'type'     => 'review',
            'rating'   => 5,
            'book'     => $books_by_slug['vibecoding'] ?? ($books[0] ?? null),
            'quote'    => 'Chapter 6 on "Works on My Machine Dependency Chod" had me laughing into my mug. Every engineering lead who has ever inherited a 400-line prompt-generated config file needs this on their desk.',
            'likes'    => 42,
            'comments' => 9,
        ],
        [
            'reader'   => 'Simon Little',
            'avatar'   => mwp_reads_asset_url('images/simon_little.png'),
            'action'   => 'shared a quote from',
            'time'     => '1 hour ago',
            'type'     => 'quote',
            'rating'   => 5,
            'book'     => $books_by_slug['open-banking'] ?? ($books[1] ?? ($books[0] ?? null)),
            'quote'    => '"Card rails were built for plastic in the 1970s; instant account-to-account settlement cuts the quiet tax out of every checkout." Clear, practical, and zero banking jargon.',
            'likes'    => 31,
            'comments' => 6,
        ],
        [
            'reader'   => 'Milky',
            'avatar'   => mwp_reads_asset_url('images/milky-avatar-shrouded.jpg'),
            'action'   => 'started a discussion on',
            'time'     => '2 hours ago',
            'type'     => 'discussion',
            'rating'   => 5,
            'book'     => $books_by_slug['modern-wordpress'] ?? ($books[2] ?? ($books[0] ?? null)),
            'quote'    => 'Running WordPress inside Docker with strict PHP 8.2 typing and FSE block templates feels like a completely different platform from five years ago. Which chapter are folks using for their CI/CD baseline?',
            'likes'    => 27,
            'comments' => 14,
        ],
        [
            'reader'   => 'Grace Liang',
            'avatar'   => mwp_reads_asset_url('images/grace_liang_author.jpg'),
            'action'   => 'reviewed',
            'time'     => '4 hours ago',
            'type'     => 'review',
            'rating'   => 5,
            'book'     => $books_by_slug['dementia'] ?? ($books[3] ?? ($books[0] ?? null)),
            'quote'    => '"House Keys in the Sugar Bowl" and "The Kindness of White Lies" are extraordinary. Gentle, unsentimental, and genuinely useful for families trying to navigate Tuesday afternoons without losing patience.',
            'likes'    => 68,
            'comments' => 19,
        ],
        [
            'reader'   => 'Wei Zang',
            'avatar'   => mwp_reads_asset_url('images/wei-zang.jpeg'),
            'action'   => 'annotated Chapter 10 of',
            'time'     => '6 hours ago',
            'type'     => 'discussion',
            'rating'   => 5,
            'book'     => $books_by_slug['antigravity'] ?? ($books[4] ?? ($books[0] ?? null)),
            'quote'    => 'Token budgets and surgical edits are the difference between a helpful coding agent and a very fast bulldozer. Read Chapter 11 before wiring up any automated PR bot.',
            'likes'    => 53,
            'comments' => 11,
        ],
        [
            'reader'   => 'SixSixOne',
            'avatar'   => mwp_reads_asset_url('images/sixsixone.jpeg'),
            'action'   => 'finished reading',
            'time'     => 'Yesterday',
            'type'     => 'review',
            'rating'   => 4,
            'book'     => $books_by_slug['vibecoding'] ?? ($books[0] ?? null),
            'quote'    => 'The distinction between speed and velocity in Chapter 16 should be mandatory reading before anyone ships unreviewed AI-generated migrations to production.',
            'likes'    => 39,
            'comments' => 7,
        ],
        [
            'reader'   => '伟张 (Wei Zang)',
            'avatar'   => mwp_reads_asset_url('images/伟张 (Wei Zang).jpg'),
            'action'   => 'shared a reading note on',
            'time'     => '2 days ago',
            'type'     => 'quote',
            'rating'   => 5,
            'book'     => $books_by_slug['modern-wordpress'] ?? ($books[0] ?? null),
            'quote'    => 'Zero monolithic CSS chod, declarative theme.json tokens, and real verification tests. Good to see WordPress engineering treated with proper respect.',
            'likes'    => 45,
            'comments' => 8,
        ],
    ];

    ob_start();
    ?>
    <div class="reads-col-centre">
      <section class="reads-panel" aria-label="Catalogue">
        <h2 class="reads-section-title">Catalogue</h2>
        <div class="reads-shelf-strip">
          <?php foreach ($books as $book) :
              $cover    = get_the_post_thumbnail_url($book->ID, 'large') ?: mwp_reads_asset_url('images/milky-avatar-helmet.jpg');
              $author   = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
              $pdf_id   = (int) get_post_meta($book->ID, '_mwp_book_interior_pdf_id', true);
              $pdf_url  = $pdf_id > 0 ? (string) wp_get_attachment_url($pdf_id) : '';
              $epub_id  = (int) get_post_meta($book->ID, '_mwp_book_epub_id', true);
              $epub_url = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';
              ?>
            <article class="reads-shelf-item">
              <a class="reads-shelf-item__cover-wrap" href="<?php echo esc_url(get_permalink($book->ID)); ?>">
                <img class="reads-shelf-item__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($book->post_title . ' cover'); ?>" loading="lazy" />
              </a>
              <a class="reads-shelf-item__title" href="<?php echo esc_url(get_permalink($book->ID)); ?>"><?php echo esc_html($book->post_title); ?></a>
              <div class="reads-shelf-item__meta"><span class="reads-shelf-item__author"><a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></span><?php if ($pdf_url !== '' || $epub_url !== '') : ?><span class="reads-shelf-item__downloads"><?php if ($pdf_url !== '') : ?><a class="reads-shelf-item__download reads-shelf-item__pdf" href="<?php echo esc_url($pdf_url); ?>" download title="<?php echo esc_attr(sprintf('Download %s PDF', $book->post_title)); ?>" aria-label="<?php echo esc_attr(sprintf('Download %s PDF', $book->post_title)); ?>"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><text x="12" y="17.5" text-anchor="middle" font-size="7" font-weight="700" font-family="system-ui, -apple-system, sans-serif" fill="currentColor" stroke="none">PDF</text></svg></a><?php endif; ?><?php if ($epub_url !== '') : ?><a class="reads-shelf-item__download reads-shelf-item__epub" href="<?php echo esc_url($epub_url); ?>" download title="<?php echo esc_attr(sprintf('Download %s EPUB', $book->post_title)); ?>" aria-label="<?php echo esc_attr(sprintf('Download %s EPUB', $book->post_title)); ?>"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="7" x2="16" y2="7"></line><line x1="8" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="12" y2="15"></line><circle cx="12" cy="18.5" r="0.75" fill="currentColor" stroke="none"></circle></svg></a><?php endif; ?></span><?php endif; ?></div>
            </article>
          <?php endforeach; ?>
        </div>
      </section>

      <div class="reads-feed-bar">
        <h2 style="font-family:Georgia,serif;font-size:1.125rem;margin:0;color:#382110;">Community Updates</h2>
        <div class="reads-feed-tabs" role="tablist" aria-label="Filter community updates">
          <button type="button" class="reads-tab-btn is-active" role="tab" aria-selected="true" data-reads-tab="all">All Updates</button>
          <button type="button" class="reads-tab-btn" role="tab" aria-selected="false" data-reads-tab="review">Reviews</button>
          <button type="button" class="reads-tab-btn" role="tab" aria-selected="false" data-reads-tab="quote">Quotes</button>
          <button type="button" class="reads-tab-btn" role="tab" aria-selected="false" data-reads-tab="discussion">Discussions</button>
        </div>
      </div>

      <?php foreach ($discussions as $idx => $item) :
          $book = $item['book'];
          if (!$book instanceof WP_Post) {
              continue;
          }
          $cover    = get_the_post_thumbnail_url($book->ID, 'medium') ?: mwp_reads_asset_url('images/older_wei-zang.jpg');
          $author   = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
          $book_url = get_permalink($book->ID);
          ?>
        <article class="reads-update" data-reads-type="<?php echo esc_attr($item['type']); ?>">
          <div class="reads-update__header">
            <img class="reads-update__avatar" src="<?php echo esc_url($item['avatar']); ?>" alt="<?php echo esc_attr($item['reader'] . ' avatar'); ?>" loading="lazy" />
            <div class="reads-update__meta">
              <p class="reads-update__headline">
                <strong><?php echo esc_html($item['reader']); ?></strong>
                <?php echo esc_html($item['action']); ?>
                <a href="<?php echo esc_url($book_url); ?>"><?php echo esc_html($book->post_title); ?></a>
              </p>
              <div class="reads-update__time"><?php echo esc_html($item['time']); ?></div>
            </div>
          </div>

          <div class="reads-update__body">
            <a href="<?php echo esc_url($book_url); ?>">
              <img class="reads-update__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($book->post_title . ' cover'); ?>" loading="lazy" />
            </a>
            <div style="flex:1;min-width:0;">
              <a class="reads-update__book-title" href="<?php echo esc_url($book_url); ?>"><?php echo esc_html($book->post_title); ?></a>
              <p class="reads-update__author">by <a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></p>
              <?php echo mwp_reads_stars_html($item['rating']); ?>
              <p class="reads-update__quote"><?php echo esc_html($item['quote']); ?></p>
              <div class="reads-update__actions">
                <button type="button" class="reads-btn reads-btn--ghost" data-reads-like-btn aria-pressed="false">
                  Like (<span data-reads-like-count><?php echo (int) $item['likes']; ?></span>)
                </button>
                <a class="reads-btn reads-btn--ghost" href="<?php echo esc_url($book_url); ?>#reviews">
                  <?php echo (int) $item['comments']; ?> comments
                </a>
              </div>
            </div>
          </div>
        </article>

        <?php if ($idx === 1) : ?>
          <aside class="reads-ad reads-ad--banner" aria-label="Sponsored Modern WordPress advertisement">
            <div class="reads-ad__hero">
              <div>
                <div class="reads-ad__tag">
                  <span class="reads-ad__badge">Sponsored</span>
                  <span class="reads-ad__brand">Modern WordPress</span>
                </div>
                <h3 class="reads-ad__title">Ship Books Directly from Markdown to WordPress</h3>
                <p class="reads-ad__copy">Turn Scrivener manuscripts into structured FSE book catalogues with automatic OG cover art and zero plugin bloat.</p>
              </div>
            </div>
            <a class="reads-ad__cta" href="https://modern-wordpress.pro" target="_blank" rel="noopener noreferrer">Explore Modern WordPress</a>
          </aside>
        <?php endif; ?>
      <?php endforeach; ?>
    </div>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Right Sidebar: Sponsored Banner + Top 3 Reads.
 */
add_shortcode('mwp_reads_sidebar_ads', static function ($atts = []): string {
    $banner = shortcode_atts([
        'badge'    => 'Sponsored',
        'title'    => 'Modern WordPress',
        'subtitle' => 'FSE & PHP 8.2+',
        'copy'     => 'Stop wrestling with legacy page builders. Build fast, accessible block themes with declarative <code>theme.json</code> tokens and PSR-4 plugins.',
        'cta_text' => 'Meet Modern WordPress',
        'cta_url'  => 'https://modern-wordpress.pro',
    ], is_array($atts) ? $atts : [], 'mwp_reads_sidebar_ads');

    $banner = apply_filters('mwp_reads_sponsored_banner', $banner);

    $show_top_reads = !is_singular(['book', 'chapter']);
    $books          = $show_top_reads ? mwp_reads_get_books(5) : [];

    ob_start();
    ?>
    <aside class="reads-col-right" aria-label="Sponsored notices and recommendations">
      <div class="reads-ad">
        <?php if (!empty($banner['badge'])) : ?>
          <div class="reads-ad__tag">
            <span class="reads-ad__badge"><?php echo esc_html((string) $banner['badge']); ?></span>
          </div>
        <?php endif; ?>
        <div class="reads-ad__hero">
          <div>
            <h3 class="reads-ad__title"><?php echo esc_html((string) $banner['title']); ?></h3>
            <?php if (!empty($banner['subtitle'])) : ?>
              <p class="reads-ad__subtitle"><?php echo esc_html((string) $banner['subtitle']); ?></p>
            <?php endif; ?>
          </div>
        </div>
        <?php if (!empty($banner['copy'])) : ?>
          <p class="reads-ad__copy"><?php echo wp_kses_post((string) $banner['copy']); ?></p>
        <?php endif; ?>
        <?php if (!empty($banner['cta_url']) && !empty($banner['cta_text'])) : ?>
          <a class="reads-ad__cta<?php echo $show_top_reads ? ' reads-ad__cta--full' : ''; ?>" href="<?php echo esc_url((string) $banner['cta_url']); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html((string) $banner['cta_text']); ?></a>
        <?php endif; ?>
      </div>

      <?php if ($show_top_reads && !empty($books)) : ?>
        <section class="reads-panel">
          <h2 class="reads-section-title">Top 3 reads</h2>
          <?php foreach (array_slice($books, 0, 3) as $book) :
              $cover  = get_the_post_thumbnail_url($book->ID, 'medium') ?: mwp_reads_asset_url('images/older_wei-zang.jpg');
              $author = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
              ?>
            <div class="reads-mini-book">
              <a href="<?php echo esc_url(get_permalink($book->ID)); ?>">
                <img class="reads-mini-book__cover" src="<?php echo esc_url($cover); ?>" alt="<?php echo esc_attr($book->post_title . ' cover'); ?>" loading="lazy" />
              </a>
              <div>
                <a class="reads-mini-book__title" href="<?php echo esc_url(get_permalink($book->ID)); ?>"><?php echo esc_html($book->post_title); ?></a>
                <p class="reads-mini-book__author"><a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></p>
                <?php echo mwp_reads_stars_html(5); ?>
              </div>
            </div>
          <?php endforeach; ?>
        </section>
      <?php endif; ?>

      <?php // echo mwp_reads_reader_poll_html(); ?>
    </aside>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Resolve a book's Table of Contents entries with links to corresponding chapter pages.
 *
 * @return array<int, array{title: string, url: string}>
 */
function mwp_reads_resolve_book_toc(int $book_id): array {
    if ($book_id <= 0) {
        return [];
    }

    $chapters_raw  = json_decode((string) get_post_meta($book_id, '_mwp_book_chapters', true), true);
    $chapter_posts = get_posts([
        'post_type'      => 'chapter',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'meta_key'       => '_mwp_chapter_book_id',
        'meta_value'     => (string) $book_id,
        'orderby'        => [
            'menu_order' => 'ASC',
            'ID'         => 'ASC',
        ],
        'no_found_rows'  => true,
    ]);

    $by_file     = [];
    $by_basename = [];
    $by_title    = [];

    if (is_array($chapter_posts)) {
        foreach ($chapter_posts as $chapter_post) {
            $url = (string) get_permalink($chapter_post->ID);
            if ('' === $url) {
                continue;
            }

            $source_file = trim((string) get_post_meta($chapter_post->ID, '_mwp_chapter_source_file', true));
            if ('' !== $source_file) {
                $by_file[$source_file]               = $url;
                $by_basename[basename($source_file)] = $url;
            }

            $post_title = strtolower(trim((string) get_the_title($chapter_post->ID)));
            if ('' !== $post_title) {
                $by_title[$post_title] = $url;
            }
        }
    }

    $toc = [];

    if (is_array($chapters_raw) && !empty($chapters_raw)) {
        foreach ($chapters_raw as $chapter) {
            $chapter_file  = is_array($chapter) ? trim((string) ($chapter['file'] ?? '')) : '';
            $chapter_title = is_array($chapter)
                ? (string) ($chapter['title'] ?? 'Untitled Chapter')
                : (string) $chapter;

            $url = '';
            if ('' !== $chapter_file && isset($by_file[$chapter_file])) {
                $url = $by_file[$chapter_file];
            } elseif ('' !== $chapter_file && isset($by_basename[basename($chapter_file)])) {
                $url = $by_basename[basename($chapter_file)];
            } else {
                $title_key = strtolower(trim($chapter_title));
                if ('' !== $title_key && isset($by_title[$title_key])) {
                    $url = $by_title[$title_key];
                }
            }

            $toc[] = [
                'title' => $chapter_title,
                'url'   => $url,
            ];
        }
    } elseif (is_array($chapter_posts) && !empty($chapter_posts)) {
        foreach ($chapter_posts as $chapter_post) {
            $toc[] = [
                'title' => (string) get_the_title($chapter_post->ID),
                'url'   => (string) get_permalink($chapter_post->ID),
            ];
        }
    }

    return $toc;
}

/**
 * Chapter Header: Book Title + Author link back to the parent book page.
 */
add_shortcode('mwp_reads_chapter_book_header', static function (): string {
    $chapter_id = get_queried_object_id();
    if (!$chapter_id || 'chapter' !== get_post_type($chapter_id)) {
        return '';
    }

    $book_id = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    if ($book_id <= 0) {
        return '';
    }

    $book_title = get_the_title($book_id);
    $book_url   = get_permalink($book_id);
    if ('' === $book_title || !$book_url) {
        return '';
    }

    $author = (string) get_post_meta($book_id, '_mwp_book_author', true) ?: 'Modern Publishing';

    ob_start();
    ?>
    <div class="reads-chapter-book-meta">
      <a class="reads-chapter-book-link" href="<?php echo esc_url($book_url); ?>">
        <span class="reads-chapter-book-link__title"><?php echo esc_html($book_title); ?></span>
        <span class="reads-chapter-book-link__author">by <?php echo esc_html($author); ?></span>
      </a>
    </div>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Build data attributes for triggering the MWP Reader dialog for a book.
 */
function mwp_reads_book_reader_attrs_html(int $book_id): string {
    $slug     = (string) get_post_field('post_name', $book_id);
    $title    = (string) get_the_title($book_id);
    $author   = (string) get_post_meta($book_id, '_mwp_book_author', true) ?: 'Modern Publishing';
    $pdf_id   = (int) get_post_meta($book_id, '_mwp_book_interior_pdf_id', true);
    $pdf_url  = $pdf_id > 0 ? (string) wp_get_attachment_url($pdf_id) : '';
    $epub_id  = (int) get_post_meta($book_id, '_mwp_book_epub_id', true);
    $epub_url = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';

    return sprintf(
        'data-book-id="%1$s" data-book-slug="%2$s" data-book-title="%3$s" data-book-author="%4$s" data-pdf-url="%5$s" data-epub-url="%6$s"',
        esc_attr((string) $book_id),
        esc_attr($slug),
        esc_attr($title),
        esc_attr($author),
        esc_url($pdf_url),
        esc_url($epub_url)
    );
}

/**
 * Render the "Share" button that launches the MWP Reader modal for a book.
 */
function mwp_reads_read_button_html(int $book_id): string {
    if ($book_id <= 0) {
        return '';
    }

    ob_start();
    ?>
    <button type="button" class="reads-btn reads-sidebar-inline-btn mwp-book-reader-trigger" <?php echo mwp_reads_book_reader_attrs_html($book_id); ?>>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3"></circle>
        <circle cx="6" cy="12" r="3"></circle>
        <circle cx="18" cy="19" r="3"></circle>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
      </svg>
      Share
    </button>
    <?php
    return (string) ob_get_clean();
}

/**
 * Render the GitHub ("Code") button used on book and chapter sidebars.
 */
function mwp_reads_repo_button_html(string $repo): string
{
    if (!$repo) {
        return '';
    }

    ob_start();
    ?>
    <a class="reads-btn reads-btn--secondary" href="<?php echo esc_url($repo); ?>" target="_blank" rel="noopener noreferrer">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
      Code
    </a>
    <?php
    return (string) ob_get_clean();
}

/**
 * Render inline PDF and EPUB download buttons for a book.
 */
function mwp_reads_download_buttons_html(int $book_id): string
{
    if ($book_id <= 0) {
        return '';
    }

    $pdf_id   = (int) get_post_meta($book_id, '_mwp_book_interior_pdf_id', true);
    $pdf_url  = $pdf_id > 0 ? (string) wp_get_attachment_url($pdf_id) : '';
    $epub_id  = (int) get_post_meta($book_id, '_mwp_book_epub_id', true);
    $epub_url = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';

    if ($pdf_url === '' && $epub_url === '') {
        return '';
    }

    $icon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' .
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>' .
        '<polyline points="7 10 12 15 17 10"></polyline>' .
        '<line x1="12" y1="15" x2="12" y2="3"></line>' .
        '</svg>';

    $items = '';
    if ($epub_url !== '') {
        $items .= sprintf('<a class="reads-download-menu__item" role="menuitem" href="%s" download>EPUB</a>', esc_url($epub_url));
    }
    if ($pdf_url !== '') {
        $items .= sprintf('<a class="reads-download-menu__item" role="menuitem" href="%s" download>PDF</a>', esc_url($pdf_url));
    }

    return sprintf(
        '<div class="reads-download-dropdown" data-reads-download>'
        . '<button type="button" class="reads-btn reads-btn--secondary reads-sidebar-inline-btn reads-download-toggle" data-reads-download-toggle aria-haspopup="menu" aria-expanded="false">%s Download</button>'
        . '<div class="reads-download-menu" role="menu" hidden>%s</div>'
        . '</div>',
        $icon,
        $items
    );
}

/**
 * Render the Download + Buy on Amazon action row for a book.
 */
function mwp_reads_book_action_row_html(int $book_id): string {
    if ($book_id <= 0) {
        return '';
    }

    $amazon        = (string) get_post_meta($book_id, '_mwp_book_amazon_url', true);
    $download_html = mwp_reads_download_buttons_html($book_id);
    if ('' === $download_html && '' === $amazon) {
        return '';
    }

    $amazon_icon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        . '<path d="M4 15c4.5 3.5 11.5 3.5 16 0"></path>'
        . '<polyline points="17 13 20.5 15 18.5 18.5"></polyline>'
        . '<path d="M15.5 11.5V8.8c0-2-1.3-3.3-3.5-3.3-1.6 0-2.8.6-3.4 1.7"></path>'
        . '<path d="M15.5 10.2c-1.1-.6-2.4-.8-3.8-.5-1.5.3-2.5 1.2-2.5 2.4 0 1.3 1.1 2.2 2.6 2.2 1.6 0 2.9-.8 3.7-2"></path>'
        . '</svg>';

    ob_start();
    ?>
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;margin-bottom:1rem;">
      <?php echo $download_html; ?>
      <?php if ('' !== $amazon) : ?>
        <a class="reads-btn reads-btn--secondary" href="<?php echo esc_url($amazon); ?>" target="_blank" rel="noopener noreferrer"><?php echo $amazon_icon; ?> Buy on Amazon</a>
      <?php endif; ?>
    </div>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
}

/**
 * Chapter Body Actions: Download + Buy on Amazon row for the parent book.
 */
add_shortcode('mwp_reads_chapter_book_actions', static function (): string {
    $chapter_id = get_queried_object_id();
    if (!$chapter_id || 'chapter' !== get_post_type($chapter_id)) {
        return '';
    }

    $book_id = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    return mwp_reads_book_action_row_html($book_id);
});

/**
 * Chapter Sidebar Actions: GitHub ("Code") button under the chapter cover art.
 */
add_shortcode('mwp_reads_chapter_actions', static function (): string {
    $chapter_id = get_queried_object_id();
    if (!$chapter_id || 'chapter' !== get_post_type($chapter_id)) {
        return '';
    }

    $book_id   = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    $repo      = $book_id > 0 ? (string) get_post_meta($book_id, '_mwp_book_repo', true) : '';
    $repo_html = mwp_reads_repo_button_html($repo);
    if ('' === $repo_html) {
        return '';
    }

    ob_start();
    ?>
    <div class="reads-sidebar-actions">
      <?php echo $repo_html; ?>
    </div>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Book Sidebar Actions: GitHub ("Code") button under the book cover art.
 */
add_shortcode('mwp_reads_book_actions', static function (): string {
    $post_id = get_queried_object_id();
    if (!$post_id || 'book' !== get_post_type($post_id)) {
        return '';
    }

    $repo = (string) get_post_meta($post_id, '_mwp_book_repo', true);
    $repo_html = mwp_reads_repo_button_html($repo);
    if ('' === $repo_html) {
        return '';
    }

    ob_start();
    ?>
    <div class="reads-sidebar-actions">
      <?php echo $repo_html; ?>
    </div>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Single Book Detail + Chapters + Community Reviews.
 */
add_shortcode('mwp_reads_book_detail', static function (): string {
    $post_id = get_queried_object_id();
    if (!$post_id) {
        return '';
    }

    $title        = get_the_title($post_id);
    $subtitle     = (string) get_post_meta($post_id, '_mwp_book_subtitle', true);
    $author       = (string) get_post_meta($post_id, '_mwp_book_author', true) ?: 'Modern Publishing';
    $year         = (string) get_post_meta($post_id, '_mwp_book_year', true) ?: '2026';
    $version      = (string) get_post_meta($post_id, '_mwp_book_version', true);
    $actions_html = mwp_reads_book_action_row_html($post_id);
    $toc_chapters = mwp_reads_resolve_book_toc($post_id);

    ob_start();
    ?>
    <article class="reads-panel" style="padding:1.5rem;">
      <?php echo mwp_reads_share_icon_btn_html(); ?>
      <h1 class="reads-book-hero__title"><?php echo esc_html($title); ?></h1>
      <?php if ($subtitle) : ?>
        <p class="reads-book-hero__subtitle"><?php echo esc_html($subtitle); ?></p>
      <?php endif; ?>
      <p class="reads-book-hero__author">by <strong><a href="<?php echo esc_url(mwp_reads_author_url($author)); ?>"><?php echo esc_html($author); ?></a></strong> · <?php echo esc_html($year); ?><?php echo $version ? ' · v' . esc_html($version) : ''; ?></p>
      <div style="margin-bottom:<?php echo '' !== $actions_html ? '0.75rem' : '1rem'; ?>;"><?php echo mwp_reads_stars_html(5); ?></div>
      <?php echo $actions_html; ?>

      <div class="reads-book-content">
        <?php echo apply_filters('the_content', get_post_field('post_content', $post_id)); ?>
      </div>

      <?php if (!empty($toc_chapters)) : ?>
        <section class="reads-panel reads-panel--cream" style="margin-top:1.25rem;">
          <h2 class="reads-section-title">Chapters (<?php echo count($toc_chapters); ?>)</h2>
          <ol class="reads-chapter-list">
            <?php foreach ($toc_chapters as $chapter) : ?>
              <li>
                <?php if ('' !== $chapter['url']) : ?>
                  <a class="reads-chapter-link" href="<?php echo esc_url($chapter['url']); ?>"><?php echo esc_html($chapter['title']); ?></a>
                <?php else : ?>
                  <?php echo esc_html($chapter['title']); ?>
                <?php endif; ?>
              </li>
            <?php endforeach; ?>
          </ol>
        </section>
      <?php endif; ?>
    </article>

    <?php // echo mwp_reads_community_reviews_html(); ?>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Fullscreen cover dialog for single book and single chapter templates.
 */
add_shortcode('mwp_reads_cover_dialog', static function (): string {
    $book_id       = 0;
    $chapter_title = '';
    if (is_singular('book')) {
        $book_id = get_queried_object_id();
    } elseif (is_singular('chapter')) {
        $chapter_id    = get_queried_object_id();
        $chapter_title = (string) get_the_title($chapter_id);
        $book_id       = (int) get_post_meta($chapter_id, '_mwp_chapter_book_id', true);
    }

    if ($book_id <= 0) {
        return '';
    }

    $book_title = (string) get_the_title($book_id);
    if ('' === $book_title) {
        return '';
    }

    $icon_url = trim((string) get_post_meta($book_id, '_mwp_book_icon', true));
    if ('' === $icon_url) {
        $icon_id = (int) get_post_meta($book_id, '_mwp_book_icon_id', true);
        if ($icon_id > 0) {
            $icon_url = (string) wp_get_attachment_image_url($icon_id, 'full');
        }
    }

    $epub_id  = (int) get_post_meta($book_id, '_mwp_book_epub_id', true);
    $epub_url = $epub_id > 0 ? (string) wp_get_attachment_url($epub_id) : '';
    $rest_url = rest_url('mwp-reads/v1/book/' . $book_id . '/epub');

    static $rendered = false;
    if (!$rendered) {
        $rendered = true;
        add_action('wp_footer', static function () use ($book_id, $book_title, $icon_url, $rest_url, $epub_url, $chapter_title): void {
            $home_inner = '' !== $icon_url
                ? sprintf('<img class="reads-kindle-frame__home-avatar" src="%s" alt="" aria-hidden="true" />', esc_url($icon_url))
                : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"></path><path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"></path></svg>';

            $home_btn = sprintf(
                '<button type="button" class="reads-kindle-frame__home-btn" aria-label="Home" title="Home">%s</button>',
                $home_inner
            );

            $prev_btn = '<button type="button" class="reads-kindle-frame__nav-btn" data-kindle-prev aria-label="Previous page" title="Previous page">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<polyline points="15 18 9 12 15 6"></polyline>'
                . '</svg>'
                . '</button>';

            $next_btn = '<button type="button" class="reads-kindle-frame__nav-btn" data-kindle-next aria-label="Next page" title="Next page">'
                . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<polyline points="9 18 15 12 9 6"></polyline>'
                . '</svg>'
                . '</button>';

            $controls_html = '<div class="reads-kindle-frame__controls">' . $prev_btn . $home_btn . $next_btn . '</div>';

            $home_link = '<button type="button" class="reads-kindle-frame__footer-btn reads-kindle-frame__footer-btn--left" data-kindle-reset aria-label="Home" title="Home">'
                . '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<path d="M3 10.5L12 3l9 7.5"></path>'
                . '<path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"></path>'
                . '<path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"></path>'
                . '</svg>'
                . '</button>';

            $close_btn = '<button type="button" class="reads-kindle-frame__footer-btn reads-kindle-frame__close-btn" data-kindle-close aria-label="Close" title="Close">'
                . '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                . '<line x1="18" y1="6" x2="6" y2="18"></line>'
                . '<line x1="6" y1="6" x2="18" y2="18"></line>'
                . '</svg>'
                . '</button>';

            $chapter_attr = '' !== $chapter_title
                ? sprintf(' data-chapter-title="%s"', esc_attr($chapter_title))
                : '';

            printf(
                '<dialog id="reads-cover-dialog" class="reads-cover-dialog" aria-label="%s" data-book-id="%d" data-rest-url="%s" data-epub-url="%s"%s>'
                . '<div class="reads-kindle-frame">'
                . '<header class="reads-kindle-frame__header"></header>'
                . '<div class="reads-kindle-frame__body">'
                . '<div class="reads-kindle-frame__side reads-kindle-frame__side--left" aria-hidden="true"></div>'
                . '<div class="reads-kindle-frame__screen">'
                . '<div class="reads-kindle-page-clip"><div class="reads-kindle-page-track"><p class="reads-kindle-status">Emulating Android Fire OS</p></div></div>'
                . '</div>'
                . '<div class="reads-kindle-frame__side reads-kindle-frame__side--right" aria-hidden="true"></div>'
                . '</div>'
                . '<footer class="reads-kindle-frame__footer">'
                . '<div class="reads-kindle-frame__footer-left">%s</div>'
                . '<div class="reads-kindle-frame__footer-middle">%s</div>'
                . '<div class="reads-kindle-frame__footer-right">%s</div>'
                . '</footer>'
                . '</div>'
                . '</dialog>' . "\n",
                esc_attr($book_title),
                $book_id,
                esc_url($rest_url),
                esc_url($epub_url),
                $chapter_attr,
                $home_link,
                $controls_html,
                $close_btn
            );
        });
    }

    return '';
});

/**
 * Render a compact top-right share icon button that triggers the MWP Reader dialog on books/chapters,
 * or the MWP Share Action Dialog on other pages.
 */
function mwp_reads_share_icon_btn_html(): string
{
    $svg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' .
        '<circle cx="18" cy="5" r="3"></circle>' .
        '<circle cx="6" cy="12" r="3"></circle>' .
        '<circle cx="18" cy="19" r="3"></circle>' .
        '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>' .
        '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>' .
        '</svg>';

    $book_id = 0;
    if (is_singular('book')) {
        $book_id = get_queried_object_id();
    } elseif (is_singular('chapter')) {
        $book_id = (int) get_post_meta(get_queried_object_id(), '_mwp_chapter_book_id', true);
    }

    if ($book_id > 0) {
        $book_title = (string) get_the_title($book_id);
        return sprintf(
            '<button type="button" class="reads-panel-share-btn mwp-book-reader-trigger" %1$s aria-haspopup="dialog" aria-controls="mwp-reader-dialog" aria-label="%2$s" title="%2$s">%3$s</button>',
            mwp_reads_book_reader_attrs_html($book_id),
            esc_attr(sprintf('Share: %s', $book_title)),
            $svg
        );
    }

    $url   = is_singular() ? (string) get_permalink() : home_url('/');
    $title = is_singular() ? (string) get_the_title() : (string) get_bloginfo('name');

    return sprintf(
        '<button type="button" class="reads-panel-share-btn mwp-share-trigger-btn" data-url="%1$s" data-title="%2$s" aria-haspopup="dialog" aria-expanded="false" aria-controls="mwp-share-dialog" aria-label="%3$s" title="%3$s">%4$s</button>',
        esc_url($url),
        esc_attr($title),
        esc_attr(sprintf('Share: %s', $title)),
        $svg
    );
}

add_shortcode('mwp_reads_share_icon_btn', static function (): string {
    return mwp_reads_share_icon_btn_html();
});

/**
 * Social Share Bar for Pages & Posts styled for the Reads Theme.
 */
add_shortcode('mwp_reads_share_bar', static function (): string {
    $url         = is_singular() ? (string) get_permalink() : home_url('/');
    $title       = is_singular() ? (string) get_the_title() : (string) get_bloginfo('name');
    $encoded_url = rawurlencode($url);
    $encoded_ttl = rawurlencode($title);

    $x_url        = 'https://x.com/intent/tweet?url=' . $encoded_url . '&text=' . $encoded_ttl;
    $linkedin_url = 'https://www.linkedin.com/sharing/share-offsite/?url=' . $encoded_url;
    $email_url    = 'mailto:?subject=' . $encoded_ttl . '&body=' . $encoded_url;

    ob_start();
    ?>
    <nav class="reads-share-bar" aria-label="Share this page">
      <span class="reads-share-bar__label">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Share
      </span>
      <span class="reads-share-bar__actions">
        <button type="button" class="reads-share-btn" data-reads-copy-btn data-share-url="<?php echo esc_url($url); ?>">Copy Link</button>
        <button type="button" class="reads-share-btn" data-reads-share-btn data-share-url="<?php echo esc_url($url); ?>" data-share-title="<?php echo esc_attr($title); ?>">Share…</button>
        <a class="reads-share-btn" href="<?php echo esc_url($x_url); ?>" target="_blank" rel="noopener noreferrer">X</a>
        <a class="reads-share-btn" href="<?php echo esc_url($linkedin_url); ?>" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a class="reads-share-btn" href="<?php echo esc_url($email_url); ?>">Email</a>
      </span>
    </nav>
    <?php
    return mwp_reads_clean_html((string) ob_get_clean());
});

/**
 * Resolve the canonical URL for an author profile page.
 */
function mwp_reads_author_url(string $author): string
{
    $slug = sanitize_title($author);
    if ('' === $slug) {
        $slug = 'modern-publishing';
    }

    return home_url('/authors/' . $slug . '/');
}

/**
 * Resolve profile metadata and books for an author slug.
 *
 * @return array{slug: string, name: string, bio: string, avatar: string, books: WP_Post[]}
 */
function mwp_reads_author_profile(string $slug): array
{
    $slug = sanitize_title($slug);
    $known = [
        'chris-dorward' => [
            'name'   => 'Chris Dorward',
            'bio'    => 'Agentic Software Engineer and technical author',
            'avatar' => mwp_reads_asset_url('images/sixsixone.jpeg'),
        ],
        'grace-liang' => [
            'name'   => 'Grace Liang',
            'bio'    => 'British-Chinese family carer and author of Dementia for People Who Don\'t Have It.',
            'avatar' => mwp_reads_asset_url('images/grace_liang_author.jpg'),
        ],
        'wei-zang' => [
            'name'   => 'Wei Zang',
            'bio'    => 'Author of Why Not to Work with Vibe Coders',
            'avatar' => mwp_reads_asset_url('images/伟张-(Wei-Zang)-color.jpg'),
        ],
    ];

    $all_books = mwp_reads_get_books(100);
    $matched   = [];
    $resolved  = $known[$slug]['name'] ?? '';

    foreach ($all_books as $book) {
        $book_author = (string) get_post_meta($book->ID, '_mwp_book_author', true) ?: 'Modern Publishing';
        if (sanitize_title($book_author) === $slug) {
            $matched[] = $book;
            if ('' === $resolved) {
                $resolved = $book_author;
            }
        }
    }

    return [
        'slug'   => $slug,
        'name'   => '' !== $resolved ? $resolved : ucwords(str_replace('-', ' ', $slug)),
        'bio'    => $known[$slug]['bio'] ?? 'Author at Modern Publishing.',
        'avatar' => $known[$slug]['avatar'] ?? mwp_reads_asset_url('images/milky-avatar-helmet.jpg'),
        'books'  => $matched,
    ];
}

add_action('init', static function (): void {
    add_rewrite_rule('^authors/([^/]+)/?$', 'index.php?mwp_author_slug=$matches[1]', 'top');
});

add_filter('query_vars', static function (array $vars): array {
    $vars[] = 'mwp_author_slug';
    return $vars;
});

add_filter('document_title_parts', static function (array $parts): array {
    $author_slug = (string) get_query_var('mwp_author_slug');
    if ('' !== $author_slug) {
        $profile        = mwp_reads_author_profile($author_slug);
        $parts['title'] = $profile['name'];
    }
    return $parts;
});

add_filter('template_include', static function (string $template): string {
    $author_slug = (string) get_query_var('mwp_author_slug');
    if ('' !== $author_slug) {
        $custom = get_theme_file_path('templates/author-profile.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if (is_tag()) {
        $custom = get_theme_file_path('templates/tag-archive.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    if (is_search()) {
        $custom = get_theme_file_path('templates/search-results.php');
        if (file_exists($custom)) {
            return $custom;
        }
    }
    return $template;
});

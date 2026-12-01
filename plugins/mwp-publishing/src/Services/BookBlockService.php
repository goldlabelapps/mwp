<?php
/**
 * Book Gutenberg Blocks Service.
 *
 * Registers dynamic blocks for rendering home page book content cards
 * and single book metadata / Table of Contents details.
 *
 * @package ModernWordPress\Publishing\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Publishing\Services;

/**
 * Class BookBlockService
 */
final class BookBlockService {

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Private constructor.
	 */
	private function __construct() {
	}

	/**
	 * Retrieve singleton instance.
	 *
	 * @return self
	 */
	public static function get_instance(): self {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Register block initialisation hook.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'init', array( $this, 'register_blocks' ) );
		\add_filter( 'render_block', array( $this, 'suppress_flash_hero' ), 10, 2 );
	}

	/**
	 * Remove the Flash ident hero and blog posts section on Modern Publishing.
	 *
	 * @param string               $block_content Rendered block HTML.
	 * @param array<string, mixed> $block         Parsed block array.
	 * @return string
	 */
	public function suppress_flash_hero( string $block_content, array $block ): string {
		if (
			isset( $block['blockName'] )
			&& 'core/template-part' === $block['blockName']
			&& isset( $block['attrs']['slug'] )
			&& 'flash-ident' === $block['attrs']['slug']
		) {
			return '';
		}

		if (
			isset( $block['blockName'] )
			&& 'core/group' === $block['blockName']
			&& isset( $block['attrs']['anchor'] )
			&& 'blog-posts' === $block['attrs']['anchor']
		) {
			return '';
		}

		if (
			isset( $block['blockName'] )
			&& 'core/template-part' === $block['blockName']
			&& isset( $block['attrs']['slug'] )
			&& 'footer' === $block['attrs']['slug']
		) {
			$block_content = (string) preg_replace(
				'/<div\s+class="wp-block-column[^"]*"[^>]*>(?:(?!<div\b).)*?href="\/categories\/".*?<\/div>\s*/is',
				'',
				$block_content,
				1
			);
			$block_content = str_replace( '>Tags</a>', '>Authors</a>', $block_content );
		}

		return $block_content;
	}

	/**
	 * Register dynamic blocks with WordPress.
	 *
	 * @return void
	 */
	public function register_blocks(): void {
		if ( ! function_exists( 'register_block_type' ) ) {
			return;
		}

		\register_block_type(
			'mwp-publishing/book-cards',
			array(
				'render_callback' => array( $this, 'render_book_cards' ),
			)
		);

		\register_block_type(
			'mwp-publishing/book-details',
			array(
				'render_callback' => array( $this, 'render_book_details' ),
			)
		);
	}

	/**
	 * Render all published books as content cards linking to their posts.
	 *
	 * @return string
	 */
	public function render_book_cards(): string {
		$books = \get_posts(
			array(
				'post_type'      => BookPostTypeService::POST_TYPE,
				'post_status'    => 'publish',
				'posts_per_page' => -1,
				'orderby'        => 'title',
				'order'          => 'ASC',
			)
		);

		if ( empty( $books ) ) {
			return '';
		}

		ob_start();
		?>
		<section id="books-catalogue" class="wp-block-group alignwide" style="padding-top:2rem;padding-right:2rem;padding-bottom:2rem;padding-left:2rem">
			<ul class="wp-block-post-template is-layout-grid mwp-book-cards-grid" style="list-style:none;margin:0;padding:0">
				<?php foreach ( $books as $book ) : ?>
					<?php
					$permalink = (string) \get_permalink( $book );
					$title     = (string) \get_the_title( $book );
					$subtitle  = (string) \get_post_meta( $book->ID, '_mwp_book_subtitle', true );
					$author    = (string) \get_post_meta( $book->ID, '_mwp_book_author', true );
					$year      = (string) \get_post_meta( $book->ID, '_mwp_book_year', true );
					$version   = (string) \get_post_meta( $book->ID, '_mwp_book_version', true );
					$excerpt   = (string) \get_the_excerpt( $book );
					if ( '' === trim( $excerpt ) ) {
						$excerpt = \wp_trim_words( \wp_strip_all_tags( $book->post_content ), 30 );
					}
					$thumb_html = \has_post_thumbnail( $book->ID )
						? \get_the_post_thumbnail( $book->ID, 'medium_large', array( 'alt' => $title ) )
						: '';

					$meta_parts = array_filter(
						array(
							$author,
							'' !== $year ? $year : '',
							'' !== $version ? 'v' . $version : '',
						)
					);
					?>
					<li class="wp-block-post">
						<article class="wp-block-group antigravity-card antigravity-card--full-width" style="margin-bottom:1.25rem;padding-top:1.25rem;padding-right:1.75rem;padding-bottom:1.25rem;padding-left:1.75rem">
							<div class="wp-block-group antigravity-card__content">
								<h3 class="wp-block-post-title" style="font-size:1.5rem;font-weight:400;line-height:1.25;margin-top:0;margin-bottom:0.25rem">
									<a href="<?php echo \esc_url( $permalink ); ?>"><?php echo \esc_html( $title ); ?></a>
								</h3>
								<?php if ( '' !== $subtitle ) : ?>
									<p style="font-size:0.9375rem;color:var(--wp--preset--color--contrast-secondary);margin:0 0 0.35rem"><?php echo \esc_html( $subtitle ); ?></p>
								<?php endif; ?>
								<?php if ( ! empty( $meta_parts ) ) : ?>
									<p style="font-size:0.75rem;color:var(--wp--preset--color--muted);margin:0 0 0.5rem"><?php echo \esc_html( implode( ' · ', $meta_parts ) ); ?></p>
								<?php endif; ?>
								<?php if ( '' !== trim( $excerpt ) ) : ?>
									<div class="wp-block-post-excerpt">
										<p class="wp-block-post-excerpt__excerpt"><?php echo \esc_html( \wp_strip_all_tags( $excerpt ) ); ?></p>
									</div>
								<?php endif; ?>
							</div>
							<?php if ( '' !== $thumb_html ) : ?>
								<figure class="wp-block-post-featured-image antigravity-card__media">
									<a href="<?php echo \esc_url( $permalink ); ?>" aria-label="<?php echo \esc_attr( $title ); ?>">
										<?php echo $thumb_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
									</a>
								</figure>
							<?php endif; ?>
						</article>
					</li>
				<?php endforeach; ?>
			</ul>
		</section>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render metadata and Table of Contents on single Book pages.
	 *
	 * @return string
	 */
	public function render_book_details(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || BookPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$subtitle     = (string) \get_post_meta( $post_id, '_mwp_book_subtitle', true );
		$author       = (string) \get_post_meta( $post_id, '_mwp_book_author', true );
		$publisher    = (string) \get_post_meta( $post_id, '_mwp_book_publisher', true );
		$language     = (string) \get_post_meta( $post_id, '_mwp_book_language', true );
		$version      = (string) \get_post_meta( $post_id, '_mwp_book_version', true );
		$year         = (string) \get_post_meta( $post_id, '_mwp_book_year', true );
		$status       = (string) \get_post_meta( $post_id, '_mwp_book_status', true );
		$chapters_raw = (string) \get_post_meta( $post_id, '_mwp_book_chapters', true );
		$chapters     = json_decode( $chapters_raw, true );

		ob_start();
		?>
		<div class="mwp-book-details">
			<?php if ( '' !== $subtitle ) : ?>
				<p class="mwp-book-subtitle" style="font-size:1.125rem;color:var(--wp--preset--color--contrast-secondary);margin-top:0;margin-bottom:1.25rem">
					<?php echo \esc_html( $subtitle ); ?>
				</p>
			<?php endif; ?>

			<dl class="mwp-book-meta" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem 1.5rem;margin:0 0 2rem;padding:1rem 1.25rem;border:1px solid var(--wp--preset--color--contrast-secondary);border-radius:4px">
				<?php if ( '' !== $author ) : ?>
					<div><dt style="font-size:0.75rem;text-transform:uppercase;color:var(--wp--preset--color--muted)">Author</dt><dd style="margin:0.15rem 0 0;font-weight:600"><?php echo \esc_html( $author ); ?></dd></div>
				<?php endif; ?>
				<?php if ( '' !== $publisher ) : ?>
					<div><dt style="font-size:0.75rem;text-transform:uppercase;color:var(--wp--preset--color--muted)">Publisher</dt><dd style="margin:0.15rem 0 0;font-weight:600"><?php echo \esc_html( $publisher ); ?></dd></div>
				<?php endif; ?>
				<?php if ( '' !== $year ) : ?>
					<div><dt style="font-size:0.75rem;text-transform:uppercase;color:var(--wp--preset--color--muted)">Year</dt><dd style="margin:0.15rem 0 0;font-weight:600"><?php echo \esc_html( $year ); ?></dd></div>
				<?php endif; ?>
				<?php if ( '' !== $version ) : ?>
					<div><dt style="font-size:0.75rem;text-transform:uppercase;color:var(--wp--preset--color--muted)">Version</dt><dd style="margin:0.15rem 0 0;font-weight:600"><?php echo \esc_html( $version ); ?></dd></div>
				<?php endif; ?>
				<?php if ( '' !== $language ) : ?>
					<div><dt style="font-size:0.75rem;text-transform:uppercase;color:var(--wp--preset--color--muted)">Language</dt><dd style="margin:0.15rem 0 0;font-weight:600"><?php echo \esc_html( $language ); ?></dd></div>
				<?php endif; ?>
				<?php if ( '' !== $status ) : ?>
					<div><dt style="font-size:0.75rem;text-transform:uppercase;color:var(--wp--preset--color--muted)">Status</dt><dd style="margin:0.15rem 0 0;font-weight:600"><?php echo \esc_html( $status ); ?></dd></div>
				<?php endif; ?>
			</dl>

			<?php if ( is_array( $chapters ) && ! empty( $chapters ) ) : ?>
				<section aria-label="<?php \esc_attr_e( 'Table of Contents', 'mwp-publishing' ); ?>" style="margin-top:2rem">
					<h2 style="font-size:1.375rem;margin-bottom:0.75rem"><?php \esc_html_e( 'Table of Contents', 'mwp-publishing' ); ?></h2>
					<ol style="padding-left:1.5rem;line-height:1.7">
						<?php foreach ( $chapters as $chapter ) : ?>
							<?php
							$chapter_title = is_array( $chapter ) && isset( $chapter['title'] )
								? (string) $chapter['title']
								: (string) $chapter;
							?>
							<li><?php echo \esc_html( $chapter_title ); ?></li>
						<?php endforeach; ?>
					</ol>
				</section>
			<?php endif; ?>
		</div>
		<?php
		return (string) ob_get_clean();
	}
}

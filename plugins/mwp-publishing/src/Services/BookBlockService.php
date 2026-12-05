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
	 * Tracks whether Amazon button styles have been emitted in the current request.
	 *
	 * @var bool
	 */
	private static bool $amazon_styles_rendered = false;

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
		\add_filter( 'render_block_core/post-featured-image', array( $this, 'enhance_single_book_cover' ), 10, 2 );
		\add_filter( 'render_block_core/site-title', array( $this, 'filter_chapter_site_title' ), 10, 2 );
		\add_filter( 'render_block_core/site-logo', array( $this, 'filter_book_site_logo' ), 20, 2 );
		\add_filter( 'get_site_icon_url', array( $this, 'filter_book_site_icon_url' ), 20, 2 );
		\add_filter( 'site_icon_meta_tags', array( $this, 'filter_book_site_icon_meta_tags' ), 20 );
	}

	/**
	 * Replace the header site title with the book title and permalink on single Book and Chapter pages.
	 *
	 * @param string               $block_content Rendered block HTML.
	 * @param array<string, mixed> $block         Parsed block array.
	 * @return string
	 */
	public function filter_chapter_site_title( string $block_content, array $block ): string {
		if ( ! \is_singular( array( BookPostTypeService::POST_TYPE, ChapterPostTypeService::POST_TYPE ) ) ) {
			return $block_content;
		}

		$level = isset( $block['attrs']['level'] ) ? (int) $block['attrs']['level'] : 1;
		if ( 1 !== $level ) {
			return $block_content;
		}

		$post_id = (int) \get_queried_object_id();
		if ( $post_id <= 0 ) {
			return $block_content;
		}

		$book_id = BookPostTypeService::POST_TYPE === \get_post_type( $post_id )
			? $post_id
			: (int) \get_post_meta( $post_id, '_mwp_chapter_book_id', true );

		if ( $book_id <= 0 ) {
			return $block_content;
		}

		$book_title = trim( (string) \get_the_title( $book_id ) );
		$book_url   = trim( (string) \get_permalink( $book_id ) );
		if ( '' === $book_title || '' === $book_url ) {
			return $block_content;
		}

		$updated = preg_replace_callback(
			'/(<a\b[^>]*\bhref=["\'])([^"\']*)(["\'][^>]*>)(.*?)(<\/a>)/is',
			static function ( array $matches ) use ( $book_url, $book_title ): string {
				return $matches[1] . \esc_url( $book_url ) . $matches[3] . \esc_html( $book_title ) . $matches[5];
			},
			$block_content,
			1
		);

		return is_string( $updated ) ? $updated : $block_content;
	}

	/**
	 * Resolve the book icon context for singular Book and Chapter pages.
	 *
	 * @return array{icon_url: string, book_url: string, book_title: string}|null
	 */
	private function resolve_singular_book_icon_context(): ?array {
		if ( ! \is_singular( array( BookPostTypeService::POST_TYPE, ChapterPostTypeService::POST_TYPE ) ) ) {
			return null;
		}

		$post_id = (int) \get_queried_object_id();
		if ( $post_id <= 0 ) {
			return null;
		}

		$post_type = \get_post_type( $post_id );
		$book_id   = BookPostTypeService::POST_TYPE === $post_type
			? $post_id
			: (int) \get_post_meta( $post_id, '_mwp_chapter_book_id', true );

		if ( $book_id <= 0 ) {
			return null;
		}

		$icon_url = '';
		if ( ChapterPostTypeService::POST_TYPE === $post_type ) {
			$icon_url = trim( (string) \get_post_meta( $post_id, '_mwp_chapter_icon', true ) );
		}
		if ( '' === $icon_url ) {
			$icon_url = BookPostTypeService::get_icon_url( $book_id );
		}

		if ( '' === $icon_url ) {
			return null;
		}

		return array(
			'icon_url'   => $icon_url,
			'book_url'   => (string) \get_permalink( $book_id ),
			'book_title' => trim( (string) \get_the_title( $book_id ) ),
		);
	}

	/**
	 * Replace the header site logo with the book's custom icon on single Book and Chapter pages.
	 *
	 * @param string               $block_content Rendered block HTML.
	 * @param array<string, mixed> $block         Parsed block array.
	 * @return string
	 */
	public function filter_book_site_logo( string $block_content, array $block ): string {
		$context = $this->resolve_singular_book_icon_context();
		if ( null === $context ) {
			return $block_content;
		}

		$href  = '' !== $context['book_url'] ? $context['book_url'] : \home_url( '/' );
		$label = '' !== $context['book_title'] ? $context['book_title'] : (string) \get_bloginfo( 'name', 'display' );

		return sprintf(
			'<div class="wp-block-site-logo"><a href="%s" class="custom-logo-link" rel="home"><img src="%s" alt="%s" class="custom-logo site-logo-img" width="35" height="35" loading="eager" decoding="async" style="width:35px;height:35px;vertical-align:middle;display:block;border-radius:6px;object-fit:cover;" /></a></div>',
			\esc_url( $href ),
			\esc_url( $context['icon_url'] ),
			\esc_attr( $label )
		);
	}

	/**
	 * Override the site icon URL with the book's icon on single Book and Chapter pages.
	 *
	 * @param string $url  Default site icon URL.
	 * @param int    $size Requested icon size.
	 * @return string
	 */
	public function filter_book_site_icon_url( string $url, int $size = 512 ): string {
		$context = $this->resolve_singular_book_icon_context();
		if ( null !== $context ) {
			return $context['icon_url'];
		}

		return $url;
	}

	/**
	 * Override site icon meta tags with the book's icon on single Book and Chapter pages.
	 *
	 * @param array<int, string> $meta_tags Existing icon meta tags.
	 * @return array<int, string>
	 */
	public function filter_book_site_icon_meta_tags( array $meta_tags ): array {
		$context = $this->resolve_singular_book_icon_context();
		if ( null === $context ) {
			return $meta_tags;
		}

		$escaped_url = \esc_url( $context['icon_url'] );

		return array(
			sprintf( '<link rel="icon" href="%s" />', $escaped_url ),
			sprintf( '<link rel="apple-touch-icon" href="%s" />', $escaped_url ),
		);
	}

	/**
	 * Remove the blog posts section on Modern Publishing.
	 *
	 * @param string               $block_content Rendered block HTML.
	 * @param array<string, mixed> $block         Parsed block array.
	 * @return string
	 */
	public function suppress_flash_hero( string $block_content, array $block ): string {
		if (
			isset( $block['blockName'] )
			&& 'core/group' === $block['blockName']
			&& isset( $block['attrs']['anchor'] )
			&& 'blog-posts' === $block['attrs']['anchor']
		) {
			if ( \is_category() ) {
				$cat_id = (int) \get_queried_object_id();
				if ( $cat_id > 0 ) {
					return $this->render_book_cards_query( array( 'cat' => $cat_id ) );
				}
			}
			if ( \is_tag() ) {
				$tag_id = (int) \get_queried_object_id();
				if ( $tag_id > 0 ) {
					return $this->render_book_cards_query( array( 'tag_id' => $tag_id ) );
				}
			}
			return '';
		}

		return $block_content;
	}

	/**
	 * Make the single book or chapter cover clickable and open a zoomable preview dialog.
	 * On chapter pages, falls back to (and prefers) the parent book's cover art.
	 *
	 * @param string               $block_content Rendered block HTML.
	 * @param array<string, mixed> $block         Parsed block array.
	 * @return string
	 */
	public function enhance_single_book_cover( string $block_content, array $block ): string {
		if (
			! isset( $block['blockName'] )
			|| 'core/post-featured-image' !== $block['blockName']
			|| ! \is_singular( array( BookPostTypeService::POST_TYPE, ChapterPostTypeService::POST_TYPE ) )
		) {
			return $block_content;
		}

		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 ) {
			return $block_content;
		}

		$cover_post_id = $post_id;
		if ( ChapterPostTypeService::POST_TYPE === \get_post_type( $post_id ) ) {
			$book_id = (int) \get_post_meta( $post_id, '_mwp_chapter_book_id', true );
			if ( $book_id > 0 && \has_post_thumbnail( $book_id ) ) {
				$cover_post_id = $book_id;
				$block_content = '<figure class="wp-block-post-featured-image" style="border-radius:4px">'
					. \get_the_post_thumbnail( $book_id, 'large', array( 'style' => 'border-radius:4px;' ) )
					. '</figure>';
			}
		}

		if ( '' === trim( $block_content ) || ! \has_post_thumbnail( $cover_post_id ) ) {
			return $block_content;
		}

		$full_url = (string) \wp_get_attachment_image_url( (int) \get_post_thumbnail_id( $cover_post_id ), 'full' );
		if ( '' === $full_url ) {
			return $block_content;
		}

		$title = (string) \get_the_title( $cover_post_id );

		ob_start();
		?>
		<style>
			.mwp-book-cover-trigger {
				display: block;
				width: 100%;
				padding: 0;
				margin: 0;
				border: 0;
				background: transparent;
				cursor: zoom-in;
				border-radius: 4px;
			}
			.mwp-book-cover-trigger .wp-block-post-featured-image {
				margin: 0 !important;
				max-height: none !important;
				height: auto !important;
				overflow: visible !important;
			}
			.mwp-book-cover-trigger .wp-block-post-featured-image img {
				display: block !important;
				width: 100% !important;
				height: auto !important;
				max-height: none !important;
				object-fit: contain !important;
			}
			.mwp-book-cover-trigger:focus-visible {
				outline: 3px solid #15868F;
				outline-offset: 4px;
			}
			.mwp-book-cover-dialog {
				border: 0;
				border-radius: 8px;
				padding: 0;
				width: min(92vw, 960px);
				max-height: 92vh;
				background: #1A1D21;
				color: #FFFFFF;
				box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
			}
			.mwp-book-cover-dialog::backdrop {
				background: rgba(0, 0, 0, 0.8);
			}
			.mwp-book-cover-dialog__inner {
				display: flex;
				flex-direction: column;
				max-height: 92vh;
			}
			.mwp-book-cover-dialog__toolbar {
				display: flex;
				align-items: center;
				justify-content: space-between;
				gap: 0.75rem;
				padding: 0.75rem 1rem;
				background: #111417;
				border-bottom: 1px solid #2D3239;
			}
			.mwp-book-cover-dialog__controls {
				display: flex;
				align-items: center;
				gap: 0.5rem;
			}
			.mwp-book-cover-dialog__btn {
				min-width: 44px;
				min-height: 44px;
				padding: 0 0.85rem;
				border: 1px solid #3B424B;
				border-radius: 4px;
				background: #24292F;
				color: #FFFFFF;
				font-size: 0.95rem;
				font-weight: 600;
				cursor: pointer;
			}
			.mwp-book-cover-dialog__btn:hover:not(:disabled) {
				background: #15868F;
				border-color: #15868F;
			}
			.mwp-book-cover-dialog__btn:disabled {
				opacity: 0.45;
				cursor: not-allowed;
			}
			.mwp-book-cover-dialog__btn:focus-visible {
				outline: 2px solid #15868F;
				outline-offset: 2px;
			}
			.mwp-book-cover-dialog__zoom-label {
				font-size: 0.9rem;
				color: #D0D7DE;
				min-width: 3.2rem;
				text-align: center;
			}
			.mwp-book-cover-dialog__viewport {
				overflow: auto;
				padding: 1.25rem;
				text-align: center;
				flex: 1;
			}
			.mwp-book-cover-dialog__img {
				display: block;
				margin: 0 auto;
				max-width: 100%;
				max-height: calc(90vh - 5rem);
				height: auto;
				border-radius: 4px;
			}
		</style>
		<button type="button" class="mwp-book-cover-trigger" id="mwp-book-cover-trigger" aria-label="<?php echo \esc_attr( sprintf( 'Zoom in on cover of %s', $title ) ); ?>">
			<?php echo $block_content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</button>
		<dialog class="mwp-book-cover-dialog" id="mwp-book-cover-dialog" aria-label="<?php echo \esc_attr( sprintf( 'Cover preview for %s', $title ) ); ?>">
			<div class="mwp-book-cover-dialog__inner">
				<div class="mwp-book-cover-dialog__toolbar">
					<div class="mwp-book-cover-dialog__controls">
						<button type="button" class="mwp-book-cover-dialog__btn" id="mwp-cover-zoom-out" aria-label="Zoom out">-</button>
						<button type="button" class="mwp-book-cover-dialog__btn" id="mwp-cover-zoom-reset" aria-label="Reset zoom to fit">Fit</button>
						<button type="button" class="mwp-book-cover-dialog__btn" id="mwp-cover-zoom-in" aria-label="Zoom in">+</button>
						<span class="mwp-book-cover-dialog__zoom-label" id="mwp-cover-zoom-label" aria-live="polite">Fit</span>
					</div>
					<button type="button" class="mwp-book-cover-dialog__btn" id="mwp-cover-close" aria-label="Close cover preview">Close</button>
				</div>
				<div class="mwp-book-cover-dialog__viewport">
					<img class="mwp-book-cover-dialog__img" id="mwp-cover-dialog-img" src="<?php echo \esc_url( $full_url ); ?>" alt="<?php echo \esc_attr( sprintf( 'Full-size cover of %s', $title ) ); ?>" />
				</div>
			</div>
		</dialog>
		<script>
			(function () {
				var trigger = document.getElementById('mwp-book-cover-trigger');
				var dialog = document.getElementById('mwp-book-cover-dialog');
				var closeBtn = document.getElementById('mwp-cover-close');
				var zoomInBtn = document.getElementById('mwp-cover-zoom-in');
				var zoomOutBtn = document.getElementById('mwp-cover-zoom-out');
				var zoomResetBtn = document.getElementById('mwp-cover-zoom-reset');
				var zoomLabel = document.getElementById('mwp-cover-zoom-label');
				var img = document.getElementById('mwp-cover-dialog-img');
				if (!trigger || !dialog || !img) return;

				var levels = [0, 100, 150, 200, 250, 300];
				var levelIndex = 0;

				function applyZoom() {
					var level = levels[levelIndex];
					if (level === 0) {
						img.style.width = '';
						img.style.maxWidth = '100%';
						img.style.maxHeight = 'calc(90vh - 5rem)';
						img.style.cursor = 'zoom-in';
						zoomLabel.textContent = 'Fit';
					} else {
						img.style.maxWidth = 'none';
						img.style.maxHeight = 'none';
						img.style.width = level + '%';
						img.style.cursor = levelIndex === levels.length - 1 ? 'zoom-out' : 'zoom-in';
						zoomLabel.textContent = level + '%';
					}
					zoomOutBtn.disabled = levelIndex === 0;
					zoomInBtn.disabled = levelIndex === levels.length - 1;
				}

				trigger.addEventListener('click', function () {
					levelIndex = 0;
					applyZoom();
					dialog.showModal();
				});

				closeBtn.addEventListener('click', function () {
					dialog.close();
				});

				dialog.addEventListener('click', function (e) {
					if (e.target === dialog) {
						dialog.close();
					}
				});

				zoomInBtn.addEventListener('click', function () {
					if (levelIndex < levels.length - 1) {
						levelIndex += 1;
						applyZoom();
					}
				});

				zoomOutBtn.addEventListener('click', function () {
					if (levelIndex > 0) {
						levelIndex -= 1;
						applyZoom();
					}
				});

				zoomResetBtn.addEventListener('click', function () {
					levelIndex = 0;
					applyZoom();
				});

				img.addEventListener('click', function () {
					levelIndex = levelIndex < levels.length - 1 ? levelIndex + 1 : 0;
					applyZoom();
				});
			})();
		</script>
		<?php
		return (string) ob_get_clean();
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
			'mwp-publishing/book-meta',
			array(
				'render_callback' => array( $this, 'render_book_meta' ),
			)
		);

		\register_block_type(
			'mwp-publishing/book-actions',
			array(
				'render_callback' => array( $this, 'render_book_actions' ),
			)
		);

		\register_block_type(
			'mwp-publishing/book-subtitle',
			array(
				'render_callback' => array( $this, 'render_book_subtitle' ),
			)
		);

		\register_block_type(
			'mwp-publishing/book-details',
			array(
				'render_callback' => array( $this, 'render_book_details' ),
			)
		);

		\register_block_type(
			'mwp-publishing/chapter-subtitle',
			array(
				'render_callback' => array( $this, 'render_chapter_subtitle' ),
			)
		);

		\register_block_type(
			'mwp-publishing/chapter-actions',
			array(
				'render_callback' => array( $this, 'render_chapter_actions' ),
			)
		);

		\register_block_type(
			'mwp-publishing/chapter-nav',
			array(
				'render_callback' => array( $this, 'render_chapter_nav' ),
			)
		);
	}

	/**
	 * Render all published books as content cards linking to their posts.
	 *
	 * @return string
	 */
	public function render_book_cards(): string {
		return $this->render_book_cards_query();
	}

	/**
	 * Render published books matching optional query arguments as content cards.
	 *
	 * @param array<string, mixed> $extra_args Optional WP_Query / get_posts overrides.
	 * @return string
	 */
	private function render_book_cards_query( array $extra_args = array() ): string {
		$query_args = array_merge(
			array(
				'post_type'      => BookPostTypeService::POST_TYPE,
				'post_status'    => 'publish',
				'posts_per_page' => -1,
				'orderby'        => 'modified',
				'order'          => 'DESC',
			),
			$extra_args
		);

		$books = \get_posts( $query_args );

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
					$subtitle   = (string) \get_post_meta( $book->ID, '_mwp_book_subtitle', true );
					$author     = (string) \get_post_meta( $book->ID, '_mwp_book_author', true );
					$year       = (string) \get_post_meta( $book->ID, '_mwp_book_year', true );
					$version    = (string) \get_post_meta( $book->ID, '_mwp_book_version', true );
					$amazon_url = trim( (string) \get_post_meta( $book->ID, '_mwp_book_amazon_url', true ) );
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
							<div class="mwp-book-card__main">
								<div class="wp-block-group antigravity-card__content">
									<h3 class="wp-block-post-title" style="font-size:1.5rem;font-weight:400;line-height:1.25;margin-top:0;margin-bottom:0.25rem">
										<a href="<?php echo \esc_url( $permalink ); ?>"><?php echo \esc_html( $title ); ?></a>
									</h3>
									<?php if ( '' !== $subtitle ) : ?>
										<p style="font-size:0.9375rem;color:var(--wp--preset--color--contrast-secondary);margin:0 0 0.35rem"><?php echo \esc_html( $subtitle ); ?></p>
									<?php endif; ?>
									<?php if ( ! empty( $meta_parts ) ) : ?>
										<p style="font-size:0.75rem;color:var(--wp--preset--color--muted);margin:0"><?php echo \esc_html( implode( ' · ', $meta_parts ) ); ?></p>
									<?php endif; ?>
								</div>
								<?php if ( '' !== $thumb_html ) : ?>
									<figure class="wp-block-post-featured-image antigravity-card__media">
										<a href="<?php echo \esc_url( $permalink ); ?>" aria-label="<?php echo \esc_attr( $title ); ?>">
											<?php echo $thumb_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
										</a>
									</figure>
								<?php endif; ?>
							</div>
							<div class="mwp-book-card__actions">
								<?php echo $this->render_read_button( (int) $book->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
								<?php echo $this->render_download_button( (int) $book->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
								<?php
								if ( '' !== $amazon_url ) {
									echo $this->render_amazon_button( $amazon_url, true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
								}
								?>
							</div>
						</article>
					</li>
				<?php endforeach; ?>
			</ul>
		</section>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render the book action buttons row (Buy if set, plus Read).
	 *
	 * @return string
	 */
	public function render_book_actions(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || BookPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$amazon_url = trim( (string) \get_post_meta( $post_id, '_mwp_book_amazon_url', true ) );

		ob_start();
		echo $this->render_cta_button_styles(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
		<div class="mwp-book-actions" role="group" aria-label="<?php \esc_attr_e( 'Book actions', 'mwp-publishing' ); ?>">
			<?php
			if ( '' !== $amazon_url ) {
				echo $this->render_amazon_button( $amazon_url, true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			}
			echo $this->render_read_button( $post_id ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			echo $this->render_download_button( $post_id ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			?>
		</div>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render cleaned-up book metadata box underneath the cover art.
	 *
	 * @return string
	 */
	public function render_book_meta(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || BookPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$meta_items = array(
			'Author'    => (string) \get_post_meta( $post_id, '_mwp_book_author', true ),
			'Publisher' => (string) \get_post_meta( $post_id, '_mwp_book_publisher', true ),
			'Year'      => (string) \get_post_meta( $post_id, '_mwp_book_year', true ),
			'Version'   => (string) \get_post_meta( $post_id, '_mwp_book_version', true ),
			'Language'  => (string) \get_post_meta( $post_id, '_mwp_book_language', true ),
			'Status'    => (string) \get_post_meta( $post_id, '_mwp_book_status', true ),
		);

		$meta_items = array_filter(
			$meta_items,
			static function ( string $value ): bool {
				return '' !== trim( $value );
			}
		);

		if ( empty( $meta_items ) ) {
			return '';
		}

		ob_start();
		?>
		<dl class="mwp-book-meta" style="margin:1.25rem 0 0;padding:0.875rem 1rem;background:var(--wp--preset--color--surface);border:1px solid rgba(128,128,128,0.22);border-radius:6px;display:grid;grid-template-columns:auto 1fr;gap:0.5rem 1rem;align-items:baseline;font-size:0.875rem">
			<?php foreach ( $meta_items as $label => $value ) : ?>
				<dt style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.04em;color:var(--wp--preset--color--muted);margin:0"><?php echo \esc_html( $label ); ?></dt>
				<dd style="margin:0;font-weight:500;text-align:right;overflow-wrap:anywhere"><?php echo \esc_html( $value ); ?></dd>
			<?php endforeach; ?>
		</dl>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render shared CTA button styles once per request.
	 *
	 * @return string
	 */
	private function render_cta_button_styles(): string {
		if ( self::$amazon_styles_rendered ) {
			return '';
		}
		self::$amazon_styles_rendered = true;

		ob_start();
		?>
		<style>
			.mwp-book-actions {
				display: flex;
				flex-wrap: wrap;
				align-items: center;
				gap: 0.75rem;
			}
			.mwp-book-amazon-cta {
				position: relative;
				z-index: 2;
				margin: 1.25rem 0 0;
			}
			.mwp-book-amazon-cta--card {
				margin: 0;
				width: auto;
			}
			.mwp-book-amazon-btn,
			.mwp-book-read-btn {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				gap: 0.45rem;
				width: 100%;
				min-height: 44px;
				padding: 0.625rem 1.25rem;
				box-sizing: border-box;
				border-radius: 9999px;
				font-family: inherit;
				font-size: 0.9375rem;
				font-weight: 500;
				line-height: 1.25;
				text-align: center;
				text-decoration: none;
				cursor: pointer;
			}
			.mwp-book-amazon-btn {
				background-color: #FFD814;
				border: 1px solid #FCD200;
				color: #0F1111;
				box-shadow: 0 2px 5px 0 rgba(213, 217, 217, 0.5);
			}
			.mwp-book-read-btn {
				position: relative;
				z-index: 2;
				width: auto;
				padding: 0.5rem 1.125rem;
				font-size: 0.875rem;
				background: linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 100%);
				border: 1px solid rgba(255, 255, 255, 0.22);
				color: #ffffff;
				backdrop-filter: blur(16px) saturate(180%);
				-webkit-backdrop-filter: blur(16px) saturate(180%);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 4px 20px -2px rgba(0, 0, 0, 0.35), 0 0 12px 0 rgba(255, 255, 255, 0.05);
				transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
			}
			.mwp-book-amazon-cta--card .mwp-book-amazon-btn {
				width: auto;
				padding: 0.5rem 1.125rem;
				font-size: 0.875rem;
			}
			.mwp-book-amazon-btn:hover {
				background-color: #F7CA00;
				border-color: #F2C200;
				color: #0F1111;
				text-decoration: none;
			}
			.mwp-book-read-btn:hover {
				background: linear-gradient(135deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.09) 100%);
				border-color: rgba(255, 255, 255, 0.38);
				color: #ffffff;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.5), 0 8px 24px -2px rgba(0, 0, 0, 0.4), 0 0 20px 0 rgba(255, 255, 255, 0.12);
				transform: translateY(-1.5px);
				text-decoration: none;
			}
			.mwp-book-amazon-btn:active {
				background-color: #F0B800;
				border-color: #008296;
				box-shadow: 0 0 0 3px #C8F3FA, 0 1px 2px rgba(15, 17, 17, 0.15) inset;
				color: #0F1111;
			}
			.mwp-book-read-btn:active {
				transform: translateY(0) scale(0.98);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.15), 0 2px 8px -1px rgba(0, 0, 0, 0.3);
			}
			.mwp-book-amazon-btn:focus-visible {
				outline: 2px solid #007185;
				outline-offset: 2px;
				color: #0F1111;
			}
			.mwp-book-read-btn:focus-visible {
				outline: 2px solid currentColor;
				outline-offset: 2px;
			}
			.mwp-book-amazon-btn svg,
			.mwp-book-read-btn svg {
				flex-shrink: 0;
			}
			:root[data-theme="light"] .mwp-book-read-btn {
				background: rgba(15, 17, 17, 0.06);
				border-color: rgba(15, 17, 17, 0.22);
				color: #0F1111;
				box-shadow: 0 2px 5px 0 rgba(15, 17, 17, 0.08);
			}
			:root[data-theme="light"] .mwp-book-read-btn:hover {
				background: rgba(15, 17, 17, 0.12);
				border-color: rgba(15, 17, 17, 0.36);
				color: #0F1111;
				box-shadow: 0 4px 12px rgba(15, 17, 17, 0.12);
			}
			@media (prefers-color-scheme: light) {
				:root:not([data-theme="dark"]) .mwp-book-read-btn {
					background: rgba(15, 17, 17, 0.06);
					border-color: rgba(15, 17, 17, 0.22);
					color: #0F1111;
					box-shadow: 0 2px 5px 0 rgba(15, 17, 17, 0.08);
				}
				:root:not([data-theme="dark"]) .mwp-book-read-btn:hover {
					background: rgba(15, 17, 17, 0.12);
					border-color: rgba(15, 17, 17, 0.36);
					color: #0F1111;
					box-shadow: 0 4px 12px rgba(15, 17, 17, 0.12);
				}
			}
		</style>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render a "Read" action button intended to open the book in the reader.
	 *
	 * @param int $post_id Book post ID.
	 * @return string
	 */
	private function render_read_button( int $post_id ): string {
		$slug       = (string) \get_post_field( 'post_name', $post_id );
		$title      = (string) \get_the_title( $post_id );
		$author     = (string) \get_post_meta( $post_id, '_mwp_book_author', true );
		$pdf_id     = (int) \get_post_meta( $post_id, '_mwp_book_interior_pdf_id', true );
		$pdf_url    = $pdf_id > 0 ? (string) \wp_get_attachment_url( $pdf_id ) : '';

		ob_start();
		echo $this->render_cta_button_styles(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
		<button type="button" class="mwp-book-read-btn wp-element-button mwp-book-reader-trigger" data-book-id="<?php echo \esc_attr( (string) $post_id ); ?>" data-book-slug="<?php echo \esc_attr( $slug ); ?>" data-book-title="<?php echo \esc_attr( $title ); ?>" data-book-author="<?php echo \esc_attr( $author ); ?>" data-pdf-url="<?php echo \esc_url( $pdf_url ); ?>">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
				<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
			</svg>
			<span><?php \esc_html_e( 'Read', 'mwp-publishing' ); ?></span>
		</button>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render a "Read" CTA button linking to the book page.
	 *
	 * @param string $permalink Target book page URL.
	 * @return string
	 */
	private function render_read_now_button( string $permalink ): string {
		$safe_url = \esc_url( trim( $permalink ) );
		if ( '' === $safe_url ) {
			return '';
		}

		ob_start();
		echo $this->render_cta_button_styles(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
		<a href="<?php echo $safe_url; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>" class="mwp-book-read-btn wp-element-button">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
				<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
			</svg>
			<span><?php \esc_html_e( 'Read', 'mwp-publishing' ); ?></span>
		</a>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render a "Download" action button for a book.
	 *
	 * @param int $post_id Book post ID.
	 * @return string
	 */
	private function render_download_button( int $post_id ): string {
		$slug = (string) \get_post_field( 'post_name', $post_id );

		ob_start();
		echo $this->render_cta_button_styles(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
		<button type="button" class="mwp-book-read-btn mwp-book-download-btn wp-element-button mwp-book-download-trigger" data-book-id="<?php echo \esc_attr( (string) $post_id ); ?>" data-book-slug="<?php echo \esc_attr( $slug ); ?>">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
				<polyline points="7 10 12 15 17 10"></polyline>
				<line x1="12" y1="15" x2="12" y2="3"></line>
			</svg>
			<span><?php \esc_html_e( 'Download', 'mwp-publishing' ); ?></span>
		</button>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render an Amazon-styled "Buy" CTA button.
	 *
	 * @param string $amazon_url Target Amazon product URL.
	 * @param bool   $compact    Whether to render compactly inside a catalogue card.
	 * @return string
	 */
	private function render_amazon_button( string $amazon_url, bool $compact = false ): string {
		$safe_url = \esc_url( trim( $amazon_url ) );
		if ( '' === $safe_url ) {
			return '';
		}

		ob_start();
		echo $this->render_cta_button_styles(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		$wrapper_class = $compact ? 'mwp-book-amazon-cta mwp-book-amazon-cta--card' : 'mwp-book-amazon-cta';
		?>
		<div class="<?php echo \esc_attr( $wrapper_class ); ?>">
			<a href="<?php echo $safe_url; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>" class="mwp-book-amazon-btn" target="_blank" rel="noopener noreferrer">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="9" cy="21" r="1"></circle>
					<circle cx="20" cy="21" r="1"></circle>
					<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
				</svg>
				<span><?php \esc_html_e( 'Buy', 'mwp-publishing' ); ?></span>
			</a>
		</div>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render the book subtitle and author byline underneath the title on single Book pages.
	 *
	 * @return string
	 */
	public function render_book_subtitle(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || BookPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$subtitle = trim( (string) \get_post_meta( $post_id, '_mwp_book_subtitle', true ) );
		$author   = trim( (string) \get_post_meta( $post_id, '_mwp_book_author', true ) );

		if ( '' === $subtitle && '' === $author ) {
			return '';
		}

		ob_start();
		if ( '' !== $subtitle ) {
			printf(
				'<h2 class="mwp-book-subtitle" style="font-size:clamp(1.375rem,2.5vw,1.875rem);font-weight:500;line-height:1.3;letter-spacing:-0.015em;color:var(--wp--preset--color--contrast);margin:0">%s</h2>',
				\esc_html( $subtitle )
			);
		}
		if ( '' !== $author ) {
			printf(
				'<p class="mwp-book-byline" style="font-size:0.9375rem;color:var(--wp--preset--color--muted);margin:0">%s</p>',
				\esc_html( sprintf( \__( 'by %s', 'mwp-publishing' ), $author ) )
			);
		}

		return (string) ob_get_clean();
	}

	/**
	 * Render Table of Contents on single Book pages.
	 *
	 * Prefers linked `chapter` CPT posts ordered by `menu_order` and falls back
	 * to the legacy `_mwp_book_chapters` JSON manifest when no chapters exist.
	 *
	 * @return string
	 */
	public function render_book_details(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || BookPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$chapter_posts = ChapterPostTypeService::get_chapters_for_book( $post_id );
		$chapters_raw  = (string) \get_post_meta( $post_id, '_mwp_book_chapters', true );
		$chapters      = json_decode( $chapters_raw, true );

		ob_start();
		?>
		<div class="mwp-book-details">
			<?php if ( ! empty( $chapter_posts ) ) : ?>
				<style>
					.mwp-book-toc-list {
						list-style: none;
						padding: 0;
						margin: 0;
						display: flex;
						flex-direction: column;
						gap: 0.75rem;
					}
					.mwp-book-toc-item {
						margin: 0;
					}
					.mwp-book-toc-link {
						display: flex;
						align-items: center;
						justify-content: space-between;
						gap: 1rem;
						padding: 0.9rem 1rem;
						min-height: 44px;
						border: 1px solid var(--wp--preset--color--border, rgba(128, 128, 128, 0.25));
						border-radius: 6px;
						background: var(--wp--preset--color--surface, transparent);
						text-decoration: none;
						color: inherit;
						cursor: pointer;
					}
					.mwp-book-toc-link:hover {
						border-color: #15868F;
						background: rgba(21, 134, 143, 0.06);
					}
					.mwp-book-toc-link:focus-visible {
						outline: 2px solid #15868F;
						outline-offset: 2px;
					}
					.mwp-book-toc-item__main {
						display: flex;
						align-items: flex-start;
						gap: 0.75rem;
						min-width: 0;
						flex: 1;
					}
					.mwp-book-toc-item__text {
						min-width: 0;
					}
					.mwp-book-toc-item__title {
						display: block;
						font-weight: 600;
						font-size: 1rem;
						line-height: 1.35;
					}
					.mwp-book-toc-link:hover .mwp-book-toc-item__title {
						color: #15868F;
					}
					.mwp-book-toc-item__subheader {
						margin: 0.25rem 0 0;
						font-size: 0.875rem;
						line-height: 1.45;
						color: var(--wp--preset--color--contrast-secondary);
					}
					.mwp-book-toc-item__chevron {
						flex-shrink: 0;
						color: var(--wp--preset--color--muted, #6b7280);
					}
					.mwp-book-toc-link:hover .mwp-book-toc-item__chevron {
						color: #15868F;
					}
				</style>
				<section aria-label="<?php \esc_attr_e( 'Table of Contents', 'mwp-publishing' ); ?>" style="margin-top:2rem">
					<ol class="mwp-book-toc-list">
						<?php foreach ( $chapter_posts as $chapter ) : ?>
							<?php
							$source_file   = (string) \get_post_meta( $chapter->ID, '_mwp_chapter_source_file', true );
							$chapter_title = (string) \get_the_title( $chapter->ID );
							if ( self::is_front_matter_entry( $source_file, $chapter_title ) ) {
								continue;
							}
							$chapter_url       = (string) \get_permalink( $chapter->ID );
							$chapter_subheader = trim( (string) \get_post_meta( $chapter->ID, '_mwp_chapter_subheader', true ) );
							?>
							<li class="mwp-book-toc-item">
								<a class="mwp-book-toc-link" href="<?php echo \esc_url( $chapter_url ); ?>">
									<span class="mwp-book-toc-item__main">
										<span class="mwp-book-toc-item__text">
											<span class="mwp-book-toc-item__title"><?php echo \esc_html( $chapter_title ); ?></span>
											<?php if ( '' !== $chapter_subheader ) : ?>
												<span class="mwp-book-toc-item__subheader" style="display:block"><?php echo \esc_html( $chapter_subheader ); ?></span>
											<?php endif; ?>
										</span>
									</span>
									<svg class="mwp-book-toc-item__chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
										<polyline points="9 18 15 12 9 6"></polyline>
									</svg>
								</a>
							</li>
						<?php endforeach; ?>
					</ol>
				</section>
			<?php elseif ( is_array( $chapters ) && ! empty( $chapters ) ) : ?>
				<section aria-label="<?php \esc_attr_e( 'Table of Contents', 'mwp-publishing' ); ?>" style="margin-top:2rem">
					<ol style="padding-left:1.5rem;line-height:1.7">
						<?php foreach ( $chapters as $chapter ) : ?>
							<?php
							$chapter_file  = is_array( $chapter ) && isset( $chapter['file'] ) ? (string) $chapter['file'] : '';
							$chapter_title = is_array( $chapter ) && isset( $chapter['title'] )
								? (string) $chapter['title']
								: (string) $chapter;
							if ( self::is_front_matter_entry( $chapter_file, $chapter_title ) ) {
								continue;
							}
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

	/**
	 * Render chapter subheader on single Chapter pages.
	 *
	 * @return string
	 */
	public function render_chapter_subtitle(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || ChapterPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$subheader = trim( (string) \get_post_meta( $post_id, '_mwp_chapter_subheader', true ) );
		if ( '' === $subheader ) {
			return '';
		}

		ob_start();
		?>
		<div class="mwp-chapter-subtitle-wrap" style="display:flex;flex-direction:column;gap:0.5rem">
			<h2 class="mwp-chapter-subheader" style="font-size:clamp(1.375rem,2.5vw,1.875rem);font-weight:500;line-height:1.3;letter-spacing:-0.015em;color:var(--wp--preset--color--contrast);margin:0">
				<?php echo \esc_html( $subheader ); ?>
			</h2>
		</div>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render the Buy (if set), Read, and Download CTA buttons on single Chapter pages.
	 *
	 * @return string
	 */
	public function render_chapter_actions(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || ChapterPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$book_id    = (int) \get_post_meta( $post_id, '_mwp_chapter_book_id', true );
		$amazon_url = $book_id > 0 ? trim( (string) \get_post_meta( $book_id, '_mwp_book_amazon_url', true ) ) : '';

		ob_start();
		echo $this->render_cta_button_styles(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
		<div class="mwp-book-actions" role="group" aria-label="<?php \esc_attr_e( 'Chapter actions', 'mwp-publishing' ); ?>">
			<?php
			if ( '' !== $amazon_url ) {
				echo $this->render_amazon_button( $amazon_url, true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			}
			?>
			<a href="#chapter-content" class="mwp-book-read-btn wp-element-button">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
					<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
				</svg>
				<span><?php \esc_html_e( 'Read', 'mwp-publishing' ); ?></span>
			</a>
			<?php echo $this->render_download_button( $book_id > 0 ? $book_id : $post_id ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Render Previous / Book TOC / Next chapter navigation on single Chapter pages.
	 *
	 * @return string
	 */
	public function render_chapter_nav(): string {
		$post_id = (int) \get_the_ID();
		if ( $post_id <= 0 || ChapterPostTypeService::POST_TYPE !== \get_post_type( $post_id ) ) {
			return '';
		}

		$book_id = (int) \get_post_meta( $post_id, '_mwp_chapter_book_id', true );
		if ( $book_id <= 0 ) {
			return '';
		}

		$chapters = ChapterPostTypeService::get_chapters_for_book( $book_id );
		$prev     = null;
		$next     = null;

		foreach ( $chapters as $index => $chapter ) {
			if ( (int) $chapter->ID === $post_id ) {
				if ( $index > 0 ) {
					$prev = $chapters[ $index - 1 ];
				}
				if ( isset( $chapters[ $index + 1 ] ) ) {
					$next = $chapters[ $index + 1 ];
				}
				break;
			}
		}

		ob_start();
		?>
		<nav class="wp-block-group single-post-navigation single-post-navigation--icons single-book-hero-nav" aria-label="<?php \esc_attr_e( 'Chapter Navigation', 'mwp-publishing' ); ?>">
			<?php if ( $prev instanceof \WP_Post ) : ?>
				<?php $prev_label = sprintf( /* translators: %s: chapter title */ \__( 'Previous: %s', 'mwp-publishing' ), $prev->post_title ); ?>
				<div class="post-navigation-link-previous">
					<a href="<?php echo \esc_url( (string) \get_permalink( $prev->ID ) ); ?>" rel="prev" class="theme-toggle-btn" aria-label="<?php echo \esc_attr( $prev_label ); ?>" title="<?php echo \esc_attr( $prev_label ); ?>">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
					</a>
				</div>
			<?php endif; ?>
			<?php $book_title = (string) \get_the_title( $book_id ); ?>
			<p class="single-post-navigation__all">
				<a href="<?php echo \esc_url( (string) \get_permalink( $book_id ) ); ?>" class="theme-toggle-btn" aria-label="<?php echo \esc_attr( $book_title ); ?>" title="<?php echo \esc_attr( $book_title ); ?>">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
				</a>
			</p>
			<?php if ( $next instanceof \WP_Post ) : ?>
				<?php $next_label = sprintf( /* translators: %s: chapter title */ \__( 'Next: %s', 'mwp-publishing' ), $next->post_title ); ?>
				<div class="post-navigation-link-next">
					<a href="<?php echo \esc_url( (string) \get_permalink( $next->ID ) ); ?>" rel="next" class="theme-toggle-btn" aria-label="<?php echo \esc_attr( $next_label ); ?>" title="<?php echo \esc_attr( $next_label ); ?>">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
					</a>
				</div>
			<?php endif; ?>
		</nav>
		<?php
		return (string) ob_get_clean();
	}

	/**
	 * Determine whether a TOC entry represents Front Matter.
	 *
	 * @param string $file  Source filename.
	 * @param string $title Chapter title.
	 * @return bool
	 */
	private static function is_front_matter_entry( string $file, string $title ): bool {
		if ( '' !== $file && false !== stripos( $file, 'front-matter' ) ) {
			return true;
		}
		return 0 === strcasecmp( trim( $title ), 'Front Matter' );
	}
}

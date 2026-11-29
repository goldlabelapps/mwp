<?php
/**
 * Govmint Theme Bootstrap
 *
 * Implements modern WordPress 6.7+ Full Site Editing theme supports,
 * global accessibility stylesheets, GDS Transport webfont integration,
 * Interactivity API super-navigation module, and conditional per-block style enqueuing.
 *
 * @package ModernWordPress\Theme\Govmint
 */

declare(strict_types=1);

namespace ModernWordPress\Theme\Govmint;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register core theme supports.
 *
 * @return void
 */
function setup(): void {
	\add_theme_support( 'wp-block-styles' );
	\add_theme_support( 'editor-styles' );
	\add_editor_style( 'assets/css/global/accessibility.css' );
	\add_theme_support( 'responsive-embeds' );
	\add_theme_support(
		'custom-logo',
		[
			'height'      => 60,
			'width'       => 160,
			'flex-height' => true,
			'flex-width'  => true,
		]
	);

	// Govmint strictly suppresses featured images (GDS editorial baseline).
	\remove_theme_support( 'post-thumbnails' );
}
\add_action( 'after_setup_theme', __NAMESPACE__ . '\\setup' );

// Suppress any featured image or post thumbnail rendering in Govmint theme content body.
\add_filter( 'mwp_display_featured_images', '__return_false' );
\add_filter( 'render_block_core/post-featured-image', '__return_empty_string', 999 );
\add_filter( 'post_thumbnail_html', '__return_empty_string', 999 );

/**
 * Retrieve the canonical single featured image and Open Graph image URL for Govmint.
 *
 * @return string Image URL.
 */
function get_default_og_image_url(): string {
	$theme_dir = \get_template_directory();
	$theme_uri = \get_template_directory_uri();
	$img_rel   = '/assets/images/og-govmint.png';

	return \file_exists( $theme_dir . $img_rel )
		? $theme_uri . $img_rel
		: \home_url( '/wp-content/themes/mwp_govmint/assets/images/og-govmint.png' );
}

/**
 * Filter featured image fallback URL for Govmint theme.
 *
 * @param string   $url     Existing fallback image URL.
 * @param int|null $post_id Post ID if in singular query.
 * @return string Resolved image URL.
 */
function filter_fallback_image_url( string $url, ?int $post_id = null ): string {
	unset( $post_id );
	$template   = \function_exists( 'get_template' ) ? (string) \get_template() : '';
	$stylesheet = \function_exists( 'get_stylesheet' ) ? (string) \get_stylesheet() : '';
	if ( 'mwp_govmint' === $template || 'mwp_govmint' === $stylesheet ) {
		return get_default_og_image_url();
	}
	return $url;
}
\add_filter( 'mwp_featured_image_fallback_url', __NAMESPACE__ . '\\filter_fallback_image_url', 10, 2 );

/**
 * Render fallback Open Graph & Twitter card meta tags in document head if mwp-core is inactive.
 *
 * @return void
 */
function render_standalone_og_meta(): void {
	if ( \class_exists( '\ModernWordPress\Core\Services\FeaturedImageService' ) ) {
		return;
	}

	$post_id   = (int) \get_the_ID();
	$image_url = get_default_og_image_url();
	$title     = \is_singular() && $post_id > 0
		? (string) \get_the_title( $post_id )
		: ( \function_exists( 'wp_get_document_title' ) ? (string) \wp_get_document_title() : (string) \get_bloginfo( 'name' ) );
	$type      = \is_singular() ? 'article' : 'website';

	echo "\n<!-- Govmint // Open Graph & Social Cards -->\n";
	\printf( '<meta property="og:title" content="%s" />' . "\n", \esc_attr( $title ) );
	\printf( '<meta property="og:type" content="%s" />' . "\n", \esc_attr( $type ) );
	\printf( '<meta property="og:image" content="%s" />' . "\n", \esc_url( $image_url ) );
	\printf( '<meta property="og:image:width" content="1200" />' . "\n" );
	\printf( '<meta property="og:image:height" content="630" />' . "\n" );
	\printf( '<meta property="og:image:type" content="image/png" />' . "\n" );
	echo '<meta name="twitter:card" content="summary_large_image" />' . "\n";
	\printf( '<meta name="twitter:title" content="%s" />' . "\n", \esc_attr( $title ) );
	\printf( '<meta name="twitter:image" content="%s" />' . "\n", \esc_url( $image_url ) );
}
\add_action( 'wp_head', __NAMESPACE__ . '\\render_standalone_og_meta', 5 );

/**
 * Add instant progressive enhancement class in document head to eliminate header layout shift.
 *
 * @return void
 */
function add_js_enabled_class(): void {
	echo "<script>document.documentElement.classList.add('js-enabled');</script>\n";
}
\add_action( 'wp_head', __NAMESPACE__ . '\\add_js_enabled_class', 0 );

/**
 * Enqueue global accessibility enhancements and per-block conditional styles.
 *
 * @return void
 */
function enqueue_assets(): void {
	$theme_dir = \get_template_directory();
	$theme_uri = \get_template_directory_uri();

	// Global accessibility styles.
	$acc_css = '/assets/css/global/accessibility.css';
	if ( \file_exists( $theme_dir . $acc_css ) ) {
		\wp_enqueue_style(
			'mwp-govmint-accessibility',
			$theme_uri . $acc_css,
			[],
			(string) \filemtime( $theme_dir . $acc_css )
		);
	}

	// GOV.UK Header component styles.
	$header_css = '/assets/css/blocks/header.css';
	if ( \file_exists( $theme_dir . $header_css ) ) {
		\wp_enqueue_style(
			'mwp-govmint-header',
			$theme_uri . $header_css,
			[],
			(string) \filemtime( $theme_dir . $header_css )
		);
	}

	// GOV.UK Footer component styles.
	$footer_css = '/assets/css/blocks/footer.css';
	if ( \file_exists( $theme_dir . $footer_css ) ) {
		\wp_enqueue_style(
			'mwp-govmint-footer',
			$theme_uri . $footer_css,
			[],
			(string) \filemtime( $theme_dir . $footer_css )
		);
	}

	// GOV.UK Header Interactivity API Script Module.
	$header_js = '/assets/js/header.js';
	if ( \function_exists( 'wp_register_script_module' ) && \file_exists( $theme_dir . $header_js ) ) {
		\wp_register_script_module(
			'mwp-govmint-header',
			$theme_uri . $header_js,
			[ '@wordpress/interactivity' ],
			(string) \filemtime( $theme_dir . $header_js )
		);
		\wp_enqueue_script_module( 'mwp-govmint-header' );
	}

	// Conditional on-demand per-block styles (loaded strictly when the block is rendered).
	$blocks = [
		'core/button'     => '/assets/css/blocks/button.css',
		'core/categories' => '/assets/css/blocks/categories.css',
		'core/code'       => '/assets/css/blocks/code.css',
		'core/navigation' => '/assets/css/blocks/navigation.css',
		'core/quote'      => '/assets/css/blocks/quote.css',
		'core/table'      => '/assets/css/blocks/table.css',
		'core/tag-cloud'  => '/assets/css/blocks/tag-cloud.css',
	];

	foreach ( $blocks as $block_name => $relative_path ) {
		$file_path = $theme_dir . $relative_path;
		if ( \file_exists( $file_path ) ) {
			\wp_enqueue_block_style(
				$block_name,
				[
					'handle' => 'mwp-govmint-block-' . \sanitize_key( \str_replace( '/', '-', $block_name ) ),
					'src'    => $theme_uri . $relative_path,
					'path'   => $file_path,
					'ver'    => (string) \filemtime( $file_path ),
				]
			);
		}
	}
}
\add_action( 'init', __NAMESPACE__ . '\\enqueue_assets' );

/**
 * Enqueue Modern Flash standalone runtime for the Govmint Ident stage.
 *
 * @return void
 */
function enqueue_flash_bundle(): void {
	$flash_bundle_path = \get_theme_file_path( 'assets/js/flash-bundle.min.js' );
	if ( \file_exists( $flash_bundle_path ) ) {
		\wp_enqueue_script(
			'mwp-flash-bundle',
			\get_theme_file_uri( 'assets/js/flash-bundle.min.js' ),
			[],
			(string) \filemtime( $flash_bundle_path ),
			[
				'in_footer' => true,
				'strategy'  => 'defer',
			]
		);
	}
}
\add_action( 'wp_enqueue_scripts', __NAMESPACE__ . '\\enqueue_flash_bundle' );

/**
 * Resolves the default fallback site icon / logo URL:
 * 1. mwp-core plugin favicon.svg
 * 2. Fallback to site root favicon.svg
 *
 * @return string
 */
function get_default_icon_url(): string {
	if ( defined( 'WP_PLUGIN_DIR' ) ) {
		$plugin_file = WP_PLUGIN_DIR . '/mwp-core/assets/favicon.svg';
		if ( file_exists( $plugin_file ) ) {
			return plugins_url( 'assets/favicon.svg', 'mwp-core/mwp-core.php' );
		}
	}

	return get_site_url( null, '/favicon.svg' );
}

/**
 * Register custom rewrite rules for Govmint taxonomy directory routes.
 *
 * Maps /tags/ and /categories/ directly to dedicated page endpoints.
 *
 * @return void
 */
function register_routes(): void {
	\add_rewrite_rule( '^tags/?$', 'index.php?pagename=tags', 'top' );
	\add_rewrite_rule( '^categories/?$', 'index.php?pagename=categories', 'top' );
}
\add_action( 'init', __NAMESPACE__ . '\\register_routes' );

/**
 * Ensure canonical /tags/ and /categories/ directory pages exist.
 *
 * Auto-provisions the pages if they are not already present in the database,
 * guaranteeing zero 404 errors when visitors access /tags/ or /categories/.
 *
 * @return void
 */
function ensure_taxonomy_pages(): void {
	if ( ! \function_exists( 'wp_insert_post' ) ) {
		return;
	}

	$tags_page = \get_page_by_path( 'tags' );
	if ( ! $tags_page ) {
		\wp_insert_post(
			[
				'post_type'    => 'page',
				'post_title'   => 'Tags',
				'post_name'    => 'tags',
				'post_status'  => 'publish',
				'post_content' => '<!-- wp:paragraph {"style":{"typography":{"fontSize":"1.125rem"}},"color":{"text":"var:preset|color|contrast-secondary"}} -->
<p style="color:var(--wp--preset--color--contrast-secondary);font-size:1.125rem">Browse all public sector engineering guidance, architectural standards, and laboratory modules by technical tag.</p>
<!-- /wp:paragraph -->

<!-- wp:tag-cloud {"numberOfTags":0,"taxonomy":"post_tag","showTagCounts":true,"smallestFontSize":"0.95rem","largestFontSize":"1.35rem"} /-->',
			]
		);
	}

	$categories_page = \get_page_by_path( 'categories' );
	if ( ! $categories_page ) {
		\wp_insert_post(
			[
				'post_type'    => 'page',
				'post_title'   => 'Categories',
				'post_name'    => 'categories',
				'post_status'  => 'publish',
				'post_content' => '<!-- wp:paragraph {"style":{"typography":{"fontSize":"1.125rem"}},"color":{"text":"var:preset|color|contrast-secondary"}} -->
<p style="color:var(--wp--preset--color--contrast-secondary);font-size:1.125rem">Browse all public sector engineering guidance, architectural standards, and curriculum stages by category.</p>
<!-- /wp:paragraph -->

<!-- wp:categories {"showPostCounts":true,"showHierarchy":true} /-->',
			]
		);
	}
}
\add_action( 'init', __NAMESPACE__ . '\\ensure_taxonomy_pages', 20 );

/**
 * Render dynamic child navigation links for the BPSS Gates section.
 *
 * Dynamically queries all published child pages of /bpss-gates/ to ensure
 * page title edits in the WordPress admin propagate into the header mega-menu
 * and related navigation sidebar automatically.
 *
 * @param string $link_class CSS class for anchor elements.
 * @param string $li_style   Optional inline styles for list item elements.
 * @return string HTML list items.
 */
function get_bpss_gates_nav_html( string $link_class, string $li_style = '' ): string {
	if ( ! \function_exists( 'get_page_by_path' ) || ! \function_exists( 'get_posts' ) ) {
		return '';
	}

	$parent_page = \get_page_by_path( 'bpss-gates' );
	if ( ! $parent_page ) {
		return '';
	}

	$children = \get_posts(
		[
			'post_type'      => 'page',
			'post_parent'    => $parent_page->ID,
			'post_status'    => 'publish',
			'posts_per_page' => -1,
			'orderby'        => [
				'menu_order' => 'ASC',
				'title'      => 'ASC',
			],
		]
	);

	if ( empty( $children ) ) {
		return '';
	}

	$style_attr = '' !== $li_style ? sprintf( ' style="%s"', \esc_attr( $li_style ) ) : '';
	$output     = '';

	foreach ( $children as $child ) {
		$permalink = \function_exists( 'wp_make_link_relative' )
			? \wp_make_link_relative( (string) \get_permalink( $child->ID ) )
			: (string) \get_permalink( $child->ID );

		$output .= sprintf(
			'<li%s><a class="%s" href="%s">%s</a></li>',
			$style_attr,
			\esc_attr( $link_class ),
			\esc_url( $permalink ),
			\esc_html( $child->post_title )
		);
	}

	return $output;
}

/**
 * Vector path coordinates for the canonical "GOV" logotype letters in GDS Transport Bold.
 */
const GOV_LOGO_PATH_GOV = 'M93.94 41.25c.4 1.81 1.2 3.21 2.21 4.62 1 1.4 2.21 2.41 3.61 3.21s3.21 1.2 5.22 1.2 3.61-.4 4.82-1c1.4-.6 2.41-1.4 3.21-2.41.8-1 1.4-2.01 1.61-3.01s.4-2.01.4-3.01v.14h-10.86v-7.02h20.07v24.08h-8.03v-5.56c-.6.8-1.38 1.61-2.19 2.41-.8.8-1.81 1.2-2.81 1.81-1 .4-2.21.8-3.41 1.2s-2.41.4-3.81.4a18.56 18.56 0 0 1-14.65-6.63c-1.6-2.01-3.01-4.41-3.81-7.02s-1.4-5.62-1.4-8.83.4-6.02 1.4-8.83a20.45 20.45 0 0 1 19.46-13.65c3.21 0 4.01.2 5.82.8 1.81.4 3.61 1.2 5.02 2.01 1.61.8 2.81 2.01 4.01 3.21s2.21 2.61 2.81 4.21l-7.63 4.41c-.4-1-1-1.81-1.61-2.61-.6-.8-1.4-1.4-2.21-2.01-.8-.6-1.81-1-2.81-1.4-1-.4-2.21-.4-3.61-.4-2.01 0-3.81.4-5.22 1.2-1.4.8-2.61 1.81-3.61 3.21s-1.61 2.81-2.21 4.62c-.4 1.81-.6 3.71-.6 5.42s.8 5.22.8 5.22Zm57.8-27.9c3.21 0 6.22.6 8.63 1.81 2.41 1.2 4.82 2.81 6.62 4.82S170.2 24.39 171 27s1.4 5.62 1.4 8.83-.4 6.02-1.4 8.83-2.41 5.02-4.01 7.02-4.01 3.61-6.62 4.82-5.42 1.81-8.63 1.81-6.22-.6-8.63-1.81-4.82-2.81-6.42-4.82-3.21-4.41-4.01-7.02-1.4-5.62-1.4-8.83.4-6.02 1.4-8.83 2.41-5.02 4.01-7.02 4.01-3.61 6.42-4.82 5.42-1.81 8.63-1.81Zm0 36.73c1.81 0 3.61-.4 5.02-1s2.61-1.81 3.61-3.01 1.81-2.81 2.21-4.41c.4-1.81.8-3.61.8-5.62 0-2.21-.2-4.21-.8-6.02s-1.2-3.21-2.21-4.62c-1-1.2-2.21-2.21-3.61-3.01s-3.21-1-5.02-1-3.61.4-5.02 1c-1.4.8-2.61 1.81-3.61 3.01s-1.81 2.81-2.21 4.62c-.4 1.81-.8 3.61-.8 5.62 0 2.41.2 4.21.8 6.02.4 1.81 1.2 3.21 2.21 4.41s2.21 2.21 3.61 3.01c1.4.8 3.21 1 5.02 1Zm36.32 7.96-12.24-44.15h9.83l8.43 32.77h.4l8.23-32.77h9.83L200.3 58.04h-12.24Z';

/**
 * Vector path coordinates for the canonical "MINT" logotype letters in GDS Transport Bold.
 */
const GOV_LOGO_PATH_MINT = 'M264.86 43.79L264.55 43.79L251.50 27.47L251.50 58.04L242.57 58.04L242.57 13.89L251.62 13.89L264.67 31.13L278.13 13.89L286.81 13.89L286.81 58.04L277.85 58.04L277.85 27.47L264.86 43.79ZM296.05 58.04L296.05 13.89L304.98 13.89L304.98 58.04L296.05 58.04ZM343.58 58.04L323.14 24.23L323.14 58.04L314.21 58.04L314.21 13.89L326.80 13.89L344.48 43.54L344.48 13.89L353.41 13.89L353.41 58.04L343.58 58.04ZM358.98 22.17L358.98 13.89L392.63 13.89L392.63 22.17L380.28 22.17L380.28 58.04L371.32 58.04L371.32 22.17L358.98 22.17Z';

/**
 * Resolve the translated second word for the Govmint header logo based on active locale.
 *
 * Checks Lingua LocaleService and DictionaryService when available, standard gettext,
 * and built-in canonical translations for public sector languages.
 *
 * @param string|null $locale Target locale identifier (e.g. 'cy', 'zh_CN').
 * @return string Translated word.
 */
function get_header_logo_word( ?string $locale = null ): string {
	if ( null === $locale || '' === $locale ) {
		if ( class_exists( '\ModernWordPress\Lingua\Services\LocaleService' ) ) {
			$locale = \ModernWordPress\Lingua\Services\LocaleService::get_instance()->get_current_locale();
		} elseif ( \function_exists( 'determine_locale' ) ) {
			$locale = (string) \determine_locale();
		} else {
			$locale = (string) \get_locale();
		}
	}

	$norm_locale = strtolower( str_replace( '-', '_', trim( $locale ) ) );

	// English baseline.
	if ( 'en_gb' === $norm_locale || 'en_us' === $norm_locale || 'en' === $norm_locale || '' === $norm_locale ) {
		$word = 'Mint';
	} else {
		$word = 'Mint';

		// 1. Query Modern WordPress Lingua Dictionary Service if loaded.
		if ( class_exists( '\ModernWordPress\Lingua\Services\DictionaryService' ) ) {
			$dict_trans = \ModernWordPress\Lingua\Services\DictionaryService::get_instance()->translate( 'Mint', $locale );
			if ( null !== $dict_trans && '' !== trim( $dict_trans ) ) {
				$word = $dict_trans;
			}
		}

		// 2. Query standard WordPress gettext translation.
		if ( 'Mint' === $word ) {
			$gettext_trans = \_x( 'Mint', 'Govmint header logotype second word', 'mwp_govmint' );
			if ( 'Mint' !== $gettext_trans && '' !== trim( $gettext_trans ) ) {
				$word = $gettext_trans;
			}
		}

		// 3. Fallback map for primary public sector and sovereign languages.
		if ( 'Mint' === $word ) {
			$fallbacks = [
				'cy'    => 'Bathdy',
				'cy_gb' => 'Bathdy',
				'zh_cn' => '造币厂',
				'zh'    => '造币厂',
				'ar'    => 'دار السك',
				'ar_sa' => 'دار السك',
				'ar_ae' => 'دار السك',
				'ar_eg' => 'دار السك',
				'fr_fr' => 'Monnaie',
				'fr'    => 'Monnaie',
				'de_de' => 'Münze',
				'de'    => 'Münze',
				'es_es' => 'Casa de Moneda',
				'es'    => 'Casa de Moneda',
				'it_it' => 'Zecca',
				'it'    => 'Zecca',
				'ja'    => '造幣局',
			];
			if ( isset( $fallbacks[ $norm_locale ] ) ) {
				$word = $fallbacks[ $norm_locale ];
			} elseif ( str_starts_with( $norm_locale, 'ar' ) ) {
				$word = 'دار السك';
			}
		}
	}

	/**
	 * Filter the translated second word for the Govmint header logo.
	 *
	 * @param string $word   Translated or resolved word.
	 * @param string $locale Active target locale.
	 */
	return (string) \apply_filters( 'mwp_govmint_header_logo_word', $word, $locale );
}

/**
 * Generate the localised SVG logotype markup for Govmint.
 *
 * Produces the crown, GOV vector path, cyan separating dot (#00ffe0),
 * and dynamically renders the translated second word (vector path for English MINT,
 * or precision GDS Transport vector text with fluid viewBox for translated variants).
 *
 * @param string|null $target_word Specific target word (defaults to active locale translation).
 * @param string|null $locale      Locale identifier.
 * @return string Valid SVG logotype markup.
 */
function get_header_logo_svg( ?string $target_word = null, ?string $locale = null ): string {
	if ( null === $target_word || '' === $target_word ) {
		$target_word = get_header_logo_word( $locale );
	}

	$is_english   = ( 'Mint' === $target_word || 'MINT' === $target_word );
	$display_word = mb_strtoupper( $target_word, 'UTF-8' );

	/**
	 * Filter the transformed display word (uppercase by default).
	 *
	 * @param string $display_word Transformed display word.
	 * @param string $target_word  Original resolved word.
	 * @param string $locale       Target locale.
	 */
	$display_word = (string) \apply_filters( 'mwp_govmint_header_logo_display_word', $display_word, $target_word, $locale );

	$char_count = mb_strlen( $display_word, 'UTF-8' );
	$aria_label = sprintf( 'GOV.%s', $display_word );
	$title_text = sprintf( 'GOV.%s', $display_word );

	$is_cjk        = (bool) preg_match( '/[\x{4e00}-\x{9fa5}]/u', $display_word );
	$is_arabic     = (bool) preg_match( '/[\x{0600}-\x{06FF}]/u', $display_word );

	if ( $is_arabic ) {
		// In Arabic (RTL), reading order flows from right to left:
		// [Crown] [GOV] [•] [دار السك]
		// The Crown sits at the right flank, GOV precedes it, the cyan separating dot sits in the middle,
		// and the translated second word ("دار السك") is placed to the left of the dot.
		$char_width    = 25;
		$word_width    = (int) round( $char_count * $char_width );
		$text_x        = $word_width - 10;
		$dot_cx        = $word_width + 15;
		$gov_x         = $dot_cx + 22;
		$gov_shift     = (int) round( $gov_x - 93.94 );
		$crown_x       = $gov_x + 128;
		$viewbox_width = $crown_x + 65;

		$crown = sprintf( '<g class="govuk-logo-crown" transform="translate(%d, 0)">', $crown_x )
			. '<circle cx="20" cy="17.6" r="3.7"></circle>'
			. '<circle cx="10.2" cy="23.5" r="3.7"></circle>'
			. '<circle cx="3.7" cy="33.2" r="3.7"></circle>'
			. '<circle cx="31.7" cy="30.6" r="3.7"></circle>'
			. '<circle cx="43.3" cy="17.6" r="3.7"></circle>'
			. '<circle cx="53.2" cy="23.5" r="3.7"></circle>'
			. '<circle cx="59.7" cy="33.2" r="3.7"></circle>'
			. '<circle cx="31.7" cy="30.6" r="3.7"></circle>'
			. '<path d="M33.1,9.8c.2-.1.3-.3.5-.5l4.6,2.4v-6.8l-4.6,1.5c-.1-.2-.3-.3-.5-.5l1.9-5.9h-6.7l1.9,5.9c-.2.1-.3.3-.5.5l-4.6-1.5v6.8l4.6-2.4c.1.2.3.3.5.5l-2.6,8c-.9,2.8,1.2,5.7,4.1,5.7h0c3,0,5.1-2.9,4.1-5.7l-2.6-8ZM37,37.9s-3.4,3.8-4.1,6.1c2.2,0,4.2-.5,6.4-2.8l-.7,8.5c-2-2.8-4.4-4.1-5.7-3.8.1,3.1.5,6.7,5.8,7.2,3.7.3,6.7-1.5,7-3.8.4-2.6-2-4.3-3.7-1.6-1.4-4.5,2.4-6.1,4.9-3.2-1.9-4.5-1.8-7.7,2.4-10.9,3,4,2.6,7.3-1.2,11.1,2.4-1.3,6.2,0,4,4.6-1.2-2.8-3.7-2.2-4.2.2-.3,1.7.7,3.7,3,4.2,1.9.3,4.7-.9,7-5.9-1.3,0-2.4.7-3.9,1.7l2.4-8c.6,2.3,1.4,3.7,2.2,4.5.6-1.6.5-2.8,0-5.3l5,1.8c-2.6,3.6-5.2,8.7-7.3,17.5-7.4-1.1-15.7-1.7-24.5-1.7h0c-8.8,0-17.1.6-24.5,1.7-2.1-8.9-4.7-13.9-7.3-17.5l5-1.8c-.5,2.5-.6,3.7,0,5.3.8-.8,1.6-2.3,2.2-4.5l2.4,8c-1.5-1-2.6-1.7-3.9-1.7,2.3,5,5.2,6.2,7,5.9,2.3-.4,3.3-2.4,3-4.2-.5-2.4-3-3.1-4.2-.2-2.2-4.6,1.6-6,4-4.6-3.7-3.7-4.2-7.1-1.2-11.1,4.2,3.2,4.3,6.4,2.4,10.9,2.5-2.8,6.3-1.3,4.9,3.2-1.8-2.7-4.1-1-3.7,1.6.3,2.3,3.3,4.1,7,3.8,5.4-.5,5.7-4.2,5.8-7.2-1.3-.2-3.7,1-5.7,3.8l-.7-8.5c2.2,2.3,4.2,2.7,6.4,2.8-.7-2.3-4.1-6.1-4.1-6.1h10.6,0Z"></path>'
			. '</g>';

		$gov_path = sprintf( '<g class="govuk-logo-gov" transform="translate(%d, 0)"><path d="%s"></path></g>', $gov_shift, GOV_LOGO_PATH_GOV );
		$dot      = sprintf( '<circle class="govuk-logo-dot" cx="%d" cy="36" r="7.3" fill="#00ffe0"></circle>', $dot_cx );
		$word_markup = sprintf(
			'<text x="%d" y="50" class="govuk-logo-wordmark" font-family="\'GDS Transport\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Tahoma, Arial, sans-serif" font-size="46" font-weight="700" fill="currentColor">%s</text>',
			$text_x,
			\esc_html( $display_word )
		);

		return sprintf(
			'<svg xmlns="http://www.w3.org/2000/svg" focusable="false" role="img" aria-hidden="true" viewBox="0 0 %d 60" height="30" fill="currentColor" class="govuk-header__logotype" style="width:auto;max-width:100%%;" aria-label="%s"><title>%s</title>%s%s%s%s</svg>',
			$viewbox_width,
			\esc_attr( $aria_label ),
			\esc_html( $title_text ),
			$crown,
			$dot,
			$gov_path,
			$word_markup
		);
	}

	// Calculate dynamic viewBox width so long translated words never clip.
	if ( $is_english && 'MINT' === $display_word ) {
		$viewbox_width = 400;
	} else {
		// Cap height of GOV is 44.15px.
		$char_width    = $is_cjk ? 44 : 39;
		$content_width = 245 + ( $char_count * $char_width ) + 25;
		$viewbox_width = max( 400, (int) round( (float) $content_width ) );
	}

	$aria_label = sprintf( 'GOV.%s', $display_word );
	$title_text = sprintf( 'GOV.%s', $display_word );

	// Crown vector markup.
	$crown = '<g class="govuk-logo-crown">'
		. '<circle cx="20" cy="17.6" r="3.7"></circle>'
		. '<circle cx="10.2" cy="23.5" r="3.7"></circle>'
		. '<circle cx="3.7" cy="33.2" r="3.7"></circle>'
		. '<circle cx="31.7" cy="30.6" r="3.7"></circle>'
		. '<circle cx="43.3" cy="17.6" r="3.7"></circle>'
		. '<circle cx="53.2" cy="23.5" r="3.7"></circle>'
		. '<circle cx="59.7" cy="33.2" r="3.7"></circle>'
		. '<circle cx="31.7" cy="30.6" r="3.7"></circle>'
		. '<path d="M33.1,9.8c.2-.1.3-.3.5-.5l4.6,2.4v-6.8l-4.6,1.5c-.1-.2-.3-.3-.5-.5l1.9-5.9h-6.7l1.9,5.9c-.2.1-.3.3-.5.5l-4.6-1.5v6.8l4.6-2.4c.1.2.3.3.5.5l-2.6,8c-.9,2.8,1.2,5.7,4.1,5.7h0c3,0,5.1-2.9,4.1-5.7l-2.6-8ZM37,37.9s-3.4,3.8-4.1,6.1c2.2,0,4.2-.5,6.4-2.8l-.7,8.5c-2-2.8-4.4-4.1-5.7-3.8.1,3.1.5,6.7,5.8,7.2,3.7.3,6.7-1.5,7-3.8.4-2.6-2-4.3-3.7-1.6-1.4-4.5,2.4-6.1,4.9-3.2-1.9-4.5-1.8-7.7,2.4-10.9,3,4,2.6,7.3-1.2,11.1,2.4-1.3,6.2,0,4,4.6-1.2-2.8-3.7-2.2-4.2.2-.3,1.7.7,3.7,3,4.2,1.9.3,4.7-.9,7-5.9-1.3,0-2.4.7-3.9,1.7l2.4-8c.6,2.3,1.4,3.7,2.2,4.5.6-1.6.5-2.8,0-5.3l5,1.8c-2.6,3.6-5.2,8.7-7.3,17.5-7.4-1.1-15.7-1.7-24.5-1.7h0c-8.8,0-17.1.6-24.5,1.7-2.1-8.9-4.7-13.9-7.3-17.5l5-1.8c-.5,2.5-.6,3.7,0,5.3.8-.8,1.6-2.3,2.2-4.5l2.4,8c-1.5-1-2.6-1.7-3.9-1.7,2.3,5,5.2,6.2,7,5.9,2.3-.4,3.3-2.4,3-4.2-.5-2.4-3-3.1-4.2-.2-2.2-4.6,1.6-6,4-4.6-3.7-3.7-4.2-7.1-1.2-11.1,4.2,3.2,4.3,6.4,2.4,10.9,2.5-2.8,6.3-1.3,4.9,3.2-1.8-2.7-4.1-1-3.7,1.6.3,2.3,3.3,4.1,7,3.8,5.4-.5,5.7-4.2,5.8-7.2-1.3-.2-3.7,1-5.7,3.8l-.7-8.5c2.2,2.3,4.2,2.7,6.4,2.8-.7-2.3-4.1-6.1-4.1-6.1h10.6,0Z"></path>'
		. '</g>';

	// Vector GOV path.
	$gov_path = sprintf( '<path class="govuk-logo-gov" d="%s"></path>', GOV_LOGO_PATH_GOV );

	// Cyan separating dot.
	$dot = '<circle class="govuk-logo-dot" cx="226" cy="36" r="7.3" fill="#00ffe0"></circle>';

	// Second word representation: original vector path for MINT in English, or vector text for translations.
	if ( $is_english && 'MINT' === $display_word ) {
		$word_markup = sprintf( '<path class="govuk-logo-mint" d="%s"></path>', GOV_LOGO_PATH_MINT );
	} else {
		// Optical baseline alignment:
		// - CJK ideographs sit at y=51 (shifted up 5px) with font-size 44 to match GOV cap-height and cyan dot.
		// - Latin translations (e.g. Welsh BATHDY) sit at y=55 with font-size 58 to achieve full optical parity with the GOV vector.
		if ( $is_cjk ) {
			$y_pos       = 51;
			$font_size   = 44;
			$extra_attrs = '';
		} else {
			$y_pos       = 55;
			$font_size   = 58;
			$extra_attrs = '';
		}

		$word_markup = sprintf(
			'<text x="245" y="%d" class="govuk-logo-wordmark" font-family="\'GDS Transport\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Tahoma, Arial, sans-serif" font-size="%d" font-weight="700" fill="currentColor"%s>%s</text>',
			$y_pos,
			$font_size,
			$extra_attrs,
			\esc_html( $display_word )
		);
	}

	return sprintf(
		'<svg xmlns="http://www.w3.org/2000/svg" focusable="false" role="img" aria-hidden="true" viewBox="0 0 %d 60" height="30" fill="currentColor" class="govuk-header__logotype" style="width:auto;max-width:100%%;" aria-label="%s"><title>%s</title>%s%s%s%s</svg>',
		$viewbox_width,
		\esc_attr( $aria_label ),
		\esc_html( $title_text ),
		$crown,
		$dot,
		$gov_path,
		$word_markup
	);
}

/**
 * Generate full localised header logo anchor link markup.
 *
 * @param string|null $target_word Specific target word.
 * @param string|null $locale      Locale identifier.
 * @return string HTML anchor link wrapping localised SVG logo.
 */
function get_header_logo_html( ?string $target_word = null, ?string $locale = null ): string {
	if ( null === $target_word || '' === $target_word ) {
		$target_word = get_header_logo_word( $locale );
	}

	$display_word = mb_strtoupper( $target_word, 'UTF-8' );
	$svg_markup   = get_header_logo_svg( $display_word, $locale );
	$aria_label   = sprintf( 'Gov%s homepage', strtolower( $target_word ) );

	$html = sprintf(
		'<a href="/" class="govuk-header__link govuk-header__link--homepage" aria-label="%s">%s</a>',
		\esc_attr( $aria_label ),
		$svg_markup
	);

	/**
	 * Filter full header logo HTML anchor.
	 *
	 * @param string $html        Full logo anchor HTML markup.
	 * @param string $target_word Resolved target word.
	 * @param string $locale      Active locale.
	 */
	return (string) \apply_filters( 'mwp_govmint_header_logo_html', $html, $target_word, $locale );
}

/**
 * Localise visible titles and labels in the Govmint mega-menu.
 *
 * @param string $block_content Rendered header template part.
 * @param string $locale        Active locale identifier.
 * @return string Localised markup.
 */
function localise_mega_menu_markup( string $block_content, string $locale ): string {
	$locale = strtolower( str_replace( '-', '_', $locale ) );

	if ( str_starts_with( $locale, 'cy' ) ) {
		$translations = array(
			'Language' => 'Iaith',
			'Links' => 'Cysylltiadau',
			'Quick Links' => 'Cysylltiadau Cyflym',
			'Categories' => 'Categorïau',
			'Tags' => 'Tagiau',
			'All BPSS clearance gates &rarr;' => 'Pob gât glirio BPSS &rarr;',
			'Gate 1: Identity, Proof of Address, and the Wet Signature Trap' => 'Gât 1: Hunaniaeth, Prawf o Gyfeiriad, a Thrap y Llofnod Gwlyb',
			'Gate 2: The 3-Year Employment History' => 'Gât 2: Yr Hanes Cyflogaeth 3-Blynedd',
			'Gate 3: The Outside IR35 &amp; Limited Company (PSC) Reality' => 'Gât 3: Y Tu Allan i IR35 a Realiti Cwmni Cyfyngedig (PSC)',
			'Gate 4: Date Reconciliation' => 'Gât 4: Cysoni Dyddiadau',
			'Gate 5: Gaps, Overseas Residence, and Police Checks' => 'Gât 5: Bylchau, Preswylfa Dramor, a Gwiriadau Heddlu',
			'Gate 6: References of Standing (Character Referees)' => 'Gât 6: Geirdaon o Safon (Canolwyr Cymeriad)',
		);
	} elseif ( str_starts_with( $locale, 'zh' ) ) {
		$translations = array(
			'Language' => '语言',
			'Links' => '链接',
			'Quick Links' => '快速链接',
			'Categories' => '分类',
			'Tags' => '标签',
			'All BPSS clearance gates &rarr;' => '所有 BPSS 审查关卡 &rarr;',
			'Gate 1: Identity, Proof of Address, and the Wet Signature Trap' => '关卡 1：身份、地址证明与亲笔签名陷阱',
			'Gate 2: The 3-Year Employment History' => '关卡 2：三年就业历史',
			'Gate 3: The Outside IR35 &amp; Limited Company (PSC) Reality' => '关卡 3：IR35 以外与有限公司 (PSC) 的实际情况',
			'Gate 4: Date Reconciliation' => '关卡 4：日期精准对齐核对',
			'Gate 5: Gaps, Overseas Residence, and Police Checks' => '关卡 5：历史断档、海外居住与警署无犯罪记录',
			'Gate 6: References of Standing (Character Referees)' => '关卡 6：资历担保人（品格推荐人）',
		);
	} elseif ( str_starts_with( $locale, 'ar' ) ) {
		$translations = array(
			'Language' => 'اللغة',
			'Links' => 'الروابط',
			'Quick Links' => 'روابط سريعة',
			'Categories' => 'الفئات',
			'Tags' => 'الوسوم',
			'All BPSS clearance gates &rarr;' => 'جميع بوابات التصريح الأمني BPSS &rarr;',
			'Gate 1: Identity, Proof of Address, and the Wet Signature Trap' => 'البوابة 1: إثبات الهوية وعنوان السكن وفخ التوقيع الورقي',
			'Gate 2: The 3-Year Employment History' => 'البوابة 2: سجل العمل لمدة ثلاث سنوات',
			'Gate 3: The Outside IR35 &amp; Limited Company (PSC) Reality' => 'البوابة 3: الواقع خارج IR35 والشركات ذات المسؤولية المحدودة (PSC)',
			'Gate 4: Date Reconciliation' => 'البوابة 4: مطابقة التواريخ',
			'Gate 5: Gaps, Overseas Residence, and Police Checks' => 'البوابة 5: الفجوات والإقامة الخارجية وفحوصات الشرطة',
			'Gate 6: References of Standing (Character Referees)' => 'البوابة 6: المراجع ذات المكانة (مراجع الشخصية)',
		);
	} else {
		return $block_content;
	}

	return str_replace(
		array_keys( $translations ),
		array_values( $translations ),
		$block_content
	);
}

/**
 * Filter header and sidebar template parts to inject dynamic BPSS navigation links and localised logotype.
 *
 * @param string               $block_content Rendered HTML content of the template part block.
 * @param array<string, mixed> $block         Parsed block attributes and data.
 * @return string Filtered block markup.
 */
function filter_bpss_navigation( string $block_content, array $block ): string {
	$slug = $block['attrs']['slug'] ?? '';

	if ( 'header' === $slug ) {
		if ( false !== strpos( $block_content, '[mwp_lingua_switcher' ) ) {
			if ( \shortcode_exists( 'mwp_lingua_switcher' ) ) {
				$block_content = \do_shortcode( $block_content );
			} else {
				$block_content = (string) \preg_replace( '/\[mwp_lingua_switcher[^\]]*\]/i', '', $block_content );
			}
		}

		// Localise the GOV-MINT logo header for the active target language.
		$pattern_logo  = '/<a href="[^"]*" class="govuk-header__link govuk-header__link--homepage"[^>]*>.*?<\/a>/s';
		$block_content = (string) \preg_replace_callback(
			$pattern_logo,
			static function (): string {
				return get_header_logo_html();
			},
			$block_content
		);

		$dynamic_items = get_bpss_gates_nav_html( 'govuk-header__mega-menu-link' );
		if ( '' !== $dynamic_items ) {
			$pattern       = '/(<ul class="govuk-header__mega-menu-list">).*?(<\/ul>)/s';
			$replaced      = false;
			$block_content = (string) \preg_replace_callback(
				$pattern,
				static function ( array $matches ) use ( $dynamic_items, &$replaced ): string {
					if ( ! $replaced ) {
						$replaced = true;
						return $matches[1] . "\n            " . $dynamic_items . "\n          " . $matches[2];
					}
					return $matches[0];
				},
				$block_content
			);
		}

		$locale = \function_exists( 'determine_locale' ) ? (string) \determine_locale() : 'en_GB';
		if ( class_exists( '\ModernWordPress\Lingua\Services\LocaleService' ) ) {
			$locale = \ModernWordPress\Lingua\Services\LocaleService::get_instance()->get_current_locale();
		}
		$block_content = localise_mega_menu_markup( $block_content, $locale );
	} elseif ( 'sidebar' === $slug ) {
		if ( false !== strpos( $block_content, '[mwp_lingua_switcher' ) ) {
			if ( \shortcode_exists( 'mwp_lingua_switcher' ) ) {
				$block_content = \do_shortcode( $block_content );
			} else {
				$block_content = (string) \preg_replace( '/\[mwp_lingua_switcher[^\]]*\]/i', '', $block_content );
			}
		}

		$dynamic_items = get_bpss_gates_nav_html( 'gem-c-related-navigation__section-link', 'margin-bottom:10px;font-size:1rem;line-height:1.3' );
		if ( '' !== $dynamic_items ) {
			$pattern       = '/(<ul class="gem-c-related-navigation__link-list"[^>]*>).*?(<\/ul>)/s';
			$replaced      = false;
			$block_content = (string) \preg_replace_callback(
				$pattern,
				static function ( array $matches ) use ( $dynamic_items, &$replaced ): string {
					if ( ! $replaced ) {
						$replaced = true;
						return $matches[1] . "\n      " . $dynamic_items . "\n    " . $matches[2];
					}
					return $matches[0];
				},
				$block_content
			);
		}
	}

	return $block_content;
}
\add_filter( 'render_block_core/template-part', __NAMESPACE__ . '\\filter_bpss_navigation', 10, 2 );

/**
 * Render dynamic GOV.UK Design System breadcrumbs.
 *
 * Implements canonical GOV.UK breadcrumb hierarchy:
 * - Single posts: Home > [Ancestor Categories >] Primary Category
 * - Hierarchical pages: Home > [Ancestor Pages]
 * - Category archive: Home > Categories [> Ancestor Categories]
 * - Tag archive: Home > Tags
 * - Search results: Home > Search
 * - Archive fallback: Home > Guidance
 *
 * @return string HTML breadcrumbs navigation.
 */
function get_govuk_breadcrumbs_html(): string {
	if ( \is_front_page() || \is_home() ) {
		return '';
	}

	$home_url   = \function_exists( 'home_url' ) ? \home_url( '/' ) : '/';
	$home_label = \esc_html__( 'Home', 'mwp_govmint' );

	$crumbs = [
		[
			'title' => $home_label,
			'url'   => $home_url,
		],
	];

	if ( \is_singular( 'post' ) ) {
		$post_id    = (int) \get_the_ID();
		$categories = \get_the_category( $post_id );

		if ( ! empty( $categories ) ) {
			$default_cat_id = (int) \get_option( 'default_category', 1 );
			$chosen_cat     = $categories[0];

			// Prefer non-default category if post has multiple categories.
			if ( count( $categories ) > 1 ) {
				foreach ( $categories as $cat ) {
					if ( (int) $cat->term_id !== $default_cat_id ) {
						$chosen_cat = $cat;
						break;
					}
				}
			}

			// Add category ancestors if hierarchical.
			if ( ! empty( $chosen_cat->parent ) ) {
				$ancestors = array_reverse( \get_ancestors( (int) $chosen_cat->term_id, 'category' ) );
				foreach ( $ancestors as $ancestor_id ) {
					$ancestor = \get_category( $ancestor_id );
					if ( $ancestor instanceof \WP_Term ) {
						$crumbs[] = [
							'title' => $ancestor->name,
							'url'   => (string) \get_category_link( $ancestor->term_id ),
						];
					}
				}
			}

			$crumbs[] = [
				'title' => $chosen_cat->name,
				'url'   => (string) \get_category_link( $chosen_cat->term_id ),
			];
		}
	} elseif ( \is_page() ) {
		$post_id = (int) \get_the_ID();

		// Add ancestor pages if hierarchical.
		$ancestors = array_reverse( \get_post_ancestors( $post_id ) );
		foreach ( $ancestors as $ancestor_id ) {
			$crumbs[] = [
				'title' => \get_the_title( $ancestor_id ),
				'url'   => (string) \get_permalink( $ancestor_id ),
			];
		}
	} elseif ( \is_category() ) {
		$crumbs[] = [
			'title' => \esc_html__( 'Categories', 'mwp_govmint' ),
			'url'   => \function_exists( 'home_url' ) ? \home_url( '/categories/' ) : '/categories/',
		];

		$current_cat = \get_queried_object();
		if ( $current_cat instanceof \WP_Term && ! empty( $current_cat->parent ) ) {
			$ancestors = array_reverse( \get_ancestors( (int) $current_cat->term_id, 'category' ) );
			foreach ( $ancestors as $ancestor_id ) {
				$ancestor = \get_category( $ancestor_id );
				if ( $ancestor instanceof \WP_Term ) {
					$crumbs[] = [
						'title' => $ancestor->name,
						'url'   => (string) \get_category_link( $ancestor->term_id ),
					];
				}
			}
		}
	} elseif ( \is_tag() ) {
		$crumbs[] = [
			'title' => \esc_html__( 'Tags', 'mwp_govmint' ),
			'url'   => \function_exists( 'home_url' ) ? \home_url( '/tags/' ) : '/tags/',
		];
	} elseif ( \is_search() ) {
		$crumbs[] = [
			'title' => \esc_html__( 'Search', 'mwp_govmint' ),
			'url'   => '',
		];
	} elseif ( \is_archive() ) {
		$crumbs[] = [
			'title' => \esc_html__( 'Guidance', 'mwp_govmint' ),
			'url'   => \function_exists( 'home_url' ) ? \home_url( '/categories/' ) : '/categories/',
		];
	}

	if ( count( $crumbs ) <= 1 && ( \is_front_page() || \is_home() ) ) {
		return '';
	}

	$html  = '<nav class="govuk-breadcrumbs" aria-label="' . \esc_attr__( 'Breadcrumbs', 'mwp_govmint' ) . '">';
	$html .= '<ol class="govuk-breadcrumbs__list">';

	foreach ( $crumbs as $crumb ) {
		$html .= '<li class="govuk-breadcrumbs__list-item">';
		if ( ! empty( $crumb['url'] ) ) {
			$html .= sprintf(
				'<a class="govuk-breadcrumbs__link" href="%s">%s</a>',
				\esc_url( $crumb['url'] ),
				\esc_html( $crumb['title'] )
			);
		} else {
			$html .= \esc_html( $crumb['title'] );
		}
		$html .= '</li>';
	}

	$html .= '</ol>';
	$html .= '</nav>';

	return $html;
}

/**
 * Shortcode callback for [govuk_breadcrumbs].
 *
 * @return string Rendered breadcrumbs HTML.
 */
function render_breadcrumbs_shortcode(): string {
	return get_govuk_breadcrumbs_html();
}
\add_shortcode( 'govuk_breadcrumbs', __NAMESPACE__ . '\\render_breadcrumbs_shortcode' );

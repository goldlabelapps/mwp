<?php
/**
 * Modern WordPress Govmint Theme Localised Logo Tests.
 *
 * Verifies that the Govmint header logo renders GOV-MINT in English,
 * and translates the second word (e.g. BATHDY in Welsh, 造币厂 in Chinese)
 * dynamically based on active locale, dictionaries, gettext, and filters.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use PHPUnit\Framework\TestCase;

use function ModernWordPress\Theme\Govmint\get_header_logo_word;
use function ModernWordPress\Theme\Govmint\get_header_logo_svg;
use function ModernWordPress\Theme\Govmint\get_header_logo_html;
use function ModernWordPress\Theme\Govmint\filter_bpss_navigation;

/**
 * Class GovmintLogoTest
 */
final class GovmintLogoTest extends TestCase {

	/**
	 * Set up test environment before each test.
	 */
	protected function setUp(): void {
		parent::setUp();
		require_once dirname( __DIR__ ) . '/themes/mwp_govmint/functions.php';
	}

	/**
	 * Test that default English locale returns 'Mint'.
	 */
	public function test_get_header_logo_word_english_returns_mint(): void {
		$this->assertSame( 'Mint', get_header_logo_word( 'en_GB' ) );
		$this->assertSame( 'Mint', get_header_logo_word( 'en_US' ) );
		$this->assertSame( 'Mint', get_header_logo_word( 'en' ) );
	}

	/**
	 * Test that Welsh locale returns 'Bathdy'.
	 */
	public function test_get_header_logo_word_welsh_returns_bathdy(): void {
		$this->assertSame( 'Bathdy', get_header_logo_word( 'cy' ) );
		$this->assertSame( 'Bathdy', get_header_logo_word( 'cy_GB' ) );
	}

	/**
	 * Test that Simplified Chinese locale returns '造币厂'.
	 */
	public function test_get_header_logo_word_chinese_returns_zaobichang(): void {
		$this->assertSame( '造币厂', get_header_logo_word( 'zh_CN' ) );
		$this->assertSame( '造币厂', get_header_logo_word( 'zh' ) );
	}

	/**
	 * Test that Arabic locale returns 'دار السك'.
	 */
	public function test_get_header_logo_word_arabic_returns_dar_alsikk(): void {
		$this->assertSame( 'دار السك', get_header_logo_word( 'ar' ) );
		$this->assertSame( 'دار السك', get_header_logo_word( 'ar_SA' ) );
		$this->assertSame( 'دار السك', get_header_logo_word( 'ar_AE' ) );
	}

	/**
	 * Test that French fallback returns 'Monnaie'.
	 */
	public function test_get_header_logo_word_french_returns_monnaie(): void {
		$this->assertSame( 'Monnaie', get_header_logo_word( 'fr_FR' ) );
		$this->assertSame( 'Monnaie', get_header_logo_word( 'fr' ) );
	}

	/**
	 * Test filter hook mwp_govmint_header_logo_word overrides output.
	 */
	public function test_header_logo_word_filter(): void {
		$filter = static function ( string $word, string $locale ): string {
			return 'cy' === $locale ? 'CustomWelshMint' : $word;
		};

		\add_filter( 'mwp_govmint_header_logo_word', $filter, 10, 2 );
		$result = get_header_logo_word( 'cy' );
		\remove_filter( 'mwp_govmint_header_logo_word', $filter, 10 );

		$this->assertSame( 'CustomWelshMint', $result );
	}

	/**
	 * Test English SVG uses vector path for MINT and 400px viewBox.
	 */
	public function test_get_header_logo_svg_english_vector_path(): void {
		$svg = get_header_logo_svg( 'Mint', 'en_GB' );

		$this->assertStringContainsString( 'viewBox="0 0 400 60"', $svg );
		$this->assertStringContainsString( 'class="govuk-header__logotype"', $svg );
		$this->assertStringContainsString( 'aria-label="GOV.MINT"', $svg );
		$this->assertStringContainsString( '<circle class="govuk-logo-dot" cx="226" cy="36" r="7.3" fill="#00ffe0"></circle>', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-gov"', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-mint"', $svg );
		$this->assertStringNotContainsString( 'class="govuk-logo-wordmark"', $svg );
	}

	/**
	 * Test Welsh SVG uses vector text for BATHDY and fluid viewBox width.
	 */
	public function test_get_header_logo_svg_welsh_vector_text(): void {
		$svg = get_header_logo_svg( 'Bathdy', 'cy' );

		$this->assertStringContainsString( 'viewBox="0 0 504 60"', $svg );
		$this->assertStringContainsString( 'aria-label="GOV.BATHDY"', $svg );
		$this->assertStringContainsString( '<circle class="govuk-logo-dot" cx="226" cy="36" r="7.3" fill="#00ffe0"></circle>', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-gov"', $svg );
		$this->assertStringContainsString( '<text x="245" y="55" class="govuk-logo-wordmark"', $svg );
		$this->assertStringContainsString( '>BATHDY</text>', $svg );
		$this->assertStringNotContainsString( 'class="govuk-logo-mint"', $svg );
	}

	/**
	 * Test Chinese SVG uses vector text for 造币厂.
	 */
	public function test_get_header_logo_svg_chinese_vector_text(): void {
		$svg = get_header_logo_svg( '造币厂', 'zh_CN' );

		$this->assertStringContainsString( 'viewBox="0 0 402 60"', $svg );
		$this->assertStringContainsString( 'aria-label="GOV.造币厂"', $svg );
		$this->assertStringContainsString( '<text x="245" y="51" class="govuk-logo-wordmark"', $svg );
		$this->assertStringContainsString( '>造币厂</text>', $svg );
	}

	/**
	 * Test Arabic SVG positions elements in authentic Right-to-Left reading flow:
	 * Crown on the right flank, GOV preceding it, cyan dot in the middle,
	 * and the translated wordmark ("دار السك") moved to the left of the dot.
	 */
	public function test_get_header_logo_svg_arabic_rtl_layout(): void {
		$svg = get_header_logo_svg( 'دار السك', 'ar' );

		$this->assertStringContainsString( 'aria-label="GOV.دار السك"', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-crown"', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-gov"', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-dot"', $svg );
		$this->assertStringContainsString( 'class="govuk-logo-wordmark"', $svg );
		$this->assertStringContainsString( '>دار السك</text>', $svg );
		// Crown and GOV are shifted to the right flank via transform.
		$this->assertMatchesRegularExpression( '/<g class="govuk-logo-crown" transform="translate\(\d+, 0\)">/', $svg );
		$this->assertMatchesRegularExpression( '/<g class="govuk-logo-gov" transform="translate\(\d+, 0\)">/', $svg );
	}

	/**
	 * Test get_header_logo_html wraps SVG in valid accessible anchor link.
	 */
	public function test_get_header_logo_html(): void {
		$html = get_header_logo_html( 'Bathdy', 'cy' );

		$this->assertStringStartsWith( '<a href="/" class="govuk-header__link govuk-header__link--homepage"', $html );
		$this->assertStringContainsString( 'aria-label="Govbathdy homepage"', $html );
		$this->assertStringContainsString( 'GOV.BATHDY', $html );
		$this->assertStringEndsWith( '</a>', $html );
	}

	/**
	 * Test template part filter replaces logo in header template part.
	 */
	public function test_filter_bpss_navigation_replaces_header_logo(): void {
		$input_markup = '<div class="govuk-header__logo">'
			. '<a href="/" class="govuk-header__link govuk-header__link--homepage" aria-label="Govmint homepage">'
			. '<svg class="govuk-header__logotype">old static content</svg>'
			. '</a></div>';

		$filtered = filter_bpss_navigation( $input_markup, array( 'attrs' => array( 'slug' => 'header' ) ) );

		$this->assertStringNotContainsString( 'old static content', $filtered );
		$this->assertStringContainsString( 'class="govuk-header__logotype"', $filtered );
		$this->assertStringContainsString( 'govuk-logo-dot', $filtered );
		$this->assertStringContainsString( 'govuk-logo-gov', $filtered );
	}

	/**
	 * Test the language switcher is rendered inside the expandable mega-menu.
	 */
	public function test_language_switcher_is_inside_mega_menu(): void {
		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Reads the local theme template fixture.
		$header_markup = file_get_contents( dirname( __DIR__ ) . '/themes/mwp_govmint/parts/header.html' );
		$this->assertNotFalse( $header_markup );

		$menu_start      = strpos( $header_markup, 'id="super-navigation-menu"' );
		$menu_end        = false === $menu_start ? false : strpos( $header_markup, '</nav>', $menu_start );
		$shortcode_index = strpos( $header_markup, '[mwp_lingua_switcher]' );

		$this->assertNotFalse( $menu_start );
		$this->assertNotFalse( $menu_end );
		$this->assertNotFalse( $shortcode_index );
		$this->assertLessThan( $menu_end, $shortcode_index );
		$this->assertGreaterThan( $menu_start, $shortcode_index );
		$this->assertSame( 1, substr_count( $header_markup, '[mwp_lingua_switcher]' ) );
	}
}

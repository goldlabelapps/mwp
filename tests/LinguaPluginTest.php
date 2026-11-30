<?php
/**
 * Modern WordPress Lingua Plugin Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Lingua\Admin\PostMetaBoxController;
use ModernWordPress\Lingua\Admin\SettingsController;
use ModernWordPress\Lingua\Cli\RetranslateCommand;
use ModernWordPress\Lingua\Plugin;
use ModernWordPress\Lingua\Services\DictionaryService;
use ModernWordPress\Lingua\Services\EngineService;
use ModernWordPress\Lingua\Services\LocaleService;
use ModernWordPress\Lingua\Services\PageTranslationService;
use ModernWordPress\Lingua\Services\SettingsService;
use ModernWordPress\Lingua\Services\SwitcherService;
use ModernWordPress\Lingua\Services\TranslationService;
use PHPUnit\Framework\TestCase;

final class LinguaPluginTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $GLOBALS['wp_is_admin']          = true;
        $GLOBALS['submenu']              = [SettingsController::PARENT_PAGE_SLUG => []];
        $GLOBALS['wp_actions']           = [];
        $GLOBALS['wp_filters']           = [];
        $GLOBALS['wp_options']           = [];
        $GLOBALS['wp_menu_pages']        = [];
        $GLOBALS['wp_submenu_pages']     = [];
        $GLOBALS['wp_settings']          = [];
        $GLOBALS['wp_settings_sections'] = [];
        $GLOBALS['wp_settings_fields']   = [];
        $GLOBALS['wp_meta_boxes']        = [];
        $GLOBALS['wp_posts']             = [];
        $GLOBALS['wp_post_meta']         = [];
        $GLOBALS['wp_current_user_can']  = ['manage_options' => true, 'edit_post' => true];
        $GLOBALS['wp_rewrite_flushed']   = false;
        $GLOBALS['wp_transients']        = [];
        unset($GLOBALS['wp_remote_post_handler']);
        $_GET                            = [];
        $_POST                           = [];
        $_COOKIE                         = [];
        $_SERVER['REQUEST_URI']          = '/';
        $_SERVER['HTTP_ACCEPT_LANGUAGE'] = '';

        SettingsService::get_instance()->clear_cache();
        LocaleService::get_instance()->set_current_locale(null);
    }

    public function test_plugin_singleton_and_version(): void
    {
        $instance1 = Plugin::get_instance();
        $instance2 = Plugin::get_instance();

        $this->assertSame($instance1, $instance2);
        $this->assertNotEmpty(Plugin::get_version());
        $this->assertSame(Plugin::VERSION, Plugin::get_version());
    }

    public function test_plugin_activation_and_deactivation_flushes_rewrites(): void
    {
        Plugin::activate();
        $this->assertTrue($GLOBALS['wp_rewrite_flushed']);

        $GLOBALS['wp_rewrite_flushed'] = false;
        Plugin::deactivate();
        $this->assertTrue($GLOBALS['wp_rewrite_flushed']);
    }

    public function test_plugin_remains_inactive_when_core_lacks_valid_key(): void
    {
        \add_filter('mwp_bypass_api_key_gate', static fn(): bool => false);
        $this->assertFalse(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        // Lingua features must NOT be registered when core is unlicensed
        $this->assertArrayNotHasKey('locale', $GLOBALS['wp_filters']);
        $this->assertArrayNotHasKey('determine_locale', $GLOBALS['wp_filters']);
        $this->assertArrayNotHasKey('wp_head', $GLOBALS['wp_actions']);
        unset($GLOBALS['wp_filters']['mwp_bypass_api_key_gate']);
    }

    public function test_plugin_boot_registers_hooks(): void
    {
        $valid_key = 'mwp_live_' . str_repeat('a', 32);
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = ['api_key' => $valid_key];
        $this->assertTrue(Plugin::is_active());

        $plugin = Plugin::get_instance();
        $plugin->boot();

        $this->assertArrayHasKey('locale', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('determine_locale', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('template_include', $GLOBALS['wp_filters']);
        $this->assertArrayHasKey('wp_head', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('save_post', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_init', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_menu', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('admin_enqueue_scripts', $GLOBALS['wp_actions']);
        $this->assertArrayHasKey('add_meta_boxes', $GLOBALS['wp_actions']);
    }

    public function test_settings_service_defaults_and_sanitisation(): void
    {
        $settings  = SettingsService::get_instance();
        $defaults  = $settings->get_defaults();
        $supported = $settings->get_supported_locales();

        // Four available localities: UK English, Simplified Chinese, Welsh, Arabic
        $this->assertCount(4, $supported);
        $this->assertArrayHasKey('en_GB', $supported);
        $this->assertArrayHasKey('zh_CN', $supported);
        $this->assertArrayHasKey('cy', $supported);
        $this->assertArrayHasKey('ar', $supported);
        $this->assertArrayNotHasKey('de_DE', $supported); // German removed

        // UK English: Default and always on
        $this->assertSame('en_GB', $defaults['default_locale']);
        $this->assertContains('en_GB', $defaults['enabled_locales']);
        $this->assertTrue($supported['en_GB']['is_default']);
        $this->assertTrue($supported['en_GB']['is_locked']);

        // Simplified Chinese: Selectable
        $this->assertContains('zh_CN', $defaults['enabled_locales']);
        $this->assertSame('Simplified Chinese', $supported['zh_CN']['label']);
        $this->assertSame('简体中文', $supported['zh_CN']['native']);
        $this->assertSame('active', $supported['zh_CN']['status']);

        // Welsh: Selectable
        $this->assertContains('cy', $defaults['enabled_locales']);
        $this->assertSame('Welsh', $supported['cy']['label']);
        $this->assertSame('Cymraeg', $supported['cy']['native']);
        $this->assertSame('active', $supported['cy']['status']);
        $this->assertFalse($supported['cy']['is_locked']);

        // Arabic: Selectable & RTL
        $this->assertSame('Arabic', $supported['ar']['label']);
        $this->assertSame('العربية', $supported['ar']['native']);
        $this->assertSame('active', $supported['ar']['status']);
        $this->assertSame('rtl', $supported['ar']['dir']);
        $this->assertFalse($supported['ar']['is_locked']);

        // Test update and sanitisation:
        // Omitting UK English must automatically retain it because it is default and always on.
        $settings->update([
            'default_locale'        => 'en_GB',
            'enabled_locales'       => ['cy'], // Only Welsh provided
            'url_mode'              => 'directory',
            'detect_browser_locale' => false,
            'cookie_persistence'    => true,
            'auto_hreflang'         => true,
            'show_switcher_in_footer' => false,
        ]);

        $enabled = (array) $settings->get('enabled_locales');
        $this->assertContains('en_GB', $enabled);
        $this->assertContains('cy', $enabled);
        $this->assertNotContains('zh_CN', $enabled);
        $this->assertNotContains('de_DE', $enabled);
        $this->assertSame('directory', $settings->get('url_mode'));
        $this->assertFalse($settings->get('detect_browser_locale'));
        $this->assertFalse($settings->get('show_switcher_in_footer'));
    }

    public function test_locale_service_resolution_via_query_param(): void
    {
        $_GET['lang'] = 'zh';
        $locale_service = LocaleService::get_instance();
        $locale_service->set_current_locale(null);

        $resolved = $locale_service->get_current_locale();
        $this->assertSame('zh_CN', $resolved);
        $this->assertSame('zh', $locale_service->get_language_code());
        $this->assertFalse($locale_service->is_rtl());

        // Test Welsh via query param
        $_GET['lang'] = 'cy';
        $locale_service->set_current_locale(null);
        $this->assertSame('cy', $locale_service->get_current_locale());
        $this->assertSame('cy', $locale_service->get_language_code());

        // Test Arabic via query param and RTL
        $_GET['lang'] = 'ar';
        $locale_service->set_current_locale(null);
        $this->assertSame('ar', $locale_service->get_current_locale());
        $this->assertSame('ar', $locale_service->get_language_code());
        $this->assertTrue($locale_service->is_rtl());
    }

    public function test_locale_service_resolution_via_cookie(): void
    {
        $_GET = [];
        $_COOKIE[SettingsService::COOKIE_NAME] = 'zh_CN';
        $locale_service = LocaleService::get_instance();
        $locale_service->set_current_locale(null);

        $resolved = $locale_service->get_current_locale();
        $this->assertSame('zh_CN', $resolved);
        $this->assertSame('zh', $locale_service->get_language_code());
    }

    public function test_locale_service_resolution_via_browser_header(): void
    {
        $_GET = [];
        $_COOKIE = [];
        $_SERVER['HTTP_ACCEPT_LANGUAGE'] = 'zh-CN,zh;q=0.9,en;q=0.8';

        $locale_service = LocaleService::get_instance();
        $locale_service->set_current_locale(null);

        $resolved = $locale_service->get_current_locale();
        $this->assertSame('zh_CN', $resolved);
    }

    public function test_locale_service_rtl_detection(): void
    {
        $locale_service = LocaleService::get_instance();
        $this->assertFalse($locale_service->is_rtl('en_GB'));
        $this->assertFalse($locale_service->is_rtl('zh_CN'));
        $this->assertFalse($locale_service->is_rtl('cy'));
    }

    public function test_settings_service_flag_svg_url(): void
    {
        $settings = SettingsService::get_instance();
        $gb_url   = $settings->get_flag_svg_url('en_GB');
        $zh_url   = $settings->get_flag_svg_url('zh_CN');
        $cy_url   = $settings->get_flag_svg_url('cy');

        $this->assertNotNull($gb_url);
        $this->assertStringContainsString('assets/svg/flags/gb.svg', $gb_url);
        $this->assertNotNull($zh_url);
        $this->assertStringContainsString('assets/svg/flags/zh.svg', $zh_url);
        $this->assertNotNull($cy_url);
        $this->assertStringContainsString('assets/svg/flags/gb-wls.svg', $cy_url);
        $this->assertNull($settings->get_flag_svg_url('non_existent_locale'));
    }

    public function test_translation_service_post_assignment_and_grouping(): void
    {
        $trans = TranslationService::get_instance();

        // Default language fallback
        $this->assertSame('en_GB', $trans->get_post_language(10));

        // Set language to Simplified Chinese
        $trans->set_post_language(10, 'zh_CN');
        $this->assertSame('zh_CN', $trans->get_post_language(10));

        // Ensure group
        $group = $trans->ensure_translation_group(10);
        $this->assertNotEmpty($group);
        $this->assertSame($group, $trans->get_translation_group(10));

        // Link second post
        $trans->link_posts(10, 20, 'zh_CN');
        $this->assertSame('zh_CN', $trans->get_post_language(20));
        $this->assertSame($group, $trans->get_translation_group(20));
    }

    public function test_translation_service_create_draft(): void
    {
        $trans = TranslationService::get_instance();
        $source_id = 42;

        $new_id = $trans->create_translation_draft($source_id, 'zh_CN');
        $this->assertGreaterThan(0, $new_id);

        $this->assertSame('zh_CN', $trans->get_post_language($new_id));
        $this->assertSame($trans->get_translation_group($source_id), $trans->get_translation_group($new_id));
    }

    public function test_switcher_service_rendering(): void
    {
        $switcher = SwitcherService::get_instance();
        $items    = $switcher->get_switcher_items();

        $this->assertNotEmpty($items);
        $this->assertArrayHasKey('locale', $items[0]);
        $this->assertArrayHasKey('url', $items[0]);

        $locales = array_column($items, 'locale');
        $this->assertContains('en_GB', $locales);
        $this->assertContains('zh_CN', $locales);
        $this->assertContains('cy', $locales);
        $this->assertNotContains('de_DE', $locales); // German removed

        // Verify all switcher items carry explicit lang parameters so switching is deterministic
        foreach ($items as $item) {
            $this->assertStringContainsString('lang=', $item['url']);
        }

        // Verify English URL has lang=en
        $en_item = current(array_filter($items, static fn(array $i): bool => 'en_GB' === $i['locale']));
        $this->assertIsArray($en_item);
        $this->assertStringContainsString('lang=en', $en_item['url']);

        $html = $switcher->render_switcher();
        $this->assertStringContainsString('class="mwp-lingua-switcher', $html);
        $this->assertStringContainsString('aria-label="Language Switcher"', $html);
        $this->assertStringContainsString('<ul class="mwp-lingua-list mwp-lingua-toggle-group" role="list">', $html);
        $this->assertStringContainsString('<li class="mwp-lingua-item">', $html);
        $this->assertStringContainsString('aria-current="page"', $html);
        $this->assertStringContainsString('mwp-lingua-toggle-btn', $html);
        $this->assertStringContainsString('mwp-lingua-sr-only', $html);
        $this->assertStringContainsString('title="English (UK)"', $html);
        $this->assertStringNotContainsString('English (UK) (English (UK))', $html);
    }

    public function test_switcher_allows_switching_back_to_english_from_other_locale(): void
    {
        $switcher       = SwitcherService::get_instance();
        $locale_service = LocaleService::get_instance();

        // 1. Simulate user currently in Simplified Chinese session via cookie
        $_COOKIE[SettingsService::COOKIE_NAME] = 'zh_CN';
        $_GET = [];
        $locale_service->set_current_locale(null);
        $this->assertSame('zh_CN', $locale_service->get_current_locale());

        $items = $switcher->get_switcher_items();
        $en_item = current(array_filter($items, static fn(array $i): bool => 'en_GB' === $i['locale']));
        $this->assertIsArray($en_item);
        $this->assertFalse($en_item['is_current']);
        $this->assertStringContainsString('lang=en', $en_item['url']);

        // 2. User clicks English flag which navigates to URL with lang=en
        $_GET['lang'] = 'en';
        $locale_service->set_current_locale(null);
        $locale_service->handle_locale_cookie();

        $this->assertSame('en_GB', $locale_service->get_current_locale());

        $items_after = $switcher->get_switcher_items();
        $en_item_after = current(array_filter($items_after, static fn(array $i): bool => 'en_GB' === $i['locale']));
        $this->assertIsArray($en_item_after);
        $this->assertTrue($en_item_after['is_current']);

        $rendered = $switcher->render_switcher();
        $this->assertStringContainsString('?lang=en', $rendered);
        $this->assertStringContainsString('class="mwp-lingua-toggle-btn is-active" aria-current="page"', $rendered);
    }

    public function test_english_is_always_available_even_if_omitted_from_settings(): void
    {
        $settings = SettingsService::get_instance();
        // Force settings array without en_GB
        $GLOBALS['wp_options'][SettingsService::OPTION_NAME] = [
            'default_locale'  => 'en_GB',
            'enabled_locales' => ['zh_CN', 'cy'],
        ];
        $settings->clear_cache();

        $switcher = SwitcherService::get_instance();
        $items    = $switcher->get_switcher_items();
        $locales  = array_column($items, 'locale');

        $this->assertContains('en_GB', $locales);
        $this->assertSame('en_GB', $items[0]['locale']);
    }

    public function test_settings_controller_registration_and_rendering(): void
    {
        $controller = SettingsController::get_instance();
        $controller->register_admin_menu();

        $this->assertNotEmpty($GLOBALS['wp_submenu_pages']);

        // Verify page rendering displays all three available localities and their states
        ob_start();
        $controller->render_settings_page();
        $output = ob_get_clean();

        $this->assertStringContainsString('mwp-masthead', $output);
        $this->assertStringContainsString('Lingua', $output);
        $this->assertStringContainsString('Enabled Locales', $output);
        $this->assertStringContainsString('English (UK)', $output);
        $this->assertStringContainsString('Simplified Chinese', $output);
        $this->assertStringContainsString('Welsh', $output);
        $this->assertStringContainsString('Cymraeg', $output);
        $this->assertStringNotContainsString('German', $output);
        $this->assertStringContainsString('[mwp_lingua_switcher]', $output);
        $this->assertStringContainsString('How Translation Works', $output);

        $links = array_values($controller->filter_plugin_action_links(['deactivate' => '<a href="#">Deactivate</a>']));
        $this->assertCount(2, $links);
        $this->assertStringContainsString('admin.php?page=' . SettingsController::PAGE_SLUG, $links[0]);
        $this->assertStringContainsString('Settings', $links[0]);
    }

    public function test_post_metabox_controller_rendering(): void
    {
        $controller = PostMetaBoxController::get_instance();
        $controller->register_meta_box();

        $this->assertArrayHasKey(PostMetaBoxController::META_BOX_ID, $GLOBALS['wp_meta_boxes']);

        $mock_post = (object) ['ID' => 99];
        ob_start();
        $controller->render_meta_box($mock_post);
        $output = ob_get_clean();

        $this->assertStringContainsString('Language of this post:', $output);
        $this->assertStringContainsString('mwp_lingua_lang', $output);
        $this->assertStringContainsString('Translations:', $output);
    }

    public function test_dictionary_service_resolution_and_persistence(): void
    {
        $dictionary = DictionaryService::get_instance();
        $dictionary->clear_cache();

        // Check pre-bundled Simplified Chinese entries
        $this->assertTrue($dictionary->has_translation('Baseline Personnel Security Standard', 'zh_CN'));
        $this->assertSame('基线人员安全标准', $dictionary->translate('Baseline Personnel Security Standard', 'zh_CN'));
        $this->assertSame('相关信息', $dictionary->translate('Related information', 'zh'));
        $this->assertSame('分享', $dictionary->translate('Share', 'zh_CN'));

        // Check pre-bundled Welsh entries
        $this->assertTrue($dictionary->has_translation('Baseline Personnel Security Standard', 'cy'));
        $this->assertSame('Safon Diogelwch Personél Sylfaenol', $dictionary->translate('Baseline Personnel Security Standard', 'cy'));
        $this->assertSame('Gwybodaeth gysylltiedig', $dictionary->translate('Related information', 'cy'));
        $this->assertSame('Rhannu', $dictionary->translate('Share', 'cy'));

        // Check dynamic addition
        $dictionary->set_translation('Welcome to Govmint', 'Croeso i Govmint', 'cy');
        $this->assertSame('Croeso i Govmint', $dictionary->translate('Welcome to Govmint', 'cy'));
    }

    public function test_engine_service_batch_translation_and_driver(): void
    {
        $engine = EngineService::get_instance();

        // 1. Resolve known strings from DictionaryService
        $batch = ['Share', 'Related information', 'Settings'];
        $results = $engine->translate_batch($batch, 'cy');

        $this->assertArrayHasKey('Share', $results);
        $this->assertSame('Rhannu', $results['Share']);
        $this->assertSame('Gwybodaeth gysylltiedig', $results['Related information']);
        $this->assertSame('Gosodiadau', $results['Settings']);

        // 2. Custom driver for missing strings
        $engine->set_driver(static function (array $missing, string $target, string $source): array {
            $trans = [];
            foreach ($missing as $text) {
                $trans[$text] = '[TRANSLATED_' . $target . '] ' . $text;
            }
            return $trans;
        });

        $dynamic_batch = ['Unseen Paragraph', 'Another Custom Heading'];
        $dynamic_results = $engine->translate_batch($dynamic_batch, 'zh_CN');

        $this->assertSame('[TRANSLATED_zh_CN] Unseen Paragraph', $dynamic_results['Unseen Paragraph']);
        $this->assertSame('[TRANSLATED_zh_CN] Another Custom Heading', $dynamic_results['Another Custom Heading']);

        // Reset driver
        $engine->set_driver(null);
    }

    public function test_page_translation_service_dom_filter_and_code_preservation(): void
    {
        $service = PageTranslationService::get_instance();

        $sample_html = <<<HTML
<!DOCTYPE html>
<html lang="en-GB">
<head>
    <title>Govmint Clearance</title>
</head>
<body>
    <header>
        <h1>Baseline Personnel Security Standard</h1>
    </header>
    <main>
        <p>The gates BPSS checks normally stall and verification cheat-code you'll need for each one.</p>
        <pre><code class="language-php">declare(strict_types=1); \$title = "Baseline Personnel Security Standard";</code></pre>
        <button type="button" aria-label="Share this page" title="Share">Share</button>
    </main>
    <footer>
        <p>© Crown copyright</p>
    </footer>
</body>
</html>
HTML;

        // Translate to Simplified Chinese
        $translated_zh = $service->translate_html($sample_html, 'zh_CN', 'en_GB');

        // Document language updated
        $this->assertStringContainsString('lang="zh-cn"', $translated_zh);

        // Visible text translated
        $this->assertStringContainsString('基线人员安全标准</h1>', $translated_zh);
        $this->assertStringContainsString('BPSS 检查通常停滞的关卡以及每个关卡所需的验证秘籍。', $translated_zh);
        $this->assertStringContainsString('>分享</button>', $translated_zh);
        $this->assertStringContainsString('© 王室版权所有', $translated_zh);

        // Accessible attributes translated
        $this->assertStringContainsString('aria-label="分享此页面"', $translated_zh);

        // Crucial Code Preservation Invariant: Code syntax inside <pre><code> must NOT be translated
        $this->assertStringContainsString('declare(strict_types=1); $title = "Baseline Personnel Security Standard";', $translated_zh);

        // Translate to Welsh
        $translated_cy = $service->translate_html($sample_html, 'cy', 'en_GB');

        $this->assertStringContainsString('lang="cy"', $translated_cy);
        $this->assertStringContainsString('Safon Diogelwch Personél Sylfaenol</h1>', $translated_cy);
        $this->assertStringContainsString('Y gatiau y mae gwiriadau BPSS fel arfer yn aros arnynt', $translated_cy);
        $this->assertStringContainsString('>Rhannu</button>', $translated_cy);
        $this->assertStringContainsString('© Hawlfraint y Goron', $translated_cy);
        $this->assertStringContainsString('aria-label="Rhannu\'r dudalen hon"', $translated_cy);
        $this->assertStringContainsString('declare(strict_types=1); $title = "Baseline Personnel Security Standard";', $translated_cy);
    }

    public function test_site_name_and_tagline_translations_in_dictionaries(): void
    {
        $dict = DictionaryService::get_instance();

        // Modern WordPress translations
        $this->assertSame('WordPress Modern', $dict->translate('Modern WordPress', 'cy'));
        $this->assertSame('现代 WordPress', $dict->translate('Modern WordPress', 'zh_CN'));
        $this->assertSame('Peirianneg Asiantig ar gyfer WordPress', $dict->translate('Agentic Engineering for WordPress', 'cy'));
        $this->assertSame('面向 WordPress 的智能体工程', $dict->translate('Agentic Engineering for WordPress', 'zh_CN'));

        // Govmint translations
        $this->assertSame('Govmint', $dict->translate('Govmint', 'cy'));
        $this->assertSame('Govmint', $dict->translate('Govmint', 'zh_CN'));
        $this->assertSame(
            'Gwasanaeth Digidol y Sector Cyhoeddus a Gweithrediad Cyfeirio Safonau Peirianneg',
            $dict->translate('Public Sector Digital Service & Engineering Standards Reference Implementation', 'cy')
        );
        $this->assertSame(
            '公共部门数字服务与工程标准参考实现',
            $dict->translate('Public Sector Digital Service & Engineering Standards Reference Implementation', 'zh_CN')
        );

        // NHTFS translations
        $this->assertSame('gan Wei Zang', $dict->translate('by Wei Zang', 'cy'));
        $this->assertSame('魏臧 出品', $dict->translate('by Wei Zang', 'zh_CN'));
        $this->assertSame('Heb Ddod Yma i Ffwcio Corryn', $dict->translate('Not Here To Fuck Spiders', 'cy'));
        $this->assertSame('来这儿不是为了瞎折腾', $dict->translate('Not Here To Fuck Spiders', 'zh_CN'));
    }

    public function test_site_name_and_tagline_filters_in_translation_service(): void
    {
        $service = TranslationService::get_instance();
        $GLOBALS['wp_is_admin'] = false;

        // Default locale (en_GB): must remain completely untranslated
        LocaleService::get_instance()->set_current_locale('en_GB');
        $this->assertSame('Modern WordPress', $service->filter_blogname('Modern WordPress'));
        $this->assertSame('Agentic Engineering for WordPress', $service->filter_blogdescription('Agentic Engineering for WordPress'));
        $this->assertSame('Modern WordPress', $service->filter_bloginfo('Modern WordPress', 'name'));
        $this->assertSame('Agentic Engineering for WordPress', $service->filter_bloginfo('Agentic Engineering for WordPress', 'description'));

        // Welsh (cy): must return localized site name and tagline
        LocaleService::get_instance()->set_current_locale('cy');
        $this->assertSame('WordPress Modern', $service->filter_blogname('Modern WordPress'));
        $this->assertSame('Peirianneg Asiantig ar gyfer WordPress', $service->filter_blogdescription('Agentic Engineering for WordPress'));
        $this->assertSame('WordPress Modern', $service->filter_bloginfo('Modern WordPress', 'name'));
        $this->assertSame('Peirianneg Asiantig ar gyfer WordPress', $service->filter_bloginfo('Agentic Engineering for WordPress', 'description'));

        // Simplified Chinese (zh_CN): must return localized site name and tagline
        LocaleService::get_instance()->set_current_locale('zh_CN');
        $this->assertSame('现代 WordPress', $service->filter_blogname('Modern WordPress'));
        $this->assertSame('面向 WordPress 的智能体工程', $service->filter_blogdescription('Agentic Engineering for WordPress'));
        $this->assertSame('现代 WordPress', $service->filter_bloginfo('Modern WordPress', 'name'));
        $this->assertSame('面向 WordPress 的智能体工程', $service->filter_bloginfo('Agentic Engineering for WordPress', 'description'));
    }

    public function test_site_name_and_tagline_filters_protect_admin_context(): void
    {
        $service = TranslationService::get_instance();

        // In admin context (is_admin === true), never mutate or substitute values
        $GLOBALS['wp_is_admin'] = true;
        LocaleService::get_instance()->set_current_locale('cy');

        $this->assertSame('Modern WordPress', $service->filter_blogname('Modern WordPress'));
        $this->assertSame('Agentic Engineering for WordPress', $service->filter_blogdescription('Agentic Engineering for WordPress'));
        $this->assertSame('Modern WordPress', $service->filter_bloginfo('Modern WordPress', 'name'));
        $this->assertSame('Agentic Engineering for WordPress', $service->filter_bloginfo('Agentic Engineering for WordPress', 'description'));
    }

    public function test_content_hashing_and_persistence(): void
    {
        $service = TranslationService::get_instance();

        $hash1 = $service->compute_content_hash('<p>Hello World</p>', 'Title', 'Excerpt');
        $hash2 = $service->compute_content_hash('<p>Hello World</p>', 'Title', 'Excerpt');
        $hash3 = $service->compute_content_hash('<p>Different Content</p>', 'Title', 'Excerpt');

        $this->assertSame($hash1, $hash2);
        $this->assertNotSame($hash1, $hash3);
        $this->assertSame(64, strlen($hash1));

        $this->assertTrue($service->set_content_hash(42, $hash1));
        $this->assertSame($hash1, $service->get_content_hash(42));
        $this->assertNull($service->get_content_hash(999));
    }

    public function test_dictionary_export(): void
    {
        $dict_service = DictionaryService::get_instance();
        $this->assertTrue($dict_service->export_dictionary_file('cy'));
        $this->assertTrue($dict_service->export_dictionary_file('zh_CN'));
    }

    public function test_retranslate_command_instantiates_cleanly(): void
    {
        $command = new RetranslateCommand();
        $this->assertInstanceOf(RetranslateCommand::class, $command);
    }

    public function test_filter_posts_by_locale_in_default_locale(): void
    {
        $service = TranslationService::get_instance();
        $service->clear_cache();
        $GLOBALS['wp_is_admin'] = false;
        LocaleService::get_instance()->set_current_locale('en_GB');

        $query = new \WP_Query(['post_type' => 'post']);
        $service->filter_posts_by_locale($query);

        $meta_query = $query->get('meta_query');
        $this->assertIsArray($meta_query);
        $this->assertNotEmpty($meta_query);

        // First clause should restrict to default locale OR NOT EXISTS
        $clause = $meta_query[0];
        $this->assertSame('OR', $clause['relation']);
        $this->assertSame('en_GB', $clause[0]['value']);
        $this->assertSame('NOT EXISTS', $clause[1]['compare']);
    }

    public function test_filter_posts_by_locale_with_published_translations(): void
    {
        $service = TranslationService::get_instance();
        $service->clear_cache();
        $GLOBALS['wp_is_admin'] = false;
        LocaleService::get_instance()->set_current_locale('ar');

        // Simulate published Arabic translation in post meta
        $GLOBALS['wp_post_meta'][163] = [
            TranslationService::META_LANG => 'ar',
        ];

        $query = new \WP_Query(['post_type' => 'post']);
        $service->filter_posts_by_locale($query);

        $meta_query = $query->get('meta_query');
        $this->assertIsArray($meta_query);
        $this->assertNotEmpty($meta_query);

        $clause = $meta_query[0];
        $this->assertSame(TranslationService::META_LANG, $clause['key']);
        $this->assertSame('ar', $clause['value']);
        $this->assertSame('=', $clause['compare']);
    }

    public function test_filter_posts_by_locale_without_published_translations_falls_back(): void
    {
        $service = TranslationService::get_instance();
        $service->clear_cache();
        $GLOBALS['wp_is_admin'] = false;
        LocaleService::get_instance()->set_current_locale('cy');

        // No published Welsh posts in $GLOBALS['wp_post_meta']
        $GLOBALS['wp_post_meta'] = [];

        $query = new \WP_Query(['post_type' => 'post']);
        $service->filter_posts_by_locale($query);

        $meta_query = $query->get('meta_query');
        $this->assertIsArray($meta_query);
        $this->assertNotEmpty($meta_query);

        // Fallback to default locale posts so DOM translation pipeline can translate
        $clause = $meta_query[0];
        $this->assertSame('OR', $clause['relation']);
        $this->assertSame('en_GB', $clause[0]['value']);
        $this->assertSame('NOT EXISTS', $clause[1]['compare']);
    }

    public function test_filter_posts_by_locale_bypasses_admin_and_singular(): void
    {
        $service = TranslationService::get_instance();
        $service->clear_cache();

        // 1. Admin context
        $GLOBALS['wp_is_admin'] = true;
        $query1 = new \WP_Query(['post_type' => 'post']);
        $service->filter_posts_by_locale($query1);
        $this->assertEmpty($query1->get('meta_query'));

        // 2. Singular query
        $GLOBALS['wp_is_admin'] = false;
        $query2 = new \WP_Query(['post_type' => 'post']);
        $query2->is_singular = true;
        $service->filter_posts_by_locale($query2);
        $this->assertEmpty($query2->get('meta_query'));

        // 3. Explicit bypass flag
        $query3 = new \WP_Query(['post_type' => 'post', 'mwp_lingua_filter' => false]);
        $service->filter_posts_by_locale($query3);
        $this->assertEmpty($query3->get('meta_query'));
    }
}

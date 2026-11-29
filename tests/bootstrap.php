<?php
/**
 * PHPUnit test bootstrap.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

require_once dirname(__DIR__) . '/vendor/autoload.php';

if (!defined('ABSPATH')) {
    define('ABSPATH', dirname(__DIR__) . '/');
}

if (!defined('WP_CONTENT_DIR')) {
    define('WP_CONTENT_DIR', __DIR__ . '/fixtures/wp-content');
}

if (!function_exists('sanitize_title')) {
    function sanitize_title(string $title, string $fallback_title = '', string $context = 'save'): string
    {
        return strtolower(trim((string) preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
    }
}

if (!function_exists('get_post_type')) {
    function get_post_type(int|WP_Post|null $post = null): string|false
    {
        $p = get_post($post);
        return $p ? $p->post_type : false;
    }
}

if (!function_exists('register_post_meta')) {
    function register_post_meta(string $post_type, string $meta_key, array $args = []): bool
    {
        return true;
    }
}

if (!function_exists('__')) {
    /**
     * Minimal stub for WordPress translation function.
     *
     * @param string $text   Text to translate.
     * @param string $domain Text domain.
     * @return string Untranslated string in test environment.
     */
    function __(string $text, string $domain = 'default'): string
    {
        return $text;
    }
}

if (!function_exists('_x')) {
    /**
     * Minimal stub for WordPress contextual translation function.
     *
     * @param string $text    Text to translate.
     * @param string $context Context information for translators.
     * @param string $domain  Text domain.
     * @return string Untranslated string in test environment.
     */
    function _x(string $text, string $context, string $domain = 'default'): string
    {
        return $text;
    }
}

if (!function_exists('__return_false')) {
    function __return_false(): bool
    {
        return false;
    }
}

if (!function_exists('__return_true')) {
    function __return_true(): bool
    {
        return true;
    }
}

if (!function_exists('__return_empty_string')) {
    function __return_empty_string(): string
    {
        return '';
    }
}

if (!function_exists('remove_filter')) {
    function remove_filter(string $hook_name, callable|string|array $callback, int $priority = 10): bool
    {
        if (isset($GLOBALS['wp_filters'][$hook_name])) {
            foreach ($GLOBALS['wp_filters'][$hook_name] as $k => $hook) {
                if ($hook['callback'] === $callback && $hook['priority'] === $priority) {
                    unset($GLOBALS['wp_filters'][$hook_name][$k]);
                    return true;
                }
            }
        }
        return false;
    }
}

if (!function_exists('add_action')) {
    function add_action(string $hook, callable $callback, int $priority = 10, int $accepted_args = 1): void
    {
        $GLOBALS['wp_actions'][$hook][] = ['callback' => $callback, 'priority' => $priority, 'args' => $accepted_args];
    }
}

if (!function_exists('add_filter')) {
    function add_filter(string $hook, callable $callback, int $priority = 10, int $accepted_args = 1): void
    {
        $GLOBALS['wp_filters'][$hook][] = ['callback' => $callback, 'priority' => $priority, 'args' => $accepted_args];
    }
}

if (!function_exists('apply_filters')) {
    function apply_filters(string $hook_name, mixed $value, mixed ...$args): mixed
    {
        if (isset($GLOBALS['wp_filters'][$hook_name])) {
            foreach ($GLOBALS['wp_filters'][$hook_name] as $hook) {
                $value = ($hook['callback'])($value, ...$args);
            }
        }
        return $value;
    }
}

if (!function_exists('add_shortcode')) {
    function add_shortcode(string $tag, callable $callback): void
    {
        $GLOBALS['wp_shortcodes'][$tag] = $callback;
    }
}

if (!function_exists('shortcode_atts')) {
    function shortcode_atts(array $pairs, array|string $atts, string $shortcode = ''): array
    {
        $atts = (array) $atts;
        $out  = [];
        foreach ($pairs as $name => $default) {
            if (array_key_exists($name, $atts)) {
                $out[$name] = $atts[$name];
            } else {
                $out[$name] = $default;
            }
        }
        return $out;
    }
}

if (!function_exists('wp_get_environment_type')) {
    function wp_get_environment_type(): string
    {
        return $GLOBALS['wp_environment_type'] ?? 'local';
    }
}

if (!function_exists('is_email')) {
    function is_email(string $email): bool
    {
        return (bool) filter_var($email, FILTER_VALIDATE_EMAIL);
    }
}

if (!function_exists('is_admin')) {
    function is_admin(): bool
    {
        return $GLOBALS['wp_is_admin'] ?? false;
    }
}

if (!function_exists('home_url')) {
    function home_url(string $path = '', ?string $scheme = null): string
    {
        $base = $GLOBALS['wp_home_url'] ?? 'http://localhost:8080';
        return $path !== '' ? rtrim($base, '/') . '/' . ltrim($path, '/') : $base;
    }
}

if (!function_exists('wp_parse_url')) {
    function wp_parse_url(string $url, int $component = -1)
    {
        return parse_url($url, $component);
    }
}

if (!function_exists('get_bloginfo')) {
    function get_bloginfo(string $show = ''): string
    {
        return $GLOBALS['wp_bloginfo'][$show] ?? 'Modern WordPress';
    }
}

if (!function_exists('get_option')) {
    function get_option(string $option, mixed $default = false): mixed
    {
        return $GLOBALS['wp_options'][$option] ?? $default;
    }
}

if (!function_exists('update_option')) {
    function update_option(string $option, mixed $value, mixed $autoload = null): bool
    {
        $GLOBALS['wp_options'][$option] = $value;
        return true;
    }
}

if (!function_exists('sanitize_email')) {
    function sanitize_email(string $email): string
    {
        return filter_var($email, FILTER_VALIDATE_EMAIL) ? strtolower(trim($email)) : '';
    }
}

if (!function_exists('sanitize_text_field')) {
    function sanitize_text_field(string $str): string
    {
        return trim(strip_tags($str));
    }
}

if (!function_exists('sanitize_key')) {
    function sanitize_key(string $key): string
    {
        $key = strtolower($key);
        return preg_replace('/[^a-z0-9_\-]/', '', $key) ?? '';
    }
}

if (!function_exists('register_taxonomy_for_object_type')) {
    function register_taxonomy_for_object_type(string $taxonomy, string $object_type): bool
    {
        $GLOBALS['wp_taxonomies_for_object_type'][$object_type][] = $taxonomy;
        return true;
    }
}

if (!class_exists('WP_Error')) {
    class WP_Error
    {
        public function __construct(private string $code = '', private string $message = '', private mixed $data = '')
        {
        }

        public function get_error_message(): string
        {
            return $this->message;
        }

        public function get_error_code(): string
        {
            return $this->code;
        }
    }
}

if (!class_exists('WP_Query')) {
    class WP_Query
    {
        public bool $is_main_query = true;
        public bool $is_category = false;
        public bool $is_tag = false;
        public bool $is_singular = false;
        public bool $is_single = false;
        public bool $is_page = false;
        public array $query_vars = [];
        public array $posts = [];
        public int $found_posts = 0;
        public int $max_num_pages = 0;
        public int $current_post = -1;
        public int $post_count = 0;

        public function is_singular(): bool
        {
            return $this->is_singular;
        }

        public function is_single(): bool
        {
            return $this->is_single;
        }

        public function is_page(): bool
        {
            return $this->is_page;
        }

        public function __construct(mixed $args = [])
        {
            if (is_array($args)) {
                $this->query_vars = $args;
            }
        }

        public function have_posts(): bool
        {
            return $this->current_post + 1 < count($this->posts);
        }

        public function the_post(): void
        {
            $this->current_post++;
        }

        public function is_main_query(): bool
        {
            return $this->is_main_query;
        }

        public function is_category(): bool
        {
            return $this->is_category;
        }

        public function is_tag(): bool
        {
            return $this->is_tag;
        }

        public function get(string $var, mixed $default = ''): mixed
        {
            return $this->query_vars[$var] ?? $default;
        }

        public function set(string $var, mixed $value): void
        {
            $this->query_vars[$var] = $value;
        }
    }
}

if (!function_exists('register_setting')) {
    function register_setting(string $option_group, string $option_name, array $args = []): void
    {
        $GLOBALS['wp_settings'][$option_group][$option_name] = $args;
    }
}

if (!function_exists('register_post_type')) {
    function register_post_type(string $post_type, array|string $args = []): object
    {
        $GLOBALS['wp_post_types'][$post_type] = (object) (is_array($args) ? $args : []);
        return $GLOBALS['wp_post_types'][$post_type];
    }
}

if (!function_exists('register_taxonomy')) {
    function register_taxonomy(string $taxonomy, array|string $object_type, array|string $args = []): object
    {
        $GLOBALS['wp_taxonomies'][$taxonomy] = (object) [
            'object_type' => (array) $object_type,
            'args'        => (array) $args,
        ];
        return $GLOBALS['wp_taxonomies'][$taxonomy];
    }
}

if (!function_exists('add_settings_section')) {
    function add_settings_section(string $id, string $title, callable $callback, string $page): void
    {
        $GLOBALS['wp_settings_sections'][$page][$id] = ['title' => $title, 'callback' => $callback];
    }
}

if (!function_exists('add_settings_field')) {
    function add_settings_field(string $id, string $title, callable $callback, string $page, string $section = 'default', array $args = []): void
    {
        $GLOBALS['wp_settings_fields'][$page][$section][$id] = ['title' => $title, 'callback' => $callback, 'args' => $args];
    }
}

if (!function_exists('add_menu_page')) {
    function add_menu_page(string $page_title, string $menu_title, string $capability, string $menu_slug, callable $callback = null, string $icon_url = '', int|float $position = null): string
    {
        $GLOBALS['wp_menu_pages'][$menu_slug] = [
            'page_title' => $page_title,
            'menu_title' => $menu_title,
            'capability' => $capability,
            'callback'   => $callback,
            'icon_url'   => $icon_url,
            'position'   => $position,
        ];
        return $menu_slug;
    }
}

if (!function_exists('add_submenu_page')) {
    function add_submenu_page(string $parent_slug, string $page_title, string $menu_title, string $capability, string $menu_slug, callable $callback = null, int|float $position = null): string
    {
        $GLOBALS['wp_submenu_pages'][$parent_slug][$menu_slug] = [
            'page_title' => $page_title,
            'menu_title' => $menu_title,
            'capability' => $capability,
            'callback'   => $callback,
            'position'   => $position,
        ];
        return $menu_slug;
    }
}

if (!function_exists('remove_submenu_page')) {
    function remove_submenu_page(string $menu_slug, string $submenu_slug): array|false
    {
        if (isset($GLOBALS['wp_submenu_pages'][$menu_slug][$submenu_slug])) {
            $item = $GLOBALS['wp_submenu_pages'][$menu_slug][$submenu_slug];
            unset($GLOBALS['wp_submenu_pages'][$menu_slug][$submenu_slug]);
            return $item;
        }
        $GLOBALS['wp_removed_submenu_pages'][$menu_slug][] = $submenu_slug;
        return false;
    }
}

if (!function_exists('add_options_page')) {
    function add_options_page(string $page_title, string $menu_title, string $capability, string $menu_slug, callable $callback = null, int $position = null): string
    {
        $GLOBALS['wp_options_pages'][$menu_slug] = [
            'page_title' => $page_title,
            'menu_title' => $menu_title,
            'capability' => $capability,
            'callback'   => $callback,
            'position'   => $position,
        ];
        return $menu_slug;
    }
}

if (!function_exists('current_user_can')) {
    function current_user_can(string $capability, ...$args): bool
    {
        return $GLOBALS['wp_current_user_can'][$capability] ?? true;
    }
}

if (!function_exists('admin_url')) {
    function admin_url(string $path = '', string $scheme = 'admin'): string
    {
        return 'http://localhost:8080/wp-admin/' . ltrim($path, '/');
    }
}

if (!function_exists('esc_url')) {
    function esc_url(string $url): string
    {
        return filter_var($url, FILTER_SANITIZE_URL) ?: '';
    }
}

if (!function_exists('esc_url_raw')) {
    function esc_url_raw(string $url): string
    {
        return filter_var($url, FILTER_SANITIZE_URL) ?: '';
    }
}

if (!function_exists('esc_html')) {
    function esc_html(string $text): string
    {
        return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('esc_html__')) {
    function esc_html__(string $text, string $domain = 'default'): string
    {
        return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('esc_attr')) {
    function esc_attr(string $text): string
    {
        return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('esc_attr__')) {
    function esc_attr__(string $text, string $domain = 'default'): string
    {
        return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('esc_attr_e')) {
    function esc_attr_e(string $text, string $domain = 'default'): void
    {
        echo htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('esc_html_e')) {
    function esc_html_e(string $text, string $domain = 'default'): void
    {
        echo htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('wp_unslash')) {
    function wp_unslash(mixed $value): mixed
    {
        return is_string($value) ? stripslashes($value) : $value;
    }
}

if (!function_exists('esc_js')) {
    function esc_js(string $text): string
    {
        return addslashes($text);
    }
}

if (!function_exists('esc_textarea')) {
    function esc_textarea(string $text): string
    {
        return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('wp_kses_post')) {
    function wp_kses_post(string $data): string
    {
        return $data;
    }
}

if (!function_exists('wp_nonce_url')) {
    function wp_nonce_url(string $actionurl, int|string $action = -1, string $name = '_wpnonce'): string
    {
        $sep = str_contains($actionurl, '?') ? '&' : '?';
        return $actionurl . $sep . $name . '=test_nonce';
    }
}

if (!function_exists('wp_trim_words')) {
    function wp_trim_words(string $text, int $num_words = 55, ?string $more = null): string
    {
        $words = preg_split("/[\n\r\t ]+/", $text, $num_words + 1, PREG_SPLIT_NO_EMPTY) ?: [];
        if (count($words) > $num_words) {
            array_pop($words);
            return implode(' ', $words) . ($more ?? '&hellip;');
        }
        return implode(' ', $words);
    }
}

if (!function_exists('paginate_links')) {
    function paginate_links(array|string $args = ''): string|array|null
    {
        return '<span class="page-numbers current">1</span>';
    }
}

if (!function_exists('checked')) {
    function checked(mixed $checked, mixed $current = true, bool $echo = true): string
    {
        $result = ((string) $checked === (string) $current) ? " checked='checked'" : '';
        if ($echo) {
            echo $result;
        }
        return $result;
    }
}

if (!function_exists('selected')) {
    function selected(mixed $selected, mixed $current = true, bool $echo = true): string
    {
        $result = ((string) $selected === (string) $current) ? " selected='selected'" : '';
        if ($echo) {
            echo $result;
        }
        return $result;
    }
}

if (!function_exists('settings_fields')) {
    function settings_fields(string $option_group): void
    {
        echo "<input type='hidden' name='option_page' value='" . esc_attr($option_group) . "' />";
    }
}

if (!function_exists('do_settings_sections')) {
    function do_settings_sections(string $page): void
    {
    }
}

if (!function_exists('do_settings_fields')) {
    function do_settings_fields(string $page, string $section): void
    {
        global $wp_settings_fields;
        if (!isset($wp_settings_fields[$page][$section])) {
            return;
        }
        foreach ((array) $wp_settings_fields[$page][$section] as $field) {
            echo '<tr><th scope="row">' . ($field['title'] ?? '') . '</th><td>';
            if (isset($field['callback']) && is_callable($field['callback'])) {
                call_user_func($field['callback'], $field['args'] ?? []);
            }
            echo '</td></tr>';
        }
    }
}

if (!function_exists('submit_button')) {
    function submit_button(string $text = 'Save Changes', string $type = 'primary', string $name = 'submit', bool $wrap = true, array $other_attributes = []): void
    {
        echo "<button type='submit' name='" . esc_attr($name) . "'>" . esc_html($text) . "</button>";
    }
}

if (!function_exists('settings_errors')) {
    function settings_errors(): void
    {
    }
}

if (!function_exists('wp_die')) {
    function wp_die(string $message = '', string $title = '', array|int $args = []): void
    {
        throw new \RuntimeException($message);
    }
}

if (!function_exists('wp_mail')) {
    function wp_mail(string|array $to, string $subject, string $message, string|array $headers = '', array $attachments = []): bool
    {
        $GLOBALS['wp_mail_sent'][] = compact('to', 'subject', 'message', 'headers', 'attachments');
        return true;
    }
}

if (!function_exists('check_admin_referer')) {
    function check_admin_referer(string|int $action = -1, string $query_arg = '_wpnonce'): int|false
    {
        if (isset($GLOBALS['wp_fail_nonce']) && $GLOBALS['wp_fail_nonce']) {
            throw new \RuntimeException('Nonce verification failed.');
        }
        return 1;
    }
}

if (!function_exists('wp_safe_redirect')) {
    function wp_safe_redirect(string $location, int $status = 302, string $fallback_fallback = ''): bool
    {
        $GLOBALS['wp_redirect_url'] = $location;
        return true;
    }
}

if (!function_exists('wp_get_current_user')) {
    function wp_get_current_user(): object
    {
        if (isset($GLOBALS['wp_current_user'])) {
            return $GLOBALS['wp_current_user'];
        }
        if (class_exists('WP_User')) {
            $user = new WP_User(1);
            $user->display_name = 'Administrator';
            $user->user_login   = 'admin';
            $user->user_email   = 'admin@modern-wordpress.pro';
            return $user;
        }
        return (object) [
            'ID'           => 1,
            'user_email'   => 'admin@modern-wordpress.pro',
            'display_name' => 'Administrator',
            'user_login'   => 'admin',
        ];
    }
}

if (!function_exists('is_user_logged_in')) {
    function is_user_logged_in(): bool
    {
        return $GLOBALS['wp_is_user_logged_in'] ?? true;
    }
}

if (!function_exists('get_page_by_path')) {
    function get_page_by_path(string $page_path, string $output = 'OBJECT', string|array $post_type = 'page'): ?object
    {
        return $GLOBALS['wp_pages'][$page_path] ?? null;
    }
}

if (!function_exists('wp_insert_post')) {
    /**
     * @param array<string, mixed> $postarr
     */
    function wp_insert_post(array $postarr): int
    {
        $id = count($GLOBALS['wp_pages'] ?? []) + 1;
        $post = (object) array_merge(['ID' => $id], $postarr);
        $slug = (string) ($postarr['post_name'] ?? ('page-' . $id));
        $GLOBALS['wp_pages'][$slug] = $post;
        return $id;
    }
}

if (!function_exists('add_query_arg')) {
    function add_query_arg(...$args): string
    {
        if (count($args) === 3 && is_string($args[0]) && is_string($args[2])) {
            $parsed_url = parse_url($args[2]);
            $query_args = [];
            if (!empty($parsed_url['query'])) {
                parse_str($parsed_url['query'], $query_args);
            }
            $query_args[$args[0]] = (string) $args[1];
            $prefix = '';
            if (!empty($parsed_url['scheme']) && !empty($parsed_url['host'])) {
                $port   = !empty($parsed_url['port']) ? ':' . $parsed_url['port'] : '';
                $prefix = $parsed_url['scheme'] . '://' . $parsed_url['host'] . $port;
            }
            $path = $parsed_url['path'] ?? '/';
            return $prefix . $path . '?' . http_build_query($query_args);
        }
        if (count($args) === 2 && is_array($args[0]) && is_string($args[1])) {
            $query     = http_build_query($args[0]);
            $separator = str_contains($args[1], '?') ? '&' : '?';
            return $args[1] . $separator . $query;
        }
        return 'http://localhost:8080/wp-admin/admin.php?page=modern-wordpress-settings';
    }
}

if (!function_exists('wp_nonce_field')) {
    function wp_nonce_field(string|int $action = -1, string $name = '_wpnonce', bool $referer = true, bool $echo = true): string
    {
        $html = '<input type="hidden" name="' . esc_attr($name) . '" value="test_nonce" />';
        if ($echo) {
            echo $html;
        }
        return $html;
    }
}

if (!function_exists('wp_verify_nonce')) {
    function wp_verify_nonce(string $nonce, string|int $action = -1): int|false
    {
        return 'test_nonce' === $nonce ? 1 : false;
    }
}

if (!function_exists('get_transient')) {
    function get_transient(string $transient): mixed
    {
        return $GLOBALS['wp_transients'][$transient] ?? false;
    }
}

if (!function_exists('set_transient')) {
    function set_transient(string $transient, mixed $value, int $expiration = 0): bool
    {
        $GLOBALS['wp_transients'][$transient] = $value;
        return true;
    }
}

if (!function_exists('delete_transient')) {
    function delete_transient(string $transient): bool
    {
        unset($GLOBALS['wp_transients'][$transient]);
        return true;
    }
}

if (!function_exists('is_wp_error')) {
    function is_wp_error(mixed $thing): bool
    {
        return $thing instanceof WP_Error;
    }
}

if (!function_exists('wp_json_encode')) {
    function wp_json_encode(mixed $data): string|false
    {
        return json_encode($data);
    }
}

if (!function_exists('wp_remote_post')) {
    function wp_remote_post(string $url, array $args = []): array|WP_Error
    {
        if (isset($GLOBALS['wp_remote_post_handler'])) {
            return ($GLOBALS['wp_remote_post_handler'])($url, $args);
        }
        return [
            'response' => ['code' => 200, 'message' => 'OK'],
            'body'     => json_encode([
                'valid'      => true,
                'status'     => 'active',
                'tier'       => 'customer',
                'tier_label' => 'FREE',
                'message'    => 'Valid key',
            ]),
        ];
    }
}

if (!function_exists('wp_remote_retrieve_response_code')) {
    function wp_remote_retrieve_response_code(array $response): int
    {
        return (int) ($response['response']['code'] ?? 200);
    }
}

if (!function_exists('wp_remote_retrieve_body')) {
    function wp_remote_retrieve_body(array $response): string
    {
        return (string) ($response['body'] ?? '');
    }
}

if (!function_exists('add_role')) {
    function add_role(string $role, string $display_name, array $capabilities = []): ?object
    {
        $GLOBALS['wp_roles'][$role] = [
            'name'         => $display_name,
            'capabilities' => $capabilities,
        ];
        return (object) $GLOBALS['wp_roles'][$role];
    }
}

if (!function_exists('remove_role')) {
    function remove_role(string $role): void
    {
        unset($GLOBALS['wp_roles'][$role]);
    }
}

if (!class_exists('WP_User')) {
    class WP_User
    {
        public int $ID = 1;
        public string $user_login = 'testuser';
        public string $user_email = 'test@modern-wordpress.pro';
        public string $display_name = 'Test User';
        public string $user_registered = '2026-01-01 00:00:00';
        public array $roles = ['mwp_customer'];

        public function __construct(int $id = 1)
        {
            $this->ID = $id;
        }

        public function add_role(string $role): void
        {
            if (!in_array($role, $this->roles, true)) {
                $this->roles[] = $role;
            }
        }
    }
}

if (!function_exists('get_userdata')) {
    function get_userdata(int $user_id): ?object
    {
        return $GLOBALS['wp_users'][$user_id] ?? null;
    }
}

if (!function_exists('update_user_meta')) {
    function update_user_meta(int $user_id, string $meta_key, mixed $meta_value, mixed $prev_value = ''): int|bool
    {
        $GLOBALS['wp_user_meta'][$user_id][$meta_key] = $meta_value;
        return true;
    }
}

if (!function_exists('get_user_meta')) {
    function get_user_meta(int $user_id, string $key = '', bool $single = false): mixed
    {
        if (empty($key)) {
            return $GLOBALS['wp_user_meta'][$user_id] ?? [];
        }
        $val = $GLOBALS['wp_user_meta'][$user_id][$key] ?? ($single ? '' : []);
        return $single && is_array($val) ? ($val[0] ?? '') : $val;
    }
}

if (!function_exists('get_users')) {
    function get_users(array $args = []): array
    {
        if (isset($GLOBALS['wp_get_users_handler'])) {
            return ($GLOBALS['wp_get_users_handler'])($args);
        }
        $meta_key   = $args['meta_key'] ?? '';
        $meta_value = $args['meta_value'] ?? '';

        $matched = [];
        if (!empty($GLOBALS['wp_user_meta'])) {
            foreach ($GLOBALS['wp_user_meta'] as $uid => $meta) {
                if (isset($meta[$meta_key]) && $meta[$meta_key] === $meta_value) {
                    $matched[] = $uid;
                }
            }
        }
        return $matched;
    }
}

if (!function_exists('sanitize_user')) {
    function sanitize_user(string $username, bool $strict = false): string
    {
        return preg_replace('/[^a-zA-Z0-9_\-\.]/', '', $username) ?: 'user';
    }
}

if (!function_exists('sanitize_textarea_field')) {
    function sanitize_textarea_field(string $str): string
    {
        return trim(strip_tags($str));
    }
}

if (!function_exists('is_email')) {
    function is_email(mixed $email): bool
    {
        return is_string($email) && false !== filter_var($email, FILTER_VALIDATE_EMAIL);
    }
}

if (!function_exists('username_exists')) {
    function username_exists(string $username): ?int
    {
        foreach ($GLOBALS['wp_users'] ?? [] as $uid => $user) {
            if (isset($user->user_login) && strtolower($user->user_login) === strtolower($username)) {
                return (int) $uid;
            }
        }
        return null;
    }
}

if (!function_exists('email_exists')) {
    function email_exists(string $email): ?int
    {
        foreach ($GLOBALS['wp_users'] ?? [] as $uid => $user) {
            if (isset($user->user_email) && strtolower($user->user_email) === strtolower($email)) {
                return (int) $uid;
            }
        }
        return null;
    }
}

if (!function_exists('absint')) {
    function absint(mixed $maybeint): int
    {
        return abs((int) $maybeint);
    }
}

if (!function_exists('wp_strip_all_tags')) {
    function wp_strip_all_tags(string $text, bool $remove_breaks = false): string
    {
        $text = preg_replace('@<(script|style)[^>]*?>.*?</\\1>@si', '', $text) ?? $text;
        $text = strip_tags($text);
        if ($remove_breaks) {
            $text = preg_replace('/[\r\n\t ]+/', ' ', $text) ?? $text;
        }
        return trim($text);
    }
}

if (!function_exists('wp_enqueue_script')) {
    function wp_enqueue_script(string $handle, string $src = '', array $deps = [], mixed $ver = false, mixed $args = []): void
    {
        $GLOBALS['wp_enqueued_scripts'][$handle] = [
            'src'  => $src,
            'deps' => $deps,
            'ver'  => $ver,
            'args' => $args,
        ];
    }
}

if (!function_exists('wp_localize_script')) {
    function wp_localize_script(string $handle, string $object_name, array $data): bool
    {
        $GLOBALS['wp_localized_scripts'][$handle][$object_name] = $data;
        return true;
    }
}

if (!function_exists('wp_register_style')) {
    function wp_register_style(string $handle, string|false $src = false, array $deps = [], mixed $ver = false, string $media = 'all'): bool
    {
        $GLOBALS['wp_registered_styles'][$handle] = [
            'src'  => $src,
            'deps' => $deps,
            'ver'  => $ver,
            'media' => $media,
        ];
        return true;
    }
}

if (!function_exists('wp_enqueue_style')) {
    function wp_enqueue_style(string $handle, string $src = '', array $deps = [], mixed $ver = false, string $media = 'all'): void
    {
        $GLOBALS['wp_enqueued_styles'][$handle] = [
            'src'  => $src,
            'deps' => $deps,
            'ver'  => $ver,
            'media' => $media,
        ];
    }
}

if (!function_exists('wp_add_inline_style')) {
    function wp_add_inline_style(string $handle, string $data): bool
    {
        $GLOBALS['wp_inline_styles'][$handle][] = $data;
        return true;
    }
}

if (!function_exists('wp_generate_password')) {
    function wp_generate_password(int $length = 12, bool $special_chars = true, bool $extra_special_chars = false): string
    {
        return bin2hex(random_bytes((int) max(1, $length / 2)));
    }
}

if (!function_exists('wp_insert_user')) {
    function wp_insert_user(array $userdata): int|WP_Error
    {
        $id = count($GLOBALS['wp_users'] ?? []) + 100;
        $user = new WP_User($id);
        $user->user_login   = (string) ($userdata['user_login'] ?? 'user_' . $id);
        $user->user_email   = (string) ($userdata['user_email'] ?? $user->user_login . '@example.com');
        $user->display_name = (string) ($userdata['display_name'] ?? $user->user_login);
        $user->roles        = isset($userdata['role']) ? [(string) $userdata['role']] : ['mwp_customer'];
        $GLOBALS['wp_users'][$id] = $user;
        return $id;
    }
}

if (!function_exists('wp_update_user')) {
    function wp_update_user(array $userdata): int|WP_Error
    {
        $id = (int) ($userdata['ID'] ?? 0);
        if ($id <= 0 || !isset($GLOBALS['wp_users'][$id])) {
            return new WP_Error('user_not_found', 'User not found');
        }
        $user = $GLOBALS['wp_users'][$id];
        if (isset($userdata['user_email'])) {
            $user->user_email = (string) $userdata['user_email'];
        }
        if (isset($userdata['display_name'])) {
            $user->display_name = (string) $userdata['display_name'];
        }
        if (isset($userdata['role'])) {
            $user->roles = [(string) $userdata['role']];
        }
        return $id;
    }
}

if (!function_exists('wp_delete_user')) {
    function wp_delete_user(int $id, ?int $reassign = null): bool
    {
        if (isset($GLOBALS['wp_users'][$id])) {
            unset($GLOBALS['wp_users'][$id]);
            unset($GLOBALS['wp_user_meta'][$id]);
            return true;
        }
        return false;
    }
}

if (!function_exists('register_rest_route')) {
    function register_rest_route(string $namespace, string $route, array $args = [], bool $override = false): bool
    {
        $GLOBALS['wp_rest_routes'][$namespace][$route] = $args;
        return true;
    }
}

if (!class_exists('WP_REST_Request')) {
    class WP_REST_Request
    {
        public function __construct(private array $params = [], private string $route = '')
        {
        }

        public function get_param(string $key): mixed
        {
            return $this->params[$key] ?? null;
        }

        public function get_json_params(): ?array
        {
            return $this->params;
        }

        public function get_route(): string
        {
            return $this->route;
        }

        public function set_route(string $route): void
        {
            $this->route = $route;
        }
    }
}

if (!class_exists('WP_REST_Response')) {
    class WP_REST_Response
    {
        private array $headers = [];

        public function __construct(private mixed $data = null, private int $status = 200)
        {
        }

        public function get_data(): mixed
        {
            return $this->data;
        }

        public function get_status(): int
        {
            return $this->status;
        }

        public function header(string $key, string $value, bool $replace = true): void
        {
            $this->headers[$key] = $value;
        }

        public function get_headers(): array
        {
            return $this->headers;
        }
    }
}

if (!function_exists('register_activation_hook')) {
    function register_activation_hook(string $file, callable $function): void
    {
        $GLOBALS['wp_activation_hooks'][$file] = $function;
    }
}

if (!function_exists('register_deactivation_hook')) {
    function register_deactivation_hook(string $file, callable $function): void
    {
        $GLOBALS['wp_deactivation_hooks'][$file] = $function;
    }
}

if (!function_exists('get_file_data')) {
    function get_file_data(string $file, array $default_headers, string $context = ''): array
    {
        if (!file_exists($file)) {
            return array_fill_keys(array_keys($default_headers), '');
        }
        $file_data = (string) file_get_contents($file, false, null, 0, 8192);
        $all_headers = $default_headers;
        foreach ($default_headers as $field => $regex) {
            if (preg_match('/^[ \t\/*#@]*' . preg_quote($regex, '/') . ':(.*)$/mi', $file_data, $match)) {
                $all_headers[$field] = trim($match[1]);
            } else {
                $all_headers[$field] = '';
            }
        }
        return $all_headers;
    }
}

if (!class_exists('WP_Block')) {
    class WP_Block
    {
        public array $context = array();

        public function __construct(array $context = array())
        {
            $this->context = $context;
        }
    }
}

if (!function_exists('sanitize_html_class')) {
    function sanitize_html_class(string $class, string $fallback = ''): string
    {
        $sanitized = preg_replace('/%[a-fA-F0-9]{2}/', '', $class);
        $sanitized = preg_replace('/[^A-Za-z0-9_-]/', '', (string) $sanitized);
        return '' === $sanitized ? $fallback : (string) $sanitized;
    }
}

if (!function_exists('get_the_ID')) {
    function get_the_ID(): int|false
    {
        return $GLOBALS['wp_current_post_id'] ?? false;
    }
}

if (!function_exists('get_the_title')) {
    function get_the_title(int $post_id = 0): string
    {
        return $GLOBALS['wp_post_titles'][$post_id] ?? 'Sample Post';
    }
}

if (!function_exists('get_template')) {
    function get_template(): string
    {
        return $GLOBALS['wp_current_theme'] ?? 'mwp_baseline';
    }
}

if (!function_exists('get_stylesheet')) {
    function get_stylesheet(): string
    {
        return $GLOBALS['wp_current_stylesheet'] ?? ($GLOBALS['wp_current_theme'] ?? 'mwp_baseline');
    }
}

if (!function_exists('wp_get_theme')) {
    function wp_get_theme(?string $stylesheet = null): object
    {
        $theme_name = $stylesheet ?? ($GLOBALS['wp_current_stylesheet'] ?? ($GLOBALS['wp_current_theme'] ?? 'mwp_baseline'));
        return new class($theme_name) {
            private string $name;
            public function __construct(string $name) {
                $this->name = $name;
            }
            public function get_stylesheet(): string {
                return $this->name;
            }
            public function get_template(): string {
                return $this->name;
            }
            public function get(string $header): string {
                return '1.0.0';
            }
        };
    }
}

if (!function_exists('has_site_icon')) {
    function has_site_icon(?int $blog_id = 0): bool
    {
        return !empty($GLOBALS['wp_site_icon']);
    }
}

if (!function_exists('get_site_icon_url')) {
    function get_site_icon_url(int $size = 512, string $url = '', int $blog_id = 0): string
    {
        if (!empty($GLOBALS['wp_site_icon_urls'][$size])) {
            return $GLOBALS['wp_site_icon_urls'][$size];
        }
        if (!empty($GLOBALS['wp_site_icon'])) {
            return 'http://localhost:8080/wp-content/uploads/site-icon-' . $size . 'x' . $size . '.png';
        }
        return $url;
    }
}

if (!function_exists('get_permalink')) {
    function get_permalink(int|WP_Post $post = 0, bool $leavename = false): string|false
    {
        $id = is_object($post) ? (int) $post->ID : (int) $post;
        if ($id <= 0) {
            $id = (int) get_the_ID();
        }
        return 'http://localhost:8080/?p=' . $id;
    }
}

if (!function_exists('has_post_thumbnail')) {
    function has_post_thumbnail(?int $post_id = null): bool
    {
        $id = $post_id ?? (int) get_the_ID();
        return !empty($GLOBALS['wp_post_thumbnails'][$id]);
    }
}

if (!function_exists('get_post_thumbnail_id')) {
    function get_post_thumbnail_id(?int $post_id = null): int|false
    {
        $id = $post_id ?? (int) get_the_ID();
        return $GLOBALS['wp_post_thumbnails'][$id] ?? false;
    }
}

if (!function_exists('wp_get_attachment_image_url')) {
    function wp_get_attachment_image_url(int $attachment_id, string|array $size = 'thumbnail', bool $icon = false): string|false
    {
        return $GLOBALS['wp_attachment_urls'][$attachment_id] ?? false;
    }
}

if (!function_exists('get_the_post_thumbnail')) {
    function get_the_post_thumbnail(?int $post_id = null, string|array $size = 'post-thumbnail', string|array $attr = ''): string
    {
        $id = $post_id ?? (int) get_the_ID();
        if (!has_post_thumbnail($id)) {
            return '';
        }
        return '<img src="https://example.com/thumb.jpg" class="attachment-post-thumbnail size-post-thumbnail wp-post-image" alt="Thumbnail" />';
    }
}

if (!function_exists('is_singular')) {
    function is_singular(string|array $post_types = ''): bool
    {
        if (isset($GLOBALS['wp_is_singular'])) {
            return (bool) $GLOBALS['wp_is_singular'];
        }
        return true;
    }
}

if (!function_exists('is_front_page')) {
    function is_front_page(): bool
    {
        return $GLOBALS['wp_is_front_page'] ?? false;
    }
}

if (!function_exists('is_home')) {
    function is_home(): bool
    {
        return $GLOBALS['wp_is_home'] ?? false;
    }
}

if (!function_exists('in_the_loop')) {
    function in_the_loop(): bool
    {
        return $GLOBALS['wp_in_the_loop'] ?? true;
    }
}

if (!function_exists('is_main_query')) {
    function is_main_query(): bool
    {
        return $GLOBALS['wp_is_main_query'] ?? true;
    }
}

if (!class_exists('WP_Post')) {
    class WP_Post
    {
        public int $ID = 0;
        public string $post_title = '';
        public string $post_name = '';
        public string $post_content = '';
        public string $post_excerpt = '';
        public string $post_status = 'publish';
        public int|string $post_author = 1;
        public string $post_type = 'attachment';
        public string $post_mime_type = '';

        public function __construct(?object $post = null)
        {
            if ($post) {
                foreach (get_object_vars($post) as $key => $val) {
                    $this->$key = $val;
                }
            }
        }
    }
}

if (!function_exists('get_post_mime_type')) {
    function get_post_mime_type(int|WP_Post $post = 0): string|false
    {
        $id = is_int($post) ? $post : $post->ID;
        return $GLOBALS['wp_post_mime_types'][$id] ?? 'image/svg+xml';
    }
}

if (!function_exists('get_attached_file')) {
    function get_attached_file(int $attachment_id, bool $unfiltered = false): string|false
    {
        return $GLOBALS['wp_attached_files'][$attachment_id] ?? false;
    }
}

if (!function_exists('_wp_relative_upload_path')) {
    function _wp_relative_upload_path(string $path): string
    {
        return basename($path);
    }
}

if (!function_exists('wp_get_attachment_url')) {
    function wp_get_attachment_url(int $attachment_id): string|false
    {
        return $GLOBALS['wp_attachment_urls'][$attachment_id] ?? ('http://localhost:8080/wp-content/uploads/' . $attachment_id . '.svg');
    }
}

if (!defined('ARRAY_A')) {
    define('ARRAY_A', 'ARRAY_A');
}

if (!function_exists('plugins_url')) {
    function plugins_url(string $path = '', string $plugin = ''): string
    {
        return 'http://localhost:8080/wp-content/plugins/' . ltrim($path, '/');
    }
}

if (!defined('DAY_IN_SECONDS')) {
    define('DAY_IN_SECONDS', 86400);
}

if (!defined('COOKIEPATH')) {
    define('COOKIEPATH', '/');
}

if (!defined('COOKIE_DOMAIN')) {
    define('COOKIE_DOMAIN', '');
}

if (!function_exists('is_ssl')) {
    function is_ssl(): bool
    {
        return false;
    }
}

if (!function_exists('flush_rewrite_rules')) {
    function flush_rewrite_rules(bool $hard = true): void
    {
        $GLOBALS['wp_rewrite_flushed'] = true;
    }
}

if (!function_exists('wp_create_nonce')) {
    function wp_create_nonce(string|int $action = -1): string
    {
        return substr(md5((string) $action . 'test_salt'), 0, 10);
    }
}

if (!function_exists('get_post')) {
    function get_post(int|WP_Post|null $post = null, string $output = 'OBJECT'): ?WP_Post
    {
        if ($post instanceof WP_Post) {
            return $post;
        }
        $id = is_int($post) ? $post : 0;
        if (isset($GLOBALS['wp_posts'][$id])) {
            return $GLOBALS['wp_posts'][$id] instanceof WP_Post ? $GLOBALS['wp_posts'][$id] : new WP_Post($GLOBALS['wp_posts'][$id]);
        }
        $mock = new WP_Post();
        $mock->ID = $id;
        $mock->post_title = 'Sample Post ' . $id;
        $mock->post_content = 'Sample Content ' . $id;
        $mock->post_type = 'post';
        $mock->post_status = 'publish';
        $mock->post_author = 1;
        return $mock;
    }
}

if (!function_exists('get_post_meta')) {
    function get_post_meta(int $post_id, string $key = '', bool $single = false): mixed
    {
        if (empty($key)) {
            return $GLOBALS['wp_post_meta'][$post_id] ?? [];
        }
        $val = $GLOBALS['wp_post_meta'][$post_id][$key] ?? null;
        if ($single) {
            return is_array($val) ? ($val[0] ?? '') : ($val ?? '');
        }
        return is_array($val) ? $val : ($val !== null ? [$val] : []);
    }
}

if (!function_exists('update_post_meta')) {
    function update_post_meta(int $post_id, string $meta_key, mixed $meta_value, mixed $prev_value = ''): int|bool
    {
        if (!isset($GLOBALS['wp_post_meta'][$post_id])) {
            $GLOBALS['wp_post_meta'][$post_id] = [];
        }
        $GLOBALS['wp_post_meta'][$post_id][$meta_key] = $meta_value;
        return true;
    }
}

if (!function_exists('delete_post_meta')) {
    function delete_post_meta(int $post_id, string $meta_key, mixed $meta_value = ''): bool
    {
        if (isset($GLOBALS['wp_post_meta'][$post_id][$meta_key])) {
            unset($GLOBALS['wp_post_meta'][$post_id][$meta_key]);
            return true;
        }
        return false;
    }
}

if (!function_exists('add_meta_box')) {
    function add_meta_box(
        string $id,
        string $title,
        callable $callback,
        string|array|null $screen = null,
        string $context = 'advanced',
        string $priority = 'default',
        ?array $callback_args = null
    ): void {
        $GLOBALS['wp_meta_boxes'][$id] = [
            'id'       => $id,
            'title'    => $title,
            'callback' => $callback,
            'screen'   => $screen,
            'context'  => $context,
            'priority' => $priority,
        ];
    }
}

if (!defined('OBJECT')) {
    define('OBJECT', 'OBJECT');
}

if (!class_exists('WP_REST_Server')) {
    class WP_REST_Server
    {
        public const READABLE   = 'GET';
        public const CREATABLE  = 'POST';
        public const EDITABLE   = 'POST, PUT, PATCH';
        public const DELETABLE  = 'DELETE';
        public const ALLMETHODS = 'GET, POST, PUT, PATCH, DELETE';
    }
}

if (!class_exists('WP_CLI')) {
    class WP_CLI
    {
        public static function add_command(string $name, callable $callable, array $args = []): void {}
        public static function error(string $message): void {}
        public static function warning(string $message): void {}
        public static function log(string $message): void {}
        public static function success(string $message): void {}
    }
}

if (!function_exists('plugin_basename')) {
    function plugin_basename(string $file): string
    {
        return basename(dirname($file)) . '/' . basename($file);
    }
}

if (!function_exists('plugin_dir_path')) {
    function plugin_dir_path(string $file): string
    {
        return trailingslashit(dirname($file));
    }
}

if (!function_exists('plugin_dir_url')) {
    function plugin_dir_url(string $file): string
    {
        return 'https://example.com/wp-content/plugins/' . basename(dirname($file)) . '/';
    }
}

if (!function_exists('wp_register_script')) {
    function wp_register_script(string $handle, string|false $src, array $deps = [], string|bool|null $ver = false, array|bool $args = []): bool
    {
        $GLOBALS['wp_registered_scripts'][$handle] = [
            'src'  => $src,
            'deps' => $deps,
            'ver'  => $ver,
            'args' => $args,
        ];
        return true;
    }
}

if (!function_exists('wp_script_is')) {
    function wp_script_is(string $handle, string $status = 'enqueued'): bool
    {
        return match ($status) {
            'registered' => isset($GLOBALS['wp_registered_scripts'][$handle]),
            'enqueued'   => isset($GLOBALS['wp_enqueued_scripts'][$handle]),
            default      => isset($GLOBALS['wp_registered_scripts'][$handle]) || isset($GLOBALS['wp_enqueued_scripts'][$handle]),
        };
    }
}

if (!function_exists('get_post_thumbnail_id')) {
    function get_post_thumbnail_id(int|WP_Post|null $post = null): int
    {
        $id = $post instanceof WP_Post ? $post->ID : (int) $post;
        return (int) ($GLOBALS['wp_post_meta'][$id]['_thumbnail_id'] ?? 0);
    }
}

if (!function_exists('has_post_thumbnail')) {
    function has_post_thumbnail(int|WP_Post|null $post = null): bool
    {
        return get_post_thumbnail_id($post) > 0;
    }
}

if (!function_exists('get_the_post_thumbnail')) {
    function get_the_post_thumbnail(int|WP_Post|null $post = null, string|array $size = 'post-thumbnail', string|array $attr = ''): string
    {
        return '<img src="thumbnail.jpg" alt="" />';
    }
}

if (!function_exists('get_the_term_list')) {
    function get_the_term_list(int $post_id, string $taxonomy, string $before = '', string $sep = '', string $after = ''): string|false
    {
        return false;
    }
}

if (!function_exists('wp_get_post_terms')) {
    function wp_get_post_terms(int $post_id, string|array $taxonomy = 'post_tag', array $args = []): array|WP_Error
    {
        return [];
    }
}

if (!function_exists('wp_set_object_terms')) {
    function wp_set_object_terms(int $object_id, string|int|array $terms, string $taxonomy, bool $append = false): array|WP_Error
    {
        return [];
    }
}

if (!function_exists('current_time')) {
    function current_time(string $type, int|bool $gmt = 0): int|string
    {
        return $type === 'mysql' ? date('Y-m-d H:i:s') : time();
    }
}

if (!function_exists('wp_get_attachment_url')) {
    function wp_get_attachment_url(int $post_id): string|false
    {
        return 'https://example.com/wp-content/uploads/' . $post_id . '.epub';
    }
}

if (!function_exists('get_attached_file')) {
    function get_attached_file(int $attachment_id, bool $unfiltered = false): string|false
    {
        return false;
    }
}

if (!function_exists('wp_insert_attachment')) {
    function wp_insert_attachment(array|string $attachment, string|false $file = false, int $parent_post_id = 0, bool $wp_error = false): int
    {
        return 101;
    }
}

if (!function_exists('wp_generate_attachment_metadata')) {
    function wp_generate_attachment_metadata(int $attachment_id, string $file): array
    {
        return [];
    }
}

if (!function_exists('wp_update_attachment_metadata')) {
    function wp_update_attachment_metadata(int $attachment_id, array $data): int|bool
    {
        return true;
    }
}

if (!function_exists('set_post_thumbnail')) {
    function set_post_thumbnail(int|WP_Post $post, int $thumbnail_id): int|bool
    {
        $id = $post instanceof WP_Post ? $post->ID : (int) $post;
        return update_post_meta($id, '_thumbnail_id', $thumbnail_id);
    }
}

if (!function_exists('wp_upload_bits')) {
    function wp_upload_bits(string $name, mixed $deprecated, string $bits, string|null $time = null): array
    {
        return ['file' => sys_get_temp_dir() . '/' . $name, 'url' => 'https://example.com/uploads/' . $name, 'error' => false];
    }
}


if (!function_exists('wp_update_post')) {
    function wp_update_post(array|object $postarr = [], bool $wp_error = false, bool $fire_after_hooks = true): int|WP_Error
    {
        return is_array($postarr) && isset($postarr['ID']) ? (int) $postarr['ID'] : 1;
    }
}

if (!function_exists('wp_insert_post')) {
    function wp_insert_post(array|object $postarr, bool $wp_error = false, bool $fire_after_hooks = true): int|WP_Error
    {
        return 102;
    }
}

if (!function_exists('wp_get_post_parent_id')) {
    function wp_get_post_parent_id(int|WP_Post|null $post = null): int
    {
        return 0;
    }
}

if (!function_exists('get_post_mime_type')) {
    function get_post_mime_type(int|WP_Post|null $post = null): string|false
    {
        return false;
    }
}

if (!function_exists('get_posts')) {
    function get_posts(array $args = null): array
    {
        return [];
    }
}

require_once __DIR__ . '/stubs/PHPMailerStub.php';

<?php
/**
 * Modern WordPress Transactional Email Service.
 *
 * Implements native PHPMailer configuration, environment-aware routing,
 * and dynamic sender domain alignment across all laboratory sites
 * without third-party plugins.
 *
 * @package ModernWordPress\Core\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Core\Services;

use PHPMailer\PHPMailer\PHPMailer;
use WP_Error;

/**
 * Class MailService
 */
final class MailService {

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Prevent direct construction.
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
	 * Register transactional email hooks.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'phpmailer_init', array( $this, 'configure_phpmailer' ) );
		\add_filter( 'wp_mail_from', array( $this, 'filter_from_email' ) );
		\add_filter( 'wp_mail_from_name', array( $this, 'filter_from_name' ) );
		\add_action( 'wp_mail_failed', array( $this, 'log_mail_failure' ) );
	}

	/**
	 * Configure PHPMailer for Resend in production or Mailpit in local environments.
	 *
	 * @param PHPMailer $phpmailer Reference to global PHPMailer instance.
	 * @return void
	 */
	public function configure_phpmailer( PHPMailer $phpmailer ): void {
		$settings_mode = SettingsService::get_instance()->get_string( 'mail_delivery_mode', 'auto' );
		$api_key       = getenv( 'RESEND_API_KEY' );
		if ( false === $api_key ) {
			$api_key = defined( 'RESEND_API_KEY' ) ? constant( 'RESEND_API_KEY' ) : '';
		}
		$force_resend  = ( 'resend' === $settings_mode ) || filter_var(
			getenv( 'RESEND_FORCE' ),
			FILTER_VALIDATE_BOOLEAN
		);
		$force_mailpit = ( 'mailpit' === $settings_mode );
		$env           = function_exists( 'wp_get_environment_type' ) ? \wp_get_environment_type() : 'local';

		// Route via Resend SMTP if forced or in non-local environment (unless forced to Mailpit).
		if ( ! $force_mailpit && ! empty( $api_key ) && ( $force_resend || ( 'local' !== $env && 'development' !== $env ) ) ) {
			$phpmailer->isSMTP();
			// PHPMailer is a third-party API whose property names cannot follow WordPress snake-case conventions.
			// phpcs:disable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase
			$phpmailer->Host       = 'smtp.resend.com';
			$phpmailer->SMTPAuth   = true;
			$phpmailer->Port       = 465;
			$phpmailer->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
			$phpmailer->Username   = 'resend';
			$phpmailer->Password   = (string) $api_key;
			// phpcs:enable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase
			return;
		}

		// Local development: transparent fallback to containerised Mailpit.
		$mailpit_host = getenv( 'MAILPIT_HOST' );
		if ( false === $mailpit_host ) {
			$mailpit_host = 'mailpit';
		}
		$phpmailer->isSMTP();
		// PHPMailer deliberately exposes SMTP configuration through legacy camel-case properties.
		// phpcs:disable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase
		$phpmailer->Host       = (string) $mailpit_host;
		$phpmailer->SMTPAuth   = false;
		$phpmailer->Port       = 1025;
		$phpmailer->SMTPSecure = '';
		// phpcs:enable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase
	}

	/**
	 * Dynamically detect sending domain from WordPress runtime host or URL.
	 *
	 * @return string Authenticated sending domain.
	 */
	public function get_sending_domain(): string {
		$home_url = function_exists( 'home_url' ) ? (string) \home_url() : '';
		$host     = (string) wp_parse_url( $home_url, PHP_URL_HOST );
		$port     = wp_parse_url( $home_url, PHP_URL_PORT );

		// Local multi-site laboratory port detection (8082: Not Here To Fuck Spiders, 8080: Modern WordPress).
		if ( 8082 === $port || str_contains( $host, 'notheretofuckspiders' ) ) {
			return 'notheretofuckspiders.art';
		}
		if ( 8080 === $port || str_contains( $host, 'modern-wordpress' ) ) {
			return 'modern-wordpress.pro';
		}

		if ( ! empty( $host ) && 'localhost' !== $host && ! filter_var( $host, FILTER_VALIDATE_IP ) ) {
			return $host;
		}

		return 'modern-wordpress.pro';
	}

	/**
	 * Filter sender email address to ensure strict domain alignment.
	 *
	 * @param string $original_email Original from address.
	 * @return string Filtered from address matching authenticated domain.
	 */
	public function filter_from_email( string $original_email ): string {
		$setting_from = SettingsService::get_instance()->get_string( 'mail_from_email', '' );
		if ( ! empty( $setting_from ) && function_exists( 'is_email' ) && \is_email( $setting_from ) ) {
			return $setting_from;
		}

		$from_email = getenv( 'RESEND_FROM_EMAIL' );
		if ( false === $from_email ) {
			$from_email = defined( 'RESEND_FROM_EMAIL' ) ? constant( 'RESEND_FROM_EMAIL' ) : '';
		}
		if ( ! empty( $from_email ) && is_string( $from_email ) ) {
			return $from_email;
		}

		$domain = $this->get_sending_domain();
		return 'noreply@' . $domain;
	}

	/**
	 * Filter sender name.
	 *
	 * @param string $original_name Original from name.
	 * @return string Filtered from name.
	 */
	public function filter_from_name( string $original_name ): string {
		$setting_name = SettingsService::get_instance()->get_string( 'mail_from_name', '' );
		if ( ! empty( $setting_name ) ) {
			return $setting_name;
		}

		$from_name = getenv( 'RESEND_FROM_NAME' );
		if ( false === $from_name ) {
			$from_name = defined( 'RESEND_FROM_NAME' ) ? constant( 'RESEND_FROM_NAME' ) : '';
		}
		if ( ! empty( $from_name ) && is_string( $from_name ) ) {
			return $from_name;
		}

		$site_title = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : '';
		if ( ! empty( $site_title ) && 'WordPress' !== $site_title ) {
			return $site_title;
		}

		$domain = $this->get_sending_domain();
		if ( str_contains( $domain, 'notheretofuckspiders' ) ) {
			return 'Not Here To Fuck Spiders';
		}

		return 'Modern WordPress';
	}

	/**
	 * Dispatch an automated diagnostic test email to verify outbound delivery.
	 *
	 * @param string $recipient Target email address.
	 * @return bool True if transmission was accepted by PHPMailer, false otherwise.
	 */
	public function send_test_email( string $recipient ): bool {
		$recipient = function_exists( 'sanitize_email' ) ? \sanitize_email( $recipient ) : trim( $recipient );
		if ( empty( $recipient ) || ! function_exists( 'is_email' ) || ! \is_email( $recipient ) ) {
			return false;
		}

		$site_name = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'name' ) : 'Modern WordPress';
		$subject   = sprintf( '[%s] Transactional Email Diagnostic Test', $site_name );

		$env           = function_exists( 'wp_get_environment_type' ) ? \wp_get_environment_type() : 'local';
		$settings_mode = SettingsService::get_instance()->get_string( 'mail_delivery_mode', 'auto' );
		$domain        = $this->get_sending_domain();
		$timestamp     = gmdate( 'Y-m-d H:i:s' );

		$message = "Modern WordPress Transactional Email Diagnostic\n" .
			"===============================================\n\n" .
			"This is an automated diagnostic test verifying outbound mail delivery.\n\n" .
			"Runtime Environment: {$env}\n" .
			"Delivery Mode:       {$settings_mode}\n" .
			"Sending Domain:      {$domain}\n" .
			"Timestamp:           {$timestamp} UTC\n\n" .
			"In local development, inspect this message in Mailpit: http://localhost:8025\n";

		$headers = array( 'Content-Type: text/plain; charset=UTF-8' );

		return (bool) \wp_mail( $recipient, $subject, $message, $headers );
	}

	/**
	 * Log mail delivery failures to debug log.
	 *
	 * @param WP_Error $error WordPress error instance.
	 * @return void
	 */
	public function log_mail_failure( WP_Error $error ): void {
		$debug_enabled = ( defined( 'WP_DEBUG' ) && constant( 'WP_DEBUG' ) )
			|| SettingsService::get_instance()->get_bool( 'enable_debug_logging', false );

		if ( $debug_enabled ) {
			error_log( sprintf( 'wp_mail transmission failed: %s', $error->get_error_message() ) );
		}
	}
}

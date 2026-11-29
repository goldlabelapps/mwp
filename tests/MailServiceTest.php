<?php
/**
 * Modern WordPress MailService Unit Tests.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace ModernWordPress\Tests;

use ModernWordPress\Core\Services\MailService;
use PHPMailer\PHPMailer\PHPMailer;
use PHPUnit\Framework\TestCase;

final class MailServiceTest extends TestCase
{
    protected function setUp(): void
    {
        putenv('RESEND_API_KEY');
        putenv('RESEND_FORCE');
        putenv('RESEND_FROM_EMAIL');
        putenv('RESEND_FROM_NAME');
        putenv('MAILPIT_HOST');
        $GLOBALS['wp_environment_type'] = 'local';
        $GLOBALS['wp_home_url'] = 'http://localhost:8080';
        $GLOBALS['wp_bloginfo'] = ['name' => 'Modern WordPress'];
        $GLOBALS['wp_options'] = [];
    }

    protected function tearDown(): void
    {
        putenv('RESEND_API_KEY');
        putenv('RESEND_FORCE');
        putenv('RESEND_FROM_EMAIL');
        putenv('RESEND_FROM_NAME');
        putenv('MAILPIT_HOST');
        $GLOBALS['wp_environment_type'] = 'local';
        $GLOBALS['wp_home_url'] = 'http://localhost:8080';
        $GLOBALS['wp_bloginfo'] = ['name' => 'Modern WordPress'];
        $GLOBALS['wp_options'] = [];
    }

    public function testSingletonInstance(): void
    {
        $service1 = MailService::get_instance();
        $service2 = MailService::get_instance();
        $this->assertSame($service1, $service2);
    }

    public function testFilterFromEmailDefaultsModernWordPress(): void
    {
        $GLOBALS['wp_home_url'] = 'https://modern-wordpress.pro';
        $service = MailService::get_instance();
        $email = $service->filter_from_email('wordpress@localhost');
        $this->assertSame('noreply@modern-wordpress.pro', $email);
    }

    public function testFilterFromEmailDefaultsNhtfsPort(): void
    {
        $GLOBALS['wp_home_url'] = 'http://localhost:8082';
        $service = MailService::get_instance();
        $email = $service->filter_from_email('wordpress@localhost');
        $this->assertSame('noreply@notheretofuckspiders.art', $email);
    }

    public function testFilterFromEmailDefaultsNhtfsProduction(): void
    {
        $GLOBALS['wp_home_url'] = 'https://notheretofuckspiders.art';
        $service = MailService::get_instance();
        $email = $service->filter_from_email('wordpress@localhost');
        $this->assertSame('noreply@notheretofuckspiders.art', $email);
    }

    public function testFilterFromEmailCustomEnvironment(): void
    {
        putenv('RESEND_FROM_EMAIL=custom@modern-wordpress.pro');
        $service = MailService::get_instance();
        $email = $service->filter_from_email('wordpress@localhost');
        $this->assertSame('custom@modern-wordpress.pro', $email);
    }

    public function testFilterFromNameDefaultsModernWordPress(): void
    {
        $GLOBALS['wp_bloginfo'] = ['name' => 'Modern WordPress'];
        $service = MailService::get_instance();
        $name = $service->filter_from_name('WordPress');
        $this->assertSame('Modern WordPress', $name);
    }

    public function testFilterFromNameDefaultsNhtfs(): void
    {
        $GLOBALS['wp_home_url'] = 'https://notheretofuckspiders.art';
        $GLOBALS['wp_bloginfo'] = ['name' => 'Not Here To Fuck Spiders'];
        $service = MailService::get_instance();
        $name = $service->filter_from_name('WordPress');
        $this->assertSame('Not Here To Fuck Spiders', $name);
    }

    public function testFilterFromNameCustomEnvironment(): void
    {
        putenv('RESEND_FROM_NAME=Custom Mailer');
        $service = MailService::get_instance();
        $name = $service->filter_from_name('WordPress');
        $this->assertSame('Custom Mailer', $name);
    }

    public function testConfigurePhpmailerLocalDefault(): void
    {
        $service = MailService::get_instance();
        $phpmailer = new PHPMailer();

        $service->configure_phpmailer($phpmailer);

        $this->assertSame('smtp', $phpmailer->Mailer);
        $this->assertSame('mailpit', $phpmailer->Host);
        $this->assertSame(1025, $phpmailer->Port);
        $this->assertFalse($phpmailer->SMTPAuth);
        $this->assertSame('', $phpmailer->SMTPSecure);
    }

    public function testConfigurePhpmailerProductionResend(): void
    {
        putenv('RESEND_API_KEY=re_test_key_12345');
        $GLOBALS['wp_environment_type'] = 'production';

        $service = MailService::get_instance();
        $phpmailer = new PHPMailer();

        $service->configure_phpmailer($phpmailer);

        $this->assertSame('smtp', $phpmailer->Mailer);
        $this->assertSame('smtp.resend.com', $phpmailer->Host);
        $this->assertSame(465, $phpmailer->Port);
        $this->assertTrue($phpmailer->SMTPAuth);
        $this->assertSame(PHPMailer::ENCRYPTION_SMTPS, $phpmailer->SMTPSecure);
        $this->assertSame('resend', $phpmailer->Username);
        $this->assertSame('re_test_key_12345', $phpmailer->Password);
    }

    public function testConfigurePhpmailerForcedLocalResend(): void
    {
        putenv('RESEND_API_KEY=re_force_test_key');
        putenv('RESEND_FORCE=true');
        $GLOBALS['wp_environment_type'] = 'local';

        $service = MailService::get_instance();
        $phpmailer = new PHPMailer();

        $service->configure_phpmailer($phpmailer);

        $this->assertSame('smtp.resend.com', $phpmailer->Host);
        $this->assertTrue($phpmailer->SMTPAuth);
        $this->assertSame('re_force_test_key', $phpmailer->Password);
    }

    public function testFilterFromEmailUsesSettingsOverride(): void
    {
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = [
            'mail_from_email' => 'custom-sender@modern-wordpress.pro',
        ];

        $service = MailService::get_instance();
        $email = $service->filter_from_email('default@example.com');
        $this->assertSame('custom-sender@modern-wordpress.pro', $email);
    }

    public function testFilterFromNameUsesSettingsOverride(): void
    {
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = [
            'mail_from_name' => 'Custom Display Name',
        ];

        $service = MailService::get_instance();
        $name = $service->filter_from_name('Default Name');
        $this->assertSame('Custom Display Name', $name);
    }

    public function testConfigurePhpmailerUsesSettingsForcedResend(): void
    {
        putenv('RESEND_API_KEY=re_settings_key');
        $GLOBALS['wp_environment_type'] = 'local';
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = [
            'mail_delivery_mode' => 'resend',
        ];

        $service = MailService::get_instance();
        $phpmailer = new PHPMailer();
        $service->configure_phpmailer($phpmailer);

        $this->assertSame('smtp.resend.com', $phpmailer->Host);
        $this->assertSame('re_settings_key', $phpmailer->Password);
    }

    public function testConfigurePhpmailerUsesSettingsForcedMailpit(): void
    {
        putenv('RESEND_API_KEY=re_settings_key');
        $GLOBALS['wp_environment_type'] = 'production';
        $GLOBALS['wp_options'][\ModernWordPress\Core\Services\SettingsService::OPTION_NAME] = [
            'mail_delivery_mode' => 'mailpit',
        ];

        $service = MailService::get_instance();
        $phpmailer = new PHPMailer();
        $service->configure_phpmailer($phpmailer);

        $this->assertSame('mailpit', $phpmailer->Host);
        $this->assertFalse($phpmailer->SMTPAuth);
    }

    public function testSendTestEmailSuccess(): void
    {
        $GLOBALS['wp_mail_sent'] = [];
        $service = MailService::get_instance();
        $result = $service->send_test_email('test@modern-wordpress.pro');

        $this->assertTrue($result);
        $this->assertCount(1, $GLOBALS['wp_mail_sent']);
        $this->assertSame('test@modern-wordpress.pro', $GLOBALS['wp_mail_sent'][0]['to']);
        $this->assertStringContainsString('Diagnostic Test', $GLOBALS['wp_mail_sent'][0]['subject']);
    }

    public function testSendTestEmailInvalidEmail(): void
    {
        $GLOBALS['wp_mail_sent'] = [];
        $service = MailService::get_instance();
        $result = $service->send_test_email('invalid-email-address');

        $this->assertFalse($result);
        $this->assertCount(0, $GLOBALS['wp_mail_sent']);
    }
}

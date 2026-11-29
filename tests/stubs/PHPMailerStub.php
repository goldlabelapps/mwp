<?php
/**
 * PHPMailer Test Stub.
 *
 * @package ModernWordPress\Tests
 */

declare(strict_types=1);

namespace PHPMailer\PHPMailer;

if (!class_exists('PHPMailer\PHPMailer\PHPMailer', false)) {
    class PHPMailer
    {
        public const ENCRYPTION_SMTPS = 'ssl';
        public const ENCRYPTION_STARTTLS = 'tls';

        public string $Host = '';
        public bool $SMTPAuth = false;
        public int $Port = 25;
        public string $SMTPSecure = '';
        public string $Username = '';
        public string $Password = '';
        public string $Mailer = 'mail';

        public function isSMTP(): void
        {
            $this->Mailer = 'smtp';
        }
    }
}

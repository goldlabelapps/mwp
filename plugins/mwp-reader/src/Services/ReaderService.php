<?php
/**
 * Core Reader Domain Service.
 *
 * @package ModernWordPress\Reader\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Reader\Services;

use ModernWordPress\Reader\Admin\SettingsController;
use ModernWordPress\Reader\Plugin;

/**
 * Class ReaderService
 */
final class ReaderService {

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
	 * Retrieve the singleton instance.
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
	 * Register frontend hooks for the Reader surface.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_assets' ) );
		\add_action( 'wp_footer', array( $this, 'render_dialog_shell' ) );
	}

	/**
	 * Enqueue Reader frontend assets when enabled.
	 *
	 * @return void
	 */
	public function enqueue_assets(): void {
		$settings = SettingsController::get_settings();
		if ( empty( $settings['enabled'] ) ) {
			return;
		}

		$base_url = \plugin_dir_url( dirname( __DIR__, 2 ) . '/mwp-reader.php' );

		\wp_enqueue_style(
			'mwp-reader',
			$base_url . 'assets/css/reader.css',
			array(),
			Plugin::VERSION
		);

		\wp_enqueue_script(
			'mwp-reader',
			$base_url . 'assets/js/reader.js',
			array(),
			Plugin::VERSION,
			true
		);

		\wp_localize_script(
			'mwp-reader',
			'mwpReaderConfig',
			array(
				'pdfjsUrl'     => $base_url . 'assets/vendor/pdfjs/pdf.min.mjs',
				'workerUrl'    => $base_url . 'assets/vendor/pdfjs/pdf.worker.min.mjs',
				'defaultTheme' => (string) ( $settings['default_theme'] ?? 'paper' ),
				'showProgress' => ! empty( $settings['show_progress'] ),
			)
		);
	}

	/**
	 * Render the full-screen Reader dialog container in the footer.
	 *
	 * @return void
	 */
	public function render_dialog_shell(): void {
		if ( \is_admin() ) {
			return;
		}

		$settings = SettingsController::get_settings();
		if ( empty( $settings['enabled'] ) ) {
			return;
		}
		?>
		<dialog id="mwp-reader-dialog" class="mwp-reader-dialog" aria-labelledby="mwp-reader-title" aria-modal="true" data-reader-theme="<?php echo \esc_attr( (string) ( $settings['default_theme'] ?? 'paper' ) ); ?>">
			<div class="mwp-reader-shell">
				<header class="mwp-reader-header">
					<div class="mwp-reader-meta">
						<h2 id="mwp-reader-title" class="mwp-reader-title"></h2>
						<p id="mwp-reader-author" class="mwp-reader-author"></p>
					</div>
					<div class="mwp-reader-controls">
						<span id="mwp-reader-progress" class="mwp-reader-progress" aria-live="polite"></span>
						<div class="mwp-reader-themes" role="group" aria-label="<?php \esc_attr_e( 'Reader theme', 'mwp-reader' ); ?>">
							<button type="button" class="mwp-reader-btn mwp-reader-theme-btn" data-theme="paper"><?php \esc_html_e( 'Paper', 'mwp-reader' ); ?></button>
							<button type="button" class="mwp-reader-btn mwp-reader-theme-btn" data-theme="sepia"><?php \esc_html_e( 'Sepia', 'mwp-reader' ); ?></button>
							<button type="button" class="mwp-reader-btn mwp-reader-theme-btn" data-theme="night"><?php \esc_html_e( 'Night', 'mwp-reader' ); ?></button>
						</div>
						<div class="mwp-reader-zoom" role="group" aria-label="<?php \esc_attr_e( 'Zoom controls', 'mwp-reader' ); ?>">
							<button type="button" id="mwp-reader-zoom-out" class="mwp-reader-btn" aria-label="<?php \esc_attr_e( 'Zoom out', 'mwp-reader' ); ?>">−</button>
							<button type="button" id="mwp-reader-zoom-in" class="mwp-reader-btn" aria-label="<?php \esc_attr_e( 'Zoom in', 'mwp-reader' ); ?>">+</button>
						</div>
						<button type="button" id="mwp-reader-close" class="mwp-reader-btn mwp-reader-close" aria-label="<?php \esc_attr_e( 'Close reader', 'mwp-reader' ); ?>">
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
								<line x1="18" y1="6" x2="6" y2="18"></line>
								<line x1="6" y1="6" x2="18" y2="18"></line>
							</svg>
							<span><?php \esc_html_e( 'Close', 'mwp-reader' ); ?></span>
						</button>
					</div>
				</header>
				<main id="mwp-reader-viewport" class="mwp-reader-viewport" tabindex="0">
					<div id="mwp-reader-loading" class="mwp-reader-state" hidden>
						<div class="mwp-reader-spinner" aria-hidden="true"></div>
						<p><?php \esc_html_e( 'Loading book interior…', 'mwp-reader' ); ?></p>
					</div>
					<div id="mwp-reader-error" class="mwp-reader-state" hidden>
						<p id="mwp-reader-error-msg"></p>
					</div>
					<div id="mwp-reader-pages" class="mwp-reader-pages"></div>
				</main>
			</div>
		</dialog>
		<?php
	}
}

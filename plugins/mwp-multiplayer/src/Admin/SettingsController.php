<?php
/**
 * Modern Flash Multiplayer Admin Settings Controller.
 *
 * Implements canonical Modern WordPress two-column design and administrative interface
 * in the Flash group.
 *
 * @package ModernFlash\Multiplayer\Admin
 */

declare(strict_types=1);

namespace ModernFlash\Multiplayer\Admin;

use ModernFlash\Multiplayer\Services\MultiplayerService;

/**
 * Class SettingsController
 */
final class SettingsController {

	/**
	 * Parent menu slug for the 'Modern' navigation menu.
	 */
	public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';

	/**
	 * Unique page slug identifier.
	 */
	public const PAGE_SLUG = 'mwp-multiplayer-settings';

	/**
	 * Alternative slug identifier.
	 */
	public const ALT_PAGE_SLUG = 'mpw-multiplayer-settings';

	/**
	 * Settings group identifier for Options API registration.
	 */
	public const OPTION_GROUP = 'mpw_multiplayer_options';

	/**
	 * Option key name.
	 */
	public const OPTION_NAME = 'mpw_multiplayer_settings';

	/**
	 * Register controller hooks.
	 *
	 * @return void
	 */
	public static function register(): void {
		$controller = new self();

		if ( function_exists( 'add_action' ) ) {
			\add_action( 'admin_menu', array( $controller, 'register_menu' ) );
			\add_action( 'admin_init', array( $controller, 'register_settings' ) );
		}

		self::register_menu_category_filter();

		if ( function_exists( 'add_filter' ) && defined( 'MWP_MULTIPLAYER_FILE' ) ) {
			\add_filter(
				'plugin_action_links_' . plugin_basename( MWP_MULTIPLAYER_FILE ),
				array( $controller, 'add_settings_link' )
			);
		}
	}

	/**
	 * Register filter to categorise this plugin into the Flash group.
	 *
	 * @return void
	 */
	public static function register_menu_category_filter(): void {
		if ( function_exists( 'add_filter' ) ) {
			\add_filter(
				'mwp_admin_menu_categories',
				static function ( array $categories ): array {
					$categories[ self::PAGE_SLUG ]     = 'flash';
					$categories[ self::ALT_PAGE_SLUG ] = 'flash';
					return $categories;
				}
			);
		}
	}

	/**
	 * Add direct Settings link to plugin card on wp-admin/plugins.php.
	 *
	 * @param array<string, string> $links Existing action links.
	 * @return array<string, string> Enriched action links.
	 */
	public function add_settings_link( array $links ): array {
		$url           = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PAGE_SLUG )
			: 'admin.php?page=' . self::PAGE_SLUG;
		$settings_link = sprintf(
			'<a href="%s">%s</a>',
			esc_url( $url ),
			esc_html__( 'Settings', 'mpw_multiplayer' )
		);

		array_unshift( $links, $settings_link );
		return $links;
	}

	/**
	 * Register submenu page under Modern menu if present, falling back to Settings menu.
	 *
	 * @return void
	 */
	public function register_menu(): void {
		global $submenu;

		$parent_slug = isset( $submenu[ self::PARENT_PAGE_SLUG ] ) ? self::PARENT_PAGE_SLUG : 'options-general.php';

		\add_submenu_page(
			$parent_slug,
			\__( 'Modern Flash Multiplayer', 'mpw_multiplayer' ),
			\__( 'Multiplayer', 'mpw_multiplayer' ),
			'manage_options',
			self::PAGE_SLUG,
			array( $this, 'render_page' )
		);
	}

	/**
	 * Register settings sections and fields via the WordPress Settings API.
	 *
	 * @return void
	 */
	public function register_settings(): void {
		$service = MultiplayerService::get_instance();

		\register_setting(
			self::OPTION_GROUP,
			self::OPTION_NAME,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $service, 'sanitize' ),
				'default'           => $service->get_defaults(),
			)
		);

		\add_settings_section(
			'mpw_multiplayer_main_section',
			\__( 'Relay Gateway & Room Presence', 'mpw_multiplayer' ),
			static function (): void {
				echo '<p>' . \esc_html__( 'Configure WebSocket relay connections and multiplayer room defaults for vector stages.', 'mpw_multiplayer' ) . '</p>';
			},
			self::PAGE_SLUG
		);

		\add_settings_field(
			'relay_url',
			\__( 'Relay Server WebSocket URL', 'mpw_multiplayer' ),
			array( $this, 'render_relay_url_field' ),
			self::PAGE_SLUG,
			'mpw_multiplayer_main_section'
		);

		\add_settings_field(
			'room_prefix',
			\__( 'Room Namespace Prefix', 'mpw_multiplayer' ),
			array( $this, 'render_room_prefix_field' ),
			self::PAGE_SLUG,
			'mpw_multiplayer_main_section'
		);

		\add_settings_field(
			'max_players',
			\__( 'Max Players per Stage', 'mpw_multiplayer' ),
			array( $this, 'render_max_players_field' ),
			self::PAGE_SLUG,
			'mpw_multiplayer_main_section'
		);

		\add_settings_field(
			'heartbeat_interval',
			\__( 'Heartbeat Interval (Seconds)', 'mpw_multiplayer' ),
			array( $this, 'render_heartbeat_field' ),
			self::PAGE_SLUG,
			'mpw_multiplayer_main_section'
		);

		\add_settings_field(
			'sync_actionscript',
			\__( 'ActionScript State Sync', 'mpw_multiplayer' ),
			array( $this, 'render_sync_actionscript_field' ),
			self::PAGE_SLUG,
			'mpw_multiplayer_main_section'
		);
	}

	/**
	 * Render relay URL field.
	 *
	 * @return void
	 */
	public function render_relay_url_field(): void {
		$value = (string) MultiplayerService::get_instance()->get( 'relay_url' );
		printf(
			'<input type="text" name="%s[relay_url]" value="%s" class="regular-text code" style="width: 100%%; max-width: 440px;" />',
			esc_attr( self::OPTION_NAME ),
			esc_attr( $value )
		);
		echo '<p class="description">' . esc_html__( 'WebSocket gateway URL (e.g. wss://relay.modern-flash.pro/ws or ws://localhost:3880/ws).', 'mpw_multiplayer' ) . '</p>';
	}

	/**
	 * Render room prefix field.
	 *
	 * @return void
	 */
	public function render_room_prefix_field(): void {
		$value = (string) MultiplayerService::get_instance()->get( 'room_prefix' );
		printf(
			'<input type="text" name="%s[room_prefix]" value="%s" class="regular-text" style="width: 100%%; max-width: 240px;" />',
			esc_attr( self::OPTION_NAME ),
			esc_attr( $value )
		);
		echo '<p class="description">' . esc_html__( 'Default room identifier prefix for stage instance partitioning.', 'mpw_multiplayer' ) . '</p>';
	}

	/**
	 * Render max players field.
	 *
	 * @return void
	 */
	public function render_max_players_field(): void {
		$value = (int) MultiplayerService::get_instance()->get( 'max_players' );
		printf(
			'<input type="number" min="2" max="64" name="%s[max_players]" value="%s" class="small-text" />',
			esc_attr( self::OPTION_NAME ),
			esc_attr( (string) $value )
		);
		echo '<p class="description">' . esc_html__( 'Maximum simultaneous active peers per vector stage room.', 'mpw_multiplayer' ) . '</p>';
	}

	/**
	 * Render heartbeat interval field.
	 *
	 * @return void
	 */
	public function render_heartbeat_field(): void {
		$value = (int) MultiplayerService::get_instance()->get( 'heartbeat_interval' );
		printf(
			'<input type="number" min="1" max="60" name="%s[heartbeat_interval]" value="%s" class="small-text" />',
			esc_attr( self::OPTION_NAME ),
			esc_attr( (string) $value )
		);
		echo '<p class="description">' . esc_html__( 'Frequency of keepalive pings dispatched to WebSocket gateway.', 'mpw_multiplayer' ) . '</p>';
	}

	/**
	 * Render ActionScript synchronization toggle field.
	 *
	 * @return void
	 */
	public function render_sync_actionscript_field(): void {
		$value = ! empty( MultiplayerService::get_instance()->get( 'sync_actionscript' ) );
		printf(
			'<label><input type="checkbox" name="%s[sync_actionscript]" value="1" %s /> %s</label>',
			esc_attr( self::OPTION_NAME ),
			$value ? 'checked="checked"' : '',
			esc_html__( 'Automatically propagate ActionScript MovieClip timeline mutations across connected peers', 'mpw_multiplayer' )
		);
	}

	/**
	 * Render canonical two-column settings page conforming to Wolfpack standards.
	 *
	 * @return void
	 */
	public function render_page(): void {
		if ( ! function_exists( 'current_user_can' ) || ! \current_user_can( 'manage_options' ) ) {
			return;
		}

		$telemetry = MultiplayerService::get_instance()->get_telemetry();
		$version   = defined( 'MWP_MULTIPLAYER_VERSION' ) ? MWP_MULTIPLAYER_VERSION : '1.0.0';
		?>
		<div class="wrap" style="max-width: 1200px; margin-top: 20px;">
			<div style="display: flex; align-items: center; justify-content: space-between; padding: 18px 24px; background: #15868F; border-radius: 8px; color: #ffffff; margin-bottom: 24px; border: 2px solid #2A2A2A; box-shadow: 3px 3px 0 0 #2A2A2A;">
				<div style="display: flex; align-items: center; gap: 14px;">
					<div style="width: 44px; height: 44px; border-radius: 6px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 20px; color: #15868F; border: 2px solid #2A2A2A;">⚡</div>
					<div>
						<h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 700; line-height: 1.2;"><?php esc_html_e( 'Modern Flash Multiplayer', 'mpw_multiplayer' ); ?></h1>
						<p style="margin: 4px 0 0; font-size: 13px; color: #e0f2f1;"><?php esc_html_e( 'Real-time vector stage presence & ActionScript state synchronization', 'mpw_multiplayer' ); ?></p>
					</div>
				</div>
				<div style="background: rgba(0,0,0,0.25); padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; border: 1px solid rgba(255,255,255,0.3);">
					v<?php echo esc_html( $version ); ?>
				</div>
			</div>

			<div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
				<!-- Primary Column: Settings Form -->
				<div class="mwp-col-primary" style="background: #ffffff; border: 1px solid #ccd0d4; border-radius: 8px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
					<form method="post" action="options.php">
						<?php \settings_fields( self::OPTION_GROUP ); ?>

						<div class="mwp-settings-section">
							<div class="mwp-section-header-block">
								<h2 style="font-size: 16px; font-weight: 600; margin: 0 0 8px;"><?php esc_html_e( 'Relay Gateway & Room Presence', 'mpw_multiplayer' ); ?></h2>
								<p style="font-size: 13px; color: #64748b; margin-top: 0;">
									<?php esc_html_e( 'Configure WebSocket relay connections and multiplayer room defaults for vector stages.', 'mpw_multiplayer' ); ?>
								</p>
							</div>

							<table class="form-table" role="presentation">
								<tr>
									<th scope="row"><?php esc_html_e( 'Relay Server WebSocket URL', 'mpw_multiplayer' ); ?></th>
									<td><?php $this->render_relay_url_field(); ?></td>
								</tr>
								<tr>
									<th scope="row"><?php esc_html_e( 'Room Namespace Prefix', 'mpw_multiplayer' ); ?></th>
									<td><?php $this->render_room_prefix_field(); ?></td>
								</tr>
								<tr>
									<th scope="row"><?php esc_html_e( 'Max Players per Stage', 'mpw_multiplayer' ); ?></th>
									<td><?php $this->render_max_players_field(); ?></td>
								</tr>
								<tr>
									<th scope="row"><?php esc_html_e( 'Heartbeat Interval', 'mpw_multiplayer' ); ?></th>
									<td><?php $this->render_heartbeat_field(); ?></td>
								</tr>
								<tr>
									<th scope="row"><?php esc_html_e( 'ActionScript State Sync', 'mpw_multiplayer' ); ?></th>
									<td><?php $this->render_sync_actionscript_field(); ?></td>
								</tr>
							</table>
						</div>

						<?php
						\submit_button(
							\__( 'Save Configuration', 'mpw_multiplayer' ),
							'primary',
							'submit',
							true,
							array(
								'style' => 'background: #15868F; border-color: #2A2A2A; border-width: 2px; box-shadow: 2px 2px 0 0 #2A2A2A; font-weight: 600; text-shadow: none; min-height: 44px; padding: 0 20px;',
							)
						);
						?>
					</form>

					<hr style="margin: 24px 0; border: 0; border-top: 1px solid #e2e8f0;" />

					<h3 style="margin-top: 0; font-size: 15px; font-weight: 600;"><?php esc_html_e( 'Multiplayer Stage Integration', 'mpw_multiplayer' ); ?></h3>
					<p style="font-size: 13px; color: #64748b;"><?php esc_html_e( 'Connect vector stages directly to active multiplayer rooms via shortcode or JavaScript:', 'mpw_multiplayer' ); ?></p>
					<pre style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 6px; font-size: 12px; overflow-x: auto;"><code>[modern_flash movie="Ident" multiplayer="true" room="arena_1"]</code></pre>
					<pre style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 6px; font-size: 12px; overflow-x: auto;"><code>window.mwpMultiplayer.joinRoom('arena_1');</code></pre>
				</div>

				<!-- Secondary Column: Telemetry -->
				<div class="mwp-col-secondary">
					<div style="background: #ffffff; border: 1px solid #ccd0d4; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
						<h3 style="margin-top: 0; font-size: 15px; border-bottom: 2px solid #15868F; padding-bottom: 8px;">
							<?php esc_html_e( 'Gateway Telemetry', 'mpw_multiplayer' ); ?>
						</h3>

						<table class="widefat striped" style="margin-top: 12px; font-size: 12px;">
							<tbody>
								<tr>
									<td><strong><?php esc_html_e( 'Menu Category', 'mpw_multiplayer' ); ?></strong></td>
									<td><span style="color: #059669; font-weight: bold;">⚡ <?php echo esc_html( (string) $telemetry['category'] ); ?></span></td>
								</tr>
								<tr>
									<td><strong><?php esc_html_e( 'Engine Target', 'mpw_multiplayer' ); ?></strong></td>
									<td><?php echo esc_html( (string) $telemetry['engine_target'] ); ?></td>
								</tr>
								<tr>
									<td><strong><?php esc_html_e( 'Global Handle', 'mpw_multiplayer' ); ?></strong></td>
									<td><code><?php echo esc_html( (string) $telemetry['global_handle'] ); ?></code></td>
								</tr>
								<tr>
									<td><strong><?php esc_html_e( 'Protocol', 'mpw_multiplayer' ); ?></strong></td>
									<td><?php echo esc_html( (string) $telemetry['protocol_version'] ); ?></td>
								</tr>
								<tr>
									<td><strong><?php esc_html_e( 'Max Capacity', 'mpw_multiplayer' ); ?></strong></td>
									<td><?php echo esc_html( (string) $telemetry['max_players'] ); ?> peers / room</td>
								</tr>
								<tr>
									<td><strong><?php esc_html_e( 'Relay Gateway', 'mpw_multiplayer' ); ?></strong></td>
									<td style="word-break: break-all; font-size: 11px;"><code><?php echo esc_html( (string) $telemetry['relay_url'] ); ?></code></td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
		<?php
	}
}

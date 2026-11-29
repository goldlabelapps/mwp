<?php
/**
 * Modern WordPress Customer Dashboard Controller.
 *
 * Implements the administrative customer intelligence dashboard, CRUD dossier governance,
 * cryptographic key regeneration, surveillance classification, and telemetry inspection.
 *
 * @package ModernWordPress\Customers\Admin
 */

declare(strict_types=1);

namespace ModernWordPress\Customers\Admin;

use ModernWordPress\Customers\Models\CustomerDossier;
use ModernWordPress\Customers\Repositories\CustomerRepository;
use ModernWordPress\Customers\Roles\CustomerRoleManager;

/**
 * Class CustomerDashboardController
 */
final class CustomerDashboardController {

	/**
	 * Menu page slug.
	 */
	public const PAGE_SLUG = 'modern-wordpress-customers';

	/**
	 * Parent settings slug for submenu registration.
	 */
	public const PARENT_PAGE_SLUG = 'modern-wordpress-settings';

	/**
	 * Main plugin basename for action links filter.
	 */
	public const PLUGIN_BASENAME = 'mwp-customers/mwp-customers.php';

	/**
	 * Nonce action constants.
	 */
	public const NONCE_SAVE_ACTION   = 'mwp_save_customer_dossier_action';
	public const NONCE_DELETE_ACTION = 'mwp_delete_customer_dossier_action';
	public const NONCE_REGEN_ACTION  = 'mwp_regen_customer_key_action';

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Repository reference.
	 *
	 * @var CustomerRepository
	 */
	private CustomerRepository $repository;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		$this->repository = CustomerRepository::get_instance();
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
	 * Register administrative hooks and request dispatchers.
	 *
	 * @return void
	 */
	public function register(): void {
		\add_action( 'admin_menu', array( $this, 'register_menu' ), 20 );
		\add_action( 'admin_post_mwp_save_customer', array( $this, 'handle_save_customer' ) );
		\add_action( 'admin_post_mwp_delete_customer', array( $this, 'handle_delete_customer' ) );
		\add_action( 'admin_post_mwp_regen_customer_key', array( $this, 'handle_regenerate_key' ) );
		\add_filter(
			'plugin_action_links_' . self::PLUGIN_BASENAME,
			array( $this, 'filter_plugin_action_links' )
		);
	}

	/**
	 * Prepend direct Customers dashboard link to plugin action links.
	 *
	 * @param array<int|string, string> $links Existing action links.
	 * @return array<int|string, string> Enriched action links.
	 */
	public function filter_plugin_action_links( array $links ): array {
		$url            = function_exists( 'admin_url' )
			? \admin_url( 'admin.php?page=' . self::PAGE_SLUG )
			: 'admin.php?page=' . self::PAGE_SLUG;
		$dashboard_link = sprintf(
			'<a href="%s">%s</a>',
			\esc_url( $url ),
			\esc_html__( 'Customers', 'mwp-customers' )
		);
		\array_unshift( $links, $dashboard_link );
		return $links;
	}

	/**
	 * Register the Customers submenu under Modern WordPress or as a top-level menu.
	 *
	 * @return void
	 */
	public function register_menu(): void {
		global $submenu;

		$has_parent = false;
		if ( isset( $submenu[ self::PARENT_PAGE_SLUG ] ) ) {
			$has_parent = true;
		} elseif ( function_exists( 'menu_page_url' ) ) {
			$parent_url = \menu_page_url( self::PARENT_PAGE_SLUG, false );
			$has_parent = ! empty( $parent_url );
		}

		if ( $has_parent ) {
			\add_submenu_page(
				self::PARENT_PAGE_SLUG,
				\__( 'Customers', 'mwp-customers' ),
				\__( 'Customers', 'mwp-customers' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_dashboard' ),
				10
			);
		} else {
			\add_menu_page(
				\__( 'Customers', 'mwp-customers' ),
				\__( 'Customers', 'mwp-customers' ),
				'manage_options',
				self::PAGE_SLUG,
				array( $this, 'render_dashboard' ),
				'dashicons-id-alt',
				4
			);
		}
	}

	/**
	 * Main controller view dispatcher.
	 *
	 * @return void
	 */
	public function render_dashboard(): void {
		if ( ! \current_user_can( 'manage_options' ) && ! \current_user_can( 'edit_users' ) ) {
			\wp_die( \esc_html__( 'Unauthorised clearance: Access to customer dossiers is strictly restricted.', 'mwp-customers' ) );
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$action = isset( $_GET['action'] ) ? sanitize_key( (string) $_GET['action'] ) : 'list';

		$this->render_admin_styles();

		echo '<div class="wrap mwp-dossier-wrap">';

		switch ( $action ) {
			case 'new':
				$this->render_new_customer_view();
				break;
			case 'edit':
				$this->render_edit_customer_view();
				break;
			case 'list':
			default:
				$this->render_list_view();
				break;
		}

		echo '</div>';
	}

	/**
	 * Render administrative feedback notices.
	 *
	 * @return void
	 */
	private function render_notices(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		if ( ! empty( $_GET['message'] ) ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$msg  = sanitize_key( (string) $_GET['message'] );
			$text = match ( $msg ) {
				'created'         => \__( 'New customer dossier opened and cryptographic licence issued successfully.', 'mwp-customers' ),
				'updated'         => \__( 'Customer dossier record synchronised and updated successfully.', 'mwp-customers' ),
				'deleted'         => \__( 'Customer dossier permanently expunged from the registry.', 'mwp-customers' ),
				'key_regenerated' => \__( 'API key regenerated. Previous licence material has been revoked.', 'mwp-customers' ),
				default           => \__( 'Operation completed successfully.', 'mwp-customers' ),
			};
			echo '<div class="notice notice-success is-dismissible" role="alert"><p>' . \esc_html( $text ) . '</p></div>';
		}

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		if ( ! empty( $_GET['error'] ) ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$err = sanitize_text_field( \wp_unslash( (string) $_GET['error'] ) );
			echo '<div class="notice notice-error is-dismissible" role="alert"><p><strong>' . \esc_html__( 'Error:', 'mwp-customers' ) . '</strong> ' . \esc_html( $err ) . '</p></div>';
		}
	}

	/**
	 * Render customer list view with telemetry summary cards and search.
	 *
	 * @return void
	 */
	private function render_list_view(): void {
		$metrics = $this->repository->get_telemetry_metrics();

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$search = isset( $_GET['s'] ) ? sanitize_text_field( \wp_unslash( (string) $_GET['s'] ) ) : '';
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$role_filter = isset( $_GET['role_filter'] ) ? sanitize_key( (string) $_GET['role_filter'] ) : '';
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$level_filter = isset( $_GET['level_filter'] ) ? sanitize_key( (string) $_GET['level_filter'] ) : '';
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$paged = isset( $_GET['paged'] ) ? max( 1, (int) $_GET['paged'] ) : 1;

		$per_page = 20;
		$offset   = ( $paged - 1 ) * $per_page;

		$params = array(
			'search'             => $search,
			'role'               => $role_filter,
			'surveillance_level' => $level_filter,
			'number'             => $per_page,
			'offset'             => $offset,
		);

		$dossiers    = $this->repository->find_dossiers( $params );
		$total_items = $this->repository->count_dossiers( $params );
		$total_pages = (int) ceil( $total_items / $per_page );

		$new_url = \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=new' );
		$new_btn = \sprintf(
			'<a href="%s" class="page-title-action mwp-btn-action">%s</a>',
			\esc_url( $new_url ),
			\esc_html__( '+ Enrol Citizen', 'mwp-customers' )
		);
		$this->render_masthead( \__( 'Customers', 'mwp-customers' ), $new_btn );
		$this->render_notices();
		?>

		<!-- Telemetry Metrics Grid -->
		<section class="mwp-metrics-grid" aria-label="<?php \esc_attr_e( 'Telemetry Summary', 'mwp-customers' ); ?>">
			<div class="mwp-metric-card">
				<span class="mwp-metric-label"><?php \esc_html_e( 'Total Dossiers', 'mwp-customers' ); ?></span>
				<span class="mwp-metric-val"><?php echo \esc_html( (string) $metrics['total_customers'] ); ?></span>
				<span class="mwp-metric-desc"><?php \esc_html_e( 'Registered citizens', 'mwp-customers' ); ?></span>
			</div>
			<div class="mwp-metric-card">
				<span class="mwp-metric-label"><?php \esc_html_e( 'Paying Subscribers', 'mwp-customers' ); ?></span>
				<span class="mwp-metric-val" style="color: #059669;"><?php echo \esc_html( (string) $metrics['paying_customers'] ); ?></span>
				<span class="mwp-metric-desc"><?php \esc_html_e( 'Priority commercial tier', 'mwp-customers' ); ?></span>
			</div>
			<div class="mwp-metric-card">
				<span class="mwp-metric-label"><?php \esc_html_e( 'Active Licences', 'mwp-customers' ); ?></span>
				<span class="mwp-metric-val" style="color: #2563eb;"><?php echo \esc_html( (string) $metrics['active_keys'] ); ?></span>
				<span class="mwp-metric-desc"><?php \esc_html_e( 'Operational API keys', 'mwp-customers' ); ?></span>
			</div>
			<div class="mwp-metric-card">
				<span class="mwp-metric-label"><?php \esc_html_e( 'API Validations', 'mwp-customers' ); ?></span>
				<span class="mwp-metric-val" style="color: #7c3aed;"><?php echo \esc_html( (string) $metrics['total_validations'] ); ?></span>
				<span class="mwp-metric-desc"><?php \esc_html_e( 'Lifetime telemetry pings', 'mwp-customers' ); ?></span>
			</div>
		</section>

		<!-- Filters and Search Bar -->
		<form method="get" class="mwp-filter-bar">
			<input type="hidden" name="page" value="<?php echo \esc_attr( self::PAGE_SLUG ); ?>" />
			<div class="mwp-filter-controls">
				<label for="mwp_search_input" class="screen-reader-text"><?php \esc_html_e( 'Search dossiers', 'mwp-customers' ); ?></label>
				<input
					type="search"
					id="mwp_search_input"
					name="s"
					value="<?php echo \esc_attr( $search ); ?>"
					placeholder="<?php \esc_attr_e( 'Search by username or email...', 'mwp-customers' ); ?>"
					class="regular-text"
				/>

				<label for="mwp_role_filter" class="screen-reader-text"><?php \esc_html_e( 'Filter by role', 'mwp-customers' ); ?></label>
				<select name="role_filter" id="mwp_role_filter">
					<option value=""><?php \esc_html_e( 'All Customer Tiers', 'mwp-customers' ); ?></option>
					<option value="<?php echo \esc_attr( CustomerRoleManager::ROLE_CUSTOMER ); ?>" <?php \selected( $role_filter, CustomerRoleManager::ROLE_CUSTOMER ); ?>>
						<?php \esc_html_e( 'Free Customer', 'mwp-customers' ); ?>
					</option>
					<option value="<?php echo \esc_attr( CustomerRoleManager::ROLE_PAYING_CUSTOMER ); ?>" <?php \selected( $role_filter, CustomerRoleManager::ROLE_PAYING_CUSTOMER ); ?>>
						<?php \esc_html_e( 'Paying Customer', 'mwp-customers' ); ?>
					</option>
				</select>

				<label for="mwp_level_filter" class="screen-reader-text"><?php \esc_html_e( 'Filter by classification', 'mwp-customers' ); ?></label>
				<select name="level_filter" id="mwp_level_filter">
					<option value=""><?php \esc_html_e( 'All Classifications', 'mwp-customers' ); ?></option>
					<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_STANDARD ); ?>" <?php \selected( $level_filter, CustomerDossier::LEVEL_STANDARD ); ?>>
						<?php \esc_html_e( 'Standard Subject', 'mwp-customers' ); ?>
					</option>
					<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_FLAGGED ); ?>" <?php \selected( $level_filter, CustomerDossier::LEVEL_FLAGGED ); ?>>
						<?php \esc_html_e( 'Flagged Citizen', 'mwp-customers' ); ?>
					</option>
					<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_HIGH_VALUE ); ?>" <?php \selected( $level_filter, CustomerDossier::LEVEL_HIGH_VALUE ); ?>>
						<?php \esc_html_e( 'High Value Asset', 'mwp-customers' ); ?>
					</option>
				</select>

				<button type="submit" class="button button-secondary">
					<?php \esc_html_e( 'Filter Dossiers', 'mwp-customers' ); ?>
				</button>
			</div>
		</form>

		<!-- Dossiers Table -->
		<div class="mwp-table-responsive" tabindex="0" role="region" aria-label="<?php \esc_attr_e( 'Customers list table', 'mwp-customers' ); ?>">
			<table class="mwp-customers-table widefat striped" role="table">
				<thead>
					<tr>
						<th scope="col" class="mwp-col-id"><?php \esc_html_e( 'ID', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-identity"><?php \esc_html_e( 'Subject / Identity', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-tier"><?php \esc_html_e( 'Customer Tier', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-classification"><?php \esc_html_e( 'Classification', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-key"><?php \esc_html_e( 'API Key Material', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-validations"><?php \esc_html_e( 'Validations', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-activity"><?php \esc_html_e( 'Last Activity', 'mwp-customers' ); ?></th>
						<th scope="col" class="mwp-col-actions"><?php \esc_html_e( 'Actions', 'mwp-customers' ); ?></th>
					</tr>
				</thead>
				<tbody>
					<?php if ( empty( $dossiers ) ) : ?>
						<tr>
							<td colspan="8" class="mwp-cell-empty">
								<?php \esc_html_e( 'No customer dossiers located matching specified surveillance parameters.', 'mwp-customers' ); ?>
							</td>
						</tr>
					<?php else : ?>
						<?php foreach ( $dossiers as $dossier ) : ?>
							<?php
							$edit_url   = \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=edit&user_id=' . $dossier->id );
							$delete_url = \wp_nonce_url(
								\admin_url( 'admin-post.php?action=mwp_delete_customer&user_id=' . $dossier->id ),
								self::NONCE_DELETE_ACTION
							);
							?>
							<tr class="mwp-dossier-row">
								<td class="mwp-cell-id" data-colname="<?php \esc_attr_e( 'ID', 'mwp-customers' ); ?>">
									<span class="mwp-cell-val">#<?php echo \esc_html( (string) $dossier->id ); ?></span>
								</td>
								<td class="mwp-cell-identity" data-colname="<?php \esc_attr_e( 'Subject / Identity', 'mwp-customers' ); ?>">
									<div class="mwp-cell-val mwp-identity-val">
										<strong>
											<a href="<?php echo \esc_url( $edit_url ); ?>" class="mwp-customer-link">
												<?php echo \esc_html( $dossier->username ); ?>
											</a>
										</strong>
										<div class="mwp-customer-email">
											<?php echo \esc_html( $dossier->email ); ?>
										</div>
										<?php if ( ! empty( $dossier->dossier_notes ) ) : ?>
											<div class="mwp-customer-notes">
												"<?php echo \esc_html( \wp_trim_words( $dossier->dossier_notes, 8, '...' ) ); ?>"
											</div>
										<?php endif; ?>
									</div>
								</td>
								<td class="mwp-cell-tier" data-colname="<?php \esc_attr_e( 'Customer Tier', 'mwp-customers' ); ?>">
									<span class="mwp-cell-val">
										<span
											class="mwp-badge"
											style="background: <?php echo $dossier->is_paying() ? '#10b981' : '#2563eb'; ?>;"
										>
											<?php echo \esc_html( $dossier->tier_label ); ?>
										</span>
									</span>
								</td>
								<td class="mwp-cell-classification" data-colname="<?php \esc_attr_e( 'Classification', 'mwp-customers' ); ?>">
									<span class="mwp-cell-val">
										<span
											class="mwp-badge"
											style="background: <?php echo \esc_attr( $dossier->get_surveillance_badge_colour() ); ?>;"
										>
											<?php echo \esc_html( $dossier->get_surveillance_label() ); ?>
										</span>
									</span>
								</td>
								<td class="mwp-cell-key" data-colname="<?php \esc_attr_e( 'API Key Material', 'mwp-customers' ); ?>">
									<div class="mwp-cell-val mwp-key-val">
										<code class="mwp-key-code">
											<?php echo \esc_html( substr( $dossier->api_key, 0, 16 ) . '...' ); ?>
										</code>
										<span
											class="mwp-badge-subtle"
											style="color: <?php echo \esc_attr( $dossier->get_key_status_badge_colour() ); ?>;"
										>
											<?php echo \esc_html( ucfirst( $dossier->key_status ) ); ?>
										</span>
									</div>
								</td>
								<td class="mwp-cell-validations" data-colname="<?php \esc_attr_e( 'Validations', 'mwp-customers' ); ?>">
									<span class="mwp-cell-val">
										<strong><?php echo \esc_html( (string) $dossier->validation_count ); ?></strong>
										<span class="mwp-hits-label"><?php \esc_html_e( 'hits', 'mwp-customers' ); ?></span>
									</span>
								</td>
								<td class="mwp-cell-activity" data-colname="<?php \esc_attr_e( 'Last Activity', 'mwp-customers' ); ?>">
									<div class="mwp-cell-val mwp-activity-val">
										<?php if ( $dossier->last_validated_at > 0 ) : ?>
											<span class="mwp-activity-time">
												<?php echo \esc_html( gmdate( 'Y-m-d H:i', $dossier->last_validated_at ) ); ?>
											</span>
											<?php if ( ! empty( $dossier->last_validated_ip ) ) : ?>
												<span class="mwp-activity-ip">
													<?php echo \esc_html( $dossier->last_validated_ip ); ?>
												</span>
											<?php endif; ?>
										<?php else : ?>
											<span class="mwp-activity-never"><?php \esc_html_e( 'Never pinged', 'mwp-customers' ); ?></span>
										<?php endif; ?>
									</div>
								</td>
								<td class="mwp-cell-actions" data-colname="<?php \esc_attr_e( 'Actions', 'mwp-customers' ); ?>">
									<div class="mwp-actions-group">
										<a href="<?php echo \esc_url( $edit_url ); ?>" class="button button-small">
											<?php \esc_html_e( 'Dossier', 'mwp-customers' ); ?>
										</a>
										<?php if ( \current_user_can( 'delete_users' ) ) : ?>
											<a
												href="<?php echo \esc_url( $delete_url ); ?>"
												class="button button-small button-link-delete"
												onclick="return confirm('<?php echo \esc_js( \__( 'Expunge this customer dossier permanently? This action cannot be reversed.', 'mwp-customers' ) ); ?>');"
											>
												<?php \esc_html_e( 'Purge', 'mwp-customers' ); ?>
											</a>
										<?php endif; ?>
									</div>
								</td>
							</tr>
						<?php endforeach; ?>
					<?php endif; ?>
				</tbody>
			</table>
		</div>

		<!-- Pagination Navigation -->
		<?php if ( $total_pages > 1 ) : ?>
			<nav class="tablenav" aria-label="<?php \esc_attr_e( 'Dossier pagination', 'mwp-customers' ); ?>">
				<div class="tablenav-pages">
					<span class="displaying-num">
						<?php
						printf(
							/* translators: %s: number of items */
							\esc_html__( '%s dossiers registered', 'mwp-customers' ),
							\esc_html( (string) $total_items )
						);
						?>
					</span>
					<?php
					$page_links = \paginate_links(
						array(
							'base'      => \add_query_arg( 'paged', '%#%' ),
							'format'    => '',
							'prev_text' => \__( '&laquo; Previous', 'mwp-customers' ),
							'next_text' => \__( 'Next &raquo;', 'mwp-customers' ),
							'total'     => $total_pages,
							'current'   => $paged,
						)
					);
					if ( $page_links ) {
						echo '<span class="pagination-links">' . \wp_kses_post( $page_links ) . '</span>';
					}
					?>
				</div>
			</nav>
		<?php endif; ?>
		<?php
	}

	/**
	 * Render new customer enrolment form.
	 *
	 * @return void
	 */
	private function render_new_customer_view(): void {
		$list_url = \admin_url( 'admin.php?page=' . self::PAGE_SLUG );
		$back_btn = \sprintf(
			'<a href="%s" class="button button-secondary">%s</a>',
			\esc_url( $list_url ),
			\esc_html__( '&larr; Return to Registry', 'mwp-customers' )
		);
		$this->render_masthead( \__( 'Enrol New Citizen / Customer Dossier', 'mwp-customers' ), $back_btn );
		$this->render_notices();
		?>

		<form method="post" action="<?php echo \esc_url( \admin_url( 'admin-post.php' ) ); ?>" class="mwp-form-container">
			<input type="hidden" name="action" value="mwp_save_customer" />
			<?php \wp_nonce_field( self::NONCE_SAVE_ACTION, 'mwp_dossier_nonce' ); ?>

			<table class="form-table" role="presentation">
				<tr>
					<th scope="row">
						<label for="mwp_username">
							<?php \esc_html_e( 'Username / Citizen Handle', 'mwp-customers' ); ?> <span class="required" aria-hidden="true">*</span>
						</label>
					</th>
					<td>
						<input type="text" name="username" id="mwp_username" required class="regular-text" />
						<p class="description"><?php \esc_html_e( 'Unique account handle for the customer.', 'mwp-customers' ); ?></p>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_email">
							<?php \esc_html_e( 'Email Address', 'mwp-customers' ); ?> <span class="required" aria-hidden="true">*</span>
						</label>
					</th>
					<td>
						<input type="email" name="email" id="mwp_email" required class="regular-text" />
						<p class="description"><?php \esc_html_e( 'Official contact email.', 'mwp-customers' ); ?></p>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_display_name"><?php \esc_html_e( 'Display Name / Organisation', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<input type="text" name="display_name" id="mwp_display_name" class="regular-text" />
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_role"><?php \esc_html_e( 'Customer Tier', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<select name="role" id="mwp_role">
							<option value="<?php echo \esc_attr( CustomerRoleManager::ROLE_CUSTOMER ); ?>">
								<?php \esc_html_e( 'FREE', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerRoleManager::ROLE_PAYING_CUSTOMER ); ?>">
								<?php \esc_html_e( 'Paying Customer (Commercial Subscriber)', 'mwp-customers' ); ?>
							</option>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_surveillance_level"><?php \esc_html_e( 'Surveillance Classification', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<select name="surveillance_level" id="mwp_surveillance_level">
							<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_STANDARD ); ?>">
								<?php \esc_html_e( 'Standard Subject (Regular Observation)', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_HIGH_VALUE ); ?>">
								<?php \esc_html_e( 'High Value Asset (Priority Enterprise)', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_FLAGGED ); ?>">
								<?php \esc_html_e( 'Flagged Citizen (Elevated Scrutiny / Rate Limits)', 'mwp-customers' ); ?>
							</option>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_dossier_notes"><?php \esc_html_e( 'Classified Dossier Notes', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<textarea name="dossier_notes" id="mwp_dossier_notes" rows="5" class="large-text" placeholder="<?php \esc_attr_e( 'Enter administrative observations, background notes, or security flags...', 'mwp-customers' ); ?>"></textarea>
						<p class="description">
							<?php \esc_html_e( 'These notes are strictly confidential to administrators and never visible to the customer.', 'mwp-customers' ); ?>
						</p>
					</td>
				</tr>
			</table>

			<p class="submit">
				<button type="submit" class="button button-primary">
					<?php \esc_html_e( 'Enrol Citizen & Provision Key', 'mwp-customers' ); ?>
				</button>
			</p>
		</form>
		<?php
	}

	/**
	 * Render dossier inspection and editing view.
	 *
	 * @return void
	 */
	private function render_edit_customer_view(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$user_id = isset( $_GET['user_id'] ) ? (int) $_GET['user_id'] : 0;
		$dossier = $this->repository->get_dossier( $user_id );

		if ( null === $dossier ) {
			\wp_die( \esc_html__( 'The requested customer dossier does not exist in the registry.', 'mwp-customers' ) );
		}

		$list_url  = \admin_url( 'admin.php?page=' . self::PAGE_SLUG );
		$regen_url = \wp_nonce_url(
			\admin_url( 'admin-post.php?action=mwp_regen_customer_key&user_id=' . $dossier->id ),
			self::NONCE_REGEN_ACTION
		);
		$back_btn  = \sprintf(
			'<a href="%s" class="button button-secondary">%s</a>',
			\esc_url( $list_url ),
			\esc_html__( '&larr; Return to Registry', 'mwp-customers' )
		);
		$title     = \sprintf(
			/* translators: %s: username */
			\__( 'Customer Dossier: %s', 'mwp-customers' ),
			$dossier->username
		);
		$this->render_masthead( $title, $back_btn );
		$this->render_notices();
		?>

		<!-- Telemetry Inspection Bar -->
		<div class="mwp-dossier-hero">
			<div class="mwp-dossier-hero-item">
				<span class="mwp-hero-label"><?php \esc_html_e( 'Dossier ID', 'mwp-customers' ); ?></span>
				<span class="mwp-hero-val">#<?php echo \esc_html( (string) $dossier->id ); ?></span>
			</div>
			<div class="mwp-dossier-hero-item">
				<span class="mwp-hero-label"><?php \esc_html_e( 'Enrolment Date', 'mwp-customers' ); ?></span>
				<span class="mwp-hero-val"><?php echo \esc_html( $dossier->registered_at ); ?></span>
			</div>
			<div class="mwp-dossier-hero-item">
				<span class="mwp-hero-label"><?php \esc_html_e( 'API Invocations', 'mwp-customers' ); ?></span>
				<span class="mwp-hero-val"><?php echo \esc_html( (string) $dossier->validation_count ); ?></span>
			</div>
			<div class="mwp-dossier-hero-item">
				<span class="mwp-hero-label"><?php \esc_html_e( 'Last Validated IP', 'mwp-customers' ); ?></span>
				<span class="mwp-hero-val" style="font-family: monospace;">
					<?php echo ! empty( $dossier->last_validated_ip ) ? \esc_html( $dossier->last_validated_ip ) : \esc_html__( 'N/A', 'mwp-customers' ); ?>
				</span>
			</div>
			<div class="mwp-dossier-hero-item">
				<span class="mwp-hero-label"><?php \esc_html_e( 'Classification', 'mwp-customers' ); ?></span>
				<span class="mwp-badge" style="background: <?php echo \esc_attr( $dossier->get_surveillance_badge_colour() ); ?>;">
					<?php echo \esc_html( $dossier->get_surveillance_label() ); ?>
				</span>
			</div>
		</div>

		<!-- Edit Dossier Form -->
		<form method="post" action="<?php echo \esc_url( \admin_url( 'admin-post.php' ) ); ?>" class="mwp-form-container">
			<input type="hidden" name="action" value="mwp_save_customer" />
			<input type="hidden" name="user_id" value="<?php echo \esc_attr( (string) $dossier->id ); ?>" />
			<?php \wp_nonce_field( self::NONCE_SAVE_ACTION, 'mwp_dossier_nonce' ); ?>

			<table class="form-table" role="presentation">
				<tr>
					<th scope="row">
						<label for="mwp_api_key_display"><?php \esc_html_e( 'Cryptographic Licence Key', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<div style="display: flex; gap: 8px; align-items: center; max-width: 600px;">
							<input
								type="text"
								id="mwp_api_key_display"
								value="<?php echo \esc_attr( $dossier->api_key ); ?>"
								readonly
								class="regular-text code"
								style="min-height: 40px; font-family: monospace; font-size: 14px; width: 100%;"
							/>
							<button
								type="button"
								class="button button-secondary"
								onclick="navigator.clipboard.writeText(document.getElementById('mwp_api_key_display').value).then(function(){alert('API key copied to clipboard.');});"
								style="min-height: 40px;"
							>
								<?php \esc_html_e( 'Copy', 'mwp-customers' ); ?>
							</button>
							<a
								href="<?php echo \esc_url( $regen_url ); ?>"
								class="button button-secondary"
								style="min-height: 40px; line-height: 38px;"
								onclick="return confirm('<?php echo \esc_js( \__( 'Regenerate API key? The current key will cease working immediately.', 'mwp-customers' ) ); ?>');"
							>
								<?php \esc_html_e( 'Regenerate', 'mwp-customers' ); ?>
							</a>
						</div>
						<p class="description">
							<?php
							printf(
								/* translators: %s: timestamp string */
								\esc_html__( 'Generated on %s.', 'mwp-customers' ),
								$dossier->api_key_created_at > 0 ? \esc_html( gmdate( 'Y-m-d H:i:s', $dossier->api_key_created_at ) ) : \esc_html__( 'Unknown', 'mwp-customers' )
							);
							?>
						</p>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_key_status"><?php \esc_html_e( 'Licence Operational Status', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<select name="key_status" id="mwp_key_status">
							<option value="<?php echo \esc_attr( CustomerDossier::STATUS_ACTIVE ); ?>" <?php \selected( $dossier->key_status, CustomerDossier::STATUS_ACTIVE ); ?>>
								<?php \esc_html_e( 'Active (Authorised & Operational)', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerDossier::STATUS_SUSPENDED ); ?>" <?php \selected( $dossier->key_status, CustomerDossier::STATUS_SUSPENDED ); ?>>
								<?php \esc_html_e( 'Suspended (Temporarily Frozen)', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerDossier::STATUS_REVOKED ); ?>" <?php \selected( $dossier->key_status, CustomerDossier::STATUS_REVOKED ); ?>>
								<?php \esc_html_e( 'Revoked (Permanently Inactive)', 'mwp-customers' ); ?>
							</option>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_email"><?php \esc_html_e( 'Official Email Address', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<input type="email" name="email" id="mwp_email" value="<?php echo \esc_attr( $dossier->email ); ?>" required class="regular-text" />
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_display_name"><?php \esc_html_e( 'Display Name / Organisation', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<input type="text" name="display_name" id="mwp_display_name" value="<?php echo \esc_attr( $dossier->display_name ); ?>" class="regular-text" />
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_role"><?php \esc_html_e( 'Customer Tier', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<select name="role" id="mwp_role">
							<option value="<?php echo \esc_attr( CustomerRoleManager::ROLE_CUSTOMER ); ?>" <?php \selected( $dossier->role, CustomerRoleManager::ROLE_CUSTOMER ); ?>>
								<?php \esc_html_e( 'FREE', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerRoleManager::ROLE_PAYING_CUSTOMER ); ?>" <?php \selected( $dossier->role, CustomerRoleManager::ROLE_PAYING_CUSTOMER ); ?>>
								<?php \esc_html_e( 'Paying Customer (Commercial Subscriber)', 'mwp-customers' ); ?>
							</option>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_surveillance_level"><?php \esc_html_e( 'Surveillance Classification', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<select name="surveillance_level" id="mwp_surveillance_level">
							<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_STANDARD ); ?>" <?php \selected( $dossier->surveillance_level, CustomerDossier::LEVEL_STANDARD ); ?>>
								<?php \esc_html_e( 'Standard Subject (Regular Observation)', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_HIGH_VALUE ); ?>" <?php \selected( $dossier->surveillance_level, CustomerDossier::LEVEL_HIGH_VALUE ); ?>>
								<?php \esc_html_e( 'High Value Asset (Priority Enterprise)', 'mwp-customers' ); ?>
							</option>
							<option value="<?php echo \esc_attr( CustomerDossier::LEVEL_FLAGGED ); ?>" <?php \selected( $dossier->surveillance_level, CustomerDossier::LEVEL_FLAGGED ); ?>>
								<?php \esc_html_e( 'Flagged Citizen (Elevated Scrutiny / Rate Limits)', 'mwp-customers' ); ?>
							</option>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="mwp_dossier_notes"><?php \esc_html_e( 'Classified Dossier Notes', 'mwp-customers' ); ?></label>
					</th>
					<td>
						<textarea name="dossier_notes" id="mwp_dossier_notes" rows="6" class="large-text"><?php echo \esc_textarea( $dossier->dossier_notes ); ?></textarea>
						<p class="description">
							<?php \esc_html_e( 'Internal observations, intelligence reports, and security records. Strictly guarded from subject view.', 'mwp-customers' ); ?>
						</p>
					</td>
				</tr>
			</table>

			<p class="submit">
				<button type="submit" class="button button-primary">
					<?php \esc_html_e( 'Update Dossier Record', 'mwp-customers' ); ?>
				</button>
			</p>
		</form>
		<?php
	}

	/**
	 * Handle POST action to save or update customer dossier.
	 *
	 * @return void
	 */
	public function handle_save_customer(): void {
		if ( ! \current_user_can( 'manage_options' ) && ! \current_user_can( 'edit_users' ) ) {
			\wp_die( \esc_html__( 'Forbidden: Insufficient security clearance.', 'mwp-customers' ) );
		}

		\check_admin_referer( self::NONCE_SAVE_ACTION, 'mwp_dossier_nonce' );

		$user_id = isset( $_POST['user_id'] ) ? (int) $_POST['user_id'] : 0;

		$payload = array(
			'email'              => isset( $_POST['email'] ) ? sanitize_email( \wp_unslash( (string) $_POST['email'] ) ) : '',
			'display_name'       => isset( $_POST['display_name'] ) ? sanitize_text_field( \wp_unslash( (string) $_POST['display_name'] ) ) : '',
			'role'               => isset( $_POST['role'] ) ? sanitize_key( (string) $_POST['role'] ) : '',
			'surveillance_level' => isset( $_POST['surveillance_level'] ) ? sanitize_key( (string) $_POST['surveillance_level'] ) : '',
			'key_status'         => isset( $_POST['key_status'] ) ? sanitize_key( (string) $_POST['key_status'] ) : '',
			'dossier_notes'      => isset( $_POST['dossier_notes'] ) ? sanitize_textarea_field( \wp_unslash( (string) $_POST['dossier_notes'] ) ) : '',
		);

		if ( $user_id > 0 ) {
			// Update existing dossier.
			$success = $this->repository->update_dossier( $user_id, $payload );
			if ( $success ) {
				\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=edit&user_id=' . $user_id . '&message=updated' ) );
			} else {
				\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=edit&user_id=' . $user_id . '&error=' . rawurlencode( 'Failed to update customer dossier.' ) ) );
			}
			exit;
		}

		// Enrol new dossier.
		$payload['username'] = isset( $_POST['username'] ) ? sanitize_user( \wp_unslash( (string) $_POST['username'] ), true ) : '';
		$new_id              = $this->repository->create_customer( $payload );

		if ( \is_wp_error( $new_id ) ) {
			\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=new&error=' . rawurlencode( $new_id->get_error_message() ) ) );
			exit;
		}

		\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=edit&user_id=' . (int) $new_id . '&message=created' ) );
		exit;
	}

	/**
	 * Handle GET/POST action to expunge a customer dossier.
	 *
	 * @return void
	 */
	public function handle_delete_customer(): void {
		if ( ! \current_user_can( 'delete_users' ) ) {
			\wp_die( \esc_html__( 'Forbidden: Insufficient authority to purge customer dossiers.', 'mwp-customers' ) );
		}

		\check_admin_referer( self::NONCE_DELETE_ACTION );

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$user_id = isset( $_GET['user_id'] ) ? (int) $_GET['user_id'] : 0;
		if ( $user_id <= 0 ) {
			\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&error=' . rawurlencode( 'Invalid dossier target ID.' ) ) );
			exit;
		}

		$deleted = $this->repository->delete_customer( $user_id );
		if ( $deleted ) {
			\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&message=deleted' ) );
		} else {
			\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&error=' . rawurlencode( 'Failed to expunge customer dossier.' ) ) );
		}
		exit;
	}

	/**
	 * Handle GET/POST action to regenerate cryptographic key.
	 *
	 * @return void
	 */
	public function handle_regenerate_key(): void {
		if ( ! \current_user_can( 'manage_options' ) && ! \current_user_can( 'edit_users' ) ) {
			\wp_die( \esc_html__( 'Forbidden: Insufficient clearance to regenerate key material.', 'mwp-customers' ) );
		}

		\check_admin_referer( self::NONCE_REGEN_ACTION );

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$user_id = isset( $_GET['user_id'] ) ? (int) $_GET['user_id'] : 0;
		if ( $user_id <= 0 ) {
			\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&error=' . rawurlencode( 'Invalid customer ID.' ) ) );
			exit;
		}

		$this->repository->regenerate_customer_key( $user_id );
		\wp_safe_redirect( \admin_url( 'admin.php?page=' . self::PAGE_SLUG . '&action=edit&user_id=' . $user_id . '&message=key_regenerated' ) );
		exit;
	}

	/**
	 * Render the canonical Modern WordPress vector brand icon.
	 *
	 * Dynamically loads the master favicon.svg asset if present,
	 * falling back to the canonical inline vector markup.
	 *
	 * @return void
	 */
	public function render_brand_icon(): void {
		if ( class_exists( '\ModernWordPress\Core\Admin\SettingsController' ) ) {
			\ModernWordPress\Core\Admin\SettingsController::get_instance()->render_brand_icon();
			return;
		}

		$svg_path = dirname( __DIR__, 3 ) . '/mwp-core/assets/favicon.svg';
		if ( file_exists( $svg_path ) ) {
			// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
			$raw_svg = file_get_contents( $svg_path );
			if ( false !== $raw_svg ) {
				$clean_svg = preg_replace( '/<\?xml.*?\?>/i', '', $raw_svg );
				$clean_svg = preg_replace( '/<!--.*?-->/s', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<title>.*?<\/title>/i', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/\bwidth="[^"]*"/i', '', (string) $clean_svg, 1 );
				$clean_svg = preg_replace( '/\bheight="[^"]*"/i', '', (string) $clean_svg, 1 );
				// Strip solid squircle background element so icon renders with no background.
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*>.*?<\/path>/is', '', (string) $clean_svg );
				$clean_svg = preg_replace( '/<path\b[^>]*\bid="Path"[^>]*\/?>/is', '', (string) $clean_svg );
				// Invert white glyph fill to dark text colour.
				$clean_svg = preg_replace( '/fill="#[Ff]{6}"/i', 'fill="#1d2327"', (string) $clean_svg );
				$clean_svg = preg_replace(
					'/<svg\b([^>]*)>/i',
					'<svg$1 width="28" height="28" role="img" aria-hidden="true" class="mwp-masthead-icon">',
					(string) $clean_svg,
					1
				);
				echo trim( (string) $clean_svg ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				return;
			}
		}

		// Fallback canonical inline SVG with three hooks.
		?>
		<svg width="28" height="28" viewBox="0 0 512 512" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="mwp-masthead-icon">
			<g id="favicon" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
				<path d="M153.751868,418.199838 C126.221052,418.199838 102.68021,408.490903 83.1293403,389.073033 C63.5784711,369.655163 53.869536,346.11432 54.0011872,318.450505 C54.0011872,294.111668 61.5834844,272.89831 76.745383,254.810431 C91.9072816,236.722552 110.926154,225.351128 133.802001,220.696159 L133.802001,261.992383 C122.09808,265.982356 112.522144,273.164308 105.074194,283.538239 C97.6262433,293.912169 93.9022682,305.549592 93.9022682,318.450505 C93.9022682,335.075394 99.7542291,349.239799 111.458151,360.943721 C123.162073,372.647643 137.259978,378.433104 153.751868,378.300105 C170.243758,378.167106 184.408163,372.315145 196.245084,360.744222 C208.082004,349.1733 213.867466,335.075394 213.601468,318.450505 L213.601468,298.500639 L330.906683,298.500639 C333.566665,295.574658 336.825143,293.180674 340.682118,291.318687 C344.539092,289.456699 348.728564,288.525706 353.250533,288.525706 C361.629477,288.525706 368.67843,291.451686 374.397392,297.303647 C380.116354,303.155608 383.042334,310.204561 383.175333,318.450505 C383.308332,326.69645 380.382352,333.745403 374.397392,339.597364 C368.412432,345.449325 361.363479,348.375305 353.250533,348.375305 C348.595565,348.375305 344.339593,347.444311 340.482619,345.582324 C336.625645,343.720336 333.433666,341.326352 330.906683,338.400372 L251.506214,338.400372 C246.851245,361.409218 235.479821,380.428091 217.391942,395.45699 C199.304063,410.618889 178.090705,418.199838 153.751868,418.199838 Z M353.250533,418.201186 C334.630658,418.201186 317.739771,413.611369 302.577872,404.43443 C287.415974,395.257492 275.579053,383.221072 267.06711,368.325172 L320.532752,368.325172 C325.187721,371.650149 330.308187,374.177133 335.89415,375.906121 C341.480112,377.635109 347.265573,378.433104 353.250533,378.300105 C369.875422,378.300105 384.039827,372.448144 395.743749,360.744222 C407.447671,349.040301 413.233132,334.942395 413.100133,318.450505 C412.967134,301.958616 407.115173,287.79421 395.544251,275.95729 C383.973328,264.120369 369.875422,258.334907 353.250533,258.600906 C346.600578,258.600906 340.416119,259.531899 334.697158,261.393887 C328.978196,263.255875 323.658231,265.982356 318.737264,269.573332 L258.08967,168.427509 C251.040717,167.097518 245.188756,163.77254 240.533787,158.452576 C235.878819,153.132611 233.551334,146.615655 233.551334,138.901706 C233.551334,130.522762 236.477315,123.47381 242.329275,117.754848 C248.181236,112.035886 255.230189,109.109906 263.476134,108.976907 C271.722079,108.843907 278.771032,111.769888 284.622993,117.754848 C290.474953,123.739808 293.400934,130.788761 293.400934,138.901706 L293.400934,143.091178 C293.400934,144.155171 293.068436,145.618161 292.40344,147.480149 L335.694651,220.297162 C338.354633,219.632166 341.214114,219.233169 344.273094,219.10017 C347.332073,218.967171 350.324553,218.834172 353.250533,218.701173 C380.781349,218.701173 404.322192,228.410108 423.873061,247.827978 C443.290931,267.378847 452.999866,290.91969 452.999866,318.450505 C452.999866,345.981321 443.290931,369.522164 423.873061,389.073033 C404.455191,408.623902 380.914348,418.332837 353.250533,418.201186 Z M153.751868,348.375305 C145.372924,348.375305 138.323971,345.449325 132.605009,339.597364 C126.886048,333.745403 123.960067,326.69645 123.827068,318.450505 C123.827068,311.135554 126.154553,304.818097 130.809521,299.498132 C135.46449,294.178168 141.116952,290.720191 147.766908,289.124202 L194.649094,211.319722 C185.073158,202.275782 177.492209,191.502855 171.906246,179.000938 C166.320284,166.499022 163.593802,153.132611 163.726801,138.901706 C163.726801,111.370891 173.435736,87.830048 192.853606,68.2791788 C212.271476,48.7283095 235.812319,39.0193745 263.476134,39.1510256 C291.139949,39.2853727 314.680791,48.9943078 334.098662,68.2791788 C353.516532,87.830048 363.225467,111.370891 363.225467,138.901706 L323.325734,138.901706 C323.325734,122.276818 317.473773,108.112412 305.769851,96.4084906 C294.065929,84.7045689 279.968024,78.9191076 263.476134,79.0521067 C246.984244,79.1851058 232.886339,85.0370667 221.182417,96.6079893 C209.478495,108.178912 203.626534,122.276818 203.626534,138.901706 C203.626534,153.132611 207.949005,165.701027 216.593948,176.606954 C225.23889,187.512881 236.211316,194.362335 249.511227,197.155317 L182.280177,309.473065 C182.945173,311.202054 183.34417,312.731544 183.477169,314.061535 C183.610168,315.391526 183.676668,316.854516 183.676668,318.450505 C183.676668,326.829449 180.750687,333.878402 174.898726,339.597364 C169.046766,345.316326 161.997813,348.242306 153.751868,348.375305 Z" id="three_hooks" fill="#1d2327" fill-rule="nonzero"></path>
			</g>
		</svg>
		<?php
	}

	/**
	 * Render the settings masthead banner.
	 *
	 * Uses Core SettingsController if available, otherwise renders self-contained markup.
	 *
	 * @param string $title Screen title.
	 * @param string $actions_html Optional action buttons markup.
	 * @param string $subtitle Optional subtitle description.
	 * @param string $version Optional version badge.
	 * @return void
	 */
	public function render_masthead( string $title, string $actions_html = '', string $subtitle = '', string $version = '' ): void {
		if ( class_exists( \ModernWordPress\Core\Admin\SettingsController::class ) ) {
			\ModernWordPress\Core\Admin\SettingsController::render_masthead( $title, $actions_html, $subtitle, $version );
			return;
		}

		if ( '' === $version ) {
			$version = class_exists( \ModernWordPress\Core\Plugin::class ) ? \ModernWordPress\Core\Plugin::get_version() : '0.5.1';
		}

		?>
		<!-- Hero Header Banner -->
		<header class="mwp-masthead">
			<div class="mwp-masthead-top">
				<div class="mwp-masthead-brand">
					<div class="mwp-brand-badge" aria-hidden="true">
						<?php $this->render_brand_icon(); ?>
					</div>
					<div class="mwp-masthead-title-block">
						<h1 class="mwp-masthead-title"><?php echo \esc_html( $title ); ?></h1>
						<?php if ( '' !== $subtitle ) : ?>
							<p class="mwp-masthead-subtitle"><?php echo \esc_html( $subtitle ); ?></p>
						<?php endif; ?>
					</div>
				</div>
				<div class="mwp-masthead-actions">
					<?php if ( ! empty( $actions_html ) ) : ?>
						<?php echo $actions_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					<?php endif; ?>
					<span class="mwp-chip mwp-chip-version"><?php echo \esc_html( 'v' . $version ); ?></span>
				</div>
			</div>
		</header>
		<hr class="wp-header-end">
		<?php
	}

	/**
	 * Output scoped administrative styling.
	 *
	 * @return void
	 */
	private function render_admin_styles(): void {
		?>
		<style>
			:root {
				--mwp-color-primary: #2271b1;
				--mwp-color-primary-hover: #135e96;
				--mwp-color-text: #1d2327;
				--mwp-color-text-muted: #50575e;
				--mwp-color-surface: #ffffff;
				--mwp-color-surface-subtle: #f6f7f7;
				--mwp-color-border: #dcdcde;
				--mwp-color-border-subtle: #f0f0f1;
				--mwp-color-success: #007017;
				--mwp-color-success-bg: #edfaef;
				--mwp-radius-sm: 4px;
				--mwp-radius-md: 8px;
				--mwp-shadow-card: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02);
			}

			.mwp-dossier-wrap {
				max-width: 1280px;
				margin: 20px 20px 40px 0;
				font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
				color: var(--mwp-color-text);
			}

			/* Masthead */
			.mwp-masthead {
				display: flex;
				flex-direction: column;
				gap: 16px;
				background: var(--mwp-color-surface);
				border: 1px solid var(--mwp-color-border);
				border-radius: var(--mwp-radius-md);
				padding: 24px;
				margin-bottom: 24px;
				box-shadow: var(--mwp-shadow-card);
			}

			.mwp-masthead-top {
				display: flex;
				flex-wrap: wrap;
				align-items: center;
				justify-content: space-between;
				gap: 16px;
				width: 100%;
			}

			.mwp-masthead-brand {
				display: flex;
				align-items: center;
				gap: 12px;
			}

			.mwp-brand-badge {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 28px;
				height: 28px;
				background: transparent !important;
				border: none !important;
				border-radius: 0 !important;
				flex-shrink: 0;
				overflow: visible;
				box-shadow: none !important;
			}

			.mwp-masthead-icon {
				width: 28px !important;
				height: 28px !important;
				display: block !important;
				border: none !important;
				box-shadow: none !important;
				filter: none !important;
			}

			.mwp-masthead-title-block {
				display: flex;
				flex-direction: column;
				justify-content: center;
			}

			.wrap .mwp-masthead-title,
			.mwp-masthead-title {
				margin: 0 !important;
				padding: 0 !important;
				font-size: 24px;
				font-weight: 700;
				line-height: 28px !important;
				color: var(--mwp-color-text);
			}

			.mwp-masthead-subtitle {
				margin: 4px 0 0 0;
				font-size: 14px;
				line-height: 1.4;
				color: var(--mwp-color-text-muted);
			}

			.mwp-masthead-actions {
				display: flex;
				align-items: center;
				gap: 12px;
				margin-left: auto;
			}

			.mwp-chip-version {
				display: inline-flex;
				align-items: center;
				padding: 4px 10px;
				background: var(--mwp-color-surface-subtle);
				border: 1px solid var(--mwp-color-border);
				border-radius: 12px;
				font-size: 12px;
				font-weight: 600;
				font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
				color: var(--mwp-color-text-muted);
				line-height: 1;
				letter-spacing: 0.02em;
			}
			.mwp-dossier-header {
				margin-bottom: 24px;
			}
			.mwp-dossier-title-area {
				display: flex;
				align-items: center;
				gap: 16px;
			}
			.mwp-dossier-subtitle {
				font-size: 14px;
				color: #475569;
				margin-top: 6px;
			}
			.mwp-metrics-grid {
				display: grid;
				grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
				gap: 16px;
				margin-bottom: 24px;
			}
			.mwp-metric-card {
				background: #ffffff;
				border: 1px solid #cbd5e1;
				border-radius: 8px;
				padding: 16px 20px;
				display: flex;
				flex-direction: column;
				box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
			}
			.mwp-metric-label {
				font-size: 12px;
				font-weight: 600;
				text-transform: uppercase;
				letter-spacing: 0.05em;
				color: #64748b;
			}
			.mwp-metric-val {
				font-size: 28px;
				font-weight: 700;
				color: #0f172a;
				line-height: 1.2;
				margin: 6px 0 2px 0;
			}
			.mwp-metric-desc {
				font-size: 12px;
				color: #94a3b8;
			}
			.mwp-filter-bar {
				background: #ffffff;
				border: 1px solid #cbd5e1;
				border-radius: 8px;
				padding: 14px 18px;
				margin-bottom: 20px;
			}
			.mwp-filter-controls {
				display: flex;
				flex-wrap: wrap;
				gap: 12px;
				align-items: center;
			}
			.mwp-badge {
				display: inline-block;
				padding: 3px 10px;
				border-radius: 9999px;
				color: #ffffff;
				font-size: 11px;
				font-weight: 600;
				text-transform: uppercase;
				letter-spacing: 0.04em;
			}
			.mwp-badge-subtle {
				font-size: 11px;
				font-weight: 600;
			}
			.mwp-dossier-hero {
				display: flex;
				flex-wrap: wrap;
				gap: 20px;
				background: #1e293b;
				color: #f8fafc;
				padding: 18px 24px;
				border-radius: 8px;
				margin-bottom: 24px;
			}
			.mwp-dossier-hero-item {
				display: flex;
				flex-direction: column;
				gap: 4px;
			}
			.mwp-hero-label {
				font-size: 11px;
				text-transform: uppercase;
				letter-spacing: 0.05em;
				color: #94a3b8;
			}
			.mwp-hero-val {
				font-size: 15px;
				font-weight: 600;
				color: #f8fafc;
			}
			.mwp-form-container {
				background: #ffffff;
				border: 1px solid #cbd5e1;
				border-radius: 8px;
				padding: 20px 28px;
			}

			/* Responsive Customers Table */
			.mwp-table-responsive {
				width: 100%;
				overflow-x: auto;
				-webkit-overflow-scrolling: touch;
				background: var(--mwp-color-surface);
				border: 1px solid var(--mwp-color-border);
				border-radius: var(--mwp-radius-md);
				box-shadow: var(--mwp-shadow-card);
				margin-bottom: 24px;
			}

			.mwp-customers-table {
				width: 100%;
				min-width: 860px;
				border-collapse: separate;
				border-spacing: 0;
				background: var(--mwp-color-surface);
				border: none !important;
				margin: 0 !important;
			}

			.mwp-customers-table th {
				background: var(--mwp-color-surface-subtle);
				font-weight: 600;
				font-size: 13px;
				color: var(--mwp-color-text);
				padding: 12px 16px;
				text-align: left;
				border-bottom: 1px solid var(--mwp-color-border);
				white-space: nowrap;
			}

			.mwp-customers-table th.mwp-col-id { width: 60px; }
			.mwp-customers-table th.mwp-col-identity { min-width: 180px; }
			.mwp-customers-table th.mwp-col-tier { width: 140px; }
			.mwp-customers-table th.mwp-col-classification { width: 150px; }
			.mwp-customers-table th.mwp-col-key { width: 230px; }
			.mwp-customers-table th.mwp-col-validations { width: 110px; }
			.mwp-customers-table th.mwp-col-activity { width: 140px; }
			.mwp-customers-table th.mwp-col-actions { width: 130px; text-align: right; }

			.mwp-customers-table td {
				padding: 14px 16px;
				vertical-align: middle;
				border-bottom: 1px solid var(--mwp-color-border-subtle);
				font-size: 13px;
			}

			.mwp-customers-table tr:last-child td {
				border-bottom: none;
			}

			.mwp-customers-table .mwp-cell-id {
				font-family: monospace;
				font-size: 13px;
				font-weight: 600;
			}

			.mwp-customer-link {
				font-size: 14px;
				font-weight: 600;
				text-decoration: none;
				color: var(--mwp-color-primary);
			}

			.mwp-customer-link:hover {
				text-decoration: underline;
				color: var(--mwp-color-primary-hover);
			}

			.mwp-customer-email {
				color: var(--mwp-color-text-muted);
				font-size: 12px;
				margin-top: 2px;
				overflow-wrap: anywhere;
			}

			.mwp-customer-notes {
				font-size: 11px;
				color: #475569;
				margin-top: 4px;
				font-style: italic;
			}

			.mwp-key-val {
				display: flex;
				align-items: center;
				gap: 8px;
				flex-wrap: wrap;
			}

			.mwp-key-code {
				font-size: 11px;
				padding: 2px 6px;
				background: #f1f5f9;
				border-radius: 4px;
				border: 1px solid #e2e8f0;
			}

			.mwp-hits-label {
				font-size: 11px;
				color: var(--mwp-color-text-muted);
			}

			.mwp-activity-val {
				display: flex;
				flex-direction: column;
				gap: 2px;
			}

			.mwp-activity-time {
				font-size: 12px;
			}

			.mwp-activity-ip {
				font-size: 11px;
				color: var(--mwp-color-text-muted);
				font-family: monospace;
			}

			.mwp-activity-never {
				color: #94a3b8;
				font-size: 12px;
			}

			.mwp-actions-group {
				display: flex;
				align-items: center;
				justify-content: flex-end;
				gap: 6px;
			}

			.mwp-cell-empty {
				padding: 28px !important;
				text-align: center;
				color: var(--mwp-color-text-muted);
			}

			/* Mobile and small viewport adaptation (<= 782px) */
			@media screen and (max-width: 782px) {
				.mwp-dossier-wrap {
					margin: 12px 12px 24px 0;
				}

				.mwp-table-responsive {
					border: none;
					background: transparent;
					box-shadow: none;
					overflow: visible;
				}

				.mwp-customers-table {
					min-width: 0 !important;
					display: block;
					background: transparent;
				}

				.mwp-customers-table thead {
					display: none !important;
				}

				.mwp-customers-table tbody {
					display: block;
				}

				.mwp-customers-table tr.mwp-dossier-row {
					display: block;
					background: var(--mwp-color-surface);
					border: 1px solid var(--mwp-color-border);
					border-radius: var(--mwp-radius-md);
					box-shadow: var(--mwp-shadow-card);
					margin-bottom: 16px;
					padding: 14px 16px;
				}

				.mwp-customers-table td {
					display: flex !important;
					align-items: center;
					justify-content: space-between;
					gap: 12px;
					padding: 9px 0 !important;
					border-bottom: 1px solid var(--mwp-color-border-subtle) !important;
					border-top: none !important;
					font-size: 13px;
					min-height: 28px;
				}

				.mwp-customers-table td::before {
					content: attr(data-colname);
					font-weight: 600;
					font-size: 11px;
					color: var(--mwp-color-text-muted);
					text-transform: uppercase;
					letter-spacing: 0.04em;
					flex-shrink: 0;
				}

				.mwp-customers-table td.mwp-cell-identity {
					align-items: flex-start;
				}

				.mwp-customers-table td.mwp-cell-identity .mwp-identity-val {
					text-align: right;
				}

				.mwp-customers-table td.mwp-cell-actions {
					border-bottom: none !important;
					padding-top: 14px !important;
					padding-bottom: 0 !important;
					justify-content: flex-end;
				}

				.mwp-customers-table td.mwp-cell-actions::before {
					display: none !important;
				}

				.mwp-customers-table td.mwp-cell-actions .mwp-actions-group {
					width: 100%;
					justify-content: flex-end;
					gap: 8px;
				}

				.mwp-customers-table td.mwp-cell-actions .button {
					min-height: 36px;
					display: inline-flex;
					align-items: center;
					justify-content: center;
					padding: 0 14px;
				}

				.mwp-customers-table td.mwp-cell-empty {
					display: block !important;
					background: var(--mwp-color-surface);
					border: 1px solid var(--mwp-color-border);
					border-radius: var(--mwp-radius-md);
					padding: 24px 16px !important;
				}

				.mwp-customers-table td.mwp-cell-empty::before {
					display: none !important;
				}
			}

			/* Subtle Modern Looking Glass UI Buttons - Baseline Theme Contract */
			.mwp-dossier-wrap input[type="submit"],
			.mwp-dossier-wrap .button-primary,
			.mwp-dossier-wrap .mwp-submit-button,
			.mwp-dossier-wrap .mwp-btn-primary,
			.mwp-dossier-wrap button.button-primary {
				display: inline-flex !important;
				align-items: center !important;
				justify-content: center !important;
				gap: 8px !important;
				min-height: 44px !important;
				padding: 10px 24px !important;
				font-family: inherit !important;
				font-size: 14px !important;
				font-weight: 600 !important;
				line-height: 1.2 !important;
				text-decoration: none !important;
				border-radius: 9999px !important;
				backdrop-filter: blur(16px) saturate(180%) !important;
				-webkit-backdrop-filter: blur(16px) saturate(180%) !important;
				cursor: pointer !important;
				user-select: none !important;
				transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
				background: linear-gradient(135deg, #15868F 0%, #11727a 100%) !important;
				color: #FFFFFF !important;
				border: 1px solid rgba(255, 255, 255, 0.32) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.45), 0 4px 16px -2px rgba(21, 134, 143, 0.4), 0 0 12px 0 rgba(21, 134, 143, 0.2) !important;
			}

			.mwp-dossier-wrap input[type="submit"]:hover,
			.mwp-dossier-wrap .button-primary:hover,
			.mwp-dossier-wrap .mwp-submit-button:hover,
			.mwp-dossier-wrap .mwp-btn-primary:hover,
			.mwp-dossier-wrap button.button-primary:hover {
				background: linear-gradient(135deg, #17949e 0%, #136E75 100%) !important;
				color: #FFFFFF !important;
				border-color: rgba(255, 255, 255, 0.55);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.65), 0 8px 24px -2px rgba(21, 134, 143, 0.5), 0 0 20px 0 rgba(21, 134, 143, 0.3) !important;
				transform: translateY(-1.5px) !important;
			}

			.mwp-dossier-wrap input[type="submit"]:active,
			.mwp-dossier-wrap .button-primary:active,
			.mwp-dossier-wrap .mwp-submit-button:active,
			.mwp-dossier-wrap .mwp-btn-primary:active,
			.mwp-dossier-wrap button.button-primary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.25), 0 2px 8px -1px rgba(21, 134, 143, 0.4) !important;
			}

			.mwp-dossier-wrap .button-secondary,
			.mwp-dossier-wrap button.button-secondary {
				display: inline-flex !important;
				align-items: center !important;
				justify-content: center !important;
				gap: 8px !important;
				min-height: 44px !important;
				padding: 10px 20px !important;
				font-family: inherit !important;
				font-size: 13px !important;
				font-weight: 500 !important;
				line-height: 1.2 !important;
				text-decoration: none !important;
				border-radius: 9999px !important;
				backdrop-filter: blur(12px) !important;
				-webkit-backdrop-filter: blur(12px) !important;
				cursor: pointer !important;
				user-select: none !important;
				transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
				border: 1px solid rgba(0, 0, 0, 0.12) !important;
				color: #171717 !important;
				background: rgba(0, 0, 0, 0.02) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.8) !important;
			}

			.mwp-dossier-wrap .button-secondary:hover,
			.mwp-dossier-wrap button.button-secondary:hover {
				border-color: rgba(0, 0, 0, 0.22) !important;
				color: #000000 !important;
				background: rgba(0, 0, 0, 0.06) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 1), 0 4px 16px rgba(0, 0, 0, 0.06) !important;
				transform: translateY(-1.5px) !important;
			}

			.mwp-dossier-wrap .button-secondary:active,
			.mwp-dossier-wrap button.button-secondary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 8px -1px rgba(0, 0, 0, 0.06) !important;
			}

			:root[data-theme="dark"] .mwp-dossier-wrap input[type="submit"],
			:root[data-theme="dark"] .mwp-dossier-wrap .button-primary,
			:root[data-theme="dark"] .mwp-dossier-wrap .mwp-submit-button,
			:root[data-theme="dark"] .mwp-dossier-wrap .mwp-btn-primary,
			:root[data-theme="dark"] .mwp-dossier-wrap button.button-primary {
				background: linear-gradient(135deg, #15868F 0%, #0e5b61 100%) !important;
				color: #ffffff !important;
				border: 1px solid rgba(255, 255, 255, 0.35) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.45), 0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 0 16px 0 rgba(21, 134, 143, 0.3);
			}

			:root[data-theme="dark"] .mwp-dossier-wrap input[type="submit"]:hover,
			:root[data-theme="dark"] .mwp-dossier-wrap .button-primary:hover,
			:root[data-theme="dark"] .mwp-dossier-wrap .mwp-submit-button:hover,
			:root[data-theme="dark"] .mwp-dossier-wrap .mwp-btn-primary:hover,
			:root[data-theme="dark"] .mwp-dossier-wrap button.button-primary:hover {
				background: linear-gradient(135deg, #1898a2 0%, #15868F 100%) !important;
				color: #ffffff !important;
				border-color: rgba(255, 255, 255, 0.6);
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.7), 0 8px 28px -2px rgba(0, 0, 0, 0.45), 0 0 24px 0 rgba(21, 134, 143, 0.45);
				transform: translateY(-1.5px) !important;
			}

			:root[data-theme="dark"] .mwp-dossier-wrap input[type="submit"]:active,
			:root[data-theme="dark"] .mwp-dossier-wrap .button-primary:active,
			:root[data-theme="dark"] .mwp-dossier-wrap .mwp-submit-button:active,
			:root[data-theme="dark"] .mwp-dossier-wrap .mwp-btn-primary:active,
			:root[data-theme="dark"] .mwp-dossier-wrap button.button-primary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.2), 0 2px 8px -1px rgba(0, 0, 0, 0.4);
			}

			:root[data-theme="dark"] .mwp-dossier-wrap .button-secondary,
			:root[data-theme="dark"] .mwp-dossier-wrap button.button-secondary {
				border: 1px solid rgba(255, 255, 255, 0.16) !important;
				color: rgba(255, 255, 255, 0.92) !important;
				background: rgba(255, 255, 255, 0.03) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.12) !important;
			}

			:root[data-theme="dark"] .mwp-dossier-wrap .button-secondary:hover,
			:root[data-theme="dark"] .mwp-dossier-wrap button.button-secondary:hover {
				border-color: rgba(255, 255, 255, 0.35) !important;
				color: #ffffff !important;
				background: rgba(255, 255, 255, 0.09) !important;
				box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.25), 0 4px 16px rgba(0, 0, 0, 0.25) !important;
				transform: translateY(-1.5px) !important;
			}

			:root[data-theme="dark"] .mwp-dossier-wrap .button-secondary:active,
			:root[data-theme="dark"] .mwp-dossier-wrap button.button-secondary:active {
				transform: translateY(0) scale(0.98) !important;
				box-shadow: inset 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 8px -1px rgba(0, 0, 0, 0.06) !important;
			}

			/* WCAG 2.2 AA visible focus indicators */
			.mwp-dossier-wrap input:focus-visible,
			.mwp-dossier-wrap select:focus-visible,
			.mwp-dossier-wrap textarea:focus-visible,
			.mwp-dossier-wrap button:focus-visible,
			.mwp-dossier-wrap a:focus-visible {
				outline: 2px solid #2563eb !important;
				outline-offset: 2px !important;
			}
		</style>
		<?php
	}
}

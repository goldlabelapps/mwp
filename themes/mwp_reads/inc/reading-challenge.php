<?php
/**
 * 2026 Reading Challenge Component
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Render the 2026 Reading Challenge sidebar panel.
 */
function mwp_reads_reading_challenge_html(): string
{
    ob_start();
    ?>
      <section class="reads-panel">
        <h2 class="reads-section-title">2026 Reading Challenge</h2>
        <div class="reads-challenge">
          <div class="reads-challenge__badge" aria-hidden="true">
            <span class="reads-challenge__year">2026</span>
            <span class="reads-challenge__sub">Reads</span>
          </div>
          <div>
            <p style="margin:0;font-size:0.875rem;"><strong>14 of 24 books</strong> read this year</p>
            <div class="reads-progress" role="progressbar" aria-valuenow="58" aria-valuemin="0" aria-valuemax="100" aria-label="Reading challenge progress">
              <div class="reads-progress__bar" style="width:58%"></div>
            </div>
            <p style="margin:0;font-size:0.75rem;color:#59524C;">2 books ahead of schedule</p>
          </div>
        </div>
      </section>
    <?php
    return (string) ob_get_clean();
}

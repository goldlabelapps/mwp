<?php
/**
 * Reader Poll Component
 *
 * @package mwp_reads
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Render the Reader Poll sidebar panel.
 */
function mwp_reads_reader_poll_html(): string
{
    ob_start();
    ?>
      <section class="reads-panel reads-panel--cream">
        <h2 class="reads-section-title">Reader Poll</h2>
        <p style="font-size:0.875rem;margin:0 0 0.65rem;"><strong>Which Modern Publishing book are you reading next?</strong></p>
        <ul class="reads-shelf-list">
          <li><span>Why Not to Work with Vibe Coders</span><span class="reads-shelf-count">38%</span></li>
          <li><span>Modern WordPress</span><span class="reads-shelf-count">26%</span></li>
          <li><span>Open Banking</span><span class="reads-shelf-count">19%</span></li>
          <li><span>Google Antigravity</span><span class="reads-shelf-count">11%</span></li>
          <li><span>Dementia for People Who Don't Have It</span><span class="reads-shelf-count">6%</span></li>
        </ul>
      </section>
    <?php
    return (string) ob_get_clean();
}

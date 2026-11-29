/**
 * Modern WordPress Share Suite - Front-End Controller
 *
 * Implements accessible Action Dialog modal lifecycle, Web Share API triggers,
 * clipboard copy feedback with screen-reader announcements, and keyboard focus trap.
 */

(function () {
  'use strict';

  let lastActiveElement = null;

  function initShare() {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    const dialog = document.getElementById('mwp-share-dialog');
    const copyInput = document.getElementById('mwp-share-copy-input');
    const copyBtn = document.getElementById('mwp-share-copy-btn');
    const copyAnnouncement = document.getElementById('mwp-share-copy-announcement');
    const qrDrawer = document.getElementById('mwp-share-qr-drawer');

    // 1. Bind all inline share trigger buttons
    document.querySelectorAll('.mwp-share-trigger-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const container = btn.closest('.mwp-share-container');
        const url = container ? container.getAttribute('data-url') : window.location.href;
        const title = container ? container.getAttribute('data-title') : document.title;
        openDialog(btn, url, title);
      });
    });

    // 2. Bind inline quick copy buttons
    document.querySelectorAll('.mwp-share-quick-copy-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = btn.getAttribute('data-url') || window.location.href;
        copyToClipboard(url, btn);
      });
    });

    // 3. Modal close handlers
    if (modalRoot) {
      const closeBtn = modalRoot.querySelector('.mwp-action-dialog-close-btn');
      const dismissBtn = modalRoot.querySelector('.mwp-action-dialog-dismiss-btn');
      const backdrop = modalRoot.querySelector('.mwp-action-dialog-backdrop');

      if (closeBtn) closeBtn.addEventListener('click', closeDialog);
      if (dismissBtn) dismissBtn.addEventListener('click', closeDialog);
      if (backdrop) backdrop.addEventListener('click', closeDialog);

      // Keyboard escape and focus trapping
      document.addEventListener('keydown', (e) => {
        if (!isDialogOpen()) return;

        if (e.key === 'Escape' || e.key === 'Esc') {
          e.preventDefault();
          closeDialog();
          return;
        }

        if (e.key === 'Tab') {
          trapFocus(e, dialog);
        }
      });
    }

    // 4. Modal copy button
    if (copyBtn && copyInput) {
      copyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        copyToClipboard(copyInput.value, copyBtn);
      });
    }

    // 5. Action channel handlers (native share and QR code)
    if (modalRoot) {
      modalRoot.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        if (!actionBtn) return;

        const action = actionBtn.getAttribute('data-action');
        if (action === 'native') {
          e.preventDefault();
          triggerNativeShare();
        } else if (action === 'qr') {
          e.preventDefault();
          toggleQrCode();
        }
      });
    }
  }

  function isDialogOpen() {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    return modalRoot && modalRoot.style.display !== 'none';
  }

  function openDialog(triggerElement, url, title) {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    const copyInput = document.getElementById('mwp-share-copy-input');
    const dialogTitle = document.getElementById('mwp-share-dialog-title');

    if (!modalRoot) return;

    lastActiveElement = triggerElement || document.activeElement;

    // Update dynamic URL and title if supplied
    if (url && copyInput) {
      copyInput.value = url;
    }

    // Update outbound social links dynamically if necessary
    if (url) {
      const encodedUrl = encodeURIComponent(url);
      const encodedTitle = encodeURIComponent(title || document.title);

      modalRoot.querySelectorAll('a.mwp-share-channel-btn').forEach((link) => {
        let href = link.getAttribute('href');
        if (href) {
          href = href.replace(/url=[^&]*/, 'url=' + encodedUrl);
          href = href.replace(/u=[^&]*/, 'u=' + encodedUrl);
          href = href.replace(/text=[^&]*/, 'text=' + encodedTitle + '%20' + encodedUrl);
          link.setAttribute('href', href);
        }
      });
    }

    modalRoot.style.display = 'flex';
    modalRoot.setAttribute('aria-hidden', 'false');
    document.body.classList.add('mwp-action-dialog-open');

    if (triggerElement) {
      triggerElement.setAttribute('aria-expanded', 'true');
    }

    // Set initial focus inside dialog
    const firstFocusable = getFocusableElements(modalRoot)[0];
    if (firstFocusable) {
      firstFocusable.focus();
    }
  }

  function closeDialog() {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    if (!modalRoot) return;

    modalRoot.style.display = 'none';
    modalRoot.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('mwp-action-dialog-open');

    // Hide QR drawer on close
    const qrDrawer = document.getElementById('mwp-share-qr-drawer');
    if (qrDrawer) {
      qrDrawer.style.display = 'none';
      qrDrawer.setAttribute('aria-hidden', 'true');
    }

    // Restore focus
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.setAttribute('aria-expanded', 'false');
      lastActiveElement.focus();
    }
  }

  function trapFocus(e, container) {
    if (!container) return;
    const focusables = getFocusableElements(container);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function copyToClipboard(text, triggerButton) {
    if (!text) return;

    const performFeedback = () => {
      if (triggerButton) {
        triggerButton.classList.add('copied');
        const textSpan = triggerButton.querySelector('.mwp-share-copy-btn-text');
        if (textSpan) {
          const original = textSpan.textContent;
          textSpan.textContent = 'Copied!';
          setTimeout(() => {
            textSpan.textContent = original;
            triggerButton.classList.remove('copied');
          }, 2000);
        } else {
          setTimeout(() => {
            triggerButton.classList.remove('copied');
          }, 2000);
        }
      }

      const announcement = document.getElementById('mwp-share-copy-announcement');
      if (announcement) {
        announcement.textContent = 'Link copied to clipboard';
        setTimeout(() => {
          announcement.textContent = '';
        }, 3000);
      }
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(performFeedback)
        .catch(() => fallbackCopy(text, performFeedback));
    } else {
      fallbackCopy(text, performFeedback);
    }
  }

  function fallbackCopy(text, callback) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      if (typeof callback === 'function') callback();
    } catch (err) {
      console.warn('Modern WordPress Share: Copy command failed', err);
    }
    document.body.removeChild(textarea);
  }

  function triggerNativeShare() {
    const copyInput = document.getElementById('mwp-share-copy-input');
    const url = copyInput ? copyInput.value : window.location.href;
    const title = document.title;

    if (navigator.share) {
      navigator
        .share({
          title: title,
          url: url,
        })
        .then(() => closeDialog())
        .catch((err) => {
          if (err.name !== 'AbortError') {
            console.warn('Modern WordPress Share: Native share aborted or failed', err);
          }
        });
    } else {
      const copyBtn = document.getElementById('mwp-share-copy-btn');
      copyToClipboard(url, copyBtn);
    }
  }

  function toggleQrCode() {
    const qrDrawer = document.getElementById('mwp-share-qr-drawer');
    if (!qrDrawer) return;

    const isHidden = qrDrawer.style.display === 'none' || qrDrawer.getAttribute('aria-hidden') === 'true';
    if (isHidden) {
      qrDrawer.style.display = 'block';
      qrDrawer.setAttribute('aria-hidden', 'false');
      qrDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      qrDrawer.style.display = 'none';
      qrDrawer.setAttribute('aria-hidden', 'true');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShare);
  } else {
    initShare();
  }
})();

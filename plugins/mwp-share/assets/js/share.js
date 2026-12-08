/**
 * Modern WordPress Share Suite - Front-End Controller
 *
 * Implements accessible Action Dialog modal lifecycle, Web Share API triggers,
 * clipboard copy feedback with screen-reader announcements, and keyboard focus trap.
 */

(function () {
  'use strict';

  let lastActiveElement = null;
  let currentSendContext = { bookId: 0, url: '', title: '' };

  function initShare() {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    const dialog = document.getElementById('mwp-share-dialog');
    const copyInput = document.getElementById('mwp-share-copy-input');
    const copyBtn = document.getElementById('mwp-share-copy-btn');
    const copyAnnouncement = document.getElementById('mwp-share-copy-announcement');
    const qrDrawer = document.getElementById('mwp-share-qr-drawer');
    const sendForm = document.getElementById('mwp-share-send-form');

    // 1. Bind all inline share and send trigger buttons
    document.querySelectorAll('.mwp-share-trigger-btn, [data-mwp-share-trigger]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const container = btn.closest('.mwp-share-container');
        const url = (container ? container.getAttribute('data-url') : btn.getAttribute('data-url')) || window.location.href;
        const title = (container ? container.getAttribute('data-title') : btn.getAttribute('data-title')) || document.title;
        const description = (container ? container.getAttribute('data-description') : btn.getAttribute('data-description')) || '';
        const image = (container ? container.getAttribute('data-image') : btn.getAttribute('data-image')) || '';
        const mode = btn.getAttribute('data-share-mode') || 'share';
        const bookId = parseInt(btn.getAttribute('data-book-id') || '0', 10) || 0;
        const pdfSize = parseInt(btn.getAttribute('data-pdf-size') || '0', 10) || 0;
        const pdfFilename = btn.getAttribute('data-pdf-filename') || '';
        const pdfSizeLabel = btn.getAttribute('data-pdf-size-label') || '';
        const pdfTooLarge = btn.getAttribute('data-pdf-too-large') === '1';

        openDialog(btn, url, title, description, image, {
          mode,
          bookId,
          pdfSize,
          pdfFilename,
          pdfSizeLabel,
          pdfTooLarge,
        });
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

    // 6. Send mode form submission
    if (sendForm) {
      sendForm.addEventListener('submit', handleSendSubmit);
    }
  }

  function isDialogOpen() {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    return modalRoot && modalRoot.style.display !== 'none';
  }

  function getMetaContent(selectors) {
    for (let i = 0; i < selectors.length; i += 1) {
      const el = document.querySelector(selectors[i]);
      if (el) {
        const content = (el.getAttribute('content') || '').trim();
        if (content) return content;
      }
    }
    return '';
  }

  function extractDomain(url) {
    try {
      return new URL(url, window.location.origin).hostname.replace(/^www\./i, '');
    } catch {
      return window.location.hostname.replace(/^www\./i, '');
    }
  }

  function updatePreviewCard(url, title, description, image) {
    const mediaEl = document.getElementById('mwp-share-preview-media');
    const imgEl = document.getElementById('mwp-share-preview-image');
    const domainEl = document.getElementById('mwp-share-preview-domain');
    const titleEl = document.getElementById('mwp-share-preview-title');
    const descEl = document.getElementById('mwp-share-preview-description');

    const resolvedUrl = url || window.location.href;
    const resolvedTitle =
      (title && title.trim()) ||
      getMetaContent(['meta[property="og:title"]', 'meta[name="twitter:title"]']) ||
      document.title;
    const resolvedDescription =
      (description && description.trim()) ||
      getMetaContent([
        'meta[property="og:description"]',
        'meta[name="twitter:description"]',
        'meta[name="description"]',
      ]);
    const resolvedImage =
      (image && image.trim()) ||
      getMetaContent(['meta[property="og:image"]', 'meta[name="twitter:image"]']);

    if (domainEl) {
      domainEl.textContent = extractDomain(resolvedUrl);
    }

    if (titleEl) {
      titleEl.textContent = resolvedTitle;
    }

    if (descEl) {
      descEl.textContent = resolvedDescription;
      descEl.style.display = resolvedDescription ? '' : 'none';
    }

    if (mediaEl && imgEl) {
      if (resolvedImage) {
        imgEl.onerror = () => {
          mediaEl.style.display = 'none';
        };
        imgEl.onload = () => {
          mediaEl.style.display = '';
        };
        imgEl.src = resolvedImage;
        imgEl.alt = resolvedTitle;
        mediaEl.style.display = '';
      } else {
        imgEl.removeAttribute('src');
        mediaEl.style.display = 'none';
      }
    }
  }

  function openDialog(triggerElement, url, title, description, image, options = {}) {
    const modalRoot = document.getElementById('mwp-share-modal-root');
    const copyInput = document.getElementById('mwp-share-copy-input');
    const dialogTitleEl = document.getElementById('mwp-share-dialog-title');
    const sendPanel = document.getElementById('mwp-share-send-panel');
    const sendEmailInput = document.getElementById('mwp-share-send-email');
    const sendAttachRow = document.getElementById('mwp-share-send-attach-row');
    const sendAttachInput = document.getElementById('mwp-share-send-attach');
    const sendAttachText = document.getElementById('mwp-share-send-attach-text');
    const sendStatus = document.getElementById('mwp-share-send-status');

    if (!modalRoot) return;

    const mode = options.mode === 'send' ? 'send' : 'share';
    lastActiveElement = triggerElement || document.activeElement;
    currentSendContext = {
      bookId: options.bookId || 0,
      url: url || window.location.href,
      title: title || document.title,
    };

    modalRoot.setAttribute('data-mode', mode);
    if (dialogTitleEl) {
      dialogTitleEl.textContent = mode === 'send' ? 'Send' : 'Share';
    }

    if (sendPanel) {
      sendPanel.style.display = mode === 'send' ? 'block' : 'none';
      sendPanel.setAttribute('aria-hidden', mode === 'send' ? 'false' : 'true');
    }

    if (sendStatus) {
      sendStatus.textContent = '';
      sendStatus.className = 'mwp-share-send-status';
    }

    if (sendAttachRow && sendAttachInput && sendAttachText) {
      const hasPdf = mode === 'send' && ((options.pdfSize || 0) > 0 || Boolean(options.pdfSizeLabel));
      if (hasPdf) {
        sendAttachRow.style.display = '';
        sendAttachInput.checked = false;
        if (options.pdfTooLarge) {
          sendAttachInput.disabled = true;
          sendAttachRow.classList.add('is-too-large');
          sendAttachText.textContent =
            (options.pdfFilename ? options.pdfFilename + ' is too large' : 'PDF too large') +
            ' to attach (' + options.pdfSizeLabel + ' — link included instead)';
        } else {
          sendAttachInput.disabled = false;
          sendAttachRow.classList.remove('is-too-large');
          sendAttachText.textContent =
            'Attach ' + (options.pdfFilename || 'PDF') + ' (' + options.pdfSizeLabel + ')';
        }
      } else {
        sendAttachRow.style.display = 'none';
        sendAttachInput.checked = false;
        sendAttachInput.disabled = false;
        sendAttachRow.classList.remove('is-too-large');
      }
    }

    // Update dynamic URL and title if supplied
    if (url && copyInput) {
      copyInput.value = url;
    }

    updatePreviewCard(url, title, description, image);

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
    if (mode === 'send' && sendEmailInput) {
      sendEmailInput.focus();
    } else {
      const firstFocusable = getFocusableElements(modalRoot)[0];
      if (firstFocusable) {
        firstFocusable.focus();
      }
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

  async function handleSendSubmit(e) {
    e.preventDefault();

    const emailInput = document.getElementById('mwp-share-send-email');
    const attachInput = document.getElementById('mwp-share-send-attach');
    const submitBtn = document.getElementById('mwp-share-send-submit');
    const submitText = submitBtn ? submitBtn.querySelector('.mwp-share-send-submit-text') : null;
    const statusEl = document.getElementById('mwp-share-send-status');

    if (!emailInput || !statusEl) return;

    const email = emailInput.value.trim();
    if (!email || !emailInput.checkValidity()) {
      statusEl.textContent = 'Please enter a valid email address.';
      statusEl.className = 'mwp-share-send-status is-error';
      emailInput.focus();
      return;
    }

    const config = window.mwpShareConfig || {};
    const endpoint = config.sendEndpoint || '/wp-json/mwp-share/v1/send';
    const headers = { 'Content-Type': 'application/json' };
    if (config.nonce) {
      headers['X-WP-Nonce'] = config.nonce;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitText) submitText.textContent = 'Sending…';
    statusEl.textContent = '';
    statusEl.className = 'mwp-share-send-status';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          email,
          book_id: currentSendContext.bookId || 0,
          url: currentSendContext.url || window.location.href,
          title: currentSendContext.title || document.title,
          attach_pdf: Boolean(attachInput && !attachInput.disabled && attachInput.checked),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        const errorMsg = (data && data.message) || 'Unable to send email. Please try again.';
        statusEl.textContent = errorMsg;
        statusEl.className = 'mwp-share-send-status is-error';
        return;
      }

      statusEl.textContent = data.message || 'Sent!';
      statusEl.className = 'mwp-share-send-status is-success';
      emailInput.value = '';
      if (attachInput) attachInput.checked = false;
    } catch (err) {
      statusEl.textContent = 'Network error while sending email.';
      statusEl.className = 'mwp-share-send-status is-error';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) submitText.textContent = 'Send';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShare);
  } else {
    initShare();
  }
})();

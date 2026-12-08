/**
 * MWP Reader frontend script.
 *
 * Opens a full-screen <dialog> over the active page and renders the
 * book metadata placeholder card centred in the viewport.
 */

(function () {
	'use strict';

	const config = window.mwpReaderConfig || {};
	const dialog = document.getElementById('mwp-reader-dialog');
	const viewportEl = document.getElementById('mwp-reader-viewport');
	const closeBtn = document.getElementById('mwp-reader-close');
	if (!dialog || !viewportEl || !closeBtn) {
		return;
	}

	let lastTrigger = null;
	let previousHtmlOverflow = '';
	let currentLoadToken = 0;
	let activeSharePanel = null;

	function parseBookMeta(trigger) {
		const fallback = {
			id: trigger.getAttribute('data-book-id') || '',
			slug: trigger.getAttribute('data-book-slug') || '',
			title: trigger.getAttribute('data-book-title') || 'Book Reader',
			subtitle: '',
			author: trigger.getAttribute('data-book-author') || '',
			publisher: '',
			language: '',
			version: '',
			year: '',
			status: '',
			icon: '',
			cover: '',
			ogImage: '',
			pdfUrl: trigger.getAttribute('data-pdf-url') || '',
			epubUrl: trigger.getAttribute('data-epub-url') || '',
		};

		const raw = trigger.getAttribute('data-book-meta');
		if (!raw) {
			return fallback;
		}

		try {
			const parsed = JSON.parse(raw);
			return Object.assign(fallback, parsed && typeof parsed === 'object' ? parsed : {});
		} catch (_e) {
			return fallback;
		}
	}

	function createMediaFigure(labelText, src, altText, modifierClass) {
		const figure = document.createElement('figure');
		figure.className = `mwp-reader-card-media ${modifierClass}`;

		if (src) {
			const img = document.createElement('img');
			img.className = 'mwp-reader-card-media-img';
			img.src = src;
			img.alt = altText;
			img.loading = 'eager';
			figure.appendChild(img);
		} else {
			const empty = document.createElement('div');
			empty.className = 'mwp-reader-card-media-empty';
			empty.textContent = `No ${labelText.toLowerCase()}`;
			figure.appendChild(empty);
		}

		return figure;
	}

	function getDomainFromUrl(url) {
		if (!url) {
			return window.location.host || '';
		}
		try {
			return new URL(url, window.location.origin).host;
		} catch (_e) {
			return window.location.host || '';
		}
	}

	function createTwitterCard(meta) {
		const figure = document.createElement('figure');
		figure.className = 'mwp-reader-card-media mwp-reader-card-media--og';

		const card = document.createElement('div');
		card.className = 'mwp-reader-twitter-card';

		if (meta.ogImage) {
			const img = document.createElement('img');
			img.className = 'mwp-reader-twitter-card-img';
			img.src = meta.ogImage;
			img.alt = `${meta.title || 'Book'} share image`;
			img.loading = 'eager';
			card.appendChild(img);
		} else {
			const empty = document.createElement('div');
			empty.className = 'mwp-reader-card-media-empty';
			empty.textContent = 'No share image';
			card.appendChild(empty);
		}

		const body = document.createElement('div');
		body.className = 'mwp-reader-twitter-card-body';

		const title = document.createElement('div');
		title.className = 'mwp-reader-twitter-card-title';
		title.textContent = meta.title || 'Untitled Book';
		body.appendChild(title);

		const descText = meta.description || meta.subtitle || '';
		if (descText) {
			const desc = document.createElement('div');
			desc.className = 'mwp-reader-twitter-card-desc';
			desc.textContent = descText;
			body.appendChild(desc);
		}

		card.appendChild(body);
		figure.appendChild(card);

		return figure;
	}

	function createSendRow(meta) {
		const section = document.createElement('section');
		section.className = 'mwp-reader-send-row';
		section.setAttribute('aria-label', 'Send book by email');

		const form = document.createElement('form');
		form.className = 'mwp-reader-send-form';
		form.noValidate = true;

		const inputRow = document.createElement('div');
		inputRow.className = 'mwp-reader-send-input-row';

		const emailInput = document.createElement('input');
		emailInput.type = 'email';
		emailInput.name = 'email';
		emailInput.required = true;
		emailInput.autocomplete = 'email';
		emailInput.placeholder = 'Recipient email address';
		emailInput.className = 'mwp-reader-send-input';
		emailInput.setAttribute('aria-label', 'Recipient email address');

		const submitBtn = document.createElement('button');
		submitBtn.type = 'submit';
		submitBtn.className = 'mwp-reader-send-submit';
		submitBtn.innerHTML =
			'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
			'<line x1="22" y1="2" x2="11" y2="13"></line>' +
			'<polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>' +
			'</svg>' +
			'<span>Send</span>';

		inputRow.appendChild(emailInput);
		inputRow.appendChild(submitBtn);
		form.appendChild(inputRow);

		let attachInput = null;
		const hasPdf = (meta.pdfSize || 0) > 0 || Boolean(meta.pdfSizeLabel);
		if (hasPdf) {
			const attachRow = document.createElement('div');
			attachRow.className = 'mwp-reader-send-attach-row' + (meta.pdfTooLarge ? ' is-too-large' : '');

			const label = document.createElement('label');
			label.className = 'mwp-reader-send-checkbox-label';

			attachInput = document.createElement('input');
			attachInput.type = 'checkbox';
			attachInput.name = 'attach_pdf';
			attachInput.value = '1';
			attachInput.className = 'mwp-reader-send-checkbox';
			if (meta.pdfTooLarge) {
				attachInput.disabled = true;
			}

			const fileLabel = meta.pdfFilename || 'PDF';
			const text = document.createElement('span');
			text.textContent = meta.pdfTooLarge
				? `${fileLabel} is too large to attach (${meta.pdfSizeLabel} — link included instead)`
				: `Attach ${fileLabel} (${meta.pdfSizeLabel})`;

			label.appendChild(attachInput);
			label.appendChild(text);
			attachRow.appendChild(label);
			form.appendChild(attachRow);
		}

		const statusEl = document.createElement('div');
		statusEl.className = 'mwp-reader-send-status';
		statusEl.setAttribute('role', 'status');
		statusEl.setAttribute('aria-live', 'polite');
		form.appendChild(statusEl);

		form.addEventListener('submit', async (e) => {
			e.preventDefault();
			const email = emailInput.value.trim();
			if (!email || !emailInput.checkValidity()) {
				statusEl.textContent = 'Please enter a valid email address.';
				statusEl.className = 'mwp-reader-send-status is-error';
				emailInput.focus();
				return;
			}

			const shareConfig = window.mwpShareConfig || {};
			const endpoint = shareConfig.sendEndpoint || '/wp-json/mwp-share/v1/send';
			const headers = { 'Content-Type': 'application/json' };
			if (shareConfig.nonce) {
				headers['X-WP-Nonce'] = shareConfig.nonce;
			}

			submitBtn.disabled = true;
			const submitLabel = submitBtn.querySelector('span');
			if (submitLabel) submitLabel.textContent = 'Sending…';
			statusEl.textContent = '';
			statusEl.className = 'mwp-reader-send-status';

			try {
				const response = await fetch(endpoint, {
					method: 'POST',
					headers,
					body: JSON.stringify({
						email,
						book_id: meta.id || 0,
						url: meta.permalink || window.location.href,
						title: meta.title || document.title,
						attach_pdf: Boolean(attachInput && !attachInput.disabled && attachInput.checked),
					}),
				});
				const data = await response.json().catch(() => ({}));
				if (!response.ok || !data.success) {
					statusEl.textContent = (data && data.message) || 'Unable to send email. Please try again.';
					statusEl.className = 'mwp-reader-send-status is-error';
					return;
				}
				statusEl.textContent = data.message || 'Sent!';
				statusEl.className = 'mwp-reader-send-status is-success';
				emailInput.value = '';
				if (attachInput) attachInput.checked = false;
			} catch {
				statusEl.textContent = 'Network error while sending email.';
				statusEl.className = 'mwp-reader-send-status is-error';
			} finally {
				submitBtn.disabled = false;
				const submitLabel = submitBtn.querySelector('span');
				if (submitLabel) submitLabel.textContent = 'Send';
			}
		});

		section.appendChild(form);
		return section;
	}

	function renderMetadataPlaceholder(meta) {
		const restoreCloseFocus = document.activeElement === closeBtn;
		if (activeSharePanel && window.MwpReaderShare && typeof window.MwpReaderShare.unmount === 'function') {
			window.MwpReaderShare.unmount(activeSharePanel);
		}
		activeSharePanel = null;
		viewportEl.innerHTML = '';

		const card = document.createElement('article');
		card.className = 'mwp-reader-placeholder-card';

		const top = document.createElement('div');
		top.className = 'mwp-reader-card-header';

		const iconWrap = document.createElement('div');
		iconWrap.className = 'mwp-reader-card-icon-wrap';
		if (meta.icon) {
			const iconImg = document.createElement('img');
			iconImg.className = 'mwp-reader-card-icon';
			iconImg.src = meta.icon;
			iconImg.alt = `${meta.title || 'Book'} icon`;
			iconWrap.appendChild(iconImg);
		} else {
			const iconEmpty = document.createElement('div');
			iconEmpty.className = 'mwp-reader-card-icon-empty';
			iconEmpty.textContent = 'No icon';
			iconWrap.appendChild(iconEmpty);
		}
		top.appendChild(iconWrap);

		const headingGroup = document.createElement('div');
		headingGroup.className = 'mwp-reader-card-heading';

		const h3 = document.createElement('h3');
		h3.className = 'mwp-reader-card-title';
		h3.textContent = meta.title || 'Untitled Book';
		headingGroup.appendChild(h3);

		if (meta.author) {
			const byline = document.createElement('p');
			byline.className = 'mwp-reader-card-author';
			byline.textContent = `By ${meta.author}`;
			headingGroup.appendChild(byline);
		}

		top.appendChild(headingGroup);
		top.appendChild(closeBtn);
		card.appendChild(top);

		card.appendChild(createSendRow(meta));

		const visuals = document.createElement('div');
		visuals.className = 'mwp-reader-card-visuals';
		visuals.appendChild(createTwitterCard(meta));

		const sharePanel = document.createElement('div');
		sharePanel.className = 'mwp-reader-share-panel';
		visuals.appendChild(sharePanel);
		card.appendChild(visuals);

		if (window.MwpReaderShare && typeof window.MwpReaderShare.mount === 'function') {
			activeSharePanel = sharePanel;
			window.MwpReaderShare.mount(sharePanel, {
				url: meta.permalink || window.location.href,
				title: meta.title || document.title || 'Book',
				description: meta.description || meta.subtitle || '',
			});
		}

		viewportEl.appendChild(card);
		if (restoreCloseFocus) {
			closeBtn.focus();
		}
	}

	async function fetchBookMeta(bookId, fallbackMeta, token) {
		if (!bookId || !config.restBase) {
			return;
		}
		try {
			const response = await fetch(`${config.restBase}${encodeURIComponent(bookId)}`, {
				credentials: 'same-origin',
			});
			if (!response.ok || token !== currentLoadToken) {
				return;
			}
			const remoteMeta = await response.json();
			if (token !== currentLoadToken || !remoteMeta || typeof remoteMeta !== 'object') {
				return;
			}
			renderMetadataPlaceholder(Object.assign({}, fallbackMeta, remoteMeta));
		} catch (_e) {
			// Keep the fallback trigger metadata if the REST request fails.
		}
	}

	function openDialog(trigger) {
		lastTrigger = trigger;
		currentLoadToken += 1;
		const token = currentLoadToken;
		const meta = parseBookMeta(trigger);

		renderMetadataPlaceholder(meta);
		viewportEl.scrollTop = 0;

		previousHtmlOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';

		if (typeof dialog.showModal === 'function') {
			if (!dialog.open) {
				dialog.showModal();
			}
		} else {
			dialog.setAttribute('open', '');
		}

		closeBtn.focus();
		fetchBookMeta(meta.id, meta, token);
	}

	function closeDialog() {
		currentLoadToken += 1;
		dialog.insertBefore(closeBtn, viewportEl);
		viewportEl.innerHTML = '';

		if (typeof dialog.close === 'function') {
			if (dialog.open) {
				dialog.close();
			}
		} else {
			dialog.removeAttribute('open');
		}

		document.documentElement.style.overflow = previousHtmlOverflow;
		if (lastTrigger && typeof lastTrigger.focus === 'function') {
			lastTrigger.focus();
		}
	}

	document.addEventListener('click', (event) => {
		const trigger = event.target.closest('.mwp-book-reader-trigger');
		if (!trigger) {
			return;
		}
		event.preventDefault();
		openDialog(trigger);
	});

	closeBtn.addEventListener('click', closeDialog);

	viewportEl.addEventListener('click', (event) => {
		if (event.target === viewportEl) {
			closeDialog();
		}
	});

	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		closeDialog();
	});
})();

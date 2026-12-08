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

		const domain = document.createElement('div');
		domain.className = 'mwp-reader-twitter-card-domain';
		domain.textContent = getDomainFromUrl(meta.permalink);
		body.appendChild(domain);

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

		const fields = [
			['Slug', meta.slug],
			['Post ID', meta.id ? String(meta.id) : ''],
			['Publisher', meta.publisher],
			['Language', meta.language],
			['Version', meta.version],
			['Year', meta.year],
			['Status', meta.status],
			['Chapters', meta.chapterCount ? String(meta.chapterCount) : ''],
		].filter(([, value]) => Boolean(value));

		if (fields.length > 0) {
			const details = document.createElement('details');
			details.className = 'mwp-reader-debug-accordion';

			const summary = document.createElement('summary');
			summary.className = 'mwp-reader-debug-summary';
			summary.innerHTML =
				'<span class="mwp-reader-debug-summary-label">' +
				'<svg class="mwp-reader-debug-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
				'<path d="m8 2 1.88 1.88"></path>' +
				'<path d="M14.12 3.88 16 2"></path>' +
				'<path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"></path>' +
				'<path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"></path>' +
				'<path d="M12 20v-9"></path>' +
				'<path d="M6.53 9C4.6 8.8 3 7.1 3 5"></path>' +
				'<path d="M6 13H2"></path>' +
				'<path d="M3 21c0-2.1 1.7-3.9 3.8-4"></path>' +
				'<path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"></path>' +
				'<path d="M22 13h-4"></path>' +
				'<path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"></path>' +
				'</svg>' +
				'<span>Debug</span>' +
				'</span>' +
				'<svg class="mwp-reader-debug-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
				'<polyline points="6 9 12 15 18 9"></polyline>' +
				'</svg>';
			details.appendChild(summary);

			const dl = document.createElement('dl');
			dl.className = 'mwp-reader-card-meta-list mwp-reader-debug-meta-list';
			fields.forEach(([label, value]) => {
				const item = document.createElement('div');
				item.className = 'mwp-reader-card-meta-item';

				const dt = document.createElement('dt');
				dt.textContent = label;
				const dd = document.createElement('dd');
				dd.textContent = value;

				item.appendChild(dt);
				item.appendChild(dd);
				dl.appendChild(item);
			});

			details.appendChild(dl);
			card.appendChild(details);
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

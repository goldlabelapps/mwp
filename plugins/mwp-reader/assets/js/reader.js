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

		const caption = document.createElement('figcaption');
		caption.className = 'mwp-reader-card-media-label';
		caption.textContent = labelText;
		figure.appendChild(caption);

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

	function renderMetadataPlaceholder(meta) {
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

		if (meta.subtitle) {
			const sub = document.createElement('p');
			sub.className = 'mwp-reader-card-subtitle';
			sub.textContent = meta.subtitle;
			headingGroup.appendChild(sub);
		}

		if (meta.author) {
			const byline = document.createElement('p');
			byline.className = 'mwp-reader-card-author';
			byline.textContent = `By ${meta.author}`;
			headingGroup.appendChild(byline);
		}

		top.appendChild(headingGroup);
		card.appendChild(top);

		const visuals = document.createElement('div');
		visuals.className = 'mwp-reader-card-visuals';
		visuals.appendChild(
			createMediaFigure('Cover Art', meta.cover, `${meta.title || 'Book'} cover art`, 'mwp-reader-card-media--cover')
		);
		visuals.appendChild(
			createMediaFigure('OG Image', meta.ogImage, `${meta.title || 'Book'} Open Graph image`, 'mwp-reader-card-media--og')
		);
		card.appendChild(visuals);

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

		const dl = document.createElement('dl');
		dl.className = 'mwp-reader-card-meta-list';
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

		const pdfItem = document.createElement('div');
		pdfItem.className = 'mwp-reader-card-meta-item';
		const pdfDt = document.createElement('dt');
		pdfDt.textContent = 'PDF';
		const pdfDd = document.createElement('dd');
		if (meta.pdfUrl) {
			const link = document.createElement('a');
			link.className = 'mwp-reader-card-meta-link';
			link.href = meta.pdfUrl;
			link.target = '_blank';
			link.rel = 'noopener noreferrer';
			link.textContent = '✓ Open PDF';
			pdfDd.appendChild(link);
		} else {
			pdfDd.textContent = 'Not attached';
		}
		pdfItem.appendChild(pdfDt);
		pdfItem.appendChild(pdfDd);
		dl.appendChild(pdfItem);

		card.appendChild(dl);
		viewportEl.appendChild(card);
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

/**
 * MWP Reader frontend script.
 *
 * Opens an instant full-screen <dialog> over the active page without
 * navigation or route changes, then asynchronously streams and renders
 * the book's Paperback Interior PDF using self-hosted PDF.js.
 */

(function () {
	'use strict';

	const config = window.mwpReaderConfig || {};
	const dialog = document.getElementById('mwp-reader-dialog');
	if (!dialog) {
		return;
	}

	const titleEl = document.getElementById('mwp-reader-title');
	const authorEl = document.getElementById('mwp-reader-author');
	const progressEl = document.getElementById('mwp-reader-progress');
	const viewportEl = document.getElementById('mwp-reader-viewport');
	const loadingEl = document.getElementById('mwp-reader-loading');
	const errorEl = document.getElementById('mwp-reader-error');
	const errorMsgEl = document.getElementById('mwp-reader-error-msg');
	const pagesEl = document.getElementById('mwp-reader-pages');
	const closeBtn = document.getElementById('mwp-reader-close');
	const zoomInBtn = document.getElementById('mwp-reader-zoom-in');
	const zoomOutBtn = document.getElementById('mwp-reader-zoom-out');
	const themeBtns = Array.from(dialog.querySelectorAll('.mwp-reader-theme-btn'));

	let pdfjsPromise = null;
	let currentPdfDoc = null;
	let currentLoadToken = 0;
	let currentScale = 1.25;
	let pageObserver = null;
	let lastTrigger = null;
	let previousHtmlOverflow = '';

	function setTheme(theme) {
		const valid = ['paper', 'sepia', 'night'].includes(theme) ? theme : 'paper';
		dialog.setAttribute('data-reader-theme', valid);
		themeBtns.forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.getAttribute('data-theme') === valid ? 'true' : 'false');
		});
	}

	function setProgress(current, total) {
		if (!progressEl) {
			return;
		}
		if (!config.showProgress || !total) {
			progressEl.textContent = '';
			return;
		}
		progressEl.textContent = `Page ${current} of ${total}`;
	}

	function resetReaderBody() {
		if (pageObserver) {
			pageObserver.disconnect();
			pageObserver = null;
		}
		if (currentPdfDoc) {
			try {
				currentPdfDoc.destroy();
			} catch (_e) {
				// Ignore cleanup errors.
			}
			currentPdfDoc = null;
		}
		pagesEl.innerHTML = '';
		setProgress(0, 0);
	}

	function showError(message) {
		loadingEl.hidden = true;
		errorMsgEl.textContent = message;
		errorEl.hidden = false;
	}

	async function loadPdfJs() {
		if (!pdfjsPromise) {
			pdfjsPromise = import(config.pdfjsUrl).then((mod) => {
				if (mod && mod.GlobalWorkerOptions && config.workerUrl) {
					mod.GlobalWorkerOptions.workerSrc = config.workerUrl;
				}
				return mod;
			});
		}
		return pdfjsPromise;
	}

	async function renderPageIntoSlot(pdfDoc, pageNum, slot, token) {
		if (token !== currentLoadToken || slot.dataset.rendered === '1') {
			return;
		}
		slot.dataset.rendered = '1';

		const page = await pdfDoc.getPage(pageNum);
		if (token !== currentLoadToken) {
			return;
		}

		const baseViewport = page.getViewport({ scale: 1 });
		const containerWidth = Math.max(280, Math.min(viewportEl.clientWidth - 32, 920));
		const fitScale = (containerWidth / baseViewport.width) * (currentScale / 1.25);
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const viewport = page.getViewport({ scale: fitScale });
		const renderViewport = page.getViewport({ scale: fitScale * dpr });

		slot.style.width = `${Math.floor(viewport.width)}px`;
		slot.style.height = `${Math.floor(viewport.height)}px`;

		const canvas = document.createElement('canvas');
		canvas.width = Math.floor(renderViewport.width);
		canvas.height = Math.floor(renderViewport.height);
		canvas.style.width = `${Math.floor(viewport.width)}px`;
		canvas.style.height = `${Math.floor(viewport.height)}px`;

		const ctx = canvas.getContext('2d', { alpha: false });
		slot.innerHTML = '';
		slot.appendChild(canvas);

		await page.render({
			canvasContext: ctx,
			viewport: renderViewport,
		}).promise;
	}

	async function openBookPdf(pdfUrl, token) {
		if (!pdfUrl) {
			showError('This book interior PDF is not attached yet.');
			return;
		}

		try {
			const pdfjs = await loadPdfJs();
			if (token !== currentLoadToken) {
				return;
			}

			const loadingTask = pdfjs.getDocument({
				url: pdfUrl,
				disableAutoFetch: false,
				disableStream: false,
			});

			const pdfDoc = await loadingTask.promise;
			if (token !== currentLoadToken) {
				pdfDoc.destroy();
				return;
			}

			currentPdfDoc = pdfDoc;
			const totalPages = pdfDoc.numPages;

			const firstPage = await pdfDoc.getPage(1);
			if (token !== currentLoadToken) {
				return;
			}

			const baseViewport = firstPage.getViewport({ scale: 1 });
			const containerWidth = Math.max(280, Math.min(viewportEl.clientWidth - 32, 920));
			const fitScale = (containerWidth / baseViewport.width) * (currentScale / 1.25);
			const estViewport = firstPage.getViewport({ scale: fitScale });

			loadingEl.hidden = true;
			errorEl.hidden = true;
			setProgress(1, totalPages);

			const fragment = document.createDocumentFragment();
			for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
				const slot = document.createElement('div');
				slot.className = 'mwp-reader-page';
				slot.dataset.pageNumber = String(pageNum);
				slot.style.width = `${Math.floor(estViewport.width)}px`;
				slot.style.height = `${Math.floor(estViewport.height)}px`;

				const label = document.createElement('span');
				label.className = 'mwp-reader-page-label';
				label.textContent = String(pageNum);
				slot.appendChild(label);

				fragment.appendChild(slot);
			}
			pagesEl.appendChild(fragment);

			pageObserver = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (!entry.isIntersecting) {
							return;
						}
						const pageNum = Number(entry.target.dataset.pageNumber || '1');
						setProgress(pageNum, totalPages);
						renderPageIntoSlot(pdfDoc, pageNum, entry.target, token).catch(() => {});
					});
				},
				{
					root: viewportEl,
					rootMargin: '400px 0px',
					threshold: 0.05,
				}
			);

			pagesEl.querySelectorAll('.mwp-reader-page').forEach((slot) => {
				pageObserver.observe(slot);
			});
		} catch (err) {
			if (token !== currentLoadToken) {
				return;
			}
			showError('Unable to load the book interior PDF.');
			if (window.console && typeof window.console.error === 'function') {
				window.console.error('[MWP Reader]', err);
			}
		}
	}

	function openDialog(trigger) {
		lastTrigger = trigger;
		currentLoadToken += 1;
		const token = currentLoadToken;

		const title = trigger.getAttribute('data-book-title') || 'Book Reader';
		const author = trigger.getAttribute('data-book-author') || '';
		const pdfUrl = trigger.getAttribute('data-pdf-url') || '';

		titleEl.textContent = title;
		authorEl.textContent = author;
		authorEl.hidden = !author;

		resetReaderBody();
		errorEl.hidden = true;
		loadingEl.hidden = false;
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
		openBookPdf(pdfUrl, token);
	}

	function closeDialog() {
		currentLoadToken += 1;
		resetReaderBody();
		loadingEl.hidden = true;
		errorEl.hidden = true;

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

	function rerenderAtScale() {
		if (!currentPdfDoc) {
			return;
		}
		const token = currentLoadToken;
		const slots = Array.from(pagesEl.querySelectorAll('.mwp-reader-page'));
		slots.forEach((slot) => {
			slot.dataset.rendered = '0';
		});
		if (pageObserver) {
			pageObserver.disconnect();
			slots.forEach((slot) => pageObserver.observe(slot));
		}
		const visible = slots.find((slot) => {
			const rect = slot.getBoundingClientRect();
			return rect.bottom > 0 && rect.top < window.innerHeight;
		});
		if (visible) {
			const pageNum = Number(visible.dataset.pageNumber || '1');
			renderPageIntoSlot(currentPdfDoc, pageNum, visible, token).catch(() => {});
		}
	}

	setTheme(config.defaultTheme || 'paper');

	document.addEventListener('click', (event) => {
		const trigger = event.target.closest('.mwp-book-reader-trigger');
		if (!trigger) {
			return;
		}
		event.preventDefault();
		openDialog(trigger);
	});

	closeBtn.addEventListener('click', closeDialog);

	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		closeDialog();
	});

	themeBtns.forEach((btn) => {
		btn.addEventListener('click', () => {
			setTheme(btn.getAttribute('data-theme') || 'paper');
		});
	});

	zoomInBtn.addEventListener('click', () => {
		currentScale = Math.min(2.25, Number((currentScale + 0.2).toFixed(2)));
		rerenderAtScale();
	});

	zoomOutBtn.addEventListener('click', () => {
		currentScale = Math.max(0.75, Number((currentScale - 0.2).toFixed(2)));
		rerenderAtScale();
	});
})();

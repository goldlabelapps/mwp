/**
 * Modern WordPress PWA Registration Script.
 *
 * Checks browser capability and registers the active service worker.
 */

(function () {
	'use strict';

	if (!('serviceWorker' in navigator)) {
		return;
	}

	window.addEventListener('load', function () {
		var swUrl = window.MWP_PWA_SW_URL || '/wp-json/mwp-pwa/v1/sw.js';
		var scope = window.MWP_PWA_SCOPE || '/';

		navigator.serviceWorker.register(swUrl, { scope: scope })
			.then(function (registration) {
				registration.onupdatefound = function () {
					var installingWorker = registration.installing;
					if (installingWorker == null) {
						return;
					}
					installingWorker.onstatechange = function () {
						if (installingWorker.state === 'installed') {
							if (navigator.serviceWorker.controller) {
								window.dispatchEvent(new CustomEvent('mwp-pwa-update-available'));
							}
						}
					};
				};
			})
			.catch(function (error) {
				console.warn('Modern WordPress PWA Service Worker registration encountered an error:', error);
			});
	});
})();

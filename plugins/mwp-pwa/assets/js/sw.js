/**
 * Modern WordPress PWA Service Worker.
 *
 * Implements cache-first strategy for static assets, network-first for navigation,
 * and graceful offline capability.
 *
 * Version: {{VERSION}}
 */

const CACHE_NAME = 'mwp-pwa-cache-v{{VERSION}}';
const PRECACHE_ASSETS = [
	'/',
	'/png/favicon-192.png',
	'/png/favicon-512.png',
	'/svg/favicon.svg'
];

// Install: Pre-cache core shell assets.
self.addEventListener('install', (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME).then((cache) => {
			return cache.addAll(PRECACHE_ASSETS).catch((err) => {
				console.warn('Pre-cache partial failure:', err);
			});
		}).then(() => self.skipWaiting())
	);
});

// Activate: Purge obsolete cache stores.
self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys().then((keys) => {
			return Promise.all(
				keys.map((key) => {
					if (key !== CACHE_NAME && key.startsWith('mwp-pwa-cache-')) {
						return caches.delete(key);
					}
					return Promise.resolve();
				})
			);
		}).then(() => self.clients.claim())
	);
});

// Fetch: Stale-while-revalidate for assets, network-first for navigation documents.
self.addEventListener('fetch', (event) => {
	const request = event.request;

	// Ignore non-GET requests or browser extension protocols.
	if (request.method !== 'GET' || !request.url.startsWith('http')) {
		return;
	}

	// Navigation requests: Network-first with cache fallback.
	if (request.mode === 'navigate') {
		event.respondWith(
			fetch(request)
				.then((response) => {
					if (response.status === 200) {
						const responseClone = response.clone();
						caches.open(CACHE_NAME).then((cache) => {
							cache.put(request, responseClone);
						});
					}
					return response;
				})
				.catch(async () => {
					const cachedResponse = await caches.match(request);
					if (cachedResponse) {
						return cachedResponse;
					}
					const fallback = await caches.match('/');
					if (fallback) {
						return fallback;
					}
					return new Response('Offline: Connection unavailable.', {
						status: 503,
						statusText: 'Service Unavailable',
						headers: { 'Content-Type': 'text/plain; charset=utf-8' }
					});
				})
		);
		return;
	}

	// Static assets (CSS, JS, images, fonts): Cache-first with background network revalidation.
	if (
		request.destination === 'style' ||
		request.destination === 'script' ||
		request.destination === 'image' ||
		request.destination === 'font'
	) {
		event.respondWith(
			caches.match(request).then((cachedResponse) => {
				const networkFetch = fetch(request).then((networkResponse) => {
					if (networkResponse.status === 200) {
						const responseClone = networkResponse.clone();
						caches.open(CACHE_NAME).then((cache) => {
							cache.put(request, responseClone);
						});
					}
					return networkResponse;
				}).catch(() => cachedResponse);

				return cachedResponse || networkFetch;
			})
		);
		return;
	}

	// Book EPUB API requests: Network-first with cache fallback for offline reading.
	if (request.url.includes('/wp-json/mwp-reads/v1/book/')) {
		event.respondWith(
			fetch(request)
				.then((response) => {
					if (response.status === 200) {
						const responseClone = response.clone();
						caches.open(CACHE_NAME).then((cache) => {
							cache.put(request, responseClone);
						});
					}
					return response;
				})
				.catch(() => caches.match(request))
		);
		return;
	}

	// Default: Network with cache fallback.
	event.respondWith(
		fetch(request).catch(() => caches.match(request))
	);
});

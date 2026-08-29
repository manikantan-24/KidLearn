/**
 * Akshara Service Worker v1.1.0
 * Offline-first PWA — cache-first for static assets.
 *
 * IMPORTANT: Update CACHE_VERSION whenever any static asset changes,
 * otherwise users will keep getting stale files.
 */

const CACHE_VERSION = 'akshara-v1.0.2';
const STATIC_CACHE  = `${CACHE_VERSION}-static`;
const DYNAMIC_CACHE = `${CACHE_VERSION}-dynamic`;
const FONT_CACHE    = `${CACHE_VERSION}-fonts`;

// Every file that must be available offline.
// Keep this list exactly in sync with the files that actually exist.
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/styles/design-system.css',
  '/styles/themes.css',
  '/styles/animations.css',
  '/styles/components.css',
  '/js/app.js',
  '/js/core/router.js',
  '/js/core/storage.js',
  '/js/core/theme.js',
  '/js/core/audio.js',
  '/js/core/rewards.js',
  '/js/screens/home.js',
  '/js/screens/math.js',
  '/js/screens/letters.js',
  '/js/screens/stories.js',
  '/js/screens/extras.js',
  '/js/screens/parent.js',
  '/js/screens/rewards.js',
  '/js/screens/tracing.js',
  '/js/screens/clock.js',
  '/js/screens/coding.js',
  '/js/screens/geography.js',
  '/js/screens/seasons.js',
  '/js/screens/twoplayer.js',
  '/js/screens/drawing.js',
  '/data/content.js',
  '/data/content-additions.js',
  '/data/content-levels.js',
  '/js/core/levels.js',
  '/js/screens/planets.js',
  '/js/screens/science.js',
  '/data/science-content.js',
  '/js/screens/language-screen.js',
  '/js/screens/kannada.js',
  '/js/screens/tamil.js',
  '/js/screens/hindi.js',
  '/data/kannada-content.js',
  '/data/tamil-content.js',
  '/data/hindi-content.js',
  '/icons/icon-72.png',
  '/icons/icon-96.png',
  '/icons/icon-128.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-192.png',
  '/icons/icon-maskable-512.png'
];

// Google Fonts URL prefixes we want to cache
const FONT_ORIGINS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

// ============================================================
// INSTALL — pre-cache all static assets
// ============================================================
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
      .catch(err => {
        console.error('[SW] Pre-cache failed:', err);
        // Still skip waiting so the SW activates even if one asset 404s
        return self.skipWaiting();
      })
  );
});

// ============================================================
// ACTIVATE — purge stale caches and immediately take control
// ============================================================
self.addEventListener('activate', (event) => {
  const keepCaches = [STATIC_CACHE, DYNAMIC_CACHE, FONT_CACHE];

  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => !keepCaches.includes(key))
          .map(key => {
            console.log('[SW] Deleting stale cache:', key);
            return caches.delete(key);
          })
      ))
      .then(() => self.clients.claim())
      .then(() => {
        // Notify all open tabs that a new SW has activated
        return self.clients.matchAll({ type: 'window' }).then(clients => {
          clients.forEach(client => client.postMessage({ type: 'SW_UPDATED', version: CACHE_VERSION }));
        });
      })
  );
});

// ============================================================
// FETCH — differentiated strategy per resource type
// ============================================================
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and non-HTTP(S)
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) return;

  // Strategy 1: Fonts — cache-first with long TTL
  if (FONT_ORIGINS.some(origin => url.origin === origin || url.href.startsWith(origin))) {
    event.respondWith(cacheFirst(request, FONT_CACHE));
    return;
  }

  // Strategy 2: Static app assets — cache-first
  const isStatic = STATIC_ASSETS.some(asset => url.pathname === asset || url.pathname === asset.replace(/^\//, ''));
  if (isStatic || url.origin === self.location.origin) {
    event.respondWith(cacheFirstWithFallback(request));
    return;
  }

  // Strategy 3: Everything else — network with dynamic cache fallback
  event.respondWith(networkWithDynamicCache(request));
});

// ============================================================
// STRATEGY HELPERS
// ============================================================

/** Cache-first. Used for fonts — they never change for a given URL. */
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('', { status: 503, statusText: 'Service Unavailable' });
  }
}

/**
 * Cache-first with network revalidation fallback.
 * Returns cached immediately; if no cache, fetches and caches.
 * On network error, returns cached version if available.
 */
async function cacheFirstWithFallback(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    // For navigation requests, return the app shell
    if (request.mode === 'navigate') {
      const shell = await caches.match('/index.html');
      if (shell) return shell;
    }
    return offlineFallback(request);
  }
}

/** Network-first with dynamic cache. Used for any uncategorised requests. */
async function networkWithDynamicCache(request) {
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || offlineFallback(request);
  }
}

/** Minimal offline response when nothing is cached. */
function offlineFallback(request) {
  if (request.destination === 'image') {
    return new Response(
      `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
         <text y="36" font-size="36">🚂</text>
       </svg>`,
      { headers: { 'Content-Type': 'image/svg+xml' } }
    );
  }
  return new Response('Offline — please check your connection.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain' }
  });
}

// ============================================================
// BACKGROUND SYNC — future: sync analytics
// ============================================================
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-analytics') {
    // Future: POST anonymised progress data to an endpoint
    event.waitUntil(Promise.resolve());
  }
});

// ============================================================
// PUSH NOTIFICATIONS — daily challenge reminders
// ============================================================
self.addEventListener('push', (event) => {
  if (!event.data) return;

  let data;
  try { data = event.data.json(); }
  catch { data = { title: 'Akshara', body: "Time to learn something new today! 🚂" }; }

  event.waitUntil(
    self.registration.showNotification(data.title || 'Akshara', {
      body: data.body || "Your daily challenge is waiting!",
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-72.png',
      tag: 'akshara-reminder',
      renotify: false,
      requireInteraction: false,
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = event.notification.data?.url || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clients => {
        const existing = clients.find(c => c.url === target && 'focus' in c);
        if (existing) return existing.focus();
        return self.clients.openWindow(target);
      })
  );
});

// ============================================================
// MESSAGE HANDLER — allow the app to trigger cache updates
// ============================================================
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data?.type === 'CLEAR_CACHE') {
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))));
  }
});

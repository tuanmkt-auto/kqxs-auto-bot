const CACHE_NAME = 'tuan-ai-kqxs-v4.7';
const ASSETS = ['./js/app.js', './js/draws.js', './js/scoring.js', './', './index.html', './huong-dan.html', './ui.css', './tuan-kqxs.css', './manifest.json', './assets/tuan-ai-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tuan-ai-kqxs-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isNetworkFirst =
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('/predictions_history.json') ||
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('index.html') ||
    url.pathname.endsWith('latest_analytics.json');

  if (isNetworkFirst) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.open(CACHE_NAME).then(cache => cache.match(event.request)))
    );
    return;
  }

  event.respondWith(caches.open(CACHE_NAME).then(cache => cache.match(event.request)).then((cached) => cached || fetch(event.request)));
});

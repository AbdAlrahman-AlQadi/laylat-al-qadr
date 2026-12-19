const CACHE = 'laylat-al-qadr-v1.13.0';
const OFFLINE = 'laq-offline-v1';
const AUDIO = 'laq-audio-v1';
const SHELL = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './surahs-data.js',
  './qadr-data.js',
  './juz-data.js',
  './manifest.webmanifest',
  './fonts/amiri-quran.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Audio: serve a downloaded surah from the audio cache first, otherwise stream through.
  if (url.hostname.endsWith('mp3quran.net') || url.hostname.endsWith('islamic.network') || url.hostname.endsWith('quranicaudio.com')) {
    e.respondWith(
      caches.open(AUDIO).then(function (c) {
        return c.match(req).then(function (hit) { return hit || fetch(req); });
      }).catch(function () { return fetch(req); })
    );
    return;
  }

  // Quran text API: cache first, then network, so opened surahs stay readable offline.
  if (url.hostname.endsWith('alquran.cloud')) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => new Response(JSON.stringify({ error: 'offline' }), { status: 503, headers: { 'Content-Type': 'application/json' } })))
    );
    return;
  }

  // Downloaded-for-offline files (text + Muyassar tafsir): serve from the offline cache first.
  if (url.origin === location.origin && /\/text\/\d+\.js$|\/tafsir\/muyassar\/\d+\.js$/.test(url.pathname)) {
    e.respondWith(
      caches.open(OFFLINE).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c2) => c2.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req))))
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // App shell: network first, fall back to cache (offline).
  e.respondWith(
    fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});

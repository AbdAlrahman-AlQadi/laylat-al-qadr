const CACHE = 'laylat-al-qadr-v1.68.0';
const OFFLINE = 'laq-offline-v1';
const AUDIO = 'laq-audio-v1';
// caches that belong to the user's downloads: never deleted on update
const KEEP = [OFFLINE, AUDIO];
const SHELL = [
  './',
  './index.html',
  './app.css',
  './theme-boot.js',
  './app.js',
  './guard.js',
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
    caches.keys().then((keys) => Promise.all(keys
      .filter((k) => k !== CACHE && !KEEP.includes(k) && k.indexOf('laylat-al-qadr-') === 0)
      .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});


// Offline shell for a page that was never opened: serve the cached index.html with a
// <base> so its relative asset paths resolve from the site root on any host.
function offlineShell() {
  const url = new URL('./index.html', self.registration.scope).toString();
  return caches.match(url).then((hit) => {
    if (!hit) return new Response('', { status: 504 });
    return hit.text().then((html) => new Response(
      html.replace(/<head>/i, '<head><base href="' + self.registration.scope + '">'),
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    ));
  }).catch(() => new Response('', { status: 504 }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Audio: serve a downloaded surah from the audio cache first, otherwise stream through.
  const hostIn = (h, domain) => h === domain || h.endsWith('.' + domain);
  if (hostIn(url.hostname, 'mp3quran.net') || hostIn(url.hostname, 'islamic.network') || hostIn(url.hostname, 'quranicaudio.com')) {
    e.respondWith(
      caches.open(AUDIO).then(function (c) {
        return c.match(req).then(function (hit) { return hit || fetch(req); });
      }).catch(function () { return fetch(req); })
    );
    return;
  }

  // Quran text API: cache first, then network, so opened surahs stay readable offline.
  if (hostIn(url.hostname, 'alquran.cloud')) {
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
  const fallback = () => caches.match(req).then((hit) => hit || offlineShell());
  let net;
  try {
    net = fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    });
  } catch (err) {
    net = Promise.reject(err);
  }
  e.respondWith(net.catch(fallback));
});

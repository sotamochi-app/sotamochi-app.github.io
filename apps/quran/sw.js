/* build b142ac */
const CACHE = 'quran-b48a1';
const SHELL = ['/apps/quran/', '/apps/quran/index.html', '/apps/quran/install.html', '/apps/quran/styles.css', '/apps/quran/app.js', '/apps/quran/manifest.webmanifest',
  '/apps/quran/assets/logo.svg', '/apps/quran/assets/icon-192.png', '/apps/quran/assets/icon-512.png', '/apps/quran/assets/icon-maskable-192.png',
  '/apps/quran/assets/icon-maskable.png', '/apps/quran/assets/favicon.png', '/apps/quran/assets/qr-install.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // network-first for code/markup so updates ship instantly; cache-first for icons
  const isAsset = url.pathname.startsWith('/apps/quran/assets/');
  if (false) {
  } else {
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); }
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('/apps/quran/index.html'))));
  }
});

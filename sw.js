/* build b142ac */
const CACHE = 'orbest-b48a1';
const SHELL = ['/', '/index.html', '/install.html', '/styles.css', '/app.js', '/manifest.webmanifest',
  '/assets/logo.svg', '/assets/icon-192.png', '/assets/icon-512.png', '/assets/icon-maskable-192.png',
  '/assets/icon-maskable.png', '/assets/favicon.png', '/assets/qr-install.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('orbest-') && !k.startsWith('orbest-pre') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(() => self.clients.matchAll({type:'window'})).then(cs => cs.forEach(c => { if (c.visibilityState === 'hidden' && c.navigate) c.navigate(c.url).catch(()=>{}); })));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // media is streamed with Range requests: never intercept it (a 200 answer to a range request breaks playback)
  if (e.request.headers.has('range') || /\.(mp4|webm|mov|mp3|m4a|ogg|wav)$/i.test(url.pathname)) return;
  // network-first for code/markup so updates ship instantly; cache-first for icons
  const isAsset = url.pathname.startsWith('/assets/');
  if (false) {
    e.respondWith(fetch(e.request));
  } else {
    const fb = () => caches.match(e.request).then(h => h || caches.match(e.request, {ignoreSearch:true})).then(h => {
      if (h) return h;
      if (e.request.mode === 'navigate') {
        const seg = url.pathname.split('/').filter(Boolean)[0];
        // never send a visitor to the home page because a different page was slow: only the home path itself falls back to home
        return seg ? caches.match('/' + seg + '/', {ignoreSearch:true}) : caches.match('/index.html');
      }
      return Response.error();
    });
    const net = fetch(e.request,{cache:'no-cache'}).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); }
      return res;
    });
    // network first; if the network is slow or offline, serve the saved copy
    e.respondWith(Promise.race([net.catch(() => fb()), new Promise(r => setTimeout(() => r(null), 6000))]).then(r => r || fb().then(h => (!h || h.type === 'error') ? net : h)));
  }
});

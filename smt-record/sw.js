const C='smt-record-v3';const A=['./','index.html','config.js','cloud.js','summarize.js','vendor/transformers.js','vendor/ort-wasm-simd-threaded.asyncify.mjs','vendor/ort-wasm-simd-threaded.asyncify.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='transformers-cache').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// vendor files: cache first. App files: network first (so updates arrive), cache as the offline fallback.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.pathname.includes('/vendor/'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 else e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));});

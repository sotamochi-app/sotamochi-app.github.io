const CACHE='seta-v26',SWVER='s19av',seen={};
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled([c.add('/asfin-madam/index.html'),c.add('/asfin-madam/v.txt')])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('asfin-madam-')&&k!==CACHE).map(k=>caches.delete(k)))}catch(_){}
  try{await self.clients.claim()}catch(_){}
  await new Promise(r=>setTimeout(r,1200));
  try{const cs=await self.clients.matchAll({type:'window'});for(const c of cs){try{if(seen[c.id]!==SWVER)c.postMessage({t:'upd',v:SWVER})}catch(_){}}}catch(_){}
})())});
self.addEventListener('message',e=>{try{const d=e.data||{};if(d.t==='skip')self.skipWaiting();if(d.t==='hello'&&e.source&&e.source.id)seen[e.source.id]=String(d.v||'')}catch(_){}});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  if(e.request.headers.has('range')||/\.(mp4|webm|mov|mp3|m4a|ogg|wav)$/i.test(url.pathname))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(cc=>cc.put(e.request,c))}return r}).catch(()=>caches.match(e.request)));
});

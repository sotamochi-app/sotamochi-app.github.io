/* Refresh button + update check. No tracking. */
(function(){try{
if(window.__smRefresh||/[?&]embed=1/.test(location.search)||/^\/admin/.test(location.pathname)||top!==self)return;window.__smRefresh=1;
var ar=(document.documentElement.lang||'ar').slice(0,2)==='ar';
var fr=(document.documentElement.lang||'').slice(0,2)==='fr'||/^\/apps\/french\//.test(location.pathname);var L=fr?{r:'🔄 Actualiser',w:'Actualisation...',u:'Mise à jour disponible - touchez',t:'Actualiser la page'}:ar?{r:'🔄 تحديث',w:'جارٍ التحديث...',u:'تحديث متاح - اضغط',t:'تحديث الصفحة'}:{r:'🔄 Refresh',w:'Refreshing...',u:'Update available - tap',t:'Refresh the page'};
function go(){
  var p=[];
  try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)p.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}))}catch(e){}
  try{if(window.caches&&caches.keys)p.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}))}catch(e){}
  var done=false;function nav(){if(done)return;done=true;var u=new URL(location.href);u.searchParams.set('_r',Date.now());location.replace(u.toString());}
  Promise.all(p).then(nav,nav);setTimeout(nav,2500);
}
function mk(){
  if(document.getElementById('smRf'))return;
  var b=document.createElement('button');b.id='smRf';b.type='button';b.textContent=L.r;b.title=L.t;b.setAttribute('aria-label',L.t);
  b.style.cssText='height:42px;padding:0 12px;border-radius:12px;border:1px solid rgba(128,128,128,.45);background:#0f766e;color:#fff;font:700 14px system-ui,Tahoma,sans-serif;cursor:pointer;white-space:nowrap;flex:none';
  b.onclick=function(){b.textContent=L.w;b.disabled=true;go();};
  var o=document.getElementById('omB');
  if(o&&o.parentNode){o.parentNode.insertBefore(b,o);}
  else{b.style.cssText+=';position:fixed;top:8px;inset-inline-end:8px;z-index:2147483200;box-shadow:0 3px 10px rgba(0,0,0,.3)';document.body.appendChild(b);}
}
var tries=0;(function wait(){if(document.getElementById('omB')||++tries>8){mk();}else setTimeout(wait,500);})();
function srcs(d){var a=[];d.querySelectorAll('script[src],link[rel=stylesheet][href]').forEach(function(e){a.push(e.getAttribute('src')||e.getAttribute('href'))});return a;}
var shown=false;
function banner(){
  if(shown)return;shown=true;
  var d=document.createElement('div');d.id='smUpd';d.textContent='⬆️ '+L.u;
  d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:2147483600;background:#f59e0b;color:#111;text-align:center;padding:12px 10px;font:800 16px system-ui,Tahoma,sans-serif;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35)';
  d.onclick=function(){d.textContent=L.w;go();};document.body.appendChild(d);
}
function autoUp(){try{var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.value){return;}var k='sm_au',t=+sessionStorage.getItem(k)||0;if(Date.now()-t<120000)return;sessionStorage.setItem(k,String(Date.now()));go();}catch(e){go();}}
function check(){
  if(shown||!navigator.onLine)return;
  fetch(location.pathname+(location.pathname.slice(-1)==='/'?'':''),{cache:'no-store',credentials:'omit'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    if(!t)return;var d=new DOMParser().parseFromString(t,'text/html');
    var cur=srcs(document),nw=srcs(d);
    for(var i=0;i<nw.length;i++){if(cur.indexOf(nw[i])<0){autoUp();return;}}
  }).catch(function(){});
}
setTimeout(check,4000);setInterval(check,60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(check,500)});
window.addEventListener('online',function(){setTimeout(check,500)});
}catch(e){}})();

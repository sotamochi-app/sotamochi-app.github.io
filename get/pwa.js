(function(){
var s=document.currentScript,start=s&&s.getAttribute('data-start');
if(!start||!('serviceWorker' in navigator)||!window.caches)return;
var L=(document.documentElement.lang||'ar').slice(0,2),T={ar:['⏳ جارٍ تجهيز العمل بدون إنترنت...','✅ جاهز للعمل بدون إنترنت. وعند وجود إنترنت يفتح المباشر المحدّث.','تعذر تجهيز العمل بدون إنترنت الآن. افتح الصفحة مرة أخرى وأنت متصل.'],en:['⏳ Getting ready to work offline...','✅ Ready to work offline. With internet it opens the live, updated version.','Could not get ready for offline now. Open this page again while online.'],fr:['⏳ Préparation du mode hors ligne...','✅ Prêt hors ligne. Avec internet, la version en direct s’ouvre.','Impossible de préparer le mode hors ligne. Rouvrez cette page en ligne.']}[L]||[];
var box=document.createElement('div');box.className='st';box.style.display='none';box.textContent=T[0];
var anchor=document.querySelector('.btn.sec');if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor);
function show(t){box.style.display='block';box.textContent=t}
if(!navigator.onLine){return}
show(T[0]);
var games={'/mora/':1,'/amoush/':1,'/rovan/':1};
navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(function(){});
if(games[start])navigator.serviceWorker.register(start+'sw.js',{scope:start}).catch(function(){});
var base=new URL(start,location.origin);
function same(u){try{return new URL(u,base).origin===location.origin}catch(e){return false}}
async function put(c,u){try{var r=await fetch(u,{cache:'reload'});if(r.ok){await c.put(new Request(u),r.clone());return r}}catch(e){}return null}
(async function(){
 try{
  var c=await caches.open('orbest-pre-v1'),r=await put(c,base.href);if(!r)throw 0;
  var html=await r.text(),d=new DOMParser().parseFromString(html,'text/html'),urls={};
  d.querySelectorAll('script[src],link[href],img[src],source[src]').forEach(function(e){var u=e.getAttribute('src')||e.getAttribute('href');if(u&&same(u)&&!/^(data|mailto):/.test(u))urls[new URL(u,base).href]=1});
  urls[location.origin+'/sw.js']=0;delete urls[location.origin+'/sw.js'];
  var list=Object.keys(urls),css=[];
  await Promise.all(list.map(async function(u){var x=await put(c,u);if(x&&/\.css(\?|$)/.test(u))css.push([u,await x.clone().text()])}));
  await Promise.all(css.map(function(p){var m,re=/url\(\s*['"]?([^'")]+)['"]?\s*\)|@import\s+['"]([^'"]+)['"]/g,out=[];while((m=re.exec(p[1]))){var u=m[1]||m[2];if(u&&!/^data:/.test(u)&&same(new URL(u,p[0]).href))out.push(new URL(u,p[0]).href)}return Promise.all(out.map(function(u){return put(c,u)}))}));
  show(T[1]);
 }catch(e){show(T[2])}
})();
})();

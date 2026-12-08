/* sota-updater: silent self-update. Compares this page's build (meta sota-build)
   with the central desired build; on mismatch updates the service worker and
   reloads once, only when the page is hidden or idle, so nothing in use breaks. */
(function(){
 try{
  var meta=document.querySelector('meta[name="sota-build"]');
  if(!meta||!meta.content)return;
  var mine=meta.content;
  var STATIC=/^b\d/.test(mine);
  var EP=STATIC?'/version.json':'/version-fam.json';
  function key(v){var m=/^b(\d+)a(\d+)$/.exec(v||'');if(m)return (+m[1])*1000+(+m[2]);m=/^v(\d+)$/.exec(v||'');return m?+m[1]:0}
  var BASES=['','https://sotamochi-app.github.io','https://sotamochi-app.github.io/sotamochi-mirror','https://sotamochi-base1.netlify.app','https://sotamochi-base3.surge.sh','https://sotamochi-base1.netlify.app/api','https://sotamochi-base3.surge.sh/api','https://sotamochi-app.github.io/sotamochi-mirror/api'];
  var qp=new URLSearchParams(location.search);
  var poll=Math.max(15,parseInt(qp.get('upd_poll')||(/^b\d/.test(mine)?'180':'1200'),10))*1000;
  function mark(){try{localStorage.setItem('sota_last_interact',String(Date.now()))}catch(e){}}
  ['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){addEventListener(ev,mark,{passive:true})});
  var defers=0;
  function idleEnough(){
   if(document.hidden)return true;
   if(defers>=6)return true; /* deferred too long: apply anyway so updates always land */
   var a=document.activeElement;
   if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.isContentEditable)&&a.value)return false;
   var t=+(localStorage.getItem('sota_last_interact')||0);
   if(Date.now()-t<60000)return false;
   return true;
  }
  function doReload(to){
   try{localStorage.setItem('sota_last_update',JSON.stringify({from:mine,to:to,at:Date.now()}))}catch(e){}
   try{sessionStorage.setItem('sota_upd',to+':done')}catch(e){}
   location.reload();
  }
  function armSW(){
   if(!('serviceWorker' in navigator))return;
   try{navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update().catch(function(){})}).catch(function(){})}catch(e){}
  }
  function check(){
   get(function(d,fb){
    if(!d||!d.v||d.v===mine)return;
    if(fb&&!(key(d.v)>key(mine)))return; /* a fallback copy may only move us forward */
    try{if(sessionStorage.getItem('sota_upd')===(d.v+':done'))return}catch(e){}
    if(!idleEnough()){defers++;return}
    armSW();
    setTimeout(function(){doReload(d.v)},2500);
   });
  }
  function get(cb){
   var i=0;(function nx(){if(i>=BASES.length)return;var b=BASES[i++];if(b&&location.origin===b){nx();return}
    var c=window.AbortController?new AbortController():null,t=c&&setTimeout(function(){c.abort()},5000);
    fetch(b+EP+(b?'?t='+Date.now():''),{cache:'no-store',signal:c?c.signal:undefined}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(t)clearTimeout(t);if(!d||!d.v)throw 0;cb(d,!!b)}).catch(function(){if(t)clearTimeout(t);nx()})})();
  }
  setInterval(function(){if(!document.hidden)check()},poll);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
 }catch(e){}
})();

/* Sotamochi shared feed + online/offline switch (v1). One include on every site.
   Reads /feed.json (static, failover Netlify then GitHub mirror; no Worker). Offline -> neutral closed page.
   Online -> dismissible announcement strip when a new feed version exists. Polls every 60s. */
(function(){
'use strict';
var FEED='/feed.json';
function sotaGet(p,ok){var B=['','https://sotamochi-app.github.io','https://sotamochi-app.github.io/sotamochi-mirror','https://sotamochi-base1.netlify.app','https://sotamochi-base3.surge.sh','https://sotamochi-base1.netlify.app/api','https://sotamochi-base3.surge.sh/api','https://sotamochi-app.github.io/sotamochi-mirror/api'],i=0;(function nx(){if(i>=B.length)return;var b=B[i++];if(b&&location.origin===b){nx();return}var c=window.AbortController?new AbortController():null,t=c&&setTimeout(function(){c.abort()},5000);fetch(b+p+(b?'?t='+Date.now():''),{cache:'no-store',signal:c?c.signal:undefined}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(t)clearTimeout(t);if(!ok(d,b))nx()}).catch(function(){if(t)clearTimeout(t);nx()})})()}

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function closed(){
 if(document.getElementById('sota-closed'))return;
 document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مغلق مؤقتًا</title></head>'
 +'<body id="sota-closed" style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b1a30;color:#eaf2ff;font-family:system-ui,-apple-system,Segoe UI,Tahoma,sans-serif">'
 +'<div style="text-align:center;padding:24px"><div style="font-size:44px;margin-bottom:14px">🛠️</div>'
 +'<div style="font-size:22px;font-weight:bold;margin-bottom:8px">المنصة مغلقة مؤقتًا للصيانة</div>'
 +'<div style="font-size:15px;color:#9fb4d8">نعود قريبًا بإذن الله</div>'
 +'<div style="font-size:13px;color:#7f95b8;margin-top:14px" dir="ltr">Temporarily closed for maintenance. Back soon.</div></div></body>';
}
var stripEl=null;
function showStrip(item,v){
 if(stripEl){stripEl.remove();stripEl=null}
 if(!item)return;
 stripEl=document.createElement('div');
 stripEl.style.cssText='position:fixed;bottom:16px;right:16px;left:16px;max-width:480px;margin:auto;z-index:999997;background:linear-gradient(135deg,#10254a,#0b1a30);color:#eaf2ff;border:1px solid #2a3d5c;border-radius:14px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.5);direction:rtl;font-family:inherit';
 var html='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:12px;color:#8fd0a8">جديد سوتاموتشي</b>'
 +'<button aria-label="إغلاق" style="background:none;border:none;color:#9fb4d8;font-size:18px;cursor:pointer;line-height:1">✕</button></div>'
 +(item.image?'<img src="'+esc(item.image)+'" style="width:100%;max-height:150px;object-fit:cover;border-radius:8px;margin:8px 0" onerror="this.remove()">':'')
 +'<div style="font-size:14px;margin-top:6px;white-space:pre-wrap">'+esc(item.textAr)+'</div>'
 +(item.textEn?'<div style="font-size:12px;color:#9fb4d8;margin-top:4px" dir="ltr">'+esc(item.textEn)+'</div>':'')
 +(item.link?'<a href="'+esc(item.link)+'" style="display:inline-block;margin-top:8px;color:#7db8ff;font-size:13px" target="_blank" rel="noopener">التفاصيل ←</a>':'');
 stripEl.innerHTML=html;
 stripEl.querySelector('button').onclick=function(){localStorage.setItem('sota_feed_seen',String(v));if(stripEl){stripEl.remove();stripEl=null}};
 document.body.appendChild(stripEl);
}
var lastV=null;
function tick(){
 sotaGet(FEED,function(d){
  if(!d||typeof d.online==='undefined')return false;
  if(!d.online){closed();return true}
  lastV=d.v;
  var seen=+(localStorage.getItem('sota_feed_seen')||0);
  if(d.items&&d.items.length&&d.v>seen&&document.body)showStrip(d.items[0],d.v);
 return true;
 });
}
function boot(){tick();setInterval(function(){if(!document.hidden)tick()},300000);document.addEventListener('visibilitychange',function(){if(!document.hidden)tick()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

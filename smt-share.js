/* SMT code: copy the code image, share the image file, or download it. No text link is shared. */
(function(){
if(window.__smtShare)return;window.__smtShare=1;
var IMG='/assets/smt-code-sotamochi-v2.png';
var AR=(document.documentElement.lang||'ar').slice(0,2)!=='en';
var T=AR?{copy:'نسخ الرمز كصورة',share:'مشاركة الرمز',dl:'تنزيل الصورة',okc:'تم نسخ الصورة',okd:'تم التنزيل',nocopy:'المتصفح لا يدعم نسخ الصور، استخدم التنزيل أو المشاركة',err:'تعذّر التنفيذ، جرّب التنزيل',t:'رمز SMT · سوتاموتشي'}:{copy:'Copy code image',share:'Share code',dl:'Download image',okc:'Image copied',okd:'Downloaded',nocopy:'This browser cannot copy images. Use Download or Share',err:'Failed, try Download',t:'SMT code · Sotamochi'};
var cache=null;
function blob(){return cache||(cache=fetch(IMG,{cache:'force-cache'}).then(function(r){if(!r.ok)throw 0;return r.blob()}))}
function file(b){return new File([b],'Sotamochi-SMT-code.png',{type:'image/png'})}
function mk(){var w=document.createElement('div');w.id='smtShare';w.setAttribute('style','display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin:12px auto;font-family:Tahoma,Arial,sans-serif');
 var bs='border:0;border-radius:12px;padding:10px 16px;font:700 15px Tahoma,Arial,sans-serif;cursor:pointer;background:#2f7f93;color:#fff';
 var alt=bs+';background:#e3eff2;color:#1d4b5a';
 function b(t,s){var x=document.createElement('button');x.type='button';x.textContent=t;x.setAttribute('style',s);return x}
 var c=b(T.copy,bs),s=b(T.share,alt),d=b(T.dl,alt);
 var m=document.createElement('div');m.setAttribute('role','status');m.setAttribute('style','flex-basis:100%;font-size:13px;min-height:18px;color:inherit');
 function say(x){m.textContent=x;setTimeout(function(){m.textContent=''},4000)}
 c.onclick=function(){
  if(!(navigator.clipboard&&window.ClipboardItem&&window.isSecureContext)){say(T.nocopy);return}
  try{navigator.clipboard.write([new ClipboardItem({'image/png':blob()})]).then(function(){say(T.okc)},function(){say(T.err)})}catch(e){say(T.err)}};
 s.onclick=function(){blob().then(function(bl){var f=file(bl);
  if(navigator.canShare&&navigator.canShare({files:[f]})){return navigator.share({files:[f],title:'Sotamochi · SMT'}).catch(function(e){if(e&&e.name!=='AbortError')dl(bl)})}
  dl(bl)}).catch(function(){say(T.err)})};
 function dl(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='Sotamochi-SMT-code.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);say(T.okd)}
 d.onclick=function(){blob().then(dl).catch(function(){say(T.err)})};
 w.appendChild(c);w.appendChild(s);w.appendChild(d);w.appendChild(m);return w}
function go(){var v=document.getElementById('smVision');if(v){if(!v.querySelector('#smtShare'))v.appendChild(mk());return}
 var box=document.createElement('section');box.id='smtShareBox';box.setAttribute('style','box-sizing:border-box;max-width:700px;width:calc(100% - 32px);margin:28px auto;padding:18px;border:1px solid #d5e7ec;border-radius:16px;background:rgba(255,255,255,.95);color:#1d3a44;text-align:center;font-family:Tahoma,Arial,sans-serif');
 box.innerHTML='<div style="font-weight:700;margin-bottom:8px">'+T.t+'</div><img src="'+IMG+'" alt="SMT" width="1400" height="1717" style="max-width:170px;width:50%;height:auto;border-radius:10px">';
 box.appendChild(mk());document.body.appendChild(box)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
(function(){if(window.__smtOpen||document.querySelector('script[src*="smt-open.js"]'))return;var s=document.createElement('script');s.src='/smt-open.js?v=1';s.defer=true;document.head.appendChild(s)})();

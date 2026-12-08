/* SMT code: tap the code image to open the product on this device; scanning from another device still works. The image is unchanged. */
(function(){
if(window.__smtOpen)return;window.__smtOpen=1;
try{if(top!==self)return}catch(e){}
var AR=(document.documentElement.lang||'ar').slice(0,2)!=='en';
var T=AR?{open:'اضغط للفتح',copy:'نسخ الرابط',ok:'تم نسخ الرابط',inst:'تثبيت التطبيق',hint:'للتثبيت على آيفون: مشاركة ثم «إضافة إلى الشاشة الرئيسية»'}:{open:'Tap to open',copy:'Copy link',ok:'Link copied',inst:'Install app',hint:'On iPhone: Share, then Add to Home Screen'};
var dp=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;upd()});
try{if(!document.querySelector('link[rel=manifest]')){var l=document.createElement('link');l.rel='manifest';l.href='/manifest.webmanifest';document.head.appendChild(l)}
if('serviceWorker' in navigator&&!/^\/(dor|admin|get)\//.test(location.pathname))navigator.serviceWorker.getRegistration('/').then(function(r){if(!r)navigator.serviceWorker.register('/sw.js').catch(function(){})})}catch(e){}
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent||'');
var insts=[];function upd(){insts.forEach(function(b){b.style.display=dp?'':'none'})}
function url(img){var a=img.closest('a');var h=a&&a.getAttribute('href');if(h&&!/^(#|javascript)/i.test(h)){try{return new URL(h,location.href).href}catch(e){}}return location.href.split('#')[0]}

/* Smart opener: Chrome opens normally; other mobile browsers try Chrome first, then fall back to the same page here. Runs only on a tap (or ?oc=1). */
var UA=navigator.userAgent||'';
var isIOS=/iphone|ipad|ipod/i.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var isAnd=/android/i.test(UA);
var isChrome=(/CriOS\//.test(UA))||(/Chrome\//.test(UA)&&!/Edg\/|EdgA\/|OPR\/|OPiOS|SamsungBrowser|Firefox|FxiOS|UCBrowser|; wv\)|Version\/[\d.]+ Chrome/i.test(UA)&&navigator.vendor==='Google Inc.');
function plain(u){return u.replace(/([?&])oc=1(&|$)/,function(m,a,b){return b?a:''}).replace(/[?&]$/,'')}
function smartOpen(u){u=plain(u);var x;try{x=new URL(u)}catch(e){location.href=u;return}
 if(isChrome||x.protocol!=='https:'||!(isAnd||isIOS)){location.href=u;return}
 var gone=false;function fb(){if(!gone&&!document.hidden){gone=true;location.href=u}}
 document.addEventListener('visibilitychange',function(){if(document.hidden)gone=true});
 if(isAnd){location.href='intent://'+x.host+x.pathname+x.search+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end';setTimeout(fb,1800)}
 else{var f=document.createElement('iframe');f.style.display='none';f.src='googlechromes://'+x.host+x.pathname+x.search;document.body.appendChild(f);setTimeout(fb,1500)}}
window.__smtSmartOpen=smartOpen;
try{if(/[?&]oc=1(&|$)/.test(location.search)&&!isChrome&&(isAnd||isIOS)&&!sessionStorage.getItem('smtOc')){sessionStorage.setItem('smtOc','1');setTimeout(function(){smartOpen(location.href)},300)}}catch(e){}
function tap(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.button>0)return;var a=e.currentTarget;e.preventDefault();smartOpen(a.href)}
function fix(img){if(img.getAttribute('data-smto'))return;img.setAttribute('data-smto','1');
 var u=url(img),a=img.closest('a');
 if(!a){a=document.createElement('a');a.href=u;img.parentNode.insertBefore(a,img);a.appendChild(img);a.style.display='inline-block'}
 a.setAttribute('aria-label',T.open);a.addEventListener('click',tap);
 var w=document.createElement('div');w.className='smtOpenRow notranslate';w.setAttribute('data-no-tr','');w.setAttribute('translate','no');w.setAttribute('style','display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin:10px auto;font-family:Tahoma,Arial,sans-serif');
 var bs='border:0;border-radius:12px;padding:10px 16px;font:700 15px Tahoma,Arial,sans-serif;cursor:pointer;background:#2f7f93;color:#fff;text-decoration:none;display:inline-block';
 var o=document.createElement('a');o.href=u;o.textContent=T.open;o.setAttribute('style',bs);o.addEventListener('click',tap);
 var c=document.createElement('button');c.type='button';c.textContent=T.copy;c.setAttribute('style',bs+';background:#e3eff2;color:#1d4b5a');
 var m=document.createElement('div');m.setAttribute('role','status');m.setAttribute('style','flex-basis:100%;font-size:13px;min-height:18px;text-align:center');
 c.onclick=function(){var d=function(){m.textContent=T.ok;setTimeout(function(){m.textContent=''},3000)};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(u).then(d,function(){prompt(T.copy,u)});else{try{var t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();d()}catch(e){prompt(T.copy,u)}}};
 var i=document.createElement('button');i.type='button';i.textContent=T.inst;i.setAttribute('style',bs+';background:#c9a45c;color:#222;display:none');
 i.onclick=function(){if(dp){dp.prompt();dp=null;upd()}};insts.push(i);
 w.appendChild(o);w.appendChild(c);w.appendChild(i);if(ios&&!window.matchMedia('(display-mode: standalone)').matches){var h=document.createElement('div');h.textContent=T.hint;h.setAttribute('style','flex-basis:100%;font-size:12px;opacity:.8;text-align:center');w.appendChild(h)}w.appendChild(m);
 var after=a;if(a.parentNode&&a.parentNode.tagName==='P')after=a.parentNode;after.parentNode.insertBefore(w,after.nextSibling);upd()}
function scan(){var l=document.querySelectorAll('img[src*="smt-code"]');for(var k=0;k<l.length;k++)fix(l[k])}
function go(){scan();try{new MutationObserver(function(){scan()}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

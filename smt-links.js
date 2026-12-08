/* قاعدة: كل رابط يُرسل أو يُنسخ أو يُشارك من أي صفحة ينتهي في https://sotamochi.pages.dev/smt/ (web.app صار 509، 2026-12-06) . صور رموز QR الخاصة بالمنتجات (ملفات) مستثناة. */
(function(){
if(window.__smtLinks)return;window.__smtLinks=1;
var U='https://sotamochi.pages.dev/smt/';
/* mirror fallback: if the main pages.dev origin cannot be reached from this device, shared links use the second mirror */
try{fetch('https://sotamochi.pages.dev/smt/',{method:'HEAD',mode:'no-cors',cache:'no-store'}).catch(function(){U='https://sotamochi-b.pages.dev/smt/'})}catch(e){}
var RX=/https?:\/\/[^\s"'<>)\]]+/gi;
/* exemption (Safwat 21:34): course, edu-channel and TV-channel links on our working pages.dev mirrors stay as they are, because the web.app link is down */
var OK=/^https:\/\/([a-z0-9-]+\.)?sotamochi(-b)?\.pages\.dev(:\d+)?\/(teach-courses\/|p\/edu\/|browsers\/|apps\/|\?tv=)/i;
function fix(s){return (typeof s==='string')?s.replace(RX,function(m){return OK.test(m)?m:U}):s}
function hasUrl(s){return typeof s==='string'&&/https?:\/\//i.test(s)}
try{var ns=navigator.share;if(ns){navigator.share=function(d){d=d||{};if(d.files&&d.files.length)return ns.call(navigator,d);var n={};for(var k in d)n[k]=d[k];n.url=(typeof d.url==='string'&&OK.test(d.url))?d.url:U;if(n.text)n.text=fix(n.text);return ns.call(navigator,n)}}}catch(e){}
try{if(navigator.clipboard&&navigator.clipboard.writeText){var cw=navigator.clipboard.writeText.bind(navigator.clipboard);navigator.clipboard.writeText=function(t){return cw(hasUrl(t)?fix(t):t)}}}catch(e){}
try{var pr=window.prompt;window.prompt=function(m,v){return pr.call(window,m,hasUrl(v)?(OK.test(v)?v:U):v)}}catch(e){}
var SH=/^(https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|t\.me\/share|telegram\.me\/share|twitter\.com\/intent|x\.com\/intent|www\.facebook\.com\/sharer|facebook\.com\/sharer|www\.linkedin\.com\/sharing|reddit\.com\/submit|www\.reddit\.com\/submit|mastodon\.social\/share)|mailto:|sms:|whatsapp:)/i;
function rw(h){
 if(!h||!SH.test(h))return h;
 try{if(/^(mailto|sms|whatsapp):/i.test(h))return h.replace(/(https?%3A%2F%2F[^&\s]*|https?:\/\/[^&\s]*)/gi,encodeURIComponent(U));
  var u=new URL(h);['url','u','text','body','link'].forEach(function(k){var v=u.searchParams.get(k);if(v!==null&&/https?:\/\//i.test(v)){u.searchParams.set(k,k==='url'||k==='u'||k==='link'?(OK.test(v)?v:U):fix(v))}});return u.toString()}catch(e){return h}}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');var n=rw(h);if(n!==h)a.setAttribute('href',n)},true);
try{var wo=window.open;window.open=function(u){arguments[0]=rw(String(u||''));return wo.apply(window,arguments)}}catch(e){}
})();

;(function(){try{if(!window.__smtNavLoad){window.__smtNavLoad=1;var s=document.createElement("script");s.src="/nav-bar.js?v=1";document.head.appendChild(s)}}catch(e){}})();

;(function(){try{if(!window.__smAnLoad){window.__smAnLoad=1;var s=document.createElement("script");s.src="/analytics.js?v=1";s.defer=true;document.head.appendChild(s)}}catch(e){}})();

/* SM-APPS-FRAME-20261207 (v2): inside the browser frame, same-site links that would open a new tab stay in the frame (real href kept) */
;(function(){try{if(window.top===window)return;document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||a.target!=='_blank'||a.hasAttribute('download'))return;var x=new URL(a.getAttribute('href'),location.href);if(!(x.origin===location.origin||/^(sotamochi|sotamochi-b)\.pages\.dev$/i.test(x.hostname)))return;var p=x.pathname;if(/\.[a-z0-9]{2,5}$/i.test(p)&&!/\.html?$/i.test(p))return;e.preventDefault();location.href=p+x.search+x.hash},false)}catch(e){}})();

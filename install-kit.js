/* Install helper v2: one-tap install button, always visible. No manual steps, no tracking. */
(function(){
if(window.__instKit)return;window.__instKit=1;
try{if(top!==self)return}catch(e){}
var sa=window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(sa)return;
var P=location.pathname,ua=navigator.userAgent||'';
var own=null;
if(/^\/smt\//.test(P))own='/smt/smt-manifest.webmanifest';
else if(/^\/library\/setax\.html$/.test(P))own='/library/setax-manifest.webmanifest';
else if(/^\/p\/[^\/]+\/?$/.test(P))own=P.replace(/\/?$/,'/')+'manifest.webmanifest';
function setMan(){if(!own)return;var l=document.querySelectorAll('link[rel=manifest]');for(var i=0;i<l.length;i++)l[i].remove();var n=document.createElement('link');n.rel='manifest';n.href=own;document.head.appendChild(n)}
setMan();if(own){new MutationObserver(function(m){var bad=document.querySelector('link[rel=manifest]:not([href="'+own+'"])');if(bad){setMan()}}).observe(document.head,{childList:true})}
try{if(own&&'serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){})}catch(e){}
var ff=/firefox/i.test(ua)&&!/android|mobile|tablet/i.test(ua)&&!/seamonkey/i.test(ua);
var ios=/iphone|ipad|ipod/i.test(ua),and=/android/i.test(ua);
var NM={'/dor/':'دور','/seta/':'Seta Tok','/smt/':'SMT','/library/setax.html':'سيتكس','/p/smt-reader/':'قارئ SMT'};
var name=NM[P.replace(/index\.html$/,'')]||(document.title||'سوتاموتشي').split('|')[0].split('·')[0].trim()||'سوتاموتشي';
var LG=((document.documentElement.lang||'ar')+'').slice(0,2);try{var sl=localStorage.getItem('sm-lang')||localStorage.getItem('orb-lang');if(sl&&!/^ar$/.test(LG))LG=sl.slice(0,2)}catch(e){}
var D={ar:{i:'تثبيت التطبيق',x:'إغلاق',a:function(n){return 'يمكنك تثبيت «'+n+'» كتطبيق بضغطة واحدة.'},ff:'متصفح فايرفوكس على الكمبيوتر لا يدعم تثبيت التطبيقات. افتح هذه الصفحة في كروم أو إيدج واختر «تثبيت».',ios:'على الآيفون: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».',an:'من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',pc:'للتثبيت: أيقونة التثبيت في شريط العنوان أو قائمة المتصفح.'},
en:{i:'Install app',x:'Close',a:function(n){return 'You can install "'+n+'" as an app with one tap.'},ff:'Desktop Firefox cannot install web apps. Open this page in Chrome or Edge and choose Install.',ios:'On iPhone: tap Share, then Add to Home Screen.',an:'From the browser menu choose Install app or Add to Home screen.',pc:'To install: use the install icon in the address bar or the browser menu.'},
fr:{i:'Installer l\u2019appli',x:'Fermer',a:function(n){return 'Vous pouvez installer \u00ab '+n+' \u00bb comme application en un clic.'},ff:'Firefox sur ordinateur ne permet pas d\u2019installer des applis web. Ouvrez cette page dans Chrome ou Edge et choisissez Installer.',ios:'Sur iPhone : Partager, puis Sur l\u2019\u00e9cran d\u2019accueil.',an:'Dans le menu du navigateur : Installer l\u2019application ou Ajouter \u00e0 l\u2019\u00e9cran d\u2019accueil.',pc:'Pour installer : ic\u00f4ne d\u2019installation dans la barre d\u2019adresse ou menu du navigateur.'}};
var L=D[LG]||D.en;
var dp=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e});
window.addEventListener('appinstalled',function(){var b=document.getElementById('instKit');if(b)b.remove()});
try{if(sessionStorage.getItem('instKitX')==='1')return}catch(e){}
var box,msg,ib;
function hint(){var t;if(ff)t=L.ff;else if(ios)t=L.ios;else if(and)t=L.an;else t=L.pc;msg.textContent=t}
function mk(){if(document.getElementById('instKit')||!document.body)return;
 box=document.createElement('div');box.id='instKit';box.dir=(LG==='ar'?'rtl':'ltr');box.setAttribute('data-no-tr','');box.setAttribute('translate','no');box.className='notranslate';
 box.setAttribute('style','position:fixed;inset-inline:8px;bottom:'+(document.getElementById('watermark')?'76px':'8px')+'z-index:2147482000;max-width:560px;margin:0 auto;background:#fff;color:#14323a;border:2px solid #27ae60;border-radius:14px;box-shadow:0 4px 18px rgba(0,0,0,.3);padding:10px 12px;font:14px/1.6 Tahoma,Arial,sans-serif;text-align:'+(LG==='ar'?'right':'left'));
 var bs='border:0;border-radius:10px;padding:9px 14px;font:700 14px Tahoma,Arial,sans-serif;cursor:pointer;margin:4px 0 0 6px;';
 msg=document.createElement('div');msg.setAttribute('role','status');msg.textContent=L.a(name);
 ib=document.createElement('button');ib.type='button';ib.textContent=L.i;ib.setAttribute('style',bs+'background:#27ae60;color:#fff');
 ib.onclick=function(){if(dp){dp.prompt();dp=null}else{hint()}};
 var x=document.createElement('button');x.type='button';x.textContent=L.x;x.setAttribute('style',bs+'background:#eee;color:#333');x.onclick=function(){try{sessionStorage.setItem('instKitX','1')}catch(e){}box.remove()};
 box.appendChild(msg);box.appendChild(ib);box.appendChild(x);document.body.appendChild(box)}
function mk2(){if(document.getElementById('watermark')){setTimeout(mk,14000)}else{mk()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk2);else mk2();
})();

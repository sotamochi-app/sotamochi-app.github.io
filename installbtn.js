/* 7TACH install landing: big one-tap install button + short steps for each device, shown at once when a shared link opens. No tracking. */
(function(){try{
try{if(top!==self)return}catch(e){}
if(window.__7ibtn)return;window.__7ibtn=1;
var sa=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(sa)return;
try{if(!/[?&]asvisitor=1/.test(location.search)&&localStorage.getItem('7t_ib_x')===new Date().toISOString().slice(0,10))return}catch(e){}
var ua=navigator.userAgent||'',ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),and=/android/i.test(ua);
var lg=((document.documentElement.lang||localStorage.getItem('orb-lang')||'ar')+'').slice(0,2);if(!/^(ar|fr|en)$/.test(lg))lg='ar';
var T={ar:{b:'⬇️ ثبّت التطبيق بضغطة واحدة',an:'أندرويد',a:'اضغط الزر الأخضر، ثم «تثبيت». أو من القائمة ⋮ اختر «تثبيت التطبيق».',ip:'آيفون',i:'في سفاري اضغط مشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية» ثم «إضافة». إن فتحت من واتساب أو تيليجرام: اضغط ⋯ ثم «فتح في Safari».',pc:'الكمبيوتر',p:'اضغط الزر الأخضر، أو أيقونة التثبيت في شريط العنوان في كروم وإيدج.',x:'إغلاق',ok:'✅ تم التثبيت. افتح التطبيق من شاشتك',dir:'rtl'},
 fr:{b:'⬇️ Installer l\u2019appli en un clic',an:'Android',a:'Touchez le bouton vert puis « Installer », ou le menu ⋮ puis « Installer l\u2019application ».',ip:'iPhone',i:'Dans Safari : Partager ⬆️ puis « Sur l\u2019écran d\u2019accueil » puis « Ajouter ». Depuis WhatsApp ou Telegram : ⋯ puis « Ouvrir dans Safari ».',pc:'Ordinateur',p:'Cliquez le bouton vert ou l\u2019icône d\u2019installation dans la barre d\u2019adresse (Chrome, Edge).',x:'Fermer',ok:'✅ Installée. Ouvrez-la depuis votre écran',dir:'ltr'},
 en:{b:'⬇️ Install the app in one tap',an:'Android',a:'Tap the green button, then “Install”. Or browser menu ⋮ then “Install app”.',ip:'iPhone',i:'In Safari tap Share ⬆️, then “Add to Home Screen”, then “Add”. From WhatsApp or Telegram: tap ⋯ then “Open in Safari”.',pc:'Computer',p:'Click the green button, or the install icon in the address bar (Chrome, Edge).',x:'Close',ok:'✅ Installed. Open it from your home screen',dir:'ltr'}}[lg];
var dp=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e});
function row(k,t,me){return '<div style="margin:6px 0;padding:8px 10px;border-radius:10px;background:'+(me?'#e8f8ee':'#f4f7f8')+';'+(me?'border:2px solid #27ae60':'')+'"><b>'+k+':</b> '+t+'</div>'}
function mk(){if(document.getElementById('7ibox'))return;var ob=document.getElementById('7ib');if(ob&&ob.id==='7ib')ob.remove();window.__7ib=1;var w=document.createElement('div');w.id='7ibox';w.dir=T.dir;
w.style.cssText='position:sticky;top:0;z-index:2147483000;background:#fff;color:#14323a;font-family:system-ui,Tahoma,sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.25);border-bottom:3px solid #27ae60;padding:8px 12px;font-size:15px;line-height:1.6;text-align:'+(T.dir==='rtl'?'right':'left');
w.innerHTML='<button id="7ib" type="button" style="display:block;width:100%;box-sizing:border-box;padding:12px;border:0;border-radius:12px;background:#27ae60;color:#fff;font-size:19px;font-weight:800;font-family:inherit">'+T.b+'</button>'
+'<div id="7irows" style="margin-top:8px;display:none">'+row(T.an,T.a,and)+row(T.ip,T.i,ios)+row(T.pc,T.p,!and&&!ios)+'</div><button id="7ix" type="button" style="border:0;background:none;color:#555;text-decoration:underline;font-size:14px;font-family:inherit">'+T.x+'</button>';
document.body.insertBefore(w,document.body.firstChild);
w.querySelector('#7ib').onclick=function(){if(dp){dp.prompt();dp.userChoice.finally(function(){dp=null})}else{var rw=w.querySelector('#7irows');rw.style.display='block'}};
w.querySelector('#7ix').onclick=function(){try{localStorage.setItem('7t_ib_x',new Date().toISOString().slice(0,10))}catch(e){}w.remove()}}
window.addEventListener('appinstalled',function(){var b=document.getElementById('7ib');if(b){b.textContent=T.ok;b.disabled=true}});
if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk);
}catch(e){}})();

(function(){
var L=(document.documentElement.lang||'ar').slice(0,2);
var T={ar:{btn:'تثبيت',t:'إذا لم يظهر زر «تثبيت»:',s1:'اضغط النقاط الثلاث',s1b:'في أعلى الجهاز (كروم).',s2:'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»، ثم اضغط «تثبيت».'},
en:{btn:'Install',t:'If the Install button does not show:',s1:'Tap the three dots',s1b:'at the top of the browser (Chrome).',s2:'Choose “Install app” or “Add to Home screen”, then tap “Install”.'},
fr:{btn:'Installer',t:'Si le bouton Installer n’apparaît pas :',s1:'Touchez les trois points',s1b:'en haut du navigateur (Chrome).',s2:'Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil », puis touchez « Installer ».'}}[L]||{};
if(!T.btn)return;
var sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(sa)return;
var ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua);
['an','pc'].forEach(function(i){var e=document.getElementById(i);if(e)e.style.display='none'});
var b=document.getElementById('ib');
if(b){b.style.fontSize='30px';b.style.padding='20px';b.dataset.lbl=T.btn;var o=new MutationObserver(function(){});}
function label(){if(b){var n=document.querySelector('h1');b.textContent='⬇️ '+T.btn+(n?' '+n.textContent:'')}}
label();
if(ios)return;
var dots='<svg width="26" height="26" viewBox="0 0 24 24" style="vertical-align:middle;background:#2a3a8f;border-radius:50%;padding:4px"><circle cx="12" cy="5" r="2" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#fff"/><circle cx="12" cy="19" r="2" fill="#fff"/></svg>';
var box=document.createElement('div');box.className='st';box.id='fb';box.style.display='none';
box.innerHTML='<b>'+T.t+'</b><br>1. '+T.s1+' '+dots+' '+T.s1b+'<br>2. '+T.s2;
var anchor=(b&&b.parentNode&&b.nextSibling)?b.nextSibling:document.querySelector('.btn.sec');
if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor);
var got=false;
addEventListener('beforeinstallprompt',function(){got=true;box.style.display='none'});
addEventListener('appinstalled',function(){box.style.display='none'});
setTimeout(function(){if(!got)box.style.display='block'},2500);
})();

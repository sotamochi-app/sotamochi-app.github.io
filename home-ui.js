(function(){
"use strict";
var NS='http://www.w3.org/2000/svg';
var G={
hub:'<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0"/><path d="M5 12v8h14v-8"/><rect x="10" y="15" width="4" height="5"/>',
monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
book:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M8 4v13"/>',
radio:'<rect x="3" y="9" width="18" height="11" rx="2"/><circle cx="9" cy="14.5" r="3"/><path d="M14 13h4M14 16h4M7 9l10-5"/>',
pad:'<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="12" r=".9"/><circle cx="18" cy="14.4" r=".9"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/>',
plane:'<path d="M21 3L3 11l7 3 3 7z"/><path d="M10 14l11-11"/>',
bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
mega:'<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.4 3 4 3s3-1 4-3"/><circle cx="9" cy="10" r=".9"/><circle cx="15" cy="10" r=".9"/>',
gem:'<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18"/>',
play:'<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>',
note:'<path d="M14 4v11a3 3 0 1 1-3-3"/><path d="M14 4c0 3 2 4 5 4"/>',
chat:'<path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-6l-5 4v-4a3 3 0 0 1-2-3z"/>',
film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v14M16 5v14"/>',
cloud:'<path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
fr:'<text x="12" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor" stroke="none" font-family="Arial,sans-serif">Fr</text>'
};
function ic(g,bg,size,dark){size=size||40;return '<svg class="gi" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" aria-hidden="true"><rect width="24" height="24" rx="7" fill="'+bg+'"/><g transform="translate(4 4) scale(.667)" fill="none" stroke="'+(dark?'#222':'#fff')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:'+(dark?'#222':'#fff')+'">'+G[g]+'</g></svg>';}
var APPS=[
['دور','monitor','#11584c','/dor/'],
['المجلة','book','#e8710a','/magazine/'],
['الراديو','radio','#7b3fe4','/radio/'],
['الألعاب','pad','#2f6fd6','/games/'],
['قرآن كريم','book','#188038','https://sotamochi.pages.dev/apps/quran/'],
['الفرنسية','fr','#3b5bdb','https://sotamochi.pages.dev/apps/french/'],
['مورا','star','#d97706','/mora/'],
['أموش','smile','#00897b','/amoush/'],
['روفان','gem','#8e24aa','/rovan/'],
['سوتاموتشي شات','chat','#0b6e63','/m/'],
['سيتا','film','#188038','/seta/'],
['سيتكس','star','#0b6e63','/setax/'],
['SMT','globe','#17323b','/smt/'],
['عروض الشراكة','gem','#b45309','/offers/'],
['قارئ SMT','globe','#0b3d91','/smt-reader/'],
['ميوزك سوتاموتشي','radio','#7b3fe4','/music/'],
['SMT تعليمي','book','#e8710a','/p/edu/'],
['دعم المواهب','smile','#00897b','/smt/talents/'],
['سيفن تاتش · 7TACH','gem','#b45309','https://sotamochi.pages.dev/apps/7tach/'],
['هب','hub','#0b6e63','/hub/']
];
var SHORT=[19,18,6,11,12,14,0,1,2,3,9,4,5,7,8,10,13,15,16,17];
function $(i){return document.getElementById(i)}
function openU(u){ if(u.charAt(0)==='#'){var e=document.querySelector(u);if(e)e.scrollIntoView({behavior:'smooth'});return;} if(u.charAt(0)==='/'){if(window.sotaTab)window.sotaTab(u);else location.href=u;}else{var m=/^https:\/\/(sotamochi|sotamochi-b)\.pages\.dev(\/apps\/.*)$/i.exec(u);if(m){if(window.sotaTab)window.sotaTab(m[2]);else location.href=m[2];}else window.open(u,'_blank','noopener');} }
var DISP={'سيتكس':'Setex · سيتكس','SMT':'SMT · سيم تي','دور':'سوتا دور','المجلة':'مجلة سوتاموتشي الناطقة','مورا':'لعبة مورا','روفان':'لعبة روفان','أموش':'لعبة أموش','قرآن كريم':'خدمة قرآن كريم','الفرنسية':'خدمة اللغة الفرنسية','سيفن تاتش':'سيفن تاتش','سوتافلاي':'خدمة سوتافلاي','الإعلانات':'خدمة الإعلانات'};
var PM={};/*SM-ICONS-20261207: no /p/ launch-page redirect; icons open the real product (those /p/ pages were missing and fell back to the home page)*/
var SETHIDE_APPS={'/dor/':1,'/setax/':1,'/smt-reader/':1};/*SETHIDE:internal-tools-20261202*/
function item(a,cls){var el=document.createElement('a');el.className=cls;el.href=a[3].charAt(0)==='#'?a[3]:a[3];el.setAttribute('role','link');if(SETHIDE_APPS[a[3]])el.style.display='none';el.innerHTML=((a[3]==='/seta/'||a[3]==='/dor/')?'<img class="gi" src="'+a[3]+(a[3]==='/dor/'?'setex-icon-192.png':'icon-192.png')+'" alt="" width="'+(cls==='gh-sc'?30:36)+'" height="'+(cls==='gh-sc'?30:36)+'" style="border-radius:24%">':ic(a[1],a[2],cls==='gh-sc'?30:36,a[4]))+'<span>'+(DISP[a[0]]||a[0])+'</span>';el.onclick=function(ev){ev.preventDefault();closeAll();openU(PM[a[3]]||a[3]);};return el;}
// shortcuts row
var row=$('ghRow');SHORT.forEach(function(i){row.appendChild(item(APPS[i],'gh-sc'))});
var more=document.createElement('a');more.className='gh-sc';more.href='#';more.innerHTML='<svg class="gi" viewBox="0 0 24 24" width="30" height="30"><rect width="24" height="24" rx="7" fill="#e8eaed"/><g fill="#5f6368">'+[6,12,18].map(function(x){return [6,12,18].map(function(y){return '<circle cx="'+x+'" cy="'+y+'" r="1.5"/>'}).join('')}).join('')+'</g></svg><span>عرض المزيد</span>';more.onclick=function(e){e.preventDefault();toggle('ghAppsP')};
// apps panel
var ap=$('ghAppsP').querySelector('.gh-grid');APPS.forEach(function(a){ap.appendChild(item(a,'gh-app'))});
// panels
var PANELS=['ghAppsP','ghAcctP','ghMenuP'];
function closeAll(){PANELS.forEach(function(p){$(p).classList.remove('o')});}
function toggle(id){var was=$(id).classList.contains('o');closeAll();if(!was){$(id).classList.add('o');var f=$(id).querySelector('a,button');}}
$('ghApps').onclick=function(e){e.stopPropagation();toggle('ghAppsP')};
$('ghAcct').onclick=function(e){e.stopPropagation();toggle('ghAcctP')};
$('ghMenu').onclick=function(e){e.stopPropagation();toggle('ghMenuP')};
document.addEventListener('pointerdown',function(e){if(!e.target.closest('.gh-panel,.gh-top button'))closeAll()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
Array.prototype.forEach.call(document.querySelectorAll('.gh-x'),function(b){b.onclick=closeAll});
// menu actions
var HK='sota_hist';
function hist(){try{return JSON.parse(localStorage.getItem(HK)||'[]')}catch(e){return[]}}
window.sotaHist=function(v){try{var h=hist().filter(function(x){return x!==v});h.unshift(v);localStorage.setItem(HK,JSON.stringify(h.slice(0,12)))}catch(e){}};
function zoom(d){var z=parseFloat(localStorage.getItem('sota_zoom')||'1');z=Math.max(.8,Math.min(1.5,Math.round((z+d)*10)/10));if(d===0)z=1;localStorage.setItem('sota_zoom',String(z));document.documentElement.style.zoom=z;$('ghZ').textContent=Math.round(z*100)+'%';}
var zs=parseFloat(localStorage.getItem('sota_zoom')||'1');if(zs&&zs!==1)document.documentElement.style.zoom=zs;$('ghZ').textContent=Math.round(zs*100)+'%';
$('ghZm').onclick=function(){zoom(-.1)};$('ghZp').onclick=function(){zoom(.1)};$('ghZr').onclick=function(){zoom(0)};
$('ghNewTab').onclick=function(){closeAll();window.open('/','_blank')};
$('ghNewWin').onclick=function(){closeAll();window.open('/','_blank','popup=yes,width=1100,height=760')};
$('ghPrint').onclick=function(){closeAll();window.print()};
$('ghShare').onclick=function(){closeAll();var u=location.origin+'/';if(navigator.share){navigator.share({title:'سوتاموتشي',url:u}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){var m=$('platMsg');m.hidden=false;m.textContent='نُسخ رابط سوتاموتشي.'})}};
$('ghHelp').onclick=function(){closeAll();location.href='/magazine/'};
var dip=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dip=e});
function pageUrl(){var c=null;try{c=window.__sbCur&&window.__sbCur()}catch(e){}return location.origin+(c&&c!=='/'?c:'/')}
function dev(){var u=navigator.userAgent||'';if(/iphone|ipad|ipod/i.test(u))return 'ios';if(/android/i.test(u))return 'and';return 'desk'}
$('ghInst').onclick=function(){var h=$('ghInstH');
 if(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches){h.textContent='سوتاموتشي مثبّت على جهازك بالفعل.';h.hidden=false;return}
 if(dip){closeAll();dip.prompt();dip=null;return}
 var d=dev();h.textContent=d==='ios'?'في سفاري: اضغط زر المشاركة ثم «أضف إلى الشاشة الرئيسية».':d==='and'?'من القائمة (النقاط الثلاث) اختر «تثبيت التطبيق» أو «أضف إلى الشاشة الرئيسية».':'من شريط العنوان اضغط أيقونة التثبيت، أو من القائمة اختر «تثبيت سوتاموتشي».';h.hidden=!h.hidden};
$('ghOpenW').onclick=function(){$('ghOpenL').hidden=!$('ghOpenL').hidden};
$('ghOW1').onclick=function(e){e.preventDefault();closeAll();window.open(pageUrl(),'_blank','noopener')};
$('ghOW2').onclick=function(e){e.preventDefault();var u=pageUrl(),m=$('platMsg');function ok(){m.hidden=false;m.textContent='نُسخ الرابط. الصقه حيث تريد.';closeAll()}if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){window.prompt('انسخ الرابط',u)});else window.prompt('انسخ الرابط',u)};
var LG=[['ar','العربية'],['en','English'],['fr','Français'],['es','Español'],['de','Deutsch'],['tr','Türkçe'],['ru','Русский'],['zh-CN','中文'],['ja','日本語'],['hi','हिन्दी']];
$('ghTr').onclick=function(){var l=$('ghTrL');if(!l.childNodes.length){LG.forEach(function(x){var a=document.createElement('a');a.href='#';a.textContent=x[1];a.onclick=function(e){e.preventDefault();closeAll();if(window.__smChoose&&window.__smChoose(x[0]))return;window.open('https://translate.google.com/translate?sl=auto&tl='+x[0]+'&u='+encodeURIComponent(pageUrl()),'_blank','noopener')};l.appendChild(a)});var n=document.createElement('div');n.className='gh-empty';n.textContent='تُترجم الصفحة فورًا وتبقى الترجمة محفوظة في كل صفحاتنا.';l.appendChild(n)}l.hidden=!l.hidden};
window.SOTA_BUILD='';
(function(){function ver(){return fetch('/sw.js?b='+Date.now(),{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){var m=t.match(/orbest-v\d+/);return m?m[0]:''}).catch(function(){return ''})}
 ver().then(function(v){window.SOTA_BUILD=v});
 function chk(){ver().then(function(v){var cur=window.SOTA_BUILD;if(!v||!cur||v===cur)return;var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value)return;try{if(sessionStorage.getItem('sota_rl')===v)return;sessionStorage.setItem('sota_rl',v)}catch(e){}
  (navigator.serviceWorker?navigator.serviceWorker.getRegistration().then(function(r){return r?r.update():0}):Promise.resolve()).catch(function(){}).then(function(){location.reload()})})}
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')chk()});setInterval(chk,300000)})();
$('ghUpd').onclick=function(){var h=$('ghUpdH');h.hidden=false;h.textContent='جارٍ البحث عن نسخة جديدة...';
 fetch('/sw.js?u='+Date.now(),{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){var m=t.match(/orbest-v\d+/),v=m?m[0]:'';
  if(v&&v!==window.SOTA_BUILD){h.textContent='توجد نسخة جديدة. جارٍ التحديث...';
   var done=function(){h.textContent='تم التحديث. تُعاد التحميل الآن.';setTimeout(function(){location.reload()},700)};
   var go=function(){return (window.caches?caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}):Promise.resolve())};
   (navigator.serviceWorker?navigator.serviceWorker.getRegistration().then(function(r){return r?r.update():0}):Promise.resolve()).catch(function(){}).then(go).then(done,done)}
  else{h.textContent='أنت على آخر نسخة.'}}).catch(function(){h.textContent='تعذّر التحقق الآن. تأكد من اتصالك وحاول لاحقًا.'})};
$('ghHist').onclick=function(){var l=$('ghHistL');var h=hist();l.innerHTML='';if(!h.length){l.innerHTML='<div class="gh-empty">لا توجد عمليات بحث سابقة.</div>'}h.forEach(function(t){var a=document.createElement('a');a.href='#';a.textContent=t;a.onclick=function(e){e.preventDefault();closeAll();var q=$('platQ');q.value=t;$('platSearch').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))};l.appendChild(a)});if(h.length){var c=document.createElement('button');c.type='button';c.className='gh-clr';c.textContent='مسح السجل';c.onclick=function(){localStorage.removeItem(HK);l.innerHTML='<div class="gh-empty">تم مسح السجل.</div>'};l.appendChild(c)}l.hidden=!l.hidden};
// account: guest profile (name + small photo kept on this device) and optional account
var PK2='sota_prof',LU=null;
function prof(){try{return JSON.parse(localStorage.getItem(PK2)||'{}')}catch(e){return{}}}
function avHTML(size,fs){var p=prof(),nm=(p.name||(LU&&(LU.displayName||LU.email))||'').trim();
 if(p.photo)return '<img src="'+p.photo+'" alt="" style="width:'+size+'px;height:'+size+'px;border-radius:50%;object-fit:cover;display:block">';
 if(nm)return '<span style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:#0f8f86;color:#fff;display:inline-flex;align-items:center;justify-content:center;font:700 '+fs+'px system-ui,Arial">'+nm.charAt(0).toUpperCase()+'</span>';
 return '<svg viewBox="0 0 24 24" width="'+(size-8)+'" height="'+(size-8)+'" fill="none" stroke="#5f6368" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>';}
function paintAcct(){
 var p=prof(),nm=(p.name||(LU&&(LU.displayName||LU.email))||'').trim();
 $('ghAcct').innerHTML='<span style="display:inline-flex;width:34px;height:34px;align-items:center;justify-content:center">'+avHTML(34,16)+'</span>';
 $('ghBig').innerHTML=avHTML(58,26)+'<span class="gh-pen" id="ghPen" title="تعديل الاسم والصورة"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></span>';
 $('ghName').textContent=nm||'زائر سوتاموتشي';
 $('ghMail').textContent=LU?(LU.email||''):'محفوظ على هذا الجهاز فقط';
 $('ghAcctIn').hidden=false;$('ghAcctOut').hidden=true;
 $('ghSignOut').hidden=!LU;$('ghJoin').hidden=!!LU;$('ghSignIn').hidden=!!LU;
 $('ghPen').onclick=function(e){e.stopPropagation();edit()};$('ghBig').onclick=edit;
}
function edit(){var m=$('ghEd');if(m){m.remove()}
 m=document.createElement('div');m.id='ghEd';m.dir='rtl';
 m.style.cssText='position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,Tahoma,Arial,sans-serif';
 var p=prof();
 m.innerHTML='<div style="background:#fff;border-radius:24px;padding:22px;width:360px;max-width:100%;color:#202124"><h3 style="margin:0 0 14px;font-size:18px">اسمك وصورتك</h3>'+
 '<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><div id="edAv" style="width:72px;height:72px;border-radius:50%;background:#e8eaed;overflow:hidden;display:flex;align-items:center;justify-content:center;flex:none"></div><label style="background:#e8f0fe;color:#1a56c4;border-radius:999px;padding:10px 16px;cursor:pointer;font-weight:700;font-size:14px">اختر صورة<input id="edFile" type="file" accept="image/*" hidden></label></div>'+
 '<input id="edName" maxlength="30" placeholder="اسمك" style="width:100%;box-sizing:border-box;height:44px;border:1px solid #dadce0;border-radius:12px;padding:0 14px;font-size:16px;margin-bottom:8px">'+
 '<p style="font-size:12.5px;color:#5f6368;margin:0 0 14px;line-height:1.6">يُحفظ الاسم والصورة على هذا الجهاز فقط ولا يُرفعان. تُصغَّر الصورة إلى 256 بكسل. على جهاز مشترك قد يراها من يستخدم الجهاز نفسه.</p>'+
 '<div style="display:flex;gap:8px"><button id="edSave" type="button" style="flex:1;height:44px;border:0;border-radius:999px;background:#0f8f86;color:#fff;font:700 15px system-ui;cursor:pointer">حفظ</button><button id="edDel" type="button" style="height:44px;border:0;border-radius:999px;background:#f1f3f4;padding:0 16px;cursor:pointer;font:600 14px system-ui">إزالة الصورة</button><button id="edX" type="button" style="height:44px;border:0;border-radius:999px;background:#f1f3f4;padding:0 16px;cursor:pointer;font:600 14px system-ui">إلغاء</button></div></div>';
 document.body.appendChild(m);
 var photo=p.photo||'';function pv(){$('edAv').innerHTML=photo?'<img src="'+photo+'" style="width:100%;height:100%;object-fit:cover">':'<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#5f6368" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>'}
 pv();$('edName').value=p.name||(LU&&LU.displayName)||'';
 $('edFile').onchange=function(){var f=this.files[0];if(!f)return;var im=new Image(),u=URL.createObjectURL(f);im.onload=function(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d'),s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,256,256);photo=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(u);pv()};im.src=u};
 $('edDel').onclick=function(){photo='';pv()};
 $('edX').onclick=function(){m.remove()};m.onclick=function(e){if(e.target===m)m.remove()};
 $('edSave').onclick=function(){try{localStorage.setItem(PK2,JSON.stringify({name:$('edName').value.trim().slice(0,30),photo:photo}))}catch(e){}m.remove();paintAcct()};
}
window.__ghAcct=function(u){LU=u||null;paintAcct()};
$('ghJoin').onclick=function(e){e.preventDefault();closeAll();var j=document.getElementById('joinBtn');if(j)j.click()};
$('ghSignIn').onclick=function(e){e.preventDefault();closeAll();var j=document.getElementById('joinBtn');if(j)j.click()};
window.__ghAcct(null);
})();
(function(){
 // client sees the browser only: hide owner live strip, counters and the old home tooltip
 var KEYS=['التحكم بالبث','يشاهدون الآن','انضموا في هذه الجلسة','أوقف البث','ابدأ البث'];
 var H=document.getElementById('platHome');
 function hideUp(n){ while(n&&n.parentNode&&n.parentNode!==document.body&&!n.parentNode.contains(H)){ n=n.parentNode; } if(n&&n!==H&&!n.contains(H)){ n.style.setProperty('display','none','important'); n.setAttribute('data-hid','1'); } }
 function sweep(){
  var bar=document.getElementById('adminLiveBar'); if(bar) bar.style.setProperty('display','none','important');
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),t,hit=[];
  while((t=w.nextNode())){ var v=t.nodeValue; if(!v||v.length>60) continue; var p=t.parentNode; if(!p||(H&&H.contains(p))||p.closest('[data-hid],#sbShell,#sbFrames,.gh-panel,#sbDlP')) continue;
   if(KEYS.some(function(k){return v.indexOf(k)>-1})) hit.push(p); else if(v.trim()==='الرئيسية'&&!p.closest('a,nav,header,footer')) hit.push(p); }
  hit.forEach(hideUp);
 }
 sweep(); var n=0,iv=setInterval(function(){sweep(); if(++n>40) clearInterval(iv)},500);
 try{ new MutationObserver(function(){sweep()}).observe(document.body,{childList:true,subtree:true}); }catch(e){}
})();

;(function(){try{
var st=document.createElement('style');st.id='huiFix';
st.textContent='.plat-tag{margin-top:26px!important}.plat-search{margin-bottom:10px!important}#platVids,.plat-vids{display:none!important}';
document.head.appendChild(st);
function dedupe(){var a=document.querySelector('.gh-name-ar');if(!a)return;var t=(a.textContent||'').trim();if(t&&/^[A-Za-z][A-Za-z .\-]*$/.test(t)){a.style.display='none'}else{a.style.display=''}}
dedupe();setTimeout(dedupe,1500);setTimeout(dedupe,4000);
try{new MutationObserver(dedupe).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
}catch(e){}})();

/* side art: Safwat photo (left) and Egyptian flag (right) in the empty margins of wide screens */
(function(){try{if(document.getElementById('sideArt'))return;var s=document.createElement('style');s.id='sideArt';
s.textContent='.sa{display:none;position:fixed;top:120px;z-index:1;pointer-events:none;width:clamp(120px,calc((100vw - 890px)/2 - 22px),340px)}.sa img{display:block;width:100%;height:auto;border-radius:14px;box-shadow:0 4px 18px #0003}.sa.l img{border-radius:50%;box-shadow:none}.sa.l{left:12px}.sa.r{right:22px}@media(min-width:1100px){.sa{display:block}}';
document.head.appendChild(s);function mk(c,src,alt){var d=document.createElement('div');d.className='sa '+c;var i=document.createElement('img');i.src=src;i.alt=alt;i.loading='lazy';d.appendChild(i);document.body.appendChild(d)}
function go(){if(!document.getElementById('ghRow'))return;mk('l','/assets/seta-photo.png','Safwat Salem');mk('r','/assets/flag-egypt.svg','Egypt')}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}catch(e){}})();

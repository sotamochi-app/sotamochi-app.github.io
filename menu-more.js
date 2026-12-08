/* Sotamochi browser menu: extended Chrome-like list. Every item is a working web feature. */
(function(){try{
var P=document.getElementById('ghMenuP');if(!P||P.getAttribute('data-more'))return;P.setAttribute('data-more','1');
var $=function(i){return document.getElementById(i)};
var IC={
 hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',bm:'<path d="M6 4h12v16l-6-4-6 4z"/>',
 priv:'<path d="M4 13c1-5 3-7 8-7s7 2 8 7M3 13h18M8 17a2 2 0 1 0 0 .1M16 17a2 2 0 1 0 0 .1"/>',find:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',rel:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>',
 hard:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5M9 12h6"/>',cl:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
 app:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',fb:'<path d="M4 5h16v11H9l-5 4z"/>',qr:'<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
 pdf:'<path d="M7 3h8l4 4v14H7zM15 3v4h4"/>',read:'<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-7"/>',txt:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',back:'<path d="M5 12h14M13 6l6 6-6 6"/>',fwd:'<path d="M19 12H5M11 6l-6 6 6 6"/>'
};
function svg(k){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#5f6368" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg>'}
function closeAll(){[].forEach.call(document.querySelectorAll('.gh-panel'),function(p){p.classList.remove('o')})}
function say(t){var m=$('platMsg');if(m){m.hidden=false;m.textContent=t;clearTimeout(say.t);say.t=setTimeout(function(){m.hidden=true},4000)}else{try{alert(t)}catch(e){}}}
function jl(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function curUrl(){var c=null;try{c=window.__sbCur&&window.__sbCur()}catch(e){}return location.origin+(c&&c!=='/'?c:'/')}
function btn(id,ic,t,fn,main){var b=document.createElement('button');b.type='button';b.className='gh-mi'+(main?' gh-main':'');b.id=id;b.innerHTML=svg(ic)+t;b.onclick=function(e){e.stopPropagation();fn(b)};return b}
function hr(){return document.createElement('hr')}
function list(id){var d=document.createElement('div');d.id=id;d.className='gh-hist';d.hidden=true;return d}
function empty(l,t){l.innerHTML='<div class="gh-empty">'+t+'</div>'}
var els=[];
// navigation row
var nav=document.createElement('div');nav.className='gh-mi gh-zoom';nav.innerHTML='<span>'+svg('home')+'التنقل</span><span class="gh-zc"><button type="button" id="mmBk" aria-label="رجوع">→</button><button type="button" id="mmFw" aria-label="تقدّم">←</button><button type="button" id="mmHm" aria-label="الرئيسية">⌂</button></span>';
nav.querySelector('#mmBk').onclick=function(){var b=$('sbBack');if(b)b.click();else history.back()};
nav.querySelector('#mmFw').onclick=function(){var b=$('sbFwd');if(b)b.click();else history.forward()};
nav.querySelector('#mmHm').onclick=function(){closeAll();var b=$('sbHome');if(b)b.click();else location.href='/'};
els.push(nav,hr());
// private tab (honest: no history saved)
els.push(btn('mmPriv','priv','تبويب بدون حفظ السجل',function(){closeAll();window.open('/?private=1','_blank')}));
// bookmarks
var bml=list('mmBmL');
els.push(btn('mmBm','bm','العلامات المرجعية',function(){var l=jl('sota_bm');bml.innerHTML='';if(!l.length)empty(bml,'لا توجد علامات بعد. اضغط النجمة في شريط العنوان لإضافة الصفحة.');l.forEach(function(b){var a=document.createElement('a');a.href='#';a.textContent=b.title;a.onclick=function(e){e.preventDefault();closeAll();if(window.sotaTab)window.sotaTab(b.url,b.title);else location.href=b.url};bml.appendChild(a)});bml.hidden=!bml.hidden}),bml);
els.push(btn('mmBmAdd','bm','إضافة هذه الصفحة إلى العلامات',function(){var s=$('sbStar');if(s){s.click();closeAll();say('تم تحديث العلامة المرجعية.')}else{var k=curUrl(),l=jl('sota_bm');if(!l.some(function(b){return b.url===k})){l.push({url:k,title:(document.title||'سوتاموتشي').slice(0,24)});localStorage.setItem('sota_bm',JSON.stringify(l))}closeAll();say('تمت الإضافة إلى العلامات.')}}));
// downloads
els.push(btn('mmDl','dl','التنزيلات',function(){closeAll();var b=$('sbDl');if(b)setTimeout(function(){b.click()},50);else say('لا توجد تنزيلات بعد.')}));
els.push(hr());
// reload / hard reload
els.push(btn('mmRel','rel','إعادة تحميل الصفحة',function(){closeAll();var b=$('sbReload');if(b)b.click();else location.reload()}));
els.push(btn('mmHard','hard','إعادة تحميل كاملة (تفريغ الذاكرة المؤقتة)',function(){say('جارٍ التحميل من جديد...');var p=[];try{if(window.caches)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}))}catch(e){}try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister()}))}))}catch(e){}Promise.all(p).catch(function(){}).then(function(){var u=new URL(location.href);u.searchParams.set('v',Date.now());location.replace(u.toString())})}));
// find
var fb=document.createElement('div');fb.id='mmFind';fb.style.cssText='display:none;gap:6px;padding:6px 14px;align-items:center';fb.innerHTML='<input id="mmFq" type="search" placeholder="ابحث في الصفحة" style="flex:1;min-width:0;height:34px;border:1px solid #dadce0;border-radius:8px;padding:0 10px;font:14px system-ui"><button type="button" id="mmFg" style="height:34px;border:0;border-radius:8px;background:#e8f0fe;color:#174ea6;padding:0 12px;font-weight:700;cursor:pointer">بحث</button>';
els.push(btn('mmFindB','find','بحث في الصفحة',function(){fb.style.display=fb.style.display==='none'?'flex':'none';if(fb.style.display==='flex')setTimeout(function(){$('mmFq').focus()},30)}),fb);
function doFind(back){var q=$('mmFq').value;if(!q)return;var w=window;try{if(!w.find(q,false,!!back,true)){w.getSelection().removeAllRanges();if(!w.find(q,false,!!back,true))say('لا توجد نتائج.')}else{closeAll()}}catch(e){say('البحث غير متاح هنا.')}}
// fullscreen
els.push(btn('mmFull','full','ملء الشاشة',function(){closeAll();var d=document,e=d.documentElement;if(d.fullscreenElement){d.exitFullscreen()}else if(e.requestFullscreen){e.requestFullscreen().catch(function(){say('المتصفح لم يسمح بملء الشاشة.')})}else say('ملء الشاشة غير مدعوم على هذا الجهاز.')}));
// reading text size handled by existing zoom row; save as pdf = print
els.push(btn('mmPdf','pdf','حفظ الصفحة كملف PDF (من نافذة الطباعة)',function(){closeAll();setTimeout(function(){window.print()},100)}));
els.push(hr());
// products
els.push(btn('mmApps','app','منتجات سوتاموتشي',function(){closeAll();var b=$('ghApps');if(b)setTimeout(function(){b.click()},50)}));
els.push(btn('mmFam','app','عائلة سيتا (Seta Family)',function(){closeAll();if(window.sotaTab)window.sotaTab('/hub/#family','عائلة سيتا');else location.href='/hub/#family'}));
els.push(btn('mmOffers','app','عروض الشراكة',function(){closeAll();if(window.sotaTab)window.sotaTab('/offers/','عروض الشراكة');else location.href='/offers/'}));
els.push(btn('mmAds','app','إعلان المنتجات',function(){closeAll();if(window.sotaTab)window.sotaTab('/ads/','إعلان المنتجات');else location.href='/ads/'}));
// clear browsing data
els.push(btn('mmClr','cl','مسح بيانات التصفح (السجل والتنزيلات والعلامات)',function(b){if(!b.dataset.s){b.dataset.s='1';b.lastChild.textContent='اضغط مرة أخرى للتأكيد';setTimeout(function(){delete b.dataset.s;b.lastChild.textContent='مسح بيانات التصفح (السجل والتنزيلات والعلامات)'},4000);return}['sota_hist','sota_dl','sota_bm','sota_pins'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});closeAll();say('تم مسح السجل والتنزيلات والعلامات من هذا الجهاز. حسابك وكلمات المرور لم تتأثر.')}));
// settings sheet
els.push(btn('mmSet','set','الإعدادات',function(){closeAll();showSet()}));
els.push(hr());
// about / feedback
els.push(btn('mmFb','fb','إرسال ملاحظات',function(){closeAll();if(window.sotaTab)window.sotaTab('/feedback/','ملاحظات');else location.href='/feedback/'}));
els.push(btn('mmAbout','info','حول سوتاموتشي',function(){closeAll();showAbout()}));
var ref=$('ghHelp');if(ref){els.forEach(function(e){ref.parentNode.insertBefore(e,ref)});ref.parentNode.insertBefore(hr(),ref)}else els.forEach(function(e){P.appendChild(e)});
$('mmFg').onclick=function(){doFind(false)};$('mmFq').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();doFind(e.shiftKey)}});
// full translate language list (20)
var LGS=[['ar','العربية'],['en','English'],['fr','Français'],['es','Español'],['de','Deutsch'],['pt','Português'],['it','Italiano'],['nl','Nederlands'],['tr','Türkçe'],['ru','Русский'],['zh','中文'],['ja','日本語'],['ko','한국어'],['hi','हिन्दी'],['bn','বাংলা'],['ur','اردو'],['fa','فارسی'],['id','Indonesia'],['ms','Melayu'],['sw','Kiswahili']];
var tl=$('ghTrL');if(tl){tl.innerHTML='';LGS.forEach(function(x){var a=document.createElement('a');a.href='#';a.textContent=x[1];a.onclick=function(e){e.preventDefault();closeAll();if(window.__smChoose&&window.__smChoose(x[0]))return;window.open('https://translate.google.com/translate?sl=auto&tl='+x[0]+'&u='+encodeURIComponent(curUrl()),'_blank','noopener')};tl.appendChild(a)})}
function sheet(t,h){var o=$('mmSheet');if(o)o.remove();o=document.createElement('div');o.id='mmSheet';o.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:system-ui,Tahoma,sans-serif';o.innerHTML='<div style="background:#fff;color:#202124;border-radius:16px;width:min(420px,92vw);max-height:84vh;overflow:auto;padding:16px 18px"><div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:18px;margin-bottom:10px"><span>'+t+'</span><button type="button" id="mmX" style="border:0;background:#eee;border-radius:8px;padding:6px 12px;cursor:pointer;font-size:15px">إغلاق</button></div>'+h+'</div>';document.body.appendChild(o);o.onclick=function(e){if(e.target===o||e.target.id==='mmX')o.remove()};return o}
function showAbout(){var v=(window.SOTA_BUILD||'').replace('orbest-','');sheet('حول سوتاموتشي','<p style="line-height:1.8;margin:0 0 8px">متصفح سوتاموتشي: صفحات ومنتجات رقمية بنسخة واحدة تتحدّث تلقائيًا.</p><p style="margin:4px 0;color:#5f6368">رقم الإصدار: '+(v||'-')+'</p><p style="margin:4px 0;color:#5f6368">مالك الفكرة والمؤسس: صفوت سالم</p>')}
function showSet(){var lang=(document.documentElement.lang||'ar').slice(0,2);var h='<label style="display:block;margin:8px 0 4px;font-weight:700">اللغة</label><select id="mmLg" style="width:100%;height:40px;border:1px solid #dadce0;border-radius:8px;font-size:16px">';LGS.forEach(function(x){h+='<option value="'+x[0]+'"'+(x[0]===lang?' selected':'')+'>'+x[1]+'</option>'});h+='</select><label style="display:block;margin:14px 0 4px;font-weight:700">حجم الخط والتكبير</label><div style="display:flex;gap:8px"><button type="button" id="mmZm" class="gh-mi" style="flex:1;justify-content:center;border:1px solid #dadce0;border-radius:8px">A−</button><button type="button" id="mmZp" class="gh-mi" style="flex:1;justify-content:center;border:1px solid #dadce0;border-radius:8px">A+</button><button type="button" id="mmZr" class="gh-mi" style="flex:1;justify-content:center;border:1px solid #dadce0;border-radius:8px">↺</button></div><p style="color:#5f6368;font-size:13px;margin-top:14px">التحديث يتم تلقائيًا وبصمت. لا نتتبّع نشاطك.</p>';
var o=sheet('الإعدادات',h);o.querySelector('#mmLg').onchange=function(){var v=this.value;o.remove();if(window.__smChoose)window.__smChoose(v)};o.querySelector('#mmZm').onclick=function(){$('ghZm').click()};o.querySelector('#mmZp').onclick=function(){$('ghZp').click()};o.querySelector('#mmZr').onclick=function(){$('ghZr').click()}}
// private mode: do not save search history
if(/[?&]private=1/.test(location.search)){window.sotaHist=function(){};var pb=document.createElement('div');pb.textContent='تبويب بدون حفظ السجل';pb.style.cssText='position:fixed;bottom:8px;left:50%;transform:translateX(-50%);background:#202124;color:#fff;border-radius:999px;padding:6px 14px;font:13px system-ui;z-index:2147482000;opacity:.9';document.body.appendChild(pb)}
}catch(e){}})();

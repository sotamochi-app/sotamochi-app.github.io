/*SETHIDE:sbTabsWC:hidden-20261203-order1543 tabs+window-controls hidden; bar kept*/
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var H=$('platHome'); if(!H) return;
var SVG=function(p,s){return '<svg viewBox="0 0 24 24" width="'+(s||18)+'" height="'+(s||18)+'" fill="none" stroke="#5f6368" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'};
var css=document.createElement('style');css.textContent='#sbAW{flex:1;min-width:60px;position:relative;display:flex}#sbAW #sbAddr{width:100%;padding-inline-end:44px}#sbStar{position:absolute;inset-inline-end:2px;top:0}#sbBM{display:none;gap:6px;padding:4px 10px;background:#fff;border-bottom:1px solid #eceff1;overflow-x:auto;scrollbar-width:none}#sbBM a{flex:none;font-size:13px;color:#202124;text-decoration:none;padding:4px 12px;border-radius:14px;background:#f1f3f4;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}#sbDlP{display:none;position:fixed;top:94px;left:60px;width:320px;max-width:calc(100vw - 24px);background:#fff;border-radius:16px;box-shadow:0 4px 24px rgba(60,64,67,.28);padding:12px 14px;z-index:60;direction:rtl;font:14px system-ui,Tahoma,Arial}#sbDlP.o{display:block}#sbDlP h4{margin:0 0 8px;font-size:15px}#sbDlP a{display:block;padding:7px 0;color:#1a0dab;text-decoration:none;border-top:1px solid #f1f3f4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sbDlP small{color:#5f6368;display:block;line-height:1.6}'+
'#sbTabs,#sbWC{display:none!important}#sbShell{position:fixed;top:0;left:0;right:0;z-index:90;background:#dee1e6;font-family:system-ui,Tahoma,Arial,sans-serif;direction:rtl}'+
'#sbTabs{display:flex;align-items:flex-end;gap:2px;height:40px;padding:6px 8px 0;overflow-x:auto;scrollbar-width:none}#sbTabs::-webkit-scrollbar{display:none}'+
'.sb-tab{flex:0 1 210px;min-width:44px;height:34px;display:flex;align-items:center;gap:6px;padding:0 10px;border-radius:10px 10px 0 0;color:#3c4043;font-size:13px;cursor:pointer;background:transparent;white-space:nowrap;overflow:hidden;position:relative;border:0}'+
'.sb-tab:hover{background:rgba(255,255,255,.55)}.sb-tab.on{background:#fff;color:#202124}'+
'.sb-tab.pin{flex:0 0 40px;justify-content:center;padding:0}.sb-tab.pin .sb-t,.sb-tab.pin .sb-x{display:none}'+
'.sb-t{flex:1;overflow:hidden;text-overflow:ellipsis;text-align:start}.sb-fav{width:16px;height:16px;border-radius:4px;flex:none}'+
'.sb-x{width:20px;height:20px;border:0;background:transparent;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;flex:none}.sb-x:hover{background:rgba(0,0,0,.1)}'+
'#sbNew{width:30px;height:30px;margin:0 4px 2px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none}#sbNew:hover{background:rgba(0,0,0,.08)}'+
'#sbBar{display:flex;align-items:center;gap:4px;height:48px;padding:0 8px;background:#fff;border-bottom:1px solid #dadce0}'+
'.sb-b{width:36px;height:36px;border:0;background:transparent;border-radius:50%;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:none}.sb-b:hover{background:#f1f3f4}'+
'#sbAddr::-webkit-search-cancel-button{display:none}#sbAddr{-webkit-appearance:none;flex:1;min-width:60px;height:36px;border:0;border-radius:18px;background:#f1f3f4;padding:0 16px;font:14px system-ui,Tahoma,Arial;color:#202124;outline:none}#sbAddr:focus{background:#fff;box-shadow:0 0 0 2px #1a73e8}'+
'#sbBar .gh-ic,#sbBar .gh-av{width:36px;height:36px}#sbBar .gh-av span{width:30px;height:30px;font-size:14px}'+
'#sbFrames{position:fixed;top:var(--sbh,89px);left:0;right:0;bottom:0;z-index:40;background:#fff;display:none}#sbFrames iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff;display:none}#sbFrames iframe.on{display:block}'+
'html.sb-away #sbFrames{display:block}html.sb-away #platHome,html.sb-away #homeFoot{display:none!important}'+
'body{padding-top:var(--sbh,89px)!important}.gh-top{display:none!important}.gh-panel{position:fixed!important;top:94px!important}.gh-menu{right:auto!important;left:12px!important}.gh-apps,.gh-acct{left:12px!important}'+
'.gh-hero{padding-top:6vh!important}'+
'@media(max-width:700px){#sbShell .sb-hide{display:none}.sb-tab{flex-basis:140px}}';
css.textContent+='#sbShell #sbBar button,#sbShell #sbBar .sb-b{width:30px!important;height:30px!important;min-width:30px!important;padding:0!important;border-radius:8px!important}#sbShell #sbBar button svg{width:16px!important;height:16px!important}';css.textContent+='#sbShell #sbTabs{height:30px!important;padding:3px 6px 0!important;gap:2px!important}#sbShell .sb-tab{height:27px!important;font-size:12px!important;padding:0 8px!important;border-radius:8px 8px 0 0!important}#sbShell #sbBar{height:36px!important;gap:4px!important;padding:0 6px!important;border-bottom-width:1px!important}#sbShell .sb-b{width:30px!important;height:30px!important;border-radius:8px!important;border-width:1px!important}#sbShell .sb-b svg{width:16px!important;height:16px!important}#sbShell .sb-b img{width:20px!important;height:20px!important}#sbShell #sbAddr{height:30px!important;font-size:13px!important;border-width:1.5px!important}#sbShell #sbBM{padding:2px 8px!important}';document.head.appendChild(css);if(window.top!==window&&/[?&]shell=1/.test(location.search)){var fs3=document.createElement('style');fs3.textContent='#sbShell #sbTabs{padding-left:112px!important}';document.head.appendChild(fs3)}
var sh=document.createElement('div');sh.id='sbShell';
sh.innerHTML='<div id="sbTabs" role="tablist"></div><div id="sbBar">'+
'<button class="sb-b" id="sbHome" aria-label="الصفحة الرئيسية" title="سوتاموتشي"><img src="/assets/icons/sota.png?v=6" width="26" height="26" alt="" style="border-radius:7px"></button>'+
'<button class="sb-b sb-hide" id="sbBack" aria-label="رجوع" title="رجوع">'+SVG('<path d="M5 12h14M13 6l6 6-6 6"/>')+'</button>'+'<button class="sb-b sb-hide" id="sbFwd" aria-label="تقدّم" title="تقدّم">'+SVG('<path d="M19 12H5M11 6l-6 6 6 6"/>')+'</button>'+'<button class="sb-b sb-hide" id="sbReload" aria-label="إعادة تحميل" title="إعادة تحميل">'+SVG('<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>')+'</button>'+
'<div id="sbAW"><input id="sbAddr" name="sota-q-x" type="search" readonly onfocus="this.removeAttribute(\'readonly\')" inputmode="url" autocomplete="off" spellcheck="false" placeholder="ابحث في Sotamochi أو اكتب عنوانًا" aria-label="شريط العنوان والبحث"><button class="sb-b" id="sbStar" aria-label="إضافة إلى المفضلة" title="إضافة إلى المفضلة">'+SVG('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>')+'</button></div>'+
'<button class="sb-b sb-hide" id="sbOut" aria-label="فتح في تبويب" title="فتح في تبويب" hidden>'+SVG('<path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/>')+'</button>'+
'<button class="sb-b" id="sbPin" aria-label="تثبيت التبويب" title="تثبيت التبويب">'+SVG('<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>')+'</button>'+
'<button class="sb-b" id="sbDl" aria-label="التنزيلات" title="التنزيلات">'+SVG('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>')+'</button>'+'<button class="sb-b sb-hide" id="sbShare" aria-label="مشاركة" title="مشاركة سوتاموتشي">'+SVG('<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>')+'</button>'+
'</div>';
document.body.insertBefore(sh,document.body.firstChild);
var bm=document.createElement('div');bm.id='sbBM';sh.appendChild(bm);
var dlp=document.createElement('div');dlp.id='sbDlP';dlp.innerHTML='<h4>التنزيلات</h4><div id="sbDlL"></div>';document.body.appendChild(dlp);
var fr=document.createElement('div');fr.id='sbFrames';document.body.appendChild(fr);
function setH(){document.documentElement.style.setProperty('--sbh',(sh.offsetHeight)+'px');fr.style.top=sh.offsetHeight+'px';document.body.style.setProperty('padding-top',sh.offsetHeight+'px','important')}
var BK='sota_bm',DK='sota_dl';
function jl(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function key(){return cur&&cur.url?cur.url:'/'}
function drawBM(){var l=jl(BK);bm.innerHTML='';bm.style.display=l.length?'flex':'none';l.forEach(function(b){var a=document.createElement('a');a.textContent=b.title;a.title=b.url;a.onclick=function(){window.sotaTab(b.url,b.title)};bm.appendChild(a)});setH();starPaint()}
function starPaint(){var on=jl(BK).some(function(b){return b.url===key()});var st=$('sbStar');if(st){st.style.background=on?'#e8f0fe':'';st.querySelector('svg').setAttribute('fill',on?'#f2a900':'none');st.querySelector('svg').setAttribute('stroke',on?'#f2a900':'#5f6368')}}
window.sotaDl=function(name,url){var l=jl(DK).filter(function(d){return d.url!==url});l.unshift({name:name,url:url,at:Date.now()});try{localStorage.setItem(DK,JSON.stringify(l.slice(0,30)))}catch(e){}};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[download]');if(a&&a.href)window.sotaDl(a.getAttribute('download')||a.href.split('/').pop()||'ملف',a.href)},true);

var bar=$('sbBar');['ghApps','ghAcct','ghMenu'].forEach(function(id){var b=$(id);if(b)bar.appendChild(b)});
var PK='sota_pins',tabs=[],cur=null,seq=0;
function pins(){try{return JSON.parse(localStorage.getItem(PK)||'[]')}catch(e){return[]}}
function savePins(){try{localStorage.setItem(PK,JSON.stringify(tabs.filter(function(t){return t.pin&&t.url}).map(function(t){return{url:t.url,title:t.title}})))}catch(e){}}
function own(u){try{var x=new URL(u,location.href);return x.origin===location.origin||/\.web\.app$/.test(x.hostname)?x:null}catch(e){return null}}
function mk(url,title,pin){var t={id:'t'+(++seq),url:url||'',title:title||(url?'':'الرئيسية'),pin:!!pin,fr:null};tabs.push(t);if(url)attach(t);return t}
function attach(t){var f=document.createElement('iframe');f.setAttribute('loading','lazy');f.setAttribute('allow','fullscreen; autoplay; clipboard-write; microphone');f.src=t.url;f.onload=function(){try{var d=f.contentDocument;if(d&&d.title){t.title=d.title.replace(/\s*[|\-–].*$/,'').slice(0,40)||t.title;render()}if(f.contentWindow.location.href){var x=new URL(f.contentWindow.location.href);if(x.origin===location.origin){t.url=x.pathname+x.search;if(cur===t)$('sbAddr').value=t.url}}}catch(e){}savePins()};fr.appendChild(f);t.fr=f}
function show(t){cur=t;tabs.forEach(function(x){if(x.fr)x.fr.classList.toggle('on',x===t)});
 document.documentElement.classList.toggle('sb-away',!!t.url);
 $('sbAddr').value=t.url||'';$('sbOut').hidden=!t.url;$('sbPin').style.background=t.pin?'#e8f0fe':'';render();if(!t.url)window.scrollTo(0,0)}
function close(t){var i=tabs.indexOf(t);tabs.splice(i,1);if(t.fr)t.fr.remove();savePins();if(!tabs.length){show(mk())}else if(cur===t){show(tabs[Math.max(0,i-1)])}else render()}
function render(){var c=$('sbTabs');c.innerHTML='';var order=tabs.filter(function(t){return t.pin}).concat(tabs.filter(function(t){return!t.pin}));
 order.forEach(function(t){var d=document.createElement('div');d.className='sb-tab'+(t===cur?' on':'')+(t.pin?' pin':'');d.setAttribute('role','tab');d.title=t.title||'الرئيسية';
  d.innerHTML='<img class="sb-fav" src="/assets/icons/sota.png?v=6" alt=""><span class="sb-t"></span><button class="sb-x" aria-label="إغلاق التبويب">'+SVG('<path d="M6 6l12 12M18 6L6 18"/>',12)+'</button>';
  d.querySelector('.sb-t').textContent=t.title||'الرئيسية';
  d.onclick=function(e){if(e.target.closest('.sb-x')){close(t)}else show(t)};
  d.onauxclick=function(e){if(e.button===1)close(t)};c.appendChild(d)});
 var n=document.createElement('button');n.id='sbNew';n.setAttribute('aria-label','تبويب جديد');n.innerHTML=SVG('<path d="M12 5v14M5 12h14"/>',18);n.onclick=function(){show(mk())};c.appendChild(n)}
window.sotaTab=function(u,title){var x=own(u);if(!x){window.open(u,'_blank','noopener');return}var p=x.origin===location.origin?x.pathname+x.search:x.href;
 if(p==='/'||p==='/index.html'){var h=tabs.filter(function(t){return!t.url})[0]||mk();show(h);return}
 if(cur&&!cur.url){cur.url=p;cur.title=title||p;attach(cur);show(cur);savePins();return}show(mk(p,title))};
window.sotaNewTab=function(){show(mk())};window.__sbCur=function(){return cur&&cur.url?cur.url:'/'};
// first tab = home; restore pinned
setInterval(function(){var a=$('sbAddr');if(a&&document.activeElement!==a&&/@/.test(a.value))a.value=(cur&&cur.url)||''},500);var first=mk();pins().forEach(function(p){if(p.url)mk(p.url,p.title,true)});show(first);
$('sbHome').onclick=function(){var h=tabs.filter(function(t){return!t.url})[0]||mk();show(h)};
$('sbReload').onclick=function(){if(cur&&cur.fr){try{cur.fr.contentWindow.location.reload()}catch(e){cur.fr.src=cur.fr.src}}else location.reload()};
$('sbOut').onclick=function(){if(cur&&cur.url)window.open(cur.url,'_blank','noopener')};
$('sbPin').onclick=function(){if(!cur||!cur.url)return;cur.pin=!cur.pin;savePins();show(cur)};
$('sbShare').onclick=function(){$('ghShare').click()};
$('sbAddr').addEventListener('focus',function(){this.select()});
$('sbAddr').addEventListener('keydown',function(e){if(e.key!=='Enter')return;var v=this.value.trim();if(!v)return;
 var isU=/^(https?:\/\/|\/)/i.test(v)||/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v);
 if(isU){var u=/^(https?:\/\/|\/)/i.test(v)?v:'https://'+v;if(own(u)){window.sotaTab(u)}else{window.open(u,'_blank','noopener')}return}
 var q=$('platQ');if(q&&$('platSearch')){q.value=v;$('platSearch').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}});
$('sbStar').onclick=function(){var l=jl(BK),k=key(),i=l.findIndex(function(b){return b.url===k});if(i>-1)l.splice(i,1);else l.push({url:k,title:(cur&&cur.url?(cur.title||k):'سوتاموتشي').slice(0,24)});try{localStorage.setItem(BK,JSON.stringify(l.slice(0,20)))}catch(e){}drawBM()};
$('sbBack').onclick=function(){if(cur&&cur.fr){try{cur.fr.contentWindow.history.back()}catch(e){}}};
$('sbFwd').onclick=function(){if(cur&&cur.fr){try{cur.fr.contentWindow.history.forward()}catch(e){}}};
$('sbDl').onclick=function(ev){ev.stopPropagation();var l=jl(DK),L=$('sbDlL');L.innerHTML='';if(!l.length){L.innerHTML='<small>لا توجد تنزيلات بعد. تظهر هنا الملفات التي تنزّلها من صفحات سوتاموتشي.</small>'}l.forEach(function(d){var a=document.createElement('a');a.href=d.url;a.setAttribute('download',d.name);a.textContent=d.name;L.appendChild(a)});dlp.classList.toggle('o')};
document.addEventListener('pointerdown',function(e){if(!e.target.closest('#sbDlP,#sbDl'))dlp.classList.remove('o')},true);
var _show=show;show=function(t){_show(t);starPaint()};
window.addEventListener('resize',setH);drawBM();
if(window.top!==window&&!/[?&]shell=1/.test(location.search)){var fs2=document.createElement('style');fs2.textContent='#sbShell,#sbFrames,#sbDlP{display:none!important}body{padding-top:0!important}.gh-panel{top:10px!important}';document.head.appendChild(fs2);var _ot=window.sotaTab;window.sotaTab=function(u,t){try{var x=new URL(u,location.href);if(x.origin===location.origin){location.href=x.href;return}}catch(e){}window.open(u,'_blank','noopener')};window.sotaNewTab=function(){};setH()}
// menu new tab/window use our tabs
var nt=$('ghNewTab');if(nt)nt.onclick=function(){document.querySelectorAll('.gh-panel').forEach(function(p){p.classList.remove('o')});window.sotaNewTab()};
})();

;(function(){var c=document.createElement('style');c.textContent='#sbShell #sbTabs{height:38px!important;padding:4px 8px 0!important}#sbShell .sb-tab{height:34px!important;font-size:14px!important;padding:0 12px!important}#sbShell #sbBar{height:56px!important;gap:8px!important;padding:0 10px!important}#sbShell #sbBar button,#sbShell #sbBar .sb-b,#sbShell .sb-b{width:44px!important;height:44px!important;min-width:44px!important;border-radius:12px!important;border:1px solid #c7ccd1!important;background:#eef3f6!important}#sbShell #sbBar button svg,#sbShell .sb-b svg{width:24px!important;height:24px!important}#sbShell .sb-b img{width:28px!important;height:28px!important}#sbShell #sbAddr{height:44px!important;font-size:16px!important;border-radius:22px!important}';document.head.appendChild(c);if(window.ResizeObserver){var sh=document.getElementById('sbShell');if(sh)new ResizeObserver(function(){var h=sh.offsetHeight;document.documentElement.style.setProperty('--sbh',h+'px');document.body.style.setProperty('padding-top',h+'px','important');var f=document.getElementById('sbFrames');if(f)f.style.top=h+'px'}).observe(sh)}})();

;(function(){function add(){var bar=document.getElementById('sbBar');if(!bar||document.getElementById('sbFs'))return;var b=document.createElement('button');b.id='sbFs';b.type='button';b.title='ملء الشاشة';b.setAttribute('aria-label','ملء الشاشة');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';b.className='sb-b';b.onclick=function(){var d=document,e=d.documentElement;if(d.fullscreenElement){d.exitFullscreen&&d.exitFullscreen()}else if(e.requestFullscreen){e.requestFullscreen().catch(function(){})}};bar.insertBefore(b,bar.firstChild)}var n=0,t=setInterval(function(){add();if(document.getElementById('sbFs')||++n>40)clearInterval(t)},300)})();
;(function(){
var mq=function(q){return window.matchMedia&&matchMedia(q).matches};
if(!(mq('(display-mode: standalone)')||mq('(display-mode: fullscreen)')||mq('(display-mode: window-controls-overlay)')||navigator.standalone))return;
var sh=document.getElementById('sbShell');if(!sh)return;
var st=document.createElement('style');
st.textContent='#sbWC{position:absolute;top:0;left:0;display:flex;gap:6px;padding:4px 8px;z-index:95;direction:ltr}#sbWC button{width:44px;height:44px;border:0;border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;background:#e4e8ec;padding:0}#sbWC button:hover{background:#d3d9df}#sbWC #wcX{background:#1f9d55}#sbWC #wcX:hover{background:#17803f}#sbWC svg{width:26px;height:26px}#sbShell #sbTabs{padding-left:150px!important;min-height:52px}';
document.head.appendChild(st);
var w=document.createElement('div');w.id='sbWC';
w.innerHTML='<button id="wcF" aria-label="ملء الشاشة / استعادة" title="ملء الشاشة / استعادة"><svg viewBox="0 0 24 24" fill="none" stroke="#202124" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button><button id="wcX" aria-label="إغلاق" title="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
sh.appendChild(w);
document.getElementById('wcF').onclick=function(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}};
document.getElementById('wcX').onclick=function(){window.close()};
})();

;(function(){
var aw=document.getElementById('sbAW');if(!aw)return;if(document.getElementById('sbMail'))return;
var st=document.createElement('style');st.textContent='#sbMail{display:flex;gap:6px;flex:none;align-items:center}#sbMail a{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:20px;background:#eef3f6;border:1px solid #c7ccd1;color:#17323b;font:700 14px system-ui,Tahoma,Arial,sans-serif;text-decoration:none;white-space:nowrap}#sbMail a:hover,#sbMail a:focus-visible{background:#dbe7ec;outline:2px solid #0f8f86}@media(max-width:700px){#sbMail a span{display:none}}';
document.head.appendChild(st);
var d=document.createElement('div');d.id='sbMail';d.setAttribute('role','group');d.setAttribute('aria-label','SMT Mail · سيم تي ميل');
var ic='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#17323b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
d.innerHTML='<a href="/mail/#inbox" target="_blank" rel="noopener" title="SMT Mail · سيم تي ميل: بريد الوارد">'+ic+'<path d="M3 13h5l1 3h6l1-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/></svg><span>بريد الوارد</span></a><a href="/mail/#sent" target="_blank" rel="noopener" title="SMT Mail · سيم تي ميل: المرسل">'+ic+'<path d="M21 3L3 11l7 3 3 7z"/><path d="M10 14l11-11"/></svg><span>المرسل</span></a>';
aw.parentNode.insertBefore(d,aw);
})();

;(function(){
/* إشعار وصول بريد على الطريقة القديمة: نافذة صغيرة + نغمتان قصيرتان + عدّاد على زر الوارد. يُستدعى: SmtMail.notify({from,subject,count}) */
if(window.SmtMail)return;var cnt=0;
function beep(){try{var C=window.AudioContext||window.webkitAudioContext;var c=new C();[880,1175].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(c.destination);o.start(c.currentTime+i*.16);o.stop(c.currentTime+i*.16+.12)});setTimeout(function(){c.close()},600)}catch(e){}}
function badge(n){var a=document.querySelector('#sbMail a');if(!a)return;var b=a.querySelector('.mb');if(!n){if(b)b.remove();return}if(!b){b=document.createElement('b');b.className='mb';b.style.cssText='background:#0f8f86;color:#fff;border-radius:10px;min-width:20px;height:20px;padding:0 6px;font-size:12px;display:inline-flex;align-items:center;justify-content:center';a.appendChild(b)}b.textContent=n>99?'99+':n}
window.SmtMail={notify:function(m){m=m||{};cnt=m.count!=null?m.count:cnt+1;badge(cnt);beep();var d=document.createElement('a');d.href='/mail/#inbox';d.target='_blank';d.rel='noopener';d.setAttribute('role','alert');d.style.cssText='position:fixed;top:96px;left:16px;z-index:2147483300;width:280px;background:#c9e4c5;color:#17323b;border:3px solid #17323b;border-radius:6px;padding:10px 12px;font:700 14px/1.5 ui-monospace,Menlo,Consolas,monospace;direction:rtl;text-decoration:none;box-shadow:4px 4px 0 rgba(0,0,0,.35)';d.innerHTML='<div style="font-size:12px;letter-spacing:.5px">&#9993; SMT Mail · سيم تي ميل</div><div class="f"></div><div class="s" style="font-weight:600"></div>';d.querySelector('.f').textContent=m.from||'رسالة جديدة';d.querySelector('.s').textContent=m.subject||'';document.body.appendChild(d);setTimeout(function(){d.remove()},9000)},clear:function(){cnt=0;badge(0)}};
})();

;(function(){
function ready(){var bar=document.getElementById('sbBar');if(!bar||document.getElementById('sbWinG'))return false;
var st=document.createElement('style');
st.textContent='#sbShell #sbBar{overflow-x:auto!important;scrollbar-width:none;flex-wrap:nowrap!important}#sbShell #sbBar::-webkit-scrollbar{display:none}@media(min-width:701px){#sbShell .sb-hide{display:inline-flex!important}}#sbShell #sbAW{gap:4px;align-items:center}#sbShell #sbAW #sbAddr{width:auto!important;flex:1!important;padding-inline-end:16px!important}#sbShell #sbStar{position:static!important;flex:none}'+
'#sbWinG{display:inline-flex;gap:4px;flex:none;border-inline-start:1px solid #dadce0;padding-inline-start:6px;margin-inline-start:2px}'+
'#sbShell.sb-min #sbBar{display:none}';
document.head.appendChild(st);
var S=function(p){return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'};
var g=document.createElement('div');g.id='sbWinG';
var mn=document.createElement('button');mn.className='sb-b';mn.title='تصغير';mn.setAttribute('aria-label','تصغير');mn.innerHTML=S('<path d="M5 12h14"/>');
mn.onclick=function(){var sh=document.getElementById('sbShell');sh.classList.toggle('sb-min');var h=sh.offsetHeight;document.documentElement.style.setProperty('--sbh',h+'px');document.body.style.setProperty('padding-top',h+'px','important');var f=document.getElementById('sbFrames');if(f)f.style.top=h+'px'};
var mx=document.createElement('button');mx.className='sb-b';mx.title='تكبير';mx.setAttribute('aria-label','تكبير');mx.innerHTML=S('<rect x="5" y="5" width="14" height="14" rx="2"/>');
mx.onclick=function(){var f=document.getElementById('sbFs');if(f)f.click()};
var cl=document.createElement('button');cl.className='sb-b';cl.title='إغلاق';cl.setAttribute('aria-label','إغلاق');cl.innerHTML=S('<path d="M6 6l12 12M18 6L6 18"/>');
cl.onclick=function(){
 var standalone=(window.matchMedia&&(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches))||navigator.standalone;
 if(standalone||window.top!==window){window.close();setTimeout(function(){var h=document.getElementById('sbHome');if(h)h.click()},400);return}
 var x=document.querySelector('#sbTabs .sb-tab.on .sb-x');if(x){x.click();return}
 var h=document.getElementById('sbHome');if(h)h.click()};
g.appendChild(mn);g.appendChild(mx);g.appendChild(cl);bar.appendChild(g);
var rl=document.getElementById('sbReload');if(rl){rl.title='تنشيط الصفحة';rl.setAttribute('aria-label','تنشيط الصفحة')}
return true}
var n=0,t=setInterval(function(){if(ready()||++n>40)clearInterval(t)},300);
})();

/* SOTAPH:1 per-browser search placeholder */
(function(){
function nm(){var h=location.host;
if(/sotamochi-asia/.test(h))return{ar:'آسيا',en:'Asia'};
if(/sotamochi-europe/.test(h))return{ar:'أوروبا',en:'Europe'};
if(/sotamochi-america/.test(h))return{ar:'أمريكا',en:'America'};
if(/sotamochi-africa/.test(h))return{ar:'أفريقيا',en:'Africa'};
if(/sotamochi-australia/.test(h))return{ar:'أستراليا',en:'Australia'};
if(/sotamochi-south-america/.test(h))return{ar:'أمريكا الجنوبية',en:'South America'};
if(/sotamochi-antarctica/.test(h))return{ar:'أنتاركتيكا',en:'Antarctica'};
if(/sotahome/.test(h))return{ar:'Home',en:'Home'};
return{ar:'Sotamochi',en:'Sotamochi'}}
function set(){var e=document.getElementById('sbAddr');if(!e)return;
var lg='ar';try{lg=(localStorage.getItem('sm-lang')||document.documentElement.lang||'ar').slice(0,2)}catch(x){}
var n=nm();
var ph=lg==='ar'?('ابحث في '+n.ar+' أو اكتب عنوانًا'):('Search '+n.en+' or type an address');
if(e.getAttribute('placeholder')!==ph){e.setAttribute('placeholder',ph)}
e.setAttribute('translate','no');e.setAttribute('data-no-tr','1')}
new MutationObserver(set).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
new MutationObserver(set).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',set);else set();
window.addEventListener('load',set);
})();
/* SOTAPH:END */

/* SM-APPS-FRAME-20261207 (v2, 15:05): same-site links that would open a new browser tab (target=_blank) open inside the Sotamochi browser frame instead; href stays a real, shareable URL */
document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('download'))return;var x;try{x=new URL(a.getAttribute('href'),location.href)}catch(_){return}if(!(x.origin===location.origin||/^(sotamochi|sotamochi-b)\.pages\.dev$/i.test(x.hostname)))return;var p=x.pathname;if(!(a.target==='_blank'||p.indexOf('/apps/')===0))return;if(/\.[a-z0-9]{2,5}$/i.test(p)&&!/\.html?$/i.test(p))return;e.preventDefault();window.sotaTab(p+x.search+x.hash)});

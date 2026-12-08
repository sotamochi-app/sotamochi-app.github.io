/* Seta window for the French platform: mandatory app window with minimize, maximize, close. */
(function(){try{
if(window.__setaWin)return;window.__setaWin=1;
var SRC='https://sotamochi.pages.dev/apps/french/parlez/';
var css='#setaWin{position:fixed;z-index:2147483200;right:12px;bottom:12px;width:430px;max-width:calc(100vw - 24px);height:min(764px,calc(100vh - 170px));background:#0b1426;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;border:1px solid #2b3b55;font-family:system-ui,Tahoma,Arial,sans-serif}'
+'#setaWin .swbar{height:42px;flex:none;display:flex;align-items:center;gap:6px;padding:0 8px;background:linear-gradient(180deg,#152238,#0e1830);color:#fff;cursor:move;user-select:none;direction:ltr;touch-action:none;position:relative}'
+'#setaWin .swt{flex:1;display:flex;align-items:center;gap:8px;font:900 20px system-ui;min-width:0}'
+'#setaWin .swic{width:26px;height:26px;flex:none;border-radius:8px;background:#0f8f86;display:inline-flex;align-items:center;justify-content:center;font:900 13px system-ui;color:#fff}'
+'#setaWin .swc{border:0;background:rgba(255,255,255,.1);color:#fff;width:32px;height:30px;flex:none;border-radius:8px;font:900 16px/1 system-ui;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}'
+'#setaWin .swc.x{background:#e02424}'
+'#setaWin .swbody{flex:1;min-height:0}'
+'#setaWin iframe{border:0;width:100%;height:100%;background:#000;display:block}'
+'#setaWin.max{inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;border-radius:0}'
+'#setaPill{position:fixed;left:12px;bottom:12px;z-index:2147483200;border:0;border-radius:999px;background:#0f8f86;color:#fff;font:800 14px system-ui;padding:10px 18px;box-shadow:0 6px 20px rgba(0,0,0,.4);display:none;cursor:pointer}'
+'@media(max-width:560px){#setaWin{right:4px;left:4px;width:auto;max-width:none;bottom:8px;height:66vh}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var w=document.createElement('div');w.id='setaWin';w.setAttribute('role','dialog');w.setAttribute('aria-label','Parlez');
w.innerHTML='<div class="swbar"><span class="swt"><span style="display:flex;flex-direction:column;line-height:1.05;min-width:0"><span style="color:#22d3ee">Parlez</span><small style="font:700 11px system-ui;color:#cbd5e1">Haya Safwat Salem</small></span></span><img src="https://sotamochi.pages.dev/seta/icon-192.png" alt="" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:38px;width:auto;pointer-events:none">'
+'<button class="swc mn" type="button" title="Minimize" aria-label="Minimize Parlez">&#8211;</button>'
+'<button class="swc mx" type="button" title="Maximize" aria-label="Maximize Parlez">&#9634;</button>'
+'<button class="swc x" type="button" title="Close" aria-label="Close Parlez">&#10005;</button></div>'
+'<div class="swbody"><iframe data-src="'+SRC+'" title="Parlez" allow="autoplay; clipboard-write" loading="eager"></iframe></div>';
var pill=document.createElement('button');pill.id='setaPill';pill.type='button';pill.textContent='Parlez';pill.setAttribute('aria-label','Open Parlez');
function ready(fn){if(document.body)fn();else document.addEventListener('DOMContentLoaded',fn)}
ready(function(){document.body.appendChild(w);document.body.appendChild(pill);w.style.display='none';pill.style.display='block';var cl=false;try{cl=sessionStorage.getItem('pWinClosed')==='1'}catch(e){}if(!cl){var f0=w.querySelector('iframe');if(f0&&!f0.getAttribute('src'))f0.setAttribute('src',f0.getAttribute('data-src'));w.style.display='flex';pill.style.display='none'}});
w.querySelector('.mn').onclick=function(){w.style.display='none';pill.style.display='block'};
w.querySelector('.x').onclick=function(){w.style.display='none';pill.style.display='block';try{sessionStorage.setItem('pWinClosed','1')}catch(e){}};
var mxb=w.querySelector('.mx');function mxPaint(){var m=w.classList.contains('max');mxb.innerHTML=m?(document.documentElement.lang==='fr'?'❐ Réduire':'❐ تصغير'):'&#9634;';mxb.style.width=m?'auto':'32px';mxb.style.padding=m?'0 10px':'0';mxb.title=m?'Restore small window':'Maximize';mxb.setAttribute('aria-label',m?'Restore small Seta window':'Maximize Parlez')}
mxb.onclick=function(){w.classList.toggle('max');mxPaint()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('max')){w.classList.remove('max');mxPaint()}});
pill.onclick=function(){try{sessionStorage.removeItem('pWinClosed')}catch(e){};var f=w.querySelector('iframe');if(f&&!f.getAttribute('src'))f.setAttribute('src',f.getAttribute('data-src'));w.style.display='flex';pill.style.display='none'};
var bar=w.querySelector('.swbar');
bar.addEventListener('pointerdown',function(e){
 if(e.target.closest('.swc'))return;if(w.classList.contains('max'))return;
 var r=w.getBoundingClientRect();w.style.left=r.left+'px';w.style.top=r.top+'px';w.style.right='auto';w.style.bottom='auto';
 var sx=e.clientX,sy=e.clientY,ol=r.left,ot=r.top;
 function mv(ev){w.style.left=Math.max(-r.width+90,Math.min(innerWidth-90,ol+ev.clientX-sx))+'px';w.style.top=Math.max(0,Math.min(innerHeight-70,ot+ev.clientY-sy))+'px'}
 function up(){removeEventListener('pointermove',mv);removeEventListener('pointerup',up)}
 addEventListener('pointermove',mv);addEventListener('pointerup',up);
});
}catch(e){}})();

/* resize handles: edges and corners (pointer events, mouse and touch) */
(function(){
var st2=document.createElement('style');st2.textContent='#setaWin .rz{position:absolute;z-index:5;touch-action:none;background:transparent}#setaWin .rz.n{top:0;left:24px;right:24px;height:8px;cursor:ns-resize}#setaWin .rz.s{bottom:0;left:24px;right:24px;height:8px;cursor:ns-resize}#setaWin .rz.e{right:0;top:24px;bottom:24px;width:8px;cursor:ew-resize}#setaWin .rz.w{left:0;top:24px;bottom:24px;width:8px;cursor:ew-resize}#setaWin .rz.ne{top:0;right:0;width:24px;height:24px;cursor:nesw-resize}#setaWin .rz.nw{top:0;left:0;width:24px;height:24px;cursor:nwse-resize}#setaWin .rz.se{bottom:0;right:0;width:24px;height:24px;cursor:nwse-resize}#setaWin .rz.sw{bottom:0;left:0;width:24px;height:24px;cursor:nesw-resize}#setaWin .swbar .swc{position:relative;z-index:6}#setaWin.max .rz{display:none}@media(pointer:coarse){#setaWin .rz{display:none}}';
document.head.appendChild(st2);
var tries=0,t0=setInterval(function(){var w=document.getElementById('setaWin');if(!w||!w.parentNode){if(++tries>200)clearInterval(t0);return}clearInterval(t0);initRz(w)},50);
function initRz(w){
['n','s','e','w','ne','nw','se','sw'].forEach(function(d){
 var h=document.createElement('div');h.className='rz '+d;h.setAttribute('data-rz',d);w.appendChild(h);
 h.addEventListener('pointerdown',function(e){
  if(w.classList.contains('max'))return;e.preventDefault();e.stopPropagation();
  try{h.setPointerCapture(e.pointerId)}catch(x){}
  var r=w.getBoundingClientRect();w.style.left=r.left+'px';w.style.top=r.top+'px';w.style.right='auto';w.style.bottom='auto';w.style.width=r.width+'px';w.style.height=r.height+'px';w.style.maxWidth='none';
  var sx=e.clientX,sy=e.clientY,L=r.left,T=r.top,W=r.width,H=r.height,MW=Math.min(300,innerWidth-8),MH=260,fr=w.querySelector('iframe');if(fr)fr.style.pointerEvents='none';
  function mv(ev){var dx=ev.clientX-sx,dy=ev.clientY-sy,l=L,t=T,wd=W,ht=H;
   if(d.indexOf('e')>-1)wd=Math.min(innerWidth-L,Math.max(MW,W+dx));
   if(d.indexOf('s')>-1)ht=Math.min(innerHeight-T,Math.max(MH,H+dy));
   if(d.indexOf('w')>-1){wd=Math.max(MW,Math.min(L+W,W-dx));l=L+W-wd;if(l<0){l=0;wd=L+W}}
   if(d.indexOf('n')>-1){ht=Math.max(MH,Math.min(T+H,H-dy));t=T+H-ht;if(t<0){t=0;ht=T+H}}
   w.style.left=l+'px';w.style.top=t+'px';w.style.width=wd+'px';w.style.height=ht+'px'}
  function up(){h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);if(fr)fr.style.pointerEvents=''}
  h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
 });
});
}
})();

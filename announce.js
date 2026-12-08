/* SMT Technique | Sotamochi announcements strip, same in every browser copy.
   Reads /announcements.json (same origin). Empty list = nothing shown. Item: {id, ar, en, href?, from?, to?}
   Closing an item hides it on this device only. Text only, no prices. */
(function(){try{
if(window.top!==window)return;
var ar=(document.documentElement.lang||'ar').slice(0,2)==='ar';
fetch('/announcements.json?v='+(window.__annV||1),{cache:'no-cache'}).then(function(r){return r.ok?r.json():{items:[]}}).then(function(j){
var now=Date.now(),hid={};try{hid=JSON.parse(localStorage.getItem('smt-ann-hid')||'{}')}catch(e){}
var items=(j.items||[]).filter(function(i){return i&&i.id&&!hid[i.id]&&(!i.from||Date.parse(i.from)<=now)&&(!i.to||Date.parse(i.to)>=now)&&(i.ar||i.en)});
if(!items.length)return;
var box=document.createElement('div');box.id='smtAnn';box.setAttribute('role','region');box.setAttribute('aria-label',ar?'إعلانات':'Announcements');
box.style.cssText='position:relative;z-index:50;background:#0b3433;color:#f3fffd;font:600 14px/1.7 system-ui,Tahoma,Arial,sans-serif;padding:8px 40px 8px 12px;text-align:center;border-bottom:1px solid #1b5552';
var i=items[0],txt=(ar?i.ar:i.en)||i.ar||i.en;var el=document.createElement(i.href?'a':'span');el.textContent=txt;if(i.href){el.href=i.href;el.style.cssText='color:#f0d9a0;text-decoration:underline'}box.appendChild(el);
var sm=document.createElement('div');sm.textContent='SMT Technique | تقنيات السيميتي';sm.style.cssText='font-size:11px;opacity:.7';box.appendChild(sm);
var x=document.createElement('button');x.type='button';x.setAttribute('aria-label',ar?'إغلاق':'Close');x.textContent='×';x.style.cssText='position:absolute;top:4px;right:8px;background:none;border:0;color:#f3fffd;font-size:22px;cursor:pointer;line-height:1';
x.onclick=function(){hid[i.id]=1;try{localStorage.setItem('smt-ann-hid',JSON.stringify(hid))}catch(e){}box.remove()};box.appendChild(x);
document.body.insertBefore(box,document.body.firstChild)}).catch(function(){});
}catch(e){}})();

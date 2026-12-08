/* SMT Technique label, shared. Adds one small footer line to any page that lacks it.
   Text only: "SMT Technique | تقنيات السيميتي". No photo, no brand name, safe for client pages. */
(function(){try{
if(window.top!==window)return;
var T='SMT Technique | تقنيات السيميتي';
function has(){var t=(document.body&&document.body.innerText)||'';return /SMT Technique/i.test(t)||t.indexOf('تقنيات السيميتي')>-1||document.getElementById('smtLabel')}
function add(){if(has())return;var d=document.createElement('div');d.id='smtLabel';d.setAttribute('translate','no');d.textContent=T;
d.style.cssText='display:block;clear:both;text-align:center;font:600 13px/1.6 system-ui,Tahoma,Arial,sans-serif;color:#6b7a8c;padding:10px 12px 14px;direction:ltr;letter-spacing:.2px;background:transparent';
(document.body||document.documentElement).appendChild(d)}
if(document.readyState==='complete')setTimeout(add,600);else addEventListener('load',function(){setTimeout(add,900)});
}catch(e){}})();

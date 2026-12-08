/* شريط تنقل ثابت: رجوع، تقدم، تحديث، الرئيسية. يظهر في كل صفحة داخلية، ولا يظهر في الصفحة الرئيسية (لها شريطها) ولا داخل الإطارات. */
(function(){
if(window.__smtNav)return;window.__smtNav=1;
try{if(window.top!==window)return}catch(e){return}
var p=location.pathname;
if(p==="/"||p==="/index.html"||/^\/(admin|t)(\/|$)/.test(p))return;
if(document.querySelector('script[src*="browser-shell.js"]'))return;
function go(){
if(document.getElementById("smtNav"))return;
var st=document.createElement("style");st.id="smtNavCss";
st.textContent="#smtNav{position:fixed;top:0;left:0;right:0;height:44px;z-index:2147483000;background:#17323b;display:flex;align-items:center;gap:6px;padding:0 8px;direction:ltr;box-shadow:0 1px 6px rgba(0,0,0,.35);font-family:system-ui,Arial,sans-serif}#smtNav button{width:38px;height:34px;border:0;border-radius:8px;background:rgba(255,255,255,.12);color:#fff;font:700 20px/1 system-ui,Arial;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}#smtNav button:hover,#smtNav button:focus-visible{background:rgba(255,255,255,.28);outline:0}#smtNav .rf{width:auto!important;padding:0 12px!important;font-size:12.5px!important;font-weight:700!important;white-space:nowrap}@media(max-width:520px){#smtNav .t{display:none}}#smtNav .t{margin-inline-start:auto;color:#fff;font:700 13px system-ui,Arial;letter-spacing:1.5px;opacity:.9;padding-right:6px}html{scroll-padding-top:52px}body{margin-top:44px!important}";
document.head.appendChild(st);
var n=document.createElement("div");n.id="smtNav";n.setAttribute("role","navigation");n.setAttribute("aria-label","Navigation");
function b(l,t,f){var x=document.createElement("button");x.type="button";x.textContent=l;x.title=t;x.setAttribute("aria-label",t);x.addEventListener("click",f);n.appendChild(x);return x}
b("\u2190","Back / رجوع",function(){if(history.length>1)history.back();else location.href="/"});
b("\u2192","Forward / تقدم",function(){history.forward()});
var rf=b("تنشيط الصفحة","تنشيط الصفحة",function(){location.reload()});rf.className="rf";
b("\u2302","Home / الرئيسية",function(){location.href="/"});
var s=document.createElement("span");s.className="t";s.textContent="SMT · Sotamochi";n.appendChild(s);
document.body.insertBefore(n,document.body.firstChild)}
if(document.body)go();else document.addEventListener("DOMContentLoaded",go);
/* الروابط الخارجية تُفتح في نافذة/تبويب جديد حتى تبقى هذه الصفحة ويمكن العودة إليها */
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(!/^https?:\/\//i.test(h))return;try{var u=new URL(h,location.href);if(u.origin!==location.origin){a.target="_blank";a.rel="noopener noreferrer"}}catch(x){}},true);
})();

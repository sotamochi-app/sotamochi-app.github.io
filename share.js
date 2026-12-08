/* SMT Technique: Share button. Web Share API with copy-link fallback. Free, no backend. The recipient lands on the same page/product link.
   - Any page: floating Share button sharing this page's own address.
   - Hub: a Share button on every product card (link /hub/#CODE) and market product (link /hub/#p-ID). */
(function(){
if(window.__smShare)return;window.__smShare=1;
var ar=(document.documentElement.lang||"ar").slice(0,2)==="ar";
var TXT={share:["مشاركة","Share"],copied:["تم نسخ الرابط","Link copied"],copy:["انسخ هذا الرابط","Copy this link"]};
var D=window.__I18N=window.__I18N||{};D.en=D.en||{};D.en["مشاركة"]="Share";D.en["تم نسخ الرابط"]="Link copied";D.en["انسخ هذا الرابط"]="Copy this link";
function toast(m){var t=document.createElement("div");t.setAttribute("role","status");t.textContent=m;t.style.cssText="position:fixed;bottom:70px;inset-inline:0;margin:auto;width:fit-content;max-width:90vw;z-index:100001;background:#12202b;color:#fff;padding:10px 18px;border-radius:999px;font:600 14px system-ui,Tahoma,Arial,sans-serif";document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
function share(url,title){
 var data={title:title||document.title,url:url};
 if(navigator.share){navigator.share(data).catch(function(){})}
 else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){toast(TXT.copied[0])},function(){window.prompt(TXT.copy[0],url)})}
 else{try{var i=document.createElement("input");i.value=url;document.body.appendChild(i);i.select();document.execCommand("copy");i.remove();toast(TXT.copied[0])}catch(e){window.prompt(TXT.copy[0],url)}}
 return false}
window.smtShare=share;
function btn(url,title,cls){var b=document.createElement("button");b.type="button";b.className="smShare "+(cls||"");b.setAttribute("data-share","1");b.textContent=TXT.share[0];b.style.cssText="border:1.5px solid #0f8f86;background:#fff;color:#0b6e63;border-radius:999px;padding:7px 16px;font:700 14px system-ui,Tahoma,Arial,sans-serif;cursor:pointer;margin:8px 0 0";b.onclick=function(e){e.preventDefault();e.stopPropagation();share(url,title)};return b}
var path=location.pathname;
var isHub=/^\/hub(\/|$)/.test(path);
function base(){return location.origin+"/hub/"}
function hubPass(){
 [].forEach.call(document.querySelectorAll(".card"),function(c){if(c.querySelector("[data-share]"))return;var m=(c.textContent||"").match(/(SMT|MKT)-\d{3}/);if(!m)return;var h=c.querySelector("h3,h2,.cname");c.appendChild(btn(base()+"#"+m[0],h?h.textContent.trim():m[0]))});
 [].forEach.call(document.querySelectorAll("#market section[data-id]"),function(s){if(s.querySelector("[data-share]"))return;var id=s.getAttribute("data-id"),h=s.querySelector("h2");s.appendChild(btn(base()+"#p-"+id,h?h.textContent.trim():id))})
}
if(isHub){hubPass();setInterval(hubPass,900)}
else{
 var f=btn(location.origin+path,document.title,"smFloat");f.style.cssText+=";position:fixed;bottom:14px;inset-inline-start:14px;z-index:99980;box-shadow:0 2px 10px #0003;margin:0";
 if(document.body)document.body.appendChild(f);else addEventListener("DOMContentLoaded",function(){document.body.appendChild(f)})}
})();

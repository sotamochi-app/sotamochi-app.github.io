/* SMT Technique: shows a seller's chosen clauses (and optional photo/phone/description) on product pages and Hub/market cards.
   Seller = a member. Page-level: <meta name="smt-seller" content="MEMBER_UID">. Card-level: data-smt-seller="MEMBER_UID" on a section.
   Reads the member's published file via smt-store.js (/member-data/..., no Firebase). Only ticked clauses are shown. No seller set = nothing is added. */
(function(){
var cache={};
function load(uid){if(cache[uid])return cache[uid];if(!window.smtStore)return Promise.resolve(null);return cache[uid]=window.smtStore.read(uid).then(function(d){if(!d)return null;var c={};(d.policy||[]).forEach(function(k){c[k]=1});return{name:d.name||"",id:d.smtId||"",phone:d.phone||"",work:d.work||"",photo:d.photo||"",clauses:c}})}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function put(host,uid,after){if(!uid||host.querySelector(".smt-seller")||host.getAttribute("data-ssb")===uid)return;host.setAttribute("data-ssb",uid);load(uid).then(function(p){if(!p||!window.smtSeller)return;var inner=window.smtSeller.pub(p);var head=(p.name||p.id)?'<div style="font-weight:700;margin:6px 0" data-no-tr>'+esc(p.name)+(p.id?' <span dir="ltr" style="font:12px monospace;opacity:.8">'+esc(p.id)+'</span>':'')+'</div>':"";if(!inner&&!head)return;var d=document.createElement("div");d.className="smt-seller";d.setAttribute("data-no-tr","");d.style.cssText="margin:12px auto;max-width:720px;padding:10px;text-align:start";d.innerHTML=head+inner;if(after&&after.parentNode)after.parentNode.insertBefore(d,after.nextSibling);else host.appendChild(d)})}
function run(){var m=document.querySelector('meta[name="smt-seller"]');if(m&&m.content)put(document.querySelector("main")||document.body,m.content,null);[].forEach.call(document.querySelectorAll("[data-smt-seller]"),function(e){put(e,e.getAttribute("data-smt-seller"),null)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
new MutationObserver(function(){run()}).observe(document.documentElement,{childList:true,subtree:true});
})();

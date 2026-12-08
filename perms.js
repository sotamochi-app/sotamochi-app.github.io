/* SMT Technique: member consent screen "Digital Information Technology" (ads in the member's name). Staged, not deployed.
   - Join: the permissions prompt must be accepted (items marked Required) before the account is created.
   - Existing members: the same prompt appears at next sign-in.
   - Profile: "My permissions" lets the member change or cancel any permission; cancelling stops future use.
   - Flags are kept on this device and logged to the existing leads endpoint (type "perms") with a timestamp and version.
   - window.smtPerms.canPublish(kind) is the check to call before anything of a member is published (kind: "ad" | "repost" | "paid-offer").
   Text source is Arabic (the translation layer translates Arabic text); the exact English wording is registered in window.__I18N.en. */
(function(){
if(window.smtPerms)return;
var V="perms-v1",KEY="smx-perms",EP="https://sota-leads.safwatbenali.workers.dev/lead";
var T={
 title:["تكنولوجيا المعلومات الرقمية","Digital Information Technology"],
 intro:["العضوية مجانية. بالموافقة على البنود أدناه، تقبل أنها جزء من ميزات تكنولوجيا المعلومات الرقمية في المنصة، بما في ذلك الترويج لأعمال الأعضاء. يرجى السماح بالبنود المطلوبة للانضمام، ويمكنك تغيير اختيارك لاحقًا من ملفك الشخصي.","Membership is free. By allowing the items below, you agree to them as part of the platform's digital information technology features, including promotion of members' work. Please allow the items marked Required to join. You can change your choices later in your profile."],
 ads:["يمكن لسوتاموتشي إنشاء إعلانات باسمي، دون أي رسوم عليّ.","Sotamochi may create ads in my name. This is free for me."],
 repost:["يمكن لسوتاموتشي إعادة نشر منشوراتي.","Sotamochi may share my posts again."],
 stop:["يمكن لسوتاموتشي نشر إعلاني أو إيقافه في أي وقت.","Sotamochi may publish or stop my ad at any time."],
 paid:["يمكن لسوتاموتشي أن تعرض عليّ لاحقًا نسخة مدفوعة من خدمة الإعلانات، ولي حرية القبول أو الرفض.","Sotamochi may offer me a paid version of the ad service later. I can accept or decline."],
 req:["مطلوب","Required"],
 all:["السماح بالكل","Allow all"],
 sel:["السماح بالمحدد","Allow selected"],
 save:["حفظ التغييرات","Save changes"],
 foot:["يمكنك تغيير أو إلغاء أي بند في أي وقت من ملفك الشخصي ضمن «تكنولوجيا المعلومات الرقمية». الإلغاء يوقف الاستخدام مستقبلًا.","You can change or cancel any item at any time in your profile under Digital Information Technology. Cancelling stops future use."],
 decline:["لا أوافق وأخرج","I do not agree, sign me out"],
 mine:["🔐 تكنولوجيا المعلومات الرقمية","🔐 Digital Information Technology"],
 need:["يرجى السماح بالبنود المطلوبة للمتابعة.","Please allow the Required items to continue."],
 sample:["إعلانك التجريبي المجاني جاهز","Your free sample ad is ready"],
 like:["أعجبني، اعرضوا عليّ الترويج المدفوع","I like it, tell me about the paid promotion"],
 cancel:["لا أوافق","I do not agree"],
 notnow:["ليس الآن","Not now"]
};
var D=window.__I18N=window.__I18N||{};D.en=D.en||{};Object.keys(T).forEach(function(k){D.en[T[k][0]]=T[k][1]});
function rd(){try{var o=JSON.parse(localStorage.getItem(KEY)||"null");return o&&o.v===V?o:null}catch(e){return null}}
function dev(){try{var d=localStorage.getItem("smx-dev");if(!d){d="d"+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem("smx-dev",d)}return d}catch(e){return"d0"}}
function who(){var n=document.getElementById("myName");return n?String(n.textContent||"").trim():""}
function log(action,p,extra){try{fetch(EP,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({type:"perms",product:"perms",action:action,name:who()||"member",contact:dev().replace(/[^a-z0-9]/g,"").slice(0,24)+"@sotamochi.pages.dev",hp:"",page:location.host+location.pathname,device:dev(),version:V,at:new Date().toISOString(),flags:p},extra||{}))})}catch(e){}}
function ok(p){return !!(p&&p.ads&&p.stop)}
function save(p,action){var o={v:V,at:new Date().toISOString(),p:p};try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}log(action,p);return o}
window.smtPerms={
 get:function(){var o=rd();return o?{version:o.v,at:o.at,flags:o.p}:null},
 canPublish:function(kind){var o=rd();if(!o)return false;var p=o.p;if(kind==="ad")return !!(p.ads&&p.stop);if(kind==="repost")return !!p.repost;if(kind==="paid-offer")return !!p.paid;return false}
};
function css(){if(document.getElementById("smxPcss"))return;var s=document.createElement("style");s.id="smxPcss";s.textContent="#smxP{position:fixed;inset:0;z-index:100000;background:rgba(8,14,28,.72);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl;font-family:system-ui,Tahoma,Arial,sans-serif}#smxP .bx{background:#fff;color:#12202b;border-radius:18px;max-width:440px;width:100%;max-height:92vh;overflow:auto;padding:18px 18px 14px;box-shadow:0 10px 40px #0006}#smxP h2{margin:0 0 6px;font-size:21px}#smxP p.i{margin:0 0 12px;font-size:14px;line-height:1.7;color:#4a5a66}#smxP label{display:flex;gap:10px;align-items:flex-start;padding:10px 4px;border-top:1px solid #e3e8ec;font-size:15px;line-height:1.6;cursor:pointer}#smxP input{width:22px;height:22px;margin-top:2px;accent-color:#0f8f86;flex:none}#smxP .rq{display:inline-block;background:#fde7c0;color:#7a4a00;border-radius:999px;font-size:11px;font-weight:700;padding:1px 8px;margin-inline-start:6px}#smxP .bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#smxP button{flex:1;min-width:140px;border:0;border-radius:12px;padding:13px 10px;font:700 15px system-ui,Tahoma,Arial,sans-serif;cursor:pointer;background:#0f8f86;color:#fff}#smxP button.g{background:#e8eef2;color:#12202b}#smxP button:disabled{opacity:.45;cursor:not-allowed}#smxP .ft{margin-top:10px;font-size:12.5px;color:#5b6b77;line-height:1.6}#smxP .er{color:#b3261e;font-size:13px;min-height:18px}";document.head.appendChild(s)}
function modal(mode,done){
 css();var old=document.getElementById("smxP");if(old)old.remove();
 var cur=(rd()||{}).p||{ads:0,repost:0,stop:0,paid:0};
 var d=document.createElement("div");d.id="smxP";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");
 var rows=[["ads",1],["repost",0],["stop",1],["paid",0]];
 var h='<div class="bx"><h2>'+T.title[0]+'</h2><p class="i">'+T.intro[0]+'</p>';
 rows.forEach(function(r){h+='<label><input type="checkbox" data-k="'+r[0]+'"'+((mode!=="edit"&&r[1])||cur[r[0]]?" checked":"")+'><span>'+T[r[0]][0]+(r[1]?'<i class="rq">'+T.req[0]+'</i>':'')+'</span></label>'});
 h+='<div class="er" id="smxPe"></div><div class="bt">';
 if(mode==="edit")h+='<button id="smxPs">'+T.save[0]+'</button><button class="g" id="smxPn">'+T.notnow[0]+'</button>';
 else{h+='<button id="smxPa">'+T.all[0]+'</button><button class="g" id="smxPs">'+T.sel[0]+'</button>';if(mode==="member")h+='<button class="g" id="smxPd">'+T.decline[0]+'</button>';if(mode==="join")h+='<button class="g" id="smxPc">'+T.cancel[0]+'</button>'}
 h+='</div><p class="ft">'+T.foot[0]+'</p></div>';d.innerHTML=h;document.body.appendChild(d);
 function read(){var p={};[].forEach.call(d.querySelectorAll("input[data-k]"),function(i){p[i.getAttribute("data-k")]=i.checked?1:0});return p}
 function fin(p,act){if(mode!=="edit"&&!ok(p)){document.getElementById("smxPe").textContent=T.need[0];return}save(p,act);d.remove();if(done)done(p)}
 var a=document.getElementById("smxPa");if(a)a.onclick=function(){fin({ads:1,repost:1,stop:1,paid:1},"allow-all")};
 document.getElementById("smxPs").onclick=function(){var p=read();fin(p,mode==="edit"?(ok(p)?"update":"withdraw"):"allow-selected")};
 var n=document.getElementById("smxPn");if(n)n.onclick=function(){d.remove()};
 var cc=document.getElementById("smxPc");if(cc)cc.onclick=function(){d.remove()};/* join: no account created, nothing logged */
 if(mode==="join")d.addEventListener("click",function(e){if(e.target===d)d.remove()});
 var dc=document.getElementById("smxPd");if(dc)dc.onclick=function(){log("declined",{});d.remove();window.dispatchEvent(new Event("orb-logout"))};
}
window.smtPerms.open=modal;
/* 1) join gate: intercept the create-account buttons while the terms row is visible (join mode) */
document.addEventListener("click",function(e){
 var t=e.target,m=t&&t.closest&&t.closest("#authModal");if(!m)return;
 var b=t.closest("button");if(!b||b.id==="authClose"||b.id==="authSwitch"||b.closest("#authSwitch"))return;
 var tr=document.getElementById("termsRow");if(!tr||tr.classList.contains("hidden")||tr.offsetParent===null)return;
 if(ok((rd()||{}).p))return;
 e.preventDefault();e.stopImmediatePropagation();
 modal("join",function(){b.click()});
},true);
/* 2) existing members: at next sign-in */
var asked=false;
function chk(){var av=document.getElementById("avatarBtn");if(!av||av.classList.contains("hidden")||getComputedStyle(av).display==="none")return;
 if(ok((rd()||{}).p)){sample();return}
 if(asked||document.getElementById("smxP"))return;asked=true;modal("member",function(){asked=false})}
/* 3) profile entry */
function prof(){var c=document.getElementById("profCard");if(!c||c.querySelector("#smxPm"))return;var o=document.getElementById("profOut");if(!o)return;
 var b=document.createElement("button");b.id="smxPm";b.textContent=T.mine[0];b.style.cssText="width:100%;padding:10px;border-radius:12px;background:var(--line,#eee);color:inherit;font-weight:700;margin-bottom:8px";
 b.onclick=function(){c.remove();modal("edit")};o.parentNode.insertBefore(b,o)}
/* 4) free sample ad then paid offer: shows only if the owner published a sample for this member in /samples.json (keyed by display name); the member decides */
var sd=false;
function sample(){if(sd)return;sd=true;var nm=who();if(!nm)return;
 fetch("/samples.json?t="+Math.floor(Date.now()/600000)).then(function(r){return r.ok?r.json():[]}).then(function(a){
  var s=(a||[]).filter(function(x){return x&&x.member===nm&&x.title})[0];if(!s||localStorage.getItem("smx-sample-"+s.id))return;
  var bar=document.createElement("div");bar.setAttribute("role","status");bar.style.cssText="position:fixed;bottom:0;inset-inline:0;z-index:99990;background:#0b1f4a;color:#fff;padding:12px 14px;font:600 15px system-ui,Tahoma,Arial;text-align:center;direction:rtl";
  bar.innerHTML=T.sample[0]+': <b></b> <button id="smxSy" style="margin:6px 4px;border:0;border-radius:10px;padding:8px 14px;background:#f9c96b;font-weight:700">'+T.like[0]+'</button><button id="smxSn" style="border:0;border-radius:10px;padding:8px 14px;background:#e8eef2;font-weight:700">'+T.notnow[0]+'</button>';
  bar.querySelector("b").textContent=s.title;document.body.appendChild(bar);
  document.getElementById("smxSy").onclick=function(){log("sample-interest",{},{sample:s.id});localStorage.setItem("smx-sample-"+s.id,"y");bar.remove()};
  document.getElementById("smxSn").onclick=function(){log("sample-declined",{},{sample:s.id});localStorage.setItem("smx-sample-"+s.id,"n");bar.remove()}
 }).catch(function(){})}
setInterval(function(){chk();prof()},1200);
})();

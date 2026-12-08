/* أوامر صوتية تنفّذ فعلاً: يوتيوب (بحث)، الأغاني، البريد (الوارد/المرسل)، فتح التطبيقات بالاسم. */
(function(){
if(window.SotaVoice)return;
function norm(t){return String(t||'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim()}
var LEAD=/^(?:(?:من فضلك|لو سمحت|يا سوتا|سوتا)\s+)?(?:(?:افتح|شغل|ابحث عن|ابحث|دور على|دور|ورني|ورينا|اذهب الي|روح الي|اريد|ابي|ابغي|عايز|عاوز|open|play|search for|search|go to|show me|show)\s+)+/;
var YT=/(?:^|\s)(?:على |في |عبر |علي |من |on |in )?(?:يوتيوب|يوتوب|يوتيوبر|youtube|you tube)(?:\s|$)/;
function toast(msg,url,label){var b=document.getElementById('svcToast');if(!b){b=document.createElement('div');b.id='svcToast';b.setAttribute('role','status');b.style.cssText='position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:2147483200;background:#17323b;color:#fff;padding:12px 16px;border-radius:14px;font:700 15px system-ui,Tahoma,Arial,sans-serif;direction:rtl;max-width:92vw;box-shadow:0 6px 24px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center';document.body.appendChild(b)}
b.innerHTML='';var s=document.createElement('span');s.textContent=msg;b.appendChild(s);if(url){var a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label||'افتح';a.style.cssText='background:#0f8f86;color:#fff;padding:9px 16px;border-radius:10px;text-decoration:none;min-height:40px;display:inline-flex;align-items:center';b.appendChild(a)}
b.style.display='flex';clearTimeout(b.__t);b.__t=setTimeout(function(){b.style.display='none'},url?20000:5000)}
function openExt(u,msg){var w=null;try{w=window.open(u,'_blank','noopener')}catch(e){}toast(msg,w?null:u,'اضغط هنا للفتح')}
function parse(text){
 var t=norm(text);if(!t)return null;var r=t.replace(LEAD,'').trim();
 if(/^(?:ال)?(?:بريد )?(?:ال)?وارد$|^inbox$|^بريد الوارد$|^صندوق الوارد$|(?:سيم تي ميل|smt mail).*(?:وارد|inbox)/.test(r)||/(?:بريد|ميل|mail).*(?:وارد|inbox)/.test(r))return {m:'جارٍ فتح بريد الوارد',run:function(){openExt('/mail/#inbox','جارٍ فتح بريد الوارد')}};
 if(/(?:بريد|ميل|mail).*(?:مرسل|صادر|sent)|^(?:ال)?(?:بريد )?(?:ال)?(?:مرسل|صادر)$|^sent$/.test(r))return {m:'جارٍ فتح البريد المرسل',run:function(){openExt('/mail/#sent','جارٍ فتح البريد المرسل')}};
 if(YT.test(' '+r+' ')){var q=(' '+r+' ').replace(YT,' ').replace(/\s(?:على|في|عبر|علي|عن|من|الي|ل)\s/g,' ').replace(/\s+/g,' ').trim();
  if(q)return {m:'أبحث في يوتيوب عن: '+q,run:function(){openExt('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'أبحث في يوتيوب عن: '+q)}};
  return null}
 if(/^(?:ال)?(?:اغاني|اغنيه|اغان|songs?|music|موسيقي|طرب)(?: سوتا| smt)?$/.test(r))return {m:'أعرض قناة الأغاني SMT 1',run:function(){var b=document.querySelector('#glTv .gl-tabs button[data-ch="1"]');if(b){b.click();var t=document.getElementById('glTv');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}else location.href='/#glTv'}};
 if(r.length>=2){var best=null,els=document.querySelectorAll('#ghRow a,.gh-app,.gh-sc');for(var i=0;i<els.length&&!best;i++){var e=els[i],l=norm(e.innerText||e.textContent||'');if(!l)continue;var r2=r.replace(/^ال/,'');if(l===r||l.indexOf(r)>-1&&r.length>=3||l.indexOf(r2)>-1&&r2.length>=3||r.indexOf(l)>-1&&l.length>=3)best=e;}
  if(best){var nm=(best.innerText||'').trim();return {m:'جارٍ فتح: '+nm,run:function(){best.click()}}}}
 return null}
function exec(text){var p=parse(text);if(!p)return false;toast(p.m);try{p.run()}catch(e){}return true}
window.SotaVoice={exec:exec,parse:parse};
/* ربط زر الأوامر الصوتية (A): يتحقق أولاً ثم ينفّذ */
var hook=[{}];hook[0]={};var o={};o[Symbol.match]=function(s){return parse(s)?[s]:null};
window.A11Y_CMDS=(window.A11Y_CMDS||[]).concat([[o,function(m,s){exec(s)},'تم']]);
})();

(function(){
if(window.__a11y)return;window.__a11y=1;
var K='sotaA11y',S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var st=document.createElement('style');
st.textContent='html.a11y-lg body{zoom:1.15}html.a11y-lg2 body{zoom:1.3}html.a11y-hc{filter:contrast(1.4) brightness(1.05)}html.a11y-hc a,html.a11y-hc button{outline:2px solid currentColor;outline-offset:1px}'+
'#a11yB{position:fixed;z-index:2147483000;width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:#11584c;color:#fff;font:700 16px/1 system-ui,sans-serif;cursor:pointer}'+
'#a11yP{position:fixed;z-index:2147483001;background:#11584c;color:#fff;border:2px solid #fff;border-radius:14px;padding:12px;width:230px;font:600 15px/1.5 "Noto Kufi Arabic",Tajawal,system-ui,sans-serif;direction:rtl;box-shadow:0 6px 24px #0008}'+
'#a11yP button{display:block;width:100%;margin:6px 0;padding:10px;border-radius:10px;border:2px solid #fff;background:#fff;color:#11584c;font:inherit;cursor:pointer}#a11yP button[aria-pressed=true]{background:#f5ecd0;border-color:#f5ecd0}#a11yM{min-height:20px;font-size:13px;font-weight:500}';
document.head.appendChild(st);
var R=document.documentElement;
function apply(){R.classList.toggle('a11y-lg',S.lg==1);R.classList.toggle('a11y-lg2',S.lg==2);R.classList.toggle('a11y-hc',!!S.hc)}
apply();
var G={'#lvBtn':'لايف','#acct':'الحساب','#upBtn':'رفع فيديو'};
function label(){
 var q=document.querySelectorAll('button,a[href],a[role],input,select,textarea,[role=button],video,img');
 for(var i=0;i<q.length;i++){var e=q[i];if(e.closest('#a11yP'))continue;
  if(e.tagName==='IMG'){if(!e.hasAttribute('alt'))e.setAttribute('alt','');continue}
  if(e.getAttribute('aria-label')||e.getAttribute('aria-labelledby'))continue;
  if(e.tagName==='VIDEO'){e.setAttribute('aria-label','مقطع فيديو');continue}
  var t=(e.textContent||'').replace(/\s+/g,' ').trim();
  if(!t||/^[^\u0600-\u06FFA-Za-z0-9]+$/.test(t)){t=e.getAttribute('title')||e.getAttribute('placeholder')||(e.id&&G['#'+e.id])||'';}
  if(!t&&e.tagName==='INPUT')t=e.type==='file'?'اختيار ملف':'حقل إدخال';
  if(!t)t=e.getAttribute('data-l')||'زر';
  if(e.tagName==='INPUT'||e.tagName==='SELECT'||e.tagName==='TEXTAREA'||t)e.setAttribute('aria-label',t.slice(0,60));
  if(e.tagName!=='A'&&e.tagName!=='BUTTON'&&e.tagName!=='INPUT'&&e.tagName!=='SELECT'&&e.tagName!=='TEXTAREA'&&!e.getAttribute('role'))e.setAttribute('role','button');
 }
 document.querySelectorAll('[onclick]:not(button):not(a):not([role])').forEach(function(e){e.setAttribute('role','button');if(!e.hasAttribute('tabindex'))e.tabIndex=0});
}
var tm;function sched(){clearTimeout(tm);tm=setTimeout(label,300)}
function boot(){label();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});ui()}
// UI
var P,B,MS;
function ui(){
 B=document.createElement('button');B.id='a11yB';B.type='button';B.textContent='A+';B.setAttribute('aria-label','خيارات سهولة الاستخدام');B.setAttribute('aria-expanded','false');
 var pos=window.A11Y_POS||'bottom:78px;left:10px';B.style.cssText=pos;
 P=document.createElement('div');P.id='a11yP';P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-label','خيارات سهولة الاستخدام');
 P.innerHTML='<button type="button" id="a11yLg"></button><button type="button" id="a11yHc"></button><button type="button" id="a11yV"></button><div id="a11yM" role="status" aria-live="polite"></div>';
 document.documentElement.appendChild(B);document.documentElement.appendChild(P);MS=P.querySelector('#a11yM');
 function lay(){var r=B.getBoundingClientRect();P.style.left=Math.max(6,Math.min(r.left,innerWidth-240))+'px';P.style.top='';P.style.bottom=(innerHeight-r.top+8)+'px'}
 B.onclick=function(){P.hidden=!P.hidden;B.setAttribute('aria-expanded',String(!P.hidden));if(!P.hidden)lay()};
 var lg=P.querySelector('#a11yLg'),hc=P.querySelector('#a11yHc'),vb=P.querySelector('#a11yV');
 function txt(){lg.textContent='حجم الخط: '+(['عادي','كبير','كبير جدا'][S.lg||0]);lg.setAttribute('aria-pressed',String(!!S.lg));hc.textContent='تباين عال: '+(S.hc?'يعمل':'متوقف');hc.setAttribute('aria-pressed',String(!!S.hc));vb.textContent='أوامر صوتية'}
 lg.onclick=function(){S.lg=((S.lg||0)+1)%3;save();apply();txt()};
 hc.onclick=function(){S.hc=S.hc?0:1;save();apply();txt()};
 vb.onclick=voice;txt();
}
function say(m){if(MS)MS.textContent=m}
var CM=[
 [/^(كبر|كبّر|تكبير)/,function(){S.lg=Math.min(2,(S.lg||0)+1);save();apply()},'تم تكبير الخط'],
 [/^(صغر|صغّر|تصغير)/,function(){S.lg=Math.max(0,(S.lg||0)-1);save();apply()},'تم تصغير الخط'],
 [/تباين/,function(){S.hc=S.hc?0:1;save();apply()},'تم تغيير التباين'],
 [/^(ارجع|رجوع|للخلف)/,function(){history.back()},'رجوع'],
 [/^(اعلى|فوق|للاعلى)/,function(){scrollTo(0,0)},'للأعلى']
];
function norm(s){return s.replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim()}
function run(raw){
 var s=norm(raw);if(!s)return false;
 var ex=window.A11Y_CMDS||[];
 for(var i=0;i<ex.length;i++){var m=s.match(ex[i][0]);if(m){var r=ex[i][1](m,s);say(ex[i][2]||'تم');return true}}
 for(i=0;i<CM.length;i++){if(CM[i][0].test(s)){CM[i][1]();say(CM[i][2]);return true}}
 var w=s.replace(/^(افتح|اذهب الي|روح الي|شغل)\s*/,'');
 var best=null;document.querySelectorAll('a,button,[role=button]').forEach(function(e){if(e.closest('#a11yP')||best)return;var t=norm((e.getAttribute('aria-label')||e.textContent||'').replace(/\s+/g,' '));if(t&&w.length>1&&(t===w||t.indexOf(w)===0||w.indexOf(t)===0&&t.length>2)){best=e}});
 if(best){best.click();say('تم: '+w);return true}
 say('لم أفهم الأمر: '+raw);return false;
}
function voice(){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){say('الجهاز لا يدعم الأوامر الصوتية. استخدم الأزرار.');return}
 try{var r=new SR();r.lang='ar-SA';r.interimResults=false;r.maxAlternatives=3;
 r.onresult=function(e){var a=[];for(var i=0;i<e.results[0].length;i++)a.push(e.results[0][i].transcript);for(i=0;i<a.length;i++){if(run(a[i]))return}};
 r.onerror=function(e){say(e.error==='not-allowed'?'لم يُسمح باستخدام الميكروفون.':'تعذر سماع الأمر.')};
 r.onend=function(){};say('أنا أسمعك، قل الأمر الآن');r.start()}catch(e){say('تعذر تشغيل الأوامر الصوتية.')}
}
window.A11Y={run:run};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

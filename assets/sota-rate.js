/* sota-rate: real 5-star ratings, one per member per target. Member ID is mandatory.
   Backend: Base 1 functions (not Cloudflare). No invented numbers: empty = "no ratings yet". */
(function(){
'use strict';
var B='https://sotamochi-base1.netlify.app/.netlify/functions/';
var ar=(document.documentElement.lang||'').indexOf('ar')===0||window.__smx==='ar';
function T(a,e){return ar?a:e}
function member(){try{return (localStorage.getItem('sm-member')||localStorage.getItem('sm-member-typed')||'').trim()}catch(e){return ''}}
function askMember(cb){
 var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
 var b=document.createElement('div');b.style.cssText='background:#fff;color:#1c2a33;border-radius:16px;padding:18px;max-width:360px;width:100%;font-family:system-ui,Tahoma,Arial,sans-serif;direction:'+(ar?'rtl':'ltr');
 var h=document.createElement('b');h.style.cssText='display:block;font-size:18px;margin-bottom:8px';h.textContent=T('رقم العضوية مطلوب للتقييم','Your member ID is required to rate');
 var i=document.createElement('input');i.type='text';i.maxLength=64;i.autocomplete='off';i.placeholder=T('رقم العضوية','Member ID');i.style.cssText='width:100%;box-sizing:border-box;min-height:48px;font-size:18px;padding:8px;border:2px solid #0f8f86;border-radius:10px';
 var m=document.createElement('div');m.style.cssText='color:#b00020;font-size:14px;min-height:20px;margin:6px 0';
 var ok=document.createElement('button');ok.type='button';ok.textContent=T('تقييم','Rate');ok.style.cssText='min-height:48px;padding:0 22px;border:0;border-radius:12px;background:#0f8f86;color:#fff;font-weight:800;font-size:17px;margin-inline-end:8px';
 var no=document.createElement('button');no.type='button';no.textContent=T('إلغاء','Cancel');no.style.cssText='min-height:48px;padding:0 18px;border:1px solid #999;border-radius:12px;background:#fff;font-size:16px';
 ok.onclick=function(){var v=i.value.trim();if(v.length<3){m.textContent=T('أدخل رقم العضوية','Enter your member ID');return}try{localStorage.setItem('sm-member-typed',v)}catch(e){}document.body.removeChild(o);cb(v)};
 no.onclick=function(){document.body.removeChild(o)};
 b.appendChild(h);b.appendChild(i);b.appendChild(m);b.appendChild(ok);b.appendChild(no);o.appendChild(b);document.body.appendChild(o);setTimeout(function(){i.focus()},50)}
function statsLine(el,d){
 if(!el)return;
 if(!d||!d.count){el.textContent=T('لا تقييمات بعد','No ratings yet');return}
 el.textContent=(Math.round(d.average*10)/10)+' / 5 · '+d.count+' '+T('تقييم','ratings')}
function getStats(type,id,cb){fetch(B+'ratings-stats?target_type='+encodeURIComponent(type)+'&target_id='+encodeURIComponent(id),{cache:'no-store'}).then(function(r){return r.json()}).then(cb).catch(function(){cb(null)})}
function submit(type,id,stars,mid,cb){fetch(B+'rate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({target_type:type,target_id:id,member_id:mid,stars:stars})}).then(function(r){return r.json().then(function(j){cb(r.ok,j)}).catch(function(){cb(r.ok,{})})}).catch(function(){cb(false,{})})}
function info(st){
 var id=st.getAttribute('data-rate'),type='product';
 if(st.getAttribute('data-type'))type=st.getAttribute('data-type');
 if(!id){var s=st.closest&&st.closest('section[data-id]');if(s)id=s.getAttribute('data-id')}
 return id?{id:id,type:type}:null}
function status(st){var p=st.parentNode,el=p&&p.querySelector('.ok');if(!el){el=document.createElement('div');el.className='ok';p.appendChild(el)}return el}
function line(st){var p=st.parentNode,l=p.querySelector('.sr-stats');if(!l){l=document.createElement('div');l.className='sr-stats';l.style.cssText='font-size:14px;color:#445;margin:2px 0';var ok=status(st);p.insertBefore(l,ok)}return l}
function paint(st,n){[].forEach.call(st.querySelectorAll('button'),function(b){b.classList.toggle('on',+b.getAttribute('data-s')<=n)})}
function refresh(st){var f=info(st);if(!f)return;getStats(f.type,f.id,function(d){statsLine(line(st),d)})}
function rate(st,n){
 var f=info(st);if(!f)return;
 var go=function(mid){var ok=status(st);ok.textContent=T('جارٍ الإرسال...','Sending...');paint(st,n);
  submit(f.type,f.id,n,mid,function(good,j){if(good){ok.textContent=T('تم تسجيل تقييمك. شكرًا لك.','Your rating is saved. Thank you.');refresh(st)}else{paint(st,0);ok.textContent=T('تعذر الإرسال.','Could not send.')}})};
 var m=member();if(m)go(m);else askMember(go)}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.st button[data-s]');if(!b)return;
 var st=b.closest('.st');if(!st||!info(st))return;
 e.stopImmediatePropagation();e.preventDefault();rate(st,+b.getAttribute('data-s'))},true);
function boot(){[].forEach.call(document.querySelectorAll('.st'),function(st){if(info(st)&&!st.getAttribute('data-sr')){st.setAttribute('data-sr','1');refresh(st)}})
 var mk=document.getElementById('marketRate');if(mk&&!mk.getAttribute('data-done')){mk.setAttribute('data-done','1');
  var st=document.createElement('div');st.className='st';st.setAttribute('data-rate','market');st.setAttribute('data-type','market');st.style.cssText='display:flex;gap:4px;direction:ltr';
  for(var i=1;i<=5;i++){var b=document.createElement('button');b.type='button';b.setAttribute('data-s',i);b.setAttribute('aria-label',String(i));b.textContent='\u2605';b.style.cssText='border:0;background:none;font-size:34px;line-height:1;color:#bdbdbd;cursor:pointer;min-width:44px;min-height:44px';st.appendChild(b)}
  var css=document.createElement('style');css.textContent='#marketRate .st button.on{color:#f2a900}';document.head.appendChild(css);
  mk.appendChild(st);st.setAttribute('data-sr','1');refresh(st)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.sotaRate={member:member,stats:getStats,base:B,refresh:function(){boot()}};
/* hub cards render after load: re-scan */
var n=0,iv=setInterval(function(){boot();if(++n>8)clearInterval(iv)},1000);
})();

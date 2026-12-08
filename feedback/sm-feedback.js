/* Sotamochi SMT Technique - reusable feedback component (build fb1)
   Drop into any page:  <script src="/feedback/sm-feedback.js" defer></script>
   Optional on the script tag or <body>: data-sm-product="SMT-049" data-sm-name="SMT Record"
   Local-first: records stay in this browser (localStorage) and can be exported.
   One adapter: set window.SMFB_ADAPTER = {submit:function(rec){return Promise.resolve()}} or window.SMFB_ENDPOINT = "https://..." later.
   No Firebase, no third-party calls, no network by default. */
(function(){
if(window.__smfb)return;window.__smfb=1;
var KEY='sm_fb_v1',QK='sm_fb_queue_v1',MID='sm_member_id';
var sc=document.currentScript||document.querySelector('script[src*="sm-feedback"]');
function attr(n){return (sc&&sc.getAttribute(n))||(document.body&&document.body.getAttribute(n))||''}
var lang=(document.documentElement.lang||'ar').slice(0,2);
var T={ar:{
 btn:'رأيك واقتراحك',title:'رأيك يطوّرنا',tabs:['تقييم','استبيان','اقتراح','شكوى'],
 id:'رقم العضوية',idph:'اكتب رقم عضويتك',idnote:'بدون رقم عضوية نعطيك رقم زائر تلقائيًا.',
 role:'أنت',roles:[['buyer','مشتري'],['seller','بائع'],['visitor','زائر']],
 rate:'قيّم من 1 إلى 5',comment:'تعليق (اختياري)',send:'إرسال',saved:'تم حفظ رسالتك. شكرًا لك.',saved2:'محفوظ على جهازك وسيصلنا عند تفعيل الإرسال.',
 need:'اختر عدد النجوم أولاً',needtxt:'اكتب رسالتك أولاً',
 sv:[['سهولة الاستخدام',['صعب','عادي','سهل']],['وضوح الكلام والحجم',['غير واضح','مقبول','واضح']],['هل ترشّحه لغيرك؟',['لا','ربما','نعم']]],
 svq:'ما الذي تريد إضافته؟ (اختياري)',sug:'اكتب اقتراحك',cmp:'اكتب شكواك',
 exp:'تصدير رسائلي',close:'إغلاق',page:'الصفحة'},
 en:{btn:'Feedback',title:'Your opinion helps us improve',tabs:['Rating','Survey','Suggestion','Complaint'],id:'Membership ID',idph:'Type your membership ID',idnote:'Without an ID you get a visitor number automatically.',role:'You are',roles:[['buyer','Buyer'],['seller','Seller'],['visitor','Visitor']],rate:'Rate 1 to 5',comment:'Comment (optional)',send:'Send',saved:'Saved. Thank you.',saved2:'Saved on your device; it reaches us when sending is enabled.',need:'Pick the stars first',needtxt:'Write your message first',sv:[['Ease of use',['Hard','OK','Easy']],['Clear text and size',['Unclear','OK','Clear']],['Would you recommend it?',['No','Maybe','Yes']]],svq:'What should we add? (optional)',sug:'Write your suggestion',cmp:'Write your complaint',exp:'Export my messages',close:'Close',page:'Page'}};
var L=T[lang]||T.ar;
function rd(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function memberId(){
 var ks=[MID,'smt_member_id','member_id','memberId','sota_member_id','sm_member'];
 for(var i=0;i<ks.length;i++){try{var v=localStorage.getItem(ks[i]);if(v&&v.length<40)return v}catch(e){}}
 return'';
}
function visitorId(){var v='';try{v=localStorage.getItem('sm_visitor_id')||''}catch(e){}
 if(!v){v='V-'+Math.random().toString(36).slice(2,8).toUpperCase();try{localStorage.setItem('sm_visitor_id',v)}catch(e){}}return v}
var adapter=function(rec){
 if(window.SMFB_ADAPTER&&typeof window.SMFB_ADAPTER.submit==='function')return window.SMFB_ADAPTER.submit(rec);
 if(window.SMFB_ENDPOINT)return fetch(window.SMFB_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(rec)}).then(function(r){if(!r.ok)throw 0});
 return Promise.reject('local');
};
function save(rec){
 var a=rd(KEY);a.push(rec);wr(KEY,a);
 return adapter(rec).then(function(){return true},function(){var q=rd(QK);q.push(rec.rid);wr(QK,q);return false});
}
var css='#smfb-b{position:fixed;bottom:76px;left:12px;z-index:2147482000;background:#0B6E63;color:#fff;border:2px solid #fff;border-radius:28px;padding:12px 18px;font:800 18px system-ui,Tahoma,sans-serif;box-shadow:0 4px 14px #0007;cursor:pointer}'
+'#smfb-o{position:fixed;inset:0;background:#000a;z-index:2147482001;display:none}#smfb-o.on{display:block}'
+'#smfb{position:fixed;left:0;right:0;bottom:0;max-height:92dvh;overflow:auto;background:#fff;color:#111;border-radius:20px 20px 0 0;padding:16px;font:600 19px/1.7 system-ui,Tahoma,sans-serif;direction:rtl;text-align:right}'
+'#smfb h3{margin:0 0 8px;font-size:24px}#smfb .x{position:absolute;left:12px;top:10px;background:#eee;border:0;border-radius:50%;width:44px;height:44px;font-size:22px}'
+'#smfb .tb{display:flex;gap:6px;margin:8px 0}#smfb .tb button{flex:1;padding:12px 4px;font:800 18px system-ui,Tahoma;border:2px solid #0B6E63;border-radius:12px;background:#fff;color:#0B6E63}#smfb .tb button.on{background:#0B6E63;color:#fff}'
+'#smfb label{display:block;margin:10px 0 4px;font-weight:800}#smfb input,#smfb textarea{width:100%;box-sizing:border-box;font:600 19px system-ui,Tahoma;padding:12px;border:2px solid #888;border-radius:12px}#smfb textarea{min-height:110px}'
+'#smfb .ch{display:flex;gap:8px;flex-wrap:wrap}#smfb .ch button{flex:1;min-width:84px;padding:12px;font:700 18px system-ui,Tahoma;border:2px solid #0B6E63;border-radius:12px;background:#fff;color:#0B6E63}#smfb .ch button.on{background:#0B6E63;color:#fff}'
+'#smfb .st{display:flex;gap:4px;direction:ltr;justify-content:center}#smfb .st button{font-size:44px;line-height:1;background:none;border:0;color:#bbb;padding:4px}#smfb .st button.on{color:#f5a300}'
+'#smfb .go{display:block;width:100%;margin-top:14px;padding:14px;font:800 20px system-ui,Tahoma;background:#0B6E63;color:#fff;border:0;border-radius:14px}#smfb .sm{font-size:15px;color:#444;font-weight:500}#smfb .msg{margin-top:10px;font-weight:800;color:#0B6E63;min-height:24px}#smfb .ex{margin-top:10px;background:none;border:0;color:#0B6E63;text-decoration:underline;font:700 16px system-ui}';
function el(t,p,h){var e=document.createElement(t);for(var k in p||{})e.setAttribute(k,p[k]);if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function init(){
 if(document.getElementById('smfb-b'))return;
 var st=el('style',{},css);document.head.appendChild(st);
 var b=el('button',{id:'smfb-b',type:'button','aria-label':L.btn},'💬 '+L.btn);
 var o=el('div',{id:'smfb-o'});var p=el('div',{id:'smfb',role:'dialog','aria-modal':'true','aria-label':L.title});o.appendChild(p);
 document.body.appendChild(b);document.body.appendChild(o);
 var S={tab:0,stars:0,role:'buyer',sv:{}};
 var prod=attr('data-sm-product'),pname=attr('data-sm-name');
 function render(){
  var mid=memberId();
  var h='<button class="x" id="smx" aria-label="'+L.close+'">✕</button><h3>'+L.title+'</h3><div class="tb" role="tablist">'+L.tabs.map(function(t,i){return'<button type="button" data-t="'+i+'" class="'+(S.tab===i?'on':'')+'">'+t+'</button>'}).join('')+'</div>';
  h+='<label for="smid">'+L.id+'</label><input id="smid" inputmode="text" autocomplete="off" placeholder="'+L.idph+'" value="'+esc(mid)+'"><div class="sm">'+L.idnote+'</div>';
  if(S.tab===0||S.tab===1){h+='<label>'+L.role+'</label><div class="ch" id="smrole">'+L.roles.map(function(r){return'<button type="button" data-r="'+r[0]+'" class="'+(S.role===r[0]?'on':'')+'">'+r[1]+'</button>'}).join('')+'</div>'}
  if(S.tab===0){h+='<label>'+L.rate+'</label><div class="st" id="smst">'+[1,2,3,4,5].map(function(n){return'<button type="button" data-n="'+n+'" class="'+(S.stars>=n?'on':'')+'" aria-label="'+n+'">★</button>'}).join('')+'</div><label for="smtx">'+L.comment+'</label><textarea id="smtx" maxlength="600"></textarea>'}
  if(S.tab===1){L.sv.forEach(function(q,i){h+='<label>'+q[0]+'</label><div class="ch" data-q="'+i+'">'+q[1].map(function(a,j){return'<button type="button" data-a="'+j+'" class="'+(S.sv[i]===j?'on':'')+'">'+a+'</button>'}).join('')+'</div>'});h+='<label for="smtx">'+L.svq+'</label><textarea id="smtx" maxlength="600"></textarea>'}
  if(S.tab===2||S.tab===3){h+='<label for="smtx">'+(S.tab===2?L.sug:L.cmp)+'</label><textarea id="smtx" maxlength="1500"></textarea>'}
  h+='<button class="go" id="smgo" type="button">'+L.send+'</button><div class="msg" id="smmsg" role="status"></div><button class="ex" id="smex" type="button">'+L.exp+'</button>';
  p.innerHTML=h;
  p.querySelector('#smx').onclick=close;
  [].forEach.call(p.querySelectorAll('.tb button'),function(x){x.onclick=function(){S.tab=+x.dataset.t;S.stars=0;S.sv={};render()}});
  var rr=p.querySelector('#smrole');if(rr)[].forEach.call(rr.children,function(x){x.onclick=function(){S.role=x.dataset.r;[].forEach.call(rr.children,function(y){y.classList.toggle('on',y===x)})}});
  var ss=p.querySelector('#smst');if(ss)[].forEach.call(ss.children,function(x){x.onclick=function(){S.stars=+x.dataset.n;[].forEach.call(ss.children,function(y){y.classList.toggle('on',+y.dataset.n<=S.stars)})}});
  [].forEach.call(p.querySelectorAll('[data-q]'),function(g){[].forEach.call(g.children,function(x){x.onclick=function(){S.sv[g.dataset.q]=+x.dataset.a;[].forEach.call(g.children,function(y){y.classList.toggle('on',y===x)})}})});
  p.querySelector('#smgo').onclick=submit;p.querySelector('#smex').onclick=exportAll;
 }
 function say(t){var m=p.querySelector('#smmsg');if(m)m.textContent=t}
 function submit(){
  var tx=(p.querySelector('#smtx')||{}).value||'';var id=(p.querySelector('#smid').value||'').trim().slice(0,40);
  var kind=['rating','survey','suggestion','complaint'][S.tab];
  if(S.tab===0&&!S.stars)return say(L.need);
  if(S.tab>=2&&!tx.trim())return say(L.needtxt);
  var guest=false;if(!id){id=visitorId();guest=true}else{try{localStorage.setItem(MID,id)}catch(e){}}
  var rec={rid:'FB-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),kind:kind,member_id:id,guest:guest,role:(S.tab<2?S.role:null),
   stars:(S.tab===0?S.stars:null),survey:(S.tab===1?L.sv.map(function(q,i){return{q:q[0],a:S.sv[i]==null?null:q[1][S.sv[i]]}}):null),
   text:tx.trim(),product:prod||null,product_name:pname||null,page:location.pathname,host:location.hostname,lang:lang,ts:new Date().toISOString()};
  save(rec).then(function(sent){say(sent?L.saved:L.saved+' '+L.saved2);var t=p.querySelector('#smtx');if(t)t.value='';S.stars=0;S.sv={};setTimeout(function(){if(S.tab<2)render()},1600)});
 }
 function exportAll(){
  var a=rd(KEY);var blob=new Blob([JSON.stringify(a,null,1)],{type:'application/json'});var u=URL.createObjectURL(blob);
  var l=el('a',{href:u,download:'sotamochi-feedback.json'});document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},3000);
 }
 function open(){o.classList.add('on');render()}
 function close(){o.classList.remove('on')}
 b.onclick=open;o.addEventListener('click',function(e){if(e.target===o)close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
 window.SMFB={open:open,all:function(){return rd(KEY)},pending:function(){return rd(QK)}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

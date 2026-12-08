/* Sotafly / 7tach real marketplace (v8) - owner's flow: buyer request -> seller agrees -> admin approves (ref) -> contact exchange + chat. No payments; commission switch gates admin approval. */
(function(){
'use strict';
var API_KEY='AIzaSyC5jA1VOL9TjyMBGOatZKe7mg06LA_Z5rc';
var FS='https://firestore.googleapis.com/v1/projects/orbest-5c34a/databases/(default)/documents';
var AUTH='https://identitytoolkit.googleapis.com/v1/accounts';
var ADMIN_EMAIL='safwatbenali@gmail.com';
var PLATFORM=location.hostname.indexOf('7tach')>-1?'7tach':'sotafly';
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fsEnc(v){
 if(v===null||v===undefined)return{nullValue:null};
 if(typeof v==='boolean')return{booleanValue:v};
 if(typeof v==='number')return Math.floor(v)===v?{integerValue:String(v)}:{doubleValue:v};
 return{stringValue:String(v)};
}
function fsDoc(o){var f={};for(var k in o)f[k]=fsEnc(o[k]);return{fields:f}}
function fsDec(d){var o={};var f=d.fields||{};for(var k in f){var v=f[k];o[k]=v.stringValue!==undefined?v.stringValue:(v.integerValue!==undefined?+v.integerValue:(v.doubleValue!==undefined?+v.doubleValue:(v.booleanValue!==undefined?v.booleanValue:null)))}o.__id=d.name.split('/').pop();return o}
function auth(){try{return JSON.parse(localStorage.getItem('sf_market_auth')||'null')}catch(e){return null}}
function saveAuth(a){localStorage.setItem('sf_market_auth',JSON.stringify(a))}
function cart(){try{return JSON.parse(localStorage.getItem('sf_market_cart')||'{}')}catch(e){return{}}}
function saveCart(c){localStorage.setItem('sf_market_cart',JSON.stringify(c))}
function myreqs(){try{return JSON.parse(localStorage.getItem('sf_myreqs')||'[]')}catch(e){return[]}}
function saveMyreqs(r){localStorage.setItem('sf_myreqs',JSON.stringify(r))}
function toast(m){var t=document.createElement('div');t.style.cssText='position:fixed;top:16px;right:16px;left:16px;max-width:420px;margin:auto;background:#071426;color:#fff;padding:12px 16px;border-radius:12px;z-index:1000001;text-align:center;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.4)';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},3500)}
function mkRef(){return 'SF-'+Date.now().toString(36).toUpperCase().slice(-6)}
function jpost(url,body,tok){return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'}&&(tok?{'Content-Type':'application/json','Authorization':'Bearer '+tok}:{'Content-Type':'application/json'}),body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error&&j.error.message||r.status);return j})})}
function jpatch(url,body,tok){return fetch(url,{method:'PATCH',headers:tok?{'Content-Type':'application/json','Authorization':'Bearer '+tok}:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error&&j.error.message||r.status);return j})})}
function jget(url,tok){return fetch(url,{headers:tok?{'Authorization':'Bearer '+tok}:{}}).then(function(r){if(r.status===404)return null;return r.json().then(function(j){if(!r.ok)throw new Error(r.status);return j})})}
function signin(email,pw,isNew){
 return fetch(AUTH+(isNew?':signUp?key=':':signInWithPassword?key=')+API_KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email,password:pw,returnSecureToken:true})})
 .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error&&j.error.message||'auth');return{idToken:j.idToken,uid:j.localId,email:email}})})
}
function query(col,field,op,val,tok,lim){
 return jpost(FS+':runQuery?key='+API_KEY,{structuredQuery:{from:[{collectionId:col}],where:{fieldFilter:{field:{fieldPath:field},op:op,value:fsEnc(val)}},limit:lim||50}},tok)
 .then(function(j){return(j||[]).filter(function(x){return x.document}).map(function(x){return fsDec(x.document)})})
}
var CSS='position:fixed;inset:0;background:rgba(2,8,20,.72);z-index:999999;display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:inherit';
var renderSeq=0;
function panel(){
 var ov=document.createElement('div');ov.id='sfm-ov';ov.style.cssText=CSS;
 ov.innerHTML='<div style="background:#0b1a30;color:#eaf2ff;width:100%;max-width:560px;max-height:88vh;overflow-y:auto;border-radius:18px 18px 0 0;padding:16px 16px 40px">'
 +'<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">السوق الحقيقي</b><button id="sfm-x" style="background:none;border:none;color:#9fb4d8;font-size:22px;cursor:pointer">✕</button></div>'
 +'<div style="font-size:12px;color:#8fd0a8;margin:4px 0 10px">منصة وسيطة فقط: تصل بين البائع والمشتري ولا تضمن الصفقة. لا مدفوعات عبر المنصة حاليًا. الإدراج مجاني خلال فترة تشجيعية غير معلنة المدة.</div>'
 +'<div id="sfm-tabs" style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap"></div>'
 +'<div id="sfm-body"></div></div>';
 ov.querySelector('#sfm-x').onclick=function(){ov.remove()};
 var tabs=[['list','المنتجات'],['sell','بِع منتجك'],['inbox','طلباتي كبائع'],['cart','سلتي'],['track','تابع طلبك'],['admin','الإدارة']];
 var bar=ov.querySelector('#sfm-tabs');
 tabs.forEach(function(t){var b=document.createElement('button');b.textContent=t[1];b.style.cssText='flex:1;padding:8px 4px;border-radius:10px;border:1px solid #2a3d5c;background:#0f2240;color:#cfe0ff;cursor:pointer;font-size:12px';b.onclick=function(){render(t[0])};bar.appendChild(b)});
 document.body.appendChild(ov);
 render('list');
}
function render(t){
 var b=$('#sfm-body');if(!b)return;
 var seq=++renderSeq;b.setAttribute('data-seq',seq);
 if(t==='list')return renderList(b);
 if(t==='sell')return renderSell(b);
 if(t==='inbox')return renderInbox(b);
 if(t==='cart')return renderCart(b);
 if(t==='track')return renderTrack(b);
 if(t==='admin')return renderAdmin(b);
}
function statusChip(st){
 var m={new:['عند البائع','#c9a227'],agreed:['بانتظار اعتماد الإدارة','#c9a227'],declined:['اعتذر البائع','#b05454'],connected:['تم الربط','#2e9e5b']};
 var x=m[st]||[st,'#888'];
 return '<span style="display:inline-block;background:'+x[1]+';color:#fff;border-radius:999px;padding:2px 10px;font-size:11px">'+x[0]+'</span>';
}
function renderList(b){
 var mySeq=b.getAttribute('data-seq');
 b.innerHTML='<div style="text-align:center;color:#9fb4d8">…جاري تحميل المنتجات</div>';
 fetch(FS+'/sf_listings?pageSize=100&key='+API_KEY).then(function(r){return r.json()}).then(function(j){
  if(b.getAttribute('data-seq')!==mySeq)return;
  var docs=(j.documents||[]).map(fsDec).filter(function(d){return d.active!==false});
  if(!docs.length){b.innerHTML='<div style="text-align:center;color:#9fb4d8;padding:24px">لا منتجات حقيقية بعد. كن أول بائع من تبويب «بِع منتجك».</div>';return}
  b.innerHTML='';
  docs.forEach(function(d){
   var c=document.createElement('div');c.style.cssText='background:#0f2240;border:1px solid #22385c;border-radius:12px;padding:12px;margin-bottom:10px';
   c.innerHTML=(d.imageUrl?'<img src="'+esc(d.imageUrl)+'" style="width:100%;max-height:160px;object-fit:cover;border-radius:8px;margin-bottom:8px" onerror="this.remove()">':'')
   +'<b style="font-size:16px">'+esc(d.name)+'</b>'
   +(d.category?'<div style="font-size:12px;color:#8fa8d0">'+esc(d.category)+'</div>':'')
   +'<div style="font-size:13px;color:#c9d8f2;margin:6px 0;white-space:pre-wrap">'+esc(d.specs)+'</div>'
   +(d.price!==null&&d.price!==undefined?'<div style="color:#ffd166;font-weight:bold">'+esc(d.price)+' '+esc(d.priceCurrency||'')+'</div>':'')
   +'<div style="font-size:12px;color:#9fb4d8;margin-top:6px">البائع: '+esc(d.sellerName)+'</div>'
   +(d.payMethods?'<div style="font-size:12px;color:#9fb4d8">الدفع عنده: '+esc(d.payMethods)+'</div>':'')
   +(d.policies?'<div style="font-size:12px;color:#7f95b8;margin-top:4px;white-space:pre-wrap">سياسات البائع: '+esc(d.policies)+'</div>':'')
   +'<button style="margin-top:8px;width:100%;padding:9px;border:none;border-radius:10px;background:#1f7a4d;color:#fff;font-size:14px;cursor:pointer">أضِف إلى طلبي</button>';
   c.querySelector('button').onclick=function(){
    var ct=cart();ct[d.__id]={qty:(ct[d.__id]?ct[d.__id].qty:0)+1,name:d.name,sellerUid:d.sellerUid,sellerName:d.sellerName};saveCart(ct);
    toast('أُضيف «'+d.name+'» إلى سلتك');
   };
   b.appendChild(c);
  });
 }).catch(function(){if(b.getAttribute('data-seq')===mySeq)b.innerHTML='<div style="color:#ff9a9a">تعذر تحميل المنتجات</div>'});
}
function authBox(b,after){
 var a=auth();
 if(a){after(b,a);return}
 b.innerHTML='<div style="background:#0f2240;border-radius:12px;padding:14px">'
 +'<b>الحساب</b><div style="font-size:12px;color:#9fb4d8;margin:4px 0 10px">بريدك وكلمة سر تختارها أنت. حساب واحد يعمل على كل منصات سوتاموتشي.</div>'
 +'<input id="sfm-e" type="email" placeholder="بريدك الإلكتروني" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px">'
 +'<input id="sfm-p" type="password" placeholder="كلمة السر (٦ أحرف فأكثر)" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px">'
 +'<div style="display:flex;gap:8px"><button id="sfm-in" style="flex:1;padding:10px;border:none;border-radius:10px;background:#1f4e8c;color:#fff;cursor:pointer">دخول</button>'
 +'<button id="sfm-up" style="flex:1;padding:10px;border:none;border-radius:10px;background:#1f7a4d;color:#fff;cursor:pointer">حساب جديد</button></div>'
 +'<div id="sfm-ae" style="color:#ff9a9a;font-size:12px;margin-top:6px"></div></div>';
 function go(isNew){
  var e=$('#sfm-e').value.trim(),p=$('#sfm-p').value;
  signin(e,p,isNew).then(function(a){saveAuth(a);after(b,a)}).catch(function(err){$('#sfm-ae').textContent=String(err.message).indexOf('EMAIL_EXISTS')>-1?'هذا البريد مسجل، اضغط «دخول»':(String(err.message).indexOf('INVALID')>-1||String(err.message).indexOf('credential')>-1?'بيانات دخول غير صحيحة':'تعذر الدخول: '+err.message)});
 }
 $('#sfm-in').onclick=function(){go(false)};$('#sfm-up').onclick=function(){go(true)};
}
function myListings(b,a){
 var box=document.createElement('div');box.style.marginBottom='12px';b.prepend(box);
 query('sf_listings','sellerUid','EQUAL',a.uid,a.idToken).then(function(rows){
  rows=rows.filter(function(d){return d.active!==false});
  if(!rows.length)return;
  var h=document.createElement('div');h.innerHTML='<b style="font-size:13px;color:#8fa8d0">منتجاتي المنشورة:</b>';box.appendChild(h);
  rows.forEach(function(d){
   var r=document.createElement('div');r.style.cssText='display:flex;justify-content:space-between;align-items:center;background:#0f2240;border-radius:10px;padding:8px 10px;margin-top:6px;font-size:13px';
   r.innerHTML='<span>'+esc(d.name)+'</span><span><a href="#" style="color:#8fd0a8;margin-left:10px">تعديل</a><a href="#" style="color:#ff9a9a">إيقاف</a></span>';
   var links=r.querySelectorAll('a');
   links[0].onclick=function(ev){ev.preventDefault();fillEdit(d)};
   links[1].onclick=function(ev){ev.preventDefault();if(!confirm('إيقاف ظهور «'+d.name+'» للمشترين؟'))return;
    jpatch(FS+'/sf_listings/'+d.__id+'?updateMask.fieldPaths=active&key='+API_KEY,fsDoc({active:false}),a.idToken)
    .then(function(){toast('أُوقف المنتج عن الظهور');render('sell')}).catch(function(){toast('تعذر الإيقاف')});
   };
   box.appendChild(r);
  });
 }).catch(function(){});
}
var editing=null;
function fillEdit(d){
 editing=d;
 render('sell');
 setTimeout(function(){
  var map={'#sf-pn':d.name,'#sf-sp':d.specs,'#sf-ct':d.category||'','#sf-pr':d.price!=null?String(d.price):'','#sf-pc':d.priceCurrency||'','#sf-im':d.imageUrl||'','#sf-po':d.policies||'','#sf-sn':d.sellerName||'','#sf-sc':d.sellerContact||''};
  for(var k in map){var el=document.querySelector(k);if(el)el.value=map[k]}
  var pb=document.querySelector('#sf-pub');if(pb)pb.textContent='حفظ التعديل';
 },400);
}
function renderSell(b){
 authBox(b,function(b,a){
  jget(FS+'/sf_sellers/'+a.uid+'?key='+API_KEY,a.idToken).then(function(prof){
  prof=prof?fsDec(prof):null;
  b.innerHTML='<div style="background:#0f2240;border-radius:12px;padding:14px">'
  +'<div style="display:flex;justify-content:space-between;font-size:12px;color:#9fb4d8;margin-bottom:8px"><span>'+esc(a.email)+'</span><a href="#" id="sfm-out" style="color:#8fa8d0">خروج</a></div>'
  +'<b>أدرج منتجك</b>'
  +'<input id="sf-sn" placeholder="اسمك التجاري (يظهر للمشترين)" value="'+(prof?esc(prof.name):'')+'" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin:8px 0">'
  +'<input id="sf-sc" placeholder="وسيلة التواصل معك (لا تظهر إلا بعد اعتماد الطلب)" value="'+(prof?esc(prof.contact):'')+'" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px">'
  +'<input id="sf-pn" placeholder="اسم المنتج" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px">'
  +'<textarea id="sf-sp" placeholder="المواصفات" rows="3" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px"></textarea>'
  +'<input id="sf-ct" placeholder="القسم (اختياري)" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px">'
  +'<div style="display:flex;gap:8px"><input id="sf-pr" type="number" min="0" placeholder="السعر (اختياري)" style="flex:2;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff"><input id="sf-pc" placeholder="العملة" maxlength="6" style="flex:1;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff"></div>'
  +'<input id="sf-im" placeholder="رابط صورة المنتج (اختياري)" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin:8px 0">'
  +'<textarea id="sf-po" placeholder="سياساتك: الاستبدال، الإرجاع، الاستلام، التوصيل" rows="3" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px"></textarea>'
  +'<div style="font-size:13px;color:#c9d8f2;margin-bottom:6px">طرق الدفع التي تقبلها:</div>'
  +'<label style="font-size:13px;margin-left:10px"><input type="checkbox" class="sf-pm" value="نقدًا"> نقدًا</label>'
  +'<label style="font-size:13px;margin-left:10px"><input type="checkbox" class="sf-pm" value="أونلاين"> أونلاين</label>'
  +'<label style="font-size:13px"><input type="checkbox" class="sf-pm" value="عند الاستلام"> عند الاستلام</label>'
  +'<button id="sf-pub" style="margin-top:12px;width:100%;padding:11px;border:none;border-radius:10px;background:#1f7a4d;color:#fff;font-size:15px;cursor:pointer">انشر المنتج</button>'
  +'<div id="sf-se" style="color:#ff9a9a;font-size:12px;margin-top:6px"></div></div>';
  $('#sfm-out').onclick=function(ev){ev.preventDefault();localStorage.removeItem('sf_market_auth');render('sell')};
  myListings(b,a);
  $('#sf-pub').onclick=function(){
   var pm=[].map.call(document.querySelectorAll('.sf-pm:checked'),function(x){return x.value}).join('، ');
   var pr=$('#sf-pr').value;
   var wasEdit=editing;
   var sname=$('#sf-sn').value.trim(),scont=$('#sf-sc').value.trim();
   var d={sellerUid:a.uid,sellerName:sname,name:$('#sf-pn').value.trim(),specs:$('#sf-sp').value.trim(),policies:$('#sf-po').value.trim(),payMethods:pm,platform:PLATFORM,createdAt:wasEdit?wasEdit.createdAt:new Date().toISOString(),active:true};
   if($('#sf-ct').value.trim())d.category=$('#sf-ct').value.trim();
   if(pr!==''){d.price=+pr;if($('#sf-pc').value.trim())d.priceCurrency=$('#sf-pc').value.trim()}
   if($('#sf-im').value.trim())d.imageUrl=$('#sf-im').value.trim();
   if(!sname||!scont||!d.name||!d.specs){$('#sf-se').textContent='أكمل: اسمك التجاري، التواصل، اسم المنتج، المواصفات';return}
   jpatch(FS+'/sf_sellers/'+a.uid+'?key='+API_KEY,fsDoc({name:sname,contact:scont}),a.idToken)
   .then(function(){
    var url=FS+'/sf_listings?key='+API_KEY,method=null;
    if(wasEdit){return jpatch(FS+'/sf_listings/'+wasEdit.__id+'?key='+API_KEY,fsDoc(d),a.idToken)}
    return jpost(FS+'/sf_listings?key='+API_KEY,fsDoc(d),a.idToken);
   })
   .then(function(){editing=null;toast(wasEdit?'حُفظ التعديل':'نُشر منتجك وأصبح ظاهرًا للمشترين');render('list')})
   .catch(function(e){$('#sf-se').textContent='تعذر النشر، حاول مجددًا'});
  };
  });
 });
}
function chatBox(host,reqId,from,tok){
 var box=document.createElement('div');box.style.cssText='margin-top:10px;background:#0b1a30;border:1px solid #22385c;border-radius:10px;padding:10px';
 box.innerHTML='<b style="font-size:13px">المحادثة</b><div class="msgs" style="max-height:180px;overflow-y:auto;margin:8px 0;font-size:13px"></div>'
 +'<div style="display:flex;gap:6px"><input class="ci" placeholder="اكتب رسالة…" style="flex:1;padding:9px;border-radius:8px;border:1px solid #2a3d5c;background:#0f2240;color:#fff"><button class="cs" style="padding:9px 14px;border:none;border-radius:8px;background:#1f4e8c;color:#fff;cursor:pointer">أرسل</button></div>';
 host.appendChild(box);
 var msgs=box.querySelector('.msgs');
 function load(){
  jget(FS+'/sf_requests/'+reqId+'/chat?pageSize=50&key='+API_KEY,tok||undefined).then(function(j){
   var rows=(j&&j.documents||[]).map(fsDec);
   msgs.innerHTML=rows.map(function(m){return '<div style="text-align:'+(m.from===from?'left':'right')+';margin:3px 0"><span style="display:inline-block;background:'+(m.from===from?'#1f4e8c':'#22385c')+';border-radius:8px;padding:5px 9px">'+esc(m.text)+'</span></div>'}).join('')||'<div style="color:#7f95b8;font-size:12px">لا رسائل بعد.</div>';
   msgs.scrollTop=msgs.scrollHeight;
  }).catch(function(){});
 }
 box.querySelector('.cs').onclick=function(){
  var v=box.querySelector('.ci').value.trim();if(!v)return;
  jpost(FS+'/sf_requests/'+reqId+'/chat?key='+API_KEY,fsDoc({from:from,text:v,t:new Date().toISOString()}),tok||null)
  .then(function(){box.querySelector('.ci').value='';load()}).catch(function(e){toast('تعذر الإرسال')});
 };
 load();var iv=setInterval(load,10000);
 return iv;
}
function reqCard(d,opts){
 var items=[];try{items=JSON.parse(d.itemsJson)}catch(e){}
 var c=document.createElement('div');c.style.cssText='background:#0f2240;border:1px solid #22385c;border-radius:12px;padding:12px;margin-bottom:10px';
 c.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(opts.title)+'</b>'+statusChip(d.status)+'</div>'
 +'<div style="font-size:11px;color:#7f95b8;margin-top:2px">المرجع '+esc(d.ref||'')+' · '+esc((d.createdAt||'').slice(0,16).replace('T',' '))+'</div>'
 +'<div style="font-size:13px;color:#c9d8f2;margin-top:6px">'+items.map(function(i){return esc(i.name)+' × '+i.qty}).join('، ')+'</div>'
 +'<div class="x"></div>';
 return c;
}
function renderInbox(b){
 authBox(b,function(b,a){
  b.innerHTML='<div style="text-align:center;color:#9fb4d8">…جاري تحميل طلباتك</div>';
  query('sf_requests','sellerUid','EQUAL',a.uid,a.idToken).then(function(rows){
   localStorage.setItem('sf_req_seen',rows.length);
   if(!rows.length){b.innerHTML='<div style="text-align:center;color:#9fb4d8;padding:24px">لا طلبات بعد. عندما يطلب منك مشترٍ يظهر هنا.</div>';return}
   b.innerHTML='';
   rows.sort(function(x,y){return(y.createdAt||'').localeCompare(x.createdAt||'')});
   rows.forEach(function(d){
    var c=reqCard(d,{title:d.buyerName});
    var x=c.querySelector('.x');
    if(d.status==='new'){
     var bb=document.createElement('div');bb.style.cssText='display:flex;gap:8px;margin-top:10px';
     bb.innerHTML='<button class="ag" style="flex:1;padding:9px;border:none;border-radius:10px;background:#1f7a4d;color:#fff;cursor:pointer">أوافق</button><button class="dc" style="flex:1;padding:9px;border:none;border-radius:10px;background:#5c2a2a;color:#fff;cursor:pointer">أعتذر</button>';
     x.appendChild(bb);
     bb.querySelector('.ag').onclick=function(){
      jget(FS+'/sf_sellers/'+a.uid+'?key='+API_KEY,a.idToken).then(function(prof){
       var contact=prof?fsDec(prof).contact:'';
       jpatch(FS+'/sf_requests/'+d.__id+'?updateMask.fieldPaths=status&updateMask.fieldPaths=agreedAt&key='+API_KEY,fsDoc({status:'agreed',agreedAt:new Date().toISOString()}),a.idToken)
       .then(function(){return jpost(FS+'/sf_requests/'+d.__id+'/sec?documentId=seller&key='+API_KEY,fsDoc({contact:contact}),a.idToken).catch(function(){})})
       .then(function(){toast('وافقت. الطلب الآن بانتظار اعتماد الإدارة.');render('inbox')})
       .catch(function(e){toast('تعذر: '+e.message)});
      });
     };
     bb.querySelector('.dc').onclick=function(){
      jpatch(FS+'/sf_requests/'+d.__id+'?updateMask.fieldPaths=status&key='+API_KEY,fsDoc({status:'declined'}),a.idToken)
      .then(function(){toast('تم الاعتذار');render('inbox')}).catch(function(){toast('تعذر')});
     };
    } else if(d.status==='agreed'){
     x.innerHTML='<div style="font-size:12px;color:#c9a227;margin-top:8px">وافقت. الطلب عند الإدارة للاعتماد بالمرجع '+esc(d.ref)+'.</div>';
    } else if(d.status==='connected'){
     jget(FS+'/sf_requests/'+d.__id+'/sec/buyer?key='+API_KEY,a.idToken).then(function(sec){
      var dv=document.createElement('div');dv.style.cssText='font-size:13px;color:#ffd166;margin-top:8px';
      dv.textContent='تواصل المشتري: '+(sec?fsDec(sec).contact:'—');
      x.appendChild(dv);
      chatBox(x,d.__id,'seller',a.idToken);
     }).catch(function(){chatBox(x,d.__id,'seller',a.idToken)});
    }
    b.appendChild(c);
   });
  }).catch(function(e){b.innerHTML='<div style="color:#ff9a9a">تعذر تحميل الطلبات</div>'});
 });
}
function renderCart(b){
 var ct=cart();var ids=Object.keys(ct);
 if(!ids.length){b.innerHTML='<div style="text-align:center;color:#9fb4d8;padding:24px">سلتك فارغة. أضف منتجات من تبويب «المنتجات».</div>';return}
 var bySeller={};
 ids.forEach(function(id){var it=ct[id];it.__id=id;(bySeller[it.sellerUid]=bySeller[it.sellerUid]||[]).push(it)});
 var html='';
 Object.keys(bySeller).forEach(function(s){
  html+='<div style="background:#0f2240;border-radius:12px;padding:12px;margin-bottom:10px"><b style="font-size:13px;color:#8fa8d0">طلب للبائع: '+esc(bySeller[s][0].sellerName)+'</b>';
  bySeller[s].forEach(function(it){html+='<div style="display:flex;justify-content:space-between;font-size:14px;margin-top:6px"><span>'+esc(it.name)+'</span><span>× '+it.qty+' <a href="#" data-rm="'+it.__id+'" style="color:#ff9a9a">حذف</a></span></div>'});
  html+='</div>';
 });
 html+='<div style="background:#0f2240;border-radius:12px;padding:14px"><b>بياناتك ليصلك رد البائع</b>'
 +'<input id="sf-bn" placeholder="اسمك" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin:8px 0">'
 +'<input id="sf-bc" placeholder="هاتفك / واتساب / بريدك (لا يظهر للبائع إلا بعد الاعتماد)" style="width:100%;padding:10px;border-radius:10px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff;margin-bottom:8px">'
 +'<button id="sf-send" style="width:100%;padding:11px;border:none;border-radius:10px;background:#1f4e8c;color:#fff;font-size:15px;cursor:pointer">أرسل الطلب لكل بائع</button>'
 +'<div style="font-size:12px;color:#8fd0a8;margin-top:8px">يصل طلبك للبائع؛ إن وافق يُعرض على الإدارة للاعتماد، وبعده يظهر لكل منكما تواصل الآخر وتفتح المحادثة.</div>'
 +'<div style="font-size:12px;color:#e8c76a;margin-top:8px">المنصة تصل بين البائع والمشتري فقط ولا تضمن الصفقة؛ كل طرف مسؤول عن صفقته وسياساته.<br><span dir="ltr">The platform only connects buyers and sellers and does not guarantee the transaction; each party is responsible for their own deal and policies.</span></div>'
 +'<div id="sf-be" style="color:#ff9a9a;font-size:12px;margin-top:6px"></div></div>';
 b.innerHTML=html;
 b.querySelectorAll('[data-rm]').forEach(function(a){a.onclick=function(ev){ev.preventDefault();var c=cart();delete c[a.getAttribute('data-rm')];saveCart(c);render('cart')}});
 $('#sf-send').onclick=function(){
  var bn=$('#sf-bn').value.trim(),bc=$('#sf-bc').value.trim();
  if(!bn||!bc){$('#sf-be').textContent='اكتب اسمك ووسيلة تواصلك';return}
  var sellers=Object.keys(bySeller);var done=0,fail=0;var refs=[];
  sellers.forEach(function(s){
   var items=bySeller[s].map(function(i){return{name:i.name,qty:i.qty}});
   var ref=mkRef();
   jpost(FS+'/sf_requests?key='+API_KEY,fsDoc({sellerUid:s,buyerName:bn,itemsJson:JSON.stringify(items),platform:PLATFORM,createdAt:new Date().toISOString(),status:'new',ref:ref}))
   .then(function(j){
    var rid=j.name.split('/').pop();
    return jpost(FS+'/sf_requests/'+rid+'/sec?documentId=buyer&key='+API_KEY,fsDoc({contact:bc})).then(function(){
     var mr=myreqs();mr.push({id:rid,ref:ref,t:new Date().toISOString()});saveMyreqs(mr);
     refs.push(ref);
     try{fetch('https://sota-leads.safwatbenali.workers.dev/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:bn,contact:bc,product:'sf_request',message:('طلب سوق حقيقي '+ref+': '+items.map(function(i){return i.name+' ×'+i.qty}).join('، ')+' — للبائع '+bySeller[s][0].sellerName).slice(0,590),type:'sf',page:location.hostname})}).catch(function(){})}catch(e){}
     done++;if(done+fail===sellers.length)fin();
    });
   }).catch(function(){fail++;if(done+fail===sellers.length)fin()});
  });
  function fin(){
   if(done&&!fail){saveCart({});b.innerHTML='<div style="text-align:center;color:#8fd0a8;padding:24px">✓ وصل طلبك إلى '+done+' بائع'+(done>1?'ين':'')+'.<br>رقم مرجعك: <b dir="ltr">'+refs.join(' ، ')+'</b><br>تابع حالته من تبويب «تابع طلبك»: بعد موافقة البائع ثم اعتماد الإدارة يظهر لك تواصله وتفتح المحادثة.</div>'}
   else $('#sf-be').textContent='أُرسل '+done+' من '+sellers.length+'. حاول إعادة الباقي.';
  }
 };
}
function renderTrack(b){
 var mr=myreqs();
 if(!mr.length){b.innerHTML='<div style="text-align:center;color:#9fb4d8;padding:24px">لا طلبات من هذا الجهاز. بعد إرسال طلب يظهر هنا برقم مرجعه.</div>';return}
 b.innerHTML='';
 mr.slice().reverse().forEach(function(r){
  jget(FS+'/sf_requests/'+r.id+'?key='+API_KEY).then(function(j){
   if(!j)return;
   var d=fsDec(j);
   var c=reqCard(d,{title:'طلبك'});
   var x=c.querySelector('.x');
   if(d.status==='connected'){
    jget(FS+'/sf_requests/'+r.id+'/sec/seller?key='+API_KEY).then(function(sec){
     var dv=document.createElement('div');dv.style.cssText='font-size:13px;color:#ffd166;margin-top:8px';
     dv.textContent='تواصل البائع: '+(sec?fsDec(sec).contact:'—');
     x.appendChild(dv);
     chatBox(x,r.id,'buyer',null);
    }).catch(function(){chatBox(x,r.id,'buyer',null)});
   }
   b.appendChild(c);
  }).catch(function(){});
 });
}
function renderAdmin(b){
 authBox(b,function(b,a){
  if(a.email.toLowerCase()!==ADMIN_EMAIL){b.innerHTML='<div style="text-align:center;color:#9fb4d8;padding:24px">هذه الصفحة لإدارة المنصة فقط.</div>';return}
  b.innerHTML='<div style="text-align:center;color:#9fb4d8">…جاري التحميل</div>';
  jget(FS+'/config/market?key='+API_KEY,a.idToken).then(function(cfg){
   cfg=cfg?fsDec(cfg):{on:false,rate:3};
   query('sf_requests','status','EQUAL','agreed',a.idToken,100).then(function(rows){
    b.innerHTML='<div style="background:#0f2240;border-radius:12px;padding:14px;margin-bottom:12px"><b>مفتاح العمولة</b>'
    +'<div style="display:flex;align-items:center;gap:10px;margin-top:8px;font-size:14px">'
    +'<label><input type="checkbox" id="sf-con" '+(cfg.on?'checked':'')+'> مفعّلة</label>'
    +'<label>النسبة % <input id="sf-crate" type="number" min="0" max="50" step="0.5" value="'+esc(cfg.rate!=null?cfg.rate:3)+'" style="width:70px;padding:6px;border-radius:8px;border:1px solid #2a3d5c;background:#0b1a30;color:#fff"></label>'
    +'<button id="sf-csave" style="padding:8px 14px;border:none;border-radius:8px;background:#1f4e8c;color:#fff;cursor:pointer">حفظ</button></div>'
    +'<div style="font-size:12px;color:#9fb4d8;margin-top:6px">عند التفعيل: لا يُعتمد الطلب إلا بعد تأكيد إيداع البائع العمولة. عند الإطفاء: الاعتماد مباشر بلا عمولة.</div></div>'
    +'<div id="sf-pend"></div>';
    $('#sf-csave').onclick=function(){
     jpatch(FS+'/config/market?key='+API_KEY,fsDoc({on:$('#sf-con').checked,rate:+$('#sf-crate').value||0}),a.idToken)
     .then(function(){toast('حُفظ مفتاح العمولة')}).catch(function(){toast('تعذر الحفظ')});
    };
    var pb=$('#sf-pend');
    if(!rows.length){pb.innerHTML='<div style="text-align:center;color:#9fb4d8;padding:20px">لا طلبات بانتظار الاعتماد.</div>';return}
    rows.forEach(function(d){
     var c=reqCard(d,{title:d.buyerName});
     var x=c.querySelector('.x');
     var note=cfg.on?('<div style="font-size:12px;color:#c9a227;margin-top:8px">العمولة '+esc(cfg.rate)+'% — اعتمد فقط بعد تأكيد إيداع البائع.</div>'):'<div style="font-size:12px;color:#8fd0a8;margin-top:8px">العمولة مطفأة: اعتماد مباشر.</div>';
     x.innerHTML=note+'<button style="margin-top:8px;width:100%;padding:10px;border:none;border-radius:10px;background:#1f7a4d;color:#fff;font-size:14px;cursor:pointer">اعتماد وربط الطرفين</button>';
     x.querySelector('button').onclick=function(){
      jpatch(FS+'/sf_requests/'+d.__id+'?updateMask.fieldPaths=status&updateMask.fieldPaths=connectedAt&key='+API_KEY,fsDoc({status:'connected',connectedAt:new Date().toISOString()}),a.idToken)
      .then(function(){toast('اعتُمد '+d.ref+' وفُتحت المحادثة بين الطرفين');render('admin')}).catch(function(e){toast('تعذر الاعتماد')});
     };
     pb.appendChild(c);
    });
   });
  });
 });
}
function pollBadge(btn){
 var a=auth();if(!a)return;
 query('sf_requests','sellerUid','EQUAL',a.uid,a.idToken,50).then(function(rows){
  var n=rows.length;var seen=+(localStorage.getItem('sf_req_seen')||0);var u=n-seen;
  var bg=btn.querySelector('.sfmb');
  if(u>0){if(!bg){bg=document.createElement('span');bg.className='sfmb';bg.style.cssText='position:absolute;top:-6px;right:-6px;background:#e03e2d;color:#fff;border-radius:999px;min-width:22px;height:22px;font-size:12px;display:flex;align-items:center;justify-content:center;padding:0 5px';btn.appendChild(bg)}bg.textContent=u}
  else if(bg)bg.remove();
 }).catch(function(){});
}
function boot(){
 if(!document.body)return setTimeout(boot,300);
 var btn=document.createElement('button');
 btn.textContent='🛒 السوق الحقيقي';
 btn.style.cssText='position:fixed;bottom:16px;left:16px;z-index:999998;padding:12px 18px;border:none;border-radius:999px;background:linear-gradient(135deg,#1f7a4d,#1f4e8c);color:#fff;font-size:15px;font-weight:bold;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.45)';
 btn.onclick=panel;
 document.body.appendChild(btn);
 pollBadge(btn);setInterval(function(){pollBadge(btn)},60000);
}
boot();
})();

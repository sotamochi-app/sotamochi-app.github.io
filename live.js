try{window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__7ip=e;window.dispatchEvent(new Event('7ip'))})}catch(e){}
try{var __v=document.createElement('script');__v.src='https://sotamochi.pages.dev/voice.js?v=11';__v.async=true;document.head.appendChild(__v);}catch(e){}
try{window.localStorage.getItem('x');}catch(e){var __m={};try{Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:function(k){return Object.prototype.hasOwnProperty.call(__m,k)?__m[k]:null;},setItem:function(k,v){__m[k]=String(v);},removeItem:function(k){delete __m[k];}}});}catch(e2){}}
/* 7TACH live room: state label, green Start / red Stop (admin), live counters (watching now, joined this session, messages).
   Native apps (community, French, Quran) keep their own live state; every other platform gets a floating live room here. */
(function(){
  var APP=(window.SEVEN_GATE||window.SEVEN_APP||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,19); if(!APP) return;
  var DB='https://sotamochi-data.safwatbenali.workers.dev/v1/projects/orbest-5c34a/databases/(default)/documents';
  var KEY='AIzaSyC5jA1VOL9TjyMBGOatZKe7mg06LA_Z5rc', ADMH='e27c56bcb6248e3021fc12039d6f9572b809fe4a9c7798a521ed074246d4702b';function __sh(s){function r(n,x){return(x>>>n)|(x<<(32-n))}var K=[],i,j,p=0,pr={};for(i=2;p<64;i++)if(!pr[i]){for(j=i*i;j<313;j+=i)pr[j]=1;K[p++]=(Math.pow(i,.5)*4294967296)|0;}  var k2=[];p=0;pr={};for(i=2;p<64;i++)if(!pr[i]){for(j=i*i;j<313;j+=i)pr[j]=1;k2[p++]=(Math.pow(i,1/3)*4294967296)|0;}  var h=[],q=0;pr={};for(i=2;q<8;i++)if(!pr[i]){for(j=i*i;j<20;j+=i)pr[j]=1;h[q++]=(Math.pow(i,.5)*4294967296)|0;}  s=unescape(encodeURIComponent(s));var L=s.length,w=[],b=L*8;s+='\x80';while(s.length%64-56)s+='\0';for(i=0;i<s.length;i++){j=s.charCodeAt(i);w[i>>2]|=j<<((3-i)%4*8);}w[w.length]=(b/4294967296)|0;w[w.length]=b|0;  for(j=0;j<w.length;){var W=w.slice(j,j+=16),o=h.slice(0);for(i=0;i<64;i++){var a=W[i-15],e=W[i-2],a0=o[0],e0=o[4];var t1=o[7]+(r(6,e0)^r(11,e0)^r(25,e0))+((e0&o[5])^(~e0&o[6]))+k2[i]+(W[i]=i<16?W[i]:(W[i-16]+(r(7,a)^r(18,a)^(a>>>3))+W[i-7]+(r(17,e)^r(19,e)^(e>>>10)))|0);var t2=(r(2,a0)^r(13,a0)^r(22,a0))+((a0&o[1])^(a0&o[2])^(o[1]&o[2]));o=[(t1+t2)|0].concat(o);o[4]=(o[4]+t1)|0;o.pop();}for(i=0;i<8;i++)h[i]=(h[i]+o[i])|0;}  var out='';for(i=0;i<8;i++)for(j=3;j>=0;j--){var bt=(h[i]>>(j*8))&255;out+=(bt<16?'0':'')+bt.toString(16);}return out}  function isAD(e){try{return __sh(String(e||'').toLowerCase())===ADMH}catch(x){return false}}
  var NAT=!!document.getElementById('viewLive');
  var LNG=(localStorage.getItem('orb-lang')||document.documentElement.lang||'ar').slice(0,2);
  /* Live room and chat exist only on the public community page. Platforms just point people back to it. */
  if(!NAT){
    if(window.top!==window) return;
    var st=document.createElement('style');st.textContent='#svHome{position:fixed;bottom:14px;left:14px;z-index:99990;display:flex;align-items:center;gap:7px;background:#fff;color:#222;border:1px solid #ccc;border-radius:999px;padding:8px 14px;font:700 14px system-ui,Tahoma,sans-serif;box-shadow:0 4px 14px #0003;text-decoration:none}';document.head.appendChild(st);
    var tx={ar:'💬 انضم لعالم سوتاموتشي',en:'💬 Join the Sotamochi world',fr:'💬 Rejoindre le monde Sotamochi'};
    var a=document.createElement('a');a.id='svHome';a.href='/#live';a.textContent=tx[LNG]||tx.en;
    (document.body?Promise.resolve():new Promise(function(r){document.addEventListener('DOMContentLoaded',r)})).then(function(){document.body.appendChild(a);});
    return;
  }
  var T={ar:{on:'مباشر الآن',off:'غير مباشر',start:'ابدأ البث',stop:'أوقف البث',watch:'يشاهدون الآن',joined:'انضموا في هذه الجلسة',msgs:'الرسائل',room:'غرفة البث',none:'لا يوجد بث الآن. سنعلن عند البدء.',ph:'اكتب رسالة',send:'أرسل',nm:'اسمك',adm:'دخول المدير',em:'البريد',pw:'كلمة المرور',go:'دخول',out:'خروج',close:'إغلاق',err:'تعذر الدخول',ctl:'التحكم بالبث',started:'✅ بدأ البث',stopped:'✅ تم إيقاف البث',fail:'تعذر الحفظ'},
    en:{on:'Live now',off:'Not live',start:'Start live',stop:'Stop live',watch:'Watching now',joined:'Joined this session',msgs:'Messages',room:'Live room',none:'No live now. We will announce when it starts.',ph:'Write a message',send:'Send',nm:'Your name',adm:'Admin login',em:'Email',pw:'Password',go:'Sign in',out:'Sign out',close:'Close',err:'Sign-in failed',ctl:'Live control',started:'✅ Live started',stopped:'✅ Live stopped',fail:'Could not save'},
    fr:{on:'En direct',off:'Hors direct',start:'Démarrer le direct',stop:'Arrêter le direct',watch:'Regardent maintenant',joined:'Ont rejoint',msgs:'Messages',room:'Salle en direct',none:'Pas de direct pour le moment.',ph:'Écrire un message',send:'Envoyer',nm:'Votre nom',adm:'Connexion admin',em:'E-mail',pw:'Mot de passe',go:'Connexion',out:'Déconnexion',close:'Fermer',err:'Échec de connexion',ctl:'Contrôle du direct',started:'✅ Direct démarré',stopped:'✅ Direct arrêté',fail:'Échec'}};
  function t(){return T[LNG]||T.en;}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]});}
  function val(f){if(!f)return null;if('integerValue' in f)return parseInt(f.integerValue,10);if('booleanValue' in f)return f.booleanValue;if('stringValue' in f)return f.stringValue;return null;}
  var S={isLive:false,startedAt:0,title:'',embedUrl:'',tiktok:''}, C={watch:0,joined:0,msgs:0};
  var rid=(function(){var k='7t_rid';try{var v=localStorage.getItem(k);if(!v){v=Math.random().toString(36).slice(2,12);localStorage.setItem(k,v);}return v;}catch(e){return Math.random().toString(36).slice(2,12);}})();
  function sess(){return APP+'_'+(S.startedAt||0);}
  /* ---------- admin token (REST sign in with the admin email + password, kept on this device only) ---------- */
  function getLA(){try{var v=JSON.parse(localStorage.getItem('7t_la')||'null');if(v)return v;}catch(e){}return window.__svla||null;}
  function tok(){try{var a=getLA();return a&&a.exp>Date.now()+30000?a:null;}catch(e){return null;}}
  function refresh(){return new Promise(function(res){try{var a=getLA();if(!a||!a.rt){res(null);return;}
    if(a.exp>Date.now()+30000){res(a);return;}
    fetch('https://sotamochi-data.safwatbenali.workers.dev/st/token?key='+KEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.rt)}).then(function(r){return r.json()}).then(function(j){if(j.id_token){a={it:j.id_token,rt:j.refresh_token,exp:Date.now()+3500000,em:a.em};localStorage.setItem('7t_la',JSON.stringify(a));res(a);}else res(null);}).catch(function(){res(null)});}catch(e){res(null)}});}

  function gLogin(){try{location.href='https://sotamochi.pages.dev/sso.html?o='+encodeURIComponent(location.origin)+'&p='+encodeURIComponent(location.pathname+location.search);}catch(e){}}
  (function(){try{var h=location.hash||'';if(h.indexOf('#svsso=')===0){var v=h.slice(7);if(v!=='none'){var j=JSON.parse(decodeURIComponent(escape(atob(v))));if(j&&j.it&&isAD(j.em)){window.__svla=j;try{localStorage.setItem('7t_la',JSON.stringify(j));}catch(e2){}}}try{history.replaceState(null,'',location.pathname+location.search);}catch(e3){}}}catch(e){}})();
  window.addEventListener('message',function(e){if(e.origin!=='https://sotamochi.pages.dev')return;var d=e.data;if(!d||d.sv!=='auth'||!isAD(d.em)||!d.it)return;try{localStorage.setItem('7t_la',JSON.stringify({it:d.it,rt:d.rt,exp:Date.now()+3500000,em:String(d.em).toLowerCase()}));localStorage.removeItem('sv_hint');}catch(x){}paint();});
  try{if(/[?&#]admin=1/.test(location.search+location.hash))localStorage.setItem('sv_hint','1');}catch(e){}
  function wantStrip(){try{return !!(localStorage.getItem('sv_hint')||localStorage.getItem('7t_internal'));}catch(e){return false;}}
  function isAdm(){if(/[?&]asvisitor=1/.test(location.search))return false;try{var a=getLA();return !!(a&&isAD(a.em));}catch(e){return false}}
  function login(em,pw){return fetch('https://sotamochi-data.safwatbenali.workers.dev/idt/accounts:signInWithPassword?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em,password:pw,returnSecureToken:true})}).then(function(r){return r.json()}).then(function(j){
    if(!j.idToken||!isAD(j.email))throw new Error('x');localStorage.setItem('7t_la',JSON.stringify({it:j.idToken,rt:j.refreshToken,exp:Date.now()+3500000,em:String(j.email).toLowerCase()}));});}
  /* ---------- REST helpers ---------- */
  var BO=0;function quiet(){return Date.now()<BO||(document.visibilityState==='hidden');}function chk(r){if(r&&r.status===429)BO=Date.now()+900000;return r;}
  function getDoc(p){if(Date.now()<BO)return Promise.resolve(null);return fetch(DB+'/'+p,{cache:'no-store'}).then(function(r){chk(r);return r.ok?r.json():null}).catch(function(){return null});}
  function incr(path,fields,extra){var f={app:{stringValue:APP}};var b={writes:[{update:{name:'projects/orbest-5c34a/databases/(default)/documents/'+path,fields:f},updateMask:{fieldPaths:['app']},updateTransforms:[{fieldPath:fields,increment:{integerValue:'1'}}]}]};
    fetch(DB+':commit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),keepalive:true}).catch(function(){});}
  function beat(){if(quiet())return;fetch(DB+'/livePresence/'+APP+'_'+rid+'?updateMask.fieldPaths=app&updateMask.fieldPaths=seen',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{app:{stringValue:APP},seen:{integerValue:String(Math.floor(Date.now()/1000))}}}),keepalive:true}).catch(function(){});}
  function readCounts(){
    if(quiet())return;var since=Math.floor(Date.now()/1000)-150;
    fetch(DB+':runQuery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'livePresence'}],where:{fieldFilter:{field:{fieldPath:'seen'},op:'GREATER_THAN_OR_EQUAL',value:{integerValue:String(since)}}},limit:120}})}).then(function(r){return r.json()}).then(function(a){
      var n=0;(a||[]).forEach(function(x){if(x.document&&x.document.fields&&val(x.document.fields.app)===APP)n++;});C.watch=n;paint();}).catch(function(){});
    getDoc('liveSession/'+sess()).then(function(d){var f=(d&&d.fields)||{};C.joined=val(f.joined)||0;C.msgs=val(f.messages)||0;paint();});
  }
  function readState(){ if(NAT){var n=window.__liveNative;if(n){S.isLive=!!n.isLive;S.startedAt=n.startedAt||0;}paint();return;}
    fetch('https://sota-helper.safwatbenali.workers.dev/data/live').then(function(r){return r.json()}).then(function(j){var o=j&&j.t&&j.items&&j.items[APP];if(!o)throw 0;S.isLive=!!o.isLive;S.startedAt=o.startedAt||0;S.title=o.title||'';S.embedUrl=o.embedUrl||'';S.tiktok=o.tiktokUrl||'';paint();}).catch(function(){getDoc('config/live_'+APP).then(function(d){var f=(d&&d.fields)||{};S.isLive=!!val(f.isLive);S.startedAt=val(f.startedAt)||0;S.title=val(f.title)||'';S.embedUrl=val(f.embedUrl)||'';S.tiktok=val(f.tiktokUrl)||'';paint();});}); }
  function writeState(on){ return refresh().then(function(a){ if(!a)throw new Error('auth');
    var now=Date.now(),fp=['isLive','updatedAt'],f={isLive:{booleanValue:on},updatedAt:{integerValue:String(now)}};
    if(on){fp.push('startedAt');f.startedAt={integerValue:String(now)};}
    return fetch(DB+'/config/live_'+APP+'?'+fp.map(function(x){return 'updateMask.fieldPaths='+x}).join('&'),{method:'PATCH',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.it},body:JSON.stringify({fields:f})}).then(function(r){if(!r.ok)throw new Error('w');S.isLive=on;if(on)S.startedAt=now;paint();});}); }
  /* ---------- UI pieces ---------- */
  function cHtml(){var x=t();return '<span class="lc7"><b>'+C.watch+'</b> '+x.watch+'</span><span class="lc7"><b>'+C.joined+'</b> '+x.joined+'</span><span class="lc7"><b>'+C.msgs+'</b> '+x.msgs+'</span>';}
  var css=document.createElement('style');css.textContent='.lc7box{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.lc7{background:#f1f3f5;color:#222;border-radius:10px;padding:6px 10px;font:600 13px system-ui,Tahoma,sans-serif}.lc7 b{font-size:17px;margin-inline-end:4px}'+
   '#svLP{position:fixed;bottom:14px;left:14px;z-index:99990;display:flex;align-items:center;gap:7px;background:#fff;color:#222;border:1px solid #ccc;border-radius:999px;padding:8px 14px;font:700 14px system-ui,Tahoma,sans-serif;box-shadow:0 4px 14px #0003;cursor:pointer}'+
   '#svLP i,.svdot{width:10px;height:10px;border-radius:50%;background:#9aa0a6;display:inline-block}#svLP.on{background:#e6f7ec;color:#15693a;border-color:#2F9E6E}#svLP.on i{background:#22b45a;box-shadow:0 0 0 4px #22b45a33}'+
   '#svLR{position:fixed;inset:0;z-index:99995;background:#000a;display:none;align-items:center;justify-content:center;padding:12px}#svLR.open{display:flex}#svLR .bx{background:#fff;color:#222;border-radius:18px;width:100%;max-width:560px;max-height:92vh;overflow:auto;padding:16px;font-family:system-ui,Tahoma,sans-serif}'+
   '#svLR h3{margin:0 0 6px}#svLR .pl{aspect-ratio:16/9;background:#111;border-radius:12px;color:#ddd;display:flex;align-items:center;justify-content:center;text-align:center;padding:10px;margin:8px 0}#svLR iframe{width:100%;height:100%;border:0;border-radius:12px}'+
   '#svLR .ms{max-height:170px;overflow:auto;background:#f6f6f8;border-radius:10px;padding:8px;font-size:14px}#svLR input{padding:9px;border:1px solid #ccc;border-radius:9px;font:inherit;width:100%;box-sizing:border-box;margin:3px 0}#svLR button{font:inherit;cursor:pointer;border:0;border-radius:10px;padding:10px 16px}'+
   '.svb{color:#fff;font-weight:800}#svG{background:#1f9d55}#svR{background:#d63a3a}.svb:disabled{opacity:.35;cursor:not-allowed}'+
   '#svCh{position:fixed;bottom:16px;left:132px;z-index:99990;background:#fff;border:1px solid #ddd;border-radius:20px;padding:9px 12px;font:700 13px system-ui;box-shadow:0 2px 8px #0002;display:none}#svAB{position:fixed;top:0;left:0;right:0;z-index:99991;background:#fff;border-bottom:3px solid #ddd;padding:8px 12px;display:none;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;font-family:system-ui,Tahoma,sans-serif;color:#222;box-shadow:0 4px 14px #0003}#svAB button{font:800 16px system-ui,Tahoma,sans-serif;border:0;border-radius:12px;padding:10px 18px;color:#fff;cursor:pointer}#svAB button:disabled{opacity:.35;cursor:not-allowed}';
  document.head.appendChild(css);
  var pill,room,bar;
  function build(){
    if(!NAT){
      pill=document.createElement('button');pill.id='svLP';pill.type='button';document.body.appendChild(pill);pill.onclick=openRoom;chip=document.createElement('button');chip.id='svCh';chip.type='button';chip.textContent=(LNG==='ar')?'🔑 دخول المدير':'🔑 Admin';chip.onclick=gLogin;document.body.appendChild(chip);
      room=document.createElement('div');room.id='svLR';room.dir=(LNG==='ar'||LNG==='ur'||LNG==='fa')?'rtl':'ltr';document.body.appendChild(room);
      room.onclick=function(e){if(e.target===room)closeRoom();};
    }
    bar=document.createElement('div');bar.id='svAB';document.body.appendChild(bar);
  }
  var chip,open=false,msgs=[];
  function openRoom(){open=true;room.classList.add('open');joinOnce();beat();readCounts();loadMsgs();paint();}
  function closeRoom(){open=false;room.classList.remove('open');}
  function joinOnce(){if(!S.isLive)return;var k='7t_lj_'+sess();try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1');}catch(e){}incr('liveSession/'+sess(),'joined');}
  function loadMsgs(){var pre=APP+'_';fetch(DB+':runQuery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'liveMsgs'}],where:{compositeFilter:{op:'AND',filters:[{fieldFilter:{field:{fieldPath:'__name__'},op:'GREATER_THAN_OR_EQUAL',value:{referenceValue:'projects/orbest-5c34a/databases/(default)/documents/liveMsgs/'+pre}}},{fieldFilter:{field:{fieldPath:'__name__'},op:'LESS_THAN',value:{referenceValue:'projects/orbest-5c34a/databases/(default)/documents/liveMsgs/'+pre+'~'}}}]}},orderBy:[{field:{fieldPath:'__name__'},direction:'DESCENDING'}],limit:40}})}).then(function(r){return r.json()}).then(function(a){
    msgs=(a||[]).filter(function(x){return x.document}).map(function(x){var f=x.document.fields;return {n:val(f.name),t:val(f.text)};}).reverse();paint();}).catch(function(){});}
  function sendMsg(){var nm=(document.getElementById('svN').value||'').trim().slice(0,30)||'—',tx=(document.getElementById('svT').value||'').trim().slice(0,200);if(!tx)return;
    try{localStorage.setItem('7t_nm',nm);}catch(e){}
    var id=APP+'_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
    fetch(DB+'/liveMsgs?documentId='+id,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{app:{stringValue:APP},name:{stringValue:nm},text:{stringValue:tx},at:{integerValue:String(Date.now())}}})}).then(function(r){if(r.ok){incr('liveSession/'+sess(),'messages');document.getElementById('svT').value='';msgs.push({n:nm,t:tx});C.msgs++;paint();}});}
  window.sevenLiveMsg=function(){incr('liveSession/'+sess(),'messages');C.msgs++;paint();};
  function paint(){
    var x=t(),stT=S.isLive?x.on:x.off;
    if(pill){pill.className=S.isLive?'on':'';pill.innerHTML='<i></i><span>'+stT+'</span>';}
    if(room&&open){
      var nm='';try{nm=localStorage.getItem('7t_nm')||'';}catch(e){}
      room.innerHTML='<div class="bx"><div style="display:flex;justify-content:space-between;align-items:center"><h3>'+x.room+'</h3><button id="svX" style="background:#eee">'+x.close+'</button></div>'+
       '<div class="lc7box"><span class="lc7"><i class="svdot" style="background:'+(S.isLive?'#22b45a':'#9aa0a6')+'"></i> '+stT+'</span>'+cHtml()+'</div>'+
       '<div class="pl">'+(S.isLive&&/^https:\/\/www\.youtube\.com\/embed\//.test(S.embedUrl||'')?'<iframe src="'+esc(S.embedUrl)+'" allowfullscreen allow="autoplay; encrypted-media"></iframe>':(S.isLive?esc(S.title||x.on):x.none))+'</div>'+
       (S.isLive&&/^https:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//.test(S.tiktok||'')?'<a href="'+esc(S.tiktok)+'" target="_blank" rel="noopener" style="display:block;text-align:center;background:#111;color:#fff;border-radius:12px;padding:12px;font-weight:700;text-decoration:none;margin:6px 0">🎵 '+(LNG==='ar'?'شاهد بثنا في الفيديوهات القصيرة':LNG==='fr'?'Regarder notre direct en vidéos courtes':'Watch our live in short videos')+'</a>':'')+'<div class="ms">'+(msgs.length?msgs.map(function(m){return '<div><b>'+esc(m.n)+':</b> '+esc(m.t)+'</div>'}).join(''):'<span style="opacity:.6">—</span>')+'</div>'+
       '<input id="svN" maxlength="30" placeholder="'+x.nm+'" value="'+esc(nm)+'"><div style="display:flex;gap:6px"><input id="svT" maxlength="200" placeholder="'+x.ph+'"><button id="svS" style="background:#0F9D8A;color:#fff">'+x.send+'</button></div>'+
       '<div style="margin-top:10px;border-top:1px solid #eee;padding-top:8px">'+(isAdm()?'<button id="svO" style="background:#eee">'+x.out+'</button>':'<details open><summary style="cursor:pointer;opacity:.7">'+x.adm+'</summary><button id="svGg" type="button" style="background:#4285f4;color:#fff;margin-bottom:6px">'+((LNG==='ar')?'الدخول بجوجل':'Sign in with Google')+'</button><input id="svE" type="email" dir="ltr" placeholder="'+x.em+'"><input id="svP" type="password" dir="ltr" placeholder="'+x.pw+'"><button id="svL" style="background:#222;color:#fff">'+x.go+'</button><div id="svEr" style="color:#c00"></div></details>')+'</div></div>';
      document.getElementById('svX').onclick=closeRoom;document.getElementById('svS').onclick=sendMsg;
      var o=document.getElementById('svO');if(o)o.onclick=function(){localStorage.removeItem('7t_la');paint();};
      var gg=document.getElementById('svGg');if(gg)gg.onclick=gLogin;var l=document.getElementById('svL');if(l)l.onclick=function(){login(document.getElementById('svE').value.trim(),document.getElementById('svP').value).then(function(){paint();}).catch(function(){document.getElementById('svEr').textContent=x.err;});};
    }
    /* admin bar (non-native platforms: signed-in admin; native apps have their own bar, we only add counters there) */
    if(chip)chip.style.display=isAdm()?'none':'block';
    if(!NAT){
      if(isAdm()){bar.style.display='flex';bar.innerHTML='<span style="font-weight:800"><i class="svdot" style="background:'+(S.isLive?'#22b45a':'#9aa0a6')+';margin-inline-end:6px"></i>'+x.ctl+': '+stT+'</span><span class="lc7box" style="margin:0">'+cHtml()+'</span><span style="display:flex;gap:8px"><button id="svG" '+(S.isLive?'disabled':'')+' style="background:#1f9d55">▶ '+x.start+'</button><button id="svR" '+(S.isLive?'':'disabled')+' style="background:#d63a3a">■ '+x.stop+'</button></span><span id="svM" style="flex-basis:100%;color:#15693a;font-weight:700"></span>';
        document.getElementById('svG').onclick=function(){go(true)};document.getElementById('svR').onclick=function(){go(false)};document.body.style.paddingTop='64px';}
      else if(wantStrip()){bar.style.display='flex';bar.innerHTML='<span style="font-weight:800">'+((LNG==='ar')?'مدير الخدمة؟ سجّل الدخول لتظهر أزرار البث':'Platform admin? Sign in to show the live controls')+'</span><button id="svGo" type="button" style="background:#4285f4;color:#fff">'+((LNG==='ar')?'الدخول بجوجل':'Sign in with Google')+'</button>';document.getElementById('svGo').onclick=gLogin;document.body.style.paddingTop='64px';}else{bar.style.display='none';}
    } else {
      var ab=document.getElementById('adminLiveBar'),has=ab&&ab.querySelector('.lcn7');
      if(ab&&ab.style.display!=='none'){ if(!has){var d=document.createElement('div');d.className='lc7box lcn7';d.style.flexBasis='100%';ab.appendChild(d);} ab.querySelector('.lcn7').innerHTML=cHtml(); }
      var vl=document.getElementById('viewLive');if(vl){var h=vl.querySelector('.lcr7');if(!h){var c0=vl.querySelector('.card');if(c0){h=document.createElement('div');h.className='lc7box lcr7';c0.parentNode.insertBefore(h,c0.nextSibling);}}if(h)h.innerHTML=cHtml();}
    }
  }
  function go(on){writeState(on).then(function(){var m=document.getElementById('svM');if(m){m.textContent=on?t().started:t().stopped;setTimeout(function(){if(m)m.textContent='';},6000);}}).catch(function(){var m=document.getElementById('svM');if(m)m.textContent=t().fail;});}
  /* ---------- run ---------- */
  function visible(){return NAT?(document.getElementById('viewLive')&&!document.getElementById('viewLive').classList.contains('hidden')):open;}
  function init(){
    build();readState();readCounts();paint();
    setInterval(function(){if(NAT||!quiet())readState();},NAT?3000:90000);
    setInterval(function(){if(visible()||isAdm()){if(visible())beat();readCounts();if(open)loadMsgs();}},120000);
    setInterval(function(){if(visible())beat();},120000);
    if(NAT){var lastV=false;setInterval(function(){var v=visible();if(v&&!lastV){joinOnce();beat();readCounts();}lastV=v;paint();},2000);}
  }
  if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();

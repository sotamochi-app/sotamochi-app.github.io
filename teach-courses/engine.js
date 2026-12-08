"use strict";
/* Sotamochi teaching engine: numbered sessions, gating, TTS, local progress */
var TRACK=null;
function SM_START(){
TRACK=window.TRACK;
document.title=TRACK.title+" | Sotamochi";
document.getElementById("tTitle").innerHTML=TRACK.title;
document.getElementById("tSub").textContent=TRACK.sub;
var $=function(i){return document.getElementById(i)};
/* speech */
var VOICE=null;
function pickVoice(){var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.startsWith(TRACK.lang)});
  function sc(v){var s=0,n=(v.name||"").toLowerCase(),l=v.lang.toLowerCase().replace("_","-");if(l===TRACK.lang+"-us"||l===TRACK.lang+"-fr")s+=3;else if(l.indexOf(TRACK.lang+"-")===0)s+=2;
   if(/natural|neural|google|samantha|aria|jenny|zira|daniel|siri|enhanced|premium/.test(n))s+=4;if(v.localService===false)s+=1;return s}
  VOICE=vs.sort(function(a,b){return sc(b)-sc(a)})[0]||null}
if("speechSynthesis" in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function speak(t,rate){if(TRACK.noTTS)return;if(!("speechSynthesis" in window))return;speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(t);u.lang=TRACK.lang==="fr"?"fr-FR":TRACK.lang==="en"?"en-US":TRACK.lang;
  if(VOICE)u.voice=VOICE;u.rate=rate||0.85;u.volume=1;speechSynthesis.speak(u)}
var _wt=null;
function speakWord(t){if(TRACK.noTTS||!("speechSynthesis" in window))return;clearTimeout(_wt);speechSynthesis.cancel();var rs=[0.65,0.8,0.9],i=0;
  (function go(){if(i>=rs.length)return;var u=new SpeechSynthesisUtterance(t);u.lang=TRACK.lang==="fr"?"fr-FR":TRACK.lang==="en"?"en-US":TRACK.lang;if(VOICE)u.voice=VOICE;u.rate=rs[i];u.pitch=1;u.volume=1;i++;
   u.onend=function(){_wt=setTimeout(go,550)};speechSynthesis.speak(u)})()}
var AL={"rouge":"red","bleu":"blue","vert":"green","jaune":"yellow","noir":"black","blanc":"white","rose":"pink","un":"one","deux":"two","trois":"three","quatre":"four","cinq":"five","six":"six","sept":"seven","huit":"eight","neuf":"nine","dix":"ten","onze":"eleven","douze":"twelve","treize":"thirteen","quatorze":"fourteen","quinze":"fifteen","vingt":"twenty","la famille":"family",
"\u0628\u0627\u0628":"door","\u0643\u062a\u0627\u0628":"book","\u0642\u0645\u0631":"moon","\u0648\u0631\u062f\u0629":"flower","\u0641\u064a\u0644":"elephant","\u062c\u0645\u0644":"camel","\u0645\u062f\u0631\u0633\u0629":"school","\u0623\u0633\u062f":"lion","\u062a\u0641\u0627\u062d":"apple","\u062b\u0639\u0644\u0628":"fox","\u062e\u0628\u0632":"bread","\u062f\u0648\u062f":"worm","\u0630\u0631\u0629":"corn","\u0631\u0632":"rice","\u0632\u0631\u0627\u0639\u0629":"farm","\u0633\u0645\u0627\u0621":"sky","\u0634\u0645\u0633":"sun","\u0635\u0628\u0627\u062d":"morning","\u0636\u0648\u0621":"light","\u0638\u0644":"shadow","\u0639\u0646\u0628":"grapes","\u063a\u064a\u0645\u0629":"cloud","\u0646\u062c\u0645\u0629":"star","\u0647\u0644\u0627\u0644":"crescent","\u064a\u062f":"hand","\u062d\u0635\u0627\u0646":"horse","\u0644\u064a\u0645\u0648\u0646":"lemon","\u0645\u0648\u0632":"banana","\u0645\u0643\u062a\u0628\u0629":"library","\u062d\u062f\u064a\u0642\u0629":"garden","\u0637\u0627\u0626\u0631\u0629":"plane","\u0645\u0633\u062a\u0634\u0641\u0649":"hospital","\u062c\u0627\u0645\u0639\u0629":"university"};
function imgWord(W){if(W[1]&&String(W[1]).indexOf("\u00b7")>0&&/[\u0600-\u06FF]/.test(W[0]))return String(W[1]).split("\u00b7")[1].trim();return W[0]}
function imgFor(w){var k=String(w).replace(/[\u064B-\u065F\u0670]/g,"").toLowerCase().trim();if(AL[k])k=AL[k];return "assets/w/"+k.replace(/[^a-z]/g,"")+".svg"}
var VW=null;
function vOpen(ci,j){var W=window.SM._w[ci];if(!W)return;VW={ci:ci,j:j,max:false,min:false};vDraw()}
function vDraw(){var W=window.SM._w[VW.ci][VW.j],el=document.getElementById("vw");
  if(!el){el=document.createElement("div");el.id="vw";document.body.appendChild(el)}
  el.className="vw"+(VW.max?" max":"")+(VW.min?" min":"");
  el.innerHTML='<div class="vwWin" role="dialog" aria-label="'+W[0]+'"><div class="vwBar"><button class="vwb back" aria-label="رجوع" onclick="SM.vBack()">&#8592;</button><span class="vwT">'+W[0]+'</span>'
   +'<button class="vwb min" aria-label="تصغير" onclick="SM.vMin()">&#8211;</button><button class="vwb mx" aria-label="'+(VW.max?"استعادة":"تكبير")+'" onclick="SM.vMax()">'+(VW.max?"&#10064;":"&#9744;")+'</button><button class="vwb x" aria-label="إغلاق" onclick="SM.vClose()">&#10005;</button></div>'
   +'<div class="vwBody"><img alt="'+W[0]+'" src="'+imgFor(imgWord(W))+'" onerror="this.style.display=\'none\'"><div class="vwW">'+W[0]+'</div><div class="vwM">'+W[1]+'</div><button class="btn" onclick="SM.vSay()">&#128266; اسمعها</button></div></div>'
   +'<div class="vwChip" onclick="SM.vMin()"><img alt="" src="'+imgFor(imgWord(W))+'" onerror="this.style.display=\'none\'"><span>'+W[0]+'</span></div>';
  if(!VW.min)speakWord(W[0])}
function vClose(){var el=document.getElementById("vw");if(el)el.remove();VW=null;try{speechSynthesis.cancel()}catch(_){}}
function vMax(){if(!VW)return;VW.max=!VW.max;vDraw()}
function vMin(){if(!VW)return;VW.min=!VW.min;vDraw()}
function vBack(){if(!VW)return;var n=window.SM._w[VW.ci].length;VW.j=(VW.j-1+n)%n;vDraw()}
function vSay(){if(VW)speakWord(window.SM._w[VW.ci][VW.j][0])}
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&VW)vClose()});

/* window chrome for every lesson screen: size, fullscreen, maximize/restore, minimize, close */
(function(){var K="sm-zoom",z=1;try{var s=parseFloat(localStorage.getItem(K));if(s>=0.8&&s<=2.4)z=s}catch(_){}
var wrap=document.querySelector(".wrap"),app=document.getElementById("app");if(!wrap||!app||document.getElementById("winbar"))return;
var bar=document.createElement("div");bar.id="winbar";
bar.innerHTML='<button class="wb" id="wbm" aria-label="\u062a\u0635\u063a\u064a\u0631 \u0627\u0644\u062e\u0637">A\u2212</button><button class="wb" id="wbp" aria-label="\u062a\u0643\u0628\u064a\u0631 \u0627\u0644\u062e\u0637">A+</button><span class="wbz" id="wbz"></span><span class="wbs"></span><button class="wb" id="wbh" aria-label="\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0631\u0627\u0628\u0637">\u{1F517}</button><button class="wb" id="wbf" aria-label="\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629">\u26F6</button><button class="wb" id="wbx" aria-label="\u062a\u0643\u0628\u064a\u0631 \u0623\u0648 \u0627\u0633\u062a\u0639\u0627\u062f\u0629">\u25A1</button><button class="wb" id="wbn" aria-label="\u062a\u0635\u063a\u064a\u0631 \u0627\u0644\u0646\u0627\u0641\u0630\u0629">\u2212</button><button class="wb wbc" id="wbc" aria-label="\u0625\u063a\u0644\u0627\u0642">\u2715</button>';
wrap.insertBefore(bar,wrap.firstChild);
function ap(){app.style.zoom=z;document.getElementById("wbz").textContent=Math.round(z*100)+"%";try{localStorage.setItem(K,String(z))}catch(_){}}
ap();
document.getElementById("wbp").onclick=function(){z=Math.min(2.4,Math.round((z+0.15)*100)/100);ap()};
document.getElementById("wbm").onclick=function(){z=Math.max(0.8,Math.round((z-0.15)*100)/100);ap()};
document.getElementById("wbx").onclick=function(){wrap.classList.toggle("wmax")};
document.getElementById("wbn").onclick=function(){var m=wrap.classList.toggle("wmin");this.textContent=m?"\u25A3":"\u2212";this.setAttribute("aria-label",m?"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u0646\u0627\u0641\u0630\u0629":"\u062a\u0635\u063a\u064a\u0631 \u0627\u0644\u0646\u0627\u0641\u0630\u0629")};
document.getElementById("wbh").onclick=function(){var h=location.hostname,base=/(\.web\.app|\.firebaseapp\.com)$/.test(h)?"https://sotamochi.pages.dev":location.origin,u=base+location.pathname+location.search,t=document.title.replace(/<[^>]*>/g,"");if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return}var btn=this;function ok(){btn.textContent="\u2713";setTimeout(function(){btn.textContent="\u{1F517}"},1500)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(ok,function(){prompt("",u)})}else prompt("",u)};
document.getElementById("wbf").onclick=function(){var d=document,r=d.documentElement;if(d.fullscreenElement){d.exitFullscreen()}else if(r.requestFullscreen){r.requestFullscreen().catch(function(){wrap.classList.add("wmax")})}else{wrap.classList.add("wmax")}};
document.getElementById("wbc").onclick=function(){if(CS){try{speechSynthesis.cancel()}catch(_){}home()}else{location.href="index.html"}};
})();
/* progress */
var KEY="sm-track-"+TRACK.id;
var PR={};try{PR=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(_){PR={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(PR))}catch(_){}}
function doneCount(){return TRACK.sessions.filter(function(s){return PR[s.id]&&PR[s.id].done}).length}
/* home */
function home(){
  var pc=Math.round(doneCount()/TRACK.sessions.length*100);
  var h='<div class="card"><div class="bar"><i style="width:'+pc+'%"></i></div>';
  var lastUnit="";
  TRACK.sessions.forEach(function(s,i){
    if(s.unit&&s.unit!==lastUnit){lastUnit=s.unit;h+='<div class="unitHead">'+s.unit+'</div>'}
    var done=PR[s.id]&&PR[s.id].done;
    var locked=i>0&&!(PR[TRACK.sessions[i-1].id]&&PR[TRACK.sessions[i-1].id].done);
    var sc=PR[s.id]&&PR[s.id].score!=null?" · "+PR[s.id].score+"%":"";
    h+='<div class="sessRow'+(locked?" locked":"")+'"><span class="n">'+(i+1)+'</span><span class="t">'+s.title+sc+'<span class="d">'+s.dur+' دقيقة'+(done?" · مكتملة ✅":"")+'</span></span>'+
      (locked?'<span>🔒</span>':'<button class="btn ghost" onclick="SM.openSession('+i+')">'+(done?"إعادة":"ابدأ")+'</button>')+'</div>'});
  h+='</div>';
  if(doneCount()===TRACK.sessions.length)h+='<div class="card" style="text-align:center"><div class="scoreBig">🎉</div><p>أنهيت هذا المنهج كاملًا! أحسنت.</p></div>';
  $("app").innerHTML=h}
/* session */
var CS=null,CI=0,QOK=0,QTOT=0;
function openSession(i){CS=TRACK.sessions[i];CI=0;QOK=0;
  QTOT=CS.steps.filter(function(s){return s.t==="quiz"}).reduce(function(a,s){return a+s.items.length},0);
  window.SM._w={};window.SM._g={};window.SM._q={};
  CS.steps.forEach(function(st,ci){
    if(st.words)window.SM._w[ci]=st.words;
    if(st.gram)window.SM._g[ci]=st.gram.map(function(G){return G[0].replace(/<[^>]+>/g,"")});
    if(st.ayat)window.SM._a[ci]=st.ayat.map(function(A){return A[1]||""});
    if(st.t==="quiz")window.SM._q[ci]=st.items.map(function(it){return it.say||""})});
  render()}
function render(){
  var st=CS.steps[CI];
  var h='<div class="card">';
  h+='<div style="opacity:.7;font-size:12px;margin-bottom:6px">الجلسة '+CS.n+': '+CS.title+' · خطوة '+(CI+1)+' من '+CS.steps.length+'</div>';
  if(TRACK.teacher){var th=TRACK.teacher;
    var av=th.img?'<img src="'+th.img+'" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid rgba(240,200,80,.55)">':'<div style="width:44px;height:44px;border-radius:50%;background:#1f6f4a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:20px;border:2px solid rgba(240,200,80,.55)">'+th.name.charAt(0)+'</div>';
    h+='<div style="display:flex;align-items:center;gap:10px;margin:4px 0 10px">'+av+'<div><div style="font-weight:bold;font-size:15px">'+th.name+'</div><div style="opacity:.55;font-size:12px">معلمك في هذه الجلسة</div></div></div>';
    if(CI===0&&th.hi)h+='<div style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 12px;margin-bottom:10px;line-height:1.9">'+th.hi+'</div>'}
  if(st.t==="teach"){
    h+='<div class="stepTitle">'+st.title+'</div><div class="teach"><p>'+st.body+'</p>';
    if(st.aud){h+='<div style="text-align:center;margin:8px 0"><button class="btn ghost" onclick="SM.playTeach()">🎧 استمع للمعلم</button></div>'}
    if(st.words){h+='<div class="bigRow">';st.words.forEach(function(W,j){h+='<div class="word"><img class="wi" alt="'+W[0]+'" src="'+imgFor(imgWord(W))+'" onerror="this.style.display=\'none\'" onclick="SM.vOpen('+CI+','+j+')"><span class="w" onclick="SM.speakWord(SM._w['+CI+']['+j+'][0])">'+W[0]+'</span><span class="m">'+W[1]+'</span><button class="wsay" aria-label="استمع" onclick="SM.speakWord(SM._w['+CI+']['+j+'][0])">&#128266;</button></div>'});h+='</div>'}
    if(st.ayat){h+='<div>';st.ayat.forEach(function(A,j){h+='<div class="ayah"><span class="atx">'+A[0]+'</span>'+(A[1]?'<button class="btn ghost" onclick="SM.playAya('+CI+','+j+')">▶</button>':'')+'</div>'});h+='</div>';
      if(st.playAll)h+='<div style="text-align:center;margin-top:8px"><button class="btn ghost" onclick="SM.playAll('+CI+')">🔊 استمع كاملًا بالترتيب</button></div>'}
    if(st.gram){st.gram.forEach(function(G,j){h+='<div class="gram" onclick="SM.speak(SM._g['+CI+']['+j+'],0.85)">'+G[0]+' <span style="opacity:.6">🔊</span></div><div class="gramAr">'+G[1]+'</div>'})}
    h+='</div>';
  }else{
    h+=quizHTML(st);
  }
  if(st.t==="teach"){
    h+='<div class="rowBtns" style="margin-top:10px;align-items:center"><span style="font-weight:bold">فهمتوا يا ولاد؟</span><button class="btn ghost" onclick="SM.next()">فهمت ✅</button><button class="btn ghost" onclick="SM.again()">مش فاهم 🔁</button></div>';
    h+='<div id="againBox"></div><div id="relayBox"></div>';
    h+=askHTML()}
  h+='<div class="rowBtns"><button class="btn ghost" onclick="SM.home()">الجلسات</button>'+
    (st.t==="teach"?'<button class="btn" onclick="SM.next()">'+(CI===CS.steps.length-1?"إنهاء الجلسة":"التالي")+'</button>':'')+'</div></div>';
  $("app").innerHTML=h;
  if(TAUD){TAUD.pause();TAUD=null}
  if(st.t==="teach"&&st.aud){playTeach()}
  window.scrollTo(0,0)}
function quizHTML(st){
  var it=st.items[st.cur||(st.cur=0)];
  var h='<div class="stepTitle">سؤال '+(st.cur+1)+' من '+st.items.length+'</div>';
  h+='<p style="font-size:19px;line-height:2;text-align:center">'+it.q+'</p>';
  if(it.say)h+='<div style="text-align:center;margin-bottom:6px"><button class="btn ghost" onclick="SM.speak(SM._q['+CI+']['+st.cur+'],0.8)">🔊 اسمع</button></div>';
  it.opts.forEach(function(o,j){h+='<button class="opt'+(it.ltr?" qEn":"")+'" id="opt'+j+'" onclick="SM.answer(this,'+j+','+it.a+')">'+o+'</button>'});
  h+='<div class="fb" id="fb"></div>';
  return h}
function answer(btn,j,a){
  var st=CS.steps[CI];
  if(st.answered)return;st.answered=true;
  if(j===a){btn.classList.add("ok");QOK++;$("fb").textContent="أحسنت! إجابة صحيحة ✅";sfxOk()}
  else{btn.classList.add("no");$("opt"+a).classList.add("ok");$("fb").textContent="الإجابة الصحيحة موضحة بالأخضر";sfxNo()}
  setTimeout(function(){
    st.answered=false;
    if(st.cur+1<st.items.length){st.cur++;render()}
    else{st.cur=0;next()}
  },1400)}
function next(){
  if(CI+1<CS.steps.length){CI++;render()}
  else{
    var score=QTOT?Math.round(QOK/QTOT*100):100;
    PR[CS.id]={done:true,score:score};save();
    var h='<div class="card" style="text-align:center"><div class="scoreBig">'+(score>=70?"🌟":"💪")+'</div>'+
      '<p style="font-size:19px">انتهت الجلسة '+CS.n+'!</p>'+
      (QTOT?'<p>نتيجتك: '+score+'% ('+QOK+' من '+QTOT+')</p>':'')+
      '<div class="rowBtns" style="justify-content:center"><button class="btn" onclick="SM.home()">عودة للجلسات</button></div></div>';
    $("app").innerHTML=h}}
/* real-audio playback (Quran recitation etc.) */
var AU=null;
function playAya(ci,j){var u=window.SM._a[ci]&&window.SM._a[ci][j];if(!u)return;
  try{if(!AU)AU=new Audio();AU.onended=null;AU.volume=1;AU.src=u;var p=AU.play();if(p&&p.catch)p.catch(function(){})}catch(_){}}
function playAll(ci){var urls=window.SM._a[ci]||[];var i=0;
  try{if(!AU)AU=new Audio()}catch(_){return}
  function nxt(){if(i>=urls.length){AU.onended=null;return}
    AU.src=urls[i++];var p=AU.play();if(p&&p.catch)p.catch(function(){})}
  AU.onended=nxt;nxt()}
/* sounds */
var AC=null;
function tone(f,d,g){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  var o=AC.createOscillator(),v=AC.createGain();o.frequency.value=f;o.type="sine";
  v.gain.setValueAtTime(g||0.15,AC.currentTime);v.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+d);
  o.connect(v);v.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(_){}}
function sfxOk(){tone(660,0.12);setTimeout(function(){tone(880,0.18)},110)}
function sfxNo(){tone(220,0.25,0.12)}
/* TTS-safe word/gram registries (avoid inline-quote bugs); rebuilt per session in openSession */
var TAUD=null;
function playTeach(){var st=CS.steps[CI];if(!st||!st.aud)return;
  if(TAUD){TAUD.pause();TAUD=null}
  TAUD=new Audio(st.aud);
  TAUD.play().catch(function(){})}
/* adaptive teacher: slow re-explain + ask-your-teacher (relay optional) */
var RELAY=(typeof window!=="undefined"&&window.SM_RELAY)||"/api/teach";
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function askHTML(){
 var h='<div style="margin-top:14px;border-top:1px dashed rgba(255,255,255,.15);padding-top:10px">';
 h+='<div style="font-weight:bold;margin-bottom:6px">اسأل معلمك 🎓</div>';
 h+='<div style="display:flex;gap:6px"><input id="askIn" type="text" placeholder="اكتب سؤالك هنا يا بطل..." style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:inherit;font-family:inherit;font-size:14px">';
 h+='<button class="btn ghost" onclick="SM.mic()" title="اتكلم">🎤</button><button class="btn" onclick="SM.ask()">ابعت</button></div>';
 h+='<div id="askOut" style="margin-top:8px"></div></div>';
 return h}
function qCountOk(){try{var k="sm-ask-"+TRACK.id;var d=new Date().toISOString().slice(0,10);
 var o=JSON.parse(localStorage.getItem(k)||'{"d":"","c":0}');if(o.d!==d)o={d:d,c:0};
 if(o.c>=20)return false;o.c++;localStorage.setItem(k,JSON.stringify(o));return true}catch(_){return true}}
function postRelay(body,cb){
 try{var ctl=new AbortController();var to=setTimeout(function(){ctl.abort()},15000);
  fetch(RELAY,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:ctl.signal})
   .then(function(r){clearTimeout(to);if(!r.ok)throw 0;return r.json()})
   .then(function(d){cb(d&&d.reply?String(d.reply):"")})
   .catch(function(){cb("")})}catch(_){cb("")}}
function stepItems(st){var items=[];
 if(st.words)st.words.forEach(function(W){items.push({t:W[0],m:W[1]})});
 if(st.gram)st.gram.forEach(function(G){items.push({t:G[0].replace(/<[^>]+>/g,""),m:G[1]})});
 return items}
function again(){
 var st=CS.steps[CI];if(!st||st.t!=="teach")return;
 var box=$("againBox");
 box.innerHTML='<div style="background:rgba(255,255,255,.06);border-radius:12px;padding:9px 12px;line-height:2;margin-top:6px">مفيش مشكلة يا بطل! هنقولها تاني بالراحة، نقطة نقطة. ركز معايا...</div>';
 slowShow(st,0);
 var rb=$("relayBox");rb.innerHTML="";
 postRelay({mode:"explain",ctx:{track:TRACK.id,session:CS.n,step:st.title||"",teacher:(TRACK.teacher&&TRACK.teacher.name)||"بابا شار"}},function(reply){
  if(reply&&rb){rb.innerHTML='<div style="background:rgba(240,200,80,.1);border:1px solid rgba(240,200,80,.3);border-radius:12px;padding:10px 12px;line-height:2;margin-top:8px"><b>شرح المعلم بطريقة تانية:</b><br>'+esc(reply)+'</div>';
   speak(reply,0.75)}})}
function slowShow(st,k){
 var items=stepItems(st);if(!items.length)return;
 var box=$("againBox");if(!box)return;
 window.SM._slow=items.map(function(x){return x.t});
 if(k>=items.length){box.innerHTML='<div style="opacity:.85;margin-top:10px;line-height:2">خلصنا الإعادة يا أبطال! فهمتوا يا ولاد؟ لو لسه مش واضحة، دوس «مش فاهم» تاني وهقولها بطريقة جديدة.</div>';return}
 var it=items[k];
 box.innerHTML='<div class="card" style="text-align:center;margin-top:8px"><div style="font-size:13px;opacity:.7;margin-bottom:4px">نقطة '+(k+1)+' من '+items.length+' · بالراحة خالص</div>'+
  '<div style="font-size:26px;font-weight:bold;direction:ltr">'+esc(it.t)+'</div><div style="font-size:18px;margin-top:6px">'+esc(it.m)+'</div>'+
  '<div class="rowBtns" style="justify-content:center;margin-top:10px"><button class="btn ghost" onclick="SM.speak(SM._slow['+k+'],0.7)">🔊 اسمعها تاني</button>'+
  '<button class="btn" onclick="SM.slowNext('+(k+1)+')">'+(k+1<items.length?'اللي بعده':'خلصنا ✔')+'</button></div></div>';
 speak(it.t,0.7)}
function slowNext(k){var st=CS.steps[CI];if(st)slowShow(st,k)}
function ask(){
 var inEl=$("askIn"),out=$("askOut");if(!inEl||!out)return;
 var q=(inEl.value||"").trim();if(!q)return;
 if(!qCountOk()){out.innerHTML='<div style="opacity:.85;line-height:2">وصلنا لحد أسئلة النهاردة (٢٠ سؤال). نكمل بكرة إن شاء الله يا بطل!</div>';return}
 out.innerHTML='<div style="opacity:.7">ثانية واحدة يا بطل، معلمك بيفكر...</div>';
 var st=CS.steps[CI]||{};
 postRelay({mode:"ask",ctx:{track:TRACK.id,session:CS.n,step:st.title||"",teacher:(TRACK.teacher&&TRACK.teacher.name)||"بابا شار",q:q}},function(reply){
  if(reply){out.innerHTML='<div style="background:rgba(255,255,255,.06);border-radius:12px;padding:10px 12px;line-height:2">'+esc(reply)+'</div>';speak(reply,0.8)}
  else{out.innerHTML='<div style="opacity:.85;line-height:2">معلمك مش متصل دلوقتي. جرب تاني لما النت يشتغل، أو دوس «مش فاهم» فوق وهنشرحها تاني من غير نت خالص.</div>'}})}
function mic(){
 var out=$("askOut");
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){if(out)out.innerHTML='<div style="opacity:.85;line-height:2">الكلام بالميكروفون مش متاح في المتصفح ده. اكتب سؤالك بدل ما تتكلم يا بطل.</div>';return}
 try{var r=new SR();r.lang="ar-EG";r.interimResults=false;r.maxAlternatives=1;
  r.onresult=function(e){try{var t=e.results[0][0].transcript;var i=$("askIn");if(i){i.value=t;ask()}}catch(_){}}
  r.onerror=function(){if(out)out.innerHTML='<div style="opacity:.85;line-height:2">مسمعتكش كويس. حاول تاني بهدوء، أو اكتب سؤالك.</div>'};
  r.start()}catch(_){}}
window.SM={speakWord:speakWord,vOpen:vOpen,vClose:vClose,vMax:vMax,vMin:vMin,vBack:vBack,vSay:vSay,home:home,openSession:openSession,next:next,answer:answer,speak:speak,playAya:playAya,playAll:playAll,playTeach:playTeach,again:again,slowNext:slowNext,ask:ask,mic:mic,_w:{},_g:{},_q:{},_a:{},_slow:[]};
home();
try{var _fq=new URLSearchParams(location.search);var _fn=parseInt(_fq.get('from')||'0',10);if(_fn>=1&&_fn<=TRACK.sessions.length)openSession(_fn-1)}catch(_){}
}

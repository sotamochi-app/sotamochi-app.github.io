import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyDtbHseKMOyzqZf0NMKIJWfpz-DlCBwgsU",authDomain:"ads-by-7tach.web.app",projectId:"ads-by-7tach",appId:"1:435929110565:web:77e9c9ad67a93bd73ac7cc"});
function __sh(s){function r(n,x){return(x>>>n)|(x<<(32-n))}var K=[],i,j,p=0,pr={};for(i=2;p<64;i++)if(!pr[i]){for(j=i*i;j<313;j+=i)pr[j]=1;K[p++]=(Math.pow(i,.5)*4294967296)|0;}  var k2=[];p=0;pr={};for(i=2;p<64;i++)if(!pr[i]){for(j=i*i;j<313;j+=i)pr[j]=1;k2[p++]=(Math.pow(i,1/3)*4294967296)|0;}  var h=[],q=0;pr={};for(i=2;q<8;i++)if(!pr[i]){for(j=i*i;j<20;j+=i)pr[j]=1;h[q++]=(Math.pow(i,.5)*4294967296)|0;}  s=unescape(encodeURIComponent(s));var L=s.length,w=[],b=L*8;s+='\x80';while(s.length%64-56)s+='\0';for(i=0;i<s.length;i++){j=s.charCodeAt(i);w[i>>2]|=j<<((3-i)%4*8);}w[w.length]=(b/4294967296)|0;w[w.length]=b|0;  for(j=0;j<w.length;){var W=w.slice(j,j+=16),o=h.slice(0);for(i=0;i<64;i++){var a=W[i-15],e=W[i-2],a0=o[0],e0=o[4];var t1=o[7]+(r(6,e0)^r(11,e0)^r(25,e0))+((e0&o[5])^(~e0&o[6]))+k2[i]+(W[i]=i<16?W[i]:(W[i-16]+(r(7,a)^r(18,a)^(a>>>3))+W[i-7]+(r(17,e)^r(19,e)^(e>>>10)))|0);var t2=(r(2,a0)^r(13,a0)^r(22,a0))+((a0&o[1])^(a0&o[2])^(o[1]&o[2]));o=[(t1+t2)|0].concat(o);o[4]=(o[4]+t1)|0;o.pop();}for(i=0;i<8;i++)h[i]=(h[i]+o[i])|0;}  var out='';for(i=0;i<8;i++)for(j=3;j>=0;j--){var bt=(h[i]>>(j*8))&255;out+=(bt<16?'0':'')+bt.toString(16);}return out} 
const auth=getAuth(app),db=getFirestore(app),ADMH="e27c56bcb6248e3021fc12039d6f9572b809fe4a9c7798a521ed074246d4702b",$=id=>document.getElementById(id);
const PK=[[1,15],[3,36],[5,55],[7,70],[15,150],[30,300],[365,3650]];
const DAY=n=>n===1?"يوم واحد":n===365?"سنة كاملة (365 يوماً)":n+" أيام"; let rates=null,me=null,isAdm=false,addons=[],events=[],creative=[],reqs=[];
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),fmt=n=>Number(n).toLocaleString("en",{maximumFractionDigits:2});
const eq=e=>{if(!rates)return"";return["USD","SAR","EGP","AED"].map(c=>rates[c]?fmt(e*rates[c])+" "+c:"").filter(Boolean).join(" · ")};
fetch("https://open.er-api.com/v6/latest/EUR").then(r=>r.json()).then(j=>{rates=j.rates;draw()}).catch(()=>{});
const price=(e,l)=>`<div class="pk"><div>${l}<small>${eq(e)?"≈ "+eq(e):""}</small></div><b>${fmt(e)} يورو</b></div>`;
function draw(){
 $("pk").innerHTML=PK.map(p=>price(p[1],DAY(p[0]))).join("");
 $("rp").innerHTML='<option value="">اختر الباقة</option>'+PK.map(p=>`<option>${DAY(p[0])} - ${p[1]} يورو</option>`).join("")+addons.map(a=>`<option>إضافة: ${esc(a.title)} - ${fmt(a.price)} يورو</option>`).join("");
 if(addons.length)$("addons").innerHTML=addons.map(a=>price(a.price,esc(a.title))+(isAdm?`<button class="btn sm ghost" data-d="addons/${a.id}">حذف</button>`:"")).join("");else $("addons").innerHTML='<div class="empty">لا توجد إضافات بعد. يضيفها المدير.</div>';
 if(events.length)$("events").innerHTML=events.map(a=>price(a.price,esc(a.title)+"<small>"+esc(a.when)+"</small>")+(isAdm?`<button class="btn sm ghost" data-d="events/${a.id}">حذف</button>`:"")).join("");else $("events").innerHTML='<div class="empty">لا توجد فعاليات معلنة بعد.</div>';
 if(creative.length)$("creative").innerHTML=creative.map(a=>price(a.price*0.75,esc(a.title))+(isAdm?`<button class="btn sm ghost" data-d="creative/${a.id}">حذف</button>`:"")).join("");else $("creative").innerHTML='<div class="empty">لا توجد خدمات بعد. يضيفها المدير.</div>';
 $("reqs").innerHTML=reqs.length?reqs.map(r=>`<div class="pk"><div><b style="font-size:15px">${esc(r.name)}</b><small>${esc(r.contact)} · ${esc(r.pack)}</small><small>${esc(r.text)}</small></div></div>`).join(""):'<div class="empty">لا توجد طلبات بعد.</div>';
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const [c,i]=b.dataset.d.split("/");deleteDoc(doc(db,c,i))});
}
const watch=(c,set)=>onSnapshot(collection(db,c),s=>{set(s.docs.map(d=>({id:d.id,...d.data()})));draw()},()=>{});
watch("addons",v=>addons=v);watch("events",v=>events=v);watch("creative",v=>creative=v);
onAuthStateChanged(auth,u=>{me=u;isAdm=!!(u&&__sh(String(u.email).toLowerCase())===ADMH&&u.emailVerified);$("loginBtn").textContent=u?"خروج":"دخول";$("adm").classList.toggle("hidden",!isAdm);if(isAdm)watch("adRequests",v=>reqs=v);draw()});
$("loginBtn").onclick=()=>me?signOut(auth):$("auth").classList.remove("hidden");$("cl").onclick=()=>$("auth").classList.add("hidden");
$("go").onclick=async()=>{try{await signInWithEmailAndPassword(auth,$("em").value.trim(),$("pw").value);$("auth").classList.add("hidden")}catch(e){$("err").textContent="تعذر الدخول. تأكد من البيانات."}};
$("up").onclick=async()=>{try{await createUserWithEmailAndPassword(auth,$("em").value.trim(),$("pw").value);$("auth").classList.add("hidden")}catch(e){$("err").textContent="تعذر إنشاء الحساب (كلمة السر 6 أحرف على الأقل)."}};
$("fp").onclick=async()=>{try{await sendPasswordResetEmail(auth,$("em").value.trim());$("err").textContent="أرسلنا رابط تغيير كلمة المرور إلى بريدك."}catch(e){$("err").textContent="اكتب بريدك أولاً."}};
const add=(c,o)=>setDoc(doc(db,c,"x"+Date.now()),{...o,ts:serverTimestamp()});
$("aS").onclick=()=>{const t=$("aT").value.trim(),p=Number($("aP").value);if(t&&p>0)add("addons",{title:t,price:p});$("aT").value=$("aP").value=""};
$("eS").onclick=()=>{const t=$("eT").value.trim(),p=Number($("eP").value);if(t&&p>0)add("events",{title:t,when:$("eD").value.trim(),price:p});$("eT").value=$("eD").value=$("eP").value=""};
$("cP").oninput=()=>{const v=Number($("cP").value);$("cF").textContent=""};
$("cS").onclick=()=>{const t=$("cT").value.trim(),p=Number($("cP").value);if(t&&p>0)add("creative",{title:t,price:p});$("cT").value=$("cP").value=""};
$("rs").onclick=async()=>{if(!me){$("auth").classList.remove("hidden");return}const n=$("rn").value.trim(),c=$("rc").value.trim(),p=$("rp").value,t=$("rt").value.trim();if(!n||!c||!p||!t){$("rm").textContent="أكمل كل الحقول";return}try{await setDoc(doc(db,"adRequests","r"+Date.now()),{uid:me.uid,name:n,contact:c,pack:p,text:t,ts:serverTimestamp()});$("rm").textContent="وصل طلبك ✅ سنتواصل معك. لا مبلغ يُحصَّل الآن.";$("rt").value=""}catch(e){$("rm").textContent="تعذر الإرسال"}};
draw();

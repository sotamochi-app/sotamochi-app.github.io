/* SMT Technique: continent pages. Header source is ARABIC (the translation layer translates Arabic text into the visitor's language, English when English is selected).
   Continent name BIG in the Sotamochi logo colours, then the ordinal line. No translate="no" / data-no-tr on these elements. Not used on the 9th/root page. */
(function(){
var N=window.__smCont; if(!N||N===9)return;
var AN=["آسيا","أفريقيا","أمريكا الشمالية","أمريكا الجنوبية","أنتاركتيكا","أوروبا","أستراليا","Home"];
var AO=["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة"];
var EN=["Asia","Africa","North America","South America","Antarctica","Europe","Australia","Home"],OE=["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth"];
var D=window.__I18N=window.__I18N||{};D.en=D.en||{};
AN.forEach(function(a,i){D.en[a]=EN[i]});AO.forEach(function(a,i){D.en["القارة "+a]=OE[i]+" Continent"});D.en["من سوتاموتشي Safwat Salem"]="From Sotamochi Safwat Salem";D.en["تقنيات SMT"]="SMT Technique";
var wm=document.querySelector("h2.plat-wm"),hh=document.getElementById("contHead");if(!wm||wm.getAttribute("data-ct"))return;
var name=AN[N-1];wm.setAttribute("data-ct","1");wm.removeAttribute("translate");wm.removeAttribute("aria-label");
wm.setAttribute("lang","ar");wm.setAttribute("dir","rtl");
var fs=Math.min(54,Math.floor(330/(name.length*0.5)));wm.style.setProperty("font-size",fs+"px","important");
if(window.matchMedia&&!window.matchMedia("(max-width:700px)").matches)wm.style.setProperty("font-size",Math.min(84,Math.floor(560/(name.length*0.5)))+"px","important");
wm.style.lineHeight="1.25";wm.style.textAlign="center";wm.innerHTML="";
var s=document.createElement("span");s.textContent=name;
s.style.cssText="font-weight:800;padding:0 4px;background:linear-gradient(90deg,#0f8f86,#2f6fd6,#7a4cd8,#ef6c57,#f2a900,#2e9e5b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent";
wm.appendChild(s);
if(hh){hh.removeAttribute("translate");hh.setAttribute("lang","ar");hh.setAttribute("dir","rtl");hh.textContent="القارة "+AO[N-1];hh.style.fontSize="22px";hh.style.margin="0 auto 8px"}
})();

/* b122a12: keep the big continent name in the chosen language (the translator only sees Arabic text). */
(function(){
var N=window.__smCont;if(!N||N===9)return;
var T=null;
try{var sc=document.scripts;for(var i=0;i<sc.length;i++){var tx=sc[i].textContent||'';var a=tx.indexOf('var N='+N+',T=');if(a<0)continue;var b=tx.indexOf('{',a);var d=0,e=b;for(;e<tx.length;e++){var ch=tx[e];if(ch==='{')d++;else if(ch==='}'){d--;if(d===0)break}}T=JSON.parse(tx.slice(b,e+1));break}}catch(x){T=null}
if(!T)return;
var OR={en:["The First Continent","The Second Continent","The Third Continent","The Fourth Continent","The Fifth Continent","The Sixth Continent","The Seventh Continent","The Eighth Continent"],
fr:["Le premier continent","Le deuxième continent","Le troisième continent","Le quatrième continent","Le cinquième continent","Le sixième continent","Le septième continent","Le huitième continent"],
de:["Der erste Kontinent","Der zweite Kontinent","Der dritte Kontinent","Der vierte Kontinent","Der fünfte Kontinent","Der sechste Kontinent","Der siebte Kontinent","Der achte Kontinent"],
es:["El primer continente","El segundo continente","El tercer continente","El cuarto continente","El quinto continente","El sexto continente","El séptimo continente","El octavo continente"],
pt:["O primeiro continente","O segundo continente","O terceiro continente","O quarto continente","O quinto continente","O sexto continente","O sétimo continente","O oitavo continente"],
it:["Il primo continente","Il secondo continente","Il terzo continente","Il quarto continente","Il quinto continente","Il sesto continente","Il settimo continente","L'ottavo continente"],
tr:["Birinci Kıta","İkinci Kıta","Üçüncü Kıta","Dördüncü Kıta","Beşinci Kıta","Altıncı Kıta","Yedinci Kıta","Sekizinci Kıta"],
ru:["Первый континент","Второй континент","Третий континент","Четвёртый континент","Пятый континент","Шестой континент","Седьмой континент","Восьмой континент"],
zh:["第一大洲","第二大洲","第三大洲","第四大洲","第五大洲","第六大洲","第七大洲","第八大洲"],
ja:["第一大陸","第二大陸","第三大陸","第四大陸","第五大陸","第六大陸","第七大陸","第八大陸"],
ko:["첫 번째 대륙","두 번째 대륙","세 번째 대륙","네 번째 대륙","다섯 번째 대륙","여섯 번째 대륙","일곱 번째 대륙","여덟 번째 대륙"],
hi:["पहला महाद्वीप","दूसरा महाद्वीप","तीसरा महाद्वीप","चौथा महाद्वीप","पाँचवाँ महाद्वीप","छठा महाद्वीप","सातवाँ महाद्वीप","आठवाँ महाद्वीप"]};
function paint(){var l=(document.documentElement.getAttribute('lang')||'ar').slice(0,2);var wm=document.querySelector('h2.plat-wm');if(!wm)return;var s=wm.querySelector('span');if(!s)return;
var nm=(l==='ar')?null:(T[l]&&T[l].n&&T[l].n[N-1]);
if(l==='ar'){var ar=["آسيا","أفريقيا","أمريكا الشمالية","أمريكا الجنوبية","أنتاركتيكا","أوروبا","أستراليا","Home"][N-1];if(s.textContent!==ar){s.textContent=ar;wm.setAttribute('lang','ar');wm.setAttribute('dir','rtl')}return}
if(nm&&s.textContent!==nm){s.textContent=nm;wm.setAttribute('lang',l);wm.setAttribute('dir','ltr')}}
function paintH(){var l=(document.documentElement.getAttribute('lang')||'ar').slice(0,2);var h=document.getElementById('contHead');if(!h||l==='ar'||!OR[l])return;var t=OR[l][N-1];if(h.textContent!==t){h.textContent=t;h.setAttribute('lang',l);h.setAttribute('dir',/^(ar|ur|fa)$/.test(l)?'rtl':'ltr')}}
paint();paintH();setInterval(function(){paint();paintH()},500);
})();

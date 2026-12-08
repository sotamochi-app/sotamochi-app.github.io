/* قارات سوتاموتشي: شريط واحد مشترك بين الصفحة الرئيسية وكل متصفحات القارات. نسخة واحدة (الموضع: تحت مربع البحث)، روابط نسبية، بلا اعتماد على أي استضافة بعينها. */
(function(){
if(window.__smNavDone)return;window.__smNavDone=1;
var L=[["","سوتاموتشي","Sotamochi","/"],["home","هوم","Home","/browsers/home.html"],["asia","آسيا","Asia","/browsers/asia.html"],["europe","أوروبا","Europe","/browsers/europe.html"],["africa","أفريقيا","Africa","/browsers/africa.html"],["namerica","أمريكا الشمالية","North America","/browsers/namerica.html"],["samerica","أمريكا الجنوبية","South America","/browsers/samerica.html"],["australia","أستراليا","Australia","/browsers/australia.html"],["antarctica","أنتاركتيكا","Antarctica","/browsers/antarctica.html"]];
var p=location.pathname.replace(/\.html$/,"").replace(/\/$/,""),me=p==="" ?"":(/^\/browsers\/([a-z]+)$/.exec(p)||[])[1];
if(me===undefined)me=null;
var NM={"en":["Home","Asia","Europe","Africa","North America","South America","Australia","Antarctica"],"de":["Start","Asien","Europa","Afrika","Nordamerika","Südamerika","Australien","Antarktis"],"es":["Inicio","Asia","Europa","África","América del Norte","América del Sur","Australia","Antártida"],"fr":["Accueil","Asie","Europe","Afrique","Amérique du Nord","Amérique du Sud","Australie","Antarctique"],"hi":["होम","एशिया","यूरोप","अफ़्रीका","उत्तरी अमेरिका","दक्षिण अमेरिका","ऑस्ट्रेलिया","अंटार्कटिका"],"it":["Home","Asia","Europa","Africa","Nord America","Sud America","Australia","Antartide"],"ja":["ホーム","アジア","ヨーロッパ","アフリカ","北アメリカ","南アメリカ","オーストラリア","南極"],"ko":["홈","아시아","유럽","아프리카","북아메리카","남아메리카","오세아니아","남극"],"pt":["Início","Ásia","Europa","África","América do Norte","América do Sul","Austrália","Antártida"],"ru":["Главная","Азия","Европа","Африка","Северная Америка","Южная Америка","Австралия","Антарктида"],"tr":["Ana sayfa","Asya","Avrupa","Afrika","Kuzey Amerika","Güney Amerika","Avustralya","Antarktika"],"zh":["首页","亚洲","欧洲","非洲","北美洲","南美洲","澳大利亚","南极洲"]};
function lang(){var l="ar";try{l=(localStorage.getItem("sm-lang")||document.documentElement.lang||"ar")}catch(e){}return String(l).slice(0,2).toLowerCase()}
function nm(c,i,l){if(l==="ar")return c[1];if(i===0)return c[2];var a=NM[l]||NM.en;return a[i-1]}
function build(){
 var sb=document.querySelector(".plat-search"),f=document.getElementById("smtSign");if(!sb&&!f)return false;
 if(document.getElementById("smCont"))return true;
 if(window.__smCont){me=["asia","africa","namerica","samerica","antarctica","europe","australia","home",""][window.__smCont-1]}
 var n=document.createElement("nav");n.id="smCont";n.setAttribute("aria-label","Continents");n.setAttribute("translate","no");
 n.style.cssText="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px auto 10px;max-width:760px;padding:0 10px;direction:rtl";
 var lg=lang();
 L.forEach(function(c,i){var a=document.createElement("a");a.href=c[3];a.textContent=nm(c,i,lg);a.setAttribute("data-c",c[0]);
  var on=(c[0]===me);
  a.style.cssText="text-decoration:none;font:800 14px/1 'Noto Kufi Arabic',system-ui,Tahoma,Arial,sans-serif;padding:9px 14px;border-radius:999px;border:1px solid #0f8f86;"+(on?"background:#0f8f86;color:#fff":"background:#fff;color:#0b6e63");
  if(on)a.setAttribute("aria-current","page");n.appendChild(a)});
 if(sb){sb.parentNode.insertBefore(n,sb.nextSibling)}else{f.parentNode.insertBefore(n,f)}return true}
var t=0,iv=setInterval(function(){if(build()||++t>40)clearInterval(iv)},250);
})();

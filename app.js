// ============================================================
// BRAND: single source of truth for the product name.
// Rename here (+ manifest.webmanifest) before public launch.
// ============================================================
const BRAND_AR = "سوتاموتشي";
const BRAND_LAT = "Sotamochi";
let BRAND = BRAND_AR; // recomputed from LANG in applyBrand()
const ADMH = "e27c56bcb6248e3021fc12039d6f9572b809fe4a9c7798a521ed074246d4702b";function __sh(s){function r(n,x){return(x>>>n)|(x<<(32-n))}var K=[],i,j,p=0,pr={};for(i=2;p<64;i++)if(!pr[i]){for(j=i*i;j<313;j+=i)pr[j]=1;K[p++]=(Math.pow(i,.5)*4294967296)|0;}  var k2=[];p=0;pr={};for(i=2;p<64;i++)if(!pr[i]){for(j=i*i;j<313;j+=i)pr[j]=1;k2[p++]=(Math.pow(i,1/3)*4294967296)|0;}  var h=[],q=0;pr={};for(i=2;q<8;i++)if(!pr[i]){for(j=i*i;j<20;j+=i)pr[j]=1;h[q++]=(Math.pow(i,.5)*4294967296)|0;}  s=unescape(encodeURIComponent(s));var L=s.length,w=[],b=L*8;s+='\x80';while(s.length%64-56)s+='\0';for(i=0;i<s.length;i++){j=s.charCodeAt(i);w[i>>2]|=j<<((3-i)%4*8);}w[w.length]=(b/4294967296)|0;w[w.length]=b|0;  for(j=0;j<w.length;){var W=w.slice(j,j+=16),o=h.slice(0);for(i=0;i<64;i++){var a=W[i-15],e=W[i-2],a0=o[0],e0=o[4];var t1=o[7]+(r(6,e0)^r(11,e0)^r(25,e0))+((e0&o[5])^(~e0&o[6]))+k2[i]+(W[i]=i<16?W[i]:(W[i-16]+(r(7,a)^r(18,a)^(a>>>3))+W[i-7]+(r(17,e)^r(19,e)^(e>>>10)))|0);var t2=(r(2,a0)^r(13,a0)^r(22,a0))+((a0&o[1])^(a0&o[2])^(o[1]&o[2]));o=[(t1+t2)|0].concat(o);o[4]=(o[4]+t1)|0;o.pop();}for(i=0;i<8;i++)h[i]=(h[i]+o[i])|0;}  var out='';for(i=0;i<8;i++)for(j=3;j>=0;j--){var bt=(h[i]>>(j*8))&255;out+=(bt<16?'0':'')+bt.toString(16);}return out} 
function isOwner(u){ try{ return !!u && [u.email].concat((u.providerData||[]).map(x=>x&&x.email)).filter(Boolean).some(e=>__sh(String(e).toLowerCase())===ADMH); }catch(e){ return false; } }
const APP_URLS = { tach: "/apps/7tach/", sota: "/apps/sotafly/" };

import { initializeAuth, inMemoryPersistence, sendPasswordResetEmail, sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink } from "/fbshim/firebase-auth.js";
import { initializeApp } from "/fbshim/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendEmailVerification, updateProfile, GoogleAuthProvider, signInWithPopup }
  from "/fbshim/firebase-auth.js";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, addDoc, setDoc, getDoc, getDocs, deleteDoc, updateDoc, onSnapshot, query, orderBy, limit, where,
  serverTimestamp, increment, getCountFromServer, runTransaction }
  from "/fbshim/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC5jA1VOL9TjyMBGOatZKe7mg06LA_Z5rc",
  authDomain: "orbest-5c34a.firebaseapp.com",
  projectId: "orbest-5c34a",
  storageBucket: "orbest-5c34a.firebasestorage.app",
  messagingSenderId: "71661559278",
  appId: "1:71661559278:web:ae5469f87a4a7c37f642ff"
};
const app = initializeApp(firebaseConfig);
const auth = (/[?&]asvisitor=1/.test(location.search)) ? initializeAuth(app, { persistence: inMemoryPersistence }) : getAuth(app);
const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toastEl = $("#toast");
function toast(msg){ toastEl.textContent = msg; toastEl.classList.remove("hidden"); clearTimeout(toastEl._t); toastEl._t = setTimeout(()=>toastEl.classList.add("hidden"), 6000); }
toastEl.style.pointerEvents="auto"; toastEl.style.cursor="pointer"; toastEl.addEventListener("click",()=>{ clearTimeout(toastEl._t); toastEl.classList.add("hidden"); });
function timeAgo(ts){
  if (!ts) return t("الآن");
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  const s = Math.floor((Date.now() - d.getTime())/1000);
  if (LANG !== "ar"){
    const U = { en:["now","m ago","h ago"], fr:["à l'instant"," min"," h"], es:["ahora"," min"," h"], tr:["şimdi"," dk önce"," sa önce"], ur:["ابھی"," منٹ پہلے"," گھنٹے پہلے"] }[LANG] || ["now","m ago","h ago"];
    if (s < 60) return U[0];
    if (s < 3600) return Math.floor(s/60) + U[1];
    if (s < 86400) return Math.floor(s/3600) + U[2];
    return d.toLocaleDateString(LANG, { day:"numeric", month:"short" });
  }
  if (s < 60) return "الآن";
  if (s < 3600) return `منذ ${Math.floor(s/60)} د`;
  if (s < 86400) return `منذ ${Math.floor(s/3600)} س`;
  return d.toLocaleDateString("ar", { day:"numeric", month:"short" });
}

// ---------- i18n + currency ----------
const LANGS = { ar:"العربية", en:"English", fr:"Français", es:"Español", tr:"Türkçe", ur:"اردو", zh:"中文", ms:"Melayu", id:"Indonesia", hi:"हिन्दी", bn:"বাংলা", fa:"فارسی", ru:"Русский", de:"Deutsch", pt:"Português", it:"Italiano", sw:"Kiswahili", ha:"Hausa", ja:"日本語", ko:"한국어" };
const RTL_LANGS = new Set(["ar","ur","fa"]);
function detectLang(){ const n = (navigator.language || "").toLowerCase().split("-")[0]; return LANGS[n] ? n : "ar"; }
let LANG = localStorage.getItem("orb-lang") || detectLang();
var __ownLangs = {en:1,fr:1,es:1,tr:1}; if (LANG !== "ar" && !__ownLangs[LANG]) LANG = "ar";
let CUR = localStorage.getItem("orb-cur") || "SAR";
const RATES = { USD:1, SAR:3.75, AED:3.67, KWD:0.31, EGP:50.5, EUR:0.92, GBP:0.79, TRY:34.5, PKR:278, MAD:10.0, DZD:134, JOD:0.71, QAR:3.64, BHD:0.376, OMR:0.385, IQD:1310 };
const I18N = {
en: { "الرئيسية":"Home","البث المباشر":"Live","انضم الآن":"Join now","ابحث عن منتج أو خدمة أو شريك...":"Search for a product, service or partner...",
"الأقسام":"Sections","أين تبحث؟":"Where are you looking?","أرقامنا تنمو معكم":"Our numbers grow with you",
"انشر منشوراً أو عرضاً أو طلباً":"Share a post, offer or request","بماذا تفكر؟ (عرض / طلب / سؤال)":"What's on your mind? (offer / request / question)",
"الحي / المدينة":"District / City","السعر (اختياري)":"Price (optional)","زيارة":"Visit","موقع إلكتروني ذكي وسيط للشركات والمصانع. منتجك يوصل للعالم.":"A smart electronic platform, a commission intermediary for companies and factories. Your product reaches the world.","إعلان · سوتافلاي":"Ad · Sotafly","SOTAFLY — شركات ومصانع":"SOTAFLY: companies and factories","نشر 🚀":"Publish 🚀",
"منشور":"Post","عرض":"Offer","طلب":"Request","تجزئة وأفراد":"Individuals","مصانع وشركات":"Companies & factories","نقل وشحن":"Shipping & transport",
"زراعة وغذاء":"Food & agriculture","خدمات وحرف":"Services & crafts","تعلّم وتدريب":"Learning & training","الطلبات والصفقات":"Requests & deals",
"عضو":"Members","دولة نشطة":"Active countries","بث مستمر":"Live 24/7","مشاركة":"Share","اكتب تعليقاً...":"Write a comment...","أرسل":"Send",
"سجّل دخولك لتعلّق.":"Sign in to comment.","لا تعليقات بعد.":"No comments yet.",
"بث سوتاموتشي المباشر":"Sotamochi Live","دردشة البث":"Live chat","اسأل سوتا":"Ask Sota","شارك في الحوار المباشر...":"Join the live conversation...",
"اسأل عن التسجيل، التطبيقات، الإعلانات...":"Ask about signup, the apps, ads...","اسأل":"Ask",
"لوحة تحكم المدير":"Admin dashboard","الأعضاء":"Members","مراجعة المحتوى":"Content review","النشاط":"Activity",
"نماذج الربح المقترحة (بلا بوابات دفع)":"Suggested profit models (no payment gateways)",
"أهلاً بك في سوتاموتشي":"Welcome to Sotamochi","مجتمعك، عالمك، بثّك — بالعربي.":"Your community, your world, your live broadcast.",
"انشر عرضك أو طلبك":"Post your offer or request","منتجات، خدمات، وظائف، شحن — بصورة أو فيديو.":"Products, services, jobs, shipping — with photo or video.",
"قرّب المسافات":"Close the distance","ابحث بدولتك ومنطقتك وقريتك.":"Search by country, region and village.",
"بث مباشر دائم":"Always-on live","دردشة حية واسأل «سوتا» في أي وقت.":"Live chat and ask Sota anytime.","تصفح أولاً":"Browse first",
"ثبّت سوتاموتشي على جهازك":"Install Sotamochi on your device","تجربة أسرع، يعمل حتى مع ضعف الشبكة.":"Faster experience, works even on weak networks.","تثبيت":"Install",
"الإشعارات":"Notifications","الملف الشخصي":"Profile","أحدث المنشورات":"Latest posts","هذا ملفك كما يراه الأعضاء.":"This is your profile as members see it.",
"لا منشورات هنا بعد":"No posts here yet","كن أول من ينشر":"Be the first to post","عرضاً أو طلباً أو سؤالاً.":"an offer, request or question.",
"السعر":"Price","≈ تقريباً بالأسعار العالمية":"≈ approximate, at indicative rates","نبض المجتمع":"Community pulse","تطبيقات":"Apps","بث":"Live","الآن":"now" ,"سيُعلن قبل بدء التحصيل":"this will be announced before charging starts","أوافق على الشروط":"I accept the terms","الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.":"Platform fee is 2.5% of the deal price, charged to the merchant/product owner only (real estate 1.5%); the marketer pays nothing and keeps the full shown commission; the marketer must name the merchant, and the platform verifies the merchant's papers and base price; the platform is only an intermediary and never holds customer money; partners are responsible for their licenses; disputes are between the parties; a rating system applies.","يجب الموافقة على الشروط أولاً":"You must accept the terms first","فرص العمل":"Opportunities","الخدمة لا توظّف — عروض عمل مرنة بين الأعضاء فقط":"The platform does not employ — flexible work offers between members only","اقتراحاتك":"Your suggestions","شاركنا فكرة أو ملاحظة (تصل للإدارة فقط)...":"Share an idea or note (goes to admin only)...","إرسال":"Send","شكراً! وصل اقتراحك للإدارة 💡":"Thank you! Your suggestion reached the admin 💡","اطلب":"Order","شكوى":"Report","طلباتي":"My orders","رقم الطلب":"Order","بانتظار تأكيد البائع":"Awaiting seller","بانتظار تأكيد الإدارة":"Awaiting payment confirmation","مؤكد":"Approved","مكتمل":"Completed","ملغي":"Cancelled","التقييم":"Rating","قيّم التجربة":"Rate this deal","شكراً لتقييمك ⭐":"Thanks for your rating ⭐","كن شريكاً":"Become a partner","نوع الحساب":"Account type","فرد":"Individual","تفاصيل المنتج أو الخدمة":"Product or service details","سياسة التسليم":"Delivery policy","سياسة الاسترجاع":"Return policy","حفظ التسجيل":"Save registration","سُجّل طلب الشراكة ✅":"Partner registration saved ✅","معلّق بانتظار المراجعة":"Suspended pending review","الطلبات":"Orders","الشكاوى":"Complaints","سجل الأمان":"Security log","حظر":"Block","فك الحظر":"Unblock","تأكيد الشكوى":"Confirm complaint","تجاهل":"Dismiss","تأكيد الصفقة":"Confirm money received","رقم الموافقة":"Approval no.","موقوف":"Blocked","سعر الشراء (للموزّعين)":"Purchase price (resellers)","صافي الربح":"Net profit"},
fr: { "الرئيسية":"Accueil","البث المباشر":"En direct","انضم الآن":"Rejoindre","ابحث عن منتج أو خدمة أو شريك...":"Rechercher un produit, un service...",
"الأقسام":"Rubriques","أين تبحث؟":"Où cherchez-vous ?","أرقامنا تنمو معكم":"Nos chiffres grandissent avec vous",
"انشر منشوراً أو عرضاً أو طلباً":"Publiez une annonce, une offre ou une demande","بماذا تفكر؟ (عرض / طلب / سؤال)":"À quoi pensez-vous ?",
"الحي / المدينة":"Quartier / Ville","السعر (اختياري)":"Prix (optionnel)","زيارة":"Visiter","موقع إلكتروني ذكي وسيط للشركات والمصانع. منتجك يوصل للعالم.":"Une plateforme électronique intelligente, intermédiaire à la commission pour les entreprises et les usines. Votre produit atteint le monde.","إعلان · سوتافلاي":"Annonce · Sotafly","SOTAFLY — شركات ومصانع":"SOTAFLY : entreprises et usines","نشر 🚀":"Publier 🚀",
"منشور":"Publication","عرض":"Offre","طلب":"Demande","تجزئة وأفراد":"Particuliers","مصانع وشركات":"Usines & entreprises","نقل وشحن":"Transport",
"زراعة وغذاء":"Agroalimentaire","خدمات وحرف":"Services & métiers","تعلّم وتدريب":"Formation","الطلبات والصفقات":"Demandes & affaires",
"عضو":"Membres","دولة نشطة":"Pays actifs","بث مستمر":"Direct 24/7","مشاركة":"Partager","اكتب تعليقاً...":"Écrire un commentaire...","أرسل":"Envoyer",
"سجّل دخولك لتعلّق.":"Connectez-vous pour commenter.","لا تعليقات بعد.":"Pas encore de commentaires.",
"بث سوتاموتشي المباشر":"Sotamochi en direct","دردشة البث":"Chat en direct","اسأل سوتا":"Demander à Sota","شارك في الحوار المباشر...":"Participez au direct...",
"اسأل عن التسجيل، التطبيقات، الإعلانات...":"Inscription, applis, pubs...","اسأل":"Envoyer",
"لوحة تحكم المدير":"Tableau de bord admin","الأعضاء":"Membres","مراجعة المحتوى":"Modération","النشاط":"Activité",
"نماذج الربح المقترحة (بلا بوابات دفع)":"Modèles de revenus (sans paiement en ligne)",
"أهلاً بك في سوتاموتشي":"Bienvenue sur Sotamochi","مجتمعك، عالمك، بثّك — بالعربي.":"Votre communauté, votre monde, votre direct.",
"انشر عرضك أو طلبك":"Publiez offre ou demande","منتجات، خدمات، وظائف، شحن — بصورة أو فيديو.":"Produits, services, emplois, transport — photo ou vidéo.",
"قرّب المسافات":"Rapprochez-vous","ابحث بدولتك ومنطقتك وقريتك.":"Cherchez par pays, région et ville.",
"بث مباشر دائم":"Direct permanent","دردشة حية واسأل «سوتا» في أي وقت.":"Chat en direct et Sota à tout moment.","تصفح أولاً":"Parcourir d'abord",
"ثبّت سوتاموتشي على جهازك":"Installer Sotamochi","تجربة أسرع، يعمل حتى مع ضعف الشبكة.":"Plus rapide, même avec un réseau faible.","تثبيت":"Installer",
"الإشعارات":"Notifications","الملف الشخصي":"Profil","أحدث المنشورات":"Publications récentes","هذا ملفك كما يراه الأعضاء.":"Voici votre profil public.",
"لا منشورات هنا بعد":"Rien ici pour l'instant","كن أول من ينشر":"Soyez le premier à publier","عرضاً أو طلباً أو سؤالاً.":"une offre, une demande, une question.",
"السعر":"Prix","≈ تقريباً بالأسعار العالمية":"≈ indicatif","نبض المجتمع":"Pouls de la communauté","تطبيقات":"Applis","بث":"Direct","الآن":"à l'instant" ,"سيُعلن قبل بدء التحصيل":"annoncé avant facturation","أوافق على الشروط":"J'accepte les conditions","الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.":"Les frais de plateforme sont de 2,5 % du prix de la transaction, à la charge du commerçant/propriétaire du produit uniquement (immobilier 1,5 %) ; le marketeur ne paie rien et conserve l'intégralité de la commission affichée ; le marketeur doit nommer le commerçant et la plateforme vérifie ses documents et son prix de base ; la plateforme n'est qu'un intermédiaire et ne détient jamais l'argent des clients ; les partenaires sont responsables de leurs licences ; les litiges se règlent entre les parties ; un système de notation s'applique.","يجب الموافقة على الشروط أولاً":"Acceptez d'abord les conditions","فرص العمل":"Opportunités","الخدمة لا توظّف — عروض عمل مرنة بين الأعضاء فقط":"La plateforme n'emploie pas — offres flexibles entre membres","اقتراحاتك":"Vos suggestions","شاركنا فكرة أو ملاحظة (تصل للإدارة فقط)...":"Partagez une idée (admin uniquement)...","إرسال":"Envoyer","شكراً! وصل اقتراحك للإدارة 💡":"Merci ! Suggestion reçue 💡","اطلب":"Commander","شكوى":"Signaler","طلباتي":"Mes commandes","رقم الطلب":"Commande","بانتظار تأكيد البائع":"Attente vendeur","بانتظار تأكيد الإدارة":"Attente confirmation paiement","مؤكد":"Approuvé","مكتمل":"Terminé","ملغي":"Annulé","التقييم":"Note","قيّم التجربة":"Noter","شكراً لتقييمك ⭐":"Merci ⭐","كن شريكاً":"Devenir partenaire","نوع الحساب":"Type de compte","فرد":"Particulier","تفاصيل المنتج أو الخدمة":"Détails produit/service","سياسة التسليم":"Politique de livraison","سياسة الاسترجاع":"Politique de retour","حفظ التسجيل":"Enregistrer","سُجّل طلب الشراكة ✅":"Enregistré ✅","معلّق بانتظار المراجعة":"Suspendu en attente","الطلبات":"Commandes","الشكاوى":"Plaintes","سجل الأمان":"Journal sécurité","حظر":"Bloquer","فك الحظر":"Débloquer","تأكيد الشكوى":"Confirmer","تجاهل":"Ignorer","تأكيد الصفقة":"Confirmer réception","رقم الموافقة":"N° approbation","موقوف":"Bloqué","سعر الشراء (للموزّعين)":"Prix d'achat (revendeurs)","صافي الربح":"Bénéfice net"},
es: { "الرئيسية":"Inicio","البث المباشر":"En vivo","انضم الآن":"Únete ahora","ابحث عن منتج أو خدمة أو شريك...":"Buscar producto, servicio o socio...",
"الأقسام":"Secciones","أين تبحث؟":"¿Dónde buscas?","أرقامنا تنمو معكم":"Nuestras cifras crecen contigo",
"انشر منشوراً أو عرضاً أو طلباً":"Publica un anuncio, oferta o pedido","بماذا تفكر؟ (عرض / طلب / سؤال)":"¿Qué tienes en mente?",
"الحي / المدينة":"Barrio / Ciudad","السعر (اختياري)":"Precio (opcional)","زيارة":"Visitar","موقع إلكتروني ذكي وسيط للشركات والمصانع. منتجك يوصل للعالم.":"Una plataforma electrónica inteligente, intermediaria con comisión para empresas y fábricas. Tu producto llega al mundo.","إعلان · سوتافلاي":"Anuncio · Sotafly","SOTAFLY — شركات ومصانع":"SOTAFLY: empresas y fábricas","نشر 🚀":"Publicar 🚀",
"منشور":"Publicación","عرض":"Oferta","طلب":"Pedido","تجزئة وأفراد":"Particulares","مصانع وشركات":"Fábricas y empresas","نقل وشحن":"Transporte",
"زراعة وغذاء":"Alimentación","خدمات وحرف":"Servicios y oficios","تعلّم وتدريب":"Formación","الطلبات والصفقات":"Pedidos y tratos",
"عضو":"Miembros","دولة نشطة":"Países activos","بث مستمر":"En vivo 24/7","مشاركة":"Compartir","اكتب تعليقاً...":"Escribe un comentario...","أرسل":"Enviar",
"سجّل دخولك لتعلّق.":"Inicia sesión para comentar.","لا تعليقات بعد.":"Aún no hay comentarios.",
"بث سوتاموتشي المباشر":"Sotamochi en vivo","دردشة البث":"Chat en vivo","اسأل سوتا":"Pregunta a Sota","شارك في الحوار المباشر...":"Únete a la conversación...",
"اسأل عن التسجيل، التطبيقات، الإعلانات...":"Registro, comisión, apps, anuncios...","اسأل":"Enviar",
"لوحة تحكم المدير":"Panel de administración","الأعضاء":"Miembros","مراجعة المحتوى":"Moderación","النشاط":"Actividad",
"نماذج الربح المقترحة (بلا بوابات دفع)":"Modelos de ingresos (sin pasarelas de pago)",
"أهلاً بك في سوتاموتشي":"Bienvenido a Sotamochi","مجتمعك، عالمك، بثّك — بالعربي.":"Tu comunidad, tu mundo, tu directo.",
"انشر عرضك أو طلبك":"Publica tu oferta o pedido","منتجات، خدمات، وظائف، شحن — بصورة أو فيديو.":"Productos, servicios, empleos, envíos — con foto o video.",
"قرّب المسافات":"Acorta distancias","ابحث بدولتك ومنطقتك وقريتك.":"Busca por país, región y ciudad.",
"بث مباشر دائم":"Directo permanente","دردشة حية واسأل «سوتا» في أي وقت.":"Chat en vivo y Sota siempre disponible.","تصفح أولاً":"Explorar primero",
"ثبّت سوتاموتشي على جهازك":"Instala Sotamochi","تجربة أسرع، يعمل حتى مع ضعف الشبكة.":"Más rápido, incluso con mala red.","تثبيت":"Instalar",
"الإشعارات":"Notificaciones","الملف الشخصي":"Perfil","أحدث المنشورات":"Publicaciones recientes","هذا ملفك كما يراه الأعضاء.":"Así te ven los demás.",
"لا منشورات هنا بعد":"Nada por aquí todavía","كن أول من ينشر":"Sé el primero en publicar","عرضاً أو طلباً أو سؤالاً.":"una oferta, un pedido o una pregunta.",
"السعر":"Precio","≈ تقريباً بالأسعار العالمية":"≈ aproximado","نبض المجتمع":"Pulso de la comunidad","تطبيقات":"Apps","بث":"En vivo","الآن":"ahora" ,"سيُعلن قبل بدء التحصيل":"se anunciará antes de cobrar","أوافق على الشروط":"Acepto los términos","الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.":"La comisión de la plataforma es el 2,5 % del precio del trato, solo a cargo del comerciante/propietario del producto (inmuebles 1,5 %); el promotor no paga nada y conserva toda la comisión mostrada; el promotor debe nombrar al comerciante y la plataforma verifica sus documentos y su precio base; la plataforma es solo un intermediario y nunca retiene el dinero del cliente; los socios son responsables de sus licencias; las disputas se resuelven entre las partes; se aplica un sistema de valoración.","يجب الموافقة على الشروط أولاً":"Acepta primero los términos","فرص العمل":"Oportunidades","الخدمة لا توظّف — عروض عمل مرنة بين الأعضاء فقط":"La plataforma no emplea — ofertas flexibles entre miembros","اقتراحاتك":"Tus sugerencias","شاركنا فكرة أو ملاحظة (تصل للإدارة فقط)...":"Comparte una idea (solo admin)...","إرسال":"Enviar","شكراً! وصل اقتراحك للإدارة 💡":"¡Gracias! Llegó tu sugerencia 💡","اطلب":"Pedir","شكوى":"Reportar","طلباتي":"Mis pedidos","رقم الطلب":"Pedido","بانتظار تأكيد البائع":"Esperando vendedor","بانتظار تأكيد الإدارة":"Esperando confirmación de pago","مؤكد":"Aprobado","مكتمل":"Completado","ملغي":"Cancelado","التقييم":"Valoración","قيّم التجربة":"Valorar","شكراً لتقييمك ⭐":"Gracias ⭐","كن شريكاً":"Hazte socio","نوع الحساب":"Tipo de cuenta","فرد":"Individual","تفاصيل المنتج أو الخدمة":"Detalles del producto/servicio","سياسة التسليم":"Política de entrega","سياسة الاسترجاع":"Política de devolución","حفظ التسجيل":"Guardar","سُجّل طلب الشراكة ✅":"Registro guardado ✅","معلّق بانتظار المراجعة":"Suspendido pendiente de revisión","الطلبات":"Pedidos","الشكاوى":"Quejas","سجل الأمان":"Registro de seguridad","حظر":"Bloquear","فك الحظر":"Desbloquear","تأكيد الشكوى":"Confirmar queja","تجاهل":"Descartar","تأكيد الصفقة":"Confirmar dinero recibido","رقم الموافقة":"N.º aprobación","موقوف":"Bloqueado","سعر الشراء (للموزّعين)":"Precio de compra (revendedores)","صافي الربح":"Ganancia neta"},
tr: { "الرئيسية":"Ana Sayfa","البث المباشر":"Canlı","انضم الآن":"Şimdi katıl","ابحث عن منتج أو خدمة أو شريك...":"Ürün, hizmet veya ortak ara...",
"الأقسام":"Bölümler","أين تبحث؟":"Nerede arıyorsun?","أرقامنا تنمو معكم":"Rakamlarımız sizinle büyüyor",
"انشر منشوراً أو عرضاً أو طلباً":"Gönderi, teklif veya talep paylaş","بماذا تفكر؟ (عرض / طلب / سؤال)":"Ne düşünüyorsun?",
"الحي / المدينة":"Semt / Şehir","السعر (اختياري)":"Fiyat (isteğe bağlı)","زيارة":"Ziyaret et","موقع إلكتروني ذكي وسيط للشركات والمصانع. منتجك يوصل للعالم.":"Şirketler ve fabrikalar için akıllı bir elektronik platform, komisyonlu aracı. Ürününüz dünyaya ulaşır.","إعلان · سوتافلاي":"Reklam · Sotafly","SOTAFLY — شركات ومصانع":"SOTAFLY: şirketler ve fabrikalar","نشر 🚀":"Yayınla 🚀",
"منشور":"Gönderi","عرض":"Teklif","طلب":"Talep","تجزئة وأفراد":"Bireysel","مصانع وشركات":"Fabrika & şirket","نقل وشحن":"Nakliye",
"زراعة وغذاء":"Tarım & gıda","خدمات وحرف":"Hizmet & zanaat","تعلّم وتدريب":"Eğitim","الطلبات والصفقات":"Talepler & anlaşmalar",
"عضو":"Üye","دولة نشطة":"Aktif ülke","بث مستمر":"7/24 canlı","مشاركة":"Paylaş","اكتب تعليقاً...":"Yorum yaz...","أرسل":"Gönder",
"سجّل دخولك لتعلّق.":"Yorum için giriş yap.","لا تعليقات بعد.":"Henüz yorum yok.",
"بث سوتاموتشي المباشر":"Sotamochi Canlı","دردشة البث":"Canlı sohbet","اسأل سوتا":"Sota'ya sor","شارك في الحوار المباشر...":"Canlı sohbete katıl...",
"اسأل عن التسجيل، التطبيقات، الإعلانات...":"Kayıt, komisyon, uygulamalar, reklamlar...","اسأل":"Sor",
"لوحة تحكم المدير":"Yönetici paneli","الأعضاء":"Üyeler","مراجعة المحتوى":"İçerik denetimi","النشاط":"Aktivite",
"نماذج الربح المقترحة (بلا بوابات دفع)":"Gelir modelleri (ödeme sistemleri olmadan)",
"أهلاً بك في سوتاموتشي":"Sotamochi'e hoş geldin","مجتمعك، عالمك، بثّك — بالعربي.":"Topluluğunuz, dünyanız, canlı yayınınız.",
"انشر عرضك أو طلبك":"Teklifini veya talebini paylaş","منتجات، خدمات، وظائف، شحن — بصورة أو فيديو.":"Ürünler, hizmetler, işler, nakliye — fotoğraf veya video ile.",
"قرّب المسافات":"Mesafeleri kısalt","ابحث بدولتك ومنطقتك وقريتك.":"Ülke, bölge ve şehre göre ara.",
"بث مباشر دائم":"Kesintisiz canlı","دردشة حية واسأل «سوتا» في أي وقت.":"Canlı sohbet ve Sota her an yanında.","تصفح أولاً":"Önce gezin",
"ثبّت سوتاموتشي على جهازك":"Sotamochi'i cihazına kur","تجربة أسرع، يعمل حتى مع ضعف الشبكة.":"Daha hızlı, zayıf ağda bile çalışır.","تثبيت":"Kur",
"الإشعارات":"Bildirimler","الملف الشخصي":"Profil","أحدث المنشورات":"Son gönderiler","هذا ملفك كما يراه الأعضاء.":"Profilin üyelere böyle görünür.",
"لا منشورات هنا بعد":"Burada henüz gönderi yok","كن أول من ينشر":"İlk paylaşan sen ol","عرضاً أو طلباً أو سؤالاً.":"bir teklif, talep veya soru.",
"السعر":"Fiyat","≈ تقريباً بالأسعار العالمية":"≈ yaklaşık","نبض المجتمع":"Topluluk nabzı","تطبيقات":"Uygulama","بث":"Canlı","الآن":"şimdi" ,"سيُعلن قبل بدء التحصيل":"ücretlendirme öncesi duyurulacak","أوافق على الشروط":"Şartları kabul ediyorum","الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.":"Platform ücreti anlaşma bedelinin %2,5'i olup yalnızca satıcıdan/ürün sahibinden alınır (gayrimenkul %1,5); pazarlamacı hiçbir ücret ödemez ve gösterilen komisyonun tamamı onundur; pazarlamacı satıcının adını vermek zorundadır ve platform satıcının belgelerini ve taban fiyatını doğrular; platform yalnızca aracıdır ve müşteri parasını asla tutmaz; iş ortakları kendi lisanslarından sorumludur; anlaşmazlıklar taraflar arasındadır; değerlendirme sistemi uygulanır.","يجب الموافقة على الشروط أولاً":"Önce şartları kabul edin","فرص العمل":"Fırsatlar","الخدمة لا توظّف — عروض عمل مرنة بين الأعضاء فقط":"Platform işveren değildir — üyeler arası esnek işler","اقتراحاتك":"Önerileriniz","شاركنا فكرة أو ملاحظة (تصل للإدارة فقط)...":"Bir fikir paylaş (sadece yönetime)...","إرسال":"Gönder","شكراً! وصل اقتراحك للإدارة 💡":"Teşekkürler! Önerin ulaştı 💡","اطلب":"Sipariş ver","شكوى":"Şikayet","طلباتي":"Siparişlerim","رقم الطلب":"Sipariş","بانتظار تأكيد البائع":"Satıcı onayı bekleniyor","بانتظار تأكيد الإدارة":"Ödeme onayı bekleniyor","مؤكد":"Onaylı","مكتمل":"Tamamlandı","ملغي":"İptal","التقييم":"Puanlama","قيّم التجربة":"Puanla","شكراً لتقييمك ⭐":"Teşekkürler ⭐","كن شريكاً":"Ortak ol","نوع الحساب":"Hesap türü","فرد":"Birey","تفاصيل المنتج أو الخدمة":"Ürün/hizmet detayları","سياسة التسليم":"Teslimat politikası","سياسة الاسترجاع":"İade politikası","حفظ التسجيل":"Kaydet","سُجّل طلب الشراكة ✅":"Kaydedildi ✅","معلّق بانتظار المراجعة":"İnceleme için askıda","الطلبات":"Siparişler","الشكاوى":"Şikayetler","سجل الأمان":"Güvenlik kaydı","حظر":"Engelle","فك الحظر":"Engeli kaldır","تأكيد الشكوى":"Şikayeti onayla","تجاهل":"Yoksay","تأكيد الصفقة":"Ödeme alındı onayı","رقم الموافقة":"Onay no","موقوف":"Engelli","سعر الشراء (للموزّعين)":"Alış fiyatı (bayiler)","صافي الربح":"Net kâr"},
ur: { "الرئيسية":"ہوم","البث المباشر":"لائیو","انضم الآن":"ابھی شامل ہوں","ابحث عن منتج أو خدمة أو شريك...":"پروڈکٹ، سروس یا پارٹنر تلاش کریں...",
"الأقسام":"سیکشنز","أين تبحث؟":"کہاں تلاش کر رہے ہیں؟","أرقامنا تنمو معكم":"ہمارے نمبر آپ کے ساتھ بڑھتے ہیں",
"انشر منشوراً أو عرضاً أو طلباً":"پوسٹ، آفر یا درخواست لگائیں","بماذا تفكر؟ (عرض / طلب / سؤال)":"کیا سوچ رہے ہیں؟",
"الحي / المدينة":"محلہ / شہر","السعر (اختياري)":"قیمت (اختیاری)","زيارة":"دیکھیں","موقع إلكتروني ذكي وسيط للشركات والمصانع. منتجك يوصل للعالم.":"کمپنیوں اور فیکٹریوں کے لیے ایک اسمارٹ آن لائن پلیٹ فارم، کمیشن پر درمیانی۔ آپ کی مصنوعات دنیا تک پہنچتی ہے۔","إعلان · سوتافلاي":"اشتہار · Sotafly","SOTAFLY — شركات ومصانع":"SOTAFLY: کمپنیاں اور فیکٹریاں","نشر 🚀":"شائع کریں 🚀",
"منشور":"پوسٹ","عرض":"آفر","طلب":"درخواست","تجزئة وأفراد":"افراد","مصانع وشركات":"فیکٹریاں و کمپنیاں","نقل وشحن":"ترسیل",
"زراعة وغذاء":"کھیتی و خوراک","خدمات وحرف":"خدمات و حرفے","تعلّم وتدريب":"تعلیم و تربیت","الطلبات والصفقات":"درخواستیں و سودے",
"عضو":"ممبر","دولة نشطة":"فعال ممالک","بث مستمر":"لائیو 24/7","مشاركة":"شیئر","اكتب تعليقاً...":"تبصرہ لکھیں...","أرسل":"بھیجیں",
"سجّل دخولك لتعلّق.":"تبصرے کے لیے لاگ اِن کریں۔","لا تعليقات بعد.":"ابھی کوئی تبصرہ نہیں۔",
"بث سوتاموتشي المباشر":"سوتاموتشي لائیو","دردشة البث":"لائیو چیٹ","اسأل سوتا":"سوتا سے پوچھیں","شارك في الحوار المباشر...":"لائیو گفتگو میں شامل ہوں...",
"اسأل عن التسجيل، التطبيقات، الإعلانات...":"رجسٹریشن، کمیشن، ایپس، اشتہارات...","اسأل":"پوچھیں",
"لوحة تحكم المدير":"ایڈمن ڈیش بورڈ","الأعضاء":"ممبرز","مراجعة المحتوى":"مواد کا جائزہ","النشاط":"سرگرمی",
"نماذج الربح المقترحة (بلا بوابات دفع)":"آمدنی کے ماڈلز (پے گیٹ وے کے بغیر)",
"أهلاً بك في سوتاموتشي":"سوتاموتشي میں خوش آمدید","مجتمعك، عالمك، بثّك — بالعربي.":"آپ کی کمیونٹی، آپ کی دنیا، آپ کی لائیو نشریات۔",
"انشر عرضك أو طلبك":"اپنی آفر یا درخواست لگائیں","منتجات، خدمات، وظائف، شحن — بصورة أو فيديو.":"پروڈکٹس، خدمات، نوکریاں، ترسیل — تصویر یا ویڈیو کے ساتھ۔",
"قرّب المسافات":"فاصلے قریب کریں","ابحث بدولتك ومنطقتك وقريتك.":"ملک، علاقہ اور شہر سے تلاش کریں۔",
"بث مباشر دائم":"مستقل لائیو","دردشة حية واسأل «سوتا» في أي وقت.":"لائیو چیٹ اور سوتا ہر وقت حاضر۔","تصفح أولاً":"پہلے دیکھیں",
"ثبّت سوتاموتشي على جهازك":"سوتاموتشي انسٹال کریں","تجربة أسرع، يعمل حتى مع ضعف الشبكة.":"تیز تجربہ، کمزور نیٹ ورک پر بھی چلتا ہے۔","تثبيت":"انسٹال",
"الإشعارات":"نوٹیفکیشنز","الملف الشخصي":"پروفائل","أحدث المنشورات":"تازہ پوسٹیں","هذا ملفك كما يراه الأعضاء.":"یہ آپ کا پروفائل جیسا ممبرز دیکھتے ہیں۔",
"لا منشورات هنا بعد":"یہاں ابھی کوئی پوسٹ نہیں","كن أول من ينشر":"سب سے پہلے آپ لگائیں","عرضاً أو طلباً أو سؤالاً.":"آفر، درخواست یا سوال۔",
"السعر":"قیمت","≈ تقريباً بالأسعار العالمية":"≈ تخمینی","نبض المجتمع":"کمیونٹی کی نبض","تطبيقات":"ایپس","بث":"لائیو","الآن":"ابھی" ,"سيُعلن قبل بدء التحصيل":"وصول سے پہلے اعلان ہوگا","أوافق على الشروط":"میں شرائط قبول کرتا ہوں","الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.":"پلیٹ فارم فیس سودے کی قیمت کا 2.5% ہے جو صرف تاجر/مصنوع کے مالک سے لی جاتی ہے (جائیداد 1.5%)؛ مارکیٹر کچھ ادا نہیں کرتا اور ظاہر شدہ پورا کمیشن اسی کا ہے؛ مارکیٹر کو تاجر کا نام بتانا ہوگا اور پلیٹ فارم تاجر کے کاغذات اور بنیادی قیمت کی تصدیق کرتا ہے؛ پلیٹ فارم صرف ثالث ہے اور گاہک کی رقم کبھی نہیں رکھتا؛ شراکت دار اپنے لائسنس کے ذمہ دار ہیں؛ تنازعات فریقین کے درمیان ہیں؛ درجہ بندی کا نظام لاگو ہے۔","يجب الموافقة على الشروط أولاً":"پہلے شرائط قبول کریں","فرص العمل":"مواقع","الخدمة لا توظّف — عروض عمل مرنة بين الأعضاء فقط":"پلیٹ فارم ملازمت نہیں دیتا — ممبرز کے درمیان لچکدار کام","اقتراحاتك":"آپ کی تجاویز","شاركنا فكرة أو ملاحظة (تصل للإدارة فقط)...":"رائے دیں (صرف ایڈمن کے لیے)...","إرسال":"بھیجیں","شكراً! وصل اقتراحك للإدارة 💡":"شکریہ! تجویز پہنچ گئی 💡","اطلب":"آرڈر","شكوى":"شکایت","طلباتي":"میرے آرڈرز","رقم الطلب":"آرڈر","بانتظار تأكيد البائع":"بیچنے والے کی تصدیق باقی","بانتظار تأكيد الإدارة":"ادائیگی کی تصدیق باقی","مؤكد":"منظور","مكتمل":"مکمل","ملغي":"منسوخ","التقييم":"درجہ بندی","قيّم التجربة":"درجہ دیں","شكراً لتقييمك ⭐":"شکریہ ⭐","كن شريكاً":"پارٹنر بنیں","نوع الحساب":"اکاؤنٹ کی قسم","فرد":"فرد","تفاصيل المنتج أو الخدمة":"پروڈکٹ/سروس کی تفصیل","سياسة التسليم":"ترسیل کی پالیسی","سياسة الاسترجاع":"واپسی کی پالیسی","حفظ التسجيل":"محفوظ کریں","سُجّل طلب الشراكة ✅":"محفوظ ہو گیا ✅","معلّق بانتظار المراجعة":"جائزے تک معطل","الطلبات":"آرڈرز","الشكاوى":"شکایات","سجل الأمان":"سیکیورٹی لاگ","حظر":"بلاک","فك الحظر":"ان بلاک","تأكيد الشكوى":"شکایت کی تصدیق","تجاهل":"نظرانداز","تأكيد الصفقة":"رقم موصولی کی تصدیق","رقم الموافقة":"منظوری نمبر","موقوف":"بلاک شدہ","سعر الشراء (للموزّعين)":"قیمت خرید (ری سیلرز)","صافي الربح":"خالص منافع"},
zh: {"الرئيسية": "首页", "البث المباشر": "直播", "انضم الآن": "立即加入", "ابحث عن منتج أو خدمة أو شريك...": "搜索产品、服务或伙伴…", "الأقسام": "分类", "أين تبحث؟": "在哪里找？", "أرقامنا تنمو معكم": "我们与您共同成长", "انشر منشوراً أو عرضاً أو طلباً": "发布帖子、报价或需求", "بماذا تفكر؟ (عرض / طلب / سؤال)": "在想什么？(报价/需求/提问)", "الحي / المدينة": "区/城市", "السعر (اختياري)": "价格（可选）", "نشر 🚀": "发布 🚀", "عرض": "报价", "طلب": "需求", "منشور": "帖子", "لا منشورات هنا بعد": "这里还没有帖子", "كن أول من ينشر": "成为第一个发布的人", "الإشعارات": "通知", "الملف الشخصي": "个人资料", "أحدث المنشورات": "最新帖子", "نبض المجتمع": "社区脉搏", "تطبيقات": "应用", "بث": "直播", "الآن": "现在", "طلباتي": "我的订单", "اطلب": "下单", "شكوى": "投诉", "رقم الطلب": "订单号", "بانتظار تأكيد البائع": "等待卖家确认", "بانتظار تأكيد الإدارة": "等待收款确认", "مؤكد": "已批准", "مكتمل": "已完成", "ملغي": "已取消", "كن شريكاً": "成为合作伙伴", "اقتراحاتك": "您的建议", "إرسال": "发送", "فرص العمل": "工作机会", "التقييم": "评价", "تأكيد الصفقة": "确认已收款", "رقم الموافقة": "批准号", "حظر": "封禁", "فك الحظر": "解封", "أوافق على الشروط": "我同意条款", "يجب الموافقة على الشروط أولاً": "请先同意条款", "سعر الشراء (للموزّعين)": "进价（经销商）",  "صافي الربح": "净利润", "الطلبات": "订单", "الشكاوى": "投诉", "سجل الأمان": "安全日志", "تجزئة وأفراد": "零售与个人", "مصانع وشركات": "工厂与公司", "حفظ التسجيل": "保存注册", "نوع الحساب": "账户类型", "فرد": "个人", "موقوف": "已封禁", "سيُعلن قبل بدء التحصيل": "收费前会提前公告",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "平台费用为成交价的2.5%，仅向商家/产品所有者收取（房地产1.5%）；推广者无需支付任何费用，所示佣金全部归其所有；推广者必须注明商家，平台将核实商家的资质和底价；平台仅为中介，绝不持有客户资金；合作伙伴自行负责其执照；纠纷由双方解决；实行评分制度。"},
ms: {"الرئيسية": "Laman Utama", "البث المباشر": "Siaran Langsung", "انضم الآن": "Sertai sekarang", "ابحث عن منتج أو خدمة أو شريك...": "Cari produk, perkhidmatan atau rakan...", "الأقسام": "Bahagian", "أين تبحث؟": "Cari di mana?", "أرقامنا تنمو معكم": "Angka kami berkembang bersama anda", "انشر منشوراً أو عرضاً أو طلباً": "Kongsi catatan, tawaran atau permintaan", "بماذا تفكر؟ (عرض / طلب / سؤال)": "Apa yang anda fikirkan? (tawaran / permintaan / soalan)", "الحي / المدينة": "Daerah / Bandar", "السعر (اختياري)": "Harga (pilihan)", "نشر 🚀": "Terbit 🚀", "عرض": "Tawaran", "طلب": "Permintaan", "منشور": "Catatan", "لا منشورات هنا بعد": "Belum ada catatan di sini", "كن أول من ينشر": "Jadilah yang pertama berkongsi", "الإشعارات": "Pemberitahuan", "الملف الشخصي": "Profil", "أحدث المنشورات": "Catatan terkini", "نبض المجتمع": "Nadi komuniti", "تطبيقات": "Apl", "بث": "Siaran", "الآن": "Kini", "طلباتي": "Pesanan saya", "اطلب": "Pesan", "شكوى": "Aduan", "رقم الطلب": "No. pesanan", "بانتظار تأكيد البائع": "Menunggu penjual", "بانتظار تأكيد الإدارة": "Menunggu pengesahan bayaran", "مؤكد": "Disahkan", "مكتمل": "Selesai", "ملغي": "Dibatalkan", "كن شريكاً": "Jadi rakan kongsi", "اقتراحاتك": "Cadangan anda", "إرسال": "Hantar", "فرص العمل": "Peluang kerja", "التقييم": "Penilaian", "تأكيد الصفقة": "Sahkan wang diterima", "رقم الموافقة": "No. kelulusan", "حظر": "Sekat", "فك الحظر": "Nyahsekat", "أوافق على الشروط": "Saya bersetuju dengan syarat", "يجب الموافقة على الشروط أولاً": "Sila bersetuju dengan syarat dahulu", "سعر الشراء (للموزّعين)": "Harga beli (penjual semula)",  "صافي الربح": "Untung bersih", "الطلبات": "Pesanan", "الشكاوى": "Aduan", "سجل الأمان": "Log keselamatan", "تجزئة وأفراد": "Runcit & Individu", "مصانع وشركات": "Kilang & Syarikat", "حفظ التسجيل": "Simpan pendaftaran", "نوع الحساب": "Jenis akaun", "فرد": "Individu", "موقوف": "Disekat", "سيُعلن قبل بدء التحصيل": "Akan diumum sebelum caj bermula",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "Yuran platform ialah 2.5% daripada harga urusan, dikenakan kepada peniaga/pemilik produk sahaja (hartanah 1.5%); pemasar tidak membayar apa-apa dan komisyen yang dipaparkan adalah miliknya sepenuhnya; pemasar mesti menyatakan nama peniaga dan platform mengesahkan dokumen serta harga asas peniaga; platform hanya pengantara dan tidak pernah memegang wang pelanggan; rakan kongsi bertanggungjawab ke atas lesen mereka; pertikaian adalah antara kedua-dua pihak; sistem penilaian digunapakai."},
id: {"الرئيسية": "Beranda", "البث المباشر": "Siaran Langsung", "انضم الآن": "Gabung sekarang", "ابحث عن منتج أو خدمة أو شريك...": "Cari produk, layanan, atau mitra...", "الأقسام": "Kategori", "أين تبحث؟": "Cari di mana?", "أرقامنا تنمو معكم": "Angka kami tumbuh bersama Anda", "انشر منشوراً أو عرضاً أو طلباً": "Bagikan posting, penawaran, atau permintaan", "بماذا تفكر؟ (عرض / طلب / سؤال)": "Apa yang Anda pikirkan? (penawaran / permintaan / pertanyaan)", "الحي / المدينة": "Kelurahan / Kota", "السعر (اختياري)": "Harga (opsional)", "نشر 🚀": "Terbitkan 🚀", "عرض": "Penawaran", "طلب": "Permintaan", "منشور": "Posting", "لا منشورات هنا بعد": "Belum ada posting di sini", "كن أول من ينشر": "Jadilah yang pertama memposting", "الإشعارات": "Notifikasi", "الملف الشخصي": "Profil", "أحدث المنشورات": "Posting terbaru", "نبض المجتمع": "Denyut komunitas", "تطبيقات": "Aplikasi", "بث": "Siaran", "الآن": "Kini", "طلباتي": "Pesanan saya", "اطلب": "Pesan", "شكوى": "Keluhan", "رقم الطلب": "No. pesanan", "بانتظار تأكيد البائع": "Menunggu penjual", "بانتظار تأكيد الإدارة": "Menunggu konfirmasi pembayaran", "مؤكد": "Disetujui", "مكتمل": "Selesai", "ملغي": "Dibatalkan", "كن شريكاً": "Jadi mitra", "اقتراحاتك": "Saran Anda", "إرسال": "Kirim", "فرص العمل": "Peluang kerja", "التقييم": "Penilaian", "تأكيد الصفقة": "Konfirmasi uang diterima", "رقم الموافقة": "No. persetujuan", "حظر": "Blokir", "فك الحظر": "Buka blokir", "أوافق على الشروط": "Saya menyetujui syarat", "يجب الموافقة على الشروط أولاً": "Setujui syarat terlebih dahulu", "سعر الشراء (للموزّعين)": "Harga beli (reseller)",  "صافي الربح": "Laba bersih", "الطلبات": "Pesanan", "الشكاوى": "Keluhan", "سجل الأمان": "Log keamanan", "تجزئة وأفراد": "Ritel & Individu", "مصانع وشركات": "Pabrik & Perusahaan", "حفظ التسجيل": "Simpan pendaftaran", "نوع الحساب": "Jenis akun", "فرد": "Individu", "موقوف": "Diblokir", "سيُعلن قبل بدء التحصيل": "Akan diumumkan sebelum penagihan",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "Biaya platform sebesar 2,5% dari harga transaksi, hanya dibebankan kepada pedagang/pemilik produk (properti 1,5%); pemasar tidak membayar apa pun dan komisi yang ditampilkan sepenuhnya miliknya; pemasar wajib menyebutkan pedagang dan platform memverifikasi dokumen serta harga dasar pedagang; platform hanya perantara dan tidak pernah memegang uang pelanggan; mitra bertanggung jawab atas lisensi mereka; sengketa diselesaikan antar pihak; sistem penilaian berlaku."},
hi: {"الرئيسية": "होम", "البث المباشر": "लाइव", "انضم الآن": "अभी जुड़ें", "ابحث عن منتج أو خدمة أو شريك...": "उत्पाद, सेवा या पार्टनर खोजें...", "الأقسام": "सेक्शन", "أين تبحث؟": "कहाँ खोजें?", "أرقامنا تنمو معكم": "हमारे आँकड़े आपके साथ बढ़ते हैं", "انشر منشوراً أو عرضاً أو طلباً": "पोस्ट, ऑफ़र या अनुरोध साझा करें", "بماذا تفكر؟ (عرض / طلب / سؤال)": "क्या सोच रहे हैं? (ऑफ़र / अनुरोध / प्रश्न)", "الحي / المدينة": "मोहल्ला / शहर", "السعر (اختياري)": "कीमत (वैकल्पिक)", "نشر 🚀": "प्रकाशित करें 🚀", "عرض": "ऑफ़र", "طلب": "अनुरोध", "منشور": "पोस्ट", "لا منشورات هنا بعد": "यहाँ अभी कोई पोस्ट नहीं", "كن أول من ينشر": "पहले पोस्ट करने वाले बनें", "الإشعارات": "सूचनाएँ", "الملف الشخصي": "प्रोफ़ाइल", "أحدث المنشورات": "नवीनतम पोस्ट", "نبض المجتمع": "कम्युनिटी पल्स", "تطبيقات": "ऐप्स", "بث": "लाइव", "الآن": "अभी", "طلباتي": "मेरे ऑर्डर", "اطلب": "ऑर्डर करें", "شكوى": "शिकायत", "رقم الطلب": "ऑर्डर नंबर", "بانتظار تأكيد البائع": "विक्रेता की पुष्टि बाकी", "بانتظار تأكيد الإدارة": "भुगतान पुष्टि बाकी", "مؤكد": "स्वीकृत", "مكتمل": "पूर्ण", "ملغي": "रद्द", "كن شريكاً": "पार्टनर बनें", "اقتراحاتك": "आपके सुझाव", "إرسال": "भेजें", "فرص العمل": "नौकरियाँ", "التقييم": "रेटिंग", "تأكيد الصفقة": "राशि प्राप्ति की पुष्टि", "رقم الموافقة": "अनुमोदन संख्या", "حظر": "ब्लॉक", "فك الحظر": "अनब्लॉक", "أوافق على الشروط": "मैं शर्तें स्वीकार करता हूँ", "يجب الموافقة على الشروط أولاً": "पहले शर्तें स्वीकार करें", "سعر الشراء (للموزّعين)": "खरीद मूल्य (रीसेलर)",  "صافي الربح": "शुद्ध लाभ", "الطلبات": "ऑर्डर", "الشكاوى": "शिकायतें", "سجل الأمان": "सुरक्षा लॉग", "تجزئة وأفراد": "खुदरा और व्यक्ति", "مصانع وشركات": "कारखाने और कंपनियाँ", "حفظ التسجيل": "पंजीकरण सहेजें", "نوع الحساب": "खाता प्रकार", "فرد": "व्यक्ति", "موقوف": "ब्लॉक किया", "سيُعلن قبل بدء التحصيل": "शुल्क शुरू होने से पहले घोषणा होगी",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "प्लेटफ़ॉर्म शुल्क सौदे की कीमत का 2.5% है, केवल व्यापारी/उत्पाद मालिक से लिया जाता है (रियल एस्टेट 1.5%); मार्केटर कुछ नहीं देता और दिखाया गया पूरा कमीशन उसी का है; मार्केटर को व्यापारी का नाम बताना होगा और प्लेटफ़ॉर्म व्यापारी के कागज़ात और आधार मूल्य सत्यापित करता है; प्लेटफ़ॉर्म केवल मध्यस्थ है और ग्राहक का पैसा कभी नहीं रखता; भागीदार अपने लाइसेंस के लिए ज़िम्मेदार हैं; विवाद दोनों पक्षों के बीच होते हैं; रेटिंग प्रणाली लागू है।"},
bn: {"الرئيسية": "হোম", "البث المباشر": "লাইভ", "انضم الآن": "এখনই যোগ দিন", "ابحث عن منتج أو خدمة أو شريك...": "পণ্য, সেবা বা পার্টনার খুঁজুন...", "الأقسام": "বিভাগ", "أين تبحث؟": "কোথায় খুঁজছেন?", "أرقامنا تنمو معكم": "আমাদের সংখ্যা আপনার সাথে বাড়ে", "انشر منشوراً أو عرضاً أو طلباً": "পোস্ট, অফার বা অনুরোধ শেয়ার করুন", "بماذا تفكر؟ (عرض / طلب / سؤال)": "কী ভাবছেন? (অফার / অনুরোধ / প্রশ্ন)", "الحي / المدينة": "এলাকা / শহর", "السعر (اختياري)": "দাম (ঐচ্ছিক)", "نشر 🚀": "প্রকাশ 🚀", "عرض": "অফার", "طلب": "অনুরোধ", "منشور": "পোস্ট", "لا منشورات هنا بعد": "এখানে এখনো কোনো পোস্ট নেই", "كن أول من ينشر": "প্রথম পোস্ট করুন", "الإشعارات": "বিজ্ঞপ্তি", "الملف الشخصي": "প্রোফাইল", "أحدث المنشورات": "সাম্প্রতিক পোস্ট", "نبض المجتمع": "কমিউনিটি পালস", "تطبيقات": "অ্যাপ", "بث": "লাইভ", "الآن": "এখন", "طلباتي": "আমার অর্ডার", "اطلب": "অর্ডার করুন", "شكوى": "অভিযোগ", "رقم الطلب": "অর্ডার নম্বর", "بانتظار تأكيد البائع": "বিক্রেতার নিশ্চিতকরণ বাকি", "بانتظار تأكيد الإدارة": "পেমেন্ট নিশ্চিতকরণ বাকি", "مؤكد": "অনুমোদিত", "مكتمل": "সম্পন্ন", "ملغي": "বাতিল", "كن شريكاً": "পার্টনার হোন", "اقتراحاتك": "আপনার পরামর্শ", "إرسال": "পাঠান", "فرص العمل": "চাকরির সুযোগ", "التقييم": "রেটিং", "تأكيد الصفقة": "অর্থ প্রাপ্তি নিশ্চিত করুন", "رقم الموافقة": "অনুমোদন নম্বর", "حظر": "ব্লক", "فك الحظر": "আনব্লক", "أوافق على الشروط": "আমি শর্তাবলী মেনে নিচ্ছি", "يجب الموافقة على الشروط أولاً": "আগে শর্তাবলী মেনে নিন", "سعر الشراء (للموزّعين)": "ক্রয় মূল্য (রিসেলার)",  "صافي الربح": "নিট লাভ", "الطلبات": "অর্ডার", "الشكاوى": "অভিযোগ", "سجل الأمان": "নিরাপত্তা লগ", "تجزئة وأفراد": "খুচরা ও ব্যক্তি", "مصانع وشركات": "কারখানা ও কোম্পানি", "حفظ التسجيل": "নিবন্ধন সংরক্ষণ", "نوع الحساب": "অ্যাকাউন্টের ধরন", "فرد": "ব্যক্তি", "موقوف": "ব্লক করা", "سيُعلن قبل بدء التحصيل": "চার্জ শুরুর আগে ঘোষণা করা হবে",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "প্ল্যাটফর্ম ফি চুক্তির মূল্যের 2.5%, শুধুমাত্র ব্যবসায়ী/পণ্যের মালিকের কাছ থেকে নেওয়া হয় (রিয়েল এস্টেট 1.5%); মার্কেটার কিছুই দেয় না এবং প্রদর্শিত পুরো কমিশন তারই; মার্কেটারকে অবশ্যই ব্যবসায়ীর নাম বলতে হবে এবং প্ল্যাটফর্ম ব্যবসায়ীর কাগজপত্র ও মূল মূল্য যাচাই করে; প্ল্যাটফর্ম শুধুমাত্র মধ্যস্থতাকারী এবং গ্রাহকের অর্থ কখনও ধরে রাখে না; অংশীদাররা তাদের লাইসেন্সের জন্য দায়ী; বিরোধ উভয় পক্ষের মধ্যে; রেটিং ব্যবস্থা প্রযোজ্য।"},
fa: {"الرئيسية": "خانه", "البث المباشر": "پخش زنده", "انضم الآن": "همین حالا بپیوندید", "ابحث عن منتج أو خدمة أو شريك...": "جستجوی محصول، خدمت یا شریک…", "الأقسام": "بخش‌ها", "أين تبحث؟": "کجا جستجو می‌کنید؟", "أرقامنا تنمو معكم": "آمار ما با شما رشد می‌کند", "انشر منشوراً أو عرضاً أو طلباً": "پست، پیشنهاد یا درخواست منتشر کنید", "بماذا تفكر؟ (عرض / طلب / سؤال)": "به چه فکر می‌کنید؟ (پیشنهاد / درخواست / سؤال)", "الحي / المدينة": "محله / شهر", "السعر (اختياري)": "قیمت (اختیاری)", "نشر 🚀": "انتشار 🚀", "عرض": "پیشنهاد", "طلب": "درخواست", "منشور": "پست", "لا منشورات هنا بعد": "هنوز پستی اینجا نیست", "كن أول من ينشر": "اولین نفری باشید که منتشر می‌کند", "الإشعارات": "اعلان‌ها", "الملف الشخصي": "نمایه", "أحدث المنشورات": "جدیدترین پست‌ها", "نبض المجتمع": "نبض جامعه", "تطبيقات": "اپلیکیشن‌ها", "بث": "پخش", "الآن": "اکنون", "طلباتي": "سفارش‌های من", "اطلب": "سفارش دهید", "شكوى": "شکایت", "رقم الطلب": "شماره سفارش", "بانتظار تأكيد البائع": "در انتظار فروشنده", "بانتظار تأكيد الإدارة": "در انتظار تأیید پرداخت", "مؤكد": "تأیید شده", "مكتمل": "تکمیل شده", "ملغي": "لغو شده", "كن شريكاً": "شریک شوید", "اقتراحاتك": "پیشنهادهای شما", "إرسال": "ارسال", "فرص العمل": "فرصت‌های شغلی", "التقييم": "امتیاز", "تأكيد الصفقة": "تأیید دریافت مبلغ", "رقم الموافقة": "شماره تأیید", "حظر": "مسدود کردن", "فك الحظر": "رفع مسدودی", "أوافق على الشروط": "شرایط را می‌پذیرم", "يجب الموافقة على الشروط أولاً": "ابتدا شرایط را بپذیرید", "سعر الشراء (للموزّعين)": "قیمت خرید (فروشندگان مجدد)",  "صافي الربح": "سود خالص", "الطلبات": "سفارش‌ها", "الشكاوى": "شکایات", "سجل الأمان": "گزارش امنیتی", "تجزئة وأفراد": "خرده‌فروشی و افراد", "مصانع وشركات": "کارخانه‌ها و شرکت‌ها", "حفظ التسجيل": "ذخیره ثبت‌نام", "نوع الحساب": "نوع حساب", "فرد": "فرد", "موقوف": "مسدود", "سيُعلن قبل بدء التحصيل": "پیش از آغاز دریافت هزینه اعلام می‌شود",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "کارمزد پلتفرم ۲.۵٪ از مبلغ معامله است و فقط از فروشنده/مالک محصول دریافت می‌شود (املاک ۱.۵٪)؛ بازاریاب هیچ مبلغی نمی‌پردازد و کمیسیون نمایش‌داده‌شده کاملاً متعلق به اوست؛ بازاریاب باید نام فروشنده را اعلام کند و پلتفرم مدارک و قیمت پایهٔ فروشنده را بررسی می‌کند؛ پلتفرم فقط واسطه است و هرگز پول مشتری را نزد خود نگه نمی‌دارد؛ شرکا مسئول مجوزهای خود هستند؛ اختلافات بین دو طرف حل می‌شود؛ سیستم امتیازدهی اعمال می‌شود."},
ru: {"الرئيسية": "Главная", "البث المباشر": "Эфир", "انضم الآن": "Вступить сейчас", "ابحث عن منتج أو خدمة أو شريك...": "Поиск товара, услуги или партнёра…", "الأقسام": "Разделы", "أين تبحث؟": "Где искать?", "أرقامنا تنمو معكم": "Наши цифры растут вместе с вами", "انشر منشوراً أو عرضاً أو طلباً": "Опубликуйте пост, предложение или запрос", "بماذا تفكر؟ (عرض / طلب / سؤال)": "О чём думаете? (предложение / запрос / вопрос)", "الحي / المدينة": "Район / город", "السعر (اختياري)": "Цена (необязательно)", "نشر 🚀": "Опубликовать 🚀", "عرض": "Предложение", "طلب": "Запрос", "منشور": "Пост", "لا منشورات هنا بعد": "Здесь пока нет постов", "كن أول من ينشر": "Опубликуйте первым", "الإشعارات": "Уведомления", "الملف الشخصي": "Профиль", "أحدث المنشورات": "Свежие посты", "نبض المجتمع": "Пульс сообщества", "تطبيقات": "Приложения", "بث": "Эфир", "الآن": "сейчас", "طلباتي": "Мои заказы", "اطلب": "Заказать", "شكوى": "Жалоба", "رقم الطلب": "№ заказа", "بانتظار تأكيد البائع": "Ожидание продавца", "بانتظار تأكيد الإدارة": "Ожидание подтверждения оплаты", "مؤكد": "Одобрен", "مكتمل": "Завершён", "ملغي": "Отменён", "كن شريكاً": "Стать партнёром", "اقتراحاتك": "Ваши предложения", "إرسال": "Отправить", "فرص العمل": "Вакансии", "التقييم": "Оценка", "تأكيد الصفقة": "Подтвердить получение денег", "رقم الموافقة": "№ одобрения", "حظر": "Заблокировать", "فك الحظر": "Разблокировать", "أوافق على الشروط": "Я принимаю условия", "يجب الموافقة على الشروط أولاً": "Сначала примите условия", "سعر الشراء (للموزّعين)": "Закупочная цена (для реселлеров)",  "صافي الربح": "Чистая прибыль", "الطلبات": "Заказы", "الشكاوى": "Жалобы", "سجل الأمان": "Журнал безопасности", "تجزئة وأفراد": "Розница и частники", "مصانع وشركات": "Заводы и компании", "حفظ التسجيل": "Сохранить", "نوع الحساب": "Тип аккаунта", "فرد": "Частное лицо", "موقوف": "Заблокирован", "سيُعلن قبل بدء التحصيل": "Объявим до начала взимания",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "Комиссия платформы составляет 2,5% от цены сделки и взимается только с продавца/владельца товара (недвижимость 1,5%); маркетолог ничего не платит, и указанная комиссия полностью принадлежит ему; маркетолог обязан назвать продавца, а платформа проверяет его документы и базовую цену; платформа является лишь посредником и никогда не хранит деньги клиентов; партнёры отвечают за свои лицензии; споры разрешаются между сторонами; действует система рейтингов."},
de: {"الرئيسية": "Start", "البث المباشر": "Live", "انضم الآن": "Jetzt beitreten", "ابحث عن منتج أو خدمة أو شريك...": "Produkt, Dienstleistung oder Partner suchen…", "الأقسام": "Kategorien", "أين تبحث؟": "Wo suchen?", "أرقامنا تنمو معكم": "Unsere Zahlen wachsen mit Ihnen", "انشر منشوراً أو عرضاً أو طلباً": "Beitrag, Angebot oder Anfrage teilen", "بماذا تفكر؟ (عرض / طلب / سؤال)": "Was denken Sie? (Angebot / Anfrage / Frage)", "الحي / المدينة": "Stadtteil / Stadt", "السعر (اختياري)": "Preis (optional)", "نشر 🚀": "Veröffentlichen 🚀", "عرض": "Angebot", "طلب": "Anfrage", "منشور": "Beitrag", "لا منشورات هنا بعد": "Noch keine Beiträge hier", "كن أول من ينشر": "Seien Sie der Erste", "الإشعارات": "Mitteilungen", "الملف الشخصي": "Profil", "أحدث المنشورات": "Neueste Beiträge", "نبض المجتمع": "Community-Puls", "تطبيقات": "Apps", "بث": "Live", "الآن": "jetzt", "طلباتي": "Meine Bestellungen", "اطلب": "Bestellen", "شكوى": "Beschwerde", "رقم الطلب": "Bestell-Nr.", "بانتظار تأكيد البائع": "Warte auf Verkäufer", "بانتظار تأكيد الإدارة": "Zahlungsbestätigung ausstehend", "مؤكد": "Bestätigt", "مكتمل": "Abgeschlossen", "ملغي": "Storniert", "كن شريكاً": "Partner werden", "اقتراحاتك": "Ihre Vorschläge", "إرسال": "Senden", "فرص العمل": "Stellenangebote", "التقييم": "Bewertung", "تأكيد الصفقة": "Zahlungseingang bestätigen", "رقم الموافقة": "Genehmigungs-Nr.", "حظر": "Sperren", "فك الحظر": "Entsperren", "أوافق على الشروط": "Ich akzeptiere die Bedingungen", "يجب الموافقة على الشروط أولاً": "Bitte zuerst die Bedingungen akzeptieren", "سعر الشراء (للموزّعين)": "Einkaufspreis (Wiederverkäufer)",  "صافي الربح": "Nettogewinn", "الطلبات": "Bestellungen", "الشكاوى": "Beschwerden", "سجل الأمان": "Sicherheitsprotokoll", "تجزئة وأفراد": "Einzelhandel & Privat", "مصانع وشركات": "Fabriken & Firmen", "حفظ التسجيل": "Registrierung speichern", "نوع الحساب": "Kontotyp", "فرد": "Einzelperson", "موقوف": "Gesperrt", "سيُعلن قبل بدء التحصيل": "Wird vor Gebührenbeginn angekündigt",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "Die Plattformgebühr beträgt 2,5 % des Geschäftspreises und wird nur vom Händler/Produkteigentümer erhoben (Immobilien 1,5 %); der Vermarkter zahlt nichts und erhält die volle angezeigte Provision; der Vermarkter muss den Händler nennen, und die Plattform prüft dessen Unterlagen und Grundpreis; die Plattform ist nur Vermittler und hält niemals Kundengeld; Partner sind für ihre Lizenzen verantwortlich; Streitigkeiten liegen zwischen den Parteien; es gilt ein Bewertungssystem."},
pt: {"الرئيسية": "Início", "البث المباشر": "Ao vivo", "انضم الآن": "Entrar agora", "ابحث عن منتج أو خدمة أو شريك...": "Buscar produto, serviço ou parceiro…", "الأقسام": "Seções", "أين تبحث؟": "Onde procurar?", "أرقامنا تنمو معكم": "Nossos números crescem com você", "انشر منشوراً أو عرضاً أو طلباً": "Publique um post, oferta ou pedido", "بماذا تفكر؟ (عرض / طلب / سؤال)": "O que está pensando? (oferta / pedido / pergunta)", "الحي / المدينة": "Bairro / Cidade", "السعر (اختياري)": "Preço (opcional)", "نشر 🚀": "Publicar 🚀", "عرض": "Oferta", "طلب": "Pedido", "منشور": "Post", "لا منشورات هنا بعد": "Ainda não há posts aqui", "كن أول من ينشر": "Seja o primeiro a publicar", "الإشعارات": "Notificações", "الملف الشخصي": "Perfil", "أحدث المنشورات": "Posts recentes", "نبض المجتمع": "Pulso da comunidade", "تطبيقات": "Apps", "بث": "Live", "الآن": "agora", "طلباتي": "Meus pedidos", "اطلب": "Pedir", "شكوى": "Reclamação", "رقم الطلب": "N.º do pedido", "بانتظار تأكيد البائع": "Aguardando vendedor", "بانتظار تأكيد الإدارة": "Aguardando confirmação de pagamento", "مؤكد": "Aprovado", "مكتمل": "Concluído", "ملغي": "Cancelado", "كن شريكاً": "Seja parceiro", "اقتراحاتك": "Suas sugestões", "إرسال": "Enviar", "فرص العمل": "Oportunidades", "التقييم": "Avaliação", "تأكيد الصفقة": "Confirmar recebimento", "رقم الموافقة": "N.º de aprovação", "حظر": "Bloquear", "فك الحظر": "Desbloquear", "أوافق على الشروط": "Aceito os termos", "يجب الموافقة على الشروط أولاً": "Aceite os termos primeiro", "سعر الشراء (للموزّعين)": "Preço de compra (revendedores)",  "صافي الربح": "Lucro líquido", "الطلبات": "Pedidos", "الشكاوى": "Reclamações", "سجل الأمان": "Registro de segurança", "تجزئة وأفراد": "Varejo e indivíduos", "مصانع وشركات": "Fábricas e empresas", "حفظ التسجيل": "Salvar registro", "نوع الحساب": "Tipo de conta", "فرد": "Pessoa física", "موقوف": "Bloqueado", "سيُعلن قبل بدء التحصيل": "Será anunciado antes da cobrança",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "A taxa da plataforma é de 2,5% do valor do negócio, cobrada apenas do comerciante/proprietário do produto (imóveis 1,5%); o divulgador não paga nada e fica com toda a comissão exibida; o divulgador deve indicar o comerciante, e a plataforma verifica os documentos e o preço-base do comerciante; a plataforma é apenas intermediária e nunca retém o dinheiro do cliente; os parceiros são responsáveis por suas licenças; disputas são entre as partes; aplica-se um sistema de avaliação."},
it: {"الرئيسية": "Home", "البث المباشر": "Diretta", "انضم الآن": "Iscriviti ora", "ابحث عن منتج أو خدمة أو شريك...": "Cerca prodotto, servizio o partner…", "الأقسام": "Sezioni", "أين تبحث؟": "Dove cerchi?", "أرقامنا تنمو معكم": "I nostri numeri crescono con voi", "انشر منشوراً أو عرضاً أو طلباً": "Pubblica un post, offerta o richiesta", "بماذا تفكر؟ (عرض / طلب / سؤال)": "A cosa pensi? (offerta / richiesta / domanda)", "الحي / المدينة": "Quartiere / Città", "السعر (اختياري)": "Prezzo (opzionale)", "نشر 🚀": "Pubblica 🚀", "عرض": "Offerta", "طلب": "Richiesta", "منشور": "Post", "لا منشورات هنا بعد": "Ancora nessun post qui", "كن أول من ينشر": "Sii il primo a pubblicare", "الإشعارات": "Notifiche", "الملف الشخصي": "Profilo", "أحدث المنشورات": "Post recenti", "نبض المجتمع": "Polso della community", "تطبيقات": "App", "بث": "Live", "الآن": "ora", "طلباتي": "I miei ordini", "اطلب": "Ordina", "شكوى": "Reclamo", "رقم الطلب": "N. ordine", "بانتظار تأكيد البائع": "In attesa del venditore", "بانتظار تأكيد الإدارة": "In attesa di conferma pagamento", "مؤكد": "Approvato", "مكتمل": "Completato", "ملغي": "Annullato", "كن شريكاً": "Diventa partner", "اقتراحاتك": "I tuoi suggerimenti", "إرسال": "Invia", "فرص العمل": "Opportunità di lavoro", "التقييم": "Valutazione", "تأكيد الصفقة": "Conferma ricezione denaro", "رقم الموافقة": "N. approvazione", "حظر": "Blocca", "فك الحظر": "Sblocca", "أوافق على الشروط": "Accetto i termini", "يجب الموافقة على الشروط أولاً": "Accetta prima i termini", "سعر الشراء (للموزّعين)": "Prezzo d'acquisto (rivenditori)",  "صافي الربح": "Profitto netto", "الطلبات": "Ordini", "الشكاوى": "Reclami", "سجل الأمان": "Registro di sicurezza", "تجزئة وأفراد": "Dettaglio e privati", "مصانع وشركات": "Fabbriche e aziende", "حفظ التسجيل": "Salva registrazione", "نوع الحساب": "Tipo di account", "فرد": "Privato", "موقوف": "Bloccato", "سيُعلن قبل بدء التحصيل": "Sarà annunciato prima dell'addebito",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "La commissione della piattaforma è il 2,5% del prezzo dell'affare, a carico solo del commerciante/proprietario del prodotto (immobili 1,5%); il marketer non paga nulla e l'intera commissione mostrata è sua; il marketer deve indicare il commerciante e la piattaforma verifica i suoi documenti e il prezzo base; la piattaforma è solo un intermediario e non trattiene mai il denaro dei clienti; i partner sono responsabili delle proprie licenze; le controversie sono tra le parti; si applica un sistema di valutazione."},
sw: {"الرئيسية": "Mwanzo", "البث المباشر": "Mubashara", "انضم الآن": "Jiunge sasa", "ابحث عن منتج أو خدمة أو شريك...": "Tafuta bidhaa, huduma au mshirika…", "الأقسام": "Sehemu", "أين تبحث؟": "Unatafuta wapi?", "أرقامنا تنمو معكم": "Takwimu zinakua nanyi", "انشر منشوراً أو عرضاً أو طلباً": "Chapisha chapisho, ofa au ombi", "بماذا تفكر؟ (عرض / طلب / سؤال)": "Unafikiria nini? (ofa / ombi / swali)", "الحي / المدينة": "Mtaa / Jiji", "السعر (اختياري)": "Bei (hiari)", "نشر 🚀": "Chapisha 🚀", "عرض": "Ofa", "طلب": "Ombi", "منشور": "Chapisho", "لا منشورات هنا بعد": "Bado hakuna machapisho hapa", "كن أول من ينشر": "Kuwa wa kwanza kuchapisha", "الإشعارات": "Arifa", "الملف الشخصي": "Wasifu", "أحدث المنشورات": "Machapisho mapya", "نبض المجتمع": "Mapigo ya jumuiya", "تطبيقات": "Programu", "بث": "Mubashara", "الآن": "sasa", "طلباتي": "Oda zangu", "اطلب": "Agiza", "شكوى": "Malalamiko", "رقم الطلب": "Namba ya oda", "بانتظار تأكيد البائع": "Subiri muuzaji", "بانتظار تأكيد الإدارة": "Subiri uthibitisho wa malipo", "مؤكد": "Imethibitishwa", "مكتمل": "Imekamilika", "ملغي": "Imefutwa", "كن شريكاً": "Kuwa mshirika", "اقتراحاتك": "Mapendekezo yako", "إرسال": "Tuma", "فرص العمل": "Nafasi za kazi", "التقييم": "Tathmini", "تأكيد الصفقة": "Thibitisha malipo yamefika", "رقم الموافقة": "Namba ya idhini", "حظر": "Zuia", "فك الحظر": "Ondoa zuio", "أوافق على الشروط": "Ninakubali masharti", "يجب الموافقة على الشروط أولاً": "Kubali masharti kwanza", "سعر الشراء (للموزّعين)": "Bei ya kununua (wauzaji)",  "صافي الربح": "Faida halisi", "الطلبات": "Oda", "الشكاوى": "Malalamiko", "سجل الأمان": "Kumbukumbu za usalama", "تجزئة وأفراد": "Rejareja na watu binafsi", "مصانع وشركات": "Viwanda na makampuni", "حفظ التسجيل": "Hifadhi usajili", "نوع الحساب": "Aina ya akaunti", "فرد": "Binafsi", "موقوف": "Amezuiwa", "سيُعلن قبل بدء التحصيل": "Itatangazwa kabla ya malipo",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "Ada ya jukwaa ni 2.5% ya thamani ya muamala, inayotozwa mfanyabiashara/mmiliki wa bidhaa pekee (mali isiyohamishika 1.5%); msambazaji halipi chochote na kamisheni inayoonyeshwa ni yake yote; msambazaji lazima ataje mfanyabiashara, na jukwaa huhakiki nyaraka na bei ya msingi ya mfanyabiashara; jukwaa ni mpatanishi tu na halishikii pesa za mteja kamwe; washirika wana wajibu wa leseni zao; migogoro ni kati ya pande mbili; mfumo wa ukadiriaji unatumika."},
ha: {"الرئيسية": "Gida", "البث المباشر": "Kai tsaye", "انضم الآن": "Shiga yanzu", "ابحث عن منتج أو خدمة أو شريك...": "Nemo kayayyaki, sabis ko abokin kasuwanci…", "الأقسام": "Sashe", "أين تبحث؟": "Ina kake nema?", "أرقامنا تنمو معكم": "Lambobinmu suna girma tare da ku", "انشر منشوراً أو عرضاً أو طلباً": "Wallafa labari, tayi ko buƙata", "بماذا تفكر؟ (عرض / طلب / سؤال)": "Me kake tunani? (tayi / buƙata / tambaya)", "الحي / المدينة": "Unguwa / Gari", "السعر (اختياري)": "Farashi (na zaɓi)", "نشر 🚀": "Wallafa 🚀", "عرض": "Tayi", "طلب": "Buƙata", "منشور": "Labari", "لا منشورات هنا بعد": "Babu labari a nan tukuna", "كن أول من ينشر": "Kasance na farko da zai wallafa", "الإشعارات": "Sanarwa", "الملف الشخصي": "Bayanan martaba", "أحدث المنشورات": "Sabbin labarai", "نبض المجتمع": "Buguwar al'umma", "تطبيقات": "Aikace-aikace", "بث": "Kai tsaye", "الآن": "yanzu", "طلباتي": "Oda na", "اطلب": "Yi oda", "شكوى": "Koka", "رقم الطلب": "Lambar oda", "بانتظار تأكيد البائع": "Jiran mai sayarwa", "بانتظار تأكيد الإدارة": "Jiran tabbataccen biya", "مؤكد": "An amince", "مكتمل": "An kammala", "ملغي": "An soke", "كن شريكاً": "Zama abokin kasuwanci", "اقتراحاتك": "Shawarwarin ka", "إرسال": "Aika", "فرص العمل": "Damar aiki", "التقييم": "Kimantawa", "تأكيد الصفقة": "Tabbatar da karɓar kuɗi", "رقم الموافقة": "Lambar amincewa", "حظر": "Toshe", "فك الحظر": "Buɗe toshewa", "أوافق على الشروط": "Na amince da sharuɗa", "يجب الموافقة على الشروط أولاً": "Ka fara amincewa da sharuɗa", "سعر الشراء (للموزّعين)": "Farashin saya (masu sayarwa)",  "صافي الربح": "Riba bayan cirewa", "الطلبات": "Oda", "الشكاوى": "Korafi", "سجل الأمان": "Rajin tsaro", "تجزئة وأفراد": "Kasuwancin mutum", "مصانع وشركات": "Masana'antu da kamfanoni", "حفظ التسجيل": "Ajiye rajista", "نوع الحساب": "Nau'in asusu", "فرد": "Mutum", "موقوف": "An toshe", "سيُعلن قبل بدء التحصيل": "Za a sanar kafin fara caji",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "Kudin dandalin 2.5% ne na farashin ciniki, ana karɓa daga ɗan kasuwa/mallakin kayan kawai (gida 1.5%); mai tallatawa baya biyan komai kuma cikakken kwamishinin da aka nuna nasa ne; dole mai tallatawa ya ambaci ɗan kasuwa, kuma dandalin yana tabbatar da takardunsa da farashin tushe; dandalin mai tsakiya ne kawai kuma baya riƙe kuɗin abokin ciniki ko kaɗan; abokan hulɗa suna da alhakin lasisinsu; rigimomi tsakanin ɓangarorin biyu ne; ana amfani da tsarin kimantawa."},
ja: {"الرئيسية": "ホーム", "البث المباشر": "ライブ", "انضم الآن": "今すぐ登録", "ابحث عن منتج أو خدمة أو شريك...": "商品・サービス・パートナーを検索…", "الأقسام": "カテゴリ", "أين تبحث؟": "どこで探す？", "أرقامنا تنمو معكم": "数字は皆さんと共に伸びています", "انشر منشوراً أو عرضاً أو طلباً": "投稿・オファー・リクエストを共有", "بماذا تفكر؟ (عرض / طلب / سؤال)": "何を考えていますか？(オファー/リクエスト/質問)", "الحي / المدينة": "地区/都市", "السعر (اختياري)": "価格（任意）", "نشر 🚀": "公開 🚀", "عرض": "オファー", "طلب": "リクエスト", "منشور": "投稿", "لا منشورات هنا بعد": "まだ投稿がありません", "كن أول من ينشر": "最初の投稿者になりましょう", "الإشعارات": "通知", "الملف الشخصي": "プロフィール", "أحدث المنشورات": "最新の投稿", "نبض المجتمع": "コミュニティの鼓動", "تطبيقات": "アプリ", "بث": "配信", "الآن": "今", "طلباتي": "注文履歴", "اطلب": "注文する", "شكوى": "苦情", "رقم الطلب": "注文番号", "بانتظار تأكيد البائع": "販売者の確認待ち", "بانتظار تأكيد الإدارة": "入金確認待ち", "مؤكد": "承認済み", "مكتمل": "完了", "ملغي": "キャンセル", "كن شريكاً": "パートナーになる", "اقتراحاتك": "ご提案", "إرسال": "送信", "فرص العمل": "求人情報", "التقييم": "評価", "تأكيد الصفقة": "入金を確認", "رقم الموافقة": "承認番号", "حظر": "ブロック", "فك الحظر": "ブロック解除", "أوافق على الشروط": "利用規約に同意します", "يجب الموافقة على الشروط أولاً": "まず利用規約に同意してください", "سعر الشراء (للموزّعين)": "仕入価格（再販業者）",  "صافي الربح": "純利益", "الطلبات": "注文", "الشكاوى": "苦情", "سجل الأمان": "セキュリティログ", "تجزئة وأفراد": "小売・個人", "مصانع وشركات": "工場・企業", "حفظ التسجيل": "登録を保存", "نوع الحساب": "アカウント種別", "فرد": "個人", "موقوف": "ブロック済み", "سيُعلن قبل بدء التحصيل": "課金開始前にお知らせします",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "プラットフォーム手数料は取引価格の2.5%で、販売者/商品所有者のみに課されます（不動産1.5%）。マーケターは一切支払わず、表示されたコミッションは全額マーケターのものです。マーケターは販売者を明示する必要があり、プラットフォームが販売者の書類と基本価格を確認します。プラットフォームは仲介のみで、顧客の資金を預かることはありません。パートナーは各自のライセンスに責任を持ち、紛争は当事者間で解決します。評価制度が適用されます。"},
ko: {"الرئيسية": "홈", "البث المباشر": "라이브", "انضم الآن": "지금 가입", "ابحث عن منتج أو خدمة أو شريك...": "상품, 서비스 또는 파트너 검색…", "الأقسام": "카테고리", "أين تبحث؟": "어디에서 찾을까요?", "أرقامنا تنمو معكم": "여러분과 함께 성장하는 숫자", "انشر منشوراً أو عرضاً أو طلباً": "게시물, 제안 또는 요청 공유", "بماذا تفكر؟ (عرض / طلب / سؤال)": "무슨 생각을 하세요? (제안/요청/질문)", "الحي / المدينة": "지역/도시", "السعر (اختياري)": "가격 (선택)", "نشر 🚀": "게시 🚀", "عرض": "제안", "طلب": "요청", "منشور": "게시물", "لا منشورات هنا بعد": "아직 게시물이 없습니다", "كن أول من ينشر": "첫 게시자가 되세요", "الإشعارات": "알림", "الملف الشخصي": "프로필", "أحدث المنشورات": "최신 게시물", "نبض المجتمع": "커뮤니티 현황", "تطبيقات": "앱", "بث": "라이브", "الآن": "지금", "طلباتي": "내 주문", "اطلب": "주문하기", "شكوى": "신고", "رقم الطلب": "주문 번호", "بانتظار تأكيد البائع": "판매자 확인 대기", "بانتظار تأكيد الإدارة": "입금 확인 대기", "مؤكد": "승인됨", "مكتمل": "완료됨", "ملغي": "취소됨", "كن شريكاً": "파트너 되기", "اقتراحاتك": "제안하기", "إرسال": "보내기", "فرص العمل": "일자리 기회", "التقييم": "평가", "تأكيد الصفقة": "입금 확인", "رقم الموافقة": "승인 번호", "حظر": "차단", "فك الحظر": "차단 해제", "أوافق على الشروط": "약관에 동의합니다", "يجب الموافقة على الشروط أولاً": "먼저 약관에 동의하세요", "سعر الشراء (للموزّعين)": "매입가 (리셀러)",  "صافي الربح": "순이익", "الطلبات": "주문", "الشكاوى": "신고", "سجل الأمان": "보안 로그", "تجزئة وأفراد": "소매 및 개인", "مصانع وشركات": "공장 및 기업", "حفظ التسجيل": "등록 저장", "نوع الحساب": "계정 유형", "فرد": "개인", "موقوف": "차단됨", "سيُعلن قبل بدء التحصيل": "과금 시작 전 공지",  "الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء، والشركاء مسؤولون عن بياناتهم، والنزاعات بين الطرفين، ونظام التقييم مطبق.": "플랫폼 수수료는 거래 금액의 2.5%이며 판매자/상품 소유자에게만 부과됩니다(부동산 1.5%). 마케터는 아무것도 지불하지 않으며 표시된 수수료 전액이 마케터의 몫입니다. 마케터는 판매자를 명시해야 하며 플랫폼이 판매자의 서류와 기준 가격을 확인합니다. 플랫폼은 중개자일 뿐 고객의 돈을 보관하지 않습니다. 파트너는 각자의 라이선스에 책임이 있고 분쟁은 당사자 간에 해결하며 평가 제도가 적용됩니다."}
};

// direct-payment overrides (phase 7c)
I18N["en"] = Object.assign(I18N["en"] || {}, {"بانتظار عرض السعر": "Awaiting price proposal", "عرض سعر من الإدارة": "Price proposal from admin", "مقبول — بانتظار تأكيد الدفع": "Accepted — awaiting payment confirmation", "مدفوع — مؤكد": "Paid — confirmed", "الحملة تعمل": "Campaign running", "منتهية": "Ended", "مرفوضة": "Declined", "أسبوع": "Week", "١٠ أيام": "10 days", "شهر": "Month", "سنة": "Year", "حملاتك الإعلانية": "Your ad campaigns", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Request an ad campaign — admin sends a price proposal for your acceptance before anything is published.", "الميزانية التقريبية": "Approx. budget", "ملاحظات": "Notes", "أرسل طلب الحملة": "Send campaign request", "وصل طلب الحملة للإدارة ✅": "Campaign request sent to admin ✅", "عرض السعر": "Price proposal", "قبول العرض": "Accept proposal", "رفض": "Decline", "أرسل عرض السعر": "Send price proposal", "أدخل المبلغ المقترح (SAR):": "Enter the proposed amount (SAR):", "تأكيد استلام المبلغ": "Confirm amount received", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Confirm the amount actually arrived — never rely on a receipt image alone.", "بدء الحملة": "Start campaign", "إنهاء الحملة": "End campaign", "الحملات الإعلانية": "Ad campaigns", "أطباء وصحة": "Doctors & health", "محاماة وقانون": "Law & legal", "هندسة ومقاولات": "Engineering & contracting", "متاجر": "Shops", "مطاعم": "Restaurants", "فنادق": "Hotels", "سياحة وسفر": "Tourism & travel"});
I18N["fr"] = Object.assign(I18N["fr"] || {}, {"بانتظار عرض السعر": "En attente du devis", "عرض سعر من الإدارة": "Devis de l'admin", "مقبول — بانتظار تأكيد الدفع": "Accepté — confirmation du paiement en attente", "مدفوع — مؤكد": "Payé — confirmé", "الحملة تعمل": "Campagne active", "منتهية": "Terminée", "مرفوضة": "Refusée", "أسبوع": "Semaine", "١٠ أيام": "10 jours", "شهر": "Mois", "سنة": "Année", "حملاتك الإعلانية": "Vos campagnes publicitaires", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Demandez une campagne — l'admin envoie un devis à accepter avant toute publication.", "الميزانية التقريبية": "Budget approx.", "ملاحظات": "Notes", "أرسل طلب الحملة": "Envoyer la demande de campagne", "وصل طلب الحملة للإدارة ✅": "Demande de campagne envoyée à l'admin ✅", "عرض السعر": "Devis", "قبول العرض": "Accepter le devis", "رفض": "Refuser", "أرسل عرض السعر": "Envoyer le devis", "أدخل المبلغ المقترح (SAR):": "Saisissez le montant proposé (SAR) :", "تأكيد استلام المبلغ": "Confirmer réception du montant", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Vérifiez que le montant est bien arrivé — ne vous fiez jamais à une image de reçu.", "بدء الحملة": "Démarrer la campagne", "إنهاء الحملة": "Terminer la campagne", "الحملات الإعلانية": "Campagnes publicitaires", "أطباء وصحة": "Médecins & santé", "محاماة وقانون": "Droit & juridique", "هندسة ومقاولات": "Ingénierie & construction", "متاجر": "Boutiques", "مطاعم": "Restaurants", "فنادق": "Hôtels", "سياحة وسفر": "Tourisme & voyages"});
I18N["es"] = Object.assign(I18N["es"] || {}, {"بانتظار عرض السعر": "Esperando cotización", "عرض سعر من الإدارة": "Cotización del admin", "مقبول — بانتظار تأكيد الدفع": "Aceptada — esperando confirmación de pago", "مدفوع — مؤكد": "Pagada — confirmada", "الحملة تعمل": "Campaña activa", "منتهية": "Finalizada", "مرفوضة": "Rechazada", "أسبوع": "Semana", "١٠ أيام": "10 días", "شهر": "Mes", "سنة": "Año", "حملاتك الإعلانية": "Tus campañas publicitarias", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Solicita una campaña — el admin envía una cotización para tu aceptación antes de publicar.", "الميزانية التقريبية": "Presupuesto aprox.", "ملاحظات": "Notas", "أرسل طلب الحملة": "Enviar solicitud de campaña", "وصل طلب الحملة للإدارة ✅": "Solicitud de campaña enviada al admin ✅", "عرض السعر": "Cotización", "قبول العرض": "Aceptar cotización", "رفض": "Rechazar", "أرسل عرض السعر": "Enviar cotización", "أدخل المبلغ المقترح (SAR):": "Ingresa el monto propuesto (SAR):", "تأكيد استلام المبلغ": "Confirmar monto recibido", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Confirma que el monto realmente llegó — nunca confíes solo en la imagen de un recibo.", "بدء الحملة": "Iniciar campaña", "إنهاء الحملة": "Finalizar campaña", "الحملات الإعلانية": "Campañas publicitarias", "أطباء وصحة": "Médicos y salud", "محاماة وقانون": "Abogacía y legal", "هندسة ومقاولات": "Ingeniería y construcción", "متاجر": "Tiendas", "مطاعم": "Restaurantes", "فنادق": "Hoteles", "سياحة وسفر": "Turismo y viajes"});
I18N["tr"] = Object.assign(I18N["tr"] || {}, {"بانتظار عرض السعر": "Fiyat teklifi bekleniyor", "عرض سعر من الإدارة": "Yönetimden fiyat teklifi", "مقبول — بانتظار تأكيد الدفع": "Kabul edildi — ödeme onayı bekleniyor", "مدفوع — مؤكد": "Ödendi — onaylandı", "الحملة تعمل": "Kampanya yayında", "منتهية": "Sona erdi", "مرفوضة": "Reddedildi", "أسبوع": "Hafta", "١٠ أيام": "10 gün", "شهر": "Ay", "سنة": "Yıl", "حملاتك الإعلانية": "Reklam kampanyalarınız", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Reklam kampanyası isteyin — yönetim yayınlamadan önce onayınız için fiyat teklifi gönderir.", "الميزانية التقريبية": "Yaklaşık bütçe", "ملاحظات": "Notlar", "أرسل طلب الحملة": "Kampanya isteği gönder", "وصل طلب الحملة للإدارة ✅": "Kampanya isteği yönetime ulaştı ✅", "عرض السعر": "Fiyat teklifi", "قبول العرض": "Teklifi kabul et", "رفض": "Reddet", "أرسل عرض السعر": "Fiyat teklifi gönder", "أدخل المبلغ المقترح (SAR):": "Önerilen tutarı girin (SAR):", "تأكيد استلام المبلغ": "Tutarın alındığını onayla", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Tutarın gerçekten ulaştığını doğrulayın — makbuz görüntüsüne güvenmeyin.", "بدء الحملة": "Kampanyayı başlat", "إنهاء الحملة": "Kampanyayı bitir", "الحملات الإعلانية": "Reklam kampanyaları", "أطباء وصحة": "Doktorlar ve sağlık", "محاماة وقانون": "Avukatlık ve hukuk", "هندسة ومقاولات": "Mühendislik ve inşaat", "متاجر": "Mağazalar", "مطاعم": "Restoranlar", "فنادق": "Oteller", "سياحة وسفر": "Turizm ve seyahat"});
I18N["ur"] = Object.assign(I18N["ur"] || {}, {"بانتظار عرض السعر": "قیمت کے تخمینے کا انتظار", "عرض سعر من الإدارة": "انتظامیہ کی طرف سے قیمت کا تخمینہ", "مقبول — بانتظار تأكيد الدفع": "منظور — ادائیگی کی تصدیق باقی", "مدفوع — مؤكد": "ادا شدہ — تصدیق شدہ", "الحملة تعمل": "مہم جاری ہے", "منتهية": "ختم شدہ", "مرفوضة": "مسترد", "أسبوع": "ہفتہ", "١٠ أيام": "10 دن", "شهر": "مہینہ", "سنة": "سال", "حملاتك الإعلانية": "آپ کی اشتہاری مہمات", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "اشتہاری مہم کی درخواست دیں — انتظامیہ اشاعت سے پہلے قیمت کا تخمینہ بھیجے گی۔", "الميزانية التقريبية": "تخمینی بجٹ", "ملاحظات": "نوٹس", "أرسل طلب الحملة": "مہم کی درخواست بھیجیں", "وصل طلب الحملة للإدارة ✅": "مہم کی درخواست انتظامیہ کو پہنچ گئی ✅", "عرض السعر": "قیمت کا تخمینہ", "قبول العرض": "تخمینہ قبول کریں", "رفض": "مسترد کریں", "أرسل عرض السعر": "قیمت کا تخمینہ بھیجیں", "أدخل المبلغ المقترح (SAR):": "مجوزہ رقم درج کریں (SAR):", "تأكيد استلام المبلغ": "رقم موصولی کی تصدیق کریں", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "یقینی کریں کہ رقم واقعی پہنچ گئی — صرف رسید کی تصویر پر بھروسا نہ کریں۔", "بدء الحملة": "مہم شروع کریں", "إنهاء الحملة": "مہم ختم کریں", "الحملات الإعلانية": "اشتہاری مہمات", "أطباء وصحة": "ڈاکٹر اور صحت", "محاماة وقانون": "وکالت اور قانون", "هندسة ومقاولات": "انجینئرنگ اور تعمیرات", "متاجر": "دکانیں", "مطاعم": "ریستوران", "فنادق": "ہوٹل", "سياحة وسفر": "سیاحت اور سفر"});
I18N["zh"] = Object.assign(I18N["zh"] || {}, {"بانتظار عرض السعر": "等待报价", "عرض سعر من الإدارة": "管理员报价", "مقبول — بانتظار تأكيد الدفع": "已接受 — 等待付款确认", "مدفوع — مؤكد": "已付款 — 已确认", "الحملة تعمل": "广告进行中", "منتهية": "已结束", "مرفوضة": "已拒绝", "أسبوع": "一周", "١٠ أيام": "10天", "شهر": "一个月", "سنة": "一年", "حملاتك الإعلانية": "您的广告活动", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "申请广告活动 — 管理员会先发送报价，经您接受后才会发布。", "الميزانية التقريبية": "预算约", "ملاحظات": "备注", "أرسل طلب الحملة": "发送活动申请", "وصل طلب الحملة للإدارة ✅": "活动申请已送达管理员 ✅", "عرض السعر": "报价", "قبول العرض": "接受报价", "رفض": "拒绝", "أرسل عرض السعر": "发送报价", "أدخل المبلغ المقترح (SAR):": "请输入拟议金额 (SAR):", "تأكيد استلام المبلغ": "确认已收款", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "请确认款项确实到账 — 切勿仅凭收据图片。", "بدء الحملة": "启动活动", "إنهاء الحملة": "结束活动", "الحملات الإعلانية": "广告活动", "أطباء وصحة": "医生与健康", "محاماة وقانون": "律师与法律", "هندسة ومقاولات": "工程与承包", "متاجر": "商店", "مطاعم": "餐厅", "فنادق": "酒店", "سياحة وسفر": "旅游与旅行"});
I18N["ms"] = Object.assign(I18N["ms"] || {}, {"بانتظار عرض السعر": "Menunggu sebut harga", "عرض سعر من الإدارة": "Sebut harga daripada admin", "مقبول — بانتظار تأكيد الدفع": "Diterima — menunggu pengesahan bayaran", "مدفوع — مؤكد": "Dibayar — disahkan", "الحملة تعمل": "Kempen berjalan", "منتهية": "Tamat", "مرفوضة": "Ditolak", "أسبوع": "Seminggu", "١٠ أيام": "10 hari", "شهر": "Sebulan", "سنة": "Setahun", "حملاتك الإعلانية": "Kempen iklan anda", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Mohon kempen iklan — admin menghantar sebut harga untuk persetujuan anda sebelum diterbitkan.", "الميزانية التقريبية": "Anggaran bajet", "ملاحظات": "Nota", "أرسل طلب الحملة": "Hantar permohonan kempen", "وصل طلب الحملة للإدارة ✅": "Permohonan kempen sampai ke admin ✅", "عرض السعر": "Sebut harga", "قبول العرض": "Terima sebut harga", "رفض": "Tolak", "أرسل عرض السعر": "Hantar sebut harga", "أدخل المبلغ المقترح (SAR):": "Masukkan jumlah dicadangkan (SAR):", "تأكيد استلام المبلغ": "Sahkan jumlah diterima", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Pastikan jumlah benar-benar diterima — jangan bergantung pada gambar resit sahaja.", "بدء الحملة": "Mulakan kempen", "إنهاء الحملة": "Tamatkan kempen", "الحملات الإعلانية": "Kempen iklan", "أطباء وصحة": "Doktor & kesihatan", "محاماة وقانون": "Undang-undang", "هندسة ومقاولات": "Kejuruteraan & pembinaan", "متاجر": "Kedai", "مطاعم": "Restoran", "فنادق": "Hotel", "سياحة وسفر": "Pelancongan & perjalanan"});
I18N["id"] = Object.assign(I18N["id"] || {}, {"بانتظار عرض السعر": "Menunggu penawaran harga", "عرض سعر من الإدارة": "Penawaran harga dari admin", "مقبول — بانتظار تأكيد الدفع": "Diterima — menunggu konfirmasi pembayaran", "مدفوع — مؤكد": "Dibayar — dikonfirmasi", "الحملة تعمل": "Kampanye berjalan", "منتهية": "Berakhir", "مرفوضة": "Ditolak", "أسبوع": "Minggu", "١٠ أيام": "10 hari", "شهر": "Bulan", "سنة": "Tahun", "حملاتك الإعلانية": "Kampanye iklan Anda", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Ajukan kampanye iklan — admin mengirim penawaran harga untuk Anda setujui sebelum diterbitkan.", "الميزانية التقريبية": "Perkiraan anggaran", "ملاحظات": "Catatan", "أرسل طلب الحملة": "Kirim permintaan kampanye", "وصل طلب الحملة للإدارة ✅": "Permintaan kampanye sampai ke admin ✅", "عرض السعر": "Penawaran harga", "قبول العرض": "Terima penawaran", "رفض": "Tolak", "أرسل عرض السعر": "Kirim penawaran harga", "أدخل المبلغ المقترح (SAR):": "Masukkan jumlah yang diusulkan (SAR):", "تأكيد استلام المبلغ": "Konfirmasi jumlah diterima", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Pastikan jumlah benar-benar diterima — jangan hanya mengandalkan foto bukti.", "بدء الحملة": "Mulai kampanye", "إنهاء الحملة": "Akhiri kampanye", "الحملات الإعلانية": "Kampanye iklan", "أطباء وصحة": "Dokter & kesehatan", "محاماة وقانون": "Hukum & legal", "هندسة ومقاولات": "Teknik & konstruksi", "متاجر": "Toko", "مطاعم": "Restoran", "فنادق": "Hotel", "سياحة وسفر": "Wisata & perjalanan"});
I18N["hi"] = Object.assign(I18N["hi"] || {}, {"بانتظار عرض السعر": "मूल्य प्रस्ताव की प्रतीक्षा", "عرض سعر من الإدارة": "एडमिन का मूल्य प्रस्ताव", "مقبول — بانتظار تأكيد الدفع": "स्वीकृत — भुगतान पुष्टि बाकी", "مدفوع — مؤكد": "भुगतान — पुष्ट", "الحملة تعمل": "अभियान चल रहा है", "منتهية": "समाप्त", "مرفوضة": "अस्वीकृत", "أسبوع": "सप्ताह", "١٠ أيام": "10 दिन", "شهر": "महीना", "سنة": "वर्ष", "حملاتك الإعلانية": "आपके विज्ञापन अभियान", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "विज्ञापन अभियान का अनुरोध करें — एडमिन प्रकाशन से पहले मूल्य प्रस्ताव भेजेगा।", "الميزانية التقريبية": "अनुमानित बजट", "ملاحظات": "नोट्स", "أرسل طلب الحملة": "अभियान अनुरोध भेजें", "وصل طلب الحملة للإدارة ✅": "अभियान अनुरोध एडमिन को मिल गया ✅", "عرض السعر": "मूल्य प्रस्ताव", "قبول العرض": "प्रस्ताव स्वीकार करें", "رفض": "अस्वीकार करें", "أرسل عرض السعر": "मूल्य प्रस्ताव भेजें", "أدخل المبلغ المقترح (SAR):": "प्रस्तावित राशि दर्ज करें (SAR):", "تأكيد استلام المبلغ": "राशि प्राप्ति की पुष्टि करें", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "पक्का करें कि राशि वास्तव में पहुँची — केवल रसीद की तस्वीर पर भरोसा न करें।", "بدء الحملة": "अभियान शुरू करें", "إنهاء الحملة": "अभियान समाप्त करें", "الحملات الإعلانية": "विज्ञापन अभियान", "أطباء وصحة": "डॉक्टर और स्वास्थ्य", "محاماة وقانون": "वकालत और कानून", "هندسة ومقاولات": "इंजीनियरिंग और निर्माण", "متاجر": "दुकानें", "مطاعم": "रेस्तरां", "فنادق": "होटल", "سياحة وسفر": "पर्यटन और यात्रा"});
I18N["bn"] = Object.assign(I18N["bn"] || {}, {"بانتظار عرض السعر": "মূল্য প্রস্তাবের অপেক্ষায়", "عرض سعر من الإدارة": "অ্যাডমিনের মূল্য প্রস্তাব", "مقبول — بانتظار تأكيد الدفع": "গৃহীত — পেমেন্ট নিশ্চিতকরণ বাকি", "مدفوع — مؤكد": "পরিশোধিত — নিশ্চিত", "الحملة تعمل": "প্রচারণা চলছে", "منتهية": "সমাপ্ত", "مرفوضة": "প্রত্যাখ্যাত", "أسبوع": "সপ্তাহ", "١٠ أيام": "১০ দিন", "شهر": "মাস", "سنة": "বছর", "حملاتك الإعلانية": "আপনার বিজ্ঞাপন প্রচারণা", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "বিজ্ঞাপন প্রচারণার অনুরোধ করুন — প্রকাশের আগে অ্যাডমিন মূল্য প্রস্তাব পাঠাবেন।", "الميزانية التقريبية": "আনুমানিক বাজেট", "ملاحظات": "নোট", "أرسل طلب الحملة": "প্রচারণার অনুরোধ পাঠান", "وصل طلب الحملة للإدارة ✅": "প্রচারণার অনুরোধ অ্যাডমিনের কাছে পৌঁছেছে ✅", "عرض السعر": "মূল্য প্রস্তাব", "قبول العرض": "প্রস্তাব গ্রহণ করুন", "رفض": "প্রত্যাখ্যান", "أرسل عرض السعر": "মূল্য প্রস্তাব পাঠান", "أدخل المبلغ المقترح (SAR):": "প্রস্তাবিত পরিমাণ লিখুন (SAR):", "تأكيد استلام المبلغ": "অর্থ প্রাপ্তি নিশ্চিত করুন", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "নিশ্চিত করুন অর্থ সত্যিই এসেছে — শুধু রসিদের ছবিতে ভরসা করবেন না।", "بدء الحملة": "প্রচারণা শুরু করুন", "إنهاء الحملة": "প্রচারণা শেষ করুন", "الحملات الإعلانية": "বিজ্ঞাপন প্রচারণা", "أطباء وصحة": "ডাক্তার ও স্বাস্থ্য", "محاماة وقانون": "আইন ও আইনজীবী", "هندسة ومقاولات": "প্রকৌশল ও নির্মাণ", "متاجر": "দোকান", "مطاعم": "রেস্টুরেন্ট", "فنادق": "হোটেল", "سياحة وسفر": "পর্যটন ও ভ্রমণ"});
I18N["fa"] = Object.assign(I18N["fa"] || {}, {"بانتظار عرض السعر": "در انتظار پیشنهاد قیمت", "عرض سعر من الإدارة": "پیشنهاد قیمت از مدیریت", "مقبول — بانتظار تأكيد الدفع": "پذیرفته شده — در انتظار تأیید پرداخت", "مدفوع — مؤكد": "پرداخت شده — تأیید شده", "الحملة تعمل": "کمپین در حال اجراست", "منتهية": "پایان‌یافته", "مرفوضة": "رد شده", "أسبوع": "هفته", "١٠ أيام": "۱۰ روز", "شهر": "ماه", "سنة": "سال", "حملاتك الإعلانية": "کمپین‌های تبلیغاتی شما", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "درخواست کمپین تبلیغاتی بدهید — مدیریت پیش از انتشار، پیشنهاد قیمت برای پذیرش شما می‌فرستد.", "الميزانية التقريبية": "بودجه تقریبی", "ملاحظات": "یادداشت‌ها", "أرسل طلب الحملة": "ارسال درخواست کمپین", "وصل طلب الحملة للإدارة ✅": "درخواست کمپین به مدیریت رسید ✅", "عرض السعر": "پیشنهاد قیمت", "قبول العرض": "پذیرش پیشنهاد", "رفض": "رد کردن", "أرسل عرض السعر": "ارسال پیشنهاد قیمت", "أدخل المبلغ المقترح (SAR):": "مبلغ پیشنهادی را وارد کنید (SAR):", "تأكيد استلام المبلغ": "تأیید دریافت مبلغ", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "مطمئن شوید مبلغ واقعاً رسیده — فقط به تصویر رسید اعتماد نکنید.", "بدء الحملة": "شروع کمپین", "إنهاء الحملة": "پایان کمپین", "الحملات الإعلانية": "کمپین‌های تبلیغاتی", "أطباء وصحة": "پزشکان و سلامت", "محاماة وقانون": "وکالت و حقوق", "هندسة ومقاولات": "مهندسی و ساختمان", "متاجر": "فروشگاه‌ها", "مطاعم": "رستوران‌ها", "فنادق": "هتل‌ها", "سياحة وسفر": "گردشگری و سفر"});
I18N["ru"] = Object.assign(I18N["ru"] || {}, {"بانتظار عرض السعر": "Ожидание ценового предложения", "عرض سعر من الإدارة": "Ценовое предложение от админа", "مقبول — بانتظار تأكيد الدفع": "Принято — ожидание подтверждения оплаты", "مدفوع — مؤكد": "Оплачено — подтверждено", "الحملة تعمل": "Кампания активна", "منتهية": "Завершена", "مرفوضة": "Отклонена", "أسبوع": "Неделя", "١٠ أيام": "10 дней", "شهر": "Месяц", "سنة": "Год", "حملاتك الإعلانية": "Ваши рекламные кампании", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Запросите рекламную кампанию — админ отправит ценовое предложение, и публикация только после вашего согласия.", "الميزانية التقريبية": "Примерный бюджет", "ملاحظات": "Заметки", "أرسل طلب الحملة": "Отправить запрос кампании", "وصل طلب الحملة للإدارة ✅": "Запрос кампании отправлен админу ✅", "عرض السعر": "Ценовое предложение", "قبول العرض": "Принять предложение", "رفض": "Отклонить", "أرسل عرض السعر": "Отправить ценовое предложение", "أدخل المبلغ المقترح (SAR):": "Введите предлагаемую сумму (SAR):", "تأكيد استلام المبلغ": "Подтвердить получение суммы", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Убедитесь, что сумма действительно получена — не полагайтесь только на фото квитанции.", "بدء الحملة": "Запустить кампанию", "إنهاء الحملة": "Завершить кампанию", "الحملات الإعلانية": "Рекламные кампании", "أطباء وصحة": "Врачи и здоровье", "محاماة وقانون": "Юристы и право", "هندسة ومقاولات": "Инженерия и строительство", "متاجر": "Магазины", "مطاعم": "Рестораны", "فنادق": "Отели", "سياحة وسفر": "Туризм и путешествия"});
I18N["de"] = Object.assign(I18N["de"] || {}, {"بانتظار عرض السعر": "Warten auf Preisangebot", "عرض سعر من الإدارة": "Preisangebot vom Admin", "مقبول — بانتظار تأكيد الدفع": "Angenommen — Zahlungsbestätigung ausstehend", "مدفوع — مؤكد": "Bezahlt — bestätigt", "الحملة تعمل": "Kampagne läuft", "منتهية": "Beendet", "مرفوضة": "Abgelehnt", "أسبوع": "Woche", "١٠ أيام": "10 Tage", "شهر": "Monat", "سنة": "Jahr", "حملاتك الإعلانية": "Ihre Werbekampagnen", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Werbekampagne anfragen — der Admin sendet ein Preisangebot; erst nach Ihrer Annahme wird veröffentlicht.", "الميزانية التقريبية": "Ungefähres Budget", "ملاحظات": "Notizen", "أرسل طلب الحملة": "Kampagnenanfrage senden", "وصل طلب الحملة للإدارة ✅": "Kampagnenanfrage beim Admin eingegangen ✅", "عرض السعر": "Preisangebot", "قبول العرض": "Angebot annehmen", "رفض": "Ablehnen", "أرسل عرض السعر": "Preisangebot senden", "أدخل المبلغ المقترح (SAR):": "Vorgeschlagenen Betrag eingeben (SAR):", "تأكيد استلام المبلغ": "Zahlungseingang bestätigen", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Vergewissern Sie sich, dass der Betrag wirklich eingegangen ist — verlassen Sie sich nie auf ein Belegfoto.", "بدء الحملة": "Kampagne starten", "إنهاء الحملة": "Kampagne beenden", "الحملات الإعلانية": "Werbekampagnen", "أطباء وصحة": "Ärzte & Gesundheit", "محاماة وقانون": "Recht & Anwälte", "هندسة ومقاولات": "Ingenieurwesen & Bau", "متاجر": "Geschäfte", "مطاعم": "Restaurants", "فنادق": "Hotels", "سياحة وسفر": "Tourismus & Reisen"});
I18N["pt"] = Object.assign(I18N["pt"] || {}, {"بانتظار عرض السعر": "Aguardando proposta de preço", "عرض سعر من الإدارة": "Proposta de preço do admin", "مقبول — بانتظار تأكيد الدفع": "Aceite — aguardando confirmação de pagamento", "مدفوع — مؤكد": "Pago — confirmado", "الحملة تعمل": "Campanha ativa", "منتهية": "Encerrada", "مرفوضة": "Recusada", "أسبوع": "Semana", "١٠ أيام": "10 dias", "شهر": "Mês", "سنة": "Ano", "حملاتك الإعلانية": "Suas campanhas publicitárias", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Solicite uma campanha — o admin envia uma proposta de preço para sua aceitação antes de publicar.", "الميزانية التقريبية": "Orçamento aprox.", "ملاحظات": "Notas", "أرسل طلب الحملة": "Enviar pedido de campanha", "وصل طلب الحملة للإدارة ✅": "Pedido de campanha enviado ao admin ✅", "عرض السعر": "Proposta de preço", "قبول العرض": "Aceitar proposta", "رفض": "Recusar", "أرسل عرض السعر": "Enviar proposta de preço", "أدخل المبلغ المقترح (SAR):": "Insira o valor proposto (SAR):", "تأكيد استلام المبلغ": "Confirmar valor recebido", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Confirme que o valor realmente chegou — nunca confie apenas na imagem do recibo.", "بدء الحملة": "Iniciar campanha", "إنهاء الحملة": "Encerrar campanha", "الحملات الإعلانية": "Campanhas publicitárias", "أطباء وصحة": "Médicos e saúde", "محاماة وقانون": "Advocacia e jurídico", "هندسة ومقاولات": "Engenharia e construção", "متاجر": "Lojas", "مطاعم": "Restaurantes", "فنادق": "Hotéis", "سياحة وسفر": "Turismo e viagens"});
I18N["it"] = Object.assign(I18N["it"] || {}, {"بانتظار عرض السعر": "In attesa di preventivo", "عرض سعر من الإدارة": "Preventivo dall'admin", "مقبول — بانتظار تأكيد الدفع": "Accettata — in attesa di conferma pagamento", "مدفوع — مؤكد": "Pagata — confermata", "الحملة تعمل": "Campagna attiva", "منتهية": "Terminata", "مرفوضة": "Rifiutata", "أسبوع": "Settimana", "١٠ أيام": "10 giorni", "شهر": "Mese", "سنة": "Anno", "حملاتك الإعلانية": "Le tue campagne pubblicitarie", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Richiedi una campagna — l'admin invia un preventivo da accettare prima di qualsiasi pubblicazione.", "الميزانية التقريبية": "Budget indicativo", "ملاحظات": "Note", "أرسل طلب الحملة": "Invia richiesta campagna", "وصل طلب الحملة للإدارة ✅": "Richiesta campagna inviata all'admin ✅", "عرض السعر": "Preventivo", "قبول العرض": "Accetta preventivo", "رفض": "Rifiuta", "أرسل عرض السعر": "Invia preventivo", "أدخل المبلغ المقترح (SAR):": "Inserisci l'importo proposto (SAR):", "تأكيد استلام المبلغ": "Conferma importo ricevuto", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Verifica che l'importo sia davvero arrivato — non affidarti mai alla sola immagine della ricevuta.", "بدء الحملة": "Avvia campagna", "إنهاء الحملة": "Termina campagna", "الحملات الإعلانية": "Campagne pubblicitarie", "أطباء وصحة": "Medici e salute", "محاماة وقانون": "Diritto e legale", "هندسة ومقاولات": "Ingegneria e costruzioni", "متاجر": "Negozi", "مطاعم": "Ristoranti", "فنادق": "Hotel", "سياحة وسفر": "Turismo e viaggi"});
I18N["sw"] = Object.assign(I18N["sw"] || {}, {"بانتظار عرض السعر": "Inasubiri pendekezo la bei", "عرض سعر من الإدارة": "Pendekezo la bei kutoka kwa admin", "مقبول — بانتظار تأكيد الدفع": "Imekubaliwa — inasubiri uthibitisho wa malipo", "مدفوع — مؤكد": "Imelipwa — imethibitishwa", "الحملة تعمل": "Kampeni inaendelea", "منتهية": "Imekwisha", "مرفوضة": "Imekataliwa", "أسبوع": "Wiki", "١٠ أيام": "Siku 10", "شهر": "Mwezi", "سنة": "Mwaka", "حملاتك الإعلانية": "Kampeni zako za matangazo", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Omba kampeni ya matangazo — admin atatuma pendekezo la bei ukubali kabla ya kuchapishwa.", "الميزانية التقريبية": "Bajeti ya makadirio", "ملاحظات": "Maelezo", "أرسل طلب الحملة": "Tuma ombi la kampeni", "وصل طلب الحملة للإدارة ✅": "Ombi la kampeni limewasili kwa admin ✅", "عرض السعر": "Pendekezo la bei", "قبول العرض": "Kubali pendekezo", "رفض": "Kataa", "أرسل عرض السعر": "Tuma pendekezo la bei", "أدخل المبلغ المقترح (SAR):": "Weka kiasi kinachopendekezwa (SAR):", "تأكيد استلام المبلغ": "Thibitisha kiasi kimepokelewa", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Hakikisha kiasi kimefika kweli — usitegemee picha ya risiti pekee.", "بدء الحملة": "Anza kampeni", "إنهاء الحملة": "Maliza kampeni", "الحملات الإعلانية": "Kampeni za matangazo", "أطباء وصحة": "Madaktari na afya", "محاماة وقانون": "Sheria na kisheria", "هندسة ومقاولات": "Uhandisi na ujenzi", "متاجر": "Maduka", "مطاعم": "Migahawa", "فنادق": "Hoteli", "سياحة وسفر": "Utalii na safari"});
I18N["ha"] = Object.assign(I18N["ha"] || {}, {"بانتظار عرض السعر": "Ana jiran tayin farashi", "عرض سعر من الإدارة": "Tayin farashi daga admin", "مقبول — بانتظار تأكيد الدفع": "An karɓa — ana jiran tabbacin biya", "مدفوع — مؤكد": "An biya — an tabbatar", "الحملة تعمل": "Kamfe yana gudana", "منتهية": "Ya ƙare", "مرفوضة": "An ƙi", "أسبوع": "Mako", "١٠ أيام": "Kwanaki 10", "شهر": "Wata", "سنة": "Shekara", "حملاتك الإعلانية": "Kamfen talla naka", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "Nemi kamfen talla — admin zai aiko tayin farashi ka amince kafin a wallafa.", "الميزانية التقريبية": "Kasafin kuɗi", "ملاحظات": "Bayanai", "أرسل طلب الحملة": "Aika buƙatar kamfe", "وصل طلب الحملة للإدارة ✅": "Buƙatar kamfe ta isa admin ✅", "عرض السعر": "Tayin farashi", "قبول العرض": "Karɓi tayi", "رفض": "Ƙi", "أرسل عرض السعر": "Aika tayin farashi", "أدخل المبلغ المقترح (SAR):": "Shigar da adadin da aka ba da shawara (SAR):", "تأكيد استلام المبلغ": "Tabbatar da karɓar kuɗi", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "Tabbatar kuɗin ya isa da gaske — kada ka dogara kan hoton rasit kawai.", "بدء الحملة": "Fara kamfe", "إنهاء الحملة": "Ƙare kamfe", "الحملات الإعلانية": "Kamfen talla", "أطباء وصحة": "Likitoci da lafiya", "محاماة وقانون": "Doka da lauyoyi", "هندسة ومقاولات": "Injiniya da gine-gine", "متاجر": "Shaguna", "مطاعم": "Masauyin abinci", "فنادق": "Oteli", "سياحة وسفر": "Yawon buɗe ido da tafiya"});
I18N["ja"] = Object.assign(I18N["ja"] || {}, {"بانتظار عرض السعر": "見積もり待ち", "عرض سعر من الإدارة": "管理者からの見積もり", "مقبول — بانتظار تأكيد الدفع": "承諾済み — 支払い確認待ち", "مدفوع — مؤكد": "支払い済み — 確認済み", "الحملة تعمل": "キャンペーン実施中", "منتهية": "終了", "مرفوضة": "辞退", "أسبوع": "1週間", "١٠ أيام": "10日間", "شهر": "1か月", "سنة": "1年", "حملاتك الإعلانية": "広告キャンペーン", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "広告キャンペーンを申請 — 公開前に管理者が見積もりを送り、承諾後に公開されます。", "الميزانية التقريبية": "予算（目安）", "ملاحظات": "メモ", "أرسل طلب الحملة": "キャンペーン申請を送信", "وصل طلب الحملة للإدارة ✅": "キャンペーン申請が管理者に届きました ✅", "عرض السعر": "見積もり", "قبول العرض": "見積もりを承諾", "رفض": "辞退", "أرسل عرض السعر": "見積もりを送信", "أدخل المبلغ المقترح (SAR):": "提案金額を入力 (SAR):", "تأكيد استلام المبلغ": "入金確認", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "実際に入金されたことを確認してください — 領収書の画像だけに頼らないでください。", "بدء الحملة": "キャンペーン開始", "إنهاء الحملة": "キャンペーン終了", "الحملات الإعلانية": "広告キャンペーン", "أطباء وصحة": "医師・健康", "محاماة وقانون": "法律・弁護士", "هندسة ومقاولات": "建築・エンジニアリング", "متاجر": "ショップ", "مطاعم": "レストラン", "فنادق": "ホテル", "سياحة وسفر": "観光・旅行"});
I18N["ko"] = Object.assign(I18N["ko"] || {}, {"بانتظار عرض السعر": "견적 대기 중", "عرض سعر من الإدارة": "관리자 견적", "مقبول — بانتظار تأكيد الدفع": "수락됨 — 결제 확인 대기", "مدفوع — مؤكد": "결제됨 — 확인됨", "الحملة تعمل": "캠페인 진행 중", "منتهية": "종료됨", "مرفوضة": "거절됨", "أسبوع": "1주일", "١٠ أيام": "10일", "شهر": "1개월", "سنة": "1년", "حملاتك الإعلانية": "내 광고 캠페인", "اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.": "광고 캠페인을 요청하세요 — 게시 전 관리자가 견적을 보내고 수락 후 진행됩니다.", "الميزانية التقريبية": "대략적인 예산", "ملاحظات": "메모", "أرسل طلب الحملة": "캠페인 요청 보내기", "وصل طلب الحملة للإدارة ✅": "캠페인 요청이 관리자에게 전달되었습니다 ✅", "عرض السعر": "견적", "قبول العرض": "견적 수락", "رفض": "거절", "أرسل عرض السعر": "견적 보내기", "أدخل المبلغ المقترح (SAR):": "제안 금액 입력 (SAR):", "تأكيد استلام المبلغ": "금액 수령 확인", "تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها.": "금액이 실제로 도착했는지 확인하세요 — 영수증 이미지만 믿지 마세요.", "بدء الحملة": "캠페인 시작", "إنهاء الحملة": "캠페인 종료", "الحملات الإعلانية": "광고 캠페인", "أطباء وصحة": "의사 및 건강", "محاماة وقانون": "법률 및 변호사", "هندسة ومقاولات": "엔지니어링 및 시공", "متاجر": "상점", "مطاعم": "레스토랑", "فنادق": "호텔", "سياحة وسفر": "관광 및 여행"});
I18N["en"] = Object.assign(I18N["en"] || {}, {"قناة ميوزك سوتاموتشي": "Sotamochi Music", "رسائلي": "My messages", "رجوع": "Back", "اكتب رسالة...": "Type a message...", "إرسال": "Send", "لا رسائل بعد — راسل شريكاً من ملفه.": "No messages yet — message a partner from their profile.", "ابدأ المحادثة 👋": "Start the conversation 👋", "مراسلة": "Message", "تعديل ملفي التجاري": "Edit my business profile", "نبذة عنك وعن عملك": "About you and your work", "ساعات العمل": "Working hours", "الخدمات والأسعار": "Services & prices", "أضف خدمة": "Add a service", "صور الأعمال": "Work photos", "حفظ الملف": "Save profile", "تم حفظ ملفك ✅": "Profile saved ✅", "التقييمات": "Reviews", "اكتب تعليقاً عن الطلب": "Write a comment about the order", "اختياري": "optional", "الخدمة": "Service", "السعر": "Price", "مسح الصور": "Clear photos", "الملف": "Profile", "أحدث المنشورات": "Latest posts", "عضو": "Member"});
I18N["en"] = Object.assign(I18N["en"] || {}, {"أخرى / أي مهنة": "Other / any profession", "على سبيل المثال فقط — أي مهنة أو نشاط أو خبرة تسجّل عندنا.": "Examples only — any profession, activity or experience can register.", "أي خبرة أو معلومة عندك، إحنا نوصّلك للناس.": "Any experience or knowledge you have, we connect you to people.", "على سبيل المثال: طبيب، محامٍ، مهندس، حرفي، متجر، مطعم، فندق، سياحة… وأي مهنة أخرى.": "For example: doctor, lawyer, engineer, craftsman, shop, restaurant, hotel, tourism… and any other profession."});
I18N["en"] = Object.assign(I18N["en"] || {}, {"شركة": "Company", "مصنع": "Factory", "مؤسسة أو منشأة": "Institution or establishment", "خدمة": "Platform", "أخرى / أي نوع": "Other / any type", "كل الأنواع مرحّب بها — القائمة أمثلة فقط.": "All types are welcome — the list is examples only."});
I18N["en"] = Object.assign(I18N["en"] || {}, {"بانتظار تأكيد الإدارة": "Awaiting commission confirmation", "تأكيد الصفقة": "Confirm commission received", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Direct payment between the parties — the platform never holds client money; it collects its commission from the partner only."});
I18N["fr"] = Object.assign(I18N["fr"] || {}, {"بانتظار تأكيد الإدارة": "Attente confirmation de la commission", "تأكيد الصفقة": "Confirmer réception de la commission", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Paiement direct entre les parties — la plateforme ne touche jamais l'argent des clients; elle perçoit sa commission auprès du partenaire."});
I18N["es"] = Object.assign(I18N["es"] || {}, {"بانتظار تأكيد الإدارة": "Esperando confirmación de la comisión", "تأكيد الصفقة": "Confirmar comisión recibida", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Pago directo entre las partes — la plataforma nunca toca el dinero del cliente; cobra su comisión al socio."});
I18N["tr"] = Object.assign(I18N["tr"] || {}, {"بانتظار تأكيد الإدارة": "Komisyon onayı bekleniyor", "تأكيد الصفقة": "Komisyon alındı onayı", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Ödeme taraflar arasında doğrudan yapılır — platform müşteri parasına dokunmaz; komisyonunu iş ortağından tahsil eder."});
I18N["ur"] = Object.assign(I18N["ur"] || {}, {"بانتظار تأكيد الإدارة": "کمیشن کی تصدیق باقی", "تأكيد الصفقة": "کمیشن موصولی کی تصدیق", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "ادائیگی براہ راست فریقین کے درمیان — پلیٹ فارم کلائنٹ کی رقم کو نہیں چھوتا؛ کمیشن صرف پارٹنر سے وصول کرتا ہے۔"});
I18N["zh"] = Object.assign(I18N["zh"] || {}, {"بانتظار تأكيد الإدارة": "等待佣金确认", "تأكيد الصفقة": "确认已收佣金", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "双方直接付款 — 平台不经手客户资金，仅向合作伙伴收取佣金。"});
I18N["ms"] = Object.assign(I18N["ms"] || {}, {"بانتظار تأكيد الإدارة": "Menunggu pengesahan komisen", "تأكيد الصفقة": "Sahkan komisen diterima", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Bayaran terus antara kedua pihak — platform tidak menyentuh wang pelanggan; komisen dikutip daripada rakan kongsi sahaja."});
I18N["id"] = Object.assign(I18N["id"] || {}, {"بانتظار تأكيد الإدارة": "Menunggu konfirmasi komisi", "تأكيد الصفقة": "Konfirmasi komisi diterima", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Pembayaran langsung antara kedua pihak — platform tidak memegang uang klien; komisi hanya dipungut dari mitra."});
I18N["hi"] = Object.assign(I18N["hi"] || {}, {"بانتظار تأكيد الإدارة": "कमीशन पुष्टि बाकी", "تأكيد الصفقة": "कमीशन प्राप्ति की पुष्टि", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "भुगतान सीधे दोनों पक्षों के बीच — प्लेटफ़ॉर्म ग्राहक के पैसे को नहीं छूता; कमीशन केवल पार्टनर से लिया जाता है।"});
I18N["bn"] = Object.assign(I18N["bn"] || {}, {"بانتظار تأكيد الإدارة": "কমিশন নিশ্চিতকরণ বাকি", "تأكيد الصفقة": "কমিশন প্রাপ্তি নিশ্চিত করুন", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "পেমেন্ট সরাসরি উভয় পক্ষের মধ্যে — প্ল্যাটফর্ম গ্রাহকের অর্থ স্পর্শ করে না; কমিশন শুধু পার্টনারের কাছ থেকে নেওয়া হয়।"});
I18N["fa"] = Object.assign(I18N["fa"] || {}, {"بانتظار تأكيد الإدارة": "در انتظار تأیید کمیسیون", "تأكيد الصفقة": "تأیید دریافت کمیسیون", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "پرداخت مستقیم بین دو طرف انجام می‌شود — پلتفرم هرگز به پول مشتری دست نمی‌زند و کمیسیون را فقط از شریک دریافت می‌کند."});
I18N["ru"] = Object.assign(I18N["ru"] || {}, {"بانتظار تأكيد الإدارة": "Ожидание подтверждения комиссии", "تأكيد الصفقة": "Подтвердить получение комиссии", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Оплата напрямую между сторонами — платформа не касается денег клиентов; комиссию она получает только от партнёра."});
I18N["de"] = Object.assign(I18N["de"] || {}, {"بانتظار تأكيد الإدارة": "Provisionsbestätigung ausstehend", "تأكيد الصفقة": "Provisionseingang bestätigen", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Direktzahlung zwischen den Parteien — die Plattform berührt kein Kundengeld; sie erhebt ihre Provision nur vom Partner."});
I18N["pt"] = Object.assign(I18N["pt"] || {}, {"بانتظار تأكيد الإدارة": "Aguardando confirmação da comissão", "تأكيد الصفقة": "Confirmar recebimento da comissão", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Pagamento direto entre as partes — a plataforma nunca toca no dinheiro do cliente; cobra sua comissão apenas do parceiro."});
I18N["it"] = Object.assign(I18N["it"] || {}, {"بانتظار تأكيد الإدارة": "In attesa di conferma commissione", "تأكيد الصفقة": "Conferma ricezione commissione", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Pagamento diretto tra le parti — la piattaforma non tocca mai i soldi del cliente; riscuote la commissione solo dal partner."});
I18N["sw"] = Object.assign(I18N["sw"] || {}, {"بانتظار تأكيد الإدارة": "Subiri uthibitisho wa kamisheni", "تأكيد الصفقة": "Thibitisha kamisheni imefika", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Malipo ni moja kwa moja kati ya pande — jukwaa halishiki pesa za mteja; hupokea kamisheni kutoka kwa mshirika pekee."});
I18N["ha"] = Object.assign(I18N["ha"] || {}, {"بانتظار تأكيد الإدارة": "Jiran tabbataccen komishin", "تأكيد الصفقة": "Tabbatar da karɓar komishin", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "Biya kai tsaye tsakanin bangarorin — dandalin bai taɓa kuɗin abokin ciniki ba; ana karɓar komishin daga abokin kasuwanci kawai."});
I18N["ja"] = Object.assign(I18N["ja"] || {}, {"بانتظار تأكيد الإدارة": "手数料確認待ち", "تأكيد الصفقة": "手数料入金を確認", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "支払いは当事者間で直接行われます — プラットフォームは顧客の資金に触れず、手数料はパートナーからのみ徴収します。"});
I18N["ko"] = Object.assign(I18N["ko"] || {}, {"بانتظار تأكيد الإدارة": "수수료 확인 대기", "تأكيد الصفقة": "수수료 입금 확인", "الدفع مباشر بين الطرفين — الخدمة لا تمس الأموال": "대금은 당사자 간 직접 지급됩니다 — 플랫폼은 고객 자금을 보유하지 않으며 수수료는 파트너에게만 청구합니다."});
I18N["en"]["إلغاء"] = "Cancel";
I18N["fr"]["إلغاء"] = "Annuler";
I18N["es"]["إلغاء"] = "Cancelar";
I18N["tr"]["إلغاء"] = "İptal et";
I18N["ur"]["إلغاء"] = "منسوخ کریں";
I18N["zh"]["إلغاء"] = "取消";
I18N["ms"]["إلغاء"] = "Batal";
I18N["id"]["إلغاء"] = "Batalkan";
I18N["hi"]["إلغاء"] = "रद्द करें";
I18N["bn"]["إلغاء"] = "বাতিল";
I18N["fa"]["إلغاء"] = "لغو";
I18N["ru"]["إلغاء"] = "Отмена";
I18N["de"]["إلغاء"] = "Stornieren";
I18N["pt"]["إلغاء"] = "Cancelar";
I18N["it"]["إلغاء"] = "Annulla";
I18N["sw"]["إلغاء"] = "Ghairi";
I18N["ha"]["إلغاء"] = "Soke";
I18N["ja"]["إلغاء"] = "キャンセル";
I18N["ko"]["إلغاء"] = "취소";
const PUB_KEYS = ["name","joinedAt","ratingAvg","ratingCount","completedOrders","activeOrders","pageOn","pageBio","pageLive","pageVideos","pageHidden","role","partnerPolicy"];
async function mirrorPublic(uid, d){ try{ const o = {}; PUB_KEYS.forEach(k => { if (d[k] !== undefined) o[k] = (k==="name") ? String(d[k]||"").slice(0,80) : d[k]; }); if (d.partner && typeof d.partner === "object") o.partnerPolicy = { returnPolicy: String(d.partner.returnPolicy||"").slice(0,400), deliveryPolicy: String(d.partner.deliveryPolicy||"").slice(0,400) }; if (!Object.keys(o).length) return; await setDoc(doc(db,"publicMembers",uid), o, { merge:true }); }catch(e){} }
async function pubUser(uid){ try{ const p = await getDoc(doc(db,"publicMembers",uid)); if (p.exists()){ const x = p.data(); if (x.partnerPolicy && !x.partner) x.partner = x.partnerPolicy; return x; } }catch(e){} try{ if (!(typeof isOwner === "function" && me && isOwner(me)) && !(auth.currentUser && auth.currentUser.uid === uid)) return {}; return (await getDoc(doc(db,"users",uid))).data() || {}; }catch(e){ return {}; } }
const QC = { get(k, ttl){ try{ const o = JSON.parse(localStorage.getItem("qc-"+k)||"null"); if (o && Date.now()-o.t < ttl) return o.v; }catch(e){} return null; }, stale(k){ try{ const o = JSON.parse(localStorage.getItem("qc-"+k)||"null"); return o ? o.v : null; }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem("qc-"+k, JSON.stringify({t:Date.now(), v})); }catch(e){} } };
let __cfgSnap = null; const __cfgCbs = [];
function cfgLive(cb, ecb){ __cfgCbs.push(cb); if (__cfgSnap){ try{ cb(__cfgSnap); }catch(e){} return; } if (__cfgCbs.length === 1){ onSnapshot(doc(db,"config","live"), sn => { __cfgSnap = sn; __cfgCbs.slice().forEach(f => { try{ f(sn); }catch(e){} }); }, err => { try{ if (ecb) ecb(err); }catch(e){} }); } }
let __pubP = null, __pubAt = 0, __feedP = null, __feedAt = 0;
function pubData(force){ if (!force && __pubP && Date.now()-__pubAt < 120000) return __pubP; __pubAt = Date.now(); __pubP = fetch("/data/pub.json?b="+Math.floor(Date.now()/300000)).then(r => r.ok ? r.json() : null).catch(() => null); return __pubP; }
function feedData(force){ if (!force && __feedP && Date.now()-__feedAt < 60000) return __feedP; __feedAt = Date.now(); __feedP = fetch("/data/feed.json?b="+Math.floor(Date.now()/120000)).then(r => r.ok ? r.json() : null).catch(() => null); return __feedP; }
async function membersCount(force){
  if (force){ return (await getCountFromServer(collection(db,"publicMembers"))).data().count; }
  const j = await pubData(); if (j && j.members > 0) return j.members; throw new Error("nodata");
}
async function newestMembers(k){
  const mk = rows => ({ docs: rows.map(r => ({ data: () => ({ name: r.name, joinedAt: r.j ? { seconds: r.j, toDate: () => new Date(r.j*1000) } : null }) })) });
  const j = await pubData(); if (j && Array.isArray(j.newest) && j.newest.length) return mk(j.newest.slice(0,k)); throw new Error("nodata");
}
function t(s){ if (LANG === "ar") return s; return (I18N[LANG] && I18N[LANG][s]) || (I18N.en && I18N.en[s]) || s; }
if(window.__I18N_EXTRA){for(var xl in window.__I18N_EXTRA){I18N[xl]=Object.assign(I18N[xl]||{},window.__I18N_EXTRA[xl])}}window.__I18N = I18N; window.__setAppLang = function(l){ if (!__ownLangs[l] && l !== "ar") l = "ar"; if (LANGS[l]){ LANG = l; try{ localStorage.setItem("orb-lang", l); }catch(e){} applyLang(); const ls = document.getElementById("langSel"); if (ls) ls.value = l; } };
function convPrice(amount, fromCur){
  const usd = amount / (RATES[fromCur] || 1);
  return usd * (RATES[CUR] || 1);
}
function fmtPrice(v){
  const d = v >= 100 ? 0 : 2;
  return v.toLocaleString(LANG === "ar" ? "ar" : "en", { maximumFractionDigits: d }) + " " + CUR;
}
function applyLang(){
  document.documentElement.lang = LANG; try{const hv=views.apps; if(hv&&hv.dataset.loaded){delete hv.dataset.loaded; if(!hv.classList.contains("hidden")) renderHub();}}catch(e){}
  document.documentElement.dir = RTL_LANGS.has(LANG) ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  if (typeof renderSections === "function") renderSections();
  renderFeed();
  renderPubStats();
  if (typeof applyBrand === "function") applyBrand();
}

const ICO={"music": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>", "person": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 4-7 8-7s8 3 8 7\"/></svg>", "factory": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M3 21V9l6 4V9l6 4V4h6v17z\"/></svg>", "truck": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M1 6h13v10H1zM14 10h4l3 3v3h-7\"/><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/></svg>", "leaf": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 21V8M12 8c-3 0-5-2-5-5 3 0 5 2 5 5zM12 8c3 0 5-2 5-5-3 0-5 2-5 5zM12 14c-3 0-5-2-5-5M12 14c3 0 5-2 5-5\"/></svg>", "tools": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M14.7 6.3a4 4 0 0 0 5 5L10 21a2 2 0 0 1-3-3z\"/></svg>", "cap": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5\"/></svg>", "diamond": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 2l10 10-10 10L2 12z\"/></svg>", "case": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V4h6v3M3 13h18\"/></svg>", "cross": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M9 3h6v6h6v6h-6v6H9v-6H3V9h6z\"/></svg>", "scale": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z\"/></svg>", "tri": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M3 21L21 3v18z\"/></svg>", "bag": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 13H6zM9 8a3 3 0 0 1 6 0\"/></svg>", "fork": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M6 3v8M9 3v8M6 7h3M7.5 11v10M17 3c-2 2-2 6 0 8v10\"/></svg>", "bed": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3H9v6\"/></svg>", "plane": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M21 16l-8-5V4a1.5 1.5 0 0 0-3 0v7l-8 5v2l8-2v4l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4l8 2z\"/></svg>", "plus": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>", "chat": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M4 4h16v12H8l-4 4z\"/></svg>", "tag": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M3 12V3h9l9 9-9 9z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/></svg>", "ask": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.1\"/></svg>", "bell": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4\"/></svg>", "people": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 5\"/></svg>", "mega": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M3 11v3h4l8 4V7L7 11zM18 9a4 4 0 0 1 0 6\"/></svg>", "down": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 3v12M7 10l5 5 5-5M4 21h16\"/></svg>", "shield": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z\"/></svg>", "money": "<svg class=\"ei\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v10M9 10c0-2 6-2 6 0s-6 2-6 4 6 2 6 0\"/></svg>"};
const KINDS = { post:{t:"منشور", c:"kind-post", ic:ICO.chat}, offer:{t:"عرض", c:"kind-offer", ic:ICO.tag}, request:{t:"طلب", c:"kind-request", ic:ICO.ask} };
const SECTIONS = [
  ["music",ICO.music,"قناة ميوزك سوتاموتشي"],
  ["individuals",ICO.person,"تجزئة وأفراد"],["business",ICO.factory,"مصانع وشركات"],["shipping",ICO.truck,"نقل وشحن"],
  ["food",ICO.leaf,"زراعة وغذاء"],["services",ICO.tools,"خدمات وحرف"],["edu",ICO.cap,"تعلّم وتدريب"],["deals",ICO.diamond,"الطلبات والصفقات"],["opportunities",ICO.case,"فرص العمل"],
  ["health",ICO.cross,"أطباء وصحة"],["legal",ICO.scale,"محاماة وقانون"],["engineering",ICO.tri,"هندسة ومقاولات"],
  ["shops",ICO.bag,"متاجر"],["restaurants",ICO.fork,"مطاعم"],["hotels",ICO.bed,"فنادق"],["tourism",ICO.plane,"سياحة وسفر"],["other",ICO.plus,"أخرى / أي مهنة"]
];
const COUNTRIES = {
  "السعودية": { flag:"🇸🇦", regions:["الرياض","مكة المكرمة","المدينة المنورة","المنطقة الشرقية","عسير","تبوك","القصيم","حائل","جازان","نجران","الباحة","الجوف","الحدود الشمالية"] },
  "مصر": { flag:"🇪🇬", regions:["القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","الغربية","المنوفية","القليوبية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء","الوادي الجديد"] },
  "الإمارات": { flag:"🇦🇪", regions:["أبوظبي","دبي","الشارقة","عجمان","أم القيوين","رأس الخيمة","الفجيرة"] },
  "الكويت": { flag:"🇰🇼", regions:["العاصمة","حولي","الفروانية","الأحمدي","الجهراء","مبارك الكبير"] },
  "الأردن": { flag:"🇯🇴", regions:["عمّان","إربد","الزرقاء","البلقاء","الكرك","معان","العقبة","المفرق","جرش","عجلون","مادبا","الطفيلة"] },
  "قطر": { flag:"🇶🇦", regions:["الدوحة","الريان","الوكرة","الخور","الشمال","الضعاين","أم صلال"] },
  "البحرين": { flag:"🇧🇭", regions:["العاصمة","المحرق","الشمالية","الجنوبية"] },
  "عُمان": { flag:"🇴🇲", regions:["مسقط","ظفار","الباطنة","الداخلية","الظاهرة","الشرقية","الوسطى"] },
  "العراق": { flag:"🇮🇶", regions:["بغداد","البصرة","نينوى","أربيل","كربلاء","النجف","ذي قار","ديالى","الأنبار"] },
  "المغرب": { flag:"🇲🇦", regions:["الدار البيضاء","الرباط","فاس","مراكش","طنجة","أكادير"] },
  "الجزائر": { flag:"🇩🇿", regions:["الجزائر","وهران","قسنطينة","عنابة","سطيف","البليدة"] },
  "دولة أخرى": { flag:"🌍", regions:[] }
};
const COUNTRY_CHIPS = ["الكل","السعودية","مصر","الإمارات","الكويت","🌍 العالم"];

// ---------- state ----------
let me = null, meProfile = null, curSection = "all", curCountry = "الكل", curRegion = "", posts = [], myLikes = new Set();
let attachedImage = null; // data URL (compressed)

// ---------- brand (single source of truth: BRAND above) ----------
function applyBrand(){
  BRAND = LANG === "ar" ? BRAND_AR : BRAND_LAT;
  const SEO = {"ar": ["سوتاموتشي", "سوتاموتشي: عالمك الصغير. ابحث وافتح المجلة وسوتا دور والألعاب والراديو من مكان واحد."], "en": ["Sotamochi | Your Small World", "Sotamochi is a community with games, listings, live streams and digital products in one place."], "fr": ["Sotamochi | Ton petit monde", "Sotamochi réunit jeux, annonces, direct et produits numériques en un seul lieu."], "de": ["Sotamochi | Deine kleine Welt", "Sotamochi vereint Spiele, Anzeigen, Livestreams und digitale Produkte an einem Ort."], "tr": ["Sotamochi | Küçük Dünyan", "Sotamochi; oyunlar, ilanlar, canlı yayın ve dijital ürünleri tek yerde toplar."], "es": ["Sotamochi | Tu pequeño mundo", "Sotamochi reúne juegos, anuncios, directos y productos digitales en un solo lugar."], "ru": ["Sotamochi | Твой маленький мир", "Sotamochi: игры, объявления, прямые эфиры и цифровые продукты в одном месте."], "hi": ["Sotamochi | तुम्हारी छोटी दुनिया", "Sotamochi में गेम, लिस्टिंग, लाइव और डिजिटल उत्पाद एक जगह हैं।"], "zh": ["Sotamochi | 你的小世界", "Sotamochi 把游戏、信息发布、直播和数字产品放在一处。"], "ja": ["Sotamochi | あなたの小さな世界", "Sotamochi はゲーム、掲示、ライブ配信、デジタル商品を一か所に集めています。"], "ko": ["Sotamochi | 당신의 작은 세상", "Sotamochi는 게임, 게시, 라이브, 디지털 상품을 한곳에 모았습니다."]};
  const SL = (window.__smLang && window.__smLang()) || LANG;
  const sp = SEO[SL];
  document.title = sp ? sp[0] : `${BRAND} | مجتمعك وبثّك المباشر`;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.content = sp ? sp[1] : `${BRAND} - مجتمعك، عالمك، بثّك. عروض وطلبات وبث مباشر.`;
  [1200, 3500, 7000].forEach(ms => setTimeout(() => { const sp2 = SEO[(window.__smLang && window.__smLang()) || LANG]; if (sp2){ document.title = sp2[0]; const m2 = document.querySelector('meta[name="description"]'); if (m2) m2.content = sp2[1]; } }, ms));
  $$("[data-brand]").forEach(el => { el.textContent = BRAND; });
  // rename safety net: swap legacy names inside translated strings
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = el.textContent.replace(/ORBEST/g, BRAND).replace(/«سوتا»/g, "«" + BRAND_AR + "»"); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = el.placeholder.replace(/ORBEST/g, BRAND).replace(/«سوتا»/g, "«" + BRAND_AR + "»"); });
}
applyBrand();

// ---------- theme ----------
const themeBtn = $("#themeBtn");
function setTheme(t){ document.documentElement.setAttribute("data-theme", t); localStorage.setItem("orb-theme", t); themeBtn.textContent = t==="dark" ? "☀️" : "🌙"; }
setTheme(localStorage.getItem("orb-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.onclick = () => setTheme(document.documentElement.getAttribute("data-theme")==="dark" ? "light" : "dark");

// ---------- PWA install ----------
let deferredPrompt = null;
if ("serviceWorker" in navigator){ navigator.serviceWorker.register("/sw.js").then(reg => { const up = () => { try{ reg.update(); }catch(e){} }; document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") up(); }); setInterval(up, 600000); }).catch(()=>{}); let _had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener("controllerchange", () => { if (!_had){ _had = true; return; } const a = document.activeElement; if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.value) return; var _open = false; try{ _open = !!(window.__sbCur && window.__sbCur() !== '/'); }catch(e){} if (_open){ window.__pendingReload = true; return; } location.reload(); }); setInterval(function(){ try{ if (window.__pendingReload && (!window.__sbCur || window.__sbCur() === '/')){ window.__pendingReload = false; location.reload(); } }catch(e){} }, 3000); }
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; setTimeout(() => $("#installBanner").classList.remove("hidden"), 30000); });
const isIOSDevice = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandaloneApp = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
if (isIOSDevice && !isStandaloneApp) { setTimeout(() => $("#installBanner").classList.remove("hidden"), 30000); }
$("#installBtn").onclick = async () => {
  $("#installBanner").classList.add("hidden");
  if (deferredPrompt){ deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt=null; }
  else { location.href = "/install.html"; }
};
$("#installClose").onclick = () => $("#installBanner").classList.add("hidden");

// ---------- counters (visits) ----------
(QC.get("fundDoc",900000) ? Promise.resolve({ data: () => QC.get("fundDoc",900000) }) : getDoc(doc(db,"counters","fund")).then(d => { const v = d.data() || {}; QC.set("fundDoc", v); return { data: () => v }; })).then(d => {
  const tt = (d.data()||{}).totals || {};
  const txt = Object.entries(tt).map(([c2,v])=>v+" "+c2).join(" · ");
  if (txt){ try{ localStorage.setItem("orb-fund", txt); }catch(e){} }
  let c = txt; if (!c){ try{ c = localStorage.getItem("orb-fund"); }catch(e){} }
  const el = $("#_noft"); if (el) el.textContent = c || "—";
}).catch(()=>{
  let c = null; try{ c = localStorage.getItem("orb-fund"); }catch(e){}
  const el = $("#_noft"); if (el) el.textContent = c || "—";
});

async function bumpVisits(){
  try { await setDoc(doc(db,"counters","site"), { visits: increment(1) }, { merge:true }); } catch(e){}
}
if (!sessionStorage.getItem("orb-counted")){ sessionStorage.setItem("orb-counted","1"); let __vd = ""; try{ __vd = localStorage.getItem("orb-vday")||""; }catch(e){} const __td = new Date().toISOString().slice(0,10); if (__vd !== __td){ try{ localStorage.setItem("orb-vday", __td); }catch(e){} bumpVisits(); } }

// ---------- auth ----------
const authModal = $("#authModal");
let authMode = "up";
function openAuth(mode){ authMode = mode; setTimeout(showPf,0); $("#authTitle").textContent = mode==="up" ? `انضم إلى ${BRAND}` : `أهلاً بعودتك`; $("#authSub").textContent = mode==="up" ? "حساب جديد. انشر عروضك وطلباتك وتابع البث المباشر." : "سجّل دخولك للمتابعة."; $("#nameField").classList.toggle("hidden", mode!=="up"); $("#authGo").textContent = mode==="up" ? "إنشاء الحساب" : "دخول"; $("#authSwitch").innerHTML = mode==="up" ? `لديك حساب؟ <button type="button" id="swIn">سجّل دخولك</button>` : `جديد هنا؟ <button type="button" id="swUp">أنشئ حسابك</button>`; const sw = mode==="up" ? $("#swIn") : $("#swUp"); sw.onclick = ()=>openAuth(mode==="up"?"in":"up"); authModal.classList.remove("hidden"); }
$("#authClose").onclick = () => authModal.classList.add("hidden");
$("#joinBtn").onclick = () => openAuth("up");

// ---------- notifications ----------
let notifs = [], notifUnsub = null;
function renderBell(){
  const unread = notifs.filter(n=>!n.read).length;
  $("#bellBadge").classList.toggle("hidden", !unread);
  $("#bellBadge").textContent = unread > 9 ? "9+" : unread;
  const panel = $("#notifList");
  panel.innerHTML = notifs.length ? notifs.map(n => `<div class="notif ${n.read?"":"unread"}">
      <div class="notif-t">${esc(n.text||"")}</div>
      <div class="notif-s">${timeAgo(n.at)} · ${esc(n.fromName||"")}</div>
    </div>`).join("") : `<div class="mini-note" style="padding:14px">لا إشعارات بعد. أول تفاعل على منشوراتك يظهر هنا 🔔</div>`;
}
$("#bellBtn").onclick = async () => {
  $("#notifPanel").classList.toggle("hidden");
  renderBell();
  const unread = notifs.filter(n=>!n.read);
  for (const n of unread){ try{ await updateDoc(doc(db,"notifications",n.id), { read: true }); }catch(e){} }
};
function watchNotifs(){
  if (notifUnsub){ notifUnsub(); notifUnsub = null; }
  notifs = []; renderBell();
  if (!me) return;
  notifUnsub = onSnapshot(query(collection(db,"notifications"), where("toUid","==",me.uid), orderBy("at","desc"), limit(30)), s => {
    notifs = s.docs.map(d => ({ id:d.id, ...d.data() }));
    renderBell();
  }, ()=>{});
}
async function notify(toUid, text){
  if (!me || !toUid || toUid === me.uid) return;
  try{ await addDoc(collection(db,"notifications"), { toUid, fromUid: me.uid, fromName: me.displayName||"عضو", text, read: false, at: serverTimestamp() }); }catch(e){}
}
$("#authGo").onclick = async () => {
  const email = $("#authEmail").value.trim(), pass = $("#authPass").value, name = $("#authName").value.trim();
  const err = $("#authErr"); err.textContent = "";
  if (!email || !pass) { err.textContent = "أدخل البريد وكلمة السر."; return; }
  if (authMode==="up" && !name) { err.textContent = "أدخل اسمك."; return; }
  if (authMode==="up" && !$("#termsBox").checked){ err.textContent = t("يجب الموافقة على الشروط أولاً"); return; }
  if (authMode==="up" && await inviteBlocked()){ err.textContent = GATE_MSG; return; }
  $("#authGo").disabled = true;
  try {
    if (authMode==="up"){
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });
      const invitedBy = localStorage.getItem("orb-ref") || "";
      const termsAcceptedAt = new Date().toISOString(), termsVersion = "v2-2026-11";
      try{await setDoc(doc(db,"userPrivate",cred.user.uid),{email})}catch(e){} await setDoc(doc(db,"users",cred.user.uid), { name, joinedAt: serverTimestamp(), country:"", role:"member", invitedBy, termsAcceptedAt, termsVersion, ratingAvg: 0, ratingCount: 0, status: "active", ...pfField() }); mirrorPublic(cred.user.uid, { name, joinedAt: serverTimestamp(), ratingAvg: 0, ratingCount: 0 }); try{window.sevenAct&&window.sevenAct("signup")}catch(e){}
      if (invitedBy) localStorage.removeItem("orb-ref");
      try{ const ic = localStorage.getItem("orb-code"); if (ic){ await updateDoc(doc(db,"invites",ic), { status:"used", usedBy: cred.user.uid }); localStorage.removeItem("orb-code"); } }catch(e){}
      try { await sendEmailVerification(cred.user); } catch(e){}
      toast("أهلاً بك في " + BRAND + " 🎉");
      setTimeout(showNextSteps, 600);
    } else {
      await signInWithEmailAndPassword(auth, email, pass);
      toast("أهلاً بعودتك 👋");
    }
    authModal.classList.add("hidden");
  } catch(e){
    err.textContent = ({ "auth/email-already-in-use":"هذا البريد مسجل بالفعل. سجّل دخولك.", "auth/invalid-credential":"بيانات الدخول غير صحيحة.", "auth/weak-password":"كلمة السر قصيرة (6+ أحرف)." })[e.code] || "حدث خطأ. حاول مجدداً.";
  }
  $("#authGo").disabled = false;
};

onAuthStateChanged(auth, async u => {
  me = u;
  if (!u && !localStorage.getItem("orb-welcomed")){
    localStorage.setItem("orb-welcomed", "1");
    /* welcome modal no longer auto-opens: visitors browse freely, Join stays optional */
  }
  $("#joinBtn").classList.toggle("hidden", !!u);
  $("#avatarBtn").classList.toggle("hidden", !u);
  if (u){
    $("#avatarBtn").textContent = (u.displayName || u.email || "؟").trim().charAt(0).toUpperCase();
    meProfile = (await getDoc(doc(db,"users",u.uid))).data() || {};
    $("#myName").textContent = u.displayName || meProfile.name || "عضو";
    $("#myReqs").innerHTML = `<div class="mini-note">سجّلت كعضو. طلباتك وعروضك تظهر هنا.</div>`;
    if (isOwner(u)){ $("#adminTab").classList.remove("hidden"); $("#liveAdminBox")?.classList.remove("hidden"); }
    watchNotifs();
  } else {
    meProfile = null; $("#myName").textContent = "زائر"; $("#adminTab").classList.add("hidden"); $("#liveAdminBox")?.classList.add("hidden");
    $("#myReqs").innerHTML = `<div class="mini-note">سجّل دخولك لتتابع طلباتك.</div>`;
    watchNotifs();
  }
});

// ---------- image attach (compress to data URL, no paid storage) ----------
$("#attachBtn").onclick = () => $("#imageInput").click();
$("#vidBtn").onclick = () => $("#videoUrl").classList.toggle("hidden");
$("#removeImg").onclick = () => { attachedImage = null; $("#imgPreview").classList.add("hidden"); $("#imageInput").value=""; };
$("#imageInput").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  if (!f.type.startsWith("image/")){ toast("اختر صورة فقط"); return; }
  const img = new Image();
  img.onload = () => {
    const max = 1000;
    let { width:w, height:h } = img;
    if (w > max || h > max){ const r = Math.min(max/w, max/h); w = Math.round(w*r); h = Math.round(h*r); }
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    cv.getContext("2d").drawImage(img, 0, 0, w, h);
    let q = 0.75, data = cv.toDataURL("image/jpeg", q);
    while (data.length > 850000 && q > 0.3){ q -= 0.15; data = cv.toDataURL("image/jpeg", q); }
    if (data.length > 950000){ toast("الصورة كبيرة جداً، جرّب صورة أصغر"); return; }
    attachedImage = data;
    $("#imgPreviewImg").src = data;
    $("#imgPreview").classList.remove("hidden");
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(f);
});

// ---------- location selects ----------
const countrySel = $("#composerCountry"), regionSel = $("#composerRegion");
countrySel.innerHTML = Object.keys(COUNTRIES).map(c=>`<option>${c}</option>`).join("");
function fillRegions(){
  const rs = COUNTRIES[countrySel.value]?.regions || [];
  regionSel.innerHTML = rs.length ? rs.map(r=>`<option>${r}</option>`).join("") : `<option>—</option>`;
  regionSel.disabled = !rs.length;
}
countrySel.onchange = fillRegions; fillRegions();

const locStrip = $("#locStrip");
locStrip.innerHTML = COUNTRY_CHIPS.map(c=>`<button class="loc-chip${c==="الكل"?" active":""}" data-c="${c}">${c==="الكل"?"الكل":(COUNTRIES[c]?COUNTRIES[c].flag+" "+c:c)}</button>`).join("") + `<select id="feedRegion" class="loc-chip hidden" style="border:1px solid var(--line)"></select>`;
$$("#locStrip .loc-chip[data-c]").forEach(ch => ch.onclick = () => {
  curCountry = ch.dataset.c; curRegion = "";
  $$("#locStrip .loc-chip").forEach(x=>x.classList.toggle("active", x===ch));
  const fr = $("#feedRegion");
  const rs = COUNTRIES[curCountry]?.regions || [];
  if (rs.length){ fr.innerHTML = `<option value="">كل المناطق</option>` + rs.map(r=>`<option>${r}</option>`).join(""); fr.classList.remove("hidden"); }
  else fr.classList.add("hidden");
  renderFeed();
});
document.addEventListener("change", e => { if (e.target.id === "feedRegion"){ curRegion = e.target.value; renderFeed(); } });

// ---------- composer ----------
let kind = "post";
$$(".kind-chip").forEach(ch => ch.onclick = () => { kind = ch.dataset.k; $$(".kind-chip").forEach(x=>x.classList.toggle("active", x===ch)); const ci = $("#costInput"); if (ci) ci.classList.toggle("hidden", kind !== "offer"); });
$("#publishBtn").onclick = async () => {
  const text = $("#composerText").value.trim();
  const vid = $("#videoUrl").value.trim();
  const price = parseFloat($("#priceInput") ? $("#priceInput").value : "");
  if (!text && !attachedImage && !vid && !price) return;
  if (vid && !/^https:\/\/.{3,400}$/.test(vid)){ toast("رابط الفيديو غير صالح"); return; }
  if (!me){ openAuth("up"); toast("أنشئ حسابك أولاً لتنشر ✍️"); return; }
  $("#publishBtn").disabled = true;
  try {
    const data = {
      uid: me.uid, name: me.displayName || meProfile?.name || "عضو",
      text, kind, section: $("#composerSection").value,
      country: countrySel.value, region: regionSel.disabled ? "" : regionSel.value, city: $("#composerCity").value.trim(),
      createdAt: serverTimestamp(), likeCount: 0, commentCount: 0,
      clientId: Math.random().toString(36).slice(2,10)
    };
    if (attachedImage) data.imageData = attachedImage;
    if (vid) data.videoUrl = vid;
    if (price && price > 0 && price < 1e12){ data.price = price; data.priceCurrency = ($("#priceCur") && $("#priceCur").value) || CUR; }
    if (kind === "offer"){ const cost = parseFloat($("#costInput") ? $("#costInput").value : ""); if (cost > 0 && cost < 1e12) data.purchasePrice = cost; }
    await addDoc(collection(db,"posts"), data); try{ localStorage.removeItem("qc-feed"); }catch(e){} loadPosts(true);
    $("#composerText").value = ""; $("#composerCity").value = ""; $("#videoUrl").value = ""; $("#videoUrl").classList.add("hidden"); if ($("#priceInput")) $("#priceInput").value = ""; if ($("#costInput")) $("#costInput").value = "";
    attachedImage = null; $("#imgPreview").classList.add("hidden"); $("#imageInput").value="";
    toast("نُشر ✅");
  } catch(e){ console.log("ORB-PUB-ERR", e.code, e.message); toast("تعذر النشر. حاول مجدداً."); }
  $("#publishBtn").disabled = false;
};

// ---------- sections ----------
const secList = $("#secList");
function renderSections(){
  secList.innerHTML = `<button class="sec-item ${curSection==="all"?"active":""}" data-s="all"><span class="ic">🏠</span> ${t("الرئيسية")}</button>` +
    SECTIONS.map(([k,ic,nm]) => `<button class="sec-item ${curSection===k?"active":""}" data-s="${k}"><span class="ic">${ic}</span> ${t(nm)}</button>`).join("");
  $$(".sec-item").forEach(b => b.onclick = () => { curSection = b.dataset.s; $$(".sec-item").forEach(x=>x.classList.toggle("active", x===b)); renderFeed(); switchView("home"); });
}
renderSections();

// ---------- feed ----------
function videoEmbed(url){
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,20})/);
  if (yt) return `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy" allow="encrypted-media; picture-in-picture"></iframe></div>`;
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return `<video class="post-video" controls playsinline preload="none" src="${esc(url)}"></video>`;
  return `<a class="video-link" href="${esc(url)}" target="_blank" rel="noopener">🎬 ${esc(url.slice(0,70))}</a>`;
}
function aiCard(p){
  return `<article class="card post ai-post" data-id="${p.id}">
    <div class="post-head">
      <div class="post-ava" title="Sotamochi">${p.ava ? `<img src="${esc(p.ava)}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">` : esc((p.name||"؟").charAt(0))}</div>
      <div class="post-meta">
        <div class="post-name"><a href="/ai/m/?id=${encodeURIComponent(p.id.replace(/^ai-/,""))}" style="color:inherit;text-decoration:none">${esc(p.name)}</a> <span class="ai-badge" style="display:inline-block;background:#12303a;color:#7fe3ff;border:1px solid #2aa6c8;border-radius:999px;padding:1px 9px;font-size:.78em;font-weight:700;margin-inline-start:6px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-1px;margin-inline-end:4px"><rect x="11" y="2" width="2" height="3" rx="1"/><circle cx="12" cy="2.5" r="1.6"/><rect x="4" y="7" width="16" height="12" rx="4"/><circle cx="9.3" cy="13" r="1.5" fill="#12303a"/><circle cx="14.7" cy="13" r="1.5" fill="#12303a"/><rect x="8.5" y="16.3" width="7" height="1.6" rx="0.8" fill="#12303a"/></svg>${esc(p.badge||"عضو ذكاء اصطناعي")}</span></div>
        <div class="post-sub">${timeAgo(p.createdAt)}</div>
      </div>
    </div>
    ${p.replyTo ? `<div class="mini-note" style="margin-bottom:4px">↪ ${esc(p.replyTo)}</div>` : ""}${p.title ? `<div style="font-weight:800;font-size:1.05em;margin:4px 0" data-no-tr>${esc(p.title)}</div>` : ""}<div class="post-text"${p.src ? " data-no-tr" : ""}>${esc(p.text)}</div>
    ${p.audio ? `<audio src="${esc(p.audio)}" controls preload="metadata" style="width:100%;margin-top:8px"></audio>` : ""}${p.lyrics ? `<div data-no-tr style="margin-top:8px;max-height:230px;overflow:auto;background:rgba(127,127,127,.1);border-radius:10px;padding:8px 10px;font-size:.92em;line-height:1.7"><div style="font-weight:700;margin-bottom:4px">${__aiL()==="ar" ? "الكلمات" : "Lyrics"}</div>${p.lyrics.map(l => `<div>${esc(__aiL()==="ar" ? l[1] : l[0])}<div style="opacity:.65;font-size:.9em">${esc(__aiL()==="ar" ? l[0] : l[1])}</div></div>`).join("")}</div>` : ""}${p.video ? `<video src="${esc(p.video)}"${p.poster ? ` poster="${esc(p.poster)}"` : ""} controls playsinline preload="none" style="width:100%;max-height:70vh;border-radius:12px;margin-top:8px;background:#000"></video>` : ""}${p.link ? `<a class="btn gold sm" style="display:inline-block;margin-top:8px" href="${esc(p.link)}">${__aiL()==="ar" ? "افتح" : "Open"}</a>` : ""}${p.src ? `<div class="mini-note" style="margin-top:6px">${esc(p.src)}</div>` : ""}${p.topic ? `<div class="mini-note" style="margin-top:6px">الموضوع: ${esc(p.topic)}</div>` : ""}
    <div class="mini-note" style="margin-top:6px">${esc(__aiNote[__aiL()] || __aiNote.en)}</div>
  </article>`;
}
function postCard(p){
  if (p.ai) return aiCard(p);
  const k = KINDS[p.kind] || KINDS.post;
  const liked = myLikes.has(p.id);
  const loc = [p.city, p.region, p.country].filter(Boolean).join(" · ");
  return `<article class="card post" data-id="${p.id}">
    <div class="post-head">
      <div class="post-ava popen" data-uid="${p.uid}" title="الملف الشخصي">${esc((p.name||"؟").charAt(0))}</div>
      <div class="post-meta">
        <div class="post-name popen" data-uid="${p.uid}">${esc(p.name)}</div>
        <div class="post-sub">${timeAgo(p.createdAt)}${loc ? " · 📍"+esc(loc) : ""}</div>
      </div>
      <span class="kind-tag ${k.c}">${k.ic} ${t(k.t)}</span>
    </div>
    ${p.text ? `<div class="post-text">${esc(p.text)}</div>` : ""}
    ${p.imageData ? `<img class="post-img" src="${p.imageData}" alt="" loading="lazy">` : ""}
    ${p.videoUrl ? videoEmbed(p.videoUrl) : ""}
    <div class="post-actions">
      <button class="pact like ${liked?"liked":""}" data-id="${p.id}">${liked?"❤️":"🤍"} <span>${p.likeCount||0}</span></button>
      <button class="pact ctoggle" data-id="${p.id}">💬 <span>${p.commentCount||0}</span></button>
      ${p.kind === "offer" && me && me.uid !== p.uid ? `<button class="pact order-btn" data-id="${p.id}">🤝 ${t("اطلب")}</button>` : ""}
      ${me && me.uid !== p.uid ? `<button class="pact flag-btn" data-id="${p.id}" data-uid="${p.uid}" title="${t("شكوى")}">🚩</button>` : ""}
      ${p.price ? `<span class="price-tag" title="${p.price} ${esc(p.priceCurrency||"SAR")}">💲 ≈ ${fmtPrice(convPrice(p.price, p.priceCurrency||"SAR"))}</span>` : ""}
      <button class="pact share" data-id="${p.id}">↗️ ${t("مشاركة")}</button>
      ${me && (me.uid===p.uid || isOwner(me)) ? `<button class="pact del" data-id="${p.id}" style="margin-inline-start:auto">🗑️</button>` : ""}
    </div>
    <div class="comments hidden" id="c-${p.id}">
      <div class="clist" id="cl-${p.id}"></div>
      ${me ? `<div class="comment-form"><input id="ci-${p.id}" maxlength="500" placeholder="${t("اكتب تعليقاً...")}"><button class="btn sm csend" data-id="${p.id}">${t("أرسل")}</button></div>` : `<div class="mini-note">${t("سجّل دخولك لتعلّق.")}</div>`}
    </div>
  </article>`;
}
function adCard(img, title, sub, btn, url, color){
  return `<article class="card ad-card">
    <div class="ad-body">
      <div class="ad-logo" style="background:${color}">${img}</div>
      <div style="flex:1">
        <div style="display:flex;gap:8px;align-items:center"><span class="ad-badge">${t("إعلان · سوتافلاي")}</span><span class="ad-title">${t(title)}</span></div>
        <div class="ad-sub">${t(sub)}</div>
      </div>
      <a class="btn gold sm" href="${url}" target="_blank" rel="noopener">${t(btn)}</a>
    </div>
  </article>`;
}
let aiPosts = [];
const AI_HOME = true; /* Main 21:14 (owner 21:13): community must look alive; AI-labelled fiction only, shown when its own time has come */
const __aiL = () => ((window.__smLang && window.__smLang()) || (typeof LANG !== "undefined" ? LANG : "ar") || "ar").slice(0,2);
const __aiNote = { ar:"هذا الحساب آلي ولا يمثل شخصاً حقيقياً.", en:"This account is automated and does not represent a real person.", fr:"Ce compte est automatisé et ne représente pas une personne réelle." };
AI_HOME && fetch("/ai/posts.json?y=" + Date.now()).then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.items)){ const ar = __aiL() === "ar"; const names = {}; j.items.forEach(x => { if (x && x.id) names[x.id] = ar ? x.name_ar : x.name_en; }); aiPosts = j.items.filter(x => x && x.id && x.name_en && x.text_en && new Date(x.at).getTime() <= Date.now()).map(x => ({ id:"ai-"+x.id, uid:"ai:"+x.id, ai:true, section: x.section || "post", ava: x.ava || "", lyrics: x.lyrics || null, title: (ar ? x.title_ar : x.title_en) || "", name: ar ? x.name_ar : x.name_en, text: ar ? x.text_ar : x.text_en, badge: ar ? x.badge_ar : x.badge_en, replyTo: x.reply_to ? names[x.reply_to] : "", link: x.link || "", video: x.video || "", audio: x.audio || "", pin: !!x.pin, poster: x.poster || "", src: x.src ? (ar ? x.src_ar : x.src_en) : "", createdAt:{ seconds:Math.floor(new Date(x.at).getTime()/1000), toDate:() => new Date(x.at) } })); if (typeof renderFeed === "function") renderFeed(); } }).catch(() => {});
function renderFeed(){
  const feed = $("#feed");
  const oppNote = $("#oppNote"); if (oppNote) oppNote.classList.toggle("hidden", curSection !== "opportunities");
  let list = posts.concat(aiPosts).sort((a,b) => ((b.pin?1:0)-(a.pin?1:0)) || ((b.createdAt&&b.createdAt.seconds)||0) - ((a.createdAt&&a.createdAt.seconds)||0));
  if (curSection !== "all") list = list.filter(p => p.section === curSection);
  if (curCountry !== "الكل" && curCountry !== "🌍 العالم") list = list.filter(p => p.country === curCountry);
  if (curRegion) list = list.filter(p => p.region === curRegion);
  const q = $("#searchInput").value.trim();
  if (q) list = list.filter(p => (p.text||"").includes(q) || (p.name||"").includes(q));
  if (!list.length){
    feed.innerHTML = `<div class="card empty"><div class="big">🌱</div><h4>${t("لا منشورات هنا بعد")}</h4><p>${t("كن أول من ينشر")}${curCountry!=="الكل"&&curCountry!=="🌍 العالم"?" "+curCountry:""} — ${t("عرضاً أو طلباً أو سؤالاً.")}</p></div>`;
    return;
  }
  const parts = [];
  if (curSection === "music") parts.push(`<div class="card" style="background:linear-gradient(135deg,#142f4b,#0b1a2b);color:#fff;border:1px solid #c9a24b"><h3 style="margin:0">🎵 ${__aiL()==="ar" ? "قناة ميوزك سوتاموتشي" : "Sotamochi Music"}</h3><div class="mini-note" style="color:#cfd8e3;margin-top:4px" data-no-tr>${__aiL()==="ar" ? "أغاني وفيديوهات سوتاموتشي. الكلمات: سوتاموتشي. الموسيقى والصوت: ذكاء اصطناعي." : "Sotamochi songs and music videos. Lyrics: Sotamochi. Music and vocals: AI."}</div><a class="btn sm gold" style="margin-top:8px;display:inline-block" href="/music/">${__aiL()==="ar" ? "صفحة القناة" : "Channel page"}</a></div>`);
  list.forEach((p, i) => {
    parts.push(postCard(p));
    if (i === 0) parts.push(adCard("S", `SOTAFLY — شركات ومصانع`, "موقع إلكتروني ذكي وسيط للشركات والمصانع. منتجك يوصل للعالم.", "زيارة", APP_URLS.sota, "#142F4B"));
  });
  feed.innerHTML = parts.join("");
}

window.__dbg = () => ({ n: posts.length, curSection, curCountry, curRegion });
const ser = v => JSON.parse(JSON.stringify(v, (k,x) => (x && typeof x === "object" && typeof x.seconds === "number" && typeof x.nanoseconds === "number") ? { __ts: x.seconds } : x));
const deser = v => JSON.parse(JSON.stringify(v), (k,x) => x);
const reviveTs = o => { if (Array.isArray(o)) return o.map(reviveTs); if (o && typeof o === "object"){ if (typeof o.__ts === "number"){ const sec = o.__ts; return { seconds: sec, nanoseconds: 0, toDate: () => new Date(sec*1000), toMillis: () => sec*1000 }; } const r = {}; for (const k in o) r[k] = reviveTs(o[k]); return r; } return o; };
let __pfAt = 0, __pfBusy = false;
function paintPosts(){ posts = posts.filter(p => !p || p.section!=="sotafly"); renderFeed(); $("#statPosts").textContent = posts.length || "–"; renderPubStats(); }
async function loadStaticFeed(){ const j = await feedData(true); if (j && Array.isArray(j.items)){ posts = reviveTs(j.items); __pfAt = Date.now(); paintPosts(); return true; } return false; }
async function loadPosts(force){
  if (__pfBusy) return;
  if (!me){ __pfBusy = true; try{ await loadStaticFeed(); }finally{ __pfBusy = false; } return; }
  if (!force){ const c = QC.get("feed", 60000); if (c){ posts = reviveTs(c); paintPosts(); return; } }
  __pfBusy = true;
  try{
    const snap = await getDocs(query(collection(db,"posts"), orderBy("createdAt","desc"), limit(25))); if (snap.metadata && snap.metadata.fromCache) throw new Error("offline");
    posts = snap.docs.map(d => ({ id:d.id, ...d.data() }));
    __pfAt = Date.now();
    try{ QC.set("feed", ser(posts)); }catch(e){}
    paintPosts();
  }catch(err){
    console.log("ORB-SNAP-ERR", err.code, err.message);
    if (await loadStaticFeed()) return;
    const st = QC.stale("feed"); if (st){ posts = reviveTs(st); paintPosts(); return; }
    try { const j = await (await fetch("https://sota-helper.safwatbenali.workers.dev/data/posts")).json();
      if (j && j.t && Array.isArray(j.items)) { posts = j.items.map(x => ({ ...x, createdAt: x.createdAt && x.createdAt.seconds ? { seconds: x.createdAt.seconds, toDate: () => new Date(x.createdAt.seconds * 1000) } : x.createdAt }));
        paintPosts(); } } catch (e) {}
  } finally { __pfBusy = false; }
}
window.__loadPosts = loadPosts;
setTimeout(() => loadPosts(), 0);
onAuthStateChanged(auth, u => { if (u) setTimeout(() => { if (me) loadPosts(true); }, 900); });
setInterval(() => { if (document.visibilityState === "visible" && Date.now() - __pfAt > 180000) loadPosts(true); }, 60000);
let usersCount = null;
async function renderPubStats(){
  if (usersCount === null){
    try{ usersCount = await membersCount(); try{ localStorage.setItem("orb-users", String(usersCount)); }catch(e){} }
    catch(e){ let c = null; try{ c = localStorage.getItem("orb-users"); }catch(e2){} usersCount = c !== null ? Number(c) : false; }
  }
  const countries = new Set(posts.map(p=>p.country).filter(c=>c && c!=="الكل"));
  const el = $("#pubStats"); if (!el) return;
  const okU = usersCount !== false;
  if (!okU){ usersCount = null; }
  const ms = okU ? [1000,500,250,100,50,25,10].find(m => usersCount >= m) : null;
  const mb = $("#milestoneBanner");
  if (mb){ if (ms){ mb.classList.remove("hidden"); mb.innerHTML = `🎉 <b>وصلنا ${ms} عضو!</b> شكراً لثقتكم — شاركوا الدعوة لنكبر معاً.`; } else mb.classList.add("hidden"); }
  const card = el.closest(".card"); if (!okU || usersCount < 10){ if (card) card.classList.add("hidden"); el.classList.add("hidden"); return; }
  if (card) card.classList.remove("hidden");
  const rows = [
    ["👥", usersCount, t("عضو")],
    ["📝", posts.length, t("منشور")],
    ["🌍", countries.size, t("دولة نشطة")],
  ].filter(r => r[1] !== null && !(r[0] !== "👥" && !posts.length));
  if (!rows.length){ el.classList.add("hidden"); return; }
  el.classList.remove("hidden");
  el.innerHTML = rows.map(([ic,n,l]) => `<div class="counter"><b>${n}</b><span>${ic} ${l}</span></div>`).join("");
}
$("#searchInput").addEventListener("input", renderFeed);

// ---------- feed actions ----------
$("#feed").addEventListener("click", async e => {
  const like = e.target.closest(".like"), ct = e.target.closest(".ctoggle"),
        cs = e.target.closest(".csend"), sh = e.target.closest(".share"), del = e.target.closest(".del"),
        po = e.target.closest(".popen"), cd = e.target.closest(".cdel"),
        ob = e.target.closest(".order-btn"), fb = e.target.closest(".flag-btn");
  if (ob){ createOrder(ob.dataset.id); return; }
  if (fb){ fileComplaint(fb.dataset.id, fb.dataset.uid); return; }
  if (po){ openProfile(po.dataset.uid); return; }
  if (cd){
    if (!confirm("حذف التعليق؟")) return;
    await deleteDoc(doc(db,"posts",cd.dataset.p,"comments",cd.dataset.c));
    await updateDoc(doc(db,"posts",cd.dataset.p), { commentCount: increment(-1) });
    return;
  }
  if (like){
    if (!me){ openAuth("up"); return; }
    const id = like.dataset.id, ref = doc(db,"posts",id), lref = doc(db,"posts",id,"likes",me.uid);
    if (myLikes.has(id)){ myLikes.delete(id); await deleteDoc(lref); try{ await updateDoc(ref,{likeCount:increment(-1)}); }catch(e){} { const p0 = posts.find(x=>x.id===id); if (p0) p0.likeCount = Math.max(0,(p0.likeCount||0)-1); } }
    else { myLikes.add(id); await setDoc(lref,{at:serverTimestamp()}); try{ await updateDoc(ref,{likeCount:increment(1)}); }catch(e){} { const p0 = posts.find(x=>x.id===id); if (p0) p0.likeCount = (p0.likeCount||0)+1; }
      const p = posts.find(x=>x.id===id); if (p) await notify(p.uid, `أعجب بمنشورك ❤️`); }
    renderFeed();
  }
  if (ct){
    const box = $("#c-"+ct.dataset.id); box.classList.toggle("hidden");
    if (!box.classList.contains("hidden")){
      onSnapshot(query(collection(db,"posts",ct.dataset.id,"comments"), orderBy("at","asc"), limit(50)), s => {
        const cl = $("#cl-"+ct.dataset.id); if (cl) cl.innerHTML = s.docs.map(d=>{const c=d.data();return `<div class="comment"><span class="cbody"><b>${esc(c.name)}:</b> ${esc(c.text)}</span><span class="cmeta">${timeAgo(c.at)}${me && (me.uid===c.uid || isOwner(me)) ? ` <button class="cdel" data-p="${ct.dataset.id}" data-c="${d.id}" title="حذف">✕</button>`:""}</span></div>`}).join("") || `<div class="mini-note">${t("لا تعليقات بعد.")}</div>`;
      });
    }
  }
  if (cs){
    const id = cs.dataset.id, inp = $("#ci-"+id), t = inp.value.trim(); if (!t) return;
    await addDoc(collection(db,"posts",id,"comments"), { uid: me.uid, name: me.displayName||"عضو", text: t, at: serverTimestamp() });
    try{ await updateDoc(doc(db,"posts",id), { commentCount: increment(1) }); }catch(e){} { const p0 = posts.find(x=>x.id===id); if (p0){ p0.commentCount = (p0.commentCount||0)+1; renderFeed(); } }
    const p = posts.find(x=>x.id===id); if (p) await notify(p.uid, `علّق على منشورك: "${t.slice(0,60)}" 💬`);
    inp.value = "";
  }
  if (sh){
    const url = location.origin + "/#p=" + sh.dataset.id;
    if (navigator.share) { try{ await navigator.share({ title: BRAND, text:"شاهد هذا المنشور على "+BRAND, url }); }catch(e){} }
    else { await navigator.clipboard.writeText(url); toast("نُسخ رابط المنشور 🔗"); }
  }
  if (del){
    if (!confirm("حذف هذا المنشور؟")) return;
    await deleteDoc(doc(db,"posts",del.dataset.id)); try{ localStorage.removeItem("qc-feed"); }catch(e){} loadPosts(true);
    toast("حُذف المنشور");
  }
});


// ---------- Google sign-in + next steps after registering ----------
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; });
function showNextSteps(){
  if (document.getElementById("nextSteps")) return;
  const d = document.createElement("div"); d.id = "nextSteps";
  d.style.cssText = "position:fixed;inset:0;background:rgba(20,10,50,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";
  d.innerHTML = `<div style="background:#fff;border-radius:20px;max-width:380px;width:100%;padding:20px;text-align:center;font-family:inherit;direction:rtl">
    <h3 style="margin:0 0 6px">تم التسجيل 🎉</h3><p style="color:#6b6685;font-size:14px;margin:0 0 14px">خطوتان سريعتان وتبدأ</p>
    <div style="text-align:right;font-size:15px;margin-bottom:6px"><b>١) ثبّت التطبيق</b></div>
    <button id="nsInstall" class="btn" style="width:100%;margin-bottom:14px">⬇️ ثبّت التطبيق الآن</button>
    <div style="text-align:right;font-size:15px;margin-bottom:6px"><b>٢) ادعُ صديقاً</b> <span id="nsLeft" style="color:#6b6685;font-size:13px"></span></div>
    <button id="nsInvite" class="btn" style="width:100%;margin-bottom:10px;background:#efeafd;color:#0F9D8A">📨 أرسل دعوة</button>
    <button id="nsClose" style="background:none;border:0;color:#6b6685;font-size:14px;cursor:pointer">لاحقاً</button></div>`;
  document.body.appendChild(d);
  const close = () => d.remove();
  $("#nsClose").onclick = close;
  $("#nsInstall").onclick = async () => { if (deferredInstall){ deferredInstall.prompt(); try{ await deferredInstall.userChoice; }catch(e){} } else { window.open("/install.html","_blank"); } };
  $("#nsInvite").onclick = () => { $("#inviteBtn").click(); };
  (async()=>{ try{ if(!me) return; const NN = await invQuota(); const sn = await Promise.all(Array.from({length:NN},(_,i)=>getDoc(doc(db,"invites",me.uid+"_"+(i+1))))); const left = sn.filter(x=>!x.exists()).length + sn.filter(x=>x.exists()&&x.data().status==="open").length; $("#nsLeft").textContent = "(تبقّى لك " + left + " من " + NN + ")"; }catch(e){} })();
}
async function googleSignIn(){
  const err = $("#authErr"); err.textContent = "";
  if (authMode==="up" && !$("#termsBox").checked){ err.textContent = t("يجب الموافقة على الشروط أولاً"); return; }
  try{
    const cred = await signInWithPopup(auth, new GoogleAuthProvider());
    const u = cred.user, ref = doc(db,"users",u.uid);
    const ex = await getDoc(ref);
    if (!ex.exists()){
      if (await inviteBlocked()){ try{ await u.delete(); }catch(e){ await signOut(auth); } $("#authErr").textContent = GATE_MSG; return; }
      const invitedBy = localStorage.getItem("orb-ref") || "";
      try{await setDoc(doc(db,"userPrivate",u.uid),{email:u.email||""})}catch(e){} await setDoc(ref, { name: u.displayName || (u.email||"").split("@")[0], joinedAt: serverTimestamp(), country:"", role:"member", invitedBy, termsAcceptedAt: new Date().toISOString(), termsVersion:"v2-2026-11", ratingAvg:0, ratingCount:0, status:"active", ...pfField() }); mirrorPublic(u.uid, { name: u.displayName || (u.email||"").split("@")[0], joinedAt: serverTimestamp(), ratingAvg: 0, ratingCount: 0 }); try{window.sevenAct&&window.sevenAct("signup")}catch(e){}
      localStorage.removeItem("orb-ref");
      try{ const ic = localStorage.getItem("orb-code"); if (ic){ await updateDoc(doc(db,"invites",ic), { status:"used", usedBy: u.uid }); localStorage.removeItem("orb-code"); } }catch(e){}
      authModal.classList.add("hidden"); toast("أهلاً بك في " + BRAND + " 🎉"); setTimeout(showNextSteps, 600);
    } else { authModal.classList.add("hidden"); toast("أهلاً بعودتك 👋"); }
  }catch(e){
    err.textContent = (e && e.code==="auth/popup-closed-by-user") ? "" : "تعذر الدخول بحساب جوجل الآن. استخدم البريد.";
  }
}



// invite gate: admin switch config/access.inviteOnly (default off = open to all)
async function inviteBlocked(){ try{ const a = await getDoc(doc(db,"config","access")); if(!a.exists() || !a.data().inviteOnly) return false; return !(localStorage.getItem("orb-code") || localStorage.getItem("orb-ref")); }catch(e){ return false; } }
const GATE_MSG = "التسجيل الآن بدعوة من أحد الأعضاء فقط. اطلب رابط دعوة من صديق عضو.";
// ---------- invite ----------
async function invQuota(){ try{ const q = await getDoc(doc(db,"quotas",me.uid)); if(q.exists() && q.data().n) return q.data().n; const g = await getDoc(doc(db,"config","growth")); return g.exists() ? (g.data().perMember||10) : 10; }catch(e){ return 10; } }
function invBadge(n){ return n>=10 ? "👑 رائد" : n>=5 ? "⭐ سفير" : n>=1 ? "🌱 صديق" : "—"; }
$("#inviteBtn").onclick = async () => {
  if (!me){ openAuth("in"); return; }
  const N = await invQuota();
  let used = 0, open = null, made = 0, invited = 0;
  try{
    const ids = Array.from({length:N},(_,i)=>me.uid+"_"+(i+1));
    const snaps = await Promise.all(ids.map(i => getDoc(doc(db,"invites",i))));
    snaps.forEach((x,i)=>{ if(x.exists()){ made++; if(x.data().status==="used") used++; else if(!open) open = ids[i]; } });
    try{ invited = used; }catch(e){}
    var nextFree = ids.find((id,i)=>!snaps[i].exists());
  }catch(e){ toast("تعذر فتح الدعوات الآن"); return; }
  const link = location.origin + "/join?ref=" + me.uid;
  const left = Math.max(0, N - made) + (open?1:0);
  const w = document.createElement("div"); w.id="invPanel"; w.dir="rtl";
  w.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px";
  w.innerHTML = `<div style="background:#14213d;color:#fff;border-radius:18px;padding:18px;width:min(94vw,400px);font-family:inherit">
   <h3 style="margin:0 0 6px">📨 ادعُ أصدقاءك</h3>
   <div style="display:flex;gap:8px;margin:10px 0"><div style="flex:1;background:#1f3159;border-radius:12px;padding:10px;text-align:center"><b style="font-size:22px">${invited}</b><div style="font-size:12px;opacity:.8">انضموا بدعوتك</div></div><div style="flex:1;background:#1f3159;border-radius:12px;padding:10px;text-align:center"><b style="font-size:22px">${left}</b><div style="font-size:12px;opacity:.8">دعوات متبقية من ${N}</div></div><div style="flex:1;background:#1f3159;border-radius:12px;padding:10px;text-align:center"><b style="font-size:16px">${invBadge(invited)}</b><div style="font-size:12px;opacity:.8">شارتك</div></div></div>
   <p style="font-size:13px;opacity:.85;margin:6px 0">رابطك الشخصي (يُسجَّل كل من ينضم منه باسمك):</p>
   <input id="invLink" readonly value="${link}" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:0;font-size:13px;direction:ltr;color:#111;background:#fff">
   <button id="invShare" style="margin-top:8px;width:100%;border:0;border-radius:12px;padding:12px;font-weight:700;background:#27ae60;color:#fff;font-size:15px">مشاركة الرابط</button>
   <button id="invCode" style="margin-top:6px;width:100%;border:0;border-radius:12px;padding:11px;font-weight:700;background:#e6bd70;color:#222;font-size:14px">${left>0?"أنشئ دعوة بكود جديد":"استخدمت كل دعواتك"}</button>
   <p style="font-size:12px;opacity:.7;margin:8px 0 0">المزايا الرمزية: شارة (🌱 من 1، ⭐ من 5، 👑 من 10) وأولوية في الرد على رسائلك. لا مال في ذلك.</p>
   <button id="invX" style="margin-top:8px;width:100%;border:0;border-radius:12px;padding:10px;background:#33415f;color:#fff">إغلاق</button></div>`;
  document.body.appendChild(w);
  const text = `انضم إلى ${BRAND}: مجتمع للعروض والطلبات والبث. سجّل الآن: ${link}`;
  w.querySelector("#invX").onclick = () => w.remove();
  w.onclick = e => { if(e.target===w) w.remove(); };
  w.querySelector("#invShare").onclick = async () => { if (navigator.share){ try{ await navigator.share({ title: BRAND, text, url: link }); }catch(e){} } else { try{ await navigator.clipboard.writeText(text); toast("تم نسخ الرابط"); }catch(e){} } };
  w.querySelector("#invCode").onclick = async () => {
    let code = open;
    try{ if(!code && nextFree){ await setDoc(doc(db,"invites",nextFree), { by: me.uid, status:"open", createdAt: serverTimestamp() }); code = nextFree; } }catch(e){ toast("تعذر إنشاء الكود"); return; }
    if(!code){ toast("استخدمت كل دعواتك. شكراً لك"); return; }
    const u2 = location.origin + "/join?c=" + code;
    const t2 = `انضم إلى ${BRAND}: مجتمع للعروض والطلبات والبث. سجّل الآن: ${u2}`;
    if (navigator.share){ try{ await navigator.share({ title: BRAND, text: t2, url: u2 }); }catch(e){} } else { try{ await navigator.clipboard.writeText(t2); toast("تم نسخ دعوتك"); }catch(e){} }
    w.remove();
  };
};
// platform chosen before joining: saved only if the visible, pre-ticked box is still ticked
const PF_NAMES = { sotafly:"سوتافلاي", "7tach":"سيفن تاتش", school:"مدرسة سيفن تاتش", quran:"قرآن كريم", ads:"إعلانات سيفن تاتش", francais:"الفرنسية", products:"المنتجات الرقمية" };
function pfField(){
  const f = localStorage.getItem("orb-from"), b = $("#authPf");
  const on = f && b && b.checked && !$("#pfRow").classList.contains("hidden");
  localStorage.removeItem("orb-from");
  return on ? { platforms: [f] } : {};
}
function showPf(){
  const f = localStorage.getItem("orb-from"), r = $("#pfRow");
  if (!r) return;
  if (f && authMode==="up" && PF_NAMES[f]){ $("#pfTxt").textContent = "سجّل خدمة «"+PF_NAMES[f]+"» في حسابي (اختياري، شيل العلامة لو لا تريد)"; r.classList.remove("hidden"); } else r.classList.add("hidden");
}
// capture invite ref for signup attribution
try{
  const ref = new URLSearchParams(location.search).get("ref");
  if (ref) localStorage.setItem("orb-ref", ref);
  const frm = new URLSearchParams(location.search).get("from");
  if (frm && /^(sotafly|7tach|school|quran|ads|francais|products)$/.test(frm)) localStorage.setItem("orb-from", frm);
  const ic = new URLSearchParams(location.search).get("c");
  if (ic) localStorage.setItem("orb-code", ic);
  /* SOTAJOIN 20261203: ?join=1 now shows the one-tap join chip; the full form stays available via the Join button */
}catch(e){}

// ---------- views / tabs ----------
const views = { home: $("#viewHomeWrap"), apps: $("#viewApps"), tach: $("#viewTach"), sota: $("#viewSota"), live: $("#viewLive"), admin: $("#viewAdmin") };

// ---------- platforms hub: every platform inside Sotamochi, one tap to open or install ----------
const HUB = [
  ["🧭","كل الخدمات","كل خدماتنا في صفحة واحدة","/platforms/"],
  ["🎮","مورا","لعبة الأطفال","/mora/"],
  ["🧸","أموش","ألعاب الصور والأشكال للصغار","/amoush/"],
  ["🌿","روفان","لعبة عالمية للجميع","/rovan/"],
  ["🎓","سوتاموتشي مدرستي","منهج دراسي لكل المواد","https://sotamochi.pages.dev/apps/school/"],
  ["img:/assets/icons/seven-touch.png","سيفن تاتش الإلكترونية","منتجات وخدمات الشركاء","https://sotamochi.pages.dev/apps/7tach/","c"],
  ["✈️","سوتافلاي الإلكترونية","للشركات والمصانع","https://sotamochi.pages.dev/apps/7tach/","c"],
  ["📣","إعلانات سوتا","أعلن عن نشاطك أمام جمهور حقيقي","https://sotamochi.pages.dev/apps/ads/"],
  ["🇫🇷","سوتاموتشي الفرنسية","تعلّم الفرنسية","https://sotamochi.pages.dev/apps/french/"],
  ["📖","سوتاموتشي للقرآن الكريم","حفظ وتجويد وعربية","https://sotamochi.pages.dev/apps/quran/"]
];
const HUBT = {
 en:{pill:"Intermediary",all:["All platforms","All our platforms on one page"],"مورا":["Mora","Kids' game"],"أموش":["Amoush","Picture and shape games for little ones"],"روفان":["Rovan","A game for everyone"],"سوتاموتشي مدرستي":["Sotamochi Madrasati platform","Curriculum for all subjects"],"سيفن تاتش الإلكترونية":["Seven Touch electronic platform","Partners' products and services"],"سوتافلاي الإلكترونية":["Sotafly electronic platform","For companies and factories"],"إعلانات سوتا":["Sota Ads","Advertise to a real audience"],"سوتاموتشي الفرنسية":["Sotamochi French platform","Learn French"],"سوتاموتشي للقرآن الكريم":["Sotamochi Quran Kareem platform","Memorisation, tajweed and Arabic"],ttl:"Our platforms",intro:"All platforms are here. Tap Open to see one inside Sotamochi, or Install to get its icon on your screen.",open:"Open",ins:"Install"},
 fr:{pill:"Intermédiaire",all:["Toutes les plateformes","Toutes nos plateformes sur une page"],"مورا":["Mora","Jeu pour enfants"],"أموش":["Amoush","Jeux d'images et de formes pour les petits"],"روفان":["Rovan","Un jeu pour tous"],"سوتاموتشي مدرستي":["Plateforme Sotamochi Madrasati","Programme scolaire pour toutes les matières"],"سيفن تاتش الإلكترونية":["Plateforme électronique Seven Touch","Produits et services des partenaires"],"سوتافلاي الإلكترونية":["Plateforme électronique Sotafly","Pour les entreprises et les usines"],"إعلانات سوتا":["Annonces Sota","Faites-vous connaître d'un vrai public"],"سوتاموتشي الفرنسية":["Plateforme Sotamochi Français","Apprendre le français"],"سوتاموتشي للقرآن الكريم":["Plateforme Sotamochi Coran Kareem","Mémorisation, tajwid et arabe"],ttl:"Nos plateformes",intro:"Toutes les plateformes sont ici. Touchez Ouvrir pour en voir une dans Sotamochi, ou Installer pour avoir son icône.",open:"Ouvrir",ins:"Installer"},
 es:{pill:"Intermediario",all:["Todas las plataformas","Todas nuestras plataformas en una página"],"مورا":["Mora","Juego infantil"],"أموش":["Amoush","Juegos de imágenes y formas para los pequeños"],"روفان":["Rovan","Un juego para todos"],"سوتاموتشي مدرستي":["Plataforma Sotamochi Madrasati","Currículo de todas las materias"],"سيفن تاتش الإلكترونية":["Plataforma electrónica Seven Touch","Productos y servicios de socios"],"سوتافلاي الإلكترونية":["Plataforma electrónica Sotafly","Para empresas y fábricas"],"إعلانات سوتا":["Anuncios Sota","Anúnciate ante un público real"],"سوتاموتشي الفرنسية":["Plataforma Sotamochi Francés","Aprende francés"],"سوتاموتشي للقرآن الكريم":["Plataforma Sotamochi Corán Kareem","Memorización, tayuid y árabe"],ttl:"Nuestras plataformas",intro:"Todas las plataformas están aquí. Toca Abrir para verla dentro de Sotamochi o Instalar para tener su icono.",open:"Abrir",ins:"Instalar"},
 tr:{pill:"Aracı",all:["Tüm platformlar","Tüm platformlarımız tek sayfada"],"مورا":["Mora","Çocuk oyunu"],"أموش":["Amoush","Küçükler için resim ve şekil oyunları"],"روفان":["Rovan","Herkes için bir oyun"],"سوتاموتشي مدرستي":["Sotamochi Madrasati platformu","Tüm dersler için müfredat"],"سيفن تاتش الإلكترونية":["Seven Touch elektronik platformu","Ortakların ürün ve hizmetleri"],"سوتافلاي الإلكترونية":["Sotafly elektronik platformu","Şirketler ve fabrikalar için"],"إعلانات سوتا":["Sota İlanları","Gerçek bir kitleye ulaşın"],"سوتاموتشي الفرنسية":["Sotamochi Fransızca platformu","Fransızca öğrenin"],"سوتاموتشي للقرآن الكريم":["Sotamochi Kur'an-ı Kerim platformu","Ezber, tecvit ve Arapça"],ttl:"Platformlarımız",intro:"Tüm platformlar burada. Sotamochi içinde görmek için Aç, simgesini eklemek için Yükle'ye dokunun.",open:"Aç",ins:"Yükle"}
};
function hubTx(a){ const L = HUBT[LANG]; if (!L) return {n:a[1],d:a[2]}; const x = a[1]==="كل الخدمات" ? L.all : L[a[1]]; return x ? {n:x[0],d:x[1]} : {n:a[1],d:a[2]}; }
function renderHub(){
  const el = views.apps; if (el.dataset.loaded) return; el.dataset.loaded = 1;
  el.innerHTML = `<div class="col" style="width:100%"><div class="card"><h2 style="margin-top:0">${HUBT[LANG]?HUBT[LANG].ttl:"خدماتنا"}</h2><p class="muted">${HUBT[LANG]?HUBT[LANG].intro:"كل الخدمات هنا. اضغط «افتح» لتراها داخل سوتاموتشي، أو «ثبّت» لتحصل على أيقونتها على شاشتك."}</p>
  <div id="hubGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px">${HUB.map((a,i)=>`<div class="card" style="margin:0;text-align:center;background:linear-gradient(160deg,#fff,#efeafd);border:1px solid #cfc4f4;border-radius:18px;box-shadow:0 4px 14px rgba(59,42,133,.12)"><div style="font-size:34px">${a[0].startsWith("img:")?`<img src="${a[0].slice(4)}" alt="" width="56" height="56" style="border-radius:12px;vertical-align:middle">`:a[0]}</div><b style="display:block;font-size:17px;color:#3b2a85;margin-top:4px">${esc(hubTx(a).n)}</b>${a[4]?`<div style="display:inline-block;margin:6px 0 2px;padding:2px 10px;border-radius:12px;background:#0F9D8A;color:#fff;font-size:12px;font-weight:700">${HUBT[LANG]?HUBT[LANG].pill:"وساطة وعرض"}</div>`:""}<div class="muted" style="font-size:13px;min-height:36px">${esc(hubTx(a).d)}</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-hopen="${i}" style="flex:1">${HUBT[LANG]?HUBT[LANG].open:"افتح"}</button><button class="btn" data-hins="${i}" style="flex:1">⬇️ ${HUBT[LANG]?HUBT[LANG].ins:"ثبّت"}</button></div></div>`).join("")}</div></div>
  <div class="card hidden" id="hubFrame" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b id="hubT"></b><span><button class="btn" id="hubNew">فتح في صفحة كاملة</button> <button class="btn" id="hubX">إغلاق</button></span></div><iframe id="hubIf" class="appframe" title="platform" style="margin-top:8px"></iframe></div></div>`;
  try{const cd=document.createElement('div');cd.style.cssText='width:100%;margin-top:12px';el.firstElementChild.appendChild(cd);const sc=document.createElement('script');sc.src='/channels.js?v=1';sc.onload=()=>window.sotaChannels(cd);document.head.appendChild(sc)}catch(e){}
  const abs = u => u.startsWith("/") ? location.origin + u : u;
  el.querySelectorAll("[data-hopen]").forEach(b => b.onclick = () => { const a = HUB[+b.dataset.hopen]; $("#hubT").textContent = hubTx(a).n; $("#hubIf").src = abs(a[3]); $("#hubNew").onclick = () => window.open(abs(a[3]), "_blank", "noopener"); $("#hubFrame").classList.remove("hidden"); $("#hubFrame").scrollIntoView({behavior:"smooth"}); });
  el.querySelectorAll("[data-hins]").forEach(b => b.onclick = () => { const a = HUB[+b.dataset.hins]; window.open(abs(a[3]) + (abs(a[3]).includes("?")?"&":"?") + "install=1&s=sotamochi", "_blank", "noopener"); try{window.sevenAct&&window.sevenAct("install")}catch(e){} });
  $("#hubX").onclick = () => { $("#hubIf").src = "about:blank"; $("#hubFrame").classList.add("hidden"); };
}
function switchView(v){
  Object.entries(views).forEach(([k,el]) => el.classList.toggle("hidden", k!==v));
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.v===v));
}
$$(".tab").forEach(t => t.onclick = () => {
  const v = t.dataset.v;
  if (v==="tach" && !views.tach.dataset.loaded){ views.tach.innerHTML = `<iframe class="appframe" src="${APP_URLS.tach}" title="سيفن تاتش"></iframe>`; views.tach.dataset.loaded = 1; }
  if (v==="sota" && !views.sota.dataset.loaded){ views.sota.innerHTML = `<iframe class="appframe" src="${APP_URLS.sota}" title="SOTAFLY"></iframe>`; views.sota.dataset.loaded = 1; }
  if (v==="apps") renderHub();
  if (v==="admin") loadAdmin();
  if (v==="live") initLive();
  switchView(v);
});
{ const tp = $("#tachPill"); if (tp) tp.onclick = () => $('[data-v="tach"]').click(); }
$("#sotaPill").onclick = () => { if (window.sotaTab) window.sotaTab('/apps/sotafly/'); else location.href = '/apps/sotafly/'; };
$("#livePill").onclick = () => $('[data-v="live"]').click();

// ---------- LIVE room ----------
let liveInited = false;
const SOTA_FAQ = [
  { k:["ما هو","اوربست","orbest","خدمة"], a: `${BRAND} مجتمعنا الجديد: انشر عروضك وطلباتك، وتابع بثّنا المباشر، وكل تطبيقاتنا (سيفن تاتش للأفراد وSOTAFLY للشركات) في مكان واحد.` },
  { k:["سجل","حساب","انضم"], a: "اضغط «انضم الآن» أعلى الصفحة، أدخل اسمك وبريدك وكلمة المرور، وابدأ النشر فوراً." },
  { k:["عمولة","نسبة","رسوم","فلوس","دفع"], a: "الخدمة وسيط عرض فقط ولا تمس أموال العملاء إطلاقًا." },
  { k:["بث","لايف","مباشر"], a: "بثّنا المباشر دائم في هذه الغرفة: نشرح طريقة العمل ونُجيب على أسئلتكم. إن لم يكن الفيديو يعمل الآن، تابع الدردشة — الإدارة وسوتا موجودان." },
  { k:["7tach","سبع","تاش"], a: "سيفن تاتش تطبيقنا للأفراد والتجزئة: انشر طلبك أو عرضك وتواصل مباشرة. افتحه من تبويب سيفن تاتش بالأعلى." },
  { k:["sotafly","سوتافلاي","مصانع"], a: "SOTAFLY موقع إلكتروني ذكي للشركات والمصانع. افتحه من تبويب SOTAFLY بالأعلى." },
  { k:["اعلان","أعلن","إعلان"], a: "اطلب حملة إعلانية من بطاقة «حملاتك الإعلانية» في صفحتك الرئيسية، وترسل لك الإدارة عرض السعر أولاً، فلا يُنشر شيء قبل موافقتك." },
  { k:["ثقة","امان","أمان","ضمان"], a: "التواصل بين الطرفين متاح داخل الخدمة عبر الرسائل، والدفع يتم بين الطرفين مباشرة، والخدمة لا تمس الأموال. نظام التقييم والشكاوى يحمي الجميع." }
];
function sotaAnswer(q){
  const t = q.toLowerCase();
  for (const f of SOTA_FAQ) if (f.k.some(k => t.includes(k))) return f.a;
  return `سؤال وجيه! أنا «سوتاموتشي» مساعد ${BRAND} بالقواعد الآن. أجيب عن: التسجيل، البث، سيفن تاتش، SOTAFLY، الإعلانات، الأمان. وإن لم أعرف، ترد عليك الإدارة هنا في الدردشة.`;
}
function addChatMsg(name, text, cls){
  const box = $("#liveChat");
  const el = document.createElement("div");
  el.className = "chat-msg " + (cls||"");
  el.innerHTML = `<b>${esc(name)}:</b> ${esc(text)}`;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
  while (box.children.length > 80) box.removeChild(box.firstChild);
}
async function initLive(){
  if (liveInited) return; liveInited = true;
  // live config (embed URL / status), admin-editable
  cfgLive(s => {
    const c = s.data() || {};
    $("#liveStatus").dataset.t = esc(c.title||""); if (window.__paintLive) window.__paintLive();
    const player = $("#livePlayer");
    const tkOld = document.getElementById("liveTk"); if (tkOld) tkOld.remove();
    if (c.isLive && /^https:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//.test(c.tiktokUrl||"")){ const a = document.createElement("a"); a.id = "liveTk"; a.href = c.tiktokUrl; a.target = "_blank"; a.rel = "noopener"; a.textContent = "شاهد بثنا في الفيديوهات القصيرة"; a.style.cssText = "display:block;text-align:center;background:#111;color:#fff;border-radius:12px;padding:12px;font-weight:700;text-decoration:none;margin:8px 0"; player.parentElement.appendChild(a); }
    if (c.isLive && /^https:\/\/www\.youtube\.com\/embed\//.test(c.embedUrl||"")){
      player.innerHTML = `<iframe class="liveframe" src="${esc(c.embedUrl)}" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture"></iframe>`;
    } else if (c.isLive && /^https:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//.test(c.tiktokUrl||"")){
      player.innerHTML = `<div class="live-off"><div style="font-size:48px">🎵</div><b>بثّنا الآن في الفيديوهات القصيرة</b></div>`;
    } else {
      player.innerHTML = `<div class="live-off"><div style="font-size:48px">🎙️</div><b>بثّنا يبدأ قريباً</b><p class="mini-note">الدردشة الحية تعمل الآن — اسأل سوتا أو الإدارة.</p></div>`;
    }
  });
  // chat
  onSnapshot(query(collection(db,"liveChat"), orderBy("at","asc"), limit(30)), s => {
    const box = $("#liveChat"); box.innerHTML = "";
    s.docs.forEach(d => { const m = d.data(); addChatMsg(m.name, m.text, m.role==="admin" ? "admin-msg" : ""); });
    if (!s.docs.length) box.innerHTML = `<div class="mini-note" style="padding:8px">أول من يكتب يفتتح المجلس 👋</div>`;
  });
  $("#liveSend").onclick = sendLive;
  $("#liveInput").addEventListener("keydown", e => { if (e.key === "Enter") sendLive(); });
  $("#sotaAsk").onclick = askSota;
  $("#sotaInput").addEventListener("keydown", e => { if (e.key === "Enter") askSota(); });
  // admin: set embed url
  if ($("#liveSetBtn")) $("#liveSetBtn").onclick = async () => {
    const embedUrl = $("#liveEmbedUrl").value.trim(), title = $("#liveTitle").value.trim();
    const isLive = !!($("#liveOnAir")||{}).checked;
    await setDoc(doc(db,"config","live"), { embedUrl, title, isLive, updatedAt: serverTimestamp() }, { merge:true });
    toast("حُدّث البث ✅");
  };
}
async function sendLive(){
  if (!me){ openAuth("up"); return; }
  const inp = $("#liveInput"), t = inp.value.trim(); if (!t) return;
  await addDoc(collection(db,"liveChat"), { uid: me.uid, name: me.displayName||"عضو", text: t, role: isOwner(me)?"admin":"member", at: serverTimestamp() }); try{ window.sevenLiveMsg && window.sevenLiveMsg(); }catch(e){}
  inp.value = "";
}
async function askSota(){
  const inp = $("#sotaInput"), q = inp.value.trim(); if (!q) return;
  addChatMsg(me?.displayName || "زائر", q, "");
  const a = sotaAnswer(q);
  setTimeout(() => addChatMsg("سوتا 🤖", a, "sota-msg"), 400);
  inp.value = "";
}

// ---------- admin dashboard ----------
const PROFIT_MODELS = [
  ["💠 الصفقات", "الخدمة وسيط عرض فقط ولا تحتفظ بأموال أحد، والتحويل مباشر بين الطرفين — بلا بوابات دفع."],
  ["📣 إعلانات مميزة", "بطاقة «إعلان» داخل الفيد + ظهور أول. تُحصَّل يدوياً بالاتفاق. (المكان جاهز في الفيد)"],
  ["🔴 رعاية البث", "ذكر/شعار الراعي داخل البث الدائم وغرفة الدردشة."],
  ["⭐ شارات شركات موثوقة", "اشتراك شهري بسيط لشارة «موثوق» على حسابات الشركات (يدوي حتى توفر بوابة)."],
  ["🚚 خدمات وساطة", "تنسيق شحن/توريد بين الطرفين مقابل رسوم خدمة ثابتة."]
];
async function loadAdmin(){
  if (!me || !isOwner(me)){ views.admin.innerHTML = `<div class="card empty"><div class="big">🔒</div><h4>للمدير فقط</h4></div>`; return; }
  try {
    const [users, postsc, site] = await Promise.all([
      membersCount(true).then(c => ({ data: () => ({ count: c }) })), getCountFromServer(collection(db,"posts")), getDoc(doc(db,"counters","site"))
    ]);
    $("#adUsers").textContent = users.data().count;
    $("#adPosts").textContent = postsc.data().count;
    $("#adVisits").textContent = (site.data()?.visits) || 0;
  } catch(e){}
  $("#profitList").innerHTML = PROFIT_MODELS.map(([t,d]) => `<div class="profit-item"><b>${t}</b><span>${d}</span></div>`).join("");
  loadAccounting();
  loadMembersAdmin();
  loadModeration();
  loadCharts();
  loadAdminPhase7();
}
async function loadMembersAdmin(){
  try{
    const s = await getDocs(query(collection(db,"users"), limit(50)));
    s.docs.forEach(d => { const x = d.data(); mirrorPublic(d.id, { name: x.name || "", joinedAt: x.joinedAt, ratingAvg: x.ratingAvg || 0, ratingCount: x.ratingCount || 0, completedOrders: x.completedOrders || 0, activeOrders: x.activeOrders || 0, pageOn: !!x.pageOn, pageBio: x.pageBio || "", pageLive: x.pageLive || "", pageVideos: x.pageVideos || [], pageHidden: !!x.pageHidden, role: x.role || "member", partner: x.partner }); });
    const rows = s.docs.map(d=>({id:d.id, ...d.data()})).sort((a,b)=>((b.joinedAt?.seconds||0)-(a.joinedAt?.seconds||0)));
    $("#adMembers").innerHTML = rows.length ? rows.map(u => `<tr>
      <td>${esc(u.name||"—")}</td><td dir="ltr">${esc(u.email||"")}</td><td>${u.joinedAt?timeAgo(u.joinedAt):"—"}</td>
      <td>${u.role||"member"}${u.partnerStatus==="pending"?" · 🤝":""}${u.status==="suspended"?" · ⛔":""}</td><td>${u.invitedBy? "📨 دعوة":"—"}</td>
      <td><button class="pact blk-btn" data-uid="${u.id}">${t("حظر")}</button> <button class="pact unblk-btn" data-uid="${u.id}">${t("فك الحظر")}</button></td></tr>`).join("") : `<tr><td colspan="6" class="mini-note">لا أعضاء بعد.</td></tr>`;
  }catch(e){ $("#adMembers").innerHTML = `<tr><td colspan="4" class="mini-note">تعذر التحميل.</td></tr>`; }
}
async function loadModeration(){
  try{
    const s = await getDocs(query(collection(db,"posts"), orderBy("createdAt","desc"), limit(12)));
    $("#adMod").innerHTML = s.docs.length ? s.docs.map(d => { const p = d.data(); return `<div class="mod-row">
      <span class="mod-t"><b>${esc(p.name||"")}</b>: ${esc((p.text||"📷/🎬").slice(0,60))}</span>
      <span class="notif-s">${timeAgo(p.createdAt)} · ❤️${p.likeCount||0} 💬${p.commentCount||0}</span>
      <button class="pact mod-del" data-id="${d.id}">🗑️</button></div>`; }).join("") : `<div class="mini-note">لا محتوى للمراجعة.</div>`;
  }catch(e){ $("#adMod").innerHTML = `<div class="mini-note">تعذر التحميل.</div>`; }
}
async function loadCharts(){
  try{
    const s = await getDocs(query(collection(db,"posts"), limit(100)));
    const bySec = {}, byCountry = {};
    s.docs.forEach(d => { const p=d.data(); bySec[p.section||"post"]=(bySec[p.section||"post"]||0)+1; if(p.country) byCountry[p.country]=(byCountry[p.country]||0)+1; });
    const secNames = Object.fromEntries(SECTIONS.map(s=>[s[0],s[2]]));
    const bar = (obj, names) => { const max = Math.max(1, ...Object.values(obj));
      return Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v]) => `<div class="bar-row"><span class="bar-l">${esc(names?.[k]||k)}</span><div class="bar"><i style="width:${Math.round(v/max*100)}%"></i></div><b>${v}</b></div>`).join("") || `<div class="mini-note">لا بيانات بعد.</div>`; };
    $("#adChartSec").innerHTML = bar(bySec, secNames);
    $("#adChartCountry").innerHTML = bar(byCountry);
  }catch(e){}
}
async function loadAccounting(){
  const s = await getDocs(query(collection(db,"accounting"), orderBy("createdAt","desc"), limit(50)));
  const rows = s.docs.map(d => ({ id:d.id, ...d.data() }));
  const totals = {};
  rows.forEach(r => { const k = r.currency||"SAR"; totals[k] = (totals[k]||0) + (r.status==="reviewed" ? (r.amount||0) : 0); });
  var _a1 = Object.keys(totals).length
    ? Object.entries(totals).map(([k,v]) => `<div class="counter"><b>${v.toLocaleString("ar")}</b><span>${k} (مراجع)</span></div>`).join("")
    : `<div class="mini-note">لا سجلات بعد.</div>`;
  var _a2 = rows.length ? rows.map(r => `<tr>
    <td>${esc(r.app||"")}</td><td>${esc(r.type||"")}</td><td>${(r.amount||0).toLocaleString("ar")} ${esc(r.currency||"")}</td>
    <td>${esc(r.note||"")}</td>
    <td><button class="btn sm ${r.status==="reviewed"?"":"gold"} acc-rev" data-id="${r.id}">${r.status==="reviewed"?"✅ مراجَع":"📝 مسودة — راجعها"}</button></td>
    <td><button class="pact acc-del" data-id="${r.id}">🗑️</button></td></tr>`).join("")
    : `<tr><td colspan="6" class="mini-note">أضف أول سجل من النموذج أعلاه (مسودة حتى يراجعها المحاسب).</td></tr>`;
}
var _a3 = async () => {
  if (!me || !isOwner(me)) return;
  const amount = parseFloat($("#accAmount").value);
  if (!amount){ toast("أدخل المبلغ"); return; }
  await addDoc(collection(db,"accounting"), {
    app: $("#accApp").value, type: $("#accType").value, amount,
    currency: $("#accCurrency").value.trim() || "SAR", note: $("#accNote").value.trim(),
    status: "draft", createdAt: serverTimestamp()
  });
  $("#accAmount").value = ""; $("#accNote").value = "";
  toast("سُجّل كمسودة 📝"); loadAccounting();
};
$("#viewAdmin").addEventListener("click", async e => {
  const rev = e.target.closest(".acc-rev"), del = e.target.closest(".acc-del"), md = e.target.closest(".mod-del");
  if (md){ if (confirm("حذف هذا المنشور نهائياً؟")){ await deleteDoc(doc(db,"posts",md.dataset.id)); loadModeration(); loadCharts(); toast("حُذف المنشور"); } return; }
  if (rev){
    const cur = rev.textContent.includes("مراجَع") ? "draft" : "reviewed";
    await updateDoc(doc(db,"accounting",rev.dataset.id), { status: cur });
    loadAccounting();
  }
  if (del){ if (confirm("حذف السجل؟")){ await deleteDoc(doc(db,"accounting",del.dataset.id)); loadAccounting(); } }
});



// ---------- member page (free: embeds only, no stored video) ----------
function parseMedia(raw){
  try{
    const u = new URL(String(raw).trim()); if (u.protocol !== "https:") return null;
    const h = u.hostname.replace(/^www\.|^m\./,"");
    let id = null;
    if (h === "youtu.be") id = u.pathname.slice(1).split("/")[0];
    else if (h === "youtube.com"){
      if (u.pathname === "/watch") id = u.searchParams.get("v");
      else { const m = u.pathname.match(/^\/(shorts|live|embed)\/([\w-]{11})/); if (m) id = m[2]; }
    }
    if (id && /^[\w-]{11}$/.test(id)) return { k:"yt", id, url:"https://www.youtube.com/watch?v="+id, src:"https://www.youtube-nocookie.com/embed/"+id };
    if (h === "tiktok.com"){
      const m = u.pathname.match(/\/video\/(\d{8,25})/);
      if (m) return { k:"tt", id:m[1], url:u.origin+u.pathname, src:"https://www.tiktok.com/embed/v2/"+m[1] };
      if (/^\/@[\w.\-]{1,40}(\/live)?\/?$/.test(u.pathname)) return { k:"ttl", url:u.origin+u.pathname };
    }
  }catch(e){}
  return null;
}
function mediaHtml(raw){
  const m = parseMedia(raw); if (!m) return "";
  if (m.k === "ttl") return `<a class="btn sm btn-brand" target="_blank" rel="noopener noreferrer" href="${esc(m.url)}">🎵 ${t("افتح صفحة الفيديوهات القصيرة")}</a>`;
  return `<div class="mp-frame ${m.k}"><iframe src="${esc(m.src)}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups" allow="encrypted-media; picture-in-picture; fullscreen" title="video"></iframe></div>`;
}
function memberPageHtml(u, uid, mine){
  if (u.pageHidden) return mine ? `<div class="mini-note">صفحتك مخفية من الإدارة.</div>` : "";
  if (!u.pageOn) return mine ? `<div class="mini-note" style="margin:8px 0">صفحتك خاصة الآن. فعّلها من «🎬 صفحتي» لتظهر للجميع.</div>` : "";
  const live = u.pageLive ? mediaHtml(u.pageLive) : "";
  const vids = (u.pageVideos||[]).slice(0,6).map(mediaHtml).filter(Boolean).join("");
  return `<div class="mp-box">
    ${u.pageBio ? `<div class="post-text" style="margin-bottom:8px">${esc(u.pageBio)}</div>` : ""}
    ${live ? `<h4 style="margin:8px 0 4px">🔴 ${t("بث")}</h4>${live}` : ""}
    ${vids ? `<h4 style="margin:10px 0 4px">🎬 الفيديوهات</h4>${vids}` : ""}
    <div style="display:flex;gap:6px;margin:10px 0"><button class="btn sm mp-share" data-uid="${uid}" data-name="${esc(u.name||"عضو")}">🔗 مشاركة</button>${mine ? "" : `<button class="btn sm mp-report" data-uid="${uid}">🚩 إبلاغ</button>`}</div>
  </div>`;
}
function renderPageEdit(){
  if (!me) return;
  getDoc(doc(db,"users",me.uid)).then(d => {
    const u = d.data() || {};
    $("#profileBody").innerHTML = `
      <h4 style="margin:0 0 8px">🎬 صفحتي</h4>
      <label style="display:flex;gap:8px;align-items:center;margin-bottom:10px"><input type="checkbox" id="mpOn" ${u.pageOn?"checked":""}> أظهر صفحتي للجميع (الاسم: ${esc(u.name||"عضو")})</label>
      <div class="field"><label>نبذة قصيرة</label><textarea id="mpBio" rows="3" maxlength="300">${esc(u.pageBio||"")}</textarea></div>
      <div class="field"><label>رابط بث مباشر (يوتيوب أو فيديوهات قصيرة)</label><input id="mpLive" dir="ltr" maxlength="200" value="${esc(u.pageLive||"")}" placeholder="https://www.youtube.com/watch?v=..."></div>
      <div class="field"><label>روابط فيديوهاتك (رابط في كل سطر، حتى 6)</label><textarea id="mpVids" dir="ltr" rows="4">${esc((u.pageVideos||[]).join("\n"))}</textarea></div>
      <div class="mini-note">المسموح فقط روابط يوتيوب والفيديوهات القصيرة. الفيديو يبقى على موقعه ولا نخزّنه. أنت مسؤول عما تنشره، ويمكن للأعضاء الإبلاغ عنه وللإدارة إخفاؤه. المحتوى المولّد بالذكاء الاصطناعي يُذكر أنه كذلك.</div>
      <button class="btn btn-brand" id="mpSave" style="width:100%;margin-top:8px">حفظ</button>`;
    $("#mpSave").onclick = async () => {
      const live = $("#mpLive").value.trim();
      if (live && !parseMedia(live)) return toast("رابط البث غير مقبول");
      const vids = $("#mpVids").value.split(/\n+/).map(x=>x.trim()).filter(Boolean).slice(0,6);
      if (vids.some(v => !parseMedia(v))) return toast("أحد روابط الفيديو غير مقبول");
      await setDoc(doc(db,"users",me.uid), { pageOn: $("#mpOn").checked, pageBio: $("#mpBio").value.trim().slice(0,300), pageLive: live, pageVideos: vids.map(v=>parseMedia(v).url) }, { merge:true }); mirrorPublic(me.uid,{ pageOn: $("#mpOn").checked, pageBio: $("#mpBio").value.trim().slice(0,300), pageLive: live, pageVideos: vids.map(v=>parseMedia(v).url) });
      toast("تم الحفظ ✅"); openProfile(me.uid);
    };
  });
}

// ---------- profiles ----------
async function openProfile(uid){
  if (!uid) return;
  const modal = $("#profileModal");
  $("#profileBody").innerHTML = `<div class="mini-note" style="padding:20px">جارِ التحميل...</div>`;
  modal.classList.remove("hidden");
  try{
    const u = await pubUser(uid);
    const mine = me && me.uid === uid;
    const EMPTY = { docs: [], exists: () => false, data: () => ({}) };
    const [pq, pp, rv, pdx] = await Promise.all([
      getDocs(query(collection(db,"posts"), where("uid","==",uid), limit(30))).catch(()=>EMPTY),
      getDoc(doc(db,"partnerProfiles",uid)).catch(()=>EMPTY),
      getDocs(query(collection(db,"reviews"), where("toUid","==",uid), limit(30))).catch(()=>EMPTY),
      getDoc(doc(db,"partnerDocs",uid)).catch(()=>EMPTY)
    ]);
    const prof = pp.exists() ? pp.data() : null;
    const reviews = rv.docs.map(d => d.data()).sort((a,b)=>((b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))).slice(0,10);
    const pdocs = pq.docs.sort((a,b)=>((b.data().createdAt?.seconds||0)-(a.data().createdAt?.seconds||0))).slice(0,12);
    const rows = pdocs.map(d => { const p = d.data(); const k = KINDS[p.kind]||KINDS.post;
      return `<div class="prof-post"><span class="kind-tag ${k.c}">${k.ic}</span> <span>${esc((p.text||"📷 صورة").slice(0,90))}</span><span class="notif-s">${timeAgo(p.createdAt)}</span></div>`; }).join("");
    const starRow = n => "★★★★★".slice(0,n) + "☆☆☆☆☆".slice(0, 5-n);
    const hasDocs = pdx.exists() && (pdx.data().docs||[]).length > 0;
    const completedN = u.completedOrders || 0;
    const isNew = (prof || u.partner) && u.joinedAt && (Date.now()/1000 - (u.joinedAt.seconds||0) < 30*86400);
    const badges = [];
    if (prof || u.partner) badges.push("✅ " + t("بيانات مؤكدة"));
    if (hasDocs) badges.push("📄 " + t("مستندات مرفوعة"));
    if (completedN >= 1) badges.push("🏅 " + t("طلبات مكتملة") + " " + completedN);
    if (isNew) badges.push("🌱 " + t("شريك جديد"));
    if (u.role === "admin") badges.push("👑 مدير الخدمة");
    $("#profileBody").innerHTML = `
      <div class="prof-head">
        <div class="post-ava" style="width:56px;height:56px;font-size:24px">${esc((u.name||"؟").charAt(0))}</div>
        <div><div style="font-weight:800;font-size:18px">${esc(u.name||"عضو")}</div>
        <div class="notif-s">${t("عضو")} ${u.joinedAt ? timeAgo(u.joinedAt) : ""} · ${pdocs.length} ${t("منشور")}${u.ratingAvg ? ` · ⭐ ${u.ratingAvg} (${u.ratingCount||0})` : ""}</div></div>
      </div>
      ${badges.length ? `<div class="badge-row">${badges.map(b=>`<span class="badge-chip">${b}</span>`).join("")}</div>` : ""}
      ${isNew && !mine ? `<div class="mini-note" style="margin:2px 0 6px">💡 ${t("ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط")}</div>` : ""}
      <div style="display:flex;gap:6px;margin:10px 0">
        ${mine ? `<button class="btn sm" id="profEdit">✏️ ${t("تعديل ملفي التجاري")}</button><button class="btn sm btn-brand" id="mpEdit">🎬 صفحتي</button>` : ""}
        ${!mine && me ? `<button class="btn sm btn-brand prof-msg" data-uid="${uid}" data-name="${esc(u.name||"عضو")}">💬 ${t("مراسلة")}</button>` : ""}
      </div>
      ${mine ? `<div class="mini-note" style="margin-bottom:10px">هذا ملفك كما يراه الأعضاء.</div>` : ""}
      ${prof && prof.bio ? `<div class="post-text" style="margin-bottom:8px">${esc(prof.bio)}</div>` : ""}
      ${prof && prof.photos && prof.photos.length ? `<div class="prof-photos">${prof.photos.map(src => `<img src="${src}" alt="" loading="lazy">`).join("")}</div>` : ""}
      ${prof && prof.services && prof.services.length ? `<h4 style="margin:10px 0 4px">💼 ${t("الخدمات والأسعار")}</h4>${prof.services.map(sv => `<div class="svc-row"><span>${esc(sv.n)}</span><b dir="ltr">${sv.p} ${esc(sv.c||"SAR")}</b></div>`).join("")}` : ""}
      ${prof && prof.hours ? `<div class="notif-s" style="margin-top:6px">🕐 ${t("ساعات العمل")}: ${esc(prof.hours)}</div>` : ""}
      ${u.partner && u.partner.returnPolicy ? `<h4 style="margin:10px 0 4px">↩️ ${t("سياسة الاسترجاع والتبادل")}</h4><div class="notif-s">${esc(u.partner.returnPolicy)}</div>` : ""}
      ${u.partner && u.partner.deliveryPolicy ? `<div class="notif-s" style="margin-top:4px">🚚 ${t("سياسة التسليم")}: ${esc(u.partner.deliveryPolicy)}</div>` : ""}
      ${reviews.length ? `<h4 style="margin:12px 0 4px">⭐ ${t("التقييمات")}</h4>${reviews.map(r => `<div class="rev-row"><span style="color:var(--gold)">${starRow(r.stars||0)}</span> ${esc(r.text||"")}<div class="notif-s">${esc(r.fromName||"")} · <b dir="ltr">${esc(r.orderNumber||"")}</b> · ${timeAgo(r.createdAt)}</div></div>`).join("")}` : ""}
      ${memberPageHtml(u, uid, mine)}
      ${me && isOwner(me) && !mine ? `<button class="btn sm mp-hide" data-uid="${uid}" data-h="${u.pageHidden?1:0}">${u.pageHidden?"إظهار صفحته":"إخفاء صفحته"}</button>` : ""}
      <h4 style="margin:12px 0 6px">${t("أحدث المنشورات")}</h4>
      ${rows || `<div class="mini-note">لا منشورات بعد.</div>`}`;
  }catch(e){ $("#profileBody").innerHTML = `<div class="mini-note" style="padding:20px">تعذّر تحميل الملف.</div>`; }
}

$("#profileBody").addEventListener("click", e => {
  const pm = e.target.closest(".prof-msg");
  if (pm){ $("#profileModal").classList.add("hidden"); openChat(pm.dataset.uid, pm.dataset.name); return; }
  if (e.target.closest("#profEdit")) renderProfileEdit();
  if (e.target.closest("#mpEdit")) renderPageEdit();
  const sh = e.target.closest(".mp-share");
  if (sh){ const url = location.origin + "/?u=" + sh.dataset.uid; if (navigator.share) navigator.share({ title: sh.dataset.name, url }).catch(()=>{}); else { try{ navigator.clipboard.writeText(url); }catch(_){} toast("تم نسخ الرابط"); } return; }
  const hd = e.target.closest(".mp-hide");
  if (hd){ setDoc(doc(db,"users",hd.dataset.uid), { pageHidden: hd.dataset.h !== "1" }, { merge:true }).then(()=>{ mirrorPublic(hd.dataset.uid,{pageHidden: hd.dataset.h !== "1"}); openProfile(hd.dataset.uid); }).catch(()=>toast("تعذّر")); return; }
  const rp = e.target.closest(".mp-report");
  if (rp){ if (!me) return toast("سجّل الدخول للإبلاغ"); const why = prompt("سبب الإبلاغ؟"); if (why && why.trim()) addDoc(collection(db,"complaints"), { postId:"", orderId:"", orderNumber:"", aboutUid: rp.dataset.uid, fromUid: me.uid, fromName: me.displayName||"عضو", reason: ("بلاغ صفحة: "+why.trim()).slice(0,300), status:"new", partnerReply:"", createdAt: serverTimestamp() }).then(()=>toast("وصل بلاغك للإدارة")).catch(()=>toast("تعذّر الإرسال")); return; }
});

function renderProfileEdit(){
  if (!me) return;
  Promise.all([getDoc(doc(db,"partnerProfiles",me.uid)), getDoc(doc(db,"partnerDocs",me.uid))]).then(([pp, pdx]) => {
    const p = pp.exists() ? pp.data() : {};
    let docs = pdx.exists() ? [...(pdx.data().docs||[])] : [];
    $("#profileBody").innerHTML = `
      <div class="field"><label>${t("نبذة عنك وعن عملك")}</label><textarea id="peBio" rows="3" maxlength="500">${esc(p.bio||"")}</textarea></div>
      <div class="field"><label>${t("ساعات العمل")}</label><input id="peHours" maxlength="120" value="${esc(p.hours||"")}" placeholder="9ص - 9م"></div>
      <div class="field"><label>💼 ${t("الخدمات والأسعار")}</label><div id="peSvcs"></div><button class="pact" id="peAddSvc">＋ ${t("أضف خدمة")}</button></div>
      <div class="field"><label>📷 ${t("صور الأعمال")} (≤ 4)</label><input type="file" id="pePhotos" accept="image/*" multiple><div class="prof-photos" id="pePhotoPrev">${(p.photos||[]).map(s => `<img src="${s}" alt="">`).join("")}</div>${(p.photos||[]).length ? `<button class="pact" id="peClearPhotos">🗑 ${t("مسح الصور")}</button>` : ""}</div>
      <div class="field"><label>📄 ${t("مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط")} (≤ 2)</label><input type="file" id="peDocs" accept="image/*" multiple><div class="prof-photos" id="peDocPrev"></div></div>
      <button class="btn btn-brand" id="peSave" style="width:100%">${t("حفظ الملف")}</button>`;
    const svcWrap = $("#peSvcs");
    const addRow = (n="", pr="", c="SAR") => {
      const d = document.createElement("div"); d.className = "svc-edit-row";
      d.innerHTML = `<input class="pe-sn" placeholder="${t("الخدمة")}" maxlength="60" value="${esc(n)}" style="flex:2"><input class="pe-sp" placeholder="${t("السعر")}" dir="ltr" maxlength="20" value="${esc(String(pr))}" style="flex:1"><input class="pe-sc" placeholder="SAR" dir="ltr" maxlength="6" value="${esc(c)}" style="width:64px"><button class="pact pe-del">✕</button>`;
      d.querySelector(".pe-del").onclick = () => d.remove();
      svcWrap.appendChild(d);
    };
    (p.services||[]).forEach(s => addRow(s.n, s.p, s.c));
    if (!(p.services||[]).length) addRow();
    $("#peAddSvc").onclick = () => { if (svcWrap.children.length < 20) addRow(); };
    let photos = [...(p.photos||[])];
    const clearBtn = $("#peClearPhotos");
    if (clearBtn) clearBtn.onclick = () => { photos = []; $("#pePhotoPrev").innerHTML = ""; };
    $("#pePhotos").addEventListener("change", e => {
      [...e.target.files].forEach(f => {
        if (photos.length >= 4 || !f.type.startsWith("image/")) return;
        const img = new Image();
        img.onload = () => {
          const max = 1000; let { width:w, height:h } = img;
          if (w > max || h > max){ const r = Math.min(max/w, max/h); w = Math.round(w*r); h = Math.round(h*r); }
          const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(img, 0, 0, w, h);
          let q = 0.7, data = cv.toDataURL("image/jpeg", q);
          while (data.length > 700000 && q > 0.3){ q -= 0.15; data = cv.toDataURL("image/jpeg", q); }
          if (data.length <= 950000){ photos.push(data); $("#pePhotoPrev").innerHTML = photos.map(s => `<img src="${s}" alt="">`).join(""); }
          URL.revokeObjectURL(img.src);
        };
        img.src = URL.createObjectURL(f);
      });
      e.target.value = "";
    });
    $("#peDocPrev").innerHTML = docs.map(s2 => `<img src="${s2}" alt="">`).join("");
    $("#peDocs").addEventListener("change", e => {
      [...e.target.files].forEach(f => {
        if (docs.length >= 2 || !f.type.startsWith("image/")) return;
        const img = new Image();
        img.onload = () => {
          const max = 800; let { width:w, height:h } = img;
          if (w > max || h > max){ const r = Math.min(max/w, max/h); w = Math.round(w*r); h = Math.round(h*r); }
          const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(img, 0, 0, w, h);
          let q = 0.6, data = cv.toDataURL("image/jpeg", q);
          while (data.length > 380000 && q > 0.25){ q -= 0.1; data = cv.toDataURL("image/jpeg", q); }
          if (data.length <= 450000){ docs.push(data); $("#peDocPrev").innerHTML = docs.map(s2 => `<img src="${s2}" alt="">`).join(""); }
          URL.revokeObjectURL(img.src);
        };
        img.src = URL.createObjectURL(f);
      });
      e.target.value = "";
    });
    $("#peSave").onclick = async () => {
      const services = [...svcWrap.querySelectorAll(".svc-edit-row")].map(r => ({
        n: r.querySelector(".pe-sn").value.trim(),
        p: parseFloat(r.querySelector(".pe-sp").value) || 0,
        c: r.querySelector(".pe-sc").value.trim() || "SAR"
      })).filter(s => s.n).slice(0, 20);
      await setDoc(doc(db,"partnerProfiles",me.uid), {
        uid: me.uid, name: me.displayName || "عضو",
        bio: $("#peBio").value.trim().slice(0,500),
        hours: $("#peHours").value.trim().slice(0,120),
        services, photos, updatedAt: serverTimestamp()
      });
      await setDoc(doc(db,"partnerDocs",me.uid), { uid: me.uid, docs, updatedAt: serverTimestamp() });
      toast(t("تم حفظ ملفك ✅"));
      openProfile(me.uid);
    };
  });
}

// ---------- direct messages (no payments; direct contact only) ----------
let convPeer = null;
function convIdFor(a, b){ return [a, b].sort().join("_"); }
$("#msgBtn").onclick = () => { if (!me){ openAuth("up"); return; } $("#msgModal").classList.remove("hidden"); loadConvs(); };
$("#msgClose").onclick = () => $("#msgModal").classList.add("hidden");
$("#convBack").onclick = () => loadConvs();

async function loadConvs(){
  const box = $("#convList");
  box.classList.remove("hidden");
  $("#convThreadWrap").classList.add("hidden");
  box.innerHTML = `<div class="mini-note">…</div>`;
  try{
    const [fq, tq] = await Promise.all([
      getDocs(query(collection(db,"messages"), where("fromUid","==",me.uid), limit(50))),
      getDocs(query(collection(db,"messages"), where("toUid","==",me.uid), limit(50)))
    ]);
    const byConv = {};
    [...fq.docs, ...tq.docs].forEach(d => { const m = d.data();
      if (!byConv[m.convId] || ((m.createdAt?.seconds||0) > (byConv[m.convId].createdAt?.seconds||0))) byConv[m.convId] = m; });
    const convs = Object.entries(byConv).sort((a,b) => ((b[1].createdAt?.seconds||0)-(a[1].createdAt?.seconds||0)));
    if (!convs.length){ box.innerHTML = `<div class="mini-note">${t("لا رسائل بعد — راسل شريكاً من ملفه.")}</div>`; return; }
    box.innerHTML = convs.map(([cid, m]) => {
      const peerUid = m.fromUid === me.uid ? m.toUid : m.fromUid;
      const peerName = m.fromUid === me.uid ? (m.toName || "عضو") : (m.fromName || "عضو");
      const unread = m.toUid === me.uid && m.read === false;
      return `<div class="conv-row conv-open" data-uid="${peerUid}" data-name="${esc(peerName)}"><span>${unread ? "🔵 " : ""}<b>${esc(peerName)}</b><br><span class="notif-s">${esc((m.text||"").slice(0,50))}</span></span><span class="notif-s">${timeAgo(m.createdAt)}</span></div>`;
    }).join("");
  }catch(e){ box.innerHTML = `<div class="mini-note">—</div>`; }
}

$("#convList").addEventListener("click", e => {
  const r = e.target.closest(".conv-open");
  if (r) openChat(r.dataset.uid, r.dataset.name);
});

async function openChat(uid, name){
  if (!me){ openAuth("up"); return; }
  convPeer = { uid, name };
  $("#msgModal").classList.remove("hidden");
  $("#convList").classList.add("hidden");
  $("#convThreadWrap").classList.remove("hidden");
  $("#convPeer").textContent = name;
  await loadThread();
}

async function loadThread(){
  if (!convPeer) return;
  const cid = convIdFor(me.uid, convPeer.uid);
  const [fq, tq] = await Promise.all([
    getDocs(query(collection(db,"messages"), where("fromUid","==",me.uid), limit(50))),
    getDocs(query(collection(db,"messages"), where("toUid","==",me.uid), limit(50)))
  ]);
  const msgs = [...fq.docs, ...tq.docs].map(d => ({ id: d.id, ...d.data() }))
    .filter(m => m.convId === cid).sort((a,b) => ((a.createdAt?.seconds||0)-(b.createdAt?.seconds||0)));
  const th = $("#convThread");
  th.innerHTML = msgs.length ? msgs.map(m => `<div class="msg-bub ${m.fromUid === me.uid ? "mine" : "theirs"}">${esc(m.text)}<div class="msg-time">${timeAgo(m.createdAt)}</div></div>`).join("")
    : `<div class="mini-note" style="padding:10px">${t("ابدأ المحادثة 👋")}</div>`;
  th.scrollTop = th.scrollHeight;
  msgs.filter(m => m.toUid === me.uid && m.read === false)
    .forEach(m => updateDoc(doc(db,"messages",m.id), { read: true }).catch(() => {}));
}

async function sendMsg(){
  if (!me || !convPeer) return;
  const inp = $("#msgText"), v = inp.value.trim();
  if (!v) return;
  await addDoc(collection(db,"messages"), {
    convId: convIdFor(me.uid, convPeer.uid),
    fromUid: me.uid, fromName: me.displayName || "عضو",
    toUid: convPeer.uid, toName: convPeer.name,
    text: v.slice(0,1000), read: false, createdAt: serverTimestamp()
  });
  inp.value = "";
  loadThread();
}
$("#msgSend").onclick = sendMsg;
$("#msgText").addEventListener("keydown", e => { if (e.key === "Enter") sendMsg(); });

$("#profileClose").onclick = () => $("#profileModal").classList.add("hidden");
window.openProfile = openProfile; // test hook

// ---------- deep link #p=<postId> ----------
let deepLinked = false;
function tryDeepLink(){
  if (deepLinked || !location.hash.startsWith("#p=")) return;
  const id = location.hash.slice(3);
  const el = document.querySelector(`article.post[data-id="${id}"]`);
  if (el){ deepLinked = true; el.scrollIntoView({behavior:"smooth", block:"center"}); el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"), 3000); }
}
setInterval(tryDeepLink, 1200);

// ---------- language + currency switchers ----------
(function(){
  const ls = $("#langSel"), cs = $("#curSel");
  if (ls){ ls.innerHTML = Object.entries(LANGS).map(([k,v]) => `<option value="${k}" ${k===LANG?"selected":""}>${v}</option>`).join("");
    ls.onchange = () => { if (window.__smChoose && window.__smChoose(ls.value)) return; LANG = ls.value; localStorage.setItem("orb-lang", LANG); applyLang(); }; }
  if (cs){ cs.innerHTML = Object.keys(RATES).map(c => `<option ${c===CUR?"selected":""}>${c}</option>`).join("");
    cs.onchange = () => { CUR = cs.value; localStorage.setItem("orb-cur", CUR); renderFeed(); renderPubStats(); const pc = $("#priceCur"); if (pc) pc.value = CUR; }; }
  const pc = $("#priceCur"); if (pc){ pc.innerHTML = Object.keys(RATES).map(c => `<option ${c===CUR?"selected":""}>${c}</option>`).join(""); }
  applyLang();
})();


// ---------- phase 7: terms, orders, complaints, partners, suggestions ----------
const ORDER_STATUS = { new:"بانتظار تأكيد البائع", confirmed:"بانتظار تأكيد الإدارة", approved:"مؤكد", completed:"مكتمل", cancelled:"ملغي" };
const CAMPAIGN_STATUS = { requested:"بانتظار عرض السعر", proposed:"عرض سعر من الإدارة", accepted:"مقبول — بانتظار تأكيد الدفع", paid:"مدفوع — مؤكد", running:"الحملة تعمل", ended:"منتهية", declined:"مرفوضة" };
const DUR_LABELS = { week:"أسبوع", "10days":"١٠ أيام", month:"شهر", year:"سنة" };

async function nextNumber(counterId, prefix){
  const ref = doc(db,"counters",counterId);
  const n = await runTransaction(db, async tx => {
    const s = await tx.get(ref);
    const v = ((s.data()?.next) || 1);
    tx.set(ref, { next: v + 1 }, { merge: true });
    return v;
  });
  return prefix + "-" + String(n).padStart(6, "0");
}

async function createOrder(postId){
  const p = posts.find(x => x.id === postId); if (!p || !me) return;
  let su = {};
  try{ su = await pubUser(p.uid); }catch(e){}
  const ret = (su.partner && su.partner.returnPolicy) || "";
  const isNewSeller = su.joinedAt && (Date.now()/1000 - (su.joinedAt.seconds||0) < 30*86400);
  let ask = `${t("اطلب")}: ${(p.text||"").slice(0,60)}?`;
  ask += `\n\n↩️ ${t("سياسة الاسترجاع والتبادل")}: ${ret || t("لم يحدد الشريك سياسة الاسترجاع بعد")}`;
  if (isNewSeller) ask += `\n\n🌱 ${t("شريك جديد")} — ${t("ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط")}`;
  if (!confirm(ask)) return;
  const completedS = su.completedOrders||0, ratingS = su.ratingAvg||0;
  const cap = 3 + completedS + (ratingS >= 4.5 && completedS >= 5 ? 5 : 0);
  if ((su.activeOrders||0) >= cap){ toast(t("تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً")); return; }
  const pmAns = prompt(`${t("طريقة الدفع")}: 1 = ${t("تحويل موثّق")} · 2 = ${t("الدفع عند الاستلام")}${isNewSeller ? " (🌱 " + t("الدفع عند الاستلام") + " 👍)" : ""}`, isNewSeller ? "2" : "1");
  if (pmAns === null) return;
  const paymentMethod = pmAns.trim() === "2" ? "cod" : "traceable";
  const number = await nextNumber("orders", "ORB");
  const price = p.price || 0, cost = p.purchasePrice || 0;
  const commission = price > 0 ? Math.max(0, Math.round((price - cost) * 0.07 * 100) / 100) : 0;
  await addDoc(collection(db,"orders"), {
    number, postId, postTitle: (p.text||"").slice(0,80),
    buyerUid: me.uid, buyerName: me.displayName || "عضو",
    sellerUid: p.uid, sellerName: p.name || "",
    price, purchasePrice: cost, commission, currency: p.priceCurrency || "SAR",
    paymentMethod,
    status: "new", history: [{ s: "new", at: new Date().toISOString(), by: me.uid }],
    receiptNote: "", approvalNumber: "", createdAt: serverTimestamp(), updatedAt: serverTimestamp()
  });
  toast(`${t("رقم الطلب")} ${number} ✅`);
  await notify(p.uid, `طلب جديد ${number} على عرضك 🤝`);
  loadMyOrders();
}

async function fileComplaint(postId, aboutUid, orderId, orderNumber){
  if (!me){ openAuth("up"); return; }
  const reason = prompt(t("شكوى") + " — " + "اذكر السبب باختصار:");
  if (!reason || !reason.trim()) return;
  await addDoc(collection(db,"complaints"), { postId: postId || "", orderId: orderId || "", orderNumber: orderNumber || "", aboutUid, fromUid: me.uid, fromName: me.displayName || "عضو", reason: reason.trim().slice(0,300), status: "new", partnerReply: "", createdAt: serverTimestamp() });
  if (aboutUid && aboutUid !== me.uid) await notify(aboutUid, `🚩 ${t("شكوى")}${orderNumber ? " " + orderNumber : ""} — ${t("لديك 48 ساعة للرد")}`);
  toast("سُجّلت الشكوى للمراجعة 🚩");
}

async function loadMyOrders(){
  if (!me) return;
  const box = $("#myReqs"); if (!box) return;
  try{
    const [bq, sq] = await Promise.all([
      getDocs(query(collection(db,"orders"), where("buyerUid","==",me.uid), limit(20))),
      getDocs(query(collection(db,"orders"), where("sellerUid","==",me.uid), limit(20)))
    ]);
    const all = [...bq.docs, ...sq.docs].map(d => ({ id: d.id, ...d.data() }))
      .sort((a,b) => ((b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))).slice(0,10);
    const myActive = all.filter(o => o.sellerUid === me.uid && o.status !== "completed" && o.status !== "cancelled").length;
    try{ if (((meProfile||{}).activeOrders||0) !== myActive) await setDoc(doc(db,"users",me.uid), { activeOrders: myActive }, { merge: true }); mirrorPublic(me.uid,{activeOrders:myActive}); }catch(e){}
    let cmpHtml = "";
    try{
      const cs = await getDocs(query(collection(db,"complaints"), where("aboutUid","==",me.uid), limit(20)));
      const open = cs.docs.map(d => ({ id: d.id, ...d.data() })).filter(c => c.status === "new");
      if (open.length) cmpHtml = `<div class="cmp-box">` + open.map(c => `<div class="order-row"><div class="notif-s">🚩 ${esc(c.reason||"")}${c.orderNumber ? " · <b dir=\"ltr\">" + esc(c.orderNumber) + "</b>" : ""} · ${t("لديك 48 ساعة للرد")}</div><div class="order-acts"><button class="btn sm cmp-reply" data-id="${c.id}">💬 ${t("ردّك على الشكوى (خلال 48 ساعة)")}</button></div></div>`).join("") + `</div>`;
    }catch(e){}
    if (!all.length){ box.innerHTML = cmpHtml + `<div class="mini-note">${t("طلباتي")} — سجّلت كعضو. طلباتك وعروضك تظهر هنا.</div>`; return; }
    box.innerHTML = cmpHtml + all.map(o => {
      const stale = o.status !== "completed" && o.status !== "cancelled" && o.createdAt && (Date.now()/1000 - o.createdAt.seconds > 86400);
      const canRate = o.status === "approved" && o.buyerUid === me.uid;
      const canConfirm = o.status === "new" && o.sellerUid === me.uid;
      return `<div class="order-row">
        <div class="order-head"><b dir="ltr">${esc(o.number)}</b> <span class="order-status st-${o.status}">${t(ORDER_STATUS[o.status]||o.status)}</span></div>
        <div class="notif-s">${esc((o.postTitle||"").slice(0,60))} · ${timeAgo(o.createdAt)}${stale ? ' · ⏰' : ''}</div>
        ${o.price ? `<div class="notif-s">💲 ${o.price} ${esc(o.currency||"SAR")} · ${t("صافي الربح")}: ${Math.round((o.price-(o.purchasePrice||0))*100)/100} · </div>` : ""}
        ${o.approvalNumber ? `<div class="notif-s">${t("رقم الموافقة")}: <b dir="ltr">${esc(o.approvalNumber)}</b></div>` : ""}
        ${o.paymentMethod ? `<div class="notif-s">💳 ${t(o.paymentMethod === "cod" ? "الدفع عند الاستلام" : "تحويل موثّق")}</div>` : ""}
        <div class="order-acts">
          ${canConfirm ? `<button class="btn sm ord-conf" data-id="${o.id}">✅ ${t("مؤكد")}</button>` : ""}
          ${o.status !== "completed" && o.status !== "cancelled" && (o.sellerUid === me.uid) && o.status !== "new" ? `<button class="btn sm ord-done" data-id="${o.id}">✔️ ${t("مكتمل")}</button>` : ""}
          ${o.status !== "cancelled" && o.status !== "completed" && (o.sellerUid === me.uid || o.buyerUid === me.uid) ? `<button class="pact ord-cancel" data-id="${o.id}">✕ ${t("إلغاء")}</button>` : ""}
          ${canRate ? `<span class="rate-stars" data-id="${o.id}" data-seller="${o.sellerUid}">${[1,2,3,4,5].map(n=>`<button class="star" data-n="${n}">☆</button>`).join("")}</span>` : ""}
          ${o.sellerUid !== me.uid ? `<button class="pact ord-prof" data-uid="${o.sellerUid}">👤 ${t("الملف")}</button>` : ""}
          ${o.buyerUid !== me.uid ? `<button class="pact ord-prof" data-uid="${o.buyerUid}">👤 ${t("الملف")}</button>` : ""}
          ${o.status !== "cancelled" ? `<button class="pact ord-chat" data-uid="${o.buyerUid===me.uid?o.sellerUid:o.buyerUid}" data-name="${esc(o.buyerUid===me.uid?o.sellerName:o.buyerName)}">💬 ${t("مراسلة")}</button><button class="pact ord-report" data-id="${o.id}" data-num="${esc(o.number)}" data-post="${esc(o.postId||"")}" data-uid="${o.buyerUid===me.uid?o.sellerUid:o.buyerUid}">🚩 ${t("إبلاغ عن مشكلة")}</button>` : ""}
          ${o.buyerUid === me.uid && o.status !== "cancelled" ? `<button class="pact ord-evid" data-id="${o.id}">⚖️ ${t("ملف الأدلة")}</button>` : ""}
          ${o.status === "new" ? `<span class="badge-chip">💼 ${t("الدفع الوسيط (ضمان) — قريباً")}</span>` : ""}
        </div>
      </div>`;
    }).join("");
  }catch(e){}
}

async function setOrderStatus(id, status){
  const ref = doc(db,"orders",id);
  const s = await getDoc(ref); const o = s.data(); if (!o) return;
  const history = [...(o.history||[]), { s: status, at: new Date().toISOString(), by: me.uid }];
  await updateDoc(ref, { status, history, updatedAt: serverTimestamp() });
  const other = o.buyerUid === me.uid ? o.sellerUid : o.buyerUid;
  await notify(other, `${t("رقم الطلب")} ${o.number}: ${ORDER_STATUS[status]}`);
  if (status === "completed" && o.sellerUid === me.uid){
    try{ const ud = (await getDoc(doc(db,"users",me.uid))).data() || {}; await setDoc(doc(db,"users",me.uid), { completedOrders: (ud.completedOrders||0) + 1 }, { merge: true }); mirrorPublic(me.uid,{completedOrders:(ud.completedOrders||0)+1}); }catch(e){}
  }
  loadMyOrders();
}

$("#myReqs").addEventListener("click", async e => {
  const conf = e.target.closest(".ord-conf"), done = e.target.closest(".ord-done"), can = e.target.closest(".ord-cancel"), star = e.target.closest(".star"), prof = e.target.closest(".ord-prof"),
        rpt = e.target.closest(".ord-report"), cht = e.target.closest(".ord-chat"), crp = e.target.closest(".cmp-reply");
  if (prof){ openProfile(prof.dataset.uid); return; }
  const evd = e.target.closest(".ord-evid");
  if (evd){ buildEvidence(evd.dataset.id); return; }
  if (rpt){ fileComplaint(rpt.dataset.post, rpt.dataset.uid, rpt.dataset.id, rpt.dataset.num); return; }
  if (cht){ openChat(cht.dataset.uid, cht.dataset.name); return; }
  if (crp){
    const r = prompt(t("ردّك على الشكوى (خلال 48 ساعة)") + ":");
    if (r && r.trim()){
      await updateDoc(doc(db,"complaints",crp.dataset.id), { partnerReply: r.trim().slice(0,300), status: "replied", repliedAt: serverTimestamp() });
      toast("✅"); loadMyOrders();
    }
    return;
  }
  if (conf) await setOrderStatus(conf.dataset.id, "confirmed");
  if (done) await setOrderStatus(done.dataset.id, "completed");
  if (can && confirm(t("ملغي") + "?")) await setOrderStatus(can.dataset.id, "cancelled");
  if (star){
    const wrap = star.closest(".rate-stars");
    const n = parseInt(star.dataset.n), sellerUid = wrap.dataset.seller, orderId = wrap.dataset.id;
    const u = await pubUser(sellerUid);
    const cnt = (u.ratingCount||0) + 1, avg = (((u.ratingAvg||0)*(u.ratingCount||0)) + n) / cnt;
    await mirrorPublic(sellerUid, { name: u.name, ratingCount: cnt, ratingAvg: Math.round(avg*10)/10 }); try{window.sevenAct&&window.sevenAct("rating")}catch(e){}
    await setDoc(doc(db,"orders",orderId), { rating: n }, { merge: true }).catch(()=>{});
    const rtxt = prompt(t("اكتب تعليقاً عن الطلب") + " (" + t("اختياري") + "):");
    if (rtxt && rtxt.trim()){
      const od = (await getDoc(doc(db,"orders",orderId))).data() || {};
      await addDoc(collection(db,"reviews"), { orderId, orderNumber: od.number || "", fromUid: me.uid, fromName: me.displayName || "عضو", toUid: sellerUid, stars: n, text: rtxt.trim().slice(0,300), createdAt: serverTimestamp() }).catch(()=>{});
    }
    toast(t("شكراً لتقييمك ⭐"));
  }
});

// legal evidence file (print/PDF) + platform flag on the partner
async function buildEvidence(orderId){
  toast(t("تحضير ملف الأدلة…"));
  try{
    const od = (await getDoc(doc(db,"orders",orderId))).data(); if (!od) return;
    const su = isOwner(me) ? ((await getDoc(doc(db,"users",od.sellerUid))).data() || {}) : await pubUser(od.sellerUid);
    const sp = (await getDoc(doc(db,"partnerProfiles",od.sellerUid))).data() || {};
    const mq = await getDocs(query(collection(db,"messages"), where("convId","==",convIdFor(od.buyerUid, od.sellerUid)), limit(200)));
    const msgs = mq.docs.map(d=>d.data()).sort((a,b)=>((a.createdAt?.seconds||0)-(b.createdAt?.seconds||0)));
    const cq = await getDocs(query(collection(db,"complaints"), where("orderId","==",orderId), limit(10)));
    const cmps = cq.docs.map(d=>d.data());
    const ts = x => x && x.seconds ? new Date(x.seconds*1000).toLocaleString() : (x||"");
    const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${t("ملف الأدلة القانونية")} ${esc(od.number)}</title>
<style>body{font-family:Tahoma,Arial,sans-serif;max-width:800px;margin:24px auto;padding:0 16px;color:#111}h1{font-size:20px}h2{font-size:16px;margin:18px 0 6px;border-bottom:1px solid #999;padding-bottom:4px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #bbb;padding:6px 8px;font-size:13px;text-align:right}.row{margin:4px 0;font-size:13px}.note{color:#555;font-size:12px}</style></head><body>
<h1>⚖️ ${t("ملف الأدلة القانونية")} — ${esc(od.number)}</h1>
<div class="note">${BRAND} · ${new Date().toLocaleString()} · ${t("اطبعه أو احفظه كملف PDF")}</div>
<h2>${t("الطلب")}</h2>
<div class="row"><b>${t("رقم الطلب")}:</b> <span dir="ltr">${esc(od.number)}</span> · <b>${t("رقم الموافقة")}:</b> <span dir="ltr">${esc(od.approvalNumber||"—")}</span> · <b>${t("الحالة")}:</b> ${t(ORDER_STATUS[od.status]||od.status)}</div>
<div class="row">${esc(od.postTitle||"")}</div>
<div class="row"><b>${t("السعر")}:</b> ${od.price||0} ${esc(od.currency||"SAR")} · <b>${t("طريقة الدفع")}:</b> ${t(od.paymentMethod==="cod"?"الدفع عند الاستلام":"تحويل موثّق")}</div>
<h2>${t("سجل الحالة")}</h2>
<table><tr><th>${t("الحالة")}</th><th>${t("الوقت")}</th></tr>${(od.history||[]).map(h2=>`<tr><td>${t(ORDER_STATUS[h2.s]||h2.s)}</td><td dir="ltr">${esc(h2.at||"")}</td></tr>`).join("")}</table>
<h2>${t("بيانات الشريك")}</h2>
<div class="row"><b>${esc(su.name||od.sellerName||"")}</b> · ${esc(su.email||"")} · uid: <span dir="ltr">${esc(od.sellerUid)}</span></div>
${su.partner ? `<div class="row">${esc(su.partner.type||"")} · ${esc(su.partner.details||"")}</div><div class="row">↩️ ${esc(su.partner.returnPolicy||"")} · 🚚 ${esc(su.partner.deliveryPolicy||"")}</div>` : ""}
${sp.bio ? `<div class="row">${esc(sp.bio)}</div>` : ""}
<h2>${t("سجل المحادثة")}</h2>
${msgs.length ? msgs.map(m=>`<div class="row">[${ts(m.createdAt)}] <b>${esc(m.fromName||"")}</b>: ${esc(m.text||"")}</div>`).join("") : `<div class="row note">—</div>`}
<h2>${t("الشكاوى")}</h2>
${cmps.length ? cmps.map(c2=>`<div class="row">🚩 ${esc(c2.reason||"")} — ${esc(c2.status||"")}${c2.partnerReply ? " · 💬 " + esc(c2.partnerReply) : ""}</div>`).join("") : `<div class="row note">—</div>`}
</body></html>`;
    const w = window.open("", "_blank");
    w.document.write(html); w.document.close();
    setTimeout(() => { try{ w.print(); }catch(e){} }, 400);
    await addDoc(collection(db,"securityLog"), { kind: "evidence-flag", uid: od.sellerUid, detail: od.number + " evidence by " + me.uid, at: serverTimestamp() });
  }catch(e){ toast("⚠️"); }
}

// advertising campaigns — status-only flow, no payment processing (requested -> proposed -> accepted -> paid -> running -> ended)
async function loadMyAds(){
  if (!me) return;
  const box = $("#myAds"); if (!box) return;
  try{
    const s = await getDocs(query(collection(db,"campaigns"), where("partnerUid","==",me.uid), limit(20)));
    const all = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => ((b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))).slice(0,10);
    if (!all.length){ box.innerHTML = `<div class="mini-note">${t("اطلب حملة إعلانية — ترسل الإدارة عرض السعر لقبولك قبل أي نشر.")}</div>`; return; }
    box.innerHTML = all.map(c => `<div class="order-row">
      <div class="order-head"><b dir="ltr">${esc(c.number)}</b> <span class="order-status st-${c.status}">${t(CAMPAIGN_STATUS[c.status]||c.status)}</span></div>
      <div class="notif-s">${t(DUR_LABELS[c.duration]||c.duration)} · ${t("الميزانية التقريبية")}: ${c.budget || "—"}${c.notes ? " · " + esc(c.notes.slice(0,60)) : ""}</div>
      ${c.price != null ? `<div class="notif-s">💰 ${t("عرض السعر")}: <b>${c.price}</b> ${esc(c.currency||"SAR")}</div>` : ""}
      ${c.status === "proposed" ? `<div class="order-acts"><button class="btn sm ad-accept" data-id="${c.id}">✅ ${t("قبول العرض")}</button><button class="pact ad-decline" data-id="${c.id}">✕ ${t("رفض")}</button></div>` : ""}
    </div>`).join("");
  }catch(e){}
}

$("#adReqBtn").onclick = async () => {
  if (!me){ openAuth("up"); return; }
  const duration = $("#adDur").value, budget = parseFloat($("#adBudget").value) || 0, notes = $("#adNotes").value.trim().slice(0,300);
  if (budget < 0) return;
  const number = await nextNumber("campaigns", "ADS");
  await addDoc(collection(db,"campaigns"), {
    number, partnerUid: me.uid, partnerName: me.displayName || "عضو",
    duration, budget, notes, price: null, currency: "SAR",
    status: "requested",
    history: [{ s:"requested", at: new Date().toISOString(), by: me.uid }],
    createdAt: serverTimestamp(), updatedAt: serverTimestamp()
  });
  $("#adBudget").value = ""; $("#adNotes").value = "";
  toast(t("وصل طلب الحملة للإدارة ✅"));
  loadMyAds();
};

$("#myAds").addEventListener("click", async e => {
  const acc = e.target.closest(".ad-accept"), dec = e.target.closest(".ad-decline");
  const id = (acc || dec)?.dataset.id;
  if (!id) return;
  const ref = doc(db,"campaigns",id);
  const s = await getDoc(ref); const c = s.data(); if (!c) return;
  const st = acc ? "accepted" : "declined";
  await updateDoc(ref, { status: st, history: [...(c.history||[]), { s: st, at: new Date().toISOString(), by: me.uid }], updatedAt: serverTimestamp() });
  toast(t(CAMPAIGN_STATUS[st]));
  loadMyAds();
});

// watch my orders live
onAuthStateChanged(auth, u => { if (u) setTimeout(() => { loadMyOrders(); loadMyAds(); }, 1500); });

// suggestions
$("#suggSend").onclick = async () => {
  if (!me){ openAuth("up"); return; }
  const tx = $("#suggText"), v = tx.value.trim(); if (!v) return;
  await addDoc(collection(db,"suggestions"), { uid: me.uid, name: me.displayName || "عضو", text: v.slice(0,600), createdAt: serverTimestamp() });
  tx.value = ""; toast(t("شكراً! وصل اقتراحك للإدارة 💡"));
};

// partner registration
$("#partnerBtn").onclick = () => { if (!me){ openAuth("up"); return; } $("#partnerModal").classList.remove("hidden"); };
$("#partnerClose").onclick = () => $("#partnerModal").classList.add("hidden");

$("#partnerSave").onclick = async () => {
  const type = $("#partnerType").value,
        details = $("#partnerDetails").value.trim(), del = $("#partnerDelivery").value.trim(), ret = $("#partnerReturn").value.trim();
  if (!details){ toast(t("تفاصيل المنتج أو الخدمة") + " *"); return; }
  if (!ret){ toast(t("سياسة الاسترجاع والتبادل") + " *"); return; }
  await setDoc(doc(db,"users",me.uid), { partner: { type, details, deliveryPolicy: del, returnPolicy: ret, submittedAt: new Date().toISOString() }, partnerStatus: "pending" }, { merge: true }); mirrorPublic(me.uid,{partner:{returnPolicy:ret,deliveryPolicy:del}});
  $("#partnerModal").classList.add("hidden"); toast(t("سُجّل طلب الشراكة ✅"));
};

// complaints -> auto-flag (admin confirms; system counts, suspends, logs, blocks)
async function confirmComplaint(cid, aboutUid){
  await updateDoc(doc(db,"complaints",cid), { status: "confirmed", reviewedAt: serverTimestamp() });
  const s = await getDocs(query(collection(db,"complaints"), where("aboutUid","==",aboutUid), limit(50)));
  const confirmed = s.docs.filter(d => d.data().status === "confirmed").length;
  if (confirmed >= 3){
    await setDoc(doc(db,"users",aboutUid), { status: "suspended" }, { merge: true });
    await setDoc(doc(db,"blockedUsers",aboutUid), { at: serverTimestamp(), reason: "3+ confirmed complaints", auto: true });
    await addDoc(collection(db,"securityLog"), { kind: "auto-suspend", uid: aboutUid, detail: confirmed + " confirmed complaints", at: serverTimestamp() });
    toast("⛔ " + t("معلّق بانتظار المراجعة"));
  }
}

// admin: orders / complaints / suggestions / security / blocks
async function loadAdminPhase7(){
  if (!me || !isOwner(me)) return;
  try{
    const os = await getDocs(query(collection(db,"orders"), orderBy("createdAt","desc"), limit(20)));
    $("#adOrders").innerHTML = os.docs.length ? os.docs.map(d => { const o = d.data();
      return `<div class="mod-row"><span class="mod-t"><b dir="ltr">${esc(o.number)}</b> — ${esc(o.buyerName||"")} ← ${esc(o.sellerName||"")}<br><span class="notif-s">${esc((o.postTitle||"").slice(0,50))} · ${t(ORDER_STATUS[o.status]||o.status)}${o.receiptNote ? " · 🧾" : ""}${o.price ? ` · 💲${o.price} ${esc(o.currency||"SAR")}` : ""}</span></span>
        ${o.status === "confirmed" ? `<button class="btn sm gold ord-approve" data-id="${d.id}" data-num="${esc(o.number)}" data-buyer="${o.buyerUid}">💰 ${t("تأكيد الصفقة")}</button>` : ""}
        ${o.approvalNumber ? `<span class="notif-s" dir="ltr">${esc(o.approvalNumber)}</span>` : ""}</div>`; }).join("") : `<div class="mini-note">—</div>`;
  }catch(e){ $("#adOrders").innerHTML = `<div class="mini-note">—</div>`; }
  try{
    const adcs = await getDocs(query(collection(db,"campaigns"), orderBy("createdAt","desc"), limit(20)));
    $("#adCampaigns").innerHTML = adcs.docs.length ? adcs.docs.map(d => { const c = d.data();
      return `<div class="mod-row"><span class="mod-t"><b dir="ltr">${esc(c.number)}</b> — ${esc(c.partnerName||"")}<br><span class="notif-s">${t(DUR_LABELS[c.duration]||c.duration)} · ${t("الميزانية التقريبية")}: ${c.budget || "—"} · ${t(CAMPAIGN_STATUS[c.status]||c.status)}${c.price != null ? ` · 💰 ${c.price} ${esc(c.currency||"SAR")}` : ""}${c.notes ? `<br>📝 ${esc(c.notes.slice(0,80))}` : ""}</span></span>
        ${c.status === "requested" ? `<button class="btn sm gold ad-prop" data-id="${d.id}">💰 ${t("أرسل عرض السعر")}</button>` : ""}
        ${c.status === "accepted" ? `<button class="btn sm gold ad-paid" data-id="${d.id}" data-num="${esc(c.number)}" data-uid="${c.partnerUid}">💵 ${t("تأكيد استلام المبلغ")}</button>` : ""}
        ${c.status === "paid" ? `<button class="btn sm ad-run" data-id="${d.id}">▶️ ${t("بدء الحملة")}</button>` : ""}
        ${c.status === "running" ? `<button class="btn sm ad-end" data-id="${d.id}">⏹ ${t("إنهاء الحملة")}</button>` : ""}</div>`; }).join("") : `<div class="mini-note">—</div>`;
  }catch(e){ $("#adCampaigns").innerHTML = `<div class="mini-note">—</div>`; }
  try{
    const cs = await getDocs(query(collection(db,"complaints"), orderBy("createdAt","desc"), limit(20)));
    $("#adComplaints").innerHTML = cs.docs.length ? cs.docs.map(d => { const c = d.data();
      const overdue = c.status === "new" && c.createdAt && (Date.now()/1000 - c.createdAt.seconds > 48*3600);
      return `<div class="mod-row"><span class="mod-t">🚩 ${esc(c.reason||"")}${c.orderNumber ? ` · <b dir="ltr">${esc(c.orderNumber)}</b>` : ""}${c.partnerReply ? `<br>💬 ${esc(c.partnerReply)}` : ""}<br><span class="notif-s">${esc(c.fromName||"")} · ${timeAgo(c.createdAt)} · ${c.status}${overdue ? " · ⏰ 48h" : ""}</span></span>
        ${c.status === "new" ? `<button class="btn sm cmp-ok" data-id="${d.id}" data-uid="${c.aboutUid}">${t("تأكيد الشكوى")}</button><button class="pact cmp-no" data-id="${d.id}">${t("تجاهل")}</button>` : ""}</div>`; }).join("") : `<div class="mini-note">—</div>`;
  }catch(e){ $("#adComplaints").innerHTML = `<div class="mini-note">—</div>`; }
  try{
    const fl = await getDocs(query(collection(db,"fundLedger"), orderBy("at","desc"), limit(20)));
    const totals = {}; fl.docs.forEach(d => { const f = d.data(); const c2 = f.currency||"SAR"; totals[c2] = Math.round(((totals[c2]||0) + (f.amount||0))*100)/100; });
    var _noFund = `<div class="mini-note" style="margin-bottom:6px">${t("الإجمالي الدفتري")}: <b dir="ltr">${Object.entries(totals).map(([c2,v])=>v+" "+c2).join(" · ")||"0"}</b></div>` + (fl.docs.length ? fl.docs.map(d => { const f = d.data();
      return `<div class="mod-row"><span class="mod-t"><b dir="ltr">${esc(f.orderNumber||"")}</b> — ${f.amount} ${esc(f.currency||"SAR")}<br><span class="notif-s">${timeAgo(f.at)}</span></span></div>`; }).join("") : `<div class="mini-note">—</div>`);
  }catch(e){ var _noFund = `<div class="mini-note">—</div>`; }
  try{
    const ss = await getDocs(query(collection(db,"suggestions"), orderBy("createdAt","desc"), limit(15)));
    $("#adSuggestions").innerHTML = ss.docs.length ? ss.docs.map(d => { const g = d.data();
      return `<div class="notif"><div class="notif-t">${esc(g.text||"")}</div><div class="notif-s">${esc(g.name||"")} · ${timeAgo(g.createdAt)}</div></div>`; }).join("") : `<div class="mini-note">—</div>`;
  }catch(e){ $("#adSuggestions").innerHTML = `<div class="mini-note">—</div>`; }
  try{
    const ls = await getDocs(query(collection(db,"securityLog"), orderBy("at","desc"), limit(15)));
    $("#adSecLog").innerHTML = ls.docs.length ? ls.docs.map(d => { const l = d.data();
      return `<div class="mod-row"><span class="mod-t">⛔ ${esc(l.kind||"")} — <span dir="ltr">${esc(l.uid||"")}</span><br><span class="notif-s">${esc(l.detail||"")} · ${timeAgo(l.at)}</span></span></div>`; }).join("") : `<div class="mini-note">لا أحداث.</div>`;
  }catch(e){ $("#adSecLog").innerHTML = `<div class="mini-note">لا أحداث.</div>`; }
}

$("#viewAdmin").addEventListener("click", async e => {
  const ap = e.target.closest(".ord-approve"), co = e.target.closest(".cmp-ok"), cn = e.target.closest(".cmp-no"),
        bl = e.target.closest(".blk-btn"), ub = e.target.closest(".unblk-btn"),
        pb = e.target.closest(".ad-prop"), pd = e.target.closest(".ad-paid"), pr = e.target.closest(".ad-run"), pe = e.target.closest(".ad-end");
  if (ap){
    if (!confirm(t("تأكيد الصفقة") + " — " + "تأكد فعلياً من اكتمال الصفقة — لا تعتمد على صورة السند وحدها.")) return;
    const approvalNumber = await nextNumber("approvals", "APR");
    const ref = doc(db,"orders",ap.dataset.id);
    const s = await getDoc(ref); const o = s.data();
    await updateDoc(ref, { status: "approved", approvalNumber, history: [...(o.history||[]), { s: "approved", at: new Date().toISOString(), by: me.uid }], updatedAt: serverTimestamp() });
    await addDoc(collection(db,"securityLog"), { kind: "approval", uid: ap.dataset.buyer, detail: o.number + " -> " + approvalNumber, at: serverTimestamp() });
    const fundAmount = Math.round((o.commission||0) * 0.01 * 100) / 100;
    if (fundAmount > 0){
      await addDoc(collection(db,"fundLedger"), { orderId: ap.dataset.id, orderNumber: o.number, amount: fundAmount, currency: o.currency||"SAR", at: serverTimestamp() });
      const fref = doc(db,"counters","fund");
      const fd = (await getDoc(fref)).data() || {}; const totals = fd.totals || {};
      const cur = o.currency||"SAR"; totals[cur] = Math.round(((totals[cur]||0) + fundAmount)*100)/100;
      await setDoc(fref, { totals }, { merge: true });
    }
    await notify(o.buyerUid, `✅ ${t("مؤكد")} — ${o.number} (${approvalNumber})`);
    toast(`${t("رقم الموافقة")}: ${approvalNumber}`);
    loadAdminPhase7();
  }
  if (pb){
    const v = prompt(t("أرسل عرض السعر") + " — " + t("أدخل المبلغ المقترح (SAR):"));
    const price = parseFloat(v);
    if (!v || isNaN(price) || price < 0) return;
    const ref = doc(db,"campaigns",pb.dataset.id);
    const s = await getDoc(ref); const c = s.data(); if (!c) return;
    await updateDoc(ref, { price, status: "proposed", history: [...(c.history||[]), { s: "proposed", at: new Date().toISOString(), by: me.uid }], updatedAt: serverTimestamp() });
    await notify(c.partnerUid, `📣 ${c.number}: ${t("عرض السعر")} ${price} SAR`);
    toast(t("عرض سعر من الإدارة") + " ✅"); loadAdminPhase7();
  }
  if (pd){
    if (!confirm(t("تأكيد استلام المبلغ") + " — " + t("تأكد فعلياً من وصول المبلغ — لا تعتمد على صورة السند وحدها."))) return;
    const ref = doc(db,"campaigns",pd.dataset.id);
    const s = await getDoc(ref); const c = s.data(); if (!c) return;
    await updateDoc(ref, { status: "paid", history: [...(c.history||[]), { s: "paid", at: new Date().toISOString(), by: me.uid }], updatedAt: serverTimestamp() });
    await addDoc(collection(db,"securityLog"), { kind: "campaign-payment", uid: pd.dataset.uid, detail: pd.dataset.num, at: serverTimestamp() });
    await notify(c.partnerUid, `💵 ${c.number}: ${t("مدفوع — مؤكد")}`);
    loadAdminPhase7();
  }
  if (pr || pe){
    const id = (pr || pe).dataset.id;
    const ref = doc(db,"campaigns",id);
    const s = await getDoc(ref); const c = s.data(); if (!c) return;
    const st = pr ? "running" : "ended";
    await updateDoc(ref, { status: st, history: [...(c.history||[]), { s: st, at: new Date().toISOString(), by: me.uid }], updatedAt: serverTimestamp() });
    await notify(c.partnerUid, `📣 ${c.number}: ${t(CAMPAIGN_STATUS[st])}`);
    loadAdminPhase7();
  }
  if (co){ await confirmComplaint(co.dataset.id, co.dataset.uid); loadAdminPhase7(); }
  if (cn){ await updateDoc(doc(db,"complaints",cn.dataset.id), { status: "dismissed", reviewedAt: serverTimestamp() }); loadAdminPhase7(); }
  if (bl){ if (confirm(t("حظر") + "?")){ await setDoc(doc(db,"blockedUsers",bl.dataset.uid), { at: serverTimestamp(), reason: "admin block" }); await addDoc(collection(db,"securityLog"), { kind: "block", uid: bl.dataset.uid, detail: "admin block", at: serverTimestamp() }); loadAdminPhase7(); toast("⛔"); } }
  if (ub){ await deleteDoc(doc(db,"blockedUsers",ub.dataset.uid)); loadAdminPhase7(); toast("✅"); }
});
// ---------- protection phase strings ----------
I18N["en"] = Object.assign(I18N["en"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Any experience or knowledge you have, we connect you with the people looking for it.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "The partner is responsible for the validity of their documents, licenses and data, and for communicating with customers and arranging delivery or pickup. The platform is only an intermediary and never holds customer money. Platform fee is 2.5% of the deal price, charged to the merchant/product owner only (real estate 1.5%); the marketer pays nothing and keeps the full shown commission. The marketer must name the merchant, and the platform verifies their papers and base price. Any fees are announced before charging begins.", "سياسة الاسترجاع والتبادل": "Return and exchange policy", "إبلاغ عن مشكلة": "Report a problem", "بيانات مؤكدة": "Data confirmed", "مستندات مرفوعة": "Documents uploaded", "طلبات مكتملة": "Completed orders", "شريك جديد": "New partner", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Start with a small order first, and pay only by a traceable method", "ردّك على الشكوى (خلال 48 ساعة)": "Your reply to the complaint (within 48 hours)", "لم يحدد الشريك سياسة الاسترجاع بعد": "The partner has not set a return policy yet", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Your documents (registration or license) — visible to admin only", "لديك 48 ساعة للرد": "You have 48 hours to reply", "شكوى": "Complaint"});
I18N["fr"] = Object.assign(I18N["fr"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Toute expérience ou information que vous avez, nous vous connectons aux personnes qui la cherchent.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Le partenaire est responsable de la validité de ses documents, licences et données, ainsi que de la communication avec les clients et de l'organisation de la livraison ou du retrait. La plateforme n'est qu'un intermédiaire et ne détient jamais l'argent des clients. Les frais de plateforme sont de 2,5 % du prix de la transaction, à la charge du commerçant/propriétaire du produit uniquement (immobilier 1,5 %) ; le marketeur ne paie rien et conserve l'intégralité de la commission affichée. Le marketeur doit nommer le commerçant et la plateforme vérifie ses documents et son prix de base. Tout frais est annoncé avant le début de sa collecte.", "سياسة الاسترجاع والتبادل": "Politique de retour et d'échange", "إبلاغ عن مشكلة": "Signaler un problème", "بيانات مؤكدة": "Données confirmées", "مستندات مرفوعة": "Documents téléchargés", "طلبات مكتملة": "Commandes terminées", "شريك جديد": "Nouveau partenaire", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Commencez par une petite commande et payez uniquement par un moyen traçable", "ردّك على الشكوى (خلال 48 ساعة)": "Votre réponse à la réclamation (sous 48 heures)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Le partenaire n'a pas encore défini de politique de retour", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Vos documents (registre ou licence) — visibles par l'admin uniquement", "لديك 48 ساعة للرد": "Vous avez 48 heures pour répondre", "شكوى": "Réclamation"});
I18N["es"] = Object.assign(I18N["es"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Cualquier experiencia o conocimiento que tengas, te conectamos con las personas que lo buscan.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "El socio es responsable de la validez de sus documentos, licencias y datos, y de comunicarse con los clientes y organizar la entrega o recogida. La plataforma es solo un intermediario y nunca retiene el dinero del cliente. La comisión de la plataforma es el 2,5 % del precio del trato, solo a cargo del comerciante/propietario del producto (inmuebles 1,5 %); el promotor no paga nada y conserva toda la comisión mostrada. El promotor debe nombrar al comerciante y la plataforma verifica sus documentos y su precio base. Cualquier tarifa se anuncia antes de empezar a cobrarla.", "سياسة الاسترجاع والتبادل": "Política de devolución y cambio", "إبلاغ عن مشكلة": "Reportar un problema", "بيانات مؤكدة": "Datos confirmados", "مستندات مرفوعة": "Documentos subidos", "طلبات مكتملة": "Pedidos completados", "شريك جديد": "Socio nuevo", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Empieza con un pedido pequeño y paga solo por un medio rastreable", "ردّك على الشكوى (خلال 48 ساعة)": "Tu respuesta a la queja (en 48 horas)", "لم يحدد الشريك سياسة الاسترجاع بعد": "El socio aún no ha definido una política de devolución", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Tus documentos (registro o licencia) — visibles solo para la administración", "لديك 48 ساعة للرد": "Tienes 48 horas para responder", "شكوى": "Queja"});
I18N["tr"] = Object.assign(I18N["tr"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Sahip olduğunuz her deneyim veya bilgi için sizi onu arayan insanlarla buluşturuyoruz.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "İş ortağı; belgelerinin, lisanslarının ve bilgilerinin doğruluğundan, müşterilerle iletişimden ve teslimat veya teslim alma düzenlemesinden sorumludur. Platform yalnızca aracıdır ve müşteri parasını asla tutmaz. Platform ücreti anlaşma bedelinin %2,5'i olup yalnızca satıcıdan/ürün sahibinden alınır (gayrimenkul %1,5); pazarlamacı hiçbir ücret ödemez ve gösterilen komisyonun tamamı onundur. Pazarlamacı satıcının adını vermek zorundadır ve platform belgelerini ve taban fiyatını doğrular. Her türlü ücret, tahsilata başlamadan önce duyurulur.", "سياسة الاسترجاع والتبادل": "İade ve değişim politikası", "إبلاغ عن مشكلة": "Sorun bildir", "بيانات مؤكدة": "Veriler onaylı", "مستندات مرفوعة": "Belgeler yüklendi", "طلبات مكتملة": "Tamamlanan siparişler", "شريك جديد": "Yeni iş ortağı", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Önce küçük bir siparişle başlayın ve yalnızca izlenebilir bir yöntemle ödeyin", "ردّك على الشكوى (خلال 48 ساعة)": "Şikâyete yanıtınız (48 saat içinde)", "لم يحدد الشريك سياسة الاسترجاع بعد": "İş ortağı henüz bir iade politikası belirlemedi", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Belgeleriniz (kayıt veya lisans) — yalnızca yönetici görür", "لديك 48 ساعة للرد": "Yanıt için 48 saatiniz var", "شكوى": "Şikâyet"});
I18N["ur"] = Object.assign(I18N["ur"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "آپ کے پاس جو بھی تجربہ یا معلومات ہیں، ہم آپ کو ان لوگوں سے ملاتے ہیں جو اس کی تلاش میں ہیں۔", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "پارٹنر اپنے دستاویزات، لائسنسوں اور معلومات کی صحت، صارفین سے رابطے اور ترسیل یا وصولی کے انتظام کا ذمہ دار ہے۔ پلیٹ فارم صرف ثالث ہے اور گاہک کی رقم کبھی نہیں رکھتا۔ پلیٹ فارم فیس سودے کی قیمت کا 2.5% ہے جو صرف تاجر/مصنوع کے مالک سے لی جاتی ہے (جائیداد 1.5%)؛ مارکیٹر کچھ ادا نہیں کرتا اور ظاہر شدہ پورا کمیشن اسی کا ہے۔ مارکیٹر کو تاجر کا نام بتانا ہوگا اور پلیٹ فارم اس کے کاغذات اور بنیادی قیمت کی تصدیق کرتا ہے۔ کوئی بھی فیس وصولی شروع کرنے سے پہلے اعلان کی جائے گی۔", "سياسة الاسترجاع والتبادل": "واپسی اور تبدیلی کی پالیسی", "إبلاغ عن مشكلة": "مسئلہ رپورٹ کریں", "بيانات مؤكدة": "ڈیٹا تصدیق شدہ", "مستندات مرفوعة": "دستاویزات اپ لوڈ شدہ", "طلبات مكتملة": "مکمل آرڈرز", "شريك جديد": "نیا پارٹنر", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "پہلے چھوٹے آرڈر سے شروع کریں اور صرف قابلِ تصدیق طریقے سے ادائیگی کریں", "ردّك على الشكوى (خلال 48 ساعة)": "شکایت کا آپ کا جواب (48 گھنٹوں میں)", "لم يحدد الشريك سياسة الاسترجاع بعد": "پارٹنر نے ابھی واپسی کی پالیسی مقرر نہیں کی", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "آپ کے دستاویزات (رجسٹریشن یا لائسنس) — صرف منتظم دیکھ سکتا ہے", "لديك 48 ساعة للرد": "آپ کے پاس جواب کے لیے 48 گھنٹے ہیں", "شكوى": "شکایت"});
I18N["zh"] = Object.assign(I18N["zh"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "您拥有的任何经验或信息，我们都会帮您找到需要它的人。", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "合作伙伴需对其文件、执照和资料的真实性负责，并负责与客户沟通及安排交付或取货。平台仅为中介，绝不持有客户资金。平台费用为成交价的2.5%，仅向商家/产品所有者收取（房地产1.5%）；推广者无需支付任何费用，所示佣金全部归其所有。推广者必须注明商家，平台将核实其资质和底价。任何费用都会在开始收取前公布。", "سياسة الاسترجاع والتبادل": "退换政策", "إبلاغ عن مشكلة": "报告问题", "بيانات مؤكدة": "资料已确认", "مستندات مرفوعة": "文件已上传", "طلبات مكتملة": "已完成订单", "شريك جديد": "新合作伙伴", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "先从小订单开始，并且只使用可追溯的支付方式", "ردّك على الشكوى (خلال 48 ساعة)": "您对投诉的回复（48小时内）", "لم يحدد الشريك سياسة الاسترجاع بعد": "合作伙伴尚未设置退货政策", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "您的文件（注册或许可证）— 仅管理员可见", "لديك 48 ساعة للرد": "您有48小时回复", "شكوى": "投诉"});
I18N["ms"] = Object.assign(I18N["ms"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Apa-apa pengalaman atau maklumat yang anda miliki, kami hubungkan anda dengan orang yang mencarinya.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Rakan kongsi bertanggungjawab ke atas kesahihan dokumen, lesen dan datanya, serta berhubung dengan pelanggan dan mengatur penghantaran atau pengambilan. Platform hanya pengantara dan tidak pernah memegang wang pelanggan. Yuran platform ialah 2.5% daripada harga urusan, dikenakan kepada peniaga/pemilik produk sahaja (hartanah 1.5%); pemasar tidak membayar apa-apa dan komisyen yang dipaparkan adalah miliknya sepenuhnya. Pemasar mesti menyatakan nama peniaga dan platform mengesahkan dokumen serta harga asasnya. Sebarang yuran akan diumumkan sebelum mula dikutip.", "سياسة الاسترجاع والتبادل": "Dasar pemulangan dan pertukaran", "إبلاغ عن مشكلة": "Laporkan masalah", "بيانات مؤكدة": "Data disahkan", "مستندات مرفوعة": "Dokumen dimuat naik", "طلبات مكتملة": "Pesanan selesai", "شريك جديد": "Rakan kongsi baharu", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Mulakan dengan pesanan kecil dahulu, dan bayar hanya melalui kaedah yang boleh dikesan", "ردّك على الشكوى (خلال 48 ساعة)": "Balasan anda kepada aduan (dalam 48 jam)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Rakan kongsi belum menetapkan dasar pemulangan", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Dokumen anda (pendaftaran atau lesen) — hanya admin boleh melihat", "لديك 48 ساعة للرد": "Anda mempunyai 48 jam untuk membalas", "شكوى": "Aduan"});
I18N["id"] = Object.assign(I18N["id"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Pengalaman atau informasi apa pun yang Anda miliki, kami menghubungkan Anda dengan orang yang mencarinya.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Mitra bertanggung jawab atas keabsahan dokumen, lisensi, dan datanya, serta berkomunikasi dengan pelanggan dan mengatur pengiriman atau pengambilan. Platform hanya perantara dan tidak pernah memegang uang pelanggan. Biaya platform sebesar 2,5% dari harga transaksi, hanya dibebankan kepada pedagang/pemilik produk (properti 1,5%); pemasar tidak membayar apa pun dan komisi yang ditampilkan sepenuhnya miliknya. Pemasar wajib menyebutkan pedagang dan platform memverifikasi dokumen serta harga dasarnya. Setiap biaya akan diumumkan sebelum mulai dipungut.", "سياسة الاسترجاع والتبادل": "Kebijakan pengembalian dan penukaran", "إبلاغ عن مشكلة": "Laporkan masalah", "بيانات مؤكدة": "Data terkonfirmasi", "مستندات مرفوعة": "Dokumen diunggah", "طلبات مكتملة": "Pesanan selesai", "شريك جديد": "Mitra baru", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Mulai dengan pesanan kecil dulu, dan bayar hanya dengan metode yang dapat dilacak", "ردّك على الشكوى (خلال 48 ساعة)": "Balasan Anda atas keluhan (dalam 48 jam)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Mitra belum menetapkan kebijakan pengembalian", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Dokumen Anda (registrasi atau lisensi) — hanya terlihat oleh admin", "لديك 48 ساعة للرد": "Anda punya 48 jam untuk membalas", "شكوى": "Keluhan"});
I18N["hi"] = Object.assign(I18N["hi"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "आपके पास जो भी अनुभव या जानकारी है, हम आपको उन्हीं लोगों से जोड़ते हैं जो उसे खोज रहे हैं।", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "भागीदार अपने दस्तावेज़ों, लाइसेंस और जानकारी की सत्यता, ग्राहकों से संपर्क और डिलीवरी या पिकअप की व्यवस्था के लिए ज़िम्मेदार है। प्लेटफ़ॉर्म केवल मध्यस्थ है और ग्राहक का पैसा कभी नहीं रखता। प्लेटफ़ॉर्म शुल्क सौदे की कीमत का 2.5% है, केवल व्यापारी/उत्पाद मालिक से लिया जाता है (रियल एस्टेट 1.5%); मार्केटर कुछ नहीं देता और दिखाया गया पूरा कमीशन उसी का है। मार्केटर को व्यापारी का नाम बताना होगा और प्लेटफ़ॉर्म उसके कागज़ात और आधार मूल्य सत्यापित करता है। कोई भी शुल्क वसूली शुरू होने से पहले घोषित किया जाएगा।", "سياسة الاسترجاع والتبادل": "वापसी और बदले की नीति", "إبلاغ عن مشكلة": "समस्या की रिपोर्ट करें", "بيانات مؤكدة": "डेटा सत्यापित", "مستندات مرفوعة": "दस्तावेज़ अपलोड किए गए", "طلبات مكتملة": "पूर्ण ऑर्डर", "شريك جديد": "नया पार्टनर", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "पहले छोटे ऑर्डर से शुरुआत करें और केवल ट्रेस करने योग्य तरीके से भुगतान करें", "ردّك على الشكوى (خلال 48 ساعة)": "शिकायत पर आपका जवाब (48 घंटों के भीतर)", "لم يحدد الشريك سياسة الاسترجاع بعد": "पार्टनर ने अभी वापसी नीति तय नहीं की है", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "आपके दस्तावेज़ (रजिस्ट्रेशन या लाइसेंस) — केवल एडमिन को दिखते हैं", "لديك 48 ساعة للرد": "आपके पास जवाब देने के लिए 48 घंटे हैं", "شكوى": "शिकायत"});
I18N["bn"] = Object.assign(I18N["bn"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "আপনার যেকোনো অভিজ্ঞতা বা তথ্য, আমরা আপনাকে তা খুঁজছেন এমন মানুষের সাথে যুক্ত করি।", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "অংশীদার তার কাগজপত্র, লাইসেন্স ও তথ্যের সত্যতা এবং গ্রাহকের সাথে যোগাযোগ ও ডেলিভারি বা পিকআপের ব্যবস্থার জন্য দায়ী। প্ল্যাটফর্ম শুধুমাত্র মধ্যস্থতাকারী এবং গ্রাহকের অর্থ কখনও ধরে রাখে না। প্ল্যাটফর্ম ফি চুক্তির মূল্যের 2.5%, শুধুমাত্র ব্যবসায়ী/পণ্যের মালিকের কাছ থেকে নেওয়া হয় (রিয়েল এস্টেট 1.5%); মার্কেটার কিছুই দেয় না এবং প্রদর্শিত পুরো কমিশন তারই। মার্কেটারকে অবশ্যই ব্যবসায়ীর নাম বলতে হবে এবং প্ল্যাটফর্ম তার কাগজপত্র ও মূল মূল্য যাচাই করে। যেকোনো ফি আদায় শুরুর আগে ঘোষণা করা হবে।", "سياسة الاسترجاع والتبادل": "ফেরত ও বদলির নীতি", "إبلاغ عن مشكلة": "সমস্যা রিপোর্ট করুন", "بيانات مؤكدة": "তথ্য নিশ্চিত", "مستندات مرفوعة": "কাগজপত্র আপলোড করা হয়েছে", "طلبات مكتملة": "সম্পন্ন অর্ডার", "شريك جديد": "নতুন পার্টনার", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "প্রথমে ছোট অর্ডার দিয়ে শুরু করুন এবং শুধুমাত্র ট্রেসযোগ্য মাধ্যমে পেমেন্ট করুন", "ردّك على الشكوى (خلال 48 ساعة)": "অভিযোগের উত্তর (৪৮ ঘণ্টার মধ্যে)", "لم يحدد الشريك سياسة الاسترجاع بعد": "পার্টনার এখনও ফেরত নীতি ঠিক করেনি", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "আপনার কাগজপত্র (নিবন্ধন বা লাইসেন্স) — শুধুমাত্র অ্যাডমিন দেখতে পারবে", "لديك 48 ساعة للرد": "উত্তর দেওয়ার জন্য আপনার ৪৮ ঘণ্টা আছে", "شكوى": "অভিযোগ"});
I18N["fa"] = Object.assign(I18N["fa"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "هر تجربه یا اطلاعاتی که دارید، ما شما را به کسانی که به دنبال آن هستند وصل می‌کنیم.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "شریک مسئول صحت مدارک، مجوزها و اطلاعات خود و همچنین ارتباط با مشتریان و ترتیب تحویل یا دریافت است. پلتفرم فقط واسطه است و هرگز پول مشتری را نزد خود نگه نمی‌دارد. کارمزد پلتفرم ۲.۵٪ از مبلغ معامله است و فقط از فروشنده/مالک محصول دریافت می‌شود (املاک ۱.۵٪)؛ بازاریاب هیچ مبلغی نمی‌پردازد و کمیسیون نمایش‌داده‌شده کاملاً متعلق به اوست. بازاریاب باید نام فروشنده را اعلام کند و پلتفرم مدارک و قیمت پایهٔ او را بررسی می‌کند. هرگونه هزینه‌ای پیش از شروع دریافت اعلام می‌شود.", "سياسة الاسترجاع والتبادل": "سیاست بازگشت و تعویض", "إبلاغ عن مشكلة": "گزارش مشکل", "بيانات مؤكدة": "اطلاعات تأیید شده", "مستندات مرفوعة": "مدارک بارگذاری شده", "طلبات مكتملة": "سفارش‌های تکمیل‌شده", "شريك جديد": "شریک جدید", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "ابتدا با سفارش کوچک شروع کنید و فقط از روش قابل‌ردیابی پرداخت کنید", "ردّك على الشكوى (خلال 48 ساعة)": "پاسخ شما به شکایت (ظرف ۴۸ ساعت)", "لم يحدد الشريك سياسة الاسترجاع بعد": "شریک هنوز سیاست بازگشت را تعیین نکرده است", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "مدارک شما (ثبت یا مجوز) — فقط برای مدیر قابل مشاهده است", "لديك 48 ساعة للرد": "شما ۴۸ ساعت برای پاسخ فرصت دارید", "شكوى": "شکایت"});
I18N["ru"] = Object.assign(I18N["ru"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Любой опыт или информация, которые у вас есть, — мы соединим вас с теми, кто их ищет.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Партнёр отвечает за достоверность своих документов, лицензий и данных, а также за связь с клиентами и организацию доставки или получения. Платформа является лишь посредником и никогда не хранит деньги клиентов. Комиссия платформы составляет 2,5% от цены сделки и взимается только с продавца/владельца товара (недвижимость 1,5%); маркетолог ничего не платит, и указанная комиссия полностью принадлежит ему. Маркетолог обязан назвать продавца, а платформа проверяет его документы и базовую цену. Любые сборы объявляются до начала их взимания.", "سياسة الاسترجاع والتبادل": "Политика возврата и обмена", "إبلاغ عن مشكلة": "Сообщить о проблеме", "بيانات مؤكدة": "Данные подтверждены", "مستندات مرفوعة": "Документы загружены", "طلبات مكتملة": "Завершённые заказы", "شريك جديد": "Новый партнёр", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Начните с небольшого заказа и платите только отслеживаемым способом", "ردّك على الشكوى (خلال 48 ساعة)": "Ваш ответ на жалобу (в течение 48 часов)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Партнёр ещё не указал политику возврата", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Ваши документы (регистрация или лицензия) — видны только администратору", "لديك 48 ساعة للرد": "У вас есть 48 часов на ответ", "شكوى": "Жалоба"});
I18N["de"] = Object.assign(I18N["de"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Jede Erfahrung oder Information, die Sie haben: Wir verbinden Sie mit den Menschen, die danach suchen.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Der Partner ist für die Gültigkeit seiner Unterlagen, Lizenzen und Daten sowie für die Kommunikation mit Kunden und die Organisation der Lieferung oder Abholung verantwortlich. Die Plattform ist nur Vermittler und hält niemals Kundengeld. Die Plattformgebühr beträgt 2,5 % des Geschäftspreises und wird nur vom Händler/Produkteigentümer erhoben (Immobilien 1,5 %); der Vermarkter zahlt nichts und erhält die volle angezeigte Provision. Der Vermarkter muss den Händler nennen, und die Plattform prüft dessen Unterlagen und Grundpreis. Etwaige Gebühren werden vor Beginn der Erhebung angekündigt.", "سياسة الاسترجاع والتبادل": "Rückgabe- und Umtauschrichtlinie", "إبلاغ عن مشكلة": "Problem melden", "بيانات مؤكدة": "Daten bestätigt", "مستندات مرفوعة": "Dokumente hochgeladen", "طلبات مكتملة": "Abgeschlossene Bestellungen", "شريك جديد": "Neuer Partner", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Beginnen Sie mit einer kleinen Bestellung und zahlen Sie nur mit einer nachverfolgbaren Methode", "ردّك على الشكوى (خلال 48 ساعة)": "Ihre Antwort auf die Beschwerde (innerhalb von 48 Stunden)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Der Partner hat noch keine Rückgaberichtlinie festgelegt", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Ihre Dokumente (Registrierung oder Lizenz) — nur für den Admin sichtbar", "لديك 48 ساعة للرد": "Sie haben 48 Stunden Zeit zu antworten", "شكوى": "Beschwerde"});
I18N["pt"] = Object.assign(I18N["pt"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Qualquer experiência ou informação que você tenha, nós conectamos você às pessoas que a procuram.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "O parceiro é responsável pela validade de seus documentos, licenças e dados, e por se comunicar com os clientes e organizar a entrega ou retirada. A plataforma é apenas intermediária e nunca retém o dinheiro do cliente. A taxa da plataforma é de 2,5% do valor do negócio, cobrada apenas do comerciante/proprietário do produto (imóveis 1,5%); o divulgador não paga nada e fica com toda a comissão exibida. O divulgador deve indicar o comerciante, e a plataforma verifica seus documentos e preço-base. Quaisquer taxas serão anunciadas antes do início da cobrança.", "سياسة الاسترجاع والتبادل": "Política de devolução e troca", "إبلاغ عن مشكلة": "Relatar um problema", "بيانات مؤكدة": "Dados confirmados", "مستندات مرفوعة": "Documentos enviados", "طلبات مكتملة": "Pedidos concluídos", "شريك جديد": "Novo parceiro", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Comece com um pedido pequeno e pague apenas por um método rastreável", "ردّك على الشكوى (خلال 48 ساعة)": "Sua resposta à reclamação (em 48 horas)", "لم يحدد الشريك سياسة الاسترجاع بعد": "O parceiro ainda não definiu uma política de devolução", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Seus documentos (registro ou licença) — visíveis apenas para o admin", "لديك 48 ساعة للرد": "Você tem 48 horas para responder", "شكوى": "Reclamação"});
I18N["it"] = Object.assign(I18N["it"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Qualsiasi esperienza o informazione che hai, ti mettiamo in contatto con chi la sta cercando.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Il partner è responsabile della validità dei propri documenti, licenze e dati, e della comunicazione con i clienti e dell'organizzazione della consegna o del ritiro. La piattaforma è solo un intermediario e non trattiene mai il denaro dei clienti. La commissione della piattaforma è il 2,5% del prezzo dell'affare, a carico solo del commerciante/proprietario del prodotto (immobili 1,5%); il marketer non paga nulla e l'intera commissione mostrata è sua. Il marketer deve indicare il commerciante e la piattaforma verifica i suoi documenti e il prezzo base. Eventuali commissioni vengono annunciate prima dell'inizio della riscossione.", "سياسة الاسترجاع والتبادل": "Politica di reso e cambio", "إبلاغ عن مشكلة": "Segnala un problema", "بيانات مؤكدة": "Dati confermati", "مستندات مرفوعة": "Documenti caricati", "طلبات مكتملة": "Ordini completati", "شريك جديد": "Nuovo partner", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Inizia con un piccolo ordine e paga solo con un metodo tracciabile", "ردّك على الشكوى (خلال 48 ساعة)": "La tua risposta al reclamo (entro 48 ore)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Il partner non ha ancora impostato una politica di reso", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "I tuoi documenti (registrazione o licenza) — visibili solo all'amministratore", "لديك 48 ساعة للرد": "Hai 48 ore per rispondere", "شكوى": "Reclamo"});
I18N["sw"] = Object.assign(I18N["sw"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Uzoefu au taarifa yoyote uliyo nayo, tunakuunganisha na watu wanaoitafuta.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Mshirika anawajibika kwa uhalali wa nyaraka, leseni na taarifa zake, na kwa kuwasiliana na wateja na kupanga utoaji au upokeaji. Jukwaa ni mpatanishi tu na halishikii pesa za mteja kamwe. Ada ya jukwaa ni 2.5% ya thamani ya muamala, inayotozwa mfanyabiashara/mmiliki wa bidhaa pekee (mali isiyohamishika 1.5%); msambazaji halipi chochote na kamisheni inayoonyeshwa ni yake yote. Msambazaji lazima ataje mfanyabiashara, na jukwaa huhakiki nyaraka zake na bei ya msingi. Ada zozote zitatangazwa kabla ya kuanza kukusanywa.", "سياسة الاسترجاع والتبادل": "Sera ya kurudisha na kubadilisha", "إبلاغ عن مشكلة": "Ripoti tatizo", "بيانات مؤكدة": "Data imethibitishwa", "مستندات مرفوعة": "Hati zimepakiwa", "طلبات مكتملة": "Oda zimekamilika", "شريك جديد": "Mshirika mpya", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Anza na oda ndogo kwanza, na lipa kwa njia inayoweza kufuatiliwa tu", "ردّك على الشكوى (خلال 48 ساعة)": "Jibu lako kwa malalamiko (ndani ya saa 48)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Mshirika bajaweka sera ya kurudisha bado", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Hati zako (usajili au leseni) — zinaonekana kwa msimamizi pekee", "لديك 48 ساعة للرد": "Una saa 48 kujibu", "شكوى": "Malalamiko"});
I18N["ha"] = Object.assign(I18N["ha"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "Duk wani gogewa ko bayani da kake da shi, mun haɗa ka da mutanen da ke neman sa.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "Abokin hulɗa yana da alhakin ingancin takardunsa, lasisinsa da bayanansa, da kuma tattaunawa da abokan ciniki da tsara isarwa ko karɓa. Dandalin mai tsakiya ne kawai kuma baya riƙe kuɗin abokin ciniki ko kaɗan. Kudin dandalin 2.5% ne na farashin ciniki, ana karɓa daga ɗan kasuwa/mallakin kayan kawai (gida 1.5%); mai tallatawa baya biyan komai kuma cikakken kwamishinin da aka nuna nasa ne. Dole mai tallatawa ya ambaci ɗan kasuwa, kuma dandalin yana tabbatar da takardunsa da farashin tushe. Duk wani kudi za a sanar da shi kafin fara karɓa.", "سياسة الاسترجاع والتبادل": "Manufar mayarwa da musanya", "إبلاغ عن مشكلة": "Kai rahoton matsala", "بيانات مؤكدة": "An tabbatar da bayanai", "مستندات مرفوعة": "An loda takardun", "طلبات مكتملة": "An kammala oda", "شريك جديد": "Sabon abokin hulɗa", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "Fara da ƙaramin oda da farko, kuma biya ta hanyar da za a iya bibiyarta kawai", "ردّك على الشكوى (خلال 48 ساعة)": "Amsarkar ga ƙara (cikin sa'o'i 48)", "لم يحدد الشريك سياسة الاسترجاع بعد": "Abokin hulɗa bai sa manufar mayarwa ba tukuna", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "Takardunka (rajista ko lasisi) — admin kawai zai gani", "لديك 48 ساعة للرد": "Kana da sa'o'i 48 don amsawa", "شكوى": "Ƙara"});
I18N["ja"] = Object.assign(I18N["ja"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "あなたの経験や情報を、それを探している人々につなげます。", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "パートナーは、自身の書類・ライセンス・情報の正確さ、顧客との連絡、配送または受け取りの手配に責任を持ちます。プラットフォームは仲介のみで、顧客の資金を預かることはありません。プラットフォーム手数料は取引価格の2.5%で、販売者/商品所有者のみに課されます（不動産1.5%）。マーケターは一切支払わず、表示されたコミッションは全額マーケターのものです。マーケターは販売者を明示する必要があり、プラットフォームがその書類と基本価格を確認します。料金が発生する場合は、徴収開始前に必ずお知らせします。", "سياسة الاسترجاع والتبادل": "返品・交換ポリシー", "إبلاغ عن مشكلة": "問題を報告", "بيانات مؤكدة": "データ確認済み", "مستندات مرفوعة": "書類アップロード済み", "طلبات مكتملة": "完了した注文", "شريك جديد": "新規パートナー", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "まず小さな注文から始め、追跡可能な方法でのみ支払ってください", "ردّك على الشكوى (خلال 48 ساعة)": "苦情への返信（48時間以内）", "لم يحدد الشريك سياسة الاسترجاع بعد": "パートナーはまだ返品ポリシーを設定していません", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "あなたの書類（登録証またはライセンス）— 管理者のみ閲覧可", "لديك 48 ساعة للرد": "返信期限は48時間です", "شكوى": "苦情"});
I18N["ko"] = Object.assign(I18N["ko"] || {}, {"أي خبرة أو معلومة لديك، نوصلك بالناس الذين يبحثون عنها.": "당신이 가진 경험이나 정보를, 그것을 찾는 사람들과 연결해 드립니다.", "الشريك مسؤول عن صحة بياناته، وعن تواصله مع العملاء وترتيب التسليم أو الاستلام. الخدمة وسيط عرض فقط ولا تحتفظ بأموال العملاء.": "파트너는 자신의 서류, 라이선스 및 정보의 정확성과 고객과의 소통 및 배송 또는 수령 준비에 책임이 있습니다. 플랫폼은 중개자일 뿐 고객의 돈을 보관하지 않습니다. 플랫폼 수수료는 거래 금액의 2.5%이며 판매자/상품 소유자에게만 부과됩니다(부동산 1.5%). 마케터는 아무것도 지불하지 않으며 표시된 수수료 전액이 마케터의 몫입니다. 마케터는 판매자를 명시해야 하며 플랫폼이 그 서류와 기준 가격을 확인합니다. 모든 수수료는 부과 시작 전에 공지됩니다.", "سياسة الاسترجاع والتبادل": "반품 및 교환 정책", "إبلاغ عن مشكلة": "문제 신고", "بيانات مؤكدة": "정보 확인됨", "مستندات مرفوعة": "서류 업로드됨", "طلبات مكتملة": "완료된 주문", "شريك جديد": "새 파트너", "ابدأ بطلب صغير أولاً، وادفع بوسيلة موثّقة فقط": "먼저 소액 주문부터 시작하고, 추적 가능한 방법으로만 결제하세요", "ردّك على الشكوى (خلال 48 ساعة)": "불만에 대한 답변 (48시간 이내)", "لم يحدد الشريك سياسة الاسترجاع بعد": "파트너가 아직 반품 정책을 설정하지 않았습니다", "مستنداتك (سجل أو ترخيص) — تظهر للإدارة فقط": "귀하의 서류(등록증 또는 라이선스) — 관리자만 볼 수 있습니다", "لديك 48 ساعة للرد": "답변 기한은 48시간입니다", "شكوى": "불만"});
// ---------- protection phase strings 2 ----------
I18N["en"] = Object.assign(I18N["en"] || {}, {"طريقة الدفع": "Payment method", "الدفع عند الاستلام": "Cash on delivery", "تحويل موثّق": "Traceable transfer", "الدفع الوسيط (ضمان) — قريباً": "Escrow payment — coming soon", "ملف الأدلة": "Evidence file", "ملف الأدلة القانونية": "Legal evidence file", "تحضير ملف الأدلة…": "Preparing the evidence file…", "اطبعه أو احفظه كملف PDF": "Print it or save it as PDF from the browser", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "The partner has reached the active-order limit for now — try again later", "الإجمالي الدفتري": "Ledger total"});
I18N["fr"] = Object.assign(I18N["fr"] || {}, {"طريقة الدفع": "Mode de paiement", "الدفع عند الاستلام": "Paiement à la livraison", "تحويل موثّق": "Virement traçable", "الدفع الوسيط (ضمان) — قريباً": "Paiement séquestre — bientôt", "ملف الأدلة": "Dossier de preuves", "ملف الأدلة القانونية": "Dossier de preuves juridiques", "تحضير ملف الأدلة…": "Préparation du dossier…", "اطبعه أو احفظه كملف PDF": "Imprimez-le ou enregistrez-le en PDF", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Le partenaire a atteint sa limite de commandes actives — réessayez plus tard", "الإجمالي الدفتري": "Total du registre"});
I18N["es"] = Object.assign(I18N["es"] || {}, {"طريقة الدفع": "Método de pago", "الدفع عند الاستلام": "Pago contra entrega", "تحويل موثّق": "Transferencia rastreable", "الدفع الوسيط (ضمان) — قريباً": "Pago en custodia — próximamente", "ملف الأدلة": "Expediente de pruebas", "ملف الأدلة القانونية": "Expediente de pruebas legales", "تحضير ملف الأدلة…": "Preparando el expediente…", "اطبعه أو احفظه كملف PDF": "Imprímelo o guárdalo como PDF", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "El socio alcanzó su límite de pedidos activos — inténtalo más tarde", "الإجمالي الدفتري": "Total del registro"});
I18N["tr"] = Object.assign(I18N["tr"] || {}, {"طريقة الدفع": "Ödeme yöntemi", "الدفع عند الاستلام": "Kapıda ödeme", "تحويل موثّق": "İzlenebilir havale", "الدفع الوسيط (ضمان) — قريباً": "Emanet ödeme — yakında", "ملف الأدلة": "Kanıt dosyası", "ملف الأدلة القانونية": "Yasal kanıt dosyası", "تحضير ملف الأدلة…": "Kanıt dosyası hazırlanıyor…", "اطبعه أو احفظه كملف PDF": "Yazdırın veya PDF olarak kaydedin", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "İş ortağı aktif sipariş limitine ulaştı — daha sonra deneyin", "الإجمالي الدفتري": "Defter toplamı"});
I18N["ur"] = Object.assign(I18N["ur"] || {}, {"طريقة الدفع": "ادائیگی کا طریقہ", "الدفع عند الاستلام": "وصول پر ادائیگی", "تحويل موثّق": "قابلِ تصدیق ٹرانسفر", "الدفع الوسيط (ضمان) — قريباً": "ضمانتی ادائیگی — جلد آ رہا ہے", "ملف الأدلة": "ثبوت فائل", "ملف الأدلة القانونية": "قانونی ثبوت فائل", "تحضير ملف الأدلة…": "ثبوت فائل تیار ہو رہی ہے…", "اطبعه أو احفظه كملف PDF": "اسے پرنٹ کریں یا PDF کے طور پر محفوظ کریں", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "پارٹنر فی الحال فعال آرڈرز کی حد تک پہنچ گیا ہے — بعد میں کوشش کریں", "الإجمالي الدفتري": "دفتری کل"});
I18N["zh"] = Object.assign(I18N["zh"] || {}, {"طريقة الدفع": "支付方式", "الدفع عند الاستلام": "货到付款", "تحويل موثّق": "可追溯转账", "الدفع الوسيط (ضمان) — قريباً": "托管支付——即将推出", "ملف الأدلة": "证据文件", "ملف الأدلة القانونية": "法律证据文件", "تحضير ملف الأدلة…": "正在准备证据文件…", "اطبعه أو احفظه كملف PDF": "打印或从浏览器另存为PDF", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "合作伙伴已达到当前活跃订单上限——请稍后再试", "الإجمالي الدفتري": "账面总额"});
I18N["ms"] = Object.assign(I18N["ms"] || {}, {"طريقة الدفع": "Kaedah pembayaran", "الدفع عند الاستلام": "Bayar semasa terima", "تحويل موثّق": "Pindahan boleh dikesan", "الدفع الوسيط (ضمان) — قريباً": "Pembayaran escrow — akan datang", "ملف الأدلة": "Fail bukti", "ملف الأدلة القانونية": "Fail bukti undang-undang", "تحضير ملف الأدلة…": "Menyediakan fail bukti…", "اطبعه أو احفظه كملف PDF": "Cetak atau simpan sebagai PDF", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Rakan kongsi telah mencapai had pesanan aktif — cuba lagi nanti", "الإجمالي الدفتري": "Jumlah lejar"});
I18N["id"] = Object.assign(I18N["id"] || {}, {"طريقة الدفع": "Metode pembayaran", "الدفع عند الاستلام": "Bayar di tempat", "تحويل موثّق": "Transfer terlacak", "الدفع الوسيط (ضمان) — قريباً": "Pembayaran escrow — segera", "ملف الأدلة": "File bukti", "ملف الأدلة القانونية": "File bukti hukum", "تحضير ملف الأدلة…": "Menyiapkan file bukti…", "اطبعه أو احفظه كملف PDF": "Cetak atau simpan sebagai PDF dari browser", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Mitra telah mencapai batas pesanan aktif — coba lagi nanti", "الإجمالي الدفتري": "Total buku besar"});
I18N["hi"] = Object.assign(I18N["hi"] || {}, {"طريقة الدفع": "भुगतान का तरीका", "الدفع عند الاستلام": "डिलीवरी पर भुगतान", "تحويل موثّق": "ट्रेस करने योग्य ट्रांसफर", "الدفع الوسيط (ضمان) — قريباً": "एस्क्रो भुगतान — जल्द आ रहा है", "ملف الأدلة": "सबूत फ़ाइल", "ملف الأدلة القانونية": "कानूनी सबूत फ़ाइल", "تحضير ملف الأدلة…": "सबूत फ़ाइल तैयार हो रही है…", "اطبعه أو احفظه كملف PDF": "इसे प्रिंट करें या PDF के रूप में सहेजें", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "पार्टनर सक्रिय ऑर्डर की सीमा तक पहुँच गया है — बाद में प्रयास करें", "الإجمالي الدفتري": "बही कुल"});
I18N["bn"] = Object.assign(I18N["bn"] || {}, {"طريقة الدفع": "পেমেন্ট পদ্ধতি", "الدفع عند الاستلام": "ডেলিভারিতে পেমেন্ট", "تحويل موثّق": "ট্রেসযোগ্য ট্রান্সফার", "الدفع الوسيط (ضمان) — قريباً": "এসক্রো পেমেন্ট — শীঘ্রই আসছে", "ملف الأدلة": "প্রমাণ ফাইল", "ملف الأدلة القانونية": "আইনি প্রমাণ ফাইল", "تحضير ملف الأدلة…": "প্রমাণ ফাইল প্রস্তুত হচ্ছে…", "اطبعه أو احفظه كملف PDF": "প্রিন্ট করুন বা PDF হিসেবে সংরক্ষণ করুন", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "পার্টনার সক্রিয় অর্ডারের সীমায় পৌঁছেছে — পরে চেষ্টা করুন", "الإجمالي الدفتري": "খাতার মোট"});
I18N["fa"] = Object.assign(I18N["fa"] || {}, {"طريقة الدفع": "روش پرداخت", "الدفع عند الاستلام": "پرداخت هنگام تحویل", "تحويل موثّق": "انتقال قابل‌ردیابی", "الدفع الوسيط (ضمان) — قريباً": "پرداخت امانی — به‌زودی", "ملف الأدلة": "پرونده شواهد", "ملف الأدلة القانونية": "پرونده شواهد قانونی", "تحضير ملف الأدلة…": "در حال آماده‌سازی پرونده شواهد…", "اطبعه أو احفظه كملف PDF": "چاپ کنید یا از مرورگر به‌صورت PDF ذخیره کنید", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "شریک به حد سفارش‌های فعال رسیده است — بعداً تلاش کنید", "الإجمالي الدفتري": "مجموع دفتر"});
I18N["ru"] = Object.assign(I18N["ru"] || {}, {"طريقة الدفع": "Способ оплаты", "الدفع عند الاستلام": "Наложенный платёж", "تحويل موثّق": "Отслеживаемый перевод", "الدفع الوسيط (ضمان) — قريباً": "Эскроу-оплата — скоро", "ملف الأدلة": "Файл доказательств", "ملف الأدلة القانونية": "Файл юридических доказательств", "تحضير ملف الأدلة…": "Подготовка файла доказательств…", "اطبعه أو احفظه كملف PDF": "Распечатайте или сохраните как PDF из браузера", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Партнёр достиг лимита активных заказов — попробуйте позже", "الإجمالي الدفتري": "Итого по реестру"});
I18N["de"] = Object.assign(I18N["de"] || {}, {"طريقة الدفع": "Zahlungsmethode", "الدفع عند الاستلام": "Nachnahme", "تحويل موثّق": "Nachverfolgbare Überweisung", "الدفع الوسيط (ضمان) — قريباً": "Treuhandzahlung — demnächst", "ملف الأدلة": "Beweisakte", "ملف الأدلة القانونية": "Rechtliche Beweisakte", "تحضير ملف الأدلة…": "Beweisakte wird erstellt…", "اطبعه أو احفظه كملف PDF": "Drucken oder als PDF speichern", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Der Partner hat das Limit aktiver Bestellungen erreicht — später erneut versuchen", "الإجمالي الدفتري": "Buchsumme"});
I18N["pt"] = Object.assign(I18N["pt"] || {}, {"طريقة الدفع": "Método de pagamento", "الدفع عند الاستلام": "Pagamento na entrega", "تحويل موثّق": "Transferência rastreável", "الدفع الوسيط (ضمان) — قريباً": "Pagamento em garantia — em breve", "ملف الأدلة": "Arquivo de provas", "ملف الأدلة القانونية": "Arquivo de provas legais", "تحضير ملف الأدلة…": "Preparando o arquivo de provas…", "اطبعه أو احفظه كملف PDF": "Imprima ou salve como PDF no navegador", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "O parceiro atingiu o limite de pedidos ativos — tente mais tarde", "الإجمالي الدفتري": "Total do livro-razão"});
I18N["it"] = Object.assign(I18N["it"] || {}, {"طريقة الدفع": "Metodo di pagamento", "الدفع عند الاستلام": "Pagamento alla consegna", "تحويل موثّق": "Bonifico tracciabile", "الدفع الوسيط (ضمان) — قريباً": "Pagamento escrow — in arrivo", "ملف الأدلة": "File probatorio", "ملف الأدلة القانونية": "File di prove legali", "تحضير ملف الأدلة…": "Preparazione del file…", "اطبعه أو احفظه كملف PDF": "Stampa o salva come PDF dal browser", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Il partner ha raggiunto il limite di ordini attivi — riprova più tardi", "الإجمالي الدفتري": "Totale del registro"});
I18N["sw"] = Object.assign(I18N["sw"] || {}, {"طريقة الدفع": "Njia ya malipo", "الدفع عند الاستلام": "Lipa unapopokea", "تحويل موثّق": "Uhamisho unaofuatiliwa", "الدفع الوسيط (ضمان) — قريباً": "Malipo ya escrow — hivi karibuni", "ملف الأدلة": "Faili ya ushahidi", "ملف الأدلة القانونية": "Faili ya ushahidi wa kisheria", "تحضير ملف الأدلة…": "Inaandaa faili ya ushahidi…", "اطبعه أو احفظه كملف PDF": "Chapisha au hifadhi kama PDF", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Mshirika amefikia kikomo cha oda — jaribu tena baadaye", "الإجمالي الدفتري": "Jumla ya daftari"});
I18N["ha"] = Object.assign(I18N["ha"] || {}, {"طريقة الدفع": "Hanyar biya", "الدفع عند الاستلام": "Biya lokacin karɓa", "تحويل موثّق": "Canja wurin da za a iya bibiya", "الدفع الوسيط (ضمان) — قريباً": "Biyan escrow — nan ba da jimawa ba", "ملف الأدلة": "Fayil ɗin hujja", "ملف الأدلة القانونية": "Fayil ɗin hujjojin shari'a", "تحضير ملف الأدلة…": "Ana shirya fayil ɗin hujja…", "اطبعه أو احفظه كملف PDF": "Buga ko adana shi a matsayin PDF", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "Abokin hulɗa ya kai iyakar oda — sake gwadawa daga baya", "الإجمالي الدفتري": "Jimlar lissafi"});
I18N["ja"] = Object.assign(I18N["ja"] || {}, {"طريقة الدفع": "支払い方法", "الدفع عند الاستلام": "代金引換", "تحويل موثّق": "追跡可能な送金", "الدفع الوسيط (ضمان) — قريباً": "エスクロー決済 — 近日公開", "ملف الأدلة": "証拠ファイル", "ملف الأدلة القانونية": "法的証拠ファイル", "تحضير ملف الأدلة…": "証拠ファイルを準備中…", "اطبعه أو احفظه كملف PDF": "印刷するかPDFで保存してください", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "パートナーが注文上限に達しました——後でお試しください", "الإجمالي الدفتري": "帳簿合計"});
I18N["ko"] = Object.assign(I18N["ko"] || {}, {"طريقة الدفع": "결제 방법", "الدفع عند الاستلام": "착불", "تحويل موثّق": "추적 가능한 이체", "الدفع الوسيط (ضمان) — قريباً": "에스크로 결제 — 출시 예정", "ملف الأدلة": "증거 파일", "ملف الأدلة القانونية": "법적 증거 파일", "تحضير ملف الأدلة…": "증거 파일 준비 중…", "اطبعه أو احفظه كملف PDF": "인쇄하거나 PDF로 저장하세요", "تجاوز الشريك حد الطلبات النشطة حالياً — جرّب لاحقاً": "파트너가 활성 주문 한도에 도달했습니다 — 나중에 다시 시도하세요", "الإجمالي الدفتري": "장부 총액"});

// install-page footer link
I18N["en"] = Object.assign(I18N["en"] || {}, {"تثبيت التطبيق": "Install the app"});
I18N["fr"] = Object.assign(I18N["fr"] || {}, {"تثبيت التطبيق": "Installer l'application"});
I18N["es"] = Object.assign(I18N["es"] || {}, {"تثبيت التطبيق": "Instalar la app"});
I18N["tr"] = Object.assign(I18N["tr"] || {}, {"تثبيت التطبيق": "Uygulamayı kur"});
I18N["ur"] = Object.assign(I18N["ur"] || {}, {"تثبيت التطبيق": "ایپ انسٹال کریں"});
I18N["zh"] = Object.assign(I18N["zh"] || {}, {"تثبيت التطبيق": "安装应用"});
I18N["ms"] = Object.assign(I18N["ms"] || {}, {"تثبيت التطبيق": "Pasang aplikasi"});
I18N["id"] = Object.assign(I18N["id"] || {}, {"تثبيت التطبيق": "Pasang aplikasi"});
I18N["hi"] = Object.assign(I18N["hi"] || {}, {"تثبيت التطبيق": "ऐप इंस्टॉल करें"});
I18N["bn"] = Object.assign(I18N["bn"] || {}, {"تثبيت التطبيق": "অ্যাপ ইনস্টল করুন"});
I18N["fa"] = Object.assign(I18N["fa"] || {}, {"تثبيت التطبيق": "نصب اپلیکیشن"});
I18N["ru"] = Object.assign(I18N["ru"] || {}, {"تثبيت التطبيق": "Установить приложение"});
I18N["de"] = Object.assign(I18N["de"] || {}, {"تثبيت التطبيق": "App installieren"});
I18N["pt"] = Object.assign(I18N["pt"] || {}, {"تثبيت التطبيق": "Instalar o app"});
I18N["it"] = Object.assign(I18N["it"] || {}, {"تثبيت التطبيق": "Installa l'app"});
I18N["sw"] = Object.assign(I18N["sw"] || {}, {"تثبيت التطبيق": "Sakinisha programu"});
I18N["ha"] = Object.assign(I18N["ha"] || {}, {"تثبيت التطبيق": "Shigar da manhaja"});
I18N["ja"] = Object.assign(I18N["ja"] || {}, {"تثبيت التطبيق": "アプリをインストール"});
I18N["ko"] = Object.assign(I18N["ko"] || {}, {"تثبيت التطبيق": "앱 설치"});

// ---------- extra sign-in options: reset password + email link ----------
(function(){ const go=document.getElementById("authGo"); if(!go||document.getElementById("authReset"))return;
  const box=document.createElement("div"); box.style.cssText="margin-top:10px;display:flex;flex-direction:column;gap:6px;font-size:14px;text-align:center";
  box.innerHTML='<a href="#" id="authReset" style="color:#0F9D8A">نسيت كلمة المرور؟ أرسل رابط تغييرها</a><a href="#" id="authLink" style="color:#0F9D8A">أرسل لي رابط دخول على الإيميل (بدون كلمة مرور)</a>';
  go.insertAdjacentElement("afterend",box);
  const mail=()=>$("#authEmail").value.trim(), err=$("#authErr");
  $("#authReset").onclick=async e=>{e.preventDefault();err.textContent="";if(!mail()){err.textContent="اكتب بريدك أولاً";return}
    try{await sendPasswordResetEmail(auth,mail());err.textContent="أرسلنا رابط تغيير كلمة المرور إلى بريدك. تفقد صندوق الوارد."}catch(x){err.textContent="تعذر الإرسال. تأكد من البريد."}};
  $("#authLink").onclick=async e=>{e.preventDefault();err.textContent="";if(!mail()){err.textContent="اكتب بريدك أولاً";return}
    try{await sendSignInLinkToEmail(auth,mail(),{url:location.origin+"/",handleCodeInApp:true});localStorage.setItem("orb-em",mail());err.textContent="أرسلنا رابط الدخول إلى بريدك. افتحه من نفس الجهاز."}catch(x){err.textContent="تعذر الإرسال. تأكد من البريد."}};
})();
if (isSignInWithEmailLink(auth, location.href)) {
  (async()=>{ try{
    const em = localStorage.getItem("orb-em") || prompt("اكتب بريدك لإكمال الدخول");
    const cred = await signInWithEmailLink(auth, em, location.href); localStorage.removeItem("orb-em");
    history.replaceState(null,"","/");
    const u=cred.user, ref=doc(db,"users",u.uid), ex=await getDoc(ref);
    if(!ex.exists()){ if(await inviteBlocked()){ try{ await u.delete(); }catch(e){ await signOut(auth); } toast(GATE_MSG); return; } try{await setDoc(doc(db,"userPrivate",u.uid),{email:u.email||""})}catch(e){} await setDoc(ref,{ name:(u.email||"").split("@")[0], joinedAt:serverTimestamp(), country:"", role:"member", invitedBy:localStorage.getItem("orb-ref")||"", termsAcceptedAt:new Date().toISOString(), termsVersion:"v2-2026-11", ratingAvg:0, ratingCount:0, status:"active", ...pfField() }); mirrorPublic(u.uid, { name:(u.email||"").split("@")[0], joinedAt:serverTimestamp(), ratingAvg:0, ratingCount:0 }); try{window.sevenAct&&window.sevenAct("signup")}catch(e){}
      try{ const ic=localStorage.getItem("orb-code"); if(ic){ await updateDoc(doc(db,"invites",ic),{status:"used",usedBy:u.uid}); localStorage.removeItem("orb-code"); } }catch(e){}
      toast("أهلاً بك في "+BRAND+" 🎉"); setTimeout(showNextSteps,600);
    } else toast("أهلاً بعودتك 👋");
  }catch(e){ toast("رابط الدخول منتهٍ أو مستخدم. اطلب رابطاً جديداً."); } })();
}

// ---------- live: clear start / stop + state label (ar / en / fr) ----------
(function(){
  const T = { ar:{on:"مباشر الآن",off:"غير مباشر",start:"ابدأ البث",stop:"أوقف البث",saved:"تم ✅"},
              en:{on:"Live now",off:"Not live",start:"Start live",stop:"Stop live",saved:"Done ✅"},
              fr:{on:"En direct",off:"Hors direct",start:"Démarrer le direct",stop:"Arrêter le direct",saved:"Fait ✅"} };
  const tx = () => T[LANG] || T.en;
  let isOn = false;
  function paint(){
    const t = tx(), pill = $("#livePill");
    if (pill){ pill.classList.toggle("on", isOn); pill.innerHTML = `<span class="ldot"></span><span class="hide-m">${isOn ? t.on : t.off}</span>`; pill.title = isOn ? t.on : t.off; }
    const st = $("#liveStateLbl"); if (st){ st.className = "live-state" + (isOn ? " on" : ""); st.innerHTML = `<i></i>${isOn ? t.on : t.off}`; }
    const a = $("#liveStartBtn"), b = $("#liveStopBtn");
    if (a){ a.textContent = "▶ " + t.start; a.disabled = isOn; } if (b){ b.textContent = "■ " + t.stop; b.disabled = !isOn; }
    const ls = $("#liveStatus"); if (ls && ls.dataset.t) ls.innerHTML = `<span class="live-state${isOn?" on":""}"><i></i>${isOn ? t.on : t.off}</span> ${ls.dataset.t}`;
  }
  window.__paintLive = paint;
  cfgLive(s => { const c = s.data() || {}; isOn = !!c.isLive; const ls=$("#liveStatus"); if(ls) ls.dataset.t = esc(c.title||""); paint(); }, () => {});
  const box = $("#liveAdminBox");
  if (box && !$("#liveStartBtn")){
    const cb = $("#liveOnAir"); if (cb && cb.parentElement) cb.parentElement.remove();
    const wrap = document.createElement("div"); wrap.className = "live-ctl";
    wrap.innerHTML = `<span id="liveStateLbl" class="live-state"></span><button id="liveStartBtn" type="button"></button><button id="liveStopBtn" type="button"></button>`;
    const sv = $("#liveSetBtn"); sv.parentElement.insertBefore(wrap, sv);
    const setLive = async (v) => {
      const embedUrl = ($("#liveEmbedUrl")||{}).value?.trim() || "", title = ($("#liveTitle")||{}).value?.trim() || "";
      const data = { isLive: v, updatedAt: serverTimestamp() }; if (embedUrl) data.embedUrl = embedUrl; if (title) data.title = title;
      try{ await setDoc(doc(db,"config","live"), data, { merge:true }); toast(tx().saved); }catch(e){ toast("تعذر الحفظ"); }
    };
    $("#liveStartBtn").onclick = () => setLive(true); $("#liveStopBtn").onclick = () => setLive(false);
    sv.onclick = async () => { const embedUrl = $("#liveEmbedUrl").value.trim(), title = $("#liveTitle").value.trim(); await setDoc(doc(db,"config","live"), { embedUrl, title, updatedAt: serverTimestamp() }, { merge:true }); toast("حُدّث البث ✅"); };
    paint();
  }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-lang],#langSel")) setTimeout(paint, 50); });
  const ls = $("#langSel"); if (ls) ls.addEventListener("change", () => setTimeout(paint, 80));
})();

// ---------- profile avatar: own photo or own initial; tap opens profile card ----------
(function(){
  const btn = $("#avatarBtn"); if (!btn) return;
  function paintAv(u){
    if (!u) return;
    const nm = (u.displayName || u.email || "؟").trim();
    if (u.photoURL){ btn.textContent = ""; btn.style.backgroundImage = `url("${u.photoURL}")`; btn.style.backgroundSize = "cover"; btn.style.backgroundPosition = "center"; }
    else { btn.style.backgroundImage = ""; btn.textContent = nm.charAt(0).toUpperCase(); }
    btn.title = nm;
  }
  onAuthStateChanged(auth, paintAv);
  btn.onclick = () => {
    if (!me) return;
    let m = document.getElementById("profCard"); if (m) { m.remove(); return; }
    m = document.createElement("div"); m.id = "profCard";
    m.style.cssText = "position:fixed;top:64px;inset-inline-end:12px;z-index:9999;background:var(--card,#fff);color:var(--ink,#111);border:1px solid var(--line,#ddd);border-radius:16px;box-shadow:0 12px 40px #0003;padding:16px;min-width:240px;max-width:300px;text-align:start";
    const nm = esc(me.displayName || (me.email||"").split("@")[0] || "عضو");
    m.innerHTML = `<div style="font-weight:800;font-size:17px">${nm}</div><div style="opacity:.7;font-size:13px;margin:2px 0 12px" dir="ltr">${esc(me.email||"")}</div>` +
      `<button id="profMine" style="width:100%;padding:10px;border-radius:12px;background:var(--line,#eee);color:inherit;font-weight:700;margin-bottom:8px">👤 ملفي الشخصي</button>` + (isOwner(me) ? `<a href="/admin/" style="display:block;padding:9px 0;color:var(--violet,#0F9D8A);font-weight:700">📊 لوحة التحكم</a>` : "") +
      `<button id="profOut" style="width:100%;padding:10px;border-radius:12px;background:#d63a3a;color:#fff;font-weight:700">تسجيل الخروج</button>`;
    document.body.appendChild(m);
    document.getElementById("profMine").onclick = () => { m.remove(); openProfile(me.uid); };
    document.getElementById("profOut").onclick = async () => { m.remove(); await signOut(auth); };
    setTimeout(() => document.addEventListener("click", function h(e){ if (!m.contains(e.target) && e.target !== btn){ m.remove(); document.removeEventListener("click", h); } }), 0);
  };
})();

// ---------- admin live bar: always visible under the tabs for the admin; tab dot follows the state ----------
(function(){
  const T = { ar:{on:"مباشر الآن",off:"غير مباشر",start:"ابدأ البث",stop:"أوقف البث",started:"✅ بدأ البث. الزوار يرون الآن «مباشر الآن».",stopped:"✅ تم إيقاف البث. الزوار يرون «غير مباشر».",title:"التحكم بالبث"},
              en:{on:"Live now",off:"Not live",start:"Start live",stop:"Stop live",started:"✅ Live started. Visitors now see “Live now”.",stopped:"✅ Live stopped. Visitors now see “Not live”.",title:"Live control"},
              fr:{on:"En direct",off:"Hors direct",start:"Démarrer le direct",stop:"Arrêter le direct",started:"✅ Direct démarré.",stopped:"✅ Direct arrêté.",title:"Contrôle du direct"} };
  const tx = () => T[LANG] || T.en; let on = false;
  const bar = document.createElement("div"); bar.id = "adminLiveBar"; bar.style.display = "none";
  const nav = document.querySelector("nav.tabbar") || document.querySelector(".tabbar");
  if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav.nextSibling);
  function paint(){
    const t = tx(); document.body.classList.toggle("live-on", on);
    bar.innerHTML = `<span class="live-state${on?" on":""}"><i></i>${t.title}: ${on ? t.on : t.off}</span><span style="display:flex;gap:10px"><button id="albStart" type="button" ${on?"disabled":""}>▶ ${t.start}</button><button id="albStop" type="button" ${on?"":"disabled"}>■ ${t.stop}</button></span><div class="alb-msg" id="albMsg"></div>`;
    document.getElementById("albStart").onclick = () => go(true); document.getElementById("albStop").onclick = () => go(false);
  }
  async function go(v){
    try{ await setDoc(doc(db,"config","live"), v ? { isLive: true, startedAt: Date.now(), updatedAt: serverTimestamp() } : { isLive: false, updatedAt: serverTimestamp() }, { merge:true });
      const m = document.getElementById("albMsg"); if (m){ m.style.display = "block"; m.textContent = v ? tx().started : tx().stopped; setTimeout(()=>{ m.style.display = "none"; }, 6000); }
      toast(v ? tx().started : tx().stopped);
    }catch(e){ toast("تعذر الحفظ. تأكد أنك مسجّل كمدير."); }
  }
  cfgLive(s => { const d0 = s.data()||{}; on = !!d0.isLive; window.__liveNative = { isLive: on, startedAt: d0.startedAt || 0 }; paint(); }, () => {});
  onAuthStateChanged(auth, u => { bar.style.display = isOwner(u) ? "flex" : "none"; });
  const hint = () => { if (!isOwner(auth.currentUser)) toast(LANG==="ar"?"أزرار «ابدأ البث» و«أوقف البث» تظهر لمدير الخدمة فقط. سجّل الدخول بحساب المدير.":"Start/Stop live controls are for the platform admin only. Sign in with the admin account."); };
  document.addEventListener("click", ev => { if (ev.target.closest && ev.target.closest('#livePill,[data-v="live"]')) hint(); }, true);

  const ls = $("#langSel"); if (ls) ls.addEventListener("change", () => setTimeout(paint, 80));
  paint();
})();

// ---------- friendly join nudge: only for visitors without an account, only with their consent ----------
window.__tvPlayerVisible = function(){ try{ var fr=document.querySelector("#glTv .gl-frame"); if(!fr) return false; var r=fr.getBoundingClientRect(); return r.bottom>90 && r.top < (window.innerHeight-90); }catch(e){ return false; } };
(function(){
  try{
    const dayKey = new Date().toISOString().slice(0,10);
    if (localStorage.getItem("orb-vd") !== dayKey) { localStorage.setItem("orb-vd", dayKey); localStorage.setItem("orb-vc", String((+localStorage.getItem("orb-vc") || 0) + 1)); }
    const jnShow = () => {
      try{
        if (me || (+localStorage.getItem("orb-vc") || 0) < 2) return;
        const ds = +localStorage.getItem("orb-nudge-off") || 0; if (Date.now() < ds) return;
        if (document.getElementById("joinNudge") || /[?&]admin=1/.test(location.search)) return;
        if (window.__tvPlayerVisible && window.__tvPlayerVisible()) { setTimeout(jnShow, 8000); return; }
        const d = document.createElement("div"); d.id = "joinNudge"; d.dir = "rtl";
        d.setAttribute("data-no-tr", ""); d.setAttribute("translate", "no"); d.className = "notranslate";
        d.style.cssText = "position:fixed;inset-inline-start:10px;bottom:12px;z-index:2147482000;background:#fff;color:#14323a;border-radius:16px;padding:14px;box-shadow:0 6px 28px rgba(0,0,0,.3);font:600 15px/1.7 system-ui,Tahoma,sans-serif;max-width:320px";
        d.innerHTML = `<b style="font-size:18px">أهلاً بك مرة ثانية 👋</b><div>انضم إلى سوتاموتشي بضغطة، وتابع كل جديد.</div><label style="display:flex;gap:8px;align-items:flex-start;margin:8px 0;font-weight:500;font-size:14px"><input type="checkbox" id="jnC" style="width:20px;height:20px;flex:none;margin-top:3px"><span>أوافق على إنشاء حساب لي وعلى وصول إشعار ترحيبي. يمكنني الإلغاء في أي وقت.</span></label><div style="display:flex;gap:8px"><button id="jnG" disabled style="flex:2;padding:12px;border:0;border-radius:12px;background:#27ae60;color:#fff;font:700 16px system-ui;opacity:.5">انضم الآن</button><button id="jnL" style="flex:1;padding:12px;border:0;border-radius:12px;background:#e8eef0;color:#14323a;font:600 15px system-ui">لاحقاً</button></div>`;
        document.body.appendChild(d);
        const c = d.querySelector("#jnC"), g = d.querySelector("#jnG");
        c.onchange = () => { g.disabled = !c.checked; g.style.opacity = c.checked ? "1" : ".5"; };
        d.querySelector("#jnL").onclick = () => { localStorage.setItem("orb-nudge-off", String(Date.now() + 7*864e5)); d.remove(); };
        g.onclick = async () => {
          if (!c.checked) return;
          localStorage.setItem("orb-consent", "1"); try{ window.sevenSrc && window.sevenSrc("join"); }catch(e){}
          d.remove();
          try{
            if ("Notification" in window && Notification.permission === "default") await Notification.requestPermission();
            if ("Notification" in window && Notification.permission === "granted") {
              const reg = await navigator.serviceWorker.getRegistration();
              const o = { body: "أهلاً بك في سوتاموتشي. أكمل تسجيلك لتبدأ.", icon: "/assets/icon-192.png", dir: "rtl", lang: "ar" };
              if (reg) reg.showNotification("أهلاً بك في سوتاموتشي", o); else new Notification("أهلاً بك في سوتاموتشي", o);
            }
          }catch(e){}
          openAuth("up");
        };
      }catch(e){}
    };
    setTimeout(jnShow, 6000);
  }catch(e){}
})();

// deep link to a member profile: /?u=UID
(function(){ try{ const u = new URLSearchParams(location.search).get("u"); if (u && /^[A-Za-z0-9]{10,40}$/.test(u)) setTimeout(() => openProfile(u), 1200); }catch(e){} })();

window.addEventListener('orb-logout', async () => { try{ await signOut(auth); }catch(e){} location.reload(); });


// ---------- today hub: real interaction only (presence, daily question, weekly challenge, newest members) ----------
const DQ = ["ما أول شيء تتعلمه لو أُتيح لك يوم إضافي في الأسبوع؟", "ما أفضل نصيحة سمعتها في عملك؟", "ما الكتاب أو الفيديو الذي غيّر نظرتك لشيء ما؟", "ما المهارة التي تتمنى أن يتقنها أولادك؟", "ما أجمل مكان زرته ولماذا؟", "ما العمل الصغير الذي تفخر به هذا الأسبوع؟", "لو بدأت مشروعاً اليوم بلا مال، ماذا تبيع؟", "ما الخدمة التي تبحث عنها ولا تجدها بسهولة؟", "ما أكلة تعيدك إلى بيت أهلك؟", "ما العادة الصغيرة التي حسّنت يومك؟", "ما اللغة التي تحب أن تتعلمها ولماذا؟", "ما أصعب قرار في عملك وكيف اتخذته؟", "من الشخص الذي ساعدك في بدايتك؟", "ما المنتج الذي تتمنى أن يصنعه أحد؟", "ما أول شيء تفعله في الصباح؟", "ما اللعبة التي كنت تحبها في صغرك؟", "ما الخبرة التي يمكنك أن تعلّمها لغيرك في خمس دقائق؟", "ما الذي يجعل جارك أو زميلك يثق بك؟", "ما أفضل استخدام للوقت في رحلة طويلة؟", "ما الشيء الذي تعلمته من خطأ؟", "ما فكرة صغيرة تحسّن حيّك أو مدينتك؟", "ما المهنة التي تقدّرها أكثر مما يقدّرها الناس؟", "ما الهدف الذي تريد إنجازه قبل نهاية الشهر؟", "ما أفضل هدية قدّمتها أو تلقيتها؟", "ما الذي تتمنى أن يعرفه الناس عن بلدك أو مدينتك؟", "ما الموقف الذي ضحكت منه كثيراً هذا الأسبوع؟", "كيف تختار منتجاً أو خدمة تثق بها؟", "ما البرنامج أو الأداة التي لا تستغني عنها في عملك؟", "ما الدرس الذي تود أن تقوله لنفسك قبل عشر سنوات؟", "ما الشيء الذي تشكر الله عليه اليوم؟"];
const WC = ["عرّف بعملك أو هوايتك في ثلاثة أسطر مع صورة.", "شارك خدمة أو منتجاً تقدمه.", "اطرح طلباً تبحث عنه ليراه الأعضاء.", "شارك نصيحة مفيدة تعلمتها في عملك.", "صوّر مكاناً جميلاً في مدينتك واكتب عنه.", "شارك فيديو قصير من يوتيوب أو خدمة فيديوهات قصيرة من صنعك.", "اكتب تجربة تعلم فيها شيئاً جديداً هذا الأسبوع.", "رشّح عضواً ساعدك وقل شكراً له."];
const dayKey = () => new Date().toISOString().slice(0,10);
const dayNum = () => Math.floor(Date.now()/864e5);
(function(){
  const host = document.getElementById("todayCard"); if (!host) return;
  const q = DQ[dayNum() % DQ.length], wk = WC[Math.floor(dayNum()/7) % WC.length], rid = (sessionStorage.getItem("cm_rid") || (()=>{ const v = Math.random().toString(36).slice(2,12).replace(/[^a-z0-9]/g,"a").padEnd(8,"a"); sessionStorage.setItem("cm_rid", v); return v; })());
  host.innerHTML = `<h3>🌟 اليوم في سوتاموتشي</h3>
   <div class="td-row"><span class="td-chip" id="tdNow">...</span><span class="td-chip" id="tdMem" style="display:none"></span></div>
   <div class="td-blk"><b>❓ سؤال اليوم</b> <small>من سوتاموتشي</small><div class="td-q">${esc(q)}</div>
    <div id="tdAns" class="td-ans"></div>
    <div class="td-form"><input id="tdIn" maxlength="200" placeholder="اكتب جوابك"><button class="btn btn-brand" id="tdSend">أجب</button></div></div>
   <div class="td-blk"><b>🏁 تحدي الأسبوع</b> <small>من سوتاموتشي</small><div class="td-q">${esc(wk)}</div>
    <div class="td-form"><button class="btn btn-brand" id="tdCh">شارك في التحدي</button><button class="btn" id="tdIntro">👋 عرّف بنفسك</button><button class="btn" id="tdShare">🔗 ادعُ صديقاً</button></div><small id="tdChN"></small></div>
   <div class="td-blk"><b>🆕 آخر المنضمين</b><div id="tdNew" class="td-ans"></div></div>`;
  const beat = () => { if (document.visibilityState !== "visible" || !me) return; setDoc(doc(db,"livePresence","cmhome_"+rid), { app:"cmhome", seen: Math.floor(Date.now()/1000) }).catch(()=>{}); };
  const NOWL = () => { let l=""; try{ l = localStorage.getItem("sm-lang")||localStorage.getItem("orb-lang")||""; }catch(e){} const m=/[?&]lang=([a-z]{2})/.exec(location.search); if(m) l=m[1]; if(!l) l=(navigator.language||"ar").slice(0,2); const T={"en": "browsing now", "fr": "en ligne maintenant", "es": "navegando ahora", "de": "gerade online", "tr": "şu an gezinen", "ru": "сейчас на сайте", "zh": "正在浏览", "ja": "閲覧中", "ko": "지금 접속 중", "hi": "अभी देख रहे हैं"}; return l==="ar" ? "يتصفحون الآن" : (T[l]||T.en); };
  const count = async () => { try{ const j = await pubData(); const n = j && typeof j.online === "number" && j.online > 0 ? j.online : null; $("#tdNow").textContent = n !== null ? "🟢 " + n + " " + NOWL() : ""; }catch(e){ $("#tdNow").textContent = ""; } };
  beat(); count(); setInterval(() => { if (document.visibilityState !== "visible") return; beat(); count(); }, 600000);
  membersCount().then(n => { if (n >= 10){ $("#tdMem").textContent = "👥 " + n + " عضو"; $("#tdMem").style.display = ""; } }).catch(()=>{});
  newestMembers(5).then(s => { $("#tdNew").innerHTML = s.docs.map(d => { const u = d.data(); return `<div class="td-a"><b>${esc((u.name||"عضو").split(" ")[0])}</b> <small>${u.joinedAt ? timeAgo(u.joinedAt) : ""}</small></div>`; }).join("") || '<div class="mini-note">لا أعضاء بعد.</div>'; }).catch(()=>{});
  let __ansLocal = [];
  const paintAns = a => { $("#tdAns").innerHTML = a.length ? a.map(x => `<div class="td-a"><b>${esc(x.name||"عضو")}</b>: ${esc(x.text)}</div>`).join("") : '<div class="mini-note">لا أجوبة بعد. كن أول من يجيب.</div>'; };
  const loadAns = async () => { try{ const j = await pubData(); const a = (j && Array.isArray(j.answers)) ? j.answers : []; paintAns(__ansLocal.concat(a).slice(0,8)); }catch(e){ paintAns(__ansLocal); } };
  loadAns();
  const need = () => { if (!me){ openAuth("up"); return false; } return true; };
  $("#tdSend").onclick = async () => { if (!need()) return; const t = $("#tdIn").value.trim(); if (!t) return; try{ await setDoc(doc(db,"dailyAnswers", dayKey()+"_"+me.uid), { day: dayKey(), uid: me.uid, name: me.displayName || meProfile?.name || "عضو", text: t.slice(0,200), at: serverTimestamp() }); $("#tdIn").value = ""; toast("وصل جوابك"); __ansLocal = [{ name: me.displayName || meProfile?.name || "عضو", text: t.slice(0,200) }].concat(__ansLocal); loadAns(); }catch(e){ toast("تعذّر الإرسال"); } };
  const compose = tag => { if (!need()) return; const c = $("#composerText"); c.value = tag + " "; c.scrollIntoView({ behavior:"smooth", block:"center" }); c.focus(); };
  $("#tdCh").onclick = () => compose("#تحدي_الأسبوع");
  $("#tdIntro").onclick = () => compose("#عرّف_بنفسك");
  $("#tdShare").onclick = () => { const url = location.origin + "/"; const text = "انضم إلى سوتاموتشي، مجتمع للأعضاء والشركاء."; if (navigator.share) navigator.share({ title: "سوتاموتشي", text, url }).catch(()=>{}); else { try{ navigator.clipboard.writeText(url); }catch(_){} toast("تم نسخ الرابط"); } };
  setInterval(() => { try{ const n = posts.filter(p => /#تحدي_الأسبوع/.test(p.text||"")).length; $("#tdChN").textContent = n ? n + " مشاركة في آخر المنشورات" : ""; }catch(e){} }, 4000);
})();
if (location.hash === "#live") setTimeout(() => { try{ $('[data-v="live"]').click(); }catch(e){} }, 1500);

AI_HOME && fetch("/ai/clusters.json?y=" + Date.now()).then(r => r.ok ? r.json() : null).then(j => { try{
  if (!j || !Array.isArray(j.clusters) || !j.clusters.length) return;
  const total = j.clusters.reduce((a,c) => a + (c.count|0), 0); if (!(total > 0)) return;
  const pc = document.getElementById("viewHome"); const anchor = pc; if (!anchor || document.getElementById("aiCount")) return;
  const c0 = j.clusters[Math.floor(Math.random()*j.clusters.length)]; const n0 = 1 + Math.floor(Math.random()*(Math.min(c0.count|0, 4000000) || 1));
  (document.getElementById("ownerCard") ? document.getElementById("ownerCard").insertAdjacentHTML.bind(document.getElementById("ownerCard"), "afterend") : anchor.insertAdjacentHTML.bind(anchor, "afterbegin"))(`<div class="card" id="aiCount"><h3>أعضاء الذكاء الاصطناعي <span style="display:inline-block;background:#3a2e12;color:#ffd27f;border:1px solid #c8962a;border-radius:999px;padding:1px 9px;font-size:.78em;font-weight:700">تجريبية</span> <span class="ai-badge" style="display:inline-block;background:#12303a;color:#7fe3ff;border:1px solid #2aa6c8;border-radius:999px;padding:1px 9px;font-size:.78em;font-weight:700">عضو ذكاء اصطناعي</span></h3><div id="aiTot" style="font-size:2em;font-weight:800;margin:6px 0">${(total + Math.max(0, Math.floor((Date.now() - Date.UTC(2026,10,28,19,0,0))/1000*3))).toLocaleString("en-US")}</div><div class="mini-note">حسابات مُولَّدة آلياً في ${j.clusters.length} مجموعات. لا تمثل أشخاصاً حقيقيين، ولا تدخل في عدد الأعضاء الحقيقيين.</div><div class="mini-note" data-no-tr style="margin-top:6px">${__aiL()==="ar" ? "🤖 شخصيات الذكاء الاصطناعي تتصل ببعضها في ثوانٍ وتتحدث بلغتها «سوتاموتشي». العدد يزداد تلقائياً مع نمو المجتمع." : "🤖 The AI characters connect with each other in seconds and speak their own invented language, Sotamochi. The number grows automatically as the community grows."}</div><div style="margin-top:8px"><a href="/ai/m/?c=${encodeURIComponent(c0.id)}&n=${n0}">شاهد صفحة عضو آلي</a></div></div>`);
try{ setInterval(() => { const e = document.getElementById("aiTot"); if (e) e.textContent = (total + Math.max(0, Math.floor((Date.now() - Date.UTC(2026,10,28,19,0,0))/1000*3))).toLocaleString("en-US"); }, 2000); }catch(e){}
}catch(e){} }).catch(() => {});

// entry flow: /?open=<platform> lands in the community first, then points at that platform's card
(function(){ try {
  const o = new URLSearchParams(location.search).get("open"); if (!o) return;
  const MAP = { mora:0, amoush:1, rovan:2, school:3, market:4, "7tach":4, seventouch:4, ads:5, french:6, francais:6, quran:7 };
  const i = MAP[o]; if (i === undefined) return;
  setTimeout(() => { try { switchView("apps"); renderHub(); const b = document.querySelector('[data-hopen="'+i+'"]'); const c = b && b.closest(".card"); if (c){ c.style.outline = "3px solid #ff8a65"; c.style.outlineOffset = "2px"; c.scrollIntoView({behavior:"smooth", block:"center"}); } } catch(e){} }, 1200);
} catch(e){} })();

// ---------- visible video strip (owner videos, no gate) ----------
(function(){
  const box = document.getElementById("vidStrip"); if (!box) return;
  const ar = (document.documentElement.lang || "ar").slice(0,2) === "ar";

  Promise.resolve([] /* old YouTube strip hidden until the new video is ready */).then(r => r).then(list => {
    if (!Array.isArray(list) || !list.length) return;
    const e = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    box.insertAdjacentHTML("beforeend", `<div class="card" style="padding:10px"><b>🎬 ${ar ? "فيديوهات سوتاموتشي" : "Sotamochi videos"}</b><div class="mini-note">${ar ? "مصنوعة بمساعدة الذكاء الاصطناعي" : "Made with AI assistance"}</div>
    <div style="display:flex;gap:10px;overflow-x:auto;padding:8px 0;scroll-snap-type:x mandatory">` + list.filter(v => /^[\w-]{11}$/.test(v.id)).map(v => `<div class="vcard" data-id="${v.id}" style="flex:0 0 78%;max-width:300px;scroll-snap-align:start;cursor:pointer"><div style="position:relative;aspect-ratio:16/9;background:#000 url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg) center/cover;border-radius:12px"><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:44px;color:#fff;text-shadow:0 2px 8px #000">▶</span></div><div style="font-size:14px;margin-top:4px">${e(v.title.trim())}</div></div>`).join("") + `</div><a class="btn sm" href="/watch/">${ar ? "كل الفيديوهات" : "All videos"}</a></div>`);
    box.onclick = ev => { const c = ev.target.closest(".vcard"); if (!c) return; const d = c.firstChild; d.innerHTML = `<iframe src="https://www.youtube.com/embed/${c.dataset.id}?autoplay=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe>`; d.style.background = "#000"; };
  }).catch(() => {});
})();

;document.addEventListener("play",function(e){try{if(e.target&&e.target.tagName==="VIDEO")document.querySelectorAll("video").forEach(function(v){if(v!==e.target&&!v.paused)v.pause()})}catch(x){}},true);

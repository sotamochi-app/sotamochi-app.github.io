/* How to use Parlez: text guide in French and Arabic (audio slots are added when the recordings are ready). */
(function(){try{
if(window.__pzHow)return;window.__pzHow=1;
var T={fr:{t:'Comment utiliser Parlez',b:[
['Langue','Le menu de langue en haut change la langue de toute la page.'],
['Mode nuit','Le bouton lune/soleil passe du mode clair au mode nuit.'],
['Rejoindre','Le bouton Rejoindre ouvre la fenêtre de connexion et de création de compte.'],
['Notifications','La cloche ouvre vos notifications. Elle est vide tant qu\'il n\'y en a pas.'],
['Rubriques','Les onglets (Débutant, Intermédiaire, Conversation, Grammaire, Français des affaires, Enfants, Traduction) filtrent les publications par thème.'],
['Parlez','Le bouton Parlez ouvre la fenêtre de l\'application Parlez. Vous pouvez la réduire, l\'agrandir, la fermer, la déplacer et, sur ordinateur, changer sa taille en tirant ses bords.'],
['Sota','Le bouton Sota ouvre un assistant qui répond à des questions prêtes à choisir.'],
['Installer','Le lien Installer l\'application ouvre la page d\'installation.']]},
ar:{t:'كيف تستخدم بارليه',b:[
['اللغة','قائمة اللغة في الأعلى تغيّر لغة الصفحة كلها.'],
['الوضع الليلي','زر القمر والشمس يبدّل بين الوضع الفاتح والليلي.'],
['انضمام','زر الانضمام يفتح نافذة تسجيل الدخول وإنشاء حساب.'],
['الإشعارات','الجرس يفتح إشعاراتك، وتكون فارغة إذا لم يصلك شيء.'],
['الأقسام','التبويبات (مبتدئ، متوسط، محادثة، قواعد، فرنسية الأعمال، الأطفال، الترجمة) تصفّي المنشورات حسب الموضوع.'],
['بارليه','زر بارليه يفتح نافذة تطبيق بارليه. يمكنك تصغيرها وتكبيرها وإغلاقها وتحريكها، وعلى الكمبيوتر تغيير حجمها بسحب حوافها.'],
['سوتا','زر سوتا يفتح مساعداً يجيب عن أسئلة جاهزة تختار منها.'],
['التثبيت','رابط تثبيت التطبيق يفتح صفحة التثبيت.']]}};
var css='#pzHowB{position:fixed;left:8px;bottom:66px;z-index:2147483100;width:38px;height:38px;border-radius:50%;border:0;background:#0f8f86;color:#fff;font:900 20px system-ui;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}#pzHow{position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:12px}#pzHow .bx{background:#fff;color:#14323a;max-width:520px;width:100%;max-height:86vh;overflow:auto;border-radius:16px;padding:14px 16px;font-family:system-ui,Tahoma,Arial,sans-serif}#pzHow h3{margin:0 0 8px;font-size:20px}#pzHow .tg{display:flex;gap:8px;margin-bottom:8px}#pzHow .tg button,#pzHow .cl{border:1px solid #0f8f86;background:#fff;color:#0f8f86;border-radius:999px;padding:6px 14px;font-weight:700;cursor:pointer}#pzHow .tg button.on{background:#0f8f86;color:#fff}#pzHow p{margin:8px 0;line-height:1.6}';
function ready(f){if(document.body)f();else document.addEventListener('DOMContentLoaded',f)}
ready(function(){
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var b=document.createElement('button');b.id='pzHowB';b.type='button';b.textContent='?';b.setAttribute('aria-label','Aide / مساعدة');b.title='Aide / مساعدة';document.body.appendChild(b);
var m=document.createElement('div');m.id='pzHow';m.setAttribute('role','dialog');document.body.appendChild(m);
function draw(l){var d=T[l];m.innerHTML='<div class="bx" dir="'+(l==='ar'?'rtl':'ltr')+'" lang="'+l+'"><div class="tg" dir="ltr"><button data-l="fr" class="'+(l==='fr'?'on':'')+'">Français</button><button data-l="ar" class="'+(l==='ar'?'on':'')+'">العربية</button><span style="flex:1"></span><button class="cl" aria-label="Close">×</button></div><h3>'+d.t+'</h3>'+d.b.map(function(x){return '<p><b>'+x[0]+' :</b> '+x[1]+'</p>'}).join('')+'</div>';
 m.querySelectorAll('.tg button[data-l]').forEach(function(x){x.onclick=function(){draw(x.getAttribute('data-l'))}});m.querySelector('.cl').onclick=function(){m.style.display='none'}}
b.onclick=function(){draw(document.documentElement.lang==='ar'?'ar':'fr');m.style.display='flex'};
m.addEventListener('click',function(e){if(e.target===m)m.style.display='none'});
});
}catch(e){}})();

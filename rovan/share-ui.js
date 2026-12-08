(function(){
var L=(document.documentElement.lang||'ar').slice(0,2);if(!/^(ar|en|fr|de|ja)$/.test(L))L='ar';
var T={ar:{h:'شارك اللعبة',wa:'واتساب',fb:'فيسبوك',x:'إكس',tg:'تيليجرام',ms:'ماسنجر',cp:'نسخ الرابط',ok:'تم النسخ ✓',sh:'مشاركة إلى أي تطبيق',tx:'جرّب هذه اللعبة للأطفال:',gt:'رابط: نسخة من اللعبة'},
en:{h:'Share the game',wa:'WhatsApp',fb:'Facebook',x:'X',tg:'Telegram',ms:'Messenger',cp:'Copy link',ok:'Copied ✓',sh:'Share to any app',tx:'Try this game for kids:',gt:'A link: a copy of the game'},
de:{h:'Spiel teilen',wa:'WhatsApp',fb:'Facebook',x:'X',tg:'Telegram',ms:'Messenger',cp:'Link kopieren',ok:'Kopiert ✓',sh:'Mit einer App teilen',tx:'Probiere dieses Spiel für Kinder:',gt:'Ein Link: eine Kopie des Spiels'},
ja:{h:'ゲームをシェア',wa:'WhatsApp',fb:'Facebook',x:'X',tg:'Telegram',ms:'Messenger',cp:'リンクをコピー',ok:'コピーしました ✓',sh:'アプリでシェア',tx:'子ども向けのこのゲームをためしてみて:',gt:'リンク: ゲームのコピー'},
fr:{h:'Partager le jeu',wa:'WhatsApp',fb:'Facebook',x:'X',tg:'Telegram',ms:'Messenger',cp:'Copier le lien',ok:'Copié ✓',sh:'Partager vers une appli',tx:'Essaie ce jeu pour enfants :',gt:'Un lien : une copie du jeu'}}[L];
var E=encodeURIComponent,mob=/android|iphone|ipad/i.test(navigator.userAgent);
function row(url,text,title){
 var d=document.createElement('div');d.setAttribute('data-share','1');d.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0';
 function a(n,h,c){var e=document.createElement('a');e.textContent=n;e.href=h;e.target='_blank';e.rel='noopener noreferrer';e.style.cssText='border-radius:999px;padding:9px 14px;color:#fff;text-decoration:none;font:700 15px system-ui,Arial,sans-serif;background:'+c;d.appendChild(e)}
 function b(n,c,f){var e=document.createElement('button');e.type='button';e.textContent=n;e.style.cssText='border:0;border-radius:999px;padding:9px 14px;color:#fff;cursor:pointer;font:700 15px system-ui,Arial,sans-serif;background:'+c;e.onclick=function(){f(e)};d.appendChild(e)}
 if(navigator.share)b(T.sh,'#19b45a',function(){navigator.share({title:title,text:text,url:url}).catch(function(){})});
 a(T.wa,'https://wa.me/?text='+E(text+' '+url),'#128c4a');a(T.fb,'https://www.facebook.com/sharer/sharer.php?u='+E(url),'#1877f2');
 a(T.x,'https://twitter.com/intent/tweet?text='+E(text)+'&url='+E(url),'#111');a(T.tg,'https://t.me/share/url?url='+E(url)+'&text='+E(text),'#229ed9');
 if(mob)a(T.ms,'fb-messenger://share/?link='+E(url),'#0a7cff');
 b(T.cp,'#6b4bd6',function(e){var ok=function(){var o=e.textContent;e.textContent=T.ok;setTimeout(function(){e.textContent=o},2000)};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(url).then(ok,function(){prompt(T.cp,url)}):prompt(T.cp,url)});
 return d}
function page(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.origin+location.pathname}
function mount(){
 if(!document.querySelector('[data-share-page]')){var s=document.createElement('section');s.setAttribute('data-share-page','1');s.style.cssText='text-align:center;padding:14px 12px 28px;max-width:560px;margin:0 auto;font-family:system-ui,Arial,sans-serif;color:inherit';
  var h=document.createElement('div');h.textContent=T.h;h.style.cssText='font-weight:800;font-size:18px';s.appendChild(h);s.appendChild(row(page(),T.tx,document.title));document.body.appendChild(s)}
}
function gifts(){var gs=document.querySelectorAll('.mg-gift');gs.forEach(function(g){if(g.querySelector('[data-share]'))return;var i=g.querySelector('input.mg-link');if(!i||!i.value)return;var r=row(i.value,T.gt,document.title);var btns=g.querySelector('.mg-btns');btns&&btns.parentNode?btns.parentNode.insertBefore(r,btns.nextSibling):g.appendChild(r)})}
new MutationObserver(gifts).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
gifts();
})();

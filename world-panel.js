/* Sotamochi world panel: shared by Seta and sister apps. Only products tested clean are listed. */
(function(){if(window.__sotaWorld)return;window.__sotaWorld=1;
var L=window.__SL||'ar',AR=L==='ar';
var S={
 btn:AR?'سوتاموتشي':'Sotamochi',
 title:AR?'عالمنا: منتجاتنا وصفحاتنا وقنواتنا':'Our world: products, pages and channels',
 close:AR?'إغلاق':'Close',
 sec:AR?{p:'منتجاتنا الرقمية',g:'صفحاتنا',a:'إعلاننا',c:'قنواتنا'}:{p:'Our digital products',g:'Our pages',a:'Our ad',c:'Our channels'},
 ad:AR?'منتجات رقمية تكرارية بتقنية SMT من Sotamochi. جرّب كل منتج مجانًا لمدة أسبوع.':'Iterative digital products with SMT from Sotamochi. Try every product free for a week.'
};
var P=[['ميوزك سوتاموتشي','Sotamochi Music','/music/'],['SMT تعليمي','SMT Education','/p/edu/'],['دعم المواهب','Talent Support','/smt/talents/'],['لعبة مورا','Mora game','/mora/'],['لعبة أموش','Amoush game','/amoush/'],['الألعاب','Games','/games/'],['SMT · سيم تي','SMT','/smt/'],['سيفن تاتش · 7TACH','7TACH marketplace','https://sotamochi.pages.dev/apps/7tach/']];
var G=[['الرئيسية Home','Sotamochi Home','/home/'],['الشراكة','Partnership','/partnership/'],['السياحة والفنادق','Tourism and hotels','/tourism/'],['داخل عالم سوتاموتشي','Inside Sotamochi','/platforms/']];
var C=[['قناة ميوزك سوتاموتشي','Sotamochi Music channel','/music/']];
for(var i=1;i<=12;i++)C.push(['SMT تعليمي '+i,'SMT Education '+i,'/p/edu/channel.html?ch=e'+i]);
function li(a){return '<a href="'+a[2]+'" target="_blank" rel="noopener">'+(AR?a[0]:a[1])+'</a>'}
function sec(t,arr){return '<h3>'+t+'</h3><div class="wl">'+arr.map(li).join('')+'</div>'}
function open(){var o=document.getElementById('sotaWorld');if(o){o.style.display='block';return}
 o=document.createElement('div');o.id='sotaWorld';o.setAttribute('role','dialog');o.dir=AR?'rtl':'ltr';
 o.innerHTML='<style>#sotaWorld{position:fixed;inset:0;z-index:99999;background:#0b1a2e;color:#fff;overflow:auto;font-family:system-ui,Tahoma,Arial,sans-serif;padding:16px}#sotaWorld h2{margin:0 0 10px;font-size:18px}#sotaWorld h3{margin:16px 0 8px;color:#7ee2d4;font-size:15px}#sotaWorld .wl{display:flex;flex-wrap:wrap;gap:8px}#sotaWorld .wl a{background:#12304f;color:#fff;border:1px solid #2b5a8a;border-radius:12px;padding:10px 14px;text-decoration:none;font-weight:700;font-size:14px}#sotaWorld .ad{background:#12304f;border:1px solid #2b5a8a;border-radius:12px;padding:12px;line-height:1.7;font-size:14px}#sotaWorld .x{position:sticky;top:0;float:'+(AR?'left':'right')+';background:#e5484d;color:#fff;border:0;border-radius:10px;padding:8px 14px;font-weight:800}</style><button class="x" type="button">'+S.close+'</button><h2>'+S.title+'</h2>'+sec(S.sec.p,P)+'<h3>'+S.sec.a+'</h3><div class="ad">'+S.ad+'</div>'+sec(S.sec.g,G)+sec(S.sec.c,C);
 o.querySelector('.x').onclick=function(){o.style.display='none'};document.body.appendChild(o)}
function mount(){var top=document.getElementById('top');if(!top||document.getElementById('sotaWorldBtn'))return;
 var b=document.createElement('button');b.id='sotaWorldBtn';b.type='button';b.textContent=S.btn;b.style.cssText='position:absolute;'+(AR?'left':'right')+':10px;top:10px;z-index:50;background:#0b6e63;color:#fff;border:1px solid #3fd6c0;border-radius:999px;padding:6px 12px;font:700 12px system-ui,Tahoma;cursor:pointer';
 b.onclick=open;top.style.position=top.style.position||'relative';top.appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount()})();

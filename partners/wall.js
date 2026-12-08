(function(){
var W='/partners/wall/',G=document.getElementById('wall');if(!G)return;
var AR=(localStorage.getItem('prodLang')||'ar')==='ar';
var T=AR?{t:'جدار الشركاء الداعمين',empty:'يُفتح الجدار مع أول شريك معتمد. الشعارات تُراجع قبل النشر.',pg:'صفحة',of:'من',go:'اذهب',prev:'السابق',next:'التالي',q:'ابحث باسم الشركة (حرفان على الأقل)',none:'لا نتائج.',nw:'أحدث الشركاء',ad:'إعلان مدفوع من الشريك'}:{t:'Supporting Partners wall',empty:'The wall opens with the first approved partner. Logos are reviewed before publishing.',pg:'Page',of:'of',go:'Go',prev:'Previous',next:'Next',q:'Search by company name (2+ letters)',none:'No results.',nw:'Newest partners',ad:'Paid placement by the partner'};
function el(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function tile(p){var a=el('a',null,'wt');a.href=p[2];a.target='_blank';a.rel='nofollow sponsored noopener noreferrer';var b=el('div',null,'wl'),i=new Image();i.loading='lazy';i.decoding='async';i.referrerPolicy='no-referrer';i.alt='';i.width=140;i.height=70;i.src=p[1];i.onerror=function(){i.style.display='none'};b.appendChild(i);a.appendChild(b);a.appendChild(el('div',p[0],'wn'));return a}
function get(u){return fetch(u,{cache:'force-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()})}
var st=document.createElement('style');st.textContent='#wall .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}#wall .wt{display:block;width:100%;min-height:118px;background:#fff;border-radius:12px;padding:8px;text-align:center;text-decoration:none;color:#1c2a33;box-shadow:0 1px 4px #0002}#wall .wl{width:140px;height:70px;margin:0 auto;display:flex;align-items:center;justify-content:center}#wall .wl img{max-width:140px;max-height:70px;object-fit:contain}#wall .wn{font-size:14px;margin-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#wall .bar{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}#wall .bar input{flex:1;min-width:120px}#wall .bar button{padding:10px 14px;border:0;border-radius:10px;background:#0f3d5c;color:#fff;font:inherit}#wall .strip{display:flex;gap:10px;overflow:hidden}';document.head.appendChild(st);
G.appendChild(el('h2',T.t));
get(W+'index.json').then(function(ix){
 if(!ix.total){G.appendChild(el('div',T.empty,'m'));return}
 var cur=1,N=ix.pages;
 var sw=el('div',null,'c');sw.appendChild(el('b',T.nw));var strip=el('div',null,'strip');sw.appendChild(strip);G.appendChild(sw);
 var nw=ix.newest||[],o=0;function rot(){if(document.hidden)return;strip.textContent='';for(var k=0;k<Math.min(4,nw.length);k++)strip.appendChild(tile(nw[(o+k)%nw.length]));o=(o+1)%nw.length}rot();if(nw.length>4)setInterval(rot,5000);
 var bar=el('div',null,'bar'),q=el('input');q.placeholder=T.q;var res=el('div',null,'m');bar.appendChild(q);G.appendChild(bar);G.appendChild(res);
 var grid=el('div',null,'grid'),nav=el('div',null,'bar'),pr=el('button',T.prev),nx=el('button',T.next),lb=el('span',null,'m'),ji=el('input'),jb=el('button',T.go);ji.type='number';ji.min=1;ji.max=N;ji.style.maxWidth='90px';
 [pr,lb,nx,ji,jb].forEach(function(x){nav.appendChild(x)});G.appendChild(grid);G.appendChild(nav);G.appendChild(el('div',T.ad,'m'));
 function show(n){n=Math.max(1,Math.min(N,n));cur=n;get(W+'p-'+n+'.json').then(function(a){grid.textContent='';a.forEach(function(p){grid.appendChild(tile(p))});lb.textContent=T.pg+' '+n+' '+T.of+' '+N;ji.value=n;pr.disabled=n<2;nx.disabled=n>=N})}
 pr.onclick=function(){show(cur-1)};nx.onclick=function(){show(cur+1)};jb.onclick=function(){show(parseInt(ji.value)||1)};show(1);
 var tm;q.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){var v=q.value.trim().toLowerCase();res.textContent='';if(v.length<2)return;var h='';for(var i=0;i<2;i++){h+=v.charCodeAt(i)<128?v.charCodeAt(i).toString(16).padStart(2,'0'):''}
  var u8=new TextEncoder().encode(Array.from(v).slice(0,2).join('')),hex=Array.from(u8).map(function(b){return b.toString(16).padStart(2,'0')}).join('');
  get(W+'s/'+hex+'.json').then(function(a){var m=a.filter(function(r){return r[0].toLowerCase().indexOf(v)>-1}).slice(0,30);if(!m.length){res.textContent=T.none;return}m.forEach(function(r){var b=el('button',r[0]+' ('+T.pg+' '+r[1]+')');b.style.cssText='margin:3px;padding:6px 10px;border-radius:10px;border:1px solid #ccc;background:#fff;font:inherit';b.onclick=function(){show(r[1]);grid.scrollIntoView()};res.appendChild(b)})}).catch(function(){res.textContent=T.none})},300)};
}).catch(function(){G.appendChild(el('div',T.empty,'m'))});
})();

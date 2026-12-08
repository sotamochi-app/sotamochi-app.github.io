(function(){
 // TV slots: change src of a slot to swap a channel. vids=true uses the published videos list as a looping playlist.
 var YT='https://www.youtube.com/embed/';
 var P='autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin);
 var NEWS=['UCfiwzLy-8yKzIbsmZTzxDgw','UCIJXOvggjKtCagMfxvcCzAA','UCahpxixMCwoANAftn6IxkTg'];
 var SLOTS=[
  {n:'News',note:'بث مباشر للأخبار. يبدأ بلا صوت.',cands:NEWS.map(function(c){return YT+'live_stream?channel='+c+'&'+P}),open:'https://www.youtube.com/channel/'+NEWS[0]+'/live'},
  {n:'SMT 1',note:'فيديوهاتنا المنشورة تتكرر باستمرار. تبدأ بلا صوت.',vids:true,open:'https://www.youtube.com/@Sotamochi'}
 ];
 var VIDS=[],cur=0,fr=document.getElementById('glFrame'),tabs=document.querySelectorAll('#glTv .gl-tabs button'),note=document.getElementById('glNote'),snd=document.getElementById('glSnd');
 if(!fr)return;
 function vsrc(){var ids=VIDS.slice(0,15).map(function(v){return v.id});if(!ids.length)return null;return YT+ids[0]+'?playlist='+ids.join(',')+'&loop=1&'+P}
 var tries=0,timer=null,okPlay=false,dead=[false,false];
 function hideAll(){var c=document.getElementById('glTv');if(c)c.style.display='none';try{fr.removeAttribute('src')}catch(e){}}
 var vtries=0;
 function fail(why){clearTimeout(timer);var s=SLOTS[cur];if(s.vids){if(why!=='err'){fr.style.visibility='visible';return}vtries++;if(VIDS.length&&vtries<VIDS.length){VIDS.push(VIDS.shift());load();return}note.textContent='القناة تعمل على يوتيوب: افتحها من هنا.';var op2=document.getElementById('glOpen');if(op2){op2.href='https://www.youtube.com/@Sotamochi';op2.style.display=''}fr.style.visibility='hidden';return}if(s.cands&&tries<s.cands.length-1){tries++;load()}else{dead[cur]=true;tabs[cur]&&(tabs[cur].style.display='none');var nx=cur===0?1:-1;if(nx>-1&&!dead[nx]&&(SLOTS[nx].vids?vsrc():true)){show(nx)}else hideAll()}}
 function load(){var s=SLOTS[cur],u=s.vids?vsrc():s.cands[tries];okPlay=false;clearTimeout(timer);if(!u){fail('err');return}fr.style.visibility='hidden';fr.src=u;timer=setTimeout(function(){if(!okPlay)fail()},9000)}
 function show(i){cur=i;tries=0;vtries=0;var s=SLOTS[i];Array.prototype.forEach.call(tabs,function(b,k){b.classList.toggle('on',k===i)});note.textContent=s.note;var op=document.getElementById('glOpen');if(op){if(s.open){op.href=s.open;op.style.display=''}else{op.style.display='none'}}snd.textContent='تشغيل الصوت';snd.dataset.on='';load()}
 fr.addEventListener('load',function(){try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}});
 window.addEventListener('message',function(e){if(e.source!==fr.contentWindow||typeof e.data!=='string')return;var d;try{d=JSON.parse(e.data)}catch(x){return}if(!d)return;
  if(d.event==='onError'){fail('err');return}
  var st=d.event==='onStateChange'?d.info:(d.event==='infoDelivery'&&d.info?d.info.playerState:undefined);
  if(st===1){okPlay=true;clearTimeout(timer);timer=null;fr.style.visibility='visible'}else if(st===3){okPlay=false;if(!timer)timer=setTimeout(function(){timer=null;if(!okPlay)fail('err')},15000)}else if(st===-1&&d.event==='onStateChange'){}
 });
 Array.prototype.forEach.call(tabs,function(b,k){b.onclick=function(){dead[k]=false;show(k)}});
 snd.onclick=function(){var on=snd.dataset.on==='1';try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func:on?'mute':'unMute',args:[]}),'*');fr.contentWindow.postMessage(JSON.stringify({event:'command',func:'playVideo',args:[]}),'*')}catch(e){}snd.dataset.on=on?'':'1';snd.textContent=on?'تشغيل الصوت':'كتم الصوت'};
 function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var strip=document.getElementById('glStrip');
 function item(h,img,t,sm){var a=document.createElement('a');a.className='gl-it';a.href=h;if(h.charAt(0)!=='/'){a.target='_blank';a.rel='noopener'}a.innerHTML=(img?'<img loading="lazy" alt="" src="'+esc(img)+'">':'<span class="gl-ph">ذكاء اصطناعي</span>')+'<b>'+esc(t)+'</b><small>'+esc(sm)+'</small>';return a}
 var posts=[];function jf(u){return fetch(u).then(function(r){if(r.ok&&String(r.headers.get('content-type')).indexOf('json')>-1)return r.json();return fetch(u.split('?')[0]).then(function(r2){return r2.ok?r2.json():null}).catch(function(){return null})}).catch(function(){return null})}var pr=jf('/ai/posts.json?y='+Math.floor(Date.now()/3600000)).then(function(j){if(j&&j.items)posts=j.items});
 var vr=jf('/watch/videos.json?y='+Math.floor(Date.now()/3600000)).then(function(j){if(Array.isArray(j))VIDS=j});
 Promise.all([pr,vr]).then(function(){
  var n=0;posts.slice(0,0).forEach(function(p){if(!p||!(p.title_ar||p.text_ar))return;strip.appendChild(item(p.audio?'/ai/m/':'/ai/m/',null,p.title_ar||p.name_ar,(p.badge_ar||'عضو ذكاء اصطناعي')+(p.name_ar?' · '+p.name_ar:'')));n++});
  VIDS.slice(0,12).forEach(function(v){strip.appendChild(item('https://www.youtube.com/watch?v='+encodeURIComponent(v.id),'https://i.ytimg.com/vi/'+encodeURIComponent(v.id)+'/mqdefault.jpg',v.title,'فيديو منشور · '+(v.date||'')));n++});
  if(!n)document.getElementById('glNews').style.display='none';
  show(0);
 });
})();

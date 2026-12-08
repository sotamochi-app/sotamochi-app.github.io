/* App header: the owner's real photo with his name, inside the app's own header (#top). No network calls. */
(function(){
 try{
  function mk(){
   var t=document.getElementById('top');
   if(!t||t.querySelector('[data-owner-chip]'))return !!(t&&t.querySelector('[data-owner-chip]'));
   var c=document.createElement('div');c.setAttribute('data-owner-chip','1');
   c.style.cssText='order:2;flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;direction:ltr;pointer-events:none;color:#fff;font:800 14px/1 system-ui,Arial,sans-serif;text-shadow:0 1px 3px #000;margin-inline-start:2px';
   c.innerHTML='<img src="/assets/safwat-circle.jpg" alt="" width="28" height="28" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:2px solid #22d3ee"><span translate="no">safwat salem</span>';
   t.appendChild(c);return true;
  }
  if(!mk()){var n=0,iv=setInterval(function(){if(mk()||++n>40)clearInterval(iv)},250)}
 }catch(e){}
})();

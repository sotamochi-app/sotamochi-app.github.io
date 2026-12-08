/* Owner badge: the owner's real photo (assets/safwat-circle.jpg), photo only (no name text). On the hub it sits right after the word Hub in the title line; on other pages it is a photo-only bar at the top. No network calls. */
(function(){
 try{
  if(window.__ownerBadge||document.querySelector('[data-owner-badge]'))return;
  window.__ownerBadge=1;
  function mk(){
   if(!document.body||document.querySelector('[data-owner-badge]'))return;
   var t=document.querySelector('#brandbar .bn-en small');
   if(t){
    var im=document.createElement('img');
    im.setAttribute('data-owner-badge','1');
    im.src='/assets/safwat-circle.jpg';im.alt='safwat salem';im.width=84;im.height=84;
    im.style.cssText='width:84px;height:84px;border-radius:50%;object-fit:cover;border:3px solid #0f8f86;vertical-align:middle;margin-left:12px;display:inline-block;position:relative;top:-3px';
    t.parentNode.insertBefore(im,t.nextSibling);
    return;
   }
   var b=document.createElement('div');
   b.setAttribute('data-owner-badge','1');
   b.setAttribute('aria-label','safwat salem');
   b.style.cssText='display:flex;align-items:center;justify-content:center;background:#fff;padding:6px 12px;border-bottom:3px solid #f5a25d;position:relative;z-index:5';
   b.innerHTML='<img src="/assets/safwat-circle.jpg" alt="safwat salem" width="52" height="52" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:3px solid #0f8f86;flex:none">';
   document.body.insertBefore(b,document.body.firstChild);
  }
  if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk);
 }catch(e){}
})();

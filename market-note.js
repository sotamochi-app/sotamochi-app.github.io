/* Market statement (Arabic + English): listing is free, no commission, Sotamochi also sells its own digital products. */
(function(){
 try{
  if(document.querySelector('[data-market-note]'))return;
  function mk(){
   if(!document.body||document.querySelector('[data-market-note]'))return;
   var d=document.createElement('div');d.setAttribute('data-market-note','1');
   d.style.cssText='max-width:900px;margin:14px auto;padding:16px 18px;background:#fff7e0;border:3px solid #f5a25d;border-radius:16px;color:#1a1a1a;font:700 21px/1.7 system-ui,Tahoma,Arial,sans-serif';
   d.innerHTML='<p lang="ar" dir="rtl" style="margin:0 0 10px;text-align:right">العرض في السوق مجاني. كل بائع يعرض منتجاته ويبيعها بحرية وبدون أي عمولة. وسوتاموتشي تبيع منتجاتها الرقمية في نفس السوق.</p><p lang="en" dir="ltr" style="margin:0;text-align:left">Listing is free. Every seller shows and sells their own products freely, with no commission. Sotamochi also sells its own digital products here.</p>';
   var h=document.querySelector('h1');
   if(h&&h.parentNode&&h.parentNode!==document.body&&h.parentNode.tagName!=='HEADER'){h.parentNode.insertBefore(d,h.nextSibling)}
   else{var b=document.querySelector('[data-owner-badge]');if(b&&b.nextSibling)document.body.insertBefore(d,b.nextSibling);else document.body.insertBefore(d,document.body.firstChild)}
  }
  if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk);
 }catch(e){}
})();

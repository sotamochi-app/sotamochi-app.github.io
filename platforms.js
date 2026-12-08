/* All-platforms strip. One shared source: /platforms.json on every site (same file deployed everywhere).
   Renders chips linking to every platform; current site is highlighted, not linked. */
(function(){
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function render(box,list){
    var host=location.host;
    var html='<div style="max-width:860px;margin:18px auto 24px;padding:0 10px;text-align:center;box-sizing:border-box">'
      +'<div style="font:700 14px system-ui,Tahoma,Arial,sans-serif;color:#0f8f86;margin-bottom:8px">كل متصفحاتنا · All our browsers</div>'
      +'<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">';
    list.forEach(function(p){
      var same=false;
      try{same=new URL(p.url).host===host}catch(e){}
      var label='<b>'+esc(p.ar)+'</b> <span dir="ltr" style="opacity:.75;font-size:12px">'+esc(p.en)+'</span>';
      var style='display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:20px;font:600 14px system-ui,Tahoma,Arial,sans-serif;text-decoration:none;border:1px solid ';
      if(same){
        html+='<span style="'+style+'#0f8f86;background:#0f8f86;color:#fff;cursor:default">'+label+'</span>';
      }else{
        html+='<a href="'+esc(p.url)+'" style="'+style+'#dfe1e5;background:#f8f9fa;color:#202124">'+label+'</a>';
      }
    });
    html+='</div></div>';
    box.innerHTML=html;
  }
  function place(){
    var box=document.getElementById('allPlats');
    if(!box){
      var f=document.querySelector('.plat-search');
      if(!f)return false;
      box=document.createElement('div');box.id='allPlats';
      f.parentNode.insertBefore(box,f.nextSibling);
    }
    fetch('/platforms.json?y='+Math.floor(Date.now()/3600000)).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(j&&j.platforms)render(box,j.platforms);
    }).catch(function(){});
    return true;
  }
  if(!place()){var t=setInterval(function(){if(place())clearInterval(t)},800);}
})();

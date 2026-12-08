/* 7TACH privacy-safe counters: counts only (visit, install click, install). No cookies, no ids, no personal data. */
(function(){
  var APP=(window.SEVEN_APP||(location.pathname.split('/')[1]||'community')).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,19)||'community';
  var day=new Date().toISOString().slice(0,10), id=APP+'_'+day;
  var base='https://sotamochi-data.safwatbenali.workers.dev/v1/projects/orbest-5c34a/databases/(default)/documents';
  var name='projects/orbest-5c34a/databases/(default)/documents/siteStats/'+id;
  var WB='https://sota-helper.safwatbenali.workers.dev/batch';
  function post(body){try{fetch(WB,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(body.writes),keepalive:true}).catch(function(){})}catch(e){}}
  function isBot(){try{var u=navigator.userAgent||'';return !!navigator.webdriver||/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|curl|python|java\/|go-http|monitor|scan|archive|embedly|discord|skype|bing|yandex|baidu/i.test(u)}catch(e){return false}}
  function internal(){try{return localStorage.getItem('7t_internal')==='1'}catch(e){return false}}
  function bump(field){
    if(internal())return;
    try{
      var body={writes:[{update:{name:name,fields:{app:{stringValue:APP},day:{stringValue:day}}},
        updateMask:{fieldPaths:['app','day']},
        updateTransforms:[{fieldPath:field,increment:{integerValue:'1'}}]}]};
      post(body);
    }catch(e){}
  }
  var TZ='Africa/Cairo:EG,Asia/Riyadh:SA,Asia/Dubai:AE,Asia/Kuwait:KW,Asia/Qatar:QA,Asia/Bahrain:BH,Asia/Muscat:OM,Asia/Baghdad:IQ,Asia/Amman:JO,Asia/Beirut:LB,Asia/Damascus:SY,Asia/Gaza:PS,Asia/Hebron:PS,Asia/Aden:YE,Asia/Tehran:IR,Asia/Jerusalem:IL,Africa/Tripoli:LY,Africa/Tunis:TN,Africa/Algiers:DZ,Africa/Casablanca:MA,Africa/Khartoum:SD,Africa/Juba:SS,Africa/Nairobi:KE,Africa/Lagos:NG,Africa/Accra:GH,Africa/Johannesburg:ZA,Africa/Addis_Ababa:ET,Africa/Dar_es_Salaam:TZ,Africa/Kampala:UG,Africa/Dakar:SN,Africa/Abidjan:CI,Africa/Kinshasa:CD,Africa/Luanda:AO,Africa/Maputo:MZ,Africa/Nouakchott:MR,Africa/Mogadishu:SO,Africa/Djibouti:DJ,Europe/London:GB,Europe/Dublin:IE,Europe/Paris:FR,Europe/Berlin:DE,Europe/Madrid:ES,Europe/Rome:IT,Europe/Amsterdam:NL,Europe/Brussels:BE,Europe/Zurich:CH,Europe/Vienna:AT,Europe/Stockholm:SE,Europe/Oslo:NO,Europe/Copenhagen:DK,Europe/Helsinki:FI,Europe/Warsaw:PL,Europe/Prague:CZ,Europe/Budapest:HU,Europe/Bucharest:RO,Europe/Athens:GR,Europe/Lisbon:PT,Europe/Istanbul:TR,Europe/Moscow:RU,Europe/Kiev:UA,Europe/Kyiv:UA,Asia/Istanbul:TR,Asia/Karachi:PK,Asia/Kolkata:IN,Asia/Calcutta:IN,Asia/Dhaka:BD,Asia/Colombo:LK,Asia/Kathmandu:NP,Asia/Kabul:AF,Asia/Tashkent:UZ,Asia/Almaty:KZ,Asia/Bangkok:TH,Asia/Ho_Chi_Minh:VN,Asia/Jakarta:ID,Asia/Kuala_Lumpur:MY,Asia/Singapore:SG,Asia/Manila:PH,Asia/Shanghai:CN,Asia/Hong_Kong:HK,Asia/Taipei:TW,Asia/Seoul:KR,Asia/Tokyo:JP,Australia/Sydney:AU,Australia/Melbourne:AU,Australia/Perth:AU,Pacific/Auckland:NZ,America/New_York:US,America/Chicago:US,America/Denver:US,America/Los_Angeles:US,America/Phoenix:US,America/Anchorage:US,America/Toronto:CA,America/Vancouver:CA,America/Mexico_City:MX,America/Sao_Paulo:BR,America/Argentina/Buenos_Aires:AR,America/Bogota:CO,America/Lima:PE,America/Santiago:CL,America/Caracas:VE'.split(',').reduce(function(m,x){var p=x.split(':');m[p[0]]=p[1];return m;},{});
  function cc(){try{var t=Intl.DateTimeFormat().resolvedOptions().timeZone;if(TZ[t])return TZ[t];}catch(e){}
    try{var r=(navigator.language||'').split('-')[1];if(r&&/^[A-Za-z]{2}$/.test(r))return r.toUpperCase();}catch(e){}return 'XX';}

  /* hourly, source x country x device mix, engagement: counts only, no IP, no ids */
  function hh(){return String(new Date().getUTCHours()).padStart(2,'0')}
  function osf(u){u=u||'';return /android/i.test(u)?'android':/iphone|ipad|ipod/i.test(u)?'ios':/windows/i.test(u)?'windows':/mac os x|macintosh/i.test(u)?'mac':/linux|cros/i.test(u)?'linux':'other'}
  function brf(u){u=u||'';return /fban|fbav|instagram|micromessenger|tiktok|snapchat|twitter|line\//i.test(u)?'inapp':/edg\//i.test(u)?'edge':/opr\/|opera/i.test(u)?'opera':/samsungbrowser/i.test(u)?'samsung':/firefox|fxios/i.test(u)?'firefox':/chrome|crios/i.test(u)?'chrome':/safari/i.test(u)?'safari':'other'}
  function sld(h){h=h.replace(/^www\./,'').split('.');var n=h.length>1?h[h.length-2]:h[0];if(/^(co|com|org|net)$/.test(n)&&h.length>2)n=h[h.length-3];return n}
  function srcNow(){
    try{var q=new URLSearchParams(location.search),t=(q.get('utm_source')||q.get('s')||q.get('src')||'').toLowerCase();
      if(!t&&q.get('ref'))t='invite';
      if(!t&&document.referrer){var h=new URL(document.referrer).hostname.toLowerCase();
        if(h===location.hostname||/\.web\.app$/.test(h))t='';
        else if(/(^|\.)google\./.test(h))t='google';else if(/(^|\.)t\.co$|twitter|(^|\.)x\.com$/.test(h))t='x';
        else if(/facebook|(^|\.)fb\.(com|me)$/.test(h))t='facebook';else if(/whatsapp|wa\.me/.test(h))t='whatsapp';
        else if(/youtu/.test(h))t='youtube';else if(/(^|\.)t\.me$|telegram/.test(h))t='telegram';else if(/lnkd\.in|linkedin/.test(h))t='linkedin';
        else if(/bsky\.app/.test(h))t='bluesky';else t=sld(h);}
      t=t.replace(/[^a-z0-9]/g,'').slice(0,16);return t||'direct'}catch(e){return 'direct'}}
  function inc(col,gid,fields,mask){try{var f={day:{stringValue:day}};for(var k in fields)f[k]={stringValue:fields[k]};
      post({writes:[{update:{name:'projects/orbest-5c34a/databases/(default)/documents/'+col+'/'+gid,fields:f},updateMask:{fieldPaths:mask},updateTransforms:[{fieldPath:'visits',increment:{integerValue:'1'}}]}]})}catch(e){}}
  function hourly(){if(internal())return;var h=hh();inc('siteHours',APP+'_'+day+'_'+h,{app:APP,h:h},['day','app','h'])}
  function mix(c){if(internal())return;var u=navigator.userAgent||'',dv=osf(u)+'-'+brf(u),sv=srcNow();inc('siteMix',sv+'_'+c+'_'+dv+'_'+day,{src:sv,cc:c,dev:dv},['day','src','cc','dev'])}
  window.sevenMix=mix;
  (function(){var done=false;function ev(){if(done||!window.__7tNew||isBot()||internal())return;done=true;try{bump('engaged')}catch(e){}}
    ['scroll','click','touchstart','keydown','pointerdown'].forEach(function(n){window.addEventListener(n,ev,{once:true,passive:true})})})();
  function put(col,gid,fields,mask){
    try{var f={app:{stringValue:APP},day:{stringValue:day}};for(var k in fields)f[k]={stringValue:fields[k]};
      var body={writes:[{update:{name:'projects/orbest-5c34a/databases/(default)/documents/'+col+'/'+gid,fields:f},
        updateMask:{fieldPaths:mask},updateTransforms:[{fieldPath:'visits',increment:{integerValue:'1'}}]}]};
      post(body);}catch(e){}}
  function slug(s){return String(s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);}
  var DCC=['boardman','ashburn','council bluffs','the dalles','quincy','prineville','dulles','lenoir','moncks corner','clarksburg','santa clara'];
  function counted(){bump('visits');hourly();window.sevenSrc('visit')}
  function geo(){
    if(internal())return;
    var done=false;function fall(){if(done)return;done=true;var c=cc();counted();put('siteGeo',APP+'_'+c+'_'+day,{cc:c},['app','day','cc']);mix(c);}
    try{
      var t=setTimeout(fall,3500);
      fetch('https://get.geojs.io/v1/ip/geo.json').then(function(r){return r.json()}).then(function(j){
        if(done)return;done=true;clearTimeout(t);
        var c=(j.country_code||'').toUpperCase();if(!/^[A-Z]{2}$/.test(c))c=cc();try{localStorage.setItem('7t_cc',c)}catch(e){}
        var city=String(j.city||'').slice(0,60),rg=String(j.region||'').slice(0,60),sl=slug(city);
        if(c==='US'&&DCC.indexOf(city.toLowerCase())>-1){window.__7tNew=false;bump('bots');return}
        counted();put('siteGeo',APP+'_'+c+'_'+day,{cc:c},['app','day','cc']);mix(c);
        if(city&&sl){var rs=slug(rg),gs=(rs?rs+'-':'')+sl;gs=gs.slice(0,40).replace(/-+$/,'');put('siteCity',APP+'_'+c+'_'+gs+'_'+day,{cc:c,city:city,region:rg},['app','day','cc','city','region']);}
      }).catch(function(){clearTimeout(t);fall();});
    }catch(e){fall();}
  }

  /* source of a visit: first touch kept on this device; only a coarse label is stored, never a URL or person */
  function srcLabel(){
    try{
      var q=new URLSearchParams(location.search),t=(q.get('s')||q.get('src')||q.get('utm_source')||'').toLowerCase();
      if(!t&&q.get('ref'))t='invite';
      if(!t&&document.referrer){var h=new URL(document.referrer).hostname.toLowerCase();
        if(h===location.hostname||/\.web\.app$/.test(h))t='';
        else if(/whatsapp|wa\.me/.test(h))t='whatsapp';else if(/tiktok/.test(h))t='tiktok';
        else if(/facebook|fb\.com|fb\.me|l\.facebook/.test(h))t='facebook';else if(/instagram/.test(h))t='instagram';
        else if(/youtube|youtu\.be/.test(h))t='youtube';else if(/t\.co$|twitter|x\.com/.test(h))t='x';
        else if(/telegram|t\.me/.test(h))t='telegram';else if(/snapchat/.test(h))t='snapchat';
        else if(/google|bing|duckduckgo|yahoo/.test(h))t='search';else t='other';}
      t=t.replace(/[^a-z0-9]/g,'').slice(0,16);
      var k='7t_src',old=localStorage.getItem(k);
      if(old)return old;
      t=t||'direct';localStorage.setItem(k,t);return t;
    }catch(e){return 'direct';}
  }
  window.sevenSrc=function(kind){
    if(internal())return;
    try{var sv=srcLabel(),gid=APP+'_'+sv+'_'+kind+'_'+day;
      var body={writes:[{update:{name:'projects/orbest-5c34a/databases/(default)/documents/siteSrc/'+gid,fields:{app:{stringValue:APP},day:{stringValue:day},src:{stringValue:sv},kind:{stringValue:kind}}},
        updateMask:{fieldPaths:['app','day','src','kind']},updateTransforms:[{fieldPath:'count',increment:{integerValue:'1'}}]}]};
      post(body);}catch(e){}
  };
  window.sevenStat=bump;
  window.sevenAct=function(a){
    if(internal())return;
    try{var c=localStorage.getItem('7t_cc')||cc();if(!/^[A-Z]{2}$/.test(c))c='XX';
      var gid=APP+'_'+c+'_'+a+'_'+day;
      var body={writes:[{update:{name:'projects/orbest-5c34a/databases/(default)/documents/siteActs/'+gid,fields:{app:{stringValue:APP},day:{stringValue:day},cc:{stringValue:c},action:{stringValue:a}}},
        updateMask:{fieldPaths:['app','day','cc','action']},updateTransforms:[{fieldPath:'count',increment:{integerValue:'1'}}]}]};
      post(body);}catch(e){}
  };
  /* page loads and new devices: counts only, no ids */
  try{if(!isBot()&&!internal()){window.sevenAct('pageview');var nk='7t_dev';if(!localStorage.getItem(nk)){localStorage.setItem(nk,'1');window.sevenAct('newdevice');}}}catch(e){}
  var SS=false;try{var sk='7t_ss_'+APP;if(sessionStorage.getItem(sk)){SS=true}else{sessionStorage.setItem(sk,'1')}}catch(e){}
  if(SS){window.__7tNew=false;}
  else try{
    var k='7t_v_'+APP, last=localStorage.getItem(k);
    if(isBot()){if(last!==day){localStorage.setItem(k,day);bump('bots');}}
    else if(last!==day){window.__7tNew=true;localStorage.setItem(k,day);geo();}
  }catch(e){if(!isBot()){geo();}}
  window.addEventListener('appinstalled',function(){bump('installs');window.sevenAct('install');window.sevenSrc('install');});
})();

;(function(){try{if(!window.__smAnLoad){window.__smAnLoad=1;var s=document.createElement("script");s.src="/analytics.js?v=1";s.defer=true;document.head.appendChild(s)}}catch(e){}})();

/* SOTALIVE-BEACON:1 first-by-first real visit counter (counts only, no ids) */
(function(){
  try{
    if(/[?&]notrack/.test(location.search))return;
    if(navigator.webdriver)return;
    try{if(localStorage.getItem('7t_internal')==='1')return;}catch(e){}
    var v='0';
    try{if(!sessionStorage.getItem('sl_seen')){v='1';sessionStorage.setItem('sl_seen','1');}}catch(e){v='1';}
    var body=JSON.stringify({h:location.host,p:location.pathname,v:+v});
    var url='https://sota-live.safwatbenali.workers.dev/hit';
    if(navigator.sendBeacon){if(!navigator.sendBeacon(url,new Blob([body],{type:'text/plain'})))fetch(url,{method:'POST',keepalive:true,body:body});}
    else fetch(url,{method:'POST',keepalive:true,body:body});
  }catch(e){}
})();
/* SOTALIVE-BEACON:END */

/* Parlez v3: larger readable text, body >=17px (not in .side), heavier weights on main elements. */
(function(){try{
if(window.__bigFont)return;window.__bigFont=1;
var SK={SCRIPT:1,STYLE:1,SVG:1,PATH:1,NOSCRIPT:1,IFRAME:1,HTML:1,HEAD:1,META:1,LINK:1,BR:1,IMG:1,VIDEO:1,AUDIO:1,CANVAS:1};
var FORM={INPUT:1,SELECT:1,TEXTAREA:1,BUTTON:1};
function factor(s,e){if(e&&e.closest&&e.closest('.side')){return s<=12?1.15:1}return s<=10?1.45:s<=12?1.4:s<=15?1.25:s<=20?1.12:s<=30?1.08:1}
function pass(root){
  var els=(root||document.body).querySelectorAll('*'),todo=[];
  for(var i=0;i<els.length;i++){var e=els[i];
    if(SK[e.tagName]||e.dataset.bf||e.closest('#setaWin,#setaPill,svg'))continue;
    var own=false;for(var c=e.firstChild;c;c=c.nextSibling){if(c.nodeType===3&&c.nodeValue.trim()){own=true;break}}
    if(!own&&!FORM[e.tagName])continue;
    var r=e.getBoundingClientRect();
    var s=parseFloat(getComputedStyle(e).fontSize);if(!s)continue;
    todo.push([e,s]);
  }
  todo.forEach(function(t){var e=t[0],s=t[1],f=factor(s,e);e.dataset.bf='1';var side=e.closest&&e.closest('.side'),ns=Math.round(s*f*2)/2;var fx=false;for(var pp=e.parentElement;pp&&pp!==document.body;pp=pp.parentElement){if(getComputedStyle(pp).position==='fixed'){fx=true;break}}if(fx&&e.tagName!=='H1'&&ns>14.5&&!side&&e.closest('div')&&e.closest('div').parentElement===document.body)ns=(e.textContent.trim().length<=2)?Math.max(s,24):Math.min(ns,14.5);else if(!side&&!fx&&ns<17)ns=17;if(e.closest&&e.closest('.tabs')){ns=Math.min(ns,15);e.style.setProperty('white-space','nowrap','important');if(e.parentElement)e.parentElement.style.setProperty('gap','10px','important')}if(ns!==s)e.style.setProperty('font-size',ns+'px','important');
    var cs=getComputedStyle(e),w=parseInt(cs.fontWeight)||400,tg=e.tagName;
    if(/^(H1|H2|H3|H4|H5|H6|B|STRONG|TH|BUTTON|A|LABEL|SUMMARY|LEGEND|NAV)$/.test(tg)||(e.getAttribute&&e.getAttribute('role')==='button')){if(w<700)e.style.setProperty('font-weight','700','important')}else if(w<500){e.style.setProperty('font-weight','500','important')}});
}
var tm=null;function later(){clearTimeout(tm);tm=setTimeout(function(){try{obs.disconnect();pass();obs.observe(document.body,{childList:true,subtree:true})}catch(e){}},350)}
var obs=new MutationObserver(later);
function start(){pass();obs.observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,400)});else setTimeout(start,400);
}catch(e){}})();

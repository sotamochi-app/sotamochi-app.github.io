/* Owner label: items by the owner account or the app's own channel show "من سوتاموتشي". Display only. */
(function(){try{
var APPN="خريجي الجامعات توك",OWN=/^@?\s*(سوتاموتشي|sotamotchi|sotamochi)\s*$/i,LBL='من سوتاموتشي';
function mine(t){t=(t||'').trim();return OWN.test(t)||t==='@'+APPN}
function fix(){var l=document.querySelectorAll('#feed b,.by,.gt small');for(var i=0;i<l.length;i++){var e=l[i];if(e.dataset.fs)continue;if(e.tagName==='B'&&(e.textContent||'').trim()[0]!=='@')continue;if(mine(e.textContent)){e.textContent=LBL;e.dataset.fs='1'}}}
var tm=null;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(fix,120)}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,600);
}catch(e){}})();

/* Family app check: real fetch, content type, title marker, manifest. green=ok, amber=opens but a secondary check fails, red=down or catch-all page, grey=no page yet. */
window.famCheck=function(x,cb0){var cb=function(st,m){if(x.hold&&(st==="g"))cb0("a",x.hold);else cb0(st,m)};
 if(!x.url){cb("n","لا توجد صفحة بعد: لا علامة خضراء");return}
 var u=x.url+(x.url.indexOf("?")<0?"?":"&")+"hc="+Date.now();
 fetch(u,{cache:"no-store"}).then(function(r){var ct=(r.headers.get("content-type")||"");return r.text().then(function(t){
  var m=t.match(/<title>([^<]*)/i),ti=m?m[1]:"",time=new Date().toLocaleTimeString();
  if(r.status!==200){cb("r","متوقف: HTTP "+r.status);return}
  if(ct.indexOf("text/html")<0||t.length<500){cb("r","متوقف: الرد ليس صفحة HTML سليمة");return}
  if(x.title&&ti.indexOf(x.title)<0){cb("r","متوقف: العنوان «"+ti.slice(0,30)+"» ليس عنوان التطبيق (صفحة عامة بديلة)");return}
  var mm=t.match(/<link[^>]+rel=["']manifest["'][^>]*href=["']([^"']+)/i);
  if(!mm){cb("g","يعمل: الصفحة تفتح وعنوانها صحيح ("+time+")");return}
  var mu=new URL(mm[1],location.origin+x.url).href;
  fetch(mu,{cache:"no-store"}).then(function(q){var c=(q.headers.get("content-type")||"");if(q.status===200&&/json|manifest/.test(c))cb("g","يعمل: الصفحة والتثبيت (manifest) سليمان ("+time+")");else cb("a","تنبيه: الصفحة تفتح لكن ملف التثبيت (manifest) لا يرد سليماً")}).catch(function(){cb("a","تنبيه: الصفحة تفتح لكن ملف التثبيت لم يُفحص")})
 })}).catch(function(){cb("r","متوقف: تعذّر الاتصال")})
};
window.famNote="العلامة الخضراء تعني فقط: الصفحة تفتح وتعرض التطبيق الصحيح. لم يُفحص: التسجيل، النشر، الصوت، التثبيت الفعلي.";

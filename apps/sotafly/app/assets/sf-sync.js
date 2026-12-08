/* sf-sync v8 (2026-12-03): publishes Sotafly partner listings to Firestore `posts` (section 'sotafly')
   so they are visible to every visitor, and merges remote listings before the app boots. Free tier, no keys beyond the public apiKey. */
(function(){
'use strict';
var API_KEY='AIzaSyC5jA1VOL9TjyMBGOatZKe7mg06LA_Z5rc';
var FS='https://firestore.googleapis.com/v1/projects/orbest-5c34a/databases/(default)/documents';
var AUTH='https://identitytoolkit.googleapis.com/v1/accounts';
var LS='sotafly_products';
function enc(v){if(typeof v==='number')return Math.floor(v)===v?{integerValue:String(v)}:{doubleValue:v};return{stringValue:String(v)}}
function dec(d){var o={};var f=(d&&d.fields)||{};for(var k in f){var v=f[k];o[k]=v.stringValue!==undefined?v.stringValue:(v.integerValue!==undefined?+v.integerValue:(v.doubleValue!==undefined?+v.doubleValue:(v.timestampValue!==undefined?v.timestampValue:null)))}o.__id=d.name.split('/').pop();return o}
function getAuth(){try{return JSON.parse(localStorage.getItem('sf_sync_auth')||'null')}catch(e){return null}}
function setAuth(a){try{localStorage.setItem('sf_sync_auth',JSON.stringify(a))}catch(e){}}
var signinWaiters=null;
function signin(cb){
  var a=getAuth();
  if(a&&a.idToken&&a.exp>Date.now()+60000)return cb(a);
  if(signinWaiters){signinWaiters.push(cb);return}
  signinWaiters=[cb];
  var done=function(na){var w=signinWaiters;signinWaiters=null;w.forEach(function(f){f(na)})};
  var x=new XMLHttpRequest();x.open('POST',AUTH+':signUp?key='+API_KEY,true);
  x.setRequestHeader('Content-Type','application/json');
  x.onreadystatechange=function(){if(x.readyState!==4)return;try{var j=JSON.parse(x.responseText);var na={idToken:j.idToken,uid:j.localId,exp:Date.now()+3400000};setAuth(na);done(na)}catch(e){done(null)}};
  x.onerror=function(){done(null)};
  x.send('{"returnSecureToken":true}');
}
function postListing(p){
  signin(function(a){
    if(!a)return;
    try{
      var body={fields:{
        uid:{stringValue:a.uid},
        name:{stringValue:String(p.store||'شريك').slice(0,120)},
        text:{stringValue:(String(p.name||'عرض')+(p.desc?' — '+String(p.desc):'')+(p.details?'\n'+String(p.details):'')).slice(0,2000)},
        kind:{stringValue:'offer'},
        section:{stringValue:'sotafly'},
        price:{doubleValue:+p.price||0},
        priceCurrency:{stringValue:'SAR'},
        createdAt:{timestampValue:new Date().toISOString()},
        clientId:{stringValue:String(p.id)},
        likeCount:{integerValue:'0'},
        commentCount:{integerValue:'0'}
      }};
      var x=new XMLHttpRequest();x.open('POST',FS+'/posts?key='+API_KEY,true);
      x.setRequestHeader('Content-Type','application/json');x.setRequestHeader('Authorization','Bearer '+a.idToken);
      x.send(JSON.stringify(body));
    }catch(e){}
  });
}
/* 1) capture publishes: wrap setItem before the app loads */
try{
  var orig=Storage.prototype.setItem;
  var sent={};var suppress=false;
  Storage.prototype.setItem=function(k,v){
    var r=orig.apply(this,arguments);
    if(k===LS&&!suppress){try{
      var arr=JSON.parse(v||'[]');
      arr.forEach(function(p){
        if(p&&p.id&&!sent[p.id]&&!p.remote&&String(p.id).indexOf('p-')===0){
          sent[p.id]=1;postListing(p);
        }
      });
    }catch(e){}}
    return r;
  };
}catch(e){}
/* 2) merge remote listings into localStorage before the bundle boots (sync XHR, one short call) */
try{
  var q={structuredQuery:{from:[{collectionId:'posts'}],where:{fieldFilter:{field:{fieldPath:'section'},op:'EQUAL',value:{stringValue:'sotafly'}}},limit:100}};
  var x=new XMLHttpRequest();x.open('POST',FS+':runQuery?key='+API_KEY,false);
  x.setRequestHeader('Content-Type','application/json');
  x.send(JSON.stringify(q));
  if(x.status===200){
    var rows=(JSON.parse(x.responseText)||[]).filter(function(r){return r.document}).map(function(r){return dec(r.document)}).filter(function(r){return String(r.createdAt||'')>'2026-12-03T08:43:00'});
    if(rows.length){
      var cur=[];try{cur=JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){}
      var have={};cur.forEach(function(p){have[String(p.id)]=1});
      var added=0;
      rows.forEach(function(r){
        var lid=r.clientId?String(r.clientId):('fs_'+r.__id);
        if(have[lid])return;
        var nm=String(r.text||'عرض');var cut=nm.indexOf(' — ');if(cut>0)nm=nm.slice(0,cut);nm=nm.split('\n')[0];
        cur.push({id:lid,name:nm,store:String(r.name||'شريك'),price:+r.price||0,category:'other',desc:String(r.text||'').slice(0,300),rating:0,ratingCount:0,distanceKm:0,remote:1});
        have[lid]=1;added++;
      });
      if(added){suppress=true;localStorage.setItem(LS,JSON.stringify(cur));suppress=false;}
    }
  }
}catch(e){}
})();

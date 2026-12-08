/* SMT Technique: member data layer WITHOUT Firebase. Staged, not deployed.
   WRITE: one record to the existing leads endpoint (product "member-profile"; payload in the message field as "SMT1|"+JSON; the endpoint only accepts a non-empty valid-looking contact, so a synthetic address is used).
   PROOF OF OWNERSHIP: a random secret token kept on the member's device; the first record claims sha256(token), later records carry the token itself; the export tool rejects mismatches. The ledger is private (read key).
   READ: static files published by the export tool: /member-data/<first 16 hex of sha256(uid)>.json (only the fields the member entered), same host first, then the main host.
   ID: static /member-data/t/<first 16 hex of sha256(sha256(token))>.json tells the member his registry ID after the first publish. */
(function(){
var EP="https://sota-leads.safwatbenali.workers.dev/lead",MAIN="https://sotamochi.pages.dev",CL=["delivery","receipt","returns","support","digital","payment"],cache={};
function hex(b){var s="";for(var i=0;i<b.length;i++)s+=("0"+b[i].toString(16)).slice(-2);return s}
function sha(str){if(window.crypto&&crypto.subtle)return crypto.subtle.digest("SHA-256",new TextEncoder().encode(str)).then(function(b){return hex(new Uint8Array(b))});return Promise.reject(new Error("nocrypto"))}
function tok(uid,make){var k="smt-tok-"+uid,t=null;try{t=localStorage.getItem(k)}catch(e){}if(!t&&make){var a=new Uint8Array(16);crypto.getRandomValues(a);t=hex(a);try{localStorage.setItem(k,t)}catch(e){}}return t}
function jget(url){return fetch(url,{cache:"no-cache"}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
function rd(path){return jget(path).then(function(d){if(d)return d;if(location.origin===MAIN)return null;return jget(MAIN+path)})}
function clean(d){d=d||{};var pol=(Array.isArray(d.policy)?d.policy:[]).filter(function(k){return CL.indexOf(k)>-1});return{work:String(d.work||"").slice(0,300),phone:String(d.phone||"").replace(/[^0-9+() -]/g,"").slice(0,24),photo:/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(d.photo||"")&&d.photo.length<=2200?d.photo:"",policy:pol}}
var S={
 read:function(uid){if(!uid)return Promise.resolve(null);if(cache[uid])return cache[uid];return cache[uid]=sha(uid).then(function(h){return rd("/member-data/"+h.slice(0,16)+".json")}).catch(function(){return null})},
 readId:function(uid){var t=tok(uid,false);if(!t)return S.read(uid).then(function(d){return d&&d.smtId||null});return sha(t).then(sha).then(function(h){return rd("/member-data/t/"+h.slice(0,16)+".json")}).then(function(d){return d&&d.smtId||null}).catch(function(){return null})},
 mine:function(uid){return !!tok(uid,false)},
 save:function(uid,name,d){d=clean(d);var t=tok(uid,true);if(!t)return Promise.resolve({ok:false,err:"no-token"});
  return Promise.all([sha(t),sha(uid)]).then(function(h){var rec={uid:uid,claim:h[0],proof:t,at:new Date().toISOString(),d:{w:d.work,p:d.phone,ph:d.photo,pol:d.policy}};var msg="SMT1|"+JSON.stringify(rec);if(msg.length>2950)return{ok:false,err:"too-long"};
   var body={type:"member-profile",name:String(name||"member").slice(0,80)||"member",contact:"m-"+h[1].slice(0,12)+"@sotamochi.pages.dev",product:"member-profile",message:msg,hp:"",page:location.host+location.pathname};
   return fetch(EP,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}).then(function(r){return r.ok?{ok:true}:{ok:false,err:"http-"+r.status}}).catch(function(){return{ok:false,err:"network"}})}).catch(function(){return{ok:false,err:"nocrypto"}})},
 clean:clean,CLAUSES:CL
};
window.smtStore=S;
})();

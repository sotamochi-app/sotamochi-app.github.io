// Cloud connectors. UNTESTED against real accounts (need a registered free app id in config.js). Queue logic is tested with a mock.
const PROV={
 dropbox:{name:'Dropbox',auth:'https://www.dropbox.com/oauth2/authorize',token:'https://api.dropboxapi.com/oauth2/token',scope:'files.content.write',extra:'&token_access_type=online'},
 google:{name:'Google Drive',auth:'https://accounts.google.com/o/oauth2/v2/auth',token:'https://oauth2.googleapis.com/token',scope:'https://www.googleapis.com/auth/drive.file',extra:''},
 onedrive:{name:'OneDrive',auth:'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',token:'https://login.microsoftonline.com/common/oauth2/v2.0/token',scope:'Files.ReadWrite.AppFolder offline_access',extra:''}};
function b64u(buf){return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
async function startLink(p){const cid=(window.SMT_CLOUD[p]||{}).clientId;if(!cid)return {needsSetup:true};
 const v=b64u(crypto.getRandomValues(new Uint8Array(32))),ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 sessionStorage.setItem('pkce',JSON.stringify({p,v}));const ru=location.origin+location.pathname;
 location.href=PROV[p].auth+'?response_type=code&client_id='+encodeURIComponent(cid)+'&redirect_uri='+encodeURIComponent(ru)+'&code_challenge='+ch+'&code_challenge_method=S256&scope='+encodeURIComponent(PROV[p].scope)+PROV[p].extra;return {redirecting:true};}
async function finishLink(){const q=new URLSearchParams(location.search);const code=q.get('code');const s=JSON.parse(sessionStorage.getItem('pkce')||'null');if(!code||!s)return null;
 const r=await fetch(PROV[s.p].token,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'authorization_code',code,client_id:window.SMT_CLOUD[s.p].clientId,redirect_uri:location.origin+location.pathname,code_verifier:s.v})});
 const j=await r.json();if(!j.access_token)throw new Error('link failed');const m=JSON.parse(localStorage.getItem('smt_tokens')||'{}');m[s.p]={t:j.access_token,exp:Date.now()+(j.expires_in||3600)*1000};localStorage.setItem('smt_tokens',JSON.stringify(m));history.replaceState({},'',location.pathname);return s.p;}
function tokenOf(p){try{const t=JSON.parse(localStorage.getItem('smt_tokens')||'{}')[p];return t&&t.exp>Date.now()?t.t:null;}catch(e){return null;}}
async function upload(p,tok,name,blob){
 if(p==='dropbox'){const r=await fetch('https://content.dropboxapi.com/2/files/upload',{method:'POST',headers:{Authorization:'Bearer '+tok,'Dropbox-API-Arg':JSON.stringify({path:'/SMT Record/'+name,mode:'add',autorename:true}),'Content-Type':'application/octet-stream'},body:blob});if(!r.ok)throw new Error('dropbox '+r.status);return true;}
 if(p==='google'){const meta={name,mimeType:blob.type};const f=new FormData();f.append('metadata',new Blob([JSON.stringify(meta)],{type:'application/json'}));f.append('file',blob);const r=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{Authorization:'Bearer '+tok},body:f});if(!r.ok)throw new Error('google '+r.status);return true;}
 if(p==='onedrive'){const r=await fetch('https://graph.microsoft.com/v1.0/me/drive/special/approot:/'+encodeURIComponent(name)+':/content',{method:'PUT',headers:{Authorization:'Bearer '+tok},body:blob});if(!r.ok)throw new Error('onedrive '+r.status);return true;}
 throw new Error('no provider');}
// queue: items are {id,name,blob,state}. send(item) is injected (real upload or mock). Failures stay queued.
async function flush(queue,send){const out={sent:0,failed:0};for(const it of queue){if(it.state==='done')continue;try{await send(it);it.state='done';out.sent++;}catch(e){it.state='pending';out.failed++;}}return out;}
if(typeof module!=='undefined')module.exports={flush,PROV};

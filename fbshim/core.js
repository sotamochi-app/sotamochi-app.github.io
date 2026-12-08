export const API=globalThis.__FBAPI||'https://sotamochi-data.safwatbenali.workers.dev/';
export class Timestamp{constructor(ms){this._ms=ms;this.seconds=Math.floor(ms/1000);this.nanoseconds=(ms%1000)*1e6}
 toMillis(){return this._ms}toDate(){return new Date(this._ms)}valueOf(){return this._ms}toJSON(){return {__t:this._ms}}
 static now(){return new Timestamp(Date.now())}static fromMillis(m){return new Timestamp(m)}static fromDate(d){return new Timestamp(d.getTime())}}
/* SM-SESSION-IDB-20261208: keep a second copy of the session in IndexedDB; restore it if localStorage was wiped */
const IK=['fbshim-token','fbshim-user','fbshim-anon-pw'];
function idb(){return new Promise((ok,no)=>{try{const r=indexedDB.open('sm-session',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
async function idbAll(){try{const d=await idb();return await new Promise(ok=>{const t=d.transaction('kv','readonly'),o={};let n=IK.length;IK.forEach(k=>{const q=t.objectStore('kv').get(k);q.onsuccess=()=>{if(q.result!=null)o[k]=q.result;if(--n===0)ok(o)};q.onerror=()=>{if(--n===0)ok(o)}})})}catch(e){return {}}}
export async function idbPut(k,v){try{const d=await idb();const t=d.transaction('kv','readwrite');v?t.objectStore('kv').put(v,k):t.objectStore('kv').delete(k)}catch(e){}}
try{if(!localStorage.getItem('fbshim-token')){const o=await idbAll();if(o['fbshim-token']&&o['fbshim-user']){IK.forEach(k=>{if(o[k])localStorage.setItem(k,o[k])})}}else{IK.forEach(k=>{const v=localStorage.getItem(k);if(v)idbPut(k,v)})}}catch(e){}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
export const store={get token(){try{return localStorage.getItem('fbshim-token')||''}catch(e){return ''}},set token(v){try{v?localStorage.setItem('fbshim-token',v):localStorage.removeItem('fbshim-token');idbPut('fbshim-token',v||null)}catch(e){}},
 get user(){try{return JSON.parse(localStorage.getItem('fbshim-user')||'null')}catch(e){return null}},set user(v){try{v?localStorage.setItem('fbshim-user',JSON.stringify(v)):localStorage.removeItem('fbshim-user');idbPut('fbshim-user',v?JSON.stringify(v):null)}catch(e){}}};
export async function call(body){let r;try{r=await fetch(API,{method:'POST',headers:{'content-type':'application/json',authorization:store.token?'Bearer '+store.token:''},body:JSON.stringify(body)})}catch(e){const x=new Error('network');x.code='unavailable';throw x}
 const j=await r.json().catch(()=>({}));if(!r.ok){const x=new Error(j.code||j.error||('http '+r.status));x.code=j.code||(j.paused?'resource-exhausted':'unavailable');throw x}return j}
export function revive(v){if(v&&typeof v==='object'){if(Array.isArray(v))return v.map(revive);if('__t' in v&&Object.keys(v).length===1)return new Timestamp(v.__t);const o={};for(const k in v)o[k]=revive(v[k]);return o}return v}
export function wire(v){if(v&&typeof v==='object'){if(v instanceof Timestamp)return {__t:v._ms};if(v instanceof Date)return {__t:v.getTime()};if(Array.isArray(v))return v.map(wire);if(v.__sv||'__inc' in v||v.__au||v.__ar||v.__del)return v;const o={};for(const k in v)if(v[k]!==undefined)o[k]=wire(v[k]);return o}return v}

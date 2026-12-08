import {call,revive,wire,Timestamp} from './core.js';
export {Timestamp};
export function getFirestore(){return {type:'firestore'}}export const initializeFirestore=getFirestore;
export const enableIndexedDbPersistence=()=>Promise.resolve(),enableMultiTabIndexedDbPersistence=enableIndexedDbPersistence,persistentLocalCache=()=>({}),persistentMultipleTabManager=()=>({}),memoryLocalCache=()=>({}),disableNetwork=()=>Promise.resolve(),enableNetwork=()=>Promise.resolve();
const seg=a=>a.flatMap(x=>typeof x==='string'?x.split('/').filter(Boolean):[]);
export function collection(base,...p){const parts=base&&base.type==='document'?[...base.path.split('/'),...seg(p)]:seg(p);return {type:'collection',path:parts.join('/'),id:parts[parts.length-1],_col:parts.join('_')}}
export function doc(base,...p){let parts;if(base&&(base.type==='collection'))parts=[...base.path.split('/'),...seg(p)];else parts=seg(p);if(base&&base.type==='collection'&&!p.length)parts.push(Math.random().toString(36).slice(2,22));
 return {type:'document',path:parts.length===2?parts.join('/'):parts[0]+'/'+parts.slice(1).join('__'),id:parts[parts.length-1],parent:{id:parts[0],path:parts[0]}}}
export const where=(f,o,v)=>({k:'where',f,o,v:wire(v)}),orderBy=(f,d)=>({k:'order',f,d:d||'asc'}),limit=n=>({k:'limit',n}),startAfter=()=>({k:'noop'}),startAt=startAfter,endBefore=startAfter,endAt=startAfter,limitToLast=limit;
export const documentId=()=>'__name__';
export function query(c,...cs){return {type:'query',col:c.path.split('/')[0],where:cs.filter(x=>x.k==='where'),order:cs.filter(x=>x.k==='order'),limit:(cs.find(x=>x.k==='limit')||{}).n}}
export const serverTimestamp=()=>({__sv:'ts'}),increment=n=>({__inc:n}),arrayUnion=(...a)=>({__au:a.map(wire)}),arrayRemove=(...a)=>({__ar:a.map(wire)}),deleteField=()=>({__del:1});
const snap=(id,exists,data,ref)=>({id,exists:()=>exists,data:()=>exists?revive(data):undefined,get:f=>exists?revive(data)[f]:undefined,ref});
export async function getDoc(r){const j=await call({op:'get',path:r.path});return snap(r.id,!!j.exists,j.data,r)}
export async function getDocs(q){if(q.type==='collection')q=query(q);const j=await call({op:'query',col:q.col,where:q.where.map(x=>[x.f,x.o,x.v]),order:q.order.map(x=>[x.f,x.d]),limit:q.limit});
 const docs=j.docs.map(d=>snap(d.id,true,d.data,{type:'document',id:d.id,path:q.col+'/'+d.id}));return {docs,size:docs.length,empty:!docs.length,forEach:f=>docs.forEach(f),docChanges:()=>docs.map(d=>({type:'added',doc:d}))}}
export const getDocsFromServer=getDocs,getDocFromServer=getDoc,getDocsFromCache=getDocs;
export async function getCountFromServer(q){const s=await getDocs(q);return {data:()=>({count:s.size})}}
export const setDoc=(r,d,o)=>call({op:'set',path:r.path,data:wire(d),merge:!!(o&&o.merge)});
export const updateDoc=(r,d)=>call({op:'update',path:r.path,data:wire(d)});
export const deleteDoc=r=>call({op:'delete',path:r.path});
export async function addDoc(c,d){const j=await call({op:'add',col:c.path.split('/')[0],data:wire(d)});return {id:j.id,path:c.path+'/'+j.id,type:'document'}}
export function onSnapshot(r,a,b){const cb=typeof a==='function'?a:(a&&a.next)||(()=>{}),eb=typeof b==='function'?b:(a&&a.error)||(()=>{});let on=true,last='';
 const run=async()=>{if(!on)return;try{const s=r.type==='document'?await getDoc(r):await getDocs(r);const k=JSON.stringify(r.type==='document'?(s.exists()?s.data():null):s.docs.map(d=>[d.id,d.data()]));if(k!==last){last=k;cb(s)}}catch(e){eb(e)}};
 run();const t=setInterval(()=>{if(!document.hidden)run()},30000);return()=>{on=false;clearInterval(t)}}
export function writeBatch(){const ops=[];const b={set:(r,d,o)=>(ops.push(()=>setDoc(r,d,o)),b),update:(r,d)=>(ops.push(()=>updateDoc(r,d)),b),delete:r=>(ops.push(()=>deleteDoc(r)),b),commit:async()=>{for(const f of ops)await f()}};return b}
export async function runTransaction(db,fn){const ops=[];const tx={get:r=>getDoc(r),set:(r,d,o)=>(ops.push(()=>setDoc(r,d,o)),tx),update:(r,d)=>(ops.push(()=>updateDoc(r,d)),tx),delete:r=>(ops.push(()=>deleteDoc(r)),tx)};const v=await fn(tx);for(const f of ops)await f();return v}
export const collectionGroup=c=>({type:'query',col:'__none__',where:[],order:[]});

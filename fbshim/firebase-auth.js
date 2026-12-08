import {call,store} from './core.js';
const L=new Set();let CUR=store.user;
function mk(u){if(!u)return null;return {...u,emailVerified:true,isAnonymous:false,providerData:[],getIdToken:async()=>store.token,reload:async()=>{},toJSON:()=>u}}
const auth={type:'auth',get currentUser(){return CUR=mk(store.user)},languageCode:null,signOut:async()=>signOut(auth)};
function emit(){CUR=mk(store.user);L.forEach(f=>{try{f(CUR)}catch(e){}})}
export const getAuth=()=>auth,initializeAuth=()=>auth,inMemoryPersistence={},browserLocalPersistence={},browserSessionPersistence={},indexedDBLocalPersistence={};
export const setPersistence=()=>Promise.resolve(),useDeviceLanguage=()=>{};
export function onAuthStateChanged(a,cb){L.add(cb);setTimeout(()=>{try{cb(mk(store.user))}catch(e){}},0);call({op:'me'}).then(j=>{if(j&&j.user===null&&!j.uid&&store.user){store.token='';store.user=null;emit()}}).catch(()=>{});return()=>L.delete(cb)}
export const onIdTokenChanged=onAuthStateChanged;
async function done(j){store.token=j.token;store.user={uid:j.uid,email:j.email,displayName:j.displayName||'',photoURL:j.photoURL||''};emit();return {user:mk(store.user),providerId:'password',operationType:'signIn'}}
export const signInWithEmailAndPassword=async(a,e,p)=>done(await call({op:'signin',email:e,password:p}));
export const createUserWithEmailAndPassword=async(a,e,p)=>done(await call({op:'signup',email:e,password:p}));
export async function signOut(){store.token='';store.user=null;emit()}
export async function updateProfile(u,p){await call({op:'profile',displayName:p.displayName,photoURL:p.photoURL});const c=store.user||{};if(p.displayName!==undefined)c.displayName=p.displayName;if(p.photoURL!==undefined)c.photoURL=p.photoURL;store.user=c;emit()}
export async function deleteUser(){await call({op:'deleteuser'});await signOut()}
export class GoogleAuthProvider{setCustomParameters(){}addScope(){}static credentialFromResult(){return null}}
export const FacebookAuthProvider=GoogleAuthProvider,OAuthProvider=GoogleAuthProvider;
const NS=()=>{const e=new Error('Google sign-in is not available. Use email and password.');e.code='auth/operation-not-supported-in-this-environment';return Promise.reject(e)};
export const signInWithPopup=NS,signInWithRedirect=NS,getRedirectResult=()=>Promise.resolve(null);
export const sendPasswordResetEmail=()=>{const e=new Error('reset by email is not available');e.code='auth/operation-not-allowed';return Promise.reject(e)};
export const sendSignInLinkToEmail=sendPasswordResetEmail,isSignInWithEmailLink=()=>false,signInWithEmailLink=sendPasswordResetEmail;
const NA=n=>()=>{const e=new Error(n+' is not available');e.code='auth/operation-not-allowed';return Promise.reject(e)};
export const sendEmailVerification=()=>Promise.resolve(),signInWithCustomToken=NA('custom token'),updateEmail=NA('updateEmail'),updatePassword=NA('updatePassword'),reauthenticateWithCredential=()=>Promise.resolve(),EmailAuthProvider={credential:()=>({})},linkWithPopup=NA('link'),fetchSignInMethodsForEmail=()=>Promise.resolve(['password']),verifyPasswordResetCode=NA('reset'),confirmPasswordReset=NA('reset'),applyActionCode=()=>Promise.resolve(),multiFactor=()=>({}),getIdToken=async u=>u&&u.getIdToken?u.getIdToken():'';

/* SM-ANON-JOIN-20261207: anonymous sign-in for the one-tap free membership card (hidden random account via the existing signup; kept on this device) */
export async function signInAnonymously(a){
 if(store.user&&store.token&&store.user.email&&/^anon-/.test(store.user.email))return {user:mk(store.user),providerId:'anonymous',operationType:'signIn'};
 const r=()=>Array.from(crypto.getRandomValues(new Uint8Array(16))).map(x=>x.toString(16).padStart(2,'0')).join('');
 const email='anon-'+r().slice(0,20)+'@members.sotamochi.app',pw=r();
 const j=await call({op:'signup',email,password:pw});
 try{localStorage.setItem('fbshim-anon-pw',pw)}catch(e){}
 await done(j);
 return {user:mk(store.user),providerId:'anonymous',operationType:'signIn'};
}

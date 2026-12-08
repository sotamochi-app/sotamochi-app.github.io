import { initializeApp, getApps } from "/fbshim/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "/fbshim/firebase-auth.js";
const cfg={apiKey:"AIzaSyC5jA1VOL9TjyMBGOatZKe7mg06LA_Z5rc",authDomain:"orbest-5c34a.firebaseapp.com",projectId:"orbest-5c34a",appId:"1:71661559278:web:ae5469f87a4a7c37f642ff"};
const app=initializeApp(cfg,"home");const auth=getAuth(app);
const go=()=>{ if(window.__ghAcct) onAuthStateChanged(auth,u=>window.__ghAcct(u)); else setTimeout(go,100); };go();
document.addEventListener("click",async e=>{ if(e.target.closest("#ghSignOut")){ try{ await signOut(auth); }catch(x){} location.reload(); }});

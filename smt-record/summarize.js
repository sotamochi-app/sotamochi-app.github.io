// Extractive Arabic summary: no model, runs anywhere. Honest limit: it picks and orders existing sentences, it does not rewrite.
const STOP=new Set('في من على الى الي عن ان انه انها هذا هذه ذلك تلك هو هي هم هما كان كانت يكون التي الذي الذين ما لا لم لن قد كل او ثم مع بعد قبل عند بين حتي حيث اذا اذ كما لكن بل ايضا هناك هنا فيه فيها منه منها به بها له لها لهم وهو وهي وما ولا ان ده دي دا اللي كده يعني بس مش انا انت احنا هو ايه ازاي عشان لان برضه كمان اوي جدا بقي طيب'.split(' '));
function normAr(s){return String(s).replace(/[ً-ٰٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');}
function stem(w){w=normAr(w);for(const p of ['وال','بال','كال','فال','لل','ال','و','ب','ل'])if(w.startsWith(p)&&w.length-p.length>=3){w=w.slice(p.length);break;}
 for(const s of ['ات','ون','ين','ان','ها','هم','ه','ي','ة'])if(w.endsWith(s)&&w.length-s.length>=3){w=w.slice(0,-s.length);break;}return w;}
function words(s){return normAr(s).replace(/[^\p{L}\p{N} ]/gu,' ').split(/\s+/).filter(w=>w.length>1&&!STOP.has(w));}
function splitSentences(text){const out=[];text.split(/(?<=[.!?؟۔\n])\s+/).map(s=>s.trim()).filter(s=>s.length>8).forEach(s=>{const w=s.split(/\s+/);if(w.length<=24)out.push(s);else for(let i=0;i<w.length;i+=14){const c=w.slice(i,i+14).join(' ');if(c.length>8)out.push(c);}});return out;} // speech models often output no punctuation: cut long runs into ~14-word pieces
function summarize(segments,opts={}){ // segments: [{start:sec,text}]
 const sents=[];segments.forEach(g=>splitSentences(g.text).forEach(t=>sents.push({t,start:g.start})));
 if(!sents.length)return {empty:true};
 const df={};sents.forEach(s=>{s.w=words(s.t).map(stem);new Set(s.w).forEach(w=>df[w]=(df[w]||0)+1);});
 const N=sents.length,tf={};sents.forEach(s=>s.w.forEach(w=>tf[w]=(tf[w]||0)+1));
 const score=w=>(tf[w]||0)*Math.log(1+N/(df[w]||1));
 sents.forEach(s=>{s.s=s.w.length?s.w.reduce((a,w)=>a+score(w),0)/Math.sqrt(s.w.length+3):0;});
 const kw=Object.keys(tf).filter(w=>tf[w]>1||N<6).sort((a,b)=>score(b)-score(a)).slice(0,8);
 const rep={};sents.forEach(s=>s.w.forEach(w=>{if(!rep[w])rep[w]={}; const sw=words(s.t).find(x=>stem(x)===w);if(sw)rep[w][sw]=(rep[w][sw]||0)+1;}));
 const kwDisp=kw.map(w=>Object.keys(rep[w]||{}).sort((a,b)=>rep[w][b]-rep[w][a])[0]||w);
 const nKey=Math.max(3,Math.min(10,Math.round(N*0.25)));
 const key=[...sents].sort((a,b)=>b.s-a.s).slice(0,nKey).sort((a,b)=>sents.indexOf(a)-sents.indexOf(b));
 // sections: fixed time blocks, each with its best sentence
 const block=opts.blockSec||180,sec={};sents.forEach(s=>{const k=Math.floor(s.start/block);(sec[k]=sec[k]||[]).push(s);});
 const sections=Object.keys(sec).map(Number).sort((a,b)=>a-b).map(k=>{const best=[...sec[k]].sort((a,b)=>b.s-a.s)[0];return {from:k*block,to:(k+1)*block,head:best.t,body:sec[k].map(s=>s.t).join(' ')};});
 return {keywords:kwDisp,key:key.map(s=>s.t),sections,sentenceCount:N};}
function fmtT(sec){const m=Math.floor(sec/60),s=Math.floor(sec%60);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
if(typeof module!=='undefined')module.exports={summarize,fmtT};

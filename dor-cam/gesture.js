/* Sotamochi head gesture detector: pure function over a series of {yaw,pitch,t} */
(function(g){
function reversals(vals,minAmp,minStep){
  var rev=0,dir=0,start=vals[0],ext=vals[0];
  for(var i=1;i<vals.length;i++){
    var v=vals[i];
    if(dir===0){ if(Math.abs(v-start)>=minStep){dir=v>start?1:-1;ext=v;} continue; }
    if(dir>0){ if(v>ext)ext=v; else if(ext-v>=minAmp){rev++;dir=-1;ext=v;} }
    else { if(v<ext)ext=v; else if(v-ext>=minAmp){rev++;dir=1;ext=v;} }
  }
  return rev;
}
function range(a){var mn=1e9,mx=-1e9;a.forEach(function(x){if(x<mn)mn=x;if(x>mx)mx=x});return mx-mn;}
g.detectGesture=function(series,opt){
  opt=opt||{};
  var yawAmp=opt.yawAmp||0.05, pitchAmp=opt.pitchAmp||0.035;
  if(series.length<8) return {g:null};
  var yaw=series.map(function(s){return s.yaw}), pit=series.map(function(s){return s.pitch});
  var ry=range(yaw), rp=range(pit);
  var ys=reversals(yaw,yawAmp*0.6,yawAmp*0.4), ps=reversals(pit,pitchAmp*0.6,pitchAmp*0.4);
  var yesOk=ps>=2&&rp>=pitchAmp, noOk=ys>=2&&ry>=yawAmp;
  if(yesOk&&noOk) return {g:(rp/pitchAmp>ry/yawAmp)?"yes":"no",ry:ry,rp:rp,ys:ys,ps:ps};
  if(yesOk) return {g:"yes",ry:ry,rp:rp,ys:ys,ps:ps};
  if(noOk) return {g:"no",ry:ry,rp:rp,ys:ys,ps:ps};
  return {g:null,ry:ry,rp:rp,ys:ys,ps:ps};
};
g.headPose=function(lm){
  var nose=lm[1],le=lm[33],re=lm[263],top=lm[10],chin=lm[152];
  var ex=(le.x+re.x)/2, ey=(le.y+re.y)/2, ed=Math.hypot(le.x-re.x,le.y-re.y)||1e-6, fh=Math.hypot(top.x-chin.x,top.y-chin.y)||1e-6;
  return {yaw:(nose.x-ex)/ed, pitch:(nose.y-ey)/fh};
};
g.faceVector=function(lm){
  var idx=[1,33,263,61,291,10,152,234,454,105,334,168,4,13,14,199],le=lm[33],re=lm[263];
  var ed=Math.hypot(le.x-re.x,le.y-re.y)||1e-6,cx=(le.x+re.x)/2,cy=(le.y+re.y)/2,v=[];
  idx.forEach(function(i){v.push(+((lm[i].x-cx)/ed).toFixed(3),+((lm[i].y-cy)/ed).toFixed(3))});
  return v;
};
})(typeof window!=="undefined"?window:globalThis);

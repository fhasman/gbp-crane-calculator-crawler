/* Ground bearing pressure engine. No page code here, no crane numbers here: everything comes from the crane's own data and chart files.
   Axes: x along the tracks (+ = front), y across them (+ = right). Slew 0 = boom over the front, 90 = over the right track. Units t, m, t/m2. */
(function(root){
const rad=d=>d*Math.PI/180;
const num=s=>{const m=/^(\d+(?:\.\d+)?)([*#]*)$/.exec(s||'');return m?{v:+m[1],marks:m[2]}:null};
const KEYS=['cwt','boom','ang','jib','slr'];

/* One track: load P, length L, width B, eccentricity e. pressures at the front (+) and rear (-) end */
function track(P,L,B,e){
  if(!(P>0))return{P:0,max:0,min:0,front:0,rear:0,contact:0,ok:P===0};
  const a=Math.abs(e);if(a>=L/2)return{P,max:Infinity,min:0,front:e>0?Infinity:0,rear:e>0?0:Infinity,contact:0,ok:false};
  let max,min,contact=L;
  if(a<=L/6){max=P/(L*B)*(1+6*a/L);min=P/(L*B)*(1-6*a/L)}
  else{contact=3*(L/2-a);max=2*P/(3*B*(L/2-a));min=0}
  return{P,max,min,front:e>=0?max:min,rear:e>=0?min:max,contact,ok:true};
}
/* pressure at x (from track centre) on one track */
function at(t,L,x,e){const s=e>=0?1:-1,d=L/2-s*x;return d>t.contact?0:t.max-(t.max-t.min)*d/t.contact}

/* Mat across a track, bending as a cantilever each side of the track, 1 m strip. w = track load per metre length (t/m), B = track width.
   Returns the widest spread that passes bending, shear and deflection, never more than the mat length. Layers are not joined. */
const g0=9.80665;
function matCheck(w,B,m,Be){
  const t=m.t/1000,n=m.layers||1,c=(Be-B)/2,q=w*g0/Be*1000;            // N/m2
  const M=q*c*c/2,V=q*c,I=n*t**3/12,d=q*c**4/(8*m.E*1e9*I);
  return{bend:M/(n*t*t/6)/1e6/m.bend,shear:1.5*V/(n*t)/1e6/m.shear,defl:c>0?d/(c/(m.deflLimit||100)):0,mm:d*1000};
}
function matSpread(w,B,m,cap=Infinity){
  const top=Math.max(B,Math.min(m.len,cap)),bad=x=>{const r=matCheck(w,B,m,x);return Math.max(r.bend,r.shear,r.defl)>1};
  let lo=B,hi=top;if(!bad(top))lo=top;else for(let i=0;i<40;i++){const x=(lo+hi)/2;bad(x)?hi=x:lo=x}
  const u=matCheck(w,B,m,lo),full=lo>=top-1e-6;
  return{B:lo,full,limit:full?'length':['bend','shear','defl'].reduce((a,b)=>u[b]>u[a]?b:a),use:u,weight:m.density*m.t/1000*(m.layers||1)};
}
/* thinnest layer that brings ground pressure, mat weight included, down to allow (t/m2) */
function matMinThickness(w,B,m,allow,cap){
  for(let t=m.step;t<=m.max+1e-9;t+=m.step){const r=matSpread(w,B,{...m,t},cap);if(w/r.B+r.weight<=allow)return t}
  return null;
}

/* fixed: weight centred on the slew axis. V,M: rotating weight and its moment in the boom direction */
function pressure(o,slew){
  const T=o.fixed+o.V,ex=o.M*Math.cos(rad(slew))/T,ey=o.M*Math.sin(rad(slew))/T,pr=T*(.5+ey/o.G),pl=T-pr;
  const right=track(Math.max(pr,0),o.L,o.B,ex),left=track(Math.max(pl,0),o.L,o.B,ex);
  const ok=pr>=0&&pl>=0&&right.ok&&left.ok;
  if(ok&&o.matWeight){for(const t of[right,left]){t.max+=o.matWeight;t.min+=o.matWeight;t.front+=o.matWeight;t.rear+=o.matWeight}}
  const max=ok?Math.max(right.max,left.max):Infinity;
  return{slew,T,ex,ey,right,left,max,ok,side:right.max>=left.max?'right':'left',end:ex>=0?'front':'rear'};
}
function sweep(o,from=0,to=360,step=1){const a=[];let e=to;if(e<from)e+=360;for(let s=from;s<=e+1e-9;s+=step)a.push(pressure(o,((s%360)+360)%360));
  let worst=a[0];for(const p of a)if(p.max>worst.max)worst=p;return{all:a,worst}}

/* Capacity: listed radius, else the LOWER of the two neighbours. Blank or out of range = not allowed. Never interpolated. */
function capacity(ch,col,R){
  const rows=ch.rows;let use;const i=rows.findIndex(r=>Math.abs(r[0]-R)<1e-9);
  if(i>=0)use=[rows[i]];else{const j=rows.findIndex(r=>r[0]>R);if(j<=0)return{t:null,why:j===0?'below':'above'};use=[rows[j-1],rows[j]]}
  const c=use.map(r=>num(r[col+1]));if(c.some(x=>!x))return{t:null,why:'blank'};
  const t=Math.min(...c.map(x=>x.v));
  return{t,slw:ch.sw?Math.max(...use.map(r=>ch.sw[rows.indexOf(r)][col])):null,marks:[...new Set(c.flatMap(x=>[...x.marks]))].join(''),radii:use.map(r=>r[0]),blocked:!!(ch.block&&ch.block.some(b=>b[1]===col&&use.some(r=>r[0]===b[0])))};
}
function range(ch,col){const r=ch.rows.filter(r=>num(r[col+1])).map(r=>r[0]);return r.length?[r[0],r[r.length-1]]:null}
const isSL=(cr,c)=>cr.fam.cond[c].ballast,isJib=(cr,c)=>cr.fam.cond[c].jib,hasMast=(cr,c)=>cr.fam.cond[c].mast,mult=s=>{const m=/(\d+)×(\d+)/.exec(s||'');return m?m[1]*m[2]:0};

/* chart and column for a setup */
function find(cr,charts,s){
  const sl=isSL(cr,s.cond),v=isJib(cr,s.cond)?s.jib:s.boom;
  const ch=charts.find(c=>c.cond===s.cond&&c.cwt===s.cwt&&KEYS.every(k=>c[k]==null||c[k]===s[k])&&(sl||c.cols.includes(v)));if(!ch)return null;
  if(sl)return{ch,cols:ch.cols.map((w,i)=>({w,i}))};
  return{ch,cols:[{w:0,i:ch.cols.indexOf(v)}]};
}
function geometry(cr,s){
  const g=cr.geometry,L=s.boom,R=s.radius,ho=cr.booms?.[cr.fam.cond[s.cond].kind]?.head??g.headOffset;let a,o;
  if(isJib(cr,s.cond)){a=rad(s.ang);const xb=g.footX+L*Math.cos(a),yb=g.footH+L*Math.sin(a),c=(R-xb)/s.jib;const b=Math.acos(Math.max(-1,Math.min(1,c)));
    o={xb,yb,tipX:R,tipH:yb+s.jib*Math.sin(b),jibAngle:b*180/Math.PI,boomAngle:s.ang,reach:R-xb}}
  else{let lo=0,hi=rad(89);const f=x=>g.footX+L*Math.cos(x)+ho*Math.sin(x)-R;for(let i=0;i<50;i++){const m=(lo+hi)/2;f(m)>0?lo=m:hi=m}a=(lo+hi)/2;
    const xb=g.footX+L*Math.cos(a),yb=g.footH+L*Math.sin(a);o={xb,yb,tipX:R,tipH:yb-ho*Math.cos(a),boomAngle:a*180/Math.PI,fits:Math.abs(f(a))<.05}}
  o.a=a;return o;
}
function boomCg(cr,L,w){const b=cr.boom;return(b.butt*b.buttLen/2+(w-b.butt-b.head)*(b.buttLen+L-b.headLen)/2+b.head*(L-b.headLen/2))/w}
/* component list: [name, weight, distance from slew axis in boom direction, rotates] */
function parts(cr,s,gm){
  const g=cr.geometry,w=cr.weights,[tt,cb]=s.cwt.split('+').map(Number),line=cr.booms?.[cr.fam.cond[s.cond].kind],a=[['tracks',w.tracks,0,0]];
  // [name, distance key]: only what this crane's data file lists
  for(const[n,x]of[['under',null],['base','baseX'],['upper','upperX']])if(w[n])a.push([n,w[n],x?g[x]:0,x?1:0]);
  a.push(['carbody',w.carbody??cb,0,0]);for(const[n,x]of[['winch','winchX'],['mast','mastX']])if(w[n])a.push([n,w[n],g[x],1]);
  a.push(['cwt',tt,g.cwtX,1]);
  const bw=line?line.w0+line.w1*s.boom:(s.cond.endsWith('LB')?cr.lightBoom:cr.heavyBoom)[s.boom];
  a.push(['boom',bw,g.footX+(line?cr.boomCg*s.boom:boomCg(cr,s.boom,bw))*Math.cos(gm.a),1]);
  if(isJib(cr,s.cond)){if(cr.jibLine)a.push(['jib',cr.jibLine.w0+cr.jibLine.w1*s.jib,gm.xb+gm.reach*g.jibCg,1]);else{const jw=cr.jib[s.jib];a.push(['struts',cr.jibStruts,gm.xb,1],['jib',jw-cr.jibStruts,gm.xb+gm.reach/2,1])}}
  if(hasMast(cr,s.cond))a.push(['slmast',w.slmast,g.slmastX,1]);
  return a;
}
const sum=(a,o)=>{let fixed=0,V=0,M=0;for(const[,w,x,r]of a)r?(V+=w,M+=w*x):fixed+=w;return{...o,fixed,V,M}};

/* Ballast the crane has to pick up when the chart only gives the most it may use: enough to bring the crane back to the
   stability margin of the same setup without ballast (1.25 x load beyond that capacity). Never more than the chart weight. */
function needPull(cr,all,s,G,max){
  const a=cr.geometry.gauge/2;let below=false;
  for(const cond of cr.fam.cond[s.cond].ref){
    const f=find(cr,all,{...s,cond}),c=f&&f.cols[0].w===0?capacity(f.ch,f.cols[0].i,s.radius):null;if(!c)continue;
    if(c.t!=null)return{t:Math.max(0,Math.min(max,1.25*(G-c.t)*(s.radius-a)/(s.slr+a)))};
    if(c.why==='below')below=true;
  }
  return below?{t:Math.max(0,Math.min(max,1.25*G*(s.radius-a)/(s.slr+a)))}:{t:max,guess:true}; // no rating without ballast at all: all of it, up to balance
}
function solve(cr,charts,s,all=charts){
  const f=find(cr,charts,s);if(!f)return{error:'nochart'};
  const gm=geometry(cr,s);
  const hook=(ch,i,need)=>{if(s.hook!=null&&s.hook!=='')return cr.hooks.find(h=>h.max===+s.hook);const m=ch.hook&&ch.hook[i];return m?{max:m[0],w:m[1]}:cr.hooks.find(h=>h.max>=need)||cr.hooks[cr.hooks.length-1]};
  const gross=(ch,i)=>{const net=(+s.load||0)*(+s.daf||1),rig=+s.rigging||0;let h=null,r=0,p='',G=net+rig;
    for(let k=0;k<4;k++){h=hook(ch,i,G);const o=ch.reeve?.[i],si=ch.single?.[i],d=ch.double?.[i];p=o||((d&&G>(cr.ropeSingle[mult(si)]||0))?d:si)||(h.lines?'1×'+h.lines:'');
      r=s.rope!=null&&s.rope!==''?+s.rope:mult(p)*gm.tipH*cr.ropeKgPerM/1000;G=net+rig+h.w+r}
    return{net,rig,hook:h,rope:r,parts:p,G}};
  let pick=null,tries=[];
  for(const c of f.cols){const g=gross(f.ch,c.i),cap=capacity(f.ch,c.i,s.radius);tries.push({...c,...g,cap,util:cap.t?g.G/cap.t:null})}
  const sl=isSL(cr,s.cond),ref=cr.fam.cond[s.cond].ref;
  if(sl){pick=s.slw!=null&&s.slw!==''?tries.find(t=>t.w===+s.slw):tries.find(t=>t.cap.t>=t.G&&!t.cap.blocked&&!t.cap.marks.includes('#'))||tries.find(t=>t.cap.t>=t.G&&!t.cap.blocked)}
  pick=pick||tries[tries.length-1];
  const ranges=f.cols.map(c=>range(f.ch,c.i)).filter(Boolean);
  const comp=parts(cr,s,gm),o={L:cr.geometry.trackLength,B:+s.matWidth>0?Math.max(+s.matWidth,cr.geometry.trackWidth):cr.geometry.trackWidth,G:cr.geometry.gauge,matWeight:+s.matWidth>0?+s.matWeight||0:0};
  const top=pick.w&&pick.cap.slw!=null?pick.cap.slw:pick.w,np=ref&&needPull(cr,all,s,pick.G,top),pull=sl?Math.min(top,s.pull!=null&&s.pull!==''?+s.pull:ref?Math.min(np.t,Math.max(0,([...comp,['load',pick.G,s.radius,1]].reduce((m,[,w,x,r])=>m+(r?w*x:0),0))/s.slr)):top):0; // ballast stays on the ground once the crane is balanced
  let mat=null;
  const lifted=[...comp,...(pull?[['ballast',pull,-s.slr,1]]:[]),['load',pick.G,s.radius,1]];
  const empty=[...comp,['hookonly',pick.hook.w+pick.rope,s.radius,1]];
  const from=+s.from||0,to=s.to===''||s.to==null?360:+s.to;
  let A=sum(lifted,o),E=sum(empty,o),sa=sweep(A,from,to),se=sweep(E,from,to);
  if(s.mat){ // spread is set by the worst metre of track, from either case
    const w=Math.max(...[sa,se].map(q=>q.worst.ok?q.worst.max:0))*o.B;
    if(w>0){mat={w,cap:o.G,...matSpread(w,o.B,s.mat,o.G)};const mo={...o,B:mat.B,matWeight:s.matWeight!=null&&s.matWeight!==''?+s.matWeight:mat.weight};A=sum(lifted,mo);E=sum(empty,mo);sa=sweep(A,from,to);se=sweep(E,from,to)}
  }
  return{gm,ch:f.ch,pick,tries,range:ranges.length?[Math.min(...ranges.map(r=>r[0])),Math.max(...ranges.map(r=>r[1]))]:null,
    comp:lifted,mat,slw:top,guess:!!(ref&&pick.w&&np.guess&&(s.pull==null||s.pull==='')),loaded:{o:A,...sa,now:pressure(A,s.slew)},empty:{o:E,...se,now:pressure(E,s.slew)},pull};
}
/* every setup that can lift this at this radius, lowest worst-case pressure first */
function suggest(cr,charts,s,limit=100,minTip=0){
  const out=[];
  for(const ch of charts){const sl=isSL(cr,ch.cond),jb=isJib(cr,ch.cond);
    for(const v of sl?[null]:ch.cols){
      const q={...s,cond:ch.cond,cwt:ch.cwt,boom:ch.boom??v,ang:ch.ang,jib:jb?(ch.jib??v):undefined,slr:ch.slr??(sl?cr.slRadii.at(-1):undefined),slw:'',hook:'',rope:'',pull:'',from:0,to:360};
      const r0=ch.rows;if(s.radius<r0[0][0]||s.radius>r0[r0.length-1][0])continue;
      const f=find(cr,[ch],q);if(!f||!f.cols.some(c=>capacity(ch,c.i,s.radius).t>=(+s.load||0)))continue;
      const g=geometry(cr,q);if(g.tipH<minTip)continue;
      const r=solve(cr,[ch],q,charts);if(!r.pick.cap.t||r.pick.cap.blocked||r.pick.util*100>limit||/[#]/.test(r.pick.cap.marks))continue;
      const worst=Math.max(r.loaded.worst.max,r.empty.worst.max);if(!isFinite(worst)||r.guess)continue; // never rank a setup on a guessed ballast pull
      out.push({s:q,worst,util:r.pick.util,slw:r.slw,marks:r.pick.cap.marks,tip:g.tipH,mp:ch.mp});
    }}
  out.sort((a,b)=>a.worst-b.worst);return out;
}
const api={matCheck,matSpread,matMinThickness,track,at,pressure,sweep,capacity,find,geometry,parts,solve,suggest,isSL,isJib,hasMast,needPull,boomCg};
if(typeof module!=='undefined')module.exports=api;else root.GBP=api;
})(typeof self!=='undefined'?self:this);

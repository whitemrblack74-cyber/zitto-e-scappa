// Scheletri, appoggio dei piedi e forme dei personaggi.
const TAU=6.28318;
const rotA=(a,t)=>{const[x,y,z]=nrm(a),c=Math.cos(t),s=Math.sin(t),k=1-c;return[c+x*x*k,y*x*k+z*s,z*x*k-y*s,x*y*k-z*s,c+y*y*k,z*y*k+x*s,x*z*k+y*s,y*z*k-x*s,c+z*z*k]};
const aim=(rd,d,pole,rp)=>M3.mul(M3.frame(d,pole),M3.t(M3.frame(rd,rp)));
const wrap=a=>{a=(a+Math.PI)%TAU;return a<0?a+Math.PI:a-Math.PI};
class Sp{constructor(x=0){this.x=x;this.v=0}up(t,k,d,dt){this.v+=((t-this.x)*k-this.v*d)*dt;this.x+=this.v*dt;return this.x}}
class Rig{constructor(def,mesh){this.b=def.bones;this.legs=def.legs.map(l=>({...l}));this.ready=false;this.mesh=mesh;const n=this.n=def.bones.length;this.L=Array.from({length:n},()=>M3.id());this.W=Array(n).fill(null);this.P=Array.from({length:n},()=>[0,0,0]);this.R=Array(n).fill(M3.id());this.sc=Array(n).fill(1);this.mat=new Float32Array(n*12);this.ix={};def.bones.forEach((b,i)=>this.ix[b.n]=i);this.by={};for(const l of this.legs||[])this.by[l.b[0]]=l}
 rot(n,p,y=0,r=0){this.L[this.ix[n]]=M3.euler(p,y,r)}
 solve(p,R){this.ready=true;const B=this.b;this.P[0]=p;for(let i=0;i<this.n;i++){const b=B[i];if(i){this.P[i]=add(this.P[b.p],M3.v(this.R[b.p],mul(sub(b.r,B[b.p].r),this.sc[b.p])));}
   const l=this.by[i];if(l&&l.on!==false&&l.T)this.ik(l,R);
   this.R[i]=this.W[i]||(i?M3.mul(this.R[b.p],this.L[i]):M3.mul(R,this.L[0]));const r=this.R[i],s=this.sc[i],t=sub(this.P[i],mul(M3.v(r,b.r),s)),m=this.mat,o=i*12,z=s*(this.K||1);for(let k=0;k<3;k++){m[o+k*4]=r[k]*z;m[o+k*4+1]=r[3+k]*z;m[o+k*4+2]=r[6+k]*z;m[o+k*4+3]=t[k]}}}
 // gamba: bacino -> ginocchio -> caviglia -> (punta)
 ik(l,R){const B=this.b,[a,b,c,t]=l.b,H=this.P[a];let A=l.T;const F=l.F||R;if(t!==undefined){const q=M3.mul(F,M3.x(l.q||0));A=add(l.T,M3.v(q,sub(B[c].r,B[t].r)));this.W[c]=q;this.W[t]=M3.mul(F,M3.x(l.tq||0))}else this.W[c]=F;
  const r1=sub(B[b].r,B[a].r),r2=sub(B[c].r,B[b].r),l1=len(r1),l2=len(r2);let d=sub(A,H),L=clamp(len(d),.15*(l1+l2),(l1+l2)*.998);d=nrm(d);const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));let pole=M3.v(R,[l.sp||0,0,l.pz||1]);pole=nrm(mad(pole,d,-dot(pole,d)));const K=add(mad(H,d,x),mul(pole,h)),E=mad(H,d,L),rp=[0,0,l.pz||1];
  this.W[a]=aim(r1,sub(K,H),pole,rp);this.W[b]=aim(r2,sub(E,K),pole,rp)}
 at(n,v){const i=this.ix[n];return add(this.P[i],M3.v(this.R[i],sub(v,this.b[i].r)))}
 loose(){for(const l of this.legs)for(const b of l.b)this.W[b]=null}}
// Passo: ogni piede resta piantato a terra finche' non tocca a lui muoversi
class Gait{constructor(f,duty,lift){this.f=f.map(q=>({o:q.o,ph:q.ph,p:[0,0,0],a:[0,0,0],sw:-1,v:0}));this.ph=0;this.duty=duty;this.lift=lift}
 reset(p,yaw,H){for(const f of this.f){const q=this.home(f,p,yaw);f.p=[q[0],H(q[0],q[1]),q[1]];f.sw=-1}}
 home(f,p,yaw){const c=Math.cos(yaw),s=Math.sin(yaw);return[p[0]+c*f.o[0]+s*f.o[1],p[2]-s*f.o[0]+c*f.o[1]]}
 up(dt,p,yaw,vel,per,H,cb){let need=Math.hypot(vel[0],vel[2])>.12;if(!need)for(const f of this.f){const h=this.home(f,p,yaw);if(f.sw>=0||Math.hypot(h[0]-f.p[0],h[1]-f.p[2])>this.lift*1.1+.04)need=true}if(need)this.ph=(this.ph+dt/per)%1;
  for(const f of this.f){const u=(f.ph+this.ph)%1;f.u=need?u:0;const h=this.home(f,p,yaw),ox=f.p[0],oz=f.p[2];if(u>this.duty&&need){const s=(u-this.duty)/(1-this.duty);if(f.sw<0)f.a=[...f.p];f.sw=s;const k=per*(this.duty*.5+(1-s)*(1-this.duty)),x=h[0]+vel[0]*k,z=h[1]+vel[2]*k,e=s*s*(3-2*s);f.p[0]=mix(f.a[0],x,e);f.p[2]=mix(f.a[2],z,e);f.p[1]=mix(f.a[1],H(x,z),e)+Math.sin(Math.PI*Math.pow(s,.8))*this.lift}
   else{if(f.sw>=0){f.sw=-1;f.p[1]=H(f.p[0],f.p[2]);cb&&cb(f)}const d=Math.hypot(h[0]-f.p[0],h[1]-f.p[2]),m=this.lift*6+.5+Math.hypot(vel[0],vel[2])*per*.6;if(d>m){f.p[0]=mix(f.p[0],h[0],.3);f.p[2]=mix(f.p[2],h[1],.3)}f.p[1]=H(f.p[0],f.p[2])}f.v=Math.hypot(f.p[0]-ox,f.p[2]-oz)/Math.max(dt,.001)}}}
const Def={};
// ---- Lo stagista
{const o=hex('#ff6a1a'),o2=hex('#e24d0c'),w=hex('#f6f1e4'),sk=hex('#f2b48c'),d=hex('#27313a'),t=hex('#1fb7a6');
const MC=[o,o2,w,sk,d,t,o,o2];
Def.man={bones:[{n:'hip',r:[0,.5,0]},{n:'chest',p:0,r:[0,.72,0]},{n:'head',p:1,r:[0,1.02,0]},{n:'aL',p:1,r:[.25,.9,0]},{n:'fL',p:3,r:[.36,.7,0]},{n:'aR',p:1,r:[-.25,.9,0]},{n:'fR',p:5,r:[-.36,.7,0]},{n:'tL',p:0,r:[.13,.44,0]},{n:'sL',p:7,r:[.14,.26,.03]},{n:'oL',p:8,r:[.14,.08,0]},{n:'tR',p:0,r:[-.13,.44,0]},{n:'sR',p:10,r:[-.14,.26,.03]},{n:'oR',p:11,r:[-.14,.08,0]},{n:'pack',p:1,r:[0,.78,-.2]}],
 legs:[{b:[7,8,9],pz:1,sp:.25},{b:[10,11,12],pz:1,sp:-.25}],
 make(V){const[o,o2,w,sk,d,t,pn,pn2]=V||MC;const P=mir([{a:[0,.5,0],b:[0,.62,.01],ra:.235,rb:.25,bo:0,c:pn,k:.1},{a:[0,.72,.01],b:[0,.88,0],ra:.255,rb:.2,bo:1,c:o,k:.1},{a:[0,.5,0],ra:.262,bo:0,c:o2,k:.02},{a:[0,1.22,.01],ra:.215,bo:2,c:sk,k:.02,sx:1.04},{a:[0,1.03,.0],b:[0,1.05,.0],ra:.155,bo:2,c:o2,k:.05},
   {a:[.25,.9,0],b:[.36,.7,0],ra:.095,rb:.09,bo:3,m:5,c:o,k:.06},{a:[.36,.7,0],b:[.43,.52,.03],ra:.09,rb:.08,bo:4,m:6,c:o,k:.05},{a:[.44,.47,.04],ra:.088,bo:4,m:6,c:w,k:.01},{a:[.13,.44,0],b:[.14,.26,.02],ra:.125,rb:.11,bo:7,m:10,c:pn,k:.07},{a:[.14,.26,.02],b:[.14,.14,0],ra:.11,rb:.1,bo:8,m:11,c:pn2,k:.04},{a:[.14,.075,-.02],b:[.145,.065,.11],ra:.085,rb:.085,bo:9,m:12,c:d,k:.02},
   ...(V&&V.z?[]:[{a:[0,.68,-.27],b:[0,.9,-.26],ra:.14,rb:.13,bo:13,c:t,k:.03,sx:1.35}]),{a:[0,1.2,.215],ra:.045,bo:2,c:hex('#ee9a78'),k:.03}]);
  const g=sculpt(P,V?V.hi?V.hi<1?V.hi:.042:.062:.031,null,22);if(V&&!V.hi){g.ball([0,1.27,-.03],.235,w,2,9,[1,.85,1]);for(const s of[-1,1])g.ball([s*.085,1.215,.19],.045,hex('#10151c'),2,6,[.8,1.2,.6]);return g}// casco, occhialoni, bocca
  g.ball([0,1.31,-.005],.245,n=>n[1]<0?w:w,2,18,[1,.78,1.06]);g.tube([[-.27,1.3,.02],[-.2,1.29,.22],[0,1.285,.31],[.2,1.29,.22],[.27,1.3,.02]],[.022,.03,.034,.03,.022],6,w,2);if(V&&V.h)V.h(g,2);else{g.box([0,1.4,.215],[.055,.04,.02],t,2);g.tube([[0,1.33,-.24],[0,1.5,-.12],[0,1.512,.02],[0,1.47,.16]],[.02,.028,.028,.02],6,o,2)}
  for(const s of[-1,1]){g.ball([s*.088,1.215,.175],.07,hex('#ffffff'),2,12,[1,1.12,.7],.35);g.ball([s*.08,1.212,.222],.03,hex('#10151c'),2,8,[1,1.15,.5],.6);g.ball([s*.07,1.235,.236],.009,[1.5,1.5,1.5],2,5,[1,1,1],1)}
  g.tube([[-.05,1.115,.2],[0,1.1,.212],[.05,1.115,.2]],[.008,.016,.008],5,hex('#7a2a22'),2);if(V&&V.z)V.z(g,13);else g.box([0,.8,-.41],[.1,.09,.01],w,13);g.box([.12,.82,.2],[.05,.035,.015],w,1,M3.y(.5));return g}}}
// ---- Jeep
{const o=hex('#e8b21c'),d=hex('#20262b'),w=hex('#f6f1e4'),t=hex('#1fb7a6'),W=[[.85,1.25],[-.85,1.25],[.85,-1.2],[-.85,-1.2]];
Def.jeep={bones:[{n:'b',r:[0,.75,0]},...W.map((q,i)=>({n:'w'+i,p:0,r:[q[0],.42,q[1]]}))],legs:[],make(){const g=new Geo();g.box([0,.78,0],[.82,.2,1.85],o);g.box([0,1.05,1.15],[.78,.14,.62],o);g.box([0,1.02,1.79],[.6,.1,.05],d);for(const q of[-1,1]){g.ball([q*.58,1.02,1.8],.13,w,0,8,[1,1,.5],.7);g.box([q*.4,1.05,-.25],[.26,.08,.28],d);g.box([q*.4,1.38,-.5],[.26,.32,.07],d);g.tube([[q*.72,1,-.85],[q*.72,2.05,-.85]],[.045,.045],6,d);g.box([q*.86,.85,0],[.05,.07,1],d);g.box([q*.85,1,1.25],[.16,.05,.5],d);g.box([q*.85,1,-1.2],[.16,.05,.5],d)}g.tube([[-.72,2.05,-.85],[.72,2.05,-.85]],[.045,.045],6,d);g.box([0,1.45,.55],[.74,.26,.025],hex('#a9d4dc'),0,M3.x(-.25));g.box([0,1.15,-1.45],[.7,.2,.35],o);g.ball([0,1.2,-1.95],.38,d,0,10,[1,1,.35]);g.box([.0,1.06,1.16],[.3,.012,.4],t);g.tube([[-.4,1.2,.5],[-.4,1.38,.25]],[.03,.03],5,d);g.tube([[-.62,1.38,.24],[-.4,1.55,.3],[-.18,1.38,.24],[-.4,1.22,.18],[-.62,1.38,.24]],[.025,.025,.025,.025,.025],5,d);W.forEach((q,i)=>{g.ball([q[0],.42,q[1]],.43,n=>Math.hypot(n[1],n[2])<.3?w:d,1+i,14,[.36,1,1]);for(let k=0;k<4;k++){const a=k*1.571;g.box([q[0],.42+Math.sin(a)*.4,q[1]+Math.cos(a)*.4],[.13,.05,.05],d,1+i,M3.x(-a))}});return g}}}

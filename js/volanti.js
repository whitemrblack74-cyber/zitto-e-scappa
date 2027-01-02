// I rettili volanti ogni tanto scendono a terra: si puo' prelevare il DNA senza arpione, se non scappano.
{const up0=Flyer.prototype.up,dn0=Flyer.prototype.dn;
 Object.assign(Flyer.prototype,{
  fw_(){return this.s.w/6.2*(this.k||1)},
  dn(p){return this.vst===2?Math.hypot(p[0]-this.pos[0],p[2]-this.pos[2])-.45*this.fw_():dn0.call(this,p)},
  // solo chi ospita decide; gli altri ricevono il messaggio
  giu(L,d){this.vst=1;this.gl_=L;this.gd=d;this.aw=0;const m=dist(L,S.me.p);if(S.st==='play'&&m<95&&!this.done){toast((Save.seen[this.id]?'Un '+this.s.n:'???')+' sta atterrando! Avvicinati accucciato, da dietro.');S.segn=(S.segn||[]).filter(q=>q.k!=='volo');S.segn.push({k:'volo',b:this,t:S.t+12,n:'A terra',s:0})}},
  via(rete){if(!this.vst)return;this.vst=0;this.aw=0;this.su_=1.6;Au.voice(this,1);Au.noise(.7,500,1,.5,this.pos,'bandpass',900,1.5,13);puff(this.pos,10,[.75,.7,.5],{s:3,r:.8,u:1.2,z:.3});S.segn=(S.segn||[]).filter(q=>q.k!=='volo');if(!rete&&Net.on){const m={t:'vl',b:this.i,o:0};Net.host?Net.all(m):Net.ev(m)}},
  anger(){this.via()},
  up(dt){if(!this.vst){if(this.su_>0)this.su_-=dt;return up0.call(this,dt)}
   if(this.hk||this.hot){this.via();return up0.call(this,dt)}
   const r=this.rig,f=this.fw_(),L=this.gl_,t=S.t+this.seed;
   if(this.vst===1){const d=sub(L,this.pos),l=len(d),o=this.pos,h=Math.hypot(d[0],d[2]),v=Math.min(7.5,1.8+l*.8);this.pos=mad(o,d,Math.min(1,v*dt/Math.max(l,.05)));if(h>.6){const dy=wrap(Math.atan2(d[0],d[2])-this.yaw);this.yaw+=dy*Math.min(1,dt*2.5)}const k=clamp(1-l/9),w=Math.sin(S.t*(6+5*k)+this.seed),A=.25+.45*k;r.rot('wL',0,0,.25+w*A);r.rot('wR',0,0,-.25-w*A);r.rot('xL',0,0,-.05+Math.sin(S.t*(6+5*k)+this.seed-.8)*A);r.rot('xR',0,0,.05-Math.sin(S.t*(6+5*k)+this.seed-.8)*A);r.rot('head',.3*k,0);r.solve(this.pos,M3.mul(M3.y(this.yaw),M3.x(-.55*k+.15*(1-k))));this.p=[...this.pos];if(l<.25){this.vst=2;this.ft=0;puff(this.pos,8,[.75,.7,.5],{s:2,r:.6,u:.8,z:.25});Au.thud(.3,this.pos)}return}
   // a terra: ali chiuse, becca, si guarda attorno
   this.gd-=dt;this.ft=Math.min(1,(this.ft||0)+dt*2.2);const q=this.ft,bec=Math.sin(t*.55)>.35,hx=bec?.75+.25*Math.sin(t*5):-.15,hy=bec?0:.8*Math.sin(t*.9),al=clamp(this.aw);this.yaw+=Math.sin(t*.31)*dt*.12;this.pos=[L[0],HH(L[0],L[2])+.8*f+.02*Math.sin(t*2)*f,L[2]];this.p=[L[0],HH(L[0],L[2]),L[2]];
   r.rot('wL',0,mix(0,-.35,q),mix(.25,-1.2,q));r.rot('wR',0,mix(0,.35,q),mix(-.25,1.2,q));r.rot('xL',0,mix(0,.95,q),mix(0,2.45,q));r.rot('xR',0,mix(0,-.95,q),mix(0,-2.45,q));r.rot('head',mix(hx,-.35,al),mix(hy,0,al));r.solve(this.pos,M3.mul(M3.y(this.yaw),M3.x(-.5)));
   // si accorge di chi si avvicina: ognuno controlla per se'
   const P=S.me;if(S.st==='play'&&P.st==='ok'&&!hidden(P)){const d=Math.hypot(P.p[0]-this.p[0],P.p[2]-this.p[2]),dietro=alle(P,this),mo=Math.hypot(P.v[0],P.v[2])>.4;let e=0;if(P.jeep)e=d<32?2:0;else if(P.in.cr)e=d<(dietro?0:5.5)?.45:0;else if(P.in.run&&mo)e=d<20?1.6:0;else e=d<(dietro?5:11)?(mo?.75:.4):0;if(alBuio(P))e*=.5;this.aw=clamp(this.aw+(e?e*dt:-dt*.25),0,1.2);if(this.aw>=1){this.via();return}}
   if(this.gd<0&&(!Net.on||Net.host)&&!this.dnaP_())this.via()},
  dnaP_(){return S.can&&S.can.k==='dna'&&S.can.o===this&&S.me.in.use},
  a_terra(){return this.vst===2}});
 // di rado, uno alla volta in tutta l'isola
 window.voli=dt=>{if(S.volo!==S.world){S.volo=S.world;S.volT=rnd(90,180)}S.volT-=dt;if(S.volT>0)return;S.volT=rnd(200,360);const F=S.beasts.filter(b=>b.s.k==='fly'&&!b.mamma&&!b.hk&&!b.hot);if(F.some(b=>b.vst)||!F.length)return;const vivi_=[S.me,...Net.G.values()],P=vivi_[Math.random()*vivi_.length|0],l=S.world.free;F.sort((a,b)=>(a.done?1:0)-(b.done?1:0)||dist(a.pos,P.p)-dist(b.pos,P.p));const b=F[0];if(dist(b.pos,P.p)>150){const a=S.cy+Math.PI+rnd(-.6,.6);b.pos=[P.p[0]+Math.sin(a)*85,P.p[1]+28,P.p[2]+Math.cos(a)*85];b.p=[...b.pos];b.c=[P.p[0],0,P.p[2]]}
   for(let k=0;k<400;k++){const q=l[Math.random()*l.length|0],d=Math.hypot(q[0]-P.p[0],q[1]-P.p[2]),h=HH(q[0],q[1]);if(d<24||d>62||h<.7||h>16||Math.abs(HH(q[0]+1.5,q[1])-h)>.5||Math.abs(HH(q[0],q[1]+1.5)-h)>.5||S.beasts.some(e=>e.s.k!=='fly'&&Math.hypot(e.p[0]-q[0],e.p[2]-q[1])<9))continue;const L=[q[0],h+.8*b.fw_(),q[1]],g=rnd(22,32);b.giu(L,g);if(Net.on)Net.all({t:'vl',b:b.i,o:1,p:r3(L),d:r2(g)});return}S.volT=8}}

// La vita tra dinosauri: i carnivori cacciano, si lotta, e dove c'e' una carcassa si mangia. Decide chi ospita, gli altri vedono gli stati.
STS.push('agguato','caccia','lotta','morto');
const pesoG=b=>(b.s.k==='pack'&&b.g?b.g.filter(q=>!q.mo&&!q.bb).length:1)*kgOf(b.id,b.bb,b.k||1),libero_=b=>!b.mamma&&!b.mo&&!b.ca&&!b.lt&&!b.hk&&!b.rider&&!b.bt&&!(b.lg>0)&&!b.tir&&!b.hide_,piano=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2]);
const Ca={
 tick(dt){if(S.park||S.isl.fin){return}if(S.caW!==S.world){S.caW=S.world;S.caT=rnd(300,900)}
  // a chi guarda: la prima volta si spiega
  if(S.st==='play'&&!S.said.cac&&toastT<0){const b=S.beasts.find(b=>b.st==='caccia'&&dist(b.p,S.me.p)<65);if(b){S.said.cac=1;toast('Stanno cacciando, e non sei tu la preda. Goditi lo spettacolo da lontano.')}}
  if(S.st!=='play'||Net.on&&!Net.host)return;S.caT-=dt;if(S.caT<=0)S.caT=(Math.random()<.5&&this.giostra()||this.avvia())?rnd(900,1500):rnd(14,28);
  // due carnivori diversi sulla stessa carcassa: si litiga
  S.ccT=(S.ccT||0)-dt;if(S.ccT<0){S.ccT=1;for(const q of S.baits){if(!q.c)continue;const M=S.beasts.filter(b=>b.bt===q&&piano(b.p,q.p)<b.def.front*1.5+6&&!b.lt);for(const a of M)for(const b of M)if(a!==b&&a.id!==b.id&&a.g!==b.g&&!(a.lc>S.t)&&!(b.lc>S.t)&&!a.lt&&!b.lt)this.lotta(a,b,'fuga',pesoG(a)*rnd(.6,1.4)>pesoG(b)*rnd(.6,1.4)?a:b)}}},
 vicini(){return[S.me,...Net.G.values()].filter(p=>!['aboard','fuori'].includes(p.st))},
 avvia(id){const A=this.vicini();if(!A.length)return false;const dp=b=>Math.min(...A.map(p=>piano(p.p,b.p))),C=S.beasts.filter(b=>(b.s.k==='hunt'||b.s.k==='pack'&&(!b.g||b.g[0]===b))&&!b.bb&&!b.s.wet&&libero_(b)&&!b.pen&&b.aw<.3&&['walk','sniff','listen','search'].includes(b.st)&&dp(b)<150&&dp(b)>16&&(!id||b.id===id)),L=[];
  for(const c of C){const kc=pesoG(c);for(const p of S.beasts){if(!p.ck||p.ck==='giant'||p.s.k==='giant'||p.bb||p.spec||p.s.r>=4||p.s.wet||AQ.has(p.id)||!libero_(p)||meat(p.id))continue;const d=piano(c.p,p.p),D=dp(p),r=kgOf(p.id,0,p.k)/kc;if(d<10||d>95||D>95||r>2.4||r<.004)continue;L.push([Math.abs(d-35)+D*.5+rnd(0,40)+(r>1.2?25:0),c,p])}}
  if(!L.length)return id?false:this.chiama(A,dp);L.sort((a,b)=>a[0]-b[0]);this.manda(L[0][1],L[0][2]);return true},
 // le isole sono enormi: se nessun carnivoro e' in zona, uno lontano da tutti sbuca dal bosco vicino a una preda
 chiama(A,dp){const H=S.beasts.filter(p=>p.ck&&p.ck!=='giant'&&p.s.k!=='giant'&&!p.bb&&!p.spec&&p.s.r<4&&!p.s.wet&&!AQ.has(p.id)&&!meat(p.id)&&libero_(p)&&!p.pen&&p.st!=='dorme'&&dp(p)>16&&dp(p)<115).sort((a,b)=>dp(a)+rnd(0,50)-dp(b)-rnd(0,50)).slice(0,8);
  for(const p of H){const C=S.beasts.filter(b=>(b.s.k==='hunt'||b.s.k==='pack'&&(!b.g||b.g[0]===b))&&!b.bb&&!b.s.wet&&!b.pen&&!AQ.has(b.id)&&b.aw<.3&&['walk','sniff','listen','search'].includes(b.st)&&(b.s.k==='pack'&&b.g?b.g:[b]).every(q=>libero_(q)&&dp(q)>75)).map(c=>[c,kgOf(p.id,0,p.k)/pesoG(c)]).filter(c=>c[1]<2.2&&c[1]>.03);if(!C.length)continue;
   const c=C[Math.random()*C.length|0][0],Q=[...S.world.wood,...S.world.free].filter(q=>{const d=Math.hypot(q[0]-p.p[0],q[1]-p.p[2]);return d>32&&d<60&&HH(q[0],q[1])>.9&&A.every(o=>Math.hypot(q[0]-o.p[0],q[1]-o.p[2])>58)});if(!Q.length)continue;const q=Q[Math.random()*Q.length|0];
   (c.s.k==='pack'&&c.g?c.g:[c]).forEach((b,i)=>{const x=q[0]+(i%2?1.6:-1.6)*Math.ceil(i/2),z=q[1]+(i%3)*1.2;b.p=[x,HH(x,z),z];b.home=[...b.p];b.yaw=Math.atan2(p.p[0]-x,p.p[2]-z);b.gait.reset(b.p,b.yaw,HH);b.tg=null});this.manda(c,p);return true}
  return false},
 manda(c,p){const G=(c.s.k==='pack'&&c.g?c.g:[c]).filter(q=>!q.bb&&libero_(q)),r=kgOf(p.id,0,p.k)/pesoG(c),ok=Math.random()<(r>1.2?.5:.72);G.forEach((q,i)=>{q.ca={p,capo:c,f:0,t:0,i,ok,r};q.aw=0;q.sus=0})},
 // maschi che si misurano a testate: nessuno si fa male
 giostra(){const A=this.vicini(),L=S.beasts.filter(b=>(['charge','tail','claw'].includes(b.ck)||b.id==='pachy')&&!b.bb&&libero_(b)&&['eat','walk','look'].includes(b.st)&&A.some(p=>piano(p.p,b.p)<95&&piano(p.p,b.p)>12));for(const a of L)for(const b of L)if(a!==b&&a.id===b.id&&piano(a.p,b.p)<22){this.lotta(a,b,'pari',a);return true}return false},
 lotta(a,b,fine,vince){const L={a,b,t:0,T:fine==='pari'?rnd(7,10):rnd(8,13),nx:1.3,at:null,ak:0,fine,vince,gi:Math.random()<.5?1:-1};for(const q of[a,b]){q.lt=L;q.ca=null;q.bt=null;q.rec=0;q.aw=0;q.sus=0;q.st='lotta';q.hitd=false}Au.voice(a,1);setTimeout(()=>b.lt&&Au.voice(b,1),700);return L},
 // ---- la caccia, passo per passo
 cacciaUp(b,dt){const C=b.ca,P=S.me;C.t+=dt;b.cool=Math.max(0,(b.cool||0)-dt);
  if(C.fuga){b.st='caccia';b.tg=add(b.p,mul(nrm([b.p[0]-C.fuga[0],0,b.p[2]-C.fuga[2]]),12));b.go(dt,b.vm||b.s.v,2.6);b.step(dt,1);b.pose(dt,{});if(C.t>7){b.ca=null;b.home=[...b.p];b.tg=b.roam(10,30);b.set('walk',4)}return true}
  const p=C.p,d=piano(b.p,p.p),fine=()=>{b.ca=null;b.tg=b.pick?b.pick():b.roam(10,30);b.set(b.s.k==='hunt'?'sniff':'walk',3)};
  if(p.mo&&!(p.mo>0))return fine(),false;if(p.mo){const q=S.baits.find(q=>q.c===p);b.ca=null;if(q){b.bt=q;b.bw=0;b.bc=0}return false}
  // se ti vede da vicino, cambia idea
  if(P.st==='ok'&&S.st==='play'&&!P.safe&&piano(P.p,b.p)<13+b.s.H&&b.see(P,15)>0){b.ca=null;b.attack?b.attack(P.p):b.spot&&b.spot(P);return true}
  if(C.t>34||p.hk||p.rider||p.lt&&p.lt.a!==b&&C.f<1){fine();return false}
  let want=0;if(C.f===0){// agguato: basso e piano
   b.st='agguato';b.tg=[...p.p];want=Math.max((b.vc||1.6)*1.05,(b.vm||5)*(d>40?.5:.3));const visto=p.st==='flee'||p.aw>.8;if(d<9+b.s.H*3.2||visto&&d<45||C.t>20)for(const q of S.beasts)if(q.ca&&q.ca.p===p)q.ca.f=1;if(C.f===1&&b===C.capo){Au.voice(b,1);noise(b.p,34,{src:b})}}
  else{b.st='caccia';const pari=C.r>.5&&['charge','tail','claw'].includes(p.ck);C.pt=(C.pt||0)-dt;if(C.pt<0&&b===C.capo){C.pt=.8;C.fu=(C.fu||0)+.8;if(!pari||C.fu<1){for(const q of p.g||[p])if(libero_(q)&&!q.bb){q.fp=[...b.p];if(q.st!=='flee')Math.random()<.5&&Au.voice(q);q.set('flee',3.2)}}}
   // la preda scelta resta indietro, se e' destino
   if(C.ok&&p.st==='flee')p.len_=.8;const lat=b.s.k==='pack'&&C.i?(C.i%2?1:-1)*Math.min(3,d*.25):0,a=Math.atan2(p.p[0]-b.p[0],p.p[2]-b.p[2]);b.tg=[p.p[0]+Math.cos(a)*lat,0,p.p[2]-Math.sin(a)*lat];want=(b.vm||b.s.v)*1.06;if(pari&&C.fu>=1&&p.st!=='lotta'&&!p.lt){p.st='lotta';p.tg=[...b.p]}
   if(d<b.def.front+p.R0+.5&&C.fu>1.2){if(C.ok||pari){p.len_=0;if(C.r>.42&&!p.lt)this.lotta(b,p,C.ok?'morte':'fuga',C.ok?b:p);else if(!p.lt)this.uccidi(p,b);return true}fine();b.set(b.s.k==='hunt'?'listen':'search',3);return true}
   if(!C.ok&&C.fu>9){fine();return true}}
  b.go(dt,want,(b.s.turn||2.3)*1.25/Math.max(.9,b.q*.8));b.step(dt,clamp(b.sp/(b.vm||5)));if(b.s.H>.7)b.touch(P);const o={};this.posa(b,o,0);b.pose(dt,o);return true},
 // ---- il duello: si girano attorno, affondano, incassano
 lottaUp(b,dt){const L=b.lt,o=b===L.a?L.b:L.a,H=b.s.H;if(o.lt!==L){b.lt=null;return false}b.st='lotta';if(b===L.a){L.t+=dt;L.nx-=dt;if(L.at){L.ak+=dt/Math.max(.8,Math.sqrt(H)*.75);if(L.ak>1.25){L.at=null;L.nx=rnd(.5,1.5)}}else if(L.nx<0){L.at=Math.random()<(L.fine==='pari'?.5:L.vince===L.a?.62:.45)?L.a:L.b;L.ak=0;L.hit=0;if(Math.random()<.35)Au.growl(L.at.p,L.at.s.H)}}
  b.rec=Math.max(0,(b.rec||0)-dt);const dx=o.p[0]-b.p[0],dz=o.p[2]-b.p[2],d=Math.hypot(dx,dz)||.01,f=[dx/d,dz/d],coda=b.ck==='tail',y=Math.atan2(dx,dz)+(coda?2.5*L.gi:0),D=(b.def.front*(coda?.55:.8)+o.def.front*(o.ck==='tail'?.55:.8))*(L.at?.94:1.12),io=L.at===b,x=L.ak;let va=clamp((d-D)*1.4,-1.6,2.2)*Math.min(1.4,Math.sqrt(H))*.6,vt=(L.at?.15:.55)*Math.min(1.6,H)*L.gi;if(io)va+=x<.35?-.7*H**.5:x<.62?3.2*H**.5:-.5;if(b.rec>0)va-=2.4*b.rec*Math.sqrt(H);
  const k=Math.min(1,dt*6);b.v[0]+=((f[0]*va+f[1]*vt)-b.v[0])*k;b.v[2]+=((f[1]*va-f[0]*vt)-b.v[2])*k;const n=[b.p[0]+b.v[0]*dt,0,b.p[2]+b.v[2]*dt];if(HH(n[0],n[2])>-.4){b.p[0]=n[0];b.p[2]=n[2]}S.world.push(b.p,b.R0,b.big?0:1);b.sp=Math.hypot(b.v[0],b.v[2])*.8;const w=clamp(wrap(y-b.yaw)*3,-1.9/Math.max(.8,b.q*.7),1.9/Math.max(.8,b.q*.7));b.yaw+=w*dt;b.tn.x+=(w*.5-b.tn.x)*k;
  if(io&&!L.hit&&x>.55){L.hit=1;if(d<D*1.25){o.rec=.55;Au.bonk(o.p);Au.thud(Math.min(1.4,H*.5),o.p);puff(o.p,6,[.74,.66,.48],{r:o.R0+.4,s:1.6,z:.35+H*.1,l:1.1});if(L.fine!=='pari'&&!coda)puff(add(o.p,[0,o.s.H*.8,0]),4,[.45,.1,.08],{s:1.6,u:1.2,z:.06+.03*H,gr:7,l:.6});if(dist(b.p,S.me.p)<40)S.shake=Math.max(S.shake,.1*H*(1-dist(b.p,S.me.p)/40))}}
  b.tm=io?1+x:b.rec>0?3+b.rec:0;
  // chi passa in mezzo vola via
  const P=S.me;if(P.st==='ok'&&P.inv<0&&!P.safe&&piano(P.p,vmix(b.p,o.p,.5))<Math.min(3.5,D*.45)&&H>1){const q=nrm(sub(P.p,vmix(b.p,o.p,.5)));P.inv=2;P.knock([q[0]*9,7,q[2]*9])}
  if(b===L.a&&L.t>L.T&&!L.at){const v=L.vince,s=v===L.a?L.b:L.a;L.a.lt=L.b.lt=null;L.a.lc=L.b.lc=S.t+40;if(L.fine==='morte'&&v===L.a){this.uccidi(s,v)}else if(L.fine==='pari'){for(const q of[L.a,L.b])q.set('look',2);v.urla&&Au.voice(v,1)}else{if(s.ck){s.fp=[...v.p];s.set('flee',6)}else s.ca={fuga:[...v.p],t:0};Au.voice(v,1);if(v.ck)v.set('look',3);else v.set(v.s.k==='hunt'?'listen':'search',3)}return true}
  b.step(dt,.3);const oo={};this.posa(b,oo,b.tm);b.pose(dt,oo);return true},
 // gesti degli stati nuovi, uguali per chi ospita e per gli altri
 posa(b,o,T){const t=S.t+b.seed;if(b.st==='agguato'){o.cr=.75;o.hx=.34;o.hyw=.05*Math.sin(t);o.tail=.1*Math.sin(t*1.6)}else if(b.st==='caccia')o.jaw=.35+.2*Math.sin(t*7);else if(b.st==='lotta'){const K=b.ck;if(T>=3){const r=T-3;o.hx=-.35*r;o.rl=.28*r*Math.sin(t*15);o.pt=-.12*r;o.jaw=.5}else if(T>=1){const x=T-1;if(K==='tail'){o.tu=1;o.tail=x<.4?-.5:.75;o.jaw=.3}else if(K==='charge'){o.hx=x<.35?.5:x<.6?.62:-.35;o.pt=x<.35?.05:x<.6?.1:-.1;o.jaw=.2}else{o.hx=x<.35?-.3:.3;o.pt=x<.35?-.1:.2;o.cr=x<.35?.45:.1;o.jaw=x<.58?1:0;o.arm=.8;o.hr=x>.58?.25*Math.sin(t*22):0}}else{o.hx=K==='charge'?.42:-.05+.08*Math.sin(t*1.9);o.hyw=.14*Math.sin(t*1.4);o.jaw=K?.12:.4+.15*Math.sin(t*3);o.tail=.22*Math.sin(t*2.8);o.cr=.12;if(K==='tail')o.tu=.7}}},
 // ---- la carcassa
 uccidi(p,by){p.lt=p.ca=null;p.len_=0;p.mo=p.mo0=160;p.st='morto';p.tm=160;p.lg=9999;p.sp=0;p.v=[0,0,0];p.aw=p.sus=0;p.zc=0;Au.voice(p,1);p.cl=0;Au.thud(Math.min(1.5,p.s.H*.6),p.p);puff(p.p,10,[.74,.66,.48],{r:p.s.H*.5,s:1.8,z:.4,l:1.2});const G=by.s.k==='pack'&&by.g?by.g.filter(q=>!q.mo&&!q.bb):[by],q={p:[p.p[0],HH(p.p[0],p.p[2]),p.p[2]],n:80*G.length/biteT(by),y:0,inv:1,c:p,r:p.s.body[1][2]*(p.s.wide||1)};S.baits.push(q);p.esca=q;for(const g of G){g.ca=null;g.bt=q;g.bw=0;g.bc=0;g.ate=0}},
 // cade su un fianco, poi resta li'. Alla fine sparisce nel terreno e un altro esemplare compare lontano
 morto(b,dt){b.mo-=dt;b.st='morto';b.tm=b.mo;b.sp=0;b.v=[0,0,0];b.aw=0;this.giace(b,dt,b.mo);if(b.mo<=0)this.rinasce(b);return true},
 giace(b,dt,m){const e=160-m;b.sk=m<9?-(1-m/9)*b.s.body[1][2]*2.4:0;if(e>3.5&&m>9&&b.zc>20)return;b.zc=(b.zc||0)+(e>3?1:0);b.occhi&&b.occhi(dt,0,0);b.giu(dt,sstep(0,.7,e),.5*Math.max(0,1-e/2.2))},
 rinasce(b){const i=S.baits.indexOf(b.esca);if(i>=0)S.baits.splice(i,1);b.esca=null;const A=this.vicini(),l=S.world.free;let c=null;for(let k=0;k<200&&!c;k++){const q=l[Math.random()*l.length|0];if(A.every(p=>Math.hypot(p.p[0]-q[0],p.p[2]-q[1])>125)&&HH(q[0],q[1])>.8)c=q}c=c||[b.home[0],b.home[2]];b.mo=0;b.lg=0;b.sk=0;b.done=false;b.dnaP=0;b.p=[c[0],HH(c[0],c[1]),c[1]];b.home=[...b.p];if(b.g&&b.g.length>1){b.g.splice(b.g.indexOf(b),1);b.g=[b]}for(const q of b.rig.legs)q.on=true;b.gait.reset(b.p,b.yaw,HH);b.tg=b.roam?b.roam(4,12):null;b.set('walk',8)}};
{const b0=Beast.prototype.bait;Beast.prototype.bait=function(dt){if(this.mo>0)return Ca.morto(this,dt);if(this.st==='stun'&&(this.ca||this.lt)){this.ca=null;if(this.lt){const o=this.lt.a===this?this.lt.b:this.lt.a;o.lt=null;this.lt=null}}if(this.lt&&Ca.lottaUp(this,dt))return true;if(this.ca&&Ca.cacciaUp(this,dt))return true;if(this.st==='lotta'&&!this.lt||this.st==='caccia'||this.st==='agguato')this.set(this.ck?'look':'walk',2);return b0.call(this,dt)};
 for(const C of[Hunter,Pack,Grazer]){const h=C.prototype.hear;C.prototype.hear=function(p,r,src){if(this.mo>0||this.lt)return;if(this.ca){if(src||r<26||piano(p,this.p)>20)return;this.ca=null}return h.call(this,p,r,src)}}
 // la preda stanca corre meno
 const g0=Beast.prototype.go;Beast.prototype.go=function(dt,w,t){if(this.len_>0){if(this.st==='flee')w*=this.len_;else this.len_=0}return g0.call(this,dt,w,t)};
 const a0=Grazer.prototype.anger;Grazer.prototype.anger=function(P){if(this.mo>0||this.lt)return;return a0.call(this,P)};
 const p0=puppet;puppet=function(b,dt){const n=b.net;if(n&&n.st==='morto'){if(!(b.mo>0)){b.zc=0;b.lt=b.ca=null}b.mo=Math.max(.01,n.tm);b.lg=9999;b.st='morto';b.p[0]=n.x;b.p[2]=n.z;b.yaw=n.y;b.sp=0;b.v=[0,0,0];b.aw=0;Ca.giace(b,dt,n.tm);return}if(b.mo>0){b.mo=0;b.lg=0;b.sk=0;b.done=false;b.dnaP=0;for(const l of b.rig.legs)l.on=true;if(n){b.p=[n.x,HH(n.x,n.z),n.z];b.gait.reset(b.p,n.y,HH)}}return p0(b,dt)}}

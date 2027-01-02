// Il filmato di benvenuto: girato dal vivo con le isole e gli animali del gioco, niente file video.
// Si vede solo la prima volta; non mostra ibridi, specie segrete ne' l'ultima isola.
const Film={on:false,sc:null,t:0,
 S_:[
  {isl:0,h:9.2,d:8,pre:'Da qualche parte, in mezzo al mare…',cap:'I dinosauri sono tornati.',
   ids:['brachio','ptera','para'],fa(F,m){F.add('brachio',m[0]-5,m[1]-6,.75,1.1);F.add('brachio',m[0]+13,m[1]-17,.9,1);F.add('brachio',m[0]-2,m[1]+6,.8,1,true);F.add('para',m[0]-17,m[1]+1,.9,1.1);F.add('para',m[0]-20,m[1]-4,1,1);for(let i=0;i<3;i++)F.vola('ptera',m,20+i*7,17+i*4)},
   cam:(u,m)=>({e:[m[0]+mix(21,10,u),mix(9.5,2.6,u),m[1]+mix(20,19,u)],a:[m[0]-1,mix(5,7.6,u),m[1]-4],f:mix(.95,.85,u)})},
  {isl:1,h:17.4,d:7.5,pre:'Alcuni sono tranquilli.',cap:'Basta non farli arrabbiare.',
   ids:['trike','stego','galli'],fa(F,m){F.add('trike',m[0],m[1],1.9,.9);F.add('trike',m[0]-3,m[1]+4.5,1.8,.9,true);F.add('stego',m[0]+13,m[1]-12,1.5,.7);for(let i=0;i<5;i++)F.add('galli',m[0]-26-i*3.2,m[1]-7-(i%2)*3,1.57,7.5)},
   cam:(u,m)=>({e:[m[0]+mix(9,13.5,u),2.1,m[1]+mix(13,8,u)],a:[m[0]+mix(-1,3.5,u),1.7,m[1]-1],f:.8})},
  {isl:2,h:19.5,d:7.5,pre:'Altri… molto meno.',cap:'',nebbia:1,
   ids:['trex'],fa(F,m){const b=F.add('trex',m[0],m[1]-9,0,1.5);b.urla=2.9},
   cam:(u,m,F)=>{const b=F.b[0],k=sstep(0,.45,u);const H=b.p[1]-HH(m[0],m[1]);return{e:[m[0]+mix(5.5,4.6,k),mix(1.2,2.2,k),m[1]+mix(9.5,8.6,k)],a:[b.p[0]+.4,H+mix(2.4,3.9,k),b.p[2]+2.2],f:mix(.8,.66,k)}}},
  {isl:3,h:11.5,d:6.5,pre:'Tu sei lo stagista.',cap:'Il tuo lavoro: rubare il DNA.',
   ids:['utah','edmo'],fa(F,m){F.io(m[0]+1,m[1]+1,3.3,1.7,true);F.add('edmo',m[0]-3,m[1]-13,1.4,0);F.add('edmo',m[0]+5,m[1]-17,1.1,0);for(let i=0;i<3;i++)F.add('utah',m[0]+24+i*2.6,m[1]-25-i*2,-1.5,2.2)},
   cam:(u,m,F)=>{const p=S.me.p;return{e:[p[0]+mix(2.3,1.3,u),mix(1.5,1.9,u),p[2]+mix(4.2,3.6,u)],a:[p[0]-.6,1.15,p[2]-6],f:.85}}},
  {isl:4,seme:140,h:18.3,d:7.5,pre:'E tornare vivo.',cap:'Zitto… e scappa!',
   ids:['trex','velo'],fa(F,m){F.io(m[0],m[1]+4,0,6.6);const b=F.add('trex',m[0]-.8,m[1]-5.5,0,7.6);b.caccia=1;for(let i=0;i<2;i++){const v=F.add('velo',m[0]+3.2-i*6.4,m[1]-1.5-i*1.2,0,9);v.caccia=1}},
   cam:(u,m)=>{const p=S.me.p;return{e:[p[0]+mix(3.4,-2.6,u),mix(1.7,2.3,u),p[2]+mix(6.2,7.4,u)],a:[p[0],2.1,p[2]-4],f:.95,r:1}}},
  {isl:0,h:17.9,d:9,pre:'',fin:1,ids:['brachio','ptera'],fa(F,m){F.add('brachio',m[0]-9,m[1]-22,1.2,.8);F.add('brachio',m[0]+6,m[1]-30,1.3,.8);F.add('brachio',m[0]+1,m[1]-19,1.25,.9,true);for(let i=0;i<4;i++)F.vola('ptera',[m[0],m[1]-20],16+i*6,15+i*3)},
   cam:(u,m)=>({e:[m[0]+mix(-4,4,u),mix(2.2,5.5,u),m[1]+mix(6,9,u)],a:[m[0],mix(6,8.5,u),m[1]-22],f:.95})}],
 add(id,x,z,yaw,v,bb){const b=spawn(id,[x,HH(x,z),z],!!bb,1);b.spec=b.rig.spec=false;b.yaw=yaw;b.fv=v;b.home=[x,0,z];b.g=[b];b.fa=yaw;b.sp=v;this.b.push(b);S.rigs.push(b.rig);return b},
 vola(id,c,r,h){const b=new Flyer([c[0],0,c[1]],this.b.length,id);b.r=r;b.h=h;b.pos=[c[0]+Math.sin(b.a)*r,h,c[1]+Math.cos(b.a)*r];this.b.push(b);S.rigs.push(b.rig);return b},
 io(x,z,yaw,v,cr){const P=S.me;P.p=[x,HH(x,z),z];P.yaw=yaw;P.v=[0,0,0];P.fv=v;P.fc=!!cr;P.fy_=yaw;this.me=true;P.rig.hide=false;S.rigs.push(P.rig);P.gait&&P.gait.reset(P.p,yaw,HH)},
 up(dt){if(!this.sc)return;this.t+=dt;S.time+=dt;const P=S.me;for(const b of this.b){if(b.s.k==='fly'){b.up(dt);continue}let want=b.fv,hx=0,jaw=0,hyw=.25*Math.sin(S.t*.5+b.seed),pt=0;b.tg=b.caccia?[P.p[0]+(b.home[0]-P.p[0])*0+(b.id==='velo'?(b.home[0]>this.m[0]?3:-3):-.5),0,P.p[2]-(b.id==='trex'?3:.5)]:[b.p[0]+Math.sin(b.fa)*12,0,b.p[2]+Math.cos(b.fa)*12];
   if(b.urla!==undefined){const q=this.t-b.urla;if(q>-.5&&q<2.6){want=0;hx=q<0?.15:-.28;jaw=q<0?.1:1;hyw=q>0?.14*Math.sin(S.t*13):0;if(q>0&&!b.ur){b.ur=1;Au.voice(b,1);S.shake=1;S.rings.push({x:b.p[0],z:b.p[2],r:16,t:0,l:.8,a:-.6});puff(add(b.p,[0,2.9,3]),14,[.9,.95,.9],{s:3,u:.4,z:.16,a:.5,gr:1,l:.9})}}}
   else if(b.caccia){jaw=.5+.5*Math.sin(S.t*5+b.seed);hyw*=.3;const d=Math.hypot(b.p[0]-b.tg[0],b.p[2]-b.tg[2]);want=b.fv*clamp(.75+d*.08,.7,1.25);if(b.id==='trex'&&!b.ur&&this.t>1.2){b.ur=1;Au.voice(b,1)}}
   else if(!want){hx=(b.gz||.6)+.07*Math.sin(S.t+b.seed);jaw=.2+.2*Math.sin(S.t*6)}
   b.go(dt,want,b.caccia?2:.7);b.step(dt,clamp(want/(b.s.v||7)));b.pose(dt,{hx,hyw,jaw,pt})}
  if(this.me){const I=P.in;S.cy=P.fy_;for(const k in I)I[k]=0;I.x=Math.sin(P.fy_);I.z=Math.cos(P.fy_);I.run=P.fv>3;I.cr=P.fc;P.sta=1;P.inv=99;P.st='ok';P.up(dt)}
  const A=Math.random;if(this.sc.nebbia&&A()<dt*9)puff([this.m[0]+rnd(-16,16),HH(this.m[0],this.m[1])+rnd(.2,1.4),this.m[1]+rnd(-16,6)],1,[.5,.58,.52],{r:1,s:.3,u:.1,z:1.6,l:5,a:.16,gr:0,gw:.6});amb(dt)},
 view(dt){const c=this.sc;if(!c)return;const u=sstep(0,1,clamp(this.t/c.d))*.5+clamp(this.t/c.d)*.5,m=this.m,q=c.cam(u,m,this),g=p=>HH(p[0],p[2]),e=[...q.e],a=[...q.a];const h0=g([m[0],0,m[1]]);e[1]=Math.max(g(e)+(q.r?Math.max(.6,q.e[1]-.2):.5),(q.r?g(e):h0)+q.e[1]);a[1]+=q.r?g(S.me.p):this.me?g(S.me.p):h0;S.shake=Math.max(0,S.shake-dt*.9);const k=S.shake*S.shake*.1;e[0]+=Math.sin(S.t*47)*k;e[1]+=Math.sin(S.t*53)*k;S.eye=e;S.at=a;S.fw=nrm(sub(a,e));S.fov=q.f*(innerWidth>innerHeight?1:1.35);fill()},
 testo(t,c){const e=$('fit');e.className=c||'';e.textContent=t;void e.offsetWidth;if(t)e.classList.add('on')},
 att(ms){return new Promise(r=>{this.via_=r;setTimeout(r,ms)})},
 async scena(c,primo){const F=this;S.st='load';F.sc=null;F.nero(true);F.testo(c.pre,'pre');const t0=performance.now();await F.att(primo?700:450);if(!F.on)return;
  await setup((c.seme||77+c.isl*13)+(c.fin?5:0),c.isl,'film');F.b=[];F.me=false;F.m=[...S.world.mead];S.hour=c.h;clock(0);S.lampOn=false;S.t=S.t||0;for(const id of c.ids)model(id);await ready(c.ids);if(!F.on)return;c.fa(F,F.m);await ready(F.b.map(b=>b.id+(b.bb?'_b':'')));if(!F.on)return;S.beasts=F.b;S.hunters=[];S.packs=[];
  const r=2300-(performance.now()-t0);if(c.pre&&r>0)await F.att(r);if(!F.on)return;F.t=0;F.sc=c;S.shake=0;S.st='film';for(let i=0;i<8;i++)step(.02);F.t=0;await F.att(120);F.nero(false);F.testo('');if(c.fin){await F.att(900);if(F.on){$('fif').classList.add('on');Au.win()}}else if(c.cap){await F.att(1300);if(F.on)F.testo(c.cap,'cap')}
  while(F.on&&F.t<c.d-.45)await F.att(60);if(F.on&&!c.fin){F.nero(true);await F.att(420)}},
 nero(v){$('fin').classList.toggle('on',v)},
 // torna quando il filmato e' finito o saltato
 async vai(rivedi){if(this.on)return;this.on=true;$('film').hidden=false;$('fif').classList.remove('on');this.nero(true);this.testo('');const B=$('fib'),K=$('fis');const fine=()=>{this.on=false;this.via_&&this.via_()};K.onclick=()=>{Au.init();fine()};const tasto=e=>{if(e.code==='Escape'){e.preventDefault();fine()}else if((e.code==='Enter'||e.code==='Space')&&!B.hidden){e.preventDefault();B.click()}};addEventListener('keydown',tasto,true);
  try{for(const c of this.S_)for(const id of c.ids)model(id);Work.pump();if(!rivedi){B.hidden=false;K.hidden=true;await new Promise(r=>{B.onclick=()=>{Au.init();wide();r()}})}B.hidden=true;K.hidden=false;
   for(let i=0;i<this.S_.length&&this.on;i++)await this.scena(this.S_[i],!i);if(this.on){K.hidden=true;B.hidden=false;$('fibt').textContent='Comincia';await Promise.race([new Promise(r=>{B.onclick=()=>{Au.ui();r()}}),new Promise(r=>setTimeout(r,12000))])}}catch(e){console.error(e)}
  removeEventListener('keydown',tasto,true);this.on=false;S.st='load';this.sc=null;this.nero(true);$('fif').classList.remove('on');this.testo('');B.hidden=true;K.hidden=true;Save.intro=1;store()},
 chiudi(){$('film').hidden=true;$('fibt').textContent='Tocca per cominciare'}};
// chi gioca gia' non lo vede da solo: lo trova in Come si gioca
const filmServe=()=>!Save.intro&&Save.exp<2&&!Object.keys(Save.dex).length&&!Save.pk.an.length&&!Object.keys(Save.pk.pens).length&&!Save.vials.length;
async function filmRivedi(){if(busy||Net.on&&Net.G.size||!['title'].includes(S.st))return;busy=true;try{Au.init();onlyShow('guide');show('guide',0);await Film.vai(true);await home();Film.chiudi()}finally{busy=false}}

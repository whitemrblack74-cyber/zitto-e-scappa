// Come si muove un animale: passo, corsa, testa, coda, respiro, occhi. Vale per tutte le specie, in base a zampe, peso e velocita'.
const MUSO=b=>b.rig.at('head',[0,b.def.hy-b.s.head.h*.55,b.def.hz+b.s.head.l*.86]);
Object.assign(Beast.prototype,{
 // quanto sta correndo: 0 passo, 1 corsa piena. I giganti camminano e basta
 corre(dt){const s=this.s,v=s.v||4,x=s.k==='giant'?0:clamp((this.sp/v-.36)/.34);this.ru=(this.ru||0)+(x-(this.ru||0))*Math.min(1,dt*3.2);this.ex=clamp((this.ex||0)+(this.ru>.5?dt*.16:-dt*.07));return this.ru},
 // ritmo del passo: la falcata dipende dalla velocita' vera, cosi' i piedi non scivolano
 ritmo(dt){const g=this.gait,s=this.s,H=s.H,ru=this.corre(dt),gi=s.k==='giant',Q=this.quad,W=(gi?1.25:Q?1.55:1.85)*H,C=(Q?2.5:mix(3.5,2.55,clamp(H/3.5)))*H,pas=mix(W,C,ru),per=clamp(pas/Math.max(this.sp,H*.28+.08),mix(.3,.24,ru)*Math.max(.8,Math.sqrt(H)),(gi?2.4:1.9)*Math.max(.55,this.q));g.duty=mix(gi?.72:Q?.67:.64,Q?.44:.38,ru);g.lift=H*mix(gi?.13:.1,.2,ru);
  if(Q){const gal=!s.dig&&!gi&&s.k!=='tail',A=[.5,0,.75,.25],B=gal?[.0,.13,.5,.63]:[.5,0,.0,.5];g.f.forEach((f,i)=>{let d=(mix(0,1,ru>.55?1:0)?B[i]:A[i])-f.ph;d-=Math.round(d);f.ph=(f.ph+d*Math.min(1,dt*2.6)+1)%1})}return per},
 // mangia da una carcassa? quanto e' alta
 carc(){if((this.crT||0)<S.t){this.crT=S.t+.8;this.crH=0;if(this.cac)for(const q of S.beasts)if(q.st==='morto'&&Math.hypot(q.p[0]-this.p[0],q.p[2]-this.p[2])<this.def.front*1.3+q.def.size*.3)this.crH=q.s.body[1][2]*(q.s.wide||1)*1.25}return this.crH},
 // richiamo verso il cielo
 urla(t){if(!(this.cl>.2)){this.cl=this.cl0=t}},
 pose(dt,o={}){const r=this.rig,s=this.s,H=s.H,g=this.gait,F=g.f,n=this.nk,Q=this.q,k=1/Math.max(.55,Q),ru=this.ru||0,mv=clamp(this.sp/(H*.35+.12)),t=S.t+this.seed,qd=this.quad,gi=s.k==='giant',cac=this.cac??(this.cac=meat(this.id)),hL=s.head.l,du=g.duty;o={...o};
  // ---- gesti legati a quello che sta facendo
  const fermo=this.sp<.35&&(this.ts===undefined||this.ts==='eat');let hd=o.hd||0,chew=0;
  if(this.st==='eat'&&fermo){// bocca a terra, misurata davvero: poi strappa, alza la testa e mastica
   const low=!gi;if(low&&r.ready&&(this.gxt=(this.gxt||0)-dt)<0){this.gxt=.05;const m=MUSO(this),h=m[1]-HH(m[0],m[2]);this.gx=clamp((this.gx??.7)+clamp((h-(this.carc()||H*.02))/Math.max(.5,this.def.hy),-.3,.3)*(this.giuT?.55:0),.1,1.7)}const T=cac?3.1:gi?9:6.2,u=((t*.97)%T)/T,giu=u<(cac?.74:.62);this.giuT=giu&&low&&u>.2;const base=low?(this.gx??.7):(this.gz||.5),e=sstep(0,.14,u)*(1-sstep(cac?.7:.58,cac?.8:.72,u));
   const c=(t*(cac?1.5:1.15))%1,tir=Math.exp(-Math.pow((c-.62)/.1,2));if(e>.5){if(!qd)o.pt=(o.pt||0)+.4*e;hd-=(qd?.1:.34)*e*(gi?0:1);o.hx=base-(cac?.16:.09)*tir*(gi?.4:1);o.hyw=(o.hyw||0)*.3+.16*Math.sin(t*.55)+(cac?.2:.07)*tir*Math.sin(t*19);o.hr=(cac?.28:.1)*tir*Math.sin(t*17);o.jaw=c<.4?.4*Math.sin(c/.4*3.14):.04;if(!cac&&tir>.8&&Math.random()<dt*8&&low&&dist(this.p,S.eye)<26)puff(MUSO(this),1,[.34,.5,.2],{s:.5,u:.6,z:.05,gr:5,l:.5})}else{o.hx=mix(base,cac?-.25:base*.22-.12,1-e);o.hyw=.45*Math.sin(t*.7+1)*(1-e);chew=1-e}}
  else if(cac&&['sniff','search','listen'].includes(this.st)||this.st==='seek'&&cac){// annusa: a terra con la testa che va di qua e di la', poi alza il naso all'aria
   const low=clamp((this.def.hy-.25)/Math.max(.45,this.def.front*.72),.3,1.25),T=this.st==='seek'?2.6:4.4,u=((t*.9)%T)/T,terra=this.st==='seek'?u<.7:u<.62,e=terra?sstep(0,.16,u):1-sstep(this.st==='seek'?.7:.62,this.st==='seek'?.8:.74,u),fi=Math.max(0,Math.sin(t*11))*.05;o.hx=mix(-.3-.1*Math.sin(t*3.1),low*(this.st==='seek'?.72:.95),e)+fi*(e>.5?1:-1.4);o.hyw=mix(.55*Math.sin(t*1.1),.62*Math.sin(t*1.9+this.seed),e);o.hr=(o.hr||0)+.1*Math.sin(t*1.9);hd-=(1-e)*.22+(qd?0:.3*e);if(!qd)o.pt=(o.pt||0)+(this.st==='seek'?.16:.4)*e;o.jaw=Math.max(o.jaw||0,.05+.1*(1-e)*Math.max(0,Math.sin(t*5.5)));
   if(r.ready&&Math.random()<dt*(e>.6?5:1.5)&&dist(this.p,S.eye)<34){const m=MUSO(this);puff(m,1,e>.6?[.7,.62,.45]:[.9,.93,.95],{s:.25+H*.1,u:.25,z:.05+H*.035,a:.4,l:.55});if(Math.random()<.3)Au.noise(.3,950,2,.16,this.p)}}
  // ---- verso: testa al cielo e bocca spalancata
  let ca=0;if(this.cl>0){this.cl-=dt;const el=this.cl0-this.cl;ca=sstep(0,.28,el)*sstep(0,.4,this.cl)*(['bite','grab','charge'].includes(this.st)?0:this.st==='chase'||this.st==='flee'?.5:1);if(this.bb)ca*=.7}
  // ---- corpo
  this.p[1]=HH(this.p[0],this.p[2]);let gy=0,gf=0,gb=0;F.forEach((f,i)=>{gy+=(f.sw>=0?HH(f.p[0],f.p[2]):f.p[1])/F.length;if(qd)i<2?gf+=f.p[1]/2:gb+=f.p[1]/2});const sl=qd?clamp(Math.atan2(gb-gf,s.zf-s.zh)*.8,-.5,.5):0,lift=o.lift||0,cr=this.cr.up((o.cr||0),70*k,11,dt),fi=(g.ph+F[qd?2:0].ph)*TAU,mid=fi-du*.5*TAU,gal=qd&&!s.dig&&!gi&&s.k!=='tail'?ru:0,c2=Math.cos(2*mid);
  const bob=H*mv*(mix(.014,-.045*(1-gal),ru)*c2+gal*.05*Math.cos(fi-.1*TAU)),ty=gy-this.p[1]+this.def.bones[0].r[1]-H*(.025+.035*ru+.22*cr)+lift*H*.1,y=this.by.up(ty,80*k*k,13*k,dt)+bob+H*.006*Math.sin(t*1.5*k);
  const acc=clamp((this.sp-(this.sp_??this.sp))/Math.max(dt,.004)*.02,-.14,.14);this.sp_=this.sp;this.ac=(this.ac||0)+(acc-(this.ac||0))*Math.min(1,dt*5);
  const pt=this.pt.up((o.pt||0)+sl+this.ac+(qd?0:.1*ru)-ca*(qd?.05:.13),60*k*k,12*k,dt),pg=pt-gal*.085*Math.cos(fi-.22*TAU),w1=mv*(1-.55*ru)*(qd?.55:1),yw=-.075*Math.cos(fi)*w1,ro=.05*Math.cos(mid)*w1-this.tn.x*.06*clamp(this.sp/(s.v||4))+(o.rl||0),R=M3.mul(M3.y(this.yaw+yw),M3.mul(M3.x(pg),M3.z(ro)));
  // ---- respiro: piu' corto e affannato dopo una corsa
  const ex=this.ex||0;this.bre=(this.bre||0)+dt*(1.35+3.6*ex)*Math.min(1.9,k);const br=Math.sin(this.bre);r.sc[r.ix.chest]=1+(.008+.014*ex)*br;
  // ---- collo e testa: la testa resta ferma mentre il corpo ondeggia
  const a=this.hx.up((o.hx||0)+(qd?.1:.24)*ru-ca*(gi?.3:.62),70*k*k,12*k,dt),b=this.hy.up((o.hyw||0)*(1-.6*ca)+this.tn.x*.22+.05*Math.sin(t*.43)*Math.sin(t*.27),65*k*k,12*k,dt),z=this.hr.up((o.hr||0)+ca*.07*Math.sin(t*24),60*k*k,10*k,dt),st=pg-sl*.5,cmp=(gi?.25:.8)*(1-.5*clamp(Math.abs(o.hx||0)));
  r.rot('chest',-.012*br*(1+ex)-(qd?0:.035*c2*mv*(1-ru)),b*.08-yw*.6,-ro*.35);for(let i=0;i<n;i++)r.rot('n'+i,a*.72/n*(gi?.6+.8*i/Math.max(1,n-1):1)-st*cmp*.6/n-.006*br+(gi?.018*Math.sin(t*.9-i*.5):0)+bob/Math.max(.3,H)*.5/n,b*.68/n-yw*.4/n,z*.3/n-ro*.5/n);
  this.hdx=(this.hdx||0)+((hd-ca*(gi?.5:.62)-(qd?.05:.22)*ru)-(this.hdx||0))*Math.min(1,dt*6*Math.min(1.6,k));r.rot('head',a*.28*(gi?-1.1:1)-st*cmp*.4+this.hdx+.02*br*ex,b*.28,z*.7-ro*.2);
  const ans=cac&&ex>.3?ex*.16*(1+Math.sin(this.bre*1)):0,mas=chew?.1+.12*Math.max(0,Math.sin(t*5.2)):0;r.rot('jaw',Math.max(0,this.jaw.up(Math.max(o.jaw||0,ans,mas,ca*(.92+.1*Math.sin(t*31))),170,17,dt))*.62,chew?.05*Math.sin(t*2.6):0);
  // ---- coda: ondeggia nel passo, tesa nella corsa, e ogni pezzo segue quello prima
  const vy=(y-(this.y0_??y))/Math.max(dt,.004);this.y0_=y;this.tvy=(this.tvy||0)+(clamp(vy*.012/Math.max(.6,Q),-.03,.03)-(this.tvy||0))*Math.min(1,dt*8);let pv=-this.tn.x*.24+(o.tail||0);const amp=mix(.03+.075*mv,.045,ru)*(gi?.8:1);for(let i=0;i<5;i++){const x=this.tl[i].up(pv,(o.tail?90:44-i*4)*k*k,(7.5-i*.5)*k,dt);r.rot('t'+i,.012+.018*Math.sin(t*1.1*k-i*.6)+(i>2?-.03:0)*(1-ru)+.02*ru-(o.tu||0)*.12-st*.14-this.tvy*(1+i*.35)-ca*.05,x+amp*Math.sin(fi-i*.62-.4)+(1-mv)*(.05*Math.sin(t*.62-i*.55)+.05*Math.sin(t*.31-i*.4)*Math.sin(t*.17)),-ro*.15);pv=x*(o.tail?1.05:1)}
  // ---- braccia
  if(s.arm)for(const q of[1,-1]){const e=q>0?'L':'R',w=o.arm||0,d=(q>0?1:-1)*Math.cos(fi)*.14*mv;r.rot('a'+e,d+.05*Math.sin(t*1.7+q)-w*1.7+.28*ru,0,q*(.06+.5*w-.05*ru));r.rot('f'+e,-.12-.3*w-.5*ru*(1-w)+.06*Math.sin(t*2.3+q)+.12*Math.cos(2*fi)*mv*ru)}
  // ---- occhi: guardano, sbattono le palpebre, si stringono quando caccia
  this.occhi(dt,t,cac);
  // ---- zampe: il tallone si stacca prima del piede, le dita si aprono all'appoggio
  const yr=M3.y(this.yaw);r.legs.forEach((l,i)=>{const f=F[i];let T=[f.p[0],f.p[1]+l.h,f.p[2]];if(lift&&i<2&&qd)T=vmix(T,add(this.p,M3.v(yr,[l.x,H*.72,l.z+H*.15])),lift);l.T=T;const top=(.62+.3*ru)*mv;let q,tq;if(f.sw>=0){const w=f.sw;q=w<.3?mix(top,top*1.15,w/.3):mix(top*1.15,-.14*mv,sstep(.3,.95,w));tq=(w<.25?mix(.35,.75,w/.25):w<.75?mix(.75,-.34,sstep(.25,.75,w)):mix(-.34,0,(w-.75)/.25))*mv;this['_q'+i]=q}else{const p=this.sp>.12&&f.u!==undefined?clamp(f.u/du):0,e=sstep(.5,1,p);q=mix(-.14*mv*(1-sstep(0,.25,p)),top,e);tq=e*e*.35*mv;const w=this['_q'+i]=(this['_q'+i]||0)+(q-(this['_q'+i]||0))*Math.min(1,dt*18);q=w}
   if(l.b.length===4){l.F=yr;l.q=q;l.tq=tq}else l.F=M3.mul(yr,M3.x(f.sw>=0?Math.sin(f.sw*Math.PI)*(.45+.35*ru):0))});
  const h=M3.v(yr,[H*.035*Math.cos(mid)*w1,0,this.def.bones[0].r[2]]);r.solve([this.p[0]+h[0],this.p[1]+y,this.p[2]+h[2]],R)},
 occhi(dt,t,cac){const r=this.rig;if(r.ix.eL===undefined||r.hide)return;const P=S.me;this.bkT=(this.bkT??Math.random()*4)-dt;if(this.bkT<-.17)this.bkT=Math.random()<.18?.1:1.6+Math.random()*4.5;let bl=this.bkT<0?Math.sin(clamp(-this.bkT/.17)*3.14):0;if(this.st==='dorme'||this.mo)bl=1;const caccia=['chase','bite','charge','seek'].includes(this.st);this.sq=(this.sq||0)+(((caccia?.3:cac?.14:.05)+(this.st==='eat'?.12:0))-(this.sq||0))*Math.min(1,dt*4);bl=Math.max(bl,this.sq);
  let gx=.2*Math.sin(t*.5)*Math.sin(t*.9+2),gy=.1*Math.sin(t*.37);if(P&&r.ready&&(this.aw>.12||caccia)&&dist(P.p,this.p)<60){const i=r.ix.head,M=M3.t(r.R[i]),d=nrm(M3.v(M,sub(add(P.p,[0,1,0]),r.P[i])));gx=clamp(d[2],-.55,.55);gy=clamp(d[1],-.4,.4)}this.gzx=(this.gzx||0)+(gx-(this.gzx||0))*Math.min(1,dt*12);this.gzy=(this.gzy||0)+(gy-(this.gzy||0))*Math.min(1,dt*12);for(const q of[1,-1]){const e=q>0?'L':'R';r.rot('e'+e,0,-q*this.gzx,q*this.gzy);r.rot('l'+e,0,0,-q*1.08*bl)}}});
// un verso si vede: chi richiama alza la testa
{const v=Au.voice;Au.voice=function(b,loud){if(b&&b.urla&&b.rig&&b.s.k!=='fly')b.urla(loud?(b.s.k==='giant'?2.9:b.s.H>2?2.3:1.5):b.s.H>2?1.6:1.05);return v.call(this,b,loud)}}

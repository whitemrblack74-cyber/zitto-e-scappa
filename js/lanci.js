// Lanci con la linea ad arco, morso da cui ci si libera, fiuto dei carnivori.
S.voli_=[];
const LV={sasso:20,carne:14,uovo:12.5,amico:15},LG=k=>k==='amico'?17:16;
// cosa si lancia adesso, se si lancia qualcosa
const lanciaK=P=>P.uo?'uovo':P.cu?'amico':P.tool==='sasso'||P.tool==='carne'?P.tool:null;
// conta dove guardi: in basso cade vicino, in diagonale verso l'alto va lontano
function lancioV(P,k){const a=clamp(-S.cp+.3,-1.25,1.2),V=LV[k],c=Math.cos(a);return[Math.sin(S.cy)*c*V+P.v[0]*.3,Math.sin(a)*V,Math.cos(S.cy)*c*V+P.v[2]*.3]}
// parte dalla mano destra, cosi' la linea non resta nascosta dietro la schiena
const lancioO=(P,k)=>add(P.p,[-Math.cos(S.cy)*.42,k==='amico'?1.75:1.35,Math.sin(S.cy)*.42]);
function mirino(P,dt){const I=P.in,k=!S.zoom&&!S.drone.on&&lanciaK(P);if(!k){P.mi=0;if(I.thr)P.useTool();I.thr=false;return}
 if(I.thr){I.thr=false;P.mi=.0001}if(!P.mi)return;P.mi+=dt;
 // mentre si mira ci si gira dove si guarda
 if(P.mi>.12&&!S.pp)P.yaw+=wrap(S.cy-P.yaw)*Math.min(1,dt*12);
 if(!I.th){const v=lancioV(P,k),o=lancioO(P,k);P.mi=0;tira(P,k,o,v)}}
function tira(P,k,o,v){if(k==='sasso'){P.v0=v;P.useTool();P.v0=null;return}P.thrT=.34;
 if(k==='uovo'){Nd.chiedi('la',P.uo,{p:r3(o),v:r3(v)});Au.boing(P.p);return}
 if(k==='amico'){Net.to(P.cu,{t:'la',v:r3(v)});P.cu=0;Au.boing(P.p);Au.yelp(P.p);return}
 if(P.mT>S.t)return;if(Save.meat<1){toast('Hai finito la carne. La compri alla bottega.');return}if(S.park){toast('Nel parco ci pensano i guardiani a dare da mangiare.');return}P.mT=S.t+.22;Save.meat--;store();S.voli_.push({k,p:o,v});Au.noise(.4,700,1,.1,P.p);if(!Save.meat)P.tool='sasso'}
// pezzi di carne in volo
function voliC(dt){for(const q of S.voli_){q.v[1]-=16*dt;q.p=mad(q.p,q.v,dt);HWy=q.p[1]+.5;const h=HW(q.p[0],q.p[2]);if(q.p[1]<h+.1){q.fine=1;const p=[q.p[0],h,q.p[2]];Au.noise(.5,420,1.2,.14,p,'lowpass',160);puff(p,4,[.5,.12,.1],{s:1,z:.08,gr:6});noise(p,6,{});if(h>=-.2){Net.on&&!Net.host?Net.ev({t:'ba',p:r3(p)}):addMeat(p)}if(!S.said.ca){S.said.ca=1;toast('Sente l’odore da lontano. Con i grossi mettine tanta: un Tirannosauro finisce un pezzo in 2 secondi.')}}}S.voli_=S.voli_.filter(q=>!q.fine)}
// la linea: pallini lungo il percorso e un cerchio dove atterra
function arcoO(o){for(const q of S.voli_)o.push({m:M.carne,p:q.p,y:S.t*6,s:1.15});const P=S.me;if(!(P.mi>.12)||P.st!=='ok')return;const k=lanciaK(P);if(!k||k==='sasso'&&!P.st_n||k==='carne'&&!Save.meat)return;const v=lancioV(P,k),g=LG(k);let p=lancioO(P,k),n=0,hit=null,am=0;const W=S.world,h=1/50;for(let i=0;i<260;i++){v[1]-=g*h;p=mad(p,v,h);const y=HH(p[0],p[2]);HWy=p[1]+.3;const t=Math.max(y,HW(p[0],p[2]));if(p[1]<t){hit=[p[0],Math.max(t,-.02),p[2]];break}let mu=false;if(i>6)W.near(p[0],p[2],c=>{if(c[3]&&c[2]>.3&&p[1]<y+5&&Math.hypot(p[0]-c[0],p[2]-c[1])<c[2])mu=true});if(mu){hit=p;break}
  if(k==='uovo'||k==='amico')for(const q of Net.G.values())if(q.id!==P.cu&&dist(add(q.p,[0,1,0]),p)<1.9)am=1;if(i%4===3&&n<60){n++;o.push({m:am?M.arcv:M.arco_,p:[...p],y:0,s:clamp(dist(p,S.eye)*.27,.9,9)})}}
 if(hit){const d=dist(hit,S.eye);o.push({m:am?M.anev:M.anel,p:add(hit,[0,.06,0]),y:S.t,s:clamp(d*.075,.6,2.6)})}}
Object.assign(Items,{arco_(){const g=new Geo();g.ball([0,0,0],.055,mul(hex('#fff0b0'),2.6),0,7,[1,1,1],-.9);return g},arcv(){const g=new Geo();g.ball([0,0,0],.065,mul(hex('#58ff90'),2.4),0,7,[1,1,1],-.9);return g},anel(){return anelG('#ffd25a')},anev(){return anelG('#6dff9c')}});
function anelG(c){const g=new Geo(),P=[];for(let i=0;i<=24;i++){const a=i/24*6.283;P.push([Math.sin(a)*.62,0,Math.cos(a)*.62])}const C=mul(hex(c),2.4);g.tube(P,P.map(()=>.06),5,C,0,-.9);g.ball([0,0,0],.12,C,0,7,[1,.5,1],-.9);return g}
// ---- in bocca: premi Usa a raffica per liberarti. Piu' e' grosso, piu' e' dura
const MORSO=3.3,presaN=b=>Math.round(clamp(4+Math.pow(kgOf(b.id,b.bb,b.k||1),.285)*.92,7,18));
// se non ti liberi in tempo, i giganti possono finirti in un colpo
const letale=b=>Math.random()<clamp((kgOf(b.id,b.bb,b.k||1)-1500)/8000,0,.75);
function morso(P,dt){const b=P.by;if(!b||P.lib)return;const I=P.in,giu=I.use||I.jump;P.mn=P.mn||0;if(giu&&!P.mdn){P.mn++;Au.noise(.4,600+P.mn*45,2,.07,P.p);S.shake=Math.max(S.shake,.2)}P.mdn=giu;P.mn=Math.max(0,P.mn-dt*.9);I.jump=I.thr=false;const n=presaN(b);S.can={k:'libera',l:'LIBERATI! Premi Usa a raffica',t:9};S.holdK=clamp(P.mn/n);if(P.mn>=n){P.lib=1;S.run&&(S.run.lib=(S.run.lib||0)+1);if(Net.on&&!Net.host)Net.ev({t:'ni',k:'lib',b:b.i});else libera(b);const f=[Math.sin(b.yaw+1.6),Math.cos(b.yaw+1.6)];P.st='ok';P.inv=4;P.sta=Math.max(P.sta,.55);for(const l of P.rig.legs)l.on=true;P.knock([f[0]*7,5,f[1]*7]);P.nf=S.t+4;Au.win();toast('Ti sei liberato! Scappa!')}}
function libera(b){if(!b||b.st!=='grab')return;const v=b.vit;b.vit=null;b.lbr=1;b.set('stun',2.2);Au.growl(b.p,b.s.H);if(v&&v!==S.me){v.lk=0;v.st='ok'}}
{const g=Player.prototype.grab;Player.prototype.grab=function(q){if(this.main){this.mn=0;this.lib=0;this.mdn=this.in.use}return g.call(this,q)};
 const h=Player.prototype.hurt;Player.prototype.hurt=function(by,m){h.call(this,by);if(m&&this.main){this.hp=0;toast('Ti ha finito in un morso.')}}}
// ---- fiuto: il cespuglio inganna gli occhi, non il naso
function fiutoT(){if(!S.said.fiu){S.said.fiu=1;toast('Ti ha fiutato! Nel cespuglio non ti vedono, ma da vicino sentono l’odore. Usa la carne o l’arpione.')}}
function fiuta(b,dt){if(b.bb||b.pen||S.park||b.s.k!=='hunt'&&b.s.k!=='pack'||b.sonno)return;const P=S.me;if(P.st!=='ok'||P.safe||P.jeep||P.inv>0||S.st!=='play'||['chase','bite','grab','gloat','stun','flee','legato','tira','dorme','lotta','morto','caccia'].includes(b.st)||b.hk){b.fiu=Math.max(0,(b.fiu||0)-dt*.5);return}
 const H=b.s.H,d=b.dn(P.p),R=(2.4+H*1.15)*(H<.8?.5:1)*(1-.4*S.rain);if(d<R){b.fiu=(b.fiu||0)+dt*(b.bt&&b.st==='eat'?.045:P.in.cr?.27:.42)*(P.uo?1.5:1);if(b.fiu>.45&&!b.bt&&['walk','listen','search','look'].includes(b.st)){b.hp=[...P.p];b.tg=[...P.p];b.set(b.s.k==='hunt'?'sniff':'search',2.2)}if(b.fiu>=1){b.fiu=0;b.bt=null;b.fiT=S.t+2.6;P.sco=S.t+6;if(P===S.me&&P.main)fiutoT();else if(P.id)Net.to(P.id,{t:'ni',k:'sco',i:P.id});b.attack?b.attack(P.p):b.spot&&b.spot(P)}}else b.fiu=Math.max(0,(b.fiu||0)-dt*.22)}

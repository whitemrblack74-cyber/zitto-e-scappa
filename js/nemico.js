// Il nemico personale: un grande carnivoro che ti ha morso e da cui sei scappato si ricorda di te.
const NEMN=['Sfregio','Mezzanotte','Ghigno','Uncino','Tenaglia','Fantasma','Rasoio','Zannarotta','Il Vecchio','Boia','Spaccaossa','Brontolo'];
Save.nemN=Save.nemN||0;
const neT=n=>{n=String(n||'').replace(/[^\p{L} ]/gu,'').slice(0,14);return n||undefined};
const Nem={z:null,
 // morso preso e poi salvo: resta da tornare a casa
 preso(b){if(!S.run||S.park||b.bb||b.s.k!=='hunt'||b.mamma||S.isl.fin)return;S.run.nem={id:b.id,k:b.k||1,mio:b.nem&&b.nem.o===Save.cl.id?1:0}},
 // spedizione finita
 fine(w){const q=S.run&&S.run.nem,N=Save.nem;if(!w||S.park||['end','title'].includes(S.st))return;if(q&&!N){Save.nem={n:NEMN[Save.nemN++%NEMN.length],id:q.id,k:clamp(q.k*1.03,.9,1.15),i:S.ii,lv:1,c:0,nuovo:1};store()}else if(q&&q.mio&&N){N.lv=Math.min(6,N.lv+1);N.k=Math.min(1.2,N.k*1.03);N.c=0;N.cresce=1;store()}else if(N&&N.i===S.ii)N.visto=0},
 // torna solo ogni tanto: piu' manca, piu' e' probabile
 tocca(i){const N=Save.nem;if(!N||N.i!==i||!SP[N.id])return false;N.c=(N.c||0)+1;const ok=N.c>1&&Math.random()<.18+.14*(N.c-1);if(ok)N.c=0;store();return ok},
 dove(){const W=S.world;let c=null;for(let k=0;k<400&&!c;k++){const q=W.free[Math.random()*W.free.length|0];if(Math.hypot(q[0]-W.spawn[0],q[1]-W.spawn[2])>150&&q[2]>28&&(!SP[Save.nem?Save.nem.id:'trex'].wet||HH(q[0],q[1])<3.4))c=q}return c||W.free[0]},
 marca(b,q){b.nem=q;b.rig.cic=1;if(b.vm)b.vm=Math.min(9.3,b.vm*(1+.02*(q.lv||1)))},
 // chi ospita lo mette sull'isola
 ospita(isl){this.z=null;this.zt=3;S.nemA=0;if(!this.tocca(isl))return;const N=Save.nem,c=this.dove(),b=spawn(N.id,[c[0],HH(c[0],c[1]),c[1]],false,N.k);b.g=[b];b.home=[c[0],0,c[1]];S.beasts.push(b);this.marca(b,{n:N.n,o:Save.cl.id,w:Net.name,lv:N.lv});S.nemA=S.t+5},
 pack(){return S.beasts.map((b,i)=>b.nem?[i,b.nem.n,b.nem.o,b.nem.w,b.nem.lv]:0).filter(Boolean)},
 unpack(L){this.z=null;for(const q of Array.isArray(L)?L:[]){const b=S.beasts[q[0]];if(b)this.marca(b,{n:neT(q[1])||'Sfregio',o:String(q[2]).slice(0,20),w:String(q[3]||'').slice(0,14),lv:q[4]|0});S.nemA=S.t+5}},
 // chi arriva da ospite porta il suo
 porta(){if(Net.on&&!Net.host&&this.tocca(S.ii)){const N=Save.nem;Net.ev({t:'ni',k:'nmi',q:{n:N.n,id:N.id,k:N.k,lv:N.lv,o:Save.cl.id,w:Net.name}})}},
 ev(m){if(m.k==='lib'){if(!Net.on||Net.host)libera(S.beasts[m.b]);return}if(m.k==='nz'){if(vec(m.p))this.z={p:m.p,n:neT(m.n)||'Sfregio'};return}if(m.k==='nemx'){const b=S.beasts[m.b];if(b&&!b.nem){this.marca(b,{n:neT(m.n)||'Sfregio',o:String(m.o),w:String(m.w||'').slice(0,14),lv:m.lv|0})}this.avviso(neT(m.n),m.o,m.w);return}
  if(m.k==='nmi'&&Net.host&&m.q&&SP[m.q.id]&&SP[m.q.id].k==='hunt'&&!S.beasts.some(b=>b.nem)&&!S.isl.fin){const c=this.dove(),r=[m.q.id,r2(c[0]),r2(c[1]),0,0,-1,0,S.beasts.length,clamp(+m.q.k||1,.85,1.2)],b=Net.nasce(r,S.beasts.length);if(!b)return;b.g=[b];Net.all({t:'nb',b:r});const q={n:neT(m.q.n)||'Sfregio',o:String(m.q.o).slice(0,20),w:String(m.q.w||'').slice(0,14),lv:m.q.lv|0};this.marca(b,q);Net.all({t:'ni',k:'nemx',b:b.i,...q});this.avviso(q.n,q.o,q.w)}},
 avviso(n,o,w){Au.rare();S.shake=Math.max(S.shake,.4);toast('Attenzione: '+(n||'Sfregio')+' è in giro.'+(o===Save.cl.id?' Cerca te.':w?' Cerca '+w+'.':''))},
 tick(dt){if(S.park){if(S.time>1.6&&$('nov').classList.contains('off'))this.racconta();return}if(S.nemA&&S.t>S.nemA&&S.st==='play'){S.nemA=0;const b=S.beasts.find(b=>b.nem);if(b)this.avviso(b.nem.n,b.nem.o,b.nem.w)}if(Net.on&&!Net.host){if(S.nemW!==S.world&&S.time>7){S.nemW=S.world;this.porta()}return}this.zt=(this.zt||0)-dt;if(this.zt>0)return;this.zt=45;const b=S.beasts.find(b=>b.nem);if(!b){return}const a=rnd(TAU),r=S.world.GS*.055*Math.sqrt(Math.random()),m={k:'nz',n:b.nem.n,p:r3([b.p[0]+Math.sin(a)*r,0,b.p[2]+Math.cos(a)*r])};Nd.manda(m)},
 // riconosce il suo nemico: non si ferma a guardare, parte
 guida(b,dt){const P=S.me,q=b.nem;if(!['walk','sniff','listen','alert','seek'].includes(b.st)||P.st!=='ok')return;const mio=P.main?q.o===Save.cl.id:P.nm===q.w;if(!mio)return;b.nt=(b.nt||0)-dt;if(b.nt>0)return;b.nt=.5;const d=dist(b.p,P.p);if(b.see(P,46)>0&&d<46){b.aw=1.1;b.attack(P.p);if(!(b.ns>S.t)){b.ns=S.t+60;const s=q.n+' ti ha riconosciuto!';P.main?toast(s):Net.to(P.id,{t:'ms',s})}}else if(d<150&&b.st==='walk'&&Math.random()<.12)b.tg=[P.p[0]+rnd(-22,22),0,P.p[2]+rnd(-22,22)]},
 // gli hai preso il DNA: nel parco nascera' proprio lui
 rubato(b){if(!b.nem)return;const d=S.me.dna[S.me.dna.length-1];if(d)d.ne=b.nem.n;S.run.nemK=b.nem.n;if(b.nem.o===Save.cl.id)S.run.nemV=1;toast('Hai il DNA di '+b.nem.n+'! Portalo a casa: nel parco nascerà proprio lui.')},
 mappa(x,f,u,txt){const z=this.z;if(!z||S.park)return;const b=S.beasts.find(b=>b.nem);if(b&&b.known)return;const[a,c]=f(z.p),r=S.world.GS*.075/S.world.GS*x.canvas.width;x.beginPath();x.arc(a,c,r,0,7);x.fillStyle='#e8243c38';x.fill();x.lineWidth=2.5*u;x.setLineDash([7*u,6*u]);x.strokeStyle='#ff5a4a';x.stroke();x.setLineDash([]);txt(z.n,a,c,'#ffb0a6')},
 // la spiegazione arriva solo la prima volta che succede, di ritorno al parco
 racconta(){const N=Save.nem;if(!N||!S.park||S.visit||S.st!=='play')return;if(N.nuovo){N.nuovo=0;store();Mn.scheda({t:N.n,img:'nemico',d:'Il '+SP[N.id].n+' che ti ha morso su '+ISL[N.i].n+' si ricorderà di te. Ha una cicatrice sul muso e un nome: '+N.n+'. Ogni tanto, quando torni su quell’isola, sarà in giro a cercarti. La mappa ti dice in che zona è stato visto. Se gli scappi ancora, diventa più grosso. Se gli prendi il DNA, nel parco nascerà proprio lui.'},'Hai un nemico')}else if(N.cresce){N.cresce=0;store();toast(N.n+' ti ha perso di nuovo. La prossima volta sarà più grosso.')}}};
{const g=Player.prototype.grab;Player.prototype.grab=function(q){const a=this.st;g.call(this,q);if(this.main&&a!=='mouth'&&this.st==='mouth')Nem.preso(q)};
 const o=Player.prototype.got;Player.prototype.got=function(b){o.call(this,b);if(this.main)Nem.rubato(b)}}

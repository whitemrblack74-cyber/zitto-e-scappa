// Giocare insieme senza creare stanze. Ognuno, dove si trova, tiene aperta la sua "sessione": gli amici vedono dov'e' e lo raggiungono.
const cod=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ';return Array.from({length:4},()=>A[Math.random()*A.length|0]).join('')};
// codice della sessione di chi prende il posto di chi ospitava: tutti lo calcolano uguale
const codE=(c,i)=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ';let h=i*7919+17;for(const q of c)h=Math.imul(h^q.charCodeAt(0),16777619)>>>0;let o='';for(let k=0;k<4;k++){o+=A[h%24];h=Math.imul(h^(h>>>13),1540483477)>>>0}return o};
const Se={no:0,segue:null,
 // ---- dove sono
 luogo(){return S.visit?'v':['play','pause'].includes(S.st)?S.park?Net.on&&!Net.host?'g'+(Net.names[1]||''):'p':'i'+S.ii:'-'},
 // amici in linea: nome, luogo, codice della sessione
 amici(){return Object.entries(Am.m).filter(([i,f])=>i!==Save.cl.id&&f&&f.n&&Am.on(f)).map(([i,f])=>{let x=[];try{x=JSON.parse(f.x)}catch(e){}const l=String(x[9]||'-');return{i,n:f.n,r:/^[A-Z]{4}$/.test(f.r||'')?f.r:'',l,isl:l[0]==='i'&&ISL[+l.slice(1)]?+l.slice(1):-1,con:Net.on&&Net.code===f.r}})},
 dove(f){return f.isl>=0?'è su '+ISL[f.isl].n:f.l==='p'?'è nel suo parco':f.l[0]==='g'?'è nel parco di '+f.l.slice(1):f.l==='v'?'sta visitando un parco':'è nel menu'},
 va(f){return!!f.r&&!f.con&&(f.isl>=0||f.l==='p'||f.l[0]==='g')},
 // ---- la mia sessione si apre da sola
 apri(){if(!CLOUD||!Save.gr||Net.on||Net.tkn||busy||S.visit||!['play','pause'].includes(S.st)||performance.now()<this.no)return;this.no=performance.now()+25000;Net.create(this.cod);this.cod=null;const t=setInterval(()=>{if(Net.on){clearInterval(t);Am.beat(true)}else if(!Net.tkn)clearInterval(t)},300)},
 // cambio posto: chi resta non viene trascinato via
 cambio(){this.segue=null;S.parto=null;if(!Net.on){if(Net.tkn&&!Net.host)Net.leave(1);return}if(!Net.host)return Net.leave(1);if(!Net.comp||Net.where()==='-')return;this.congeda()},
 // chi ospitava se ne va: la sessione passa a un altro
 congeda(){const isl=!S.park&&S.ses,r=[...Net.G.values()].filter(g=>!['aboard','fuori'].includes(g.st)).map(g=>g.id).sort((a,b)=>a-b);Net.all(isl&&r.length?{t:'bye',er:r[0],c:codE(Net.code,r[0])}:{t:'bye',pk:S.park?1:0});Net.leave(1);this.no=performance.now()+1500},
 // fine spedizione: esco io, gli altri restano
 esco(){this.nomi=Net.on?Object.values(Net.names):null;if(Net.comp){if(Net.host)this.congeda();else Net.leave(1)}S.ses=null;if(Net.host)Net.last=null;setTimeout(()=>Am.beat(true),50)},
 // ospite rimasto senza chi ospitava
 addio(m){const me=Net.id,nome=Net.names[1],sg=this.segue,code=Net.code;
  if(S.park){Net.leave(1);if(sg)return this.entra(sg.c,sg.n,60);if(!S.visit)this.resto(nome);return}
  if(!['play','pause'].includes(S.st)||S.me&&S.me.st==='aboard'){Net.leave(1);return}
  if(m.er===me){toast(nome+' è tornato a casa. Voi restate qui.');Net.leave(1);this.promuovi(m.c)}else if(m.er){toast(nome+' è tornato a casa. Voi restate qui.');this.passa(m.c,30,()=>this.promuovi(codE(code,me)))}else{Net.leave(1);this.no=0}},
 // linea caduta: si riprova, poi si va avanti con chi c'e'
 orfano(){const code=Net.code,me=Net.id,L=Object.keys(Net.names).map(Number).filter(i=>i>1).sort((a,b)=>a-b),nome=Net.names[1];if(S.park){toast('Collegamento perso con '+nome+': riprovo.');this.rest=true;this.join(code,15,()=>this.resto(nome));return}
  toast('Collegamento perso: provo a rientrare.');this.passa(code,14,()=>{const k=L[0]??me;k===me?this.promuovi(codE(code,me)):this.passa(codE(code,k),25,()=>this.promuovi(codE(code,me)))})},
 resto(n){this.rest=false;if(Save.am[n]){toast(n+' è andato via. Puoi restare a visitare.');const g=()=>busy?setTimeout(g,400):visit(n);g()}else park()},
 join(c,s,no){this.ko=no;Net.join(c);Net.tryT=performance.now()+s*1000},
 // stessa isola, nuova sessione: non si ricarica niente
 passa(c,s,no){this.rest=true;this.join(c,s,()=>{this.rest=false;no()})},
 promuovi(c){if(!S.ses||S.park||!['play','pause'].includes(S.st))return;this.rest=false;for(const b of S.beasts){b.tp=null;b.net=null;b.home=b.home||[...b.p];b.tg=b.tg||[...b.home];b.fp=b.fp||[...S.me.p];if(b.st==='tira')b.st='walk';b.hk=S.me.hook&&S.me.hook.b===b;b.rider=null}Net.leave(1);this.no=performance.now()+20000;Net.create(c)},
 // true se l'ospite e' gia' sul posto giusto
 gia(m){if(!this.rest)return false;this.rest=false;if(m.t==='park')return!!S.park&&!S.visit&&false;if(!S.ses||S.park||m.seed!==S.ses.seed||m.isl!==S.ses.isl||m.B.length!==S.beasts.length)return false;S.loot=m.L.map(l=>({k:l[0],p:[l[1],l[2],l[3]],n:l[4],y:0}));return true},
 // ---- raggiungere un amico
 entra(c,n,s=45){if(busy||!S.park&&['play','pause'].includes(S.st)&&S.ii>=0){toast('Prima torna dalla spedizione.');return}const sg=this.segue;this.cambio();if(sg)this.segue=null;for(const o of['pan','mp','am','pause'])show(o,0);if(bG)bookG(false);onlyShow();show('load',1);say(.08,'Raggiungo '+n+'…');unlock();S.visit=null;S.st='load';const no=t=>{clearTimeout(this.tw);this.ko=null;if(S.st!=='load'||busy)return;show('load',0);Net.leave(1);toast(t||'Non riesco a raggiungere '+n+'.');park()};this.nx=n;this.join(c,s,()=>no());this.tw=setTimeout(()=>no(n+' non è raggiungibile adesso.'),(s+12)*1000)},
 // ---- partenza dal molo con altri nel parco: dieci secondi per salire
 parti(isl){if(Net.comp&&S.park&&!S.visit){const c=cod(),m={t:'parto',n:Net.name,isl,c,i:Net.id};S.parto={isl,c,t:10,me:true,si:new Set};Net.host?Net.all(m):Net.ev(m);onlyShow('hud');S.st='play';grab();toast('La barca parte tra 10 secondi: gli altri possono salire.');return}this.cod=null;start(isl)},
 tick(dt){const q=S.parto;if(q){if(!S.park){S.parto=null;return}q.t-=dt;if(q.me&&q.si.size>=Net.G.size&&Net.G.size)q.t=Math.min(q.t,.4);if(q.t<=0){S.parto=null;if(q.me){const m={t:'via',c:q.c};Net.host?Net.all(m):Net.ev(m);setTimeout(()=>{this.cod=q.c;this.no=0;if(Net.comp&&Net.host)this.congeda();else Net.leave(1);start(q.isl)},250)}else if(q.ok&&this.segue){const s=this.segue;setTimeout(()=>{if(this.segue===s)this.entra(s.c,s.n,60)},1500)}}}},
 // al molo del parco, se qualcuno sta partendo
 molo(){const q=S.parto;if(!q)return null;if(q.me)return{k:'w',l:'Si parte tra '+Math.ceil(q.t)+' s',t:9};return q.ok?{k:'w',l:'Sei a bordo: si parte tra '+Math.ceil(Math.max(0,q.t))+' s',t:9}:{k:'sali',l:'Sali con '+q.n+' per '+ISL[q.isl].n+' ('+Math.ceil(q.t)+')',t:.25,f:()=>{q.ok=true;this.segue={c:q.c,n:q.n};const m={t:'psi',i:Net.id,a:q.i};Net.host?Net.to(q.i,m):Net.ev({t:'fw',to:q.i,m});Au.win();toast('Sei a bordo con '+q.n+'.')}}},
 got(m,c){switch(m.t){case'parto':if(!S.park||!ISL[m.isl]||!/^[A-Z]{4}$/.test(m.c||''))return;if(Net.host&&c)Net.all(m,c.id);if(m.i===Net.id)return;S.parto={isl:m.isl,c:m.c,t:10,n:String(m.n).slice(0,14),i:m.i};Au.rare();toast(S.parto.n+' parte per '+ISL[m.isl].n+': hai 10 secondi per salire al molo.');break;
  case'psi':if(S.parto&&S.parto.me)S.parto.si.add(m.i);break;
  case'via':if(Net.host&&c)Net.all(m,c.id);if(S.parto&&!S.parto.me){const q=S.parto;S.parto=null;if(q.ok&&this.segue){const s=this.segue;setTimeout(()=>{if(this.segue===s)this.entra(s.c,s.n,60)},900)}}}},
 // ---- avvisi sugli animali rari: in chat e in diretta a chi e' in linea
 raro(b){if(!S.run||S.park||S.ii<0||!(b.spec||b.s.r>=4)||!Save.gr||!CLOUD)return;const R=S.run.rari=S.run.rari||{},k=b.id+(b.spec?'*':'');if(R[k])return;R[k]=1;const c=b.spec?'versione SPECIALE ★':'LEGGENDARIO',t0='Ho trovato '+b.s.n+', '+c,tx=t0+', '+lenT(b)+', su '+S.isl.n+'!',n=Object.values(Net.names||{});if(Am.c.some(([,q])=>q.i!==Save.cl.id&&n.includes(q.n)&&Am.now()-q.t<6e5&&q.m.startsWith(t0)))return;Am.say(tx)},
 cerca(dt){this.ct=(this.ct||0)-dt;if(this.ct>0||S.park||!S.beasts)return;this.ct=.6;for(const b of S.beasts){if(!(b.spec||b.s.r>=4)||S.run&&S.run.rari&&S.run.rari[b.id+(b.spec?'*':'')])continue;const p=b.s.k==='fly'?b.pos:b.p,d=dist(p,S.me.p);if(d>34||!b.rig.ready)continue;const q=S.gx.project(add(p,[0,b.s.H*.6,0]));if(q[2]>0&&q[0]>.05&&q[0]<.95&&q[1]>0&&q[1]<1&&S.world.los(S.eye,add(p,[0,b.s.H*.8,0])))this.raro(b)}}};
setInterval(()=>{Se.apri();if(!$('isl').classList.contains('off'))islAmici()},1500);
// ---- barche sulle isole: si chiamano, aspettano dieci secondi e ripartono
function barche(dt){const P=S.me;if(P.st==='ko'&&!Net.on&&S.st==='play')return end(false);const H=!Net.on||Net.host,A=[P,...Net.G.values()];S.docks.forEach((d,i)=>{const k=d.eng>=1?0:1-d.eng;
 if(d.eng>0&&d.eng<1&&!d.go){d.eng=Math.min(1,d.eng+dt/18);if(H){d.pg=(d.pg||0)-dt;if(d.pg<=0){d.pg=2.4;noise(d.p0,135)}}if(Math.random()<dt*14)puff(add(d.p,M3.v(M3.y(d.y),[0,.9,-2.4])),1,[.3,.32,.34],{s:.6,z:.3,gr:-1,l:1.6,a:.5});if(d.eng>=1){d.win=10;if(dist(d.p0,P.p)<160){Au.win();toast('La barca è arrivata: riparte tra 10 secondi!')}}}
 if(d.eng>=1&&!d.go){d.win=Math.max(0,(d.win??10)-dt);if(H){const ab=A.filter((p,j)=>p.st==='aboard'&&(j?p.dk===i:S.boat===d));if(ab.length&&(ab.length===A.length||d.win<=0))d.go=.01;else if(d.win<=0){d.eng=0;const t='La barca è ripartita vuota. Per andare via richiamala.';if(dist(d.p0,P.p)<200)toast(t);if(Net.comp)Net.all({t:'ms',s:t})}}}
 if(d.go>0){d.go+=dt*3.4;d.of=(d.of||0)+Math.min(9,d.go)*dt;if(Math.random()<dt*50)puff(add(d.p,M3.v(M3.y(d.y),[0,.1,2])),2,[.95,1,1],{s:1.6,z:.4,u:2,gr:3});if(d.go>8.9){const mia=P.st==='aboard'&&S.boat===d;d.go=0;d.eng=0;d.win=0;d.of=0;d.lk=S.t+2.5;if(mia&&S.st==='play')end(true)}}
 const o=d.go>0?d.of||0:k*k*70;d.p=[d.p0[0]+Math.sin(d.a)*o,-.1+.05*Math.sin(S.t*1.3+d.a),d.p0[2]+Math.cos(d.a)*o]})}
// ---- schermata delle isole: chi c'e' e dove
function islAmici(){const L=Se.amici(),h=$('ifr');if(!h)return;const key=JSON.stringify([L.map(f=>[f.n,f.l,f.r,f.con]),guest(),S.park?1:0,Object.keys(Save.am).length]);if(h.k===key)return;h.k=key;const C=[];for(const f of L)if(Se.va(f))C.push(card('Raggiungi '+f.n,Se.dove(f),'','vai da lui',false,()=>{Au.ui();Se.entra(f.r,f.n)}));if(!S.park||guest())C.push(card('Il mio parco','torna a casa','','',false,()=>{Au.ui();park()}));
 const T=Object.entries(Save.am).filter(([n,f])=>f&&f.an&&!(guest()&&owner()===n)&&!L.some(q=>q.n===n&&q.l==='p'&&Se.va(q))).sort((a,b)=>b[1].t-a[1].t).slice(0,8);for(const[n]of T)C.push(card('Parco di '+n,L.some(f=>f.n===n)?'lui adesso è altrove: vai in visita':'lui non c’è: vai in visita','','',false,()=>{Au.ui();Se.cambio();visit(n)}));h.replaceChildren(...C);$('ifh').hidden=!C.length;
 [...$('ic').children].forEach((b,i)=>{for(const e of b.querySelectorAll('.qui'))e.remove();const q=L.filter(f=>f.isl===i);if(q.length)b.append(el('strong','qui',q.map(f=>f.n).join(', ')+(q.length>1?' sono qui':' è qui')))})}
function vaiIsola(i){const q=Se.amici().filter(f=>f.isl===i&&Se.va(f));if(!q.length)return Se.parti(i);const v=[...new Map(q.map(f=>[f.r,f])).values()];pan(ISL[i].n,'C’è già '+q.map(f=>f.n).join(', ')+'.',[...v.map(f=>card('Vai da '+f.n,'entri nella sua spedizione','','',false,()=>{show('pan',0);Se.entra(f.r,f.n)})),card('Vai per conto tuo','stessa isola, ma separati','','',false,()=>{show('pan',0);Se.parti(i)})],()=>show('pan',0))}

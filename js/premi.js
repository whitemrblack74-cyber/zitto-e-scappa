// Riepilogo sulla barca: cosa ha combinato ognuno, con premi un po' scemi. Ogni giocatore conta per se' e manda i conti agli altri.
// q: 0 rumore, 1 morsi, 2 salvataggi, 3 sassi, 4 secondi nascosto, 5 voli, 6 metri, 7 cinque, 8 DNA di nascosto, 9 DNA, 10 bottino, 11 volte visto
const conti=()=>S.run&&!S.park?S.run.q=S.run.q||new Array(12).fill(0):null,conta=(i,n=1)=>{const q=conti();if(q)q[i]+=n};
{const P=Player.prototype,w=(k,f)=>{const o=P[k];P[k]=function(...a){if(!this.main)return o.apply(this,a);return f.call(this,()=>o.apply(this,a),...a)}};
 w('grab',function(o){const a=this.st;o();if(a!=='mouth'&&this.st==='mouth')conta(1)});
 w('knock',function(o){const a=this.st;o();if(a!=='tum'&&this.st==='tum')conta(5)});
 w('got',function(o){const n=this.dna.length,z=this.zt;o();if(this.dna.length>n){conta(9);if(z)conta(8)}});
 w('useTool',function(o){const n=this.st_n;o();if(this.st_n<n)conta(3)})}
function contaT(dt){const q=conti(),P=S.me;if(!q||S.st!=='play')return;q[0]+=S.meter*dt;if(P.st==='hide'||P.st==='ok'&&!P.safe&&hidden(P))q[4]+=dt;if(P.st==='ok'||P.st==='drive')q[6]+=Math.hypot(P.v[0],P.v[2])*dt;q[10]=P.bag.reduce((a,k)=>a+LT[k].v,0);
 // chi trascinavo si e' rialzato: salvato
 if(P.drag)P.sv_=P.drag;else if(P.sv_){const g=Net.G.get(P.sv_);if(!g)P.sv_=0;else if(g.st==='ok'){conta(2);P.sv_=0}}}
const contiNet=()=>{const q=!S.park&&S.run&&S.run.q;return q?q.map(Math.round):0};
// i conti degli altri restano anche quando escono
function contiDa(g,m){if(S.park||!S.run||!Array.isArray(m.rs)||m.rs.length!==12||!m.rs.every(num))return;(S.run.am=S.run.am||{})[g.nm]={q:m.rs.map(x=>clamp(x,0,1e6)),c:colG(g)}}
const plu=(n,a,b)=>n+' '+(n===1?a:b),kmT=m=>m>=1000?(m/1000).toFixed(1).replace('.',',')+' km':Math.round(m)+' metri';
// t titolo, i quale conto, k quanto serve per meritarlo, f frase
const PREMI=[
 {t:'Il più rumoroso',i:0,k:420,f:()=>'L’hanno sentito anche dal parco.'},
 {t:'Spuntino preferito',i:1,k:1,f:n=>n===1?'Assaggiato una volta. Sa di pollo.':'Assaggiato '+n+' volte. Sa di pollo.'},
 {t:'Angelo custode',i:2,k:1,f:n=>'Ha salvato '+plu(n,'amico','amici')+'. Gli dovete una pizza.'},
 {t:'Lancia di tutto',i:3,k:5,f:n=>n+' sassi tirati. Qualcuno ha anche colpito qualcosa.'},
 {t:'Vive nei cespugli',i:4,k:25,f:n=>'Nascosto per '+(n>=60?plu(Math.round(n/60),'minuto','minuti'):n+' secondi')+'. Ormai ha messo radici.'},
 {t:'Vola meglio dei volanti',i:5,k:2,f:n=>n+' voli, zero atterraggi riusciti.'},
 {t:'Gambe in spalla',i:6,k:700,f:n=>kmT(n)+' di corsa. Quasi tutti scappando.'},
 {t:'Amico di tutti',i:7,k:1,f:n=>plu(n,'cinque battuto','cinque battuti')+'. Almeno il morale è alto.'},
 {t:'Mano di velluto',i:8,k:1,f:n=>plu(n,'DNA preso','DNA presi')+' senza che se ne accorgessero.'},
 {t:'Cacciatore di DNA',i:9,k:2,f:n=>n+' campioni. Il laboratorio ringrazia.'},
 {t:'Tasche piene',i:10,k:120,f:n=>eur(n)+' di roba nello zaino. Fa tintinnio.'},
 {t:'Calamita per dinosauri',i:11,k:2,f:n=>'Visto '+n+' volte. Prova a respirare più piano.'}];
function premi(L){const val=(a,p)=>p.q[a.i]/a.k,out=[],usati=new Set,ha=new Map(L.map(p=>[p,0])),dai=(a,p)=>{usati.add(a);ha.set(p,ha.get(p)+1);out.push({a,p,n:Math.round(p.q[a.i])})},solo=L.length===1;
 // chi e' il migliore in ogni cosa, e di quanto stacca gli altri
 const M=PREMI.map(a=>{const s=L.map(p=>[val(a,p),p]).sort((x,y)=>y[0]-x[0]);return{a,p:s[0][1],v:s[0][0],g:solo?s[0][0]:s[0][0]/((s[1]?s[1][0]:0)+.5)}}).filter(m=>m.v>=1).sort((x,y)=>y.g-x.g);
 for(const m of M)if(!ha.get(m.p))dai(m.a,m.p);
 for(const p of L)if(!ha.get(p)){const c=PREMI.filter(a=>!usati.has(a)&&val(a,p)>=1).sort((a,b)=>val(b,p)-val(a,p))[0];if(c)dai(c,p);else{out.push({a:{t:p.q[6]>60?'Turista':'Ospite d’onore',f:()=>p.q[6]>60?'Ha guardato il panorama. Bello, eh?':'È venuto, ha visto, è rimasto sul molo.'},p,n:0});ha.set(p,1)}}
 const max=solo?3:clamp(L.length+2,4,8);for(const m of M)if(out.length<max&&!usati.has(m.a)&&ha.get(m.p)<(solo?3:2))dai(m.a,m.p);return out}
function riepilogo(){const q=S.run&&S.run.q||new Array(12).fill(0),am=S.run&&S.run.am||{},L=[{n:Net.name==='Stagista'?'Tu':Net.name,q:q.map(Math.round),c:mioCol(),me:1},...Object.entries(am).filter(([n])=>n!==Net.name).map(([n,a])=>({n,q:a.q,c:a.c}))];
 $('endp').replaceChildren(...premi(L).map(({a,p,n},i)=>{const d=el('div','prm');d.style.setProperty('--k',p.c);d.style.animationDelay=(.25+i*.22)+'s';d.append(el('b','',a.t),el('strong','',p.n),el('span','',a.f(n)));return d}))}

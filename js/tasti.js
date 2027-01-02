// Scritte con il tasto giusto per quello che si sta usando: PlayStation, Xbox, tastiera o telefono.
Save.tasti=Save.tasti??1;
const TK={ps:{usa:['□','pq','QUADRATO'],attr:['△','pt','TRIANGOLO'],salta:['✕','px','CROCE'],giu:['○','po','CERCHIO'],cambia:['→','','FRECCIA DESTRA'],corri:['L3','','L3'],ping:['L1','','L1'],fischia:['R3','','R3'],torcia:['↓','','FRECCIA GIÙ'],cesp:['↑','','FRECCIA SU'],mappa:['SELECT','','SELECT']},
 xb:{usa:['X','bx','X'],attr:['Y','by','Y'],salta:['A','ba','A'],giu:['B','bb_','B'],cambia:['→','','FRECCIA DESTRA'],corri:['L3','','L3'],ping:['LB','','LB'],fischia:['R3','','R3'],torcia:['↓','','FRECCIA GIÙ'],cesp:['↑','','FRECCIA SU'],mappa:['SELECT','','SELECT']},
 kb:{usa:['E','','E'],attr:['Q','','Q'],salta:['SPAZIO','','SPAZIO'],giu:['C','','C'],cambia:['R','','R'],corri:['MAIUSC','','MAIUSC'],ping:['V','','V'],fischia:['G','','G'],torcia:['L','','L'],cesp:['B','','B'],mappa:['M','','M']},
 tc:{usa:['USA','','Usa'],attr:['','','il tasto dell’attrezzo'],salta:['SALTA','','Salta'],giu:['GIÙ','','Giù']}};
const padPS=id=>/054c|sony|dualshock|dualsense|playstation|^wireless controller/i.test(id||'');
const modoT=()=>tch?'tc':GP.on&&GP.att!==false?(GP.ps?'ps':'xb'):'kb',tasto=k=>{const m=modoT();if((m==='ps'||m==='xb')&&k in PADD)return nomeB(padB(k),m);return TK[m][k]||TK.kb[k]};
// ---- tasti del controller, che si possono cambiare dalle impostazioni
Save.pad=Save.pad||{};
const PADD={usa:2,attr:3,salta:0,giu:1,cambia:15,corri:10,ping:4,fischia:11,torcia:13,cesp:12,mappa:8},PADN={usa:'Usa, prendi, preleva',attr:'Attrezzo in mano',salta:'Salta',giu:'Accucciati',cambia:'Cambia attrezzo',corri:'Corri',ping:'Segnala dove guardi',fischia:'Fischia',torcia:'Torcia',cesp:'Costume da cespuglio',mappa:'Mappa'};
const PB={ps:[['✕','px','CROCE'],['○','po','CERCHIO'],['□','pq','QUADRATO'],['△','pt','TRIANGOLO'],'L1','R1','L2','R2','SELECT','START','L3','R3',['↑','','FRECCIA SU'],['↓','','FRECCIA GIÙ'],['←','','FRECCIA SINISTRA'],['→','','FRECCIA DESTRA'],'PS','TOUCHPAD'],xb:[['A','ba','A'],['B','bb_','B'],['X','bx','X'],['Y','by','Y'],'LB','RB','LT','RT','SELECT','START','L3','R3',['↑','','FRECCIA SU'],['↓','','FRECCIA GIÙ'],['←','','FRECCIA SINISTRA'],['→','','FRECCIA DESTRA'],'HOME','TOUCHPAD']};
const padB=k=>Save.pad[k]??PADD[k],nomeB=(i,m)=>{const q=(PB[m]||PB.ps)[i]||String(i);return typeof q==='string'?[q,'',q]:q};
// tasti doppi comodi, validi solo se non li usi per altro
const padX=(k,i)=>!Object.keys(PADD).some(a=>a!==k&&padB(a)===i);
function padUI(){const m=GP.on&&!GP.ps?'xb':'ps';$('pdt').textContent=GP.cap?'Premi il tasto che vuoi per: '+PADN[GP.cap]+'. START per annullare.':GP.on?'Scegli un’azione, poi premi il tasto. START resta sempre la pausa.':'Collega il controller e premi un tasto qualsiasi per poterli cambiare.';$('pdl').replaceChildren(...Object.keys(PADD).map(k=>{const b=el('button',GP.cap===k?'on':''),[t,c]=nomeB(padB(k),m);b.append(el('span','',PADN[k]),el('kbd',c||'',GP.cap===k?'…':t));b.disabled=!GP.on;b.onclick=()=>{Au.ui();GP.cap=GP.cap===k?null:k;padUI();$('pdl').children[Object.keys(PADD).indexOf(k)].focus()};return b}))}
function padPrendi(i){const k=GP.cap;GP.cap=null;if(i!==9&&i<16){const v=padB(k);for(const a in PADD)if(a!==k&&padB(a)===i)Save.pad[a]=v;Save.pad[k]=i;store();tsK='';Au.pick()}padUI();const e=$('pdl').children[Object.keys(PADD).indexOf(k)];e&&e.focus()}
// nei messaggi "premi Usa" diventa "premi QUADRATO", "premi E"...
const conTasto=s=>tch?s:String(s).replace(/([Pp]rem(?:i|ere|ete)(?: tutti e due)?) Usa\b/g,(a,b)=>b+' '+tasto('usa')[2]);
const capT=k=>{const[t,c]=tasto(k);return el('kbd',c||'',t)};
// cosa fa adesso il tasto dell'attrezzo
function attrezzoT(P){const k=P.tool;if(P.cu){const g=Net.G.get(P.cu);return'Lancia '+(g?g.nm:'')}if(S.drone.on)return'Richiama il drone';if(S.zoom)return'Abbassa il binocolo';if(P.hook)return'Stacca la fune';return{sasso:P.st_n?'Lancia un sasso ('+P.st_n+')':'Sassi finiti',carne:'Posa la carne ('+Save.meat+')',corda:P.cor?'Lascia la corda':'Porgi la corda',bino:'Guarda col binocolo',arp:'Spara l’arpione',drone:'Fai volare il drone',son:'Spara il sonnifero'}[k]||'Usa l’attrezzo'}
function tastiL(P){const L=[],st=P.st;if(S.zoom){L.push(['usa','Segnala'],['attr','Abbassa il binocolo']);return L}if(S.drone.on){L.push(['attr','Richiama il drone']);return L}
 if(st==='su'){const g=Net.G.get(P.su);return[['salta','Scendi'+(g?' da '+g.nm:'')]]}
 if(st==='climb')return[['salta',P.cl&&P.cl.b.done?'Scivola giù':'Lasciati andare']];
 if(st==='hide')return[['usa','Esci']];if(st==='drive'||st==='pass')return[['usa','Scendi']];if(!['ok','tum'].includes(st))return L;
 if(S.tir)return[['usa','Tira a raffica!']];
 if(S.night&&!S.park&&S.chased&&S.lampOn)L.push(['torcia','Spegni la torcia: non ti vede']);
 L.push(['attr',attrezzoT(P)],['salta','Salta'],['giu',!P.g?'Tuffati':S.cT?'Alzati':'Accucciati']);if(own().length>1&&!P.cu)L.push(['cambia','Cambia attrezzo']);if(Save.own.cesp&&!P.cu)L.push(['cesp',P.bush?'Togli il cespuglio':'Fai il cespuglio']);if(Net.comp&&!S.park)L.push(['fischia',[...Net.G.values()].some(g=>S.beasts.some(b=>b.st==='chase'&&b.tp===g))?'Fischia: vengono da te!':'Fischia']);if(S.night&&!S.park&&!(S.chased&&S.lampOn))L.push(['torcia',S.lampOn?'Spegni la torcia':'Accendi la torcia']);if(GP.on&&!tch)L.push(['corri',GP.l3?'Smetti di correre':'Corri']);L.push(['ping','Segnala dove guardi'],['mappa','Mappa']);return L}
let tsT=0,tsK='';function tastiUI(dt){tsT-=dt;if(tsT>0)return;tsT=.12;const P=S.me,B=$('tasti'),m=modoT(),c=S.can;document.body.classList.toggle('gp',GP.on&&m!=='kb');
 // sul telefono sono i pulsanti stessi a dire cosa fanno
 if(m==='tc'){const g=P.cu&&Net.G.get(P.cu),t=S.zoom?'Abbassa':g?'Lancia '+g.nm:S.drone.on?'Richiama':P.tool==='sasso'?'Sasso':TOOLS[P.tool];put('bt2',t);put('bu',S.zoom?'Segnala':'Usa');put('bj',P.st==='su'?'Scendi':'Salta');put('bc',S.cT?'Su':'Giù');B.hidden=true;return}
 const L=Save.tasti&&!S.tuto?tastiL(P):[],k=m+L.join();B.hidden=!L.length||!$('card').hidden;if(k===tsK)return;tsK=k;B.replaceChildren(...L.map(([a,t],i)=>{const r=el('p',i<3?'':'pic');r.append(el('span','',t),capT(a));return r}))}
// riquadro dell'azione: tasto, cosa fa, e cosa succede tenendo premuto
function azioneUI(c){if(!c)return;put('actl',conTasto(c.l));const[t,k]=tasto('usa'),e=$('actk');if(e.textContent!==t)e.textContent=t;e.className=k||'';const s=$('act2');s.hidden=!c.l2;if(c.l2)put('act2',c.l2)}

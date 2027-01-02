// Novita' di ogni patch. La prima voce e' quella attuale: esce una volta sola, alla prima apertura.
const PATCH=[
 {n:'6.0',d:'2 gennaio 2027',t:'A caccia di uova',l:[
  ['Aggiunte nuove attività','I nidi degli epici, le uova da portare a casa e tre percorsi su ogni isola. Trovi tutto nel Manuale: segui i punti esclamativi.'],
  ['Attrezzature più utili','Jeep, drone e carne hanno compiti nuovi, e quando lanci qualcosa vedi dove cade.'],
  ['Più difficile','I carnivori ti fiutano da vicino. Se ti prendono in bocca puoi liberarti.'],
  ['Sistemato','Cacce tra dinosauri molto più rare. Chi viene lanciato contro una parete non ci sale più sopra.']]},
 {n:'5.0',d:'2 gennaio 2027',t:'Vivi davvero',l:[
  ['Dinosauri rifatti','Teste, bocche, denti, lingua, occhi con le palpebre, muscoli e pelle nuovi per tutte le specie.'],
  ['Si muovono meglio','Camminano in un modo e corrono in un altro. Respirano, sbattono gli occhi e seguono con lo sguardo.'],
  ['Ti annusano','Quando ti cercano abbassano il muso e fiutano. Per chiamare gli altri urlano verso il cielo.'],
  ['Cacce e lotte','Ogni tanto un carnivoro insegue un erbivoro. Se lo prende, si ferma a mangiarlo. Anche dalla carcassa puoi prendere il DNA.'],
  ['Al pascolo','Gli erbivori si fermano a brucare, e ogni tanto due maschi si sfidano a testate.'],
  ['Isole più belle','Colori più naturali, alberi con le foglie e un prato nuovo.']]},
 {n:'4.3',d:'2 gennaio 2027',t:'Sorprese rare',l:[
  ['Eventi più rari','Temporali, branchi in fuga e visite al molo ora capitano solo ogni tanto: in molte spedizioni non succede niente.']]},
 {n:'4.2',d:'2 gennaio 2027',t:'Mi senti?',l:[
  ['Microfono più sensibile','Prima una voce normale non veniva quasi sentita. Ora sì, e mentre parli in gioco vedi Stai parlando.'],
  ['Chi dorme si sveglia','Se alzi la voce o corri vicino a un animale che dorme, lo svegli. Finché dorme resta immobile.'],
  ['Impostazioni in gioco','C’è il tasto accanto a Pausa.'],
  ['Prova il microfono','Nelle impostazioni: parli 5 secondi, si regola sulla tua voce e ti riascolti. Da lì puoi anche cambiare microfono.']]},
 {n:'4.1',d:'2 gennaio 2027',t:'Parla piano',l:[
  ['Chat vocale','Si accende dalle impostazioni e vale per la tua compagnia. Vicini vi sentite a voce, lontani sulla stessa isola si accende da sola la radiolina. In posti diversi vi sentite normalmente.'],
  ['I dinosauri ti sentono','Se parli forte li attiri, ma solo quelli della tua isola. Nelle impostazioni c’è la barra per provare la voce.'],
  ['Microfono attivo','Sì o No, dalle impostazioni o dalla pausa: così ti muti quando vuoi.'],
  ['Suoni in 3D','Un verso lontano a sinistra lo senti piano a sinistra. Se ti giri, lo senti davanti.']]},
 {n:'4.0',d:'2 gennaio 2027',t:'L’isola si sveglia',l:[
  ['Eventi a sorpresa','Temporali che coprono i vostri passi, branchi in fuga che travolgono tutto, e qualcosa di grosso che ogni tanto sente la barca e arriva al molo.'],
  ['Impronte','Gli animali più rari lasciano tracce leggere sul terreno. Accucciati, leggile e seguile.'],
  ['Regali e scambi','Apri Amici, scegli un nome e premi Regala o scambia: DNA, uova e animali. Arrivano anche se l’altro non c’è.'],
  ['Guardaroba','Alla bottega trovi tute, cappelli e zaini. Ti vedono tutti così.'],
  ['Riepilogo sulla barca','A fine spedizione ognuno ha il suo premio. Poi si torna dritti al parco.'],
  ['Gestisci il parco','Dalla pausa o dal menu: sposta e vendi gli animali, sistema le uova e dai un nome ai recinti senza andarci.'],
  ['Tuffo','Salta e poi premi il tasto per accucciarti: ti tuffi in avanti e schivi. Costa fiato.'],
  ['Scegli i tuoi tasti','Nelle impostazioni puoi cambiare ogni tasto del controller.'],
  ['Prima persona','Nelle impostazioni puoi vedere il gioco con gli occhi dello stagista.'],
  ['Chi dorme, dorme','Di notte gli erbivori addormentati stanno fermi, e sopra il nome vedi zZz.'],
  ['Corsa con L3','Premi la levetta sinistra per correre, ripremi per smettere. Se la lasci, torni a camminare.']]},
 {n:'3.7',d:'2 gennaio 2027',t:'Chi sta atterrando?',l:[
  ['Volanti più rari','Ora un rettile volante atterra solo ogni 4-6 minuti: quando capita, non fartelo scappare.'],
  ['Punto di domanda','Se non lo hai mai avvistato, al posto del nome vedi un punto di domanda. Scoprilo col binocolo o prendendo il suo DNA.']]},
 {n:'3.6',d:'2 gennaio 2027',t:'Segnala al volo',l:[
  ['Senza binocolo','Guarda un animale o un punto e premi L1 (V sulla tastiera, Segnala sul telefono). Sugli animali dura 10 secondi e li segue, su un punto resta finché non ne metti un altro.'],
  ['Corri con L2','Sul controller la corsa è su L2 o premendo la levetta sinistra.']]},
 {n:'3.5',d:'2 gennaio 2027',t:'Giù dal cielo',l:[
  ['I volanti atterrano','Ogni tanto un rettile volante scende a terra per una ventina di secondi: il gioco te lo segnala. Avvicinati accucciato, da dietro, e preleva il DNA senza arpione. Se ti vede o ti sente vola via.'],
  ['La torcia si vede da lontano','Di notte, con la torcia accesa, i cacciatori ti vedono anche da molto lontano, se niente li copre.']]},
 {n:'3.4',d:'2 gennaio 2027',t:'Buio pesto',l:[
  ['La notte è notte','Sulle isole di notte non si vede niente senza torcia. Vedi anche quelle degli amici.'],
  ['Spegni e sparisci','La torcia ti fa vedere da lontano. Se ti inseguono, spegnila: non ti vedono più. Ma se corri ti sentono e ti vengono dietro: cammina o accucciati.']]},
 {n:'3.3',d:'2 gennaio 2027',t:'I tasti sullo schermo',l:[
  ['Te lo dice il gioco','In basso a destra vedi cosa fa ogni tasto in quel momento, con i simboli del tuo controller o le lettere della tastiera. Sul telefono cambiano i pulsanti. Si spegne dalle Impostazioni.'],
  ['Con un amico vicino','Tocco breve di Usa: batti il cinque. Tienilo premuto: lo prendi in braccio, anche se è in piedi, o gli dai un cuore se è ferito. Poi il tasto dell’attrezzo lo lancia.'],
  ['Controller','Triangolo (Y) ora usa l’attrezzo. Per cambiarlo: freccia destra o sinistra.']]},
 {n:'3.2',d:'2 gennaio 2027',t:'La voce del Parasaurolofo',l:[
  ['Via l’ultimo suono finto','Il Parasaurolofo ora fa un richiamo lungo e cupo, come un corno: è la sua cresta che risuona.']]},
 {n:'3.1',d:'2 gennaio 2027',t:'Chat sullo schermo',l:[
  ['I messaggi si vedono subito','Quando un amico scrive in chat, il messaggio compare per qualche secondo a sinistra, piccolo, anche mentre giochi. Non lo vuoi? Amici, poi Avvisi.']]},
 {n:'3.0',d:'2 gennaio 2027',t:'Recinti più chiari',l:[
  ['Conta la specie','Un esemplare più grosso del normale non chiede più un recinto più grande: il Deinonico sta sempre nel piccolo, l’Albertosauro sempre nel medio.']]},
 {n:'2.9',d:'2 gennaio 2027',t:'Meno notifiche',l:[
  ['Solo ritrovamenti importanti','L’avviso agli amici parte solo per un animale leggendario o speciale ★. Gli epici non avvisano più.']]},
 {n:'2.8',d:'2 gennaio 2027',t:'Il filmato',l:[
  ['Benvenuti','Chi entra per la prima volta vede un breve filmato con le isole e i dinosauri. Si può saltare. Per rivederlo: Come si gioca, poi Rivedi il filmato.']]},
 {n:'2.7',d:'2 gennaio 2027',t:'Laguna per tutti',l:[
  ['Sei posti in laguna','Nella laguna ora stanno sei animali: uno per ogni specie di fiume e palude. Ha anche una spiaggia e l’acqua bassa, così li vedi tutti.'],
  ['Cuccioli più veri','Niente più versetti finti: i cuccioli e gli anfibi ora usano versi di animali veri, e il Compsognato gracchia.'],
  ['Niente interruzioni in missione','Se esce una patch mentre sei su un’isola, l’aggiornamento arriva solo quando torni al parco.'],
  ['Compagnia con un link','Chi apre il link d’invito scrive il nome ed entra subito nella compagnia. Il link normale del gioco apre una partita nuova, senza compagnia.']]},
 {n:'2.6',d:'2 gennaio 2027',t:'Cornuti rifatti',l:[
  ['Triceratopo, Diabloceratopo e parenti','Testa grande, becco, collare vero e colorato, zampe con dita e una corsa più credibile. Rifatti tutti e nove, cuccioli compresi. Anche la voce è nuova: muggiti bassi e sbuffi, al posto del verso da gorilla.']]},
 {n:'2.4',d:'2 gennaio 2027',t:'Ognuno la sua voce',l:[
  ['Versi veri per tutti','Dopo i predatori tocca agli altri: volanti, becchi d’anatra, piccoletti, anfibi e cuccioli. Anche quelli con le corna e i corazzati hanno versi nuovi.']]},
 {n:'2.3',d:'2 gennaio 2027',t:'Il parco ti segue',l:[
  ['Un salvataggio per tutti i dispositivi','Dal menu premi Salvataggio, scegli un nome e un codice segreto. Mettili una volta anche sull’altro dispositivo: da lì in poi giochi sul telefono, spegni, e sul computer ritrovi tutto.'],
  ['Niente parchi persi','Il gioco salva online da solo. Se hai giocato su due dispositivi insieme, ti chiede quale parco tenere.'],
  ['Versi veri','I predatori, i colli lunghi, quelli con le corna e i raptor ora hanno versi registrati. Ogni specie suona più grave o più acuta secondo la sua taglia.']]},
 {n:'2.2',d:'2 gennaio 2027',t:'Aggiornamenti automatici',l:[
  ['Le novità escono sempre','Alla prima apertura dopo una patch il messaggio esce a tutti, anche a chi ha appena iniziato.'],
  ['Si aggiorna da solo','Se il gioco è rimasto aperto e nel frattempo esce una patch, te lo dice quando sei al parco e si aggiorna con un tocco. Il parco resta salvato.']]},
 {n:'2.1',d:'2 gennaio 2027',t:'Segnali e schede',l:[
  ['Segnali con il binocolo','Premi Usa mentre guardi. Su un animale il segnale dura 10 secondi e lo segue. Su un punto qualsiasi resta lì finché non ne metti un altro. Si vede anche sulla mappa. Sul telefono la scheda dell’animale non copre più la lente.'],
  ['Cosa stai incubando','Prima di mettere il DNA in incubatrice vedi la foto, se è carnivoro o erbivoro, che recinto gli serve, quanta fama ti dà e se hai posto.'],
  ['Bottega con le immagini','Ogni attrezzo ha il suo disegno.'],
  ['Le fughe sono per tutti','Ogni mezz’ora passata nel parco qualcuno prova a scappare. Non si può più spegnere.']]},
 {n:'2.0',d:'2 gennaio 2027',t:'Insieme, senza stanze',l:[
  ['Gioca con gli amici','Niente più stanze da creare. Alla barca vedi dove sono i tuoi amici: scegli il loro nome e li raggiungi, sull’isola o nel loro parco. A loro arriva un avviso.'],
  ['La barca si chiama','Arriva in 18 secondi, aspetta 10 secondi e riparte. Chi sale torna a casa, gli altri restano sull’isola e possono richiamarla.'],
  ['Corda tesa','Si compra alla bottega. Tenetela in due: il dinosauro che ci passa in mezzo inciampa, premete Usa a raffica e resta legato 20 secondi. I giganti invece trascinano via voi.'],
  ['Aiutatevi','Solleva un amico accucciato e lancialo. Dagli un cuore. Tira un sasso sul muso a chi lo sta mordendo. Fischia per farti inseguire al posto suo. Prelevate in due: si fa prima.'],
  ['Segnala','Con il binocolo, inquadra un animale e premi Usa: lo vedono anche gli altri.'],
  ['Animali rari','Se qualcuno trova un epico, un leggendario o uno speciale ★, lo sapete tutti, in chat e in diretta.'],
  ['Dinosauri più vivi','Girano attorno ad alberi e rocce, tengono le distanze nel branco, si scrollano, annusano, sbadigliano e ti tengono d’occhio quando sospettano.'],
  ['Di notte si dorme','Gli erbivori si sdraiano: accucciato, il prelievo è facile. Un rumore e si svegliano.'],
  ['Vibrazione','I passi dei giganti si sentono nel controller, e sui telefoni Android.']]},
 {n:'1.5',d:'1 gennaio 2027',t:'Carne, notte e inventario',l:[
  ['Esche di carne','Tengono occupati i carnivori: più sono grossi, più ne serve.'],['Inventario','Uova e DNA con la foto, e da lì li vendi. Si vendono anche i dinosauri del parco.'],['Notte buia','La torcia adesso serve.'],['L’isola che respira','Si apre con cinque stelle.']]}];
function novita(tutte){const b=$('novl'),i=PATCH.findIndex(p=>p.n===Save.patch),P=tutte?PATCH:PATCH.slice(0,clamp(i,2,4)),piu=P.length>1;$('novt').textContent=tutte?'Tutte le novità':'Cosa c’è di nuovo';b.replaceChildren(...P.flatMap(p=>[...(piu?[el('h3','','Patch '+p.n+': '+p.t),el('p','lat',p.d)]:[]),(()=>{const u=el('ul');u.append(...p.l.map(([a,c])=>{const i=el('li');i.append(el('b','',a),c);return i}));return u})()]));show('nov',1);b.scrollTop=0;$('novm').hidden=!Mn.nuove();Mn.bolli();if(GP.on)$('novx').focus()}
let novPoi=null;
function novitaPrima(poi){$('nvb').textContent='Novità '+PATCH[0].n;if(Save.patch===PATCH[0].n)return false;novPoi=poi||null;novita();return true}
function novitaInit(){$('novx').onclick=()=>{if(nuovaV){aggiorna();return}show('nov',0);Save.patch=PATCH[0].n;store();Au.init();Au.ui();const f=novPoi;novPoi=null;if(f)f()};{const g=$('pk').onclick;$('pk').onclick=e=>{if(!novitaPrima(()=>g(e)))g(e)}}$('nvb').onclick=()=>{Au.init();Au.ui();novita(true)}}

// ---- il gioco rimasto aperto si accorge da solo che e' uscita una versione nuova
const MIAV=+(/v=(\d+)/.exec((document.querySelector('script[src*="novita.js"]')||{}).src)||[])[1]||0;let nuovaV=0;
// in missione su un'isola non si disturba: se ne riparla al parco
const sulCampo=()=>!S.park&&S.ii>=0&&['play','pause','load'].includes(S.st);
function aggiorna(){store();const u=new URL(location.href);u.searchParams.set('a',nuovaV);location.replace(u)}
async function cercaV(){if(!MIAV||document.hidden)return;try{if(!nuovaV){const r=await fetch('versione.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const n=parseInt(await r.text(),10);if(!(n>MIAV))return;if(new URL(location.href).searchParams.get('a')===String(n))return;nuovaV=n}
 if(S.st==='title'){aggiorna();return}if(sulCampo()||S.esc||!S.park||!['play','pause'].includes(S.st)||!$('nov').classList.contains('off'))return;if(S.st==='play'){S.st='pause';document.exitPointerLock&&document.exitPointerLock()}$('novt').textContent='È uscita una patch nuova';$('novl').replaceChildren(el('p','','Il tuo parco è salvato. Premi e si aggiorna in pochi secondi.'));$('novm').hidden=true;$('novx').textContent='Aggiorna ora';show('nov',1)}catch(e){}}
setInterval(cercaV,90000);setInterval(()=>{if(nuovaV)cercaV()},3000);document.addEventListener('visibilitychange',()=>setTimeout(cercaV,1200));setTimeout(cercaV,15000);

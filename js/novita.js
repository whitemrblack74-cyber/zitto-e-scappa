// Novita' di ogni patch. La prima voce e' quella attuale: esce una volta sola, alla prima apertura.
const PATCH=[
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
function novita(tutte){const b=$('novl'),P=tutte?PATCH:PATCH.slice(0,1);$('novt').textContent=tutte?'Tutte le novità':'Patch '+PATCH[0].n+': '+PATCH[0].t;b.replaceChildren(...P.flatMap(p=>[...(tutte?[el('h3','','Patch '+p.n+': '+p.t),el('p','lat',p.d)]:[]),(()=>{const u=el('ul');u.append(...p.l.map(([a,c])=>{const i=el('li');i.append(el('b','',a),c);return i}));return u})()]));show('nov',1);b.scrollTop=0;if(GP.on)$('novx').focus()}
function novitaPrima(){$('nvb').textContent='Novità '+PATCH[0].n;if(Save.patch===PATCH[0].n)return;if(Save.exp<2&&!Object.keys(Save.dex).length&&!Save.pk.an.length){Save.patch=PATCH[0].n;store();return}novita()}
function novitaInit(){$('novx').onclick=()=>{show('nov',0);Save.patch=PATCH[0].n;store();Au.init();Au.ui()};$('nvb').onclick=()=>{Au.init();Au.ui();novita(true)}}

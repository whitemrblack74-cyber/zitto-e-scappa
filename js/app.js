// Invito a salvare il gioco tra le app del telefono, e a non perdere il parco nel passaggio.
const Ap={ev:null,T:3*864e5,
 app:()=>matchMedia('(display-mode: standalone),(display-mode: fullscreen) and (pointer:coarse)').matches&&!document.fullscreenElement||navigator.standalone===true,
 ios:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,
 and:/Android/i.test(navigator.userAgent),
 // pagina aperta dentro un'altra app (chat, social): da li' non si puo' salvare
 dentro:/FBAN|FBAV|Instagram|Line\/|WhatsApp|TikTok|musical_ly/i.test(navigator.userAgent),
 vuoto:()=>!Object.keys(Save.dex).length&&!Object.keys(Save.pk.pens).length&&!Save.pk.an.length,
 passi(){if(this.dentro)return['Il gioco è aperto dentro un’altra app. Cerca i tre puntini, o la bussola, e scegli Apri nel browser.','Poi torna qui: ti dico come salvarlo.'];
  if(this.ios){const c=/CriOS/.test(navigator.userAgent);return[c?'Tocca il tasto Condividi, in alto a destra vicino all’indirizzo.':'Tocca il tasto Condividi: il quadrato con la freccia in su. Se non lo vedi, tocca prima i tre puntini.','Scorri e scegli Aggiungi alla schermata Home.','Tocca Aggiungi. Da ora apri il gioco da quell’icona.']}
  if(this.and)return['Apri il menu del browser: i tre puntini in alto.','Scegli Installa app, oppure Aggiungi a schermata Home.','Conferma. Da ora apri il gioco da quell’icona.'];
  return/^((?!chrome|android|crios|edg).)*safari/i.test(navigator.userAgent)?['In alto apri il menu File.','Scegli Aggiungi al Dock.','Da ora apri il gioco da lì.']:['Cerca l’icona Installa in fondo alla barra dell’indirizzo.','Oppure apri il menu del browser e scegli Installa Zitto e Scappa.','Da ora apri il gioco dalla sua icona.']},
 mostra(){const P=$('app1'),u=Sy.M;P.replaceChildren(...this.passi().map(t=>el('li','',t)));$('appi').hidden=!this.ev;P.hidden=!!this.ev;
  $('app2').textContent=u?'Il tuo parco è già al sicuro, collegato come '+u.n+'. La prima volta che apri la nuova icona scrivi lo stesso nome e codice, e ritrovi tutto.':this.ios?'Attenzione: su iPhone la nuova icona parte da zero, il parco che hai qui non si sposta da solo. Prima crea il tuo salvataggio, con un nome e un codice segreto. Poi, dentro l’app, scrivi gli stessi e ritrovi tutto. Vale anche per giocare da un altro telefono o dal computer.':'Crea il tuo salvataggio con un nome e un codice segreto: se cambi telefono o giochi anche dal computer, scrivi gli stessi e ritrovi il parco. Senza, se cancelli i dati del browser lo perdi.';
  $('apps').hidden=!!u;show('appl',1);if(GP.on)$('appx').focus()},
 chiudi(mai){Save.appT=Date.now();if(mai)Save.app='no';store();show('appl',0);Au.ui()},
 salva(){show('appl',0);Save.appT=Date.now()-this.T+36e5;store();Au.init();Au.ui();opts('title');const a=$('sy0').previousElementSibling;a&&a.scrollIntoView();$('syn_').focus()},
 // dentro l'app appena installata: chi ha gia' giocato recupera il parco
 recupera(){Save.appR=1;store();show('appr',1)},
 giro(){if(S.st!=='title'||document.hidden||document.querySelector('.ov:not(.off),#load:not(.off),#cred:not(.off)')||!$('film').hidden||!CLOUD&&!this.prova)return;if(this.app()){if(!Save.appR&&!Sy.M&&this.vuoto())this.recupera();return}if(Save.app==='no'||Date.now()-(Save.appT||0)<this.T)return;this.mostra()},
 init(){addEventListener('beforeinstallprompt',e=>{e.preventDefault();this.ev=e;if(!$('appl').classList.contains('off'))this.mostra()});addEventListener('appinstalled',()=>{this.ev=null;Save.app='no';store();show('appl',0)});$('appx').onclick=()=>this.chiudi(0);$('appn').onclick=()=>this.chiudi(1);$('apps').onclick=()=>this.salva();$('appi').onclick=async()=>{const e=this.ev;this.ev=null;if(!e)return;e.prompt();const r=await e.userChoice.catch(()=>0);if(r&&r.outcome==='accepted')this.chiudi(1);else this.mostra()};$('aprs').onclick=()=>{show('appr',0);this.salva()};$('aprn').onclick=()=>{show('appr',0);Au.init();Au.ui()};$('tga').hidden=this.app();$('tga').onclick=()=>{Au.init();Au.ui();this.mostra()};setInterval(()=>this.giro(),900)}};

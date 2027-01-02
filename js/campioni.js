// Versi registrati, tutti liberi da diritti (CC0), da OpenGameArt: "T-Rex calls", "Bear Growls"
// "Camel Groan", "Vulture Imitation" e "Peacock Chirp" di AntumDeluge.
// Si caricano in sottofondo; finche' non ci sono, o se la rete manca, restano quelli sintetizzati.
const Campioni={N:['sbuffo1','sbuffo2','basso1','basso2','verso1','verso2','verso3','ruggito1','ruggito2','orso1','orso2','cammello1','cammello2','cammello3','avvoltoio','pavone'],b:{},on:false,
 async carica(){if(this.on||!Au.c)return;this.on=true;for(const n of this.N)try{const r=await fetch('suoni/'+n+'.mp3');if(!r.ok)continue;const a=await r.arrayBuffer();this.b[n]=await new Promise((ok,no)=>{const p=Au.c.decodeAudioData(a,ok,no);if(p&&p.catch)p.catch(no)})}catch(e){}},
 // r = velocita' e altezza insieme: un animale grosso suona piu' lento e piu' grave
 suona(n,{p,v=1,r=1,F=1,lp=0,t=0,d=0}){const q=this.b[n],A=Au;if(!q||!A.on)return false;v*=A.k;const[a,pn]=A.pos(p,F);if(a*v<.004)return true;const c=A.c,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter(),o=c.currentTime+t;s.buffer=q;s.playbackRate.value=r;
  // da lontano si sente piu' cupo
  f.type='lowpass';f.frequency.value=Math.min(lp||9e9,500+13000*Math.min(1,a*1.6));g.gain.value=a*v;s.connect(f);f.connect(g);g.connect(A.out(1,p,F,a,Math.max(.5,(d||q.duration/r)+t)));s.start(o);if(d){g.gain.setValueAtTime(a*v,o+d*.6);g.gain.linearRampToValueAtTime(.0001,o+d);s.stop(o+d+.05)}return true},
 voce(b,loud,p,v,F){const s=b.s,k=s.k,id=b.id,K=b.k||1,x=(...a)=>a[Math.random()*a.length|0],j=rnd(.95,1.05),H=s.H;
  if(k==='hunt'){const r=clamp(Math.pow(3.4/Math.max(.9,H),.5),.85,1.75)/Math.cbrt(K)*j;if(id==='deinosu'||id==='spino'||id==='bary')return this.suona(loud?x('basso1','basso2','verso1'):x('basso1','basso2'),{p,v:v*1.25,r:r*(id==='deinosu'?.62:.85),F});return this.suona(loud?x('ruggito1','ruggito2'):x('sbuffo1','sbuffo2','verso1','verso2','verso3','basso2'),{p,v:v*1.15,r,F})}
  if(k==='pack'){const r=clamp(Math.pow(1.6/Math.max(.45,H),.55),.9,2)/Math.cbrt(K);if(!this.suona(x('orso1','orso2'),{p,v:v*.85,r:r*j,F:F*.8}))return false;if(loud)this.suona(x('sbuffo1','sbuffo2'),{p,v:v*.7,r:r*1.25,F:F*.8,t:.42/r});return true}
  if(k==='giant')return this.suona(x('basso1','basso2'),{p,v:v*1.5,r:clamp(Math.pow(3.4/H,.5),.6,1)*.72/Math.cbrt(K)*j,F,lp:1500});
  // cornuti e corazzati: muggiti bassi e sbuffi, niente versi da scimmia
  if(k==='charge'||k==='tail'||k==='claw'){const r=clamp(Math.pow(1.7/Math.max(.7,H),.5),.75,1.35)/Math.cbrt(K)*j;if(!loud)return this.suona(x('sbuffo1','sbuffo2','cammello3'),{p,v:v*.9,r:r*(k==='claw'?.7:.8),F:F*.7});
   if(!this.suona(x('basso1','basso2'),{p,v:v*1.25,r:r*1.3,F:F*.8,lp:2600}))return false;this.suona(x('sbuffo1','sbuffo2'),{p,v:v*.7,r:r*.85,F:F*.7});return true}
  if(k==='fly'){const r=clamp(Math.pow(3/Math.max(.8,s.w||2),.45),.5,1.7)*j;return s.w<2?this.suona(x('pavone','avvoltoio'),{p,v:.6,r,F:2.6}):this.suona('avvoltoio',{p,v:.85,r:r*.9,F:3})}
  if(k==='alarm')return this.gracchio(p,v*.75,2.45*j,loud?6:3);
  if(id==='ittio'||id==='limno')return this.suona(x('sbuffo1','sbuffo2','basso1'),{p,v:v*.9,r:(id==='ittio'?1.7:1.25)*j/Math.cbrt(K),F:F*.7,d:1.1});
  // la cresta del Parasaurolofo suona come un corno: richiamo lungo e cupo, con il basso sotto
  if(id==='para'){const r=.6*j/Math.cbrt(K);if(!this.suona(x('cammello1','cammello2'),{p,v:v*1.15,r,F,lp:1300,d:loud?0:3.2}))return false;this.suona(x('basso1','basso2'),{p,v:v*.75,r:r*1.75,F,lp:900,t:.12,d:3.4});return true}
  if(k==='herd')return this.suona(x('cammello1','cammello2','cammello3'),{p,v:v*.9,r:clamp(Math.pow(1.9/Math.max(.4,H),.5),.72,1.6)*j/Math.cbrt(K),F:F*.7});
  return false},
 // raffica di colpetti secchi, per i piu' piccoli
 gracchio(p,v,r,n){if(!this.b.orso2)return false;for(let i=0;i<n;i++)this.suona(i%2?'orso1':'orso2',{p,v:v*(i===0?1:rnd(.6,.9)),r:r*rnd(.92,1.1)*(1+i*.02),F:1.5,t:i*.15+rnd(.03),d:.15});return true},
 // i cuccioli: gli stessi animali, piu' acuti e con richiami corti
 cucciolo(b,p){const k=b.s.k,j=rnd(.94,1.08),q=clamp(Math.pow(1.1/Math.max(.25,b.s.H||.5),.2),.85,1.25)*j;
  if(k==='alarm')return this.gracchio(p,.6,2.9*q,3);if(k==='fly')return this.suona('pavone',{p,v:.6,r:1.5*q,F:1.6,d:.7});
  const meat_=k==='hunt'||k==='pack',N=meat_?['orso2','orso1']:['cammello1','cammello3'],r=(meat_?1.95:2.05)*q,d=meat_?0:.62;if(!this.suona(N[0],{p,v:.7,r,F:1.6,d}))return false;this.suona(N[1],{p,v:.55,r:r*(meat_?1.08:1.12),F:1.6,t:meat_?.62:.85,d:meat_?0:.45});return true}};

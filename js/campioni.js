// Versi registrati, tutti liberi da diritti (CC0): "T-Rex calls" e "Bear Growls" da OpenGameArt.
// Si caricano in sottofondo; finche' non ci sono, o se la rete manca, restano quelli sintetizzati.
const Campioni={N:['sbuffo1','sbuffo2','basso1','basso2','verso1','verso2','verso3','ruggito1','ruggito2','orso1','orso2'],b:{},on:false,
 async carica(){if(this.on||!Au.c)return;this.on=true;for(const n of this.N)try{const r=await fetch('suoni/'+n+'.mp3');if(!r.ok)continue;const a=await r.arrayBuffer();this.b[n]=await new Promise((ok,no)=>{const p=Au.c.decodeAudioData(a,ok,no);if(p&&p.catch)p.catch(no)})}catch(e){}},
 // r = velocita' e altezza insieme: un animale grosso suona piu' lento e piu' grave
 suona(n,{p,v=1,r=1,F=1,lp=0,t=0}){const q=this.b[n],A=Au;if(!q||!A.on)return false;v*=A.k;const[a,pn]=A.pos(p,F);if(a*v<.004)return true;const c=A.c,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter(),o=c.currentTime+t;s.buffer=q;s.playbackRate.value=r;
  // da lontano si sente piu' cupo
  f.type='lowpass';f.frequency.value=Math.min(lp||9e9,500+13000*Math.min(1,a*1.6));g.gain.value=a*v;s.connect(f);f.connect(g);g.connect(A.out(1,pn));s.start(o);return true},
 voce(b,loud,p,v,F){const s=b.s,k=s.k,id=b.id,K=b.k||1,x=(...a)=>a[Math.random()*a.length|0],j=rnd(.95,1.05),H=s.H;
  if(k==='hunt'){const r=clamp(Math.pow(3.4/Math.max(.9,H),.5),.85,1.75)/Math.cbrt(K)*j;if(id==='deinosu'||id==='spino'||id==='bary')return this.suona(loud?x('basso1','basso2','verso1'):x('basso1','basso2'),{p,v:v*1.25,r:r*(id==='deinosu'?.62:.85),F});return this.suona(loud?x('ruggito1','ruggito2'):x('sbuffo1','sbuffo2','verso1','verso2','verso3','basso2'),{p,v:v*1.15,r,F})}
  if(k==='pack'){const r=clamp(Math.pow(1.6/Math.max(.45,H),.55),.9,2)/Math.cbrt(K);if(!this.suona(x('orso1','orso2'),{p,v:v*.85,r:r*j,F:F*.8}))return false;if(loud)this.suona(x('sbuffo1','sbuffo2'),{p,v:v*.7,r:r*1.25,F:F*.8,t:.42/r});return true}
  if(k==='giant')return this.suona(x('basso1','basso2'),{p,v:v*1.5,r:clamp(Math.pow(3.4/H,.5),.6,1)*.72/Math.cbrt(K)*j,F,lp:1500});
  if(k==='charge'||k==='tail'||k==='claw')return this.suona(loud?x('verso2','verso3','orso1'):x('orso1','orso2','sbuffo1'),{p,v:v*.95,r:clamp(Math.pow(1.6/Math.max(.7,H),.5),.7,1.3)*.85/Math.cbrt(K)*j,F:F*.7});
  return false}};

// Strada di riserva: se due reti non si parlano direttamente (4G), i messaggi passano da servizi pubblici di inoltro (MQTT).
const RV=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const TE=new TextEncoder,TD=new TextDecoder;
class Inoltro{constructor(url,sub,got,up){Object.assign(this,{url,sub,got,up,ok:false,dead:false,n:0});this.go()}
 go(){if(this.dead)return;this.ok=false;let w;try{w=this.w=new WebSocket(this.url,'mqtt')}catch(e){return this.again()}w.binaryType='arraybuffer';this.b=new Uint8Array(0);w.onopen=()=>{const id=TE.encode('zes'+Math.random().toString(36).slice(2,14));w.send(this.pk(0x10,[0,4,77,81,84,84,4,2,0,60,0,id.length,...id]))};w.onmessage=e=>{const a=new Uint8Array(e.data),c=new Uint8Array(this.b.length+a.length);c.set(this.b);c.set(a,this.b.length);this.b=c;this.read()};w.onclose=()=>{if(this.w===w)this.again()}}
 again(){this.ok=false;clearInterval(this.pg);if(!this.dead)setTimeout(()=>this.go(),Math.min(8000,1000*2**Math.min(3,this.n++)))}
 pk(h,body){const L=[];let n=body.length;do{let d=n%128;n=n/128|0;if(n)d|=128;L.push(d)}while(n);const o=new Uint8Array(1+L.length+body.length);o[0]=h;o.set(L,1);o.set(body,1+L.length);return o}
 read(){for(;;){const b=this.b;if(b.length<2)return;let n=0,i=1,m=1,d;do{if(i>=b.length)return;d=b[i++];n+=(d&127)*m;m*=128}while(d&128);if(b.length<i+n)return;const p=b.subarray(i,i+n),k=b[0]>>4;this.b=b.slice(i+n);if(k===2&&p[1]===0){const t=TE.encode(this.sub);this.w.send(this.pk(0x82,[0,1,t.length>>8,t.length&255,...t,0]));clearInterval(this.pg);this.pg=setInterval(()=>this.w.readyState===1&&this.w.send(new Uint8Array([0xc0,0])),25000)}else if(k===9){this.ok=true;this.n=0;this.up&&this.up(this)}else if(k===3){const l=p[0]<<8|p[1];try{this.got(TD.decode(p.subarray(2+l)),this)}catch(e){console.error(e)}}}}
 pub(topic,s){if(!this.ok||this.w.readyState!==1)return;const t=TE.encode(topic),m=TE.encode(s),b=new Uint8Array(2+t.length+m.length);b[0]=t.length>>8;b[1]=t.length&255;b.set(t,2);b.set(m,2+t.length);this.w.send(this.pk(0x30,b))}
 wake(){if(!this.dead&&(!this.w||this.w.readyState>1))this.go()}
 end(){this.dead=true;clearInterval(this.pg);try{this.w.close()}catch(e){}}}
// stessa forma di un canale diretto
const canale=(q,topic,wrap)=>({get readyState(){return q.ok?'open':''},get bufferedAmount(){return q.w?q.w.bufferedAmount:0},send(s){q.pub(topic,wrap?JSON.stringify({f:wrap,m:s}):s)},close(){}});
const Riserva={q:[],
 top:(c,k)=>'zitto-e-scappa/v1/'+c+'/'+k,
 ospita(code){this.stop();this.q=RV.map(u=>new Inoltro(u,this.top(code,'h'),(s,q)=>{const o=JSON.parse(s);if(!o||!/^[a-z0-9]{8,16}$/.test(o.f)||typeof o.m!=='string'||!Net.host)return;const m=JSON.parse(o.m),d='r-'+o.f;let c=Net.cs.get(d);if(!c){if(m.t!=='hi')return;const k=canale(q,this.top(code,o.f));c={dst:d,id:0,br:1,e:k,s:k};Net.cs.set(d,c)}if(m.t==='x')return Net.lost(c);Net.take(m,c)}))},
 entra(code){this.stop();const id=Math.random().toString(36).slice(2,12).padEnd(10,'0');let c=null;const hi=q=>{if(Net.on||!this.q.includes(q)||!q.ok)return;q.pub(this.top(code,'h'),JSON.stringify({f:id,m:JSON.stringify(Net.hi())}));setTimeout(()=>hi(q),2500)};this.q=RV.map(u=>new Inoltro(u,this.top(code,id),(s,q)=>{const m=JSON.parse(s);if(!c){if(Net.on||m.t!=='wel'&&m.t!=='full')return;const k=canale(q,this.top(code,'h'),id);c={dst:'riserva',id:0,br:1,e:k,s:k,q};if(m.t==='full')return Net.fail('piena');Net.via(c);for(const o of this.q)if(o!==q)o.end();this.q=[q]}if(c.q===q&&Net.hc===c)Net.take(m,c)},hi))},
 stop(){for(const q of this.q)q.end();this.q=[]},wake(){for(const q of this.q)q.wake()}};

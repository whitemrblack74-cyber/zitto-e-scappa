// Scolpisce i dinosauri in un processo a parte, cosi' il gioco non si ferma.
importScripts(...['core.js','mesh.js','creature.js','dino.js'].map(f=>f+location.search));
onmessage=e=>{const{k,id,bb}=e.data,d=defOf(bb?baby(SP[id]):SP[id]),pk=g=>({p:new Float32Array(g.p),n:new Float32Array(g.n),c:new Float32Array(g.c),b:new Uint8Array(g.b),w:new Float32Array(g.w),i:new Uint32Array(g.i)}),m=pk(d.make()),l=SP[id].k==='fly'?null:pk(d.make(1)),t=[];for(const q of[m,l])if(q)for(const a in q)t.push(q[a].buffer);postMessage({k,m,l},t)};

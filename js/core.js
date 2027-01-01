// Matematica e piccoli aiuti WebGL2. Matrici 3x3 e 4x4 per colonne.
const D2R=Math.PI/180,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sstep=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 mad=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]),
 nrm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 vmix=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)],dist=(a,b)=>len(sub(a,b));
const M3={id:()=>[1,0,0,0,1,0,0,0,1],
 x:a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,s,0,-s,c]},y:a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,1,0,s,0,c]},
 z:a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,-s,c,0,0,0,1]},
 mul:(a,b)=>{const o=Array(9);for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o},
 v:(m,v)=>[m[0]*v[0]+m[3]*v[1]+m[6]*v[2],m[1]*v[0]+m[4]*v[1]+m[7]*v[2],m[2]*v[0]+m[5]*v[1]+m[8]*v[2]],
 t:m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]],
 euler:(p,y,r)=>M3.mul(M3.y(y),M3.mul(M3.x(p),M3.z(r))),
 // telaio ortonormale: x=dir, piano definito da b
 frame:(d,b)=>{const x=nrm(d);let z=cross(x,b);if(len(z)<1e-4)z=cross(x,[.01,1,.02]);z=nrm(z);const y=cross(z,x);return[...x,...y,...z]},
 blend:(a,b,t)=>{const x=nrm([mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]),y0=[mix(a[3],b[3],t),mix(a[4],b[4],t),mix(a[5],b[5],t)],z=nrm(cross(x,y0));return[...x,...cross(z,x),...z]}};
const M4={mul:(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 persp:(f,asp,n,fr)=>{const t=1/Math.tan(f/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0])},
 ortho:(r,n,f)=>new Float32Array([1/r,0,0,0,0,1/r,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]),
 look:(e,t,u=[0,1,0])=>{const z=nrm(sub(e,t)),x=nrm(cross(u,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])},
 inv:m=>{const a=m,o=new Float32Array(16),s=[a[0]*a[5]-a[1]*a[4],a[0]*a[6]-a[2]*a[4],a[0]*a[7]-a[3]*a[4],a[1]*a[6]-a[2]*a[5],a[1]*a[7]-a[3]*a[5],a[2]*a[7]-a[3]*a[6]],
  c=[a[8]*a[13]-a[9]*a[12],a[8]*a[14]-a[10]*a[12],a[8]*a[15]-a[11]*a[12],a[9]*a[14]-a[10]*a[13],a[9]*a[15]-a[11]*a[13],a[10]*a[15]-a[11]*a[14]],
  d=1/(s[0]*c[5]-s[1]*c[4]+s[2]*c[3]+s[3]*c[2]-s[4]*c[1]+s[5]*c[0]);
  o[0]=(a[5]*c[5]-a[6]*c[4]+a[7]*c[3])*d;o[1]=(-a[1]*c[5]+a[2]*c[4]-a[3]*c[3])*d;o[2]=(a[13]*s[5]-a[14]*s[4]+a[15]*s[3])*d;o[3]=(-a[9]*s[5]+a[10]*s[4]-a[11]*s[3])*d;
  o[4]=(-a[4]*c[5]+a[6]*c[2]-a[7]*c[1])*d;o[5]=(a[0]*c[5]-a[2]*c[2]+a[3]*c[1])*d;o[6]=(-a[12]*s[5]+a[14]*s[2]-a[15]*s[1])*d;o[7]=(a[8]*s[5]-a[10]*s[2]+a[11]*s[1])*d;
  o[8]=(a[4]*c[4]-a[5]*c[2]+a[7]*c[0])*d;o[9]=(-a[0]*c[4]+a[1]*c[2]-a[3]*c[0])*d;o[10]=(a[12]*s[4]-a[13]*s[2]+a[15]*s[0])*d;o[11]=(-a[8]*s[4]+a[9]*s[2]-a[11]*s[0])*d;
  o[12]=(-a[4]*c[3]+a[5]*c[1]-a[6]*c[0])*d;o[13]=(a[0]*c[3]-a[1]*c[1]+a[2]*c[0])*d;o[14]=(-a[12]*s[3]+a[13]*s[1]-a[14]*s[0])*d;o[15]=(a[8]*s[3]-a[9]*s[1]+a[10]*s[0])*d;return o}};
const MIRROR=new Float32Array([1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1]);

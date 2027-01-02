// Motore leggero: una passata di ombre, una di colore, niente effetti pesanti.
const V300='#version 300 es\nprecision highp float;precision highp int;\n';
const GL_COM=`uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uHaze,uCam;uniform float uNight;uniform float uT,uFd;
vec3 fogIt(vec3 c,vec3 p){vec3 v=p-uCam;float d=length(v);v/=d;float f=1.-exp(-pow(d*uFd,1.6));f*=mix(1.,.55,clamp(v.y*3.,0.,1.));vec3 fc=mix(uFog,uHaze,pow(max(dot(v,uSun),0.),5.));return mix(c,fc,f);}
vec3 tone(vec3 c){c*=1.05;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
const VS=`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;
#ifdef INST
layout(location=3)in vec4 iP;layout(location=4)in vec2 iR;uniform vec4 uPush;uniform float uSway;
#endif
#ifdef SKIN
layout(location=5)in vec4 aB;layout(location=6)in vec4 aW;uniform vec4 uB[90];
#endif
uniform mat4 uVP,uSM;uniform float uT;out vec3 vP,vN;out vec4 vC;out vec3 vS;out vec3 vO;
void main(){vec3 p=aP,n=aN;vC=aC;vO=aP;
#ifdef INST
 float c=cos(iR.x),s=sin(iR.x);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)*iP.w;n=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);p+=iP.xyz;
 float w=aC.a*aC.a*uSway;p.xz+=w*vec2(sin(uT*1.7+iP.x*.3+iP.z*.2)+.4*sin(uT*4.1+p.x),cos(uT*1.3+iP.z*.35))*.13;
 vec2 d=p.xz-uPush.xz;float l=length(d);if(l<1.1&&abs(p.y-uPush.y)<1.6)p.xz+=d/max(l,.05)*(1.1-l)*.7*aC.a*min(uSway,1.);
 vC.rgb*=iR.y;
#endif
#ifdef SKIN
 vec4 q=vec4(p,1.);vec3 r=vec3(0),m=vec3(0);for(int i=0;i<4;i++){float w=aW[i];if(w>0.){int b=int(aB[i]+.5)*3;r+=w*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));m+=w*vec3(dot(uB[b].xyz,n),dot(uB[b+1].xyz,n),dot(uB[b+2].xyz,n));}}p=r;n=m;
#endif
 vP=p;vN=n;gl_Position=uVP*vec4(p,1.);vS=(uSM*vec4(p+normalize(n)*.06,1.)).xyz*.5+.5;}`;
const FS=`in vec3 vP,vN;in vec4 vC;in vec3 vS;in vec3 vO;out vec4 o;${GL_COM}
uniform highp sampler2DShadow uSh;uniform float uShOn,uCic,uFlash,uGS,uSpec,uSkin,uWet;uniform vec3 uZen,uLampD[4];uniform vec4 uLamp[4];uniform highp sampler2DArray uTex;uniform float uTexOn,uLay,uSoft;vec2 tpl(vec3 p,vec3 a){return a.y>a.x&&a.y>a.z?p.xz:a.x>a.z?p.zy:p.xy;}vec3 bmp(vec3 n,vec3 a,vec2 t){return a.y>a.x&&a.y>a.z?vec3(t.x,0.,t.y):a.x>a.z?vec3(0.,t.y,t.x):vec3(t.x,t.y,0.);}uniform vec4 uRing[6],uBlob[12];
float shade(){if(uShOn<.5)return 1.;vec2 e=abs(vS.xy-.5);if(max(e.x,e.y)>.49||vS.z>1.)return 1.;float s=texture(uSh,vS);
#ifdef SOFT
 s=(s+texture(uSh,vS+vec3(.0008,.0004,0))+texture(uSh,vS+vec3(-.0005,.0008,0))+texture(uSh,vS+vec3(-.0007,-.0006,0))+texture(uSh,vS+vec3(.0005,-.0008,0)))*.2;
#endif
 return mix(s,1.,smoothstep(.4,.49,max(e.x,e.y)));}
void main(){
#ifdef INST
 {float d=distance(vP,uCam),f=vC.a<-.5?0.:vC.a>.05?5.5:3.2;if(d<f&&h21(floor(gl_FragCoord.xy))>(d-f*.45)/(f*.5))discard;}
#endif
 vec3 n=normalize(vN),c=vC.rgb,v=normalize(uCam-vP);
#ifdef INST
 if(!gl_FrontFacing&&vC.a>0.)n.y=abs(n.y);
 // chiome: ciuffi di foglie al posto della palla liscia
 if(vC.a>.24&&vC.a<.36){float q=distance(vP,uCam),z=q<70.?1.:.6;float l=ns(vO.xy*2.3*z+vO.z*1.9*z)*.5+ns(vO.zy*5.3*z+vO.x*3.1*z)*.32+ns(vO.xz*11.*z+vO.y*7.)*.18,e=abs(dot(n,v));if(l>.4+e*1.25)discard;n=normalize(n+(vec3(ns(vO.yz*4.7+3.),ns(vO.xz*4.1),ns(vO.xy*4.3+9.))-.5)*1.5);c*=.5+1.05*l;c=mix(c,c*vec3(1.15,1.02,.7),ns(vO.xz*.7)*.6);}
#endif
if(uTexOn>0.){float k=uTexOn*(1.-smoothstep(28.,95.,distance(vP,uCam)));if(k>.01){
#ifdef TERR
 float rk=smoothstep(.9,.74,n.y),sd=max(uSoft,smoothstep(2.6,1.,vP.y));vec4 g=mix(texture(uTex,vec3(vP.xz*.34,0.)),texture(uTex,vec3(vP.xz*.22,1.)),sd);vec2 ru=abs(n.x)>abs(n.z)?vP.zy:vP.xy;vec4 r=texture(uTex,vec3(ru*.13,2.));vec2 t=g.xy*2.-1.,q=r.xy*2.-1.;n=normalize(n+k*mix(vec3(t.x,0.,t.y)*.75,(abs(n.x)>abs(n.z)?vec3(0.,q.y,q.x):vec3(q.x,q.y,0.))*1.1,rk));c*=mix(1.,mix(.5+g.b,.45+1.1*r.b,rk),k);
#else
 vec3 an=abs(normalize(cross(dFdx(vO),dFdy(vO))));
#ifdef INST
 float ly=vC.a>.02?0.:uLay;float sc=vC.a>.02?.9:uLay>2.5?.55:.42;
#else
 float ly=uSkin>0.?4.:uSkin<0.?0.:5.,sc=uSkin>0.?uSkin*(vC.a<-.005?.62:.38):uSkin<0.?.22:2.6;
#endif
 if(ly>-.5){vec4 g=texture(uTex,vec3(tpl(vO,an)*sc,ly));vec2 t=g.xy*2.-1.;float st=
#ifdef SKIN
 uSkin>0.?.34:.3;
#else
 ly<.5?.28:.95;
#endif
 n=normalize(n+bmp(n,an,t)*st*k);c*=mix(1.,.55+.9*g.b,k*(ly>4.5||ly<.5?.45:.9));}
#endif
 }}
#ifdef TERR
 float a=ns(vP.xz*.9),b=ns(vP.xz*5.);c*=.82+.26*a+.14*b;
 float wet=smoothstep(.55,.0,vP.y);c*=1.-.38*wet;
 float ao=1.;for(int i=0;i<12;i++){vec4 q=uBlob[i];if(q.z>0.)ao*=1.-q.w*(1.-smoothstep(.2,1.,distance(vP.xz,q.xy)/q.z));}c*=ao;
#endif
 float sh=shade(),nl=dot(n,uSun),df=max((nl+.28)/1.28,0.);
#ifdef SKIN
 if(uSkin>0.){vec2 q=vO.zy*uSkin+vec2(vO.x*uSkin*.7,0.);float k=ns(q)*.6+ns(q*2.3)*.4;c*=.82+.36*k;}
 if(uSpec>.5){vec3 g=.5+.5*cos(6.283*(vec3(0.,.33,.67)+dot(n,v)*1.1+vO.z*.25/max(.1,1.)+uT*.12));c=mix(c,mix(vec3(1.,.42,.03),g*g,.4),.7)*.85;}
#endif
 #ifdef SKIN
 if(uCic>.5&&vC.a<-.005&&vO.x>0.){float s=(vO.z*.9+vO.y*1.5)*uSkin*.62+.12*sin(vO.y*uSkin*5.),q=abs(fract(s)-.5),m=smoothstep(.085,.045,q)*step(.34,fract(s*.3334+.1))*smoothstep(-.25,.05,vN.y);c=mix(c,vec3(.78,.3,.26)*(.75+.5*ns(vO.zy*uSkin*6.)),m*.9);c*=1.-.5*smoothstep(.13,.09,q)*(1.-m);}
 #endif
 vec3 hemi=mix(uGnd,uSky,n.y*.5+.5);
 vec3 L=c*(hemi+uSunC*df*sh);
#ifdef INST
 L+=c*uSunC*max(vC.a,0.)*.34*pow(max(dot(-v,uSun),0.),3.)*sh;
#else
 float rim=pow(1.-max(dot(n,v),0.),3.);L+=(uSky*.5+uSunC*.25*sh)*rim*.42*
#ifdef TERR
 .25;
#else
 1.;float sp=pow(max(dot(n,normalize(v+uSun)),0.),48.);L+=uSunC*sp*sh*(.06+vC.a*.9);if(vC.a>0.)L+=c*vC.a*.55;
#endif
#endif
#ifdef TERR
 if(uWet>0.&&wet>0.){vec3 wn=normalize(n+vec3(b-.5,0.,a-.5)*.12),r=reflect(-v,wn);float fr=.06+.7*pow(1.-max(dot(wn,v),0.),3.);vec3 rc=mix(uFog,uZen,clamp(r.y*1.6,0.,1.))+uHaze*pow(max(dot(r,uSun),0.),8.)*.7+uSunC*pow(max(dot(r,uSun),0.),160.)*sh;L=mix(L,rc,wet*fr);}
#endif
 #ifdef TERR
 if(vC.a>.01){float fl=ns(vP.xz*.55+vec2(uT*.22,uT*.13))*.6+ns(vP.xz*1.7-uT*.2)*.4;float cr=smoothstep(.38,.62,fl);L=mix(L,mix(vec3(2.6,.62,.06),vec3(.16,.05,.04),cr*.85)*(.9+.2*sin(uT*1.3+vP.x*.2)),smoothstep(.25,.7,vC.a));}
#endif
 for(int i=0;i<4;i++){if(uLamp[i].w<=0.)break;vec3 ld=vP-uLamp[i].xyz;float l=length(ld);ld/=l;float cs=dot(ld,uLampD[i]),cone=smoothstep(.8,.95,cs)+.09*smoothstep(.45,.85,cs);L+=c*vec3(2.6,2.25,1.6)*(cone*max(dot(n,-ld),.16)*uLamp[i].w/(1.+l*l*.0075)+.05*uLamp[i].w*smoothstep(4.5,.5,l));}
#ifdef SKIN
 L+=c*vC.a*1.1*uNight;
#endif
#ifdef TERR
 for(int i=0;i<6;i++){vec4 q=uRing[i];if(q.w!=0.){float d=distance(vP.xz,q.xy);float r=smoothstep(.55,.0,abs(d-q.z))+.16*smoothstep(q.z,0.,q.z-d)*step(d,q.z);L=mix(L,q.w>0.?vec3(1.,.93,.7):vec3(1.,.22,.1),r*abs(q.w));}}
#endif
 if(uSpec>.5)L+=c*.12;L=mix(L,vec3(1.2,.35,.2),uFlash);o=vec4(tone(fogIt(L,vP)),1.);}`;
const SVS=VS.replace(/out vec3 vP,vN;out vec4 vC;out vec3 vS;out vec3 vO;/,'vec3 vP,vN,vS,vO;vec4 vC;'),SFS='void main(){}';
const SKV='out vec2 u;void main(){u=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(u,.99999,1.);}';
const SKF=`in vec2 u;out vec4 o;uniform mat4 uIV;uniform vec3 uZen,uCloud;uniform float uMoon;${GL_COM}
void main(){vec4 a=uIV*vec4(u,1.,1.);vec3 v=normalize(a.xyz/a.w-uCam);float y=max(v.y,0.);vec3 c=mix(uFog,uZen,1.-exp(-y*3.4));float s=max(dot(v,uSun),0.);c=mix(c,uHaze,pow(s,5.)*(1.-y*.6));if(uNight>.02&&v.y>0.){vec2 q=v.xz/(v.y+.35)*34.;vec2 iq=floor(q);float h=h21(iq);vec2 f=fract(q)-.5-(vec2(h21(iq+7.),h21(iq+13.))-.5)*.6;c+=step(.86,h)*smoothstep(.09,.0,length(f))*(.5+.5*sin(uT*2.+h*90.))*vec3(.9,1.,1.2)*smoothstep(.0,.25,v.y)*1.3*uNight;}
 if(v.y>.015){vec2 p=v.xz/(v.y+.16)*1.5+uT*.006;float f=ns(p)*.55+ns(p*2.3+3.)*.28+ns(p*5.1)*.17;float d=smoothstep(.5,.68,f);float e=smoothstep(.5,.9,f+.12*ns(p*2.3+uSun.xz));c=mix(c,mix(uCloud,uCloud*.62+uFog*.2,e),d*smoothstep(.015,.2,v.y)*.85);}
 c+=uMoon>.5?uNight*vec3(1.,1.05,1.1)*smoothstep(.9982,.9986,s)*(.75+.35*ns(v.xy*70.))+vec3(.2,.3,.5)*pow(s,120.)*.6:uSunC*(smoothstep(.9985,.9992,s)*3.+pow(s,350.)*.6);o=vec4(tone(c),1.);}`;
const WV='layout(location=0)in vec3 aP;uniform mat4 uVP;uniform float uT;uniform vec3 uCam;out vec3 vP;void main(){vP=aP+vec3(floor(uCam.x/8.)*8.,0.,floor(uCam.z/8.)*8.);vP.y=.06*sin(uT*.9+aP.x*.2)+.05*sin(uT*.7+aP.z*.17);gl_Position=uVP*vec4(vP,1.);}';
const WF=`in vec3 vP;out vec4 o;uniform sampler2D uH;uniform vec3 uZen;uniform vec3 uDeep,uShal;uniform float uGS,uSSR;uniform sampler2D uScn;uniform highp sampler2D uDep;uniform mat4 uVP;${GL_COM}
void main(){float h=texture(uH,vP.xz/uGS+.5).r*12.-8.;if(max(abs(vP.x),abs(vP.z))> uGS*.495)h=-8.;float d=max(vP.y-h,0.);vec3 v=normalize(uCam-vP);
 vec2 p=vP.xz;float e=.12,a=ns(p*.7+uT*.5)+.5*ns(p*1.9-uT*.7),b=ns((p+vec2(e,0))*.7+uT*.5)+.5*ns((p+vec2(e,0))*1.9-uT*.7),c=ns((p+vec2(0,e))*.7+uT*.5)+.5*ns((p+vec2(0,e))*1.9-uT*.7);
 float calm=1.-smoothstep(uGS*.26,uGS*.33,length(vP.xz));float far=(1.-.62*calm)/(1.+distance(vP,uCam)*.03);vec3 n=normalize(vec3((a-b)*1.3*far,1.,(a-c)*1.3*far));float fr=.03+.75*pow(1.-max(dot(n,v),0.),4.);
 vec3 col=mix(uShal,uDeep,1.-exp(-d*.55));col*=.55+.5*max(dot(n,uSun),0.);vec3 r=reflect(-v,n);r.y=abs(r.y)+.02;vec3 rc=mix(uFog,uZen,clamp(r.y*1.6,0.,1.))+uHaze*pow(max(dot(r,uSun),0.),6.)*.35;float hitk=0.;
 if(uSSR>0.){vec3 rr=reflect(-v,normalize(vec3(n.x*.45,1.,n.z*.45)));rr.y=max(rr.y,.015);float t=.5+h21(gl_FragCoord.xy)*.5;for(int i=0;i<(uSSR>1.5?54:26);i++){vec4 q=uVP*vec4(vP+rr*t,1.);if(q.w<.1)break;vec3 s=q.xyz/q.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float dz=texture(uDep,s.xy).r;if(s.z>dz){float w0=.15/(1.-s.z+1e-6);float w1=.15/(1.-dz+1e-6);if(dz<.99995&&w0-w1<2.5+t*.35){vec2 e=min(s.xy,1.-s.xy);hitk=smoothstep(0.,.08,min(e.x,e.y))*smoothstep(95.,45.,t);vec3 sc=pow(texture(uScn,s.xy).rgb,vec3(2.2));rc=mix(rc,sc*1.15,hitk);}break;}t*=uSSR>1.5?1.1:1.22;}fr=max(fr,.3*hitk);}
 col=mix(col,rc,clamp(fr+min(uSSR,1.)*.12,0.,1.));col+=uSunC*pow(max(dot(r,uSun),0.),220.)*1.6;
 float w=d+.22*sin(uT*.8+ns(p*.15)*6.);float fo=smoothstep(.34,.08,w)*smoothstep(.25,.6,a)*(1.-.75*calm)+.7*(1.-calm)*smoothstep(.1,.0,abs(w-.75-.2*a))*step(.45,a);col=mix(col,vec3(.95,1.,.98),clamp(fo,0.,1.)*.85);
 o=vec4(tone(fogIt(col,vP)),clamp(.42+d*.5+fr+fo,0.,1.));}`;
const PV='layout(location=0)in vec2 aQ;layout(location=1)in vec4 iP;layout(location=2)in vec4 iC;uniform mat4 uVP;uniform vec3 uR,uU;out vec2 q;out vec4 c;out vec3 vP;void main(){q=aQ;c=iC;vP=iP.xyz+(uR*aQ.x+uU*aQ.y)*iP.w;gl_Position=uVP*vec4(vP,1.);}';
const PF=`in vec2 q;in vec4 c;in vec3 vP;out vec4 o;${GL_COM}void main(){float d=length(q);if(d>1.)discard;float a=smoothstep(1.,.35,d)*c.a;o=vec4(tone(fogIt(c.rgb,vP)),a);}`;
const PAL=[
 {n:'Alba',sun:[-.52,.5,-.69],sunC:[2.5,1.75,1.05],sky:[.42,.62,.72],gnd:[.24,.24,.16],fog:[.55,.68,.66],haze:[1,.74,.48],zen:[.09,.32,.52],cloud:[1,.9,.82],deep:[.0,.14,.2],shal:[.1,.62,.55],fd:.0044},
 {n:'Tramonto',sun:[.66,.34,-.67],sunC:[2.8,1.35,.62],sky:[.42,.42,.62],gnd:[.26,.17,.14],fog:[.72,.46,.42],haze:[1.3,.66,.28],zen:[.14,.15,.4],cloud:[1,.6,.48],deep:[.03,.08,.2],shal:[.16,.48,.5],fd:.0046},
 {n:'Nebbia',sun:[-.2,.62,-.76],sunC:[1.3,1.4,1.05],sky:[.46,.6,.55],gnd:[.16,.22,.16],fog:[.44,.58,.5],haze:[.62,.74,.56],zen:[.26,.42,.4],cloud:[.66,.76,.7],deep:[.02,.14,.14],shal:[.14,.44,.38],fd:.0135},
 {n:'Giorno',sun:[-.45,.74,-.5],sunC:[1.56,1.36,1.02],sky:[.33,.48,.63],gnd:[.26,.3,.18],fog:[.52,.69,.8],haze:[.86,.87,.76],zen:[.06,.3,.66],cloud:[1,1,1],deep:[.0,.14,.3],shal:[.08,.66,.64],fd:.0032},
 {n:'Notte',night:1,sun:[.5,.6,-.62],sunC:[.085,.125,.27],sky:[.03,.046,.105],gnd:[.013,.017,.03],fog:[.016,.03,.062],haze:[.035,.055,.11],zen:[.003,.006,.02],cloud:[.024,.034,.062],deep:[.0,.009,.026],shal:[.01,.055,.072],fd:.005}];
const QV='out vec2 u;void main(){u=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(u*2.-1.,0.,1.);}';
// luci forti (rgb) e raggi di sole attraverso le foglie (a), a un quarto di risoluzione
const QB=`in vec2 u;out vec4 o;uniform sampler2D uScn;uniform highp sampler2D uDep;uniform highp sampler2DShadow uSh;uniform mat4 uIV,uSM;uniform float uRay;${GL_COM}
void main(){vec3 c=texture(uScn,u).rgb;float l=max(c.r,max(c.g,c.b));vec3 b=c*smoothstep(.9,1.02,l)*min(1.,.35+.65*(l-min(c.r,min(c.g,c.b))));float a=0.;
 if(uRay>0.){float d=texture(uDep,u).r;vec4 q=uIV*vec4(u*2.-1.,d*2.-1.,1.);vec3 p=q.xyz/q.w,v=p-uCam;float L=min(length(v),42.);v=normalize(v);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));for(int i=0;i<18;i++){vec3 s=uCam+v*L*(float(i)+j)/18.;vec3 m=(uSM*vec4(s,1.)).xyz*.5+.5;vec2 e=abs(m.xy-.5);float k=max(e.x,e.y)>.49?.55:texture(uSh,m);a+=k*exp(-max(s.y-uCam.y,0.)*.03);}a/=18.;a=a*(1.-.62*a)*2.1*min(1.,L/26.);float g=max(dot(v,uSun),0.);a*=.1+.9*pow(g,5.)+.55*g*g;}
 o=vec4(b,a);}`;
const QG='in vec2 u;out vec4 o;uniform sampler2D uScn;uniform vec2 uD;void main(){vec4 c=texture(uScn,u)*.227;c+=(texture(uScn,u+uD*1.385)+texture(uScn,u-uD*1.385))*.316;c+=(texture(uScn,u+uD*3.23)+texture(uScn,u-uD*3.23))*.0703;o=c;}';
// occlusione ambientale; con 'ray tracing' ogni punto lancia raggi sullo schermo e raccoglie luce rimbalzata e ombre di contatto
const QA=`in vec2 u;out vec4 o;uniform sampler2D uScn;uniform highp sampler2D uDep;uniform mat4 uIV,uVP;uniform vec2 uPx;uniform float uF,uRT;${GL_COM}
vec3 P(vec2 q){vec4 a=uIV*vec4(vec3(q,texture(uDep,q).r)*2.-1.,1.);return a.xyz/a.w;}
void main(){float d=texture(uDep,u).r;if(d>.9999){o=vec4(0.,0.,0.,1.);return;}vec3 p=P(u),a=P(u+vec2(uPx.x,0.))-p,b=p-P(u-vec2(uPx.x,0.)),c=P(u+vec2(0.,uPx.y))-p,e=p-P(u-vec2(0.,uPx.y));vec3 n=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(c,c)<dot(e,e)?c:e));if(dot(n,uCam-p)<0.)n=-n;
 float w=.15/(1.-d),R=clamp(w*.09,.55,2.6),r=min(R*uF/w,.16),as=uPx.x/uPx.y,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),oc=0.;int N=uRT>0.?18:11;vec3 gi=vec3(0.);float gw=0.;
 for(int i=0;i<N;i++){float f=(float(i)+j)/float(N),t=float(i)*2.39996+j*6.283;vec2 k=vec2(cos(t)*as,sin(t));vec2 q=u+k*r*f;vec3 v=P(q)-p;float l=dot(v,v);vec3 h=v/sqrt(l+1e-5);float m=max(dot(n,h)-.1,0.);oc+=m*(1.-smoothstep(R*R*.35,R*R*2.,l));if(uRT>0.){vec2 q2=u+k*min(r*3.2,.34)*f;if(all(greaterThan(q2,vec2(0.)))&&all(lessThan(q2,vec2(1.)))){vec3 v2=P(q2)-p;float l2=dot(v2,v2);float m2=max(dot(n,v2/sqrt(l2+1e-5)),0.)/(1.+l2/(R*R*9.));vec3 s=texture(uScn,q2).rgb;gi+=s*s*m2;gw+=1.;}}}
 float ao=clamp(1.-oc*2.1/float(N),0.,1.);if(uRT>0.){gi=gi/max(gw,1.)*2.6;if(dot(n,uSun)>.05){float L=clamp(w*.05,.25,1.1),sh=0.;for(int i=1;i<=9;i++){vec3 q=p+n*.015*w*.2+uSun*L*(float(i)-j*.8)/9.;vec4 c4=uVP*vec4(q,1.);vec3 k=c4.xyz/c4.w*.5+.5;if(k.x<0.||k.x>1.||k.y<0.||k.y>1.)break;float z=.15/(1.-texture(uDep,k.xy).r),y=.15/(1.-k.z);if(y-z>.02*w*.25+.01&&y-z<L*.7+.1){sh=1.-float(i)/12.;break;}}ao*=1.-.45*sh;}}
 float fd=smoothstep(150.,45.,w);o=vec4(gi*fd,mix(1.,ao,fd));}`;
const QH=`in vec2 u;out vec4 o;uniform sampler2D uScn;uniform highp sampler2D uDep;uniform vec2 uD;void main(){float w=.15/(1.-texture(uDep,u).r);vec4 c=vec4(0.);float s=0.;for(int i=-4;i<=4;i++){vec2 q=u+uD*float(i);float z=.15/(1.-texture(uDep,q).r),k=exp(-float(i*i)*.1)*max(0.,1.-abs(z-w)*6./w/.6);k+=i==0?.01:0.;c+=texture(uScn,q)*k;s+=k;}o=c/s;}`;
const QM='in vec2 u;out vec4 o;uniform sampler2D uScn,uBl;uniform float uRT;void main(){vec3 c=texture(uScn,u).rgb;vec4 a=texture(uBl,u);float k=mix(1.,a.a,.85);vec3 l=c*c;l*=k;if(uRT>0.)l+=a.rgb*(.1+l*1.3)*.62;o=vec4(sqrt(l),1.);}';
// profondita' di campo: a fuoco lo stagista (o il dinosauro del libro)
const QD='in vec2 u;out vec4 o;uniform sampler2D uScn;uniform highp sampler2D uDep;uniform float uFoc,uAmt,uAs;float W(vec2 q){return .15/(1.-texture(uDep,q).r);}float C(float w){return uAmt*max(smoothstep(uFoc*1.5+7.,uFoc*2.+120.,w),1.3*smoothstep(.62,.2,w/uFoc));}void main(){float w=W(u),c0=C(w);vec3 c=texture(uScn,u).rgb;float s=1.;if(uAmt>0.){float R=max(c0,.25*uAmt);for(int i=1;i<22;i++){float f=sqrt(float(i)/22.),t=float(i)*2.39996;vec2 q=u+vec2(cos(t)*uAs,sin(t))*f*R*.0105;float z=W(q),cz=C(z);float k=smoothstep(f*R-.08,f*R+.08,z>w?min(cz,c0+.02):cz);vec3 x=texture(uScn,q).rgb;k*=1.+2.*smoothstep(.8,1.,max(x.r,max(x.g,x.b)));c+=x*k;s+=k;}}o=vec4(c/s,1.);}';
const QX='in vec2 u;out vec4 o;uniform sampler2D uScn;uniform vec2 uPx;float L(vec3 c){return dot(c,vec3(.3,.59,.11));}void main(){vec3 m=texture(uScn,u).rgb;float a=L(textureOffset(uScn,u,ivec2(-1,-1)).rgb),b=L(textureOffset(uScn,u,ivec2(1,-1)).rgb),c=L(textureOffset(uScn,u,ivec2(-1,1)).rgb),d=L(textureOffset(uScn,u,ivec2(1,1)).rgb),e=L(m),lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));if(hi-lo<max(.04,hi*.1)){o=vec4(m,1.);return;}vec2 v=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03,.008);v=clamp(v/(min(abs(v.x),abs(v.y))+r),-8.,8.)*uPx;vec3 A=.5*(texture(uScn,u-v*.1667).rgb+texture(uScn,u+v*.1667).rgb),B=A*.5+.25*(texture(uScn,u-v*.5).rgb+texture(uScn,u+v*.5).rgb);float l=L(B);o=vec4(l<lo||l>hi?A:B,1.);}';
const QCV='uniform vec4 uFl;uniform highp sampler2D uDep;out vec2 u;flat out float fv;void main(){u=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);fv=0.;if(uFl.z>0.){for(int i=0;i<16;i++){float t=float(i)*2.4,r=.004+.0016*float(i);vec2 q=uFl.xy+vec2(cos(t),sin(t))*r;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)fv+=step(.99999,textureLod(uDep,q,0.).r)/16.;}}gl_Position=vec4(u*2.-1.,0.,1.);}';
const QC=`in vec2 u;out vec4 o;uniform sampler2D uScn,uBl,uBl2;uniform highp sampler2D uDep;uniform mat4 uIV,uPV;uniform float uMot,uNear,uBlo,uRay,uSpd,uT,uNight,uCA,uAs;uniform vec3 uSunC;uniform vec4 uFl;flat in float fv;
float gh(vec2 p,vec2 c,float r,float s){float d=length((p-c)*vec2(uAs,1.))/r;return smoothstep(1.,1.-s,d)*(.35+.65*smoothstep(.55,1.,d));}
void main(){vec3 c;if(uMot>0.){float d=texture(uDep,u).r;vec4 q=uIV*vec4(u*2.-1.,d*2.-1.,1.);q/=q.w;vec4 p=uPV*q;vec2 v=(u-(p.xy/p.w*.5+.5))*uMot;float w=.15/(1.-d+1e-6);v*=smoothstep(uNear,uNear+2.5,w);v+=(u-.5)*uSpd*smoothstep(.18,.75,length(u-.5));float l=length(v);if(l>.05)v*=.05/l;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5;c=vec3(0);for(int i=0;i<9;i++)c+=texture(uScn,u-v*((float(i)+j)/9.-.5)).rgb;c/=9.;}else c=texture(uScn,u).rgb;if(uCA>0.){vec2 k=(u-.5)*dot(u-.5,u-.5)*.012*uCA;c.r=mix(c.r,texture(uScn,u+k).r,uMot>0.?.75:1.);c.b=mix(c.b,texture(uScn,u-k).b,uMot>0.?.75:1.);}
 vec4 b=texture(uBl,u),b2=texture(uBl2,u);c+=(b.rgb*.4+b2.rgb*.55)*uBlo;vec3 r=uSunC*(b.a*.6+b2.a*.4)*uRay*mix(.42,.75,uNight);c=c+r*(1.-c)*(1.-.4*c);
 if(uFl.z>0.&&fv>0.){vec2 s=uFl.xy,x=vec2(.5)-s;float k=fv*uFl.z;vec2 q=(u-s)*vec2(uAs,1.);float l=length(q),an=atan(q.y,q.x);vec3 f=uSunC*(.05/(l*7.+.35)*(.72+.28*cos(an*6.+.6))+.16*exp(-abs(q.y)*90.)*exp(-abs(q.x)*2.6));f+=vec3(.5,.75,1.)*gh(u,s+x*.55,.045,.25)*.11+vec3(1.,.6,.3)*gh(u,s+x*.86,.022,.4)*.16+vec3(.4,1.,.7)*gh(u,s+x*1.35,.07,.16)*.08+vec3(1.,.5,.8)*gh(u,s+x*1.62,.034,.3)*.12+vec3(.5,.6,1.)*gh(u,s+x*2.1,.13,.1)*.07;c+=f*k*(1.-c*.55);}
 if(uBlo>0.){float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,1.07);c=mix(c,c*c*(3.-2.*c),.22);c*=1.-.32*pow(length((u-.5)*vec2(1.,.85))*1.25,3.);}o=vec4(c,1.);}`;
// Texture generate qui: terreno, sabbia, roccia, corteccia, squame, foglia/tessuto. rg = rilievo, b = tono, a = altezza
function grana(g){const N=256,L=6,tn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(a,b)=>vh(((a%p)+p)%p,((b%p)+p)%p,s);return mix(mix(q(i,j),q(i+1,j),u),mix(q(i,j+1),q(i+1,j+1),u),v)},fb=(x,y,p,s)=>tn(x*p,y*p,p,s)*.5+tn(x*p*2,y*p*2,p*2,s+1)*.28+tn(x*p*4,y*p*4,p*4,s+2)*.15+tn(x*p*8,y*p*8,p*8,s+3)*.07;
 const H=[(x,y)=>{const u=x+y,w=x-y,a=Math.pow(1-Math.abs(2*tn(x*30,y*30,30,1)-1),2)*.3+tn(u*26,w*26,26,2)*.3+tn(x*64,y*64,64,4)*.22;return a+fb(x,y,6,3)*.45},(x,y)=>.5+.22*Math.sin((y*9+fb(x,y,4,5)*1.6)*6.283)*(.4+fb(x,y,3,8))+.16*tn(x*96,y*96,96,7),(x,y)=>{const r=1-Math.abs(2*fb(x,y,5,11)-1),q=1-Math.abs(2*tn(x*11,y*11,11,13)-1);return r*.6+Math.pow(q,6)*-.35+fb(x,y,16,12)*.35},(x,y)=>{const w=x+.03*(tn(x*6,y*3,6,17)-.5),r=Math.abs(2*tn(w*18,y*3,18,15)-1);return Math.pow(r,.7)*.75+tn(x*40,y*10,40,16)*.25},(x,y)=>{const n=22,X=x*n,Y=y*n;let a=9,b=9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const I=Math.floor(X)+i,J=Math.floor(Y)+j,m=(v)=>((v%n)+n)%n,px=I+.5+(vh(m(I),m(J),21)-.5)*.6,py=J+.5+(vh(m(I),m(J),22)-.5)*.6,d=Math.hypot(X-px,Y-py);if(d<a){b=a;a=d}else if(d<b)b=d}return clamp((b-a)*2.2)*.8+(1-a)*.2},(x,y)=>{const u=(x*12)%1,v=(y*12)%1;return .5+.2*Math.cos(u*6.283)*Math.cos(v*6.283)+.3*fb(x,y,12,25)}];
 const d=new Uint8Array(N*N*4*L),K=[3.2,1.6,5,4.6,3.4,2.2];for(let l=0;l<L;l++){const h=new Float32Array(N*N);let lo=9,hi=-9;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const v=H[l](i/N,j/N);h[j*N+i]=v;if(v<lo)lo=v;if(v>hi)hi=v}for(let k=0;k<N*N;k++)h[k]=(h[k]-lo)/(hi-lo);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const o=j*N+i,x=(h[j*N+(i+N-1)%N]-h[j*N+(i+1)%N])*K[l],y=(h[((j+N-1)%N)*N+i]-h[((j+1)%N)*N+i])*K[l],q=(l*N*N+o)*4;d[q]=clamp(x*.5+.5)*255;d[q+1]=clamp(y*.5+.5)*255;d[q+2]=255*clamp(.16+.72*h[o]);d[q+3]=255*h[o]}}
 const t=g.createTexture();g.bindTexture(g.TEXTURE_2D_ARRAY,t);g.texImage3D(g.TEXTURE_2D_ARRAY,0,g.RGBA8,N,N,L,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D_ARRAY);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_MAG_FILTER,g.LINEAR);return t}
class Gfx{constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)throw new Error('webgl2');this.scale=1;this.tier=2;this.pr={};this.fx={};
  const soft='#define SOFT\n';for(const[k,d]of[['TERR','#define TERR\n'],['INST','#define INST\n'],['SKIN','#define SKIN\n']]){this.pr[k]=this.prog(V300+d+VS,V300+d+soft+FS);if(k!=='TERR')this.pr['S'+k]=this.prog(V300+d+SVS,V300+SFS)}
  this.pr.sky=this.prog(V300+SKV,V300+SKF);this.pr.wat=this.prog(V300+WV,V300+WF);this.pr.par=this.prog(V300+PV,V300+PF);this.evao=g.createVertexArray();for(const[k,f]of[['qb',QB],['qg',QG],['qa',QA],['qh',QH],['qm',QM],['qd',QD],['qx',QX]])this.pr[k]=this.prog(V300+QV,V300+f);this.pr.qc=this.prog(V300+QCV,V300+QC);
  this.shadow(1536);
  this.dtx=grana(g);this.anx=g.getExtension('EXT_texture_filter_anisotropic');this.hT=g.createTexture();this.wT1=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.wT1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);this.pMax=540;this.pD=new Float32Array(this.pMax*8);this.pV=g.createVertexArray();g.bindVertexArray(this.pV);const q=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.pB=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.pB);g.bufferData(g.ARRAY_BUFFER,this.pD.byteLength,g.DYNAMIC_DRAW);for(const l of[1,2]){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,(l-1)*16);g.vertexAttribDivisor(l,1)}
  const w=new Geo();{const R=[0,60,120,180,300,700],S=28;R.forEach(r=>{for(let j=0;j<S;j++)w.v([Math.sin(j/S*6.283)*r,0,Math.cos(j/S*6.283)*r],[0,1,0],[1,1,1])});for(let k=0;k<5;k++)for(let j=0;j<S;j++){const a=k*S+j,b=k*S+(j+1)%S;w.tri(a,a+S,b);w.tri(b,a+S,b+S)}}this.water=this.mesh(w);this.dyn=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.dyn);g.bufferData(g.ARRAY_BUFFER,24*64,g.DYNAMIC_DRAW)}
 shadow(n){const g=this.g;if(this.shN===n)return;if(this.shT){g.deleteTexture(this.shT);g.deleteFramebuffer(this.shF)}this.shN=n;this.shT=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.shT);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,n,n);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);this.shF=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.shF);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.shT,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null)}
 prog(v,f){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(p));const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const a=g.getActiveUniform(p,i);u[a.name.replace('[0]','')]=g.getUniformLocation(p,a.name)}return{p,u}}
 mesh(G,skin){const g=this.g,va=g.createVertexArray();g.bindVertexArray(va);const bf=[],ab=(l,d,n,T,norm)=>{const b=g.createBuffer();bf.push(b);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,T,!!norm,0,0)};
  ab(0,new Float32Array(G.p),3,g.FLOAT);ab(1,new Float32Array(G.n),3,g.FLOAT);ab(2,new Float32Array(G.c),4,g.FLOAT);if(skin){ab(5,new Uint8Array(G.b),4,g.UNSIGNED_BYTE);ab(6,new Float32Array(G.w),4,g.FLOAT)}
  const ib=g.createBuffer();bf.push(ib);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(G.i),g.STATIC_DRAW);g.bindVertexArray(null);return{va,n:G.i.length,bf}}
 free(m){for(const b of m.bf)this.g.deleteBuffer(b);this.g.deleteVertexArray(m.va)}
 heightTex(G,N){const g=this.g,d=new Uint8Array(N*N);for(let i=0;i<N*N;i++)d[i]=clamp((G[i]+8)/12)*255;g.bindTexture(g.TEXTURE_2D,this.hT);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,N,N,0,g.RED,g.UNSIGNED_BYTE,d);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b)}
 size(){const c=this.cv,d=Math.min(devicePixelRatio||1,this.tier>2?2.25:1.5)*this.scale,w=Math.max(2,Math.round(c.clientWidth*d)),h=Math.max(2,Math.round(c.clientHeight*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}}
 use(k,S,vp){const g=this.g,{p,u}=this.pr[k],P=S.pal;g.useProgram(p);if(u.uVP)g.uniformMatrix4fv(u.uVP,false,vp);if(u.uSM)g.uniformMatrix4fv(u.uSM,false,this.sm);const f=(n,v)=>u[n]&&g.uniform3fv(u[n],v);f('uSun',this.sun);f('uSunC',P.sunC);f('uSky',P.sky);f('uGnd',P.gnd);f('uFog',P.fog);f('uHaze',P.haze);f('uCam',S.eye);f('uZen',P.zen);f('uCloud',P.cloud);f('uDeep',P.deep);f('uShal',P.shal);if(u.uT)g.uniform1f(u.uT,S.t);if(u.uFd)g.uniform1f(u.uFd,P.fd);if(u.uShOn)g.uniform1f(u.uShOn,this.tier>0?1:0);if(u.uSh)g.uniform1i(u.uSh,0);if(u.uFlash)g.uniform1f(u.uFlash,0);if(u.uGS)g.uniform1f(u.uGS,S.world.GS||360);if(u.uSpec)g.uniform1f(u.uSpec,0);if(u.uTex){g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D_ARRAY,this.dtx);const an=this.fx.tex?Math.min(16,this.anx?g.getParameter(this.anx.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1):1;if(an!==this.anv&&this.anx){this.anv=an;g.texParameterf(g.TEXTURE_2D_ARRAY,this.anx.TEXTURE_MAX_ANISOTROPY_EXT,an)}g.activeTexture(g.TEXTURE0);g.uniform1i(u.uTex,5);g.uniform1f(u.uTexOn,this.fx.tex?1:0);if(u.uLay)g.uniform1f(u.uLay,-1);if(u.uSoft)g.uniform1f(u.uSoft,S.world.bio==='neve'?.85:0)}if(u.uNight)g.uniform1f(u.uNight,P.night||0);if(u.uMoon)g.uniform1f(u.uMoon,P.moon?1:0);if(u.uWet)g.uniform1f(u.uWet,this.fx.rif?1:0);if(u.uSSR)g.uniform1f(u.uSSR,this.fx.rif?(this.fx.rt?2:1):0);if(u.uLamp){const A=S.lamps||[],a=new Float32Array(16),b=new Float32Array(12);A.slice(0,4).forEach((l,i)=>{a.set([...l.p,l.k||1],i*4);b.set(l.d,i*3)});g.uniform4fv(u.uLamp,a);if(u.uLampD)g.uniform3fv(u.uLampD,b)}return u}
 // disegna gli insiemi ripetuti (alberi, erba...) a blocchi visibili
 inst(u,S,sh){const g=this.g,f=S.at,q=this.tier>=2?1:this.tier===1?.8:.6;if(u.uPush)g.uniform4f(u.uPush,f[0],f[1],f[2],0);for(const k in S.world.sets){const s=S.world.sets[k];if(sh&&!s.sh)continue;const far=sh?(this.tier>2?56:40):s.far*(this.tier>2?(s.small?1.6:1.25):1)*(s.small?q:this.tier>=2?1:this.tier===1?.85:.66);if(u.uSway)g.uniform1f(u.uSway,s.sway);if(u.uLay)g.uniform1f(u.uLay,/^(rock|basalt)/.test(k)?2:3);if(s.two||1)g.disable(g.CULL_FACE);const lod=sh?(this.tier>2?30:20):this.tier>2?75:this.tier>=2?42:this.tier===1?32:22;const cs=32,ox=sh?f[0]:S.eye[0],oz=sh?f[2]:S.eye[2],nr=Math.ceil((far+20)/cs),ci=Math.floor(ox/cs)+500,cj=Math.floor(oz/cs)+500,LS=[[],[],[]];for(let i=-nr;i<=nr;i++)for(let j=-nr;j<=nr;j++){const c=s.grid.get((ci+i)*2000+cj+j);if(!c)continue;const dx=c.x-ox,dz=c.z-oz,d=Math.hypot(dx,dz);if(d>far+18)continue;if(!sh&&d>32&&dx*S.fw[0]+dz*S.fw[2]<d*S.cosf-28)continue;LS[s.m2&&d>lod?(s.m3&&!sh&&d>lod*1.9?2:1):0].push(c)}for(let li=0;li<3;li++){const mm=[s.m,s.m2,s.m3][li];if(!LS[li].length)continue;g.bindVertexArray(mm.va);g.bindBuffer(g.ARRAY_BUFFER,s.buf);g.enableVertexAttribArray(3);g.enableVertexAttribArray(4);g.vertexAttribDivisor(3,1);g.vertexAttribDivisor(4,1);
   for(const c of LS[li]){g.vertexAttribPointer(3,4,g.FLOAT,false,24,c.o*24);g.vertexAttribPointer(4,2,g.FLOAT,false,24,c.o*24+16);g.drawElementsInstanced(g.TRIANGLES,mm.n,g.UNSIGNED_INT,0,c.n);this.tris+=mm.n/3*c.n}}}g.enable(g.CULL_FACE)}
 props(u,S){const g=this.g;if(u.uSway)g.uniform1f(u.uSway,0);if(u.uLay)g.uniform1f(u.uLay,-1);const by=new Map();for(const o of S.objs){if(!by.has(o.m))by.set(o.m,[]);by.get(o.m).push(o)}for(const[m,l]of by){g.bindVertexArray(m.va);const d=new Float32Array(Math.min(64,l.length)*6);l.slice(0,64).forEach((o,i)=>d.set([...o.p,o.s||1,o.y||0,o.c||1],i*6));g.bindBuffer(g.ARRAY_BUFFER,this.dyn);g.bufferSubData(g.ARRAY_BUFFER,0,d);g.enableVertexAttribArray(3);g.enableVertexAttribArray(4);g.vertexAttribPointer(3,4,g.FLOAT,false,24,0);g.vertexAttribPointer(4,2,g.FLOAT,false,24,16);g.vertexAttribDivisor(3,1);g.vertexAttribDivisor(4,1);g.disable(g.CULL_FACE);g.drawElementsInstanced(g.TRIANGLES,m.n,g.UNSIGNED_INT,0,d.length/6);g.enable(g.CULL_FACE)}}
 skins(u,S,sh){const g=this.g;for(const r of S.rigs){const ME=r.mod?r.mod.m:r.mesh,LO=r.mod?r.mod.l:r.lod;if(r.hide||!r.ready||!ME)continue;const d=dist(r.P[0],S.eye),z=r.size||2;if(sh?dist(r.P[0],S.at)>34+z*1.5:(d>(r.far||Math.min(240,70+z*22))||(d>12+z&&dot(sub(r.P[0],S.eye),S.fw)<-z)))continue;const m=LO&&(sh||d>(this.tier>=2?8:5)+z*(this.tier>=2?2.4:1.5))?LO:ME;g.uniform4fv(u.uB,r.mat);if(u.uFlash){g.uniform1f(u.uFlash,r.flash||0);g.uniform1f(u.uSpec,r.spec?1:0);if(u.uCic)g.uniform1f(u.uCic,r.cic||0);g.uniform1f(u.uSkin,r.skin||0)}g.bindVertexArray(m.va);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_INT,0);this.tris+=m.n/3}}
 frame(S){const g=this.g;this.size();const X=this.fx,post=X.blo||X.rag||X.mot||X.rif||X.ao||X.rt||X.dof||X.ca||X.fla||X.aa;if(post)this.targets();const out=post?this.ms:null;this.tris=0;this.sun=nrm(S.pal.sun);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.CULL_FACE);g.disable(g.BLEND);g.depthMask(true);
  g.activeTexture(g.TEXTURE0);this.shadow(this.tier>2?Math.min(3072,g.getParameter(g.MAX_TEXTURE_SIZE)):1536);const R=this.tier>2?46:34,c=[S.at[0]+S.fw[0]*14,S.at[1],S.at[2]+S.fw[2]*14],px=R*2/this.shN;const sv=M4.look(mad(c,this.sun,70),c);{const o=sv;o[12]=Math.round(o[12]/px)*px;o[13]=Math.round(o[13]/px)*px}this.sm=M4.mul(M4.ortho(R,1,140),sv);
  if(this.tier>0){g.bindFramebuffer(g.FRAMEBUFFER,this.shF);g.viewport(0,0,this.shN,this.shN);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.6,3);let u=this.use('SINST',S,this.sm);this.inst(u,S,true);this.props(u,S);u=this.use('SSKIN',S,this.sm);this.skins(u,S,true);g.disable(g.POLYGON_OFFSET_FILL)}g.bindFramebuffer(g.FRAMEBUFFER,out);
  const W=this.cv.width,H=this.cv.height;g.viewport(0,0,W,H);g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);S.cosf=Math.cos(Math.atan(Math.tan(S.fov/2)*Math.max(W/H,1)));const vp=this.vp=M4.mul(M4.persp(S.fov,W/H,.15,1500),M4.look(S.eye,add(S.eye,S.fw),S.up));g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.shT);
  let u=this.use('SKIN',S,vp);this.skins(u,S);u=this.use('INST',S,vp);this.props(u,S);this.inst(u,S);
  u=this.use('TERR',S,vp);g.uniform4fv(u.uRing,S.ring);g.uniform4fv(u.uBlob,S.blob);g.bindVertexArray(S.world.mesh.va);if(!S.world.tc)g.drawElements(g.TRIANGLES,S.world.mesh.n,g.UNSIGNED_INT,0);else for(const c of S.world.tc){const dx=c.x-S.eye[0],dz=c.z-S.eye[2],d=Math.hypot(dx,dz);if(d>980||d>75&&dx*S.fw[0]+dz*S.fw[2]<d*S.cosf-62)continue;const l=c.L[d<(this.tier>=2?130:95)?0:d<(this.tier>=2?270:180)?1:2];g.drawElements(g.TRIANGLES,l[1],g.UNSIGNED_INT,l[0]*4);this.tris+=l[1]/3}
  u=this.use('sky',S,vp);g.uniformMatrix4fv(u.uIV,false,M4.inv(vp));g.bindVertexArray(this.evao);g.drawArrays(g.TRIANGLES,0,3);
  if(X.rif){this.resolve();g.bindFramebuffer(g.FRAMEBUFFER,out)}g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.disable(g.CULL_FACE);u=this.use('wat',S,vp);this.tex(0,this.hT);this.tex(1,X.rif?this.cT:this.wT1);this.tex(2,X.rif?this.dT:this.wT1);g.uniform1i(u.uH,0);g.uniform1i(u.uScn,1);g.uniform1i(u.uDep,2);g.bindVertexArray(this.water.va);g.drawElements(g.TRIANGLES,this.water.n,g.UNSIGNED_INT,0);
  const PL=S.glow&&S.glow.length?S.parts.concat(S.glow):S.parts;S.glow=[];if(S.cutc>0)S.cutc--;const n=Math.min(PL.length,this.pMax);if(n){PL.slice(0,n).forEach((p,i)=>this.pD.set([...p.p,p.z,...p.c,p.a],i*8));g.bindBuffer(g.ARRAY_BUFFER,this.pB);g.bufferSubData(g.ARRAY_BUFFER,0,this.pD.subarray(0,n*8));u=this.use('par',S,vp);const r=nrm(cross(S.fw,S.up));g.uniform3fv(u.uR,r);g.uniform3fv(u.uU,cross(r,S.fw));g.depthMask(false);g.bindVertexArray(this.pV);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n);g.depthMask(true)}g.disable(g.BLEND);if(post){this.resolve();this.post(S,vp)}this.pv=vp;g.activeTexture(g.TEXTURE0);g.bindVertexArray(null)}
 tex(i,t){const g=this.g;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)}
 targets(){const g=this.g,w=this.cv.width,h=this.cv.height;const aa=this.fx.aa?1:0;if(this.tw===w&&this.th===h&&this.taa===aa)return;this.tw=w;this.th=h;this.taa=aa;for(const t of this.old||[])t();const old=this.old=[],T=(W,H,f,F,ty,fl)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,f,W,H,0,F,ty,null);for(const a of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,a,fl);for(const a of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,a,g.CLAMP_TO_EDGE);old.push(()=>g.deleteTexture(t));return t},FB=()=>{const f=g.createFramebuffer();old.push(()=>g.deleteFramebuffer(f));g.bindFramebuffer(g.FRAMEBUFFER,f);return f};
  this.cT=T(w,h,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,g.LINEAR);this.dT=T(w,h,g.DEPTH_COMPONENT24,g.DEPTH_COMPONENT,g.UNSIGNED_INT,g.NEAREST);const n=aa?Math.min(4,g.getParameter(g.MAX_SAMPLES)):0,RB=f=>{const r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,f,w,h);old.push(()=>g.deleteRenderbuffer(r));return r};this.ms=FB();g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,RB(g.RGBA8));g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,RB(g.DEPTH_COMPONENT24));
  this.rs=FB();g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.cT,0);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.dT,0);this.q=[4,4,12,12,2,2,1,1,1].map(k=>{const W=Math.max(1,w/k|0),H=Math.max(1,h/k|0),t=T(W,H,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,g.LINEAR),f=FB();g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f,W,H}});g.bindFramebuffer(g.FRAMEBUFFER,null)}
 resolve(){const g=this.g,w=this.tw,h=this.th;g.bindFramebuffer(g.READ_FRAMEBUFFER,this.ms);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,this.rs);g.blitFramebuffer(0,0,w,h,0,0,w,h,g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT,g.NEAREST)}
 post(S,vp){const g=this.g,X=this.fx,Q=this.q,iv=M4.inv(vp);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.bindVertexArray(this.evao);const dr=(k,to,f)=>{const u=this.use(k,S,vp);g.bindFramebuffer(g.FRAMEBUFFER,to?to.f:null);g.viewport(0,0,to?to.W:this.tw,to?to.H:this.th);f(u);g.drawArrays(g.TRIANGLES,0,3)};
  dr('qb',Q[0],u=>{this.tex(0,this.shT);this.tex(1,this.cT);this.tex(2,this.dT);g.uniform1i(u.uSh,0);g.uniform1i(u.uScn,1);g.uniform1i(u.uDep,2);g.uniformMatrix4fv(u.uIV,false,iv);g.uniform1f(u.uRay,X.rag&&this.tier>0?1:0)});const bl=(a,b,x,y)=>dr('qg',b,u=>{this.tex(1,a.t);g.uniform1i(u.uScn,1);g.uniform2f(u.uD,x/a.W,y/a.H)});bl(Q[0],Q[1],1,0);bl(Q[1],Q[0],0,1);bl(Q[0],Q[2],1.5,1.5);bl(Q[2],Q[3],1.3,0);bl(Q[3],Q[2],0,1.3);bl(Q[2],Q[3],2,0);bl(Q[3],Q[2],0,2);
  let cur=this.cT,fi=6;const nx=()=>Q[fi=fi===6?7:6];
  if(X.ao||X.rt){dr('qa',Q[4],u=>{this.tex(1,cur);this.tex(2,this.dT);g.uniform1i(u.uScn,1);g.uniform1i(u.uDep,2);g.uniformMatrix4fv(u.uIV,false,iv);g.uniform2f(u.uPx,1/this.tw,1/this.th);g.uniform1f(u.uF,.5/Math.tan(S.fov/2));g.uniform1f(u.uRT,X.rt?1:0)});const bh=(a,b,x,y)=>dr('qh',b,u=>{this.tex(1,a.t);this.tex(2,this.dT);g.uniform1i(u.uScn,1);g.uniform1i(u.uDep,2);g.uniform2f(u.uD,x/a.W,y/a.H)});bh(Q[4],Q[5],1,0);bh(Q[5],Q[4],0,1);const t=nx();dr('qm',t,u=>{this.tex(1,cur);this.tex(3,Q[4].t);g.uniform1i(u.uScn,1);g.uniform1i(u.uBl,3);g.uniform1f(u.uRT,X.rt?1:0)});cur=t.t}
  const da=X.dof?S.st==='cat'?1:S.st==='title'?.55:S.st==='end'?1:S.zoom||S.drone.on?0:.5:0;if(da){const t=nx();dr('qd',t,u=>{this.tex(1,cur);this.tex(2,this.dT);g.uniform1i(u.uScn,1);g.uniform1i(u.uDep,2);g.uniform1f(u.uFoc,S.st==='play'||S.st==='pause'?Math.max(2,S.cd):Math.max(2,dist(S.eye,S.at)));g.uniform1f(u.uAmt,da);g.uniform1f(u.uAs,this.th/this.tw)});cur=t.t}
  const sp=mad(S.eye,this.sun,600),m=vp,cw=m[3]*sp[0]+m[7]*sp[1]+m[11]*sp[2]+m[15],fl=X.fla&&cw>0&&!S.pal.moon?[(m[0]*sp[0]+m[4]*sp[1]+m[8]*sp[2]+m[12])/cw*.5+.5,(m[1]*sp[0]+m[5]*sp[1]+m[9]*sp[2]+m[13])/cw*.5+.5,1]:[0,0,0],last=X.aa?Q[8]:null;dr('qc',last,u=>{g.uniform4f(u.uFl,...fl,0);g.uniform1f(u.uCA,X.ca?1:0);g.uniform1f(u.uAs,this.tw/this.th);this.tex(1,cur);this.tex(2,this.dT);this.tex(3,Q[0].t);this.tex(4,Q[2].t);g.uniform1i(u.uScn,1);g.uniform1i(u.uDep,2);g.uniform1i(u.uBl,3);g.uniform1i(u.uBl2,4);g.uniformMatrix4fv(u.uIV,false,iv);g.uniformMatrix4fv(u.uPV,false,S.cutc||!this.pv?vp:this.pv);g.uniform1f(u.uMot,X.mot?.75:0);g.uniform1f(u.uNear,S.cd+.9);g.uniform1f(u.uSpd,X.mot?S.spd||0:0);g.uniform1f(u.uBlo,X.blo?1:0);g.uniform1f(u.uRay,X.rag&&this.tier>0?1:0)});if(last)dr('qx',null,u=>{this.tex(1,last.t);g.uniform1i(u.uScn,1);g.uniform2f(u.uPx,1/this.tw,1/this.th)});g.enable(g.DEPTH_TEST)}
 project(p){const m=this.vp,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5,.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5,w]}}

// ---- Ora del giorno: le tinte sfumano, sole e luna girano davvero
const HKEY=[[0,4],[4.6,4],[6.1,0],[8.5,3],[16,3],[18.2,1],[19.9,4],[24,4]];
function sky(h,B){h=((h%24)+24)%24;let i=0;while(i<HKEY.length-2&&h>HKEY[i+1][0])i++;const[a0,a]=HKEY[i],[b0,b]=HKEY[i+1],t=sstep(0,1,(h-a0)/(b0-a0)),A=PAL[a],C=PAL[b],o={n:h<5||h>=20?'Notte':h<8?'Alba':h<17?'Giorno':'Tramonto',h};for(const k of['sunC','sky','gnd','fog','haze','zen','cloud','deep','shal'])o[k]=vmix(A[k],C[k],t);o.fd=mix(A.fd,C.fd,t);o.night=mix(A.night||0,C.night||0,t);
 const day=h>5.45&&h<19,u=day?(h-5.45)/13.55:((h<12?h+24:h)-19)/10.45,an=u*Math.PI,el=Math.sin(an);o.moon=!day;o.sun=[Math.cos(an)*.85,Math.max(.06,el*.95),day?-.46:-.6];o.sunC=mul(o.sunC,sstep(0,.16,el));if(!day)o.sunC=mix3(o.sunC,PAL[4].sunC,sstep(0,.2,el)*.0);if(B){const q=B.tint;for(const k of['sky','fog','haze','gnd'])o[k]=o[k].map((x,i)=>x*q[i]);o.sunC=o.sunC.map((x,i)=>x*(1+(q[i]-1)*.5));o.fd*=mix(B.fog,1,.25)*(1+.35*(h>4.5&&h<8?1-Math.abs(h-6.2)/1.8:0))}return o}
const mix3=(a,b,t)=>vmix(a,b,t);

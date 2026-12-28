// Personaje de la serie en 3D: negro, línea blanca interior, borde negro exterior.
import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const U={uX:{value:0},uScan:{value:99},uMus:{value:[0,1,2,3].map(()=>new T.Vector4(0,-9,0,.1))},uMusC:{value:[0,1,2,3].map(()=>V(0,0,0))},
 uAbs:{value:new T.Vector4(1,.8,.3,0)},uAbsN:{value:8},uLine:{value:V(1,1,1)},uTex:{value:null},uPx:{value:.0012},uT:{value:0},uGlow:{value:new T.Vector4(1,.75,.3,0)},uDor:{value:new T.Vector4(0,0,0,0)},uBic:{value:new T.Vector4(0,0,0,0)},uAnt:{value:new T.Vector4(0,0,0,0)}};
// textura del torso: R = líneas grises, G = bloques del abdomen, B = número de bloque
function torsoTex(){const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1024,1024);
 g.globalCompositeOperation='lighter';const X=a=>512+a*1024/(2*Math.PI),Y=v=>1024*(1-v);g.lineCap='round';g.lineJoin='round';
 g.strokeStyle='#f00';g.lineWidth=8;const l=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke()};
 l([[0,.2],[0,.84]]);for(const s of[-1,1]){l([[s*.55,.17],[s*.62,.3],[s*.6,.45],[s*.66,.57]]);for(const v of[.29,.39,.49])l([[s*.05,v],[s*.3,v+.012],[s*.52,v-.004]]);
  g.beginPath();g.moveTo(X(s*.12),Y(.66));g.bezierCurveTo(X(s*.5),Y(.58),X(s*1.0),Y(.62),X(s*1.15),Y(.78));g.stroke()}
 let n=0;for(let r=0;r<4;r++)for(const s of[-1,1]){n++;const v=[.51,.41,.31,.2][r],h=r==3?.08:.075;g.fillStyle=`rgb(0,255,${n*28})`;g.beginPath();g.roundRect(Math.min(X(s*.06),X(s*.5)),Y(v+h),X(.5)-X(.06),h*1024,12);g.fill()}
 const t=new T.CanvasTexture(c);t.anisotropy=8;return t}
const vs=`varying vec3 vN,vW;varying vec2 vU;uniform float uE,uPx;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vU=uv;
 float d=length(w.xyz-cameraPosition);w.xyz+=vN*uE*uPx*min(d,9.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const fsB=`varying vec3 vN,vW;varying vec2 vU;uniform float uX,uScan,uTorso,uAbsN,uT;uniform vec4 uMus[4];uniform vec3 uMusC[4];uniform vec4 uAbs,uGlow,uDor,uBic,uAnt;
 vec3 mz(vec3 c,vec4 u,float sd,float fb){float m=smoothstep(0.,.035,sd);vec3 q=u.rgb*(.62+.38*smoothstep(-.2,.35,sin(fb)));q=mix(vec3(.004),q,smoothstep(.02,.085,sd));return mix(c,q,m*u.a);}
uniform sampler2D uTex;
 void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float f=1.-max(0.,dot(n,v));
 vec4 t=uTorso>.5&&uTorso<1.5?texture2D(uTex,vU):vec4(0.);
 vec3 c=vec3(.0032)+vec3(.018,.021,.03)*pow(max(0.,dot(n,normalize(vec3(-.4,.9,.5)))),3.);c=mix(c,vec3(.27),t.r);
 float x=uX*step(vW.x,uScan);vec3 cx=vec3(.006,.05,.1)+vec3(.2,.85,1.)*pow(f,2.2)*.8+vec3(.1,.45,.6)*t.r;c=mix(c,cx,x);
 for(int i=0;i<4;i++){float d=distance(vW,uMus[i].xyz)/uMus[i].w;float m=1.-smoothstep(.55,1.,d);float fb=.72+.28*sin((vU.x*46.+vU.y*7.));c=mix(c,uMusC[i]*fb,m*clamp(length(uMusC[i])*1.4,0.,.95));}
 float an=abs(vU.x-.5)*2.;
 if(uTorso>.5&&uTorso<1.5){float lo=mix(.9,.36,smoothstep(.12,.72,vU.y));float sd=min(min(an-lo,.955-an),min(vU.y-.1,.86-vU.y));c=mz(c,uDor,sd,(an*1.3+vU.y*.9)*52.);}
 if(uTorso>1.5){float q=(vU.y-.29)/.2;c=mz(c,uBic,(1.-q*q)*.5,vU.x*70.);q=(vU.y-.67)/.17;c=mz(c,uAnt,(1.-q*q)*.5,vU.x*70.+vU.y*20.);}
 float k=step(t.b*255./28.,uAbsN+.5)*smoothstep(.4,.8,t.g);float fb=.75+.25*sin(vU.y*420.);c=mix(c,uAbs.rgb*fb,k*uAbs.a);
 c+=uGlow.rgb*uGlow.a*pow(f,4.);
 gl_FragColor=vec4(c,0.);}`;
const fsH=`varying vec3 vW;uniform vec3 uLine;uniform float uX,uScan,uW;void main(){vec3 c=mix(vec3(.0015),uLine,uW);float x=uX*step(vW.x,uScan);c=mix(c,vec3(.2,.87,1.)*uW,x);gl_FragColor=vec4(c,0.);}`;
const SEG=30;
class Loft{ // tubo suave alrededor de una curva
 constructor(ch,rings,torso){this.R=rings;this.N=rings+13;const g=this.g=new T.BufferGeometry(),n=this.N*(SEG+1);
  this.p=new Float32Array(n*3);this.n=new Float32Array(n*3);const uv=new Float32Array(n*2),ix=[];
  for(let i=0;i<this.N;i++)for(let j=0;j<=SEG;j++){const k=i*(SEG+1)+j;uv[k*2]=j/SEG;uv[k*2+1]=cl((i-6)/(rings));if(i<this.N-1&&j<SEG)ix.push(k,k+1,k+SEG+1,k+1,k+SEG+2,k+SEG+1)}
  g.setAttribute('position',new T.BufferAttribute(this.p,3));g.setAttribute('normal',new T.BufferAttribute(this.n,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);
  ch.add(g,torso)}
 set(P,D,R,rad){ // P puntos, D tangentes, R eje lateral, rad(v)->[rx,ry]
  const m=P.length-1;let k=0;const rs=[];
  for(let i=0;i<this.N;i++){let q=i-6,a=0,v;if(q<0){a=(q/6)*Math.PI/2;q=0}else if(q>this.R){a=(q-this.R)/6*Math.PI/2;q=this.R}v=q/this.R;
   const f=v*m,i0=Math.min(m-1,Math.floor(f)),w=f-i0,c=P[i0].clone().lerp(P[i0+1],w),d=D[i0].clone().lerp(D[i0+1],w).normalize();
   const r=R.clone().addScaledVector(d,-R.dot(d)).normalize(),b=d.clone().cross(r);const[rx,ry]=rad(v);const ca=Math.cos(a),sa=Math.sin(a),h=Math.min(rx,ry);
   c.addScaledVector(d,h*sa);const e=.01,r1=rad(Math.min(1,v+e)),r0=rad(Math.max(0,v-e)),len=this.len||1,sl=a?0:-(r1[0]-r0[0])/(2*e*len);
   for(let j=0;j<=SEG;j++){const th=(j/SEG-.5)*2*Math.PI,x=Math.sin(th),y=-Math.cos(th); // th=0 -> frente (-b)
    const px=r.x*x*rx*ca+b.x*y*ry*ca,py=r.y*x*rx*ca+b.y*y*ry*ca,pz=r.z*x*rx*ca+b.z*y*ry*ca;
    this.p[k]=c.x+px;this.p[k+1]=c.y+py;this.p[k+2]=c.z+pz;
    let nx=r.x*x/rx+b.x*y/ry,ny=r.y*x/rx+b.y*y/ry,nz=r.z*x/rx+b.z*y/ry;const l=Math.hypot(nx,ny,nz)||1;const s=a?sa:sl;
    nx=nx/l*ca+d.x*s;ny=ny/l*ca+d.y*s;nz=nz/l*ca+d.z*s;const l2=Math.hypot(nx,ny,nz)||1;this.n[k]=nx/l2;this.n[k+1]=ny/l2;this.n[k+2]=nz/l2;k+=3}}
  this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=true}}
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const prof=(a,v)=>{v=cl(v)*(a.length-1);const i=Math.min(a.length-2,Math.floor(v)),t=v-i,s=t*t*(3-2*t);return a[i]+(a[i+1]-a[i])*s};
export class Personaje{
 constructor(scene){this.root=new T.Group();scene.add(this.root);U.uTex.value=torsoTex();
  this.mb=t=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fsB,uniforms:{...U,uE:{value:0},uTorso:{value:t}}});
  this.mB0=this.mb(0);this.mB1=this.mb(1);this.mB2=this.mb(2);const h=(e,w)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fsH,side:T.BackSide,uniforms:{...U,uE:{value:e},uW:{value:w}}});
  this.w=h(4.2,1);this.k=h(9,0);
  this.torso=new Loft(this,26,1);this.arm=[new Loft(this,30,2),new Loft(this,30,2)];this.leg=[new Loft(this,34),new Loft(this,34)];this.foot=[new Loft(this,10),new Loft(this,10)];
  this.head=new T.Group();this.root.add(this.head);this.HR=.168;this.add(new T.SphereGeometry(this.HR,48,32),0,this.head);
  const r=this.HR*1.035,pg=new T.PlaneGeometry(.17,.17,14,14),a=pg.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i)/r,y=(a.getY(i)-.055)/r;const p=V(Math.sin(x)*Math.cos(y),Math.sin(y),Math.cos(x)*Math.cos(y)).multiplyScalar(r);a.setXYZ(i,p.x,p.y,p.z)}
  this.mt={};for(const m of['pain','open','flat','smile','win'])this.mt[m]=mouth(m);
  this.mouth=new T.Mesh(pg,new T.MeshBasicMaterial({map:this.mt.flat,transparent:true}));this.head.add(this.mouth)}
 add(g,torso,par){for(const m of[[this.mB0,this.mB1,this.mB2][torso|0],this.w,this.k]){const o=new T.Mesh(g,m);o.frustumCulled=false;if(m!==this.w&&m!==this.k)o.castShadow=true;(par||this.root).add(o)}}
 poly(l,A,J,C,R,rad){ // dos huesos con la articulación redondeada
  const u=J.clone().sub(A),w=C.clone().sub(J),lu=u.length(),lw=w.length();u.normalize();w.normalize();const f=Math.min(lu,lw)*.32,P=[],D=[],n=26,a=J.clone().addScaledVector(u,-f),b=J.clone().addScaledVector(w,f);
  for(let i=0;i<=n;i++){const t=i/n;let p,d;if(t<.38){p=A.clone().lerp(a,t/.38);d=u.clone()}else if(t>.62){p=b.clone().lerp(C,(t-.62)/.38);d=w.clone()}else{const s=(t-.38)/.24;p=a.clone().multiplyScalar((1-s)**2).addScaledVector(J,2*s*(1-s)).addScaledVector(b,s*s);d=u.clone().multiplyScalar(1-s).addScaledVector(w,s)}P.push(p);D.push(d.normalize())}
  l.len=lu+lw;l.set(P,D,R,rad)}
 ik(A,G,pole,l1,l2){const d=G.clone().sub(A);let L=d.length();const mx=(l1+l2)*.9995;if(L>mx){G=A.clone().addScaledVector(d,mx/L);L=mx}d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(1e-6,l1*l1-x*x));
  const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return{J:A.clone().addScaledVector(d,x).addScaledVector(p,h),C:G,R:d.clone().cross(p).normalize()}}
 set(q,g=0,m='flat'){
  const Uv=q.U.clone().normalize(),F=q.F.clone().addScaledVector(Uv,-q.F.dot(Uv)).normalize(),R=Uv.clone().cross(F),L=.52,N=q.P.clone().addScaledVector(Uv,L),bow=q.bow||0;
  const C=q.P.clone().lerp(N,.5).addScaledVector(F,bow*2),P=[],D=[];for(let i=0;i<=20;i++){const s=i/20;P.push(q.P.clone().multiplyScalar((1-s)**2).addScaledVector(C,2*s*(1-s)).addScaledVector(N,s*s));D.push(C.clone().sub(q.P).multiplyScalar(1-s).add(N.clone().sub(C).multiplyScalar(s)).normalize())}
  const G=1+.1*g;this.torso.len=L;
  this.torso.set(P,D,R,v=>[prof([.12,.142,.128,.122,.135,.165*G,.18*G,.165*G,.1],v),prof([.095,.1,.09,.085,.095,.11*G,.113*G,.1,.08],v)]);
  this.pos={P:q.P.clone(),N:N.clone(),R,F,U:Uv};this.pos.mid=P[8].clone();
  for(const[i,s]of[[0,-1],[1,1]]){const sh=q.P.clone().addScaledVector(Uv,.445).addScaledVector(R,s*.178*G).addScaledVector(F,bow*.4);
   const a=this.ik(sh,q['h'+i],q['e'+i],.285,.265);this.poly(this.arm[i],sh,a.J,a.C,a.R,v=>{const r=prof([.066*G,.062*G,.052*G,.046,.047*G,.04,.036,.05],v);return[r,r]});
   const hp=q.P.clone().addScaledVector(R,s*.078).addScaledVector(Uv,.01),b=this.ik(hp,q['a'+i],q['k'+i],.43,.43);
   this.poly(this.leg[i],hp,b.J,b.C,b.R,v=>{const r=prof([.088,.084,.072,.059,.06,.052,.042,.041],v);return[r,r]});
   const td=q['t'+i].clone().normalize(),A=b.C;const f0=A.clone().addScaledVector(td,-.03).add(q['o'+i]||V(0,0,0)),FP=[],FD=[];for(let k=0;k<=8;k++){FP.push(f0.clone().addScaledVector(td,k/8*.17));FD.push(td)}
   this.foot[i].len=.17;const fr=Math.abs(td.y)>.8?V(0,0,1):V(0,1,0).cross(td).normalize();this.foot[i].set(FP,FD,fr,v=>[prof([.046,.05,.056,.05],v),.043]);
   this.pos['sh'+i]=sh;this.pos['el'+i]=a.J;this.pos['h'+i]=a.C;this.pos['kn'+i]=b.J;this.pos['an'+i]=b.C}
  const hc=N.clone().add(q.H);this.head.position.copy(hc);this.pos.head=hc;const up=(q.up||V(0,1,0)).clone();this.head.up.copy(up);this.head.lookAt(hc.clone().add(q.look));this.mouth.material.map=this.mt[m]}}
function mouth(k){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);g.lineCap=g.lineJoin='round';g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=13;g.beginPath();
 if(k=='pain'){g.roundRect(-72,-30,144,60,24);g.fill();g.strokeStyle='#0a0a0c';g.lineWidth=7;g.beginPath();g.moveTo(-60,0);g.lineTo(60,0);for(const x of[-36,-12,12,36]){g.moveTo(x,-19);g.lineTo(x,19)}g.stroke()}
 if(k=='open'){g.ellipse(0,0,30,42,0,0,7);g.stroke()}
 if(k=='flat'){g.moveTo(-42,0);g.lineTo(42,0);g.stroke()}
 if(k=='smile'){g.moveTo(-54,-12);g.quadraticCurveTo(0,44,54,-12);g.stroke()}
 if(k=='win'){g.moveTo(-70,-34);g.lineTo(70,-34);g.bezierCurveTo(64,60,-64,60,-70,-34);g.closePath();g.fill();g.stroke()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
// ---------- poses ----------
const lift=o=>o;
export function plancha({x=0,z=.45,sag=0,j=0,look=V(.62,-.2,.8),br=0}={}){ // cabeza hacia +x, apoyado en antebrazos
 const sh=V(x+.53,.335+br*.006+j*.004,z),an=V(x-.755,.125,z),d=sh.clone().sub(an).normalize(),U=d.clone(),P=sh.clone().addScaledVector(d,-.445);P.y-=sag*.13-j*.006;const Ut=sh.clone().sub(P).normalize();
 const q={P,U:Ut,F:V(0,-1,0),bow:sag*.05,H:Ut.clone().multiplyScalar(.13).add(V(.03,.075-sag*.05,0)),look};
 for(const[i,s]of[[0,1],[1,-1]]){q['h'+i]=V(x+.80,.052,z+s*.15);q['e'+i]=V(-.25,-1,0);q['a'+i]=V(x-.755,.125,z+s*.085);q['k'+i]=V(0,-1,0);q['t'+i]=V(.2,-1,0);q['o'+i]=V(-.012,.055,0)}
 // codo exactamente bajo el hombro
 return q}
export function pie({x=0,z=.35,yaw=0,arms='lado',k=0,lean=0,y=0}={}){const r=(a,b,c)=>V(a*Math.cos(yaw)+c*Math.sin(yaw),b,-a*Math.sin(yaw)+c*Math.cos(yaw)),P=V(x,.94+y-k*.12,z);
 const q={P,U:r(0,1,lean).normalize(),F:r(0,-lean,1),H:r(0,.145,.0+lean*.1),look:r(0,-.03,1)};
 for(const[i,s]of[[0,-1],[1,1]]){q['a'+i]=V(x,.085+y,z).add(r(s*.13,0,0));q['k'+i]=r(s*.25,0,1);q['t'+i]=r(s*.35,0,1);q['o'+i]=V(0,-.04,0);
  const A={lado:[[s*.27,-.12,.05],[s*.3,-.3,-1]],cruz:[[-s*.09,.30+(s>0?.035:-.02),.17+(s>0?.05:0)],[s*1,-1.1,.25]],musculo:[[s*.30,.68,.05],[s*1,-.35,.1]],arriba:[[s*.34,.94,.02],[s*1,.1,0]],barriga:[[s*.05,.12,.17],[s*1,-.2,-.1]]}[arms];
  q['h'+i]=P.clone().add(r(...A[0]));q['e'+i]=r(...A[1])}return q}
export function cama({a=0,x=-1.62,y=.64,z=-.72,arms=0}={}){const q={P:V(x,y,z),U:V(0,Math.sin(a),-Math.cos(a)),F:V(0,Math.cos(a),Math.sin(a)),bow:-.02*Math.sin(a)*2,look:V(.75,.55+a*.2,.25+a*.6),up:V(0,.35+a,-1)};q.H=q.U.clone().multiplyScalar(.14).addScaledVector(q.F,.02);
 for(const[i,s]of[[0,-1],[1,1]]){q['h'+i]=arms?q.P.clone().add(V(s*.08,.13,-.16)):q.P.clone().add(V(s*.3,-.03,.02+a*.1));q['e'+i]=arms?V(s,.2,0):V(s*.6,.3,-.6);q['a'+i]=V(x+s*.1,y-.02,z+.85);q['k'+i]=V(0,1,0);q['t'+i]=V(s*.3,1,.25);q['o'+i]=V(0,0,.02)}return q}
export function mezcla(p,q,k){const o={bow:(p.bow||0)*(1-k)+(q.bow||0)*k,up:(p.up||V(0,1,0)).clone().lerp(q.up||V(0,1,0),k)};for(const n of['P','U','F','H','look','h0','h1','e0','e1','a0','a1','k0','k1','t0','t1','o0','o1'])o[n]=(p[n]||V(0,0,0)).clone().lerp(q[n]||V(0,0,0),k);return o}
// sentadilla búlgara hacia +x; k: 0 arriba, 1 abajo; pierna: 0 trabaja la cercana, 1 la lejana
export function bulgara({k=0,j=0,z=.45,pierna=0,lean=.12,valgo=0}={}){const P=V(-.06-k*.07+j*.004,.87-k*.37+j*.004,z),l=lean+k*.16,q={P,U:V(Math.sin(l),Math.cos(l),0),F:V(Math.cos(l),-Math.sin(l),0),look:V(.6,-.05,.8)};q.H=q.U.clone().multiplyScalar(.145).add(V(.015,0,0));
 for(const[i,s]of[[0,1],[1,-1]]){q['h'+i]=P.clone().addScaledVector(q.U,.36).addScaledVector(q.F,.21).add(V(0,0,s*.035));q['e'+i]=V(-.1,-1,s*.75);
  if(i==pierna){q['a'+i]=V(.2,.085,z+s*.09);q['k'+i]=V(1,.1,s*(.12-valgo));q['t'+i]=V(1,0,s*.08);q['o'+i]=V(0,-.04,0)}
  else{q['a'+i]=V(-.70,.505,z+s*.09);q['k'+i]=V(.35,-1,0);q['t'+i]=V(-1,-.12,0);q['o'+i]=V(-.02,-.012,0)}}return q}
// agacharse a recoger algo; d: 0 de pie, 1 mano en el suelo
export function agacha({d=0,x=0,z=.4,yaw=.5,alto=0}={}){const r=(a,b,c)=>V(a*Math.cos(yaw)+c*Math.sin(yaw),b,-a*Math.sin(yaw)+c*Math.cos(yaw)),a=d*1.05,P=V(x,.94-d*.5,z).add(r(0,0,-.16*d));
 const q=pie({x,z,yaw});q.P=P;q.U=r(0,Math.cos(a),Math.sin(a));q.F=r(0,-Math.sin(a),Math.cos(a));q.H=q.U.clone().multiplyScalar(.145).add(r(0,.03*d,.02));q.look=r(.05,-.25*d,1);
 const S1=V(x,0,z).add(r(.1,0,.36));q.h1=P.clone().add(r(.22,.42,.36)).lerp(S1.setY(.09),d);q.h1.lerp(P.clone().add(r(.34,.96,.04)),alto);q.e1=r(1,-.4,-.2);q.h0=P.clone().add(r(-.2,.02,.1+.1*d)).lerp(P.clone().add(r(-.34,.94,.02)),alto);q.e0=r(-1,.1,-.4);return q}

// dominada en una barra a 2,2 m. k: 0 colgado, 1 mentón sobre la barra; yaw 0 de frente, PI de espaldas
export const BARRA=2.2;
export function dominada({k=0,yaw=0,j=0,z=.45,rod=.35,banda=0,enc=0,mira=0}={}){const r=(a,b,c)=>V(a*Math.cos(yaw)+c*Math.sin(yaw),b,-a*Math.sin(yaw)+c*Math.cos(yaw)),B=V(0,BARRA,z),lean=.10+.14*k,P=B.clone().add(r(j*.012,-(.97-.50*k)+j*.006+enc*.05,-.10-.13*k-Math.sin(lean)*.25+.12*0));
 const q={P,U:r(j*.02,Math.cos(lean),-Math.sin(lean)*.3).normalize(),F:r(0,Math.sin(lean),1),look:r(mira+.05,.12+.1*k,1)};q.H=q.U.clone().multiplyScalar(.15).add(r(0,0,.015));
 for(const[i,s]of[[0,-1],[1,1]]){q['h'+i]=B.clone().add(r(s*.27,0,0));q['e'+i]=r(s*.8,-.75,.1);const f=banda&&i==1;q['a'+i]=P.clone().add(f?r(s*.03,-.62,.36):r(s*.085,-.85+rod*.12,-rod*.42));q['k'+i]=r(s*.1,.15,1);q['t'+i]=f?r(0,-.35,1):r(s*.15,-1,.1);q['o'+i]=f?V(0,-.03,0):V(0,0,0)}return q}
export function trexPose({x=0,z=.4,yaw=.45,alza=0}={}){const q=pie({x,z,yaw}),r=(a,b,c)=>V(a*Math.cos(yaw)+c*Math.sin(yaw),b,-a*Math.sin(yaw)+c*Math.cos(yaw));for(const[i,s]of[[0,-1],[1,1]]){q['h'+i]=q.P.clone().add(r(s*.12,.30+alza*.12,.25));q['e'+i]=r(s*.25,-1,-.35)}return q}

// parado de manos. k: 0 brazos estirados, 1 cabeza en el piso; yaw: hacia dónde mira; inc: inclinación hacia la pared
export function manos({k=0,x=0,z=.45,yaw=Math.PI/2,inc=.05,j=0,mira=.8,abre=.07,dob=0}={}){const r=(a,b,c)=>V(a*Math.cos(yaw)+c*Math.sin(yaw),b,-a*Math.sin(yaw)+c*Math.cos(yaw));
 const q={U:r(j*.02,-Math.cos(inc),Math.sin(inc)).normalize(),F:r(0,Math.sin(inc),Math.cos(inc)),up:V(0,-1,0)},R=q.U.clone().cross(q.F),B=V(x,.055,z),S=B.clone().add(r(j*.012,.535-.205*k,-.03+.02*k));
 q.P=S.addScaledVector(q.U,-.445);q.H=q.U.clone().multiplyScalar(.14).addScaledVector(q.F,.02);q.look=r(0,.08,1).add(V(0,0,mira));
 for(const[i,s]of[[0,-1],[1,1]]){q['h'+i]=B.clone().addScaledVector(R,s*.25);q['e'+i]=R.clone().multiplyScalar(s*.9).addScaledVector(q.F,.55);q['a'+i]=q.P.clone().addScaledVector(q.U,-.85+dob*.12).addScaledVector(R,s*abre).add(r(j*.02,0,-dob*.3));q['k'+i]=q.F.clone();q['t'+i]=r(0,1,.12);q['o'+i]=V(0,.02,0)}return q}
// lagartija en V: manos en el piso y cadera arriba. pies: altura del apoyo; avanza hacia +x
export function enV({k=0,x=.33,z=.45,pies=0,j=0,mira=1.7}={}){const a=(pies?1.42:.95)-.10*k,q={U:V(Math.cos(a),-Math.sin(a),0),F:V(-Math.sin(a),-Math.cos(a),0),up:V(.25,-1,0)},R=q.U.clone().cross(q.F),B=V(x,.055,z),S=B.clone().add(V((pies?-.02:-.10)+.09*k,.52-.21*k+j*.004,0));
 q.P=S.addScaledVector(q.U,-.445);q.H=q.U.clone().multiplyScalar(.14).addScaledVector(q.F,.02);q.look=V(-.55,-.1,mira);
 for(const[i,s]of[[0,-1],[1,1]]){q['h'+i]=B.clone().addScaledVector(R,s*.24);q['e'+i]=R.clone().multiplyScalar(s*.8).add(V(-.6,.1,0));q['a'+i]=V(pies?x-.80:x-.72,pies+.12,z).addScaledVector(R,s*.08);q['k'+i]=V(.3,-1,0);q['t'+i]=V(.75,-.6,0);q['o'+i]=V(0,0,0)}return q}

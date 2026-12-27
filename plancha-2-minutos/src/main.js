import * as T from 'three';
import{crear,fmt}from'./cuarto.js';
import{Personaje,U,plancha,pie,cama,mezcla}from'./personaje.js';
import{post}from'./post.js';
const W=1080,H=1920,B=.48,FPS=30,V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,t)=>a+(b-a)*t,S=Math.sin,PI=Math.PI,rnd=i=>{const x=S(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const eo=t=>1-Math.pow(1-cl(t),3),io=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},back=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)},seg=(b,a,d)=>cl((b-a)/d);
const ROJO='#FF5A55',CEL='#7DF0FF',ORO='#FFCF5C',BL='#fff';
const CUENTA=''; // usuario de TikTok, por ejemplo '@miusuario'
const MSG='NO, PERO EMPIEZO HOY';
const cvs=document.getElementById('c'),c=cvs.getContext('2d');let R,sc,cam,rm,ch,PP,sw,poolS,dust,rays,shad,cards=[];
const E={};
function init(){R=new T.WebGLRenderer({canvas:document.createElement('canvas'),antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
 sc=new T.Scene();sc.background=new T.Color('#0d0f1c');cam=new T.PerspectiveCamera(40,W/H,.05,30);rm=crear(sc);ch=new Personaje(sc);PP=post(T,R,W,H);
 const sg=new T.SphereGeometry(.011,10,8);poolS=[...Array(26)].map(()=>{const m=new T.Mesh(sg,new T.MeshBasicMaterial({color:new T.Color('#8fe9ff')}));m.visible=false;sc.add(m);return m});
 const dg=new T.BufferGeometry(),n=170,p=new Float32Array(n*3);dg.setAttribute('position',new T.BufferAttribute(p,3));dust=new T.Points(dg,new T.PointsMaterial({size:.011,map:(()=>{const k=document.createElement('canvas');k.width=k.height=32;const g=k.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32);return new T.CanvasTexture(k)})(),color:'#ffdca0',transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending}));dust.frustumCulled=false;sc.add(dust);
 const rc=document.createElement('canvas');rc.width=rc.height=1024;const g=rc.getContext('2d');g.translate(512,512);for(let i=0;i<18;i++){g.save();g.rotate(i*PI/9);const q=g.createLinearGradient(0,0,512,0);q.addColorStop(0,'rgba(255,190,80,.75)');q.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(512,-48);g.lineTo(512,48);g.fill();g.restore()}
 const rt=new T.CanvasTexture(rc);rt.colorSpace=T.SRGBColorSpace;rays=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:rt,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));rays.visible=false;sc.add(rays)}
// ---------- cámara ----------
const K=(b,ks,ease=io)=>{let i=0;while(i<ks.length-1&&b>=ks[i+1][0])i++;const a=ks[i],n=ks[i+1];if(!n)return a.slice(1);const t=ease((b-a[0])/(n[0]-a[0]));return a.slice(1).map((v,j)=>Array.isArray(v)?v.map((x,k)=>L(x,n[j+1][k],t)):L(v,n[j+1],t))};
// órbita: [blanco], distancia, giro°, altura°, fov, ladeo
const orb=(b,ks,e)=>{const[q,d,y,p,f=40,r=0]=K(b,ks,e),a=y*PI/180,h=p*PI/180;return{l:q,p:[q[0]+d*S(a)*Math.cos(h),q[1]+d*S(h),q[2]+d*Math.cos(a)*Math.cos(h)],f,r}};
const pr=v=>{const q=v.clone().project(cam);return[(q.x*.5+.5)*W,(-q.y*.5+.5)*H]};
// ---------- texto ----------
const txt=(s,x,y,z,col=BL,al='center',bw=.2,f='Anton')=>{c.font=`${z}px ${f}`;c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(bw){c.strokeStyle='#07070b';c.lineWidth=z*bw;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
const at=(x,y,k,r,f)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);f();c.restore()};
const rr=(x,y,w,h,r,f,s,lw)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}};
function titulo(ls,b,o={}){const k=o.fijo?1:L(.55,1,back(b/.4)),sz=ls.map(l=>{c.font='100px Anton';return Math.min(o.max||172,880/c.measureText(l[0]).width*100)});let y=(o.y||(ls.length>1?285:350));const y0=y;at(540,y0,k,0,()=>{let yy=0;ls.forEach((l,j)=>{txt(l[0],0,yy,sz[j],l[1]||BL);yy+=sz[j]*.62+(sz[j+1]||0)*.62+8})})}
const pop=(s,x,y,z,col,b,r=0)=>{if(b<0)return;at(x,y,L(.2,1,back(b/.35)),r,()=>txt(s,0,0,z,col))};
const chk=(x,y,b)=>{if(b<0)return;at(x,y,L(.1,1,back(b/.4)),0,()=>{c.beginPath();c.arc(0,0,62,0,7);c.fillStyle='#22c55e';c.fill();c.lineWidth=10;c.strokeStyle='#07070b';c.stroke();c.beginPath();c.moveTo(-28,2);c.lineTo(-8,24);c.lineTo(30,-20);c.lineWidth=15;c.lineCap='round';c.lineJoin='round';c.strokeStyle='#fff';c.stroke()})};
function hud(d,s,o={}){const x=48,y=o.y||700;c.globalAlpha=o.a??1;rr(x,y,330,158,20,'rgba(9,10,18,.82)');txt(o.tit||`DÍA ${d} / 30`,x+24,y+34,27,'#c9cfe2','left',0,'JB');txt(o.v||fmt(s),x+22,y+88,66,o.col||BL,'left',0);if(!o.v){c.font='66px Anton';const w=c.measureText(fmt(s)).width;txt('/ 2:00',x+34+w,y+96,36,'#8d95ad','left',0)}rr(x+24,y+132,282,10,5,'#2c3146');rr(x+24,y+132,Math.max(10,282*cl(o.p??s/120)),10,5,o.col||ORO);c.globalAlpha=1}
const etiqueta=(s,v,dx,dy,b,col=CEL)=>{if(b<0)return;const[x,y]=pr(v),k=eo(b/.35);c.strokeStyle='#07070b';c.lineWidth=11;c.lineCap='round';for(const[cc,lw]of[['#07070b',12],['#fff',5]]){c.strokeStyle=cc;c.lineWidth=lw;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx*k,y+dy*k);c.stroke()}c.beginPath();c.arc(x,y,11,0,7);c.fillStyle='#fff';c.fill();if(b>.12)at(x+dx,y+dy+(dy<0?-42:42),L(.3,1,back((b-.12)/.35)),0,()=>txt(s,0,0,66,col))};
// ---------- detalles ----------
const sudor=(v,t,n,i0=0)=>{for(let i=0;i<n;i++){const m=poolS[i0+i],p=(t*(1.0+rnd(i)*.5)+rnd(i*3))%1,a=rnd(i+Math.floor(t*(1+rnd(i)*.5)+rnd(i*3))*7)*2*PI;m.visible=p<.75;m.position.set(v.x+Math.cos(a)*(.15+p*.16),v.y+.1+p*.3-p*p*.95,v.z+S(a)*(.15+p*.16));m.scale.set(1,1.5,1).multiplyScalar(1.15-p*.6)}};
const lineasTemblor=(v,t,k=1)=>{const[x,y]=pr(v);for(const s of[-1,1])for(let i=0;i<2;i++){c.beginPath();const d=(58+i*24+6*S(t*60+i))*k;c.arc(x,y,d,s>0?-.42:PI-.42,s>0?.42:PI+.42);c.lineWidth=7;c.strokeStyle='#07070b';c.lineCap='round';c.lineWidth=12;c.stroke();c.lineWidth=6;c.strokeStyle='#fff';c.stroke()}};
const mus=(i,v,r,col,k)=>{U.uMus.value[i].set(v.x,v.y,v.z,r);const q=new T.Color(col);U.uMusC.value[i].set(q.r*k,q.g*k,q.b*k)};
const hh=(t,k)=>[S(t*1.7)*.012*k+S(t*4.1)*.005*k,S(t*2.3+1)*.01*k+S(t*5.3)*.005*k];
const jit=(t,k)=>S(t*83)*k;
// ---------- escenas ----------  f(b,T,t): b tiempos desde el inicio, D duración
const PLAN=[4,4,2,2,2,2, 2,2,2,2,2,2,1,3,1,2,1, 4,4,8];
const P0=V(.05,.3,.45);
const tablero=(n0,n1,dia,ds)=>({w:ds,f(b,D){const p=eo(seg(b,.1,D*.75));E.bd=[n0,n1,p,dia];E.cam=orb(b,[[0,[rm.bx,1.75,rm.Z0],3.5,16,2,44],[D,[rm.bx,1.75,rm.Z0],3.05,-5,1,44]],eo);E.noch=1;ch.set(pie({x:5}));E.focus=2.6;E.ov=()=>titulo([['DÍA '+dia+(dia==30?'.':''),dia==30?ORO:BL]],b,{y:330,max:230})}});
const escenas=[
{w:0,f(b,D,t){ // gancho: recorrido por la habitación hasta el personaje
  E.cam=orb(b,[[0,[-.1,1.1,-.6],6.6,-24,13,42,-.03],[2.6,[0,.72,.4],4.75,36,13,42,0],[4,[0,.7,.45],4.5,42,13,42,0]]);ch.set(plancha({j:jit(t,.6),br:S(t*7)}),0,'flat');E.ov=()=>{titulo([['2 MINUTOS DE'],['PLANCHA AL DÍA',ORO]],b,{fijo:b<.4});if(b>1.2)hud(1,b*1.2,{a:eo((b-1.2)*3)})}}},
{w:0,f(b,D,t){ // escáner
  E.cam=orb(b,[[0,[0,.7,.45],4.5,42,13,42],[1.2,[.03,.62,.45],4.6,24,11,42],[4,[.05,.62,.45],4.7,-14,10,42]]);ch.set(plancha({br:S(t*7)}),0,'flat');const s=L(-1.1,1.3,io(seg(b,.2,1.5)));U.uX.value=1;U.uScan.value=s;E.dim=L(1,.16,eo(b/1));E.scan=b<1.8?s:null;const q=ch.pos;
  const M=[['PIERNAS',q.kn0.clone().add(V(.1,0,.06)),.2,-70,250,1.5],['ABDOMEN',q.mid.clone().add(V(0,-.05,.1)),.19,-20,-270,1.95],['HOMBROS',q.sh0.clone().add(V(0,0,.05)),.13,-40,330,2.4]];M.forEach((m,i)=>mus(i,m[1],m[2],['#ff4a3a','#ff7a1f','#ff4a3a'][i],1*eo((b-m[5]+.3)*2.5)));
  E.ov=()=>{titulo([['POR 30 DÍAS.']],b);M.forEach(m=>etiqueta(m[0],m[1],m[3],m[4],b-m[5]));}}},
{w:.0,f(b,D,t){ // dolor 1
  const z=[0,.5,1,1.5].reduce((a,h)=>a+(b>=h?Math.exp(-(b-h)*7):0),0);E.cam=orb(b,[[0,[.28,.62,.45],3.3,48,9,40,-.03],[2,[.36,.58,.45],2.75,40,7,40,.04]]);E.cam.f-=z*1.6;E.hh=3;ch.set(plancha({sag:.55+.1*S(b*3),j:jit(t,2.2),look:V(.5,-.25,.85)}),0,'pain');sudor(ch.pos.head,t,12);mus(0,ch.pos.mid.clone().add(V(0,0,.05)),.2,'#ff2a20',.5+.4*S(b*PI*2));E.red=.35;
  E.ov=()=>{titulo([['SEGUNDO 30:'],['TIEMBLAS.',ROJO]],b);lineasTemblor(ch.pos.kn0,t,1.25);hud(1,29+b*.8,{col:ROJO,y:690})}}},
{w:.0,f(b,D,t){ // el cronómetro va lento
  E.cam=orb(b,[[0,[.95,.42,.5],1.85,68,9,44,.03],[2,[.95,.40,.5],1.6,62,8,44,-.02]]);E.hh=2;ch.set(plancha({x:-.02,sag:.4,j:jit(t,2),look:V(1,-.02,.42)}),0,b>1?'open':'pain');sudor(ch.pos.head,t,10);E.crono=[b<.35?30:b<1.35?31:32,1];E.tel=1.12;E.focus=1.9;E.red=.3;E.ov=()=>titulo([['¡Y FALTA'],['MINUTO Y MEDIO!',ROJO]],b)}},
tablero(0,1,1,0),
{w:.12,f(b,D,t){ // DÍA 2: la cama gana
  const up=io(seg(b,.1,.75)),fall=Math.pow(seg(b,1.02,.2),2),a=up*(1-fall)*.62+ (b>1.22?.05*Math.exp(-(b-1.22)*5)*Math.abs(S((b-1.22)*14)):0);E.cam=orb(b,[[0,[-1.5,.95,-1.0],3.1,58,17,42],[1,[-1.5,.95,-1.02],2.75,54,16,42,.02],[1.2,[-1.5,.95,-1.02],2.75,54,16,42,-.05],[2,[-1.5,.95,-1.02],2.7,52,16,42,-.02]]);E.hh=1.5;
  ch.set(cama({a:a+(b<1.02?jit(t,.018)*up:0),arms:0}),0,b>1.02?'open':'pain');mus(0,ch.pos.mid.clone().add(V(0,.08,0)),.17,'#ff2a20',.85*eo(b*2));if(b<1.1)sudor(ch.pos.head,t,8);E.shk=b>1.2?Math.exp(-(b-1.2)*7):0;
  E.ov=()=>{titulo([['DÍA 2: NO PUEDES'],['NI LEVANTARTE.',ROJO]],b);pop('¡AY!',800,860,150,ROJO,b-1.05,.12);if(b>1.25)at(540,1430,L(.4,1,back((b-1.25)/.3)),0,()=>{rr(-290,-68,580,136,26,'#0b0c14','#fff',6);txt('CAMA 1 - 0 TÚ',0,4,84,ORO,'center',0)})}}},
{w:.3,f(b,D,t){ // drop
  E.cam=orb(b,[[0,[.1,.6,.45],3.6,66,10,42],[2,[.05,.68,.45],4.6,34,12,42]],eo);ch.set(plancha({sag:.12,br:S(t*7),j:jit(t,.7)}),.15,'pain');sudor(ch.pos.head,t,6);const d=Math.min(6,3+Math.floor(b*2));E.dia=d;E.ov=()=>{titulo([['PERO SIGUES'],['CADA DÍA.',ORO]],b);hud(d,L(46,64,b/2))}}},
{w:.34,f(b,D,t){ // técnica 1
  E.cam=orb(b,[[0,[.38,.48,.45],3.3,24,8,40],[2,[.44,.46,.45],2.75,6,6,40]],eo);ch.set(plancha({br:S(t*7)}),.2,'flat');mus(0,ch.pos.sh0.clone().add(V(0,0,.05)),.1,CEL,.9);mus(1,ch.pos.el0,.1,CEL,.9);paso(1,'CODOS BAJO','LOS HOMBROS',b,()=>{const p=pr(ch.pos.sh0.clone().add(V(0,.22,.08))),q=pr(V(ch.pos.sh0.x,.0,ch.pos.sh0.z+.08)),k=eo((b-.35)/.6);if(k>0)guia([p,[L(p[0],q[0],k),L(p[1],q[1],k)]]);chk(p[0]-190,p[1]-90,b-1)})}},
{w:.38,f(b,D,t){ // técnica 2
  const f=1-eo((b-.35)/.55);E.cam=orb(b,[[0,[.05,.6,.45],4.9,-8,7,42],[2,[.05,.6,.45],4.6,10,8,42]],eo);ch.set(plancha({sag:.8*f,br:S(t*7)}),.25,'flat');paso(2,'CUERPO','RECTO',b,()=>{const p=pr(V(-.86,.3,.5)),q=pr(ch.pos.sh0.clone().add(V(.1,.2,0))),k=eo((b-.8)/.5);if(k>0)guia([p,[L(p[0],q[0],k),L(p[1],q[1],k)]]);chk(540,p[1]-160,b-1.15)})}},
{w:.42,f(b,D,t){ // técnica 3
  E.cam=orb(b,[[0,[.24,.5,.45],3.9,34,5,40],[2,[.3,.47,.45],3.3,20,3,40]],eo);const k=.55+.45*S(b*PI*2);ch.set(plancha({br:S(t*7)}),.28,'smile');mus(0,ch.pos.mid.clone().add(V(-.02,-.05,.08)),.2,CEL,.5+.45*k);paso(3,'APRIETA','EL ABDOMEN',b,()=>{const[x,y]=pr(ch.pos.mid.clone().add(V(0,-.02,.1)));for(const s of[-1,1]){const d=150-26*k;at(x,y+s*d,1,s>0?PI:0,()=>flecha())}chk(x+250,y-190,b-1)})}},
tablero(1,7,7,.48),
{w:.5,f(b,D,t){ // el cuerpo se adapta
  E.cam=orb(b,[[0,[0,1.42,.35],3.1,-30,3,40],[2,[0,1.4,.35],2.6,14,2,40]],eo);const q=pie({arms:'lado'});ch.set(q,.4,'flat');U.uX.value=1;E.dim=.1;U.uAbs.value.set(.2,.95,1.1,.95);U.uAbsN.value=Math.floor(cl(b/1.5)*8.99);E.ov=()=>titulo([['TU ABDOMEN'],['SE HACE FUERTE.',CEL]],b)}},
tablero(7,14,14,.62),
{w:.78,f(b,D,t){ // el chiste se resuelve
  const A=cama({a:0}),q1=cama({a:.9}),X=pie({x:-.35,z:.35,yaw:.5,arms:'arriba'}),M=pie({x:-.9,z:-.1,yaw:.5,arms:'arriba',y:.2});M.a0.y=.78;M.a1.y=.7;M.k0=M.k1=V(.6,.3,.6);let p,g;
  if(b<.35)p=mezcla(A,q1,io(b/.35));else if(b<.75)p=mezcla(q1,M,io((b-.35)/.4)*1);else if(b<1.1)p=mezcla(M,pie({x:-.35,z:.35,yaw:.5,arms:'arriba',k:1}),Math.pow((b-.75)/.35,1.6));else p=pie({x:-.35,z:.35,yaw:.5,arms:'arriba',k:1-back((b-1.1)/.5)});
  ch.set(p,.5,b<.35?'flat':'win');E.cam=orb(b,[[0,[-1.3,1.15,-.8],3.6,46,14,42],[.7,[-.8,1.6,-.1],4.5,37,9,42],[1.1,[-.42,1.55,.3],4.7,30,8,42],[3,[-.35,1.45,.35],4.4,16,7,42]]);E.shk=b>1.1?.5*Math.exp(-(b-1.1)*7):0;E.ov=()=>{titulo([['DÍA 18: SALTAS'],['DE LA CAMA.',ORO]],b);if(b>1.35)at(845,1230,L(.4,1,back((b-1.35)/.3)),.05,()=>{rr(-205,-58,410,116,24,'#0b0c14','#fff',6);txt('CAMA 1 - 1 TÚ',0,4,60,ORO,'center',0)});chk(845,1375,b-1.65)}}},
tablero(14,21,21,.8),
{w:.88,f(b,D,t){ // épico
  E.cam=orb(b,[[0,[0,.65,.45],4.2,-42,12,42],[2,[0,.65,.45],4.6,34,11,42]],io);ch.set(plancha({br:S(t*5)*.4}),.8,'smile');E.lib=1;U.uGlow.value.w=.35;E.oro=.25;E.ov=()=>{titulo([['FIRME COMO'],['UNA MESA.',ORO]],b);hud(24,112)}}},
tablero(21,30,30,1),
{w:1,bw:1,f(b,D,t){ // total
  E.cam=orb(b,[[0,[0,.66,.45],5.3,40,17,42],[4,[0,.68,.45],4.6,30,11,42]],t=>t);ch.set(plancha({br:S(t*5)*.5}),.9,b>2.6?'smile':'flat');E.sat=b<2.6?0:eo((b-2.6)*1.2);E.crono=[120,0];const n=3600*eo(b/2.6);E.ov=()=>{c.globalAlpha=1-E.sat;c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(34,34,W-68,H-68);c.globalAlpha=1;titulo([['30 DÍAS ='],['1 HORA DE PLANCHA.',b>2.6?ORO:BL]],b);hud(30,0,{tit:'TOTAL',v:n>=3599?'60:00':fmt(n),p:n/3600,col:b>2.6?ORO:BL})}}},
{w:1,f(b,D,t){ // recompensa
  const A=pie({arms:'cruz'}),M=pie({arms:'musculo'});const k=b<2?0:back((b-2)/.45);ch.set(mezcla(A,M,k),1,b<2?'smile':'win');U.uAbs.value.set(1.0,.62,.12,b<2?.5*eo(b):.95);U.uGlow.value.w=.18;E.oro=.3;rays.visible=true;rays.position.set(0,1.35,-.9);rays.rotation.z=t*.25;rays.material.opacity=.3;E.cam=orb(b,[[0,[0,1.3,.35],3.0,-26,2,42],[.5,[0,1.32,.35],3.9,-18,3,42],[1.9,[0,1.32,.35],4.05,0,4,42],[2.2,[0,1.46,.35],3.2,8,3,42],[4,[0,1.36,.35],3.9,22,4,42]]);
  E.conf=b>2?(b-2)*B:0;E.ov=()=>titulo([['NADA TE'],['TUMBA.',ORO]],b,{max:190,y:270})}},
{w:0,f(b,D,t){ // comenta y sígueme; vuelve la noche para cerrar el bucle
  E.cam=orb(b,[[0,[0,1.6,.3],5.0,32,10,42],[5,[.02,1.88,.3],5.3,16,10,42],[8,[.02,1.92,.3],5.5,6,10,42]],t=>t);ch.set(plancha({br:S(t*7),j:jit(t,.4)}),0,'flat');E.blur=1.25;E.dim=.62;E.ov=()=>comenta(b,t)}}];
let ac=0;escenas.forEach((s,i)=>{s.t0=ac;ac+=PLAN[i];s.t1=ac});
const guia=p=>{for(const[cc,lw,d]of[['#07070b',20,[]],[ORO,9,[26,18]]]){c.setLineDash(d);c.strokeStyle=cc;c.lineWidth=lw;c.lineCap=d.length?'butt':'round';c.beginPath();c.moveTo(...p[0]);c.lineTo(...p[1]);c.stroke()}c.setLineDash([])};
const flecha=()=>{c.beginPath();c.moveTo(0,48);c.lineTo(-42,0);c.lineTo(-17,0);c.lineTo(-17,-58);c.lineTo(17,-58);c.lineTo(17,0);c.lineTo(42,0);c.closePath();c.lineJoin='round';c.lineWidth=16;c.strokeStyle='#07070b';c.stroke();c.fillStyle=CEL;c.fill()};
function paso(n,a,z,b,f){E.ov=()=>{f();at(540,215,L(.4,1,back(b/.35)),0,()=>{rr(-190,-46,380,92,46,ORO,'#07070b',9);txt('PASO '+n+' DE 3',0,4,58,'#0b0c14','center',0)});titulo([[a],[z,CEL]],b-.06,{y:365,max:150})}}
const mano=(x,y,k)=>at(x,y,k,-.25,()=>{c.beginPath();c.roundRect(-17,0,34,95,17);c.roundRect(-42,60,92,90,34);c.lineWidth=14;c.strokeStyle='#07070b';c.stroke();c.fillStyle='#fff';c.fill()});
function comenta(b,t){titulo([['¿LLEGAS A LOS'],['2 MINUTOS?',ORO]],b,{y:255,max:160});
 [['NO','CAIGO AL 0:20',ROJO],['CASI','VEO ESTRELLAS',CEL],['SÍ','¿OTRA RONDA?',ORO]].forEach((q,i)=>{const k=back((b-.7-i*.35)/.4);if(b<.7+i*.35)return;const x=205+i*300,sel=i==0&&b>2.9;at(x,800,k*(sel?1.05:1),0,()=>{rr(-138,-215,276,430,30,'#141726',sel?ORO:'#fff',sel?12:6);c.save();c.beginPath();c.roundRect(-126,-203,252,218,22);c.clip();if(cards[i])c.drawImage(cards[i],-126,-203,252,218);c.restore();txt(q[0],0,82,104,q[2],'center',.14);txt(q[1],0,170,37,BL,'center',0)})});
 if(b>2.9&&b<3.7)mano(230,980+60*(1-eo((b-2.9)*4)),1);
 pop('COMÉNTALO:',540,1105,84,BL,b-2.0);
 const n=Math.floor(cl((b-3.3)/1.7)*MSG.length),env=b>5.3;if(b>2.3)at(540,1240,L(.6,1,back((b-2.3)/.35)),0,()=>{rr(-440,-62,880,124,62,env?'#1f7a45':'#f4f5fa','#07070b',8);const s=MSG.slice(0,n);txt(s||'Añade un comentario...',-392,3,s?56:46,env?'#fff':s?'#14151f':'#8a8fa3','left',0);if(!env&&n&&(b*3%1<.6)){c.font='56px Anton';const w=c.measureText(s).width;c.fillStyle='#FF5A55';c.fillRect(-386+w,-32,6,62)}c.beginPath();c.arc(378,0,44,0,7);c.fillStyle=env?'#fff':ROJO;c.fill();c.beginPath();if(env){c.moveTo(358,2);c.lineTo(373,18);c.lineTo(399,-14)}else{c.moveTo(378,20);c.lineTo(378,-18);c.moveTo(361,-3);c.lineTo(378,-20);c.lineTo(395,-3)}c.strokeStyle=env?'#1f7a45':'#fff';c.lineWidth=11;c.lineCap=c.lineJoin='round';c.stroke()});
 if(b>5.7){const pu=1+.035*Math.exp(-((b%1))*5);at(540,1435,L(.2,1,back((b-5.7)/.4))*pu,0,()=>{rr(-300,-82,600,164,82,ROJO,'#fff',9);txt('+ SÍGUEME',0,5,102,BL,'center',0)});if(CUENTA)txt(CUENTA,540,1555,50)}}
function portada(){titulo([['PLANCHA']],1,{fijo:1,y:560,max:290});at(540,300,1,-.02,()=>{rr(-290,-72,580,144,22,'#ffd23f','#07070b',10);txt('RETO 30 DÍAS',0,15,86,'#0b0c14','center',0)});at(540,1440,1,.015,()=>{rr(-425,-100,850,200,28,'#e5322d','#fff',10);txt('2 MINUTOS AL DÍA',0,17,114,BL,'center',0)});if(CUENTA)txt(CUENTA,540,1610,54)}
// ---------- dibujo ----------
function reset(){U.uX.value=0;U.uScan.value=99;U.uAbs.value.w=0;U.uAbsN.value=8;U.uGlow.value.w=0;for(let i=0;i<4;i++)U.uMusC.value[i].set(0,0,0);poolS.forEach(m=>m.visible=false);rays.visible=false;for(const k in E)delete E[k];Object.assign(E,{dim:1,sat:1,red:0,oro:0,hh:1,shk:0,blur:.55})}
function render(w,t,pulse,mb){const q=E.cam;cam.fov=q.f;const h=hh(t,E.hh*(E.noch?.4:1));cam.position.set(q.p[0]+h[0],q.p[1]+h[1],q.p[2]);cam.up.set(S(q.r||0),Math.cos(q.r||0),0);cam.lookAt(q.l[0]+h[0]*.6+(E.shk?S(t*90)*.03*E.shk:0),q.l[1]+h[1]*.6+(E.shk?S(t*70)*.045*E.shk:0),q.l[2]);cam.fov=2*Math.atan(Math.tan(cam.fov*PI/360)/(1+pulse))*180/PI;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 rm.actualizar(w,t,E.dim);rm.ph.rotation.y=E.tel||-.35;rm.ph.position.set(E.tel?1.16:1.18,0,E.tel?.66:.62);rm.lib.visible=!!E.lib;if(E.lib){const p=ch.pos;rm.lib.position.copy(p.P).lerp(p.N,.42).add(V(0,.092,0));rm.lib.rotation.z=Math.atan2(p.U.y,Math.abs(p.U.x))}
 const bd=E.bd||[E.dia||0,E.dia||0,1,0];rm.pizarra(...bd);rm.crono(...(E.crono||[Math.floor(t*1.2),0]));
 const dp=dust.geometry.attributes.position;for(let i=0;i<dp.count;i++)dp.setXYZ(i,-1.8+rnd(i)*3.6+.1*S(t*.5+i),(rnd(i+200)*2.4+t*.06*(1+rnd(i)))%2.6,-1.6+rnd(i+400)*2.8);dp.needsUpdate=true;dust.material.opacity=(.12+.5*w)*E.dim;
 U.uPx.value=Math.tan(cam.fov*PI/360)*2/H*1.0;const f=E.focus??cam.position.distanceTo(ch.pos.mid);
 PP(sc,cam,{focus:f,blur:E.blur,sat:E.sat,red:E.red,oro:E.oro,mb,dim:E.dim,exp:L(1.0,.92,w)})}
const W_=t=>{const b=t/B,i=Math.max(0,escenas.findIndex(s=>b<s.t1-1e-6));return[b,i<0?escenas.length-1:(b>=ac?escenas.length-1:i)]};
window.draw=(t,sin)=>{const f=Math.round(t*FPS),[bb,i]=W_(t),s=escenas[i],b=bb-s.t0,D=s.t1-s.t0;reset();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(f<5&&!sin){pintaPortada();return}
 s.f(b,D,t);const drop=bb>=16&&bb<36?.03:bb>=40&&bb<44?.05:0,fr=bb%1,pu=drop*Math.exp(-fr*6)+(i?.09*(1-eo(b*B/.2)):0)+((bb>=40&&bb<41)||(bb>=16&&bb<17)?.08*Math.exp(-fr*5):0);
 const mb=i&&!sin?(1-eo(b*B/.17))*.055*([0,1,-1,1][i%4]):0;render(s.w,t,pu,mb);c.drawImage(R.domElement,0,0);
 if(E.scan!=null){const a=pr(V(E.scan,.02,.95)),z=pr(V(E.scan,1.0,.45)),x=(a[0]+z[0])/2,g=c.createLinearGradient(x-70,0,x+14,0);g.addColorStop(0,'rgba(125,240,255,0)');g.addColorStop(1,'rgba(125,240,255,.55)');c.fillStyle=g;c.fillRect(x-70,620,84,860);c.fillStyle='#e9feff';c.fillRect(x+8,620,7,860)}
 if(E.conf)for(let k=0;k<90;k++){const T0=E.conf,vx=(rnd(k)-.5)*1500,vy=-900-rnd(k+50)*1100,x=(k%2?40:1040)+vx*.75*T0+(k%2?260:-260)*T0,y=1300+vy*T0+1250*T0*T0;at(x,y,1,T0*9*(rnd(k+9)-.5)+k,()=>{c.fillStyle=[ORO,ROJO,CEL,'#fff','#22c55e'][k%5];const q=Math.cos(T0*12+k);c.fillRect(-11,-8*q,22,16*q)})}
 if(E.ov)E.ov();
 if(i&&b*B<.05){c.globalAlpha=.3;c.fillStyle='#fff';c.fillRect(0,0,W,H);c.globalAlpha=1}};
function pintaPortada(){reset();E.cam=orb(0,[[0,[0,.42,.45],4.2,46,10,42]]);E.hh=0;ch.set(plancha(),.6,'pain');sudor(ch.pos.head,.55,9);U.uGlow.value.w=.75;E.blur=1.6;E.dim=.62;rays.visible=true;rays.position.set(-.35,.55,-.6);rays.rotation.set(0,.4,.1);rays.material.opacity=.22;E.oro=.12;render(0,0,0,0);rays.rotation.set(0,0,0);c.drawImage(R.domElement,0,0);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(5,6,16,.6)');g.addColorStop(.42,'rgba(5,6,16,0)');g.addColorStop(.7,'rgba(5,6,16,0)');g.addColorStop(1,'rgba(5,6,16,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);portada()}
window.pintaPortada=()=>{c.setTransform(1,0,0,1,0,0);pintaPortada()};
window.NF=750;window.escenas=escenas;
window.listo=(async()=>{await Promise.all(['50px Anton','50px JB'].map(f=>document.fonts.load(f,'ÍÚ¿×a')));init();
 const mini=(p,m,w,cm,f)=>{reset();E.cam=orb(0,[[0,...cm]]);ch.set(p,.5,m);if(f)f();E.blur=1.3;E.hh=0;render(w,.3,0,0);const k=document.createElement('canvas');k.width=504;k.height=436;const h=W*436/504;k.getContext('2d').drawImage(R.domElement,0,(H-h)/2,W,h,0,0,504,436);cards.push(k)};
 const f=plancha({sag:0});f.P.y=.13;f.U=V(1,0,0);f.F=V(0,-1,0);f.H=V(.15,.02,0);f.look=V(.35,.1,.95);for(const[i,s]of[[0,1],[1,-1]]){f['h'+i]=V(.95,.06,.45+s*.32);f['e'+i]=V(0,.1,s);f['a'+i]=V(-.95,.07,.45+s*.16);f['k'+i]=V(0,-1,.0);f['t'+i]=V(-1,-.1,s*.3);f['o'+i]=V(0,0,0)}
 mini(f,'open',0,[[.62,.2,.45],2.2,14,16,42]);mini(plancha({sag:.5}),'pain',.2,[[.4,.34,.45],2.6,34,8,42],()=>sudor(ch.pos.head,.5,10));mini(pie({arms:'musculo'}),'win',1,[[0,1.42,.35],2.1,8,2,42],()=>{U.uAbs.value.set(1,.62,.12,.9)});})();

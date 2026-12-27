import * as T from 'three';
import{crear,fmt}from'./cuarto.js';
import{Personaje,U,plancha,pie,cama,mezcla,bulgara,agacha}from'./personaje.js';
import LOGO from'./logo.jpg';
import{post}from'./post.js';
const W=1080,H=1920,B=.48,FPS=30,V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,t)=>a+(b-a)*t,S=Math.sin,PI=Math.PI,rnd=i=>{const x=S(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const eo=t=>1-Math.pow(1-cl(t),3),io=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},back=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)},seg=(b,a,d)=>cl((b-a)/d);
const ROJO='#FF5A55',CEL='#7DF0FF',ORO='#FFCF5C',BL='#fff';
const CUENTA=''; // usuario de TikTok, por ejemplo '@miusuario'
const cvs=document.getElementById('c'),c=cvs.getContext('2d');let R,sc,cam,rm,ch,PP,sw,poolS,dust,rays,logo,mas,tMas,tChk,cards=[];
const E={};let IMG;
function init(){R=new T.WebGLRenderer({canvas:document.createElement('canvas'),antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
 sc=new T.Scene();sc.background=new T.Color('#0d0f1c');cam=new T.PerspectiveCamera(40,W/H,.05,30);rm=crear(sc);ch=new Personaje(sc);PP=post(T,R,W,H);
 const sg=new T.SphereGeometry(.011,10,8);poolS=[...Array(26)].map(()=>{const m=new T.Mesh(sg,new T.MeshBasicMaterial({color:new T.Color('#8fe9ff')}));m.visible=false;sc.add(m);return m});
 const dg=new T.BufferGeometry(),n=170,p=new Float32Array(n*3);dg.setAttribute('position',new T.BufferAttribute(p,3));dust=new T.Points(dg,new T.PointsMaterial({size:.011,map:(()=>{const k=document.createElement('canvas');k.width=k.height=32;const g=k.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32);return new T.CanvasTexture(k)})(),color:'#ffdca0',transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending}));dust.frustumCulled=false;sc.add(dust);
 const rc=document.createElement('canvas');rc.width=rc.height=1024;const g=rc.getContext('2d');g.translate(512,512);for(let i=0;i<18;i++){g.save();g.rotate(i*PI/9);const q=g.createLinearGradient(0,0,512,0);q.addColorStop(0,'rgba(255,190,80,.75)');q.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(512,-48);g.lineTo(512,48);g.fill();g.restore()}
 const rt=new T.CanvasTexture(rc);rt.colorSpace=T.SRGBColorSpace;rays=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:rt,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));rays.visible=false;sc.add(rays);
 const im=new T.Texture(IMG);im.colorSpace=T.SRGBColorSpace;im.anisotropy=8;im.needsUpdate=true;logo=new T.Group();sc.add(logo);const ds=(r,z,m,p)=>{const o=new T.Mesh(new T.CircleGeometry(r,72),m);o.position.z=z;p.add(o);return o};
 const bas=x=>new T.MeshBasicMaterial(x),cy=new T.Mesh(new T.CylinderGeometry(.42,.42,.05,72),bas({color:'#ffffff'}));cy.rotation.x=PI/2;cy.castShadow=true;logo.add(cy);const bo=new T.Mesh(new T.CylinderGeometry(.436,.436,.04,72),bas({color:'#08080c'}));bo.rotation.x=PI/2;bo.position.z=-.01;logo.add(bo);ds(.397,.027,bas({map:im}),logo);const at_=ds(.42,-.031,bas({color:'#b01018'}),logo);at_.rotation.y=PI;
 const sig=f=>{const k=document.createElement('canvas');k.width=k.height=256;const g=k.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle='#fe2c55';g.beginPath();g.arc(128,128,112,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=30;g.lineCap=g.lineJoin='round';g.beginPath();f(g);g.stroke();const q=new T.CanvasTexture(k);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q};
 tMas=sig(g=>{g.moveTo(128,72);g.lineTo(128,184);g.moveTo(72,128);g.lineTo(184,128)});tChk=sig(g=>{g.moveTo(78,132);g.lineTo(114,168);g.lineTo(180,94)});mas=new T.Group();mas.position.set(.27,1.31,.47);sc.add(mas);const mb=new T.Mesh(new T.CylinderGeometry(.128,.128,.04,48),bas({color:'#08080c'}));mb.rotation.x=PI/2;mas.add(mb);ds(.118,.022,bas({map:tMas}),mas)}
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
function hud(d,n,o={}){const x=48,y=o.y||690;c.globalAlpha=o.a??1;rr(x,y,330,158,20,'rgba(9,10,18,.82)');txt(o.tit||`DÍA ${d} / 30`,x+24,y+34,27,'#c9cfe2','left',0,'JB');const v=o.v||String(Math.floor(n));txt(v,x+22,y+88,66,o.col||BL,'left',0);if(!o.v){c.font='66px Anton';const w=c.measureText(v).width;txt('/ 100',x+36+w,y+96,36,'#8d95ad','left',0)}rr(x+24,y+132,282,10,5,'#2c3146');rr(x+24,y+132,Math.max(10,282*cl(o.p??n/100)),10,5,o.col||ORO);c.globalAlpha=1}
const etiqueta=(s,v,dx,dy,b,col=CEL)=>{if(b<0)return;const[x,y]=pr(v),k=eo(b/.35);c.strokeStyle='#07070b';c.lineWidth=11;c.lineCap='round';for(const[cc,lw]of[['#07070b',12],['#fff',5]]){c.strokeStyle=cc;c.lineWidth=lw;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx*k,y+dy*k);c.stroke()}c.beginPath();c.arc(x,y,11,0,7);c.fillStyle='#fff';c.fill();if(b>.12)at(x+dx,y+dy+(dy<0?-42:42),L(.3,1,back((b-.12)/.35)),0,()=>txt(s,0,0,66,col))};
// ---------- detalles ----------
const sudor=(v,t,n,i0=0)=>{for(let i=0;i<n;i++){const m=poolS[i0+i],p=(t*(1.0+rnd(i)*.5)+rnd(i*3))%1,a=rnd(i+Math.floor(t*(1+rnd(i)*.5)+rnd(i*3))*7)*2*PI;m.visible=p<.75;m.position.set(v.x+Math.cos(a)*(.15+p*.16),v.y+.1+p*.3-p*p*.95,v.z+S(a)*(.15+p*.16));m.scale.set(1,1.5,1).multiplyScalar(1.15-p*.6)}};
const lineasTemblor=(v,t,k=1)=>{const[x,y]=pr(v);for(const s of[-1,1])for(let i=0;i<2;i++){c.beginPath();const d=(58+i*24+6*S(t*60+i))*k;c.arc(x,y,d,s>0?-.42:PI-.42,s>0?.42:PI+.42);c.lineWidth=7;c.strokeStyle='#07070b';c.lineCap='round';c.lineWidth=12;c.stroke();c.lineWidth=6;c.strokeStyle='#fff';c.stroke()}};
const mus=(i,v,r,col,k)=>{U.uMus.value[i].set(v.x,v.y,v.z,r);const q=new T.Color(col);U.uMusC.value[i].set(q.r*k,q.g*k,q.b*k)};
const hh=(t,k)=>[S(t*1.7)*.012*k+S(t*4.1)*.005*k,S(t*2.3+1)*.01*k+S(t*5.3)*.005*k];
const jit=(t,k)=>S(t*83)*k;
// ---------- escenas ----------  f(b,T,t): b tiempos desde el inicio, D duración
const PLAN=[4,4,2,2,2,2, 1,2,2,2,1,3,1, 4,3,3,11/3];
const rep=(b,v=1)=>.5-.5*Math.cos(b*PI*v); // 0 arriba, 1 abajo
const mil=n=>String(Math.floor(n)).replace(/(\d)(?=(\d{3})+$)/g,'$1.');
const tablero=(n0,n1,dia,ds)=>({w:ds,f(b,D){const p=eo(seg(b,.1,D*.75));E.bd=[n0,n1,p,dia];E.cam=orb(b,[[0,[rm.bx,1.75,rm.Z0],3.5,16,2,44],[D,[rm.bx,1.75,rm.Z0],3.05,-5,1,44]],eo);E.noch=1;ch.set(pie({x:6}));E.focus=2.6;E.ov=()=>titulo([['DÍA '+dia+(dia==30?'.':''),dia==30?ORO:BL]],b,{y:330,max:230})}});
const control=(v,ry,rx=0)=>{rm.pad.position.copy(v);rm.pad.rotation.set(rx,ry,0)};
const escenas=[
{w:0,f(b,D,t){ // gancho
  E.cam=orb(b,[[0,[-.1,1.35,-.6],6.3,-24,11,42,-.03],[2.6,[-.12,1.12,.4],4.3,26,9,42],[4,[-.12,1.1,.45],4.05,33,9,42]]);ch.set(bulgara({k:rep(b)}),0,rep(b)>.6?'pain':'flat');E.ov=()=>{titulo([['100 SENTADILLAS'],['BÚLGARAS AL DÍA',ORO]],b,{fijo:b<.4});if(b>1.2)hud(1,1+b*.5,{a:eo((b-1.2)*3)})}}},
{w:0,f(b,D,t){ // escáner
  const k=.55+.45*rep(b-1,.5);E.cam=orb(b,[[0,[-.12,1.1,.45],4.05,33,9,42],[4,[-.1,1.02,.45],3.6,-12,7,42]]);ch.set(bulgara({k}),0,'flat');const s=L(-1.2,.9,io(seg(b,.2,1.5)));U.uX.value=1;U.uScan.value=s;E.dim=L(1,.16,eo(b));E.scan=b<1.8?s:null;const q=ch.pos;
  const M=[['GLÚTEOS',q.P.clone().add(V(-.06,.0,.06)),.16,-190,-250,1.6],['CUÁDRICEPS',q.P.clone().lerp(q.kn0,.55).add(V(.0,.03,.06)),.19,120,-210,2.05],['PANTORRILLA',q.kn0.clone().lerp(q.an0,.4).add(V(0,0,.05)),.12,20,250,2.5]];M.forEach((m,i)=>mus(i,m[1],m[2],['#ff7a1f','#ff4a3a','#ff4a3a'][i],eo((b-m[5]+.3)*2.5)));
  E.ov=()=>{titulo([['POR 30 DÍAS.']],b);M.forEach(m=>etiqueta(m[0],m[1],m[3],m[4],b-m[5]))}}},
{w:0,f(b,D,t){ // dolor 1
  const z=[0,.5,1,1.5].reduce((a,h)=>a+(b>=h?Math.exp(-(b-h)*7):0),0),k=.8+.2*S(b*2);E.cam=orb(b,[[0,[0,1.02,.45],3.6,42,6,40,-.03],[2,[.03,1.12,.45],3.3,30,5,40,.04]]);E.cam.f-=z*1.5;E.hh=3;ch.set(bulgara({k,j:jit(t,2.5),valgo:.12*S(t*70)}),0,'pain');sudor(ch.pos.head,t,12);mus(0,ch.pos.P.clone().lerp(ch.pos.kn0,.55).add(V(0,.02,.04)),.21,'#ff2a20',.6+.4*S(b*PI*2));E.red=.35;
  E.ov=()=>{titulo([['REPETICIÓN 30:'],['¡ARDE!',ROJO]],b);lineasTemblor(ch.pos.kn0,t,1.7);hud(1,30)}}},
{w:0,f(b,D,t){ // cambia de pierna
  E.cam=orb(b,[[0,[-.05,1.22,.45],4.4,64,7,42,.03],[1,[-.05,1.2,.45],4.1,52,7,42],[2,[0,1.28,.45],2.6,46,4,42,-.03]]);E.hh=2;const p=b<.9?mezcla(bulgara({k:.1,pierna:0,j:jit(t,2)}),bulgara({k:.1,pierna:1,j:jit(t,2)}),io(b/.8)):bulgara({k:.1+.5*io((b-.9)/.9),pierna:1,j:jit(t,2)});ch.set(p,0,b>.9?'open':'pain');sudor(ch.pos.head,t,11);E.red=.3;
  E.ov=()=>{titulo([['¡Y FALTA LA'],['OTRA PIERNA!',ROJO]],b);hud(1,b<.5?50:51,{col:ROJO})}}},
tablero(0,1,1,0),
{w:.12,f(b,D,t){ // DÍA 2: no puede agacharse por el control
  const caida=b<.28?0:Math.min(1,Math.pow((b-.28)/.32,2)),d=.40*io(seg(b,.5,.5))-(b>1.15?.14*eo((b-1.15)*4):0),y=caida<1?L(1.36,.03,caida):.03+.1*Math.abs(S((b-.6)*9))*Math.exp(-(b-.6)*6);
  ch.set(agacha({d:d+(b>.7&&b<1.2?jit(t,.012):0)}),0,b<.5?'flat':b>1.12?'open':'pain');const h=ch.pos.h1,s=V(0,0,.4).add(V(.36*S(.5)+.1,0,.36*Math.cos(.5)));control(V(L(h.x,s.x,caida),Math.max(.03,b<.28?h.y+.05:y),L(h.z+.05,s.z,caida)),.6+caida*2.4,caida<1?caida*5:0);
  E.cam=orb(b,[[0,[.05,1.3,.4],4.4,12,6,42],[.6,[.08,1.22,.42],4.3,6,7,42],[1.15,[.08,1.16,.42],3.9,0,7,42,.02],[1.35,[.08,1.16,.42],3.85,0,7,42,-.04],[2,[.08,1.16,.42],3.8,-3,7,42]]);E.shk=b>1.15?.6*Math.exp(-(b-1.15)*7):0;
  if(b>.6){for(const i of[0,1])mus(i,ch.pos.P.clone().lerp(ch.pos['kn'+i],.5),.18,'#ff2a20',.85*eo((b-.6)*3));sudor(ch.pos.head,t,8)}
  E.ov=()=>{titulo([['DÍA 2: SE TE'],['CAE EL CONTROL.',ROJO]],b);pop('¡AY!',215,820,140,ROJO,b-1.12,-.12);if(b>1.3)at(540,1540,L(.4,1,back((b-1.3)/.3)),0,()=>{rr(-330,-66,660,132,26,'#0b0c14','#fff',6);txt('CONTROL 1 - 0 TÚ',0,4,80,ORO,'center',0)})}}},
{w:.3,f(b,D,t){ // drop
  E.cam=orb(b,[[0,[-.1,1.05,.45],3.5,66,7,42],[1,[-.12,1.1,.45],4.1,38,8,42]],eo);ch.set(bulgara({k:rep(b),j:jit(t,.6)}),.15,'pain');sudor(ch.pos.head,t,6);const d=3+Math.floor(b*4);E.dia=d;E.ov=()=>{titulo([['PERO SIGUES'],['CADA DÍA.',ORO]],b);hud(d,L(40,60,b))}}},
{w:.34,f(b,D,t){ // técnica 1
  E.cam=orb(b,[[0,[-.2,1.22,.45],4.7,6,6,42],[2,[-.24,1.2,.45],4.35,-12,7,42]],eo);const p=bulgara({k:0}),i=1,m=io(seg(b,.15,.6));p.a1.lerpVectors(V(-.12,.085,.36),p.a1,m);p.a1.y+=.12*S(m*PI);p.t1.lerpVectors(V(1,0,0),p.t1,m).add(V(0,-.6*S(m*PI),0));ch.set(p,.2,'flat');mus(0,ch.pos.an1.clone().add(V(-.05,0,0)),.13,CEL,.9*eo((b-.7)*3));paso(1,'UN PIE ATRÁS','EN EL BANCO',b,()=>{const q=pr(ch.pos.an1);if(b>.75)at(q[0]-10,q[1]-130-12*S(b*PI*4),1.25,0,()=>flecha());chk(q[0]+185,q[1]-150,b-1)})}},
{w:.38,f(b,D,t){ // técnica 2
  E.cam=orb(b,[[0,[-.12,1.2,.45],4.5,10,6,42],[2,[-.12,1.02,.45],3.75,-4,6,42]],eo);const k=io(seg(b,.2,.8));ch.set(bulgara({k}),.25,'flat');paso(2,'BAJA RECTO','Y DESPACIO',b,()=>{const x=pr(ch.pos.P)[0]-250,y=pr(V(0,.75,.45))[1];for(let i=0;i<2;i++)at(x,y+((b*160+i*110)%220)-60,1.2,0,()=>{c.globalAlpha=.95;flecha();c.globalAlpha=1});chk(x+30,y-190,b-1.05)})}},
{w:.42,f(b,D,t){ // técnica 3
  E.cam=orb(b,[[0,[-.02,.98,.45],3.7,22,5,42],[1.1,[-.08,1.22,.45],4.5,12,6,42],[2,[-.08,1.2,.45],4.35,6,6,42]],eo);const k=1-io(seg(b,.45,.7));ch.set(bulgara({k}),.28,b>1?'smile':'flat');mus(0,ch.pos.an0.clone().add(V(-.02,-.05,.02)),.11,CEL,.95);mus(1,ch.pos.P.clone().lerp(ch.pos.kn0,.5).add(V(0,0,.04)),.17,CEL,.8*eo((b-.4)*3));paso(3,'EMPUJA CON','EL TALÓN',b,()=>{const q=pr(ch.pos.an0.clone().add(V(-.03,-.06,.05)));at(q[0]-20,q[1]+150-14*S(b*PI*4),1.25,PI,()=>flecha());chk(q[0]+230,q[1]-60,b-1.05)})}},
tablero(1,14,14,.56),
{w:.78,f(b,D,t){ // el chiste se resuelve
  const d=b<.55?io(b/.55):1-io((b-.65)/.45),al=b<.65?0:eo((b-.8)/.4);ch.set(agacha({d,alto:al}),.5,b<.6?'flat':'win');const h=ch.pos.h1,s=V(.36*S(.5)+.1,.03,.4+.36*Math.cos(.5));if(b<.58)control(s,.6+2.4);else control(h.clone().add(V(0,.05,.03)),.2,1.25*al);
  E.cam=orb(b,[[0,[.08,1.36,.42],4.4,-14,7,42],[1.1,[.03,1.46,.42],4.5,6,5,42],[3,[.03,1.47,.42],4.35,20,5,42]]);if(b>1.1)rays.visible=true;rays.position.set(0,1.6,-.9);rays.rotation.z=t*.3;rays.material.opacity=.2;
  E.ov=()=>{titulo([['DÍA 18: LO'],['RECOGES FÁCIL.',ORO]],b);if(b>1.3)at(800,1290,L(.4,1,back((b-1.3)/.3)),.04,()=>{rr(-245,-58,490,116,24,'#0b0c14','#fff',6);txt('CONTROL 1 - 1 TÚ',0,4,60,ORO,'center',0)});chk(800,1440,b-1.6)}}},
tablero(14,30,30,1),
{w:1,f(b,D,t){ // total
  E.cam=orb(b,[[0,[-.12,1.12,.45],4.6,38,12,42],[4,[-.12,1.08,.45],3.95,22,8,42]],x=>x);ch.set(bulgara({k:rep(b)}),.9,b>2.6?'smile':'flat');E.sat=b<2.6?0:eo((b-2.6)*1.2);const n=3000*eo(b/2.6);E.ov=()=>{c.globalAlpha=1-E.sat;c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(34,34,W-68,H-68);c.globalAlpha=1;titulo([['30 DÍAS ='],['3.000 BÚLGARAS.',b>2.6?ORO:BL]],b);hud(30,0,{tit:'TOTAL',v:n>2990?'3.000':mil(n),p:n/3000,col:b>2.6?ORO:BL})}}},
{w:1,f(b,D,t){ // recompensa
  const A=pie({arms:'cruz'}),M=pie({arms:'musculo'}),k=b<2?0:back((b-2)/.4);rm.ban.visible=false;ch.set(mezcla(A,M,k),1,b<2?'smile':'win');for(const i of[0,1]){mus(i,ch.pos.P.clone().lerp(ch.pos['kn'+i],.5).add(V(0,0,.04)),.24,'#ffb01f',b<2?.45*eo(b):.95);mus(i+2,ch.pos['kn'+i].clone().lerp(ch.pos['an'+i],.38),.15,'#ffb01f',b<2?.35*eo(b):.8)}U.uGlow.value.w=.18;E.oro=.3;rays.visible=true;rays.position.set(0,1.2,-.9);rays.rotation.z=t*.25;rays.material.opacity=.3;
  E.cam=orb(b,[[0,[0,1.2,.35],3.1,-26,2,42],[.5,[0,1.38,.35],4.1,-16,3,42],[1.9,[0,1.37,.35],4.1,2,3,42],[2.2,[0,1.36,.35],3.9,8,1,42],[3,[0,1.37,.35],4.1,16,3,42]]);E.conf=b>2?(b-2)*B:0;E.ov=()=>titulo([['PIERNAS DE'],['SAMURÁI.',ORO]],b,{max:190,y:270})}},
{w:0,f(b,D,t){ // comenta
  E.cam=orb(b,[[0,[-.1,1.95,.3],5.0,30,9,42],[3,[-.1,1.95,.3],5.3,8,9,42]],x=>x);ch.set(bulgara({k:rep(b)}),0,'flat');E.blur=1.25;E.dim=.62;E.ov=()=>comenta(b)}},
{w:0,f(b,D,t){ // sígueme: toca el + del perfil
  const TAP=1.35,x=-.36,z=.4;rm.ban.visible=false;logo.visible=true;const e=back(b/.45),bob=.012*S(t*3);logo.position.set(.27,1.74+bob,.42);logo.scale.setScalar(Math.max(.01,e*(1+(b>TAP?.07*Math.exp(-(b-TAP)*4):0))));logo.rotation.y=.1*S(t*1.8)+(1-eo(b/.6))*2.5;
  const pr_=b>TAP?Math.exp(-(b-TAP)*5):0;mas.visible=b>.35;mas.scale.setScalar(back((b-.35)/.35)*(1-.28*pr_+(b>TAP+.15?.12*Math.exp(-(b-TAP-.15)*3):0)));mas.children[1].material.map=b>TAP?tChk:tMas;
  const p=pie({x,z,yaw:.32}),m=io(seg(b,.6,TAP-.6))-(b>TAP+.35?io((b-TAP-.35)/.5):0),meta=V(.27,1.265+bob,.52),A=pie({x,z,yaw:.32,arms:'arriba'}),dd=V(-.045,-.055,.03);p.h1.lerp(meta.add(dd),cl(m));p.e1.lerp(V(.6,-1,.3),cl(m));if(b>TAP+.35){const w=back((b-TAP-.35)/.5);for(const i of[0,1]){if(i==1)continue;p['h'+i].lerp(A['h'+i],w);p['e'+i].lerp(A['e'+i],w)}p.h1.copy(meta).lerp(V(x+.3,1.62,.62),w)}p.look=V(b<TAP?.75:.2,b<TAP?.12:.02,1);ch.set(p,1,b>TAP?'win':'smile');
  E.cam=orb(b,[[0,[.06,1.5,.4],4.6,-16,3,42],[1.2,[.09,1.53,.4],4.2,0,2,42],[TAP+.1,[.11,1.52,.4],4.0,2,2,42],[11/3,[.09,1.53,.4],4.2,8,3,42]]);E.focus=4.1;E.petalos=b>TAP?(b-TAP)*B:0;
  E.ov=()=>{titulo([['SÍGUEME'],['PARA MÁS RETOS.','#ff4040']],b,{y:250,max:180});if(b>TAP&&b<TAP+1){const q=pr(V(.27,1.265,.5)),k=eo((b-TAP)/.8);for(let i=0;i<2;i++){c.beginPath();c.arc(q[0],q[1],80+k*(150+i*70),0,7);c.lineWidth=12*(1-k);c.strokeStyle=i?'#fff':'#ff3030';c.globalAlpha=1-k;c.stroke();c.globalAlpha=1}}}}}];
let ac=0;escenas.forEach((s,i)=>{s.t0=ac;ac+=PLAN[i];s.t1=ac});
const guia=p=>{for(const[cc,lw,d]of[['#07070b',20,[]],[ORO,9,[26,18]]]){c.setLineDash(d);c.strokeStyle=cc;c.lineWidth=lw;c.lineCap=d.length?'butt':'round';c.beginPath();c.moveTo(...p[0]);c.lineTo(...p[1]);c.stroke()}c.setLineDash([])};
const flecha=()=>{c.beginPath();c.moveTo(0,48);c.lineTo(-42,0);c.lineTo(-17,0);c.lineTo(-17,-58);c.lineTo(17,-58);c.lineTo(17,0);c.lineTo(42,0);c.closePath();c.lineJoin='round';c.lineWidth=16;c.strokeStyle='#07070b';c.stroke();c.fillStyle=CEL;c.fill()};
function paso(n,a,z,b,f){E.ov=()=>{f();at(540,215,L(.4,1,back(b/.35)),0,()=>{rr(-190,-46,380,92,46,ORO,'#07070b',9);txt('PASO '+n+' DE 3',0,4,58,'#0b0c14','center',0)});titulo([[a],[z,CEL]],b-.06,{y:365,max:150})}}
const mano=(x,y,k)=>at(x,y,k,-.25,()=>{c.beginPath();c.roundRect(-17,0,34,95,17);c.roundRect(-42,60,92,90,34);c.lineWidth=14;c.strokeStyle='#07070b';c.stroke();c.fillStyle='#fff';c.fill()});
function comenta(b){titulo([['¿CUÁNTAS'],['TE SALEN HOY?',ORO]],b,{y:255,max:165});
 [['10','YA ME TIEMBLA',ROJO],['50','VOY A MEDIAS',CEL],['100','MODO SENSEI',ORO]].forEach((q,i)=>{const b0=.25+i*.25;if(b<b0)return;const k=back((b-b0)/.35),sel=i==0&&b>1.55;at(205+i*300,830,k*(sel?1.05:1),0,()=>{rr(-138,-215,276,430,30,'#141726',sel?ORO:'#fff',sel?12:6);c.save();c.beginPath();c.roundRect(-126,-203,252,218,22);c.clip();if(cards[i])c.drawImage(cards[i],-126,-203,252,218);c.restore();txt(q[0],0,86,112,q[2],'center',.14);txt(q[1],0,172,38,BL,'center',0)})});
 if(b>1.5&&b<2.4)mano(225,1010+60*(1-eo((b-1.5)*4)),1);
 if(b>1.05)at(540,1190,L(.3,1,back((b-1.05)/.35)),0,()=>{rr(-330,-80,660,160,34,'#f4f5fa','#07070b',9);txt('COMÉNTALO',0,6,108,'#14151f','center',0);c.beginPath();c.moveTo(-60,78);c.lineTo(-90,130);c.lineTo(0,78);c.closePath();c.fillStyle='#f4f5fa';c.fill()})}
function portada(){titulo([['SENTADILLA'],['BÚLGARA',ORO]],1,{fijo:1,y:485,max:176});at(540,300,1,-.02,()=>{rr(-290,-72,580,144,22,'#ffd23f','#07070b',10);txt('RETO 30 DÍAS',0,15,86,'#0b0c14','center',0)});at(540,1595,1,.015,()=>{rr(-310,-86,620,172,28,'#e5322d','#fff',10);txt('100 AL DÍA',0,14,108,BL,'center',0)});if(CUENTA)txt(CUENTA,540,1700,54)}
// ---------- dibujo ----------
function reset(){U.uX.value=0;U.uScan.value=99;U.uAbs.value.w=0;U.uAbsN.value=8;U.uGlow.value.w=0;for(let i=0;i<4;i++)U.uMusC.value[i].set(0,0,0);poolS.forEach(m=>m.visible=false);rays.visible=false;logo.visible=mas.visible=false;rm.ban.visible=true;rm.pad.position.set(-1.24,.645,0);rm.pad.rotation.set(0,.5,0);for(const k in E)delete E[k];Object.assign(E,{dim:1,sat:1,red:0,oro:0,hh:1,shk:0,blur:.55})}
function render(w,t,pulse,mb){const q=E.cam;cam.fov=q.f;const h=hh(t,E.hh*(E.noch?.4:1));cam.position.set(q.p[0]+h[0],q.p[1]+h[1],q.p[2]);cam.up.set(S(q.r||0),Math.cos(q.r||0),0);cam.lookAt(q.l[0]+h[0]*.6+(E.shk?S(t*90)*.03*E.shk:0),q.l[1]+h[1]*.6+(E.shk?S(t*70)*.045*E.shk:0),q.l[2]);cam.fov=2*Math.atan(Math.tan(cam.fov*PI/360)/(1+pulse))*180/PI;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 rm.actualizar(w,t,E.dim);rm.lib.visible=!!E.lib;if(E.lib){const p=ch.pos;rm.lib.position.copy(p.P).lerp(p.N,.42).add(V(0,.092,0));rm.lib.rotation.z=Math.atan2(p.U.y,Math.abs(p.U.x))}
 const bd=E.bd||[E.dia||0,E.dia||0,1,0];rm.pizarra(...bd);
 const dp=dust.geometry.attributes.position;for(let i=0;i<dp.count;i++)dp.setXYZ(i,-1.8+rnd(i)*3.6+.1*S(t*.5+i),(rnd(i+200)*2.4+t*.06*(1+rnd(i)))%2.6,-1.6+rnd(i+400)*2.8);dp.needsUpdate=true;dust.material.opacity=(.12+.5*w)*E.dim;
 U.uPx.value=Math.tan(cam.fov*PI/360)*2/H*1.0;const f=E.focus??cam.position.distanceTo(ch.pos.mid);
 PP(sc,cam,{focus:f,blur:E.blur,sat:E.sat,red:E.red,oro:E.oro,mb,dim:E.dim,exp:L(1.0,.92,w)})}
const W_=t=>{const b=t/B,i=Math.max(0,escenas.findIndex(s=>b<s.t1-1e-6));return[b,i<0?escenas.length-1:(b>=ac?escenas.length-1:i)]};
window.draw=(t,sin)=>{const f=Math.round(t*FPS),[bb,i]=W_(t),s=escenas[i],b=bb-s.t0,D=s.t1-s.t0;reset();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(f<5&&!sin){pintaPortada();return}
 s.f(b,D,t);const drop=bb>=16&&bb<28?.03:bb>=32&&bb<35?.05:0,fr=bb%1,pu=drop*Math.exp(-fr*6)+(i?.09*(1-eo(b*B/.2)):0)+((bb>=32&&bb<33)||(bb>=16&&bb<17)?.08*Math.exp(-fr*5):0);
 const mb=i&&!sin?(1-eo(b*B/.17))*.055*([0,1,-1,1][i%4]):0;render(s.w,t,pu,mb);c.drawImage(R.domElement,0,0);
 if(E.scan!=null){const a=pr(V(E.scan,.02,.95)),z=pr(V(E.scan,1.0,.45)),x=(a[0]+z[0])/2,g=c.createLinearGradient(x-70,0,x+14,0);g.addColorStop(0,'rgba(125,240,255,0)');g.addColorStop(1,'rgba(125,240,255,.55)');c.fillStyle=g;c.fillRect(x-70,620,84,860);c.fillStyle='#e9feff';c.fillRect(x+8,620,7,860)}
 if(E.conf)for(let k=0;k<90;k++){const T0=E.conf,vx=(rnd(k)-.5)*1500,vy=-900-rnd(k+50)*1100,x=(k%2?40:1040)+vx*.75*T0+(k%2?260:-260)*T0,y=1300+vy*T0+1250*T0*T0;at(x,y,1,T0*9*(rnd(k+9)-.5)+k,()=>{c.fillStyle=[ORO,ROJO,CEL,'#fff','#22c55e'][k%5];const q=Math.cos(T0*12+k);c.fillRect(-11,-8*q,22,16*q)})}
 if(E.petalos){const T0=E.petalos,o=pr(V(.27,1.3,.5));for(let k=0;k<46;k++){const an=rnd(k)*2*PI,v=500+rnd(k+40)*900,x=o[0]+Math.cos(an)*v*T0*(1-T0*.28)+30*S(T0*6+k),y=o[1]+S(an)*v*T0*(1-T0*.28)+260*T0*T0,z=15+rnd(k+80)*17;at(x,y,1,an+T0*4*(rnd(k+9)-.5),()=>{c.scale(1,.6+.4*Math.cos(T0*7+k));c.beginPath();c.moveTo(-z,0);c.quadraticCurveTo(-z*.2,-z*.95,z,-z*.22);c.lineTo(z*.7,0);c.lineTo(z,z*.22);c.quadraticCurveTo(-z*.2,z*.95,-z,0);c.fillStyle=k%3?'#ff2038':'#ff6a7a';c.fill()})}}
 if(E.ov)E.ov();
 if(i&&b*B<.05){c.globalAlpha=.3;c.fillStyle='#fff';c.fillRect(0,0,W,H);c.globalAlpha=1}};
function pintaPortada(){reset();E.cam=orb(0,[[0,[-.14,1.06,.45],4.75,34,6,42]]);E.hh=0;ch.set(bulgara({k:.92}),.6,'pain');sudor(ch.pos.head,.55,9);U.uGlow.value.w=.75;E.blur=1.6;E.dim=.62;rays.visible=true;rays.position.set(-.35,.9,-.6);rays.rotation.set(0,.4,.1);rays.material.opacity=.22;E.oro=.12;render(0,0,0,0);rays.rotation.set(0,0,0);c.drawImage(R.domElement,0,0);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(5,6,16,.6)');g.addColorStop(.42,'rgba(5,6,16,0)');g.addColorStop(.7,'rgba(5,6,16,0)');g.addColorStop(1,'rgba(5,6,16,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);portada()}
window.pintaPortada=()=>{c.setTransform(1,0,0,1,0,0);pintaPortada()};
window.escenas=escenas;
window.listo=(async()=>{await Promise.all(['50px Anton','50px JB'].map(f=>document.fonts.load(f,'ÍÚ¿×a')));await new Promise((k,e)=>{IMG=new Image();IMG.onload=k;IMG.onerror=e;IMG.src=LOGO});init();
 const mini=(p,m,w,cm,f)=>{reset();E.cam=orb(0,[[0,...cm]]);ch.set(p,.5,m);if(f)f();E.blur=1.3;E.hh=0;render(w,.3,0,0);const k=document.createElement('canvas');k.width=504;k.height=436;const h=W*436/504;k.getContext('2d').drawImage(R.domElement,0,(H-h)/2,W,h,0,0,504,436);cards.push(k)};
 mini(bulgara({k:.75,j:2}),'pain',0,[[.02,1.0,.45],2.7,34,6,42],()=>sudor(ch.pos.head,.5,10));mini(bulgara({k:.45}),'flat',.35,[[.02,1.08,.45],2.7,24,5,42]);mini(pie({arms:'musculo'}),'win',1,[[0,1.42,.35],2.1,8,2,42]);})();

// Habitación 3D del chico de 25 años. actualizar(w): 0 = noche, 1 = amanecer.
import * as T from 'three';
import{hoja}from'./laminas.js';
import{RoundedBoxGeometry}from'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const C=(a,b,w)=>new T.Color(a).lerp(new T.Color(b),w),rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)},L=(a,b,t)=>a+(b-a)*t;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.userData={c};return t};
export function crear(scene){
 const g=new T.Group();scene.add(g);const gm=new T.DataTexture(new Uint8Array([70,150,215,255]),4,1,T.RedFormat);gm.minFilter=gm.magFilter=T.NearestFilter;gm.needsUpdate=true;const std=(c,r,{metalness,...o}={})=>new T.MeshToonMaterial({color:c,gradientMap:gm,...o});
 const add=(ge,m,x,y,z,par=g,cast=true)=>{const o=new T.Mesh(ge,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;par.add(o);return o};
 const box=(w,h,d,c,x,y,z,o={})=>add(new RoundedBoxGeometry(w,h,d,3,Math.min(o.r??.02,w/2.01,h/2.01,d/2.01)),c.isMaterial?c:std(c,o.ro??.75,o.m||{}),x,y,z,o.p||g,o.cast??true);
 const cyl=(a,b,h,c,x,y,z,o={})=>add(new T.CylinderGeometry(a,b,h,o.s||32),c.isMaterial?c:std(c,o.ro??.6,o.m||{}),x,y,z,o.p||g);
 const sph=(r,c,x,y,z,o={})=>add(new T.SphereGeometry(r,28,20),c.isMaterial?c:std(c,o.ro??.6,o.m||{}),x,y,z,o.p||g);
 const em=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)});
 // paredes y piso
 const wall=std('#46517A',.95),X=2.25,Z0=-2,Hh=3.1;
 const sh=new T.Shape([[-X,0],[X,0],[X,Hh],[-X,Hh]].map(p=>new T.Vector2(...p)));const wx=.92,wy=1.68,ww=1.06,wh=1.12;sh.holes.push(new T.Path([[wx-ww/2,wy-wh/2],[wx+ww/2,wy-wh/2],[wx+ww/2,wy+wh/2],[wx-ww/2,wy+wh/2]].map(p=>new T.Vector2(...p))));
 add(new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false}),wall,0,0,Z0-.12);
 for(const s of[-1,1]){const p=add(new T.PlaneGeometry(6.5,Hh),wall,s*X,Hh/2,1.25);p.rotation.y=-s*Math.PI/2}
 const floorT=cv(1024,2048,(c,w,h)=>{const n=8;for(let i=0;i<n;i++){let y=-rnd(i)*500;let k=0;while(y<h){const l=420+rnd(i*9+k)*260,b=.82+rnd(i*31+k*7)*.3;c.fillStyle=`rgb(${150*b},${98*b},${62*b})`;c.fillRect(i*w/n,y,w/n,l);for(let q=0;q<26;q++){c.strokeStyle=`rgba(60,30,12,${.05+rnd(q+i*50+k*9)*.12})`;c.lineWidth=1+rnd(q)*2;c.beginPath();const x=i*w/n+rnd(q*3+i+k)*w/n;c.moveTo(x,y);c.bezierCurveTo(x+8,y+l*.3,x-8,y+l*.6,x+3,y+l);c.stroke()}c.strokeStyle='rgba(20,8,4,.75)';c.lineWidth=4;c.strokeRect(i*w/n,y,w/n,l);y+=l;k++}}});
 const fl=add(new T.PlaneGeometry(2*X,6.6),std('#fff',.42,{map:floorT}),0,0,1.2,g,false);fl.rotation.x=-Math.PI/2;
 // techo invisible que solo da sombra
 const inv=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});const cei=add(new T.BoxGeometry(5,.1,2.6),inv,0,Hh+.06,-.9);cei.castShadow=true;
 for(const[w,x,z,ry]of[[2*X,0,Z0+.015,0]]){box(w,.1,.03,'#e9e4dc',x,.05,z,{r:.008})}box(.03,.1,6.4,'#e9e4dc',-X+.015,.05,1.1,{r:.008});box(.03,.1,3,'#e9e4dc',X-.015,.05,-.5,{r:.008});
 // tira LED
 const led=em('#a45bff');box(2*X-.1,.03,.03,led,0,Hh-.12,Z0+.05,{cast:false});box(.03,.03,5,led,-X+.05,Hh-.12,.5,{cast:false});box(.03,.03,3,led,X-.05,Hh-.12,-.5,{cast:false});
 // ventana
 const sky=cv(512,540,()=>{});const skyM=new T.MeshBasicMaterial({map:sky});add(new T.PlaneGeometry(ww*1.7,wh*1.7),skyM,wx,wy,Z0-.5,g,false);
 const fr='#ece7df';box(ww+.12,.06,.16,fr,wx,wy+wh/2+.02,Z0);box(ww+.2,.05,.24,fr,wx,wy-wh/2-.02,Z0+.04);for(const s of[-1,1])box(.06,wh+.06,.16,fr,wx+s*(ww/2+.02),wy,Z0);box(.035,wh,.05,fr,wx,wy,Z0-.05);box(ww,.035,.05,fr,wx,wy+.1,Z0-.05);
 const cur=std('#5f6fb8',.95,{side:T.DoubleSide});for(const s of[-1,1]){const pg=new T.PlaneGeometry(.34,1.55,40,6),a=pg.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*75)*.025);pg.computeVertexNormals();add(pg,cur,wx+s*(ww/2+.13),wy-.08,Z0+.12)}
 const rod=cyl(.014,.014,ww+.75,'#3a3f52',wx,wy+wh/2+.13,Z0+.12);rod.rotation.z=Math.PI/2;
 // hoja de seguimiento pegada en la pared
 const boardT=cv(800,1040,()=>{}),bx=-.5,by=1.78;const bp=add(new T.PlaneGeometry(.8,1.04),std('#fff',.9,{map:boardT,emissive:'#fff',emissiveMap:boardT,emissiveIntensity:.12}),bx,by,Z0+.03,g,false);bp.rotation.z=.015;
 // neón
 const neonT=cv(1024,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.font='190px Anton';c.textAlign='center';c.lineJoin='round';for(const[s,y]of[['SIN',215],['EXCUSAS',435]]){c.strokeStyle='#ff4fa0';c.lineWidth=16;c.strokeText(s,450,y);c.strokeStyle='#ffe3f1';c.lineWidth=5;c.strokeText(s,450,y)}c.beginPath();c.moveTo(905,150);c.lineTo(815,300);c.lineTo(885,300);c.lineTo(840,440);c.lineTo(965,255);c.lineTo(893,255);c.lineTo(935,150);c.closePath();c.strokeStyle='#ffd84f';c.lineWidth=16;c.stroke();c.strokeStyle='#fffbe0';c.lineWidth=5;c.stroke()});
 const neon=new T.MeshBasicMaterial({map:neonT,transparent:true});const ne=add(new T.PlaneGeometry(.98,.49),neon,-1.68,2.0,Z0+.04,g,false);ne.receiveShadow=false;
 // cama contra la pared izquierda (cabecera al fondo)
 const cx=-1.62;box(1.12,.95,.09,'#3b2c28',cx,.55,Z0+.09,{r:.04});box(1.1,.24,2.15,'#4a3630',cx,.2,Z0+1.2,{r:.03});box(1.04,.24,2.06,'#e8e4ee',cx,.42,Z0+1.18,{r:.09});
 const pil=box(.74,.15,.4,'#ffffff',cx,.585,Z0+.4,{r:.07,ro:.95});pil.rotation.x=.12;
 const dg=new T.PlaneGeometry(1.2,1.0,60,50),da=dg.attributes.position;for(let i=0;i<da.count;i++){const x=da.getX(i),y=da.getY(i);let z=.03+.018*Math.sin(x*13+y*7)+.014*Math.sin(y*21-x*9)+.03*Math.max(0,(y-.25))*3;const e=Math.abs(x)-.5;if(e>0)z-=e*3.2;if(y<-.46)z-=(-.46-y)*4;da.setZ(i,z)}dg.computeVertexNormals();
 const duv=add(dg,std('#3f5fae',.95,{side:T.DoubleSide}),cx,.56,Z0+1.76);duv.rotation.x=-Math.PI/2;
 // sudadera y control
 const pad=new T.Group();pad.position.set(-1.24,.645,Z0+2.0);pad.rotation.y=.5;g.add(pad);box(.15,.035,.085,'#f4f4f7',0,0,0,{p:pad,r:.017});for(const s of[-1,1])box(.045,.035,.09,'#f4f4f7',s*.065,-.002,.035,{p:pad,r:.017});for(const s of[-1,1])cyl(.012,.012,.02,'#222',s*.03,.022,.02,{p:pad});
 // pósters pared izquierda
 const po=(f,z,y,w,h)=>{const t=cv(300,420,f);box(.02,h+.04,w+.04,'#1b1d28',-X+.01,y,z,{r:.004});const p=add(new T.PlaneGeometry(w,h),std('#fff',.8,{map:t}),-X+.024,y,z,g,false);p.rotation.y=Math.PI/2};
 po((c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ff8a5c');q.addColorStop(1,'#5b2a86');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#ffe9a8';c.beginPath();c.arc(150,190,70,0,7);c.fill();c.fillStyle='#24143f';c.beginPath();c.moveTo(0,420);c.lineTo(0,300);c.lineTo(90,200);c.lineTo(160,290);c.lineTo(220,230);c.lineTo(300,320);c.lineTo(300,420);c.fill()},-1.0,1.75,.5,.7);
 po((c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='120px Anton';c.textAlign='center';c.fillText('HOY',150,190);c.fillStyle='#e63946';c.font='86px Anton';c.fillText('SE PUEDE',150,310,250)},-.25,1.75,.5,.7);
 // escritorio
 const dx=1.28,dz=Z0+.38;box(1.5,.05,.62,'#8b5e3c',dx,.74,dz,{r:.012,ro:.5});for(const s of[-1,1])for(const q of[-1,1])box(.05,.72,.05,'#23252f',dx+s*.68,.36,dz+q*.26,{r:.008});
 const scr=cv(640,360,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,'#1a2a6c');q.addColorStop(.6,'#8b2fc9');q.addColorStop(1,'#ff5a7a');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.92)';c.font='120px Anton';c.textAlign='center';c.fillText('GG',w/2,205);c.font='34px Anton';c.fillText('NIVEL 25',w/2,262);c.fillStyle='#7DF0FF';c.fillRect(170,290,300,12);c.fillStyle='#fff';c.fillRect(170,290,210,12)});
 const sm=new T.MeshBasicMaterial({map:scr});box(.72,.43,.035,'#15161d',1.12,1.1,dz-.12,{r:.014});add(new T.PlaneGeometry(.68,.385),sm,1.12,1.1,dz-.1,g,false);box(.05,.16,.04,'#15161d',1.12,.84,dz-.14);box(.24,.015,.16,'#15161d',1.12,.772,dz-.13);
 const kb=cv(420,130,(c,w,h)=>{c.fillStyle='#101119';c.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let k=0;k<14;k++){c.fillStyle=`hsl(${k*25+r*12},95%,62%)`;c.beginPath();c.roundRect(8+k*29,8+r*30,24,24,5);c.fill()}});const kbm=new T.MeshBasicMaterial({map:kb});box(.42,.025,.14,'#101119',1.08,.778,dz+.16,{r:.008});const kp=add(new T.PlaneGeometry(.4,.125),kbm,1.08,.792,dz+.16,g,false);kp.rotation.x=-Math.PI/2;box(.055,.028,.09,'#f2f2f5',1.4,.78,dz+.16,{r:.013});
 box(.2,.44,.42,'#14151d',1.87,.985,dz-.02,{r:.015});const fan=[];for(const y of[.88,1.03]){const m=em(y<1?'#36e0ff':'#ff4fd0');const t=add(new T.TorusGeometry(.055,.009,10,40),m,1.87,y,dz+.195);fan.push(m)}
 const lamp=new T.Group();lamp.position.set(.66,.765,dz-.12);g.add(lamp);cyl(.06,.07,.02,'#e84a4a',0,.01,0,{p:lamp});const a1=cyl(.009,.009,.28,'#e84a4a',-.02,.15,0,{p:lamp});a1.rotation.z=.15;const hd=cyl(.03,.075,.1,'#e84a4a',.02,.3,.04,{p:lamp});hd.rotation.x=-.4;const bulb=em('#ffd9a0',2);sph(.032,bulb,.02,.265,.055,{p:lamp});
 cyl(.036,.032,.085,'#fff',1.62,.808,dz+.14);const as=add(new T.TorusGeometry(.024,.007,8,20),std('#fff',.5),1.662,.808,dz+.14);
 // repisa
 box(.62,.035,.2,'#8b5e3c',1.85,1.62,Z0+.12);const bk=['#e63946','#f1a208','#2a9d8f','#577590','#f2e8cf','#6a4c93'];let xx=1.6;bk.forEach((c,i)=>{const h=.18+rnd(i)*.07;box(.034,h,.13,c,xx,1.64+h/2,Z0+.12,{r:.005});xx+=.037});
 const tr=std('#ffc93c',.25,{metalness:.7});cyl(.05,.022,.09,tr,1.93,1.76,Z0+.12);cyl(.01,.01,.05,tr,1.93,1.69,Z0+.12);cyl(.035,.04,.025,'#2b2b33',1.93,1.65,Z0+.12);box(.11,.075,.06,'#22242e',2.07,1.677,Z0+.12);const le=cyl(.025,.025,.04,'#0a0a10',2.07,1.677,Z0+.17);le.rotation.x=Math.PI/2;
 // silla gamer
 const ch=new T.Group();ch.position.set(1.72,0,Z0+1.12);ch.rotation.y=2.5+Math.PI;g.add(ch);const cr='#d33c4a',ck='#191b24';box(.5,.1,.48,ck,0,.48,0,{p:ch,r:.045});const ba=box(.46,.74,.1,ck,0,.9,-.24,{p:ch,r:.045});ba.rotation.x=-.12;for(const s of[-1,1]){const q=box(.07,.7,.115,cr,s*.17,.9,-.235,{p:ch,r:.03});q.rotation.x=-.12;box(.06,.04,.28,ck,s*.29,.68,0,{p:ch});box(.03,.2,.04,ck,s*.29,.58,0,{p:ch})}box(.24,.12,.07,cr,0,1.19,-.245,{p:ch,r:.03});cyl(.03,.03,.3,'#444955',0,.3,0,{p:ch});for(let i=0;i<5;i++){const a=i*1.2566,q=box(.28,.035,.045,'#23252f',Math.cos(a)*.14,.1,Math.sin(a)*.14,{p:ch});q.rotation.y=-a;sph(.03,'#111',Math.cos(a)*.27,.035,Math.sin(a)*.27,{p:ch})}
 // guitarra
 const gu=new T.Group();gu.position.set(.12,.3,Z0+.2);gu.rotation.set(-.14,0,-.1);g.add(gu);const gs=new T.Shape();gs.moveTo(0,-.2);gs.bezierCurveTo(.24,-.22,.22,.02,.12,.05);gs.bezierCurveTo(.14,.1,.2,.2,.13,.23);gs.bezierCurveTo(.08,.2,.05,.13,0,.13);gs.bezierCurveTo(-.05,.13,-.08,.24,-.17,.2);gs.bezierCurveTo(-.2,.12,-.13,.08,-.12,.03);gs.bezierCurveTo(-.24,-.02,-.22,-.22,0,-.2);
 add(new T.ExtrudeGeometry(gs,{depth:.035,bevelSize:.012,bevelThickness:.01,bevelSegments:4,curveSegments:24}),std('#d8232f',.22),0,0,0,gu);box(.045,.62,.025,'#7a4a28',0,.4,.045,{p:gu,r:.008});box(.075,.14,.022,'#d8232f',0,.77,.04,{p:gu,r:.012});for(const y of[-.03,.05])box(.09,.025,.012,'#f5f5f5',0,y,.052,{p:gu,r:.005});
 // planta
 cyl(.13,.1,.24,'#e8e1d6',2.02,.12,Z0+1.95-.2);const lf=std('#2f9e5b',.7,{side:T.DoubleSide});for(let i=0;i<13;i++){const a=i*2.4,t=.35+rnd(i)*.55,sg=new T.SphereGeometry(1,14,10);sg.scale(.055,.24,.012);sg.translate(0,.24,0);const o=add(sg,lf,2.02,.22+(i%4)*.05,Z0+1.75);o.rotation.set(0,a,0);o.rotateX(t)}
 // balón
 const ball=sph(.122,std('#e8772e',.8),-.88,.122,Z0+.35);for(const r of[[0,0],[Math.PI/2,0],[0,Math.PI/2]]){const o=add(new T.TorusGeometry(.1225,.0035,6,50),std('#22140c'),-.88,.122,Z0+.35);o.rotation.set(r[0]+.3,r[1]+.4,0)}
 // colchoneta
 const matM=std('#4A3F94',.9);box(2.1,.022,.8,matM,.02,.011,.45,{r:.01});
 // delante: pesas, tenis, vaso, pesa rusa
 const dum=(x,z,ry,c)=>{const q=new T.Group();q.position.set(x,.065,z);q.rotation.y=ry;g.add(q);const b=cyl(.015,.015,.26,'#b8bec9',0,0,0,{p:q,ro:.3});b.rotation.z=Math.PI/2;for(const s of[-1,1])for(const[o,r]of[[.075,.065],[.108,.055]]){const e=cyl(r,r,.032,c,s*o,0,0,{p:q,s:6});e.rotation.z=Math.PI/2}};dum(-1.0,1.35,.35,'#2b2f3d');dum(-.78,1.52,.15,'#2b2f3d');
 const kbk=new T.Group();kbk.position.set(1.42,0,.05);g.add(kbk);sph(.115,'#20222c',0,.112,0,{p:kbk,ro:.35});const hk=add(new T.TorusGeometry(.066,.017,12,30),std('#20222c',.35),0,.235,0,kbk);const nt=cv(128,128,c=>{c.fillStyle='#FFCF5C';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.fillStyle='#111';c.font='76px Anton';c.textAlign='center';c.fillText('16',64,92)});const np=add(new T.CircleGeometry(.05,24),std('#fff',.6,{map:nt}),0,.115,.117,kbk,false);
 const shoe=(x,z,ry)=>{const q=new T.Group();q.position.set(x,0,z);q.rotation.y=ry;g.add(q);box(.1,.03,.28,'#fff',0,.017,0,{p:q,r:.014});box(.092,.06,.15,'#e3342f',0,.055,.06,{p:q,r:.028});box(.09,.1,.15,'#e3342f',0,.075,-.055,{p:q,r:.03});for(let i=0;i<3;i++)box(.06,.008,.012,'#fff',0,.09-.006*i,.03+i*.028,{p:q,r:.003})};shoe(1.1,1.42,-.5);shoe(1.27,1.36,-.2);
 cyl(.045,.038,.17,std('#dfe7f2',.25,{transparent:true,opacity:.75}),-.35,.085,1.42);cyl(.047,.047,.035,'#e3342f',-.35,.185,1.42);
 // teléfono con cronómetro
 const phT=cv(360,720,()=>{});const ph=new T.Group();ph.position.set(1.18,.0,.62);ph.rotation.y=-.35;g.add(ph);const pi=new T.Group();pi.position.set(0,.125,0);pi.rotation.x=-.2;ph.add(pi);box(.125,.245,.012,'#0c0d13',0,0,0,{p:pi,r:.006});add(new T.PlaneGeometry(.115,.23),new T.MeshBasicMaterial({map:phT}),0,0,.0068,pi,false);box(.08,.05,.09,'#2b2f3d',0,.025,-.045,{p:ph});
 ph.visible=false;
 // muro de ladrillo de práctica (se ve de canto desde el frente)
 const muro=new T.Group();muro.position.set(-.62,0,.45);g.add(muro);const lad=(w,h)=>cv(w,h,c=>{c.fillStyle='#4a2f2c';c.fillRect(0,0,w,h);const bh=64,bw=130;for(let r=0;r*bh<h;r++)for(let k=-1;k*bw<w;k++){const q=rnd(r*17+k*5+3),v=.82+q*.3;c.fillStyle=`rgb(${182*v},${92*v},${70*v})`;c.fillRect(k*bw+(r%2)*65+4,r*bh+4,bw-8,bh-8)}});
 const mL=std('#fff',.9,{map:lad(600,1200)}),mC=std('#fff',.9,{map:lad(110,1200)});add(new T.BoxGeometry(.2,2.25,1.1),[mL,mL,mC,mC,mC,mC],0,1.125,0,muro);box(.26,.05,1.16,'#e9e4dc',0,2.27,0,{p:muro,r:.01});box(.24,.09,1.14,'#e9e4dc',0,.045,0,{p:muro,r:.01});
 // cajón para subir los pies
 const caja=new T.Group();caja.position.set(-.58,0,.45);g.add(caja);box(.42,.46,.5,'#c98f4e',0,.23,0,{p:caja,r:.012});for(const y of[.03,.43])box(.44,.05,.52,'#8b5e3c',0,y,0,{p:caja,r:.01});for(const q of[-1,1])box(.05,.42,.02,'#8b5e3c',q*.185,.23,.255,{p:caja,r:.004});box(.13,.035,.01,'#3a2416',0,.3,.256,{p:caja,r:.004});
 // tomate que cubre la cabeza
 const tom=new T.Group();g.add(tom);const tg=new T.SphereGeometry(.19,48,32),ta=tg.attributes.position;for(let i=0;i<ta.count;i++){const x=ta.getX(i),y=ta.getY(i),z=ta.getZ(i),a=Math.atan2(z,x),h=Math.hypot(x,z)/.19,f=1+.035*Math.cos(a*5)*h;ta.setXYZ(i,x*f*1.06,y*.93-(y>0?.05*Math.pow(1-h,2):0),z*f*1.06)}tg.computeVertexNormals();add(tg,std('#d91207',.4,{emissive:'#5a0400',emissiveIntensity:.35}),0,0,0,tom);
 for(let i=0;i<6;i++){const e=new T.SphereGeometry(1,12,8);e.scale(.03,.012,.085);e.translate(0,0,.07);const o=add(e,std('#2fa84f'),0,.152,0,tom);o.rotation.order='YXZ';o.rotation.set(.35,i*1.047,0)}cyl(.012,.016,.07,'#2f7d3f',0,.185,0,{p:tom});tom.visible=false;
 // libros en la espalda (solo una escena)
 const lib=new T.Group();lib.visible=false;g.add(lib);[['#e63946',.3,.05,.21],['#f1a208',.27,.045,.2],['#2a9d8f',.29,.055,.2]].reduce((y,[c,w,h,d],i)=>{const b=box(w,h,d,c,(i-1)*.012,y+h/2,0,{p:lib,r:.008});box(w-.02,h-.014,d,'#f7f1e1',(i-1)*.012+.008,y+h/2,.004,{p:lib,r:.003});return y+h},0);cyl(.038,.034,.09,'#fff',0,.2,0,{p:lib});const mt=add(new T.TorusGeometry(.026,.007,8,20),std('#fff',.5),.045,.2,0,lib);cyl(.033,.033,.004,'#4a2a16',0,.2435,0,{p:lib});
 // luces
 const hem=new T.HemisphereLight('#fff','#444',.6);scene.add(hem);
 const key=new T.SpotLight('#fff',30,0,.52,.75,1.6);key.position.set(-1.3,3.05,3.4);key.target.position.set(.05,.95,-.5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.near=1.5;key.shadow.camera.far=9;key.shadow.bias=-.0004;key.shadow.normalBias=.015;key.shadow.radius=7;scene.add(key,key.target);
 const sun=new T.DirectionalLight('#ffc27a',0);sun.position.set(wx+.55,wy+1.75,Z0-1.9);sun.target.position.set(wx-.62,.0,Z0+2.35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:.2,far:8});sun.shadow.bias=-.0006;sun.shadow.normalBias=.01;sun.shadow.radius=2.5;scene.add(sun,sun.target);
 const pl=(c,x,y,z,d)=>{const l=new T.PointLight(c,1,d,1.7);l.position.set(x,y,z);scene.add(l);return l};
 const lN=pl('#ff4fa0',-1.5,1.95,Z0+.45,3.2),lL=pl('#8a4bff',0,2.75,Z0+.6,5),lM=pl('#8a5bff',1.1,1.1,Z0+.75,2.2),lD=pl('#ffb066',.7,1.0,Z0+.45,1.6),lB=pl('#ffb27a',.3,.5,.5,4);
 // cielo
 const pintaCielo=w=>{const c=sky.userData.c.getContext('2d'),W=512,H=540,q=c.createLinearGradient(0,0,0,H);[[0,'#0a1130','#5aa7e8'],[.5,'#1b2a5e','#ffc48a'],[1,'#3a3f86','#ff8f5e']].forEach(s=>q.addColorStop(s[0],'#'+C(s[1],s[2],w).getHexString()));c.fillStyle=q;c.fillRect(0,0,W,H);
  c.globalAlpha=1-w;c.fillStyle='#fff';for(let i=0;i<60;i++)c.fillRect(rnd(i)*W,rnd(i+99)*300,2+rnd(i+5)*2,2+rnd(i+5)*2);c.fillStyle='#fdf6dc';c.beginPath();c.arc(330,170,34,0,7);c.fill();c.globalAlpha=w;const r=c.createRadialGradient(200,L(470,270,w),10,200,L(470,270,w),190);r.addColorStop(0,'#fffbe6');r.addColorStop(.22,'#ffe49a');r.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=r;c.fillRect(0,0,W,H);c.globalAlpha=1;
  for(let i=0;i<13;i++){const x=i*42-10,h=120+rnd(i+20)*150;c.fillStyle='#'+C('#11162f',i%2?'#8a5a63':'#a06a66',w).getHexString();c.fillRect(x,H-h,44,h);for(let a=0;a<3;a++)for(let b=0;b<9;b++)if(rnd(i*50+a*9+b)>.5){c.fillStyle=w<.6?`rgba(255,214,120,${.95-w})`:'rgba(255,235,200,.35)';c.fillRect(x+6+a*12,H-h+10+b*16,7,9)}}sky.needsUpdate=true};
 let lw=-1,lb='',lp='';const c2=boardT.userData.c.getContext('2d'),c3=phT.userData.c.getContext('2d');
 return{g,lib,pad,muro,caja,tom,ph,key,sun,ball,by,bx,Z0,
  actualizar(w,t,dim=1){const k=Math.round(w*20)/20;if(k!=lw){pintaCielo(k);lw=k}
   wall.color.copy(C('#59566f','#b98253',w));matM.color.copy(C('#6a5cc4','#2f9c90',w));cur.color.copy(C('#4a5aa8','#e98f63',w));
   hem.color.copy(C('#c3caf5','#fff0dc',w));hem.groundColor.copy(C('#4a4468','#a8673c',w));hem.intensity=L(.62,.72,w)*dim;key.color.copy(C('#ffe7c9','#ffd9a4',w));key.intensity=L(46,50,w)*dim;
   sun.intensity=L(.0,6.5,Math.max(0,(w-.25)/.75))*dim;sun.visible=w>.26;const e=(1-.8*w)*dim,fl=.96+.04*Math.sin(t*37)*Math.sin(t*11);lN.intensity=1.1*e*fl;lL.intensity=2*e;lM.intensity=1.5*(1-.5*w)*dim;lD.intensity=1.6*(1-.9*w)*dim;lB.intensity=1.5*w*dim;
   led.color.set('#a45bff').multiplyScalar(L(1.9,.8,w)*Math.max(.15,dim));neon.color.setScalar(L(1.6,.75,w)*fl*Math.max(.15,dim));sm.color.setScalar(.9*Math.max(.1,dim));kbm.color.setScalar(.95*Math.max(.1,dim));bulb.color.set('#ffd9a0').multiplyScalar(L(2.2,.5,w)*Math.max(.1,dim));skyM.color.setScalar(L(1,1.25,w)*Math.max(.12,dim));fan.forEach(m=>{m.color.setScalar(1).multiplyScalar(dim);});fan[0].color.set('#36e0ff').multiplyScalar(1.2*dim);fan[1].color.set('#ff4fd0').multiplyScalar(1.2*dim)},
  pizarra(o){const key=JSON.stringify(o);if(key==lb)return;lb=key;c2.clearRect(0,0,800,1040);hoja(c2,400,520,1,o);boardT.needsUpdate=true},
  crono(s,rojo){const k=s+'|'+rojo;if(k==lp)return;lp=k;const c=c3;c.fillStyle='#0b1020';c.fillRect(0,0,360,720);c.textAlign='center';c.fillStyle='#9fb0d8';c.font='40px Anton';c.fillText('PLANCHA',180,150);c.lineWidth=20;c.strokeStyle='#26304f';c.beginPath();c.arc(180,350,140,0,7);c.stroke();c.strokeStyle=rojo?'#FF5A55':'#FFCF5C';c.lineCap='round';c.beginPath();c.arc(180,350,140,-Math.PI/2,-Math.PI/2+Math.max(.01,s/120)*2*Math.PI);c.stroke();c.fillStyle='#fff';c.font='108px Anton';c.fillText(fmt(s),180,390);c.fillStyle='#7f8db5';c.font='46px Anton';c.fillText('DE 2:00',180,590);phT.needsUpdate=true}}}
export const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

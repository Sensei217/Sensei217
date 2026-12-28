// Posproceso: oclusión ambiental, desenfoque de fondo, brillo, color y viñeta.
export function post(T,R,W,H){const o=(w,h,x={})=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,...x});
 const A=o(W,H,{samples:4,depthTexture:new T.DepthTexture(W,H)}),hw=W/2,hh=H/2,ao=o(hw,hh),ao2=o(hw,hh),b1=o(W/4,H/4),b2=o(W/4,H/4),g1=o(W/4,H/4),g2=o(W/4,H/4);
 const qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qs=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));qs.add(q);const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const m=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;\n'+fs,uniforms:Object.fromEntries(Object.entries(u).map(([k,x])=>[k,{value:x}])),depthTest:false,depthWrite:false});
 const dep='uniform sampler2D d;uniform float n,f;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*n*f/(f+n-z*(f-n));}\n';
 const mA=m(dep+`uniform vec2 tn,px;vec3 P(vec2 p){return vec3((p*2.-1.)*tn,-1.)*Z(p);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec3 p=P(v);vec3 a=P(v+vec2(px.x,0.))-p,a2=p-P(v-vec2(px.x,0.)),b=P(v+vec2(0.,px.y))-p,b2=p-P(v-vec2(0.,px.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n_=normalize(cross(a,b));
  float o=0.,r0=h(gl_FragCoord.xy)*6.283;const int N=14;for(int i=0;i<N;i++){float t=(float(i)+.5)/float(N),an=r0+float(i)*2.4;vec2 q=v+vec2(cos(an),sin(an))*sqrt(t)*.22/(-p.z*tn*2.);vec3 s=P(q)-p;float l=length(s);o+=max(0.,dot(s,n_)/(l+1e-4)-.12)*smoothstep(.45,.05,l);}
  gl_FragColor=vec4(1.-clamp(o/float(N)*2.3,0.,.8));}`,{d:A.depthTexture,n:.05,f:30,tn:new T.Vector2,px:new T.Vector2(1/hw,1/hh)});
 const mAb=m(dep+`uniform sampler2D t;uniform vec2 px;void main(){float z=Z(v),s=0.,w=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){vec2 q=v+vec2(float(i),float(j))*px;float k=exp(-abs(Z(q)-z)*14.);s+=texture2D(t,q).r*k;w+=k;}gl_FragColor=vec4(s/w);}`,{d:A.depthTexture,n:.05,f:30,t:ao.texture,px:new T.Vector2(1/hw,1/hh)});
 const mD=m(dep+`uniform sampler2D t;uniform float fo;uniform vec2 px;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 q=v+(vec2(float(i),float(j))-1.5)*px;float k=.02+smoothstep(.35,1.1,Z(q)-fo);s+=vec4(min(texture2D(t,q).rgb,vec3(4.))*k,k);}gl_FragColor=vec4(s.rgb/s.a,s.a/16.);}`,{d:A.depthTexture,n:.05,f:30,t:A.texture,fo:3,px:new T.Vector2(1/W,1/H)});
 const mB=m(`uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.));float m=dot(c,vec3(.33,.45,.22));gl_FragColor=vec4(c*max(0.,m-1.15)/max(m,.001)*1.1,1.);}`,{t:A.texture});
 const mG=m(`uniform sampler2D t;uniform vec2 dr;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-7;i<=7;i++){float k=exp(-float(i*i)/22.);s+=texture2D(t,v+dr*float(i))*k;w+=k;}gl_FragColor=s/w;}`,{t:null,dr:new T.Vector2});
 const mF=m(dep+`uniform sampler2D t,o,bl,gw;uniform float fo,blur,sat,red,oro,mb,dim,ex,tt;
  float I(vec2 p){return 1./Z(p);}
  float tinta(vec2 p){float r=1.35;vec2 a=vec2(r/1080.,0.),b=vec2(0.,r/1920.);float m=min(min(texture2D(t,p+a).a,texture2D(t,p-a).a),min(texture2D(t,p+b).a,texture2D(t,p-b).a));m=min(m,min(texture2D(t,p+a*4.).a,texture2D(t,p-a*4.).a));m=min(m,min(texture2D(t,p+b*4.).a,texture2D(t,p-b*4.).a));float z=I(p),e=abs(I(p+a)+I(p-a)-2.*z)+abs(I(p+b)+I(p-b)-2.*z);return smoothstep(.0035,.011,e/z)*step(.98,m);}

  vec3 sm(vec2 p){vec3 a=texture2D(t,p).rgb;a*=mix(1.,texture2D(o,p).r,.9);float k=smoothstep(.45,2.2,Z(p)-fo)*min(1.,blur*1.15);k=max(k,blur>1.2?.0:0.);a*=1.-.93*tinta(p);return mix(a,texture2D(bl,p).rgb*.92,k);}
  vec3 tm(vec3 c){float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b));float s=.72;if(p<s)return c;float d=1.-s,np=1.-d*d/(p+d-s);c*=np/p;float g=1.-1./(.15*(p-np)+1.);return mix(c,vec3(np),g);}
  void main(){vec3 c;if(abs(mb)>.002){c=vec3(0.);for(int i=0;i<9;i++)c+=sm(clamp(v+vec2(mb*(float(i)/8.-.5),0.),.001,.999));c/=9.;}else c=sm(v);
  c+=texture2D(gw,v).rgb*1.1;c*=ex;vec2 e=v-.5;float r=length(e*vec2(.9,1.));c*=1.-smoothstep(.26,.78,r)*.72;c=tm(c);
  c=mix(c,c*vec3(1.12,.62,.6),red*smoothstep(.2,.7,r)*1.6);c=mix(c,c*vec3(1.08,.98,.8),oro);
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat*.96);float gr=fract(sin(dot(floor(v*vec2(540.,960.))+floor(tt*12.)*7.,vec2(12.9898,78.233)))*43758.5453)-.5;c*=1.+gr*.09;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`,{d:A.depthTexture,n:.05,f:30,t:A.texture,o:ao2.texture,bl:b2.texture,gw:g2.texture,fo:3,blur:1,sat:1,red:0,oro:0,mb:0,dim:1,ex:1,tt:0});
 const run=(mt,t)=>{q.material=mt;R.setRenderTarget(t);R.render(qs,qc)};const ga=(s,t2,k)=>{mG.uniforms.t.value=s.texture;mG.uniforms.dr.value.set(k*4/W,0);run(mG,t2);mG.uniforms.t.value=t2.texture;mG.uniforms.dr.value.set(0,k*4/H);run(mG,s)};
 return(sc,cam,p)=>{R.setRenderTarget(A);R.render(sc,cam);const t=Math.tan(cam.fov*Math.PI/360);mA.uniforms.tn.value.set(t*W/H,t);run(mA,ao);run(mAb,ao2);mD.uniforms.fo.value=p.focus;run(mD,b2);ga(b2,b1,p.blur>1?1.3:.7);run(mB,g2);ga(g2,g1,1);ga(g2,g1,2.4);
  const u=mF.uniforms;u.fo.value=p.focus;u.blur.value=p.blur;u.sat.value=p.sat;u.red.value=p.red;u.oro.value=p.oro;u.mb.value=p.mb;u.ex.value=p.exp;u.tt.value=p.t;run(mF,null)}}

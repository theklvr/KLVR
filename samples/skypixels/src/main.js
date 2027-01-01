import './style.css';
import * as THREE from 'three';
import{heroDrone,smallDrone}from'./drone.js';
import*as S from'./shapes.js';
const $=s=>document.querySelector(s),N=S.N,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
const stage=$('.stage'),show=$('.show'),root=document.documentElement;
let W,H,asp,word='SkyPixels',kind='grid',logo=null;
/* ---------- text that follows the scroll ---------- */
let P=0,Ps=0;
function read(){const r=show.getBoundingClientRect();P=cl(-r.top/(r.height-innerHeight))}
const day=new THREE.Color('#dcdeda'),sun=new THREE.Color('#f0a877'),dusk=new THREE.Color('#4a3a55'),night=new THREE.Color('#07090f'),bg=new THREE.Color;
function paint(p){const a=sm(.3,.42,p),b=sm(.4,.48,p),c=sm(.46,.56,p);bg.copy(day).lerp(sun,a).lerp(dusk,b).lerp(night,c);const s=show.style;s.setProperty('--bg','#'+bg.getHexString());s.setProperty('--fg',b>.3?'#fff':'#0c0f16');s.setProperty('--glow',sm(.5,.6,p));
  const h=$('h1');h.style.opacity=1-sm(.07,.16,p);h.style.transform=`scale(${1-.16*sm(0,.16,p)})`;h.style.visibility=p>.17?'hidden':'';
  document.querySelectorAll('.say').forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b,o=sm(a,a+.04,p)*(1-sm(b,b+.04,p));e.style.opacity=o;e.style.transform=`translateY(${(1-sm(a,a+.04,p))*40}px)`});
  const q=sm(.62,.68,p),k=$('.ask');k.style.opacity=q;k.style.visibility=q>.02?'visible':'hidden'}
const secs=[...document.querySelectorAll('main>section')];
function ink(){const at=y=>{const e=secs.find(q=>{const r=q.getBoundingClientRect();return r.top<=y&&r.bottom>y});return !e?'#0c0f16':e===show?(Ps>.44?'#fff':'#0c0f16'):'dark'in e.dataset?'#fff':'#0c0f16'};root.style.setProperty('--top',at(34));const y=scrollY;if(y<show.offsetHeight-innerHeight)$('.top').classList.remove('up');else if(Math.abs(y-ly)>6)$('.top').classList.toggle('up',y>ly);ly=y}let ly=0;
/* ---------- the sky ---------- */
let R,cam,scene,hero,inst,pts,led,fogC=new THREE.Color,ok=true;
const pos=new Float32Array(N*3),colr=new Float32Array(N*3),from=new Float32Array(N*3),fc=new Float32Array(N*3),lit=new Float32Array(N),f0=new Float32Array(N),base=new Float32Array(N*3),tc=new Float32Array(N*3),on=new Float32Array(N),del=new Float32Array(N),home=new Float32Array(N*3);let t0=-99,wave=false,tallBy=.3,drag=0,mx=0,my=0;
const COLS=40,GAP=3.1;for(let i=0;i<N;i++){const c=i%COLS,r=i/COLS|0;home[i*3]=(c-COLS/2)*GAP;home[i*3+1]=0;home[i*3+2]=-r*GAP}
const C=new THREE.Vector3(0,44,-20);
function init(){
  R=new THREE.WebGLRenderer({canvas:$('#sky'),alpha:true,antialias:true,powerPreference:'high-performance'});R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.06;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene;cam=new THREE.PerspectiveCamera(30,1,.05,600);scene.fog=new THREE.Fog(0xffffff,40,170);
  /* a soft studio sky for the reflections */
  const e=new THREE.Scene,box=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};e.background=new THREE.Color(.42,.45,.48);box('#ffffff',9,-3,6,2,5,3);box('#fff0dc',5,6,2,3,2.5,5);box('#dbe6ff',3.5,-6,1,-3,4,5);box('#20242b',.5,0,-6,0,14,14);box('#ffffff',4,1,2.4,-7,7,1.2);
  const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(e,.03).texture;
  const k=new THREE.DirectionalLight('#fff3e2',2.3);k.position.set(-1.6,3,1.8);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-.8,right:.8,top:.8,bottom:-.8,near:.5,far:8});k.shadow.radius=5;k.shadow.bias=-.0004;k.shadow.normalBias=.004;scene.add(k);scene.userData.k=k;
  hero=heroDrone();scene.add(hero.G);
  inst=new THREE.InstancedMesh(smallDrone(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5}),N);inst.frustumCulled=false;inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(inst);
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('c',new THREE.BufferAttribute(colr,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('a',new THREE.BufferAttribute(lit,1).setUsage(THREE.DynamicDrawUsage));
  pts=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{h:{value:800},s:{value:1}},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,
    vertexShader:'attribute vec3 c;attribute float a;uniform float h,s;varying vec3 v;varying float o;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;v=c;float z=h*s/-m.z;o=a*min(1.,z/7.);gl_PointSize=clamp(z,7.,150.);}',
    fragmentShader:'varying vec3 v;varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float k=smoothstep(.2,.1,d),g=pow(1.-d,3.2);gl_FragColor=vec4((mix(v,vec3(1.),.72)*k*1.15+v*g*.85)*o,0.);}'}));pts.frustumCulled=false;scene.add(pts);
  for(let i=0;i<N;i++){pos.set(home.subarray(i*3,i*3+3),i*3);from.set(home.subarray(i*3,i*3+3),i*3);base.set(home.subarray(i*3,i*3+3),i*3);colr.set([1,.86,.62],i*3);fc.set([1,.86,.62],i*3);tc.set([1,.86,.62],i*3);on[i]=1;lit[i]=0;f0[i]=1}}
function fly(k){if(!ok)return;kind=k;for(let i=0;i<N;i++){from.set(pos.subarray(i*3,i*3+3),i*3);fc.set(colr.subarray(i*3,i*3+3),i*3);f0[i]=lit[i]}
  if(k==='grid'){wave=false;for(let i=0;i<N;i++){base.set(home.subarray(i*3,i*3+3),i*3);tc.set([1,.86,.62],i*3);on[i]=1;del[i]=Math.random()*.5}}
  else{const p=k==='word'?S.word(word):k==='logo'?logo:S[k]();wave=!!p.wave;let lo=9,hi=-9;for(const q of p){lo=Math.min(lo,q[1]);hi=Math.max(hi,q[1])}tallBy=hi-lo;const o=[...Array(N).keys()].sort((a,b)=>from[a*3]-from[b*3]),q=p.map(x=>x).sort((a,b)=>a[0]-b[0]);let j=0;o.forEach((i,n)=>{const use=Math.floor((n+1)*q.length/N)>j;const t=use?q[j++]:q[Math.min(q.length-1,Math.max(0,j-1))];base.set([t[0],t[1],t[2]],i*3);tc.set([t[3],t[4],t[5]],i*3);on[i]=use?1:0;del[i]=Math.random()*.75+Math.abs(t[0])*.5})}
  t0=calm?-99:performance.now()/1000;document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===k))}
const ease=t=>t<=0?0:t>=1?1:t*t*t*(t*(t*6-15)+10),cp=new THREE.Vector3,cl2=new THREE.Vector3,m4=new THREE.Matrix4;
function size(){W=innerWidth;H=stage.clientHeight;asp=W/H;if(ok){R.setPixelRatio(Math.min(devicePixelRatio||1,W<800?1.75:2));R.setSize(W,H,false);cam.aspect=asp;cam.updateProjectionMatrix();pts.material.uniforms.h.value=H*R.getPixelRatio()}}
function keys(p){const tall=asp<1,a=sm(.05,.36,p),b=sm(.36,.58,p),c=sm(.58,1,p),z=a**2.4;
  const h=tall?[.62,1.02,2.75]:[.1,.78,1.78],g=tall?[16,38,52]:[17,24,40],n=tall?[0,10,150]:[0,8,112],e=tall?[0,13,158]:[0,12,120];
  cp.set(mix(mix(h[0],g[0],z),n[0],b),mix(mix(h[1],g[1],z),n[1],b),mix(mix(h[2],g[2],z),n[2],b));cp.x=mix(cp.x,e[0],c);cp.y=mix(cp.y,e[1],c);cp.z=mix(cp.z,e[2],c);
  cl2.set(mix(mix(tall?-.02:-.33,0,a),0,b),mix(mix(tall?.3:.19,-3,z),C.y-Math.tan(cam.fov*Math.PI/360)*cp.distanceTo(C)*(tall?.34:.25),b),mix(mix(0,-34,z),-20,b))}
let heroYaw=0,last=0;
function frame(ms){requestAnimationFrame(frame);const now=ms/1000,dt=Math.min(.05,now-last);last=now;read();Ps=calm?P:Ps+(P-Ps)*(1-Math.exp(-dt*9));if(Math.abs(P-Ps)<1e-4)Ps=P;paint(Ps);ink();ledFrame();
  const fr=$('.film').getBoundingClientRect();if(innerWidth>800)$('.film').style.setProperty('--w',mix(62,100,sm(1,.25,fr.top/innerHeight))+'%');
  if(!ok||show.getBoundingClientRect().bottom<0)return;const p=Ps;
  if(p>.57&&kind==='grid')fly(logo?'logo':'word');else if(p<.53&&kind!=='grid')fly('grid');
  keys(p);cam.position.copy(cp);const near=1-sm(.03,.2,p);cam.position.x+=mx*.22*near;cam.position.y-=my*.14*near;cam.lookAt(cl2);
  const dark=sm(.36,.54,p),lights=sm(.4,.5,p);fogC.copy(bg);scene.fog.color.copy(fogC);scene.fog.near=mix(20,46,sm(.1,.36,p));scene.fog.far=mix(120,150,sm(.2,.4,p));scene.environmentIntensity=mix(.92,.03,dark);scene.userData.k.intensity=mix(2.3,0,dark);scene.userData.k.color.set('#fff3e2').lerp(new THREE.Color('#ff9a5a'),sm(.28,.42,p));
  const spin=sm(.02,.12,p);hero.G.visible=p<.56;hero.G.rotation.set(.05*Math.sin(now*.7)*(1-spin*.5),-.42+.55*sm(0,.3,p)*.76+(calm?0:Math.sin(now*.33)*.06)*near,.03*Math.sin(now*.9));hero.G.position.y=calm?0:Math.sin(now*.8)*.012;
  hero.props.forEach(q=>{q.P.rotation.y+=q.dir*dt*spin*46;q.d.material.opacity=spin*.95;q.P.children.forEach((b,i)=>{if(i<2){b.material.transparent=spin>.01;b.material.opacity=1-spin*.72}})});hero.led.emissiveIntensity=mix(.25,2.6,lights);
  /* positions */
  const T=now-t0,vis=2*Math.tan(cam.fov*Math.PI/360)*cam.position.distanceTo(C)*asp,sc=Math.min(vis*(asp<1?.86:.7),vis/asp*(asp<1?.42:.49)/tallBy);const sway=calm?0:kind==='word'||kind==='logo'||kind==='flag'?Math.sin(now*.38)*.3:now*.42,y=sway+drag,cy=Math.cos(y),sy=Math.sin(y);let moving=T<5;
  const small=p<.66;for(let i=0;i<N;i++){const k=i*3,e=ease((T-del[i])/2.9),v=4*e*(1-e);let x=base[k],Y=base[k+1],z=base[k+2];
    if(kind!=='grid'){if(wave)z=.05*Math.sin(x*9-now*2.1)*(x+.62);const X=x*cy+z*sy;z=-x*sy+z*cy;x=X*sc+C.x;Y=Y*sc+C.y;z=z*sc+C.z}
    pos[k]=from[k]+(x-from[k])*e+v*Math.sin(i*1.7)*4;pos[k+1]=from[k+1]+(Y-from[k+1])*e+v*Math.cos(i*2.3)*4+(calm?0:Math.sin(now*1.3+i)*.06);pos[k+2]=from[k+2]+(z-from[k+2])*e+v*Math.sin(i*3.1)*6;
    for(let j=0;j<3;j++)colr[k+j]=fc[k+j]+(tc[k+j]-fc[k+j])*cl(e*1.6-.3);const twk=.93+.07*Math.sin(now*9+i*3.3);lit[i]=(f0[i]+((on[i])-f0[i])*e)*(1-.55*v)*twk*(kind==='grid'&&T>4?1:1)}
  const A=pts.geometry.attributes;A.position.needsUpdate=A.c.needsUpdate=true;const L=pts.geometry.attributes.a;for(let i=0;i<N;i++)L.array[i]=cl(lit[i])*0+cl(lit[i]);L.needsUpdate=true;pts.material.uniforms.s.value=(asp<1?2.9:4);pts.visible=lights>.01;pts.material.opacity=1;scene.userData.l=lights;
  pts.material.uniforms.s.value*=mix(.25,1,lights);
  inst.visible=p>.04&&p<.62;if(inst.visible){for(let i=0;i<N;i++){const k=i*3,isHero=i===COLS/2;m4.makeTranslation(pos[k],pos[k+1]-(0),pos[k+2]);if(isHero&&hero.G.visible)m4.makeScale(0,0,0);inst.setMatrixAt(i,m4)}inst.instanceMatrix.needsUpdate=true}
  R.render(scene,cam)}

/* ---------- billboard made of lights ---------- */
const lc=$('#led'),sec=$('.led');let g2,pr,tex,U={};
function ledInit(){g2=lc.getContext('webgl',{antialias:false});if(!g2)return;const sh=(t,s)=>{const o=g2.createShader(t);g2.shaderSource(o,s);g2.compileShader(o);if(!g2.getShaderParameter(o,g2.COMPILE_STATUS))console.error(g2.getShaderInfoLog(o));g2.attachShader(pr,o)};pr=g2.createProgram();
  sh(g2.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}');
  sh(g2.FRAGMENT_SHADER,`precision highp float;uniform vec2 r,g,c;uniform float z,t;uniform sampler2D m;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
  float disc(vec2 p,vec2 o,float s,float e){return smoothstep(s+e,s-e,length(p-o));}
  void main(){vec2 w=(gl_FragCoord.xy-.5*r)/z+c;vec2 q=floor(w),f=fract(w)-.5;float e=1.2/z;vec3 col=vec3(.031,.035,.047);
  vec2 b=abs(w-g*.5)-g*.5;float o=max(b.x,b.y);
  if(o<0.){vec3 s=texture2D(m,vec2((q.x+.5)/g.x,(q.y+.5)/g.y)).rgb;s*=s;s*=.93+.07*h(q+floor(t*3.));
    float near=smoothstep(7.,26.,z);
    vec3 pl=vec3(.022)+.02*smoothstep(.47,.5,max(abs(f.x),abs(f.y)))+.012*h(floor(w*60.));pl+=.03*smoothstep(.06,.0,abs(f.y-.43))*step(abs(f.x),.42);
    vec2 R=vec2(-.2,.13),G=vec2(.2,.13),B=vec2(0.,-.2);float S=.135;vec3 L=vec3(0.);
    float dr=length(f-R),dg=length(f-G),db=length(f-B);
    pl=mix(pl,vec3(.06,.062,.07),max(max(disc(f,R,S+.018,e),disc(f,G,S+.018,e)),disc(f,B,S+.018,e)));
    vec3 lens=vec3(0.);lens+=disc(f,R,S,e)*(vec3(.13,.03,.03)+s.r*vec3(1.5,.2,.1)*(1.-dr*2.6)+s.r*vec3(1.,.8,.7)*exp(-dr*dr*300.));
    lens+=disc(f,G,S,e)*(vec3(.03,.11,.05)+s.g*vec3(.16,1.35,.4)*(1.-dg*2.6)+s.g*vec3(.8,1.,.85)*exp(-dg*dg*300.));
    lens+=disc(f,B,S,e)*(vec3(.03,.04,.14)+s.b*vec3(.15,.4,1.6)*(1.-db*2.6)+s.b*vec3(.8,.85,1.)*exp(-db*db*300.));
    float hl=disc(f,R+vec2(-.04,.05),.022,.02)+disc(f,G+vec2(-.04,.05),.022,.02)+disc(f,B+vec2(-.04,.05),.022,.02);
    vec3 glow=s.r*vec3(1.,.12,.05)*exp(-dr*6.)+s.g*vec3(.1,1.,.3)*exp(-dg*6.)+s.b*vec3(.1,.3,1.)*exp(-db*6.);
    vec3 macro=pl+lens+hl*.22+glow*.3;
    float dotm=smoothstep(.5,.3,length(f));vec3 far=s*mix(1.02,.55+.8*dotm,smoothstep(2.2,7.,z));col=mix(far,macro,near);
    vec2 cab=abs(fract(w/16.)-.5);col*=1.-.16*smoothstep(.5-.9/z/16.*1.,.5,max(cab.x,cab.y))*(1.-near);
  }else{float fr=smoothstep(2.2,2.,o);col=mix(col,vec3(.075,.08,.09)+.03*smoothstep(.5,0.,o),fr);vec3 k=texture2D(m,vec2(clamp(w.x/g.x,.02,.98),clamp(w.y/g.y,.02,.98))).rgb;k*=k;col+=k*.22*exp(-max(o-2.,0.)/9.)*(1.-fr*.7);}
  gl_FragColor=vec4(pow(col,vec3(.4545*1.0))*1.,1.);}`);
  g2.linkProgram(pr);g2.useProgram(pr);g2.bindBuffer(g2.ARRAY_BUFFER,g2.createBuffer());g2.bufferData(g2.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g2.STATIC_DRAW);g2.enableVertexAttribArray(0);g2.bindAttribLocation(pr,0,'p');g2.vertexAttribPointer(g2.getAttribLocation(pr,'p'),2,g2.FLOAT,false,0,0);for(const k of['r','g','c','z','t'])U[k]=g2.getUniformLocation(pr,k);tex=g2.createTexture();ledText()}
const GX=208,GY=80;
function ledText(){if(!g2)return;const c=document.createElement('canvas');c.width=GX;c.height=GY;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,GX,GY);q.addColorStop(0,'#ff8a3c');q.addColorStop(1,'#f0471c');x.fillStyle=q;x.fillRect(0,0,GX,GY);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let s=58;const F=()=>x.font=`600 ${s}px "Funnel Display Variable"`;F();const w=x.measureText(word).width;if(w>GX*.88){s*=GX*.88/w;F()}x.fillText(word,GX/2,GY*.53);g2.bindTexture(g2.TEXTURE_2D,tex);g2.pixelStorei(g2.UNPACK_FLIP_Y_WEBGL,true);g2.texImage2D(g2.TEXTURE_2D,0,g2.RGBA,g2.RGBA,g2.UNSIGNED_BYTE,c);for(const[a,b]of[[10241,9728],[10240,9728],[10242,33071],[10243,33071]])g2.texParameteri(g2.TEXTURE_2D,a,b)}
function ledFrame(){const r=sec.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const p=cl(-r.top/(r.height-innerHeight)),a=sm(.12,.86,p);$('.led__a').style.opacity=1-sm(.1,.28,p);$('.led__b').style.opacity=sm(.74,.9,p);if(!g2)return;const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(lc.clientWidth*d),h=Math.round(lc.clientHeight*d);if(lc.width!==w||lc.height!==h){lc.width=w;lc.height=h}g2.viewport(0,0,w,h);
  const z0=Math.max(w,h)/(w<h?5:7.5),z1=Math.min(w*.9/GX,h*.66/GY),z=Math.exp(mix(Math.log(z0),Math.log(z1),a));g2.uniform2f(U.r,w,h);g2.uniform2f(U.g,GX,GY);g2.uniform1f(U.z,z);g2.uniform1f(U.t,calm?0:performance.now()/1000);const k=Math.pow(a,.35);g2.uniform2f(U.c,mix(GX*.36,GX/2,k),mix(GY*.56,GY/2-h*.075/z,k));g2.drawArrays(g2.TRIANGLES,0,3)}
/* ---------- controls ---------- */
let wait;$('#w').addEventListener('input',e=>{logo=null;word=e.target.value.trim()||'SkyPixels';ledText();clearTimeout(wait);wait=setTimeout(()=>fly('word'),450)});
$('#ask').addEventListener('submit',e=>{e.preventDefault();clearTimeout(wait);$('#w').blur();fly('word')});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>fly(b.dataset.s));
$('#logo').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image;im.onload=()=>{logo=S.picture(im);URL.revokeObjectURL(im.src);if(logo.length)fly('logo')};im.src=URL.createObjectURL(f);e.target.value=''};
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(hold!==null&&Ps>.58)drag=d0+(e.clientX-hold)/innerWidth*4});let hold=null,d0=0;$('#sky').addEventListener('pointerdown',e=>{hold=e.clientX;d0=drag});addEventListener('pointerup',()=>hold=null);addEventListener('pointercancel',()=>hold=null);
let lw=0;addEventListener('resize',()=>{if(innerWidth===lw&&innerWidth<800)return;lw=innerWidth;size()});
Promise.race([document.fonts.load('560 40px "Funnel Display Variable"'),new Promise(r=>setTimeout(r,2500))]).finally(()=>{try{init()}catch(e){ok=false;console.warn('3D is not available',e)}lw=innerWidth;size();ledInit();requestAnimationFrame(frame)});
if(import.meta.env.DEV||location.hash==='#dbg')window.__p=()=>({P,Ps,kind});

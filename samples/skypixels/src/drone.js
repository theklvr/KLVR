import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
/* A light-show drone, one unit from motor to motor. */
const pow=(v,e)=>Math.sign(v)*Math.abs(v)**e;
function pebble(rx,ry,rz,n=2.6,m=2.3,a=72,b=44){const g=new THREE.SphereGeometry(1,a,b),p=g.attributes.position,v=new THREE.Vector3;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const h=Math.hypot(v.x,v.z)||1e-6,c=h>1e-5?v.x/h:1,s=h>1e-5?v.z/h:0,r=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n),q=(h**m+Math.abs(v.y)**m)**(-1/m);p.setXYZ(i,c*r*h*q*rx,v.y*q*ry,s*r*h*q*rz)}g.computeVertexNormals();return g}
function arm(ang,seg=28,rad=14){const A=new THREE.Vector3(.1,-.004,0),B=new THREE.Vector3(.5,.018,0),c=new THREE.QuadraticBezierCurve3(A,new THREE.Vector3(.3,-.012,0),B),g=new THREE.TubeGeometry(c,seg,1,rad,false),p=g.attributes.position,q=new THREE.Vector3;
  for(let i=0;i<=seg;i++){const t=i/seg,o=c.getPoint(t),w=.052*(1-t)+.021*t+.02*(1-t)**6,h=.027*(1-t)+.0125*t;for(let j=0;j<=rad;j++){const k=i*(rad+1)+j;q.fromBufferAttribute(p,k).sub(o);const a=Math.atan2(q.y,q.z);p.setXYZ(k,o.x,o.y+Math.sin(a)*h,Math.cos(a)*w)}}
  g.computeVertexNormals();return g.rotateY(ang)}
function blade(){const L=.205,g=new THREE.PlaneGeometry(1,1,36,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getX(i)+.5,u=p.getY(i),r=.012+t*L,ch=.046*Math.sin(Math.PI*Math.min(1,.17+t*.86))**.62*(1-.25*t)+.003,tw=.48*(1-t)**.7+.1,y=(.25-u*u)*.014*(1-t*.6);p.setXYZ(i,r,Math.sin(tw)*u*ch+y,Math.cos(tw)*u*ch-.008*t*t)}g.computeVertexNormals();return g}
const M=(o)=>new THREE.MeshPhysicalMaterial(o);
export function heroDrone(){
  const G=new THREE.Group,props=[];const add=(g,m,y=0)=>{const o=new THREE.Mesh(g,m);o.position.y=y;o.castShadow=o.receiveShadow=true;G.add(o);return o};
  const shell=M({color:0xf1f1ee,roughness:.42,clearcoat:.35,clearcoatRoughness:.4}),grey=M({color:0x9da1a5,roughness:.5}),dark=M({color:0x15171b,roughness:.48,clearcoat:.25}),metal=M({color:0xc2c5c9,metalness:1,roughness:.26}),copper=M({color:0xb86a34,metalness:1,roughness:.36});
  add(pebble(.158,.05,.158),shell,.012);add(pebble(.15,.046,.15),dark,-.012);
  add(new THREE.TorusGeometry(.1,.0016,8,120).rotateX(Math.PI/2),grey,.0565);
  add(pebble(.056,.014,.056,3.4,3),shell,.061);add(new THREE.CylinderGeometry(.0155,.0155,.004,40),dark,.0755);
  /* battery hatch lines, screws and vents */
  for(const s of[-1,1]){const v=add(new THREE.CapsuleGeometry(.0017,.07,4,8).rotateZ(Math.PI/2),dark,.0555);v.position.z=s*.083}
  for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const s=add(new THREE.CylinderGeometry(.0048,.0048,.004,20),metal,.0525);s.position.x=a*.094;s.position.z=b*.094}
  for(let i=0;i<7;i++){const v=add(new THREE.BoxGeometry(.0026,.014,.01),dark,.008);v.position.set(-.021+i*.007,.01,.1545)}
  const led=M({color:0xffffff,roughness:.34,transmission:0,emissive:0xffe2ac,emissiveIntensity:.25,clearcoat:.5});
  add(pebble(.088,.05,.088,2,2),led,-.042);add(new THREE.TorusGeometry(.089,.0055,14,80).rotateX(Math.PI/2),grey,-.044);
  add(mergeGeometries([0,1,2,3].map(i=>arm(Math.PI/4+i*Math.PI/2))),shell);
  const bt=blade(),disc=new THREE.CircleGeometry(.215,64).rotateX(-Math.PI/2);
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=x.createRadialGradient(128,128,8,128,128,128);r.addColorStop(0,'rgba(20,22,26,.5)');r.addColorStop(.25,'rgba(20,22,26,.2)');r.addColorStop(.9,'rgba(20,22,26,.13)');r.addColorStop(.97,'rgba(20,22,26,.26)');r.addColorStop(1,'rgba(20,22,26,0)');x.fillStyle=r;x.fillRect(0,0,256,256);const dt=new THREE.CanvasTexture(c);
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,m=new THREE.Group;m.position.set(Math.cos(a)*.5,.02,-Math.sin(a)*.5);G.add(m);const put=(g,t,y)=>{const o=new THREE.Mesh(g,t);o.position.y=y;o.castShadow=o.receiveShadow=true;m.add(o);return o};
    put(new THREE.LatheGeometry([[0,-.022],[.021,-.021],[.027,-.015],[.0285,.002],[.0275,.006],[0,.006]].map(q=>new THREE.Vector2(...q)),48),shell,0);
    put(new THREE.CylinderGeometry(.0215,.0215,.013,48),copper,.0105);for(let k=0;k<12;k++){const w=put(new THREE.BoxGeometry(.004,.0135,.0035),dark,.0105),b=k/12*6.283;w.position.x=Math.cos(b)*.0208;w.position.z=Math.sin(b)*.0208;w.rotation.y=-b}
    put(new THREE.LatheGeometry([[0,.032],[.012,.032],[.0225,.029],[.0245,.026],[.0245,.0175],[0,.0175]].map(q=>new THREE.Vector2(...q)),56),metal,0);
    const P=new THREE.Group;P.position.y=.039;P.rotation.y=i*1.3+.5;for(const s of[0,Math.PI]){const b=new THREE.Mesh(bt,dark.clone());b.material.side=THREE.DoubleSide;b.rotation.y=s;b.castShadow=true;if(i%2)b.scale.z=-1;P.add(b)}
    const hub=new THREE.Mesh(new THREE.LatheGeometry([[0,.009],[.006,.008],[.0115,.003],[.012,-.006],[0,-.006]].map(q=>new THREE.Vector2(...q)),32),metal);P.add(hub);m.add(P);
    const d=new THREE.Mesh(disc,new THREE.MeshBasicMaterial({map:dt,transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:0}));d.position.y=.04;m.add(d);props.push({P,d,dir:i%2?-1:1});
    const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.0068,.1,6,14),shell);leg.position.set(0,-.072,0);leg.castShadow=true;m.add(leg);const foot=new THREE.Mesh(new THREE.SphereGeometry(.0105,20,14),dark);foot.position.y=-.127;m.add(foot)}
  /* name on the shell */
  const t=document.createElement('canvas');t.width=512;t.height=128;const y=t.getContext('2d');y.font='600 84px "Funnel Display Variable"';y.textAlign='center';y.textBaseline='middle';y.fillStyle='#14161b';y.letterSpacing='-3px';y.fillText('SkyPixels',256,66);const tx=new THREE.CanvasTexture(t);tx.anisotropy=8;tx.colorSpace=THREE.SRGBColorSpace;
  const lg=new THREE.PlaneGeometry(.1,.025,24,6),lp=lg.attributes.position;const up=(X,Z)=>{const n=2.6,m=2.3,h=(Math.abs(X/.158)**n+Math.abs(Z/.158)**n)**(1/n);return .012+.05*Math.max(0,1-h**m)**(1/m)+.0009};for(let i=0;i<lp.count;i++){const X=lp.getX(i),Z=-lp.getY(i)+.112;lp.setXYZ(i,X,up(X,Z),Z)}lg.computeVertexNormals();
  const lab=new THREE.Mesh(lg,new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));G.add(lab);
  return{G,props,led}}
export function smallDrone(){const col=(g,c)=>{g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');const n=g.attributes.position.count,a=new Float32Array(n*3),k=new THREE.Color(c);for(let i=0;i<n;i++)k.toArray(a,i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
  const P=[col(pebble(.158,.056,.158,2.6,2.3,12,8),0xf1f1ee),col(pebble(.09,.05,.09,2,2,8,5).translate(0,-.042,0),0xffffff)];for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,X=Math.cos(a)*.5,Z=-Math.sin(a)*.5;P.push(col(arm(a,2,4),0xe6e6e3),col(new THREE.CylinderGeometry(.026,.026,.05,6).translate(X,.025,Z),0x6c7075),col(new THREE.CylinderGeometry(.21,.21,.002,12).translate(X,.056,Z),0x8d9196))}
  return mergeGeometries(P)}

import * as THREE from 'three';
import {W,ground,rng,pick,clamp,lerp,kindAt,occAt,Hash} from './util.js';
import {leafTex} from './textures.js';
import {roads,at,nodes,key,nearRoad,mats,U} from './city.js';
import {vegAt} from './ortho.js';
// ---- petites pieces fusionnees, avec couleur par sommet
class Kit{constructor(){this.p=[];this.n=[];this.c=[];this.u=[]}
  add(g,col,m,shadeY){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const c=new THREE.Color(col),P=g.attributes.position,N=g.attributes.normal,Q=g.attributes.uv;for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));const f=shadeY?lerp(shadeY,1,clamp(N.getY(i)*.5+.5,0,1)):1;this.c.push(c.r*f,c.g*f,c.b*f);this.u.push(Q?Q.getX(i):.99,Q?Q.getY(i):.01)}return this}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));return g}}
export {Kit};
export const T=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),Array.isArray(s)?new THREE.Vector3(...s):new THREE.Vector3(s,s,s));
const Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Cy=(a,b,h,n=6)=>new THREE.CylinderGeometry(a,b,h,n,1);
// ================= vegetation
function trunkGeo(K,H,bend,n,sg,r0,r1,col){for(let i=0;i<sg;i++){const t=i/sg,u=(i+1)/sg,x0=bend*t*t,x1=bend*u*u,h=H/sg;K.add(Cy(lerp(r0,r1,u),lerp(r0,r1,t),h*1.04,n).toNonIndexed(),col,T((x0+x1)/2,H*(t+u)/2,0,0,0,-Math.atan2(x1-x0,h)))}K.u.fill(-1)}
function frond(K,H,bx,len,seg,az,lift,droop,w,near){const pt=[];let x=0,y=0,a=lift;for(let i=0;i<=seg;i++){pt.push([x,y,a]);x+=Math.cos(a)*len/seg;y+=Math.sin(a)*len/seg;a-=droop/seg}
  const C=Math.cos(az),S=Math.sin(az);const v=(i,s)=>{const[x,y]=pt[i],yy=y-Math.abs(s)*w*.32;return[bx+x*C-s*w*S,H+yy,x*S+s*w*C]};
  for(let i=0;i<seg;i++)for(const s of[-1,1]){const q=[[v(i,0),i/seg,.5],[v(i+1,0),(i+1)/seg,.5],[v(i+1,s),(i+1)/seg,.5+s*.5],[v(i,s),i/seg,.5+s*.5]];for(const k of[0,1,2,0,2,3]){const[P,u,t]=q[k];K.p.push(...P);K.n.push(C*.25,.95,S*.25);const f=near?.75+.3*u:.6;K.c.push(f,f,f*.95);K.u.push(near?u*.5:-2,t)}}}
function palm(near){const K=new Kit;trunkGeo(K,8.5,1.1,near?6:3,near?6:2,.24,.13,'#8b7a64');const n=near?13:6;for(let i=0;i<n;i++)frond(K,8.5,1.1,3.7+(i%3)*.4,near?5:2,i*2.399,.75-(i/n)*1.05,1.35,near?.95:.7,near);
  if(near)for(let i=0;i<5;i++)K.add(new THREE.IcosahedronGeometry(.16,0),'#7a8a2c',T(1.1+Math.cos(i*1.3)*.25,8.25,Math.sin(i*1.3)*.25));if(near)for(let i=K.u.length-5*60*2;i<K.u.length;i++)K.u[i]=-1;return K.geo()}
function broad(near){const K=new Kit;K.add(Cy(.16,.3,3.2,near?6:3).toNonIndexed(),'#6b5844',T(0,1.6,0));if(near)for(let i=0;i<3;i++)K.add(Cy(.07,.14,2.4,4).toNonIndexed(),'#6b5844',T(Math.cos(i*2.1)*.7,3.6,Math.sin(i*2.1)*.7,Math.sin(i*2.1)*.6,0,-Math.cos(i*2.1)*.6));K.u.fill(-1);
  const r=rng(3);const cl=[[0,5.7,0,2.3],[1.5,4.9,.6,1.7],[-1.4,5,.8,1.75],[.2,4.7,-1.6,1.7],[-.5,6.8,.2,1.4]];
  if(near){for(const[x,y,z,s]of cl)for(let i=0;i<7;i++){const a=r()*7,b=(r()-.3)*1.5,nx=Math.cos(a)*Math.cos(b),ny=Math.sin(b),nz=Math.sin(a)*Math.cos(b);const g=new THREE.PlaneGeometry(s*1.75,s*1.75);const o=K.p.length/3;K.add(g,'#fff',T(x+nx*s*.45,y+ny*s*.45,z+nz*s*.45,-b*.7+r()*.5,Math.atan2(nx,nz),r()*6));for(let k=o;k<K.p.length/3;k++){const px=K.p[k*3]-0,py=K.p[k*3+1]-4.6,pz=K.p[k*3+2],l=Math.hypot(px,py,pz);K.n[k*3]=px/l;K.n[k*3+1]=py/l;K.n[k*3+2]=pz/l;const f=clamp(.42+(K.p[k*3+1]-3)*.13,.4,1);K.c[k*3]=K.c[k*3+1]=K.c[k*3+2]=f;K.u[k*2]=.5+K.u[k*2]*.5}}}
  else for(const[x,y,z,s]of[[0,5.5,0,2.9]]){const o=K.p.length/3;K.add(new THREE.IcosahedronGeometry(s,0),'#fff',T(x,y,z,0,0,0,[1,.75,1]),.45);for(let k=o;k<K.p.length/3;k++)K.u[k*2]=-2}return K.geo()}
function banana(near){const K=new Kit;K.add(Cy(.1,.17,2,near?5:3).toNonIndexed(),'#8b9a52',T(0,1,0));K.u.fill(-1);const n=near?8:4;for(let i=0;i<n;i++){const o=K.u.length;frond(K,1.9,0,2.3,near?4:2,i*2.4,1.15-(i%4)*.28,1.9,.36,near);for(let k=o;k<K.u.length;k+=2)K.u[k]=-3}return K.geo()}
function bush(near){const K=new Kit;const r=rng(8);if(near)for(let i=0;i<7;i++){const a=i*2.4,o=K.p.length/3;K.add(new THREE.PlaneGeometry(1.7,1.5),'#fff',T(Math.cos(a)*.35,.62,Math.sin(a)*.35,-.35,a,r()));for(let k=o;k<K.p.length/3;k++){K.n[k*3]=0;K.n[k*3+1]=1;K.n[k*3+2]=0;const f=clamp(.5+K.p[k*3+1]*.4,.45,1);K.c[k*3]=K.c[k*3+1]=K.c[k*3+2]=f;K.u[k*2]=.5+K.u[k*2]*.5}}
  else{K.add(new THREE.IcosahedronGeometry(.9,0),'#fff',T(0,.55,0,0,0,0,[1,.7,1]),.5);K.u.fill(-2)}return K.geo()}
let vmat;
const VC=128;const vcells=new Map(),vnear=new Map();let vscene,GN,GF;
function plan(i,j){ // liste deterministe des plantes d'un carre
  const r=rng(i*92821^j*68917),x0=i*VC,z0=j*VC,k=kindAt(x0+VC/2,z0+VC/2),L=[];const N=[150,150,210,60,30][k]*1.5;
  for(let a=0;a<N;a++){const x=x0+r()*VC,z=z0+r()*VC,t=r(),s=.75+r()*.55,ro=r()*6.28,q=r();const g=kindAt(x,z);if(g===4&&q>.12||g===3&&q>.25)continue;if(occAt(x,z)||occAt(x+2,z)||occAt(x-2,z)||occAt(x,z+2)||occAt(x,z-2))continue;const y=ground(x,z);if(y<1.2)continue;const vg=vegAt(x,z);if(vg>=0&&q*.9+.1>(vg-.015)/.09)continue;
    const wild=g===1||g===2;const sp=wild?(t<.42?0:t<.68?1:t<.82?2:3):(t<.24?0:t<.5?1:t<.7?2:3);L.push([sp,x,y-.1,z,s*(sp===1&&wild?1.25:1),ro,.8+q*.4])}return L}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_s=new THREE.Vector3(),_c=new THREE.Color(),Z0=new THREE.Matrix4().makeScale(0,0,0);
const mat=(l)=>_m.compose(_v.set(l[1],l[2],l[3]),_q.setFromEuler(_e.set(0,l[5],0)),_s.set(l[4],l[4]*(.85+l[6]*.2),l[4]));
const FAR=.3;
export function* buildVegetation(scene){vscene=scene;const tex=leafTex();
  vmat=new THREE.MeshLambertMaterial({map:tex,vertexColors:true,side:THREE.DoubleSide,alphaTest:.45});
  vmat.onBeforeCompile=s=>{s.uniforms.uTime=U.time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;').replace('#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;float am=max(0.,position.y-1.)*.012;transformed.x+=sin(uTime*1.3+ph)*am;transformed.z+=sin(uTime*1.7+ph*1.7+position.x)*am;\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','if(vMapUv.x>-.05){vec4 tx=texture2D(map,vMapUv);tx.a*=1.+.35*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*512.))));diffuseColor*=tx;}else if(vMapUv.x<-2.5)diffuseColor.rgb*=vec3(.3,.45,.12);else if(vMapUv.x<-1.5)diffuseColor.rgb*=vec3(.17,.255,.085);')
      .replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection=1.;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
  GN=[palm(1),broad(1),banana(1),bush(1)];GF=[palm(0),broad(0),banana(0),bush(0)];
  const BL=5,i0=Math.floor(W.x0/VC),i1=Math.floor(W.x1/VC),j0=Math.floor(W.z0/VC),j1=Math.floor(W.z1/VC),tot=Math.ceil((i1-i0+1)/BL)*Math.ceil((j1-j0+1)/BL);let nb=0;
  for(let J=j0;J<=j1;J+=BL)for(let I=i0;I<=i1;I+=BL){const L=[[],[],[]];const cs=[];
    for(let j=J;j<J+BL&&j<=j1;j++)for(let i=I;i<I+BL&&i<=i1;i++){if(ground((i+.5)*VC,(j+.5)*VC)<-6)continue;const all=plan(i,j),c={r:[]};const k=Math.ceil(all.length*FAR);for(let a=0;a<k;a++){const l=all[a];if(l[0]>2)continue;c.r.push([l[0],L[l[0]].length]);L[l[0]].push(l)}cs.push([i+','+j,c])}
    const ms=L.map((l,s)=>{if(!l.length)return null;const m=new THREE.InstancedMesh(GF[s],vmat,l.length);l.forEach((q,a)=>{m.setMatrixAt(a,mat(q));m.setColorAt(a,_c.setScalar(q[6]))});m.computeBoundingSphere();m.userData.sp=s;scene.add(m);far.push(m);return m});
    for(const[k,c]of cs){c.ms=ms;vcells.set(k,c)}yield ++nb/tot}
}
export const far=[];
const hide=(c,off)=>{for(const[s,i]of c.r){const m=c.ms[s];if(off){m.getMatrixAt(i,_m);(c.b||(c.b=[])).push(_m.clone());m.setMatrixAt(i,Z0)}m.instanceMatrix.needsUpdate=true}if(!off&&c.b){c.r.forEach(([s,i],k)=>c.ms[s].setMatrixAt(i,c.b[k]));c.b=null}};
export function updateVegetation(x,z,R,on){const want=new Set();if(on)for(let i=Math.floor((x-R)/VC);i<=Math.floor((x+R)/VC);i++)for(let j=Math.floor((z-R)/VC);j<=Math.floor((z+R)/VC);j++){const dx=Math.max(i*VC-x,0,x-(i+1)*VC),dz=Math.max(j*VC-z,0,z-(j+1)*VC);if(Math.hypot(dx,dz)<R)want.add(i+','+j)}
  for(const[k,g]of vnear)if(!want.has(k)){for(const m of g){vscene.remove(m);m.dispose()}vnear.delete(k);const c=vcells.get(k);if(c)hide(c,false)}
  let n=0;for(const k of want)if(!vnear.has(k)){const c=vcells.get(k);if(!c){vnear.set(k,[]);continue}if(n++>1)break;const[i,j]=k.split(',').map(Number),L=[[],[],[],[]];for(const l of plan(i,j))L[l[0]].push(l);
    vnear.set(k,L.map((l,s)=>{if(!l.length)return null;const m=new THREE.InstancedMesh(GN[s],vmat,l.length);l.forEach((q,a)=>{m.setMatrixAt(a,mat(q));m.setColorAt(a,_c.setRGB(q[6],q[6]*(s===3&&q[6]>1.1?.75:1),q[6]*.95))});m.castShadow=s<3;m.receiveShadow=true;m.computeBoundingSphere();vscene.add(m);return m}).filter(Boolean));hide(c,true)}
}
// ================= objets poses autour du joueur (reserve d'instances)
class Pool{constructor(scene,geo,max,R,cast=true){this.h=new Hash(64);this.R=R;this.max=max;this.m=new THREE.InstancedMesh(geo,mats.solid,max);this.m.frustumCulled=false;this.m.castShadow=cast;this.m.receiveShadow=true;this.m.count=0;scene.add(this.m);this.n=0;this.fresh=false}
  put(x,y,z,ry,s,col){this.h.add([x,y,z,ry,s,col],x,z,x,z);this.n++;this.fresh=true}
  update(x,z){const a=[];for(const o of this.h.near(x,z,this.R)){const d=(o[0]-x)**2+(o[2]-z)**2;if(d<this.R*this.R)a.push([d,o])}a.sort((p,q)=>p[0]-q[0]);const n=Math.min(this.max,a.length);for(let i=0;i<n;i++){const o=a[i][1];this.m.setMatrixAt(i,this.car?onSlope(o[0],o[2],o[3],.15):T(o[0],o[1],o[2],0,o[3],0,o[4]));this.m.setColorAt(i,_c.set(o[5]||'#fff'))}this.m.count=n;this.m.instanceMatrix.needsUpdate=true;if(this.m.instanceColor)this.m.instanceColor.needsUpdate=true}}
const pools=[];
function carGeo(van){const K=new Kit,w='#ffffff',d='#1d262c',b='#22201f';
  if(van){K.add(Bx(1.62,.75,4.1),w,T(0,.72,0));K.add(Bx(1.52,.8,3.5),w,T(0,1.45,-.2));K.add(Bx(1.56,.46,3),d,T(0,1.5,-.15));K.add(Bx(1.36,.5,.1),d,T(0,1.45,1.55,-.2))}
  else{K.add(Bx(1.62,.5,3.85),w,T(0,.62,0));K.add(Bx(1.56,.14,3.6),w,T(0,.92,0));const g=Bx(1.42,.5,2.05).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++)if(P.getY(i)>0){P.setZ(i,P.getZ(i)*.68-.08);P.setX(i,P.getX(i)*.86)}g.computeVertexNormals();K.add(g,d,T(0,1.22,-.12));K.add(Bx(1.24,.07,1.42),w,T(0,1.48,-.2))}
  for(const x of[-.74,.74])for(const z of[-1.2,1.2]){K.add(Cy(.31,.31,.2,10),b,T(x,.31,z,0,0,Math.PI/2));K.add(Cy(.16,.16,.22,8),'#9a9a98',T(x,.31,z,0,0,Math.PI/2))}
  for(const x of[-.58,.58]){K.add(Bx(.3,.16,.06),'#fff6d8',T(x,.72,van?2.05:1.93));K.add(Bx(.26,.16,.06),'#b3261c',T(x,.74,van?-2.05:-1.93))}K.add(Bx(1.6,.14,.12),'#3a3a3a',T(0,.42,van?2.05:1.92));return K.geo()}
// passants : silhouettes simples, sans visage
function man(){const K=new Kit,sk='#8d6247';K.add(Cy(.17,.26,1.02,8),'#ffffff',T(0,.66,0));K.add(Cy(.19,.17,.42,8),'#ffffff',T(0,1.32,0));K.add(new THREE.SphereGeometry(.115,8,7),sk,T(0,1.67,0));K.add(Cy(.115,.12,.1,9),'#e8dcc0',T(0,1.77,0));for(const s of[-1,1]){K.add(Cy(.05,.06,.56,6),'#ffffff',T(s*.23,1.22,.02,0,0,s*.13));K.add(new THREE.SphereGeometry(.05,5,4),sk,T(s*.265,.92,.02));K.add(Bx(.09,.06,.23),'#3b2a1f',T(s*.09,.03,.05));K.add(Cy(.045,.045,.18,5),sk,T(s*.09,.12,0))}return K.geo()}
function youth(){const K=new Kit,sk='#8d6247';for(const s of[-1,1]){K.add(Cy(.085,.065,.82,6),'#2c3546',T(s*.1,.46,s*.09,-s*.2));K.add(Bx(.09,.07,.24),'#2a2a2a',T(s*.1,.04,s*.19));K.add(Cy(.055,.05,.26,6),'#ffffff',T(s*.2,1.3,0,s*.2,0,s*.2));K.add(Cy(.04,.036,.34,6),sk,T(s*.225,1.03,-s*.05,s*.25,0,s*.05))}K.add(Cy(.2,.165,.56,8),'#ffffff',T(0,1.14,0));K.add(Cy(.07,.07,.1,6),sk,T(0,1.46,0));K.add(new THREE.SphereGeometry(.115,8,7),sk,T(0,1.6,0));K.add(new THREE.SphereGeometry(.122,8,5,0,7,0,1.5),'#17120f',T(0,1.62,-.01));return K.geo()}
function woman(){const K=new Kit,sk='#8d6247';K.add(Cy(.17,.31,1.12,9),'#ffffff',T(0,.6,0));K.add(Cy(.17,.25,.5,9),'#f4f4f4',T(0,1.26,0));K.add(new THREE.SphereGeometry(.15,9,7),'#ffffff',T(0,1.6,-.015));K.add(new THREE.SphereGeometry(.105,8,7),sk,T(0,1.585,.062));K.add(Cy(.06,.2,.2,8),'#ffffff',T(0,1.45,0));for(const s of[-1,1])K.add(new THREE.SphereGeometry(.05,5,4),sk,T(s*.24,.98,.1));return K.geo()}
function boat(){const K=new Kit;const g=new THREE.BoxGeometry(1.5,.75,6.6,1,1,6).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++){const z=P.getZ(i)/3.3,k=z>0?1-z*z*.93:1-z*z*.12;P.setX(i,P.getX(i)*k*(P.getY(i)<0?.62:1));if(P.getY(i)>0)P.setY(i,P.getY(i)+Math.max(0,z)**2*.45)}g.computeVertexNormals();K.add(g,'#ffffff',T(0,.2,0));K.add(Bx(1.15,.05,4),'#8b7a5e',T(0,.585,-.6));for(const z of[-1.8,-.3,1.1])K.add(Bx(1.3,.07,.3),'#6b4f33',T(0,.68,z));K.add(Bx(.35,.8,.35),'#2a2d31',T(0,.8,-3.35));return K.geo()}
const CLOTH=['#c8323c','#e08a1e','#2f7fb5','#2f8a5b','#8a3f86','#e6c33a','#d65a86','#1f4f8a','#f0ece0','#7a2f2a','#35a3a0'],SHIRT=['#f2efe8','#c23a30','#2f6aa8','#e2b53c','#3c8a5a','#2c2c30','#f2efe8','#9ac0d8'];
export function buildProps(scene){const r=rng(99),o={};
  // voitures garees
  const parked=new Pool(scene,carGeo(0),42,190),vans=new Pool(scene,carGeo(1),14,190);parked.car=vans.car=true;const CC=['#f2f2ee','#d8d8d4','#b9bec2','#8f2f2a','#2b4a72','#3a3d40','#f2f2ee','#c9b48a','#4f7d86'];
  // poteaux et fils
  const K=new Kit;K.add(Cy(.09,.14,7.6,6),'#6f6355',T(0,3.8,0));K.add(Bx(1.5,.1,.1),'#5d5246',T(0,7.2,0));for(const x of[-.65,0,.65])K.add(Cy(.04,.05,.18,5),'#d9ded8',T(x,7.33,0));const poles=new Pool(scene,K.geo(),70,210);
  const wires=[];
  for(const R of roads){if(R.c<2&&R.len>30){let pr=null;for(let s=6+r()*8;s<R.len-4;s+=36){at(R,s,o);const d=R.w/2+(R.c===0?1.9:.7),x=o.x+o.dz*d,z=o.z-o.dx*d,b=occAt(x,z);if(b&1){pr=null;continue}const y=ground(x,z);poles.put(x,y-.1,z,Math.atan2(o.dx,o.dz),1,'#fff');const cur=[x,y,z,o.dz,-o.dx];if(pr)for(const k of[-.65,0,.65]){let q=null;for(let i=0;i<=4;i++){const t=i/4,p=[lerp(pr[0]+pr[3]*k,x+cur[3]*k,t),lerp(pr[1],y,t)+7.3-Math.sin(t*Math.PI)*.75,lerp(pr[2]+pr[4]*k,z+cur[4]*k,t)];if(q)wires.push(...q,...p);q=p}}pr=cur}}
    if(R.c<3&&R.w>3.4)for(let s=8+r()*40;s<R.len-6;s+=14+r()*(R.c===0?60:120)){at(R,s,o);const sd=r()<.5?1:-1,d=R.w/2+(R.c===0?.55:.35),x=o.x+o.dz*d*sd,z=o.z-o.dx*d*sd;let ok=x*x+z*z>95*95;for(const k of[-2,0,2])if(occAt(x+o.dx*k+o.dz*sd*.8,z+o.dz*k-o.dx*sd*.8)&1)ok=false;if(ok)(r()<.2?vans:parked).put(x,Math.max(ground(x,z),ground(o.x,o.z))+.14,z,Math.atan2(o.dx,o.dz)+(sd>0?Math.PI:0),1,pick(r,CC))}}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(wires,3));const lm=new THREE.LineBasicMaterial({color:'#1c1c1e',transparent:true,depthWrite:false});lm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying float vD;void main(){').replace('#include <fog_vertex>','#include <fog_vertex>\nvD=-mvPosition.z;');s.fragmentShader=s.fragmentShader.replace('void main() {','varying float vD;void main(){if(vD>170.)discard;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=.75*smoothstep(170.,20.,vD);')};const wl=new THREE.LineSegments(lg,lm);wl.frustumCulled=false;wl.visible=false;scene.add(wl);
  // etals du marche
  const S=new Kit;S.add(Bx(2.1,.08,1.1),'#8a6a48',T(0,.78,0));for(const x of[-.95,.95])for(const z of[-.45,.45])S.add(Bx(.06,.78,.06),'#6b5036',T(x,.39,z));const gr=rng(4),fr=['#d8432f','#e79a2b','#f0cf3a','#6da23a','#8a4a2a','#c7b98a','#3f7d3a'];for(let i=0;i<15;i++)S.add(new THREE.IcosahedronGeometry(.13+gr()*.07,0),pick(gr,fr),T(-.88+(i%5)*.44,.92,-.32+(i/5|0)*.32));for(const x of[-1.1,1.1])S.add(Cy(.025,.025,2.3,4),'#77706a',T(x,1.15,-.55));for(const x of[-1.1,1.1])S.add(Cy(.025,.025,2,4),'#77706a',T(x,1,.75));S.add(Bx(2.7,.04,1.9),'#ffffff',T(0,2.17,.1,.21));const stalls=new Pool(scene,S.geo(),90,150);
  for(const[k,n,x,z]of W.pois){if(k!=='m')continue;const big=/volo/i.test(n)?240:/march/i.test(n)?50:16,R=big>100?105:55;for(let i=0,c=0;i<big*14&&c<big;i++){const a=r()*6.28,d=8+Math.sqrt(r())*R,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(occAt(X,Z))continue;const q=nearRoad(X,Z,26,2);if(!q||q.d<q.s.w/2+1.5)continue;stalls.put(X,ground(X,Z),Z,Math.atan2(q.x-X,q.z-Z),1,pick(r,['#3f7fc0','#e06a3a','#f1ead6','#3f9a6a','#e2c43e','#c9405a','#e8e4da']));c++}}
  const boats=new Pool(scene,boat(),60,700,false);boats.boat=true;for(let i=0,c=0;i<9000&&c<150;i++){const a=r()*6.28,d=Math.sqrt(r())*(i<2500?330:3800),x=(i<2500?-150:-300)+Math.cos(a)*d,z=(i<2500?-60:0)+Math.sin(a)*d,h=ground(x,z);if(h>-.9||h<-(i<2500?6:3))continue;boats.put(x,0,z,r()*6.28,.8+r()*.5,pick(r,['#f3f1ea','#3d86b8','#e8c94a','#c9493a','#4ba08a','#f3f1ea']));c++}
  // citernes du port, jetees
  const D=new Kit;for(const[x,z,q]of W.tanks)D.add(Cy(q,q,8,20),'#e4e4de',T(x,ground(x,z)+3.6,z));for(const p of W.piers)for(let i=2;i<p.length;i+=2){const l=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);if(l>1)D.add(Bx(3.4,3.2,l+2),'#a29d92',T((p[i]+p[i-2])/2,.35,(p[i+1]+p[i-1])/2,0,Math.atan2(p[i]-p[i-2],p[i+1]-p[i-1])))}
  if(D.p.length){const m=new THREE.Mesh(D.geo(),mats.solid);m.castShadow=m.receiveShadow=true;scene.add(m)}
  pools.push(parked,vans,poles,stalls,boats);return{pools,wires:wl,boats:boats.m,parked,vans}}
let lx=1e9,lz=1e9;
export function updatePools(x,z,f){if(!f&&Math.hypot(x-lx,z-lz)<14)return;lx=x;lz=z;for(const p of pools)p.update(x,z)}
// pose un vehicule sur la pente, en long et en travers
export function onSlope(x,z,a,h,L=1.25,w=.74){const s=Math.sin(a),c=Math.cos(a),f=ground(x+s*L,z+c*L),b=ground(x-s*L,z-c*L),l=ground(x+c*w,z-s*w),r=ground(x-c*w,z+s*w);return T(x,(f+b+l+r)/4+h,z,-Math.atan2(f-b,2*L),a,Math.atan2(l-r,2*w))}
// ================= circulation et passants
export class Traffic{
  constructor(scene){this.r=rng(17);this.cars=[];this.ppl=[];const mk=(g,n)=>{const m=new THREE.InstancedMesh(g,mats.solid,n);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);return m};
    this.mc=[mk(carGeo(0),14),mk(carGeo(1),8)];this.mp=[mk(man(),16),mk(youth(),18),mk(woman(),22)];
    this.mc.forEach((m,t)=>{for(let i=0;i<m.count;i++){this.cars.push({m,i,t});m.setColorAt(i,_c.set(pick(this.r,['#f2f2ee','#e9e4d2','#f2f2ee','#c2c6c8','#9c2f28','#2d4b73','#d8b23a'])))}});
    this.mp.forEach((m,t)=>{for(let i=0;i<m.count;i++){this.ppl.push({m,i,t});m.setColorAt(i,_c.set(t===0?pick(this.r,['#f6f3ea','#f6f3ea','#e2dccb','#cdd6d8']):pick(this.r,t===1?SHIRT:CLOTH)))}})}
  spawn(a,x,z,rm,first){const L=a.cand;const c=this.cand(x,z,rm);if(!c.length){a.R=null;return}
    for(let k=0;k<8;k++){const s=c[this.r()*c.length|0];if(a.car&&s.c>1)continue;const d=Math.hypot(s.ax-x,s.az-z);if(d>rm||d<(first?(a.car?26:5):(a.car?90:55)))continue;a.R=s.r;a.s=s.r.cum[s.i];a.dir=this.r()<.5?1:-1;a.v=0;a.top=a.car?5.5+this.r()*4:.8+this.r()*.7;a.side=this.r()<.5?1:-1;a.off=this.r()*.8;a.ph=this.r()*7;a.stand=!a.car&&this.r()<.22;return}a.R=null}
  cand(x,z,rm){if(this.cc&&Math.hypot(x-this.cx,z-this.cz)<30&&this.cr===rm)return this.cc;this.cx=x;this.cz=z;this.cr=rm;return this.cc=[...roadHash_near(x,z,rm)].filter(s=>s.c<4||s.c===4)}
  update(dt,x,z,t,bike,first){const o={};
    for(const c of this.cars){c.car=true;if(!c.R||Math.hypot(c.x-x,c.z-z)>260){if(c.R||first||this.r()<.03)this.spawn(c,x,z,240,first)}
      if(!c.R){c.m.setMatrixAt(c.i,Z0);c.x=1e6;c.z=1e6;continue}
      let lim=c.top*(c.R.c===0?1.25:.8);at(c.R,c.s,o);const fx=o.dx*c.dir,fz=o.dz*c.dir;const see=(X,Z,k)=>{const ex=X-c.x,ez=Z-c.z,f=ex*fx+ez*fz,l=Math.abs(ex*fz-ez*fx);if(f>0&&f<k&&l<1.7)lim=Math.min(lim,Math.max(0,(f-4.4)*1.1))};
      if(c.x<1e5){see(bike.x,bike.z,14);for(const d of this.cars)if(d!==c&&d.R&&Math.abs(d.x-c.x)<14&&Math.abs(d.z-c.z)<14&&(Math.cos(d.a-c.a)>.2||d.i<c.i))see(d.x,d.z,12)}
      c.v+=clamp(lim-c.v,-9*dt,2.6*dt);c.s+=c.v*c.dir*dt;
      if(c.s<=0||c.s>=c.R.len){const e=c.s<=0?0:c.R.p.length/2-1,q=(nodes.get(key(c.R.p[e*2],c.R.p[e*2+1]))||[]).filter(([R,i])=>R!==c.R&&R.c<2);if(q.length){const[R,i]=pick(this.r,q);c.R=R;c.s=R.cum[i];c.dir=i===0?1:i===R.p.length/2-1?-1:this.r()<.5?1:-1}else{c.dir*=-1;c.s=clamp(c.s,.01,c.R.len-.01)}}
      at(c.R,c.s,o);const d=Math.min(c.R.w*.25,1.9),tx=o.x-o.dz*c.dir*d,tz=o.z+o.dx*c.dir*d,ta=Math.atan2(o.dx*c.dir,o.dz*c.dir);
      if(c.x>1e5||c.x===undefined||Math.hypot(tx-c.x,tz-c.z)>14){c.x=tx;c.z=tz;c.a=ta}const k=1-Math.exp(-5*dt);c.x+=(tx-c.x)*k;c.z+=(tz-c.z)*k;c.a+=Math.atan2(Math.sin(ta-c.a),Math.cos(ta-c.a))*k;
      c.m.setMatrixAt(c.i,onSlope(c.x,c.z,c.a,.18))}
    for(const p of this.ppl){if(!p.R||Math.hypot(p.x-x,p.z-z)>130){if(p.R||first||this.r()<.05)this.spawn(p,x,z,120,first)}
      if(!p.R){p.m.setMatrixAt(p.i,Z0);p.x=1e6;p.z=1e6;continue}
      const near=Math.hypot((p.x||1e6)-bike.x,(p.z||1e6)-bike.z);if(!p.stand)p.s+=p.top*p.dir*dt;if(p.s<=0||p.s>=p.R.len){p.dir*=-1;p.s=clamp(p.s,.01,p.R.len-.01)}at(p.R,p.s,o);let d=(p.R.w/2+(p.R.c===0?.3:-.35)+p.off*.6);if(near<4)d+=.8*(4-near)/4;p.d=p.d===undefined?d:p.d+(d-p.d)*Math.min(1,dt*3);
      p.x=o.x+o.dz*p.side*p.d;p.z=o.z-o.dx*p.side*p.d;const a=p.stand?Math.atan2(-o.dz*p.side,o.dx*p.side):Math.atan2(o.dx*p.dir,o.dz*p.dir),w=p.stand?0:Math.sin(t*7*p.top+p.ph);
      p.m.setMatrixAt(p.i,occAt(p.x,p.z)===1?Z0:T(p.x,ground(p.x,p.z)+.12+Math.abs(w)*.035,p.z,0,a+w*.06,w*.025,p.t===1?.96:1))}
    for(const m of[...this.mc,...this.mp])m.instanceMatrix.needsUpdate=true}
}
import {roadHash} from './city.js';const roadHash_near=(x,z,r)=>roadHash.near(x,z,r);

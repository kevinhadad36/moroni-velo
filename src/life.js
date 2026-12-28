import * as THREE from 'three';
import {W,ground,rng,pick,clamp,lerp,kindAt,occAt,Hash} from './util.js';
import {leafTex} from './textures.js';
import {roads,at,nodes,key,nearRoad,mats,U} from './city.js';
import {vegAt} from './ortho.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {commun} from './fx.js';
import {Kit,T,voiture,homme,jeune,femme,porteuse,boutre,lampadaire} from './modeles.js';
export {Kit,T};
// ---- petites pieces fusionnees, avec couleur par sommet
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
let vmat,fmat;
const VC=128;const vcells=new Map(),vnear=new Map();let vscene,GN;
function plan(i,j){ // liste deterministe des plantes d'un carre
  const r=rng(i*92821^j*68917),x0=i*VC,z0=j*VC,k=kindAt(x0+VC/2,z0+VC/2),L=[];const N=[150,150,210,60,30][k]*1.5;
  for(let a=0;a<N;a++){const x=x0+r()*VC,z=z0+r()*VC,t=r(),s=.75+r()*.55,ro=r()*6.28,q=r();const g=kindAt(x,z);if(g===4&&q>.12||g===3&&q>.25)continue;if(occAt(x,z)||occAt(x+2,z)||occAt(x-2,z)||occAt(x,z+2)||occAt(x,z-2))continue;const y=ground(x,z);if(y<1.2)continue;const vg=vegAt(x,z);if(vg>=0&&q*.9+.1>(vg-.015)/.09)continue;
    const wild=g===1||g===2;const sp=wild?(t<.42?0:t<.68?1:t<.82?2:3):(t<.24?0:t<.5?1:t<.7?2:3);L.push([sp,x,y-.1,z,s*(sp===1&&wild?1.25:1),ro,.8+q*.4])}return L}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_s=new THREE.Vector3(),_c=new THREE.Color(),Z0=new THREE.Matrix4().makeScale(0,0,0);
const mat=(l)=>_m.compose(_v.set(l[1],l[2],l[3]),_q.setFromEuler(_e.set(0,l[5],0)),_s.set(l[4],l[4]*(.85+l[6]*.2),l[4]));
const FAR=.5,HI=6,CI=5.2; // part des plantes visibles de loin ; demi-taille et centre de l'image d'un arbre
const FEUILLE='if(vMapUv.x>-.05){vec4 tx=texture2D(map,vMapUv);tx.a*=1.+.35*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*512.))));diffuseColor*=tx;}else if(vMapUv.x<-2.5)diffuseColor.rgb*=vec3(.3,.45,.12);else if(vMapUv.x<-1.5)diffuseColor.rgb*=vec3(.17,.255,.085);';
// lumiere qui traverse la feuille (contre-jour)
const SSS='totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.15,1.3,.35)*uSunC*(pow(max(dot(normalize(-vViewPosition),uSunV),0.),3.)*.5+.05)*uFxSss;';
// « imposteurs » : de loin, chaque arbre est une image du vrai modele, prise sous 4 hauteurs de vue (0, 30, 60, 88 degres)
function cuireArbres(renderer,tex){const C=256,rt=new THREE.WebGLRenderTarget(C*3,C*4,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});rt.texture.anisotropy=4;
  const m=new THREE.MeshBasicMaterial({map:tex,vertexColors:true,side:THREE.DoubleSide,alphaTest:.4});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',FEUILLE)};
  const sc=new THREE.Scene(),me=new THREE.Mesh(GN[0],m),cam=new THREE.OrthographicCamera(-HI,HI,HI,-HI,.1,60);sc.add(me);const cc=new THREE.Color(),ca=renderer.getClearAlpha(),ac=renderer.autoClear;renderer.getClearColor(cc);
  renderer.setClearColor(0,0);renderer.setRenderTarget(rt);renderer.clear();renderer.autoClear=false;
  for(let sp=0;sp<3;sp++)for(let e=0;e<4;e++){me.geometry=GN[sp];const a=[0,30,60,88][e]*Math.PI/180;cam.position.set(0,CI+Math.sin(a)*25,Math.cos(a)*25);cam.lookAt(0,CI,0);rt.viewport.set(sp*C,e*C,C,C);rt.scissor.set(sp*C,e*C,C,C);rt.scissorTest=true;renderer.setRenderTarget(rt);renderer.render(sc,cam)}
  rt.scissorTest=false;rt.viewport.set(0,0,C*3,C*4);renderer.setRenderTarget(null);renderer.autoClear=ac;renderer.setClearColor(cc,ca);m.dispose();return rt.texture}
export function* buildVegetation(scene,renderer){vscene=scene;const tex=leafTex();
  vmat=new THREE.MeshLambertMaterial({map:tex,vertexColors:true,side:THREE.DoubleSide,alphaTest:.45});
  vmat.onBeforeCompile=s=>{s.uniforms.uTime=U.time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;').replace('#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;float am=max(0.,position.y-1.)*.012;transformed.x+=sin(uTime*1.3+ph)*am;transformed.z+=sin(uTime*1.7+ph*1.7+position.x)*am;\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',FEUILLE)
      .replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection=1.;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');commun(s,null,{emis:SSS})};
  GN=[palm(1),broad(1),banana(1),bush(1)].map(g=>mergeVertices(g));
  fmat=new THREE.MeshLambertMaterial({map:cuireArbres(renderer,tex),alphaTest:.42});
  fmat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 iA;attribute vec2 iB;varying float vTe;')
      .replace('#include <beginnormal_vertex>',`vec3 cI=iA.xyz+vec3(0.,iA.w*${CI.toFixed(1)},0.);vec3 toC=normalize(cameraPosition-cI);vec3 rtB=normalize(vec3(toC.z,0.,-toC.x)+vec3(1e-5,0.,0.));vec3 upB=cross(toC,rtB);
vec3 objectNormal=normalize(rtB*position.x*.9+upB*position.y*.8+toC*.5+vec3(0.,.65,0.));`)
      .replace('#include <begin_vertex>',`vec3 transformed=cI+(rtB*position.x+upB*position.y)*${HI.toFixed(1)}*iA.w;vTe=iB.y;float lg=floor(clamp(asin(clamp(toC.y,-1.,1.))*1.90986+.5,0.,3.));float mi=fract(iB.y*37.)>.5?1.:-1.;vMapUv=vec2((iB.x+.5+position.x*mi*.49)/3.,(lg+.5+position.y*.49)/4.);`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vTe;').replace('#include <map_fragment>','vec4 tx=texture2D(map,vMapUv);tx.rgb/=max(tx.a,.04);tx.a*=1.+.4*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*vec2(768.,1024.)))));diffuseColor*=tx;diffuseColor.rgb*=vTe*.92;');commun(s,null,{emis:SSS})};
  const quad=new THREE.PlaneGeometry(2,2);
  const BL=5,i0=Math.floor(W.x0/VC),i1=Math.floor(W.x1/VC),j0=Math.floor(W.z0/VC),j1=Math.floor(W.z1/VC),tot=Math.ceil((i1-i0+1)/BL)*Math.ceil((j1-j0+1)/BL);let nb=0;
  for(let J=j0;J<=j1;J+=BL)for(let I=i0;I<=i1;I+=BL){const A=[],B=[],cs=[];
    for(let j=J;j<J+BL&&j<=j1;j++)for(let i=I;i<I+BL&&i<=i1;i++){if(ground((i+.5)*VC,(j+.5)*VC)<-6)continue;const all=plan(i,j),c={o:A.length/4};const k=Math.ceil(all.length*FAR);for(let a=0;a<k;a++){const l=all[a];if(l[0]>2)continue;A.push(l[1],l[2],l[3],l[4]);B.push(l[0],l[6])}c.n=A.length/4-c.o;cs.push([i+','+j,c])}
    if(A.length){const g=new THREE.InstancedBufferGeometry();g.index=quad.index;g.setAttribute('position',quad.attributes.position);g.setAttribute('normal',quad.attributes.normal);g.setAttribute('uv',quad.attributes.uv);
      const ia=new THREE.InstancedBufferAttribute(new Float32Array(A),4);g.setAttribute('iA',ia);g.setAttribute('iB',new THREE.InstancedBufferAttribute(new Float32Array(B),2));g.instanceCount=A.length/4;
      const bb=new THREE.Box3();for(let q=0;q<A.length;q+=4)bb.expandByPoint(_v.set(A[q],A[q+1]+4,A[q+2]));g.boundingSphere=bb.getBoundingSphere(new THREE.Sphere());g.boundingSphere.radius+=9;
      const m=new THREE.Mesh(g,fmat);m.boundingSphere=g.boundingSphere;m.matrixAutoUpdate=false;scene.add(m);far.push(m);for(const[k,c]of cs){c.a=ia;vcells.set(k,c)}}
    yield ++nb/tot}
}
export const far=[];
// quand le vrai modele prend le relais, l'image de loin est reduite a zero
const hide=(c,off)=>{if(!c.a||!c.n)return;const d=c.a.array;if(off){c.b=new Float32Array(c.n);for(let i=0;i<c.n;i++){c.b[i]=d[(c.o+i)*4+3];d[(c.o+i)*4+3]=0}}else if(c.b){for(let i=0;i<c.n;i++)d[(c.o+i)*4+3]=c.b[i];c.b=null}c.a.addUpdateRange(c.o*4,c.n*4);c.a.needsUpdate=true};
export function updateVegetation(x,z,R,on){const want=new Set();if(on)for(let i=Math.floor((x-R)/VC);i<=Math.floor((x+R)/VC);i++)for(let j=Math.floor((z-R)/VC);j<=Math.floor((z+R)/VC);j++){const dx=Math.max(i*VC-x,0,x-(i+1)*VC),dz=Math.max(j*VC-z,0,z-(j+1)*VC);if(Math.hypot(dx,dz)<R)want.add(i+','+j)}
  for(const[k,g]of vnear)if(!want.has(k)){for(const m of g){vscene.remove(m);m.dispose()}vnear.delete(k);const c=vcells.get(k);if(c)hide(c,false)}
  let n=0;for(const k of want)if(!vnear.has(k)){const c=vcells.get(k);if(!c){vnear.set(k,[]);continue}if(n++>1)break;const[i,j]=k.split(',').map(Number),L=[[],[],[],[]];for(const l of plan(i,j))L[l[0]].push(l);
    vnear.set(k,L.map((l,s)=>{if(!l.length)return null;const m=new THREE.InstancedMesh(GN[s],vmat,l.length);l.forEach((q,a)=>{m.setMatrixAt(a,mat(q));m.setColorAt(a,_c.setRGB(q[6],q[6]*(s===3&&q[6]>1.1?.75:1),q[6]*.95))});m.castShadow=s<3;m.receiveShadow=true;m.computeBoundingSphere();vscene.add(m);return m}).filter(Boolean));hide(c,true)}
}
// ================= objets poses autour du joueur (reserve d'instances)
class Pool{constructor(scene,geo,max,R,cast=true){this.h=new Hash(64);this.R=R;this.max=max;this.m=new THREE.InstancedMesh(geo,mats.solid,max);this.m.frustumCulled=false;this.m.castShadow=cast;this.m.receiveShadow=true;for(let i=0;i<max;i++)this.m.setColorAt(i,_c.set('#fff'));this.m.count=0;scene.add(this.m);this.n=0;this.fresh=false}
  put(x,y,z,ry,s,col){this.h.add([x,y,z,ry,s,col],x,z,x,z);this.n++;this.fresh=true}
  update(x,z){const a=[];for(const o of this.h.near(x,z,this.R)){const d=(o[0]-x)**2+(o[2]-z)**2;if(d<this.R*this.R)a.push([d,o])}a.sort((p,q)=>p[0]-q[0]);const n=Math.min(this.max,a.length);for(let i=0;i<n;i++){const o=a[i][1];this.m.setMatrixAt(i,this.car?onSlope(o[0],o[2],o[3],.15):T(o[0],o[1],o[2],0,o[3],0,o[4]));this.m.setColorAt(i,_c.set(o[5]||'#fff'))}this.m.count=n;this.m.instanceMatrix.needsUpdate=true;if(this.m.instanceColor)this.m.instanceColor.needsUpdate=true}}
const pools=[];
function boat(){const K=new Kit;const g=new THREE.BoxGeometry(1.5,.75,6.6,1,1,6).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++){const z=P.getZ(i)/3.3,k=z>0?1-z*z*.93:1-z*z*.12;P.setX(i,P.getX(i)*k*(P.getY(i)<0?.62:1));if(P.getY(i)>0)P.setY(i,P.getY(i)+Math.max(0,z)**2*.45)}g.computeVertexNormals();K.add(g,'#ffffff',T(0,.2,0));K.add(Bx(1.15,.05,4),'#8b7a5e',T(0,.585,-.6));for(const z of[-1.8,-.3,1.1])K.add(Bx(1.3,.07,.3),'#6b4f33',T(0,.68,z));K.add(Bx(.35,.8,.35),'#2a2d31',T(0,.8,-3.35));return K.geo()}
const CLOTH=['#b8283a','#e08a1e','#2f7fb5','#2f8a5b','#8a3f86','#e6c33a','#d65a86','#1f4f8a','#f0ece0','#7a2f2a','#35a3a0'],SHIRT=['#f2efe8','#c23a30','#2f6aa8','#e2b53c','#3c8a5a','#2c2c30','#f2efe8','#9ac0d8'];
export function buildProps(scene){const r=rng(99),o={};
  // voitures garees
  const parked=new Pool(scene,voiture('citadine'),30,190),vans=new Pool(scene,voiture('minibus'),12,190),berl=new Pool(scene,voiture('berline'),22,190),pick4=new Pool(scene,voiture('pickup'),14,190);parked.car=vans.car=berl.car=pick4.car=true;const CC=['#f2f2ee','#d8d8d4','#b9bec2','#8f2f2a','#2b4a72','#3a3d40','#f2f2ee','#c9b48a','#4f7d86'];
  // poteaux et fils
  const K=new Kit;K.add(Cy(.09,.14,7.6,6),'#6f6355',T(0,3.8,0));K.add(Bx(1.5,.1,.1),'#5d5246',T(0,7.2,0));for(const x of[-.65,0,.65])K.add(Cy(.04,.05,.18,5),'#d9ded8',T(x,7.33,0));const poles=new Pool(scene,K.geo(),70,210);
  const wires=[];
  for(const R of roads){if(R.c<2&&R.len>30){let pr=null;for(let s=6+r()*8;s<R.len-4;s+=36){at(R,s,o);const d=R.w/2+(R.c===0?1.9:.7),x=o.x+o.dz*d,z=o.z-o.dx*d,b=occAt(x,z);if(b&1){pr=null;continue}const y=ground(x,z);poles.put(x,y-.1,z,Math.atan2(o.dx,o.dz),1,'#fff');const cur=[x,y,z,o.dz,-o.dx];if(pr)for(const k of[-.65,0,.65]){let q=null;for(let i=0;i<=4;i++){const t=i/4,p=[lerp(pr[0]+pr[3]*k,x+cur[3]*k,t),lerp(pr[1],y,t)+7.3-Math.sin(t*Math.PI)*.75,lerp(pr[2]+pr[4]*k,z+cur[4]*k,t)];if(q)wires.push(...q,...p);q=p}}pr=cur}}
    if(R.c<3&&R.w>3.4)for(let s=8+r()*40;s<R.len-6;s+=14+r()*(R.c===0?60:120)){at(R,s,o);const sd=r()<.5?1:-1,d=R.w/2+(R.c===0?.55:.35),x=o.x+o.dz*d*sd,z=o.z-o.dx*d*sd;let ok=x*x+z*z>95*95;for(const k of[-2,0,2])if(occAt(x+o.dx*k+o.dz*sd*.8,z+o.dz*k-o.dx*sd*.8)&1)ok=false;if(ok){const q=r();(q<.18?vans:q<.36?pick4:q<.66?berl:parked).put(x,Math.max(ground(x,z),ground(o.x,o.z))+.14,z,Math.atan2(o.dx,o.dz)+(sd>0?Math.PI:0),1,pick(r,CC))}}}
  const lampes=[],lamp=new Pool(scene,lampadaire(),26,200);for(const R of roads){if(R.c>1||R.len<40)continue;const pas=R.c===0?38:62;for(let s=pas*.6;s<R.len-6;s+=pas){at(R,s,o);const sd=R.c===0&&(s/pas|0)%2?1:-1,d=R.w/2+(R.c===0?1.3:.55),x=o.x+o.dz*d*sd,z=o.z-o.dx*d*sd;if(occAt(x,z)&1)continue;const y=ground(x,z),a=Math.atan2(-o.dz*sd,o.dx*sd);lamp.put(x,y-.1,z,a,1,'#fff');lampes.push([x+Math.sin(a)*1.5,y+6.5,z+Math.cos(a)*1.5])}}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(wires,3));const lm=new THREE.LineBasicMaterial({color:'#1c1c1e',transparent:true,depthWrite:false});lm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying float vD;void main(){').replace('#include <fog_vertex>','#include <fog_vertex>\nvD=-mvPosition.z;');s.fragmentShader=s.fragmentShader.replace('void main() {','varying float vD;void main(){if(vD>170.)discard;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=.75*smoothstep(170.,20.,vD);')};const wl=new THREE.LineSegments(lg,lm);wl.frustumCulled=false;wl.visible=false;scene.add(wl);
  // etals du marche
  const S=new Kit;S.add(Bx(2.1,.08,1.1),'#8a6a48',T(0,.78,0));for(const x of[-.95,.95])for(const z of[-.45,.45])S.add(Bx(.06,.78,.06),'#6b5036',T(x,.39,z));const gr=rng(4),fr=['#d8432f','#e79a2b','#f0cf3a','#6da23a','#8a4a2a','#c7b98a','#3f7d3a'];for(let i=0;i<15;i++)S.add(new THREE.IcosahedronGeometry(.13+gr()*.07,0),pick(gr,fr),T(-.88+(i%5)*.44,.92,-.32+(i/5|0)*.32));for(const x of[-1.1,1.1])S.add(Cy(.025,.025,2.3,4),'#77706a',T(x,1.15,-.55));for(const x of[-1.1,1.1])S.add(Cy(.025,.025,2,4),'#77706a',T(x,1,.75));S.add(Bx(2.7,.04,1.9),'#ffffff',T(0,2.17,.1,.21));const stalls=new Pool(scene,S.geo(),90,150);
  // etal sous un grand parasol
  const U=new Kit;U.add(Bx(1.7,.08,1.1),'#8a6a48',T(0,.62,0));for(const x of[-.75,.75])for(const z of[-.45,.45])U.add(Bx(.06,.62,.06),'#6b5036',T(x,.31,z));for(let i=0;i<12;i++)U.add(new THREE.IcosahedronGeometry(.12+gr()*.07,0),pick(gr,fr),T(-.66+(i%4)*.44,.76,-.32+(i/4|0)*.32));U.add(Cy(.03,.03,2.3,5),'#77706a',T(.2,1.15,-.75));U.add(new THREE.ConeGeometry(1.55,.52,8,1,true),'#ffffff',T(.2,2.35,-.35,.1));U.add(new THREE.ConeGeometry(1.54,.5,8,1,true).scale(-1,1,1),'#b9b9b9',T(.2,2.33,-.35,.1));for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;U.add(Bx(1.17,.2,.02),i%2?'#ffffff':'#d8d4c8',T(.2+Math.sin(a)*1.43,2.02-Math.cos(a)*.1,-.35+Math.cos(a)*1.43,0,a))}const paras=new Pool(scene,U.geo(),80,150);
  for(const[k,n,x,z]of W.pois){if(k!=='m')continue;const big=/volo/i.test(n)?240:/march/i.test(n)?50:16,R=big>100?105:55;for(let i=0,c=0;i<big*14&&c<big;i++){const a=r()*6.28,d=8+Math.sqrt(r())*R,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(occAt(X,Z)&3)continue;const q=nearRoad(X,Z,26,2);if(!q||q.d<q.s.w/2+1.5)continue;(r()<.45?paras:stalls).put(X,ground(X,Z),Z,Math.atan2(q.x-X,q.z-Z),1,pick(r,['#3f7fc0','#e06a3a','#f1ead6','#3f9a6a','#e2c43e','#c9405a','#e8e4da']));c++}}
  const boats=new Pool(scene,boat(),60,700,false);boats.boat=true;for(let i=0,c=0;i<9000&&c<150;i++){const a=r()*6.28,d=Math.sqrt(r())*(i<2500?330:3800),x=(i<2500?-150:-300)+Math.cos(a)*d,z=(i<2500?-60:0)+Math.sin(a)*d,h=ground(x,z);if(h>-.9||h<-(i<2500?6:3))continue;boats.put(x,0,z,r()*6.28,.8+r()*.5,pick(r,['#f3f1ea','#3d86b8','#e8c94a','#c9493a','#4ba08a','#f3f1ea']));c++}
  // citernes du port, jetees
  const D=new Kit;for(const[x,z,q]of W.tanks)D.add(Cy(q,q,8,20),'#e4e4de',T(x,ground(x,z)+3.6,z));for(const p of W.piers)for(let i=2;i<p.length;i+=2){const l=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);if(l>1)D.add(Bx(3.4,3.2,l+2),'#a29d92',T((p[i]+p[i-2])/2,.35,(p[i+1]+p[i-1])/2,0,Math.atan2(p[i]-p[i-2],p[i+1]-p[i-1])))}
  if(D.p.length){const m=new THREE.Mesh(D.geo(),mats.solid);m.castShadow=m.receiveShadow=true;scene.add(m)}
  // boutres au mouillage devant la medina
  const dh=new Pool(scene,boutre(),7,900,false);for(let i=0,c=0;i<4000&&c<6;i++){const a=r()*6.28,d=60+r()*260,x=-120+Math.cos(a)*d,z=-40+Math.sin(a)*d,h=ground(x,z);if(h>-1.2||h<-9)continue;let ok=true;for(const q of dh.h.near(x,z,40))if(Math.hypot(q[0]-x,q[2]-z)<32)ok=false;if(!ok)continue;dh.put(x,0,z,r()*6.28,.85+r()*.35,pick(r,['#ffffff','#e9d9c4','#d8c4a8']));c++}
  pools.push(parked,vans,poles,stalls,boats,berl,pick4,lamp,dh,paras);return{pools,wires:wl,boats:boats.m,dhows:dh.m,stalls,lampes}}
let lx=1e9,lz=1e9;
export function updatePools(x,z,f){if(!f&&Math.hypot(x-lx,z-lz)<14)return;lx=x;lz=z;for(const p of pools)p.update(x,z)}
// pose un vehicule sur la pente, en long et en travers
export function onSlope(x,z,a,h,L=1.25,w=.74){const s=Math.sin(a),c=Math.cos(a),f=ground(x+s*L,z+c*L),b=ground(x-s*L,z-c*L),l=ground(x+c*w,z-s*w),r=ground(x-c*w,z+s*w);return T(x,(f+b+l+r)/4+h,z,-Math.atan2(f-b,2*L),a,Math.atan2(l-r,2*w))}
// ================= circulation et passants
export class Traffic{
  constructor(scene){this.r=rng(17);this.cars=[];this.ppl=[];const mk=(g,n)=>{const m=new THREE.InstancedMesh(g,mats.solid,n);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);return m};
    this.mc=[mk(voiture('berline'),8),mk(voiture('minibus'),7),mk(voiture('citadine'),6),mk(voiture('pickup'),4)];const mg=(g,n)=>{const m=mk(g,n);m.material=mats.gens;m.customDepthMaterial=mats.gensOmbre;g.setAttribute('iW',m.pas=new THREE.InstancedBufferAttribute(new Float32Array(n*2),2));return m};this.mp=[mg(homme(),14),mg(jeune(),18),mg(femme(),18),mg(porteuse(),6)];
    this.mc.forEach((m,t)=>{for(let i=0;i<m.count;i++){this.cars.push({m,i,t});m.setColorAt(i,_c.set(pick(this.r,['#f2f2ee','#e9e4d2','#f2f2ee','#c2c6c8','#9c2f28','#2d4b73','#d8b23a'])))}});
    this.mp.forEach((m,t)=>{for(let i=0;i<m.count;i++){this.ppl.push({m,i,t});m.setColorAt(i,_c.set(t===0?pick(this.r,['#f6f3ea','#f6f3ea','#e2dccb','#cdd6d8']):pick(this.r,t===1?SHIRT:CLOTH)))}})}
  spawn(a,x,z,rm,first){const L=a.cand;const c=this.cand(x,z,rm);if(!c.length){a.R=null;return}
    for(let k=0;k<8;k++){const s=c[this.r()*c.length|0];if(a.car&&s.c>1)continue;const d=Math.hypot(s.ax-x,s.az-z);if(d>rm||d<(first?(a.car?26:5):(a.car?90:55)))continue;a.R=s.r;a.s=s.r.cum[s.i];a.dir=this.r()<.5?1:-1;a.v=0;a.top=a.car?5.5+this.r()*4:.8+this.r()*.7;a.side=this.r()<.5?1:-1;a.off=this.r()*.8;a.ph=this.r()*7;a.stand=!a.car&&this.r()<.22;return}a.R=null}
  cand(x,z,rm){if(this.cc&&Math.hypot(x-this.cx,z-this.cz)<30&&this.cr===rm)return this.cc;this.cx=x;this.cz=z;this.cr=rm;return this.cc=[...roadHash_near(x,z,rm)].filter(s=>s.c<4||s.c===4)}
  update(dt,x,z,t,bike,first){const o={};
    for(const c of this.cars){c.car=true;if(!c.R||Math.hypot(c.x-x,c.z-z)>260){if(c.R||first||this.r()<.03)this.spawn(c,x,z,240,first)}
      if(!c.R){c.m.setMatrixAt(c.i,Z0);c.x=1e6;c.z=1e6;continue}
      let lim=c.top*(c.R.c===0?1.25:.8);at(c.R,c.s,o);const fx=o.dx*c.dir,fz=o.dz*c.dir;const see=(X,Z,k)=>{const ex=X-c.x,ez=Z-c.z,f=ex*fx+ez*fz,l=Math.abs(ex*fz-ez*fx);if(f>0&&f<k&&l<1.7)lim=Math.min(lim,Math.max(0,(f-4.4)*1.1))};
      if(c.x<1e5){const l0=lim;see(bike.x,bike.z,14);
        // bloquee par le velo : apres 2 s, la voiture se decale et passe
        c.att=lim<l0&&c.v<.6?(c.att||0)+dt:Math.max(0,(c.att||0)-dt*.35);c.ev=(c.ev||0)+clamp((c.att>2?2.3:0)-(c.ev||0),-dt*.9,dt*1.1);if(c.ev>.6&&lim<1)lim=1;for(const d of this.cars)if(d!==c&&d.R&&Math.abs(d.x-c.x)<14&&Math.abs(d.z-c.z)<14&&(Math.cos(d.a-c.a)>.2||d.i<c.i))see(d.x,d.z,12)}
      c.v+=clamp(lim-c.v,-9*dt,2.6*dt);c.s+=c.v*c.dir*dt;
      if(c.s<=0||c.s>=c.R.len){const e=c.s<=0?0:c.R.p.length/2-1,q=(nodes.get(key(c.R.p[e*2],c.R.p[e*2+1]))||[]).filter(([R,i])=>R!==c.R&&R.c<2);if(q.length){const[R,i]=pick(this.r,q);c.R=R;c.s=R.cum[i];c.dir=i===0?1:i===R.p.length/2-1?-1:this.r()<.5?1:-1}else{c.dir*=-1;c.s=clamp(c.s,.01,c.R.len-.01)}}
      at(c.R,c.s,o);let d=Math.min(c.R.w*.25,1.9)+(c.ev||0);if(c.ev>0&&occAt(o.x-o.dz*c.dir*(d+1),o.z+o.dx*c.dir*(d+1))&1)d-=c.ev;const tx=o.x-o.dz*c.dir*d,tz=o.z+o.dx*c.dir*d,ta=Math.atan2(o.dx*c.dir,o.dz*c.dir);
      if(c.x>1e5||c.x===undefined||Math.hypot(tx-c.x,tz-c.z)>14){c.x=tx;c.z=tz;c.a=ta}const k=1-Math.exp(-5*dt);c.x+=(tx-c.x)*k;c.z+=(tz-c.z)*k;c.a+=Math.atan2(Math.sin(ta-c.a),Math.cos(ta-c.a))*k;
      c.m.setMatrixAt(c.i,onSlope(c.x,c.z,c.a,.18))}
    for(const p of this.ppl){if(!p.R||Math.hypot(p.x-x,p.z-z)>130){if(p.R||first||this.r()<.05)this.spawn(p,x,z,120,first)}
      if(!p.R){p.m.setMatrixAt(p.i,Z0);p.x=1e6;p.z=1e6;continue}
      const near=Math.hypot((p.x||1e6)-bike.x,(p.z||1e6)-bike.z);if(!p.stand)p.s+=p.top*p.dir*dt;if(p.s<=0||p.s>=p.R.len){p.dir*=-1;p.s=clamp(p.s,.01,p.R.len-.01)}at(p.R,p.s,o);let d=(p.R.w/2+(p.R.c===0?.3:-.35)+p.off*.6);if(near<4)d+=.8*(4-near)/4;p.d=p.d===undefined?d:p.d+(d-p.d)*Math.min(1,dt*3);
      p.x=o.x+o.dz*p.side*p.d;p.z=o.z-o.dx*p.side*p.d;const a=p.stand?Math.atan2(-o.dz*p.side,o.dx*p.side):Math.atan2(o.dx*p.dir,o.dz*p.dir);p.pas=(p.pas||p.ph)+(p.stand?0:p.top*dt*4.4);const w=p.stand?0:Math.abs(Math.sin(p.pas));p.m.pas.setXY(p.i,p.pas%6.2832,p.stand?0:clamp(p.top*.42,.3,.6));
      p.m.setMatrixAt(p.i,occAt(p.x,p.z)===1?Z0:T(p.x,ground(p.x,p.z)+.1-w*.018,p.z,0,a,0,(p.t===0?1.03:p.t===1?1:.97)*(.94+(p.ph%1)*.1)))}
    for(const m of[...this.mc,...this.mp])m.instanceMatrix.needsUpdate=true;for(const m of this.mp)m.pas.needsUpdate=true}
}
import {roadHash} from './city.js';const roadHash_near=(x,z,r)=>roadHash.near(x,z,r);

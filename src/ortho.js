// Photo aerienne de Moroni (2017, CC-BY 4.0) : une vue d'ensemble + des morceaux nets autour du joueur.
// Les morceaux (256 m, 512 px) sont ranges "en boucle" dans une texture 2048 px qui couvre 1024 m :
// le morceau (i,j) va dans la case (i mod 4, j mod 4), et le shader lit simplement xz/1024 en repetition.
import * as THREE from 'three';
export const O={ov:{value:null},dt:{value:null},ovB:{value:new THREE.Vector4(0,0,1,0)},dtC:{value:new THREE.Vector4(0,0,0,0)},on:{value:1}};
let meta=null,ctx=null,tex=null,slots=new Map(),want=new Set(),busy=0,dirty=false;const C=256,N=4,PX=512;
export const ORTHO_GLSL=`
uniform sampler2D uOv,uDt;uniform vec4 uOvB,uDtC;uniform float uOrOn;
vec4 orthoAt(vec2 xz){vec4 o=texture2D(uOv,(xz-uOvB.xy)/uOvB.z);
  float wd=uDtC.z*(1.-smoothstep(uDtC.w*.55,uDtC.w,length(xz-uDtC.xy)));
  if(wd>0.){vec4 d=texture2D(uDt,xz/1024.);wd*=d.a;o.rgb=mix(o.rgb,d.rgb,wd);o.a=max(o.a,wd);}
  o.a*=uOrOn;return o;}`;
export function orthoUniforms(s){s.uniforms.uOv=O.ov;s.uniforms.uDt=O.dt;s.uniforms.uOvB=O.ovB;s.uniforms.uDtC=O.dtC;s.uniforms.uOrOn=O.on}
export async function loadOrtho(renderer){
  const blank=new THREE.DataTexture(new Uint8Array(4),1,1);blank.needsUpdate=true;O.ov.value=O.dt.value=blank;
  try{meta=await (await fetch('./ortho/ortho.json')).json()}catch{O.on.value=0;return null}
  const t=await new THREE.TextureLoader().loadAsync('./ortho/vue.webp');t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.needsUpdate=true;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  O.ov.value=t;O.ovB.value.set(meta.x0,meta.z0,meta.size,0);
  // carte de verdure (8,6 m) tiree de la photo : ou sont vraiment les arbres
  const V=1024,vc=document.createElement('canvas');vc.width=vc.height=V;const g=vc.getContext('2d',{willReadFrequently:true});g.drawImage(t.image,0,0,V,V);const d=g.getImageData(0,0,V,V).data;
  veg=new Float32Array(V*V);for(let i=0;i<V*V;i++){const r=d[i*4],G=d[i*4+1],b=d[i*4+2],a=d[i*4+3];veg[i]=a<128?-1:(2*G-r-b)/Math.max(30,r+G+b)}vegN=V;
  const cv=document.createElement('canvas');cv.width=cv.height=N*PX;ctx=cv.getContext('2d',{willReadFrequently:false});
  tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.flipY=false;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=O.ov.value.anisotropy;tex.minFilter=THREE.LinearMipmapLinearFilter;O.dt.value=tex;
  return meta}
const missing=new Set();let veg=null,vegN=0;
// verdure de la photo a cet endroit : -1 = pas de photo, sinon ~0 (beton, lave) a ~0.25 (foret)
export function vegAt(x,z){if(!veg)return -1;const i=Math.floor((x-meta.x0)/meta.size*vegN),j=Math.floor((z-meta.z0)/meta.size*vegN);return i<0||j<0||i>=vegN||j>=vegN?-1:veg[j*vegN+i]}
export const orthoImage=()=>O.ov.value&&O.ov.value.image&&meta?{img:O.ov.value.image,...meta}:null;
// a appeler chaque image avec la position du joueur ; near=false en vol haut (on coupe le detail)
export function updateOrtho(x,z,near){
  if(!ctx)return;O.dtC.value.z=near?1:0;if(!near)return;
  const ci=Math.floor(x/C),cj=Math.floor(z/C),fi=x/C-ci<.5?-2:-1,fj=z/C-cj<.5?-2:-1;want.clear();
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)want.add((ci+fi+i)+','+(cj+fj+j));
  // une case videe est envoyee tout de suite (transparente) : on ne voit jamais un morceau d'ailleurs
  O.dtC.value.x=x;O.dtC.value.y=z;O.dtC.value.w=370;let cleared=false;
  for(const k of want){const sk=slotKey(k),s=slots.get(sk);if(s&&s.k===k)continue;if(busy>3)break;
    slots.set(sk,{k,ok:false});const[i,j]=k.split(',').map(Number),sx=((i%N)+N)%N*PX,sy=((j%N)+N)%N*PX;ctx.clearRect(sx,sy,PX,PX);cleared=true;
    if(missing.has(k)||(meta.have&&!meta.have.includes(k))){slots.get(sk).ok=true;continue}
    busy++;const im=new Image();im.decoding='async';im.onload=()=>{busy--;const s=slots.get(sk);if(s&&s.k===k){ctx.drawImage(im,sx,sy,PX,PX);s.ok=true;dirty=true}};im.onerror=()=>{busy--;missing.add(k);const s=slots.get(sk);if(s&&s.k===k)s.ok=true};im.src=`./ortho/d/${i}_${j}.webp`}
  if(cleared||(dirty&&!busy)){tex.needsUpdate=true;dirty=false}}
const slotKey=k=>{const[i,j]=k.split(',').map(Number);return(((i%N)+N)%N)+','+(((j%N)+N)%N)};
export const orthoCredit=()=>meta?meta.credit:'';

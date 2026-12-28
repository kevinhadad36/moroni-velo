// Photo aerienne de Moroni (2017, CC-BY 4.0) : une vue d'ensemble + des morceaux nets autour du joueur.
// Les morceaux (256 m, 512 px) sont ranges "en boucle" dans une texture 2048 px qui couvre 1024 m :
// le morceau (i,j) va dans la case (i mod 4, j mod 4), et le shader lit simplement xz/1024 en repetition.
import * as THREE from 'three';
import {BASE} from './regions.js';
export const O={ov:{value:null},dt:{value:null},ovB:{value:new THREE.Vector4(0,0,1,0)},dtC:{value:new THREE.Vector4(0,0,0,0)},on:{value:1}};
let meta=null,tex=null,vide=null,rd=null,have=null,slots=new Map(),want=new Set(),busy=0;const C=256,N=4,PX=512;
export const ORTHO_GLSL=`
uniform sampler2D uOv,uDt;uniform vec4 uOvB,uDtC;uniform float uOrOn;
vec4 orthoAt(vec2 xz){vec4 o=texture2D(uOv,(xz-uOvB.xy)/uOvB.z);
  float wd=uDtC.z*(1.-smoothstep(uDtC.w*.55,uDtC.w,length(xz-uDtC.xy)));
  if(wd>0.){vec4 d=texture2D(uDt,xz/1024.);wd*=d.a;o.rgb=mix(o.rgb,d.rgb,wd);o.a=max(o.a,wd);}
  o.a*=uOrOn;return o;}`;
export function orthoUniforms(s){s.uniforms.uOv=O.ov;s.uniforms.uDt=O.dt;s.uniforms.uOvB=O.ovB;s.uniforms.uDtC=O.dtC;s.uniforms.uOrOn=O.on}
export async function loadOrtho(renderer){
  const blank=new THREE.DataTexture(new Uint8Array(4),1,1);blank.needsUpdate=true;O.ov.value=O.dt.value=blank;
  try{meta=await (await fetch(BASE+'ortho/ortho.json')).json()}catch{O.on.value=0;return null}
  if(meta.have)have=new Set(meta.have);
  const t=await new THREE.TextureLoader().loadAsync(BASE+'ortho/vue.webp');t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.needsUpdate=true;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  O.ov.value=t;O.ovB.value.set(meta.x0,meta.z0,meta.size,0);
  // carte de verdure (8,6 m) tiree de la photo : ou sont vraiment les arbres
  const V=1024,vc=document.createElement('canvas');vc.width=vc.height=V;const g=vc.getContext('2d',{willReadFrequently:true});g.drawImage(t.image,0,0,V,V);const d=g.getImageData(0,0,V,V).data;
  veg=new Float32Array(V*V);for(let i=0;i<V*V;i++){const r=d[i*4],G=d[i*4+1],b=d[i*4+2],a=d[i*4+3];veg[i]=a<128?-1:(2*G-r-b)/Math.max(30,r+G+b)}vegN=V;
  // texture de detail sur la carte graphique : on n'envoie que le morceau qui change (pas d'a-coup en roulant)
  tex=new THREE.DataTexture(new Uint8Array(N*PX*N*PX*4),N*PX,N*PX);tex.colorSpace=THREE.SRGBColorSpace;tex.flipY=false;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=O.ov.value.anisotropy;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;renderer.initTexture(tex);tex.image.data=null;O.dt.value=tex;rd=renderer;
  vide=new THREE.DataTexture(new Uint8Array(PX*PX*4),PX,PX);vide.colorSpace=THREE.SRGBColorSpace;vide.needsUpdate=true;
  return meta}
const missing=new Set();let veg=null,vegN=0;
// verdure de la photo a cet endroit : -1 = pas de photo, sinon ~0 (beton, lave) a ~0.25 (foret)
export function vegAt(x,z){if(!veg)return -1;const i=Math.floor((x-meta.x0)/meta.size*vegN),j=Math.floor((z-meta.z0)/meta.size*vegN);return i<0||j<0||i>=vegN||j>=vegN?-1:veg[j*vegN+i]}
export const orthoImage=()=>O.ov.value&&O.ov.value.image&&meta?{img:O.ov.value.image,...meta}:null;
const _p=new THREE.Vector2(),file=[];
const poser=(src,sk)=>{const[a,b]=sk.split(',').map(Number);tex.generateMipmaps=true;rd.copyTextureToTexture(src,tex,null,_p.set(a*PX,b*PX))};
// a appeler chaque image avec la position du joueur ; near=false en vol haut (on coupe le detail)
export function updateOrtho(x,z,near){
  if(!tex)return;O.dtC.value.z=near?1:0;if(!near)return;
  // un seul morceau envoye par image
  while(file.length){const{k,sk,bm}=file.shift(),s=slots.get(sk);if(!s||s.k!==k){bm.close();continue}const t=new THREE.Texture(bm);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;poser(t,sk);t.dispose();bm.close();s.ok=true;break}
  const ci=Math.floor(x/C),cj=Math.floor(z/C),fi=x/C-ci<.5?-2:-1,fj=z/C-cj<.5?-2:-1;want.clear();
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)want.add((ci+fi+i)+','+(cj+fj+j));
  O.dtC.value.x=x;O.dtC.value.y=z;O.dtC.value.w=370;let vides=0;
  for(const k of want){const sk=slotKey(k),s=slots.get(sk);if(s&&s.k===k)continue;if(busy>3||vides>1)break;
    // une case videe est transparente tout de suite : on ne voit jamais un morceau d'ailleurs
    if(s&&s.ok&&!s.v){poser(vide,sk);vides++}const n={k,ok:false,v:false};slots.set(sk,n);
    if(missing.has(k)||(have&&!have.has(k))){n.ok=n.v=true;continue}const[i,j]=k.split(',');
    busy++;fetch(`${BASE}ortho/d/${i}_${j}.webp`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none',resizeWidth:PX,resizeHeight:PX})).then(bm=>file.push({k,sk,bm})).catch(()=>{missing.add(k);n.ok=n.v=true}).finally(()=>busy--)}}
const slotKey=k=>{const[i,j]=k.split(',').map(Number);return(((i%N)+N)%N)+','+(((j%N)+N)%N)};
export const orthoCredit=()=>meta?meta.credit:'';

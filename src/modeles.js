// Modeles de la rue : boutre, lampadaire (les vehicules sont dans vehicules.js, les personnes dans corps.js). Tout est fait en code.
// Chaque sommet porte un code dans uv : uv.x = matiere (voir M).
import * as THREE from 'three';
import {clamp,lerp} from './util.js';
export const M={phare:-9,feu:-8,ampoule:-7,tissu:-6,verre:-5,peinture:-4,chrome:-3};
export class Kit{constructor(){this.p=[];this.n=[];this.c=[];this.u=[]}
  add(g,col,m,shadeY){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const c=new THREE.Color(col),P=g.attributes.position,N=g.attributes.normal,Q=g.attributes.uv;for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));const f=shadeY?lerp(shadeY,1,clamp(N.getY(i)*.5+.5,0,1)):1;this.c.push(c.r*f,c.g*f,c.b*f);this.u.push(Q?Q.getX(i):.99,Q?Q.getY(i):.01)}return this}
  // piece avec matiere et membre
  piece(g,col,m,code=.99,membre=-1){const o=this.u.length;this.add(g,col,m);for(let i=o;i<this.u.length;i+=2){this.u[i]=code;this.u[i+1]=membre<0?.01:10+membre}return this}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));return g}}
export const T=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),Array.isArray(s)?new THREE.Vector3(...s):new THREE.Vector3(s,s,s));
const Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Cy=(a,b,h,n=6)=>new THREE.CylinderGeometry(a,b,h,n,1),Sp=(r,a=10,b=8,...k)=>new THREE.SphereGeometry(r,a,b,...k);

// ================= boutre (dhow) du port de Kalaweni
export function boutre(){const K=new Kit,g=new THREE.BoxGeometry(3.6,1.9,12,1,2,10).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++){const z=P.getZ(i)/6,y=P.getY(i),k=(z>0?1-z*z*.96:1-z*z*.3)*(y<-.5?.45:y<.2?.86:1);P.setX(i,P.getX(i)*k);if(y>.5)P.setY(i,y+Math.max(0,z)**2*1.25+Math.max(0,-z)**2*.7)}g.computeVertexNormals();
  K.piece(g,'#6e4a2c',T(0,.45,0));K.piece(Bx(2.7,.06,8.6),'#8b6a45',T(0,1.18,-.4));K.piece(Cy(.09,.13,8.5,8),'#7b5a38',T(0,5.2,.7,.06));K.piece(Cy(.05,.07,10.5,7),'#7b5a38',T(0,6.7,.9,.85));
  const v=new THREE.BufferGeometry(),A=[0,10.1,-3,0,3.6,4.6,0,1.9,-3.9],B=[];for(let q=0;q<2;q++)for(const k of q?[0,2,1]:[0,1,2])B.push(A[k*3]+(q?-.02:.02),A[k*3+1],A[k*3+2]);v.setAttribute('position',new THREE.Float32BufferAttribute(B,3));v.computeVertexNormals();K.piece(v,'#efe6cf',null);K.piece(Bx(1.6,1,1.8),'#7f5a37',T(0,1.6,-4));return K.geo()}
export function lampadaire(){const K=new Kit;K.piece(Cy(.05,.09,6.6,8),'#8d9296',T(0,3.3,0),M.chrome);K.piece(Cy(.035,.04,1.5,6),'#8d9296',T(0,6.6,.66,Math.PI/2-.12),M.chrome);K.piece(Bx(.24,.09,.62),'#62676b',T(0,6.72,1.5));K.piece(Bx(.18,.03,.5),'#ffe2ae',T(0,6.665,1.5),M.ampoule);return K.geo()}

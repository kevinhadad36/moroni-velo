// Modeles de la rue : passants, boutre, lampadaire (les vehicules sont dans vehicules.js). Tout est fait en code.
// Chaque sommet porte un code dans uv : uv.x = matiere (voir M), uv.y = 10 + membre qui bouge (voir la marche dans city.js).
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

// ================= passants : corps articules, sans visage (visage laisse vide exprès)
// membres : 1/2 cuisses, 5/6 mollets, 3/4 bras, 7 bas de robe
const PEAU='#7a5038';
// corps de revolution un peu aplati, avec plis si besoin : pts [rayon, y]
function etoffe(pts,seg,ap=.66,plis=0){const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg),P=g.attributes.position,ym=pts[0][1],yM=pts[pts.length-1][1];for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(x,z),k=1+plis*Math.sin(a*7)*clamp(1-(y-ym)/(yM-ym)*1.5,0,1);P.setXYZ(i,x*k,y,z*k*ap)}g.computeVertexNormals();return g}
const bras=(K,s,col,manche,ep=.24,yE=1.4,large=1)=>{const m=s>0?4:3;K.piece(new THREE.CapsuleGeometry(.047*large,.23,3,8),col,T(s*ep,yE-.15,0,0,0,s*.12),.99,m);K.piece(new THREE.CapsuleGeometry((manche?.05*large:.034),.22,3,8),manche?col:PEAU,T(s*(ep+.035),yE-.4,.045,-.32),.99,m);K.piece(Sp(.042,8,6),PEAU,T(s*(ep+.035),yE-.56,.1,0,0,0,[.7,1.15,.9]),.99,m)};
const tete=(K,y=1.6)=>{K.piece(Cy(.052,.058,.12,8),PEAU,T(0,y-.13,0));K.piece(Sp(.102,14,11),PEAU,T(0,y,.008,0,0,0,[.86,1.14,.98]))};
export function jeune(){const K=new Kit;for(const s of[-1,1]){const h=s>0?2:1,q=h+4;K.piece(new THREE.CapsuleGeometry(.078,.32,3,9),'#2b3a55',T(s*.088,.68,0),.99,h);K.piece(new THREE.CapsuleGeometry(.058,.32,3,8),'#2b3a55',T(s*.088,.27,0),.99,q);K.piece(Bx(.085,.065,.25),'#d9d6cf',T(s*.088,.035,.045),.99,q);bras(K,s,'#ffffff',false,.225)}
  K.piece(etoffe([[.001,.82],[.15,.84],[.158,.98],[.165,1.12],[.195,1.3],[.185,1.41],[.09,1.475],[.05,1.49]],12,.6),'#ffffff',null);tete(K,1.62);K.piece(Sp(.108,12,8,0,7,0,1.45),'#15100d',T(0,1.635,-.012,-.18,0,0,[.9,1.12,1.02]));return K.geo()}
export function homme(){const K=new Kit;for(const s of[-1,1]){const h=s>0?2:1;K.piece(new THREE.CapsuleGeometry(.045,.3,2,6),PEAU,T(s*.09,.24,0),.99,h+4);K.piece(Bx(.09,.045,.25),'#4a3220',T(s*.09,.03,.045),.99,h+4);bras(K,s,'#ffffff',true,.235,1.42,1.25)}
  K.piece(etoffe([[.255,.15],[.25,.17],[.225,.5],[.2,.85],[.195,1.1],[.21,1.3],[.195,1.42],[.1,1.49],[.055,1.51]],16,.66,.06),'#ffffff',null,.99,7);tete(K,1.64);
  K.piece(Cy(.098,.104,.1,14),'#f3ead2',T(0,1.735,-.004),M.tissu);K.piece(Cy(.098,.098,.006,14),'#efe4c8',T(0,1.787,-.004));return K.geo()}
function dame(K){for(const s of[-1,1]){const h=s>0?2:1;K.piece(Bx(.08,.045,.23),'#5a3a26',T(s*.08,.03,.05),.99,h+4);K.piece(Sp(.042,8,6),PEAU,T(s*.27,.88,.1,0,0,0,[.7,1.15,.9]),.99,s>0?4:3);K.piece(new THREE.CapsuleGeometry(.05,.2,3,7),'#ffffff',T(s*.262,1.03,.06,-.25),M.tissu,s>0?4:3)}
  K.piece(etoffe([[.29,.07],[.285,.09],[.25,.45],[.215,.8],[.2,1.0],[.215,1.2]],16,.72,.07),'#ffffff',null,M.tissu,7);
  // chale drape sur la tete et les epaules (shiromani)
  K.piece(etoffe([[.3,.92],[.295,.94],[.27,1.12],[.24,1.3],[.17,1.44],[.105,1.5]],16,.74,.05),'#ffffff',null,M.tissu);tete(K,1.58);K.piece(Sp(.135,16,12),'#ffffff',T(0,1.585,-.035,0,0,0,[.95,1.13,1]),M.tissu);K.piece(Cy(.09,.16,.14,12),'#ffffff',T(0,1.45,-.015),M.tissu)}
export function femme(){const K=new Kit;dame(K);return K.geo()}
export function porteuse(){const K=new Kit;dame(K);K.piece(Cy(.27,.19,.13,16),'#c9542c',T(0,1.815,-.02));K.piece(Cy(.05,.09,.05,10),'#e8dcc0',T(0,1.745,-.02));const F=['#e3a22c','#f0cf3a','#7aa336','#d8602a'];for(let i=0;i<9;i++)K.piece(new THREE.IcosahedronGeometry(.075,1),F[i%4],T(Math.cos(i*2.4)*(i?.13:0),1.89,Math.sin(i*2.4)*(i?.13:0)-.02));return K.geo()}

// ================= boutre (dhow) du port de Kalaweni
export function boutre(){const K=new Kit,g=new THREE.BoxGeometry(3.6,1.9,12,1,2,10).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++){const z=P.getZ(i)/6,y=P.getY(i),k=(z>0?1-z*z*.96:1-z*z*.3)*(y<-.5?.45:y<.2?.86:1);P.setX(i,P.getX(i)*k);if(y>.5)P.setY(i,y+Math.max(0,z)**2*1.25+Math.max(0,-z)**2*.7)}g.computeVertexNormals();
  K.piece(g,'#6e4a2c',T(0,.45,0));K.piece(Bx(2.7,.06,8.6),'#8b6a45',T(0,1.18,-.4));K.piece(Cy(.09,.13,8.5,8),'#7b5a38',T(0,5.2,.7,.06));K.piece(Cy(.05,.07,10.5,7),'#7b5a38',T(0,6.7,.9,.85));
  const v=new THREE.BufferGeometry(),A=[0,10.1,-3,0,3.6,4.6,0,1.9,-3.9],B=[];for(let q=0;q<2;q++)for(const k of q?[0,2,1]:[0,1,2])B.push(A[k*3]+(q?-.02:.02),A[k*3+1],A[k*3+2]);v.setAttribute('position',new THREE.Float32BufferAttribute(B,3));v.computeVertexNormals();K.piece(v,'#efe6cf',null);K.piece(Bx(1.6,1,1.8),'#7f5a37',T(0,1.6,-4));return K.geo()}
export function lampadaire(){const K=new Kit;K.piece(Cy(.05,.09,6.6,8),'#8d9296',T(0,3.3,0),M.chrome);K.piece(Cy(.035,.04,1.5,6),'#8d9296',T(0,6.6,.66,Math.PI/2-.12),M.chrome);K.piece(Bx(.24,.09,.62),'#62676b',T(0,6.72,1.5));K.piece(Bx(.18,.03,.5),'#ffe2ae',T(0,6.665,1.5),M.ampoule);return K.geo()}

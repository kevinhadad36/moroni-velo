// Les lieux connus de Moroni, modelises d'apres des photos et poses sur leur vrai contour (OpenStreetMap + photo aerienne 2017).
// Repere local de chaque lieu : +Z = vers la rue (la facade), +X = la droite quand on regarde la facade, Y = haut.
// Code de matiere dans uv.x (voir mats.monu dans city.js), altitude du sol dans uv.y (salissures en bas des murs).
import * as THREE from 'three';
import {W,ground,clamp,lerp,rng,inPoly,occPoly,occDisc,Hash} from './util.js';
import {Kit} from './modeles.js';
import {creerQuai,batirQuai} from './quai.js';
import {MORONI} from './regions.js';
import {hotel,aplanirHotel,libererHotel,ZONES_HOTEL} from './hotel.js';
import {ecoles,aplanirEcoles,libererEcoles,ZONES_ECOLES} from './ecoles.js';
import {stades,aplanirStades,libererStades,ZONES_STADES} from './stades.js';
export const C={enduit:0,lave:1,vitre:2,tole:3,pave:4,panneau:5,beton:6,interieur:7,laque:8,eau:9};
const P2=Math.PI/2,V=(x,y)=>new THREE.Vector2(x,y);
const Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Cy=(a,b,h,n=8,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o);
const T=(x,y,z,ry=0,rx=0,rz=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(1,1,1));
const BL='#f6f3ea',VERT='#1f7a55',TURQ='#6fc9b8';

// ---------- contours (x, z en metres). zone : les batiments de la carte dont le centre tombe dedans sont remplaces
const MOSQ=[-17.5,2,-13.2,-5.4,-7.4,-8.6,1,-8.8,9,-6,13.4,-1.6,15.8,6,16.3,15.4,8.8,15.8,-13.6,4.3];
const BADJ=[22.5,62,11.5,62.1,13.6,52.8,14.1,50.8,22.9,51.7];
const GRANDE=[-88.2,235.1,-100.4,245.6,-103.7,288.3,-108.9,295.5,-88.7,291.2,-78.8,290.9,-79.1,297.3,-61.5,292.3,-58.3,249,-68.2,234.5];
const SALM=[67,-137.1,45.6,-140.3,41.1,-163.1,46.9,-165.1,52.1,-165.7,57.2,-163.9,56.7,-155.2,67.9,-154.1,67.7,-150.8,64.3,-147.3];
const BIC=[360,20.4,375.4,24.3,369.4,47.5,366.3,46.7,364.3,54.3,360.4,53.5,351.1,50.8,352.1,46.8,349,46,349.8,43.2,345.6,42.1,350.3,24.2];
const BCC=[409.8,137.6,404,135.2,398.3,127.1,395.6,118.7,398.6,105.9,395.3,104.9,401.1,83.2,417.1,86.9,412.2,107,414,111.9,416.5,114,414.7,126.2];
const JUST=[376.6,-222.8,374,-216.2,349.5,-220,351.3,-234.9,376.9,-231.1];
const MUSEE=[421.5,-78,434,-84.5,458.5,-33.5,446.5,-27.5];
const PPL=[-534.1,1563.4,-545.6,1654.2,-593.1,1650.1,-580.7,1552.7];
const HOP=[333.2,-1013.6,215.5,-1052.6,196.4,-996.1,314,-956.8];
const VOLO=[444.9,-1307.7,461.4,-1370.2,539.6,-1344.5,517.6,-1283.9];
const PLACE=[16.8,22.9,34.2,22.2,36.1,47.3,23.2,51.4,14.9,49.6];
const ZONES=!MORONI?[]:[MOSQ,BADJ,GRANDE,SALM,BIC,BCC,JUST,MUSEE,PPL,HOP,VOLO,...ZONES_STADES,...ZONES_ECOLES,...ZONES_HOTEL];
const cen=p=>{let x=0,z=0;for(let i=0;i<p.length;i+=2){x+=p[i];z+=p[i+1]}return[x*2/p.length,z*2/p.length]};
const bb=p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c,d]};
const large=(p,k)=>{const[x,z]=cen(p);return p.map((v,i)=>i%2?z+(v-z)*k:x+(v-x)*k)};
const hZ=new Hash(64);for(const q of ZONES){const p=q===HOP?large(q,1.16):q;hZ.add(p,...bb(p))}
// vrai si ce point est dans un lieu modelise a la main
export function remplace(x,z){for(const p of hZ.near(x,z,1))if(inPoly(p,x,z))return true;return false}
export const estMonument=p=>p.monu===true;
// La carte du relief (30 m) fait monter le bord de mer beaucoup trop vite : on aplanit autour de la mosquee et de la place, avant tout le reste
export function aplanir(){if(!MORONI)return;const f=(cx,cz,r0,r1,h)=>{for(let j=0;j<W.nz;j++)for(let i=0;i<W.nx;i++){const x=W.x0+i*W.cell,z=W.z0+j*W.cell,d=Math.hypot(x-cx,z-cz);if(d>r1)continue;const k=j*W.nx+i;if(W.H[k]<1.2)continue;let t=clamp((d-r0)/(r1-r0),0,1);t=t*t*(3-2*t);W.H[k]=lerp(h(x,z),W.H[k],t)}};
  f(16,24,44,96,(x,z)=>3.3+clamp((z+12)*.045,0,4)+clamp((x-20)*.02,0,1));
  f(400,58,34,80,()=>34.4);aplanirStades();aplanirEcoles();aplanirHotel();creerQuai()}

// ---------- outils
class Lieu{
  constructor(poly,face,o={}){this.poly=poly;this.K=new Kit;this.D=new Kit;const[cx,cz]=o.c||cen(poly);
    const f=this.f=face;this.C=Math.cos(f);this.S=Math.sin(f);let a=1e9,b=1e9,c=-1e9,d=-1e9,lo=1e9,hi=-1e9;
    for(let i=0;i<poly.length;i+=2){const[u,v]=this.uv(poly[i]-cx,poly[i+1]-cz);a=Math.min(a,u);c=Math.max(c,u);b=Math.min(b,v);d=Math.max(d,v);const g=ground(poly[i],poly[i+1]);lo=Math.min(lo,g);hi=Math.max(hi,g)}
    const u=(a+c)/2,v=(b+d)/2;this.x=cx+u*this.C+v*this.S;this.z=cz-u*this.S+v*this.C;this.w=c-a;this.d=d-b;this.lo=lo;this.hi=hi;this.y=o.y??hi+.25;
    this.B=T(this.x,this.y,this.z,f)}
  uv(x,z){return[x*this.C-z*this.S,x*this.S+z*this.C]}
  monde(u,v){return[this.x+u*this.C+v*this.S,this.z-u*this.S+v*this.C]}
  g(u,v){return ground(...this.monde(u,v))-this.y}
  put(K,g,col,m,code=0){const o=K.u.length;K.add(g,col,this.B.clone().multiply(m));for(let i=o;i<K.u.length;i+=2){K.u[i]=code;K.u[i+1]=this.lo}return this}
  a(g,col,m,code){return this.put(this.K,g,col,m,code)}
  b(g,col,m,code){return this.put(this.D,g,col,m,code)}
  box(w,h,d,x,y,z,col,code,ry=0){return this.a(Bx(w,h,d),col,T(x,y+h/2,z,ry),code)}
  det(w,h,d,x,y,z,col,code,ry=0){return this.b(Bx(w,h,d),col,T(x,y+h/2,z,ry),code)}
  bloc(u0,v0,u1,v1){const p=[];for(const[u,v]of[[u0,v0],[u1,v0],[u1,v1],[u0,v1]])p.push(...this.monde(u,v));murs.push(p)}
  dome(r,x,y,z,col,ky=1.1,code=0){return this.a(new THREE.SphereGeometry(r,18,8,0,7,0,P2).scale(1,ky,1),col,T(x,y,z),code)}
  // les cotes du contour, dans le repere local : [milieu x, milieu z, longueur, orientation vers l'exterieur]
  cotes(p=this.poly){const L=[],n=p.length/2;let s=0;for(let i=0;i<n;i++){const j=(i+1)%n;s+=p[i*2]*p[j*2+1]-p[j*2]*p[i*2+1]}
    for(let i=0;i<n;i++){const j=(i+1)%n,[ax,az]=this.uv(p[i*2]-this.x,p[i*2+1]-this.z),[bx,bz]=this.uv(p[j*2]-this.x,p[j*2+1]-this.z),l=Math.hypot(bx-ax,bz-az),k=s>0?1:-1;L.push({x:(ax+bx)/2,z:(az+bz)/2,l,r:Math.atan2((bz-az)/l*k,-(bx-ax)/l*k),i})}return L}
  // dalle qui suit le contour
  dalle(y,h,col,code,k=1,K=this.K){const s=new THREE.Shape();const q=[];for(let i=0;i<this.poly.length;i+=2){const[u,v]=this.uv(this.poly[i]-this.x,this.poly[i+1]-this.z);q.push(V(u*k,-v*k))}s.setFromPoints(q);const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-P2);return this.put(K,g,col,T(0,y,0),code)}
}
const murs=[],textes=[],lampes=[];let sols=null;
// arcade : panneau perce de n arches. type 'plein' (cintre) ou 'ogive'. bas : hauteur du seuil
function arcade(w,h,n,{t=.4,type='plein',o=.72,haut=.5,bas=0,fl=1}={}){const s=new THREE.Shape([V(-w/2,0),V(w/2,0),V(w/2,h),V(-w/2,h)]),b=w/n,r=b*o/2;
  for(let i=0;i<n;i++){const c=-w/2+b*(i+.5),q=new THREE.Path(),R=type==='plein'?r*fl:r*1.35*fl,y=Math.max(bas+.3,h-haut-R);q.moveTo(c-r,bas+.01);q.lineTo(c+r,bas+.01);q.lineTo(c+r,y);
    if(type==='plein')q.absellipse(c,y,r,R,0,Math.PI,false,0);else{q.quadraticCurveTo(c+r*.96,y+R*.62,c,y+R);q.quadraticCurveTo(c-r*.96,y+R*.62,c-r,y)}
    q.lineTo(c-r,bas+.01);s.holes.push(q)}
  const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:type==='plein'?9:4});g.translate(0,0,-t);return g}
// panneau plein a une seule forme (fenetre en ogive, hexagone...)
function forme(pts,t){const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(a=>V(...a))),{depth:t,bevelEnabled:false});return g}
const ogive=(w,h,t=.06)=>{const r=w/2,s=new THREE.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r*1.35);s.quadraticCurveTo(r*.96,h-r*.5,0,h);s.quadraticCurveTo(-r*.96,h-r*.5,-r,h-r*1.35);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:4})};
const cintre=(w,h,t=.06)=>{const r=w/2,s=new THREE.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,Math.PI,false);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:8})};
// balustrade le long d'un cote
function balustrade(L,c,y,col,h=.85,pas=.34){const M=(x,yy)=>T(c.x,0,c.z,c.r).multiply(T(x,yy,-.18));L.a(Bx(c.l,.1,.2),col,M(0,y+h),0).a(Bx(c.l,.1,.2),col,M(0,y+.06),0);const n=Math.max(1,Math.round(c.l/pas));for(let i=0;i<n;i++)L.b(Cy(.055,.085,h-.12,5,true),col,M(-c.l/2+(i+.5)*c.l/n,y+h/2),0)}
// creneaux : 'rond' (dentelle de l'ancienne mosquee), 'pointe', 'carre'
function creneaux(L,c,y,col,type,pas,k=1){const n=Math.max(2,Math.round(c.l/pas));for(let i=0;i<n;i++){const m=T(c.x,0,c.z,c.r).multiply(T(-c.l/2+(i+.5)*c.l/n,y,-.16));
  if(type==='rond'){L.b(new THREE.TorusGeometry(.2*k,.065*k,4,9),col,m.multiply(T(0,.24*k,0)),0)}
  else if(type==='pointe')L.b(forme([[-.32*k,0],[.32*k,0],[.32*k,.3*k],[0,.72*k],[-.32*k,.3*k]],.2),col,m,0);
  else L.b(Bx(pas*.5,.5*k,.24),col,m.multiply(T(0,.25*k,0)),0)}}
function escalier(L,w,x,z,h,col,code=6,pas=.17,pr=.32){const n=Math.max(1,Math.round(h/pas));for(let i=0;i<n;i++)L.box(w+(0),h*(n-i)/n+1.2,pr+.02,x,-1.2-0,z+pr*(i+.5),col,code);return n*pr}
function texte(L,t,w,h,x,y,z,{ry=0,fg='#1b1b1b',bg=null,ar=false}={}){textes.push({t:[].concat(t),w,h,fg,bg,m:L.B.clone().multiply(T(x,y,z,ry))})}
function murPlein(L,c,y,h,col,ep=.3,code=0){L.a(Bx(c.l+.02,h,ep),col,T(c.x,0,c.z,c.r).multiply(T(0,y+h/2,-ep/2)),code)}

// ---------- 1. Ancienne Mosquee du Vendredi : facade courbe a deux etages d'arcades, minaret carre a dome vert
function ancienne(){const L=new Lieu(MOSQ,Math.PI-.12),fh=3.95,cs=L.cotes();L.y=Math.max(ground(1,-9),ground(-12,-5))+.35;L.B=T(L.x,L.y,L.z,L.f);
  L.dalle(-3.5,4.45,BL,0,1.004);L.dalle(fh+.55,.35,BL,0,1.012);L.dalle(fh*2+.75,.3,BL,0,1.016);L.dalle(fh*2+1.05,.05,'#d9d5c8',6,.985);
  L.dalle(.9,fh*2,'#efe6cf',7,.76); // le coeur de la mosquee, eclaire le soir
  for(const c of cs){const M=T(c.x,0,c.z,c.r),mer=c.i<7;
    for(let f=0;f<2;f++){const y=.95+f*fh,h=fh-.12;
      if(mer){const n=Math.max(2,Math.round(c.l/2.3));L.a(arcade(c.l+.12,h,n,{t:.42,o:.74,haut:.62}),BL,M.clone().multiply(T(0,y,0)),0);balustrade(L,c,y,BL,.82)}
      else{murPlein(L,c,y,h,'#ebe6d9');for(let u=-c.l/2+2;u<c.l/2-1;u+=3.1)L.b(cintre(1,1.9),'#2c3a3a',M.clone().multiply(T(u,y+.9,.0)),2)}}
    L.a(Bx(c.l+.1,.42,.3),BL,M.clone().multiply(T(0,fh*2+1.25,-.15)),0);creneaux(L,c,fh*2+1.45,BL,'rond',.46)}
  // portes sombres au fond de la galerie
  for(const c of cs)if(c.i<7)for(let f=0;f<2;f++){const n=Math.max(1,Math.round(c.l/3.4));for(let i=0;i<n;i++)L.b(cintre(1.15,2.6),f?'#5b4028':'#3f5a4c',T(c.x*.765,0,c.z*.765,c.r).multiply(T((-c.l/2+(i+.5)*c.l/n)*.75,.95+f*fh,.02)),8)}
  const[mx,mz]=L.uv(-6.2-L.x,-3.4-L.z),top=fh*2+1.05,w=3.5;
  L.box(w,8.2,w,mx,top,mz,BL,0);for(const e of[2.3,5.6,7.9])L.box(w+.35,.2,w+.35,mx,top+e,mz,BL,0);
  for(let s=0;s<4;s++){const M=T(mx,0,mz,s*P2);for(const[y,h]of[[.35,1.75],[2.9,2.4],[6,1.6]])for(const u of[-.72,.72]){L.a(cintre(.72,h,.05),'#39433f',M.clone().multiply(T(u,top+y,w/2-.02)),7);L.b(new THREE.TorusGeometry(.4,.06,4,8,Math.PI),BL,M.clone().multiply(T(u,top+y+h-.36,w/2+.03)),0)}}
  L.box(w+.5,.75,w+.5,mx,top+8.1,mz,VERT,8);for(let s=0;s<4;s++)creneaux(L,{x:mx+Math.sin(s*P2)*(w/2+.25),z:mz+Math.cos(s*P2)*(w/2+.25),l:w+.5,r:s*P2},top+8.8,VERT,'pointe',.62,.8);
  for(const a of[-1,1])for(const b of[-1,1])L.a(new THREE.ConeGeometry(.24,1.5,6),VERT,T(mx+a*(w/2),top+9.6,mz+b*(w/2)),8);
  L.a(Cy(1.25,1.35,.7,10),BL,T(mx,top+9,mz),0);const q=[];for(let i=0;i<=9;i++){const t=i/9;q.push(V(1.3*Math.cos(t*P2)*(1+.12*Math.sin(t*Math.PI)),t*2.5+(t>.85?(t-.85)*2:0)))}L.a(new THREE.LatheGeometry(q,14),VERT,T(mx,top+9.3,mz),8);L.a(Cy(.05,.05,1.1,5),'#d8b64a',T(mx,top+12.5,mz),8);
  // perron cote place
  const e=cs[6],M=T(e.x,0,e.z,e.r);for(let i=0;i<5;i++)L.a(Bx(3.6,.9-i*.18+2,.34),'#dcd6c8',M.clone().multiply(T(-1,(.9-i*.18)/2-1,.17+i*.32)),6);
  murs.push(MOSQ);for(const[x,z]of[[-15,-12],[2,-14],[17,-6]])lampes.push([x,L.y+4.2,z]);return Object.assign(L,{k:20})}

// ---------- 2. Nouvelle Mosquee du Vendredi (1998) : basse, longues ogives turquoise, dome dore, deux minarets
function grande(){const L=new Lieu(GRANDE,Math.PI),cs=L.cotes(),h=5.3;
  L.dalle(-3,3.15,'#e4dfd2',6,1.012);L.dalle(h,.35,BL,0,1.004);L.dalle(h+.34,.04,'#bdb8ac',6,.98);L.dalle(.15,h-.2,'#f3efe2',7,.86);
  for(const c of cs){const M=T(c.x,0,c.z,c.r),n=Math.max(1,Math.round(c.l/3.7)),av=c.i===9;
    if(av){L.a(arcade(c.l,h,3,{t:.5,type:'ogive',o:.86,haut:.35,fl:.8}),BL,M.clone().multiply(T(0,.1,0)),0);L.a(arcade(c.l,h-.05,3,{t:.5,type:'ogive',o:.8,haut:.55,fl:.8}),TURQ,M.clone().multiply(T(0,.1,-.5)),0)}
    else{L.a(arcade(c.l,h,n,{t:.4,type:'ogive',o:.78,haut:.4}),BL,M.clone().multiply(T(0,.1,0)),0);L.a(arcade(c.l,h-.05,n,{t:.4,type:'ogive',o:.71,haut:.62}),TURQ,M.clone().multiply(T(0,.1,-.4)),0);balustrade(L,c,.15,BL,.8,.4)}
    L.a(Bx(c.l,.5,.3),BL,M.clone().multiply(T(0,h+.6,-.15)),0);creneaux(L,c,h+.85,BL,'carre',1.7);
    for(let i=0;i<n;i++)L.b(ogive(1.5,3.1),'#43615c',T(c.x*.865,0,c.z*.865,c.r).multiply(T((-c.l/2+(i+.5)*c.l/n)*.86,.15,.02)),2)}
  const e=cs[9];for(let i=0;i<4;i++)L.a(Bx(9,2+(.6-i*.15),.36),'#dcd6c8',T(e.x,0,e.z,e.r).multiply(T(0,(.15-i*.15)-(2+(.6-i*.15))/2,.2+i*.34)),6);
  const[dx,dz]=L.uv(-82.3-L.x,253-L.z);L.a(Cy(4.5,4.6,1.1,20),BL,T(dx,h+.9,dz),0);L.dome(4.35,dx,h+1.4,dz,'#dcc47a',.86,8);for(let i=0;i<12;i++)L.b(new THREE.TorusGeometry(4.38,.07,4,10,P2).scale(1,.86,1),'#f4ecd0',T(dx,h+1.4,dz,i*Math.PI/6),0);L.a(Cy(.07,.07,1.6,5),'#d8b64a',T(dx,h+5.9,dz),8);
  for(const[x,z]of[[-101.6,288.5],[-65.6,289]]){const[a,b]=L.uv(x-L.x,z-L.z);L.box(2.8,h+1.6,2.8,a,0,b,BL,0);L.a(Cy(.95,1.15,6.4,10),BL,T(a,h+4.6,b),0);L.a(Cy(1.75,1,.7,10),BL,T(a,h+7.9,b),0);L.a(Cy(1.72,1.72,.7,10,true),BL,T(a,h+8.5,b),0);L.a(Cy(.75,.75,2.1,10),BL,T(a,h+9.2,b),0);for(let i=0;i<5;i++)L.b(ogive(.5,1.4),'#4a6a64',T(a,h+8.5,b,i*Math.PI*.4).multiply(T(0,0,.72)),7);L.a(Cy(1.05,.8,.35,10),BL,T(a,h+10.4,b),0);L.a(new THREE.SphereGeometry(.95,12,9).scale(1,1.55,1),'#f3ead0',T(a,h+11.8,b),0);L.a(Cy(.05,.05,1.1,5),'#d8b64a',T(a,h+13.6,b),8)}
  murs.push(GRANDE);for(const[x,z]of[[-78,226],[-110,268],[-50,268]])lampes.push([x,L.y+4.5,z]);return Object.assign(L,{k:21})}

// ---------- 3. Petite mosquee de la place Badjanani
function badjanani(){const L=new Lieu(BADJ,Math.PI-.1),cs=L.cotes(),h=4.4;L.dalle(-2.5,3.05,'#e6e0d2',0,1.004);L.dalle(h+.5,.3,BL,0,1.03);L.dalle(.55,h-.05,'#f1ecdd',7,.72);
  for(const c of cs){const M=T(c.x,0,c.z,c.r),av=c.i===3;if(av){L.a(arcade(c.l+.2,h,4,{t:.4,type:'ogive',o:.8,haut:.45}),BL,M.clone().multiply(T(0,.55,.1)),0);balustrade(L,c,.55,'#efe6c9',.85);for(let i=0;i<=4;i++)L.b(Cy(.2,.24,.3,8),'#d9b765',M.clone().multiply(T(-c.l/2+i*c.l/4,2.75,.1)),8);L.b(ogive(1.5,2.4),'#7a4a34',M.clone().multiply(T(c.l/8,2.9,-.2)),8)}
    else{murPlein(L,c,.55,h,'#ece6d6');for(let u=-c.l/2+1.6;u<c.l/2-1;u+=2.6)L.b(ogive(.9,2),'#33423f',M.clone().multiply(T(u,1.4,0)),2)}
    creneaux(L,c,h+.78,BL,'pointe',.55,.55)}
  L.a(Cy(1.1,1.2,1.6,8),BL,T(1.5,h+1.5,1.5),0);L.dome(1.25,1.5,h+2.3,1.5,BL,1.1);murs.push(BADJ);
  return L}

// ---------- 4. Salmata Hamissi : grands murs patines, creneaux turquoise, haut minaret carre
function salmata(){const L=new Lieu(SALM,-P2-.18),cs=L.cotes(),h=6.4;const y0=L.lo-L.y;L.dalle(y0-1.5,-y0+1.55,'#cfc8b8',0,1);L.dalle(h,.3,BL,0,1.006);L.dalle(.05,h-.05,'#e9e3d3',7,.7);
  for(const c of cs){const M=T(c.x,0,c.z,c.r),ro=c.i===1;if(ro){L.a(arcade(c.l,3.3,6,{t:.4,type:'ogive',o:.76,haut:.4}),BL,M.clone().multiply(T(0,h-3.3,0)),0);murPlein(L,c,0,h-3.3,'#e7e2d4');balustrade(L,c,h-3.3,TURQ,.8,.4)}
    else{murPlein(L,c,0,h,'#e2dccd');for(let u=-c.l/2+1.8;u<c.l/2-1.2;u+=3.4)L.b(Bx(.85,1.7,.08),'#2e3734',M.clone().multiply(T(u,3.4,.01)),2)}
    L.a(Bx(c.l,.55,.32),TURQ,M.clone().multiply(T(0,h+.5,-.16)),0);creneaux(L,c,h+.75,TURQ,'pointe',.85,.95)}
  const[mx,mz]=L.uv(44.6-L.x,-161-L.z),w=3.1;L.box(w,16.5+1,w,mx,-1,mz,'#e4dfd1',0);for(const e of[4.2,8.1,12,15.6])L.box(w+.28,.2,w+.28,mx,e,mz,'#d3cdbd',0);
  for(let s=0;s<4;s++){const M=T(mx,0,mz,s*P2);for(const y of[5.4,9.3,13.1])L.a(cintre(.75,1.6,.05),'#2b322f',M.clone().multiply(T(0,y,w/2-.02)),7);const c={x:mx+Math.sin(s*P2)*(w/2+.2),z:mz+Math.cos(s*P2)*(w/2+.2),l:w+.4,r:s*P2};L.a(Bx(c.l,.7,.25),BL,T(c.x,0,c.z,c.r).multiply(T(0,16.7,-.12)),0);creneaux(L,c,17,TURQ,'pointe',.6,.8)}
  for(let i=0;i<8;i++)L.b(Cy(.09,.09,1.7,5),BL,T(mx+Math.sin(i*Math.PI/4)*.85,17.3,mz+Math.cos(i*Math.PI/4)*.85),0);L.a(Cy(1.15,1.15,.2,10),BL,T(mx,18.2,mz),0);L.dome(1.05,mx,18.3,mz,'#d9ddd6',.8);L.a(Cy(.05,.05,.9,5),'#d8b64a',T(mx,19.5,mz),8);
  murs.push(SALM);lampes.push([38,L.y+5,-152]);return L}

// ---------- 5. La banque de la place de France : loggias blanches, portes vertes, tour a coupole
function banqueFrance(){const L=new Lieu(BIC,P2-.24),w=L.w,d=L.d,F=d/2;const lo=L.lo-L.y-1.2;
  L.box(w,-lo,d,0,lo,0,'#d9d4c7',0);
  const xc=w*.06,wc=w*.56,hc=8.6;L.box(wc,hc,d-2.2,xc,0,-1.1,'#f0ece1',0);
  // corps central : 14 petites arches en haut, grandes portes vertes en bas
  L.a(arcade(wc,3,14,{t:.45,o:.68,haut:.5,bas:.55}),BL,T(xc,hc-3,F-.05),0);L.box(wc,3,.2,xc,hc-3,F-1.6,'#cfd6cc',7);L.a(Bx(wc,hc-3,.45),BL,T(xc,(hc-3)/2,F-.28),0);L.box(wc+.3,.35,1.8,xc,hc,F-.9,BL,0);L.box(wc+.3,.18,.3,xc,hc-3.1,F+.02,BL,0);
  for(const u of[-3.6,0,3.6])L.a(cintre(2.3,3.9,.08),VERT,T(xc+u,.05,F-.05),8);for(const u of[-7,7])L.b(cintre(1.3,2.6,.08),'#2b4a40',T(xc+u,1,F-.05),2);
  texte(L,'BANQUE',4.2,.62,xc,hc-3.65,F+.04,{fg:'#25302c'});
  creneaux(L,{x:xc,z:F,l:wc,r:0},hc+.3,BL,'rond',.62);
  // aile gauche en avant : trois arches sur deux etages, puis aile basse
  const xg=xc-wc/2-w*.1,wg=w*.2;L.box(wg,9.4,d-1.2,xg,0,-.7,'#f0ece1',0);for(const y of[.1,4.7]){L.a(arcade(wg,4.3,3,{t:.5,o:.72,haut:.6,bas:.1}),BL,T(xg,y,F+.6),0);L.box(wg,4.2,.15,xg,y,F-.6,'#c7d0c6',7);balustrade(L,{x:xg,z:F+.6,l:wg,r:0},y+.1,BL,.75,.3)}L.box(wg+.5,.4,d,xg,9.3,0,BL,0);creneaux(L,{x:xg,z:F+.6,l:wg,r:0},9.65,BL,'rond',.62);
  const xb=-w/2+w*.07,wb=w*.16;L.box(wb,7.2,d-4,xb,0,-1.6,'#ece8dc',0);for(const y of[.7,4.1])for(const u of[-1.4,1.4])L.b(cintre(1.35,2.4,.08),'#2f6b52',T(xb+u,y,F-3.6),8);
  // tour
  const xt=w/2-2.9;L.box(4.6,13.2,4.8,xt,0,F-2.2,BL,0);for(const y of[3,6.9,10.4]){L.b(cintre(1,2.1,.08),'#3a4f49',T(xt,y,F+.2),2);L.b(cintre(1,2.1,.08),'#3a4f49',T(xt+2.32,y,F-2.2,P2),2);L.box(5,.22,5.2,xt,y-.5,F-2.2,BL,0)}
  L.box(5.1,.4,5.3,xt,13.2,F-2.2,BL,0);for(let s=0;s<4;s++)creneaux(L,{x:xt+Math.sin(s*P2)*2.5,z:F-2.2+Math.cos(s*P2)*2.6,l:5,r:s*P2},13.6,BL,'pointe',.7,.8);L.dome(1.7,xt,13.6,F-2.2,BL,.9);
  escalier(L,wc,xc,F,.75,'#d2cdc0');L.box(w-1,.3,d-2,0,hc+.1,-1,'#7c9a86',3);
  murs.push(BIC);L.bloc(xc-wc/2,F-1,xc+wc/2,F+1.4);lampes.push([...L.monde(0,F+7),0].reduce((a,v,i)=>i===2?[a[0],L.y+5,a[1]]:[...a,v],[]));return L}

// ---------- 6. Banque centrale : grand portique blanc a arches, bandes jaunes et vitres bleues, socle de lave
function banqueCentrale(){const L=new Lieu(BCC,-P2+.1),w=L.w,H=10.6,cs=L.cotes(),lo=L.lo-L.y-1.5;
  L.dalle(lo,-lo+.1,'#4b4744',1,1);L.dalle(.1,H-.3,'#e9b95c',0,.93);L.dalle(H-.2,.5,BL,0,1.02);
  for(const c of cs){if(c.l<2.2)continue;const M=T(c.x,0,c.z,c.r),n=Math.max(1,Math.round(c.l/3.1));L.a(arcade(c.l+.1,H-.2,n,{t:.4,o:.82,haut:.55}),BL,M.clone().multiply(T(0,.1,0)),0);
    for(const y of[1.3,4.7])L.a(Bx(c.l*.93,1.75,.1),'#416a86',T(c.x*.95,0,c.z*.95,c.r).multiply(T(0,y+.9,0)),2);L.a(Bx(c.l*.93,2.2,.1),'#e6e1d3',T(c.x*.95,0,c.z*.95,c.r).multiply(T(0,8.6,.02)),0)}
  const[u,v]=[0,L.d/2-1.5];L.box(9,.35,5,u,3.6,v+2,BL,0);for(const a of[-4,-1.4,1.4,4])L.box(.5,3.6,.5,u+a,0,v+4.1,BL,0);L.box(9.2,.8,.25,u,3.9,v+4.5,BL,0);texte(L,'BANQUE CENTRALE DES COMORES',8,.5,u,4.3,v+4.64,{fg:'#22423a'});
  escalier(L,9,u,v+4.3,Math.max(.6,-L.g(u,v+6)),'#dcd8cc');murs.push(BCC);L.bloc(u-4.5,v,u+4.5,v+5);return L}

// ---------- 7. Palais de justice : grand escalier exterieur, auvent, lames brun rouge
function justice(){const L=new Lieu(JUST,Math.PI+.15,{}),w=L.w,d=L.d,F=d/2,h=3.4,lo=L.lo-L.y-1;
  L.box(w,-lo+h,d,0,lo,0,'#ece8de',0);L.box(w-1.4,3.5,d-3.6,0,h,-1.1,'#d8d2c4',0);L.box(w+1,.55,d+1,0,h+3.6,0,'#e6e2d6',6);L.box(w+1.3,.18,d+1.3,0,h+4.15,0,'#8f8b82',6);
  for(let u=-w*.12;u<w/2-.6;u+=.42)L.b(Bx(.12,3.3,.55),'#6b2f28',T(u,h+1.7,F-2.7,.5),8);L.box(w*.62,3.3,.1,w*.19,h,F-3.05,'#3a2320',2);L.box(.35,3.5,d-3,-w/2+.35,h,-1,'#8a3a30',0);
  const xe=-w*.27;L.box(w,.25,2.6,0,h-.2,F-1.2,'#d9d4c8',6);for(const y of[.5,.95])L.box(w*.62,.09,.08,w*.19,h+y,F-.05,'#9c4a3e',8);for(let u=-w*.1;u<w/2;u+=1.6)L.b(Bx(.08,1,.08),'#9c4a3e',T(u,h+.5,F-.05),8);
  L.box(5.4,.4,4.6,xe,h+3.2,F+1.2,BL,0);for(const a of[-2.3,2.3])L.box(.35,3.2,.35,xe+a,h,F+.2,BL,0);texte(L,['دار القضاء بموروني','PALAIS DE JUSTICE'],4.8,1.15,xe,h+4.25,F+3.5,{fg:'#1c4a37',bg:'#f4f2ea'});
  const H=h-L.g(xe,F+5),n=Math.round(H/.18);for(let i=0;i<n;i++)L.box(4.6,.22,.36,xe,h-.2-i*H/n,F+.3+i*.33,'#cfcabd',6);for(const a of[-2.45,2.45]){const l=Math.hypot(n*.33,H);L.a(Bx(.3,.75,l),BL,T(xe+a,h-H/2+.1,F+.3+n*.165,0,Math.atan2(H,n*.33)),0)}
  for(let u=-w*.05;u<w/2-1;u+=2.7)L.b(Bx(1.3,.9,.08),'#2c3638',T(u,1.9,F+.01),2);
  L.a(Cy(.05,.05,5,5),'#c9c9c4',T(xe+3,h+6.6,F),8);drapeau(L,xe+3,h+8.5,F,1.9);
  murs.push(JUST);L.bloc(xe-2.4,F-.5,xe+2.4,F+.3+n*.33);return L}

// ---------- 8. Musee : maison coloniale, galerie a colonnes a l'etage, grand toit debordant
function musee(){const L=new Lieu(MUSEE,-P2+.46),w=L.w,d=L.d,F=d/2,h=3.7,lo=L.lo-L.y-1;L.box(w,-lo+h,d,0,lo,0,'#eae6da',0);L.box(w-4.4,3.3,d-4.6,0,h,0,'#efe9da',7);L.box(w+.3,.25,d+.3,0,h-.05,0,'#dcd7ca',0);
  for(const[r,l,o]of[[0,w,F],[Math.PI,w,F],[P2,d,w/2],[-P2,d,w/2]]){const M=T(0,0,0,r),c={x:Math.sin(r)*o,z:Math.cos(r)*o,l,r};balustrade(L,c,h+.2,BL,.85,.3);for(let u=-l/2+.25;u<=l/2;u+=(l-.5)/Math.round(l/3.1)){L.a(Cy(.13,.16,2.6,7),BL,M.clone().multiply(T(u,h+2.1,o-.25)),0)}
    for(let u=-l/2+2.6;u<l/2-1.5;u+=3.6){L.b(Bx(1.1,1.5,.08),'#333f42',M.clone().multiply(T(u,1.9,o)),2);L.b(Bx(1.1,.07,.12),BL,M.clone().multiply(T(u,1.9,o)),0);if(l>20)L.b(Bx(1.1,2.3,.08),'#6a4a30',M.clone().multiply(T(u,h+1.3,o-2.28)),8)}}
  // toit a quatre pentes, sombre
  const g=new THREE.BufferGeometry(),a=w/2+1.1,b=F+1.1,y=h+3.35,t=y+2.7,r=w/2-F;const p=[[-a,y,b],[a,y,b],[a,y,-b],[-a,y,-b],[-r,t,0],[r,t,0]],f=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4]];g.setAttribute('position',new THREE.Float32BufferAttribute(f.flat().flatMap(i=>p[i]),3));g.computeVertexNormals();L.a(g,'#8f8a80',T(0,0,0),3);L.box(w+2.2,.12,d+2.2,0,y-.12,0,'#5a5148',8);
  texte(L,'MUSÉE NATIONAL DES COMORES',6.5,.55,0,3.05,F+.05,{fg:'#26322f',bg:'#f1eee3'});murs.push(MUSEE);return L}

// ---------- 9. Palais du Peuple : longue facade beige, quatorze grandes baies bleues
function palaisPeuple(){const L=new Lieu(PPL,-P2+.13),w=L.w,d=L.d,F=d/2,lo=L.lo-L.y-1.5,H=11.2,be='#cbbfa8';
  L.box(w,-lo+.1,d,0,lo,0,'#a9a294',6);L.box(w,H,15,0,0,F-8.6,be,6);for(const x of[-w/2+9,0,w/2-9])L.box(x?18:22,H-2.4,d-15,x,0,-7.5,be,6);L.box(w-16,H-3.4,9,0,0,-F+4.5,be,6);L.box(w+1.2,.7,17,0,H,F-8.2,'#dcd2bd',6);
  // etage : baies hautes a pans coupes
  const n=16,p=w/n;for(let i=0;i<n;i++){const x=-w/2+(i+.5)*p,b=p*.33;L.a(forme([[-b,.5],[-b*.72,0],[b*.72,0],[b,.5],[b,4.6],[b*.72,5.2],[-b*.72,5.2],[-b,4.6]],.12),'#44648f',T(x,5,F-1.1),2);for(const s of[-1,1])L.box(.42,6.5,1,x+s*p*.41,4.4,F-.75,'#ddd3bf',6);L.b(Bx(b*2,.09,.1),'#e7e0cf',T(x,7.4,F-.98),0);L.b(Bx(.09,5.1,.1),'#e7e0cf',T(x,7.6,F-.98),0)}
  L.box(w,.55,1.6,0,4,F-.6,'#ddd3bf',6);for(let i=0;i<=n;i++)L.box(.6,4.1,.6,-w/2+.3+i*(w-.6)/n,0,F-.7,'#d3c8b2',6);L.box(w-1,3.6,.12,0,.1,F-1.05,'#33505a',2);
  for(let i=0;i<7;i++)L.box(w*.62,1.5+(-.15*i)+1.5,.42,0,-3,F+.2+i*.4,'#b9b2a4',6);
  texte(L,['قصر الشعب','PALAIS DU PEUPLE'],13,2,0,H+1.5,F+.5,{fg:'#17553c',bg:'#eee7d6'});
  for(const x of[-9,0,9]){const y=L.g(x,F+9);L.a(Cy(.06,.09,11,6),'#d4d6d6',T(x,y+5.5,F+9),8);drapeau(L,x,y+9.9,F+9,2.6)}
  murs.push(PPL);L.bloc(-w*.31,F-.5,w*.31,F+2.8);for(const x of[-30,0,30]){const[a,b]=L.monde(x,F+8);lampes.push([a,L.y+6,b])}return L}

// ---------- 10. Hopital El Maarouf : blocs de verre bleu, panneaux de couleur, toit rouge en vague
function hopital(){const L=new Lieu(HOP,.32),w=L.w,d=L.d,F=d/2,lo=L.lo-L.y-1.5,H=24;
  L.box(w,-lo+.05,d,0,lo,0,'#8f8d88',6);const by=6;
  for(const[x,bw,z,bd]of[[-w*.33,w*.27,2,d*.72],[w*.33,w*.27,2,d*.72],[0,w*.3,-6,d*.5]]){L.box(bw,H,bd,x,0,z,'#3f6d96',2);for(let y=0;y<7;y++)L.box(bw+.5,.32,bd+.5,x,y*4,z,'#cfd6dc',6);
    if(x)for(const s of[-1,1]){const c=s===Math.sign(x),e=c?bw*.34:bw*.16;L.box(e,H,.5,x+s*(bw/2-e/2),0,z+bd/2+.35,'#ffffff',5);if(c)L.box(.5,H,bd*.6,x+s*(bw/2+.3),0,z+bd*.2,'#ffffff',5)}}
  L.box(w*.36,5,d*.62,0,0,-1,'#b9c2c8',6);
  // toit : une vague rouge dessous, claire dessus
  const s=new THREE.Shape(),N=30,fy=t=>Math.sin(t*Math.PI*2.35+.5)*2.3;for(let i=0;i<=N;i++)i?s.lineTo((i/N-.5)*(w+7),fy(i/N)):s.moveTo(-(w+7)/2,fy(0));for(let i=N;i>=0;i--)s.lineTo((i/N-.5)*(w+7),fy(i/N)+.75);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:d*.86,bevelEnabled:false});L.a(g,'#c8431f',T(0,H+2.4,-d*.4),8);
  const s2=new THREE.Shape();for(let i=0;i<=N;i++)i?s2.lineTo((i/N-.5)*(w+7.6),fy(i/N)+.76):s2.moveTo(-(w+7.6)/2,fy(0)+.76);for(let i=N;i>=0;i--)s2.lineTo((i/N-.5)*(w+7.6),fy(i/N)+1.25);s2.closePath();L.a(new THREE.ExtrudeGeometry(s2,{depth:d*.88,bevelEnabled:false}),'#d9dcdc',T(0,H+2.4,-d*.41),6);
  for(const x of[-w*.44,-w*.22,w*.22,w*.44])for(const z of[-8,F*.62])L.box(.7,3.2,.7,x,H-.2,z,'#d0d4d6',6);
  // auvent des urgences sur ses poteaux en V
  const xu=-w*.33;L.box(w*.3,1.5,13,xu,by,F-2,'#dfe3e5',6);L.box(w*.3,.12,13,xu,by-.13,F-2,'#7d8a92',8);for(const a of[-9,9])for(const q of[-1,1])L.a(Cy(.32,.42,by+.8,8),'#c9ced1',T(xu+a+q*1.5,by/2,F+2.4,0,0,-q*.42),6);texte(L,'URGENCES',10,1.2,xu,by+.75,F+4.56,{fg:'#f4f8fb',bg:'#2a4f86'});
  texte(L,'HÔPITAL EL MAAROUF',17,1.5,w*.0,6.2,F*.55,{fg:'#ffffff',bg:'#23508c'});
  murs.push(HOP);return L}

// ---------- 11. Grand marche couvert de Volo-Volo : dalle de beton a caissons sur poteaux. On peut y rouler
function volo(){const L=new Lieu(VOLO,-.32,{y:0}),r=rng(31),w=L.w-20,x0=-L.w/2+1,d=L.d-1,nx=12,nz=11,cx=w/nx,cz=d/nz,G=(u,v)=>ground(...L.monde(u,v)),haut=[];
  // quatre plateaux qui suivent la pente
  for(let i=0;i<nx;i+=3){let h=-1e9;for(let a=0;a<=3;a++)for(let b=0;b<=6;b++)h=Math.max(h,G(x0+(i+a)*cx,-d/2+b*d/6));haut.push(h+4.7)}
  const toit=i=>haut[clamp(i/3|0,0,3)],be='#b3aea3';
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=x0+(i+.5)*cx,z=-d/2+(j+.5)*cz,ouvert=i>2&&i<7&&j>4&&j<9;if(ouvert||r()<.05)continue;L.box(cx-.4,.14,cz-.4,x,toit(i)+.46,z,r()<.2?'#96928a':be,6)}
  for(let i=0;i<=nx;i++){const y=Math.max(toit(i),toit(Math.max(0,i-1)));L.box(.42,.8,d,x0+i*cx,toit(Math.min(nx-1,i)),0,'#a29d92',6);if(i%3===0&&i)L.box(.4,Math.abs(toit(Math.min(nx-1,i))-toit(i-1))+.8,d,x0+i*cx,Math.min(toit(Math.min(nx-1,i)),toit(i-1)),0,'#a29d92',6)}
  for(let j=0;j<=nz;j++)for(let t=0;t<4;t++)L.box(cx*3,.8,.42,x0+(t*3+1.5)*cx,haut[t],-d/2+j*cz,'#a29d92',6);
  for(let i=0;i<=nx;i+=2)for(let j=0;j<=nz;j+=2){const x=x0+i*cx,z=-d/2+j*cz,y=G(x,z),h=toit(Math.min(nx-1,i));L.a(Cy(.3,.34,h-y+.8,10),'#c9c4b8',T(x,(h+y-.8)/2,z),0);L.bloc(x-.3,z-.3,x+.3,z+.3)}
  // comptoirs carreles
  for(let i=1;i<nx;i+=2)for(let j=1;j<nz;j+=2){if(r()<.25||i>2&&i<7&&j>4&&j<9)continue;const x=x0+(i+.0)*cx+cx,z=-d/2+j*cz+cz*.5,y=G(x,z);L.box(3.6,1.25,1.15,x,y-.4,z,'#d9d6cc',0);L.box(3.8,.09,1.35,x,y+.85,z,'#eceae2',8);for(let k=0;k<9;k++){const c=['#d8432f','#e79a2b','#f0cf3a','#6da23a','#8a4a2a','#c7b98a','#3f7d3a'][r()*7|0];L.b(new THREE.IcosahedronGeometry(.13+r()*.09,0),c,T(x-1.6+k*.4,y+1.02,z+(r()-.5)*.7),0)}L.bloc(x-1.8,z-.6,x+1.8,z+.6)}
  // les boutiques a l'est : deux etages, galerie et toit de tole blanche
  const xb=L.w/2-9.2,wb=17,yb=Math.max(G(xb,-d/2),G(xb,d/2),G(xb+8,0))+.2,lo=Math.min(G(xb-8,-d/2),G(xb-8,d/2))-1;L.box(wb-3,yb-lo+7,d-2,xb-1.4,lo,0,'#ece6d6',0);L.box(wb,.3,d-1,xb,yb+3.3,0,'#e6e0d0',0);
  const c={x:xb+wb/2,z:0,l:d-1,r:P2},A=L.B;balustrade(L,c,yb+3.6,'#f0ebdd',.9,.36);for(let z=-d/2+1;z<d/2;z+=3.7){L.box(.35,yb-lo+3.4,.35,xb+wb/2-.3,lo,z,'#ece6d6',0);L.box(.3,3,.3,xb+wb/2-.3,yb+3.6,z,'#ece6d6',0);L.b(Bx(.1,2.6,2.6),z%2>0?'#8f3a30':'#3f6f86',T(xb+wb/2-2.88,yb+1.35,z+1.8),8);L.b(Bx(.1,1.9,1.3),'#5b4632',T(xb+wb/2-2.88,yb+4.7,z+1.8),8)}
  L.a(Bx(wb+1.4,.12,d+.6),'#dfe1df',T(xb,yb+7.1,0,0,0,-.05),3);texte(L,'MARCHÉ VOLO-VOLO',9,1,xb+wb/2+.02,yb+3.05,0,{ry:P2,fg:'#fff6de',bg:'#1f6a4d'});
  L.bloc(xb-wb/2+.1,-d/2+1,xb+wb/2-2.8,d/2-1);
  const p=[];for(const[u,v]of[[x0,-d/2],[x0+w,-d/2],[x0+w,d/2],[x0,d/2]])p.push(...L.monde(u,v));sol(p,'#a8a398',C.beton,.1);L.halle=p;for(const u of[.25,.75])for(const v of[-.25,.25]){const[a,b]=L.monde(x0+w*u,d*v);lampes.push([a,toit(u*12)-.35,b])}
  return L}

// ---------- 12. Ruines du palais de Kavhiridjewo (Iconi, XVIe siecle) : lave noire, porte a pignon, double escalier
function kavhiridjewo(){const L=new Lieu([-2087,4381,-2062,4371.5,-2058,4384,-2083,4392],.36),w=25,d=12,F=d/2-1,r=rng(8),n='#4d4844',lo=L.lo-L.y-1.5;
  const mur=(x0,z0,x1,z1,h0,h1,tr=0)=>{const l=Math.hypot(x1-x0,z1-z0),a=Math.atan2(-(z1-z0),x1-x0),k=Math.ceil(l/1.05);for(let i=0;i<k;i++){const t=(i+.5)/k,h=lerp(h0,h1,t)+(r()-.5)*.75,x=lerp(x0,x1,t),z=lerp(z0,z1,t);if(tr&&i%3===1){L.box(l/k+.03,1.5-lo,.62,x,lo,z,n,1,a);L.box(l/k+.03,Math.max(.3,h-3),.62,x,3,z,n,1,a)}else L.box(l/k+.03,h-lo,.62,x,lo,z,n,1,a)}};
  L.box(w,-lo+.9,d,0,lo,0,'#57514b',1);mur(-w/2,F,-1.8,F,4.6,4.2,1);mur(1.8,F,w/2,F,4.2,5.6,1);mur(-w/2,F,-w/2,-d/2,5.4,3);mur(w/2,F,w/2,-d/2,6.2,4.4,1);mur(-w/2,-d/2,2,-d/2,3,1.8);mur(5,-d/2,w/2,-d/2,2,4.4);mur(-3.5,F,-3.5,-d/2,3.8,1.4);
  L.a(forme([[-1.9,0],[-.75,0],[-.75,3.6],[.75,3.6],[.75,0],[1.9,0],[1.9,5.6],[1.55,6.3],[1.1,5.7],[0,7.3],[-1.1,5.7],[-1.55,6.3],[-1.9,5.6]],.95),'#55504a',T(0,.8,F-.45),1);
  for(const x of[-w/2,w/2])L.a(forme([[-.7,0],[.7,0],[.7,1.2],[0,2.6],[-.7,1.2]],.62),n,T(x,x<0?5:5.9,F-.3),1);
  for(const s of[-1,1])for(let i=0;i<7;i++){const h=.95-i*.16;L.box(.5,h-lo,2,s*(1.7+i*.48),lo,F+1.6,'#6b655c',1)}L.box(2.6,.95-lo,2,0,lo,F+1.6,'#6b655c',1);for(const s of[-1,1])L.a(Bx(3.7,.8,.35),'#5d574f',T(s*3,.75,F+2.65,0,0,-s*.32),1);
  murs.push(L.rect(-w/2,-d/2,w/2,F+2.7));return L}
Lieu.prototype.rect=function(a,b,c,d){const p=[];for(const[u,v]of[[a,b],[c,b],[c,d],[a,d]])p.push(...this.monde(u,v));return p};

// ---------- 13. ronds-points et place Badjanani
function places(){const L=new Lieu([36,-4,47,-4,47,7,36,7],0,{y:0}),x=0,z=0;L.x=41.6;L.z=1.7;let h=-1e9;for(let a=0;a<6.3;a+=.7)h=Math.max(h,ground(41.6+Math.cos(a)*6,1.7+Math.sin(a)*6));L.lo=h-1;L.y=h;L.B=T(41.6,h,1.7,0);
  // etoile bleue inclinee dans un bassin a cinq cotes
  L.a(Cy(7.6,7.8,2.2,20),'#94604c',T(0,-.95,0),4);L.a(Cy(5.1,5.3,1.4,5),'#e9e5da',T(0,.3,0,.3),0);L.a(Cy(4.6,4.6,.06,5),'#3b7f93',T(0,1.0,0,.3),9);
  const s=new THREE.Shape();for(let i=0;i<10;i++){const R=i%2?1.65:4.1,a=i*Math.PI/5+P2;i?s.lineTo(Math.cos(a)*R,Math.sin(a)*R):s.moveTo(Math.cos(a)*R,Math.sin(a)*R)}s.closePath();L.a(new THREE.ExtrudeGeometry(s,{depth:.4,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),'#3f8fdc',T(0,1.75,0,-.5,-1.22),8);L.a(Cy(1.5,2.1,1.5,5),'#e9e5da',T(0,1,0,.3),0);
  L.a(Cy(.06,.09,9,6),'#d6d8d8',T(0,5,-6.2),8);drapeau(L,0,8.6,-6.2,2.2);
  const oct=(cx,cz,R,n=10)=>{const p=[];for(let i=0;i<n;i++)p.push(cx+Math.cos(i/n*6.283)*R,cz+Math.sin(i/n*6.283)*R);return p};murs.push(oct(41.6,1.7,7.5));
  // rond-point fleuri, au sud-ouest de la medina
  {const X=-126.4,Z=138.4,R=9.2,F=new Lieu([X-9,Z-9,X+9,Z-9,X+9,Z+9,X-9,Z+9],0);F.x=X;F.z=Z;const g=ground(X,Z);F.y=g;F.B=T(X,g,Z);sol(oct(X,Z,R+1,28),'#94604c',C.pave,.14);const pb=a=>ground(X+Math.sin(a)*5.6,Z+Math.cos(a)*5.6)-g;const r=rng(5);for(let i=0;i<8;i++){const a=i*Math.PI/4;F.a(Bx(1.7,1.42,4.6),'#e4dfd2',T(Math.sin(a)*5.6,pb(a)-.2,Math.cos(a)*5.6,a),0);F.a(Bx(1.4,1.5,4.3),'#4f7f38',T(Math.sin(a)*5.6,pb(a)-.14,Math.cos(a)*5.6,a),0);for(let k=0;k<11;k++)F.b(new THREE.IcosahedronGeometry(.17+r()*.12,0),['#e2466a','#f2c23c','#f4f1ea','#d8522d'][r()*4|0],T(Math.sin(a)*(3.7+k*.38)+(r()-.5)*.9*Math.cos(a),pb(a)+.7,Math.cos(a)*(3.7+k*.38)-(r()-.5)*.9*Math.sin(a)),0)}F.a(Cy(1.9,2.1,2,14),'#e9e5da',T(0,-.05,0),0);F.a(Cy(1.7,1.7,.05,14),'#3b7f93',T(0,.96,0),9);F.a(Cy(.25,.4,2.4,8),'#e9e5da',T(0,1.5,0),0);F.a(Cy(.95,.3,.35,12),'#e9e5da',T(0,2.6,0),0);murs.push(oct(X,Z,R));fini(F)}
  // portique d'entree de la place
  const y=Math.max(ground(16.5,21.5),ground(34.6,20.8))-h,m=(a,b)=>[a-41.6,b-1.7];const[a,b]=m(16.6,21.6),[c,d]=m(34.4,20.9),l=Math.hypot(c-a,d-b),ry=Math.atan2(-(d-b),c-a);for(const[u,v]of[[a,b],[c,d]]){L.a(Cy(.11,.13,5.6,8),'#2b2d2f',T(u,y+2.3,v),8);murs.push(oct(u+41.6,v+1.7,.2,5))}L.a(Bx(l,1.25,.14),'#e8e4d6',T((a+c)/2,y+4.7,(b+d)/2,ry),8);
  for(const s of[0,Math.PI])texte(L,['مرحبا بكم في ساحة بدجناني','BIENVENUE À LA PLACE BADJANANI'],11,1.1,(a+c)/2+Math.sin(ry+s)*.09,y+4.7,(b+d)/2+Math.cos(ry+s)*.09,{ry:ry+s,fg:'#2b3a33',bg:'#f2efe4'});
  sol(PLACE,'#b9b4a4',C.pave,.12);sol(oct(41.6,1.7,10.2,20),'#94604c',C.pave,.14);lampes.push([25,ground(25,36)+5.2,36]);return L}

// drapeau des Comores : jaune, blanc, rouge, bleu, triangle vert, croissant et quatre etoiles
const drapeaux=[];function drapeau(L,x,y,z,h){drapeaux.push({m:L.B.clone().multiply(T(x+h*.85,y,z)),h})}
// sol pave qui epouse le terrain
function sol(p,col,code,dy){if(!sols)sols=new Kit;const s=[];for(let i=0;i<p.length;i+=2)s.push(V(p[i],p[i+1]));const c=new THREE.Color(col);const emit=(a,b,e,d)=>{const ab=a.distanceTo(b),be=b.distanceTo(e),ea=e.distanceTo(a),m=Math.max(ab,be,ea);if(m>3.5&&d<9){if(m===ab){const q=a.clone().lerp(b,.5);emit(a,q,e,d+1);emit(q,b,e,d+1)}else if(m===be){const q=b.clone().lerp(e,.5);emit(a,b,q,d+1);emit(a,q,e,d+1)}else{const q=a.clone().lerp(e,.5);emit(a,b,q,d+1);emit(q,b,e,d+1)}return}
    const t=(b.y-a.y)*(e.x-a.x)-(b.x-a.x)*(e.y-a.y)<0?[a,e,b]:[a,b,e];for(const v of t){sols.p.push(v.x,ground(v.x,v.y)+dy,v.y);sols.n.push(0,1,0);sols.c.push(c.r,c.g,c.b);sols.u.push(code,ground(v.x,v.y))}};
  for(const t of THREE.ShapeUtils.triangulateShape(s,[]))emit(s[t[0]],s[t[1]],s[t[2]],0)}

// ---------- assemblage
let scn=null,mt=null,vil=null;
function fini(L){for(const[K,det]of[[L.K,0],[L.D,1]]){if(!K.p.length)continue;const g=K.geo();g.computeBoundingSphere();const m=new THREE.Mesh(g,mt.monu);m.castShadow=!det;m.receiveShadow=true;m.matrixAutoUpdate=false;m.userData.det=det;scn.add(m);vil.push(m)}return L}
export const lieux={};
// pose les murs (collisions) : a appeler avant la ville, pour que les arbres et les voitures les evitent. buildings : index des contours
export function* construire(scene,mats,villes,buildings,landmarks){if(!MORONI)return;scn=scene;mt=mats;vil=villes;
  for(const[n,f]of Object.entries({ancienne,grande,badjanani,salmata,banqueFrance,banqueCentrale,justice,musee,palaisPeuple,hopital,volo,kavhiridjewo,places,...stades({Lieu,T,Bx,Cy,C,forme,texte,sols:()=>sols||(sols=new Kit),sol,murs,lampes,balustrade}),...ecoles({Lieu,T,Bx,Cy,C,texte,sols:()=>sols||(sols=new Kit),murs,arcade,drapeaux}),...hotel({Lieu,T,Bx,Cy,C:{...C,terre:13},texte,sols:()=>sols||(sols=new Kit),murs,arcade,lampes,sol})})){const L=fini(f());L.cx=L.x;L.cz=L.z;L.p=L.poly;lieux[n]=L;if(L.k)landmarks.push(L);yield n}
  for(const p of murs){p.monu=true;const b=bb(p);buildings.add(p,b[0],b[1],b[2],b[3]);if((b[2]-b[0])*(b[3]-b[1])>30)occPoly(p)}
  {const h=lieux.volo.halle,b=bb(h);for(let x=b[0];x<b[2];x+=3)for(let z=b[1];z<b[3];z+=3)if(inPoly(h,x,z))occDisc(x,z,1,4)} // 4 : pas d'arbre, mais on y roule et on y vend
  libererStades(Object.values(lieux));libererEcoles(Object.values(lieux));libererHotel();batirQuai(scene,mats,buildings);
  if(sols){const m=new THREE.Mesh(sols.geo(),mats.monuSol);m.receiveShadow=true;m.renderOrder=-2;m.matrixAutoUpdate=false;scene.add(m)}
  // ecriteaux et drapeaux : une seule image
  const TH=4096,c=document.createElement('canvas');c.width=1024;c.height=TH;const g=c.getContext('2d'),pos=[],uv=[],nor=[],idx=[];let y=0;const N=new THREE.Vector3(),Q=new THREE.Vector3();
  const plan=(m,w,h,u0,v0,u1,v1,on=0)=>{const n=on?8:1,b=pos.length/3;N.set(0,0,1).transformDirection(m);for(let i=0;i<=n;i++)for(const s of[-1,1]){const t=i/n,ond=on?Math.sin(t*7)*on*t:0;Q.set((t-.5)*w,s*h/2-(on?t*t*.12*h:0),ond).applyMatrix4(m);pos.push(Q.x,Q.y,Q.z);uv.push(u0+(u1-u0)*t,s<0?v0:v1);nor.push(N.x,N.y+.15,N.z)}for(let i=0;i<n;i++){const o=b+i*2;idx.push(o,o+2,o+1,o+1,o+2,o+3)}};
  for(const t of textes){const k=Math.min(1020/t.w,112/t.h),pw=t.w*k,ph=t.h*k;if(t.bg){g.fillStyle=t.bg;g.fillRect(0,y,pw,ph)}g.fillStyle=t.fg;g.textAlign='center';g.textBaseline='middle';const lh=ph/t.t.length;t.t.forEach((s,i)=>{let f=lh*.8;g.font=`700 ${f}px "Segoe UI",Tahoma,Arial,sans-serif`;const m=g.measureText(s).width;if(m>pw*.95){f*=pw*.95/m;g.font=`700 ${f}px "Segoe UI",Tahoma,Arial,sans-serif`}g.fillText(s,pw/2,y+lh*(i+.54))});plan(t.m,t.w,t.h,1/1024,1-(y+ph-1)/TH,(pw-1)/1024,1-(y+1)/TH);y+=Math.ceil(ph)+6}
  if(y>TH-190)console.warn('planche des textes pleine',y);
  {const w=300,h=180;y=TH-h-4;['#ffc61e','#ffffff','#ce1126','#3a75c4'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(0,y+i*h/4,w,h/4+1)});g.fillStyle='#3d8e33';g.beginPath();g.moveTo(0,y);g.lineTo(w*.5,y+h/2);g.lineTo(0,y+h);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(44,y+h/2,33,0,7);g.fill();g.fillStyle='#3d8e33';g.beginPath();g.arc(58,y+h/2,31,0,7);g.fill();g.fillStyle='#fff';for(let i=0;i<4;i++){g.beginPath();for(let k=0;k<10;k++){const R=k%2?2.8:7,a=k*Math.PI/5-P2;g.lineTo(62+Math.cos(a)*R,y+h/2-22.5+i*15+Math.sin(a)*R)}g.fill()}
   for(const d of drapeaux)plan(d.m,d.h*1.67,d.h,0,1-(y+h)/TH,w/1024,1-y/TH,.22)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setIndex(idx);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(G,mats.ecrit(t));m.matrixAutoUpdate=false;scene.add(m);yield 'textes'}
export const lampesLieux=lampes;

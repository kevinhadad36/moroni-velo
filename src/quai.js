// Le front de mer de Badjanani et Mtsangani : un vrai quai a bord droit, trace sur la photo aerienne de 2017.
// Le relief de la carte (mailles de 16 m) faisait une pente d'herbe : ici la terre et le fond de l'eau sont deux couches, separees par LIGNE.
import {MORONI} from './regions.js';
import * as THREE from 'three';
import {W,ground,clamp,lerp,inPoly} from './util.js';
import {Kit} from './modeles.js';
// du bout de la jetee jusqu'a la greve ou l'on tire les barques ; la mer est toujours du meme cote
export const LIGNE=[[-84,-58],[-83,-51.4],[-67.6,-29.8],[-63.4,-33],[-74.6,-50],[-32.6,-69.7],[8.3,-84.5],[40.6,-108.4],[48,-104.4],[57,-88.4],[65,-71.6],[71.3,-59],[74,-51],[74,-40.4],[70.5,-29.8],[63.3,-19],[52.7,-13.8],[43.8,-15.5],[26,-19.5],[6.5,-23.5],[-14.9,-29.4],[-25.6,-30.7],[-31,-22],[-50,8],[-70,40],[-90,73],[-103,95],[-111,104],[-122,112]];
const JETEE=7,MER=[...LIGNE,[-140,122],[-168,122],[-168,-75],[-95,-75]].flat(),HAUT=2.35;
// muret (il commence apres la cale) et cale de mise a l'eau
export const MURET={l:.5,h:.52,debut:8};
const CALE={ax:43.6,az:-107.2,bx:52.2,bz:-89.6,w:2.5,ya:HAUT,yb:-1.3};
const segs=[];for(let i=1;i<LIGNE.length;i++){const[ax,az]=LIGNE[i-1],[bx,bz]=LIGNE[i],dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);segs.push({ax,az,dx,dz,l,i:i-1,nx:dz/l,nz:-dx/l})}
// n : vers la terre. On verifie le sens une fois pour toutes
for(const s of segs){const x=s.ax+s.dx/2+s.nx*.4,z=s.az+s.dz/2+s.nz*.4;if(inPoly(MER,x,z)){s.nx=-s.nx;s.nz=-s.nz}}
// distance au bord : positive sur la terre, negative au-dessus de l'eau
export function bord(x,z){let b=null,bd=1e9,bt=0;for(const s of segs){const t=clamp(((x-s.ax)*s.dx+(z-s.az)*s.dz)/(s.l*s.l),0,1),d=(s.ax+s.dx*t-x)**2+(s.az+s.dz*t-z)**2;if(d<bd){bd=d;b=s;bt=t}}return{d:Math.sqrt(bd)*(inPoly(MER,x,z)?-1:1),s:b,x:b.ax+b.dx*bt,z:b.az+b.dz*bt}}
export const pres=(x,z)=>MORONI&&x>-130&&x<82&&z>-116&&z<120;
// hauteur du muret sous les pieds
export function muret(x,z){if(!pres(x,z))return 0;const b=bord(x,z);return b.d>=0&&b.d<=MURET.l&&b.s.i>=MURET.debut?MURET.h:0}

// la rue du front de mer reste a sa place derriere le muret : ses points trop pres du bord reculent vers la terre
function reculerRue(){for(const r of W.roads){if(r[0]>1)continue;const q=r[3],m=r[1]/2+MURET.l+.5;for(let k=0;k<4;k++)for(let i=0;i<q.length;i+=2){const x=q[i]/10,z=q[i+1]/10;if(!pres(x,z))continue;const b=bord(x,z);if(b.d<=0||b.d>=m||b.s.i<MURET.debut)continue;const l=Math.hypot(x-b.x,z-b.z)||1;q[i]=Math.round((b.x+(x-b.x)/l*m)*10);q[i+1]=Math.round((b.z+(z-b.z)/l*m)*10)}}}
export function creerQuai(){reculerRue();const F=W.H.slice(),nx=W.nx,fixe=new Set,no=(x,z)=>{const i=Math.floor((x-W.x0)/W.cell),j=Math.floor((z-W.z0)/W.cell);return[j*nx+i,j*nx+i+1,(j+1)*nx+i,(j+1)*nx+i+1]};
  for(const s of segs)for(let t=0;t<=s.l;t+=2)for(const d of[1,3,6,10,15]){const x=s.ax+s.dx*t/s.l,z=s.az+s.dz*t/s.l;
    if(d<4||s.i>=JETEE){const p=[x+s.nx*d,z+s.nz*d];if(!inPoly(MER,...p))for(const k of no(...p))W.H[k]=Math.max(W.H[k],HAUT)}
    const q=[x-s.nx*d,z-s.nz*d];if(!inPoly(MER,...q))continue;for(const k of no(...q)){const X=W.x0+(k%nx)*W.cell,Z=W.z0+(k/nx|0)*W.cell;if(X<=-95&&Z<=-60||Z>=111)continue;
      // le port est peu profond, le large plonge, et la greve remonte vers Mtsangani
      F[k]=Z>=95?(X<-100?Math.min(F[k],X<-136?.1:X<-120?.75:.1):Math.min(F[k],-1.6)):Math.min(F[k],Z<-20&&X>-58?-2.1:-3)}}
  const x0=-180,z0=-125,w=272,h=266,M=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)M[j*w+i]=inPoly(MER,x0+i+.5,z0+j+.5)?1:0;
  for(let i=0,n=MER.length;i<n;i+=2){const ax=MER[i],az=MER[i+1],dx=MER[(i+2)%n]-ax,dz=MER[(i+3)%n]-az,l=Math.hypot(dx,dz);for(let t=0;t<=l;t+=.4)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const I=Math.floor(ax+dx*t/l-x0)+a,J=Math.floor(az+dz*t/l-z0)+b;if(I>=0&&J>=0&&I<w&&J<h)M[J*w+I]=2}}
  const c=CALE,cl=Math.hypot(c.bx-c.ax,c.bz-c.az),cx=(c.bx-c.ax)/cl,cz=(c.bz-c.az)/cl;
  W.piers=W.piers.filter(p=>!pres(p[0],p[1]));
  W.quai={F,mer(x,z){const i=Math.floor(x-x0),j=Math.floor(z-z0);if(i<0||j<0||i>=w||j>=h)return false;const m=M[j*w+i];return m===2?inPoly(MER,x,z):m===1},
    fond(x,z,y){const a=(x-c.ax)*cx+(z-c.az)*cz;if(a<-1||a>cl)return y;const b=(x-c.ax)*cz-(z-c.az)*cx;return Math.abs(b)>c.w?y:Math.max(y,lerp(c.ya,c.yb,clamp(a/cl,0,1)))}};
  // pour la couleur de l'eau : profond jusqu'au pied du mur
  W.quai.prof=k=>Math.min(W.H[k],F[k])}

// le relief autour du quai : chaque triangle de la carte est coupe le long du bord, puis pose a sa vraie hauteur
export function decouper(tri,sortie){let P=[tri];for(const s of [...segs,...FERME]){const N=[];for(const p of P){const d=p.map(([x,z])=>(x-s.ax)*s.nx+(z-s.az)*s.nz),t=p.map(([x,z])=>((x-s.ax)*s.dx+(z-s.az)*s.dz)/s.l);if(Math.max(...d)<.01||Math.min(...d)>-.01||Math.max(...t)<0||Math.min(...t)>s.l){N.push(p);continue}
      const A=[],B=[];for(let i=0;i<p.length;i++){const j=(i+1)%p.length;if(d[i]>=0)A.push(p[i]);if(d[i]<=0)B.push(p[i]);if(d[i]*d[j]<0){const k=d[i]/(d[i]-d[j]),q=[lerp(p[i][0],p[j][0],k),lerp(p[i][1],p[j][1],k)];A.push(q);B.push(q)}}if(A.length>2)N.push(A);if(B.length>2)N.push(B)}P=N}
  for(const p of P){let x=0,z=0;for(const q of p){x+=q[0]/p.length;z+=q[1]/p.length}sortie(p,inPoly(MER,x,z))}}
const FERME=[];{const n=MER.length/2;for(let i=LIGNE.length-1;i<n;i++){const j=(i+1)%n,ax=MER[i*2],az=MER[i*2+1],dx=MER[j*2]-ax,dz=MER[j*2+1]-az,l=Math.hypot(dx,dz);FERME.push({ax,az,dx,dz,l,nx:dz/l,nz:-dx/l})}}

// ---------- murs, muret, trottoir, cale, rochers
export function batirQuai(scene,mats,buildings){const K=new Kit,D=new Kit,m4=new THREE.Matrix4(),col=new THREE.Color();
  const met=(k,p,n,c,code,bas=0)=>{const o=k.p.length/3;for(const q of p){k.p.push(...q);k.n.push(...n)}col.set(c).convertSRGBToLinear;const C=new THREE.Color(c);for(let i=0;i<p.length;i++){k.c.push(C.r,C.g,C.b);k.u.push(code,bas)}return o};
  // un quadrilatere (deux triangles, sans index : comme Kit)
  const quad=(k,a,b,c,d,n,co,code,bas)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0];met(k,x*n[0]+y*n[1]+z*n[2]>0?[a,b,c,a,c,d]:[a,c,b,a,d,c],n,co,code,bas)};
  // points decales vers la terre, raccordes aux angles
  const dec=(i,d)=>{const a=segs[Math.max(0,i-1)],b=segs[Math.min(segs.length-1,i)],p=LIGNE[i];let x=a.nx+b.nx,z=a.nz+b.nz;const l=x*x+z*z||1,k=Math.min(2/l,1.6);return[p[0]+x*k*d,p[1]+z*k*d]};
  const sol=(p,h,s)=>[p[0],ground(p[0]+s.nx*.06,p[1]+s.nz*.06)+h,p[1]];
  for(const s of segs){const i=s.i,A=LIGNE[i],B=LIGNE[i+1],N=Math.max(1,Math.round(s.l/6)),mu=i>=MURET.debut,dehors=[-s.nx,0,-s.nz],dedans=[s.nx,0,s.nz],h=mu?MURET.h:.12,l=mu?MURET.l:.9;const[a0,b0]=[dec(i,l),dec(i+1,l)],[a1,b1]=[dec(i,mu?3.5:3),dec(i+1,mu?3.5:3)],L=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
    for(let k=0;k<N;k++){const t=k/N,u=(k+1)/N,p=L(A,B,t),q=L(A,B,u),pi=L(a0,b0,t),qi=L(a0,b0,u),pp=L(a1,b1,t),qq=L(a1,b1,u);
      const yp=ground(p[0]+s.nx*.4,p[1]+s.nz*.4),yq=ground(q[0]+s.nx*.4,q[1]+s.nz*.4),top=(r,e)=>[r[0],(r===p||r===pi?yp:yq)+e,r[1]],bas=r=>[r[0],-4,r[1]];
      quad(K,bas(p),bas(q),top(q,-.35),top(p,-.35),dehors,mu?'#6d6963':'#827d73',mu?1:6);quad(K,top(p,-.35),top(q,-.35),top(q,h),top(p,h),dehors,mu?'#d9d3c4':'#a39d90',6);
      quad(K,top(p,h),top(q,h),top(qi,h),top(pi,h),[0,1,0],mu?'#e4dfd2':'#a8a294',6);quad(K,top(pi,-.6),top(qi,-.6),top(qi,h),top(pi,h),dedans,mu?'#d6cfbf':'#a39d90',6);
      if(mu)quad(D,sol(pi,.1,s),sol(qi,.1,s),sol(qq,.1,s),sol(pp,.1,s),[0,1,0],'#a4705c',4);else if(i<JETEE)quad(D,sol(pi,.08,s),sol(qi,.08,s),sol(qq,.08,s),sol(pp,.08,s),[0,1,0],'#9c978b',6)}
    if(i===MURET.debut||i===segs.length-1){const p=i===MURET.debut?[A,a0]:[B,b0],e=p.map(q=>ground(q[0]+s.nx*.2,q[1]+s.nz*.2)),v=i===MURET.debut?-1:1;quad(K,[p[0][0],e[0]-.5,p[0][1]],[p[1][0],e[1]-.5,p[1][1]],[p[1][0],e[1]+MURET.h,p[1][1]],[p[0][0],e[0]+MURET.h,p[0][1]],[v*s.dx/s.l,0,v*s.dz/s.l],'#d6cfbf',6)}
    // collisions : un muret bas arrete les roues, pas un pieton qui saute
    const w=.5,p=[A[0],A[1],B[0],B[1],B[0]+s.nx*w,B[1]+s.nz*w,A[0]+s.nx*w,A[1]+s.nz*w];if(i!==7){p.bas=p.monu=true;buildings.add(p,Math.min(p[0],p[2],p[4],p[6]),Math.min(p[1],p[3],p[5],p[7]),Math.max(p[0],p[2],p[4],p[6]),Math.max(p[1],p[3],p[5],p[7]))}}
  // cale : un plan incline de beton qui descend dans l'eau
  {const c=CALE,l=Math.hypot(c.bx-c.ax,c.bz-c.az),dx=(c.bx-c.ax)/l,dz=(c.bz-c.az)/l,P=(a,b,y)=>[c.ax+dx*a+dz*b,y,c.az+dz*a-dx*b],Y=a=>lerp(c.ya,c.yb,a/l)+.03;for(let k=0;k<8;k++){const a=k*l/8,b=(k+1)*l/8;quad(K,P(a,-c.w,Y(a)),P(b,-c.w,Y(b)),P(b,c.w,Y(b)),P(a,c.w,Y(a)),[0,1,0],k%2?'#8f8a7e':'#969185',6);for(const s of[-1,1])quad(K,P(a,s*c.w,-4),P(b,s*c.w,-4),P(b,s*c.w,Y(b)),P(a,s*c.w,Y(a)),[dz*s,0,-dx*s],'#7d786d',6)}}
  // rochers de lave : au bout de la jetee et autour de la greve
  let g=7;const r=()=>(g=(g*16807)%2147483647)/2147483647,roc=(x,z,s)=>{const b=new THREE.DodecahedronGeometry(s,0);b.scale(1,.7+r()*.3,.8+r()*.4);const y=ground(x,z);K.add(b,['#3b3a39','#46423e','#32302f'][r()*3|0],m4.compose(new THREE.Vector3(x,y+s*.15,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(r()*3,r()*3,r()*3)),new THREE.Vector3(1,1,1)));const n=b.index?b.index.count:b.attributes.position.count;for(let i=K.u.length-n*2;i<K.u.length;i+=2)K.u[i]=1};
  for(let i=0;i<70;i++)roc(-90+r()*8-4,-62-r()*52,.6+r()*1);for(let i=0;i<60;i++){const t=r();roc(lerp(-106,-160,t)+r()*5,lerp(96,119,t)-4+r()*7,.35+r()*.8)}
  const M=new THREE.Mesh(K.geo(),mats.monu),S=new THREE.Mesh(D.geo(),mats.monuSol);M.castShadow=true;M.receiveShadow=S.receiveShadow=true;for(const m of[M,S]){m.matrixAutoUpdate=false;scene.add(m)}}

// ---------- eclaboussures et ronds dans l'eau
export function creerEau(scene){const n=160,p=new Float32Array(n*3).fill(-99),v=[],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const pm=new THREE.PointsMaterial({color:'#eef8f8',size:.06,transparent:true,opacity:.8,depthWrite:false});pm.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat go=length(gl_PointCoord-.5);diffuseColor.a*=smoothstep(.5,.2,go);')};const m=new THREE.Points(g,pm);m.frustumCulled=false;m.visible=false;scene.add(m);for(let i=0;i<n;i++)v.push([0,0,0,0]);let q=0,vie=0;
  const ronds=[],rg=new THREE.RingGeometry(.55,1,40,3);rg.rotateX(-Math.PI/2);/* bord fondu */{const P=rg.attributes.position,c=[];for(let i=0;i<P.count;i++){const d=Math.hypot(P.getX(i),P.getZ(i));c.push(1,1,1,d>.95||d<.6?0:d>.8?1:.3)}rg.setAttribute('color',new THREE.Float32BufferAttribute(c,4))}for(let i=0;i<10;i++){const o=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:'#dff3f4',vertexColors:true,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));o.visible=false;o.renderOrder=3;scene.add(o);ronds.push({o,t:9,s:1,f:0})}let k=0;
  return{rond(x,z,s=1,f=.4){const r=ronds[k++%10];r.t=0;r.s=s;r.f=f;r.o.position.set(x,.05,z);r.o.visible=true},
    jaillir(x,z,f,ax=0,az=0){const c=Math.round(8+f*110);for(let i=0;i<c;i++){const j=q++%n,a=Math.random()*6.283,s=.4+Math.random()*1.6*f;p[j*3]=x+Math.cos(a)*.25;p[j*3+1]=.05;p[j*3+2]=z+Math.sin(a)*.25;v[j]=[Math.cos(a)*s+ax,1.2+Math.random()*4.2*f,Math.sin(a)*s,1]}m.visible=true;vie=1.6;if(!ax&&!az){this.rond(x,z,1.6+f*2,.6);this.rond(x,z,.9+f,.5)}},
    pas(dt){if(vie>0){vie-=dt;for(let i=0;i<n;i++){const u=v[i];if(!u[3])continue;u[1]-=9.8*dt;p[i*3]+=u[0]*dt;p[i*3+1]+=u[1]*dt;p[i*3+2]+=u[2]*dt;if(p[i*3+1]<0){u[3]=0;p[i*3+1]=-99}}g.attributes.position.needsUpdate=true;if(vie<=0)m.visible=false}
      for(const r of ronds)if(r.o.visible){r.t+=dt;const s=.15+r.s*(1-Math.exp(-r.t*1.6));r.o.scale.set(s,1,s);r.o.material.opacity=r.f*Math.max(0,1-r.t/1.7);if(r.t>1.7)r.o.visible=false}}}}

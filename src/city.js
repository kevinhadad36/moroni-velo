import * as THREE from 'three';
import {W,ground,rng,pick,clamp,kindAt,occPoly,occDisc,Hash,lerp} from './util.js';
import {facadeArray,noiseTex,signAtlas} from './textures.js';
import {ORTHO_GLSL,orthoUniforms} from './ortho.js';
export const U={wave:{value:0},time:{value:0},noise:{value:null}};
export const CH=300;
export const buildings=new Hash(32),roadHash=new Hash(48);
export const mats={};
const c3=h=>{const c=new THREE.Color(h);return[c.r*255,c.g*255,c.b*255]};
export function initMats(){
  U.noise.value=noiseTex();
  const m=mats.wall=new THREE.MeshLambertMaterial({vertexColors:true});const arr={value:facadeArray()};
  m.onBeforeCompile=s=>{s.uniforms.uWave=U.wave;s.uniforms.uArr=arr;orthoUniforms(s);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aU;attribute vec4 aS;varying vec3 vU;varying vec3 vS;varying vec2 vW;uniform float uWave;')
     .replace('#include <begin_vertex>','vec3 transformed=position;vW=position.xz;float gr=clamp((uWave-length(position.xz))/260.,0.,1.);gr=1.-(1.-gr)*(1.-gr);transformed.y=mix(aU.w,position.y,gr);vU=aU.xyz;vS=aS.xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform highp sampler2DArray uArr;varying vec3 vU;varying vec3 vS;varying vec2 vW;${ORTHO_GLSL}
float h1(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}`)
     .replace('#include <map_fragment>',`
float st=floor(vS.x+.5),sd=floor(vS.y+.5),lv=floor(vS.z+.5);float L=0.;vec2 q;
if(st>9.5){L=st;q=vU.xy/4.;}
else{
  float bays=max(1.,floor(vU.z/3.5+.5));float bx=vU.x/vU.z*bays,fy=vU.y/3.;q=vec2(bx,fy);
  float b=floor(bx),f=floor(fy),h=h1(vec3(b+1.,f+3.,sd+5.));
  if(st>6.5&&st<7.5){L=16.;}
  else if(vU.y<0.){L=12.;q=vU.xy/2.2;}
  else if(f>=lv||vU.z<1.7){L=(mod(sd,5.)<1.&&f>=lv)?14.:0.;}
  else if(st<.5){ if(f<.5)L=h<.24?3.:h<.42?0.:h<.66?1.:h<.84?2.:4.; else L=h<.16?5.:h<.3?0.:h<.56?1.:h<.76?2.:4.; }
  else if(st<1.5){ if(f<.5)L=h<.42?6.:h<.8?7.:3.; else L=h<.3?5.:h<.62?4.:h<.8?2.:1.; }
  else if(st<2.5)L=8.;
  else if(st<3.5)L=h<.6?9.:(f<.5&&h<.75)?3.:4.;
  else if(st<4.5)L=(f<.5&&h<.3)?7.:13.;
  else if(st<5.5){ L=f<.5?(h<.3?15.:h<.5?0.:h<.8?1.:2.):(h<.5?1.:h<.7?5.:0.); }
  else L=(f<.5&&h<.22)?3.:h<.55?14.:(h<.8?2.:1.);
  if(L==14.)q=vU.xy/3.;
}
vec4 tx=textureGrad(uArr,vec3(q,L),dFdx(vU.xy)/3.2,dFdy(vU.xy)/3.2);
diffuseColor.rgb=mix(tx.rgb,tx.rgb*vColor,tx.a);
if(st<9.5&&vU.y>=0.)diffuseColor.rgb*=.72+.28*smoothstep(0.,1.6,vU.y);
if(st>9.5&&st<11.5){vec4 o=orthoAt(vW);float lu=dot(tx.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,o.rgb*(.62+.75*lu),o.a*.9);}`).replace('#include <color_fragment>','');};
  const g=mats.ground=new THREE.MeshLambertMaterial({vertexColors:true});
  g.onBeforeCompile=s=>{s.uniforms.uN=U.noise;orthoUniforms(s);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform sampler2D uN;'+ORTHO_GLSL)
     .replace('#include <color_fragment>',`float n1=texture2D(uN,vP.xz*.21).r,n2=texture2D(uN,vP.zx*.013).g,n3=texture2D(uN,vP.xz*.0021).g,n4=texture2D(uN,vP.xz*.045).r;
vec3 c=vColor*(.52+.5*n1+.34*n4+.3*(n2-.5));float green=smoothstep(.0,.07,vColor.g-vColor.r);
c=mix(c,c*vec3(1.22,1.04,.86),(1.-green)*smoothstep(.45,.75,n2)*.6);
c=mix(c,vColor.g*vec3(.62,.78,.34)*(.4+n1*.8),(1.-green)*smoothstep(.47,.62,n2*.6+n4*.5)*.85);
c=mix(c,c*vec3(1.4,1.2,.8),green*smoothstep(.4,.7,n3)*.5);
vec4 o=orthoAt(vP.xz);float near=smoothstep(18.,120.,length(vP.xz-cameraPosition.xz));
float dl=dot(c,vec3(.33))/max(dot(vColor,vec3(.33)),.03);vec3 oc=o.rgb*1.08*mix(clamp(dl,.55,1.45),.8+.3*n1+.16*n4,near);
oc=mix(mix(oc,c,.3),oc,near);c=mix(c,oc,o.a*smoothstep(-.5,.8,vP.y));diffuseColor.rgb=c;`)};
  const rd=mats.road=new THREE.MeshLambertMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8});
  rd.onBeforeCompile=s=>{s.uniforms.uN=U.noise;orthoUniforms(s);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform sampler2D uN;'+ORTHO_GLSL)
     .replace('#include <color_fragment>','float n1=texture2D(uN,vP.xz*.35).r,n2=texture2D(uN,vP.zx*.03).g;diffuseColor.rgb*=vColor*(.66+.5*n1+.55*(n2-.3));vec4 o=orthoAt(vP.xz);diffuseColor.rgb=mix(diffuseColor.rgb,o.rgb*(.8+.4*n1),o.a*.45);')};
  mats.solid=new THREE.MeshLambertMaterial({vertexColors:true});
}
class Buf{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.s=[];this.i=[]}
  v(x,y,z,n,c,u,v,len,base,st,sd,lv){this.p.push(x,y,z);this.n.push(n[0]*127,n[1]*127,n[2]*127);this.c.push(c[0],c[1],c[2]);this.u.push(u,v,len,base);this.s.push(st,sd,lv,0);return this.p.length/3-1}
  quad(a,b,c,d){this.i.push(a,b,c,a,c,d)}
  mesh(mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(this.n),3,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(this.c),3,true));g.setAttribute('aU',new THREE.Float32BufferAttribute(this.u,4));g.setAttribute('aS',new THREE.BufferAttribute(new Uint8Array(this.s),4));g.setIndex(this.i);g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;return m}
  box(x,y,z,hx,hy,hz,col,base,a=0){const C=Math.cos(a),Sn=Math.sin(a);for(const[nx,ny,nz]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]]){const t=ny?[1,0,0]:[nz,0,-nx],b=ny?[0,0,-1]:[0,1,0],q=[];for(const[s,k]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const lx=(nx+t[0]*s+b[0]*k)*hx,ly=(ny+t[1]*s+b[1]*k)*hy,lz=(nz+t[2]*s+b[2]*k)*hz;q.push(this.v(x+lx*C-lz*Sn,y+ly,z+lx*Sn+lz*C,[nx*C-nz*Sn,ny,nx*Sn+nz*C],col,0,0,1,base,16,0,0))}this.quad(...q)}}
}
const PAL=['#f2ead8','#efe0bd','#e9cfa0','#f3f1ea','#dfe7df','#cfe0e4','#a9cfd2','#f0c9ae','#e8b394','#d9d3c5','#f4e3a4','#c9d9b6','#b9c9dc','#e7d6cf','#d8a98c','#ffffff'].map(c3);
const ROOF=['#c4c6c4','#d6d7d2','#b98a6c','#a87457','#94604a','#c8c3b8','#a5b3b8','#6796ae','#b85a48','#79a083','#c9a88a','#d0d2ce'].map(c3);
const CONC=['#e2dccf','#d3cdc0','#efeae0','#c6c1b6'].map(c3);
const poiHash=new Hash(40);export const signs=[];
export function nearRoad(x,z,r=40,maxC=2){let best=null,bd=r;for(const s of roadHash.near(x,z,r)){if(s.c>maxC)continue;const t=clamp(((x-s.ax)*s.dx+(z-s.az)*s.dz)/s.l2,0,1),px=s.ax+s.dx*t,pz=s.az+s.dz*t,d=Math.hypot(px-x,pz-z);if(d<bd){bd=d;best={x:px,z:pz,d,s}}}return best}
export const landmarks=[];
function oneBuilding(B,k,lv,p,r){
  const n=p.length/2;let lo=1e9,hi=-1e9,ar=0,cx=0,cz=0;
  for(let i=0;i<n;i++){const j=(i+1)%n,g=ground(p[i*2],p[i*2+1]);lo=Math.min(lo,g);hi=Math.max(hi,g);ar+=p[i*2]*p[j*2+1]-p[j*2]*p[i*2+1];cx+=p[i*2]/n;cz+=p[i*2+1]/n}ar=Math.abs(ar)/2;
  buildings.add(p,Math.min(...p.filter((_,i)=>!(i&1))),Math.min(...p.filter((_,i)=>i&1)),Math.max(...p.filter((_,i)=>!(i&1))),Math.max(...p.filter((_,i)=>i&1)));occPoly(p);
  if(k<20&&hi-lo>1.4)hi=lo+1.4+(hi-lo-1.4)*.35;
  if(k>=20){landmarks.push({k,p,g:hi,cx,cz});return}
  const dc=Math.hypot(cx,cz),medina=dc<330&&cx<230;
  const town=dc<1500;
  if(!lv)lv=k===3?1+(ar>140):k===7||k===5?1:k===6||k===4?2:k===2?1+(r()<.55)+(r()<.2):ar<45?1:r()<(medina?.3:town?.52:.72)?1:r()<.82?2:3;
  let st=k===2?1:k===3?2:k===4||k===6?3:k===5||k===7?4:medina?5:r()<.09?6:0;
  const poi=[...poiHash.near(cx,cz,2)];if(st===0&&town&&r()<.13)st=1;
  const seed=r()*250|0;let col=st===2?[255,255,250]:medina?pick(r,[PAL[0],PAL[3],PAL[9],PAL[13],PAL[15],PAL[1]]):st===4?pick(r,ROOF):st===6?CONC[1]:pick(r,PAL);
  const f=.9+r()*.13;col=col.map(v=>Math.min(255,v*f));
  const base=lo-1.2,H=lv*3,top=hi+H;
  const tin=n===4&&k!==3&&k!==4&&ar<330&&lv<=2&&!medina&&r()<(town?.56:.74),flat=!tin,par=flat&&k!==7?(st===6?.0:.55):0;
  let peri=0;
  for(let i=0;i<n;i++){const j=(i+1)%n,ax=p[i*2],az=p[i*2+1],bx=p[j*2],bz=p[j*2+1],dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);if(l<.05)continue;peri+=l;
    const N=[dz/l,0,-dx/l],vb=base-hi,vt=H+par;
    const a=B.v(ax,base,az,N,col,l,vb,l,base,st,seed,lv),b=B.v(bx,base,bz,N,col,0,vb,l,base,st,seed,lv),c=B.v(bx,top+par,bz,N,col,0,vt,l,base,st,seed,lv),d=B.v(ax,top+par,az,N,col,l,vt,l,base,st,seed,lv);
    B.i.push(a,c,b,a,d,c)}
  if(tin){ // toit de tole a deux pentes
    const P=i=>[p[(i%4)*2],p[(i%4)*2+1]],l0=Math.hypot(P(1)[0]-P(0)[0],P(1)[1]-P(0)[1]),l1=Math.hypot(P(2)[0]-P(1)[0],P(2)[1]-P(1)[1]);const o=l0>=l1?0:1;
    const o1=P(o),o2=P(o+1),o3=P(o+2),o4=P(o+3),wd=Math.min(l0,l1),rh=wd*(.17+r()*.1),c=pick(r,ROOF).map(v=>v*(.85+r()*.2)),ov=.35;
    const ex=(a,b,e)=>{const l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;return[a[0]+(a[0]-b[0])/l*e,a[1]+(a[1]-b[1])/l*e]};
    const A=ex(o1,o2,ov),Bb=ex(o2,o1,ov),C=ex(o3,o4,ov),D=ex(o4,o3,ov),m1=[(A[0]+D[0])/2,(A[1]+D[1])/2],m2=[(Bb[0]+C[0])/2,(Bb[1]+C[1])/2];const dy=ov*rh/(wd/2);
    const A2=ex(A,D,ov),B2=ex(Bb,C,ov),C2=ex(C,Bb,ov),D2=ex(D,A,ov),L=Math.max(l0,l1);
    for(const[e1,e2,f1,f2]of[[A2,B2,m2,m1],[C2,D2,m1,m2]]){const nx=(e1[0]+e2[0]-f1[0]-f2[0]),nz=(e1[1]+e2[1]-f1[1]-f2[1]),nl=Math.hypot(nx,nz)||1,sl=2*rh/wd,q=1/Math.hypot(1,sl),N=[nx/nl*sl*q,q,nz/nl*sl*q];
      const a=B.v(e1[0],top-dy,e1[1],N,c,0,0,1,base,11,0,0),b=B.v(e2[0],top-dy,e2[1],N,c,L,0,1,base,11,0,0),d=B.v(f1[0],top+rh,f1[1],N,c,L,wd/2,1,base,11,0,0),e=B.v(f2[0],top+rh,f2[1],N,c,0,wd/2,1,base,11,0,0);B.i.push(a,d,b,a,e,d,a,b,d,a,d,e)}
    for(const[a,b,m]of[[o2,o3,m2],[o4,o1,m1]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,N=[(b[1]-a[1])/l,0,-(b[0]-a[0])/l];const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
      const x=B.v(a[0],top,a[1],N,col,l,H,l,base,0,1,0),y=B.v(b[0],top,b[1],N,col,0,H,l,base,0,1,0),z=B.v(mx,top+rh,mz,N,col,l/2,H+rh,l,base,0,1,0);B.i.push(x,z,y)}
  }else{
    const pts=[];for(let i=0;i<n;i++)pts.push(new THREE.Vector2(p[i*2],p[i*2+1]));const c=st===2?[245,245,238]:pick(r,CONC),s=B.p.length/3,up=[0,1,0],rs=st===4||r()<.22&&st!==2?11:10;
    for(const q of pts)B.v(q.x,top,q.y,up,rs===11?pick(r,ROOF):c,q.x,q.y,1,base,rs,0,0);
    for(const t of THREE.ShapeUtils.triangulateShape(pts,[]))B.i.push(s+t[0],s+t[2],s+t[1]);
    if(k!==3&&k!==5&&k!==7&&ar>60){const an=Math.atan2(p[3]-p[1],p[2]-p[0]);
      const i=r()*n|0,tx=lerp(p[i*2],cx,.35),tz=lerp(p[i*2+1],cz,.35);
      if(r()<.24)B.box(tx,top+1,tz,.7,1,.7,r()<.7?[34,34,36]:[70,120,170],base,an);
      if(r()<.3)for(let a=0;a<n&&a<8;a++)B.box(lerp(p[a*2],cx,.03),top+par+.5,lerp(p[a*2+1],cz,.03),.13,.6,.13,[150,145,136],base,an); // fers en attente
      if(ar>90&&lv<4&&r()<.3)B.box(lerp(p[0],cx,.5),top+1.25,lerp(p[1],cz,.5),1.6,1.25,1.5,col,base,an)}
  }
  if(k===3){ // minaret
    let b=0,bd=1e9;const nr=nearRoad(cx,cz,60);for(let i=0;i<n;i++){const d=nr?Math.hypot(p[i*2]-nr.x,p[i*2+1]-nr.z):i;if(d<bd){bd=d;b=i}}
    const w=clamp(Math.sqrt(ar)*.07,.75,1.5),mx=lerp(p[b*2],cx,.1),mz=lerp(p[b*2+1],cz,.1),an=Math.atan2(p[3]-p[1],p[2]-p[0]),h=H+clamp(Math.sqrt(ar)*.5,5,12),wh=[250,250,244],gr=pick(r,[[60,130,90],[230,225,205],[90,150,160]]);
    B.box(mx,hi+h/2,mz,w,h/2,w,wh,base,an);B.box(mx,hi+h+.12,mz,w*1.35,.14,w*1.35,gr,base,an);B.box(mx,hi+h+1.1,mz,w*.66,1.05,w*.66,wh,base,an);
    for(let i=0;i<5;i++){const a=i/5*Math.PI/2;B.box(mx,hi+h+2.15+Math.sin(a)*w*1.1,mz,w*.82*Math.cos(a)+.03,.13*w+.06,w*.82*Math.cos(a)+.03,gr,base,an+i*.5)}
    B.box(mx,hi+h+2.6+w*1.1,mz,.05,.5,.05,[200,170,70],base)}
}
function placeSigns(){ // chaque commerce de la carte recoit son enseigne sur le mur le plus proche de la rue
  const L=[];
  for(const[k,t,x,z]of W.pois){if(k==='q'||k==='w')continue;let best=null,bs=26;const nr=nearRoad(x,z,45);
    for(const p of buildings.near(x,z,22)){const n=p.length/2;for(let i=0;i<n;i++){const j=(i+1)%n,ax=p[i*2],az=p[i*2+1],bx=p[j*2],bz=p[j*2+1],l=Math.hypot(bx-ax,bz-az);if(l<2.4)continue;const mx=(ax+bx)/2,mz=(az+bz)/2,nx=(bz-az)/l,nz=-(bx-ax)/l;if(nr&&(nr.x-mx)*nx+(nr.z-mz)*nz<.5)continue;const s=Math.hypot(mx-x,mz-z)+(nr?Math.hypot(nr.x-mx,nr.z-mz)*.6:0);if(s<bs){bs=s;best={ax,az,bx,bz,l,mx,mz,nx,nz}}}}
    if(best)L.push({k,t:t.length>26?t.slice(0,25)+'…':t,...best,pr:Math.hypot(x,z)})}
  L.sort((a,b)=>a.pr-b.pr);const tex=signAtlas(L),pos=[],uv=[],nor=[],idx=[];const used={};
  for(const s of L){if(!s.uv)continue;const key=(s.mx|0)+','+(s.mz|0),lv=used[key]=(used[key]||0)+1;const w=Math.min(s.l*.94,s.a*.78),h=w/s.a,y=Math.max(ground(s.ax,s.az),ground(s.bx,s.bz))+2.72+(lv-1)*.85,dx=(s.bx-s.ax)/s.l,dz=(s.bz-s.az)/s.l,o=.12,b=pos.length/3;
    for(const[a,c,u,v]of[[1,-1,0,1],[-1,-1,2,1],[-1,1,2,3],[1,1,0,3]]){pos.push(s.mx+dx*a*w/2+s.nx*o,y+c*h/2,s.mz+dz*a*w/2+s.nz*o);uv.push(s.uv[u],s.uv[v]);nor.push(s.nx,.15,s.nz)}
    idx.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);
  signs.push(L.length);return new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}))}
// Construit la ville par paquets, du centre vers l'exterieur
export function* buildCity(scene){
  const cells=new Map(),b=W.b,e=[];let o=0;
  while(o<b.length){const s=o,n=b[o+2];const x=b[o+3]/10,z=b[o+4]/10;o+=3+n*2;const i=Math.floor(x/CH),j=Math.floor(z/CH),k=i+','+j;let c=cells.get(k);if(!c)cells.set(k,c={d:Math.hypot((i+.5)*CH,(j+.5)*CH),l:[]});c.l.push(s)}
  const list=[...cells.values()].sort((a,c)=>a.d-c.d);let done=0;
  for(let ci=0;ci<list.length;ci++){const c=list[ci],B=new Buf(),r=rng(ci*77+5);
    for(const s of c.l){const n=b[s+2],p=[];let x=0,z=0;for(let i=0;i<n;i++){x+=b[s+3+i*2];z+=b[s+4+i*2];p.push(x/10,z/10)}oneBuilding(B,b[s],b[s+1],p,r);if(++done%60===0)yield{p:done/W.nb,d:Math.max(0,c.d-CH)}}
    if(B.i.length)scene.add(B.mesh(mats.wall))}
  scene.add(placeSigns());yield{p:1,d:99999}
}
// ---------- rues
export const roads=[];export const nodes=new Map();export const key=(x,z)=>Math.round(x*2)+','+Math.round(z*2);
export function initRoads(){let id=0;
  for(const[c,w,n,q]of W.roads){const p=q.map(v=>v/10),cum=[0];for(let i=2;i<p.length;i+=2)cum.push(cum[i/2-1]+Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]));const R={c,w,n:W.names[n],p,cum,len:cum[cum.length-1],id:id++};roads.push(R);
    for(let i=0;i<p.length;i+=2){const k=key(p[i],p[i+1]);(nodes.get(k)||nodes.set(k,[]).get(k)).push([R,i/2]);
      if(i){const ax=p[i-2],az=p[i-1],dx=p[i]-ax,dz=p[i+1]-az,l2=dx*dx+dz*dz;if(l2<.01)continue;const s={ax,az,dx,dz,l2,c,w,n:R.n,r:R,i:i/2-1};roadHash.add(s,Math.min(ax,p[i]),Math.min(az,p[i+1]),Math.max(ax,p[i]),Math.max(az,p[i+1]));
        const l=Math.sqrt(l2);for(let t=0;t<=l;t+=2)occDisc(ax+dx*t/l,az+dz*t/l,w/2+.4,2)}}}
}
export function at(R,s,o={}){let a=0,b=R.cum.length-1;s=clamp(s,0,R.len);while(b-a>1){const m=a+b>>1;R.cum[m]<=s?a=m:b=m}const l=R.cum[b]-R.cum[a]||1,t=(s-R.cum[a])/l,p=R.p;o.dx=(p[b*2]-p[a*2])/l;o.dz=(p[b*2+1]-p[a*2+1])/l;o.x=p[a*2]+(p[b*2]-p[a*2])*t;o.z=p[a*2+1]+(p[b*2+1]-p[a*2+1])*t;return o}
const lin=a=>a.map(v=>255*Math.pow(clamp(v,0,255)/255,2.2));const RC=[[112,112,114],[138,130,118],[160,143,120],[165,133,98],[172,162,146]];
export function buildRoads(scene){
  const cells=new Map();
  const ribbon=(R,w,y,col,layer)=>{const p=R.p,n=p.length/2,pts=[];for(let i=0;i<n;i++){if(i){const l=R.cum[i]-R.cum[i-1],k=Math.ceil(l/5);for(let a=1;a<k;a++)pts.push([lerp(p[i*2-2],p[i*2],a/k),lerp(p[i*2-1],p[i*2+1],a/k)])}pts.push([p[i*2],p[i*2+1]])}
    const m=pts.length;if(m<2)return;const c=Math.floor(p[0]/900)+','+Math.floor(p[1]/900);let G=cells.get(c);if(!G)cells.set(c,G={p:[],c:[],l:[[],[],[],[],[],[],[]]});
    const I=G.l[layer],h=w/2,lc=lin(col),push=(x,z,yy)=>{G.p.push(x,yy,z);G.c.push(lc[0],lc[1],lc[2]);return G.p.length/3-1};let pa,pb,pc;
    for(let i=0;i<m;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(m-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const[x,z]=pts[i],lx=x+dz*h,lz=z-dx*h,rx=x-dz*h,rz=z+dx*h;
      const L=push(lx,lz,ground(lx,lz)+y),C=push(x,z,ground(x,z)+y+.03),D=push(rx,rz,ground(rx,rz)+y);if(i){I.push(pa,pb,L,L,pb,C,pb,pc,C,C,pc,D)}pa=L;pb=C;pc=D;
      if((i===0||i===m-1)&&w>2){const s=i?1:-1;let pr=s>0?L:D;for(let k=1;k<=5;k++){const t=k/5*Math.PI,ca=Math.cos(t),sa=Math.sin(t);const ux=s>0?dz:-dz,uz=s>0?-dx:dx;const qx=x+(ux*ca+dx*s*sa)*h,qz=z+(uz*ca+dz*s*sa)*h,q=push(qx,qz,ground(qx,qz)+y);I.push(pr,C,q);pr=q}}}};
  for(const R of roads){const h=(R.id*37%17-8)*1.6,c=RC[R.c].map(v=>v+h);
    if(R.c===0&&R.w>5.6)ribbon(R,R.w+2.2,.05,[170,160,140],2);
    ribbon(R,R.w,[.18,.14,.11,.08,.06][R.c],c,[5,4,3,0,1][R.c]);
    if(R.c===0&&R.w>6.5){const o={},q={};for(let s=4;s<R.len-6;s+=9){at(R,s,o);at(R,s+3,q);const c0=Math.floor(R.p[0]/900)+','+Math.floor(R.p[1]/900),G=cells.get(c0),b=G.p.length/3,nx=o.dz*.07,nz=-o.dx*.07;for(const[k,s2]of[[o,1],[o,-1],[q,-1],[q,1]]){G.p.push(k.x+nx*s2,ground(k.x,k.z)+.235,k.z+nz*s2);G.c.push(225,220,205)}G.l[6].push(b,b+1,b+2,b,b+2,b+3)}}}
  for(const G of cells.values()){const g=new THREE.BufferGeometry(),n=G.p.length;g.setAttribute('position',new THREE.Float32BufferAttribute(G.p,3));const N=new Int8Array(n);for(let i=1;i<n;i+=3)N[i]=127;g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(G.c),3,true));
    // une seule face vers le haut, quel que soit le sens du trace
    const ix=G.l.flat(),P=G.p;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;if((P[b+2]-P[a+2])*(P[c]-P[a])-(P[b]-P[a])*(P[c+2]-P[a+2])<0){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}}
    g.setIndex(ix);const m=new THREE.Mesh(g,mats.road);m.receiveShadow=true;m.renderOrder=1;scene.add(m)}
  // terrains de sport, places, jardins
  const P=[],C=[],I=[];const AC=[[176,128,88],[98,122,66],[150,146,118],[146,138,124]].map(lin);
  for(const[k,q]of W.areas){const s=[];for(let i=0;i<q.length;i+=2)s.push(new THREE.Vector2(q[i]/10,q[i+1]/10));if(s.length<3)continue;
    const emit=(a,b,c,d)=>{const m=Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a));if(m>12&&d<7){if(m===a.distanceTo(b)){const h=a.clone().lerp(b,.5);emit(a,h,c,d+1);emit(h,b,c,d+1)}else if(m===b.distanceTo(c)){const h=b.clone().lerp(c,.5);emit(a,b,h,d+1);emit(a,h,c,d+1)}else{const h=a.clone().lerp(c,.5);emit(a,b,h,d+1);emit(h,b,c,d+1)}return}
      const o=P.length/3;for(const v of[a,b,c]){P.push(v.x,ground(v.x,v.y)+.05,v.y);C.push(...AC[k])}if((b.y-a.y)*(c.x-a.x)-(b.x-a.x)*(c.y-a.y)<0)I.push(o,o+2,o+1);else I.push(o,o+1,o+2)};
    for(const t of THREE.ShapeUtils.triangulateShape(s,[]))emit(s[t[0]],s[t[1]],s[t[2]],0)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const N=new Int8Array(P.length);for(let i=1;i<N.length;i+=3)N[i]=127;g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(C),3,true));g.setIndex(I);const m=new THREE.Mesh(g,mats.road);m.receiveShadow=true;scene.add(m);
}
// ---------- relief
export function buildTerrain(scene){
  const T=30,H=W.H,nx=W.nx,nz=W.nz,cols=[[150,142,112],[122,130,78],[84,102,56],[222,204,160],[66,62,60]],c=cols.map(a=>a.map(v=>v/255)),tmp=new THREE.Color();
  for(let cz=0;cz<nz-1;cz+=T)for(let cx=0;cx<nx-1;cx+=T){const w=Math.min(T,nx-1-cx),h=Math.min(T,nz-1-cz),p=[],n=[],k=[],idx=[];let any=false;
    for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const X=cx+i,Z=cz+j,a=Z*nx+X,y=H[a];p.push(W.x0+X*W.cell,y,W.z0+Z*W.cell);
      const dx=H[Z*nx+Math.min(nx-1,X+1)]-H[Z*nx+Math.max(0,X-1)],dz=H[Math.min(nz-1,Z+1)*nx+X]-H[Math.max(0,Z-1)*nx+X],l=Math.hypot(dx,32,dz);n.push(-dx/l,32/l,-dz/l);
      let q=c[W.G[a]];if(y<0)q=[.42,.44,.36];tmp.setRGB(q[0],q[1],q[2],THREE.SRGBColorSpace);k.push(tmp.r,tmp.g,tmp.b)}
    const s=w+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=(cz+j)*nx+cx+i;if(H[a]<-1&&H[a+1]<-1&&H[a+nx]<-1&&H[a+nx+1]<-1)continue;any=true;const b=j*s+i;idx.push(b,b+s,b+1,b+1,b+s,b+s+1)}
    if(!any)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));g.setIndex(idx);const m=new THREE.Mesh(g,mats.ground);m.receiveShadow=true;scene.add(m)}
  // le reste de l'ile, avec le Karthala
  const I=W.ile,p=[],k=[],idx=[];
  for(let j=0;j<I.nz;j++)for(let i=0;i<I.nx;i++){const x=I.bx+i*I.c,z=I.bz+j*I.c;let y=I.H[j*I.nx+i];const d=Math.min(x-W.x0,W.x1-x,z-W.z0,W.z1-z);if(d>0)y=ground(x,z)<0?-40:y-Math.min(70,6+d*.3);p.push(x,y,z);
    const t=clamp((y-1500)/700,0,1),n=((i*7349+j*9151)%97)/97;tmp.setRGB(lerp(.29,.36,t)+n*.035,lerp(.375,.33,t)+n*.035,lerp(.22,.28,t),THREE.SRGBColorSpace);k.push(tmp.r,tmp.g,tmp.b)}
  for(let j=0;j<I.nz-1;j++)for(let i=0;i<I.nx-1;i++){const b=j*I.nx+i;if(p[b*3+1]<-30&&p[b*3+4]<-30&&p[(b+I.nx)*3+1]<-30&&p[(b+I.nx)*3+4]<-30)continue;idx.push(b,b+I.nx,b+1,b+1,b+I.nx,b+I.nx+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));g.setIndex(idx);g.computeVertexNormals();scene.add(new THREE.Mesh(g,mats.solid));
}
// ---------- monuments
export function buildLandmarks(scene){
  const parts=[];const add=(g,col,m)=>{g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const c=new THREE.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');parts.push(g)};
  const M=(x,y,z,ry=0)=>new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z);
  const arcade=(w,h,n,t)=>{const s=new THREE.Shape([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]].map(a=>new THREE.Vector2(...a))),b=w/n,o=b*.36;for(let i=0;i<n;i++){const c=-w/2+b*(i+.5),y=h-.75-o*1.1,q=new THREE.Path();q.moveTo(c-o,.02);q.lineTo(c+o,.02);q.lineTo(c+o,y);q.quadraticCurveTo(c+o*.92,y+o*.75,c,y+o*1.15);q.quadraticCurveTo(c-o*.92,y+o*.75,c-o,y);q.lineTo(c-o,.02);s.holes.push(q)}return new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:5})};
  for(const L of landmarks){const p=L.p;let bi=0,bl=0;for(let i=0;i<p.length;i+=2){const j=(i+2)%p.length,l=Math.hypot(p[j]-p[i],p[j+1]-p[i+1]);if(l>bl){bl=l;bi=i}}
    const j=(bi+2)%p.length,a=Math.atan2(p[j+1]-p[bi+1],p[j]-p[bi]),C=Math.cos(a),S=Math.sin(a);let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let i=0;i<p.length;i+=2){const u=p[i]*C+p[i+1]*S,v=-p[i]*S+p[i+1]*C;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const cu=(u0+u1)/2,cv=(v0+v1)/2,x=cu*C-cv*S,z=cu*S+cv*C,w=u1-u0,d=v1-v0,old=L.k===20,fh=old?3.7:4.6,y=L.g+.25,wh=old?'#fbf8ee':'#fffdf6';L.x=x;L.z=z;L.w=w;L.d=d;
    const B=M(x,y,z,-a),loc=(lx,ly,lz,r=0)=>B.clone().multiply(M(lx,ly,lz,r)),bx=(sx,sy,sz,lx,ly,lz,c,r=0)=>add(new THREE.BoxGeometry(sx,sy,sz),c,loc(lx,ly,lz,r));
    bx(w+1.2,3,d+1.2,0,-1.5,0,'#8d877c');bx(w-4.4,fh*2,d-4.4,0,fh,0,'#cfc9b8');
    for(let f=0;f<2;f++){for(const[len,ox,oz,r]of[[w,0,d/2-.45,0],[w,0,-d/2+.45,Math.PI],[d,w/2-.45,0,Math.PI/2],[d,-w/2+.45,0,-Math.PI/2]])add(arcade(len,fh,Math.max(3,Math.round(len/2.7)),.45),wh,loc(ox,f*fh,oz,r));
      bx(w+.5,.28,d+.5,0,(f+1)*fh,0,wh);if(!f)for(const[sx,sz,ox,oz]of[[w,.12,0,d/2-.1],[w,.12,0,-d/2+.1],[.12,d,w/2-.1,0],[.12,d,-w/2+.1,0]])bx(sx,.9,sz,ox,fh+.55,oz,wh)}
    const top=fh*2+.14;for(const[len,ox,oz,ax]of[[w,0,d/2,0],[w,0,-d/2,0],[d,w/2,0,1],[d,-w/2,0,1]]){bx(ax?.3:len,.5,ax?len:.3,ox,top+.25,oz,wh);for(let s=-len/2+.5;s<len/2;s+=1.15)add(new THREE.ConeGeometry(.36,.75,4),wh,loc(ax?ox:s,top+.85,ax?s:oz,Math.PI/4))}
    const cyl=(r0,r1,h,n,X,Y,Z,c)=>add(new THREE.CylinderGeometry(r0,r1,h,n),c,loc(X,Y,Z,Math.PI/n)),dome=(r,X,Y,Z,c)=>add(new THREE.SphereGeometry(r,16,8,0,7,0,Math.PI/2).scale(1,1.15,1),c,loc(X,Y,Z));
    const mx=w/2-1.8,mz=-d/2+1.8;
    if(old){bx(3.4,top+3.4,3.4,mx,(top+3.4)/2,mz,wh);bx(4.1,.3,4.1,mx,top+3.5,mz,wh);cyl(1.35,1.5,3.6,8,mx,top+5.4,mz,wh);cyl(1.95,1.7,.3,8,mx,top+7.2,mz,wh);cyl(.95,1.05,2.2,8,mx,top+8.4,mz,wh);dome(1.1,mx,top+9.5,mz,'#eef0e6');cyl(.05,.05,1.3,5,mx,top+11.2,mz,'#c9a13b')}
    else{const s=Math.min(w,d);dome(s*.2,0,top+1,0,'#e9efe6');cyl(s*.2,s*.2,1.1,20,0,top+.5,0,wh);for(const[X,Z,H]of[[mx,mz,15]]){bx(3,top+4,3,X,(top+4)/2,Z,wh);bx(3.9,.35,3.9,X,top+4.1,Z,wh);cyl(1.15,1.35,H-5,10,X,top+4+(H-5)/2,Z,wh);cyl(2,1.4,.5,10,X,top+H-1,Z,wh);cyl(.85,.85,2.6,10,X,top+H+.5,Z,wh);dome(1.05,X,top+H+1.8,Z,'#2f7d59');cyl(.06,.06,1.6,5,X,top+H+3.7,Z,'#c9a13b')}for(const[X,Z]of[[-mx,mz],[-mx,-mz],[mx,-mz]]){cyl(.8,.8,2.4,8,X,top+1.2,Z,wh);dome(.95,X,top+2.4,Z,'#2f7d59')}}}
  let n=0;for(const g of parts)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;for(const g of parts){P.set(g.attributes.position.array,o);N.set(g.attributes.normal.array,o);C.set(g.attributes.color.array,o);o+=g.attributes.position.array.length}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));const m=new THREE.Mesh(g,mats.solid);m.castShadow=m.receiveShadow=true;scene.add(m);return m;
}

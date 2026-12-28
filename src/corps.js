// Les corps : une seule silhouette lissee (sans visage), habillee de plusieurs facons, dont les articulations plient dans la carte graphique.
// Chaque sommet porte aB = (membre, poids 1, poids 2, poids 3) ; la pose de chaque personne est une ligne de la texture uPose (voir allure.js).
import * as THREE from 'three';
import {HA,GE,CH} from './allure.js';
import {ET} from './habits.js';
const EP=1.425,EX=.182,CO=1.135,PO=.885; // epaule (hauteur, ecart), coude, poignet
const cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export const PEAUX=['#7a5038','#6b4430','#8a5c41','#5d3a29'];
export const PLACES=128,LARG=8; // personnes au plus, cases par personne
const data=new Float32Array(PLACES*LARG*4);let libre=0;
export const uPose={value:new THREE.DataTexture(data,LARG,PLACES,THREE.RGBAFormat,THREE.FloatType)};
uPose.value.minFilter=uPose.value.magFilter=THREE.NearestFilter;uPose.value.generateMipmaps=false;uPose.value.needsUpdate=true;
export const reserver=n=>{const a=libre;libre+=n;if(libre>PLACES)throw Error('trop de personnes');return a};
// ecrit une pose (objet de allure.js) dans la ligne k
export function ecrire(k,o){let i=k*LARG*4;const d=data,[g,h]=o.j,[a,b]=o.b;
  d[i++]=o.y-HA;d[i++]=o.x;d[i++]=o.lac;d[i++]=o.liste;d[i++]=o.dos;d[i++]=o.dosy;d[i++]=o.dosz;d[i++]=o.tete;
  for(const q of[g,h]){d[i++]=q[0];d[i++]=q[1];d[i++]=q[2];d[i++]=q[3]}for(const q of[a,b]){d[i++]=q[0];d[i++]=q[1];d[i++]=q[2];d[i++]=q[3]}
  d[i++]=o.tetey;d[i++]=o.pg||0;d[i++]=o.pd||0;d[i++]=o.t||0;d[i++]=o.o[0][0];d[i++]=o.o[0][1];d[i++]=o.o[1][0];d[i++]=o.o[1][1];uPose.value.needsUpdate=true}
// ---------- le calcul des articulations (repere : x a gauche, y en haut, z devant)
export const POSE_GLSL=`attribute vec4 aB;attribute float iP;uniform highp sampler2D uPose;
void rX(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c)+o;n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}
void rY(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+o;n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);}
void rZ(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z)+o;n=vec3(n.x*c-n.y*s,n.x*s+n.y*c,n.z);}
vec4 ps(int i){return texelFetch(uPose,ivec2(i,int(iP+.5)),0);}
// ou se trouve la jambe j a la profondeur k sous la hanche (avance, remontee)
vec2 axeJ(vec4 j,vec2 o,float k){float a=min(k,${(HA-GE).toFixed(3)}),b=k-a;return vec2(a*sin(j.x)+b*sin(j.x-j.y)+o.y,k-a*cos(j.x)-b*cos(j.x-j.y)+o.x);}
void articuler(inout vec3 p,inout vec3 n){int m=int(aB.x+.5);vec4 A=ps(0),B=ps(1),E=ps(6),O=ps(7);float x0=p.x;
 if(m==1||m==2){vec4 j=ps(m+1);float s=m==1?1.:-1.;vec3 h=vec3(s*.09,${HA.toFixed(3)},0.),g=vec3(s*.09,${GE.toFixed(3)},.004),c=vec3(s*.09,${CH.toFixed(3)},0.);vec2 o=m==1?O.xy:O.zw;
  if(aB.w>1.){rX(p,n,vec3(0.,.02,.125),-(m==1?E.y:E.z)*(aB.w-1.));}
  rX(p,n,c,-j.z*min(aB.w,1.));rX(p,n,g,j.y*aB.z);rX(p,n,h,-j.x*aB.y);rZ(p,n,h,j.w*aB.y);p.yz+=o;}
 else{
  if(m==3||m==4){vec4 b=ps(m+1);float s=m==3?1.:-1.;vec3 e=vec3(s*${EX.toFixed(3)},${EP.toFixed(3)},-.004),c=vec3(s*${EX.toFixed(3)},${CO.toFixed(3)},-.004);
   rX(p,n,c,-b.w*aB.z);rY(p,n,e,s*b.y*aB.y);rX(p,n,e,-b.x*aB.y);rZ(p,n,e,s*b.z*aB.y);}
  if(m==5){float w=aB.z;rX(p,n,vec3(0.,1.5,-.01),B.w*w);rY(p,n,vec3(0.,1.5,0.),-E.x*w);}
  // bas de chemise, robe : le tissu suit les deux jambes, pousse devant par celle qui avance
  if(m==0&&p.y<${(HA+.02).toFixed(3)}){float k=${(HA+.02).toFixed(3)}-p.y;vec2 l=axeJ(ps(2),O.xy,k),r=axeJ(ps(3),O.zw,k);float c=smoothstep(-.11,.11,p.x),q=smoothstep(.0,.09,abs(p.z));vec2 mo=mix(r,l,c);float hi=max(l.x,r.x),lo=min(l.x,r.x),z=mix(mo.x,p.z>0.?hi:lo,q*(p.z>0.?1.:.65));p.z+=z*.94;p.y+=max(0.,mix(mo.y,max(l.y,r.y),q*.5))*.8*(1.-aB.w);p.z+=sin(E.w*1.7+p.y*5.+x0*4.)*k*k*.012;n=normalize(n+vec3(0.,p.z>0.?-.25:.25,0.)*clamp(z*sign(p.z),0.,.5));}
  vec3 v=vec3(0.,1.02,-.01);float w=aB.y;rX(p,n,v,B.x*w);rZ(p,n,v,B.z*w);rY(p,n,v,-B.y*w);
  if(p.y>${(HA-.1).toFixed(3)}||m!=0){float u=m==0?smoothstep(${(HA-.45).toFixed(3)},${HA.toFixed(3)},p.y):1.;rZ(p,n,vec3(0.,${HA.toFixed(3)},0.),A.w*u);rY(p,n,vec3(0.),-A.z*u);}}
 p.x+=A.y;p.y+=A.x;}`;
// ---------- la couture : on enroule des anneaux autour d'un axe
const M={tissu:-6};
// version de loin : moitie moins d'anneaux et de cotes (environ 5 fois moins de triangles)
let DE_LOIN=false;export const deLoin=f=>{DE_LOIN=true;try{return f()}finally{DE_LOIN=false}};
export class Couture{constructor(fixe=0){this.fx=fixe?ET.fixe:0;this.p=[];this.c=[];this.u=[];this.b=[];this.i=[];this.no=[]}
  // anneaux [y, largeur, devant, derriere, dx, dz, carre] ; membre et poids(x,y,z) ; T : placement ; pli : ondulation du tissu
  tube(A,{seg=14,col,mat=.99,membre=0,poids,T=null,haut=true,bas=true,pli=0,np=5,bais=0,plat=null,et=0}){if(DE_LOIN){seg=Math.max(6,Math.round(seg*.45));A=A.filter((r,i)=>i%2===0||i===A.length-1);pli=0}const C=new THREE.Color(col),v=new THREE.Vector3,d0=this.p.length/3;
    const met=(x,y,z,f=1)=>{v.set(x,y,z);if(T)v.applyMatrix4(T);this.p.push(v.x,v.y,v.z);const c=plat?new THREE.Color(plat(x,y,z)||col):C;this.c.push(c.r*f,c.g*f,c.b*f);this.u.push(mat,et?et+this.fx:.01);const w=poids(v.x,v.y,v.z);this.b.push(membre,w[0],w[1]||0,w[2]||0)};
    const y0=A[0][0],y1=A[A.length-1][0];for(const[y,rx,rf,rb,dx=0,dz=0,e=1]of A)for(let s=0;s<seg;s++){const a=s/seg*Math.PI*2,sa=Math.sin(a),ca=Math.cos(a),k=pli?1+pli*Math.sin(a*np+y*9)*(1+.6*Math.sin(y*31+a*2)):1;met(dx+rx*Math.sign(ca)*Math.pow(Math.abs(ca),e)*k,y+bais*sa*(y1-y)/(y1-y0),dz+(sa>0?rf:rb)*Math.sign(sa)*Math.pow(Math.abs(sa),e)*k)}
    const mont=A[A.length-1][0]>=A[0][0];const f=(a,b,c)=>mont?this.i.push(a,c,b):this.i.push(a,b,c);
    for(let r=0;r<A.length-1;r++)for(let s=0;s<seg;s++){const a=d0+r*seg+s,b=d0+r*seg+(s+1)%seg,c=a+seg,d=b+seg;f(a,b,c);f(b,d,c)}
    const bout=(r,s)=>{const[y,,,,dx=0,dz=0]=A[r],o=this.p.length/3;met(dx,y,dz);for(let q=0;q<seg;q++){const a=d0+r*seg+q,b=d0+r*seg+(q+1)%seg;s?f(o,a,b):f(o,b,a)}};if(bas)bout(0,mont);if(haut)bout(A.length-1,!mont);return this}
  // forme toute faite de three.js
  forme(g,col,T,{mat=.99,membre=0,poids,et=0}){if(DE_LOIN){g.computeBoundingSphere();if(g.boundingSphere.radius<.03)return this;if(g.type==='SphereGeometry'){const q=g.parameters;g=new THREE.SphereGeometry(q.radius,7,5,q.phiStart,q.phiLength,q.thetaStart,q.thetaLength)}}const C=new THREE.Color(col),v=new THREE.Vector3,d=this.p.length/3,P=g.attributes.position;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(T);this.p.push(v.x,v.y,v.z);this.c.push(C.r,C.g,C.b);this.u.push(mat,et?et+this.fx:.01);const w=poids(v.x,v.y,v.z);this.b.push(membre,w[0],w[1]||0,w[2]||0)}const I=g.index;for(let i=0;i<(I?I.count:P.count);i++)this.i.push(d+(I?I.getX(i):i));return this}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('aB',new THREE.Float32BufferAttribute(this.b,4));g.setIndex(this.i);g.computeVertexNormals();return g}}
const Tm=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),Array.isArray(s)?new THREE.Vector3(...s):new THREE.Vector3(s,s,s));
// ---------- poids
const pJ=(x,y)=>[1-ss(HA-.05,HA+.05,y)*.75,1-ss(GE-.055,GE+.055,y),1-ss(CH-.01,CH+.04,y)],pB=(x,y)=>[1-ss(EP-.05,EP+.05,y)*.6,1-ss(CO-.045,CO+.045,y)],pD=(x,y)=>[ss(.96,1.3,y)],pT=(x,y)=>[1,ss(1.45,1.56,y)];
// ---------- morceaux du corps
function jambe(K,s,o){const f=o.fin?.8:1,X=s*.09,J=o.jambe,W={membre:s>0?1:2,poids:pJ};
  if(J){K.tube([[.955,.078,.086,.098],[.88,.082,.087,.1],[.78,.079,.084,.089],[.66,.07,.074,.076],[.56,.061,.066,.063],[.505,.059,.066,.056],[.44,.057,.059,.063],[.36,.06,.057,.071],[.28,.058,.055,.065],[.19,.055,.054,.057],[.12,.056,.06,.058],[.094,.059,.068,.06]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,X,(r[0]<.45&&r[0]>.2?-.004:0),.92]),{...W,seg:o.fin?10:14,col:J,et:ET.jean,pli:.022,np:3,bas:false})}
  if(o.peauJ)K.tube([[o.peauJ,.055,.05,.06],[.36,.05,.045,.064],[.27,.044,.04,.054],[.17,.033,.034,.036],[.1,.031,.034,.036],[.06,.031,.036,.036]].map(r=>[...r,X]),{...W,seg:10,col:o.peau,et:ET.peau,bas:false});
  // chaussure : le long du pied ; poids 3 au-dela de 1 = la pointe plie
  const pC=(x,y,z)=>[1,1,1+ss(.1,.14,z)],S=o.semelle||'#efece4',C=o.chauss||'#2a2624',R=(z,w,h,b)=>[z,w,h-b,.012,0,b+.0,.8],TT=Tm(X,0,0,Math.PI/2,0,0,[1,1,-1]);
  if(o.sandale){K.tube([[-.068,.026,.012,.01],[-.05,.036,.012,.01],[.03,.036,.012,.01],[.12,.046,.012,.01],[.165,.042,.012,.01],[.19,.022,.012,.01]].map(r=>[r[0],r[1],r[2],r[3],0,.01,.7]),{membre:W.membre,poids:pC,seg:12,col:'#3b2719',T:TT});
    K.tube([[-.06,.02,.03,.012],[-.045,.03,.05,.014],[.0,.031,.062,.014],[.06,.036,.045,.014],[.12,.042,.026,.014],[.16,.036,.02,.012],[.182,.02,.012,.01]].map(r=>[r[0],r[1],r[2],r[3],0,.03,.9]),{membre:W.membre,poids:pC,seg:12,col:o.peau,et:ET.peau,T:TT});K.tube([[.07,.043,.05,.01],[.095,.045,.043,.01]].map(r=>[...r,0,.03]),{membre:W.membre,poids:pC,seg:12,col:C,T:TT,haut:false,bas:false})}
  else{K.tube([[-.076,.03,.016,.015],[-.066,.04,.016,.015],[.02,.04,.016,.015],[.11,.05,.016,.015],[.165,.047,.016,.015],[.195,.03,.018,.01],[.204,.012,.018,.006]].map(r=>[r[0],r[1],r[2],r[3],0,.015,.62]),{membre:W.membre,poids:pC,seg:14,col:S,et:ET.semelle,T:TT});
    K.tube([[-.072,.022,.06,.0],[-.06,.034,.078,.0],[-.02,.038,.088,.0],[.03,.038,.08,.0],[.075,.041,.056,.0],[.12,.045,.04,.0],[.165,.041,.034,.0],[.19,.027,.024,.0],[.2,.01,.012,.0]].map(r=>[r[0],r[1],r[2],.004,0,.024,.85]),{membre:W.membre,poids:pC,seg:14,col:C,et:ET.chaussure,T:TT})}}
function main(K,s,o,W){const X=s*EX,p=o.peau,f=o.fin?.88:1; // paume tournee vers la cuisse, doigts un peu replies
  K.tube([[PO+.012,.02,.026,.026],[PO-.02,.0205,.03,.03],[PO-.055,.0185,.041,.037],[PO-.092,.0165,.042,.039],[PO-.102,.013,.037,.035]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,X]),{...W,seg:10,col:p,et:ET.peau});
  for(let d=0;d<4;d++){const z=.031-d*.0205,l=[.072,.082,.077,.06][d]*f,r=.0092*f,q=.006+d*.004;K.tube([[PO-.088,r,r,r,0,0],[PO-.095-l*.45,r,r,r,-s*q*.7,0],[PO-.095-l*.8,r*.92,r*.92,r*.92,-s*(q+.012),0],[PO-.095-l,r*.5,r*.5,r*.5,-s*(q+.022),0]].map(a=>[a[0],a[1],a[2],a[3],X+a[4],z*f]),{...W,seg:6,col:p,et:ET.peau})}
  K.tube([[PO-.022,.011,.012,.012,0,.02],[PO-.055,.0115,.012,.012,-s*.008,.044],[PO-.085,.0095,.01,.01,-s*.012,.056],[PO-.104,.005,.005,.005,-s*.014,.06]].map(a=>[a[0],a[1]*f,a[2]*f,a[3]*f,X+a[4],a[5]*f]),{...W,seg:7,col:p,et:ET.peau})}
function bras(K,s,o){const X=s*EX,W={membre:s>0?3:4,poids:pB},f=o.fin?.86:1,g=o.manche,c=o.haut,m=o.matH||.99;
  if(g==='longue')K.tube([[EP+.03,.022,.03,.034,-s*.06],[EP+.02,.042,.046,.052,-s*.041],[EP-.002,.052,.055,.061,-s*.019],[EP-.045,.054,.06,.064,-s*.006],[1.33,.056,.061,.062,-s*.002],[1.22,.056,.059,.057],[1.14,.053,.057,.053],[1.06,.052,.057,.052],[.96,.05,.055,.05],[.905,.05,.055,.05],[.9,.044,.048,.044]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,X+(r[4]||0),-.004]),{...W,seg:12,col:c,et:o.et||ET.maille,pli:.03,np:3,bas:true});
  else{K.tube([[EP+.03,.022,.03,.034,-s*.06],[EP+.02,.042,.046,.052,-s*.041],[EP-.002,.052,.055,.061,-s*.019],[EP-.045,.054,.059,.063,-s*.006],[1.33,.055,.058,.061,-s*.002],[1.265,.061,.062,.062],[1.225,.063,.064,.063],[1.222,.055,.056,.055]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,X+(r[4]||0),-.004]),{...W,seg:12,col:c,et:o.et||ET.maille,pli:.02,np:3,bas:true});
    K.tube([[1.3,.044,.047,.047],[1.2,.041,.045,.043],[1.135,.037,.038,.039],[1.07,.0395,.042,.04],[1.0,.034,.037,.035],[.93,.026,.029,.028],[.875,.0205,.026,.026]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,X,-.004]),{...W,seg:10,col:o.peau,et:ET.peau,haut:false,bas:false})}
  if(g==='longue')K.tube([[.96,.027,.03,.029],[.875,.0205,.026,.026]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,X,-.002]),{...W,seg:10,col:o.peau,et:ET.peau,haut:false,bas:false});main(K,s,o,W)}
const TORSE=[[.862,.186,.128,.139],[.875,.188,.13,.141],[.92,.184,.126,.137],[.98,.171,.118,.121],[1.06,.159,.114,.108],[1.14,.161,.116,.108],[1.22,.17,.122,.117],[1.3,.18,.122,.126],[1.365,.188,.113,.127],[1.405,.186,.098,.12],[1.434,.164,.083,.106],[1.456,.126,.07,.09],[1.474,.088,.061,.073],[1.487,.066,.057,.062]];
function torse(K,o){const f=o.fin?.88:1,m={membre:0,poids:pD,col:o.haut,et:o.et||ET.maille};
  if(o.robe){const L=o.robe;K.tube(L.map(r=>[r[0],r[1],r[2],r[3],0,0,.95]).concat(TORSE.filter(r=>r[0]>1.03).map(r=>[r[0],r[1]*f*1.03,r[2]*f*1.04,r[3]*f*1.03,0,-.006])),{...m,seg:36,pli:.026,np:8,haut:false,bas:false});K.tube([[L[0][0],L[0][1]*.985,L[0][2]*.985,L[0][3]*.985],[L[0][0]+.3,L[1][1]*.93,L[1][2]*.93,L[1][3]*.93]].reverse(),{...m,seg:26,haut:false,bas:false})}
  else K.tube(TORSE.map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,0,-.006]),{...m,seg:22,pli:.011,np:5,haut:false});
  if(o.boutons){for(let i=0;i<6;i++)K.forme(new THREE.SphereGeometry(.0065,6,5),'#d9d2c0',Tm(0,1.41-i*.085,(.098+(i===0?-.004:i<4?.02:.018))-(i>3?.004:0),0,0,0,[1,1,.5]),{membre:0,poids:pD})}
  // col
  if(o.col)K.tube([[1.462,.082,.07,.072],[1.495,.069,.061,.062],[1.502,.064,.056,.057]].map(r=>[...r,0,-.004]),{membre:0,poids:pD,col:o.col,et:o.et||0,seg:16,haut:false,bas:false,bais:-.012});
  else K.tube([[1.474,.076,.064,.068],[1.488,.067,.057,.061]].map(r=>[...r,0,-.005]),{...m,seg:16,haut:false,bas:false,bais:-.006})}
// tete : un volume juste, laisse sans traits
const CRANE=[[1.522,.022,.03,.02,0,.045],[1.532,.044,.048,.05,0,.026],[1.55,.056,.066,.07,0,.013],[1.575,.0635,.081,.083,0,.004],[1.605,.0685,.0885,.091,0,0],[1.64,.0725,.0915,.0975],[1.675,.0735,.0905,.099],[1.705,.0695,.084,.094],[1.73,.0585,.069,.08],[1.746,.041,.048,.058],[1.753,.02,.022,.03]];
function tete(K,o){const p=o.peau,W={membre:5,poids:pT},f=o.fin?.95:1;K.tube([[1.44,.066,.055,.066,0,-.012],[1.475,.056,.05,.058,0,-.01],[1.51,.052,.049,.055,0,-.004],[1.56,.051,.052,.056,0,-.002]].map(r=>[r[0],r[1]*f,r[2]*f,r[3]*f,r[4],r[5]]),{...W,seg:14,col:p,et:ET.peau,haut:false,bas:false});
  K.tube(CRANE,{...W,seg:20,col:p,et:ET.peau});for(const s of[1,-1])if(!o.voile)K.forme(new THREE.SphereGeometry(.024,8,7),p,Tm(s*.0735,1.622,-.006,0,s*.25,0,[.34,1.25,.72]),{...W,et:ET.peau});
  if(o.cheveux)K.tube([[1.628,.0745,.09,.0995,0,-.004],[1.655,.0785,.0965,.1055],[1.685,.0785,.097,.106],[1.712,.0745,.0915,.101],[1.735,.0645,.078,.088],[1.753,.0465,.056,.066],[1.764,.026,.031,.038],[1.767,.01,.012,.015]].map(r=>[...r]),{...W,seg:20,col:o.cheveux,et:ET.cheveux,bas:false,bais:.026,pli:.006,np:7})}
// ---------- les personnes
const NOIR='#14100e';
export function joueur(casque=false){const K=new Couture(1),o={peau:PEAUX[0],haut:'#f3f1ea',manche:'courte',jambe:'#2c3c58',chauss:'#e9e6df',semelle:'#ffffff',cheveux:NOIR};for(const s of[1,-1]){jambe(K,s,o);bras(K,s,o)}torse(K,o);tete(K,o);
  // sac a dos de livreur
  const W={membre:0,poids:pD};K.tube([[1.03,.13,.05,.06],[1.06,.142,.06,.075],[1.2,.145,.062,.085],[1.33,.135,.055,.075],[1.385,.105,.04,.05]].map(r=>[...r,0,-.165,.62]),{...W,seg:20,col:'#c2452d',et:ET.sac});K.tube([[1.07,.1,.03,.028],[1.18,.1,.032,.03]].map(r=>[...r,0,-.238,.6]),{...W,seg:12,col:'#a33722'});
  for(const s of[1,-1])K.tube([[1.09,.016,.006,.006,s*.122,.076],[1.2,.018,.006,.006,s*.118,.092],[1.32,.019,.006,.006,s*.112,.095],[1.4,.02,.006,.006,s*.105,.078],[1.452,.02,.01,.01,s*.098,.03],[1.45,.02,.01,.01,s*.098,-.05],[1.39,.02,.008,.008,s*.1,-.115]],{...W,seg:8,col:'#33302e'});if(casque){const H={membre:5,poids:pT,seg:22};K.tube([[1.55,.098,.05,.118,0,-.008],[1.6,.108,.07,.13,0,-.006],[1.65,.112,.1,.134,0,-.004],[1.7,.108,.122,.13],[1.745,.09,.104,.11],[1.775,.06,.07,.076],[1.79,.022,.026,.03]],{...H,col:'#1f7a4d',mat:-4,bas:false,bais:.012});K.tube([[1.595,.1,.118,.06,0,.004],[1.65,.108,.134,.06,0,.004],[1.7,.106,.13,.06,0,.002]],{...H,col:'#26333b',mat:-5,haut:false,bas:false})}
  return K.geo()}
export function jeune(){const K=new Couture,o={peau:PEAUX[1],haut:'#ffffff',manche:'courte',jambe:'#2b3a55',chauss:'#d9d6cf',semelle:'#f4f2ec',cheveux:NOIR};for(const s of[1,-1]){jambe(K,s,o);bras(K,s,o)}torse(K,o);tete(K,o);return K.geo()}
const KANDU=[[.13,.215,.175,.185],[.17,.212,.17,.18],[.5,.195,.15,.16],[.8,.183,.133,.143],[.95,.177,.125,.134]];
export function homme(){const K=new Couture,o={peau:PEAUX[0],haut:'#ffffff',manche:'longue',peauJ:.45,sandale:true,et:ET.kandu,chauss:'#4a3020',robe:KANDU,boutons:true,col:'#fbf9f2'};for(const s of[1,-1]){jambe(K,s,o);bras(K,s,o)}torse(K,o);tete(K,o);
  // kofia brodee
  K.tube([[1.655,.0785,.0955,.1045,0,-.002],[1.70,.0795,.0965,.1045],[1.757,.0765,.0925,.1],[1.766,.07,.085,.092],[1.768,.02,.025,.028]],{membre:5,poids:pT,seg:26,col:'#f4ebd3',et:ET.kofia,bas:false,bais:.012});return K.geo()}
const SALUVA=[[.055,.225,.18,.19],[.09,.222,.177,.187],[.35,.205,.162,.172],[.62,.196,.15,.165],[.82,.19,.137,.155],[.95,.18,.126,.143]];
function dame(K,panier){const o={fin:true,peau:PEAUX[2],haut:'#ffffff',et:ET.robe,manche:'longue',peauJ:.4,sandale:true,chauss:'#5a3a26',robe:SALUVA,voile:true};for(const s of[1,-1]){jambe(K,s,o);bras(K,s,o)}torse(K,o);tete(K,o);
  // voile : la tete, puis le drape sur les epaules et la poitrine
  K.tube([[1.5,.075,.03,.088,0,-.012],[1.54,.079,.04,.1,0,-.012],[1.59,.084,.058,.109,0,-.01],[1.64,.0875,.078,.1135,0,-.006],[1.69,.0865,.096,.111],[1.73,.0745,.087,.0965],[1.758,.053,.062,.071],[1.77,.022,.026,.03]],{membre:5,poids:pT,seg:22,col:'#ffffff',et:ET.voile,bas:false,pli:.008,np:6});
  K.tube([[1.09,.2,.128,.15],[1.12,.206,.134,.156],[1.22,.212,.146,.158],[1.32,.216,.142,.156],[1.4,.205,.12,.142],[1.45,.165,.1,.122],[1.485,.112,.086,.1],[1.52,.079,.066,.09],[1.55,.076,.045,.098]].map(r=>[...r,0,-.006]),{membre:0,poids:(x,y)=>[ss(.96,1.3,y)],seg:30,col:'#ffffff',et:ET.voile,pli:.03,np:5,haut:false,bas:false});
  if(panier){const W={membre:5,poids:pT};K.tube([[1.765,.085,.085,.085],[1.785,.09,.09,.09],[1.8,.08,.08,.08]],{...W,seg:14,col:'#e8dcc0'});K.tube([[1.79,.15,.15,.15],[1.82,.21,.21,.21],[1.9,.265,.265,.265],[1.915,.27,.27,.27],[1.905,.25,.25,.25],[1.86,.22,.22,.22]],{...W,seg:22,col:'#b8763c',pli:.012,np:11});const F=['#e3a22c','#f0cf3a','#7aa336','#d8602a'];for(let i=0;i<11;i++)K.forme(new THREE.IcosahedronGeometry(.066,1),F[i%4],Tm(Math.cos(i*2.4)*(i?.09+.012*i:0),1.93-(i>5?.012:0),Math.sin(i*2.4)*(i?.09+.012*i:0)),W)}return K}
export const femme=()=>dame(new Couture).geo(),porteuse=()=>dame(new Couture,true).geo();

// une personne seule (le joueur, un pilote) : son propre corps et sa propre ligne de pose
export function personne(geo,mat,ombre){const g=geo,k=reserver(1),m=new THREE.InstancedMesh(g,mat,1);g.setAttribute('iP',new THREE.InstancedBufferAttribute(new Float32Array([k]),1));m.setMatrixAt(0,new THREE.Matrix4);m.setColorAt(0,new THREE.Color(1,1,1));m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.customDepthMaterial=ombre;m.poser=o=>ecrire(k,o);return m}

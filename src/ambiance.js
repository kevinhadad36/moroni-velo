// Ambiance : le soleil avance, le ciel, la mer, l'air et les lampes suivent. Averses, particules, oiseaux.
import * as THREE from 'three';
import {W,ground,clamp,lerp,smooth,rng,Hash,occAt} from './util.js';
import {U,nearRoad} from './city.js';
import {cloudTex} from './textures.js';
import {FX,FXU} from './fx.js';
export const SUN=new THREE.Vector3(-.62,.6,.36).normalize();
const f=x=>({value:x}),v3=(a=0,b=0,c=0)=>({value:new THREE.Vector3(a,b,c)});
// ciel : zénith, milieu, horizon ; soleil ; hémisphère (ciel, sol)
const C={Z:v3(),M:v3(),H:v3(),S:v3(),G:v3(),jour:f(1),gris:f(0),disque:f(1)};
//   heure  zénith            milieu           horizon          lumière          force hémi-ciel        hémi-sol         force expo nuit  air
const K=[
  [0,   [.005,.009,.026],[.010,.018,.045],[.022,.032,.058],[.55,.68,1.0],.75,[.34,.44,.80],[.20,.21,.28],1.0,1.32,1,  .00010],
  [4.9, [.006,.012,.034],[.014,.022,.055],[.035,.040,.070],[.55,.68,1.0],.65,[.34,.44,.80],[.20,.21,.28],1.0,1.32,1,  .00012],
  [5.6, [.030,.060,.170],[.170,.180,.300],[.560,.330,.260],[1.0,.45,.25],0.0,[.50,.52,.78],[.26,.22,.22],.90,1.18,.7, .00016],
  [6.4, [.060,.150,.400],[.330,.420,.560],[.900,.620,.420],[1.0,.56,.30],2.2,[.62,.70,.92],[.42,.34,.27],1.25,1.06,.08,.00017],
  [8,   [.080,.230,.530],[.300,.530,.770],[.640,.690,.700],[1.0,.80,.58],3.9,[.70,.82,.98],[.56,.48,.38],1.25,1.05,0,  .00010],
  [11,  [.085,.250,.560],[.300,.560,.800],[.540,.650,.720],[1.0,.90,.75],4.3,[.70,.83,.98],[.60,.52,.40],1.35,1.02,0,  .00007],
  [15,  [.085,.250,.560],[.300,.560,.800],[.550,.650,.715],[1.0,.84,.62],4.2,[.70,.83,.98],[.60,.52,.40],1.35,1.04,0,  .00007],
  [16.8,[.070,.200,.460],[.400,.500,.610],[.900,.700,.480],[1.0,.66,.36],3.9,[.70,.74,.90],[.56,.44,.32],1.20,1.08,0,  .00011],
  [17.7,[.050,.110,.300],[.500,.360,.370],[1.02,.500,.230],[1.0,.44,.18],2.5,[.68,.60,.76],[.46,.32,.25],1.15,1.10,.18,.00015],
  [18.4,[.022,.045,.140],[.240,.150,.240],[.560,.240,.190],[1.0,.32,.14],0.0,[.48,.44,.74],[.24,.19,.21],.85,1.20,.72,.00015],
  [19.3,[.006,.012,.034],[.014,.022,.055],[.040,.040,.075],[.55,.68,1.0],.65,[.34,.44,.80],[.20,.21,.28],1.0,1.32,1,  .00011],
  [24,  [.005,.009,.026],[.010,.018,.045],[.022,.032,.058],[.55,.68,1.0],.75,[.34,.44,.80],[.20,.21,.28],1.0,1.32,1,  .00010]];
const HEURES={matin:7.2,jour:14.6,coucher:17.55,nuit:21},JOURNEE=24*60; // une journée du jeu dure 24 minutes

const CIEL=(env)=>`varying vec3 d;uniform sampler2D uC;uniform float uT,uNt,uGr,uDi;uniform vec3 uS,uZ,uM,uH,uSc,uG;
float hs(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
void main(){vec3 n=normalize(d);float h=max(n.y,0.);float s=max(dot(n,uS),0.);
vec3 hz=mix(uH,uH*vec3(1.25,.95,.8)+uSc*.04,pow(max(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(uS.x,0.,uS.z))),0.),3.)*smoothstep(.75,.1,uS.y)*(1.-uNt));
vec3 c=mix(hz,uM,smoothstep(0.,.24,h));c=mix(c,uZ,smoothstep(.14,.9,h));
c+=uSc*(pow(s,7.)*.05+pow(s,60.)*.12)*(1.-uGr);
${env?'':`c+=uSc*mix(smoothstep(.99935,.9997,s)*12.,smoothstep(.99965,.9998,s)*5.,uNt)*uDi*(1.-uGr);
if(uNt>.05&&n.y>.02){vec3 q=n*170.,i=floor(q);float r=hs(i);vec3 o=fract(q)-.5;c+=vec3(.8,.9,1.)*step(.985,r)*smoothstep(.32,.0,length(o))*(.5+.5*sin(uT*2.+r*900.))*uNt*uNt*(1.-uGr)*smoothstep(.02,.25,n.y)*1.3;}`}
if(n.y>.015){vec2 q=n.xz/(n.y+.16);float a=texture2D(uC,q*.13+uT*.0009).a,b=texture2D(uC,q*.31-uT*.0006).a,e=texture2D(uC,(q+uS.xz*.12)*.13+uT*.0009).a;
 float k=smoothstep(mix(.25,-.35,uGr),mix(.95,.3,uGr),a*.75+b*.4)*smoothstep(.015,.16,n.y)*mix(.88,.97,uGr);
 float li=clamp(1.05-a*.55+(a-e)*.9+pow(s,4.)*.35,0.,1.);
 vec3 amb=mix(uM,uH,.5)*.9,lum=amb*.75+uSc*.26;vec3 nu=mix(amb*.78,lum,li);nu=mix(nu,amb*mix(.75,1.02,li),uGr);nu+=uSc*pow(s,12.)*.3*(1.-k)*(1.-uGr);c=mix(c,nu,k);}
${env?'c=mix(uG,c,smoothstep(-.1,.02,n.y));':''}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
const VC='varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}';
export function creerCiel(){const ct=cloudTex(),un=()=>({uC:f(ct),uT:U.time,uS:{value:SUN},uZ:C.Z,uM:C.M,uH:C.H,uSc:C.S,uG:C.G,uNt:FXU.nuit,uGr:C.gris,uDi:C.disque});
  const mk=e=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:un(),vertexShader:VC,fragmentShader:CIEL(e)}));o.frustumCulled=false;o.renderOrder=-10;return o};
  const ciel=mk(false);ciel.userData.env=mk(true);return ciel}
export function creerMer(lac){
  const d=new Uint16Array(W.nx*W.nz);for(let i=0;i<d.length;i++)d[i]=THREE.DataUtils.toHalfFloat(W.quai?W.quai.prof(i):W.H[i]);const t=new THREE.DataTexture(d,W.nx,W.nz,THREE.RedFormat,THREE.HalfFloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;
  const m=new THREE.ShaderMaterial({uniforms:{uN:U.noise,uT:U.time,uD:f(t),uS:{value:SUN},uH:C.H,uM:C.M,uSc:C.S,uJ:C.jour,uGr:C.gris,uAir:FXU.air,uNt:FXU.nuit,uRef:FXU.ref,uRefM:FXU.refM,uRefY:FXU.refY,uRefOn:FXU.refOn,uB:{value:new THREE.Vector4(W.x0-8,W.z0-8,W.nx*W.cell,W.nz*W.cell)}},
    vertexShader:'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`varying vec3 p;uniform sampler2D uN,uD,uRef;uniform float uT,uJ,uGr,uAir,uNt,uRefY,uRefOn;uniform mat4 uRefM;uniform vec3 uS,uH,uM,uSc;uniform vec4 uB;void main(){vec3 v=cameraPosition-p;float D=length(v);v/=D;
vec2 q=(p.xz-uB.xy)/uB.zw;float dep=40.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)dep=-texture2D(uD,q).r;
// trois tailles de vagues : houle, clapot, rides
vec2 a=texture2D(uN,p.xz*.031+uT*vec2(.011,.017)).ba+texture2D(uN,p.zx*.083-uT*vec2(.021,.013)).ba+texture2D(uN,p.xz*.0047+uT*.002).ba-1.505;
vec2 r2=(texture2D(uN,p.xz*.31+uT*vec2(.05,-.04)).ba-.502)*smoothstep(60.,5.,D);a+=r2*.8;float f=1./(1.+D*.0022);
vec3 n=normalize(vec3(a.x*.42*f,1.,a.y*.42*f));float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.);
float big=texture2D(uN,p.xz*.0011+uT*.0003).g;
vec3 c=mix(vec3(.09,.52,.50),vec3(.012,.19,.31),smoothstep(.4,7.,dep));c=mix(c,vec3(.008,.085,.19),smoothstep(6.,28.,dep));c*=(.85+.35*big)*uJ;c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.8,1.,1.05),uGr*.5);
// crêtes translucides à contre-jour
c+=vec3(.05,.35,.3)*uSc*pow(max(dot(-v,uS),0.),3.)*max(a.x+a.y,0.)*.35*f;
vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 sk=mix(uH,uM,smoothstep(0.,.45,r.y));sk+=uSc*pow(max(dot(r,uS),0.),8.)*.12*(1.-uGr);
if(uRefOn>0.&&uRefY<.5&&D<400.){vec4 m=uRefM*vec4(p.x,0.,p.z,1.);vec2 u=m.xy/m.w+n.xz*vec2(.12,.2);vec3 rf=texture2D(uRef,clamp(u,.002,.998)).rgb;sk=mix(sk,min(rf,vec3(6.)),smoothstep(400.,220.,D));}
c=mix(c,sk,min(fr,.85));
float sp=pow(max(dot(r,uS),0.),mix(260.,90.,smoothstep(100.,2500.,D)));c+=uSc*sp*mix(3.2,1.,uNt)*(1.-uGr);
// écume qui avance et se retire sur la plage, moutons au large
float w=texture2D(uN,p.xz*.06+uT*.01).r,w2=texture2D(uN,p.xz*.23-uT*.02).r;float ly=dep+sin(uT*.8+w*5.)*.12;float fo=smoothstep(.3,.02,ly)*(.35+.9*w2)+smoothstep(.09,.0,abs(ly-.55-.25*w))*smoothstep(.45,.75,w2)*.7;
fo+=smoothstep(.72,.86,w*.6+big*.5+w2*.12)*.35*f*smoothstep(900.,200.,D);c=mix(c,(uSc*.35+uH*.55)*.95,clamp(fo,0.,1.)*.8);
float fS=max(dot(-v,uS),0.);c=mix(c,uH+uSc*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-D*uAir));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});if(lac){/* lac de montagne : la meme eau, sans maree ni reflet de la mer */m.uniforms={...m.uniforms,uRefOn:{value:0}};m.fragmentShader=m.fragmentShader.replace('float dep=40.;','float dep=2.4;').replace('dep=-texture2D(uD,q).r;','dep=2.4;').replace('min(fr,.85)','min(fr,.38)');const s=new THREE.Shape(),P=lac[1];for(let i=0;i<P.length;i+=2)i?s.lineTo(P[i],-P[i+1]):s.moveTo(P[i],-P[i+1]);const o=new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI/2),m);o.position.y=lac[0];return o}
  const o=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),m);o.scale.set(9e4,1,9e4);o.frustumCulled=false;return o}

export function initAmbiance({renderer,scene,camera,sun,hemi,ciel}){
  let heure=9,pluie=0,cible=0,tPluie=150+Math.random()*200,mouille=0,tSoleil=9,premier=true;const pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();es.add(ciel.userData.env);
  const a3=(o,a,b,t)=>o.set(lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)),P={sunI:3.5,hemiI:1.8,expo:1};const hs=new THREE.Vector3(),hg=new THREE.Vector3(),gr=new THREE.Vector3();
  function soleilA(h){ // lever à l'est (6 h), coucher à l'ouest sur la mer (18 h) ; la nuit, c'est la lune
    const nu=h<5.6||h>18.4;if(nu)return SUN.set(.42,.72,.38).normalize();const a=(clamp(h,6,18.1)-6)/12*Math.PI;return SUN.set(Math.cos(a),Math.max(.045,Math.sin(a)*.95),.38).normalize()}
  function appliquer(h){let i=0;while(i<K.length-2&&K[i+1][0]<=h)i++;const A=K[i],B=K[i+1],t=clamp((h-A[0])/(B[0]-A[0]),0,1),n=j=>lerp(A[j],B[j],t),p=pluie;
    a3(C.Z.value,A[1],B[1],t);a3(C.M.value,A[2],B[2],t);a3(C.H.value,A[3],B[3],t);a3(C.S.value,A[4],B[4],t);const I=n(5);a3(hs,A[6],B[6],t);a3(hg,A[7],B[7],t);
    const l=C.M.value.dot(gr.set(.25,.55,.2))*.55+C.H.value.dot(gr)*.35;gr.set(l*.94,l,l*1.05); // ciel gris pendant l'averse
    C.Z.value.lerp(gr,p*.85);C.M.value.lerp(gr,p*.8);C.H.value.lerp(gr,p*.75);
    P.sunI=I*(1-p*.86);P.hemiI=n(8)*(1+p*.12);P.expo=n(9);FXU.nuit.value=clamp(n(10)+p*.18,0,1);FXU.air.value=n(11)+p*.0011;C.gris.value=p;C.jour.value=clamp((hs.y*n(8))/1.12,.03,.8)*(1-.78*clamp(n(10),0,1));
    sun.color.setRGB(C.S.value.x,C.S.value.y,C.S.value.z);sun.intensity=P.sunI;hemi.color.setRGB(hs.x,hs.y,hs.z);hemi.groundColor.setRGB(hg.x,hg.y,hg.z);hemi.intensity=P.hemiI;
    const k=clamp(I/3.9,0,1);C.S.value.multiplyScalar(k*3*(1-p*.8));FXU.sunC.value.copy(C.S.value).multiplyScalar(.5);C.G.value.set(hg.x,hg.y,hg.z).multiplyScalar(P.hemiI*.2);
    scene.fog.color.setRGB(C.H.value.x,C.H.value.y,C.H.value.z);renderer.toneMappingExposure=P.expo}
  // reflets du ciel : preparés une fois au chargement pour chaque moment (les recalculer en roulant ferait un à-coup)
  const CIELS=[[0,0],[5.7,0],[6.5,0],[8.5,0],[13,0],[16.9,0],[17.8,0],[18.5,0],[13,1],[21,1]],envs=[];
  function preparer(){const h0=heure,p0=pluie;for(const[h,p]of CIELS){pluie=p;soleilA(h);appliquer(h);envs.push(pm.fromScene(es,0,.1,10).texture)}pluie=p0;heure=h0;soleilA(h0);appliquer(h0);pm.dispose()}
  function reflets(){if(!FX.matiere||!envs.length){scene.environment=null;return}let b=0,bd=1e9;CIELS.forEach(([h,p],i)=>{let d=Math.abs(h-heure);d=Math.min(d,24-d)+(Math.abs(p-(pluie>.5?1:0)))*30;if(d<bd){bd=d;b=i}});scene.environment=envs[b]}
  // ----- pluie : traits qui tombent autour de la caméra, calculés par la carte graphique
  const ND=1400,pos=new Float32Array(ND*6),r=rng(12);for(let i=0;i<ND;i++){const x=r()*24,y=r()*14,z=r()*24;pos.set([x,y,z,x,y,z],i*6)}const ends=new Float32Array(ND*2);for(let i=0;i<ND;i++)ends[i*2+1]=1;
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('e',new THREE.BufferAttribute(ends,1));
  const gouttes=new THREE.LineSegments(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.time,uP:FXU.pluie,uH:C.H,uSc:C.S},vertexShader:`attribute float e;uniform float uT,uP;varying float vA;void main(){vec3 b=vec3(24.,14.,24.);vec3 q=position;q.y-=uT*(11.+fract(position.x*7.)*4.);q.x+=uT*1.6;vec3 o=cameraPosition-b*.5;q=o+mod(q-o,b);vA=(1.-e)*uP*smoothstep(12.,6.,length(q.xz-cameraPosition.xz));q+=vec3(-.09,.62,0.)*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,fragmentShader:`uniform vec3 uH;varying float vA;void main(){gl_FragColor=vec4(uH*1.2+.06,vA*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));gouttes.frustumCulled=false;gouttes.visible=false;gouttes.renderOrder=6;scene.add(gouttes);
  // ----- particules douces : poussière, embruns, fumée
  const NP=220,pp=new Float32Array(NP*3),pc=new Float32Array(NP*4),ps=new Float32Array(NP),L=[];for(let i=0;i<NP;i++)L.push({t:9,d:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:1,g:0,c:[1,1,1],a:0});let ip=0;
  const qg=new THREE.BufferGeometry();qg.setAttribute('position',new THREE.BufferAttribute(pp,3));qg.setAttribute('c',new THREE.BufferAttribute(pc,4));qg.setAttribute('s',new THREE.BufferAttribute(ps,1));
  const nuage=new THREE.Points(qg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uH:C.H,uS:C.S,uE:f(800),uJ:C.jour},vertexShader:`attribute vec4 c;attribute float s;uniform float uE;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uE*s/max(.4,-m.z),220.);vC.a*=smoothstep(.5,2.,-m.z);}`,fragmentShader:`uniform vec3 uH,uS;uniform float uJ;varying vec4 vC;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(q));gl_FragColor=vec4(vC.rgb*(uH*.7+uS*.22+.02),vC.a*a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));nuage.frustumCulled=false;nuage.renderOrder=5;scene.add(nuage);
  const jeter=(x,y,z,vx,vy,vz,d,s,g,c,a)=>{const p=L[ip=(ip+1)%NP];Object.assign(p,{t:0,d,x,y,z,vx,vy,vz,s,g,c,a})};
  // ----- oiseaux le jour, roussettes au crépuscule
  const NB=14,og=new THREE.InstancedBufferGeometry();og.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.32,-.95,0,-.05,0,0,-.2, 0,0,.32,0,0,-.2,.95,0,-.05, 0,.03,.42,-.07,0,-.1,.07,0,-.1, 0,.02,-.1,-.12,0,-.45,.12,0,-.45],3));const ib=new THREE.InstancedBufferAttribute(new Float32Array(NB*4),4),ic=new THREE.InstancedBufferAttribute(new Float32Array(NB),1);og.setAttribute('b',ib);og.setAttribute('ca',ic);og.instanceCount=NB;
  const vol=new THREE.Mesh(og,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{uT:U.time,uH:C.H,uJ:C.jour,uAir:FXU.air},vertexShader:`attribute vec4 b;attribute float ca;uniform float uT;varying float vD,vB;void main(){vec3 q=position;float ph=uT*(6.+fract(ca*9.)*3.)+ca*20.;float bat=sin(ph)*.6*smoothstep(-.6,.5,sin(uT*.6+ca*9.))+.12;q.y+=abs(q.x)*bat;q.x*=1.-abs(bat)*.25;vB=abs(q.x);float C=cos(b.w),S=sin(b.w);q=vec3(q.x*C+q.z*S,q.y,-q.x*S+q.z*C)*.62;vec4 m=viewMatrix*vec4(b.xyz+q,1.);vD=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uH;uniform float uJ,uAir;varying float vD,vB;void main(){gl_FragColor=vec4(mix(mix(vec3(.05,.045,.045),vec3(.11),vB)*max(uJ,.1),uH,1.-exp(-vD*uAir*3.)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));vol.frustumCulled=false;scene.add(vol);const ois=Array.from({length:NB},(_,i)=>({r:14+r()*45,h:13+r()*22,w:(.12+r()*.14)*(r()<.5?-1:1),p:r()*7,cx:(r()-.5)*70,cz:(r()-.5)*70}));let ox=null,oz=0;
  // ----- lampadaires : ampoules visibles de loin (un seul dessin), les 6 plus proches éclairent vraiment
  let lampes=null,hLampe=new Hash(64),faisceaux=null;
  function poserLampes(l){for(const a of l)hLampe.add(a,a[0],a[2],a[0],a[2]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(l.flatMap(a=>[a[0],a[1],a[2]]),3));
    lampes=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uNt:FXU.nuit,uE:f(800),uAir:FXU.air},vertexShader:'uniform float uE,uAir;varying float vA;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uE*1.5/max(1.,-m.z),2.2,90.);vA=exp(m.z*uAir*1.5)*mix(.75,1.,smoothstep(300.,30.,-m.z));}',fragmentShader:`uniform float uNt;varying float vA;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);gl_FragColor=vec4(vec3(1.,.62,.28)*(smoothstep(.5,0.,d)*smoothstep(.5,0.,d)*.55+smoothstep(.12,.03,d)*2.6)*uNt*vA,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));lampes.frustumCulled=false;lampes.renderOrder=4;scene.add(lampes)}
  // faisceau des voitures au sol
  function creerFaisceaux(n){const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');for(const x of[20,44]){const l=g.createRadialGradient(x,108,2,x,80,58);l.addColorStop(0,'rgba(255,240,205,.95)');l.addColorStop(.5,'rgba(255,225,170,.28)');l.addColorStop(1,'rgba(255,225,170,0)');g.fillStyle=l;g.fillRect(0,0,64,128)}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-16});faisceaux=new THREE.InstancedMesh(new THREE.PlaneGeometry(4.6,11).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.12,7),m,n);faisceaux.frustumCulled=false;faisceaux.renderOrder=3;faisceaux.count=0;scene.add(faisceaux)}
  let tl=0,tm=0,rivage=[],fumees=[],tr=0;const _m=new THREE.Matrix4();
  // ----- à chaque image
  function update(dt,{S,traffic,stalls,h,onSlope}){
    const roule=S.mode==='ride';
    if(FX.moment==='cycle'){if(roule)heure=(heure+dt*24/JOURNEE*(heure>19||heure<5?2:1))%24}else{let d=HEURES[FX.moment]-heure;if(premier)heure=HEURES[FX.moment];else{if(d>12)d-=24;if(d<-12)d+=24;heure=(heure+clamp(d,-dt*3,dt*3)+24)%24}}
    if(FX.pluie&&roule){tPluie-=dt;if(tPluie<=0){cible=cible?0:1;tPluie=cible?55+Math.random()*50:260+Math.random()*260}}else if(!FX.pluie&&!force)cible=0;if(force){force-=dt;cible=1;if(force<=0){force=0;cible=0}}
    pluie+=clamp(cible-pluie,-dt/14,dt/9);mouille+=clamp((pluie>.4?1:0)-mouille,-dt/70,dt/12);FXU.pluie.value=smooth(.35,.9,pluie);FXU.mouille.value=mouille;gouttes.visible=roule&&FXU.pluie.value>.01;
    // le soleil avance par petits pas : les ombres restent stables entre deux pas
    if(premier||Math.abs(heure-tSoleil)>.035){tSoleil=heure;soleilA(heure);update.pas=true}
    appliquer(heure);if(S.mode!=='load')reflets();premier=false;
    FXU.temps.value=S.t%1000;const px=S.x,pz=S.z,e=renderer.getDrawingBufferSize(new THREE.Vector2()).y/(2*Math.tan(camera.fov*Math.PI/360));nuage.material.uniforms.uE.value=e;if(lampes){lampes.material.uniforms.uE.value=e;lampes.visible=FXU.nuit.value>.03}
    // lampes les plus proches + phare du vélo
    const nuit=FXU.nuit.value;if(nuit>.02&&(tl-=dt)<=0&&lampes){tl=.2;const fx=px+Math.sin(S.a)*10,fz=pz+Math.cos(S.a)*10,l=[...hLampe.near(fx,fz,64)].map(a=>[Math.hypot(a[0]-fx,a[2]-fz),a]).sort((a,b)=>a[0]-b[0]);const bord=l[6]?l[6][0]:64;for(let i=0;i<6;i++){const v=FXU.lampes.value[i];if(l[i])v.set(l[i][1][0],l[i][1][1]-.15,l[i][1][2],5.5*smooth(bord+.1,bord-14,l[i][0])||0);else v.set(0,-999,0,0)}}
    if(roule){FXU.phare.value.set(px+Math.sin(S.a)*.75,S.y+1,pz+Math.cos(S.a)*.75);FXU.phareD.value.set(Math.sin(S.a-S.st*.3),-.13+Math.sin(S.pitch),Math.cos(S.a-S.st*.3)).normalize()}else FXU.phare.value.y=-999;
    if(faisceaux){let n=0;if(nuit>.25&&h<200)for(const c of traffic.cars)if(c.R&&Math.hypot(c.x-px,c.z-pz)<130&&n<faisceaux.instanceMatrix.count)faisceaux.setMatrixAt(n++,onSlope(c.x,c.z,c.a,.1));faisceaux.count=n;faisceaux.instanceMatrix.needsUpdate=true;faisceaux.material.color.setScalar(nuit*1.3)}
    // particules
    const on=FX.particules;nuage.visible=on;vol.visible=on&&h<400&&pluie<.5;if(!on)return;
    if((tm-=dt)<=0){tm=1.2;rivage=[];fumees=[];if(roule){for(let a=0;a<6.28;a+=.2)for(const d of[8,18,30,44]){const x=px+Math.cos(a)*d,z=pz+Math.sin(a)*d,y=ground(x,z);if(y<.35&&y>-.5)rivage.push([x,z])}if(stalls){let i=0;for(const o of stalls.h.near(px,pz,70))if(++i%9===0&&fumees.length<4)fumees.push(o)}}}
    if(roule){const v=Math.abs(S.v),terre=S.off||(S.road&&S.road.s.c>=3);if(terre&&v>2&&mouille<.3&&Math.random()<dt*v*3)jeter(px-Math.sin(S.a)*.6+(Math.random()-.5)*.3,S.y+.05,pz-Math.cos(S.a)*.6,(Math.random()-.5)*.7,.35+Math.random()*.4,(Math.random()-.5)*.7,1.6,.35,1.1,[.95,.78,.58],.28);
      if(mouille>.5&&v>3&&Math.random()<dt*v*4)jeter(px+Math.sin(S.a)*.6,S.y+.05,pz+Math.cos(S.a)*.6,(Math.random()-.5)*1.8,1+Math.random(),(Math.random()-.5)*1.8,.5,.1,.2,[1,1.05,1.1],.4);
      if(rivage.length&&Math.random()<dt*7){const[x,z]=rivage[Math.random()*rivage.length|0];for(let i=0;i<4;i++)jeter(x+Math.random()*2-1,.15,z+Math.random()*2-1,Math.random()-.5,1.1+Math.random()*1.5,Math.random()-.5,1.3,.4,.9,[1.2,1.25,1.3],.35)}
      for(const o of fumees)if(Math.random()<dt*3.2)jeter(o[0]+.5,o[1]+1.1,o[2]+.3,.25+Math.random()*.2,.75+Math.random()*.3,Math.random()*.2-.1,4.2,.28,.75,[.8,.8,.84],.17)}
    for(let i=0;i<NP;i++){const p=L[i];p.t+=dt;const k=p.t/p.d;if(k>=1){pc[i*4+3]=0;ps[i]=0;continue}p.x+=(p.vx+.25)*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;if(p.d<1.5)p.vy-=(p.d<1?6:2.2)*dt;pp[i*3]=p.x;pp[i*3+1]=p.y;pp[i*3+2]=p.z;ps[i]=p.s+p.g*k;pc[i*4]=p.c[0];pc[i*4+1]=p.c[1];pc[i*4+2]=p.c[2];pc[i*4+3]=p.a*Math.min(1,k*6)*(1-k)}
    qg.attributes.position.needsUpdate=qg.attributes.c.needsUpdate=qg.attributes.s.needsUpdate=true;
    if(ox===null||Math.hypot(ox-px,oz-pz)>170){ox=px;oz=pz}ox=lerp(ox,px,dt*.05);oz=lerp(oz,pz,dt*.05);const gy=Math.max(0,ground(ox,oz));ois.forEach((o,i)=>{const a=o.p+S.t*o.w,x=ox+o.cx+Math.cos(a)*o.r,z=oz+o.cz+Math.sin(a)*o.r;ib.setXYZW(i,x,gy+o.h+Math.sin(S.t*.3+i)*2,z,Math.atan2(-Math.sin(a)*o.w,Math.cos(a)*o.w));ic.setX(i,o.p/7)});ib.needsUpdate=ic.needsUpdate=true}
  let force=0;
  return{update,preparer,poserLampes,creerFaisceaux,pleuvoir:()=>{force=75},cacher:[gouttes,nuage,vol],get heure(){return heure},set heure(h){heure=h},regler:(h,p,m)=>{heure=h;if(p!==undefined){pluie=p;cible=p>.5?1:0;mouille=m??p;if(p>.5)force=1e6;else force=0}},get pluie(){return pluie}}}

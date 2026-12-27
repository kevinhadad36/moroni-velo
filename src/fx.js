// Effets visuels : chaque technique se coupe ou s'allume pendant qu'on roule (touche P ou bouton « Effets »).
// Le rendu passe par une image intermédiaire (HDR) seulement si un effet d'image est allumé :
// sinon on dessine directement à l'écran, comme avant (le plus léger pour les petits PC).
import * as THREE from 'three';
export const LISTE=[
  ['bruit','Usure','Rouille sur les tôles, traces de pluie et saleté au pied des murs.'],
  ['relief','Relief','Faux relief : pierre de lave, enduit, tôle ondulée, sol.'],
  ['matiere','Matières','Carrosserie et tôle qui brillent, enduit mat, vitres qui reflètent le ciel.'],
  ['ao','Recoins sombres','Ombre douce dans les ruelles et au pied des maisons.'],
  ['ombres','Ombres douces','Ombres floues des cocotiers et des maisons.'],
  ['reflets','Reflets','La mer et les flaques reflètent vraiment la ville.'],
  ['sss','Feuilles en contre-jour','Le soleil traverse les palmes et les bananiers.'],
  ['particules','Vie dans l’air','Poussière des pistes, embruns, fumée des grillades, oiseaux.'],
  ['rayons','Rayons de soleil','Rayons à travers les palmiers et les ruelles.'],
  ['bloom','Halo des lumières','Le soleil, les lampes et les fenêtres éclairées rayonnent.'],
  ['flou','Flou de vitesse','Effet de vitesse dans les descentes.'],
  ['etalonnage','Couleurs de film','Lumières chaudes, ombres fraîches, léger contraste.'],
  ['pluie','Averses tropicales','De temps en temps : pluie, routes mouillées et flaques.']];
export const MOMENTS=[['cycle','Le temps passe'],['matin','Matin'],['jour','Après-midi'],['coucher','Coucher de soleil'],['nuit','Nuit']];
const KEY='mv_fx';
// réglage conseillé selon la puissance de l'appareil (palier 0 = fort … 5 = faible)
export function conseil(tier){const c={};for(const[k]of LISTE)c[k]=true;
  if(tier>=1)c.flou=false;if(tier>=3){c.rayons=false;c.reflets=false}if(tier>=4){c.bloom=false;c.etalonnage=false;c.relief=false}if(tier>=5){c.matiere=false;c.ombres=false}return c}
export const FX={moment:'cycle',perso:false};
export function chargerFX(tier){let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}const ok=s&&s.v===2;Object.assign(FX,conseil(tier),ok&&s.fx?s.fx:{});FX.perso=!!(ok&&s.fx);if(ok&&MOMENTS.some(m=>m[0]===s.moment))FX.moment=s.moment;return FX}
export const sauverFX=()=>{try{const fx={};for(const[k]of LISTE)fx[k]=FX[k];localStorage.setItem(KEY,JSON.stringify({v:2,fx:FX.perso?fx:null,moment:FX.moment}))}catch{}};
// uniformes partagés par tous les matériaux : on bascule un effet sans rien recompiler
const v3=(x=0,y=0,z=0)=>({value:new THREE.Vector3(x,y,z)}),f=x=>({value:x});
export const FXU={bruit:f(1),relief:f(1),matiere:f(1),ao:f(1),sss:f(1),mouille:f(0),pluie:f(0),nuit:f(0),temps:f(0),
  aoTex:f(null),aoB:{value:new THREE.Vector4(0,0,1,1)},
  sunV:v3(0,1,0),sunC:v3(1,1,1),air:f(.00007),                      // soleil vu par la caméra, sa couleur, épaisseur de l'air
  lampes:{value:Array.from({length:6},()=>new THREE.Vector4(0,-999,0,0))},phare:v3(0,-999,0),phareD:v3(0,0,1),
  ref:f(null),refM:{value:new THREE.Matrix4()},refY:f(0),refOn:f(0)};
export function syncU(){for(const k of['bruit','relief','matiere','ao','sss'])FXU[k].value=+!!FX[k]}
export const FX_GLSL=`
uniform float uFxBruit,uFxRelief,uFxMat,uFxAO,uFxSss,uMouille,uPluie,uNuit,uTps,uAir,uRefY,uRefOn;uniform sampler2D uAOt,uRef;uniform vec4 uAOB;uniform mat4 uRefM;
uniform vec3 uSunV,uSunC,uHl,uHd;uniform vec4 uLp[6];
float aoAt(vec2 xz){vec2 q=(xz-uAOB.xy)/uAOB.zw;return (q.x<0.||q.y<0.||q.x>1.||q.y>1.)?0.:texture2D(uAOt,q).r;}
vec3 bumpN(vec3 p,vec3 n,float h,float s){vec3 dpx=dFdx(p),dpy=dFdy(p);float dhx=dFdx(h)*s,dhy=dFdy(h)*s;vec3 r1=cross(dpy,n),r2=cross(n,dpx);float det=dot(dpx,r1);vec3 g=sign(det)*(dhx*r1+dhy*r2),r=abs(det)*n-g;float l=dot(r,r);return l>1e-16?r*inversesqrt(l):n;}
// lampadaires proches et phare du vélo : calculés ici, sans vraies lampes three.js (bien plus léger)
vec3 nuitL(vec3 P,vec3 N){vec3 s=vec3(0.);if(uNuit<.02)return s;
  for(int i=0;i<6;i++){vec3 d=uLp[i].xyz-P;float r2=dot(d,d);if(r2<1100.){float r=sqrt(r2);s+=vec3(1.,.66,.34)*uLp[i].w*(.25+.75*max(dot(N,d/r),0.))*smoothstep(33.,4.,r)/(1.+r2*.024);}}
  s/=1.+s.r*1.1;vec3 d=P-uHl;float l=length(d)+.01;d/=l;s+=vec3(1.,.9,.72)*smoothstep(.8,.985,dot(d,uHd))*(.3+.7*max(dot(N,-d),0.))*2.6*smoothstep(42.,6.,l)/(1.+l*l*.012);return s*uNuit;}
float hash2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// ronds des gouttes dans les flaques
vec2 rondsP(vec2 p){vec2 c=floor(p),q=fract(p)-.5;float h=hash2(c),t=fract(uTps*(.8+h*.5)+h*7.);q-=(vec2(h,fract(h*13.7))-.5)*.5;float r=length(q)+1e-4;return q/r*sin((r-t*.42)*40.)*smoothstep(.1,0.,abs(r-t*.42))*(1.-t);}`;
export function fxUniforms(s){const u=s.uniforms;u.uFxBruit=FXU.bruit;u.uFxRelief=FXU.relief;u.uFxMat=FXU.matiere;u.uFxAO=FXU.ao;u.uFxSss=FXU.sss;u.uAOt=FXU.aoTex;u.uAOB=FXU.aoB;u.uMouille=FXU.mouille;u.uPluie=FXU.pluie;u.uNuit=FXU.nuit;u.uTps=FXU.temps;
  u.uSunV=FXU.sunV;u.uSunC=FXU.sunC;u.uAir=FXU.air;u.uLp=FXU.lampes;u.uHl=FXU.phare;u.uHd=FXU.phareD;u.uRef=FXU.ref;u.uRefM=FXU.refM;u.uRefY=FXU.refY;u.uRefOn=FXU.refOn}
// Ce que TOUS les matériaux partagent : lumière de nuit, air qui s'épaissit avec la distance et s'illumine vers le soleil.
// P : nom du varying qui porte la position dans le monde (null = on le crée). o.emis : lumière propre en plus, o.fin : retouche finale.
export function commun(s,P,o={}){fxUniforms(s);let F=s.fragmentShader;
  if(!P){P='vMonde';s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMonde;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 mP=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nmP=instanceMatrix*mP;\n#endif\nvMonde=(modelMatrix*mP).xyz;');F=F.replace('#include <common>','#include <common>\nvarying vec3 vMonde;'+FX_GLSL)}
  s.fragmentShader=F.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*nuitL(${P},inverseTransformDirection(normal,viewMatrix));${o.emis||''}`)
    // le ciel donne les reflets ; la lumière diffuse vient déjà de l'hémisphère (même réglage pour tous les matériaux)
    .replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\n#if defined(USE_ENVMAP)&&defined(STANDARD)\niblIrradiance=vec3(0.);\n#endif')
    .replace('#include <opaque_fragment>',`${o.fin||''}{float fD=length(vViewPosition);float fS=max(dot(-vViewPosition/fD,uSunV),0.);outgoingLight=mix(outgoingLight,fogColor+uSunC*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-fD*uAir));}\n#include <opaque_fragment>`).replace('#include <fog_fragment>','')}
// carte des recoins (4 m) tirée de l'occupation des bâtiments, floutée (somme glissante : rapide)
export function bakeAO(info,x0,z0){const{occ,ow,oh,OC}=info;let a=new Float32Array(ow*oh),b=new Float32Array(ow*oh);for(let i=0;i<a.length;i++)a[i]=occ[i]&1;
  const flou=(R,n,m,pn,pm)=>{const k=1/(2*R+1);for(let j=0;j<m;j++){let t=0;const o=j*pm;for(let i=0;i<=R;i++)t+=a[o+i*pn];for(let i=0;i<n;i++){b[o+i*pn]=t*k;if(i+R+1<n)t+=a[o+(i+R+1)*pn];if(i-R>=0)t-=a[o+(i-R)*pn]}}const c=a;a=b;b=c};
  flou(3,ow,oh,1,ow);flou(3,oh,ow,ow,1);flou(2,ow,oh,1,ow);flou(2,oh,ow,ow,1);const u=new Uint8Array(ow*oh);for(let i=0;i<u.length;i++)u[i]=Math.min(255,a[i]*1.9*255);
  const t=new THREE.DataTexture(u,ow,oh,THREE.RedFormat,THREE.UnsignedByteType);t.unpackAlignment=1;t.minFilter=t.magFilter=THREE.LinearFilter;t.flipY=false;t.needsUpdate=true;FXU.aoTex.value=t;FXU.aoB.value.set(x0,z0,ow*OC,oh*OC)}

// ---------- reflets plans : on dessine la ville vue « sous le miroir », puis la mer et les flaques la relisent
const mc=new THREE.PerspectiveCamera(),pl=new THREE.Plane(),clip=new THREE.Vector4(),qv=new THREE.Vector4(),up=new THREE.Vector3(),vis=new THREE.Vector3(),sz=new THREE.Vector2();let mrt=null;
export function miroir(renderer,scene,camera,y,cacher,echelle=.4,portee=420){
  renderer.getDrawingBufferSize(sz);const w=Math.max(64,sz.x*echelle|0),h=Math.max(64,sz.y*echelle|0);if(!mrt)mrt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType});if(mrt.width!==w||mrt.height!==h)mrt.setSize(w,h);
  camera.updateMatrixWorld();mc.position.set(camera.position.x,2*y-camera.position.y,camera.position.z);
  vis.set(0,0,-1).applyQuaternion(camera.quaternion);vis.y*=-1;vis.add(mc.position);mc.up.set(0,1,0).applyQuaternion(camera.quaternion);mc.up.y*=-1;mc.lookAt(vis);
  mc.near=camera.near;mc.far=portee;mc.fov=camera.fov;mc.aspect=camera.aspect;mc.updateProjectionMatrix();mc.updateMatrixWorld();mc.matrixWorldInverse.copy(mc.matrixWorld).invert();
  FXU.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
  // plan de coupe oblique : rien de ce qui est sous l'eau ou sous la route n'apparaît
  pl.set(up.set(0,1,0),-(y-.03)).applyMatrix4(mc.matrixWorldInverse);clip.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=mc.projectionMatrix.elements;qv.set((Math.sign(clip.x)+P[8])/P[0],(Math.sign(clip.y)+P[9])/P[5],-1,(1+P[10])/P[14]);clip.multiplyScalar(2/clip.dot(qv));P[2]=clip.x;P[6]=clip.y;P[10]=clip.z+1;P[14]=clip.w;
  const v=cacher.map(o=>o.visible);for(const o of cacher)o.visible=false;const au=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;FXU.refOn.value=0;
  FXU.ref.value=null; // une texture ne peut pas être lue pendant qu'on dessine dedans : sinon la carte graphique saute la route et les murs
  renderer.setRenderTarget(mrt);renderer.clear();renderer.render(scene,mc);renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=au;cacher.forEach((o,i)=>o.visible=v[i]);
  FXU.ref.value=mrt.texture;FXU.refY.value=y;FXU.refOn.value=1}

// ---------- chaîne d'images
let rt=null,rtR=null,bl=[],quad=null,cam2=null,M={},size=new THREE.Vector2(),prevVP=new THREE.Matrix4(),vp=new THREE.Matrix4(),hasPrev=false,ech=-1;
const V=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,BRUIT=`float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`;
function mat(frag,u,tm=false){return new THREE.ShaderMaterial({vertexShader:V,fragmentShader:frag,uniforms:u,depthTest:false,depthWrite:false,toneMapped:tm})}
function setup(samples){if(rt){rt.depthTexture.dispose();rt.dispose()}ech=samples;
  rt=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,samples});rt.depthTexture=new THREE.DepthTexture(1,1);rt.depthTexture.type=THREE.UnsignedIntType;if(quad)return;
  const mk=()=>new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:false});rtR=mk();bl=[mk(),mk(),mk(),mk()];
  quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;cam2=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  // quatre lectures plafonnées : pas de point brillant qui clignote
  M.bright=mat(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;vec3 g(vec2 o){return min(texture2D(t,vUv+o*d).rgb,vec3(12.));}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.3,3.2,l),1.);}`,{t:f(null),d:{value:new THREE.Vector2()}});
  M.blur=mat(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`,{t:f(null),d:{value:new THREE.Vector2()}});
  M.rays=mat(`uniform sampler2D dep;uniform vec3 sun,sc;uniform float ar;varying vec2 vUv;${BRUIT}
void main(){vec2 d=(sun.xy-vUv)/24.;vec2 p=vUv+d*h(vUv*999.);float a=0.,w=1.;for(int i=0;i<24;i++){float s=step(.99999,texture2D(dep,p).r);vec2 q=(p-sun.xy)*vec2(ar,1.);a+=s*w*exp(-dot(q,q)*11.);w*=.955;p+=d;}
gl_FragColor=vec4(sc*a/24.*sun.z,1.);}`,{dep:f(null),sun:v3(),sc:FXU.sunC,ar:f(1)});
  M.fin=mat(`uniform sampler2D col,dep,b1,b2,ray;uniform float uBloom,uRay,uFlou,uGrade,uT,uAA,uNt;uniform mat4 inv,prev;uniform vec2 px;uniform vec3 cp;varying vec2 vUv;${BRUIT}
float lm(vec3 c){float l=dot(c,vec3(.299,.587,.114));return l/(1.+l);}
void main(){vec3 c=min(texture2D(col,vUv).rgb,vec3(60.));
 if(uAA>0.){float a=lm(texture2D(col,vUv+px*vec2(-1.,-1.)).rgb),b=lm(texture2D(col,vUv+px*vec2(1.,-1.)).rgb),d=lm(texture2D(col,vUv+px*vec2(-1.,1.)).rgb),e=lm(texture2D(col,vUv+px).rgb),m=lm(c),mi=min(m,min(min(a,b),min(d,e))),ma=max(m,max(max(a,b),max(d,e)));
  if(ma-mi>max(.02,ma*.09)){vec2 v=vec2(-((a+b)-(d+e)),(a+d)-(b+e));float r=1./(min(abs(v.x),abs(v.y))+max((a+b+d+e)*.03,.002));v=clamp(v*r,-6.,6.)*px;vec3 A=.5*(texture2D(col,vUv-v/6.).rgb+texture2D(col,vUv+v/6.).rgb),B=A*.5+.25*(texture2D(col,vUv-v*.5).rgb+texture2D(col,vUv+v*.5).rgb);float q=lm(B);c=q<mi||q>ma?A:B;}}
 if(uFlou>0.){float z=texture2D(dep,vUv).r;vec4 w=inv*vec4(vUv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 o=prev*w;vec2 v=(vUv-(o.xy/o.w*.5+.5))*uFlou;
   if(length(w.xyz-cp)<2.6||z>=.99999)v*=0.;v=clamp(v,-.04,.04);if(dot(v,v)>1e-7){vec3 a=c;for(int i=1;i<8;i++)a+=texture2D(col,vUv-v*(float(i)/8.-.5)).rgb;c=a/8.;}}
 if(uBloom>0.)c+=(texture2D(b1,vUv).rgb*.4+texture2D(b2,vUv).rgb*.6)*uBloom;
 if(uRay>0.)c+=texture2D(ray,vUv).rgb*uRay;
 if(uGrade>0.){float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,mix(1.12,.9,uNt)));c*=mix(vec3(.93,1.,1.07),vec3(1.05,1.,.93),smoothstep(.03,.7,l));}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 if(uGrade>0.){vec3 g=gl_FragColor.rgb;g=mix(g,g*g*(3.-2.*g),.3);vec2 q=vUv-.5;g*=1.-dot(q,q)*.5;gl_FragColor.rgb=g;}
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(vUv+uT)-.5)/200.;}`,
  {col:f(null),dep:f(null),b1:f(null),b2:f(null),ray:f(null),uBloom:f(0),uRay:f(0),uFlou:f(0),uGrade:f(0),uT:f(0),uAA:f(0),uNt:FXU.nuit,inv:{value:new THREE.Matrix4()},prev:{value:new THREE.Matrix4()},cp:v3(),px:{value:new THREE.Vector2()}},true)}
function pass(renderer,m,target){quad.material=m;renderer.setRenderTarget(target);renderer.render(quad,cam2)}
const _s=new THREE.Vector3(),_d=new THREE.Vector3(),doux=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
// rendu d'une image : direct, ou par la chaîne d'effets
export function rendre(renderer,scene,camera,sunDir,vitesse,t,tier,force){
  if(force||!(FX.bloom||FX.rayons||FX.flou||FX.etalonnage)){renderer.render(scene,camera);hasPrev=false;return}
  const sa=tier<=1?4:0;if(!rt||ech!==sa)setup(sa);
  renderer.getDrawingBufferSize(size);const w=size.x|0,h=size.y|0;
  if(rt.width!==w||rt.height!==h){rt.setSize(w,h);const q=(a,k)=>a.setSize(Math.max(2,w>>k),Math.max(2,h>>k));q(rtR,2);q(bl[0],2);q(bl[1],2);q(bl[2],4);q(bl[3],4);hasPrev=false}
  renderer.setRenderTarget(rt);renderer.render(scene,camera);
  const F=M.fin.uniforms;F.col.value=rt.texture;F.dep.value=rt.depthTexture;F.px.value.set(1/w,1/h);F.uAA.value=sa?0:1;
  if(FX.bloom){M.bright.uniforms.t.value=rt.texture;M.bright.uniforms.d.value.set(1/w,1/h);pass(renderer,M.bright,bl[0]);const B=M.blur.uniforms,fl=(a,b,x,y)=>{B.t.value=a.texture;B.d.value.set(x/a.width,y/a.height);pass(renderer,M.blur,b)};
    fl(bl[0],bl[1],1,0);fl(bl[1],bl[0],0,1);fl(bl[0],bl[2],2,0);fl(bl[2],bl[3],0,1);fl(bl[3],bl[2],1.6,0);fl(bl[2],bl[3],0,1.6);F.b1.value=bl[0].texture;F.b2.value=bl[3].texture}
  F.uBloom.value=FX.bloom?1:0;
  // rayons : seulement si le soleil est devant nous
  _d.set(0,0,-1).applyQuaternion(camera.quaternion);const face=_d.dot(sunDir);F.uRay.value=0;
  if(FX.rayons&&face>.15&&FXU.nuit.value<.6){_s.copy(sunDir).multiplyScalar(5000).add(camera.position).project(camera);const R=M.rays.uniforms;R.dep.value=rt.depthTexture;R.sun.value.set(_s.x*.5+.5,_s.y*.5+.5,doux((face-.15)/.5)*doux((1.7-Math.max(Math.abs(_s.x),Math.abs(_s.y)))/.9));R.ar.value=w/h;pass(renderer,M.rays,rtR);F.ray.value=rtR.texture;F.uRay.value=.42}
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);F.inv.value.copy(vp).invert();F.cp.value.copy(camera.position);F.prev.value.copy(hasPrev?prevVP:vp);prevVP.copy(vp);hasPrev=true;
  F.uFlou.value=FX.flou?Math.min(1,Math.max(0,(vitesse-5)/9))*.8:0;F.uGrade.value=FX.etalonnage?1:0;F.uT.value=t%1;
  pass(renderer,M.fin,null)}

// ---------- panneau
export function panneau(onChange,tier,pleuvoir){const box=document.querySelector('#fxp');let fps=0,n=0,acc=0;
  const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
  function dessiner(){box.innerHTML='';const p=el('div',{className:'fxp-in'});
    p.append(el('div',{className:'ecop-h'},el('h2',{textContent:'Effets visuels'}),Object.assign(el('button',{textContent:'Fermer',className:'ecop-x'}),{onclick:fermer})));
    p.append(el('p',{className:'fxp-fps',textContent:'Fluidité : …'}));
    const mo=el('div',{className:'fxp-row'});for(const[k,t]of MOMENTS){const b=el('button',{textContent:t,className:FX.moment===k?'on':''});b.onclick=()=>{FX.moment=k;sauverFX();onChange('moment');dessiner()};mo.append(b)}p.append(el('h3',{textContent:'Moment de la journée'}),mo);const pl=el('button',{textContent:'Faire pleuvoir maintenant'});pl.onclick=()=>{pleuvoir();fermer()};p.append(pl);
    p.append(el('h3',{textContent:'Techniques'}));const g=el('div',{className:'fxp-list'});
    for(const[k,t,d]of LISTE){const l=el('label',{className:'fxp-it'}),c=el('input',{type:'checkbox',checked:!!FX[k]});c.onchange=()=>{FX[k]=c.checked;FX.perso=true;sauverFX();syncU();onChange(k)};l.append(c,el('span',{},el('b',{textContent:t}),el('small',{textContent:d})));g.append(l)}p.append(g);
    const row=el('div',{className:'fxp-row'});for(const[t,f]of[['Tout allumer',()=>{for(const[k]of LISTE)FX[k]=true;FX.perso=true}],['Tout couper',()=>{for(const[k]of LISTE)FX[k]=false;FX.perso=true}],['Conseillé pour cet appareil',()=>{Object.assign(FX,conseil(tier()));FX.perso=false}]]){const b=el('button',{textContent:t});b.onclick=()=>{f();sauverFX();syncU();onChange('*');dessiner()};row.append(b)}p.append(row);
    box.append(p)}
  function ouvrir(){dessiner();box.hidden=false}function fermer(){box.hidden=true}
  return{ouvrir,fermer,ouvert:()=>!box.hidden,image(dt){acc+=dt;n++;if(acc>=.5){fps=n/acc;n=0;acc=0;const f=box.querySelector('.fxp-fps');if(f)f.textContent=`Fluidité : ${Math.round(fps)} images par seconde ${fps>=50?'(très fluide)':fps>=30?'(fluide)':'(saccadé : coupe des effets)'}`}}}}

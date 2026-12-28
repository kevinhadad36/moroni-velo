import {POSE_GLSL,uPose} from './corps.js';
import * as THREE from 'three';
import {decouper} from './quai.js';
import {MORONI} from './regions.js';
import {W,ground,rng,pick,clamp,kindAt,occAt,occPoly,occDisc,inPoly,Hash,lerp} from './util.js';
import {HABITS_FN,HABITS_MAIN,bruitTissu} from './habits.js';
import {facadeArray,noiseTex,signAtlas} from './textures.js';
import {ORTHO_GLSL,orthoUniforms} from './ortho.js';
import {FX_GLSL,commun} from './fx.js';
import {remplace,construire} from './monuments.js';
export const U={wave:{value:0},time:{value:0},noise:{value:null}};
export const CH=300;
export const buildings=new Hash(32),roadHash=new Hash(48);
export const mats={};
const c3=h=>{const c=new THREE.Color(h);return[c.r*255,c.g*255,c.b*255]};
// STD : matériaux physiques (PBR : rugosité, métal, reflets du ciel) ; sinon Lambert, plus léger pour les petits appareils
let facades=null;
// la nuit, une fenetre sur trois est allumee (la teinte change d'une maison a l'autre)
const FENETRES=`if(uNuit>.05&&st<9.5&&vU.y>0.&&tx.a<.5&&L!=12.&&L!=3.&&L!=7.&&L!=14.&&L!=15.){float hf=h1(vec3(floor(q)+vec2(7.,3.),sd*3.1+floor(vWP.x*.02)));float gv=dot(tx.rgb,vec3(.33));float on=step(L==6.?.35:.64,hf)*smoothstep(.16,.03,gv);totalEmissiveRadiance+=mix(vec3(1.,.55,.22),vec3(.75,.9,1.),step(.9,hf))*on*uNuit*(.55+.9*fract(hf*17.));if(L==6.)totalEmissiveRadiance+=tx.rgb*vec3(1.,.72,.42)*step(.35,hf)*uNuit*.7;}`;
// flaques : le reflet plan (ou le ciel) remplace la route selon l'angle
const MIROIR=k=>`if(uMouille>.02&&uRefOn>0.&&uRefY>.5){float dy=abs(vP.y-uRefY);vec4 mr=uRefM*vec4(vP.x,uRefY,vP.z,1.);vec2 ur=mr.xy/mr.w+(n1-.5)*vec2(.012,.03)+rv*.012;vec3 Vv=normalize(cameraPosition-vP);float fr=.06+.94*pow(1.-max(Vv.y,0.),4.);float kr=clamp((${k})*fr*1.15,0.,.85)*smoothstep(1.6,.3,dy)*smoothstep(130.,60.,length(vViewPosition));outgoingLight=mix(outgoingLight,min(texture2D(uRef,clamp(ur,.002,.998)).rgb,vec3(6.)),kr);}`;
export function initMats(STD=true){
  U.noise.value=U.noise.value||noiseTex();const Mt=STD?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial,o=a=>STD?{...a,roughness:1,metalness:0,envMapIntensity:.85}:a;
  // relief (faux relief) et matiere (rugosite/metal) : injectes apres le calcul de la normale et de la rugosite
  const tail=(s,bump,rough)=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+bump).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(1.,fR,uFxMat);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=fM*uFxMat;')};
  const m=mats.wall=new Mt(o({vertexColors:true}));const arr=facades||(facades={value:facadeArray()});
  m.onBeforeCompile=s=>{s.uniforms.uWave=U.wave;s.uniforms.uArr=arr;s.uniforms.uN=U.noise;orthoUniforms(s);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aU;attribute vec4 aS;varying vec3 vU;varying vec3 vS;varying vec3 vWP;uniform float uWave;')
     .replace('#include <begin_vertex>','vec3 transformed=position;vWP=position;float gr=clamp((uWave-length(position.xz))/260.,0.,1.);gr=1.-(1.-gr)*(1.-gr);transformed.y=mix(aU.w,position.y,gr);vU=aU.xyz;vS=aS.xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform highp sampler2DArray uArr;uniform sampler2D uN;varying vec3 vU;varying vec3 vS;varying vec3 vWP;${ORTHO_GLSL}${FX_GLSL}
float h1(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}`)
     .replace('#include <map_fragment>',`
float st=floor(vS.x+.5),sd=floor(vS.y+.5),lv=floor(vS.z+.5);float L=0.;vec2 q;float fR=.92,fM=0.,bh=0.,bs=0.;
if(st>9.5){L=st;q=vU.xy/4.;}
else{
  float bays=max(1.,floor(vU.z/3.5+.5));float bx=vU.x/vU.z*bays,fy=vU.y/3.;q=vec2(bx,fy);
  float b=floor(bx),f=floor(fy),h=h1(vec3(b+1.,f+3.,sd+5.));
  if(st>6.5&&st<7.5){L=16.;}
  else if(st>7.5){L=(st<8.5&&f==0.&&b==floor(h1(vec3(sd,2.,9.))*bays))?3.:13.;if(L==13.)q=vU.xy/2.2;}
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
if(tx.a<.5&&st<7.){float lu=dot(tx.rgb,vec3(.3,.59,.11)),hc=h1(vec3(sd,4.,1.)),fx=fract(q.x);vec3 pe=hc<.3?vec3(.80,.79,.75):hc<.5?vec3(.42,.27,.17):hc<.68?vec3(.17,.40,.30):hc<.84?vec3(.22,.38,.50):vec3(.46,.47,.47);
  float mp=smoothstep(.4,.05,tx.a);if(L==1.&&(fx<.335||fx>.665))tx.rgb=mix(tx.rgb,min(pe*lu*4.2,vec3(.9)),mp);else if((L==3.||L==7.)&&hc>.45)tx.rgb=mix(tx.rgb,min(pe*lu*(L==3.?9.:4.6),vec3(.9)),mp);}
diffuseColor.rgb=mix(tx.rgb,tx.rgb*vColor,tx.a);
float wn=texture2D(uN,vec2((vWP.x+vWP.z)*.35,vWP.y*.045)).r,big=texture2D(uN,(vWP.xz+vWP.y)*.011).g,rn=texture2D(uN,vWP.xz*.23).g;
if(st<9.5){
  if(vU.y>=0.)diffuseColor.rgb*=.72+.28*smoothstep(0.,1.6,vU.y);
  // usure : coulures sous le toit, taches d'humidite, salissures en bas
  float coul=smoothstep(.58,.9,wn)*.3+(1.-smoothstep(0.,1.2,vU.y))*.16*step(0.,vU.y);
  diffuseColor.rgb*=mix(1.,(1.-coul)*(.86+.28*big),uFxBruit);
  if(L==12.){bh=texture2D(uN,vU.xy*.9).r*.035;bs=1.;fR=.9;}                 // pierre de lave
  else if(tx.a>.5){bh=texture2D(uN,vec2((vWP.x+vWP.z)*1.7,vWP.y*1.7)).r*.004;bs=1.;fR=.93;}  // enduit
  else{float gl=dot(tx.rgb,vec3(.33));fR=gl<.28?.1:.55;}                     // vitres sombres, portes, volets
  if(st>4.5&&st<5.5&&tx.a>.5&&L!=12.){float age=h1(vec3(sd,3.,7.)),pl=texture2D(uN,vec2((vWP.x+vWP.z)*.11+sd*.13,vWP.y*.13)).g*.6+texture2D(uN,vec2((vWP.x-vWP.z)*.42,vWP.y*.42)).r*.4;
    float pe=smoothstep(.02,.07,pl-mix(.66,.3,age*age)-vU.y*.012);float gr=pe>0.?texture2D(uN,vec2((vWP.x+vWP.z)*.8,vWP.y*.8)).r:0.;
    vec3 co=mix(vec3(.13,.12,.11),vec3(.42,.38,.33),smoothstep(.3,.75,gr));co=mix(co,vec3(.17,.23,.08),smoothstep(.5,.72,big*.6+wn*.5)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,co*(.8+.3*big),pe);bh=mix(bh,gr*.05,pe);}
  // moisissure noire qui coule du haut des murs, comme sur les vraies facades
  if(st<7.&&vU.y>0.&&lv>0.){float hb=lv*3.+.3-vU.y,cn=texture2D(uN,vec2((vWP.x+vWP.z)*.9,vWP.y*.03+sd*.07)).r;float no=smoothstep(.46,.72,cn+.22*smoothstep(1.2,0.,hb)-.1)*smoothstep(2.6,.1,hb)*(.35+.65*h1(vec3(sd,8.,2.)));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.24,.24,.23),no*.8*uFxBruit*step(.5,tx.a));}
  // tole ondulee : chaque plaque a son age, neuve et grise ou rouillee
  if(st>7.5&&L==13.){float pq=floor(vU.x/.86),h=h1(vec3(pq,sd,4.)),x=fract(vU.x/.86);vec3 g=mix(vec3(.30,.33,.35),vec3(.50,.53,.54),h1(vec3(pq,sd,7.)));float ta=texture2D(uN,vec2(vU.x*.3+sd*.1,vU.y*.17)).r;float ru=smoothstep(.62,.8,ta+.34*step(.72,h)+.16*smoothstep(.5,0.,vU.y));
    diffuseColor.rgb=g*(.55+.6*tx.r)*mix(vec3(1.),vec3(.62,.30,.15),ru*uFxBruit)*(1.-.45*(smoothstep(.035,.0,x)+smoothstep(.97,1.,x)));bh=sin(vU.x*57.)*.007;bs=1.;fR=mix(.42,.9,ru);fM=mix(.45,.05,ru);}
  // AO : pied des murs et ruelles serrees plus sombres
  float ao=aoAt(vWP.xz);diffuseColor.rgb*=mix(1.,1.-.42*ao*(1.-smoothstep(0.,7.,vU.y)),uFxAO);
}else if(st>11.5){fR=.9;}else{
  vec4 o=orthoAt(vWP.xz);float lu=dot(tx.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,o.rgb*(.62+.75*lu),o.a*.9);
  if(st>10.5){vec2 pq=floor(vec2(vU.x/.86,vU.y/2.3));float hp=h1(vec3(pq,floor(vColor.r*91.))),yb=fract(vU.y/2.3);float ru=smoothstep(.5,.78,rn+big*.3+.45*step(.74,hp));diffuseColor.rgb*=(.8+.4*h1(vec3(pq.yx,3.)))*(1.-.35*smoothstep(.04,0.,yb))*(1.-.25*smoothstep(.05,0.,fract(vU.x/.86)));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.85,.55,.38),ru*.55*uFxBruit);fR=mix(.38,.88,ru);fM=mix(.55,.1,ru);bh=sin(vU.x*41.)*.006;bs=1.;}
  else{fR=.95;bh=texture2D(uN,vWP.xz*.7).r*.01;bs=1.;}
}
fR=mix(fR,.18,uMouille*step(9.5,st));`).replace('#include <color_fragment>','');
    tail(s,'float dist0=length(vViewPosition);if(uFxRelief>0.&&bs>0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(25.,90.,dist0)),uFxRelief);');commun(s,'vWP',{emis:FENETRES})};
  const g=mats.ground=new Mt(o({vertexColors:true}));
  g.onBeforeCompile=s=>{s.uniforms.uN=U.noise;orthoUniforms(s);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform sampler2D uN;'+ORTHO_GLSL+FX_GLSL)
     .replace('#include <color_fragment>',`float n1=texture2D(uN,vP.xz*.21).r,n2=texture2D(uN,vP.zx*.013).g,n3=texture2D(uN,vP.xz*.0021).g,n4=texture2D(uN,vP.xz*.045).r;float fR=.97,fM=0.;
vec3 c=vColor*(.52+.5*n1+.34*n4+.3*(n2-.5));float green=smoothstep(.0,.07,vColor.g-vColor.r);
c=mix(c,c*vec3(1.22,1.04,.86),(1.-green)*smoothstep(.45,.75,n2)*.6);
c=mix(c,vColor.g*vec3(.62,.78,.34)*(.4+n1*.8),(1.-green)*smoothstep(.47,.62,n2*.6+n4*.5)*.85);
c=mix(c,c*vec3(1.4,1.2,.8),green*smoothstep(.4,.7,n3)*.5);
vec4 o=orthoAt(vP.xz);float near=smoothstep(18.,120.,length(vP.xz-cameraPosition.xz));
float dl=dot(c,vec3(.33))/max(dot(vColor,vec3(.33)),.03);vec3 oc=o.rgb*1.08*mix(clamp(dl,.55,1.45),.8+.3*n1+.16*n4,near);
oc=mix(mix(oc,c,.3),oc,near);c=mix(c,oc,o.a*smoothstep(-.5,.8,vP.y));float fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.49).r,gpr=1.-smoothstep(8.,50.,length(vViewPosition));c*=1.+(fin-.5)*.8*gpr;c=mix(c,c*1.35+.012,1.-near);{float te=smoothstep(.36,.6,n4*.55+n2*.45);c=mix(c,vec3(.33,.235,.145)*(.55+.75*n1)*(1.+(fin-.5)*.7*gpr),te*.62*(1.-near)*smoothstep(1.,3.,vP.y));}
{float vt=smoothstep(.0,.05,c.g-max(c.r,c.b));c=mix(c,c*vec3(.75,1.05,.55),vt*(1.-near)*.6);}
{float me=1.-smoothstep(.82,1.,length((vP.xz-vec2(16.,128.))/vec2(128.,122.)));if(me>0.){vec2 q=vP.xz*mat2(.94,.34,-.34,.94)*vec2(4.6,9.2);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float ds=length(vViewPosition),jo=smoothstep(.5,.4,max(abs(f.x)*.98,abs(f.y)))*1.;float hp=hash2(floor(q));vec3 pv=mix(vec3(.36,.345,.32),vec3(.2,.2,.2),step(.72,hp))*(.8+.35*n1+.25*(hp-.5));pv=mix(pv,pv*mix(.45,1.,jo),1.-smoothstep(9.,30.,ds));pv=mix(pv,vec3(.29,.28,.26)*(.8+.3*n1),smoothstep(18.,45.,ds));c=mix(c,pv,me*.92);}}
c*=mix(1.,1.-.5*aoAt(vP.xz),uFxAO);
float wet=uMouille*smoothstep(.6,.68,n4*.55+n2*.45);vec2 rv=vec2(0.);c*=1.-uMouille*.22-wet*.25;fR=mix(mix(fR,.72,uMouille),.1,wet);diffuseColor.rgb=c;`);
    tail(s,'float dg=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.05+n4*.09)*(1.-smoothstep(15.,70.,dg)),uFxRelief);');commun(s,'vP',{fin:MIROIR('wet*.9')})};
  const rd=mats.road=new Mt(o({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));
  rd.onBeforeCompile=s=>{s.uniforms.uN=U.noise;orthoUniforms(s);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform sampler2D uN;'+ORTHO_GLSL+FX_GLSL)
     .replace('#include <color_fragment>',`float n1=texture2D(uN,vP.xz*.35).r,n2=texture2D(uN,vP.zx*.03).g,n5=texture2D(uN,vP.xz*.08).g;float fR=.84,fM=0.;
float bit=smoothstep(.035,.0,abs(vColor.r-vColor.b)),fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.57).r,dv=length(vViewPosition);float pres=1.-smoothstep(10.,60.,dv);
vec3 bc=vColor*(.66+.5*n1+.55*(n2-.3));vec4 o=orthoAt(vP.xz);bc=mix(bc,o.rgb*(.8+.4*n1),o.a*.45);
vec3 as=vec3(.092,.09,.088)*(.7+.35*n1+.5*n2)*(1.+(fin-.5)*.9*pres);as*=1.-.35*smoothstep(.6,.63,texture2D(uN,vP.zx*.021+.3).g);
float fi=smoothstep(.02,.0,abs(texture2D(uN,vP.xz*.075).g-.5))*smoothstep(.42,.6,n2);as*=1.-.55*fi*pres;
as=mix(as,vec3(.30,.235,.16)*(.7+.5*n1),smoothstep(.56,.78,n5)*.5);as=mix(as,o.rgb*.8,o.a*.22);
float mq=smoothstep(.55,.65,vColor.r);bc=mix(bc,mix(as,vColor*(.55+.5*fin),clamp(.1/max(length(fwidth(vP.xz)),1e-4),0.,1.)*.85),mq); // peinture au sol, usee, sans scintiller de loin
diffuseColor.rgb*=mix(bc*(1.+(fin-.5)*.5*pres*(1.-mq)),as,bit);
diffuseColor.rgb*=mix(1.,1.-.3*aoAt(vP.xz),uFxAO);
float pud=uMouille*smoothstep(.5,.62,n5+n2*.2);vec2 rv=vec2(0.);if(uPluie>.02&&dv<26.)rv=(rondsP(vP.xz*2.3)+rondsP(vP.zx*3.1+4.).yx)*uPluie*smoothstep(26.,9.,dv);diffuseColor.rgb*=1.-uMouille*.3-pud*.25;fR=mix(mix(fR,.35,uMouille),.03,pud);`);
    tail(s,'float dr=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.012+fin*.006+smoothstep(.62,.7,n5)*.02)*(1.-uMouille*.8)*(1.-smoothstep(12.,60.,dr)),uFxRelief);normal=normalize(normal+(viewMatrix*vec4(rv.x,0.,rv.y,0.)).xyz*.16*(.25+pud));');commun(s,'vP',{fin:MIROIR('pud+uMouille*.16')})};
  for(const sl of[0,1]){const mo=mats[sl?'monuSol':'monu']=new Mt(o(sl?{vertexColors:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-10}:{vertexColors:true}));mo.onBeforeCompile=s=>{s.uniforms.uN=U.noise;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vK;varying vec3 vP;varying vec3 vNo;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vK=uv;vNo=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vK;varying vec3 vP;varying vec3 vNo;uniform sampler2D uN;'+FX_GLSL).replace('#include <color_fragment>',MONU);
    tail(s,'float dm=length(vViewPosition);if(uFxRelief>0.&&bh!=0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(20.,80.,dm)),uFxRelief);');
    commun(s,'vP',{emis:'if(k>13.5)totalEmissiveRadiance+=vColor*(k>14.5?.17:1.15);if(k>6.5&&k<7.5)totalEmissiveRadiance+=vColor*vec3(1.,.66,.34)*uNuit*(.34+.3*smoothstep(4.5,.5,mod(hh,4.)));if(k>1.5&&k<2.5)totalEmissiveRadiance+=mix(vec3(1.,.62,.3),vec3(.8,.92,1.),step(.6,fract(al*7.)))*step(.6,al)*uNuit*.5;'})}}
  mats.solid=objets(STD,false);mats.gens=objets(STD,true);mats.ecrit=t=>{const e=new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.3,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});e.onBeforeCompile=s=>commun(s,null,{emis:'totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.3;'});return e};mats.gensOmbre=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});mats.gensOmbre.onBeforeCompile=s=>{s.uniforms.uPose=uPose;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+POSE_GLSL).replace('#include <begin_vertex>','vec3 transformed=position;vec3 nul=vec3(0.,1.,0.);articuler(transformed,nul);')};
}
// lieux connus : la matiere vient du code uv.x (voir C dans monuments.js), uv.y = altitude du sol
const MONU=`float k=floor(vK.x+.5),hh=vP.y-vK.y,fR=.92,fM=0.,bh=0.,al=0.;vec3 No=normalize(vNo);float plat=step(.7,abs(No.y));float u=mix(dot(vP.xz,vec2(No.z,-No.x)),vP.x,plat),v=mix(vP.y,vP.z,plat);
float n1=texture2D(uN,vec2(u,v)*.35).r,ng=texture2D(uN,vec2(u,v)*.031).g,fi=0.,cl=0.;if(k<1.5||k>5.5&&k<7.5){fi=texture2D(uN,mat2(.8,.6,-.6,.8)*vec2(u,v)*1.3).r;if(plat<.5)cl=texture2D(uN,vec2(u*.45,v*.04)).r;}vec3 c=vColor;
if(k<.5||k>6.5&&k<7.5){c*=(.86+.2*n1)*(k>6.5?.5:1.);float us=smoothstep(.52,.85,cl)*.26*(1.-plat)+(1.-smoothstep(0.,1.5,hh))*.2+smoothstep(.55,.75,ng)*.12+plat*.12;c*=mix(1.,1.-us,uFxBruit);c=mix(c,c*vec3(.96,.93,.84),ng*.5*uFxBruit);bh=fi*.004;}
else if(k<1.5){vec2 q=vec2(u*1.9,v*2.3);q.x+=.5*mod(floor(q.y),2.)+n1*.3;vec2 f=fract(q+(fi-.5)*.35)-.5;float jo=smoothstep(.5,.36,max(abs(f.x),abs(f.y))),hp=hash2(floor(q));c*=mix(.42,.7+.75*hp,jo)*(.6+.8*fi);c=mix(c,vec3(.5,.47,.42)*(.6+.6*n1),(1.-jo)*.35);c=mix(c,vec3(.16,.22,.07),smoothstep(.5,.7,ng+plat*.12)*.5*uFxBruit);bh=(jo*.6+fi*.5)*.06;}
else if(k<2.5){vec2 q=vec2(u/1.45,hh/3.6);al=hash2(floor(q)+3.7);vec2 f=abs(fract(q)-.5);float me=smoothstep(.47,.49,f.x)+smoothstep(.475,.49,f.y);float ds=1.-smoothstep(40.,120.,length(vViewPosition));c*=.55+.35*al+.3*fract(v*.11);c=mix(c,vec3(.6,.63,.65),clamp(me,0.,1.)*.7*ds);fR=mix(.09,.5,clamp(me,0.,1.)*ds);fM=.25;al*=1.-clamp(me,0.,1.);}
else if(k<3.5){float on=sin(u*30.);c*=.86+.14*on*(1.-smoothstep(15.,60.,length(vViewPosition)));float ru=smoothstep(.5,.75,n1*.5+ng*.55);c=mix(c,c*vec3(.85,.56,.4),ru*.5*uFxBruit);fR=.5;fM=.35;bh=on*.006;}
else if(k<4.5){vec2 q=vP.xz*1.75,s3=vec2(1.,1.7320508),a=mod(q,s3)-s3*.5,b=mod(q-s3*.5,s3)-s3*.5,g=dot(a,a)<dot(b,b)?a:b,id=q-g;vec2 ag=abs(g);float e=.5-max(ag.x,dot(ag,vec2(.5,.8660254)));float ds=length(vViewPosition),jo=mix(smoothstep(.0,.05,e),.88,smoothstep(12.,35.,ds));c*=(.72+.34*hash2(floor(id*4.+.5)))*(.78+.4*n1)*mix(.42,1.,jo);bh=jo*.012;fR=mix(.85,.3,uMouille);}
else if(k<5.5){vec2 q=vec2(u/.95,(hh+floor(u/.95)*.7)/2.1);float hp=hash2(floor(q));vec2 f=abs(fract(q)-.5);c=hp<.26?vec3(.05,.17,.5):hp<.42?vec3(.6,.62,.6):hp<.56?vec3(.62,.33,.05):hp<.7?vec3(.38,.05,.035):hp<.85?vec3(.2,.4,.55):vec3(.09,.1,.12);c*=1.-.6*max(smoothstep(.45,.49,f.x),smoothstep(.47,.49,f.y));fR=.35;}
else if(k<6.5){c*=.72+.34*n1+.2*(ng-.4);c*=mix(1.,1.-smoothstep(.5,.85,cl)*.34*(1.-plat)-smoothstep(.55,.72,ng)*.16,uFxBruit);bh=fi*.006;fR=mix(.9,.35,uMouille*plat);}
else if(k<8.5){c*=.9+.14*n1;fR=.38;fM=.05;}
else if(k<9.5){c*=.7+.5*n1;fR=.05;fM=.1;}
else if(k<10.5){float hb=(texture2D(uN,vP.xz*1.7).r+texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.73).r)*.5,pr=1.-smoothstep(10.,50.,length(vViewPosition));c*=.86+.24*ng+(hb-.5)*.7*pr;bh=hb*.02;fR=.95;}
else if(k<11.5){float qs=fract(u*2.),ds=1.-smoothstep(25.,90.,length(vViewPosition));c*=mix(.86,mix(.35,1.,smoothstep(.04,.1,qs)*smoothstep(.96,.9,qs)),ds)*(plat>.5?.82:1.);fR=.42;}
else if(k<12.5){float gr=texture2D(uN,vP.xz*5.).r;c*=.9+.12*ng+(gr-.5)*.22*(1.-smoothstep(4.,20.,length(vViewPosition)));bh=gr*.004;fR=mix(.85,.3,uMouille);}
else if(k>13.5){c*=k>14.5?.9+.14*n1:1.;fR=k>14.5&&plat>.5&&hh<.3?.3:.8;}
else{float gt=(texture2D(uN,vP.xz*2.3).r+texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.61).r)*.5;c*=.86+.3*ng+(gt-.5)*.75*(1.-smoothstep(15.,70.,length(vViewPosition))*.6);c=mix(c,c*vec3(1.22,.97,.76),smoothstep(.42,.72,texture2D(uN,vP.xz*.012+.37).g)*.7);c=mix(c,c*vec3(.72,.74,.76),smoothstep(.55,.75,n1)*.5);bh=gt*.015;fR=mix(.98,.45,uMouille);}
diffuseColor.rgb*=c;`;
// objets, voitures, gens : le code de matiere est dans uv.x (voir modeles.js)
function objets(STD,gens){const m0=STD?new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0,envMapIntensity:1}):new THREE.MeshLambertMaterial({vertexColors:true}),m=m0;m.customProgramCacheKey=()=>'objets'+STD+gens;
  m.onBeforeCompile=s=>{if(gens){s.uniforms.uPose=uPose;s.uniforms.uVn=bruitTissu()}s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vK;varying vec3 vL0;'+(gens?'varying vec2 vB;'+POSE_GLSL:'')).replace('#include <beginnormal_vertex>','vec3 objectNormal=normal;vK=uv;vL0=position;vec3 pM=position;'+(gens?'vB=vec2(aB.x,iP);articuler(pM,objectNormal);':'')).replace('#include <begin_vertex>','vec3 transformed=pM;').replace('#include <color_vertex>','#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nif(min(color.r,min(color.g,color.b))<.95&&(uv.x>-3.5||uv.x<-4.5))vColor=color;\n#endif'); // la couleur choisie ne teinte que la carrosserie et les tissus clairs
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vK;varying vec3 vL0;'+(gens?'varying vec2 vB;'+HABITS_FN:'')).replace('#include <color_fragment>',`float k=floor(vK.x+.5);float fR=.88,fM=0.;${gens?HABITS_MAIN:''}
if(k>-6.5&&k<-5.5){ // tissu a motifs : bandes, rosaces, points, dans la couleur du vetement
  vec2 q=vec2(atan(vL0.x,vL0.z)*1.59,vL0.y*5.5);vec2 g=fract(q)-.5;float r=length(g),a=atan(g.y,g.x);float mo=smoothstep(.05,.0,abs(r-.27-.07*cos(a*6.)))+smoothstep(.11,.07,r);float bd=smoothstep(.42,.46,abs(fract(vL0.y*1.4)-.5));
  vec3 cl=vColor;float lu=dot(cl,vec3(.33));vec3 op=mix(vec3(.93,.88,.74),cl.gbr*.5,step(.45,lu));diffuseColor.rgb*=mix(cl,op,clamp(mo*.8+bd,0.,1.));}
else{diffuseColor.rgb*=vColor;if(k<-3.5&&k>-4.5){fR=.28;fM=.12;float po=smoothstep(.78,.22,vL0.y+hash2(floor(vL0.zy*9.))*.08);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.28,.2),po*.5);fR=mix(fR,.8,po);}else if(k<-4.5&&k>-5.5){fR=.06;fM=.2;}else if(k<-2.5&&k>-3.5){fR=.3;fM=.85;}}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(1.,mix(fR,fR*.45,uMouille),uFxMat);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=fM*uFxMat;');
    if(gens)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=bumpN(-vViewPosition,normal,hH,uFxRelief);');
    commun(s,null,{emis:'if(k<-6.5)totalEmissiveRadiance+=(k<-8.5?vec3(7.,6.,4.4):k<-7.5?vec3(3.2,.16,.08):vec3(8.,5.2,2.6))*uNuit;'})};
  return m}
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
export const villes=[];
// clotures le long des rues, posees quand toute la ville est debout : plaques de tole inegales ou murs de parpaings,
// seulement devant une maison, avec des passages. Les passants gardent leur trottoir (2,3 m) et les voitures garees aussi.
export const clotures=[];
function panneau(B,x0,z0,x1,z1,nx,nz,tole,i,seed){const P=Math.hypot(x1-x0,z1-z0),g0=ground(x0,z0),g1=ground(x1,z1),b=Math.min(g0,g1)-.25,h=tole?1.75+((seed*13+i*29)%17)/17*.42:1.75,co=tole?[255,255,255]:[172,168,160],s=tole?9:6,u=i*(tole?.86:1.72)+.001,v=u+(tole?.858:1.718),sd=tole?seed:5*(seed%50);
  for(const k of[1,-1]){const N=[nx*k,0,nz*k],e=k*(tole?.02:.09),X0=x0+nx*e,Z0=z0+nz*e,X1=x1+nx*e,Z1=z1+nz*e,q=[B.v(X0,b,Z0,N,co,u,.01,99,b,s,sd,0),B.v(X1,b,Z1,N,co,v,.01,99,b,s,sd,0),B.v(X1,g1+h,Z1,N,co,v,g1+h-b,99,b,s,sd,0),B.v(X0,g0+h,Z0,N,co,u,g0+h-b,99,b,s,sd,0)];
    const y=(z1-z0)*nx-(x1-x0)*nz>0?k:-k;y>0?B.i.push(q[0],q[2],q[1],q[0],q[3],q[2]):B.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  if(!tole)B.box((x0+x1)/2,(g0+g1)/2+h,(z0+z1)/2,P/2,.05,.13,[150,147,140],b,Math.atan2(z1-z0,x1-x0))}
function*clore(scene){const cell=new Map(),r=rng(4242),o={};let n=0;
  for(const R of roads){if(R.c>2||R.len<14)continue;for(const sd of[1,-1]){let s=2+r()*6;while(s<R.len-6){const l=Math.min(9+r()*13,R.len-2-s),t=r(),seed=r()*250|0,d=R.w/2+2.75+r()*.5;const s0=s;s+=l+(r()<.4?1.2:0);if(t>.72||l<5)continue;const tole=t<.5,P=tole?.86:1.72;
      at(R,s0+l/2,o);const mx=o.x+o.dz*sd*d,mz=o.z-o.dx*sd*d;if(MORONI&&mx*mx+mz*mz<330*330)continue;
      let m=null;for(const q of buildings.near(mx,mz,24)){if(q.monu||q.k===3||q.k===5||q.k===7){m=null;break}if(!m)for(const e of[3.5,6,9,12,15,18,21])if(inPoly(q,mx+o.dz*sd*e,mz-o.dx*sd*e)){m=q;break}}if(!m||m.boutique&&r()<.7)continue;
      const N=Math.floor(l/P),po=(r()*(N-1))|0;let deb=null,fx,fz,lx,lz,suite=[];const fin=()=>{if(deb===null)return;const L0=suite;suite=[];if(L0.length*P<2.4){deb=null;return}for(const[x0,z0,x1,z1,nx,nz,i]of L0){const k=Math.floor(x0/CH)+','+Math.floor(z0/CH);let B=cell.get(k);if(!B)cell.set(k,B=new Buf);panneau(B,x0,z0,x1,z1,nx,nz,tole,i,seed);n++;occDisc((x0+x1)/2,(z0+z1)/2,.4,4)}const L=Math.hypot(lx-fx,lz-fz);clotures.push({x:(fx+lx)/2,z:(fz+lz)/2,a:Math.atan2(-(lz-fz),lx-fx),hx:L/2,hz:.08});deb=null};
      for(let i=0;i<N;i++){at(R,s0+i*P,o);const x0=o.x+o.dz*sd*d,z0=o.z-o.dx*sd*d,ox=o.dx,oz=o.dz;at(R,s0+(i+1)*P,o);const x1=o.x+o.dz*sd*d,z1=o.z-o.dx*sd*d,nx=-o.dz*sd,nz=o.dx*sd;let ok=i!==po&&!(tole&&i===po+1)&&ox*o.dx+oz*o.dz>.999;
        for(const e of[-.8,0,.8])for(const[x,z]of[[x0,z0],[x1,z1]])if(occAt(x+nx*e,z+nz*e)&9)ok=false;
        if(ok)for(const q of roadHash.near(x0,z0,9)){if(q.c>2&&q.w<1.5)continue;const u=clamp(((x0-q.ax)*q.dx+(z0-q.az)*q.dz)/q.l2,0,1);if(Math.hypot(q.ax+q.dx*u-x0,q.az+q.dz*u-z0)<q.w/2+2.4){ok=false;break}}
        if(!ok||Math.abs(ground(x0,z0)-ground(x1,z1))>.5){fin();continue}
        if(deb!==null&&(x1-x0)*(lx-fx)+(z1-z0)*(lz-fz)<.9995*Math.hypot(x1-x0,z1-z0)*Math.hypot(lx-fx,lz-fz))fin();if(deb===null){deb=i;fx=x0;fz=z0}lx=x1;lz=z1;suite.push([x0,z0,x1,z1,nx,nz,i])}
      fin()}}if(n>400){n=0;yield 0}}
  for(const B of cell.values()){const m=B.mesh(mats.wall);m.userData.det=1;scene.add(m);villes.push(m)}}
function oneBuilding(B,k,lv,p,r,Bd){
  const n=p.length/2;let lo=1e9,hi=-1e9,ar=0,cx=0,cz=0;
  for(let i=0;i<n;i++){const j=(i+1)%n,g=ground(p[i*2],p[i*2+1]);lo=Math.min(lo,g);hi=Math.max(hi,g);ar+=p[i*2]*p[j*2+1]-p[j*2]*p[i*2+1];cx+=p[i*2]/n;cz+=p[i*2+1]/n}ar=Math.abs(ar)/2;if(remplace(cx,cz))return;
  buildings.add(p,Math.min(...p.filter((_,i)=>!(i&1))),Math.min(...p.filter((_,i)=>i&1)),Math.max(...p.filter((_,i)=>!(i&1))),Math.max(...p.filter((_,i)=>i&1)));occPoly(p);
  if(k<20&&hi-lo>1.4)hi=lo+1.4+(hi-lo-1.4)*.35;
  if(k>=20){landmarks.push({k,p,g:hi,cx,cz});return}
  const dc=Math.hypot(cx,cz),medina=MORONI&&dc<330&&cx<230;
  const town=dc<1500;
  if(!lv)lv=k===3?1+(ar>140):k===7||k===5?1:k===6||k===4?2:k===2?1+(r()<.55)+(r()<.2):ar<45?1:r()<(medina?.3:town?.52:.72)?1:r()<.82?2:3;
  let st=k===2?1:k===3?2:k===4||k===6?3:k===5||k===7?4:medina?5:r()<.09?6:0;
  const poi=[...poiHash.near(cx,cz,2)];if(st===0&&town&&r()<.13)st=1;
  p.k=k;p.boutique=st===1;const seed=r()*250|0,h2=(seed*37%251)/251,h3=(seed*91%241)/241;let col=st===2?[255,255,250]:medina?pick(r,[PAL[0],PAL[3],PAL[9],PAL[13],PAL[15],PAL[1]]):st===4?pick(r,ROOF):st===6?CONC[1]:pick(r,PAL);
  const f=.9+r()*.13;col=col.map(v=>Math.min(255,v*f));
  // releve de rue : beaucoup de facades gris ciment jamais peintes, quelques turquoises, peu de jaune vif
  if(!medina&&(st===0||st===1||st===6)){if(h2<.4)col=[[150,149,145],[168,165,158],[136,137,136],[182,178,168]][seed%4];else if(h2<.435)col=[112,176,174];else if(h2<.48)col=[142,168,196];else{const g=(col[0]+col[1]+col[2])/3;col=col.map(v=>v*.72+g*.28)}}
  const base=lo-1.2,H=lv*3,top=hi+H;
  const tin=n===4&&k!==3&&k!==4&&ar<330&&lv<=2&&!medina&&r()<(town?.56:.74),flat=!tin,par=flat&&k!==7?(st===6?.0:.55):0;if(tin&&lv===1&&ar<75&&st===0&&h3<.45)st=8;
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
      if(r()<.24)Bd.box(tx,top+1,tz,.7,1,.7,r()<.7?[34,34,36]:[70,120,170],base,an);
      if(r()<.3)for(let a=0;a<n&&a<8;a++)Bd.box(lerp(p[a*2],cx,.03),top+par+.5,lerp(p[a*2+1],cz,.03),.13,.6,.13,[150,145,136],base,an); // fers en attente
      if(ar>90&&lv<4&&r()<.3)B.box(lerp(p[0],cx,.5),top+1.25,lerp(p[1],cz,.5),1.6,1.25,1.5,col,base,an)}
  }
  // facade cote rue : balcons, auvents de tole des boutiques, climatiseurs. C'est ce qui donne du volume a la rue.
  if(k!==3&&k!==5&&k!==7&&ar>38&&dc<4200){const nr=nearRoad(cx,cz,34,3);if(nr&&nr.d<nr.s.w/2+Math.sqrt(ar)+7){let bi=-1,bs=.35,bl=0;for(let i=0;i<n;i++){const j=(i+1)%n,dx=p[j*2]-p[i*2],dz=p[j*2+1]-p[i*2+1],l=Math.hypot(dx,dz);if(l<3.2)continue;const mx=(p[i*2]+p[j*2])/2,mz=(p[i*2+1]+p[j*2+1])/2,vx=nr.x-mx,vz=nr.z-mz,q=(vx*dz-vz*dx)/l/(Math.hypot(vx,vz)||1);if(q>bs){bs=q;bi=i;bl=l}}
    if(bi>=0){const j=(bi+1)%n,dx=(p[j*2]-p[bi*2])/bl,dz=(p[j*2+1]-p[bi*2+1])/bl,nx=dz,nz=-dx,mx=(p[bi*2]+p[j*2])/2,mz=(p[bi*2+1]+p[j*2+1])/2,an=Math.atan2(dz,dx),bo=(u,y,o,hx,hy,hz,cl)=>Bd.box(mx+dx*u+nx*o,y,mz+dz*u+nz*o,hx,hy,hz,cl,base,an);
      let lib=9;for(const u of[-.45,-.2,0,.2,.45]){const X=mx+dx*bl*u,Z=mz+dz*bl*u;for(const s of roadHash.near(X,Z,9)){if(s.c>2)continue;const t=clamp(((X-s.ax)*s.dx+(Z-s.az)*s.dz)/s.l2,0,1);lib=Math.min(lib,Math.hypot(s.ax+s.dx*t-X,s.az+s.dz*t-Z)-s.w/2)}}
      const garde=r()<.5?col:pick(r,[[70,72,74],[235,232,222],[120,84,54]]);
      if(lv>=2&&r()<.62&&lib>.65)for(let f=1;f<lv;f++){const y=hi+f*3,w=bl*(.3+r()*.18),pr=Math.min(.5+r()*.18,lib/2);bo(0,y-.07,pr,w,.09,pr,CONC[f%4]);bo(0,y+.92,pr*2-.04,w,.035,.035,garde);for(const s of[-1,1])bo(s*(w-.03),y+.48,pr,.03,.46,pr,garde);if(garde===col)bo(0,y+.45,pr*2-.04,w,.45,.04,garde);else for(let u=-w+.25;u<w;u+=.42)bo(u,y+.45,pr*2-.04,.014,.45,.014,garde)}
      else if((st===1||r()<.2)&&lv<3&&lib>.6){const av=Math.min(1.44,lib-.05);const w=bl*(.36+r()*.12),cl=pick(r,ROOF);bo(0,hi+2.72,av/2,w,.035,av/2+.02,cl);for(const s of[-1,1])bo(s*(w-.08),hi+1.3,av-.06,.035,1.42,.035,[120,112,100])}
      if(seed%5<2)bo(bl*.32*(seed%2?1:-1),hi+1.55,.07,.13,.2,.07,[176,178,176]);
      if(lv>1&&r()<.3)bo((r()-.5)*bl*.6,hi+3*(lv-1)+2.35,.2,.42,.27,.18,[232,232,226])}}}
  if(k===3){ // minaret
    let b=0,bd=1e9;const nr=nearRoad(cx,cz,60);for(let i=0;i<n;i++){const d=nr?Math.hypot(p[i*2]-nr.x,p[i*2+1]-nr.z):i;if(d<bd){bd=d;b=i}}
    const w=clamp(Math.sqrt(ar)*.07,.75,1.5),mx=lerp(p[b*2],cx,.1),mz=lerp(p[b*2+1],cz,.1),an=Math.atan2(p[3]-p[1],p[2]-p[0]),h=H+clamp(Math.sqrt(ar)*.5,5,12),wh=[250,250,244],gr=pick(r,[[60,130,90],[230,225,205],[90,150,160]]);
    B.box(mx,hi+h/2,mz,w,h/2,w,wh,base,an);B.box(mx,hi+h+.12,mz,w*1.35,.14,w*1.35,gr,base,an);B.box(mx,hi+h+1.1,mz,w*.66,1.05,w*.66,wh,base,an);
    for(let i=0;i<5;i++){const a=i/5*Math.PI/2;B.box(mx,hi+h+2.15+Math.sin(a)*w*1.1,mz,w*.82*Math.cos(a)+.03,.13*w+.06,w*.82*Math.cos(a)+.03,gr,base,an+i*.5)}
    B.box(mx,hi+h+2.6+w*1.1,mz,.05,.5,.05,[200,170,70],base)}
}
function placeSigns(){ // chaque commerce de la carte recoit son enseigne sur le mur le plus proche de la rue
  const L=[];
  for(const[k,t,x,z]of W.pois){if(k==='q'||k==='w'||remplace(x,z))continue;let best=null,bs=26;const nr=nearRoad(x,z,45);
    for(const p of buildings.near(x,z,22)){if(p.monu)continue;const n=p.length/2;for(let i=0;i<n;i++){const j=(i+1)%n,ax=p[i*2],az=p[i*2+1],bx=p[j*2],bz=p[j*2+1],l=Math.hypot(bx-ax,bz-az);if(l<2.4)continue;const mx=(ax+bx)/2,mz=(az+bz)/2,nx=(bz-az)/l,nz=-(bx-ax)/l;if(nr&&(nr.x-mx)*nx+(nr.z-mz)*nz<.5)continue;const s=Math.hypot(mx-x,mz-z)+(nr?Math.hypot(nr.x-mx,nr.z-mz)*.6:0);if(s<bs){bs=s;best={ax,az,bx,bz,l,mx,mz,nx,nz}}}}
    if(best)L.push({k,t:t.length>26?t.slice(0,25)+'…':t,...best,pr:Math.hypot(x,z)})}
  L.sort((a,b)=>a.pr-b.pr);const tex=signAtlas(L),pos=[],uv=[],nor=[],idx=[];const used={};
  for(const s of L){if(!s.uv)continue;const key=(s.mx|0)+','+(s.mz|0),lv=used[key]=(used[key]||0)+1;const w=Math.min(s.l*.94,s.a*.78),h=w/s.a,y=Math.max(ground(s.ax,s.az),ground(s.bx,s.bz))+2.72+(lv-1)*.85,dx=(s.bx-s.ax)/s.l,dz=(s.bz-s.az)/s.l,o=.12,b=pos.length/3;
    for(const[a,c,u,v]of[[1,-1,0,1],[-1,-1,2,1],[-1,1,2,3],[1,1,0,3]]){pos.push(s.mx+dx*a*w/2+s.nx*o,y+c*h/2,s.mz+dz*a*w/2+s.nz*o);uv.push(s.uv[u],s.uv[v]);nor.push(s.nx,.15,s.nz)}
    idx.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);
  signs.push(L.length);const me=new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});me.onBeforeCompile=s=>commun(s,null,{emis:'totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.35;'});return new THREE.Mesh(g,me)}
// Construit la ville par paquets, du centre vers l'exterieur
export function* buildCity(scene){
  const cells=new Map(),b=W.b,e=[];let o=0;
  while(o<b.length){const s=o,n=b[o+2];const x=b[o+3]/10,z=b[o+4]/10;o+=3+n*2;const i=Math.floor(x/CH),j=Math.floor(z/CH),k=i+','+j;let c=cells.get(k);if(!c)cells.set(k,c={d:Math.hypot((i+.5)*CH,(j+.5)*CH),l:[]});c.l.push(s)}
  for(const n of construire(scene,mats,villes,buildings,landmarks))yield{p:.002,d:0};
  const blocs=new Map();for(const[k,c]of cells){const[i,j]=k.split(',').map(Number),q=Math.floor(i/2)+','+Math.floor(j/2);let b=blocs.get(q);if(!b)blocs.set(q,b={B:new Buf(),n:0});b.n++;c.bloc=b} // quatre carres voisins dans un seul envoi a la carte graphique
  const list=[...cells.values()].sort((a,c)=>a.d-c.d);let done=0;
  for(let ci=0;ci<list.length;ci++){const c=list[ci],B=c.bloc.B,Bd=new Buf(),r=rng(ci*77+5);
    for(const s of c.l){const n=b[s+2],p=[];let x=0,z=0;for(let i=0;i<n;i++){x+=b[s+3+i*2];z+=b[s+4+i*2];p.push(x/10,z/10)}if(!surRue(p)){const q=b[s]<20?raboter(p):p;if(q)oneBuilding(B,b[s],b[s+1],q,r,Bd)}if(++done%60===0)yield{p:done/W.nb,d:Math.max(0,c.d-CH)}}
    for(const[q,det]of[[--c.bloc.n?null:B,0],[Bd,1]])if(q&&q.i.length){const m=q.mesh(mats.wall);m.userData.det=det;scene.add(m);villes.push(m)}}
  for(const n of clore(scene))yield{p:.999,d:0};
  {const e=placeSigns();e.name='enseignes';scene.add(e)};yield{p:1,d:99999}
}
// ---------- rues
// Le relief (30 m) noie quelques routes du bord de mer : on remet le sol au sec sous chaque rue, avant de dessiner le terrain
export function releverRoutes(){let n=0;const nx=W.nx;for(const[,w,,q]of W.roads)for(let i=2;i<q.length;i+=2){const ax=q[i-2]/10,az=q[i-1]/10,dx=q[i]/10-ax,dz=q[i+1]/10-az,l=Math.hypot(dx,dz)||1,m=w/2+2;for(let t=0;t<=l;t+=5)for(const o of[-m,0,m]){const x=ax+dx*t/l+dz/l*o,z=az+dz*t/l-dx/l*o,I=Math.floor((x-W.x0)/W.cell),J=Math.floor((z-W.z0)/W.cell);if(I<0||J<0||I>=nx-1||J>=W.nz-1)continue;for(const k of[J*nx+I,J*nx+I+1,(J+1)*nx+I,(J+1)*nx+I+1])if(W.H[k]<.95&&W.H[k]>-9){W.H[k]=.95;n++}}}return n}
// un batiment dessine en plein milieu d'une rue vient d'une erreur de carte : on ne le construit pas
function surRue(p){let cx=0,cz=0,r=0;const n=p.length/2;for(let i=0;i<p.length;i+=2){cx+=p[i]/n;cz+=p[i+1]/n}for(let i=0;i<p.length;i+=2)r=Math.max(r,Math.hypot(p[i]-cx,p[i+1]-cz));for(const s of roadHash.near(cx,cz,r)){if(s.c>2)continue;const l=Math.sqrt(s.l2);for(let t=0;t<=l;t+=1.5){const x=s.ax+s.dx*t/l,z=s.az+s.dz*t/l;if(Math.hypot(x-cx,z-cz)<r&&inPoly(p,x,z))return true}}return false}
// les contours de la carte mordent souvent d'un a trois metres sur la chaussee : on coupe la maison au bord de la rue
const coupe=(p,nx,nz,k)=>{const o=[],n=p.length/2;for(let i=0;i<n;i++){const j=(i+1)%n,ax=p[i*2],az=p[i*2+1],bx=p[j*2],bz=p[j*2+1],a=ax*nx+az*nz-k,b=bx*nx+bz*nz-k;if(a>=0)o.push(ax,az);if(a*b<0){const t=a/(a-b);o.push(ax+(bx-ax)*t,az+(bz-az)*t)}}return o};
const aire=p=>{let a=0;for(let i=0,n=p.length;i<n;i+=2){const j=(i+2)%n;a+=p[i]*p[j+1]-p[j]*p[i+1]}return Math.abs(a)/2};
export const bordRue=s=>s.w/2+(s.c===0?.75:s.c===1?.5:.3);
function raboter(p0){let p=p0;const A0=aire(p0);for(let tour=0;tour<2;tour++){let cx=0,cz=0,r=0,fait=false;const n=p.length/2;for(let i=0;i<p.length;i+=2){cx+=p[i]/n;cz+=p[i+1]/n}for(let i=0;i<p.length;i+=2)r=Math.max(r,Math.hypot(p[i]-cx,p[i+1]-cz));
    for(const s of roadHash.near(cx,cz,r+5)){if(s.c>2)continue;const l=Math.sqrt(s.l2),ux=s.dx/l,uz=s.dz/l,m=bordRue(s),t0=s.ax*ux+s.az*uz;let nx=-uz,nz=ux,d=(cx-s.ax)*nx+(cz-s.az)*nz;if(Math.abs(d)>r+m)continue;if(d<0){nx=-nx;nz=-nz}const k=s.ax*nx+s.az*nz;
      let q=coupe(p,-nx,-nz,-(k+m-.02));if(q.length>5)q=coupe(q,nx,nz,k-m);if(q.length>5)q=coupe(q,ux,uz,t0-.6);if(q.length>5)q=coupe(q,-ux,-uz,-(t0+l+.6));if(q.length<6||aire(q)<.02)continue;
      p=coupe(p,nx,nz,k+m);fait=true;if(p.length<6||aire(p)<Math.max(9,A0*.35))return null}
    if(!fait)break}
  if(p===p0)return p0;const o=[];for(let i=0;i<p.length;i+=2){const n=o.length;if(!n||Math.hypot(p[i]-o[n-2],p[i+1]-o[n-1])>.12)o.push(p[i],p[i+1])}return o.length>5?o:null}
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
    if(R.c===0&&R.w>5.6)ribbon(R,R.w+2.8,.05,[170,160,140],2);else if(R.c===1&&R.w>4.6)ribbon(R,R.w+2.2,.045,[166,154,134],2);
    ribbon(R,R.w,[.18,.14,.11,.08,.06][R.c],c,[5,4,3,0,1][R.c]);
    if(R.c===0&&R.w>6.5){const o={},q={};for(let s=4;s<R.len-6;s+=9){at(R,s,o);at(R,s+3,q);const c0=Math.floor(R.p[0]/900)+','+Math.floor(R.p[1]/900),G=cells.get(c0),b=G.p.length/3,nx=o.dz*.07,nz=-o.dx*.07;for(const[k,s2]of[[o,1],[o,-1],[q,-1],[q,1]]){G.p.push(k.x+nx*s2,ground(k.x,k.z)+.235,k.z+nz*s2);G.c.push(225,220,205)}G.l[6].push(b,b+1,b+2,b,b+2,b+3)}}}
  for(const G of cells.values()){const g=new THREE.BufferGeometry(),n=G.p.length;g.setAttribute('position',new THREE.Float32BufferAttribute(G.p,3));const N=new Int8Array(n);for(let i=1;i<n;i+=3)N[i]=127;g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(G.c),3,true));
    // une seule face vers le haut, quel que soit le sens du trace
    const ix=G.l.flat(),P=G.p;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;if((P[b+2]-P[a+2])*(P[c]-P[a])-(P[b]-P[a])*(P[c+2]-P[a+2])<0){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}}
    g.setIndex(ix);const m=new THREE.Mesh(g,mats.road);m.receiveShadow=true;m.renderOrder=1;scene.add(m);g.computeBoundingSphere();rues.push(m)}
  // terrains de sport, places, jardins
  const P=[],C=[],I=[];const AC=[[176,128,88],[98,122,66],[150,146,118],[146,138,124]].map(lin);
  for(const[k,q]of W.areas){const s=[];for(let i=0;i<q.length;i+=2)s.push(new THREE.Vector2(q[i]/10,q[i+1]/10));if(s.length<3)continue;
    const emit=(a,b,c,d)=>{const m=Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a));if(m>12&&d<7){if(m===a.distanceTo(b)){const h=a.clone().lerp(b,.5);emit(a,h,c,d+1);emit(h,b,c,d+1)}else if(m===b.distanceTo(c)){const h=b.clone().lerp(c,.5);emit(a,b,h,d+1);emit(a,h,c,d+1)}else{const h=a.clone().lerp(c,.5);emit(a,b,h,d+1);emit(h,b,c,d+1)}return}
      const o=P.length/3;for(const v of[a,b,c]){P.push(v.x,ground(v.x,v.y)+.05,v.y);C.push(...AC[k])}if((b.y-a.y)*(c.x-a.x)-(b.x-a.x)*(c.y-a.y)<0)I.push(o,o+2,o+1);else I.push(o,o+1,o+2)};
    for(const t of THREE.ShapeUtils.triangulateShape(s,[]))emit(s[t[0]],s[t[1]],s[t[2]],0)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const N=new Int8Array(P.length);for(let i=1;i<N.length;i+=3)N[i]=127;g.setAttribute('normal',new THREE.BufferAttribute(N,3,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(C),3,true));g.setIndex(I);const m=new THREE.Mesh(g,mats.road);m.receiveShadow=true;scene.add(m);
}
// ---------- relief
// mailles du bord de mer : coupees net le long du quai
const dansQuai=(i,j)=>{const x=W.x0+i*W.cell,z=W.z0+j*W.cell;return W.quai&&x>-190&&x<86&&z>-125&&z<130},coupes=[];
function terreQuai(scene,c){const p=[],n=[],k=[],tmp=new THREE.Color,d=W.cell;for(const[i,j]of coupes){const x=W.x0+i*d,z=W.z0+j*d;for(const t of[[[x,z],[x,z+d],[x+d,z]],[[x+d,z],[x,z+d],[x+d,z+d]]])decouper(t,(q,mer)=>{let cx=0,cz=0;for(const a of q){cx+=a[0]/q.length;cz+=a[1]/q.length}const y=q.map(a=>{const X=a[0]+(cx-a[0])*.002,Z=a[1]+(cz-a[1])*.002;return ground(X,Z)});let g=c[W.G[(j+1)*W.nx+i]]||c[0];if(mer)g=[.36,.38,.33];tmp.setRGB(g[0],g[1],g[2],THREE.SRGBColorSpace);const e=2,nx=ground(cx-e,cz)-ground(cx+e,cz),nz=ground(cx,cz-e)-ground(cx,cz+e),raide=Math.hypot(nx,nz)>2,N=raide?[0,1,0]:(l=>[nx/l,4/l,nz/l])(Math.hypot(nx,4,nz));
    for(let a=1;a<q.length-1;a++){const T=[0,a,a+1],s=(q[a][0]-q[0][0])*(q[a+1][1]-q[0][1])-(q[a][1]-q[0][1])*(q[a+1][0]-q[0][0]);if(s>0){T[1]=a+1;T[2]=a}for(const o of T){p.push(q[o][0],y[o],q[o][1]);n.push(...N);k.push(tmp.r,tmp.g,tmp.b)}}})}
  const g=new THREE.BufferGeometry();for(const[a,v]of[['position',p],['normal',n],['color',k]])g.setAttribute(a,new THREE.Float32BufferAttribute(v,3));const m=new THREE.Mesh(g,mats.ground);m.receiveShadow=true;scene.add(m)}
const reliefs=[],rues=[];
// finesse du relief et des rues selon la distance ; avec la photo aerienne, les rues lointaines sont deja peintes sur le sol
export function finesse(cam,haut,photo){const P=cam.position;for(const m of reliefs){const b=m.geometry.boundingSphere,d=b.center.distanceTo(P)-b.radius,u=m.userData,l=d>2200?2:d>650?1:0;if(l!==u.lod){u.lod=l;m.geometry.setIndex(u.lods[l])}}const R=haut>250?1e9:photo?900:2400;for(const m of rues){const b=m.geometry.boundingSphere;m.visible=b.center.distanceTo(P)-b.radius<R}}
export function buildTerrain(scene){
  const T=60,H=W.H,nx=W.nx,nz=W.nz,cols=[[150,142,112],[122,130,78],[84,102,56],[222,204,160],[66,62,60]],c=cols.map(a=>a.map(v=>v/255)),tmp=new THREE.Color();
  for(let cz=0;cz<nz-1;cz+=T)for(let cx=0;cx<nx-1;cx+=T){const w=Math.min(T,nx-1-cx),h=Math.min(T,nz-1-cz),p=[],n=[],k=[],idx=[];let any=false,quai=false;
    for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const X=cx+i,Z=cz+j,a=Z*nx+X,y=H[a];p.push(W.x0+X*W.cell,y,W.z0+Z*W.cell);
      const dx=H[Z*nx+Math.min(nx-1,X+1)]-H[Z*nx+Math.max(0,X-1)],dz=H[Math.min(nz-1,Z+1)*nx+X]-H[Math.max(0,Z-1)*nx+X],l=Math.hypot(dx,32,dz);n.push(-dx/l,32/l,-dz/l);
      let q=c[W.G[a]];if(y<0)q=[.42,.44,.36];tmp.setRGB(q[0],q[1],q[2],THREE.SRGBColorSpace);k.push(tmp.r,tmp.g,tmp.b)}
    const s=w+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=(cz+j)*nx+cx+i;if(H[a]<-1&&H[a+1]<-1&&H[a+nx]<-1&&H[a+nx+1]<-1)continue;any=true;if(dansQuai(cx+i,cz+j)){quai=true;coupes.push([cx+i,cz+j]);continue}const b=j*s+i;idx.push(b,b+s,b+1,b+1,b+s,b+s+1)}
    if(!any)continue;
    // relief de loin : mailles 2 puis 5 fois plus larges, avec une jupe qui descend au bord pour cacher les joints
    const lods=[idx];if(!quai)for(const pas of[2,5]){const I=[],pi=m=>{const L=[];for(let v=0;v<m;v+=pas)L.push(v);L.push(m);return L},X=pi(w),Z=pi(h),y=(i,j)=>H[(cz+j)*nx+cx+i];for(let b=0;b<Z.length-1;b++)for(let a=0;a<X.length-1;a++){const i=X[a],i2=X[a+1],j=Z[b],j2=Z[b+1];if(y(i,j)<-1&&y(i2,j)<-1&&y(i,j2)<-1&&y(i2,j2)<-1)continue;I.push(j*s+i,j2*s+i,j*s+i2,j*s+i2,j2*s+i,j2*s+i2)}
      const jupe=(L,f)=>{for(let q=0;q<L.length-1;q++){const a=f(L[q]),b=f(L[q+1]),o=p.length/3;for(const v of[a,b]){p.push(p[v*3],p[v*3+1]-14,p[v*3+2]);n.push(n[v*3],n[v*3+1],n[v*3+2]);k.push(k[v*3],k[v*3+1],k[v*3+2])}I.push(a,b,o,b,o+1,o,a,o,b,b,o,o+1)}};jupe(X,i=>i);jupe(X,i=>h*s+i);jupe(Z,j=>j*s);jupe(Z,j=>j*s+w);lods.push(I)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));g.setIndex(idx);const m=new THREE.Mesh(g,mats.ground);m.receiveShadow=true;scene.add(m);if(lods.length>1){m.userData.lods=[g.index,...lods.slice(1).map(I=>new THREE.BufferAttribute(new Uint16Array(I),1))];m.userData.lod=0;g.computeBoundingSphere();reliefs.push(m)}}
  if(coupes.length)terreQuai(scene,c);
  // le reste de l'ile, avec le Karthala
  const I=W.ile,p=[],k=[],idx=[];
  for(let j=0;j<I.nz;j++)for(let i=0;i<I.nx;i++){const x=I.bx+i*I.c,z=I.bz+j*I.c;let y=I.H[j*I.nx+i];const d=Math.min(x-W.x0,W.x1-x,z-W.z0,W.z1-z);if(d>0)y=ground(x,z)<0?-40:y-Math.min(70,6+d*.3);p.push(x,y,z);
    const t=clamp((y-1500)/700,0,1),n=((i*7349+j*9151)%97)/97;tmp.setRGB(lerp(.29,.36,t)+n*.035,lerp(.375,.33,t)+n*.035,lerp(.22,.28,t),THREE.SRGBColorSpace);k.push(tmp.r,tmp.g,tmp.b)}
  for(let j=0;j<I.nz-1;j++)for(let i=0;i<I.nx-1;i++){const b=j*I.nx+i;if(p[b*3+1]<-30&&p[b*3+4]<-30&&p[(b+I.nx)*3+1]<-30&&p[(b+I.nx)*3+4]<-30)continue;idx.push(b,b+I.nx,b+1,b+1,b+I.nx,b+I.nx+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));g.setIndex(idx);g.computeVertexNormals();scene.add(new THREE.Mesh(g,mats.solid));
}

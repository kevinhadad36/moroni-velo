// La conduite : velo, moto, voitures. Tout ce qui bouge avec le joueur est ici (vitesse, virages, chocs, cabrage, camera).
import * as THREE from 'three';
import {W,ground,clamp,lerp,inPoly} from './util.js';
import {nearRoad,buildings,mats} from './city.js';
import {obstacles,libreMur} from './life.js';
import {marcheur,gareur} from './pied.js';
import {foulee} from './allure.js';
import {bord,pres as presQuai,muret,MURET,creerEau} from './quai.js';
import {voisine} from './regions.js';
import {BATEAUX,barque,jetski,initMer} from './mer.js';
import {veloExt,motoExt,motoPoste,autoPoste,auto,MODELES} from './vehicules.js';
// top : vitesse max (m/s) ; acc : reprise ; emp : empattement ; braq : angle de braquage ; lat : adherence ; hors : perte hors route
export const VEH={
  pied:{nom:'À pied',type:'pied',top:1.9,sprint:5.6,R:.3,cam:[3.3,2.05]},
  velo:{nom:'Vélo',type:'velo',top:9.5,sprint:15,R:.42},
  moto:{nom:'Moto 125',type:'moto',top:22,acc:6.2,emp:1.28,braq:.5,lat:6.8,frein:10.5,hors:.6,R:.48,cam:[3.9,1.75]},
  // voitures. top : allure de ville ; sprint : ligne droite ou touche Maj ; dir : vivacite du volant ; vir : vitesse tenue en virage serre ;
  // aide : force avec laquelle elle suit la rue quand on ne touche pas au volant ; roulis : balancement de la caisse
  puce:{nom:'Petite citadine',type:'auto',top:14,sprint:21,acc:4.8,emp:2.45,braq:.58,lat:9,frein:11,hors:.55,R:.77,av:1.0,dir:5.4,vir:7,aide:2.4,roulis:.005,cam:[6,2.5],teinte:'#c9ccd0'},
  mina:{nom:'Citadine nerveuse',type:'auto',top:16.5,sprint:26,acc:6.6,emp:2.47,braq:.56,lat:10.2,frein:12.5,hors:.45,R:.76,av:1.02,dir:6.8,vir:8.6,aide:1.5,roulis:.004,cam:[5.8,2.35],teinte:'#a3242a'},
  kapu:{nom:'Crossover confort',type:'auto',top:15.5,sprint:23.5,acc:4.5,emp:2.6,braq:.58,lat:8.2,frein:11,hors:.7,R:.8,av:1.16,dir:4.2,vir:7.5,aide:2.9,roulis:.008,cam:[6.5,2.75],teinte:'#d9822b'},
  ravi:{nom:'Petit 4x4',type:'auto',top:15.5,sprint:23,acc:5.3,emp:2.47,braq:.58,lat:7.8,frein:10.5,hors:.95,R:.79,av:1.17,dir:4.6,vir:7.5,aide:1.9,roulis:.012,cam:[6.6,2.8],teinte:'#2f6f7e'},
  mbeba:{nom:'Pick-up',type:'auto',top:14.5,sprint:22,acc:3.7,emp:2.98,braq:.64,lat:6.6,frein:9,hors:.92,R:.8,av:1.55,dir:3.4,vir:7.4,aide:2,roulis:.013,cam:[7.5,3.1],teinte:'#e9e6dc'},
  ...BATEAUX};
const tour=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function initConduite({S,keys,entree,toast,scene,traffic,makeBike,son}){
  const inst=(g,col)=>{const m=new THREE.InstancedMesh(g,mats.solid,1);m.setColorAt(0,new THREE.Color(col));m.setMatrixAt(0,new THREE.Matrix4());m.castShadow=m.receiveShadow=true;m.frustumCulled=false;const o=new THREE.Group();o.add(m);return o};
  const faits={};let rec=0;try{rec=+localStorage.getItem('mv_cabre')||0}catch{}
  // en voiture, on se voit de l'exterieur par defaut (bien plus facile a guider) ; le choix du joueur est garde
  const cleVue=t=>t==='auto'?'mv_vue_auto':t==='pied'?'mv_vue_pied':t==='bateau'?'mv_vue_mer':'mv_vue',vueDe=t=>{try{const r=localStorage.getItem(cleVue(t));return r===null?t==='auto'||t==='pied'||t==='bateau':r==='1'}catch{return t!=='velo'&&t!=='moto'}};let ext=vueDe('velo');
  Object.assign(S,{veh:'velo',wh:0,whv:0,whd:0,chute:0,chocs:0,gaz:0,frn:0,glisse:0,passe:0,rap:0,regime:0,camA:null,elan:0});
  // vue du conducteur et vue de l'exterieur, fabriquees au premier usage
  function modele(v){if(faits[v])return faits[v];const V=VEH[v];let p,e;if(v==='pied'){p=new THREE.Group();e=marcheur(mats)}else if(V.type==='bateau'){const f=v==='jet'?jetski:barque;p=f();e=f(mats)}else if(v==='velo'){p=makeBike();e=veloExt(mats.solid,mats)}else if(v==='moto'){p=motoPoste(mats.solid);e=motoExt(mats.solid,mats)}else{p=autoPoste(mats.solid,v,V.teinte);e=inst(auto(v),V.teinte)}
    if(V.type!=='velo')p.traverse(o=>{if(o.isMesh)o.receiveShadow=true});p.visible=e.visible=false;scene.add(p,e);return faits[v]={p,e}}
  let m=modele('velo');
  const gar=gareur({scene,mat:mats.solid,auto:v=>inst(auto(v),VEH[v].teinte),VEH});
  function changer(v){if(!VEH[v])return;if(v!=='pied'&&VEH[v].type!=='bateau')gar.retirer();S.saut=S.vy=0;m.p.visible=m.e.visible=false;S.veh=v;S.v=S.st=S.wh=S.whv=S.roll=S.elan=0;ext=vueDe(VEH[v].type);S.camA=null;m=modele(v);document.body.dataset.veh=VEH[v].type}
  function vue(){ext=!ext;S.camA=null;try{localStorage.setItem(cleVue(VEH[S.veh].type),+ext)}catch{}}
  const mer=initMer({scene,S,keys,entree,toast,eau:{jaillir:(...a)=>eau.jaillir(...a),rond:(...a)=>eau.rond(...a)},collide:(a,R)=>collide(a,R),changer,son});
  const cacher=()=>{m.p.visible=m.e.visible=false};
  // ----- chocs
  let dernierChoc=-9;const choc=(f,quoi)=>{if(S.veh==='pied'||f<1.6||S.t-dernierChoc<.7)return;dernierChoc=S.t;S.chocs++;if(son)son.choc(Math.min(1,f/9),quoi)};
  // repousse un rond (centre a « av » metres devant le vehicule) hors des murs et des objets
  function collide(av,R){let hit=0,force=0;const fx=Math.sin(S.a),fz=Math.cos(S.a);
    const pousser=(nx,nz,d,mur)=>{S.x+=nx*d;S.z+=nz*d;const f=-(fx*nx+fz*nz)*Math.sign(S.v||1);hit=Math.max(hit,f);force=Math.max(force,f*Math.abs(S.v));if(av){const l=nx*fz-nz*fx;S.a+=clamp(l*d/Math.abs(av)*Math.sign(av)*.7,-.05,.05)}else if(mur){const tx=-nz,tz=nx,s=Math.sign(tx*fx+tz*fz)||1,ta=Math.atan2(tx*s,tz*s);S.a+=Math.atan2(Math.sin(ta-S.a),Math.cos(ta-S.a))*.09}};
    for(let it=0;it<3;it++){let moved=false;const X=()=>S.x+Math.sin(S.a)*av,Z=()=>S.z+Math.cos(S.a)*av;
      for(const p of buildings.near(X(),Z(),R+2)){if(p.bas&&S.veh==='pied')continue;const px=X(),pz=Z(),n=p.length;let bd=1e9,bx=0,bz=0;for(let i=0;i<n;i+=2){const j=(i+2)%n,dx=p[j]-p[i],dz=p[j+1]-p[i+1],t=clamp(((px-p[i])*dx+(pz-p[i+1])*dz)/(dx*dx+dz*dz||1),0,1),qx=p[i]+dx*t,qz=p[i+1]+dz*t,d=Math.hypot(px-qx,pz-qz);if(d<bd){bd=d;bx=qx;bz=qz}}
        const ins=inPoly(p,px,pz);if(!ins&&bd>=R)continue;let nx=(px-bx)/(bd||1),nz=(pz-bz)/(bd||1);if(ins){nx=-nx;nz=-nz}pousser(nx,nz,ins?bd+R:R-bd,true);moved=true}
      if(!moved)break}
    // poteaux, arbres, etals, voitures garees
    for(const o of obstacles(S.x+fx*av,S.z+fz*av,R+3)){const px=S.x+fx*av-o.x,pz=S.z+fz*av-o.z;if(o.r){const d=Math.hypot(px,pz),k=R+o.r-d;if(k>0)pousser(px/(d||1),pz/(d||1),Math.min(k,.14))}
      else{const C=Math.cos(o.a),Sn=Math.sin(o.a),lx=px*C-pz*Sn,lz=px*Sn+pz*C,ex=o.hx+R-Math.abs(lx),ez=o.hz+R-Math.abs(lz);if(ex>0&&ez>0){if(ex<ez){const s=Math.sign(lx||1);pousser(s*C,-s*Sn,Math.min(ex,.14))}else{const s=Math.sign(lz||1);pousser(s*Sn,s*C,Math.min(ez,.14))}}}}
    if(hit>.15){choc(force*(av?.75:1),'mur');S.v*=1-clamp(av?hit*hit:hit,0,.9)*.5}}/* en voiture, froler un mur ralentit a peine */
  // voitures et passants qui bougent : on s'arrete, on ne renverse personne
  function circulation(dt,R){const fx=Math.sin(S.a),fz=Math.cos(S.a),L=VEH[S.veh].av||0;
    for(const c of traffic.cars){if(!c.R)continue;const dx=S.x-c.x,dz=S.z-c.z;if(dx*dx+dz*dz>36)continue;const C=Math.cos(c.a),Sn=Math.sin(c.a);for(const q of L?[L,-L]:[0]){const ax=dx+fx*q,az=dz+fz*q,lx=ax*C-az*Sn,lz=ax*Sn+az*C,px=c.hx+R-Math.abs(lx),pz=c.hz+R-Math.abs(lz);if(px<=0||pz<=0)continue;
        let nx,nz,d;if(px<pz){const s=Math.sign(lx||1);nx=s*C;nz=-s*Sn;d=px}else{const s=Math.sign(lz||1);nx=s*Sn;nz=s*C;d=pz}const k=Math.min(d,(1.2+Math.abs(S.v)+(c.v||0)*1.4)*dt+.004);S.x+=nx*k;S.z+=nz*k;const f=-(fx*nx+fz*nz)*Math.sign(S.v||1);if(f>.1){choc(f*Math.abs(S.v),'auto');S.v*=1-f*Math.min(1,dt*14)}}}
    for(const p of traffic.ppl){if(!p.R)continue;const dx=p.x-S.x,dz=p.z-S.z,d=Math.hypot(dx,dz);if(d>9)continue;const f=dx*fx+dz*fz,l=dx*fz-dz*fx;if(f>0&&Math.abs(l)<R+.55&&f<(L?L+1:0)+.9+Math.abs(S.v)*.25&&S.v>0){{const q=Math.sign(l||1);p.fuite=.9;p.fu=[fz*q,-fx*q]}if(f<L+R+.75)S.v*=1-Math.min(1,dt*9)}}}
  // ----- velo : cabrage. Garder le bouton leve la roue ; il faut doser pour rester en equilibre
  function cabrer(dt,up,br){const tire=(keys.KeyC||entree.cabre)&&!S.chute&&Math.abs(S.v)>1.6&&S.v>0;if(S.chute>0)S.chute=Math.max(0,S.chute-dt);if(!tire&&S.wh<=0){S.wh=S.whv=0;return}
    const eq=.92;let c=-6.4*Math.sin(eq-S.wh);if(tire)c+=7.6+up*.8;if(br)c-=11;S.whv+=(c-S.whv*3.4)*dt;S.wh+=S.whv*dt;
    if(S.wh>.12)S.whd+=S.v*dt;S.v-=S.v*.05*dt;
    if(S.wh>1.3&&!S.chute){S.chute=1.1;S.whv=-3.2;S.v*=.35;S.wh=1.28;toast('Trop haut !','Appuie par petits coups pour garder l’équilibre.');S.whd=0;if(son)son.choc(.4,'roue')}
    if(S.wh<=0){const v=-S.whv;S.wh=S.whv=0;if(son&&v>1)son.choc(Math.min(.5,v*.1),'roue');if(S.whd>5){const d=Math.round(S.whd);if(d>rec){rec=d;try{localStorage.setItem('mv_cabre',d)}catch{}toast(`Cabrage : ${d} m`,'Ton nouveau record !')}else toast(`Cabrage : ${d} m`,`Ton record : ${rec} m`)}S.whd=0}}
  // ----- aide discrete en voiture : suivre la rue quand le volant est lache, s'ecarter d'un mur, se degager quand le nez touche
  function guider(V,sr,av,dt){let w=0;const nr=S.road,lache=Math.abs(sr)<.12;let e=null;if(nr&&nr.d<nr.s.w/2+(S.coince>.35?6:1)){e=tour(Math.atan2(nr.s.dx,nr.s.dz)-S.a);if(Math.abs(e)>Math.PI/2)e=tour(e+Math.PI)}
    if(S.coince>.35){const s=Math.sin(S.a),c=Math.cos(S.a);
      // un poteau ou un arbre juste devant : glisser a cote
      for(const o of obstacles(S.x+s*V.av,S.z+c*V.av,V.R+.6)){if(!o.r)continue;const dx=o.x-S.x,dz=o.z-S.z,l=dx*c-dz*s,k=(l>0?-1:1)*1.1*dt;if(dx*s+dz*c>0&&Math.abs(l)<V.R+o.r+.1&&libreMur(S.x+s*V.av+c*k*8,S.z+c*V.av-s*k*8,V.R)&&libreMur(S.x-s*V.av+c*k*8,S.z-c*V.av-s*k*8,V.R)){S.x+=c*k;S.z-=s*k}break}
      // pivoter seulement si la voiture tient dans la nouvelle position
      const r=lache?(e===null?0:clamp(e*4,-1.1,1.1)):-sr*1.1,a=S.a+Math.sign(r)*.06,s2=Math.sin(a)*V.av,c2=Math.cos(a)*V.av;return libreMur(S.x+s2,S.z+c2,V.R-.06)&&libreMur(S.x-s2,S.z-c2,V.R-.06)?r:0}
    if(lache&&av>2.5&&e!==null&&Math.abs(e)<.5)w+=e*V.aide*Math.min(1,av/6);
    if(av>1.5&&S.v>0){const f=V.av+1.4+av*.3,s=Math.sin(S.a),c=Math.cos(S.a),X=S.x+s*f,Z=S.z+c*f,b=V.R+.3,g=!libreMur(X+c*b,Z-s*b,.15),d=!libreMur(X-c*b,Z+s*b,.15);if(g&&!d&&sr>-.12)w-=.75;else if(d&&!g&&sr<.12)w+=.75}
    return w}
  // ----- descendre, laisser son vehicule la, et le reprendre
  function descendre(){if(mer.est())return S.mode==='ride'&&mer.descendre();S.nage=0;S.hisse=null;S.hc=undefined;if(S.veh==='pied'||S.mode!=='ride')return false;if(Math.abs(S.v)>1.4){toast('Arrête-toi d’abord','Freine, puis descends.');return false}
    const v=S.veh,V=VEH[v],x=S.x,z=S.z,a=S.a,y=S.y,rx=-S.pitch,rz=-S.roll,L=(V.type==='auto'?.86:.3)+.55;let q=null;for(const[l,f]of[[L,0],[-L,0],[L,-.9],[-L,-.9],[0,-(V.av||.6)-1.6],[0,(V.av||.6)+1.6]]){const X=x+Math.cos(a)*l+Math.sin(a)*f,Z=z-Math.sin(a)*l+Math.cos(a)*f;if(libreMur(X,Z,.32)&&ground(X,Z)>.3){q=[X,Z];break}}
    if(!q){toast('Pas la place de descendre ici','Avance un peu.');return false}changer('pied');[S.x,S.z]=q;S.a=a;S.camA=a;gar.poser(v,x,y,z,a,rx,rz);return true}
  const pres=()=>S.veh==='pied'&&gar.distance(S.x,S.z)<1.5;
  function monter(){if(!pres())return false;const g=gar.g;S.x=g.x;S.z=g.z;const a=g.a;changer(g.v);S.a=a;S.camA=a;S.pitch=0;return true}
  // voyage par la carte : le vehicule laisse suit le joueur, gare juste a cote
  function suivre(){const g=gar.g;if(!g||S.veh!=='pied'||gar.distance(S.x,S.z)<60)return;for(const[l,f]of[[2.4,0],[-2.4,0],[0,-4],[0,4.5],[3.4,-3]]){const X=S.x+Math.cos(S.a)*l+Math.sin(S.a)*f,Z=S.z-Math.sin(S.a)*l+Math.cos(S.a)*f;if(libreMur(X,Z,1)&&ground(X,Z)>.5){const h=ground(X,Z)+.1;gar.poser(g.v,X,h,Z,S.a);return}}gar.poser(g.v,S.x-Math.sin(S.a)*4,ground(S.x-Math.sin(S.a)*4,S.z-Math.cos(S.a)*4)+.1,S.z-Math.cos(S.a)*4,S.a)}
  // ----- marcher et courir : on va la ou on pousse, par rapport a ce qu'on regarde
  // sur le quai et dans l'eau : appui sous les pieds (sol ou muret), chute, nage, remontee
  const PROF=-1.12,appui=(x,z)=>ground(x,z)+muret(x,z);let astuce=0;
  const plouf=f=>{eau.jaillir(S.x,S.z,f);if(son&&son.eau)son.eau(f)};
  // se hisser sur le quai : on monte d'abord, puis on avance
  function hisser(dt){const h=S.hisse;h.t+=dt/1.15;const t=Math.min(1,h.t),a=clamp(t/.72,0,1),b=clamp((t-.55)/.45,0,1),e=k=>k*k*(3-2*k);S.x=lerp(h.x0,h.x1,e(b));S.z=lerp(h.z0,h.z1,e(b));S.y=lerp(h.y0,h.y1,e(a));S.a+=clamp(tour(h.a-S.a),-6*dt,6*dt);S.v=0;S.hc=lerp(S.hc??S.y,S.y,1-Math.exp(-dt*8));if(t>=1){S.hisse=null;S.saut=S.vy=0}}
  function nager(dt,fx,fz,but){const ox=S.x,oz=S.z;S.v+=clamp(but-S.v,-1.6*dt,2.2*dt);S.x+=fx*S.v*dt;S.z+=fz*S.v*dt;{const a=S.a,v=S.v;mer.pousser(.4);collide(0,.4);S.a=a;S.v=v;/* une coque en travers : on la contourne par le bout le plus proche */if(but>0&&(S.x-ox)*fx+(S.z-oz)*fz<v*dt*.5){if(!S.cote)for(const o of obstacles(S.x+fx*.6,S.z+fz*.6,1.2))if(o.hz){const c=Math.cos(o.a),s=Math.sin(o.a),lz=(S.x-o.x)*s+(S.z-o.z)*c,k=(lz<0?-1:1)*(s*fz-c*fx);S.cote=Math.sign(k)||1;break}const k=(S.cote||0)*1.1*dt;S.x+=fz*k;S.z-=fx*k;S.cotet=.5}else if((S.cotet=(S.cotet||0)-dt)<0)S.cote=0}
    if(presQuai(S.x,S.z)){const b=bord(S.x,S.z);if(b.d>-.5&&appui(b.x+b.s.nx*.3,b.z+b.s.nz*.3)-ground(S.x,S.z)>1){S.x=b.x-b.s.nx*.5;S.z=b.z-b.s.nz*.5;const vise=fx*b.s.nx+fz*b.s.nz;
      if(!astuce&&but>0){astuce=1;toast('Appuie sur Sauter','Tu remontes sur le quai.')}
      if(b.s.i>1&&(keys.Space||entree.frein)&&!S.sautB&&vise>-.5){const d=b.s.i>=MURET.debut?.25:.7,x1=b.x+b.s.nx*d,z1=b.z+b.s.nz*d;S.hisse={t:0,x0:S.x,z0:S.z,y0:S.y,x1,z1,y1:appui(x1,z1)+.03,a:Math.atan2(b.s.nx,b.s.nz)};S.nage=0;S.sautB=1;plouf(.25);return}}}
    else if(ground(S.x,S.z)-ground(ox,oz)>.8){S.x=ox;S.z=oz}
    const v=Math.hypot(S.x-ox,S.z-oz)/dt;S.v=Math.min(S.v,Math.max(v,.2));const n0=S.ped;S.ped+=dt*lerp(1.5,2*Math.PI*Math.max(v,.5)/lerp(1.25,1.75,S.course),clamp(v/.6,0,1));S.dist+=v*dt;
    if(v>.3&&Math.floor(n0/Math.PI)!==Math.floor(S.ped/Math.PI)){eau.rond(S.x+fx*.5,S.z+fz*.5,1.3,.32);if(son&&son.eau)son.eau(.1+S.course*.12)}
    // le corps remonte et flotte
    S.nvy=(S.nvy||0)+((-1.4+Math.sin(S.t*1.4)*.035-S.y)*11-(S.nvy||0)*3.6)*dt;S.y+=S.nvy*dt;const g=ground(S.x,S.z);if(S.y<g+.05){S.y=g+.05;S.nvy=Math.max(0,S.nvy)}
    if(g>PROF+.08){S.nage=0;S.saut=0}}
  function marche(dt){const V=VEH.pied;if(S.hisse)return hisser(dt);let ix=((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0),iy=((keys.ArrowUp||keys.KeyW)?1:0)-((keys.ArrowDown||keys.KeyS)?1:0),but=V.top;const joy=entree.joy,cours=keys.ShiftLeft||keys.ShiftRight;
    if(S.camA===null||S.camA===undefined)S.camA=S.a;S.camA+=S.lx;S.lx=0;
    let l=Math.hypot(ix,iy);if(joy){ix=joy.dx;iy=-joy.dy;l=Math.hypot(ix,iy);if(l<.18)l=0;/* pouce a moitie : marcher ; pouce a fond : courir */but=l<.7?lerp(.9,V.top,(l-.18)/.52):lerp(V.top,V.sprint,(l-.7)/.3)}else{if(!ext&&ix){S.camA-=ix*2.1*dt;ix=0;l=Math.abs(iy)}if(cours)but=V.sprint}
    let err=0;if(l>0){const th=S.camA-Math.atan2(ix,iy);if(ext){err=tour(th-S.a);S.a+=clamp(err,-11*dt,11*dt)*Math.min(1,.35+Math.abs(err));/* la camera se remet doucement derriere */S.camA+=tour(S.a-S.camA)*Math.abs(Math.sin(S.a-S.camA))*Math.min(1,dt*1.15)}else S.a=S.camA}else but=0;if(!ext)S.a=S.camA;
    const nr=S.road=nearRoad(S.x,S.z,14,4);S.off=(!nr||nr.d>nr.s.w/2+1.6)&&!(presQuai(S.x,S.z)&&Math.abs(bord(S.x,S.z).d)<4);const dir=!ext&&l>0?S.camA-Math.atan2(ix,iy):S.a,fx=Math.sin(dir),fz=Math.cos(dir),sl=ground(S.x+fx*.5,S.z+fz*.5)-ground(S.x-fx*.5,S.z-fz*.5);but*=clamp(1-Math.max(0,sl)*.7,.45,1)*(ext?Math.max(.25,Math.cos(err)):1);S.hc=S.hc===undefined||Math.abs(S.hc-S.y)>9?S.y:S.hc;
    if(!keys.Space&&!entree.frein)S.sautB=0;if(S.nage){S.off=false;S.course=clamp((S.course||0)+(but>2.2?dt*3:-dt*3),0,1);nager(dt,fx,fz,but>0?clamp(but*.36,.75,1.75):0);S.nagek=clamp((S.nagek||0)+(S.v>.35?dt*2:-dt*1.6),0,1);S.st=S.roll=S.pitch=S.gaz=S.frn=S.glisse=S.coince=0;S.hc=lerp(S.hc,Math.max(S.y,-1.6)+.42,1-Math.exp(-dt*6));if(!S.nage)S.nagek=0;return}
    const g00=ground(S.x,S.z);if(g00<0)but*=clamp(1+g00*.6,.35,1);S.v+=clamp(but-S.v,-14*dt,(S.v<2?9:5)*dt);if(S.v<.02&&!l)S.v=0;
    if((keys.Space||entree.frein)&&!S.saut&&!S.sautB&&!S.foot){S.vy=3.7;S.saut=.001;S.sautB=1}if(S.saut>0){S.vy-=11.5*dt;S.saut+=S.vy*dt;if(ground(S.x,S.z)<PROF&&S.y+S.saut<-.75){const f=clamp(-S.vy/9,.25,1);S.nage=1;S.nagek=0;S.y+=S.saut;S.nvy=S.vy*.42;S.saut=S.vy=0;S.v*=.5;plouf(f);if(!vuNage){vuNage=1;toast('Tu nages !','Avance comme d’habitude. Pour sortir : la cale, la plage, ou « Sauter » contre le quai.')}return}if(S.saut<=0){S.saut=S.vy=0;if(son&&son.pas)son.pas(1,S.off)}}
    const ox=S.x,oz=S.z,oa=S.a;S.x+=fx*S.v*dt;S.z+=fz*S.v*dt;gar.pousser(S,V.R);const v0=S.v;circulation(dt,V.R);collide(0,V.R);S.a=oa;/* le long d'un mur, on glisse sans s'arreter net */const fait=Math.hypot(S.x-ox,S.z-oz)/dt;S.v=Math.min(v0,Math.max(fait,v0*.25));marcheSol(ox,oz,V);bords(ox,oz,dt,V);
    if(ground(S.x,S.z)<PROF&&!S.saut){S.nage=1;S.nagek=0;S.nvy=0;return}
    S.coince=0;S.st=S.roll=S.pitch=S.gaz=S.frn=S.glisse=0;const av=Math.min(S.v,fait);S.dist+=av*dt;const c=av>2.15?1:av<1.95?0:Math.round(S.course||0);S.course=clamp((S.course||0)+clamp(c-(S.course||0),-4*dt,4*dt),0,1);const p0=S.ped;if(!S.saut)S.ped+=2*Math.PI*av/foulee(av,S.course)*dt;if(son&&son.pas&&av>.2&&Math.floor(p0/Math.PI)!==Math.floor(S.ped/Math.PI))son.pas(.35+S.course*.5,S.off);
    const h=nr?clamp(.18-Math.max(0,nr.d-nr.s.w/2)*.075,.085,.18):.085,gm=muret(S.x,S.z),gy=ground(S.x,S.z)+(gm?gm+.02:h);S.y=Math.abs(S.y-gy)>3?gy:lerp(S.y,gy,1-Math.exp(-dt*16));S.hc=lerp(S.hc,S.y+(S.saut||0)*.75,1-Math.exp(-dt*(S.saut>.8?7:14)))}
  // une marche trop haute arrete ; un vide fait tomber
  function marcheSol(ox,oz,V){if(!presQuai(S.x,S.z))return;const h0=appui(ox,oz);let h1=appui(S.x,S.z),b=bord(S.x,S.z);const air=S.saut||0;
    if(h1-h0>.3&&air<h1-h0-.1){const tx=b.s.dx/b.s.l,tz=b.s.dz/b.s.l,m=(S.x-ox)*tx+(S.z-oz)*tz;S.x=ox+tx*m;S.z=oz+tz*m;if(appui(S.x,S.z)-h0>.3){S.x=ox;S.z=oz}h1=appui(S.x,S.z);b=bord(S.x,S.z);if(!vuMuret&&b.d>0){vuMuret=1;toast('Le muret','Appuie sur Sauter pour monter dessus.')}}
    // les epaules ne rentrent pas dans le muret
    if(!air&&b.s.i>=MURET.debut&&b.d>MURET.l&&b.d<MURET.l+.2&&Math.abs(h1-h0)<.3){S.x+=b.s.nx*(MURET.l+.2-b.d);S.z+=b.s.nz*(MURET.l+.2-b.d)}
    const dh=appui(S.x,S.z)-h0;if(dh>.3){S.saut=Math.max(.001,air-dh);S.y+=dh}else if(dh<-.3){if(!air)S.vy=0;S.saut=air-dh;S.y+=dh}}
  let vuNage=0,vuMuret=0;const eau=creerEau(scene);
  // limites du jeu : bord de la zone et bord de mer
  function bords(ox,oz,dt,V){const B=26,av=Math.abs(S.v);if(S.x<W.x0+B||S.x>W.x1-B||S.z<W.z0+B||S.z>W.z1-B){S.x=clamp(S.x,W.x0+B,W.x1-B);S.z=clamp(S.z,W.z0+B,W.z1-B);S.v*=.8;if(!voisine(S.x+(S.x-(W.x0+W.x1)/2>0?1:-1)*(Math.abs(S.x-(W.x0+W.x1)/2)>(W.x1-W.x0)/2-60?140:0),S.z+(S.z-(W.z0+W.z1)/2>0?1:-1)*(Math.abs(S.z-(W.z0+W.z1)/2)>(W.z1-W.z0)/2-60?140:0),20))toast('Fin de la zone','Cette partie de la carte n’est pas encore ouverte. Fais demi-tour.')}
    if(V.type!=='pied'&&ground(S.x,S.z)<.25){const e=1.2,gx=ground(ox+e,oz)-ground(ox-e,oz),gz=ground(ox,oz+e)-ground(ox,oz-e),l=Math.hypot(gx,gz)||1;S.x=ox+gx/l*.05;S.z=oz+gz/l*.05;S.v*=1-Math.min(1,dt*6);if(av>1)toast('C’est la mer !',{velo:'Le vélo ne flotte pas.',moto:'La moto ne flotte pas.',auto:'La voiture ne flotte pas.'}[V.type])}}
  // ----- un pas de conduite
  function ride(dt){eau.pas(dt);if(S.fige>0){S.fige-=dt;S.v=0;S.ped=S.ped||0;if(S.veh==='pied'){S.hc=S.y;S.course=0}if(S.camA===null||S.camA===undefined)S.camA=S.a;return}if(S.veh==='pied')return marche(dt);if(mer.est())return mer.ride(dt);S.nage=0;S.hisse=null;S.hc=undefined;const V=VEH[S.veh],velo=V.type==='velo',voit=V.type==='auto';
    let up=(keys.ArrowUp||keys.KeyW)?1:0,dn=(keys.ArrowDown||keys.KeyS)?1:0,sr=((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0);const joy=entree.joy;
    if(joy){up=clamp(-joy.dy*1.3+.15,0,1);dn=joy.dy>.55?1:0;sr=Math.sign(joy.dx)*(Math.max(0,Math.abs(joy.dx)-.12)/.88)**(voit?1.5:1)}
    const br=keys.Space||entree.frein,fast=keys.ShiftLeft||keys.ShiftRight,av0=Math.abs(S.v);S.st+=(sr-S.st)*(1-Math.exp(-dt*(voit?(sr?(sr*S.st<0?10:V.dir*lerp(1,.6,Math.min(1,av0/V.sprint))):9):sr?(velo?4.5:3.6):8)));
    const nr=S.road=nearRoad(S.x,S.z,14,4);S.off=!nr||nr.d>nr.s.w/2+1.6;
    const fx=Math.sin(S.a),fz=Math.cos(S.a),wb=voit?V.emp/2:.55,sl=(ground(S.x+fx*1.4,S.z+fz*1.4)-ground(S.x-fx*1.4,S.z-fz*1.4))/2.8;let yaw;
    if(velo){const top=(fast?V.sprint:V.top)*(S.off?.6:1)*clamp(1-sl*2.2,.42,1.5);
      if(up)S.v+=(S.v<top?3.4*up*(1-Math.max(0,S.v)/top)+1.0*up:0)*dt;
      S.v-=clamp(sl,-.25,.25)*3.2*dt*(S.v>.4?1:0);S.v-=S.v*(up?.02:.16)*dt+(S.off?Math.sign(S.v)*.35*dt:0);
      if(br||(dn&&S.v>.2))S.v-=Math.sign(S.v)*Math.min(Math.abs(S.v),9*dt);else if(dn)S.v=Math.max(-1.6,S.v-2.4*dt);if(!up&&!dn&&Math.abs(S.v)<.12)S.v=0;S.v=Math.min(S.v,19);
      cabrer(dt,up,br);const av=Math.abs(S.v);yaw=-S.st*Math.sign(S.v||1)*1.75*Math.min(1,av/2.2+(sr&&av<.6?.42:0))/(1+av*.115)*(1-clamp(S.wh,0,1)*.55)}
    else{/* l'elan : volant droit sur une rue degagee, la voiture prend de la vitesse toute seule ; en tournant, elle leve le pied */
      if(voit)S.elan=clamp(S.elan+(up>.7&&Math.abs(S.st)<.3&&!S.off&&av0>V.top*.85?dt/3.5:-dt*1.5),0,1);
      const top=(voit?(fast?V.sprint:lerp(V.top,V.sprint,S.elan)):V.top)*(S.off?V.hors:1)*clamp(1-sl*.9,.6,1.12);
      if(voit){const q=Math.min(1,Math.abs(S.st)),vm=lerp(V.sprint,V.vir,q);if(av0>vm)S.v-=Math.sign(S.v)*Math.min(av0-vm,8*q*dt)}
      if(up&&S.v>-.3)S.v+=(S.v<top?V.acc*(S.passe>0?.45:1)*up*(1-Math.max(0,S.v)/top*.92):-1.5)*dt;S.v-=clamp(sl,-.3,.3)*2.4*dt*(av0>.3?1:0);S.v-=S.v*(up?.015:.24)*dt;if(S.off&&S.v>top)S.v-=(S.v-top)*1.6*dt;
      if(br||(dn&&S.v>.25)||(up&&S.v<-.3))S.v-=Math.sign(S.v)*Math.min(Math.abs(S.v),V.frein*(FXmouille()>.5?.72:1)*dt);else if(dn)S.v=Math.max(-4.5,S.v-3*dt);if(!up&&!dn&&Math.abs(S.v)<.15)S.v=0;
      const av=Math.abs(S.v);yaw=-S.st*Math.sign(S.v||1)*Math.min(av*Math.tan(V.braq)/V.emp,V.lat/Math.max(av,1),voit?1.35:9);if(voit&&up)yaw+=guider(V,sr,av,dt);if(V.type==='moto'&&sr&&av<.6)yaw=-S.st*.7;
      /* pour le son : pedales, et pneus qui crient en virage serre ou au gros freinage */S.gaz=S.v<-.2?dn:up;S.frn=br||(dn&&S.v>.25)?1:0;S.glisse=S.off?0:Math.max(clamp((Math.abs(yaw)*av/V.lat-.82)*5,0,1)*clamp((av-8)/5,0,1),br&&av>7?.7:0)}
    const oa=S.a;S.a+=yaw*dt;const av=Math.abs(S.v),ox=S.x,oz=S.z;S.x+=Math.sin(S.a)*S.v*dt;S.z+=Math.cos(S.a)*S.v*dt;circulation(dt,V.R);if(V.av){const mx=S.x,mz=S.z;collide(V.av,V.R);collide(-V.av,V.R);/* coincee entre deux murs : rester en place au lieu de trembler */if(S.coince<4&&Math.hypot(S.x-mx,S.z-mz)>.1+av*dt){S.x=ox;S.z=oz;S.a=oa;S.v*=.6}}else collide(0,V.R);
    bords(ox,oz,dt,V);
    {const bouge=Math.hypot(S.x-ox,S.z-oz)/dt;S.coince=(up||dn)&&bouge<.5?(S.coince||0)+dt:0}S.dist+=av*dt;S.wheel+=S.v*dt/(velo?.335:.3);if(up&&velo)S.ped+=dt*(3+av*.55);
    const g0=ground(S.x+fx*wb,S.z+fz*wb),g1=ground(S.x-fx*wb,S.z-fz*wb),h=S.off?.05:clamp(.17-Math.max(0,nr.d-nr.s.w/2)*.075,.05,.17),gy=(g0+g1)/2+h;S.y=Math.abs(S.y-gy)>3?gy:lerp(S.y,gy,1-Math.exp(-dt*14));
    S.pitch=lerp(S.pitch,Math.atan2(g0-g1,wb*2)+(velo?0:clamp((av-av0)/dt*(voit?V.roulis*.6:.004),-.05,.045)*Math.sign(S.v||1)),1-Math.exp(-dt*7));
    /* S.roll positif : cote droit releve. En voiture : suivre le devers de la rue, et pencher vers l'exterieur du virage */const pente=voit?clamp(Math.atan2(ground(S.x-fz*.72,S.z+fx*.72)-ground(S.x+fz*.72,S.z-fx*.72),1.44),-.4,.4):0,roul=velo?S.st*Math.min(.24,av*.026):V.type==='moto'?clamp(-yaw*S.v/9.8,-.62,.62):pente-clamp(yaw*S.v*V.roulis,-.07,.07);S.roll=lerp(S.roll,roul,1-Math.exp(-dt*6));
    if(!entree.regard&&av>1){S.lx*=Math.exp(-dt*1.5);S.ly*=Math.exp(-dt*1.5)}}
  let FXmouille=()=>0;
  // ----- poser le vehicule et la camera
  const E1=new THREE.Euler(0,0,0,'YXZ'),v3=new THREE.Vector3(),v4=new THREE.Vector3(),M4=new THREE.Matrix4(),UP=new THREE.Vector3(0,1,0);
  function poser(){const V=VEH[S.veh],o=ext?m.e:m.p,u=o.userData,s=Math.sin(S.a),c=Math.cos(S.a);m.p.visible=!ext;m.e.visible=ext;let y=S.y,av=0;if(S.wh>0){y+=.52*Math.sin(S.wh);av=-.52*(1-Math.cos(S.wh))}
    if(V.type==='pied'){if(ext){o.position.set(S.x,S.y+(S.saut||0)+.03,S.z);o.rotation.set(0,S.a,0);if(S.nage||S.hisse){const k=S.nage?(S.nagek||0)*(S.nagek||0)*(3-2*(S.nagek||0)):0,p=u.nage(S.ped,k,S.course||0,S.t,S.hisse?S.hisse.t:-1);/* le corps s'allonge autour des hanches */const y0=.93*(1-Math.cos(p));o.rotation.set(p,S.a,0,'YXZ');o.position.set(S.x-s*.93*Math.sin(p),S.y+y0+k*.33,S.z-c*.93*Math.sin(p))}else u.pose(S.ped,Math.min(S.v,9),S.course||0,S.saut||0,S.t)}return}
    if(V.type==='bateau')return mer.poser(o);
    o.position.set(S.x+s*av,y-(!ext?0:V.type==='auto'?.02:-.012),S.z+c*av);const t=V.type;o.rotation.set(-S.pitch-S.wh,S.a,S.roll*(t==='velo'?.8:t==='moto'?1:-1),'YXZ');
    if(t==='velo'&&!ext){u.bar.rotation.y=-S.st*.38;u.w.children[0].rotation.set(0,Math.PI/2,0);u.w.rotation.x=S.wheel}
    else if(ext&&t!=='auto'){u.bar.rotation.y=-S.st*(t==='velo'?.42:.3);u.wf.rotation.x=u.wr.rotation.x=S.wheel;if(u.pied)u.pied(S.ped,-S.st*(t==='velo'?.42:.3))}
    else if(t==='moto'){u.bar.rotation.y=-S.st*.22;u.w.children[0].rotation.set(0,0,0);u.w.rotation.x=S.wheel;u.aig.rotation.set(-.95,0,0);u.aig.rotateY(2.2-Math.abs(S.v)/V.top*4.4)}
    else if(t==='auto'&&!ext){u.volant.rotation.z=S.st*1.5;u.aig.rotation.set(-.35,0,2.1-Math.abs(S.v)/V.top*4.2)}}
  function camera(p,q,dedans){const V=VEH[S.veh],s=Math.sin(S.a),c=Math.cos(S.a),av=Math.abs(S.v);
    if(ext&&!dedans){const[D,H]=V.cam||[3.5,1.7];if(S.camA===null||S.camA===undefined)S.camA=S.a;if(V.type!=='pied')S.camA+=Math.atan2(Math.sin(S.a-S.camA),Math.cos(S.a-S.camA))*.09;const a=S.camA+S.lx,hx=S.x,hz=S.z,hy=V.type==='pied'?(S.hc??S.y)+1.32:V.type==='bateau'?S.y*.4+1.2:S.y+(V.type==='auto'?1.1:1.25);let d=D*(1+av*.012);const dy=H-1.2-S.ly*D*.8,mouille=V.type==='pied'&&!S.hisse&&ground(hx,hz)<PROF;let mur=0,haut=0;
      for(let t=.6;t<=d;t+=.35){const X=hx-Math.sin(a)*t,Z=hz-Math.cos(a)*t;let ds=false;if(mouille&&!mur&&presQuai(X,Z)&&bord(X,Z).d>-.1){/* le quai entre la camera et le nageur : on regarde d'en haut, comme un ami reste sur le muret */mur=t;d=Math.min(d,t+1.3);haut=Math.min(6.5,(appui(X+(X-hx)*.3,Z+(Z-hz)*.3)+.35-hy)*d/t+1)}for(const b of buildings.near(X,Z,1))if(!b.bas&&inPoly(b,X,Z)){ds=true;break}if(ds){d=Math.max(.9,t-.5);break}}
      S.camD=S.camD===undefined?d:d<S.camD?d:lerp(S.camD,d,.06);d=S.camD;const colle=clamp(1-d/D,0,1);S.camU=lerp(S.camU||0,haut,haut>(S.camU||0)?.22:.08);const k1=clamp(S.camU/3,0,1);p.set(hx-Math.sin(a)*d,hy+Math.max(S.camU,dy*d/D+.25+colle*D*.75*(1-k1)),hz-Math.cos(a)*d);/* mur derriere : on passe au-dessus */const g=Math.max(ground(p.x,p.z),0)+.45;if(p.y<g)p.y=g;v3.set(hx+Math.sin(a)*1.5*(1-k1*.7),hy-.05-k1*.3,hz+Math.cos(a)*1.5*(1-k1*.7));M4.lookAt(p,v3,UP);q.setFromRotationMatrix(M4);return}
    if(V.type==='bateau'){mer.oeil(p,E1);q.setFromEuler(E1);return}
    if(V.type==='auto'){const e=(m.p.userData.oeil)||[.36,1.2,.1];const sec=S.off?Math.sin(S.dist*4)*.008*Math.min(1,av/5):0;p.set(S.x+c*e[0]+s*e[2],S.y+e[1]+sec-e[0]*Math.sin(S.roll),S.z-s*e[0]+c*e[2]);E1.set(S.pitch*.9-.07+S.ly*.8,S.a+Math.PI+S.lx,S.roll*.8);q.setFromEuler(E1);return}
    if(V.type==='pied'){const m=Math.min(1,av/1.5),a=dedans?S.a:S.camA??S.a,b=Math.cos(2*(S.ped-lerp(1.8,2.32,S.course||0)))*lerp(.019,.03,S.course||0)*m;p.set(S.x,S.y+1.62+(S.saut||0)+b,S.z);E1.set(-.06+S.ly,a+Math.PI+S.lx,Math.sin(S.ped)*.004*m);q.setFromEuler(E1);return}
    const vb=V.type==='velo'?Math.sin(S.ped*2)*.008*clamp(S.v/5,0,1):Math.sin(S.t*70)*.0008,rough=S.off?Math.sin(S.dist*7)*.006:0;let ey=1.63+(V.type==='moto'?-.08:0)+vb+rough,ez=-.12;
    if(S.wh>0){const a=S.wh,y0=ey,z0=ez+.52;ey=y0*Math.cos(a)+z0*Math.sin(a);ez=z0*Math.cos(a)-y0*Math.sin(a)-.52}
    p.set(S.x+s*ez,S.y+ey,S.z+c*ez);const l=V.type==='moto'?S.roll*.18:0;p.x-=c*l;p.z+=s*l;
    E1.set(S.pitch*.8-(V.type==='moto'?.13:.17)+S.ly+S.wh*.55,S.a+Math.PI+S.lx,-S.roll*(V.type==='moto'?.62:.75)+(V.type==='velo'?Math.sin(S.ped)*.004:0));q.setFromEuler(E1)}
  document.body.dataset.veh='velo';
  return{mer,descendre,monter,pres,suivre,gar,ride,poser,camera,changer,cacher,vue,modele,get ext(){return ext},set ext(v){if(v!==ext)vue()},meshes:()=>[m.p,m.e],mouille(f){FXmouille=f},get record(){return rec}}}

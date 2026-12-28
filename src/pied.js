// Le joueur a pied : un corps articule (sans visage), qui marche, court et saute, et le vehicule qu'il laisse gare.
import * as THREE from 'three';
import {clamp} from './util.js';
import {veloExt,motoExt} from './vehicules.js';
import {joueur,personne} from './corps.js';
import {allure,vide,melange,HA} from './allure.js';
export function marcheur(mats){const g=new THREE.Group(),m=personne(joueur(),mats.gens,mats.gensOmbre),o=vide(),s=vide();g.add(m);
  // en l'air : on se regroupe, puis on tend les jambes vers le sol
  const saute=(v,c)=>{s.y=HA;s.x=s.lac=s.liste=s.dosy=s.dosz=s.tetey=0;s.dos=.16;s.tete=-.1;s.o[0].fill(0);s.o[1].fill(0);s.j[0]=[.95+c*.2,1.15,-.25,-.03];s.j[1]=[.12-c*.45,.75+c*.3,-.45,.03];s.b[0]=[-.35-c*.3,-.2,.5,.7+c*.5];s.b[1]=[.75,-.2,.35,.9+c*.5];return s};
  // ph : phase du cycle (2 pi = deux pas) ; v : vitesse ; c : part de course 0..1 ; air : hauteur du saut
  g.userData.o=o;g.userData.pose=(ph,v,c,air,t)=>{allure(o,ph,v,c,t);o.t=ph;if(air)melange(o,o,saute(v,c),clamp(air*5,0,1));m.poser(o)};
  g.userData.pose(0,0,0,0,0);return g}
// vehicule gare : le meme, sans personne dessus
export function gareur({scene,mat,auto,VEH}){const faits={};let G=null;
  const mesh=v=>faits[v]||(faits[v]=(()=>{const t=VEH[v].type,o=t==='velo'?veloExt(mat,false):t==='moto'?motoExt(mat,false):auto(v);if(t!=='auto')o.traverse(q=>{if(q.isMesh)q.receiveShadow=true});scene.add(o);o.visible=false;return o})());
  return{get g(){return G},poser(v,x,y,z,a,rx=0,rz=0){if(G)G.o.visible=false;const V=VEH[v],o=mesh(v);o.visible=true;o.position.set(x,y-.02,z);o.rotation.set(rx,a,V.type==='auto'?rz:.13,'YXZ');G={v,x,z,a,o,hx:V.type==='auto'?.86:.3,hz:V.type==='auto'?(V.av||1)+.85:.9}},retirer(){if(G)G.o.visible=false;G=null},
    distance(x,z){if(!G)return 99;const dx=x-G.x,dz=z-G.z,c=Math.cos(G.a),s=Math.sin(G.a),lx=Math.abs(dx*c-dz*s)-G.hx,lz=Math.abs(dx*s+dz*c)-G.hz;return Math.hypot(Math.max(0,lx),Math.max(0,lz))},
    // le joueur ne traverse pas son propre vehicule
    pousser(S,R){if(!G)return;const dx=S.x-G.x,dz=S.z-G.z,c=Math.cos(G.a),s=Math.sin(G.a),lx=dx*c-dz*s,lz=dx*s+dz*c,ex=G.hx+R-Math.abs(lx),ez=G.hz+R-Math.abs(lz);if(ex<=0||ez<=0)return;if(ex<ez){const q=Math.sign(lx||1)*ex;S.x+=c*q;S.z-=s*q}else{const q=Math.sign(lz||1)*ez;S.x+=s*q;S.z+=c*q}}}}

// Le joueur a pied : un corps articule (sans visage), qui marche, court et saute, et le vehicule qu'il laisse gare.
import * as THREE from 'three';
import {clamp,lerp} from './util.js';
import {Kit,T} from './modeles.js';
import {veloExt,motoExt} from './vehicules.js';
const Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Sp=(r,a=12,b=9,...k)=>new THREE.SphereGeometry(r,a,b,...k),Ca=(r,l,n=9)=>new THREE.CapsuleGeometry(r,l,4,n);
const PEAU='#7a5038',CHEM='#f1ede2',JEAN='#2b3a55',CHEV='#15100d',CUIR='#3a2a1e';
const CU=.45,MO=.42,PI=.075; // cuisse, mollet, hauteur du pied
export function marcheur(mat){
  const g=new THREE.Group(),me=(f)=>{const K=new Kit;f(K);const m=new THREE.Mesh(K.geo(),mat);m.castShadow=m.receiveShadow=true;return m},grp=(p,x,y,z)=>{const o=new THREE.Group();o.position.set(x,y,z);p.add(o);return o};
  const bas=grp(g,0,.95,0),haut=grp(bas,0,.04,0);
  bas.add(me(K=>{K.piece(Ca(.125,.1,12),JEAN,T(0,.0,0,0,0,Math.PI/2,[1,1,.82]));K.piece(new THREE.CylinderGeometry(.158,.16,.09,20),JEAN,T(0,.035,0,0,0,0,[1,1,.72]));K.piece(new THREE.CylinderGeometry(.163,.163,.034,20),CUIR,T(0,.082,0,0,0,0,[1,1,.73]))}));
  haut.add(me(K=>{// chemise : ventre, poitrine, epaules, bas de chemise
    K.piece(new THREE.LatheGeometry([[.145,.03],[.158,.05],[.156,.09],[.149,.18],[.163,.29],[.176,.37],[.172,.42],[.14,.47],[.085,.505],[.05,.515]].map(p=>new THREE.Vector2(...p)),20),CHEM,T(0,0,0,0,0,0,[1,1,.68]));for(const s of[1,-1])K.piece(Sp(.068,12,9),CHEM,T(s*.165,.425,-.003,0,0,0,[1.05,.95,.95]));
    K.piece(new THREE.CylinderGeometry(.05,.056,.12,10),PEAU,T(0,.55,0));K.piece(new THREE.TorusGeometry(.06,.016,6,14),CHEM,T(0,.51,.0,Math.PI/2));
    K.piece(Sp(.102,16,12),PEAU,T(0,.695,.018,0,0,0,[.86,1.14,.98]));K.piece(Sp(.109,14,9,0,7,0,1.5),CHEV,T(0,.705,.002,-.2,0,0,[.9,1.12,1.02]));for(const s of[1,-1])K.piece(Sp(.022,7,6),PEAU,T(s*.089,.69,.012,0,0,0,[.5,1.1,.8]))}));
  const bras=[1,-1].map(s=>{const e=grp(haut,s*.198,.455,-.005),c=me(K=>{K.piece(Ca(.053,.15,10),CHEM,T(0,-.09,0));K.piece(new THREE.CylinderGeometry(.056,.06,.05,10),CHEM,T(0,-.19,0));K.piece(Ca(.041,.14),PEAU,T(0,-.2,0))});e.add(c);const a=grp(e,0,-.28,0);a.add(me(K=>{K.piece(Ca(.037,.18),PEAU,T(0,-.11,0));K.piece(Bx(.028,.1,.062),PEAU,T(0,-.275,.005))}));return{s,e,a}});
  const jam=[1,-1].map(s=>{const h=grp(bas,s*.092,-.02,0);h.add(me(K=>{K.piece(Ca(.077,CU-.09,10),JEAN,T(0,-CU/2,0))}));const k=grp(h,0,-CU,0);k.add(me(K=>{K.piece(Ca(.057,MO-.09,10),JEAN,T(0,-MO/2+.01,0))}));const p=grp(k,0,-MO,0);p.add(me(K=>{K.piece(Ca(.042,.15,8),CUIR,T(0,-.032,.055,Math.PI/2,0,0,[1,1,.8]));K.piece(Bx(.084,.02,.24),'#1b1512',T(0,-.063,.05))}));return{s,h,k,p}});
  // ph : phase du pas ; v : vitesse ; c : part de course 0..1 ; air : hauteur du saut
  g.userData.pose=(ph,v,c,air,t)=>{const m=clamp(v/1.1,0,1),A=lerp(.47,.78,c)*m,K=lerp(1.0,1.75,c)*m,saut=clamp(air*5,0,1);let sol=0;
    for(const j of jam){const p=ph+(j.s>0?0:Math.PI),x=Math.cos(p-.25);let h=A*Math.sin(p)+c*m*.12,k=.05+m*lerp(.08,.3,c)+K*Math.pow(Math.max(0,x),1.4);if(saut){h=lerp(h,j.s>0?.75:.15,saut);k=lerp(k,j.s>0?1.25:.7,saut)}j.h.rotation.x=-h;j.k.rotation.x=k;j.p.rotation.x=clamp((h-k)*.75,-.9,.4)+(x>0?m*.15:0);sol=Math.max(sol,CU*Math.cos(h)+MO*Math.cos(h-k)+PI)}
    for(const b of bras){const p=ph+(b.s>0?Math.PI:0);b.e.rotation.set(lerp(-(A*lerp(.75,.85,c)*Math.sin(p)-c*m*.1),-.5,saut),0,b.s*(.09+.05*c+saut*.5));b.a.rotation.x=-lerp(.14+.16*m+m*.14*Math.max(0,Math.sin(p)),1.5,c*m)}
    bas.position.y=sol+.02+c*m*.045*(1-Math.cos(ph*2))*.5;bas.rotation.y=-.1*m*Math.sin(ph);haut.rotation.set(.03+m*.03+c*m*.15+Math.sin(t*1.6)*.006*(1-m),.2*m*Math.sin(ph),0)};
  g.userData.pose(0,0,0,0,0);return g}
// vehicule gare : le meme, sans personne dessus
export function gareur({scene,mat,auto,VEH}){const faits={};let G=null;
  const mesh=v=>faits[v]||(faits[v]=(()=>{const t=VEH[v].type,o=t==='velo'?veloExt(mat,false):t==='moto'?motoExt(mat,false):auto(v);if(t!=='auto')o.traverse(q=>{if(q.isMesh)q.receiveShadow=true});scene.add(o);o.visible=false;return o})());
  return{get g(){return G},poser(v,x,y,z,a,rx=0,rz=0){if(G)G.o.visible=false;const V=VEH[v],o=mesh(v);o.visible=true;o.position.set(x,y-.02,z);o.rotation.set(rx,a,V.type==='auto'?rz:.13,'YXZ');G={v,x,z,a,o,hx:V.type==='auto'?.86:.3,hz:V.type==='auto'?(V.av||1)+.85:.9}},retirer(){if(G)G.o.visible=false;G=null},
    distance(x,z){if(!G)return 99;const dx=x-G.x,dz=z-G.z,c=Math.cos(G.a),s=Math.sin(G.a),lx=Math.abs(dx*c-dz*s)-G.hx,lz=Math.abs(dx*s+dz*c)-G.hz;return Math.hypot(Math.max(0,lx),Math.max(0,lz))},
    // le joueur ne traverse pas son propre vehicule
    pousser(S,R){if(!G)return;const dx=S.x-G.x,dz=S.z-G.z,c=Math.cos(G.a),s=Math.sin(G.a),lx=dx*c-dz*s,lz=dx*s+dz*c,ex=G.hx+R-Math.abs(lx),ez=G.hz+R-Math.abs(lz);if(ex<=0||ez<=0)return;if(ex<ez){const q=Math.sign(lx||1)*ex;S.x+=c*q;S.z-=s*q}else{const q=Math.sign(lz||1)*ez;S.x+=s*q;S.z+=c*q}}}}

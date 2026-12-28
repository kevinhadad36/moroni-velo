// Le joueur a pied : un corps articule (sans visage), qui marche, court et saute, et le vehicule qu'il laisse gare.
import * as THREE from 'three';
import {clamp} from './util.js';
import {veloExt,motoExt} from './vehicules.js';
import {joueur,personne} from './corps.js';
import {allure,vide,melange,HA} from './allure.js';
import {tirPose} from './jeux.js';
export function marcheur(mats){const g=new THREE.Group(),m=personne(joueur(),mats.gens,mats.gensOmbre),o=vide(),s=vide();g.add(m);
  // en l'air : on se regroupe, puis on tend les jambes vers le sol
  const saute=(v,c)=>{s.y=HA;s.x=s.lac=s.liste=s.dosy=s.dosz=s.tetey=0;s.dos=.16;s.tete=-.1;s.o[0].fill(0);s.o[1].fill(0);s.j[0]=[.95+c*.2,1.15,-.25,-.03];s.j[1]=[.12-c*.45,.75+c*.3,-.45,.03];s.b[0]=[-.35-c*.3,-.2,.5,.7+c*.5];s.b[1]=[.75,-.2,.35,.9+c*.5];return s};
  // ph : phase du cycle (2 pi = deux pas) ; v : vitesse ; c : part de course 0..1 ; air : hauteur du saut
  g.userData.o=o;g.userData.pose=(ph,v,c,air,t)=>{allure(o,ph,v,c,t);o.t=ph;if(air)melange(o,o,saute(v,c),clamp(air*5,0,1));const q=(t-(g.userData.tir??-9))/.36;if(q>=0&&q<1)tirPose(o,q);m.poser(o)};
  // dans l'eau : k = 0 on se tient debout en pedalant, k = 1 on est allonge ; c = 0 brasse, 1 crawl. Rend l'inclinaison du corps.
  const f=vide(),n=vide(),q=vide(),li=THREE.MathUtils.lerp;
  g.userData.nage=(ph,k,c,t,h)=>{if(h>=0){// se hisser : bras au-dessus, puis les mains poussent et un genou monte
      const a=clamp(h/.55,0,1),b=clamp((h-.45)/.35,0,1),d=clamp((h-.8)/.2,0,1);f.y=HA;f.dos=li(li(.1,.75,b),.1,d);f.tete=li(-.4,-.1,b);for(const i of[0,1]){f.b[i]=[li(li(2.7,1.5,a*.6+b*.4),.1,b*b),0,.14,li(.5+a*.9,.25,b)];f.j[i]=i?[li(.2,1.9*Math.sin(Math.min(1,b)*2.4),b),li(.4,2*Math.sin(Math.min(1,b)*2.4),b),0,.02]:[.05,.25*(1-d),-.3*(1-d),-.02]}m.poser(f);return 0}
    // debout : les jambes pedalent, les mains godillent
    n.y=HA;n.dos=.08;n.tete=-.06;for(const i of[0,1]){const s=Math.sin(t*3.1+i*Math.PI),z=Math.cos(t*3.1+i*Math.PI);n.j[i]=[.5+s*.35,.85+z*.5,-.5,i?.12:-.12];n.b[i]=[.75+Math.sin(t*2.6+i)*.12,Math.sin(t*2.6)*.4,.75+Math.sin(t*2.6)*.22,.75]}
    // brasse : un cycle = bras devant, on ouvre, on ramene ; les jambes poussent quand les bras repartent
    const u=((ph/(2*Math.PI))%1+1)%1,S=(a,b)=>{const x=clamp((u-a)/(b-a),0,1);return x*x*(3-2*x)},ou=S(.05,.42)-S(.42,.62),ra=S(.3,.55)-S(.6,.85),pl=S(.45,.7)-S(.72,.86);f.y=HA;f.dos=-.12-ra*.22;f.dosy=0;f.tete=-.75-ra*.2;f.x=f.lac=f.liste=f.dosz=f.tetey=0;for(const i of[0,1]){f.b[i]=[2.85-ra*1.5-ou*.25,0,.08+ou*.95,.1+ra*1.5];f.j[i]=[pl*.75-.04,pl*1.75+.06,-.7+pl*.5,(i?-1:1)*(.04+pl*.42)]}
    if(c>0){q.y=HA;q.dos=-.08;q.x=q.lac=q.liste=0;q.dosz=0;const ro=Math.sin(ph)*.42;q.dosy=ro*.7;q.lac=ro*.5;q.tete=-.35;q.tetey=0;for(const i of[0,1]){const a=((ph+i*Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),b=Math.sin(ph*3+i*Math.PI),air=a>Math.PI?Math.sin(a-Math.PI):0;q.b[i]=[Math.PI-a-.12*Math.sin(a),0,.1+air*.32,.12+air*1.15+Math.max(0,Math.sin(a))*.55];q.j[i]=[b*.2,.12+Math.max(0,-b)*.25,-.75,0]}
      // les bras tournent : l'angle ne se melange pas, on passe d'une nage a l'autre d'un coup de main
      const w=c;for(const x of['y','dos','dosy','lac','tete'])f[x]=li(f[x],q[x],w);for(const i of[0,1]){for(let j=0;j<4;j++)f.j[i][j]=li(f.j[i][j],q.j[i][j],w);if(w>.5)f.b[i]=q.b[i].slice()}}
    if(k<1)melange(f,n,f,k);m.poser(f);return li(.12,1.42-(1-c)*.12-ra*.1*(1-c),k)};
  g.userData.pose(0,0,0,0,0);return g}
// vehicule gare : le meme, sans personne dessus
export function gareur({scene,mat,auto,VEH}){const faits={};let G=null;
  const mesh=v=>faits[v]||(faits[v]=(()=>{const t=VEH[v].type,o=t==='velo'?veloExt(mat,false):t==='moto'?motoExt(mat,false):auto(v);if(t!=='auto')o.traverse(q=>{if(q.isMesh)q.receiveShadow=true});scene.add(o);o.visible=false;return o})());
  return{get g(){return G},poser(v,x,y,z,a,rx=0,rz=0){if(G)G.o.visible=false;const V=VEH[v],o=mesh(v);o.visible=true;o.position.set(x,y-.02,z);o.rotation.set(rx,a,V.type==='auto'?rz:.13,'YXZ');G={v,x,z,a,o,hx:V.type==='auto'?.86:.3,hz:V.type==='auto'?(V.av||1)+.85:.9}},retirer(){if(G)G.o.visible=false;G=null},
    distance(x,z){if(!G)return 99;const dx=x-G.x,dz=z-G.z,c=Math.cos(G.a),s=Math.sin(G.a),lx=Math.abs(dx*c-dz*s)-G.hx,lz=Math.abs(dx*s+dz*c)-G.hz;return Math.hypot(Math.max(0,lx),Math.max(0,lz))},
    // le joueur ne traverse pas son propre vehicule
    pousser(S,R){if(!G)return;const dx=S.x-G.x,dz=S.z-G.z,c=Math.cos(G.a),s=Math.sin(G.a),lx=dx*c-dz*s,lz=dx*s+dz*c,ex=G.hx+R-Math.abs(lx),ez=G.hz+R-Math.abs(lz);if(ex<=0||ez<=0)return;if(ex<ez){const q=Math.sign(lx||1)*ex;S.x+=c*q;S.z-=s*q}else{const q=Math.sign(lz||1)*ez;S.x+=s*q;S.z+=c*q}}}}

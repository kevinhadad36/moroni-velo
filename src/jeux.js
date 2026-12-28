// Les jeux : courses a velo, 400 metres a Malouzini, foot a 5 a Biskay.
// Regle de la maison : inscription gratuite, jamais de mise. Le prix est offert par les organisateurs.
import * as THREE from 'three';
import {W,ground,clamp,lerp} from './util.js';
import {mats,nodes,key,nearRoad} from './city.js';
import {obstacle} from './life.js';
import {a25} from './economie.js';
import {veloExt} from './vehicules.js';
import {personne,jeune} from './corps.js';
import {allure,debout,vide} from './allure.js';
import {lieux} from './monuments.js';
const r=Math.random,ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),NOMS=['Nassur','Echata','Ibrahim','Moussa','Hamada','Ali','Soilihi','Youssouf','Chaharane'];
const rang=n=>n===1?'1er':n+'e',mmss=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
// ---------- un parcours : suite de points, avec la distance cumulee
function trace(p){const cum=[0];for(let i=1;i<p.length;i++)cum.push(cum[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,cum,len:cum[cum.length-1]}}
const adoucir=(p,n=2)=>{for(let k=0;k<n;k++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.min(.25,4/(l||1));q.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)],[lerp(a[0],b[0],1-t),lerp(a[1],b[1],1-t)])}q.push(p[p.length-1]);p=q}return p};
function lire(C,s,o){s=clamp(s,0,C.len);let a=0,b=C.cum.length-1;while(b-a>1){const m=a+b>>1;C.cum[m]<=s?a=m:b=m}const l=C.cum[b]-C.cum[a]||1,t=(s-C.cum[a])/l,[p,q]=[C.p[a],C.p[b]];o.dx=(q[0]-p[0])/l;o.dz=(q[1]-p[1])/l;o.x=p[0]+(q[0]-p[0])*t;o.z=p[1]+(q[1]-p[1])*t;return o}
function avancer(C,x,z,s0,av){let bs=s0,bd=1e9;for(let i=1;i<C.p.length;i++){if(C.cum[i]<s0-6||C.cum[i-1]>s0+av)continue;const[p,q]=[C.p[i-1],C.p[i]],dx=q[0]-p[0],dz=q[1]-p[1],l2=dx*dx+dz*dz||1,t=clamp(((x-p[0])*dx+(z-p[1])*dz)/l2,0,1),d=Math.hypot(p[0]+dx*t-x,p[1]+dz*t-z);if(d<bd){bd=d;bs=C.cum[i-1]+Math.sqrt(l2)*t}}return[bs,bd]}
// le plus court chemin par les grandes rues
function chemin(x0,z0,x1,z1){const pr=(x,z)=>{const q=nearRoad(x,z,200,1);let b=null,bd=1e9;const R=q.s.r;for(let i=0;i<R.p.length;i+=2){const d=Math.hypot(R.p[i]-x,R.p[i+1]-z);if(d<bd){bd=d;b=key(R.p[i],R.p[i+1])}}return b};const A=pr(x0,z0),B=pr(x1,z1),D=new Map([[A,0]]),P=new Map(),F=[[0,A]],vu=new Set;
  while(F.length){let m=0;for(let i=1;i<F.length;i++)if(F[i][0]<F[m][0])m=i;const[d,k]=F.splice(m,1)[0];if(vu.has(k))continue;vu.add(k);if(k===B)break;for(const[R,i]of nodes.get(k)||[]){if(R.c>1)continue;for(const j of[i-1,i+1]){if(j<0||j*2>=R.p.length)continue;const x=R.p[j*2],z=R.p[j*2+1],n=key(x,z),e=d+Math.hypot(x-R.p[i*2],z-R.p[i*2+1])*(R.c===0?1:1.25);if(e<(D.get(n)??1e9)){D.set(n,e);P.set(n,[k,x,z]);F.push([e,n])}}}}
  const L=[];let k=B;while(P.has(k)){const[a,x,z]=P.get(k);L.unshift([x,z]);k=a}return L}

export function initJeux({scene,S,eco,garage,cond,toast,keys,entree,traffic,places,son}){const kmf=eco.kmf,O={},Po=vide();let jeu=null;
  // ---------- arche de depart et d'arrivee
  const arche=(t,fond='#1f5f8f')=>{const g=new THREE.Group(),m=c=>new THREE.MeshLambertMaterial({color:c}),po=new THREE.CylinderGeometry(.09,.11,4.3,8);for(const s of[-1,1]){const q=new THREE.Mesh(po,m('#e9e5da'));q.position.set(s*4.1,2.15,0);q.castShadow=true;g.add(q);for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(.24,.5,.24),m(i%2?'#ffc61e':fond));f.position.set(s*4.1,.5+i*.9,0);g.add(f)}}
    const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');x.fillStyle=fond;x.fillRect(0,0,1024,128);for(let i=0;i<40;i++){x.fillStyle=(i&1)?'#fff':'#17242b';x.fillRect((i%20)*52,i<20?0:114,52,14);if(i===19)x.fillStyle='#fff'}x.fillStyle='#fff';x.font='800 74px Figtree,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,512,68,980);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;for(const s of[0,Math.PI]){const b=new THREE.Mesh(new THREE.PlaneGeometry(8.4,1.05),new THREE.MeshLambertMaterial({map:tx}));b.position.set(0,4,s?-.02:.02);b.rotation.y=s;g.add(b)}scene.add(g);return g};
  const poserArche=(g,x,z,a,choc)=>{g.position.set(x,ground(x,z),z);g.rotation.y=a;if(choc)for(const s of[-1,1])obstacle({x:x+Math.cos(a)*4.1*s,z:z-Math.sin(a)*4.1*s,r:.14})};
  const fin=arche('ARRIVÉE','#8c1f3f');fin.visible=false;
  // ---------- les courses
  const M=lieux.malouzini,tourPiste=(R,D=42.2)=>{const p=[];for(let i=0;i<=24;i++){const a=-Math.PI/2-i/24*Math.PI;p.push(M.monde(-D+Math.cos(a)*R,Math.sin(a)*R))}for(let i=0;i<=24;i++){const a=Math.PI/2-i/24*Math.PI;p.push(M.monde(D+Math.cos(a)*R,Math.sin(a)*R))}p.push(M.monde(-D,-R));return p};
  const boucle=[[-36.7,6.8],[-35.3,-1.3],[-32,-7.4],[-27.7,-12.5],[-22.7,-15.7],[-15.1,-18.4],[-4.7,-20.3],[5.2,-20],[14.8,-18.2],[30,-13],[38.6,-8.7],[32.5,-4.2],[30,2.7],[30.3,6.5],[21.1,-3.4],[14.7,-9.2],[8.9,-12.9],[-4,-15.6],[-9.5,-14.9],[-13.6,-13.6],[-20,-9.7],[-25.3,-5.5],[-31,1.9]],aller=[[-90,91.6],[-48,25.1]];
  const volo=places.find(p=>/Volo/.test(p.n)),grand=chemin(volo.x,volo.z,-60,44);
  const COURSES=[
    {id:'quai',nom:'Course du quai',mode:'velo',tours:3,prix:[1500,750,375],info:'À vélo, 3 tours de Badjanani par le quai.',c:trace(adoucir([...aller,...boucle,...boucle,...boucle,[-36.7,6.8],[-48,25.1],[-90,91.6]])),vit:[9.6,11.9],larg:2},
    {id:'grand',nom:'Volo-Volo – Badjanani',mode:'velo',tours:1,prix:[2500,1250,625],info:'À vélo, à travers la ville, du marché au quai.',c:trace(adoucir(grand)),vit:[10.4,12.9],larg:1.7},
    {id:'piste',nom:'400 mètres de Malouzini',mode:'pied',tours:1,prix:[1000,500,250],info:'À pied, un tour de la piste bleue.',c:trace(tourPiste(37.4)),vit:[4.75,5.42],larg:3.4}].filter(c=>c.c.len>150);
  for(const C of COURSES){lire(C.c,0,O);C.x=O.x;C.z=O.z;C.a=Math.atan2(O.dx,O.dz);const g=arche(C.id==='piste'?'400 MÈTRES':'DÉPART');if(C.id==='piste'){const[x,z]=M.monde(-42.2,-41.4);poserArche(g,x,z,C.a,false);g.scale.x=1.28}else poserArche(g,O.x,O.z,C.a,true)}
  const coureurs=[],velos=[],mat=mats;
  const faireVelo=()=>{const g=veloExt(mat.solid,mat);g.visible=false;scene.add(g);return g};
  const TEINTES=['#d6452f','#2f7fb5','#e2b53c','#2f8a5b','#8a3f86','#f0ece0','#3c3c44','#e07a2a','#5fb0c8'];
  // les personnages du jeu : fabriques au premier usage, puis reutilises
  function gens(n){while(coureurs.length<n){const m=personne(jeune(),mat.gens,mat.gensOmbre);m.visible=false;scene.add(m);coureurs.push(m)}return coureurs}
  const M4=new THREE.Matrix4(),Q4=new THREE.Quaternion(),V4=new THREE.Vector3(),U1=new THREE.Vector3(1,1,1),EU=new THREE.Euler(0,0,0,'YXZ');
  const placer=(m,x,y,z,a,col)=>{m.setMatrixAt(0,M4.compose(V4.set(x,y,z),Q4.setFromEuler(EU.set(0,a,0)),U1));m.instanceMatrix.needsUpdate=true;if(col){m.setColorAt(0,col);m.instanceColor.needsUpdate=true}m.visible=true};
  const cacher=()=>{for(const m of coureurs)m.visible=false;for(const m of velos)m.visible=false;fin.visible=false;if(ballon)ballon.visible=false};
  const recompense=(id,p)=>{const e=eco.etat(),j=new Date().toDateString();e.jeux=e.jeux||{};const deja=e.jeux[id]===j;const g=a25(deja?p/2:p);if(p>0){e.jeux[id]=j;eco.gagner(g)}return[g,deja]};
  const occupe=()=>garage.job?'Finis d’abord ta course ou ta livraison.':garage.essai?'Finis d’abord l’examen.':null;
  const avantJeu=mode=>{const v=S.veh;if(v!==mode)cond.changer(mode);S.v=0;S.camA=null;return v};
  function quitter(){if(!jeu)return;const j=jeu;jeu=null;document.body.classList.remove('en-jeu');cacher();traffic.ferme=false;S.foot=false;S.fige=0;if(j.avant&&j.avant!==S.veh&&j.type==='course')cond.changer(j.avant)}
  function lancerCourse(C){const b=occupe();if(b){toast('Pas maintenant',b);return}const avant=avantJeu(C.mode);traffic.ferme=true;const n=C.mode==='velo'?4:5,L=[];
    if(C.mode==='velo')while(velos.length<n)velos.push(faireVelo());else gens(n);const noms=[...NOMS].sort(()=>r()-.5);
    for(let i=0;i<n;i++){const k=(i+.5)/n;L.push({nom:noms[i],s:C.mode==='velo'?1.5+(i>>1)*2.2:.3,lat:C.mode==='velo'?(i%2?-1.1:.9):.9+(i+1)*1.15,lat0:0,v:0,vb:lerp(C.vit[0],C.vit[1],k)+(r()-.5)*.25,ph:r()*6,a:C.a,fini:0,m:C.mode==='velo'?velos[i]:coureurs[i],col:new THREE.Color(TEINTES[i]),h:r()*9})}
    if(C.mode==='velo')L.forEach(q=>q.m.traverse(o=>{if(o.poser&&o.setColorAt){o.setColorAt(0,q.col);o.instanceColor.needsUpdate=true}}));document.body.classList.add('en-jeu');lire(C.c,0,O);const l=C.mode==='velo'?-2.2:.4;S.x=O.x+O.dz*l*-1;S.z=O.z+O.dx*l;if(C.mode==='velo'){S.x=O.x-O.dz*0;S.z=O.z}S.a=C.a;S.camA=C.a;S.y=ground(S.x,S.z)+.15;S.fige=3.4;
    lire(C.c,C.c.len,O);fin.visible=C.id!=='piste';if(fin.visible)poserArche(fin,O.x,O.z,Math.atan2(O.dx,O.dz));jeu={type:'course',C,L,avant,t:-3.4,s:0,fini:0,dit:4,loin:0,lent:0,fins:0};toast(C.nom,C.info+' Inscription gratuite.')}
  function course(dt){const j=jeu,C=j.C,c=C.c,V=C.mode;j.t+=dt;if(j.t<0){const n=Math.ceil(-j.t);if(n<j.dit&&n<=3){j.dit=n;toast(String(n),'Prépare-toi');if(son.bip)son.bip(0)}}else if(j.dit){j.dit=0;S.fige=0;toast('Partez !','Suis le repère doré.');if(son.bip)son.bip(1)}
    if(S.veh!==V){toast('Course abandonnée','Tu peux recommencer quand tu veux.');j.avant=null;quitter();return}
    // le joueur : sa progression ne compte que s'il reste sur le parcours
    const[s,d]=avancer(c,S.x,S.z,j.s,V==='velo'?30:12);const tol=V==='velo'?11:9;if(d<tol){j.s=Math.max(j.s,s);j.loin=0}else{j.loin+=dt;if(j.loin>1.5&&j.loin-dt<=1.5)toast('Tu t’éloignes','Reviens sur le parcours, au repère doré.');if(j.loin>25){toast('Course abandonnée','Tu es sorti du parcours.');quitter();return}}
    j.lent=Math.abs(S.v)<.5?j.lent+dt:0;
    for(const q of j.L){if(j.t>0){lire(c,q.s,O);const a0=Math.atan2(O.dx,O.dz);lire(c,q.s+7,O);const vir=Math.abs(ang(Math.atan2(O.dx,O.dz)-a0));let v=q.vb*(1+.045*Math.sin(j.t*.35+q.h))*(V==='velo'?1-clamp(vir*.42,0,.45):1-clamp(vir*.05,0,.05));/* un peu d'elastique, pour rester ensemble */v*=1+clamp((j.s-q.s)/(V==='velo'?160:90),-.06,V==='velo'?.22:.07);if(q.fini)v=q.fini>2.5?0:v*.5;q.v+=clamp(v-q.v,-6*dt,(V==='velo'?2.6:3.4)*dt);q.s+=q.v*dt;if(q.fini)q.fini+=dt;else if(q.s>=c.len-.5){q.fini=.01;j.fins++;q.rang=j.fins+(j.fini?1:0)}}
      // depasser sans se rentrer dedans
      let cib=V==='velo'?Math.sin(q.h+j.t*.12)*C.larg*.6:clamp(.35+q.h%1*1.3,0,C.larg)*(j.t<4?2.4:1);for(const o of j.L)if(o!==q&&o.s>q.s-.6&&o.s-q.s<2.6&&Math.abs(o.lat-q.lat)<.85)cib=o.lat+(q.lat>=o.lat?1.1:-1.1);if(j.s>q.s-.6&&j.s-q.s<2.6&&j.pl!==undefined&&Math.abs(j.pl-q.lat)<.85)cib=j.pl+(q.lat>=j.pl?1.15:-1.15);q.lat+=clamp(clamp(cib,-C.larg,V==='velo'?C.larg:C.larg+4)-q.lat,-1.1*dt,1.1*dt);
      lire(c,q.s,O);const x=O.x+O.dz*q.lat*(V==='velo'?1:-1),z=O.z-O.dx*q.lat*(V==='velo'?1:-1),a=Math.atan2(O.dx,O.dz),da=ang(a-q.a);q.a+=da*Math.min(1,dt*(V==='velo'?5:7));q.x=x;q.z=z;
      if(V==='velo'){const g=q.m,u=g.userData;q.ph+=dt*(q.v>.5?3.1+q.v*.42:0);g.visible=true;const h=ground(x,z),p=Math.atan2(ground(x+O.dx*.6,z+O.dz*.6)-ground(x-O.dx*.6,z-O.dz*.6),1.2);g.position.set(x,h+.165,z);g.rotation.set(-p,q.a,clamp(-da*q.v*.12,-.35,.35),'YXZ');u.wf.rotation.x=u.wr.rotation.x=q.s/.335;u.bar.rotation.y=clamp(da,-.4,.4);if(u.pied)u.pied(q.ph,clamp(da,-.4,.4))}
      else{const co=clamp((q.v-2)*2,0,1);q.ph+=2*Math.PI*q.v/(co>.5?2*Math.max(q.v,2.2)/3.02:1.25)*dt;if(q.v<.2)debout(Po,j.t+q.h,q.h);else allure(Po,q.ph,q.v,co,j.t+4,.8+q.h%1*.4);q.m.poser(Po);placer(q.m,x,ground(x,z)+.11,z,q.a,q.col)}
      // on ne se traverse pas
      const ex=S.x-x,ez=S.z-z,e=Math.hypot(ex,ez),R=V==='velo'?.75:.55;if(e<R&&e>.01){S.x+=ex/e*(R-e)*.7;S.z+=ez/e*(R-e)*.7;q.v*=1-dt*2}}
    lire(c,j.s,O);j.pl=((S.x-O.x)*O.dz-(S.z-O.z)*O.dx)*(V==='velo'?1:-1);j.rang=1+j.L.filter(q=>q.fini?!j.fini||q.rang<j.rg:q.s>j.s).length;
    if(!j.fini&&j.s>=c.len-1.5){j.fini=.01;j.rg=j.rang=j.fins+1;const p=C.prix[j.rg-1]||0,[g,deja]=recompense(C.id,p),e=eco.etat();e.records=e.records||{};const rec=e.records[C.id],nv=!rec||j.t<rec;if(nv)e.records[C.id]=j.t;eco.sauver();if(j.rg===1)eco.bien(1);toast(j.rg===1?'Tu as gagné !':`Tu finis ${rang(j.rg)}`,`${mmss(j.t)}${nv&&rec?', ton meilleur temps':''}. ${p?`Prix : ${kmf(g)}${deja?' (moitié : déjà gagné aujourd’hui)':''}.`:'Pas de prix cette fois, réessaie !'}`)}
    if(j.fini&&(j.fini+=dt)>6)quitter()}

  // ---------- foot a 5, sur le terrain de Biskay
  const T=lieux.biskay,LU=29,LV=17,BUT=2.5,HB=2.1;let ballon=null;
  function faireBallon(){const g=new THREE.IcosahedronGeometry(.125,2),n=g.attributes.position.count,c=new Float32Array(n*3),v=new THREE.Vector3(),pt=[];{const i=new THREE.IcosahedronGeometry(1,0).attributes.position;for(let k=0;k<i.count;k++){v.fromBufferAttribute(i,k);if(!pt.some(p=>p.distanceTo(v)<.1))pt.push(v.clone())}}for(let f=0;f<n;f+=3){v.set(0,0,0);for(let k=0;k<3;k++)v.x+=g.attributes.position.getX(f+k),v.y+=g.attributes.position.getY(f+k),v.z+=g.attributes.position.getZ(f+k);v.normalize();const noir=pt.some(p=>p.dot(v)>.93);for(let k=0;k<3;k++)c.fill(noir?.05:.93,(f+k)*3,(f+k)*3+3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));ballon=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));ballon.castShadow=true;scene.add(ballon)}
  // un joueur : u le long du terrain, v en travers. eq 0 attaque vers +u (l'equipe du joueur), eq 1 vers -u
  const POS=[[[-27,0],[-12,0],[0,-8],[0,8]],[[27,0],[12,0],[1,-8],[1,8],[-9,0]]];
  function lancerFoot(){const b=occupe();if(b){toast('Pas maintenant',b);return}const avant=avantJeu('pied');if(!ballon)faireBallon();gens(9);const L=[];let k=0;for(const eq of[0,1])POS[eq].forEach((p,i)=>L.push({eq,gk:i===0,p,u:p[0],v:p[1],vu:0,vv:0,a:0,ph:r()*6,co:0,cd:0,tir:9,h:r()*9,m:coureurs[k++],col:new THREE.Color(i===0?(eq?'#e2b53c':'#3c8a5a'):eq?'#c8322c':'#f4f2ea')}));const moi={moi:true,eq:0,u:0,v:0,vu:0,vv:0,cd:0,tir:9};L.push(moi);
    jeu={type:'foot',avant,L,moi,t:180,sc:[0,0],arret:0,B:{u:0,v:0,y:.125,vu:0,vv:0,vy:0},der:null,tenu:null,droit:-1,droitT:0,appel:0,loin:0,ax:new THREE.Quaternion()};S.foot=true;document.body.classList.add('en-jeu');engager(0);toast('Foot à 5 à Biskay','3 minutes, maillots blancs contre rouges. '+(matchMedia('(pointer:coarse)').matches?'« Tirer » : frapper. Bouton jaune : passer ou demander le ballon.':'Espace : tirer. E : passer ou demander le ballon. Maj : courir.'))}
  const monde=(u,v)=>T.monde(u,v);
  function engager(eq){const j=jeu;for(const p of j.L)if(!p.moi){p.u=p.p[0];p.v=p.p[1];if(!p.gk)p.u=Math.abs(p.u)<4?(p.eq?3.2:-3.2):p.u;p.u=p.eq?Math.max(p.u,p.gk?27:3):Math.min(p.u,-3);p.vu=p.vv=0}const[x,z]=monde(eq?-4:-1.1,0);S.x=x;S.z=z;S.v=0;S.y=ground(x,z)+.09;S.saut=S.vy=0;S.a=S.camA=Math.atan2(monde(10,0)[0]-monde(0,0)[0],monde(10,0)[1]-monde(0,0)[1]);Object.assign(j.B,{u:0,v:0,y:.125,vu:0,vv:0,vy:0});j.tenu=null;j.droit=eq;j.droitT=4;S.fige=1.2;j.coup=1.2;if(son.sifflet)son.sifflet(1)}
  const frapper=(p,du,dv,vit,vy=0)=>{const l=Math.hypot(du,dv)||1,B=jeu.B;B.vu=du/l*vit;B.vv=dv/l*vit;B.vy=vy;if(vy>0)B.y=Math.max(B.y,.14);jeu.der=p;p.cd=vit>7?.55:.26;jeu.droit=-1;if(vit>11){/* le gardien d'en face met un instant a lire le tir */const g=jeu.L.find(o=>o.gk&&o.eq!==p.eq);if(g)g.lit=.14+r()*.3}if(vit>6){p.tir=0;if(p.moi)cond.modele('pied').e.userData.tir=S.t;if(son.ballon)son.ballon(clamp(vit/18,.2,1))}else if(son.ballon)son.ballon(.1)};
  const adv=(p,L)=>{let d=99,q=null;for(const o of L)if(o.eq!==p.eq){const e=Math.hypot(o.u-p.u,o.v-p.v);if(e<d){d=e;q=o}}return[d,q]};
  // a qui donner : un partenaire demarque, plutot vers l'avant
  function partenaire(p,L,dir=null,cone=-1){const s=p.eq?-1:1;let b=null,bs=-1e9;for(const o of L){if(o===p||o.eq!==p.eq||o.gk&&!p.moi)continue;const du=o.u-p.u,dv=o.v-p.v,d=Math.hypot(du,dv);if(d<3||d>30)continue;if(dir&&(du*dir[0]+dv*dir[1])/d<cone)continue;let coupe=9;for(const a of L)if(a.eq!==p.eq){const t=clamp(((a.u-p.u)*du+(a.v-p.v)*dv)/(d*d),0,1);if(t>.08)coupe=Math.min(coupe,Math.hypot(p.u+du*t-a.u,p.v+dv*t-a.v))}const sc=du*s*.35+Math.min(coupe,4)*2.2-Math.abs(d-11)*.18+(o.moi?1.2+(jeu.appel>0?7:0):0)+(dir?(du*dir[0]+dv*dir[1])/d*5:0);if(sc>bs){bs=sc;b=o}}return b}
  const passer=(p,o)=>{const d=Math.hypot(o.u-p.u,o.v-p.v),t=d/13;frapper(p,o.u+o.vu*t*.8-p.u,o.v+o.vv*t*.8-p.v,clamp(4.5+d*.72,6.5,17),d>16?2.6:0)};
  const l0=Math.hypot;function tirer(p){const s=p.eq?-1:1,g=jeu.L.find(o=>o.gk&&o.eq!==p.eq),cv=(g.v>0?-1:1)*(1.3+r()*.8),du=s*LU-p.u,dv=cv-p.v,e=(r()-.5)*(.1+Math.min(.16,l0(du,dv)*.011));const l=Math.hypot(du,dv);frapper(p,du/l-e*dv/l,dv/l+e*du/l,14.5+r()*3,1+r()*2.6)}
  function foot(dt){const j=jeu,L=j.L,B=j.B,m=j.moi;[m.u,m.v]=T.uv(S.x-T.x,S.z-T.z);{const fx=Math.sin(S.a),fz=Math.cos(S.a),[a,b]=T.uv(fx,fz);m.vu=a*S.v;m.vv=b*S.v;m.d=[a,b]}
    if(S.veh!=='pied'){toast('Match arrêté','Tu peux recommencer quand tu veux.');quitter();return}
    if(j.fini){if((j.fini-=dt)<=0){quitter();return}for(const p of L)if(!p.moi){p.vu*=.9;p.vv*=.9;p.u+=p.vu*dt;p.v+=p.vv*dt;dessiner(p,dt)}return}
    j.loin=Math.abs(m.u)>LU+9||Math.abs(m.v)>LV+9?j.loin+dt:0;if(j.loin>7){toast('Match arrêté','Tu as quitté le terrain.');quitter();return}
    if(j.coup>0)j.coup-=dt;else if(!j.arret){j.t-=dt;if(j.t<=0){const[a,b]=j.sc,p=a>b?1000:a===b?250:0,[g,deja]=recompense('foot',p);if(a>b)eco.bien(1);if(son.sifflet)son.sifflet(3);toast(a>b?`Victoire ${a} à ${b} !`:a===b?`Match nul, ${a} partout`:`Défaite ${a} à ${b}`,p?`Prix du quartier : ${kmf(g)}${deja?' (moitié : déjà gagné aujourd’hui)':''}.`:'Belle partie. La revanche quand tu veux !');j.fini=5;return}}
    j.appel=Math.max(0,j.appel-dt);if(j.droitT>0)j.droitT-=dt;else j.droit=-1;for(const p of L){p.cd=Math.max(0,p.cd-dt);p.tir+=dt}
    // ----- arret de jeu : le ballon revient apres un instant
    if(j.arret>0){j.arret-=dt;if(j.arret<=0){j.arret=0;const q=j.suite;if(q.but!==undefined)engager(q.but?0:1);else{Object.assign(B,{u:q.u,v:q.v,y:.125,vu:0,vv:0,vy:0});j.droit=q.eq;j.droitT=5;if(q.gk){j.tenu=L.find(p=>p.gk&&p.eq===q.eq);j.tenuT=1}}}}
    // ----- ballon
    if(j.tenu){const p=j.tenu;B.u=p.u+(p.eq?-.32:.32);B.v=p.v;B.y=1.05;B.vu=B.vv=B.vy=0;if((j.tenuT-=dt)<=0){j.tenu=null;B.y=.3;const o=partenaire(p,L)||L.find(o=>o.eq===p.eq&&!o.gk);passer(p,o);B.vy=Math.max(B.vy,2.2)}}
    else{const sp=Math.hypot(B.vu,B.vv);B.u+=B.vu*dt;B.v+=B.vv*dt;if(B.y>.126||B.vy>0){B.vy-=9.8*dt;B.y+=B.vy*dt;if(B.y<=.125){B.y=.125;const c=-B.vy;B.vy=c>1.1?c*.52:0;B.vu*=.86;B.vv*=.86}}else if(sp>0){const k=Math.max(0,sp-(1.25+sp*.42)*dt)/sp;B.vu*=k;B.vv*=k}
      // poteaux
      for(const s of[-1,1])for(const q of[-1,1]){const du=B.u-s*LU,dv=B.v-q*BUT,d=Math.hypot(du,dv);if(d<.19&&B.y<HB){const n=(B.vu*du+B.vv*dv)/(d||1);if(n<0){B.vu-=1.6*n*du/d;B.vv-=1.6*n*dv/d;if(son.ballon)son.ballon(.5)}}}
      if(!j.arret){if(Math.abs(B.u)>LU+.12){const c=B.u>0?0:1;/* camp : 0 = cote defendu par les rouges */if(Math.abs(B.v)<BUT&&B.y<HB){const eq=c===0?0:1;j.sc[eq]++;j.arret=2.6;j.suite={but:eq===1};B.vu*=.25;B.vv*=.25;const a=j.der;toast(eq===0?(a&&a.moi?'BUT ! C’est toi !':'BUT pour ton équipe !'):'But des rouges',`${j.sc[0]} – ${j.sc[1]}`);if(son.sifflet)son.sifflet(1)}
          else{const def=c===0?1:0,cor=j.der&&j.der.eq===def;j.arret=.9;j.suite=cor?{eq:1-def,u:Math.sign(B.u)*(LU-.4),v:Math.sign(B.v||1)*(LV-.4)}:{eq:def,gk:1}}}
        else if(Math.abs(B.v)>LV+.12){j.arret=.8;j.suite={eq:j.der?1-j.der.eq:0,u:clamp(B.u,-LU+1,LU-1),v:Math.sign(B.v)*(LV-.15)}}}}
    // ----- qui va au ballon dans chaque equipe
    const pu=B.u+B.vu*.45,pv=B.v+B.vv*.45,ch=[null,null];for(const eq of[0,1]){let d=1e9;for(const p of L)if(p.eq===eq&&!p.gk&&!p.moi){const e=Math.hypot(p.u-pu,p.v-pv);if(e<d){d=e;ch[eq]=p}}if(eq===0&&Math.hypot(m.u-pu,m.v-pv)<d-1&&j.droit!==0)ch[0]=null}
    const cou=[null,null];for(const eq of[0,1]){let d=1e9;const gu=eq?LU:-LU;for(const p of L)if(p.eq===eq&&!p.gk&&!p.moi&&p!==ch[eq]){const e=Math.hypot(p.u-lerp(B.u,gu,.3),p.v-B.v*.7);if(e<d){d=e;cou[eq]=p}}}
    const poss=j.der?j.der.eq:0;
    for(const p of L){if(p.moi)continue;const s=p.eq?-1:1;let tu,tv,vm=4.3;const db=Math.hypot(B.u-p.u,B.v-p.v);
      if(p.gk){const gu=-s*LU,du=B.u-gu,dv=B.v,l=Math.hypot(du,dv)||1,k=clamp(l*.09,.7,2.4);tu=gu+du/l*k;tv=clamp(dv/l*k*1.3,-2.1,2.1);const arr=B.vu*-s;if(p.lit>0)p.lit-=dt;else if(arr>4){const t=(B.u-gu)*s/arr;if(t<1.6&&t>0){tv=clamp(B.v+B.vv*t,-2.4,2.4);tu=gu+s*.5}}vm=arr>4?5.2:3;if(db<3.2&&Math.hypot(B.vu,B.vv)<5&&Math.abs(B.u-gu)<7&&!j.tenu){tu=B.u;tv=B.v;vm=4.8}
        if(!j.arret&&!j.tenu&&p.cd<=0&&db<.95&&B.y<1.95&&Math.abs(B.u-gu)<7.5){const sp=Math.hypot(B.vu,B.vv);if(sp<10||r()<.62){j.tenu=p;j.tenuT=1;j.der=p}else{B.vu*=-.35;B.vv+=(r()-.5)*9;B.vy=2+r()*2;p.cd=.6;j.der=p;if(son.ballon)son.ballon(.7)}}}
      else if(ch[p.eq]===p){tu=pu;tv=pv;vm=p.eq?5.15:4.9;if(j.arret){tu=p.p[0];tv=p.p[1];vm=2}/* se placer derriere le ballon, cote de son but */if(db>1.2&&(B.u-p.u)*s<0)tu-=s*.7;if(j.droit>=0&&j.droit!==p.eq&&db<4.5){tu=p.u-(B.u-p.u);tv=p.v-(B.v-p.v)}
        if(!j.arret&&!j.tenu&&p.cd<=0&&db<.72&&B.y<.75&&!(j.droit>=0&&j.droit!==p.eq)){const[pr,q]=adv(p,L),dg=Math.hypot(s*LU-p.u,p.v),x=r();if(dg<14&&(x<.3||pr<1.5)||dg<9.5)tirer(p);else{const o=partenaire(p,L);if(o&&(pr<2.3&&x<.75||x<.1||j.appel>0&&o.moi))passer(p,o);else{let du=s*LU-p.u,dv=-p.v*.7;const l=Math.hypot(du,dv);du/=l;dv/=l;if(q&&pr<4.5){const eu=p.u-q.u,ev=p.v-q.v,e=Math.hypot(eu,ev)||1,k=(4.5-pr)*.38;du+=eu/e*k*.35;dv+=(ev/e||1)*k}frapper(p,du,dv,4.9+r()*.7)}}}}
      else{const bi=poss===p.eq?4:-3.5;tu=p.p[0]*.9+B.u*.52+s*bi;tv=p.p[1]*.95+B.v*.3;tu=clamp(tu,-LU+3,LU-3);tv=clamp(tv,-LV+1.5,LV-1.5);if(poss!==p.eq){const[d,q]=adv(p,L);if(q&&d<6&&!q.gk){tu=lerp(tu,q.u-s*1.4,.45);tv=lerp(tv,q.v,.45)}/* le dernier defenseur ferme le chemin du but */if(p===cou[p.eq]&&B.u*s<4){const gu=-s*LU,du=gu-B.u,dv=-B.v,l=Math.hypot(du,dv)||1,k=Math.min(4.2,l*.5);tu=B.u+du/l*k;tv=B.v+dv/l*k;vm=4.9}}}tu=clamp(tu,-LU-.6,LU+.6);tv=clamp(tv,-LV-.6,LV+.6);
      let du=tu-p.u,dv=tv-p.v;const l=Math.hypot(du,dv),vv=j.coup>0?0:Math.min(vm,l*2.6);du=l>.05?du/l*vv:0;dv=l>.05?dv/l*vv:0;for(const o of L)if(o!==p){const eu=p.u-o.u,ev=p.v-o.v,e=Math.hypot(eu,ev);if(e<1.1&&e>.01){du+=eu/e*(1.1-e)*3.2;dv+=ev/e*(1.1-e)*3.2}}const au=du-p.vu,av=dv-p.vv,al=Math.hypot(au,av),k=al>0?Math.min(1,10*dt/al):0;p.vu+=au*k;p.vv+=av*k;p.u+=p.vu*dt;p.v+=p.vv*dt;dessiner(p,dt)}
    // ----- le joueur : le ballon suit la course ; « Sauter » tire, « E » passe
    const db=Math.hypot(B.u-m.u,B.v-m.v);j.moiB=db<1.35&&B.y<1&&!j.tenu&&!j.arret&&!(j.droit===1);const presse=keys.Space||entree.frein;if(presse&&!j.pres&&j.moiB&&j.coup<=0){j.moiB=false;let[a,b]=m.d;const gu=LU-m.u,gv=clamp(m.v,-1.9,1.9)-m.v,l=Math.hypot(gu,gv)||1,c=(a*gu+b*gv)/l;if(c>.72){const q=.62;a=lerp(a,gu/l,q);b=lerp(b,gv/l,q)}/* moins precis quand on est presse ou lance a fond */{const e=(r()-.5)*(.1+.16*clamp((3-adv(m,L)[0])/2,0,1)+S.v*.015);const a1=a-b*e;b+=a*e;a=a1}frapper(m,a,b,15.5+S.v*.45,1.2+r()*1.5)}j.pres=presse;
    if(j.moiB&&m.cd<=0&&db<.95){const[a,b]=m.d;if(S.v>.6){const av=(B.u-m.u)*a+(B.v-m.v)*b;if(av<.62){const cu=m.u+a*.9,cv=m.v+b*.9;frapper(m,cu-B.u+a*.8,cv-B.v+b*.8,S.v*1.17+.5);m.cd=.2}}else if(Math.hypot(B.vu,B.vv)>.3){const k=Math.exp(-dt*9);B.vu*=k;B.vv*=k;j.der=m}}
    for(const p of L)if(!p.moi){const e=Math.hypot(p.u-m.u,p.v-m.v);if(e<.6&&e>.01){const[x0,z0]=monde(p.u,p.v),k=(.6-e)/e;S.x+=(S.x-x0)*k*.6;S.z+=(S.z-z0)*k*.6}}
    // dessiner le ballon
    const[x,z]=monde(B.u,B.v),sp=Math.hypot(B.vu,B.vv);ballon.visible=true;ballon.position.set(x,ground(x,z)+B.y+.07,z);if(sp>.05){const[wx,wz]=[monde(B.u+B.vu,B.v+B.vv)[0]-x,monde(B.u+B.vu,B.v+B.vv)[1]-z];V4.set(wz/sp,0,-wx/sp);ballon.quaternion.premultiply(Q4.setFromAxisAngle(V4,sp*dt/.125))}}
  function dessiner(p,dt){const v=Math.hypot(p.vu,p.vv),[x,z]=monde(p.u,p.v),B=jeu.B;let dir;if(v>.4){const q=monde(p.u+p.vu,p.v+p.vv);dir=Math.atan2(q[0]-x,q[1]-z)}else{const q=monde(B.u,B.v);dir=Math.atan2(q[0]-x,q[1]-z)}p.a+=ang(dir-p.a)*Math.min(1,dt*9);p.co=clamp(p.co+(v>2.2?dt*4:-dt*4),0,1);p.ph+=2*Math.PI*v/(p.co>.5?2*Math.max(v,2.2)/2.95:Math.max(.5,1.15*Math.pow(Math.max(v,.25),.46)))*dt;
    if(v<.15)debout(Po,S.t+p.h,p.h);else allure(Po,p.ph,v,p.co,S.t+p.h,.8+p.h%1*.4);if(p.gk){for(const i of[0,1])Po.b[i]=jeu.tenu===p?[.95,-.3,.12,1.15]:[.55,0,.6,.7]}if(p.tir<.36)tirPose(Po,p.tir/.36);p.m.poser(Po);placer(p.m,x,ground(x,z)+.09,z,p.a,p.col)}
  // ---------- ou jouer : on s'approche, le bouton propose
  const LIEUX=[...COURSES.map(C=>({x:C.x,z:C.z,r:7,n:C.nom,txt:`${C.nom} : s’inscrire (gratuit)`,faire:()=>lancerCourse(C)})),{x:T.x,z:T.z,r:21,n:'Foot à 5',txt:'Foot à 5 : jouer un match (gratuit)',faire:lancerFoot}];
  // le 400 m se prend aussi depuis la pelouse, pres de la ligne
  const api={lancerCourse,lancerFoot,quitter,COURSES,LIEUX,lire,get jeu(){return jeu},
    action(v){if(!jeu){for(const l of LIEUX)if(Math.hypot(l.x-S.x,l.z-S.z)<l.r)return v<2.6?{txt:l.txt,faire:l.faire}:{txt:`Ralentis : ${l.n.toLowerCase()}`};return null}
      if(jeu.type==='foot'){if(jeu.fini)return{txt:'Match terminé'};return jeu.moiB?{txt:'Passer',faire(){const j=jeu;if(!j||!j.moiB)return;const o=partenaire(j.moi,j.L,j.moi.d,.25)||partenaire(j.moi,j.L);j.moiB=false;if(o)passer(j.moi,o);else frapper(j.moi,...j.moi.d,9)}}:{txt:'Demander le ballon',faire(){jeu.appel=2.2}}}
      return jeu.lent>4&&!jeu.fini?{txt:'Abandonner la course',faire(){toast('Course abandonnée','Tu peux recommencer quand tu veux.');quitter()}}:{txt:''}},
    cible(){if(!jeu||jeu.type!=='course'||jeu.fini)return null;const C=jeu.C.c;lire(C,Math.min(C.len,jeu.s+(jeu.C.mode==='velo'?34:15)),O);return{x:O.x,z:O.z}},
    texte(){if(!jeu)return'';if(jeu.type==='foot')return`Blancs ${jeu.sc[0]} – ${jeu.sc[1]} Rouges · ${mmss(Math.max(0,jeu.t))}`;const C=jeu.C.c;return`${rang(jeu.rang||1)} sur ${jeu.L.length+1} · ${mmss(Math.max(0,jeu.t))} · ${jeu.fini?'arrivé':Math.max(0,Math.round((C.len-jeu.s)/10)*10)+' m'}`},
    marques:()=>jeu?[]:LIEUX.map(l=>({x:l.x,z:l.z,n:l.n,c:'#b8452f'})),
    update(dt){if(!jeu)return;if(jeu.type==='course')course(dt);else foot(dt)}};return api}
// la jambe droite part en arriere puis frappe
export function tirPose(o,q){const a=q<.35?-q/.35*.7:lerp(-.7,1.25,Math.min(1,(q-.35)/.3))*(q>.65?1-(q-.65)/.35:1),g=q<.35?q/.35*1.5:Math.max(.12,1.5*(1-(q-.35)/.2));o.j[1][0]=a;o.j[1][1]=g;o.j[1][2]=-.5;o.dos+=.08;o.b[0][0]=.9*Math.sin(q*3.14);o.b[0][2]=.5}

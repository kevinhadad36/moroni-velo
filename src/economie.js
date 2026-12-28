// Economie du jeu : ramasser au bord des rues, vendre au marché Volo-Volo, ouvrir un étal.
// Deux compteurs : l'Argent (francs comoriens, KMF) et le Bien.
// Règles : pas de prêt à intérêt, pas de jeu de hasard, pas d'achat avec de l'argent réel.
// Tout ce qui avance (ventes de l'étal, objets) n'avance que quand le jeu tourne : pendant la prière, rien ne bouge.
import * as THREE from 'three';
import {W,ground,occAt,clamp,rng,lerp} from './util.js';
import {nearRoad,mats} from './city.js';
import {Kit,T} from './life.js';

// ---------- données
// d : déchet (le ramasser nettoie la ville : +1 Bien) ; p : prix de base en KMF ; w : fréquence
export const OBJETS={
  bouteille:{nom:'Bouteille en plastique',pl:'Bouteilles en plastique',p:25,w:20,d:1},
  canette:{nom:'Canette',pl:'Canettes',p:25,w:16,d:1},
  carton:{nom:'Carton',pl:'Cartons',p:50,w:12,d:1},
  verre:{nom:'Bouteille en verre',pl:'Bouteilles en verre',p:25,w:8,d:1},
  sac:{nom:'Sac de riz vide',pl:'Sacs de riz vides',p:50,w:6,d:1},
  ferraille:{nom:'Ferraille',pl:'Ferraille',p:150,w:6,d:1},
  pneu:{nom:'Vieux pneu',pl:'Vieux pneus',p:200,w:2,d:1},
  bois:{nom:'Bois sec',pl:'Bois sec',p:50,w:8,d:0},
  mangue:{nom:'Mangue tombée',pl:'Mangues tombées',p:75,w:8,d:0},
  coco:{nom:'Noix de coco',pl:'Noix de coco',p:125,w:6,d:0},
  // objets perdus : ne se vendent pas, on les rend
  portefeuille:{nom:'Portefeuille',pl:'Portefeuilles',p:0,w:.8,perdu:1},
  telephone:{nom:'Téléphone',pl:'Téléphones',p:0,w:.7,perdu:1}};
// produits de l'étal : a = prix d'achat chez le grossiste (par lot de 10 : a*10), r = prix juste à la vente
export const PRODUITS={
  mangues:{nom:'Mangues',a:50,r:75},
  bananes:{nom:'Bananes',a:25,r:50},
  cocos:{nom:'Noix de coco',a:100,r:150},
  mkatra:{nom:'Mkatra (galettes)',a:50,r:100},
  jus:{nom:'Jus de fruits',a:100,r:175}};
export const ETAL={argent:5000,bien:25};
// activités prévues : la structure est prête, le jeu ne les propose pas encore.
// Chaque entreprise du joueur est un objet {type, nom, ...} dans etat.entreprises ; les noms sont inventés par le joueur.
export const ACTIVITES={
  etal:{nom:'Étal au marché',pret:true},
  livraison:{nom:'Livraisons et taxi',pret:true},
  employes:{nom:'Employés',pret:false,note:'bien payer un employé donnera du Bien'},
  recyclage:{nom:'Recyclage',pret:false},
  agriculture:{nom:'Agriculture',pret:false},
  transformation:{nom:'Transformation',pret:false,produits:['ylang-ylang','vanille','girofle']},
  education:{nom:'Éducation',pret:false,lieux:['soutien scolaire','bibliothèque','shioni','école']},
  sante:{nom:'Santé',pret:false,lieux:['herboristerie','pharmacie']}};
const PRENOMS=['Said','Ali','Fatima','Mariama','Ahmed','Zaharia','Mohamed','Anrifa','Ibrahim','Nassur','Echata','Youssouf','Halima','Abdou','Rachida','Moussa','Faouzia','Hamada'];
// Aux Comores, la plus petite pièce est 25 KMF (pièces 25, 50, 100, 250 ; billets 500 à 10 000) : toute somme est un multiple de 25.
export const PIECE=25,a25=n=>Math.max(0,Math.round(n/PIECE)*PIECE);
const VERSION=1,KEY='mv_eco';

// ---------- sauvegarde
const vierge=()=>({v:VERSION,argent:0,bien:0,bienFrac:0,panier:[],entreprises:[],guide:0,guideOff:false,vehicules:['velo'],veh:'velo',permis:{moto:false,auto:false},courses:0,stats:{ramasses:0,rendus:0,vendus:0,gagne:0}});
let E=charger();
function charger(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===VERSION&&Array.isArray(s.panier)){const e={...vierge(),...s,stats:{...vierge().stats,...s.stats},permis:{...vierge().permis,...s.permis}};if(!Array.isArray(e.vehicules)||!e.vehicules.includes('velo'))e.vehicules=['velo'];e.argent=a25(e.argent);for(const x of e.entreprises){if(x.caisse!==undefined)x.caisse=a25(x.caisse);if(x.prix)for(const k in x.prix)x.prix[k]=Math.max(PIECE,a25(x.prix[k]))}return e}}catch{}return vierge()}
let aSauver=false;const sauver=()=>{aSauver=true};
function ecrire(){if(!aSauver)return;aSauver=false;try{localStorage.setItem(KEY,JSON.stringify(E))}catch{}}
export const etat=()=>E;
const etal=()=>E.entreprises.find(e=>e.type==='etal');

// ---------- prix du jour : varient un peu chaque jour (±15 %), les mêmes pour tout le monde ce jour-là
function jour(){const d=new Date();return d.getFullYear()*1000+Math.floor((d-new Date(d.getFullYear(),0,1))/864e5)}
export function prix(id){const o=OBJETS[id];if(!o||o.perdu)return 0;let h=jour()*31+[...id].reduce((a,c)=>a*33+c.charCodeAt(0)|0,7);const r=rng(h)();return Math.max(PIECE,a25(o.p*(.85+r*.3)))}
const kmf=n=>Math.round(n).toLocaleString('fr-FR')+' KMF';

// ---------- formes des objets (petites, posées au sol)
function formes(){const f={},K=()=>new Kit,Cy=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n),Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Sp=(r,a=8,b=6)=>new THREE.SphereGeometry(r,a,b);
  let k=K();k.add(Cy(.045,.045,.24),'#a9d8ea',T(0,.045,0,0,0,Math.PI/2));k.add(Cy(.018,.018,.04),'#1e5fd0',T(.14,.045,0,0,0,Math.PI/2));f.bouteille=k;
  k=K();k.add(Cy(.033,.033,.12,10),'#c8302c',T(0,.033,0,0,0,Math.PI/2));k.add(Cy(.034,.034,.012,10),'#d9d9d9',T(.06,.033,0,0,0,Math.PI/2));f.canette=k;
  k=K();k.add(Bx(.5,.06,.62),'#b98b55',T(0,.03,0));k.add(Bx(.48,.01,.02),'#8d6637',T(0,.062,0));f.carton=k;
  k=K();k.add(Cy(.04,.04,.22),'#2f6b3a',T(0,.04,0,0,0,Math.PI/2));k.add(Cy(.016,.022,.07),'#2f6b3a',T(.14,.04,0,0,0,Math.PI/2));f.verre=k;
  k=K();k.add(Bx(.55,.04,.8),'#ece4cc',T(0,.02,0,0,.3,0));k.add(Bx(.3,.005,.2),'#c0392b',T(0,.043,0,0,.3,0));f.sac=k;
  k=K();k.add(Bx(.62,.05,.34),'#7a4a2a',T(0,.08,0,.1,0,.08));k.add(Cy(.02,.02,.9,5),'#5d3a22',T(.05,.04,.1,0,.6,Math.PI/2));k.add(Bx(.25,.2,.03),'#8a5532',T(-.2,.1,-.1,.2,.4,0));f.ferraille=k;
  k=K();k.add(new THREE.TorusGeometry(.3,.1,8,18),'#1f1f1f',T(0,.1,0,Math.PI/2));f.pneu=k;
  k=K();for(let i=0;i<4;i++)k.add(Cy(.025,.03,.9,5),'#7a5a3a',T(0,.03+i%2*.04,-.1+i*.07,0,.2*i,Math.PI/2));f.bois=k;
  k=K();k.add(Sp(.06),'#e3a22c',T(0,.06,0,0,0,0,[1,.85,1.3]));k.add(Sp(.03),'#6e9a2c',T(0,.09,.05));f.mangue=k;
  k=K();k.add(Sp(.11,10,8),'#6e5232',T(0,.1,0,0,0,0,[1,.9,1.1]));f.coco=k;
  k=K();k.add(Bx(.11,.025,.09),'#4a2e1a',T(0,.013,0));f.portefeuille=k;
  k=K();k.add(Bx(.075,.012,.15),'#151515',T(0,.006,0));k.add(Bx(.065,.002,.13),'#27445a',T(0,.013,0));f.telephone=k;
  for(const i in f)f[i]=f[i].geo();return f}

// ---------- interface (texte simple, en français)
const $=s=>document.querySelector(s);
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const btn=(t,f,c='')=>{const b=el('button',{textContent:t,className:c});b.onclick=f;return b};

export function initEco(o){
  const {scene,S,keys,toast,places}=o;let garage=null;const PANIER_=()=>garage?garage.sac():12;
  const geo=formes(),inst={},items=[];let tsp=0,near=null,zone=null,pan=null,bloque=false,tAuto=0;
  for(const id in OBJETS){const m=new THREE.InstancedMesh(geo[id],mats.solid,24);m.count=0;m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);inst[id]=m}
  // repère doré au-dessus des objets proches
  const mk=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.11,0),new THREE.MeshBasicMaterial({color:'#f3c659'}),40);mk.count=0;mk.frustumCulled=false;scene.add(mk);
  const volo=places.find(p=>p.marche||/Volo/.test(p.n)),nomVolo=volo?volo.n:'Marché';const quartiers=W.pois.filter(p=>p[0]==='q'&&p[1]!=='Moroni');
  // ----- objets au bord des rues
  const ids=Object.keys(OBJETS),tot=ids.reduce((a,i)=>a+OBJETS[i].w,0),r=Math.random;
  const tirer=()=>{let x=r()*tot;for(const i of ids){x-=OBJETS[i].w;if(x<=0)return i}return'bouteille'};
  function poser(first){for(let k=0;k<6;k++){const a=r()*6.283,d=first?18+r()*150:90+r()*90,x=S.x+Math.cos(a)*d,z=S.z+Math.sin(a)*d,q=nearRoad(x,z,30,2);if(!q)continue;
      const sd=r()<.5?1:-1,len=Math.hypot(q.s.dx,q.s.dz)||1,nx=q.s.dz/len,nz=-q.s.dx/len,off=q.s.w/2+.4+r()*.9,X=q.x+nx*off*sd,Z=q.z+nz*off*sd;
      if(occAt(X,Z)&1||occAt(X+.6,Z)&1||occAt(X,Z+.6)&1)continue;const y=ground(X,Z);if(y<.8)continue;if(items.some(i=>Math.abs(i.x-X)<4&&Math.abs(i.z-Z)<4))continue;
      const t=tirer(),it={t,x:X,y,z:Z,ry:r()*6.28};if(OBJETS[t].perdu){const qq=quartiers.length?quartiers[r()*quartiers.length|0]:null;it.owner={nom:PRENOMS[r()*PRENOMS.length|0],q:qq?qq[1]:'Moroni',x:qq?qq[2]:volo.x,z:qq?qq[3]:volo.z}}
      items.push(it);return}}
  const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_v=new THREE.Vector3(),_s=new THREE.Vector3(1,1,1),_e=new THREE.Euler();
  function dessinerObjets(t){const c={};for(const id in inst)c[id]=0;let n=0;
    for(const it of items){const d=Math.hypot(it.x-S.x,it.z-S.z);if(d>120)continue;const m=inst[it.t];if(c[it.t]>=24)continue;_m.compose(_v.set(it.x,it.y,it.z),_q.setFromEuler(_e.set(0,it.ry,0)),_s.set(1,1,1));m.setMatrixAt(c[it.t]++,_m);
      if(d<45&&n<40){_m.compose(_v.set(it.x,it.y+.85+Math.sin(t*2.4+it.x)*.08,it.z),_q.setFromEuler(_e.set(0,t*1.6,0)),_s.set(1,1.4,1));mk.setMatrixAt(n++,_m)}}
    for(const id in inst){inst[id].count=c[id];inst[id].instanceMatrix.needsUpdate=true}mk.count=n;mk.instanceMatrix.needsUpdate=true}
  // ----- HUD
  const hud=$('#eco'),act=$('#act'),guide=$('#guide');
  function majHud(){hud.innerHTML='';hud.append(el('span',{className:'eco-a',textContent:kmf(E.argent)}),el('span',{className:'eco-b',textContent:'Bien '+E.bien}),btn(`Panier ${E.panier.length}/${PANIER_()}`,()=>ouvrir('panier'),'eco-p'));
    hud.classList.toggle('neuf',!E.stats.ramasses&&!E.argent&&!E.courses);if(garage)hud.append(btn('Travail',()=>garage.courses(),'eco-t'));
    const G=['Ramasse des objets au bord des rues : ralentis près d’un repère doré, puis '+(matchMedia('(pointer:coarse)').matches?'touche le bouton jaune.':'touche E.'),'Va au marché Volo-Volo (il est sur la carte).','Vends ton panier au marché.',`Ouvre ton étal au marché : il faut ${kmf(ETAL.argent)} et ${ETAL.bien} de Bien.`,'Fais une livraison : bouton « Travail », en haut.','Passe le permis et achète une moto au garage (voir la carte).','Achète une voiture : il faut le permis voiture et un bon budget.'];
    // les étapes : un petit bouton discret ; le texte ne s'ouvre que si on le touche, ou quelques secondes quand on avance
    if(E.guide<G.length&&!E.guideOff){hud.append(btn(`Étape ${E.guide+1}/${G.length}`,()=>{bulle=guide.hidden?1e9:0;majGuide()},'eco-e'))}
    guide.innerHTML='';if(E.guide<G.length)guide.append(el('b',{textContent:`Étape ${E.guide+1} sur ${G.length}`}),' ',G[E.guide],' ',btn('Fermer',()=>{bulle=0;majGuide()}),btn('Ne plus afficher',()=>{E.guideOff=true;bulle=0;sauver();majHud();toast('Étapes masquées','Tu peux les remettre depuis ton panier.')}));majGuide()}
  let bulle=0,joue=0;const majGuide=()=>{guide.hidden=!(bulle>0)||E.guideOff||E.guide>6};
  const etape=n=>{let i=E.guide;if(i!==n)return;const e=E;do i++;while(i<7&&[()=>e.stats.ramasses,()=>0,()=>e.stats.vendus,()=>etal(),()=>e.courses,()=>e.vehicules.includes('moto'),()=>e.vehicules.includes('puce')][i]());E.guide=i;sauver();if(n===3)toast('Bravo !','Ton étal est ouvert. Reviens encaisser tes ventes.');bulle=i<7?7:0;majHud()};
  // ----- actions
  function ramasser(it){if(E.panier.length>=PANIER_()){toast('Panier plein','Va vendre au marché Volo-Volo.');return}
    items.splice(items.indexOf(it),1);const o=OBJETS[it.t];E.panier.push(it.owner?{t:it.t,owner:it.owner}:{t:it.t});E.stats.ramasses++;
    if(o.d){E.bien++;}sauver();majHud();etape(0);
    if(it.owner)toast(`${o.nom} de ${it.owner.nom}`,`Il ne se vend pas. ${it.owner.nom} habite à ${it.owner.q} : va le lui rendre (voir la carte).`);
    else toast(o.nom+(o.d?' · +1 Bien':''),o.d?'Dans ton panier. La rue est plus propre.':`Dans ton panier. Prix au marché : environ ${kmf(prix(it.t))}.`)}
  function rendre(i){const it=E.panier[i];E.panier.splice(i,1);E.bien+=8;E.stats.rendus++;sauver();majHud();toast(`${it.owner.nom} te remercie !`,`Tu as rendu son ${OBJETS[it.t].nom.toLowerCase()}. +8 Bien.`)}
  function vendre(id,n){let gain=0,k=0;for(let i=E.panier.length-1;i>=0&&k<n;i--)if(E.panier[i].t===id&&!E.panier[i].owner){E.panier.splice(i,1);gain+=prix(id);k++}
    if(!k)return;E.argent+=gain;E.stats.vendus+=k;E.stats.gagne+=gain;sauver();majHud();etape(2);dessinerPanneau()}
  // ----- panneaux
  function ouvrir(q){pan=q;bloque=true;for(const k in keys)keys[k]=0;$('#ecop').hidden=false;dessinerPanneau()}
  function fermer(){pan=null;bloque=false;$('#ecop').hidden=true;ecrire()}
  let confirmer=false;
  function dessinerPanneau(){const box=$('#ecop');box.innerHTML='';const p=el('div',{className:'ecop-in'});box.append(p);
    const head=(t,s)=>{p.append(el('div',{className:'ecop-h'},el('h2',{textContent:t}),btn('Fermer',fermer,'ecop-x')));if(s)p.append(el('p',{textContent:s}))};
    const groupes=()=>{const g={};for(const it of E.panier)if(!it.owner)g[it.t]=(g[it.t]||0)+1;return g};
    if(typeof pan==='object'&&pan){head(pan.titre);pan.f(p,{el,btn,refaire:dessinerPanneau});return}
    if(pan==='panier'){head(`Ton panier (${E.panier.length}/${PANIER_()})`);
      if(!E.panier.length)p.append(el('p',{textContent:'Il est vide. Ramasse des objets au bord des rues.'}));
      const g=groupes();for(const id in g)p.append(el('div',{className:'ecop-l'},el('span',{textContent:`${g[id]} × ${g[id]>1?OBJETS[id].pl:OBJETS[id].nom}`}),el('small',{textContent:`environ ${kmf(prix(id))} pièce`})));
      E.panier.forEach(it=>{if(it.owner)p.append(el('div',{className:'ecop-l perdu'},el('span',{textContent:`${OBJETS[it.t].nom} de ${it.owner.nom}`}),el('small',{textContent:`À rendre à ${it.owner.q}`})))});
      p.append(el('p',{className:'ecop-s',textContent:`Argent : ${kmf(E.argent)} · Bien : ${E.bien} · Objets ramassés : ${E.stats.ramasses} · Objets rendus : ${E.stats.rendus}`}));
      if(E.guideOff)p.append(btn('Réafficher les étapes',()=>{E.guideOff=false;sauver();majHud();dessinerPanneau()}));
      if(!confirmer)p.append(btn('Recommencer',()=>{confirmer=true;dessinerPanneau()},'ecop-reset'));
      else p.append(el('div',{className:'ecop-conf'},el('p',{textContent:'Tout effacer et recommencer de zéro ? Ton argent, ton Bien, ton panier, ton étal et tes véhicules seront perdus.'}),btn('Oui, tout effacer',()=>{E=vierge();aSauver=true;ecrire();confirmer=false;fermer();rebatirEtal();majHud();if(o.recommence)o.recommence();toast('Nouvelle partie','Bonne route !')},'ecop-danger'),btn('Non, je garde ma partie',()=>{confirmer=false;dessinerPanneau()})));
      return}
    if(pan==='marche'){head('Marché Volo-Volo','Les prix changent un peu chaque jour.');const g=groupes();let total=0;
      if(!Object.keys(g).length)p.append(el('p',{textContent:'Tu n’as rien à vendre. Ramasse des objets au bord des rues.'}));
      for(const id in g){const pr=prix(id);total+=pr*g[id];p.append(el('div',{className:'ecop-l'},el('span',{textContent:`${g[id]} × ${g[id]>1?OBJETS[id].pl:OBJETS[id].nom}`}),el('small',{textContent:`${kmf(pr)} pièce`}),btn('Vendre 1',()=>vendre(id,1)),btn('Tout',()=>vendre(id,99))))}
      if(total)p.append(btn(`Tout vendre : ${kmf(total)}`,()=>{for(const id in g)vendre(id,99)},'ecop-go'));
      if(E.panier.some(i=>i.owner))p.append(el('p',{className:'ecop-s',textContent:'Les objets perdus ne se vendent pas : rends-les à leur propriétaire.'}));
      const e=etal();if(!e){const ok=E.argent>=ETAL.argent&&E.bien>=ETAL.bien;p.append(el('h3',{textContent:'Ouvrir ton étal'}),el('p',{textContent:`Il faut ${kmf(ETAL.argent)} et ${ETAL.bien} de Bien. Tu as ${kmf(E.argent)} et ${E.bien} de Bien.`}));
        if(ok){const inp=el('input',{type:'text',maxLength:24,placeholder:'Invente un nom pour ton étal',className:'ecop-in-nom'});p.append(inp,el('small',{textContent:'Invente un nom : pas celui d’un vrai commerce.'}),btn(`Acheter l’étal : ${kmf(ETAL.argent)}`,()=>{const nom=inp.value.trim().replace(/\s+/g,' ');if(nom.length<2){inp.focus();inp.placeholder='Écris un nom d’au moins 2 lettres';return}
          E.argent-=ETAL.argent;E.entreprises.push({type:'etal',nom,stock:{},prix:Object.fromEntries(Object.entries(PRODUITS).map(([k,v])=>[k,v.r])),caisse:0,ventes:0,acc:{}});sauver();rebatirEtal();majHud();etape(3);pan='etal';dessinerPanneau()},'ecop-go'))}}
      else p.append(btn(`Gérer ton étal « ${e.nom} »`,()=>{pan='etal';dessinerPanneau()},'ecop-go'));return}
    if(pan==='etal'){const e=etal();head(`Ton étal « ${e.nom} »`,'Achète du stock chez le grossiste, fixe tes prix. Un prix juste attire les clients et te donne du Bien ; trop cher, ils partent.');
      for(const id in PRODUITS){const P=PRODUITS[id],st=e.stock[id]||0,pr=e.prix[id],ratio=pr/P.r,av=ratio<=1.15?['Prix juste','ok']:ratio<=1.45?['Un peu cher','moy']:['Trop cher','ko'];
        p.append(el('div',{className:'ecop-l etal'},el('span',{textContent:`${P.nom} · stock ${st}`}),el('small',{className:av[1],textContent:`${kmf(pr)} · ${av[0]}`}),btn('−25',()=>{e.prix[id]=Math.max(PIECE,pr-PIECE);sauver();dessinerPanneau()}),btn('+25',()=>{e.prix[id]=pr+PIECE;sauver();dessinerPanneau()}),btn(`+10 (${kmf(P.a*10)})`,()=>{if(E.argent<P.a*10){toast('Pas assez d’argent',`Il faut ${kmf(P.a*10)}.`);return}E.argent-=P.a*10;e.stock[id]=st+10;sauver();majHud();dessinerPanneau()})))}
      p.append(el('p',{className:'ecop-s',textContent:`Ventes : ${e.ventes} · Dans la caisse : ${kmf(e.caisse)}`}));if(e.caisse>0)p.append(btn(`Encaisser ${kmf(e.caisse)}`,()=>{E.argent+=e.caisse;E.stats.gagne+=e.caisse;e.caisse=0;sauver();majHud();dessinerPanneau()},'ecop-go'));
      p.append(btn('Retour au marché',()=>{pan='marche';dessinerPanneau()}))}}
  // ----- étal visible dans la ville
  let etalMesh=null;function rebatirEtal(){if(etalMesh){scene.remove(etalMesh);etalMesh=null}const e=etal();if(!e||!volo||!volo.pose)return;const[X,Z,h]=volo.pose;let px=X+Math.cos(h)*3.4,pz=Z-Math.sin(h)*3.4;if(occAt(px,pz)&1){px=X-Math.cos(h)*3.4;pz=Z+Math.sin(h)*3.4}
    const K=new Kit;K.add(new THREE.BoxGeometry(2.4,.08,1.1),'#8a6a48',T(0,.8,0));for(const x of[-1.1,1.1])for(const z of[-.45,.45])K.add(new THREE.BoxGeometry(.07,.8,.07),'#6b5036',T(x,.4,z));for(const x of[-1.2,1.2])K.add(new THREE.CylinderGeometry(.03,.03,2.4,5),'#77706a',T(x,1.2,-.5));K.add(new THREE.BoxGeometry(2.8,.05,1.9),'#1f7a4d',T(0,2.4,0,.2));
    const fr=['#e3a22c','#f0cf3a','#6e5232','#c7a46a','#e06a3a'];for(let i=0;i<12;i++)K.add(new THREE.IcosahedronGeometry(.12,0),fr[i%5],T(-.9+(i%6)*.36,.92,-.2+(i/6|0)*.36));
    const g=new THREE.Group(),m=new THREE.Mesh(K.geo(),mats.solid);m.castShadow=true;g.add(m);
    const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#f3c659';x.fillRect(0,0,512,96);x.fillStyle='#1c2a30';x.font='800 46px Figtree,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e.nom,256,50,480);
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.45),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));sg.position.set(0,2.05,.56);g.add(sg);
    g.position.set(px,ground(px,pz),pz);g.rotation.y=h+Math.PI;scene.add(g);etalMesh=g;e.x=px;e.z=pz}
  rebatirEtal();
  // ----- clavier : E pour agir ; un panneau ouvert bloque le vélo et la carte
  document.addEventListener('keydown',ev=>{if(document.querySelector('#priere:not([hidden]),#lieu:not([hidden])'))return;
    if(bloque){if(ev.code==='Escape'){fermer();ev.preventDefault()}ev.stopPropagation();return}
    if(ev.code==='KeyE'&&!ev.repeat&&S.mode==='ride'){ev.preventDefault();ev.stopPropagation();agir()}},true);
  act.onclick=()=>agir();
  function agir(){if(!near)return;if(near.k==='item')ramasser(near.it);else if(near.k==='rendre')rendre(near.i);else if(near.k==='plus')near.faire();else ouvrir(near.k)}
  // ----- boucle : ne tourne que quand le jeu tourne (pas pendant la prière)
  function update(dt,t){if(S.mode!=='ride'){act.hidden=true;return}
    tsp-=dt;if(tsp<=0){tsp=.4;for(let i=items.length-1;i>=0;i--)if(Math.hypot(items[i].x-S.x,items[i].z-S.z)>240)items.splice(i,1);for(let k=0;k<3&&items.length<34;k++)poser(items.length<12)}
    dessinerObjets(t);
    // ventes de l'étal
    const e=etal();if(e)for(const id in PRODUITS){const st=e.stock[id]||0;if(!st)continue;const ratio=e.prix[id]/PRODUITS[id].r,f=ratio<=1?1+(1-ratio)*1.5:Math.exp(-3.4*(ratio-1));e.acc[id]=(e.acc[id]||0)+dt/60*1.3*f;
      while(e.acc[id]>=1&&e.stock[id]>0){e.acc[id]-=1;e.stock[id]--;e.caisse+=e.prix[id];e.ventes++;if(ratio<=1.15){E.bienFrac+=.2;if(E.bienFrac>=1){E.bienFrac-=1;E.bien++;majHud()}}sauver()}
      if(ratio>1.6&&Math.random()<dt/90)toast('Les clients repartent',`Ton prix est trop élevé pour : ${PRODUITS[id].nom.toLowerCase()}.`)}
    // la première bulle d'étape n'arrive qu'après deux minutes de balade, et une seule fois
    joue+=dt;if(!E.guide&&!E.guideOff&&joue>120&&joue-dt<=120){bulle=8;majGuide()}if(bulle>0&&bulle<1e8&&(bulle-=dt)<=0)majGuide();
    // que peut faire le joueur ici ?
    const v=Math.abs(S.v);near=null;let txt='';
    let bi=null,bd=2.7;for(const it of items){const d=Math.hypot(it.x-S.x,it.z-S.z);if(d<bd){bd=d;bi=it}}
    const plus=garage&&garage.action(v);
    if(plus){txt=plus.txt;if(plus.faire)near={k:'plus',faire:plus.faire}}
    else if(bi){if(v>2.8)txt=`Ralentis pour ramasser : ${OBJETS[bi.t].nom.toLowerCase()}`;else{near={k:'item',it:bi};txt=`Ramasser : ${OBJETS[bi.t].nom.toLowerCase()}`}}
    else{const i=E.panier.findIndex(it=>it.owner&&Math.hypot(it.owner.x-S.x,it.owner.z-S.z)<45);
      if(i>=0){const it=E.panier[i];if(v<2.8){near={k:'rendre',i};txt=`Rendre le ${OBJETS[it.t].nom.toLowerCase()} à ${it.owner.nom}`}else txt=`Ralentis : ${it.owner.nom} est par ici`}
      else if(volo&&Math.hypot(volo.x-S.x,volo.z-S.z)<120){etape(1);if(v<2.8){near={k:'marche'};txt=nomVolo+' : vendre'}else txt='Ralentis pour entrer au marché'}}
    act.hidden=!txt;if(txt){act.textContent=txt+(near?' (E)':'');act.classList.toggle('off',!near)}
    tAuto+=dt;if(tAuto>5){tAuto=0;ecrire()}}
  addEventListener('pagehide',()=>{aSauver=true;ecrire()});document.addEventListener('visibilitychange',()=>{if(document.hidden){aSauver=true;ecrire()}});
  majHud();
  // repères pour la carte
  const marques=()=>{const m=[];for(const it of E.panier)if(it.owner)m.push({x:it.owner.x,z:it.owner.z,n:`${it.owner.nom} (${OBJETS[it.t].nom.toLowerCase()})`,c:'#f3c659'});const e=etal();if(e&&e.x!==undefined)m.push({x:e.x,z:e.z,n:`Ton étal « ${e.nom} »`,c:'#1f7a4d'});return garage?[...m,...garage.marques()]:m};
  // pour le garage et les courses
  const api={etat:()=>E,kmf,sauver,majHud,etape,gagner(n){n=a25(n);E.argent+=n;E.stats.gagne+=n;sauver();majHud()},bien(n){E.bien+=n;sauver();majHud()},payer(n){if(E.argent<n)return false;E.argent-=n;sauver();majHud();return true},page(titre,f){ouvrir({titre,f})},brancher(x){garage=x;majHud()}};
  return{...api,update,bloque:()=>bloque,marques,fermer,items,agir,ouvrir}}

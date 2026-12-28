// Progression : vélo, puis moto, puis voiture. Un permis à passer, un prix à payer, et du travail pour y arriver.
// Travail : livraisons à vélo ou à moto, courses de taxi en voiture. Payé à la distance, en francs comoriens (jamais d'argent réel).
import * as THREE from 'three';
import {W,ground,occAt,clamp} from './util.js';
import {nearRoad,roads,nodes,key,at,mats} from './city.js';
import {T,Kit,libreMur,obstacle} from './life.js';
import {a25} from './economie.js';
import {VEH} from './conduite.js';
import {motoExt,auto} from './vehicules.js';
export const CATALOGUE={
  moto:{prix:22500,bien:60,permis:'moto',avant:'velo',txt:'Deux fois plus rapide que le vélo. Des livraisons plus longues et mieux payées.',sac:20},
  puce:{prix:125000,bien:150,permis:'auto',avant:'moto',txt:'Une petite voiture ronde. Elle ouvre les courses de taxi.',sac:40},
  ravi:{prix:225000,bien:250,permis:'auto',avant:'puce',txt:'Un petit 4x4 qui passe bien sur les pistes.',sac:40}};
export const PERMIS={moto:{nom:'Permis moto',prix:2500,veh:'moto',n:7},auto:{nom:'Permis voiture',prix:5000,veh:'puce',n:9}};
const CLIENTS=['Fatima','Said','Mariama','Ali','Zaharia','Nassur','Echata','Ibrahim','Rachida','Moussa','Halima','Abdou','Faouzia','Hamada'];
const COLIS=['des médicaments','un sac de riz','des cahiers d’école','du poisson frais','un gâteau de fête','des tissus','des mangues','une pièce de moto','un repas chaud','du pain'];
export function initGarage({scene,S,eco,places,toast,conduite,son,keys,secours}){let deb=0;
  const E=()=>eco.etat(),r=Math.random,volo=places.find(p=>/Volo/.test(p.n)),kmf=eco.kmf;let g=null,job=null,offre=0,essai=null;
  // ---------- le garage : un hangar ouvert au bord d'une rue, pas loin du marché
  {let best=null,bs=1e9;for(const R of roads){if(R.c>1||R.len<20)continue;for(let s=8;s<R.len-8;s+=9){const o=at(R,s),d=Math.hypot(o.x-volo.x,o.z-volo.z);if(d<150||d>520)continue;for(const sd of[1,-1]){const nx=o.dz*sd,nz=-o.dx*sd,D=R.w/2+5.2,x=o.x+nx*D,z=o.z+nz*D;const sc=Math.abs(d-210)+Math.abs(ground(x,z)-ground(o.x,o.z))*40;if(sc>=bs)continue;let ok=true;for(const u of[-5,-2.5,0,2.5,5])for(const v of[-3.2,0,3.2])if(!libreMur(x+o.dx*u+nx*v,z+o.dz*u+nz*v,.7)||occAt(x+o.dx*u+nx*v,z+o.dz*u+nz*v)&1)ok=false;const q=nearRoad(x,z,5,3);if(q)ok=false;if(ok){bs=sc;best={x,z,a:Math.atan2(-nx,-nz),px:o.x+nx*(R.w/2-1.2),pz:o.z+nz*(R.w/2-1.2),pa:Math.atan2(o.dx,o.dz)}}}}}
    g=best;if(g){const y=Math.max(ground(g.x,g.z),ground(g.px,g.pz)-.2),K=new Kit,B=(a,b,c,col,m)=>K.add(new THREE.BoxGeometry(a,b,c),col,m);
      B(10.4,.5,6.4,'#a8a196',T(0,-.17,0));for(const x of[-5,5])for(const z of[-2.9,2.9])B(.16,3.2,.16,'#5b6166',T(x,1.6,z));B(10.2,2.7,.12,'#c9b48f',T(0,1.4,-2.95));B(10.8,.07,6.8,'#8c9396',T(0,3.3,0,.07));for(let i=-9;i<=9;i++)B(.05,.05,6.8,'#787f83',T(i*.58,3.35,0,.07));
      B(2.4,.9,.6,'#7a5a3a',T(-3.4,.5,-2.3));for(let i=0;i<4;i++)K.add(new THREE.TorusGeometry(.26,.09,7,16),'#1c1c1d',T(4.4,.18+i*.18,-2.2,Math.PI/2));B(.5,.7,.4,'#b3221d',T(-1.6,.4,-2.4));
      const grp=new THREE.Group(),m=new THREE.Mesh(K.geo(),mats.solid);m.castShadow=m.receiveShadow=true;grp.add(m);const mo=motoExt(mats.solid,false);mo.position.set(-1.4,.1,.6);mo.rotation.y=.5;grp.add(mo);
      const au=new THREE.InstancedMesh(auto('puce'),mats.solid,1);au.setMatrixAt(0,T(2.3,.09,.2,0,-.25,0));au.setColorAt(0,new THREE.Color('#d8712a'));au.castShadow=au.receiveShadow=true;au.frustumCulled=false;grp.add(au);
      const c=document.createElement('canvas');c.width=1024;c.height=160;const x=c.getContext('2d');x.fillStyle='#1f5a7a';x.fillRect(0,0,1024,160);x.fillStyle='#fbf7ec';x.font='800 92px Figtree,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GARAGE · PERMIS',512,84);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;const sg=new THREE.Mesh(new THREE.PlaneGeometry(6.4,1),new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide}));sg.position.set(0,3.75,3.35);grp.add(sg);
      grp.position.set(g.x,y,g.z);grp.rotation.y=g.a;scene.add(grp);obstacle({x:g.x,z:g.z,a:g.a,hx:5.2,hz:3.1});g.pose=[g.px,g.pz,g.pa]}}
  // ---------- repère : un anneau et une colonne de lumière à l'endroit où aller
  const rep=new THREE.Group(),mr=new THREE.MeshBasicMaterial({color:'#f3c659',transparent:true,opacity:.85,depthWrite:false}),mc=new THREE.MeshBasicMaterial({color:'#f3c659',transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
  const ann=new THREE.Mesh(new THREE.RingGeometry(2.3,2.8,40).rotateX(-Math.PI/2),mr),col=new THREE.Mesh(new THREE.CylinderGeometry(2.5,2.5,1,28,1,true),mc);{const P=col.geometry.attributes.position,C=new Float32Array(P.count*3);for(let i=0;i<P.count;i++)C.fill(P.getY(i)>0?0:1,i*3,i*3+3);col.geometry.setAttribute('color',new THREE.BufferAttribute(C,3));mc.vertexColors=true}rep.add(ann,col);rep.visible=false;scene.add(rep);
  const surRue=(x,z)=>{const q=nearRoad(x,z,60,2);return q?{x:q.x,z:q.z,rue:q.s.n||''}:null};
  const quartier=(x,z)=>{let n='',b=900;for(const p of W.pois)if(p[0]==='q'&&p[1]!=='Moroni'){const d=Math.hypot(p[2]-x,p[3]-z);if(d<b){b=d;n=p[1]}}return n||'Moroni'};
  function point(dmin,dmax,ox=S.x,oz=S.z){for(let k=0;k<60;k++){const a=r()*6.283,d=dmin+r()*(dmax-dmin),x=ox+Math.cos(a)*d,z=oz+Math.sin(a)*d;if(x<W.x0+90||x>W.x1-90||z<W.z0+90||z>W.z1-90)continue;const q=nearRoad(x,z,70,1);if(!q||Math.hypot(q.x-ox,q.z-oz)<dmin*.8||ground(q.x,q.z)<.8)continue;return{x:q.x,z:q.z,rue:q.s.n||'',q:quartier(q.x,q.z)}}return null}
  const ou=p=>p.rue&&p.q?`${p.rue}, ${p.q}`:p.rue||p.q;
  // ---------- livraisons et taxi
  const TAR={velo:[300,850,125,.42,3.6],moto:[700,2300,200,.42,7.5],auto:[900,3200,300,.5,8]};
  function nouvelle(){const t=VEH[S.veh].type,[a,b,base,km,vit]=TAR[t],taxi=t==='auto',nom=CLIENTS[r()*CLIENTS.length|0];const dep=taxi?point(60,240):null,o=dep||S,arr=point(a,b,o.x,o.z);if(!arr||taxi&&!dep){toast('Pas de course ici','Essaie un peu plus près du centre-ville.');return}
    const d=Math.hypot(arr.x-o.x,arr.z-o.z);job={taxi,nom,quoi:COLIS[r()*COLIS.length|0],dep,arr,phase:taxi?0:1,paie:Math.max(150,a25(base+d*km)),temps:25+d*1.35/vit,t:0,chocs:S.chocs,veh:S.veh};offre=0;
    if(taxi)toast(`Course de taxi : ${kmf(job.paie)}`,`${nom} t’attend : ${ou(dep)}. Suis le repère doré.`);else toast(`Livraison : ${kmf(job.paie)}`,`Porte ${job.quoi} à ${nom}, ${ou(arr)}. Suis le repère doré.`)}
  function finir(){const j=job,n=S.chocs-j.chocs,vite=j.t<j.temps;let p=j.paie,m='';if(vite){p+=j.paie*.2;m='À l’heure : +20 %. '}if(n>0){p-=j.paie*Math.min(.5,n*.1);m+=n>1?`${n} chocs : ça enlève un peu. `:'Un choc : ça enlève un peu. '}p=a25(p);eco.gagner(p);if(vite&&!n)eco.bien(1);E().courses=(E().courses||0)+1;eco.sauver();job=null;offre=14;eco.etape(4);toast(`+${p.toLocaleString('fr-FR')} KMF`,`${m}${j.nom} te remercie.${vite&&!n?' +1 Bien.':''}`)}
  // ---------- permis : suivre un parcours, sans foncer dans tout
  function parcours(n){const L=[];const q=nearRoad(S.x,S.z,60,1);if(!q)return L;let R=q.s.r,s=R.cum[q.s.i]+Math.hypot(q.x-q.s.ax,q.z-q.s.az),o=at(R,s),dir=Math.sin(S.a)*o.dx+Math.cos(S.a)*o.dz>=0?1:-1,d=0,vus=new Set([R]);for(let k=0;k<4000&&L.length<n;k++){s+=dir*4;d+=4;if(s<=0||s>=R.len){const e=s<=0?0:R.p.length/2-1,N=(nodes.get(key(R.p[e*2],R.p[e*2+1]))||[]).filter(([Q])=>Q!==R&&Q.c<=1&&Q.len>12);if(!N.length){dir*=-1;s=clamp(s,.1,R.len-.1);continue}const F=N.filter(([Q])=>!vus.has(Q)),[Q,i]=(F.length?F:N)[r()*(F.length||N.length)|0];vus.add(Q);R=Q;s=clamp(R.cum[i],.1,R.len-.1);dir=i===0?1:i===R.p.length/2-1?-1:r()<.5?1:-1}
      if(d>=95){d=0;o=at(R,clamp(s,0,R.len));if(ground(o.x,o.z)>.7&&o.x>W.x0+60&&o.x<W.x1-60&&o.z>W.z0+60&&o.z<W.z1-60)L.push({x:o.x,z:o.z})}}return L}
  function examen(id){const P=PERMIS[id];if(!eco.payer(P.prix))return;eco.fermer();const avant=S.veh;conduite.changer(P.veh);essai={id,P,avant,L:[],i:0,t:0,chocs:S.chocs};essai.L=parcours(P.n);job=null;if(essai.L.length<3){eco.gagner(P.prix);annulerExamen('Le parcours est bloqué ici','On te rend ton argent.');return}toast(P.nom,`Passe les ${essai.L.length} repères dorés. 3 chocs au plus, et tiens ta droite.`)}
  function annulerExamen(a,b){conduite.changer(essai.avant);essai=null;toast(a,b)}
  // ---------- la page du garage
  function page(){eco.page('Garage',(p,{el,btn,refaire})=>{const e=E();p.append(el('p',{textContent:`Tu as ${kmf(e.argent)} et ${e.bien} de Bien. Ici, tout se paie d’un coup : pas de crédit.`}));
      for(const id in PERMIS){const P=PERMIS[id],ok=e.permis[id],avant=id==='auto'&&!e.vehicules.includes('moto');p.append(el('div',{className:'ecop-l'},el('span',{textContent:P.nom}),ok?el('small',{className:'ok',textContent:'Obtenu'}):el('small',{textContent:avant?'Il faut d’abord avoir une moto':kmf(P.prix)}),...(ok||avant?[]:[btn('Passer l’examen',()=>{if(e.argent<P.prix){toast('Pas assez d’argent',`L’examen coûte ${kmf(P.prix)}.`);return}examen(id)},e.argent>=P.prix?'ecop-go':'')])))}
      for(const id in CATALOGUE){const C=CATALOGUE[id],a=e.vehicules.includes(id);const m=[];if(!e.vehicules.includes(C.avant))m.push(`d’abord : ${VEH[C.avant].nom.toLowerCase()}`);if(!e.permis[C.permis])m.push(PERMIS[C.permis].nom.toLowerCase());if(e.argent<C.prix)m.push(`encore ${kmf(C.prix-e.argent)}`);if(e.bien<C.bien)m.push(`encore ${C.bien-e.bien} de Bien`);
        p.append(el('h3',{textContent:VEH[id].nom}),el('p',{className:'ecop-s',textContent:C.txt}));if(a)p.append(el('div',{className:'ecop-l'},el('span',{textContent:'À toi'}),S.veh===id?el('small',{className:'ok',textContent:'Tu l’utilises'}):btn('Prendre',()=>{prendre(id);eco.fermer()},'ecop-go')));
        else p.append(el('div',{className:'ecop-l'},el('span',{textContent:`${kmf(C.prix)} et ${C.bien} de Bien`}),m.length?el('small',{className:'moy',textContent:'Il te manque : '+m.join(', ')}):btn(`Acheter`,()=>{if(!eco.payer(C.prix))return;e.vehicules.push(id);eco.sauver();prendre(id);eco.fermer();eco.etape(id==='moto'?5:id==='puce'?6:99);toast(`${VEH[id].nom} : à toi !`,id==='moto'?'Roule prudemment, casque sur la tête.':'Tu peux faire le taxi : bouton « Courses ».')},'ecop-go')))}})}
  // choisir parmi ses véhicules, et prendre du travail
  function courses(){eco.page('Travail et véhicules',(p,{el,btn})=>{const e=E(),t=VEH[S.veh].type;
      if(essai)p.append(el('p',{textContent:'Examen en cours.'}),btn('Abandonner l’examen',()=>{annulerExamen('Examen arrêté','Tu pourras le repasser au garage.');eco.fermer()}));
      else{if(job)p.append(el('p',{textContent:job.taxi?`Course en cours pour ${job.nom} : ${kmf(job.paie)}.`:`Livraison en cours pour ${job.nom} : ${kmf(job.paie)}.`}),btn('Annuler',()=>{job=null;eco.fermer()}));
        else p.append(el('p',{textContent:t==='auto'?'Va chercher un client, puis dépose-le. Conduis doucement : les chocs font baisser le prix.':'Porte un colis à quelqu’un. Plus c’est loin, mieux c’est payé.'}),btn(t==='auto'?'Prendre une course de taxi':'Prendre une livraison',()=>{eco.fermer();nouvelle()},'ecop-go'));
        p.append(el('h3',{textContent:'Tes véhicules'}));for(const v of e.vehicules)p.append(el('div',{className:'ecop-l'},el('span',{textContent:VEH[v].nom}),S.veh===v?el('small',{className:'ok',textContent:'Tu l’utilises'}):btn('Prendre',()=>{if(Math.abs(S.v)>1){toast('Arrête-toi d’abord','');return}prendre(v);eco.fermer()})));
        if(e.vehicules.length<4)p.append(el('p',{className:'ecop-s',textContent:'Pour une moto ou une voiture : le garage, près du marché Volo-Volo (voir la carte).'}))}})}
  function prendre(v){if(job)job=null;conduite.changer(v);E().veh=v;eco.sauver();eco.majHud()}
  // au chargement : retrouver son véhicule
  {const e=E();if(!e.vehicules.includes(e.veh))e.veh='velo';if(e.veh!=='velo')conduite.changer(e.veh)}
  const cible=()=>essai?essai.L[essai.i]:job?(job.phase?job.arr:job.dep):null;
  // ce que le joueur peut faire ici (bouton d'action)
  function action(v){if(S.coince>2.2||deb>0)return{txt:'Se remettre sur la rue',faire(){deb=0;S.coince=0;secours()}};if(essai)return null;if(job){const c=cible(),d=Math.hypot(c.x-S.x,c.z-S.z);if(d<8)return v<2.6?{txt:job.taxi?(job.phase?`Déposer ${job.nom}`:`Faire monter ${job.nom}`):`Donner le colis à ${job.nom}`,faire(){if(!job.phase){job.phase=1;job.t=0;job.chocs=S.chocs;toast(`${job.nom} est monté(e)`.replace('monté(e)','à bord'),`Destination : ${ou(job.arr)}.`)}else finir()}}:{txt:'Ralentis, c’est ici'};return null}
    if(g&&Math.hypot(g.px-S.x,g.pz-S.z)<9)return v<2.6?{txt:'Entrer au garage',faire:page}:{txt:'Ralentis pour le garage'};
    if(offre>0&&v<2.6)return{txt:VEH[S.veh].type==='auto'?'Prendre une autre course':'Prendre une autre livraison',faire:nouvelle};return null}
  const tx=document.querySelector('#mission');
  function update(dt,t){if(S.coince>2.2)deb=4;else if(deb>0){deb-=dt;if(Math.abs(S.v)>2)deb=0}if(offre>0)offre-=dt;const c=cible();rep.visible=!!c&&S.mode==='ride';if(!c){tx.hidden=true;return}
    const y=ground(c.x,c.z),d=Math.hypot(c.x-S.x,c.z-S.z);rep.position.set(c.x,y+.3,c.z);ann.scale.setScalar(1+Math.sin(t*3)*.06);const h=clamp(d*.12,4,60);col.scale.set(1,h,1);col.position.y=h/2;mc.opacity=clamp(d/40,.12,.34);
    if(essai){essai.t+=dt;const n=S.chocs-essai.chocs;tx.hidden=false;tx.textContent=`${essai.P.nom} : ${essai.i}/${essai.L.length} · ${n} choc${n>1?'s':''} sur 3`;if(n>3){const q=essai.P;annulerExamen('Examen raté','Trop de chocs. Entraîne-toi à freiner avant les virages, puis reviens.');return}
      if(d<6.5){essai.i++;if(son)son.sonnette();if(essai.i>=essai.L.length){const id=essai.id;E().permis[id]=true;eco.bien(3);eco.sauver();annulerExamen(PERMIS[id].nom+' obtenu !','+3 Bien. Retourne au garage quand tu as l’argent.')}}return}
    if(job){job.t+=dt;if(job.veh!==S.veh){job=null;return}const reste=Math.max(0,Math.round(job.temps-job.t));tx.hidden=false;tx.textContent=(job.taxi?(job.phase?`Dépose ${job.nom}`:`Va chercher ${job.nom}`):`Colis : ${job.nom}`)+` · ${d>950?(d/1000).toFixed(1).replace('.',',')+' km':Math.round(d/10)*10+' m'}`+(job.phase?` · ${reste?`prime ${reste} s`:'sans prime'}`:'')}}
  const marques=()=>{const m=[];if(g)m.push({x:g.x,z:g.z,n:'Garage',c:'#2f7fb5'});const c=cible();if(c)m.push({x:c.x,z:c.z,n:essai?'Examen':job.phase?'Arrivée':job.nom,c:'#f3c659'});return m};
  return{update,action,marques,cible,courses,page,lieu:g,nouvelle,examen,get job(){return job},get essai(){return essai},sac:()=>S.veh==='velo'?12:CATALOGUE[S.veh].sac}}

// Voyager d'une region a l'autre : en roulant jusqu'au bout de la route, ou en minibus depuis une gare.
import {W,ground} from './util.js';
import {nearRoad} from './city.js';
import {LISTE,REG,ID,MORONI,voisine,partir} from './regions.js';
import {a25} from './economie.js';
export const PORT=[-366,163]; // devant la jetee du port de Moroni
export const tarif=(a,b)=>Math.max(250,a25(Math.hypot((a.ox||0)-(b.ox||0),(a.oz||0)-(b.oz||0))*.025));
export function initVoyage({S,eco,garage,toast,lieux}){
  const gares=MORONI?(lieux.gare?[{n:'Gare du Nord',x:lieux.gare.x,z:lieux.gare.z,r:42}]:[]):(REG.arrets||[]).map(a=>({r:14,...a}));
  const ILES={ngazidja:'Ngazidja',ndzuwani:'Ndzuwani',mwali:'Mwali'},port=MORONI?PORT:REG.port;
  // une seule region d'arrivee par ile : la premiere de la liste qui a un port
  const iles=()=>Object.keys(ILES).filter(i=>i!==REG.ile).map(i=>LISTE.find(l=>l.ile===i&&(l.port||l.id==='moroni'))).filter(Boolean);
  function traversee(){eco.page('Le bateau des îles',(p,{el,btn})=>{const e=eco.etat(),c=2500;p.append(el('p',{textContent:`Tu as ${eco.kmf(e.argent)}. ${REG.ile==='ngazidja'?`La traversée coûte ${eco.kmf(c)}, ton véhicule compris. Pour revenir, c’est gratuit.`:'D’ici, la traversée est gratuite, ton véhicule compris.'}`}));
    for(const l of iles()){const q=REG.ile==='ngazidja'?c:0;p.append(el('div',{className:'ecop-l'},el('span',{textContent:`${ILES[l.ile]} (${l.nom})`}),el('small',{textContent:q?eco.kmf(q):'Gratuit'}),btn('Embarquer',()=>{if(q&&!eco.payer(q)){toast('Pas assez d’argent',`La traversée coûte ${eco.kmf(q)}.`);return}eco.fermer();partir(l.id,{veh:S.veh,port:1})},e.argent>=q?'ecop-go':'')))}})}
  const autres=()=>LISTE.filter(l=>l.id!==ID&&l.ile===REG.ile).sort((a,b)=>tarif(REG,a)-tarif(REG,b)||Math.hypot(a.ox-REG.ox,a.oz-REG.oz)-Math.hypot(b.ox-REG.ox,b.oz-REG.oz));
  const occupe=()=>garage.essai||garage.job||garage.jeux&&garage.jeux.jeu;
  function page(){eco.page('Les minibus',(p,{el,btn})=>{const e=eco.etat();p.append(el('p',{textContent:`Tu as ${eco.kmf(e.argent)}. Le minibus t’emmène avec ton véhicule sur le toit ou derrière.`}));
    for(const l of autres()){const c=tarif(REG,l);p.append(el('div',{className:'ecop-l'},el('span',{textContent:l.nom}),el('small',{textContent:eco.kmf(c)}),btn('Partir',()=>{if(!eco.payer(c)){toast('Pas assez d’argent',`Le trajet coûte ${eco.kmf(c)}. Tu peux aussi y aller par la route, c’est gratuit.`);return}eco.fermer();partir(l.id,{veh:S.veh})},e.argent>=c?'ecop-go':'')))}})}
  // la suite de la route, au bord de la carte
  function bout(){const B=60,x=S.x,z=S.z,d=[x-W.x0,W.x1-x,z-W.z0,W.z1-z],m=Math.min(...d);if(m>B)return null;const i=d.indexOf(m),X=x+(i===0?-140:i===1?140:0),Z=z+(i===2?-140:i===3?140:0);return voisine(X,Z,20)&&{l:voisine(X,Z,20),X,Z}}
  return{page,traversee,gares,
    action(v){if(!LISTE.length||occupe())return null;const b=bout();if(b)return v<3?{txt:`Continuer vers ${b.l.nom}`,faire(){partir(b.l.id,{x:b.X+REG.ox,z:b.Z+REG.oz,a:S.a,veh:S.veh})}}:{txt:`Ralentis : ici commence ${b.l.nom}`};
      if(autres().length)for(const g of gares)if(Math.hypot(g.x-S.x,g.z-S.z)<g.r)return v<2.6?{txt:'Prendre un minibus',faire:page}:null;
      if(port&&iles().length&&Math.hypot(port[0]-S.x,port[1]-S.z)<10)return v<2.6?{txt:'Prendre le bateau des îles',faire:traversee}:null;return null},
    marques:()=>[...(port&&iles().length?[{x:port[0],z:port[1],n:'Bateau des îles',c:'#1f8fa3'}]:[]),...(MORONI||!LISTE.length?[]:gares.map(g=>({x:g.x,z:g.z,n:g.n||'Minibus',c:'#2f7fb5'})))]}}

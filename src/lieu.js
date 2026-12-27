// Ecran « Où es-tu ? » : ville ou position de l'appareil, méthode de calcul, réglage en minutes.
// La géolocalisation n'est demandée que si le joueur touche le bouton ; la position reste sur l'appareil.
import {LIEUX,METHODES,NOMS,lieu,choisirVille,choisirPosition,reglerMethode,reglerMinutes,prochaine,heure,nomHeure} from './priere.js';
const $=s=>document.querySelector(s);
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
let onClose=null;
export function ouvrirLieu(done){onClose=done||null;dessiner();$('#lieu').hidden=false}
export const premierLancement=()=>!lieu().choisi;
function fermer(){$('#lieu').hidden=true;if(onClose)onClose()}
function dessiner(){const box=$('#lieu');box.innerHTML='';const c=lieu(),p=el('div',{className:'lieu-in'});
  p.append(el('h2',{textContent:'Où es-tu ?'}),el('p',{textContent:'Le jeu fait une pause pendant chaque prière, à l’heure de ton lieu. Une bande jaune te prévient 10 minutes avant.'}));
  const msg=el('p',{className:'lieu-msg'});
  const geo=el('button',{className:'lieu-geo',textContent:'Utiliser ma position'});
  geo.onclick=()=>{if(!navigator.geolocation){msg.textContent='Ton appareil ne donne pas sa position. Choisis une ville.';return}
    msg.textContent='Recherche de ta position…';navigator.geolocation.getCurrentPosition(q=>{choisirPosition(q.coords.latitude,q.coords.longitude);dessiner()},()=>{msg.textContent='Position refusée ou introuvable. Choisis une ville dans la liste.'},{timeout:12000,maximumAge:36e5})};
  p.append(geo,el('small',{textContent:'Ta position reste sur ton appareil. Elle n’est envoyée nulle part.'}),msg);
  const g=el('div',{className:'lieu-villes'});for(const v of LIEUX){const b=el('button',{textContent:v.nom});if(c.choisi&&c.id===v.id)b.className='on';b.onclick=()=>{choisirVille(v.id);dessiner()};g.append(b)}p.append(g);
  if(c.choisi){
    const pr=prochaine();p.append(el('p',{className:'lieu-etat',textContent:`Lieu : ${c.geo?'ta position':c.nom}. Prochaine prière : ${pr.nom} à ${heure(pr.debut)} (${nomHeure()}).`}));
    // reglages fins
    const d=el('details');d.append(el('summary',{textContent:'Régler les horaires sur ta mosquée'}),el('p',{textContent:'Les horaires changent un peu selon les mosquées. Choisis la méthode, puis avance ou recule chaque prière de quelques minutes.'}));
    const ms=el('div',{className:'lieu-meth'});for(const k in METHODES){const b=el('button',{textContent:METHODES[k].nom,title:METHODES[k].info});if(c.methode===k)b.className='on';b.onclick=()=>{reglerMethode(k);dessiner();$('#lieu details').open=true};ms.append(b,)}d.append(ms,el('small',{textContent:'18°/17° : Comores. 12°/12° : beaucoup de mosquées de France.'}));
    const t=el('div',{className:'lieu-adj'});for(const n in NOMS){const v=c.adj[n]||0,mk=(s,dd)=>{const b=el('button',{textContent:s,ariaLabel:`${s==='−'?'Reculer':'Avancer'} ${NOMS[n]} d’une minute`});b.onclick=()=>{reglerMinutes(n,dd);dessiner();$('#lieu details').open=true};return b};
      t.append(el('span',{textContent:NOMS[n]}),mk('−',-1),el('b',{textContent:(v>0?'+':'')+v+' min'}),mk('+',1))}d.append(t);p.append(d);
    p.append(el('button',{className:'lieu-ok',textContent:'C’est bon',onclick:fermer}))}
  box.append(p)}

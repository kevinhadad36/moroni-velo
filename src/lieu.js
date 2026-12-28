// Ecran « Où es-tu ? » : une seule touche suffit (une ville proposée, ou la position de l'appareil). Les réglages fins viennent après.
// La géolocalisation n'est demandée que si le joueur touche le bouton ; la position reste sur l'appareil.
import {LIEUX,METHODES,NOMS,lieu,choisirVille,choisirPosition,reglerMethode,reglerMinutes,prochaine,heure,nomHeure,chercher,proposer} from './priere.js';
const $=s=>document.querySelector(s);
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
let onClose=null,premier=false;
export function ouvrirLieu(done){onClose=done||null;premier=!lieu().choisi;dessiner();$('#lieu').hidden=false}
export const premierLancement=()=>!lieu().choisi;
function fermer(){$('#lieu').hidden=true;if(onClose)onClose()}
const suite=()=>{const c=lieu(),pr=prochaine();return`${c.geo?'Ta position':c.nom} · prochaine prière : ${pr.nom} à ${heure(pr.debut)}`};
function dessiner(){const box=$('#lieu');box.innerHTML='';const c=lieu(),p=el('div',{className:'lieu-in'});
  p.append(el('h2',{textContent:premier?'Tu joues d’où ?':'Heures de prière'}),el('p',{textContent:premier?'Touche ta ville. Le jeu fera une pause aux heures de prière de chez toi.':'Le jeu fait une pause pendant chaque prière, à l’heure de ton lieu. Une bande jaune te prévient 10 minutes avant.'}));
  // choisir = c'est fini : au premier lancement, l'ecran se ferme tout seul
  const choisi=()=>{if(premier){premier=false;p.innerHTML='';p.append(el('h2',{textContent:'C’est noté'}),el('p',{className:'lieu-etat',textContent:suite()}),el('small',{textContent:'Tu peux changer de ville ou régler les minutes dans la carte (bouton rond en haut à droite).'}),el('button',{className:'lieu-ok',textContent:'Jouer',onclick:()=>{clearTimeout(tm);fermer()}}));const tm=setTimeout(()=>{if(!$('#lieu').hidden&&p.isConnected)fermer()},3500)}else dessiner()};
  const msg=el('p',{className:'lieu-msg'});
  if(!premier)p.append(el('p',{className:'lieu-etat',textContent:suite()+` (${nomHeure()}).`}));
  const g=el('div',{className:'lieu-villes'});const remplir=L=>{g.innerHTML='';for(const v of L){const b=el('button',{textContent:v.nom});if(c.choisi&&c.id===v.id)b.className='on';b.onclick=()=>{choisirVille(v.id);choisi()};g.append(b)}if(!L.length)g.append(el('small',{textContent:'Ville pas trouvée. Prends la plus proche, ou utilise ta position.'}))};
  const base=()=>{const L=proposer();if(c.choisi&&!c.geo&&!L.some(l=>l.id===c.id)){const m=LIEUX.find(l=>l.id===c.id);if(m)L.unshift(m)}remplir(L)};base();
  const q=el('input',{type:'search',className:'lieu-q',placeholder:'Une autre ville…',autocomplete:'off',ariaLabel:'Chercher une ville'});q.oninput=()=>q.value.trim()?remplir(chercher(q.value)):base();q.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const b=g.querySelector('button');if(q.value.trim()&&b)b.click()}};
  const geo=el('button',{className:'lieu-geo',textContent:'Utiliser ma position'});
  geo.onclick=()=>{if(!navigator.geolocation){msg.textContent='Ton appareil ne donne pas sa position. Choisis une ville.';return}
    msg.textContent='Recherche de ta position…';navigator.geolocation.getCurrentPosition(q=>{choisirPosition(q.coords.latitude,q.coords.longitude);choisi()},()=>{msg.textContent='Position refusée ou introuvable. Touche une ville, même juste proche de chez toi.'},{timeout:12000,maximumAge:36e5})};
  p.append(g,q,geo,msg,el('small',{textContent:'Ta position reste sur ton appareil. Elle n’est envoyée nulle part.'}));
  if(!premier){
    const d=el('details');d.append(el('summary',{textContent:'Régler les horaires sur ta mosquée'}),el('p',{textContent:'Les horaires changent un peu selon les mosquées. Choisis la méthode, puis avance ou recule chaque prière de quelques minutes.'}));
    const ms=el('div',{className:'lieu-meth'});for(const k in METHODES){const b=el('button',{textContent:METHODES[k].nom,title:METHODES[k].info});if(c.methode===k)b.className='on';b.onclick=()=>{reglerMethode(k);dessiner();$('#lieu details').open=true};ms.append(b)}d.append(ms,el('small',{textContent:'18°/17° : Comores. 12°/12° : beaucoup de mosquées de France.'}));
    const t=el('div',{className:'lieu-adj'});for(const n in NOMS){const v=c.adj[n]||0,mk=(s,dd)=>{const b=el('button',{textContent:s,ariaLabel:`${s==='−'?'Reculer':'Avancer'} ${NOMS[n]} d’une minute`});b.onclick=()=>{reglerMinutes(n,dd);dessiner();$('#lieu details').open=true};return b};
      t.append(el('span',{textContent:NOMS[n]}),mk('−',-1),el('b',{textContent:(v>0?'+':'')+v+' min'}),mk('+',1))}d.append(t);p.append(d,el('button',{className:'lieu-ok',textContent:'C’est bon',onclick:fermer}))}
  box.append(p)}

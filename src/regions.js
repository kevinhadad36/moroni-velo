// Les regions du jeu. Chaque region a son dossier de donnees et son repere (metres, x = est, z = sud, origine = son bourg principal).
// Changer de region recharge la page : l'ancienne est entierement videe de la memoire, puis on redescend du ciel sur la nouvelle.
//  regions.json : [{id,nom,ile,ox,oz,x0,z0,x1,z1,depart:[x,z,a],marche:[x,z],lieux:[{n,x,z,info,pose}],arrets:[{n,x,z}]}]
//  ox,oz : position de l'origine dans le repere de l'ile ; x0..z1 : etendue, dans le repere de la region
const Q=new URLSearchParams(location.search);
export const ID=(Q.get('region')||'moroni').replace(/[^a-z0-9-]/g,'');
export const MORONI=ID==='moroni',BASE=MORONI?'./':`./r/${ID}/`,CARTE=MORONI?'moroni.json':'carte.json';
export const REG={id:ID,nom:MORONI?'Moroni':ID,ile:'ngazidja',ox:0,oz:0};
export let LISTE=[];
export async function chargerRegions(){try{const r=await fetch('./regions.json');if(r.ok)LISTE=await r.json()}catch{}const m=LISTE.find(l=>l.id===ID);if(m)Object.assign(REG,m);else if(!MORONI)throw Error('region inconnue');return REG}
// ---------- le voyage : position d'arrivee (repere de l'ile) et vehicule gardes le temps du chargement
const CLE='mv_voyage';
export function partir(id,o={}){try{sessionStorage.setItem(CLE,JSON.stringify({id,...o}))}catch{}const u=new URL(location.href);u.searchParams.delete('pos');if(id==='moroni')u.searchParams.delete('region');else u.searchParams.set('region',id);location.href=u.href}
let arr=null;try{const a=JSON.parse(sessionStorage.getItem(CLE));sessionStorage.removeItem(CLE);if(a&&a.id===ID)arr=a}catch{}
export const arrivee=()=>arr;
export const retourMoroni=()=>{if(MORONI)return false;const u=new URL(location.href);u.searchParams.delete('region');u.searchParams.delete('pos');location.replace(u.href);return true};
// la region voisine qui contient ce point (repere de la region actuelle), assez loin de son bord
export function voisine(x,z,m=60){const X=x+REG.ox,Z=z+REG.oz;let b=null,bd=-1e9;for(const l of LISTE){if(l.id===ID||l.ile!==REG.ile)continue;const a=X-l.ox,c=Z-l.oz,d=Math.min(a-l.x0,l.x1-a,c-l.z0,l.z1-c);if(d>m&&d>bd){bd=d;b=l}}return b}
export const enGlobal=(x,z)=>[x+REG.ox,z+REG.oz],enLocal=(x,z)=>[x-REG.ox,z-REG.oz];

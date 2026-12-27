// Heures de priere au lieu du joueur (calcul astronomique ; Asr chafeite).
// Le jeu se ferme pendant chaque priere ; une bande jaune previent 10 minutes avant.
// Le lieu (ville choisie ou position de l'appareil) reste sur l'appareil (localStorage).
export const NOMS={fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'};
export const LIEUX=[
  {id:'moroni',nom:'Moroni',lat:-11.7037,lon:43.2516,tz:'Indian/Comoro',m:'18'},
  {id:'mutsamudu',nom:'Mutsamudu',lat:-12.1675,lon:44.3994,tz:'Indian/Comoro',m:'18'},
  {id:'fomboni',nom:'Fomboni',lat:-12.2800,lon:43.7425,tz:'Indian/Comoro',m:'18'},
  {id:'mamoudzou',nom:'Mamoudzou',lat:-12.7806,lon:45.2278,tz:'Indian/Mayotte',m:'18'},
  {id:'reunion',nom:'La Réunion (Saint-Denis)',court:'La Réunion',lat:-20.8823,lon:55.4504,tz:'Indian/Reunion',m:'18'},
  {id:'toulouse',nom:'Toulouse',lat:43.6047,lon:1.4442,tz:'Europe/Paris',m:'12'},
  {id:'marseille',nom:'Marseille',lat:43.2965,lon:5.3698,tz:'Europe/Paris',m:'12'},
  {id:'lyon',nom:'Lyon',lat:45.7640,lon:4.8357,tz:'Europe/Paris',m:'12'},
  {id:'paris',nom:'Paris',lat:48.8566,lon:2.3522,tz:'Europe/Paris',m:'12'},
  {id:'dunkerque',nom:'Dunkerque',lat:51.0343,lon:2.3768,tz:'Europe/Paris',m:'12'}];
// angles de l'aube (Fajr) et de la nuit (Isha) sous l'horizon
export const METHODES={'18':{f:18,i:17,nom:'18° / 17°',info:'Ligue islamique mondiale, courant aux Comores'},'15':{f:15,i:15,nom:'15° / 15°',info:'Intermédiaire'},'12':{f:12,i:12,nom:'12° / 12°',info:'Courant dans les mosquées de France'}};
// minutes de fermeture apres l'appel ; le vendredi, Dhuhr devient le Jumu'a (prone + priere)
const DUREE={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},JUMUA=75,AVANT=10;
const KEY='mv_lieu';
const defaut=()=>({...LIEUX[0],methode:'18',adj:{fajr:0,dhuhr:0,asr:0,maghrib:0,isha:0},choisi:false});
let cfg=(()=>{try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&isFinite(c.lat)&&isFinite(c.lon)&&c.tz)return{...defaut(),...c,adj:{...defaut().adj,...c.adj}}}catch{}return defaut()})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch{}};
export const lieu=()=>cfg;
export function choisirVille(id){const v=LIEUX.find(l=>l.id===id);if(!v)return;cfg={...cfg,id:v.id,nom:v.court||v.nom,lat:v.lat,lon:v.lon,tz:v.tz,methode:cfg.choisi&&cfg.methodeChoisie?cfg.methode:v.m,geo:false,choisi:true};save()}
export function choisirPosition(lat,lon){let tz='UTC';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch{}
  cfg={...cfg,id:'geo',nom:'ta position',lat:Math.round(lat*100)/100,lon:Math.round(lon*100)/100,tz,methode:cfg.methodeChoisie?cfg.methode:(Math.abs(lat)>35?'12':'18'),geo:true,choisi:true};save()}
export function reglerMethode(m){if(METHODES[m]){cfg.methode=m;cfg.methodeChoisie=true;save()}}
export function reglerMinutes(n,d){if(n in cfg.adj){cfg.adj[n]=Math.max(-30,Math.min(30,cfg.adj[n]+d));save()}}
export const nomHeure=(c=cfg)=>c.geo?'heure locale':`heure de ${c.nom}`;

// ---------- calcul
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI,fix=(a,b)=>{a-=b*Math.floor(a/b);return a<0?a+b:a};
function soleil(jd){const D=jd-2451545,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*Math.sin(rad(g))+.02*Math.sin(rad(2*g)),360),e=23.439-.00000036*D;
  const RA=fix(deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)),Math.cos(rad(L))))/15,24);return{dec:deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L)))),eqt:q/15-RA}}
// decalage (minutes) du fuseau IANA par rapport a UTC a un instant donne : gere l'heure d'ete
const fmt={};
function parts(tz,ms){const f=fmt[tz]||(fmt[tz]=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}));
  const p={};for(const x of f.formatToParts(new Date(ms)))p[x.type]=x.value;return p}
export function decalage(tz,ms){const p=parts(tz,ms);return Math.round((Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute,+p.second)-Math.floor(ms/1000)*1000)/60000)}
// heures (decimales, heure locale du lieu) pour une date ; L = {lat,lon,methode,adj}, tzh = decalage en heures ce jour-la
export function horaires(y,m,d,L,tzh){
  const M=METHODES[L.methode]||METHODES['18'],LAT=L.lat;let Y=y,Mo=m;if(Mo<=2){Y--;Mo+=12}
  const A=Math.floor(Y/100),B=2-A+Math.floor(A/4),jd0=Math.floor(365.25*(Y+4716))+Math.floor(30.6001*(Mo+1))+d+B-1524.5-L.lon/360;
  const s=t=>soleil(jd0+t/24);const Z=fix(12-s(12).eqt,24)+tzh-L.lon/15;
  const T=(ang,t)=>{const dc=rad(s(t).dec),la=rad(LAT);return deg(Math.acos((-Math.sin(rad(ang))-Math.sin(dc)*Math.sin(la))/(Math.cos(dc)*Math.cos(la))))/15};
  const asrT=t=>{const dc=s(t).dec,a=-deg(Math.atan(1/(1+Math.tan(rad(Math.abs(LAT-dc))))));return T(a,t)};
  const lever=Z-T(.833,6),coucher=Z+T(.833,18);
  let fajr=Z-T(M.f,5),isha=Z+T(M.i,19.5);
  // hautes latitudes (ete dans le nord de la France) : regle de l'angle, la part de la nuit vaut angle/60
  const nuit=24-(coucher-lever);
  if(!isFinite(fajr)||lever-fajr>M.f/60*nuit)fajr=lever-M.f/60*nuit;
  if(!isFinite(isha)||isha-coucher>M.i/60*nuit)isha=coucher+M.i/60*nuit;
  const a=L.adj||{};
  return{fajr:fajr+(a.fajr||0)/60,dhuhr:Z+(1+(a.dhuhr||0))/60,asr:Z+asrT(15.5)+(a.asr||0)/60,maghrib:coucher+(1+(a.maghrib||0))/60,isha:isha+(a.isha||0)/60,lever,coucher}}
// liste des fermetures (en ms UTC) autour de maintenant
export function fermetures(now=Date.now(),L=cfg){const out=[];
  for(const k of[-1,0,1]){const p=parts(L.tz,now+k*864e5),y=+p.year,m=+p.month,d=+p.day,ven=p.weekday==='Fri';
    const off=decalage(L.tz,Date.UTC(y,m-1,d,12)),h=horaires(y,m,d,L,off/60),base=Date.UTC(y,m-1,d)-off*60e3;
    for(const n in NOMS){const debut=base+Math.round(h[n]*60)*60e3,min=n==='dhuhr'&&ven?JUMUA:DUREE[n];out.push({n,nom:n==='dhuhr'&&ven?'Jumu’a':NOMS[n],debut,fin:debut+min*60e3})}}
  return out.sort((a,b)=>a.debut-b.debut)}
// etat : {ferme:priere} pendant la priere, {bientot:priere} dans les 10 minutes avant, sinon null.
// Rien n'est bloque tant que le joueur n'a pas choisi son lieu.
export function etat(now=Date.now(),L=cfg){if(!L.choisi)return null;for(const p of fermetures(now,L)){if(now>=p.debut&&now<p.fin)return{ferme:p};if(now>=p.debut-AVANT*60e3&&now<p.debut)return{bientot:p}}return null}
export const prochaine=(now=Date.now(),L=cfg)=>fermetures(now,L).find(p=>p.debut>now);
export const heure=(ms,L=cfg)=>{const p=parts(L.tz,ms);return(+p.hour%24)+' h '+p.minute};

// Heures de priere a Moroni (calcul astronomique, Ligue islamique mondiale : Fajr 18°, Isha 17° ; Asr chafeite).
// Le jeu se ferme pendant chaque priere, a l'heure de Moroni, ou que soit le joueur.
// Une bande jaune previent 10 minutes avant.
const LAT=-11.7037,LON=43.2516,TZ=3; // Moroni, UTC+3 toute l'annee
export const NOMS={fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'};
// minutes de fermeture apres l'appel ; le vendredi, Dhuhr devient le Jumu'a (prone + priere)
const DUREE={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},JUMUA=75,AVANT=10;
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI,fix=(a,b)=>{a-=b*Math.floor(a/b);return a<0?a+b:a};
function soleil(jd){const D=jd-2451545,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*Math.sin(rad(g))+.02*Math.sin(rad(2*g)),360),e=23.439-.00000036*D;
  const RA=fix(deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)),Math.cos(rad(L))))/15,24);return{dec:deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L)))),eqt:q/15-RA}}
// heures (decimales, heure locale de Moroni) pour une date (annee, mois 1-12, jour)
export function horaires(y,m,d){
  if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4),jd0=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;
  const s=t=>soleil(jd0+t/24);const midi=t=>fix(12-s(t).eqt,24)+TZ-LON/15;
  const T=(ang,t)=>{const dc=rad(s(t).dec),la=rad(LAT);return deg(Math.acos((-Math.sin(rad(ang))-Math.sin(dc)*Math.sin(la))/(Math.cos(dc)*Math.cos(la))))/15};
  const Z=midi(12);
  const asrT=t=>{const dc=s(t).dec,a=-deg(Math.atan(1/(1+Math.tan(rad(Math.abs(LAT-dc))))));return T(a,t)};
  return{fajr:Z-T(18,5),dhuhr:Z+1/60,asr:Z+asrT(15.5),maghrib:Z+T(.833,18)+2/60,isha:Z+T(17,19.5)}}
// liste des fermetures (en ms UTC) autour de maintenant
export function fermetures(now=Date.now()){const L=[];
  for(const k of[-1,0,1]){const loc=new Date(now+TZ*3600e3+k*864e5),y=loc.getUTCFullYear(),m=loc.getUTCMonth()+1,d=loc.getUTCDate(),ven=loc.getUTCDay()===5,h=horaires(y,m,d),base=Date.UTC(y,m-1,d)-TZ*3600e3;
    for(const n in h){const debut=base+Math.round(h[n]*60)*60e3,min=n==='dhuhr'&&ven?JUMUA:DUREE[n];L.push({n,nom:n==='dhuhr'&&ven?'Jumu’a':NOMS[n],debut,fin:debut+min*60e3})}}
  return L.sort((a,b)=>a.debut-b.debut)}
// etat actuel : {ferme:priere} pendant la priere, {bientot:priere} dans les 10 minutes avant, sinon null
export function etat(now=Date.now()){for(const p of fermetures(now)){if(now>=p.debut&&now<p.fin)return{ferme:p};if(now>=p.debut-AVANT*60e3&&now<p.debut)return{bientot:p}}return null}
export const heure=ms=>{const d=new Date(ms+TZ*3600e3);return d.getUTCHours()+' h '+String(d.getUTCMinutes()).padStart(2,'0')};

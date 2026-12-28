// Heures de priere au lieu du joueur (calcul astronomique ; Asr chafeite).
// Le jeu se ferme pendant chaque priere ; une bande jaune previent 10 minutes avant.
// Le lieu (ville choisie ou position de l'appareil) reste sur l'appareil (localStorage).
export const NOMS={fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'};
const PAYS=[
  ['Comores','18','Indian/Comoro',[['moroni','Moroni',-11.7037,43.2516],['mutsamudu','Mutsamudu',-12.1675,44.3994],['fomboni','Fomboni',-12.28,43.7425],['mitsamiouli','Mitsamiouli',-11.3847,43.2844],['foumbouni','Foumbouni',-11.8658,43.4953],['mbeni','Mbéni',-11.49,43.37],['iconi','Iconi',-11.7486,43.2375],['itsandra','Itsandra',-11.675,43.255],['mitsoudje','Mitsoudjé',-11.8,43.29],['domoni','Domoni',-12.2567,44.5317],['ouani','Ouani',-12.1322,44.4261],['sima','Sima',-12.1958,44.275],['nioumachoua','Nioumachoua',-12.3606,43.7153]]],
  ['Mayotte','18','Indian/Mayotte',[['mamoudzou','Mamoudzou',-12.7806,45.2278],['dzaoudzi','Dzaoudzi',-12.788,45.2822],['chirongui','Chirongui',-12.928,45.148]]],
  ['La Réunion','18','Indian/Reunion',[['reunion','Saint-Denis (La Réunion)',-20.8823,55.4504],['saint-pierre-la-reunion','Saint-Pierre (La Réunion)',-21.3393,55.4781],['saint-paul-la-reunion','Saint-Paul (La Réunion)',-21.0096,55.2707],['le-tampon','Le Tampon',-21.2777,55.5154]]],
  ['France','12','Europe/Paris',[['paris','Paris',48.8566,2.3522],['marseille','Marseille',43.2965,5.3698],['lyon','Lyon',45.764,4.8357],['toulouse','Toulouse',43.6047,1.4442],['dunkerque','Dunkerque',51.0343,2.3768],['lille','Lille',50.6292,3.0573],['nantes','Nantes',47.2184,-1.5536],['nice','Nice',43.7102,7.262],['bordeaux','Bordeaux',44.8378,-0.5792],['strasbourg','Strasbourg',48.5734,7.7521],['montpellier','Montpellier',43.6108,3.8767],['rennes','Rennes',48.1173,-1.6778],['reims','Reims',49.2583,4.0317],['le-havre','Le Havre',49.4944,0.1079],['rouen','Rouen',49.4432,1.0999],['saint-etienne','Saint-Étienne',45.4397,4.3872],['toulon','Toulon',43.1242,5.928],['grenoble','Grenoble',45.1885,5.7245],['dijon','Dijon',47.322,5.0415],['angers','Angers',47.4784,-0.5632],['nimes','Nîmes',43.8367,4.3601],['avignon','Avignon',43.9493,4.8055],['clermont-ferrand','Clermont-Ferrand',45.7772,3.087],['le-mans','Le Mans',48.0061,0.1996],['tours','Tours',47.3941,0.6848],['orleans','Orléans',47.903,1.9093],['amiens','Amiens',49.8941,2.2958],['limoges','Limoges',45.8336,1.2611],['metz','Metz',49.1193,6.1757],['nancy','Nancy',48.6921,6.1844],['mulhouse','Mulhouse',47.7508,7.3359],['besancon','Besançon',47.2378,6.0241],['caen','Caen',49.1829,-0.3707],['brest','Brest',48.3904,-4.4861],['perpignan','Perpignan',42.6887,2.8948],['poitiers','Poitiers',46.5802,0.3404],['la-rochelle','La Rochelle',46.1603,-1.1511],['pau','Pau',43.2951,-0.3708],['valence','Valence',44.9334,4.8924],['evreux','Évreux',49.0241,1.1508],['chartres','Chartres',48.4439,1.489],['troyes','Troyes',48.2973,4.0744]]],
  ['Belgique','12','Europe/Brussels',[['bruxelles','Bruxelles',50.8503,4.3517],['liege','Liège',50.6326,5.5797],['anvers','Anvers',51.2194,4.4025]]],
  ['Suisse','18','Europe/Zurich',[['geneve','Genève',46.2044,6.1432],['lausanne','Lausanne',46.5197,6.6323],['zurich','Zurich',47.3769,8.5417]]],
  ['Royaume-Uni','18','Europe/London',[['londres','Londres',51.5074,-0.1278],['birmingham','Birmingham',52.4862,-1.8904],['manchester','Manchester',53.4808,-2.2426]]],
  ['Allemagne','18','Europe/Berlin',[['berlin','Berlin',52.52,13.405],['francfort','Francfort',50.1109,8.6821],['cologne','Cologne',50.9375,6.9603]]],
  ['Pays-Bas','18','Europe/Amsterdam',[['amsterdam','Amsterdam',52.3676,4.9041]]],
  ['Espagne','18','Europe/Madrid',[['madrid','Madrid',40.4168,-3.7038],['barcelone','Barcelone',41.3874,2.1686]]],
  ['Italie','18','Europe/Rome',[['rome','Rome',41.9028,12.4964],['milan','Milan',45.4642,9.19]]],
  ['Madagascar','18','Indian/Antananarivo',[['antananarivo','Antananarivo',-18.8792,47.5079],['majunga','Majunga',-15.7167,46.3167],['diego-suarez','Diego-Suarez',-12.2787,49.2917],['nosy-be','Nosy Be',-13.4,48.27]]],
  ['Tanzanie','18','Africa/Dar_es_Salaam',[['dar-es-salam','Dar es Salam',-6.7924,39.2083],['zanzibar','Zanzibar',-6.1659,39.2026]]],
  ['Kenya','18','Africa/Nairobi',[['mombasa','Mombasa',-4.0435,39.6682],['nairobi','Nairobi',-1.2921,36.8219]]],
  ['Maurice','18','Indian/Mauritius',[['port-louis','Port-Louis',-20.1609,57.5012]]],
  ['Sénégal','18','Africa/Dakar',[['dakar','Dakar',14.7167,-17.4677]]],
  ['Côte d’Ivoire','18','Africa/Abidjan',[['abidjan','Abidjan',5.36,-4.0083]]],
  ['Mali','18','Africa/Bamako',[['bamako','Bamako',12.6392,-8.0029]]],
  ['Maroc','18','Africa/Casablanca',[['casablanca','Casablanca',33.5731,-7.5898],['rabat','Rabat',34.0209,-6.8416]]],
  ['Algérie','18','Africa/Algiers',[['alger','Alger',36.7538,3.0588],['oran','Oran',35.6971,-0.6308]]],
  ['Tunisie','18','Africa/Tunis',[['tunis','Tunis',36.8065,10.1815]]],
  ['Émirats','18','Asia/Dubai',[['dubai','Dubaï',25.2048,55.2708]]],
  ['Turquie','18','Europe/Istanbul',[['istanbul','Istanbul',41.0082,28.9784]]],
  ['Canada','15','America/Toronto',[['montreal','Montréal',45.5019,-73.5674],['ottawa','Ottawa',45.4215,-75.6972],['toronto','Toronto',43.6532,-79.3832]]],
  ['États-Unis','15','America/New_York',[['new-york','New York',40.7128,-74.006]]]];
// chaque ville : position, fuseau horaire et methode de calcul la plus courante dans le pays (reglable)
export const LIEUX=PAYS.flatMap(([pays,m,tz,v])=>v.map(([id,nom,lat,lon])=>({id,nom,lat,lon,tz,m,pays})));
const simple=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export function chercher(t){const q=simple(t);if(!q)return[];const s=l=>{const n=simple(l.nom);return n.startsWith(q)?0:n.includes(' '+q)?1:n.includes(q)?2:simple(l.pays).startsWith(q)?3:9};return LIEUX.map(l=>[s(l),l]).filter(e=>e[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,9).map(e=>e[1])}
// villes proposees d'office, d'apres le fuseau horaire de l'appareil (rien n'est envoye)
export function proposer(){let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}const L=LIEUX.filter(l=>l.tz===tz),pays=L[0]&&L[0].pays;const d=pays==='Comores'?['moroni','mutsamudu','fomboni','mitsamiouli','domoni','foumbouni']:pays==='France'?['paris','marseille','lyon','toulouse','dunkerque','nantes']:[...L.slice(0,4).map(l=>l.id),'moroni','paris','marseille'];return[...new Set(d)].slice(0,6).map(i=>LIEUX.find(l=>l.id===i))}
// angles de l'aube (Fajr) et de la nuit (Isha) sous l'horizon
export const METHODES={'18':{f:18,i:17,nom:'18° / 17°',info:'Ligue islamique mondiale, courant aux Comores'},'15':{f:15,i:15,nom:'15° / 15°',info:'Intermédiaire'},'12':{f:12,i:12,nom:'12° / 12°',info:'Courant dans les mosquées de France'}};
// minutes de fermeture apres l'appel ; le vendredi, Dhuhr devient le Jumu'a (prone + priere)
const DUREE={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},JUMUA=75,AVANT=10;
const KEY='mv_lieu';
const defaut=()=>({...LIEUX.find(l=>l.id==='moroni'),methode:'18',adj:{fajr:0,dhuhr:0,asr:0,maghrib:0,isha:0},choisi:false});
let cfg=(()=>{try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&isFinite(c.lat)&&isFinite(c.lon)&&c.tz)return{...defaut(),...c,adj:{...defaut().adj,...c.adj}}}catch{}return defaut()})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch{}};
export const lieu=()=>cfg;
export function choisirVille(id){const v=LIEUX.find(l=>l.id===id);if(!v)return;cfg={...cfg,id:v.id,nom:v.nom.replace(' (La Réunion)',''),lat:v.lat,lon:v.lon,tz:v.tz,methode:cfg.methodeChoisie?cfg.methode:v.m,geo:false,choisi:true};save()}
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

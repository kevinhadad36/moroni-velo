// Hotel Retaj (ancien Moroni) et cour de la Gare du Nord. Le plan de l'hotel vient de la photo aerienne de 2017 ; murs ocre, porche et bandeaux orange d'apres les photos.
import * as THREE from 'three';
import {ground,lerp,inPoly,occDisc} from './util.js';
import {plateau} from './stades.js';
import {outilsAile} from './ecoles.js';
import {COUR,libererGare} from './nord.js';
const P2=Math.PI/2;
// repere de l'hotel : u vers le nord, v vers l'est (le parvis) ; origine au milieu de l'entree
const H={x:-1153,z:1678.7,f:P2,y:13.55},PIS={x:-1213,z:1689,f:0,y:12.05};
export const ZONES_HOTEL=[COUR,[-1262,1690,-1200,1690,-1200,1728,-1262,1728],[-1200,1740,-1160,1740,-1160,1762,-1200,1762],[-1207,1600,-1122,1625,-1122,1700,-1156,1702,-1158,1745,-1200,1745,-1200,1700,-1262,1700,-1262,1655,-1200,1655]];
export function aplanirHotel(){plateau(H,-26,-46,48,36,14);plateau(PIS,-46,-34,10,26,5)}
export function hotel(o){const{Lieu,T,Bx,Cy,C,texte,sols:lesSols,murs,arcade,lampes,sol}=o,A=outilsAile(o),{aile,fondre,plat,R4}=A;
  const OC='#d9ab58',OC2='#e7c27a',OR='#c8662c',CR='#f0e4c8',LAVE='#4a4744',BOIS='#6e4526';
  function retaj(){const poly=[[-1198,1652],[-1153,1652],[-1153,1682],[-1198,1682]].flat(),L=new Lieu(poly,P2,{y:H.y,c:[H.x,H.z]});L.x=H.x;L.z=H.z;L.lo=H.y;L.B=T(H.x,H.y,H.z,P2);
    // mur avec sa collision
    const mur=(a,b,c,d,y0,h,col=OC,e=.25,choc=true)=>{L.box(Math.max(e,Math.abs(c-a)),h,Math.max(e,Math.abs(d-b)),(a+c)/2,y0,(b+d)/2,col,col===CR?15:C.enduit);if(choc&&y0<2)L.bloc(Math.min(a,c)-e/2,Math.min(b,d)-e/2,Math.max(a,c)+e/2,Math.max(b,d)+e/2)};
    const bandeau=(a,b,c,d,y,s=.55)=>{// toit plat avec debord de tuiles orange
      L.box(c-a,.35,d-b,(a+c)/2,y,(b+d)/2,'#8d8f8d',C.beton);for(const[u0,v0,u1,v1]of[[a,b,c,b],[a,d,c,d],[a,b,a,d],[c,b,c,d]])L.box(Math.abs(u1-u0)+s,.42,Math.abs(v1-v0)+s,(u0+u1)/2,y+.12,(v0+v1)/2,OR,C.tole)};
    const HB=4.3,HT=8;
    // ----- le hall : ouvert a l'est sur le porche, a l'ouest par un couloir vers le jardin et la piscine
    const u0=-7,u1=17,v0=-17,cu0=0,cu1=3.4,vO=-45;
    plat(H,[[u0,v0],[u1,v0],[u1,0],[u0,0]],.05,'#cdb98f',15);plat(H,R4(cu0,vO,cu1,v0),.05,'#c4b088',15);
    for(let i=0;i<=12;i++)L.det(.05,.012,17,u0+i*2,.055,-8.5,'#7a5f36',15);for(let i=0;i<=8;i++)L.det(24,.012,.05,5,.055,v0+i*2.12,'#7a5f36',15);
    // facade : porte large au milieu, baies de part et d'autre
    mur(u0,0,-3.2,0,0,1,OC2);mur(3.2,0,u1,0,0,1,OC2);for(const[a,b]of[[u0,-3.2],[3.2,u1]]){const n=Math.round((b-a)/2.4);for(let i=0;i<=n;i++)L.box(.16,2.6,.2,lerp(a,b,i/n),1,0,BOIS,C.laque)}
    L.box(u1-u0,HB-3.5,.3,(u0+u1)/2,3.5,0,OC2,C.enduit);for(const s of[-1,1]){L.box(.3,3.5,.4,s*3.2,0,0,BOIS,C.laque);const c=L.monde(s*3.2,0);murs.push([c[0]-.2,c[1]-.2,c[0]+.2,c[1]-.2,c[0]+.2,c[1]+.2,c[0]-.2,c[1]+.2])}
    mur(u0,0,u0,v0,0,HB,CR);mur(u1,0,u1,v0,0,HB,CR);mur(u0,v0,cu0,v0,0,HB,CR);mur(cu1,v0,u1,v0,0,HB,CR);L.box(cu1-cu0,HB-2.8,.25,(cu0+cu1)/2,2.8,v0,CR,15);
    // plafond a caissons et lumieres
    L.box(u1-u0+.2,.25,17.2,(u0+u1)/2,HB,-8.5,'#efe6d2',15);for(let i=0;i<4;i++)for(let j=0;j<3;j++){const u=u0+3+i*6,v=-2.9-j*5.6;L.box(2.6,.1,2.6,u,HB-.1,v,BOIS,C.laque);L.box(1.9,.05,1.9,u,HB-.14,v,'#ffeccb',14)}
    // colonnes
    for(const u of[-1.6,11])for(const v of[-5.6,-11.4]){L.a(Cy(.34,.38,HB,14),OC2,T(u,HB/2,v),15);L.box(.95,.3,.95,u,HB-.3,v,CR,C.enduit);L.box(.9,.3,.9,u,0,v,LAVE,C.lave);L.bloc(u-.42,v-.42,u+.42,v+.42)}
    // reception : comptoir de bois devant un mur de lave, casiers et enseigne
    L.box(8,3,.18,11,0,v0+.25,LAVE,C.lave);L.box(7,1.06,.75,11,0,v0+2.7,BOIS,C.laque);L.box(7.3,.07,.95,11,1.06,v0+2.7,'#2f2a26',C.laque);L.box(.75,1.06,2,14.2,0,v0+1.6,BOIS,C.laque);L.bloc(7.4,v0+2.2,14.6,v0+3.2);for(let i=0;i<4;i++)L.box(.5,.34,.06,9+i*1.4,1.13,v0+2.75,'#20262b',C.laque);texte(L,'RÉCEPTION',2.6,.42,11,2.45,v0+.37,{fg:'#f3e2b0'});
    // salons : canapes, tables, tapis, plantes
    const canape=(u,v,r,l=2.2)=>{const c=Math.cos(r),s=Math.sin(r),at=(a,b)=>[u+a*c+b*s,v-a*s+b*c];L.box(l,.42,.85,...[at(0,0)[0],.05,at(0,0)[1]],'#8c4a2a',15,r);const d=at(0,-.36);L.box(l,.85,.2,d[0],.1,d[1],'#7b3f23',15,r);for(const e of[-1,1]){const k=at(e*(l/2-.1),0);L.box(.2,.62,.85,k[0],.05,k[1],'#7b3f23',15,r)}const m=L.monde(u,v);murs.push([m[0]-.5,m[1]-.5,m[0]+.5,m[1]-.5,m[0]+.5,m[1]+.5,m[0]-.5,m[1]+.5])};
    for(const[u,v]of[[13.4,-4.4],[-4.6,-12.6]]){L.box(4.6,.02,3.8,u,.05,v,'#8a2f2c',15);L.box(4.1,.022,3.3,u,.052,v,'#c89a58',15);canape(u,v-1.7,0);canape(u-2,v+.2,P2,1.7);canape(u+2,v+.2,-P2,1.7);L.box(1.2,.06,.7,u,.42,v+.1,BOIS,C.laque);L.box(.9,.36,.5,u,.05,v+.1,'#4a2f1b',C.laque)}
    const plante=(u,v,y=0,k=1)=>{L.a(Cy(.26*k,.19*k,.5*k,10),'#8d5a35',T(u,y+.25*k,v),C.enduit);for(let i=0;i<9;i++){const a=i*2.4,g=Bx(.16*k,.02,1*k);g.translate(0,0,.5*k);L.b(g,i%2?'#3f7a33':'#4f8f3c',T(u,y+.55*k+(i%3)*.12,v,-.95+(i%3)*.3,a),C.enduit)}};for(const[u,v]of[[-6.2,-1],[16.2,-1],[-6.2,-16.2],[16.2,-13.4],[-2.6,-.9],[2.6,-.9]])plante(u,v);
    // tableaux : la mer, la montagne (formes simples)
    for(const[u,v,r,a,b]of[[u0+.16,-5,P2,'#2f7fb5','#e8d9a8'],[u0+.16,-9,P2,'#2f6f4e','#d98b45'],[u1-.16,-8.6,-P2,'#e0a24a','#2d5f86']]){L.box(2.2,1.4,.06,u,1.7,v,BOIS,C.laque,r);L.box(2,.7,.08,u,1.8,v,a,15,r);L.box(2,.5,.08,u,2.5,v,b,15,r)}
    // escalier du fond
    for(let i=0;i<12;i++)L.box(1.7,(i+1)*.27,.34,-5.9,0,-1.6-i*.34-1,i%2?'#d8c9a8':'#cdbd9b',15);L.bloc(-6.8,-6.7,-5,-2.4);
    // couloir
    mur(cu0,v0,cu0,vO,0,3.2,CR);mur(cu1,v0,cu1,vO,0,3.2,CR);L.box(cu1-cu0+.2,.2,v0-vO,(cu0+cu1)/2,3.2,(v0+vO)/2,'#efe6d2',15);for(let i=0;i<6;i++){const v=v0-2.4-i*4.5;L.box(.9,.05,.9,1.7,3.14,v,'#ffeccb',14);for(const[u,s]of[[cu0+.14,1],[cu1-.14,-1]])L.box(.06,2.1,1,u,0,v,BOIS,C.laque)}
    // ----- les volumes autour (pleins)
    const vol=(a,b,c,d,h,col=OC)=>{L.box(c-a,h+.9,d-b,(a+c)/2,-.9,(b+d)/2,col,C.enduit);L.bloc(a,b,c,d);bandeau(a,b,c,d,h);const fen=(u,v,r)=>{for(let y=1.1;y<h-1.6;y+=3.4){L.box(1.5,1.4,.08,u,y,v,'#4f6d7c',C.vitre,r);L.box(1.75,.12,.2,u,y-.1,v,CR,C.enduit,r);L.box(1.75,.12,.2,u,y+1.42,v,CR,C.enduit,r)}};for(let u=a+2;u<c-1;u+=3.6){fen(u,b-.03,0);fen(u,d+.03,0)}for(let v=b+2;v<d-1;v+=3.6){fen(a-.03,v,P2);fen(c+.03,v,P2)}};
    vol(cu1+.13,vO,26,v0-.13,HT);vol(u1+.13,v0,26,-.2,HT-.6);vol(-1.6,vO+5,cu0-.13,v0-.13,HT-1.2);vol(26,-20,44,-1.5,4.6,OC2);vol(-10,-26,-1.6,v0-.13,4.6,OC2);vol(-20.4,-12.5,u0-.13,-.1,4.6,OC2);
    // etage au-dessus du hall
    L.box(u1-u0,HT-HB-.25,17,(u0+u1)/2,HB+.25,-8.5,OC,C.enduit);bandeau(u0,v0,u1,0,HT);for(let i=0;i<8;i++){const u=u0+1.6+i*3;L.box(1.5,1.7,.1,u,HB+1.1,.03,'#4f6d7c',C.vitre);L.box(1.8,.14,.3,u,HB+2.85,.06,CR,C.enduit)}
    // galerie d'arcs le long de la facade, toit de tuiles orange
    for(const[a,b]of[[-20.4,-4.6],[4.6,35]]){const l=b-a,n=Math.round(l/2.9);L.a(arcade(l,3.4,n,{t:.35,o:.76,haut:.42}),OC2,T((a+b)/2,0,3),C.enduit);const g=Bx(l+.3,.14,3.6);L.a(g,OR,T((a+b)/2,3.72,1.5,.2),C.tole);L.box(l,.14,3,(a+b)/2,-.06,1.5,'#b98a5e',C.pave);for(let i=0;i<=n;i++){const c=L.monde(lerp(a,b,i/n),2.85),r=.25;murs.push([c[0]-r,c[1]-r,c[0]+r,c[1]-r,c[0]+r,c[1]+r,c[0]-r,c[1]+r])}}
    // porche : quatre piliers, toit a deux pans de tuiles
    for(const u of[-4.2,4.2])for(const v of[3.4,9.4]){L.box(.75,4.2,.75,u,-.1,v,OC2,C.enduit);L.box(.95,.8,.95,u,-.1,v,LAVE,C.lave);L.bloc(u-.45,v-.45,u+.45,v+.45)}for(const s of[-1,1]){const g=Bx(5.6,.16,11);L.a(g,OR,T(s*2.55,5,4.6,0,0,-s*.36),C.tole)}{const g=new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-4.7,0),new THREE.Vector2(4.7,0),new THREE.Vector2(0,1.75)]),{depth:.2,bevelEnabled:false});L.a(g,OC2,T(0,4.1,9.5),C.enduit)}L.box(9,.35,.4,0,3.9,9.55,OC,C.enduit);texte(L,'HÔTEL RETAJ',5.4,.62,0,4.75,9.73,{fg:'#7a3414'});plat(H,R4(-4.6,0,4.6,11),.04,'#b98a5e',C.pave);
    // parvis, muret de lave, massifs
    plat(H,[[-14,3.2],[40,3.2],[38,30],[14,40],[-14,36]],.02,'#6f6c68',C.beton);for(const[a,b]of[[-14,-5.4],[5.4,36]]){L.box(b-a,.7,.45,(a+b)/2,-.1,4.6,LAVE,C.lave);for(let u=a+1;u<b;u+=1.6)L.b(new THREE.IcosahedronGeometry(.46,1),['#4d7a36','#c14f7e','#5a8a3d'][Math.abs(Math.round(u))%3],T(u,.75,4.6),C.enduit)}
    lampes.push([...L.monde(0,6),0].length?[L.monde(0,7)[0],H.y+3.6,L.monde(0,7)[1]]:[]);lampes.push([L.monde(5,-8)[0],H.y+3.8,L.monde(5,-8)[1]]);
    // ----- chambres : deux longues ailes, plus celle du nord
    const ch={n:2,he:3,mur:OC,poteau:OC2,garde:BOIS,porte:BOIS,arcs:true,toit:'#cfd0b6',galerie:1.9,pente:.13};fondre(L,aile([-1185,1684.5,-1187.7,1737.8,10.4],{...ch,s:-1}),aile([-1202.8,1632,-1183.8,1653.4,9.6],{...ch,s:1}),aile([-1203.7,1600,-1204.8,1629,10],{...ch,s:1,toit:'#a06a4c'}));
    // ----- piscine : terrasse de terre cuite, bassin, parasols blancs, paillote
    const J=L.y,pl=(pts,y,col,code)=>plat({x:0,z:0,f:0,y:PIS.y},pts,y,col,code);pl([[-1222.5,1673],[-1196.4,1675.3],[-1196.4,1688.5],[-1215,1707.4],[-1229,1690]],.05,'#b0694a',C.pave);
    const B={x:-1208.2,z:1688.7,f:Math.atan2(.665,.747),y:PIS.y};plat(B,R4(-8.6,-4.9,8.6,4.9),.075,'#ead9b4',C.pave);plat(B,R4(-7.6,-3.9,7.6,3.9),.1,'#3fb4dd',C.eau);{const c=(u,v)=>[B.x+u*Math.cos(B.f)+v*Math.sin(B.f),B.z-u*Math.sin(B.f)+v*Math.cos(B.f)];murs.push([...c(-7.6,-3.9),...c(7.6,-3.9),...c(7.6,3.9),...c(-7.6,3.9)])}
    const la=(x,z)=>L.uv(x-L.x,z-L.z),dy=PIS.y-J;for(const[x,z]of[[-1226.2,1692.4],[-1222.2,1697],[-1199.4,1688.6],[-1201.5,1679]]){const[u,v]=la(x,z);L.a(Cy(.05,.05,2.5,6),'#d9d4c8',T(u,dy+1.25,v),C.laque);L.a(new THREE.ConeGeometry(2,.7,8),'#f7f5ef',T(u,dy+2.6,v),C.enduit);murs.push([x-.1,z-.1,x+.1,z-.1,x+.1,z+.1,x-.1,z+.1]);for(const s of[-1,1]){L.box(.65,.28,1.9,u+s*1.25,dy+.06,v,'#f1ede2',C.enduit,.3);L.b(Bx(.65,.08,.75),'#f1ede2',T(u+s*1.25-.25,dy+.55,v-.85,-.7,.3),C.enduit)}}
    {const[u,v]=la(-1202.4,1668.3);for(const a of[-1,1])for(const b of[-1,1]){L.a(Cy(.12,.14,2.9,7),'#6b4a2c',T(u+a*3.6,dy+1.45,v+b*3.6),C.enduit);const c=L.monde(u+a*3.6,v+b*3.6);murs.push([c[0]-.15,c[1]-.15,c[0]+.15,c[1]-.15,c[0]+.15,c[1]+.15,c[0]-.15,c[1]+.15])}const g=new THREE.ConeGeometry(7.4,3.2,4,1);g.rotateY(Math.PI/4);L.a(g,'#7d7362',T(u,dy+4.4,v),C.terre);L.box(3.6,1.05,.6,u,dy,v,BOIS,C.laque);L.bloc(u-1.8,v-.3,u+1.8,v+.3)}
    // restaurant au bord de la piscine
    fondre(L,aile([-1240,1665.4,-1224.6,1684,17],{n:1,he:3.6,mur:OC2,poteau:CR,garde:BOIS,porte:BOIS,arcs:true,galerie:2.6,s:-1,plat:true,toit:'#d8d2bd'}));
    // allee du couloir a la piscine, lettres du jardin
    const s1=L.monde(1.7,vO);for(let i=0;i<9;i++){const t=(i+.5)/9,x=lerp(s1[0],-1197.4,t),z=lerp(s1[1],1676.6,t);sol([x-.9,z-1.6,x+.9,z-1.6,x+.9,z+1.6,x-.9,z+1.6],'#c9b48f',C.pave,.05)}
    L.zones=[[-1240,1660,-1194,1660,-1194,1700,-1216,1710,-1240,1692],[-1150,1632,-1108,1632,-1108,1698,-1150,1698]];L.p=poly;L.pose=[-1131,1679,-P2];return L}
  // ---------- la gare : cour de terre, abri, panneau
  function gare(){const L=new Lieu(COUR,.6);L.y=ground(L.x,L.z);L.B=T(L.x,L.y,L.z,.6);sol(COUR,'#7c6450',C.terre,.06);const q=[927.3,-1965.6],[u,v]=L.uv(q[0]-L.x,q[1]-L.z),y=ground(...q)-L.y;for(const s of[-1,1]){L.a(Cy(.07,.08,4,8),'#6d7880',T(u+s*2.4,y+2,v),C.laque);const c=L.monde(u+s*2.4,v);murs.push([c[0]-.1,c[1]-.1,c[0]+.1,c[1]-.1,c[0]+.1,c[1]+.1,c[0]-.1,c[1]+.1])}L.box(5.4,1.1,.12,u,y+3,v,'#1f5f8f',C.laque);texte(L,'GARE DU NORD',5,.8,u,y+3.55,v+.08,{fg:'#ffffff'});texte(L,'GARE DU NORD',5,.8,u,y+3.55,v-.08,{ry:Math.PI,fg:'#ffffff'});
    // abri de tole pour les voyageurs
    {const x=922.5,z=-1961.8,[a,b]=L.uv(x-L.x,z-L.z),h=ground(x,z)-L.y;for(const e of[-1,1])for(const f of[-1,1])L.a(Cy(.05,.05,2.5,6),'#7a6a55',T(a+e*2.2,h+1.25,b+f*1.2),C.laque);L.a(Bx(5.2,.06,3.2),'#a8634a',T(a,h+2.6,b,.1),C.tole);L.box(3.8,.08,.45,a,h+.45,b-.7,'#6b4a2c',C.laque);L.bloc(a-1.9,b-.95,a+1.9,b-.45)}
    L.pose=[925.5,-1966,0];L.pose[2]=Math.atan2(920-L.pose[0],-1940-L.pose[1]);return L}
  return{retaj,gare}}
export function libererHotel(l){libererGare()}

// Les stades de Moroni, cales sur la photo aerienne de 2017 (contours) et sur les photos recentes (tribunes, couleurs).
// Repere local : u = le long du terrain, v = en travers, y = hauteur au-dessus de la pelouse.
import * as THREE from 'three';
import {W,ground,clamp,lerp,inPoly,occDisc} from './util.js';
const P2=Math.PI/2,BL='#f2f1ec',BLEU='#2f7fb5',NUITB='#1d5f8f',BETON='#b9b6ae',JAUNE='#f2c21b',BORD='#8c1f3f';
// ---------- ou, dans quel sens, a quelle hauteur
const dir=(x,z)=>Math.atan2(x,z);
export const MAL={x:-1141.5,z:2237.5,f:dir(.891,.453),y:22.7},BEA={x:-388.1,z:514.1,f:dir(.908,.418),y:14.1},ENT={x:-1225,z:2090,f:dir(.891,.453),y:19.7};
const AJA={x:229.5,z:-235.5,f:-.03,y:20.3,p:[183,-258,212,-262,247,-258,271,-259,277,-246,277,-209,265,-202,230,-205,187,-209,178,-220,180,-242]};
const BIS={x:-332,z:1737,f:-.14,y:32.1,p:[-361.4,1717,-334,1720,-310.5,1726.5,-303,1731,-300.8,1764,-333,1759.5,-365,1751]};
const coin=(o,u,v)=>[o.x+u*Math.cos(o.f)+v*Math.sin(o.f),o.z-u*Math.sin(o.f)+v*Math.cos(o.f)];
const rect=(o,a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]].flatMap(([u,v])=>coin(o,u,v));
// batiments de la carte a retirer (chantier de 2017, tribunes refaites ici)
export const ZONES_STADES=[rect(MAL,-124,-128,124,68),rect(BEA,-62,-58,62,52),rect(ENT,-56,-40,56,40)];
// le relief de la carte est trop grossier : les terrains sont mis a plat avant de poser les rues et les maisons
export function plateau(o,u0,v0,u1,v1,marge,h){for(let j=0;j<W.nz;j++)for(let i=0;i<W.nx;i++){const x=W.x0+i*W.cell-o.x,z=W.z0+j*W.cell-o.z;if(Math.abs(x)>260||Math.abs(z)>260)continue;const u=x*Math.cos(o.f)-z*Math.sin(o.f),v=x*Math.sin(o.f)+z*Math.cos(o.f),d=Math.hypot(Math.max(0,u0-u,u-u1),Math.max(0,v0-v,v-v1));if(d>marge+16)continue;let t=clamp((d-16)/marge,0,1);t=t*t*(3-2*t);const k=j*W.nx+i;W.H[k]=lerp(h?h(u,v):o.y,W.H[k],t)}}
export function aplanirStades(){const f=plateau;
  f(ENT,-52,-36,52,36,26);f(MAL,-112,-120,112,66,34);f(BEA,-60,-56,60,46,16);f(AJA,-50,-28,50,30,18,(u)=>AJA.y+u*.012);f(BIS,-33,-22,33,24,12,(u)=>BIS.y+u*.01)}

export function stades(o){const{Lieu,T,Bx,Cy,C,forme,texte,sols:lesSols,murs,lampes,balustrade}=o,G={...C,herbe:10,siege:11,piste:12,terre:13};
  const cadre=(q,a,b,c,d)=>{const L=new Lieu(rect(q,a,b,c,d),q.f,{y:q.y});L.x=q.x;L.z=q.z;L.B=T(q.x,q.y,q.z,q.f);L.lo=q.y;return L};
  // ----- outils a plat (dans la couche des sols) et en volume
  const plat=(L,g,y,col,code)=>{g.rotateX(-P2);return L.put(lesSols(),g,col,T(0,y,0),code)};
  const forme2=(pts,trou)=>{const s=new THREE.Shape(pts.map(([u,v])=>new THREE.Vector2(u,-v)));if(trou)s.holes.push(new THREE.Path(trou.map(([u,v])=>new THREE.Vector2(u,-v))));return s};
  const aire=(L,pts,y,col,code,trou)=>plat(L,new THREE.ShapeGeometry(forme2(pts,trou)),y,col,code);
  const R4=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  const ligne=(L,a,b,c,d,y=.1,w=.12,col='#f4f4ee')=>{const l=Math.hypot(c-a,d-b),g=new THREE.PlaneGeometry(l+w,w);g.rotateX(-P2);return L.put(lesSols(),g,col,T((a+c)/2,y,(b+d)/2,Math.atan2(-(d-b),c-a)),G.enduit)};
  const arc=(L,u,v,r,a,b,y=.1,w=.12,col='#f4f4ee')=>{const g=new THREE.RingGeometry(r-w/2,r+w/2,Math.max(8,Math.ceil((b-a)*r*.7)),1,a,b-a);g.rotateX(-P2);return L.put(lesSols(),g,col,T(u,y,v),G.enduit)};
  const barre=(L,a,b,r,col,code=C.laque,n=6)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),l=d.length();return L.a(Cy(r,r,l,n),col,new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1)),code)};
  // profil [v,y] tire le long de u
  const profil=(L,pts,u0,u1,col,code)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([v,y])=>new THREE.Vector2(-v,y))),{depth:u1-u0,bevelEnabled:false});g.rotateY(P2);return L.a(g,col,T(u0,0,0),code)};
  // terrain de foot : pelouse a bandes, lignes aux vraies mesures (mises a l'echelle), buts et filets
  const foot=(L,lu,lv,{c1,c2,code=G.herbe,bord=4,trait='#f4f4ee',y=.06,lignes=true,poteau='#ffffff'})=>{const n=code===null?0:c2?14:1;for(let i=0;i<n;i++)aire(L,R4(-lu/2+i*lu/n,-lv/2,-lu/2+(i+1)*lu/n,lv/2),y,i%2?c2:c1,code);if(bord){const b=bord;for(const r of[[-lu/2-b,-lv/2-b,lu/2+b,-lv/2],[-lu/2-b,lv/2,lu/2+b,lv/2+b],[-lu/2-b,-lv/2,-lu/2,lv/2],[lu/2,-lv/2,lu/2+b,lv/2]])aire(L,R4(...r),y,c1,code)}
    const k=Math.min(1,lu/100,lv/62),Y=y+.035;if(lignes){const l=(a,b,c,d)=>ligne(L,a,b,c,d,Y,.13,trait);l(-lu/2,-lv/2,lu/2,-lv/2);l(-lu/2,lv/2,lu/2,lv/2);l(-lu/2,-lv/2,-lu/2,lv/2);l(lu/2,-lv/2,lu/2,lv/2);l(0,-lv/2,0,lv/2);arc(L,0,0,9.15*k,0,6.2832,Y,.13,trait);arc(L,0,0,.2,0,6.2832,Y,.2,trait);
      for(const s of[-1,1]){for(const[p,w]of[[16.5,20.16],[5.5,9.16]]){l(s*lu/2,-w*k,s*(lu/2-p*k),-w*k);l(s*lu/2,w*k,s*(lu/2-p*k),w*k);l(s*(lu/2-p*k),-w*k,s*(lu/2-p*k),w*k)}arc(L,s*(lu/2-11*k),0,.14,0,6.2832,Y,.16,trait);arc(L,s*(lu/2-11*k),0,9.15*k,(s>0?Math.PI:0)-.927,(s>0?Math.PI:0)+.927,Y,.13,trait)}}
    for(const s of[-1,1])but(L,s*lu/2,s,lv<45?5:7.32,lv<45?2.1:2.44,poteau)};
  const but=(L,u,s,w,h,col)=>{for(const q of[-1,1]){barre(L,[u,0,q*w/2],[u,h,q*w/2],.06,col);barre(L,[u,h,q*w/2],[u+s*.9,h,q*w/2],.025,col);barre(L,[u+s*.9,h,q*w/2],[u+s*2,0,q*w/2],.025,col);const p=L.monde(u,q*w/2);murs.push(petit(p[0],p[1],.12))}barre(L,[u,h,-w/2],[u,h,w/2],.06,col);barre(L,[u+s*2,.03,-w/2],[u+s*2,.03,w/2],.025,col);
    for(let i=0;i<=w*2.5;i++){const v=-w/2+i/2.5;if(v<=w/2){barreD(L,[u+s*.9,h,v],[u+s*2,0,v]);barreD(L,[u,h,v],[u+s*.9,h,v])}}for(let i=1;i<7;i++){const t=i/7;barreD(L,[u+s*lerp(.9,2,t),h*(1-t),-w/2],[u+s*lerp(.9,2,t),h*(1-t),w/2])}};
  const barreD=(L,a,b)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),l=d.length();L.b(Bx(.012,l,.012),'#e9ebe8',new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1)),C.enduit)};
  const petit=(x,z,r)=>[x-r,z-r,x+r,z-r,x+r,z+r,x-r,z+r];
  // rangees de sieges : marches de beton, dossiers et assises par secteurs de couleur (secteurs = [u0,u1,couleur])
  const gradins=(L,{v0,y0,n,h=.4,p=.8,s=-1,secteurs,u0,u1,sieges=true,socle=0})=>{const P=[[v0,socle]];for(let i=0;i<n;i++){P.push([v0+s*i*p,y0+i*h],[v0+s*(i+1)*p,y0+i*h])}P.push([v0+s*n*p,socle]);if(s>0)P.reverse();profil(L,P,u0,u1,BETON,C.beton);if(sieges)for(let i=0;i<n;i++)for(const[a,b,col]of secteurs){const l=b-a-.9,u=(a+b)/2,v=v0+s*(i*p+.5);L.a(Bx(l,.36,.05),col,T(u,y0+i*h+.6,v+s*.17,0,-s*.12),G.siege);L.a(Bx(l,.05,.4),col,T(u,y0+i*h+.42,v-s*.03),G.siege)}return[v0+s*n*p,y0+(n-1)*h]};
  const mat=(L,u,v,H,vers)=>{L.a(Cy(.22,.5,H,10),'#c8cdd0',T(u,H/2,v),C.laque);L.box(1.6,.5,1.6,u,0,v,BETON,C.beton);const a=vers;for(let j=0;j<4;j++)for(let i=0;i<6;i++){const m=T(u,H+.2+j*.95,v,a,.35).multiply(T((i-2.5)*1.02,0,.25));L.a(Bx(.86,.78,.22),'#d9dde0',m,C.laque);L.a(Bx(.74,.66,.03),'#fffbe9',m.clone().multiply(T(0,0,.13)),C.interieur)}L.a(Bx(6.6,.14,.14),'#8f979c',T(u,H+.1,v,a),C.laque);const p=L.monde(u,v);murs.push(petit(p[0],p[1],.8))};
  const bloc=(L,a,b,c,d)=>L.bloc(a,b,c,d);
  // ----- anneau : contour d'une piste (deux droites, deux demi-cercles). a0,a1 : part du tour, sens : v=-R au milieu de la tribune ouest
  const D=42.2,anneau=(R,n=22)=>{const p=[];for(let i=0;i<=n;i++){const a=-P2+i/n*Math.PI;p.push([D+Math.cos(a)*R,Math.sin(a)*R])}for(let i=0;i<=n;i++){const a=P2+i/n*Math.PI;p.push([-D+Math.cos(a)*R,Math.sin(a)*R])}return p};

  // ---------- Malouzini : stade omnisports (10 000 places), tribune couverte a l'ouest, piste bleue
  function malouzini(){const L=cadre(MAL,-118,-122,118,66);L.w=130;L.d=170;
    aire(L,R4(-117,-124,117,67),.015,'#8f887b',G.terre);aire(L,anneau(66),.03,'#a5a39c',C.beton,anneau(46.3).reverse());
    const A=anneau(46.3),B=anneau(36.5);aire(L,A,.06,'#3f97cf',G.piste,[...B].reverse());
    for(const s of[-1,1]){const q=[];for(let i=0;i<=20;i++){const a=-P2+i/20*Math.PI;q.push([s*(D+Math.cos(a)*36.5),Math.sin(a)*36.5])}aire(L,s>0?q:q.reverse(),.055,'#3b8cc2',G.piste)}
    aire(L,R4(-D-14,-36.5,D+14,36.5),.075,'#46753b',G.herbe);foot(L,105,68,{c1:'#4a7a3e',c2:'#416f37',bord:0,y:.095});
    // couloirs
    for(let i=0;i<=8;i++){const r=36.6+i*1.2;for(const s of[-1,1]){ligne(L,-D,s*r,D,s*r,.09,.06);arc(L,s*D,0,r,s>0?-P2:P2,s>0?P2:3*P2,.09,.06)}}ligne(L,-D,-36.6,-D,-46.2,.092,.08);
    // tribune principale : deux niveaux, loges, sieges bleus, jaunes et bordeaux
    const U=62,sec=[[-62,-48,BLEU],[-48,-34,JAUNE],[-34,-20,JAUNE],[-20,-8,BORD],[-8,8,'#f4f1ea'],[8,20,BORD],[20,34,JAUNE],[34,48,JAUNE],[48,62,BLEU]],haut=sec.map(([a,b,c])=>[a,b,a===-8?'#23272b':c===JAUNE?JAUNE:c]);
    L.box(2*U,1.5,.35,0,0,-56.9,BL,C.enduit);L.box(2*U,.35,.37,0,1.1,-56.9,BLEU,C.laque);let[v,y]=gradins(L,{v0:-57.2,y0:.9,n:9,secteurs:sec,u0:-U,u1:U});
    profil(L,[[v,0],[v,y+.4],[v-1.8,y+.4],[v-1.8,0]],-U,U,BETON,C.beton);L.box(2*U,.95,.2,0,y+.4,v-1.8,BL,C.enduit);const vy=y+1.35;[v,y]=gradins(L,{v0:v-1.9,y0:vy,n:11,h:.44,p:.82,secteurs:haut,u0:-U,u1:U});
    // allees blanches entre les secteurs
    for(const[a]of sec.slice(1)){const g=(v0,y0,n,h,p)=>{for(let i=0;i<n;i++)L.box(.8,.05,p-.05,a,y0+i*h,v0-(i+.5)*p,'#dedbd2',C.beton)};g(-57.2,.9,9,.4,.8);g(-66.3,vy,11,.44,.82)}
    // galerie du haut : mur blanc, longues vitres, avant-toit
    const F=-83.4,H=13.2;L.box(2*U,H,F*-1+v,0,0,(F+v)/2,BL,C.enduit);for(let i=0;i<12;i++){const u=-U+(i+.5)*2*U/12;L.box(8.2,1.7,.12,u,y+1.2,v+.05,'#39566b',C.vitre)}L.box(2*U+.6,.4,-F+v+1.6,0,H,(F+v)/2+.4,'#e4e2da',C.beton);
    // facade : travees jaunes et vitrees, dalle et colonnes
    for(let i=0;i<12;i++){const u=-U+(i+.5)*2*U/12;L.box(9.4,4.2,.14,u,.1,F-.07,i%3===1?'#4a6b80':JAUNE,i%3===1?C.vitre:C.enduit);L.box(8.6,2.3,.12,u,5.6,F-.06,'#48687d',C.vitre);L.box(8.6,1.9,.12,u,9.6,F-.06,'#48687d',C.vitre)}
    for(let i=0;i<=12;i++){const u=-U+i*2*U/12;L.box(.7,H+1,.9,u,0,F-.9,BL,C.enduit)}L.box(2*U+1,.35,2.6,0,4.7,F-1.1,BL,C.enduit);L.box(2*U+1,.35,1.4,0,8.7,F-.5,BL,C.enduit);
    texte(L,'STADE OMNISPORTS DE MALOUZINI',30,1.9,0,8.75,F-1.5,{ry:Math.PI,fg:'#1d5f8f',bg:'#f6f5f0'});texte(L,'ICI C’EST MALOUZINI',15,1.05,0,.62,-56.7,{fg:'#1d5f8f',bg:'#f4f2ec'});
    // toiture : douze voiles blanches portees par des poutres bleues
    const nb=12,lb=2*U/nb,yT=t=>15.2+3.6*t+1.1*Math.sin(t*Math.PI),vT=t=>lerp(-86,-53.5,t),toile=(dy,inv)=>{const p=[],ix=[],m=10,q=6;for(let b=0;b<nb;b++){const o=p.length/3;for(let i=0;i<=m;i++)for(let j=0;j<=q;j++){const t=j/q,w=i/m;p.push(-U+(b+w)*lb,yT(t)+1.25*Math.sin(w*Math.PI)*(.75+.25*t)+dy,vT(t))}for(let i=0;i<m;i++)for(let j=0;j<q;j++){const a=o+i*(q+1)+j,c=a+q+1;inv?ix.push(a,c,a+1,a+1,c,c+1):ix.push(a,a+1,c,a+1,c+1,c)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
    L.a(toile(.04,false),'#f7f7f4',T(0,0,0),C.enduit);L.a(toile(-.04,true),'#ffffff',T(0,0,0),C.laque);
    for(let b=0;b<=nb;b++){const u=-U+b*lb,N=8,hP=t=>1.9*Math.sin(Math.min(1,t*1.15+.12)*Math.PI*.86)+.25;for(let i=0;i<N;i++){const a=i/N,c=(i+1)/N;barre(L,[u,yT(a),vT(a)],[u,yT(c),vT(c)],.13,NUITB);barre(L,[u,yT(a)-hP(1-a),vT(a)],[u,yT(c)-hP(1-c),vT(c)],.12,NUITB);barre(L,[u,yT(a),vT(a)],[u,yT(c)-hP(1-c),vT(c)],.07,BLEU,C.laque,5);barre(L,[u,yT(c),vT(c)],[u,yT(c)-hP(1-c),vT(c)],.07,BLEU,C.laque,5)}
      barre(L,[u,H,-77.5],[u,yT(.26)-hP(.74),vT(.26)],.24,NUITB);barre(L,[u,0,-87.2],[u,yT(0),vT(0)],.2,NUITB);if(b<nb)for(const t of[0,.35,.7,1])barre(L,[u,yT(t),vT(t)],[u+lb,yT(t),vT(t)],.09,BLEU,C.laque,5)}
    bloc(L,-U,F-1.4,U,-56.6);
    // en face : gradins decouverts, puis les marches blanches qui font le tour
    const E=[[-44,-30,BLEU],[-30,-16,'#f4f1ea'],[-16,0,BLEU],[0,16,BLEU],[16,30,'#f4f1ea'],[30,44,BLEU]];L.box(88,1.2,.3,0,0,50.9,BL,C.enduit);const[ve,ye]=gradins(L,{v0:51.2,y0:.8,n:12,h:.42,p:.82,s:1,secteurs:E,u0:-44,u1:44});L.box(88.4,ye+1.4,.35,0,0,ve+.1,BL,C.enduit);L.box(88.6,.4,.42,0,ye+1.1,ve+.1,BLEU,C.laque);for(const s of[-1,1])L.box(.35,ye*.55+1,ve-51.2,s*44.1,0,(ve+51.2)/2,BL,C.enduit);bloc(L,-44.2,50.7,44.2,ve+.3);
    const tour=(r0,r1,n=20)=>{const lim=Math.asin(44/r0);return[-1,1].map(s=>{const a=[],b=[];for(let i=0;i<=n;i++){const w=lerp(-lim,P2-.02,i/n);a.push([s*(D+Math.cos(w)*r0),Math.sin(w)*r0]);b.push([s*(D+Math.cos(w)*r1),Math.sin(w)*r1])}return[a,b]})};
    for(let i=0;i<4;i++)for(const[a,b]of tour(51.2+i*.95,52.15+i*.95)){const g=new THREE.ExtrudeGeometry(forme2([...a,...[...b].reverse()]),{depth:.55+i*.42,bevelEnabled:false});g.rotateX(-P2);L.a(g,i===3?BL:BETON,T(0,0,0),i===3?C.enduit:C.beton)}
    for(const[a,b]of tour(55,55.35)){for(let i=0;i<a.length-1;i++){const[p,q]=[a[i],a[i+1]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);L.box(l+.1,1.1,.3,(p[0]+q[0])/2,1.8,(p[1]+q[1])/2,BL,C.enduit,Math.atan2(-(q[1]-p[1]),q[0]-p[0]))}
      const c=tour(51.2,55.4)[a[3][0]>0?1:0];for(let i=0;i<c[0].length-1;i++)murs.push([...L.monde(...c[0][i]),...L.monde(...c[0][i+1]),...L.monde(...c[1][i+1]),...L.monde(...c[1][i])])}
    // tableau d'affichage, bancs, pylones
    {const u=-D-60;for(const q of[-4.5,4.5])barre(L,[u,0,q],[u,7,q],.22,'#c8cdd0');L.box(.6,6.2,13,u,5.2,0,'#1b2024',C.laque);texte(L,['COMORES','MORONI'],11,4.4,u+.36,8.3,0,{ry:P2,fg:'#ffd95e'});bloc(L,u-.4,-4.9,u+.4,4.9)}
    for(const s of[-1,1]){const u=s*13;L.box(8,.45,.5,u,0,-35.6,'#e8e8e4',C.laque);L.box(8.4,2.1,.06,u,.05,-36.1,'#9fc3d8',C.vitre);L.box(8.4,.06,1.5,u,2.1,-35.5,'#9fc3d8',C.vitre);bloc(L,u-4.2,-36.3,u+4.2,-35)}
    for(const[u,w]of[[-74,-62],[74,-62],[-74,60],[74,60]]){mat(L,u,w,33,Math.atan2(-u,-w));lampes.push([...L.monde(u*.55,w*.5)].flatMap((a,i)=>i?[MAL.y+16,a]:[a]))}
    // parvis et stationnement
    aire(L,R4(-64,-122,64,-83.6),.035,'#99968f',C.beton);aire(L,R4(-7,-122,7,-85),.05,'#c4bfb2',C.pave);for(const s of[-1,1])for(const r of[-94,-110])for(let i=0;i<=16;i++)ligne(L,s*(14+i*2.8),r-2.4,s*(14+i*2.8),r+2.4,.06,.1);
    for(const s of[-1,1])for(let i=0;i<4;i++){const[a,b]=L.monde(s*9.5,-90-i*9);L.a(Cy(.06,.09,8,6),'#d5d8d9',T(s*9.5,4,-90-i*9),C.laque);murs.push(petit(a,b,.12))}
    L.pose=[...L.monde(-46,-30),0];L.pose[2]=Math.atan2(L.monde(0,-70)[0]-L.pose[0],L.monde(0,-70)[1]-L.pose[1]);L.zone=rect(MAL,-116,-120,116,66);return L}
  // terrain d'entrainement en synthetique, a cote
  function entrainement(){const L=cadre(ENT,-52,-34,52,34);foot(L,92,56,{c1:'#3f8f3f',c2:'#398539',bord:3});cloture(L,-50,-32,50,32,2.4,'#4c86a8',[[-6,6]]);L.zone=rect(ENT,-54,-36,54,36);return L}
  // grillage : poteaux et lisses ; ouvertures sur le cote v=-d
  const cloture=(L,a,b,c,d,h,col,trous=[])=>{const cote=(u0,v0,u1,v1,tr)=>{const l=Math.hypot(u1-u0,v1-v0),n=Math.round(l/3.2);for(let i=0;i<n;i++){const s=i/n,e=(i+1)/n,m=lerp(u0,u1,(s+e)/2);if(tr&&trous.some(([x,y])=>m>x&&m<y))continue;const p=[lerp(u0,u1,s),lerp(v0,v1,s)],q=[lerp(u0,u1,e),lerp(v0,v1,e)];barre(L,[p[0],0,p[1]],[p[0],h,p[1]],.035,col,C.laque,5);for(const y of[.1,h*.5,h])barre(L,[p[0],y,p[1]],[q[0],y,q[1]],.022,col,C.laque,4);for(let k=1;k<6;k++)barreD(L,[lerp(p[0],q[0],k/6),0,lerp(p[1],q[1],k/6)],[lerp(p[0],q[0],k/6),h,lerp(p[1],q[1],k/6)]);const A=L.monde(...p),B=L.monde(...q),x=(v1-v0)/l*.06,z=-(u1-u0)/l*.06,O=L.monde(p[0]+x,p[1]+z),P=L.monde(q[0]+x,q[1]+z);murs.push([...A,...B,...P,...O])}};cote(a,b,c,b,1);cote(c,b,c,d);cote(c,d,a,d);cote(a,d,a,b)};

  // ---------- Beaumer : pelouse synthetique, deux tribunes couvertes a l'ouest, une longue a l'est, le terrain de basket bleu
  function beaumer(){const L=cadre(BEA,-60,-56,60,50),VT='#4d6b57',TO='#b7b293';foot(L,103,64,{c1:'#48704a',c2:'#436a45',bord:0});for(const r of[[-58,-38,-51.5,38],[51.5,-38,58,38],[-51.5,-38,51.5,-32],[-51.5,32,51.5,38]])aire(L,R4(...r),.055,'#416846',G.herbe);
    // tribune couverte : gradins de beton, poteaux, toit de tole incline
    const tribune=(u0,u1,v0,s,n,toit=TO)=>{const l=u1-u0,c=(u0+u1)/2;L.box(l,1.5,.25,c,0,v0,'#d9d5c6',C.enduit);for(const y of[1.75,2.15])L.box(l,.06,.06,c,y,v0,VT,C.laque);const[v,y]=gradins(L,{v0:v0+s*.2,y0:1.2,n,h:.42,p:.86,s,secteurs:[],u0,u1,sieges:false});L.box(l,y+3.6,.3,c,0,v+s*.2,'#cfcab9',C.enduit);const m=Math.round(l/5.5);for(let i=0;i<=m;i++){const u=u0+i*l/m;barre(L,[u,1.2,v0+s*1.4],[u,y+4.4,v0+s*1.4],.09,VT);barre(L,[u,y+4.5,v0-s*1.6],[u,y+3.4,v+s*.6],.1,VT);barre(L,[u,y+2.6,v0+s*1.4],[u,y+4.4,v0-s*1.2],.05,VT)}
      const w=Math.abs(v-v0)+3.4;L.a(Bx(l+1.6,.1,w),toit,T(c,y+4.1,(v0+v)/2-s*.4,0,-s*Math.atan2(1.1,w)*-1),C.tole);L.bloc(u0,Math.min(v0,v)-.2,u1,Math.max(v0,v)+.4)};
    tribune(21,55,-39,-1,10);tribune(-13.5,19.5,-39.5,-1,11);tribune(-22,34,38.6,1,7);tribune(-56,-27,39,1,8,'#dfe0da');
    // murs d'enceinte, avec les entrees
    const mur=(a,b,c,d,h=2.6)=>{const l=Math.hypot(c-a,d-b);L.box(l,h,.25,(a+c)/2,0,(b+d)/2,'#dcd8cb',C.enduit,Math.atan2(-(d-b),c-a));const n=Math.max(1,Math.round(l/6));for(let i=0;i<n;i++){const p=[lerp(a,c,i/n),lerp(b,d,i/n)],q=[lerp(a,c,(i+1)/n),lerp(b,d,(i+1)/n)],e=[(d-b)/l*.25,-(c-a)/l*.25];murs.push([...L.monde(...p),...L.monde(...q),...L.monde(q[0]+e[0],q[1]+e[1]),...L.monde(p[0]+e[0],p[1]+e[1])])}};
    mur(-58.4,-38,-58.4,-6);mur(-58.4,0,-58.4,38);mur(58.4,-38,58.4,38);mur(58.4,38,34.5,38);mur(58.4,-38,55.5,-38);mur(-58.4,38,-56,38);mur(-58.4,-38,-52,-38);mur(-46,-38,-14,-38);
    // panneaux le long de la touche et projecteurs
    for(const[u,v]of[[-50,-36.5],[50,-36.5],[-50,36.5],[50,36.5]]){L.a(Cy(.12,.2,16,8),'#b9bec0',T(u,8,v),C.laque);for(let i=0;i<4;i++)L.a(Bx(.8,.6,.3),'#fff6dc',T(u+(i-1.5)*.95,16.2,v,v<0?0:Math.PI,.5),C.interieur);const p=L.monde(u,v);murs.push(petit(p[0],p[1],.25))}lampes.push([...L.monde(0,0)].flatMap((a,i)=>i?[BEA.y+13,a]:[a]));
    texte(L,'STADE DE MORONI',12,1,-58.7,1.75,17,{ry:-P2,fg:'#1f5a3f',bg:'#efece1'});
    {const bl=(a,b,c,d)=>{L.box(Math.abs(c-a)||.2,1.5,Math.abs(d-b)||.2,(a+c)/2,0,(b+d)/2,'#4a8fbf',C.enduit);L.bloc(Math.min(a,c)-.1,Math.min(b,d)-.1,Math.max(a,c)+.1,Math.max(b,d)+.1)};bl(-53,-57,-22,-57);bl(-53,-57,-53,-46);bl(-53,-42,-53,-38.3);bl(-19.5,-57,-19.5,-40.5)}
    basket(L,-36.3,-47.4,28,15,'#4fb0dc','#d8583f',0,true);L.pose=[...L.monde(-40,20),0];L.pose[2]=Math.atan2(L.monde(20,-40)[0]-L.pose[0],L.monde(20,-40)[1]-L.pose[1]);L.zone=rect(BEA,-60,-57,60,40);return L}
  // terrain de basket : centre (u,v), longueur, largeur
  function basket(L,u,v,lu,lv,col,cle,ry=0,mur=false){const Q=T(u,0,v,ry),p=(a,b)=>{const q=new THREE.Vector3(a,0,b).applyMatrix4(Q);return[q.x,q.z]},l=(a,b,c,d,w=.07)=>ligne(L,...p(a,b),...p(c,d),.13,w),X=lu/2,Z=lv/2,sq=(a,b,c,d)=>[p(a,b),p(c,b),p(c,d),p(a,d)];aire(L,sq(-X-2.2,-Z-1.6,X+2.2,Z+1.6),.07,col,G.piste);for(const s of[-1,1]){const a=s*X,b=s*(X-5.8);aire(L,sq(Math.min(a,b),-2.45,Math.max(a,b),2.45),.1,cle,G.piste);l(a,-2.45,b,-2.45);l(a,2.45,b,2.45);l(b,-2.45,b,2.45);const c=p(b,0);arc(L,c[0],c[1],1.8,0,6.2832,.13,.07);const h=p(s*(X-1.58),0);arc(L,h[0],h[1],6.6,(s>0?P2:-P2)+ry+.06,(s>0?3*P2:P2)+ry-.06,.13,.07);
      // panneau sur potence
      const e=p(s*(X+1.5),0),f=p(s*(X-1.0),0),g=p(s*(X-1.3),0),n=p(s*(X-1.63),0);barre(L,[e[0],0,e[1]],[e[0],3.3,e[1]],.1,'#b33225');barre(L,[e[0],3.2,e[1]],[f[0],3.35,f[1]],.07,'#b33225');L.a(Bx(.05,1.05,1.8),'#f4f4f0',T(g[0]+s*.12,3.4,g[1],ry),C.laque);const t=new THREE.TorusGeometry(.225,.012,5,16);t.rotateX(P2);L.a(t,'#e2541f',T(n[0],3.05,n[1]),C.laque);for(let i=0;i<8;i++){const a=i/8*6.2832;barreD(L,[n[0]+Math.cos(a)*.22,3.05,n[1]+Math.sin(a)*.22],[n[0]+Math.cos(a+.4)*.13,2.62,n[1]+Math.sin(a+.4)*.13])}const w=L.monde(...e);murs.push(petit(w[0],w[1],.14))}
    const m=p(0,0);aire(L,Array.from({length:24},(_,i)=>[m[0]+Math.cos(i/24*6.2832)*1.8,m[1]+Math.sin(i/24*6.2832)*1.8]),.1,cle,G.piste);l(-X,-Z,X,-Z);l(-X,Z,X,Z);l(-X,-Z,-X,Z);l(X,-Z,X,Z);l(0,-Z,0,Z);L.panier=[...L.monde(...p(X-1.63,0))]}

  // ---------- terrains de quartier en terre battue : Ajao et Biskay, et les autres terrains de la carte
  const terre=(q,lu,lv,opt={})=>{const L=new Lieu(q.p,q.f,{y:q.y,c:[q.x,q.z]});L.x=q.x;L.z=q.z;L.B=T(q.x,q.y,q.z,q.f);L.zone=q.p;o.sol(q.p,opt.col||'#74604f',G.terre,.07);foot(L,lu,lv,{c1:'#000',code:null,bord:0,trait:'#b9aa96',y:.06,lignes:!!opt.lignes,poteau:opt.poteau||'#d9d6cc'});return L};
  function ajao(){const L=terre(AJA,88,45);// murette le long de la route
    for(const[a,b,c,d]of[[-45,24.5,-10,29],[10,29,34,29.5]]){L.box(Math.hypot(c-a,d-b),.5,.3,(a+c)/2,0,(b+d)/2,'#b5afa1',C.beton,Math.atan2(-(d-b),c-a))}L.pose=[...coin(AJA,-30,14),0];L.pose[2]=Math.atan2(coin(AJA,40,-6)[0]-L.pose[0],coin(AJA,40,-6)[1]-L.pose[1]);return L}
  function biskay(){const L=terre(BIS,58,34,{col:'#7d6350'});L.pose=[...coin(BIS,-20,12),0];L.pose[2]=Math.atan2(coin(BIS,28,-4)[0]-L.pose[0],coin(BIS,28,-4)[1]-L.pose[1]);return L}
  return{entrainement,malouzini,beaumer,ajao,biskay}}
// 4 : pas d'arbre, mais on y marche et on y roule
export function libererStades(L){for(const l of L){const p=l.zone;if(!p)continue;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}for(let x=a;x<=c;x+=3)for(let z=b;z<=d;z+=3)if(inPoly(p,x,z))occDisc(x,z,1,4)}}

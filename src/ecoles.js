// Les ecoles : lycee Said Mohamed Cheikh, groupe scolaire Fundi Abdoulhamid (GSFA), ecole francaise Henri Matisse.
// Contours releves sur la photo aerienne de 2017, couleurs et galeries d'apres les photos recentes.
import * as THREE from 'three';
import {W,ground,clamp,lerp,inPoly,occDisc} from './util.js';
import {plateau} from './stades.js';
const P2=Math.PI/2;
// une aile : [ax,az,bx,bz,largeur]. L'axe u va de A vers B ; la galerie est du cote s (+1 : v positif)
const LYC=[[-648.3,797.6,-687.7,886.3,9],[-649.8,782.8,-597.7,805.8,9.3],[-681.3,894.2,-647.3,907,9],[-721.4,904.7,-656.7,932,10.5],[-745.7,923.1,-669,952.5,9.5]];
const GSF=[[-716.2,1276.5,-655,1283.3,9.4],[-711.6,1281.5,-715.4,1316.2,10.4],[-721,1320.2,-654.5,1327.8,9]];
const MAT=[[-815,1392.6,-771,1398.3,12.5],[-815,1417.8,-771.7,1422.2,13],[-747.9,1400,-716,1403.8,13],[-752,1423.2,-704.3,1429,14]];
const boite=([ax,az,bx,bz,w],m=0)=>{const l=Math.hypot(bx-ax,bz-az),x=(bx-ax)/l,z=(bz-az)/l,h=w/2+m;return[[ax-x*m+z*h,az-z*m-x*h],[bx+x*m+z*h,bz+z*m-x*h],[bx+x*m-z*h,bz+z*m+x*h],[ax-x*m-z*h,az-z*m+x*h]].flat()};
export const ZONES_ECOLES=[...LYC,...GSF,...MAT].map(b=>boite(b,3)).concat([[-720,1268,-650,1276,-650,1336,-722,1330],[-748,1300,-721,1300,-721,1326,-748,1326],[-822,1385,-700,1396,-700,1436,-822,1430],[-717,1434,-705,1434,-705,1458,-717,1458],[-780,1434,-766,1434,-766,1449,-780,1449],[-690,783,-640,780,-600,800,-606,816,-650,800,-680,890,-700,885],[-698,835,-638,835,-638,897,-698,897],[-700,1402,-668,1402,-668,1450,-700,1450]]);
const cadre=(x,z,ux,uz,y)=>({x,z,f:Math.atan2(-uz,ux),y});
const CAMPUS=cadre(-668,846,-.406,.914,13.6),HAUTS=cadre(-698,922,.92,.39,14.4),PISTE=cadre(-728,790,-.42,.907,6.4),COUR=cadre(-690,1303,.994,.112,21.8),HM=cadre(-756,1412,.994,.115,22.2);
export function aplanirEcoles(){plateau(HAUTS,-48,-14,48,30,12);plateau(CAMPUS,-68,-14,48,44,16);plateau(PISTE,-56,-34,56,34,8);plateau(COUR,-55,-34,42,34,16);plateau(HM,-64,-26,92,34,16)}

export function outilsAile(o){const{Lieu,T,Bx,Cy,C,texte,sols:lesSols,murs,arcade}=o,G={...C,herbe:10,piste:12,terre:13};
  const E=(a,b,n)=>Array.from({length:n},(_,i)=>lerp(a,b,(i+.5)/n));
  // ---------- une aile de batiment scolaire
  function aile(b,{n=2,he=3.15,s=1,mur='#ece6d6',murG=null,toit='#a9bf9c',pans=2,garde='#4f8f97',porte='#7a5136',arcs=false,poteau='#e9e4d6',galerie=2.3,trav=3.6,vit='#8fa6ad',plat=false,gm=null,pente=.17}){const[ax,az,bx,bz,w]=b,q=cadre((ax+bx)/2,(az+bz)/2,(bx-ax)/Math.hypot(bx-ax,bz-az),(bz-az)/Math.hypot(bx-ax,bz-az)),L=new Lieu(boite(b),q.f),l=Math.hypot(bx-ax,bz-az),N=Math.max(1,Math.round(l/trav)),H=n*he,base=L.hi-L.lo+.9;L.y=L.hi+.16;L.B=T(L.x,L.y,L.z,q.f);
    const v0=-s*w/2,v1=s*(w/2-galerie),vc=(v0+v1)/2,wc=Math.abs(v1-v0),vg=s*w/2,ry=s>0?0:Math.PI,dos=s>0?Math.PI:0;
    L.box(l,base,w+.5,0,-base,0,'#a8a294',C.beton);L.box(l,H,wc,0,0,vc,mur,C.enduit);if(murG)L.box(l-.1,H,.05,0,0,v1+s*.02,murG,C.enduit);
    // dalles de galerie et nez de dalle
    for(let k=1;k<=n;k++)L.box(l+.1,.22,galerie+.15,0,k*he-.22,(v1+vg)/2+s*.05,'#ded9ca',C.beton);
    const us=E(-l/2,l/2,N),p=l/N;
    us.forEach((u,i)=>{for(let k=0;k<n;k++){const y=k*he;/* cote galerie : portes et fenetres ; dos : fenetres hautes */if(i%3===1){L.box(1.05,2.15,.08,u,y+.02,v1+s*.05,porte,C.laque)}else{L.box(p*.62,1.15,.07,u,y+1,v1+s*.05,vit,C.vitre);L.box(p*.68,.09,.16,u,y+.92,v1+s*.07,poteau,C.enduit)}
        L.box(p*.62,1.1,.07,u,y+1.25,v0-s*.05,vit,C.vitre);L.box(p*.7,.09,.22,u,y+2.42,v0-s*.1,poteau,C.enduit)}});
    // poteaux, garde-corps, arcs
    for(let i=0;i<=N;i++){const u=-l/2+i*p;for(let k=0;k<n;k++){if(arcs&&k===n-1)continue;L.box(.3,he,.3,clamp(u,-l/2+.15,l/2-.15),k*he,vg-s*.15,poteau,C.enduit)}const c=L.monde(u,vg-s*.15),r=.17;murs.push([c[0]-r,c[1]-r,c[0]+r,c[1]-r,c[0]+r,c[1]+r,c[0]-r,c[1]+r])}
    if(arcs)L.a(arcade(l,he-.02,N,{t:.28,o:.84,haut:.28}),poteau,T(0,(n-1)*he,vg-(s>0?0:0),ry),C.enduit);
    for(let k=1;k<n;k++){for(const y of[.12,.5,.98])L.box(l,.055,.05,0,k*he+y,vg-s*.12,garde,C.laque);for(const u of E(-l/2,l/2,N*7))L.det(.028,.9,.028,u,k*he+.1,vg-s*.12,garde,C.laque)}
    // toit : deux ou quatre pans de tole, debord
    const d=.75,hw=w/2+d,hl=l/2+d,hf=hw*2*pente+.35,r=pans===4?Math.min(hw,hl-.5):0;if(plat){L.box(l+.6,.5,w+.6,0,H,0,toit,C.beton);L.box(l+.7,.35,.18,0,H+.4,w/2+.2,poteau,C.enduit);L.box(l+.7,.35,.18,0,H+.4,-w/2-.2,poteau,C.enduit)}
    else{const P=[],q=(...t)=>P.push(...t.flat()),A=[-hl,0,hw],B=[hl,0,hw],D=[hl,0,-hw],F=[-hl,0,-hw],M=[-hl+r,hf,0],Q=[hl-r,hf,0];q(A,B,Q,A,Q,M,D,F,M,D,M,Q);if(pans===4)q(B,D,Q,F,A,M);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();L.a(g,toit,T(0,H+.06,0),C.tole);
      const g2=new THREE.BufferGeometry();const R=[];for(let i=0;i<P.length;i+=9)R.push(...P.slice(i,i+3),...P.slice(i+6,i+9),...P.slice(i+3,i+6));g2.setAttribute('position',new THREE.Float32BufferAttribute(R,3));g2.computeVertexNormals();L.a(g2,'#8d8a80',T(0,H+.02,0),C.enduit);
      if(pans===2)for(const e of[-1,1]){const t=new THREE.BufferGeometry(),z=w/2,y=hf*(z/hw),a=[[0,-.05,z],[0,-.05,-z],[0,hf*.985,0]];if(e<0)a.reverse();t.setAttribute('position',new THREE.Float32BufferAttribute(a.flat(),3));t.computeVertexNormals();L.a(t,mur,T(e*l/2,H,0),C.enduit)}
      L.box(l+1.4,.16,.05,0,H-.06,hw,'#dcd7c8',C.enduit);L.box(l+1.4,.16,.05,0,H-.06,-hw,'#dcd7c8',C.enduit)}
    // escalier au bout, dans la galerie
    L.bloc(-l/2,Math.min(v0,v1),l/2,Math.max(v0,v1));L.H=H;L.l=l;L.vg=vg;L.s=s;return L}
  // ajouter une aile a un lieu : on fond ses pieces dans le meme objet
  const fondre=(L,...A)=>{for(const a of A){for(const k of['K','D'])for(const n of['p','n','c','u'])for(const v of a[k][n])L[k][n].push(v)}return L};
  const plat=(q,pts,y,col,code)=>{const g=new THREE.ShapeGeometry(new THREE.Shape(pts.map(([u,v])=>new THREE.Vector2(u,-v))));g.rotateX(-P2);const K=lesSols(),i=K.u.length;K.add(g,col,T(q.x,q.y+y,q.z,q.f));for(let j=i;j<K.u.length;j+=2){K.u[j]=code;K.u[j+1]=q.y}};
  const R4=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  const trait=(q,a,b,c,d,w=.08,col='#e9e6da')=>{const l=Math.hypot(c-a,d-b)||1,x=(d-b)/l*w/2,z=-(c-a)/l*w/2;plat(q,[[a+x,b+z],[c+x,d+z],[c-x,d-z],[a-x,b-z]],.13,col,C.enduit)};
  const cercle=(q,u,v,r,n=28,a0=0,a1=6.2832)=>{let p=null;for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n),c=[u+Math.cos(a)*r,v+Math.sin(a)*r];if(p)trait(q,...p,...c);p=c}};
  const mat=(L,x,z)=>{const g=ground(x,z)-L.y,[u,v]=L.uv(x-L.x,z-L.z);L.a(Cy(.04,.06,7.5,8),'#dfe2e3',T(u,g+3.75,v),C.laque);murs.push([x-.1,z-.1,x+.1,z-.1,x+.1,z+.1,x-.1,z+.1]);return[u,g+6.9,v]};
  // mur de cloture entre des points du monde ; trous : portails
  const cloture=(L,P,{h=2.1,col='#e6dfcd',bas='#8f897b'}={})=>{for(let i=1;i<P.length;i++){const[a,b]=[P[i-1],P[i]];if(!a||!b)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/7)),A=Math.atan2(-(b[1]-a[1]),b[0]-a[0])-L.f;for(let k=0;k<n;k++){const x=lerp(a[0],b[0],(k+.5)/n),z=lerp(a[1],b[1],(k+.5)/n),g=ground(x,z)-L.y,[u,v]=L.uv(x-L.x,z-L.z);L.box(l/n+.02,h+.6,.2,u,g-.6,v,col,C.enduit,A);L.box(l/n+.02,.12,.32,u,g+h,v,'#d8d1bf',C.beton,A);L.box(l/n+.02,1,.24,u,g-.6,v,bas,C.beton,A)}const nx=(b[1]-a[1])/l*.12,nz=-(b[0]-a[0])/l*.12;murs.push([a[0]+nx,a[1]+nz,b[0]+nx,b[1]+nz,b[0]-nx,b[1]-nz,a[0]-nx,a[1]-nz])}};

  return{aile,fondre,plat,R4,trait,cercle,mat,cloture,portail:(...a)=>portail(...a)};
  // portail : (x,z), direction de sortie f, largeur
  function portail(L,x,z,f,w,nom,{pilier,code,porte,arche,h=3.3}){const g=ground(x,z)-L.y,[u,v]=L.uv(x-L.x,z-L.z),r=f-L.f,c=Math.cos(r),s=Math.sin(r),at=(a,b)=>[u+a*c+b*s,v-a*s+b*c];for(const e of[-1,1]){const[a,b]=at(e*(w/2+.55),0);L.box(1.1,h+.9,1.1,a,g-.6,b,pilier,code,r);L.box(1.35,.18,1.35,a,g+h+.3,b,'#d9d4c6',C.beton,r);const m=L.monde(a,b);murs.push([m[0]-.55,m[1]-.55,m[0]+.55,m[1]-.55,m[0]+.55,m[1]+.55,m[0]-.55,m[1]+.55]);
      // battant ouvert vers l'interieur
      const[a2,b2]=at(e*(w/2-.05),-1.5);L.box(.07,2.4,2.9,a2,g+.08,b2,porte,C.laque,r);for(const y of[.5,1.3,2.1]){const[a3,b3]=at(e*(w/2-.1),-1.5);L.box(.05,.07,2.8,a3,g+y,b3,'#dfe6ea',C.laque,r)}}
    const[a,b]=at(0,0);L.box(w+2.2,.95,.25,a,g+h+.55,b,arche,C.laque,r);texte(L,nom,Math.min(w+1.6,nom.length*.36),.62,a+s*.16,g+h+1.03,b+c*.16,{ry:r,fg:'#ffffff'})}
}
export function ecoles(o){const{Lieu,T,Bx,Cy,C,texte,sols:lesSols,murs,arcade,drapeaux}=o,G={...C,herbe:10,piste:12,terre:13},{aile,fondre,plat,R4,trait,cercle,mat,cloture,portail}=outilsAile(o);
  // ---------- lycee : longues ailes de trois niveaux, bleu clair, piste en terre et plateau de beton en contrebas
  function lycee(){const c={mur:'#c3d6df',poteau:'#e6ebea',garde:'#2d6da3',porte:'#2a639a'};const L=aile(LYC[0],{...c,n:3,s:-1,toit:'#8fae86'});
    fondre(L,aile(LYC[1],{...c,n:2,s:1,toit:'#d9c396',mur:'#dcd9cc'}),aile(LYC[2],{...c,n:1,s:-1,toit:'#6d4a3b',mur:'#d5d2c5'}),aile(LYC[3],{...c,n:3,s:-1,toit:'#ddd5c1'}),aile(LYC[4],{...c,n:1,s:-1,toit:'#cfc8bb',mur:'#d9d6ca'}));
    // piste, plateau, tableaux de basket
    const q=PISTE,ov=(a,b)=>{const p=[];for(let i=0;i<56;i++){const t=i/56*6.2832,C2=Math.cos(t),S=Math.sin(t);p.push([Math.sign(C2)*Math.pow(Math.abs(C2),.8)*a,Math.sign(S)*Math.pow(Math.abs(S),.8)*b])}return p};plat(q,ov(56,34),.04,'#6f5648',G.terre);plat(q,ov(50,28),.06,'#7a5e4c',G.terre);for(let i=1;i<4;i++){const p=ov(50+i*1.4,28+i*1.4);for(let k=0;k<56;k++)trait(q,...p[k],...p[(k+1)%56],.05,'#b9a893')}
    const q2={...q,x:-737.3,z:808.6};plat(q2,R4(-20.5,-16.5,20.5,16.5),.09,'#9d9a90',C.beton);for(const[a,b,e,d]of[[-19,-9.5,19,-9.5],[-19,9.5,19,9.5],[-19,-9.5,-19,9.5],[19,-9.5,19,9.5],[0,-9.5,0,9.5]])trait(q2,a,b,e,d);cercle(q2,0,0,1.8);for(const s of[-1,1])cercle(q2,s*19,0,6,16,s>0?P2:-P2,s>0?3*P2:P2);
    const M=(u,v)=>[q2.x+u*Math.cos(q2.f)+v*Math.sin(q2.f),q2.z-u*Math.sin(q2.f)+v*Math.cos(q2.f)];for(const s of[-1,1]){const[x,z]=M(s*20,0),[u,v]=L.uv(x-L.x,z-L.z),g=q2.y-L.y+.1,ry=q2.f-L.f;L.a(Cy(.08,.1,3.4,8),'#6d7880',T(u,g+1.7,v),C.laque);L.box(.06,1.05,1.8,u,g+2.9,v,'#e9e9e4',C.laque,ry);murs.push([x-.12,z-.12,x+.12,z-.12,x+.12,z+.12,x-.12,z+.12]);const[a,b]=M(s*20-s*.35,0),[u1,v1]=L.uv(a-L.x,b-L.z),t=new THREE.TorusGeometry(.225,.014,5,14);t.rotateX(P2);L.a(t,'#d8521f',T(u1,g+3.05,v1),C.laque)}
    // entree : deux piliers de lave noire, portes bleues, arche bleue
    portail(L,-592.5,812,Math.atan2(.97,.25),7,'LYCÉE SAÏD MOHAMED CHEIKH',{pilier:'#2b2a2a',code:C.lave,porte:'#2466a8',arche:'#1f5fa6'});
    const k=mat(L,-640,840);drapeaux.push({m:L.B.clone().multiply(T(k[0]+.95,k[1],k[2])),h:1.1});
    L.zones=[[-770,735,-690,735,-690,850,-770,850]];L.pose=[-640,858,0];L.pose[2]=Math.atan2(-670-L.pose[0],838-L.pose[1]);return L}
  // ---------- GSFA : blanc, deux niveaux, arcs a l'etage, garde-corps bleu-vert, cour plantee
  function gsfa(){const c={mur:'#efeee8',poteau:'#f6f5f0',garde:'#2f8d8d',porte:'#2f7f80',arcs:true,n:2};const L=aile(GSF[2],{...c,s:-1,toit:'#e4e7df'});fondre(L,aile(GSF[0],{...c,s:1,toit:'#cfd3a4'}),aile(GSF[1],{...c,s:-1,toit:'#cdd1a2'}),aile([-747,1310.7,-727,1312.9,20],{...c,arcs:false,n:1,he:4.6,galerie:.3,s:1,toit:'#b9c9b4',pente:.1}),aile([-661.2,1293.5,-663.8,1316.4,10.4],{...c,arcs:false,n:1,s:1,plat:true,toit:'#8f8c84'}));
    plat(COUR,R4(-22,-17,24,16),.03,'#6f6c66',G.terre);cloture(L,[[-653.3,1288.5],[-652.6,1292.3],0,[-651.6,1300.2],[-650.2,1323]],{col:'#eceae2'});portail(L,-652.1,1296.2,Math.atan2(.993,-.11),5.6,'G.S.F.A',{pilier:'#efeee8',code:C.enduit,porte:'#2f8d8d',arche:'#2f7f80',h:2.9});
    texte(L,'GROUPE SCOLAIRE FUNDI ABDOULHAMID',13,.7,...(()=>{const[x,z]=[-654.2,1327.8],[u,v]=L.uv(x-L.x,z-L.z);return[u-.0+.5,5.4,v]})(),{ry:P2,fg:'#c2417c'});const k=mat(L,-690,1300);drapeaux.push({m:L.B.clone().multiply(T(k[0]+.95,k[1],k[2])),h:1.1});L.pose=[-672,1296,0];L.pose[2]=Math.atan2(-711-L.pose[0],1300-L.pose[1]);return L}
  // ---------- ecole francaise Henri Matisse : plain-pied creme, portes brunes, toits clairs, plateau de sport
  function matisse(){const c={mur:'#eee3c4',poteau:'#f3ead2',porte:'#6b4227',garde:'#7a5136',n:1,he:3.4,toit:'#dfe4e2',pans:4,pente:.15};const L=aile(MAT[3],{...c,s:-1});fondre(L,aile(MAT[0],{...c,s:1}),aile(MAT[1],{...c,s:-1,toit:'#cfdccb'}),aile(MAT[2],{...c,s:1}),aile([-770,1410,-748,1412.4,17],{...c,s:1,he:3.9}),aile([-709.6,1398.4,-708.6,1411.6,13],{...c,s:-1,toit:'#7fa07d',pente:.24}),aile([-710.2,1437,-712.2,1455.5,8.8],{...c,s:1,toit:'#86ab86',pente:.24}),aile([-772.2,1435.6,-773.4,1447.2,9.5],{...c,s:-1,toit:'#86ab86',pente:.24}));
    // jardin rond devant l'entree, mats
    const j={x:-748,z:1441,f:HM.f,y:ground(-748,1441)},rond=(r,n=28)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*6.2832)*r,Math.sin(i/n*6.2832)*r]);plat(j,rond(5.4),.05,'#b7ad98',C.beton);plat(j,rond(4.8),.08,'#4f7a3e',G.herbe);const[ju,jv]=L.uv(j.x-L.x,j.z-L.z);for(let i=0;i<14;i++){const a=i/14*6.28,r=3.6,g=new THREE.IcosahedronGeometry(.42,1);L.a(g,i%2?'#4d7a36':'#b9473f',T(ju+Math.cos(a)*r,j.y-L.y+.35,jv+Math.sin(a)*r,0,i),C.enduit)}
    const k=mat(L,-747,1441);drapeaux.push({m:L.B.clone().multiply(T(k[0]+.95,k[1],k[2])),h:1.05});const f=mat(L,-749.2,1441);['#1c3f94','#f4f4f0','#c8202f'].forEach((h,i)=>L.box(.5,1,.03,f[0]-.3-i*.5,f[1]-.5,f[2],['#c8202f','#f4f4f0','#1c3f94'][2-i]&&h,C.laque));
    cloture(L,[[-778,1448.8],[-756.5,1450.6],0,[-748.5,1451.4],[-716.6,1457.5]],{h:2,col:'#eee6cf'});portail(L,-752.5,1451,Math.atan2(-.11,.993),6,'ÉCOLE HENRI MATISSE',{pilier:'#e9dfc3',code:C.enduit,porte:'#6b4227',arche:'#f1ead6',h:2.8});
    // plateau de basket
    const q=cadre(-685.5,1426,-.112,.994,ground(-685.5,1426)+.02);plat(q,R4(-18,-9.5,18,9.5),.06,'#5f5d5a',G.piste);for(const[a,b,e,d]of[[-14,-7.5,14,-7.5],[-14,7.5,14,7.5],[-14,-7.5,-14,7.5],[14,-7.5,14,7.5],[0,-7.5,0,7.5]])trait(q,a,b,e,d);cercle(q,0,0,1.8);for(const s of[-1,1])cercle(q,s*12.4,0,6.2,16,s>0?P2:-P2,s>0?3*P2:P2);L.zones=[[-696,1404,-674,1406,-677,1448,-698,1446]];L.pose=[-744,1448,0];L.pose[2]=Math.atan2(-756-L.pose[0],1412-L.pose[1]);return L}
  return{lycee,gsfa,matisse}}
export function libererEcoles(l){for(const L of l)for(const p of L.zones||[]){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}for(let x=a;x<=c;x+=3)for(let z=b;z<=d;z+=3)if(inPoly(p,x,z))occDisc(x,z,1,4)}}

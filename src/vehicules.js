// Les vehicules : silhouettes inspirees des modeles les plus vus aux Comores, sans nom ni logo de marque.
// Carrosserie « tendue » sur des sections (comme une coque de bateau) : nez et coins ronds, vraies ailes, vitres decoupees.
// Repere : z vers l'avant, x vers la gauche, y vers le haut, sol a y=0.
import * as THREE from 'three';
import {clamp,lerp} from './util.js';
import {Kit,T,M} from './modeles.js';
const Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Cy=(a,b,h,n=8,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o),Sp=(r,a=12,b=8,...k)=>new THREE.SphereGeometry(r,a,b,...k);
const P2=Math.PI/2,N='#1c1e20',NG='#2c2f32',CH='#c4c8cb',VI='#12161a',PNEU='#17181a';
const interp=(p,z)=>{if(z<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(z<=p[i][0]){const t=(z-p[i-1][0])/(p[i][0]-p[i-1][0]);return lerp(p[i-1][1],p[i][1],t)}return p[p.length-1][1]};
const PROF0=[[0,.86],[.08,.955],[.4,1],[.7,.99],[.9,.955],[1,.88]],PROFL=[[0,.87],[.4,1],[.85,.97],[1,.88]]; // largeur de la caisse selon la hauteur
export const MODELES={
  // petite citadine japonaise tres ronde, la reine des rues de Moroni
  puce:{L:3.75,w:1.69,r:.29,ax:[-1.22,1.24],yb:.2,haut:[[-1.875,.86],[-1.72,.97],[-.6,.97],[.7,.94],[1.2,.87],[1.6,.74],[1.875,.73]],cab:[[-1.79,.95],[-1.66,1.24],[-1.46,1.42],[-1.1,1.5],[-.5,1.53],[0,1.52],[.33,1.45],[1.14,.9]],kp:.8,
    vit:[[[-.12,1.0],[.86,.95],[.36,1.35],[.18,1.42],[-.08,1.44]],[[-1.02,1.03],[-.2,1.0],[-.16,1.44],[-.7,1.44],[-1.02,1.34]],[[-1.36,1.08],[-1.1,1.05],[-1.1,1.3],[-1.28,1.26]]],
    phare:[0.62, 0.42, 0.02, 0.09, 0.2],feu:[0.3, 0.5, 0, 0.33, 0.3],grille:[.5,.05,.56],prise:[.95,.13,.33],jante:0},
  // petite francaise des annees 2000, dos incline
  mina:{L:3.77,w:1.64,r:.285,ax:[-1.24,1.23],yb:.2,haut:[[-1.885,.8],[-1.76,.92],[-.6,.93],[.7,.9],[1.25,.82],[1.66,.67],[1.885,.66]],cab:[[-1.76,.9],[-1.5,1.16],[-1.28,1.33],[-.95,1.4],[-.45,1.42],[0,1.41],[.28,1.34],[1.04,.86]],kp:.79,
    vit:[[[-.15,.96],[.78,.92],[.3,1.26],[.12,1.33],[-.11,1.34]],[[-.98,.98],[-.23,.96],[-.19,1.34],[-.75,1.34],[-1.0,1.26]]],
    phare:[0.5, 0.34, 0.02, 0.1, 0.17],feu:[0.28, 0.5, 0.02, 0.2, 0.2],grille:[.34,.05,.53],prise:[1.0,.11,.31],bande:1,jante:0},
  // crossover francais recent, toit d'une autre couleur
  kapu:{L:4.12,w:1.78,r:.335,ax:[-1.29,1.31],yb:.25,haut:[[-2.06,.98],[-1.9,1.08],[-.7,1.03],[.8,1.0],[1.4,.94],[1.82,.82],[2.06,.79]],cab:[[-1.97,1.06],[-1.76,1.35],[-1.5,1.49],[-1.05,1.56],[-.5,1.58],[0,1.57],[.36,1.5],[1.22,.97]],kp:.8,toit:'#151719',
    vit:[[[-.12,1.09],[.9,1.02],[.4,1.4],[.2,1.48],[-.08,1.5]],[[-1.0,1.14],[-.2,1.09],[-.16,1.5],[-.75,1.49],[-1.02,1.4]],[[-1.42,1.24],[-1.09,1.16],[-1.1,1.37],[-1.32,1.33]]],
    phare:[0.55, 0.38, 0.03, 0.07, 0.15],feu:[0.42, 0.42, 0.03, 0.1, 0.13],grille:[1.0,.07,.76],prise:[.8,.17,.42],bas:.17,jante:1,jour:1},
  // 4x4 compact japonais, roue de secours a l'arriere
  ravi:{L:4.15,w:1.735,r:.355,ax:[-1.22,1.25],yb:.32,haut:[[-2.075,1.0],[-1.95,1.07],[.8,1.05],[1.45,1.0],[1.85,.9],[2.075,.89]],cab:[[-1.98,1.05],[-1.92,1.42],[-1.8,1.6],[-1.4,1.67],[-.5,1.69],[.08,1.67],[.36,1.6],[1.06,1.03]],kp:.84,
    vit:[[[-.1,1.12],[.8,1.09],[.38,1.5],[.2,1.58],[-.06,1.59]],[[-.98,1.13],[-.18,1.12],[-.14,1.59],[-.94,1.59]],[[-1.72,1.15],[-1.08,1.13],[-1.05,1.58],[-1.66,1.55]]],
    phare:[0.4, 0.46, 0.04, 0.15, 0.18],feu:[0.16, 0.6, 0, 0.42, 0.42],grille:[.62,.11,.82],prise:[.9,.13,.48],bas:.2,secours:1,barres:1,jante:1},
  // SUV coreen, vitres fines et calandre large
  tigri:{L:4.4,w:1.85,r:.36,ax:[-1.3,1.33],yb:.27,haut:[[-2.2,1.0],[-2.02,1.11],[-.6,1.08],[.8,1.02],[1.5,.97],[1.95,.87],[2.2,.86]],cab:[[-2.09,1.09],[-1.82,1.38],[-1.55,1.53],[-1.1,1.61],[-.4,1.64],[.05,1.62],[.42,1.54],[1.28,.99]],kp:.78,
    vit:[[[-.12,1.15],[.95,1.07],[.44,1.46],[.24,1.54],[-.08,1.56]],[[-1.05,1.2],[-.2,1.15],[-.16,1.56],[-.8,1.55],[-1.08,1.45]],[[-1.55,1.29],[-1.15,1.22],[-1.16,1.43],[-1.4,1.4]]],
    phare:[0.65, 0.42, 0.03, 0.07, 0.14],feu:[0.45, 0.4, 0.06, 0.1, 0.15],grille:[.92,.13,.81],prise:[1.05,.16,.43],bas:.13,barres:1,jante:1},
  // pick-up japonais double cabine
  mbeba:{L:5.0,w:1.76,r:.385,ax:[-1.46,1.52],yb:.42,haut:[[-2.5,1.06],[-.84,1.07],[-.8,1.07],[1.2,1.08],[1.75,1.02],[2.25,.94],[2.5,.93]],cab:[[-.82,1.06],[-.76,1.5],[-.62,1.68],[-.3,1.75],[.2,1.76],[.5,1.72],[.68,1.66],[1.32,1.06]],kp:.82,
    vit:[[[.12,1.14],[1.06,1.11],[.66,1.56],[.5,1.64],[.16,1.66]],[[-.66,1.15],[.04,1.14],[.08,1.66],[-.55,1.65]]],
    phare:[0.4, 0.46, 0.04, 0.16, 0.2],feu:[0.12, 0.66, 0.03, 0.42, 0.42],grille:[.8,.13,.86],prise:[1.0,.12,.55],bas:.12,benne:1,jante:1},
  // minibus, les taxis-brousse
  safari:{L:4.7,w:1.7,r:.32,ax:[-1.28,1.42],yb:.27,haut:[[-2.35,1.04],[-2.25,1.08],[1.45,1.06],[1.92,1.0],[2.2,.84],[2.35,.82]],cab:[[-2.31,1.05],[-2.27,1.6],[-2.18,1.86],[-1.9,1.95],[0,1.98],[.95,1.96],[1.22,1.86],[1.96,1.02]],kp:.86,
    vit:[[[.42,1.16],[1.5,1.12],[1.14,1.66],[1.0,1.76],[.46,1.77]],[[-.58,1.17],[.3,1.17],[.3,1.77],[-.58,1.77]],[[-1.5,1.17],[-.68,1.17],[-.68,1.77],[-1.5,1.77]],[[-2.14,1.17],[-1.6,1.17],[-1.6,1.77],[-2.1,1.74]]],
    phare:[0.3, 0.48, 0.06, 0.16, 0.19],feu:[0.14, 0.64, 0.06, 0.4, 0.4],grille:[.7,.09,.76],prise:[.9,.1,.4],galerie:1,jante:0},
  // berline japonaise des annees 90
  doyen:{L:4.35,w:1.69,r:.3,ax:[-1.27,1.31],yb:.22,haut:[[-2.175,.84],[-2.05,.95],[-1.3,.97],[.7,.93],[1.4,.85],[1.9,.74],[2.175,.7]],cab:[[-1.62,.95],[-1.2,1.24],[-.98,1.37],[-.6,1.43],[-.2,1.45],[.1,1.42],[.28,1.37],[1.05,.9]],kp:.78,
    vit:[[[-.12,1.0],[.8,.97],[.28,1.31],[.12,1.37],[-.08,1.38]],[[-.95,1.0],[-.2,1.0],[-.16,1.38],[-.62,1.36],[-.98,1.2]]],
    phare:[0.4, 0.36, 0.03, 0.1, 0.13],feu:[0.35, 0.42, 0.03, 0.12, 0.13],grille:[.55,.08,.69],prise:[1.0,.1,.38],bande:1,jante:0}};

// loin : meme silhouette, sans les details (4 fois plus legere)
export function auto(nom,{loin=false}={}){const PROF=loin?PROFL:PROF0;const o=MODELES[nom],K=new Kit,L2=o.L/2,W2=o.w/2,rr=o.r+.065,B='#ffffff';
  // ----- la caisse
  const larg=z=>{const e=L2-Math.abs(z),av=z>0,rc=av?.42:.26,m=av?.66:.8;return W2*(1-.045*(z/L2)**2)*(e<rc?lerp(m,1,Math.sqrt(Math.max(0,1-(1-e/rc)**2))):1)};
  const bouts=z=>{const e=L2-Math.abs(z),q=.2;return e<q?Math.sqrt(Math.max(0,1-(1-e/q)**2)):1};
  const yh=z=>{const t=interp(o.haut,z),m=lerp(o.yb,t,.5);return lerp(m+(t-m)*.7,t,bouts(z))},yl=z=>{const t=interp(o.haut,z),m=lerp(o.yb,t,.5);return lerp(m-(m-o.yb)*.72,o.yb,bouts(z))};
  const xA=(z,y)=>larg(z)*interp(PROF,clamp((y-yl(z))/(yh(z)-yl(z)),0,1));
  const arche=z=>{for(const a of o.ax){const d=Math.abs(z-a);if(d<=rr+1e-6)return o.r+Math.sqrt(Math.max(0,rr*rr-d*d))-.01}return 0};
  let zs=[];for(const e of loin?[0,.05,.22]:[0,.012,.04,.09,.15,.22,.32])zs.push(-L2+e,L2-e);const na=loin?4:10;for(const a of o.ax){for(let k=0;k<=na;k++)zs.push(a+rr*Math.cos(k*Math.PI/na));zs.push(a-rr-.004,a+rr+.004)}if(!loin){for(const p of o.haut)zs.push(p[0]);for(let z=-L2+.4;z<L2-.35;z+=.26)zs.push(z)}
  zs=zs.filter(z=>Math.abs(z)<=L2+1e-9).sort((a,b)=>a-b).filter((z,i,a)=>!i||z-a[i-1]>.0035);
  const anneau=z=>{const b=yl(z),h=yh(z),ar=arche(z),R=[];const q=PROF.map(([t])=>Math.max(b+(h-b)*t,ar));for(const y of q)R.push([xA(z,y),Math.min(y,h)]);R.push([xA(z,h)*.55,h+.014],[0,h+.02]);return[[0,q[0]],...R]};
  const nR=PROF.length+3,peau=(i0,i1,col,code,dx=0,ymax=9)=>{const P=[],I=[];zs.forEach((z,j)=>{const A=anneau(z);for(const s of[1,-1])for(let i=i0;i<=i1;i++){const[x,y]=A[i];P.push(s*(x+dx),Math.min(y,ymax),z)}});const m=i1-i0+1;for(let j=0;j<zs.length-1;j++)for(let q=0;q<2;q++)for(let i=0;i<m-1;i++){const a=(j*2+q)*m+i,b=a+1,c=a+2*m,d=c+1;q?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(n.getX(i)**2+n.getY(i)**2+n.getZ(i)**2<.5)n.setXYZ(i,Math.sign(P[i*3])||0,P[i*3]?0:1,0);K.piece(g,col,null,code)};
  peau(1,nR-1,B,M.peinture);peau(0,1,'#0d0d0e');
  if(o.bas&&!loin){const y=o.yb+o.bas,P=[],I=[];const Z=zs;Z.forEach(z=>{const b=Math.max(yl(z),arche(z)),t=Math.max(b+.055,Math.min(y,yh(z)-.1));for(const s of[1,-1])for(const v of[b,(b+t)/2,t])P.push(s*(xA(z,v)+.014),v,z)});for(let j=0;j<Z.length-1;j++)for(let q=0;q<2;q++)for(let i=0;i<2;i++){const a=j*6+q*3+i,b=a+1,c=a+6,d=c+1;q?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();K.piece(g,NG,null)}
  // bouts : deux faces fermees
  for(const s of[1,-1]){const z=s*L2,A=anneau(z),P=[],I=[],c=(A[0][1]+A[A.length-1][1])/2;P.push(0,c,z);const R=[...A.map(a=>[a[0],a[1]]),...A.slice(1,-1).reverse().map(a=>[-a[0],a[1]])];for(const a of R)P.push(a[0],a[1],z);for(let i=0;i<R.length;i++){const a=1+i,b=1+(i+1)%R.length;s>0?I.push(0,a,b):I.push(0,b,a)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();K.piece(g,B,null,M.peinture)}
  // ----- la cabine
  const cab=o.cab,y0=cab[0][1],y1=Math.max(...cab.map(p=>p[1])),wb=W2*.93,wt=W2*o.kp,hw=y=>lerp(wb,wt,Math.pow(clamp((y-y0)/(y1-y0),0,1),1.25)),toit=o.toit||B;
  const strip=(pts,mg,off,col,code,n0,n1)=>{const P=[],I=[];pts.forEach(([z,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nz=-(b[1]-a[1])/l*-1,ny=(b[0]-a[0])/l;const nZ=-(b[1]-a[1])/l,h=hw(y)-mg;for(const[k,q]of[[1,0],[.86,.02],[0,.034],[-.86,.02],[-1,0]]){const d=q+off;P.push(k*h,y+ny*d,z+nZ*d)}});for(let j=0;j<pts.length-1;j++)for(let i=0;i<4;i++){const a=j*5+i,b=a+1,c=a+5,d=c+1;I.push(a,b,c,b,d,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();K.piece(g,col,null,code)};
  strip(cab,0,0,toit,M.peinture);
  const face=(poly,off,col,code)=>{const s=poly.map(p=>new THREE.Vector2(p[0],p[1])),t=THREE.ShapeUtils.triangulateShape(s,[]);for(const q of[1,-1]){const P=[],I=[];for(const p of poly)P.push(q*(hw(p[1])+off),p[1],p[0]);for(const[a,b,c]of t){const A=poly[a],B=poly[b],D=poly[c],n=(B[1]-A[1])*(D[0]-A[0])-(B[0]-A[0])*(D[1]-A[1]);n*q>0?I.push(a,b,c):I.push(a,c,b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();K.piece(g,col,null,code)}};
  face(cab,0,o.toit?B:toit,M.peinture);if(o.toit)face(cab.filter(p=>p[1]>y1-.17).concat([]),.004,o.toit,M.peinture);
  if(loin)for(const v of o.vit)face(v,.012,VI,M.verre);else for(const v of o.vit){const cx=v.reduce((a,p)=>a+p[0],0)/v.length,cy=v.reduce((a,p)=>a+p[1],0)/v.length;face(v.map(p=>[cx+(p[0]-cx)*1.07,cy+(p[1]-cy)*1.08]),.007,N);face(v,.013,VI,M.verre)}
  const lp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],n=cab.length;strip([lp(cab[n-2],cab[n-1],.02),lp(cab[n-2],cab[n-1],.5),lp(cab[n-2],cab[n-1],.94)],.075,.01,VI,M.verre);
  {const a=cab[0],b=cab[1],c=cab[2];strip(o.benne||o.galerie||o.secours?[lp(a,b,.18),lp(a,b,.9)]:[lp(a,b,.12),lp(a,b,.95),lp(b,c,.75)],.12,.012,VI,M.verre)}
  if(loin){const h=interp(o.haut,L2)-.14,a=interp(o.haut,-L2)-.14;for(const s of[1,-1]){K.piece(Bx(.36,.13,.05),'#dfe5e4',T(s*(W2*.62),h,L2-.005,0,s*.25),M.phare);K.piece(Bx(.22,.2,.05),'#b3140e',T(s*(W2*.68),a,-L2+.005,0,s*-.25),M.feu);for(const z of o.ax){K.piece(Cy(o.r,o.r,.2,10),PNEU,T(s*(W2-.115),o.r,z,0,0,P2));K.piece(Cy(o.r*.6,o.r*.6,.012,8),'#8d9194',T(s*(W2-.008),o.r,z,0,0,P2))}K.piece(Bx(.12,.1,.1),B,T(s*(W2+.075),y0+.1,cab[cab.length-1][0]-.2),M.peinture)}
    K.piece(Bx(o.w*.6,.12,.03),N,T(0,o.prise[2],L2));K.piece(Bx(.46,.1,.02),'#f0c93a',T(0,.55,-L2-.012));if(o.secours)K.piece(Cy(.33,.33,.2,10),PNEU,T(-.06,.98,-L2-.08,P2));if(o.galerie)K.piece(Bx(1.24,.02,2.3),CH,T(0,y1+.12,-.75),M.chrome);if(o.benne)K.piece(Bx(o.w-.3,.03,1.56),'#17181a',T(0,1.082,-1.64));return K.geo()}
  // ----- details
  const cote=(z,y,d=0)=>xA(z,y)+d,trait=(z0,y0,z1,y1,e,col=NG,code)=>{const l=Math.hypot(z1-z0,y1-y0),zm=(z0+z1)/2,ym=(y0+y1)/2;for(const s of[1,-1])K.piece(Bx(.012,e,l),col,T(s*(cote(zm,ym)-.001),ym,zm,-Math.atan2(y1-y0,z1-z0)),code)};
  const portes=[...new Set(o.vit.slice(0,2).flatMap(v=>[Math.min(...v.map(p=>p[0])),Math.max(...v.map(p=>p[0]))]).map(z=>+z.toFixed(2)))].sort((a,b)=>a-b),pz=[portes[0]-.03,(portes[1]+portes[2])/2,portes[3]-.02];
  for(const z of pz){const h=interp(o.haut,z)-.05,b=Math.max(o.yb+(o.bas||.1)+.02,arche(z)+.02);if(h-b>.12)for(let k=0;k<3;k++){const a=lerp(b,h,k/3),c=lerp(b,h,(k+1)/3);for(const s of[1,-1])K.piece(Bx(.008,c-a,.011),'#2a2c2e',T(s*cote(z,(a+c)/2,.001),(a+c)/2,z,0,0,s*Math.atan2(cote(z,a)-cote(z,c),c-a)))}}
  for(const z of[pz[1]+.16,pz[0]+.17])for(const s of[1,-1]){const y=interp(o.haut,z)-.12;K.piece(Bx(.022,.028,.16),nom==='puce'||nom==='mina'?N:B,T(s*cote(z,y,.008),y,z),nom==='puce'||nom==='mina'?.99:M.peinture)}
  if(o.bande)trait(-1.0,.56,.95,.56,.05);
  {const zR=cab[n-1][0]-.2,yR=interp(o.haut,zR)+.1;for(const s of[1,-1]){K.piece(new THREE.CapsuleGeometry(.058,.085,4,10),B,T(s*(W2+.075),yR,zR,0,0,P2,[1,1,.8]),M.peinture);K.piece(Bx(.15,.1,.012),VI,T(s*(W2+.075),yR,zR-.055),M.verre);K.piece(Bx(.09,.03,.05),N,T(s*(W2-.02),yR-.035,zR))}}
  // phares, feux, calandre
  // une optique suit la courbe de la caisse : du flanc, autour du coin, jusque sur la face avant (ou arriere)
  const optique=(sg,[dz,xi,m0,hE,hI],inset,off,col,code,ya=0,yb=1)=>{const E=[],n1=9,n2=4;for(let i=0;i<=n1;i++)E.push([L2-dz+(dz)*Math.sin(i/n1*P2),null]);for(let i=1;i<=n2;i++)E.push([L2,i/n2]);const nE=E.length;for(const s of[1,-1]){const P=[],I=[];E.forEach(([z,k],i)=>{const u=i/(nE-1),t0=yh(sg*z)-m0,h=lerp(hE,hI,Math.sin(Math.min(1,u*1.25)*P2)),bord=Math.min(1,Math.min(u,1-u)*9+.25),m=t0-h/2,hh=(h/2)*Math.sqrt(bord)-inset;for(let j=0;j<=2;j++){const y=m+hh*lerp(1-2*ya,1-2*yb,j/2);let x=k===null?xA(sg*z,y):lerp(xA(sg*L2,y),xi,k);if(i===0)x=xA(sg*(z+inset),y);const c=k===null?clamp((L2-z)/.25,0,1):0;P.push(s*(x+off*c),y,sg*(z+off*(1-c)+(k!==null?0:0)))}});
    for(let i=0;i<nE-1;i++)for(let j=0;j<2;j++){const a=i*3+j,b=a+1,c=a+3,d=c+1;(s>0)===(sg>0)?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();K.piece(g,col,null,code)}};
  optique(1,o.phare,0,.007,'#23272a',M.verre);optique(1,o.phare,.014,.013,'#a9b4ba',M.chrome);{const[dz,xi,m0,hE,hI]=o.phare,y=yh(L2-.03)-m0-hI*.5,x=lerp(xA(L2,y),xi,.45);for(const s of[1,-1]){K.piece(Cy(hI*.36,hI*.36,.012,16),'#4a5054',T(s*x,y,L2+.012,P2),M.chrome);K.piece(Cy(hI*.27,hI*.27,.016,16),'#eef2ee',T(s*x,y,L2+.013,P2),M.phare)}}
  if(o.jour)for(const s of[1,-1])K.piece(Bx(.05,.2,.03),'#fff6de',T(s*W2*.66,.5,L2-.02,0,s*.5),M.phare);
  optique(-1,o.feu,0,.007,'#5c0b08',.99);optique(-1,o.feu,.012,.013,'#b3140e',M.feu,0,.62);optique(-1,o.feu,.012,.013,'#e6d9cf',M.chrome,.68,1);
  {const[a,b]=o.grille,y=yh(L2)-b/2-.025;K.piece(Bx(a,b,.03),N,T(0,y,L2));for(let k=0;k<3;k++)K.piece(Bx(a*.97,.011,.036),CH,T(0,y-b/2+b*(k+.5)/3,L2),M.chrome)}
  {const[a,b,y]=o.prise;K.piece(Bx(a,b,.05),'#101112',T(0,y,L2-.012));for(const s of[1,-1])K.piece(Cy(.045,.045,.04,10),CH,T(s*(a/2+.12),y,L2-.07,P2,0,0),M.chrome)}
  K.piece(Bx(.46,.095,.018),'#f4f4ee',T(0,o.prise[2]+o.prise[1]/2+.045,L2+.016));K.piece(Bx(.5,.11,.018),'#f0c93a',T(o.secours?.45:0,o.benne?.62:lerp(o.yb,interp(o.haut,-L2),.5),-L2-.012));
  K.piece(Bx(o.w*.72,.09,.05),NG,T(0,o.yb+.13,-L2-.004));K.piece(Cy(.025,.025,.12,7),CH,T(-.45,o.yb+.02,-L2+.03,P2),M.chrome);
  for(const s of[1,-1])K.piece(Bx(.018,.018,.52),N,T(s*.28,cab[n-1][1]+.035,cab[n-1][0]-.02,0,P2+s*.12));
  if(o.barres)for(const s of[1,-1]){K.piece(Cy(.017,.017,1.5,6),CH,T(s*(wt-.07),y1+.055,-.55,P2),M.chrome);for(const z of[-1.25,-.55,.15])K.piece(Bx(.03,.07,.05),NG,T(s*(wt-.07),y1+.02,z))}
  if(o.secours){K.piece(Cy(.33,.33,.2,18),PNEU,T(-.06,.98,-L2-.08,P2));K.piece(Cy(.27,.27,.215,14),B,T(-.06,.98,-L2-.08,P2),M.peinture)}
  if(o.benne){const h=1.07;K.piece(Bx(o.w-.3,.03,1.56),'#17181a',T(0,h+.012,-1.64));for(const s of[1,-1]){K.piece(Bx(.09,.06,1.6),B,T(s*(W2-.11),h+.02,-1.64),M.peinture);K.piece(Cy(.028,.028,.62,7),CH,T(s*(W2-.2),h+.3,-1.0,.25),M.chrome)}K.piece(Bx(o.w-.2,.06,.07),B,T(0,h+.02,-L2+.06),M.peinture);K.piece(Cy(.028,.028,o.w-.4,7),CH,T(0,h+.6,-.92,0,0,P2),M.chrome)}
  if(o.galerie){for(const s of[1,-1])K.piece(Cy(.016,.016,2.5,6),CH,T(s*.62,y1+.13,-.75,P2),M.chrome);for(let z=-1.9;z<.5;z+=.4){K.piece(Bx(1.26,.02,.03),CH,T(0,y1+.1,z),M.chrome);for(const s of[1,-1])K.piece(Bx(.02,.1,.02),CH,T(s*.62,y1+.07,z),M.chrome)}}
  for(const s of[1,-1])for(const z of o.ax)roue(K,s*(W2-.115),z,o.r,.2,o.jante,s);
  return K.geo()}
function roue(K,x,z,r,l,type,s){K.piece(Cy(r,r,l,20),PNEU,T(x,r,z,0,0,P2));const f=s*(l/2+.002);K.piece(Cy(r*.66,r*.66,l+.006,18),'#3a3d40',T(x,r,z,0,0,P2));
  if(type)for(let i=0;i<5;i++)K.piece(Bx(.02,r*.62,r*.17),'#b4b7ba',T(x+f,r+Math.cos(i*1.2566)*r*.33,z+Math.sin(i*1.2566)*r*.33,i*1.2566),M.chrome);
  else{K.piece(Cy(r*.6,r*.63,.014,16),'#a9adb0',T(x+f,r,z,0,0,P2),M.chrome);for(let i=0;i<7;i++)K.piece(Bx(.006,r*.13,r*.09),'#2b2d2f',T(x+f+s*.007,r+Math.cos(i*.8976)*r*.44,z+Math.sin(i*.8976)*r*.44,i*.8976))}
  K.piece(Cy(r*.14,r*.14,.022,10),CH,T(x+f+s*.004,r,z,0,0,P2),M.chrome)}

// ================= deux-roues vus de l'exterieur, avec leur conducteur (sans visage)
const tige=(K,a,b,r,col,code=.99,r2=r,n=8)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),l=d.length();const m=new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1));return K.piece(Cy(r2,r,l,n),col,m,code)};
const os=(K,a,b,r,col)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),l=d.length();return K.piece(new THREE.CapsuleGeometry(r,l,4,9),col,new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1)))};
const PEAU='#7a5038',CHEM='#f1ede2',JEAN='#2b3a55';
function buste(K,hanche,epaule,mains,casque){os(K,hanche,[0,epaule[1]-.05,epaule[2]],.135,CHEM);os(K,[-.13,epaule[1],epaule[2]],[.13,epaule[1],epaule[2]],.075,CHEM);
  for(const s of[1,-1]){const E=[s*.19,epaule[1],epaule[2]],m=[s*mains[0],mains[1],mains[2]],c=[s*(mains[0]+.05),(E[1]+m[1])/2-.09,(E[2]+m[2])/2-.03];os(K,E,c,.052,CHEM);os(K,c,m,.036,PEAU);K.piece(Sp(.045,8,6),PEAU,T(...m))}
  const y=epaule[1]+.26,z=epaule[2]+.05;tige(K,[0,epaule[1],epaule[2]],[0,y-.05,z],.05,PEAU);K.piece(Sp(.102,14,11),PEAU,T(0,y,z,0,0,0,[.86,1.14,.98]));
  if(casque){K.piece(Sp(.145,16,12,0,7,0,1.95),'#1f7a4d',T(0,y+.02,z-.005,-.12),M.peinture);K.piece(Sp(.147,14,6,P2-1,2,1.05,.6),VI,T(0,y+.02,z-.005),M.verre)}else K.piece(Sp(.108,12,8,0,7,0,1.45),'#15100d',T(0,y+.015,z-.02,-.18,0,0,[.9,1.12,1.02]))}
function roueFil(r,ep,col,n=16,jante=CH){const F=new Kit;F.piece(new THREE.TorusGeometry(r-ep,ep,8,30),col,T(0,0,0,0,P2));F.piece(new THREE.TorusGeometry(r-ep*2.1,ep*.45,6,30),jante,T(0,0,0,0,P2),M.chrome);for(let i=0;i<n;i++)F.piece(Bx(.004,(r-ep*2)*2,.004),CH,T(0,0,0,i*Math.PI/n),M.chrome);F.piece(Cy(.03,.03,.09,8),CH,T(0,0,0,0,0,P2),M.chrome);return F}
// renvoie un groupe : corps, guidon qui tourne, roues qui tournent, jambes du cycliste
export function veloExt(mat,pilote=true){const g=new THREE.Group(),me=K=>{const m=new THREE.Mesh(K.geo(),mat);m.castShadow=true;return m},r=.335,zr=-.52,zf=.58,G='#1f7a4d',K=new Kit;
  const pm=[0,.3,-.06],sel=[0,.86,-.24],dir=[0,.82,.36],dirb=[0,.68,.41];tige(K,pm,sel,.017,G,M.peinture);tige(K,[0,.78,-.21],dir,.017,G,M.peinture);tige(K,pm,dirb,.02,G,M.peinture);for(const s of[1,-1]){tige(K,pm,[s*.05,r,zr],.01,G,M.peinture);tige(K,[0,.76,-.2],[s*.05,r,zr],.009,G,M.peinture)}
  K.piece(Bx(.15,.05,.25),N,T(0,.9,-.26));K.piece(Bx(.13,.015,.36),CH,T(0,.74,-.55),M.chrome);for(const s of[1,-1])tige(K,[s*.06,.74,-.66],[s*.05,r,zr],.007,CH,M.chrome);K.piece(Cy(.095,.095,.012,18),CH,T(-.05,.3,-.06,0,0,P2),M.chrome);
  K.piece(new THREE.TorusGeometry(r+.03,.012,4,14,2.2),G,T(0,r,zr,0,P2,0).multiply(T(0,0,0,0,0,.6)),M.peinture);
  if(pilote)buste(K,[0,.98,-.24],[0,1.42,.02],[.3,1.02,.42],false);g.add(me(K));
  const bar=new THREE.Group(),A=new Kit;bar.position.set(0,0,.36);const q=(x,y,z)=>[x,y,z-.36];tige(A,q(0,.66,.415),q(0,1.0,.33),.016,CH,M.chrome);for(const s of[1,-1]){tige(A,q(s*.045,.67,.415),q(s*.05,r,zf),.012,G,M.peinture);tige(A,q(0,1.0,.33),q(s*.22,1.03,.36),.012,CH,M.chrome);tige(A,q(s*.22,1.03,.36),q(s*.32,1.01,.24),.014,N)}
  A.piece(Bx(.32,.2,.22),'#8a5a34',T(0,.86,.2));A.piece(Bx(.29,.02,.19),'#5d3a20',T(0,.955,.2));for(let i=0;i<4;i++)A.piece(new THREE.IcosahedronGeometry(.06,1),i%2?'#d98a2b':'#c9a63a',T(-.09+i*.06,.97,.17+i%2*.06));bar.add(me(A));
  const wf=me(roueFil(r,.02,PNEU)),wr=me(roueFil(r,.02,PNEU));wf.position.set(0,r,zf-.36);bar.add(wf);wr.position.set(0,r,zr);g.add(bar,wr);
  // jambes : cuisse et mollet, articules a chaque image
  const jambe=(l,ep,col,pied)=>{const J=new Kit;J.piece(new THREE.CapsuleGeometry(ep,l-.04,4,9),col,T(0,-l/2,0));if(pied)J.piece(Bx(.085,.06,.24),'#d9d6cf',T(0,-l-.01,.05));return me(J)};const jb=[];if(pilote)for(const s of[1,-1]){const c=jambe(.45,.075,JEAN),m=jambe(.44,.055,JEAN,1),pd=new Kit;pd.piece(Bx(.09,.02,.08),N,null);const p=me(pd);g.add(c,m,p);jb.push({s,c,m,p})}
  g.userData={bar,wf,wr,pivot:zr,pied(a){for(const j of jb){const t=a+(j.s>0?0:Math.PI),py=.3+Math.cos(t)*.165,pz=-.06+Math.sin(t)*.165,hx=j.s*.1,hy=.97,hz=-.24,ty=py+.09,tz=pz-.03,dy=ty-hy,dz=tz-hz,d=Math.min(.885,Math.hypot(dy,dz)),b=Math.atan2(dz,-dy),k=Math.acos(clamp((.45*.45+d*d-.44*.44)/(2*.45*d),-1,1)),u=b+k;j.c.position.set(hx,hy,hz);j.c.rotation.set(-u,0,0);const gy=hy-Math.cos(u)*.45,gz=hz+Math.sin(u)*.45;j.m.position.set(hx,gy,gz);j.m.rotation.set(-Math.atan2(tz-gz,gy-ty),0,0);j.p.position.set(j.s*.1,py,pz)}}};return g}
export function motoExt(mat,pilote=true){const g=new THREE.Group(),me=K=>{const m=new THREE.Mesh(K.geo(),mat);m.castShadow=true;return m},r=.3,zr=-.6,zf=.68,R='#b3221d',K=new Kit;
  tige(K,[0,.42,-.1],[0,.82,.4],.03,N);tige(K,[0,.42,-.1],[0,.74,-.35],.026,N);tige(K,[0,.72,-.7],[0,.76,.2],.024,N);for(const s of[1,-1]){tige(K,[s*.09,.38,-.1],[s*.09,r,zr],.022,NG);tige(K,[s*.12,.72,-.52],[s*.11,r+.03,zr],.02,CH,M.chrome);tige(K,[s*.12,.62,-.54],[s*.115,.4,-.585],.035,N)}
  K.piece(Bx(.24,.24,.3),'#5d6064',T(0,.42,.05),M.chrome);K.piece(Cy(.085,.085,.24,12),'#6d7074',T(0,.62,.12,.35),M.chrome);for(let i=0;i<5;i++)K.piece(Cy(.1,.1,.012,12),'#3b3d40',T(0,.55+i*.034,.1+i*.012,.35));K.piece(Cy(.1,.1,.28,14),'#4b4e52',T(0,.38,-.04,0,0,P2),M.chrome);
  tige(K,[-.1,.52,.22],[-.13,.3,.18],.022,CH,M.chrome);tige(K,[-.13,.3,.18],[-.15,.32,-.35],.024,CH,M.chrome);tige(K,[-.15,.32,-.35],[-.17,.42,-.95],.042,CH,M.chrome,.05);
  K.piece(Sp(1,16,12),R,T(0,.86,.2,.12,0,0,[.155,.14,.29]),M.peinture);K.piece(Bx(.02,.05,.3),'#f3ead2',T(.15,.86,.2,.12));K.piece(Bx(.02,.05,.3),'#f3ead2',T(-.15,.86,.2,.12));K.piece(Cy(.03,.03,.02,10),CH,T(0,1.0,.2),M.chrome);
  K.piece(new THREE.CapsuleGeometry(.12,.52,5,12),N,T(0,.8,-.42,P2-.05,0,0,[1,1,.55]));for(const s of[1,-1])K.piece(Bx(.03,.17,.26),R,T(s*.12,.66,-.28,0,0,s*.1),M.peinture);
  K.piece(new THREE.TorusGeometry(r+.05,.05,5,14,1.9),R,T(0,r,zr,0,P2,0).multiply(T(0,0,0,0,0,.75)),M.peinture);K.piece(Bx(.12,.07,.05),'#c1170f',T(0,.72,-.83),M.feu);K.piece(Bx(.18,.13,.012),'#f0c93a',T(0,.56,-.9,.3));
  if(pilote){buste(K,[0,.95,-.3],[0,1.42,-.08],[.33,1.06,.3],true);for(const s of[1,-1]){os(K,[s*.1,.9,-.28],[s*.19,.74,.12],.075,JEAN);os(K,[s*.19,.74,.12],[s*.17,.4,-.06],.056,JEAN);K.piece(Bx(.09,.07,.26),'#3a2a1e',T(s*.17,.34,-.02))}}
  g.add(me(K));const bar=new THREE.Group(),A=new Kit;bar.position.set(0,0,.44);const q=(x,y,z)=>[x,y,z-.44];for(const s of[1,-1]){tige(A,q(s*.085,.98,.4),q(s*.085,r,zf),.022,CH,M.chrome);tige(A,q(0,1.0,.38),q(s*.2,1.06,.36),.013,CH,M.chrome);tige(A,q(s*.2,1.06,.36),q(s*.38,1.04,.28),.017,N);tige(A,q(s*.2,1.06,.36),q(s*.27,1.24,.36),.006,N);A.piece(Sp(.06,10,7),N,T(s*.29,1.27,-.08,0,0,0,[1.1,.75,.4]));A.piece(Cy(.03,.03,.04,8),'#e08a1e',T(s*.17,.9,.0,P2))}
  A.piece(Cy(.095,.075,.12,16),N,T(0,.92,.05,P2));A.piece(Cy(.085,.085,.02,16),'#fff4d6',T(0,.92,.115,P2),M.phare);A.piece(new THREE.TorusGeometry(r+.05,.045,5,12,1.5),R,T(0,r,zf-.44,0,P2,0).multiply(T(0,0,0,0,0,1.0)),M.peinture);bar.add(me(A));
  const wf=me(roueFil(r,.042,PNEU,5)),wr=me(roueFil(r,.052,PNEU,5));wf.position.set(0,r,zf-.44);bar.add(wf);wr.position.set(0,r,zr);g.add(bar,wr);g.userData={bar,wf,wr,pivot:zr};return g}

// ================= vus de la place du conducteur
const mainSur=(K,m,s,sk='#8d6247')=>{const A=(q,c,n)=>K.add(q,c,m.clone().multiply(n));A(Sp(.045,12,9),sk,T(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let i=0;i<4;i++)A(new THREE.CapsuleGeometry(.0115,.034,3,7),sk,T(s*.02,.004,-.062+i*.023,0,0,s*.55));A(new THREE.CapsuleGeometry(.0125,.036,3,7),sk,T(-s*.022,.004,.012,P2,-s*.4,0))};
export function motoPoste(mat){const g=new THREE.Group(),bar=new THREE.Group(),K=new Kit,blk='#17181a',sl='#f1ede2',sk='#8d6247';
  for(const s of[-1,1]){tige(K,[0,-.03,.05],[s*.2,.03,.03],.013,CH,M.chrome);tige(K,[s*.2,.03,.03],[s*.4,.01,-.1],.013,CH,M.chrome);const h=T(s*.36,.018,-.075,0,s*-.55,0);K.add(Cy(.02,.02,.14,10),blk,h.clone().multiply(T(0,0,-.02,P2)));mainSur(K,h,s);K.add(Bx(.012,.012,.15),CH,h.clone().multiply(T(-s*.012,-.012,.07,.1,-s*.25)));
    K.add(Cy(.036,.075,.95,14),sl,T(s*.43,-.06,-.6,P2-.1,-s*.1,0));K.add(Cy(.03,.034,.06,10),sk,T(s*.38,.012,-.14,P2-.12,-s*.2,0));
    tige(K,[s*.24,.03,.0],[s*.3,.21,.02],.006,blk);K.piece(new THREE.CapsuleGeometry(.042,.055,4,12),blk,T(s*.33,.25,.012,0,0,P2,[1,1,.4]));K.piece(new THREE.CapsuleGeometry(.036,.05,2,12),'#9fb4c0',T(s*.33,.25,.0,0,0,P2,[1,1,.2]),M.verre);K.add(Cy(.018,.018,.05,8),'#2a2c2f',h.clone().multiply(T(-s*.03,.0,.07,P2)))}
  K.piece(Cy(.062,.055,.07,18),blk,T(-.075,.05,.11,-.95));K.piece(Cy(.055,.055,.074,18),'#e9e4d6',T(-.075,.051,.109,-.95));K.piece(Cy(.062,.055,.07,18),blk,T(.075,.05,.11,-.95));K.piece(Cy(.055,.055,.074,18),'#e9e4d6',T(.075,.051,.109,-.95));
  const aig=new THREE.Group();{const A=new Kit;A.add(Bx(.004,.002,.045),'#c1170f',T(0,0,.018));A.add(Cy(.008,.008,.006,8),blk,null);aig.add(new THREE.Mesh(A.geo(),mat));aig.position.set(.075,.076,.09);aig.rotation.x=-.95+P2-P2;}
  K.piece(Sp(.11,16,10),blk,T(0,-.03,.2,0,0,0,[1,.95,.7]));bar.add(new THREE.Mesh(K.geo(),mat),aig);bar.position.set(0,1.1,.62);
  const w=new THREE.Group(),F=new Kit;F.piece(new THREE.TorusGeometry(.26,.045,8,30),PNEU,T(0,0,0,0,P2));const wm=new THREE.Mesh(F.geo(),mat);w.add(wm);w.position.set(0,-.8,.42);bar.add(w);{const A=new Kit;A.piece(new THREE.TorusGeometry(.34,.05,6,14,1.5),'#b3221d',T(0,-.8,.42,0,P2,0).multiply(T(0,0,0,0,0,.95)),M.peinture);bar.add(new THREE.Mesh(A.geo(),mat))}
  const B=new Kit;B.piece(Sp(1,20,14),'#b3221d',T(0,.86,.2,.12,0,0,[.17,.15,.32]),M.peinture);B.piece(Cy(.032,.032,.02,14),CH,T(0,1.012,.2,.12),M.chrome);for(const s of[1,-1])os(B,[s*.12,.86,-.25],[s*.21,.74,.16],.08,JEAN);g.add(new THREE.Mesh(B.geo(),mat),bar);g.userData={bar,w,aig};return g}
// habitacle : volant a gauche, tableau de bord, montants, capot ; teinte = couleur de la carrosserie
export function autoPoste(mat,nom,teinte){const o=MODELES[nom],g=new THREE.Group(),K=new Kit,dy=o.haut[Math.floor(o.haut.length/2)][1]-.94,vx=.36,D='#24272a',D2='#34383c',W2=o.w/2,c=o.cab,F=c[c.length-1],R=c[c.length-2],yt=Math.max(...c.map(p=>p[1]));
  const zt=F[0]-.32; // bord du tableau de bord
  K.add(new THREE.CapsuleGeometry(.1,o.w-.52,5,14),D,T(0,.86+dy,zt,0,0,P2,[1,1,1.5]));K.add(Bx(o.w-.26,.02,.42),D,T(0,.94+dy,zt+.2,.08));K.add(Bx(o.w-.3,.3,.12),D2,T(0,.68+dy,zt+.02,.25));K.add(new THREE.CapsuleGeometry(.075,.24,5,12),D,T(vx,.965+dy,zt+.03,0,0,P2,[.8,1,1.3]));
  K.piece(Bx(.27,.075,.01),'#0d1114',T(vx,.955+dy,zt-.075,-.35),M.verre);for(const x of[-.09,.09]){K.add(Cy(.045,.045,.006,18),'#e9e4d6',T(vx+x,.957+dy,zt-.083,P2-.35))}
  K.piece(Bx(.2,.11,.012),'#0b0f12',T(0,.86+dy,zt-.155,-.15),M.verre);for(const x of[-.14,.14,-.62,.62])K.add(Bx(.09,.05,.012),'#0f1011',T(x,.88+dy,zt-.152,-.15));for(let i=0;i<3;i++)K.add(Cy(.018,.018,.02,10),'#0f1011',T(-.06+i*.06,.76+dy,zt-.13,P2-.15));
  // montants, haut de pare-brise, portes, retroviseurs
  const wb=W2*.93,wt=W2*o.kp;for(const s of[1,-1]){tige(K,[s*(wb-.05),F[1]+.0,F[0]-.04],[s*(wt-.05),R[1]-.0,R[0]-.03],.034,D2);tige(K,[s*(wt-.05),R[1],R[0]-.03],[s*(wt-.04),yt-.03,-.5],.04,D2);K.add(Bx(.07,.1,1.5),D,T(s*(W2-.09),o.haut[Math.floor(o.haut.length/2)][1]+.0,.1));K.add(Bx(.05,.5,1.5),D2,T(s*(W2-.08),.68+dy,.1));tige(K,[s*(wb-.04),1+dy,-.16],[s*(wt-.05),yt-.05,-.12],.04,D2);
    const yr=interp(o.haut,F[0]-.2)+.1;K.piece(new THREE.CapsuleGeometry(.062,.085,4,12),teinte,T(s*(W2+.09),yr,F[0]-.18,0,0,P2,[1,1,.75]),M.peinture);K.piece(new THREE.CapsuleGeometry(.052,.08,2,12),'#9fb4c0',T(s*(W2+.09),yr,F[0]-.212,0,0,P2,[1,1,.35]),M.verre);K.piece(Bx(.02,.02,.52),N,T(s*.28,F[1]+.05,F[0]+.0,0,P2+s*.1))}
  tige(K,[-(wt-.05),R[1]+.01,R[0]-.03],[wt-.05,R[1]+.01,R[0]-.03],.034,D2);K.add(Bx(wt*2,.03,1.1),'#cfcabd',T(0,yt-.02,R[0]-.6));for(const x of[vx,-vx])K.add(Bx(.34,.012,.14),'#bdb8ab',T(x,yt-.055,R[0]-.12,-.15));
  K.add(Bx(.02,.09,.02),D,T(0,R[1]-.03,R[0]+.0));K.add(Bx(.25,.065,.03),D,T(0,R[1]-.09,R[0]-.02,.1));K.piece(Bx(.235,.052,.006),'#8fa2ad',T(0,R[1]-.09,R[0]-.038,.1),M.verre);
  // capot
  {const P=[],I=[],zs=[];for(let i=0;i<=8;i++)zs.push(lerp(F[0]-.02,o.L/2-.08,i/8));for(const z of zs)for(let k=-4;k<=4;k++){const w=W2*(1-.045*(z/(o.L/2))**2)*(z>o.L/2-.42?lerp(.7,1,Math.sqrt(1-(1-(o.L/2-z)/.42)**2)):1)*.9;P.push(k/4*w,interp(o.haut,z)+.03-Math.abs(k/4)**4*.05,z)}for(let j=0;j<8;j++)for(let k=0;k<8;k++){const a=j*9+k,b=a+1,c2=a+9,d=c2+1;I.push(a,c2,b,b,c2,d)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();K.piece(q,teinte,null,M.peinture)}
  g.add(new THREE.Mesh(K.geo(),mat));
  const bar=new THREE.Group(),v=new Kit;v.add(new THREE.TorusGeometry(.185,.016,9,34),'#141516',null);for(const a of[0,Math.PI,-P2])v.add(Bx(.17,.035,.014),'#1b1c1e',T(Math.cos(a)*.09,Math.sin(a)*.09,0,0,0,a));v.add(new THREE.CapsuleGeometry(.05,.05,4,12),'#1b1c1e',T(0,0,-.004,0,0,P2,[1,1,.5]));
  for(const s of[1,-1]){const h=T(s*.18,.045,0,0,0,s*-.25).multiply(T(0,0,-.012,-P2,0,0));mainSur(v,h,s);tige(v,[s*.185,.03,-.05],[s*.27,-.16,-.42],.04,'#f1ede2',.99,.07)}
  const vm=new THREE.Mesh(v.geo(),mat);bar.add(vm);bar.position.set(vx,.88+dy,zt-.22);bar.rotation.x=.42;g.add(bar);
  const aig=new THREE.Group();{const A=new Kit;A.add(Bx(.003,.04,.003),'#c1170f',T(0,.016,0));aig.add(new THREE.Mesh(A.geo(),mat));aig.position.set(vx-.09,.957+dy,zt-.09);aig.rotation.x=-.35}g.add(aig);
  g.userData={volant:bar,aig,oeil:[vx,Math.min(yt-.2,1.2+dy),lerp(-.05,zt-.5,.55)]};return g}

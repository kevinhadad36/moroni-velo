// La marche et la course humaines, calculees : le pied d'appui est pose au sol et n'en bouge plus (talon, plat, pointe),
// la hanche et le genou s'en deduisent ; la jambe en l'air suit les courbes mesurees en laboratoire de la marche.
// Reperes : foulee 1.19 m a 1.0 m/s, 1.35 m a 1.32 m/s, 1.59 m a 1.87 m/s (Gait, PMC1866234) ;
// genou 20 deg a la reception, 60 deg en l'air, cheville de -20 a +10 deg (PMC555760) ; debattement hanche 43, genou 65, cheville 29 deg.
export const HA=.93,GE=.5,CH=.085,CU=HA-GE,MO=GE-CH,TAL=.06,BOU=.125; // hanche, genou, cheville ; cuisse, mollet ; talon et avant-pied par rapport a la cheville
const D=Math.PI/180,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,mi=(a,b,t)=>a+(b-a)*t,li=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
// longueur d'une foulee (deux pas) selon la vitesse
export const foulee=(v,c)=>mi(1.15*Math.pow(Math.max(v,.25),.46),2*v/mi(2.65,3.1,cl((v-2.2)/3.4,0,1)),c);
const appui=(v,c)=>c?mi(.4,.285,cl((v-2.2)/3.4,0,1)):mi(.65,.6,cl((v-.5)/1.5,0,1)); // part du cycle ou le pied touche le sol
// courbe lisse passant par des points [u,valeur]
const courbe=P=>u=>{let i=1;while(i<P.length-1&&u>P[i][0])i++;const a=P[i-1],b=P[i],z=P[i-2]||a,n=P[i+1]||b,h=b[0]-a[0],t=cl((u-a[0])/h,0,1),m0=(b[1]-z[1])/(b[0]-z[0])*h,m1=(n[1]-a[1])/(n[0]-a[0])*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*m0+(3*t2-2*t3)*b[1]+(t3-t2)*m1};
// reglages trouves en cherchant l'ecart le plus faible avec les courbes de reference (marche 1.35 m/s, course 3.5 m/s)
export const Q={mz:.067,mf:.16,mr:.618,mp:2.6,me:65.5,mt:21.8,mv:.019,mq:.286,mR:.999,cz:.0916,cf:.207,cr:.385,cp:2.2,ce:59.9,cv:.03,cq:.12,cR:.994,ct:10};
export const oublie=()=>{for(const k in H0)delete H0[k]};
// jambe en l'air, u de 0 (la pointe quitte le sol) a 1 (reception)
const VOL={m:{h:courbe([[0,0],[.25,16],[.5,29],[.72,33],[1,29]]),k:courbe([[0,40],[.14,56],[.27,62],[.45,54],[.68,27],[.88,6],[1,5]]),a:courbe([[0,-18],[.12,-17],[.35,-4],[.6,2],[1,1]])},
  c:{h:courbe([[0,-8],[.12,-9],[.35,14],[.6,45],[.78,54],[1,38]]),k:courbe([[0,20],[.18,56],[.4,104],[.55,103],[.75,66],[.9,26],[1,16]]),a:courbe([[0,-24],[.15,-20],[.45,-4],[1,4]])}};
// deux os : de la hanche (0,0) a la cheville (z,-y)
function ik(z,y){const d=Math.min(Math.hypot(z,y),(CU+MO)*.9995),k=Math.PI-Math.acos(cl((CU*CU+MO*MO-d*d)/(2*CU*MO),-1,1)),b=Math.acos(cl((CU*CU+d*d-MO*MO)/(2*CU*d),-1,1));return[Math.atan2(z,y)+b,k]}
// angle du pied (pointe en haut > 0) et position de la cheville pendant l'appui, s de 0 a 1
function pose(s,v,c,L,d){const am=cl(v/1.2,.25,1),t0=c?Q.ct*D:Q.mt*D*am,f=c?Q.cf:Q.mf,r=c?Q.cr:Q.mr,fin=-(c?Q.ce:Q.me)*D*Math.sqrt(am);
  const ph=s<f?t0*(1-li(0,1,s/f)):s<r?0:fin*Math.pow((s-r)/(1-r),c?Q.cp:Q.mp),z0=L*d*(.5-s)-(c?Q.cz*mi(.72,1.44,cl((v-2.2)/3.4,0,1)):Q.mz*am),q=ph>0?-TAL:BOU,C=Math.cos(ph),S=Math.sin(ph); // pivot : talon, puis avant-pied
  return{ph,z:z0+q-q*C-CH*S,y:CH*C-q*S}}
// hauteur de hanche au fil du cycle : la marche monte en milieu d'appui, la course descend
const vague=(t,v,c)=>c?-Q.cv*Math.cos(2*TAU*(t-Q.cq)):cl(v/1.35,0,1.25)*Q.mv*Math.cos(2*TAU*(t-Q.mq));
const H0={};
function haut(v,c){const q=Math.round(v*10)/10,K=q+(c?'c':'m');if(H0[K])return H0[K];const L=foulee(q,c),d=appui(q,c);let h=9;for(let s=0;s<=1.001;s+=.025){const P=pose(s,q,c,L,d),R=(CU+MO)*(c?Q.cR:Q.mR);h=Math.min(h,P.y+Math.sqrt(Math.max(.05,R*R-P.z*P.z))-vague(s*d,q,c))}return H0[K]=Math.min(h,c?HA-.035:HA-.006)}
const hl=(v,c)=>{const a=Math.floor(v*10)/10,f=(v-a)*10;return mi(haut(a,c),haut(a+.1,c),f)};
// une jambe : t dans le cycle (0 = reception du pied) ; rend [hanche, genou, cheville] en radians, flexion > 0
function jambe(t,v,c,H,oy,oz){t-=Math.floor(t);const L=foulee(v,c),d=appui(v,c),bas=s=>{const P=pose(s,v,c,L,d),T=s*d,[h,k]=ik(P.z-oz,H+vague(T,v,c)+oy-P.y);return[h,k,P.ph-h+k]};
  if(t<d)return bas(t/d);const u=(t-d)/(1-d),V=c?VOL.c:VOL.m,A=bas(1),B=bas(0),am=c?mi(.72,1,cl((v-2.2)/3,0,1)):cl(v/1.3,.35,1.12),R=[V.h(u)*D*am,V.k(u)*D*am,V.a(u)*D*am],w=1-li(0,1,u);
  const e0=[V.h(0)*D*am,V.k(0)*D*am,V.a(0)*D*am],e1=[V.h(1)*D*am,V.k(1)*D*am,V.a(1)*D*am];for(let i=0;i<3;i++)R[i]+=(A[i]-e0[i])*w+(B[i]-e1[i])*(1-w);
  // la pointe et le talon ne raclent jamais
  const hy=H+vague(t,v,c)+oy;for(let n=0;n<5;n++){const f=R[0]-R[1]+R[2],y=hy-CU*Math.cos(R[0])-MO*Math.cos(R[0]-R[1])-CH*Math.cos(f),bas2=Math.min(y+(BOU+.05*li(.02,.35,u))*Math.sin(f),y-TAL*Math.sin(f)),m=.012*Math.min(1,Math.min(u,1-u)*8);if(bas2>=m-.0005)break;const e=m-bas2;R[0]+=e*.9;R[1]+=e*2.6;R[2]+=e*1.2}
  return R}
// pose complete : ecrit dans o les angles du corps ; ph de 0 a 2 pi, v en m/s, c part de course 0..1
export const vide=()=>({y:HA,x:0,lac:0,liste:0,dos:0,dosy:0,dosz:0,tete:0,tetey:0,j:[[0,0,0,0],[0,0,0,0]],o:[[0,0],[0,0]],b:[[0,0,0,0],[0,0,0,0]]});
export function allure(o,ph,v,c,t=0,style=1){
  if(c>0&&c<1){const a=allure(vide(),ph,v,0,t,style),b=allure(vide(),ph,v,1,t,style);return melange(o,a,b,c)}
  const T=ph/TAU,m=li(.04,.55,v);if(v<.04&&!c){return debout(o,t,style)}
  const w=Math.max(v,.3),r=c>0?1:0,S=Math.sin(ph),C=Math.cos(ph),am=cl(w/1.35,.35,1.2),H=hl(w,r);
  // bassin : tourne vers la jambe qui avance, descend du cote de la jambe en l'air ; epaules a l'inverse
  o.lac=(r?7:4.6)*D*am*Math.cos(ph-.15);o.liste=(r?4.5:4)*D*am*Math.sin(ph+.25);o.x=(r?.008:.02)*am*Math.sin(ph-.1);
  for(let i=0;i<2;i++){const s=i?-1:1,oz=-s*.09*Math.sin(-o.lac),oy=s*.09*Math.sin(o.liste)*.6;o.o[i][0]=oy;o.o[i][1]=oz;const q=jambe(T+(i?.5:0),w,r,H,oy,oz);o.j[i][0]=q[0];o.j[i][1]=q[1];o.j[i][2]=q[2];o.j[i][3]=-o.x/.9-s*(r?.05:.032)}
  o.y=H+vague(T-Math.floor(T),w,r);
  o.dos=(r?mi(6,10,cl((w-2.2)/3.4,0,1)):2.5+am)*D+Math.cos(ph*2)*.012*(r?1:.6);o.dosy=-(r?13:7)*D*am*Math.cos(ph-.25);o.dosz=-o.liste*.75;o.tete=-o.dos*.75;o.tetey=-o.dosy*.9;
  for(let i=0;i<2;i++){const s=i?-1:1,k=Math.cos(ph-.3+(i?Math.PI:0)),f=.5-.5*k; // le bras va avec la jambe opposee ; f=1 : bras devant
    const b=o.b[i];if(r){b[0]=mi(-48,24,f)*D*mi(.7,1,cl((w-2.2)/3,0,1))*style;b[3]=mi(84,104,f)*D;b[2]=.13+.05*f;b[1]=-.28*f-.1}else{b[0]=mi(-21,13,f)*D*am*style;b[3]=(12+(6+18*f)*am)*D;b[2]=.085;b[1]=-.12}}
  if(m<1&&!r)melange(o,debout(vide(),t,style),o,m);return o}
// debout : le poids sur une jambe puis l'autre, la respiration
export function debout(o,t,style=1){const p=Math.sin(t*.32+style*9),q=li(-.55,.55,p)*2-1,re=Math.sin(t*1.5+style*5);
  o.y=HA-.012;o.x=q*.018;o.lac=q*.05;o.liste=q*.045;for(let i=0;i<2;i++){const s=i?-1:1,l=cl(-q*s,0,1),oy=s*.09*Math.sin(o.liste)*.6;o.o[i][0]=oy;o.o[i][1]=0;const[h,k]=ik((i?-.03:.035)+l*.03,o.y+oy-CH);o.j[i][0]=h;o.j[i][1]=k;o.j[i][2]=k-h;o.j[i][3]=-o.x/.9+s*.018}
  o.dos=.03+re*.006;o.dosy=-q*.03;o.dosz=-o.liste*.8;o.tete=-.02-re*.004;o.tetey=Math.sin(t*.21+style*3)*.22;for(let i=0;i<2;i++){const b=o.b[i];b[0]=.02+re*.008;b[1]=-.15;b[2]=.075+.01*re;b[3]=.24}return o}
export function melange(o,a,b,k){for(const n of['y','x','lac','liste','dos','dosy','dosz','tete','tetey'])o[n]=mi(a[n],b[n],k);for(let i=0;i<2;i++){for(let j=0;j<4;j++){o.j[i][j]=mi(a.j[i][j],b.j[i][j],k);o.b[i][j]=mi(a.b[i][j],b.b[i][j],k)}for(let j=0;j<2;j++)o.o[i][j]=mi(a.o[i][j],b.o[i][j],k)}return o}
// position des points du pied dans le repere du corps (pour les controles et les ombres)
export function pied(o,i){const[h,k,a]=o.j[i],y=o.y+o.o[i][0]-CU*Math.cos(h)-MO*Math.cos(h-k),z=o.o[i][1]+CU*Math.sin(h)+MO*Math.sin(h-k),f=h-k+a,c=Math.cos(f),s=Math.sin(f);return{cheville:[z,y],talon:[z-TAL*c+CH*s,y-CH*c-TAL*s],pointe:[z+BOU*c+CH*s,y-CH*c+BOU*s]}}
export const deux=ik;
// assis (velo, moto, voiture) : bassin fixe, chevilles et mains posees la ou on le demande (repere du bassin ; x a gauche, z devant)
const AV=.29,MA=.3;
export function assis(o,{dos,tete=0,pieds,mains,coude=.55,liste=0}){o.y=HA;o.x=o.lac=0;o.liste=liste;o.dos=dos;o.dosy=0;o.dosz=-liste*.6;o.tete=tete;o.tetey=0;
  for(let i=0;i<2;i++){const s=i?-1:1,[px,py,pz,pa]=pieds[i];o.o[i][0]=o.o[i][1]=0;const[h,k]=ik(pz,-(py-CH));o.j[i][0]=h;o.j[i][1]=k;o.j[i][2]=pa+k-h;const l=Math.hypot(pz,py);o.j[i][3]=Math.asin(cl((px-s*.09)/Math.max(.3,-py+.0),-.8,.8));
    // epaule apres l'inclinaison du dos
    const ey=1.425-1.02,ez=.006,C=Math.cos(dos),S=Math.sin(dos),sx=s*.182,sy=1.02-HA+ey*C-ez*S,sz=-.01+ey*S+ez*C,[mx,my,mz]=mains[i],tr=Math.min(1,.585/Math.hypot(mx-sx,my-sy,mz-sz)),dx=(mx-sx)*tr,dy0=(my-sy)*tr,dz0=(mz-sz)*tr,dy=dy0*C+dz0*S,dz=dz0*C-dy0*S;
    const d=cl(Math.hypot(dx,dy,dz),.12,(AV+MA)*.998),kk=Math.PI-Math.acos(cl((AV*AV+MA*MA-d*d)/(2*AV*MA),-1,1)),wy=-AV-MA*Math.cos(kk),wz=MA*Math.sin(kk),a=-s*coude,w=[wz*Math.sin(a),wy,wz*Math.cos(a)],R=Math.hypot(w[1],w[2]),f=Math.atan2(w[1],w[2]),g=Math.acos(cl(dz/R,-1,1));let b=null;
    for(const q of[f+g,f-g]){const y=w[1]*Math.cos(q)-w[2]*Math.sin(q),z=Math.atan2(dy,dx)-Math.atan2(y,w[0]),zz=Math.atan2(Math.sin(z),Math.cos(z)),qq=Math.atan2(Math.sin(q),Math.cos(q)),n=Math.abs(zz)*1.5+Math.abs(qq);if(!b||n<b[0])b=[n,-qq,zz]}
    const B=o.b[i];B[0]=b[1];B[1]=-coude;B[2]=s*b[2];B[3]=kk}return o}

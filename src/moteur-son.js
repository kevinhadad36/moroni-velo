// Le son d'un moteur, calcule echantillon par echantillon (aucun enregistrement) :
// chaque cylindre lache sa bouffee dans son tuyau, les tuyaux se rejoignent, resonnent dans la ligne d'echappement,
// puis passent dans le silencieux. A cote : l'air aspire, la mecanique, le turbo, les petards au lever de pied.
// La classe ne depend de rien d'autre : elle est recopiee telle quelle dans le fil audio du navigateur.
export class Moteur{
  constructor(fs,P){this.fs=fs;this.P=P;const n=P.cyl.length;this.n=n;this.ph=0;this.gr=305419896;
    this.r=this.rc=P.ral;this.g=this.gc=0;this.pp=new Float64Array(n);this.am=new Float64Array(n).fill(1);this.mis=P.cyl.map((_,i)=>1+(P.inegal||.05)*[.9,-1,.35,-.6][i%4]);
    // tuyaux : aller-retour de l'onde, en echantillons
    this.B=2048;this.ru=P.cyl.map(()=>new Float32Array(2048));this.rl=P.cyl.map((_,i)=>Math.max(4,Math.round(2*P.tub[i%P.tub.length]/480*fs)));
    this.rf=new Float64Array(n);this.e1=new Float64Array(n);this.e2=new Float64Array(n);this.bn=0;this.li=new Float32Array(4096);this.ll=Math.min(4000,Math.round(2*P.ligne/440*fs));this.l2=Math.min(4000,Math.round(2*P.ligne*.37/440*fs));this.lf=0;
    this.ai=new Float32Array(2048);this.al=Math.round(fs/(2*P.adm));this.af=0;this.w=0;
    this.y1=this.h1=this.s1=this.s2=this.a1=this.b1=this.t1=0;this.pop=0;this.pe=0;this.leve=0;this.tic=0;this.cog=0;this.spool=0;this.tp=0;this.pu=0;this.puf=0;this.dem=0;this.dp=0;this.gm=0;this.gv=0;this.gp=0;
    this.res=(P.clac||[2300,3700,5200]).map(f=>{const w=2*Math.PI*f/fs,q=Math.exp(-Math.PI*f/9/fs);return{a:2*q*Math.cos(w),b:q*q,y:0,z:0,k:1-q}});
    this.pr={x:0,y:0};this.kr=1-Math.exp(-1/(.02*fs));this.kg=1-Math.exp(-1/(.014*fs));this.kh=Math.exp(-2*Math.PI*(P.coupe||140)/fs)}
  // rc : tours par minute ; gc : gaz 0..1 ; v : vitesse des roues (sifflement de boite) ; dem : demarreur
  regle(m){if(m.r!==undefined)this.rc=m.r;if(m.g!==undefined)this.gc=m.g;if(m.v!==undefined)this.gv=m.v;if(m.sif!==undefined)this.gm=m.sif;if(m.dem!==undefined)this.dem=m.dem;if(m.purge)this.pu=m.purge}
  rend(E,A,N){const P=this.P,fs=this.fs,n=this.n,M=2047,ML=4095,TAU=6.283185307179586,cyl=P.cyl,dies=P.diesel||0,max=P.max;let{ph,r,g,w,gr}=this;
    const q0=r/max,k1=Math.exp(-1/((P.bouffee||.0011)*fs)),k2=Math.exp(-1/((.00034-.0002*g)*fs)),fc=P.sil*(.42+.38*g+.55*q0*(.4+.6*g)),kc=1-Math.exp(-TAU*fc/fs),dr=P.rage*(.7+.9*g),ge=(.85+.15*g)*Math.pow(Math.max(.05,q0),-.55)*.8*P.vol/Math.sqrt(dr);
    for(let k=0;k<N;k++){
      r+=(this.rc-r)*this.kr;g+=(this.gc-g)*this.kg;const d=r/120/fs;ph+=d;if(ph>=1)ph-=1;
      gr^=gr<<13;gr^=gr>>>17;gr^=gr<<5;const bl=gr*4.656612873e-10; // bruit blanc -1..1
      const rr=r/max,tour=.35+.65*rr;let ligne=0,adm=0;this.bn+=(bl-this.bn)*.25;const br=this.bn*2.2;
      if(g>.25)this.leve=1;else this.leve*=1-1/(1.1*fs);
      for(let i=0;i<n;i++){let p=ph+cyl[i];if(p>=1)p-=1;
        if(p<this.pp[i]){ // nouveau cycle : aucune explosion n'est tout a fait pareille
          gr^=gr<<13;gr^=gr>>>17;gr^=gr<<5;const h=gr*4.656612873e-10;this.am[i]=this.mis[i]*(1+h*(P.jeu||.08)*(1.6-rr));
          this.cog=(.55+.45*Math.abs(h))*(dies?dies*(1.15-.45*rr):.12+.3*g*rr);
          if(P.petard&&g<.1&&rr>.42&&this.leve>.06&&this.leve<.985){gr^=gr<<13;gr^=gr>>>17;gr^=gr<<5;const z=gr*4.656612873e-10*.5+.5;if(z<P.petard*(.2+.8*this.leve)*26*120/r/n)this.pop=(.7+z*2.6)*(.5+.5*rr)}}
        if(p>.2&&this.pp[i]<=.2)this.e1[i]=this.e2[i]=1;this.pp[i]=p;let x=(this.e1[i]-this.e2[i])*1.7*this.am[i]*(.3+.7*g);this.e1[i]*=k1;this.e2[i]*=k2;
        if(p>.25&&p<.5)x+=.16*Math.sin((p-.25)*12.566370614)*tour;x*=1+br*(P.souffle||.3)*tour;
        if(p>.5&&p<.8)adm-=Math.sin((p-.5)*10.471975512)*(.07+.93*g)*(1+br*.4);
        if(Math.abs(p-.12)<d||Math.abs(p-.47)<d||Math.abs(p-.83)<d)this.tic=1;
        const R=this.ru[i],l=this.rl[i];this.rf[i]+=(R[(w-l)&M]-this.rf[i])*.34;const y=x-(P.tubr||.42)*this.rf[i];R[w&M]=y;ligne+=y}
      // petard : petite detonation dans le tuyau chaud
      if(this.pop>.001){this.pe+=(this.pop-this.pe)*.09;this.pop*=1-1/(.0035*fs);ligne+=this.pe*(1.1+bl*1.6)}else this.pe*=.97;
      // ligne d'echappement : deux retours d'onde inverses, adoucis
      const L=this.li,rt=L[(w-this.ll)&ML]*(P.retour||.5)+L[(w-this.l2)&ML]*.2;this.lf+=(rt-this.lf)*.2;const y=ligne-this.lf;L[w&ML]=y;
      const h=y-this.y1+this.kh*this.h1;this.y1=y;this.h1=h; // le bout du tuyau rayonne mieux les aigus
      // silencieux : s'ouvre avec les gaz et le regime
      this.s1+=(h-this.s1)*kc;this.s2+=(this.s1-this.s2)*kc;
      const e=this.s2*.8+h*(P.fuite||.06),st=e*dr;E[k]=st/(1+Math.abs(st))*ge;
      // air aspire : grondement devant, franc quand on accelere
      const I=this.ai,ia=I[(w-this.al)&M];this.af+=(ia-this.af)*.3;const ya=adm-.68*this.af;I[w&M]=ya;const ha=ya-this.a1+.965*this.b1;this.a1=ya;this.b1=ha;
      // mecanique : soupapes, claquement du gazole
      let m=0;const ex=this.cog+this.tic*.1*tour;this.cog*=1-1/(.0011*fs);this.tic*=1-1/(.0007*fs);const x0=ex*(.35+bl);for(const q of this.res){const v=x0+q.a*q.y-q.b*q.z;q.z=q.y;q.y=v;m+=v*q.k}
      let t=0;if(P.turbo){const but=Math.min(1,g*(.25+1.05*rr));this.spool+=(but-this.spool)/((but>this.spool?.55:.4)*fs);const s=this.spool;this.tp+=(2300+5200*s)*(1+bl*.012)/fs;if(this.tp>1)this.tp-=1;t+=Math.sin(this.tp*TAU)*s*s*P.turbo*.05+bl*s*s*P.turbo*.02}
      if(this.pu>.002){this.puf+=1/fs;const f=.5+.5*Math.sin(this.puf*TAU*(30-this.puf*26));this.pr.x+=(bl-this.pr.x)*.42;this.pr.y+=(this.pr.x-this.pr.y)*.09;t+=(this.pr.x-this.pr.y)*this.pu*(.3+.7*f*f)*.62;this.pu*=1-1/(.11*fs)}else this.puf=0;
      if(this.gm>.001){this.gp+=this.gv*(P.pignon||46)/fs;if(this.gp>1)this.gp-=1;t+=(Math.sin(this.gp*TAU)+.35*Math.sin(this.gp*2*TAU))*this.gm*.05}
      if(this.dem>.01){this.dp+=(168+46*Math.sin(ph*TAU*n))/fs;if(this.dp>1)this.dp-=1;t+=((this.dp*2-1)*.5+bl*.3)*(.7+.3*Math.sin(ph*TAU*n))*this.dem*.16}
      const c=ha*P.air*.5*(.35+.65*rr)+m*P.meca+t;A[k]=c/(1+Math.abs(c)*.8)*P.vol;w=w+1&0xfffffff}
    this.ph=ph;this.r=r;this.g=g;this.w=w;this.gr=gr}
}
// un moteur par vehicule. cyl : ordre d'allumage ; tub/ligne : longueurs des tuyaux (m) ; adm : note de l'admission (Hz) ;
// sil : ouverture du silencieux ; rage : saturation ; rap : vitesse (m/s) au regime maxi de chaque rapport ; lie/chute : montee et descente en regime
const Q4=[0,.25,.5,.75];
export const SONS={
  moto:{cyl:[0],tub:[.55],ligne:.62,adm:210,ral:1350,max:9600,sil:5200,rage:1.5,fuite:0.2,coupe:330,bouffee:.0008,air:.55,meca:.5,vol:1.3,jeu:.13,souffle:.45,petard:.5,rap:[7,11.5,15.6,19.6,24.5],pas:.13,mont:9,desc:4.2},
  puce:{cyl:[0,1/3,2/3],tub:[.34,.36,.38],ligne:2.1,adm:180,ral:820,max:6400,sil:2900,rage:1.1,fuite:0.09,coupe:300,bouffee:.0009,air:.6,meca:.35,vol:1,jeu:.1,inegal:.07,rap:[6,10.4,15,20,26],pas:.24,mont:5,desc:3},
  mina:{cyl:Q4,tub:[.42,.45,.47,.43],ligne:1.45,adm:235,ral:950,max:7600,sil:6200,rage:2.1,fuite:0.2,coupe:480,bouffee:.0006,air:1,meca:.4,vol:1,jeu:.09,souffle:.42,turbo:.55,purge:.75,petard:.85,rap:[7.4,12.6,18,23.6,30.5],pas:.13,mont:8,desc:4.4},
  kapu:{cyl:Q4,tub:[.4,.41,.42,.4],ligne:2.4,retour:.36,adm:150,ral:760,max:6000,sil:2100,rage:.9,fuite:0.06,coupe:260,bouffee:.001,air:.42,meca:.25,vol:1,jeu:.06,inegal:.04,rap:[6.6,11.4,16.6,22,29],pas:.28,mont:4.6,desc:2.8},
  ravi:{cyl:Q4,tub:[.3,.62,.34,.7],ligne:1.75,adm:165,ral:850,max:6200,sil:3900,rage:1.6,fuite:0.13,coupe:400,bouffee:.0008,air:.75,meca:.4,vol:1,jeu:.13,inegal:.16,souffle:.4,petard:.18,rap:[6,10.4,15.4,20.8,27],pas:.2,mont:5.4,desc:3.2,pignon:58,sif:.25},
  mbeba:{cyl:Q4,tub:[.45,.52,.5,.47],ligne:2.7,adm:120,ral:780,max:4300,sil:2700,rage:1.5,fuite:0.09,coupe:260,bouffee:.001,air:.5,meca:.38,vol:1,jeu:.08,inegal:.09,diesel:1,clac:[1250,2100,3300],turbo:1,purge:.3,rap:[4.8,8.8,13.4,18.6,25],pas:.3,mont:3.6,desc:2.4,pignon:52,sif:.35},
  // hors-bord : deux cylindres, echappement dans l'eau, donc sourd ; pas de boite, l'helice patine (glis)
  barque:{cyl:[0,.5],tub:[.5,.54],ligne:1.1,adm:190,ral:900,max:5600,sil:1500,rage:1.3,fuite:.1,coupe:260,bouffee:.0011,air:.35,meca:.5,vol:1,jeu:.14,inegal:.1,souffle:.3,rap:[12],pas:.2,mont:5,desc:3,glis:.72},
  jet:{cyl:[0,1/3,2/3],tub:[.36,.38,.4],ligne:.9,adm:240,ral:1300,max:7800,sil:3600,rage:1.7,fuite:.15,coupe:330,bouffee:.0008,air:.8,meca:.35,vol:1.05,jeu:.09,souffle:.4,rap:[22.5],pas:.12,mont:9,desc:5,glis:.8}};
// les voitures de la rue : deux moteurs fatigues, enregistres en boucle au demarrage puis joues plus ou moins vite
export const RUE=[
  {cyl:Q4,tub:[.4,.43,.47,.41],ligne:2.2,adm:150,ral:800,max:6000,sil:1500,rage:1.4,fuite:.08,air:.35,meca:.6,vol:1,jeu:.16,inegal:.14},
  {cyl:Q4,tub:[.45,.5,.52,.47],ligne:2.6,adm:120,ral:760,max:4300,sil:1500,rage:1.4,fuite:.06,air:.3,meca:.6,vol:1,jeu:.12,inegal:.12,diesel:1,clac:[1250,2100,3300]}];

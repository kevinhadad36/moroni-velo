// Le moteur du joueur : boite de vitesses, regime, demarrage, pneus, echo des murs. Et les moteurs des voitures de la rue.
// Le son lui-meme est calcule par moteur-son.js dans le fil audio, pour ne jamais ralentir l'image.
import {clamp,lerp,occAt} from './util.js';
import {VEH} from './conduite.js';
import {Moteur,SONS,RUE} from './moteur-son.js';
export function initMoteur({c,snd,S,bruit,place,sortie,ext}){
  const FORCE=.95; // volume general des moteurs du joueur
  const gain=v=>{const g=c.createGain();g.gain.value=v;return g},filtre=(t,f,q=.7,G=0)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.gain.value=G;return b};
  // ----- table de mixage : echappement et moteur separes, filtres selon la vue, echo des murs, limiteur
  const bus=gain(0),lim=c.createDynamicsCompressor(),eE=gain(1),eA=gain(1),fE=filtre('lowpass',9000),pE=filtre('peaking',1050,.8,5),gE=filtre('lowshelf',130,.7,0),fA=filtre('lowpass',7000);
  lim.threshold.value=-12;lim.ratio.value=5;lim.attack.value=.004;lim.release.value=.16;
  eE.connect(gE).connect(pE).connect(fE).connect(bus);eA.connect(fA).connect(bus);// arrondi final : un pic ne peut jamais craquer dans le haut-parleur
  const doux=c.createWaveShaper(),co=new Float32Array(1025);for(let i=0;i<1025;i++){const x=(i-512)/512*1.6;co[i]=.86*Math.tanh(x/.86)}doux.curve=co;const ent=gain(.72/1.6);bus.connect(lim).connect(ent).connect(doux).connect(c.destination);
  const echo=[[.033,-.7],[.051,.7]].map(([d,p])=>{const D=c.createDelay(.1),g=gain(0),f=filtre('lowpass',1700),P=c.createStereoPanner();D.delayTime.value=d;P.pan.value=p;fE.connect(D).connect(f).connect(g).connect(P).connect(bus);return g.gain});
  // ----- pneus : deux bandes tres etroites qui tremblent
  const nz=c.createBufferSource();nz.buffer=bruit;nz.loop=true;const cri=gain(0),fp=[[1,1],[1.52,.6],[2.9,.18]].map(([m,a])=>{const b=filtre('bandpass',900*m,16),g=gain(a);nz.connect(b).connect(g).connect(cri);return{f:b.frequency,m}});cri.connect(bus);nz.start();
  // ----- fil audio
  let fil=null,secours=null,veh='',T={r:0,rap:0,ch:0,dern:9,coupe:0,dem:0,g:0},vp=0,a=0,t=0,te=0,mur=0,gl=0;
  const dire=m=>{if(fil)fil.port.postMessage(m)};
  const code=`const Moteur=${Moteur.toString()};registerProcessor('moteur',class extends AudioWorkletProcessor{constructor(){super();this.m=null;this.port.onmessage=e=>{const d=e.data;if('P'in d)this.m=d.P?new Moteur(sampleRate,d.P):null;else if(this.m)this.m.regle(d)}}process(i,o){if(this.m&&o[1])this.m.rend(o[0][0],o[1][0],o[0][0].length);return true}})`;
  (async()=>{try{const u=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));await c.audioWorklet.addModule(u);URL.revokeObjectURL(u);const n=new AudioWorkletNode(c,'moteur',{numberOfInputs:0,numberOfOutputs:2,outputChannelCount:[1,1]});n.connect(eE,0);n.connect(eA,1);fil=n;if(veh)dire({P:SONS[veh]||null})}catch(e){secours={}}})();
  // une boucle sans couture, a regime fixe (voitures de la rue, et vieux navigateurs sans fil audio)
  function* boucle(P,r,g){const fs=c.sampleRate,m=new Moteur(fs,P);m.r=m.rc=r;m.g=m.gc=g;const cy=Math.round(1.6*r/120),N=Math.round(cy*120/r*fs),X=Math.round(.12*fs),L=N+X,E=new Float32Array(L+8192),A=new Float32Array(L+8192);for(let i=0;i<L+8192;i+=4096){const k=Math.min(4096,L+8192-i);m.rend(E.subarray(i,i+k),A.subarray(i,i+k),k);yield}
    const b=c.createBuffer(1,N,fs),d=b.getChannelData(0),h=i=>E[i+8192]+.6*A[i+8192];for(let i=0;i<N;i++)d[i]=i<X?h(i)*Math.sqrt(i/X)+h(N+i)*Math.sqrt(1-i/X):h(i);return b}
  const joueur=(b,dest)=>{const s=c.createBufferSource(),g=gain(0);s.buffer=b;s.loop=true;s.connect(g).connect(dest);s.start(0,Math.random()*b.duration);return{s,r:s.playbackRate,g:g.gain}};
  // ----- les voitures de la rue : 4 moteurs, avec l'effet de passage (la note baisse quand la voiture s'eloigne)
  let autos=null,chantier=(function*(){const B=[];for(const P of RUE)B.push(yield*boucle(P,1900,.45));autos=[0,1,2,3].map(i=>{const f=filtre('lowpass',1200),p=c.createStereoPanner(),v=[0,1].map(k=>joueur(B[k],f));f.connect(p).connect(sortie);return{v,f:f.frequency,p:p.pan,q:null,d:0,r:1}})})();
  function rue(L,dt){if(!autos)return;const n=c.currentTime,L4=L.slice(0,4).map(l=>l[1]);
    // chaque voiture garde sa voie tant qu'elle est parmi les plus proches
    for(const o of autos)if(o.q&&!L4.includes(o.q)){o.q=null;for(const v of o.v)v.g.setTargetAtTime(0,n,.12)}
    for(const q of L4){let o=autos.find(o=>o.q===q);const neuf=!o;if(neuf){o=autos.find(o=>!o.q);if(!o)continue;o.q=q}
      const p=place(q.x,q.z,10),u=q.v||0,k=q.i%3===0?1:0,x=u<.4?0:(u%4.6)/4.6,rap=u<.4?.46:.72+x*.55+Math.min(.2,u*.012);o.r=neuf?rap:lerp(o.r,rap,1-Math.exp(-dt*5));const vr=neuf?0:clamp((p.d-o.d)/dt,-45,45);o.d=p.d;
      for(let i=0;i<2;i++){const v=o.v[i];v.r.setTargetAtTime(o.r*(.93+(q.i%7)*.022)*(1-vr/340),n,.06);v.g.setTargetAtTime(i===k?p.v*(u<.4?.42:.8+Math.min(.35,u*.04)):0,n,.1)}
      o.f.setTargetAtTime(500+2600*p.v,n,.1);o.p.setTargetAtTime(p.p,n,.08)}}
  // ----- boite automatique : monte haut quand on accelere, baisse le regime quand on roule tranquille
  function boite(P,V,dt){const v=Math.abs(S.v),n=P.rap.length-1,up=S.gaz||0,arr=S.v<-.2;a=lerp(a,clamp((v-vp)/dt,-14,14),1-Math.exp(-dt*12));vp=v;T.dern+=dt;
    let g=up>.05?up*clamp(.42+.9*a/V.acc,.06,1):0,cible,k;const roue=i=>v/P.rap[i]*P.max;
    if(T.coupe>0)T.coupe-=dt;
    if(T.dem>0){T.dem-=dt;const x=T.dem;/* demarreur, puis le moteur prend */cible=x>.55?260:x>.3?P.max*.36:P.ral;g=x>.55?0:x>.3?.55:0;T.r=lerp(T.r,cible,1-Math.exp(-dt*(x>.55?30:13)));if(v>1.5)T.dem=0;T.rap=0;return g}
    if(v<.6&&up>.2&&S.frn){/* frein serre et gaz : on fait monter dans les tours, jusqu'au rupteur */if(T.r>P.max&&T.coupe<=0)T.coupe=.06;cible=T.coupe>0?P.max*.72:P.ral+(P.max*1.06-P.ral)*up;g=T.coupe>0?0:up;T.rap=0;T.r+=clamp(cible-T.r,-P.desc*1900*dt,P.mont*1000*dt);return g}
    if(arr||(v<1.2&&T.rap)){T.rap=0;T.ch=0}
    const plein=up>.6&&a>.45,haut=plein?.91:.5+.2*up,bas=plein?.4:.3,min=P.pas+.22;
    if(T.ch<=0&&T.dern>min&&!arr){if(T.rap<n&&roue(T.rap)>haut*P.max&&roue(T.rap+1)>.3*P.max){T.rap++;T.ch=P.pas;T.sens=1;T.dern=0;if(P.purge&&T.g>.6)dire({purge:P.purge*T.g})}
      else if(T.rap>0&&roue(T.rap)<bas*P.max&&roue(T.rap-1)<haut*.93*P.max){/* gros freinage : on saute les rapports devenus trop longs */do T.rap--;while(T.rap>0&&roue(T.rap)<bas*.8*P.max);T.ch=P.pas*.9;T.sens=-1;T.dern=0}}
    cible=Math.max(P.ral,roue(T.rap));if(T.rap===0)cible=Math.max(cible,P.ral+g*((P.glis||.36)*P.max-P.ral));cible=Math.min(cible,P.max*1.01);
    k=26;if(T.ch>0){T.ch-=dt;k=2.6/P.pas;g=T.sens>0?0:Math.max(g,.6)}
    T.r=lerp(T.r,cible,1-Math.exp(-dt*k));S.passe=T.ch>0&&T.sens>0?T.ch:0;return g}
  function update(dt,on){t+=dt;const n=c.currentTime,P=SONS[S.veh];
    if(chantier&&chantier.next().done)chantier=null;
    if(S.veh!==veh){veh=S.veh;S.passe=0;vp=Math.abs(S.v);a=0;Object.assign(T,{r:P?P.ral:0,rap:0,ch:0,dern:9,coupe:0,g:0,dem:P&&on?1.15:0});dire({P:P||null});if(secours){if(secours.j){secours.j.s.stop();secours.j=null}secours.g=P?boucle(P,P.max*.5,.8):null}}
    if(secours&&secours.g){const q=secours.g.next();if(q.done){secours.j=joueur(q.value,eE);secours.g=null}}
    bus.gain.setTargetAtTime(on&&P?FORCE:0,n,on?.06:.12);if(!on||!P){S.passe=0;return}
    const V=VEH[S.veh];T.g=boite(P,V,dt);S.rap=T.rap;S.regime=T.r/P.max;
    dire({r:Math.max(200,T.r),g:T.g,v:Math.abs(S.v),sif:(S.v<-.2?1:(P.sif||.06))*clamp(Math.abs(S.v)/6,0,1),dem:T.dem>.55?1:0});
    if(secours&&secours.j){secours.j.r.setTargetAtTime(clamp(T.r/(P.max*.5),.15,2.2),n,.03);secours.j.g.setTargetAtTime(.3+.7*T.g,n,.05)}
    // dehors : l'echappement devant ; dedans : etouffe, plus grave, et on entend l'air aspire
    const E=ext(),moto=V.type!=='auto',k=E||moto;fE.frequency.setTargetAtTime(k?9000:900,n,.08);gE.gain.setTargetAtTime(k?0:7,n,.08);pE.gain.setTargetAtTime(k?5:1,n,.08);eE.gain.setTargetAtTime(k?1:.85,n,.08);eA.gain.setTargetAtTime(E?.75:1.05,n,.08);fA.frequency.setTargetAtTime(k?7000:2600,n,.08);
    // les murs autour renvoient le son
    if(t-te>.25){te=t;let m=0;for(let i=0;i<8;i++){const A=i*.785;for(const d of[6,11])if(occAt(S.x+Math.sin(A)*d,S.z+Math.cos(A)*d)&1){m++;break}}mur=m/8}for(const e of echo)e.setTargetAtTime(mur*(k?.42:.12),n,.3);
    gl=lerp(gl,S.glisse||0,1-Math.exp(-dt*(S.glisse>gl?16:9)));cri.gain.setTargetAtTime(gl*(E?.62:.4),n,.03);const f=(moto?1080:820)+190*gl+Math.abs(S.v)*7;for(const q of fp)q.f.setTargetAtTime(f*q.m*(1+(Math.random()-.5)*.045),n,.025)}
  return{update,rue,get etat(){return{...T,fil:!!fil,secours:!!secours,mur,gl,rue:!!autos}},bus,lim}}

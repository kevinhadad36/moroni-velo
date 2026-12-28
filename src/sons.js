// Le boucan de tous les jours : klaxons, moteurs, coqs, chevres, marteaux, marche, oiseaux.
// Tout est fabrique par le code (bruits filtres), rien n'est telecharge, aucune musique. Volume volontairement bas.
import {clamp,lerp,ground,occAt} from './util.js';
import {roads} from './city.js';
import {initMoteur} from './moteur.js';
export function initSons({snd,S,ext,traffic,stalls,heure,nuit}){
  let c=null,sortie,bruit,moteur,marche,t=0,prochain={coq:6,chevre:14,marteau:9,oiseau:3,klaxon:8,chien:20},cache={n:0,t:0};const r=Math.random;
  const volume=.5; // reglage general du boucan
  function preparer(){if(c||!snd.c)return!!c;c=snd.c;sortie=c.createGain();sortie.gain.value=0;const lim=c.createDynamicsCompressor();lim.threshold.value=-18;sortie.connect(lim).connect(c.destination);
    bruit=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=r()*2-1;
    const boucle=()=>{const s=c.createBufferSource();s.buffer=bruit;s.loop=true;s.start(0,r()*2);return s};
    moteur=initMoteur({c,snd,S,bruit,place,sortie,ext});
    // la rumeur du marche : trois « voix » de souffle qui montent et descendent
    marche=[430,820,1350].map(f=>{const n=boucle(),b=c.createBiquadFilter(),g=c.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=2.2;g.gain.value=0;n.connect(b).connect(g).connect(sortie);return{g:g.gain,f,x:r()*9}});return true}
  // place un son : volume selon la distance, gauche ou droite selon la direction du regard
  const place=(x,z,portee)=>{const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz)||1,a=S.a+S.lx;return{v:clamp(1/(1+(d/portee)**2),0,1),p:clamp(-(dx*Math.cos(a)-dz*Math.sin(a))/d,-1,1)*.8,d}};
  const voie=(pos,g)=>{const G=c.createGain(),p=c.createStereoPanner();G.gain.value=g*pos.v;p.pan.value=pos.p;G.connect(p).connect(sortie);return G};
  const env=(g,t0,pts)=>{g.setValueAtTime(.0001,t0);for(const[dt,v]of pts)g.linearRampToValueAtTime(Math.max(.0001,v),t0+dt)};
  function klaxon(x,z,type=0,coups=1,force=1){if(!preparer())return;const out=voie(place(x,z,26),.13*force),F=[[415,520],[350,440],[610,735],[300,372]][type%4];let t0=c.currentTime+.01;for(let k=0;k<coups;k++){const D=coups>1?.11+r()*.05:.24+r()*.25;for(const f of F){const o=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=f;b.type='bandpass';b.frequency.value=1500;b.Q.value=.7;env(g.gain,t0,[[.012,.55],[D-.03,.5],[D,.0001]]);o.connect(b).connect(g).connect(out);o.start(t0);o.stop(t0+D+.02)}t0+=D+.09}}
  function sonnette(){if(!preparer())return;const out=voie({v:1,p:0},.1);for(const d of[0,.13]){const t0=c.currentTime+.01+d;for(const[f,a]of[[2350,.6],[3520,.35],[5230,.18]]){const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(a,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.55);o.connect(g).connect(out);o.start(t0);o.stop(t0+.6)}}}
  // un cri : une note qui glisse, passee dans deux « formants » (bouche)
  function cri(x,z,portee,g,notes,F,trem=0){const out=voie(place(x,z,portee),g),t0=c.currentTime+.02,D=notes[notes.length-1][0],o=c.createOscillator(),a=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(notes[0][1],t0);env(a.gain,t0,notes.map(n=>[Math.max(.01,n[0]),n[2]]));for(const n of notes)o.frequency.linearRampToValueAtTime(n[1],t0+Math.max(.01,n[0]));
    if(trem){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=trem;lg.gain.value=notes[0][1]*.07;l.connect(lg).connect(o.frequency);l.start(t0);l.stop(t0+D)}for(const f of F){const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=4;o.connect(b).connect(a)}a.connect(out);o.start(t0);o.stop(t0+D+.05)}
  const coq=(x,z)=>cri(x,z,60,.16,[[0,480,0],[.05,560,.7],[.17,600,.6],[.2,650,.1],[.26,760,.8],[.42,800,.7],[.46,700,.15],[.52,900,1],[.85,980,.95],[1.35,700,.5],[1.6,480,0]],[1100,2300]);
  const chevre=(x,z)=>cri(x,z,34,.13,[[0,360,0],[.06,400,.9],[.5,385,.8],[.8,330,0]],[750,1700],9+r()*3);
  const chien=(x,z)=>{for(let k=0,n=2+(r()*3|0);k<n;k++)setTimeout(()=>{if(c)cri(x,z,55,.12,[[0,300,0],[.03,480,1],[.1,330,.6],[.16,210,0]],[620,1300])},k*(330+r()*120))};
  function marteau(x,z){const out=voie(place(x,z,40),.1),f0=900+r()*700,n=3+(r()*5|0),p=.36+r()*.2;for(let k=0;k<n;k++){const t0=c.currentTime+.02+k*p+r()*.03;for(const[m,a]of[[1,.5],[2.76,.3],[5.4,.16]]){const o=c.createOscillator(),g=c.createGain();o.frequency.value=f0*m;g.gain.setValueAtTime(a*(.7+r()*.3),t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.11);o.connect(g).connect(out);o.start(t0);o.stop(t0+.13)}}}
  function oiseau(x,z){const out=voie(place(x,z,30),.035),f=2600+r()*1600;for(let k=0,n=2+(r()*5|0);k<n;k++){const t0=c.currentTime+.02+k*(.11+r()*.05),o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(f*(1.15+r()*.35),t0+.05);env(g.gain,t0,[[.012,.8],[.07,.0001]]);o.connect(g).connect(out);o.start(t0);o.stop(t0+.09)}}
  // choc du joueur : un coup sourd, plus de la tole pour une voiture
  function choc(f,quoi){if(!preparer()||!snd.on)return;const out=voie({v:1,p:0},.5*clamp(f,.15,1)),t0=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=bruit;b.type='lowpass';b.frequency.value=quoi==='roue'?240:620;g.gain.setValueAtTime(1,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.2);s.connect(b).connect(g).connect(out);s.start(t0,r());s.stop(t0+.25);if(quoi==='auto')marteau(S.x,S.z)}
  // ballon, sifflet, signal de depart
  function ballon(f){if(!preparer()||!snd.on)return;const out=voie({v:1,p:0},.1+.5*f),t0=c.currentTime,o=c.createOscillator(),g=c.createGain(),s=c.createBufferSource(),b=c.createBiquadFilter(),h=c.createGain();o.frequency.setValueAtTime(190,t0);o.frequency.exponentialRampToValueAtTime(75,t0+.09);g.gain.setValueAtTime(.9,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.13);o.connect(g).connect(out);o.start(t0);o.stop(t0+.15);s.buffer=bruit;b.type='bandpass';b.frequency.value=1100;h.gain.setValueAtTime(.35,t0);h.gain.exponentialRampToValueAtTime(.0001,t0+.04);s.connect(b).connect(h).connect(out);s.start(t0,r());s.stop(t0+.06)}
  function sifflet(n){if(!preparer()||!snd.on)return;const out=voie({v:1,p:0},.09);for(let k=0;k<n;k++){const t0=c.currentTime+k*.32,d=k===n-1?.5:.2,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),g=c.createGain();o.frequency.value=2850;l.frequency.value=38;lg.gain.value=140;l.connect(lg).connect(o.frequency);env(g.gain,t0,[[.02,.8],[d-.05,.7],[d,.0001]]);o.connect(g).connect(out);for(const q of[o,l]){q.start(t0);q.stop(t0+d+.02)}}}
  function bip(fort){choc(fort?.5:.28,'roue')}
  // l'eau : un plongeon (coup sourd, gerbe, retombee) ou un simple mouvement de nage
  function eau(f){if(!preparer()||!snd.on)return;const out=voie({v:1,p:0},.12+.55*f),t0=c.currentTime,L=f>.3?[[0,180,.7,1,.22],[.03,1300,.5,.8,.5],[.25,2900,.6,.35,.9]]:[[0,700,.6,.5,.35],[.09,1700,.7,.35,.4]];for(const[t1,fr,q,a,d]of L){const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=bruit;s.loop=true;b.type='bandpass';b.frequency.setValueAtTime(fr*(.9+r()*.2),t0+t1);b.frequency.exponentialRampToValueAtTime(fr*.6,t0+t1+d);b.Q.value=q;g.gain.setValueAtTime(.0001,t0+t1);g.gain.linearRampToValueAtTime(a,t0+t1+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+t1+d);s.connect(b).connect(g).connect(out);s.start(t0+t1,r());s.stop(t0+t1+d+.05)}}
  // un pas : talon sourd puis frottement de la semelle ; plus de gravier hors de la route
  function pas(f,terre){if(!preparer()||!snd.on)return;const out=voie({v:1,p:0},.3*f),t0=c.currentTime;for(const[t1,fr,q,a,d]of terre?[[0,320,.8,.8,.07],[.03,2600,.6,.5,.12]]:[[0,210,1,1,.055],[.02,1500,.8,.22,.06]]){const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=bruit;b.type='bandpass';b.frequency.value=fr*(.88+r()*.24);b.Q.value=q;g.gain.setValueAtTime(.0001,t0+t1);g.gain.linearRampToValueAtTime(a,t0+t1+.006);g.gain.exponentialRampToValueAtTime(.0001,t0+t1+d);s.connect(b).connect(g).connect(out);s.start(t0+t1,r());s.stop(t0+t1+d+.02)}}
  const lieu=(a,b)=>{const A=r()*6.283,d=a+r()*(b-a);return[S.x+Math.cos(A)*d,S.z+Math.sin(A)*d]};
  function update(dt){t+=dt;if(!preparer())return;const n=c.currentTime,on=snd.on&&S.mode==='ride';sortie.gain.setTargetAtTime(on?volume:0,n,.25);moteur.update(dt,on);if(!on)return;
    // les voitures les plus proches (le moteur du joueur est dans moteur.js)
    const L=[];for(const q of traffic.cars)if(q.R){const d=(q.x-S.x)**2+(q.z-S.z)**2;if(d<4900)L.push([d,q])}L.sort((a,b)=>a[0]-b[0]);moteur.rue(L,dt);
    // la rumeur du marche selon le nombre d'etals autour
    if(t-cache.t>1){cache.t=t;cache.n=0;for(const s of stalls.h.near(S.x,S.z,45)){const d=Math.hypot(s[0]-S.x,s[2]-S.z);if(d<50)cache.n+=1-d/50}for(const p of traffic.ppl)if(p.R){const d=Math.hypot(p.x-S.x,p.z-S.z);if(d<22)cache.n+=(1-d/22)*.5}}
    const jour=1-nuit(),mv=clamp(cache.n/14,0,1)*(.25+.75*jour);marche.forEach((b,i)=>{b.g.setTargetAtTime(mv*.055*(.45+.55*Math.max(0,Math.sin(t*(3.1+i*.9)+b.x)*Math.sin(t*(1.3+i*.4)+i))),n,.05)});
    // klaxons : une voiture bloquee s'impatiente ; les autres saluent de temps en temps
    for(const q of traffic.cars)if(q.R&&q.att>1.1&&!(q.klax>t)&&Math.hypot(q.x-S.x,q.z-S.z)<40){q.klax=t+3.5+r()*4;klaxon(q.x,q.z,q.i,2,.8)}
    for(const k in prochain)if((prochain[k]-=dt)<=0){const h=heure();
      if(k==='klaxon'){prochain[k]=(7+r()*16)*(1+nuit()*2);const q=L.length&&L[r()*L.length|0][1];if(q)klaxon(q.x,q.z,q.i,1+(r()*2.4|0),.7);else{const[x,z]=lieu(60,150);klaxon(x,z,r()*4|0,1+(r()*2|0),1.6)}}
      else if(k==='coq'){prochain[k]=h>4&&h<10?9+r()*16:35+r()*60;if(h>4&&h<18)coq(...lieu(25,110))}
      else if(k==='chevre'){prochain[k]=22+r()*40;if(jour>.4)chevre(...lieu(10,45))}
      else if(k==='chien'){prochain[k]=nuit()>.5?18+r()*30:70+r()*80;chien(...lieu(35,120))}
      else if(k==='marteau'){prochain[k]=14+r()*30;if(jour>.6)marteau(...lieu(25,90))}
      else{prochain[k]=2.5+r()*6;if(jour>.35&&!(S.ville=occAt(S.x,S.z)&1))oiseau(...lieu(8,40))}}}
  return{update,pas,eau,ballon,sifflet,bip,klaxon,sonnette,choc,get moteur(){return moteur}}}

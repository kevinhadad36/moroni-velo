// Les voix des passants : de vrais enregistrements, préparés par tools/voix.py et décrits dans public/voix/voix.json.
// Chaque phrase sort de la personne qui parle : à gauche ou à droite, plus faible avec la distance, avec sa bulle si elle a un texte.
import * as THREE from 'three';
import {clamp,ground} from './util.js';
const PORTEE={vente:15,taxi:12,klaxon:14},RARE={salut:11,causer:16,vente:9,taxi:12,attention:4,klaxon:3,cabrer:5,chute:3,choc:4,merci:0};
export function initVoix({snd,S,traffic,stalls,camera,enTaxi,sansClient}){
  const L={},dits={},pret={},actifs=[],r=Math.random,vol=.95;let sortie,c,t=0,chocs=S.chocs||0,chute=0,tc=0;
  const box=document.querySelector('#bulles'),P=new THREE.Vector3();
  const charge=fetch('./voix/voix.json').then(q=>q.ok?q.json():[]).then(a=>{for(const e of a)(L[e.s]=L[e.s]||[]).push(e);return a.length}).catch(()=>0);
  const son=e=>e.b||(e.b=fetch('./voix/'+e.f).then(q=>{if(!q.ok)throw Error(e.f);return q.arrayBuffer()}).then(b=>new Promise((ok,ko)=>c.decodeAudioData(b,ok,ko))).catch(()=>{e.mort=1;return null}));
  const genre=p=>p.car?'c':p.t===0?'h':p.t===1?'j':p.t===undefined?'':'f';
  // choisir une phrase : bonne situation, voix qui va avec la personne, jamais deux fois de suite la même
  const possibles=(sit,p)=>{const g=genre(p);return(L[sit]||[]).filter(e=>!e.mort&&(e.q===g||g!=='c'&&e.q!=='c'&&(!g||g!=='f'&&e.q!=='f')))},peut=(sit,p)=>possibles(sit,p).length>0;
  function choisir(sit,p){const g=genre(p);let A=possibles(sit,p);if(g&&A.some(e=>e.q===g))A=A.filter(e=>e.q===g);if(!A.length)return null;
    if(p.voix){const M=A.filter(e=>e.v===p.voix);if(M.length)A=M}const H=dits[sit]=dits[sit]||[],N=A.filter(e=>!H.includes(e));const e=(N.length?N:A)[r()*(N.length||A.length)|0];H.push(e);while(H.length>Math.max(1,Math.min(6,(L[sit].length-1)/2|0)))H.shift();return e}
  function dire(p,sit,force=0){if(!snd.on||!snd.c||S.mode!=='ride'||p.parle>t||actifs.length>=2||!force&&(pret[sit]||0)>t)return false;const e=choisir(sit,p);if(!e||actifs.some(a=>a.e===e))return false;
    if(!c){c=snd.c;sortie=c.createGain();sortie.gain.value=vol;sortie.connect(c.destination)}
    if(!p.voix&&p.t!==undefined)p.voix=e.v;p.parle=t+e.d+7+r()*8;pret[sit]=t+e.d+(RARE[sit]||6)*(.8+r()*.7);const a={p,e,sit,fin:t+e.d+4,h:p.t===undefined?2.1:1.95};actifs.push(a);
    son(e).then(b=>{const i=actifs.indexOf(a);if(!b){if(i>=0)actifs.splice(i,1);return}if(i<0||S.mode!=='ride')return;const s=c.createBufferSource(),lp=a.lp=c.createBiquadFilter(),g=a.g=c.createGain(),pn=a.pn=c.createStereoPanner();s.buffer=b;s.playbackRate.value=.97+r()*.06;lp.type='lowpass';g.gain.value=0;s.connect(lp).connect(g).connect(pn).connect(sortie);suivre(a,1);s.start();a.s=s;a.fin=t+b.duration/s.playbackRate.value+.15;
      if(e.t&&e.t[0]&&box){const d=a.dom=document.createElement('div');d.textContent=e.t[0];if(e.t[1]){const m=document.createElement('small');m.textContent=e.t[1];d.append(m)}box.append(d);bulle(a)}});return true}
  // la voix et la bulle suivent la personne
  function suivre(a,net){const dx=a.p.x-S.x,dz=a.p.z-S.z,d=Math.hypot(dx,dz)||1,k=PORTEE[a.sit]||9,an=S.a+S.lx,n=c.currentTime,f=(q,v)=>net?q.setValueAtTime(v,n):q.setTargetAtTime(v,n,.08);f(a.g.gain,1/(1+(d/k)**2));f(a.pn.pan,clamp(-(dx*Math.cos(an)-dz*Math.sin(an))/d,-1,1)*Math.min(.75,d/6));f(a.lp.frequency,clamp(15000-d*280,3200,15000));a.d=d}
  function bulle(a){P.set(a.p.x,ground(a.p.x,a.p.z)+a.h,a.p.z).project(camera);const vu=P.z<1&&Math.abs(P.x)<1.05&&P.y>-1&&a.d<32;a.dom.style.opacity=vu?1:0;if(!vu)return;const w=innerWidth,m=Math.min(120,w*.32);a.dom.style.left=clamp((P.x+1)/2*w,m,w-m)+'px';a.dom.style.top=clamp((1-P.y)/2*innerHeight,150,innerHeight*.72)+'px'}
  const devant=(p,f0,f1,l1)=>{const dx=p.x-S.x,dz=p.z-S.z,f=dx*Math.sin(S.a)+dz*Math.cos(S.a),l=Math.abs(dx*Math.cos(S.a)-dz*Math.sin(S.a));return f>f0&&f<f1&&l<l1};
  function proche(R,ok=()=>true){let b=null,bd=R;for(const p of traffic.ppl){if(!p.R||p.parle>t)continue;const d=Math.hypot(p.x-S.x,p.z-S.z);if(d<bd&&ok(p)){bd=d;b=p}}return b}
  const reagir=(sit,R,f=1)=>{const p=proche(R,p=>peut(sit,p));return!!p&&dire(p,sit,f)};
  function update(dt){t+=dt;for(let i=actifs.length-1;i>=0;i--){const a=actifs[i];if(t>a.fin||S.mode!=='ride'||!snd.on){if(a.s&&t<=a.fin)try{a.s.stop()}catch{}if(a.dom)a.dom.remove();actifs.splice(i,1);continue}if(a.s)suivre(a);if(a.dom)bulle(a)}
    if(S.mode!=='ride'||!snd.on||!snd.c)return;const v=Math.abs(S.v);
    // ce que le joueur vient de faire
    if(S.chocs>chocs&&r()<.75)reagir('choc',14);chocs=S.chocs;if(S.chute>0&&!chute)reagir('chute',26);chute=S.chute>0?1:0;if(S.wh>.35&&S.whd>5&&!((pret.cabrer||0)>t))reagir('cabrer',24,0);
    for(const p of traffic.ppl)if(p.R&&p.fuite>.8&&v>2.5&&!(p.parle>t)&&Math.hypot(p.x-S.x,p.z-S.z)<5&&r()<dt*5&&dire(p,'attention'))break;
    if((tc-=dt)>0)return;tc=.35;
    // l'ambiance de la rue : une seule phrase à la fois
    if(actifs.length)return;
    if(enTaxi()&&sansClient()&&v<14){const p=proche(24,p=>p.stand&&devant(p,3,24,9)&&peut('taxi',p));if(p&&dire(p,'taxi'))return}
    if((pret.vente||0)<=t){const p=proche(26,p=>p.t===3&&peut('vente',p));if(p&&dire(p,'vente'))return;let b=null,bd=26;for(const s of stalls.h.near(S.x,S.z,26)){const d=Math.hypot(s[0]-S.x,s[2]-S.z);if(d<bd&&d>4&&r()<.4){bd=d;b=s}}if(b&&dire({x:b[0],z:b[2]},'vente'))return}
    if(v<7){const p=proche(6.5,p=>devant(p,-1,6.5,5)&&peut('salut',p));if(p&&r()<.35&&dire(p,'salut'))return}
    if((pret.causer||0)<=t){const p=proche(13,p=>{if(p.vit>.3&&!p.stand||!peut('causer',p))return false;for(const q of traffic.ppl)if(q!==p&&q.R&&Math.abs(q.x-p.x)<2.6&&Math.abs(q.z-p.z)<2.6)return true;return false});if(p)dire(p,'causer')}}
  // au klaxon : d'abord le conducteur de devant, sinon un passant
  const klaxon=()=>{let v=null,vd=26;for(const c of traffic.cars)if(c.R&&!(c.parle>t)&&devant(c,2,26,4.5)&&peut('klaxon',c)){const d=Math.hypot(c.x-S.x,c.z-S.z);if(d<vd){vd=d;v=c}}if(v){setTimeout(()=>dire(v,'klaxon',1),300+r()*300);return}
    const p=proche(15,p=>devant(p,0,15,5)&&peut('klaxon',p));if(p&&r()<.7)setTimeout(()=>dire(p,'klaxon',1),350+r()*350)};
  return{update,klaxon,dire,reagir,charge,get actifs(){return actifs},L}}

import * as THREE from 'three';
import {W,loadWorld,initOcc,ground,clamp,lerp,smooth,inPoly,occAt,occInfo} from './util.js';
import {FX,FXU,chargerFX,conseil,syncU,rendre,miroir,panneau,bakeAO} from './fx.js';
import {SUN,creerCiel,creerMer,initAmbiance} from './ambiance.js';
import {aplanir,lieux,lampesLieux} from './monuments.js';
import {finesse,initMats,releverRoutes,initRoads,buildRoads,buildTerrain,buildCity,buildings,nearRoad,roads,U,landmarks,mats,villes} from './city.js';
import {loadOrtho,updateOrtho,orthoImage} from './ortho.js';
import {etat as priere,heure,nomHeure,lieu} from './priere.js';
import {ouvrirLieu,premierLancement} from './lieu.js';
import {initEco} from './economie.js';
import {initConduite,VEH} from './conduite.js';
import {initGarage} from './garage.js';
import {initJeux} from './jeux.js';
import {initVoyage,PORT} from './voyage.js';
import {creerNature} from './nature.js';
import {MORONI,REG,chargerRegions,arrivee,retourMoroni,enLocal} from './regions.js';
import {initSons} from './sons.js';
import {initVoix} from './voix.js';
import {buildVegetation,updateVegetation,buildProps,updatePools,Traffic,obstacles,far,Kit,T,onSlope} from './life.js';
const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),touch=matchMedia('(pointer:coarse)').matches;
const say=(p,t)=>{$('#bar i').style.width=(p*100).toFixed(1)+'%';if(t)$('#step').textContent=t};
const HAZE=new THREE.Color('#c4d3dc');
let renderer,scene,camera,sun,sea,sky,cond,sons,voix,garage,traffic,props,eco,hemi,amb,fxp;
const S={mode:'load',x:0,z:0,a:0,v:0,st:0,lx:0,ly:0,ped:0,wheel:0,y:0,pitch:0,roll:0,t:0,dist:0};
// ---------- qualite : s'adapte a l'appareil
const TIERS=[{pr:1.6,sh:2048,R:230},{pr:1.25,sh:1536,R:200},{pr:1,sh:1536,R:170},{pr:.85,sh:1024,R:140},{pr:.7,sh:1024,R:110},{pr:.62,sh:0,R:80}];
let tier=touch?2:devicePixelRatio>1?1:2,acc=0,frames=0,good=0;
try{const q=+localStorage.getItem('mv_q2');if(localStorage.getItem('mv_q2')!==null&&q>=0&&q<6)tier=q}catch{}
if(Q.has('q'))tier=+Q.get('q');
function setTier(k){tier=clamp(k,0,5);const q=TIERS[tier];renderer.setPixelRatio(Math.min(q.pr,devicePixelRatio*(q.pr<1?q.pr:1)));size();if(q.sh!==sun.shadow.mapSize.x&&q.sh){sun.shadow.mapSize.set(q.sh,q.sh);sun.shadow.map?.dispose();sun.shadow.map=null}sun.castShadow=!!q.sh&&S.mode!=='load';sun.shadow.needsUpdate=true;if(!FX.perso&&fxp){Object.assign(FX,conseil(tier));syncU();appliquerFX('*')}try{localStorage.setItem('mv_q2',tier)}catch{}}
// descend apres deux mesures lentes de suite, remonte quand il y a de la marge ; un palier trop lourd n'est retente qu'apres 2 minutes
let lent=0,grace=0;const echec={};
function watch(dt){if(S.mode!=='ride'||document.hidden||Q.has('q')){grace=5;acc=frames=0;return}if((grace-=dt)>0)return;acc+=Math.min(dt,.1);if(++frames<50)return;const m=acc/frames;acc=frames=0;
  if(m>1/36){good=0;if(++lent>1&&tier<5){lent=0;echec[tier]=S.t;setTier(tier+1);grace=1.5}}else{lent=0;if(m<1/54&&tier>0&&!(S.t-echec[tier-1]<120)){if(++good>5){good=0;setTier(tier-1);grace=1.5}}else good=0}}
function size(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?82:68;camera.updateProjectionMatrix()}
// ---------- velo vu du guidon
function makeBike(){
  const g=new THREE.Group(),bar=new THREE.Group(),K=new Kit,F=new Kit,blk='#1b1b1d',ch='#c9ccd0',gr='#1f7a4d',sk='#8d6247',sl='#f1ede2';
  const crv=new THREE.CatmullRomCurve3([[-.33,.03,-.13],[-.24,.035,-.04],[-.1,.02,.02],[0,0,.03],[.1,.02,.02],[.24,.035,-.04],[.33,.03,-.13]].map(a=>new THREE.Vector3(...a)));K.add(new THREE.TubeGeometry(crv,30,.0125,8),ch);
  K.add(new THREE.CylinderGeometry(.021,.021,.12,10),blk,T(0,-.04,.03));K.add(new THREE.BoxGeometry(.05,.045,.07),blk,T(0,0,.03));
  for(const s of[-1,1]){const h=T(s*.3,.034,-.095,0,s*-.72,0);const A=(q,c,m)=>K.add(q,c,h.clone().multiply(m));
    A(new THREE.CylinderGeometry(.018,.018,.13,10),blk,T(0,0,-.02,Math.PI/2));A(new THREE.BoxGeometry(.012,.01,.13),ch,T(-s*.012,-.018,.06,.12,-s*.25));
    // main et manche, simplement
    A(new THREE.SphereGeometry(.045,12,9),sk,T(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let i=0;i<4;i++)A(new THREE.CapsuleGeometry(.0115,.034,3,7),sk,T(s*.024-s*.004,.004,-.062+i*.023,0,0,s*.55));A(new THREE.CapsuleGeometry(.0125,.036,3,7),sk,T(-s*.022,.004,.012,Math.PI/2,-s*.4,0));
    K.add(new THREE.CylinderGeometry(.036,.075,.95,14),sl,T(s*.375,-.045,-.61,Math.PI/2-.12,-s*.12,0));K.add(new THREE.CylinderGeometry(.03,.034,.06,10),sk,T(s*.325,.03,-.15,Math.PI/2-.12,-s*.2,0))}
  K.add(new THREE.CylinderGeometry(.026,.026,.02,16),'#b9bcc0',T(.09,.045,.02));K.add(new THREE.SphereGeometry(.026,14,7,0,7,0,1.5),'#d8dadd',T(.09,.052,.02));
  K.add(new THREE.BoxGeometry(.2,.12,.012),'#8a5a34',T(0,-.12,.13));for(let i=0;i<4;i++){K.add(new THREE.BoxGeometry(.34,.012,.012),'#9c6b3f',T(0,-.06-i*.045,.33));K.add(new THREE.BoxGeometry(.34,.012,.012),'#9c6b3f',T(0,-.06-i*.045,.11));for(const s of[-1,1])K.add(new THREE.BoxGeometry(.012,.012,.22),'#8a5a34',T(s*.17,-.06-i*.045,.22))}
  for(let i=0;i<9;i++)for(const z of[.11,.33])K.add(new THREE.BoxGeometry(.01,.17,.01),'#8a5a34',T(-.16+i*.04,-.13,z));K.add(new THREE.BoxGeometry(.33,.01,.22),'#7a4e2c',T(0,-.21,.22));
  K.add(new THREE.IcosahedronGeometry(.055,1),'#d98a2b',T(-.07,-.15,.2));K.add(new THREE.IcosahedronGeometry(.055,1),'#c9a63a',T(.03,-.16,.25));K.add(new THREE.IcosahedronGeometry(.05,1),'#d98a2b',T(.08,-.16,.17)); // des mangues dans le panier
  for(const s of[-1,1])K.add(new THREE.CylinderGeometry(.012,.012,.7,7),gr,T(s*.055,-.42,.17,-.3,0,0,[1,1.2,1]));
  bar.add(new THREE.Mesh(K.geo(),mats.solid));bar.position.set(0,1.14,.72);
  const w=new THREE.Group(),R=.335;F.add(new THREE.TorusGeometry(R,.021,7,36),blk);F.add(new THREE.TorusGeometry(R-.024,.009,5,36),ch);for(let i=0;i<14;i++)F.add(new THREE.BoxGeometry(.003,R*2-.05,.003),ch,T(0,0,0,0,0,i*Math.PI/14));const wm=new THREE.Mesh(F.geo(),mats.solid);wm.rotation.y=Math.PI/2;w.add(wm);w.position.set(0,-.8,.36);bar.add(w);
  const B=new Kit;B.add(new THREE.CylinderGeometry(.017,.017,.75,8),gr,T(0,.8,.28,1.25));g.add(new THREE.Mesh(B.geo(),mats.solid));g.add(bar);g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={bar,w};return g}
// ---------- commandes
const keys={},entree={joy:null,regard:null,frein:false,cabre:false};
function controls(){
  addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey)return;keys[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault();audio();if(e.code==='KeyM')openMap();if(e.code==='KeyP'&&fxp){fxp.ouvert()?fxp.fermer():fxp.ouvrir()}if(e.code==='Escape'&&fxp)fxp.fermer();if(e.code==='Escape')$('#map').hidden=true;if(e.code==='KeyR')rescue();if(e.code==='KeyV'&&!e.repeat&&S.mode==='ride')cond.vue();if(e.code==='KeyB'&&!e.repeat)klaxonner();if(e.code==='KeyF'&&!e.repeat)pied();hint()});
  addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
  const c=$('#view'),st=$('#stick'),kn=$('#stick i');
  c.addEventListener('pointerdown',e=>{audio();c.setPointerCapture(e.pointerId);if(e.pointerType!=='mouse'&&!entree.joy&&e.clientX<innerWidth*.55){entree.joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};st.style.left=e.clientX+'px';st.style.top=e.clientY+'px';st.classList.add('on');hint()}else if(!entree.regard)entree.regard={id:e.pointerId,x:e.clientX,y:e.clientY}});
  c.addEventListener('pointermove',e=>{if(entree.joy&&e.pointerId===entree.joy.id){let dx=(e.clientX-entree.joy.x)/56,dy=(e.clientY-entree.joy.y)/56;const l=Math.max(1,Math.hypot(dx,dy));entree.joy.dx=dx/l;entree.joy.dy=dy/l;kn.style.transform=`translate(${entree.joy.dx*44}px,${entree.joy.dy*44}px)`}else if(entree.regard&&e.pointerId===entree.regard.id){S.lx=clamp(S.lx-(e.clientX-entree.regard.x)*.0045,-2.7,2.7);S.ly=clamp(S.ly-(e.clientY-entree.regard.y)*.0035,-.7,.9);entree.regard.x=e.clientX;entree.regard.y=e.clientY;entree.regard.t=1}});
  const up=e=>{if(entree.joy&&e.pointerId===entree.joy.id){entree.joy=null;st.classList.remove('on');st.style.left=st.style.top='';kn.style.transform=''}if(entree.regard&&e.pointerId===entree.regard.id)entree.regard=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  const tenir=(q,k)=>{const b=$(q);b.onpointerdown=e=>{audio();entree[k]=true;b.classList.add('on');b.setPointerCapture(e.pointerId)};b.onpointerup=b.onpointercancel=()=>{entree[k]=false;b.classList.remove('on')}};tenir('#brake','frein');tenir('#cabre','cabre');$('#klax').onpointerdown=()=>{audio();klaxonner()};$('#piedb').onclick=()=>{audio();pied()};$('#vueb').onclick=()=>{if(S.mode==='ride')cond.vue()};
  c.addEventListener('contextmenu',e=>e.preventDefault());$('#mini').onclick=openMap;$('#close').onclick=()=>$('#map').hidden=true;$('#snd').onclick=()=>{audio();snd.on=!snd.on;$('#snd').textContent=snd.on?'Son activé':'Son coupé'};
  document.addEventListener('visibilitychange',()=>{if(!snd.c)return;if(document.hidden)snd.c.suspend();else if(!ferme)snd.c.resume()});
  addEventListener('resize',size)}
// descendre de son vehicule ou y remonter
function pied(){if(S.mode!=='ride'||ferme)return;if(S.veh==='pied'){if(!cond.monter())toast('Ton véhicule est plus loin','Rapproche-toi, ou choisis-en un dans « Travail ».')}else if(garage.essai)toast('Finis d’abord l’examen','');else if(cond.descendre()&&!vuPied){vuPied=1;toast('Tu es à pied',matchMedia('(pointer:coarse)').matches?'Pousse à fond pour courir. Rapproche-toi pour remonter.':'Maj pour courir, Espace pour sauter, F pour remonter.')}traffic.gare=cond.gar.g}
let vuPied=0;
const klaxonner=()=>{if(S.mode!=='ride'||S.veh==='pied'||cond.mer.est())return;if(S.veh==='velo')sons.sonnette();else sons.klaxon(S.x,S.z,S.veh==='moto'?2:0,2,.8);voix.klaxon();const fx=Math.sin(S.a),fz=Math.cos(S.a);for(const p of traffic.ppl)if(p.R){const dx=p.x-S.x,dz=p.z-S.z,f=dx*fx+dz*fz,l=dx*fz-dz*fx;if(f>0&&f<14&&Math.abs(l)<2.2){const q=Math.sign(l||1);p.fuite=1.3;p.fu=[fz*q,-fx*q]}}};
let hinted=0;const hint=()=>{if(S.mode==='ride'&&!hinted){hinted=1;setTimeout(()=>$('#help').classList.add('off'),3500)}};
// ---------- son : vent, mer, pneus. Que du bruit naturel, aucune musique
const snd={on:true};
function audio(){if(snd.c){if(snd.c.state==='suspended')snd.c.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=snd.c=new C,b=c.createBuffer(1,c.sampleRate*4,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.96+(Math.random()*2-1)*.2;d[i]=l}
  const mk=(type,f,q)=>{const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl).connect(g).connect(c.destination);s.start(0,Math.random()*3);return{g:g.gain,f:fl.frequency}};snd.wind=mk('bandpass',420,.5);snd.sea=mk('lowpass',400,.3);snd.ecume=mk('bandpass',2300,.35);snd.tyre=mk('highpass',1500,.4);snd.pluie=mk('highpass',900,.2)}
let seaD=0;
function sound(t){if(!snd.wind)return;const n=snd.c.currentTime,m=snd.on&&S.mode==='ride'?1:0,v=Math.abs(S.v);/* en vehicule a moteur, le vent reste derriere le moteur */snd.wind.g.setTargetAtTime(m*(.015+(S.veh==='velo'?v*v*.0022:Math.min(.3,v*v*.0006))),n,.2);snd.wind.f.setTargetAtTime(300+v*45,n,.2);snd.tyre.g.setTargetAtTime(m*v*(S.veh==='velo'?.007:S.veh==='pied'?0:.0022)*(S.off?2.6:1),n,.1);snd.pluie.g.setTargetAtTime(m*FXU.pluie.value*.16,n,.6);
  // deux trains de vagues : le rouleau gonfle, casse, puis l'ecume se retire en sifflant ; au large il n'y a plus de ressac
  const large=smooth(-3.5,-10,ground(S.x,S.z));let gr=0,ec=0;for(const[T,d]of[[7.4,0],[10.6,3.1]]){const p=((t+d)/T)%1;gr+=smooth(0,.24,p)*(1-smooth(.26,.72,p));ec+=smooth(.17,.3,p)*(1-smooth(.32,.95,p))}
  snd.sea.g.setTargetAtTime(m*(.02+seaD*(.05+.12*gr*(1-large*.75))),n,.18);snd.ecume.g.setTargetAtTime(m*seaD*(.012+.07*ec)*(1-large*.92),n,.14)}
// ---------- vols
const P0=new THREE.Vector3(),P1=new THREE.Vector3(),Q0=new THREE.Quaternion(),Q1=new THREE.Quaternion();let fly=null;
function flyTo(x,z,a,dur,arc=0){cond.mer.rentrer();S.x=x;S.z=z;S.a=a;S.v=S.st=S.lx=S.ly=S.roll=S.pitch=0;S.wh=S.whv=0;S.camA=null;S.y=ground(x,z)+.17;fly={t:0,dur,arc,p:camera.position.clone(),q:camera.quaternion.clone()};S.mode='fly';cond.cacher();document.body.classList.remove('riding')}
function flight(dt){fly.t+=Math.min(dt,.05);const t=clamp(fly.t/fly.dur,0,1),e=t*t*t*(t*(t*6-15)+10);cond.camera(P1,Q1,true);const h=smooth(0,.86,t),y0=fly.p.y,y=P1.y+(y0-P1.y)*Math.pow(1-e,1.35)+Math.sin(t*Math.PI)**2*fly.arc;camera.position.set(lerp(fly.p.x,P1.x,h),y,lerp(fly.p.z,P1.z,h));
  const gy=ground(camera.position.x,camera.position.z)+lerp(14,1.4,smooth(.8,1,t));if(camera.position.y<gy)camera.position.y=gy;
  P0.set(S.x+Math.sin(S.a)*14,S.y+1.2,S.z+Math.cos(S.a)*14);const m=new THREE.Matrix4().lookAt(camera.position,P0,camera.up);Q0.setFromRotationMatrix(m);if(camera.position.distanceTo(P0)<6)Q0.copy(Q1);const w=smooth(0,.35,t);camera.quaternion.copy(fly.q).slerp(Q0,w).slerp(Q1,smooth(.72,1,t));
  if(t>=1){S.mode='ride';cond.suivre();traffic.gare=cond.gar.g;fly=null;document.body.classList.add('riding');acc=frames=0}}
function snap(x,z,a,c){const r=(c===0&&nearRoad(x,z,170,0))||nearRoad(x,z,160,1)||nearRoad(x,z,400,2);if(!r)return[x,z,a||0];let h=Math.atan2(r.s.dx,r.s.dz);if(a===undefined&&r.d>3)a=Math.atan2(x-r.x,z-r.z);if(a!==undefined&&Math.cos(h-a)<0)h+=Math.PI;const o=Math.min(1.6,r.s.w*.22);return[r.x-Math.cos(h)*o,r.z+Math.sin(h)*o,h]}
function goTo(x,z,look,c){$('#map').hidden=true;audio();const[a,b,h]=snap(x,z,look,c);const d=Math.hypot(a-S.x,b-S.z);flyTo(a,b,h,clamp(2.6+d/900,3,6.5),clamp(d*.35,60,900))}
function goPose(p){$('#map').hidden=true;audio();const d=Math.hypot(p[0]-S.x,p[1]-S.z);flyTo(...p,clamp(2.6+d/900,3,6.5),clamp(d*.35,60,900))}
function rescue(){if(S.mode!=='ride')return;const[a,b,h]=snap(S.x,S.z,S.a);S.x=a;S.z=b;S.a=h;S.v=0}
// ---------- carte
const MS=3;let mapC;
function drawMap(){const w=mapC=document.createElement('canvas');w.width=Math.ceil((W.x1-W.x0)/MS);w.height=Math.ceil((W.z1-W.z0)/MS);const g=w.getContext('2d'),nx=W.nx,im=new ImageData(W.nx,W.nz),col=[[222,211,189],[176,190,132],[128,160,102],[240,224,180],[120,112,104]];
  for(let i=0;i<W.H.length;i++){const h=W.H[i],c=h<0?[92,160,186]:col[W.G[i]],s=h<0?1+Math.max(h,-20)*.012:clamp(1+((W.H[i+1]||h)-h)*.05,.8,1.15);im.data.set([c[0]*s,c[1]*s,c[2]*s,255],i*4)}const t=document.createElement('canvas');t.width=nx;t.height=W.nz;t.getContext('2d').putImageData(im,0,0);g.drawImage(t,-W.cell/MS/2,-W.cell/MS/2,nx*W.cell/MS,W.nz*W.cell/MS);
  const oi=orthoImage();if(oi)g.drawImage(oi.img,(oi.x0-W.x0)/MS,(oi.z0-W.z0)/MS,oi.size/MS,oi.size/MS);
  g.lineCap=g.lineJoin='round';for(const[f,cl]of[[1,'#5b4f3e'],[0,'#fffdf5']])for(const R of roads){if(R.c>2)continue;g.strokeStyle=!f&&R.c===0?'#f6cf6b':cl;g.lineWidth=[3.6,2,1.2][R.c]+f*1.2;g.beginPath();for(let i=0;i<R.p.length;i+=2)g.lineTo((R.p[i]-W.x0)/MS,(R.p[i+1]-W.z0)/MS);g.stroke()}}
function mini(){const c=$('#mini'),g=c.getContext('2d'),n=c.width;g.save();g.fillStyle='#5ca0ba';g.fillRect(0,0,n,n);g.translate(n/2,n*.62);g.rotate(S.a-Math.PI);g.scale(1.5,1.5);g.drawImage(mapC,-(S.x-W.x0)/MS,-(S.z-W.z0)/MS);g.restore();g.fillStyle='#c0392b';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(n/2,n*.62-13);g.lineTo(n/2+9,n*.62+9);g.lineTo(n/2,n*.62+4);g.lineTo(n/2-9,n*.62+9);g.closePath();g.stroke();g.fill();
  // la direction du repère, au bord de la petite carte
  const c2=garage&&garage.cible();if(c2){const dx=c2.x-S.x,dz=c2.z-S.z,a=S.a-Math.PI,k=1.5/MS;let X=(dx*Math.cos(a)-dz*Math.sin(a))*k,Y=(dx*Math.sin(a)+dz*Math.cos(a))*k;const cx=n/2+X,cy=n*.62+Y,ex=cx-n/2,ey=cy-n/2,l=Math.hypot(ex,ey),m=n/2-18,q=l>m?m/l:1;g.fillStyle='#f3c659';g.strokeStyle='#1c2a30';g.lineWidth=4;g.beginPath();g.arc(n/2+ex*q,n/2+ey*q,11,0,7);g.stroke();g.fill()}}
let mapV;
function openMap(){if(S.mode!=='ride')return;$('#map').hidden=false;const c=$('#big'),r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio);c.width=r.width*d;c.height=r.height*d;const g=c.getContext('2d'),k=Math.min(c.width/mapC.width,c.height/mapC.height),ox=(c.width-mapC.width*k)/2,oy=(c.height-mapC.height*k)/2;mapV={k,ox,oy,d};g.fillStyle='rgb(70,122,141)';g.fillRect(0,0,c.width,c.height);g.drawImage(mapC,ox,oy,mapC.width*k,mapC.height*k);
  const X=x=>ox+(x-W.x0)/MS*k,Y=z=>oy+(z-W.z0)/MS*k;g.font=`600 ${12*d}px Figtree,"Segoe UI",sans-serif`;g.textAlign='center';g.lineJoin='round';const boxes=[];
  for(const p of PLACES){const x=X(p.x),y=Y(p.z);g.fillStyle='#c0392b';g.strokeStyle='#fff';g.lineWidth=2*d;g.beginPath();g.arc(x,y,5*d,0,7);g.fill();g.stroke();const w=g.measureText(p.n).width,b=[x-w/2,y-20*d,x+w/2,y-6*d];if(boxes.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]))continue;boxes.push(b);g.lineWidth=3.5*d;g.strokeText(p.n,x,y-9*d);g.fillStyle='#2b2620';g.fillText(p.n,x,y-9*d)}
  const gv=cond.gar.g;if(eco)for(const m of[...eco.marques(),...(gv?[{x:gv.x,z:gv.z,n:'Ton véhicule',c:'#1f7a4d'}]:[])]){const x=X(m.x),y=Y(m.z);g.fillStyle=m.c;g.strokeStyle='#1c2a30';g.lineWidth=2.5*d;g.beginPath();g.arc(x,y,7*d,0,7);g.fill();g.stroke();g.lineWidth=3.5*d;g.strokeStyle='#fff';g.strokeText(m.n,x,y+22*d);g.fillStyle='#2b2620';g.fillText(m.n,x,y+22*d)}
  g.save();g.translate(X(S.x),Y(S.z));g.rotate(Math.PI-S.a);g.fillStyle='#17324a';g.strokeStyle='#fff';g.beginPath();g.moveTo(0,-11*d);g.lineTo(7*d,8*d);g.lineTo(0,4*d);g.lineTo(-7*d,8*d);g.closePath();g.stroke();g.fill();g.restore()}
const PLACES=[];
function places(){const f=(n,re,look,info)=>{const p=W.pois.find(q=>re.test(q[1]));if(p)PLACES.push({n,x:p[2],z:p[3],look,info})};
  const bouton=()=>{const h=$('#list');for(const p of PLACES){const b=document.createElement('button');b.textContent=p.n;b.onclick=()=>p.pose?goPose(p.pose):goTo(p.x,p.z,p.look,p.info?0:1);h.append(b)}};
  if(MORONI)lieuxMoroni(f);else lieuxRegion();bouton();
  $('#big').onclick=CLIC}
function lieuxRegion(){const m=REG.marche||(W.pois.find(p=>p[0]==='m')||[]).slice(2,4),c=REG.depart||[0,0,0];const x=m.length?m[0]:c[0],z=m.length?m[1]:c[1],q=nearRoad(x,z,200,1);PLACES.push({n:'Marché de '+REG.nom,marche:true,x,z,info:'Tu peux y vendre ce que tu ramasses.',pose:q?[q.x,q.z,Math.atan2(q.s.dx,q.s.dz)]:null});for(const l of REG.lieux||[])PLACES.push(l);const vu=new Set(PLACES.map(p=>p.n));for(const p of W.pois)if(p[0]==='q'&&!vu.has(p[1])&&PLACES.length<26){vu.add(p[1]);PLACES.push({n:p[1],x:p[2],z:p[3]})}}
function lieuxMoroni(f){
  f('Ancienne Mosquée du Vendredi',/^Ancienne Mosqu/,undefined,'Au bord du vieux port, elle remonte à 1427.');f('Grande Mosquée',/^Grande Mosquée$/,undefined,'La nouvelle mosquée du Vendredi (1998), au pied de la médina.');
  const g=landmarks.find(l=>l.k===21),q=PLACES.find(p=>p.n==='Grande Mosquée');if(g&&q){q.x=g.cx;q.z=g.cz}
  f('Marché Volo-Volo',/Volovolo/i,undefined,'Le grand marché de Moroni.');// arrivee : le point le plus loin, devant la facade, libre et avec la vue degagee
  const libre=(x,z)=>{for(const a of[-2,0,2])for(const b of[-2,0,2])if(occAt(x+a,z+b)&1)return false;return ground(x,z)>.8};
  const l=(n,L,info,r=34)=>{let p=null;for(let d=r;d>8&&!p;d-=2)for(const u of[0,.12,-.12,.25,-.25,.4,-.4,.6,-.6]){const[X,Z]=L.monde(u*L.w,L.d/2+d);if(!libre(X,Z))continue;let vu=true;for(let t=2;t<d-6&&vu;t+=2)for(const e of[-.22,0,.22]){const[a,b]=L.monde(u*L.w*(1-t/d*.5)+e*t,L.d/2+d-t);if(occAt(a,b)&1)vu=false}if(vu){p=[X,Z];break}}
    if(!p)p=L.monde(0,L.d/2+12);PLACES.push({n,x:L.x,z:L.z,info,pose:[...p,Math.atan2(L.x-p[0],L.z-p[1])]})};
  l('Place Badjanani',{x:25,z:38,d:0,monde:()=>[25,20]},'Le cœur de la médina, là où se fêtent les grands mariages.',0);PLACES[PLACES.length-1].pose=[27,19,Math.atan2(17.5-27,51-19)];
  l('Place de France',lieux.banqueFrance,'Le rond-point des banques, au centre-ville.');l('Banque centrale',lieux.banqueCentrale,'',34);l('Palais de Justice',lieux.justice,'',34);l('Musée des Comores',lieux.musee,'L’histoire et les objets de l’archipel.',34);l('Hôpital El Maarouf',lieux.hopital,'Le nouvel hôpital, avec son toit en vague.',84);l('Palais du Peuple',lieux.palaisPeuple,'La grande salle des assemblées, à Hamramba.',70);PLACES.push({n:'Le quai de Badjanani',x:-60,z:24,info:'Monte sur le muret et saute dans l’eau !',pose:[-45,17,-2.55]});for(const[n,k,i]of[['Stade de Malouzini','malouzini','Le grand stade omnisports, 10 000 places, pour les Jeux des îles.'],['Stade de Beaumer','beaumer','Le stade de Moroni, et son terrain de basket.'],['Stade Ajao','ajao','Le terrain en terre du centre-ville.'],['Terrain de Biskay','biskay','Le terrain du quartier, au bord de la route.'],['Lycée Saïd Mohamed Cheikh','lycee','Le grand lycée public de Moroni.'],['GSFA','gsfa','Le groupe scolaire Fundi Abdoulhamid.'],['École Henri Matisse','matisse','L’école française, à Hamramba.'],['Hôtel Retaj','retaj','L’ancien hôtel Moroni : entre dans le hall, la piscine est derrière.'],['Gare du Nord','gare','Les minibus partent d’ici vers le nord de l’île.']]){const L=lieux[k];PLACES.push({n,x:L.x,z:L.z,info:i,pose:L.pose})}l('Palais Kavhiridjewo',lieux.kavhiridjewo,'Les ruines du palais des sultans du Bambao, à Iconi.',34);f('Université',/^Université des Comores/);f('Corniche',/^Café de la Corniche/,undefined,'La route du bord de mer.');f('Gare du Nord',/^Gare du Nord/);f('Itsandra',/Itsandra Sim|^Sim Sim/,undefined,'Le village voisin, avec sa plage.');f('Iconi',/Poste d.Iconi/,undefined,'L’ancienne capitale du Bambao.');f('Mvouni',/^Mvouni/);f('Hamramba',/^École Française/);
  const mk=PLACES.find(p=>/Volo/.test(p.n));if(mk){let bs=-1;for(let a=0;a<6.28;a+=.1)for(let d=10;d<125;d+=12){const q=nearRoad(mk.x+Math.cos(a)*d,mk.z+Math.sin(a)*d,9,1);if(!q)continue;for(const f of[0,Math.PI]){const h=Math.atan2(q.s.dx,q.s.dz)+f,X=q.x-Math.cos(h)*1.2,Z=q.z+Math.sin(h)*1.2;let n=0;for(const o of props.stalls.h.near(X,Z,50)){const dx=o[0]-X,dz=o[2]-Z,l=Math.hypot(dx,dz);if(l<48&&(dx*Math.sin(h)+dz*Math.cos(h))/l>.8&&!(occAt(X+dx/2,Z+dz/2)&1))n+=1.5-l/48}if(n>bs){bs=n;mk.pose=[X,Z,h]}}}}
}
const CLIC=e=>{const r=e.target.getBoundingClientRect(),v=mapV;let x=((e.clientX-r.left)*v.d-v.ox)/v.k*MS+W.x0,z=((e.clientY-r.top)*v.d-v.oy)/v.k*MS+W.z0;if(x<W.x0||x>W.x1||z<W.z0||z>W.z1)return;for(const p of PLACES)if(Math.hypot(p.x-x,p.z-z)<14*v.d/v.k*MS){if(p.pose)return goPose(p.pose);x=p.x;z=p.z;break}goTo(x,z)};
let tt,lastT='';function toast(a,b){if(lastT===a)return;lastT=a;const e=$('#toast');e.innerHTML='';const s=document.createElement('b');s.textContent=a;e.append(s,b||'');e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{e.classList.remove('on');setTimeout(()=>lastT='',4000)},4200)}
const seen=new Set();let hudT=0;
function hud(dt){hudT+=dt;$('#kmh').textContent=Math.round(Math.abs(S.v)*3.6);if(hudT<.12)return;hudT=0;mini();{const b=$('#piedb'),p=S.veh==='pied',v=!p||cond.pres(),x=p?'Monter':'Descendre';if(b.textContent!==x)b.textContent=x;b.classList.toggle('loin',!v);$('#brake').textContent=p?(S.foot?'Tirer':'Sauter'):'Frein';traffic.gare=cond.gar.g}const r=S.road;let q='',bd=750;for(const p of W.pois)if(p[0]==='q'){const d=Math.hypot(p[2]-S.x,p[3]-S.z);if(d<bd&&p[1]!=='Moroni'){bd=d;q=p[1]}}
  const n=r&&r.s.n?r.s.n:'';$('#street').textContent=n||q||REG.nom;$('#area').textContent=n&&q?q:n?REG.nom:'';if(!document.body.classList.contains('en-jeu'))for(const p of PLACES)if(p.info&&!seen.has(p.n)&&Math.hypot(p.x-S.x,p.z-S.z)<60){seen.add(p.n);toast(p.n,p.info)}
  let s=0;for(let a=0;a<6.2;a+=.785)for(const d of[25,70,140])if(ground(S.x+Math.cos(a)*d,S.z+Math.sin(a)*d)<0)s+=d===25?.3:d===70?.14:.06;seaD=Math.min(1,s)}
// ---------- demarrage
function shadowRig(){if(!sun.castShadow)return;const h=camera.position.y-ground(camera.position.x,camera.position.z),R=clamp(45+h*1.3,58,1500),c=sun.shadow.camera;const f=P0.set(0,0,-1).applyQuaternion(camera.quaternion);f.y=0;f.normalize();let x=camera.position.x+f.x*R*.68,z=camera.position.z+f.z*R*.68;const px=2*R/sun.shadow.mapSize.x*4;x=Math.round(x/px)*px;z=Math.round(z/px)*px;const y=ground(x,z);
  if(Math.abs(c.right-R)>R*.02){c.left=c.bottom=-R;c.right=c.top=R;c.near=1;c.far=R*6+600;c.updateProjectionMatrix()}sun.shadow.normalBias=clamp(R*.0016,.05,1.2);sun.target.position.set(x,y,z);sun.position.copy(SUN).multiplyScalar(R*3+200).add(sun.target.position);sun.target.updateMatrixWorld()}
// ---------- heures de priere : bande jaune 10 min avant, jeu ferme pendant la priere (heure du lieu du joueur)
let ferme=false,prT=0;
function prieres(){const now=Date.now()+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?+Q.get('decal')||0:0)*60e3,e=priere(now),b=$('#bande'),o=$('#priere');
  if(e&&e.bientot){const p=e.bientot,mn=Math.max(1,Math.ceil((p.debut-now)/60e3));b.textContent=`La prière de ${p.nom} commence dans ${mn} min (${heure(p.debut)}, ${nomHeure()}). Le jeu s’arrêtera à ce moment-là pour que chacun aille prier, et reprendra vers ${heure(p.fin)}.`;b.hidden=false}else b.hidden=true;document.body.classList.toggle('bande',!b.hidden);
  ferme=!!(e&&e.ferme);o.hidden=!ferme;for(const q of['#ecop','#fxp','#map','#act'])$(q).inert=ferme;if(ferme){const p=e.ferme;$('#pr-t').textContent=`C’est l’heure de la prière de ${p.nom}`;$('#pr-m').innerHTML='';const m=$('#pr-m');m.append(`Va prier, le jeu est en pause jusqu’à `,Object.assign(document.createElement('b'),{textContent:heure(p.fin)}),`, ${nomHeure()}.`);for(const k in keys)keys[k]=0;if(snd.c&&snd.c.state==='running')snd.c.suspend()}else if(snd.c&&snd.c.state==='suspended'&&document.hasFocus())snd.c.resume()}
// ---------- effets : ce qui ne passe pas par les uniformes
let matStd=null;
function appliquerFX(k){
  if((k==='*'||k==='matiere')&&matStd!==FX.matiere){const av={...mats};matStd=FX.matiere;initMats(matStd);scene.traverse(o=>{for(const q in av){if(o.material===av[q])o.material=mats[q];if(o.customDepthMaterial===av[q])o.customDepthMaterial=mats[q]}})}
  if(k==='*'||k==='ombres'){const t=FX.ombres?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;if(renderer.shadowMap.type!==t){renderer.shadowMap.type=t;sun.shadow.needsUpdate=true;scene.traverse(o=>{if(o.material)for(const m of[].concat(o.material))m.needsUpdate=true})}}}
const cam0=new THREE.Vector3(-2500,1750,1500),look0=new THREE.Vector3(420,60,-60);let intro=0,last=0,waveT=0,charge=0,nf=0;
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(now-prT>1000){prT=now;prieres()}if(ferme)return;if(S.mode==='load'){if(now-charge<130)return;charge=now}const dt=clamp(raw,.001,S.mode==='load'?.2:.05);S.t+=dt;U.time.value=S.t;tick(dt);watch(Math.min(raw,.25))}
function tick(dt){
  if(U.wave.value<waveT)U.wave.value=Math.min(waveT,U.wave.value+dt*Math.max(260,(waveT-U.wave.value)*1.4));
  if(S.mode==='load'){intro+=dt;const k=1-Math.exp(-intro*.03);camera.position.copy(cam0).lerp(P0.set(-900,760,620),k);camera.lookAt(look0)}
  else if(S.mode==='fly')flight(dt);
  if(S.mode==='ride'){const n=Math.ceil(dt/.02);for(let i=0;i<n;i++)cond.ride(dt/n);cond.poser();cond.camera(camera.position,camera.quaternion);hud(dt)}
  if(cond)cond.mer.image(dt);if(eco){eco.update(dt,S.t);garage.update(dt,S.t);sons.update(dt);voix.update(dt)}
  const h=camera.position.y-Math.max(0,ground(camera.position.x,camera.position.z)),nr=S.mode==='ride'?.12:clamp(h*.05,.3,20);if(Math.abs(camera.near-nr)>nr*.1){camera.near=nr;camera.updateProjectionMatrix()}
  if(S.mode!=='load'&&!(nf%6))finesse(camera,h,MORONI);
  sky.position.copy(camera.position);sea.position.x=camera.position.x;sea.position.z=camera.position.z;
  if(S.mode!=='load'){const low=S.mode==='ride'||(fly&&fly.t/fly.dur>.45);updateVegetation(S.x,S.z,TIERS[tier].R,low);if(low)updatePools(S.x,S.z);traffic.update(dt,S.x,S.z,S.t,S,S.mode==='fly'&&fly.t<.1);props.wires.visible=h<120;if(S.mode==='ride'){const lim=[8000,5500,3600,2800,2200,1700][tier];for(const m of far)m.visible=m.boundingSphere.center.distanceTo(camera.position)<lim;const lb=[6000,4200,2900,2300,1800,1400][tier];for(const m of villes){const b=m.geometry.boundingSphere;m.visible=b.center.distanceTo(camera.position)-b.radius<(m.userData.det?260:lb)}}else{for(const m of far)m.visible=true;for(const m of villes)m.visible=!m.userData.det||h<250}props.boats.position.y=Math.sin(S.t*1.1)*.08;props.dhows.position.y=Math.sin(S.t*.8)*.12}
  if(S.mode!=='load')updateOrtho(camera.position.x,camera.position.z,h<600);
  amb.update(dt,{S,traffic,stalls:props&&props.stalls,h,onSlope});
  // ombres : redessinées une image sur 2 ou 3 selon l'appareil, elles sont calées sur une grille donc ne tremblent pas
  if(++nf%[1,1,2,2,3,3][tier]===0||amb.update.pas){shadowRig();sun.shadow.needsUpdate=true;amb.update.pas=false}
  sound(S.t);camera.updateMatrixWorld();FXU.sunV.value.copy(SUN).transformDirection(camera.matrixWorldInverse);
  // miroir : les flaques sous le vélo quand c'est mouillé, sinon la mer quand elle est proche
  const eau=FXU.mouille.value>.15&&S.mode==='ride'?ground(S.x,S.z)+.19:seaD>.02&&h<60?0:null;
  if(FX.reflets&&S.mode==='ride'&&eau!==null){/* aux paliers legers : une image sur deux, jamais la meme que les ombres */if(tier<2||nf%2===1||!FXU.refOn.value)miroir(renderer,scene,camera,eau,[...cond.meshes(),props.wires,...amb.cacher,...(eau?[]:[sea])],tier<2?.5:.33,eau?120:tier<2?420:260)}else FXU.refOn.value=0;
  rendre(renderer,scene,camera,SUN,Math.abs(S.v),S.t,tier,S.mode==='load');if(fxp)fxp.image(dt)}
const pause=()=>new Promise(r=>{const c=new MessageChannel;c.port1.onmessage=r;c.port2.postMessage(0)}),raf=()=>new Promise(r=>{let d=0;const f=()=>d++||r();requestAnimationFrame(f);setTimeout(f,120)});
function lieuBouton(){const c=lieu();$('#prlieu').textContent='Lieu des prières : '+(c.choisi?(c.geo?'ma position':c.nom):'à choisir')}
const enAttente=[];
async function boot(){
  if(premierLancement())ouvrirLieu(()=>{prT=0;lieuBouton()});lieuBouton();$('#prlieu').onclick=()=>ouvrirLieu(()=>{prT=0;lieuBouton()});
  renderer=new THREE.WebGLRenderer({canvas:$('#view'),antialias:tier>3,/* aux paliers 0 a 3 les bords sont deja lisses dans la chaine d'images */powerPreference:'high-performance'});renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.info.autoReset=true;
  scene=new THREE.Scene();scene.fog=new THREE.FogExp2(HAZE,.00006);camera=new THREE.PerspectiveCamera(68,1,8,60000);
  sun=new THREE.DirectionalLight('#ffe9c8',3.5);sun.castShadow=false;sun.shadow.autoUpdate=false;hemi=new THREE.HemisphereLight('#bcd7f2','#a8967a',1.8);scene.add(sun,sun.target,hemi);setTier(tier);chargerFX(tier);syncU();
  await chargerRegions();await loadWorld(p=>say(p*.22,REG.ile==='ngazidja'?'Le relief de Ngazidja':'Le relief de '+REG.nom));say(.24,'La photo vue du ciel');await loadOrtho(renderer);aplanir();releverRoutes();initOcc();matStd=FX.matiere;initMats(matStd);
  buildTerrain(scene);sky=creerCiel();sea=creerMer();scene.add(sky,sea);amb=initAmbiance({renderer,scene,camera,sun,hemi,ciel:sky});say(.3,'Les rues');requestAnimationFrame(t=>{last=t;frame(t)});await raf();await raf();document.body.classList.add('seen');
  initRoads();await pause();buildRoads(scene);await raf();
  let t=performance.now();for(const s of buildCity(scene)){waveT=s.d;say(.35+s.p*.4,`${Math.round(s.p*W.nb).toLocaleString('fr-FR')} bâtiments`);if(performance.now()-t>45){await pause();t=performance.now()}}
  bakeAO(occInfo(),W.x0,W.z0);await raf();for(const p of buildVegetation(scene,renderer)){say(.76+p*.16,'Cocotiers et manguiers');if(performance.now()-t>45){await pause();t=performance.now()}}
  say(.94,'Marchés, taxis et bateaux');await raf();const deja=new Set(scene.children);props=buildProps(scene);creerNature(scene);traffic=new Traffic(scene);sons=initSons({snd,S,ext:()=>!!cond&&cond.ext,traffic,stalls:props.stalls,heure:()=>amb.heure,nuit:()=>FXU.nuit?FXU.nuit.value:0});cond=initConduite({S,keys,entree,toast,scene,traffic,makeBike,son:sons});cond.mouille(()=>FXU.mouille.value);/* gens, vehicules et objets restent caches jusqu'au bout : la carte graphique ne prepare leurs matieres qu'une fois, avec les ombres */for(const o of scene.children)if(!deja.has(o)&&o.visible){o.visible=false;enAttente.push(o)}amb.preparer();amb.poserLampes([...props.lampes,...lampesLieux]);amb.creerFaisceaux(25);drawMap();places();controls();fxp=panneau(appliquerFX,()=>tier,()=>amb.pleuvoir());$('#fxb').onclick=()=>{$('#map').hidden=true;fxp.ouvrir()};appliquerFX('*');eco=initEco({scene,S,keys,toast,places:PLACES,recommence:()=>cond.changer('velo')});garage=initGarage({scene,S,eco,places:PLACES,toast,conduite:cond,son:sons,keys,secours:rescue,aller:(x,z,a)=>{$('#map').hidden=true;audio();flyTo(x,z,a,4,160)}});if(garage.cache){const b=document.createElement('button');b.textContent='Voiture d’essai (douane)';b.onclick=()=>garage.cache.yAller();$('#list').prepend(b)}eco.brancher(garage);if(MORONI)garage.brancherJeux(initJeux({scene,S,eco,garage,cond,toast,keys,entree,traffic,places:PLACES,son:sons}));garage.brancherVoyage(initVoyage({S,eco,garage,toast,lieux}));voix=initVoix({snd,S,traffic,stalls:props.stalls,camera,enTaxi:()=>VEH[S.veh].type==='auto',sansClient:()=>!garage.job});garage.surMerci=()=>voix.reagir('merci',14);if(garage.lieu){const p=garage.lieu,b=document.createElement('button');b.textContent='Garage';b.onclick=()=>goPose(p.pose);$('#list').insertBefore(b,$('#list').children[3]||null)}say(.98,'On descend');await raf();
  let st=startPose();if(Q.has('pos')){const p=Q.get('pos').split(',').map(Number);st=p}
  while(U.wave.value<3200)await raf();say(1);
  document.body.classList.add('ready');for(const o of enAttente)o.visible=true;/* calque 1 : vu par le joueur, pas dessine dans les reflets */camera.layers.enable(1);for(const m of scene.children)if(m.userData.det||m.material===mats.gens||m.material===mats.road||m.name==='enseignes')m.layers.set(1);S.mode='fly';sun.castShadow=!!TIERS[tier].sh;
  if(Q.has('pos')){flyTo(...st,.2)}else flyTo(...st,8.5);
  window.G={S,U,eco,amb,FX,FXU,appliquerFX,syncU,props,camera,renderer,scene,W,goTo,PLACES,keys,tick,TIERS,setTier,get tier(){return tier},landmarks,lieux,nearRoad,flyTo,traffic,occAt,far,ride:d=>cond.ride(d),vehicule:v=>cond.changer(v),cond,garage,sons,voix,snd,entree,obstacles,buildings,roads,ground};}
function startPose(){const v=arrivee();if(v){if(v.veh&&VEH[v.veh]&&v.veh!=='pied'&&eco.etat().vehicules.includes(v.veh))cond.changer(v.veh);if(v.x!==undefined){const[x,z]=enLocal(v.x,v.z),q=nearRoad(clamp(x,W.x0+45,W.x1-45),clamp(z,W.z0+45,W.z1-45),600,1);if(q){let h=Math.atan2(q.s.dx,q.s.dz);if(Math.cos(h-v.a)<0)h+=Math.PI;return[q.x-Math.cos(h)*1.2,q.z+Math.sin(h)*1.2,h]}}else if(v.port&&(MORONI||REG.port)){const o=MORONI?PORT:REG.port,q=nearRoad(o[0],o[1],400,2);if(q){const h=Math.atan2(q.s.dx,q.s.dz);return[q.x-Math.cos(h)*1.2,q.z+Math.sin(h)*1.2,h]}}else if(MORONI&&lieux.gare)return lieux.gare.pose}if(!MORONI){const d=REG.depart||[(W.x0+W.x1)/2,(W.z0+W.z1)/2,0],q=REG.depart&&nearRoad(d[0],d[1],12,4)||nearRoad(d[0],d[1],3000,1);if(!q)return[d[0],d[1],d[2]||0];let h=Math.atan2(q.s.dx,q.s.dz);if(d[2]!==undefined&&Math.cos(h-d[2])<0)h+=Math.PI;return[q.x-Math.cos(h)*1.2,q.z+Math.sin(h)*1.2,h]}const l=landmarks.find(l=>l.k===20);let best=null,bs=-1e9;for(let a=0;a<6.28;a+=.13)for(const d of[40,50,60,75,90,105]){const r=nearRoad(l.cx+Math.cos(a)*d,l.cz+Math.sin(a)*d,14,1);if(!r)continue;const to=Math.atan2(l.cx-r.x,l.cz-r.z);let h=Math.atan2(r.s.dx,r.s.dz);if(Math.cos(h-to)<0)h+=Math.PI;let bl=0;for(let t=.1;t<.85;t+=.05)if(occAt(lerp(r.x,l.cx,t),lerp(r.z,l.cz,t))&1)bl++;const D=Math.hypot(l.cx-r.x,l.cz-r.z);const s=Math.cos(h-to)*7-bl*.6-(D<32?3:0)-(r.s.c?0:.0);if(s>bs){bs=s;best=[r.x,r.z,h]}}const[x,z,h]=best;return[x-Math.cos(h)*1.2,z+Math.sin(h)*1.2,h]}
boot().catch(e=>{console.error(e);if(!MORONI&&!/WebGL/i.test(e.message)&&retourMoroni())return;$('#step').textContent=/WebGL/i.test(e.message)?'Ce navigateur ne sait pas afficher la 3D. Essaie avec Chrome ou Safari à jour.':'Le chargement a échoué. Vérifie ta connexion et recharge la page.';$('#bar').style.display='none'});

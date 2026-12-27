import * as THREE from 'three';
import {rng,pick} from './util.js';
const S=512;
function cv(w,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d',{willReadFrequently:true})]}
// Une facade par couche. L'alpha dit ou la couleur de la maison s'applique.
export function facadeArray(){
  const L=17,data=new Uint8Array(S*S*4*L),r=rng(7);
  const base=(g,a=1)=>{ // enduit : taches, coulures
    g.fillStyle='#f1eee6';g.fillRect(0,0,S,S);
    for(let i=0;i<150;i++){const w=20+r()*95,x=r()*S,y=r()*S,c=r()<.5?'90,80,62':'255,255,255',l=g.createRadialGradient(x,y,0,x,y,w);l.addColorStop(0,`rgba(${c},${.03+r()*.09})`);l.addColorStop(1,`rgba(${c},0)`);g.fillStyle=l;g.fillRect(x-w,y-w,w*2,w*2)}
    for(let i=0;i<26;i++){const x=r()*S,h=40+r()*190,l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,`rgba(70,62,50,${.05+r()*.12})`);l.addColorStop(1,'rgba(70,62,50,0)');g.fillStyle=l;g.fillRect(x,0,3+r()*12,h)}
    const l=g.createLinearGradient(0,S-90,0,S);l.addColorStop(0,'rgba(110,78,50,0)');l.addColorStop(1,'rgba(110,78,50,.28)');g.fillStyle=l;g.fillRect(0,S-90,S,90)};
  const solid=[];// rectangles qui gardent leur propre couleur
  const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);solid.push([x,y,w,h])};
  const shade=(g,x,y,w,h)=>{g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-6,y-6,w+12,8);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-12,y+h,w+24,9);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x-12,y+h+9,w+24,7)};
  const glass=(g,x,y,w,h)=>{const l=g.createLinearGradient(x,y,x+w,y+h);l.addColorStop(0,'#26333c');l.addColorStop(.5,'#3d5160');l.addColorStop(1,'#1b242b');g.fillStyle=l;g.fillRect(x,y,w,h);solid.push([x,y,w,h])};
  const arch=(g,x,y,w,h)=>{g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w*.62);g.quadraticCurveTo(x+w*.06,y+w*.18,x+w/2,y);g.quadraticCurveTo(x+w*.94,y+w*.18,x+w,y+w*.62);g.lineTo(x+w,y+h);g.closePath()};
  const draw=[
    g=>base(g),
    g=>{base(g);shade(g,170,150,172,190);glass(g,170,150,172,190);for(const x of[88,342]){box(g,x,146,82,198,'#4d7f86');for(let y=156;y<336;y+=13){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+9,y,64,5)}}g.fillStyle='#e9e4d8';g.fillRect(252,150,8,190)},
    g=>{base(g);shade(g,146,150,220,180);glass(g,146,150,220,180);g.strokeStyle='#e8e6df';g.lineWidth=6;for(let x=158;x<366;x+=24){g.beginPath();g.moveTo(x,150);g.lineTo(x,330);g.stroke()}for(const y of[180,240,300]){g.beginPath();g.moveTo(146,y);g.lineTo(366,y);g.stroke()}g.lineWidth=10;g.strokeRect(146,150,220,180)},
    g=>{base(g);box(g,164,170,184,342,'#6b4326');g.strokeStyle='#4a2c17';g.lineWidth=7;g.strokeRect(164,170,184,346);g.strokeRect(256,170,0,342);for(const x of[182,270])for(const y of[196,340]){g.fillStyle='#7d5231';g.fillRect(x,y,62,118);g.strokeStyle='#4a2c17';g.lineWidth=4;g.strokeRect(x,y,62,118)}g.fillStyle='rgba(255,255,255,.4)';g.fillRect(140,150,232,14);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(140,164,232,8)},
    g=>{base(g);for(const x of[96,274]){shade(g,x,160,142,170);glass(g,x,160,142,170);for(let y=164;y<328;y+=20){g.fillStyle='rgba(205,222,225,.62)';g.fillRect(x+6,y,130,12);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+6,y,130,2)}g.strokeStyle='#8a8f90';g.lineWidth=6;g.strokeRect(x,160,142,170)}},
    g=>{base(g);box(g,60,70,392,442,'#2e2b28');glass(g,190,150,132,300);g.fillStyle='#5a5148';g.fillRect(60,70,392,26);solid.pop();solid.pop();solid.push([60,70,392,300],[66,370,380,142]);g.fillStyle='#ece7db';g.fillRect(40,366,432,14);for(let x=48;x<470;x+=26){g.fillRect(x,380,12,112)}g.fillRect(40,490,432,22);solid.pop();solid.push([60,380,392,110])},
    g=>{base(g);box(g,48,118,416,394,'#2a211b');for(let y=232;y<440;y+=74){let x=58;while(x<440){const w=14+r()*34,h=18+r()*34,c=pick(r,['#a8483a','#c9a24a','#5b8762','#4d7896','#d8d2c4','#a8683c','#e4dccb','#8a6f52']);if(r()<.16){x+=w;continue}g.fillStyle=c;if(r()<.4){g.beginPath();g.ellipse(x+w/2,y-h/2,w/2,h/2,0,0,7);g.fill()}else g.fillRect(x,y-h,w,h);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+3,y-h*.7,w*.5,4);x+=w+3}g.fillStyle='#6a5138';g.fillRect(52,y,408,8)}for(let x=56;x<440;x+=80){g.fillStyle='#8c6a44';g.fillRect(x,452,72,58);for(let k=0;k<9;k++){g.fillStyle=pick(r,['#c98a35','#8ba04a','#b5503a','#d8c25a']);g.beginPath();g.arc(x+10+k*7,450+(k%2)*5,9,0,7);g.fill()}}g.fillStyle='rgba(20,14,10,.4)';g.fillRect(48,118,416,70);g.fillStyle='#7b8287';g.fillRect(40,96,432,34);for(let y=100;y<130;y+=8){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(40,y,432,3)}solid.push([40,96,432,34])},
    g=>{base(g);const c='#3c7a63';for(const x of[52,262]){box(g,x,120,198,392,c);for(let k=0;k<4;k++){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=5;g.strokeRect(x+12,132+k*94,174,82)}g.fillStyle='rgba(120,60,25,.28)';g.fillRect(x,430,198,82)}g.fillStyle='#d9d2c2';g.fillRect(228,300,14,34)},
    g=>{base(g);g.fillStyle='#fff';arch(g,96,70,320,442);g.fill();g.fillStyle='#d6d2c4';arch(g,122,104,268,408);g.fill();const l=g.createLinearGradient(0,140,0,512);l.addColorStop(0,'#253037');l.addColorStop(1,'#46545a');g.fillStyle=l;arch(g,146,140,220,372);g.fill();solid.push([160,230,192,282]);g.strokeStyle='#e9e6da';g.lineWidth=7;for(const y of[290,390]){g.beginPath();g.moveTo(146,y);g.lineTo(366,y);g.stroke()}g.beginPath();g.moveTo(256,142);g.lineTo(256,512);g.stroke()},
    g=>{base(g);for(let y=110;y<330;y+=44)for(let x=40;x<470;x+=44){g.fillStyle='#38352f';g.fillRect(x+4,y+4,34,34);g.fillStyle='#c9c4b6';g.save();g.translate(x+21,y+21);g.rotate(.785);g.fillRect(-9,-9,18,18);g.restore()}solid.push([40,110,436,220]);g.fillStyle='rgba(60,110,160,.55)';g.fillRect(0,372,S,140)},
    g=>{g.fillStyle='#b9b4a9';g.fillRect(0,0,S,S);for(let i=0;i<900;i++){g.fillStyle=`rgba(${r()<.6?'60,55,48':'240,235,225'},${r()*.09})`;const w=6+r()*70;g.beginPath();g.ellipse(r()*S,r()*S,w,w*.6,r()*3,0,7);g.fill()}},
    g=>{for(let x=0;x<S;x++){const v=205+Math.sin(x/S*Math.PI*2*26)*38;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,0,1,S)}for(let i=0;i<110;i++){g.fillStyle=`rgba(${r()<.6?'120,62,30':'40,36,32'},${.04+r()*.14})`;g.fillRect(r()*S,r()*S,10+r()*60,30+r()*220)}for(const y of[0,256]){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,y,S,5)}},
    g=>{g.fillStyle='#3c3936';g.fillRect(0,0,S,S);for(let i=0;i<150;i++){const v=62+r()*46;g.fillStyle=`rgb(${v+5},${v+2},${v})`;const w=22+r()*40;g.beginPath();g.ellipse(r()*S,r()*S,w,w*.7,r()*3,0,7);g.fill();g.strokeStyle='#8d877c';g.lineWidth=3;g.stroke()}solid.push([0,0,S,S])},
    g=>{for(let x=0;x<S;x++){const v=190+Math.sin(x/S*Math.PI*2*20)*42;g.fillStyle=`rgb(${v},${v*.99},${v*.97})`;g.fillRect(x,0,1,S)}for(let i=0;i<70;i++){g.fillStyle=`rgba(130,64,28,${.05+r()*.2})`;g.fillRect(r()*S,r()*S,8+r()*50,40+r()*260)}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(170,0,5,S);g.fillRect(400,0,5,S)},
    g=>{g.fillStyle='#8f8b83';g.fillRect(0,0,S,S);const h=S/13;for(let j=0;j<13;j++)for(let i=-1;i<6;i++){const v=146+r()*30;g.fillStyle=`rgb(${v},${v-3},${v-10})`;g.fillRect(i*96+(j%2)*48+3,j*h+3,90,h-6)}solid.push([0,0,S,S])},
    g=>{base(g);box(g,140,130,232,382,'#4b2c18');g.fillStyle='#6a4024';g.fillRect(140,130,232,58);for(let i=0;i<14;i++){g.fillStyle='#8a5a34';g.beginPath();g.arc(156+i*16.5,160,6,0,7);g.fill()}for(const x of[158,264]){g.fillStyle='#5d361d';g.fillRect(x,200,92,300);for(let y=216;y<490;y+=44)for(const k of[22,70]){g.fillStyle='#c79a4b';g.beginPath();g.arc(x+k,y,7,0,7);g.fill()}}g.fillStyle='#3a2110';g.fillRect(250,196,14,316)},
    g=>{g.fillStyle='#fff';g.fillRect(0,0,S,S)}
  ];
  draw.forEach((f,i)=>{const [,g]=cv(S);solid.length=0;f(g);const d=g.getImageData(0,0,S,S).data,o=i*S*S*4;
    // vertical retourne : v monte
    for(let y=0;y<S;y++)data.set(d.subarray((S-1-y)*S*4,(S-y)*S*4),o+y*S*4);
    for(const[x,y,w,h]of solid)for(let b=Math.max(0,y);b<Math.min(S,y+h);b++)for(let a=Math.max(0,x|0);a<Math.min(S,x+w);a++)data[o+((S-1-(b|0))*S+a)*4+3]=0;});
  const t=new THREE.DataArrayTexture(data,S,S,L);t.format=THREE.RGBAFormat;t.colorSpace=THREE.SRGBColorSpace;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
function tileNoise(n,oct,seed){const o=new Float32Array(n*n);let a=1,s=0;for(let k=0,c=4;k<oct;k++,c*=2,a*=.55){s+=a;const r=rng(seed+k),g=Float32Array.from({length:c*c},r);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let u=x/n*c,v=y/n*c;const i=u|0,j=v|0;u-=i;v-=j;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=g[j*c+i],q=g[j*c+(i+1)%c],w=g[(j+1)%c*c+i],e=g[(j+1)%c*c+(i+1)%c];o[y*n+x]+=a*(p+(q-p)*u+(w-p)*v+(p-q-w+e)*u*v)}}for(let i=0;i<o.length;i++)o[i]/=s;return o}
const dt=(d,w,h)=>{const t=new THREE.DataTexture(d,w,h);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
// r : grain fin, g : taches larges, b/a : pente des vagues
export function noiseTex(){const n=256,a=tileNoise(n,6,3),b=tileNoise(n,4,40),w=tileNoise(n,5,90),d=new Uint8Array(n*n*4);
  const r=rng(5);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;d[i*4]=Math.min(255,(a[i]*.75+r()*.25)*255);d[i*4+1]=b[i]*255;d[i*4+2]=128+(w[y*n+(x+1)%n]-w[i])*1500;d[i*4+3]=128+(w[(y+1)%n*n+x]-w[i])*1500}return dt(d,n,n)}
export function cloudTex(){const n=512,a=tileNoise(n,7,11),d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){d[i*4]=d[i*4+1]=d[i*4+2]=255;d[i*4+3]=Math.max(0,Math.min(1,(a[i]-.5)*4.2))*255}return dt(d,n,n)}
export function leafTex(){ // a gauche une palme, a droite un bouquet de feuilles
  const [c,g]=cv(1024,512),r=rng(9);g.lineCap='round';
  for(let i=0;i<150;i++){const t=i/150,x=10+t*490,l=(1-t*t*.75)*125*Math.min(1,t*7+.25);for(const s of[-1,1]){const v=90+r()*70;g.strokeStyle=`rgb(${v*.78|0},${v|0},${v*.45|0})`;g.lineWidth=7-3*t;g.beginPath();g.moveTo(x,256);g.quadraticCurveTo(x+34,256+s*l*.6,x+58+r()*10,256+s*l);g.stroke()}}
  g.strokeStyle='#b0a45c';g.lineWidth=9;g.beginPath();g.moveTo(0,256);g.lineTo(505,256);g.stroke();
  for(let i=0;i<520;i++){const a=r()*7,d=Math.sqrt(r())*218,x=768+Math.cos(a)*d,y=256+Math.sin(a)*d,v=70+r()*95;g.fillStyle=`rgb(${v*.74|0},${v|0},${v*.44|0})`;g.beginPath();g.ellipse(x,y,24+r()*12,9+r()*5,r()*7,0,7);g.fill()}
  const im=g.getImageData(0,0,1024,512),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]<8){d[i]=70;d[i+1]=110;d[i+2]=40}g.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
export function signAtlas(list){ // enseignes
  const [c,g]=cv(2048,2048),R=42,r=rng(21);let x=0,y=0;const st={p:['#1d7a45','#fff'],b:['#143f7a','#fff'],r:['#b23a22','#fff3d6'],f:['#e0b400','#1b1b1b'],h:['#134a50','#f3e6c0'],m:['#8a4b12','#fff'],e:['#e9e3d2','#1f3a5c'],s:0,o:0};
  const alt=[['#e8e2d2','#a3271c'],['#f2c230','#1d1d1d'],['#1f5fa0','#fff'],['#a3271c','#fff'],['#22604a','#fff'],['#f0ede4','#1d4f7a'],['#d86a1f','#fff'],['#35302b','#f0d9a0']];
  for(const s of list){g.font='700 25px "Segoe UI",Arial,sans-serif';const w=Math.min(620,Math.ceil(g.measureText(s.t).width)+28);if(x+w>2048){x=0;y+=R}if(y+R>2048){s.uv=null;continue}
    const[a,b]=st[s.k]||pick(r,alt);g.fillStyle=a;g.fillRect(x,y,w,R);g.strokeStyle=b;g.globalAlpha=.5;g.lineWidth=2;g.strokeRect(x+3,y+3,w-6,R-6);g.globalAlpha=1;g.fillStyle=b;g.textAlign='center';g.textBaseline='middle';g.fillText(s.t,x+w/2,y+R/2+1,w-18);
    s.uv=[x/2048,1-(y+R)/2048,(x+w)/2048,1-y/2048];s.a=w/R;x+=w}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}

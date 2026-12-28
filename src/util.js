export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export const pick=(r,a)=>a[r()*a.length|0];
import {BASE,CARTE} from './regions.js';
// --- donnees et relief
export const W={};
export async function loadWorld(onP){
  const get=async(u,json)=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return json?r.json():r.arrayBuffer()};
  let n=0;const st=p=>p.then(v=>(onP(++n/3),v));
  const [d,bin,ile]=await Promise.all([st(get(BASE+CARTE,1)),st(get(BASE+'relief.bin')),st(get(BASE+'ile.json',1))]);
  Object.assign(W,d);W.x1=W.x0+(W.nx-1)*W.cell;W.z1=W.z0+(W.nz-1)*W.cell;
  const N=W.nx*W.nz,h=new Uint16Array(bin,0,N);W.H=new Float32Array(N);for(let i=0;i<N;i++)W.H[i]=h[i]/(W.hk||40)-60;
  W.G=new Uint8Array(bin,N*2,N);const o=N*2+N+(N&1);
  const f=new Uint16Array(bin,o,ile.nx*ile.nz);W.ile=ile;ile.H=Float32Array.from(f,v=>v/20-100);
}
export function ground(x,z){const Q=W.quai;if(Q&&x>-180&&x<92&&z>-125&&z<141&&Q.mer(x,z))return Q.fond(x,z,relief(Q.F,x,z));return relief(W.H,x,z)}
function relief(H,x,z){
  let fx=(x-W.x0)/W.cell,fz=(z-W.z0)/W.cell;fx=clamp(fx,0,W.nx-1.001);fz=clamp(fz,0,W.nz-1.001);
  const i=fx|0,j=fz|0;fx-=i;fz-=j;const k=j*W.nx+i,a=H[k],b=H[k+1],c=H[k+W.nx],d=H[k+W.nx+1];
  return fx+fz<1?a+fx*(b-a)+fz*(c-a):d+(1-fx)*(c-d)+(1-fz)*(b-d);
}
export const kindAt=(x,z)=>W.G[clamp(Math.round((z-W.z0)/W.cell),0,W.nz-1)*W.nx+clamp(Math.round((x-W.x0)/W.cell),0,W.nx-1)];
// --- occupation fine (4 m) : 1 batiment, 2 route
const OC=4;let occ,ow,oh;
export function initOcc(){ow=Math.ceil((W.x1-W.x0)/OC);oh=Math.ceil((W.z1-W.z0)/OC);occ=new Uint8Array(ow*oh)}
export const occInfo=()=>({occ,ow,oh,OC});
export function occAt(x,z){const i=(x-W.x0)/OC|0,j=(z-W.z0)/OC|0;return i<0||j<0||i>=ow||j>=oh?9:occ[j*ow+i]}
export function occDisc(x,z,r,v){for(let j=(z-r-W.z0)/OC|0;j<=(z+r-W.z0)/OC;j++)for(let i=(x-r-W.x0)/OC|0;i<=(x+r-W.x0)/OC;i++)if(i>=0&&j>=0&&i<ow&&j<oh)occ[j*ow+i]|=v}
export function occPoly(p){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);b=Math.max(b,p[i]);c=Math.min(c,p[i+1]);d=Math.max(d,p[i+1])}
  for(let j=(c-W.z0)/OC|0;j<=(d-W.z0)/OC;j++)for(let i=(a-W.x0)/OC|0;i<=(b-W.x0)/OC;i++)if(i>=0&&j>=0&&i<ow&&j<oh)occ[j*ow+i]|=1}
export function inPoly(p,x,z){let r=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])r=!r;return r}
// --- index spatial
export class Hash{constructor(s){this.s=s;this.m=new Map()}
  add(v,x0,z0,x1,z1){const s=this.s;for(let i=Math.floor(x0/s);i<=Math.floor(x1/s);i++)for(let j=Math.floor(z0/s);j<=Math.floor(z1/s);j++){const k=i*10007+j;const a=this.m.get(k);a?a.push(v):this.m.set(k,[v])}}
  near(x,z,r,out=new Set){const s=this.s;for(let i=Math.floor((x-r)/s);i<=Math.floor((x+r)/s);i++)for(let j=Math.floor((z-r)/s);j<=Math.floor((z+r)/s);j++){const a=this.m.get(i*10007+j);if(a)for(const v of a)out.add(v)}return out}}

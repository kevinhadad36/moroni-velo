// Les curiosites naturelles des regions : lacs de montagne et cretes de rochers (le Dos du Dragon).
import * as THREE from 'three';
import {W,ground,rng,inPoly} from './util.js';
import {mats} from './city.js';
import {obstacle} from './life.js';
import {creerMer} from './ambiance.js';
export const dansLac=(x,z)=>{for(const l of W.lacs||[])if(inPoly(l[1],x,z))return true;return false};
export function creerNature(scene){
  for(const l of W.lacs||[])scene.add(creerMer(l));
  if(!W.rochers)return;const p=[],c=[],r=rng(41),col=new THREE.Color();
  for(const[x,z,h,R,a]of W.rochers){const g=new THREE.IcosahedronGeometry(1,3),q=g.attributes.position,s=r()*50,y0=ground(x,z)-1.2,ca=Math.cos(a),sa=Math.sin(a),pen=(r()-.5)*.35,H=h+1.2;
    for(let i=0;i<q.count;i++){let X=q.getX(i),Y=q.getY(i),Z=q.getZ(i);const n=Math.sin(X*3.1+s)*Math.sin(Y*2.7+s*1.3)*Math.sin(Z*3.7+s*.7)*.3+Math.sin(X*7.3+s*2)*Math.sin(Y*6.1)*Math.sin(Z*8.3+s)*.1,t=(Y+1)/2,k=(1+n)*(1-.72*Math.pow(t,1.35));X*=k*R*.72;Z*=k*R*1.25;Y=t*(1+n*.4)*H;X+=pen*Y*.4;q.setXYZ(i,x+X*ca+Z*sa,y0+Y,z-X*sa+Z*ca)}
    g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<q.count;i++){p.push(q.getX(i),q.getY(i),q.getZ(i));const f=Math.floor(i/3),m=N.getY(i)>.28+((f*37)%11)*.035,v=((f*53)%17)/17*.05;col.setRGB((m?.27:.2)+v,(m?.34:.185)+v,(m?.15:.17)+v,THREE.SRGBColorSpace);c.push(col.r,col.g,col.b)}
    obstacle({x,z,a,hx:R*.6,hz:R*1.05})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mats.solid);m.castShadow=m.receiveShadow=true;scene.add(m)}

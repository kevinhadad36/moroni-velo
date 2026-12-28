// La Gare du Nord : la cour en terre ou se rangent les minibus, relevee vehicule par vehicule sur la photo aerienne de 2017.
import {inPoly,occDisc} from './util.js';
const X=p=>865+p*.13333,Z=p=>-2000+p*.13333;
export const COUR=[425,288,470,268,512,322,528,410,545,480,540,545,500,590,372,648,340,642,322,560,300,470,360,380].map((v,i)=>i%2?Z(v):X(v));
// [px,py, sens dx, dz] : rangs en epi, puis rangs du fond
const epi=[475,306,466,334,453,347,441,363,428,380,417,394,403,413,391,434,378,453,418,455,370,470,348,476,332,494],fond=[[500,405,1,-.42],[487,453,1,-.15],[493,473,1,.02],[494,494,1,-.12],[503,512,1,-.2],[505,532,1,-.18],[450,484,1,-.42],[410,503,1,-.38],[415,527,1,-.1],[458,509,1,.25]],bas=[[370,603],[391,588],[414,580],[441,582],[458,572],[477,566]],bord=[[380,186,1,.3],[352,219,1,.45],[343,237,1,.45],[328,251,1,.5],[310,281,1,.6],[283,319,1,.45]];
export const BUS=[];for(let i=0;i<epi.length;i+=2)BUS.push([epi[i],epi[i+1],.86,.5]);for(const f of fond)BUS.push(f);for(const[a,b]of bas)BUS.push([a,b,.24,.97]);for(const b of bord)BUS.push(b);
for(let i=0;i<BUS.length;i++){const[a,b,c,d]=BUS[i];BUS[i]={x:X(a),z:Z(b),a:Math.atan2(c,d)+(i%5===2?Math.PI:0),col:['#eceae4','#f3f1ea','#e4e6e6','#efeee8','#eceae4','#dfe3e6','#f1efe9','#5f8fb8'][i%8],n:i%11===7?'puce':i%13===9?'doyen':'safari'}}
export const PARASOLS=[[312,455],[318,436],[326,421],[336,407],[346,394],[356,380],[366,365],[374,352],[384,338],[393,325],[403,313],[414,303],[518,414],[523,434],[526,455],[530,476],[534,497],[534,516]].map(([a,b])=>[X(a),Z(b)]);
// ceux qui attendent le depart : [x, z, regard, type 0 homme 1 jeune 2 femme]
export const ATTENTE=[[330,447,.9,2],[343,428,2.4,2],[352,402,1,0],[362,388,-2,1],[379,366,1.2,2],[390,351,2.6,0],[398,332,.4,2],[409,322,2,1],[432,296,-.6,0],[446,292,.7,1],[512,428,-1.4,2],[514,446,-1.8,2],[517,466,-1.2,0],[520,488,-2.2,1],[440,432,.2,0],[434,440,1.9,1],[470,440,2.2,2],[474,430,-1,2],[352,520,1.2,0],[362,532,-1.9,1],[346,548,.8,2],[356,560,2,2],[392,556,0,0],[433,555,3,1]].map(([a,b,c,d])=>[X(a),Z(b),c,d]);
export function libererGare(){for(let i=0;i<COUR.length;i+=2);const x0=X(300),x1=X(548),z0=Z(265),z1=Z(650);for(let x=x0;x<=x1;x+=3)for(let z=z0;z<=z1;z+=3)if(inPoly(COUR,x,z))occDisc(x,z,1,4)}

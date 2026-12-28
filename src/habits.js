// Les tissus des personnages, calcules dans la carte graphique d'apres un releve de vrais habits (marche de Volo-Volo, madjlis, shiromani de musee).
// Le code du tissu est dans uv.y (ET) ; tout est dessine dans le repere du corps au repos, donc les plis suivent les gestes. Aucun visage, aucune ecriture.
import * as THREE from 'three';
export const ET={peau:1,maille:2,jean:3,kandu:4,robe:5,voile:6,chaussure:7,semelle:8,sac:9,cheveux:10,kofia:11,fixe:20}; // + fixe : la tenue du joueur ne varie pas
let vt=null;export const bruitTissu=()=>{if(!vt){const n=64,d=new Uint8Array(n*n);let a=7;for(let i=0;i<d.length;i++){a=(a*1103515245+12345)&0x7fffffff;d[i]=a>>16&255}vt=new THREE.DataTexture(d,n,n,THREE.RedFormat);vt.wrapS=vt.wrapT=THREE.RepeatWrapping;vt.minFilter=vt.magFilter=THREE.LinearFilter;vt.needsUpdate=true}return{value:vt}};
export const HABITS_FN=`
uniform sampler2D uVn;float vn(vec2 p){vec2 i=floor(p),f=p-i;return textureLod(uVn,(i+f*f*(3.-2.*f)+.5)/64.,0.).r;} // bruit lu dans une petite image : bien plus rapide a preparer
float pli(vec2 p){float a=1.-abs(2.*vn(p)-1.);return a*a;}
float gs(float x,float w){x/=w;return exp(-x*x);}
float AA=.001; // taille d'un pixel sur le tissu : calculee avec la distance, bien plus leger que des derivees
float trait(float d,float w){float a=AA;return 1.-smoothstep(w-a,w+a,abs(d));}
float plein(float d,float r){float a=AA;return 1.-smoothstep(r-a,r+a,d);}
float bande(float y,float a,float b){float w=AA;return smoothstep(a-w,a+w,y)*(1.-smoothstep(b-w,b+w,y));}
// robes unies vues dans la rue
vec3 uni(float h){return h<.24?vec3(.012,.012,.014):h<.4?vec3(.36,.26,.17):h<.54?vec3(.012,.07,.045):h<.66?vec3(.15,.012,.03):h<.78?vec3(.016,.03,.10):h<.88?vec3(.55,.33,.03):vec3(.27,.05,.14);}
vec3 uniV(float h){return h<.2?vec3(.02,.02,.022):h<.4?vec3(.58,.52,.43):h<.54?vec3(.03,.30,.52):h<.66?vec3(.62,.20,.03):h<.78?vec3(.45,.05,.16):h<.9?vec3(.02,.16,.09):vec3(.25,.18,.33);}
// champ du shiromani : gros ronds, anneaux, losanges ou ovales repetes, deux couleurs seulement
float champ(vec2 q,float t){vec2 id=floor(q),g=fract(q)-.5;float al=mod(id.x+id.y,2.),r=length(g);
 if(t<.36)return al<.5?trait(r-.31,.085):plein(r,.27);
 if(t<.62){float d=abs(g.x)+abs(g.y);return max(trait(d-.38,.07),plein(d,.17));}
 if(t<.84){g=mat2(.8,.6,-.6,.8)*g;return al<.5?plein(length(g*vec2(1.,1.9)),.4):trait(length(g*vec2(1.,1.9))-.34,.07);}
 float a=atan(g.y,g.x);return max(plein(abs(g.x)+abs(g.y),.2),trait(r-.36,.05)*step(.3,fract(a*1.2732)));}
float bords(vec2 q,float y,float y0){float m=0.;m=bande(y,y0+.045,y0+.056);m=max(m,bande(y,y0+.07,y0+.15)*(1.-plein(length((fract(vec2(q.x,(y-y0-.07)/.08))-.5)*vec2(1.,.9)),.3)));return max(m,bande(y,y0+.163,y0+.174));}
`;
export const HABITS_MAIN=`float et=floor(vK.y+.5),hH=0.;bool fixe=et>19.5;if(fixe)et-=20.;if(et>.5){
 vec3 P0=vL0,c=vColor;int mb=int(vB.x+.5);float sg=(mb==1||mb==3)?1.:-1.;bool br=mb==3||mb==4,ja=mb==1||mb==2;float y=P0.y,ax=br?P0.x-sg*.182:ja?P0.x-sg*.09:P0.x,an=atan(ax,P0.z);
 float s1=hash2(vec2(vB.y*1.7,3.1)),s2=hash2(vec2(vB.y,9.7)),s3=hash2(vec2(vB.y*2.3,1.9)),dV=length(vViewPosition),pr=1.-smoothstep(4.,10.,dV),mo=1.-smoothstep(16.,42.,dV);vec2 p=vec2(ax+P0.z*.7,y);float ao=1.;AA=dV*.0011+1e-5;
 if(et<1.5){ // peau
  if(!fixe)c*=mix(.62,1.5,s2);c*=.88+.24*vn(p*19.);hH=.0007*vn(p*300.)*pr;fR=.5;if(mb==5)ao*=1.-.45*gs(y-1.53,.03)*smoothstep(.0,.05,P0.z);}
 else if(et<2.5){ // t-shirt, polo
  float f=br?pli(vec2(p.x*12.,y*19.)):pli(vec2(p.x*6.+y*4.,y*5.5+abs(ax)*5.));float am=br?.55:mix(.4,1.,smoothstep(1.25,.95,y));
  if(!fixe){float d=0.;if(s1<.13)d=step(.5,fract(y*10.5));else if(s1<.21)d=bande(y,1.2,1.3);else if(s1<.27&&!br)d=step(0.,ax);
   c=mix(c,mix(vec3(.75),vec3(.03),step(.4,dot(c,vec3(.33)))),d*.9);if(s1>.72&&mb==0&&P0.z>0.)c*=1.-.45*trait(ax-.012,.0012)*bande(y,1.33,1.47)-.5*plein(length(vec2(ax,mod(y,.045)-.02)),.004)*bande(y,1.34,1.46);}
  hH=(.012*am*f+.0005*vn(p*vec2(520.,380.))*pr)*mo;c*=mix(1.,.8+.27*f,am*mo);float o=br?y-1.238:y-.892;c*=1.-.28*trait(o,.0012)*pr;hH-=.0015*trait(o,.0018)*pr;fR=.93;}
 else if(et<3.5){ // jean ou pantalon de toile
  if(y>.905)discard; // cache par le haut : rien ne depasse a la hanche
  float den=1.;if(!fixe){if(s3>.8){c=vec3(.10,.105,.115);den=0.;}else if(s3>.64){c=vec3(.33,.25,.155);den=0.;}else if(s3>.36){c=vec3(.014,.015,.018);den=.25;}else c*=mix(.8,1.9,s2);}
  float f=pli(vec2(p.x*8.+y*3.,y*27.)),am=gs(y-.5,.075)*.8+gs(y-.16,.06)+gs(y-.84,.06)*.75+.16;hH=(.0105*am*f+.0005*vn(p*vec2(700.,240.))*pr)*mo;c*=mix(1.,.76+.34*f,min(am,1.)*mo);
  c*=1.+den*(.55*gs(y-.67,.12)*smoothstep(.02,.075,abs(P0.z))+.3*gs(y-.5,.04)*step(0.,P0.z));c*=.86+.28*vn(p*vec2(620.,170.))*pr+.14*(1.-pr);
  float co=trait(P0.z,.0016)*step(0.,ax*sg);c*=1.-.5*co*pr;hH-=.002*co*pr;vec3 fil=vec3(.42,.22,.06);c=mix(c,fil,den*pr*.75*trait(P0.z-.006,.0009)*step(0.,ax*sg)*step(.35,fract(y*150.)));
  if(P0.z<-.03){vec2 b=vec2(abs(ax)-.043,abs(y-.795)-.052);float d=max(b.x,b.y);c=mix(c,c*.6,trait(d,.0016)*pr);c=mix(c,fil,den*pr*.7*trait(d+.006,.0009)*step(.35,fract((ax+y)*150.)));hH+=.0022*plein(d,0.)*pr;}
  ao*=1.-.45*smoothstep(.0,.05,-ax*sg)*smoothstep(.5,.9,y);ao*=1.-.4*smoothstep(.845,.88,y);fR=.95;}
 else if(et<4.5){ // kandu : drape droit, deux lignes brodees sur la poitrine, tour du col, poignets
  float f=br?pli(vec2(p.x*11.,y*13.)):pli(vec2(p.x*11.+vn(p*3.)*.8,y*1.15)),am=br?.5:.22+.78*smoothstep(1.3,.3,y);hH=(.017*am*f+.0004*vn(p*vec2(600.,600.))*pr)*mo;c*=mix(1.,.77+.29*f,am*mo);
  float b=0.;if(mb==0&&P0.z>0.){b=max(trait(abs(ax)-.03,.0042),trait(abs(ax)-.041,.0014))*bande(y,.86,1.45);b=max(b,trait(ax,.0012)*bande(y,1.2,1.46)*.6);}
  if(mb==0)b=max(b,trait(y-1.452-.02*step(P0.z,0.),.003));if(br)b=max(b,max(trait(y-.915,.003),trait(y-.93,.0012)));float ch=.55+.45*sin(y*640.+ax*300.);vec3 fil=s2<.4?vec3(.50,.33,.08):s2<.7?vec3(.62,.60,.56)*.8:vec3(.22,.10,.04);
  b*=mo;c=mix(c,fil*(.7+.5*ch*pr),b*.85);hH+=.0022*b*(.6+.4*ch*pr);ao*=1.-.35*gs(y-1.505,.02);fR=.9;}
 else if(et<6.5){ // robe et voile
  bool vo=et>5.5;float n=br?3.:mb==5?6.:10.;vec2 q=vec2(an/6.28318*n,y*(mb==5?9.:8.));float f=vo?pli(vec2(p.x*8.+y*5.,y*4.5)):br?pli(vec2(p.x*11.,y*14.)):pli(vec2(p.x*12.+vn(p*3.),y*1.2)),am=vo?.75:br?.5:.3+.7*smoothstep(1.1,.2,y);
  if(s1<.26){vec3 A=s2<.42?vec3(.52,.012,.022):s2<.64?vec3(.13,.008,.028):s2<.86?vec3(.014,.013,.016):s2<.94?vec3(.01,.20,.07):vec3(.60,.16,.01);AA*=9.;float m=champ(q,s3);AA/=9.;
   if(mb==0){float y0=vo?1.09:.055,h=vo?.12:.2;if(y<y0+h)m=vo?bande(y,y0+.03,y0+.04)+bande(y,y0+.055,y0+.1)*(1.-plein(length((fract(vec2(q.x*2.,(y-y0-.055)/.045))-.5)),.3)):bords(q,y,y0);}
   c=mix(A,vec3(.74,.70,.62),mix(.45,m,1.-smoothstep(30.,70.,dV)));}
  else if(s1<.72){c=vo?uniV(fract(s2*7.3+s3)):uni(s2);if(!vo&&mb==0)c*=1.+.6*trait(y-.075,.002)*pr;}
  else if(vo)c=mix(vec3(.60,.54,.45),c*.7,step(.5,s3));
  else{vec3 fd=s3<.4?vec3(.02,.025,.05):s3<.7?c*.35:vec3(.62,.57,.49);vec2 id=floor(q),g=fract(q)-.5;vec2 k=vec2(mod(id.x,n),id.y);float h=hash2(k+vB.y);g-=(vec2(h,hash2(k+7.3))-.5)*.36;AA*=9.;float r=length(g),a=atan(g.y,g.x)+h*6.;float pe=.3+.045*cos(a*5.)+.03*cos(a*3.+h*9.);
   vec3 fl=mix(c,c.gbr*.8+.1,step(.6,h));c=mix(fd,vec3(.03,.13,.045),plein(length((g-vec2(.22,-.2))*mat2(.8,-.6,.6,.8)*vec2(1.,2.4)),.2)*.9);c=mix(c,fl*mix(.5,1.2,smoothstep(.04,.3,r))*(.85+.2*cos(a*10.)),plein(r,pe));c=mix(c,vec3(.60,.40,.04),plein(r,.065));AA/=9.;c=mix(c,mix(fd,fl,.4),smoothstep(30.,70.,dV));}
  hH=(.016*am*f+.0004*vn(p*560.)*pr)*mo;c*=mix(1.,.72+.36*f,am*mo);fR=.86;if(!vo&&mb==0)ao*=1.-.4*smoothstep(1.02,1.11,y);}
 else if(et<8.5){ // chaussure, semelle
  if(!fixe&&et<7.5)c=s2<.4?vec3(.62):s2<.75?vec3(.02):vec3(.16,.07,.03);float z=P0.z;if(et<7.5){float l=step(abs(ax),.02)*bande(z,.01,.115)*step(.45,fract(z*66.))*step(.035,y);c=mix(c,vec3(.8),l*pr);hH=.002*l*pr;c*=1.-.35*trait(z-.142,.0015)*pr-.2*step(z,-.045);c*=.9+.15*vn(p*60.);}else c*=1.-.3*step(.5,fract(z*110.))*step(y,.014)*pr;c*=mix(vec3(.62,.54,.46),vec3(1.),smoothstep(.0,.05,y+.02*vn(P0.xz*40.)));fR=.62;}
 else if(et<9.5){ // sac a dos : toile, fermetures, matelassage
  float f=pli(vec2(p.x*7.,y*8.));c*=.9+.2*vn(p*vec2(460.,460.))*pr;c*=.86+.2*f;hH=.007*f*mo+.0006*vn(p*420.)*pr;float e=max(trait(y-1.315+ax*ax*2.2,.0026),max(trait(y-1.165,.002),trait(abs(ax)-.122,.0018)));c=mix(c,vec3(.018),e*.85*mo);hH-=.003*e*mo;float s=trait(y-1.325+ax*ax*2.2,.001)+trait(y-1.305+ax*ax*2.2,.001);c*=1.-.3*s*pr;c=mix(c,vec3(.34),plein(length(vec2(ax-.05,y-1.306)),.007)*pr);c=mix(c,vec3(.02,.02,.022),step(y,1.062)*.8);fR=.8;}
 else if(et<10.5){ // cheveux crepus, courts
  float a=vn(vec2(an*26.,y*190.)),b=vn(vec2(an*60.,y*420.));c=vec3(.011,.0095,.0085)*(.5+1.7*a*b*2.);hH=(.0045*a+.002*b)*pr;fR=.95;}
 else{ // kofia : fond ajoure de petits trous, cordons blancs en relief, dessins geometriques
  vec3 fd=s2<.55?vec3(.60,.42,.10):s2<.8?vec3(.70,.63,.48):vec3(.66,.66,.64);if(y<1.76){vec2 t=vec2(an/6.28318*74.,(y-1.655)*165.);float tr=plein(length(fract(t)-.5),.22);float u=an/6.28318*7.,yy=y-1.7125;vec2 g=vec2((fract(u)-.5)*.083,yy);
   float co=max(trait(y-1.672,.0016),max(trait(y-1.679,.0011),max(trait(y-1.745,.0016),trait(y-1.752,.0011))));co=max(co,trait(yy-.017*sin(u*6.28318),.0021));co=max(co,trait(length(g-vec2(.0,.0))-.013,.0018));co=max(co,trait(abs(g.x)+abs(g.y)-.03,.0014));
   c=mix(fd,fd*.35,tr*pr*.9);c=mix(c,vec3(.78,.77,.73),co*mo);hH=(.0018*co-.0012*tr)*pr;}else c=vec3(.66,.63,.55)*(1.-.25*trait(fract(an/6.28318*12.)-.5,.06)*pr);fR=.88;}
 if(br)ao*=1.-.42*smoothstep(.0,.05,-ax*sg)*smoothstep(1.02,1.3,y);if(mb==0&&y>1.08&&y<1.4)ao*=1.-.38*smoothstep(.135,.175,abs(P0.x));
 diffuseColor.rgb*=c*mix(1.,ao,uFxAO);}
else `;

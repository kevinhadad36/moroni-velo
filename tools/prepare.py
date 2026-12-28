"""Transforme les donnees libres (OpenStreetMap + relief Terrarium) en fichiers legers pour le jeu.
Repere : x = est, z = sud, en metres, origine = bourg principal de la region (Moroni : Ancienne Mosquee du Vendredi).
Usage : python tools/prepare.py [region] [dossier public]   (regions : tools/regions.json)"""
import json,math,os,re,sys,urllib.request,collections
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ID=sys.argv[1] if len(sys.argv)>1 else 'moroni'
CF=json.load(open(R+'/tools/regions.json',encoding='utf8'));RG=CF['regions'][ID];IL=CF['iles'][RG['ile']]
D=R+'/data/';PUB=(sys.argv[2] if len(sys.argv)>2 else R+'/public').rstrip('/')+'/';OUT=PUB if ID=='moroni' else PUB+'r/'+ID+'/'
os.makedirs(OUT,exist_ok=True)
RLAT,RLON=IL['ref'];KY=110620.;KX=111320*math.cos(math.radians(RLAT))
OX,OZ=(RG['o'][1]-RLON)*KX,-(RG['o'][0]-RLAT)*KY   # origine de la region dans le repere de l'ile
LAT0,LON0=RG['o']
def P(lat,lon): return ((lon-LON0)*KX,-(lat-LAT0)*KY)
S,W,N,E=RG['cadre']
x0,z1=P(S,W);x1,z0=P(N,E)
x0,z0=math.floor(x0/16)*16,math.floor(z0/16)*16
CELL=16;NX=int((x1-x0)/CELL)+1;NZ=int((z1-z0)/CELL)+1
x1=x0+(NX-1)*CELL;z1=z0+(NZ-1)*CELL
print('grille',NX,NZ,x0,z0,x1,z1)
def tile(z,x,y):
    f=f'{D}dem/{x}_{y}.png' if z==14 else f'{D}dem/z{z}_{x}_{y}.png'
    if not os.path.exists(f):
        open(f,'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=60).read())
    a=np.asarray(Image.open(f).convert('RGB')).astype(float)
    return a[...,0]*256+a[...,1]+a[...,2]/256-32768
def sample(z,X,Z,blur):
    lat=LAT0-Z/KY;lon=LON0+X/KX;n=2**z*256
    px=(lon+180)/360*n;py=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n
    ax,ay=int(px.min()//256),int(py.min()//256);bx,by=int(px.max()//256),int(py.max()//256)
    big=np.block([[tile(z,x,y) for x in range(ax,bx+1)] for y in range(ay,by+1)])
    big=nd.gaussian_filter(big,blur)
    return nd.map_coordinates(big,[py-ay*256-.5,px-ax*256-.5],order=1,mode='nearest')
els=json.load(open(D+RG['osm'],encoding='utf8'))['elements']
_m=.004
def dedans(e):
    b=e.get('bounds')
    if 'lat' in e:return S-_m<e['lat']<N+_m and W-_m<e['lon']<E+_m
    if e.get('tags',{}).get('natural')=='coastline' or not e.get('geometry'):return True
    g=[p for p in e['geometry'] if p];return bool(g) and min(p['lat'] for p in g)<N and max(p['lat'] for p in g)>S and min(p['lon'] for p in g)<E and max(p['lon'] for p in g)>W
if ID!='moroni':els=[e for e in els if dedans(e)]
def geo(e): return [P(p['lat'],p['lon']) for p in e['geometry']]
# --- cote
ways=[geo(e) for e in els if e.get('tags',{}).get('natural')=='coastline' and e['type']=='way']
chain=ways.pop(0);ch=True
while ways and ch:
    ch=False
    for w in ways:
        if math.dist(w[0],chain[-1])<1: chain=chain+w[1:];ways.remove(w);ch=True;break
        if math.dist(w[-1],chain[0])<1: chain=w[:-1]+chain;ways.remove(w);ch=True;break
print('cote',len(chain),chain[0],chain[-1],'reste',[len(w) for w in ways])
M=4;PAD=100
W4,H4=int((x1-x0)/M)+1+2*PAD,int((z1-z0)/M)+1+2*PAD
im=Image.new('L',(W4,H4),0)
top,bot=(chain[0],chain[-1]) if chain[0][1]<chain[-1][1] else (chain[-1],chain[0])
c2=chain if chain[0][1]<chain[-1][1] else chain[::-1]
def terre(p): ImageDraw.Draw(im).polygon([((x-x0)/M+PAD,(z-z0)/M+PAD) for x,z in p],fill=1)
if math.dist(chain[0],chain[-1])<1:   # cote complete de l'ile, et ses ilots
    for c in [chain]+[w for w in ways if math.dist(w[0],w[-1])<1]:terre(c)
else: terre(c2+[(x1+4000,bot[1]),(x1+4000,top[1])])
land=np.asarray(im)>0
sd=(nd.distance_transform_edt(land)-nd.distance_transform_edt(~land))*M
gx=x0+np.arange(NX)*CELL;gz=z0+np.arange(NZ)*CELL
X,Z=np.meshgrid(gx,gz)
SD=nd.map_coordinates(sd,[(Z-z0)/M+PAD,(X-x0)/M+PAD],order=1)
H=sample(14,X,Z,3.2);H=nd.gaussian_filter(H,.8)
t=np.clip(SD/45,0,1);prof=2.4*np.clip(SD/14,-9,1)
Hl=prof+np.maximum(H-2.4,0)*t*t*(3-2*t)
H=np.where(SD>0,Hl,np.maximum(SD*.12,-28))
print('relief max',H.max(),'terre',(SD>0).mean())
# --- occupation du sol  0 ville 1 vegetation 2 foret 3 sable 4 roche
G=np.zeros((NZ,NX),np.uint8)
def burn(pts,v):
    i=Image.new('L',(NX,NZ),0);ImageDraw.Draw(i).polygon([((x-x0)/CELL,(z-z0)/CELL) for x,z in pts],fill=1)
    G[np.asarray(i)>0]=v
# --- routes
WID={'primary':8,'secondary':7,'tertiary':6.2,'primary_link':6,'secondary_link':5.5,'residential':4.8,'unclassified':4.8,'living_street':4,'service':3.6,'track':3,'footway':2.2,'path':1.8,'steps':2.2,'pedestrian':5}
CLS={'primary':0,'secondary':0,'tertiary':0,'primary_link':0,'secondary_link':0,'residential':1,'unclassified':1,'living_street':1,'service':2,'track':3,'path':3,'footway':4,'steps':4,'pedestrian':4}
fr=lambda s:re.sub(r'\s+',' ',re.sub(r'[\u0590-\u08ff\ufb50-\ufeff].*','',s)).strip(' /-')
use=collections.Counter(q for e in els if e.get('tags',{}).get('highway') in WID and 'geometry' in e for q in geo(e))
names=[''];roads=[];rl=[]
for e in els:
    t=e.get('tags',{});h=t.get('highway')
    if h not in WID or 'geometry' not in e: continue
    raw=geo(e);p=[raw[0]];last=0   # on garde tous les carrefours
    for i in range(1,len(raw)):
        if i==len(raw)-1 or use[raw[i]]>1:
            p+=list(LineString(raw[last:i+1]).simplify(.25).coords)[1:];last=i
    nm=fr(t.get('name','')).replace('Poulaire de China','Populaire de Chine')
    if nm not in names:names.append(nm)
    roads.append([CLS[h],WID[h],names.index(nm),[round(v*10) for q in p for v in q]])
    rl.append((LineString(p),WID[h],CLS[h]))
tree=STRtree([r[0] for r in rl])
# chaussees : on aplanit le terrain en travers des rues
HS=H.copy()
def hat(x,z): return float(nd.map_coordinates(HS,[[(z-z0)/CELL],[(x-x0)/CELL]],order=1,mode='nearest')[0])
bw=np.zeros_like(H);bh=np.zeros_like(H)
for g,w,c in rl:
    if c>1:continue
    n=max(1,int(g.length/5));Q=[g.interpolate(i/n,normalized=True) for i in range(n+1)];hs=[hat(q.x,q.y) for q in Q]
    hs=nd.uniform_filter1d(np.array(hs),min(5,len(hs)),mode='nearest')
    for q,h in zip(Q,hs):
        ci,cj=(q.x-x0)/CELL,(q.y-z0)/CELL
        for j in range(int(cj)-1,int(cj)+3):
            for i in range(int(ci)-1,int(ci)+3):
                if 0<=i<NX and 0<=j<NZ and SD[j,i]>4:
                    d=math.hypot(i-ci,j-cj)*CELL;v=(2 if c==0 else 1)*max(0,1-d/30)**3
                    bw[j,i]+=v;bh[j,i]+=v*h
k=np.clip(bw/.12,0,1)*.92
H=np.where(bw>0,H*(1-k)+k*bh/np.maximum(bw,1e-9),H)
print('aplani, ecart max',np.abs(H-HS).max())
# --- batiments
B=[];cross=0;feet=[]
KIND={'mosque':3,'commercial':2,'retail':2,'supermarket':2,'school':4,'university':4,'public':4,'hospital':4,'government':4,'industrial':5,'warehouse':5,'hotel':6,'apartments':6,'residential':1,'house':1,'detached':1,'cabin':7,'hut':7,'shed':7,'roof':8,'stadium':4}
SPECIAL={432094417:20,684330663:21}
lvlc=collections.Counter()
for e in els:
    t=e.get('tags',{})
    if 'building' not in t or 'geometry' not in e: continue
    g=Polygon(geo(e))
    if not g.is_valid:g=g.buffer(0)
    if g.geom_type!='Polygon' or g.area<9: continue
    if ID!='moroni' and not(x0<g.centroid.x<x1 and z0<g.centroid.y<z1):continue
    g=g.simplify(.35)
    k=KIND.get(t['building'],0)
    if t.get('amenity')=='place_of_worship':k=3
    k=SPECIAL.get(e['id'],k)
    if k<20 and any(rl[i][0].intersection(g).length>1.5 and rl[i][2]<3 for i in tree.query(g)): cross+=1;continue
    try:l=int(t.get('building:levels','0'))
    except:l=0
    c=list(g.exterior.coords)[:-1]
    if not g.exterior.is_ccw:c=c[::-1]
    if len(c)<3:continue
    # en repere x/z (z vers le sud) ; sens constant
    q=[k,min(l,12),len(c)];px=pz=0
    for x,z in c:
        a,b=round(x*10),round(z*10);q+=[a-px,b-pz];px,pz=a,b
    B+=q;feet.append(g);lvlc[k]+=1
print('batiments',len(feet),'traversent une route, retires',cross,lvlc)
# --- batiments manquants : Overture Maps (Google Open Buildings + Microsoft, detectes sur images satellite)
# data/overture_buildings.parquet : voir README. On n'ajoute que ceux qui ne touchent ni un batiment OSM ni une route.
ov=D+RG['overture']
if os.path.exists(ov):
    import duckdb
    from shapely import wkt as WKT
    otree=STRtree(feet);add=0;skip=0
    for src,w,nf in duckdb.sql(f"SELECT src,wkt,num_floors FROM '{ov}' WHERE src<>'OpenStreetMap'").fetchall():
        g0=WKT.loads(w)
        if g0.geom_type!='Polygon':continue
        g=Polygon([P(lat,lon) for lon,lat in g0.exterior.coords])
        if not g.is_valid:g=g.buffer(0)
        if g.geom_type!='Polygon' or g.area<12 or g.area>2500:continue
        if ID!='moroni' and not(x0<g.centroid.x<x1 and z0<g.centroid.y<z1):continue
        if any(feet[i].intersects(g) for i in otree.query(g)):skip+=1;continue
        if any(rl[i][0].distance(g)<rl[i][1]/2 and rl[i][2]<3 for i in tree.query(g.buffer(5))):skip+=1;continue
        g=g.simplify(.4);c=list(g.exterior.coords)[:-1]
        if not g.exterior.is_ccw:c=c[::-1]
        if len(c)<3:continue
        q=[0,int(nf or 0),len(c)];px=pz=0
        for x,z in c:
            a,b=round(x*10),round(z*10);q+=[a-px,b-pz];px,pz=a,b
        B+=q;feet.append(g);add+=1
    print('Overture : ajoutes',add,'ecartes',skip)
# densite batie -> vert hors de la ville
den=np.zeros((NZ,NX))
for g in feet:
    c=g.centroid;i,j=int((c.y-z0)/CELL),int((c.x-x0)/CELL)
    if 0<=i<NZ and 0<=j<NX:den[i,j]+=1
den=nd.gaussian_filter(den,3)
G[den<.045]=1;G[den<.008]=2
areas=[]
for e in els:
    t=e.get('tags',{})
    if 'geometry' not in e or len(e['geometry'])<4:continue
    p=geo(e)
    if t.get('landuse') in('forest','orchard') or t.get('natural')=='wood':burn(p,2)
    elif t.get('natural') in('scrub','grassland') or t.get('landuse') in('grass','farmland','meadow'):burn(p,1)
    elif t.get('natural') in('beach','sand'):burn(p,3)
    elif t.get('natural') in('bare_rock','lava','rock'):burn(p,4)
    if t.get('leisure') in('pitch','park','garden') or t.get('landuse')=='cemetery' or t.get('amenity')=='parking' or t.get('place')=='square':
        k={'pitch':0,'park':1,'garden':1}.get(t.get('leisure'),2 if t.get('landuse')=='cemetery' else 3)
        areas.append([k,[round(v*10) for q in list(Polygon(p).simplify(.3).exterior.coords)[:-1] for v in q]])
rock=(SD>0)&(SD<20)&(G!=3);G[rock]=4
# --- lieux
pois=[];seen=set()
for e in els:
    t=e.get('tags',{});nm=fr(t.get('name',''))
    if not nm or 'highway' in t or t.get('natural') or t.get('boundary'):continue
    if 'geometry' in e:
        q=[P(p['lat'],p['lon']) for p in e['geometry']];x=sum(a for a,_ in q)/len(q);z=sum(b for _,b in q)/len(q)
    elif 'lat' in e:x,z=P(e['lat'],e['lon'])
    else:continue
    if not(x0<x<x1 and z0<z<z1):continue
    pl=t.get('place')
    k='q' if pl in('neighbourhood','suburb','village','city','town','hamlet','quarter') else {'pharmacy':'p','bank':'b','restaurant':'r','cafe':'r','fast_food':'r','school':'e','college':'e','university':'e','fuel':'f','marketplace':'m','place_of_worship':'w','clinic':'p','hospital':'p','doctors':'p'}.get(t.get('amenity'),'h' if t.get('tourism') in('hotel','guest_house') else 's' if t.get('shop') else 'o')
    if (nm,round(x/40),round(z/40)) in seen:continue
    seen.add((nm,round(x/40),round(z/40)));pois.append([k,nm[:34],round(x,1),round(z,1)])
print('lieux',len(pois),collections.Counter(p[0] for p in pois))
trees=[[round(v,1) for v in P(e['lat'],e['lon'])] for e in els if e.get('tags',{}).get('natural')=='tree' and 'lat' in e]
piers=[[round(v,1) for q in geo(e) for v in q] for e in els if e.get('tags',{}).get('man_made') in('pier','breakwater') and 'geometry' in e]
tanks=[]
for e in els:
    if e.get('tags',{}).get('man_made')=='storage_tank' and 'geometry' in e:
        g=Polygon(geo(e));tanks.append([round(g.centroid.x,1),round(g.centroid.y,1),round(math.sqrt(g.area/math.pi),1)])
json.dump(dict(x0=x0,z0=z0,cell=CELL,nx=NX,nz=NZ,names=names,roads=roads,b=B,nb=len(feet),areas=areas,pois=pois,trees=trees,piers=piers,tanks=tanks),open(OUT+('moroni.json' if ID=='moroni' else 'carte.json'),'w',encoding='utf8'),separators=(',',':'),ensure_ascii=False)
# --- lointain : toute l'ile
_a,_b,_c,_d=IL['cadre'];bx=np.arange(_a,_c,200.)-round(OX);bz=np.arange(_b,_d,200.)-round(OZ)
BX,BZ=np.meshgrid(bx,bz);BH=sample(11,BX,BZ,.8)
# seulement la terre (la bathymetrie melangee devient -40)
lab,n=nd.label(BH>1);BH=np.where(BH>1,BH,-40)
print('ile',BH.shape,BH.max())
def u16(a,k,o):return np.clip(np.round((a+o)*k),0,65535).astype('<u2').tobytes()
open(OUT+'relief.bin','wb').write(u16(H,40,60)+G.tobytes()+(b'\0' if NX*NZ%2 else b'')+u16(BH,20,100))
json.dump(dict(bx=float(bx[0]),bz=float(bz[0]),c=200,nx=len(bx),nz=len(bz)),open(OUT+'ile.json','w'))
# --- liste des regions ouvertes
f=PUB+'regions.json';L=[l for l in (json.load(open(f,encoding='utf8')) if os.path.exists(f) else []) if l['id']!=ID]
L.append({'id':ID,'nom':RG['nom'],'ile':RG['ile'],'ox':round(OX,1),'oz':round(OZ,1),'x0':x0,'z0':z0,'x1':x1,'z1':z1,**{k:RG[k] for k in('depart','marche','lieux','arrets','port') if k in RG}})
if ID!='moroni' and not any(l['id']=='moroni' for l in L):
    m=json.load(open(PUB+'moroni.json',encoding='utf8'));L.append(dict(id='moroni',nom='Moroni',ile='ngazidja',ox=0,oz=0,x0=m['x0'],z0=m['z0'],x1=m['x0']+(m['nx']-1)*m['cell'],z1=m['z0']+(m['nz']-1)*m['cell']))
json.dump(sorted(L,key=lambda l:(l['ile'],l['oz'])),open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1)
im=np.zeros((NZ,NX,3),np.uint8);pal=np.array([[200,180,150],[120,150,80],[60,110,50],[240,220,160],[50,50,50]]);im[:]=pal[G];im[H<0]=[60,130,170]
i=Image.fromarray(im);dr=ImageDraw.Draw(i)
for g in feet: dr.point([((g.centroid.x-x0)/CELL,(g.centroid.y-z0)/CELL)],fill=(255,60,40))
i.save(D+('apercu.png' if ID=='moroni' else f'apercu_{ID}.png'))
for f in os.listdir(OUT):print(f,os.path.getsize(OUT+f))

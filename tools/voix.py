"""Prépare les voix des passants.
1. Déposer les enregistrements du téléphone dans voix/brut/, avec un nom qui dit la situation et qui parle
   (ex. « salut-femme-fatima.m4a », « Taxi jeune homme.mp4 », « conducteur devant moi quand je klaxonne.mp4 »).
   Dans un même fichier, plusieurs versions séparées par 2 secondes de silence : elles sont découpées toutes seules.
2. python tools/voix.py        -> public/voix/*.mp3 + voix.json, et un avis sur la qualité de chaque fichier.
Sous-titres (facultatif) : voix/textes.txt, une ligne par version :  salut-femme-fatima-1 = phrase | traduction
Les prénoms servent seulement à classer : ils n'apparaissent jamais dans les fichiers publiés."""
import json,re,subprocess,sys,unicodedata
from pathlib import Path
import numpy as np
sys.stdout.reconfigure(encoding='utf8')
R=Path(__file__).resolve().parent.parent
SRC=Path(sys.argv[1]) if len(sys.argv)>1 else R/'voix'/'brut'
DST=Path(sys.argv[2]) if len(sys.argv)>2 else R/'public'/'voix'
TXT=SRC.parent/'textes.txt'
SITUATIONS='salut attention klaxon cabrer chute choc vente taxi causer merci'.split()
QUI={'homme':'h','jeune':'j','femme':'f','conducteur':'c'}
# noms libres : le premier mot reconnu l'emporte, dans cet ordre
MOTS_SIT=[('klaxon','klaxon'),('attention','attention'),('merci','merci'),('cabr','cabrer'),('chute','chute'),('tomb','chute'),('choc','choc'),('cogn','choc'),('accident','choc'),('vend','vente'),('vente','vente'),('marche','vente'),('taxi','taxi'),('salu','salut'),('bonjour','salut'),('salam','salut'),('caus','causer'),('discu','causer')]
MOTS_QUI=[('conducteur','c'),('chauffeur','c'),('femme','f'),('maman','f'),('fille','f'),('vendeuse','f'),('jeune','j'),('ado','j'),('garcon','j'),('homme','h'),('vieux','h'),('papa','h'),('monsieur','h'),('vendeur','h')]
VIDES=set('je tu il elle moi toi un une de du des la le les l d qui quand que devant derriere avec pour a au en et'.split())|set(SITUATIONS)|set(QUI)
def comprendre(nom):                        # -> situation, qui, personne
    m=nom.split('-')
    if len(m)>2 and m[0] in SITUATIONS and m[1] in QUI:return m[0],QUI[m[1]],'-'.join(m[2:])
    s=next((v for k,v in MOTS_SIT if any(w.startswith(k) for w in m)),None);q=next((v for k,v in MOTS_QUI if any(w.startswith(k) for w in m)),None)
    return s,q,'-'.join(w for w in m if w not in VIDES and not w.startswith('klaxon'))
SR=44100;FF=['ffmpeg','-hide_banner','-loglevel','error','-y']
propre=lambda s:re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()).strip('-')
def lire(f,filtre):
    b=subprocess.run(FF+['-i',str(f),'-af',filtre,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout
    return np.frombuffer(b,np.float32).copy()
def niveaux(x,n=882):                       # niveau toutes les 20 ms
    k=len(x)//n
    return np.sqrt((x[:k*n].reshape(k,n)**2).mean(1)+1e-14)
def decouper(x):                            # morceaux parlés ; un trou de plus de 0,7 seconde sépare deux versions
    e=20*np.log10(niveaux(x));fond=np.percentile(e,12);fort=np.percentile(e,97);seuil=max(fond+9,fort-34)
    v=np.flatnonzero(e>seuil)
    if not len(v):return []
    out=[];a=p=v[0]
    for i in v[1:]:
        if i-p>35:out.append((a,p));a=i
        p=i
    out.append((a,p))
    def serrer(a,b):                        # enlever souffle et petits clics avant et après la phrase
        f=e[a:b+1]>fort-22;L=[i for i in range(len(f)-3) if f[i:i+4].all()]
        return (a+max(0,L[0]-5),min(b,a+L[-1]+3+14)) if L else None
    out=[t for t in (serrer(a,b) for a,b in out) if t]
    return [(max(0,a*882-1300),min(len(x),(b+1)*882+4000)) for a,b in out if (b-a)>=11]
textes={}
if TXT.exists():
    for l in TXT.read_text(encoding='utf-8-sig').splitlines():
        if '=' in l and not l.lstrip().startswith('#'):
            k,v=l.split('=',1);textes[propre(k)]=[p.strip() for p in v.split('|')]
fichiers=sorted(f for f in SRC.iterdir() if f.suffix.lower() in('.m4a','.mp3','.wav','.aac','.ogg','.opus','.flac','.amr','.3gp','.mp4')) if SRC.exists() else []
DST.mkdir(parents=True,exist_ok=True)
for f in DST.glob('*.mp3'):f.unlink()       # ce dossier est entièrement refabriqué à partir de voix/brut
liste=[];voix={};cpt={};refaire=[]
for f in fichiers:
    nom=propre(f.stem);sit,qui,pers=comprendre(nom)
    if not sit or not qui:
        refaire.append(f"{f.name} : je ne comprends pas {'la situation' if not sit else 'qui parle'} dans le nom, ex. salut-femme-fatima");continue
    try:x0=lire(f,'anull')
    except subprocess.CalledProcessError:refaire.append(f'{f.name} : fichier illisible');continue
    e0=20*np.log10(niveaux(x0)) if len(x0)>2000 else np.array([-140.]);fond=float(np.percentile(e0,12));fort=float(np.percentile(e0,97));av=[]
    if len(x0)<2000 or fort<-52:refaire.append(f'{f.name} : presque muet');continue
    if (np.abs(x0)>.985).mean()>2e-4:av.append('le son sature, éloigne un peu le téléphone')
    if fort<-38:av.append('trop faible, rapproche le téléphone')
    if fort-fond<22:av.append('beaucoup de bruit autour, cherche une pièce plus calme')
    x=lire(f,f'highpass=f=85,afftdn=nr=14:nf={min(-25,max(-75,fond)):.0f},equalizer=f=3000:t=q:w=1.1:g=2.5,equalizer=f=300:t=q:w=1:g=-1.5')
    mor=decouper(x)
    if not mor:refaire.append(f'{f.name} : aucune phrase trouvée');continue
    cle=qui+re.sub(r'[0-9-]+$','',pers);voix.setdefault(cle,len(voix)+1)
    for i,(a,b) in enumerate(mor,1):
        y=x[a:b].copy();e=niveaux(y);parle=e[e>e.max()*.1];y*=10**(-17/20)/np.sqrt((parle**2).mean())
        y=np.tanh(y*1.15)/1.15               # arrondit les pointes au lieu de les couper
        y*=min(1,.89/np.abs(y).max());y[:220]*=np.linspace(0,1,220);y[-2200:]*=np.linspace(1,0,2200)
        c=cpt[sit+qui]=cpt.get(sit+qui,0)+1;out=f'{sit}-{qui}{c}.mp3'
        subprocess.run(FF+['-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k','-map_metadata','-1',str(DST/out)],input=y.astype('<f4').tobytes(),check=True)
        d={'f':out,'s':sit,'q':qui,'v':voix[cle],'d':round(len(y)/SR,2)};t=textes.get(f'{nom}-{i}') or (textes.get(nom) if len(mor)==1 else None)
        if t:d['t']=t[:2]
        liste.append(d)
    print(f"{f.name} -> {sit}, {[k for k,v in QUI.items() if v==qui][0]} : {len(mor)} version(s), "+' + '.join(f'{(b-a)/SR:.1f} s' for a,b in mor)+(' · ATTENTION '+' ; '.join(av) if av else ' · bon son'))
(DST/'voix.json').write_text(json.dumps(liste,ensure_ascii=False,separators=(',',':')),encoding='utf8')
ko=sum((DST/d['f']).stat().st_size for d in liste)/1024
print(f"\n{len(liste)} phrases, {len(voix)} voix, {ko:.0f} Ko");manque=[s for s in SITUATIONS if not any(d['s']==s for d in liste)]
if manque:print('Pas encore de voix pour :',', '.join(manque))
for r in refaire:print('À REFAIRE ·',r)

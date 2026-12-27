"""Decoupe la photo aerienne de Moroni (2017, 10 cm, CC-BY 4.0, projet AMCC finance par l'UE, via OpenAerialMap)
en images pour le jeu, dans le repere du jeu (x = est, z = sud, metres, origine = Ancienne Mosquee du Vendredi).
 - public/ortho/vue.webp     : toute la zone, ~2 m/pixel (vue d'avion)
 - public/ortho/d/i_j.webp   : morceaux de 256 m a 0,5 m/pixel, charges autour du joueur
Transparence = pas de photo a cet endroit (le jeu garde alors ses couleurs).
Source : data/ortho/moroni_2017.tif (telecharger depuis OpenAerialMap, voir README)."""
import json, math, os, sys
import numpy as np, rasterio
from rasterio.windows import Window
from rasterio.warp import transform
from scipy import ndimage as nd
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = R + '/public/ortho/'
os.makedirs(OUT + 'd', exist_ok=True)
LAT0, LON0 = -11.70374, 43.25159
KY = 110620.; KX = 111320 * math.cos(math.radians(LAT0))
Wd = json.load(open(R + '/public/moroni.json', encoding='utf8'))
X0, Z0 = Wd['x0'], Wd['z0']; X1 = X0 + (Wd['nx'] - 1) * Wd['cell']; Z1 = Z0 + (Wd['nz'] - 1) * Wd['cell']
SRC = R + '/data/ortho/moroni_2017.tif'
src = rasterio.open(SRC); inv = ~src.transform

def to_src(x, z):
    """coordonnees jeu -> pixels de la photo (colonne, ligne)"""
    lon = LON0 + x / KX; lat = LAT0 - z / KY
    ex, ny = transform('EPSG:4326', src.crs, lon.ravel(), lat.ravel())
    c, r = inv * (np.array(ex), np.array(ny))
    return np.asarray(c).reshape(x.shape), np.asarray(r).reshape(x.shape)

LO = HI = None
def grade_fixed(rgb):
    """leger etalonnage commun : la photo de 2017 est un peu terne et bleutee"""
    a = rgb.astype(np.float32) / 255
    a = np.clip((a - LO) / (HI - LO), 0, 1) ** np.array([.95, .97, 1.04])
    g = a.mean(axis=-1, keepdims=True); a = np.clip(g + (a - g) * 1.12, 0, 1)
    return (a * 255 + .5).astype(np.uint8)

def render(x0, z0, size_m, px, src_lock=None):
    """image px*px du carre [x0,x0+size_m]x[z0,z0+size_m] (centres de pixels)"""
    s = size_m / px
    xs = x0 + (np.arange(px) + .5) * s; zs = z0 + (np.arange(px) + .5) * s
    X, Z = np.meshgrid(xs, zs)
    c, r = to_src(X, Z)
    # niveau de detail : 1 pixel source ~ s metres
    f = max(1, int(s / src.res[0] / 1.5))
    c0, r0 = int(math.floor(c.min())) - 2, int(math.floor(r.min())) - 2
    c1, r1 = int(math.ceil(c.max())) + 3, int(math.ceil(r.max())) + 3
    c0c, r0c = max(c0, 0), max(r0, 0); c1c, r1c = min(c1, src.width), min(r1, src.height)
    out = np.zeros((px, px, 4), np.uint8)
    if c1c <= c0c or r1c <= r0c: return out
    w, h = c1c - c0c, r1c - r0c; ow, oh = max(1, w // f), max(1, h // f)
    with rasterio.open(SRC) as d:   # un lecteur par fil
        a = d.read(window=Window(c0c, r0c, w, h), out_shape=(3, oh, ow), resampling=rasterio.enums.Resampling.average)
    kx, ky = ow / w, oh / h
    cc = (c - c0c) * kx - .5; rr = (r - r0c) * ky - .5
    for b in range(3):
        out[..., b] = nd.map_coordinates(a[b].astype(np.float32), [rr, cc], order=1, mode='constant', cval=0).clip(0, 255)
    inside = (cc > -.5) & (rr > -.5) & (cc < ow - .5) & (rr < oh - .5)
    valid = inside & (out[..., :3].astype(int).sum(axis=2) > 24)
    valid = nd.binary_erosion(valid, iterations=2)
    out[..., 3] = (nd.gaussian_filter(valid.astype(np.float32), 1.2) * 255).astype(np.uint8) * valid
    return out

if __name__ == '__main__':
    # 1) vue d'ensemble
    S = 2.0
    nx, nz = int(math.ceil((X1 - X0) / S)), int(math.ceil((Z1 - Z0) / S))
    side = max(nx, nz); px = 1
    while px < side: px *= 2
    px = min(px, 4096); S = max(X1 - X0, Z1 - Z0) / px
    print('vue', px, 'px', round(S, 2), 'm/px')
    raw = render(X0, Z0, px * S, 1024); rv = raw[..., 3] > 0
    ra = raw[..., :3][rv].astype(np.float32) / 255
    LO = np.minimum(np.percentile(ra, 1, axis=0), .06); HI = np.maximum(np.percentile(ra, 99.5, axis=0), .85)
    im = render(X0, Z0, px * S, px); ok = im[..., 3] > 0
    im[..., :3][ok] = grade_fixed(im[..., :3][ok])
    Image.fromarray(im, 'RGBA').save(OUT + 'vue.webp', quality=82, method=6)
    json.dump({'x0': X0, 'z0': Z0, 'size': px * S, 'chunk': 256, 'cpx': 512,
               'credit': 'Photo aérienne 2017 : projet AMCC (UE), OpenAerialMap, CC-BY 4.0'},
              open(OUT + 'ortho.json', 'w', encoding='utf8'), ensure_ascii=False)
    # 2) morceaux nets
    C = 256; CP = 512
    i0, i1 = math.floor(X0 / C), math.floor(X1 / C); j0, j1 = math.floor(Z0 / C), math.floor(Z1 / C)
    # on ne garde que les morceaux avec de la photo ET de la terre (vue d'ensemble)
    def has(i, j):
        a = int((i * C - X0) / S); b = int((j * C - Z0) / S); n = int(C / S)
        sub = im[max(b, 0):max(b + n, 0), max(a, 0):max(a + n, 0), 3]
        return sub.size and (sub > 0).mean() > .02
    todo = [(i, j) for j in range(j0, j1 + 1) for i in range(i0, i1 + 1) if has(i, j)]
    print('morceaux', len(todo))
    def job(ij):
        i, j = ij; f = f'{OUT}d/{i}_{j}.webp'
        if os.path.exists(f) and '--force' not in sys.argv: return 0
        t = render(i * C, j * C, C, CP)
        if (t[..., 3] > 0).mean() < .01: return 0
        v = t[..., 3] > 0; t[..., :3][v] = grade_fixed(t[..., :3][v])
        Image.fromarray(t, 'RGBA').save(f, quality=72, method=4); return os.path.getsize(f)
    tot = 0; n = 0
    with ThreadPoolExecutor(6) as ex:
        for s in ex.map(job, todo):
            tot += s; n += 1
            if n % 50 == 0: print(n, '/', len(todo), round(tot / 1e6, 1), 'Mo', flush=True)
    m = json.load(open(OUT + 'ortho.json', encoding='utf8'))
    m['have'] = sorted(f[:-5].replace('_', ',') for f in os.listdir(OUT + 'd'))
    json.dump(m, open(OUT + 'ortho.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('fini', n, 'morceaux', round(tot / 1e6, 1), 'Mo ; vue', os.path.getsize(OUT + 'vue.webp') // 1000, 'ko')

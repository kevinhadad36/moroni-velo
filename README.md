# Moroni à vélo

Jeu 3D dans le navigateur : on survole Moroni (Comores), puis on roule librement à vélo.
Jouer : https://kevinhadad36.github.io/moroni-velo/

- `tools/prepare.py` : transforme les données libres en fichiers du jeu (`public/moroni.json`, `public/relief.bin`). Pour agrandir la zone, changer `S,W,N,E` et retélécharger les données.
- `tools/ortho.py` : découpe la photo aérienne 2017 (10 cm, CC-BY 4.0, projet AMCC/UE) en `public/ortho/` (vue d'ensemble + morceaux de 256 m). Télécharger d'abord `data/ortho/moroni_2017.tif` : https://oin-hotosm-temp.s3.us-east-1.amazonaws.com/67e3bfad08fb36a03a0ba4e8/0/67e3bfad08fb36a03a0ba4e9.tif (700 Mo).
- Bâtiments manquants : `data/overture_buildings.parquet` (Overture Maps, release 2026-12-16, Google Open Buildings + Microsoft), lu par `prepare.py`.
- `src/priere.js` : le jeu se met en pause pendant les prières (heure de Moroni), bande jaune 10 min avant. En local, `?decal=<minutes>` simule une autre heure.
- `src/` : le jeu (three.js). Compiler : `npx esbuild src/main.js --bundle --minify --format=esm --outfile=public/jeu.js`
- `public/` : ce qui est mis en ligne.

Rues et bâtiments © les contributeurs OpenStreetMap (ODbL). Relief : Terrain Tiles (Mapzen, SRTM/NASA).
Les façades, les hauteurs non renseignées, la végétation et les monuments sont inventés ou approchés.

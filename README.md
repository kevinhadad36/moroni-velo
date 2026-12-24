# Moroni à vélo

Jeu 3D dans le navigateur : on survole Moroni (Comores), puis on roule librement à vélo.
Jouer : https://kevinhadad36.github.io/moroni-velo/

- `tools/prepare.py` : transforme les données libres en fichiers du jeu (`public/moroni.json`, `public/relief.bin`). Pour agrandir la zone, changer `S,W,N,E` et retélécharger les données.
- `src/` : le jeu (three.js). Compiler : `npx esbuild src/main.js --bundle --minify --format=esm --outfile=public/jeu.js`
- `public/` : ce qui est mis en ligne.

Rues et bâtiments © les contributeurs OpenStreetMap (ODbL). Relief : Terrain Tiles (Mapzen, SRTM/NASA).
Les façades, les hauteurs non renseignées, la végétation et les monuments sont inventés ou approchés.

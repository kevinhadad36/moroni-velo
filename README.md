# Moroni à vélo

Jeu 3D dans le navigateur : on survole Moroni (Comores), puis on roule librement à vélo.
Jouer : https://kevinhadad36.github.io/moroni-velo/

- `tools/prepare.py` : transforme les données libres en fichiers du jeu (`public/moroni.json`, `public/relief.bin`). Pour agrandir la zone, changer `S,W,N,E` et retélécharger les données.
- `tools/ortho.py` : découpe la photo aérienne 2017 (10 cm, CC-BY 4.0, projet AMCC/UE) en `public/ortho/` (vue d'ensemble + morceaux de 256 m). Télécharger d'abord `data/ortho/moroni_2017.tif` : https://oin-hotosm-temp.s3.us-east-1.amazonaws.com/67e3bfad08fb36a03a0ba4e8/0/67e3bfad08fb36a03a0ba4e9.tif (700 Mo).
- Bâtiments manquants : `data/overture_buildings.parquet` (Overture Maps, release 2026-12-16, Google Open Buildings + Microsoft), lu par `prepare.py`.
- `src/priere.js` + `src/lieu.js` : le jeu se met en pause pendant les prières **à l'heure du lieu du joueur** (ville choisie ou position de l'appareil, demandée seulement s'il touche le bouton, jamais envoyée). Fuseau IANA + heure d'été via Intl, méthodes 18°/17°, 15°/15°, 12°/12°, réglage ±minutes par prière, règle de l'angle pour l'été dans le nord. Bande jaune 10 min avant ; Jumu'a le vendredi du lieu. En local, `?decal=<minutes>` simule une autre heure.
- `src/economie.js` : ramasser des objets au bord des rues (touche E ou gros bouton), panier de 12 places, vente au marché Volo-Volo (prix du jour), objets perdus à rendre (Bien), étal à acheter (5 000 KMF + 25 de Bien) avec stock et prix. Toute somme est un multiple de 25 KMF (plus petite pièce comorienne). Sauvegarde `localStorage` (`mv_eco`, version 1), bouton « Recommencer ». Rien n'avance pendant la prière. Pas de prêt à intérêt, pas de hasard, pas d'argent réel. Prévu ensuite (données déjà prêtes dans `ACTIVITES`) : livraisons, employés, recyclage, agriculture, transformation, éducation, santé.
- `src/` : le jeu (three.js). Compiler : `npx esbuild src/main.js --bundle --minify --format=esm --outfile=public/jeu.js`
- `public/` : ce qui est mis en ligne.

Rues et bâtiments © les contributeurs OpenStreetMap (ODbL). Relief : Terrain Tiles (Mapzen, SRTM/NASA).
Les façades, les hauteurs non renseignées, la végétation et les monuments sont inventés ou approchés.

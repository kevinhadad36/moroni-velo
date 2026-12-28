# Moroni à vélo

Jeu 3D dans le navigateur : on survole Moroni (Comores), puis on roule librement à vélo.
Jouer : https://kevinhadad36.github.io/moroni-velo/

- `tools/prepare.py` : transforme les données libres en fichiers du jeu (`public/moroni.json`, `public/relief.bin`). Pour agrandir la zone, changer `S,W,N,E` et retélécharger les données.
- `tools/ortho.py` : découpe la photo aérienne 2017 (10 cm, CC-BY 4.0, projet AMCC/UE) en `public/ortho/` (vue d'ensemble + morceaux de 256 m). Télécharger d'abord `data/ortho/moroni_2017.tif` : https://oin-hotosm-temp.s3.us-east-1.amazonaws.com/67e3bfad08fb36a03a0ba4e8/0/67e3bfad08fb36a03a0ba4e9.tif (700 Mo).
- Bâtiments manquants : `data/overture_buildings.parquet` (Overture Maps, release 2026-12-16, Google Open Buildings + Microsoft), lu par `prepare.py`.
- `src/priere.js` + `src/lieu.js` : le jeu se met en pause pendant les prières **à l'heure du lieu du joueur** (une touche suffit : villes proposées d'après le fuseau de l'appareil, recherche parmi une centaine de villes, ou position de l'appareil, demandée seulement s'il touche le bouton, jamais envoyée). Fuseau IANA + heure d'été via Intl, méthodes 18°/17°, 15°/15°, 12°/12°, réglage ±minutes par prière, règle de l'angle pour l'été dans le nord. Bande jaune 10 min avant ; Jumu'a le vendredi du lieu. En local, `?decal=<minutes>` simule une autre heure.
- `src/economie.js` : ramasser des objets au bord des rues (touche E ou gros bouton), panier de 12 places, vente au marché Volo-Volo (prix du jour), objets perdus à rendre (Bien), étal à acheter (5 000 KMF + 25 de Bien) avec stock et prix. Toute somme est un multiple de 25 KMF (plus petite pièce comorienne). Sauvegarde `localStorage` (`mv_eco`, version 1), bouton « Recommencer ». Rien n'avance pendant la prière. Pas de prêt à intérêt, pas de hasard, pas d'argent réel. Prévu ensuite (données déjà prêtes dans `ACTIVITES`) : employés, recyclage, agriculture, transformation, éducation, santé.
- `src/ambiance.js` : le temps qui passe (une journée = 24 min), soleil et lune, ciel, mer, air, averses, lampadaires, phares, poussière, embruns, fumée, oiseaux. Les reflets du ciel sont préparés au chargement pour 10 moments.
- `src/fx.js` : réglages des effets (touche P, clé `mv_fx`), lumière de nuit et air partagés par tous les matériaux (`commun`), reflets plans (`miroir`), chaîne d'images (halo, rayons, flou, couleurs, lissage).
- `src/vehicules.js` : 8 modèles de voitures inspirés de ceux qu'on voit aux Comores (petite japonaise ronde, petite française, crossover, 4x4 compact, SUV, pick-up, minibus, berline), **sans nom ni logo de marque**, en version détaillée (près) et allégée (loin) ; vélo et moto vus de l'extérieur ; postes de conduite.
- `src/conduite.js` : vélo, moto, voitures (réglages dans `VEH`), chocs contre murs, poteaux, arbres, étals et voitures, cabrage du vélo (touche C), vue extérieure (touche V).
- `src/garage.js` : permis, achats (`CATALOGUE` : moto 22 500 KMF + 60 Bien, citadine 125 000 + 150, 4x4 225 000 + 250), livraisons et courses de taxi. Mode concepteur : ouvrir une fois le jeu avec `?concepteur` (`?concepteur=0` pour l'enlever) ; une voiture gratuite est cachée derrière la douane.
- `src/sons.js` : bruits de tous les jours, tous fabriqués par le code (klaxons, moteurs, coqs, chèvres, marteaux, marché, oiseaux). `volume` règle l'ensemble.
- `src/voix.js` + `tools/voix.py` : voix enregistrées des passants. Fichiers du téléphone dans `voix/brut/` (jamais publiés), nettoyés et découpés vers `public/voix/` ; mode d'emploi et liste des situations dans `voix/PHRASES.md`. Sans enregistrement, le jeu marche normalement.
- `src/life.js`, `Traffic` : 25 voitures et 56 passants ; les passants marchent hors de la chaussée, traversent parfois, et les voitures les laissent passer.
- `src/modeles.js` : passants articulés (sans visage), boutre, lampadaire. Le code de matière est dans `uv.x`, le membre qui bouge dans `uv.y`.
- `src/monuments.js` : les lieux connus (Ancienne Mosquée, Grande Mosquée, place et mosquée Badjanani, Salmata Hamissi, banque de la place de France, Banque centrale, Palais de Justice, musée, Palais du Peuple, hôpital El Maarouf, halle de Volo-Volo où l'on roule, ruines de Kavhiridjewo, deux ronds-points), modélisés d'après des photos (Wikimedia Commons et recherche d'images, comme simple référence visuelle) sur leur contour OpenStreetMap. Un bâtiment de la carte dont le centre tombe dans `ZONES` est remplacé. Matières : `mats.monu`, code dans `uv.x`. Pas de marque réelle sur la banque privée.
- Arbres lointains : « imposteurs » (images du vrai modèle sous 4 angles, `cuireArbres` dans `src/life.js`). C'est ce qui rend le jeu fluide : ne pas revenir à de la vraie 3D au loin.
- Qualité automatique : 6 paliers (`TIERS` dans `src/main.js`, clé `mv_q2`), `?q=0..5` force un palier.
- `src/` : le jeu (three.js). Compiler : `npx esbuild src/main.js --bundle --minify --format=esm --outfile=public/jeu.js`
- `public/` : ce qui est mis en ligne.

Rues et bâtiments © les contributeurs OpenStreetMap (ODbL). Relief : Terrain Tiles (Mapzen, SRTM/NASA).
Les façades ordinaires, les hauteurs non renseignées et la végétation sont inventées ; les lieux connus sont approchés d'après photos.

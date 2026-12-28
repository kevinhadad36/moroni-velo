# Voix des passants : quoi enregistrer

## Comment faire
1. Un téléphone suffit : l'application Dictaphone (ou Enregistreur vocal).
2. Une petite pièce calme, avec des tissus (chambre, voiture à l'arrêt). Pas de musique ni de télé derrière.
3. Le téléphone à une main de la bouche, un peu sur le côté.
4. Se taire 1 seconde au début. Dire la phrase, **attendre 2 secondes**, la redire autrement. 3 versions par fichier, c'est bien.
5. Nommer le fichier avec la situation et qui parle : `Taxi jeune homme`, `Attention femme`, `salut-homme-vieux`. « qui » = homme, jeune, femme ou conducteur.
6. Mettre les fichiers dans `voix/brut/`, puis lancer `python tools/voix.py`.

Le jeu est public : demander l'accord de chaque personne. Son prénom n'est pas publié, sa voix oui.

## Les situations (phrases à remplir par Kevin)
| Situation | Quand on l'entend | Phrases |
|---|---|---|
| `salut` | tu passes doucement près de quelqu'un | |
| `vente` | tu approches d'un étal ou d'une vendeuse | |
| `taxi` | tu roules en voiture sans client, quelqu'un t'appelle | |
| `causer` | deux personnes discutent entre elles | |
| `attention` | tu frôles quelqu'un, il s'écarte | |
| `klaxon` | tu klaxonnes derrière quelqu'un | |
| `klaxon` + conducteur | tu klaxonnes derrière une voiture | |
| `cabrer` | tu tiens la roue avant en l'air | |
| `chute` | tu tombes en cabrant | |
| `choc` | tu cognes quelque chose | |
| `merci` | tu as livré un colis ou déposé un client | |

Pour commencer : 3 personnes (un homme, une femme, un jeune) et `salut`, `vente`, `taxi`, `attention`.

## Bulles à l'écran (facultatif)
Créer `voix/textes.txt`, une ligne par version :
`salut-femme-fatima-1 = la phrase | la traduction en français`

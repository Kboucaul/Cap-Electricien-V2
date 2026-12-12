# Cahier de l'électricien — sources

Application de révision du CAP Électricien (un seul fichier HTML, sans serveur).

## Contenu
- `src/` : le code source, découpé par thème
  - `00_core.js` : fonctions pour écrire les exercices (q, vf, tr, rel, cw, er, ord, tri, num)
  - `10_…` à `19c_…` : les modules (cours, vocabulaire, exercices)
  - `20_gens.js`, `20b_gens2.js` : générateurs de calculs et de règles
  - `21_symboles.js` : symboles dessinés en SVG
  - `22_cablage.js` : atelier de câblage virtuel (simulateur)
  - `23_sim.js` : simulateur de dépannage (logements, pannes)
  - `24_tableau.js` : atelier tableau
  - `30_app.js` : interface, jeux, progression
  - `style.css` : mise en page
- `build.py` : assemble tout en un seul fichier
- `cahier-electricien.html` : l'appli prête à l'emploi

## Reconstruire après modification
    python3 build.py
Cela régénère `cahier-electricien.html`. Ouvre-le dans un navigateur ou dépose-le
(renommé `index.html`) sur Netlify, GitHub Pages, etc.

## Ajouter un exercice
Dans le module voulu, ajoute une ligne dans `ex: [ ... ]`, par exemple :
    q("Question ?", ["Bonne réponse", "Fausse 1", "Fausse 2"], "Explication"),
    vf("Affirmation.", true, "Explication"),
    tr("Texte avec [mot] à trouver.", ["distracteur"], ""),
La première réponse d'un QCM est toujours la bonne (l'ordre est mélangé à l'affichage).

# Cahier de l'apprentissage · Électricien

Application de révision du **CAP Électricien** : cours complets, mini-jeux, ateliers simulés, examen blanc.
Tout tient dans **un seul fichier HTML** (`index.html`), sans serveur, installable sur l'écran d'accueil d'un téléphone et utilisable hors ligne.

Site : https://kboucaul.github.io/Cap-Electricien-V2/

## Organisation du code

```
build.py                 assemble src/ en un seul index.html
index.html               l'application prête à l'emploi (publiée par GitHub Pages)
sw.js                    service worker : fonctionnement hors ligne
manifest.webmanifest     nom, couleurs et icônes pour l'écran d'accueil
apple-touch-icon.png, icon-192.png, icon-512.png
odin/                    jeu à part : entraîneur au jeu de cartes Odin (page autonome, hors build.py)
audio/                   voix enregistrées des cours animés et du jury (faites par outils/voix.py)
sons/                    musiques originales des jeux (faites par outils/musique.py)
lib/                     three.js (licence MIT), chargé seulement par le labo 3D et la course Survolté
.prettierrc.json         règles de mise en forme du code

src/
  00-noyau/              fonctions pour écrire le contenu : M(), q(), vf(), tr(), rel(), cw(), er(), ord(), tri(), num()
  10-cours/              les 25 modules : cours, vocabulaire, exercices (un fichier par thème)
  20-generateurs/        calculs générés à l'infini (GENS) et symboles normalisés en SVG
  30-application/        socle de l'appli : état et sauvegarde, accueil, vue module, moteurs de jeux,
                         correction expliquée, page du jour, examen blanc, fiches, photo de profil, icônes
  40-ateliers/           ateliers pratiques : moteur de simulation électrique, montages, banc et platine,
                         simulateur de dépannage, tableaux, mots croisés, bulles de mots, consignation, devis,
                         diagnostic express, NF C 15-100 en 3D, bac à sable (34b … 34h)
  50-modes/              Ascension (500 questions), Cerveau d'électricien, espace détente,
                         lecteur YouTube (la vidéo continue en mini-fenêtre sur les autres pages)
  65-dictionnaire/       dictionnaire : fiches (72b à 72h), moteur (72a), mots surlignés en jaune dans les textes (72i)
  55-parcours/           parcours par compétence (0 → expert), séance guidée, épreuves de niveau, journées de terrain
  60-outils/             recherche dans le cours, Mon bilan, sauvegarde par fichier
  70-expert/             niveau Expert (questions, études de cas, calculs), gestes du métier, atelier RJ45,
                         passeport de compétences, épreuves pratiques EP1 / EP2 / EP3
  99-demarrage/          premier affichage, une fois tout chargé
  styles/style.css       toute la mise en page (papier de cahier, clair et sombre)
```

Chaque fichier commence par un en-tête qui dit ce qu'il contient.

### Ordre de chargement

`build.py` concatène les fichiers `.js` dans l'ordre de leur **nom** (pas de leur dossier) :
`00_core.js`, `10_bases.js`, …, `30a_etat.js`, …, `99_boot.js`.
Le préfixe numérique fixe donc l'ordre. Deux fichiers ne peuvent pas avoir le même nom (le build s'arrête).
`99_boot.js` reste le dernier : il affiche l'accueil quand toutes les constantes existent.

### État de l'élève

Toute la progression est dans l'objet `S` (`30a_etat.js`), sauvegardé dans le `localStorage` du navigateur
sous la clé `capelec-cahier-v1`. Une nouvelle fonction ajoute sa propre clé à `S` avec une valeur par défaut,
pour que les anciennes sauvegardes restent valides.

## Modifier l'application

1. Modifie les fichiers de `src/`.
2. Reconstruis : `python3 build.py`
3. Mets en forme (facultatif) : `npx prettier --write "src/**/*.{js,css}"`
4. Pousse sur `main` : GitHub Pages republie `index.html` automatiquement.

### Ajouter un exercice

Dans le module voulu (`src/10-cours/`), ajoute une ligne dans `ex: [ … ]` :

```js
q('Question ?', ['Bonne réponse', 'Fausse 1', 'Fausse 2', 'Fausse 3'], 'Explication'),
vf('Affirmation.', true, 'Explication'),
tr('Texte avec un [mot] à trouver.', [], 'Explication'),
num('Calcul ?', 42, 'unité', null, 'Explication avec le calcul'),
```

La première réponse d'un QCM est toujours la bonne (l'ordre est mélangé à l'affichage).
Mets toujours une explication : elle s'affiche dans la correction, avec le passage du cours retrouvé automatiquement.

**L'Ascension garde toujours le même ordre** : un exercice ajouté après coup va dans
`19e_complements.js`, qui le marque `_new` pour ne pas changer les 500 questions.

### Où est rangé quoi (accueil)

Quatre onglets (`TABS`) : Accueil, Cours et examens, Pratique, Détente.
« Cours et examens » a trois parties (`SEGS`, `S.hseg`) : Cours, Réviser (`t: 'rev'`), Examens.
Détente est rangée ainsi : « Ma boîte » en haut, « Jouer en apprenant » (mots croisés, bulles, anecdotes…), « Vraie détente ».
`S.htab = 'exam'`, `'rev'` ou `'lire'` ouvre directement la bonne partie (`HT_VERS`).

`30c_catalogue.js` est la **seule** liste des outils (`TOOLS`) : chaque outil a une place (`t` : onglet, `g` : groupe).
Les onglets, la recherche, « Reprendre », « Surprends-moi » et les liens cours → pratique (`PRAT`) la lisent tous.
L'icône de l'application vient de `outils/logo.svg` (trois fils : phase, neutre, terre).
Pour ajouter un atelier ou un jeu : une entrée dans `TOOLS`, et c'est tout. `STAGES` range les chapitres en étapes.
`30d_accueil.js` dessine les pages, `nextStep()` choisit la carte « À faire maintenant ».

### Parcours par compétence

Douze parcours de huit niveaux : cinq dans `PAR` (`70d_parcours_liste.js`), trois de plus et les étapes ajoutées dans `PAR_PLUS` (`70l_parcours_niveaux_plus.js`). Une étape est un code « genre:référence » :
`an:` animation, `fi:` film, `lc:` leçon, `ec:` école du dépannage, `mm:` multimètre, `so:` panne à diagnostiquer,
`ch:` chantier complet, `po:` un poste de chantier, `rf:` refonte de tableau, `rn:` rénovation, `jo:` journée de terrain,
`sq:` série de questions, `ex:` épreuve de niveau… Tous les genres sont dans `PA_K` (`70a_parcours_activites.js`).

- **Ajouter une étape** : mettre son code dans le niveau voulu de `PAR`. Dans la console, `paVerif()` liste les codes ou images introuvables (il doit rendre une liste vide).
- **Labo théorique** : `tp('dep3', {…})` dans `70ha` à `70hd`, une manip par niveau (format expliqué en tête de `70h_labo_theorique.js`).
  `tpVerif()` parcourt tous les réglages et signale une mission sans solution, gagnée d'avance, ou un dessin cassé.
- **Carnet d'atelier** : `VR` (`70i`), trois gestes réels par niveau, toujours hors tension ou avec le formateur.
- **Cas d'école** : `ce:` (`70k_cas_ecole.js`, textes dans `70ka` à `70kd`) : une situation, des relevés, des questions enchaînées. Leurs questions alimentent aussi les épreuves des niveaux 6 à 8. `ceVerif()` les contrôle.
- **Sans filet** : `sf:parcours/niveau`, dix questions parmi les plus dures.
- **Grande épreuve** : `gf:` (`70j`), quatre parties par parcours ; `GF` donne la partie pratique et le thème de l'oral.
- **Labo multimètre** : les nouvelles missions vont à la fin de `39ma_multimetre_plus.js` (les scores sont rangés par numéro).
- **Ajouter un genre** : une entrée dans `PA_K`, et l'atelier appelle `paNote(0 à 1)` à la fin. La barre « Continuer » apparaît alors.
- **La séance** (`70e`) enchaîne mes erreurs → consolider → découvrir, selon la durée choisie ; elle est gardée dans `S.par.se`.
- Les erreurs d'un atelier se rangent avec `prFaute` et se relisent à la fin avec `paFautes()`.
- `38a` à `38c` : dossiers de refonte de tableau (`RF`) et atelier rénovation. `59od` : dessins des vieux appareillages.
- Une question vue dans un parcours porte `pa: 1` : elle ne déplace pas le cours du moment.

### Visite, présentations, dictionnaire

- **Visite guidée et mode d'emploi** : `71a_visite.js`. La visite s'ouvre à la première ouverture (`S.tuto`).
- **Présentation avant chaque atelier** : `PRES` (`71c`) donne la durée, la description, le déroulé, ce que ça travaille et le nombre de captures ; `presente()` (`71b`) l'affiche quand l'outil est lancé seul, jamais dans un parcours. Captures : `img/pres/<id>_<n>.webp`, refaites par `node outils/captures.js [id,id…]` (Playwright).
- **Dictionnaire** : une fiche est un bloc de texte (format en tête de `72b_mots_grandeurs.js`). Les liens vers cours, animations, films, labos et questions se calculent tout seuls ; une ligne `:` en impose. Une forme précédée de `°` se cherche mais n'est pas surlignée dans les textes. Surligné en jaune = le mot a une fiche ; en gras = important, sans fiche. Les mots du vocabulaire des chapitres sans fiche complète s'ajoutent en fiche courte.
- **Lecteur des animations et des films** : cadre commun dans `58a_lecteur.js` (« Suite », « Auto », voix).

### Cours

- Texte : `m.cours` (`# ` partie, `## ` sous-titre, `- ` liste, `|a|b|` tableau, `> ` à retenir, `! ` danger, `= ` formule,
  `~ ` cas de chantier). `19f` et `19g` ajoutent les parties approfondies avec `coursPlus()` ; `m.cours0` garde l'essentiel.
- `19h_figures.js` : schémas (`FIG`) placés sous un titre de partie (`FIGS`).
- `19i_explications.js` : explications détaillées des exercices ; `31a_methode.js` : méthode affichée pour chaque type de calcul.
- `19j_verifs.js` : questions « As-tu bien compris ? » ; `31d_lecture.js` : lecture partie par partie (`S.lu`).

### Jeux de l'espace Détente

- `src/45-animations/` : les cours animés. `58_anim_moteur.js` dessine et joue, `59a` à `59h` contiennent les animations : `anim({ id, m: module, t: titre, s: sous-titre, h: partie du cours, p: réglages de départ, et: [{ x: légende, p: réglages visés, r: curseur }], d(K, p) })`.
- Après avoir changé une légende ou une question du jury, refaire les voix : `python3 build.py && node outils/voix_textes.js > textes.json && python3 outils/voix.py textes.json && python3 build.py`.
- `48_coupe_jus.js`, `48b_haut_voltige.js`, `49_grosse_section.js` : les jeux dessinés sur canvas (images préparées une fois, puis copiées). `47_jeux_sans_fin.js` : Tout s'allume et les fonctions communes.
- `35f_sos.js` : SOS Dépannage, l'enquête libre. Même logement simulé que `23_sim.js` (`newSim`, `simEval`, `simActs`) ; questions au client dans `SOS_Q`. État : `S.sos` (`aide` : 1 avec le chef, 0 seul).
  Le problème de départ (`appel`) reste affiché en haut de tous les onglets (`#spb`), dans la vue de mesure et dans « J'ai trouvé » ; la consigne du chef défile avec la page (`.sos-de`).
- `35i_sos_questions.js` : la discussion d'après panne (`SOS_PQ` : par panne, `[qui, question, bonne, fausse, fausse, pourquoi]`, la bonne réponse est écrite en premier et mélangée à l'affichage). Une panne dont on demande la solution entre dans `S.sos.rv` et revient jusqu'à ce qu'on la trouve seul.
- `35j_sos_mesure.js` : la caisse à outils (`SOS_OUT`), ce que chaque appareil peut mesurer (`sosMes`), la lecture expliquée (`sosLit`), le gros plan avec les pointes (`sosVueM`) et le mode d'emploi en 5 images (`sosAide`).
- `35g_sos_chef.js` : le chef. `chefNote()` retient ce qu'une action apprend, `chefPas()` donne la prochaine étape à partir de ce qu'on sait, sans jamais lire la panne. `35h_sos_client.js` : client dessiné, sujets de questions en tuiles (`SOS_TH`, `DX_TH`, `quGrille`).
- `39e_ecole_depannage.js` : l'École du dépannage, 14 leçons (`ECOLE`) avec exercices fabriqués à chaque fois. État : `S.ecole`.
- `39m_multimetre.js` : labo multimètre, 22 missions. L'affichage est calculé (`mmPot`, `mmLit`) sur un petit circuit, erreurs de manipulation comprises. État : `S.mm`.
- `39p_plan_fils.js` : les fils dans les gaines, 22 plans. Les bonnes réponses sont calculées par `pfBon` à partir des points reliés. État : `S.pf`.
- `39s_suivre_schemas.js`, `39t_suivre.js` : suivre le courant sur un schéma. Un schéma est une liste de traits (`suF`) et d'appareils (`suC`) entre des nœuds ; les chemins (`suChemin`) et les tensions (`suVolt`) sont calculés, jamais écrits à la main. État : `S.su`.
- `40-ateliers/39k_appareils.js` (textes et étapes) et `39ka` (dessins) : les tutos des appareils. `40-ateliers/39x` (points à contrôler) et `39y` (dossiers, rapport) : le labo d'expertise ; ses gros plans sont dans `45-animations/59ob`. `xeVerif()` contrôle les dossiers.
- `50-modes/48h_hertz.js` : 50 Hertz (piste tracée autour d'un chemin sûr, calée sur la musique `sons/hertz.mp3`). `50-modes/48i` (règles, calcul du réseau) et `48j` (écran) : Branche la ville ; `node outils/ville.js 20` fait jouer un robot pour vérifier l'équilibre.
- `50-modes/48c` à `48g` : Étincelles. Règles sans affichage (`48c`), 100 niveaux en une ligne chacun (`48d`), dessins (`48e`), partie (`48f`), carte (`48g`). Après un changement de niveau, `node outils/etincelles.js 80` recalcule le nombre de coups (`ET_CO`).
- `45-animations/58b_anim_themes.js` : « Tout comprendre » par thème (`AN_TH`), ce qu'il faut voir avant (`AN_AV`), le film lié (`AN_FI`). `anThVerif()` dit si une animation est oubliée.
- `45-animations/59m` à `59x` : les interventions filmées. Moteur `59m`, scènes `59n`/`59o`, films ensuite (`film({ id, f, t, s, c, g, p: [chapitre, étape, …] })`). `59x_film_liens.js` les relie aux cours, aux leçons et aux dépannages (`flRow`). Les chantiers à imprévu (`59wa` à `59wc`) ont un chapitre 6 « Imprévu ! », une étape `imp: 1` et une question par étape `hyp` (`hy`, `q`) ; leurs dessins sont dans `59oa`.
- `50-modes/69a` à `69i` : « Ma boîte », le grand jeu. Règles et chiffres 2026 dans `69a` (salaires, TVA, charges), postes de chantier dans `69b`/`69c`, les 23 types de chantiers dans `69d` (`BO_CH`), questions dans `69e`, clients et devis dans `69f`, décor `69g`, bureau `69h`, déroulé et équipe `69i`. État : `S.bo`.
- `50-modes/69k_boite_ville.js` : la carte de la ville, en perspective (`viP(i, j, z)`). `VI_LIEUX` place les bâtiments et leurs habitants ; `viRoule` fait rouler le fourgon ; `boFiche` ouvre la fiche d'une demande.
- `50-modes/69l_boite_acteurs.js` : les personnages (`HI_PERSO`, `hiPerso(qui, expression)`) et les décors des scènes (`hiDecor`).
- `50-modes/69m_boite_histoire.js` : l'histoire. Une scène = une entrée de `HI` (répliques, choix, effets, condition). Les choix sont retenus dans `S.bo.hf`, la parole du joueur dans `S.bo.par`.
- `50-modes/69n_boite_progres.js` : la semaine en ville (`BO_EV`), les talents (`BO_TAL`), le dépôt à aménager (`BO_AME`), le livre d'or, les trophées (`BO_TRO`), l'envoi de l'équipe (`boDelegue`, `boConfie`), les conseils de route (`VI_CON`).
- `50-modes/69o_boite_epreuves.js` : les quatre grandes épreuves (`EP`), avec leur horloge.
- `50-modes/69p_boite_gestes.js` : les gestes du chantier (boîte de niveau, dénudage et couple, mise en service) et la pièce qui prend forme (`chVue`, une entrée de `CH_VU` par type de chantier).
- `50-modes/69j_boite_profil.js` : débriefing de fin de chantier et profil de terrain en 8 domaines (`PR_D`). `prNote(domaine, juste)` note un geste, `prFaute` garde l'erreur pour la refaire. État : `S.prof`.
- `45a_jeux_son.js` : musiques et bruitages synthétisés (`jxMus`, `jxFx`).
- `45a_jeux_son.js` : musiques (`sons/`) et bruitages des jeux.
- `46a_survolte_monde.js` : personnages, obstacles, caméra de la course 3D ; `46b_survolte_jeu.js` : règles, commandes, écrans ; `46c_survolte_boss.js` et `46f_survolte_boss2.js` : les 21 boss, trois par étape de `STAGES` (`th`) ; `46e_survolte_tenues.js` : le vestiaire (`RUN_TEN`) ; `45b_jeux_explication.js` : la carte d’explication après une réponse (`S.jxEx`) et les gestes du doigt (`gesteJeu`) ; `46d_survolte_mondes.js` : les sept mondes (`RUN_MONDES`), dessinés par la carte graphique ; on en change après chaque boss. Réglages : `RUN_MODES`. État : `S.run`.
- `47_jeux_sans_fin.js` : Coupe-Jus (`S.cj`), Tout s'allume (`S.net`), Grosse section (`S.g2k`).

### Bac à sable

Le plan de travail libre (`src/40-ateliers/34b_bac_catalogue.js` à `34f_bac.js`) s'appuie entièrement
sur le moteur de `22_cablage.js` :

- `34b_bac_catalogue.js` : matériel de la palette, sections et calibres (NF C 15-100), états d'un bout de fil,
  effets du courant sur le corps, géométrie des appareils ;
- `34ca_bac_aides.js` : indices, solutions (pas à pas ou complète) et « à retenir » de chaque expérience ;
- `34c_bac_experiences.js` : expériences guidées (court-circuit, surcharge, défaut d'isolement, tableau, plaque de cuisson, fil pilote, sonnette, piles…) et leur classement ;
- `34d_bac_rendu.js` : dessin réaliste de chaque appareil selon son état calculé, avec ses contacts internes et sa bobine (les dégradés vivent une fois dans la page : `bacDefsOn()`) ;
- `34db_bac_fils.js` : cheminement des fils rangés (plus court chemin sur une grille, autour des appareils), fils souples, image d'un montage (`bacMini`) ;
- `34e_bac_modele.js` : passage du montage au moteur (chaque fil devient R = ρ × L / S), récit de ce qui change,
  « pourquoi ? », découpage en circuits (ce que protège chaque disjoncteur), analyse NF C 15-100 et contrôle à l'ohmmètre ;
- `34f_bac.js` : l'écran (gestes, outils, fiches, tiroir de matériel, sauvegarde dans `S.bac`) ; le dessin se fait par couches, seul ce qui change est refait ;
- `34ga_bac_pas.js` : étapes qui se cochent seules (`BAC_OBS`, même ordre que `obs`) et défis (`BAC_DEFIS`), jugés sur la simulation ;
- `34h_bac_accueil.js` : accueil et bibliothèque (expériences, défis, montages du CAP, montages enregistrés).

Pour ajouter un appareil : son type dans `DEV` et `build()` (`22_cablage.js`), une entrée dans `BAC_CAT`,
son dessin dans `bacDevVis()`. Pour une expérience : une entrée dans `BAC_EXP`
et ses étapes dans `BAC_OBS`.

### Labo 3D

Fichiers `50_l3d_moteur.js` à `57_l3d_accueil.js` (`src/40-ateliers/`) et `src/styles/zz_labo3d.css`.

- `50_l3d_moteur.js` : scène WebGL, caméra, étiquettes, matériaux, courant animé, questions, fin d'épreuve ;
- `51_l3d_autopsie.js` : cinq appareils ouverts (disjoncteur, différentiel, contacteur, moteur, transformateur) ;
- `51b_l3d_autopsie2.js` : chauffe-eau et télérupteur ;
- `52_l3d_choc.js` : courant de défaut en schéma TT ; `53_l3d_triphase.js` : triphasé et neutre coupé ;
- `54_l3d_mise_en_service.js` : contrôles EP2 ; `55_l3d_blackout.js` : jeu d'évasion ; `56_l3d_chaine.js` : jeu de réflexes ;
- `57_l3d_accueil.js` : accueil du labo. Étoiles et records dans `S.l3`.

Les références (normes, seuils, hypothèses) sont en tête de chaque fichier. Pour ajouter un appareil à l'autopsie :
une entrée dans `L3_DEV`.

Le moteur `lib/three-0.188.0-3.min.js` est fabriqué une fois à partir de `outils/three/entree.js` :

```
npm i three esbuild
npx esbuild entree.js --bundle --minify --format=iife --global-name=THREE --target=es2020 --outfile=three.min.js
```

Après un changement de version : nouveau nom de fichier dans `lib/`, dans `L3_LIB` (50_l3d_moteur.js) et dans `sw.js`.

### Niveau Expert et épreuves pratiques

- `60_expert_banque.js` : 12 domaines (`XPB`), études de cas (`XPC`), calculs générés (`XPG`). Suivi séparé (`x:…` dans
  `S.items`) : la jauge des modules ne bouge pas. Dans un QCM, garder des réponses de longueur voisine.
- `61_gestes.js` : modes opératoires (`GST`), passeport (`PASS`), atelier RJ45.
- `68_examen.js` : « Cours et examens », partie **Examens** (CAP blanc complet, écrits, jour J, résultats).
- `64_annales.js` : 100 sujets numérotés (`AN_N`). Les premiers sont rédigés dans `66_epreuves.js`, les suivants composés par
  tirage reproductible (`anSujet(k, n)`). Attention : modifier les listes change les sujets composés.
- `63_jury.js` : questions du jury (`JQ`), réponse modèle et points attendus ; `juryOral()` simule l'oral.
- `66_epreuves.js` : sujets `EP1`, `EP2`, `EP3`, notés par compétence (CO1 à CO9). Les parties pratiques réutilisent les
  ateliers : `bench(…, { exam })`, `consPlay(…, exam)`, `msvView(…, exam)` rendent une note entre 0 et 1.
- Résultats dans `S.xp2`.

### Mini calculatrice

`src/60-outils/43_calculette.js` : fenêtre flottante (barre du haut, bac à sable), analyseur sans `eval`
(priorités, parenthèses, puissances, √, %, π, Ans), historique dans `S.calc`.

## Version à vendre (déblocage par code)

`python3 build.py` produit deux versions à partir du même code :

- `index.html` : l'app complète ;
- `vente/index.html` : la version découverte (4 modules, les premiers niveaux de chaque jeu),
  qui se débloque avec un code `CAP-XXXX-XXXX-XXXX`.

Réglages dans `src/60-outils/42_vente.js` : prix affiché (`VENTE_PRIX`), lien d'achat
(`VENTE_LIEN`), contenu gratuit (`FREE`) et ateliers fermés (`PRO_TOOLS`).

Générer de nouveaux codes :

```
python3 outils/codes.py 100 ~/codes-cahier.csv
python3 build.py
```

Le fichier CSV contient les codes en clair : **il ne doit jamais aller dans le dépôt**
(le `.gitignore` bloque les `.csv`). L'app ne contient que leurs empreintes.

Limites : sans serveur, un code peut être partagé entre plusieurs personnes, et une personne
qui sait programmer peut contourner le verrou. Pour une vraie protection, il faudrait des comptes
et une vérification sur un serveur.

## Comptes en ligne (facultatif)

`src/60-outils/44_compte.js` : connexion par e-mail et mot de passe sur [Supabase](https://supabase.com)
(offre gratuite), sans bibliothèque. Tant que `COMPTE_URL` et `COMPTE_CLE` sont vides, rien n'apparaît.

- Progression synchronisée entre appareils (table `profils`, colonne `data`), envoyée 4 s après chaque
  changement, récupérée à l'ouverture et au retour dans l'appli. Si l'appareil et le compte ont changé
  tous les deux, l'élève choisit laquelle garder.
- Version complète liée au compte : coche `premium` dans la table `profils` (Table Editor). L'appli ne
  peut pas modifier cette colonne.
- Suppression du compte depuis l'appli (fonction `supprimer_mon_compte`).

Installation (une fois) :

1. Crée un projet sur supabase.com.
2. SQL Editor : colle et exécute `supabase/installation.sql`.
3. Confirmation par e-mail (« Confirm email », activée par défaut) : l'envoi d'e-mails intégré de
   Supabase ne part qu'aux membres de ton équipe Supabase. Pour de vrais élèves, configure un envoi
   (Authentication > Emails > SMTP Settings : Gmail avec un mot de passe d'application, Brevo…) et,
   dans Authentication > URL Configuration, mets `https://kboucaul.github.io/Cap-Electricien-V2/` en
   Site URL et `https://kboucaul.github.io/Cap-Electricien-V2/**` dans Redirect URLs. Sans envoi
   d'e-mails, désactive « Confirm email ». L'appli gère les deux cas (renvoi de l'e-mail compris).
4. Project Settings > API (ou « API Keys ») : copie l'URL du projet et la clé publique
   (`sb_publishable_…` ou `anon`) dans `COMPTE_URL` et `COMPTE_CLE`. Cette clé est faite pour être
   publique ; ne mets jamais la clé secrète (`service_role` / `sb_secret_…`) dans l'appli.
5. « Mot de passe oublié » utilise le même envoi d'e-mails et les mêmes adresses de retour.

## Mise en ligne

Le workflow `.github/workflows/static.yml` publie le dépôt tel quel sur GitHub Pages à chaque push sur `main`.
Sur iPhone : ouvre le site dans Safari, Partager › Sur l'écran d'accueil.
Après une mise à jour, ferme complètement l'app et rouvre-la.

Contenu basé sur le référentiel du CAP Électricien et la NF C 15-100. En cas de doute, la norme et le formateur font foi.

## Droits

© 2026 Kévin Boucault. Tous droits réservés : voir `LICENSE`. Aucune réutilisation sans autorisation écrite.

## Crédits

Musiques composées pour l'app, instruments FluidR3 GM (Frank Wen, licence MIT). Voix de synthèse : Supertonic 3 de Supertone (licence OpenRAIL-M, usage commercial permis), contrôlées par le modèle d'écoute Parakeet TDT 0.6B v3 de NVIDIA (licence CC BY 4.0, non distribué avec l'app). three.js (licence MIT).

## Habillage

`src/styles/zz_zzz_theme.css`, chargé en dernier : couleurs dans `:root` (`style.css`), panneaux clairs sur une plaque, une seule couleur d'action (le jaune). Polices servies par l'app, dossier `fonts/` : Bricolage Grotesque (titres) et Nunito (texte), licence OFL 1.1.

/**
 * Modules : maths-sciences et matières générales
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'maths',
  devis: true,
  t: "Maths et sciences pour l'électricien",
  ic: 'calc',
  col: '#00838f',
  ep: 'Maths-Sciences (coef 2)',
  gens: ['pct', 'regle3', 'aire', 'pytha', 'convL', 'poids', 'moy'],
  cours: `
# 1. Les calculs de base
- **Priorités** : parenthèses, puis × et ÷, puis + et –.
- **Arrondir** : 3,456 arrondi au dixième = 3,5 ; au centième = 3,46.
- **Ordre de grandeur** : avant de valider un résultat, vérifie qu'il est cohérent (un courant de 5 000 A dans une prise, c'est faux !).

# 2. La proportionnalité
- Deux grandeurs sont **proportionnelles** si on passe de l'une à l'autre en multipliant toujours par le même nombre (coefficient).
- **Règle de trois** (produit en croix) : si 5 m de câble coûtent 4 €, 12 m coûtent 12 × 4 / 5 = 9,60 €.
- Sur un graphique, la proportionnalité donne une **droite qui passe par l'origine** (ex : U = R × I).

# 3. Les pourcentages
= Prendre p % d'une valeur : valeur × p / 100
= Augmenter de p % : valeur × (1 + p/100)      Diminuer de p % : valeur × (1 – p/100)
- **TVA** : prix TTC = prix HT × (1 + taux). Taux courants dans le bâtiment : 20 % (neuf), 10 % (rénovation de logement de plus de 2 ans), 5,5 % (certains travaux d'amélioration énergétique).
- Remise de 15 % sur 200 € : 200 × 0,85 = 170 €.

# 4. Conversions
|Longueur|km → m (× 1 000) ; m → cm (× 100) ; m → mm (× 1 000)|
|Aire|1 m² = 10 000 cm² = 1 000 000 mm²|
|Volume|1 m³ = 1 000 L ; 1 dm³ = 1 L|
|Temps|1 h = 60 min = 3 600 s ; 1 min 30 s = 1,5 min ; 0,25 h = 15 min|
|Masse|1 t = 1 000 kg ; 1 kg = 1 000 g|
! 1 h 30 min = **1,5 h** et non 1,3 h. Attention aux conversions de temps dans E = P × t.

# 5. Géométrie utile
|Figure|Périmètre|Aire|
|Carré (côté c)|4 × c|c²|
|Rectangle (L, l)|2 × (L + l)|L × l|
|Triangle (base b, hauteur h)|somme des côtés|b × h / 2|
|Disque (rayon r)|2 × π × r|π × r²|
- Section d'un conducteur rond : S = π × r² = π × d² / 4. Ex : d = 1,38 mm → S ≈ 1,5 mm².
- **Volume** d'un pavé : L × l × h ; d'un cylindre : π × r² × h.
- **Théorème de Pythagore** (triangle rectangle) : hypoténuse² = a² + b². Ex : longueur d'un câble en diagonale, hauteur atteinte par une échelle.
- **Échelle** d'un plan : distance réelle = distance plan × dénominateur (1/50 : 3 cm → 150 cm).

# 6. Équations et formules
- Isoler une inconnue : si U = R × I, alors I = U / R. Si P = U × I, alors U = P / I.
- **Fonction linéaire** y = a × x (droite passant par 0) ; **fonction affine** y = a × x + b (ex : facture = abonnement + prix × kWh).

# 7. Statistiques
- **Moyenne** : somme des valeurs / nombre de valeurs. **Étendue** : max – min. **Médiane** : valeur du milieu quand on range dans l'ordre.
- **Fréquence** : effectif / effectif total (souvent en %).

# 8. Sciences (en lien avec le métier)
- **Poids** : P = m × g (P en newtons N, m en kg, g ≈ 9,8 N/kg). Ne pas confondre masse (kg) et poids (N).
- **Pression** : p = F / S (pascal Pa ; 1 bar = 100 000 Pa).
- **Température** : en °C ou en kelvins (T(K) = T(°C) + 273). Un corps qui chauffe se **dilate**.
- **Énergie et chaleur** : l'effet Joule transforme l'énergie électrique en chaleur.
- **Son** : niveau sonore en **décibels (dB)** ; au-delà de 85 dB(A), danger pour l'audition.
- **Lumière** : se propage en ligne droite ; spectre visible du violet au rouge ; flux en lumens, éclairement en lux.
- **Chimie** : pH < 7 acide, = 7 neutre, > 7 basique. **Corrosion** du cuivre et de l'acier (oxydation) → contacts dégradés, d'où l'importance des bornes propres. Le **plomb** et le **mercure** sont toxiques.
- **Électromagnétisme** : un courant crée un **champ magnétique** (bobine, électroaimant) ; un aimant qui bouge près d'une bobine crée une tension (**induction** : alternateur, transformateur).
`,
  gloss: [
    ['Proportionnalité', 'Deux grandeurs liées par un coefficient constant.'],
    ['Règle de trois', 'Produit en croix pour trouver une valeur proportionnelle.'],
    ['Pourcentage', 'p % de x = x × p / 100.'],
    ['TVA', 'Taxe ajoutée au prix HT pour obtenir le prix TTC.'],
    ['Aire du disque', 'π × r².'],
    ['Pythagore', 'Dans un triangle rectangle : hypoténuse² = a² + b².'],
    ['Moyenne', 'Somme des valeurs divisée par leur nombre.'],
    ['Poids', 'P = m × g, en newtons.'],
    ['Décibel', 'Unité du niveau sonore.'],
    ['pH', 'Acide < 7, neutre = 7, basique > 7.'],
    ['Induction', "Création d'une tension par un champ magnétique variable."],
    ['Fonction affine', 'y = a × x + b.']
  ],
  ex: [
    q('1 h 15 min correspond à :', ['1,25 h', '1,15 h', '1,5 h', '75 h'], '15 min = 0,25 h.'),
    q(
      'Un prix HT de 100 € avec une TVA à 20 % donne un prix TTC de :',
      ['120 €', '100,20 €', '80 €', '200 €'],
      ''
    ),
    q(
      '10 m de câble coûtent 8 €. Combien coûtent 25 m ?',
      ['20 €', '18 €', '25 €', '32 €'],
      '25 × 8 / 10 = 20 €.'
    ),
    q("Aire d'une pièce rectangulaire de 5 m × 4 m :", ['20 m²', '18 m²', '9 m²', '40 m²'], ''),
    q(
      'Un triangle rectangle a des côtés de 3 m et 4 m. Son hypoténuse mesure :',
      ['5 m', '7 m', '12 m', '25 m'],
      '√(9 + 16) = 5.'
    ),
    q('La moyenne de 12, 14 et 16 est :', ['14', '42', '12', '16'], ''),
    q('1 m³ correspond à :', ['1 000 L', '100 L', '10 L', '1 L'], ''),
    q(
      "Le poids d'un objet de 10 kg est environ :",
      ['98 N', '10 N', '1 N', '980 N'],
      'P = m × g = 10 × 9,8.'
    ),
    q('Une remise de 10 % sur 250 € donne :', ['225 €', '240 €', '25 €', '275 €'], ''),
    q('Sur un plan au 1/50, une distance de 6 cm représente :', ['3 m', '6 m', '30 cm', '50 cm'], ''),
    q('Une solution de pH 3 est :', ['Acide', 'Basique', 'Neutre', 'Alcaline'], ''),
    q(
      'Quelle graphique traduit une situation de proportionnalité ?',
      [
        "Une droite passant par l'origine",
        'Une courbe en U',
        'Une droite qui ne passe pas par 0',
        'Un cercle'
      ],
      ''
    ),
    q("Aire d'un disque de rayon 2 cm (π ≈ 3,14) :", ['12,56 cm²', '6,28 cm²', '4 cm²', '25,12 cm²'], ''),
    q(
      "La facture = 12 € + 0,25 € × nombre de kWh. C'est une fonction :",
      ['Affine', 'Linéaire', 'Constante', 'Proportionnelle'],
      ''
    ),

    vf('1 h 30 min = 1,3 h.', false, '1,5 h.'),
    vf("La masse s'exprime en kilogrammes et le poids en newtons.", true, ''),
    vf('U = R × I est une situation de proportionnalité entre U et I (R constante).', true, ''),
    vf('Augmenter un prix de 20 % revient à le multiplier par 1,2.', true, ''),
    vf(
      "Le théorème de Pythagore s'applique à tous les triangles.",
      false,
      'Seulement aux triangles rectangles.'
    ),
    vf('Un courant électrique crée un champ magnétique.', true, ''),

    tr(
      'Pour augmenter de 20 %, on multiplie par [1,2] ; pour diminuer de 20 %, on multiplie par [0,8].',
      ['0,2', '20'],
      ''
    ),
    tr(
      "L'aire d'un rectangle vaut [longueur] × [largeur] ; celle d'un disque vaut π × [r²].",
      ['périmètre', '2r'],
      ''
    ),
    tr(
      "Dans un triangle rectangle, le carré de l'[hypoténuse] est égal à la somme des carrés des deux autres côtés.",
      ['hauteur'],
      ''
    ),
    tr('Le poids se calcule avec P = [m] × [g].', ['U', 'I'], ''),

    rel('Relie la conversion', [
      ['1 h', '3 600 s'],
      ['1 m²', '10 000 cm²'],
      ['1 m³', '1 000 L'],
      ['1 km', '1 000 m'],
      ['0,5 h', '30 min']
    ]),
    rel('Relie la figure à son aire', [
      ['Carré', 'c × c'],
      ['Rectangle', 'L × l'],
      ['Triangle', 'b × h / 2'],
      ['Disque', 'π × r²']
    ]),
    cw('Mots croisés : maths', [
      ['POURCENTAGE', 'p sur 100'],
      ['MOYENNE', "Somme divisée par l'effectif"],
      ['HYPOTENUSE', 'Le plus grand côté du triangle rectangle'],
      ['ECHELLE', '1/50 sur un plan'],
      ['NEWTON', 'Unité de poids'],
      ['AIRE', "Surface d'une figure"],
      ['PROPORTIONNALITE', 'Coefficient constant']
    ]),
    er('1 h 45 min correspond à {1,45 h|1,75 h}.', ''),
    er("Le poids s'exprime en {kilogrammes|newtons}.", ''),
    er("L'aire d'un disque de rayon r est {2 × π × r|π × r²}.", '2πr est le périmètre.'),
    ord('Range ces durées de la plus courte à la plus longue', ['90 s', '2 min', '0,1 h', '15 min', '0,5 h'])
  ]
});

M({
  id: 'general',
  t: 'Matières générales : français, histoire, EMC, anglais',
  ic: 'book',
  col: '#6a1b9a',
  ep: 'Français-HG-EMC (coef 3) · Langue vivante',
  gens: [],
  cours: `
# 1. Ce que tu dois savoir faire en français
- **Comprendre un texte** : lire une 1re fois pour le sens général, puis repérer les informations clés (qui, quoi, où, quand, pourquoi, comment), les chiffres, les termes techniques.
- **Rédiger** : un plan simple (introduction courte, 2-3 parties, conclusion), des phrases courtes (12 à 20 mots), des **connecteurs logiques**, une relecture (le sens, puis l'orthographe).
|Fonction|Connecteurs|
|Ajouter|et, de plus, ensuite, enfin|
|Opposer|mais, cependant, pourtant, en revanche|
|Expliquer la cause|car, parce que, en effet|
|Donner la conséquence|donc, ainsi, c'est pourquoi, par conséquent|
|Conclure|pour conclure, en somme, finalement|
- **Écrits professionnels** : compte rendu d'intervention (contexte, actions, résultat, préconisations), courriel (objet clair, formule d'appel, message, formule de politesse, signature), fiche d'intervention.
- **Oral** : présenter une situation de stage en 3 parties, avec un vocabulaire technique précis, regarder l'auditoire, parler distinctement.
- Registres : **familier** (« t'inquiète »), **courant** (« ne vous inquiétez pas »), **soutenu** (« soyez sans crainte »). Avec un client : registre courant ou soutenu, vouvoiement.

# 2. Repères d'histoire (à connaître)
|Date|Événement|
|1789|Révolution française, Déclaration des droits de l'homme et du citoyen|
|1848|Abolition définitive de l'esclavage en France, suffrage universel masculin|
|1870-1940|IIIe République ; 1881-1882 lois Ferry (école gratuite, laïque, obligatoire)|
|1905|Loi de séparation des Églises et de l'État (laïcité)|
|1914-1918|Première Guerre mondiale|
|1936|Front populaire : congés payés (2 semaines), semaine de 40 h|
|1939-1945|Seconde Guerre mondiale, Shoah|
|1944|Droit de vote des femmes en France (premier vote en 1945)|
|1945|Création de la Sécurité sociale, de l'ONU|
|1957|Traité de Rome (début de la construction européenne)|
|1958|Ve République (général de Gaulle)|
|1962|Indépendance de l'Algérie|
|1981|Abolition de la peine de mort|
|1992|Traité de Maastricht (Union européenne)|
|2002|L'euro remplace le franc|
- L'électricité dans l'histoire : la pile de **Volta** (1800), l'ampoule à incandescence (**Edison**, 1879), l'électrification des campagnes françaises (années 1920-1930), le programme nucléaire (années 1970).

# 3. Enseignement moral et civique (EMC)
- **Devise** : Liberté, Égalité, Fraternité. **Symboles** : drapeau tricolore, Marianne, *La Marseillaise*, le 14 Juillet.
- La France est une **République indivisible, laïque, démocratique et sociale** (Constitution de 1958).
- **Laïcité** : l'État est neutre, il garantit la liberté de conscience et de culte.
- **Séparation des pouvoirs** : législatif (Parlement : Assemblée nationale + Sénat), exécutif (Président, Gouvernement), judiciaire (tribunaux).
- **Droits et devoirs** du citoyen : voter (à 18 ans), payer l'impôt, respecter la loi, être juré… **Discriminations** interdites (origine, sexe, handicap…).
- Union européenne : 27 États membres, Parlement européen élu au suffrage universel.

# 4. Anglais technique (vocabulaire utile)
|Français|Anglais|
|disjoncteur|circuit breaker|
|interrupteur|switch|
|fil / câble|wire / cable|
|prise de courant|socket / outlet|
|fiche|plug|
|terre|ground / earth|
|tableau électrique|switchboard / consumer unit|
|ampoule|light bulb|
|court-circuit|short circuit|
|tension|voltage|
|courant|current|
|puissance|power|
|outil|tool|
|tournevis|screwdriver|
|pince|pliers|
|mettre hors tension|to switch off / to de-energize|
|danger|hazard|
- Phrases utiles : « *Please switch off the power before working.* » ; « *The circuit breaker has tripped.* » (le disjoncteur a sauté) ; « *Wear your safety gloves.* »

# 5. Arts appliqués (repères)
- **Couleurs primaires** (peinture) : cyan, magenta, jaune. **Secondaires** : vert, orange, violet. **Complémentaires** : couleurs opposées sur le cercle chromatique (rouge/vert, bleu/orange, jaune/violet).
- **Couleurs chaudes** (rouge, orange, jaune) et **froides** (bleu, vert, violet). En éclairage : température de couleur (2 700 K chaud, 6 500 K froid).
- Croquis, plan, perspective, mise en page : lisibilité, hiérarchie des informations, alignements.
`,
  gloss: [
    ['Connecteur logique', 'Mot qui relie les idées : donc, mais, car, ensuite…'],
    ['Compte rendu', 'Écrit qui rapporte une intervention : contexte, actions, résultat.'],
    ['Registre courant', 'Langage correct de tous les jours, adapté au client.'],
    ['1789', "Révolution française, Déclaration des droits de l'homme."],
    ['1905', "Loi de séparation des Églises et de l'État."],
    ['1936', 'Front populaire : premiers congés payés.'],
    ['1944', 'Droit de vote des femmes.'],
    ['1958', 'Naissance de la Ve République.'],
    ['Laïcité', "Neutralité de l'État, liberté de conscience."],
    ['Circuit breaker', 'Disjoncteur (anglais).'],
    ['Switch', 'Interrupteur (anglais).'],
    ['Socket', 'Prise de courant (anglais).'],
    ['Couleurs complémentaires', 'Couleurs opposées sur le cercle chromatique.']
  ],
  ex: [
    q('Quel connecteur exprime une conséquence ?', ['Donc', 'Mais', 'Car', 'Ensuite'], ''),
    q('Quel connecteur exprime une opposition ?', ['Cependant', 'Ainsi', 'De plus', 'Car'], ''),
    q('Quel connecteur exprime une cause ?', ['Parce que', 'Par conséquent', 'Enfin', 'Pourtant'], ''),
    q(
      'En quelle année les femmes obtiennent-elles le droit de vote en France ?',
      ['1944', '1789', '1905', '1968'],
      ''
    ),
    q(
      "Quelle loi établit la laïcité de l'État ?",
      ['La loi de 1905', 'Les lois Ferry de 1881', 'La Constitution de 1958', 'Le traité de Rome'],
      ''
    ),
    q('En quelle année commence la Ve République ?', ['1958', '1945', '1981', '1870'], ''),
    q('Les premiers congés payés datent de :', ['1936', '1945', '1968', '1905'], ''),
    q(
      'Quelle est la devise de la République française ?',
      ['Liberté, Égalité, Fraternité', 'Travail, Famille, Patrie', 'Union et Force', 'Paix et Justice'],
      ''
    ),
    q(
      'Le pouvoir législatif est exercé par :',
      ['Le Parlement', 'Le Président', 'Les tribunaux', 'Les préfets'],
      ''
    ),
    q('« Circuit breaker » signifie :', ['Disjoncteur', 'Court-circuit', 'Interrupteur', 'Câble'], ''),
    q('« Switch » signifie :', ['Interrupteur', 'Prise', 'Ampoule', 'Fusible'], ''),
    q(
      '« The breaker has tripped » signifie :',
      ['Le disjoncteur a sauté', 'Le disjoncteur est neuf', 'Le câble est coupé', 'La lampe est grillée'],
      ''
    ),
    q('La couleur complémentaire du bleu est :', ["L'orange", 'Le vert', 'Le violet', 'Le rouge'], ''),
    q(
      'Quel registre utiliser avec un client ?',
      ['Courant ou soutenu, en vouvoyant', 'Familier', 'Argotique', 'Abrégé comme un SMS'],
      ''
    ),
    q('La pile électrique a été inventée par :', ['Volta', 'Edison', 'Ampère', 'Ohm'], ''),
    q("L'abolition de la peine de mort en France date de :", ['1981', '1945', '1958', '2002'], ''),

    vf("Un compte rendu d'intervention se termine par le résultat et les préconisations.", true, ''),
    vf('« Cependant » exprime une cause.', false, 'Il exprime une opposition.'),
    vf("L'Union européenne compte 27 États membres.", true, ''),
    vf("La Marseillaise est l'hymne national.", true, ''),
    vf('« Plug » signifie prise murale.', false, 'Plug = fiche ; socket/outlet = prise murale.'),
    vf("L'euro a remplacé le franc en 2002.", true, ''),

    tr(
      'Un compte rendu comporte le [contexte], les [actions] réalisées et le [résultat].',
      ['prix', 'slogan'],
      ''
    ),
    tr(
      "La France est une République [laïque] ; la loi de séparation des Églises et de l'État date de [1905].",
      ['1789', 'royale'],
      ''
    ),
    tr(
      'En anglais, le disjoncteur se dit [circuit breaker] et la prise se dit [socket].',
      ['plug', 'switch'],
      ''
    ),
    tr(
      'Les couleurs [chaudes] sont rouge, orange, jaune ; les couleurs [froides] sont bleu, vert, violet.',
      ['primaires'],
      ''
    ),

    rel("Relie la date à l'événement", [
      ['1789', 'Révolution française'],
      ['1905', "Séparation des Églises et de l'État"],
      ['1936', 'Congés payés'],
      ['1944', 'Vote des femmes'],
      ['1958', 'Ve République'],
      ['1981', 'Abolition de la peine de mort']
    ]),
    rel('Relie le mot anglais à sa traduction', [
      ['Wire', 'Fil'],
      ['Plug', 'Fiche'],
      ['Ground', 'Terre'],
      ['Screwdriver', 'Tournevis'],
      ['Pliers', 'Pince'],
      ['Hazard', 'Danger']
    ]),
    rel('Relie le connecteur à sa fonction', [
      ['Donc', 'Conséquence'],
      ['Car', 'Cause'],
      ['Mais', 'Opposition'],
      ['De plus', 'Ajout'],
      ['En somme', 'Conclusion']
    ]),
    cw('Mots croisés : culture générale', [
      ['REPUBLIQUE', 'Régime politique de la France'],
      ['LAICITE', "Neutralité religieuse de l'État"],
      ['FRATERNITE', '3e mot de la devise'],
      ['SWITCH', 'Interrupteur en anglais'],
      ['SOCKET', 'Prise en anglais'],
      ['CONNECTEUR', 'Donc, mais, car…'],
      ['PARLEMENT', 'Assemblée nationale et Sénat'],
      ['MARIANNE', 'Symbole de la République']
    ]),
    er('Le connecteur « donc » exprime {une cause|une conséquence}.', ''),
    er('Le droit de vote des femmes date de {1936|1944}.', ''),
    er('En anglais, « fiche » se dit {socket|plug}.', ''),
    er('La Ve République commence en {1945|1958}.', ''),
    ord("Remets ces événements dans l'ordre chronologique", [
      'Révolution française',
      "Abolition de l'esclavage",
      'Loi de 1905',
      'Première Guerre mondiale',
      'Front populaire',
      'Vote des femmes',
      'Ve République',
      "Passage à l'euro"
    ]),
    tri('Cause ou conséquence ?', {
      Cause: ['car', 'parce que', 'en effet', 'puisque'],
      Conséquence: ['donc', 'ainsi', "c'est pourquoi", 'par conséquent']
    })
  ]
});

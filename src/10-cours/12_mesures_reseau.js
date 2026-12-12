/**
 * Modules : mesures et réseau de distribution
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'mesures',
  t: 'Mesures et appareils de contrôle',
  ic: 'meter',
  col: '#00897b',
  ep: 'EP2 · EP3',
  gens: ['contin', 'isolR', 'echelle', 'calibreMulti'],
  cours: `
# 1. Le multimètre
Un multimètre mesure tension (V), intensité (A), résistance (Ω), continuité (bip), parfois fréquence, capacité, température.
- **V~ (AC)** : tension alternative. **V= (DC)** : tension continue.
- Bornes : **COM** (noir) toujours ; **V/Ω** (rouge) pour tension et résistance ; **A** ou **mA** (rouge) pour l'intensité.
- Choisis un **calibre supérieur** à la valeur attendue (ou le mode automatique). Commence par le calibre le plus grand si tu ne sais pas.
! Laisser les cordons dans la borne A puis mesurer une tension = court-circuit à travers l'appareil (fusible interne grillé, voire arc électrique). Vérifie TOUJOURS les cordons avant de mesurer.
- Impédance d'entrée d'un multimètre numérique ≈ 10 MΩ : il ne perturbe pas le circuit en voltmètre.

# 2. Mesurer une tension
- Voltmètre en **parallèle** (dérivation) aux bornes de l'élément.
- Prise 230 V : mesure phase-neutre ≈ 230 V, phase-terre ≈ 230 V, neutre-terre ≈ 0 V (quelques volts en schéma TT).
- Tolérance du réseau : 230 V **+10 % / –10 %** (207 à 253 V).

# 3. Mesurer une intensité
- **Ampèremètre en série** : il faut ouvrir le circuit et faire passer le courant dans l'appareil.
- **Pince ampèremétrique** : on enserre **un seul conducteur** (la phase ou le neutre) sans couper le circuit. Si on enserre phase + neutre, les courants s'annulent → la pince affiche ≈ 0 (c'est d'ailleurs le principe de la pince de fuite / du différentiel).

# 4. Mesurer une résistance et la continuité
- **Hors tension**, élément **isolé** du reste du circuit (sinon on mesure aussi les éléments en parallèle).
- **Continuité** : le multimètre bipe si la résistance est très faible → le conducteur n'est pas coupé.
- Résultat « OL » ou « 1 » à gauche = résistance infinie = circuit **ouvert** (fil coupé, fusible fondu, interrupteur ouvert).
- **Continuité du conducteur de protection (PE)** : avec un contrôleur sous un courant ≥ 200 mA ; valeur attendue très faible (on vise < 2 Ω, typiquement < 1 Ω).

# 5. Les appareils de contrôle réglementaires
|Appareil|Mesure|Conditions|
|VAT (vérificateur d'absence de tension)|présence/absence de tension|à tester avant ET après sur une source connue|
|Mégohmmètre (contrôleur d'isolement)|résistance d'isolement|**hors tension**, tension d'essai 500 V continu|
|Contrôleur de terre / telluromètre|résistance de la prise de terre|ou boucle de défaut|
|Contrôleur de différentiel|déclenchement du DDR|temps et courant de déclenchement|
|Contrôleur de continuité|continuité du PE et des liaisons|courant d'essai ≥ 200 mA|
|Contrôleur d'ordre de phases|sens de rotation L1-L2-L3|avant de raccorder un moteur|

# 6. La mesure d'isolement
- Elle vérifie que les isolants ne laissent pas fuir le courant entre conducteurs actifs et terre.
- Installation **hors tension**, récepteurs débranchés (lampes enlevées, appareils électroniques déconnectés), interrupteurs fermés.
- Tension d'essai **500 V continu** pour les circuits jusqu'à 500 V.
- Valeur minimale réglementaire : **0,5 MΩ** (500 kΩ). Une installation neuve donne en pratique bien plus (plusieurs dizaines ou centaines de MΩ). Pour la TBTS : essai 250 V, minimum 0,25 MΩ.
> Plus la résistance d'isolement est **grande**, meilleur est l'isolement. Une valeur faible = défaut d'isolement (humidité, câble abîmé, vis dans un câble…).

# 7. La catégorie de mesure (CAT)
Les appareils sont classés selon l'endroit où ils peuvent mesurer sans danger (surtensions) :
- **CAT II** : prises de courant, appareils branchés.
- **CAT III** : tableau de distribution, installation fixe du bâtiment.
- **CAT IV** : origine de l'installation (branchement, compteur, réseau extérieur).
> Toujours utiliser un appareil d'une catégorie **au moins égale** au point de mesure (ex. CAT III 600 V ou CAT IV 600 V pour un tableau).

# 8. Lire et exploiter une mesure
- Note la valeur **avec son unité**. Compare à la valeur attendue (calcul ou norme).
- Un écart = un défaut à chercher. Consigne tout sur la **fiche d'essais / le PV de mise en service**.
`,
  gloss: [
    ['Multimètre', 'Appareil qui mesure tension, intensité, résistance, continuité.'],
    ['Calibre', "Plage maximale de mesure choisie sur l'appareil."],
    ['Pince ampèremétrique', "Mesure le courant sans ouvrir le circuit, autour d'un seul conducteur."],
    ['VAT', "Vérificateur d'Absence de Tension, obligatoire pour la consignation."],
    ['Mégohmmètre', "Contrôleur d'isolement, essai sous 500 V continu, hors tension."],
    ['Continuité', "Vérification qu'un conducteur n'est pas coupé (bip)."],
    ['OL', '« Over Limit » : valeur hors calibre, résistance infinie.'],
    ['Catégorie CAT', "Classement de sécurité d'un appareil de mesure selon le lieu (II, III, IV)."],
    ["Résistance d'isolement", 'Doit être ≥ 0,5 MΩ sous 500 V pour un circuit 230/400 V.'],
    ['Telluromètre', 'Appareil qui mesure la résistance de la prise de terre.']
  ],
  ex: [
    q(
      'Pour mesurer une tension alternative, le multimètre se place sur :',
      ['V~ (AC)', 'V= (DC)', 'A', 'Ω'],
      ''
    ),
    q('Le cordon noir se branche toujours sur la borne :', ['COM', 'A', 'V/Ω', 'mA'], ''),
    q(
      'Le multimètre affiche « OL » en mesure de résistance. Cela signifie :',
      ['Résistance infinie, circuit ouvert', 'Résistance nulle', 'Court-circuit', 'Pile vide'],
      'OL = Over Limit : hors calibre.'
    ),
    q(
      'Avec une pince ampèremétrique, on enserre :',
      [
        'Un seul conducteur',
        'Le câble entier (phase + neutre)',
        'Le conducteur de terre uniquement',
        'Deux phases'
      ],
      "Avec phase + neutre, les courants s'annulent : lecture ≈ 0."
    ),
    q(
      "La mesure d'isolement d'un circuit 230 V se fait sous :",
      ['500 V continu', '230 V alternatif', '12 V continu', '1 000 V alternatif'],
      ''
    ),
    q(
      "La valeur minimale réglementaire d'isolement d'un circuit 230/400 V est :",
      ['0,5 MΩ', '0,5 Ω', '1 Ω', '100 Ω'],
      '500 kΩ minimum ; une installation neuve donne bien plus.'
    ),
    q(
      "Quel appareil vérifie l'absence de tension lors d'une consignation ?",
      ['Le VAT', 'Le multimètre', 'Le tournevis testeur', 'La pince ampèremétrique'],
      'Seul un VAT normalisé (NF EN 61243-3) est autorisé ; le tournevis testeur est interdit.'
    ),
    q(
      "Pour mesurer dans un tableau de distribution, l'appareil doit être au minimum :",
      ['CAT III', 'CAT I', 'CAT II', 'Sans catégorie'],
      ''
    ),
    q(
      "Une mesure d'isolement donne 0,2 MΩ sur un circuit prises. Que conclure ?",
      [
        "Défaut d'isolement à rechercher",
        'Installation parfaite',
        'Il faut mesurer sous tension',
        "C'est normal"
      ],
      "C'est sous le minimum de 0,5 MΩ."
    ),
    q(
      'La tension mesurée entre neutre et terre sur une prise est normalement :',
      ['Proche de 0 V', '230 V', '400 V', '325 V'],
      ''
    ),
    q(
      'La tolérance de la tension du réseau est de :',
      ['± 10 %', '± 1 %', '± 50 %', '+ 30 %'],
      '207 V à 253 V.'
    ),
    q(
      "Pour mesurer la résistance d'une lampe, il faut :",
      [
        "La mettre hors tension et l'isoler",
        'La laisser allumée',
        'Mettre le multimètre en A',
        'Mesurer phase-terre'
      ],
      ''
    ),
    q(
      'Quel appareil contrôle le sens de rotation des phases ?',
      ["Le contrôleur d'ordre des phases", 'Le mégohmmètre', 'Le luxmètre', 'Le VAT'],
      ''
    ),
    q(
      "Le test de continuité du conducteur de protection se fait avec un courant d'au moins :",
      ['200 mA', '1 mA', '30 mA', '10 A'],
      ''
    ),

    vf(
      'On peut mesurer une intensité en plaçant le multimètre en parallèle.',
      false,
      "Court-circuit ! L'ampèremètre se met en série."
    ),
    vf(
      "La mesure d'isolement se fait installation sous tension.",
      false,
      'Hors tension obligatoirement : le mégohmmètre injecte 500 V.'
    ),
    vf(
      'Un tournevis testeur peut remplacer un VAT pour consigner.',
      false,
      "Interdit : il n'est pas fiable."
    ),
    vf("Plus la résistance d'isolement est élevée, meilleur est l'isolement.", true, ''),
    vf(
      "Avant d'utiliser un VAT, on le teste sur une source de tension connue.",
      true,
      'Et on le reteste après la mesure.'
    ),
    vf(
      "Un multimètre CAT II convient pour mesurer à l'origine de l'installation (branchement).",
      false,
      'Il faut du CAT IV.'
    ),
    vf(
      "Si la pince entoure phase et neutre d'un même circuit sans défaut, elle affiche environ 0 A.",
      true,
      'Les deux courants sont égaux et opposés.'
    ),
    vf(
      "Pour mesurer l'isolement, on débranche les appareils électroniques.",
      true,
      'Les 500 V pourraient les détruire et fausser la mesure.'
    ),

    tr(
      "Pour mesurer une tension, le voltmètre se branche en [parallèle] ; pour un courant, l'ampèremètre se branche en [série].",
      ['triangle', 'étoile'],
      ''
    ),
    tr(
      "La mesure d'isolement se fait [hors] tension, avec un [mégohmmètre], sous [500] V continu.",
      ['sous', 'multimètre', '230'],
      ''
    ),
    tr(
      'Le cordon noir va sur la borne [COM]. Pour une tension, le rouge va sur la borne [V].',
      ['A', 'mA'],
      ''
    ),
    tr('Une valeur « OL » en ohmmètre indique un circuit [ouvert].', ['fermé', 'en court-circuit'], ''),
    tr(
      "Au tableau, l'appareil de mesure doit être au moins de catégorie [CAT III] ; au branchement, [CAT IV].",
      ['CAT I', 'CAT 0'],
      ''
    ),

    rel("Relie l'appareil à sa mesure", [
      ['VAT', 'Absence de tension'],
      ['Mégohmmètre', 'Isolement'],
      ['Telluromètre', 'Résistance de terre'],
      ['Pince ampèremétrique', 'Courant sans coupure'],
      ['Oscilloscope', 'Forme du signal'],
      ['Luxmètre', 'Éclairement']
    ]),
    rel('Relie la catégorie de mesure au lieu', [
      ['CAT II', 'Prise de courant'],
      ['CAT III', 'Tableau de distribution'],
      ['CAT IV', 'Branchement / compteur']
    ]),

    cw('Mots croisés : la mesure', [
      ['MULTIMETRE', 'Appareil à tout mesurer'],
      ['CALIBRE', 'Plage de mesure choisie'],
      ['PINCE', 'Mesure le courant sans couper'],
      ['ISOLEMENT', 'Se mesure sous 500 V continu'],
      ['CONTINUITE', 'Le bip le confirme'],
      ['MEGOHMMETRE', "Contrôleur d'isolement"],
      ['COM', 'Borne du cordon noir']
    ]),

    er("Le mégohmmètre s'utilise {sous tension|hors tension}.", ''),
    er(
      "Pour mesurer l'intensité avec une pince, on enserre {phase et neutre ensemble|un seul conducteur}.",
      ''
    ),
    er("Le minimum d'isolement pour un circuit 230 V est {0,5 Ω|0,5 MΩ}.", 'Méga-ohms !'),
    er("Pour vérifier l'absence de tension, on utilise {un tournevis testeur|un VAT}.", ''),
    er('En mesure de résistance, « OL » signifie que le circuit est {fermé|ouvert}.', ''),

    ord("Remets dans l'ordre l'utilisation d'un VAT", [
      "Vérifier l'état du VAT (aspect, cordons)",
      'Tester le VAT sur une source de tension connue',
      'Mesurer entre tous les conducteurs (et entre chaque conducteur et la terre)',
      'Retester le VAT sur la source connue',
      "Conclure à l'absence de tension"
    ]),
    ord("Remets dans l'ordre une mesure de tension au multimètre", [
      'Choisir la fonction V~',
      'Brancher le noir sur COM et le rouge sur V',
      'Choisir un calibre supérieur à la valeur attendue',
      "Poser les pointes en parallèle sur l'élément",
      'Lire et noter la valeur avec son unité'
    ]),
    tri('Hors tension ou sous tension ?', {
      'Hors tension': [
        "Mesure d'isolement",
        'Mesure de résistance',
        'Test de continuité',
        'Mesure de continuité du PE'
      ],
      'Sous tension': [
        'Mesure de tension',
        "Mesure d'intensité à la pince",
        'Test du différentiel au contrôleur',
        "Contrôle de l'ordre des phases"
      ]
    })
  ]
});

M({
  id: 'reseau',
  t: 'Production, transport, distribution',
  ic: 'pylon',
  col: '#455a64',
  ep: 'EP1',
  gens: [],
  cours: `
# 1. Produire l'électricité
Presque toutes les centrales font tourner un **alternateur** (énergie mécanique → électrique), sauf le **photovoltaïque** qui convertit directement la lumière en courant continu.
|Source|Principe|Renouvelable ?|
|Nucléaire|fission de l'uranium → vapeur → turbine|non (mais bas carbone)|
|Thermique (gaz, charbon, fioul)|combustion → vapeur → turbine|non, émet du CO₂|
|Hydraulique (barrage)|chute d'eau → turbine|oui, pilotable|
|Marémotrice|marées → turbine|oui|
|Éolien|vent → hélice → alternateur|oui, intermittent|
|Solaire photovoltaïque|lumière → cellules → courant continu|oui, intermittent|
|Biomasse|combustion de matière végétale|oui|
- En France, le **nucléaire** fournit la majorité de l'électricité. Le photovoltaïque produit du **continu** : un **onduleur** le transforme en alternatif 230 V.
- Un **groupe électrogène** (moteur thermique + alternateur) sert de secours ou sur chantier.

# 2. Les domaines de tension (décret / NF C 18-510)
|Domaine|Alternatif|Continu|
|TBT (très basse tension)|≤ 50 V|≤ 120 V|
|BT (basse tension)|50 V à 1 000 V|120 V à 1 500 V|
|HTA (haute tension A)|1 000 V à 50 000 V|1 500 V à 75 000 V|
|HTB (haute tension B)|> 50 000 V|> 75 000 V|
> L'électricien CAP travaille en **BT** et **TBT**. Le réseau domestique 230/400 V est de la BT.

# 3. Du site de production à la prise
- La centrale produit (ex. 20 000 V), un **transformateur élévateur** monte la tension à **400 000 V** (HTB) pour le **transport** (réseau RTE, pylônes) : moins de courant = moins de pertes.
- Des **postes sources** abaissent en **HTA** (souvent **20 000 V**) pour la **distribution** régionale (réseau Enedis).
- Un **poste de transformation HTA/BT** (le transformateur de quartier) abaisse en **230/400 V**.
- Le **branchement** amène la BT jusqu'au logement : coffret, **compteur Linky**, **AGCP** (disjoncteur de branchement), puis tableau.
- Le transformateur ne fonctionne qu'en **alternatif** (c'est une raison du choix de l'alternatif pour le réseau).

# 4. Le transformateur
Deux bobines (primaire et secondaire) sur un circuit magnétique en fer.
= U2 / U1 = N2 / N1   (rapport de transformation m)
- Plus de spires au secondaire → élévateur ; moins de spires → abaisseur.
- Ex : transformateur de sonnette 230 V / 12 V, transformateur de séparation pour la TBTS de salle de bain.
- Un transfo a un excellent rendement (95 à 99 %).

# 5. L'arrivée chez le client
- **Compteur Linky** : compteur communicant, mesure l'énergie (kWh), relevé à distance, index heures pleines / heures creuses, affiche la puissance appelée.
- **AGCP** (appareil général de commande et de protection) = **disjoncteur de branchement**. Réglé au calibre de l'abonnement, **différentiel 500 mA** (souvent **sélectif « S »**), il permet de couper toute l'installation. Il appartient au distributeur (plombé), mais l'usager doit pouvoir le manœuvrer.
|Puissance souscrite (mono)|Réglage AGCP|
|3 kVA|15 A|
|6 kVA|30 A|
|9 kVA|45 A|
|12 kVA|60 A|
- Au-delà, ou pour de gros moteurs, on passe en **triphasé**.
- Le **Consuel** délivre l'attestation de conformité nécessaire à la mise en service d'une installation neuve (ou entièrement rénovée avec mise hors tension par le distributeur).

# 6. Les schémas de liaison à la terre (SLT, « régimes de neutre »)
Deux lettres : la 1re = situation du **neutre** du transformateur, la 2e = situation des **masses** chez l'utilisateur.
- **TT** : neutre à la Terre, masses à la Terre (prise de terre de l'abonné). **C'est le régime des logements raccordés au réseau public en France.** Protection des personnes par **différentiel**.
- **TN** : neutre à la Terre, masses reliées au Neutre (TN-C : PEN commun ; TN-S : PE et N séparés). Usines avec transformateur privé. Un défaut = un court-circuit, coupé par disjoncteur ou fusible.
- **IT** : neutre Isolé (ou impédant), masses à la Terre. Continuité de service : le 1er défaut ne coupe pas, il est **signalé** par un **CPI** (contrôleur permanent d'isolement). Hôpitaux (blocs opératoires), industries sensibles.
> Moyen mnémotechnique : TT = **T**out à la **T**erre ; IT = **I**solé → on continue de travailler malgré un défaut.
`,
  gloss: [
    ['Alternateur', "Machine qui transforme l'énergie mécanique en énergie électrique alternative."],
    ['Onduleur', 'Convertit le courant continu (panneaux solaires, batterie) en alternatif.'],
    ['TBT', 'Très basse tension : ≤ 50 V alternatif, ≤ 120 V continu.'],
    ['BT', 'Basse tension : de 50 à 1 000 V alternatif.'],
    ['HTA', 'Haute tension A : de 1 kV à 50 kV (ex. 20 kV de distribution).'],
    ['HTB', 'Haute tension B : au-delà de 50 kV (ex. 400 kV de transport).'],
    ['Transformateur', "Change la valeur d'une tension alternative : U2/U1 = N2/N1."],
    ['Poste HTA/BT', 'Transformateur de quartier qui fournit le 230/400 V.'],
    ['Linky', "Compteur communicant qui mesure l'énergie en kWh."],
    ['AGCP', "Disjoncteur de branchement, différentiel 500 mA, réglé selon l'abonnement."],
    ['Consuel', "Organisme qui atteste la conformité d'une installation avant mise en service."],
    ['Régime TT', 'Neutre à la terre, masses à la terre : le régime des logements.'],
    ['Régime TN', "Masses reliées au neutre : un défaut d'isolement = court-circuit."],
    ['Régime IT', 'Neutre isolé : le 1er défaut est signalé par un CPI, pas coupé.'],
    ['RTE', 'Gestionnaire du réseau de transport (haute tension).'],
    ['Enedis', 'Gestionnaire principal du réseau de distribution (HTA et BT).']
  ],
  ex: [
    q(
      'Quelle énergie produit directement du courant continu ?',
      ['Le photovoltaïque', "L'éolien", 'Le nucléaire', "L'hydraulique"],
      "Les cellules PV donnent du continu ; l'onduleur le transforme en alternatif."
    ),
    q(
      'Le domaine BT en alternatif va de :',
      ['50 V à 1 000 V', '0 à 50 V', '1 000 à 50 000 V', '230 à 400 V seulement'],
      ''
    ),
    q("La TBT en alternatif, c'est :", ['≤ 50 V', '≤ 120 V', '≤ 230 V', '≤ 12 V'], '≤ 120 V en continu.'),
    q(
      'À quelle tension le réseau de transport national fonctionne-t-il ?',
      ['400 000 V', '20 000 V', '400 V', '230 V'],
      ''
    ),
    q(
      "Quel est le régime de neutre d'un logement alimenté par le réseau public ?",
      ['TT', 'TN-C', 'IT', 'TN-S'],
      ''
    ),
    q(
      "En régime IT, au premier défaut d'isolement :",
      [
        "L'installation continue de fonctionner, le défaut est signalé",
        'Tout disjoncte immédiatement',
        'Le neutre est coupé',
        "Le compteur s'arrête"
      ],
      'Le CPI signale le défaut ; il faut le chercher avant un 2e défaut.'
    ),
    q(
      "L'AGCP d'un abonnement 9 kVA monophasé est réglé à :",
      ['45 A', '30 A', '60 A', '15 A'],
      '9 000 / 230 ≈ 39 A → réglage 45 A (valeur normalisée).'
    ),
    q("La sensibilité différentielle de l'AGCP est généralement :", ['500 mA', '30 mA', '10 mA', '1 A'], ''),
    q(
      "Qui délivre l'attestation de conformité d'une installation neuve ?",
      ['Le Consuel', 'Enedis', 'La mairie', 'Le fabricant du tableau'],
      ''
    ),
    q(
      'Un transformateur 230 V / 12 V a 1 000 spires au primaire. Combien au secondaire ?',
      ['≈ 52 spires', '19 166 spires', '12 spires', '230 spires'],
      'N2 = 1 000 × 12/230 ≈ 52.'
    ),
    q(
      "Pourquoi utilise-t-on l'alternatif pour le réseau ?",
      [
        'On peut facilement changer sa tension avec des transformateurs',
        'Il est moins dangereux',
        'Il ne fait pas de pertes',
        'Il va plus vite'
      ],
      ''
    ),
    q(
      "Que signifie la première lettre d'un SLT ?",
      [
        'La situation du neutre du transformateur',
        'La situation des masses',
        'Le type de différentiel',
        'La tension'
      ],
      ''
    ),
    q('Quelle tension trouve-t-on en sortie de poste HTA/BT ?', ['230/400 V', '20 kV', '400 kV', '12 V'], ''),
    q(
      'Quelle source est intermittente ?',
      ["L'éolien", 'Le nucléaire', 'La centrale à gaz', 'Le barrage'],
      'Elle dépend du vent.'
    ),

    vf(
      'Le transformateur fonctionne aussi en courant continu.',
      false,
      'Il faut un flux magnétique variable : alternatif uniquement.'
    ),
    vf('En régime TT, la protection des personnes est assurée par les dispositifs différentiels.', true, ''),
    vf('Le réseau de distribution HTA fonctionne souvent en 20 000 V.', true, ''),
    vf(
      "L'AGCP peut être manœuvré par l'usager.",
      true,
      "Il doit rester accessible pour couper toute l'installation."
    ),
    vf(
      "Une centrale nucléaire produit l'électricité grâce à un alternateur.",
      true,
      'La chaleur fait de la vapeur qui entraîne une turbine et un alternateur.'
    ),
    vf(
      "En régime TN, un défaut d'isolement se transforme en court-circuit.",
      true,
      'Les masses sont reliées au neutre.'
    ),
    vf(
      'Le compteur Linky mesure la puissance souscrite en kWh.',
      false,
      "Il mesure l'énergie en kWh ; la puissance souscrite est en kVA."
    ),
    vf('Le 230 V domestique fait partie de la BT.', true, ''),

    tr(
      'Le schéma des logements est le régime [TT] : le neutre et les masses sont reliés à la [terre].',
      ['IT', 'TN', 'phase'],
      ''
    ),
    tr(
      'La production est élevée en [HTB] pour le transport, puis abaissée en [HTA] pour la distribution, puis en [BT] pour les clients.',
      ['TBT'],
      ''
    ),
    tr("Le disjoncteur de branchement s'appelle l'[AGCP] ; il est différentiel [500] mA.", ['30', 'DDR'], ''),
    tr(
      'Un [onduleur] transforme le continu des panneaux solaires en [alternatif].',
      ['redresseur', 'continu'],
      ''
    ),
    tr('Le rapport de transformation vaut U2/U1 = [N2]/[N1].', ['I1', 'I2'], ''),

    rel('Relie la source à son principe', [
      ['Nucléaire', "Fission de l'uranium"],
      ['Hydraulique', "Chute d'eau"],
      ['Éolien', 'Vent'],
      ['Photovoltaïque', 'Lumière du soleil'],
      ['Thermique', 'Combustion de gaz ou charbon']
    ]),
    rel('Relie le domaine à sa limite (alternatif)', [
      ['TBT', '≤ 50 V'],
      ['BT', '50 V à 1 kV'],
      ['HTA', '1 kV à 50 kV'],
      ['HTB', '> 50 kV']
    ]),
    rel('Relie le SLT à son usage', [
      ['TT', 'Logement sur réseau public'],
      ['TN', 'Usine avec son transformateur, défaut = court-circuit'],
      ['IT', 'Bloc opératoire, continuité de service']
    ]),

    cw('Mots croisés : le réseau', [
      ['ALTERNATEUR', "Il produit l'électricité dans les centrales"],
      ['TRANSFORMATEUR', 'Il élève ou abaisse la tension'],
      ['ONDULEUR', "Du continu vers l'alternatif"],
      ['LINKY', 'Compteur communicant'],
      ['CONSUEL', "Il délivre l'attestation de conformité"],
      ['EOLIEN', 'Énergie du vent'],
      ['ENEDIS', 'Distributeur principal'],
      ['PYLONE', 'Il porte les lignes aériennes']
    ]),

    er('Les logements en France sont en régime {IT|TT}.', ''),
    er("Le transport de l'électricité se fait en {basse|très haute} tension.", ''),
    er('Le photovoltaïque produit du courant {alternatif|continu}.', ''),
    er('En régime IT, le premier défaut est {coupé immédiatement|signalé par un CPI}.', ''),
    er('La TBT alternative est limitée à {120 V|50 V}.', "120 V, c'est pour le continu."),

    ord("Remets dans l'ordre le trajet de l'électricité", [
      'Centrale (alternateur)',
      'Transformateur élévateur',
      'Lignes de transport HTB (400 kV)',
      'Poste source HTB/HTA',
      'Réseau de distribution HTA (20 kV)',
      'Poste HTA/BT',
      'Branchement, compteur, AGCP',
      'Tableau du logement'
    ]),
    tri('Renouvelable ou non ?', {
      Renouvelable: ['Éolien', 'Solaire', 'Hydraulique', 'Biomasse', 'Marémotrice'],
      'Non renouvelable': ['Nucléaire (uranium)', 'Charbon', 'Gaz naturel', 'Fioul']
    })
  ]
});

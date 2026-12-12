/**
 * Modules : moteurs et communication
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'moteurs',
  t: 'Moteurs et commande',
  ic: 'motor',
  col: '#2e7d32',
  ep: 'EP1 · EP2 · EP3',
  gens: ['vitesse', 'thermique', 'aMcal', 'ac3'],
  wiring: ['auto', 'deuxpostes', 'sig', 'inv', 'dd3p', 'dd3c', 'inv3', 'etoile3', 'triangle3', 'volet'],
  dm: true,
  cours: `
# 1. Le moteur asynchrone triphasé
Le moteur le plus utilisé dans l'industrie et le bâtiment (pompes, ventilateurs, compresseurs, CTA…).
- **Stator** (partie fixe) : 3 enroulements alimentés par les 3 phases → **champ magnétique tournant**.
- **Rotor** (partie tournante) : souvent « **à cage d'écureuil** », entraîné par le champ tournant, un peu moins vite que lui (d'où « asynchrone »).
= ns = f / p   (ns en tours/seconde, f = 50 Hz, p = nombre de paires de pôles)   → × 60 pour des tr/min
|Paires de pôles p|Vitesse de synchronisme|Vitesse réelle typique|
|1|3 000 tr/min|≈ 2 850 tr/min|
|2|1 500 tr/min|≈ 1 450 tr/min|
|3|1 000 tr/min|≈ 960 tr/min|
- **Glissement** g = (ns – n) / ns, quelques %.
- **Inverser le sens de rotation** : permuter **deux phases** (n'importe lesquelles).
- Au démarrage direct, le courant vaut **5 à 8 fois** le courant nominal.
- Ronflement sans démarrer = souvent **une phase manquante** (fusible fondu) → couper vite.

# 2. La plaque signalétique
Elle indique : puissance **utile** (kW), tensions (230/400 V ou 400/690 V), courants correspondants, cos φ, vitesse (tr/min), fréquence, indice IP, classe d'isolation, service (S1 = continu).
> La plus petite tension de la plaque = tension que supporte un enroulement. 230/400 V sur réseau 400 V → **étoile** ; 400/690 V sur réseau 400 V → **triangle**.

# 3. Le départ moteur (circuit de puissance)
Les 3 fonctions : **sectionner**, **protéger**, **commander**.
|Fonction|Appareil|Repère|
|Isoler (sectionner) et protéger contre les courts-circuits|sectionneur porte-fusibles **aM**|Q1|
|Commander (mettre en marche / arrêter à distance)|**contacteur**|KM1|
|Protéger contre les **surcharges**|**relais thermique** réglé sur le courant nominal du moteur|F1|
- Variante : **disjoncteur-moteur** (magnétothermique) qui remplace sectionneur + fusibles + relais thermique.
- Le moteur est relié à la **terre** (PE) par sa boîte à bornes.

# 4. Le contacteur
Un interrupteur commandé par une **bobine** (électroaimant). Bobine alimentée (A1-A2) → les **contacts de puissance** (1-2, 3-4, 5-6) et les contacts **auxiliaires** changent d'état.
- Il permet de commander une forte puissance avec un petit courant de commande, à distance, et en toute sécurité (commande en 24 V possible).
- Contrairement au télérupteur, il **retombe** dès que la bobine n'est plus alimentée.

# 5. La commande marche-arrêt avec auto-maintien
Schéma développé du circuit de commande, de la phase vers le neutre :
- Protection de la commande (fusible / disjoncteur) → **F1 95-96** (NC du thermique) → **S1 Arrêt** (BP **NC**) → **S2 Marche** (BP **NO**) → bobine **KM1 A1-A2** → neutre.
- **Auto-maintien** : un contact **KM1 13-14** (NO) est câblé **en parallèle sur S2**. Quand on relâche Marche, la bobine reste alimentée par ce contact.
- Arrêt : appui sur S1 → la bobine n'est plus alimentée → KM1 retombe → le contact 13-14 s'ouvre → tout reste arrêté.
- Surcharge : le relais thermique ouvre 95-96 → arrêt.
- Signalisation : voyant H1 « marche » via un contact KM1 NO, voyant H2 « défaut » via F1 97-98.
> Les **arrêts** (NC) se câblent en **série** ; les **marches** (NO) se câblent en **parallèle**.
- **Arrêt d'urgence** : bouton « coup de poing » rouge sur fond jaune, contact NC, à accrochage, coupe immédiatement.

# 6. Démarrages et inversion
- **Démarrage direct** : simple, forte pointe de courant. Pour les petits moteurs.
- **Démarrage étoile-triangle** : on démarre en étoile (courant de démarrage ÷ 3) puis on passe en triangle. Uniquement pour un moteur qui fonctionne en **triangle** sur le réseau (plaque 400/690 V sur 400 V).
- **Démarreur progressif** et **variateur de fréquence** : démarrage en douceur ; le variateur règle aussi la **vitesse** et économise de l'énergie.
- **Inverseur de sens de marche** : 2 contacteurs (KM1 avant, KM2 arrière) qui permutent 2 phases. **Verrouillage électrique** (un contact NC de KM2 en série avec la bobine KM1 et inversement) + **verrouillage mécanique** : les deux ne doivent **jamais** être fermés ensemble (court-circuit entre phases !).

# 7. Moteurs monophasés et volets roulants
- Moteur monophasé : a besoin d'un **condensateur** pour démarrer (crée un déphasage).
- **Volet roulant** (moteur tubulaire) : 4 fils : **neutre** commun (bleu), **phase montée**, **phase descente**, **terre**. L'inverseur de commande (montée / arrêt / descente) ne doit jamais alimenter les 2 sens en même temps. Fins de course intégrées au moteur.

# 8. L'automate programmable (API)
- Il remplace la logique câblée : **entrées** (BP, capteurs, fins de course) → **programme** (langage à contacts « Ladder », Grafcet…) → **sorties** (bobines de contacteurs, voyants).
- Capteurs courants : fin de course mécanique, détecteur **inductif** (métal), **capacitif** (tout matériau), **photoélectrique**, thermostat, pressostat.
- En domotique : modules, relais, bus (KNX).
`,
  gloss: [
    ['Moteur asynchrone', 'Moteur à champ tournant, rotor à cage, le plus courant.'],
    ['Stator', 'Partie fixe du moteur, porte les enroulements.'],
    ['Rotor', 'Partie tournante du moteur.'],
    ['Vitesse de synchronisme', 'ns = f/p : 1 500 tr/min pour 2 paires de pôles.'],
    ['Glissement', 'Écart entre vitesse de synchronisme et vitesse réelle.'],
    ['Contacteur', 'Interrupteur commandé par une bobine, retombe sans alimentation.'],
    ['Relais thermique', 'Protège le moteur des surcharges ; contact 95-96.'],
    ['Sectionneur', 'Isole le circuit ; ne doit pas être manœuvré en charge.'],
    ['Auto-maintien', 'Contact du contacteur en parallèle sur le BP marche.'],
    ['Verrouillage', "Empêche 2 contacteurs incompatibles d'être fermés ensemble."],
    ['Étoile-triangle', 'Démarrage qui divise par 3 le courant de démarrage.'],
    ['Variateur de fréquence', "Règle la vitesse d'un moteur asynchrone."],
    ["Arrêt d'urgence", 'Bouton coup de poing NC à accrochage, rouge sur fond jaune.'],
    ['API', 'Automate programmable industriel : entrées, programme, sorties.'],
    ['Capteur inductif', 'Détecte les objets métalliques sans contact.']
  ],
  ex: [
    q(
      "Comment inverser le sens de rotation d'un moteur triphasé ?",
      ['Permuter deux phases', 'Inverser phase et neutre', 'Changer le fusible', 'Couper la terre'],
      ''
    ),
    q(
      "Quelle est la vitesse de synchronisme d'un moteur à 2 paires de pôles en 50 Hz ?",
      ['1 500 tr/min', '3 000 tr/min', '1 000 tr/min', '750 tr/min'],
      'ns = 50/2 = 25 tr/s × 60 = 1 500 tr/min.'
    ),
    q(
      'Quel appareil protège un moteur contre les surcharges ?',
      ['Le relais thermique', 'Le fusible aM', 'Le contacteur', 'Le bouton arrêt'],
      ''
    ),
    q(
      'Quel appareil permet de commander un moteur à distance ?',
      ['Le contacteur', 'Le sectionneur', 'Le relais thermique', 'Le fusible'],
      ''
    ),
    q(
      "Dans la commande marche-arrêt, le contact d'auto-maintien est placé :",
      [
        'En parallèle sur le bouton marche',
        'En série avec le bouton arrêt',
        'En parallèle sur la bobine',
        'Sur la terre'
      ],
      ''
    ),
    q(
      'Le bouton arrêt est un contact :',
      ['NC, câblé en série', 'NO, câblé en parallèle', 'NO, en série', 'NC, en parallèle'],
      ''
    ),
    q(
      "Le courant de démarrage direct d'un moteur vaut environ :",
      ['5 à 8 fois In', 'In', '0,5 In', '100 fois In'],
      ''
    ),
    q('Le démarrage étoile-triangle divise le courant de démarrage par :', ['3', '2', '√3', '10'], ''),
    q(
      'Un moteur triphasé ronfle et ne démarre pas. Cause probable ?',
      ['Il manque une phase', 'Le neutre est coupé', 'Le différentiel est type A', 'Le câble est trop gros'],
      'Couper immédiatement : il va chauffer.'
    ),
    q(
      "Quel appareil règle la vitesse d'un moteur asynchrone ?",
      ['Le variateur de fréquence', 'Le relais thermique', 'Le sectionneur', 'Le contacteur'],
      ''
    ),
    q(
      "Que se passe-t-il si les deux contacteurs d'un inverseur se ferment ensemble ?",
      ['Court-circuit entre phases', 'Le moteur tourne plus vite', 'Rien', "Le moteur s'arrête doucement"],
      "D'où les verrouillages électrique et mécanique."
    ),
    q(
      'Le relais thermique se règle sur :',
      ['Le courant nominal du moteur (plaque)', 'Le calibre du fusible', 'La tension', '10 fois In'],
      ''
    ),
    q(
      'Combien de fils pour un moteur de volet roulant ?',
      ['4 (neutre, montée, descente, terre)', '2', '3 phases + neutre', '6'],
      ''
    ),
    q(
      'Un moteur monophasé a besoin pour démarrer :',
      ["D'un condensateur", "D'un fusible aM", "D'un transformateur", "D'une LED"],
      ''
    ),
    q(
      'Quel capteur détecte un objet métallique sans contact ?',
      ['Inductif', 'Fin de course mécanique', 'Thermostat', 'Pressostat'],
      ''
    ),
    q(
      'Que signifie « S1 » sur une plaque moteur ?',
      ['Service continu', '1 seule phase', 'Sécurité niveau 1', '1 paire de pôles'],
      ''
    ),

    vf(
      "Un contacteur reste fermé quand on coupe l'alimentation de sa bobine.",
      false,
      "Il retombe. C'est le télérupteur qui garde sa position."
    ),
    vf("Les boutons d'arrêt se câblent en série, les boutons de marche en parallèle.", true, ''),
    vf(
      'Un fusible aM suffit à protéger un moteur.',
      false,
      'Il faut aussi un relais thermique contre les surcharges.'
    ),
    vf(
      'Le démarrage étoile-triangle convient à un moteur 230/400 V sur réseau 230/400 V.',
      false,
      'Ce moteur fonctionne en étoile : on ne peut pas passer en triangle (enroulement sous 400 V).'
    ),
    vf("La plaque d'un moteur indique la puissance mécanique utile.", true, ''),
    vf(
      'Le sectionneur peut être manœuvré en charge.',
      false,
      "On l'ouvre à vide (après avoir arrêté le moteur) ; sinon arc dangereux."
    ),
    vf("Le bouton d'arrêt d'urgence est rouge sur fond jaune.", true, ''),
    vf(
      'Le contact 95-96 du relais thermique est placé en série dans le circuit de commande.',
      true,
      'Il coupe la bobine en cas de surcharge.'
    ),
    vf(
      "Un variateur de fréquence peut permettre des économies d'énergie.",
      true,
      'Sur pompes et ventilateurs notamment.'
    ),

    tr(
      'Un départ moteur assure 3 fonctions : [sectionner], [protéger] et [commander].',
      ['éclairer', 'mesurer'],
      ''
    ),
    tr(
      "Le contact d'[auto-maintien] KM1 [13-14] est câblé en parallèle sur le bouton marche.",
      ['verrouillage', '21-22'],
      ''
    ),
    tr('Pour inverser le sens de rotation, on permute [deux] phases.', ['trois', 'la terre et'], ''),
    tr('La vitesse de synchronisme vaut ns = [f] / [p].', ['U', 'I'], ''),
    tr(
      'Le relais thermique protège contre les [surcharges] ; les fusibles aM protègent contre les [courts-circuits].',
      ['fuites', 'foudre'],
      ''
    ),

    rel("Relie l'appareil à sa fonction dans un départ moteur", [
      ['Sectionneur porte-fusibles aM', 'Isoler et protéger des courts-circuits'],
      ['Contacteur', 'Commander à distance'],
      ['Relais thermique', 'Protéger des surcharges'],
      ['Variateur de fréquence', 'Régler la vitesse'],
      ["Bouton arrêt d'urgence", 'Couper immédiatement']
    ]),
    rel('Relie le nombre de paires de pôles à la vitesse de synchronisme (50 Hz)', [
      ['p = 1', '3 000 tr/min'],
      ['p = 2', '1 500 tr/min'],
      ['p = 3', '1 000 tr/min'],
      ['p = 4', '750 tr/min']
    ]),
    rel("Relie le capteur à ce qu'il détecte", [
      ['Inductif', 'Objets métalliques'],
      ['Capacitif', 'Tous matériaux, liquides'],
      ['Photoélectrique', "Coupure d'un faisceau lumineux"],
      ['Thermostat', 'Température'],
      ['Pressostat', 'Pression']
    ]),

    cw('Mots croisés : moteurs', [
      ['CONTACTEUR', 'Commande un moteur à distance'],
      ['STATOR', 'Partie fixe du moteur'],
      ['ROTOR', 'Partie tournante'],
      ['THERMIQUE', 'Relais contre les surcharges'],
      ['GLISSEMENT', 'Écart de vitesse du moteur asynchrone'],
      ['VARIATEUR', 'Il règle la vitesse'],
      ['AUTOMATE', 'Il remplace la logique câblée'],
      ['SECTIONNEUR', 'Il isole le circuit'],
      ['VERROUILLAGE', 'Interdit deux contacteurs ensemble']
    ]),

    er("Pour inverser le sens d'un moteur triphasé, on permute {les trois phases|deux phases}.", ''),
    er('Le bouton marche est un contact {NC|NO}.', ''),
    er("Le contact d'auto-maintien est câblé en {série|parallèle} avec le bouton marche.", ''),
    er('Le relais thermique protège contre les {courts-circuits|surcharges}.', ''),
    er('Un moteur 4 pôles (p = 2) en 50 Hz tourne à environ {3 000|1 450} tr/min.', ''),
    er("Le contacteur {garde sa position|retombe} quand la bobine n'est plus alimentée.", ''),

    ord("Remets dans l'ordre le circuit de commande (de la phase au neutre)", [
      'Protection du circuit de commande',
      'Contact 95-96 du relais thermique',
      'Bouton arrêt S1 (NC)',
      'Bouton marche S2 (NO) avec KM1 13-14 en parallèle',
      'Bobine KM1 (A1-A2)',
      'Neutre'
    ]),
    ord("Remets dans l'ordre le fonctionnement marche-arrêt", [
      'Appui sur Marche : la bobine KM1 est alimentée',
      'KM1 ferme ses contacts : le moteur tourne',
      'Le contact 13-14 se ferme (auto-maintien)',
      'On relâche Marche : le moteur continue de tourner',
      "Appui sur Arrêt : la bobine n'est plus alimentée",
      "KM1 retombe : le moteur s'arrête"
    ]),
    tri('Circuit de puissance ou de commande ?', {
      Puissance: [
        'Contacts 1-2 / 3-4 / 5-6 du contacteur',
        'Fusibles aM',
        'Bornes U, V, W du moteur',
        'Bilames du relais thermique'
      ],
      Commande: [
        'Bobine A1-A2',
        'Bouton marche',
        'Bouton arrêt',
        'Contact 95-96',
        'Contact 13-14',
        'Voyant de marche'
      ]
    })
  ]
});

M({
  id: 'comm',
  t: 'Communication et courants faibles',
  ic: 'wifi',
  col: '#0277bd',
  ep: 'EP1 · EP2',
  gens: [],
  cours: `
# 1. Les courants faibles
Ils transportent des **signaux** (informations) et non de la puissance : téléphone, internet, télévision, interphone, alarme, détection incendie, domotique, contrôle d'accès, sonorisation.
- Souvent en **TBT** (12 V, 24 V, 48 V…).
- On sépare les courants faibles des courants forts (conduits, compartiments de goulotte ou boîtes séparés) pour éviter les **perturbations** et pour la sécurité.

# 2. Le réseau de communication du logement (VDI)
VDI = **Voix, Données, Images**.
- Le **coffret de communication**, dans l'ETEL, reçoit les arrivées (opérateur cuivre, **fibre optique**, antenne TV, satellite) et les distribue vers les pièces.
- Il contient : le **DTI** (dispositif de terminaison intérieur, cuivre) ou la **PTO / DTIo** (prise terminale optique, fibre), un **tableau de brassage** (panneau de connexion), la **box** de l'opérateur, un **switch**, un **répartiteur TV**, une alimentation 230 V protégée (circuit dédié).
- Câblage **en étoile** : un câble par prise, depuis le coffret.
- **Grades** de câblage : **grade 1** (téléphone + données), **grade 2 TV** (+ télévision sur le même câble, débits plus élevés), **grade 3 TV** (très hauts débits, multimédia).
- Chaque prise RJ45 est **repérée** ; le câblage est **testé** (testeur de câble) et un rapport est remis.

# 3. La prise RJ45 et le câble à paires torsadées
- Le **RJ45** a **8 contacts** pour **4 paires torsadées**.
- Deux codes de câblage normalisés : **T568A** et **T568B**. Peu importe lequel, mais le **même aux deux extrémités** (sinon câble croisé).
- Paires : bleu, orange, vert, marron (chaque fil coloré avec son fil blanc-couleur). La torsade limite les perturbations : **ne pas détorsader** plus que nécessaire (≈ 13 mm max).
- Catégories : Cat 5e (1 Gbit/s), **Cat 6** (1 Gbit/s sur 100 m, 10 Gbit/s sur ≈ 55 m), Cat 6a (10 Gbit/s sur 100 m). Longueur maxi d'un lien Ethernet : **100 m**.
- **UTP** = non blindé ; **FTP** = écranté (feuille) ; **S/FTP** = blindé (tresse + écran) pour milieux perturbés.

# 4. La fibre optique
- La lumière transporte l'information dans un fil de verre : **très hauts débits**, **grandes distances**, **insensible aux perturbations électromagnétiques**.
- **Monomode** (longues distances, opérateurs) et **multimode** (courtes distances, bâtiments).
- Fragile : respecter le **rayon de courbure**, ne pas écraser. Ne jamais regarder l'extrémité d'une fibre active (laser).

# 5. La télévision
- **Câble coaxial** 75 Ω (âme centrale, isolant, tresse, gaine), connecteurs F à visser.
- Antenne **râteau** (TNT hertzienne) ; **parabole** + tête **LNB** (satellite). Répartiteur pour plusieurs prises, amplificateur si besoin.

# 6. Les autres systèmes
- **Sonnette** : transformateur 230 V / 8-12 V + bouton poussoir + carillon.
- **Interphone / visiophone** : platine de rue (bouton, micro, caméra), combiné intérieur, **gâche électrique** ou ventouse pour ouvrir la porte.
- **Alarme intrusion** : **centrale** (avec batterie de secours), **détecteurs** infrarouges et d'ouverture, **sirène**, clavier ou badge, transmetteur.
- **DAAF** (détecteur autonome avertisseur de fumée) : **obligatoire** dans tous les logements (au moins un, de préférence dans le dégagement des chambres, fixé au plafond).
- **Domotique** : automatiser éclairage, volets, chauffage… Filaire (bus **KNX**) ou radio (Zigbee, Z-Wave, Wi-Fi…). Avantages : confort, sécurité, **économies d'énergie**.
- **Bus de terrain** dans le tertiaire : RS-485 / Modbus, KNX, DALI pour l'éclairage.
`,
  gloss: [
    ['VDI', 'Voix, Données, Images : le réseau de communication.'],
    ['Coffret de communication', 'Centralise les arrivées et distribue les RJ45 et la TV.'],
    ['RJ45', 'Connecteur à 8 contacts pour 4 paires torsadées.'],
    ['Paire torsadée', "2 fils enroulés l'un sur l'autre pour réduire les perturbations."],
    ['T568A / T568B', 'Deux codes de câblage RJ45 ; le même aux deux bouts.'],
    ['Cat 6', 'Catégorie de câble : 1 Gbit/s sur 100 m.'],
    ['Fibre optique', 'Fil de verre transportant la lumière : haut débit, insensible aux parasites.'],
    ['PTO', "Prise terminale optique, point d'arrivée de la fibre."],
    ['Câble coaxial', 'Câble TV 75 Ω : âme, isolant, tresse, gaine.'],
    ['Grade 2 TV', 'Grade de câblage incluant la distribution de la TV.'],
    ['DAAF', 'Détecteur de fumée obligatoire dans les logements.'],
    ['KNX', 'Bus filaire standard pour la domotique et le bâtiment.'],
    ['Gâche électrique', "Organe qui déverrouille la porte depuis l'interphone."],
    ['Switch', 'Commutateur réseau qui relie plusieurs équipements.']
  ],
  ex: [
    q('Combien de contacts dans une prise RJ45 ?', ['8', '4', '2', '6'], '8 contacts = 4 paires.'),
    q(
      "Quelle est la longueur maximale d'un lien Ethernet en paires torsadées ?",
      ['100 m', '10 m', '500 m', '1 km'],
      ''
    ),
    q(
      "Où se trouve le coffret de communication d'un logement neuf ?",
      ["Dans l'ETEL (avec le tableau)", 'Dans la salle de bain', "À l'extérieur", 'Au grenier'],
      ''
    ),
    q(
      'Que signifie VDI ?',
      [
        'Voix, Données, Images',
        'Vidéo Digitale Interne',
        'Ventilation Double Isolation',
        'Variateur De Intensité'
      ],
      ''
    ),
    q(
      'Quel support est insensible aux perturbations électromagnétiques ?',
      ['La fibre optique', 'Le câble UTP', 'Le coaxial', 'Le fil de sonnette'],
      ''
    ),
    q('Le câble TV coaxial a une impédance de :', ['75 Ω', '50 Ω', '100 Ω', '230 Ω'], ''),
    q(
      'Quel détecteur est obligatoire dans tous les logements ?',
      [
        'Le DAAF (détecteur de fumée)',
        'Le détecteur de mouvement',
        'Le détecteur de CO',
        "Le détecteur d'inondation"
      ],
      ''
    ),
    q(
      "En câblage RJ45, la règle d'or est :",
      [
        'Le même code (A ou B) aux deux extrémités',
        "A d'un côté, B de l'autre",
        "N'importe quel ordre",
        'Uniquement 4 fils'
      ],
      ''
    ),
    q(
      "Quelle topologie pour le câblage VDI d'un logement ?",
      ['En étoile depuis le coffret', 'En série de prise en prise', 'En anneau', 'En bus'],
      ''
    ),
    q(
      'Quel câble utiliser en milieu très perturbé ?',
      ['S/FTP (blindé)', 'UTP', 'Fil de sonnette', 'H07V-U'],
      ''
    ),
    q('Quel bus filaire est standard en domotique ?', ['KNX', 'USB', 'HDMI', 'RJ11'], ''),
    q(
      'Quelle tension alimente habituellement une sonnette ?',
      ['8 à 12 V via un transformateur', '230 V direct', '400 V', '48 V continu'],
      ''
    ),
    q(
      "Que contient une centrale d'alarme pour fonctionner en cas de coupure ?",
      ['Une batterie de secours', 'Un fusible aM', 'Un variateur', 'Un parafoudre type 1'],
      ''
    ),
    q(
      'Pour recevoir la TV par satellite, il faut :',
      ['Une parabole et une tête LNB', 'Une antenne râteau seule', 'Un câble RJ45 seul', 'Un DAAF'],
      ''
    ),

    vf(
      'Les courants faibles peuvent partager le même conduit que les courants forts sans précaution.',
      false,
      'Il faut les séparer (perturbations, sécurité).'
    ),
    vf(
      'Une prise RJ45 permet de brancher téléphone, internet et parfois la TV.',
      true,
      'Selon le grade de câblage.'
    ),
    vf(
      'Il faut détorsader les paires sur plusieurs centimètres pour faciliter le raccordement.',
      false,
      'Le moins possible : la torsade protège des perturbations.'
    ),
    vf('La fibre optique supporte de grandes distances et de très hauts débits.', true, ''),
    vf(
      "On peut regarder l'extrémité d'une fibre active pour vérifier qu'elle fonctionne.",
      false,
      'Danger pour les yeux (laser invisible).'
    ),
    vf('Le DAAF se fixe de préférence au plafond.', true, 'La fumée monte.'),
    vf("La domotique peut aider à faire des économies d'énergie.", true, ''),
    vf('Un câble Cat 6 permet 1 Gbit/s sur 100 m.', true, ''),

    tr('La prise [RJ45] a 8 contacts pour 4 [paires] torsadées.', ['RJ11', 'fibres'], ''),
    tr(
      'Le câblage du logement se fait en [étoile] depuis le [coffret] de communication.',
      ['série', 'tableau'],
      ''
    ),
    tr('La TV passe par un câble [coaxial] de [75] Ω.', ['RJ45', '50'], ''),
    tr(
      'Le [DAAF] est un détecteur de fumée obligatoire, fixé de préférence au [plafond].',
      ['mur bas', 'KNX'],
      ''
    ),
    tr('Les deux codes de câblage RJ45 sont [T568A] et [T568B].', ['Cat6', 'RJ11'], ''),

    rel("Relie l'équipement à son système", [
      ['Gâche électrique', 'Interphone'],
      ['Tête LNB', 'TV satellite'],
      ['Centrale + sirène', 'Alarme intrusion'],
      ['PTO', 'Fibre optique'],
      ['Carillon', 'Sonnette'],
      ['Bus KNX', 'Domotique']
    ]),
    rel('Relie le câble à sa caractéristique', [
      ['UTP', 'Paires torsadées non blindées'],
      ['S/FTP', 'Blindé, milieux perturbés'],
      ['Coaxial', 'TV, 75 Ω'],
      ['Fibre monomode', 'Très longues distances']
    ]),

    cw('Mots croisés : communication', [
      ['FIBRE', 'Transporte la lumière'],
      ['COAXIAL', 'Câble de télévision'],
      ['TORSADE', 'Elle protège les paires des parasites'],
      ['SWITCH', 'Relie plusieurs ordinateurs'],
      ['DOMOTIQUE', 'Automatisation de la maison'],
      ['INTERPHONE', 'Il communique avec la porte'],
      ['PARABOLE', 'Antenne satellite'],
      ['ALARME', "Elle protège contre l'intrusion"]
    ]),

    er("La longueur maximale d'un lien Ethernet est de {300 m|100 m}.", ''),
    er('La prise RJ45 a {4|8} contacts.', ''),
    er('Le câble TV a une impédance de {50 Ω|75 Ω}.', ''),
    er('Les courants faibles se câblent {dans le même conduit que|séparément de} les courants forts.', ''),
    er("Le câblage VDI d'un logement se fait en {série|étoile}.", ''),

    ord("Remets dans l'ordre la pose d'une prise RJ45", [
      'Tirer le câble depuis le coffret',
      'Dénuder la gaine sur la bonne longueur',
      'Placer les fils selon le code choisi (A ou B), sans trop détorsader',
      'Insérer et connecter (outil ou capot)',
      'Repérer la prise et le port du panneau',
      'Tester avec le testeur de câble'
    ]),
    tri('Courant fort ou courant faible ?', {
      'Courant fort': ['Prise 2P+T', 'Plaque de cuisson', 'Éclairage 230 V', 'Chauffe-eau'],
      'Courant faible': ['Prise RJ45', 'Interphone', 'Alarme', 'Prise TV', 'Détecteur de fumée (DAAF)']
    })
  ]
});

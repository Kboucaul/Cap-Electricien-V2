/**
 * Bac à sable — catalogue du matériel, règles de la norme et géométrie
 *
 * Tout ce que l'on peut poser sur le plan de travail libre : appareils du moteur de simulation
 * (22_cablage.js), appareils branchables sur une prise, sections de câble et règles réelles
 * (NF C 15-100) utilisées par l'analyse du montage.
 */

// ---------- matériel disponible ----------
// ty : type du moteur · n : nom dans la palette · lab : nom donné à l'appareil posé · p : réglages
// d : description affichée dans la palette et dans la fiche de l'appareil
const BAC_CAT = [
  {
    g: 'Alimentation et protection',
    items: [
      {
        ty: 'src',
        n: 'Arrivée 230 V + disjoncteur',
        lab: 'Disjoncteur',
        p: { In: 16, idg: 'ID1' },
        d: "La source : le réseau 230 V derrière un interrupteur différentiel 30 mA et un disjoncteur divisionnaire (thermique + magnétique). Bornes L, N et PE (la barrette de terre). Touche-le pour l'enclencher ou le réarmer."
      },
      {
        ty: 'src',
        n: 'Disjoncteur de branchement (AGCP)',
        lab: 'AGCP',
        p: { In: 45, idg: 'AGCP', idS: 0.5, kind: 'agcp' },
        d: "Le disjoncteur d'abonné, en tête de l'installation : différentiel 500 mA et calibre réglé selon l'abonnement. Derrière lui, on place les interrupteurs différentiels 30 mA puis les disjoncteurs divisionnaires."
      },
      {
        ty: 'id2',
        n: 'Interrupteur différentiel 30 mA',
        lab: 'ID 30 mA',
        p: { IdS: 0.03, In: 40, type: 'AC' },
        d: "Il compare le courant qui part par la phase (1-2) et celui qui revient par le neutre (3-4). Au-delà de 30 mA d'écart, il coupe. Il ne protège pas contre les surcharges : les disjoncteurs divisionnaires en aval s'en chargent."
      },
      {
        ty: 'src3',
        n: 'Arrivée triphasée 400 V',
        lab: 'Arrivée tri',
        p: { In: 16, idg: 'ID1' },
        d: 'Réseau triphasé 230/400 V : trois phases L1 L2 L3 décalées de 120°, le neutre et la terre. 400 V entre deux phases, 230 V entre une phase et le neutre.'
      },
      {
        ty: 'dj',
        n: 'Disjoncteur bipolaire',
        lab: 'Disjoncteur bipolaire',
        p: { In: 16 },
        d: 'Disjoncteur divisionnaire phase + neutre : 1-2 sur la phase, 3-4 sur le neutre. Il coupe sur surcharge (thermique) ou sur court-circuit (magnétique).'
      },
      {
        ty: 'qf3',
        n: 'Sectionneur porte-fusibles',
        lab: 'Sectionneur fusibles',
        p: { In: 6 },
        d: 'Trois fusibles aM (accompagnement moteur) : ils laissent passer la pointe de démarrage et fondent sur un court-circuit. Un fusible fondu se remplace.'
      },
      {
        ty: 'trf',
        n: 'Transformateur de sécurité 230/12 V',
        lab: 'Transfo 12 V',
        p: { U2: 12, S: 60 },
        d: "Transformateur TBTS : le secondaire S1-S2 n'a aucun lien avec le réseau ni avec la terre. 12 V : on peut toucher un conducteur sans danger. Une protection thermique coupe en cas de surcharge ou de court-circuit."
      },
      {
        ty: 'trf',
        n: 'Transformateur de sonnerie 230/8 V',
        lab: 'Transfo sonnerie',
        p: { U2: 8, S: 8 },
        d: 'Petit transformateur modulaire pour carillon : 8 V au secondaire, quelques voltampères.'
      },
      {
        ty: 'pile',
        n: 'Pile 1,5 V (AA)',
        lab: 'Pile 1,5 V',
        p: { E: 1.5, r: 0.2 },
        d: 'Source de tension continue : + et −. Sa résistance interne limite le courant de court-circuit. Une pile ne se raccorde jamais au réseau.'
      },
      {
        ty: 'pile',
        n: 'Pile 4,5 V',
        lab: 'Pile 4,5 V',
        p: { E: 4.5, r: 0.6 },
        d: 'Pile plate 4,5 V (trois éléments de 1,5 V en série).'
      },
      {
        ty: 'pile',
        n: 'Pile 9 V',
        lab: 'Pile 9 V',
        p: { E: 9, r: 1.5 },
        d: 'Pile 9 V (six éléments en série).'
      },
      {
        ty: 'pile',
        n: 'Batterie 12 V',
        lab: 'Batterie 12 V',
        p: { E: 12, r: 0.02 },
        d: 'Batterie au plomb : résistance interne très faible, donc un court-circuit fait passer des centaines d’ampères.'
      },
      {
        ty: 'bar6',
        n: 'Barrette de terre',
        lab: 'Barrette de terre',
        p: { kind: 'pe' },
        d: 'Six bornes reliées entre elles : on y ramène tous les conducteurs de protection (vert-jaune).'
      },
      {
        ty: 'bar6',
        n: 'Bornier de répartition',
        lab: 'Bornier',
        p: { kind: 'rep' },
        d: 'Six bornes reliées entre elles, pour répartir une phase ou un neutre vers plusieurs départs.'
      }
    ]
  },
  {
    g: 'Connexion',
    items: [
      {
        ty: 'wago2',
        n: 'Borne Wago 2 entrées',
        lab: 'Wago 2',
        d: 'Borne à levier : on dénude (11 mm sur une Wago 221), on lève le levier, on enfonce le fil, on rabat. Un seul conducteur par entrée, de 0,2 à 4 mm².'
      },
      {
        ty: 'wago3',
        n: 'Borne Wago 3 entrées',
        lab: 'Wago 3',
        d: 'Trois entrées reliées entre elles : idéale pour une dérivation dans une boîte.'
      },
      { ty: 'wago', n: 'Borne Wago 4 entrées', lab: 'Wago 4', d: 'Quatre entrées reliées entre elles.' },
      { ty: 'wago5', n: 'Borne Wago 5 entrées', lab: 'Wago 5', d: 'Cinq entrées reliées entre elles.' }
    ]
  },
  {
    g: 'Commande',
    items: [
      {
        ty: 'sw',
        n: 'Interrupteur simple',
        lab: 'Interrupteur',
        d: 'Un contact entre L et 1. Il doit toujours couper la phase : la borne L reçoit la phase, la borne 1 part vers la lampe (le retour, en orange).'
      },
      {
        ty: 'sw2',
        n: 'Double allumage',
        lab: 'Double allumage',
        d: 'Deux interrupteurs dans un même boîtier : un commun L, deux sorties 1 et 2. Touche la moitié gauche ou droite.'
      },
      {
        ty: 'vv',
        n: 'Va-et-vient',
        lab: 'Va-et-vient',
        d: 'Un inverseur : le commun C est relié soit à 1, soit à 2. Deux va-et-vient reliés par deux navettes commandent une lampe de deux endroits.'
      },
      {
        ty: 'perm',
        n: 'Permutateur',
        lab: 'Permutateur',
        d: 'Il croise ou décroise les deux navettes (1-3 / 2-4 ou 1-4 / 2-3) : placé entre deux va-et-vient, il ajoute un point de commande.'
      },
      {
        ty: 'bp',
        n: 'Bouton poussoir NO',
        lab: 'Poussoir',
        d: 'Contact à fermeture : fermé seulement tant que tu appuies. Maintiens-le appuyé.'
      },
      {
        ty: 'bpnc',
        n: 'Bouton poussoir NF',
        lab: 'Poussoir NF',
        d: "Contact à ouverture : fermé au repos, il s'ouvre quand tu appuies (bouton d'arrêt)."
      },
      {
        ty: 'tl',
        n: 'Télérupteur',
        lab: 'Télérupteur',
        d: "Chaque impulsion sur la bobine A1-A2 fait changer d'état le contact 1-2. Les poussoirs sont câblés en parallèle sur la bobine."
      },
      {
        ty: 'minu',
        n: 'Minuterie',
        lab: 'Minuterie',
        p: { T: 30 },
        d: "Une impulsion sur l'entrée BP ferme le contact L-S pendant la durée réglée, puis il s'ouvre tout seul."
      },
      {
        ty: 'det',
        n: 'Détecteur de présence',
        lab: 'Détecteur',
        p: { T: 30 },
        d: 'Alimenté en L et N, il ferme sa sortie S quand il détecte un mouvement, pendant la temporisation. Touche-le pour passer devant.'
      },
      {
        ty: 'km',
        n: 'Contacteur',
        lab: 'Contacteur',
        d: 'Quand la bobine A1-A2 est alimentée, ses contacts se ferment : 13-14 (contact auxiliaire NO) et 1-2 (pôle de puissance).'
      },
      {
        ty: 'kmi',
        n: 'Relais NO + NF',
        lab: 'Relais',
        d: 'Bobine A1-A2, un contact à fermeture 13-14 et un contact à ouverture 21-22.'
      },
      {
        ty: 'cjn',
        n: 'Contacteur jour/nuit',
        lab: 'Contacteur J/N',
        d: 'Contacteur de chauffe-eau à 3 positions : 0 arrêt, AUTO (la bobine commandée par le contact heures creuses ferme 1-2), I marche forcée.'
      },
      {
        ty: 'linky',
        n: 'Contact heures creuses',
        lab: 'Contact HC compteur',
        d: 'Contact sec du compteur : fermé pendant les heures creuses. Touche-le pour passer en heures creuses ou pleines.'
      },
      {
        ty: 'inv',
        n: 'Inverseur de volet',
        lab: 'Inverseur volet',
        d: 'Trois positions : montée (L vers ▲), arrêt, descente (L vers ▼). Jamais les deux sens à la fois.'
      },
      {
        ty: 'com3',
        n: 'Commutateur 2 vitesses',
        lab: 'Commutateur',
        d: 'Trois positions : 0 arrêt, 1 (L vers 1), 2 (L vers 2). Pour une VMC à deux vitesses.'
      },
      {
        ty: 'prog',
        n: 'Programmateur fil pilote',
        lab: 'Programmateur',
        d: "Il envoie un ordre aux radiateurs par le fil pilote (borne FP). Ici : Confort (aucun signal), Éco (230 V pleine alternance), Hors-gel et Arrêt (demi-alternances). Touche-le pour changer d'ordre."
      },
      {
        ty: 'rt',
        n: 'Contacts de relais thermique',
        lab: 'Contacts thermique',
        d: '95-96 fermé au repos, 97-98 ouvert au repos. Touche-le pour simuler un déclenchement (bouton test) puis réarmer.'
      }
    ]
  },
  {
    g: 'Récepteurs',
    items: [
      {
        ty: 'lamp',
        n: 'Point lumineux 60 W',
        lab: 'Lampe',
        d: 'Une lampe de 60 W sous 230 V (environ 0,26 A). Classe I : sa douille métallique se raccorde à la terre. Au-delà de sa tension, elle grille.'
      },
      {
        ty: 'lamp',
        n: 'Ampoule LED 7 W',
        lab: 'LED',
        p: { P: 7 },
        d: 'Ampoule LED de 7 W (environ 30 mA). Simplification : on la calcule comme une charge de 7 W.'
      },
      { ty: 'voy', n: 'Voyant 230 V', lab: 'Voyant', d: 'Petit voyant lumineux entre X1 et X2.' },
      {
        ty: 'lbt',
        n: 'Ampoule 3,5 V (lampe de poche)',
        lab: 'Ampoule 3,5 V',
        p: { U: 3.5, P: 0.7 },
        d: 'Petite ampoule de 3,5 V, 0,2 A : à alimenter avec une pile. Sur une tension trop forte, elle grille.'
      },
      {
        ty: 'lbt',
        n: 'Spot halogène 12 V 20 W',
        lab: 'Spot 12 V',
        p: { U: 12, P: 20 },
        d: 'Spot très basse tension : il s’alimente par un transformateur de sécurité 12 V. Branché en 230 V, il grille aussitôt.'
      },
      {
        ty: 'car',
        n: 'Carillon de sonnette 8 V',
        lab: 'Carillon',
        p: { U: 8, P: 4 },
        d: 'Carillon alimenté par le transformateur de sonnerie, à travers le bouton poussoir de la porte.'
      },
      {
        ty: 'prise',
        n: 'Prise 2P+T 16 A',
        lab: 'Prise',
        d: 'Prise de courant : phase, neutre et terre. Touche-la pour y brancher un appareil (lampe, radiateur, appareil en défaut, rallonge écrasée…).'
      },
      {
        ty: 'ce',
        n: 'Chauffe-eau 3 000 W',
        lab: 'Chauffe-eau',
        d: 'Résistance de 3 000 W (environ 13 A sous 230 V) : circuit spécialisé en 2,5 mm² sur 20 A.'
      },
      {
        ty: 'rad',
        n: 'Radiateur à fil pilote 1 500 W',
        lab: 'Radiateur',
        p: { P: 1500, kind: 'rad' },
        d: 'Radiateur classe II (double isolation, pas de borne de terre) : L, N et le fil pilote FP. FP non raccordé = Confort. Circuit chauffage : 1,5 mm² en 16 A jusqu’à 3 500 W, 2,5 mm² en 20 A jusqu’à 4 500 W.'
      },
      {
        ty: 'rad',
        n: 'Sèche-serviettes 500 W',
        lab: 'Sèche-serviettes',
        p: { P: 500, kind: 'ssv' },
        d: 'Sèche-serviettes de salle de bain, classe II, avec fil pilote.'
      },
      {
        ty: 'rec',
        n: 'Plaque de cuisson 7 200 W',
        lab: 'Plaque de cuisson',
        p: { P: 7200, kind: 'plaque' },
        d: 'Environ 31 A sous 230 V : circuit dédié en 6 mm², disjoncteur 32 A, différentiel de type A. Touche-la pour l’allumer ou l’éteindre.'
      },
      {
        ty: 'rec',
        n: 'Four 3 500 W',
        lab: 'Four',
        p: { P: 3500, kind: 'four' },
        d: 'Circuit spécialisé : 2,5 mm², disjoncteur 20 A, un seul appareil sur le circuit.'
      },
      {
        ty: 'rec',
        n: 'Lave-linge 2 200 W',
        lab: 'Lave-linge',
        p: { P: 2200, kind: 'll' },
        d: 'Circuit spécialisé : 2,5 mm², 20 A, un seul appareil, différentiel de type A.'
      },
      {
        ty: 'rec',
        n: 'Lave-vaisselle 2 000 W',
        lab: 'Lave-vaisselle',
        p: { P: 2000, kind: 'lv' },
        d: 'Circuit spécialisé : 2,5 mm², 20 A, un seul appareil.'
      },
      {
        ty: 'rec',
        n: 'Sèche-linge 2 500 W',
        lab: 'Sèche-linge',
        p: { P: 2500, kind: 'sl' },
        d: 'Circuit spécialisé : 2,5 mm², 20 A, un seul appareil.'
      },
      {
        ty: 'rec',
        n: 'Congélateur 200 W',
        lab: 'Congélateur',
        p: { P: 200, kind: 'cong' },
        d: 'Circuit spécialisé conseillé : 2,5 mm², 20 A, un seul appareil.'
      },
      {
        ty: 'vmc',
        n: 'VMC 2 vitesses',
        lab: 'VMC',
        d: 'Moteur à deux bobinages : V1 petite vitesse, V2 grande vitesse, N commun. Jamais les deux vitesses à la fois.'
      },
      {
        ty: 'mvol',
        n: 'Volet roulant',
        lab: 'Volet roulant',
        d: 'Moteur tubulaire : ▲ pour monter, ▼ pour descendre, N commun. Les deux sens en même temps l’endommagent.'
      },
      {
        ty: 'm3',
        n: 'Moteur triphasé (déjà couplé)',
        lab: 'Moteur tri',
        d: 'Moteur asynchrone triphasé déjà couplé : U, V, W et la terre. Inverser deux phases inverse son sens de rotation.'
      },
      {
        ty: 'm3b',
        n: 'Moteur 6 bornes (à coupler)',
        lab: 'Moteur 6 bornes',
        p: { un: 230 },
        d: 'Plaque à bornes U1 V1 W1 / W2 U2 V2. Enroulements de 230 V : sur un réseau 400 V on le couple en étoile (W2, U2, V2 reliées). En triangle, chaque enroulement recevrait 400 V.'
      },
      {
        ty: 've',
        n: 'Borne de recharge 7,4 kW',
        lab: 'Borne de recharge',
        p: { P: 7.4 },
        d: 'Borne de recharge : elle vérifie la présence de la terre avant de démarrer la charge (environ 32 A). Touche-la pour brancher la voiture.'
      },
      {
        ty: 'ond',
        n: 'Onduleur photovoltaïque 3 kW',
        lab: 'Onduleur PV',
        p: { P: 3000 },
        d: 'Il injecte la production des panneaux sur le réseau, seulement si le réseau est présent (protection de découplage). Touche-le pour faire venir le soleil.'
      }
    ]
  },
  {
    g: 'Industrie et moteurs',
    items: [
      {
        ty: 'km3',
        n: 'Contacteur tripolaire',
        lab: 'KM',
        d: 'Trois pôles de puissance 1-2, 3-4, 5-6, un contact auxiliaire NO 13-14 et un NF 21-22. Bobine A1-A2.'
      },
      {
        ty: 'km3m',
        n: 'Interrupteur tripolaire',
        lab: 'Interrupteur tri',
        d: 'Trois pôles manœuvrés à la main : touche-le pour ouvrir ou fermer.'
      },
      {
        ty: 'rt3',
        n: 'Relais thermique tripolaire',
        lab: 'Relais thermique',
        p: { Ir: 3.4 },
        d: "Il mesure le courant des trois phases : en cas de surcharge prolongée il fait basculer ses contacts (95-96 s'ouvre, 97-98 se ferme)."
      }
    ]
  }
];
const BAC_ITEMS = BAC_CAT.flatMap(g => g.items);
const bacItem = d =>
  BAC_ITEMS.find(
    x =>
      x.ty === d.ty &&
      (!x.p || !x.p.kind || (d.p || {}).kind === x.p.kind) &&
      (!x.p || x.p.E == null || (d.p || {}).E === x.p.E) &&
      (!x.p || x.p.U == null || (d.p || {}).U === x.p.U) &&
      (!x.p || x.p.U2 == null || (d.p || {}).U2 === x.p.U2) &&
      (!x.p || x.p.P == null || x.ty !== 'lamp' || (d.p || {}).P === x.p.P)
  ) ||
  BAC_ITEMS.find(x => x.ty === d.ty && !(x.p && x.p.P && x.ty === 'lamp')) || {
    n: d.ty,
    d: ''
  };

// ---------- câbles ----------
// nom de la couleur d'un fil (« marron », « bleu »…), parlant aussi en très basse tension
// nombre entier avec séparateur de milliers (« 3 000 »)
const bacNb = x => Math.round(x).toLocaleString('fr-FR');
const BAC_COLN = {
  L: 'marron',
  L2: 'noir',
  L3: 'gris',
  R: 'orange',
  C: 'rouge',
  N: 'bleu',
  PE: 'vert-jaune'
};
const bacFilN = c => BAC_COLN[c] || 'marron';
const BAC_SECTIONS = [1.5, 2.5, 4, 6, 10];
// NF C 15-100 : calibre maximal du disjoncteur selon la section (cuivre, logement)
const BAC_INMAX = { 1.5: 16, 2.5: 20, 4: 25, 6: 32, 10: 50 };
const BAC_LENGTHS = [0.5, 1, 2, 5, 10, 25, 50, 100];
const BAC_RHO = 0.0225; // Ω·mm²/m, cuivre en service (valeur des calculs de chute de tension)
const BAC_RCONTACT = 0.5; // Ω, résistance de contact prise pour une connexion desserrée (hypothèse)
// état d'un bout de fil
const BAC_ENDS = {
  ok: {
    n: 'Dénudé à la bonne longueur',
    s: 'Le cuivre est entièrement dans la borne : bon contact, rien de nu.'
  },
  non: {
    n: 'Isolant non retiré',
    s: "L'isolant reste dans la borne : le cuivre ne touche pas le contact, le courant ne passe pas."
  },
  trop: {
    n: 'Trop dénudé',
    s: 'Du cuivre dépasse de la borne : contact direct possible et risque de court-circuit avec la borne voisine.'
  },
  lache: {
    n: 'Mal serré',
    s: `Contact desserré : une résistance de contact (on prend ${String(BAC_RCONTACT).replace('.', ',')} Ω) chauffe à chaque passage du courant (P = R × I²). Première cause d'incendie d'origine électrique.`
  },
  coupe: {
    n: 'Coupé net (non dénudé)',
    s: "Bout coupé à la pince : l'âme en cuivre affleure. Il faut le dénuder avant de le raccorder."
  }
};

// ---------- circuits du logement (NF C 15-100, tableau du cours) ----------
// kind → { n : nom, In : disjoncteur, s : section, seul : circuit dédié à un seul appareil }
const BAC_SPEC = {
  plaque: { n: 'plaque de cuisson', In: 32, s: 6, seul: true },
  four: { n: 'four', In: 20, s: 2.5, seul: true },
  ll: { n: 'lave-linge', In: 20, s: 2.5, seul: true },
  lv: { n: 'lave-vaisselle', In: 20, s: 2.5, seul: true },
  sl: { n: 'sèche-linge', In: 20, s: 2.5, seul: true },
  cong: { n: 'congélateur', In: 20, s: 2.5, seul: true },
  ce: { n: 'chauffe-eau', In: 20, s: 2.5, seul: true },
  ve: { n: 'borne de recharge 7,4 kW', In: 32, s: 6, seul: true },
  vmc: { n: 'VMC', In: 2, s: 1.5, seul: true }
};
const BAC_MEMO = [
  ['Éclairage', '1,5 mm²', '16 A (ou 10 A)', '8 points lumineux max'],
  ['Prises 16 A', '1,5 mm²', '16 A', '8 prises max'],
  ['Prises 16 A', '2,5 mm²', '20 A', '12 prises max'],
  ['Prises cuisine', '2,5 mm²', '20 A', 'circuit dédié, 6 prises max'],
  ['Lave-linge, lave-vaisselle, four, sèche-linge, congélateur', '2,5 mm²', '20 A', '1 appareil par circuit'],
  ['Plaque de cuisson (mono)', '6 mm²', '32 A', 'circuit dédié'],
  ['Chauffe-eau', '2,5 mm²', '20 A', 'circuit dédié'],
  ['Chauffage électrique', '1,5 mm² / 2,5 mm²', '16 A / 20 A', '3 500 W / 4 500 W par circuit'],
  ['Volets roulants', '1,5 mm²', '16 A', 'au moins 1 circuit dédié'],
  ['VMC', '1,5 mm²', '2 A', 'circuit dédié'],
  ['Borne de recharge 7,4 kW', '6 mm²', '32 A', 'circuit dédié'],
  [
    'Tous les circuits',
    '—',
    '—',
    'différentiel 30 mA ; au moins 2 ID, dont un de type A ; 8 circuits max par ID'
  ]
];

// ---------- appareils branchables sur une prise ----------
const BAC_APPS = ['rien', 'lampe', 'chargeur', 'aspi', 'radiateur', 'bouilloire', 'voiture', 'fuite', 'cc'];

// ---------- effets du courant sur le corps (cours de sécurité) ----------
function bacBody(mA) {
  if (mA < 0.5) return { k: 'ok', n: 'rien de perceptible (moins de 0,5 mA)' };
  if (mA < 10) return { k: 'warn', n: 'picotement : seuil de perception dépassé (0,5 mA)' };
  if (mA < 30) return { k: 'ko', n: 'seuil de non-lâcher dépassé (10 mA) : les muscles se contractent' };
  if (mA < 75) return { k: 'ko', n: 'risque de paralysie respiratoire (au-delà de 30 mA)' };
  if (mA < 1000) return { k: 'ko', n: 'risque de fibrillation ventriculaire (au-delà de 75 mA) : mortel' };
  return { k: 'ko', n: 'arrêt cardiaque et brûlures graves (au-delà de 1 A)' };
}

// ---------- géométrie d'un appareil posé ----------
// Bornes à vis dans le bornier du haut (t) ou du bas (b), espacées de 36.
// Un appareil qui a les deux borniers (disjoncteur, contacteur…) est un peu plus haut.
const BAC_H = 140;
const BAC_H2 = 160;
const BAC_BY = 17; // distance entre le bord et l'axe des vis
function bacGeo(d) {
  const T = termsOf(d),
    top = T.filter(t => t.s === 't'),
    bot = T.filter(t => t.s === 'b'),
    n = Math.max(top.length, bot.length),
    w = Math.max(118, 30 + n * 36),
    h = d.ty.startsWith('wago') ? 100 : d.ty === 'bar6' ? 92 : top.length && bot.length ? BAC_H2 : BAC_H,
    term = {};
  const place = (arr, y, s) =>
    arr.forEach((t, k) => (term[t.k] = { x: Math.round((w - (arr.length - 1) * 36) / 2 + k * 36), y, s }));
  place(top, BAC_BY, 't');
  place(bot, h - BAC_BY, 'b');
  return { w, h, term };
}

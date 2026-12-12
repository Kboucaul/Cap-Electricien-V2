/**
 * Diagnostic express : indices supplémentaires
 *
 * Dix nouvelles questions (DQ) et leurs réponses propres à certains cas.
 * Les indices sont rangés en deux familles : ce qu'on demande au client,
 * et ce qu'on lui fait vérifier sur place (DQ_CHECK).
 */

DQ.push(
  [
    'repet',
    'Ça arrive à chaque fois, ou seulement de temps en temps ?',
    "Je ne sais pas trop, je n'ai pas fait attention."
  ],
  ['depuis', 'Depuis quand avez-vous ce problème ?', 'Depuis quelques jours.'],
  [
    'exterieur',
    'Vous avez des équipements dehors : jardin, portail, garage, toit ?',
    'Rien de particulier dehors.'
  ],
  ['abo', "Quelle puissance est indiquée sur votre contrat d'électricité ?", "Je crois que c'est 9 kVA."],
  ['eau', "Et l'eau chaude, elle est normale ?", "Oui, l'eau chaude est normale."],
  ['mouv', 'Le moteur essaie de démarrer ? Il fait quelque chose ?', "Il n'y a pas de moteur concerné."],
  [
    'test',
    "Appuyez sur le bouton « T » de l'interrupteur différentiel : il déclenche ?",
    "Oui, j'ai appuyé sur T : il a sauté, je l'ai remonté."
  ],
  ['autre', 'Essayez sur une autre prise ou un autre circuit : ça marche ?', "Je n'ai pas essayé ailleurs."],
  [
    'voyant',
    "Il y a un voyant allumé ou un message d'erreur sur l'appareil ?",
    "Non, aucun voyant ni message d'erreur."
  ],
  [
    'tableau',
    'Regardez le tableau : quelque chose de noirci, de chaud, qui bourdonne ?',
    "À part ce dont je vous ai parlé, rien d'anormal : pas de trace noire, pas de bruit."
  ]
);

Object.assign(DQS, {
  repet: 'À chaque fois ?',
  depuis: 'Depuis quand ?',
  exterieur: 'Des équipements dehors ?',
  abo: 'La puissance du contrat ?',
  eau: "Et l'eau chaude ?",
  mouv: 'Le moteur démarre ?',
  test: 'Bouton test du différentiel',
  autre: 'Essayer ailleurs',
  voyant: "Voyant ou message d'erreur",
  tableau: "Coup d'œil au tableau"
});

// Indices « vérification sur place » (les autres sont des questions)
const DQ_CHECK = new Set(['test', 'autre', 'voyant', 'tableau', 'debranch', 'linky']);

// Réponses propres à chaque cas, repérés par leur diagnostic
const DQ_CASE = {
  "Défaut d'isolement sur le circuit extérieur (humidité dans une prise ou un luminaire de jardin)": {
    repet: 'Pas tout le temps : surtout après une nuit pluvieuse.',
    exterieur: 'Oui : des spots et une prise dans le jardin.',
    depuis: "Depuis l'automne, quand les pluies ont commencé."
  },
  "Défaut d'isolement dans le lave-linge (résistance de chauffe)": {
    repet: 'À chaque lessive chaude, presque à coup sûr.',
    autre: "Je l'ai branché sur une autre prise : ça saute pareil."
  },
  "Cumul des courants de fuite : trop d'appareils électroniques sur le même différentiel": {
    repet: 'Au hasard, une ou deux fois par semaine.',
    test: 'Oui, il déclenche bien au test.',
    depuis: "Depuis que j'ai installé mon bureau à la maison."
  },
  'Neutres mélangés entre deux circuits protégés par deux différentiels différents': {
    repet: "À chaque fois qu'on allume certaines lampes en même temps que certaines prises.",
    depuis: "Depuis que l'électricien a ajouté une prise."
  },
  'Différentiel de type AC inadapté pour la borne de recharge du véhicule': {
    depuis: "Depuis qu'on a la voiture électrique.",
    repet: 'Presque à chaque recharge.'
  },
  "Défaut sur l'interrupteur différentiel lui-même ou sur le câblage du peigne": {
    test: "J'appuie sur T et… rien ne se passe, il ne déclenche pas !",
    tableau: 'Il y a une petite trace noire près des bornes du différentiel.'
  },
  "Absence de terre sur la prise et appareil en défaut d'isolement": {
    autre: "Branché dans la cuisine, l'appareil ne pique plus."
  },
  "Déclenchements intempestifs dus aux surtensions d'orage": {
    repet: "Seulement les jours d'orage.",
    depuis: "Depuis l'orage de la semaine dernière, et à chaque nouvel orage."
  },
  "Surcharge du circuit prises de la cuisine (trop d'appareils puissants en même temps)": {
    repet: 'Seulement quand on cuisine avec plusieurs appareils.',
    tableau: 'Le petit disjoncteur de la cuisine est tombé, rien de noirci.'
  },
  'Court-circuit dans un câble abîmé par un perçage': {
    repet: 'À chaque fois : il redescend aussitôt.',
    depuis: 'Depuis hier, juste après avoir fixé une étagère.'
  },
  "Dépassement de la puissance souscrite (le disjoncteur d'abonné coupe)": {
    abo: "6 kVA, c'est l'abonnement le plus petit.",
    repet: "Quand il fait froid et qu'on cuisine en même temps.",
    depuis: 'Depuis cet hiver.'
  },
  'Circuit sous-dimensionné : la plaque de cuisson est sur un disjoncteur et un câble trop faibles': {
    repet: 'Chaque fois que les quatre feux sont allumés.',
    tableau: 'Le disjoncteur de la plaque est marqué 16 A, et il est chaud.'
  },
  'Panne du réseau de distribution (Enedis)': {
    depuis: 'Depuis une heure à peu près.',
    repet: "C'est la première fois."
  },
  'Coupure du neutre (neutre desserré sur un circuit)': {
    tableau: 'Il y a une petite trace noire sur une borne de neutre.',
    autre: 'Sur les autres circuits, tout marche.'
  },
  'Coupure du neutre en triphasé : déséquilibre et surtension': {
    tableau: 'Une borne du neutre est noircie et ça sent le chaud.'
  },
  'Lampes grillées (le télérupteur fonctionne)': {
    repet: "Tout le temps : plus rien ne s'allume dans le couloir."
  },
  'Bouton poussoir coincé : la bobine du télérupteur est alimentée en permanence': {
    tableau: 'Un appareil du tableau est chaud et bourdonne un peu.'
  },
  'Bobine du télérupteur coupée (ou fil de commande coupé)': {
    tableau: 'Rien de bizarre, mais le télérupteur ne fait plus « clac » quand on appuie.'
  },
  'Variateur non compatible avec les lampes LED': {
    repet: 'À chaque fois que je baisse la lumière.',
    depuis: "Depuis que j'ai mis des ampoules LED."
  },
  'Contacteur jour/nuit resté sur la position 0': {
    eau: 'Froide depuis deux jours.',
    tableau: 'Sur le petit contacteur du chauffe-eau, le sélecteur est sur le 0.'
  },
  'Résistance du chauffe-eau hors service': {
    eau: 'Complètement froide, même le soir.',
    tableau: 'Le disjoncteur du chauffe-eau est levé, le contacteur est sur Auto.'
  },
  'Thermostat de sécurité du chauffe-eau déclenché': {
    eau: 'Froide. Avant, elle était même brûlante certains jours.',
    tableau: 'Le disjoncteur du chauffe-eau est levé, le contacteur est sur Auto.'
  },
  'Contact heures creuses du Linky non raccordé ou non programmé': {
    eau: "Froide le matin, alors qu'avant le ballon chauffait la nuit.",
    depuis: 'Depuis la pose du compteur Linky.'
  },
  "Manque d'une phase (fusible fondu) : le moteur ronfle": {
    mouv: 'Il ronfle fort mais ne tourne pas.',
    tableau: "Un des trois fusibles du moteur a l'air différent des autres."
  },
  "Deux phases inversées : le moteur tourne à l'envers": {
    mouv: 'Il démarre très bien… mais dans le mauvais sens !',
    depuis: 'Depuis le remplacement du câble la semaine dernière.'
  },
  'Relais thermique qui protège un moteur en surcharge mécanique': {
    mouv: "Il démarre, tourne un moment, puis tout s'arrête.",
    repet: 'Surtout quand la machine est très chargée.'
  },
  'Protection thermique du moteur de volet roulant (moteur trop sollicité)': {
    mouv: 'Le volet monte un peu, puis plus rien pendant un moment.',
    repet: "Après plusieurs montées et descentes d'affilée."
  },
  'Auto-maintien défaillant (contact 13-14 ou son fil)': {
    mouv: "Il tourne tant que j'appuie sur Marche, et s'arrête dès que je lâche."
  },
  'Contacteur qui vibre : bobine mal alimentée ou noyau encrassé': {
    mouv: 'Le moteur démarre, mais le contacteur fait un bruit de crécelle.',
    tableau: "Ça bourdonne fort dans l'armoire, au niveau du contacteur."
  },
  'Mauvais serrage dans la prise : la borne chauffe': {
    autre: "Sur une autre prise, l'appareil marche sans que rien ne chauffe."
  },
  'Fil desserré dans une prise du repiquage : les prises suivantes ne sont plus alimentées': {
    autre: 'Les prises du début de la pièce marchent, celles du fond non.'
  },
  'Transformateur de sonnette hors service': {
    exterieur: 'Le bouton de sonnette est dehors, au portail.',
    tableau: 'Il y a un petit boîtier modulaire « sonnerie » qui ne fait plus rien.'
  },
  'Défaut de terre : la borne contrôle la terre et refuse de charger': {
    voyant: "La borne clignote en rouge, l'appli indique « défaut de terre »."
  },
  'Recharge sur une prise ordinaire usée : échauffement, le câble de recharge coupe par sécurité': {
    voyant: 'Le boîtier du câble de recharge affiche un voyant de température.'
  },
  'Dépassement de la puissance souscrite pendant la charge (il faut délester ou piloter la recharge)': {
    abo: '9 kVA, et on lance la recharge le soir en rentrant.'
  },
  'La borne ou le câble limitent le courant à 16 A (réglage ou câble de recharge 16 A)': {
    voyant: "L'appli de la borne indique 16 A maximum."
  },
  "Défaut d'isolement dans la voiture ou son câble : le différentiel de la borne déclenche": {
    exterieur: 'La voiture est garée dehors, souvent sous la pluie.',
    autre: 'Avec la voiture de mon fils sur la même borne, aucun souci.'
  },
  "Disjoncteur du circuit de production (côté AC) déclenché : l'onduleur ne voit plus le réseau": {
    voyant: "L'onduleur affiche « réseau absent »."
  },
  "Ombrage d'une partie des modules (arbre, cheminée, antenne)": {
    exterieur: 'Un arbre a bien poussé près du toit.',
    repet: "Tous les jours, en fin d'après-midi."
  },
  "Défaut d'isolement côté continu (connecteur MC4 abîmé ou câble pincé)": {
    voyant: "L'onduleur affiche « défaut d'isolement », surtout le matin."
  },
  'Une chaîne coupée : sectionneur DC resté ouvert ou connecteur débranché': {
    voyant: "L'onduleur marche, mais la tension d'entrée est faible par rapport à d'habitude."
  },
  "Tension réseau trop haute : l'onduleur se découple au-delà de 253 V": {
    voyant: "L'onduleur affiche « surtension réseau » vers midi.",
    repet: 'Les jours de grand soleil, vers midi.'
  },
  "Le nouveau module KNX n'a pas été programmé (adresses à charger avec ETS)": {
    depuis: "Depuis l'ajout du nouveau module."
  },
  'Alimentation du bus KNX en défaut (ou court-circuit sur le bus)': {
    voyant: "Le voyant de l'alimentation KNX est éteint."
  },
  'Bus Modbus mal terminé ou mal câblé (résistance de fin de ligne, blindage, polarité A/B)': {
    repet: 'Par moments : les valeurs disparaissent puis reviennent.'
  },
  "Fonction de sécurité vent normale (seuil de l'anémomètre réglé trop bas)": {
    exterieur: 'Oui, un anémomètre sur le toit pour les stores.',
    mouv: 'Les stores remontent tout seuls, puis refusent de redescendre.'
  },
  "Le nouveau driver DALI n'est pas adressé ni affecté à son groupe": {
    depuis: 'Depuis le remplacement des luminaires du couloir.'
  }
};

// Les réponses propres s'ajoutent à celles du cas (sans écraser l'existant)
(() => {
  let n = 0;
  for (const c of DCASES) {
    const extra = DQ_CASE[c.diag];
    if (!extra) continue;
    n++;
    for (const k in extra) if (!(k in c.a)) c.a[k] = extra[k];
  }
  const miss = Object.keys(DQ_CASE).filter(d => !DCASES.some(c => c.diag === d));
  if (miss.length) console.warn('Diagnostic : cas introuvables', miss);
})();

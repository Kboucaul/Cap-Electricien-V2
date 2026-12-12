/**
 * Diagnostic express : indices complets et réponses variées
 *
 * - 8 indices de plus (branchements, câble abîmé, marche/arrêt, étiquette, essai avec une lampe,
 *   réglage modifié, un seul appareil, rongeurs) : 34 indices en tout.
 * - Les indices sont rangés en 4 groupes (DQ_GROUPS).
 * - Les réponses par défaut ont plusieurs formulations (DQ_VAR) pour moins de répétitions.
 * - Chaque panne reçoit des réponses propres de plus (DQ_CASE2) : au moins 5 indices
 *   révélateurs, dont des vérifications à faire sur place.
 * - 6 pannes de câbles débranchés, desserrés ou rongés.
 */

DQ.push(
  [
    'branche',
    'Regardez si tout est bien branché : fiche, câble, connecteur, rien de débranché ?',
    "Oui, tout a l'air bien branché."
  ],
  [
    'cable',
    'Vous voyez un câble abîmé, écrasé, coupé ou grignoté ?',
    "Non, les câbles que je vois ont l'air en bon état."
  ],
  [
    'marche',
    "L'appareil a un interrupteur marche/arrêt ou un mode : il est bien sur marche ?",
    'Oui, il est bien sur marche.'
  ],
  [
    'plaque',
    "Pouvez-vous me lire ce qui est écrit sur l'appareil en cause (étiquette, plaque) ?",
    'Je ne trouve rien de lisible.'
  ],
  [
    'lampe',
    'Essayez avec une lampe (ou une ampoule) qui marche à coup sûr : ça donne quoi ?',
    "Je n'ai rien sous la main pour essayer."
  ],
  [
    'reglage',
    "Quelqu'un a modifié un réglage, une programmation ou un paramètre ?",
    "Non, personne n'a touché aux réglages."
  ],
  [
    'seul',
    "C'est un seul appareil qui pose problème, ou plusieurs ?",
    "Difficile à dire, je n'ai pas fait attention."
  ],
  [
    'animaux',
    'Vous avez des souris, des fouines ou des animaux qui pourraient abîmer des fils ?',
    'Non, pas que je sache.'
  ]
);
Object.assign(DQS, {
  branche: 'Tout est bien branché ?',
  cable: 'Un câble abîmé ?',
  marche: "L'appareil est sur marche ?",
  plaque: "Lire l'étiquette ou la plaque",
  lampe: 'Essayer avec une lampe',
  reglage: 'Un réglage modifié ?',
  seul: 'Un seul appareil ?',
  animaux: 'Des rongeurs ?'
});
['branche', 'cable', 'marche', 'plaque', 'lampe'].forEach(k => DQ_CHECK.add(k));

// Les 4 groupes d'indices affichés
const DQ_GROUPS = [
  [
    'Ce qui se passe',
    ['quoi', 'reset', 'quand', 'repet', 'zone', 'seul', 'appareil', 'depuis', 'heure', 'meteo']
  ],
  ['Le contexte', ['travaux', 'reglage', 'age', 'exterieur', 'abo', 'voisins', 'animaux']],
  ['Ce que le client remarque', ['odeur', 'bruit', 'lumiere', 'picote', 'eau', 'mouv']],
  [
    'Lui faire vérifier sur place',
    [
      'tableau',
      'test',
      'branche',
      'cable',
      'marche',
      'plaque',
      'lampe',
      'autre',
      'voyant',
      'debranch',
      'linky'
    ]
  ]
];

// Réponses par défaut : plusieurs formulations, tirées au hasard à chaque appel
const DQ_VAR = {
  quoi: [
    "Rien n'a sauté, tout est levé dans le tableau.",
    "Je n'ai rien vu tomber dans le tableau.",
    'Tout est en haut dans le tableau.'
  ],
  reset: ["Je n'ai rien eu à remonter.", "Rien n'a disjoncté, donc rien à remonter."],
  quand: [
    "Je ne saurais pas vous dire, c'est comme ça depuis ce matin.",
    "Je n'ai pas remarqué de moment particulier."
  ],
  zone: ['Juste ce dont je vous parle, le reste marche.', 'Le reste de la maison fonctionne normalement.'],
  appareil: ['Rien de spécial, la vie normale.', 'Les appareils habituels, rien de nouveau.'],
  debranch: ["Je n'ai pas essayé, ça ne me paraît pas lié.", 'Débrancher ne change rien, je crois.'],
  meteo: [
    "Non, je n'ai pas remarqué de lien avec la météo.",
    'Il fait beau depuis une semaine, et ça arrive quand même.'
  ],
  travaux: ['Non, rien de nouveau.', "Aucun travaux, rien d'installé récemment."],
  odeur: ['Non, aucune odeur, rien de noirci.', 'Rien qui sente le brûlé, rien de chaud.'],
  bruit: ['Non, pas de bruit particulier.', "Je n'ai rien entendu de spécial."],
  lumiere: ["Non, l'éclairage est normal.", "Les lumières marchent comme d'habitude."],
  voisins: ['Oui, chez eux tout va bien.', "Les voisins n'ont aucun problème."],
  linky: [
    "L'écran défile normalement, je ne vois rien de spécial.",
    'Le compteur affiche les index habituels.'
  ],
  heure: ["Non, pas d'heure particulière.", "Ça peut arriver à n'importe quelle heure."],
  picote: ["Non, personne n'a rien senti.", 'Aucun picotement.'],
  repet: ["Je ne sais pas trop, je n'ai pas fait attention.", 'Pas facile à dire.'],
  depuis: ['Depuis quelques jours.', 'Depuis la semaine dernière à peu près.'],
  exterieur: ['Rien de particulier dehors.', "Juste l'éclairage de l'entrée, qui marche bien."],
  abo: ["Je crois que c'est 9 kVA.", '9 kVA, il me semble.'],
  eau: ["Oui, l'eau chaude est normale.", "L'eau chaude, pas de souci."],
  mouv: ["Il n'y a pas de moteur concerné.", 'Pas de moteur là-dedans.'],
  test: [
    "Oui, j'ai appuyé sur T : il a sauté, je l'ai remonté.",
    'Le bouton test fait bien sauter le différentiel.'
  ],
  autre: ["Je n'ai pas essayé ailleurs.", "Ailleurs, je ne sais pas, je n'ai pas testé."],
  voyant: ["Non, aucun voyant ni message d'erreur.", 'Pas de voyant particulier.'],
  tableau: [
    "À part ce dont je vous ai parlé, rien d'anormal : pas de trace noire, pas de bruit.",
    "Le tableau a l'air normal, rien de noirci."
  ],
  branche: ["Oui, tout a l'air bien branché.", "J'ai regardé, rien n'est débranché."],
  cable: ["Non, les câbles que je vois ont l'air en bon état.", 'Je ne vois aucun câble abîmé.'],
  marche: ['Oui, il est bien sur marche.', "Oui, l'interrupteur est sur marche."],
  plaque: ['Je ne trouve rien de lisible.', "L'étiquette est effacée, je n'arrive pas à la lire."],
  lampe: ["Je n'ai rien sous la main pour essayer.", "Je n'ai pas de lampe à essayer."],
  reglage: ["Non, personne n'a touché aux réglages.", 'Aucun réglage modifié, à ma connaissance.'],
  seul: ["Difficile à dire, je n'ai pas fait attention.", 'Je ne sais pas trop.'],
  animaux: ['Non, pas que je sache.', 'Jamais vu de souris ici.']
};

// Réponses propres supplémentaires, repérées par le diagnostic de la panne
const DQ_CASE2 = {
  "Défaut d'isolement sur le circuit extérieur (humidité dans une prise ou un luminaire de jardin)": {
    cable: 'Le câble des spots du jardin est posé à même la terre, la gaine est fendue par endroits.'
  },
  "Défaut d'isolement dans le lave-linge (résistance de chauffe)": {
    plaque: 'Lave-linge de 2 200 W, il a 9 ans.',
    seul: "C'est toujours pendant une lessive."
  },
  "Cumul des courants de fuite : trop d'appareils électroniques sur le même différentiel": {
    seul: "Plein d'appareils branchés, rien de particulier.",
    plaque: 'Sur le différentiel : 30 mA, 40 A, avec juste un petit sinus dessiné.'
  },
  'Neutres mélangés entre deux circuits protégés par deux différentiels différents': {
    tableau: "Il y a deux différentiels, et des fils bleus qui passent d'une rangée à l'autre.",
    lampe: 'Une lampe seule sur une prise du salon ne fait rien sauter.'
  },
  'Différentiel de type AC inadapté pour la borne de recharge du véhicule': {
    plaque: 'Sur le différentiel de la borne : 30 mA, avec juste un petit sinus.',
    tableau: 'La borne est sur une rangée de la maison, avec un différentiel ordinaire.'
  },
  "Défaut sur l'interrupteur différentiel lui-même ou sur le câblage du peigne": {
    seul: "Ça coupe toute la rangée, quel que soit l'appareil."
  },
  "Absence de terre sur la prise et appareil en défaut d'isolement": {
    lampe: 'Avec un testeur de prise : voyant « terre absente ».',
    seul: "C'est un seul appareil, celui qui pique."
  },
  "Déclenchements intempestifs dus aux surtensions d'orage": {
    tableau: 'Je ne vois pas de parafoudre dans le tableau.',
    test: 'Oui, il déclenche bien au test.'
  },
  "Surcharge du circuit prises de la cuisine (trop d'appareils puissants en même temps)": {
    plaque: 'Bouilloire 2 200 W, four 2 500 W, cafetière… tout sur les prises.',
    seul: 'Plusieurs appareils en même temps.'
  },
  'Court-circuit dans un câble abîmé par un perçage': {
    cable: "Le trou de l'étagère est juste au-dessus de la prise, sur le trajet du câble.",
    tableau: 'Le petit disjoncteur des prises du salon est baissé.'
  },
  "Dépassement de la puissance souscrite (le disjoncteur d'abonné coupe)": {
    tableau: 'Le gros disjoncteur près du compteur est baissé, les petits sont levés.',
    seul: 'Plusieurs gros appareils tournaient.'
  },
  'Circuit sous-dimensionné : la plaque de cuisson est sur un disjoncteur et un câble trop faibles': {
    plaque: 'La plaque fait 7 200 W.',
    cable: 'Le câble de la plaque est fin, comme celui des prises.'
  },
  'Panne du réseau de distribution (Enedis)': {
    tableau: "Tout est levé, rien n'a sauté.",
    lampe: 'Aucune prise ne marche.'
  },
  'Coupure du neutre (neutre desserré sur un circuit)': {
    lampe: 'Avec une lampe : rien sur ce circuit, alors que son disjoncteur est levé.'
  },
  'Coupure du neutre en triphasé : déséquilibre et surtension': {
    seul: "Plein d'appareils à la fois.",
    lampe: 'Une lampe branchée éclaire beaucoup trop fort.'
  },
  "Disjoncteur d'abonné déclenché après un défaut, puis réarmé correctement": {
    tableau: 'Le gros disjoncteur près du compteur est relevé, tout est revenu.',
    depuis: "Depuis l'orage de cette nuit."
  },
  'Lampes grillées (le télérupteur fonctionne)': {
    lampe: "Avec une ampoule neuve, ça s'allume !",
    tableau: 'On entend le télérupteur claquer à chaque appui.'
  },
  'Bouton poussoir coincé : la bobine du télérupteur est alimentée en permanence': {
    seul: 'Seulement la lumière du couloir.',
    lampe: 'Les ampoules sont bonnes.'
  },
  'Bobine du télérupteur coupée (ou fil de commande coupé)': {
    lampe: 'Les ampoules sont bonnes, je les ai essayées ailleurs.',
    seul: 'Seulement la lumière du couloir.'
  },
  'Interrupteur qui coupe le neutre au lieu de la phase': {
    lampe: "Avec le tournevis testeur, la douille s'allume même interrupteur éteint.",
    plaque: 'Les interrupteurs sont tout neufs.'
  },
  "Lueur des LED due à l'interrupteur à voyant lumineux": {
    lampe: 'Avec une vieille ampoule à filament, plus aucune lueur.',
    plaque: "L'interrupteur a un petit voyant orange."
  },
  'Variateur non compatible avec les lampes LED': {
    plaque: "Sur l'ampoule : LED 9 W, rien n'indique « dimmable ».",
    lampe: 'Avec une ancienne ampoule halogène, aucun souci.'
  },
  'Minuterie réglée en marche forcée (ou poussoir bloqué)': {
    tableau: 'Sur la minuterie, un petit sélecteur est sur la position « main ».',
    reglage: "Quelqu'un a fait le ménage dans le local technique."
  },
  'Réglage crépusculaire du détecteur (seuil de luminosité)': {
    reglage: 'Le jardinier a peut-être touché le détecteur en taillant.',
    plaque: 'Le détecteur a deux molettes : un soleil/une lune et un chrono.'
  },
  'Contacteur jour/nuit resté sur la position 0': {
    reglage: "J'ai joué avec les boutons du tableau en cherchant un fusible."
  },
  'Résistance du chauffe-eau hors service': {
    plaque: 'Chauffe-eau 200 L, 2 400 W, 12 ans.',
    marche: "Le contacteur est sur Auto, comme d'habitude."
  },
  'Thermostat de sécurité du chauffe-eau déclenché': {
    marche: "Sous le capot, il y a un bouton rouge de réarmement d'après la notice.",
    plaque: 'Chauffe-eau 150 L, 8 ans.'
  },
  'Contact heures creuses du Linky non raccordé ou non programmé': {
    tableau: 'Le contacteur du chauffe-eau est sur Auto.',
    reglage: "Je n'ai rien réglé ; c'est le technicien du compteur qui est passé."
  },
  "Manque d'une phase (fusible fondu) : le moteur ronfle": {
    plaque: 'Moteur triphasé 400 V, 3 kW.',
    seul: "Juste ce moteur, le reste de l'atelier marche."
  },
  "Deux phases inversées : le moteur tourne à l'envers": {
    tableau: "Rien d'anormal au tableau.",
    cable: 'Le câble du moteur est tout neuf.'
  },
  'Relais thermique qui protège un moteur en surcharge mécanique': {
    tableau: 'Le relais thermique a déclenché, il y a un petit bouton bleu pour réarmer.',
    plaque: 'Moteur 5,5 kW, 11 A.'
  },
  'Protection thermique du moteur de volet roulant (moteur trop sollicité)': {
    marche: 'Il répond bien au bouton, puis plus rien pendant un moment.'
  },
  'Auto-maintien défaillant (contact 13-14 ou son fil)': {
    tableau: "Le contacteur colle quand j'appuie, et retombe dès que je lâche.",
    cable: "Un petit fil est sorti d'une borne du contacteur."
  },
  'Contacteur qui vibre : bobine mal alimentée ou noyau encrassé': {
    plaque: 'La bobine du contacteur est marquée 230 V.'
  },
  'Mauvais serrage dans la prise : la borne chauffe': {
    branche: 'La fiche rentre mal, elle a du jeu dans la prise.',
    lampe: 'Avec une petite lampe, la prise marche.'
  },
  'Fil desserré dans une prise du repiquage : les prises suivantes ne sont plus alimentées': {
    lampe: 'Avec une lampe : les prises du fond ne donnent rien.',
    tableau: 'Le disjoncteur des prises est levé.'
  },
  'Transformateur de sonnette hors service': {
    branche: "Les fils du bouton de sonnette ont l'air en place.",
    marche: "Le carillon n'a pas d'interrupteur."
  },
  'Défaut de terre : la borne contrôle la terre et refuse de charger': {
    plaque: 'Borne de 7,4 kW.',
    tableau: 'Le disjoncteur et le différentiel de la borne sont levés.'
  },
  'Recharge sur une prise ordinaire usée : échauffement, le câble de recharge coupe par sécurité': {
    branche: 'La prise du garage est jaunie, la fiche chauffe.',
    plaque: 'Câble de recharge 10 A pour prise ordinaire.'
  },
  'Dépassement de la puissance souscrite pendant la charge (il faut délester ou piloter la recharge)': {
    tableau: "C'est le gros disjoncteur près du compteur qui saute.",
    seul: 'La voiture plus le four et le chauffage.'
  },
  'La borne ou le câble limitent le courant à 16 A (réglage ou câble de recharge 16 A)': {
    plaque: 'Sur le câble : 16 A, monophasé.',
    reglage: "L'installateur a laissé la borne réglée en 16 A."
  },
  "Défaut d'isolement dans la voiture ou son câble : le différentiel de la borne déclenche": {
    cable: 'Le câble de recharge traîne dans les flaques.',
    voyant: 'La borne indique « défaut différentiel ».'
  },
  "Disjoncteur du circuit de production (côté AC) déclenché : l'onduleur ne voit plus le réseau": {
    tableau: 'Le disjoncteur « photovoltaïque » est baissé.',
    seul: 'Seulement les panneaux, la maison va bien.'
  },
  "Ombrage d'une partie des modules (arbre, cheminée, antenne)": {
    voyant: "L'onduleur fonctionne, il produit moins le soir.",
    plaque: 'Installation de 3 kWc, 9 panneaux.'
  },
  "Défaut d'isolement côté continu (connecteur MC4 abîmé ou câble pincé)": {
    cable: 'Un câble des panneaux est pincé sous une tuile.',
    tableau: "Dans le coffret DC, rien d'anormal."
  },
  'Une chaîne coupée : sectionneur DC resté ouvert ou connecteur débranché': {
    tableau: 'Dans le coffret DC, un sectionneur est sur OFF.',
    branche: 'Je ne peux pas aller voir sur le toit.'
  },
  "Tension réseau trop haute : l'onduleur se découple au-delà de 253 V": {
    linky: 'Le Linky affiche 252 V.',
    seul: "Seulement l'onduleur."
  },
  'Détecteur de présence mal réglé (temporisation trop courte ou sensibilité trop faible)': {
    reglage: "On a repeint, quelqu'un a peut-être touché le détecteur.",
    plaque: 'Le détecteur a une molette « temps » réglée au minimum.'
  },
  "Le nouveau module KNX n'a pas été programmé (adresses à charger avec ETS)": {
    voyant: 'Le module neuf a sa LED de programmation allumée.',
    tableau: 'Le module est bien sur le rail, raccordé au bus.'
  },
  'Alimentation du bus KNX en défaut (ou court-circuit sur le bus)': {
    tableau: "L'alimentation KNX est froide, aucun voyant.",
    cable: 'Un câble vert du bus a été percé derrière une plinthe neuve.'
  },
  'Bus Modbus mal terminé ou mal câblé (résistance de fin de ligne, blindage, polarité A/B)': {
    voyant: 'Le superviseur affiche « timeout » sur certains compteurs.',
    tableau: "Au bout de la ligne du bus, il n'y a pas de résistance."
  },
  "Fonction de sécurité vent normale (seuil de l'anémomètre réglé trop bas)": {
    voyant: 'La centrale affiche « alarme vent ».',
    reglage: 'Le seuil de vent a été réglé à la mise en service.'
  },
  "Le nouveau driver DALI n'est pas adressé ni affecté à son groupe": {
    voyant: "Le luminaire s'allume à fond à la mise sous tension, puis ne réagit plus.",
    reglage: "Le luminaire a été remplacé, rien n'a été paramétré."
  },
  "Bouilloire en défaut d'isolement": { plaque: 'Bouilloire de 12 ans.', seul: 'Seulement la bouilloire.' },
  'Guirlande lumineuse extérieure abîmée': {
    cable: 'Le câble de la guirlande est fendu près de la fiche.',
    branche: 'Elle est branchée sur une rallonge posée dans la haie.'
  },
  "Rallonge posée dans l'herbe mouillée : défaut d'isolement": {
    cable: 'La rallonge est entaillée près de la fiche.',
    branche: "La prise de la rallonge est posée dans l'herbe."
  },
  "Pompe d'aquarium en défaut d'isolement": {
    seul: "Seulement quand l'aquarium est branché.",
    cable: "Le fil du chauffage d'aquarium est craquelé."
  },
  "Résistance du chauffe-eau en défaut d'isolement": {
    plaque: 'Chauffe-eau 200 L, 15 ans.',
    test: 'Oui, le bouton test le fait sauter.'
  },
  'Vis plantée dans un câble : la phase touche la terre': {
    cable: "On ne voit rien, c'est dans le mur.",
    tableau: 'Le différentiel est baissé, il refuse de remonter.'
  },
  'Plaque à induction sur un différentiel de type AC': {
    plaque: 'Plaque 7 400 W ; la notice demande un différentiel de type A.'
  },
  "Pompe de relevage immergée en défaut d'isolement": {
    cable: 'Le câble de la pompe frotte contre le béton du puisard.',
    seul: 'Seulement quand la pompe tourne.'
  },
  'Résistance de dégivrage du congélateur en défaut': {
    plaque: 'Congélateur « No Frost », 10 ans.',
    seul: 'Seulement la nuit, quand presque rien ne tourne.'
  },
  "Différentiel trop sensible avec l'âge (déclenche bien en dessous de 30 mA)": {
    tableau: "Rien d'anormal, mais le différentiel est vieux.",
    plaque: 'Marqué 30 mA, il a 25 ans.'
  },
  'Pas de sélectivité : le différentiel de tête 300 mA saute pour un défaut en aval': {
    plaque: 'En tête : 300 mA, sans lettre S.',
    seul: "N'importe quel appareil en défaut coupe tout."
  },
  "Radiateur d'appoint sur un circuit déjà chargé : surcharge": {
    plaque: 'Le radiateur fait 2 000 W.',
    tableau: 'Le disjoncteur « prises chambres » est marqué 16 A.'
  },
  'Ampoule qui grille en claquant : court-circuit bref': {
    lampe: 'Avec une ampoule neuve, ça marche.',
    tableau: 'Le disjoncteur « éclairage » était baissé.'
  },
  'Sèche-cheveux en court-circuit': {
    tableau: 'Le disjoncteur de la salle de bains est baissé.',
    plaque: 'Sèche-cheveux 2 000 W, très ancien.'
  },
  'Four et lave-vaisselle sur le même circuit de prises': {
    tableau: 'Le disjoncteur des prises de la cuisine saute.',
    plaque: 'Four 3 000 W, lave-vaisselle 2 000 W.'
  },
  'Four défectueux : court-circuit à la mise en chauffe': {
    tableau: 'Le disjoncteur « four » est baissé.',
    autre: 'Le reste de la cuisine marche.'
  },
  "Disjoncteur courbe B au démarrage d'un compresseur": {
    plaque: 'Compresseur 2,2 kW.',
    autre: 'Sur la prise du garage, qui a un autre disjoncteur, il démarre.'
  },
  'Disjoncteur fatigué qui chauffe': {
    plaque: 'Disjoncteur 16 A.',
    lampe: "La prise marche, c'est le disjoncteur qui coupe."
  },
  'Disjoncteur trop gros sur un câble trop fin : le câble chauffe': {
    cable: 'Le câble près de la prise est ramolli.',
    plaque: 'Sur la gaine du câble : 1,5 mm².'
  },
  "Disjoncteur de branchement réglé trop bas après changement d'abonnement": {
    linky: 'Le Linky affiche bien 9 kVA.',
    seul: 'Plusieurs gros appareils, comme avant.'
  },
  'Interrupteur général du tableau abaissé': { lampe: 'Aucune prise ne marche.' },
  'Coupure pour travaux sur le réseau, prévue par Enedis': {
    tableau: 'Tout est levé.',
    lampe: 'Aucune prise ne marche.'
  },
  'Logement sans contrat : compteur Linky coupé à distance': {
    tableau: 'Tout est levé.',
    lampe: 'Aucune prise ne marche.'
  },
  'Fusible de branchement fondu (côté Enedis)': {
    tableau: "Tout est levé, rien n'a sauté.",
    lampe: 'Aucune prise ne marche.'
  },
  'Disjoncteur de branchement différentiel 500 mA déclenché par un gros défaut': {
    tableau: "Les petits disjoncteurs sont levés, c'est le gros près du compteur.",
    cable: "Le câble vers l'abri de jardin est vieux et fendu.",
    test: 'Les boutons test des différentiels fonctionnent.'
  },
  "Perte d'une phase sur un branchement triphasé": {
    tableau: 'Le disjoncteur de branchement est levé.',
    lampe: 'Avec une lampe, certaines prises ne donnent rien.'
  },
  'Neutre coupé sur le réseau : surtension chez plusieurs abonnés': {
    tableau: "Rien n'a sauté.",
    linky: 'Le compteur affiche une tension anormale sur une phase.'
  },
  'Ampoule mal vissée dans sa douille': {
    lampe: "L'ampoule marche dans une autre lampe.",
    branche: 'En la revissant à fond, ça va mieux.'
  },
  'Minuterie réglée trop courte': {
    tableau: 'La minuterie a une molette réglée presque au minimum.',
    reglage: "L'électricien a changé la minuterie."
  },
  'Tube fluorescent ou starter en fin de vie': {
    marche: "L'interrupteur est bien allumé.",
    plaque: 'Tube de 120 cm avec un starter.'
  },
  'Interrupteur cassé': {
    lampe: "L'ampoule marche ailleurs.",
    tableau: 'Le disjoncteur éclairage est levé.'
  },
  'Driver de spot LED hors service': {
    lampe: 'Avec une ampoule neuve, pareil.',
    plaque: 'Spot LED 12 V avec un petit boîtier.'
  },
  "Projecteur extérieur rempli d'eau": {
    cable: "La boîte de connexion du projecteur est pleine d'eau.",
    lampe: "L'ampoule du projecteur est intégrée, on ne peut pas la changer."
  },
  "Horloge d'éclairage déréglée après le changement d'heure": {
    reglage: "Personne n'a touché l'horloge.",
    voyant: "L'écran de l'horloge affiche une heure de plus."
  },
  'BAES dont la batterie est en fin de vie': {
    tableau: 'Le circuit des blocs de secours est bien alimenté.',
    plaque: "BAES de 6 ans, batterie d'origine."
  },
  'Va-et-vient mal raccordé : navettes et commun inversés': {
    tableau: "Rien d'anormal.",
    cable: 'Aux interrupteurs, il y a trois fils ; on les a remis un peu au hasard.'
  },
  'Télérupteur bloqué mécaniquement en position fermée': {
    marche: 'Les poussoirs font bien « clic ».',
    seul: 'Seulement la lumière du couloir.',
    lampe: "Les ampoules marchent, c'est l'extinction qui ne se fait plus."
  },
  'Transformateur des spots 12 V surchargé': {
    plaque: 'Transformateur 60 VA, et maintenant 5 spots de 20 W.',
    tableau: "Le disjoncteur de l'éclairage est levé."
  },
  'Chute de tension : les lampes baissent quand un gros appareil démarre': {
    lampe: 'Une lampe branchée baisse aussi au démarrage de la pompe.',
    plaque: "Pompe de 1 500 W au bout d'un long câble."
  },
  'Disjoncteur du chauffe-eau déclenché': {
    marche: 'Le contacteur est sur Auto.',
    plaque: 'Chauffe-eau 200 L.'
  },
  'Thermostat du chauffe-eau réglé trop bas': {
    plaque: 'La molette du thermostat est sur 40 °C.',
    reglage: 'Le technicien a touché la molette sous le capot.'
  },
  'Groupe de sécurité qui fuit (soupape usée)': {
    plaque: "Groupe de sécurité d'origine.",
    tableau: "Rien d'anormal au tableau."
  },
  'Ballon entartré : chauffe lente et bruits': {
    tableau: "Rien d'anormal au tableau.",
    plaque: 'Chauffe-eau 200 L, région calcaire.'
  },
  'Anode en titane (ACI) non alimentée en permanence': {
    tableau: 'Une prise programmable alimente le chauffe-eau.',
    plaque: "Sur l'étiquette : anode titane ACI."
  },
  'Thermostat du radiateur réglé au minimum': {
    plaque: 'Radiateur 1 500 W.',
    tableau: 'Le disjoncteur du chauffage est levé.'
  },
  'Programmateur fil pilote resté sur hors-gel': {
    reglage: "J'avais mis le mode vacances avant de partir.",
    voyant: 'Les voyants des radiateurs sont allumés.'
  },
  'Résistance de convecteur coupée': {
    tableau: 'Le disjoncteur du chauffage est levé.',
    plaque: 'Convecteur 1 000 W.'
  },
  'Fil pilote coupé : un radiateur reste en confort permanent': {
    tableau: 'Le programmateur affiche bien « éco » la nuit.',
    cable: "Dans la boîte derrière ce radiateur, le fil noir n'est raccordé à rien."
  },
  'Délesteur réglé trop bas : le chauffage est coupé trop souvent': {
    voyant: "Les voyants du délesteur s'allument quand on cuisine.",
    linky: 'Le Linky affiche à peine 6 kVA consommés quand ça coupe.'
  },
  'Radiateur qui chauffe en permanence : thermostat bloqué': {
    tableau: "Rien d'anormal au tableau.",
    plaque: 'Radiateur de 15 ans.'
  },
  'Pompe à chaleur en sécurité (unité extérieure en givre)': {
    tableau: 'Le disjoncteur de la PAC est levé.',
    branche: "Les câbles de l'unité extérieure sont bien en place."
  },
  'Sonde de régulation du plancher chauffant hors service': {
    tableau: 'Le disjoncteur du plancher est levé.',
    cable: 'Le câble de la sonde passe sous le carrelage refait.'
  },
  'Courroie qui patine': { marche: 'Le moteur tourne bien.', tableau: "Rien d'anormal au tableau." },
  'Roulements de moteur usés': { plaque: 'Moteur de 12 ans, jamais révisé.', tableau: "Rien n'a sauté." },
  'Pompe bloquée par des débris : protection thermique du moteur': {
    plaque: 'Pompe 0,75 kW, protection thermique intégrée.',
    tableau: 'Le disjoncteur de la pompe est levé.'
  },
  'Condensateur de démarrage hors service (moteur monophasé)': {
    plaque: 'Moteur monophasé 230 V avec un condensateur de 20 µF.',
    tableau: "Le disjoncteur finit par sauter s'il ronfle trop longtemps."
  },
  "Moteur couplé en triangle au lieu d'étoile": {
    plaque: 'Plaque du moteur : 230 V triangle / 400 V étoile.',
    voyant: "Le voyant « défaut thermique » s'allume."
  },
  "Rampe d'accélération trop courte : le variateur se met en défaut": {
    tableau: 'Le disjoncteur du variateur est levé.',
    plaque: 'Variateur 4 kW pour un moteur de 4 kW.'
  },
  "Arrêt d'urgence resté enfoncé": {
    marche: 'Le sélecteur est sur marche.',
    seul: 'Seulement cette machine.'
  },
  'Fusible du circuit de commande fondu': {
    marche: 'Le sectionneur est sur ON.',
    cable: "Un fil de commande frotte sur la carcasse, l'isolant est coupé."
  },
  'Bouton arrêt (contact NF) coupé': {
    tableau: "Le contacteur ne colle pas quand j'appuie sur Marche.",
    marche: 'Le sectionneur est sur ON.'
  },
  'Relais thermique réglé trop bas': {
    voyant: "Le voyant « défaut thermique » s'allume.",
    plaque: 'Plaque du moteur : 4,1 A.'
  },
  "Capteur inductif décalé : le convoyeur ne s'arrête plus": {
    tableau: "Rien d'anormal dans l'armoire.",
    cable: 'Le câble du capteur est intact.'
  },
  'Bobine de contacteur 24 V alimentée en 230 V': {
    plaque: 'Sur la bobine : 24 V AC.',
    mouv: 'Le moteur ne démarre pas du tout.'
  },
  'Automate en STOP après une coupure (pile de sauvegarde vide)': {
    tableau: "L'armoire est alimentée, les disjoncteurs sont levés.",
    marche: 'Le sélecteur est en automatique.'
  },
  'Prise commandée par un interrupteur': {
    lampe: "Avec une lampe : la prise ne marche que si l'interrupteur est allumé.",
    tableau: "Rien n'a sauté."
  },
  'Multiprises en cascade surchargées': {
    plaque: 'Le radiateur fait 2 000 W, la bouilloire 2 200 W.',
    branche: "Trois multiprises branchées l'une dans l'autre."
  },
  'Prise détachée du mur (griffes desserrées)': {
    branche: "Les fils derrière la prise ont l'air tirés.",
    lampe: 'La prise marche encore.'
  },
  'Rallonge enroulée sur son touret qui chauffe': {
    plaque: 'Rallonge de 25 m, 1,5 mm².',
    branche: 'Le câble est resté enroulé sur le touret.'
  },
  'Pile du bouton de sonnette sans fil vide': {
    branche: 'Le carillon est bien branché dans la maison.',
    lampe: "Le carillon s'allume quand on appuie sur son bouton test."
  },
  'Détecteur de fumée qui bipe : pile faible': {
    plaque: 'Détecteur avec pile 9 V remplaçable.',
    marche: "Il n'y a pas d'interrupteur."
  },
  "VMC à l'arrêt : disjoncteur de la VMC déclenché": {
    marche: "L'interrupteur de la VMC dans la cuisine est sur marche.",
    voyant: 'Aucun voyant.'
  },
  'Cellules photoélectriques du portail masquées': {
    branche: "Les cellules ont des toiles d'araignée et des feuilles.",
    tableau: 'Le disjoncteur du portail est levé.'
  },
  'Télécommande du portail : pile vide': {
    marche: 'Le portail est bien alimenté, le bouton mural marche.',
    branche: "Rien n'est débranché."
  },
  "Alimentation de l'interphone hors service": {
    branche: "Les fils de l'interphone sont bien en place.",
    voyant: "Le combiné n'a plus de voyant."
  },
  'Volet roulant radio qui a perdu ses fins de course': {
    tableau: "Rien d'anormal au tableau.",
    marche: "L'inverseur et la télécommande répondent."
  },
  'Chaudière en défaut : phase et neutre inversés sur son alimentation': {
    tableau: "Rien n'a sauté.",
    plaque: 'Chaudière gaz à condensation, notice : « respecter la polarité phase/neutre ».'
  },
  'Câble de recharge mal enfoncé ou non verrouillé': {
    branche: "Le câble n'était pas enfoncé jusqu'au bout.",
    tableau: 'Tout est levé.'
  },
  'Charge programmée en heures creuses': {
    tableau: 'Tout est levé.',
    reglage: 'Mon fils a réglé la voiture pour les heures creuses.'
  },
  'Disjoncteur de la borne déclenché': {
    branche: 'La borne est bien raccordée.',
    marche: "Pas d'interrupteur sur la borne."
  },
  'Borne en surchauffe dans un garage chaud : puissance réduite': {
    tableau: 'Tout est levé.',
    plaque: 'Borne 7,4 kW, garage plein sud.'
  },
  'Délestage dynamique mal configuré (pince de mesure mal placée)': {
    tableau: "Une pince est fixée sur un câble du tableau, pas sur l'arrivée.",
    plaque: 'Borne 11 kW.'
  },
  'Onduleur éteint la nuit (fonctionnement normal)': {
    tableau: 'Tout est levé.',
    linky: "Le Linky n'indique pas d'injection, c'est la nuit."
  },
  'Panneaux couverts de neige ou de saleté': {
    tableau: 'Tout est levé.',
    linky: "Le Linky indique très peu d'injection."
  },
  "L'onduleur a perdu le wifi : la supervision n'affiche plus rien": {
    branche: "L'onduleur est bien raccordé.",
    tableau: 'Tout est levé.'
  },
  "Micro-onduleur d'un panneau hors service": {
    tableau: 'Tout est levé.',
    linky: "Le Linky indique un peu moins d'injection que d'habitude."
  },
  'Parafoudre DC en fin de vie': {
    cable: "Les câbles ont l'air en bon état.",
    linky: "Le Linky indique de l'injection normale."
  },
  "Pince d'autoconsommation montée à l'envers": {
    tableau: "La pince est fixée sur le câble d'arrivée.",
    plaque: 'Routeur solaire installé le mois dernier.'
  },
  'Pile du thermostat sans fil vide': {
    tableau: 'Le disjoncteur de la chaudière est levé.',
    branche: "Le récepteur près de la chaudière a l'air bien branché."
  },
  "Programmation horaire pas mise à jour au changement d'heure": {
    reglage: "Personne n'a touché la programmation.",
    tableau: 'Le superviseur est sous tension.'
  },
  "Passerelle IP éteinte : l'appli ne commande plus rien": {
    branche: 'Le câble réseau de la passerelle est débranché derrière le meuble.',
    tableau: 'La passerelle a bien son alimentation.'
  },
  'Sonde de température extérieure placée au soleil': {
    voyant: "La régulation affiche 18 °C dehors alors qu'il fait 5 °C.",
    reglage: "Rien n'a changé dans les réglages."
  },
  'Deux équipements avec la même adresse sur le bus': {
    voyant: 'Le logiciel indique deux équipements à la même adresse.',
    tableau: "Rien d'anormal dans l'armoire."
  },
  'Antenne TV désorientée après une tempête': {
    branche: 'Les câbles des télés sont bien branchés.',
    voyant: "La télé indique « aucun signal » sur certaines chaînes, pixelisé sur d'autres."
  },
  'Prise RJ45 non raccordée au coffret (brassage absent)': {
    branche: 'La prise est bien branchée côté ordinateur.',
    seul: 'Seulement la prise du bureau.'
  },
  'Répartiteur TV ou amplificateur sans alimentation': {
    branche: "Le petit boîtier n'est plus branché sur la prise du coffret.",
    tableau: 'Le coffret de communication est sous tension.'
  },
  'Paire mal sertie : le réseau plafonne à 100 Mbit/s': {
    branche: 'Le câble est bien branché.',
    cable: "Le câble n'a pas l'air abîmé."
  },
  'Box internet éteinte (multiprise coupée)': {
    branche: 'La box est branchée sur la multiprise, interrupteur éteint.',
    tableau: "Rien n'a sauté."
  },
  'Câble coaxial écrasé derrière un meuble': {
    cable: "Le câble est écrasé et plié derrière l'armoire.",
    branche: 'Les fiches sont bien enfoncées.'
  },
  'Obturateurs de la prise bloqués (sécurité enfant)': {
    lampe: 'Avec une ancienne fiche, ça bloque aussi.',
    branche: 'Je force un peu sur la fiche, ça ne rentre pas.'
  },
  "Fiche d'appareil abîmée qui chauffe la prise": {
    branche: 'La fiche du radiateur a une broche noircie.',
    plaque: 'Radiateur de 2 000 W.'
  },
  'Terre non raccordée dans la prise': {
    tableau: "Rien n'a sauté.",
    lampe: 'Une lampe marche sur cette prise.'
  },
  'Condensateur permanent affaibli : moteur qui tourne lentement': {
    plaque: 'Moteur avec un condensateur de 8 µF.',
    tableau: "Rien n'a sauté."
  },
  'Sécurité de carter ouvert : la machine refuse de démarrer': {
    marche: 'Le sélecteur est sur marche.',
    tableau: "L'armoire est alimentée."
  },
  'Badge RFID non reconnu par la borne': {
    tableau: 'Tout est levé.',
    reglage: 'La borne demande un badge pour chaque recharge.'
  },
  "Limitation d'injection paramétrée à zéro": {
    tableau: 'Tout est levé.',
    reglage: "L'installateur a réglé l'onduleur au démarrage."
  },
  'Mauvaise localisation dans la domotique : volets fermés trop tôt': {
    voyant: "L'appli affiche Paris, mais on habite à Brest.",
    tableau: "Rien d'anormal."
  },
  'Sécurité de porte du lave-linge défaillante': {
    marche: "Le programme démarre, puis s'arrête aussitôt.",
    branche: 'La fiche est bien branchée.'
  },
  'Un seul différentiel pour toute la maison': {
    test: 'Le bouton test coupe toute la maison.',
    plaque: 'Un seul différentiel 30 mA, 63 A.'
  },
  'Détecteur de présence 2 fils : LED qui clignotent faiblement': {
    plaque: 'Le détecteur est marqué « 2 fils, sans neutre ».',
    lampe: 'Avec une vieille ampoule halogène, plus de clignotement.'
  }
};

// Pannes de câbles débranchés, desserrés ou rongés
const DCASES4 = [
  D(
    'div',
    1,
    'Fiche du réfrigérateur à moitié sortie de la prise',
    "En poussant le frigo, la fiche s'est à moitié débranchée : il n'est plus alimenté.",
    "Rebrancher correctement la fiche, laisser un peu d'espace derrière le frigo.",
    [
      'Bonjour, mon frigo ne fait plus de bruit et il devient tiède.',
      "Allô, le réfrigérateur s'est arrêté, rien n'a sauté."
    ],
    {
      branche: 'La fiche était à moitié sortie derrière le frigo !',
      seul: 'Seulement le frigo.',
      lampe: 'Avec une lampe, la prise marche.',
      quoi: "Rien n'a sauté.",
      travaux: 'On a fait le ménage derrière les meubles hier.'
    }
  ),
  D(
    'lum',
    2,
    'Fil sorti de son domino dans le plafonnier',
    "Un conducteur mal serré dans la connexion du plafonnier s'est libéré : la lampe ne s'allume plus.",
    'Couper le circuit, refaire la connexion avec une borne automatique ou un DCL.',
    [
      "Bonjour, le plafonnier du salon ne s'allume plus, les autres oui.",
      "Allô, depuis qu'on a repeint, une lumière ne marche plus."
    ],
    {
      lumiere: 'Seulement le plafonnier, les autres lumières marchent.',
      cable: 'Dans le plafonnier, un fil est sorti de son domino.',
      travaux: 'On a repeint le plafond et décroché le lustre.',
      lampe: "L'ampoule marche dans une autre lampe.",
      tableau: 'Le disjoncteur éclairage est levé.'
    }
  ),
  D(
    'disj',
    3,
    'Câble rongé par des rongeurs dans les combles : court-circuit',
    "Des souris ou une fouine ont grignoté l'isolant d'un câble dans les combles : les conducteurs se touchent et le disjoncteur coupe.",
    'Couper le circuit, remplacer le tronçon abîmé sous conduit, traiter la présence des rongeurs.',
    [
      "Bonjour, les lumières de l'étage ne marchent plus et le disjoncteur redescend.",
      'Allô, un disjoncteur saute dès que je le remonte.'
    ],
    {
      animaux: 'On entend des grattements dans le grenier la nuit.',
      cable: 'Dans les combles, un câble est rongé, on voit le cuivre.',
      quoi: "Le disjoncteur de l'éclairage de l'étage.",
      reset: 'Il redescend aussitôt.',
      zone: "Seulement les lumières de l'étage."
    }
  ),
  D(
    'div',
    2,
    'Connecteur du moteur de volet débranché après des travaux',
    'En refaisant le caisson, le connecteur du moteur a été débranché : le volet ne reçoit plus rien.',
    'Rebrancher le connecteur du moteur dans le caisson et tester les deux sens.',
    [
      'Bonjour, un volet roulant ne bouge plus du tout.',
      'Allô, depuis les travaux, le volet de la chambre est bloqué.'
    ],
    {
      mouv: 'Le volet ne bouge pas du tout, aucun bruit.',
      travaux: 'Le plaquiste a refait le caisson du volet.',
      branche: 'Dans le caisson, la fiche du moteur pend débranchée.',
      autre: 'Les autres volets marchent.',
      tableau: 'Le disjoncteur des volets est levé.'
    }
  ),
  D(
    'chauf',
    3,
    'Câble de la sonde extérieure arraché',
    "La sonde extérieure n'est plus reliée : la régulation ne connaît plus la température dehors et passe en mode secours.",
    'Refaire la liaison de la sonde, vérifier sa valeur ohmique, la protéger.',
    [
      'Bonjour, la chaudière affiche une erreur et chauffe bizarrement.',
      'Allô, le chauffage est soit trop fort, soit trop faible depuis quelques jours.'
    ],
    {
      voyant: "L'écran de la chaudière affiche « défaut sonde extérieure ».",
      travaux: 'Le jardinier a taillé la haie près du mur.',
      branche: 'Le petit câble de la sonde au mur pend, il est arraché.',
      exterieur: 'Une petite sonde sur le mur nord.',
      reglage: "Personne n'a touché aux réglages."
    }
  ),
  D(
    'com',
    1,
    'Câble réseau débranché derrière le meuble',
    "En faisant le ménage, le câble Ethernet entre la box et l'ordinateur ou le switch a été débranché.",
    "Rebrancher le câble jusqu'au clic ; vérifier les voyants de la prise réseau.",
    [
      "Bonjour, l'ordinateur du bureau n'a plus internet, le wifi marche.",
      'Allô, plus de réseau sur le PC fixe depuis ce matin.'
    ],
    {
      branche: 'Le câble de la box vers le switch était débranché.',
      autre: 'En wifi, ça marche.',
      voyant: "Le voyant de la prise réseau de l'ordinateur est éteint.",
      travaux: 'On a fait le ménage hier.',
      seul: 'Seulement le PC fixe.'
    }
  )
];

(() => {
  for (const c of DCASES) {
    const extra = DQ_CASE2[c.diag];
    if (extra) for (const k in extra) if (!(k in c.a)) c.a[k] = extra[k];
  }
  const miss = Object.keys(DQ_CASE2).filter(d => !DCASES.some(c => c.diag === d));
  if (miss.length) console.warn('Diagnostic : cas introuvables', miss);
  const ci0 = DCASES.length;
  DCASES.push(...DCASES4);
  DCASES4.forEach((c, i) => c.calls.forEach((call, k) => DSC.push({ ci: ci0 + i, k, call })));
  // contrôle : chaque indice a un intitulé et appartient à un groupe
  const all = DQ_GROUPS.flatMap(g => g[1]);
  const lost = DQ.map(q => q[0]).filter(k => !all.includes(k) || !DQS[k]);
  if (lost.length) console.warn('Diagnostic : indices hors groupe', lost);
})();

/**
 * Méthode de calcul affichée dans les corrections
 *
 * METH : une phrase par type de calcul (clé de GENS). Pour les autres calculs, FSYM explique les lettres de la formule.
 */

const METH = {
  ohm: "On connaît deux des trois grandeurs de la loi d'Ohm, U = R × I. On isole celle que l'on cherche, on remplace par les nombres en V, Ω et A, puis on écrit l'unité.",
  serie:
    'Un seul chemin pour le courant : il traverse toutes les résistances, leurs effets s’ajoutent. Le total est plus grand que la plus grande.',
  para: 'Plusieurs chemins : le courant passe plus facilement. Pour deux résistances, produit divisé par somme. Vérification : le résultat est plus petit que la plus petite.',
  conv: 'k = × 1 000, M = × 1 000 000, m = ÷ 1 000. Vers une unité plus petite, le nombre grandit ; vers une unité plus grande, il diminue.',
  resistivite:
    'On prend la longueur aller ET retour, car le courant parcourt les deux fils. Longueur au-dessus, section en dessous : un câble gros et court résiste peu.',
  pui: 'Puissance = tension × courant. Un appareil qui chauffe a un cos φ de 1 : rien d’autre à multiplier.',
  courantP:
    'On part de P = U × I et on divise par U. Mets d’abord la puissance en watts : 1 kW = 1 000 W. Ce courant sert ensuite à choisir le disjoncteur.',
  energie:
    'L’énergie dépend de la durée. On convertit les watts en kilowatts (÷ 1 000) et les minutes en heures (÷ 60), puis on multiplie.',
  cout: 'Coût = nombre de kWh × prix d’un kWh. L’abonnement s’ajoute à part.',
  rendement:
    'Rendement = ce qui est utile ÷ ce qui est consommé. Il est toujours inférieur à 100 % : si tu trouves plus, tu as inversé la division.',
  joule:
    'Seul le courant est au carré. Calcule d’abord I × I, puis multiplie par la résistance. Cette puissance part en chaleur dans le câble.',
  crete:
    'La valeur affichée par le voltmètre est la valeur efficace. La crête est √2 fois plus grande, soit environ 41 % de plus.',
  periode:
    'La période est la durée d’un cycle : l’inverse de la fréquence. Le résultat est en secondes : on multiplie par 1 000 pour des millisecondes.',
  cosphi:
    'U × I donne la puissance apparente en VA. Le cos φ retire la part réactive : il reste les watts vraiment utilisés.',
  tri: 'En triphasé, U est la tension entre phases (400 V) et I le courant dans un fil. Les trois phases se combinent par √3 ≈ 1,732.',
  triV: 'Tension simple V : phase-neutre. Tension composée U : phase-phase. On passe de V à U en multipliant par √3, et l’inverse en divisant.',
  contin:
    'On compte l’aller et le retour, puis R = ρ × L / S. La mesure doit être proche de ce calcul : un écart important révèle une mauvaise connexion.',
  isolR:
    'Compare toujours la mesure à la limite de 0,5 MΩ. Au-dessus : l’isolant est bon. En dessous : on ne met pas sous tension et on cherche le défaut.',
  echelle:
    'Au 1/50, la réalité est 50 fois plus grande que le plan. On multiplie par l’échelle, puis on passe les centimètres en mètres (÷ 100).',
  calibreDj:
    'Le disjoncteur protège le câble : son calibre ne doit jamais dépasser ce que le câble supporte. Une section plus grosse que nécessaire est permise, jamais l’inverse.',
  chute:
    'Quatre temps : la formule en volts, le remplacement par les nombres, la division par 230 pour le pourcentage, puis la comparaison avec la limite.',
  sectionChoix:
    'On regarde le nombre de points et leur usage, on en déduit le calibre, puis la section qui supporte ce calibre.',
  nbId: 'On divise le nombre de circuits par 8, on arrondit toujours au-dessus, et on garde au moins 2 différentiels.',
  prisesCircuit:
    'On divise le nombre de prises par le maximum autorisé sur un circuit et on arrondit toujours au-dessus : un « demi-circuit » n’existe pas.',
  vitesse:
    'f / p donne des tours par seconde ; × 60 donne des tours par minute. Le moteur réel tourne un peu moins vite : c’est le glissement.',
  thermique:
    'Deux étapes. La plaque donne la puissance utile : on divise par le rendement pour la puissance absorbée. Ensuite, on tire le courant de P = √3 × U × I × cos φ.',
  contact:
    'Le corps se comporte comme une résistance : I = U / R. On compare ensuite le courant en milliampères aux seuils : 10 mA (muscles bloqués), 30 mA (respiration), 75 mA (cœur).',
  pv: 'Le productible est l’énergie donnée par chaque kWc en un an. On le multiplie par la puissance installée.',
  eco: 'On cherche d’abord les watts économisés par lampe, puis pour toutes, puis l’énergie sur l’année en kWh, et enfin les euros.',
  bruit:
    'On place la valeur par rapport aux trois seuils. Chaque hausse de 3 dB double l’énergie du bruit : 88 dB(A) fatiguent l’oreille deux fois plus vite que 85.',
  pct: 'Ajouter t % revient à multiplier par 1 + t/100. TVA de 20 % : × 1,20 ; 10 % : × 1,10 ; 5,5 % : × 1,055.',
  regle3:
    'On passe par l’unité : combien coûte 1 mètre ? Puis on multiplie par la quantité voulue. Le produit en croix fait les deux d’un coup.',
  aire: 'On utilise le diamètre en mm, élevé au carré, et on divise par 4. Le résultat est en mm² : on reconnaît souvent une section normalisée.',
  pytha:
    'Dans un triangle rectangle : on met les deux côtés au carré, on additionne, puis on prend la racine. L’échelle est l’hypoténuse, le plus long côté.',
  convL:
    'Des heures aux minutes : × 60. Des minutes aux heures : ÷ 60. Attention, 1,5 h veut dire 1 h 30, pas 1 h 50.',
  poids:
    'La masse est en kilogrammes, le poids en newtons. On multiplie la masse par g, environ 9,8 N/kg sur Terre.',
  moy: 'On additionne toutes les valeurs, puis on divise par leur nombre. Avec des coefficients, on multiplierait d’abord chaque note par le sien.',
  idCal:
    'Le différentiel ne se protège pas seul contre la surcharge : son calibre doit être au moins égal au réglage de l’appareil placé au-dessus. Valeurs courantes : 40 A et 63 A.',
  idAval:
    'On sépare les charges longues (chauffage, eau chaude, recharge : coefficient 1) des autres (0,5), on additionne, puis on prend le calibre normalisé juste au-dessus.',
  modules:
    'Réserve = nombre total de modules × 0,20. On arrondit au-dessus, car on ne peut pas laisser une fraction de module.',
  prisesPiece:
    'On cherche la pièce dans le tableau de la norme, on regarde sa surface, et on arrondit au-dessus quand il y a une prise par tranche.',
  sdbVol:
    'Demande-toi à quelle distance est l’eau. Volume 0 : dans la baignoire. Volume 1 : au-dessus. Volume 2 : 60 cm autour. Plus on est proche, plus le matériel doit être protégé.',
  conformite:
    'Trois vérifications : le calibre convient-il à la section ? Le nombre de points est-il sous le maximum ? Le circuit doit-il être spécialisé ? Une seule réponse mauvaise suffit.',
  diagGen:
    'Regarde d’abord QUI a déclenché (différentiel = fuite, disjoncteur = trop de courant), puis QUAND (tout de suite, après un temps, sous la pluie).',
  mesureGen:
    'Compare avec une prise saine : L-N 230 V, L-PE 230 V, N-PE proche de 0 V. La valeur qui s’écarte désigne le conducteur en défaut.',
  iMoteur:
    'C’est un repère de chantier pour vérifier un ordre de grandeur en 400 V. Pour régler une protection, on lit toujours la plaque.',
  aMcal:
    'Le fusible aM protège contre le court-circuit. On prend le calibre normalisé égal ou juste supérieur au courant nominal, avec un relais thermique pour la surcharge.',
  ac3: 'Un moteur se classe en AC-3. Le contacteur doit supporter au moins le courant nominal du moteur, dans la bonne tension.',
  thermiqueRange:
    'La plus grande tension va avec le plus petit courant. On choisit la valeur qui correspond au réseau, puis une plage de réglage qui la contient, de préférence vers le milieu.',
  cosRel:
    'On calcule deux fois le courant, avant et après, avec la même puissance. Un meilleur cos φ donne moins de courant pour le même travail.',
  dimSection:
    'On calcule la chute pour chaque section normalisée et on s’arrête à la première qui passe. Il faut aussi que cette section supporte le courant du disjoncteur.',
  ipCode:
    'On lit toujours les deux chiffres séparément : solides d’abord, eau ensuite. Un X remplace un chiffre non précisé.',
  lumen:
    'On divise la lumière produite (lm) par la puissance consommée (W). Plus le résultat est grand, meilleure est la lampe.',
  calibreMulti:
    'Le bon calibre est celui qui est juste au-dessus de la valeur attendue : assez grand pour ne pas saturer, assez petit pour rester précis.',
  pvVoc:
    'On calcule l’écart avec 25 °C, on le multiplie par le coefficient, puis on applique cette hausse à la tension de toute la chaîne. Le froid fait monter la tension.',
  pvNb: 'On prend le pire cas, la tension d’un module par grand froid, et on divise la tension maximale de l’onduleur par cette valeur. On arrondit en dessous pour ne jamais la dépasser.',
  pvAuto:
    'Autoconsommation : part de ma PRODUCTION que j’utilise. Autoproduction : part de ma CONSOMMATION que je produis. Même numérateur, dénominateur différent.',
  pvProd2: 'D’abord la puissance totale en kWc (÷ 1 000), puis multiplication par le productible du lieu.',
  pvStr:
    'En série, les tensions s’additionnent. En parallèle, ce sont les courants. On multiplie ensuite les deux totaux.',
  irveTemps:
    'On calcule l’énergie qui manque, on ajoute les pertes en divisant par le rendement, puis on divise par la puissance de charge.',
  irveI:
    'La puissance en watts, divisée par la tension. En triphasé, on diviserait encore par trois phases : I = P / (3 × 230).',
  irveCout:
    'On compte combien de fois 100 km sont parcourus, on multiplie par la consommation, puis par le prix du kWh.',
  irvePwm:
    'Règle du signal pilote : courant = rapport cyclique × 0,6. On retourne la formule pour trouver le rapport cyclique.',
  irveSec:
    '7,4 kW correspondent à 32 A. On choisit la section pour ce courant, puis on vérifie la chute de tension et la notice de la borne.',
  daliL:
    'On divise par 64 et on arrondit au-dessus : même un seul luminaire de trop oblige à créer une ligne.',
  knxAdr:
    'L’adresse se lit du plus grand au plus petit, comme une adresse postale : zone, ligne, participant.',
  gtbEco: 'Puissance totale en kW, multipliée par les heures inutiles sur l’année.',
  co2: 'On compare la mesure aux repères, puis on choisit l’action : rien, augmenter la ventilation, ou aérer franchement.',
  ohmPlus:
    'Le voltmètre lit la tension U, l’ampèremètre le courant I. Avec R, la loi d’Ohm donne toujours la troisième valeur.',
  seriePlus: 'En série, tout s’additionne, quel que soit le nombre d’éléments.',
  paraPlus:
    'On additionne les inverses, puis on inverse le résultat : la touche 1/x de la calculatrice fait les deux.',
  kirch:
    'Le courant ne disparaît pas : tout ce qui arrive à un nœud en repart. On retire donc ce que l’on connaît.',
  resistPlus:
    'Même longueur et même métal : seule la section change. On compare donc simplement les deux sections.',
  puiPlus:
    'Même formule, trois écritures : P = U × I, I = P / U, U = P / I. Choisis celle qui commence par ce que tu cherches.',
  energiePlus: 'Watts × heures = wattheures. On divise par 1 000 pour obtenir les kWh de la facture.',
  coutPlus:
    'Deux étapes : l’énergie en kWh, puis le prix. Pense à convertir les watts en kilowatts avant tout.',
  rendPlus:
    'La puissance utile est toujours plus petite que l’absorbée : on multiplie par le rendement écrit en décimal (90 % = 0,9).',
  altPlus:
    'On isole I dans P = √3 × U × I × cos φ. Calcule d’abord tout le dénominateur, puis fais une seule division.',
  chutePlus:
    'En triphasé équilibré, le coefficient est √3 et non 2, car le neutre ne transporte pas de courant.',
  pctPlus:
    'Pour retrouver le HT, on divise par 1,20. Retirer 20 % du TTC serait faux : les 20 % ont été calculés sur le HT.',
  xSection:
    'On traduit d’abord le pourcentage en volts, puis on isole S. On prend toujours la section normalisée égale ou supérieure.',
  xDuTri: 'Coefficient √3 en triphasé. Le pourcentage se calcule ici sur 400 V.',
  xMoteur: 'La plaque donne la puissance utile. On remonte à l’absorbée avec le rendement, puis au courant.',
  xGliss:
    'On calcule la vitesse du champ tournant, puis l’écart avec la vitesse réelle, en pourcentage de la première. Une valeur de 2 à 8 % est normale.',
  xQc: 'On passe du cos φ à la tangente, car c’est elle qui relie la puissance active à la réactive. La batterie fournit la différence.',
  xCorr:
    'On multiplie le courant du tableau par tous les facteurs de pose. Le calibre du disjoncteur doit rester sous le résultat.',
  xLux: 'Lux = lumens par m². On multiplie par la surface, on tient compte des pertes, puis on divise par le flux d’un luminaire et on arrondit au-dessus.',
  xRa: 'La tension de la masse ne doit pas dépasser 50 V quand le courant de déclenchement passe dans la terre. Pense à mettre les milliampères en ampères.',
  xDefaut:
    'Le courant de défaut traverse les deux prises de terre en série. La personne qui touche la masse est soumise à la tension aux bornes de RA.',
  xPvC: 'Écart de température × coefficient = hausse en pourcentage. On l’applique à la tension de toute la chaîne.',
  xBilan: 'Chaque groupe : nombre × puissance × simultanéité. On met tout en kW avant d’additionner.',
  xLong: 'On additionne toutes les longueurs, puis on multiplie par 1,10 pour les 10 % de marge.'
};
// lettres des formules, pour les calculs sans type
const FSYM = [
  [/\bU\s*[×=\/]|[×=\/]\s*U\b/, 'U : tension en volts'],
  [/\bI\s*[×=\/²]|[×=\/]\s*I\b/, 'I : courant en ampères'],
  [/\bR\s*[×=\/]|[×=\/]\s*R\b/, 'R : résistance en ohms'],
  [/\bP\s*[×=\/]|[×=\/]\s*P\b/, 'P : puissance en watts'],
  [/\bE\s*[×=\/]/, 'E : énergie en wattheures ou kWh'],
  [/ρ/, 'ρ : résistivité du métal'],
  [/\bL\s*[×=\/]|[×=\/]\s*L\b/, 'L : longueur en mètres'],
  [/\/\s*S\b|\bS\s*=/, 'S : section en mm²'],
  [/η/, 'η : rendement'],
  [/cos/, 'cos φ : facteur de puissance'],
  [/√3/, '√3 ≈ 1,732 en triphasé']
];
/** Phrase de méthode pour un calcul, ou ''. */
function methTxt(it) {
  if (it.g && METH[it.g]) return METH[it.g];
  if (it.k !== 'num') return '';
  const L = FSYM.filter(([re]) => re.test(it.x || '')).map(x => x[1]);
  return `Repère les valeurs données, vérifie leurs unités, écris la formule, puis remplace.${L.length ? ' ' + L.join(' ; ') + '.' : ''}`;
}

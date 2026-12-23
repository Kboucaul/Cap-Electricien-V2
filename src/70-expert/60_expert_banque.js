/**
 * Niveau Expert — banque de questions
 *
 * Questions de raisonnement et de pratique, au-dessus du niveau des modules, rangées en 12 domaines.
 * Elles ont leur propre suivi (identifiants « x:… » dans S.items) et ne changent ni la jauge
 * des modules, ni l'ordre de l'Ascension.
 */

const XPB = [
  {
    id: 'prot',
    n: 'Protections et coordination',
    i: 'fuse',
    c: '#e65100',
    m: 'protections',
    ex: [
      q(
        'Quelle double condition garantit que le disjoncteur protège le câble contre les surcharges ?',
        ['Ib ≤ In ≤ Iz', 'In ≤ Ib ≤ Iz', 'Iz ≤ In ≤ Ib', 'Ib ≤ Iz ≤ In'],
        'Ib : courant d’emploi. In : calibre. Iz : courant admissible du câble dans ses conditions de pose. Le calibre se place toujours entre les deux.'
      ),
      q(
        'Un câble supporte 27 A seul. On le pose avec d’autres circuits : facteur de groupement 0,7. Quel est son nouveau courant admissible ?',
        ['18,9 A', '38,6 A', '27 A', '20 A'],
        'Iz = 27 × 0,7 = 18,9 A. Un disjoncteur 20 A ne le protégerait plus : il faut un calibre inférieur ou une section supérieure.'
      ),
      q(
        'Au point d’installation, le courant de court-circuit présumé est de 5,2 kA. Quel pouvoir de coupure choisir ?',
        ['6 kA', '3 kA', '4,5 kA', '5 kA'],
        'Le pouvoir de coupure doit être supérieur ou égal au courant de court-circuit présumé à cet endroit.'
      ),
      q(
        'Deux disjoncteurs en série déclenchent ensemble sur un court-circuit en bout de ligne. Que manque-t-il ?',
        ['La sélectivité', 'Le pouvoir de coupure', 'La terre', 'La filiation'],
        'La sélectivité fait couper seulement l’appareil situé juste en amont du défaut.'
      ),
      q(
        'La filiation (coordination) entre deux disjoncteurs permet :',
        [
          'D’installer en aval un appareil de pouvoir de coupure plus faible, selon le fabricant',
          'De supprimer le différentiel si les deux disjoncteurs sont de la même marque',
          'D’augmenter le calibre en aval sans changer la section du câble alimenté',
          'De regrouper deux circuits sur un disjoncteur si l’amont est assez puissant'
        ],
        'Le disjoncteur amont limite le courant et aide l’aval. C’est valable uniquement pour les associations testées par le fabricant.'
      ),
      q(
        'Un interrupteur différentiel 40 A alimente 5 disjoncteurs de 20 A et 16 A. Pourquoi peut-il être en danger ?',
        [
          'Il ne se protège pas lui-même contre les surcharges',
          'Il déclenche en surcharge avant les disjoncteurs',
          'Il ne supporte pas plus de trois disjoncteurs',
          'Il devient insensible aux fuites au-delà de 20 A'
        ],
        'Un interrupteur différentiel n’a ni bilame ni bobine : son calibre doit être choisi selon l’amont ou la somme pondérée des circuits aval.'
      ),
      q(
        'Pour obtenir la sélectivité avec un différentiel 30 mA en aval, l’appareil général 500 mA est :',
        [
          'De type S (sélectif), légèrement retardé',
          'De courbe D, moins sensible aux appels',
          'De type B, sensible au courant continu',
          'De même type que l’aval, mais instantané'
        ],
        'Il attend un peu : le 30 mA instantané a le temps de couper d’abord.'
      ),
      q(
        'Un parafoudre de tableau est arrivé en fin de vie. Comment le voit-on le plus souvent ?',
        ['Son voyant change de couleur', 'Le disjoncteur général saute', 'Les lampes clignotent', 'Il sonne'],
        'On remplace la cartouche ou l’appareil. Pendant ce temps, l’installation marche mais n’est plus protégée contre les surtensions.'
      ),
      q(
        'Pourquoi garder les fils du parafoudre le plus courts possible (repère : 50 cm au total) ?',
        [
          'Le fil ajoute une forte tension pendant le coup de foudre',
          'Un fil long ferait déclencher le différentiel à chaque orage',
          'La chute de tension à 50 Hz dépasserait les 3 % autorisés',
          'Le fil long limite trop le courant normal de l’installation'
        ],
        'Le courant de foudre varie très vite : l’inductance du fil crée une tension qui s’ajoute à celle du parafoudre.'
      ),
      q(
        'Quel disjoncteur choisir pour un transformateur dont l’appel de courant à la mise sous tension est très élevé ?',
        ['Courbe D', 'Courbe B', 'Courbe Z', 'Un calibre double en courbe B'],
        'La courbe D ne déclenche en magnétique qu’entre 10 et 20 In : elle laisse passer l’appel.'
      ),
      q(
        'Un disjoncteur C16 alimente une ligne très longue. Le court-circuit en bout de ligne ne fait que 70 A. Que risque-t-on ?',
        [
          'Le magnétique ne coupe pas : le câble chauffe jusqu’à la coupure thermique',
          'Rien : à 70 A, le magnétique d’un C16 coupe en quelques millisecondes',
          'Le différentiel voit le défaut et coupe à la place du disjoncteur',
          'La tension monte en bout de ligne et détruit les appareils branchés'
        ],
        'Le magnétique d’un C16 n’est garanti qu’à 160 A. Il faut une section plus forte ou une courbe B (80 A au maximum).'
      ),
      vf(
        'On peut remplacer un disjoncteur C16 par un C20 sur un circuit en 1,5 mm² si l’on raccourcit le câble.',
        false,
        'La longueur n’y change rien : 16 A est le maximum pour du 1,5 mm² en logement. C’est l’échauffement du câble qui est en jeu.'
      ),
      vf(
        'Un fusible gG protège à la fois contre les surcharges et les courts-circuits.',
        true,
        'gG = usage général. Le aM, lui, ne protège que contre les courts-circuits et s’associe à un relais thermique.'
      ),
      ord(
        'Remets dans l’ordre le choix d’une protection et d’un câble.',
        [
          'Calculer le courant d’emploi Ib',
          'Choisir le calibre In ≥ Ib',
          'Appliquer les facteurs de correction de pose',
          'Choisir une section dont Iz ≥ In',
          'Vérifier la chute de tension',
          'Vérifier le pouvoir de coupure et la coupure en bout de ligne'
        ],
        'C’est la démarche d’un bureau d’études, à refaire si une vérification échoue.'
      )
    ]
  },
  {
    id: 'cab',
    n: 'Câbles et canalisations',
    i: 'plug',
    c: '#6d4c41',
    m: 'cables',
    ex: [
      q(
        'Un câble de phase fait 25 mm² cuivre. Quelle section minimale pour le conducteur de protection du même câble ?',
        ['16 mm²', '25 mm²', '10 mm²', '6 mm²'],
        'Jusqu’à 16 mm² : PE = phase. De 16 à 35 mm² : PE = 16 mm². Au-delà : la moitié de la phase.'
      ),
      q(
        'Un circuit phase en 10 mm² : quelle section pour le PE ?',
        ['10 mm²', '6 mm²', '4 mm²', '16 mm²'],
        'Jusqu’à 16 mm², le PE a la même section que la phase.'
      ),
      q(
        'À quelle profondeur minimale enterre-t-on un câble sous fourreau, hors passage de véhicules ?',
        ['0,60 m', '0,20 m', '0,30 m', '1,50 m'],
        '0,60 m en terrain normal, 1 m sous une zone accessible aux véhicules.'
      ),
      q(
        'Tu croises une canalisation d’eau enterrée. Quelle distance minimale avec ton câble ?',
        ['0,20 m', '2 cm', '5 cm', '1 m'],
        '20 cm au minimum lors d’un croisement ou d’un voisinage avec les autres canalisations enterrées.'
      ),
      q(
        'Dans une goulotte avec du 230 V et du réseau informatique, tu places :',
        [
          'Chacun dans son compartiment',
          'Tout ensemble si c’est court',
          'Les câbles RJ45 autour du câble 230 V',
          'Un seul câble mélangé'
        ],
        'La séparation évite un contact accidentel et limite les perturbations.'
      ),
      q(
        'Un conduit a une section intérieure utile de 200 mm². Quelle surface maximale de conducteurs (isolant compris) y tirer ?',
        ['Environ 67 mm²', 'Environ 100 mm²', 'Environ 150 mm²', 'Environ 200 mm²'],
        'Règle du tiers : 200 / 3 ≈ 67 mm². On garde ainsi de la place pour tirer et pour évacuer la chaleur.'
      ),
      q(
        'Quel rayon de courbure minimal retenir pour un câble R2V rigide ?',
        [
          'Environ 6 fois son diamètre',
          'Environ 1 fois son diamètre',
          'Environ 2 fois son diamètre',
          'Environ 50 fois son diamètre'
        ],
        'Plus serré, on blesse l’isolant. La valeur exacte se lit dans la notice du câble.'
      ),
      q(
        'Pour une même intensité, une même longueur et une même chute de tension, un câble aluminium doit avoir une section :',
        [
          'Environ 1,6 fois plus grande',
          'Exactement identique',
          'Environ 1,6 fois plus petite',
          'Environ 10 fois plus grande'
        ],
        'L’aluminium est moins conducteur : ρ ≈ 0,036 à 0,037 contre 0,0225 Ω·mm²/m pour le cuivre en service.'
      ),
      q(
        'Tu raccordes de l’aluminium sur du cuivre. Quelle précaution ?',
        [
          'Utiliser une connexion bimétal prévue pour cela',
          'Torsader les deux et mettre un domino plus gros',
          'Étamer l’aluminium avant de le serrer sur le cuivre',
          'Interposer du ruban isolant entre les deux métaux'
        ],
        'Le contact direct provoque une corrosion et un échauffement. On emploie des cosses ou des bornes bimétal.'
      ),
      q(
        'Pourquoi laisser environ 15 à 20 cm de conducteur dans une boîte d’appareillage ?',
        [
          'Pour raccorder à l’aise et pouvoir refaire une extrémité',
          'Pour compenser l’allongement du cuivre quand il chauffe',
          'Pour réduire l’échauffement dans la boîte en l’aérant',
          'Pour pouvoir ajouter un deuxième circuit dans la boîte'
        ],
        'Trop court, on ne peut plus intervenir ; trop long, on bourre la boîte et on blesse les fils.'
      ),
      q(
        'Que désigne « 5G6 » sur un câble ?',
        [
          '5 conducteurs de 6 mm² dont un vert-jaune',
          '5 conducteurs de 6 mm² sans vert-jaune',
          '6 conducteurs de 5 mm²',
          'Un câble de 5 m'
        ],
        'G = avec vert-jaune ; X = sans vert-jaune (par exemple 5X6).'
      ),
      vf(
        'Un câble enroulé sur son touret peut fondre s’il est chargé à pleine puissance.',
        true,
        'La chaleur ne s’évacue plus. On déroule toujours complètement un enrouleur avant de l’utiliser fortement.'
      ),
      vf(
        'On peut tirer deux circuits différents dans le même conduit s’ils viennent du même tableau et sont isolés pour la même tension.',
        true,
        'C’est admis si tous les conducteurs sont isolés pour la tension la plus élevée présente. On applique alors le facteur de groupement et la règle du tiers.'
      ),
      tri(
        'Range chaque câble ou conduit à son usage le plus adapté.',
        {
          Enterré: ['TPC rouge', 'U1000 R2V sous fourreau'],
          'Encastré dans la maçonnerie': ['ICTA'],
          'Apparent, garage ou cave': ['IRL'],
          'Liaison mobile': ['H07RN-F']
        },
        'Le TPC est fait pour l’enterré, l’ICTA pour l’encastré, l’IRL pour l’apparent, le H07RN-F souple pour les usages mobiles.'
      )
    ]
  },
  {
    id: 'ddr',
    n: 'Terre et différentiels',
    i: 'shield',
    c: '#2e7d32',
    m: 'protections',
    ex: [
      q(
        'Chez un client, le 30 mA déclenche sans défaut franc. Chaque appareil fuit un peu : 8, 7, 6 et 5 mA. Solution ?',
        [
          'Répartir les circuits sur plusieurs différentiels',
          'Remplacer le 30 mA par un 300 mA de même calibre',
          'Débrancher la terre des appareils qui fuient le plus',
          'Passer les disjoncteurs de ce groupe en courbe D'
        ],
        '8 + 7 + 6 + 5 = 26 mA : on est dans la zone où il a le droit de couper (15 à 30 mA). On répartit, sans baisser la protection des personnes.'
      ),
      q(
        'Un défaut peut produire un courant continu lissé supérieur à 6 mA. Quel type de différentiel ?',
        ['Type B', 'Type AC', 'Type A', 'Type S'],
        'Un courant continu lissé peut « aveugler » les types AC et A. Le type B le détecte.'
      ),
      q(
        'Quelle est la particularité du type F ?',
        [
          'Il supporte les courants à fréquences mélangées des variateurs monophasés',
          'Il est réservé aux circuits triphasés avec un neutre distribué',
          'Il coupe uniquement les défauts qui durent plus d’une seconde',
          'Il protège aussi contre les surcharges, comme un disjoncteur'
        ],
        'On le rencontre par exemple pour certains lave-linge ou pompes à chaleur à variateur. Il fait tout ce que fait le type A.'
      ),
      q(
        'La prise de terre mesure 160 Ω avec un appareil général 500 mA. Que conclus-tu ?',
        [
          'Non conforme : 100 Ω au maximum',
          'Conforme : il y a des 30 mA',
          'Conforme en été',
          'Il suffit de mettre un disjoncteur plus gros'
        ],
        '50 V / 0,5 A = 100 Ω. On améliore la prise de terre.'
      ),
      q(
        'Pourquoi mesure-t-on la prise de terre avec la barrette ouverte ?',
        [
          'Pour mesurer la prise de terre seule, sans les autres liaisons',
          'Pour éviter que le telluromètre ne soit alimenté en 230 V',
          'Pour laisser le sol se décharger avant la mesure',
          'Pour ajouter la résistance des liaisons équipotentielles'
        ],
        'Sinon les canalisations métalliques et les liaisons équipotentielles faussent la mesure. L’installation doit être hors tension pendant ce temps.'
      ),
      q(
        'Tu mesures 230 V entre phase et neutre, 230 V entre phase et terre, et 0 V entre neutre et terre. Cette prise est :',
        [
          'Normale en schéma TT',
          'Privée de conducteur de terre',
          'Câblée phase et neutre inversés',
          'Alimentée par deux phases'
        ],
        'Le neutre est relié à la terre au transformateur : neutre et terre sont presque au même potentiel.'
      ),
      q(
        'Tu mesures environ 110 V entre phase et terre avec un multimètre à haute impédance, et 230 V entre phase et neutre. Tu suspectes :',
        [
          'Un conducteur de terre non raccordé',
          'Une inversion entre phase et neutre',
          'Un neutre coupé en amont de la prise',
          'Une surtension venant du réseau'
        ],
        'Un fil de terre en l’air prend une tension fantôme par couplage. Un contrôleur basse impédance ou un test de continuité le confirme.'
      ),
      q(
        'Neutre et terre se touchent en aval d’un différentiel 30 mA. Que se passe-t-il ?',
        [
          'Il déclenche dès qu’un appareil consomme un peu',
          'Rien tant que la phase ne touche pas la terre',
          'Le disjoncteur du circuit coupe aussitôt en court-circuit',
          'Il devient plus sensible et coupe à partir de 5 mA'
        ],
        'Une partie du courant revient par la terre : le différentiel voit une différence. C’est un défaut classique et déroutant, car il existe même disjoncteurs divisionnaires ouverts s’ils ne coupent pas le neutre.'
      ),
      q(
        'Les neutres de deux circuits sous deux différentiels différents ont été mélangés. Quel symptôme ?',
        [
          'Les deux différentiels déclenchent dès qu’on utilise un des circuits',
          'Les lampes reçoivent 400 V dès que les deux circuits fonctionnent',
          'Un seul des deux disjoncteurs coupe, toujours le plus petit calibre',
          'Rien tant que les deux circuits ne fonctionnent pas ensemble'
        ],
        'Le courant part par l’un et revient par l’autre : chacun voit une différence. Chaque neutre doit revenir sous son propre différentiel.'
      ),
      q(
        'La liaison équipotentielle principale relie à la borne de terre :',
        [
          'Les canalisations métalliques et la structure métallique du bâtiment',
          'Les neutres de tous les circuits et la borne du compteur',
          'Les blindages des câbles réseau et les prises RJ45 seulement',
          'Les carcasses des appareils de classe II et leurs prises'
        ],
        'Elle empêche une différence de potentiel dangereuse entre des éléments que l’on peut toucher en même temps.'
      ),
      vf(
        'Un différentiel 30 mA protège quelqu’un qui touche à la fois la phase et le neutre.',
        false,
        'Le courant repasse par le neutre : aucune différence. Seule la mise hors tension protège.'
      ),
      vf(
        'Une installation sans terre avec un différentiel 30 mA est aussi sûre qu’une installation avec terre.',
        false,
        'Sans terre, la coupure ne vient qu’au moment où quelqu’un touche. C’est une mesure compensatoire, pas une équivalence.'
      ),
      num(
        'Un différentiel 300 mA protège un atelier. Résistance maximale de la prise de terre (UL = 50 V) ?',
        167,
        'Ω',
        0.02,
        'RA ≤ 50 / 0,3 = 167 Ω.'
      )
    ]
  },
  {
    id: 'log',
    n: 'Logement : cas de terrain',
    i: 'house',
    c: '#00695c',
    m: 'logement',
    ex: [
      q(
        'Le client veut remplacer sa plaque par un modèle de 7 400 W en monophasé. Son circuit est en 6 mm² sous 32 A. Verdict ?',
        [
          'Adapté : environ 32 A au maximum, le circuit est prévu pour cela',
          'Insuffisant : au-delà de 7 000 W, il faut du 10 mm² sous 40 A',
          'Surdimensionné : on peut repasser en 2,5 mm² sous 20 A',
          'Interdit : une plaque de cette puissance exige le triphasé'
        ],
        'C’est le circuit standard d’une plaque monophasée. On vérifie dans la notice que l’appareil est prévu pour 32 A.'
      ),
      q(
        'Fil pilote d’un radiateur : quel ordre correspond à l’absence de signal ?',
        ['Confort', 'Éco', 'Hors-gel', 'Arrêt'],
        'Pas de signal : confort. Signal complet : éco. Demi-alternance négative : hors-gel. Demi-alternance positive : arrêt.'
      ),
      q(
        'Avant d’ouvrir un radiateur à fil pilote, le disjoncteur du radiateur est ouvert. Reste-t-il un risque ?',
        [
          'Oui : le fil pilote peut encore être à 230 V',
          'Non : le fil pilote est toujours en très basse tension',
          'Non : le disjoncteur coupe forcément tous les fils',
          'Oui : la résistance garde une charge plusieurs minutes'
        ],
        'Le fil pilote vient du programmateur, parfois alimenté par un autre circuit. Il doit être coupé lui aussi ; on vérifie l’absence de tension sur tous les conducteurs.'
      ),
      q(
        'Le chauffe-eau ne chauffe que si l’on force le contacteur sur « I ». Que contrôles-tu ?',
        [
          'L’arrivée du signal heures creuses sur la bobine',
          'La valeur en ohms de la résistance chauffante',
          'Le réglage du thermostat et son bilame de sécurité',
          'Le calibre du disjoncteur 20 A du chauffe-eau'
        ],
        'Le chauffe-eau et le contact fonctionnent. C’est l’ordre du compteur, ou le petit disjoncteur 2 A qui protège la commande, qui manque.'
      ),
      q(
        'Quel module place-t-on à côté d’un contacteur jour-nuit qui chauffe dans un tableau serré ?',
        ['Un intercalaire d’aération', 'Un parafoudre', 'Un deuxième différentiel', 'Rien, jamais'],
        'La bobine alimentée des heures dégage de la chaleur. Beaucoup de notices demandent un espace pour l’évacuer.'
      ),
      q(
        'Un va-et-vient ne marche que si l’autre interrupteur est dans une certaine position. Cause classique ?',
        [
          'Un commun et une navette inversés sur un appareil',
          'Un conducteur de neutre coupé dans la boîte du plafond',
          'Une navette dont la section est trop faible',
          'Une phase et un neutre inversés au tableau'
        ],
        'On repère le commun (borne L ou P, souvent de couleur différente) et on permute les fils, hors tension.'
      ),
      q(
        'Des lampes LED restent faiblement allumées interrupteur ouvert. Cause fréquente ?',
        [
          'Un interrupteur à voyant ou un couplage entre fils longs',
          'Une tension du réseau supérieure à 240 V la nuit',
          'Une prise de terre dont la résistance est trop élevée',
          'Un disjoncteur qui laisse passer un courant de fuite'
        ],
        'Le petit courant du voyant suffit à alimenter l’électronique d’une LED. Un module compensateur ou un voyant à trois fils règle le problème.'
      ),
      q(
        'Le client veut une prise dans le volume 2 de sa salle de bains pour son sèche-cheveux. Tu réponds :',
        [
          'Non : une prise ordinaire se place hors volumes, sous 30 mA',
          'Oui, si elle est équipée d’un clapet et marquée IP44',
          'Oui, si elle est à plus de 1,20 m du sol fini',
          'Oui, si elle a son propre disjoncteur de 10 A'
        ],
        'Seule une prise rasoir avec transformateur de séparation est admise en volume 2.'
      ),
      q(
        'Un logement a une VMC qui s’est arrêtée. Pourquoi ne pas la laisser coupée ?',
        [
          'L’humidité et le CO ne sont plus évacués : danger',
          'Le moteur se bloque s’il ne tourne pas chaque jour',
          'Le différentiel déclenche si la VMC reste coupée',
          'Le chauffage consomme davantage sans la VMC'
        ],
        'La VMC doit fonctionner en permanence. Avec un appareil à gaz raccordé, c’est une question de vie ou de mort.'
      ),
      q(
        'La sonnette bourdonne sans arrêt. Diagnostic le plus probable ?',
        [
          'Le bouton-poussoir est resté collé',
          'Le neutre est coupé',
          'Le transformateur est absent',
          'La terre est coupée'
        ],
        'Le circuit reste fermé en permanence ; à la longue, le transformateur ou la bobine chauffe.'
      ),
      q(
        'Le volet roulant monte quand on appuie sur « descente ». Que faire ?',
        [
          'Consigner, puis permuter les deux fils de marche',
          'Consigner, puis permuter la phase et le neutre',
          'Régler à nouveau les deux fins de course',
          'Remplacer le condensateur du moteur'
        ],
        'Noir et marron commandent chacun un sens. Bleu reste au neutre et vert-jaune à la terre.'
      ),
      vf(
        'Deux moteurs de volet roulant peuvent être mis directement en parallèle sur le même interrupteur.',
        false,
        'Les fins de course et condensateurs se renvoient de la tension : un moteur peut repartir ou griller. Il faut des relais ou des commandes prévues pour cela.'
      ),
      vf(
        'Une prise commandée par un interrupteur peut servir de point d’éclairage dans une chambre.',
        true,
        'Elle remplace un point lumineux, avec les conditions de la norme sur le nombre de prises et la commande.'
      )
    ]
  },
  {
    id: 'mot',
    n: 'Moteurs et automatismes',
    i: 'motor',
    c: '#1565c0',
    m: 'moteurs',
    ex: [
      q(
        'Plaque : 230/400 V, 8,3/4,8 A. Réseau 400 V. Sur quelle valeur règles-tu le relais thermique (démarrage direct) ?',
        ['4,8 A', '8,3 A', '13,1 A', '6,5 A'],
        'En 400 V, ce moteur est couplé en étoile et absorbe 4,8 A : c’est le courant nominal à régler.'
      ),
      q(
        'Un moteur 400/690 V est prévu en étoile-triangle sur un réseau 400 V. Est-ce possible ?',
        [
          'Oui : en triangle, ses enroulements reçoivent leurs 400 V',
          'Non : le réseau devrait fournir 690 V entre phases',
          'Oui, à condition de le laisser toujours en étoile',
          'Non : ce démarrage est réservé aux moteurs 230/400 V'
        ],
        'Le démarrage étoile-triangle demande que le couplage normal du moteur soit le triangle sur le réseau disponible.'
      ),
      q(
        'En étoile-triangle, que devient le couple au démarrage ?',
        [
          'Il est divisé par 3 environ',
          'Il est multiplié par 3 environ',
          'Il est divisé par 1,7 environ',
          'Il reste identique au direct'
        ],
        'Tension par enroulement divisée par √3 : courant de ligne et couple divisés par 3. C’est réservé aux démarrages à faible charge.'
      ),
      q(
        'À quoi sert la temporisation entre l’ouverture du contacteur étoile et la fermeture du triangle ?',
        [
          'À éviter un court-circuit entre phases',
          'À laisser refroidir les enroulements',
          'À laisser le moteur s’arrêter complètement',
          'À réarmer le relais thermique'
        ],
        'Étoile et triangle fermés ensemble mettraient les trois phases en court-circuit. On ajoute un verrouillage électrique et mécanique.'
      ),
      q(
        'Le relais thermique déclenche au bout de 15 minutes. La pince indique 7 A pour un nominal de 4,8 A. Ta priorité ?',
        [
          'Chercher ce qui force le moteur ou une phase absente',
          'Régler le relais à 7 A, puisque c’est le courant réel',
          'Remplacer le relais, qui est devenu trop sensible',
          'Mettre des cartouches aM du calibre supérieur'
        ],
        'Le relais fait son travail. Roulement grippé, charge bloquée, phase absente : c’est la cause qu’il faut supprimer.'
      ),
      q(
        'Le contacteur vibre bruyamment. Causes possibles ?',
        [
          'Tension de bobine trop faible ou entrefer sale',
          'Relais thermique réglé trop bas ou mal réarmé',
          'Moteur trop peu chargé ou couplé en étoile',
          'Calibre des fusibles aM trop élevé en amont'
        ],
        'Le noyau est mal attiré. On mesure la tension sur A1-A2 en charge et on contrôle l’état des surfaces.'
      ),
      q(
        'Pourquoi un bouton d’arrêt d’urgence s’accroche-t-il en position enfoncée ?',
        [
          'Pour interdire tout redémarrage avant un déverrouillage volontaire',
          'Pour que la machine reparte seule dès qu’on le déverrouille',
          'Pour maintenir la bobine alimentée pendant l’arrêt',
          'Pour remplacer la consignation pendant le nettoyage'
        ],
        'Le déverrouiller ne doit pas non plus relancer la machine : il faut un nouvel ordre de marche.'
      ),
      q(
        'Pour relier un variateur à son moteur, on utilise un câble :',
        [
          'Blindé, blindage relié à la masse aux deux bouts',
          'Souple non blindé, le plus long possible',
          'Blindé, blindage isolé et laissé en l’air',
          'Rigide non blindé, tiré avec les fils de commande'
        ],
        'Le découpage rapide du variateur rayonne. Le blindage limite les perturbations ; on suit la notice du fabricant.'
      ),
      q(
        'Que faut-il attendre avant d’ouvrir un variateur que l’on vient de consigner ?',
        [
          'La décharge des condensateurs, durée donnée par la notice',
          'Le refroidissement complet du moteur et de son câble',
          'Rien, puisque l’absence de tension côté réseau suffit',
          'L’extinction de l’afficheur, qui prouve l’absence de tension'
        ],
        'Le bus continu reste dangereux plusieurs minutes. On attend, puis on vérifie l’absence de tension.'
      ),
      q(
        'Un détecteur inductif PNP à fermeture est au repos. Que donne sa sortie ?',
        [
          '0 V : elle passe au + quand il détecte',
          '24 V : elle passe à 0 V quand il détecte',
          '0 V : elle passe à la masse quand il détecte',
          '24 V : elle ne change jamais d’état'
        ],
        'PNP : la sortie envoie le + vers la charge ou l’entrée automate au moment de la détection.'
      ),
      q(
        'Quel type de circuit alimente la commande d’une armoire de machine le plus couramment aujourd’hui ?',
        ['24 V continu', '400 V alternatif', '230 V continu', '5 V alternatif'],
        'La très basse tension limite le risque et convient aux automates et capteurs.'
      ),
      num(
        'Moteur triphasé : P utile 4 kW, rendement 0,85, cos φ 0,82, U = 400 V. Courant absorbé ?',
        8.28,
        'A',
        0.03,
        'P absorbée = 4 000 / 0,85 = 4 706 W. I = 4 706 / (1,732 × 400 × 0,82) ≈ 8,3 A.'
      ),
      num(
        'Un moteur à 3 paires de pôles tourne à 960 tr/min sous 50 Hz. Glissement en % ?',
        4,
        '%',
        0.02,
        'ns = 60 × 50 / 3 = 1 000 tr/min. g = (1 000 − 960) / 1 000 = 4 %.'
      )
    ]
  },
  {
    id: 'mes',
    n: 'Mesures et diagnostic',
    i: 'probe',
    c: '#c62828',
    m: 'depannage',
    ex: [
      q(
        'Dans une prise en charge, tu mesures 212 V, et 229 V au tableau au même moment. Que cherches-tu ?',
        [
          'Une connexion desserrée ou une ligne trop longue',
          'Une fuite à la terre sur l’appareil branché',
          'Un interrupteur différentiel devenu trop sensible',
          'Une inversion entre la phase et le neutre'
        ],
        '17 V de chute, soit plus de 7 % : un contact chauffe ou la section ne convient pas. Mesure de point en point, en charge.'
      ),
      q(
        'À vide tu lis 230 V, mais dès que tu branches un appareil la tension s’effondre à 40 V. C’est :',
        [
          'Un mauvais contact à forte résistance',
          'Un court-circuit entre phase et neutre',
          'Un défaut d’isolement de l’appareil',
          'Un appareil trop puissant pour la prise'
        ],
        'Sans courant, un mauvais contact ne fait pas de chute de tension. C’est pourquoi on teste toujours en charge.'
      ),
      q(
        'Entre les deux bornes d’un interrupteur fermé, sous tension et lampe branchée, tu lis 230 V. Conclusion ?',
        [
          'Son contact ne se ferme pas : il est défectueux',
          'Il fonctionne : il laisse passer toute la tension',
          'La lampe est grillée, l’interrupteur est bon',
          'Le neutre est coupé entre la lampe et le tableau'
        ],
        'Un contact fermé donne environ 0 V. Lire toute la tension à ses bornes prouve qu’il est resté ouvert.'
      ),
      q(
        'Lampe éteinte, interrupteur fermé : 230 V entre phase et terre à la douille, 0 V entre phase et neutre. Panne ?',
        ['Neutre coupé', 'Phase coupée', 'Terre coupée', 'Court-circuit'],
        'La phase arrive (mesure par rapport à la terre) mais le neutre n’est pas là : c’est lui qu’il faut suivre.'
      ),
      q(
        'La pince autour de la phase et du neutre d’un circuit indique 0,04 A. Que mesures-tu ?',
        [
          'Le courant de fuite du circuit',
          'Le courant absorbé par la charge',
          'La moitié du courant de la charge',
          'Le courant réactif du circuit'
        ],
        'Les deux courants s’annulent : il reste la différence, ici 40 mA. Il faut une pince assez sensible.'
      ),
      q(
        'Résistance d’isolement d’un circuit : 0,3 MΩ avec tout branché, 45 MΩ après avoir débranché le lave-vaisselle. Conclusion ?',
        [
          'Le lave-vaisselle est en défaut',
          'Le câble du circuit est à remplacer',
          'La prise de terre est trop résistante',
          'Le circuit et l’appareil sont conformes'
        ],
        'Débrancher un à un permet de désigner le coupable. La ligne elle-même est saine.'
      ),
      q(
        'Un défaut n’apparaît que les jours de pluie. Où chercher d’abord ?',
        [
          'Circuits extérieurs, boîtes étanches, câbles enterrés',
          'Circuits de cuisson, plaques et four de la cuisine',
          'Tableau principal, peignes et borniers de terre',
          'Circuits de chauffage et thermostats des chambres'
        ],
        'L’eau crée une fuite temporaire. On isole ces circuits et on mesure l’isolement juste après la pluie.'
      ),
      q(
        'Quel appareil trouve un point chaud dans un tableau en service sans rien démonter ?',
        ['Une caméra thermique', 'Un mégohmmètre', 'Un luxmètre', 'Un testeur de continuité'],
        'Elle montre une borne desserrée ou une phase surchargée. On compare des appareils semblables sous des charges semblables.'
      ),
      q(
        'Pourquoi un multimètre ordinaire peut-il afficher 60 V sur un fil débranché ?',
        [
          'Sa grande impédance lui fait capter une tension induite',
          'Sa pile usée fausse toutes les mesures de tension',
          'Le fil garde une charge continue pendant des heures',
          'La terre du bâtiment remonte par son boîtier'
        ],
        'Un appareil à basse impédance (LoZ) ou un VAT fait disparaître cette tension fantôme.'
      ),
      q(
        'Mesure de résistance d’un chauffe-eau de 2 400 W : tu lis 22 Ω. La résistance est :',
        [
          'Bonne : 230² / 2 400 ≈ 22 Ω',
          'Coupée : elle devrait valoir 0 Ω',
          'En court-circuit : il faudrait 220 Ω',
          'Faible : 2 400 / 230 ≈ 10,4 Ω attendus'
        ],
        'R = U² / P. On vérifie aussi l’isolement par rapport à la masse.'
      ),
      q(
        'Dans une recherche par moitiés sur une ligne de 8 boîtes, où mesures-tu d’abord ?',
        ['À la boîte 4', 'À la boîte 1', 'À la boîte 8', 'Au hasard'],
        'Chaque mesure élimine la moitié de la ligne : trois mesures suffisent pour 8 boîtes.'
      ),
      ord(
        'Un différentiel ne tient plus. Remets la recherche dans l’ordre.',
        [
          'Ouvrir tous les disjoncteurs qu’il alimente',
          'Réarmer le différentiel seul',
          'Refermer les disjoncteurs un par un',
          'Laisser ouvert le circuit qui le fait tomber',
          'Débrancher les appareils de ce circuit',
          'Mesurer l’isolement de la ligne hors tension'
        ],
        'Du tableau vers l’appareil : on n’ouvre une boîte qu’une fois le circuit désigné.'
      ),
      vf(
        'Une mesure d’isolement correcte prouve que le conducteur de protection est bien raccordé.',
        false,
        'Si le PE est coupé, l’isolement peut sembler excellent. C’est pour cela qu’on contrôle la continuité du PE en premier.'
      )
    ]
  },
  {
    id: 'ter',
    n: 'Tertiaire et sécurité incendie',
    i: 'exam',
    c: '#4527a0',
    m: 'industriel',
    ex: [
      q(
        'Quelle autonomie minimale pour un bloc autonome d’éclairage de sécurité (BAES) d’évacuation ?',
        ['1 heure', '10 minutes', '24 heures', '3 heures'],
        'Il doit éclairer au moins une heure. Dans les locaux à sommeil, des blocs d’habitation peuvent assurer 5 heures.'
      ),
      q(
        'Que balise l’éclairage d’évacuation ?',
        [
          'Les sorties, changements de direction et obstacles',
          'Les tableaux électriques et les armoires de commande',
          'Les postes de travail pour y finir sa tâche',
          'Les places de stationnement et les accès livraison'
        ],
        'Il permet de sortir du bâtiment en cas de coupure ou de fumée.'
      ),
      q(
        'À quoi sert la télécommande de mise au repos des blocs de secours ?',
        [
          'À éviter qu’ils se déchargent quand on coupe volontairement',
          'À augmenter leur flux lumineux pendant l’évacuation',
          'À les remplacer par l’éclairage normal la nuit',
          'À supprimer l’obligation des essais périodiques'
        ],
        'On l’utilise quand l’établissement est fermé et vide.'
      ),
      q(
        'Les blocs de secours se branchent :',
        [
          'Après la protection et avant la commande d’éclairage du local',
          'Après l’interrupteur du local, avec les luminaires',
          'Sur un circuit de prises de courant du même étage',
          'Directement en amont de la protection du circuit'
        ],
        'Ainsi le bloc réagit à une coupure du circuit d’éclairage, mais pas à l’extinction normale par l’interrupteur.'
      ),
      q(
        'SELV est le nom anglais de :',
        ['TBTS', 'TBTP', 'HTA', 'BT'],
        'TBTS = très basse tension de sécurité, séparée des autres circuits et sans liaison à la terre.'
      ),
      q(
        'Dans un ERP, un câble « CR1 » est :',
        [
          'Résistant au feu : il fonctionne encore un certain temps',
          'Non propagateur de la flamme, sans autre garantie',
          'Sans halogène, mais sans résistance au feu exigée',
          'Armé, pour résister aux chocs et aux rongeurs'
        ],
        'On l’emploie pour les circuits de sécurité. Le C2 est seulement non propagateur de la flamme.'
      ),
      q(
        'Quel niveau d’éclairement moyen vise-t-on couramment sur un plan de travail de bureau ?',
        ['500 lux', '50 lux', '5 000 lux', '100 lux'],
        'C’est la valeur habituelle pour l’écriture, la lecture et l’écran. Une circulation se contente d’environ 100 lux.'
      ),
      q(
        'Qu’est-ce qu’un schéma TN-S ?',
        [
          'Neutre à la terre, PE séparé du neutre',
          'Neutre à la terre, PE et neutre confondus',
          'Neutre isolé, masses reliées à la terre',
          'Neutre à la terre, masses sur une autre terre'
        ],
        'TN-C : conducteur commun PEN. TN-S : deux conducteurs séparés. On ne repasse jamais de S à C vers l’aval.'
      ),
      q(
        'En schéma IT, que faut-il faire au premier défaut d’isolement ?',
        [
          'Le rechercher et le supprimer avant le second',
          'Ne rien faire : l’installation est conçue pour deux défauts',
          'Couper aussitôt toute l’installation, dans tous les cas',
          'Relier le neutre à la terre pour l’éliminer'
        ],
        'Le premier défaut est signalé par un contrôleur permanent d’isolement. Le second devient un court-circuit.'
      ),
      q(
        'Pourquoi repérer chaque câble des deux côtés dans une armoire ?',
        [
          'Pour intervenir vite et sans erreur pendant toute sa vie',
          'Pour réduire les perturbations entre les câbles voisins',
          'Pour respecter le facteur de groupement des câbles',
          'Pour remplacer le schéma, qui devient alors inutile'
        ],
        'Le repère doit correspondre au schéma : c’est une exigence de réception.'
      ),
      q(
        'Un local serveur est protégé par un onduleur (ASI). Que se passe-t-il pour toi si tu coupes seulement le disjoncteur du réseau ?',
        [
          'Les circuits aval peuvent rester sous tension par les batteries',
          'Tout est hors tension dès que le disjoncteur est ouvert',
          'Les batteries se déchargent dans la prise de terre',
          'Seul le conducteur neutre reste alimenté en aval'
        ],
        'Il faut séparer toutes les sources : réseau, onduleur, groupe électrogène, photovoltaïque.'
      ),
      vf(
        'Dans un établissement recevant du public, l’arrêt d’urgence général doit être accessible aux services de secours.',
        true,
        'Son emplacement dépend du type d’établissement et du règlement de sécurité ; il ne doit pas être manœuvré par le public.'
      ),
      vf(
        'On peut accrocher un câble électrique sur un tuyau de sprinkler si l’on n’a pas d’autre support.',
        false,
        'Une canalisation de protection incendie ne sert jamais de support.'
      )
    ]
  },
  {
    id: 'hab',
    n: 'Habilitation et prévention',
    i: 'lock',
    c: '#d32f2f',
    m: 'securite',
    ex: [
      q(
        'Quelle habilitation vise-t-on au CAP pour exécuter des travaux hors tension avec voisinage possible ?',
        ['B1V', 'B0', 'BC', 'H2'],
        'B : basse tension. 1 : exécutant. V : travaux autorisés dans la zone de voisinage renforcé. La formation prépare, l’employeur délivre le titre.'
      ),
      q(
        'Quelle personne reçoit l’ouvrage consigné et dirige ses exécutants ?',
        [
          'Le chargé de travaux B2',
          'Le chargé de consignation BC',
          'L’exécutant électricien B1',
          'Le chargé d’intervention BS'
        ],
        'Le BC consigne et remet une attestation ; le B2 organise le travail et surveille son équipe.'
      ),
      q(
        'Un agent de maintenance remplace une prise et une ampoule, hors tension, sur un circuit de 16 A. Habilitation adaptée ?',
        ['BS', 'BC', 'B0', 'BE Essai'],
        'BS : interventions élémentaires hors tension, sur circuits terminaux de 32 A au plus en alternatif.'
      ),
      q(
        'La limite d’une intervention générale BR en alternatif est :',
        ['63 A', '32 A', '125 A', '10 A'],
        'BR : dépannage et connexion en BT, jusqu’à 63 A en alternatif et 125 A en continu.'
      ),
      q(
        'En basse tension, la zone de voisinage renforcé s’étend jusqu’à :',
        ['30 cm de la pièce nue sous tension', '3 m', '10 cm', '1 m'],
        'En deçà de 30 cm : outils isolés, gants, écran facial, tapis ou nappe, et habilitation avec V.'
      ),
      q(
        'Avant d’enfiler des gants isolants, tu dois :',
        [
          'Contrôler la date, l’état et l’étanchéité en les gonflant',
          'Les talquer et vérifier qu’ils sont à la bonne taille',
          'Les tester en touchant une pièce sous très basse tension',
          'Les passer sous l’eau pour chercher une fuite'
        ],
        'Le moindre trou les rend inutiles. On met par-dessus des surgants en cuir si nécessaire.'
      ),
      q(
        'Ton collègue est parti en pause en laissant son cadenas de consignation. Tu fais quoi ?',
        [
          'Je n’y touche pas et je préviens le responsable',
          'Je le coupe après avoir vérifié la zone',
          'Je pose le mien et je retire le sien',
          'Je remets sous tension par un autre circuit'
        ],
        'Chacun est maître de son cadenas. Il existe une procédure écrite pour les cas exceptionnels.'
      ),
      q(
        'Le VAT indique « absence de tension », mais il ne s’allume plus au second test. Que vaut ta vérification ?',
        [
          'Rien : on recommence avec un appareil en bon état',
          'Elle est valable',
          'Elle est valable à 50 %',
          'Elle est valable si le disjoncteur est ouvert'
        ],
        'Le test avant et après est justement là pour ça.'
      ),
      q(
        'Quel document encadre l’intervention d’une entreprise extérieure sur un site occupé ?',
        ['Le plan de prévention', 'Le devis', 'La facture', 'Le schéma unifilaire'],
        'Il recense les risques liés à la présence des deux entreprises. Sur un chantier de bâtiment avec coordonnateur, c’est le PPSPS.'
      ),
      q(
        'Tu perces un mur dans un immeuble de 1970 et tu trouves une plaque fibreuse suspecte. Réflexe ?',
        [
          'Arrêter, baliser et prévenir',
          'Aspirer et continuer',
          'Mouiller et casser',
          'Mettre un masque en papier et finir'
        ],
        'Suspicion d’amiante : il faut le repérage avant travaux et du personnel formé.'
      ),
      q(
        'Un escabeau est-il un poste de travail pour câbler un plafond toute la journée ?',
        [
          'Non : on installe une plateforme ou un échafaudage roulant',
          'Oui, à condition qu’un collègue le tienne en permanence',
          'Oui, si l’on porte un harnais relié à l’escabeau',
          'Oui, si la hauteur sous plafond est inférieure à 4 m'
        ],
        'Échelles et escabeaux sont réservés aux interventions courtes, faute de mieux. On cherche d’abord une protection collective.'
      ),
      ord(
        'Le collègue est électrisé et reste collé au câble. Remets tes gestes dans l’ordre.',
        [
          'Protéger : couper le courant sans le toucher',
          'S’assurer que la zone est sûre',
          'Examiner s’il répond et s’il respire',
          'Faire alerter le 15 ou le 112',
          'Secourir : massage et défibrillateur s’il ne respire pas'
        ],
        'Protéger, examiner, alerter, secourir. Une victime d’électrisation doit toujours voir un médecin.'
      ),
      vf(
        'Le recyclage de l’habilitation est recommandé tous les 3 ans.',
        true,
        'C’est la périodicité conseillée par la norme NF C 18-510 ; l’employeur peut la réduire.'
      )
    ]
  },
  {
    id: 'ren',
    n: 'Rénovation et installations anciennes',
    i: 'wrench',
    c: '#795548',
    m: 'pieces',
    ex: [
      q(
        'Dans une maison de 1955, un fil rouge et un fil gris arrivent dans une boîte. Que vaut la couleur ?',
        [
          'Rien de sûr : on identifie par la mesure',
          'Le rouge est la phase, le gris le neutre',
          'Le rouge est une navette, le gris la terre',
          'Le rouge est la phase, le gris la phase L3'
        ],
        'Avant les couleurs actuelles, le rouge a servi à la terre et le gris au neutre, entre autres. On ne se fie qu’à l’appareil de mesure.'
      ),
      q(
        'Tu trouves des conducteurs isolés au tissu dans des tubes métalliques. Ta proposition au client ?',
        [
          'Remplacer ces canalisations',
          'Remettre du ruban isolant',
          'Ajouter un différentiel et ne rien dire',
          'Les peindre'
        ],
        'L’isolant sèche et tombe. C’est un matériel vétuste, signalé comme anomalie dans un diagnostic.'
      ),
      q(
        'Un tableau à fusibles sans différentiel alimente un logement. Première mesure de mise en sécurité ?',
        [
          'Une protection différentielle en tête, adaptée à la terre',
          'Des fusibles d’un calibre supérieur pour éviter les coupures',
          'Des prises 2P+T neuves dans toutes les pièces',
          'Un parafoudre de type 2 en tête de tableau'
        ],
        'La mise en sécurité vise d’abord les dangers : coupure générale, différentiel et terre, surintensités, salle de bains, matériels vétustes.'
      ),
      q(
        'Peux-tu poser une prise 2P+T sans conducteur de terre dans la boîte ?',
        [
          'Non : elle ferait croire à une protection absente',
          'Oui, si l’on relie sa terre au conducteur neutre',
          'Oui, si le circuit est protégé par un 10 A',
          'Oui, dans une pièce au sol isolant comme une chambre'
        ],
        'On tire un PE, ou l’on conserve un matériel cohérent avec l’installation en informant le client. Jamais de liaison neutre-terre.'
      ),
      q(
        'Le client te demande de relier la borne de terre d’une prise au tuyau d’eau. Tu réponds :',
        [
          'Non : une canalisation d’eau n’est pas une prise de terre',
          'Oui, si la canalisation est en cuivre et en eau froide',
          'Oui, si la liaison est faite avec un collier et du 6 mm²',
          'Oui, si la résistance mesurée est inférieure à 100 Ω'
        ],
        'Un tronçon en plastique suffit à tout rendre dangereux. Les tuyaux se relient à la liaison équipotentielle, pas l’inverse.'
      ),
      q(
        'Avant toute démolition dans un bâtiment dont le permis date d’avant juillet 1997, tu demandes :',
        [
          'Le repérage amiante avant travaux',
          'Le diagnostic de performance énergétique',
          'L’attestation de conformité du Consuel',
          'Le contrat du fournisseur d’énergie'
        ],
        'L’amiante est interdit en France depuis 1997. Le donneur d’ordre doit fournir ce repérage.'
      ),
      q(
        'Tu dois saigner un mur porteur en béton. Ta réaction ?',
        [
          'Je demande l’accord ou je cherche un autre passage',
          'Je saigne verticalement sur la moitié de l’épaisseur',
          'Je saigne horizontalement près du plafond, c’est moins risqué',
          'Je saigne, puis je rebouche au mortier résistant'
        ],
        'On ne fragilise pas la structure. Plinthe, goulotte ou cloison permettent souvent de l’éviter.'
      ),
      q(
        'Le diagnostic électrique est exigé à la vente ou à la location si l’installation a plus de :',
        ['15 ans', '5 ans', '30 ans', '50 ans'],
        'Il informe l’acquéreur ou le locataire ; ce n’est pas un certificat de conformité.'
      ),
      q(
        'Tu ajoutes un circuit neuf dans un logement ancien. Quelle règle s’applique à ta partie ?',
        [
          'La NF C 15-100 en vigueur',
          'La norme de l’année de construction',
          'Aucune',
          'Celle choisie par le client'
        ],
        'La partie neuve respecte la norme actuelle et ne doit pas aggraver la sécurité du reste.'
      ),
      q(
        'Tu découvres un défaut dangereux qui n’est pas dans ton devis. Que fais-tu ?',
        [
          'J’informe le client par écrit et je sécurise si nécessaire',
          'Je le répare aussitôt et je l’ajoute à la facture',
          'Je n’en parle pas, puisque ce n’est pas dans mon devis',
          'Je le signale à l’oral et je laisse l’installation en service'
        ],
        'C’est ton devoir de conseil : une trace écrite te protège aussi.'
      ),
      vf(
        'On peut mélanger dans une même boîte des fils anciens identifiés et des fils neufs si les connexions sont faites dans des bornes adaptées.',
        true,
        'À condition que l’état de l’isolant, les sections et la protection du circuit soient corrects, et que la boîte reste accessible.'
      ),
      vf(
        'Remplacer un tableau oblige à vérifier la prise de terre.',
        true,
        'Les différentiels neufs n’ont de sens qu’avec une terre correcte. On mesure et on note la valeur.'
      )
    ]
  },
  {
    id: 'ene',
    n: 'Photovoltaïque, recharge, énergie',
    i: 'sun',
    c: '#f9a825',
    m: 'pv',
    ex: [
      q(
        'Pourquoi un court-circuit côté panneaux est-il difficile à détecter par un fusible ?',
        [
          'Son courant dépasse à peine le courant normal',
          'Son courant est limité à 30 mA par l’onduleur',
          'Sa tension monte trop vite pour un fusible',
          'Son courant alternatif s’annule 100 fois par seconde'
        ],
        'Isc n’est que légèrement supérieur à Impp. La protection repose surtout sur l’isolation et la qualité des connexions.'
      ),
      q(
        'Un arc électrique est plus tenace en courant continu parce que :',
        [
          'Le courant ne passe jamais par zéro',
          'Le courant change de sens trop vite',
          'La tension est toujours plus élevée',
          'Le câble solaire est moins isolé'
        ],
        'En 50 Hz, le passage par zéro aide à éteindre l’arc. D’où l’interdiction de déconnecter en charge.'
      ),
      q(
        '10 modules de 410 Wc avec Voc = 37 V sont en série. Tension à vide à 25 °C ?',
        ['370 V', '37 V', '4 100 V', '41 V'],
        '10 × 37 = 370 V, et davantage par grand froid. On vérifie que l’onduleur le supporte.'
      ),
      q(
        'Quelle étiquette trouve-t-on au disjoncteur d’une maison qui produit et consomme ?',
        [
          'Attention, présence de deux sources de tension',
          'Attention, installation sans mise à la terre',
          'Attention, tableau réservé au courant continu',
          'Attention, neutre relié au conducteur de protection'
        ],
        'Réseau et photovoltaïque : il faut séparer les deux avant de travailler.'
      ),
      q(
        'Une borne de 7,4 kW en monophasé tire en continu environ :',
        ['32 A', '16 A', '10 A', '63 A'],
        '7 400 / 230 ≈ 32 A pendant des heures : section, serrage et ventilation du tableau comptent vraiment.'
      ),
      q(
        'Le client a 6 kVA et veut une borne de 7,4 kW. Ta réponse ?',
        [
          'Augmenter l’abonnement ou piloter la charge, après bilan',
          'Poser un disjoncteur de branchement plus gros soi-même',
          'Charger la nuit : le compteur ne limite plus la puissance',
          'Brancher la borne en amont du compteur'
        ],
        'La borne dépasse à elle seule l’abonnement. Un gestionnaire d’énergie peut limiter sa puissance.'
      ),
      q(
        'À partir de quelle puissance de borne la qualification IRVE est-elle exigée ?',
        ['Au-delà de 3,7 kW', 'Au-delà de 22 kW', 'Dès 1 kW', 'Jamais'],
        'La règle vise les points de recharge installés dans les bâtiments privés et sur le domaine public, avec quelques exceptions.'
      ),
      q(
        'Quel différentiel pour un point de recharge en mode 3 dont la borne ne détecte pas 6 mA continu ?',
        ['30 mA type B', '30 mA type AC', '300 mA type A', '500 mA type S'],
        'Si la borne intègre la détection de 6 mA continu, un type A suffit. Chaque point de recharge a son propre 30 mA.'
      ),
      q(
        'Une pompe à chaleur de COP 4 fournit 8 kW de chaleur. Puissance électrique absorbée ?',
        ['2 kW', '32 kW', '4 kW', '8 kW'],
        '8 / 4 = 2 kW. Le reste vient de l’air, de l’eau ou du sol.'
      ),
      q(
        'Le délesteur coupe le chauffage quand :',
        [
          'La puissance appelée approche la limite de l’abonnement',
          'La température extérieure passe sous un seuil réglé',
          'Le différentiel du chauffage détecte une fuite',
          'Le tarif passe des heures creuses aux heures pleines'
        ],
        'Il évite la coupure générale en arrêtant quelques instants les circuits non prioritaires.'
      ),
      num(
        '20 tubes de 58 W, 12 h par jour, 250 jours. Remplacés par des tubes LED de 24 W. Économie annuelle ?',
        2040,
        'kWh',
        0.02,
        '(58 − 24) × 20 = 680 W. 0,68 × 12 × 250 = 2 040 kWh.'
      ),
      vf(
        'Le soir, un champ photovoltaïque déconnecté du réseau n’a plus du tout de tension, même en plein jour le lendemain.',
        false,
        'Dès qu’il y a de la lumière, les modules produisent une tension continue dangereuse, onduleur arrêté ou non.'
      )
    ]
  },
  {
    id: 'vdi',
    n: 'Réseaux et courants faibles',
    i: 'phone',
    c: '#0277bd',
    m: 'comm',
    ex: [
      q(
        'En T568B, quel fil va sur la broche 3 ?',
        ['Blanc-vert', 'Vert', 'Blanc-orange', 'Bleu'],
        '1 blanc-orange, 2 orange, 3 blanc-vert, 4 bleu, 5 blanc-bleu, 6 vert, 7 blanc-marron, 8 marron.'
      ),
      q(
        'Quelle paire est à cheval sur les broches 3 et 6 en T568B ?',
        ['La verte', 'L’orange', 'La bleue', 'La marron'],
        'C’est l’erreur classique : ranger les fils « deux par deux » casse cette paire et le débit s’effondre.'
      ),
      q(
        'Le testeur montre 1-2-3-6 bons et 4-5-7-8 absents. Quel débit au mieux ?',
        ['100 Mbit/s', '1 Gbit/s', '10 Gbit/s', '0'],
        'Le 100 Mbit/s utilise deux paires ; le gigabit demande les quatre.'
      ),
      q(
        'Pour garder les performances, on détorsade chaque paire sur au plus :',
        ['Environ 13 mm', '10 cm', '5 cm', 'Toute la longueur du connecteur et du câble'],
        'Plus on détorsade, plus les paires se perturbent entre elles.'
      ),
      q(
        'Longueur maximale d’un canal Ethernet cuivre, cordons compris ?',
        ['100 m', '30 m', '500 m', '1 000 m'],
        'En pratique 90 m de câble fixe et 10 m de cordons.'
      ),
      q(
        'PoE signifie que le câble réseau :',
        [
          'Alimente aussi l’appareil, en très basse tension',
          'Est protégé contre les surtensions de foudre',
          'Transporte le 230 V sur deux de ses paires',
          'Est blindé paire par paire et relié à la terre'
        ],
        'Power over Ethernet : données et alimentation en très basse tension continue par le même câble.'
      ),
      q(
        'Le DTIo d’un logement fibré sert à :',
        [
          'Raccorder la fibre qui arrive dans le logement',
          'Distribuer la fibre vers toutes les prises RJ45',
          'Convertir le signal de la télévision en Wi-Fi',
          'Protéger la box contre les surtensions'
        ],
        'Dispositif de terminaison intérieur optique : c’est le point de livraison de la fibre, dans ou près du tableau de communication.'
      ),
      q(
        'Pourquoi ne regarde-t-on jamais le bout d’une fibre raccordée ?',
        [
          'Le laser infrarouge est invisible et blesse l’œil',
          'La lumière visible très vive éblouit longtemps',
          'La fibre porte une tension continue dangereuse',
          'Le souffle ferait entrer de la poussière dans la fibre'
        ],
        'On utilise un stylo optique ou un mesureur, connecteurs protégés.'
      ),
      q(
        'Un interphone à deux fils ne s’entend plus depuis qu’on a tiré un 230 V dans la même gaine. Solution ?',
        [
          'Séparer les deux canalisations',
          'Augmenter la tension de l’interphone',
          'Relier l’interphone à la terre du 230 V',
          'Permuter les deux fils de l’interphone'
        ],
        'En plus des perturbations, la cohabitation dans le même conduit n’est pas admise.'
      ),
      q(
        'Une étoile VDI au départ du tableau de communication signifie :',
        [
          'Un câble séparé par prise RJ45',
          'Toutes les prises en chaîne',
          'Un seul câble pour deux prises',
          'Un câble en boucle'
        ],
        'Un défaut sur une prise ne touche pas les autres, et chaque prise peut changer d’usage au brassage.'
      ),
      vf(
        'Un câble en T568A d’un côté et T568B de l’autre donne un câble croisé.',
        true,
        'Les appareils récents s’adaptent souvent, mais en câblage fixe on garde le même code aux deux bouts.'
      )
    ]
  },
  {
    id: 'cha',
    n: 'Chantier, client et organisation',
    i: 'euro',
    c: '#37474f',
    m: 'maintenance',
    ex: [
      q(
        'Un plan au 1/50 montre un mur de 8,4 cm. Longueur réelle ?',
        ['4,20 m', '8,40 m', '1,68 m', '42 m'],
        '8,4 × 50 = 420 cm = 4,20 m.'
      ),
      q(
        'Que contient un DOE remis en fin de chantier ?',
        [
          'Plans à jour, notices et fiches des matériels posés',
          'Devis, factures et bons de commande du chantier',
          'Planning, effectifs et comptes rendus de réunion',
          'Analyse des risques et consignes de sécurité du chantier'
        ],
        'Dossier des ouvrages exécutés : il permet d’exploiter et d’entretenir l’installation.'
      ),
      q(
        'Une réserve à la réception, c’est :',
        [
          'Un défaut noté au procès-verbal, à corriger par l’entreprise',
          'Une somme que l’entreprise garde pour ses imprévus',
          'Un stock de matériel laissé au client pour l’entretien',
          'Un délai supplémentaire accordé pour finir le chantier'
        ],
        'Quand elle est corrigée, on signe la levée de réserve.'
      ),
      q(
        'Le client demande une prise en plus pendant les travaux. La bonne méthode ?',
        [
          'Chiffrer et faire signer un avenant avant la pose',
          'La poser, puis l’ajouter à la facture finale',
          'La poser et noter son accord oral dans un carnet',
          'Refuser, car un devis signé ne se modifie jamais'
        ],
        'Un accord écrit évite les litiges, sur le prix comme sur la technique.'
      ),
      q(
        'Tu termines à 17 h et le tableau est ouvert dans une maison occupée. Avant de partir :',
        [
          'Refermer, isoler les fils en attente et informer l’occupant',
          'Laisser ouvert, avec une pancarte et un ruban de balisage',
          'Couper le disjoncteur général et repasser le lendemain',
          'Laisser l’occupant refermer après lui avoir montré'
        ],
        'Rien ne doit rester accessible sous tension, et l’occupant doit savoir ce qui marche.'
      ),
      q(
        'Où vont les chutes de câble cuivre du chantier ?',
        [
          'Au tri des métaux, pour être recyclées',
          'À la benne des gravats, si elles sont courtes',
          'Aux déchets dangereux, à cause du cuivre',
          'Au brûlage, pour récupérer le cuivre propre'
        ],
        'Brûler les câbles est interdit. Le tri est évalué à l’examen.'
      ),
      q(
        'À qui signales-tu d’abord une difficulté technique qui bloque ton chantier ?',
        [
          'À ton chef d’équipe ou responsable',
          'Au client, pour qu’il choisisse la solution',
          'Au fournisseur du matériel concerné',
          'À l’électricien du chantier voisin'
        ],
        'On remonte l’information vite et précisément : lieu, problème, ce qui est déjà fait, ce qu’il faut décider.'
      ),
      q(
        'Un client te demande : « Pourquoi ça a sauté ? » La meilleure réponse :',
        [
          'Dire simplement la cause, la réparation et comment l’éviter',
          'Donner tous les détails techniques avec les sigles exacts',
          'Le rassurer en disant que cela arrive partout',
          'Lui conseiller de lire la NF C 15-100 sur ce point'
        ],
        'La communication avec le client est une compétence évaluée en EP3.'
      ),
      q(
        'Quel document prouve la conformité d’une installation neuve avant sa mise sous tension par le distributeur ?',
        [
          'L’attestation de conformité visée par le Consuel',
          'Le diagnostic électrique remis lors de la vente',
          'Le procès-verbal de réception signé par le client',
          'Le bilan de puissance validé par le fournisseur'
        ],
        'C’est l’installateur qui l’établit et la signe.'
      ),
      num(
        'Une plinthe suit deux murs de 4,35 m et 3,20 m, avec une porte de 0,83 m à déduire et 10 % de chutes. Longueur à commander ?',
        7.39,
        'm',
        0.02,
        '(4,35 + 3,20 − 0,83) × 1,10 = 6,72 × 1,10 = 7,39 m, donc 4 barres de 2 m.'
      ),
      num(
        'Main-d’œuvre : 2 électriciens pendant 6 h 30 à 42 € HT de l’heure chacun. Montant HT ?',
        546,
        '€',
        0.01,
        '2 × 6,5 × 42 = 546 €.'
      ),
      ord(
        'Remets dans l’ordre une journée de chantier réussie.',
        [
          'Lire le dossier et repérer les risques',
          'Vérifier et approvisionner le matériel',
          'Installer et baliser le poste',
          'Réaliser et s’autocontrôler',
          'Trier les déchets et nettoyer',
          'Rendre compte de l’avancement'
        ],
        'Ce sont les compétences CO1, CO2, CO3 et CO8 du référentiel.'
      )
    ]
  }
];
XPB.forEach(d => d.ex.forEach((e, i) => ((e.id = `x:${d.id}:${i}`), (e._m = d.m))));

// ---------- études de cas : un dossier, plusieurs questions qui s'enchaînent ----------
const XPC = [
  {
    id: 'pac',
    n: 'La maison des Morel',
    s: 'Bilan de puissance et choix de l’abonnement',
    d: 'Maison de 110 m², tout électrique, monophasé 230 V. Radiateurs : 7 000 W. Chauffe-eau : 2 400 W (heures creuses). Plaque : 7 200 W. Lave-linge, four, lave-vaisselle : 2 000 W chacun. Éclairage et divers : 800 W.',
    ex: [
      num('Puissance totale installée ?', 23.4, 'kW', 0.01, '7 + 2,4 + 7,2 + 3 × 2 + 0,8 = 23,4 kW.'),
      q(
        'Faut-il un abonnement de 24 kVA ?',
        [
          'Non : tout ne fonctionne pas en même temps',
          'Oui : l’abonnement couvre toujours le total installé',
          'Oui : un logement tout électrique l’exige',
          'Non : le chauffage ne compte pas dans le bilan'
        ],
        'On applique un facteur de simultanéité et on gère les gros consommateurs.'
      ),
      num(
        'Un soir d’hiver : radiateurs à 70 %, plaque à 50 %, four, éclairage. Puissance appelée ?',
        11.3,
        'kW',
        0.01,
        '4,9 + 3,6 + 2 + 0,8 = 11,3 kW.'
      ),
      q(
        'Quel abonnement monophasé convient à cette soirée ?',
        ['12 kVA', '9 kVA', '6 kVA', '3 kVA'],
        '11,3 kW < 12 kVA. Un délesteur sur le chauffage permettrait de rester à 9 kVA.'
      ),
      num(
        'Combien de circuits de chauffage de 20 A au minimum (4 500 W par circuit) ?',
        2,
        'circuits',
        0,
        '7 000 / 4 500 = 1,56, donc 2 circuits.'
      )
    ]
  },
  {
    id: 'gar',
    n: 'L’atelier au fond du jardin',
    s: 'Liaison enterrée, chute de tension, terre',
    d: 'Un client veut alimenter son atelier depuis le tableau de la maison, à 48 m. Besoin : 4 600 W en 230 V monophasé, cos φ = 1. Liaison enterrée en cuivre, ρ = 0,023 Ω·mm²/m.',
    ex: [
      num('Courant d’emploi ?', 20, 'A', 0.01, 'I = 4 600 / 230 = 20 A.'),
      num(
        'Chute de tension en 2,5 mm² ?',
        17.7,
        'V',
        0.02,
        'ΔU = 2 × 48 × 0,023 × 20 / 2,5 = 17,7 V, soit 7,7 % : trop.'
      ),
      num(
        'Section minimale calculée pour ne pas dépasser 5 % (11,5 V) ?',
        3.84,
        'mm²',
        0.02,
        'S = 2 × 48 × 0,023 × 20 / 11,5 = 3,84 mm².'
      ),
      q(
        'Si l’on vise 3 % sur la liaison pour garder de la marge dans l’atelier, on prend :',
        ['10 mm²', '4 mm²', '2,5 mm²', '6 mm²'],
        '3 % = 6,9 V. S = 44,16 / 6,9 = 6,4 mm² : 6 mm² est juste en dessous, on passe à 10 mm².'
      ),
      q(
        'Comment poses-tu la liaison ?',
        [
          'Sous fourreau TPC rouge, à 60 cm, avec grillage rouge',
          'Sous fourreau TPC bleu, à 60 cm, avec grillage bleu',
          'En H07V-U directement en terre, à 80 cm, avec grillage rouge',
          'Sous fourreau ICTA, à 20 cm, dans une tranchée sablée'
        ],
        'Et on note le tracé sur un plan pour les travaux futurs.'
      ),
      q(
        'Que devient la protection différentielle de l’atelier ?',
        [
          'Les prises restent sous 30 mA et le PE va jusqu’à l’atelier',
          'Un 500 mA suffit, car l’atelier est un local séparé',
          'Le 30 mA est inutile avec une prise de terre à l’atelier',
          'Le neutre est relié à la terre dans l’atelier'
        ],
        'En TT, on ne relie jamais neutre et terre en aval.'
      )
    ]
  },
  {
    id: 'pom',
    n: 'La pompe qui s’arrête',
    s: 'Diagnostic d’un départ moteur',
    d: 'Station de pompage. Moteur 3 kW, 230/400 V, 11/6,4 A, 1 440 tr/min, réseau 3 × 400 V. Le relais thermique déclenche toutes les 10 minutes. Mesures : L1 = 9,8 A, L2 = 9,6 A, L3 = 0 A.',
    ex: [
      q(
        'Quel est le couplage correct de ce moteur ?',
        ['Étoile', 'Triangle', 'Étoile-triangle', 'Parallèle'],
        'Enroulements prévus pour 230 V, réseau de 400 V entre phases : étoile.'
      ),
      q(
        'Que disent les mesures de courant ?',
        [
          'Il manque la phase L3',
          'Le moteur est en surcharge équilibrée',
          'La terre est coupée',
          'Tout est normal'
        ],
        'Marche en deux phases : les deux autres sont surchargées.'
      ),
      q(
        'Tu débranches le moteur et tu refermes le contacteur pour l’essai : 400 V entre toutes les phases en amont ; en aval, 400 V entre L1 et L2 mais presque rien entre L3 et L1. Le défaut est :',
        [
          'Dans le contacteur : pôle L3',
          'Dans le moteur',
          'Chez le distributeur',
          'Dans le relais thermique'
        ],
        'La tension entre et ne ressort pas : le contact L3 ne se ferme plus.'
      ),
      q(
        'Avant de remplacer le contacteur :',
        [
          'Consigner et vérifier l’absence de tension',
          'Appuyer sur l’arrêt d’urgence et le laisser enfoncé',
          'Débrancher la bobine A1-A2 du contacteur',
          'Mettre des gants isolants et travailler vite'
        ],
        'Le bouton d’arrêt n’est pas un organe de séparation.'
      ),
      q(
        'Quel contacteur commandes-tu ?',
        [
          'AC-3, au moins 9 A, même bobine, mêmes auxiliaires',
          'AC-1, au moins 9 A, même bobine, mêmes auxiliaires',
          'AC-3, 6 A, même bobine, mêmes auxiliaires',
          'AC-3, 9 A, bobine d’une autre tension, sans auxiliaire'
        ],
        'AC-3 est la catégorie des moteurs à cage. 9 A AC-3 couvre les 6,4 A de ce moteur.'
      ),
      q(
        'Après remplacement, sur quelle valeur contrôles-tu le réglage du thermique ?',
        ['6,4 A', '11 A', '9,8 A', '17 A'],
        'Le courant nominal en 400 V.'
      )
    ]
  },
  {
    id: 'app',
    n: 'Appartement à remettre en sécurité',
    s: 'Lecture d’un constat et priorités',
    d: 'T3 de 1968. Constat : pas de différentiel, prises 2P sans terre au séjour, prise à 40 cm de la baignoire, fusibles 25 A sur du 1,5 mm², fils sous tissu dans l’entrée, prise de terre de l’immeuble mesurée à 18 Ω.',
    ex: [
      q(
        'Quelle anomalie peut mettre le feu en silence ?',
        [
          'Les fusibles 25 A sur du 1,5 mm²',
          'La prise de terre à 18 Ω',
          'Les prises 2P sans terre au séjour',
          'La prise à 40 cm de la baignoire'
        ],
        'Le câble peut chauffer sans que rien ne coupe : il faut 16 A au maximum.'
      ),
      q(
        'La prise de terre de 18 Ω est :',
        ['Bonne', 'Trop faible', 'Dangereuse', 'À débrancher'],
        'Très en dessous de 100 Ω. Il reste à distribuer le PE dans l’appartement.'
      ),
      q(
        'Que fais-tu de la prise près de la baignoire ?',
        [
          'Je la supprime ou la déplace hors volumes',
          'J’ajoute un cache',
          'Je mets une prise 2P+T au même endroit',
          'Je baisse le calibre'
        ],
        'À 40 cm, elle est en volume 2.'
      ),
      ord(
        'Classe les travaux par priorité de sécurité.',
        [
          'Installer la protection différentielle et la coupure générale',
          'Supprimer la prise de la salle de bains',
          'Remettre des protections adaptées aux sections',
          'Remplacer les fils sous tissu',
          'Distribuer la terre et poser des prises 2P+T',
          'Ajouter des prises de confort'
        ],
        'On supprime d’abord ce qui peut tuer ou brûler, puis on améliore le confort.'
      ),
      q(
        'Le client ne veut payer que les prises de confort. Tu :',
        [
          'Expliques les dangers par écrit et refuses d’étendre le danger',
          'Poses les prises et notes les dangers sur la facture',
          'Poses les prises sur les circuits existants, sans rien changer',
          'Fais signer une décharge, puis poses les prises'
        ],
        'Ta responsabilité d’homme de métier est engagée.'
      )
    ]
  },
  {
    id: 'bur',
    n: 'Bureaux : éclairage à refaire',
    s: 'Calcul d’éclairement et économies',
    d: 'Plateau de 10 m × 6 m. On vise 500 lux. Dalles LED de 4 000 lm, 32 W. Coefficient global (utilisation et maintien) : 0,6. Utilisation : 2 500 h par an. Ancienne installation : 16 luminaires de 72 W. Électricité : 0,20 €/kWh.',
    ex: [
      num(
        'Flux lumineux total à installer ?',
        50000,
        'lm',
        0.01,
        'Φ = E × S / 0,6 = 500 × 60 / 0,6 = 50 000 lm.'
      ),
      num(
        'Nombre de dalles ?',
        13,
        'dalles',
        0,
        '50 000 / 4 000 = 12,5 : on arrondit à 13 (souvent 14 ou 15 pour une implantation régulière).'
      ),
      num('Avec 15 dalles, puissance installée ?', 480, 'W', 0.01, '15 × 32 = 480 W, soit 8 W/m².'),
      num(
        'Économie annuelle d’énergie par rapport à l’ancienne installation ?',
        1680,
        'kWh',
        0.02,
        '(16 × 72 − 480) = 672 W. 0,672 × 2 500 = 1 680 kWh.'
      ),
      num('Économie annuelle en euros ?', 336, '€', 0.02, '1 680 × 0,20 = 336 €.'),
      q(
        'Quel équipement réduit encore la consommation près des fenêtres ?',
        [
          'Une gradation selon la lumière du jour',
          'Un disjoncteur plus petit',
          'Des câbles plus gros',
          'Une minuterie de cage d’escalier'
        ],
        'Le capteur maintient 500 lux en baissant les dalles quand le soleil suffit.'
      )
    ]
  },
  {
    id: 'inv',
    n: 'Le différentiel fantôme',
    s: 'Une vraie enquête',
    d: 'Le 30 mA n° 2 saute deux ou trois fois par semaine, surtout le matin. Il protège : chauffe-eau, prises chambres, lave-linge, éclairage extérieur, box et ordinateurs. Aucun appareil n’est en panne franche. Courant de fuite mesuré à la pince vers 7 h : 19 mA ; vers 15 h : 9 mA.',
    ex: [
      q(
        'Pourquoi 19 mA est-elle une valeur suspecte ?',
        [
          'Entre 15 et 30 mA, il a le droit de déclencher',
          'Au-delà de 10 mA, un 30 mA doit toujours couper',
          'Sous 30 mA, elle prouve qu’il n’y a aucune fuite',
          'Elle montre que le tore est saturé'
        ],
        'Une petite perturbation suffit alors à le faire tomber.'
      ),
      q(
        'Qu’est-ce qui change entre 15 h et 7 h ?',
        [
          'Humidité du matin et chauffe-eau en fin de nuit',
          'Tension du réseau plus basse et fréquence instable',
          'Résistance de la prise de terre plus faible à 15 h',
          'Courbe de déclenchement modifiée par le froid'
        ],
        'Rosée sur l’éclairage extérieur, résistance du chauffe-eau vieillissante : deux suspects.'
      ),
      q(
        'Quelle mesure les départage ?',
        [
          'L’isolement de chaque circuit, le matin, hors tension',
          'La tension de chaque circuit, le matin, en charge',
          'La résistance de la prise de terre, l’après-midi',
          'Le courant de chaque phase, la nuit, à la pince'
        ],
        'On mesure dans les conditions où le défaut apparaît.'
      ),
      q(
        'Résultats : extérieur 0,6 MΩ, chauffe-eau 0,08 MΩ, le reste au-dessus de 50 MΩ. Verdict ?',
        [
          'Le chauffe-eau est en défaut, l’extérieur est à surveiller',
          'L’extérieur est en défaut, le chauffe-eau est à surveiller',
          'Les deux sont conformes, le différentiel est à remplacer',
          'Les deux sont en défaut, tout le câblage est à refaire'
        ],
        '0,08 MΩ est sous le minimum de 0,5 MΩ. Sous 230 V, cela laisse fuir environ 3 mA en résistif, davantage quand la résistance est chaude et humide.'
      ),
      q(
        'Quelle amélioration proposes-tu ensuite ?',
        [
          'Répartir ces circuits sur deux différentiels',
          'Remplacer le 30 mA par un modèle 300 mA',
          'Débrancher la terre du chauffe-eau neuf',
          'Regrouper ces circuits sur un seul disjoncteur'
        ],
        'On évite de cumuler les petites fuites naturelles, surtout celles de l’électronique.'
      )
    ]
  }
];
XPC.forEach(c => c.ex.forEach((e, i) => (e.id = `x:c-${c.id}:${i}`)));
const XPALL = [...XPB, ...XPC].flatMap(d => d.ex);

// ---------- calculs d'expert (à l'infini) ----------
const xpS = n => [1.5, 2.5, 4, 6, 10, 16, 25, 35].find(s => s >= n - 1e-9);
Object.assign(GENS, {
  xSection() {
    const L = pick([18, 25, 32, 40, 55, 70]),
      I = pick([10, 16, 20, 25, 32]),
      p = pick([3, 5]),
      S0 = (2 * 0.023 * L * I) / ((230 * p) / 100);
    return num(
      `Liaison cuivre monophasée 230 V de ${L} m, ${I} A, chute maximale ${p} %. Section minimale calculée (ρ = 0,023) ?`,
      rd(S0, 3),
      'mm²',
      0.03,
      `ΔU max = 230 × ${p} / 100 = ${fr((230 * p) / 100)} V. S = 2 × 0,023 × ${L} × ${I} / ${fr((230 * p) / 100)} = ${fr(S0)} mm². Section normalisée au-dessus : ${xpS(S0) ? fr(xpS(S0)) + ' mm²' : 'plus de 35 mm²'} (à vérifier aussi avec le courant admissible).`
    );
  },
  xDuTri() {
    const L = pick([30, 45, 60, 80]),
      I = pick([16, 25, 32, 40]),
      S = pick([4, 6, 10, 16]),
      d = (Math.sqrt(3) * 0.023 * L * I) / S;
    return num(
      `Ligne triphasée 400 V cuivre : ${L} m, ${I} A, ${S} mm², cos φ = 1. Chute de tension entre phases (ρ = 0,023) ?`,
      rd(d, 3),
      'V',
      0.03,
      `ΔU = √3 × ρ × L × I / S = 1,732 × 0,023 × ${L} × ${I} / ${S} = ${fr(d)} V, soit ${fr((d / 400) * 100)} %.`
    );
  },
  xMoteur() {
    const P = pick([1.5, 2.2, 3, 4, 5.5, 7.5]),
      r = pick([0.8, 0.84, 0.87]),
      c = pick([0.78, 0.82, 0.85]),
      I = (P * 1000) / (r * Math.sqrt(3) * 400 * c);
    return num(
      `Moteur triphasé 400 V : ${fr(P)} kW utiles, rendement ${fr(r)}, cos φ ${fr(c)}. Courant absorbé ?`,
      rd(I, 3),
      'A',
      0.03,
      `P absorbée = ${fr(P * 1000)} / ${fr(r)} = ${fr((P * 1000) / r, 0)} W. I = P / (√3 × U × cos φ) = ${fr(I)} A.`
    );
  },
  xGliss() {
    const p = pick([1, 2, 3]),
      ns = 3000 / p,
      g = pick([2, 3, 4, 5, 6]),
      n = ns * (1 - g / 100);
    return num(
      `Un moteur à ${p} paire${p > 1 ? 's' : ''} de pôles tourne à ${fr(n, 0)} tr/min sous 50 Hz. Glissement en % ?`,
      g,
      '%',
      0.02,
      `ns = 60 × 50 / ${p} = ${ns} tr/min. g = (${ns} − ${fr(n, 0)}) / ${ns} = ${g} %.`
    );
  },
  xQc() {
    const P = pick([5, 10, 15, 20, 30]),
      a = pick([0.65, 0.7, 0.75, 0.8]),
      t = x => Math.sqrt(1 - x * x) / x,
      Q = P * (t(a) - t(0.93));
    return num(
      `Installation de ${P} kW avec cos φ = ${fr(a)}. Batterie de condensateurs pour atteindre 0,93 ?`,
      rd(Q, 3),
      'kvar',
      0.04,
      `Qc = P × (tan φ1 − tan φ2) = ${P} × (${fr(t(a), 3)} − ${fr(t(0.93), 3)}) = ${fr(Q)} kvar.`
    );
  },
  xCorr() {
    const Iz = pick([24, 27, 32, 36, 41, 57]),
      k = pick([0.65, 0.7, 0.8]),
      t = pick([0.87, 0.94]);
    return num(
      `Un câble admet ${Iz} A. Facteur de groupement ${fr(k)}, facteur de température ${fr(t)}. Courant admissible corrigé ?`,
      rd(Iz * k * t, 3),
      'A',
      0.02,
      `Iz' = ${Iz} × ${fr(k)} × ${fr(t)} = ${fr(Iz * k * t)} A.`
    );
  },
  xLux() {
    const l = pick([5, 6, 8, 10]),
      w = pick([4, 5, 6]),
      E = pick([200, 300, 500]),
      F = pick([3000, 3600, 4000]),
      n = Math.ceil((E * l * w) / 0.6 / F - 1e-9);
    return num(
      `Local de ${l} × ${w} m, ${E} lux visés, coefficient global 0,6, luminaires de ${F} lm. Combien de luminaires au minimum ?`,
      n,
      '',
      0,
      `Flux = ${E} × ${l * w} / 0,6 = ${fr((E * l * w) / 0.6, 0)} lm. ${fr((E * l * w) / 0.6, 0)} / ${F} = ${fr((E * l * w) / 0.6 / F)}, arrondi à ${n}.`
    );
  },
  xRa() {
    const d = pick([0.03, 0.1, 0.3, 0.5, 0.65, 1]),
      u = pick([50, 50, 25]);
    return num(
      `Différentiel de ${d * 1000} mA, tension limite ${u} V. Résistance maximale de la prise de terre ?`,
      rd(u / d, 3),
      'Ω',
      0.02,
      `RA ≤ UL / IΔn = ${u} / ${fr(d, 3)} = ${fr(u / d, 0)} Ω.`
    );
  },
  xDefaut() {
    const RA = pick([20, 35, 50, 70, 90]),
      RB = pick([5, 10, 15]),
      I = 230 / (RA + RB);
    return Math.random() < 0.5
      ? num(
          `Schéma TT, défaut franc : RA = ${RA} Ω, RB = ${RB} Ω, 230 V. Courant de défaut ?`,
          rd(I, 3),
          'A',
          0.02,
          `Id = 230 / (${RA} + ${RB}) = ${fr(I)} A.`
        )
      : num(
          `Schéma TT, défaut franc : RA = ${RA} Ω, RB = ${RB} Ω, 230 V. Tension de contact ?`,
          rd(RA * I, 3),
          'V',
          0.02,
          `Id = 230 / (${RA} + ${RB}) = ${fr(I)} A. Uc = RA × Id = ${fr(RA * I, 0)} V : ${RA * I > 50 ? 'dangereux, d’où la coupure automatique' : 'sous 50 V'}.`
        );
  },
  xPvC() {
    const n = pick([8, 9, 10, 12, 14]),
      v = pick([37, 37.5, 41, 49.5]),
      b = pick([0.27, 0.29]);
    return num(
      `Chaîne de ${n} modules, Voc = ${fr(v)} V à 25 °C, coefficient −${fr(b)} %/°C. Tension à vide à −10 °C ?`,
      rd(n * v * (1 + (b * 35) / 100), 3),
      'V',
      0.02,
      `Écart de 35 °C : + ${fr(b * 35)} %. U = ${n} × ${fr(v)} × ${fr(1 + (b * 35) / 100, 3)} = ${fr(n * v * (1 + (b * 35) / 100), 0)} V, à comparer au maximum de l’onduleur.`
    );
  },
  xBilan() {
    const a = pick([3, 4, 5]),
      pr = pick([5, 8]),
      n = pick([4, 6, 8]),
      p = pick([500, 700, 1000]);
    return num(
      `Un tableau alimente ${a} kW d’éclairage (simultanéité 1), ${n} postes de ${p} W (0,7) et un chauffage de ${pr} kW (1). Puissance d’emploi ?`,
      a + (n * p * 0.7) / 1000 + pr,
      'kW',
      0.01,
      `${a} + ${n} × ${fr(p / 1000)} × 0,7 + ${pr} = ${fr(a + (n * p * 0.7) / 1000 + pr)} kW.`
    );
  },
  xLong() {
    const c = [ri(12, 38), ri(8, 26), ri(5, 19)].map(x => x / 2),
      s = c.reduce((x, y) => x + y, 0);
    return num(
      `Trois lignes : ${c.map(x => fr(x)).join(' m, ')} m. Tu ajoutes 10 % de marge. Longueur de câble à commander ?`,
      rd(s * 1.1, 3),
      'm',
      0.01,
      `(${c.map(x => fr(x)).join(' + ')}) × 1,10 = ${fr(s * 1.1)} m.`
    );
  }
});
const XPG = [
  'xSection',
  'xDuTri',
  'xMoteur',
  'xGliss',
  'xQc',
  'xCorr',
  'xLux',
  'xRa',
  'xDefaut',
  'xPvC',
  'xBilan',
  'xLong'
];

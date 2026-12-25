/**
 * Présentations : les textes
 *
 * PRES[id] = { m: durée, x: de quoi il s'agit, j: [comment ça se passe], w: [ce que ça fait travailler] ou rien pour un jeu, i: nombre de captures }
 * id : celui de l'outil (30c), de l'épreuve (68) ou « g-type » pour un exercice de chapitre. Captures : img/pres/<id>_<n>.webp.
 */
const PRES = {
  // ---------- pratique ----------
  't-bo': {
    m: 'une journée de jeu : 10 min',
    x: 'Un jeu de rôle. Tu commences salarié dans une petite entreprise, tu choisis tes missions, tu apprends, et un jour tu montes ta propre boîte.',
    j: [
      'Chaque matin, une carte de la ville et des clients qui appellent.',
      'Sur place, tu fais vraiment le travail : tracer, tirer les fils, raccorder, chercher la panne.',
      'Tu es payé, noté par le client, et ta réputation monte ou descend.'
    ],
    w: ['installation', 'dépannage', 'devis et prix', 'relation avec le client'],
    i: 2
  },
  't-wire': {
    m: '5 à 15 min par montage',
    x: 'Tu as les appareils posés sur un plan de travail et tu tires les fils toi-même, du simple allumage au démarrage étoile-triangle.',
    j: [
      'Relie les bornes avec le doigt.',
      'Mets sous tension : si tu t’es trompé, ça disjoncte ou la lampe reste éteinte.',
      'Quand tout marche, demande la vérification.'
    ],
    w: ['câbler les montages du CAP', 'lire un schéma', 'essayer avant de livrer'],
    i: 2
  },
  't-su': {
    m: '3 à 5 min par schéma',
    x: 'Un schéma, et toi qui suis le courant avec le doigt, de la phase jusqu’au neutre. Ensuite, une panne à retrouver sur le même schéma.',
    j: [
      'Touche les traits dans l’ordre où passe le courant.',
      'Si tu bloques, demande le trait suivant.',
      'À la fin, cherche la coupure.'
    ],
    w: ['lire un schéma développé', 'comprendre va-et-vient, télérupteur, contacteur'],
    i: 2
  },
  't-chf': {
    m: '3 min par film',
    x: 'De petits films animés sur de vrais chantiers : ajouter une prise, suspendre un lustre de 32 kilos, percer un mur porteur…',
    j: [
      'Tu avances étape par étape.',
      'Quand un imprévu arrive, le film s’arrête et te demande ce que tu ferais.'
    ],
    w: ['déroulé d’un chantier', 'réagir à un imprévu', 'règles de pose'],
    i: 2
  },
  't-film': {
    m: '3 min par film',
    x: 'Des pannes racontées du premier appel à la réparation. Tu regardes un électricien chercher, et tu essaies de trouver avant lui.',
    j: [
      'Écoute le client, regarde les mesures.',
      'Au milieu du film, on te demande d’où vient la panne.',
      'La fin explique la cause et ce qu’il faut retenir.'
    ],
    w: ['méthode de dépannage', 'interpréter une mesure'],
    i: 2
  },
  't-pf': {
    m: '3 à 5 min par plan',
    x: 'Un plan de pièce avec ses gaines. À toi de dire quels fils passent dans chacune, et quel diamètre de gaine il faut.',
    j: [
      'Choisis une gaine sur le plan.',
      'Coche les fils qui y passent : phase, neutre, terre, retour, navettes.',
      'Vérifie : on t’explique chaque erreur.'
    ],
    w: ['passer du plan aux fils', 'choisir une gaine'],
    i: 2
  },
  't-tab': {
    m: '5 à 15 min',
    x: 'Tout ce qu’on peut faire avec un tableau : le composer, trouver ce qui n’est pas aux normes, équilibrer les phases, dimensionner l’arrivée.',
    j: [
      'Un logement est tiré au hasard, avec ses équipements.',
      'Tu choisis les différentiels, les disjoncteurs et le coffret.',
      'La correction te dit ce que la norme demande.'
    ],
    w: ['composer un tableau', 'calibres et sections', 'repérer une non-conformité'],
    i: 2
  },
  't-tp': {
    m: '5 min par expérience',
    x: 'Soixante expériences où tu bouges un réglage et où tu regardes ce qui change. Tu trouves la règle toi-même au lieu de l’apprendre par cœur.',
    j: [
      'Tu dis d’abord ce que tu penses qu’il va se passer. Ce n’est pas noté.',
      'Tu manipules pour vérifier.',
      'Tu termines par quelques questions.'
    ],
    w: ['comprendre pourquoi une règle existe', 'courant, chute de tension, terre, moteurs…'],
    i: 2
  },
  't-vr': {
    m: 'à garder pendant ta formation',
    x: 'La liste des gestes à faire en vrai, avec tes mains et du matériel hors tension. L’appli t’apprend à comprendre ; ici, tu notes ce que tu as vraiment fait.',
    j: [
      'Fais le geste à l’atelier ou sur un chantier.',
      'Coche « Fait », puis « Vérifié » quand ton tuteur l’a contrôlé.'
    ],
    w: ['les gestes, pour de vrai'],
    i: 1
  },
  't-rf': {
    m: '15 min par tableau',
    x: 'Un vieux tableau chez un client, et tu le refais de A à Z : regarder, repérer, choisir, monter, contrôler.',
    j: [
      'Tu relèves ce qui est à garder, à remplacer, ou à couper tout de suite.',
      'Tu cherches quel fil va où.',
      'Tu montes le nouveau tableau et tu fais les essais.'
    ],
    w: ['rénover un tableau', 'repérer des circuits inconnus', 'essais de fin de chantier'],
    i: 2
  },
  't-bac': {
    m: 'autant que tu veux',
    x: 'Un établi où tu poses le matériel que tu veux, tu câbles, tu mets sous tension et tu mesures. Tu peux tout faire sauter, c’est fait pour.',
    j: [
      'Suis une expérience guidée, relève un défi, ou pars d’un plan vide.',
      'Le courant est calculé pour de vrai : une erreur a les mêmes effets qu’en réalité.'
    ],
    w: ['câblage', 'mesures', 'comprendre une protection en la faisant déclencher'],
    i: 2
  },
  't-rj': {
    m: '5 min',
    x: 'Huit petits fils à ranger dans le bon ordre pour faire une prise réseau, puis le testeur pour vérifier.',
    j: [
      'Choisis un fil, puis sa place dans le connecteur.',
      'Passe au testeur : il dit quel fil est inversé ou coupé.'
    ],
    w: ['code T568A et T568B', 'trouver un défaut de câblage réseau'],
    i: 1
  },
  't-lab': {
    m: '5 à 15 min',
    x: 'Les appareils ouverts en trois dimensions : tu les fais tourner, tu les démontes, tu les regardes fonctionner. Il y a aussi une mise en service complète et un jeu d’évasion.',
    j: [
      'Glisse le doigt pour tourner autour.',
      'Touche une pièce pour savoir à quoi elle sert.',
      'Fais marcher l’appareil, puis teste-toi.'
    ],
    w: ['ce qu’il y a dans un disjoncteur, un différentiel, un moteur', 'essais avant mise sous tension'],
    i: 2
  },
  't-norme': {
    m: '5 min par pièce',
    x: 'Des pièces en 3D à équiper selon la norme, ou déjà équipées avec des fautes à trouver. La salle de bains montre ses volumes en couleur.',
    j: [
      'Choisis un appareil, pose-le sur le mur.',
      'L’appli vérifie la hauteur, le nombre de prises et les distances à l’eau.'
    ],
    w: ['NF C 15-100 pièce par pièce', 'volumes de la salle de bains'],
    i: 2
  },
  't-app': {
    m: '3 min par appareil',
    x: 'Un tuto pour chaque appareil de mesure, du VAT à la caméra thermique. Tu fais les gestes sur l’écran, dans l’ordre.',
    j: ['La première fois, l’endroit à toucher clignote.', 'La deuxième fois, tu le fais sans aide.'],
    w: ['se servir des appareils de mesure', 'ne pas se tromper de borne'],
    i: 2
  },
  't-mm': {
    m: '3 min par mission',
    x: 'Un multimètre qui réagit comme un vrai : si tu te trompes de borne ou de calibre, il affiche n’importe quoi, ou son fusible saute.',
    j: [
      'Tourne le bouton, branche les cordons, pose les pointes.',
      'Lis la valeur et dis ce qu’elle veut dire.'
    ],
    w: ['mesurer tension, continuité, résistance', 'interpréter ce qu’on lit'],
    i: 2
  },
  't-exp': {
    m: '15 min par maison',
    x: 'On t’appelle pour savoir ce que vaut une installation. Tu fais le tour de la maison, tu mesures, puis tu expliques au client ce qui est grave et ce qui peut attendre.',
    j: [
      'Visite chaque point marqué d’un « ? ».',
      'Choisis l’appareil qui convient et juge.',
      'Écris ton rapport, puis réponds au client.'
    ],
    w: ['contrôler une installation existante', 'classer les dangers', 'expliquer avec des mots simples'],
    i: 2
  },
  't-ecole': {
    m: '5 min par leçon',
    x: 'La méthode pour dépanner, une idée à la fois. C’est par là qu’il faut commencer si le dépannage te fait peur.',
    j: ['Le chef t’explique une idée.', 'Tu l’appliques tout de suite sur de petits cas.'],
    w: ['raisonner avant de démonter', 'savoir où mesurer'],
    i: 2
  },
  't-sos': {
    m: '5 à 10 min par client',
    x: 'Tu arrives chez quelqu’un qui a une panne. Tu lui poses des questions, tu regardes son tableau, tu mesures, et tu donnes ton verdict.',
    j: [
      'Choisis d’être guidé par le chef, ou de te débrouiller seul.',
      'Écoute, observe, isole, mesure.',
      'Quand tu sais, touche « J’ai trouvé ».'
    ],
    w: ['mener un dépannage du début à la fin', 'poser les bonnes questions'],
    i: 2
  },
  't-sim': {
    m: '5 à 10 min par panne',
    x: 'Le même genre d’intervention que SOS Dépannage, sans le chef et avec beaucoup plus de pannes différentes.',
    j: [
      'Choisis un type de panne, ou laisse le hasard décider.',
      'Manipule le tableau, mesure, consigne, puis pose ton diagnostic.'
    ],
    w: ['dépanner seul', 'penser à la sécurité à chaque étape'],
    i: 2
  },
  't-diag': {
    m: '2 min par appel',
    x: 'Un client téléphone et raconte sa panne avec ses mots. Tu l’interroges et tu devines ce que c’est avant même de prendre la route.',
    j: [
      'Décroche.',
      'Pose tes questions.',
      'Donne ton diagnostic : on te dit si tu avais raison, et pourquoi.'
    ],
    w: ['faire parler un client', 'relier un symptôme à une cause'],
    i: 2
  },
  't-ce': {
    m: '5 min par cas',
    x: 'Une situation de chantier avec ses mesures, et quelques questions qui s’enchaînent. Chaque réponse apporte un élément nouveau, comme dans une vraie enquête.',
    j: [
      'Lis la situation et les relevés.',
      'Réponds : l’explication arrive tout de suite.',
      'Les cas sont rangés du plus simple au plus tordu, compétence par compétence.'
    ],
    w: ['raisonner', 'calculer', 'voir le piège avant de tomber dedans'],
    i: 2
  },
  't-rn': {
    m: '5 min par niveau',
    x: 'Trois exercices sur les vieilles maisons : reconnaître ce qu’on trouve dans un mur, décider par où passer, et trier ce qui est urgent.',
    j: ['Regarde l’image et décide.', 'On t’explique ce qu’un électricien habitué aurait vu.'],
    w: ['reconnaître les installations anciennes', 'choisir un passage de câbles', 'prioriser'],
    i: 2
  },
  't-jo': {
    m: '10 min par histoire',
    x: 'Une journée de travail racontée, avec une dizaine de décisions à prendre. Il n’y a pas de retour en arrière, comme dans la vraie vie.',
    j: [
      'Lis la situation, choisis.',
      'La suite dépend de ton choix.',
      'À la fin, on refait le point sur chaque décision.'
    ],
    w: ['prendre une décision sur le terrain', 'sécurité', 'gérer un client ou un collègue'],
    i: 2
  },
  't-cons': {
    m: '5 min par chantier',
    x: 'Avant de travailler, il faut mettre l’installation hors tension et le prouver. Tu fais chaque étape, dans l’ordre.',
    j: [
      'Prends un outil, puis touche l’endroit où t’en servir.',
      'Une étape sautée, et on t’arrête.',
      'Après les travaux, tu remets en service.'
    ],
    w: ['consignation', 'utiliser un VAT', 'NF C 18-510'],
    i: 2
  },
  't-gest': {
    m: '5 min par geste',
    x: 'Les gestes de base expliqués pas à pas : dénuder, sertir, poser une prise, couper une goulotte…',
    j: [
      'Lis les étapes et les pièges.',
      'Remets-les dans l’ordre de mémoire.',
      'Ensuite, fais-le pour de vrai.'
    ],
    w: ['modes opératoires du CAP', 'outillage', 'autocontrôle'],
    i: 2
  },
  't-pass': {
    m: '2 min',
    x: 'La liste des compétences du CAP. Tu y notes ce que tu sais déjà faire en vrai, pour voir ce qu’il te manque.',
    j: ['Touche une ligne pour changer son état : à apprendre, en cours, acquis.'],
    w: ['faire le point avant l’examen'],
    i: 1
  },
  't-devis': {
    m: '10 min',
    x: 'Un petit chantier à chiffrer : combien de mètres de câble, quel matériel, combien d’heures, et le total avec la TVA.',
    j: ['Lis le bon de visite et mesure sur le plan.', 'Choisis le matériel.', 'Calcule, puis fais signer.'],
    w: ['métré', 'calcul de prix et de TVA'],
    i: 1
  },
  // ---------- cours ----------
  't-anim': {
    m: '2 min par animation',
    x: 'Les notions importantes, dessinées et animées : on voit le courant passer, le disjoncteur s’ouvrir, le moteur tourner.',
    j: [
      'Avance à ton rythme avec « Suite ».',
      'Souvent, un curseur à la fin te laisse jouer avec les valeurs.'
    ],
    w: ['comprendre avant d’apprendre'],
    i: 2
  },
  flash: {
    m: '5 min',
    x: 'Des cartes à retourner : le mot d’un côté, sa définition de l’autre.',
    j: [
      'Essaie de te rappeler la définition, puis retourne la carte.',
      'Sois honnête : « Je savais » ou « À revoir ».'
    ],
    w: ['vocabulaire du métier'],
    i: 2
  },
  // ---------- exercices ----------
  daily: {
    m: '10 min',
    x: 'Onze exercices choisis pour toi ce jour-là : un peu du chapitre en cours, un peu de ce que tu commences à oublier.',
    j: ['Réponds, lis l’explication, passe au suivant.', 'Ce que tu rates reviendra dans quelques jours.'],
    w: ['entretenir ce que tu as appris'],
    i: 1
  },
  'tb-day': {
    m: '5 min',
    x: 'Cinq petites épreuves rapides, différentes chaque jour, et une note sur 20.',
    j: ['Calcul, mémoire, couleurs, symboles : tout s’enchaîne.', 'Compare ta note à celle d’hier.'],
    w: ['réflexes', 'rapidité', 'mémoire'],
    i: 2
  },
  xpress: {
    m: '5 min chrono',
    x: 'Tu as cinq minutes devant toi ? Des questions rapides, en commençant par celles que tu as ratées.',
    j: ['Le chrono tourne en haut.', 'Réponds à ce que tu peux : il n’y a rien à perdre.'],
    w: ['réviser vite', 'corriger ses erreurs'],
    i: 2
  },
  't-errs': {
    m: '5 à 10 min',
    x: 'Uniquement les questions que tu as ratées, jusqu’à ce que tu les réussisses.',
    j: [
      'Relis l’explication avant de répondre.',
      'Une question réussie deux fois de suite sort de la liste.'
    ],
    w: ['tes points faibles'],
    i: 1
  },
  't-asc': {
    m: 'de 5 min à une heure',
    x: 'Cinq cents questions, de la plus simple à la plus dure. Trois erreurs, et la montée s’arrête.',
    j: [
      'Chaque bonne réponse te fait monter d’un étage.',
      'Tu peux aussi t’entraîner sans perdre de vie, ou jouer contre la montre.'
    ],
    w: ['tout le programme', 'tenir la pression'],
    i: 2
  },
  't-xp': {
    m: '10 à 20 min',
    x: 'Pour ceux qui connaissent déjà les bases : des questions de terrain plus difficiles et des études de cas complètes.',
    j: ['Lis le dossier du client.', 'Réponds avec un papier et une calculette à côté.'],
    w: ['calculs de dimensionnement', 'cas compliqués', 'dépasser le niveau CAP'],
    i: 2
  },
  'tb-age': {
    m: '6 min',
    x: 'Un test de réflexes d’électricien. À la fin, ton « calibre », de 2 à 63 ampères.',
    j: ['Cinq épreuves chronométrées.', 'Refais-le dans une semaine pour voir si tu as progressé.'],
    w: ['rapidité', 'calcul de tête', 'attention'],
    i: 2
  },
  't-brain': {
    m: '1 à 3 min par jeu',
    x: 'Tous les petits jeux de réflexes, à lancer un par un : couleurs, symboles, mémoire, calcul éclair…',
    j: ['Choisis ceux que tu veux, dans l’ordre que tu veux.', 'Tes records sont gardés.'],
    w: ['réflexes', 'mémoire', 'code des couleurs'],
    i: 2
  },
  't-bul': {
    m: '3 min par niveau',
    x: 'Des bulles avec des mots du métier. Il faut relier ceux qui vont ensemble et deviner leur point commun.',
    j: [
      'Trace un trait d’une bulle à l’autre.',
      'Quatre erreurs, et c’est perdu. Tu peux recommencer autant que tu veux.'
    ],
    w: ['vocabulaire', 'classer les idées'],
    i: 2
  },
  't-cwx': {
    m: '10 min',
    x: 'De vraies grilles de mots croisés, fabriquées avec le vocabulaire du cours.',
    j: ['Choisis ton niveau et un sujet.', 'Touche une case, écris, et demande une lettre si tu bloques.'],
    w: ['vocabulaire', 'définitions'],
    i: 1
  },
  't-sym': {
    m: '5 min',
    x: 'Les symboles des schémas : les reconnaître, les retrouver, et les dessiner au doigt.',
    j: ['Commence par le mélange.', 'Finis par le dessin : c’est là qu’on voit si c’est vraiment su.'],
    w: ['lire et dessiner un schéma'],
    i: 2
  },
  't-calc': {
    m: '10 min',
    x: 'Des calculs du métier, avec des nombres nouveaux à chaque fois : loi d’Ohm, puissance, chute de tension, triphasé…',
    j: ['Pose ton calcul sur un papier.', 'La correction montre chaque étape.'],
    w: ['formules', 'unités'],
    i: 1
  },
  // ---------- détente ----------
  't-et': {
    m: '3 min par niveau',
    x: 'Tu échanges des pièces pour en aligner trois, ou plus. Les grands alignements donnent des pièces spéciales qui font tout sauter.',
    j: [
      'Glisse une pièce vers sa voisine.',
      'Atteins le but du niveau avant de manquer de coups.',
      'Chaque niveau réussi rallume un bout de la ville.'
    ],
    i: 2
  },
  't-hz': {
    m: '2 à 5 min',
    x: 'Une étincelle qui glisse sur trois courbes, au rythme de la musique. Trois phases, comme dans le triphasé.',
    j: [
      'Touche à gauche ou à droite pour changer de courbe.',
      'Ramasse les perles, évite ce qui est vert et poilu.'
    ],
    i: 2
  },
  't-vl': {
    m: '3 à 10 min',
    x: 'Tu relies les maisons au poste électrique. Elles te rapportent de l’argent, la ville grandit, et le soir tout le monde allume en même temps.',
    j: [
      'Tire les câbles au doigt.',
      'Renforce ceux qui chauffent, ajoute des postes, des panneaux, des batteries.',
      'Trois plaintes, et la ville est perdue.'
    ],
    w: ['comprendre la surcharge, la chute de tension et le partage du courant, sans s’en rendre compte'],
    i: 2
  },
  't-run': {
    m: '2 à 10 min',
    x: 'Une course sans fin dans des couloirs électriques. Tu sautes, tu glisses, tu passes par la bonne réponse, et tu affrontes des boss.',
    j: [
      'Glisse le doigt : gauche, droite, haut, bas.',
      'Les panneaux posent des questions du cours.',
      'Dépense tes éclairs au vestiaire.'
    ],
    w: ['quelques questions du cours, entre deux obstacles'],
    i: 2
  },
  't-vol': {
    m: '1 à 5 min',
    x: 'Une petite ampoule qui vole. Tu la fais remonter en touchant l’écran, et tu choisis le bon portail.',
    j: ['Touche pour battre des ailes.', 'Lis la question, passe par la bonne réponse.'],
    w: ['quelques questions du cours'],
    i: 2
  },
  't-cj': {
    m: '3 à 10 min',
    x: 'Des câbles tombent dans une armoire. Tu les tournes et tu les empiles pour faire disparaître les défauts.',
    j: [
      'Glisse pour déplacer, touche pour tourner.',
      'Quatre cases de la même couleur alignées, et ça disparaît.'
    ],
    i: 2
  },
  't-net': {
    m: '1 à 5 min par grille',
    x: 'Un casse-tête calme : tu tournes des bouts de fil jusqu’à ce que toutes les lampes s’allument.',
    j: ['Touche une case pour la tourner.', 'Il n’y a ni chrono, ni limite de coups.'],
    i: 1
  },
  't-2k': {
    m: '5 min',
    x: 'Deux câbles identiques qui se touchent en font un plus gros. Jusqu’où iras-tu ?',
    j: ['Glisse le doigt pour pousser tous les câbles d’un côté.', 'Garde toujours un peu de place.'],
    w: ['retenir la suite des sections : 1,5, 2,5, 4, 6, 10…'],
    i: 1
  },
  't-zen': {
    m: 'une minute',
    x: 'De petites histoires vraies sur l’électricité, à lire une par une.',
    j: ['Lis, puis passe à la suivante. C’est tout.'],
    w: ['culture générale du métier'],
    i: 1
  },
  // ---------- examen ----------
  'x-full': {
    m: 'plusieurs heures, en plusieurs fois',
    x: 'Un CAP blanc entier : les trois épreuves professionnelles tirées au sort, avec les vrais coefficients.',
    j: [
      'Passe une épreuve, reviens plus tard pour la suivante.',
      'À la fin, ta moyenne et ce qu’il faut retravailler.'
    ],
    w: ['te mettre dans les conditions de l’examen'],
    i: 0
  },
  'x-ep1': {
    m: 'environ 1 h',
    x: 'L’épreuve la plus importante : préparer et réaliser une installation, à partir d’un dossier de chantier.',
    j: [
      'Tire un sujet au sort, ou choisis-le.',
      'Étudie le dossier, choisis le matériel, câble, contrôle.',
      'Ta copie est notée sur 20 avec un corrigé.'
    ],
    w: ['EP1, coefficient 7', 'lire un dossier', 'installer et contrôler'],
    i: 2
  },
  'x-ep2': {
    m: 'environ 40 min',
    x: 'L’installation est finie : à toi de la contrôler, de la régler et de la mettre en service.',
    j: ['Fais les mesures.', 'Règle les appareils d’après leur notice.', 'Explique au client.'],
    w: ['EP2, coefficient 4', 'essais et réglages'],
    i: 2
  },
  'x-ep3': {
    m: 'environ 40 min',
    x: 'Un appareil est en panne : tu trouves lequel, tu consignes, tu le remplaces et tu remplis la fiche.',
    j: ['Diagnostique.', 'Consigne et remplace la pièce.', 'Remplis le carnet de maintenance.'],
    w: ['EP3, coefficient 2', 'dépanner et rendre compte'],
    i: 2
  },
  't-jury': {
    m: '10 min',
    x: 'Les questions que l’examinateur peut poser pendant les épreuves, avec un modèle de réponse.',
    j: [
      'Réponds à voix haute, comme devant le jury.',
      'Compare avec la réponse modèle et les points attendus.'
    ],
    w: ['expliquer ce qu’on fait', 'parler avec les bons mots'],
    i: 2
  },
  'x-pro': {
    m: '30 min',
    x: 'Vingt questions sur tout le programme professionnel, avec un chrono et une note.',
    j: ['Réponds dans l’ordre.', 'À la fin : ta note sur 20 et le détail par chapitre.'],
    w: ['tout le programme pro'],
    i: 2
  },
  'x-w-pse': {
    m: '25 min',
    x: 'Un écrit blanc de prévention, santé et environnement.',
    j: ['Vingt questions, un chrono, une note.'],
    w: ['prévention', 'santé', 'droit du travail'],
    i: 1
  },
  'x-w-mat': {
    m: '40 min',
    x: 'Un écrit blanc de mathématiques et de physique-chimie.',
    j: ['Prépare une feuille et une calculette.', 'Quinze questions, puis la correction détaillée.'],
    w: ['calculs', 'géométrie', 'électricité en sciences'],
    i: 1
  },
  'x-w-gen': {
    m: '25 min',
    x: 'Des questions de français, d’histoire-géographie, d’éducation civique et d’anglais pour revoir les repères.',
    j: ['Vingt questions rapides. La rédaction, elle, se travaille sur papier.'],
    w: ['culture générale de l’examen'],
    i: 1
  },
  'x-w-tec': {
    m: '35 min',
    x: 'Vingt-cinq questions de technologie : sections, protections, mesures, moteurs, commande.',
    j: ['Réponds dans l’ordre, le chrono tourne.', 'La correction renvoie au cours.'],
    w: ['technologie du métier'],
    i: 1
  },
  // ---------- exercices d'un chapitre ----------
  'g-mix': {
    m: '5 à 10 min',
    x: 'Dix exercices de toutes sortes sur ce chapitre, en commençant par ce que tu ne maîtrises pas encore.',
    j: ['Réponds, lis l’explication, continue.'],
    w: ['tout le chapitre'],
    i: 0
  },
  'g-qcm': {
    m: '5 min',
    x: 'Une question, quatre réponses, une seule bonne.',
    j: ['Touche ta réponse.', 'L’explication s’affiche, même quand tu as juste.'],
    w: ['les connaissances du chapitre'],
    i: 1
  },
  'g-vf': {
    m: '3 min',
    x: 'Une phrase. Elle est vraie, ou elle est fausse.',
    j: ['Lis jusqu’au bout : le piège est souvent dans un seul mot.'],
    w: ['repérer une idée fausse'],
    i: 1
  },
  'g-trou': {
    m: '5 min',
    x: 'Un texte du cours où il manque des mots.',
    j: [
      'Touche une étiquette, elle va dans le trou.',
      'Certaines étiquettes ne servent à rien : ce sont des pièges.'
    ],
    w: ['vocabulaire', 'valeurs à retenir'],
    i: 1
  },
  'g-rel': {
    m: '3 min',
    x: 'Deux colonnes, et chaque élément de gauche va avec un élément de droite.',
    j: ['Touche l’un, puis l’autre.'],
    w: ['associer un appareil à son rôle'],
    i: 1
  },
  'g-cw': {
    m: '10 min',
    x: 'Une petite grille de mots croisés sur le chapitre.',
    j: ['Touche une case, lis la définition, écris.'],
    w: ['vocabulaire du chapitre'],
    i: 1
  },
  'g-err': {
    m: '3 min',
    x: 'Une phrase où un mot est faux.',
    j: ['Trouve-le et touche-le.', 'La bonne phrase s’affiche.'],
    w: ['lire avec attention'],
    i: 1
  },
  'g-ord': {
    m: '3 min',
    x: 'Les étapes d’une opération, mélangées.',
    j: ['Remets-les dans l’ordre en les faisant glisser, ou avec les flèches.'],
    w: ['retenir une procédure'],
    i: 1
  },
  'g-tri': {
    m: '3 min',
    x: 'Des étiquettes à ranger dans la bonne case.',
    j: ['Touche l’étiquette, puis la case.'],
    w: ['classer'],
    i: 1
  },
  'g-multi': {
    m: '3 min',
    x: 'Une mesure à faire avec un multimètre dessiné : le bon calibre, les bonnes bornes, puis la lecture.',
    j: ['Tourne le sélecteur, choisis où brancher les cordons.', 'Lis la valeur et dis ce qu’elle signifie.'],
    w: ['régler un multimètre', 'lire une mesure'],
    i: 1
  },
  'g-num': {
    m: '10 min',
    x: 'Des calculs sur le chapitre, avec des nombres qui changent à chaque fois.',
    j: ['Pose-les sur un papier.', 'La correction montre les étapes.'],
    w: ['formules et unités'],
    i: 1
  },
  'g-ws': {
    m: '5 min',
    x: 'Une grille de lettres où se cachent des mots du chapitre.',
    j: ['Glisse le doigt sur le mot.'],
    w: ['un peu de vocabulaire, surtout pour souffler'],
    i: 1
  },
  'g-hang': {
    m: '3 min',
    x: 'Un pendu d’électricien : un indice, des lettres, et sept fusibles.',
    j: ['Chaque lettre fausse grille un fusible.'],
    w: ['orthographe et vocabulaire'],
    i: 1
  },
  'g-mem': {
    m: '3 min',
    x: 'Des cartes retournées. Il faut retrouver les paires.',
    j: ['Retourne deux cartes : si elles vont ensemble, elles restent.'],
    w: ['mémoire', 'associer un mot à son sens'],
    i: 1
  }
};
/** Un exercice de chapitre qui ouvre un atelier : même présentation que l'atelier. */
const PRES_G = {
  symb: 't-sym',
  wire: 't-wire',
  sim: 't-sim',
  cons: 't-cons',
  devis: 't-devis',
  cwx: 't-cwx',
  tabw: 't-tab',
  flash: 'flash'
};

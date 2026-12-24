/** Interventions filmées : moteurs et commandes (voir 59m_film_moteur.js) */

film(({ arr, cli, el, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_ronfle',
  g: 'mot',
  n: 3,
  t: 'Le moteur ronfle et ne part pas',
  s: 'Une phase perdue, trouvée étage par étage',
  cl: 'M. Schmitt',
  h: 'Mardi, 6 h 40',
  lieu: 'atelier',
  m: {
    cir: 'dd3p',
    on: ['A', 'K'],
    open: ['Q.6~K.5'],
    lab: { A: 'Réseau', Q: 'Sectionneur', K: 'Contacteur', F: 'Thermique', M: 'Convoyeur' }
  },
  hy: ['Le moteur est bloqué', 'Une phase manque', 'Le thermique est mal réglé'],
  p: [
    0,
    arr('Mardi, 6 h 40. L’équipe du matin attend, le convoyeur ne démarre pas.'),
    cli('Il *ronfle*, il ne tourne pas, et au bout de dix secondes tout s’arrête.', 0, {
      b: ['mot', 'Il ronfle']
    }),
    el('Plus personne n’appuie sur Marche. Chaque essai chauffe le bobinage.', {
      b: ['coup', 'On arrête les essais']
    }),
    1,
    ban('Je suis le chemin de la puissance : réseau, sectionneur, contacteur, thermique, moteur.', '', {
      sans: 1,
      acts: ['K']
    }),
    hyp('L’arbre tourne librement à la main, moteur consigné : ce n’est pas mécanique.', 'x..'),
    3,
    ban(
      'Écran facial, gants. Sous le sectionneur, entre les phases 1 et 2 : *la tension du réseau*. Entre 2 et 3 : pareil.',
      'Q K',
      {
        me: { t: 'V', a: 'Q.4', b: 'Q.6', n: 'Sortie du sectionneur, 2 et 3', at: '400 V', ok: true }
      }
    ),
    ban(
      'Un étage plus bas, à l’entrée du contacteur, une brève impulsion : entre 3 et 5, *la moitié*. Ce n’est pas une vraie tension, c’est le moteur qui la renvoie.',
      'Q K',
      {
        acts: ['K'],
        me: { t: 'V', a: 'K.3', b: 'K.5', n: 'Entrée du contacteur, 3 et 5', at: '400 V', ok: false }
      }
    ),
    hyp('Bonne avant le fil, mauvaise après. La troisième phase se perd *entre les deux appareils*.', 'xox'),
    2,
    ...sec('Sectionneur', 1),
    1,
    gp(
      'Le fil de la phase 3 est *noirci dans sa borne*. Desserré, il a chauffé, puis il a lâché.',
      'bornier',
      {
        a: {
          t: 'Entrée du contacteur',
          som: 1,
          f: [
            ['1', 'L'],
            ['3', '#1b2136'],
            ['5', '#8d96a6', 'brule']
          ],
          lab: 'phase 3 perdue'
        }
      }
    ),
    4,
    gp(
      'Je recoupe au cuivre propre, embout neuf, serrage *au tournevis dynamométrique*. Et je reprends toutes les bornes : les vibrations desserrent.',
      'bornier',
      {
        a: {
          t: 'Entrée du contacteur',
          som: 1,
          f: [
            ['1', 'L'],
            ['3', '#1b2136'],
            ['5', '#8d96a6']
          ]
        }
      }
    ),
    5,
    ban(
      'Le convoyeur démarre. À la pince, la phase 3 : elle prend enfin *le même courant* que les deux autres.',
      'F M',
      {
        acts: ['fix'],
        me: { t: 'A', a: 'F.6~M.W', n: 'Courant de la phase 3', at: '3,5 A, plaque', ok: true }
      }
    ),
    ess('Trois phases, trois mesures.', 4),
    cr('Je propose une vérification annuelle des serrages, à la caméra thermique.')
  ],
  es: [
    ['Phases 1, 2 et 3', '3,4 A'],
    ['Isolement du moteur', '80 MΩ'],
    ['Sens de rotation bon'],
    ['Armoire resserrée']
  ],
  cr: [
    'Convoyeur qui ronfle sans démarrer.',
    'Phase 3 coupée : borne desserrée et brûlée.',
    'Connexion refaite, armoire resserrée.',
    'Contrôle annuel des serrages.'
  ],
  ret: 'Un moteur triphasé qui ronfle a perdu une phase. On descend étage par étage : la tension est bonne avant la panne, bizarre après.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'f_envers',
  g: 'mot',
  n: 2,
  t: 'La pompe pompe à l’envers',
  s: 'Ordre des phases et sens de rotation',
  cl: 'Mme Lefevre',
  h: 'Vendredi, 13 h',
  lieu: 'atelier',
  hy: ['La pompe est usée', 'Deux phases sont inversées', 'Le moteur est mal choisi'],
  p: [
    0,
    arr('Vendredi, 13 h. La pompe d’arrosage revient de réparation, et l’eau n’arrive plus.'),
    cli('Elle tourne, elle fait du bruit, mais *presque pas de pression*.', 0, {
      b: ['eau', 'Pas de pression']
    }),
    el('Elle a été rebranchée quand ?', { b: ['quest', 'Rebranchée ?'] }),
    cli('Hier, par mon mari. Il a remis les fils comme avant… à peu près.', 1, {
      b: ['outil', 'À peu près']
    }),
    1,
    gp(
      'Une flèche est moulée sur le corps de pompe. Je donne une impulsion : l’arbre part *dans l’autre sens*.',
      'app',
      { a: { q: 'pompe' } }
    ),
    hyp('Une pompe centrifuge à l’envers brasse l’eau sans la pousser. Elle n’est pas usée.', 'x.x'),
    3,
    gp('Rotation de phases à l’arrivée : *directe*, 1, 2, 3. Le réseau est dans l’ordre.', 'bornier', {
      a: {
        t: 'Départ pompe',
        som: 1,
        f: [
          ['L1', 'L'],
          ['L2', '#1b2136'],
          ['L3', '#8d96a6']
        ]
      },
      me: { t: 'PH', a: 'L1', b: 'L3', v: '1-2-3', n: 'Ordre des phases à l’arrivée', at: '1-2-3', ok: true }
    }),
    hyp('Donc l’inversion est *dans la boîte à bornes* du moteur.', 'xox'),
    2,
    ...sec('Départ pompe', 0),
    4,
    gp(
      'J’échange *deux* phases, n’importe lesquelles, et je ne touche ni aux barrettes, ni au vert-jaune. Trois phases décalées, et le sens ne changerait pas.',
      'moteur',
      { a: { c: 'Y', lab: 'deux fils échangés' } }
    ),
    5,
    gp(
      'Une impulsion : l’arbre suit la flèche. En charge : *5,1 ampères* pour 5,4 sur la plaque.',
      'moteur',
      {
        a: { c: 'Y' },
        me: { t: 'A', a: 'U', v: '5,1', n: 'Courant en charge', at: '5,4 A, plaque', ok: true }
      }
    ),
    ess('Le jet repart jusqu’au fond du terrain.', 3),
    cr('Je repère les fils U, V, W : fini les « à peu près ».')
  ],
  es: [['Sens conforme à la flèche'], ['Courant', '5,1 A'], ['Pression au dernier arroseur']],
  cr: [
    'Pompe sans pression après réparation.',
    'Deux phases inversées au moteur.',
    'Phases échangées, repères posés.',
    'Toujours essayer le sens par une impulsion.'
  ],
  ret: 'Pour inverser un moteur triphasé, on échange deux phases. Et on contrôle le sens par une brève impulsion, avant de le laisser tourner.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'f_thermique',
  g: 'mot',
  n: 3,
  t: 'Le relais qui saute tous les matins',
  s: 'Régler un relais thermique sur la plaque du moteur',
  cl: 'M. Barbier',
  h: 'Jeudi, 7 h',
  lieu: 'atelier',
  hy: ['Le moteur force', 'Le relais est réglé trop bas', 'Une phase manque'],
  p: [
    0,
    arr('Jeudi, 7 h. Le ventilateur de l’atelier s’arrête au bout d’une demi-heure.'),
    cli('Je réarme, il repart, et ça recommence. J’appuie *dix fois par jour*.', 0, {
      b: ['temps', 'Dix fois par jour']
    }),
    el('Un relais qui saute protège quelque chose. Ou il est mal réglé. On va savoir.', {
      b: ['quest', 'Pourquoi saute-t-il ?']
    }),
    1,
    gp('La plaque du moteur d’abord : en 400 volts, *3,5 ampères*.', 'plaque', {
      a: {
        t: 'MOTEUR 3~',
        l: [
          ['Tension', '230/400 V'],
          ['Puissance', '1,5 kW'],
          ['Courant', '6,1 / 3,5 A', 1],
          ['Vitesse', '1 420 tr/min']
        ]
      }
    }),
    gp('Le relais, lui, est réglé sur *2,6*. Quelqu’un a tourné la molette.', 'therm', {
      a: { def: 1, r: '2,6', an: -52, lab: 'réglé sous le courant du moteur' }
    }),
    hyp('Suspect numéro un. Mais je ne monte pas un réglage *sans mesurer*.', '...'),
    3,
    gp(
      'Ventilateur en marche, pince sur chaque phase : *3,3, 3,4, 3,3 ampères*. Équilibré, et sous la plaque.',
      'moteur',
      {
        a: { c: 'Y' },
        me: { t: 'A', a: 'V', v: '3,4', n: 'Phase 2, en charge', at: '3,5 A, plaque', ok: true }
      }
    ),
    hyp('Le moteur travaille normalement, les trois phases sont là. C’est *le réglage*.', 'xox'),
    2,
    ...sec('Départ ventilateur', 2),
    4,
    gp(
      'Je règle sur *le courant de la plaque*, 3,5 ampères. Ni plus « pour être tranquille », ni moins.',
      'therm',
      { a: { r: '3,5', an: 8, lab: 'réglé sur la plaque' } }
    ),
    5,
    gp('Isolement du moteur, puisqu’il a chauffé : *95 mégohms*. Il n’a pas souffert.', 'moteur', {
      a: { c: 'Y' },
      me: { t: 'M', a: 'U', b: 'T', v: '95', n: 'Bobinage vers la carcasse', at: 'plus de 0,5 MΩ', ok: true }
    }),
    ess('Deux heures de marche. Il ne s’arrête plus.', 3),
    cr('J’écris la valeur sur la porte de l’armoire : 3,5, et on n’y touche plus.')
  ],
  es: [['Trois phases', '3,4 A'], ['Bouton test du relais : il coupe'], ['Deux heures sans arrêt']],
  cr: [
    'Relais thermique qui déclenche en 30 minutes.',
    'Réglé à 2,6 A pour un moteur de 3,5 A.',
    'Réglé à 3,5 A après mesure des trois phases.',
    'Valeur notée sur l’armoire.'
  ],
  ret: 'Un relais thermique se règle sur le courant de la plaque, pour le couplage utilisé. Et on mesure les trois phases avant de toucher la molette.'
}));

film(({ arr, cli, el, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_maintien',
  g: 'mot',
  n: 3,
  t: 'Il s’arrête dès que je lâche',
  s: 'Auto-maintien : le contact 13-14',
  cl: 'Mme Marie',
  h: 'Lundi, 14 h 20',
  lieu: 'atelier',
  m: {
    cir: 'auto',
    on: ['Q'],
    open: ['S2.1~K.13'],
    lab: { Q: 'Commande', F: 'Thermique', S1: 'Arrêt', S2: 'Marche', K: 'Contacteur', H: 'Moteur' }
  },
  hy: ['Le bouton Marche est usé', 'L’auto-maintien ne se fait pas', 'Le bouton Arrêt reste ouvert'],
  p: [
    0,
    arr('Lundi, 14 h 20. La scie de l’atelier ne marche que si on garde le doigt dessus.'),
    cli('J’appuie, elle démarre. Je lâche, *elle s’arrête*. J’ai scotché le bouton, mais bon…', 0, {
      b: ['mot', 'Je lâche, ça s’arrête']
    }),
    el('Le scotch, c’est la première chose que j’enlève. *L’arrêt d’urgence ne servirait plus à rien.*', {
      b: ['coup', 'Pas de scotch !']
    }),
    1,
    ban(
      'J’appuie : le contacteur colle. Je lâche : il décolle. La bobine et le bouton Marche font leur travail.',
      '',
      { acts: ['+S2', '-S2'] }
    ),
    hyp(
      'L’arrêt laisse passer, puisque ça démarre. Il manque *la mémoire* : le contact 13-14, qui doit prendre le relais du doigt.',
      'x.x'
    ),
    3,
    ban(
      'Je cherche la tension à la borne 13, au repos : *presque rien*. Elle devrait attendre là, prête.',
      'S2 K',
      { me: { t: 'V', a: 'K.13', b: 'Q.N', n: 'Borne 13, au repos', at: '230 V', ok: false } }
    ),
    ban('Au bouton Marche, borne 1 : *elle y est*. Entre les deux, le fil est coupé.', 'S2 K', {
      me: { t: 'V', a: 'S2.1', b: 'Q.N', n: 'Bouton Marche, borne 1', at: '230 V', ok: true }
    }),
    hyp('Un seul petit fil manque, et toute la mémoire du montage disparaît.', 'xox'),
    2,
    ...sec('Commande', 1),
    1,
    gp(
      'Embout mal serti, le brin est resté dans la goulotte. À la borne 13, il n’y a *plus rien*.',
      'bornier',
      {
        a: {
          t: 'Contacteur, contact auxiliaire',
          som: 1,
          f: [
            ['13', '#7a3fb0', 'sorti'],
            ['14', '#7a3fb0'],
            ['A1', '#7a3fb0'],
            ['A2', 'N']
          ]
        }
      }
    ),
    4,
    gp(
      'Fil neuf, embout serti, repéré aux deux bouts. Il relie *la borne 1 du bouton Marche à la borne 13*.',
      'bornier',
      {
        a: {
          t: 'Contacteur, contact auxiliaire',
          som: 1,
          f: [
            ['13', '#7a3fb0'],
            ['14', '#7a3fb0'],
            ['A1', '#7a3fb0'],
            ['A2', 'N']
          ]
        }
      }
    ),
    5,
    ban(
      'J’appuie, je lâche : *elle tourne toujours*. J’appuie sur Arrêt : elle s’arrête, et reste arrêtée.',
      '',
      { acts: ['fix', '+S2', '-S2', '+S1', '-S1'] }
    ),
    ess('L’essai le plus important est le dernier.', 3),
    cr('Je rappelle la règle à toute l’équipe : on n’attache jamais un bouton.')
  ],
  es: [
    ['Marche maintenue au relâché'],
    ['Arrêt : elle ne repart pas seule'],
    ['Coupure de courant : elle ne repart pas']
  ],
  cr: [
    'Moteur qui s’arrête dès qu’on lâche Marche.',
    'Fil de l’auto-maintien coupé, borne 13.',
    'Fil remplacé et repéré.',
    'Ne jamais bloquer un bouton Marche.'
  ],
  ret: 'Le contact 13-14, en parallèle du bouton Marche, garde le contacteur collé. S’il manque : ça démarre, et ça s’arrête au relâché.'
}));

film(({ arr, cli, el, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_bobine',
  g: 'mot',
  n: 2,
  t: 'J’appuie, rien ne colle',
  s: 'Remonter une commande jusqu’à la bobine',
  cl: 'M. Lacroix',
  h: 'Mercredi, 10 h 45',
  lieu: 'atelier',
  m: {
    cir: 'auto',
    on: ['Q'],
    dev: { K: 'coil' },
    lab: { Q: 'Commande', F: 'Thermique', S1: 'Arrêt', S2: 'Marche', K: 'Contacteur', H: 'Moteur' }
  },
  hy: ['Le fusible de commande', 'Un bouton', 'La bobine du contacteur'],
  p: [
    0,
    arr('Mercredi, 10 h 45. Le compresseur ne répond plus du tout.'),
    cli('Pas un bruit. Même pas le *clac* de l’armoire.', 0, { b: ['son', 'Silence total'] }),
    1,
    ban(
      'Une commande, c’est une chaîne : protection, thermique, arrêt, marche, bobine. *Un maillon ouvert et tout s’arrête.*',
      '',
      { hl: 'K' }
    ),
    hyp('Plutôt que de tout essayer, je mesure *au bout de la chaîne*.', '...'),
    3,
    ban(
      'Bouton Marche maintenu, aux bornes A1 et A2 : *la tension arrive*. Tous les maillons d’avant sont bons, d’un seul coup.',
      'K S2',
      {
        acts: ['+S2'],
        me: { t: 'V', a: 'K.A1', b: 'K.A2', n: 'Bobine, Marche appuyé', at: '230 V', ok: true }
      }
    ),
    hyp('Une mesure, deux suspects en moins. Elle reçoit son ordre et ne bouge pas.', 'xx.'),
    2,
    ...sec('Commande', 0),
    3,
    ban('Bobine débranchée : *infini*. Le fil, plus fin qu’un cheveu, est coupé.', 'K', {
      acts: ['-S2', 'Q'],
      sans: 1,
      me: { t: 'R', a: 'K.A1', b: 'K.A2', n: 'Résistance de la bobine', at: 'quelques kΩ', ok: false }
    }),
    gp(
      'Elle a bruni : un contacteur mal fermé *vibre*, et sa bobine chauffe. De la poussière bloquait la partie mobile.',
      'contact',
      { a: { col: 1, lab: 'bobine grillée', lx: 248, ly: 180 } }
    ),
    hyp('La cause, c’était la poussière. Si je ne change que la bobine, je reviens dans un mois.', 'xxo'),
    4,
    ban(
      'Bobine neuve, *même tension et même fréquence* que l’ancienne. Armoire dépoussiérée, joint de porte remplacé.',
      'K',
      {
        acts: ['fix'],
        sans: 1,
        me: { t: 'R', a: 'K.A1', b: 'K.A2', n: 'Bobine neuve', at: 'quelques kΩ', ok: true }
      }
    ),
    5,
    ban('Marche : *clac*, et le compresseur souffle. Arrêt : il s’arrête.', '', {
      acts: ['Q', '+S2', '-S2', '+S1', '-S1']
    }),
    ess('Dernier tour.', 3),
    cr('Je note la référence de la bobine dans l’armoire.')
  ],
  es: [['Marche et arrêt'], ['Contacteur silencieux, sans vibrer'], ['Armoire propre et fermée']],
  cr: [
    'Compresseur sans réaction.',
    'Bobine du contacteur grillée par la poussière.',
    'Bobine remplacée, armoire nettoyée.',
    'Joint de porte à surveiller.'
  ],
  ret: 'Mesure aux bornes de la bobine, ordre donné. Tension présente : la bobine est en cause. Tension absente : la panne est avant, on remonte la chaîne.'
}));

film(({ arr, cli, el, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_arret',
  g: 'mot',
  n: 3,
  t: 'Le bouton d’arrêt fantôme',
  s: 'Couper la chaîne en deux pour aller vite',
  cl: 'Mme Picard',
  h: 'Vendredi, 9 h',
  lieu: 'atelier',
  m: {
    cir: 'auto',
    on: ['Q'],
    dev: { S1: 'hs' },
    lab: { Q: 'Commande', F: 'Thermique', S1: 'Arrêt', S2: 'Marche', K: 'Contacteur', H: 'Moteur' }
  },
  hy: ['Le thermique a déclenché', 'Le bouton Arrêt ne referme plus', 'Le bouton Marche est mort'],
  p: [
    0,
    arr('Vendredi, 9 h. La machine à emballer ne démarre plus depuis le nettoyage d’hier.'),
    cli('On a tout lavé au jet, hier soir. Et ce matin, *plus rien*.', 0, { b: ['eau', 'Lavée au jet'] }),
    1,
    hyp(
      'Sur la bobine, Marche appuyé, je n’ai rien : la panne est *avant*. Trois appareils se suivent.',
      '...'
    ),
    3,
    ban(
      'Je coupe la chaîne en deux. À l’entrée du bouton Arrêt : *la tension est là*. Le thermique est donc bon.',
      'F S1 S2',
      { me: { t: 'V', a: 'S1.1', b: 'Q.N', n: 'Entrée du bouton Arrêt', at: '230 V', ok: true } }
    ),
    ban(
      'À sa sortie : *2 volts*, autant dire rien. Un bouton Arrêt est fermé au repos : il doit laisser passer.',
      'F S1 S2',
      {
        me: { t: 'V', a: 'S1.2', b: 'Q.N', n: 'Sortie du bouton Arrêt', at: '230 V', ok: false }
      }
    ),
    hyp('Deux mesures, trois suspects, un coupable.', 'xox'),
    2,
    ...sec('Commande', 2),
    3,
    ban('Débranché, relâché : *infini* entre ses bornes. Il est resté ouvert.', 'S1', {
      acts: ['Q'],
      sans: 1,
      me: { t: 'C', a: 'S1.1', b: 'S1.2', n: 'Bouton Arrêt, relâché', at: 'presque 0 Ω', ok: false }
    }),
    gp(
      'L’eau du nettoyage est entrée derrière la tête du bouton. Le contact est *vert d’oxyde*.',
      'contact',
      { a: { sale: 1, lab: 'contact oxydé' } }
    ),
    4,
    cli('En attendant, on peut *le court-circuiter* ?', 0, { b: ['quest', 'Un pont ?'] }),
    el(
      'Jamais. Un arrêt ponté, c’est une machine *qu’on ne peut plus arrêter*. Le bloc contact neuf est dans mon camion.',
      { b: ['non', 'Jamais'] }
    ),
    ban(
      'Bloc contact neuf, joint de tête remplacé, boîtier IP65. Relâché : presque zéro. Appuyé : infini.',
      'S1',
      {
        acts: ['fix'],
        sans: 1,
        me: { t: 'C', a: 'S1.1', b: 'S1.2', n: 'Bouton Arrêt neuf, relâché', at: 'presque 0 Ω', ok: true }
      }
    ),
    5,
    ban('Je démarre, puis j’appuie sur Arrêt : *elle s’arrête*. C’est l’essai que je ne saute jamais.', '', {
      acts: ['Q', '+S2', '-S2', '+S1', '-S1']
    }),
    ess('Tous les arrêts de la machine, un par un.', 3),
    cr('Consigne écrite : pas de jet d’eau sur les pupitres.')
  ],
  es: [['Bouton Arrêt essayé'], ['Arrêt d’urgence essayé'], ['Pas de redémarrage tout seul']],
  cr: [
    'Machine sans réaction après lavage.',
    'Contact du bouton Arrêt oxydé, resté ouvert.',
    'Bloc contact et joint remplacés.',
    'Pas de jet d’eau sur les pupitres.'
  ],
  ret: 'Une longue chaîne se coupe en deux : on mesure au milieu, puis au milieu de la mauvaise moitié. Et on ne ponte jamais un arrêt.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_volet',
  g: 'mot',
  n: 2,
  t: 'Il monte mais ne descend plus',
  s: 'Volet roulant : deux enroulements, deux chemins',
  cl: 'M. Masson',
  h: 'Lundi, 20 h',
  dec: 'nuit',
  tb: [
    ['ID1:AC', 'ec:16', 'vo:16', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: { cir: 'volet', on: ['Q'], open: ['S.▼~M.▼'], lab: { Q: 'C16 volets', S: 'Commande', M: 'Volet' } },
  hy: ['Le moteur est grillé', 'Le fil de la descente est coupé', 'L’interrupteur est usé'],
  p: [
    0,
    arr('Lundi, 20 h. Le volet de monsieur Masson est ouvert, et compte bien le rester.'),
    cli('Il *monte*, mais il ne *descend* plus. Je l’entends même pas forcer.', 0, {
      b: ['volet', 'Il ne descend plus']
    }),
    1,
    ban(
      'Un moteur de volet a deux enroulements : un pour monter, un pour descendre. Je demande la montée : il tourne.',
      '',
      { acts: ['S#1'], me: { t: 'V', a: 'M.▲', b: 'M.N', n: 'Moteur, montée', at: '230 V', ok: true } }
    ),
    hyp('La montée marche : le neutre, la phase et la moitié du moteur sont bons.', '...'),
    3,
    ban('Je demande la descente. Au moteur, borne descente : *zéro*. L’ordre n’arrive pas.', '', {
      acts: ['S#-1'],
      me: { t: 'V', a: 'M.▼', b: 'M.N', n: 'Moteur, descente', at: '230 V', ok: false }
    }),
    ban('À la sortie de l’interrupteur : *la tension est là*. L’interrupteur a fait son travail.', '', {
      me: { t: 'V', a: 'S.▼', b: 'Q.N', n: 'Commande, descente', at: '230 V', ok: true }
    }),
    hyp('L’ordre sort et n’arrive jamais. Il se perd *dans le câble*.', 'xox'),
    2,
    ...sec('C16 volets', 1),
    1,
    gp(
      'Dans le coffre, le câble frotte contre le tablier *à chaque passage*. Un fil sur quatre a fini par casser.',
      'cable',
      { a: { t: 'use', lab: 'usé par le frottement' } }
    ),
    4,
    gp(
      'Câble remplacé, avec une *boucle* et des colliers, loin du tablier. Boîte de connexion accessible dans le coffre.',
      'bornier',
      {
        a: {
          t: 'Volet roulant',
          f: [
            ['▲', '#1b2136'],
            ['▼', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        }
      }
    ),
    5,
    ban(
      'Descente, montée, descente. Il s’arrête tout seul *à chaque bout* : les fins de course sont bonnes.',
      '',
      { acts: ['fix', 'S#1', 'S#-1', 'S#-1'] }
    ),
    ess('Une dernière chose à lui dire.', 3),
    cr('Plus de cinq manœuvres d’affilée, et il se met en sécurité thermique : c’est normal.')
  ],
  es: [['Montée et descente'], ['Fins de course'], ['Jamais les deux ordres ensemble']],
  cr: [
    'Volet qui monte et ne descend plus.',
    'Fil de descente coupé par frottement.',
    'Câble remplacé et fixé loin du tablier.',
    'Après plusieurs manœuvres, pause de 15 minutes.'
  ],
  ret: 'Un sens marche et l’autre non : tout ce qui est commun aux deux est bon. Il ne reste que le chemin du sens qui manque.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'f_condo',
  g: 'mot',
  n: 3,
  t: 'Il faut le lancer à la main',
  s: 'Condensateur fatigué sur un moteur monophasé',
  cl: 'M. Boyer',
  h: 'Samedi, 10 h',
  hy: ['Le bobinage est coupé', 'Le condensateur est usé', 'La tension est trop faible'],
  p: [
    0,
    arr('Samedi, 10 h. Dans son garage, monsieur Boyer a une technique bien à lui.'),
    cli('La pompe *grogne*. Je pousse l’hélice avec un bâton, et elle part !', 1, {
      b: ['mot', 'Je la lance']
    }),
    el('Rangez le bâton. Ce que vous faites avec la main, une petite pièce devrait le faire.', {
      b: ['coup', 'On range le bâton']
    }),
    1,
    gp(
      'Un moteur monophasé ne sait pas démarrer seul. Un *condensateur* décale le courant d’un second enroulement et lui donne l’élan.',
      'app',
      { a: { q: 'pompe', br: 1 } }
    ),
    hyp('Il tourne une fois lancé : le bobinage principal est bon, la tension aussi.', 'x.x'),
    2,
    ...sec('C16 garage', 0),
    el(
      'Attention, un condensateur garde sa charge *courant coupé*. Je le décharge avec une résistance, jamais avec un tournevis.',
      { b: ['eclair', 'Encore chargé !'] }
    ),
    3,
    gp(
      'Son sommet est *bombé*. Je le débranche et je mesure : *4,1 microfarads*, pour 20 écrits dessus.',
      'cond',
      {
        a: { gonfle: 1 },
        me: { t: 'U', a: 'a', b: 'b', v: '4,1', n: 'Condensateur débranché', at: '20 µF ± 5 %', ok: false }
      }
    ),
    hyp('Il n’a plus que le cinquième de sa force. Plus d’élan, donc plus de démarrage.', 'xox'),
    4,
    gp(
      'Un neuf : *même capacité, 20 microfarads*, et une tension au moins égale, 450 volts. Du type « permanent », comme l’ancien.',
      'cond',
      {
        a: {},
        me: { t: 'U', a: 'a', b: 'b', v: '20,2', n: 'Condensateur neuf', at: '20 µF ± 5 %', ok: true }
      }
    ),
    5,
    gp('Elle démarre *au quart de tour*, seule. À la pince : 4,6 ampères, pour 4,8 sur la plaque.', 'app', {
      a: { q: 'pompe', br: 1 }
    }),
    ess('Dix démarrages de suite.', 3),
    cr('Une pièce à quinze euros, et le bâton retourne au jardin.')
  ],
  es: [['Dix démarrages sans aide'], ['Courant', '4,6 A'], ['Capot remis']],
  cr: [
    'Pompe qui grogne, à lancer à la main.',
    'Condensateur usé : 4,1 µF au lieu de 20.',
    'Condensateur remplacé à l’identique.',
    'Ne jamais lancer un moteur à la main.'
  ],
  ret: 'Un moteur monophasé qui part quand on le pousse : condensateur. On le décharge, on le mesure, et on remplace par la même capacité.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'f_couplage',
  g: 'mot',
  n: 4,
  t: 'Le moteur neuf fume',
  s: 'Étoile ou triangle : la plaque décide',
  cl: 'M. Perez',
  h: 'Mardi, 15 h 30',
  lieu: 'atelier',
  hy: [
    'Le moteur neuf est défectueux',
    'Le couplage ne va pas avec le réseau',
    'Le ventilateur est trop lourd'
  ],
  p: [
    0,
    arr('Mardi, 15 h 30. Un moteur livré ce matin, et déjà une odeur de vernis chaud.'),
    cli('Je l’ai branché *comme l’ancien*, barrette pour barrette. Il hurle et il fume.', 0, {
      b: ['chaud', 'Il fume']
    }),
    el('Coupé ? Bien. L’ancien et le neuf n’ont peut-être pas la même plaque.', {
      b: ['quest', 'Même plaque ?']
    }),
    1,
    gp(
      'Le neuf : *230/400 volts*. Chaque enroulement est fait pour 230. L’ancien était un 400/690.',
      'plaque',
      {
        a: {
          t: 'MOTEUR 3~',
          l: [
            ['Tension', '230/400 V', 1],
            ['Courant', '8,3 / 4,8 A'],
            ['Puissance', '2,2 kW'],
            ['cos φ', '0,82']
          ]
        }
      }
    ),
    gp(
      'Et dans la boîte : trois barrettes verticales. C’est un *triangle*. Chaque enroulement reçoit 400 volts.',
      'moteur',
      { a: { c: 'D', lab: 'triangle sur un réseau 400 V' } }
    ),
    hyp('230 prévus, 400 reçus. Le moteur est bon, on lui donne *presque le double*.', 'xox'),
    2,
    ...sec('Départ moteur', 1),
    3,
    gp(
      'A-t-il survécu ? Barrettes retirées, les trois enroulements : *2,9, 2,9, 3,0 ohms*. Égaux, bon signe.',
      'moteur',
      {
        a: { c: '' },
        me: {
          t: 'R',
          a: 'U',
          b: 'U2',
          v: '2,9',
          n: 'Enroulement U1 et U2',
          at: 'trois valeurs égales',
          ok: true
        }
      }
    ),
    gp('Et l’isolement vers la carcasse : *45 mégohms*. Il a eu chaud, il est encore bon.', 'moteur', {
      a: { c: '' },
      me: { t: 'M', a: 'U', b: 'T', v: '45', n: 'Bobinage vers la carcasse', at: 'plus de 0,5 MΩ', ok: true }
    }),
    4,
    gp(
      'Deux barrettes *à l’horizontale* sur W2, U2, V2 : c’est l’*étoile*. Chaque enroulement reçoit ses 230 volts.',
      'moteur',
      { a: { c: 'Y', lab: 'étoile' } }
    ),
    gp(
      'Et le relais thermique se règle sur la bonne moitié de la plaque : *4,8 ampères*, la valeur du 400 volts.',
      'therm',
      { a: { r: '4,8', an: 14, min: '4', max: '6' } }
    ),
    5,
    gp('Il tourne sans bruit. À la pince, en charge : *4,5 ampères*.', 'moteur', {
      a: { c: 'Y' },
      me: { t: 'A', a: 'U', v: '4,5', n: 'Phase 1, en charge', at: '4,8 A, plaque', ok: true }
    }),
    ess('Une heure en charge, main sur la carcasse.', 3),
    cr('Je scotche une photo du couplage dans l’armoire.')
  ],
  es: [['Trois phases équilibrées', '4,5 A'], ['Température normale'], ['Thermique réglé', '4,8 A']],
  cr: [
    'Moteur neuf qui fume au démarrage.',
    'Couplage triangle sur un 230/400 V, réseau 400 V.',
    'Couplage étoile, thermique réglé à 4,8 A.',
    'Lire la plaque avant de copier l’ancien câblage.'
  ],
  ret: 'La plus petite tension de la plaque est celle d’un enroulement. 230/400 sur réseau 400 : étoile. 400/690 sur réseau 400 : triangle.'
}));

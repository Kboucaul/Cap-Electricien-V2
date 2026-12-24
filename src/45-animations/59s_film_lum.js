/** Interventions filmées : éclairage (voir 59m_film_moteur.js) */
const FL_TBL = [
  ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
  ['ID2:A', 'cu:20', 'pl:32', 'll:20']
];

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_ampoule',
  g: 'lum',
  n: 1,
  sim: 'lampe',
  t: 'Le salon reste noir',
  s: 'La panne la plus simple, prouvée quand même',
  cl: 'Mme Leroy',
  h: 'Lundi, 17 h 30',
  tb: FL_TBL,
  m: {
    cir: 'sa',
    on: ['Q', 'S'],
    dev: { E: 'burnt' },
    lab: { Q: 'C16 éclairage', S: 'Interrupteur', E: 'Salon' }
  },
  hy: ['L’ampoule est morte', 'L’interrupteur ne ferme plus', 'Un fil est coupé'],
  p: [
    0,
    arr('Lundi, 17 h 30. La nuit tombe, et le plafonnier de madame Leroy ne s’allume plus.'),
    cli('J’ai appuyé vingt fois. Les autres pièces marchent.', 0, { b: ['noir', 'Une seule pièce'] }),
    el('Vous avez essayé une autre ampoule ?', { b: ['lampe', 'Autre ampoule ?'] }),
    cli('Je n’arrive pas à l’atteindre.', 0, { b: ['non', 'Trop haut'] }),
    1,
    tab(
      'Le disjoncteur éclairage est levé, les autres pièces l’ont confirmé. Le tableau est *hors de cause*.',
      [],
      { sur: 'ec' }
    ),
    hyp(
      'Une seule lampe éteinte : il reste trois suspects, et je commence par *le plus facile à essayer*.',
      '...'
    ),
    3,
    gp(
      'Courant coupé, ampoule dévissée. À l’ohmmètre, entre le culot et le plot central : *infini*. Le filament est coupé.',
      'ampoule',
      {
        a: {},
        me: {
          t: 'R',
          a: 'a',
          b: 'b',
          v: 'OL',
          n: 'Entre le plot et le culot',
          at: 'des centaines d’Ω',
          ok: false
        }
      }
    ),
    ban(
      'Je vérifie que rien d’autre ne se cache : interrupteur fermé, la douille reçoit bien *la tension du réseau*.',
      '',
      {
        me: { t: 'V', a: 'E.L', b: 'E.N', n: 'À la douille', at: '230 V', ok: true }
      }
    ),
    hyp(
      'L’interrupteur ferme, les fils arrivent. C’était l’ampoule, et *je le sais*, je ne l’ai pas supposé.',
      'oxx'
    ),
    4,
    gp(
      'Une LED de même culot. Je lis la puissance maximale gravée sur le luminaire avant de choisir.',
      'led',
      { a: { k: 0.9, jour: 1, lab: 'même culot, puissance respectée' } }
    ),
    5,
    ban('Remise en service. La lampe s’allume, dans les deux sens.', '', { acts: ['fix', 'S', 'S'] }),
    ess('Dix minutes en tout. Et une cliente rassurée.', 3),
    cr('Je note le type d’ampoule : la prochaine fois, elle saura quoi acheter.')
  ],
  es: [['Tension à la douille', '228 V'], ['Allumage et extinction'], ['Luminaire bien refixé']],
  cr: [
    'Plafonnier du salon éteint, le reste marche.',
    'Ampoule hors service.',
    'Ampoule LED posée, tension contrôlée.',
    'Couper le disjoncteur avant de changer une ampoule.'
  ],
  ret: 'Une seule lampe éteinte : essaie une ampoule qui marche avant d’ouvrir quoi que ce soit. Puis mesure, pour être sûr qu’il n’y a rien d’autre.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_inter',
  g: 'lum',
  n: 1,
  sim: 'inter',
  t: 'Clic, et rien',
  s: 'Un interrupteur mort, trouvé à la tension puis à l’ohmmètre',
  cl: 'M. Fontaine',
  h: 'Mardi, 9 h',
  tb: FL_TBL,
  m: {
    cir: 'sa',
    on: ['Q', 'S'],
    dev: { S: 'hs' },
    lab: { Q: 'C16 éclairage', S: 'Interrupteur', E: 'Chambre' }
  },
  hy: ['L’ampoule', 'L’interrupteur', 'Le retour de lampe est coupé'],
  p: [
    0,
    arr('Mardi, 9 h. Dans la chambre de monsieur Fontaine, l’interrupteur est devenu tout mou.'),
    cli('Avant, ça faisait *clic*. Maintenant ça fait… rien. J’ai déjà changé l’ampoule.', 0, {
      b: ['son', 'Plus de clic']
    }),
    1,
    hyp('Ampoule neuve : je la barre. Je remonte le chemin de la phase.', 'x..'),
    3,
    ban('Interrupteur sur marche, je mesure à la lampe : *zéro*. La phase n’arrive pas jusque-là.', '', {
      me: { t: 'V', a: 'E.L', b: 'E.N', n: 'À la lampe', at: '230 V', ok: false }
    }),
    ban('À l’entrée de l’interrupteur : la tension *est là*.', '', {
      me: { t: 'V', a: 'S.L', b: 'Q.N', n: 'Entrée de l’interrupteur', at: '230 V', ok: true }
    }),
    ban('À sa sortie, toujours sur marche : *zéro*. Elle entre et ne ressort pas.', '', {
      me: { t: 'V', a: 'S.1', b: 'Q.N', n: 'Sortie de l’interrupteur', at: '230 V', ok: false }
    }),
    2,
    ...sec('C16 éclairage', 1),
    3,
    gp(
      'Interrupteur débranché, sur marche : *infini* entre ses deux bornes. Fermé, il devrait lire presque zéro.',
      'inter',
      {
        a: { casse: 1 },
        me: { t: 'C', a: 'L', b: '1', v: 'OL', n: 'Interrupteur sur marche', at: 'presque 0 Ω', ok: false }
      }
    ),
    hyp(
      'La petite lame à l’intérieur est cassée. C’est mécanique, ça arrive après trente ans de clics.',
      'xox'
    ),
    4,
    gp(
      'Mécanisme neuf. *La phase sur L*, le retour de lampe sur l’autre borne. Et je tire sur chaque fil.',
      'inter',
      { a: {} }
    ),
    5,
    ban('Sous tension : la lampe répond au premier clic.', '', { acts: ['fix', 'S', 'S'] }),
    ess('Dernier tour.', 3),
    cr('Je propose de contrôler les autres interrupteurs du même âge.')
  ],
  es: [['Allumage et extinction'], ['Phase bien coupée, lampe éteinte', '0 V'], ['Plaque droite, sans jeu']],
  cr: [
    'Interrupteur sans clic, lampe éteinte.',
    'Contact de l’interrupteur cassé.',
    'Mécanisme remplacé.',
    'Même âge partout : les autres suivront.'
  ],
  ret: 'La tension entre et ne sort pas : l’appareil entre les deux points de mesure est coupé. Cette idée marche pour un interrupteur, un contacteur, un fusible.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_bleucoupe',
  g: 'lum',
  n: 3,
  t: 'Éteint, mais pas mort',
  s: 'L’interrupteur qui coupe le neutre',
  cl: 'M. Lemoine',
  h: 'Jeudi, 10 h',
  tb: FL_TBL,
  m: {
    cir: 'sa',
    on: ['x:Q.L~S.L', 'x:S.1~E.L', 'x:E.N~Q.N', 'n:Q.L~E.L:L', 'n:E.N~S.1:N', 'n:S.L~Q.N:N', 'Q'],
    lab: { Q: 'C16 éclairage', S: 'Interrupteur', E: 'Cave' }
  },
  hy: ['La lampe est défectueuse', 'La douille est cassée', 'L’interrupteur coupe le neutre'],
  p: [
    0,
    arr('Jeudi, 10 h. Monsieur Lemoine a pris une décharge en changeant une ampoule *éteinte*.'),
    cli('L’interrupteur était sur arrêt, j’en suis sûr ! Et j’ai pris le jus quand même.', 0, {
      b: ['picote', 'Sur arrêt !']
    }),
    el('Je vous crois. Et ça me fait déjà penser à quelque chose.', { b: ['oui', 'Je vous crois'] }),
    3,
    ban(
      'Interrupteur sur arrêt, lampe éteinte. Phase et neutre à la douille : *zéro*. Tout a l’air sûr.',
      '',
      { me: { t: 'V', a: 'E.L', b: 'E.N', n: 'Phase et neutre, lampe éteinte', at: 'presque 0 V', ok: true } }
    ),
    ban(
      'Mais entre la phase et *la terre* : 230 volts. La douille est restée sous tension, lampe éteinte.',
      '',
      { me: { t: 'V', a: 'E.L', b: 'E.PE', n: 'Phase et terre, lampe éteinte', at: '0 V', ok: false } }
    ),
    1,
    hyp('La phase arrive toujours à la lampe. Donc l’interrupteur coupe *autre chose*.', 'xx.'),
    2,
    ...sec('C16 éclairage', 2),
    1,
    gp(
      'J’ouvre l’interrupteur : *deux fils bleus*. Il coupe le neutre. La lampe s’éteint, mais la phase reste au bout des doigts.',
      'inter',
      { a: { bleu: 1 } }
    ),
    hyp('Ça marchait depuis vingt ans. Une lampe qui obéit ne prouve pas un câblage correct.', 'xxo'),
    4,
    gp(
      'Je refais la connexion : la *phase* passe par l’interrupteur, le neutre va *directement* à la lampe. Et le retour de lampe aura une vraie couleur, l’orange.',
      'inter',
      { a: {} }
    ),
    5,
    ban(
      'Interrupteur sur arrêt, phase et terre à la douille : *2 volts*, autant dire rien. Cette fois, éteint veut dire hors tension.',
      '',
      {
        acts: ['x:Q.L~E.L', 'x:E.N~S.1', 'x:S.L~Q.N', 'n:Q.L~S.L:L', 'n:S.1~E.L:R', 'n:E.N~Q.N:N'],
        me: { t: 'V', a: 'E.L', b: 'E.PE', n: 'Phase et terre, lampe éteinte', at: 'presque 0 V', ok: true }
      }
    ),
    ess('Je vérifie tous les interrupteurs de la maison : l’erreur vient rarement seule.', 3),
    cr('Et je rappelle la règle : pour changer une ampoule, on coupe *au tableau*.')
  ],
  es: [
    ['Lampe éteinte, phase et terre', '2 V'],
    ['Autres points lumineux contrôlés'],
    ['Culot relié au neutre']
  ],
  cr: [
    'Décharge en changeant une ampoule, interrupteur sur arrêt.',
    'Interrupteur câblé sur le neutre.',
    'Phase remise sur l’interrupteur.',
    'Couper au tableau avant de changer une ampoule.'
  ],
  ret: 'L’interrupteur coupe toujours la phase. Pour le vérifier : lampe éteinte, mesure entre la phase de la douille et la terre. Il faut zéro.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_vv',
  g: 'lum',
  n: 2,
  sim: 'vvnav',
  t: 'Le va-et-vient à moitié',
  s: 'Une navette prise pour le commun',
  cl: 'Mme Bonnet',
  h: 'Samedi, 9 h 30',
  tb: FL_TBL,
  m: {
    cir: 'vv',
    on: ['x:Q.L~S1.C', 'x:S1.1~S2.1', 'n:Q.L~S1.1:L', 'n:S1.C~S2.1:R', 'Q'],
    lab: { Q: 'C16 éclairage', S1: 'Bas', S2: 'Haut', E: 'Escalier' }
  },
  hy: ['L’ampoule', 'Un des deux boutons est cassé', 'Deux fils inversés sur un bouton'],
  p: [
    0,
    arr('Samedi, 9 h 30. Madame Bonnet a repeint son escalier, et remonté les boutons elle-même.'),
    cli(
      'Avant, j’allumais d’en bas et j’éteignais d’en haut. Maintenant, il faut que *l’autre* soit dans le bon sens.',
      0,
      { b: ['lampe', 'Une fois sur deux'] }
    ),
    el('Vous avez débranché les fils pour peindre ?', { b: ['quest', 'Fils débranchés ?'] }),
    cli('Oui… et je les ai remis comme je pouvais.', 1, { b: ['outil', 'Au hasard'] }),
    1,
    ban(
      'Je fais les quatre essais : haut, bas, haut, bas. La lampe ne s’allume que dans *un seul* cas sur quatre. Il en faut deux.',
      '',
      { acts: ['S1', 'S2', 'S1', 'S2'] }
    ),
    hyp('Ça marche dans une position : l’ampoule et les fils sont bons. C’est l’ordre qui ne va pas.', 'x..'),
    2,
    ...sec('C16 éclairage', 0),
    1,
    gp(
      'Derrière le bouton du bas, la phase est sur une *navette* au lieu du *commun*. Le commun, c’est la borne marquée L ou d’une vis d’une autre couleur.',
      'bornier',
      {
        a: {
          t: 'Va-et-vient du bas',
          f: [
            ['1', 'L', 'lache'],
            ['2', 'R'],
            ['L', 'R', 'lache']
          ]
        }
      }
    ),
    3,
    gp(
      'Dans le doute, je cherche le commun à l’ohmmètre : c’est la borne qui touche *l’une ou l’autre* des deux autres, selon la position. Elle bipe ici.',
      'bornier',
      {
        a: {
          t: 'Va-et-vient débranché',
          f: [
            ['1', 'R'],
            ['2', 'R'],
            ['L', 'L']
          ]
        },
        me: { t: 'C', a: 'L', b: '1', v: '0,1', n: 'Commun vers borne 1', at: 'presque 0 Ω', ok: true }
      }
    ),
    hyp('Deux fils inversés, rien de cassé. Je n’ai pas besoin de vendre un bouton neuf.', 'xxo'),
    4,
    gp(
      'En bas : la *phase* au commun, les deux navettes sur 1 et 2. En haut : les navettes, et le *retour de lampe* au commun.',
      'bornier',
      {
        a: {
          t: 'Va-et-vient du bas',
          f: [
            ['1', 'R'],
            ['2', 'R'],
            ['L', 'L']
          ]
        }
      }
    ),
    5,
    ban('Je refais les quatre essais. Chaque bouton change l’état de la lampe, *à chaque fois*.', '', {
      acts: ['x:Q.L~S1.1', 'x:S1.C~S2.1', 'n:Q.L~S1.C:L', 'n:S1.1~S2.1:R', 'S1', 'S2', 'S1', 'S2']
    }),
    ess('Quatre positions, quatre essais. Jamais moins.', 3),
    cr('Je lui conseille la photo, avant de débrancher : ça coûte zéro.')
  ],
  es: [['Quatre combinaisons essayées'], ['Phase bien coupée'], ['Plaques refixées']],
  cr: [
    'Va-et-vient qui ne marche que dans une position.',
    'Phase et navette inversées au bouton du bas.',
    'Commun et navettes remis à leur place.',
    'Une photo avant de débrancher des fils.'
  ],
  ret: 'Un va-et-vient a un commun et deux navettes. Phase au commun du premier, lampe au commun du second. On teste toujours les quatre combinaisons.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_teleru',
  g: 'lum',
  n: 2,
  sim: 'tlbob',
  t: 'Le couloir ne claque plus',
  s: 'La bobine d’un télérupteur, tension puis résistance',
  cl: 'M. Gauthier',
  h: 'Vendredi, 14 h',
  lieu: 'immeuble',
  tb: [
    ['ID1:AC', 'ec:16:Couloir', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: {
    cir: 'tl',
    on: ['Q'],
    dev: { K: 'coil' },
    lab: { Q: 'C16 couloir', B1: 'Poussoir entrée', B2: 'Poussoir fond', K: 'Télérupteur', E: 'Couloir' }
  },
  hy: ['Les deux poussoirs', 'La bobine du télérupteur', 'Le contact du télérupteur'],
  p: [
    0,
    arr('Vendredi, 14 h. Un long couloir, deux poussoirs, et plus de lumière.'),
    cli('Avant, au tableau, ça faisait *clac* à chaque appui. Plus rien.', 0, { b: ['son', 'Plus de clac'] }),
    el('Ce silence, c’est une information. La commande n’arrive pas, ou le télérupteur n’écoute plus.', {
      b: ['son', 'Pas de clac']
    }),
    1,
    ban('J’appuie sur l’un puis sur l’autre. Pas un bruit.', '', { acts: ['+B1', '-B1', '+B2', '-B2'] }),
    hyp('Deux poussoirs qui lâchent le même jour ? Peu probable.', '...'),
    3,
    ban(
      'Un aide maintient le poussoir appuyé. Aux bornes de la bobine, A1 et A2 : *la tension arrive*. Les poussoirs font leur travail.',
      'K',
      {
        acts: ['+B1'],
        me: { t: 'V', a: 'K.A1', b: 'K.A2', n: 'Bobine, poussoir appuyé', at: '230 V', ok: true }
      }
    ),
    hyp('Alimentée et muette : la bobine est coupée. Un dernier contrôle, hors tension.', 'x..'),
    2,
    ...sec('C16 couloir', 1),
    3,
    ban(
      'Fils de la bobine débranchés, je mesure sa résistance : *infini*. Une bonne bobine donne quelques milliers d’ohms.',
      'K',
      {
        acts: ['-B1', 'Q'],
        sans: 1,
        me: { t: 'R', a: 'K.A1', b: 'K.A2', n: 'Résistance de la bobine', at: 'quelques kΩ', ok: false }
      }
    ),
    hyp('Fil de bobine coupé. Le télérupteur se remplace, il ne se répare pas.', 'xox'),
    4,
    ban('Télérupteur neuf, *même tension de bobine* : 230 volts. Je recâble borne pour borne.', 'K', {
      acts: ['fix'],
      sans: 1,
      me: { t: 'R', a: 'K.A1', b: 'K.A2', n: 'Bobine neuve', at: 'quelques kΩ', ok: true }
    }),
    5,
    ban('Un appui, allumé. Un appui à l’autre bout, éteint. Et le *clac* est revenu.', '', {
      acts: ['Q', '+B1', '-B1', '+B2', '-B2']
    }),
    ess('Je fais les deux poussoirs, plusieurs fois.', 3),
    cr('Je note la référence du nouveau.')
  ],
  es: [['Chaque poussoir allume et éteint'], ['Pas d’échauffement'], ['Repérage au tableau à jour']],
  cr: [
    'Couloir sans lumière, télérupteur silencieux.',
    'Bobine coupée : 230 V présents, résistance infinie.',
    'Télérupteur remplacé.',
    'Rien à prévoir.'
  ],
  ret: 'Une bobine alimentée qui ne colle pas : mesure sa résistance hors tension. Infini, elle est coupée. C’est vrai pour un télérupteur comme pour un contacteur.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_poussoir',
  g: 'lum',
  n: 2,
  sim: 'tlbp',
  t: 'Le télérupteur brûlant',
  s: 'Un poussoir resté coincé',
  cl: 'Mme Mercier',
  h: 'Mercredi, 16 h',
  tb: [
    ['ID1:AC', 'ec:16:Couloir', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: {
    cir: 'tl3',
    on: ['Q', '+B2'],
    lab: { Q: 'C16 couloir', B1: 'Entrée', B2: 'Milieu', B3: 'Fond', K: 'Télérupteur' }
  },
  hy: ['Le télérupteur est usé', 'Un poussoir reste fermé', 'Trop de lampes'],
  p: [
    0,
    arr('Mercredi, 16 h. Trois poussoirs, un couloir allumé en permanence.'),
    cli('La lumière ne s’éteint plus, et ça *bourdonne* dans le tableau.', 0, { b: ['son', 'Ça bourdonne'] }),
    1,
    tab(
      'Au tableau, le télérupteur est chaud à la main. Une bobine de télérupteur n’est faite que pour *de courtes impulsions*.',
      [],
      { sur: 'ec' }
    ),
    hyp('Quelque chose la maintient sous tension en permanence.', '..x'),
    3,
    ban('Personne n’appuie, et pourtant : tension *permanente* sur la bobine.', 'K', {
      me: { t: 'V', a: 'K.A1', b: 'K.A2', n: 'Bobine, personne n’appuie', at: '0 V', ok: false }
    }),
    2,
    ...sec('C16 couloir', 2),
    3,
    ban(
      'Ils sont trois en parallèle : un seul suffit. Je débranche et je teste *un par un*, sans appuyer. L’entrée : ouvert, il est bon.',
      'B1 B2 B3',
      {
        acts: ['Q', 'x:B1.2~B2.2', 'x:B2.2~B3.2'],
        sans: 1,
        me: { t: 'C', a: 'B1.1', b: 'B1.2', v: 'OL', n: 'Poussoir entrée, relâché', at: 'OL', ok: true }
      }
    ),
    ban(
      'Celui du milieu : *0,2 ohm* sans que personne ne le touche. Il est resté collé, une couche de peinture bloque la touche.',
      'B1 B2 B3',
      {
        sans: 1,
        hl: 'B2',
        me: { t: 'C', a: 'B2.1', b: 'B2.2', v: '0,2', n: 'Poussoir milieu, relâché', at: 'OL', ok: false }
      }
    ),
    hyp('Voilà pourquoi la bobine chauffait : elle était appuyée jour et nuit.', 'xox'),
    4,
    ban(
      'Poussoir neuf au milieu. Et je remplace *aussi le télérupteur* : sa bobine a cuit pendant des semaines, je ne lui fais plus confiance.',
      'B1 B2 B3',
      { acts: ['-B2', 'n:B1.2~B2.2:R', 'n:B2.2~B3.2:R'], sans: 1, hl: 'B2 K' }
    ),
    5,
    ban('Remise en service : la bobine est au repos, *zéro volt*, et chaque poussoir répond.', 'K', {
      acts: ['Q', '+B1', '-B1'],
      me: { t: 'V', a: 'K.A1', b: 'K.A2', n: 'Bobine, personne n’appuie', at: '0 V', ok: true }
    }),
    ess('Trois poussoirs, allumage et extinction de chacun.', 3),
    cr('Et la prochaine fois, on démonte les plaques avant de peindre.')
  ],
  es: [['Trois poussoirs essayés'], ['Bobine au repos', '0 V'], ['Télérupteur froid après 15 min']],
  cr: [
    'Couloir toujours allumé, télérupteur brûlant.',
    'Poussoir bloqué fermé par la peinture.',
    'Poussoir et télérupteur remplacés.',
    'Démonter les plaques avant de peindre.'
  ],
  ret: 'Un télérupteur qui bourdonne ou qui chauffe : un poussoir est resté fermé. Ils sont en parallèle, on les teste un par un, débranchés.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_luit',
  g: 'lum',
  n: 2,
  t: 'La LED qui luit la nuit',
  s: 'Le voyant de l’interrupteur laisse passer un filet',
  cl: 'M. Renard',
  h: 'Mardi, 21 h',
  dec: 'nuit',
  tb: FL_TBL,
  m: { cir: 'sav', on: ['Q'], lab: { Q: 'C16 éclairage', S: 'Interrupteur', H: 'Voyant', E: 'Chambre' } },
  hy: [
    'L’interrupteur ne coupe plus',
    'Le voyant laisse passer un petit courant',
    'Les ampoules sont mauvaises'
  ],
  p: [
    0,
    arr('Mardi, 21 h. Monsieur Renard dort mal depuis qu’il est passé aux LED.'),
    cli('Lumière éteinte, elles *brillent encore* un peu. Avec les anciennes ampoules, jamais.', 0, {
      b: ['lampe', 'Éteintes, elles luisent']
    }),
    1,
    gp(
      'Dans le noir, on le voit bien : une lueur faible. Et sur l’interrupteur, un petit voyant orange allumé.',
      'led',
      { a: { k: 0.16, lab: 'éteinte… ou presque' } }
    ),
    hyp(
      'Le voyant doit bien se refermer quelque part pour briller. *À travers la lampe*, par exemple.',
      '...'
    ),
    3,
    ban(
      'Interrupteur ouvert, je mesure à la lampe : *quelques volts*. Une ancienne ampoule n’aurait rien vu. Une LED, si.',
      '',
      { me: { t: 'V', a: 'E.L', b: 'E.N', n: 'À la lampe, éteinte', at: '0 V', ok: false } }
    ),
    2,
    ...sec('C16 éclairage', 1),
    1,
    gp(
      'Derrière la touche : le voyant est *en parallèle* du contact. Quand le contact s’ouvre, lui laisse passer un filet de courant.',
      'inter',
      { a: { voy: 1 } }
    ),
    hyp('Rien n’est cassé. Ce sont deux matériels faits pour des époques différentes.', 'xox'),
    4,
    ban(
      'Le plus simple : retirer le voyant. S’il y tient, je pose un *module pour LED* aux bornes de la lampe, qui absorbe ce filet.',
      '',
      { acts: ['Q', 'x:S.L~H.X1', 'x:S.1~H.X2', 'x:H.X2~E.L', 'n:S.1~E.L:R'], sans: 1 }
    ),
    5,
    ban('Interrupteur ouvert, à la lampe : *zéro*. Le noir complet.', '', {
      acts: ['Q'],
      me: { t: 'V', a: 'E.L', b: 'E.N', n: 'À la lampe, éteinte', at: '0 V', ok: true }
    }),
    ess('On éteint tout, et on attend dix secondes dans le noir.', 3),
    cr('Je note le modèle de l’interrupteur : la chambre des enfants a le même.')
  ],
  es: [['Lampe éteinte', '0 V'], ['Noir complet constaté'], ['Allumage normal']],
  cr: [
    'LED qui luisent, interrupteur ouvert.',
    'Courant du voyant à travers les lampes.',
    'Voyant retiré.',
    'Avec des LED, choisir un voyant prévu pour.'
  ],
  ret: 'Une LED s’allume avec presque rien. Voyant d’interrupteur ou longs fils côte à côte : un filet de courant suffit. On supprime le voyant ou on ajoute un module prévu pour.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_detecteur',
  g: 'lum',
  n: 1,
  t: 'La terrasse allumée en plein jour',
  s: 'Détecteur, marche forcée et réglages',
  cl: 'Mme Chevalier',
  h: 'Jeudi, 11 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ex:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: {
    cir: 'det',
    on: ['Q', 'S'],
    lab: { Q: 'C16 extérieur', D: 'Détecteur', S: 'Marche forcée', E: 'Terrasse' }
  },
  hy: ['Le détecteur est mort', 'La marche forcée est restée enclenchée', 'Le réglage de luminosité'],
  p: [
    0,
    arr('Jeudi, 11 h. Grand soleil, et le projecteur de madame Chevalier éclaire la terrasse.'),
    cli('Il ne s’éteint plus depuis dimanche. Le détecteur est *mort*, non ?', 0, {
      b: ['sol', 'Allumé en plein jour']
    }),
    el('Peut-être. Mais je regarde le plus bête avant de commander une pièce.', {
      b: ['quest', 'Le plus simple d’abord']
    }),
    1,
    ban(
      'Le détecteur commande la lampe par sa sortie S. Et un interrupteur, *en parallèle*, permet de forcer l’allumage.',
      '',
      { hl: 'D S' }
    ),
    hyp('Deux chemins mènent à cette lampe. J’en coupe un, et je regarde.', '...'),
    ban('J’ouvre l’interrupteur de marche forcée : *la lampe s’éteint*.', '', { acts: ['S'] }),
    hyp('Il était caché derrière le rideau, sur marche depuis le repas de dimanche.', 'xox'),
    3,
    ban('Je vérifie quand même le détecteur. Au repos, sa sortie est à *zéro*.', '', {
      me: { t: 'V', a: 'D.S', b: 'D.N', n: 'Sortie du détecteur, au repos', at: '0 V', ok: true }
    }),
    ban(
      'Je passe la main devant : sa sortie passe à *la tension du réseau* et la lampe s’allume. Il est en pleine forme.',
      '',
      {
        acts: ['D'],
        me: { t: 'V', a: 'D.S', b: 'D.N', n: 'Sortie du détecteur, présence', at: '230 V', ok: true }
      }
    ),
    4,
    el('Tant que j’y suis, je règle le seuil sur « nuit » et la durée sur deux minutes.', {
      b: ['temps', 'Nuit, 2 minutes']
    }),
    cli('Je me sens un peu bête…', 1, { b: ['pt', ''] }),
    el(
      'Pas du tout. C’est l’appel le plus courant avec les détecteurs. Je mets une étiquette sur l’interrupteur.',
      { b: ['oui', 'Une étiquette'] }
    ),
    5,
    ess('Dernier tour.', 3),
    cr('Facture honnête : un déplacement, un réglage, aucune pièce.')
  ],
  es: [['Repos : lampe éteinte'], ['Présence : lampe allumée'], ['Seuil réglé sur la nuit']],
  cr: [
    'Projecteur allumé en permanence.',
    'Marche forcée restée enclenchée.',
    'Interrupteur ouvert et repéré, détecteur réglé.',
    'Aucune pièce à changer.'
  ],
  ret: 'Deux commandes en parallèle : si l’une est fermée, l’autre ne peut plus rien éteindre. On ouvre un chemin à la fois avant d’accuser l’appareil.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_spots',
  g: 'lum',
  n: 2,
  t: 'Six spots d’un coup',
  s: 'Très basse tension : mesurer avant et après l’alimentation',
  cl: 'M. Roussel',
  h: 'Lundi, 18 h 45',
  dec: 'nuit',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'sb:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  hy: ['Les six spots', 'L’alimentation 12 volts', 'L’interrupteur'],
  p: [
    0,
    arr('Lundi, 18 h 45. La salle de bains de monsieur Roussel est dans le noir.'),
    cli('Les six spots se sont éteints *en même temps*.', 0, { b: ['noir', 'Tous ensemble'] }),
    el('Six lampes ne meurent pas ensemble. Je cherche ce qu’elles ont *en commun*.', {
      b: ['quest', 'Leur point commun ?']
    }),
    1,
    hyp('Un seul interrupteur et une seule alimentation pour les six.', 'x..'),
    gp(
      'Au-dessus du faux plafond, je trouve le bloc : il transforme le 230 volts en *12 volts continus*.',
      'driver',
      { a: {} }
    ),
    3,
    gp('À l’entrée, interrupteur sur marche : *230 volts*. L’interrupteur est innocent.', 'driver', {
      a: {},
      me: { t: 'V', a: 'L', b: 'N', v: '230', n: 'Entrée du bloc', at: '230 V', ok: true }
    }),
    gp('À la sortie, je passe le multimètre *en continu* : *0 volt*. Il devrait y en avoir 12.', 'driver', {
      a: { hs: 1 },
      me: { t: 'DC', a: 'p', b: 'n', v: '0', n: 'Sortie du bloc', at: '12 V', ok: false }
    }),
    hyp('Il reçoit et ne donne plus. C’est lui.', 'xox'),
    2,
    ...sec('C16 éclairage', 0),
    4,
    gp(
      'Six spots de 5 watts : *30 watts*. L’ancien bloc était un 30 watts, sans marge, *enfoui dans la laine de verre*. Il a cuit.',
      'driver',
      { a: { hs: 1, lab: 'chargé à fond, sans air' } }
    ),
    gp(
      'Je pose un bloc de *50 watts*, posé sur une plaque, à l’air libre, et accessible par un trou de spot.',
      'driver',
      { a: { p: '50 W', lab: 'de la marge et de l’air' } }
    ),
    5,
    gp('Sortie : *12,1 volts*. Les six spots s’allument.', 'driver', {
      a: { p: '50 W' },
      me: { t: 'DC', a: 'p', b: 'n', v: '12,1', n: 'Sortie du bloc', at: '12 V', ok: true }
    }),
    ess('Une demi-heure allumés, et je touche le bloc : tiède, pas chaud.', 3),
    cr('Je note où se cache l’alimentation : le prochain me remerciera.')
  ],
  es: [['Six spots allumés'], ['Sortie du bloc', '12,1 V'], ['Bloc tiède après 30 min']],
  cr: [
    'Six spots éteints ensemble.',
    'Alimentation 12 V morte : trop chargée, sous l’isolant.',
    'Bloc de 50 W posé à l’air libre.',
    'Emplacement noté sur le plan.'
  ],
  ret: 'Plusieurs appareils tombent ensemble : cherche leur point commun. Pour une alimentation, on mesure l’entrée en alternatif et la sortie en continu.'
}));

film(({ arr, cli, el, tab, ban, gp, hyp, ess, cr, sec }) => ({
  id: 'f_domino',
  g: 'lum',
  n: 2,
  t: 'La moitié du couloir',
  s: 'Un fil échappé dans une boîte de dérivation',
  cl: 'M. Fernandez',
  h: 'Mercredi, 13 h 30',
  tb: FL_TBL,
  m: {
    cir: 'sa2',
    on: ['Q', 'S'],
    open: ['W.b~E1.L'],
    lab: { Q: 'C16 éclairage', S: 'Interrupteur', W: 'Boîte', E1: 'Couloir 1', E2: 'Couloir 2' }
  },
  hy: ['L’ampoule du couloir 1', 'Un fil sorti dans la boîte', 'L’interrupteur'],
  p: [
    0,
    arr('Mercredi, 13 h 30. Deux lampes, un seul interrupteur, et une seule qui s’allume.'),
    cli('J’ai échangé les ampoules : celle qui ne marchait pas *marche dans l’autre*.', 1, {
      b: ['lampe', 'J’ai échangé']
    }),
    el('Excellent réflexe : vous venez de m’éviter deux mesures.', { b: ['oui', 'Bien vu'] }),
    1,
    hyp(
      'L’ampoule est bonne, l’interrupteur aussi puisqu’il allume l’autre. Il ne reste que *le chemin* vers cette lampe.',
      'x.x'
    ),
    3,
    ban('Lampe 2 : tension normale. Lampe 1 : *rien*.', 'E1 W', {
      me: { t: 'V', a: 'E1.L', b: 'E1.N', n: 'À la lampe 1', at: '230 V', ok: false }
    }),
    ban('Dans la boîte, la borne commune du retour de lampe est pourtant *bien alimentée*.', 'E1 W Q', {
      me: { t: 'V', a: 'W.a', b: 'Q.N', n: 'Dans la boîte', at: '230 V', ok: true }
    }),
    2,
    ...sec('C16 éclairage', 2),
    1,
    gp(
      'Je regarde de plus près : le fil orange de la lampe 1 est *sorti de son vieux domino*. La vis a écrasé le brin, il a cassé net.',
      'boite',
      { a: { sorti: 1, c: 'R', lab: 'fil échappé' } }
    ),
    hyp('Un domino mal serré tient des années… jusqu’à une porte qui claque.', 'xox'),
    4,
    gp(
      'Je recoupe, je dénude, et je remplace le domino par des *connecteurs à levier*. Chaque fil est visible et tiré à la main.',
      'boite',
      { a: { c: 'R', lab: 'connecteurs neufs' } }
    ),
    5,
    ban('Les deux lampes s’allument ensemble.', 'E1 E2', {
      acts: ['fix'],
      me: { t: 'V', a: 'E1.L', b: 'E1.N', n: 'À la lampe 1', at: '230 V', ok: true }
    }),
    ess('Et je referme la boîte *avec son couvercle*.', 3),
    cr('Je refais les autres connexions de la boîte : elles ont le même âge.')
  ],
  es: [
    ['Deux lampes allumées', '228 V'],
    ['Connexions refaites et tirées'],
    ['Couvercle vissé, boîte accessible']
  ],
  cr: [
    'Une lampe sur deux éteinte.',
    'Fil cassé dans un domino de la boîte.',
    'Connexions refaites avec des connecteurs à levier.',
    'Une boîte doit rester accessible.'
  ],
  ret: 'Échanger deux ampoules, c’est déjà mesurer. Ensuite, on cherche entre le dernier point alimenté et le premier qui ne l’est plus.'
}));

film(({ arr, cli, el, tab, gp, hyp, ess, cr, sec }) => ({
  id: 'f_variateur',
  g: 'lum',
  n: 2,
  t: 'Discothèque au salon',
  s: 'Variateur et LED qui ne s’entendent pas',
  cl: 'Mme Arnaud',
  h: 'Samedi, 20 h',
  dec: 'nuit',
  tb: FL_TBL,
  hy: ['Un mauvais contact', 'Les LED ne sont pas variables', 'Une tension instable'],
  p: [
    0,
    arr('Samedi, 20 h. Chez madame Arnaud, le lustre clignote dès qu’on baisse la lumière.'),
    cli('À fond, ça va. Au milieu, *ça clignote*, et ça bourdonne.', 0, { b: ['lampe', 'Ça clignote'] }),
    el('Vous avez changé les ampoules récemment ?', { b: ['quest'] }),
    cli('Oui, des LED, le mois dernier. Cinq, dans le lustre.', 1, { b: ['oui', '5 LED neuves'] }),
    1,
    gp('Le voilà, en direct : variateur au milieu, lumière qui saute.', 'led', {
      a: { k: 0.7, cl: 1, lab: 'variateur à mi-course' }
    }),
    hyp('Trois pistes. La boîte des ampoules est encore dans la poubelle : je lis.', '...'),
    gp(
      'Écrit en tout petit : *« ne convient pas aux variateurs »*. Et chaque lampe ne fait que 5 watts.',
      'plaque',
      {
        a: {
          t: 'AMPOULE LED',
          l: [
            ['Tension', '230 V ~'],
            ['Puissance', '5 W', 1],
            ['Variable', 'NON', 1]
          ],
          lab: '5 × 5 = 25 W'
        }
      }
    ),
    3,
    gp(
      'Le variateur, lui, demande *60 watts au minimum* : il a été choisi pour l’ancien lustre halogène. Avec 25, il est perdu.',
      'jauge',
      {
        a: {
          min: 0,
          max: 320,
          v: 25,
          t: 'Charge du variateur',
          n: '25 W',
          li: [
            [60, 'minimum'],
            [300, 'maximum']
          ]
        }
      }
    ),
    hyp('Deux raisons pour le même clignotement. Le câblage n’a rien.', 'xox'),
    2,
    ...sec('C16 éclairage', 1),
    4,
    gp(
      'Un variateur *prévu pour LED*, dès 5 watts, et cinq ampoules marquées « variable ». Les deux ensemble : l’un sans l’autre ne suffit pas.',
      'inter',
      { a: {} }
    ),
    5,
    gp('Réglage du seuil bas : je tourne jusqu’à ce que toutes les lampes *démarrent sans hésiter*.', 'led', {
      a: { k: 0.45, lab: 'stable, même au minimum' }
    }),
    ess('Du minimum au maximum, lentement.', 3),
    cr('Je laisse les références des ampoules sur la fiche.')
  ],
  es: [['Aucun clignotement'], ['Pas de bourdonnement'], ['Démarrage au minimum']],
  cr: [
    'Clignotement avec le variateur.',
    'LED non variables et variateur pour halogènes.',
    'Variateur LED et ampoules compatibles.',
    'Lire « variable » ou « dimmable » sur la boîte.'
  ],
  ret: 'Un variateur a une puissance minimale. Avec des LED : ampoules marquées variables, et variateur prévu pour elles.'
}));

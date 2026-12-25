/** Interventions filmées : chantiers à imprévu, dehors, au sous-sol et à l'atelier (voir 59m_film_moteur.js) */
film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_tranchee',
  g: 'deh',
  n: 3,
  t: 'Le grillage jaune',
  s: 'Alimenter un abri à 45 mètres, et tomber sur le gaz',
  cl: 'Mme Adam',
  h: 'Lundi, 8 h',
  p: [
    0,
    arr('Lundi, 8 h. Un abri au fond du jardin, à 45 mètres. Madame Adam y veut une lampe et deux prises.'),
    cli('Du *2,5*, comme dans la maison, ça suffira bien ?', 1, { b: ['quest', 'Du 2,5 ?'] }),
    gp(
      'Quarante-cinq mètres, 16 ampères. En 2,5 millimètres carrés, on perd *13 volts* en route : près de 6 pour cent. C’est trop, la limite est à 5.',
      'long',
      {
        a: { L: '45 m', v: '217 V', s: 2.5, t: '2,5 mm²', lab: '6 % de perte : trop' }
      }
    ),
    gp(
      'En *4 millimètres carrés*, on ne perd plus que 8 volts. C’est la longueur qui décide, pas l’habitude.',
      'long',
      {
        a: { L: '45 m', v: '222 V', s: 4, ok: 1, t: '4 mm²', lab: '3,5 % : c’est bon' }
      }
    ),
    2,
    el('On creuse à *50 centimètres au moins*. Sous une allée où passent des voitures, ce serait 85.', {
      b: ['pelle', '50 cm au moins']
    }),
    6,
    gp(
      'À 42 centimètres, la pelle accroche du *grillage jaune*. Je lève la main : tout le monde s’arrête.',
      'tranchee',
      {
        a: { p: 42, jaune: 1, stop: 1, lab: 'jaune : une conduite de gaz' },
        imp: 1
      }
    ),
    el(
      'Le rouge, c’est l’électricité. Le bleu, l’eau. Le vert, les télécoms. *Le jaune, c’est le gaz*. Et il est juste dessous.',
      {
        b: ['non', 'On ne creuse plus']
      }
    ),
    hyp(
      'On ne coupe jamais un grillage avertisseur, et on ne creuse pas dessous à la machine. On arrête, *on prévient l’exploitant*, et le tracé se décale. Entre deux réseaux : 20 centimètres au moins.',
      'xxo',
      {
        hy: [
          'Passer dessous, à la pelle mécanique',
          'Couper le grillage, et finir à la main',
          'Arrêter, faire identifier, et décaler la tranchée'
        ]
      }
    ),
    cli('Personne ne m’avait dit qu’il y avait *du gaz* là !', 0, { b: ['quest', 'Du gaz, ici ?'] }),
    2,
    gp(
      'Nouveau tracé. Le câble dans un *fourreau rouge*, sur du sable, et un grillage rouge 20 centimètres au-dessus : celui qui creusera après nous sera prévenu.',
      'tranchee',
      {
        a: { p: 55, plein: 1, lab: 'fourreau, sable, grillage rouge' }
      }
    ),
    1,
    ...sec('Départ abri de jardin', 1),
    3,
    gp(
      'Dans l’abri, tout est étanche. Au départ, dans la maison, un différentiel de *30 milliampères*.',
      'boite',
      {
        a: { lab: 'presse-étoupe serrés' }
      }
    ),
    4,
    gp(
      'Isolement du câble enterré, sous 500 volts : *plus de 200 mégohms*. Je mesure *avant* de reboucher.',
      'borne',
      {
        a: {},
        me: {
          t: 'M',
          a: 'L',
          b: 'T',
          v: '>200',
          n: 'Câble enterré : phase et terre',
          at: 'au moins 0,5 MΩ',
          ok: true
        }
      }
    ),
    5,
    gp('Un radiateur branché dans l’abri, et je mesure : *224 volts*. La lampe ne faiblit pas.', 'prise', {
      a: {},
      me: { t: 'V', a: 'L', b: 'N', v: '224', n: 'Au fond du jardin, en charge', at: '207 à 253 V', ok: true }
    }),
    ess('Derniers essais.', 4),
    cr('Un plan coté du tracé, *avec le gaz dessus*. Le jardin ne garde plus de secrets.')
  ],
  es: [['Isolement', '>200 MΩ'], ['En charge', '224 V'], ['Grillage rouge posé'], ['Tracé reporté sur plan']],
  cr: [
    'Ligne enterrée de 45 m en 4 mm², abri équipé.',
    'Isolement avant rebouchage, 224 V en charge.',
    'Plan coté du câble et du gaz.',
    'Avant de creuser, faire repérer les réseaux.'
  ],
  ret: 'Avant de creuser, on se renseigne sur les réseaux. Grillage jaune : gaz, on arrête tout. Et sur une grande longueur, on calcule la section.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr }) => ({
  id: 'c_piquet',
  g: 'deh',
  n: 2,
  t: 'Le piquet ne rentre pas',
  s: 'Faire une prise de terre sur de la roche',
  cl: 'M. Olive',
  h: 'Mercredi, 8 h 30',
  p: [
    0,
    arr(
      'Mercredi, 8 h 30. Une vieille ferme sur la colline. Pas de prise de terre, ou alors personne ne l’a trouvée.'
    ),
    gp(
      'Je mesure ce qui existe : *380 ohms*. Un différentiel de 500 milliampères demande moins de 100. Il faut une vraie terre.',
      'terre',
      {
        a: { ouv: 1 },
        me: {
          t: 'T',
          a: 'a',
          v: '380',
          n: 'Résistance de la prise de terre',
          at: 'moins de 100 Ω',
          ok: false
        }
      }
    ),
    cli('Un piquet, un coup de masse, et *c’est réglé*.', 2, { b: ['outil', 'Un coup de masse !'] }),
    6,
    gp(
      'Quarante centimètres, et le piquet *rebondit*. Un mètre plus loin, pareil. Sous l’herbe, c’est de la roche.',
      'sol',
      {
        a: { e: 'roche', lab: 'la roche, à 40 cm' },
        imp: 1
      }
    ),
    hyp(
      'Un piquet coupé ne touche presque pas la terre. Et un tuyau d’eau *n’est jamais une prise de terre* : un jour, on le remplace par du plastique. Quand on ne peut pas descendre, on s’étale.',
      'xxo',
      {
        hy: [
          'Couper le piquet, il est bien assez long',
          'Se relier au tuyau d’eau',
          'Enterrer un câble de cuivre nu, à l’horizontale'
        ]
      }
    ),
    2,
    gp(
      'Une tranchée de *15 mètres*, là où la terre est la plus profonde et la plus humide. Au fond, du cuivre nu de 25 millimètres carrés.',
      'sol',
      {
        a: { e: 'boucle', L: '15 m', lab: 'du cuivre nu, sur toute la longueur' }
      }
    ),
    el(
      'On rebouche avec *la terre fine d’abord*, bien tassée. Des cailloux autour du cuivre, c’est de l’air, et l’air ne conduit pas.',
      {
        b: ['pelle', 'La terre fine d’abord']
      }
    ),
    3,
    gp(
      'Le câble remonte jusqu’à la *barrette de coupure*. On pourra l’ouvrir pour mesurer, sans rien arracher.',
      'terre',
      {
        a: { lab: 'la barrette de mesure' }
      }
    ),
    4,
    gp('Barrette ouverte, je mesure la nouvelle terre, seule : *62 ohms*.', 'terre', {
      a: { ouv: 1 },
      me: { t: 'T', a: 'a', v: '62', n: 'Nouvelle prise de terre', at: 'moins de 100 Ω', ok: true }
    }),
    el('Et je le note avec *la date et la saison*. En août, une terre sèche mesure toujours plus.', {
      b: ['sol', 'Et en été ?']
    }),
    5,
    gp('Barrette refermée. Toutes les masses de la ferme sont enfin reliées à *quelque chose*.', 'barre', {
      a: { lab: 'la barrette principale' }
    }),
    ess('Derniers essais.', 4),
    cr('La prochaine étape : amener cette terre *à chaque prise*. Le devis est dans la boîte.')
  ],
  es: [
    ['Prise de terre', '62 Ω'],
    ['Barrette refermée, serrée'],
    ['Différentiel testé'],
    ['Tracé sur le plan']
  ],
  cr: [
    'Prise de terre neuve : 15 m de cuivre enterré.',
    '62 Ω, contre 380 Ω avant.',
    'Plan du tracé, valeur et date.',
    'À remesurer en été, sol sec.'
  ],
  ret: 'Quand un piquet bute, on enterre du cuivre nu à l’horizontale, dans la terre la plus humide. Jamais de tuyau d’eau. Et on mesure.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_piscine',
  g: 'deh',
  n: 3,
  t: 'Le projecteur de la piscine',
  s: '12 volts, 20 mètres de câble, et trois volumes',
  cl: 'Mme Moreau',
  h: 'Mardi, 10 h',
  p: [
    0,
    arr('Mardi, 10 h. Le projecteur de la piscine ne s’allume plus. Madame Moreau en a acheté un neuf.'),
    cli('Le transformateur peut aller *sous la margelle* ? On ne le verrait plus.', 1, {
      b: ['eau', 'Caché sous le bord']
    }),
    gp(
      'Autour d’un bassin, il y a *deux volumes* : 2 mètres, puis encore 1 mètre 50. Le 230 volts reste au-delà : *à 3 mètres 50 au moins*.',
      'piscine',
      {
        a: { x: 1, lab: 'à 1 m : interdit' }
      }
    ),
    1,
    ...sec('Départ piscine', 0),
    6,
    gp(
      'J’ouvre la vieille boîte. Le câble de 12 volts est cuit : l’ancien projecteur tirait *25 ampères*, dans du fil trop fin.',
      'cable',
      {
        a: { t: 'chaud', lab: '300 W en 12 V : 25 A' },
        imp: 1
      }
    ),
    el(
      'Trois cents watts sous 230 volts, c’est un peu plus d’un ampère. *Sous 12 volts, c’est vingt-cinq*. Moins de volts, plus d’ampères.',
      {
        b: ['quest', '25 ampères !']
      }
    ),
    hyp(
      'Le transformateur reste au sec, *dans le local, à 5 mètres*. Le neuf est en LED : 35 watts, 3 ampères. Et sur 20 mètres, je passe en 4 millimètres carrés, sinon il n’arrive que 10 volts.',
      'xox',
      {
        hy: [
          'Le transformateur sous la margelle, dans une boîte',
          'Le transformateur au local, et un câble plus gros',
          'Alimenter le projecteur en 230 V, avec un 30 mA'
        ]
      }
    ),
    2,
    gp(
      'Transformateur au local technique, *hors des volumes*. Seul le 12 volts part vers le bassin.',
      'piscine',
      {
        a: { x: 5, gros: 1, lab: 'à 5 m, dans le local' }
      }
    ),
    3,
    gp(
      'Primaire côté 230 volts, secondaire côté bassin. *Ces deux côtés ne se croisent jamais*, et le 12 volts ne se relie pas à la terre.',
      'bornier',
      {
        a: {
          t: '12 V VERS LE BASSIN',
          f: [
            ['1', '#3a4256'],
            ['2', '#3a4256']
          ],
          lab: '4 mm², sur 20 m'
        }
      }
    ),
    4,
    gp('Au projecteur, allumé : *11,4 volts*. Avec l’ancien câble, il en resterait à peine 10.', 'bornier', {
      a: {
        t: 'AU PROJECTEUR',
        f: [
          ['1', '#3a4256'],
          ['2', '#3a4256']
        ]
      },
      me: { t: 'V', a: '1', b: '2', v: '11,4', n: 'Au projecteur, allumé', at: 'environ 12 V', ok: true }
    }),
    5,
    ess('Derniers essais, à la nuit tombée.', 4),
    cr('L’eau s’éclaire d’un coup. *Et personne ne risque rien à y plonger la main*.')
  ],
  es: [
    ['Au projecteur', '11,4 V'],
    ['Transformateur', 'à 5 m'],
    ['Différentiel testé'],
    ['Boîte étanche refermée']
  ],
  cr: [
    'Projecteur LED 35 W, transformateur au local.',
    '11,4 V au projecteur, différentiel testé.',
    'Schéma des volumes et notice.',
    'Ne jamais rapprocher le transformateur du bassin.'
  ],
  ret: 'Près d’un bassin : du 12 volts, et le transformateur à plus de 3 mètres 50. En 12 volts, le courant est fort : on grossit le câble.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_feu',
  g: 'deh',
  n: 3,
  t: 'Le mur coupe-feu du parking',
  s: 'Une borne de recharge, 40 mètres, et un mur pas comme les autres',
  cl: 'M. Lefort',
  lieu: 'immeuble',
  h: 'Jeudi, 9 h',
  p: [
    0,
    arr('Jeudi, 9 h. Troisième sous-sol. Monsieur Lefort veut recharger sa voiture sur sa place.'),
    cli('Le compteur est là-bas, ma place est ici. *Quarante mètres*, à peu près.', 1, {
      b: ['quest', '40 mètres']
    }),
    gp(
      'Trente-deux ampères sur 40 mètres. À cette puissance, il faut d’ailleurs *un installateur qualifié pour les bornes*. En 6 millimètres carrés : presque *10 volts* perdus. Et une voiture charge pendant des heures.',
      'long',
      {
        a: { L: '40 m', v: '220 V', s: 6, t: '6 mm²', lab: '4 % : c’est permis, mais ça chauffe' }
      }
    ),
    gp(
      'Je prends du *10 millimètres carrés*. Moins de 6 volts perdus, et un câble qui reste froid toute la nuit.',
      'long',
      {
        a: { L: '40 m', v: '224 V', s: 8, ok: 1, t: '10 mm²', lab: '2,5 %' }
      }
    ),
    6,
    gp(
      'Entre le local et le parking, une plaque sur le mur : *coupe-feu 2 heures*. Un simple trou, et la fumée passe.',
      'coupefeu',
      {
        a: { e: 'trou', lab: 'le feu et la fumée passeraient ici' },
        imp: 1
      }
    ),
    hyp(
      'On a le droit de traverser, avec l’accord de la copropriété. Mais le trou doit *retrouver la même résistance au feu*, avec un produit certifié pour ça. La mousse ordinaire, elle, brûle.',
      'xox',
      {
        hy: [
          'Percer, et reboucher à la mousse expansive',
          'Percer, et reboucher avec un produit coupe-feu',
          'Laisser le passage ouvert, ça ventile'
        ]
      }
    ),
    2,
    gp(
      'Trou au plus juste, câble centré, mortier coupe-feu *des deux côtés*. Et une étiquette : produit, date, nom.',
      'coupefeu',
      {
        a: { e: 'bouche', lab: 'aussi résistant que le mur' }
      }
    ),
    el('Puis je photographie, avant et après. Bien rebouché, *ce mur protège de nouveau tout l’immeuble*.', {
      b: ['oui', 'Photo, avant et après']
    }),
    1,
    ...sec('Départ borne', 2),
    3,
    gp(
      'La borne a sa ligne, son disjoncteur et *son différentiel*, du type demandé par sa notice.',
      'bornier',
      {
        a: {
          t: 'Bornier de la borne',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ],
          lab: 'serrés au couple'
        }
      }
    ),
    4,
    gp('La terre, jusqu’à la borne : *0,5 ohm*. Sans une bonne terre, elle refusera de charger.', 'bornier', {
      a: {
        t: 'Bornier de la borne',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: { t: 'C', a: 'PE', v: '0,5', n: 'Terre, sur 40 mètres', at: 'moins de 2 Ω', ok: true }
    }),
    5,
    gp('Une voiture en charge, 32 ampères : *225 volts* au bornier. Le câble est à peine tiède.', 'bornier', {
      a: {
        t: 'Bornier de la borne',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: { t: 'V', a: 'L', b: 'N', v: '225', n: 'En pleine charge', at: '207 à 253 V', ok: true }
    }),
    ess('Derniers essais.', 4),
    cr('Un exemplaire pour lui, un pour le syndic, *avec les photos du mur*.')
  ],
  es: [['Terre', '0,5 Ω'], ['En charge', '225 V'], ['Différentiel testé'], ['Mur rebouché, étiqueté']],
  cr: [
    'Borne sur ligne de 40 m en 10 mm².',
    'Terre, tension en charge, différentiel.',
    'Fiche du rebouchage coupe-feu et photos.',
    'Resserrage des bornes à vérifier chaque année.'
  ],
  ret: 'Un mur coupe-feu se traverse, mais se rebouche avec un produit certifié, des deux côtés, et on le note. Jamais de mousse ordinaire.'
}));

film(({ arr, cli, el, gp, hyp, ess, cr, sec }) => ({
  id: 'c_sansneutre',
  g: 'deh',
  n: 3,
  t: 'Trois phases, et pas de neutre',
  s: 'La commande d’une scie dans une vieille menuiserie',
  cl: 'M. Weiss',
  lieu: 'atelier',
  h: 'Lundi, 7 h',
  p: [
    0,
    arr('Lundi, 7 h. Monsieur Weiss a acheté une scie d’occasion. Moteur triphasé, coffret à refaire.'),
    cli('Marche, arrêt, et qu’elle *ne reparte pas toute seule* après une coupure.', 0, {
      b: ['mot', 'Marche, arrêt']
    }),
    el('Donc un contacteur, avec automaintien. Sa bobine est marquée *230 volts*.', {
      b: ['quest', 'Bobine 230 V']
    }),
    1,
    ...sec('Q1 départ scie', 1),
    6,
    gp(
      'J’ouvre la boîte d’arrivée. *Trois phases, une terre*. Et pas de neutre. Or 230 volts, c’est entre une phase et le neutre.',
      'bornier',
      {
        a: {
          t: 'ARRIVÉE',
          f: [
            ['L1', '#8b4513'],
            ['L2', '#2b2f3a'],
            ['L3', '#8a8f99'],
            ['PE', 'T']
          ],
          lab: 'pas de neutre'
        },
        imp: 1
      }
    ),
    hyp(
      'Entre phase et terre, le courant de la bobine passerait dans la terre : le différentiel saute, ou la carcasse devient dangereuse. Un neutre pris ailleurs vient d’un autre circuit. On *fabrique* sa tension de commande.',
      'xxo',
      {
        hy: [
          'Prendre 230 V entre une phase et la terre',
          'Ramener un neutre depuis l’éclairage',
          'Poser un petit transformateur 400 / 24 V'
        ]
      }
    ),
    2,
    gp(
      'Un transformateur : *400 volts entre deux phases à l’entrée, 24 volts à la sortie*. Et la bobine du contacteur est changée pour une 24 volts.',
      'trafo',
      {
        a: { p: '63 VA', lab: 'protégé avant, et après' }
      }
    ),
    el(
      '24 volts pour les boutons, c’est aussi *plus sûr pour les mains*. Dans la sciure et les vibrations, un câble finit toujours par s’user.',
      {
        b: ['oui', '24 V aux boutons']
      }
    ),
    3,
    gp(
      'Bouton Marche, bouton Arrêt, et le contact du contacteur en parallèle de Marche. Après une coupure, *il faut rappuyer*.',
      'contact',
      {
        a: { ferme: 1, lab: 'le contact d’automaintien', lx: 112, ly: 160 }
      }
    ),
    4,
    gp('À vide, moteur débranché, je contrôle la commande : *24 volts*.', 'trafo', {
      a: { p: '63 VA' },
      me: { t: 'V', a: 'a', b: 'b', v: '24,6', n: 'Sortie du transformateur', at: '24 V', ok: true }
    }),
    5,
    el(
      'Le moteur branché, une impulsion : la lame tourne *dans le bon sens*. Sinon, on échange deux phases.',
      {
        b: ['mot', 'Le bon sens ?']
      }
    ),
    el(
      'Je coupe le général, scie en marche. Je le remets. *Elle reste à l’arrêt*. C’est exactement ce qu’il voulait.',
      {
        b: ['oui', 'Elle ne repart pas']
      }
    ),
    ess('Derniers essais.', 4),
    cr('Le schéma est dans le coffret. Avec, en gros : *commande en 24 volts*.')
  ],
  es: [['Commande', '24,6 V'], ['Bon sens de rotation'], ['Pas de redémarrage seul'], ['Arrêt d’urgence']],
  cr: [
    'Coffret refait, commande en 24 V.',
    'Sens, automaintien, arrêt d’urgence.',
    'Schéma du coffret, bobine 24 V notée.',
    'Bobine de rechange : 24 V, pas 230.'
  ],
  ret: 'Pas de neutre à la machine : ni phase et terre, ni neutre emprunté. Un transformateur entre deux phases donne la tension de commande.'
}));

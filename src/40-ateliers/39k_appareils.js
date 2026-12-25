/**
 * Les appareils, un par un : apprendre à s'en servir en faisant les gestes.
 *
 * AP : liste des appareils. et : étapes, dans l'ordre.
 *   geste : { x consigne guidée, s consigne courte (seul), z zone à toucher, p état après, f état une fois posé, ok ce qu'on voit }
 *   question : { q, o choix, b bonne réponse, e explication }
 * Deux façons : guidé (l'endroit à toucher clignote), puis seul (il ne clignote qu'après deux erreurs).
 * État enregistré : S.app = { [id]: 1 guidé, 2 seul avec des erreurs, 3 seul sans faute }.
 */
const AP = [
  {
    id: 'vat',
    n: 'Le VAT',
    s: 'Prouver qu’il n’y a plus de tension',
    g: 'Avant de toucher',
    quoi: 'Le vérificateur d’absence de tension, le seul appareil admis pour dire qu’un circuit est mort. On le tient avec des gants isolants, et un écran sur le visage.',
    ret: 'Tester, vérifier entre tous les conducteurs, retester. Un VAT muet ne prouve rien si on ne l’a pas vu répondre juste avant et juste après.',
    an: ['vat', 'consigne'],
    fi: ['f_bleucoupe'],
    s0: { x1: 160, y1: 202, a1: -6, x2: 202, y2: 202, a2: 6, v: 0, on: 0 },
    fin: { x1: 206, y1: 82, a1: 14, x2: 252, y2: 82, a2: 4 },
    z: { prise: [22, 32, 122, 120], bornes: [168, 40, 172, 100] },
    et: [
      {
        x: 'D’abord, une question bête : *est-ce qu’il marche* ? Pose-le sur une prise que tu sais vivante.',
        s: 'Commence par le bon endroit.',
        z: 'prise',
        p: { x1: 96.6, y1: 92, a1: -20, x2: 67.4, y2: 92, a2: -8, v: 230 },
        f: { on: 1 },
        ok: 'Les témoins montent jusqu’à 230 volts. *Il marche*.'
      },
      {
        x: 'Maintenant, le circuit coupé : entre la *phase* et le *neutre*.',
        s: 'Vérifie le circuit coupé.',
        z: 'bornes',
        p: { x1: 206, y1: 82, a1: 14, x2: 252, y2: 82, a2: 4, on: 0, v: 0 },
        ok: 'Rien ne s’allume. Mais une seule mesure ne suffit pas.'
      },
      {
        x: 'Entre la *phase* et la *terre*.',
        s: 'Continue.',
        z: 'bornes',
        p: { x2: 298, a2: -4 },
        ok: 'Rien non plus. Encore une.'
      },
      {
        x: 'Et entre le *neutre* et la *terre* : un neutre mal repéré peut être vivant.',
        s: 'Il en manque une.',
        z: 'bornes',
        p: { x1: 252, a1: 8 },
        ok: 'Trois mesures, trois fois rien.'
      },
      {
        x: 'Dernier geste, celui qu’on oublie : *retourne sur la prise vivante*.',
        s: 'Et pour finir ?',
        z: 'prise',
        p: { x1: 96.6, y1: 92, a1: -20, x2: 67.4, y2: 92, a2: -8, v: 230 },
        f: { on: 1 },
        ok: 'Il répond encore. Il n’est donc pas tombé en panne entre-temps : *le circuit est bien mort*.'
      },
      {
        q: 'Au dernier test, sur la prise vivante, il reste muet. Que conclus-tu ?',
        o: [
          'Le circuit est mort, c’est ce que je voulais',
          'Je n’ai rien prouvé : je recommence avec un autre VAT',
          'La prise vivante est en panne'
        ],
        b: 1,
        e: 'Un VAT en panne ne s’allume jamais, même sur 230 volts. Tout est à refaire.'
      }
    ]
  },
  {
    id: 'multi',
    n: 'Le multimètre',
    s: 'Tension d’abord, résistance ensuite',
    g: 'Tous les jours',
    quoi: 'Il mesure une tension sous tension, et une résistance hors tension. Il ne remplace pas un VAT : il ne prouve pas l’absence de tension.',
    ret: 'Regarder les cordons, puis le bouton, puis seulement toucher. En ohmmètre, toujours hors tension et composant débranché.',
    an: ['mesurer', 'continuite', 'ohm'],
    fi: ['f_faux230', 'f_resistance'],
    to: ['t-mm'],
    s0: { x1: 292, y1: 168, a1: 6, x2: 60, y2: 168, a2: -6, jx: 232, sel: -70, t: '', u: '', dj: 'on' },
    fin: { c1: 1, c2: 1, x1: 197, y1: 88, a1: -10, x2: 163, y2: 88, a2: 10, sel: -24, t: '231', u: 'V~' },
    z: {
      com: [158, 368, 44, 50],
      vo: [210, 368, 44, 50],
      sel: [128, 276, 104, 78],
      prise: [112, 26, 136, 120],
      dj: [282, 34, 60, 104],
      res: [90, 34, 180, 100]
    },
    et: [
      {
        x: 'Les cordons d’abord. Le *noir* va toujours sur *COM*.',
        s: 'Branche les cordons.',
        z: 'com',
        p: { c2: 1 },
        ok: 'Noir sur COM : c’est la référence.'
      },
      {
        x: 'Le *rouge* sur *VΩ*. Jamais sur 10A pour une tension.',
        s: 'L’autre cordon.',
        z: 'vo',
        p: { c1: 1 },
        ok: 'Prêt pour les volts et les ohms.'
      },
      {
        x: 'Tourne le bouton sur *V~*, la tension alternative du secteur.',
        s: 'Choisis la fonction.',
        z: 'sel',
        p: { sel: -24 },
        f: { t: '0,0', u: 'V~' },
        ok: 'V avec une vague : alternatif. V avec un trait : continu, pour une pile ou un panneau solaire.'
      },
      {
        x: 'Touche les deux trous de la prise.',
        s: 'Mesure la prise.',
        z: 'prise',
        p: { x1: 197, y1: 88, a1: -10, x2: 163, y2: 88, a2: 10 },
        f: { t: '231', u: 'V~' },
        ok: '231 volts. Entre *207 et 253*, tout va bien.'
      },
      {
        x: 'On veut maintenant des ohms. *Coupe le circuit*.',
        s: 'Prochaine mesure : des ohms. Que fais-tu d’abord ?',
        z: 'dj',
        p: { dj: 'off', t: '0,0', x1: 292, y1: 168, a1: 6, x2: 60, y2: 168, a2: -6 },
        ok: 'Coupé. Sous tension, un ohmmètre donne n’importe quoi, et il peut griller.'
      },
      {
        x: 'La résistance du chauffe-eau est débranchée, seule. Tourne sur *Ω*.',
        s: 'Change de fonction.',
        z: 'sel',
        a: { res: 1, dj: '' },
        p: { sel: 70 },
        f: { t: 'OL', u: 'Ω' },
        ok: 'OL veut dire « circuit ouvert » : les pointes ne touchent rien.'
      },
      {
        x: 'Une pointe à chaque bout.',
        s: 'Mesure-la.',
        z: 'res',
        p: { x1: 248, y1: 82, a1: -8, x2: 112, y2: 82, a2: 8 },
        f: { t: '22,0', u: 'Ω' },
        ok: '2 400 watts sous 230 volts, ça fait 22 ohms. *Elle est bonne*.'
      },
      {
        q: 'Le cordon rouge est resté sur 10A, et tu mesures une prise. Que se passe-t-il ?',
        o: [
          'Il affiche zéro, sans danger',
          'Un court-circuit, à travers l’appareil',
          'Il mesure la tension quand même'
        ],
        b: 1,
        e: 'Sur 10A, l’appareil est presque un simple fil. Entre phase et neutre, c’est un court-circuit : au mieux son fusible saute.'
      }
    ]
  },
  {
    id: 'pince',
    n: 'La pince ampèremétrique',
    s: 'Lire un courant sans rien couper',
    g: 'Tous les jours',
    quoi: 'Elle lit le champ magnétique autour d’un fil. Rien à débrancher, rien à dénuder.',
    ret: 'Un seul conducteur dans la mâchoire. Autour du câble entier, l’aller et le retour s’annulent : zéro.',
    an: ['ampere', 'noeud'],
    fi: ['f_surcharge', 'f_onduleur'],
    s0: { x: 180, y: 128, g: 0, sel: -50, t: '', u: '' },
    fin: { x: 110, y: 46, sel: 50, t: '8,7', u: 'A' },
    z: { sel: [140, 288, 80, 70], phase: [0, 34, 176, 44], cable: [232, 84, 128, 52] },
    et: [
      {
        x: 'Tourne le bouton sur *A~*.',
        s: 'Prépare la pince.',
        z: 'sel',
        p: { sel: 50 },
        f: { t: '0,0', u: 'A' },
        ok: 'Elle affiche zéro à vide. Sinon, on remet à zéro avant de mesurer.'
      },
      {
        x: 'Ouvre la mâchoire autour du *fil de phase, tout seul*.',
        s: 'Mesure le courant du radiateur.',
        z: 'phase',
        o: 1,
        p: { x: 110, y: 46 },
        f: { t: '8,7' },
        ok: '8,7 ampères sous 230 volts : un radiateur de *2 000 watts*.'
      },
      {
        x: 'Par curiosité : autour du *câble entier* ?',
        s: 'Et autour du câble entier ?',
        z: 'cable',
        o: 1,
        p: { x: 300, y: 100 },
        f: { t: '0,0' },
        ok: 'Zéro ! Le courant part par la phase et revient par le neutre : *les deux champs s’annulent*.'
      },
      {
        q: 'Tu cherches un courant tout petit, à peine visible. Quelle astuce ?',
        o: [
          'Faire 10 tours de fil dans la pince, et diviser par 10',
          'Serrer la mâchoire plus fort',
          'Pincer la phase et le neutre ensemble'
        ],
        b: 0,
        e: 'Chaque passage dans la mâchoire compte une fois. Dix tours : dix fois plus à lire.'
      },
      {
        q: 'La pince lit 24 ampères sur un circuit de prises en 2,5 mm², protégé par un 20 A. Que dis-tu au client ?',
        o: [
          'Tout va bien, rien n’a sauté',
          'C’est une surcharge : il y a trop d’appareils sur ce circuit',
          'Il faut un disjoncteur de 32 A'
        ],
        b: 1,
        e: 'Un 20 A peut tenir 24 A un bon moment avant de couper. Le fil chauffe : on répartit les appareils, on ne grossit pas le disjoncteur.'
      }
    ]
  },
  {
    id: 'fuite',
    n: 'La pince de fuite',
    s: 'Trouver ce qui s’échappe, en milliampères',
    g: 'Contrôler une installation',
    dessin: 'pince',
    quoi: 'Une pince bien plus sensible. Elle sert quand un différentiel saute sans raison visible.',
    ret: 'Phase et neutre ensemble dans la pince, sans la terre : ce qui reste, c’est la fuite.',
    an: ['noeud', 'differentiel', 'fuite'],
    fi: ['f_cumul', 'f_rongeurs'],
    s0: { x: 180, y: 118, g: 0, sel: -50, t: '', u: '', fu: 1 },
    fin: { x: 130, y: 56, sel: 50, t: '4,2', u: 'mA', fu: 1 },
    z: { sel: [140, 278, 80, 70], ln: [0, 36, 360, 62] },
    et: [
      {
        x: 'Elle compte en *milliampères*. Tourne le bouton.',
        s: 'Mets-la en route.',
        z: 'sel',
        p: { sel: 50 },
        f: { t: '0,0', u: 'mA' },
        ok: 'Mille fois plus fin qu’une pince ordinaire.'
      },
      {
        x: 'Prends la *phase et le neutre ensemble*.',
        s: 'Mesure la fuite du circuit.',
        z: 'ln',
        o: 1,
        p: { x: 130, y: 56 },
        f: { t: '4,2' },
        ok: 'L’aller et le retour s’annulent, sauf *4,2 milliampères* : ceux-là sont partis par la terre.'
      },
      {
        q: 'Faut-il aussi mettre le fil de terre dans la pince ?',
        o: [
          'Oui, il faut tout mesurer',
          'Non : la fuite revient justement par lui, et tu lirais zéro',
          'Seulement s’il est vert et jaune'
        ],
        b: 1,
        e: 'Avec la terre dans la mâchoire, le courant de fuite est compté à l’aller et au retour : il disparaît de l’écran.'
      },
      {
        q: 'Derrière un 30 mA, les petites fuites normales font déjà 22 mA. Que dis-tu ?',
        o: [
          'Il va sauter sans vraie panne : il faut répartir les circuits',
          'C’est parfait, on est sous 30',
          'Il faut un 300 mA à la place'
        ],
        b: 0,
        e: 'Un 30 mA a le droit de couper dès 15 mA. Trop d’appareils derrière lui, et il tombe pour rien. On partage sur deux différentiels.'
      }
    ]
  },
  {
    id: 'conti',
    n: 'Contrôleur : la continuité',
    s: 'La terre arrive-t-elle vraiment ?',
    g: 'Contrôler une installation',
    quoi: 'Le contrôleur d’installation envoie 200 milliampères dans le fil de terre et mesure sa résistance. Hors tension.',
    ret: 'On retire les cordons du calcul, puis on mesure de la broche à la barrette. Deux ohms au plus.',
    an: ['continuite', 'essais', 'terre'],
    fi: ['f_picote', 'c_tissu'],
    s0: { x1: 150, y1: 156, a1: -4, x2: 206, y2: 156, a2: 4, sel: 0, t: '', u: '', on: 0 },
    fin: { x1: 82, y1: 66, a1: -10, x2: 266, y2: 84, a2: 10, sel: -62, t: '0,42', u: 'Ω', p: 'terre' },
    z: {
      sel: [222, 252, 104, 92],
      test: [220, 346, 106, 62],
      prise: [22, 30, 122, 118],
      barre: [212, 54, 136, 62]
    },
    et: [
      {
        x: 'Le circuit est coupé, et vérifié. Tourne sur *RΩ* : c’est la continuité.',
        s: 'Circuit coupé et vérifié. Choisis la fonction.',
        z: 'sel',
        p: { sel: -62 },
        f: { t: '- -', u: 'Ω' },
        ok: 'L’appareil envoie 200 milliampères : assez pour révéler un mauvais contact, ce qu’un petit multimètre ne voit pas.'
      },
      {
        x: 'Les cordons aussi ont une résistance. Appuie sur *TEST*, pointes l’une contre l’autre, pour la retirer.',
        s: 'Et les cordons ?',
        z: 'test',
        p: { x1: 176, a1: -12, x2: 182, a2: 12, on: 1 },
        f: { t: '0,00', p: 'cordons retirés', on: 0 },
        ok: 'Zéro. Maintenant, tout ce qu’on lira viendra de l’installation.'
      },
      {
        x: 'Une pointe sur la *broche de terre* de la prise.',
        s: 'Mesure la terre de cette prise.',
        z: 'prise',
        p: { x1: 82, y1: 66, a1: -10, x2: 206, a2: 4 },
        f: { t: '- -', p: '' },
        ok: 'Un bout du chemin.'
      },
      {
        x: 'L’autre sur la *barrette*, au tableau.',
        s: 'L’autre bout ?',
        z: 'barre',
        p: { x2: 266, y2: 84, a2: 10 },
        f: { t: '0,42', p: 'terre' },
        ok: '*0,42 ohm*. Il faut 2 ohms au plus : c’est bon.'
      },
      {
        q: 'Sur une autre prise, tu lis 180 Ω. Que penses-tu ?',
        o: [
          'C’est bon, il y a un chiffre',
          'Le fil de terre est abîmé ou mal serré quelque part',
          'La prise de terre dans le sol est mauvaise'
        ],
        b: 1,
        e: 'On mesure seulement le fil, de la prise au tableau. 180 ohms : un contact est mauvais, à chercher boîte par boîte.'
      }
    ]
  },
  {
    id: 'isol',
    n: 'Contrôleur : l’isolement',
    s: '500 volts pour trouver un fil blessé',
    g: 'Contrôler une installation',
    quoi: 'Il pousse 500 volts continus entre les conducteurs et la terre, circuit coupé. Une gaine percée ou de l’eau se voit tout de suite.',
    ret: 'Couper, débrancher les appareils, réunir phase et neutre, tester vers la terre. Au moins 0,5 mégohm, et bien plus dans le neuf.',
    an: ['isolement', 'essais'],
    fi: ['c_gaine', 'f_perce', 'f_pluie'],
    s0: {
      dj: 1,
      app: 1,
      c: 0,
      x1: 150,
      y1: 170,
      a1: -4,
      x2: 210,
      y2: 170,
      a2: 4,
      sel: -62,
      t: '',
      u: '',
      on: 0
    },
    fin: {
      dj: 0,
      c: 1,
      pont: 1,
      x1: 134,
      y1: 82,
      a1: 10,
      x2: 226,
      y2: 82,
      a2: -6,
      sel: -20,
      t: '>200',
      u: 'MΩ',
      p: '500 V'
    },
    z: {
      dj: [10, 34, 64, 112],
      tele: [280, 38, 76, 90],
      sel: [222, 252, 104, 92],
      ln: [112, 40, 88, 60],
      bornes: [98, 42, 164, 80],
      test: [220, 346, 106, 62]
    },
    et: [
      {
        x: '*Coupe* le circuit, et vérifie l’absence de tension.',
        s: 'Par quoi commences-tu ?',
        z: 'dj',
        p: { dj: 0 },
        ok: 'Coupé, condamné, vérifié.'
      },
      {
        x: '*Débranche* la télé. 500 volts dans son électronique, et elle est morte.',
        s: 'Quelque chose risque de souffrir…',
        z: 'tele',
        p: { app: 0 },
        ok: 'Plus rien n’est branché : ni appareil, ni ampoule LED, ni variateur.'
      },
      {
        x: 'Tourne sur *MΩ*.',
        s: 'Choisis la fonction.',
        z: 'sel',
        p: { sel: -20 },
        f: { t: '500', u: 'V', p: 'tension d’essai' },
        ok: '500 volts continus, pour une installation en 230 volts.'
      },
      {
        x: 'Réunis la *phase et le neutre*. On les testera ensemble, vers la terre.',
        s: 'Prépare les conducteurs.',
        z: 'ln',
        p: { pont: 1 },
        ok: 'Réunis : aucune tension ne peut apparaître entre les deux.'
      },
      {
        x: 'Rouge sur phase et neutre, vert sur la *terre*.',
        s: 'Pose les pointes.',
        z: 'bornes',
        p: { c: 1, x1: 134, y1: 82, a1: 10, x2: 226, y2: 82, a2: -6 },
        ok: 'En place. Personne ne touche les fils pendant l’essai.'
      },
      {
        x: 'Appuie sur *TEST*, et garde le doigt dessus.',
        s: 'Lance l’essai.',
        z: 'test',
        p: { on: 1 },
        f: { t: '>200', u: 'MΩ', p: '500 V', on: 0 },
        ok: 'Plus de *200 mégohms*. Il en faut au moins 0,5 : ce câble est intact.'
      },
      {
        q: 'Il affiche 0,02 MΩ. Que fais-tu ?',
        o: [
          'Je remets le courant pour voir',
          'Je ne remets rien, et je sépare le circuit en deux pour chercher',
          'Je mets un disjoncteur plus gros'
        ],
        b: 1,
        e: 'Un fil touche presque la terre. On ouvre une boîte au milieu, on teste chaque moitié, et on recommence du mauvais côté.'
      }
    ]
  },
  {
    id: 'diff',
    n: 'Contrôleur : le différentiel',
    s: 'Coupe-t-il assez vite ?',
    g: 'Contrôler une installation',
    quoi: 'Il crée une vraie petite fuite, calibrée, et chronomètre la coupure. Le bouton T du différentiel ne donne pas ce temps.',
    ret: 'À la moitié, il tient. À 30 milliampères, il coupe, en 300 millisecondes au plus. Sinon, on le remplace.',
    an: ['differentiel', 'typesdiff'],
    fi: ['f_idhs', 'c_volumes'],
    s0: { dj: 1, c: 0, sel: -20, t: '', u: '', on: 0, b2: '×½' },
    fin: { dj: 0, c: 1, sel: 22, t: '24', u: 'ms', p: '30 mA', b2: '×½' },
    z: {
      prise: [30, 30, 126, 122],
      sel: [222, 252, 104, 92],
      demi: [166, 354, 56, 52],
      test: [224, 346, 102, 62],
      dj: [286, 40, 48, 98]
    },
    et: [
      {
        x: 'Préviens la famille : tout va s’éteindre. Puis branche l’appareil dans une *prise* derrière le différentiel.',
        s: 'Branche-toi.',
        z: 'prise',
        p: { c: 1 },
        f: { t: '232', u: 'V', p: 'L N PE' },
        ok: 'Il vérifie tout seul : phase, neutre et terre sont là.'
      },
      {
        x: 'Tourne sur *IΔn*, et règle-le sur 30 milliampères.',
        s: 'Choisis l’essai.',
        z: 'sel',
        p: { sel: 22 },
        f: { t: '30', u: 'mA', p: 'type A' },
        ok: 'Le calibre se lit sur le différentiel, avec son type.'
      },
      {
        x: 'D’abord la *moitié* : 15 milliampères. Il ne doit pas bouger.',
        s: 'Vérifie d’abord qu’il n’est pas trop sensible.',
        z: 'demi',
        f: { t: '>300', u: 'ms', p: '15 mA' },
        ok: 'Il tient. Un différentiel qui saute à 15 milliampères coupera pour rien.'
      },
      {
        x: 'Maintenant *30 milliampères*.',
        s: 'L’essai pour de bon.',
        z: 'test',
        p: { on: 1 },
        f: { t: '24', u: 'ms', p: '30 mA', dj: 0, on: 0 },
        ok: '*24 millisecondes*. Le maximum est 300 : il protège.'
      },
      {
        x: 'Ne pars pas comme ça : *réarme*.',
        s: 'Et après ?',
        z: 'dj',
        p: { dj: 1 },
        ok: 'La maison revit, et on note le temps sur la fiche.'
      },
      {
        q: 'Un autre différentiel ne coupe ni à 30 mA, ni au bouton T. Que fais-tu ?',
        o: [
          'Je le remplace : il ne protège plus personne',
          'Je le laisse, les disjoncteurs suffisent',
          'Je recommence dans six mois'
        ],
        b: 0,
        e: 'Un disjoncteur ne voit pas 30 milliampères. Sans ce différentiel, plus rien n’arrête un courant qui passe dans un corps.'
      }
    ]
  },
  {
    id: 'boucle',
    n: 'Contrôleur : la boucle',
    s: 'La terre, sans planter un seul piquet',
    g: 'Contrôler une installation',
    quoi: 'En ville, impossible de planter des piquets dans le trottoir. L’appareil fait passer un courant dans toute la boucle, jusqu’au transformateur du quartier.',
    ret: 'La mesure est toujours un peu trop grande : elle compte aussi la terre du transformateur. Si elle est bonne, la terre l’est aussi.',
    an: ['terre', 'defauttt', 'regimes'],
    fi: ['f_ve_terre', 'f_terre'],
    s0: { c: 0, sel: -20, t: '', u: '', on: 0, bou: 0 },
    fin: { c: 1, sel: 66, t: '48', u: 'Ω', p: 'boucle', bou: 1 },
    z: { prise: [26, 26, 116, 116], sel: [222, 252, 104, 92], test: [220, 346, 106, 62] },
    et: [
      {
        x: 'Branche-toi dans une *prise*, sous tension.',
        s: 'Branche-toi.',
        z: 'prise',
        p: { c: 1 },
        f: { t: '232', u: 'V', p: 'L N PE' },
        ok: 'Cette mesure-là se fait sous tension.'
      },
      {
        x: 'Tourne sur *RE*.',
        s: 'Choisis l’essai.',
        z: 'sel',
        p: { sel: 66 },
        f: { t: '- -', u: 'Ω', p: 'boucle' },
        ok: 'Mode sans coupure : un courant assez petit pour ne pas faire tomber le 30 milliampères.'
      },
      {
        x: 'Lance le *TEST*.',
        s: 'Mesure.',
        z: 'test',
        p: { on: 1, bou: 1 },
        f: { t: '48', on: 0 },
        ok: '*48 ohms* pour toute la boucle : ta terre, le sol, et la terre du transformateur.'
      },
      {
        q: 'Le disjoncteur de branchement est un 500 mA. Quelle résistance au maximum ?',
        o: ['100 Ω', '500 Ω', '1 667 Ω'],
        b: 0,
        e: 'On ne veut jamais plus de 50 volts sur une carcasse : 50 V ÷ 0,5 A = 100 Ω.'
      },
      {
        q: 'La boucle donne 118 Ω. La terre est-elle forcément mauvaise ?',
        o: [
          'Oui, il faut tout refaire',
          'Pas forcément : je confirme avec deux piquets, si je peux',
          'Non, plus c’est grand, mieux c’est'
        ],
        b: 1,
        e: 'La boucle compte trop. À la limite, seule la mesure avec deux piquets donne la vraie valeur.'
      }
    ]
  },
  {
    id: 'terre',
    n: 'Le mesureur de terre',
    s: 'Deux piquets, et la règle des 62 %',
    g: 'Contrôler une installation',
    quoi: 'Il mesure la prise de terre toute seule. Un piquet injecte le courant, l’autre lit la tension entre les deux.',
    ret: 'Installation coupée, barrette ouverte, H loin, S à 62 %, trois mesures proches, et surtout : refermer la barrette.',
    an: ['terre'],
    fi: ['f_terre', 'c_piquet'],
    s0: { ouv: 0, h: 0, s: 0, e: 0, d: 15.5, t: '', u: '', on: 0 },
    fin: { ouv: 1, h: 1, s: 1, e: 1, d: 15.5, t: '42,0', u: 'Ω' },
    z: {
      barr: [14, 20, 70, 76],
      doue: [44, 350, 46, 46],
      loin: [292, 62, 66, 110],
      mil: [190, 62, 62, 110],
      test: [210, 348, 106, 58]
    },
    et: [
      {
        x: 'L’installation est coupée au disjoncteur de branchement. *Ouvre la barrette* : sinon, tu mesures aussi les tuyaux et la charpente.',
        s: 'Installation coupée. Isole la prise de terre.',
        z: 'barr',
        p: { ouv: 1 },
        ok: 'La prise de terre est seule. Et la maison n’a plus de terre : on ne remet surtout pas le courant.'
      },
      {
        x: 'Le cordon vert, de la borne *E* vers la prise de terre.',
        s: 'Raccorde l’appareil à la prise de terre.',
        z: 'doue',
        p: { e: 1 },
        ok: 'E, pour « earth », la terre.'
      },
      {
        x: 'Plante le piquet *H* loin, à 25 mètres.',
        s: 'Plante le piquet de courant.',
        z: 'loin',
        p: { h: 1 },
        ok: 'Loin, pour que les deux prises de terre ne se gênent pas.'
      },
      {
        x: 'Le piquet *S*, entre les deux : à *62 %* de la distance, soit 15,5 mètres.',
        s: 'Plante le piquet de tension.',
        z: 'mil',
        p: { s: 1 },
        ok: '62 % de 25 mètres : 15,5 mètres. Les trois points bien alignés.'
      },
      {
        x: 'Lance le *TEST*.',
        s: 'Mesure.',
        z: 'test',
        p: { on: 1 },
        f: { t: '42,0', u: 'Ω', on: 0 },
        ok: '*42 ohms*. Mais une seule mesure ne prouve rien.'
      },
      {
        x: 'Avance *S* de 2,50 mètres, et recommence.',
        s: 'Comment t’assurer que c’est juste ?',
        z: 'mil',
        p: { d: 18, t: '' },
        f: { t: '42,8' },
        ok: '42,8 : presque pareil. On fait la même chose en reculant. Trois valeurs proches, la mesure est bonne.'
      },
      {
        x: 'Le geste qui sauve : *referme la barrette*.',
        s: 'Avant de remettre le courant ?',
        z: 'barr',
        p: { ouv: 0, h: 0, s: 0, e: 0 },
        ok: 'Refermée, serrée. La maison a retrouvé sa terre.'
      },
      {
        q: 'En déplaçant S, tu lis 42, 55 puis 71 Ω. Pourquoi ?',
        o: [
          'Les piquets sont trop proches : il faut éloigner H',
          'La terre change très vite',
          'L’appareil est en panne'
        ],
        b: 0,
        e: 'Quand les mesures ne se ressemblent pas, les zones d’influence se mélangent. On recommence avec H plus loin.'
      }
    ]
  },
  {
    id: 'phases',
    n: 'L’indicateur d’ordre des phases',
    s: 'Dans quel sens va tourner le moteur ?',
    g: 'Dans l’industrie',
    quoi: 'Avant de raccorder une pompe, un ventilateur ou une scie, il dit si les trois phases se suivent dans le bon ordre.',
    ret: 'Trois pointes, trois phases. Ordre inverse : on échange deux phases, hors tension.',
    an: ['triphase', 'champ', 'inversion'],
    fi: ['f_envers', 'f_troisphases'],
    s0: { n: 0, inv: 1 },
    fin: { n: 3, inv: 0 },
    z: { l1: [80, 38, 62, 96], l2: [148, 38, 62, 96], l3: [216, 38, 62, 96] },
    et: [
      {
        x: 'Première pointe sur *L1*.',
        s: 'Raccorde l’appareil.',
        z: 'l1',
        p: { n: 1 },
        ok: 'La première phase.'
      },
      { x: 'La deuxième sur *L2*.', s: 'La suite.', z: 'l2', p: { n: 2 }, ok: 'La deuxième.' },
      {
        x: 'La troisième sur *L3*.',
        s: 'La suite.',
        z: 'l3',
        p: { n: 3 },
        ok: 'Les trois phases sont là, mais le témoin rouge s’allume : *ordre inverse*. La pompe tournerait à l’envers.'
      },
      {
        q: 'Que fais-tu ?',
        o: [
          'J’échange deux phases, hors tension',
          'Je tourne le moteur d’un demi-tour',
          'J’échange les trois phases'
        ],
        b: 0,
        e: 'Deux phases échangées, et le champ tourne dans l’autre sens. En décalant les trois, l’ordre reste le même.'
      },
      {
        x: 'Coupé, vérifié : *échange L1 et L2*, puis remets sous tension.',
        s: 'Corrige.',
        z: 'l2',
        p: { inv: 0 },
        ok: 'Témoin vert : *ordre direct*. Et on contrôle quand même le sens par un démarrage bref.'
      }
    ]
  },
  {
    id: 'therm',
    n: 'La caméra thermique',
    s: 'Voir un contact qui chauffe',
    g: 'Dans l’industrie',
    quoi: 'Elle montre les températures sans rien toucher, tableau sous tension. Une borne desserrée se voit de loin.',
    ret: 'Installation en charge, on compare des éléments identiques, et on se méfie du métal brillant.',
    an: ['joule', 'contactmauvais'],
    fi: ['f_fume', 'f_domino', 'c_ilot'],
    s0: { ch: 0, vis: 0, cx: 83, t: '', eps: '0,95' },
    fin: { ch: 1, vis: 1, cx: 179, t: '78 °C', eps: '0,95' },
    z: { charge: [40, 164, 280, 34], on: [262, 218, 56, 60], im: [150, 306, 58, 86] },
    et: [
      {
        x: 'Un fil au repos ne chauffe pas. Mets *la plaque en route*, et attends.',
        s: 'Prépare la mesure.',
        z: 'charge',
        p: { ch: 1 },
        ok: 'Vingt minutes en charge : les défauts ont eu le temps de chauffer.'
      },
      {
        x: 'Allume la *caméra*.',
        s: 'À toi.',
        z: 'on',
        p: { vis: 1 },
        f: { t: '31 °C' },
        ok: 'ε vaut 0,95 : c’est le réglage pour le plastique et la peinture mate.'
      },
      {
        x: 'Un point brille plus que les autres. *Vise-le*.',
        s: 'Où regardes-tu ?',
        z: 'im',
        p: { cx: 179 },
        f: { t: '78 °C' },
        ok: '*78 degrés*, contre 31 sur la borne d’à côté. Ce n’est pas la charge, c’est *un mauvais serrage*.'
      },
      {
        q: 'Que fais-tu de cette borne ?',
        o: [
          'Je coupe, je refais la connexion, je serre au couple, et je contrôle de nouveau',
          'Je la resserre sous tension, vite fait',
          'Je mets un disjoncteur plus gros'
        ],
        b: 0,
        e: 'Un cuivre qui a chauffé est abîmé : on recoupe jusqu’au cuivre propre avant de resserrer. Et jamais sous tension.'
      },
      {
        q: 'Une barre de cuivre brillante, en pleine charge, affiche 24 °C. Tu la crois ?',
        o: [
          'Oui, le cuivre reste froid',
          'Non : le métal brillant reflète. Je colle un ruban mat dessus et je vise le ruban',
          'Oui, si la caméra est neuve'
        ],
        b: 1,
        e: 'La caméra lit ce que la surface émet. Un métal poli se comporte comme un miroir : elle voit surtout la pièce.'
      }
    ]
  },
  {
    id: 'rj',
    n: 'Le testeur de réseau',
    s: 'Huit fils, dans l’ordre, aux deux bouts',
    g: 'Réseaux et finitions',
    quoi: 'Deux boîtiers, un à chaque bout du câble. Chaque fil allume son numéro de l’autre côté.',
    ret: 'De 1 à 8 dans l’ordre, aux deux bouts. Deux numéros échangés : c’est une prise à recâbler, pas le câble à changer.',
    an: ['rj45', 'paires', 'etoile'],
    fi: ['f_rj45', 'c_reseau'],
    to: ['t-rj'],
    s0: { a: 0, b: 0, on: 0, i: 0, pan: 1 },
    fin: { a: 1, b: 1, on: 1, i: 9, pan: 0 },
    z: { cof: [18, 38, 100, 100], bur: [242, 38, 100, 100], em: [20, 222, 136, 196] },
    et: [
      {
        x: 'L’*émetteur* dans la prise du coffret.',
        s: 'Installe-toi.',
        z: 'cof',
        p: { a: 1 },
        ok: 'Au départ du câble.'
      },
      {
        x: 'Le *récepteur* dans la prise du bureau.',
        s: 'L’autre bout.',
        z: 'bur',
        p: { b: 1 },
        ok: 'À l’arrivée.'
      },
      {
        x: 'Lance l’essai sur l’*émetteur*, et lis les numéros de l’autre côté.',
        s: 'Lance l’essai.',
        z: 'em',
        p: { on: 1, i: 9 },
        ok: '1, 2, *6*, 4, 5, *3*, 7, 8. Le 3 et le 6 sont échangés.'
      },
      {
        q: 'Où est l’erreur ?',
        o: ['Le câble est coupé', 'Deux fils sont inversés dans une des deux prises', 'La box est en panne'],
        b: 1,
        e: 'Tous les numéros arrivent : aucun fil n’est coupé. Ils arrivent dans le désordre : c’est le câblage d’une prise.'
      },
      {
        x: 'Recâble la prise du *bureau*, et recommence.',
        s: 'Répare.',
        z: 'bur',
        a: { i: 0 },
        p: { pan: 0, i: 9 },
        ok: 'De *1 à 8*, dans l’ordre. Et on note la prise sur l’étiquette du coffret.'
      }
    ]
  },
  {
    id: 'mural',
    n: 'Le détecteur de câbles',
    s: 'Avant de percer un mur',
    g: 'Réseaux et finitions',
    quoi: 'Il signale les câbles et les tuyaux dans un mur. C’est une aide, pas une garantie.',
    ret: 'Calibrer, passer lentement, dans les deux sens, marquer les deux bords. Et même s’il se tait, réfléchir avant de percer.',
    an: ['hauteurs'],
    fi: ['f_cadre', 'f_perce'],
    s0: { x: 84, y: 180, b: 0, cal: 0 },
    fin: { x: 260, y: 200, b: 1, cal: 1, t1: 1, t2: 1, vu: 1 },
    z: {
      cal: [50, 240, 70, 52],
      mur: [170, 60, 110, 260],
      mur2: [286, 60, 70, 260],
      retour: [196, 60, 80, 260]
    },
    et: [
      {
        x: 'Loin de toute prise, appuie sur *CAL*.',
        s: 'Prépare-le.',
        z: 'cal',
        p: { cal: 1 },
        ok: 'Il connaît maintenant ce mur vide. Un calibrage fait au-dessus d’un câble fausse tout.'
      },
      {
        x: 'Fais-le *glisser lentement* vers la droite.',
        s: 'Cherche.',
        z: 'mur',
        p: { x: 212 },
        f: { b: 1, t1: 1 },
        ok: 'Il sonne. *Un trait de crayon* : c’est le premier bord.'
      },
      {
        x: 'Dépasse le câble, et va *plus loin*.',
        s: 'Continue.',
        z: 'mur2',
        p: { x: 306 },
        f: { b: 0 },
        ok: 'Il se tait : tu es de l’autre côté.'
      },
      {
        x: 'Reviens *dans l’autre sens*.',
        s: 'Il manque un bord.',
        z: 'retour',
        p: { x: 260 },
        f: { b: 1, t2: 1, vu: 1 },
        ok: 'Deuxième trait. Le câble est *entre les deux*.'
      },
      {
        q: 'Ailleurs, il ne sonne pas du tout. Tu perces ?',
        o: [
          'Oui, il n’y a rien',
          'Pas tout de suite : câble hors tension, gaine profonde, il peut se tromper',
          'Oui, mais doucement'
        ],
        b: 1,
        e: 'Un câble coupé ou trop profond lui échappe. On regarde le plan et les prises autour, et on coupe le courant avant de percer.'
      },
      {
        q: 'Où un câble passe-t-il presque toujours ?',
        o: [
          'En diagonale, au plus court',
          'Droit au-dessus ou au-dessous d’une prise ou d’un interrupteur',
          'Au milieu du mur'
        ],
        b: 1,
        e: 'Les gaines montent et descendent à la verticale des boîtes. On ne perce jamais à l’aplomb d’une prise.'
      }
    ]
  },
  {
    id: 'lux',
    n: 'Le luxmètre',
    s: 'Assez de lumière sur le bureau ?',
    g: 'Réseaux et finitions',
    quoi: 'Il mesure la lumière qui arrive là où l’on travaille, en lux. Pas celle qui sort de la lampe.',
    ret: 'À plat sur le plan de travail, loin de son ombre, en plusieurs points, et on fait la moyenne.',
    an: ['lumens', 'combienlux'],
    fi: ['c_spots'],
    s0: { x: 180, y: 262, p: 0, om: 0, t: '' },
    fin: { x: 180, y: 222, p: 3, t: '548' },
    z: { p1: [34, 176, 74, 66], p2: [144, 176, 74, 66], p3: [252, 176, 78, 66], om: [146, 44, 130, 126] },
    et: [
      {
        x: 'La cellule *à plat sur le bureau*, à gauche.',
        s: 'Commence tes mesures.',
        z: 'p1',
        p: { x: 70, y: 222 },
        f: { t: '612', p: 1 },
        ok: '612 lux.'
      },
      {
        x: 'Au *milieu*.',
        s: 'Un autre point.',
        z: 'p2',
        p: { x: 180, om: 1 },
        f: { t: '318' },
        ok: '318 ? C’est louche. *Tu es penché au-dessus* : ton ombre tombe sur la cellule.'
      },
      {
        x: '*Recule-toi*, bras tendu.',
        s: 'Corrige.',
        z: 'om',
        p: { om: 0 },
        f: { t: '548', p: 2 },
        ok: '548 lux. Voilà la vraie valeur.'
      },
      {
        x: 'Et à *droite*.',
        s: 'Il en manque un.',
        z: 'p3',
        p: { x: 290 },
        f: { t: '486', p: 3 },
        ok: '486 lux. Trois points, on peut conclure.'
      },
      {
        q: 'Quelle est la moyenne ?',
        o: ['486 lux, on garde la plus faible', '549 lux', '612 lux, on garde la meilleure'],
        b: 1,
        e: '(612 + 548 + 486) ÷ 3 = 549 lux.'
      },
      {
        q: 'Pour écrire et lire à un bureau, on vise 500 lux. Alors ?',
        o: ['C’est bon', 'Il faut deux fois plus de lampes', 'On ne peut pas savoir'],
        b: 0,
        e: '549 lux en moyenne : au-dessus des 500 demandés. Les lampes perdent un peu avec le temps, cette marge servira.'
      }
    ]
  },
  {
    id: 'dyna',
    n: 'Le tournevis dynamométrique',
    s: 'Serrer juste, ni trop ni trop peu',
    g: 'Réseaux et finitions',
    quoi: 'Il clique quand le bon couple est atteint. Une borne mal serrée chauffe ; trop serrée, elle écrase le cuivre ou casse.',
    ret: 'Le couple est écrit sur l’appareil. On règle, on serre jusqu’au déclic, et on tire sur chaque fil.',
    an: ['connexion', 'contactmauvais'],
    fi: ['f_fume', 'f_mc4'],
    s0: { x: 60, y: 164, n: 1, r: 0, lu: 0, clic: 0 },
    fin: { x: 150, y: 118, n: 2, r: 90, lu: 1 },
    z: {
      cou: [130, 50, 100, 32],
      plus: [262, 318, 76, 60],
      v1: [130, 98, 40, 42],
      v2: [190, 98, 40, 42],
      man: [112, 190, 76, 190],
      fils: [120, 128, 120, 70]
    },
    et: [
      {
        x: 'Trouve le couple demandé : il est *écrit sur l’appareil*.',
        s: 'Quel couple ? Cherche-le.',
        z: 'cou',
        p: { lu: 1 },
        ok: 'Il faut *2 newtons-mètres* pour ce disjoncteur. Un autre modèle demandera autre chose.'
      },
      { x: 'Règle le tournevis avec *+*.', s: 'Règle.', z: 'plus', p: { n: 2 }, ok: 'Réglé sur 2,0.' },
      {
        x: 'Place-toi sur la *première vis*.',
        s: 'À gauche d’abord.',
        z: 'v1',
        p: { x: 150, y: 118 },
        ok: 'Bien en face de la vis.'
      },
      {
        x: 'Tourne le *manche*, sans forcer.',
        s: 'Serre cette vis.',
        z: 'man',
        p: { r: 90 },
        f: { clic: 1 },
        ok: '*Clic*. On s’arrête là, même si on pourrait tourner encore.'
      },
      {
        x: 'La *deuxième vis*.',
        s: 'La suite.',
        z: 'v2',
        a: { clic: 0 },
        p: { x: 210, r: 180 },
        f: { clic: 1 },
        ok: 'Clic aussi.'
      },
      {
        x: 'Tire sur *chaque fil*.',
        s: 'Dernier contrôle ?',
        z: 'fils',
        a: { clic: 0 },
        p: { x: 60, y: 164 },
        ok: 'Rien ne bouge. La borne tient le cuivre, pas l’isolant.'
      },
      {
        q: 'Serrer plus fort que prévu, est-ce plus sûr ?',
        o: [
          'Oui, ça ne peut pas se desserrer',
          'Non : le cuivre s’écrase, la borne peut casser',
          'Oui, pour les gros fils'
        ],
        b: 1,
        e: 'Un cuivre écrasé fait moins de contact, et il finit par chauffer. Le bon couple est celui du fabricant.'
      }
    ]
  }
];
const AP_G = [
  'Avant de toucher',
  'Tous les jours',
  'Contrôler une installation',
  'Dans l’industrie',
  'Réseaux et finitions'
];
const apGet = id => AP.find(a => a.id === id);
const apS = () => S.app || (S.app = {});
const apSvg = (a, s) => AP_D[a.dessin || a.id](s);

/** Les cartes des appareils (page du thème « Mesurer », page de l'outil). */
const apRange = () =>
  `<div class="ap-l">${AP.map(a => `<button data-ap="${a.id}"><svg viewBox="0 0 360 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${apSvg(a, { ...a.s0, ...a.fin })}</svg><b>${esc(a.n)}</b><small>${esc(a.s)}</small>${apS()[a.id] ? starsH(apS()[a.id]) : ''}</button>`).join('')}</div>`;
const apBind = (root, back) =>
  root.querySelectorAll('[data-ap]').forEach(b => (b.onclick = () => go(() => apFiche(b.dataset.ap, back))));

function apHome(back = home) {
  const n = AP.filter(a => apS()[a.id]).length;
  app.innerHTML = `<div class="wrap ap" style="--c:#0f766e;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ht"><h1>Les appareils, un par un</h1><p>Tu fais les gestes toi-même : les cordons, le bouton, les pointes, la lecture. ${n ? `${n} sur ${AP.length} commencés.` : 'Commence par le VAT.'}</p></header>
 ${AP_G.map(
   g =>
     `<section><h2 class="sec">${g}</h2><div class="ap-l">${AP.filter(a => a.g === g)
       .map(
         a =>
           `<button data-ap="${a.id}"><svg viewBox="0 0 360 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${apSvg(a, { ...a.s0, ...a.fin })}</svg><b>${esc(a.n)}</b><small>${esc(a.s)}</small>${apS()[a.id] ? starsH(apS()[a.id]) : ''}</button>`
       )
       .join('')}</div></section>`
 ).join('')}
 <p class="note">Quand tu sais tous t’en servir, passe au <b>Labo d’expertise</b> : une vraie installation à contrôler, et c’est toi qui choisis l’appareil.</p><div class="tools">${TOOLS['t-exp'] ? toolBtn('t-exp') : ''}${toolBtn('t-mm')}</div></div>`;
  $('#bk').onclick = () => go(back);
  apBind(app, () => apHome(back));
  toolBind(app);
}

function apFiche(id, back) {
  const a = apGet(id),
    e = apS()[id] || 0;
  app.innerHTML = `<div class="wrap ap" style="--c:#0f766e;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <h2 class="an-t">${esc(a.n)}</h2><div class="ap-s"><svg viewBox="0 0 360 430" aria-hidden="true">${apSvg(a, { ...a.s0, ...a.fin })}</svg></div>
 <p class="ap-q">${esc(a.quoi)}</p>
 <button class="btn y rn-go" id="g1">${ic('lire')} Apprendre, guidé</button>
 <button class="btn${e ? '' : ' ap-off'}" id="g2">${ic('user')} Le refaire seul ${e > 1 ? starsH(e) : ''}</button>
 <p class="muted" style="text-align:center">${e ? 'Seul : rien ne clignote, c’est à toi de savoir où aller.' : 'Fais-le d’abord une fois guidé.'}</p>
 <div class="an-li"><b>Comprendre</b>${a.an.map(i => `<button data-anv="${i}">${esc(anGet(i).t)}</button>`).join('')}</div>
 ${a.fi ? `<div class="an-li"><b>En vrai, en film</b>${flRow(a.fi)}</div>` : ''}${a.to ? `<div class="an-li"><b>S’entraîner encore</b></div><div class="tools">${a.to.map(toolBtn).join('')}</div>` : ''}</div>`;
  $('#bk').onclick = () => go(back);
  $('#g1').onclick = () => go(() => apJoue(id, back, false));
  $('#g2').onclick = () => (e ? go(() => apJoue(id, back, true)) : toast('Commence par la version guidée.'));
  toolBind(app);
}

function apJoue(id, back, seul) {
  const a = apGet(id),
    N = a.et.length,
    va = anS(),
    nb = x => filmNb(x).replace(/\*(.+?)\*/g, '<b>$1</b>');
  let k = 0,
    st = { ...a.s0 },
    err = 0,
    ko = 0,
    occ = false;
  app.innerHTML = `<div class="wrap ap apj" style="--c:#0f766e;--on:#fff"><div class="an-h"><button class="back" id="bk">${ic('back')} Arrêter</button><button class="an-son" id="av" aria-pressed="${va.voix}">${ic(va.voix ? 'son' : 'muet')}<span>Voix</span></button></div>
 <h2 class="an-t">${esc(a.n)}</h2><div class="ap-s"><svg id="as" viewBox="0 0 360 430" role="img" aria-label="${esc(a.n)}"><g id="ad"></g><g id="az"></g></svg></div>
 <div class="ap-p">${a.et.map(() => '<i></i>').join('')}</div><div id="ax" aria-live="polite"></div></div>`;
  const D = $('#ad'),
    Z = $('#az');
  const dit = t => va.voix && audioDit(anTxt(t));
  const dessine = s => (D.innerHTML = apSvg(a, s));
  /** Passe d'un état à l'autre : les nombres glissent, le reste change tout de suite. */
  const vers = (b, ouvre, fin) => {
    const de = st,
      t0 = performance.now(),
      calme = matchMedia('(prefers-reduced-motion: reduce)').matches,
      d = calme ? 1 : Object.keys(b).some(c => typeof b[c] === 'number' && b[c] !== de[c]) ? 620 : 120;
    st = { ...de, ...b };
    const pas = now => {
      if (!D.isConnected) return;
      const u = Math.min(1, (now - t0) / d),
        e = u * u * (3 - 2 * u),
        s = { ...st };
      for (const c in b)
        if (typeof b[c] === 'number' && typeof de[c] === 'number') s[c] = de[c] + (b[c] - de[c]) * e;
      if (ouvre) s.g = Math.sin(Math.PI * u);
      dessine(s);
      if (u < 1) requestAnimationFrame(pas);
      else fin();
    };
    requestAnimationFrame(pas);
  };
  const point = () => {
    const e = a.et[k];
    if (e.q) return (Z.innerHTML = '');
    const vu = !seul || ko >= 2,
      [x, y, w, h] = a.z[e.z];
    Z.innerHTML = `${Object.entries(a.z)
      .map(
        ([n, r]) =>
          `<rect data-z="${n}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="14" fill="#fff" fill-opacity="0"/>`
      )
      .join(
        ''
      )}${vu ? `<rect class="ap-ici" x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/><rect data-z="${e.z}" x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>` : ''}`;
  };
  const avant = () => {
    const e = a.et[k];
    ko = 0;
    occ = false;
    app.querySelectorAll('.ap-p i').forEach((i, j) => (i.className = j < k ? 'ok' : j === k ? 'on' : ''));
    if (e.a) ((st = { ...st, ...e.a }), dessine(st));
    if (e.q) {
      const O = e.o.map((t, i) => [t, i]).sort(() => Math.random() - 0.5);
      $('#ax').innerHTML =
        `<p class="ap-x">${nb(e.q)}</p><div class="flm-r">${O.map(([t, i]) => `<button data-o="${i}">${nb(t)}</button>`).join('')}</div><div id="ae"></div>`;
      dit(e.q);
      app.querySelectorAll('[data-o]').forEach(
        b =>
          (b.onclick = () => {
            const ok = +b.dataset.o === e.b;
            if (!ok) err++;
            fxSound(ok ? 'ok' : 'ko');
            if (ok) bump(true, 4);
            app.querySelectorAll('[data-o]').forEach(q => {
              q.disabled = true;
              if (+q.dataset.o === e.b) q.classList.add('ok');
              else if (q === b) q.classList.add('ko');
            });
            dit(e.e);
            suite(`<div class="fb ${ok ? 'ok' : 'ko'}"><p>${nb(e.e)}</p></div>`);
          })
      );
    } else {
      $('#ax').innerHTML =
        `<p class="ap-x">${nb(seul ? e.s : e.x)}</p><p class="ap-m">${seul ? 'Touche le bon endroit sur l’image.' : 'Touche l’endroit qui clignote.'}</p><div id="ae"></div>`;
      dit(seul ? e.s : e.x);
    }
    point();
  };
  const suite = h => {
    $('#ae').innerHTML = `${h}<button class="btn y" id="an1">${k + 1 < N ? 'Suite' : 'Terminer'}</button>`;
    $('#an1').onclick = () => (audioStop(), ++k < N ? avant() : fin());
    $('#an1').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  $('#as').addEventListener('click', ev => {
    const e = a.et[k];
    if (!e || e.q || occ) return;
    const r = $('#as').getBoundingClientRect(),
      x = ((ev.clientX - r.left) / r.width) * 360,
      y = ((ev.clientY - r.top) / r.height) * 430,
      dans = z => x >= z[0] - 6 && x <= z[0] + z[2] + 6 && y >= z[1] - 6 && y <= z[1] + z[3] + 6;
    if (dans(a.z[e.z])) {
      occ = true;
      Z.innerHTML = '';
      audioStop();
      fxSound('ok');
      fxBuzz(12);
      vers(e.p || {}, e.o, () => {
        const pose = () => {
          if (!D.isConnected) return;
          const m = app.querySelector('.ap-m');
          if (m) m.remove();
          dit(e.ok);
          suite(`<p class="ap-ok">${nb(e.ok)}</p>`);
        };
        if (e.f) setTimeout(() => D.isConnected && vers(e.f, 0, pose), 260);
        else pose();
      });
    } else if (seul || Object.values(a.z).some(dans)) {
      ko++;
      if (seul) err++;
      fxSound('ko');
      $('#ae').innerHTML =
        `<p class="ap-no">${ko >= 2 ? 'Regarde : c’est l’endroit qui clignote.' : seul ? 'Pas ici. Quel est l’ordre des gestes ?' : 'Presque : touche l’endroit qui clignote.'}</p>`;
      if (ko >= 2) point();
    }
  });
  const fin = () => {
    const n = seul ? (err ? 2 : 3) : 1,
      i = AP.indexOf(a),
      nx = AP[(i + 1) % AP.length];
    if (n > (apS()[id] || 0)) S.app[id] = n;
    paNote(seul && err ? Math.max(0.4, 0.9 - err * 0.1) : 1);
    save();
    bump(true, seul ? 15 : 8);
    fxSound('ok');
    Z.innerHTML = '';
    app.querySelectorAll('.ap-p i').forEach(q => (q.className = 'ok'));
    $('#ax').innerHTML =
      `<div class="flm-e"><b>${seul ? (err ? `Fini, avec ${err} erreur${err > 1 ? 's' : ''}` : 'Sans une seule erreur') : 'À retenir'}</b><p>${nb(a.ret)}</p></div><div class="flm-b">${seul ? `<button class="btn y pa-nx" id="e1">Appareil suivant : ${esc(nx.n)}</button><button class="btn" id="e2">Recommencer</button>` : `<button class="btn y" id="e2">Le refaire, seul cette fois</button><button class="btn pa-nx" id="e1">Appareil suivant : ${esc(nx.n)}</button>`}<button class="btn pa-nx" id="e3">La fiche</button></div>`;
    dit(a.ret);
    if (seul && !err) fxConfetti($('#ax'), 40);
    $('#e1').onclick = () => (audioStop(), go(() => apFiche(nx.id, back)));
    $('#e2').onclick = () => (audioStop(), go(() => apJoue(id, back, true)));
    $('#e3').onclick = () => (audioStop(), go(() => apFiche(id, back)));
  };
  $('#bk').onclick = () => (audioStop(), go(() => apFiche(id, back)));
  $('#av').onclick = () => {
    va.voix = !va.voix;
    save();
    if (!va.voix) audioStop();
    $('#av').innerHTML = ic(va.voix ? 'son' : 'muet') + '<span>Voix</span>';
    $('#av').setAttribute('aria-pressed', va.voix);
  };
  dessine(st);
  avant();
}

/**
 * SOS Dépannage : l'enquête libre
 *
 * Même logement simulé que le simulateur (23_sim.js : newSim, simEval, simActs), mais sans rail :
 * on parle au client autant qu'on veut (questions proposées ou écrites à la main), on touche n'importe quel objet
 * de la maison ou du tableau, on mesure où l'on veut, et on donne une cause et un endroit parmi TOUS les possibles.
 * Se tromper n'arrête pas l'enquête. État : S.sos = { n, ok, eur, notes, best: { panne: étoiles }, voix }.
 */
const sosS = () => S.sos || (S.sos = { n: 0, ok: 0, eur: 0, som: 0, best: {}, jour: [] });
const SOS_RANG = [
  [0, 'Apprenti dépanneur'],
  [600, 'Dépanneur'],
  [2000, 'Dépanneur confirmé'],
  [5000, 'Chef d’équipe'],
  [12000, 'Patron de l’entreprise'],
  [30000, 'Légende du quartier']
];
const sosRang = e => SOS_RANG.filter(r => e >= r[0]).pop();

// ---------- ce que le client peut raconter ----------
const sosHors = st => [
  ...st.H.ids.filter(i => !st.ids[i.id]).map(i => `l’interrupteur différentiel ${i.id}`),
  ...st.H.C.filter(c => !st.brk[c.id] && !st.cons[c.id]).map(c => `le disjoncteur ${c.id}, marqué « ${c.n} »`)
];
const sosApp = st => (st.t.a ? appLe(st.H.apps[st.t.a]) : 'l’appareil');
/** Réponse par panne : S(st, { panne: texte ou fonction }, sinon) */
const sosR = (st, o, d) => {
  const v = o[st.F.k] !== undefined ? o[st.F.k] : d;
  return typeof v === 'function' ? v(st) : Array.isArray(v) ? v[(st.gr + v.length) % v.length] : v;
};
const sosA = (st, k, d) => {
  const v = st.F.ask && st.F.ask[k];
  return v ? (typeof v === 'function' ? v(st.H, st.t) : v) : d;
};
// [clé, groupe, question, mots reconnus dans une question écrite, réponse]
const SOS_G = ['Ce qui se passe', 'Le logement', 'Il a remarqué', 'Lui faire essayer', 'Discuter'];
const SOS_Q = [
  ['quand', 0, 'Ça a commencé quand ?', 'quand depuis commence debut date moment', st => sosA(st, 'quand')],
  [
    'quoi',
    0,
    'Vous faisiez quoi à ce moment-là ?',
    'faisiez faire fait allume utilisiez marche',
    st => sosA(st, 'quoi')
  ],
  [
    'saute',
    0,
    'Qu’est-ce qui est tombé dans le tableau ?',
    'saute tombe declenche disjoncte tableau baisse disjoncteur differentiel',
    st =>
      st.linkyCut
        ? 'Le gros disjoncteur est en haut… mais le compteur affiche une coupure.'
        : sosHors(st).length
          ? `En ce moment, ${sosHors(st).join(' et ')}.`
          : sosR(
              st,
              {
                surch: 'Là, j’ai tout remonté. Mais d’habitude c’est un petit disjoncteur.',
                fuite_app: 'Là, j’ai remonté. C’est un des deux gros interrupteurs avec un bouton T.',
                cumul: 'Là c’est remonté. C’est toujours le même interrupteur avec un bouton T.',
                ncross: 'Deux des gros interrupteurs en même temps. J’ai tout remonté depuis.',
                npe: 'Un gros interrupteur avec un bouton T. Je l’ai remonté.',
                cefuite: 'Le premier gros interrupteur, chaque nuit. Je le remonte le matin.',
                reseau: 'Rien ! Tout est levé, c’est ça que je ne comprends pas.'
              },
              ['Rien du tout, tout est levé.', 'J’ai regardé : aucun n’est baissé.']
            )
  ],
  [
    'reset',
    0,
    'Si vous le remontez, il tient ?',
    'remonte rearme tient relever retombe',
    st =>
      sosR(
        st,
        {
          cc_cable: 'Non ! Clac, il redescend dans la seconde.',
          cc_app: st => `Tant que je n’allume pas ${sosApp(st)}, oui.`,
          surch: 'Oui, dix minutes, un quart d’heure… puis ça retombe.',
          disj_faible: 'Oui, mais il retombe, même avec un seul petit appareil.',
          fuite_app: st => `Oui, jusqu’à ce que je remette ${sosApp(st)}.`,
          fuite_ext: 'Quand il fait sec, oui. Sous la pluie, impossible.',
          ncross: 'Oui, tant que personne n’allume rien sur cette ligne.',
          npe: 'Oui, tant que rien n’est branché sur cette ligne.',
          cumul: 'Oui, sans problème. Et puis un soir, ça recommence.',
          id_amont: 'Non, jamais. Même en baissant tous les petits en dessous !',
          cefuite: 'Oui, toute la journée. Et la nuit suivante, il retombe.',
          linky: 'Oui, il faut attendre un peu puis appuyer sur le compteur. Si je relance tout, ça recoupe.',
          reseau: 'J’ai baissé et relevé le gros : rien, pas un bruit.'
        },
        'Je n’ai rien eu à remonter, rien n’était tombé.'
      )
  ],
  [
    'zone',
    0,
    'Qu’est-ce qui ne marche plus exactement ?',
    'zone partie piece maison coupe marche plus touche ou',
    st => {
      if (fk(st, 'reseau') || st.linkyCut) return 'Tout. Plus rien, dans toutes les pièces.';
      const L = st.H.C.filter(c => !powered(st, c)).map(c => c.n.toLowerCase());
      if (L.length)
        return `Je n’ai plus rien là-dessus : ${L.slice(0, 4).join(', ')}${L.length > 4 ? '…' : '.'}`;
      return sosR(
        st,
        {
          open_N: st =>
            `Les prises à partir de « ${circ(st.H, st.t.c).pts[st.t.p].n} ». Celles d’avant marchent.`,
          open_L: st =>
            `Les prises à partir de « ${circ(st.H, st.t.c).pts[st.t.p].n} ». Les premières, ça va.`,
          borne: st => `Juste « ${circ(st.H, st.t.c).pts[st.t.p].n} », et encore, pas tout le temps.`,
          plaque: 'Seulement la plaque de cuisson. Le four, lui, marche.',
          four: 'Le four, et rien d’autre.',
          cehc: 'L’eau chaude, c’est tout.',
          cethermo: 'L’eau chaude, c’est tout.',
          ceres: 'L’eau chaude, c’est tout.'
        },
        'En ce moment tout marche, à part ce que je vous ai dit au téléphone.'
      );
    }
  ],
  [
    'repet',
    0,
    'Ça arrive à chaque fois ?',
    'chaque fois toujours souvent temps hasard regulier frequence',
    st =>
      sosR(
        st,
        {
          cumul: 'Non, une ou deux fois par semaine, sans logique.',
          borne: 'Non, une fois sur deux. Si on bouge la fiche, ça revient.',
          fuite_ext: 'À chaque grosse pluie. Jamais par temps sec.',
          surch: 'À chaque fois que tout tourne ensemble.',
          vvnav: 'Une fois sur deux, on n’y comprend rien.',
          linky: 'Surtout à l’heure des repas, en hiver.',
          cefuite: 'Toutes les nuits, à la même heure !',
          id_hs: 'J’ai appuyé trois fois sur T : jamais rien.'
        },
        'Oui, à chaque fois.'
      )
  ],
  [
    'delai',
    0,
    'Ça coupe tout de suite, ou au bout d’un moment ?',
    'suite moment minutes instant temps delai long',
    st =>
      sosR(
        st,
        {
          cc_cable: 'Tout de suite, dans la même seconde.',
          cc_app: 'À la seconde où j’appuie sur le bouton.',
          surch: 'Au bout d’un bon quart d’heure.',
          disj_faible: 'Au bout de quelques minutes.',
          fuite_app: 'Presque tout de suite, dès qu’il se met en route.',
          ncross: 'À l’instant où on allume.',
          npe: 'À l’instant où on branche quelque chose.',
          cefuite: 'Je dors ! Mais le réveil s’est arrêté à 22 h 31.',
          linky: 'Quelques minutes après avoir tout allumé.',
          id_amont: 'Il ne tient même pas une seconde.'
        },
        'Ça ne coupe pas, ça ne marche pas, c’est tout.'
      )
  ],
  [
    'prises',
    0,
    'Et les prises, toutes marchent ?',
    'prise prises branchement brancher',
    st =>
      fk(st, 'reseau') || st.linkyCut
        ? 'Aucune.'
        : sosR(
            st,
            {
              open_N: st =>
                `Non, plusieurs sont mortes dans « ${circ(st.H, st.t.c).n.toLowerCase()} ». Mon petit testeur s’allume pourtant dessus !`,
              open_L: st =>
                `Non, plusieurs sont mortes dans « ${circ(st.H, st.t.c).n.toLowerCase()} ». Mon petit testeur ne s’allume pas du tout.`,
              borne: 'Une seule fait des siennes. Les autres vont bien.'
            },
            st =>
              st.H.C.some(c => c.k === 'pr' && !powered(st, c))
                ? 'Non, une partie est coupée en ce moment.'
                : 'Oui, les prises marchent.'
          )
  ],
  [
    'lumieres',
    0,
    'Et les lumières ?',
    'lumiere lampe eclairage ampoule plafonnier',
    st =>
      fk(st, 'reseau') || st.linkyCut
        ? 'Tout est noir.'
        : sosR(
            st,
            {
              lampe: 'Il n’y en a qu’une qui fait la tête, les autres vont bien.',
              inter: 'Une seule ne répond plus. J’ai déjà mis une ampoule neuve.',
              vvnav: 'Une seule est capricieuse, selon le bouton du haut ou du bas.',
              tlbob: 'Une seule, celle des boutons poussoirs. Les autres vont bien.',
              tlbp: 'Elle marche, mais pas depuis tous les boutons.',
              tlcont: 'Une seule reste éteinte, alors qu’on entend le clac.'
            },
            st =>
              st.H.C.some(c => c.k === 'ecl' && !powered(st, c))
                ? 'Une partie est coupée en ce moment.'
                : 'Elles marchent normalement.'
          )
  ],
  [
    'eau',
    0,
    'Vous avez de l’eau chaude ?',
    'eau chaude ballon chauffe cumulus douche',
    st =>
      sosR(
        st,
        {
          cehc: 'Plus depuis trois jours. Si je mets le bouton du tableau sur « I », ça rechauffe.',
          cethermo: 'Froide. Et avant de tomber en panne, elle était brûlante, vraiment brûlante.',
          ceres: 'Froide, même en forçant. On entend pourtant le clac dans le tableau.',
          cefuite: 'Tiède. Le ballon n’a jamais le temps de chauffer, ça coupe avant.'
        },
        'Oui, l’eau chaude, pas de souci.'
      )
  ],
  [
    'travaux',
    1,
    'Il y a eu des travaux récemment ?',
    'travaux bricole perce perceuse renovation peinture pose change remplace',
    st => sosA(st, 'travaux')
  ],
  [
    'intervenu',
    1,
    'Quelqu’un a touché à l’installation ?',
    'quelqu intervenu touche electricien voisin ami repare repare avant',
    st =>
      sosR(
        st,
        {
          ncross: 'Mon voisin a changé un disjoncteur. Il est très bricoleur, vous savez…',
          npe: 'Un ami a ajouté une prise. Il a repiqué dans la boîte, je crois.',
          cehc: 'Le technicien qui a posé le nouveau compteur.',
          open_L: 'Moi. J’ai changé une prise tout seul, avec un tuto.',
          plaque: 'Les poseurs de cuisine, il y a six mois.',
          vvnav: 'Nous, pour la peinture : on a démonté les plaques.',
          pique: 'Mon beau-père a changé la prise derrière la machine.',
          cc_cable: 'Dans le tableau, non. On a juste vissé des plinthes.'
        },
        ['Non, personne.', 'Pas que je sache.']
      )
  ],
  [
    'age',
    1,
    'L’installation a quel âge ?',
    'age vieux ancien annee date construit neuf installation',
    st =>
      sosR(
        st,
        {
          disj_faible: 'Le tableau a plus de vingt ans, je pense.',
          id_hs: 'Le tableau a une quinzaine d’années. Et je n’avais jamais fait ce test.',
          ceres: 'Le ballon a douze ans. L’eau est très calcaire ici.',
          cefuite: 'Le ballon a quinze ans, avec notre eau pleine de calcaire…',
          plaque: 'La cuisine est neuve : six mois.'
        },
        [
          'On a refait l’électricité il y a une dizaine d’années.',
          'La maison est de 1998, le tableau a été changé en 2016.',
          'Je ne sais pas trop, c’était déjà comme ça.'
        ]
      )
  ],
  [
    'nouveau',
    1,
    'Vous avez acheté de nouveaux appareils ?',
    'nouveau nouvel achete recent appareils neuf',
    st =>
      sosR(
        st,
        {
          cumul: 'Oui : une console, un ordinateur, une box plus récente, des lampes à LED partout…',
          surch: 'Non, mais on en utilise plus en même temps qu’avant.',
          linky: 'Un four plus puissant, l’été dernier.'
        },
        'Non, rien de neuf ces derniers mois.'
      )
  ],
  [
    'abo',
    1,
    'Quelle puissance dans votre contrat ?',
    'abonnement contrat puissance kva souscrit facture',
    st => `C’est écrit sur la facture : ${st.H.kva} kVA.`
  ],
  [
    'hc',
    1,
    'Vous êtes en heures creuses ?',
    'heures creuses nuit tarif',
    st =>
      sosR(
        st,
        {
          cehc: 'Oui, la nuit, à partir de 22 h 30. Enfin, je suppose que c’est toujours le cas avec le nouveau compteur.'
        },
        'Oui, à partir de 22 h 30. Le ballon chauffe la nuit.'
      )
  ],
  [
    'voisins',
    1,
    'Vos voisins ont du courant ?',
    'voisin voisins rue quartier immeuble',
    st => sosA(st, 'voisins', 'Oui, chez eux tout va bien.')
  ],
  [
    'exter',
    1,
    'Vous avez des choses électriques dehors ?',
    'dehors exterieur jardin terrasse garage portail',
    st =>
      st.H.C.some(c => c.k === 'ext')
        ? sosR(
            st,
            {
              fuite_ext:
                'Oui : un hublot sur la terrasse, une applique et une prise. Le hublot goutte quand il pleut.'
            },
            'Oui, un hublot de terrasse, une applique et une prise étanche.'
          )
        : 'Non, on est en appartement.'
  ],
  [
    'schema',
    1,
    'Vous avez le schéma du tableau ?',
    'schema plan etiquette reperage papier',
    st => `Il est collé dans la porte : ${st.H.C.map(c => `${c.id} ${short(c.n).toLowerCase()}`).join(', ')}.`
  ],
  [
    'rongeurs',
    1,
    'Des souris, des animaux qui grignotent ?',
    'souris rat animal chien chat rongeur grignote',
    st => sosR(st, {}, ['Le chat, mais il ne mange que ses croquettes.', 'Non, pas à ma connaissance.'])
  ],
  [
    'odeur',
    2,
    'Ça sent le brûlé, ou le chaud ?',
    'odeur sent brule chaud fumee noirci trace',
    st =>
      sosR(
        st,
        {
          borne: 'Oui ! Près de cette prise, une odeur de plastique chaud.',
          plaque: 'Hier midi, oui, très fort. Sous le plan de travail.',
          tlcont: 'Le petit boîtier dans le tableau est chaud quand on le touche.',
          cc_cable: 'Une petite odeur, juste au moment où ça a claqué.',
          cc_app: st => `Oui, ${sosApp(st)} a senti le brûlé d’un coup.`,
          disj_faible: 'Non, mais ce disjoncteur est un peu tiède.'
        },
        'Non, aucune odeur.'
      )
  ],
  [
    'bruit',
    2,
    'Vous entendez un bruit ?',
    'bruit clac claque gresille bourdonne entend son',
    st =>
      sosR(
        st,
        {
          cc_cable: 'Un gros clac sec, à chaque fois.',
          cc_app: 'Un clac, et une petite étincelle.',
          borne: 'Ça grésille quand on bouge la fiche.',
          tlbob: 'Non, justement, plus aucun clac dans le tableau.',
          tlcont: 'Oui, le clac habituel du tableau.',
          tlbp: 'Un clac avec les bons boutons. Avec le mauvais, rien.',
          cehc: 'Avant, on entendait un clac le soir. Plus maintenant.',
          ceres: 'Le clac du soir, oui, comme d’habitude.',
          cethermo: 'Le ballon faisait un bruit de bouilloire, la semaine dernière.',
          inter: 'Le bouton craque, il est tout mou.'
        },
        'Non, rien de spécial.'
      )
  ],
  [
    'picote',
    2,
    'Quelqu’un a senti un picotement ?',
    'picote picotement chatouille decharge electrocute prendre jus courant toucher',
    st =>
      sosR(
        st,
        {
          pique: st => `Oui, moi ! En touchant ${sosApp(st)}, surtout avec les mains mouillées.`,
          fuite_app: 'Non, ça coupe avant qu’on ait le temps.'
        },
        'Non, jamais.'
      )
  ],
  [
    'meteo',
    2,
    'Il pleuvait, il y avait de l’orage ?',
    'pluie pleut orage meteo temps humide vent foudre',
    st => sosA(st, 'meteo')
  ],
  [
    'compteur',
    2,
    'Que dit l’écran du compteur ?',
    'compteur linky ecran affiche message',
    st =>
      fk(st, 'reseau')
        ? 'Rien, il est tout noir.'
        : st.linkyCut
          ? '« Puissance dépassée », et il m’invite à appuyer sur un bouton.'
          : sosR(
              st,
              { linky: 'Là, ça va. Quand ça coupe, il écrit « puissance dépassée ».' },
              'Des chiffres qui défilent, comme d’habitude.'
            )
  ],
  [
    'clign',
    2,
    'Les lampes baissent ou clignotent parfois ?',
    'clignote vacille baisse scintille tremble faible',
    st =>
      sosR(
        st,
        {
          borne: 'La lampe branchée sur cette prise, oui, ça tremble.',
          plaque: 'Non, mais la plaque clignotait avant de mourir.',
          four: 'L’écran du four clignote, « 0:00 ».'
        },
        'Non, la lumière est stable.'
      )
  ],
  [
    'boutonT',
    3,
    'Avez-vous déjà appuyé sur le bouton T ?',
    'bouton test mensuel',
    st =>
      sosR(
        st,
        { id_hs: st => `C’est pour ça que j’appelle ! Sur ${st.t.i}, j’appuie et il ne se passe rien.` },
        ['Euh… le quoi ?', 'Jamais. Il faut le faire ?', 'Oui, il y a longtemps, ça avait sauté.']
      )
  ],
  [
    'debranch',
    3,
    'Et si vous débranchez tout ?',
    'debranche debrancher tout enlever rien branche',
    st =>
      sosR(
        st,
        {
          cc_cable: 'J’ai tout débranché : ça claque quand même.',
          cc_app: st => `Sans ${sosApp(st)}, ça tient.`,
          surch: 'Avec un seul appareil à la fois, ça tient toute la journée.',
          disj_faible: 'Sans rien, il tient. Dès que je branche un seul appareil, il finit par tomber.',
          fuite_app: st => `Sans ${sosApp(st)}, plus aucun problème.`,
          fuite_ext: 'Dehors, rien n’est branché, et ça saute quand même sous la pluie.',
          npe: 'Sans rien du tout, ça tient.',
          cumul: 'Quand on est en vacances et que tout est débranché, ça ne saute jamais.',
          id_amont: 'Tout débranché, tout baissé : il ne tient toujours pas.',
          pique: 'Débranchée, elle ne pique plus, forcément.'
        },
        'J’ai essayé, ça ne change rien.'
      )
  ],
  [
    'ailleurs',
    3,
    'L’appareil marche sur une autre prise ?',
    'autre prise ailleurs essaye essayer appareil',
    st =>
      sosR(
        st,
        {
          cc_app: 'Je l’ai essayé dans le couloir : clac aussi !',
          fuite_app: 'Pareil ailleurs : c’est l’autre gros interrupteur qui saute.',
          open_N: 'Oui, sur les autres prises il marche.',
          open_L: 'Oui, sur les autres prises il marche.',
          borne: 'Oui, ailleurs aucun souci.',
          pique: 'Ailleurs… ça a fait sauter le courant tout de suite !',
          surch: 'Oui, tout marche très bien séparément.'
        },
        'Je n’ai pas essayé.'
      )
  ],
  [
    'ampoule',
    3,
    'Vous avez essayé une autre ampoule ?',
    'ampoule neuve changer change lampe essaye',
    st =>
      sosR(
        st,
        {
          lampe: 'Non, je n’en avais pas sous la main.',
          inter: 'Oui, une neuve. Ça ne change rien.',
          tlcont: 'Oui, deux. Rien.',
          tlbob: 'Oui, ça ne change rien.',
          vvnav: 'Oui, c’est pareil.'
        },
        'Ce n’est pas une histoire d’ampoule.'
      )
  ],
  [
    'forcer',
    3,
    'Avez-vous mis le contacteur sur I ?',
    'contacteur forcer marche forcee position',
    st =>
      sosR(
        st,
        {
          cehc: 'Oui, et là, l’eau chauffe !',
          cethermo: 'Oui, rien ne change.',
          ceres: 'Oui, et l’eau reste froide.',
          cefuite: 'Oui. Au bout d’un moment, ça a tout coupé.'
        },
        'Le contacteur ? Je n’y touche pas.'
      )
  ],
  [
    'sante',
    4,
    'Quelqu’un a besoin d’un appareil médical ici ?',
    'medical sante malade respiratoire bebe fragile personne',
    st =>
      sosR(st, {}, [
        'Non, merci de demander. Vous pouvez couper.',
        'Non. Prévenez-moi juste avant de couper, pour l’ordinateur.'
      ])
  ],
  [
    'photo',
    4,
    'Je peux tout regarder, même les placards ?',
    'regarder visiter entrer placard acces voir',
    () => 'Bien sûr, faites comme chez vous.'
  ],
  [
    'prix',
    4,
    'Je vous fais un devis avant de réparer ?',
    'devis prix cout payer tarif combien argent',
    () => 'Oui, je préfère. Merci d’être clair.'
  ],
  [
    'calme',
    4,
    'Ne vous inquiétez pas, on va trouver.',
    'inquiet inquietez calme trouver rassurez bonjour merci ca va',
    () =>
      pick([
        'Merci, ça me rassure.',
        'Ah, tant mieux ! Un café ?',
        'Je vous laisse faire, vous avez l’air de savoir.'
      ])
  ]
];

// ---------- la maison ----------
const SOS_IC = {
  box: '🌐',
  tv: '📺',
  console: '🎮',
  aspi: '🧹',
  lampad: '💡',
  ordi: '💻',
  radapp: '♨️',
  fer: '👕',
  charg: '🔋',
  bouil: '🫖',
  grille: '🍞',
  micro: '📟',
  cafe: '☕',
  frigo: '🧊',
  ll: '🧺',
  lv: '🍽️',
  four: '🍕',
  plaque: '🍳',
  ce: '🚿',
  conv1: '♨️',
  conv2: '♨️',
  vmc: '🌀',
  seche: '💨',
  tondeuse: '🌱',
  congel: '❄️',
  perceuse: '🛠️'
};
const SOS_P = [
  ['Séjour', '🛋️', /séjour/i],
  ['Cuisine', '🍳', /cuisine|four|plaque|vaisselle/i],
  ['Chambres', '🛏️', /chambre/i],
  ['Salle de bains', '🛁', /salle de bains|linge/i],
  ['Entrée et couloir', '🚪', /entrée|couloir/i],
  ['Local technique', '🔧', /chauffe-eau|VMC/i],
  ['Garage', '🚗', /garage|établi/i],
  ['Dehors', '🌳', /terrasse|jardin|extérieure/i]
];
const sosPiece = n => {
  if (/Prise séjour 1/.test(n)) return 0;
  const i = SOS_P.findIndex(p => p[2].test(n));
  return i < 0 ? 0 : i;
};

function sosHome(back = home) {
  carnetAtelier('depannage');
  const s = sosS(),
    [, rg] = sosRang(s.eur),
    nx = SOS_RANG.find(r => r[0] > s.eur),
    vus = FAULTS.filter(f => s.best[f.k]).length;
  if (s.aide == null) s.aide = 1;
  app.innerHTML = `<div class="wrap sos-h"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="sos-hero"><small>${rg}</small><h2>SOS Dépannage</h2><p>Un client t’attend avec une vraie panne. Parle-lui, manipule, mesure, trouve la cause.</p>
 <div class="sos-ai" role="group" aria-label="Aide">${[
   [1, 'Avec le chef', 'il te dit quoi faire, et pourquoi'],
   [0, 'Seul', 'tu peux l’appeler si tu bloques']
 ]
   .map(
     ([k, n, d]) =>
       `<button data-ai="${k}" aria-pressed="${s.aide === k}">${k ? CHEF_SVG : ic('user')}<span><b>${n}</b><small>${d}</small></span></button>`
   )
   .join('')}</div>
 <button class="btn y rn-go" id="go">${ic('phone')} Prochain client</button></header>
 ${sosRv().length ? `<button class="sos-ec" id="rv">${ic('redo')}<span><b>À retravailler</b><small>${sosRvTx()}</small></span></button>` : ''}
 <ol class="sos-5">${CHEF_ET.map((n, i) => `<li><i>${i + 1}</i><b>${n}</b><small>${['le client', 'le tableau, l’odeur', 'un circuit, un appareil', 'pour prouver', 'et réparer'][i]}</small></li>`).join('')}</ol>
 <div class="dxh-stats"><div><b>${dNum(s.eur)} €</b><small>gagnés</small></div><div><b>${s.ok}</b><small>pannes trouvées</small></div><div><b>${s.n ? fr(rd(s.som / s.n, 1)) : '–'}</b><small>avis sur 5</small></div><div><b>${vus}/${FAULTS.length}</b><small>pannes connues</small></div></div>
 ${nx ? `<p class="muted">Encore ${dNum(nx[0] - s.eur)} € pour devenir ${nx[1].toLowerCase()}.</p>` : ''}
 <h3 class="cab-h">S’entraîner sur un type de panne</h3><div class="sos-fa">${FAM_ORDER.map(f => {
   const L = FAULTS.filter(x => x.fam === f);
   return `<button data-f="${esc(f)}"><b>${esc(f)}</b><small>${L.filter(x => s.best[x.k]).length} / ${L.length} trouvées</small></button>`;
 }).join('')}</div>
 <button class="sos-ec" id="ai">${ic('eye')}<span><b>Comment ça marche ?</b><small>Le tableau, la maison, les appareils de mesure, en cinq images</small></span></button>
 <button class="sos-ec" id="ec">${ic('book')}<span><b>École du dépannage</b><small>La méthode, étape par étape, avec des exercices</small></span></button>
 <details class="fold"><summary>${ic('book')} Mon carnet de pannes</summary><ul class="sos-pl">${FAULTS.map(f => `<li class="${s.best[f.k] ? '' : 'no'}">${starsH(s.best[f.k] || 0)}<span>${s.best[f.k] ? `${esc(f.name)}<small>${esc(CHEF_SIG[f.k])}</small>` : 'panne inconnue · ' + esc(f.fam.toLowerCase())}</span></li>`).join('')}</ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const part = f => go(() => sosRun(sosNew(f), () => sosHome(back)));
  $('#go').onclick = () => part(null);
  if ($('#rv')) $('#rv').onclick = () => go(() => sosReprend(() => sosHome(back)));
  $('#ec').onclick = () => go(() => ecoleHome(() => sosHome(back)));
  $('#ai').onclick = () => sosAide();
  $$('[data-ai]').forEach(
    b =>
      (b.onclick = () => {
        s.aide = +b.dataset.ai;
        save();
        $$('[data-ai]').forEach(x => x.setAttribute('aria-pressed', x === b));
      })
  );
  $$('[data-f]').forEach(b => (b.onclick = () => part(b.dataset.f)));
}
/** Un nouveau client, en évitant les pannes vues juste avant. */
function sosNew(fam) {
  const s = sosS();
  let st;
  // de temps en temps, une panne ratée revient
  const R = sosRv().filter(k => !(s.der || []).slice(0, 2).includes(k));
  if (!fam && R.length && Math.random() < 0.4) {
    st = newSim({ k: pick(R) });
    s.der = [st.F.k, ...(s.der || [])].slice(0, 9);
    st.gr = ri(0, 97);
    return st;
  }
  for (let i = 0; i < 12; i++) {
    st = newSim({ fam });
    if (!(s.der || []).includes(st.F.k)) break;
  }
  s.der = [st.F.k, ...(s.der || [])].slice(0, fam ? 2 : 9);
  st.gr = ri(0, 97);
  return st;
}

function sosRun(st, back) {
  const H = st.H,
    F = st.F,
    t = st.t,
    s = sosS(),
    K = sosK(st), // ce qu'on sait déjà : le chef s'en sert pour guider
    guide = s.aide !== 0,
    rep = {}, // réponses reçues, par question
    sus = Object.fromEntries((st.ec || []).map(k => [k, 2])), // carnet : 1 suspect, 2 écarté
    chat = [];
  let tab = 'cli',
    th = null, // thème de questions ouvert
    piece = 0,
    essais = 0,
    conseils = 0,
    lus = 0,
    val = '',
    der = null, // dernière action [k, x, v]
    sens = '', // ce que la dernière action veut dire
    montre = null, // ce que le chef montre du doigt { o, a, q }
    aide = guide, // la carte du chef est ouverte
    dejaVu = '', // onglet et consigne du dernier dessin
    ouvert = null, // objet dont le panneau est ouvert
    outil = 'main', // ce qu'on a en main dans la caisse à outils
    MV = null, // la vue de mesure ouverte { o, L, i, res }
    MES = null; // que faire du résultat de la mesure en cours
  const loc = F.where(H, t);
  const appel = F.call(H, t); // le problème de départ, rappelé sur tous les écrans
  chat.push(['c', appel]);
  logS(st, `Le client : « ${appel} »`, 'ask');
  st.n = 0;
  lus = st.log.length;

  app.innerHTML = `<div class="sos" id="sos"><header class="sos-t"><button class="cj-ib" id="quit" aria-label="Partir">${ic('x')}</button><div><b>${esc(H.client)}</b><small id="sh"></small></div><button class="cj-ib" id="sai" aria-label="Comment ça marche">?</button><button class="sos-dg" id="sdg">J’ai trouvé</button>
 <button class="sos-pb" id="spb" aria-label="Relire le problème de départ"><i>${pnjSvg(H.client, 0)}</i><span>${boTx(`« ${appel} »`)}</span><u aria-hidden="true"></u></button></header>
 <div class="sos-de" id="sde"><section class="sos-gd" id="sgd"></section><main id="sm"></main></div>
 <div class="sos-ev" id="sev" hidden></div>
 <div class="sos-ou" id="sou" role="toolbar" aria-label="Caisse à outils"></div>
 <nav class="sos-n">${[
   ['cli', 'user', 'Client'],
   ['tab', 'tab', 'Tableau'],
   ['mai', 'house', 'Maison'],
   ['car', 'book', 'Carnet']
 ]
   .map(([k, i, n]) => `<button data-t="${k}">${ic(i)}<span>${n}</span></button>`)
   .join(
     ''
   )}</nav><div class="sos-sh" id="ssh" hidden><div id="ssi"></div></div><div class="sos-ms" id="sms" hidden></div></div>`;
  const E = id => document.getElementById(id);

  // ---------- actions : le résultat s'affiche là où l'on est ----------
  const A = simActs(st, {
    val: () => val,
    close: () => {},
    after: msgs => {
      const L = st.log.slice(0, st.log.length - lus);
      lus = st.log.length;
      sens = der ? chefNote(st, K, der[0], der[1], der[2], msgs) : '';
      montre = null;
      if (msgs.length) {
        fxSound('ko');
        fxBuzz([50, 40, 70]);
        evenement(msgs);
      } else fxSound('tick');
      dessine();
      if (MES) {
        const f = MES;
        MES = null;
        return f(L);
      }
      if (ouvert) panneau(ouvert, L);
      else if (L.length)
        evenement(
          L.filter(l => l.t !== 'trip').map(l => l.m),
          true
        );
    }
  });
  const agir = (k, x, v, f) => {
    if (v != null) val = v;
    der = [k, x, v];
    if (k === 'libre') return A.act(f);
    A[k](x);
  };
  let evT = 0;
  const evenement = (L, doux) => {
    if (!L.length) return;
    const e = E('sev');
    e.className = 'sos-ev' + (doux ? ' doux' : '');
    e.innerHTML = L.map(m => `<p>${esc(m)}</p>`).join('');
    e.hidden = false;
    clearTimeout(evT);
    evT = setTimeout(() => (e.hidden = true), doux ? 3200 : 5200);
  };

  /** Débranche d'un coup les appareils mobiles d'un circuit. */
  const surC = id => chefBr(st, id),
    toutDeb = id => ({
      n: 'Débrancher tout ce qui est dessus',
      k: 'libre',
      x: 'deb',
      f: () => {
        const L = surC(id);
        L.forEach(a => (st.apps[a.key].plug = 0));
        logS(st, `Tu débranches tout sur ${id} : ${L.map(a => a.n.toLowerCase()).join(', ')}.`, 'act');
      }
    });

  // ---------- le chef ----------
  /** La méthode, et la prochaine chose à faire (toujours visible avec le chef, sur demande sans lui). */
  const chef = () => {
    const p = chefPas(st, K),
      h = E('sgd');
    h.className = 'sos-gd' + (aide ? '' : ' ferme');
    h.innerHTML = `<ol class="sos-et">${CHEF_ET.map((n, i) => `<li class="${i < p.ph ? 'fait' : i === p.ph ? 'on' : ''}">${n}</li>`).join('')}</ol>${
      aide
        ? `<div class="sos-ch2"><i>${CHEF_SVG}</i><div>${sens && tab === 'cli' ? '' : sens && !ouvert ? `<p class="sens">${boTx(sens)}</p>` : ''}<b>${boTx(p.t)}</b>${p.go.lu && tab === 'tab' ? '' : `<p>${boTx(p.p)}</p>`}</div>${
            p.go.lu && tab === 'tab'
              ? `<div class="sos-lu">${CHEF_LU.map(([k, n]) => `<button data-lu="${k}">${n}</button>`).join('')}</div>`
              : `<button class="sos-va" id="sva">${p.fin ? 'Conclure' : 'Montre-moi'}</button>`
          }</div>`
        : `<button class="sos-ap" id="sap">${CHEF_SVG} Je bloque : je fais quoi ?</button>`
    }`;
    const va = E('sva'),
      ap = E('sap');
    if (va) va.onclick = () => vaVoir(p);
    if (ap)
      ap.onclick = () => {
        conseils++;
        aide = true;
        logS(st, `Le chef, au téléphone : « ${p.t}. ${p.p} »`, 'ask');
        lus = st.log.length;
        dessine();
      };
    h.querySelectorAll('[data-lu]').forEach(
      b =>
        (b.onclick = () => {
          const r = chefLu(st, K);
          if (b.dataset.lu !== r) {
            b.disabled = true;
            fxSound('ko');
            return evenement(['Regarde mieux la position des manettes : en rouge, c’est coupé.'], true);
          }
          K.lu = 1;
          sens = CHEF_LU_X[r];
          logS(st, `Au tableau : ${b.textContent.toLowerCase()}.`, 'obs');
          lus = st.log.length;
          fxSound('ok');
          dessine();
        })
    );
  };
  /** « Montre-moi » : ouvre le bon endroit et désigne le bon bouton, sans appuyer à sa place. */
  const vaVoir = p => {
    const g = p.go;
    E('sev').hidden = true;
    sens = '';
    if (g.fin) return trouve();
    montre = { o: g.o, a: g.a, q: g.q };
    if (g.q) {
      tab = 'cli';
      th = SOS_TH.findIndex(z => z[3].includes(g.q));
      ferme();
      return dessine();
    }
    tab = g.t;
    if (g.o && /^[apl]:/.test(g.o)) {
      const pi = SOS_P.findIndex((_, i) => points(i).some(o => o.o === g.o));
      if (pi >= 0) piece = pi;
    }
    ferme();
    dessine();
    if (g.o && !['nuit', 'sens'].includes(g.o)) objet(g.o);
    else {
      const b = document.querySelector('#sm .montre');
      if (b) b.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  };

  // ---------- écrans ----------
  const dessine = () => {
    E('sh').textContent =
      `${H.lab} · ${st.night ? '22 h 45' : '10 h'}${st.rain ? ' · il pleut' : ''}${st.consAll ? ' · tout est consigné' : ''}`;
    document.querySelectorAll('.sos-n button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
    E('spb').hidden = tab === 'cli' && chat.length === 1; // sa bulle le dit déjà
    const d = E('sde'),
      y = d.scrollTop;
    chef();
    caisse();
    ({ cli: client, tab: tableau, mai: maison, car: carnet })[tab]();
    // la page garde sa place, sauf si l'onglet ou la consigne du chef a changé
    const vu = tab + (aide ? E('sgd').textContent : '');
    d.scrollTop = vu === dejaVu ? y : 0;
    dejaVu = vu;
  };
  const recu = (cle, txt, r) => {
    chat.push(['m', txt], ['c', r]);
    if (cle) {
      K.q[cle] = 1;
      rep[cle] = r;
    }
    sens = cle ? chefEcoute(cle, r) : '';
    montre = null;
    if (cle) logS(st, `« ${r} »`, 'ask');
    lus = st.log.length;
    fxSound('pop');
    dessine();
    const p = document.querySelector('.sos-sc .pnj');
    if (p) {
      p.classList.add('parle');
      setTimeout(() => p.classList.remove('parle'), Math.min(2600, 500 + r.length * 26));
    }
  };
  const pose = cle => {
    const q = SOS_Q.find(z => z[0] === cle);
    recu(cle, q[2], q[4](st));
  };
  /** Question écrite à la main : on cherche celle qui lui ressemble le plus. */
  const libre = txt => {
    const M = nrm(txt)
        .replace(/[^a-z0-9 ]/g, ' ')
        .split(' ')
        .filter(w => w.length > 2),
      note = q => {
        const K = q[3].split(' ');
        return M.reduce(
          (a, w) =>
            a +
            (K.some(k => k === w)
              ? 2
              : K.some(
                    k =>
                      k.length > 4 &&
                      w.length > 4 &&
                      (k.startsWith(w.slice(0, 5)) || w.startsWith(k.slice(0, 5)))
                  )
                ? 1.4
                : 0),
          0
        );
      },
      L = SOS_Q.map(q => [note(q), q]).sort((a, b) => b[0] - a[0]);
    if (L[0][0] >= 1.4) {
      th = SOS_TH.findIndex(z => z[3].includes(L[0][1][0]));
      return recu(L[0][1][0], txt, L[0][1][4](st));
    }
    recu(
      null,
      txt,
      pick([
        'Je ne suis pas sûr de comprendre. Vous pouvez le dire autrement ?',
        'Demandez-moi plutôt ce que j’ai vu, senti ou entendu. Le reste, c’est votre métier !'
      ])
    );
  };
  const client = () => {
    const m = E('sm'),
      dit = chat[chat.length - 1][1],
      mien = chat.length > 1 ? chat[chat.length - 2][1] : '',
      n = Object.keys(rep).length,
      hum = K.q.calme || n > 5 ? 2 : n > 1 ? 1 : 0;
    m.className = 'cli';
    m.innerHTML = `<section class="sos-sc">${sosScene(st)}${pnjSvg(H.client, hum)}<div class="sos-bu">${mien ? `<small>${esc(mien)}</small>` : ''}<p>${esc(dit)}</p></div></section>${
      sens && aide ? `<p class="sos-se">${CHEF_SVG}<span>${boTx(sens)}</span></p>` : ''
    }<div id="sqg"></div>`;
    quGrille(E('sqg'), {
      th: SOS_TH,
      txt: q => SOS_Q.find(z => z[0] === q)[2],
      rep: q => rep[q] || '',
      dit: montre && montre.q,
      ouvert: th,
      va: i => {
        th = i;
        client();
      },
      pose,
      libre
    });
  };
  const mod = (id, on, cal, nom, lock) =>
    `<button class="sos-m${on ? '' : ' off'}${lock ? ' lock' : ''}" data-o="${id}"><small>${esc(cal)}</small><i></i><b>${esc(nom)}</b></button>`;
  const tableau = () => {
    const m = E('sm'),
      cpt = fk(st, 'reseau')
        ? 'écran éteint'
        : st.linkyCut
          ? 'PUISSANCE DÉPASSÉE'
          : `${f1(H.C.reduce((a, c) => a + circI(st, c.id) * 230, 0) / 1000)} kW · ${st.night ? 'heures creuses' : 'heures pleines'}`;
    m.className = 'tab';
    m.innerHTML = `<div class="sos-tb"><div class="sos-r1"><button class="sos-cp${fk(st, 'reseau') ? ' noir' : ''}" data-o="cpt"><small>Compteur</small><b>${esc(cpt)}</b></button>${mod('agcp', st.agcp && !st.consAll, H.agcp + ' A', 'Général', st.consAll)}<button class="sos-m cj" data-o="cj"><small>J/N</small><i data-p="${st.ceMode}"></i><b>${{ A: 'Auto', I: 'Forcé', 0: 'Arrêt' }[st.ceMode]}</b></button></div>
 ${H.ids
   .map(
     i =>
       `<div class="sos-r">${`<button class="sos-m id${st.ids[i.id] ? '' : ' off'}" data-o="id:${i.id}"><small>30 mA</small><i></i><b>${i.id}</b><em>T</em></button>`}<div>${H.C.filter(
         c => c.idr === i.id
       )
         .map(c => mod('c:' + c.id, st.brk[c.id] && !st.cons[c.id], c.cal + ' A', c.id, st.cons[c.id]))
         .join('')}</div></div>`
   )
   .join('')}</div>
 <p class="sos-lg">${H.C.map(c => `<button data-o="c:${c.id}"><b>${c.id}</b> ${esc(short(c.n))}</button>`).join('')}</p>
 <div class="sos-b2"><button data-o="ouvre">${ic('search')} Ouvrir le tableau et regarder dedans</button><button data-o="nuit">${ic('clock')} ${st.night ? 'Revenir en pleine journée' : 'Attendre les heures creuses'}</button></div>`;
    lie(m);
  };
  const points = i => {
    const L = [];
    H.C.forEach(c =>
      c.pts.forEach(p => {
        if (sosPiece(p.n) !== i) return;
        const l = lampOf(H, c.id, p.i);
        if (l)
          return L.push({
            o: 'l:' + l.key,
            e: '💡',
            n: p.n,
            on: lampLit(st, l),
            s: lampLit(st, l) ? 'allumé' : 'éteint'
          });
        const ap = Object.values(H.apps).filter(a => a.c === c.id && a.p === p.i);
        if (!ap.length) return L.push({ o: `p:${c.id}:${p.i}`, e: '🔌', n: p.n, s: 'prise libre' });
        ap.forEach(a => {
          const q = st.apps[a.key];
          L.push({
            o: 'a:' + a.key,
            e: SOS_IC[a.key] || '🔌',
            n: a.n,
            on: appHeats(st, a),
            s: !q.plug
              ? 'débranché'
              : q.moved
                ? 'branché ailleurs'
                : appHeats(st, a)
                  ? 'fonctionne'
                  : q.on
                    ? 'ne marche pas'
                    : 'arrêté'
          });
        });
      })
    );
    return L;
  };
  const maison = () => {
    const m = E('sm'),
      P = SOS_P.map((p, i) => [p, i]).filter(([, i]) => H.C.some(c => c.pts.some(q => sosPiece(q.n) === i)));
    if (!P.some(([, i]) => i === piece)) piece = P[0][1];
    m.className = 'mai';
    m.innerHTML = `<div class="sos-g">${P.map(([p, i]) => `<button data-p="${i}" aria-pressed="${i === piece}">${p[1]} ${p[0]}</button>`).join('')}</div>
 <div class="sos-ob">${points(piece)
   .map(
     o =>
       `<button data-o="${o.o}" class="${o.on ? 'on' : ''}"><i>${o.e}</i><b>${esc(o.n)}</b><small>${o.s}</small></button>`
   )
   .join('')}</div>
 <div class="sos-b2"><button data-o="sens">${ic('search')} Regarder partout, sentir, écouter</button></div>`;
    m.querySelectorAll('[data-p]').forEach(b => (b.onclick = () => ((piece = +b.dataset.p), maison())));
    lie(m);
  };
  const carnet = () => {
    const m = E('sm');
    m.className = 'car';
    const pr = chefProche(st, K),
      su = L =>
        `<div class="sos-su">${L.map(x => `<button data-s="${x.k}" class="${['', 'oui', 'non'][sus[x.k] || 0]}">${esc(x.name)}</button>`).join('')}</div>`;
    m.innerHTML = `<h3>Ce que je sais <small>${st.log.length} notes</small></h3><div class="sos-lo">${st.log.map(l => `<p class="${l.t}">${esc(l.m)}</p>`).join('')}</div>
 <h3>Mes suspects</h3><p class="muted">Touche une fois : je soupçonne. Deux fois : j’écarte.</p>${su(FAULTS.filter(x => pr.includes(x.k)))}
 <details class="fold"><summary>Les autres pannes</summary>${FAM_ORDER.map(f => {
   const L = FAULTS.filter(x => x.fam === f && !pr.includes(x.k));
   return L.length ? `<h4>${esc(f)}</h4>${su(L)}` : '';
 }).join('')}</details>`;
    m.querySelectorAll('[data-s]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.s;
          sus[k] = ((sus[k] || 0) + 1) % 3;
          b.className = ['', 'oui', 'non'][sus[k]];
        })
    );
    lie(m);
  };
  const lie = m =>
    m.querySelectorAll('[data-o]').forEach(b => {
      const o = b.dataset.o,
        libre = ['nuit', 'sens', 'ouvre'].includes(o),
        // un appareil de mesure en main : les endroits possibles s'entourent
        cib = outil !== 'main' && !libre && sosMes(st, outil, o).length;
      if (cib) b.classList.add('cib');
      else if (outil !== 'main' && !libre) b.classList.add('hcib');
      b.onclick = () => {
        if (outil === 'main' || libre) return objet(o);
        if (cib) return mesure(o, sosMes(st, outil, o));
        fxSound('ko');
        const z = SOS_OUT.find(q => q[0] === outil);
        evenement([`${z[1]} : pas ici. ${z[3]}`], true);
      };
      if (montre && montre.o === b.dataset.o) b.classList.add('montre');
    });

  // ---------- la caisse à outils ----------
  const caisse = () => {
    const h = E('sou'),
      vis = tab === 'tab' || tab === 'mai';
    h.hidden = !vis;
    if (!vis) return;
    h.innerHTML = `${outil === 'main' ? '' : `<p>${esc(SOS_OUT.find(q => q[0] === outil)[3])}</p>`}<div>${SOS_OUT.map(([k, n, c]) => `<button data-u="${k}" class="${k === outil ? 'on' : ''}" aria-pressed="${k === outil}" style="--q:${c}"><i>${k === 'main' ? ic('hand') : '<u></u>'}</i>${n}</button>`).join('')}</div>`;
    h.querySelectorAll('[data-u]').forEach(
      b =>
        (b.onclick = () => {
          outil = b.dataset.u;
          montre = null;
          fxSound('tick');
          caisse();
          (tab === 'tab' ? tableau : maison)();
        })
    );
    const on = h.querySelector('.on');
    if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  /** La vue de mesure : le gros plan, où poser les pointes, la valeur et ce qu'elle veut dire. */
  const mesure = (o, L, i) => {
    ouvert = null;
    E('ssh').hidden = true;
    E('sev').hidden = true;
    MV = { o, L, i: null, res: {} };
    voir();
    if (i != null) poser(i);
  };
  const nomO = o => {
    const [ty, a, b] = o.split(':');
    return ty === 'p'
      ? circ(H, a).pts[+b].n
      : ty === 'a'
        ? H.apps[a].n
        : ty === 'l'
          ? H.lamps.find(q => q.key === a).n
          : ty === 'c'
            ? `${a}, ${circ(H, a).n}`
            : ty === 'cj'
              ? 'Contacteur jour-nuit'
              : `Différentiel ${a}`;
  };
  const voir = (av, blo) => {
    const h = E('sms'),
      { o, L, i, val } = MV,
      m = L[i == null ? 0 : i],
      cid = m.h || (/^(p|c):/.test(o) ? o.split(':')[1] : null),
      p = aide ? chefPas(st, K) : null;
    h.hidden = false;
    h.innerHTML = `<header><button class="cj-ib" id="msx" aria-label="Fermer">${ic('x')}</button><div><b>${esc(nomO(o))}</b><small>${esc(FL_AP[m.t][1])}${cid ? (st.consAll || st.cons[cid] ? ', circuit consigné' : powered(st, circ(H, cid)) ? ', sous tension' : ', disjoncteur baissé') : ''}</small></div><p>${boTx(`« ${appel} »`)}</p></header>
 <main><div class="sos-am">${sosVueM(m, i == null ? null : val)}</div>
 ${
   blo
     ? `<div class="ms-r"><b>Hors tension d’abord</b><p>${esc(blo)}</p><button class="btn y" id="msb">Le faire, puis mesurer</button></div>`
     : i != null && val
       ? `<div class="ms-r ok"><b>${esc(val[0])} ${esc(val[1])}</b><p>${boTx(val[2])}</p>${aide && sens && sens !== val[2] ? `<p class="ms-c">${CHEF_SVG}<span>${boTx(sens)}</span></p>` : ''}</div>`
       : `<div class="ms-r"><b>Où poser ${m.p.length > 1 ? 'les pointes' : 'l’appareil'} ?</b><p>Choisis ci-dessous.</p></div>`
 }
 <div class="ms-b">${L.map((z, k) => `<button data-i="${k}" class="${k === i ? 'on' : ''}"><b>${esc(z.n)}</b>${MV.res[k] ? `<em>${esc(MV.res[k][0])} ${esc(MV.res[k][1])}</em>` : ''}</button>`).join('')}</div>
 <div class="ms-f">${p && i != null && val ? `<button class="btn y" id="mss">${p.fin ? 'Conclure' : 'Étape suivante'}</button>` : ''}<button class="btn" id="msf">Ranger l’appareil</button></div></main>`;
    const sort = () => {
      h.hidden = true;
      MV = null;
      outil = 'main';
      dessine();
    };
    E('msx').onclick = () => {
      h.hidden = true;
      MV = null;
      dessine();
    };
    E('msf').onclick = sort;
    if (E('mss'))
      E('mss').onclick = () => {
        sort();
        vaVoir(p);
      };
    if (E('msb')) E('msb').onclick = av;
    h.querySelectorAll('[data-i]').forEach(b => (b.onclick = () => poser(+b.dataset.i)));
  };
  const poser = i => {
    const m = MV.L[i];
    MV.i = i;
    MV.val = MV.res[i] || null;
    // deux valeurs de la même mesure : déjà lue
    if (MV.val) return voir();
    const faire = () => {
      MES = L => {
        const t = L.map(l => l.m).join(' ') || (st.log[0] || {}).m || '',
          v = sosLit(m, t, st);
        MV.L.forEach((z, k) => z.x === m.x && z.v === m.v && (MV.res[k] = sosLit(z, t, st)));
        MV.val = v;
        voir();
      };
      agir(m.k, m.x, m.v);
    };
    if (m.h && !(st.consAll || st.cons[m.h])) {
      const br = m.x === 'iso' ? surC(m.h) : [];
      return voir(
        () => {
          if (br.length) ((MES = () => {}), agir('libre', 'deb', null, toutDeb(m.h).f));
          MES = () => {};
          agir('doA', 'con:' + m.h);
          faire();
        },
        `Je coupe ${m.h}, je pose un cadenas et je vérifie au VAT.${br.length ? ' Je débranche aussi les appareils : les 500 V de l’essai les abîmeraient.' : ''}`
      );
    }
    if (m.x === 'iso' && surC(m.h).length)
      return voir(() => {
        MES = () => {};
        agir('libre', 'deb', null, toutDeb(m.h).f);
        faire();
      }, 'Des appareils sont encore branchés : les 500 V de l’essai les abîmeraient. Je les débranche.');
    if (m.deb) {
      MES = () => {};
      agir('doX', 'plug:' + m.deb);
      m.deb = null;
    }
    faire();
  };

  // ---------- le panneau d'un objet : tout ce qu'on peut faire avec ----------
  const objet = o => {
    if (o === 'nuit') return agir('doX', 'hc');
    if (o === 'sens') return agir('doX', 'look');
    ouvert = o;
    sens = '';
    panneau(o);
  };
  /** Mesure hors tension : si le circuit n'est pas consigné, on le propose au lieu de bloquer. */
  const hors = (cid, n, k, x, v) => ({ n, k, x, v, h: cid });
  const GI = {
    Manœuvrer: 'hand',
    Position: 'hand',
    Avancer: 'hand',
    Essayer: 'play',
    Mesurer: 'meter',
    'Mesurer sur la ligne': 'meter',
    'Mesurer hors tension': 'lock',
    Démonter: 'wrench'
  };
  const panneau = (o, res) => {
    const [ty, a, b] = o.split(':');
    let ti = '',
      sous = '',
      G = []; // groupes [titre, actions { n texte, k, x, v, h : circuit à consigner d'abord }]
    const cir = id => {
      const c = circ(H, id);
      return [
        [
          'Mesurer sur la ligne',
          [
            { n: 'Courant demandé (pince)', k: 'doM', x: 'ich', v: id },
            { n: 'Courant de fuite (pince sur L et N)', k: 'doM', x: 'ifu', v: id }
          ]
        ],
        [
          'Mesurer hors tension',
          [
            hors(id, 'Résistance entre phase et neutre', 'doM', 'rln', id),
            hors(id, 'Isolement sous 500 V', 'doM', 'iso', id),
            hors(id, 'Continuité de la terre', 'doM', 'cpe', id),
            ...(H.lamps.some(l => l.c === id && l.cmd !== 'sa')
              ? [hors(id, 'Navettes et poussoirs', 'doM', 'cnav', id)]
              : []),
            ...(H.lamps.some(l => l.c === id && l.cmd === 'tl')
              ? [hors(id, 'Bobine du télérupteur', 'doM', 'rbob', id)]
              : []),
            ...(id === 'C10' ? [hors(id, 'Résistance et thermostat du ballon', 'doM', 'rce', id)] : [])
          ]
        ],
        [
          'Démonter',
          [
            hors(id, 'Ouvrir les boîtes et suivre le câble', 'doX', 'inspb:' + id),
            ...c.pts.map(p => hors(id, 'Ouvrir : ' + p.n, 'doX', `insp:${id}:${p.i}`))
          ]
        ]
      ];
    };
    if (ty === 'agcp') {
      ti = 'Disjoncteur général';
      sous = `${H.agcp} A, 500 mA sélectif. Il commande tout le logement.`;
      G = [
        [
          'Manœuvrer',
          [
            {
              n: st.agcp && !st.linkyCut ? 'Couper tout le logement' : 'Abaisser puis relever',
              k: 'doA',
              x: 'agcp1'
            },
            { n: st.consAll ? 'Déconsigner le tableau' : 'Consigner tout le tableau', k: 'doA', x: 'consall' }
          ]
        ]
      ];
    } else if (ty === 'cpt') {
      if (!K.cpt) {
        K.cpt = 1;
        K.noir = fk(st, 'reseau');
        chef();
      }
      ti = 'Compteur';
      sous = fk(st, 'reseau')
        ? 'L’écran est entièrement éteint. Dehors, les lampadaires aussi.'
        : st.linkyCut
          ? 'L’écran indique que la puissance souscrite est dépassée.'
          : `Abonnement de ${H.kva} kVA. L’écran fonctionne.`;
      G = [];
    } else if (ty === 'cj') {
      ti = 'Contacteur jour-nuit';
      sous = 'Auto : il suit les heures creuses. I : il chauffe tout de suite. 0 : arrêt.';
      G = [
        [
          'Position',
          ['A', 'I', '0'].map(p => ({
            n: { A: 'Auto', I: 'I, marche forcée', 0: '0, arrêt' }[p],
            k: 'doA',
            x: 'cj' + p,
            on: st.ceMode === p
          }))
        ],
        [
          'Mesurer',
          [
            { n: 'Tension sur sa bobine', k: 'doM', x: 'cjb' },
            { n: 'Tension aux bornes du ballon', k: 'doM', x: 'cjs' }
          ]
        ]
      ];
    } else if (ty === 'id') {
      const i = H.ids.find(q => q.id === a);
      ti = `Interrupteur différentiel ${a}`;
      sous = `30 mA, ${i.cal} A, type ${i.ty}. ${st.ids[a] ? 'Il est levé.' : 'Il est tombé.'}`;
      G = [
        [
          'Manœuvrer',
          [
            { n: st.ids[a] ? 'L’abaisser' : 'Le relever', k: 'doA', x: 'idr:' + a },
            { n: 'Appuyer sur le bouton T', k: 'doA', x: 'idt:' + a },
            { n: 'Baisser tous les disjoncteurs de sa rangée', k: 'doA', x: 'idall:' + a }
          ]
        ],
        ['Mesurer', [{ n: 'Essai au contrôleur (30 mA)', k: 'doM', x: 'ctrl', v: a }]]
      ];
    } else if (ty === 'ouvre') {
      ti = 'Derrière le plastron';
      sous = st.consAll
        ? 'Tout est consigné, tu peux travailler dans le tableau.'
        : 'Dedans, l’arrivée reste sous tension tant que le tableau n’est pas consigné.';
      G = [
        [
          'Avancer',
          st.consAll
            ? [
                { n: 'Examiner peignes, serrages et neutres', k: 'doX', x: 'insptab' },
                { n: 'Déconsigner le tableau', k: 'doA', x: 'consall' }
              ]
            : [{ n: 'Consigner tout le tableau d’abord', k: 'doA', x: 'consall' }]
        ]
      ];
    } else if (ty === 'c') {
      ti = `${a} · ${circ(H, a).n}`;
      const c = circ(H, a);
      sous = `${c.cal} A, ${fr(c.s)} mm², sous ${c.idr}. ${st.cons[a] ? 'Consigné : cadenas et pancarte en place.' : st.brk[a] ? 'Il est levé.' : 'Il est baissé.'}`;
      G = [
        [
          'Manœuvrer',
          st.cons[a]
            ? [{ n: 'Déconsigner', k: 'doA', x: 'dec:' + a }]
            : [
                { n: st.brk[a] ? 'L’abaisser' : 'Le relever', k: 'doA', x: 'brk:' + a },
                { n: 'Consigner ce circuit', k: 'doA', x: 'con:' + a }
              ]
        ],
        ...cir(a)
      ];
      if (surC(a).length) G[0][1].push(toutDeb(a));
    } else if (ty === 'a') {
      const p = H.apps[a],
        q = st.apps[a];
      ti = p.n;
      sous = `${dNum(p.w)} W, sur ${p.c}. ${!q.plug ? 'Débranché.' : q.moved ? 'Branché sur une autre prise pour essai.' : appHeats(st, p) ? 'Il fonctionne.' : q.on ? 'Il est sur marche, mais ne fonctionne pas.' : 'Il est arrêté.'}`;
      G = [
        [
          'Essayer',
          [
            { n: q.on ? 'L’arrêter' : 'Le mettre en marche', k: 'doX', x: 'on:' + a },
            ...(p.fixed
              ? []
              : [
                  { n: q.plug ? 'Le débrancher' : 'Le rebrancher', k: 'doX', x: 'plug:' + a },
                  {
                    n: q.moved ? 'Le remettre à sa place' : 'L’essayer sur une autre prise',
                    k: 'doX',
                    x: 'mv:' + a
                  }
                ]),
            ...(a === 'four' ? [{ n: 'Régler son horloge', k: 'doX', x: 'clock' }] : [])
          ]
        ],
        [
          'Mesurer',
          [
            { n: 'Tensions à cet endroit (L-N, L-PE, N-PE)', k: 'doM', x: 'v', v: p.c + ':' + p.p },
            { n: 'Courant de la ligne (pince)', k: 'doM', x: 'ich', v: p.c },
            { n: 'Courant de fuite de la ligne', k: 'doM', x: 'ifu', v: p.c },
            ...(!p.fixed && !q.plug
              ? [{ n: 'Isolement de l’appareil débranché', k: 'doX', x: 'iso:' + a }]
              : []),
            ...(a === 'ce'
              ? [
                  { n: 'Tension aux bornes du ballon', k: 'doM', x: 'cjs' },
                  hors('C10', 'Résistance et thermostat (hors tension)', 'doM', 'rce', 'C10')
                ]
              : [])
          ]
        ],
        ['Démonter', [hors(p.c, 'Ouvrir ce point et regarder les bornes', 'doX', `insp:${p.c}:${p.p}`)]]
      ];
      if (!p.fixed && q.plug)
        G[1][1].push({ n: 'Isolement de l’appareil : débranche-le d’abord', k: 'doX', x: 'plug:' + a });
    } else if (ty === 'p') {
      const c = circ(H, a);
      ti = c.pts[+b].n;
      sous = `Prise libre, sur ${a}, ${+b ? `alimentée par « ${c.pts[+b - 1].n} »` : 'la première de la ligne'}.`;
      G = [
        ['Mesurer', [{ n: 'Tensions (L-N, L-PE, N-PE)', k: 'doM', x: 'v', v: a + ':' + b }]],
        ['Démonter', [hors(a, 'L’ouvrir et regarder les bornes', 'doX', `insp:${a}:${b}`)]]
      ];
    } else if (ty === 'l') {
      const l = H.lamps.find(q => q.key === a),
        v = st.lamps[a];
      ti = l.n;
      sous = `Sur ${l.c}, commandé par ${{ sa: 'un interrupteur simple', vv: 'un va-et-vient', tl: 'un télérupteur et trois poussoirs' }[l.cmd]}. ${lampLit(st, l) ? 'Allumé.' : 'Éteint.'}`;
      G = [
        [
          'Essayer',
          [
            ...(l.cmd === 'sa'
              ? [{ n: v ? 'Interrupteur : éteindre' : 'Interrupteur : allumer', k: 'doX', x: 'sa:' + a }]
              : l.cmd === 'vv'
                ? [0, 1].map(i => ({ n: `Basculer l’interrupteur ${'AB'[i]}`, k: 'doX', x: `vv${i}:${a}` }))
                : [0, 1, 2].map(i => ({
                    n: `Appuyer sur le poussoir ${i + 1}`,
                    k: 'doX',
                    x: `bp${i}:${a}`
                  }))),
            { n: 'Mettre une lampe neuve', k: 'doX', x: 'nl:' + a }
          ]
        ],
        [
          'Mesurer',
          [
            { n: 'Phase à l’entrée de la commande', k: 'doM', x: 'ein', v: a },
            { n: 'Phase à la sortie de la commande', k: 'doM', x: 'eout', v: a },
            ...(l.cmd === 'tl'
              ? [
                  { n: 'Bobine A1-A2 pendant un appui', k: 'doM', x: 'eA1', v: a },
                  hors(l.c, 'Résistance de la bobine', 'doM', 'rbob', l.c)
                ]
              : []),
            { n: 'Tensions au luminaire', k: 'doM', x: 'v', v: l.c + ':' + l.p },
            ...(l.cmd !== 'sa'
              ? [
                  hors(
                    l.c,
                    l.cmd === 'vv' ? 'Continuité des navettes' : 'Continuité des poussoirs',
                    'doM',
                    'cnav',
                    l.c
                  )
                ]
              : [])
          ]
        ],
        ['Démonter', [hors(l.c, 'Ouvrir le luminaire et sa commande', 'doX', `insp:${l.c}:${l.p}`)]]
      ];
    }
    const box = E('ssi'),
      act = G.flatMap(g => g[1]);
    const p = aide ? chefPas(st, K) : null,
      la = p && p.go.o === o && p.go.a; // la suite se passe sur ce même objet
    if (la) montre = { o, a: la };
    box.innerHTML = `<header><div><h3>${esc(ti)}</h3><p>${esc(sous)}</p></div><button class="cj-ib" id="sfx" aria-label="Fermer">${ic('x')}</button></header>
 ${
   res && res.length
     ? `<div class="sos-re">${[...res]
         .reverse()
         .map(l => `<p class="${l.t}">${esc(l.m)}</p>`)
         .join('')}</div>`
     : ''
 }
 ${res && aide && sens ? `<p class="sos-se">${CHEF_SVG}<span>${boTx(sens)}</span></p>` : ''}
 ${aide ? `<div class="sos-sui"><b>${boTx(p.t)}</b><p>${boTx(p.p)}</p>${la ? '' : `<button class="btn y" id="ssu">${p.fin ? 'Conclure' : 'Étape suivante'}</button>`}</div>` : ''}
 ${G.map(([g, L]) => `<h4>${ic(GI[g] || 'hand')} ${g}</h4><div class="sos-ac deux">${L.map(x => `<button data-k="${act.indexOf(x)}" data-a="${x.k}|${esc(x.x)}" class="${x.on ? 'on' : ''}${x.h && !(st.consAll || st.cons[x.h]) ? ' h' : ''}">${esc(x.n)}</button>`).join('')}</div>`).join('')}`;
    E('ssh').hidden = false;
    if (res) box.scrollTop = 0;
    if (montre && montre.o === o && montre.a) {
      const b = [...box.querySelectorAll('[data-a]')].find(z => z.dataset.a === montre.a);
      if (b) {
        b.classList.add('montre');
        if (!res || la)
          setTimeout(() => b.isConnected && b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260);
      }
    }
    E('sfx').onclick = ferme;
    if (E('ssu')) E('ssu').onclick = () => vaVoir(p);
    box.querySelectorAll('[data-k]').forEach(
      b =>
        (b.onclick = () => {
          const x = act[+b.dataset.k],
            z = (x.k === 'doM' || /^iso:/.test(x.x)) && sosOutil(st, o, x.x, x.v);
          // une mesure : on passe à la vue avec l'appareil et ses pointes
          if (z) {
            outil = z[0];
            return mesure(o, sosMes(st, z[0], o), z[1]);
          }
          if (x.h && !(st.consAll || st.cons[x.h])) return consigne(x, o);
          if (x.x === 'iso' && surC(x.h).length) return consigne(x, o, true);
          agir(x.k, x.x, x.v, x.f);
        })
    );
  };
  const consigne = (x, o, deja) => {
    const box = E('ssi');
    box.innerHTML = `<header><div><h3>${deja ? 'Attention aux appareils' : `Il faut couper ${x.h} d’abord`}</h3><p>« ${esc(x.n)} » se fait hors tension. Je sépare, je condamne, j’identifie, puis je vérifie l’absence de tension.</p></div><button class="cj-ib" id="sfx" aria-label="Fermer">${ic('x')}</button></header>${
      x.x === 'iso' && surC(x.h).length
        ? `<p class="muted">Des appareils sont encore branchés (${esc(
            surC(x.h)
              .map(a => a.n.toLowerCase())
              .join(', ')
          )}). Sous 500 volts, leur électronique souffrirait : <b>je les débranche aussi</b>.</p>`
        : ''
    }<button class="btn y" id="sc1">${deja ? 'Débrancher' : `Consigner ${x.h}`} et continuer</button><button class="btn" id="sc2">Revenir</button>`;
    E('sfx').onclick = ferme;
    E('sc2').onclick = () => panneau(o);
    E('sc1').onclick = () => {
      ouvert = null;
      const lu0 = lus;
      if (x.x === 'iso' && surC(x.h).length) agir('libre', 'deb', null, toutDeb(x.h).f);
      if (!deja) agir('doA', 'con:' + x.h);
      ouvert = o;
      lus = lu0;
      E('sev').hidden = true;
      agir(x.k, x.x, x.v);
    };
  };
  const ferme = () => {
    ouvert = null;
    E('ssh').hidden = true;
    chef();
  };
  E('ssh').onclick = e => e.target.id === 'ssh' && ferme();

  /** Relire le problème de départ, et tout ce que le client a répondu. */
  E('spb').onclick = () => {
    ouvert = null;
    const box = E('ssi'),
      L = Object.keys(rep).map(k => [SOS_Q.find(z => z[0] === k)[2], rep[k]]);
    E('ssh').hidden = false;
    box.innerHTML = `<header><div><h3>Le problème de départ</h3><p>${esc(H.client)}, ${esc(H.lab)}</p></div><button class="cj-ib" id="sfx" aria-label="Fermer">${ic('x')}</button></header>
 <blockquote class="sos-rp">${boTx(`« ${appel} »`)}</blockquote>
 ${L.length ? `<h4>Ce qu’on t’a répondu</h4><dl class="sos-rd">${L.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>` : ''}
 <button class="btn" id="scl">Poser une question au client</button>`;
    box.scrollTop = 0;
    E('sfx').onclick = ferme;
    E('scl').onclick = () => {
      tab = 'cli';
      ferme();
      dessine();
    };
  };

  // ---------- conclure : d'abord ce qui ressemble à ce que dit le client, puis tout le reste ----------
  const trouve = () => {
    ouvert = null;
    const box = E('ssi'),
      p = chefPas(st, K),
      pr = chefProche(st, K),
      ra = x => (sus[x.k] === 1 ? 0 : sus[x.k] === 2 ? 2 : 1),
      bt = x =>
        `<button data-c="${x.k}" class="${['', 'on', 'non'][sus[x.k] || 0]}"><b>${esc(x.name)}</b>${aide || essais ? `<small>${esc(CHEF_SIG[x.k])}</small>` : ''}</button>`,
      S1 = FAULTS.filter(x => pr.includes(x.k) || sus[x.k] === 1).sort((x, y) => ra(x) - ra(y));
    E('ssh').hidden = false;
    box.innerHTML = `<header><div><h3>Quelle est la cause ?</h3><p>${aide && p.fin ? esc(p.p) : aide ? 'Tu n’as pas encore tout prouvé, mais tu peux tenter.' : 'Si tu te trompes, l’enquête continue.'}</p></div><button class="cj-ib" id="sfx" aria-label="Fermer">${ic('x')}</button></header>
 <blockquote class="sos-rp">${boTx(`« ${appel} »`)}</blockquote>
 <div class="sos-cau">${S1.map(bt).join('')}</div>
 <details class="fold"><summary>Voir toutes les autres pannes</summary>${FAM_ORDER.map(f => {
   const Q = FAULTS.filter(x => x.fam === f && !S1.includes(x));
   return Q.length ? `<h4>${esc(f)}</h4><div class="sos-cau">${Q.map(bt).join('')}</div>` : '';
 }).join('')}</details><button class="btn sos-lg" id="slg">Je bloque : voir la solution</button>`;
    box.scrollTop = 0;
    E('sfx').onclick = ferme;
    E('slg').onclick = () => {
      box.innerHTML = `<header><div><h3>Voir la solution ?</h3><p>La visite s’arrête là. Cette panne reviendra dans tes missions, chez un autre client.</p></div></header><button class="btn y" id="sc1">Continuer à chercher</button><button class="btn" id="sc2">Voir la solution</button>`;
      E('sc1').onclick = trouve;
      E('sc2').onclick = () => ((st.aban = 1), repare());
    };
    box
      .querySelectorAll('[data-c]')
      .forEach(b => (b.onclick = () => ou(FAULTS.find(x => x.k === b.dataset.c))));
  };
  const ou = f => {
    const box = E('ssi'),
      C = f.cand(H),
      L = [...new Set(C.map(c => f.where(H, c)))],
      cir = L.map(l => (C.find(c => f.where(H, c) === l) || {}).c || '');
    if (L.length < 2) return juge(f, L[0] || '');
    // beaucoup d'endroits possibles : on les range par circuit
    const G = L.length > 7 ? [...new Set(cir)] : [''];
    box.innerHTML = `<header><div><h3>Et à quel endroit ?</h3><p>${esc(f.name)}</p></div><button class="cj-ib" id="sfx" aria-label="Revenir">${ic('back')}</button></header>${G.map(
      g =>
        `${g ? `<h4>${esc(chefC(H, g))}</h4>` : ''}<div class="sos-ac deux">${L.map((x, i) => (!g || cir[i] === g ? `<button data-l="${i}">${esc(x)}</button>` : '')).join('')}</div>`
    ).join('')}`;
    box.scrollTop = 0;
    E('sfx').onclick = trouve;
    box.querySelectorAll('[data-l]').forEach(b => (b.onclick = () => juge(f, L[+b.dataset.l])));
  };
  const juge = (f, l) => {
    essais++;
    const okC = f.k === F.k,
      okL = l === loc;
    if (okC && okL) return repare();
    fxSound('ko');
    if (!okC) sus[f.k] = 2;
    const box = E('ssi'),
      m = okC
        ? 'La cause est la bonne, mais pas à cet endroit. Mesure de proche en proche : où est-ce que ça change ?'
        : `On reconnaît cette panne à ceci : ${esc(CHEF_SIG[f.k])}. Compare avec tes notes.`;
    logS(st, `Fausse piste : ${f.name}${okC ? ' (mauvais endroit)' : ''}.`, 'warn');
    lus = st.log.length;
    box.innerHTML = `<header><div><h3>${okC ? 'Presque !' : 'Ce n’est pas ça'}</h3><p>${m}</p></div></header><button class="btn y" id="sc1">Continuer l’enquête</button><button class="btn" id="sc2">Que faire maintenant ?</button><button class="btn" id="sc3">Voir la solution</button>`;
    E('sc1').onclick = () => (ferme(), dessine());
    E('sc2').onclick = () => {
      if (!aide) conseils++;
      aide = true;
      ferme();
      dessine();
    };
    E('sc3').onclick = () => ((st.aban = 1), repare());
  };
  const repare = () => {
    const box = E('ssi');
    if (st.aban) return bilan(false, 0, 0);
    fxSound('ok');
    const L = shuf([
      F.fix,
      ...shuf(FAULTS.filter(f => f.k !== F.k && f.fix !== F.fix))
        .slice(0, 2)
        .map(f => f.fix),
      pick(TRAPS)
    ]);
    box.innerHTML = `<header><div><h3>Trouvé ! Et maintenant ?</h3><p>${esc(F.name)}. ${esc(loc)}. Comment tu répares ?</p></div></header><div class="sos-ac col">${L.map((x, i) => `<button data-l="${i}">${esc(x)}</button>`).join('')}</div>`;
    box.scrollTop = 0;
    box.querySelectorAll('[data-l]').forEach(
      b =>
        (b.onclick = () => {
          const x = L[+b.dataset.l];
          if (x !== F.fix && !b.classList.contains('ko')) {
            b.classList.add('ko');
            fxSound('ko');
            if (TRAPS.includes(x)) st.safety.push(`Remède dangereux envisagé : « ${x} »`);
            else st.mf = (st.mf || 0) + 1;
            return;
          }
          if (x === F.fix) questions(true);
        })
    );
  };
  /** Avant de partir : le client et le chef parlent de cette panne-là (35i). */
  const questions = ok =>
    sosDiscute({ client: H.client, L: sosQs(F.k), fini: 'Voir la facture' }, (bon, tot) =>
      bilan(ok, bon, tot)
    );
  const bilan = (ok, bon, tot) => {
    const saf = [...new Set(st.safety)],
      et = !ok
        ? 0
        : essais <= 1 && !saf.length && !conseils && !guide
          ? 3
          : essais <= 2 && saf.length < 2
            ? 2
            : 1,
      note = Math.max(
        1,
        Math.min(
          5,
          (ok ? 4.2 : 2) +
            (bon / Math.max(1, tot)) * 1 -
            (essais - 1) * 0.35 -
            saf.length * 0.7 -
            (st.mf || 0) * 0.2
        )
      ),
      base = ok ? 70 + FAULTS.findIndex(f => f.k === F.k) + 20 * et : 30,
      prime = bon * 12,
      tot2 = base + prime,
      r0 = sosRang(s.eur)[1];
    s.n++;
    if (ok) s.ok++;
    s.eur += tot2;
    s.som += note;
    // le profil de terrain retient la note, et la sécurité à part
    prNote('dep', ok ? (note - 1) / 4 : 0.15);
    prNote('secu', saf.length ? Math.max(0, 0.5 - saf.length * 0.2) : 1, 0.6);
    saf.forEach(x => prFaute('secu', { p: 'Dépannage', q: `Chez ${H.client} : ${F.name || F.k}`, x }));
    s.best[F.k] = Math.max(s.best[F.k] || 0, et);
    // une solution demandée : la panne reviendra. Trouvée : elle sort de la liste
    const rv = s.rv || (s.rv = {}),
      revue = ok && rv[F.k];
    if (ok) delete rv[F.k];
    else rv[F.k] = (rv[F.k] || 0) + 1;
    bump(ok, 15 + et * 10 + bon * 4);
    paNote(ok ? [0.6, 0.65, 0.85, 1][et] : 0.2);
    save();
    const avis = !ok
      ? 'Il n’a pas trouvé, mais il a été honnête et il a appelé un collègue.'
      : note >= 4.6
        ? 'Rapide, propre, et il m’a tout expliqué. Je le recommande !'
        : note >= 3.6
          ? 'Panne réparée, bon contact. Merci !'
          : 'Il a fini par trouver, après quelques fausses pistes.';
    if (!ok) return solution(saf);
    app.innerHTML = `<div class="wrap sos-fin"><div class="sos-fa2"><small>Facture n° ${new Date().getFullYear()}-${String(s.n).padStart(4, '0')}</small><h2>Panne réparée</h2><div class="dx-st">${starsH(et)}</div><p>${esc(F.name)}<br><b>${esc(loc)}</b></p><dl><dt>Intervention</dt><dd>${base} €</dd><dt>Bonnes explications (${bon} sur ${tot})</dt><dd>${prime} €</dd><dt>Total</dt><dd><b id="seu">${tot2} €</b></dd></dl><blockquote>${'★'.repeat(Math.round(note))}${'☆'.repeat(5 - Math.round(note))} ${esc(avis)}<cite>${esc(H.client)}</cite></blockquote></div>
 ${saf.length ? `<div class="fb ko"><b>Côté sécurité</b><ul class="chk ex">${saf.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
 <h3 class="sec">Ce qui se passait</h3><div class="note"><p style="margin:0 0 8px">${esc(F.clue)}</p><p style="margin:0"><b>La réparation :</b> ${esc(F.fix)}.</p></div>
 <h3 class="sec">Le chemin le plus court</h3><ol class="note sos-ch">${F.expert(H, t)
   .map(x => `<li>${esc(x)}</li>`)
   .join(
     ''
   )}</ol>${anRow(ANIMS.filter(a => ({ Différentiel: ['differentiel', 'fuite'], Disjoncteur: ['disjoncteur', 'troiscauses'], Prises: ['moitie', 'mesurer'], Éclairage: ['telerupteur', 'vv'], 'Chauffe-eau et cuisson': ['journuit'], 'Panne générale': ['tableau', 'chemin'] })[F.fam].includes(a.id)))}${FILM_DE[F.k] ? `<h3 class="sec">La même panne, filmée</h3>${flRow([FILM_DE[F.k]])}` : ''}
 ${revue ? '<p class="note"><b>Celle-là, tu l’avais ratée.</b> Tu viens de la trouver : elle sort de ta liste.</p>' : ''}${guide && ok ? `<p class="note sos-seul">Trouvée avec le chef : 2 étoiles au plus. La troisième se gagne sans lui.${st.jeu ? '' : '<button class="btn" id="b3">Une panne du même genre, seul</button>'}</p>` : ''}
 <div class="acts">${st.jeu ? '<button class="btn y" id="b2">Retour au travail</button>' : '<button class="btn" id="b2">Rentrer au dépôt</button><button class="btn y pa-nx" id="b1">Client suivant</button>'}</div></div>`;
    scrollTo(0, 0);
    const r1 = sosRang(s.eur)[1];
    if (ok) setTimeout(() => (fxConfetti(E('seu'), et === 3 ? 70 : 40), fxSound('win')), 250);
    if (r1 !== r0) toast(`Promotion : ${r1} !`);
    E('b2').onclick = () => go(back);
    if (E('b1')) E('b1').onclick = () => go(() => sosRun(sosNew(null), back));
    if (E('b3'))
      E('b3').onclick = () => {
        s.aide = 0;
        save();
        go(() => sosRun(sosNew(F.fam), back));
      };
  };

  /** On a demandé la solution : elle s'affiche, entière. Les questions viennent après, si on veut. */
  const solution = saf => {
    app.innerHTML = `<div class="wrap sos-fin"><header class="sos-sol"><small>Chez ${esc(H.client)}</small><h2>La solution</h2><p><b>${esc(F.name)}</b>${esc(loc)}</p></header>
 <h3 class="sec">Ce qui se passait</h3><p class="note">${esc(F.clue)}</p>
 <h3 class="sec">Comment la trouver</h3><ol class="note sos-ch">${F.expert(H, t)
   .map(x => `<li>${esc(x)}</li>`)
   .join('')}</ol>
 <h3 class="sec">Ce qui la trahit</h3><p class="note">${esc(CHEF_SIG[F.k].charAt(0).toUpperCase() + CHEF_SIG[F.k].slice(1))}.</p>
 <h3 class="sec">La réparation</h3><p class="note">${esc(F.fix)}.</p>
 ${saf.length ? `<div class="fb ko"><b>Côté sécurité</b><ul class="chk ex">${saf.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
 ${FILM_DE[F.k] && isPro() ? `<h3 class="sec">La même panne, filmée</h3>${flRow([FILM_DE[F.k]])}` : ''}
 <section class="prf-n"><small>Elle reviendra dans tes missions</small><b>À toi de la trouver</b><p>Un autre client aura cette panne, un de ces jours. Trouve-la, et elle sort de ta liste.</p><button class="btn y" id="b5">Vérifier que j’ai compris</button>${st.jeu ? '' : '<button class="btn" id="b6">La retenter tout de suite</button>'}</section>
 <div class="acts">${st.jeu ? '<button class="btn" id="b2">Retour au travail</button>' : '<button class="btn" id="b2">Rentrer au dépôt</button><button class="btn pa-nx" id="b1">Client suivant</button>'}</div></div>`;
    scrollTo(0, 0);
    E('b2').onclick = () => go(back);
    if (E('b1')) E('b1').onclick = () => go(() => sosRun(sosNew(null), back));
    if (E('b6')) E('b6').onclick = () => go(() => sosReprend(back, F.k));
    E('b5').onclick = () =>
      go(() =>
        sosDiscute(
          { client: H.client, L: sosQs(F.k), t: 'Tu as compris ?', fini: 'Revoir la solution' },
          () => {
            save();
            go(() => solution(saf));
          }
        )
      );
  };

  E('quit').onclick = () => {
    if (st.log.length < 4) return go(back);
    const box = E('ssi');
    ouvert = null;
    E('ssh').hidden = false;
    box.innerHTML = `<header><div><h3>Partir maintenant ?</h3><p>Le client gardera sa panne, et tu perdras tes notes.</p></div></header><button class="btn y" id="sc1">Rester</button><button class="btn" id="sc2">Partir</button>`;
    E('sc1').onclick = ferme;
    E('sc2').onclick = () => go(back);
  };
  E('sdg').onclick = trouve;
  E('sai').onclick = () => sosAide();
  if (!s.vuA) sosAide();
  document
    .querySelectorAll('.sos-n button')
    .forEach(b => (b.onclick = () => ((tab = b.dataset.t), (sens = ''), ferme(), dessine())));
  dessine();
}

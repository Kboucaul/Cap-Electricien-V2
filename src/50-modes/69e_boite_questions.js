/**
 * Ma boîte : les situations
 *
 * BO_SIT[famille] : imprévus de chantier. BO_SAQ : questions des salariés au téléphone. BO_BUR : questions de patron.
 * Format compact : [question, bonne réponse, mauvaise, mauvaise, explication, image (voir boArt)].
 */
const boQ = ([q, a, b, c, x, art]) => ({ q, r: [a, b, c], x, a: art });
const BO_SIT = {
  mur: [
    [
      'Tu perces, et la mèche *grince sur du métal*, à la verticale d’une prise.',
      'Arrêter, couper, sonder au détecteur',
      'Appuyer plus fort',
      'Percer dix centimètres plus haut, même axe',
      'Les gaines montent et descendent *à la verticale* des prises et des interrupteurs. C’est peut-être un câble.',
      ['cable', { t: 'perce' }]
    ],
    [
      'Le mur est porteur, en béton armé. Le client veut une longue saignée *horizontale*.',
      'Refuser : passer par la plinthe, le plafond ou une moulure',
      'La faire très profonde et la reboucher',
      'Couper les fers qui gênent',
      'On n’affaiblit pas un mur porteur. Une *goulotte* ou une plinthe électrique est propre et démontable.',
      ['cable', { t: 'bon' }]
    ],
    [
      'Ta boîte d’encastrement *tourne* dans le placo.',
      'Boîte pour cloison sèche, griffes ou vis bien serrées, trou au bon diamètre',
      'Un peu de mousse expansive',
      'La plaque de finition la cachera',
      'Une boîte qui bouge finit par arracher les fils. *Trou de 67*, boîte pour placo, vis serrées.',
      ['borne', { L: 'lache' }]
    ],
    [
      'Quatre fils de 2,5 mm² refusent d’avancer dans une gaine de 16.',
      'Changer pour une gaine de 20',
      'Tirer à deux, très fort',
      'Mettre du savon liquide',
      '4 × 11,9 = 48 mm². La gaine de 16 accepte 30 mm², *celle de 20 accepte 52*. Forcer blesse l’isolant.',
      ['cable', { t: 'bon' }]
    ],
    [
      'Le plaquiste veut fermer le mur *avant* tes essais.',
      'Mesurer l’isolement et la continuité maintenant, puis il ferme',
      'Le laisser fermer, on verra bien',
      'Lui demander de laisser un trou tous les mètres',
      'Une mesure prend cinq minutes. Rouvrir une cloison, une journée. *On mesure avant, et encore après.*',
      ['cable', { t: 'vis' }]
    ],
    [
      'Il te manque trente centimètres de fil au fond d’une gaine.',
      'Retirer et tirer une longueur entière',
      'Une épissure et du ruban, poussée dans la gaine',
      'Un domino dans la gaine',
      'Aucune connexion *dans une gaine*. Une connexion se fait dans une boîte, et la boîte reste accessible.',
      ['boite', { sorti: 1 }]
    ],
    [
      'Une dalle de sol noire se casse. L’immeuble est de 1972.',
      'Tout arrêter : elle peut contenir de l’amiante, on demande une analyse',
      'Balayer vite et continuer',
      'Passer l’aspirateur de chantier',
      'Balayer ou aspirer met *les fibres en l’air*. On s’arrête, on éloigne tout le monde, on fait analyser.',
      ['cli', { n: 'M. Pons' }]
    ]
  ],
  occ: [
    [
      'Le client doit garder *son congélateur* en marche pendant que tu coupes.',
      'Une alimentation provisoire depuis un circuit qui reste sous tension',
      'Lui dire de manger vite',
      'Laisser son circuit sous tension et travailler dessus',
      'On organise la coupure *avant* : quel circuit, combien de temps, qui est prévenu.',
      ['app', { q: 'frigo', br: 1 }]
    ],
    [
      'Un enfant s’approche de ton tableau ouvert.',
      'Fermer, baliser, et parler aux parents',
      'Lui expliquer les différentiels',
      'Continuer en faisant vite',
      'Ta zone de travail se *balise*. Un tableau ouvert ne reste jamais sans surveillance.',
      ['disj', { c: 'C20' }]
    ],
    [
      'Le client te propose *cinquante euros de la main à la main* pour une prise de plus.',
      'Refuser, et faire un petit devis complémentaire',
      'Accepter, c’est rapide',
      'Accepter la moitié',
      'Pas de facture, pas de garantie, pas d’assurance. Si cette prise prend feu, *c’est toi* qui paies.',
      ['cli', { n: 'M. Weber', h: 1 }]
    ],
    [
      'Tu as rayé le parquet avec l’escabeau. Le client n’a rien vu.',
      'Le dire tout de suite et déclarer à ton assurance si besoin',
      'Poser le tapis dessus',
      'Attendre qu’il le découvre',
      'Ta *responsabilité civile* est faite pour ça. Un client à qui on dit la vérité revient.',
      ['cli', { n: 'Mme Cordier', h: 0 }]
    ]
  ],
  gen: [
    [
      'Ton voisin de chantier te tend son *tournevis testeur* pour vérifier l’absence de tension.',
      'Non merci : un VAT, testé avant et après',
      'Parfait, c’est fait pour ça',
      'Avec deux tournevis, c’est plus sûr',
      'Le tournevis testeur ne voit ni le neutre sous tension, ni sa propre panne. *Seul un VAT* prouve une absence de tension.',
      ['prise', {}]
    ],
    [
      'Il est 17 h 30. Il reste *le serrage du tableau* à faire.',
      'Prévenir, et finir proprement ou laisser coupé',
      'Refermer, on resserrera demain',
      'Remettre le courant et serrer sous tension',
      'Une borne non serrée chauffe dès la première nuit. On finit, ou *on laisse hors tension et étiqueté*.',
      ['disj', { c: 'C32', brule: 1 }]
    ],
    [
      'Un intérimaire remet ton disjoncteur « parce que sa perceuse ne marchait plus ».',
      'Arrêt immédiat, cadenas, et explication à toute l’équipe',
      'Lui crier dessus et reprendre',
      'Travailler avec des gants, au cas où',
      'C’est exactement pour cela que *le cadenas* existe. Une étiquette seule ne retient personne.',
      ['disj', { c: 'C20' }]
    ],
    [
      'Deux fils de même couleur sortent d’une boîte, sans repère.',
      'Les identifier à l’ohmmètre, hors tension, puis les repérer',
      'Essayer les deux, on verra lequel marche',
      'Les relier ensemble',
      'On sonne un fil *d’un bout à l’autre*, hors tension. Et on le marque : le prochain, c’est peut-être toi.',
      [
        'mes',
        {
          g: 'borne',
          a: {},
          me: { t: 'C', a: 'L', v: '0,2', n: 'Même fil, d’un bout à l’autre', at: 'presque 0 Ω', ok: true }
        }
      ]
    ],
    [
      'Il te manque *un seul* socle de prise. Le grossiste ferme dans dix minutes.',
      'Isoler et protéger l’attente, prévenir le client, revenir',
      'Laisser les fils dénudés dans la boîte',
      'Récupérer une vieille prise fissurée',
      'Des conducteurs en attente se terminent *sur des connecteurs*, dans une boîte fermée. Jamais nus.',
      ['borne', { T: 'absent' }]
    ],
    [
      'Tu reçois un *léger picotement* en touchant une carcasse.',
      'Reculer, couper, chercher : la terre ou l’isolement est en cause',
      'Mettre des gants et continuer',
      'C’est de l’électricité statique',
      'Un picotement n’est jamais normal. *On coupe d’abord*, on mesure ensuite la terre et l’isolement.',
      [
        'mes',
        {
          g: 'app',
          a: { q: 'll', br: 1 },
          me: { t: 'V', a: 'c', b: 'T', v: '112', n: 'Carcasse vers la terre', at: '0 V', ok: false }
        }
      ]
    ],
    [
      'Ta batterie de visseuse est vide. Tu grimpes sur une chaise pour atteindre la boîte.',
      'Prendre un escabeau ou une plateforme',
      'Une chaise solide suffit',
      'Se hisser sur le radiateur',
      'Une chute de *moins de deux mètres* suffit à te briser une hanche ou le crâne. La plateforme est dans le camion, sers-t’en.',
      ['cli', { n: 'Mme Morel' }]
    ],
    [
      'Le client filme ton travail et te demande *pourquoi tu ne prends pas du fil plus fin*, moins cher.',
      'Expliquer : la section dépend du courant et de la protection',
      'Lui dire de regarder ailleurs',
      'Accepter de baisser la section',
      '1,5 mm² : 16 A. 2,5 mm² : 20 A. 6 mm² : 32 A. Trop fin, le fil *devient une résistance chauffante* dans le mur.',
      ['cable', { t: 'chaud' }]
    ]
  ],
  tab: [
    [
      'Tu ouvres le tableau : un disjoncteur de 32 A protège *deux fils de 2,5 mm²*.',
      'Le remplacer par un 20 A et le noter au client',
      'Le laisser, ça marche depuis dix ans',
      'Mettre un 40 A, il ne sautera plus',
      'Le disjoncteur protège *le câble*. 2,5 mm² : 20 A au plus.',
      ['disj', { c: 'C32', s: '2,5 mm²', brule: 1 }]
    ],
    [
      'Deux conducteurs sous la même vis de disjoncteur, dont un *bouge*.',
      'Refaire : un peigne ou un répartiteur',
      'Serrer plus fort',
      'Ajouter un troisième fil pour caler',
      'Une borne accepte ce que dit son fabricant. Pour répartir, on utilise *le peigne* ou un bornier.',
      ['disj', { c: 'C20', brule: 1 }]
    ],
    [
      'Plus une seule place libre. Le client propose de « brancher le nouveau circuit sur l’ancien disjoncteur ».',
      'Refuser : ajouter un coffret ou une rangée',
      'Accepter pour cette fois',
      'Mettre les deux circuits sur un 32 A',
      'Chaque circuit a *sa* protection. Un petit coffret à côté règle le problème, et laisse 20 % de réserve.',
      ['disj', { c: 'C16' }]
    ],
    [
      'Sur le peigne, il reste une *dent en cuivre à nu* au bout de la rangée.',
      'Poser un embout isolant',
      'La plier vers l’intérieur',
      'Personne n’y touchera',
      'Une dent nue est sous tension, *à portée de doigt*. Un embout coûte quelques centimes.',
      ['barre', {}]
    ],
    [
      'Aucune étiquette sur ce tableau. Comment repérer le circuit de la cuisine ?',
      'Couper un par un en vérifiant ce qui s’éteint, puis étiqueter',
      'Au hasard, il y a une chance sur dix',
      'Suivre la couleur des disjoncteurs',
      'Et l’étiquette ne suffit pas : c’est *le VAT, au point de travail*, qui a le dernier mot.',
      ['disj', { c: 'C20' }]
    ],
    [
      'Le bouton test du différentiel existant *ne fait rien*.',
      'Le signaler et le remplacer avant toute remise en service',
      'Il doit être bloqué par la poussière',
      'Poser le tien derrière, en série, sans rien dire',
      'Un différentiel qui ne coupe plus ne protège *personne*. C’est le défaut le plus grave de tous, et il est silencieux.',
      [
        'mes',
        {
          g: 'prise',
          a: {},
          me: { t: 'D', a: 'L', v: '> 300', n: 'Fuite de 30 mA', at: '300 ms au plus', ok: false }
        }
      ]
    ],
    [
      'Le client veut un disjoncteur différentiel de *500 mA* à la place du 30 « qui saute trop ».',
      'Refuser et chercher la fuite',
      'Accepter, il paie',
      'Monter les deux en parallèle',
      '30 mA protège *les personnes*. 500 mA protège les biens. S’il saute, c’est qu’il y a une fuite : on la cherche.',
      [
        'jauge',
        {
          min: 0,
          max: 60,
          v: 24,
          t: 'Fuite mesurée',
          n: '24 mA',
          li: [
            [15, 'peut couper'],
            [30, 'doit couper']
          ]
        }
      ]
    ]
  ],
  cui: [
    [
      'Le cuisiniste a déplacé l’évier de 40 cm. Ta prise se retrouve *au-dessus*.',
      'La déplacer',
      'Mettre un cache étanche',
      'La laisser, on fera attention',
      '*Jamais de prise au-dessus d’un évier ou d’une plaque.* Un clapet n’y change rien.',
      ['prise', {}]
    ],
    [
      'La plaque indique 7 400 W. Le client veut la brancher « sur la prise du four ».',
      'Refuser : circuit dédié, 32 A, 6 mm²',
      'Accepter avec une fiche renforcée',
      'Accepter sur une multiprise de chantier',
      '7 400 ÷ 230 = *32 A*. La prise du four en accepte 16.',
      [
        'plaque',
        {
          t: 'TABLE INDUCTION',
          l: [
            ['Tension', '230 V ~'],
            ['Puissance', '7 400 W', 1]
          ]
        }
      ]
    ],
    [
      'Le meuble du four cache ta connexion de plaque, sans trappe.',
      'Prévoir un accès : une connexion reste accessible',
      'Personne n’ira jamais voir',
      'Noyer la connexion dans du silicone',
      'Une connexion de 32 A se *contrôle et se resserre*. Il faut pouvoir l’atteindre en tirant un tiroir.',
      [
        'bornier',
        {
          t: 'Sortie de câble 32 A',
          f: [
            ['L', 'L', 'brule'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        }
      ]
    ]
  ],
  sdb: [
    [
      'Le client veut son *lave-linge à 30 cm de la douche*.',
      'Vérifier le volume : classe I interdite en volume 2 ; le déplacer',
      'Oui, avec une prise étanche',
      'Oui, s’il est surélevé',
      'À moins de *60 cm*, c’est le volume 2. Un lave-linge est de classe I : il va *hors volume*.',
      ['app', { q: 'll', br: 1 }]
    ],
    [
      'Tuyaux en plastique PER, robinetterie en métal. Faut-il relier le robinet à la terre ?',
      'Non : un robinet isolé au bout d’un tube plastique n’est pas à relier',
      'Oui, tout ce qui brille',
      'Oui, avec du 10 mm²',
      'On relie les *éléments conducteurs* : canalisations métalliques, huisserie, radiateur. Un tuyau en PER ne conduit pas.',
      ['barre', {}]
    ],
    [
      'La boîte de connexion du spot est *au-dessus de la baignoire*.',
      'La déplacer hors des volumes',
      'La fermer avec du ruban',
      'La peindre en blanc',
      'Dans les volumes, *pas de boîte de connexion*, sauf celle de l’appareil installé là.',
      ['boite', { eau: 1 }]
    ]
  ],
  lum: [
    [
      'Le lustre pèse *onze kilos*. Le crochet DCL est prévu pour 25.',
      'Vérifier que la boîte est fixée au support, puis suspendre au crochet',
      'Le pendre aux fils',
      'Le visser dans le placo',
      'Le DCL porte jusqu’à *25 kg* si la boîte est bien fixée à la structure. Les fils, eux, ne portent rien.',
      ['dcl', {}]
    ],
    [
      'Spots encastrés sous de la laine de verre.',
      'Spots prévus pour être recouverts, ou capot de protection',
      'Écraser la laine dessus',
      'Des ampoules plus fortes',
      'Un spot couvert ne refroidit plus : *départ de feu*. On choisit un modèle prévu pour, ou on pose un capot.',
      ['driver', { hs: 1 }]
    ],
    [
      'Une lampe s’allume, mais la phase est toujours là *lampe éteinte*.',
      'L’interrupteur coupe le neutre : corriger',
      'C’est normal en alternatif',
      'Changer l’ampoule',
      'On ne coupe *jamais le neutre seul*. Entre la phase de la douille et la terre, lampe éteinte, il faut presque 0.',
      ['inter', { bleu: 1 }]
    ]
  ],
  ext: [
    [
      'Tu dois alimenter un abri au fond du jardin, à 25 mètres.',
      'Câble enterré sous fourreau rouge, à 50 cm, avec grillage avertisseur',
      'Une rallonge, posée sur la clôture',
      'Une gaine d’intérieur, à 10 cm',
      'Enterré à *50 cm*, 85 sous un passage de voiture, *grillage rouge* au-dessus : celui qui creusera sera prévenu.',
      ['terre', {}]
    ],
    [
      'Il commence à pleuvoir sur ta boîte ouverte.',
      'Couper, protéger, reprendre au sec et remesurer l’isolement',
      'Finir vite, c’est du 230',
      'Mettre un sac poubelle et remettre le courant',
      'L’eau reste dans les connexions. *On sèche, on mesure*, et seulement après on remet sous tension.',
      ['boite', { eau: 1 }]
    ]
  ],
  res: [
    [
      'Il te reste vingt centimètres de câble en trop dans le coffret.',
      'Une boucle souple, bien rangée',
      'Le plier en accordéon serré',
      'Le couper au ras',
      'Un câble réseau n’aime pas les *plis serrés*. Et une petite réserve te sauvera le jour où une prise sera à refaire.',
      ['rj', {}]
    ],
    [
      'Une prise en T568A, l’autre en T568B.',
      'Refaire l’une des deux : le même code aux deux bouts',
      'Aucune importance',
      'Croiser les fils au milieu',
      'On choisit *un code et on le garde* dans toute la maison. Le plus courant en France : T568B.',
      ['rj', { faux: 1 }]
    ]
  ],
  ve: [
    [
      'La terre mesure *180 Ω*. La cliente veut charger ce soir.',
      'Refuser : reprendre la terre d’abord',
      'Brancher la terre sur le neutre',
      'Noter 90 Ω',
      'La borne vérifie la terre à chaque charge. Et sans bonne terre, *la carcasse de la voiture* peut devenir dangereuse.',
      [
        'mes',
        {
          g: 'terre',
          a: { ouv: 1 },
          me: { t: 'T', a: 'a', v: '180', n: 'Prise de terre', at: '100 Ω au plus', ok: false }
        }
      ]
    ],
    [
      'Le client a acheté sa borne en ligne, *22 kW triphasés*. Il est en monophasé 9 kVA.',
      'Lui expliquer : elle ne donnera que 7,4 kW, et avec délestage',
      'La poser et la régler au maximum',
      'Changer le compteur toi-même',
      'Sur une phase de 32 A : *7,4 kW*. Le reste demanderait du triphasé et un autre contrat.',
      ['borneve', { t: '22 kW' }]
    ]
  ],
  pv: [
    [
      'Midi, plein soleil. Un connecteur est à moitié enclenché.',
      'Couper l’alternatif, le sectionneur continu, puis intervenir',
      'Tirer dessus d’un coup sec',
      'L’enfoncer avec un marteau',
      'Ouvrir en charge crée *un arc continu* qui ne s’éteint pas. On annule le courant d’abord.',
      ['mc4', { brule: 1 }]
    ],
    [
      'Ton collègue monte sur le toit « deux minutes », sans harnais.',
      'Il redescend. Tout de suite.',
      'Deux minutes, ça va',
      'Le tenir par la ceinture',
      'Un toit, c’est une protection *collective*, ou un harnais ancré. Il n’existe pas de petite chute de six mètres.',
      ['cli', { n: 'M. Hamon' }]
    ],
    [
      'Le plus de la chaîne est relié à la borne moins de l’onduleur.',
      'Mesurer la polarité avant de brancher, et corriger',
      'Il se débrouillera tout seul',
      'Inverser aussi le côté alternatif',
      'Une inversion peut *détruire l’onduleur*. Voltmètre en continu : la valeur doit être positive.',
      [
        'mes',
        {
          g: 'mc4',
          a: {},
          me: {
            t: 'DC',
            a: 'p',
            b: 'n',
            v: '-364',
            n: 'Plus et moins de la chaîne',
            at: '+ 365 V',
            ok: false
          }
        }
      ]
    ]
  ],
  mot: [
    [
      'Le moteur *ronfle* et ne démarre pas.',
      'Couper tout de suite : il manque sans doute une phase',
      'Insister, il va se lancer',
      'Le pousser à la main',
      'Sur deux phases, il ne démarre pas et *brûle en quelques minutes*. On coupe, puis on mesure les trois phases.',
      ['moteur', { c: 'Y' }]
    ],
    [
      'Il tourne *à l’envers*.',
      'Échanger deux phases',
      'Échanger les trois phases',
      'Passer en triangle',
      'Deux phases échangées inversent le champ tournant. Trois décalées *ne changent rien*.',
      ['moteur', { c: 'Y' }]
    ],
    [
      'Le contremaître veut *ponter l’arrêt d’urgence* « juste pour finir la commande ».',
      'Refuser, et l’écrire',
      'Accepter jusqu’à midi',
      'Accepter si quelqu’un surveille',
      'Un arrêt d’urgence ponté, c’est une machine qui ne s’arrête plus. *Ta responsabilité est pénale.*',
      ['contact', { sale: 1 }]
    ]
  ],
  pro: [
    [
      'Le vérificateur demande *le schéma et les notes de calcul*.',
      'Les lui remettre avec le rapport de contrôles',
      'Dire que tout est dans ta tête',
      'Lui montrer des photos',
      'Dans un local de travail ou recevant du public, le *dossier* fait partie de l’ouvrage.',
      [
        'plaque',
        {
          t: 'DOSSIER',
          l: [
            ['Schémas', 'oui', 1],
            ['Contrôles', 'oui', 1],
            ['Notices', 'oui', 1]
          ]
        }
      ]
    ],
    [
      'Un BAES clignote rouge dans le couloir.',
      'Contrôler sa batterie, la remplacer si besoin, le noter au registre',
      'Le débrancher',
      'Il clignote pour prévenir qu’il marche',
      'Le voyant signale un *défaut de batterie*. En cas de coupure, il ne s’allumerait pas.',
      ['led', { k: 0.2 }]
    ]
  ],
  anc: [
    [
      'Dans le mur, des conducteurs *sous tissu* qui s’effritent.',
      'Les remplacer, sans discuter',
      'Les entourer de ruban',
      'Les protéger par un 10 A',
      'L’isolant est mort. Aucun disjoncteur ne protège d’un fil *nu dans une cloison*.',
      ['cable', { t: 'chaud' }]
    ],
    [
      'Des prises *sans terre* dans tout le séjour.',
      'Tirer un conducteur de terre jusqu’au tableau',
      'Relier la terre au neutre dans chaque prise',
      'Poser des prises neuves à trois broches sans terre',
      'Une prise à broche de terre *non reliée* est un mensonge dangereux. Terre et neutre reliés mettraient les carcasses sous tension.',
      ['borne', { T: 'absent' }]
    ],
    [
      'Derrière l’ancien tableau, un fil *en aluminium*.',
      'Connexions prévues pour l’aluminium, ou remplacement',
      'Le visser avec du cuivre',
      'Le torsader avec le neuf',
      'Cuivre et aluminium en contact direct *se corrodent et chauffent*. Il existe des raccords adaptés.',
      ['borne', { L: 'brule' }]
    ]
  ]
};
// ---------- les salariés au téléphone ----------
const BO_SAQ = [
  [
    '« Patron, le différentiel saute dès que je le remonte, *tous les disjoncteurs baissés*. »',
    'Le défaut est dans le différentiel ou juste en aval, sur le peigne : coupe et contrôle',
    'Remonte les disjoncteurs, il tiendra',
    'Remplace la machine à laver',
    'Plus aucun circuit derrière lui : ce qui reste, c’est *lui et son peigne*.',
    ['disj', { c: 'ID' }]
  ],
  [
    '« J’ai 230 entre phase et terre, *0 entre phase et neutre*. »',
    'Le neutre est coupé en amont : regarde la prise précédente',
    'La phase est coupée',
    'C’est la terre qui manque',
    'Phase présente, retour absent : *neutre coupé*. Et attention, le bleu peut être sous tension à travers un appareil.',
    [
      'mes',
      {
        g: 'borne',
        a: {},
        me: { t: 'V', a: 'L', b: 'N', v: '0', n: 'Phase et neutre', at: '230 V', ok: false }
      }
    ]
  ],
  [
    '« Je mets quoi pour un chauffe-eau de 3 000 watts ? »',
    '2,5 mm² et 20 A',
    '1,5 mm² et 16 A',
    '6 mm² et 32 A',
    '3 000 ÷ 230 = 13 A. Le circuit du chauffe-eau : *2,5 mm², 20 A*.',
    ['ceau', {}]
  ],
  [
    '« La cliente veut l’interrupteur à *1 mètre 50*, pour les enfants. »',
    'Non : 1,30 m au plus',
    'Oui, c’est elle qui paie',
    'Oui, avec un voyant',
    'Les commandes se placent entre *0,90 et 1,30 m* : une personne en fauteuil doit les atteindre.',
    ['inter', {}]
  ],
  [
    '« Le mégohmmètre m’affiche *0,2*. C’est bon ? »',
    'Non : il faut au moins 0,5 MΩ. Coupe le circuit en deux et cherche',
    'Oui, c’est presque pareil',
    'Oui, si ça ne saute pas',
    'En 230 V, essai sous 500 V : *0,5 MΩ au minimum*. Un circuit neuf donne des centaines.',
    [
      'mes',
      {
        g: 'cable',
        a: { t: 'bon' },
        me: {
          t: 'M',
          a: 'L',
          b: 'T',
          v: '0,2',
          n: 'Conducteurs vers la terre',
          at: 'plus de 0,5 MΩ',
          ok: false
        }
      }
    ]
  ],
  [
    '« J’ai fini la VMC. Je la mets sur l’interrupteur des toilettes ? »',
    'Non : elle tourne en permanence, sur son circuit de 2 A',
    'Oui, c’est plus économique',
    'Oui, avec une minuterie',
    'Une VMC ne s’arrête pas. *Circuit dédié, 2 A.*',
    ['disj', { c: 'C2', s: '1,5 mm²' }]
  ],
  [
    '« Le client a une prise *à 40 cm de sa douche*. Je la laisse ? »',
    'Non : volume 2, on la supprime ou on la déplace',
    'Oui, elle a un clapet',
    'Oui, il y a un 30 mA',
    'Moins de *60 cm* : volume 2. Aucune prise de courant.',
    ['prise', {}]
  ],
  [
    '« Il me manque un disjoncteur 20 A. J’ai un 25 dans le camion. »',
    'Non : 2,5 mm², c’est 20 A au plus. Passe chez le grossiste',
    'Mets-le, ce n’est que 5 ampères',
    'Mets-le et préviens le client',
    'Le calibre protège *le fil*. On ne monte jamais au-dessus.',
    ['disj', { c: 'C25', s: '2,5 mm²' }]
  ],
  [
    '« La barrette de terre est ouverte. Je mesure *410 ohms*. »',
    'Trop : ajoute un piquet relié au premier, et remesure',
    'Referme et n’en parle pas',
    'Relie-la à la conduite de gaz',
    '*100 Ω au plus* avec un disjoncteur de branchement de 500 mA. Et la conduite de gaz, jamais.',
    [
      'mes',
      {
        g: 'terre',
        a: { ouv: 1 },
        me: { t: 'T', a: 'a', v: '410', n: 'Prise de terre', at: '100 Ω au plus', ok: false }
      }
    ]
  ],
  [
    '« Le télérupteur *bourdonne* et il est brûlant. »',
    'Un poussoir est resté fermé : débranche-les un par un',
    'C’est normal en hiver',
    'Mets un télérupteur plus gros',
    'Sa bobine n’est faite que pour *des impulsions*. Un poussoir collé la laisse alimentée.',
    [
      'bornier',
      {
        t: 'Télérupteur',
        f: [
          ['1', 'L'],
          ['2', '#f57c00'],
          ['A1', '#f57c00'],
          ['A2', 'N']
        ]
      }
    ]
  ],
  [
    '« Le client a des LED qui *brillent encore, interrupteur ouvert*. »',
    'Voyant d’interrupteur ou fils longs : retire le voyant ou pose un module',
    'Change le disjoncteur',
    'Il a trop de tension chez lui',
    'Une LED s’éclaire avec presque rien. *Un filet de courant* passe par le voyant.',
    ['inter', { voy: 1 }]
  ],
  [
    '« Je suis devant un moteur marqué *400/690*. Réseau 400. Étoile ou triangle ? »',
    'Triangle',
    'Étoile',
    'Les deux marchent',
    'La plus petite tension, 400, est celle d’un enroulement. Sur un réseau 400 : *triangle*.',
    ['moteur', { c: 'D' }]
  ],
  [
    '« La pince autour du câble affiche *zéro*, et pourtant ça chauffe. »',
    'Tu serres phase et neutre ensemble : prends un seul fil',
    'La pince est morte',
    'Le radiateur ne consomme rien',
    'Aller et retour *s’annulent* dans la pince. Un seul conducteur à la fois.',
    ['app', { q: 'rad', br: 1, on: 1 }]
  ],
  [
    '« Le voisin vient de *remettre le disjoncteur* que j’avais coupé ! »',
    'Tu t’arrêtes, tu coupes, tu cadenasses, et tu refais le VAT',
    'Travaille vite',
    'Mets tes gants et continue',
    'On ne reprend qu’après *une nouvelle vérification* d’absence de tension.',
    ['disj', { c: 'C20' }]
  ],
  [
    '« J’ai *touché un fil*, j’ai pris une bonne secousse. Ça va. »',
    'Tu t’assois, tu arrêtes, et on va aux urgences',
    'Bois un café et reprends',
    'Finis la prise et rentre',
    'Le cœur peut se dérégler *plusieurs heures après*. Tout choc électrique se montre à un médecin, et se déclare.',
    ['cli', { n: 'M. Hamon', h: 0 }]
  ],
  [
    '« Sept prises réseau, et le client voudrait les relier *l’une après l’autre*. »',
    'Non : en étoile, un câble par prise',
    'Oui, ça économise du câble',
    'Oui, avec un câble plus gros',
    'Le réseau se câble *en étoile* depuis le coffret.',
    ['rj', {}]
  ],
  [
    '« Le plaquiste a mis une vis *dans ma gaine*. Il dit que ce n’est rien. »',
    'Isolement tout de suite, et on remplace le tronçon si besoin',
    'S’il le dit…',
    'On verra à la livraison',
    'Une vis dans un câble, c’est un défaut *garanti*, demain ou dans six mois. On mesure, on prouve, on répare.',
    ['cable', { t: 'vis' }]
  ],
  [
    '« Je pose un différentiel pour une plaque et un lave-linge. Quel type ? »',
    'Type A',
    'Type AC',
    'Type S 300 mA',
    'Plaque et lave-linge : *type A*, 30 mA.',
    ['prise', {}]
  ],
  [
    '« Le radiateur neuf n’a *pas de borne de terre*. J’ai un vert-jaune dans la boîte. »',
    'Il est de classe II : isole le vert-jaune au fond de la boîte',
    'Coupe-le au ras du mur',
    'Relie-le au fil pilote',
    'Double isolation, *double carré* sur la plaque : pas de terre à raccorder. On garde le fil, isolé, pour plus tard.',
    [
      'bornier',
      {
        t: 'Sortie de câble',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['FP', '#22262e']
        ]
      }
    ]
  ],
  [
    '« Ça disjoncte *trois secondes* après l’allumage de tout. »',
    'Surcharge : additionne les courants à la pince',
    'Court-circuit : cherche le fil fondu',
    'Fuite à la terre : mégohmmètre',
    'Un court-circuit coupe *immédiatement*. Un délai, c’est la partie thermique : trop de courant.',
    ['jauge', { min: 0, max: 32, v: 27, t: 'Courant du circuit', n: '27 A', li: [[20, 'calibre']] }]
  ],
  [
    '« Je peux mettre *dix points lumineux* sur ce circuit ? »',
    'Non : huit au plus, fais un deuxième circuit',
    'Oui, ce sont des LED',
    'Oui, en 2,5 mm²',
    '*Huit points lumineux* par circuit, quelle que soit la puissance des ampoules.',
    ['led', { k: 0.9 }]
  ],
  [
    '« Le client veut que je travaille *sans couper*, il est en visio. »',
    'Non : on attend la fin de sa visio, ou on revient',
    'Oui, avec des gants',
    'Oui, si tu fais vite',
    'On travaille *hors tension*. Sous tension, c’est une exception, avec une habilitation et une raison sérieuse. La visio n’en est pas une.',
    ['disj', { c: 'C20' }]
  ],
  [
    '« Au bout de la rallonge du chantier, ma perceuse *manque de force*. »',
    'Chute de tension : rallonge trop longue et trop fine',
    'La perceuse est usée',
    'Le disjoncteur est trop petit',
    'Long et fin : *la tension tombe*. On prend du 2,5 mm² et on déroule entièrement le touret.',
    ['jauge', { min: 180, max: 240, v: 204, t: 'Tension au bout', n: '204 V', li: [[230, 'au départ']] }]
  ],
  [
    '« J’ai déroulé *deux mètres* du touret, le reste est enroulé et brûlant. »',
    'Déroule tout : enroulé, il ne peut pas refroidir',
    'Mets-le au frais',
    'Passe sur une prise 32 A',
    'Un câble enroulé *chauffe sur lui-même*. Sur le touret sont écrites deux puissances : enroulé, et déroulé.',
    ['cable', { t: 'chaud' }]
  ],
  [
    '« Le fil bleu de ce vieux va-et-vient est *sous tension*. »',
    'Ici il sert de navette : repère-le, et ne te fie jamais à la couleur seule',
    'Impossible, le bleu c’est le neutre',
    'Relie-le à la terre',
    'Dans l’ancien, tout est possible. *La couleur renseigne, le VAT prouve.*',
    ['inter', { bleu: 1 }]
  ],
  [
    '« Je pose les prises de la chambre du petit : modèle spécial ? »',
    'Non : toutes les prises neuves ont des obturateurs',
    'Oui, des caches en plastique',
    'Oui, à deux mètres du sol',
    'Les prises 16 A ont des *éclipses de protection* obligatoires, partout dans le logement.',
    ['prise', {}]
  ],
  [
    '« Le client a *coupé la broche de terre* de sa fiche pour qu’elle rentre. »',
    'Fiche à remplacer, et prise à mettre aux normes',
    'Astucieux',
    'Colle-la',
    'Sans terre, la carcasse peut rester *sous tension* sans que rien ne coupe.',
    ['app', { q: 'multi' }]
  ],
  [
    '« La borne de recharge dit *défaut de terre*. Je la contourne ? »',
    'Jamais : mesure la continuité jusqu’au tableau, et la prise de terre',
    'Oui, en mode forcé',
    'Relie neutre et terre dans la borne',
    'La borne a *presque toujours raison*. On cherche le vert-jaune qui manque.',
    ['borneve', { t: 'défaut terre' }]
  ],
  [
    '« Je dois *serrer jusqu’où* dans le tableau ? »',
    'Au couple indiqué par le fabricant, au tournevis dynamométrique',
    'Jusqu’à ce que ça craque',
    'Doucement, pour ne rien abîmer',
    'Trop peu : ça chauffe. Trop : la vis ou le brin *casse*. La valeur est écrite sur l’appareil.',
    ['disj', { c: 'C32', s: '6 mm²' }]
  ],
  [
    '« Le chauffe-eau est *vide*. Je peux tester la résistance sous tension ? »',
    'Non : on remplit d’abord, jusqu’à ce que l’eau coule sans air',
    'Oui, deux secondes',
    'Oui, sur I',
    'Une résistance à sec *grille en quelques secondes*.',
    ['ceau', {}]
  ],
  [
    '« J’ai *deux circuits dans la même boîte*. Je coupe les deux ? »',
    'Oui : tout ce qui est dans la boîte doit être hors tension',
    'Non, seulement le mien',
    'Non, je mets du ruban sur l’autre',
    'On coupe, on vérifie, et on repère *chaque conducteur présent*, pas seulement les siens.',
    ['boite', {}]
  ],
  [
    '« Le client demande une prise *au milieu de la terrasse*, dans une boîte de sol. »',
    'Matériel prévu pour l’extérieur et l’eau stagnante, ou une borne de jardin',
    'Une boîte de sol d’intérieur',
    'Une rallonge sous les lames',
    'Au sol, l’eau *stagne*. IP67, ou une borne qui dépasse.',
    ['boite', { eau: 1 }]
  ],
  [
    '« Je remplace un disjoncteur : *courbe C, B ou D* ? »',
    'C en général ; B pour de longs câbles ; D pour de gros appels de courant',
    'La plus chère',
    'D partout, il saute moins',
    'La courbe règle le seuil *magnétique*. En logement : C. D laisserait passer trop de courant avant de couper.',
    ['disj', { c: 'C16' }]
  ],
  [
    '« Le voisin du dessous a *de l’eau dans sa lampe*. Il insiste pour que je monte sur l’escabeau. »',
    'Coupe d’abord le circuit au tableau, puis VAT, puis on regarde',
    'Vide la lampe avec un tournevis',
    'Dévisse l’ampoule vite',
    'Eau et courant : *on coupe avant d’approcher*. Et on n’essaie l’installation qu’une fois sèche et mesurée.',
    ['boite', { eau: 1 }]
  ]
];
// ---------- patron ----------
const BO_BUR = [
  [
    'Un dépannage à 95 €. Dois-tu remettre un devis *avant* d’intervenir ?',
    'Oui : en dépannage, le devis écrit est dû quel que soit le montant',
    'Non, seulement au-dessus de 150 €',
    'Non, une facture suffit',
    'Depuis 2017, pour le dépannage, la réparation et l’entretien du bâtiment, le client reçoit un *devis détaillé avant les travaux*, quel que soit le montant.'
  ],
  [
    'Le client signe ton devis *chez lui*, pour des travaux non urgents. Quand peux-tu encaisser un acompte ?',
    'Après 7 jours',
    'Tout de suite',
    'À la fin du chantier seulement',
    'Contrat signé hors de ton établissement : *aucun paiement pendant 7 jours*, et 14 jours pour changer d’avis. Une réparation urgente demandée par le client fait exception.'
  ],
  [
    'Tu encaisses 12 000 € ce mois-ci, dont 1 100 € de TVA. Combien est vraiment à l’entreprise ?',
    '10 900 €, avant les charges',
    '12 000 €',
    '13 100 €',
    'La TVA *n’est pas à toi* : tu la gardes pour l’État jusqu’à la déclaration. Beaucoup de jeunes entreprises coulent pour l’avoir dépensée.'
  ],
  [
    'Un client pro te doit 4 200 € depuis 45 jours. Première action ?',
    'Appeler, puis relancer par écrit avec la facture jointe',
    'Aller reprendre tes disjoncteurs',
    'Attendre encore deux mois',
    'On appelle, on relance, puis mise en demeure. *Reprendre le matériel posé est interdit.*'
  ],
  [
    'Un architecte te propose un chantier de 60 000 €, payé *90 jours après la fin*. Ta trésorerie : 5 000 €.',
    'Négocier un acompte et des situations mensuelles, ou refuser',
    'Accepter, c’est énorme',
    'Accepter et payer les salaires plus tard',
    'Un gros chantier *mange l’argent avant d’en donner*. Sans acompte ni situations, il peut te couler.'
  ],
  [
    'Ton assurance décennale couvre « électricité ». Un client te demande aussi *la climatisation*.',
    'Refuser ou étendre ton contrat avant',
    'Dire oui, c’est électrique',
    'Le faire sans le facturer',
    'L’assurance ne couvre que *les activités déclarées*. Sinon, dix ans de risque à tes frais.'
  ],
  [
    'Un salarié refuse de travailler sur un tableau *non consigné*. Il a peur.',
    'Il a raison : on arrête et on consigne',
    'Le menacer d’un avertissement',
    'L’envoyer nettoyer le camion',
    'C’est son *droit de retrait* devant un danger grave. Et c’est ton obligation de le protéger.'
  ],
  [
    'Qui délivre l’*habilitation électrique* d’un salarié ?',
    'L’employeur, après une formation',
    'Le centre de formation',
    'La préfecture',
    'Le centre forme et donne un avis. *C’est toi, l’employeur, qui signes* le titre d’habilitation.'
  ],
  [
    'Ton chiffre d’affaires dépasse 83 600 € deux années de suite en micro-entreprise.',
    'Tu changes de régime',
    'Rien ne change',
    'Tu dois fermer',
    'La micro-entreprise a un plafond : *83 600 €* par an pour des prestations de services, pour 2026 à 2028.'
  ],
  [
    'Le devis dit 8 heures, tu en as passé 12. Le client doit-il payer la différence ?',
    'Non : le prix signé est ferme, sauf avenant signé',
    'Oui, le temps, c’est le temps',
    'Oui, la moitié',
    'Un travail en plus se chiffre *avant*, dans un avenant signé. Le reste, c’est ton erreur d’estimation.'
  ],
  [
    'Une maison neuve est terminée. Que faut-il pour qu’Enedis mette le compteur en service ?',
    'L’attestation visée par le Consuel',
    'Ta facture acquittée',
    'Le permis de construire',
    'Installation neuve : *attestation de conformité visée par le Consuel*. Compte un peu moins de 150 €, à prévoir dans le devis.'
  ],
  [
    'Un avis d’une étoile : « En retard, et il a laissé de la poussière. » C’est vrai.',
    'Répondre poliment, s’excuser, proposer de repasser',
    'Écrire que c’est faux',
    'Demander à dix amis d’écrire des avis',
    'Les faux avis sont *interdits*. Une réponse honnête rassure les suivants plus qu’une note parfaite.'
  ],
  [
    'Tu veux facturer la recherche de panne, même si tu ne trouves pas.',
    'Possible, si c’est annoncé et accepté avant',
    'Interdit',
    'Oui, en le disant à la fin',
    'Déplacement et diagnostic se facturent *s’ils figurent au devis accepté*.'
  ],
  [
    'Le stagiaire de troisième veut « essayer » de poser un disjoncteur.',
    'Il regarde, à distance, sur un matériel hors tension',
    'Oui, sous tes yeux, tableau alimenté',
    'Oui, sur un petit circuit',
    'Un jeune de troisième *n’a pas le droit* de travailler sur une installation. Prépare-lui une maquette.'
  ],
  [
    'Le camion est cambriolé dans la nuit : 2 800 € d’outils.',
    'Porter plainte, prévenir l’assurance dans les deux jours',
    'Racheter et oublier',
    'Attendre la fin du mois',
    'Un vol se déclare à l’assureur *sous deux jours ouvrés*. Et la prochaine fois, les outils dorment au dépôt.'
  ],
  [
    'Marge : une prise achetée 6,50 €, vendue 13 €. Tu gagnes 6,50 € ?',
    'Non : elle paie aussi le temps d’achat, le stock, la garantie et les charges',
    'Oui, exactement',
    'Non, tu gagnes 13 €',
    'La marge sur le matériel couvre *tout ce qui ne se voit pas* sur le devis.'
  ]
];

/**
 * Catalogue de tout ce que contient l'application
 *
 * Une seule liste : chaque outil a UNE place (onglet + groupe). Les pages de l'accueil, la recherche,
 * « Reprendre », « Surprends-moi » et les liens cours → pratique la lisent toutes.
 */

// une case du jeu Tout s'allume : le fil tourne
IC.coude =
  '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 4v4a4 4 0 0 0 4 4h4M4 12h2.5M12 20v-2.5"/>';
IC.dali2 =
  '<path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"/><path d="M19 17v4M17 19h4"/>';
IC.wave = '<path d="M2 12c2.5-8 5-8 7.5 0s5 8 7.5 0 3.5-6 5-5"/>';
IC.dots = '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>';
IC.run = '<circle cx="15" cy="4" r="2"/><path d="M6 10l4-3 4 2-3 5 4 3v5M11 14l-3 3H4M14 9l2 3h3"/>';
IC.drop = '<path d="M7 3v7a3 3 0 0 0 6 0V8M7 3h6v5"/><path d="M4 21h4v-4H4zM10 21h4v-4h-4zM16 21h4v-4h-4z"/>';
IC.net =
  '<path d="M3 6h6v6h6v6h6M9 12v6M15 6v6"/><circle cx="9" cy="20" r="1.8"/><circle cx="15" cy="4" r="1.8"/>';
IC.dice =
  '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>';

// onglets de l'accueil (S.htab)
const TABS = [
  ['acc', 'house', 'Accueil'],
  ['cours', 'book', 'Cours et examens'],
  ['prat', 'wrench', 'Pratique'],
  ['relax', 'coffee', 'Détente']
];
/** Les trois parties de l'onglet « Cours et examens » (S.hseg) : [clé, nom, ce qu'on y trouve]. */
const SEGS = [
  ['lire', 'Cours', 'Les 25 chapitres, du plus simple au plus technique, les animations et le dictionnaire.'],
  ['rev', 'Réviser', 'Les questions du jour, tes erreurs à reprendre, les calculs et les symboles.'],
  ['exam', 'Examens', 'Les sujets blancs, les écrits et les questions du jury.']
];
/** Anciens onglets, et raccourcis vers une partie : [onglet, partie]. */
const HT_VERS = {
  prep: ['cours', 'lire'],
  lire: ['cours', 'lire'],
  exo: ['cours', 'rev'],
  rev: ['cours', 'rev'],
  exam: ['cours', 'exam'],
  work: ['prat'],
  brain: ['relax'],
  games: ['relax']
};
const TAB_TXT = {
  cours: 'les chapitres, les révisions, les sujets blancs',
  prat: 'câbler, mesurer, dépanner, refaire un tableau',
  relax: 'ta carrière, les mots croisés et les jeux'
};
const dNum = n => Number(n || 0).toLocaleString('fr-FR');

/** id → { t onglet, g groupe, i icône, n nom, d description (texte ou fonction), k mots-clés, c classe, run } */
const TOOLS = {
  't-par': {
    t: 'prat',
    g: 'Progresser',
    i: 'flame',
    n: 'Mes parcours',
    d: () => {
      const c = paS().cur;
      return c
        ? `en ce moment : ${PAR[c].n.toLowerCase()}, ${paEtat(c)}`
        : 'dépannage, installation, rénovation, tableaux… de zéro à expert, avec des séances guidées';
    },
    c: 'pa-tl',
    k: 'parcours guidé niveau expert débutant progresser séance compétence dépannage installation rénovation tableau refonte sécurité mesure moteur solaire réseau client',
    run: () => go(() => parcoursHome(home))
  },
  't-anim': {
    t: 'cours',
    g: 'Comprendre en images',
    i: 'lire',
    n: 'Tout comprendre',
    d: () => {
      const n = ANIMS.filter(a => anS().vu[a.id]).length;
      return `${ANIMS.length} notions expliquées en animation, avec la voix${n ? ` · ${n} vues` : ''}`;
    },
    c: 'anim-t',
    k: 'animation vidéo explication cours animé dessin schéma voix écouter',
    run: () => go(() => animHome(home))
  },
  't-mots': {
    t: 'cours',
    g: 'Retrouver vite',
    i: 'book',
    n: 'Le dictionnaire',
    d: 'chaque mot du métier expliqué, avec les animations et les films qui en parlent',
    k: 'dictionnaire lexique vocabulaire mot définition glossaire fiche',
    run: () => go(() => dicoHome(home))
  },
  't-search': {
    t: 'cours',
    g: 'Retrouver vite',
    i: 'search',
    n: 'Chercher',
    d: 'un mot, une valeur, une règle, un atelier',
    k: 'recherche trouver',
    run: () => go(() => searchView(home))
  },
  flash: {
    t: 'cours',
    g: 'Retrouver vite',
    i: 'cards',
    n: 'Fiches mémo',
    d: 'le vocabulaire en cartes à retourner',
    k: 'flashcards définitions vocabulaire',
    run: () => go(() => flashView())
  },
  // ---------- Pratique ----------,
  't-wire': {
    t: 'prat',
    g: 'Câbler',
    i: 'plug',
    n: 'Atelier de câblage',
    d: () =>
      `${Object.keys(S.wiring).filter(k => CIRCUITS[k]).length} / ${Object.keys(CIRCUITS).length} montages, puis dépannage sur platine`,
    k: 'va-et-vient télérupteur simple allumage montage platine',
    run: () => go(wireList)
  },
  't-su': {
    t: 'prat',
    g: 'Câbler',
    i: 'bolt',
    n: 'Suivre le courant sur un schéma',
    d: () =>
      `${SU_N.length} schémas, trait par trait : va-et-vient, télérupteur, contacteur, moteur${Object.keys(S.su || {}).length ? ` · ${Object.keys(S.su).length} faits` : ''}`,
    k: 'schéma développé lire trait par trait phase neutre auto-maintien verrouillage étoile triangle heures creuses panne',
    run: () => go(() => suHome(home))
  },
  't-chf': {
    t: 'prat',
    g: 'Câbler',
    i: 'camera',
    n: 'Chantiers filmés',
    d: () => {
      const L = FILMS.filter(f => f.c === 'c'),
        n = L.filter(f => flS().vu[f.id]).length;
      return `${L.length} travaux en vidéo, du premier trait au procès-verbal${n ? ` · ${n} vu${n > 1 ? 's' : ''}` : ''}`;
    },
    k: 'film vidéo installation prise va-et-vient tableau chauffe-eau plaque borne moteur réseau vmc travaux',
    run: () => go(() => filmHome(home, null, 'c'))
  },
  't-pf': {
    t: 'prat',
    g: 'Câbler',
    i: 'schema',
    n: 'Les fils dans les gaines',
    d: () => `${PF_N.length} plans : combien de fils, lesquels, et quelle gaine`,
    k: 'plan architectural conducteurs gaine icta nombre fils boîte dérivation navette retour',
    run: () => go(() => pfHome(home))
  },
  't-tab': {
    t: 'prat',
    g: 'Câbler',
    i: 'tab',
    n: 'Atelier tableau',
    d: 'composer un tableau, trouver ses erreurs',
    k: 'disjoncteur différentiel répartition',
    run: () => go(tabHome)
  },
  't-tp': {
    t: 'prat',
    g: 'Mesurer',
    i: 'sand',
    n: 'Labo théorique',
    d: () => {
      const n = Object.values(S.tp || {}).filter(x => x >= 0.6).length;
      return `${Object.keys(TP).length} lois à découvrir en manipulant${n ? ` · ${n} trouvées` : ', puis à calculer sans aide'}`;
    },
    k: 'labo théorie loi ohm chute de tension courbe disjoncteur différentiel terre calcul expérience manipulation simulation physique formule',
    run: () => go(() => tpHome(home))
  },
  't-prof': {
    t: 'prat',
    g: 'Progresser',
    i: 'user',
    n: 'Mon profil de terrain',
    d: () => {
      const f = prFaible();
      return f
        ? `à travailler d’abord : ${PR_D[f].n.toLowerCase()}`
        : 'sécurité, normes, câblage, mesures : tes points forts et faibles';
    },
    k: 'profil sécurité points faibles améliorer débriefing erreurs chantier radar compétences',
    run: () => go(() => profilView(home))
  },
  't-tuto': {
    t: 'prat',
    g: 'Progresser',
    i: 'bulb',
    n: 'Mode d’emploi',
    d: 'la visite guidée, et comment tirer le meilleur de l’appli',
    k: 'tuto tutoriel aide visite guidée mode emploi comment ça marche installer écran accueil sauvegarde',
    run: () => go(() => emploiHome(home))
  },
  't-ecole': {
    t: 'prat',
    g: 'Dépanner',
    i: 'book',
    n: 'École du dépannage',
    d: () => {
      const n = ECOLE.filter(l => (S.ecole || {})[l.id]).length;
      return `commence ici : la méthode en ${ECOLE.length} leçons${n ? ` · ${n} réussie${n > 1 ? 's' : ''}` : ''}`;
    },
    k: 'méthode apprendre guidé chef débutant mesurer isoler panne leçon',
    run: () => go(() => ecoleHome(home))
  },
  't-film': {
    t: 'prat',
    g: 'Dépanner',
    i: 'play',
    n: 'Interventions filmées',
    d: () => {
      const L = FILMS.filter(f => f.c === 'd'),
        n = L.filter(f => flS().vu[f.id]).length;
      return `${L.length} pannes en vidéo, de l’appel du client à la mesure et à la réparation${n ? ` · ${n} vue${n > 1 ? 's' : ''}` : ''}`;
    },
    k: 'film vidéo animation dépannage méthode mesure client disjoncte différentiel multimètre',
    run: () => go(() => filmHome(home, null, 'd'))
  },
  't-sos': {
    t: 'prat',
    g: 'Dépanner',
    i: 'wrench',
    n: 'SOS Dépannage',
    d: () => {
      const q = S.sos || {};
      return `chez le client, avec le chef qui te guide, ou seul${q.ok ? ` · ${q.ok} pannes trouvées` : ''}`;
    },
    c: 'sos-t2',
    k: 'panne enquête client libre multimètre intervention sos',
    run: () => go(() => sosHome(home))
  },
  't-sim': {
    t: 'prat',
    g: 'Dépanner',
    i: 'wrench',
    n: 'Simulateur de dépannage',
    d: () => `${simCount()} pannes chez le client`,
    k: 'panne multimètre intervention',
    run: () => go(simHome)
  },
  't-diag': {
    t: 'prat',
    g: 'Dépanner',
    i: 'phone',
    n: 'Diagnostic express',
    d: () => `${DSC.length} appels de clients à comprendre`,
    k: 'téléphone panne symptôme',
    run: () => go(diagHome)
  },
  't-ce': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'exam',
    n: 'Cas d’école',
    d: () => {
      const L = Object.values(ceTout()).flat(),
        n = L.filter(c => ceS()[c.id] >= 0.6).length;
      return `${L.length} situations à démêler, de la plus simple à la plus tordue${n ? ` · ${n} résolues` : ''}`;
    },
    k: 'cas école étude situation problème difficile expert piège raisonnement',
    run: () => go(() => ceHome(home))
  },
  't-vr': {
    t: 'prat',
    g: 'Progresser',
    i: 'gest',
    n: 'Carnet d’atelier',
    d: () => {
      const n = Object.keys(S.vr || {}).length;
      return `les gestes à faire pour de vrai, avec ton tuteur${n ? ` · ${n} faits` : ''}`;
    },
    k: 'carnet atelier pratique réel vrai main geste tuteur formateur vérifié planche platine cfa',
    run: () => go(() => vrHome(home))
  },
  't-rf': {
    t: 'prat',
    g: 'Câbler',
    i: 'tab',
    n: 'Refonte de tableaux',
    d: () => {
      const n = Object.keys((S.rf || {}).best || {}).length;
      return `${RF.length} vieux tableaux à relever, repérer et refaire${n ? ` · ${n} refait${n > 1 ? 's' : ''}` : ''}`;
    },
    k: 'refonte rénovation vieux tableau fusibles neutre commun repérage étiquette remplacer différentiel',
    run: () => go(() => rfHome(home))
  },
  't-bac': {
    t: 'prat',
    g: 'Câbler',
    i: 'sand',
    n: 'Bac à sable',
    d: 'expériences, défis, ou câble ce que tu veux',
    k: 'libre simulation pile plaque expérience défi',
    run: () => go(() => bacHome(home))
  },
  't-rj': {
    t: 'prat',
    g: 'Câbler',
    i: 'wifi',
    n: 'Sertir une RJ45',
    d: 'les huit fils dans l’ordre, puis le testeur',
    k: 'réseau prise internet T568B',
    run: () => go(() => rjView(home))
  },
  't-lab': {
    t: 'prat',
    g: 'Voir en 3D',
    i: 'lab3',
    n: 'Labo 3D',
    d: () => `appareils ouverts, mise en service, jeu d’évasion · ${l3Stars()} / ${l3Max()} étoiles`,
    c: 'lab-t',
    k: 'moteur contacteur triphasé terre éclaté',
    run: () => go(() => labHome(home))
  },
  't-norme': {
    t: 'prat',
    g: 'Voir en 3D',
    i: 'cube',
    n: 'Pièces en 3D',
    d: 'NF C 15-100, volumes de la salle de bains, chasse aux erreurs',
    k: 'norme logement cuisine',
    run: () => go(normeHome)
  },
  't-app': {
    t: 'prat',
    g: 'Mesurer',
    i: 'meter',
    n: 'Les appareils, un par un',
    d: () => {
      const n = AP.filter(a => (S.app || {})[a.id]).length;
      return `${AP.length} tutos où tu fais les gestes : VAT, pince, contrôleur, caméra thermique…${n ? ` · ${n} faits` : ''}`;
    },
    k: 'tuto apprendre utiliser appareil VAT multimètre pince contrôleur isolement terre piquet différentiel boucle thermique testeur RJ45 luxmètre détecteur dynamométrique',
    run: () => go(() => apHome(home))
  },
  't-mm': {
    t: 'prat',
    g: 'Mesurer',
    i: 'meter',
    n: 'Labo multimètre',
    d: () => `${MM_M.length} missions avec un appareil qui réagit comme un vrai`,
    k: 'multimètre voltmètre ohmmètre ampèremètre continuité mesure pointe fusible',
    run: () => go(() => mmHome(home))
  },
  't-exp': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'search',
    n: 'Labo d’expertise',
    d: () => {
      const n = Object.keys((S.exp || {}).best || {}).length;
      return `une installation à juger de la cave au grenier, puis le rapport au client${n ? ` · ${n} dossiers` : ''}`;
    },
    c: 'exp-t',
    k: 'expertise diagnostic contrôle installation sécurité rapport client métier anomalie danger valise appareils consuel vente location',
    run: () => go(() => xeHome(home))
  },
  't-rn': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'house',
    n: 'Atelier rénovation',
    d: 'reconnaître l’ancien, choisir par où passer, trier ce qui presse',
    k: 'rénovation ancien vétuste tissu saignée moulure goulotte mise en sécurité six points priorité',
    run: () => go(() => rnHome(home))
  },
  't-jo': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'sun',
    n: 'Journées de terrain',
    d: () => {
      const n = Object.keys(S.jo || {}).length;
      return `${Object.keys(JO).length} histoires où chaque décision compte${n ? ` · ${n} vécue${n > 1 ? 's' : ''}` : ''}`;
    },
    k: 'histoire journée chantier décision choix conséquence client sécurité jeu',
    run: () => go(() => joHome(home))
  },
  't-cons': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'lock',
    n: 'Consignation',
    d: 'les étapes dans l’ordre, puis la remise en service',
    k: 'sécurité VAT cadenas habilitation',
    run: () => go(consHome)
  },
  't-gest': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'gest',
    n: 'Gestes du métier',
    d: () => `${GST.length} modes opératoires pas à pas`,
    k: 'dénuder saignée sertir pose',
    run: () => go(() => gestesHome(home))
  },
  't-pass': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'check',
    n: 'Passeport de compétences',
    d: 'coche ce que tu sais faire en vrai',
    k: 'compétences maître d’apprentissage',
    run: () => go(() => passView(home))
  },
  't-devis': {
    t: 'prat',
    g: 'Travailler comme un pro',
    i: 'euro',
    n: 'Atelier devis',
    d: 'métré, matériel, main-d’œuvre, TVA',
    k: 'prix chiffrage client',
    run: () => go(devis)
  },
  // ---------- Exercices ----------,
  daily: {
    t: 'rev',
    g: 'Chaque jour',
    i: 'sun',
    n: 'Ma page du jour',
    d: '11 exercices : ton cours du moment, et ce que tu oublies',
    k: 'réviser quotidien',
    run: () => go(daily)
  },
  xpress: {
    t: 'rev',
    g: 'Chaque jour',
    i: 'clock',
    n: 'Révision express',
    d: '5 minutes chrono, tes erreurs d’abord',
    k: 'rapide',
    run: () => express(home)
  },
  't-errs': {
    t: 'rev',
    g: 'Chaque jour',
    i: 'err',
    n: 'Mes erreurs',
    d: () => {
      const n = workList(ALL).length;
      return n ? `${n} exercice${n > 1 ? 's' : ''} à rattraper` : 'rien à rattraper pour l’instant';
    },
    k: 'rater corriger',
    run: () =>
      workList(ALL).length
        ? playWork(ALL, { title: 'Mes erreurs', c: '#d32f2f', back: home })
        : toast('Aucune erreur à retravailler pour l’instant !')
  },
  't-calc': {
    t: 'rev',
    g: 'Calculs et symboles',
    i: 'calc',
    n: 'Calculs à l’infini',
    d: 'Ohm, puissance, chute de tension…',
    k: 'maths formule',
    run: () =>
      go(() =>
        play(
          genItems(
            MODS.flatMap(m => allGens(m)),
            10
          ),
          { title: 'Calculs à l’infini', c: '#00838f', back: home }
        )
      )
  },
  't-sym': {
    t: 'rev',
    g: 'Calculs et symboles',
    i: 'sym',
    n: 'Symboles',
    d: 'reconnaître, retrouver, dessiner',
    k: 'schéma dessin',
    run: () => go(symView)
  },
  't-asc': {
    t: 'rev',
    g: 'Aller plus loin',
    i: 'flame',
    n: 'L’Ascension',
    d: () => `${ASC_TARGET} questions, du plus simple au plus dur · record ${dNum((S.asc || {}).best)}`,
    c: 'asc-t',
    k: 'bachotage questions',
    run: () => go(ascHome)
  },
  't-xp': {
    t: 'rev',
    g: 'Aller plus loin',
    i: 'trophy',
    n: 'Niveau Expert',
    d: () => `${XPALL.length} exercices de terrain, ${XPC.length} études de cas · ${xpDone(XPALL)} maîtrisés`,
    k: 'difficile études de cas',
    run: () => go(() => expertHome(home))
  },
  't-bilan': {
    t: 'rev',
    g: 'Où j’en suis',
    i: 'chart',
    n: 'Mon bilan',
    d: 'régularité, chapitres à retravailler, notes',
    k: 'progression statistiques',
    run: () => go(() => bilan(home))
  },
  // ---------- Détente ----------,
  't-bo': {
    t: 'relax',
    g: 'Ma carrière',
    i: 'house',
    n: 'Ma boîte, le grand jeu',
    d: () =>
      S.bo
        ? `${BO_CHAP[S.bo.ch][0]} · ${boDate().toLowerCase()} · ${boE(S.bo.ch ? S.bo.eur : S.bo.perso)}`
        : 'de jeune salarié à patron : dépannages, chantiers complets, devis, salariés',
    k: 'jeu entreprise patron salarié devis chantier argent carrière rôle recruter installation facture',
    run: () => go(() => boiteHome(home))
  },
  // ---------- Cours ----------,
  't-cwx': {
    t: 'relax',
    g: 'Jouer en apprenant',
    i: 'cw',
    n: 'Mots croisés',
    d: '3 niveaux, un sujet ou tout mélangé',
    k: 'grille vocabulaire',
    run: () => go(cwxHome)
  },
  't-bul': {
    t: 'relax',
    g: 'Jouer en apprenant',
    i: 'bubbles',
    n: 'Bulles de mots',
    d: () => `regroupe les mots qui vont ensemble · ${BUL_THEMES.length} thèmes`,
    k: 'vocabulaire',
    run: () => go(() => bulHome(home))
  },
  't-brain': {
    t: 'relax',
    g: 'Jouer en apprenant',
    i: 'cards',
    n: 'Mini-jeux à la carte',
    d: 'choisis tes épreuves, regarde tes records',
    k: 'séries cerveau',
    run: () => go(brainHome)
  },
  'tb-age': {
    t: 'relax',
    g: 'Jouer en apprenant',
    i: 'fuse',
    n: 'Quel est ton calibre ?',
    d: () => {
      const a = ((S.brainS || {}).hist || []).slice(-1)[0];
      return a
        ? `dernier test : ${calibreDe(calSc(a)).a} A, ${calibreDe(calSc(a)).t.toLowerCase()}`
        : '5 épreuves de réflexes, de 2 A à 63 A';
    },
    k: 'cerveau réflexes âge',
    run: () => go(() => runSeries({ acts: BRAIN, mode: 'brain', title: 'Test de calibre' }, home))
  },
  'tb-day': {
    t: 'relax',
    g: 'Jouer en apprenant',
    i: 'heart',
    n: 'Prise de tension du jour',
    d: () => {
      const dn = ((S.brainS || {}).days || {})[today()];
      return (
        (dn != null ? `faite ✓ ${fr(dn)}/20 · ` : '') +
        dayPlan()
          .map(x => ACT[x].n)
          .join(' · ')
      );
    },
    c: 'brain-t',
    k: 'cerveau mini-jeux',
    run: () => {
      const [m] = coursActuel();
      go(() =>
        runSeries(
          { acts: dayPlan(), mode: 'day', title: 'Prise de tension du jour', ids: m ? [m.id] : null },
          home
        )
      );
    }
  },
  't-zen': {
    t: 'relax',
    g: 'Jouer en apprenant',
    i: 'coffee',
    n: 'Anecdotes',
    d: () => `${ANEC.length} petites histoires d’électricité`,
    k: 'histoire culture lire',
    run: () => go(zen)
  },
  't-et': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'dali2',
    n: 'Étincelles',
    d: () => {
      const e = S.et;
      return e && e.lv > 1
        ? `rallume la ville · niveau ${e.lv}`
        : 'aligne les pièces, fais tout exploser, rallume la ville';
    },
    c: 'et-t',
    k: 'match 3 candy aligner trois ampoules puzzle jeu détente vies fusibles zen ville',
    run: () => go(() => etHome(home))
  },
  't-hz': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'wave',
    n: '50 Hertz',
    d: () =>
      `surfe sur les trois phases, en musique${(S.hz || {}).best ? ` · record ${dNum(S.hz.best)}` : ''}`,
    c: 'hz-t',
    k: 'sinusoïde triphasé rythme musique réflexe jeu surf phase onde',
    run: () => go(() => hzHome(home))
  },
  't-vl': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'net',
    n: 'Branche la ville',
    d: () =>
      (S.vl || {}).g
        ? `ta ville t’attend, jour ${S.vl.g.j}`
        : `tire les câbles, la ville grandit${(S.vl || {}).jours ? ` · record ${S.vl.jours} jours` : ''}`,
    c: 'vl-t',
    k: 'ville réseau câbles stratégie construire poste transformation solaire éolienne batterie jeu gestion',
    run: () => go(() => vlHome(home))
  },
  't-run': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'run',
    n: 'Survolté',
    d: () =>
      `cours, esquive, réponds, bats les boss${(S.run || {}).best ? ` · record ${dNum(S.run.best)} m` : ''}`,
    c: 'run-t',
    k: 'course infinie coureur jeu runner boss',
    run: () => go(() => runHome(home))
  },
  't-vol': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'bulb',
    n: 'Haut Voltige',
    d: () =>
      `vole, évite, passe par le bon portail${(S.vol || {}).best ? ` · record ${dNum(S.vol.best)}` : ''}`,
    c: 'vol-t',
    k: 'ampoule voler ailes portail oiseau flappy jeu',
    run: () => go(() => hvHome(home))
  },
  't-cj': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'drop',
    n: 'Coupe-Jus',
    d: () =>
      `aligne les câbles, élimine les défauts${(S.cj || {}).best ? ` · record ${dNum(S.cj.best)}` : ''}`,
    c: 'cj-t',
    k: 'câbles qui tombent puzzle jeu',
    run: () => go(() => cjHome(home))
  },
  't-net': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'coude',
    n: 'Tout s’allume',
    d: () =>
      `tourne les fils jusqu’à la dernière lampe${(S.net || {}).lv > 1 ? ` · niveau ${S.net.lv}` : ''}`,
    c: 'nt-t',
    k: 'réseau fils puzzle jeu calme',
    run: () => go(() => netView(home))
  },
  't-2k': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'cable',
    n: 'Grosse section',
    d: () =>
      `fusionne les fils, de 1,5 à 300 mm²${(S.g2k || {}).best ? ` · record ${dNum(S.g2k.best)}` : ''}`,
    c: 'gs-t',
    k: '2048 sections jeu calme',
    run: () => go(() => g2kView(home))
  },
  't-yt': {
    t: 'relax',
    g: 'Vraie détente',
    i: 'cine',
    n: 'Vidéos',
    d: 'Les Disjonctés et tes chaînes YouTube',
    c: 'cine-t',
    k: 'youtube lecteur',
    run: () => go(lecteur)
  }
};
const toolD = T => (typeof T.d === 'function' ? T.d() : T.d);
const toolBtn = id => {
  const T = TOOLS[id];
  return `<button class="tool ${T.c || ''}" id="${id}">${ic(T.i)}<span>${T.n}<small>${toolD(T)}</small></span></button>`;
};
/** Groupes d'un onglet, dans l'ordre du catalogue. */
function toolGroups(tab) {
  const G = {};
  for (const id in TOOLS) if (TOOLS[id].t === tab) (G[TOOLS[id].g] || (G[TOOLS[id].g] = [])).push(id);
  return Object.entries(G);
}
/** Ouvre un outil et le retient pour « Reprendre ». */
function toolOpen(id, direct) {
  const T = TOOLS[id];
  if (!T) return;
  if (T.g !== 'Chaque jour') {
    S.resume = { k: 't', id, n: T.n };
    save();
  }
  if (direct) return T.run();
  presente(id, T.run);
}
const toolBind = (root = document) =>
  root.querySelectorAll('.tool[id], .bo-car, .prf-a').forEach(b => {
    if (TOOLS[b.id]) b.onclick = () => toolOpen(b.id);
  });
// outils trouvés par la recherche
function toolSearch(q) {
  const w = nrm(q)
    .split(/\s+/)
    .filter(x => x.length > 1);
  if (!w.length) return [];
  return Object.keys(TOOLS)
    .filter(id => id !== 't-search')
    .map(id => {
      const T = TOOLS[id],
        a = nrm(T.n),
        b = nrm(toolD(T) + ' ' + (T.k || '') + ' ' + T.g);
      return [id, w.reduce((s, x) => s + (a.includes(x) ? 3 : b.includes(x) ? 1 : -2), 0)];
    })
    .filter(x => x[1] > 0)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 4)
    .map(x => x[0]);
}

// ---------- du cours à la pratique ----------
const PRAT = {
  bases: ['t-bac', 't-calc'],
  puissance: ['t-calc', 't-devis'],
  alternatif: ['t-lab', 't-calc'],
  mesures: ['t-app', 't-mm'],
  reseau: ['t-lab', 't-tab'],
  securite: ['t-cons', 't-lab'],
  protections: ['t-lab', 't-tab'],
  cables: ['t-pf', 't-gest', 't-2k'],
  eclairage: ['t-wire', 't-bac'],
  schemas: ['t-su', 't-pf', 't-wire'],
  logement: ['t-norme', 't-tab'],
  pieces: ['t-norme', 't-rn'],
  tableau: ['t-tab', 't-rf'],
  moteurs: ['t-wire', 't-lab'],
  industriel: ['t-lab', 't-sim'],
  comm: ['t-rj', 't-gest'],
  gtb: ['t-wire', 't-diag'],
  maintenance: ['t-app', 't-lab'],
  depannage: ['t-ecole', 't-sos', 't-diag'],
  energie: ['t-calc', 't-diag'],
  pv: ['t-calc', 't-xp'],
  irve: ['t-calc', 't-xp'],
  pse: ['t-cons', 't-jury'],
  maths: ['t-calc', 't-devis'],
  general: ['t-cwx', 't-bul']
};

// étapes du parcours (onglet Cours)
const STAGES = [
  ['Les bases', ['bases', 'puissance', 'alternatif', 'mesures', 'reseau']],
  ['Sécurité et protections', ['securite', 'protections', 'cables']],
  ['Le logement', ['eclairage', 'schemas', 'logement', 'pieces', 'tableau']],
  ['Moteurs, industrie, réseaux', ['moteurs', 'industriel', 'comm', 'gtb']],
  ['Contrôler et dépanner', ['maintenance', 'depannage']],
  ['Énergies nouvelles', ['energie', 'pv', 'irve']],
  ['Matières générales', ['pse', 'maths', 'general']]
];

// ---------- lecture du cours : parties comprises ----------
const luS = id => (S.lu || (S.lu = {}))[id] || [];
const luN = m => carnetSecs(m).filter(s => luS(m.id).includes(s.h)).length;
/** Ce que l'on a fait aujourd'hui (liste « Ma journée »). */
function dayS() {
  if (!S.jour || S.jour.d !== today()) S.jour = { d: today(), page: 0, lu: 0 };
  return S.jour;
}
/** Un cours est commencé dès qu'une partie est lue, ou quand on y a déjà fait plusieurs exercices (hors parcours métier). */
const coursVu = m =>
  luS(m.id).length > (((S.par || {}).lu || {})[m.id] || []).length ||
  m.ex.filter(e => S.items[e.id] && !S.items[e.id].pa).length >= 8;
const coursOuverts = () =>
  STAGES.flatMap(s => s[1])
    .filter(id => isPro() || ORDER.slice(0, FREE.modules).includes(id))
    .map(id => MODS.find(m => m.id === id));
const coursNum = m => STAGES.flatMap(s => s[1]).indexOf(m.id) + 1;
/**
 * Le cours du moment : le plus petit cours commencé et pas encore fini (90 % de maîtrise).
 * Rien en cours : le premier qui reste à faire. Renvoie [cours, celui d'après].
 */
function coursActuel() {
  const L = coursOuverts().filter(m => modPct(m) < 0.9),
    c = L.find(coursVu) || L[0],
    r = L.filter(m => m !== c);
  return [c, r.find(coursVu) || r[0]];
}
/** L'étape suivante du parcours : lire une partie, ou s'entraîner quand la lecture a pris de l'avance. */
function nextStep() {
  const [m] = coursActuel();
  if (!m)
    return {
      t: 'Tout le programme est maîtrisé',
      s: 'Passe un CAP blanc pour vérifier',
      b: 'Voir l’examen',
      go: () => {
        examTab();
        scrollTo(0, 0);
      }
    };
  const id = m.id,
    pc = modPct(m),
    secs = carnetSecs(m),
    i = secs.findIndex(s => !luS(id).includes(s.h)),
    lu = luN(m) / secs.length;
  if (i >= 0 && pc < 0.5 && !(lu > 0.25 && pc < lu * 0.5 - 0.05))
    return {
      m,
      lire: true,
      t: secs[i].h,
      s: `${m.t} · partie ${i + 1} sur ${secs.length}`,
      b: i ? 'Continuer le cours' : 'Commencer le chapitre',
      go: () => go(() => modView(id, 'cours', secs[i].h))
    };
  return {
    m,
    t: `Entraîne-toi : ${m.t}`,
    s: `${Math.round(pc * 100)} % maîtrisé, objectif 90 %`,
    b: 'Lancer 10 exercices',
    go: () => go(() => startGame(m, 'mix'))
  };
}
function surprise() {
  const no = ['t-search', 't-bilan', 't-errs', 't-yt', 't-pass', 'daily'],
    L = Object.keys(TOOLS).filter(id => !no.includes(id) && (isPro() || !PRO_TOOLS[id]));
  toolOpen(pick(L));
}

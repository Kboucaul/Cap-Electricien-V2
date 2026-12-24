/**
 * SOS Dépannage : le chef, qui guide pas à pas
 *
 * Il ne connaît pas la panne. Il applique la méthode (écouter, observer, isoler, mesurer, conclure) à partir de ce que
 * le client a dit et de ce que l'élève a vu, manipulé ou mesuré :
 * - sosK(st) : ce qu'on sait à l'arrivée · chefNote(st, K, k, x, v, msgs) : retient une action et dit ce qu'elle veut dire
 * - chefPas(st, K) : la prochaine chose à faire { ph, t, p, go }, ou la conclusion { ph: 4, fin: 1 }
 * go : { t: onglet, o: objet à ouvrir, a: action à montrer ('doM|rln') } · { q: question } · { lu: 1 } : lire le tableau
 */
const CHEF_ET = ['Écouter', 'Observer', 'Isoler', 'Mesurer', 'Conclure'];
/** Ce que le client annonce au téléphone : le chef a le droit de s'en servir. */
const CHEF_SYM = {
  cc_cable: 'disj',
  cc_app: 'disj',
  surch: 'disj',
  disj_faible: 'disj',
  fuite_app: 'id',
  fuite_ext: 'id',
  ncross: 'id',
  npe: 'id',
  cumul: 'id',
  id_amont: 'id',
  cefuite: 'id',
  id_hs: 'test',
  open_N: 'prises',
  open_L: 'prises',
  borne: 'borne',
  pique: 'pique',
  lampe: 'lampe',
  inter: 'lampe',
  vvnav: 'lampe',
  tlbob: 'lampe',
  tlbp: 'lampe',
  tlcont: 'lampe',
  plaque: 'plaque',
  four: 'four',
  cehc: 'eau',
  cethermo: 'eau',
  ceres: 'eau',
  linky: 'tout',
  reseau: 'tout'
};
/** Les deux ou trois questions qui comptent, selon ce que le client annonce, et pourquoi on les pose. */
const CHEF_Q = {
  disj: [
    ['delai', 'Tout de suite, c’est un court-circuit. Au bout d’un moment, c’est une surcharge.'],
    ['quoi', 'L’appareil qu’il utilisait est le premier suspect.'],
    ['travaux', 'Une vis dans un câble, ça arrive après des travaux.']
  ],
  id: [
    ['quand', 'La pluie, la nuit, un appareil : le moment désigne souvent le coupable.'],
    ['travaux', 'Une boîte rouverte ou un disjoncteur changé expliquent beaucoup de défauts.'],
    ['meteo', 'L’humidité fait fuir le courant vers la terre.']
  ],
  test: [
    ['boutonT', 'Il faut savoir ce qu’il a vraiment essayé.'],
    ['age', 'Un différentiel vieillit, comme tout mécanisme.']
  ],
  prises: [
    ['zone', 'La première prise morte montre où chercher : la coupure est juste avant.'],
    ['travaux', 'Une prise changée récemment est le premier endroit à ouvrir.']
  ],
  borne: [
    ['odeur', 'Une odeur de chaud, c’est une borne mal serrée : il y a un risque de feu.'],
    ['repet', 'Si ça revient en bougeant la fiche, c’est un mauvais contact.']
  ],
  pique: [
    ['picote', 'Il faut savoir quel appareil, et qui l’a touché.'],
    ['intervenu', 'Si on a refait la prise, la terre a pu être oubliée.']
  ],
  lampe: [
    ['ampoule', 'Une ampoule neuve qui n’éclaire pas, ça écarte déjà une cause.'],
    ['lumieres', 'Si les autres marchent, le circuit est alimenté : le défaut est local.']
  ],
  plaque: [
    ['odeur', 'Une odeur de brûlé, c’est une connexion qui a chauffé.'],
    ['quoi', 'Deux foyers à fond, c’est le courant maximum : un mauvais serrage ne résiste pas.']
  ],
  four: [
    ['quand', 'Juste après une coupure de courant ? Pense aux réglages de l’appareil.'],
    ['clign', 'Un affichage qui clignote attend qu’on le règle.']
  ],
  eau: [
    ['eau', 'Froide, tiède, ou brûlante avant la panne : ce n’est pas la même cause.'],
    ['travaux', 'Le contacteur dépend du compteur. S’il a été changé…']
  ],
  tout: [
    ['voisins', 'S’ils n’ont plus de courant non plus, le défaut n’est pas chez ton client.'],
    ['quoi', 'Beaucoup d’appareils en même temps, ça fait couper le compteur.']
  ]
};
/** Ce que veut dire la réponse du client : [questions concernées, ce qu'il dit, ce que le chef en pense] */
const CHEF_SENS = [
  [
    'quand travaux quoi intervenu',
    /plinthe|viss|étagère/i,
    'Une vis a pu traverser un câble. Retiens l’endroit.'
  ],
  [
    'travaux intervenu',
    /ajouté une prise|repiqu/i,
    'Une boîte a été rouverte. Un fil peut y toucher ce qu’il ne devrait pas.'
  ],
  [
    'quand travaux intervenu',
    /disjoncteur|voisin/i,
    'Quelqu’un a touché au tableau juste avant. Garde ça en tête.'
  ],
  [
    'travaux intervenu quoi',
    /changé (une|la) prise|remplacé une prise/i,
    'Une prise refaite juste avant la panne : ce sera un des premiers endroits à ouvrir.'
  ],
  [
    'quand travaux intervenu',
    /repeint|peinture|plaques/i,
    'On a démonté l’appareillage. Un fil est peut-être mal remis.'
  ],
  [
    'quand travaux intervenu',
    /Linky|compteur/i,
    'C’est le compteur qui donne l’ordre « heures creuses » au contacteur. À vérifier.'
  ],
  [
    'quand travaux intervenu meteo exter',
    /pluie|pleut|terrasse|goutte/i,
    'La pluie et une fuite à la terre vont souvent ensemble : pense au circuit extérieur.'
  ],
  [
    'quand quoi eau repet delai',
    /22 h|nuit|même heure/i,
    'À cette heure-là, le chauffe-eau se met en marche. C’est un bon suspect.'
  ],
  ['quand meteo', /orage/i, 'Un orage peut abîmer un appareil de protection.'],
  [
    'delai',
    /tout de suite|même seconde|à la seconde|instant|même pas une seconde/i,
    'Immédiat : le défaut est franc. Ce n’est pas une simple surcharge.'
  ],
  [
    'delai',
    /quart d’heure|minutes/i,
    'Au bout d’un moment : c’est la protection contre la surcharge, elle chauffe avant de couper.'
  ],
  [
    'repet quand',
    /hasard|sans logique/i,
    'Rien de régulier : plusieurs petites causes peuvent s’additionner.'
  ],
  ['repet', /fiche|deux/i, 'Une fois sur deux : il y a un contact qui se fait mal.'],
  [
    'nouveau quoi',
    /console|ordinateur|box/i,
    'Chaque appareil électronique laisse fuir un peu de courant vers la terre. Additionnés…'
  ],
  ['quoi', /en même temps/i, 'Additionne leurs puissances et divise par 230 : tu as le courant demandé.'],
  [
    'odeur',
    /^Oui|chaud|tiède|midi/i,
    'Une odeur ou de la chaleur, c’est un contact qui chauffe. Il y a un risque de feu : à traiter vite.'
  ],
  ['bruit', /clac sec|étincelle/i, 'Un claquement sec : c’est un court-circuit.'],
  [
    'bruit',
    /aucun clac|Avec le mauvais|plus maintenant/i,
    'Pas de clac : l’appareil de commande ne reçoit pas l’ordre, ou il est mort.'
  ],
  [
    'picote',
    /^Oui/i,
    'Danger : la carcasse est sous tension et la terre ne fait pas son travail. Fais tout débrancher.'
  ],
  ['reset', /^Non/i, 'Il ne tient pas : le défaut est là en permanence. On ne force pas.'],
  [
    'reset',
    /tant que|jusqu/i,
    'Il tient tant qu’on n’utilise pas quelque chose. C’est donc cette chose qu’il faut trouver.'
  ],
  [
    'debranch',
    /quand même|pareil|toujours pas/i,
    'Même tout débranché : ce ne sont pas les appareils. C’est la ligne, ou la protection.'
  ],
  [
    'debranch',
    /ça tient|il tient|aucun problème|jamais/i,
    'Sans les appareils, ça va : la ligne est sûrement bonne.'
  ],
  [
    'ailleurs',
    /aussi|Pareil|sauter/i,
    'Le défaut suit l’appareil : c’est lui qui est en panne, pas la prise.'
  ],
  [
    'ailleurs',
    /marche|aucun souci/i,
    'L’appareil est bon. Le défaut est donc dans la prise ou dans la ligne.'
  ],
  [
    'ampoule',
    /neuve|deux|change rien|pareil/i,
    'Il a déjà changé l’ampoule : on cherche plutôt du côté de la commande ou des fils.'
  ],
  [
    'ampoule',
    /sous la main/i,
    'Pas encore essayé : c’est le test le plus simple, garde-le pour tout de suite.'
  ],
  [
    'voisins',
    /non plus|dans le noir/i,
    'Toute la rue est coupée : le défaut est chez Enedis, pas chez ton client.'
  ],
  ['voisins', /^Oui/i, 'Le réseau de la rue est bon. Le défaut est chez le client.'],
  [
    'compteur',
    /dépassée|dépassement/i,
    'Le compteur a coupé tout seul : on lui demandait trop de puissance.'
  ],
  ['compteur', /tout noir/i, 'Compteur éteint : le courant n’arrive même pas jusqu’à lui.'],
  [
    'zone',
    /à partir de/i,
    'La ligne passe de prise en prise. Le défaut est entre la dernière qui marche et la première morte.'
  ],
  [
    'zone',
    /Tout\. Plus rien/i,
    'Toutes les pièces à la fois : on regarde d’abord le compteur et le disjoncteur général.'
  ],
  [
    'forcer eau',
    /ça rechauffe|l’eau chauffe/i,
    'Le ballon marche. C’est l’ordre de marche qui n’arrive pas.'
  ],
  [
    'forcer eau',
    /reste froide|rien ne change|même en forçant/i,
    'Même forcé, il ne chauffe pas : on ira voir du côté du ballon.'
  ],
  ['eau', /brûlante/i, 'Trop chaude, puis plus rien : une sécurité a dû couper.'],
  ['saute', /différentiel|bouton T/i, 'Un différentiel : du courant part vers la terre.'],
  ['saute', /petit disjoncteur|le disjoncteur C/i, 'Un disjoncteur : trop de courant sur ce circuit.'],
  [
    'saute',
    /levé|baissé/i,
    'Rien n’est tombé : ni court-circuit, ni grosse fuite. On cherche plutôt une coupure.'
  ],
  [
    'travaux intervenu',
    /^Non|^Pas que/i,
    'Pas de travaux : pense plutôt à un appareil, à l’usure ou à l’humidité.'
  ]
];
function chefEcoute(q, rep) {
  const r = CHEF_SENS.find(z => z[0].split(' ').includes(q) && z[1].test(rep));
  return r ? r[2] : '';
}
/** À quoi on reconnaît chaque panne : affiché au moment de conclure. */
const CHEF_SIG = {
  cc_cable: 'saute tout de suite, même avec tout débranché ; presque 0 Ω entre phase et neutre',
  cc_app: 'saute à la seconde où un appareil précis se met en marche',
  surch: 'saute au bout de quelques minutes ; le courant mesuré dépasse le calibre',
  disj_faible: 'saute au bout de quelques minutes ; le courant mesuré est sous le calibre',
  fuite_app: 'le différentiel tombe avec un appareil précis ; son isolement est très faible',
  fuite_ext: 'le différentiel tombe quand il pleut ; isolement très faible sur la ligne extérieure',
  ncross: 'deux différentiels tombent ensemble ; pourtant l’isolement est bon',
  npe: 'tombe avec n’importe quel appareil ; neutre et terre se touchent (N-PE proche de 0)',
  cumul: 'tombe sans régularité ; chaque appareil fuit un peu, aucun n’est en défaut',
  id_hs: 'le bouton T et le contrôleur ne le font pas déclencher',
  id_amont: 'retombe alors que tous les disjoncteurs de sa rangée sont baissés',
  open_N: '0 V entre L et N, mais 230 V entre L et PE',
  open_L: '0 V entre L et N, et 0 V entre L et PE',
  borne: 'la tension saute quand on bouge la fiche ; la prise est tiède',
  pique: 'on sent des picotements ; la terre n’arrive pas à la prise et l’appareil fuit',
  lampe: 'tout est bon jusqu’au luminaire ; une lampe neuve s’allume',
  inter: '230 V à l’entrée de l’interrupteur, 0 V à la sortie quand il est fermé',
  vvnav: 'ne s’allume que dans une position sur quatre',
  tlbob: '230 V sur la bobine pendant l’appui, mais aucun clac',
  tlbp: 'un seul poussoir ne fait rien, les autres marchent',
  tlcont: 'le télérupteur claque, mais rien ne sort de son contact',
  plaque: 'disjoncteur levé, mais 0 V dans la boîte de connexion',
  four: '230 V à la prise, l’affichage clignote',
  cehc: 'chauffe sur « I » ; en heures creuses, 0 V sur la bobine du contacteur',
  cethermo: '230 V au ballon, 0 A ; le thermostat de sécurité est ouvert',
  ceres: '230 V au ballon, 0 A ; la résistance mesure OL',
  cefuite: 'le différentiel tombe quand le ballon chauffe ; isolement très faible',
  linky: 'le compteur affiche un dépassement de puissance',
  reseau: 'compteur éteint, et les voisins sont coupés aussi'
};
/** Pannes qui ressemblent à ce que le client annonce : celles qu'on propose en premier au moment de conclure. */
const CHEF_PROCHE = {
  disj: ['cc_cable', 'cc_app', 'surch', 'disj_faible'],
  id: ['fuite_app', 'fuite_ext', 'npe', 'ncross', 'cumul', 'id_amont', 'cefuite'],
  test: ['id_hs', 'id_amont'],
  prises: ['open_L', 'open_N', 'borne'],
  borne: ['borne', 'open_L', 'open_N', 'surch'],
  pique: ['pique', 'fuite_app', 'npe'],
  plaque: ['plaque', 'four', 'surch', 'open_L'],
  four: ['four', 'plaque', 'cc_app'],
  eau: ['cehc', 'cethermo', 'ceres', 'cefuite'],
  tout: ['reseau', 'linky']
};
const chefProche = (st, K) =>
  K.sym !== 'lampe'
    ? CHEF_PROCHE[K.sym]
    : { sa: ['lampe', 'inter'], vv: ['lampe', 'vvnav'], tl: ['lampe', 'tlbob', 'tlbp', 'tlcont'] }[K.l.cmd];

/** Ce qu'on sait en arrivant. */
function sosK(st) {
  const { H, t } = st,
    sym = CHEF_SYM[st.F.k];
  return {
    sym,
    q: {},
    n: 0, // actions techniques déjà faites
    lu: 0, // le tableau a été lu
    D: H.ids.filter(i => !st.ids[i.id]).map(i => i.id), // différentiels tombés
    B: H.C.filter(c => !st.brk[c.id]).map(c => c.id), // disjoncteurs tombés
    deux: H.ids.filter(i => !st.ids[i.id]).length > 1,
    app0: Object.values(H.apps)
      .filter(a => st.apps[a.key].on)
      .map(a => a.key),
    nuit0: st.night,
    l: sym === 'lampe' ? lampOf(H, t.c, t.p) : null,
    c: ['prises', 'borne', 'pique', 'plaque', 'four'].includes(sym) ? t.c : sym === 'eau' ? 'C10' : null,
    p: sym === 'borne' || sym === 'pique' ? t.p : 0,
    a: sym === 'pique' ? t.a : null,
    i: sym === 'test' ? t.i : null,
    bas: {}, // rangée essayée avec tout baissé : 1 tient, 0 retombe
    vide: {}, // circuit essayé avec tout débranché : 1 tient, 0 retombe
    saut: {}, // dernier déclenchement vu sur un disjoncteur { inst, I }
    ok: {}, // circuits remis sans rien faire tomber
    appOk: {},
    v: {},
    ich: {},
    ifu: {},
    rln: {},
    iso: {},
    isoA: {},
    cpe: {},
    nav: {},
    bp: {},
    vv: {},
    eout: {}
  };
}
const chefBr = (st, c) =>
  Object.values(st.H.apps).filter(a => a.c === c && !a.fixed && st.apps[a.key].plug && !st.apps[a.key].moved);
const chefEn = a => a.replace(/^l'/, 'l’');
/** « du four », « de la box », « de l’aspirateur » */
const chefDe = a => 'de ' + chefEn(appLe(a)),
  chefDu = a => chefDe(a).replace(/^de le /, 'du ');
/** « C4 (prises chambres) » */
const chefC = (H, id) =>
  `${id} (${circ(H, id)
    .n.replace(/ \(.*\)$/, '')
    .split(/ ?[:,]/)[0]
    .toLowerCase()
    .replace('vmc', 'VMC')})`;

/** Retient ce qu'une action apprend, et renvoie ce que ça veut dire. */
function chefNote(st, K, k, x, v, msgs) {
  const { H } = st,
    [a, b, c2] = String(x).split(':'),
    L0 = (st.log.find(l => l.t !== 'trip') || { m: '' }).m,
    tb = msgs
      .map(m => /^Le disjoncteur (\w+) .*déclenche (instant|au bout)[^(]*(?:\(([\d,]+) A)?/.exec(m))
      .filter(Boolean)
      .map(r => ({ c: r[1], inst: r[2] === 'instant', I: r[3] ? parseFloat(r[3].replace(',', '.')) : 0 })),
    ti = msgs
      .map(m => /^L'interrupteur différentiel (\w+) déclenche/.exec(m))
      .filter(Boolean)
      .map(r => r[1]);
  K.n++;
  if (ti.length > 1) K.deux = true;
  ti.forEach(i => K.D.includes(i) || K.D.push(i));
  tb.forEach(z => {
    if (!K.B.includes(z.c)) K.B.push(z.c);
    K.saut[z.c] = z;
  });
  const lampes = () => {
    if (!K.l) return '';
    const on = lampLit(st, K.l);
    if (K.l.cmd === 'vv') K.vv[st.lamps[K.l.key].join('')] = on ? 1 : 0;
    if (on) K.vue = 1;
    return on;
  };
  const saute = z => {
    const cal = circ(H, z.c).cal;
    if (z.inst) return '';
    return z.I > cal
      ? `${f1(z.I)} A demandés pour un calibre de ${cal} A : il coupe parce qu’il y a trop d’appareils à la fois. Il fait son travail.`
      : `${f1(z.I)} A seulement, pour un calibre de ${cal} A : il n’aurait pas dû couper. C’est lui le suspect.`;
  };
  // un circuit sous tension qui tient : la ligne est bonne
  const tient = () => {
    let dit = '';
    H.C.forEach(c => {
      if (!powered(st, c) || tb.some(z => z.c === c.id)) return;
      K.ok[c.id] = 1;
      if ((c.id === K.cc || K.B.includes(c.id)) && !chefBr(st, c.id).length && K.vide[c.id] !== 1) {
        const avait = Object.values(H.apps).some(q => q.c === c.id && !q.fixed);
        if (avait) {
          K.vide[c.id] = 1;
          dit = `${c.id} tient, avec tout débranché : le câble est bon. Le coupable est un des appareils.`;
        }
      }
    });
    Object.values(H.apps).forEach(q => {
      if (appHeats(st, q) && !msgs.length) K.appOk[q.key] = 1;
    });
    return dit;
  };
  const tombeApp = q => {
    if (!q) return '';
    if (tb.length) {
      K.app = q.key;
      return tb[0].inst
        ? `Tout de suite, dès que tu remets ${chefEn(appLe(q))} : il y a un court-circuit dedans.`
        : saute(tb[0]);
    }
    if (ti.length) {
      K.app = q.key;
      return `Le différentiel tombe avec ${chefEn(appLe(q))}. Est-ce vraiment lui ? On le vérifie en mesurant son isolement.`;
    }
    return '';
  };

  if (k === 'doA') {
    if (a === 'brk') {
      if (!st.brk[b] && !tb.some(z => z.c === b)) return '';
      if (tb.some(z => z.c === b)) {
        const z = K.saut[b];
        if (!chefBr(st, b).length) {
          K.vide[b] = 0;
          return `Il retombe alors que plus rien n’est branché : le défaut est dans la ligne, pas dans un appareil. Ne réarme plus.`;
        }
        return z.inst
          ? 'Il claque tout de suite : c’est un court-circuit. Câble ou appareil ? Débranche tout et réarme une seule fois.'
          : saute(z);
      }
      if (ti.length) {
        K.cc = b;
        if (!chefBr(st, b).length && Object.values(H.apps).some(q => q.c === b && !q.fixed)) K.vide[b] = 0;
        return K.deux && ti.length > 1
          ? `Avec ${b}, deux différentiels tombent ensemble : le courant part par une rangée et revient par l’autre. Pense au neutre.`
          : `C’est en relevant ${b} que ça tombe : la fuite est sur ce circuit. Les autres sont hors de cause.`;
      }
      const d = tient();
      if (d) return d;
      return powered(st, b) ? `${b} est levé et rien ne tombe : ce circuit n’est pas en cause.` : '';
    }
    if (a === 'idr') {
      if (!st.ids[b] && !ti.includes(b)) return '';
      const haut = H.C.filter(c => c.idr === b && st.brk[c.id] && !st.cons[c.id]);
      if (ti.includes(b)) {
        if (!haut.length) {
          K.bas[b] = 0;
          return 'Il retombe alors que tous les disjoncteurs en dessous sont baissés. Aucun circuit n’est en cause : c’est lui, ou ce qu’il y a avant lui.';
        }
        if (K.cc && st.brk[K.cc] && !chefBr(st, K.cc).length) {
          K.vide[K.cc] = 0;
          return `Il retombe alors que tout est débranché sur ${K.cc} : c’est la ligne qui fuit, pas un appareil.`;
        }
        if (haut.length === 1) {
          K.cc = haut[0].id;
          return `Seul ${haut[0].id} était levé : la fuite est là.`;
        }
        return `${haut.length} circuits sont levés, et l’un d’eux fuit. Pour savoir lequel, baisse-les tous puis relève-les un par un.`;
      }
      if (!haut.length) {
        K.bas[b] = 1;
        return `${b} tient quand tout est baissé en dessous : il est bon. La fuite est sur un des circuits.`;
      }
      return tient() || 'Il tient.';
    }
    if (a === 'idt') {
      if (/ne déclenche PAS/.test(L0)) {
        K.T = 0;
        return 'Un différentiel qui ne répond pas au bouton T ne protège plus personne. On confirme au contrôleur.';
      }
      if (b === K.i) K.T = 1;
      return /normalement/.test(L0) ? 'Son mécanisme fonctionne.' : '';
    }
    if (a === 'agcp1') {
      if (st.linkyCut) return 'Il recoupe : tu demandes encore trop de puissance.';
      if (K.sym === 'tout' && st.agcp) {
        if (H.C.some(c => powered(st, c))) {
          K.rev = 1;
          return 'Tout revient. L’installation est bonne : c’est la puissance demandée qui était trop forte.';
        }
        K.rien = 1;
        return 'Rien ne revient, et le compteur reste éteint : le courant n’arrive pas jusqu’ici.';
      }
    }
    if (a === 'cjI')
      return 'En position I, le ballon est alimenté sans attendre les heures creuses. Voyons s’il chauffe.';
  }
  if (k === 'libre') {
    if (tient()) return 'Plus rien n’est branché, et ça tient.';
    return 'Plus rien n’est branché sur cette ligne. Réarme : tu sauras si c’est le câble ou un appareil.';
  }
  if (k === 'doX') {
    if (a === 'plug' || a === 'on' || a === 'mv') {
      const q = H.apps[b],
        s = st.apps[b];
      const r = tombeApp(q);
      if (r) return r;
      const d = tient();
      if (s.plug && s.on && appHeats(st, q)) return `${q.n} fonctionne, et rien ne tombe.`;
      if (b === K.a && !s.plug)
        return 'Bien. Plus de danger pour le client. Maintenant, on cherche pourquoi la protection n’a rien vu.';
      return d;
    }
    if (a === 'iso') {
      K.isoA[b] = /défaut/.test(L0) ? 0 : 1;
      return K.isoA[b]
        ? 'Isolement excellent : cet appareil est sain, ce n’est pas lui.'
        : 'Son isolement est beaucoup trop faible : le courant passe dans la carcasse. L’appareil est à réparer ou à remplacer.';
    }
    if (a === 'clock') {
      K.clock = 1;
      return appHeats(st, H.apps.four)
        ? 'Il chauffe : il n’y avait pas de panne, juste un réglage perdu après la coupure.'
        : '';
    }
    if (a === 'sa' || a === 'vv0' || a === 'vv1') {
      const on = lampes();
      if (!K.l || b !== K.l.key) return '';
      if (a === 'sa')
        return on ? 'Elle s’allume.' : st.lamps[b] ? 'Interrupteur fermé, et pourtant rien ne s’allume.' : '';
      const n = Object.keys(K.vv).length,
        ok = Object.values(K.vv).filter(Boolean).length;
      if (n < 4)
        return on ? 'Dans cette position, elle s’allume.' : 'Dans cette position, elle reste éteinte.';
      return ok === 1
        ? 'Une position sur quatre, au lieu de deux : un seul des deux chemins passe. Une navette est coupée.'
        : ok
          ? 'Deux positions sur quatre : c’est le fonctionnement normal d’un va-et-vient.'
          : 'Aucune position ne marche : le défaut est avant ou après le va-et-vient, pas dans une navette.';
    }
    if (/^bp/.test(a)) {
      const on = lampes(),
        i = +a[2],
        clac = /« clac »/.test(L0);
      if (!K.l || b !== K.l.key) return '';
      K.bp[i] = clac ? 1 : 0;
      if (K.nl) K.bpNl = 1;
      if (!clac) return 'Pas de clac : l’ordre n’arrive pas au télérupteur, ou sa bobine est morte.';
      return on
        ? 'Clac, et la lampe s’allume.'
        : 'Clac : le poussoir et la bobine marchent. Regarde si la lampe suit.';
    }
    if (a === 'nl') {
      const on = lampes();
      if (!K.l || b !== K.l.key) return '';
      K.nl = 1;
      return on
        ? 'Elle s’allume : c’était la lampe.'
        : 'Même avec une lampe neuve, rien : vérifie dans l’autre position, puis cherche avant la lampe.';
    }
    if (a === 'hc')
      return st.night ? 'Heures creuses : le chauffe-eau reçoit l’ordre de chauffer, si tout va bien.' : '';
    if (a === 'look') {
      K.sens = 1;
      return /tiède|brûlé|chaud/.test(L0)
        ? 'De la chaleur ou une odeur : il y a un mauvais contact à cet endroit.'
        : /clignote/.test(L0)
          ? 'Un appareil qui clignote attend un réglage.'
          : /éteint/.test(L0)
            ? 'Compteur éteint et rue noire : le défaut est sur le réseau public.'
            : /Rien d'anormal/.test(L0)
              ? 'Rien à voir ni à sentir. Il faut mesurer.'
              : '';
    }
    if (a === 'insp' || a === 'inspb' || a === 'insptab') {
      if (/^Stop/.test(L0)) return '';
      if (/rien d'anormal|corrects/.test(L0)) {
        K.vuRien = (K.vuRien || 0) + 1;
        return 'Rien d’anormal ici. Avant d’ouvrir ailleurs, mesure : ça t’évitera de tout démonter.';
      }
      K.insp = 1;
      return 'Voilà la cause, sous tes yeux.';
    }
  }
  if (k === 'doM') {
    if (a === 'v') {
      const [c, p] = String(v).split(':'),
        C = circ(H, c);
      if (!powered(st, C)) return 'Ce circuit est coupé au tableau : 0 V est normal ici.';
      const L = lPresent(st, C, +p),
        N = nPresent(st, C, +p),
        PE = pePresent(st, C, +p),
        saut = /saute/.test(L0);
      K.v[c + ':' + p] = { L, N, PE, saut };
      if (saut) return 'La tension saute quand on bouge la fiche : le contact se fait mal, et il chauffe.';
      if (L && N && PE)
        return 'La phase, le neutre et la terre arrivent jusqu’ici. Tout est bon jusqu’à ce point.';
      if (!PE) return 'Entre phase et terre, la mesure est instable : la terre n’arrive pas à cette prise.';
      if (!L) return 'Même 0 V entre phase et terre : la phase n’arrive pas jusqu’ici.';
      return '0 V entre phase et neutre, mais 230 V entre phase et terre : la phase est là, c’est le neutre qui manque.';
    }
    if (a === 'ein') {
      if (!K.l || v !== K.l.key) return '';
      K.ein = /230 V/.test(L0) ? 1 : 0;
      return K.ein
        ? 'La phase arrive bien à la commande. On va voir si elle en ressort.'
        : 'La phase n’arrive pas à la commande.';
    }
    if (a === 'eout') {
      if (!K.l || v !== K.l.key) return '';
      const s = K.l.cmd === 'tl' ? st.tl[v] : K.l.cmd === 'sa' ? st.lamps[v] : 1,
        u = /230 V/.test(L0) ? 1 : 0;
      K.eout[s ? 1 : 0] = u;
      if (u) return 'La phase ressort de la commande : le défaut est plus loin, vers la lampe.';
      if (K.l.cmd === 'sa')
        return s
          ? 'Fermé, 230 V à l’entrée et 0 V à la sortie : le contact de l’interrupteur ne se fait plus.'
          : 'Interrupteur ouvert : 0 V à la sortie, c’est normal. Ferme-le et recommence.';
      if (K.l.cmd === 'tl')
        return K.eout[0] === 0 && K.eout[1] === 0
          ? '0 V dans les deux positions, alors qu’il claque : son contact ne se ferme plus.'
          : '0 V : il est peut-être simplement ouvert. Appuie une fois sur un poussoir et recommence.';
      return '0 V dans cette position.';
    }
    if (a === 'eA1') {
      if (!K.l || v !== K.l.key) return '';
      K.eA1 = /230 V/.test(L0) ? 1 : 0;
      return K.eA1
        ? 'La bobine reçoit bien 230 V, et elle ne claque pas : elle est suspecte.'
        : 'La bobine ne reçoit rien : l’ordre se perd avant elle, du côté des poussoirs.';
    }
    if (a === 'ich') {
      const I = powered(st, v) ? circI(st, v) : 0,
        cal = circ(H, v).cal;
      K.ich[v] = I;
      if (!powered(st, v)) return 'Le circuit est coupé : 0 A, forcément.';
      if (v === 'C10' && ceClosed(st))
        return I > 5
          ? `${f1(I)} A : le ballon chauffe. C’est bien de l’ordre de marche que vient la panne.`
          : '0 A : aucun courant ne passe dans le ballon.';
      return I > cal
        ? `Au-dessus du calibre de ${cal} A : ça finira par couper.`
        : `Sous le calibre de ${cal} A : ce courant est normal.`;
    }
    if (a === 'ifu') {
      const r = /: ([\d,]+) (mA|A)/.exec(L0),
        mA = r ? parseFloat(r[1].replace(',', '.')) * (r[2] === 'A' ? 1000 : 1) : 0;
      K.ifu[v] = mA;
      return mA > 500
        ? 'Énorme : le courant qui part ne revient pas par ce circuit. Le neutre est raccordé ailleurs.'
        : mA >= 10
          ? `${f1(mA)} mA de fuite, alors qu’un 30 mA peut couper dès 15 mA. On approche de la limite.`
          : mA
            ? 'Une petite fuite normale : l’électronique en laisse toujours passer un peu.'
            : 'Aucune fuite mesurée ici pour l’instant.';
    }
    if (a === 'cjb') {
      const ok = /: 230 V/.test(L0);
      if (st.night) K.cjb = ok ? 1 : 0;
      return st.night
        ? ok
          ? 'L’ordre arrive bien à la bobine.'
          : 'On est en heures creuses, et la bobine ne reçoit rien : l’ordre du compteur n’arrive pas.'
        : 'En heures pleines, 0 V est normal. Attends les heures creuses pour conclure.';
    }
    if (a === 'cjs') {
      const ok = /: 230 V/.test(L0);
      if (ceClosed(st)) K.cjs = ok ? 1 : 0;
      return ok
        ? 'Le ballon est alimenté. S’il ne chauffe pas, le défaut est dedans.'
        : ceClosed(st)
          ? 'Contacteur fermé, mais rien au ballon.'
          : 'Le contacteur est ouvert : 0 V est normal.';
    }
    if (a === 'ctrl') {
      if (v !== K.i) return /Conforme/.test(L0) ? 'Il a coupé entre 15 et 30 mA : il protège.' : '';
      K.ctrl = /défectueux/.test(L0) ? 0 : /Conforme/.test(L0) ? 1 : K.ctrl;
      return K.ctrl === 0
        ? 'Même avec un vrai courant de défaut, il ne coupe pas : il est à remplacer.'
        : 'Il protège.';
    }
    if (/^Stop/.test(L0)) return '';
    if (a === 'rln') {
      if (/COURT-CIRCUIT/.test(L0)) {
        K.rln[v] = 0;
        return 'Presque 0 Ω entre phase et neutre, appareils débranchés : ils se touchent quelque part dans la ligne.';
      }
      if (/OL/.test(L0)) K.rln[v] = 1;
      return /OL/.test(L0)
        ? 'Infinie : phase et neutre ne se touchent pas. Le câble n’est pas en court-circuit.'
        : 'Débranche les appareils, sinon tu mesures leur résistance.';
    }
    if (a === 'iso') {
      const bad = /N \/ PE ≈ 0/.test(L0) ? 'npe' : /L \/ N/.test(L0) ? 'cc' : /défaut/.test(L0) ? 'bas' : '';
      K.iso[v] = bad || 'ok';
      return bad === 'npe'
        ? 'La phase est bien isolée, mais le neutre touche la terre : dès qu’un courant circule, une partie part par la terre.'
        : bad === 'cc'
          ? 'Phase et neutre se touchent.'
          : bad
            ? 'Beaucoup trop bas : il faut au moins 0,5 MΩ. Le courant fuit vers la terre sur cette ligne.'
            : 'Excellent : la ligne est saine. La fuite ne vient pas du câble.';
    }
    if (a === 'cpe') {
      K.cpe[v] = /coupé/.test(L0) ? 0 : 1;
      return K.cpe[v]
        ? 'La terre arrive partout sur ce circuit.'
        : 'La terre est coupée : si un appareil fuit, le courant passe par la personne qui le touche.';
    }
    if (a === 'cnav') {
      if (!K.l || v !== K.l.c) return '';
      const li = st.log.filter(l => l.m.startsWith(K.l.n) && /navette|poussoirs/.test(l.m))[0],
        ol = li && /OL/.test(li.m);
      K.nav[v] = ol ? 0 : 1;
      return ol ? 'OL : ce chemin est coupé.' : 'Tous les contacts et tous les fils passent.';
    }
    if (a === 'rbob') {
      K.rbob = /coupée/.test(L0) ? 0 : 1;
      return K.rbob
        ? 'Environ 1 kΩ : la bobine est bonne.'
        : 'OL : le fil de la bobine est coupé. Le télérupteur est à remplacer.';
    }
    if (a === 'rce') {
      K.rce = 1;
      return /chauffant coupé/.test(L0)
        ? 'La résistance est coupée (OL au lieu d’environ 22 Ω) : elle ne peut plus chauffer.'
        : /déclenché/.test(L0)
          ? 'Le thermostat de sécurité a coupé, sûrement parce que l’eau est montée trop haut.'
          : 'Résistance et thermostat sont bons.';
    }
  }
  return '';
}

/** La prochaine chose à faire, d'après ce qu'on sait. */
function chefPas(st, K) {
  const { H } = st,
    pas = (ph, t, p, go) => ({ ph, t, p, go }),
    fin = p => ({ ph: 4, fin: 1, t: 'Tu as de quoi conclure', p, go: { fin: 1 } }),
    nC = id => chefC(H, id),
    app = k => H.apps[k],
    ici = (ph, t, p, o, a) => pas(ph, t, p, { t: /^[apl]:/.test(o) || o === 'sens' ? 'mai' : 'tab', o, a });
  // 0. le danger passe avant tout
  if (K.sym === 'pique' && st.apps[K.a].plug && !K.v[K.c + ':' + K.p])
    return ici(
      0,
      `Fais débrancher ${chefEn(appLe(app(K.a)))}, tout de suite`,
      'Un appareil qui picote a sa carcasse sous tension. On écarte le danger avant de poser des questions.',
      'a:' + K.a,
      'doX|plug:' + K.a
    );
  // 1. écouter
  const Q = CHEF_Q[K.sym],
    pos = Q.filter(q => K.q[q[0]]).length;
  if (pos < 2 && K.n < 2) {
    const q = Q.find(z => !K.q[z[0]]);
    return pas(0, pos ? 'Encore une question au client' : 'Commence par écouter le client', q[1], {
      t: 'cli',
      q: q[0]
    });
  }
  // 2. observer
  if (K.sym === 'tout' && !K.cpt)
    return ici(
      1,
      'Regarde l’écran du compteur',
      'Toute la maison est coupée : on part de l’arrivée du courant.',
      'cpt'
    );
  if (!K.lu && K.n < 3 && K.sym !== 'tout')
    return pas(
      1,
      'Lis le tableau : qu’est-ce qui est tombé ?',
      'Ce qui a coupé te dit déjà quel genre de panne tu cherches.',
      { t: 'tab', lu: 1 }
    );

  if (K.insp) return fin(K.preuve || 'Tu as vu le défaut de tes yeux.');
  /** Remet un circuit sous tension : ce qui manque, dans l'ordre. */
  const leve = (c, ph, t, p) => {
    const C = circ(H, c);
    if (st.consAll)
      return ici(
        ph,
        'Déconsigne le tableau',
        'Tu as fini d’y travailler : on remet en service.',
        'agcp',
        'doA|consall'
      );
    if (!st.agcp || st.linkyCut)
      return ici(
        ph,
        'Relève le disjoncteur général',
        'Il faut du courant pour faire l’essai.',
        'agcp',
        'doA|agcp1'
      );
    if (st.cons[c])
      return ici(
        ph,
        `Déconsigne ${c}`,
        'La mesure est faite. On retire le cadenas pour continuer.',
        'c:' + c,
        'doA|dec:' + c
      );
    if (!st.ids[C.idr]) {
      // tout est débranché, ou l'appareil suspect l'est : on peut relever directement
      if (st.brk[c] && K.D.includes(C.idr) && chefBr(st, c).length && !(K.app && !st.apps[K.app].plug))
        return ici(ph, `Baisse ${c}`, `Sinon ${C.idr} retombera aussitôt.`, 'c:' + c, 'doA|brk:' + c);
      return ici(
        ph,
        `Relève ${C.idr}`,
        st.brk[c] && !chefBr(st, c).length && K.cc === c
          ? `${c} est vide. Si ${C.idr} tient, le câble est bon : le coupable est un appareil.`
          : 'Rien n’est alimenté en dessous tant qu’il est tombé.',
        'id:' + C.idr,
        'doA|idr:' + C.idr
      );
    }
    if (!st.brk[c]) return ici(ph, t || `Relève ${c}`, p || 'Un essai, un seul.', 'c:' + c, 'doA|brk:' + c);
    return null;
  };
  /** Rebrancher les appareils un par un */
  const unParUn = c => {
    const l = leve(c, 2);
    if (l) return l;
    const L = Object.values(H.apps)
        .filter(a => a.c === c && !a.fixed && a.key !== K.app)
        .sort((a, b) => st.apps[b.key].on - st.apps[a.key].on || b.w - a.w),
      n = L.find(a => !st.apps[a.key].plug || !st.apps[a.key].on);
    if (!n) return null;
    return st.apps[n.key].plug
      ? ici(
          2,
          `Mets ${chefEn(appLe(n))} en marche`,
          'Un appareil à la fois : celui qui fait tomber est le coupable.',
          'a:' + n.key,
          'doX|on:' + n.key
        )
      : ici(
          2,
          `Rebranche ${chefEn(appLe(n))}`,
          'Un appareil à la fois : celui qui fait tomber est le coupable.',
          'a:' + n.key,
          'doX|plug:' + n.key
        );
  };
  const debranche = c =>
    ici(
      2,
      `Débranche tout ce qui est sur ${c}`,
      'La question à trancher : le câble, ou un appareil ?',
      'c:' + c,
      'libre|deb'
    );
  const mesureV = (o, c, p, t, w) => ici(3, t, w, o, 'doM|v');
  const objP = (c, p) => {
    const a = Object.values(H.apps).find(q => q.c === c && q.p === p);
    return a ? 'a:' + a.key : lampOf(H, c, p) ? 'l:' + lampOf(H, c, p).key : `p:${c}:${p}`;
  };

  // ------------------------------------------------------------ tout est coupé
  if (K.sym === 'tout') {
    if (K.noir) {
      if (!K.q.voisins)
        return pas(
          3,
          'Demande si les voisins ont du courant',
          'C’est la question qui sépare une panne chez le client d’une panne dans la rue.',
          { t: 'cli', q: 'voisins' }
        );
      return fin(
        'Compteur éteint, disjoncteur général levé, voisins coupés : le courant n’arrive pas jusqu’à la maison.'
      );
    }
    if (K.rev)
      return fin(
        'Le compteur affichait un dépassement, et tout revient quand on demande moins de puissance.'
      );
    const gros = Object.values(H.apps)
        .filter(a => st.apps[a.key].on && st.apps[a.key].plug && a.w >= 1000)
        .sort((a, b) => b.w - a.w),
      w = gros.reduce((s, a) => s + a.w, 0);
    if (gros.length && w > H.kva * 800)
      return ici(
        2,
        `Arrête ${chefEn(appLe(gros[0]))}`,
        `Les gros appareils en marche demandent ${dNum(w)} W, pour un abonnement de ${H.kva} kVA.`,
        'a:' + gros[0].key,
        'doX|on:' + gros[0].key
      );
    return ici(
      2,
      'Relève le disjoncteur général',
      'Avec moins de puissance demandée, le compteur doit accepter.',
      'agcp',
      'doA|agcp1'
    );
  }
  // ------------------------------------------------------------ le bouton T ne répond pas
  if (K.sym === 'test') {
    const i = K.i;
    if (K.ctrl === 0) return fin('Ni le bouton T, ni le contrôleur ne le font déclencher.');
    if (!st.ids[i])
      return ici(2, `Relève ${i}`, 'Il doit être levé pour l’essai.', 'id:' + i, 'doA|idr:' + i);
    if (K.T == null)
      return ici(
        2,
        `Appuie sur le bouton T de ${i}`,
        'On refait toujours l’essai du client soi-même.',
        'id:' + i,
        'doA|idt:' + i
      );
    return ici(
      3,
      'Vérifie-le au contrôleur de différentiel',
      'Le contrôleur envoie un vrai courant de fuite et mesure à combien il coupe.',
      'id:' + i,
      'doM|ctrl'
    );
  }
  // ------------------------------------------------------------ un disjoncteur est tombé
  if (K.sym === 'disj') {
    const c = K.B[0],
      z = K.saut[c];
    if (z && !z.inst)
      return fin(
        z.I > circ(H, c).cal
          ? `Il coupe au bout de quelques minutes, avec ${f1(z.I)} A pour un calibre de ${circ(H, c).cal} A.`
          : `Il coupe avec ${f1(z.I)} A seulement, pour un calibre de ${circ(H, c).cal} A.`
      );
    if (K.app && K.vide[c] === 1)
      return fin(`À vide, la ligne tient. Avec ${chefEn(appLe(app(K.app)))}, elle claque tout de suite.`);
    if (K.vide[c] === 0) {
      if (K.rln[c] === 0)
        return fin('Il saute même à vide, et il y a presque 0 Ω entre phase et neutre dans la ligne.');
      return ici(
        3,
        `Mesure entre phase et neutre de ${c}, hors tension`,
        'Si tu trouves presque 0 Ω, les deux fils se touchent. On consigne d’abord.',
        'c:' + c,
        'doM|rln'
      );
    }
    if (K.vide[c] == null) {
      if (chefBr(st, c).length) return debranche(c);
      const l = leve(
        c,
        2,
        `Réarme ${nC(c)}, une seule fois`,
        'S’il tient, le câble est bon. S’il retombe, on ne force pas.'
      );
      if (l) return l;
    }
    return (
      unParUn(c) ||
      fin('Tout est rebranché et rien ne tombe. Reprends tes notes : dans quelles conditions ça coupait ?')
    );
  }
  // ------------------------------------------------------------ un différentiel est tombé
  if (K.sym === 'id') {
    const mort = K.D.find(i => K.bas[i] === 0);
    if (mort)
      return fin(`${mort} retombe avec tous ses disjoncteurs baissés : aucun circuit n’est en cause.`);
    const c = K.cc;
    if (!c) {
      if (st.consAll || !st.agcp) return leve(H.C[0].id, 2);
      for (const i of K.D) {
        if (st.ids[i]) continue;
        const haut = H.C.filter(q => q.idr === i && st.brk[q.id] && !st.cons[q.id]);
        if (haut.length)
          return ici(
            2,
            `Baisse tous les disjoncteurs de la rangée ${i}`,
            'On repart de zéro : si la fuite vient d’un circuit, elle disparaît.',
            'id:' + i,
            'doA|idall:' + i
          );
        return ici(
          2,
          `Relève ${i}`,
          'S’il tient à vide, il est bon : la fuite est sur un de ses circuits.',
          'id:' + i,
          'doA|idr:' + i
        );
      }
      const n = H.C.filter(q => K.D.includes(q.idr)).find(q => !st.brk[q.id] && !st.cons[q.id]);
      if (n)
        return ici(
          2,
          `Relève ${nC(n.id)}`,
          'Un disjoncteur à la fois. Celui qui fait tomber le différentiel est le coupable.',
          'c:' + n.id,
          'doA|brk:' + n.id
        );
      if (K.nuit0 && !st.night)
        return pas(
          2,
          'Attends les heures creuses',
          'Ça tombe toujours la nuit : il faut se remettre dans les mêmes conditions.',
          { t: 'tab', o: 'nuit' }
        );
      const a = K.app0.map(app).find(q => !st.apps[q.key].on || !st.apps[q.key].plug);
      if (a)
        return ici(
          2,
          `Remets ${chefEn(appLe(a))} en marche`,
          'Rien ne tombe : il faut retrouver les conditions du client.',
          'a:' + a.key,
          st.apps[a.key].plug ? 'doX|on:' + a.key : 'doX|plug:' + a.key
        );
      return ici(2, 'Regarde, sens, écoute partout', 'Tout tient pour l’instant. Cherche un indice.', 'sens');
    }
    const isole = t => ici(3, `Mesure l’isolement de ${nC(c)}`, t, 'c:' + c, 'doM|iso'),
      iso = K.iso[c];
    if (iso === 'npe') return fin(`${c} fait tomber le différentiel, et son neutre touche la terre.`);
    if (iso === 'bas')
      return fin(`${c} fait tomber le différentiel, et son isolement est bien en dessous de 0,5 MΩ.`);
    if (K.deux) {
      if (!iso)
        return isole(
          'Deux différentiels à la fois : on vérifie d’abord que ce n’est pas une fuite ordinaire.'
        );
      return ici(
        3,
        'Ouvre le tableau et suis les neutres',
        'L’isolement est bon : ce n’est pas une fuite. Le neutre est peut-être raccordé sur la mauvaise rangée.',
        'ouvre',
        st.consAll ? 'doX|insptab' : 'doA|consall'
      );
    }
    const amov = Object.values(H.apps).filter(a => a.c === c && !a.fixed);
    if (K.vide[c] == null && !K.app && amov.length) {
      if (chefBr(st, c).length) return debranche(c);
      const l = leve(
        c,
        2,
        `Relève ${c}, à vide`,
        'S’il tient, le câble est bon : le coupable est un appareil.'
      );
      if (l) return l;
    }
    if (K.vide[c] === 0 || !amov.length)
      return isole(
        amov.length
          ? 'Ça tombe même à vide : c’est la ligne qui fuit.'
          : 'Rien à débrancher ici : on mesure la ligne, hors tension.'
      );
    if (!K.app) return unParUn(c) || fin('Rien ne tombe plus. Reprends tes notes.');
    const a = K.app;
    if (K.isoA[a] == null)
      return st.apps[a].plug
        ? ici(
            3,
            `Débranche ${chefEn(appLe(app(a)))}`,
            'On va mesurer son isolement : il doit être débranché.',
            'a:' + a,
            'doX|plug:' + a
          )
        : ici(
            3,
            `Mesure l’isolement ${chefDu(app(a))}`,
            'C’est la mesure qui prouve qu’un appareil laisse fuir le courant.',
            'a:' + a,
            'doX|iso:' + a
          );
    if (K.isoA[a] === 0)
      return fin(`Sans ${chefEn(appLe(app(a)))}, tout tient, et son isolement est beaucoup trop faible.`);
    // l'appareil est sain : plusieurs petites fuites, ou la ligne ?
    const tenaient = amov.filter(q => q.key !== a && K.appOk[q.key]).length;
    if (tenaient >= 2) {
      if (K.ifu[c] >= 10)
        return fin(
          `${f1(K.ifu[c])} mA de fuite avec les autres appareils, et aucun n’est en défaut : les petites fuites s’additionnent.`
        );
      const l = leve(c, 3);
      if (l) return l;
      const n = amov.find(q => q.key !== a && K.appOk[q.key] && !(st.apps[q.key].plug && st.apps[q.key].on));
      if (n)
        return ici(
          3,
          `Remets ${chefEn(appLe(n))} en marche`,
          'On veut mesurer la fuite de tous les appareils ensemble.',
          'a:' + n.key,
          st.apps[n.key].plug ? 'doX|on:' + n.key : 'doX|plug:' + n.key
        );
      return ici(
        3,
        `Mesure le courant de fuite de ${c}`,
        'Cet appareil est sain, et d’autres tenaient avant lui. Et si c’était la somme de toutes les petites fuites ?',
        'c:' + c,
        'doM|ifu'
      );
    }
    if (!iso)
      return isole('L’appareil est sain. Reste la ligne : la phase ou le neutre touche peut-être la terre.');
    return fin('Appareil sain, ligne saine. Reprends tes notes.');
  }
  // ------------------------------------------------------------ des prises mortes
  if (K.sym === 'prises') {
    const c = K.c,
      P = circ(H, c).pts,
      l = leve(c, 2);
    const M = i => K.v[c + ':' + i],
      bon = i => M(i) && M(i).L && M(i).N;
    let lo = -1,
      hi = P.length;
    P.forEach((_, i) => {
      if (!M(i)) return;
      if (bon(i)) lo = Math.max(lo, i);
      else hi = Math.min(hi, i);
    });
    if (hi < P.length && lo === hi - 1) {
      const m = M(hi);
      K.preuve = `« ${P[lo].n} » est bonne, « ${P[hi].n} » ne l’est plus : ${m.L ? 'la phase arrive, pas le neutre' : 'la phase n’arrive pas'}.`;
      if (st.cons[c] || !l)
        return ici(
          3,
          `Consigne ${c} et ouvre « ${P[hi].n} »`,
          'Le défaut est dans la connexion entre la dernière bonne et la première mauvaise.',
          objP(c, hi),
          `doX|insp:${c}:${hi}`
        );
    }
    if (l) return l;
    let i;
    if (K.q.zone && !M(st.t.p)) i = st.t.p;
    else if (hi < P.length && K.q.zone) i = hi - 1;
    else i = Math.max(0, Math.min(P.length - 1, Math.floor((lo + hi) / 2)));
    return mesureV(
      objP(c, i),
      c,
      i,
      `Mesure les tensions à « ${P[i].n} »`,
      M(st.t.p) || lo >= 0 || hi < P.length
        ? 'On resserre : la coupure est entre la dernière prise bonne et la première mauvaise.'
        : K.q.zone
          ? 'C’est la première que le client dit morte. Vérifie-le toi-même.'
          : 'On commence au milieu de la ligne : une seule mesure élimine la moitié des prises.'
    );
  }
  // ------------------------------------------------------------ une prise qui chauffe
  if (K.sym === 'borne') {
    const c = K.c,
      p = K.p,
      o = objP(c, p),
      m = K.v[c + ':' + p];
    if (!K.sens)
      return ici(
        1,
        'Approche-toi : regarde, sens, touche le cache',
        'Une borne qui chauffe se repère au nez et à la main, avant l’appareil de mesure.',
        'sens'
      );
    if (!m)
      return (
        leve(c, 3) ||
        mesureV(
          o,
          c,
          p,
          'Mesure les tensions à cette prise, en bougeant la fiche',
          'Une valeur qui saute trahit un mauvais contact.'
        )
      );
    K.preuve = 'Prise tiède, odeur de brûlé, tension qui saute quand on bouge la fiche.';
    return ici(
      3,
      `Consigne ${c} et ouvre la prise`,
      'On ne laisse pas une borne qui chauffe : il y a un risque de feu.',
      o,
      `doX|insp:${c}:${p}`
    );
  }
  // ------------------------------------------------------------ un appareil qui picote
  if (K.sym === 'pique') {
    const c = K.c,
      m = K.v[c + ':' + K.p],
      o = 'a:' + K.a;
    if (!m)
      return (
        leve(c, 3) ||
        mesureV(
          o,
          c,
          K.p,
          'Mesure les tensions à la prise',
          'Avec une bonne terre, le différentiel aurait coupé. Vérifie qu’elle arrive.'
        )
      );
    if (K.cpe[c] == null)
      return ici(
        3,
        'Mesure la continuité de la terre',
        'Hors tension, on suit le fil vert-jaune du tableau jusqu’à la prise.',
        'c:' + c,
        'doM|cpe'
      );
    if (K.isoA[K.a] == null)
      return st.apps[K.a].plug
        ? ici(
            3,
            `Débranche ${chefEn(appLe(app(K.a)))}`,
            'Il faut le débrancher pour le mesurer.',
            o,
            'doX|plug:' + K.a
          )
        : ici(
            3,
            `Mesure l’isolement ${chefDu(app(K.a))}`,
            'Il y a deux défauts à la fois : la terre, et l’appareil qui fuit.',
            o,
            'doX|iso:' + K.a
          );
    return fin(
      'La terre est coupée avant la prise, et l’appareil fuit dans sa carcasse. Il faut réparer les deux.'
    );
  }
  // ------------------------------------------------------------ une lampe
  if (K.sym === 'lampe') {
    const l = K.l,
      o = 'l:' + l.key,
      lit = lampLit(st, l);
    if (K.nl && K.vue) return fin('Avec une lampe neuve, elle s’allume.');
    const alim = l.cmd === 'tl' && K.eout[0] === 0 && K.eout[1] === 0,
      consigne = st.consAll || st.cons[l.c];
    if (alim)
      return fin(
        'Le télérupteur claque, mais son contact ne laisse rien passer, dans aucune des deux positions.'
      );
    if (l.cmd === 'sa') {
      if (K.eout[1] === 0 && K.ein) return fin('230 V à l’entrée, 0 V à la sortie, interrupteur fermé.');
      const e = leve(l.c, 2);
      if (e) return e;
      if (!st.lamps[l.key])
        return ici(
          2,
          'Mets l’interrupteur sur marche',
          'On fait l’essai soi-même, et on le laisse fermé pour mesurer.',
          o,
          'doX|sa:' + l.key
        );
      if (!K.nl && !/ampoule/.test(st.F.call(H, st.t)))
        return ici(
          2,
          'Mets une lampe neuve',
          'C’est le plus simple et le plus fréquent : on commence toujours par là.',
          o,
          'doX|nl:' + l.key
        );
      if (K.ein == null)
        return ici(
          3,
          'Mesure la phase à l’entrée de l’interrupteur',
          'On suit le courant depuis le tableau : est-ce qu’il arrive jusqu’à la commande ?',
          o,
          'doM|ein'
        );
      if (K.eout[1] == null)
        return ici(
          3,
          'Mesure à la sortie, interrupteur fermé',
          'Si la phase entre et ne ressort pas, c’est l’interrupteur.',
          o,
          'doM|eout'
        );
      return ici(
        2,
        'Mets une lampe neuve',
        'La phase arrive jusqu’au luminaire : il ne reste que la lampe.',
        o,
        'doX|nl:' + l.key
      );
    }
    if (l.cmd === 'vv') {
      const n = Object.keys(K.vv).length,
        ok = Object.values(K.vv).filter(Boolean).length,
        s = st.lamps[l.key];
      if (n >= 4 && ok === 1 && !K.nl) {
        if (K.nav[l.c] === 0) return fin('Une position sur quatre fonctionne, et une navette mesure OL.');
        return ici(
          3,
          'Contrôle la continuité des deux navettes',
          'Hors tension : un fil bon donne presque 0 Ω, un fil coupé donne OL.',
          'c:' + l.c,
          'doM|cnav'
        );
      }
      const e = leve(l.c, 2);
      if (e) return e;
      if (n >= 4 && !ok && !K.nl)
        return ici(
          2,
          'Mets une lampe neuve',
          'Aucune position ne marche : on vérifie la lampe avant de démonter quoi que ce soit.',
          o,
          'doX|nl:' + l.key
        );
      return ici(
        2,
        `Bascule l’interrupteur ${s[0] === s[1] ? 'A' : 'B'}`,
        n < 4
          ? `Essaie les quatre combinaisons. Un va-et-vient sain s’allume dans deux d’entre elles. (${n} sur 4)`
          : 'Avec la lampe neuve, change de position.',
        o,
        `doX|${s[0] === s[1] ? 'vv0' : 'vv1'}:${l.key}`
      );
    }
    // télérupteur
    if (K.nav[l.c] === 0) return fin('Un seul poussoir ne fait rien, et son contact mesure OL.');
    if (K.rbob === 0) return fin('La bobine reçoit 230 V et ne claque pas : elle mesure OL.');
    const B = [0, 1, 2],
      fait = B.filter(i => K.bp[i] != null),
      non = B.filter(i => K.bp[i] === 0);
    if (fait.length === 3 && non.length === 3) {
      if (K.eA1 == null)
        return (
          leve(l.c, 3) ||
          ici(
            3,
            'Mesure la bobine A1-A2 pendant un appui',
            'Est-ce que l’ordre arrive jusqu’au télérupteur ?',
            o,
            'doM|eA1'
          )
        );
      return ici(
        3,
        'Mesure la résistance de la bobine',
        'Elle reçoit 230 V sans claquer. Hors tension, on voit si son fil est coupé.',
        'c:' + l.c,
        'doM|rbob'
      );
    }
    if (fait.length === 3 && non.length)
      return ici(
        3,
        'Contrôle les contacts des poussoirs',
        `Seul le poussoir ${non[0] + 1} ne fait rien : la bobine est donc bonne. Vérifie son contact, hors tension.`,
        'c:' + l.c,
        'doM|cnav'
      );
    const e = leve(l.c, 2);
    if (e) return e;
    if (fait.length < 3) {
      const i = B.find(q => K.bp[q] == null);
      return ici(
        2,
        `Appuie sur le poussoir ${i + 1}, et écoute le tableau`,
        'Un clac, c’est le télérupteur qui bascule. Essaie les trois.',
        o,
        `doX|bp${i}:${l.key}`
      );
    }
    if (K.vue && !K.nl) return fin('Tout fonctionne maintenant. Reprends tes notes.');
    if (!K.nl)
      return ici(
        2,
        'Mets une lampe neuve',
        'Il claque avec tous les poussoirs. On vérifie la lampe avant de toucher au tableau.',
        o,
        'doX|nl:' + l.key
      );
    if (!K.bpNl)
      return ici(
        2,
        'Appuie encore une fois sur un poussoir',
        'Le télérupteur garde sa position : il faut essayer les deux.',
        o,
        'doX|bp0:' + l.key
      );
    const s = st.tl[l.key] ? 1 : 0;
    if (K.eout[s] == null)
      return ici(
        3,
        'Mesure à la sortie du télérupteur',
        'Il claque, la lampe est neuve. Est-ce que la phase ressort de son contact ?',
        o,
        'doM|eout'
      );
    return ici(
      3,
      'Appuie une fois, puis mesure à nouveau',
      'Dans une position il est ouvert, dans l’autre il doit laisser passer 230 V.',
      o,
      'doX|bp0:' + l.key
    );
  }
  // ------------------------------------------------------------ la plaque, le four
  if (K.sym === 'plaque') {
    const m = K.v['C9:0'];
    if (!m)
      return (
        leve('C9', 3) ||
        mesureV(
          'a:plaque',
          'C9',
          0,
          'Mesure les tensions dans la boîte de connexion',
          'Le disjoncteur est levé. Est-ce que le courant arrive jusqu’à la plaque ?'
        )
      );
    K.preuve = 'Disjoncteur levé, mais pas de tension dans la boîte de connexion.';
    return ici(
      3,
      'Consigne C9 et ouvre la boîte',
      'Entre le tableau et la plaque, il n’y a que le câble et cette boîte.',
      'a:plaque',
      'doX|insp:C9:0'
    );
  }
  if (K.sym === 'four') {
    if (K.clock && appHeats(st, app('four')))
      return fin('230 V à la prise, et le four chauffe dès que son horloge est réglée.');
    if (!K.v['C8:0'])
      return (
        leve('C8', 3) ||
        mesureV(
          'a:four',
          'C8',
          0,
          'Mesure les tensions à la prise du four',
          'On sépare le problème : l’alimentation, ou l’appareil ?'
        )
      );
    return ici(
      2,
      'Règle l’horloge du four',
      'L’alimentation est bonne. Après une coupure, beaucoup de fours attendent l’heure avant de chauffer.',
      'a:four',
      'doX|clock'
    );
  }
  // ------------------------------------------------------------ plus d'eau chaude
  if (K.rce) return fin('230 V au ballon, aucun courant, et la mesure hors tension montre ce qui est coupé.');
  if (K.cjb === 0)
    return fin('Il chauffe en marche forcée, mais en heures creuses l’ordre n’arrive pas à la bobine.');
  const e = leve('C10', 2);
  if (K.ich.C10 == null) {
    if (e) return e;
    if (!ceClosed(st))
      return ici(
        2,
        'Mets le contacteur jour-nuit sur « I »',
        'On force la marche : si le ballon chauffe, il est bon, et c’est la commande qui est en panne.',
        'cj',
        'doA|cjI'
      );
    return ici(
      3,
      'Mesure le courant du ballon à la pince',
      '2 400 W sous 230 V, ça doit donner environ 10 A.',
      'c:C10',
      'doM|ich'
    );
  }
  if (K.ich.C10 > 5) {
    if (st.ceMode !== 'A')
      return ici(
        3,
        'Remets le contacteur sur « Auto »',
        'Le ballon est bon. On vérifie maintenant l’ordre des heures creuses.',
        'cj',
        'doA|cjA'
      );
    if (!st.night)
      return pas(3, 'Attends les heures creuses', 'L’ordre n’est envoyé qu’à partir de cette heure-là.', {
        t: 'tab',
        o: 'nuit'
      });
    return ici(
      3,
      'Mesure la tension sur la bobine du contacteur',
      'En heures creuses, elle doit recevoir 230 V.',
      'cj',
      'doM|cjb'
    );
  }
  if (K.cjs == null)
    return (
      e ||
      ici(
        3,
        'Mesure la tension aux bornes du ballon',
        'Aucun courant : est-ce que la tension arrive ?',
        'cj',
        'doM|cjs'
      )
    );
  return ici(
    3,
    'Mesure la résistance et le thermostat, hors tension',
    '230 V arrivent et rien ne passe : quelque chose est coupé dans le ballon.',
    'c:C10',
    'doM|rce'
  );
}
/** Lire le tableau : les réponses possibles et la bonne. */
const CHEF_LU = [
  ['rien', 'Rien du tout'],
  ['disj', 'Un petit disjoncteur'],
  ['id', 'Un différentiel'],
  ['deux', 'Deux différentiels']
];
const chefLu = (st, K) => (K.D.length > 1 ? 'deux' : K.D.length ? 'id' : K.B.length ? 'disj' : 'rien');
const CHEF_LU_X = {
  rien: 'Rien n’a sauté : ce n’est ni un court-circuit, ni une grosse fuite. On cherche une coupure, un mauvais contact ou un appareil en panne.',
  disj: 'Un disjoncteur coupe quand il y a trop de courant : une surcharge, ou un court-circuit. La panne est sur ce circuit.',
  id: 'Un différentiel coupe quand du courant fuit vers la terre. Il faut trouver lequel de ses circuits.',
  deux: 'Deux à la fois, c’est rare avec une simple fuite. Pense au neutre : il revient peut-être par la mauvaise rangée.'
};

/**
 * Bac à sable — étapes qui se cochent toutes seules et défis
 *
 * BAC_OBS : pour chaque expérience guidée, une entrée par étape (même ordre que « obs ») :
 *  - t : ce que « Montre-moi » entoure (appareil 'Q', borne 'Q.L', fil 'Q.L~S.L') ;
 *  - u : l'outil à prendre ('wire', 'touch', 'strip', 'V' ou 'A' pour le multimètre, 'an' pour ✓) ;
 *  - f : condition vérifiée dans la simulation ; absente = étape de lecture, à valider soi-même ;
 *  - all : si cette étape est réussie, les précédentes le sont forcément aussi.
 * BAC_DEFIS : un objectif, un plan vide, et la simulation qui juge. Rien n'est écrit à l'avance :
 * la réussite est constatée sur les tensions, les courants et les déclenchements calculés.
 *
 * x : { sim, B, h (ce qui s'est passé depuis l'ouverture), on, lit, st, plug, p, w, wf, mv, ma, tch, trip, ds }
 */
const bacEvery = (B, f) => B.wires.every(f);

const BAC_OBS = {
  allumage: [
    { t: ['Q', 'S'], f: x => x.lit('E') },
    { t: ['E.L', 'E.N', 'E.PE'], u: 'V', f: x => x.mv('E.L', 'E.N') && x.mv('E.L', 'E.PE') },
    { t: ['S.1', 'S'], u: 'touch', f: x => x.tch('S.1') >= 2 },
    { t: ['S.1~E.L'], u: 'A', f: x => x.ma('S.1', 'E.L', 0.1) }
  ],
  cc: [
    { t: ['Q', 'P'], f: x => x.trip('Q', 'cc') },
    { t: ['Q'], u: 'jr', f: x => x.trip('Q', 'cc') && x.h.jr },
    {
      t: ['P.L', 'P.N'],
      u: 'wire',
      f: x => x.h.trips.some(t => t.id === 'Q' && t.ws.has('P.L~P.N'))
    },
    { t: ['Q.L~P.L', 'Q.N~P.N'], f: x => x.h.trips.some(t => t.id === 'Q' && t.len >= 100) }
  ],
  surcharge: [
    { t: ['Q'], f: x => x.on && x.sim.srcI('Q') > 15 },
    { t: ['P3'], f: x => x.sim.srcI('Q') > 18.1 || x.trip('Q', 'surcharge') },
    { t: ['Q'], f: x => x.trip('Q', 'surcharge') },
    { t: ['Q.L~P1.L'], u: 'A', f: x => x.ma('Q.L', 'P1.L', 1) }
  ],
  defaut: [
    { t: ['Q', 'P'], f: x => x.h.on && x.plug('P') === 'fuite' },
    { t: ['Q'], f: x => x.trip(null, 'dd') },
    { t: ['P'], u: 'touch', f: x => x.trip(null, 'dd') && x.tch('P.PE') }
  ],
  sansterre: [
    { t: ['Q'], f: x => x.lit('P') },
    { t: ['P.PE', 'Q.PE'], u: 'V', f: x => x.mv('P.PE', 'Q.PE') },
    { t: ['P'], u: 'touch', f: x => x.tch('P.PE', 10) },
    {
      t: ['P.PE', 'Q.PE'],
      u: 'wire',
      f: x => x.h.trips.some(t => t.kind === 'dd' && t.ws.has('P.PE~Q.PE'))
    }
  ],
  sansdiff: [
    { t: ['Q', 'P'], u: 'touch', f: x => x.tch('P.PE', 30) },
    { t: ['Q.L~P.L'], u: 'A' },
    { t: ['Q'], f: x => x.p('Q').idg !== 'none' && x.trip(null, 'dd') }
  ],
  neutre: [
    { t: ['Q', 'S'], f: x => x.h.lit.E && x.h.unlit.E },
    { t: ['S', 'E'], f: x => x.on && !x.st('S') && x.h.lit.E },
    { t: ['E.N'], u: 'touch', f: x => x.tch('E.N', 10) },
    {
      t: ['S', 'E'],
      u: 'wire',
      f: x => x.w('Q.L', 'S.L') && x.w('S.1', 'E.L') && x.w('E.N', 'Q.N')
    }
  ],
  longueur: [
    {
      t: ['P.L', 'P.N'],
      u: 'V',
      f: x =>
        x.h.meas.some(
          m => m.m === 'V' && m.v > 100 && m.v < 229 && m.a.startsWith('P.') && m.b.startsWith('P.')
        )
    },
    { t: ['Q.L~P.L'], u: 'A', f: x => x.h.meas.some(m => m.m === 'A' && m.v > 1) },
    { t: ['P'], f: x => x.trip('Q') },
    {
      t: ['Q.L~P.L', 'Q.N~P.N', 'Q.PE~P.PE'],
      f: x => B3(x) && (bacEvery(x.B, w => w.s >= 2.5) || bacEvery(x.B, w => w.len <= 25))
    }
  ],
  serrage: [
    { t: ['Q', 'P.L'], f: x => x.on && x.lit('P') && x.sim.srcI('Q') > 1 },
    { t: ['Q'] },
    { t: ['Q.L~P.L'], u: 'strip', f: x => B3(x) && bacEvery(x.B, w => w.ea === 'ok' && w.eb === 'ok') }
  ],
  calibre: [
    { t: ['Q'], f: x => x.on && x.sim.srcI('Q') > 16 },
    { t: ['Q.L~P1.L'], u: 'A' },
    { t: ['Q'], f: x => x.p('Q').In <= 16 && x.trip('Q', 'surcharge') }
  ],
  reparer: [
    { t: ['Q'], f: x => x.h.on && !x.on },
    { t: ['S', 'E'], u: 'strip', f: x => bacEvery(x.B, w => w.ea !== 'coupe' && w.eb !== 'coupe') },
    {
      t: ['W'],
      f: x => x.B.wires.reduce((n, w) => n + (w.a.d === 'W') + (w.b.d === 'W'), 0) >= 2
    },
    { t: ['Q', 'S'], f: x => x.lit('E'), all: true }
  ],
  prises: [
    { t: ['Q'], u: 'an', f: x => x.h.ans.length },
    { t: ['P8'], u: 'an', f: x => x.h.ans.some(a => a.np >= 9) },
    { t: ['Q'], u: 'an', f: x => x.h.ans.some(a => a.In.Q === 20) },
    { t: ['Q.L~P1.L'], u: 'A', f: x => x.ma('Q.L', 'P1.L', 1) }
  ],
  plaque: [
    { t: ['Q'], f: x => x.trip('Q', 'surcharge') },
    { t: ['Q'], f: x => x.p('Q').In === 32 && x.on && x.sim.srcI('Q') > 20 },
    { t: ['Q.L~K.L', 'Q.N~K.N', 'Q.PE~K.PE'], f: x => B3(x) && bacEvery(x.B, w => w.s >= 6) },
    { t: ['K'], u: 'an', f: x => x.h.ans.some(a => a.minS >= 6) }
  ],
  vmc: [
    { t: ['Q'], f: x => x.h.mot.V && x.h.mot.V[1] },
    { t: ['S'], f: x => x.h.mot.V && x.h.mot.V[2] },
    { t: ['V.V1', 'V.V2'], u: 'wire', f: x => x.h.mot.V && x.h.mot.V[3] },
    { t: ['Q'] }
  ],
  filpilote: [
    { t: ['Q'], f: x => x.h.lit.R1 && x.h.lit.R2 },
    { t: ['PG'], f: x => Object.keys(x.h.st.PG || {}).length >= 3 },
    { t: ['R1.FP~R2.FP'], f: x => x.h.on && (!x.nw('R1.FP') || !x.nw('R2.FP')) },
    { t: ['R2'], u: 'an', f: x => x.h.ans.some(a => a.nr >= 3) }
  ],
  tableau: [
    { t: ['A', 'S'], f: x => x.lit('E') },
    { t: ['P', 'I'], f: x => x.trip('I', 'dd') },
    { t: ['P', 'D2'], f: x => x.trip('D2', 'cc') },
    { t: ['I'], u: 'an', f: x => x.h.ans.length }
  ],
  sonnette: [
    { t: ['Q', 'BP'], f: x => x.h.lit.C },
    { t: ['T.S1', 'T.S2'], u: 'V', f: x => x.mv('T.S1', 'T.S2') },
    { t: ['T.S1'], u: 'touch', f: x => x.h.on && x.tch('T.S1') },
    { t: ['C', 'Q'], f: x => x.sim.S.burnt.C }
  ],
  spots: [
    { t: ['Q'], f: x => x.h.lit.S1 && x.h.lit.S2 && x.h.lit.S3 },
    { t: ['S3', 'T'], f: x => x.ds('lbt').length >= 4 && x.sim.S.burnt.T },
    { t: ['T.S1~S1.1'], u: 'A', f: x => x.h.meas.some(m => m.m === 'A' && m.v > 3) },
    { t: ['S3', 'Q'], f: x => x.ds('lbt').some(d => x.sim.S.burnt[d.id]) }
  ],
  pile: [
    {
      t: ['S', 'B.+', 'B.-'],
      u: 'V',
      f: x => x.h.lit.L1 && x.h.meas.filter(m => m.m === 'V' && m.a[0] === 'B' && m.b[0] === 'B').length >= 2
    },
    { t: ['L1'], f: x => x.ds('lbt').filter(d => x.lit(d.id)).length >= 2 },
    { t: ['B.+', 'B.-'], u: 'wire', f: x => x.sim.S.hum.B },
    { t: ['L1'], f: x => x.ds('lbt').some(d => x.sim.S.burnt[d.id]) }
  ],
  vv: [
    { t: ['Q.L', 'S1.C'], u: 'wire', f: x => x.w('Q.L', 'S1.C') },
    {
      t: ['S1.1', 'S1.2', 'S2.1', 'S2.2'],
      u: 'wire',
      f: x => (x.w('S1.1', 'S2.1') && x.w('S1.2', 'S2.2')) || (x.w('S1.1', 'S2.2') && x.w('S1.2', 'S2.1'))
    },
    {
      t: ['S2.C', 'E.L', 'E.N', 'E.PE'],
      u: 'wire',
      f: x => x.w('S2.C', 'E.L') && x.w('E.N', 'Q.N') && x.w('E.PE', 'Q.PE')
    },
    { t: ['S1', 'S2'], u: 'an', f: x => x.h.cmd['S1>E'] && x.h.cmd['S2>E'] && x.h.ans.length, all: true }
  ],
  telerupteur: [
    { t: ['B1', 'B2', 'TL.A1', 'TL.A2'], u: 'wire', f: x => x.h.coil.TL },
    { t: ['TL.1', 'TL.2', 'E1', 'E2'], u: 'wire', f: x => x.h.lit.E1 && x.h.lit.E2 },
    { t: ['B1', 'B2'], u: 'an', f: x => x.h.cmd['B1>E1'] && x.h.cmd['B2>E1'] && x.h.ans.length, all: true }
  ],
  etoile: [
    { t: ['Q'], f: x => x.on },
    { t: ['M.W2', 'M.U2', 'M.V2'], u: 'wire', f: x => x.h.mot.M && (x.h.mot.M[1] || x.h.mot.M[-1]) },
    { t: ['Q.L1~M.U1', 'Q.L2~M.V1'], f: x => x.h.mot.M && x.h.mot.M[1] && x.h.mot.M[-1] },
    { t: ['Q.L1~M.U1'], f: x => x.h.mot.M && x.h.mot.M[3] }
  ],
  pv: [
    { t: ['Q', 'O'], f: x => x.on && x.lit('O') },
    { t: ['Q'], f: x => x.h.prod },
    { t: ['Q'], f: x => x.h.prod && !x.on && x.st('O') }
  ]
};
// les trois fils d'origine (phase, neutre, terre) sont toujours là
function B3(x) {
  return x.B.wires.length >= 3;
}

// ---------- défis ----------
const bacCmdBoth = (x, tys) => {
  const o = {};
  for (const [k, s] of Object.entries(x.h.cmd)) {
    const [a, b] = k.split('>'),
      d = x.B.devs.find(q => q.id === a);
    if (d && tys.includes(d.ty) && s[0] && s[1]) (o[b] = o[b] || new Set()).add(a);
  }
  return Math.max(0, ...Object.values(o).map(s => s.size));
};
// ex : une ou deux phrases qui disent ce que la simulation doit constater · net : ✓ sans erreur demandé en plus
const BAC_DEFIS = [
  {
    id: 'd1',
    g: 'Éclairage',
    t: 'Allume et éteins',
    d: 'Une lampe 230 V qui s’allume et s’éteint avec un interrupteur.',
    net: true,
    ind: [
      'Il faut une arrivée 230 V, un interrupteur et un point lumineux.',
      'La phase passe par l’interrupteur ; le neutre et la terre vont directement à la lampe.'
    ],
    ret: 'C’est le simple allumage : l’interrupteur coupe la phase, jamais le neutre.',
    f: x => bacCmdBoth(x, ['sw', 'sw2']) >= 1
  },
  {
    id: 'd2',
    g: 'Éclairage',
    t: 'Deux points de commande',
    d: 'La même lampe se commande depuis deux endroits différents.',
    net: true,
    ind: [
      'Deux va-et-vient, ou deux poussoirs avec un télérupteur : les deux solutions sont valables.',
      'Va-et-vient : phase sur le commun C du premier, deux navettes, retour depuis le commun C du second.'
    ],
    ret: 'Deux points : va-et-vient. À partir de trois points, le télérupteur devient plus simple à câbler.',
    f: x => bacCmdBoth(x, ['vv', 'perm']) >= 2 || bacCmdBoth(x, ['bp']) >= 2
  },
  {
    id: 'd3',
    g: 'Éclairage',
    t: 'Trois points de commande',
    d: 'Une lampe, trois commandes indépendantes : couloir, escalier, palier.',
    net: true,
    ind: [
      'Avec des interrupteurs : deux va-et-vient et un permutateur entre les deux.',
      'Avec des poussoirs : ils se montent en parallèle et pilotent la bobine d’un télérupteur.'
    ],
    ret: 'Un poussoir de plus sur un télérupteur, c’est deux fils en parallèle : on peut en ajouter autant qu’on veut.',
    f: x => bacCmdBoth(x, ['vv', 'perm']) >= 3 || bacCmdBoth(x, ['bp']) >= 3
  },
  {
    id: 'd4',
    g: 'Éclairage',
    t: 'La cage d’escalier',
    d: 'Un appui sur un poussoir allume la lampe, et elle s’éteint toute seule.',
    net: true,
    ind: [
      'L’appareil qu’il te faut est une minuterie.',
      'Phase et neutre sur L et N de la minuterie, le poussoir entre la phase et BP, la lampe entre S et le neutre.'
    ],
    ret: 'La minuterie ferme son contact à chaque appui, puis compte. Sa durée se règle dans sa fiche.',
    f: x => x.h.mOff
  },
  {
    id: 'd5',
    g: 'Comprendre',
    t: 'Deux lampes en série',
    d: 'Fais partager les 230 V à deux lampes identiques : environ 115 V chacune.',
    ind: [
      'En série, le courant sort de la première lampe pour entrer dans la seconde.',
      'Phase sur L de la première ; son N va sur le L de la seconde ; le N de la seconde rejoint le neutre.'
    ],
    ret: 'En série, la tension se partage et les lampes éclairent faiblement. C’est pour cela que les récepteurs d’un logement sont tous en parallèle.',
    f: x => x.on && x.ds('lamp').filter(d => Math.abs(x.V(d.id + '.L', d.id + '.N') - 115) < 8).length >= 2
  },
  {
    id: 'd6',
    g: 'Comprendre',
    t: 'Trop de chute de tension',
    d: 'Un appareil en marche qui perd plus de 5 % de sa tension dans les fils.',
    ind: [
      'La chute de tension augmente avec la longueur du fil et avec le courant, et baisse avec la section.',
      'Alimente un radiateur sur une prise, puis allonge les fils dans leur fiche (100 m, 1,5 mm²).'
    ],
    ret: 'Limites de la NF C 15-100 : 3 % pour l’éclairage, 5 % pour les autres usages. On augmente la section quand le circuit est long.',
    f: x =>
      x.on &&
      ['prise', 'rec', 'ce', 'rad'].some(ty =>
        x.ds(ty).some(d => {
          const U = x.V(d.id + '.L', d.id + '.N');
          return x.lit(d.id) && x.sim.R && U > 120 && U < 0.95 * 230 && x.I(d) > 0.5;
        })
      )
  },
  {
    id: 'd7',
    g: 'Comprendre',
    t: 'Deux piles pour une ampoule',
    d: 'Allume l’ampoule de lampe de poche (3,5 V) avec deux piles de 1,5 V.',
    ind: [
      'Une seule pile de 1,5 V ne suffit pas : il faut additionner les tensions.',
      'Piles en série : le + de l’une rejoint le − de l’autre. Il reste un + et un − libres pour l’ampoule.'
    ],
    ret: 'En série, les tensions des piles s’ajoutent : 1,5 + 1,5 = 3 V. C’est ainsi que sont faites les piles de 4,5 V et de 9 V.',
    f: x =>
      x.ds('pile').filter(d => d.p.E <= 1.5).length >= 2 &&
      !x.ds('pile').some(d => d.p.E > 1.5) &&
      x.ds('lbt').some(d => (d.p.U || 12) <= 3.5 && x.V(d.id + '.1', d.id + '.2') > 2.4)
  },
  {
    id: 'd8',
    g: 'Protections',
    t: 'Fais tomber le 30 mA',
    d: 'Un différentiel doit déclencher, sans court-circuit ni surcharge.',
    ind: [
      'Le différentiel réagit quand une partie du courant part à la terre.',
      'Il existe un lave-linge en défaut à brancher sur une prise… reliée à la terre. Ou touche une borne sous tension.'
    ],
    ret: 'Le différentiel compare ce qui part par la phase et ce qui revient par le neutre. Au-delà de 30 mA d’écart, il coupe.',
    f: x => x.trip(null, 'dd') && !x.trip(null, 'cc') && !x.trip(null, 'surcharge')
  },
  {
    id: 'd9',
    g: 'Protections',
    t: 'Surcharge sans court-circuit',
    d: 'Un disjoncteur doit couper parce que les appareils demandent trop de courant.',
    ind: [
      'Il faut dépasser nettement le calibre : additionne les courants.',
      'Radiateur, bouilloire et aspirateur sur un même circuit de 16 A, ou une plaque sur un petit disjoncteur.'
    ],
    ret: 'C’est le bilame (déclencheur thermique) qui coupe. Il est lent, et d’autant plus rapide que la surcharge est forte.',
    f: x => x.trip(null, 'surcharge') && !x.trip(null, 'cc')
  },
  {
    id: 'd10',
    g: 'Protections',
    t: 'Seul le circuit en défaut coupe',
    d: 'Un court-circuit sur une prise ne doit pas éteindre la lampe de l’autre circuit.',
    ind: [
      'Il faut deux disjoncteurs bipolaires sous une même arrivée, un pour l’éclairage et un pour les prises.',
      'Prends un calibre plus fort en tête (AGCP ou arrivée 45 A) pour qu’il laisse le petit disjoncteur agir.'
    ],
    ret: 'C’est la sélectivité : la protection la plus proche du défaut coupe seule, le reste de l’installation continue.',
    f: x => x.h.trips.some(t => t.kind === 'cc' && t.ty === 'dj' && t.on && t.lamp)
  },
  {
    id: 'd11',
    g: 'Très basse tension',
    t: 'Un spot 12 V sur le réseau',
    d: 'Fais briller un spot 12 V à partir du 230 V, sans le griller.',
    ind: [
      'Entre le 230 V et le spot, il manque un appareil qui abaisse la tension.',
      'Transformateur de sécurité 230/12 V : le primaire L-N côté réseau, le secondaire S1-S2 côté spot.'
    ],
    ret: 'Le transformateur de sécurité abaisse la tension et isole le secondaire du réseau.',
    f: x =>
      x.ds('trf').length &&
      x.ds('lbt').some(d => {
        const U = x.V(d.id + '.1', d.id + '.2');
        return (d.p.U || 12) === 12 && U > 10.5 && U < 13.5;
      })
  },
  {
    id: 'd12',
    g: 'Très basse tension',
    t: 'Toucher sans danger',
    d: 'Touche une borne sous tension d’un transformateur de sécurité sans rien ressentir.',
    ind: [
      'Alimente un transformateur de sécurité, puis prends l’outil Toucher.',
      'Touche S1 ou S2, jamais L.'
    ],
    ret: 'Le secondaire est isolé du réseau et de la terre, à très basse tension (TBTS) : aucun courant ne traverse le corps.',
    f: x =>
      x.h.touch.some(t => {
        const [id, k] = t.n.split('.'),
          d = x.B.devs.find(q => q.id === id);
        return d && d.ty === 'trf' && /^S[12]$/.test(k) && t.mA < 0.5 && t.U2 > 5;
      })
  },
  {
    id: 'd13',
    g: 'Moteurs',
    t: 'Dans les deux sens',
    d: 'Fais tourner un moteur triphasé dans un sens, puis dans l’autre.',
    ind: [
      'Le sens dépend de l’ordre des trois phases.',
      'Échange deux phases, n’importe lesquelles, et le moteur repart à l’envers. Coupe avant de recâbler.'
    ],
    ret: 'Inverser deux phases inverse le champ tournant. C’est ce que fait un montage à deux contacteurs.',
    f: x => Object.values(x.h.mot).some(m => m[1] && m[-1] && !m.v)
  },
  {
    id: 'd14',
    g: 'Moteurs',
    t: 'L’auto-maintien',
    d: 'Un appui sur Marche colle le contacteur et il reste collé. Un appui sur Arrêt le relâche.',
    ind: [
      'Marche : poussoir NO. Arrêt : poussoir NF, en série, en amont.',
      'Le contact 13-14 du contacteur se met en parallèle sur le poussoir Marche : il prend le relais.'
    ],
    ret: 'Après une coupure de courant, le contacteur reste ouvert : la machine ne redémarre pas toute seule. C’est une sécurité.',
    f: x => x.h.stop
  },
  {
    id: 'd15',
    g: 'Installation',
    t: 'Un vrai petit tableau',
    d: 'Un différentiel 30 mA, deux disjoncteurs, une lampe et une prise alimentées, et ✓ sans aucune remarque.',
    ind: [
      'Ordre : arrivée (AGCP), interrupteur différentiel, puis les disjoncteurs divisionnaires.',
      'Éclairage : 16 A et 1,5 mm². Prises : 20 A et 2,5 mm². Les fils entre l’AGCP, l’ID et les disjoncteurs : 10 mm².',
      'Les terres se rejoignent sur la barrette, et la phase de la lampe passe par un interrupteur.'
    ],
    ret: 'AGCP, différentiels 30 mA, puis divisionnaires : c’est l’ordre d’un tableau de logement.',
    f: x =>
      x.on &&
      x.ds('id2').length &&
      x.ds('dj').length >= 2 &&
      x.ds('lamp').some(d => x.lit(d.id)) &&
      x.ds('prise').some(d => x.lit(d.id)) &&
      !bacAnalyse(x.B, x.sim).some(r => r.k === 'ko' || r.k === 'warn')
  }
];

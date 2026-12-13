/**
 * Moteur de simulation électrique
 *
 * Analyse nodale en complexes : sources, protections, contacteurs, moteurs, lampes, défauts.
 */

// Calcul en alternatif (phaseurs) par analyse nodale : tensions, courants,
// disjoncteurs (magnétique + thermique), différentiels 30 mA, fusibles aM,
// relais thermiques, lampes qui grillent, électrisation, minuteries, moteurs.

// ---------- nombres complexes ----------
const C0 = [0, 0];
const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]],
  csub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const cabs = a => Math.hypot(a[0], a[1]);
const cpol = (m, deg) => [m * Math.cos((deg * Math.PI) / 180), m * Math.sin((deg * Math.PI) / 180)];
function csolve(A, B) {
  // élimination de Gauss avec pivot partiel
  const n = B.length;
  for (let c = 0; c < n; c++) {
    let p = c,
      pm = cabs(A[c][c]);
    for (let r = c + 1; r < n; r++) {
      const m = cabs(A[r][c]);
      if (m > pm) {
        pm = m;
        p = r;
      }
    }
    if (pm < 1e-30) continue;
    if (p !== c) {
      [A[p], A[c]] = [A[c], A[p]];
      [B[p], B[c]] = [B[c], B[p]];
    }
    const piv = A[c][c];
    for (let r = c + 1; r < n; r++) {
      const f = cdiv(A[r][c], piv);
      if (!f[0] && !f[1]) continue;
      for (let k = c; k < n; k++) A[r][k] = csub(A[r][k], cmul(f, A[c][k]));
      B[r] = csub(B[r], cmul(f, B[c]));
    }
  }
  const X = Array(n).fill(C0);
  for (let r = n - 1; r >= 0; r--) {
    let s = B[r];
    for (let k = r + 1; k < n; k++) s = csub(s, cmul(A[r][k], X[k]));
    X[r] = cabs(A[r][r]) < 1e-30 ? C0 : cdiv(s, A[r][r]);
  }
  return X;
}

// ---------- constantes du réseau ----------
const NET = { E: 230, Zs: [0.15, 0.08], Zn: [0.4, 0], En: 2, Rterre: 30, Rcorps: 1000 };
const ZLAMP = [881.7, 0],
  ZVOY = [53000, 0],
  ZCOIL = [1800, 4000],
  ZRAD = [26.45, 0],
  ZCE = [17.6, 0];
const zw = un => {
  const m = un / 3.4;
  return cpol(m, 37);
}; // enroulement moteur 1,5 kW
const APPS = {
  rien: { n: 'Rien de branché' },
  lampe: { n: 'Lampe de chevet 40 W', z: [1322, 0] },
  chargeur: { n: 'Chargeur de téléphone', z: [5000, -1500] },
  aspi: { n: 'Aspirateur 1 200 W', z: cpol(44, 25) },
  radiateur: { n: 'Radiateur 2 000 W', z: ZRAD },
  bouilloire: { n: 'Bouilloire 2 200 W', z: [24, 0] },
  voiture: { n: 'Voiture en charge (mode 2, 3,7 kW)', z: [14.4, 0] },
  fuite: { n: 'Lave-linge avec défaut d’isolement', z: [26.45, 0], leak: 0.5 },
  cc: { n: 'Rallonge écrasée (court-circuit)', z: [0.05, 0] }
};

// ---------- appareils (bornes : [nom, côté]) ----------
const DEV = {
  src: { n: 'Disjoncteur', t: ['L', 'N', 'PE'], side: 'b', act: 'breaker' },
  src3: { n: 'Arrivée triphasée', t: ['L1', 'L2', 'L3', 'N', 'PE'], side: 'b', act: 'breaker' },
  sw: { t: ['L', '1'], act: 'toggle' },
  sw2: { t: ['L', '1', '2'], act: 'toggle2' },
  vv: { t: ['C', '1', '2'], act: 'toggle' },
  perm: { t: ['1', '2', '3', '4'], act: 'toggle' },
  bp: { t: ['1', '2'], act: 'push' },
  bpnc: { t: ['1', '2'], act: 'push' },
  lamp: { t: ['L', 'N', 'PE'], cl1: true },
  voy: { t: ['X1', 'X2'] },
  prise: { t: ['L', 'N', 'PE'], act: 'plug', cl1: true },
  tl: { t: ['A1', 'A2', '1', '2'] },
  km: { t: ['A1', 'A2', '13', '14', '1', '2'] },
  kmi: { t: ['A1', 'A2', '13', '14', '21', '22'] },
  rt: { t: ['95', '96', '97', '98'], act: 'rtt' },
  inv: { t: ['L', '▲', '▼'], act: 'toggle3' },
  com3: { t: ['L', '1', '2'], act: 'toggle3' },
  mvol: { t: ['N', '▲', '▼', 'PE'], cl1: true },
  vmc: { t: ['N', 'V1', 'V2', 'PE'], cl1: true },
  ce: { t: ['L', 'N', 'PE'], cl1: true },
  cjn: { t: ['A1', 'A2', '1', '2'], act: 'toggle3' },
  linky: { t: ['C1', 'C2'], act: 'toggle' },
  minu: { t: ['L', 'N', 'BP', 'S'] },
  det: { t: ['L', 'N', 'S'], act: 'pres' },
  wago: { t: ['a', 'b', 'c', 'd'], bus: true },
  wago2: { t: ['a', 'b'], bus: true },
  wago3: { t: ['a', 'b', 'c'], bus: true },
  wago5: { t: ['a', 'b', 'c', 'd', 'e'], bus: true },
  bar6: { t: ['1', '2', '3', '4', '5', '6'], bus: true },
  qf3: {
    t: [
      ['1', 't'],
      ['3', 't'],
      ['5', 't'],
      ['2', 'b'],
      ['4', 'b'],
      ['6', 'b']
    ],
    act: 'toggle'
  },
  km3: {
    t: [
      ['1', 't'],
      ['3', 't'],
      ['5', 't'],
      ['A1', 't'],
      ['13', 't'],
      ['21', 't'],
      ['2', 'b'],
      ['4', 'b'],
      ['6', 'b'],
      ['A2', 'b'],
      ['14', 'b'],
      ['22', 'b']
    ]
  },
  km3m: {
    t: [
      ['1', 't'],
      ['3', 't'],
      ['5', 't'],
      ['2', 'b'],
      ['4', 'b'],
      ['6', 'b']
    ],
    act: 'toggle'
  },
  rt3: {
    t: [
      ['1', 't'],
      ['3', 't'],
      ['5', 't'],
      ['95', 't'],
      ['97', 't'],
      ['2', 'b'],
      ['4', 'b'],
      ['6', 'b'],
      ['96', 'b'],
      ['98', 'b']
    ],
    act: 'rtt'
  },
  m3: { t: ['U', 'V', 'W', 'PE'], cl1: true },
  ve: { t: ['L', 'N', 'PE'], act: 'toggle', cl1: true },
  ond: { t: ['L', 'N', 'PE'], act: 'toggle', cl1: true },
  dj: {
    t: [
      ['1', 't'],
      ['3', 't'],
      ['2', 'b'],
      ['4', 'b']
    ],
    act: 'toggle'
  },
  gtbo: { t: ['C', 'Q1', 'Q2'], act: 'toggle2' },
  m3b: { t: ['U1', 'V1', 'W1', 'W2', 'U2', 'V2', 'PE'], cl1: true },
  // --- bac à sable : appareillage complémentaire ---
  // interrupteur différentiel bipolaire : 1-2 phase, 3-4 neutre
  id2: {
    t: [
      ['1', 't'],
      ['3', 't'],
      ['2', 'b'],
      ['4', 'b']
    ],
    act: 'toggle'
  },
  rec: { t: ['L', 'N', 'PE'], act: 'toggle', cl1: true }, // appareil raccordé (plaque, four, lave-linge…)
  rad: { t: ['L', 'N', 'FP'], act: 'toggle' }, // radiateur classe II à fil pilote
  prog: { t: ['L', 'N', 'FP'], act: 'toggle4' }, // programmateur fil pilote
  pile: { t: ['+', '-'] },
  lbt: { t: ['1', '2'] }, // lampe très basse tension
  car: { t: ['1', '2'] }, // carillon de sonnette
  // transformateur de sécurité TBTS : primaire L N, secondaire S1 S2 (séparé du réseau)
  trf: {
    t: [
      ['L', 't'],
      ['N', 't'],
      ['S1', 'b'],
      ['S2', 'b']
    ],
    act: 'toggle'
  }
};
// ordres du fil pilote (6 ordres réduits aux 4 de base)
const FP_ORD = ['confort', 'eco', 'hg', 'arret'];
const FP_N = { confort: 'Confort', eco: 'Éco', hg: 'Hors-gel', arret: 'Arrêt' };
const termsOf = d =>
  DEV[d.ty].t.map(x =>
    Array.isArray(x) ? { k: x[0], s: x[1] } : { k: x, s: d.side || DEV[d.ty].side || 't' }
  );
const FILS = [
  { k: 'L', n: 'Phase (L1)', c: '#8b4513' },
  { k: 'L2', n: 'Phase L2', c: '#222' },
  { k: 'L3', n: 'Phase L3', c: '#8a8a8a' },
  { k: 'R', n: 'Retour / navette', c: '#f57c00' },
  { k: 'C', n: 'Commande', c: '#d32f2f' },
  { k: 'N', n: 'Neutre', c: '#1e88e5' },
  { k: 'PE', n: 'Terre', c: 'url(#vj)' }
];

// ---------- simulateur ----------
// opts.faults : pannes cachées { wireOpen:Set(i), wireR:{i:ohms}, dev:{id:'hs'|'coil'|'isol'|'burnt'} }
// opts.off : sources ouvertes au départ (bac à sable)
function makeSim(circ, wires, opts = {}) {
  const F = opts.faults || {};
  const devs = circ.dev,
    byId = Object.fromEntries(devs.map(d => [d.id, d]));
  const P = d => d.p || {};
  const st = {},
    press = {},
    S = {
      trip: {},
      idTrip: {},
      fuse: {},
      rtTrip: {},
      burnt: {},
      heat: {},
      hum: {},
      timer: {},
      coil: {},
      last: {},
      plug: {},
      fp: {},
      trf: {},
      touch: null,
      man: {},
      ve: {},
      ond: {},
      ondA: {}
    };
  const log = [],
    tlog = (m, k = 'info') => {
      if (!log.length || log[log.length - 1].m !== m) log.push({ m, k, t: Date.now() });
    };
  const init = () => {
    for (const d of devs) {
      st[d.id] =
        d.ty === 'sw2' || d.ty === 'gtbo'
          ? [0, 0]
          : ['qf3', 'dj', 'id2', 'rec', 'rad', 'trf'].includes(d.ty)
            ? 1
            : d.ty === 'cjn'
              ? 1
              : 0;
      press[d.id] = 0;
      if (d.ty === 'src' || d.ty === 'src3') S.man[d.id] = opts.off ? 0 : 1;
      if (d.ty === 'prise') S.plug[d.id] = P(d).app || 'rien';
    }
    if (F.dev) for (const [id, k] of Object.entries(F.dev)) if (k === 'burnt') S.burnt[id] = true;
  };
  init();
  const gid = d => P(d).idg || 'ID1';
  const srcOn = d => S.man[d.id] && !S.trip[d.id] && !S.idTrip[gid(d)];
  // appareil alimenté d'après la dernière résolution (programmateur…)
  const devPow = i => !!R && cabs(csub(R.v(i + '.L'), R.v(i + '.N'))) > 150;
  // ---- construction du réseau ----
  function build(meas, noInj) {
    const M = [],
      E = [],
      J = [];
    const add = (a, b, z, tag) => E.push({ a, b, z, tag });
    const mg = (a, b) => M.push([a, b]);
    wires.forEach((w, i) => {
      if (F.wireOpen && F.wireOpen.has(i)) return;
      if (F.wireR && F.wireR[i] != null) add(w.a, w.b, [F.wireR[i], 0], 'wireR:' + i);
      else mg(w.a, w.b);
    });
    for (const d of devs) {
      const i = d.id,
        t = k => i + '.' + k,
        s = st[d.id],
        p = !!press[d.id],
        hs = F.dev && F.dev[i];
      // bornier (Wago, barrette) : toutes les bornes sont reliées entre elles
      if (DEV[d.ty].bus) {
        const T = DEV[d.ty].t;
        for (let k = 1; k < T.length; k++) mg(t(T[0]), t(T[k]));
        continue;
      }
      switch (d.ty) {
        case 'src':
          if (!meas) {
            mg(t('PE'), 'G.PE');
            if (srcOn(d)) {
              const ph = 'G.L' + (P(d).ph || 1);
              add(ph, t('L'), [0.004, 0], 'pole:' + i + ':L');
              add('G.N', t('N'), [0.004, 0], 'pole:' + i + ':N');
            }
          } else mg(t('PE'), 'G.PE');
          break;
        case 'src3':
          if (!meas) {
            mg(t('PE'), 'G.PE');
            if (srcOn(d)) {
              for (const k of ['L1', 'L2', 'L3']) add('G.' + k, t(k), [0.004, 0], 'pole:' + i + ':' + k);
              add('G.N', t('N'), [0.004, 0], 'pole:' + i + ':N');
            }
          } else mg(t('PE'), 'G.PE');
          break;
        case 'sw':
          if (s && hs !== 'hs') mg(t('L'), t('1'));
          break;
        case 'sw2':
          if (s[0] && hs !== 'hs') mg(t('L'), t('1'));
          if (s[1]) mg(t('L'), t('2'));
          break;
        case 'vv':
          if (hs !== 'hs' || !s) mg(t('C'), t(s ? '2' : '1'));
          break;
        case 'perm':
          if (s) {
            mg(t('1'), t('4'));
            mg(t('2'), t('3'));
          } else {
            mg(t('1'), t('3'));
            mg(t('2'), t('4'));
          }
          break;
        case 'bp':
          if (p && hs !== 'hs') mg(t('1'), t('2'));
          break;
        case 'bpnc':
          if (!p && hs !== 'hs') mg(t('1'), t('2'));
          break;
        case 'lamp':
          if (!S.burnt[i]) add(t('L'), t('N'), P(d).P ? [(NET.E * NET.E) / P(d).P, 0] : ZLAMP, 'lamp:' + i);
          if (hs === 'isol') add(t('L'), t('PE'), [2, 0], 'leak:' + i);
          break;
        case 'voy':
          add(t('X1'), t('X2'), ZVOY, 'voy:' + i);
          break;
        case 'prise': {
          const a = APPS[S.plug[i]];
          if (a && a.z) add(t('L'), t('N'), a.z, 'app:' + i);
          if (a && a.leak != null) add(t('L'), t('PE'), [a.leak, 0], 'leak:' + i);
          break;
        }
        case 'tl':
          if (hs !== 'coil') add(t('A1'), t('A2'), ZCOIL, 'coil:' + i);
          if (s) mg(t('1'), t('2'));
          break;
        case 'km':
          if (hs !== 'coil') add(t('A1'), t('A2'), ZCOIL, 'coil:' + i);
          if (s) {
            mg(t('13'), t('14'));
            mg(t('1'), t('2'));
          }
          break;
        case 'kmi':
          if (hs !== 'coil') add(t('A1'), t('A2'), ZCOIL, 'coil:' + i);
          if (s) mg(t('13'), t('14'));
          else mg(t('21'), t('22'));
          break;
        case 'rt':
          if (S.rtTrip[i]) mg(t('97'), t('98'));
          else mg(t('95'), t('96'));
          break;
        case 'inv':
        case 'com3':
          if (s === 1) mg(t('L'), t(d.ty === 'inv' ? '▲' : '1'));
          if (s === 2) mg(t('L'), t(d.ty === 'inv' ? '▼' : '2'));
          break;
        case 'mvol':
          add(t('▲'), t('N'), [400, 200], 'wind:' + i + ':u');
          add(t('▼'), t('N'), [400, 200], 'wind:' + i + ':d');
          if (hs === 'isol') add(t('▲'), t('PE'), [2, 0], 'leak:' + i);
          break;
        case 'vmc':
          add(t('V1'), t('N'), [900, 400], 'wind:' + i + ':1');
          add(t('V2'), t('N'), [500, 250], 'wind:' + i + ':2');
          break;
        case 'ce':
          if (!S.burnt[i]) add(t('L'), t('N'), ZCE, 'ce:' + i);
          if (hs === 'isol') add(t('L'), t('PE'), [2, 0], 'leak:' + i);
          break;
        case 'cjn':
          if (hs !== 'coil') add(t('A1'), t('A2'), ZCOIL, 'coil:' + i);
          if (s === 2 || (s === 1 && S.coil[i])) mg(t('1'), t('2'));
          break;
        case 'linky':
          if (s) mg(t('C1'), t('C2'));
          break;
        case 'minu':
          add(t('BP'), t('N'), [20000, 0], 'in:' + i);
          if (S.timer[i] > 0) mg(t('L'), t('S'));
          break;
        case 'det':
          add(t('L'), t('N'), [50000, 0], 'in:' + i);
          if (S.timer[i] > 0 && S.pw && S.pw[i]) mg(t('L'), t('S'));
          break;

        case 'gtbo':
          if (s[0]) mg(t('C'), t('Q1'));
          if (s[1]) mg(t('C'), t('Q2'));
          break;
        case 'dj':
          if (s) {
            add(t('1'), t('2'), [0.004, 0], 'djp:' + i + ':L');
            add(t('3'), t('4'), [0.004, 0], 'djp:' + i + ':N');
          }
          break;
        case 'id2':
          if (s) {
            add(t('1'), t('2'), [0.004, 0], 'idp:' + i + ':L');
            add(t('3'), t('4'), [0.004, 0], 'idp:' + i + ':N');
          }
          break;
        case 'rec':
          if (s && !S.burnt[i]) add(t('L'), t('N'), [(NET.E * NET.E) / (P(d).P || 2000), 0], 'rec:' + i);
          if (hs === 'isol') add(t('L'), t('PE'), [2, 0], 'leak:' + i);
          break;
        case 'rad':
          add(t('FP'), t('N'), [100000, 0], 'fp:' + i);
          if (s && ['confort', 'eco'].includes(S.fp[i] || 'confort'))
            add(t('L'), t('N'), [(NET.E * NET.E) / (P(d).P || 1000), 0], 'rad:' + i);
          break;
        case 'prog':
          add(t('L'), t('N'), [60000, 0], 'in:' + i);
          // Éco = pleine alternance 230 V sur le fil pilote (les demi-alternances ne se calculent pas ici)
          if ((s || 0) === 1 && devPow(i)) mg(t('L'), t('FP'));
          break;
        case 'pile':
          if (!S.burnt[i]) {
            const r = P(d).r || 0.5;
            add(t('+'), t('-'), [r, 0], 'pile:' + i);
            if (!noInj && !meas) J.push({ a: t('+'), b: t('-'), j: [(P(d).E || 4.5) / r, 0] });
          }
          break;
        case 'lbt':
          if (!S.burnt[i]) add(t('1'), t('2'), [(P(d).U || 12) ** 2 / (P(d).P || 20), 0], 'lbt:' + i);
          break;
        case 'car':
          if (!S.burnt[i]) add(t('1'), t('2'), [(P(d).U || 8) ** 2 / (P(d).P || 4), 0], 'car:' + i);
          break;
        case 'trf': {
          const U2 = P(d).U2 || 12,
            Sn = P(d).S || 60,
            Z2 = (0.1 * U2 * U2) / Sn,
            T = S.trf[i] || {};
          if (meas) {
            add(t('L'), t('N'), [(0.05 * NET.E * NET.E) / Sn, 0], 'trp:' + i);
            add(t('S1'), t('S2'), [Z2, 0], 'trs:' + i);
            break;
          }
          add(t('L'), t('N'), [(NET.E * NET.E) / (0.03 * Sn), 0], 'trm:' + i);
          if (s && !S.burnt[i]) {
            add(t('S1'), t('S2'), [Z2, 0], 'trs:' + i);
            if (T.E2) J.push({ a: t('S1'), b: t('S2'), j: cdiv(T.E2, [Z2, 0]) });
            if (T.Ip) J.push({ a: t('N'), b: t('L'), j: T.Ip });
          }
          break;
        }
        case 've':
          add(t('L'), t('N'), [60000, 0], 'in:' + i);
          if (S.ve[i]) add(t('L'), t('N'), [(NET.E * NET.E) / ((P(d).P || 7.4) * 1000), 0], 've:' + i);
          if (hs === 'isol') add(t('L'), t('PE'), [2, 0], 'leak:' + i);
          break;
        case 'ond':
          if (S.ond[i] && !noInj && !meas)
            J.push({ a: t('L'), b: t('N'), j: cpol((P(d).P || 3000) / NET.E, S.ondA[i] || 0) });
          break;
        case 'qf3':
          if (s)
            [
              ['1', '2'],
              ['3', '4'],
              ['5', '6']
            ].forEach(([a, b], k) => {
              if (!(S.fuse[i] || {})[k]) add(t(a), t(b), [0.02, 0], 'fuse:' + i + ':' + k);
            });
          break;
        case 'km3':
          if (hs !== 'coil') add(t('A1'), t('A2'), ZCOIL, 'coil:' + i);
          if (s) {
            mg(t('1'), t('2'));
            mg(t('3'), t('4'));
            mg(t('5'), t('6'));
            mg(t('13'), t('14'));
          } else mg(t('21'), t('22'));
          break;
        case 'km3m':
          if (s) {
            mg(t('1'), t('2'));
            mg(t('3'), t('4'));
            mg(t('5'), t('6'));
          }
          break;
        case 'rt3':
          [
            ['1', '2'],
            ['3', '4'],
            ['5', '6']
          ].forEach(([a, b], k) => add(t(a), t(b), [0.02, 0], 'rtp:' + i + ':' + k));
          if (S.rtTrip[i]) mg(t('97'), t('98'));
          else mg(t('95'), t('96'));
          break;
        case 'm3': {
          const z = cdiv(zw(230), [S.hum[i] > 0 ? 4 : 1, 0]);
          ['U', 'V', 'W'].forEach(k => add(t(k), i + '.★', z, 'wind:' + i + ':' + k));
          if (hs === 'isol') add(t('U'), t('PE'), [2, 0], 'leak:' + i);
          break;
        }
        case 'm3b': {
          const z = cdiv(zw(P(d).un || 230), [S.hum[i] > 0 ? 4 : 1, 0]);
          [
            ['U1', 'U2'],
            ['V1', 'V2'],
            ['W1', 'W2']
          ].forEach(([a, b], k) => add(t(a), t(b), z, 'wind:' + i + ':' + 'UVW'[k]));
          break;
        }
      }
    }
    if (!meas) {
      if (S.touch) add(S.touch, 'REF', [NET.Rcorps, 0], 'body');
      add('G.PE', 'REF', [NET.Rterre, 0], 'earth');
      M.push(['G.N', 'G.N']);
    }
    return { M, E, J };
  }
  // ---- résolution ----
  let R = null;
  function solveNet(net, inj) {
    const par = {};
    const f = x => {
      if (par[x] === undefined) par[x] = x;
      while (par[x] !== x) {
        par[x] = par[par[x]];
        x = par[x];
      }
      return x;
    };
    for (const [a, b] of net.M) {
      const ra = f(a),
        rb = f(b);
      if (ra !== rb) par[ra] = rb;
    }
    const all = new Set(['REF']);
    net.E.forEach(e => {
      all.add(e.a);
      all.add(e.b);
    });
    net.M.forEach(([a, b]) => {
      all.add(a);
      all.add(b);
    });
    if (!inj) ['G.L1', 'G.L2', 'G.L3'].forEach(x => all.add(x));
    const roots = [...new Set([...all].map(f))].filter(r => r !== f('REF'));
    const ix = Object.fromEntries(roots.map((r, k) => [r, k])),
      n = roots.length;
    const Y = Array.from({ length: n }, () => Array(n).fill(C0)),
      I = Array(n).fill(C0);
    for (let k = 0; k < n; k++) Y[k][k] = [1e-9, 0];
    const stamp = (a, b, y) => {
      const ia = ix[f(a)],
        ib = ix[f(b)];
      if (ia === ib) return;
      if (ia != null) Y[ia][ia] = cadd(Y[ia][ia], y);
      if (ib != null) Y[ib][ib] = cadd(Y[ib][ib], y);
      if (ia != null && ib != null) {
        Y[ia][ib] = csub(Y[ia][ib], y);
        Y[ib][ia] = csub(Y[ib][ia], y);
      }
    };
    for (const e of net.E) stamp(e.a, e.b, cdiv([1, 0], e.z));
    if (!inj) {
      const ys = cdiv([1, 0], NET.Zs);
      [
        ['G.L1', 0],
        ['G.L2', -120],
        ['G.L3', 120]
      ].forEach(([g, a]) => {
        const k = ix[f(g)];
        if (k == null) return;
        Y[k][k] = cadd(Y[k][k], ys);
        I[k] = cadd(I[k], cmul(cpol(NET.E, a), ys));
      });
      const kn = ix[f('G.N')];
      if (kn != null) {
        const yn = cdiv([1, 0], NET.Zn);
        Y[kn][kn] = cadd(Y[kn][kn], yn);
        I[kn] = cadd(I[kn], cmul([NET.En, 0], yn));
      }
    } else {
      const ka = ix[f(inj[0])],
        kb = ix[f(inj[1])];
      if (ka != null) I[ka] = cadd(I[ka], [1, 0]);
      if (kb != null) I[kb] = csub(I[kb], [1, 0]);
    }
    for (const s of net.J || []) {
      const ka = ix[f(s.a)],
        kb = ix[f(s.b)];
      if (ka != null) I[ka] = cadd(I[ka], s.j);
      if (kb != null) I[kb] = csub(I[kb], s.j);
    }
    const V = csolve(Y, I);
    const v = x => {
      const k = ix[f(x)];
      return k == null ? C0 : V[k];
    };
    const cur = {};
    for (const e of net.E) cur[e.tag] = cdiv(csub(v(e.a), v(e.b)), e.z);
    // liaison par des conducteurs (fusions + fils résistifs du bac à sable)
    const p2 = {},
      g = x => {
        x = f(x);
        if (p2[x] === undefined) p2[x] = x;
        while (p2[x] !== x) x = p2[x] = p2[p2[x]];
        return x;
      };
    for (const e of net.E) if (e.tag.startsWith('wireR:')) p2[g(e.a)] = g(e.b);
    return { v, cur, same: (a, b) => f(a) === f(b), link: (a, b) => g(a) === g(b) };
  }
  const vd = (a, b) => cabs(csub(R.v(a), R.v(b)));
  const devV = (i, a, b) => vd(i + '.' + a, i + '.' + b);
  // résolution complète : les transformateurs couplent primaire et secondaire (point fixe)
  const trfs = devs.filter(d => d.ty === 'trf');
  function solveAll() {
    let r = solveNet(build());
    for (let k = 0; k < 8 && trfs.length; k++) {
      R = r;
      let dlt = 0;
      for (const d of trfs) {
        const U2 = P(d).U2 || 12,
          m = U2 / NET.E,
          Z2 = [(0.1 * U2 * U2) / (P(d).S || 60), 0],
          on = st[d.id] && !S.burnt[d.id],
          E2 = on ? cmul(csub(r.v(d.id + '.L'), r.v(d.id + '.N')), [m, 0]) : null,
          Io =
            on && S.trf[d.id] && S.trf[d.id].E2
              ? cdiv(csub(S.trf[d.id].E2, csub(r.v(d.id + '.S1'), r.v(d.id + '.S2'))), Z2)
              : C0,
          Ip = cmul(Io, [m, 0]),
          old = S.trf[d.id] || {};
        dlt += cabs(csub(E2 || C0, old.E2 || C0)) + cabs(csub(Ip, old.Ip || C0));
        S.trf[d.id] = { E2, Ip, Io: cabs(Io) };
      }
      r = solveNet(build());
      if (dlt < 1e-3) break;
    }
    return r;
  }
  // ---- mise à l'équilibre (bobines, protections) ----
  function settle() {
    let osc = 0,
      prev = '';
    for (let it = 0; it < 14; it++) {
      R = solveAll();
      let ch = false;
      S.pw = { ...(S.pwPrev || {}) };
      // piles : une pile ne se raccorde jamais au réseau
      if (devs.some(d => d.ty === 'pile' && !S.burnt[d.id])) {
        const R0 = solveNet(build(false, true));
        for (const d of devs.filter(x => x.ty === 'pile' && !S.burnt[x.id])) {
          if (cabs(R0.v(d.id + '.+')) > 50 || cabs(R0.v(d.id + '.-')) > 50) {
            S.burnt[d.id] = true;
            ch = true;
            tlog(
              `${d.lab} se retrouve sur le réseau 230 V : elle est détruite (échauffement, fuite, risque d'explosion). Une pile ne se raccorde jamais au réseau.`,
              'ko'
            );
            continue;
          }
          const E = P(d).E || 4.5,
            r = P(d).r || 0.5,
            Iext = (E - devV(d.id, '+', '-')) / r,
            cc = Iext > (0.5 * E) / r;
          if (cc && !S.hum[d.id])
            tlog(
              `${d.lab} en court-circuit : ${fr(Iext, 1)} A. Elle chauffe et se vide${E >= 12 ? ' ; avec une batterie, arc violent et câbles qui fondent' : ''}.`,
              'ko'
            );
          S.hum[d.id] = cc;
        }
      }
      // fil pilote : ordre reçu par chaque radiateur
      for (const d of devs.filter(x => x.ty === 'rad')) {
        let o = 'confort';
        const pg = devs.find(
          x => x.ty === 'prog' && devV(x.id, 'L', 'N') > 150 && R.link(x.id + '.FP', d.id + '.FP')
        );
        if (pg) o = FP_ORD[st[pg.id] || 0];
        else if (devV(d.id, 'FP', 'N') > 150) o = 'eco';
        if (o !== (S.fp[d.id] || 'confort')) {
          S.fp[d.id] = o;
          ch = true;
          if (devV(d.id, 'L', 'N') > 150) tlog(`${d.lab} reçoit l'ordre « ${FP_N[o]} » par le fil pilote.`);
        }
      }
      if (devs.some(d => d.ty === 'ond')) {
        const R0 = solveNet(build(false, true));
        for (const d of devs.filter(x => x.ty === 'ond')) {
          const u = csub(R0.v(d.id + '.L'), R0.v(d.id + '.N')),
            ok = !!st[d.id] && cabs(u) > 200 && cabs(u) < 253;
          if (ok !== !!S.ond[d.id]) {
            S.ond[d.id] = ok;
            ch = true;
            if (st[d.id])
              tlog(
                ok
                  ? `${d.lab} : réseau présent, l'onduleur se synchronise et produit.`
                  : `${d.lab} : réseau absent, arrêt automatique (protection de découplage, anti-îlotage).`,
                ok ? 'info' : 'ko'
              );
          }
          S.ondA[d.id] = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
        }
      }
      for (const d of devs.filter(x => x.ty === 've')) {
        const pw = devV(d.id, 'L', 'N') > 200,
          earth = R.link(d.id + '.PE', 'G.PE'),
          want = !!st[d.id] && pw && earth;
        if (want !== !!S.ve[d.id]) {
          S.ve[d.id] = want;
          ch = true;
          if (st[d.id] && pw && !earth) tlog(`${d.lab} refuse de charger : défaut de terre détecté.`, 'ko');
          else if (want) tlog(`${d.lab} : véhicule détecté, la charge démarre.`);
        }
      }
      for (const d of devs) {
        const i = d.id;
        if (['tl', 'km', 'kmi', 'km3', 'cjn'].includes(d.ty)) {
          const u = F.dev && F.dev[i] === 'coil' ? 0 : devV(i, 'A1', 'A2'),
            was = !!S.coil[i];
          const on = was ? u > 0.5 * NET.E : u > 0.8 * NET.E;
          if (on !== was) {
            S.coil[i] = on;
            ch = true;
          }
          if (d.ty === 'tl') {
            if (on && !S.last[i]) {
              st[i] = st[i] ? 0 : 1;
              ch = true;
            }
            S.last[i] = on;
          } else if (d.ty !== 'cjn' && (st[i] ? 1 : 0) !== (on ? 1 : 0)) {
            st[i] = on ? 1 : 0;
            ch = true;
          }
        }
        if (d.ty === 'minu' && devV(i, 'BP', 'N') > 150 && devV(i, 'L', 'N') > 150) {
          if (!(S.timer[i] > 0)) ch = true;
          S.timer[i] = P(d).T || 20;
        }
        if (d.ty === 'det') {
          const pw = devV(i, 'L', 'N') > 150;
          if (pw !== !!(S.pwPrev || {})[i]) ch = true;
          S.pw[i] = pw;
        }
        if (
          (d.ty === 'lbt' || d.ty === 'car') &&
          !S.burnt[i] &&
          devV(i, '1', '2') > (d.ty === 'lbt' ? 1.3 : 2) * (P(d).U || 12)
        ) {
          S.burnt[i] = true;
          ch = true;
          tlog(
            `${d.lab} a grillé : ${Math.round(devV(i, '1', '2'))} V pour un appareil de ${P(d).U || 12} V.`,
            'ko'
          );
        }
        if ((d.ty === 'lamp' || d.ty === 'ce') && !S.burnt[i] && devV(i, 'L', 'N') > 290) {
          S.burnt[i] = true;
          ch = true;
          tlog(`${d.lab} a grillé : ${Math.round(devV(i, 'L', 'N'))} V au lieu de 230 V !`, 'ko');
        }
      }
      // protections instantanées
      let idJust = false;
      for (const d of devs) {
        if (d.ty === 'src' || d.ty === 'src3') {
          if (!srcOn(d)) continue;
          const In = P(d).In || 16;
          const Imax = Math.max(
            ...Object.entries(R.cur)
              .filter(([k]) => k.startsWith('pole:' + d.id + ':'))
              .map(([, c]) => cabs(c)),
            0
          );
          if (Imax > 8 * In) {
            S.trip[d.id] = 'cc';
            S.cc = R.cur;
            ch = true;
            tlog(
              `Court-circuit ! ${d.lab} déclenche instantanément (déclencheur magnétique) : ${Math.round(Imax)} A.`,
              'ko'
            );
          }
        }
        if (d.ty === 'dj' && st[d.id]) {
          const I = Math.max(
            cabs(R.cur['djp:' + d.id + ':L'] || C0),
            cabs(R.cur['djp:' + d.id + ':N'] || C0)
          );
          if (I > 8 * (P(d).In || 16)) {
            st[d.id] = 0;
            S.trip[d.id] = 'cc';
            S.cc = R.cur;
            ch = true;
            tlog(`Court-circuit ! ${d.lab} déclenche : ${Math.round(I)} A.`, 'ko');
          }
        }
        if (d.ty === 'id2' && st[d.id]) {
          const res = cabs(cadd(R.cur['idp:' + d.id + ':L'] || C0, R.cur['idp:' + d.id + ':N'] || C0)),
            sn = P(d).IdS || 0.03;
          if (res > sn) {
            idJust = true;
            st[d.id] = 0;
            S.trip[d.id] = 'dd';
            S.dd = R.cur;
            ch = true;
            tlog(
              `${d.lab} déclenche : courant différentiel de ${res < 1 ? Math.round(res * 1000) + ' mA' : fr(res, 1) + ' A'} (seuil ${Math.round(sn * 1000)} mA).`,
              'ko'
            );
          }
        }
        if (d.ty === 'qf3')
          for (let k = 0; k < 3; k++) {
            const c = R.cur['fuse:' + d.id + ':' + k];
            if (c && cabs(c) > 12 * (P(d).In || 6) && !(S.fuse[d.id] || {})[k]) {
              S.fuse[d.id] = { ...(S.fuse[d.id] || {}), [k]: true };
              ch = true;
              tlog(
                `Court-circuit ! Le fusible aM de la phase L${k + 1} (${d.lab}) a fondu : ${Math.round(cabs(c))} A.`,
                'ko'
              );
            }
          }
      }
      // différentiels : somme des courants de chaque groupe
      // (idg 'none' = disjoncteur sans différentiel ; idS = sensibilité en A, 30 mA par défaut)
      const grp = {},
        sens = {};
      for (const d of devs)
        if ((d.ty === 'src' || d.ty === 'src3') && srcOn(d) && gid(d) !== 'none') {
          const g = gid(d);
          grp[g] = grp[g] || C0;
          sens[g] = P(d).idS || circ.idSens || 0.03;
          for (const [k, c] of Object.entries(R.cur))
            if (k.startsWith('pole:' + d.id + ':')) grp[g] = cadd(grp[g], c);
        }
      // un différentiel de tête de plus de 30 mA (AGCP 500 mA) est retardé (type S) :
      // si un interrupteur différentiel en aval vient de couper, il ne déclenche pas (sélectivité)
      const gs = Object.entries(grp).filter(([g, s]) => cabs(s) > sens[g] && !(idJust && sens[g] > 0.03));
      if (gs.length) {
        const body = R.cur.body ? cabs(R.cur.body) : 0,
          earth = cabs(R.cur.earth || C0);
        for (const [g, s] of gs) {
          S.idTrip[g] = true;
          ch = true;
          const why =
            gs.length > 1 && earth < 0.02
              ? 'le neutre d’un circuit revient par un autre circuit (neutres mélangés)'
              : body > 0.005
                ? `un courant passe à travers le corps (${Math.round(body * 1000)} mA)`
                : `fuite à la terre de ${cabs(s) >= 1 ? fr(cabs(s), 1) + ' A' : Math.round(cabs(s) * 1000) + ' mA'}`;
          S.dd = R.cur;
          tlog(`Le différentiel ${Math.round(sens[g] * 1000)} mA (${g}) déclenche : ${why}.`, 'ko');
        }
      }
      S.pwPrev = { ...S.pw };
      const key = JSON.stringify([st, S.coil]);
      if (!ch) break;
      if (key === prev) osc++;
      prev = key;
      if (it === 13) {
        for (const d of devs)
          if (S.coil[d.id] !== undefined && ['km', 'kmi', 'km3'].includes(d.ty)) {
            tlog(
              `${d.lab} « bat » : sa bobine se coupe elle-même par son propre contact. Le contacteur vibre !`,
              'ko'
            );
          }
      }
    }
    R = solveAll();
  }
  // ---- moteurs ----
  function motor(id) {
    const d = byId[id];
    if (d.ty === 'mvol') {
      const u = devV(id, '▲', 'N') > 150,
        dn = devV(id, '▼', 'N') > 150;
      return u && dn ? 2 : u ? 1 : dn ? -1 : 0;
    }
    if (d.ty === 'vmc') {
      const a = devV(id, 'V1', 'N') > 150,
        b = devV(id, 'V2', 'N') > 150;
      return a && b ? 3 : b ? 2 : a ? 1 : 0;
    }
    return m3info(id).run;
  }
  function m3info(id) {
    const d = byId[id],
      un = d.ty === 'm3' ? 230 : P(d).un || 230,
      t = k => id + '.' + k;
    const W =
      d.ty === 'm3'
        ? ['U', 'V', 'W'].map(k => csub(R.v(t(k)), R.v(id + '.★')))
        : [
            ['U1', 'U2'],
            ['V1', 'V2'],
            ['W1', 'W2']
          ].map(([a, b]) => csub(R.v(t(a)), R.v(t(b))));
    const a = cpol(1, 120),
      a2 = cpol(1, 240);
    const pos = cabs(cadd(cadd(W[0], cmul(a, W[1])), cmul(a2, W[2]))) / 3,
      neg = cabs(cadd(cadd(W[0], cmul(a2, W[1])), cmul(a, W[2]))) / 3;
    const avg = W.reduce((s, w) => s + cabs(w), 0) / 3;
    let run = 0;
    if (avg > 40) run = pos > 2.5 * neg ? 1 : neg > 2.5 * pos ? -1 : 3;
    return { run, ratio: avg / un, un, avg };
  }
  // ---- temps qui passe ----
  function tick(dt) {
    let ch = false;
    for (const d of devs) {
      const i = d.id;
      if ((d.ty === 'minu' || d.ty === 'det') && S.timer[i] > 0) {
        S.timer[i] -= dt;
        if (S.timer[i] <= 0) {
          S.timer[i] = 0;
          ch = true;
        }
      }
      if ((d.ty === 'src' || d.ty === 'src3') && srcOn(d)) {
        const In = P(d).In || 16,
          I = Math.max(
            ...Object.entries(R.cur)
              .filter(([k]) => k.startsWith('pole:' + i + ':'))
              .map(([, c]) => cabs(c)),
            0
          );
        S.heat[i] =
          I > 1.13 * In ? (S.heat[i] || 0) + dt * ((I / In) ** 2 - 1) : Math.max(0, (S.heat[i] || 0) - dt);
        if (S.heat[i] > 3) {
          S.trip[i] = 'surcharge';
          S.heat[i] = 0;
          ch = true;
          tlog(
            `Surcharge : ${d.lab} déclenche (déclencheur thermique). ${fr(I, 1)} A pour un calibre de ${In} A.`,
            'ko'
          );
        }
      }
      if (d.ty === 'dj' && st[i]) {
        const In = P(d).In || 16,
          I = cabs(R.cur['djp:' + i + ':L'] || C0);
        S.heat[i] =
          I > 1.13 * In ? (S.heat[i] || 0) + dt * ((I / In) ** 2 - 1) : Math.max(0, (S.heat[i] || 0) - dt);
        if (S.heat[i] > 3) {
          st[i] = 0;
          S.trip[i] = 'surcharge';
          S.heat[i] = 0;
          ch = true;
          tlog(`Surcharge : ${d.lab} déclenche.`, 'ko');
        }
      }
      if (d.ty === 'trf' && st[i] && !S.burnt[i]) {
        const In2 = (P(d).S || 60) / (P(d).U2 || 12),
          I = (S.trf[i] || {}).Io || 0;
        S.heat[i] =
          I > 1.1 * In2 ? (S.heat[i] || 0) + dt * ((I / In2) ** 2 - 1) : Math.max(0, (S.heat[i] || 0) - dt);
        if (S.heat[i] > 3) {
          S.burnt[i] = 'th';
          S.heat[i] = 0;
          ch = true;
          tlog(
            `${d.lab} : sa protection thermique coupe le secondaire (${fr(I, 1)} A pour ${fr(In2, 1)} A nominal). Touche-le pour réarmer une fois la cause supprimée.`,
            'ko'
          );
        }
      }
      if (d.ty === 'rt3' && !S.rtTrip[i]) {
        const Ir = P(d).Ir || 3.4,
          I = Math.max(...[0, 1, 2].map(k => cabs(R.cur['rtp:' + i + ':' + k] || C0)));
        S.heat[i] =
          I > 1.15 * Ir ? (S.heat[i] || 0) + dt * ((I / Ir) ** 2 - 1) : Math.max(0, (S.heat[i] || 0) - dt);
        if (S.heat[i] > 2.5) {
          S.rtTrip[i] = true;
          S.heat[i] = 0;
          ch = true;
          tlog(
            `${d.lab} déclenche : surcharge du moteur (${fr(I, 1)} A pour un réglage de ${fr(Ir, 1)} A). Son contact 95-96 s'ouvre.`,
            'ko'
          );
        }
      }
      if (d.ty === 'm3' || d.ty === 'm3b') {
        const m = m3info(i);
        if (m.run === 3) {
          if (!(S.hum[i] > 0)) {
            ch = true;
            tlog(`${d.lab} ronfle sans démarrer : il lui manque une phase. Son courant grimpe !`, 'ko');
          }
          S.hum[i] = (S.hum[i] || 0) + dt;
        } else if (S.hum[i]) {
          S.hum[i] = 0;
          ch = true;
        }
      }
    }
    if (ch) settle();
    else R = solveAll();
  }
  // reprise de l'état d'une simulation précédente (bac à sable : le câblage vient de changer)
  function copyFrom(prev) {
    for (const d of devs) {
      const i = d.id,
        had = prev && prev.circ.dev.some(x => x.id === i && x.ty === d.ty);
      if (had) {
        const v = prev.st[i];
        st[i] = Array.isArray(v) ? [...v] : v;
        for (const k of ['man', 'trip', 'burnt', 'plug', 'rtTrip', 'fuse', 'timer', 'heat', 'hum', 'fp'])
          if (prev.S[k] && prev.S[k][i] !== undefined) S[k][i] = prev.S[k][i];
      } else if (d.ty === 'src' || d.ty === 'src3') S.man[i] = 0;
    }
    if (prev) Object.assign(S.idTrip, prev.S.idTrip);
  }
  if ('prev' in opts) copyFrom(opts.prev);
  settle();
  const api = {
    st,
    press,
    S,
    log,
    circ,
    get R() {
      return R;
    },
    V: (a, b) => vd(a, b),
    ohm(a, b) {
      const r = solveNet(build(true), [a, b]);
      const z = cabs(csub(r.v(a), r.v(b)));
      return z;
    },
    lit(id) {
      const d = byId[id];
      if (d.ty === 'voy') return devV(id, 'X1', 'X2') > 150;
      if (d.ty === 'lamp') return !S.burnt[id] && api.bright(id) > 0.5;
      if (d.ty === 'ce') return !S.burnt[id] && devV(id, 'L', 'N') > 200;
      if (d.ty === 've') return !!S.ve[id];
      if (d.ty === 'ond') return !!S.ond[id];
      if (d.ty === 'lbt') return api.bright(id) > 0.3;
      if (d.ty === 'car') return !S.burnt[id] && devV(id, '1', '2') > 0.6 * ((d.p || {}).U || 8);
      if (d.ty === 'rec') return !S.burnt[id] && !!st[id] && devV(id, 'L', 'N') > 200;
      if (d.ty === 'rad')
        return !!st[id] && ['confort', 'eco'].includes(S.fp[id] || 'confort') && devV(id, 'L', 'N') > 200;
      return devV(id, 'L', 'N') > 200;
    },
    bright(id) {
      const d = byId[id];
      if (d.ty === 'lbt') return S.burnt[id] ? 0 : (devV(id, '1', '2') / ((d.p || {}).U || 12)) ** 2;
      const u = devV(id, 'L', 'N');
      return S.burnt[id] ? 0 : (u / NET.E) ** 2;
    },
    live(id) {
      const d = byId[id];
      const ks = d.ty === 'voy' ? ['X1', 'X2'] : ['L', 'N'];
      return ks.some(k => cabs(R.v(id + '.' + k)) > 100);
    },
    coil(id) {
      return !!S.coil[id];
    },
    motor,
    m3info,
    cur(tag) {
      return cabs(R.cur[tag] || C0);
    },
    srcI(id) {
      return Math.max(
        ...Object.entries(R.cur)
          .filter(([k]) => k.startsWith('pole:' + id + ':'))
          .map(([, c]) => cabs(c)),
        0
      );
    },
    srcOn: id => srcOn(byId[id]),
    srcP(id) {
      const c = R.cur['pole:' + id + ':L'] || R.cur['pole:' + id + ':L1'];
      if (!c) return 0;
      const u = csub(R.v(id + '.L'), R.v(id + '.N'));
      return u[0] * c[0] + u[1] * c[1];
    },
    ondP(id) {
      return S.ond[id] ? (byId[id].p || {}).P || 3000 : 0;
    },
    charging: id => !!S.ve[id],
    fault() {
      const m = [];
      for (const d of devs) {
        if (S.trip[d.id])
          m.push(`${d.lab} a déclenché (${S.trip[d.id] === 'cc' ? 'court-circuit' : 'surcharge'})`);
        if (d.ty === 'qf3' && S.fuse[d.id] && Object.values(S.fuse[d.id]).some(Boolean))
          m.push(`Fusible fondu sur ${d.lab}`);
      }
      for (const g of Object.keys(S.idTrip)) if (S.idTrip[g]) m.push(`Le différentiel ${g} a déclenché`);
      if (m.length) {
        const last = [...log].reverse().find(x => x.k === 'ko');
        return m.join(' · ') + (last ? ' — ' + last.m : '');
      }
      return null;
    },
    set(id, v) {
      st[id] = v;
      settle();
    },
    toggle(id, k) {
      const t = byId[id].ty;
      if ((t === 'dj' || t === 'id2') && S.trip[id]) {
        delete S.trip[id];
        tlog(`Réarmement de ${byId[id].lab}.`);
      }
      if (t === 'trf') {
        if (S.burnt[id]) {
          delete S.burnt[id];
          tlog(`${byId[id].lab} réarmé.`);
        }
        return settle();
      }
      if (Array.isArray(st[id])) {
        const v = [...st[id]];
        v[k || 0] = v[k || 0] ? 0 : 1;
        st[id] = v;
      } else if (DEV[t].act === 'toggle3') st[id] = (st[id] + 1) % 3;
      else if (DEV[t].act === 'toggle4') st[id] = ((st[id] || 0) + 1) % 4;
      else if (t === 'det') S.timer[id] = (byId[id].p && byId[id].p.T) || 20;
      else st[id] = st[id] ? 0 : 1;
      settle();
    },
    presence(id) {
      S.timer[id] = (byId[id].p || {}).T || 20;
      settle();
    },
    press(id) {
      press[id] = 1;
      settle();
    },
    release(id) {
      press[id] = 0;
      settle();
    },
    pulse(id) {
      api.press(id);
      api.release(id);
    },
    tick(sec) {
      let t = sec;
      while (t > 0) {
        const dt = Math.min(0.25, t);
        tick(dt);
        t -= dt;
      }
    },
    plug(id, app) {
      S.plug[id] = app;
      settle();
    },
    breaker(id) {
      const d = byId[id];
      if (S.trip[id] || S.idTrip[gid(d)]) {
        delete S.trip[id];
        S.idTrip[gid(d)] = false;
        S.man[id] = 1;
        tlog(`Réarmement de ${d.lab}.`);
      } else {
        S.man[id] = S.man[id] ? 0 : 1;
        tlog(`${d.lab} ${S.man[id] ? 'fermé (sous tension)' : 'ouvert (hors tension)'}.`);
      }
      settle();
    },
    rearm() {
      S.trip = {};
      S.idTrip = {};
      for (const d of devs) if (d.ty === 'src' || d.ty === 'src3') S.man[d.id] = 1;
      settle();
    },
    rtt(id) {
      if (S.rtTrip[id]) {
        S.rtTrip[id] = false;
        tlog(`${byId[id].lab} réarmé.`);
      } else {
        S.rtTrip[id] = true;
        tlog(`Essai : ${byId[id].lab} déclenché (bouton test).`);
      }
      settle();
    },
    fuseFix(id) {
      S.fuse[id] = {};
      tlog(`Fusibles de ${byId[id].lab} remplacés.`);
      settle();
    },
    lampFix(id) {
      delete S.burnt[id];
      tlog(`${byId[id].lab} remplacée.`);
      settle();
    },
    touch(id) {
      const d = byId[id];
      S.touch = id + '.PE';
      R = solveAll();
      const I = cabs(R.cur.body || C0),
        mA = Math.round(I * 1000),
        U = Math.round(cabs(R.v(id + '.PE')));
      settle();
      S.touch = null;
      settle();
      const tripped = Object.values(S.idTrip).some(Boolean);
      let msg;
      if (mA < 1)
        msg = `Tu touches la carcasse de ${d.lab} : rien, elle est à ${U} V. La terre fait son travail.`;
      else if (mA < 10)
        msg = `Picotement en touchant ${d.lab} : la carcasse est à ${U} V (${mA} mA dans le corps).`;
      else
        msg = `ÉLECTRISATION ! La carcasse de ${d.lab} est à ${U} V : ${mA} mA traversent ton corps. ${tripped ? 'Le différentiel 30 mA a déclenché et t’a sauvé.' : 'Rien n’a déclenché !'}`;
      tlog(msg, mA >= 10 ? 'ko' : 'info');
      return { mA, U, msg };
    },
    // contact direct : une main sur un point quelconque (nœud), les pieds à la terre
    touchAt(node) {
      const before = new Set([
        ...Object.keys(S.idTrip).filter(g => S.idTrip[g]),
        ...Object.keys(S.trip).filter(k => S.trip[k] === 'dd')
      ]);
      S.touch = node;
      R = solveAll();
      const I = cabs(R.cur.body || C0),
        U = cabs(R.v(node));
      settle();
      S.touch = null;
      settle();
      const cut =
        Object.keys(S.idTrip).some(g => S.idTrip[g] && !before.has(g)) ||
        Object.keys(S.trip).some(k => S.trip[k] === 'dd' && !before.has(k));
      return { mA: I * 1000, U, cut };
    },
    // reprend l'état d'une simulation précédente (après une modification du câblage)
    adopt(prev) {
      copyFrom(prev);
      settle();
    },
    reset() {
      for (const k of [
        'trip',
        'idTrip',
        'fuse',
        'rtTrip',
        'heat',
        'hum',
        'timer',
        'coil',
        'last',
        've',
        'ond'
      ])
        S[k] = {};
      S.burnt = {};
      init();
      settle();
    }
  };
  return api;
}

// ---------- vérification d'un montage ----------
function wiresFromNets(C) {
  const w = [];
  for (const n of C.nets) {
    const c = n[n.length - 1],
      t = n.slice(0, -1);
    for (let i = 1; i < t.length; i++) w.push({ a: t[i - 1], b: t[i], c });
  }
  return w;
}
function runTest(circ, wires, opts) {
  const s = makeSim(circ, wires, opts),
    msgs = [];
  const T = Object.assign(Object.create(s), {
    raw: s,
    expect(id, v, m) {
      const fl = s.fault();
      if (fl) {
        msgs.push(fl);
        return;
      }
      const l = s.lit(id);
      if (!!l !== !!v) {
        if (v && circ.dev.find(d => d.id === id).ty === 'lamp' && s.bright(id) > 0.03)
          msgs.push(
            `${circ.dev.find(d => d.id === id).lab} éclaire faiblement (${Math.round(s.bright(id) * 100)} %) : des récepteurs sont branchés en série au lieu d'être en parallèle.`
          );
        else msgs.push(m);
      } else if (!v && s.live(id) && circ.dev.find(d => d.id === id).ty !== 'voy')
        msgs.push(
          `${circ.dev.find(d => d.id === id).lab} est éteint(e) mais encore relié(e) à la phase : c'est la PHASE qu'il faut couper, pas le neutre.`
        );
    },
    fail(m) {
      msgs.push(m);
    }
  });
  for (const k of ['set', 'press', 'release', 'pulse', 'tick', 'plug', 'presence', 'rtt']) {
    const o = s[k];
    T[k] = (...a) => {
      o(...a);
      const fl = s.fault();
      if (fl && !msgs.includes(fl)) msgs.push(fl);
    };
  }
  const fl0 = s.fault();
  if (fl0) msgs.push(fl0);
  if (!fl0)
    try {
      circ.test(T);
    } catch (e) {
      msgs.push('Erreur de test : ' + e.message);
    }
  return [...new Set(msgs)];
}
function checkWiring(circ, wires) {
  const errs = [];
  if (!wires.length) return ["Aucun fil posé pour l'instant."];
  const p = {};
  const f = x => {
    if (p[x] === undefined) p[x] = x;
    while (p[x] !== x) x = p[x] = p[p[x]];
    return x;
  };
  const un = (x, y) => {
    const a = f(x),
      b = f(y);
    if (a !== b) p[a] = b;
  };
  for (const w of wires) un(w.a, w.b);
  for (const d of circ.dev) {
    if (DEV[d.ty].bus) DEV[d.ty].t.forEach(k => un(d.id + '.' + DEV[d.ty].t[0], d.id + '.' + k));
    if (d.ty === 'dj') {
      un(d.id + '.1', d.id + '.2');
      un(d.id + '.3', d.id + '.4');
    }
  }
  const srcs = circ.dev.filter(d => d.ty === 'src' || d.ty === 'src3');
  const nR = new Set(srcs.map(d => f(d.id + '.N'))),
    peR = new Set(srcs.map(d => f(d.id + '.PE')));
  const col = new Set();
  for (const w of wires) {
    const r = f(w.a);
    if (nR.has(r) && w.c !== 'N') col.add('Un fil relié au neutre doit être bleu.');
    if (peR.has(r) && w.c !== 'PE') col.add('Un fil relié à la terre doit être vert-jaune.');
    if (!nR.has(r) && !peR.has(r) && (w.c === 'N' || w.c === 'PE'))
      col.add(
        'Le bleu et le vert-jaune sont réservés au neutre et à la terre : jamais pour une phase, un retour ou la commande.'
      );
  }
  errs.push(...col);
  for (const d of circ.dev)
    if (DEV[d.ty].t.includes('PE') && DEV[d.ty].cl1 && !peR.has(f(d.id + '.PE')))
      errs.push(`${d.lab} : la borne de terre (PE) n'est pas raccordée à la barrette de terre.`);
  errs.push(...runTest(circ, wires));
  return [...new Set(errs)];
}

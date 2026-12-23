/**
 * Mode Ascension
 *
 * 500 questions toujours dans le même ordre, de la plus simple à la plus difficile :
 * 10 niveaux de 50, 20 % de vrai/faux (moitié vrais, moitié faux), surtout des QCM,
 * des thèmes et des formes de questions qui varient sans cesse.
 */

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function withSeed(seed, fn) {
  const o = Math.random;
  Math.random = mulberry32(seed);
  try {
    return fn();
  } finally {
    Math.random = o;
  }
}
const ASC_TARGET = 500; // questions de l'Ascension
const ASC_POOL = 10000; // réservoir dans lequel on les choisit
const ASC_PAL = 50; // un palier (et un niveau) tous les 50 étages
let ASC_N = ASC_TARGET;
let ASC = null;
const strip = s => s.replace(/\*\*/g, '').replace(/\*/g, '').trim();
const ASC_V = 4,
  ASC_GCAP = 400;
const GCAP = { moy: 60, serie: 120, idAval: 150, diagGen: 90, ipCode: 120, conformite: 120 };
const MT = {
  bases: 1,
  pse: 1.4,
  general: 1.8,
  securite: 1.5,
  maths: 1.5,
  energie: 2,
  comm: 2,
  puissance: 2,
  mesures: 2,
  reseau: 2,
  cables: 2,
  eclairage: 2,
  schemas: 2,
  logement: 2.5,
  protections: 2.5,
  alternatif: 3,
  pieces: 3,
  maintenance: 3,
  moteurs: 3,
  tableau: 3.5,
  industriel: 3.5,
  depannage: 3.4
};
const GT = {
  conv: 1.2,
  pct: 1.2,
  convL: 1.2,
  calibreMulti: 1.2,
  moy: 1.4,
  aire: 1.4,
  poids: 1.4,
  ohm: 1.5,
  pui: 1.5,
  courantP: 1.5,
  periode: 1.6,
  crete: 1.8,
  ipCode: 1.6,
  lumen: 1.6,
  regle3: 1.6,
  serie: 2.2,
  para: 2.6,
  energie: 2.2,
  cout: 2.4,
  rendement: 2.4,
  joule: 2.6,
  cosphi: 2.6,
  vitesse: 2.6,
  pytha: 2.4,
  contin: 2.4,
  isolR: 2.4,
  echelle: 2.2,
  calibreDj: 2.4,
  prisesCircuit: 2.4,
  nbId: 2.6,
  prisesPiece: 2.4,
  sdbVol: 2.6,
  contact: 2.4,
  bruit: 2.4,
  pv: 2.6,
  eco: 2.4,
  modules: 2.8,
  iMoteur: 2.8,
  cosRel: 2.8,
  resistivite: 3.2,
  tri: 3.2,
  triV: 3.2,
  chute: 3.6,
  sectionChoix: 3.2,
  thermique: 3.2,
  idCal: 3.4,
  conformite: 3.2,
  aMcal: 3.4,
  ac3: 3.2,
  thermiqueRange: 3.4,
  diagGen: 3.4,
  mesureGen: 3.2,
  idAval: 3.4,
  dimSection: 3.8
};
const LEVELS = [
  'Échauffement',
  'Les bases',
  'Apprenti',
  'Apprenti confirmé',
  'Compagnon',
  'Ouvrier qualifié',
  'Technicien',
  "Chef d'équipe",
  'Expert',
  'Maître électricien'
];
const lvl = i => LEVELS[Math.min(9, Math.floor(i / (ASC_N / 10)))];
function coursQs(m) {
  const out = [],
    lines = (m.cours0 || m.cours).split('\n').map(l => l.trim());
  const pool = [
    ...new Set(
      ((m.cours0 || m.cours).match(/\*\*(.+?)\*\*/g) || [])
        .map(x => x.slice(2, -2))
        .filter(x => x.length <= 45)
    )
  ];
  const dig = s => /\d/.test(s),
    N = lines.length,
    seenT = new Set();
  let h = '',
    tb = null,
    tbH = '',
    tbPos = 0;
  const tag = (it, src, pos, extra = 0) => {
    it.src = src;
    it.pos = pos;
    it.dx = extra;
    return it;
  };
  const flushT = () => {
    if (!tb || tb.length < 3) {
      tb = null;
      return;
    }
    const head = tb[0].map(strip),
      rows = tb.slice(1).map(r => r.map(strip)),
      firsts = rows.map(r => r[0]);
    for (const r of rows)
      for (let c = 1; c < head.length; c++) {
        if (firsts.filter(x => x === r[0]).length > 1) continue;
        const a = r[c];
        if (!a || a.length > 90) continue;
        const ds = [...new Set(rows.map(x => x[c]).filter(x => x && x !== a))];
        if (ds.length < 2) continue;
        const dd = shuf(ds).slice(0, 3);
        out.push(
          tag(
            q(
              `Dans le tableau « ${tbH} » du cours, pour la ligne « ${r[0]} », que trouve-t-on dans la colonne « ${head[c]} » ?`,
              [a, ...dd],
              `Tableau du cours : ${m.t}`
            ),
            'table',
            tbPos,
            dig(a) ? 0.3 : 0
          )
        );
        const col = rows.map(x => x[c]);
        if (col.filter(x => x === a).length === 1) {
          const rs = shuf([...new Set(firsts)].filter(x => x !== r[0])).slice(0, 3);
          if (rs.length >= 2)
            out.push(
              tag(
                q(
                  `Dans le tableau « ${tbH} » du cours, quelle ligne a « ${a} » dans la colonne « ${head[c]} » ?`,
                  [r[0], ...rs],
                  `Tableau du cours : ${m.t}`
                ),
                'tableR',
                tbPos,
                0.2
              )
            );
        }
        // un vrai/faux de temps en temps (1 case sur 5), plus souvent faux que vrai, pour équilibrer avec les vrai/faux écrits à la main (surtout vrais)
        if (Math.random() < 0.2) {
          const ok = Math.random() < 0.35;
          out.push(
            tag(
              vf(
                `Dans le tableau « ${tbH} », pour « ${r[0]} », la colonne « ${head[c]} » indique : ${ok ? a : dd[0]}.`,
                ok,
                ok ? `Vrai. Tableau du cours : ${m.t}` : `Faux : c'est ${a}. Tableau du cours : ${m.t}`
              ),
              ok ? 'vfTab' : 'vfTabF',
              tbPos,
              dig(a) ? 0.3 : 0
            )
          );
        }
      }
    tb = null;
  };
  lines.forEach((ln, li) => {
    const pos = li / N;
    if (ln.startsWith('|')) {
      if (!tb) {
        tb = [];
        tbH = h;
        tbPos = pos;
      }
      tb.push(
        ln
          .replace(/^\||\|$/g, '')
          .split('|')
          .map(x => x.trim())
      );
      return;
    }
    flushT();
    if (ln.startsWith('# ')) {
      h = strip(ln.slice(2)).replace(/^\d+\.\s*/, '');
      return;
    }
    if (ln.startsWith('## ')) {
      h = strip(ln.slice(3));
      return;
    }
    const body = ln.replace(/^(- |> |! |= )/, '');
    const bs = (body.match(/\*\*(.+?)\*\*/g) || []).map(x => x.slice(2, -2));
    for (const b of bs) {
      if (b.length > 45 || b.length < 2) continue;
      const cand = pool.filter(x => x !== b && dig(x) === dig(b) && !body.includes('**' + x + '**'));
      if (cand.length < 3) continue;
      const txt = body
        .replace('**' + b + '**', '_____')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '');
      if (txt.length < 30 || /:\s*_____\s*$/.test(txt)) continue;
      const near = shuf(cand)
        .sort((x, y) => Math.abs(x.length - b.length) - Math.abs(y.length - b.length))
        .slice(0, 6);
      const ds = shuf(near).slice(0, 3),
        src = `Cours : ${m.t} › ${h}`,
        d = dig(b) ? 0.3 : 0;
      out.push(
        tag(q(`Complète la phrase du cours (${h || m.t}) : ${txt}`, [b, ...ds], src), 'cloze', pos, d)
      );
      // un vrai/faux de temps en temps (1 phrase sur 5), plus souvent faux que vrai, pour équilibrer avec les vrai/faux écrits à la main (surtout vrais)
      const full = strip(body);
      if (full.length <= 220 && txt.length <= 220 && !seenT.has(full) && Math.random() < 0.2) {
        seenT.add(full);
        const ok = Math.random() < 0.35;
        out.push(
          tag(
            ok
              ? vf(`${h || m.t} : ${full}`, true, `Vrai. ${src}`)
              : vf(
                  `${h || m.t} : ${txt.replace('_____', ds[0])}`,
                  false,
                  `Faux : il ne fallait pas « ${ds[0]} » mais « ${b} ». La phrase juste : ${full}`
                ),
            ok ? 'vfT' : 'vfF',
            pos,
            d
          )
        );
      }
    }
  });
  flushT();
  return out;
}
const KB = {
  tableR: 1.8,
  vfTab: 0.3,
  vfTabF: 1.2,
  vfT: 0,
  glossTD: 0.6,
  vfS: 0.6,
  symq: 0.8,
  symf: 1,
  vfF: 1,
  cloze: 1,
  qcmS: 1.1,
  glossDT: 1.2,
  table: 1.6,
  multi: 1.6,
  trouS: 1.4,
  errS: 2,
  numS: 2.2
};
function ascScore(it, m) {
  let s = 0.6 * (MT[m.id] || 2.5) + 0.5 * (it.pos || 0) + (it.dx || 0) + Math.random() * 0.4;
  if (it.src === 'gen') s += (GT[it.g] || 2.5) + Math.random() * 0.5;
  else s += KB[it.src] || 1;
  if (it.k === 'trou') s += 0.15 * ((it.t.match(/\[/g) || []).length - 1);
  if (it.k === 'err') s += 0.2 * ((it.t.match(/\{/g) || []).length - 1);
  const L = (it.t || '').length;
  if (L > 150) s += 0.3;
  if (L > 250) s += 0.3;
  return s;
}
/**
 * Transforme un calcul (num) en QCM : la bonne valeur + 3 erreurs classiques
 * (facteur 2, facteur 10, √3 ou √2 oublié). Renvoie null si on ne trouve pas 3 leurres nets.
 */
function numToQcm(it) {
  const r = +it.r;
  if (!isFinite(r) || r <= 0) return null;
  const dec = Number.isInteger(r) ? 0 : Math.abs(r) < 1 ? 3 : 2;
  const fmt = v => v.toLocaleString('fr-FR', { maximumFractionDigits: dec }) + (it.u ? ' ' + it.u : '');
  const good = fmt(r),
    tol = Math.max(it.tol || 0.02, 0.02);
  const seen = new Set([good]),
    ds = [];
  // conversions : erreurs de puissance de 10 ; calculs : erreurs de formule
  const conv = /convert/i.test(it.t) || ['conv', 'convL'].includes(it.g);
  const facts = conv
    ? [10, 0.1, 100, 0.01, 1000, 0.001]
    : [2, 0.5, 10, 0.1, Math.sqrt(3), 1 / Math.sqrt(3), Math.SQRT2, 1 / Math.SQRT2, 1.5, 0.75];
  for (const f of shuf(facts)) {
    const v = r * f;
    if (Math.abs(v - r) / r <= tol * 2) continue;
    const t = fmt(Number.isInteger(r) && v >= 1 ? Math.round(v) : v);
    if (seen.has(t) || /^0( |$)/.test(t)) continue;
    seen.add(t);
    ds.push(t);
    if (ds.length === 3) break;
  }
  if (ds.length < 3) return null;
  return { ...q(it.t, [good, ...ds], it.x), g: it.g };
}
/**
 * Choisit les 500 questions dans le réservoir P (trié du plus simple au plus dur).
 * Chaque niveau de 50 prend sa tranche de difficulté et respecte des quotas :
 * 10 vrai/faux (5 vrais, 5 faux), des calculs, trous, erreurs, symboles, multimètre,
 * le reste en QCM pris tour à tour dans des formes différentes.
 */
function ascPick(P) {
  const NL = 10,
    per = ASC_TARGET / NL,
    used = new Set(),
    genUse = {},
    modUse = {};
  const QUOTA = { vfT: 5, vfF: 5, num: 5, trou: 2, err: 2, sym: 2, multi: 1 };
  const QSRC = ['qcmS', 'cloze', 'glossTD', 'gen', 'table', 'glossDT', 'tableR'];
  const QCAP = { qcmS: 12, cloze: 8, glossTD: 5, gen: 8, table: 4, glossDT: 3, tableR: 2 };
  const slot = x => (x.k === 'vf' ? (x.v ? 'vfT' : 'vfF') : x.k === 'symq' || x.k === 'symf' ? 'sym' : x.k);
  const ok = (x, lvMod, strict = true) =>
    !used.has(x) &&
    (lvMod[x.m.id] || 0) < (strict ? 3 : 5) &&
    (!strict || (modUse[x.m.id] || 0) < 30) &&
    !(x.g && (genUse[x.g] || 0) >= (strict ? 3 : 6));
  const take = (x, lvMod, out) => {
    used.add(x);
    out.push(x);
    lvMod[x.m.id] = (lvMod[x.m.id] || 0) + 1;
    modUse[x.m.id] = (modUse[x.m.id] || 0) + 1;
    if (x.g) genUse[x.g] = (genUse[x.g] || 0) + 1;
  };
  const all = shuf(P.slice());
  const L = [];
  for (let lv = 0; lv < NL; lv++) {
    const a = Math.floor((lv * P.length) / NL),
      b = Math.floor(((lv + 1) * P.length) / NL),
      w = b - a;
    // zones de recherche : la tranche de difficulté du niveau, ses voisines, puis tout le réservoir
    const zones = [P.slice(a, b), P.slice(Math.max(0, a - w), a), P.slice(b, b + w), P.slice(0, a), all].map(
      z => shuf(z.slice())
    );
    const out = [],
      lvMod = {};
    const fill = (pred, n, strict = true) => {
      let got = 0;
      for (const z of zones)
        for (const x of z) {
          if (got >= n || out.length >= per) return got;
          if (pred(x) && ok(x, lvMod, strict)) {
            take(x, lvMod, out);
            got++;
          }
        }
      return got;
    };
    // 1. les quotas de formes (dont 10 vrai/faux : 5 vrais, 5 faux)
    for (const [sl, n] of Object.entries(QUOTA)) fill(x => slot(x) === sl, n);
    // 2. les QCM, une forme après l'autre pour varier
    const qc = {};
    for (let round = 0, progress = true; out.length < per && progress; round++) {
      progress = false;
      for (const src of QSRC) {
        if (out.length >= per || (qc[src] || 0) >= QCAP[src]) continue;
        if (fill(x => x.k === 'qcm' && x.src === src, 1)) {
          qc[src] = (qc[src] || 0) + 1;
          progress = true;
        }
      }
    }
    // 3. si ça ne suffit pas : n'importe quelle question hors vrai/faux, contraintes assouplies
    fill(x => x.k !== 'vf', per, false);
    // ordre : du plus simple au plus dur, sans deux fois de suite le même thème ni la même forme
    out.sort((x, y) => x.key - y.key);
    let prev = null;
    while (out.length) {
      let i = out.findIndex(x => !prev || (x.m.id !== prev.m.id && slot(x) !== slot(prev)));
      if (i < 0) i = out.findIndex(x => x.m.id !== prev.m.id);
      if (i < 0) i = 0;
      prev = out.splice(i, 1)[0];
      L.push(prev);
    }
  }
  return L;
}
function buildAsc() {
  return withSeed(20261212, () => {
    const P = [],
      keys = new Set();
    const key = it => it.k + '|' + it.t + '|' + JSON.stringify(it.a ? it.a[0] : it.r != null ? it.r : it.v);
    const add = (it, m, src) => {
      const k = key(it);
      if (keys.has(k)) return false;
      keys.add(k);
      const o = { ...it, m: it.m || m };
      if (src) o.src = src;
      o.sc = ascScore(o, m);
      P.push(o);
      return true;
    };
    const G0 = m => (m.gloss || []).slice(0, m._g0 != null ? m._g0 : (m.gloss || []).length),
      E0 = m => m.ex.filter(e => !e._new);
    const allDefs = MODS.flatMap(m => G0(m).map(g => g[1])),
      allTerms = MODS.flatMap(m => G0(m).map(g => g[0]));
    for (const m of MODS) {
      coursQs(m).forEach(x => add(x, m));
      const mg = G0(m),
        mx = E0(m);
      mg.forEach(([t, d], gi) => {
        const pos = (gi / mg.length) * 0.5;
        const ds = (mg.length >= 4 ? mg.map(g => g[1]) : allDefs).filter(x => x !== d);
        add(
          { ...q(`Que signifie « ${t} » ?`, [d, ...shuf(ds).slice(0, 3)], `Vocabulaire : ${m.t}`), pos },
          m,
          'glossTD'
        );
        const ts = (mg.length >= 4 ? mg.map(g => g[0]) : allTerms).filter(x => x !== t);
        add(
          {
            ...q(`Quel mot correspond à : « ${d} » ?`, [t, ...shuf(ts).slice(0, 3)], `Vocabulaire : ${m.t}`),
            pos
          },
          m,
          'glossDT'
        );
      });
      mx.forEach((e, ei) => {
        const src = { qcm: 'qcmS', vf: 'vfS', trou: 'trouS', err: 'errS', num: 'numS', multi: 'multi' }[e.k];
        if (src) add({ ...e, pos: ei / mx.length }, m, src);
      });
    }
    const sch = MODS.find(m => m.id === 'schemas') || MODS[0];
    SYM.forEach(sy => {
      add({ k: 'symq', s: sy, t: 'Symbole : ' + sy.n, x: `Symbole : ${sy.n}` }, sch, 'symq');
      add({ k: 'symf', s: sy, t: 'Trouve : ' + sy.n, x: `Symbole : ${sy.n}` }, sch, 'symf');
    });
    // complète avec des calculs générés (toujours les mêmes grâce à la graine)
    const gm = MODS.flatMap(m => (m.gens || []).filter(g => GENS[g]).map(g => [g, m])).filter(
      (x, i, a) => a.findIndex(y => y[0] === x[0]) === i
    );
    let live = gm.slice(),
      round = 0;
    while (P.length < ASC_POOL && live.length && round < ASC_GCAP) {
      const next = [];
      for (const [g, m] of live) {
        if (P.length >= ASC_POOL) break;
        if (round >= (GCAP[g] || 360)) continue;
        let got = false;
        for (let t = 0; t < 40 && !got; t++) {
          let it = GENS[g]();
          it.g = g;
          // 7 calculs sur 10 deviennent des QCM (les autres restent à taper)
          if (it.k === 'num' && Math.random() < 0.7) it = numToQcm(it) || it;
          got = add(it, m, 'gen');
        }
        if (got) next.push([g, m]);
      }
      live = next;
      round++;
    }
    // difficulté globale + rang dans son thème : chaque niveau garde des thèmes variés
    P.sort((a, b) => a.sc - b.sc);
    P.forEach((x, i) => (x.gr = i / P.length));
    const byM = {};
    P.forEach(x => (byM[x.m.id] = byM[x.m.id] || []).push(x));
    Object.values(byM).forEach(a => a.forEach((x, i) => (x.lr = i / a.length)));
    P.forEach(x => (x.key = 0.6 * x.gr + 0.4 * x.lr));
    P.sort((a, b) => a.key - b.key);
    const L = ascPick(P);
    ASC_N = L.length;
    return L;
  });
}
function ascData() {
  if (!ASC) ASC = buildAsc();
  return ASC;
}
function ascState() {
  let A = S.asc;
  if (!A || A.v !== ASC_V) {
    A = S.asc = { v: ASC_V, best: 0, pal: 0, pos: 0, runs: 0, chrono: (A && A.chrono) || 0 };
    save();
  }
  return A;
}
function ascHome(back = home) {
  ascData();
  const A = ascState();
  const pals = [];
  for (let p = 0; p <= A.pal; p += ASC_PAL) pals.push(p);
  app.innerHTML = `<div class="wrap" style="--c:#e65100;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead asc-h"><h2>L'Ascension</h2><p style="margin:6px 0 0;font-weight:700">Grimpe le pylône : ${ASC_N.toLocaleString('fr-FR')} questions classées de la plus simple à la plus dure, tous les thèmes mélangés. L'ordre ne change jamais : idéal pour bachoter.</p>
 <div class="ascstats"><div><b>${A.best.toLocaleString('fr-FR')}</b><small>record (étage)</small></div><div><b>${A.pal.toLocaleString('fr-FR')}</b><small>dernier palier</small></div><div><b>${A.chrono}</b><small>record chrono</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="g1"><span class="gi">${ic('flame')}</span><span><b>Ascension · 3 fusibles</b><small>chaque erreur grille un fusible ; à 0, la montée s'arrête. Un palier tous les ${ASC_PAL} étages.</small></span></button>
  <button class="game" id="g2"><span class="gi">${ic('book')}</span><span><b>Bachotage libre</b><small>sans fusibles, reprends là où tu t'étais arrêté (étage ${(A.pos + 1).toLocaleString('fr-FR')} · ${lvl(A.pos)})</small></span></button>
  <button class="game" id="g3"><span class="gi">${ic('bolt')}</span><span><b>Contre-la-montre · 60 s</b><small>un maximum de bonnes réponses en une minute (questions des 6 premiers niveaux, au hasard)</small></span></button>
 </div>
 <div class="note" style="margin-top:12px"><label style="font-weight:800">Partir du palier <select id="pal">${pals.map(p => `<option value="${p}">${p === 0 ? 'Sol (question 1)' : 'Étage ' + p.toLocaleString('fr-FR') + ' · ' + lvl(p)}</option>`).join('')}</select></label>
 <p style="margin:8px 0 0;font-size:14px;color:var(--ink2)">Chaque palier de ${ASC_PAL} étages atteint pendant une ascension est débloqué : tu pourras repartir de là.</p></div>
 <h3 class="sec" style="font-size:24px">Les 10 niveaux</h3><div class="note route">${ascRoute()}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#g1').onclick = () => go(() => ascRun(+$('#pal').value, true, () => ascHome(back)));
  $('#g2').onclick = () => go(() => ascRun(A.pos, false, () => ascHome(back)));
  $('#g3').onclick = () => go(() => ascChrono(() => ascHome(back)));
}
function ascRoute() {
  const L = ascData(),
    n = Math.ceil(ASC_N / 10),
    out = [];
  for (let k = 0; k < 10; k++) {
    const sl = L.slice(k * n, (k + 1) * n),
      c = {};
    sl.forEach(x => (c[x.m.t] = (c[x.m.t] || 0) + 1));
    const top = Object.entries(c)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(x => x[0]);
    const calc = Math.round((sl.filter(x => x.k === 'num').length / sl.length) * 100);
    out.push(
      `<li><b>${(k * n + 1).toLocaleString('fr-FR')} · ${LEVELS[k]}</b><br><small>surtout : ${esc(top.join(', '))} · ${calc} % de calculs</small></li>`
    );
  }
  return `<ul class="chk lv">${out.join('')}</ul>`;
}
function ascChrono(back) {
  const A = ascState(),
    pool = ascData()
      .slice(0, isPro() ? Math.ceil(ASC_N * 0.6) : FREE.asc)
      .filter(x => x.k === 'qcm' || x.k === 'vf');
  const T = 60,
    t0 = Date.now();
  let n = 0,
    ko = 0,
    timer = null,
    stop = false;
  const end = () => {
    stop = true;
    clearInterval(timer);
    const rec = n > A.chrono;
    if (rec) A.chrono = n;
    save();
    topbar();
    app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="card res"><h2>${rec ? 'Nouveau record !' : 'Temps écoulé !'}</h2><div class="big">${n}</div><p style="font-weight:700">bonnes réponses en ${T} s · ${ko} erreur${ko > 1 ? 's' : ''} · record : ${A.chrono}</p>
  <div class="acts" style="justify-content:center"><button class="btn" id="re">Rejouer</button><button class="btn y" id="fin">Terminer</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    $('#re').onclick = () => go(() => ascChrono(back));
  };
  const step = () => {
    if (stop) return;
    const it = pick(pool);
    app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b id="tm">${T}</b><small>secondes</small></div><div class="alt" style="text-align:right"><b>${n}</b><small>bonnes réponses</small></div></div>
  <div class="altbar"><i id="tb" style="width:100%"></i></div><div class="card"><div class="kind">${ic(KINDS[it.k][1])} ${KINDS[it.k][0]}</div><div id="ex"></div><div id="fb"></div></div></div>`;
    $('#quit').onclick = () => {
      stop = true;
      clearInterval(timer);
      go(back);
    };
    tick();
    let done = false;
    carnetSetCtx(it, $('#ex'));
    $('#ex').closest('.card').classList.add('pcard', 'enter');
    R[it.k](it, $('#ex'), (ok, extra) => {
      if (done || stop) return;
      done = true;
      const pk = carnetPeeked();
      carnetDone();
      fxAnswer($('#ex').closest('.card'), ok, false);
      bump(ok, ok && !pk ? 1 : 0);
      if (ok) {
        n++;
        setTimeout(step, 350);
        return;
      }
      ko++;
      $('#fb').innerHTML =
        `<div class="fb ko">${esc(extra || (it.k === 'vf' ? `C'était ${it.v ? 'VRAI' : 'FAUX'}.` : ''))}</div>`;
      setTimeout(step, 1600);
    });
  };
  const tick = () => {
    const left = Math.max(0, T - (Date.now() - t0) / 1000);
    const tm = $('#tm'),
      tb = $('#tb');
    if (tm) tm.textContent = Math.ceil(left);
    if (tb) tb.style.width = (left / T) * 100 + '%';
    if (left <= 0) end();
  };
  timer = setInterval(tick, 250);
  step();
}
function ascRun(start, lives, back) {
  const L = ascData(),
    A = ascState();
  let i = start,
    fuses = lives ? 3 : 0,
    okRun = 0,
    koRun = 0;
  const over = () => {
    const reached = i;
    if (lives) {
      A.runs++;
      A.best = Math.max(A.best, reached);
      A.pal = Math.max(A.pal, Math.floor(reached / ASC_PAL) * ASC_PAL);
    }
    save();
    topbar();
    app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="card res"><h2>${lives ? 'Plus de fusibles !' : 'Pause'}</h2><div class="big">Étage ${reached.toLocaleString('fr-FR')}</div><p style="font-weight:700">${okRun} bonnes réponses · ${koRun} erreurs${lives ? ` · record : ${A.best.toLocaleString('fr-FR')}` : ''}</p>${lives ? `<p style="font-weight:700">Palier débloqué : ${A.pal.toLocaleString('fr-FR')}</p>` : ''}
  <div class="acts" style="justify-content:center">${lives ? `<button class="btn" id="pal">Repartir du palier ${A.pal.toLocaleString('fr-FR')}</button>` : ''}<button class="btn y" id="fin">Terminer</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    const p = $('#pal');
    if (p) p.onclick = () => go(() => ascRun(A.pal, true, back));
  };
  const step = () => {
    // version découverte : la montée s'arrête après les premières questions
    if (!isPro() && i >= FREE.asc) return go(() => proScreen(back, "la suite de l'Ascension"));
    if (i >= L.length) {
      A.best = L.length;
      save();
      app.innerHTML = `<div class="wrap player"><div class="card res"><h2>Sommet atteint !</h2><div class="big">${L.length.toLocaleString('fr-FR')}</div><p>Tu as gravi tout le pylône. Respect.</p><div class="acts" style="justify-content:center"><button class="btn y" id="fin">Terminer</button></div></div></div>`;
      $('#fin').onclick = () => go(back);
      return;
    }
    const it = L[i],
      [kn, ki] = KINDS[it.k] || ['Question', 'bolt'];
    const pc = (i / L.length) * 100;
    app.innerHTML = `<div class="wrap player" style="--c:${(it.m && it.m.col) || '#e65100'}">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Étage ${(i + 1).toLocaleString('fr-FR')}</b><small>/ ${L.length.toLocaleString('fr-FR')} · ${lvl(i)}${lives ? ` · record ${A.best.toLocaleString('fr-FR')}` : ' · bachotage'}</small></div>${lives ? `<div class="fuses" style="margin:0">${[0, 1, 2].map(k => `<svg viewBox="0 0 24 24" fill="none" stroke="${k < fuses ? 'var(--ink)' : 'var(--ko)'}" stroke-width="2" style="opacity:${k < fuses ? 1 : 0.35}">${IC.fuse}${k < fuses ? '' : '<path d="M10 9l4 6"/>'}</svg>`).join('')}</div>` : ''}</div>
  <div class="altbar"><i style="width:${Math.max(0.5, pc)}%"></i>${[1, 2, 3, 4, 5, 6, 7, 8, 9]
    .map(k => k * ASC_PAL)
    .map(v => `<span style="left:${(v / L.length) * 100}%"></span>`)
    .join('')}</div>
  <div class="card"><div class="kind">${ic(ki)} ${kn}${it.m ? ` <span class="tag" style="font-family:Nunito">${esc(it.m.t)}</span>` : ''}</div><div id="ex"></div><div id="fb"></div></div></div>`;
    $('#quit').onclick = () => {
      if (!lives) {
        A.pos = i;
        save();
      }
      over();
    };
    carnetSetCtx(it, $('#ex'));
    $('#ex').closest('.card').classList.add('pcard', 'enter');
    let done = false;
    withSeed(777 + i, () =>
      R[it.k](it, $('#ex'), (ok, extra) => {
        if (done) return;
        done = true;
        const pk = carnetPeeked();
        carnetDone();
        fxAnswer($('#ex').closest('.card'), ok);
        bump(ok, ok && !pk ? 2 : 0);
        if (ok) {
          okRun++;
          i++;
          if (!lives) A.pos = i;
          if (i % ASC_PAL === 0) {
            if (lives) {
              A.pal = Math.max(A.pal, i);
              A.best = Math.max(A.best, i);
            }
            save();
            toast(
              i % (ASC_N / 10) === 0
                ? `Niveau « ${lvl(i)} » atteint !`
                : `Palier ${i.toLocaleString('fr-FR')} atteint !`
            );
          }
          $('#fb').innerHTML =
            `<div class="fb ok">${pick(BRAVO)}${explainHTML(it, true, extra)}</div><div class="acts"><button class="btn y" id="nx2">Continuer →</button></div>`;
          $('#nx2').onclick = step;
          return;
        }
        koRun++;
        if (lives) fuses--;
        const x = explainHTML(it, false, extra);
        $('#fb').innerHTML =
          `<div class="fb ko">${lives ? (fuses ? `Un fusible grillé ! Il en reste ${fuses}.` : 'Dernier fusible grillé…') : 'Raté, retiens bien la bonne réponse :'}${x}</div><div class="acts"><button class="btn y" id="nx">${lives && !fuses ? 'Voir mon score' : 'Continuer'} →</button></div>`;
        $('#nx').onclick = () => {
          if (lives && !fuses) return over();
          i++;
          if (!lives) {
            A.pos = i;
            save();
          }
          step();
        };
        $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      })
    );
  };
  step();
}

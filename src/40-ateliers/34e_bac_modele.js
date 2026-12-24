/**
 * Bac à sable — modèle du montage, liaison avec le moteur et analyse
 *
 * Un montage B = { devs, wires, n } :
 *  - devs : { id, ty, lab, p, x, y } (appareils posés librement sur le plan)
 *  - wires : { id, a, b, c, s, len, ea, eb } ; un bout est une borne { d, k } ou un point libre { x, y }
 *    c = couleur (FILS), s = section en mm², len = longueur en m, ea/eb = état des bouts (BAC_ENDS)
 * Chaque fil devient pour le moteur une résistance réelle R = ρ × L / S (plus le contact desserré),
 * ce qui donne le courant dans chaque fil, la chute de tension et un courant de court-circuit
 * limité par la longueur. Un bout non dénudé dans une borne ne conduit pas.
 */

const bacGeoCache = {};
const bacG = d => bacGeoCache[d.ty] || (bacGeoCache[d.ty] = bacGeo(d));

// ---------- construction ----------
// g : version du dessin des appareils. Les montages enregistrés avant la version 2 avaient des appareils
// moins hauts : on écarte leurs rangées pour que rien ne se chevauche.
const BAC_KY = 1.2;
const bacNew = () => ({ devs: [], wires: [], n: 1, g: 2 });
function bacMig(B) {
  if (!B || B.g === 2) return B;
  for (const d of B.devs || []) d.y = Math.round((d.y * BAC_KY) / 6) * 6;
  for (const w of B.wires || [])
    for (const e of ['a', 'b']) if (!w[e].d) w[e].y = Math.round(w[e].y * BAC_KY);
  B.g = 2;
  return B;
}
const bacParseEnd = x =>
  Array.isArray(x) ? { x: x[0], y: x[1] } : { d: x.slice(0, x.indexOf('.')), k: x.slice(x.indexOf('.') + 1) };

function bacEndPos(B, w, e) {
  const E = w[e];
  if (!E.d) return { x: E.x, y: E.y, s: 0 };
  const d = B.devs.find(x => x.id === E.d);
  if (!d) return { x: 0, y: 0, s: 0 };
  const t = bacG(d).term[E.k] || { x: 0, y: 0, s: 't' };
  return { x: d.x + t.x, y: d.y + t.y, s: t.s === 'b' ? 1 : -1 };
}
// longueur proposée d'après la distance sur le plan (1 m pour 70 unités, arrondie au demi-mètre)
function bacAutoLen(B, w) {
  const A = bacEndPos(B, w, 'a'),
    Z = bacEndPos(B, w, 'b');
  return Math.max(0.5, Math.round((Math.hypot(A.x - Z.x, A.y - Z.y) / 70) * 2) / 2);
}
function bacMkWire(B, a, b, c = 'L', s = 1.5, len = null, ea = 'ok', eb = 'ok') {
  const w = {
    id: 'w' + B.n++,
    a: typeof a === 'object' && !Array.isArray(a) ? a : bacParseEnd(a),
    b: typeof b === 'object' && !Array.isArray(b) ? b : bacParseEnd(b),
    c,
    s,
    len,
    ea,
    eb
  };
  if (w.len == null) w.len = bacAutoLen(B, w);
  return w;
}
function bacFromExp(e) {
  const B = { devs: [], wires: [], n: 1, exp: e.id, g: 2 },
    ky = y => Math.round((y * BAC_KY) / 6) * 6;
  for (const [id, ty, lab, x, y, p] of e.dev) B.devs.push({ id, ty, lab, x, y: ky(y), p: { ...(p || {}) } });
  const pt = E => (Array.isArray(E) ? [E[0], ky(E[1])] : E);
  for (const [a, b, c, s, len, ea, eb] of e.w)
    B.wires.push(bacMkWire(B, pt(a), pt(b), c, s || 1.5, len, ea || 'ok', eb || 'ok'));
  return B;
}
// un montage de l'atelier de câblage, posé sur le plan (avec ou sans ses fils)
function bacFromCircuit(cid, wired) {
  const C = CIRCUITS[cid],
    B = { devs: [], wires: [], n: 1, cir: cid, cirW: !!wired, g: 2 };
  // disposition en rangées, dans l'ordre du schéma : on garde celle qui laisse les appareils les plus
  // grands sur un écran tenu à la main (les sauts de ligne du schéma sont préférés à taille voisine)
  const L = C.dev.map(d0 => ({
      d: { id: d0.id, ty: d0.ty, lab: d0.lab, p: JSON.parse(JSON.stringify(d0.p || {})), x: 0, y: 0 },
      br: !!d0.br
    })),
    gap = Math.min(120, 72 + C.nets.length * 6),
    flow = (max, useBr) => {
      let x = 18,
        y = 18,
        rowH = 0,
        W = 0;
      const pos = L.map(({ d, br }) => {
        const g = bacG(d);
        if (((br && useBr) || x + g.w > max) && x > 18) {
          y += rowH + gap;
          x = 18;
          rowH = 0;
        }
        const q = { x, y };
        x += g.w + 36;
        W = Math.max(W, x - 36);
        rowH = Math.max(rowH, g.h);
        return q;
      });
      return { pos, z: Math.min(1.1, 330 / W, 460 / (y + rowH)) * (useBr ? 1.12 : 1) };
    },
    best = [330, 420, 520, 640, 780]
      .flatMap(m => [flow(m, true), flow(m, false)])
      .reduce((a, b) => (b.z > a.z + 0.001 ? b : a));
  L.forEach(({ d }, k) => {
    Object.assign(d, best.pos[k]);
    B.devs.push(d);
  });
  if (wired) {
    const src = C.dev.find(d => d.ty === 'src' || d.ty === 'src3'),
      In = (src && src.p && src.p.In) || 16,
      s = BAC_SECTIONS.find(k => BAC_INMAX[k] >= In) || 1.5;
    for (const w of wiresFromNets(C)) {
      const A = bacParseEnd(w.a),
        Z = bacParseEnd(w.b),
        ok = E => {
          const d = B.devs.find(x => x.id === E.d);
          return d && bacG(d).term[E.k];
        };
      if (ok(A) && ok(Z)) B.wires.push(bacMkWire(B, A, Z, w.c, s));
    }
  }
  return B;
}

// ---------- dépannage sur platine : le montage câblé avec sa panne cachée ----------
function bacFromPanne(cid, f) {
  const C = CIRCUITS[cid],
    B = bacFromCircuit(cid, false),
    src = C.dev.find(d => d.ty === 'src' || d.ty === 'src3'),
    In = (src && src.p && src.p.In) || 16,
    s = BAC_SECTIONS.find(k => BAC_INMAX[k] >= In) || 1.5;
  delete B.cir;
  delete B.cirW;
  (f.wires || wiresFromNets(C)).forEach((w, i) => {
    const A = bacParseEnd(w.a),
      Z = bacParseEnd(w.b),
      ok = E => {
        const d = B.devs.find(x => x.id === E.d);
        return d && bacG(d).term[E.k];
      };
    if (ok(A) && ok(Z)) {
      const nw = bacMkWire(B, A, Z, w.c, s);
      nw.fi = i;
      B.wires.push(nw);
    }
  });
  const F = f.faults || {};
  B.flt = { open: [...(F.wireOpen || [])], R: { ...(F.wireR || {}) }, dev: { ...(F.dev || {}) } };
  return B;
}

// ---------- solution d'une expérience ou d'un montage du CAP ----------
// liste de fils attendus { a, b, c, s, len } (bouts = bornes), ou null s'il n'y a rien à câbler
function bacSolution(B) {
  if (B.exp) {
    const e = BAC_EXP.find(x => x.id === B.exp);
    return e && e.sol
      ? e.sol.map(([a, b, c, s, len]) => ({
          a: bacParseEnd(a),
          b: bacParseEnd(b),
          c,
          s: s || 1.5,
          len: len || null
        }))
      : null;
  }
  if (B.cir && CIRCUITS[B.cir])
    return bacFromCircuit(B.cir, true).wires.map(w => ({ a: w.a, b: w.b, c: w.c, s: w.s, len: null }));
  return null;
}
const bacSameEnd = (x, y) => !!x.d && !!y.d && x.d === y.d && x.k === y.k;
const bacSameW = (w, t) =>
  (bacSameEnd(w.a, t.a) && bacSameEnd(w.b, t.b)) || (bacSameEnd(w.a, t.b) && bacSameEnd(w.b, t.a));
// écart entre le câblage actuel et la solution : fils à corriger, en trop, à poser
function bacSolDiff(B, sol) {
  const used = new Set(),
    fix = [],
    add = [];
  for (const t of sol) {
    const i = B.wires.findIndex((w, k) => !used.has(k) && bacSameW(w, t));
    if (i < 0) {
      add.push(t);
      continue;
    }
    used.add(i);
    const w = B.wires[i],
      pb = [];
    if (w.c !== t.c) pb.push('couleur');
    if (w.s !== t.s) pb.push('section');
    if (t.len && w.len !== t.len) pb.push('longueur');
    if (w.ea !== 'ok' || w.eb !== 'ok') pb.push('dénudage ou serrage');
    if (pb.length) fix.push({ i, t, pb });
  }
  return { fix, add, extra: B.wires.map((w, k) => k).filter(k => !used.has(k)) };
}
// réglages de la solution pas encore appliqués
const bacSolP = B => {
  const e = B.exp && BAC_EXP.find(x => x.id === B.exp);
  return ((e && e.solP) || []).filter(([id, k, v]) => {
    const d = B.devs.find(x => x.id === id);
    return d && (d.p || {})[k] !== v;
  });
};

// ---------- vers le moteur ----------
const bacNode = (w, e) => (w[e].d ? w[e].d + '.' + w[e].k : 'F.' + w.id + '.' + e);
const BAC_NOCONTACT = ['non', 'coupe'];
function bacWireR(w) {
  let R = (BAC_RHO * w.len) / w.s;
  if (w.a.d && w.ea === 'lache') R += BAC_RCONTACT;
  if (w.b.d && w.eb === 'lache') R += BAC_RCONTACT;
  return Math.max(R, 1e-4);
}
const bacWireOpen = w => (w.a.d && BAC_NOCONTACT.includes(w.ea)) || (w.b.d && BAC_NOCONTACT.includes(w.eb));
function bacSim(B, prev) {
  const circ = { dev: B.devs.map(d => ({ id: d.id, ty: d.ty, lab: d.lab, p: d.p || (d.p = {}) })) },
    wires = [],
    wireOpen = new Set(),
    wireR = {};
  const F = B.flt || {};
  B.wires.forEach((w, i) => {
    wires.push({ a: bacNode(w, 'a'), b: bacNode(w, 'b'), c: w.c });
    if (bacWireOpen(w)) wireOpen.add(i);
    wireR[i] = bacWireR(w);
    // pannes cachées du dépannage sur platine (fil desserré, mal serré)
    if (w.fi != null) {
      if ((F.open || []).includes(w.fi)) wireOpen.add(i);
      if (F.R && F.R[w.fi]) wireR[i] += F.R[w.fi];
    }
  });
  const sim = makeSim(circ, wires, {
    faults: { wireOpen, wireR, dev: F.dev || {} },
    off: true,
    prev: prev || null
  });
  sim.li = 0;
  sim.flt = B.flt || null;
  return sim;
}
const bacAnyOn = sim =>
  !!sim && sim.circ.dev.some(d => (d.ty === 'src' || d.ty === 'src3') && sim.srcOn(d.id));
const bacPot = (sim, node) => (sim ? sim.V(node, 'REF') : 0);
const bacWireI = (sim, B, i) => (sim && !bacWireOpen(B.wires[i]) ? sim.cur('wireR:' + i) : 0);

// ---------- état « visible » des récepteurs (pour raconter ce qui change) ----------
function bacSnap(sim, B) {
  const o = {};
  if (!sim) return o;
  for (const d of B.devs) {
    if (['lamp', 'voy', 'ce', 'rec', 'rad', 'lbt', 'car'].includes(d.ty))
      o[d.id] = sim.lit(d.id) ? 'on' : 'off';
    else if (d.ty === 'prise') o[d.id] = sim.lit(d.id) ? 'on' : 'off';
    else if (['vmc', 'mvol', 'm3', 'm3b'].includes(d.ty)) o[d.id] = 'm' + sim.motor(d.id);
    else if (d.ty === 've') o[d.id] = sim.charging(d.id) ? 'on' : 'off';
    else if (['tl', 'km', 'kmi', 'km3', 'cjn'].includes(d.ty)) o[d.id] = sim.coil(d.id) ? 'c1' : 'c0';
  }
  return o;
}
function bacSnapDiff(sim, B, a, b) {
  const out = [];
  for (const d of B.devs) {
    if (a[d.id] === b[d.id] || b[d.id] == null) continue;
    const v = b[d.id],
      U = n1 => Math.round(sim.V(d.id + '.' + n1[0], d.id + '.' + n1[1]));
    if (d.ty === 'lamp')
      out.push(
        v === 'on'
          ? `${d.lab} s'allume : ${U(['L', 'N'])} V à ses bornes, ${fr(sim.cur('lamp:' + d.id), 2)} A.`
          : `${d.lab} s'éteint.`
      );
    else if (d.ty === 'prise')
      out.push(
        v === 'on' ? `${d.lab} est alimentée (${U(['L', 'N'])} V).` : `${d.lab} n'est plus alimentée.`
      );
    else if (d.ty === 'voy' || d.ty === 'lbt') out.push(`${d.lab} ${v === 'on' ? "s'allume" : "s'éteint"}.`);
    else if (d.ty === 'rec')
      out.push(
        v === 'on' ? `${d.lab} fonctionne : ${fr(sim.cur('rec:' + d.id), 1)} A.` : `${d.lab} s'arrête.`
      );
    else if (d.ty === 'rad')
      out.push(
        v === 'on' ? `${d.lab} chauffe : ${fr(sim.cur('rad:' + d.id), 1)} A.` : `${d.lab} ne chauffe plus.`
      );
    else if (d.ty === 'car') out.push(v === 'on' ? `${d.lab} : ding dong !` : `${d.lab} se tait.`);
    else if (d.ty === 'ce')
      out.push(
        v === 'on' ? `${d.lab} chauffe : ${fr(sim.cur('ce:' + d.id), 1)} A.` : `${d.lab} ne chauffe plus.`
      );
    else if (d.ty === 've')
      out.push(v === 'on' ? `${d.lab} : charge en cours.` : `${d.lab} : charge arrêtée.`);
    else if (v[0] === 'c')
      out.push(
        `${d.lab} : bobine ${v === 'c1' ? 'alimentée, les contacts basculent' : 'au repos, les contacts reviennent'}.`
      );
    else if (v[0] === 'm') {
      const m = +v.slice(1),
        T = {
          vmc: {
            0: "s'arrête",
            1: 'petite vitesse',
            2: 'grande vitesse',
            3: 'les deux bobinages sont alimentés en même temps, danger pour le moteur'
          },
          mvol: {
            0: "s'arrête",
            1: 'monte',
            '-1': 'descend',
            2: 'les deux sens sont alimentés en même temps, danger pour le moteur'
          }
        }[d.ty] || {
          0: "s'arrête",
          1: 'tourne',
          '-1': "tourne dans l'autre sens",
          3: 'ronfle sans démarrer : une phase manque'
        };
      out.push(`${d.lab} : ${T[m] || 'change de régime'}.`);
    }
  }
  return out;
}

// ---------- « pourquoi ? » pour un appareil ----------
function bacWhy(sim, B, d) {
  if (!bacAnyOn(sim)) return "Aucune source n'est sous tension : touche un disjoncteur pour l'enclencher.";
  const pair = {
    lamp: ['L', 'N'],
    prise: ['L', 'N'],
    ce: ['L', 'N'],
    ve: ['L', 'N'],
    ond: ['L', 'N'],
    voy: ['X1', 'X2']
  }[d.ty];
  if (!pair) return '';
  const VL = bacPot(sim, d.id + '.' + pair[0]),
    VN = bacPot(sim, d.id + '.' + pair[1]),
    U = sim.V(d.id + '.' + pair[0], d.id + '.' + pair[1]),
    n = x => Math.round(x) + ' V';
  if (U > 200)
    return `Alimenté normalement : ${n(U)} entre ${pair[0]} et ${pair[1]} (${pair[0]} à ${n(VL)} de la terre, ${pair[1]} à ${n(VN)}).`;
  if (U > 20)
    return `Tension anormale de ${n(U)} : des récepteurs sont branchés en série, ou la chute de tension est forte (câble long ou fin, contact desserré).`;
  if (VL > 150 && VN > 150)
    return `Les deux bornes sont à ${n(VL)} de la terre mais il n'y a pas de tension entre elles : le neutre n'arrive pas (fil coupé, débranché, non dénudé, ou interrupteur placé sur le neutre et ouvert). Attention : la borne ${pair[1]} est dangereuse au toucher.`;
  if (VL < 20 && VN < 20)
    return `Ni phase ni tension sur ${pair[0]} (${n(VL)}) : remonte le fil de phase depuis le disjoncteur (interrupteur ouvert, fil débranché ou coupé, bout non dénudé, protection déclenchée).`;
  return `${pair[0]} à ${n(VL)}, ${pair[1]} à ${n(VN)} de la terre, ${n(U)} entre les deux : il manque un conducteur pour fermer le circuit.`;
}

// ---------- circuits : ce que protège chaque disjoncteur ----------
// Un circuit part d'une protection (arrivée ou disjoncteur divisionnaire) et suit les conducteurs actifs
// (pas la terre) jusqu'aux appareils, sans franchir une autre protection.
const BAC_PROT = ['src', 'src3', 'dj'];
function bacCircuits(B) {
  const devOf = id => B.devs.find(d => d.id === id),
    wiresAt = (d, k) =>
      B.wires.filter(w => !bacWireOpen(w) && ((w.a.d === d && w.a.k === k) || (w.b.d === d && w.b.k === k))),
    other = (w, d, k) => (w.a.d === d && w.a.k === k ? w.b : w.a),
    out = [];
  for (const P of B.devs.filter(d => BAC_PROT.includes(d.ty))) {
    const In = (P.p || {}).In || 16,
      starts = P.ty === 'dj' ? ['2', '4'] : P.ty === 'src3' ? ['L1', 'L2', 'L3', 'N'] : ['L', 'N'],
      seen = new Set([P.id]),
      wset = new Set(),
      kids = new Set(),
      q = starts.map(k => [P.id, k]);
    while (q.length) {
      const [d, k] = q.shift();
      for (const w of wiresAt(d, k)) {
        if (w.c === 'PE') continue;
        wset.add(w);
        const o = other(w, d, k);
        if (!o.d || seen.has(o.d)) continue;
        const od = devOf(o.d);
        if (!od) continue;
        if (BAC_PROT.includes(od.ty)) {
          kids.add(od.id);
          continue;
        }
        seen.add(od.id);
        for (const t of termsOf(od)) if (t.k !== 'PE') q.push([od.id, t.k]);
      }
    }
    seen.delete(P.id);
    const devs = [...seen].map(devOf).filter(Boolean),
      loads = devs.filter(
        d =>
          ![
            'wago',
            'wago2',
            'wago3',
            'wago5',
            'bar6',
            'id2',
            'sw',
            'sw2',
            'vv',
            'perm',
            'bp',
            'bpnc',
            'tl',
            'minu',
            'det',
            'km',
            'kmi',
            'cjn',
            'linky',
            'inv',
            'com3',
            'prog',
            'rt'
          ].includes(d.ty)
      ),
      ws = [...wset],
      minS = ws.length ? Math.min(...ws.map(w => w.s)) : null,
      cnt = ty => devs.filter(d => d.ty === ty).length,
      np = cnt('prise'),
      nl = cnt('lamp'),
      radP = devs.filter(d => d.ty === 'rad').reduce((a, d) => a + ((d.p || {}).P || 1000), 0),
      specs = loads
        .map(d => ({
          d,
          k: d.ty === 'rec' ? (d.p || {}).kind : ['ce', 've', 'vmc'].includes(d.ty) ? d.ty : null
        }))
        .filter(x => x.k && BAC_SPEC[x.k]);
    // différentiels en amont (pour un disjoncteur divisionnaire)
    const ids = [];
    let has30 = P.ty !== 'dj' && (P.p || {}).idg !== 'none' && ((P.p || {}).idS || 0.03) <= 0.03;
    if (P.ty === 'dj') {
      const up = ['1', '3'].map(k => [P.id, k]),
        vis = new Set([P.id]);
      while (up.length) {
        const [d, k] = up.shift();
        for (const w of wiresAt(d, k)) {
          const o = other(w, d, k),
            od = o.d && devOf(o.d);
          if (!od || vis.has(od.id)) continue;
          vis.add(od.id);
          if (od.ty === 'id2') {
            ids.push(od.id);
            if (((od.p || {}).IdS || 0.03) <= 0.03) has30 = true;
            up.push([od.id, '1'], [od.id, '3']);
          } else if (od.ty === 'src' || od.ty === 'src3') {
            if ((od.p || {}).idg !== 'none' && ((od.p || {}).idS || 0.03) <= 0.03) has30 = true;
          } else if (DEV[od.ty].bus) for (const t of DEV[od.ty].t) up.push([od.id, t]);
          else if (od.ty === 'dj') up.push([od.id, '1'], [od.id, '3']);
        }
      }
    }
    const msgs = [],
      M = (k, m) => msgs.push({ k, m }),
      lab = `${P.lab} (${In} A)`;
    if (!loads.length && !kids.size) {
      out.push({
        p: P,
        In,
        devs,
        loads,
        ws,
        minS,
        np,
        nl,
        radP,
        specs,
        ids,
        has30,
        heat: false,
        kids: [...kids],
        msgs
      });
      continue;
    }
    if (loads.length && !has30)
      M(
        'ko',
        `${lab} : aucun différentiel 30 mA en amont. Tous les circuits du logement doivent en avoir un.`
      );
    const need = BAC_SECTIONS.find(k => BAC_INMAX[k] >= In) || 10;
    if (minS != null && BAC_INMAX[minS] < In)
      M(
        'ko',
        `${lab} protège des conducteurs de ${fr(minS, 1)} mm² : il faut au moins ${fr(need, 1)} mm² (1,5 → 16 A, 2,5 → 20 A, 4 → 25 A, 6 → 32 A, 10 → 50 A).`
      );
    if (np > (In <= 16 ? 8 : 12))
      M('warn', `${lab} alimente ${np} prises : 8 au plus en 16 A (1,5 mm²), 12 au plus en 20 A (2,5 mm²).`);
    if (nl > 8) M('warn', `${lab} alimente ${nl} points lumineux : 8 au plus par circuit d'éclairage.`);
    if (radP) {
      const lim = In <= 16 ? 3500 : In <= 20 ? 4500 : null;
      if (lim && radP > lim)
        M('warn', `${lab} alimente ${bacNb(radP)} W de chauffage : ${bacNb(lim)} W au plus en ${In} A.`);
    }
    for (const { d, k } of specs) {
      const sp = BAC_SPEC[k];
      if (sp.seul && loads.length > 1)
        M(
          'ko',
          `${d.lab} : circuit spécialisé, un seul appareil sur le circuit (ici ${loads.length} récepteurs).`
        );
      if (In < sp.In)
        M(
          'ko',
          `${d.lab} sur ${In} A : un circuit de ${sp.n} se protège en ${sp.In} A (${fr(sp.s, 1)} mm²), sinon le disjoncteur déclenche.`
        );
      else if (In > sp.In)
        M(
          'warn',
          `${d.lab} sur ${In} A : la norme prévoit ${sp.In} A et ${fr(sp.s, 1)} mm² pour un circuit de ${sp.n}.`
        );
    }
    if (!msgs.length)
      M('ok', `${lab} : ${bacCircDesc({ np, nl, radP, loads })}, ${fr(minS || 0, 1)} mm². Conforme.`);
    out.push({
      p: P,
      In,
      devs,
      loads,
      ws,
      minS,
      np,
      nl,
      radP,
      specs,
      ids,
      has30,
      heat: !!radP || specs.some(x => x.k === 'ce' || x.k === 've'),
      kids: [...kids],
      msgs
    });
  }
  return out;
}
const bacCircDesc = c => {
  const o = [];
  if (c.np) o.push(c.np + ' prise' + (c.np > 1 ? 's' : ''));
  if (c.nl) o.push(c.nl + ' point' + (c.nl > 1 ? 's' : '') + ' lumineux');
  if (c.radP) o.push(bacNb(c.radP) + ' W de chauffage');
  const rest = c.loads.filter(d => !['prise', 'lamp', 'rad'].includes(d.ty));
  if (rest.length) o.push(rest.map(d => d.lab).join(', '));
  return o.join(', ') || 'aucun récepteur';
};

// ---------- analyse du montage (règles réelles) ----------
function bacAnalyse(B, sim) {
  const R = [],
    add = (k, m) => R.push({ k, m });
  const srcs = B.devs.filter(d => d.ty === 'src' || d.ty === 'src3');
  if (!B.devs.length) return [{ k: 'info', m: 'Le plan est vide : ajoute du matériel avec le bouton +.' }];
  if (!srcs.length)
    add('warn', 'Aucune arrivée : ajoute « Arrivée 230 V + disjoncteur » pour alimenter le montage.');
  // réseau des conducteurs (fils qui conduisent + borniers)
  const par = {},
    f = x => {
      if (par[x] === undefined) par[x] = x;
      while (par[x] !== x) x = par[x] = par[par[x]];
      return x;
    },
    un = (a, b) => {
      const ra = f(a),
        rb = f(b);
      if (ra !== rb) par[ra] = rb;
    };
  B.wires.forEach(w => {
    if (!bacWireOpen(w)) un(bacNode(w, 'a'), bacNode(w, 'b'));
  });
  for (const d of B.devs)
    if (DEV[d.ty].bus) DEV[d.ty].t.forEach(k => un(d.id + '.' + DEV[d.ty].t[0], d.id + '.' + k));
  // pôles des protections : la phase et le neutre les traversent
  for (const d of B.devs) {
    if (d.ty === 'dj' || d.ty === 'id2') (un(d.id + '.1', d.id + '.2'), un(d.id + '.3', d.id + '.4'));
    if (['qf3', 'km3m'].includes(d.ty))
      ['1', '3', '5'].forEach(k => un(d.id + '.' + k, d.id + '.' + (+k + 1)));
  }
  const nR = new Set(srcs.map(d => f(d.id + '.N'))),
    peR = new Set([
      ...srcs.map(d => f(d.id + '.PE')),
      ...B.devs.filter(d => d.ty === 'bar6' && (d.p || {}).kind === 'pe').map(d => f(d.id + '.1'))
    ]);
  const lR = new Set(
    srcs.flatMap(d => (d.ty === 'src3' ? ['L1', 'L2', 'L3'] : ['L']).map(k => f(d.id + '.' + k)))
  );
  // 1. couleurs
  const col = new Set();
  B.wires.forEach(w => {
    if (bacWireOpen(w)) return;
    const r = f(bacNode(w, 'a'));
    if (nR.has(r) && w.c !== 'N') col.add('Un conducteur relié au neutre doit être bleu.');
    if (peR.has(r) && w.c !== 'PE') col.add('Un conducteur relié à la terre doit être vert-jaune.');
    if (!nR.has(r) && !peR.has(r) && (w.c === 'N' || w.c === 'PE'))
      col.add(
        'Le bleu est réservé au neutre et le vert-jaune à la terre : jamais pour une phase, un retour ou une navette.'
      );
  });
  col.forEach(m => add('ko', m));
  // 2. phase sur la terre ou le neutre
  for (const r of lR) {
    if (nR.has(r)) add('ko', 'Une phase est reliée directement au neutre : court-circuit franc.');
    if (peR.has(r))
      add('ko', 'Une phase est reliée directement à la terre : défaut franc, le différentiel déclenchera.');
  }
  // 3. masses non raccordées
  for (const d of B.devs)
    if (DEV[d.ty].cl1 && DEV[d.ty].t.includes('PE') && !peR.has(f(d.id + '.PE')))
      add(
        'ko',
        `${d.lab} : sa masse (borne PE) n'est pas reliée à la terre. Un défaut d'isolement la mettrait sous tension.`
      );
  // 4. organe de commande sur le neutre
  const cmd = ['sw', 'sw2', 'vv', 'perm', 'bp', 'bpnc', 'inv', 'com3'];
  for (const d of B.devs)
    if (cmd.includes(d.ty) && termsOf(d).some(t => nR.has(f(d.id + '.' + t.k))))
      add(
        'ko',
        `${d.lab} est raccordé au neutre : un interrupteur doit couper la phase, sinon le récepteur reste sous tension quand il est éteint.`
      );
  // 5 et 6. circuits : protection 30 mA, sections, nombre de points, circuits spécialisés
  for (const c of bacCircuits(B)) for (const m of c.msgs) add(m.k, m.m);
  // règle de l'aval pour chaque interrupteur différentiel
  for (const id of B.devs.filter(d => d.ty === 'id2')) {
    const djs = bacCircuits(B).filter(c => c.ids.includes(id.id) && c.p.ty === 'dj');
    if (!djs.length) continue;
    const heat = djs.filter(c => c.heat).reduce((a, c) => a + c.In, 0),
      other = djs.filter(c => !c.heat).reduce((a, c) => a + c.In, 0),
      need = heat + 0.5 * other,
      In = (id.p || {}).In || 40;
    if (In < need)
      add(
        'warn',
        `${id.lab} (${In} A) : règle de l'aval, il faut In ≥ 1 × ${heat} A (chauffage, chauffe-eau, VE) + 0,5 × ${other} A (autres) = ${fr(need, 1)} A.`
      );
    if (djs.length > 8)
      add('warn', `${id.lab} protège ${djs.length} circuits : 8 au plus par interrupteur différentiel.`);
  }
  // 7. bouts de fil
  B.wires.forEach(w => {
    for (const e of ['a', 'b']) {
      const st = w[e === 'a' ? 'ea' : 'eb'],
        live = sim && bacPot(sim, bacNode(w, e)) > 50;
      if (!w[e].d && st !== 'non')
        add(
          live ? 'ko' : 'warn',
          `Un bout de fil ${bacFilN(w.c)} est nu et non raccordé${live ? ', SOUS TENSION' : ''} : isole-le ou raccorde-le.`
        );
      if (w[e].d && st === 'trop')
        add(
          'warn',
          'Un fil est trop dénudé : du cuivre dépasse de la borne (contact direct, risque de court-circuit).'
        );
      if (w[e].d && BAC_NOCONTACT.includes(st))
        add('warn', "Un fil est raccordé sans être dénudé : l'isolant empêche le contact.");
      if (w[e].d && st === 'lache')
        add(
          'ko',
          "Une connexion est desserrée : elle chauffe à chaque passage du courant (risque d'incendie)."
        );
    }
  });
  // 8. bornes Wago
  for (const d of B.devs)
    if (d.ty.startsWith('wago')) {
      for (const k of DEV[d.ty].t) {
        const n = B.wires.filter(
          w => (w.a.d === d.id && w.a.k === k) || (w.b.d === d.id && w.b.k === k)
        ).length;
        if (n > 1)
          add('warn', `${d.lab} : ${n} fils dans la même entrée ${k}. Un seul conducteur par entrée.`);
      }
      if (B.wires.some(w => (w.a.d === d.id || w.b.d === d.id) && w.s > 4))
        add('warn', `${d.lab} : une Wago 221 accepte jusqu'à 4 mm².`);
    }
  // 9. sous tension : surcharge des câbles et chute de tension
  if (sim && bacAnyOn(sim)) {
    B.wires.forEach((w, i) => {
      const I = bacWireI(sim, B, i);
      if (I > BAC_INMAX[w.s] * 1.0001)
        add(
          'ko',
          `Un fil de ${fr(w.s, 1)} mm² transporte ${fr(I, 1)} A, plus que les ${BAC_INMAX[w.s]} A prévus pour cette section : il s'échauffe.`
        );
    });
    for (const d of B.devs) {
      const pair = { lamp: ['L', 'N'], prise: ['L', 'N'], ce: ['L', 'N'], ve: ['L', 'N'] }[d.ty];
      if (!pair) continue;
      const U = sim.V(d.id + '.L', d.id + '.N');
      if (U < 100) continue;
      const src = srcs.find(s => sim.srcOn(s.id)),
        U0 = src ? sim.V(src.id + '.' + (src.ty === 'src3' ? 'L1' : 'L'), src.id + '.N') : 230,
        dU = ((U0 - U) / U0) * 100,
        lim = d.ty === 'lamp' ? 3 : 5;
      if (dU > lim)
        add(
          'warn',
          `${d.lab} : chute de tension de ${fr(dU, 1)} % depuis le disjoncteur (limite ${lim} % ${d.ty === 'lamp' ? "pour l'éclairage" : 'pour les autres usages'}).`
        );
    }
  }
  if (!R.some(r => r.k !== 'info'))
    add(
      'ok',
      'Rien à signaler : le montage respecte les règles vérifiées (couleurs, terre, coupure de la phase, sections, différentiel, bouts de fil).'
    );
  return R;
}

// ---------- contrôle avant mise sous tension (ohmmètre, sources ouvertes) ----------
function bacPreCheck(B, sim) {
  const out = [],
    fmt = r =>
      r > 1e6
        ? 'OL (infini)'
        : r < 1
          ? fr(r, 2) + ' Ω'
          : r < 1000
            ? Math.round(r) + ' Ω'
            : fr(r / 1000, 1) + ' kΩ';
  for (const s of B.devs.filter(d => d.ty === 'src' || d.ty === 'src3')) {
    const Ls = s.ty === 'src3' ? ['L1', 'L2', 'L3'] : ['L'];
    for (const L of Ls) {
      const rn = sim.ohm(s.id + '.' + L, s.id + '.N'),
        rp = sim.ohm(s.id + '.' + L, s.id + '.PE');
      out.push({
        k: rn < 1 ? 'ko' : 'ok',
        m: `${s.lab} · ${L}–N : ${fmt(rn)} ${rn < 1 ? '→ COURT-CIRCUIT : ne remets pas sous tension.' : rn > 1e6 ? '→ aucun récepteur en service, pas de court-circuit.' : '→ ce sont les récepteurs en service.'}`
      });
      out.push({
        k: rp < 1e6 ? 'ko' : 'ok',
        m: `${s.lab} · ${L}–PE : ${fmt(rp)} ${rp < 1e6 ? '→ la phase rejoint la terre : défaut d’isolement.' : '→ isolement correct.'}`
      });
    }
    const np = sim.ohm(s.id + '.N', s.id + '.PE');
    out.push({
      k: np < 1e6 ? 'ko' : 'ok',
      m: `${s.lab} · N–PE : ${fmt(np)} ${np < 1e6 ? '→ le neutre rejoint la terre : défaut.' : '→ correct.'}`
    });
  }
  return out;
}

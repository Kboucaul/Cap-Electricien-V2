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
const bacNew = () => ({ devs: [], wires: [], n: 1 });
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
// longueur proposée d'après la distance sur le plan (1 m pour 60 unités, arrondie au demi-mètre)
function bacAutoLen(B, w) {
  const A = bacEndPos(B, w, 'a'),
    Z = bacEndPos(B, w, 'b');
  return Math.max(0.5, Math.round((Math.hypot(A.x - Z.x, A.y - Z.y) / 60) * 2) / 2);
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
  const B = { devs: [], wires: [], n: 1, exp: e.id };
  for (const [id, ty, lab, x, y, p] of e.dev) B.devs.push({ id, ty, lab, x, y, p: { ...(p || {}) } });
  for (const [a, b, c, s, len, ea, eb] of e.w)
    B.wires.push(bacMkWire(B, a, b, c, s || 1.5, len, ea || 'ok', eb || 'ok'));
  return B;
}
// un montage de l'atelier de câblage, posé sur le plan (avec ou sans ses fils)
function bacFromCircuit(cid, wired) {
  const C = CIRCUITS[cid],
    B = { devs: [], wires: [], n: 1, cir: cid };
  let x = 20,
    y = 20,
    rowH = 0;
  for (const d0 of C.dev) {
    const d = { id: d0.id, ty: d0.ty, lab: d0.lab, p: JSON.parse(JSON.stringify(d0.p || {})), x: 0, y: 0 },
      g = bacG(d);
    if ((d0.br || x + g.w > 760) && x > 20) {
      y += rowH + 120;
      x = 20;
      rowH = 0;
    }
    d.x = x;
    d.y = y;
    x += g.w + 34;
    rowH = Math.max(rowH, g.h);
    B.devs.push(d);
  }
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
  B.wires.forEach((w, i) => {
    wires.push({ a: bacNode(w, 'a'), b: bacNode(w, 'b'), c: w.c });
    if (bacWireOpen(w)) wireOpen.add(i);
    wireR[i] = bacWireR(w);
  });
  const sim = makeSim(circ, wires, { faults: { wireOpen, wireR }, off: true });
  sim.li = sim.log.length;
  sim.adopt(prev || null);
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
    if (['lamp', 'voy', 'ce'].includes(d.ty)) o[d.id] = sim.lit(d.id) ? 'on' : 'off';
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
    else if (d.ty === 'voy') out.push(`${d.lab} ${v === 'on' ? "s'allume" : "s'éteint"}.`);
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
      const m = +v.slice(1);
      out.push(
        `${d.lab} : ${m === 0 ? "s'arrête" : m === 1 ? (d.ty === 'mvol' ? 'monte' : 'tourne') : m === -1 ? (d.ty === 'mvol' ? 'descend' : "tourne dans l'autre sens") : d.ty === 'm3' || d.ty === 'm3b' ? 'ronfle sans démarrer (une phase manque)' : 'les deux bobinages sont alimentés en même temps !'}.`
      );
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
  // 5. différentiel
  for (const d of srcs)
    if ((d.p || {}).idg === 'none')
      add(
        'ko',
        `${d.lab} n'est pas protégé par un différentiel 30 mA : obligatoire pour tous les circuits du logement.`
      );
  // 6. protection des câbles et nombre de points par circuit (on suit les fils depuis chaque arrivée)
  for (const s of srcs) {
    const In = (s.p || {}).In || 16,
      seen = new Set([s.id]),
      wset = new Set(),
      q = [s.id];
    while (q.length) {
      const id = q.shift();
      B.wires.forEach((w, i) => {
        const ends = [w.a.d, w.b.d];
        if (!ends.includes(id) || w.c === 'PE') return;
        wset.add(i);
        for (const o of ends) {
          const od = o && B.devs.find(d => d.id === o);
          if (od && !seen.has(o) && od.ty !== 'src' && od.ty !== 'src3') (seen.add(o), q.push(o));
        }
      });
    }
    const small = [...wset].map(i => B.wires[i]).filter(w => BAC_INMAX[w.s] < In);
    if (small.length)
      add(
        'ko',
        `${s.lab} (${In} A) protège des conducteurs de ${fr(Math.min(...small.map(w => w.s)), 1)} mm² : il faut au moins ${fr(BAC_SECTIONS.find(k => BAC_INMAX[k] >= In) || 10, 1)} mm² (1,5 → 16 A, 2,5 → 20 A, 4 → 25 A, 6 → 32 A).`
      );
    const devs = [...seen].map(id => B.devs.find(d => d.id === id)).filter(Boolean),
      np = devs.filter(d => d.ty === 'prise').length,
      nl = devs.filter(d => d.ty === 'lamp').length;
    if (np > (In <= 16 ? 8 : 12))
      add(
        'warn',
        `${s.lab} alimente ${np} prises : 8 au plus en 16 A (1,5 mm²), 12 au plus en 20 A (2,5 mm²).`
      );
    if (nl > 8) add('warn', `${s.lab} alimente ${nl} points lumineux : 8 au plus par circuit d'éclairage.`);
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

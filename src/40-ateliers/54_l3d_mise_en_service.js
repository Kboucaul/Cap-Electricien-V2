/**
 * Labo 3D — Mise en service (épreuve EP2)
 *
 * Une installation neuve sur platine : 7 contrôles hors tension, puis 5 sous tension, avec un contrôleur
 * d'installation. À chaque partie, trois défauts différents sont cachés. L'élève choisit la fonction,
 * touche le point de mesure, lit, décide « conforme » ou non, puis trouve la cause.
 *
 * Limites : isolement ≥ 0,5 MΩ sous 500 V continu, terre ≤ 100 Ω avec un appareil général 500 mA (50 V / 0,5 A),
 * différentiel ≤ 300 ms à 30 mA, tension 230 V ± 10 %. Continuité du PE : la norme demande de la vérifier ;
 * 2 Ω est le repère pratique retenu ici.
 */

const L3_FN = {
  cont: [
    'Continuité',
    'Ω',
    'Continuité du PE',
    'hors',
    'Entre la barrette de terre du tableau et la borne de terre du point. Bon si la valeur est faible : 2 Ω au plus (repère pratique).'
  ],
  iso: [
    'Isolement',
    'MΩ',
    'Isolement 500 V ⎓',
    'hors',
    'Phase et neutre reliés, mesurés par rapport à la terre, récepteurs débranchés. Bon à partir de 0,5 MΩ.'
  ],
  terre: [
    'Terre',
    'Ω',
    'Prise de terre',
    'hors',
    'À la barrette de mesure ouverte, installation hors tension. 100 Ω au plus avec un appareil général 500 mA.'
  ],
  volt: [
    'Tension',
    'V~',
    'Tension phase-neutre',
    'sous',
    'Entre phase et neutre : de 207 à 253 V (230 V ± 10 %).'
  ],
  cmd: [
    'Commande',
    'V~',
    'Tension au luminaire, interrupteur ouvert',
    'sous',
    'Entre le fil de lampe et la terre, interrupteur sur arrêt : on doit lire 0 V, car l’interrupteur coupe la phase.'
  ],
  ddr: [
    'Différentiel',
    'ms',
    'Temps de coupure à 30 mA',
    'sous',
    'Le contrôleur fait circuler 30 mA vers la terre : l’appareil doit couper en 300 ms au plus.'
  ]
};
// [clé, fonction, point 3D, libellé]
const L3_MS = [
  ['c1', 'cont', 'pc1', 'PE de la prise du séjour'],
  ['c2', 'cont', 'll', 'PE de la prise du lave-linge'],
  ['c3', 'cont', 'dcl', 'PE du point lumineux'],
  ['i1', 'iso', 'q1', 'Circuit prises (Q1)'],
  ['i2', 'iso', 'q2', 'Circuit lave-linge (Q2)'],
  ['i3', 'iso', 'q3', 'Circuit éclairage (Q3)'],
  ['t1', 'terre', 'bar', 'Barrette de terre'],
  ['v1', 'volt', 'pc1', 'Prise du séjour'],
  ['v2', 'volt', 'll', 'Prise du lave-linge'],
  ['k1', 'cmd', 'dcl', 'Point lumineux'],
  ['d1', 'ddr', 'id1', 'Interrupteur différentiel 1'],
  ['d2', 'ddr', 'id2', 'Interrupteur différentiel 2']
];
const L3_CAUSE = {
  contOL: [
    'Le fil vert-jaune est débranché ou coupé',
    [
      'Le différentiel est trop sensible',
      'Le disjoncteur est ouvert',
      'La prise de terre est trop résistante'
    ],
    'OL : circuit ouvert. Le PE n’arrive pas jusqu’à ce point. (Une mauvaise prise de terre ne change rien ici : on mesure depuis la barrette du tableau.)'
  ],
  contHi: [
    'Une borne de terre est mal serrée ou oxydée',
    [
      'Le câble est trop gros',
      'La phase et le neutre sont inversés',
      'Le calibre du disjoncteur est trop fort'
    ],
    'Le PE est relié mais le contact est mauvais : le défaut serait mal évacué. On resserre et on remesure.'
  ],
  isoLo: [
    'L’isolant d’un câble est blessé ou il y a de l’humidité dans une boîte',
    [
      'La prise de terre est mauvaise',
      'La tension du réseau est trop basse',
      'L’interrupteur coupe le neutre'
    ],
    'Un conducteur actif fuit vers la terre. On isole tronçon par tronçon pour localiser le défaut.'
  ],
  isoZ: [
    'Un conducteur actif touche la terre ou une masse',
    ['Une lampe est grillée', 'Le disjoncteur est mal calibré', 'Le PE est coupé'],
    '0,00 MΩ : contact franc entre un conducteur actif et la terre, par exemple un fil pincé par une vis.'
  ],
  terHi: [
    'La prise de terre est insuffisante : il faut l’améliorer',
    [
      'Il faut un disjoncteur plus gros',
      'Le contrôleur est en panne de pile',
      'Il faut supprimer la barrette de mesure'
    ],
    'Avec 500 mA en tête, RA doit rester ≤ 50 / 0,5 = 100 Ω. On ajoute un piquet, on l’allonge ou on améliore la boucle.'
  ],
  volt0: [
    'Un conducteur est débranché dans la prise',
    ['La prise de terre est trop bonne', 'Le différentiel est lent', 'La section est trop forte'],
    'Le circuit est alimenté mais rien n’arrive entre phase et neutre : borne oubliée ou fil mal enfoncé. Reprise hors tension, après consignation.'
  ],
  cmdN: [
    'L’interrupteur coupe le neutre au lieu de la phase',
    ['L’ampoule est grillée', 'Le différentiel fuit', 'Le PE est mal serré'],
    'Interrupteur sur arrêt, la douille reste à 230 V : danger mortel en changeant une ampoule. L’interrupteur doit couper la phase.'
  ],
  ddrS: [
    'L’appareil est défaillant : il faut le remplacer',
    ['Il faut le régler avec la vis', 'La prise est mal vissée', 'Il est normal qu’il soit lent en hiver'],
    'Au-delà de 300 ms à 30 mA, il ne protège plus correctement les personnes. On ne répare pas un différentiel : on le remplace.'
  ]
};

function msvNew() {
  const rnd = (a, b) => a + Math.random() * (b - a),
    V = {};
  for (const [k, f] of L3_MS)
    V[k] =
      f === 'cont'
        ? { v: rnd(0.15, 1.4) }
        : f === 'iso'
          ? { v: pick([rnd(0.62, 3), rnd(20, 180), 500]) }
          : f === 'terre'
            ? { v: rnd(24, 97) }
            : f === 'volt'
              ? { v: rnd(224, 238) }
              : f === 'cmd'
                ? { v: 0 }
                : { v: rnd(19, 190) };
  const bad = (k, v, c) => (V[k] = { v, c, bad: true });
  // un défaut par famille, trois familles au hasard dont au moins une hors tension
  const F = {
    cont: () =>
      bad(
        pick(['c1', 'c2', 'c3']),
        ...pick([
          [Infinity, 'contOL'],
          [rnd(4, 38), 'contHi']
        ])
      ),
    iso: () =>
      bad(
        pick(['i1', 'i2', 'i3']),
        ...pick([
          [rnd(0.04, 0.42), 'isoLo'],
          [0, 'isoZ']
        ])
      ),
    terre: () => bad('t1', rnd(125, 480), 'terHi'),
    volt: () => bad(pick(['v1', 'v2']), 0, 'volt0'),
    cmd: () => bad('k1', rnd(226, 235), 'cmdN'),
    ddr: () => bad(pick(['d1', 'd2']), rnd(330, 480), 'ddrS')
  };
  const h = pick(['cont', 'iso', 'terre']);
  [h, ...shuf(Object.keys(F).filter(k => k !== h)).slice(0, 2)].forEach(k => F[k]());
  return V;
}
const msvTxt = (f, v) =>
  !isFinite(v)
    ? 'OL'
    : f === 'iso'
      ? v >= 500
        ? '> 500'
        : l3f(v, v < 10 ? 2 : 0)
      : f === 'cont'
        ? l3f(v, v < 10 ? 2 : 1)
        : l3f(v, 0);
const msvOk = (f, v) =>
  f === 'cont'
    ? v <= 2
    : f === 'iso'
      ? v >= 0.5
      : f === 'terre'
        ? v <= 100
        : f === 'volt'
          ? v >= 207 && v <= 253
          : f === 'cmd'
            ? v < 50
            : v <= 300;

function msvView(back, exam) {
  l3Screen(
    {
      t: 'Mise en service',
      c: '#00695c',
      mod: 'maintenance',
      back,
      sub: 'Contrôle l’installation neuve avant de la livrer. Trois défauts s’y cachent.'
    },
    (host, pan) => {
      const st = l3Stage(host, {
        cam: [0, 0.9, 13.4],
        tgt: [0, 0.25, 0],
        min: 6,
        max: 20,
        fov: 36,
        wide: 1.62,
        bg: '#1a2336',
        az: [-0.9, 0.9],
        polar: Math.PI * 0.62
      });
      const T = THREE,
        S3 = st.scene,
        root = new T.Group();
      S3.add(root);
      l3Floor(st, -3.6);
      // platine bois
      root.add(l3Box(12.4, 6.4, 0.3, l3Mat('#c9a679', { roughness: 0.85 }), 0, 0.4, -0.2, 0.06));
      const pts = {};
      const pt = (id, x, y, z, ...m) => {
        const g = l3Grp(id, ...m);
        g.position.set(x, y, z);
        root.add(g);
        const a = new T.Object3D();
        a.position.z = 0.45;
        g.add(a);
        return (pts[id] = { g, a });
      };
      // tableau
      root.add(
        l3Box(4.2, 4.0, 0.35, L3M.blanc(), -3.7, 1.2, 0.05, 0.1),
        l3Box(3.8, 0.12, 0.1, L3M.acier(), -3.7, 2.1, 0.26, 0),
        l3Box(3.8, 0.12, 0.1, L3M.acier(), -3.7, 0.7, 0.26, 0)
      );
      const lev = {};
      const modu = (id, x, y, w, txt, sub, c = '#f7f7f4') => {
        const pl = l3Plate(
          w * 0.9,
          0.5,
          (k, W, H) => {
            k.fillStyle = c;
            k.fillRect(0, 0, W, H);
            l3Txt(k, txt, W / 2, H * 0.3, H * 0.34);
            l3Txt(k, sub, W / 2, H * 0.74, H * 0.26, '#1d2b4f', 'center', 700);
          },
          { res: 220 }
        );
        pl.mesh.position.set(0, -0.34, 0.262);
        const l = l3Box(0.17, 0.26, 0.2, L3M.noir(), 0, 0.16, 0.33, 0.03);
        lev[id] = l;
        return pt(
          id,
          x,
          y,
          0.35,
          l3Box(w, 1.25, 0.5, l3Mat(c, { roughness: 0.4 }), 0, 0, 0, 0.05),
          pl.mesh,
          l
        );
      };
      modu('ag', -4.95, 2.1, 0.95, 'AGCP', '500 mA S');
      modu('id1', -3.75, 2.1, 0.8, 'ID 1', '30 mA A', '#fff3b8');
      modu('id2', -2.75, 2.1, 0.8, 'ID 2', '30 mA AC', '#fff3b8');
      modu('q1', -4.9, 0.7, 0.56, 'Q1', '20 A');
      modu('q2', -4.1, 0.7, 0.56, 'Q2', '20 A');
      modu('q3', -3.3, 0.7, 0.56, 'Q3', '16 A');
      // barrette de terre
      pt(
        'bar',
        -3.7,
        -0.42,
        0.3,
        l3Box(3.2, 0.26, 0.16, L3M.cu(), 0, 0, 0, 0.03),
        ...[-1.3, -0.8, -0.3, 0.3, 0.8, 1.3].map(x => l3Cyl(0.08, 0.12, L3M.acier(), x, 0, 0.12, 'z'))
      );
      root.add(
        l3Tube(
          [
            [-3.7, -0.55, 0.3],
            [-3.7, -1.6, 0.25],
            [-3.7, -2.6, 0.3],
            [-3.7, -3.4, 0.5]
          ],
          0.06,
          l3Mat(L3C.PE),
          40
        )
      );
      // prises
      const prise = (id, x, y) => {
        const e = l3Cyl(0.46, 0.05, l3Mat('#dfe2e6'), 0, 0, 0.13, 'z');
        return pt(
          id,
          x,
          y,
          0.05,
          l3Box(1.35, 1.35, 0.2, L3M.blanc(), 0, 0, 0, 0.1),
          e,
          l3Cyl(0.065, 0.05, L3M.noir(), -0.19, -0.05, 0.145, 'z'),
          l3Cyl(0.065, 0.05, L3M.noir(), 0.19, -0.05, 0.145, 'z'),
          l3Cyl(0.05, 0.22, L3M.laiton(), 0, 0.19, 0.2, 'z')
        );
      };
      prise('pc1', 0.7, 0.1);
      prise('ll', 2.9, 0.1);
      // point lumineux et interrupteur
      const bm = new T.MeshStandardMaterial({
        color: '#fff6dc',
        emissive: '#ffc94d',
        emissiveIntensity: 0,
        roughness: 0.2
      });
      pt(
        'dcl',
        3.6,
        2.5,
        0.1,
        l3Cyl(0.4, 0.2, L3M.blanc(), 0, 0.35, 0.2),
        l3Cyl(0.2, 0.35, L3M.blanc(), 0, 0.12, 0.2),
        l3Mesh(new T.SphereGeometry(0.34, 24, 18), bm, 0, -0.3, 0.2)
      );
      const roc = l3Box(0.6, 0.8, 0.12, l3Mat('#ffffff'), 0, 0, 0.14, 0.05);
      roc.rotation.x = 0.12;
      pt('int', 5.1, 0.6, 0.05, l3Box(1.2, 1.2, 0.18, L3M.blanc(), 0, 0, 0, 0.1), roc);
      // gaines
      const gn = (p, c = '#5b6b86') =>
        root.add(
          l3Tube(
            p.map(([x, y]) => [x, y, 0.06]),
            0.11,
            l3Mat(c, { roughness: 0.8 }),
            60
          )
        );
      gn([
        [-1.6, 1.0],
        [-0.6, 1.0],
        [0.3, 1.0],
        [0.7, 0.7]
      ]);
      gn([
        [-1.6, 1.3],
        [0.6, 1.3],
        [2.5, 1.25],
        [2.9, 0.7]
      ]);
      gn([
        [-1.6, 2.2],
        [0.5, 2.5],
        [2.2, 2.65],
        [3.2, 2.7]
      ]);
      gn([
        [4.0, 2.6],
        [4.8, 2.4],
        [5.1, 1.7],
        [5.1, 1.2]
      ]);
      // contrôleur d'installation
      const ctl = l3Grp(null);
      ctl.position.set(1.7, -2.1, 1.9);
      ctl.rotation.x = -0.42;
      ctl.add(
        l3Box(3.4, 1.9, 0.5, l3Mat('#e8a200', { roughness: 0.55 }), 0, 0, 0, 0.18),
        l3Box(3.0, 1.5, 0.1, l3Mat('#2a303b'), 0, 0, 0.24, 0.08)
      );
      const dial = l3Grp(
        null,
        l3Cyl(0.42, 0.16, L3M.noir(), 0, 0, 0, 'z'),
        l3Box(0.08, 0.36, 0.06, l3Mat('#ffcf1a'), 0, 0.16, 0.1, 0.01)
      );
      dial.position.set(1.0, 0.02, 0.36);
      ctl.add(dial);
      const scr = l3Plate(
        1.9,
        1.15,
        (k, w, h, a = 'PRÊT', b = 'Choisis une fonction', c = '') => {
          k.fillStyle = '#b9d8b4';
          k.fillRect(0, 0, w, h);
          l3Txt(k, b, w / 2, h * 0.16, h * 0.13, '#1c3320', 'center', 700);
          l3Txt(k, a, w * (c ? 0.44 : 0.5), h * 0.55, h * 0.42, '#0f2113');
          if (c) l3Txt(k, c, w * 0.86, h * 0.62, h * 0.18, '#0f2113');
        },
        { res: 256 }
      );
      scr.mesh.position.set(-0.42, 0, 0.3);
      ctl.add(scr.mesh);
      root.add(ctl);
      // cordons : pointes qui se déplacent
      const mk = c => {
        const g = l3Grp(
          null,
          l3Cyl(0.09, 0.75, l3Mat(c), 0, 0, 0.55, 'z', 0.06),
          l3Cyl(0.03, 0.4, L3M.acier(), 0, 0, 0.05, 'z')
        );
        root.add(g);
        const w = new T.Mesh(new T.BufferGeometry(), l3Mat(c));
        root.add(w);
        const q = { g, w, p: new T.Vector3(), t: new T.Vector3(), home: null };
        return q;
      };
      const pr = [mk('#d32f2f'), mk('#20242c')];
      pr[0].home = new T.Vector3(3.9, -2.3, 1.7);
      pr[1].home = new T.Vector3(4.4, -2.3, 1.7);
      pr.forEach(q => (q.p.copy(q.home), q.t.copy(q.home)));
      // repère de la cible proposée
      const ringM = new T.MeshBasicMaterial({ color: '#ffcf1a', toneMapped: false }),
        ring = new T.Mesh(new T.TorusGeometry(0.75, 0.04, 8, 48), ringM);
      root.add(ring);

      let V = msvNew(),
        fn = null,
        live = false,
        cur = null,
        busy = 0;
      const R = {}; // résultats : { v, dit, juste, rep }
      let saf = 0,
        cau = 0,
        nb = 0;
      const lt = st.label(ring, '', 1.05, 'sel');
      st.tick((dt, tt) => {
        pr.forEach((q, i) => {
          q.p.lerp(q.t, Math.min(1, dt * 7));
          if (q.g.position.distanceTo(q.p) < 0.002 && q.w.geometry.attributes.position) return;
          q.g.position.copy(q.p);
          q.w.geometry.dispose();
          const a = new T.Vector3(2.6 + i * 0.35, -2.85, 1.9),
            e = q.p.clone().add(new T.Vector3(0, 0, 0.9)),
            m = a.clone().lerp(e, 0.5);
          m.y -= 0.7;
          m.z += 0.6;
          q.w.geometry = new T.TubeGeometry(new T.CatmullRomCurve3([a, m, e]), 24, 0.035, 6);
        });
        for (const k in lev) {
          const on = live && !(cur && cur.f === 'ddr' && busy === 2 && k === cur.p);
          lev[k].position.y += ((on ? 0.16 : -0.02) - lev[k].position.y) * Math.min(1, dt * 14);
        }
        ringM.color.set(live ? '#ff7043' : '#ffcf1a');
        ring.scale.setScalar(1 + 0.06 * Math.sin(tt * 5));
        const lb = $('#msl');
        if (lb && lb._l !== live) {
          lb._l = live;
          lb.className = 'l3-live ' + (live ? 'on' : '');
          lb.innerHTML = live ? '⚡ Sous tension' : `${ic('lock')} Hors tension`;
        }
      });
      const todo = ph => L3_MS.filter(m => L3_FN[m[1]][3] === ph && !(R[m[0]] && R[m[0]].fini));
      const target = () => {
        // premier point restant pour la fonction choisie
        const m = fn && L3_MS.find(x => x[1] === fn && !(R[x[0]] && R[x[0]].fini));
        ring.visible = !!m && !busy;
        lt.show(ring.visible);
        if (m) {
          ring.position.copy(pts[m[2]].g.position);
          ring.position.z += 0.35;
          const g = m[2][0] === 'q' ? 0.62 : m[2] === 'bar' ? 0.5 : 1;
          ring.geometry.dispose();
          ring.geometry = new T.TorusGeometry(0.78 * g, 0.04, 8, 48);
          lt.set(esc(m[3]));
        }
      };
      const draw = msg => {
        const done = L3_MS.filter(m => R[m[0]] && R[m[0]].fini).length,
          horsN = todo('hors').length;
        pan.innerHTML = `<div class="l3-bar"><span id="msl" class="l3-live"></span><span>${done} / ${L3_MS.length} contrôles</span></div>
 <div class="l3-lbl">1. Choisis la fonction</div><div class="l3-fn">${Object.entries(L3_FN)
   .map(
     ([k, f]) =>
       `<button data-fn="${k}" class="${fn === k ? 'on' : ''} ${L3_MS.filter(m => m[1] === k).every(m => R[m[0]] && R[m[0]].fini) ? 'done' : ''}"><b>${f[0]}</b><small>${f[1]}</small></button>`
   )
   .join('')}</div>
 <div class="l3-read" id="msi">${msg || (fn ? `<b>${L3_FN[fn][2]}.</b> ${L3_FN[fn][4]}` : horsN ? 'L’installation est hors tension et consignée. Commence par les contrôles qui se font hors tension.' : live ? 'Passe aux contrôles sous tension.' : 'Contrôles hors tension terminés : tu peux mettre sous tension.')}</div>
 <div id="msq"></div>
 ${
   fn
     ? `<div class="l3-lbl">2. Touche le point de mesure (ou ici)</div><div class="l3-chips">${L3_MS.filter(
         m => m[1] === fn
       )
         .map(
           m =>
             `<button data-ms="${m[0]}" class="${R[m[0]] && R[m[0]].fini ? 'done' : ''}">${esc(m[3])}</button>`
         )
         .join('')}</div>`
     : ''
 }
 ${live ? '' : `<button class="btn ${horsN ? 'ghost' : 'y'}" id="mson">⚡ Mettre sous tension</button>`}
 <details class="l3-ret"><summary>Mon procès-verbal</summary><div class="scroll"><table><thead><tr><th>Contrôle</th><th>Valeur</th><th>Avis</th></tr></thead><tbody>${L3_MS.map(
   m => {
     const r = R[m[0]];
     return `<tr><td>${L3_FN[m[1]][0]} · ${esc(m[3])}</td><td>${r && r.fini ? `${msvTxt(m[1], r.v)} ${L3_FN[m[1]][1]}` : '…'}</td><td>${r && r.fini ? (r.rep ? 'réparé, conforme' : 'conforme') : ''}</td></tr>`;
   }
 ).join('')}</tbody></table></div></details>`;
        $$('[data-fn]').forEach(b => (b.onclick = () => choose(b.dataset.fn)));
        $$('[data-ms]').forEach(b => (b.onclick = () => meas(L3_MS.find(m => m[0] === b.dataset.ms))));
        const on = $('#mson');
        if (on)
          on.onclick = () => {
            if (busy) return;
            if (horsN) {
              saf++;
              return draw(
                `<b class="ko">Stop !</b> Il reste ${horsN} contrôle${horsN > 1 ? 's' : ''} hors tension. On ne met jamais sous tension une installation dont on n’a pas vérifié la terre, les PE et l’isolement.`
              );
            }
            live = true;
            fn = null;
            bm.emissiveIntensity = 0;
            scr.redraw('230', 'Réseau présent', 'V~');
            draw(
              '<b>Installation sous tension.</b> Tu travailles maintenant en présence de tension : EPI, appareil de mesure adapté, cordons à pointes protégées.'
            );
          };
        target();
      };
      const choose = k => {
        if (busy) return;
        fn = k;
        dial.rotation.z = -Object.keys(L3_FN).indexOf(k) * 0.95;
        pr.forEach(q => q.t.copy(q.home));
        scr.redraw('---', k === 'cmd' ? 'Interrupteur ouvert' : L3_FN[k][2], L3_FN[k][1]);
        draw();
      };
      const meas = m => {
        if (busy) return;
        const [k, f, p] = m,
          F = L3_FN[f];
        if (R[k] && R[k].fini) return toast('Déjà contrôlé et conforme.');
        if (F[3] === 'hors' && live) {
          saf++;
          return draw(
            '<b class="ko">Danger !</b> Cette mesure se fait uniquement hors tension : l’appareil peut être détruit et toi blessé.'
          );
        }
        if (F[3] === 'sous' && !live)
          return draw(
            'Impossible : l’installation est hors tension. Ce contrôle viendra après la mise sous tension.'
          );
        busy = 1;
        cur = { k, f, p };
        ring.visible = false;
        lt.show(false);
        $('#msi').innerHTML = `<b>${F[2]}.</b> Mesure en cours…`;
        const w = pts[p].g.position;
        pr[0].t.set(
          w.x + (f === 'volt' ? 0.19 : 0),
          w.y + (p === 'pc1' || p === 'll' ? (f === 'cont' ? 0.19 : -0.05) : 0),
          w.z + 0.42
        );
        if (f === 'volt') pr[1].t.set(w.x - 0.19, w.y - 0.05, w.z + 0.42);
        else if (f === 'terre') pr[1].t.set(-3.7, -2.6, 0.6);
        else pr[1].t.set(-3.4, -0.42, 0.65);
        let i = 0;
        const v = V[k].v;
        const it = setInterval(() => {
          if (!host.isConnected) return clearInterval(it);
          i++;
          if (i > 3 && f === 'ddr') busy = 2;
          scr.redraw(
            i < 7 ? pick(['- - -', '· · ·']) : msvTxt(f, v),
            f === 'cmd' ? 'Interrupteur ouvert' : F[2],
            F[1]
          );
          if (i >= 7) {
            clearInterval(it);
            busy = 3;
            ask(m, v);
          }
        }, 170);
      };
      const ask = (m, v) => {
        const [k, f] = m,
          F = L3_FN[f],
          good = msvOk(f, v);
        $('#msi').innerHTML = `${esc(m[3])} : <b class="l3-val">${msvTxt(f, v)} ${F[1]}</b>`;
        const q = $('#msq');
        q.innerHTML = `<div class="l3-row"><button class="btn" id="mso">✓ Conforme</button><button class="btn" id="msn">✗ Non conforme</button></div>`;
        const ans = dit => {
          const ok = dit === good;
          if (!R[k]) R[k] = { v };
          if (!R[k].rep) {
            nb += ok ? 1 : 0;
            bump(ok, ok ? 6 : 1);
          }
          if (good) {
            Object.assign(R[k], { v, fini: true });
            busy = 0;
            return next(
              `<b class="${ok ? 'ok' : 'ko'}">${ok ? 'Exact, conforme.' : 'Si, c’était conforme.'}</b> ${F[4]}`
            );
          }
          const C = L3_CAUSE[V[k].c];
          l3Ask(
            q,
            {
              t: `${ok ? 'Exact, non conforme.' : 'Attention, ce n’est pas conforme !'} Quelle est la cause la plus probable ?`,
              a: [C[0], ...C[1]],
              x: C[2] + ' Tu corriges, puis tu refais la mesure.'
            },
            () => {
              V[k] = {
                v:
                  { cont: 0.3, iso: 220, terre: 62, volt: 231, cmd: 0, ddr: 26 }[f] *
                  (0.9 + Math.random() * 0.2)
              };
              R[k].rep = true;
              busy = 0;
              meas(m);
            },
            {
              on: o2 => {
                if (o2) cau++;
                bump(o2, o2 ? 12 : 2);
              }
            }
          );
        };
        $('#mso').onclick = () => ans(true);
        $('#msn').onclick = () => ans(false);
        q.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      const next = msg => {
        pr.forEach(q => q.t.copy(q.home));
        if (L3_MS.every(m => R[m[0]] && R[m[0]].fini)) return fin();
        if (!L3_MS.some(m => m[1] === fn && !(R[m[0]] && R[m[0]].fini))) fn = null;
        draw(msg);
      };
      const fin = () => {
        bm.emissiveIntensity = 2.2;
        ring.visible = false;
        lt.show(false);
        scr.redraw('OK', 'Installation conforme');
        const note = Math.max(0, Math.round((nb / 12) * 12 + cau + Math.max(0, 5 - saf * 2.5))),
          stars = note >= 18 && !saf ? 3 : note >= 14 ? 2 : note >= 10 ? 1 : 0,
          s = l3S().msv;
        s.n = (s.n || 0) + 1;
        s.note = Math.max(s.note || 0, note);
        s.best = Math.max(s.best || 0, stars);
        save();
        if (exam) return exam(note / 20);
        l3End(pan, {
          stars,
          t: `${note} / 20`,
          m: `Avis justes : ${nb} / 12. Causes trouvées : ${cau} / 3. ${saf ? `Erreurs de sécurité : ${saf}.` : 'Aucune erreur de sécurité.'} Une autre installation t’attend, avec d’autres défauts.`,
          again: 'Nouvelle installation',
          on: () => go(() => msvView(back)),
          back
        });
      };
      st.pick([root], id => {
        if (busy) return;
        if (!fn) return toast('Choisis d’abord la fonction du contrôleur.');
        const m = L3_MS.find(x => x[1] === fn && x[2] === id);
        m ? meas(m) : toast('Pas le bon point pour cette mesure.');
      });
      draw();
      L3.dbg = { choose, meas, V, R, st: () => ({ busy, live }) };
    }
  );
}

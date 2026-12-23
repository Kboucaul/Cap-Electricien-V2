/**
 * Survolté : la course infinie (espace Détente)
 *
 * Un électricien court sur un chemin de câbles, la Surtension le poursuit. Chaque portique pose une question :
 * une porte par réponse. Portes bonus (+20, ×2…), bouclier différentiel, recharge de vie par questions sans faute.
 * 3D : three.js (chargé par l3Load). Le monde avance vers le coureur, qui reste en z = 0.
 */

const RUN_MODES = {
  calme: {
    n: 'Tranquille',
    d: 'le temps de lire et de réfléchir',
    t: 16,
    vies: 4,
    acc: 1,
    base: 0,
    c: '#2e9e5b'
  },
  normal: { n: 'Sous tension', d: 'il faut décider vite', t: 10, vies: 3, acc: 1, base: 1, c: '#f0a800' },
  dur: {
    n: 'Survolté',
    d: 'réflexes d’expert, ça accélère fort',
    t: 6,
    vies: 3,
    acc: 2,
    base: 2,
    c: '#e0382f'
  },
  perso: {
    n: 'À ma façon',
    d: 'tu règles le temps, les vies, les sujets',
    t: 12,
    vies: 3,
    acc: 1,
    base: 1,
    c: '#2457c5'
  }
};
const RUN_COL = ['#2f7dff', '#ffb300', '#e8488a'];
const runS = () => S.run || (S.run = { best: 0, by: {}, n: 0, mode: 'normal', cfg: {} });
const runCfg = mode => {
  const m = RUN_MODES[mode],
    c = mode === 'perso' ? runS().cfg : {};
  return {
    mode,
    t: c.t || m.t,
    vies: c.vies || m.vies,
    acc: c.acc == null ? m.acc : c.acc,
    base: m.base,
    src: c.src || 'tout',
    stop: c.stop !== false
  };
};
/** Questions assez courtes pour être lues en courant. */
function runPool(src) {
  const open = e => isPro() || ORDER.slice(0, FREE.modules).includes(e.m && e.m.id);
  let L = [...ALL, ...(isPro() ? XPALL : [])].filter(
    e =>
      (e.k === 'qcm' && e.t.length <= 120 && e.a.length >= 3 && e.a.every(a => a.length <= 38) && !e.dos) ||
      (e.k === 'vf' && e.t.length <= 120)
  );
  L = L.filter(e => !e.m || open(e));
  if (src === 'err') {
    const W = L.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok);
    return W.length >= 8 ? W : L;
  }
  const st = STAGES[+src];
  if (src !== 'tout' && st) L = L.filter(e => e.m && st[1].includes(e.m.id));
  return L;
}

// ---------- écran d'accueil du jeu ----------
function runHome(back = home) {
  const s = runS(),
    c = runCfg('perso');
  let mode = s.mode || 'normal';
  app.innerHTML = `<div class="wrap rn" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="rn-hero"><h2>Survolté</h2><p>La Surtension te poursuit. À chaque portique, prends la porte de la bonne réponse et va le plus loin possible.</p>${s.best ? `<b>Record : ${dNum(s.best)} m</b>` : ''}</header>
 <div class="rn-modes" role="radiogroup" aria-label="Difficulté">${Object.entries(RUN_MODES)
   .map(
     ([k, m]) =>
       `<button role="radio" data-md="${k}" style="--mc:${m.c}"><b>${m.n}</b><span>${k === 'perso' ? 'réglages libres' : m.t + ' s par question'}</span><small>${s.by[k] ? `record ${dNum(s.by[k])} m` : m.d}</small></button>`
   )
   .join('')}</div>
 <div class="rn-cfg" id="cfg">
  <label>Temps par question <b id="vt">${c.t} s</b><input type="range" id="ct" min="3" max="30" step="1" value="${c.t}"></label>
  <label>Vies au départ <b id="vv">${c.vies}</b><input type="range" id="cv" min="1" max="6" step="1" value="${c.vies}"></label>
  <div class="rn-f">Accélération<div class="rn-seg" id="ca">${['aucune', 'normale', 'forte'].map((x, i) => `<button data-v="${i}">${x}</button>`).join('')}</div></div>
  <label>Sujets<select id="cs"><option value="tout">Tout le programme</option><option value="err">Mes erreurs d’abord</option>${STAGES.map(([t], i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select></label>
  <label class="rn-chk"><input type="checkbox" id="cp"> S’arrêter après une erreur pour lire la correction</label></div>
 <button class="btn y rn-go" id="go">${ic('run')} Courir</button>
 <details class="fold"><summary>${ic('info')} Comment on joue</summary><ul class="rn-help">
  <li><b>Changer de couloir</b> : glisse à gauche ou à droite, touche une réponse, ou les flèches du clavier.</li>
  <li><b>Foncer</b> : touche ta réponse une deuxième fois, ou glisse vers le haut. Tu arrives plus vite et tu gagnes plus de jus.</li>
  <li><b>Portes bonus</b> : +20 ou ×2 ? Regarde ta jauge de jus avant de choisir.</li>
  <li><b>Jauge pleine</b> : tu gagnes un bouclier 30 mA (trois au maximum). Il coupe à ta place à la prochaine erreur.</li>
  <li><b>Regagner une vie</b> : réponds à une série de questions sans faute. Plus tu as perdu de vies, plus la série est longue, et la course accélère ensuite.</li></ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const show = () => {
    $$('[data-md]').forEach(b => b.setAttribute('aria-checked', b.dataset.md === mode));
    $('#cfg').hidden = mode !== 'perso';
  };
  $$('[data-md]').forEach(
    b =>
      (b.onclick = () => {
        s.mode = mode = b.dataset.md;
        save();
        show();
        if (mode === 'perso') $('#cfg').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      })
  );
  const set = (k, v) => {
    s.cfg[k] = v;
    save();
  };
  $('#ct').oninput = e => (($('#vt').textContent = e.target.value + ' s'), set('t', +e.target.value));
  $('#cv').oninput = e => (($('#vv').textContent = e.target.value), set('vies', +e.target.value));
  const seg = () =>
    $$('#ca button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === runCfg('perso').acc));
  $$('#ca button').forEach(b => (b.onclick = () => (set('acc', +b.dataset.v), seg())));
  $('#cs').value = c.src;
  $('#cs').onchange = e => set('src', e.target.value);
  $('#cp').checked = c.stop;
  $('#cp').onchange = e => set('stop', e.target.checked);
  seg();
  show();
  l3Load().catch(() => {});
  $('#go').onclick = () => go(() => runGame(runCfg(mode), () => runHome(back)));
}

// ---------- décor et personnages ----------
function runWorld(host) {
  const T = THREE,
    ren = new T.WebGLRenderer({
      antialias: (devicePixelRatio || 1) < 2,
      powerPreference: 'high-performance'
    });
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  host.append(ren.domElement);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(62, 1, 0.1, 260);
  // ciel d'orage au couchant
  const cv = document.createElement('canvas');
  cv.width = 8;
  cv.height = 256;
  const x2 = cv.getContext('2d'),
    g = x2.createLinearGradient(0, 0, 0, 256);
  [
    [0, '#0a1230'],
    [0.13, '#1f2b5e'],
    [0.22, '#7d4a74'],
    [0.29, '#f08a4b'],
    [0.33, '#ffc46b'],
    [0.42, '#c9705a'],
    [0.6, '#2a2350'],
    [1, '#141a38']
  ].forEach(([p, c]) => g.addColorStop(p, c));
  x2.fillStyle = g;
  x2.fillRect(0, 0, 8, 256);
  const sky = new T.CanvasTexture(cv);
  sky.colorSpace = T.SRGBColorSpace;
  scene.background = sky;
  scene.fog = new T.Fog('#e08a55', 45, 135);
  const hemi = new T.HemisphereLight('#aebfff', '#6b4a3a', 1.5),
    sun = new T.DirectionalLight('#ffd9a8', 2.1);
  sun.position.set(-6, 9, 6);
  scene.add(hemi, sun);
  const L = (c, o = {}) => new T.MeshLambertMaterial({ color: c, ...o }),
    B = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
  const box = (w, h, d, m, x = 0, y = 0, z = 0) => {
    const q = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    q.position.set(x, y, z);
    return q;
  };

  // --- piste : dalles, chemin de câbles, conducteurs aux vraies couleurs
  const movers = []; // [objet, longueur du cycle]
  const slab = new T.InstancedMesh(new T.BoxGeometry(8.2, 0.4, 3.9), L('#3b4668'), 40),
    rung = new T.InstancedMesh(new T.BoxGeometry(8.6, 0.12, 0.22), L('#aeb8cc'), 40),
    M = new T.Matrix4();
  for (let i = 0; i < 40; i++) {
    slab.setMatrixAt(i, M.makeTranslation(0, -0.22, 8 - i * 4));
    rung.setMatrixAt(i, M.makeTranslation(0, 0.0, 10 - i * 4));
  }
  slab.frustumCulled = rung.frustumCulled = false;
  const floor = new T.Group();
  floor.add(slab, rung);
  scene.add(floor);
  [
    [-4.15, '#8a4b2a'],
    [-1.25, '#2f8fdc'],
    [1.25, '#58b947'],
    [4.15, '#1c1f25']
  ].forEach(([x, c]) => {
    const t = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 170, 8), L(c));
    t.rotation.x = Math.PI / 2;
    t.position.set(x, 0.1, -72);
    scene.add(t);
  });
  [-4.35, 4.35].forEach(x => scene.add(box(0.12, 0.5, 170, L('#ffcf1a'), x, 0.1, -72)));

  // --- ville
  const wc = document.createElement('canvas');
  wc.width = 64;
  wc.height = 128;
  const w2 = wc.getContext('2d');
  w2.fillStyle = '#1a2242';
  w2.fillRect(0, 0, 64, 128);
  for (let y = 6; y < 124; y += 12)
    for (let x = 6; x < 60; x += 14) {
      w2.fillStyle = Math.random() < 0.42 ? pick(['#ffd766', '#ffe9ae', '#ffb84d']) : '#2b3560';
      w2.fillRect(x, y, 8, 7);
    }
  const wt = new T.CanvasTexture(wc);
  wt.colorSpace = T.SRGBColorSpace;
  const city = new T.Group(),
    bm = new T.MeshBasicMaterial({ map: wt });
  for (let i = 0; i < 44; i++) {
    const h = rd(10 + Math.random() * 26, 1),
      w = 5 + Math.random() * 5,
      b = new T.Mesh(new T.BoxGeometry(w, h, w), bm);
    b.position.set((i % 2 ? 1 : -1) * (11 + Math.random() * 20), h / 2 - 14, -i * 3.6 + 10);
    city.add(b);
    movers.push([b, 160]);
  }
  scene.add(city);
  // --- pylônes et lignes
  const steel = L('#8fa0bf');
  const pylon = side => {
    const G = new T.Group(),
      bar = (a, b, r = 0.07) => {
        const va = new T.Vector3(...a),
          vb = new T.Vector3(...b),
          m = new T.Mesh(new T.CylinderGeometry(r, r, va.distanceTo(vb), 5), steel);
        m.position.copy(va).lerp(vb, 0.5);
        m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vb.sub(va).normalize());
        G.add(m);
      };
    for (const [a, b] of [
      [-1, -0.25],
      [1, 0.25]
    ]) {
      bar([a, -10, 0], [b, 9, 0], 0.1);
      for (let k = 0; k < 6; k++)
        bar([a * (1 - k * 0.13), -8 + k * 3, 0], [-a * (1 - (k + 1) * 0.13), -5 + k * 3, 0]);
    }
    [5, 7.4].forEach(y => {
      bar([-2.6, y, 0], [2.6, y, 0], 0.09);
      [-2.5, 2.5].forEach(x => {
        const i = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.8, 6), L('#c9e6ef'));
        i.position.set(x, y - 0.45, 0);
        G.add(i);
      });
    });
    // lignes jusqu'au pylône suivant
    [-2.5, 2.5].forEach(x =>
      [4.15, 6.55].forEach(y => {
        const p = [];
        for (let k = 0; k <= 12; k++) {
          const u = k / 12;
          p.push(new T.Vector3(x, y - 6 * u * (1 - u), -u * 40));
        }
        G.add(
          new T.Line(new T.BufferGeometry().setFromPoints(p), new T.LineBasicMaterial({ color: '#20294d' }))
        );
      })
    );
    G.position.x = side * 7.4;
    return G;
  };
  for (let i = 0; i < 8; i++) {
    const p = pylon(i % 2 ? 1 : -1);
    p.position.z = -Math.floor(i / 2) * 40 + 6 - (i % 2) * 20;
    scene.add(p);
    movers.push([p, 160]);
  }

  // --- l'électricien, vu de dos
  const skin = L('#c98d62'),
    vest = L('#ff6a1a'),
    refl = B('#f4f7ff'),
    blue = L('#26345f'),
    yel = L('#ffcf1a'),
    dark = L('#181c28');
  const cap = (r, l, m) => new T.Mesh(new T.CapsuleGeometry(r, l, 4, 10), m),
    H = new T.Group(),
    bod = new T.Group();
  H.add(bod);
  const torso = cap(0.3, 0.42, vest);
  torso.scale.z = 0.72;
  torso.position.y = 1.32;
  bod.add(torso);
  [1.18, 1.42].forEach(y => {
    const r = new T.Mesh(new T.CylinderGeometry(0.312, 0.312, 0.07, 18), refl);
    r.scale.z = 0.74;
    r.position.y = y;
    bod.add(r);
  });
  const belt = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.13, 16), L('#7a4a25'));
  belt.scale.z = 0.78;
  belt.position.y = 0.97;
  bod.add(
    belt,
    box(0.14, 0.26, 0.1, L('#7a4a25'), 0.29, 0.86, 0.06),
    box(0.05, 0.3, 0.05, L('#e0382f'), 0.29, 1.03, 0.08)
  );
  // couronne de câble en bandoulière
  const coil = new T.Mesh(new T.TorusGeometry(0.3, 0.055, 8, 22), L('#2f8fdc'));
  coil.position.set(-0.05, 1.32, 0.27);
  coil.rotation.set(-0.1, 0, 0.3);
  const coil2 = coil.clone();
  coil2.scale.setScalar(0.86);
  coil2.position.z = 0.31;
  bod.add(coil, coil2);
  const head = new T.Group();
  head.position.y = 1.86;
  const sk = new T.Mesh(new T.SphereGeometry(0.2, 16, 12), skin),
    dome = new T.Mesh(new T.SphereGeometry(0.255, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), yel),
    brim = new T.Mesh(new T.CylinderGeometry(0.29, 0.3, 0.04, 18), yel);
  dome.position.y = brim.position.y = 0.05;
  const bolt = new T.Mesh(
    new T.ShapeGeometry(
      new T.Shape(
        [
          [0.03, 0.12],
          [-0.07, -0.02],
          [0, -0.02],
          [-0.03, -0.12],
          [0.07, 0.03],
          [0, 0.03]
        ].map(p => new T.Vector2(...p))
      )
    ),
    B('#1d2b4f', { side: T.DoubleSide })
  );
  bolt.position.set(0, 0.17, 0.25);
  bolt.rotation.x = -0.42;
  head.add(sk, dome, brim, box(0.07, 0.05, 0.5, yel, 0, 0.29, 0), bolt);
  bod.add(head);
  const limb = (r, l1, l2, m1, m2, end, x, y) => {
    const a = new T.Group(),
      b = new T.Group(),
      u = cap(r, l1, m1),
      v = cap(r * 0.88, l2, m2);
    a.position.set(x, y, 0);
    u.position.y = -l1 / 2 - 0.04;
    b.position.y = -l1 - 0.1;
    v.position.y = -l2 / 2 - 0.02;
    end.position.y = -l2 - 0.12;
    b.add(v, end);
    a.add(u, b);
    bod.add(a);
    return [a, b];
  };
  const shoe = () => box(0.17, 0.14, 0.32, dark, 0, 0, -0.06),
    glove = () => new T.Mesh(new T.SphereGeometry(0.1, 10, 8), yel);
  const lg = [
      limb(0.125, 0.3, 0.32, blue, blue, shoe(), -0.15, 0.93),
      limb(0.125, 0.3, 0.32, blue, blue, shoe(), 0.15, 0.93)
    ],
    ar = [
      limb(0.09, 0.22, 0.22, L('#33406e'), skin, glove(), -0.38, 1.58),
      limb(0.09, 0.22, 0.22, L('#33406e'), skin, glove(), 0.38, 1.58)
    ];
  const sh = new T.Mesh(
    new T.CircleGeometry(0.5, 20),
    B('#000000', { transparent: true, opacity: 0.32, depthWrite: false })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.075;
  const shield = new T.Mesh(
    new T.IcosahedronGeometry(1.25, 1),
    B('#6fd3ff', { wireframe: true, transparent: true, opacity: 0.5 })
  );
  shield.position.y = 1.1;
  shield.visible = false;
  H.add(sh, shield);
  scene.add(H);

  // --- la Surtension : une boule d'arcs avec un sale caractère
  const Z = new T.Group(),
    glowC = document.createElement('canvas');
  glowC.width = glowC.height = 128;
  const gc = glowC.getContext('2d'),
    rg = gc.createRadialGradient(64, 64, 4, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,255,255,1)');
  rg.addColorStop(0.25, 'rgba(160,220,255,.75)');
  rg.addColorStop(0.6, 'rgba(80,130,255,.25)');
  rg.addColorStop(1, 'rgba(80,130,255,0)');
  gc.fillStyle = rg;
  gc.fillRect(0, 0, 128, 128);
  const glowT = new T.CanvasTexture(glowC),
    glow = new T.Sprite(
      new T.SpriteMaterial({
        map: glowT,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        fog: false
      })
    );
  glow.scale.setScalar(4.2);
  const core = new T.Mesh(new T.IcosahedronGeometry(0.55, 1), B('#eaf6ff', { fog: false }));
  const eye = x => {
    const e = new T.Mesh(new T.CircleGeometry(0.13, 3), B('#14204a', { fog: false }));
    e.position.set(x, 0.1, 0.56);
    e.rotation.z = x > 0 ? 0.5 : Math.PI / 3 - 0.5;
    return e;
  };
  const arcN = 9,
    arcP = new Float32Array(arcN * 7 * 2 * 3),
    arcG = new T.BufferGeometry();
  arcG.setAttribute('position', new T.BufferAttribute(arcP, 3));
  const arcs = new T.LineSegments(arcG, new T.LineBasicMaterial({ color: '#dff1ff', fog: false }));
  arcs.frustumCulled = false;
  Z.add(glow, core, arcs, eye(-0.2), eye(0.2));
  const mouth = box(0.34, 0.06, 0.04, B('#14204a', { fog: false }), 0, -0.18, 0.55);
  Z.add(mouth);
  Z.scale.setScalar(0.62);
  Z.position.z = 4.4;
  scene.add(Z);
  const zl = new T.PointLight('#9fd0ff', 14, 12, 1.6);
  Z.add(zl);
  const zap = () => {
    let k = 0;
    for (let a = 0; a < arcN; a++) {
      const d = new T.Vector3().randomDirection(),
        p = d.clone().multiplyScalar(0.45),
        R1 = 1.1 + Math.random() * 0.9;
      for (let s1 = 1; s1 <= 7; s1++) {
        const q = d
          .clone()
          .multiplyScalar(0.45 + ((R1 - 0.45) * s1) / 7)
          .add(new T.Vector3().randomDirection().multiplyScalar(0.17));
        arcP.set([p.x, p.y, p.z, q.x, q.y, q.z], k);
        k += 6;
        p.copy(q);
      }
    }
    arcG.attributes.position.needsUpdate = true;
  };
  zap();

  // --- particules
  const PN = 160,
    pp = new Float32Array(PN * 3),
    pc = new Float32Array(PN * 3),
    pv = Array.from({ length: PN }, () => ({ l: 0, v: new T.Vector3() })),
    pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.BufferAttribute(pp, 3));
  pg.setAttribute('color', new T.BufferAttribute(pc, 3));
  pp.fill(-999);
  const parts = new T.Points(
    pg,
    new T.PointsMaterial({
      size: 0.24,
      map: glowT,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      fog: false
    })
  );
  parts.frustumCulled = false;
  scene.add(parts);
  let pi = 0;
  const burst = (x, y, z, col, n, f = 5) => {
    const c = new T.Color(col);
    for (let i = 0; i < n; i++) {
      pi = (pi + 1) % PN;
      pp.set([x + (Math.random() - 0.5) * 1.6, y + (Math.random() - 0.5) * 1.6, z], pi * 3);
      pc.set([c.r, c.g, c.b], pi * 3);
      pv[pi].l = 0.5 + Math.random() * 0.5;
      pv[pi].v.set((Math.random() - 0.5) * f, Math.random() * f * 0.8, (Math.random() - 0.2) * f);
    }
  };

  // --- portiques
  const doorTex = (txt, col, big) => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const q = c.getContext('2d');
    q.fillStyle = col;
    q.globalAlpha = 0.86;
    q.fillRect(0, 0, 256, 256);
    q.globalAlpha = 1;
    q.fillStyle = '#ffffff';
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.shadowColor = 'rgba(0,0,0,.45)';
    q.shadowBlur = 8;
    let fs = big ? 96 : 44,
      lines;
    for (; fs > 18; fs -= 3) {
      q.font = `800 ${fs}px Nunito, system-ui, sans-serif`;
      lines = [''];
      for (const w of txt.split(' ')) {
        const l = lines[lines.length - 1];
        if (l && q.measureText(l + ' ' + w).width > 226) lines.push(w);
        else lines[lines.length - 1] = l ? l + ' ' + w : w;
      }
      if (lines.length * fs * 1.12 < 220 && lines.every(l => q.measureText(l).width <= 234)) break;
    }
    lines.forEach((l, i) => q.fillText(l, 128, 128 + (i - (lines.length - 1) / 2) * fs * 1.12));
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  const post = L('#ffcf1a'),
    beam = L('#1d2b4f');
  const gate = (doors, big) => {
    const G = new T.Group(),
      w = doors.length === 2 ? 3.7 : 2.55;
    doors.forEach(d => {
      const p = new T.Mesh(
        new T.PlaneGeometry(w - 0.24, 3),
        new T.MeshBasicMaterial({
          map: doorTex(d.t, d.c, big),
          transparent: true,
          side: T.DoubleSide,
          fog: false
        })
      );
      p.position.set(d.x, 1.6, 0);
      d.mesh = p;
      G.add(p);
    });
    const n = doors.length;
    for (let i = 0; i <= n; i++) G.add(box(0.2, 3.5, 0.3, post, (i - n / 2) * w, 1.7, 0));
    G.add(box(n * w + 0.4, 0.5, 0.5, beam, 0, 3.5, 0));
    for (let i = 0; i < 9; i++) G.add(box(0.3, 0.12, 0.52, post, -3.4 + i * 0.85, 3.5, 0));
    scene.add(G);
    return G;
  };
  const drop = G => {
    scene.remove(G);
    G.traverse(n => {
      if (n.geometry) n.geometry.dispose();
      if (n.material && n.material.map && n.material.map !== glowT) n.material.map.dispose();
    });
  };
  // --- éclairs à ramasser et tourets à éviter (la ruée)
  const boltG = new T.ExtrudeGeometry(
    new T.Shape(
      [
        [0.1, 0.5],
        [-0.3, -0.06],
        [-0.02, -0.06],
        [-0.12, -0.5],
        [0.3, 0.12],
        [0.02, 0.12]
      ].map(p => new T.Vector2(...p))
    ),
    { depth: 0.12, bevelEnabled: false }
  );
  const mkBolt = () => new T.Mesh(boltG, B('#ffe14a', { fog: false }));
  const mkReel = () => {
    const G = new T.Group(),
      wood = L('#c58a4a');
    [-0.5, 0.5].forEach(x => {
      const f = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 0.12, 22), wood);
      f.rotation.z = Math.PI / 2;
      f.position.x = x;
      G.add(f);
    });
    const c = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.9, 22), L('#e0382f'));
    c.rotation.z = Math.PI / 2;
    G.add(c);
    return G;
  };

  const size = () => {
    const w = host.clientWidth || 300,
      h = host.clientHeight || 500;
    ren.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov = w < h ? 72 : 52;
    cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  size();
  let ph = 0,
    zt = 0;
  return {
    T,
    scene,
    cam,
    ren,
    H,
    Z,
    shield,
    gate,
    drop,
    burst,
    mkBolt,
    mkReel,
    flash(k) {
      hemi.intensity = 1.5 + k * 5;
    },
    /** v : vitesse ; o : { x, lean, gap, stun, dt } */
    step(dt, v, o) {
      floor.position.z = (floor.position.z + v * dt) % 4;
      for (const [m, len] of movers) {
        m.position.z += v * dt;
        if (m.position.z > 26) m.position.z -= len;
      }
      ph += dt * Math.min(17, 6 + v * 0.42) * (v > 0.5 ? 1 : 0);
      const s1 = Math.sin(ph),
        c1 = Math.cos(ph);
      lg[0][0].rotation.x = s1 * 0.95 + 0.15;
      lg[1][0].rotation.x = -s1 * 0.95 + 0.15;
      lg[0][1].rotation.x = -Math.max(0, -c1) * 1.5 - 0.25;
      lg[1][1].rotation.x = -Math.max(0, c1) * 1.5 - 0.25;
      ar[0][0].rotation.x = -s1 * 0.85;
      ar[1][0].rotation.x = s1 * 0.85;
      ar[0][1].rotation.x = ar[1][1].rotation.x = 1.35;
      ar[0][0].rotation.z = -0.12;
      ar[1][0].rotation.z = 0.12;
      bod.position.y = Math.abs(c1) * 0.09;
      bod.rotation.x = -0.16 - v * 0.004;
      bod.rotation.y = s1 * 0.09;
      H.rotation.z = -o.lean * 0.3 + (o.stun > 0 ? Math.sin(zt * 60) * 0.12 : 0);
      H.rotation.y = -o.lean * 0.35;
      H.position.x = o.x;
      shield.rotation.y += dt;
      zt += dt;
      Z.position.x += (o.x * 0.75 - Z.position.x) * Math.min(1, dt * 2.6);
      Z.position.z += (o.gap - Z.position.z) * Math.min(1, dt * (o.gap < Z.position.z ? 5 : 1.6));
      Z.position.y = 0.8 + Math.sin(zt * 5) * 0.14;
      Z.rotation.z = Math.sin(zt * 7) * 0.12;
      // elle regarde la caméra quand elle est loin derrière, le coureur quand elle attaque
      if (Math.floor(zt * 22) !== Math.floor((zt - dt) * 22)) zap();
      core.scale.setScalar(1 + Math.sin(zt * 31) * 0.07);
      glow.material.rotation += dt * 2;
      for (let i = 0; i < PN; i++) {
        const q = pv[i];
        if (q.l <= 0) continue;
        q.l -= dt;
        q.v.y -= 7 * dt;
        if (q.l <= 0) pp[i * 3 + 1] = -999;
        else {
          pp[i * 3] += q.v.x * dt;
          pp[i * 3 + 1] += q.v.y * dt;
          pp[i * 3 + 2] += (q.v.z + v * 0.6) * dt;
        }
      }
      pg.attributes.position.needsUpdate = pg.attributes.color.needsUpdate = true;
      const po = cam.aspect < 1;
      cam.position.set(
        o.x * 0.5 + (o.stun > 0 ? (Math.random() - 0.5) * 0.16 : 0),
        po ? 4.5 : 3.7,
        po ? 7.6 : 7
      );
      cam.lookAt(o.x * 0.35, po ? 0.4 : 1.2, po ? -5 : -6);
      ren.render(scene, cam);
    },
    dispose() {
      ro.disconnect();
      scene.traverse(n => {
        if (n.geometry) n.geometry.dispose();
        for (const m of [].concat(n.material || [])) {
          if (m.map) m.map.dispose();
          m.dispose();
        }
      });
      sky.dispose();
      ren.dispose();
      ren.forceContextLoss();
    }
  };
}

// ---------- la partie ----------
let RUN = null,
  RUN_T = null; // titre gagné pendant la course : la cérémonie attend l'arrivée
function runGame(cfg, back) {
  const sv = runS();
  app.innerHTML = `<div class="rn-game" id="rg"><div class="rn-3d" id="r3"><div class="l3-load"><i></i>La course se prépare…</div></div>
 <div class="rn-top"><div class="rn-hud"><span class="rn-v" id="rv" aria-label="Vies"></span><b id="rm">0 m</b><span class="rn-b"><button id="rs" aria-label="Son"></button><button id="rp" aria-label="Pause">${ic('pause2')}</button></span></div>
  <div class="rn-jus" aria-label="Jauge de jus"><i id="rj"></i><span id="rjt"></span></div>
  <div class="rn-q" id="rq" hidden><span class="rn-tm"><i id="rt"></i></span><p id="rqt"></p></div></div>
 <div class="rn-cmb" id="rc"></div><div class="rn-pop" id="ro"></div>
 <div class="rn-doors" id="rd" hidden></div><div class="rn-flash" id="rf"></div><div class="rn-ov" id="rov" hidden></div></div>`;
  const E = id => document.getElementById(id);
  l3Load().then(
    () => E('r3') && start(),
    () =>
      E('r3') &&
      ((E('r3').innerHTML =
        `<div class="l3-load">Le moteur 3D n’est pas encore enregistré sur ton appareil. Connecte-toi à Internet une fois, puis reviens.<br><br><button class="btn y" id="rq0">Retour</button></div>`),
      (E('rq0').onclick = () => go(back)))
  );

  function start() {
    E('r3').innerHTML = '';
    let W;
    try {
      W = runWorld(E('r3'));
    } catch (e) {
      console.error(e);
      E('r3').innerHTML =
        `<div class="l3-load">La 3D n’a pas pu démarrer sur cet appareil.<br><br><button class="btn y" id="rq0">Retour</button></div>`;
      E('rq0').onclick = () => go(back);
      return;
    }
    const pool = runPool(cfg.src);
    let bag = [];
    const draw = pred => {
      if (!bag.length) {
        const wk = e => (S.items[e.id] ? (S.items[e.id].b < 2 ? 0 : 2) : 1);
        bag = shuf(pool).sort((a, b) => wk(b) + Math.random() * 2.2 - (wk(a) + Math.random() * 2.2)); // on tire à la fin : le fragile d'abord
      }
      const i = pred ? bag.map(pred).lastIndexOf(true) : bag.length - 1;
      return bag.splice(i < 0 ? bag.length - 1 : i, 1)[0];
    };
    const G = (RUN = {
      cfg,
      W,
      m: 0,
      vies: cfg.vies,
      max: cfg.vies,
      used: 0,
      back2: 0,
      nq: 0,
      ok: 0,
      combo: 0,
      best: 0,
      jus: 0,
      cap: 100,
      sh: 0,
      lane: 1,
      n: 3,
      x: 0,
      vx: 0,
      gate: null,
      old: [],
      wait: 1.2,
      mode: 'count',
      sprint: false,
      stun: 0,
      surge: 0,
      since: 0,
      miss: [],
      items: [],
      fl: 0,
      chosen: false
    });
    const lx = (i, n) => (n === 2 ? (i ? 1.85 : -1.85) : (i - 1) * 2.55);
    const speed = () => 13 + Math.min(16, G.nq * 0.16 * (cfg.acc || 0.3) + G.back2 * 1.3 * (cfg.acc || 0.3));
    const qTime = it => {
      const k = cfg.acc
          ? Math.pow(cfg.acc === 2 ? 0.98 : 0.988, G.nq) * Math.pow(cfg.acc === 2 ? 0.9 : 0.94, G.back2)
          : 1,
        lect = Math.max(0, (it.t.length + (it.a ? it.a.slice(0, 3).join('').length : 0) - 70) / 45);
      return Math.max(Math.min(3, cfg.t), cfg.t * Math.max(0.42, k)) + lect;
    };
    const hud = () => {
      E('rv').innerHTML =
        Array.from({ length: G.max }, (_, i) => `<i class="${i < G.vies ? 'on' : ''}"></i>`).join('') +
        (G.sh ? `<em>30 mA${G.sh > 1 ? ' ×' + G.sh : ''}</em>` : '');
      E('rj').style.width = Math.min(100, (G.jus / G.cap) * 100) + '%';
      E('rjt').textContent = `${G.jus} / ${G.cap} de jus`;
      W.shield.visible = !!G.sh;
    };
    const pop = (t, c = '') => {
      const e = E('ro');
      e.className = 'rn-pop ' + c;
      e.textContent = t;
      void e.offsetWidth;
      e.classList.add('on');
    };
    const addJus = n => {
      G.jus = Math.max(0, Math.round(G.jus + n));
      // jauge pleine : un bouclier de plus, trois au maximum
      while (G.jus >= G.cap && G.sh < 3) {
        G.jus -= G.cap;
        G.cap += 50;
        G.sh++;
        setTimeout(() => pop('Bouclier 30 mA !', 'blue'), 650);
        fxSound('win');
      }
      G.jus = Math.min(G.jus, G.cap);
      hud();
    };
    const snd = () => (E('rs').textContent = S.snd ? '🔊' : '🔈');
    E('rs').onclick = () => ((S.snd = !S.snd), save(), snd());
    snd();

    // ----- questions et portes -----
    const setDoors = L => {
      E('rd').hidden = !L;
      if (!L) return;
      E('rd').className = 'rn-doors n' + L.length;
      E('rd').innerHTML = L.map(
        (d, i) => `<button data-d="${i}" style="--dc:${d.c}"><span>${esc(d.t)}</span></button>`
      ).join('');
      E('rd')
        .querySelectorAll('button')
        .forEach(
          b => (b.onclick = () => (G.lane === +b.dataset.d && G.chosen ? dash() : move(+b.dataset.d)))
        );
      mark();
    };
    const mark = () =>
      E('rd')
        .querySelectorAll('button')
        .forEach((b, i) => b.classList.toggle('on', i === G.lane));
    const newGate = (type, doors, T, q) => {
      const n = doors.length;
      if (n !== G.n) {
        G.n = n;
        G.lane = n === 2 ? (G.x < 0 ? 0 : 1) : 1;
      }
      doors.forEach((d, i) => ((d.x = lx(i, n)), (d.c = d.c || RUN_COL[n === 2 ? i * 2 : i])));
      const g = { type, doors, T, t: 0, q, o: W.gate(doors, type !== 'q') };
      G.gate = g;
      G.chosen = false;
      G.sprint = false;
      E('rq').hidden = false;
      E('rq').className = 'rn-q' + (type === 'q' ? '' : ' bonus');
      E('rqt').textContent = q
        ? (q.k === 'vf' ? 'Vrai ou faux ? ' : '') + q.t
        : 'Porte bonus : laquelle remplit le mieux ta jauge ?';
      E('rqt').classList.toggle('long', E('rqt').textContent.length > 78);
      setDoors(doors);
    };
    const need = () => Math.max(1, cfg.base + G.used);
    const next = () => {
      G.since++;
      if (G.since > 4) {
        G.since = 0;
        const a = 10 * ri(1, 6),
          b = pick([2, 2, 3]),
          D = [
            { t: '+' + a, f: j => j + a },
            { t: '×' + b, f: j => j * b }
          ];
        if (G.vies < G.max) D[Math.abs(G.jus * b - G.jus - a) % 2] = { t: '♥ Recharge', heart: true };
        else if (Math.random() < 0.35) D.push({ t: pick(['−20', '÷2']), f: null });
        D.forEach(d => {
          if (d.t === '−20') d.f = j => j - 20;
          if (d.t === '÷2') d.f = j => j / 2;
        });
        newGate('bonus', shuf(D), Math.max(4, cfg.t * 0.55));
        if (D.some(d => d.heart))
          E('rqt').textContent =
            `Du jus, ou une vie contre ${need()} question${need() > 1 ? 's' : ''} sans faute ?`;
        return;
      }
      const it = draw();
      G.nq++;
      if (it.k === 'vf')
        newGate(
          'q',
          [
            { t: 'VRAI', ok: it.v === true },
            { t: 'FAUX', ok: it.v === false }
          ],
          qTime(it),
          it
        );
      else
        newGate(
          'q',
          shuf([
            { t: it.a[0], ok: true },
            ...shuf(it.a.slice(1))
              .slice(0, 2)
              .map(t => ({ t, ok: false }))
          ]),
          qTime(it),
          it
        );
    };
    const score = (it, ok) => {
      if (it.id && (ok || !S.items[it.id] || S.items[it.id].b < 2)) rec(it, ok);
      else bump(ok, ok ? 6 : 1);
    };
    const note = (it, d) => {
      if (!G.miss.some(x => x.it === it)) G.miss.push({ it, d });
    };
    const resolve = () => {
      const g = G.gate,
        d = g.doors[G.lane];
      G.gate = null;
      G.old.push(g);
      E('rq').hidden = true;
      setDoors(null);
      if (g.type === 'bonus') {
        W.burst(d.x, 1.6, 0, d.c, 40);
        d.mesh.visible = false;
        fxSound('pop');
        if (d.heart) return recharge(false);
        const j = G.jus;
        G.jus = 0;
        addJus(d.f(j));
        pop(d.t, 'gold');
        G.rush = { t: 5.2, L: [], next: 0.4 };
        G.wait = 5.8;
        E('rd').hidden = true;
        return;
      }
      if (d.ok) {
        G.ok++;
        G.combo++;
        G.best = Math.max(G.best, G.combo);
        d.mesh.visible = false;
        W.burst(d.x, 1.6, 0, '#7dff9a', 60);
        fxSound('ok');
        fxBuzz(20);
        score(g.q, true);
        const j = 8 + Math.min(12, G.combo * 2) + (G.sprint ? 8 : 0);
        addJus(j);
        pop((G.combo >= 3 ? `Série de ${G.combo} · ` : '') + '+' + j, 'ok');
        E('rc').textContent = G.combo >= 3 ? '×' + G.combo : '';
        G.wait = 0.75;
        return;
      }
      // erreur : le bouclier coupe à la place du coureur, sinon une vie de moins
      G.combo = 0;
      E('rc').textContent = '';
      W.burst(G.x, 1.4, 0, '#ff5a4a', 60, 7);
      fxSound('ko');
      score(g.q, false);
      note(g.q, d.t);
      G.stun = 0.9;
      G.fl = 1;
      E('rf').classList.remove('on');
      void E('rf').offsetWidth;
      E('rf').classList.add('on');
      if (G.sh) {
        G.sh--;
        hud();
        pop('Le 30 mA a coupé !', 'blue');
        fxBuzz(40);
      } else {
        G.vies--;
        G.used++;
        G.surge = 1.6;
        hud();
        pop(G.vies ? 'Aïe ! Une vie de moins' : 'Disjoncté !', 'ko');
        fxBuzz([70, 50, 90]);
      }
      G.wait = 1.4;
      const dead = G.vies <= 0;
      if (cfg.stop || dead) {
        G.mode = 'hit';
        setTimeout(() => G === RUN && E('rov') && corr(g.q, d.t, dead), 700);
      }
    };
    const ov = h => {
      const o = E('rov');
      o.hidden = !h;
      o.innerHTML = h || '';
      o.scrollTop = 0;
      return o;
    };
    const corr = (it, given, dead) => {
      ov(
        `<div class="rn-card"><h3>${dead ? 'Disjoncté !' : 'On regarde l’erreur'}</h3><p class="rn-qq">${esc(it.t)}</p><p class="rn-given">Ta porte : <b>${esc(given)}</b></p><div class="fb ko">${explainHTML(it, false, '')}</div><button class="btn y" id="rgo">${dead ? `Tenter de repartir : ${need()} question${need() > 1 ? 's' : ''} sans faute` : 'J’ai compris, je repars'}</button>${dead ? '<button class="btn" id="rend">Arrêter ici</button>' : ''}</div>`
      );
      E('rgo').onclick = () => (dead ? recharge(true) : count());
      if (dead) E('rend').onclick = over;
    };
    // série de questions sans faute pour une vie ; last : le coureur n'a plus de vie
    const recharge = last => {
      G.mode = 'quiz';
      const N = need();
      let k = 0,
        tm = 0;
      const step = () => {
        const it = draw(),
          tot = Math.max(8, qTime(it) * 1.5);
        let left = tot,
          t0 = performance.now(),
          done = false;
        ov(
          `<div class="rn-card"><h3>Recharge ta vie</h3><div class="rn-n">${Array.from({ length: N }, (_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div><span class="rn-tm"><i id="rqm"></i></span><div id="rex"></div><div id="rfb"></div></div>`
        );
        const end = (ok, extra) => {
          if (done) return;
          done = true;
          clearInterval(tm);
          score(it, ok);
          fxSound(ok ? 'ok' : 'ko');
          if (ok) {
            k++;
            E('rov').querySelectorAll('.rn-n i')[k - 1].className = 'on';
            E('rfb').innerHTML =
              `<div class="fb ok"><b>Juste.</b> ${it.x ? esc(it.x) : ''}</div><button class="btn y" id="rnx">${k >= N ? 'Reprendre la course' : 'Question suivante'}</button>`;
            E('rnx').onclick = () => (k >= N ? win() : step());
          } else {
            note(it, extra || 'trop tard');
            E('rfb').innerHTML =
              `<div class="fb ko">${explainHTML(it, false, '')}</div><button class="btn y" id="rnx">${last ? 'Voir mon résultat' : 'Tant pis, je repars'}</button>`;
            E('rnx').onclick = last ? over : () => count();
          }
          E('rnx').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        };
        R[it.k](it, E('rex'), end);
        clearInterval(tm);
        tm = setInterval(() => {
          if (!E('rqm')) return clearInterval(tm);
          const n = performance.now();
          if (!document.hidden) left -= (n - t0) / 1000;
          t0 = n;
          E('rqm').style.width = Math.max(0, (left / tot) * 100) + '%';
          if (left <= 0) {
            E('rex')
              .querySelectorAll('button')
              .forEach(b => (b.disabled = true));
            end(false, 'trop tard');
          }
        }, 100);
      };
      const win = () => {
        G.vies++;
        G.back2++;
        hud();
        fxSound('win');
        count(cfg.acc ? 'Une vie regagnée… et ça accélère !' : 'Une vie regagnée !');
      };
      if (last) step();
      else {
        ov(
          `<div class="rn-card"><h3>Borne de recharge</h3><p>Réponds à <b>${N} question${N > 1 ? 's' : ''}</b> sans faute pour regagner une vie. Une erreur, et tu repars comme avant.</p><button class="btn y" id="rgo">C’est parti</button></div>`
        );
        E('rgo').onclick = step;
      }
    };
    const count = msg => {
      ov('');
      G.mode = 'count';
      G.cd = 3;
      G.wait = 0.6;
      G.stun = 0;
      if (msg) setTimeout(() => pop(msg, 'gold'), 100);
    };
    const pause = () => {
      if (!['run', 'count'].includes(G.mode)) return;
      G.was = G.mode;
      G.mode = 'pause';
      ov(
        `<div class="rn-card"><h3>Pause</h3><p>${dNum(Math.floor(G.m))} m · ${G.ok} bonne${G.ok > 1 ? 's' : ''} réponse${G.ok > 1 ? 's' : ''}</p><button class="btn y" id="rgo">Reprendre</button><button class="btn" id="rend">Arrêter la course</button></div>`
      );
      E('rgo').onclick = () => count();
      E('rend').onclick = over;
    };
    E('rp').onclick = pause;

    // ----- fin -----
    const over = () => {
      const m = Math.floor(G.m),
        rec0 = m > (sv.best || 0),
        recM = m > (sv.by[cfg.mode] || 0);
      sv.n = (sv.n || 0) + 1;
      if (rec0) sv.best = m;
      if (recM) sv.by[cfg.mode] = m;
      save();
      G.mode = 'over';
      stop();
      scrollTo(0, 0);
      app.innerHTML = `<div class="wrap rn" style="--c:#1d2b4f;--on:#fff"><section class="rn-end"><small>${RUN_MODES[cfg.mode].n}</small><h2>${dNum(m)} m</h2><p>${rec0 && m ? 'Nouveau record !' : recM && m ? 'Record dans cette difficulté !' : `Ton record : ${dNum(sv.best)} m`}</p>
 <div class="rn-st"><span><b>${G.ok}</b>bonne${G.ok > 1 ? 's' : ''} porte${G.ok > 1 ? 's' : ''}</span><span><b>${G.best}</b>meilleure série</span><span><b>${G.back2}</b>vie${G.back2 > 1 ? 's' : ''} regagnée${G.back2 > 1 ? 's' : ''}</span></div>
 <button class="btn y" id="ra">${ic('run')} Recourir</button><button class="btn" id="rb">Changer de difficulté</button></section>
 ${G.miss.length ? `<h2 class="sec">À retenir <small>${G.miss.length} erreur${G.miss.length > 1 ? 's' : ''}, avec la correction complète</small></h2>${G.miss.map(({ it, d }) => `<details class="rn-er"><summary>${esc(it.t)}</summary><p class="rn-given">Tu avais pris : <b>${esc(d)}</b></p><div class="fb ko">${explainHTML(it, false, '')}</div></details>`).join('')}` : G.nq > 3 ? '<p class="rn-perf">Aucune erreur. Chapeau.</p>' : ''}</div>`;
      $('#ra').onclick = () => go(() => runGame(cfg, back));
      $('#rb').onclick = () => go(back);
      if (RUN_T) {
        const t = RUN_T;
        RUN_T = null;
        setTimeout(() => titreUp(t), 900);
      }
      if (rec0 && m > 100) {
        fxConfetti($('.rn-end'), 60);
        fxSound('win');
      }
    };

    // ----- commandes -----
    const move = i => {
      if (!['run', 'count'].includes(G.mode)) return;
      i = Math.max(0, Math.min(G.n - 1, i));
      if (i !== G.lane) fxSound('tick');
      G.lane = i;
      G.chosen = true;
      mark();
    };
    const dash = () => {
      if (G.mode === 'run' && G.gate && G.gate.t > 0.35) {
        G.sprint = true;
        E('rq').classList.add('sprint');
      }
    };
    let dn = null;
    const root = E('rg');
    root.addEventListener('pointerdown', e => (dn = [e.clientX, e.clientY]));
    root.addEventListener('pointermove', e => {
      if (!dn || !E('rov').hidden) return;
      const dx = e.clientX - dn[0],
        dy = e.clientY - dn[1];
      if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy)) {
        move(G.lane + Math.sign(dx));
        dn = [e.clientX, e.clientY];
      } else if (dy < -56) {
        dash();
        dn = null;
      }
    });
    root.addEventListener('pointerup', () => (dn = null));
    root.addEventListener('pointercancel', () => (dn = null));
    const key = e => {
      if (e.key === 'ArrowLeft') move(G.lane - 1);
      else if (e.key === 'ArrowRight') move(G.lane + 1);
      else if (e.key === 'ArrowUp' || e.key === ' ') dash();
      else if ('123'.includes(e.key) && e.key) move(+e.key - 1);
      else if (e.key === 'Escape' || e.key === 'p') return pause();
      else return;
      if (E('rov').hidden) e.preventDefault();
    };
    addEventListener('keydown', key);
    const vis = () => document.hidden && pause();
    document.addEventListener('visibilitychange', vis);

    // ----- boucle -----
    let raf = 0,
      last = performance.now();
    const stop = () => {
      cancelAnimationFrame(raf);
      removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', vis);
      W.dispose();
      RUN = null;
    };
    const tick = dt => {
      const run = G.mode === 'run',
        mul = G.sprint && G.gate ? 3 : 1;
      let v = 0;
      if (G.mode === 'count') {
        v = speed() * 0.45;
        const c0 = Math.ceil(G.cd);
        G.cd -= dt * 1.5;
        const c1 = Math.ceil(G.cd);
        if (c1 !== c0 || !G.cdOn) {
          G.cdOn = true;
          pop(c1 > 0 ? String(c1) : 'Cours !', 'cnt');
          fxSound('tick');
        }
        if (G.cd <= 0) {
          G.mode = 'run';
          G.cdOn = false;
        }
      }
      if (run) v = speed() * mul * (G.stun > 0 ? 0.45 : 1);
      if (G.mode === 'hit') v = speed() * 0.16;
      if (run) {
        G.m += v * dt * 0.75;
        E('rm').textContent = dNum(Math.floor(G.m)) + ' m';
        if (G.gate) {
          G.gate.t += dt * mul;
          E('rt').style.width = Math.max(0, (1 - G.gate.t / G.gate.T) * 100) + '%';
          E('rq').classList.toggle('low', G.gate.t / G.gate.T > 0.68);
          if (G.gate.t >= G.gate.T) resolve();
        } else {
          G.wait -= dt;
          if (G.wait <= 0) {
            G.rush = null;
            next();
          }
        }
      }
      // portiques : position donnée par le temps restant
      if (G.gate) G.gate.o.position.z = -Math.min(132, speed() * (G.gate.T - G.gate.t));
      for (const g of [...G.old]) {
        g.o.position.z += v * dt;
        if (g.o.position.z > 9) {
          W.drop(g.o);
          G.old.splice(G.old.indexOf(g), 1);
        }
      }
      // la ruée : éclairs à ramasser, tourets à éviter
      if (G.rush && run) {
        const r = G.rush;
        if (G.n !== 3) {
          G.n = 3;
          G.lane = G.lane ? 2 : 0;
        }
        r.next -= dt;
        r.t -= dt;
        if (r.next <= 0 && r.t > 1.4) {
          r.next = 0.36;
          if (r.run == null || r.run <= 0) {
            r.ln = ri(0, 2);
            r.run = ri(3, 5);
            const o = (r.ln + ri(1, 2)) % 3,
              t = W.mkReel();
            t.position.set(lx(o, 3), 0.8, -52);
            W.scene.add(t);
            G.items.push({ o: t, l: o, bad: true });
          }
          r.run--;
          const b = W.mkBolt();
          b.position.set(lx(r.ln, 3), 1.1, -52);
          W.scene.add(b);
          G.items.push({ o: b, l: r.ln });
        }
      }
      for (const q of [...G.items]) {
        q.o.position.z += v * dt;
        if (q.bad) q.o.rotation.x += dt * 5;
        else q.o.rotation.y += dt * 4;
        const near = Math.abs(q.o.position.z) < 0.8 && Math.abs(q.o.position.x - G.x) < 1;
        if (near && !q.hit) {
          q.hit = true;
          if (q.bad) {
            addJus(-10);
            G.stun = 0.35;
            pop('−10', 'ko');
            fxSound('ko');
          } else {
            addJus(3);
            W.burst(q.o.position.x, 1.1, 0, '#ffe14a', 10, 4);
            fxSound('pop');
            q.o.visible = false;
          }
        }
        if (q.o.position.z > 9) {
          W.scene.remove(q.o);
          G.items.splice(G.items.indexOf(q), 1);
        }
      }
      const tx = lx(G.lane, G.n),
        px = G.x;
      G.x += (tx - G.x) * Math.min(1, dt * 11);
      const lean = Math.max(-1, Math.min(1, dt ? (G.x - px) / dt / 9 : 0));
      G.stun = Math.max(0, G.stun - dt);
      G.surge = Math.max(0, G.surge - dt);
      G.fl = Math.max(0, G.fl - dt * 3);
      W.flash(G.fl);
      const far = G.max <= 1 ? 0.5 : (G.vies - 1) / (G.max - 1);
      W.step(dt, v, {
        x: G.x,
        lean,
        stun: G.stun,
        gap: G.mode === 'hit' || G.surge > 0 ? 1.15 : 2.1 + far * 2.3 + (G.sprint ? 0.9 : 0)
      });
    };
    G.tick = tick;
    G.stop = stop;
    const loop = now => {
      if (!root.isConnected) return RUN === G && stop();
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (document.hidden || G.hold) return;
      if (G.mode === 'pause' || G.mode === 'quiz') return;
      tick(dt);
    };
    hud();
    G.cd = 3;
    raf = requestAnimationFrame(loop);
    root.focus && root.focus();
  }
}
IC.pause2 = '<path d="M8 5v14M16 5v14"/>';

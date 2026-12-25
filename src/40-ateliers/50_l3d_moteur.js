/**
 * Labo 3D — moteur commun
 *
 * Scène WebGL (three.js, chargé seulement à l'ouverture du labo depuis lib/), caméra tactile, étiquettes,
 * matériaux réalistes, courant animé, choix d'une pièce au doigt. La scène se libère toute seule
 * dès que l'écran change (son conteneur quitte la page).
 */

const L3_LIB = 'three-0.188.0-3.min.js';
const L3 = { p: null };
IC.lab3 =
  '<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M12.8 11l-2.6 3.6h2.4l-.8 3.2"/>';
IC.motor =
  '<rect x="4" y="7" width="13" height="11" rx="2"/><path d="M17 12.5h4M7 7V4h6v3M7 10.5v4M10.5 10.5v4M14 10.5v4M6 18v2M15 18v2"/>';
IC.wave = '<path d="M2 12c2.5-9 5-9 7.5 0s5 9 7.5 0c1-3.5 2-5.5 3-6.5"/><path d="M2 21h20"/>';
IC.door = '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="15" cy="12.5" r="1"/>';
IC.belt =
  '<rect x="2" y="15" width="20" height="6" rx="3"/><path d="M6 18h.01M12 18h.01M18 18h.01"/><rect x="8" y="6" width="8" height="8" rx="1"/>';
IC.check = '<path d="M9 3h6v3H9zM7 5H5v16h14V5h-2M8 13l3 3 5-6"/>';
IC.trophy =
  '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5H3v1a4 4 0 0 0 4 4M17 5h4v1a4 4 0 0 1-4 4M12 14v4M8 21h8M9.5 18h5"/>';

/** Progression du labo (valeurs par défaut pour les anciennes sauvegardes). */
const l3S = () => {
  const s = S.l3 || (S.l3 = {});
  for (const k of ['aut', 'choc', 'tri', 'msv', 'esc', 'ch']) if (!s[k]) s[k] = {};
  return s;
};
const l3f = (x, d = 1) => (+x).toLocaleString('fr-FR', { maximumFractionDigits: d });
/** Courant lisible : mA sous 1 A. */
const l3A = i => (Math.abs(i) < 1 ? `${l3f(i * 1000, i < 0.01 ? 1 : 0)} mA` : `${l3f(i, i < 100 ? 1 : 0)} A`);

/** Charge three.js une seule fois. */
function l3Load() {
  if (window.THREE) return Promise.resolve();
  if (L3.p) return L3.p;
  L3.p = new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = (VENTE ? '../' : '') + 'lib/' + L3_LIB;
    s.onload = () => ok();
    s.onerror = () => {
      L3.p = null;
      s.remove();
      ko(new Error('three'));
    };
    document.head.append(s);
  });
  return L3.p;
}

/** Écran type du labo : titre, scène 3D collée en haut, commandes dessous. build(host) est appelé quand la 3D est prête. */
function l3Screen(o, build) {
  carnetAtelier(o.mod || 'bases', o.sec || null);
  app.innerHTML = `<div class="wrap l3" style="--c:${o.c || '#1d2b4f'}"><button class="back" id="bk">${ic('back')} Retour</button>
 <h2 class="l3-t">${esc(o.t)}</h2>${o.sub ? `<p class="l3-sub">${o.sub}</p>` : ''}
 <div class="l3-stage" id="l3s"><div class="l3-load"><i></i>Préparation de l'atelier 3D…</div></div>
 <div id="l3p" class="l3-panel"></div></div>`;
  $('#bk').onclick = () => go(o.back);
  const host = $('#l3s');
  l3Load().then(
    () => {
      if (!host.isConnected) return;
      try {
        host.innerHTML = '';
        build(host, $('#l3p'));
      } catch (e) {
        console.error(e);
        host.innerHTML = `<div class="l3-load">La 3D n'a pas pu démarrer sur cet appareil (WebGL indisponible).</div>`;
      }
    },
    () => {
      if (host.isConnected)
        host.innerHTML = `<div class="l3-load">Le moteur 3D n'est pas encore enregistré sur ton appareil. Connecte-toi à Internet une fois, puis reviens : il marchera ensuite hors ligne.</div>`;
    }
  );
}

/** Crée la scène 3D dans host. */
function l3Stage(host, o = {}) {
  const T = THREE,
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ren = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  ren.toneMapping = T.ACESFilmicToneMapping;
  ren.toneMappingExposure = o.expo || 1.05;
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = T.PCFShadowMap;
  host.append(ren.domElement);
  const lab = document.createElement('div');
  lab.className = 'l3-labs';
  host.append(lab);
  const scene = new T.Scene();
  scene.background = new T.Color(o.bg || '#141c2e');
  const pm = new T.PMREMGenerator(ren),
    env = pm.fromScene(new T.RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = o.env == null ? 0.55 : o.env;
  pm.dispose();
  const cam = new T.PerspectiveCamera(o.fov || 38, 1, 0.05, 200);
  cam.position.set(...(o.cam || [6, 5, 9]));
  const sun = new T.DirectionalLight('#fff4de', o.sun == null ? 2.2 : o.sun);
  sun.position.set(...(o.sunAt || [5, 9, 7]));
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sh = o.shadow || 8;
  Object.assign(sun.shadow.camera, { left: -sh, right: sh, top: sh, bottom: -sh, near: 0.5, far: 40 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  const rim = new T.DirectionalLight('#8fb4ff', o.sun == null ? 0.9 : 0);
  rim.position.set(-6, 4, -7);
  scene.add(sun, sun.target, rim);
  const ctl = new T.OrbitControls(cam, ren.domElement);
  ctl.target.set(...(o.tgt || [0, 0, 0]));
  ctl.enableDamping = true;
  ctl.dampingFactor = 0.09;
  ctl.minDistance = o.min || 3;
  ctl.maxDistance = o.max || 22;
  ctl.maxPolarAngle = o.polar || Math.PI * 0.54;
  ctl.enablePan = false;
  if (o.az) [ctl.minAzimuthAngle, ctl.maxAzimuthAngle] = o.az;
  ctl.update();

  const st = { T, scene, cam, ctl, ren, sun, host, calm, t: 0 };
  const ticks = [],
    labels = [];
  let fit = 1;
  const size = () => {
    const w = host.clientWidth || 300,
      h = host.clientHeight || 300;
    ren.setSize(w, h, false);
    cam.aspect = w / h;
    // écran étroit : on recule l'angle pour garder toute la largeur utile
    fit = Math.max(1, (o.wide || 1.25) / cam.aspect);
    cam.fov = Math.min(75, 2 * Math.atan(Math.tan(((o.fov || 38) * Math.PI) / 360) * fit) * (180 / Math.PI));
    cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  size();

  st.tick = f => (ticks.push(f), f);
  st.fly = (pos, tgt, ms = 900) => {
    const p0 = cam.position.clone(),
      t0 = ctl.target.clone(),
      p1 = new T.Vector3(...pos),
      t1 = new T.Vector3(...tgt);
    if (calm || !ms) {
      cam.position.copy(p1);
      ctl.target.copy(t1);
      st.flying = null;
      return;
    }
    st.flying = { p0, t0, p1, t1, k: 0, ms };
  };
  ctl.addEventListener('start', () => (st.flying = null));

  // étiquettes HTML accrochées à un point 3D
  st.label = (obj, html, dy = 0, cls = '') => {
    const e = document.createElement('div');
    e.className = 'l3-lab ' + cls;
    e.innerHTML = html;
    lab.append(e);
    const L = { obj, e, dy, on: true, v: new T.Vector3() };
    labels.push(L);
    L.set = h => {
      if (L.h !== h) e.innerHTML = L.h = h;
    };
    L.show = v => {
      L.on = v;
      e.style.display = v ? '' : 'none';
    };
    L.cls = c => (e.className = 'l3-lab ' + c);
    return L;
  };
  // toucher une pièce (un vrai toucher, pas une rotation)
  const ray = new T.Raycaster(),
    m2 = new T.Vector2();
  let dn = null;
  st.hit = (x, y, roots) => {
    const r = ren.domElement.getBoundingClientRect();
    m2.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(m2, cam);
    for (const h of ray.intersectObjects(roots, true)) {
      let n = h.object,
        vis = true;
      for (let q = n; q; q = q.parent) if (!q.visible) vis = false;
      if (!vis || n.userData.ghost) continue;
      while (n && !n.userData.id) n = n.parent;
      if (n) return { id: n.userData.id, obj: n, point: h.point };
    }
    return null;
  };
  st.pick = (roots, f) => {
    st.pickRoots = roots;
    st.pickF = f;
  };
  ren.domElement.addEventListener('pointerdown', e => (dn = [e.clientX, e.clientY, performance.now()]));
  ren.domElement.addEventListener('pointerup', e => {
    if (!dn || !st.pickF) return;
    const d = Math.hypot(e.clientX - dn[0], e.clientY - dn[1]);
    if (d > 9 || performance.now() - dn[2] > 700) return;
    const h = st.hit(e.clientX, e.clientY, st.pickRoots);
    if (h) st.pickF(h.id, h);
  });

  const frame = dt => {
    st.t += dt;
    if (st.flying) {
      const f = st.flying;
      f.k = Math.min(1, f.k + (dt * 1000) / f.ms);
      const e = f.k < 0.5 ? 4 * f.k ** 3 : 1 - (-2 * f.k + 2) ** 3 / 2;
      cam.position.lerpVectors(f.p0, f.p1, e);
      ctl.target.lerpVectors(f.t0, f.t1, e);
      if (f.k >= 1) st.flying = null;
    }
    ctl.update();
    for (const f of ticks) f(dt, st.t);
    ren.render(scene, cam);
    const w = host.clientWidth,
      h = host.clientHeight;
    for (const L of labels) {
      if (!L.on) continue;
      L.obj.getWorldPosition(L.v);
      L.v.y += L.dy;
      L.v.project(cam);
      const off = L.v.z > 1 || Math.abs(L.v.x) > 1.05 || Math.abs(L.v.y) > 1.05;
      L.e.style.visibility = off ? 'hidden' : '';
      if (!off) {
        // l'étiquette reste entière dans le cadre
        const hw = L.e.offsetWidth / 2 + 4,
          x = Math.max(hw, Math.min(w - hw, (L.v.x * 0.5 + 0.5) * w));
        L.e.style.transform = `translate(-50%,-50%) translate(${x}px,${(-L.v.y * 0.5 + 0.5) * h}px)`;
      }
    }
  };
  st.frame = frame;
  let last = performance.now(),
    raf = 0;
  st.dispose = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    ctl.dispose();
    scene.traverse(n => {
      if (n.geometry) n.geometry.dispose();
      for (const m of [].concat(n.material || [])) {
        if (m.map) m.map.dispose();
        m.dispose();
      }
    });
    env.dispose();
    ren.dispose();
    ren.forceContextLoss();
  };
  const loop = now => {
    if (!host.isConnected) return st.dispose();
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (document.hidden || L3.pause) return;
    const r = host.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    frame(dt);
  };
  raf = requestAnimationFrame(loop);
  L3.st = st;
  return st;
}

// ---------- fabrique : matériaux et formes ----------
const l3Mat = (c, o = {}) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0, ...o });
const L3M = {
  cu: () => l3Mat('#d17a3f', { metalness: 0.9, roughness: 0.32 }),
  acier: () => l3Mat('#b9c0c9', { metalness: 0.9, roughness: 0.35 }),
  fer: () => l3Mat('#6b7683', { metalness: 0.75, roughness: 0.5 }),
  laiton: () => l3Mat('#d8b45a', { metalness: 0.9, roughness: 0.3 }),
  argent: () => l3Mat('#e8edf2', { metalness: 1, roughness: 0.2 }),
  blanc: () => l3Mat('#eceae3', { roughness: 0.45 }),
  gris: () => l3Mat('#8d96a3', { roughness: 0.6 }),
  noir: () => l3Mat('#23272f', { roughness: 0.5 }),
  verre: (c = '#cfe4ff', op = 0.14) =>
    l3Mat(c, { transparent: true, opacity: op, roughness: 0.15, depthWrite: false, side: THREE.DoubleSide })
};
// couleurs normalisées des conducteurs : phases (brun, noir, gris), neutre bleu clair, terre vert-jaune
const L3C = { L1: '#8a4b2a', L2: '#1c1f25', L3: '#8f959d', N: '#3fa0e8', PE: '#58b947' };

function l3Mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = !mat.transparent;
  m.receiveShadow = !mat.transparent;
  if (mat.transparent) m.userData.ghost = true;
  return m;
}
const l3Box = (w, h, d, mat, x, y, z, r = 0.04) =>
  l3Mesh(
    r
      ? new THREE.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1))
      : new THREE.BoxGeometry(w, h, d),
    mat,
    x,
    y,
    z
  );
const l3Cyl = (r, h, mat, x, y, z, ax = 'y', r2 = r, seg = 32) => {
  const m = l3Mesh(new THREE.CylinderGeometry(r2, r, h, seg), mat, x, y, z);
  if (ax === 'x') m.rotation.z = Math.PI / 2;
  if (ax === 'z') m.rotation.x = Math.PI / 2;
  return m;
};
const l3Curve = pts =>
  new THREE.CatmullRomCurve3(
    pts.map(p => new THREE.Vector3(...p)),
    false,
    'catmullrom',
    0.12
  );
const l3Tube = (pts, r, mat, seg = 80) =>
  l3Mesh(new THREE.TubeGeometry(l3Curve(pts), seg, r, 10, false), mat);
/** Enroulement de fil : n spires le long de l'axe y. */
function l3Coil(r, h, n, wr, mat, rx = r) {
  const pts = [],
    N = n * 18;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * n * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, -h / 2 + (i / N) * h, Math.sin(a) * r));
  }
  return l3Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, wr, 6, false), mat);
}
const l3Grp = (id, ...k) => {
  const g = new THREE.Group();
  if (id) g.userData.id = id;
  k.forEach(m => m && g.add(m));
  return g;
};
/** Texture dessinée (étiquettes, écrans, plans). draw(ctx, w, h) ; renvoie {mesh, redraw}. */
function l3Plate(w, h, draw, o = {}) {
  const c = document.createElement('canvas'),
    k = o.res || 256;
  c.width = Math.round(w * k);
  c.height = Math.round(h * k);
  const x = c.getContext('2d'),
    tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 4;
  const mat = o.lit
    ? l3Mat('#ffffff', { map: tx, roughness: 0.6 })
    : new THREE.MeshBasicMaterial({ map: tx, toneMapped: false });
  if (o.alpha) mat.transparent = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const redraw = (...a) => {
    x.clearRect(0, 0, c.width, c.height);
    draw(x, c.width, c.height, ...a);
    tx.needsUpdate = true;
  };
  redraw();
  return { mesh: m, redraw };
}
const l3Txt = (x, s, px, py, size, col = '#1d2b4f', al = 'center', w = 800) => {
  x.font = `${w} ${size}px Nunito, system-ui, sans-serif`;
  x.fillStyle = col;
  x.textAlign = al;
  x.textBaseline = 'middle';
  x.fillText(s, px, py);
};
/** Charges animées le long d'un chemin. set(v) : vitesse (0 = caché). */
function l3Flow(st, pts, col = '#ffd53d', o = {}) {
  const T = THREE,
    cv = Array.isArray(pts) ? l3Curve(pts) : pts,
    len = cv.getLength(),
    n = o.n || Math.max(4, Math.round(len / (o.gap || 0.34)));
  const m = new T.InstancedMesh(
    new T.SphereGeometry(o.r || 0.05, 10, 8),
    new T.MeshBasicMaterial({
      color: col,
      toneMapped: false,
      depthTest: o.top ? false : true,
      transparent: !!o.top
    }),
    n
  );
  if (o.top) m.renderOrder = 5;
  m.frustumCulled = false;
  m.userData.ghost = true;
  const F = { m, v: 0, k: 0, frac: 1, set: (v, c) => ((F.v = v), c && m.material.color.set(c), F) },
    d = new T.Object3D();
  st.tick(dt => {
    m.visible = Math.abs(F.v) > 1e-4;
    if (!m.visible) return;
    F.k = (F.k + (F.v * dt) / len + 10) % 1;
    for (let i = 0; i < n; i++) {
      cv.getPointAt((i / n + F.k) % 1, d.position);
      d.scale.setScalar(i / n < F.frac ? 1 : 0.0001);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });
  (o.parent || st.scene).add(m);
  return F;
}
/** Éclair d'arc électrique entre deux points (clignote quand on > 0). */
function l3Arc(st, parent, col = '#bfe3ff') {
  const T = THREE,
    N = 9,
    ls = [];
  const grp = new T.Group();
  for (let k = 0; k < 3; k++) {
    const gg = new T.BufferGeometry();
    gg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(N * 3), 3));
    const l = new T.Line(gg, new T.LineBasicMaterial({ color: k ? col : '#ffffff', toneMapped: false }));
    l.frustumCulled = false;
    ls.push(l);
    grp.add(l);
  }
  const li = new T.PointLight(col, 0, 6);
  grp.add(li);
  parent.add(grp);
  const A = { on: 0, a: new T.Vector3(), b: new T.Vector3(), bow: 0 };
  st.tick(() => {
    grp.visible = A.on > 0;
    li.intensity = A.on > 0 ? 6 + Math.random() * 10 : 0;
    if (!grp.visible) return;
    li.position.lerpVectors(A.a, A.b, 0.5);
    for (const l of ls) {
      const p = l.geometry.attributes.position;
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1),
          s = Math.sin(u * Math.PI) * 0.09;
        p.setXYZ(
          i,
          A.a.x + (A.b.x - A.a.x) * u + (Math.random() - 0.5) * s + Math.sin(u * Math.PI) * A.bow,
          A.a.y + (A.b.y - A.a.y) * u + (Math.random() - 0.5) * s,
          A.a.z + (A.b.z - A.a.z) * u + (Math.random() - 0.5) * s
        );
      }
      p.needsUpdate = true;
    }
  });
  return A;
}
/** Flèche pleine orientable (vecteur). */
function l3Arrow(col, r = 0.05) {
  const mat = new THREE.MeshBasicMaterial({
      color: col,
      toneMapped: false,
      depthTest: false,
      transparent: true
    }),
    g = new THREE.Group(),
    s = l3Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat),
    c = l3Mesh(new THREE.ConeGeometry(r * 2.6, r * 6, 16), mat);
  s.castShadow = c.castShadow = false;
  s.renderOrder = c.renderOrder = 6;
  g.add(s, c);
  const up = new THREE.Vector3(0, 1, 0),
    v = new THREE.Vector3();
  g.to = (x, y, z) => {
    v.set(x, y, z);
    const L = v.length();
    g.visible = L > 0.03;
    if (!g.visible) return;
    const sl = Math.max(0.001, L - r * 6);
    s.scale.y = sl;
    s.position.y = sl / 2;
    c.position.y = L - r * 3;
    g.quaternion.setFromUnitVectors(up, v.normalize());
  };
  return g;
}
/** Sol d'atelier. */
function l3Floor(st, y = 0, size = 40, col = '#1b2540') {
  const f = l3Mesh(new THREE.PlaneGeometry(size, size), l3Mat(col, { roughness: 0.9 }), 0, y, 0);
  f.rotation.x = -Math.PI / 2;
  f.castShadow = false;
  const g = new THREE.GridHelper(size, size, '#33456e', '#26345a');
  g.position.y = y + 0.004;
  st.scene.add(f, g);
  st.scene.fog = new THREE.Fog(st.scene.background, size * 0.45, size * 0.95);
  return f;
}

// ---------- petits éléments d'interface ----------
const l3Sl = (id, lab, min, max, step, v) =>
  `<label class="l3-sl"><span>${lab} <b id="${id}v"></b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const l3Seg = (id, opts, v) =>
  `<div class="l3-seg" id="${id}" role="group">${opts.map(([k, n]) => `<button data-v="${k}" class="${String(k) === String(v) ? 'on' : ''}" aria-pressed="${String(k) === String(v)}">${n}</button>`).join('')}</div>`;
function l3SegOn(id, f) {
  $$('#' + id + ' button').forEach(
    b =>
      (b.onclick = () => {
        $$('#' + id + ' button').forEach(x => {
          x.classList.toggle('on', x === b);
          x.setAttribute('aria-pressed', x === b);
        });
        f(b.dataset.v);
      })
  );
}
/** Nouvelle étape : ramène le haut des commandes sous la scène si on l'a dépassé. */
function l3Top() {
  const p = $('#l3p');
  if (p && p.getBoundingClientRect().top < parseFloat(getComputedStyle(p).scrollMarginTop) - 4)
    p.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
/** Question à choix (la première réponse est la bonne) ; done(juste) après « Continuer ». */
function l3Ask(host, Q, done, o = {}) {
  const good = Q.a[0],
    as = o.keep ? Q.a : shuf(Q.a);
  host.innerHTML = `<div class="l3-q"><p>${Q.t}</p><div class="l3-as">${as.map((a, i) => `<button data-i="${i}">${a}</button>`).join('')}</div><div class="l3-fb"></div></div>`;
  if (!o.stay) l3Top();
  $$('.l3-as button', host).forEach(
    b =>
      (b.onclick = () => {
        const ok = as[+b.dataset.i] === good;
        $$('.l3-as button', host).forEach(x => {
          x.disabled = true;
          if (as[+x.dataset.i] === good) x.classList.add('ok');
        });
        if (!ok) b.classList.add('ko');
        if (o.on) o.on(ok);
        $('.l3-fb', host).innerHTML =
          `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Exact.' : 'Pas tout à fait.'}</b> ${Q.x}</div><button class="btn y" id="l3n">Continuer</button>`;
        $('#l3n').onclick = () => done(ok);
        $('#l3n').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      })
  );
}
/** Fin d'une épreuve : étoiles, record, actions. */
function l3End(host, o) {
  paNote([0.25, 0.5, 0.75, 1][o.stars]);
  host.innerHTML = `<div class="l3-end"><div class="l3-stars">${starsH(o.stars)}</div><h3>${esc(o.t)}</h3><p>${o.m}</p><div class="l3-row"><button class="btn y" id="l3again">${o.again || 'Recommencer'}</button><button class="btn" id="l3quit">${paOn() ? 'Quitter le labo' : 'Retour au labo'}</button></div></div>`;
  $('#l3again').onclick = o.on;
  $('#l3quit').onclick = () => go(o.back);
  l3Top();
}

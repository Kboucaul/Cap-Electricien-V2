/**
 * Cours animés : le moteur
 *
 * anim({ id, m, t, s, p, et, d }) déclare une animation : m module, t titre, s phrase d'accroche, p réglages de départ,
 * et : étapes [{ x: texte dit et affiché, p: réglages à atteindre, r: réglette }], d(K, p) : dessin d'une image.
 * Entre deux étapes, les réglages (nombres) glissent en douceur. K : boîte à dessin (scène de 360 × 280).
 * Voix : fichiers audio/<empreinte du texte>.mp3 fabriqués par outils/voix.py (AUDIO_DISPO, rempli par build.py).
 */
const ANIMS = [];
IC.lire = '<path d="M7 4.5v15a.8.8 0 0 0 1.2.7l12-7.5a.8.8 0 0 0 0-1.4l-12-7.5A.8.8 0 0 0 7 4.5z"/>';
const anim = o => ANIMS.push(o);
const AN_NEUF = 58; // à partir de ce rang, « nouveau » tant que l'animation n'a pas été vue
const aC = {
  L: '#e8935a', // phase
  N: '#4fb0ff', // neutre
  T: '#6fdc5c', // terre
  R: '#c79bff', // retour, commande
  or: '#ffd23d',
  ko: '#ff6b5a',
  ok: '#6fe39a',
  gris: '#8a9ac2',
  fil: '#c9d4ee',
  fond: '#101a3a',
  carte: '#1c2a56'
};
const aClamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const aV = (e, ...n) => Math.max(...n.map(q => aClamp(1 - Math.abs(e - q) * 1.7))); // visible aux étapes n
const aG = (e, n) => aClamp((e - n + 0.75) * 1.6); // apparaît à l'étape n et reste

/** Boîte à dessin sur un contexte 2D. K.t : temps, K.dt : durée de l'image. */
function aKit(x) {
  const K = { x, t: 0, dt: 0, n: 0, ph: [] };
  K.al = (a, f) => {
    if (a <= 0.01) return;
    x.save();
    x.globalAlpha *= Math.min(1, a);
    f();
    x.restore();
  };
  K.line = (P, c = aC.fil, w = 5, o = {}) => {
    x.save();
    x.strokeStyle = c;
    x.lineWidth = w;
    x.lineCap = o.cap || 'round';
    x.lineJoin = 'round';
    if (o.d) x.setLineDash(o.d);
    x.beginPath();
    P.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
    if (o.z) x.closePath();
    x.stroke();
    x.restore();
  };
  /** Conducteur isolé : couleur bordée d'une ombre, bande jaune pour la terre. */
  K.fil = (P, c = aC.L, w = 6) => {
    K.line(P, '#00000055', w + 3);
    K.line(P, c, w);
    if (c === aC.T) K.line(P, '#ffe14a', w * 0.42, { d: [9, 8], cap: 'butt' });
    else K.line(P, '#ffffff38', w * 0.28);
  };
  /** Charges qui avancent le long d'un tracé (v : vitesse, ac : va-et-vient). */
  K.flow = (P, v = 1, o = {}) => {
    const i = K.n++,
      gap = o.gap || 24;
    K.ph[i] = (K.ph[i] || 0) + v * K.dt * 46;
    if (Math.abs(v) < 0.02 && !o.fix) return;
    const S1 = [];
    let L = 0;
    for (let k = 1; k < P.length; k++) {
      const d = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]);
      S1.push([L, d, P[k - 1], P[k]]);
      L += d;
    }
    const off = o.ac ? Math.sin(K.t * 4) * 11 * Math.min(1, Math.abs(v)) : K.ph[i];
    x.save();
    x.fillStyle = o.c || '#fff27a';
    x.shadowColor = o.c || '#ffd23d';
    x.shadowBlur = 7;
    x.globalAlpha *= Math.min(1, Math.abs(v) * 3);
    for (let s = ((off % gap) + gap) % gap; s < L; s += gap) {
      const g = S1.find(q => s <= q[0] + q[1]) || S1[S1.length - 1],
        u = g[1] ? (s - g[0]) / g[1] : 0;
      x.beginPath();
      x.arc(g[2][0] + (g[3][0] - g[2][0]) * u, g[2][1] + (g[3][1] - g[2][1]) * u, o.r || 3.4, 0, 7);
      x.fill();
    }
    x.restore();
  };
  K.txt = (s, px, py, o = {}) => {
    x.save();
    let fs = o.s || 14;
    x.textAlign = o.a || 'center';
    x.textBaseline = 'middle';
    x.fillStyle = o.c || '#ffffff';
    do x.font = `${o.w || 800} ${fs}px Nunito, system-ui, sans-serif`;
    while (o.max && x.measureText(s).width > o.max && (fs -= 0.5) > 7);
    if (o.b) {
      x.strokeStyle = o.b;
      x.lineWidth = 4;
      x.lineJoin = 'round';
      x.strokeText(s, px, py);
    }
    x.fillText(s, px, py);
    x.restore();
  };
  K.box = (px, py, w, h, o = {}) => {
    x.save();
    x.beginPath();
    x.roundRect(px, py, w, h, o.r == null ? 9 : o.r);
    if (o.f !== 0) {
      x.fillStyle = o.f || aC.carte;
      x.fill();
    }
    if (o.c) {
      x.strokeStyle = o.c;
      x.lineWidth = o.lw || 2.5;
      x.stroke();
    }
    x.restore();
  };
  K.rond = (px, py, r, o = {}) => {
    x.save();
    x.beginPath();
    x.arc(px, py, Math.max(0, r), 0, 7);
    if (o.f !== 0) {
      x.fillStyle = o.f || aC.carte;
      x.fill();
    }
    if (o.c) {
      x.strokeStyle = o.c;
      x.lineWidth = o.lw || 2.5;
      x.stroke();
    }
    x.restore();
  };
  K.lueur = (px, py, r, c = '#ffd23d', a = 1) => {
    if (a <= 0.01) return;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, c);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.save();
    x.globalAlpha *= Math.min(1, a);
    x.globalCompositeOperation = 'lighter';
    x.fillStyle = g;
    x.fillRect(px - r, py - r, r * 2, r * 2);
    x.restore();
  };
  /** Étiquette arrondie. */
  K.bul = (s, px, py, o = {}) => {
    const fs = o.s || 13;
    x.save();
    x.font = `800 ${fs}px Nunito, system-ui, sans-serif`;
    const w = x.measureText(s).width + 18,
      h = fs + 12;
    x.restore();
    K.box(px - w / 2, py - h / 2, w, h, { f: o.f || aC.or, r: h / 2 });
    K.txt(s, px, py + 0.5, { s: fs, c: o.c || '#14204a' });
  };
  K.lampe = (px, py, k = 0, r = 17) => {
    K.lueur(px, py - 2, r * 3.6, '#ffcf4a', k * 0.75);
    K.box(px - r * 0.42, py + r * 0.72, r * 0.84, r * 0.75, { f: '#9aa6bf', r: 3 });
    x.save();
    x.fillStyle = `rgb(${90 + 165 * k},${104 + 132 * k},${150 - 20 * k})`;
    x.beginPath();
    x.arc(px, py, r, 0, 7);
    x.fill();
    x.strokeStyle = '#e8eefc';
    x.lineWidth = 2;
    x.stroke();
    x.strokeStyle = k > 0.05 ? '#fff' : '#c5cfe6';
    x.beginPath();
    x.moveTo(px - r * 0.34, py + r * 0.7);
    x.lineTo(px - r * 0.3, py);
    x.lineTo(px - r * 0.1, py - r * 0.28);
    x.lineTo(px + r * 0.1, py);
    x.lineTo(px + r * 0.3, py - r * 0.28);
    x.lineTo(px + r * 0.34, py + r * 0.7);
    x.stroke();
    x.restore();
  };
  K.pile = (px, py, u = '12 V', o = {}) => {
    const w = o.w || 62,
      h = 32;
    K.box(px - w / 2, py - h / 2, w * 0.68, h, { f: '#2a3050', r: 6 });
    K.box(px + w * 0.12, py - h / 2, w * 0.38, h, { f: '#e8792a', r: 6 });
    K.box(px + w / 2, py - 6, 6, 12, { f: '#c9d4ee', r: 2 });
    K.txt(u, px - w * 0.18, py, { s: 14 });
    K.txt('+', px + w * 0.31, py, { s: 18 });
  };
  /** Source alternative. */
  K.gen = (px, py, s = '230 V', r = 22) => {
    K.rond(px, py, r, { f: '#ffd23d' });
    x.save();
    x.strokeStyle = '#14204a';
    x.lineWidth = 3;
    x.beginPath();
    for (let i = 0; i <= 20; i++)
      x.lineTo(px - r * 0.5 + (r * i) / 20, py - Math.sin((i / 20) * 6.28 - K.t * 3) * r * 0.26);
    x.stroke();
    x.restore();
    if (s) K.txt(s, px, py + r + 12, { s: 13 });
  };
  /** Interrupteur horizontal ; o : 0 fermé, 1 ouvert. */
  K.inter = (px, py, o = 0, c = aC.L, q = {}) => {
    const l = q.l || 34,
      a = -o * 0.6;
    x.save();
    x.translate(px, py);
    if (q.v) x.rotate(Math.PI / 2);
    x.strokeStyle = '#fff';
    x.lineWidth = 5;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(-l / 2, 0);
    x.lineTo(-l / 2 + Math.cos(a) * l, Math.sin(a) * l);
    x.stroke();
    x.restore();
    const P = q.v
      ? [
          [px, py - l / 2],
          [px, py + l / 2]
        ]
      : [
          [px - l / 2, py],
          [px + l / 2, py]
        ];
    P.forEach(z => K.rond(z[0], z[1], 5, { f: c, c: '#fff', lw: 2 }));
  };
  K.res = (px, py, s = '', o = {}) => {
    const w = o.w || 56,
      h = o.h || 24;
    if (o.k) K.lueur(px, py, w * 0.95, '#ff5a2a', o.k);
    K.box(px - w / 2, py - h / 2, w, h, {
      f: o.k ? `rgb(${120 + 135 * o.k},${84 - 20 * o.k},60)` : o.f || '#6b4a3a',
      c: '#e8c39a',
      r: 5
    });
    if (s) K.txt(s, px, py, { s: o.s || 13, max: w - 6 });
  };
  K.mot = (px, py, a = 0, r = 25, s = 'M') => {
    K.rond(px, py, r, { f: '#4a5f9c', c: '#c9d4ee', lw: 3 });
    x.save();
    x.translate(px, py);
    x.rotate(a);
    x.fillStyle = '#ffffff30';
    for (let i = 0; i < 4; i++) {
      x.rotate(Math.PI / 2);
      x.beginPath();
      x.ellipse(r * 0.48, 0, r * 0.36, r * 0.17, 0, 0, 7);
      x.fill();
    }
    x.restore();
    if (s) K.txt(s, px, py, { s: r * 0.8 });
  };
  K.terre = (px, py, c = aC.T) => {
    K.line(
      [
        [px, py - 10],
        [px, py]
      ],
      c,
      4
    );
    [13, 8.5, 4].forEach((w, i) =>
      K.line(
        [
          [px - w, py + i * 6],
          [px + w, py + i * 6]
        ],
        c,
        3.4
      )
    );
  };
  /** Module de tableau : on = manette levée. */
  K.mod = (px, py, on = 1, s = '', o = {}) => {
    const w = o.w || 30,
      h = o.h || 54;
    K.box(px - w / 2, py - h / 2, w, h, { f: '#eef2fb', c: o.c || '#aab7d6', r: 5 });
    K.box(px - w * 0.27, py - 13, w * 0.54, 26, { f: '#c3cde4', r: 4 });
    K.box(px - w * 0.2, py - 11 + (1 - on) * 11, w * 0.4, 12, { f: on > 0.5 ? '#2456c5' : '#e0382f', r: 3 });
    if (s) K.txt(s, px, py - h / 2 + 8, { s: o.s || 9.5, c: '#14204a', max: w - 3 });
    if (o.b) K.txt(o.b, px, py + h / 2 - 7.5, { s: 8.5, c: '#14204a', max: w - 3 });
  };
  K.prise = (px, py, r = 18) => {
    K.box(px - r, py - r, r * 2, r * 2, { f: '#f4f6fc', c: '#b7c3df', r: 6 });
    K.rond(px, py, r * 0.72, { f: '#dbe2f2' });
    [-1, 1].forEach(q => K.rond(px + q * r * 0.3, py + 2, r * 0.13, { f: '#39435f' }));
    K.rond(px, py - r * 0.36, r * 0.12, { f: '#9aa6bf' });
  };
  /** Petit électricien. o : c couleur du gilet, bras -1..1, peur 0..1, ko 0..1 (couché) */
  K.perso = (px, py, o = {}) => {
    const s = o.s || 1;
    x.save();
    x.translate(px, py);
    if (o.ko) x.rotate((-Math.PI / 2) * o.ko);
    if (o.peur) x.translate(Math.sin(K.t * 60) * 2.4 * o.peur, 0);
    x.scale(s, s);
    const q = (P, c, w) => K.line(P, c, w);
    q(
      [
        [-5, -26],
        [-6, 0]
      ],
      '#33406e',
      8
    );
    q(
      [
        [5, -26],
        [6, 0]
      ],
      '#33406e',
      8
    );
    q(
      [
        [-9, 1],
        [-4, 1]
      ],
      '#171b28',
      6
    );
    q(
      [
        [4, 1],
        [9, 1]
      ],
      '#171b28',
      6
    );
    K.box(-11, -54, 22, 30, { f: o.c || '#ff6a1a', r: 8 });
    K.box(-11, -44, 22, 4, { f: '#f4f7ff', r: 0 });
    const b = o.bras || 0;
    q(
      [
        [-10, -49],
        [-18, -38],
        [-17, -28]
      ],
      '#c98d62',
      6
    );
    if (o.va)
      q(
        [
          [10, -49],
          [(o.va[0] - px) / s, (o.va[1] - py) / s]
        ],
        '#c98d62',
        6
      );
    else
      q(
        [
          [10, -49],
          [19, -40 - b * 16],
          [20 + Math.abs(b) * 5, -30 - b * 34]
        ],
        '#c98d62',
        6
      );
    K.rond(0, -65, 10.5, { f: '#e0aa80' });
    x.fillStyle = '#ffcf1a';
    x.beginPath();
    x.arc(0, -67, 12, Math.PI, 0);
    x.fill();
    x.fillRect(-14, -68, 28, 3.4);
    [-3.6, 3.6].forEach(e => K.rond(e, -63, o.peur > 0.3 ? 2.6 : 1.5, { f: '#14204a' }));
    if (o.peur > 0.3) K.rond(0, -58, 2.8, { f: '#7a2f22' });
    else
      q(
        [
          [-3, -58.5],
          [0, -57],
          [3, -58.5]
        ],
        '#7a2f22',
        1.6
      );
    x.restore();
  };
  K.fl = (x1, y1, x2, y2, c = '#fff', w = 4) => {
    const a = Math.atan2(y2 - y1, x2 - x1),
      h = w * 2.6;
    if (Math.hypot(x2 - x1, y2 - y1) < 4) return;
    K.line(
      [
        [x1, y1],
        [x2 - Math.cos(a) * h * 0.8, y2 - Math.sin(a) * h * 0.8]
      ],
      c,
      w
    );
    x.save();
    x.fillStyle = c;
    x.translate(x2, y2);
    x.rotate(a);
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(-h * 1.35, -h * 0.8);
    x.lineTo(-h * 1.35, h * 0.8);
    x.fill();
    x.restore();
  };
  K.jauge = (px, py, w, v, c = aC.or, s = '') => {
    K.box(px, py - 7, w, 14, { f: '#0a1230', r: 7 });
    if (v > 0.01) K.box(px, py - 7, Math.max(14, w * aClamp(v)), 14, { f: c, r: 7 });
    if (s) K.txt(s, px + w / 2, py, { s: 10.5, b: '#0a1230' });
  };
  /** Courbe f(u) pour u de 0 à 1. */
  K.courbe = (px, py, w, h, f, c = aC.or, lw = 3.5, u1 = 1) => {
    x.save();
    x.strokeStyle = c;
    x.lineWidth = lw;
    x.lineJoin = 'round';
    x.lineCap = 'round';
    x.beginPath();
    for (let i = 0; i <= 90 * u1; i++) x.lineTo(px + (w * i) / 90, py - h * f(i / 90));
    x.stroke();
    x.restore();
  };
  K.arc = (x1, y1, x2, y2, c = '#bfe6ff', w = 3) => {
    x.save();
    x.strokeStyle = c;
    x.lineWidth = w;
    x.shadowColor = c;
    x.shadowBlur = 10;
    x.beginPath();
    x.moveTo(x1, y1);
    for (let i = 1; i < 7; i++) {
      const u = i / 7;
      x.lineTo(
        x1 + (x2 - x1) * u + (Math.random() - 0.5) * 13,
        y1 + (y2 - y1) * u + (Math.random() - 0.5) * 13
      );
    }
    x.lineTo(x2, y2);
    x.stroke();
    x.restore();
  };
  K.flamme = (px, py, s = 1) => {
    if (s <= 0.03) return;
    K.lueur(px, py - 12 * s, 44 * s, '#ff7a1f', 0.7);
    [
      ['#ff5a1f', 1],
      ['#ffb52e', 0.68],
      ['#fff1b0', 0.36]
    ].forEach(([c, k], i) => {
      const w = Math.sin(K.t * 11 + i * 2) * 3 * s;
      x.save();
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(px - 12 * s * k, py);
      x.quadraticCurveTo(px - 15 * s * k, py - 16 * s * k, px + w, py - 36 * s * k);
      x.quadraticCurveTo(px + 15 * s * k, py - 16 * s * k, px + 12 * s * k, py);
      x.quadraticCurveTo(px, py + 7 * s * k, px - 12 * s * k, py);
      x.fill();
      x.restore();
    });
  };
  K.oui = (px, py, s = 1) => (
    K.rond(px, py, 13 * s, { f: '#2fae63' }),
    K.line(
      [
        [px - 6 * s, py],
        [px - 1.5 * s, py + 5 * s],
        [px + 6.5 * s, py - 5 * s]
      ],
      '#fff',
      4 * s
    )
  );
  K.non = (px, py, s = 1) => (
    K.rond(px, py, 13 * s, { f: '#e0382f' }),
    K.line(
      [
        [px - 5 * s, py - 5 * s],
        [px + 5 * s, py + 5 * s]
      ],
      '#fff',
      4 * s
    ),
    K.line(
      [
        [px + 5 * s, py - 5 * s],
        [px - 5 * s, py + 5 * s]
      ],
      '#fff',
      4 * s
    )
  );
  /** Appareil de mesure avec affichage. */
  K.app = (px, py, s, v, c = '#ffd23d') => {
    K.box(px - 30, py - 25, 60, 50, { f: '#2c3560', c, r: 10 });
    K.box(px - 24, py - 19, 48, 21, { f: '#d7e8c4', r: 4 });
    K.txt(v, px, py - 8, { s: 12.5, c: '#14204a', max: 44 });
    K.txt(s, px, py + 13, { s: 13, c });
  };
  /** Carte à choisir : allumée (on), faite (ok) ou en attente. */
  K.carte = (px, py, w, h, s, on = 0, o = {}) => {
    K.box(px, py, w, h, {
      f: on > 0.5 ? o.f || aC.or : o.ok ? '#1f6a45' : aC.carte,
      c: on > 0.5 ? '#fff' : '#4a5a92',
      r: 11
    });
    K.txt(s, px + w / 2, py + h / 2 + 0.5, { s: o.s || 14, c: on > 0.5 ? '#14204a' : '#fff', max: w - 12 });
  };
  /** Forme pleine à partir de points. */
  K.poly = (P, f, c, lw = 2.5) => {
    x.save();
    x.beginPath();
    P.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
    x.closePath();
    if (f) ((x.fillStyle = f), x.fill());
    if (c) ((x.strokeStyle = c), (x.lineWidth = lw), (x.lineJoin = 'round'), x.stroke());
    x.restore();
  };
  /** Éclair. */
  K.ecl = (px, py, r = 12, c = aC.or) =>
    K.poly(
      [
        [0.25, -1],
        [-0.55, 0.15],
        [-0.05, 0.15],
        [-0.25, 1],
        [0.55, -0.2],
        [0.05, -0.2]
      ].map(q => [px + q[0] * r, py + q[1] * r]),
      c,
      '#14204a',
      1.5
    );
  /** Maison ; k : lumière aux fenêtres. */
  K.maison = (px, py, w = 70, k = 0, c = '#dfe6f5') => {
    K.box(px - w / 2, py - w * 0.55, w, w * 0.55, { f: c, r: 3 });
    K.poly(
      [
        [px - w * 0.62, py - w * 0.53],
        [px, py - w * 1.02],
        [px + w * 0.62, py - w * 0.53]
      ],
      '#c8553d'
    );
    [-0.24, 0.24].forEach(q => {
      K.lueur(px + q * w, py - w * 0.3, w * 0.5, '#ffcf4a', k * 0.6);
      K.box(px + q * w - w * 0.12, py - w * 0.42, w * 0.24, w * 0.24, {
        f: k > 0.05 ? `rgb(255,${190 + 40 * k},${90 + 60 * k})` : '#3a4676',
        r: 2
      });
    });
  };
  return K;
}

// ---------- voix enregistrée ----------
/** Empreinte d'un texte (FNV-1a, 32 bits) : même calcul que outils/voix.py. */
function audioCle(t) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(t)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
}
const audioHas = t => AUDIO_DISPO.has(audioCle(t));
let AUDIO_EL = null;
function audioStop() {
  if (AUDIO_EL) {
    AUDIO_EL.onended = AUDIO_EL.onerror = AUDIO_EL.onplaying = null;
    AUDIO_EL.pause();
  }
}
/** Joue la voix enregistrée d'un texte. fin(ok) à la fin. Renvoie false s'il n'y a pas d'enregistrement. */
function audioDit(t, fin) {
  audioStop();
  if (!audioHas(t)) return false;
  const a = AUDIO_EL || (AUDIO_EL = new Audio());
  let fait = false;
  const f = ok => {
    if (fait) return;
    fait = true;
    if (fin) fin(ok);
  };
  a.src = (VENTE ? '../' : '') + 'audio/' + audioCle(t) + '.mp3';
  a.onended = () => f(true);
  a.onerror = () => f(false);
  const p = a.play();
  if (p && p.catch) p.catch(() => f(false));
  return true;
}
const anTxt = s => s.replace(/\*/g, '');

// ---------- écran d'une animation ----------
const anS = () => S.an || (S.an = { vu: {}, voix: true });
const anGet = id => ANIMS.find(a => a.id === id);
const anMod = mid => ANIMS.filter(a => a.m === mid);

/** Dessine une image d'une animation dans un canvas (k : étape). */
function anImage(cv, a, k) {
  const r = cv.width / 360,
    x = cv.getContext('2d'),
    K = aKit(x),
    p = { ...(a.p || {}) };
  for (let i = 0; i <= Math.min(k, a.et.length - 1); i++) Object.assign(p, a.et[i].p || {});
  x.setTransform(r, 0, 0, r, 0, 0);
  anFond(x);
  K.t = 1.3;
  K.ph = new Array(12).fill(9);
  a.d(K, p, k);
}
function anFond(x) {
  const g = x.createLinearGradient(0, 0, 0, 280);
  g.addColorStop(0, '#15214a');
  g.addColorStop(1, '#0c1430');
  x.fillStyle = g;
  x.fillRect(0, 0, 360, 280);
  x.fillStyle = '#ffffff0a';
  for (let i = 20; i < 360; i += 20) for (let j = 20; j < 280; j += 20) x.fillRect(i, j, 1.6, 1.6);
}

/** Joue une animation dans host. over : par-dessus l'écran en cours (fermer revient exactement où l'on était). */
function animJoue(host, id, back, over) {
  const a = anGet(id),
    m = MODS.find(q => q.id === a.m),
    s = anS(),
    N = a.et.length,
    L = ANIMS.filter(q => isPro() || ORDER.slice(0, FREE.modules).includes(q.m)),
    sv = L[(L.indexOf(a) + 1) % L.length];
  const $ = q => host.querySelector(q),
    $$ = q => [...host.querySelectorAll(q)];
  host.innerHTML = `<div class="wrap an${over ? ' an-o' : ''}" style="--c:${m.col};--on:${onC(m.col)}"><div class="an-h"><button class="back" id="abk">${ic('back')} ${over ? 'Fermer' : 'Retour'}</button><button class="an-son" id="av" aria-pressed="${s.voix}">${ic(s.voix ? 'son' : 'muet')}<span>Voix</span></button></div>
 <h2 class="an-t">${esc(a.t)}</h2>
 <div class="an-s"><canvas id="ac"></canvas><button class="an-big" id="ab" hidden aria-label="Lire">${ic('lire')}</button></div>
 <div class="an-p">${a.et.map((_, i) => `<button data-e="${i}" aria-label="Étape ${i + 1}"><i></i></button>`).join('')}</div>
 <p class="an-x" id="ax" aria-live="polite"></p><div class="an-r" id="ar" hidden></div>
 <div class="an-c"><button id="a1" aria-label="Étape précédente">${ic('back')}</button><button id="a2" class="pl" aria-label="Pause">${ic('pause2')}</button><button id="a3" aria-label="Étape suivante">${ic('back')}</button></div>
 ${over ? '' : `<div class="an-f"><button class="btn y" id="asv">Suite : ${esc(sv.t)}</button><button class="btn" id="acr">${ic('book')} Lire le cours</button><button class="btn" id="aex">${ic('bolt')} M'entraîner</button></div>`}</div>`;
  const cv = $('#ac'),
    x = cv.getContext('2d'),
    K = aKit(x),
    p = { ...(a.p || {}) };
  let k = -1,
    but = { ...p },
    te = 0, // temps passé dans l'étape
    dur = 5,
    joue = true,
    attend = false, // la voix décide de la fin de l'étape
    fini = false,
    r = 1,
    last = 0;
  const size = () => {
    const w = cv.parentElement.clientWidth || 340,
      d = Math.min(devicePixelRatio || 1, 2.5);
    cv.width = Math.round(w * d);
    cv.height = Math.round((w * d * 280) / 360);
    r = cv.width / 360;
  };
  const ro = new ResizeObserver(size);
  ro.observe(cv.parentElement);
  size();
  const icone = () => {
    $('#a2').innerHTML = ic(joue ? 'pause2' : 'lire');
    $('#a2').setAttribute('aria-label', joue ? 'Pause' : 'Lire');
    $('#ab').hidden = joue || fini === 2;
  };
  const etape = (i, dit = true) => {
    k = i;
    te = 0;
    fini = false;
    const e = a.et[i];
    but = { ...(a.p || {}) };
    for (let j = 0; j <= i; j++) Object.assign(but, a.et[j].p || {});
    $('#ax').innerHTML = esc(e.x).replace(/\*(.+?)\*/g, '<b>$1</b>');
    dur = Math.max(3.4, anTxt(e.x).length / 14.5) + (e.w || 0);
    $$('.an-p button').forEach(
      (b, j) => (
        (b.className = j < i ? 'ok' : j === i ? 'on' : ''),
        (b.firstChild.style.width = j < i ? '100%' : '0')
      )
    );
    const R1 = $('#ar');
    R1.hidden = !e.r;
    if (e.r) {
      const q = e.r;
      R1.innerHTML = `<label>${esc(q.n)} <b id="arv"></b><input type="range" id="ari" min="${q.a}" max="${q.b}" step="${q.pas || 1}" value="${but[q.k]}"></label>`;
      const u = () => {
        const v = +$('#ari').value;
        but[q.k] = p[q.k] = v;
        $('#arv').textContent = (q.f ? q.f(v) : fr(v)) + (q.u ? ' ' + q.u : '');
      };
      $('#ari').oninput = () => (u(), (joue = true), icone());
      u();
    }
    attend = false;
    audioStop();
    if (dit && s.voix && joue && audioDit(anTxt(e.x), () => (attend = false))) attend = true;
  };
  const suite = () => {
    if (k + 1 < N) return etape(k + 1);
    fini = 2;
    if (!s.vu[id]) {
      s.vu[id] = 1;
      save();
      bump(true, 6);
    }
  };
  $('#abk').onclick = () => (audioStop(), over ? back() : go(back));
  $('#a1').onclick = () => etape(te > 2 || !k ? k : k - 1);
  $('#a3').onclick = () => (k + 1 < N ? etape(k + 1) : etape(0));
  const bascule = () => {
    if (fini === 2) return ((joue = true), icone(), etape(0));
    joue = !joue;
    if (!joue) audioStop();
    else etape(k);
    icone();
  };
  $('#a2').onclick = $('#ab').onclick = cv.onclick = bascule;
  $$('.an-p button').forEach(b => (b.onclick = () => ((joue = true), icone(), etape(+b.dataset.e))));
  $('#av').onclick = () => {
    s.voix = !s.voix;
    save();
    $('#av').innerHTML = ic(s.voix ? 'son' : 'muet') + '<span>Voix</span>';
    $('#av').setAttribute('aria-pressed', s.voix);
    etape(k);
  };
  if (over) $('#abk').focus({ preventScroll: true });
  else {
    $('#acr').onclick = () => (audioStop(), go(() => modView(a.m, 'cours', a.h || null)));
    $('#aex').onclick = () => (audioStop(), go(() => modView(a.m, 'jeux')));
    $('#asv').onclick = () => (audioStop(), go(() => animView(sv.id, back)));
  }
  const loop = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      return audioStop();
    }
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (document.hidden) return;
    K.dt = joue ? dt : 0;
    K.t += K.dt;
    K.n = 0;
    if (joue) {
      te += dt;
      const q = Math.min(1, dt * 3.4);
      for (const z in but) p[z] = Math.abs(but[z] - p[z]) < 0.002 ? but[z] : p[z] + (but[z] - p[z]) * q;
      const b = $$('.an-p button')[k];
      if (b) b.firstChild.style.width = Math.min(100, (te / dur) * 100) + '%';
      if (te > dur && !attend && !fini && !(a.et[k].r && k + 1 === N && te < dur + 60)) suite();
    }
    x.setTransform(r, 0, 0, r, 0, 0);
    anFond(x);
    a.d(K, p, k);
  };
  icone();
  etape(0);
  requestAnimationFrame(loop);
}

const animView = (id, back = home) => animJoue(app, id, back);
/** Par-dessus l'écran en cours : depuis une partie du cours, une correction, un jeu. */
function animOver(id) {
  const d = document.createElement('div');
  d.className = 'an-ov';
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-modal', 'true');
  document.body.append(d);
  document.documentElement.classList.add('an-lock');
  const ferme = () => {
    d.remove();
    document.documentElement.classList.remove('an-lock');
    removeEventListener('keydown', k);
  };
  const k = e => e.key === 'Escape' && (audioStop(), ferme());
  addEventListener('keydown', k);
  animJoue(d, id, ferme, true);
}
/** Animations d'une partie de cours (h : titre), et leurs petites cartes. */
const anPour = (mid, h) => {
  const m = MODS.find(x => x.id === mid),
    i = m && h ? secIdx(m, h) : -1;
  return i < 0 ? [] : anMod(mid).filter(a => a.h && secIdx(m, a.h) === i);
};
const anRow = L =>
  L.length
    ? `<div class="an-row">${L.map(a => `<button class="an-l${anS().vu[a.id] ? ' vu' : ''}" data-anv="${a.id}">${ic('lire')}<span><b>${esc(a.t)}</b><small>${esc(a.s)}</small></span></button>`).join('')}</div>`
    : '';
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-anv]');
  if (!b) return;
  e.preventDefault();
  e.stopPropagation();
  animOver(b.dataset.anv);
});

// ---------- la bibliothèque ----------
function animHome(back = home, but = null) {
  const s = anS(),
    n = ANIMS.filter(a => s.vu[a.id]).length;
  app.innerHTML = `<div class="wrap an" style="--c:#2457c5;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ht"><h1>Tout comprendre</h1><p>Chaque notion du CAP en une animation d'une minute, expliquée étape par étape. ${n ? `${n} vue${n > 1 ? 's' : ''} sur ${ANIMS.length}.` : `${ANIMS.length} animations.`}</p></header>
 <div class="cn-search">${ic('search')}<input type="search" id="anq" placeholder="Chercher : fusible, neutre, fibre…" aria-label="Chercher une animation" autocomplete="off"></div>
 <div class="an-nav">${STAGES.map(([t], i) => `<button data-st="${i}">${esc(t)}</button>`).join('')}</div>
 ${STAGES.map(
   ([t, ids], i) =>
     `<section id="as${i}"><h2 class="sec">${esc(t)}</h2><div class="an-g">${ids
       .flatMap(anMod)
       .map(
         a =>
           `<button class="an-k${s.vu[a.id] ? ' vu' : ''}" data-an="${a.id}" data-m="${a.m}"><canvas width="360" height="280" data-c="${a.id}"></canvas><b>${esc(a.t)}${ANIMS.indexOf(a) >= AN_NEUF && !s.vu[a.id] ? ' <em>nouveau</em>' : ''}</b><small>${esc(a.s)}</small></button>`
       )
       .join('')}</div></section>`
 ).join('')}<p class="muted" id="anv" hidden>Aucune animation avec ces mots.</p></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-st]').forEach(
    b => (b.onclick = () => $('#as' + b.dataset.st).scrollIntoView({ block: 'start', behavior: 'smooth' }))
  );
  $$('[data-an]').forEach(b => {
    b.onclick = () => go(() => animView(b.dataset.an, () => animHome(back, b.dataset.an)));
  });
  if (!isPro())
    $$('[data-an]').forEach(
      b => !ORDER.slice(0, FREE.modules).includes(b.dataset.m) && lockBtn(b, 'cette animation')
    );
  // les vignettes ne sont dessinées qu'en arrivant à l'écran
  const io = new IntersectionObserver(
    L =>
      L.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const a = anGet(e.target.dataset.c);
        anImage(e.target, a, a.v == null ? Math.min(1, a.et.length - 1) : a.v);
      }),
    { rootMargin: '300px' }
  );
  $$('canvas[data-c]').forEach(c => io.observe(c));
  // recherche : titre, accroche et textes, sans tenir compte des accents
  const net = t =>
      t
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase(),
    TX = Object.fromEntries(
      ANIMS.map(a => [a.id, net([a.t, a.s, a.h || '', ...a.et.map(e => anTxt(e.x))].join(' '))])
    );
  $('#anq').oninput = e => {
    const M = net(e.target.value).split(/\s+/).filter(Boolean);
    $$('[data-an]').forEach(b => (b.hidden = !M.every(m => TX[b.dataset.an].includes(m))));
    let vide = true;
    $$('.an section').forEach(
      x => (x.hidden = !x.querySelector('[data-an]:not([hidden])')) || (vide = false)
    );
    $('.an-nav').hidden = !!M.length;
    $('#anv').hidden = !vide;
  };
  if (but) {
    const b = document.querySelector(`[data-an="${but}"]`);
    if (b) b.scrollIntoView({ block: 'center' });
  }
}

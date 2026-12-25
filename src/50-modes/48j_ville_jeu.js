/**
 * Branche la ville : l'écran. On tire des câbles au doigt, d'un lieu à l'autre ; la nuit tombe, la ville grandit.
 * Règles et calcul du réseau : 48i_ville_regles.js.
 * État enregistré : S.vl = { best kWh, jours, g partie en cours, tu conseils déjà donnés, vi { ville: étoiles } }.
 */
const vlS = () => {
  const s = S.vl || (S.vl = { best: 0, jours: 0, g: null, tu: {} });
  if (!s.vi) s.vi = {};
  if (s.g && s.g.eu == null) s.g = null; // partie d'avant les euros
  return s;
};
const VL_MI = {
  beau: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  gris: '<path d="M7 18a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 10.5a3.8 3.8 0 0 1-.5 7.5z"/>',
  vent: '<path d="M3 9h11a2.7 2.7 0 1 0-2.7-2.7M3 13h15a2.7 2.7 0 1 1-2.7 2.7M3 17h7"/>',
  calme: '<path d="M5 9h14M5 15h14"/>',
  froid: '<path d="M12 2.5v19M4 7l16 10M20 7L4 17M12 6l-2.5-2M12 6l2.5-2M12 18l-2.5 2M12 18l2.5 2"/>',
  match:
    '<circle cx="12" cy="12" r="9"/><path d="M12 8l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 3v5M20.5 9.5l-4.7 1.3M17.3 19.3l-3-4.1M6.7 19.3l3-4.1M3.5 9.5l4.7 1.3"/>',
  orage: '<path d="M7 14a4.2 4.2 0 0 1-.4-8.4A6 6 0 0 1 18 7a3.6 3.6 0 0 1-.4 7M13 11l-3 5h4l-3 5.5"/>',
  entretien: '<path d="M14.5 6.5a4 4 0 0 0 5 5L11 20a2.8 2.8 0 0 1-4-4z"/>',
  fete: '<path d="M3 5c4 5 14 5 18 0M7 8.2V12M12 9.4v4.2M17 8.2V12"/><circle cx="7" cy="14" r="2"/><circle cx="12" cy="15.6" r="2"/><circle cx="17" cy="14" r="2"/>'
};
for (const k in VL_MI) IC['vm' + k] = VL_MI[k];
IC.vtoit = '<path d="M3 12l9-8 9 8M6 10v10h12V10M10 20v-5h4v5"/>';
IC.vplus = '<path d="M12 5v14M5 12h14"/>';
IC.vlune = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>';
const VL_CI = {
  prime: '€',
  isole: 'vtoit',
  creuses: 'vlune',
  equipe: 'wrench',
  rabais: '−15',
  tarif: '€+',
  transfo: 'bolt',
  cuivre: 'cable',
  patience: 'bell2'
};
const VL_CC = {
  prime: '#2fae63',
  isole: '#e8643c',
  creuses: '#5b6fd6',
  equipe: '#e53935',
  rabais: '#00838f',
  tarif: '#2e7d32',
  transfo: '#f5a800',
  cuivre: '#c2571a',
  patience: '#8a6fc4'
};
/** Ce qu'il y a à construire : [nom, à quoi ça sert]. */
const VL_BOU = {
  poste: ['Un poste', 'Une deuxième arrivée : 80 A de plus.'],
  batterie: ['Une batterie', 'Se remplit le midi, aide le soir.'],
  solaire: ['Des panneaux', 'Du courant en journée, reliés au réseau.'],
  eolienne: ['Une éolienne', 'Jour et nuit, quand il y a du vent.']
};
const vlEu = n => dNum(Math.floor(n)) + ' €';
const vlButT = V => {
  const b = vlBut(V);
  return b.g === 'lieux'
    ? `${b.a} / ${b.n} lieux`
    : b.g === 'jours'
      ? `${b.a} / ${b.n} jours`
      : `${dNum(Math.floor(V.kwh))} kWh`;
};
const vlButX = v => {
  const [g, n] = VL_VILLES[v].but;
  return g === 'lieux' ? `${n} lieux éclairés en même temps` : `Tenir ${n} jours`;
};
const VL_COL = {
  maison: '#e8643c',
  immeuble: '#4a7bd8',
  atelier: '#8a6fc4',
  ecole: '#e0a020',
  boulanger: '#d98a4a',
  lampes: '#3fa36b',
  hopital: '#e8eef8',
  stade: '#3f9d58',
  poste: '#ffcf1a',
  solaire: '#2457c5',
  eolienne: '#e8eef8',
  batterie: '#2fae63'
};
const VL_SPR = {};
/** Un lieu, dans une case de 64 × 64. on : fenêtres allumées. */
function vlDessin(x, k, on) {
  const R = (a, b, w, h, c, r = 0) => (
      (x.fillStyle = c),
      x.beginPath(),
      x.roundRect(a, b, w, h, r),
      x.fill()
    ),
    P = (c, ...L) => (
      (x.fillStyle = c),
      x.beginPath(),
      L.forEach(([a, b]) => x.lineTo(a, b)),
      x.closePath(),
      x.fill()
    ),
    C = (a, b, r, c) => ((x.fillStyle = c), x.beginPath(), x.arc(a, b, r, 0, 6.283), x.fill()),
    f = on ? '#ffe27a' : '#2c365c',
    col = VL_COL[k];
  x.fillStyle = '#0a123055';
  x.beginPath();
  x.ellipse(32, 57, 25, 6, 0, 0, 6.283);
  x.fill();
  if (k === 'maison') {
    R(13, 28, 38, 28, '#fbf3e4', 2);
    P(col, [6, 31], [32, 8], [58, 31]);
    R(43, 11, 6, 13, '#a8452a', 1);
    R(19, 35, 10, 10, f, 1.5);
    R(36, 35, 10, 10, f, 1.5);
    R(28, 44, 9, 12, '#7a4a2c', 1.5);
  } else if (k === 'immeuble') {
    R(12, 5, 40, 51, col, 3);
    R(12, 5, 40, 5, '#2f58ad', 3);
    for (let i = 0; i < 9; i++) R(17 + (i % 3) * 11, 15 + Math.floor(i / 3) * 12, 8, 8, f, 1.5);
    R(27, 49, 10, 7, '#1f3d80', 1);
  } else if (k === 'atelier') {
    P('#6d53a8', [6, 30], [6, 22], [21, 12], [21, 22], [36, 12], [36, 22], [51, 12], [51, 30]);
    R(6, 28, 52, 28, col, 2);
    for (let i = 0; i < 3; i++) R(11 + i * 14, 34, 9, 8, f, 1.5);
    R(24, 45, 16, 11, '#3f2f6b', 1.5);
    R(50, 6, 6, 24, '#5b4590', 1);
  } else if (k === 'ecole') {
    R(5, 26, 54, 30, '#fbf3e4', 2);
    P(col, [20, 28], [32, 10], [44, 28]);
    C(32, 23, 4.5, '#fff');
    R(25, 30, 14, 26, '#f1ddb4', 1);
    R(28, 42, 8, 14, '#9a5a2a', 1.5);
    for (const a of [9, 44]) (R(a, 32, 11, 8, f, 1.5), R(a, 44, 11, 7, f, 1.5));
  } else if (k === 'boulanger') {
    R(10, 16, 44, 40, '#fbe6c8', 3);
    for (let i = 0; i < 5; i++) R(8 + i * 9.6, 24, 9.6, 9, i % 2 ? '#fff' : col, 1.5);
    R(15, 37, 20, 14, f, 2);
    R(40, 37, 10, 19, '#8a5228', 1.5);
    x.strokeStyle = '#c27a35';
    x.lineWidth = 4;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(24, 14);
    x.lineTo(40, 9);
    x.stroke();
  } else if (k === 'lampes') {
    C(32, 50, 17, col);
    C(32, 50, 9, '#7fd0ea');
    for (const a of [14, 50]) {
      R(a - 1.5, 20, 3, 33, '#3a4668', 1);
      C(a, 18, 6, on ? '#fff3b0' : '#5b6780');
    }
    R(30.5, 36, 3, 14, '#dfe8f4', 1);
  } else if (k === 'hopital') {
    R(8, 14, 48, 42, col, 3);
    R(24, 5, 16, 16, '#e53935', 3);
    R(30, 7.5, 4, 11, '#fff', 1);
    R(26.5, 11, 11, 4, '#fff', 1);
    for (let i = 0; i < 6; i++) R(13 + (i % 3) * 14, 27 + Math.floor(i / 3) * 11, 9, 7, f, 1.5);
    R(28, 48, 9, 8, '#9fb0cc', 1);
  } else if (k === 'stade') {
    x.fillStyle = '#c9d3e6';
    x.beginPath();
    x.ellipse(32, 42, 28, 15, 0, 0, 6.283);
    x.fill();
    x.fillStyle = on ? '#5fd07f' : col;
    x.beginPath();
    x.ellipse(32, 42, 19, 9, 0, 0, 6.283);
    x.fill();
    for (const a of [10, 54]) {
      R(a - 1.5, 10, 3, 30, '#5b6780', 1);
      R(a - 7, 5, 14, 9, on ? '#fff' : '#3a4668', 2);
    }
  } else if (k === 'poste') {
    R(9, 14, 46, 42, col, 7);
    R(9, 14, 46, 9, '#f5b400', 7);
    P('#14204a', [35, 20], [21, 38], [30, 38], [27, 52], [43, 32], [33, 32]);
  } else if (k === 'solaire') {
    for (let j = 0; j < 2; j++) {
      const y = 14 + j * 21;
      P('#16357c', [12, y + 17], [18, y], [56, y], [50, y + 17]);
      P(col, [14, y + 15.5], [19, y + 1.5], [53.5, y + 1.5], [48.5, y + 15.5]);
      x.strokeStyle = '#9cc4ff';
      x.lineWidth = 1.4;
      x.beginPath();
      for (let i = 1; i < 4; i++) (x.moveTo(14 + i * 8.6, y + 15.5), x.lineTo(19 + i * 8.6, y + 1.5));
      x.moveTo(16.5, y + 8.5);
      x.lineTo(51, y + 8.5);
      x.stroke();
    }
  } else if (k === 'eolienne') {
    P('#c3cfe2', [29.5, 56], [31, 22], [33, 22], [34.5, 56]);
  } else if (k === 'batterie') {
    R(24, 6, 16, 7, '#8d9bbf', 2);
    R(13, 11, 38, 45, '#1f2c52', 6);
  }
}
function vlSprites(s) {
  if (VL_SPR.s === s) return VL_SPR;
  for (const k in VL_K) {
    VL_SPR[k] = [0, 1].map(on => {
      const c = document.createElement('canvas');
      c.width = c.height = s;
      const x = c.getContext('2d');
      x.scale(s / 64, s / 64);
      vlDessin(x, k, on);
      return c;
    });
  }
  VL_SPR.s = s;
  return VL_SPR;
}

function vlHome(back = home) {
  const s = vlS(),
    g = s.g,
    ouv = v => !v || s.vi[v - 1] > 0,
    nx = VL_VILLES.findIndex((_, v) => !s.vi[v]),
    et = Object.values(s.vi).reduce((a, b) => a + b, 0);
  const dit = V =>
    (V.vi == null ? (V.calme ? 'Ville tranquille' : 'Ville sans fin') : VL_VILLES[V.vi].n) + `, jour ${V.j}`;
  app.innerHTML = `<div class="wrap jx" style="--c:#14204a;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="jx-hero vl"><canvas id="vd" width="720" height="380" aria-hidden="true"></canvas><h2>Branche la ville</h2><p>Tire les câbles au doigt. Chaque maison éclairée te rapporte de l’argent, et la ville grandit.</p></header>
 ${g ? `<button class="btn y rn-go" id="v0">${ic('lire')} Reprendre : ${dit(g)}</button>` : ''}
 ${nx >= 0 ? `<button class="btn ${g ? '' : 'y '}rn-go" id="v1">${g ? '' : ic('lire')} ${nx ? 'Ville suivante' : 'Commencer'} : ${VL_VILLES[nx].n}</button>` : ''}
 <section class="vl-vi"><h3>Dix villes à réussir <em>${et} / 30 étoiles</em></h3>${VL_VILLES.map((c, v) => `<button data-v="${v}"${ouv(v) ? '' : ' disabled'}><i>${ouv(v) ? v + 1 : ic('lock')}</i><span><b>${c.n}</b><small>${ouv(v) ? c.x : 'Réussis la ville d’avant.'}</small>${ouv(v) ? `<small class="vl-bu">But : ${vlButX(v).toLowerCase()}</small>` : ''}</span>${s.vi[v] ? starsH(s.vi[v]) : ''}</button>`).join('')}</section>
 <section class="vl-vi"><h3>Sans but</h3><button id="v3"><i>${ic('bolt')}</i><span><b>Ville sans fin</b><small>Elle grandit jusqu’à la troisième plainte.${s.best ? ` Ton record : ${s.jours} jours, ${dNum(s.best)} kWh.` : ''}</small></span></button><button id="v2"><i>${ic('coffee')}</i><span><b>Ville tranquille</b><small>Personne ne se plaint, rien ne presse.</small></span></button></section>
 <details class="fold"><summary>${ic('info')} Comment on joue</summary><ul class="rn-help"><li><b>Glisse le doigt</b> du poste jaune jusqu’à une maison, puis de maison en maison. Un câble coûte 1 € du mètre.</li><li>Chaque lieu éclairé te paie son courant. Avec l’argent : des câbles, des renforts, des postes.</li><li>Un câble <b>rouge</b> porte trop de courant : il chauffe, puis il saute. Touche-le pour le renforcer, ou crée un deuxième chemin.</li><li>Une <b>lune orange</b> sur un câble : il tiendra la journée, pas la soirée. Tu as jusqu’à 18 h.</li><li>Une lumière <b>faible</b> : trop loin, trop de volts perdus en route.</li><li>Un lieu sans courant patiente, puis se plaint. <b>Trois plaintes</b>, c’est perdu.</li></ul></details>
 <p class="note">Le réseau est calculé pour de vrai : la loi des nœuds, la résistance de chaque câble, la chute de tension. L’argent, lui, est inventé pour le jeu.</p></div>`;
  $('#bk').onclick = () => go(back);
  const lance = V => {
    jxWake();
    go(() => vlGame(V, () => vlHome(back)));
  };
  if (g) $('#v0').onclick = () => lance(JSON.parse(JSON.stringify(g)));
  if (nx >= 0) $('#v1').onclick = () => lance(vlNeuf(Date.now() | 0, false, nx));
  $$('[data-v]').forEach(b => (b.onclick = () => lance(vlNeuf(Date.now() | 0, false, +b.dataset.v))));
  $('#v3').onclick = () => lance(vlNeuf(Date.now() | 0));
  $('#v2').onclick = () => lance(vlNeuf(Date.now() | 0, true));
  // décor : une petite ville qui s'allume
  const cv = $('#vd'),
    x = cv.getContext('2d'),
    SP = vlSprites(128),
    L = [
      ['poste', 360, 200],
      ['maison', 200, 110],
      ['maison', 110, 230],
      ['immeuble', 260, 300],
      ['ecole', 470, 90],
      ['atelier', 560, 220],
      ['maison', 470, 310],
      ['hopital', 640, 110]
    ],
    K = [
      [0, 1],
      [1, 2],
      [0, 3],
      [0, 4],
      [4, 7],
      [0, 5],
      [5, 6]
    ],
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = now => {
    if (!cv.isConnected) return;
    if (!calme) requestAnimationFrame(loop);
    const t = calme ? 9 : (now / 1000) % 11;
    x.clearRect(0, 0, 720, 380);
    x.lineCap = 'round';
    K.forEach(([a, b], i) => {
      const u = aClamp((t - i * 0.7) / 0.6);
      if (!u) return;
      const [, x0, y0] = L[a],
        [, x1, y1] = L[b];
      for (const [w, c] of [
        [13, '#0a1230'],
        [7, '#ffcf1a']
      ]) {
        x.lineWidth = w;
        x.strokeStyle = c;
        x.beginPath();
        x.moveTo(x0, y0);
        x.lineTo(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u);
        x.stroke();
      }
      if (u === 1)
        for (let q = 0; q < 3; q++) {
          const z = (t * 0.7 + q / 3) % 1;
          x.fillStyle = '#fff';
          x.beginPath();
          x.arc(x0 + (x1 - x0) * z, y0 + (y1 - y0) * z, 4, 0, 6.283);
          x.fill();
        }
    });
    L.forEach(([k, a, b], i) => {
      const on = !i || t > K.findIndex(q => q[1] === i) * 0.7 + 0.6;
      x.drawImage(SP[k][+on], a - 52, b - 58, 104, 104);
    });
  };
  requestAnimationFrame(loop);
}

let VL = null; // la partie en cours, pour les essais automatiques
function vlGame(V, back) {
  const sv = vlS(),
    rec0 = { j: sv.jours, k: sv.best },
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  app.innerHTML = `<div class="cj-g vl-g" id="vg"><canvas id="vc"></canvas>
 <div class="vl-top"><button class="cj-ib" id="vp" aria-label="Pause">${ic('pause2')}</button><div class="vl-j"><canvas id="vh" width="96" height="96"></canvas><span><b id="vj"></b><small id="vk"></small></span><u id="vbu" hidden><i></i></u></div><div class="vl-pl" id="vpl"></div></div>
 <div class="vl-me" id="vme" hidden></div>
 <div class="et-tip vl-tip" id="vt" hidden></div>
 <div class="vl-sel" id="vs" hidden></div>
 <div class="vl-bo" id="vbo" hidden></div>
 <div class="vl-bas"><div class="vl-st"><span><b id="vm"></b><small id="vmp"></small></span></div><button class="vl-co" id="vco">${ic('vplus')}<span>Construire</span></button><button id="vv" aria-label="Vitesse"></button></div>
 <div class="rn-ov" id="vo" hidden></div></div>`;
  const E = i => document.getElementById(i),
    root = E('vg'),
    cv = E('vc'),
    x = cv.getContext('2d');
  const G = (VL = {
    V,
    st: 'jeu',
    pz: false,
    vit: 1,
    t: 0,
    z: 0, // zoom
    sel: null,
    D: null,
    pops: [],
    parts: [],
    rel: 0,
    vues: [],
    gh: null
  });
  let W = 390,
    H = 780,
    d = 2,
    top = 78,
    bas = 92,
    SP = null;
  const taille = () => {
    const r = root.getBoundingClientRect();
    d = Math.min(2.5, devicePixelRatio || 1);
    W = r.width;
    H = r.height;
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
    top = E('vp').getBoundingClientRect().bottom - r.top + 10;
    bas = r.bottom - root.querySelector('.vl-bas').getBoundingClientRect().top + 6;
    const a = Math.max(1, Math.min(1.75, (H - top - bas) / W));
    if (V.t < 1) V.asp = a;
    G.z = vise();
  };
  const vise = () => Math.min(1.5, W / (2 * (V.r + 20)), (H - top - bas) / (2 * (V.r * V.asp + 26)));
  const cx = () => W / 2,
    cy = () => top + (H - top - bas) / 2,
    EX = a => cx() + a * G.z,
    EY = b => cy() + b * G.z,
    MX = a => (a - cx()) / G.z,
    MY = b => (b - cy()) / G.z,
    tN = () => 46 * Math.max(0.74, G.z); // taille d'un lieu à l'écran

  // ============================================================ tableau de bord
  const hud = () => {
    E('vj').textContent = `Jour ${V.j}`;
    E('vk').textContent = vlButT(V);
    const b = vlBut(V);
    E('vbu').hidden = !b.g;
    if (b.g) E('vbu').firstChild.style.width = Math.round((b.a / b.n) * 100) + '%';
    E('vm').textContent = vlEu(V.eu);
    // ce que rapporte la ville en ce moment, par heure de jeu
    const w = V.N.reduce((a, n) => a + (n.ok && !VL_K[n.k].src ? (n.i * n.u) / 1000 : 0), 0) * vlKwh(V);
    E('vmp').textContent = `+${Math.round(w)} € par heure`;
    const me = E('vme');
    me.hidden = !V.me || !!V.aplacer;
    if (V.me && me._k !== V.me.k + V.j) {
      me._k = V.me.k + V.j;
      me.innerHTML = `${ic('vm' + V.me.k)}<span>${VL_JOURS[V.me.k].n}</span>`;
    }
    E('vv').innerHTML = G.pz ? `${ic('lire')}<small>arrêt</small>` : `<b>×${G.vit}</b><small>vitesse</small>`;
  };
  const plaintes = () =>
    (E('vpl').innerHTML = V.calme
      ? ''
      : Array.from({ length: 3 }, (_, i) => `<i class="${i < V.pl ? 'ko' : ''}">${ic('bell2')}</i>`).join(
          ''
        ));
  const horloge = () => {
    const c = E('vh'),
      f = c.getContext('2d'),
      a = (V.h / 24) * 6.283 + Math.PI / 2;
    f.clearRect(0, 0, 96, 96);
    f.beginPath();
    f.arc(48, 48, 44, 0, 6.283);
    const g = f.createLinearGradient(0, 0, 0, 96);
    g.addColorStop(0.5, nuit() > 0.5 ? '#26336e' : '#8fd0f5');
    g.addColorStop(0.5, nuit() > 0.5 ? '#141d45' : '#7cb86a');
    f.fillStyle = g;
    f.fill();
    f.save();
    f.clip();
    for (const [da, col] of [
      [0, '#ffd23a'],
      [Math.PI, '#e8eefc']
    ]) {
      f.fillStyle = col;
      f.beginPath();
      f.arc(48 + Math.cos(a + da) * 29, 48 + Math.sin(a + da) * 29, 11, 0, 6.283);
      f.fill();
    }
    f.restore();
  };
  /** 0 en plein jour, 1 en pleine nuit. */
  const nuit = () => {
    const h = V.h;
    return h < 5.5 || h > 21 ? 1 : h < 8 ? 1 - (h - 5.5) / 2.5 : h > 18 ? (h - 18) / 3 : 0;
  };
  let tt = 0;
  const conseil = (k, t, s = 9) => {
    if (k && sv.tu[k]) return;
    if (k) ((sv.tu[k] = 1), save());
    const T = E('vt');
    T.hidden = false;
    T.innerHTML = `<span>${t}</span>`;
    clearTimeout(tt);
    tt = setTimeout(() => T.isConnected && (T.hidden = true), s * 1000);
  };
  const pop = (a, b, s, c = '#fff', p = 20) => G.pops.push({ x: a, y: b, s, c, t: 0, p });

  // ============================================================ sélection : un câble, un lieu
  const montre = () => {
    const B = E('vs'),
      s = G.sel;
    B.hidden = !s;
    if (!s) return;
    if (s.l) {
      const l = s.l,
        m = vlMax(l, V),
        pr = vlPrix(V, 'gros'),
        soir = V.h > 6 && V.h < 18.5 && l.pv > 1,
        i = Math.abs(l.i),
        a = vlN(V, l.a),
        b = vlN(V, l.b);
      B.innerHTML = `<p><b>${l.hs ? 'Disjoncté' : `${fr(Math.round(i))} A sur ${m}`}</b><small>${l.hs ? 'Il revient dans quelques secondes. Allège-le.' : `${fr(Math.round(Math.abs(a.u - b.u) * 10) / 10)} V perdus en ${l.m} m`}</small>${soir ? `<small class="vl-so">${ic('vlune')} Ce soir : ${Math.round(l.pv * m)} A</small>` : ''}</p>${l.g ? '<em>renforcé</em>' : `<button class="btn y" id="s1"${V.eu >= pr ? '' : ' disabled'}>Renforcer<small>${pr} €</small></button>`}<button class="btn" id="s2">Enlever<small>+${l.p} €</small></button>`;
      if (E('s1'))
        E('s1').onclick = () => {
          if (vlRenforce(V, l))
            (jxFx('cadeau'), pop((a.x + b.x) / 2, (a.y + b.y) / 2, 'Renforcé', '#ffe14a'));
          choisit(null);
          hud();
        };
      E('s2').onclick = () => {
        vlOte(V, l);
        jxFx('defaut');
        choisit(null);
        hud();
      };
    } else {
      const n = s.n,
        K = VL_K[n.k];
      const etat =
        n.k === 'poste'
          ? n.hs
            ? 'En sécurité : il a trop chauffé.'
            : `Il fournit ${Math.round(n.i)} A sur ${vlPMax(V)}.${V.h > 6 && V.h < 18.5 && n.pv > 1 ? ` Ce soir, on lui en demandera ${Math.round(n.pv * vlPMax(V))}.` : ''}`
          : n.k === 'batterie'
            ? `${Math.round(n.e * 100)} % de charge. ${n.i > 0 ? 'Elle se charge.' : n.i < 0 ? 'Elle aide le réseau.' : 'Elle attend.'}`
            : K.src
              ? n.ali
                ? `Elle produit ${Math.round(-n.i)} A.`
                    .replace('Elle', n.k === 'solaire' ? 'Ils' : 'Elle')
                    .replace('Ils produit', 'Ils produisent')
                : 'Pas relié au réseau : à l’arrêt.'
              : !n.ali
                ? 'Pas de courant.'
                : `${Math.round(n.u)} V, ${fr(Math.round(n.i * 10) / 10)} A${n.ok ? '' : '. Trop peu de volts : il en faut 207.'}`;
      B.innerHTML = `<p><b>${K.n}</b><small>${etat}</small></p><button class="btn" id="s3">Fermer</button>`;
      E('s3').onclick = () => choisit(null);
    }
  };
  const choisit = s => {
    boutique(false);
    G.sel = s;
    montre();
  };

  /** La boutique : le temps s'arrête tant qu'elle est ouverte. */
  const boutique = on => {
    const B = E('vbo');
    G.bou = on;
    B.hidden = !on;
    if (!on) return;
    G.sel = null;
    montre();
    const non = (V.vi != null && VL_VILLES[V.vi].non) || [];
    B.innerHTML = `<header><b>Construire</b><span>${vlEu(V.eu)}</span><button class="cj-ib" id="bx" aria-label="Fermer">${ic('x')}</button></header>${Object.keys(
      VL_BOU
    )
      .map(k => {
        const c = vlPrix(V, k),
          x = non.includes(k);
        return `<button data-b="${k}"${x || c > V.eu ? ' disabled' : ''}><canvas width="112" height="112"></canvas><span><b>${VL_BOU[k][0]}</b><small>${x ? 'Pas dans cette ville.' : VL_BOU[k][1]}</small></span><em>${x ? '—' : c + ' €'}</em></button>`;
      })
      .join('')}<p>Pour renforcer un câble, touche-le directement.</p>`;
    B.querySelectorAll('[data-b]').forEach(b => {
      const f = b.querySelector('canvas').getContext('2d'),
        k = b.dataset.b;
      f.scale(112 / 64, 112 / 64);
      vlDessin(f, k, 1);
      if (k === 'eolienne') pales(f, 32, 21, 17, 0.4);
      if (k === 'batterie') jauge(f, 13, 11, 0.8);
      b.onclick = () => {
        if (!vlAchete(V, k)) return;
        boutique(false);
        jxFx('pling', 8);
        hud();
        E('vt').hidden = false;
        clearTimeout(tt);
        E('vt').innerHTML =
          `<span>Touche la carte pour poser ${{ poste: 'le poste', solaire: 'les panneaux', eolienne: 'l’éolienne', batterie: 'la batterie' }[k]}.</span><button class="btn" id="bn">Annuler</button>`;
        E('bn').onclick = () => {
          vlRend(V);
          E('vt').hidden = true;
          hud();
        };
      };
    });
    E('bx').onclick = () => boutique(false);
  };

  // ============================================================ le doigt
  const lieuDe = (a, b, r = 34) => {
    let m = null,
      s = r;
    for (const n of V.N) {
      const q = Math.hypot(EX(n.x) - a, EY(n.y) - b);
      if (q < s) ((s = q), (m = n));
    }
    return m;
  };
  const cableDe = (a, b) => {
    let m = null,
      s = 17;
    for (const l of V.L) {
      const p = vlN(V, l.a),
        q = vlN(V, l.b),
        x0 = EX(p.x),
        y0 = EY(p.y),
        dx = EX(q.x) - x0,
        dy = EY(q.y) - y0,
        u = aClamp(((a - x0) * dx + (b - y0) * dy) / (dx * dx + dy * dy || 1)),
        e = Math.hypot(x0 + dx * u - a, y0 + dy * u - b);
      if (e < s) ((s = e), (m = l));
    }
    return m;
  };
  const libre = e => !e.target.closest('button, .vl-sel, .vl-bo, .rn-ov') && E('vo').hidden && G.st === 'jeu';
  const ici = e => {
    const r = root.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  root.addEventListener('pointerdown', e => {
    if (!libre(e)) return;
    const [a, b] = ici(e);
    if (V.aplacer) return void (G.gh = [a, b]);
    const n = lieuDe(a, b);
    if (n) G.D = { n, x: a, y: b, x0: a, y0: b, id: e.pointerId, but: null, bouge: false };
    else {
      const l = cableDe(a, b);
      choisit(l ? { l } : null);
      if (l) jxFx('tac');
    }
  });
  root.addEventListener('pointermove', e => {
    const [a, b] = ici(e);
    if (V.aplacer && G.gh) return void (G.gh = [a, b]);
    const D = G.D;
    if (!D || e.pointerId !== D.id) return;
    D.x = a;
    D.y = b;
    if (Math.hypot(a - D.x0, b - D.y0) > 14) D.bouge = true;
    const m = lieuDe(a, b, 38),
      av = D.but;
    D.but = m && m !== D.n && !vlEntre(V, D.n, m) ? m : null;
    if (D.but && D.but !== av) (jxFx('tac'), fxBuzz(8));
  });
  const leve = e => {
    if (V.aplacer && G.gh) {
      const [a, b] = G.gh;
      G.gh = null;
      const n = vlPose(V, MX(a), MY(b));
      if (!n) return void (jxFx('faux'), conseil('', 'Pas ici : trop près d’un lieu ou de la rivière.', 4));
      jxFx('pose');
      E('vt').hidden = true;
      conseil('relie', 'Bien posé. Relie-le au réseau avec un câble.', 6);
      hud();
      return;
    }
    const D = G.D;
    if (!D || (e.pointerId != null && e.pointerId !== D.id)) return;
    G.D = null;
    if (!D.bouge) return (jxFx('tac'), choisit({ n: D.n }));
    if (!D.but) return;
    const r = vlRelie(V, D.n, D.but);
    if (r === 'ok') {
      jxFx('zip');
      fxBuzz(16);
      choisit(null);
      E('vt').hidden = true;
      if (sv.tu.un)
        conseil(
          'deux',
          'Une maison peut en alimenter une autre : continue de proche en proche, c’est moins cher.'
        );
      sv.tu.un = 1;
      hud();
    } else if (r === 'court') {
      jxFx('faux');
      conseil(
        '',
        `Il manque ${Math.ceil(vlCout(V, D.n, D.but) - V.eu)} €. Chaque lieu éclairé en rapporte : patiente un peu, ou enlève un câble inutile.`,
        5
      );
    }
  };
  root.addEventListener('pointerup', leve);
  root.addEventListener('pointercancel', () => ((G.D = null), (G.gh = null)));

  // ============================================================ écrans
  const ov = t => {
    E('vo').hidden = !t;
    E('vo').innerHTML = t || '';
    E('vo').scrollTop = 0;
  };
  const range = () => {
    // la partie se retrouve telle quelle au retour
    if (G.st === 'fin') sv.g = null;
    else {
      V.ev = [];
      sv.g = JSON.parse(JSON.stringify(V));
    }
    save();
  };
  const record = () => {
    if (V.calme || V.vi != null) return;
    if (V.kwh > sv.best) sv.best = Math.floor(V.kwh);
    if (V.j > sv.jours) sv.jours = V.j;
  };
  const matin = () => {
    record();
    if (vlBut(V).ok) return gagne();
    G.st = 'matin';
    G.D = null;
    choisit(null);
    jxMuffle(true);
    jxFx('cadeau');
    const C = vlCartes(V),
      J = V.me && VL_JOURS[V.me.k];
    ov(
      `<div class="rn-card vl-ca"><h3>Jour ${V.j}</h3>${V.parf ? '<p class="vl-pa">Hier, pas une plainte : +100 €</p>' : ''}${J ? `<div class="vl-ma">${ic('vm' + V.me.k)}<span><b>${J.n}</b><small>${J.x}</small></span></div>` : ''}<p>Choisis un coup de pouce.</p>${C.map((k, i) => `<button data-c="${i}"><i style="background:${VL_CC[k]}">${IC[VL_CI[k]] ? ic(VL_CI[k]) : VL_CI[k]}</i><span><b>${VL_CARTES[k].n}</b><small>${VL_CARTES[k].x}</small></span></button>`).join('')}<button class="vl-re" id="mr">Recommencer cette ville</button></div>`
    );
    E('mr').onclick = recommence;
    E('vo')
      .querySelectorAll('[data-c]')
      .forEach(
        b =>
          (b.onclick = () => {
            vlPrend(V, C[+b.dataset.c]);
            ov('');
            G.st = 'jeu';
            jxMuffle(false);
            jxFx('pling', 8);
            hud();
            range();
          })
      );
  };
  /** Le but est atteint : les étoiles, puis la ville d'après. */
  const gagne = () => {
    if (G.st === 'gagne') return;
    G.st = 'gagne';
    G.D = null;
    choisit(null);
    jxMus(null);
    const v = V.vi,
      n = V.pm ? (V.pm > 1 ? 1 : 2) : 3,
      av = sv.vi[v] || 0,
      der = v + 1 >= VL_VILLES.length;
    sv.vi[v] = Math.max(av, n);
    sv.g = null;
    save();
    bump(true, 8 + n * 4);
    setTimeout(() => {
      if (!root.isConnected) return;
      jxFx('record');
      ov(
        `<div class="rn-card sv-card vl-ga"><small>${VL_VILLES[v].n}</small><h3>Ville éclairée !</h3><p class="rstars" id="gs">${starsH(n)}</p><p>${n === 3 ? 'Pas une seule plainte.' : n === 2 ? 'Une plainte. Sans elle, c’était trois étoiles.' : `${V.pm} plaintes. Moins de plaintes, plus d’étoiles.`}</p>
 <div class="sv-st"><span><b>${V.N.filter(q => q.ok && !VL_K[q.k].src).length}</b>lieux éclairés</span><span><b>${V.L.length}</b>câbles tirés</span><span><b>${dNum(Math.floor(V.kwh))}</b>kWh livrés</span></div>
 ${der ? '' : `<button class="btn y rn-go" id="g1">Ville suivante : ${VL_VILLES[v + 1].n}</button>`}<button class="btn" id="g2">Rejouer cette ville</button><button class="btn" id="g3">Continuer à la faire grandir</button><button class="btn" id="g4">Toutes les villes</button></div>`
      );
      fxConfetti(E('gs'), 60);
      if (!der) E('g1').onclick = () => go(() => vlGame(vlNeuf(Date.now() | 0, false, v + 1), back));
      E('g2').onclick = recommence;
      E('g3').onclick = () => {
        V.vi = null;
        V.pl = 0;
        ov('');
        G.st = 'jeu';
        jxMus('etincelles');
        plaintes();
        hud();
      };
      E('g4').onclick = () => go(back);
    }, 700);
  };
  const recommence = () => {
    record();
    jxMuffle(false);
    sv.g = null;
    save();
    go(() => vlGame(vlNeuf(Date.now() | 0, V.calme, V.vi), back));
  };
  const perdu = () => {
    G.st = 'mort';
    E('vt').hidden = true;
    G.D = null;
    choisit(null);
    jxMus(null);
    jxFx('mort');
    record();
    const N = 1 + G.rel;
    setTimeout(() => {
      if (!root.isConnected) return;
      ov(
        `<div class="rn-card sv-card sv-mort"><small>Jour ${V.j}, ${dNum(Math.floor(V.kwh))} kWh</small><h3>Trois plaintes</h3><p>Le maire t’attend. ${N > 1 ? `${N} bonnes réponses sans faute` : 'Une bonne réponse'}, et il en oublie deux.</p><button class="btn y rn-go" id="h1">La question</button><button class="btn" id="h3">Recommencer cette ville</button><button class="btn" id="h2">Arrêter là</button></div>`
      );
      E('h2').onclick = fin;
      E('h3').onclick = recommence;
      E('h1').onclick = () => {
        let k = 0;
        const pas = () => {
          const it = pick(runPool('tout'));
          ov(
            `<div class="rn-card sv-card"><h3>${N > 1 ? `Question ${k + 1} sur ${N}` : 'Le maire te demande'}</h3><div id="hex"></div><div id="hfb"></div></div>`
          );
          R[it.k](it, E('hex'), ok => {
            rec(it, ok);
            jxFx(ok ? 'juste' : 'faux');
            G.vues.push({ it, d: 'question du maire', ok });
            E('hfb').innerHTML =
              `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div>${ok ? `<button class="btn y" id="h1">${k + 1 >= N ? 'Reprendre le réseau' : 'Suivante'}</button>` : ''}`;
            if (!ok) {
              E('vo').querySelector('.sv-card h3').outerHTML = jxPerdu(
                Math.floor(V.kwh),
                rec0.k,
                ' kWh',
                `Mauvaise réponse : la partie s’arrête au jour ${V.j}.`,
                '<button class="btn y" id="h1">Voir mon résultat</button>'
              );
              E('h1').onclick = fin;
              return E('vo').scrollTo({ top: 0, behavior: 'smooth' });
            }
            E('h1').onclick = () => {
              if (++k < N) return pas();
              ov('');
              G.rel++;
              V.pl = 1;
              V.N.forEach(n => (n.p = 1));
              V.eu += 200;
              G.st = 'jeu';
              G.pz = true;
              plaintes();
              hud();
              jxMus('etincelles');
              conseil(
                '',
                'Tu as 200 € en plus. Le temps est arrêté : arrange ton réseau, puis relance en bas à droite.',
                12
              );
            };
            E('h1').scrollIntoView({ block: 'nearest' });
          });
        };
        pas();
      };
    }, 900);
  };
  const fin = () => {
    G.st = 'fin';
    record();
    range();
    bump(true, Math.min(30, 4 + V.j * 2));
    const k = Math.floor(V.kwh),
      r0 = !V.calme && V.vi == null && k > rec0.k;
    ov(`<div class="rn-card sv-card sv-fin"><small>${V.j} jour${V.j > 1 ? 's' : ''} de lumière</small><b class="sv-dist">${dNum(k)} kWh</b><p class="${r0 ? 'rec' : ''}">${V.vi != null ? `But : ${vlButX(V.vi).toLowerCase()}. Tu en étais à ${vlBut(V).a}.` : r0 ? `Nouveau record !${rec0.k ? ` L’ancien : ${dNum(rec0.k)} kWh en ${rec0.j} jours.` : ''}` : `Ton record : ${dNum(sv.best)} kWh, ${sv.jours} jours.`}</p>
 <div class="sv-st"><span><b>${V.N.filter(n => n.vu).length}</b>lieux éclairés</span><span><b>${V.L.length}</b>câbles tirés</span><span><b>${dNum(V.L.reduce((a, l) => a + l.m, 0))}</b>mètres</span></div>
 ${jeuSavoir()}<button class="btn y rn-go" id="h1">${ic('lire')} Recommencer</button><button class="btn" id="h2">Toutes les villes</button>${jxRevoir(G.vues)}</div>`);
    if (r0 && k > 200) {
      jxFx('record');
      fxConfetti(E('vo').querySelector('.sv-dist'), 60);
    }
    E('h1').onclick = recommence;
    E('h2').onclick = () => go(back);
  };
  E('vp').onclick = () => {
    if (G.st !== 'jeu') return;
    G.st = 'pause';
    jxMuffle(true);
    ov(
      `<div class="rn-card"><h3>Pause</h3><p>Jour ${V.j}, ${dNum(Math.floor(V.kwh))} kWh. Ta ville est gardée si tu quittes.</p><button class="btn y rn-go" id="h1">Reprendre</button><button class="btn" id="h3">Recommencer cette ville</button><div class="sv-2"><button class="btn" id="h2">Quitter</button>${jxBtn('hso')}</div><ul class="rn-help"><li><b>Glisse</b> d’un lieu à l’autre pour tirer un câble.</li><li><b>Touche</b> un câble pour le renforcer ou l’enlever : tu récupères ton argent.</li><li>En bas à droite : arrêter le temps, l’accélérer. Tu peux construire à l’arrêt.</li><li>Une <b>lune orange</b> : ce câble sera trop chargé ce soir.</li><li>Traverser la rivière coûte 90 € de plus.</li></ul></div>`
    );
    const re = () => (ov(''), (G.st = 'jeu'), jxMuffle(false));
    E('h1').onclick = re;
    E('h3').onclick = recommence;
    E('h2').onclick = () => {
      record();
      range();
      jxMus(null);
      go(back);
    };
    jxBtnBind(E('hso'), () => 'etincelles');
  };
  E('vco').onclick = () => !V.aplacer && G.st === 'jeu' && boutique(!G.bou);
  E('vv').onclick = () => {
    if (V.aplacer) return;
    boutique(false);
    // arrêt, normal, rapide
    if (G.pz) ((G.pz = false), (G.vit = 1));
    else if (G.vit === 1) G.vit = 2;
    else ((G.pz = true), (G.vit = 1));
    jxFx('tac');
    hud();
  };

  // ============================================================ avancer
  const evenement = e => {
    if (e.t === 'arrive') {
      jxFx('pling', 3 + (V.N.length % 7));
      if (e.n.k !== 'maison')
        conseil(
          'k' + e.n.k,
          {
            immeuble: 'Un immeuble : trois fois plus gourmand qu’une maison, surtout le soir.',
            lampes: 'Une place et ses lampadaires : ils ne consomment que la nuit.',
            atelier: 'Un atelier : beaucoup de courant, mais seulement en journée.',
            ecole: 'Une école : elle consomme quand le soleil brille.',
            boulanger: 'Une boulangerie : le four chauffe dès 4 heures du matin.',
            hopital: 'Un hôpital. Lui n’attend pas : donne-lui deux chemins.',
            stade: 'Un stade : rien de la journée, puis tous les projecteurs d’un coup.'
          }[e.n.k] || '',
          6
        );
    } else if (e.t === 'allume') {
      jxFx('cree');
      for (let i = 0; i < 9; i++) {
        const a = Math.random() * 6.283;
        G.parts.push({ x: e.n.x, y: e.n.y, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, t: 0, c: '#ffe27a' });
      }
    } else if (e.t === 'saute') {
      const a = vlN(V, e.l.a),
        b = vlN(V, e.l.b);
      jxFx('eclair');
      fxBuzz(40);
      pop((a.x + b.x) / 2, (a.y + b.y) / 2, 'Disjoncté !', '#ff9a86');
      conseil(
        'saute',
        'Trop de courant dans ce câble : il a disjoncté. Renforce-le, ou crée un deuxième chemin pour partager.'
      );
    } else if (e.t === 'poste') {
      jxFx('eclair');
      pop(e.n.x, e.n.y, 'Poste en sécurité !', '#ff9a86');
      conseil(
        'poste',
        'Le poste donne plus qu’il ne peut. Il t’en faut un deuxième, ou de quoi produire sur place.'
      );
    } else if (e.t === 'foudre') {
      const a = vlN(V, e.l.a),
        b = vlN(V, e.l.b);
      G.fl = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, t: 0, s: Math.random() };
      jxFx('eclair');
      fxBuzz([40, 30, 80]);
      pop(G.fl.x, G.fl.y, 'Foudre !', '#ffe14a');
    } else if (e.t === 'entretien') {
      pop(e.n.x, e.n.y, 'En entretien', '#ffe14a');
      jxFx('defaut');
    } else if (e.t === 'plainte') {
      jxFx('alerte');
      fxBuzz([30, 40, 30]);
      pop(e.n.x, e.n.y, 'Plainte !', '#ff9a86');
      plaintes();
      if (V.pl >= 3 && !V.calme) perdu();
    } else if (e.t === 'jour') matin();
  };
  const avance = dt => {
    G.t += dt;
    G.z += (vise() - G.z) * Math.min(1, dt * 1.6);
    const viv = (L, f) => {
      for (let i = L.length - 1; i >= 0; i--) if (!f(L[i])) L.splice(i, 1);
    };
    viv(G.pops, q => (q.t += dt) < 1.5);
    viv(G.parts, q => ((q.t += dt), (q.x += q.vx * dt), (q.y += q.vy * dt), q.t < 0.6));
    if (G.fl && (G.fl.t += dt) > 0.9) G.fl = null;
    if (G.st !== 'jeu' || G.pz || G.bou || V.aplacer) return;
    // pendant qu'on tire un câble, le temps ralentit
    vlPas(V, dt * G.vit * (G.D && G.D.bouge ? 0.45 : 1));
    for (const e of V.ev.splice(0)) if (G.st === 'jeu') evenement(e);
    if (V.gr) {
      const n = vlN(V, V.gr);
      V.gr = null;
      if (n) (pop(n.x, n.y, 'Elle s’agrandit !', '#9ef0b8'), jxFx('cree'));
    }
    // les lieux paient : une pièce s'envole de temps en temps
    const seuil = 9 + V.N.length * 0.9;
    for (const n of V.N) if (n.g > seuil) (pop(n.x, n.y, `+${Math.round(n.g)} €`, '#ffe14a', 15), (n.g = 0));
    if (V.vi != null && VL_VILLES[V.vi].but[0] === 'lieux' && vlBut(V).ok) return gagne();
    if ((G.pq = (G.pq || 0) - dt) <= 0) {
      G.pq = 0.7;
      vlPrevoir(V);
      if (V.h > 8 && V.h < 18 && V.L.some(l => l.pv > 1 && l.c < 0.05))
        conseil(
          'lune',
          'Une lune orange : ce câble tient maintenant, mais pas ce soir. Touche-le pour le renforcer.',
          8
        );
    }
    if ((G.hb = (G.hb || 0) - dt) <= 0) {
      G.hb = 0.25;
      hud();
      horloge();
      if (G.sel) {
        const s = G.sel;
        if (s.l && !V.L.includes(s.l)) choisit(null);
        else montre();
      }
      if (V.N.some(n => n.ali && !n.ok && !VL_K[n.k].src && n.p < 0.8))
        conseil(
          'volts',
          'Une lumière faiblit : la tension tombe avec la distance. Renforce la ligne, ou rapproche-la du poste.'
        );
    }
  };

  // ============================================================ dessiner
  const mel = (a, b, u) => {
    const p = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)),
      q = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
    return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * u)).join(',')})`;
  };
  const pales = (f, a, b, r, t) => {
    f.fillStyle = '#fff';
    f.strokeStyle = '#9fb0cc';
    f.lineWidth = r * 0.06;
    for (let i = 0; i < 3; i++) {
      f.save();
      f.translate(a, b);
      f.rotate(t + (i * 6.283) / 3);
      f.beginPath();
      f.moveTo(0, 0);
      f.quadraticCurveTo(r * 0.24, -r * 0.4, 0, -r);
      f.quadraticCurveTo(-r * 0.1, -r * 0.4, 0, 0);
      f.fill();
      f.stroke();
      f.restore();
    }
    f.fillStyle = '#5b6780';
    f.beginPath();
    f.arc(a, b, r * 0.13, 0, 6.283);
    f.fill();
  };
  const jauge = (f, a, b, e) => {
    for (let i = 0; i < 4; i++) {
      f.fillStyle = e > i / 4 + 0.02 ? (e < 0.3 ? '#ff7a2f' : '#43e88a') : '#3a4a78';
      f.beginPath();
      f.roundRect(a + 5, b + 35 - i * 10, 28, 7.5, 2);
      f.fill();
    }
  };
  /** Une couleur selon l'heure : plein jour, crépuscule, nuit. */
  const ciel = (j, c, n, u) => (u < 0.5 ? mel(j, c, u * 2) : mel(c, n, u * 2 - 1));
  const ARB = Array.from({ length: 54 }, (_, i) => [
    ((i * 137.5) % 760) - 380,
    ((i * 211.7) % 1180) - 590,
    7 + ((i * 13) % 7)
  ]);
  const lune = (a, b) => {
    x.fillStyle = '#14204a';
    x.strokeStyle = '#ff8a1f';
    x.lineWidth = 3;
    x.beginPath();
    x.arc(a, b, 11.5, 0, 6.283);
    x.fill();
    x.stroke();
    x.fillStyle = '#ffb45a';
    x.beginPath();
    x.arc(a, b, 6.4, 0.3, 4.4);
    x.arc(a + 3.6, b - 3, 5.6, 4, 0.7, true);
    x.fill();
  };
  /** Le temps qu'il fait, par-dessus la carte. */
  const ciel2 = () => {
    const k = V.me && V.me.k;
    if (k === 'orage' && V.me.h) {
      const u = aClamp(1.6 - Math.abs(V.h - V.me.h));
      if (u > 0) {
        x.fillStyle = `rgba(16,24,58,${0.38 * u})`;
        x.fillRect(0, 0, W, H);
        x.strokeStyle = `rgba(190,215,255,${0.5 * u})`;
        x.lineWidth = 1.6;
        x.beginPath();
        for (let i = 0; i < 70; i++) {
          const a = ((i * 97.3 + G.t * 60) % (W + 60)) - 30,
            b = (i * 53.7 + G.t * 620) % (H + 40);
          x.moveTo(a, b);
          x.lineTo(a - 4, b + 17);
        }
        x.stroke();
      }
    } else if (k === 'froid') {
      x.fillStyle = '#ffffffc0';
      for (let i = 0; i < 46; i++) {
        const b = (i * 71.9 + G.t * (22 + (i % 5) * 7)) % (H + 20);
        x.beginPath();
        x.arc(((i * 61.7) % W) + Math.sin(G.t * 0.8 + i) * 9, b, 1.5 + (i % 3) * 0.8, 0, 6.283);
        x.fill();
      }
    } else if (k === 'gris') {
      x.fillStyle = 'rgba(90,104,130,.16)';
      x.fillRect(0, 0, W, H);
    }
    if (G.fl) {
      const f = G.fl,
        a = EX(f.x),
        b = EY(f.y);
      if (!calme && f.t < 0.16)
        ((x.fillStyle = `rgba(255,255,255,${0.7 - f.t * 4})`), x.fillRect(0, 0, W, H));
      x.globalAlpha = Math.max(0, 1 - f.t / 0.9);
      for (const [w, c] of [
        [9, '#fff6b0'],
        [4, '#ffffff']
      ]) {
        x.strokeStyle = c;
        x.lineWidth = w;
        x.beginPath();
        x.moveTo(a + 40, -10);
        for (let i = 1; i < 6; i++)
          x.lineTo(a + 40 * (1 - i / 6) + (i % 2 ? 18 : -18), -10 + ((b + 10) * i) / 6);
        x.lineTo(a, b);
        x.stroke();
      }
      x.globalAlpha = 1;
    }
  };
  const dessine = () => {
    const n0 = nuit(),
      z = G.z;
    x.setTransform(d, 0, 0, d, 0, 0);
    x.fillStyle = ciel('#dbe8c8', '#9c8794', '#141d44', n0);
    x.fillRect(0, 0, W, H);
    x.lineCap = x.lineJoin = 'round';
    // rivière
    x.beginPath();
    for (let y = MY(-30); y < MY(H + 30); y += 14) x.lineTo(EX(vlRiv(V, y)), EY(y));
    x.lineWidth = V.riv.w * 2 * z + 8;
    x.strokeStyle = ciel('#f2edcf', '#b59a9c', '#1d2a58', n0);
    x.stroke();
    x.lineWidth = V.riv.w * 2 * z;
    x.strokeStyle = ciel('#8fcdea', '#7d8fc4', '#234a86', n0);
    x.stroke();
    // arbres
    x.fillStyle = ciel('#b6d29a', '#84727f', '#1b2a58', n0);
    for (const [a, b, r] of ARB) {
      if (Math.abs(a - vlRiv(V, b)) < V.riv.w + 12) continue;
      x.beginPath();
      x.arc(EX(a), EY(b), r * z, 0, 6.283);
      x.fill();
    }
    // câbles
    for (const l of V.L) {
      const a = vlN(V, l.a),
        b = vlN(V, l.b),
        x0 = EX(a.x),
        y0 = EY(a.y),
        x1 = EX(b.x),
        y1 = EY(b.y),
        ep = (l.g ? 9.5 : 5) * Math.max(0.8, z),
        q = Math.abs(l.i) / vlMax(l, V),
        viv = a.ali && b.ali && !l.hs,
        col = l.hs
          ? '#e53935'
          : !viv
            ? '#8b95ad'
            : l.c > 0.02 || q > 1
              ? '#f03a2e'
              : q > 0.8
                ? '#ff8a1f'
                : '#ffc51f';
      x.setLineDash([]);
      const tr = (w, c) => {
        x.lineWidth = w;
        x.strokeStyle = c;
        x.beginPath();
        x.moveTo(x0, y0);
        x.lineTo(x1, y1);
        x.stroke();
      };
      if (viv && n0 > 0.3) ((x.globalAlpha = 0.2 * n0), tr(ep * 4, col), (x.globalAlpha = 1));
      if (G.sel && G.sel.l === l) tr(ep + 13, '#ffffff');
      tr(ep + 5, '#14204a');
      if (l.hs) x.setLineDash([9, 9]);
      tr(ep, col);
      x.setLineDash([]);
      if (viv && l.c > 0.05) {
        // il chauffe : de plus en plus vite
        x.globalAlpha = (0.5 + 0.5 * Math.sin(G.t * (6 + l.c * 18))) * l.c;
        tr(ep + 9, '#ff5a3a');
        x.globalAlpha = 1;
      }
      const Lg = Math.hypot(x1 - x0, y1 - y0);
      if (viv && Math.abs(l.i) > 0.3) {
        const s = Math.sign(l.i),
          v = 14 + Math.min(1.3, q) * 74;
        l._o = ((l._o || 0) + (G.pz || G.st !== 'jeu' ? 0 : v * 0.016 * G.vit)) % 24;
        x.fillStyle = '#fff';
        for (let u = s > 0 ? l._o : 24 - l._o; u < Lg; u += 24) {
          x.beginPath();
          x.arc(x0 + ((x1 - x0) * u) / Lg, y0 + ((y1 - y0) * u) / Lg, l.g ? 2.8 : 1.9, 0, 6.283);
          x.fill();
        }
      }
      if (l.hs) {
        const mx = (x0 + x1) / 2,
          my = (y0 + y1) / 2;
        x.fillStyle = '#e53935';
        x.strokeStyle = '#fff';
        x.lineWidth = 3;
        x.beginPath();
        x.arc(mx, my, 12, 0, 6.283);
        x.fill();
        x.stroke();
        x.beginPath();
        x.moveTo(mx - 4, my - 4);
        x.lineTo(mx + 4, my + 4);
        x.moveTo(mx + 4, my - 4);
        x.lineTo(mx - 4, my + 4);
        x.stroke();
      }
    }
    // la lune : trop chargé ce soir
    if (V.h > 6 && V.h < 18.5)
      for (const l of V.L)
        if (l.pv > 1 && !l.hs && l.c < 0.05) {
          const a = vlN(V, l.a),
            b = vlN(V, l.b);
          lune((EX(a.x) + EX(b.x)) / 2, (EY(a.y) + EY(b.y)) / 2);
        }
    // le câble qu'on tire
    const D = G.D;
    if (D && D.bouge) {
      const a = D.n,
        X1 = D.but ? EX(D.but.x) : D.x,
        Y1 = D.but ? EY(D.but.y) : D.y,
        m = D.but || { x: MX(D.x), y: MY(D.y) },
        c = vlCout(V, a, m),
        ok = c <= V.eu;
      for (const [w, col] of [
        [11, '#14204a'],
        [6, ok ? '#fff' : '#ff6a5a']
      ]) {
        x.lineWidth = w;
        x.strokeStyle = col;
        x.setLineDash(D.but ? [] : [12, 10]);
        x.beginPath();
        x.moveTo(EX(a.x), EY(a.y));
        x.lineTo(X1, Y1);
        x.stroke();
      }
      x.setLineDash([]);
      const t = `${c} €`,
        lx = Math.max(44, Math.min(W - 44, D.x)),
        ly = Math.max(top + 18, D.y - 62);
      x.font = '800 18px Nunito, sans-serif';
      x.textAlign = 'center';
      x.fillStyle = ok ? '#14204a' : '#c62828';
      x.beginPath();
      x.roundRect(lx - 38, ly - 17, 76, 34, 12);
      x.fill();
      x.fillStyle = '#fff';
      x.fillText(t, lx, ly + 6);
    }
    // les lieux
    const S0 = tN();
    for (const n of V.N) {
      const a = EX(n.x),
        b = EY(n.y),
        K = VL_K[n.k],
        ne = Math.min(1, (V.t - n.ne) / 0.5 + (V.t < 0.4 ? 1 : 0)),
        s = S0 * (n.k === 'poste' ? 1.12 : 1) * (ne < 1 ? 0.3 + ne * 0.7 : 1),
        lum = K.src ? 1 : n.ali ? aClamp((n.u - 176) / 42) : 0;
      if ((D && (D.n === n || D.but === n)) || (G.sel && G.sel.n === n)) {
        x.fillStyle = '#ffffffb0';
        x.beginPath();
        x.arc(a, b, s * 0.68, 0, 6.283);
        x.fill();
      }
      if (lum && n0 > 0.2 && !K.src) {
        const g = x.createRadialGradient(a, b, 0, a, b, s * 1.15);
        g.addColorStop(0, `rgba(255,220,110,${0.42 * lum * n0})`);
        g.addColorStop(1, 'rgba(255,220,110,0)');
        x.fillStyle = g;
        x.fillRect(a - s * 1.2, b - s * 1.2, s * 2.4, s * 2.4);
      }
      x.drawImage(SP[n.k][0], a - s / 2, b - s / 2, s, s);
      if (lum) {
        x.globalAlpha = lum;
        x.drawImage(SP[n.k][1], a - s / 2, b - s / 2, s, s);
        x.globalAlpha = 1;
      }
      if (n.k === 'eolienne') pales(x, a, b - s * 0.17, s * 0.42, G.t * (n.ali ? 0.6 + V.vent * 4 : 0));
      if (n.k === 'batterie') {
        x.save();
        x.translate(a - s / 2, b - s / 2);
        x.scale(s / 64, s / 64);
        jauge(x, 13, 11, n.e);
        x.restore();
      }
      if (n.k === 'poste') {
        // sa charge, tout autour
        const q = aClamp(n.i / vlPMax(V));
        x.lineWidth = 5;
        x.strokeStyle = '#14204a55';
        x.beginPath();
        x.arc(a, b, s * 0.62, 0, 6.283);
        x.stroke();
        x.strokeStyle = n.hs || q > 0.98 ? '#f03a2e' : q > 0.8 ? '#ff8a1f' : '#2fae63';
        x.beginPath();
        x.arc(a, b, s * 0.62, -1.57, -1.57 + 6.283 * (n.hs ? 1 : q));
        x.stroke();
        if (n.pv > 1 && !n.hs && V.h > 6 && V.h < 18.5) lune(a + s * 0.52, b - s * 0.52);
      } else if (!K.src && n.p < 0.985) {
        const c = n.p > 0.55 ? '#ffb020' : '#f03a2e',
          b2 = b - s * 0.74,
          r = 11 + (n.p < 0.45 && !calme ? Math.sin(G.t * 10) * 1.6 : 0);
        x.fillStyle = '#fff';
        x.beginPath();
        x.arc(a, b2, r + 3, 0, 6.283);
        x.fill();
        x.fillStyle = c;
        x.beginPath();
        x.moveTo(a, b2);
        x.arc(a, b2, r, -1.57, -1.57 + 6.283 * n.p);
        x.closePath();
        x.fill();
      }
    }
    if (V.aplacer) {
      const [a, b] = G.gh || [cx(), cy()],
        ok = vlLibre(V, MX(a), MY(b), 46);
      if (G.gh) {
        x.globalAlpha = 0.85;
        x.fillStyle = ok ? '#2fae6366' : '#e5393566';
        x.beginPath();
        x.arc(a, b - 0, S0 * 0.9, 0, 6.283);
        x.fill();
        x.drawImage(SP[V.aplacer][1], a - S0 / 2, b - S0 / 2, S0, S0);
        x.globalAlpha = 1;
      }
    }
    ciel2();
    for (const q of G.parts) {
      x.globalAlpha = 1 - q.t / 0.6;
      x.fillStyle = q.c;
      x.beginPath();
      x.arc(EX(q.x), EY(q.y), 3.4, 0, 6.283);
      x.fill();
    }
    x.textAlign = 'center';
    for (const q of G.pops) {
      x.globalAlpha = Math.min(1, (1.5 - q.t) / 0.4);
      x.font = `800 ${q.p || 20}px 'Bricolage Grotesque', Nunito, sans-serif`;
      x.lineWidth = 5;
      x.strokeStyle = '#0a1230';
      const a = Math.max(70, Math.min(W - 70, EX(q.x))),
        b = EY(q.y) - 30 - q.t * 20;
      x.strokeText(q.s, a, b);
      x.fillStyle = q.c;
      x.fillText(q.s, a, b);
    }
    x.globalAlpha = 1;
    // premier geste : une main montre le chemin
    if (!V.L.length && !sv.tu.un && !D && G.st === 'jeu') {
      const p = V.N[0],
        m = V.N.filter(n => n.k === 'maison').sort((a, b) => vlLong(V, p, a) - vlLong(V, p, b))[0];
      if (m) {
        const u = (G.t % 2.2) / 1.5,
          e = u > 1 ? 1 : u * u * (3 - 2 * u),
          a = EX(p.x + (m.x - p.x) * e),
          b = EY(p.y + (m.y - p.y) * e);
        x.globalAlpha = u > 1.2 ? 0.2 : 0.95;
        x.lineWidth = 5;
        x.strokeStyle = '#14204a';
        x.setLineDash([9, 9]);
        x.beginPath();
        x.moveTo(EX(p.x), EY(p.y));
        x.lineTo(a, b);
        x.stroke();
        x.setLineDash([]);
        x.fillStyle = '#fff';
        x.beginPath();
        x.arc(a, b, 15, 0, 6.283);
        x.fill();
        x.stroke();
        x.globalAlpha = 1;
      }
    }
  };
  let last = 0;
  const boucle = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      clearTimeout(tt);
      if (VL === G) VL = null;
      return;
    }
    requestAnimationFrame(boucle);
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (document.hidden) return;
    avance(dt);
    dessine();
  };
  SP = vlSprites(Math.round(56 * 2.5));
  const ro = new ResizeObserver(taille);
  taille();
  ro.observe(root);
  hud();
  plaintes();
  horloge();
  jxMus('etincelles');
  document.addEventListener('visibilitychange', function f() {
    if (!root.isConnected) return document.removeEventListener('visibilitychange', f);
    if (document.hidden && G.st === 'jeu') range();
  });
  if (V.aplacer) vlRend(V); // achat en cours au moment de quitter : on rend l'argent
  hud();
  if (V.vi != null && V.t < 1) {
    const c = VL_VILLES[V.vi];
    G.st = 'intro';
    ov(
      `<div class="rn-card vl-in"><small>Ville ${V.vi + 1}</small><h3>${c.n}</h3><p>${c.x}</p><div class="vl-ob"><small>But</small><b>${vlButX(V.vi)}</b></div><button class="btn y rn-go" id="i1">${ic('lire')} C’est parti</button></div>`
    );
    E('i1').onclick = () => {
      jxWake();
      ov('');
      G.st = 'jeu';
      if (!V.L.length && !sv.tu.un) conseil('', 'Glisse le doigt du poste jaune jusqu’à une maison.', 14);
    };
  } else if (!V.L.length) conseil('', 'Glisse le doigt du poste jaune jusqu’à une maison.', 12);
  requestAnimationFrame(boucle);
}
IC.bell2 = '<path d="M5 17h14l-1.8-2.6V10a5.2 5.2 0 0 0-10.4 0v4.4zM10 20a2 2 0 0 0 4 0"/>';

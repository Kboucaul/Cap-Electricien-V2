/**
 * Son des jeux de l'espace Détente
 *
 * jxMus('survolte' | 'boss' | 'cables' | 'vol' | 'etincelles' | 'hertz' | null) : musique enregistrée, en boucle, chargée à la demande ;
 * jxFx(nom, n) : bruitages synthétisés (Web Audio). Réglage commun aux jeux : S.jxSon (activé par défaut, bouton dans chaque jeu).
 */

const JXS = { ac: null, out: null, mus: null, lp: null, th: null, noise: null };
const jxOn = () => S.jxSon !== false;
/** À appeler dans un geste de l'utilisateur : le navigateur refuse le son sinon. */
function jxWake() {
  if (!jxOn()) return null;
  try {
    if (!JXS.ac) {
      const ac = (JXS.ac = new (window.AudioContext || window.webkitAudioContext)()),
        cp = ac.createDynamicsCompressor();
      JXS.out = ac.createGain();
      JXS.out.gain.value = 0.8;
      JXS.mus = ac.createGain();
      JXS.mus.gain.value = 1;
      JXS.lp = ac.createBiquadFilter();
      JXS.lp.type = 'lowpass';
      JXS.lp.frequency.value = 19000;
      JXS.mus.connect(JXS.lp).connect(JXS.out).connect(cp).connect(ac.destination);
      const b = (JXS.noise = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate)),
        d = b.getChannelData(0);
      for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    }
    if (JXS.ac.state !== 'running') JXS.ac.resume();
  } catch (e) {
    JXS.ac = null;
  }
  return JXS.ac;
}
const jxHz = n => 55 * Math.pow(2, n / 12); // demi-tons au-dessus du la 1
function jxTone(f, t, d, o = {}) {
  const ac = JXS.ac,
    os = ac.createOscillator(),
    g = ac.createGain(),
    v = o.v || 0.12;
  os.type = o.w || 'square';
  os.frequency.setValueAtTime(f, t);
  if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || d));
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(v, t + (o.a || 0.006));
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  os.connect(g).connect(o.bus || JXS.out);
  os.start(t);
  os.stop(t + d + 0.03);
}
function jxNoise(t, d, o = {}) {
  const ac = JXS.ac,
    s = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain();
  s.buffer = JXS.noise;
  f.type = o.ty || 'highpass';
  f.frequency.setValueAtTime(o.f || 6000, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d);
  g.gain.setValueAtTime(o.v || 0.1, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f)
    .connect(g)
    .connect(o.bus || JXS.out);
  s.start(t, Math.random() * 0.2, d + 0.05);
}

// ---------- musiques ----------
// Morceaux originaux enregistrés dans sons/ (fabriqués par outils/musique.py). La boucle utile commence après
// une petite marge et dure un nombre entier de mesures : [mesures, tempo, volume].
const JX_MUS = {
  survolte: [48, 124, 0.62],
  boss: [32, 152, 0.62],
  cables: [32, 98, 0.62],
  vol: [40, 112, 0.6],
  etincelles: [32, 88, 0.55],
  hertz: [40, 120, 0.62]
};
const JX_BUF = {}; // morceaux décodés
let JX_SRC = null; // { s: source, g: volume, k: nom }
function jxCharge(k) {
  if (JX_BUF[k]) return JX_BUF[k];
  return (JX_BUF[k] = fetch((VENTE ? '../' : '') + 'sons/' + k + '.mp3')
    .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    // forme à rappels : la seule comprise par les anciens Safari
    .then(b => new Promise((ok, ko) => JXS.ac.decodeAudioData(b, ok, ko)))
    .catch(e => {
      delete JX_BUF[k];
      throw e;
    }));
}
/** Lance une musique en boucle (fondu enchaîné avec la précédente), ou l'arrête avec null. */
function jxMus(k) {
  JXS.th = k;
  const fin = d => {
    if (!JX_SRC) return;
    const { s, g } = JX_SRC,
      t = JXS.ac.currentTime;
    JX_SRC = null;
    g.gain.cancelScheduledValues(t);
    g.gain.setTargetAtTime(0, t, d / 3);
    try {
      s.stop(t + d * 1.6);
    } catch (e) {}
  };
  if (!k || !jxWake()) return JXS.ac && fin(0.5);
  if (JX_SRC && JX_SRC.k === k) return jxVol(1);
  jxMuffle(false);
  const p = jxCharge(k);
  // une seule musique d'avance en mémoire : elles pèsent lourd une fois décodées
  p.then(
    buf => {
      if (JXS.th !== k || !JXS.ac) return;
      fin(0.35);
      const [mes, bpm, v] = JX_MUS[k],
        s = JXS.ac.createBufferSource(),
        g = JXS.ac.createGain(),
        t = JXS.ac.currentTime;
      s.buffer = buf;
      s.loop = true;
      s.loopStart = 0.12;
      s.loopEnd = 0.12 + (mes * 240) / bpm;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + 0.25);
      s.connect(g).connect(JXS.mus);
      JXS.mus.gain.cancelScheduledValues(t);
      JXS.mus.gain.setValueAtTime(1, t);
      s.start(t, 0.12);
      JX_SRC = { s, g, k, t0: t };
      for (const q in JX_BUF)
        if (q !== k && !(k === 'survolte' && q === 'boss') && !(k === 'boss' && q === 'survolte'))
          delete JX_BUF[q];
    },
    () => {} // hors ligne avant la première écoute : on joue sans musique
  );
}
/** Accélère la musique (elle monte aussi d'un ton, façon manège). */
function jxVite(r = 1) {
  if (JX_SRC) JX_SRC.s.playbackRate.setTargetAtTime(r, JXS.ac.currentTime, 0.08);
}
/** Étouffe la musique (pause, tunnel, question) ou la rouvre. */
function jxMuffle(on, f = 480) {
  if (JXS.ac) JXS.lp.frequency.setTargetAtTime(on ? f : 19000, JXS.ac.currentTime, 0.12);
}
function jxVol(v) {
  if (JXS.ac) JXS.mus.gain.setTargetAtTime(v, JXS.ac.currentTime, 0.15);
}

// ---------- bruitages ----------
const JX_G = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
function jxFx(k, n = 0) {
  if (!jxOn() || !jxWake() || JXS.ac.state === 'closed') return;
  const t = JXS.ac.currentTime + 0.005;
  try {
    if (k === 'piece') jxTone(jxHz(48 + JX_G[Math.min(10, n)]), t, 0.09, { w: 'triangle', v: 0.14 });
    else if (k === 'saut') jxTone(260, t, 0.17, { w: 'triangle', to: 620, v: 0.18 });
    else if (k === 'atter') jxNoise(t, 0.06, { ty: 'lowpass', f: 700, v: 0.22 });
    else if (k === 'glisse') jxNoise(t, 0.26, { ty: 'bandpass', f: 2600, to: 700, v: 0.2 });
    else if (k === 'aile') {
      jxNoise(t, 0.1, { ty: 'bandpass', f: 700, to: 1900, v: 0.16 });
      jxTone(330, t, 0.1, { w: 'sine', to: 520, v: 0.09 });
    } else if (k === 'couloir') jxNoise(t, 0.07, { ty: 'bandpass', f: 1400, to: 3000, v: 0.09 });
    else if (k === 'choc') {
      jxNoise(t, 0.3, { ty: 'lowpass', f: 3000, to: 300, v: 0.42 });
      jxTone(320, t, 0.34, { w: 'sawtooth', to: 55, v: 0.24 });
      for (let i = 0; i < 6; i++) jxTone(1400 + Math.random() * 1800, t + i * 0.035, 0.03, { v: 0.06 });
    } else if (k === 'eclair') {
      jxNoise(t, 0.35, { ty: 'highpass', f: 1200, v: 0.3 });
      jxTone(95, t, 0.4, { w: 'sawtooth', to: 40, v: 0.3 });
    } else if (k === 'alerte') [0, 0.12].forEach(a => jxTone(880, t + a, 0.08, { w: 'square', v: 0.07 }));
    else if (k === 'cadeau')
      [0, 4, 7, 12, 16].forEach((x, i) => jxTone(jxHz(48 + x), t + i * 0.05, 0.16, { w: 'square', v: 0.07 }));
    else if (k === 'question')
      [0, 7].forEach((x, i) => jxTone(jxHz(43 + x), t + i * 0.09, 0.2, { w: 'triangle', v: 0.2 }));
    else if (k === 'juste')
      [0, 4, 7, 12].forEach((x, i) => jxTone(jxHz(48 + x), t + i * 0.055, 0.22, { w: 'triangle', v: 0.2 }));
    else if (k === 'faux')
      [0, -4].forEach((x, i) => jxTone(jxHz(27 + x), t + i * 0.13, 0.26, { w: 'sawtooth', v: 0.14 }));
    else if (k === 'survolte') {
      jxTone(110, t, 0.75, { w: 'sawtooth', to: 1760, v: 0.17 });
      jxNoise(t, 0.7, { ty: 'bandpass', f: 400, to: 7000, v: 0.2 });
      [0, 7, 12, 19, 24].forEach((x, i) => jxTone(jxHz(36 + x), t + 0.3 + i * 0.06, 0.3, { v: 0.06 }));
    } else if (k === 'casse') {
      jxNoise(t, 0.2, { ty: 'bandpass', f: 900, v: 0.34 });
      jxTone(180, t, 0.14, { w: 'square', to: 70, v: 0.12 });
    } else if (k === 'mort') {
      jxTone(500, t, 1.1, { w: 'sawtooth', to: 40, v: 0.2 });
      for (let i = 0; i < 14; i++) jxTone(700 + Math.random() * 2600, t + i * 0.05, 0.04, { v: 0.07 });
    } else if (k === 'record')
      [0, 4, 7, 12, 7, 12, 16].forEach((x, i) =>
        jxTone(jxHz(39 + x), t + i * 0.1, 0.28, { w: 'square', v: 0.08 })
      );
    else if (k === 'tac') jxTone(300, t, 0.045, { w: 'triangle', v: 0.13 });
    else if (k === 'tourne') jxTone(420, t, 0.06, { w: 'triangle', to: 640, v: 0.13 });
    else if (k === 'pose') {
      jxNoise(t, 0.07, { ty: 'lowpass', f: 900, v: 0.3 });
      jxTone(150, t, 0.09, { w: 'sine', to: 80, v: 0.3 });
    } else if (k === 'coupe')
      [0, 4, 7].forEach((x, i) =>
        jxTone(jxHz(41 + x + JX_G[Math.min(8, n)]), t + i * 0.045, 0.2, { w: 'square', v: 0.08 })
      );
    else if (k === 'defaut') {
      jxTone(900, t, 0.2, { w: 'square', to: 180, v: 0.08 });
      jxNoise(t, 0.12, { f: 3000, v: 0.12 });
    } else if (k === 'pling') {
      const f = jxHz(48 + JX_G[n % 7] + 12 * Math.floor(n / 7));
      jxTone(f, t, 0.32, { w: 'sine', v: 0.13 });
      jxTone(f * 2.76, t, 0.12, { w: 'sine', v: 0.04 });
    } else if (k === 'perle') {
      const f = jxHz(48 + [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24, 27, 29, 31, 34, 36, 39][Math.min(16, n)]);
      jxTone(f, t, 0.16, { w: 'triangle', v: 0.09 });
    } else if (k === 'hop') {
      jxTone(300, t, 0.09, { w: 'sine', to: 760, v: 0.11 });
    } else if (k === 'cree') {
      jxTone(jxHz(43), t, 0.16, { w: 'triangle', to: jxHz(60), v: 0.15 });
      jxTone(jxHz(67), t + 0.1, 0.3, { w: 'sine', v: 0.09 });
    } else if (k === 'zip') {
      jxNoise(t, 0.26, { ty: 'bandpass', f: 900, to: 5200, v: 0.24 });
      jxTone(180, t, 0.24, { w: 'sawtooth', to: 1400, v: 0.08 });
    } else if (k === 'boum') {
      jxNoise(t, 0.4, { ty: 'lowpass', f: 1800, to: 120, v: 0.5 });
      jxTone(130, t, 0.42, { w: 'sine', to: 38, v: 0.42 });
    } else if (k === 'luciole') {
      for (let i = 0; i < 7; i++)
        jxTone(520 + i * 70 + (i % 2) * 120, t + i * 0.055, 0.07, { w: 'triangle', v: 0.07 });
    } else if (k === 'oh') jxTone(jxHz(36), t, 0.4, { w: 'sine', to: jxHz(48), v: 0.12 });
  } catch (e) {}
}
/** Bouton son commun : à placer avec jxBtn(), à brancher avec jxBtnBind(el, après). */
IC.son = '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>';
IC.muet = '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 10l4 4M21 10l-4 4"/>';
const jxBtn = id =>
  `<button class="jx-son" id="${id}" aria-label="${jxOn() ? 'Couper le son' : 'Mettre le son'}">${ic(jxOn() ? 'son' : 'muet')}</button>`;
function jxBtnBind(el, th) {
  if (!el) return;
  el.onclick = e => {
    e.stopPropagation();
    S.jxSon = !jxOn();
    save();
    el.innerHTML = ic(jxOn() ? 'son' : 'muet');
    el.setAttribute('aria-label', jxOn() ? 'Couper le son' : 'Mettre le son');
    if (jxOn()) {
      jxMus(th());
      jxFx('juste');
    } else jxMus(null);
  };
}
// l'application passe en arrière-plan : tout se tait, et reprend au retour
document.addEventListener('visibilitychange', () => {
  if (!JXS.ac) return;
  if (document.hidden) JXS.ac.suspend();
  else if (jxOn()) JXS.ac.resume();
});

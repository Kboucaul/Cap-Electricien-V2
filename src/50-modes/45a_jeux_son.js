/**
 * Son des jeux de l'espace Détente
 *
 * Tout est synthétisé (Web Audio), aucun fichier. jxMus('course' | 'cables' | null) : musique en boucle ;
 * jxFx(nom, n) : bruitages. Réglage commun aux jeux : S.jxSon (activé par défaut, bouton dans chaque jeu).
 */

const JXS = { ac: null, out: null, mus: null, lp: null, th: null, i: 0, t: 0, iv: 0, speed: 1, noise: null };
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
      JXS.mus.gain.value = 0.42;
      JXS.lp = ac.createBiquadFilter();
      JXS.lp.type = 'lowpass';
      JXS.lp.frequency.value = 9000;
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

// ---------- musiques : un pas = une double croche ----------
const JX_TH = {
  // la mineur, fa, do, sol : basse sautillante, arpège, batterie droite
  course: {
    bpm: 136,
    pas(i, t, b) {
      const mes = Math.floor(i / 16) % 8,
        k = i % 16,
        ch = [0, 0, -4, -4, 3, 3, -2, -2][mes],
        min = ch === 0,
        tri = min ? [0, 3, 7, 12] : [0, 4, 7, 12],
        full = i >= 64;
      if (k % 4 === 0) jxTone(150, t, 0.16, { w: 'sine', to: 42, v: 0.5, bus: b });
      if (k % 8 === 4) jxNoise(t, 0.12, { ty: 'bandpass', f: 1800, v: 0.24, bus: b });
      if (k % 2 === 0)
        jxNoise(t, k % 4 === 2 ? 0.07 : 0.03, { f: 8000, v: k % 4 === 2 ? 0.1 : 0.05, bus: b });
      if ([0, 3, 6, 8, 11, 14].includes(k))
        jxTone(jxHz(ch + (k === 6 || k === 14 ? 12 : 0)), t, 0.17, { w: 'sawtooth', v: 0.2, bus: b });
      const a = tri[[0, 2, 1, 3, 2, 1, 3, 2][k % 8]] + ch + 36;
      if (full || k % 2 === 0) jxTone(jxHz(a), t, 0.1, { w: 'square', v: 0.045, bus: b });
      if (full && i % 256 >= 128) {
        const mel = [
          [0, 15],
          [6, 14],
          [8, 12],
          [12, 7]
        ].find(x => x[0] === k);
        if (mel)
          jxTone(jxHz(mel[1] + (mes % 4 === 3 ? 2 : 0) + 24 + 12), t, 0.34, {
            w: 'triangle',
            v: 0.13,
            bus: b
          });
      }
    }
  },
  // do majeur, plus rond et plus posé
  cables: {
    bpm: 104,
    pas(i, t, b) {
      const mes = Math.floor(i / 16) % 8,
        k = i % 16,
        r = [3, 3, 0, 0, 8, 8, 10, 10][mes],
        tri = r === 0 ? [0, 3, 7] : [0, 4, 7];
      if (k === 0 || k === 10) jxTone(120, t, 0.18, { w: 'sine', to: 45, v: 0.42, bus: b });
      if (k === 8) jxNoise(t, 0.1, { ty: 'bandpass', f: 1500, v: 0.15, bus: b });
      if (k % 4 === 2) jxNoise(t, 0.04, { f: 9000, v: 0.06, bus: b });
      if ([0, 6, 8, 14].includes(k))
        jxTone(jxHz(r + (k === 14 ? 7 : 0)), t, 0.28, { w: 'triangle', v: 0.3, bus: b });
      if ([2, 5, 10, 13].includes(k))
        tri.forEach(n => jxTone(jxHz(r + n + 24), t, 0.12, { w: 'triangle', v: 0.055, bus: b }));
      const M = [
        [0, 7, 3, 7, 6, 12, 10, 11],
        [0, 7, 4, 4, 8, 2],
        [0, 7, 3, 10, 6, 12, 10, 10],
        [0, 7, 6, 3, 12, 2]
      ][mes % 4];
      if (i % 256 >= 64)
        for (let q = 0; q < M.length; q += 2)
          if (M[q] === k) jxTone(jxHz(3 + M[q + 1] + 24), t, 0.26, { w: 'square', v: 0.04, bus: b });
    }
  }
};
function jxMus(name) {
  clearInterval(JXS.iv);
  JXS.iv = 0;
  JXS.th = null;
  if (!name || !jxWake()) return;
  const th = (JXS.th = JX_TH[name]);
  JXS.i = 0;
  JXS.t = JXS.ac.currentTime + 0.06;
  JXS.speed = 1;
  JXS.mus.gain.cancelScheduledValues(JXS.ac.currentTime);
  JXS.mus.gain.setValueAtTime(0.42, JXS.ac.currentTime);
  jxMuffle(false);
  JXS.iv = setInterval(() => {
    const ac = JXS.ac;
    if (!ac || document.hidden || ac.state !== 'running')
      return void (JXS.t = Math.max(JXS.t, ac ? ac.currentTime + 0.05 : 0));
    if (JXS.t < ac.currentTime) JXS.t = ac.currentTime + 0.04;
    while (JXS.t < ac.currentTime + 0.16) {
      th.pas(JXS.i++, JXS.t, JXS.mus);
      JXS.t += 15 / (th.bpm * JXS.speed);
    }
  }, 45);
}
/** Étouffe la musique (pause, tunnel) ou la rouvre. */
function jxMuffle(on, f = 480) {
  if (JXS.ac) JXS.lp.frequency.setTargetAtTime(on ? f : 9000, JXS.ac.currentTime, 0.12);
}
function jxVol(v) {
  if (JXS.ac) JXS.mus.gain.setTargetAtTime(v * 0.42, JXS.ac.currentTime, 0.15);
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
    else if (k === 'couloir') jxNoise(t, 0.07, { ty: 'bandpass', f: 1400, to: 3000, v: 0.09 });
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

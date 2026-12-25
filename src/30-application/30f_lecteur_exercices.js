/**
 * Lecteur d'exercices
 *
 * Enchaîne une série d'exercices, affiche la correction et met à jour la progression.
 * Habillage : barre de progression en pastilles, série de bonnes réponses, confettis, +XP qui s'envole,
 * vibration et petit son (si activé), bouton « Suivant » toujours sous le pouce, raccourcis clavier
 * (1-4 ou A-D, V / F, Entrée) et écran de score animé avec la revue des réponses.
 */

const BRAVO = [
  'Bravo !',
  'Excellent !',
  'Bien branché !',
  'Le courant passe !',
  'Parfait !',
  'Nickel !',
  'Impeccable !'
];
const OUPS = [
  'Pas tout à fait…',
  'Presque !',
  'Attention au piège :',
  'On corrige ensemble :',
  'Raté, mais ça va rentrer :'
];
const SERIE = [
  '',
  '',
  'Deux d’affilée !',
  'Trois d’affilée !',
  'En feu !',
  'Inarrêtable !',
  'Courant continu !'
];

// ---------- effets : confettis, sons, vibrations ----------
const FX_CALM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function fxConfetti(from, n = 26) {
  if (FX_CALM() || !from) return;
  const r = from.getBoundingClientRect();
  const box = document.createElement('div');
  box.className = 'confetti';
  const cols = ['#ffcf1a', '#2e9d3a', '#2457c5', '#e65100', '#00838f', '#d23a3a'];
  for (let k = 0; k < n; k++) {
    const p = document.createElement('i');
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
    const v = 140 + Math.random() * 220;
    p.style.cssText = `left:${r.left + r.width / 2 + (Math.random() - 0.5) * r.width * 0.5}px;top:${r.top + Math.min(r.height, 220) * 0.35}px;--x:${Math.cos(a) * v}px;--y:${Math.sin(a) * v}px;--r:${(Math.random() - 0.5) * 900}deg;background:${cols[k % cols.length]};animation-delay:${Math.random() * 80}ms;${Math.random() < 0.4 ? 'border-radius:50%;' : ''}`;
    box.append(p);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 1400);
}
function fxFloat(el, txt, cls = '') {
  if (!el) return;
  const r = el.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'xpfloat ' + cls;
  f.textContent = txt;
  f.style.left = Math.min(innerWidth - 60, r.right - 50) + 'px';
  f.style.top = r.top - 6 + 'px';
  document.body.append(f);
  setTimeout(() => f.remove(), 1200);
}
let FX_AC = null;
function fxSound(kind) {
  if (!S.snd) return;
  try {
    FX_AC = FX_AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = FX_AC.currentTime;
    const tone = (f, d, at = 0, type = 'sine', vol = 0.13) => {
      const o = FX_AC.createOscillator(),
        g = FX_AC.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t + at);
      g.gain.setValueAtTime(0.0001, t + at);
      g.gain.exponentialRampToValueAtTime(vol, t + at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + at + d);
      o.connect(g).connect(FX_AC.destination);
      o.start(t + at);
      o.stop(t + at + d + 0.02);
    };
    if (kind === 'ok') {
      tone(660, 0.14);
      tone(990, 0.22, 0.08);
    } else if (kind === 'ko') {
      tone(220, 0.22, 0, 'triangle', 0.12);
      tone(165, 0.28, 0.1, 'triangle', 0.1);
    } else if (kind === 'win') [523, 659, 784, 1047].forEach((f, k) => tone(f, 0.25, k * 0.09));
    else if (kind === 'tick') tone(880, 0.05, 0, 'sine', 0.06);
    else if (kind === 'ring')
      [0, 0.18, 0.6, 0.78].forEach(at => {
        tone(1180, 0.14, at, 'sine', 0.07);
        tone(940, 0.14, at + 0.07, 'sine', 0.05);
      });
    else if (kind === 'pop') tone(620, 0.07, 0, 'sine', 0.05);
    else if (kind === 'hang') [0, 0.32, 0.64].forEach(at => tone(440, 0.2, at, 'sine', 0.07));
    else if (kind === 'stamp') tone(110, 0.12, 0, 'square', 0.08);
  } catch (e) {}
}
const fxBuzz = p => {
  try {
    if (navigator.vibrate && !FX_CALM()) navigator.vibrate(p);
  } catch (e) {}
};
// retour visuel, sonore et tactile d'une réponse (utilisé aussi par l'Ascension, le Cerveau, les ateliers)
function fxAnswer(card, ok, conf = true) {
  if (card) {
    card.classList.add('pcard');
    card.classList.remove('enter', 'good', 'bad');
    void card.offsetWidth;
    card.classList.add(ok ? 'good' : 'bad');
  }
  if (ok) {
    if (conf) fxConfetti(card, 18);
    fxSound('ok');
    fxBuzz(25);
  } else {
    fxSound('ko');
    fxBuzz([40, 60, 40]);
  }
}
// compte qui monte de 0 à n
function fxCount(el, n, ms = 700, fmt = v => v) {
  if (!el) return;
  if (FX_CALM()) return (el.textContent = fmt(n));
  const t0 = performance.now();
  const f = now => {
    const k = Math.min(1, (now - t0) / ms);
    el.textContent = fmt(Math.round(n * (1 - Math.pow(1 - k, 3))));
    if (k < 1 && el.isConnected) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
// intitulé court d'un exercice, pour la revue des réponses
function exTitle(it) {
  const s = it.t
    ? String(it.t)
        .replace(/\[(.+?)\]/g, '…')
        .replace(/\{(.+?)\|(.+?)\}/g, '$1')
    : '';
  if (s) return s.length > 110 ? s.slice(0, 107) + '…' : s;
  const [kn] = KINDS[it.k] || ['Exercice'];
  if (it.s && it.s.n) return `${kn} : ${it.s.n}`;
  if (it.w && Array.isArray(it.w) && typeof it.w[0] === 'string') return `${kn} : ${it.w[1] || ''}`;
  return kn;
}

/** Le gros plan d'une question de chantier, sans l'étiquette ni le verdict qui donneraient la réponse. */
const exArt = ([k, o = {}]) => {
  bacDefsOn();
  const F = { lieu: 'maison', dec: 'jour' },
    { lab, ...z } = o,
    mes = k === 'mes';
  return `<div class="ex-art"><svg viewBox="0 ${mes ? 176 : k === 'cli' || k === 'moi' ? 40 : 70} 360 216" aria-hidden="true">${boArt([k, mes ? rfMuet(o) : z], F)}</svg></div>`;
};
function play(items, o) {
  let i = 0,
    streak = 0,
    bestStreak = 0;
  const res = [];
  let t0 = Date.now(),
    timer = null,
    onKey = null;
  const c = o.c || '#2457c5';
  const stopKeys = () => {
    if (onKey) removeEventListener('keydown', onKey);
    onKey = null;
  };
  const dotsH = () =>
    items.length <= 30
      ? `<span class="pdots" style="--n:${items.length}">${items.map((_, k) => `<i class="${res[k] === true ? 'ok' : res[k] === false ? 'ko' : k === i ? 'cur' : ''}"></i>`).join('')}</span>`
      : `<span class="bar"><i style="width:${Math.round((i / items.length) * 100)}%"></i></span>`;
  const sndBtn = () =>
    `<button class="x snd" id="snd" aria-label="${S.snd ? 'Couper le son' : 'Activer le son'}" title="${S.snd ? 'Son activé' : 'Son coupé'}">${S.snd ? '🔊' : '🔈'}</button>`;
  const end = () => {
    clearInterval(timer);
    stopKeys();
    CARNET_CTX = null;
    const ok = res.filter(Boolean).length,
      n = res.length || 1,
      pc = ok / n;
    if (o.onDone) o.onDone(res);
    if (o.onEnd) return o.onEnd(res, items);
    const st = nStars(pc);
    // meilleur score de ce jeu (o.key = 'module:jeu')
    let rec0 = null;
    if (o.key && res.length) {
      const B = S.best[o.key] || (S.best[o.key] = { p: -1, ok: 0, n: 0, plays: 0 });
      rec0 = pc > B.p ? (B.p >= 0 ? 'new' : 'first') : null;
      B.plays = (B.plays || 0) + 1;
      B.last = pc;
      B.t = Date.now();
      if (pc > B.p) Object.assign(B, { p: pc, ok, n: res.length });
      save();
    }
    const secs = Math.round((Date.now() - t0) / 1000);
    const dur =
      secs < 60 ? `${secs} s` : `${Math.floor(secs / 60)} min ${String(secs % 60).padStart(2, '0')}`;
    const R0 = 52,
      L0 = 2 * Math.PI * R0;
    const review = items
      .map((it, k) => {
        if (res[k] == null) return '';
        const corr = typeof correctionHTML === 'function' ? correctionHTML(it) : '';
        return `<details class="rv ${res[k] ? 'ok' : 'ko'}"><summary><i>${res[k] ? '✓' : '✗'}</i><span>${esc(exTitle(it))}</span></summary>${corr ? `<div class="rvc">${explainHTML(it, res[k], '')}</div>` : ''}</details>`;
      })
      .join('');
    app.innerHTML = `<div class="wrap player" style="--c:${c}"><div class="card res res2">
   <h2>${pc >= 0.8 ? 'Super séance !' : pc >= 0.5 ? 'Bien joué !' : 'Continue, ça vient !'}</h2>
   <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R0}" class="rbg"/><circle cx="60" cy="60" r="${R0}" class="rfg" style="stroke-dasharray:${L0};stroke-dashoffset:${L0};--off:${L0 * (1 - pc)}"/></svg><div><b id="pct">0</b><small>${ok} / ${res.length}</small></div></div>
   <p class="rstars">${starsH(st)}</p>
   ${rec0 === 'new' ? '<p class="newrec">🏆 Nouveau record !</p>' : o.key && S.best[o.key] && S.best[o.key].plays > 1 ? `<p class="oldrec">Ton record : ${S.best[o.key].ok} / ${S.best[o.key].n}</p>` : ''}
   <div class="rchips"><span>⏱ ${dur}</span>${bestStreak >= 2 ? `<span>🔥 série de ${bestStreak}</span>` : ''}<span>${res.filter(r => !r).length ? `${res.filter(r => !r).length} à revoir` : 'aucune erreur'}</span></div>
   <p class="rnote">Exercices réussis du premier coup. Les erreurs reviendront dans ta page du jour.</p>
  <div class="acts" style="justify-content:center">${res.some(r => !r) ? '<button class="btn" id="again-err">Refaire mes erreurs</button>' : ''}<button class="btn" id="again">Rejouer</button><button class="btn y" id="fin">Continuer</button></div>${
    o.more && o.more.n()
      ? `<div class="acts" style="justify-content:center"><button class="btn gwork" id="more">${ic('err')} Encore ${o.more.n()} exercice${o.more.n() > 1 ? 's' : ''} à rattraper</button></div>`
      : o.more
        ? '<p class="newrec">Toutes tes erreurs sont rattrapées !</p>'
        : ''
  }
   ${review ? `<details class="rvall"${res.some(r => !r) ? ' open' : ''}><summary>Revoir mes réponses</summary><div class="rvlist">${review}</div></details>` : ''}
  </div></div>`;
    fxCount($('#pct'), Math.round(pc * 100), 900, v => v + ' %');
    requestAnimationFrame(() => requestAnimationFrame(() => $('.res2') && $('.res2').classList.add('go')));
    if (pc >= 0.8) {
      setTimeout(() => fxConfetti($('.ring'), 60), 350);
      setTimeout(() => fxSound('win'), 300);
    }
    $('#fin').onclick = () => go(o.back || home);
    const mo = $('#more');
    if (mo) mo.onclick = () => o.more.go();
    $('#again').onclick = () => go(() => play(items, o));
    const e = $('#again-err');
    if (e)
      e.onclick = () =>
        go(() =>
          play(
            items.filter((x, k) => !res[k]),
            o
          )
        );
  };
  const step = () => {
    if (i >= items.length) return end();
    const it = items[i];
    const [kn, ki] = KINDS[it.k] || ['Exercice', 'bolt'];
    // chapitre de l'exercice : le carnet s'ouvrira dessus (sans montrer la réponse)
    carnetSetCtx(it);
    const mid = CARNET_CTX ? CARNET_CTX.m : null;
    app.innerHTML = `<div class="wrap player" style="--c:${c}">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button>${dotsH()}<b class="pnum">${i + 1}/${items.length}</b>${o.timer ? `<b id="tm" class="ptm"></b>` : ''}${mid ? `<button class="x crs" id="crs" aria-label="Ouvrir le cours de ce chapitre" title="Le cours de cet exercice (sans la réponse)">${ic('book')}<span>Cours</span></button>` : ''}${sndBtn()}</div>
  <div class="pstreak${streak >= 2 ? ' on' : ''}" id="stk">${streak >= 2 ? `🔥 ${SERIE[Math.min(streak, SERIE.length - 1)]} <b>×${streak}</b>` : ''}</div>
  <div class="card pcard" id="pc"><div class="kind">${ic(ki)} ${kn}${it.m && o.showMod ? ` <span class="tag" style="font-family:Nunito">${esc(it.m.t)}</span>` : ''}</div>${it.dos ? `<div class="xp-dos">${esc(it.dos)}</div>` : ''}${it.art ? exArt(it.art) : ''}<div id="ex"></div><div id="fb"></div></div>
  <div class="pnext" id="pn"></div></div>`;
    const pc = $('#pc');
    pc.classList.add('enter');
    if (CARNET_CTX) CARNET_CTX.el = $('#ex');
    $('#quit').onclick = () => {
      clearInterval(timer);
      stopKeys();
      CARNET_CTX = null;
      go(o.back || home);
    };
    const cb = $('#crs');
    if (cb) cb.onclick = () => carnetOpen({ tab: 'cours' });
    const sndClick = () => {
      S.snd = !S.snd;
      save();
      $('#snd').outerHTML = sndBtn();
      $('#snd').onclick = sndClick;
      if (S.snd) fxSound('tick');
    };
    $('#snd').onclick = sndClick;
    if (o.timer) {
      const tick = () => {
        const left = Math.max(0, o.timer - (Date.now() - t0) / 1000);
        const tm = $('#tm');
        if (tm) {
          tm.textContent = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
          tm.classList.toggle('low', left < 60);
        }
        if (left <= 0) {
          clearInterval(timer);
          while (res.length < items.length) res.push(false);
          end();
        }
      };
      clearInterval(timer);
      timer = setInterval(tick, 1000);
      tick();
    }
    let answered = false;
    const next = () => {
      i++;
      step();
    };
    // raccourcis clavier : 1-4 / A-D pour les choix, V / F, Entrée pour continuer
    stopKeys();
    onKey = e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const cn = document.getElementById('carnet');
      if (cn && !cn.hidden) return;
      const tg = e.target;
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
      if (answered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        e.preventDefault();
        return next();
      }
      if (answered) return;
      const k = e.key.toLowerCase();
      const vf = $$('#ex .vfrow .opt:not(:disabled)');
      if (vf.length === 2 && (k === 'v' || k === 'f')) {
        e.preventDefault();
        return vf.find(b => (b.dataset.v === '1') === (k === 'v'))?.click();
      }
      const opts = $$('#ex > .opts > .opt:not(:disabled), #ex > .symopts > .opt:not(:disabled)');
      const n = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
      if (opts.length && n >= 0 && n < opts.length) {
        e.preventDefault();
        opts[n].click();
      }
    };
    addEventListener('keydown', onKey);
    R[it.k](it, $('#ex'), (ok, extra) => {
      if (answered) return;
      answered = true;
      // cours consulté avant de répondre : pas d'XP ni de progression (l'exercice reste à réussir seul)
      const peek = carnetPeeked();
      carnetDone();
      res[i] = ok && !peek;
      const xp0 = S.xp;
      if (!peek) rec(it, ok);
      const gain = S.xp - xp0;
      streak = peek ? streak : ok ? streak + 1 : 0;
      bestStreak = Math.max(bestStreak, streak);
      pc.classList.remove('enter');
      void pc.offsetWidth;
      pc.classList.add(ok ? 'good' : 'bad');
      const dot = $(`.pdots i:nth-child(${i + 1})`);
      if (dot) dot.className = ok ? 'ok pop' : 'ko pop';
      if (ok && peek) fxSound('tick');
      else if (ok) {
        fxConfetti(pc, streak >= 3 ? 40 : 24);
        fxSound('ok');
        fxBuzz(25);
        if (gain > 0) fxFloat($('.kind', pc) || pc, `+${gain} XP`);
      } else {
        fxSound('ko');
        fxBuzz([40, 60, 40]);
      }
      const sk = $('#stk');
      if (sk) {
        sk.className = 'pstreak' + (streak >= 2 ? ' on bump' : '');
        sk.innerHTML = streak >= 2 ? `🔥 ${SERIE[Math.min(streak, SERIE.length - 1)]} <b>×${streak}</b>` : '';
      }
      $('#fb').innerHTML =
        `<div class="fb ${ok ? 'ok' : 'ko'}"><span class="fbh">${ok ? (peek ? '✓ Juste, avec l’aide du cours' : '✓ ' + pick(BRAVO)) : pick(OUPS)}</span>${peek ? '<span class="ex fbpeek">📖 Cours consulté pendant l’exercice : pas d’XP ni de progression pour cette question. Réessaie-la plus tard sans le cours pour la valider.</span>' : ''}${explainHTML(it, ok, extra)}</div>`;
      const last = i + 1 >= items.length;
      $('#pn').innerHTML =
        `<div class="pnbar ${ok ? 'ok' : 'ko'}"><span>${ok ? (peek ? '📖 Juste avec le cours' : '✓ Juste') : '✗ À revoir'}</span><button class="btn y" id="nx">${last ? 'Voir mon score' : 'Suivant'} →</button></div>`;
      $('#pn').classList.add('on');
      $('#nx').onclick = next;
      $('#nx').focus({ preventScroll: true });
      $('#fb').scrollIntoView({ block: 'nearest', behavior: FX_CALM() ? 'auto' : 'smooth' });
    });
  };
  step();
}

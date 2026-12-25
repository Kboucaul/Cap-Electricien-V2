/**
 * Labo théorique : comprendre une loi en la manipulant
 *
 * tp(id, o) ajoute une manip. id = parcours + niveau (dep3), pour le code d'étape « tp:dep3 ».
 * o = {
 *   t  titre
 *   h  [question, bonne réponse, fausse, fausse] : l'idée de départ, sans note
 *   v  { clé: [nom, unité, [valeurs ou [valeur, 'texte']], indice de départ] } : ce que l'on règle
 *   i  () => état caché (facultatif), passé aux fonctions dans s._
 *   f  s => { lectures } : le calcul, avec les vraies formules
 *   r  [[clé, nom, unité, décimales, (s, r) => 'ok' | 'ko' | ''], …] : ce que l'on lit
 *   g  [clé en abscisse, clé en ordonnée, { lim, limT }] : la courbe
 *   sc (s, r) => dessin SVG de 360 × 210
 *   m  trois missions [consigne, (s, r, M) => trouvé ?, aide, ce que ça montre]
 *   l  [formule, explication, sur le chantier]
 *   a  () => trois questions sans le labo
 * }
 * M.max(clé, r => condition) : la valeur réglée est la plus grande qui convient, le reste inchangé. M.min : la plus petite.
 * tpVerif() contrôle que chaque mission a une solution et n'est pas gagnée d'avance.
 */
const TP = {};
const tp = (id, o) => (TP[id] = { id, ...o });
const tpS = () => S.tp || (S.tp = {});
const tpVal = o => (Array.isArray(o) ? o[0] : o);
const tpFr = (x, d = 2) =>
  typeof x === 'string'
    ? x
    : !isFinite(x)
      ? '∞'
      : Number(x)
          .toLocaleString('fr-FR', { maximumFractionDigits: d })
          .replace(/\u202f/g, '\u00a0');
const tpEt = (T, k, val) => {
  const o = T.v[k][2].find(z => tpVal(z) === val);
  return Array.isArray(o) ? o[1] : `${tpFr(val)}${T.v[k][1] ? '\u00a0' + T.v[k][1] : ''}`;
};
const tpDebut = T => {
  const s = {};
  for (const k in T.v) s[k] = tpVal(T.v[k][2][T.v[k][3] || 0]);
  if (T.i) s._ = T.i();
  return s;
};
const tpM = (T, s) => {
  const bout = sens => (k, ok) => {
    const L = T.v[k][2].map(tpVal).filter(x => ok(T.f({ ...s, [k]: x }), x));
    return L.length > 0 && s[k] === (sens > 0 ? Math.max(...L) : Math.min(...L));
  };
  return { max: bout(1), min: bout(-1) };
};

// ---------- la paillasse : de quoi dessiner une manip ----------
const TPC = {
  cu: '#e39a55',
  L: '#e08a4a',
  N: '#4aa8ff',
  T: '#5fd07a',
  v: '#ffcf1a',
  r: '#ff6b5e',
  g: '#5fd99a',
  t: '#dfe7ff',
  d: '#8fa0cf'
};
const tpT = (x, y, t, s = 13, c = TPC.t, a = 'middle') => flT(x, y, t, s, { c, a });
/** Un fil où le courant se voit passer : v de 0 (arrêt) à 1 (vite). */
const tpFil = (d, c, v = 0, w = 6) =>
  `${flL(d, c, w)}${v > 0 ? `<path d="${d}" class="tp-co" fill="none" stroke="#fff" stroke-width="${Math.max(2, w * 0.45)}" stroke-dasharray="1 13" stroke-linecap="round" style="--v:${(2.6 - 2.2 * Math.min(1, v)).toFixed(2)}s"/>` : ''}`;
const tpLampe = (x, y, e, r = 20) =>
  `${e > 0.02 ? flC(x, y, r * (1.3 + e), '#ffcf1a', `opacity="${(0.08 + 0.2 * Math.min(1, e)).toFixed(2)}"`) + flC(x, y, r * (1.1 + e * 0.5), '#ffcf1a', `opacity="${(0.1 + 0.3 * Math.min(1, e)).toFixed(2)}"`) : ''}${flC(x, y, r, e > 0.02 ? `rgb(255,${Math.round(190 + 50 * Math.min(1, e))},${Math.round(60 + 150 * Math.min(1, e))})` : '#2a3766', 'stroke="#dfe7ff" stroke-width="2.5"')}${flL(`M${x - r * 0.45} ${y + r * 0.3}L${x - r * 0.2} ${y - r * 0.3}L${x} ${y + r * 0.2}L${x + r * 0.2} ${y - r * 0.3}L${x + r * 0.45} ${y + r * 0.3}`, e > 0.02 ? '#b35a00' : '#8fa0cf', 2)}`;
/** Une chaleur, de 0 (froid) à 1 (rouge vif). */
const tpFeu = e => {
  e = Math.max(0, Math.min(1, e));
  const a = [120, 140, 190],
    b = [255, 140, 40],
    c = [255, 60, 40],
    m = (p, q, k) => p.map((z, i) => Math.round(z + (q[i] - z) * k));
  return `rgb(${(e < 0.5 ? m(a, b, e * 2) : m(b, c, e * 2 - 1)).join(',')})`;
};
/** Barre de mesure avec sa limite. */
const tpBarre = (x, y, w, v, max, o = {}) => {
  const k = Math.max(0, Math.min(1, v / max));
  return `${o.t ? tpT(x, y - 7, o.t, 12, TPC.d, 'start') : ''}${o.v ? tpT(x + w, y - 7, o.v, 13, TPC.t, 'end') : ''}${flR(x, y, w, 14, 7, '#24315f')}${flR(x, y, Math.max(6, w * k), 14, 7, o.c || (o.lim != null && v > o.lim ? TPC.r : TPC.v))}${o.lim != null && o.lim <= max ? `${flL(`M${x + (w * o.lim) / max} ${y - 5}V${y + 19}`, '#fff', 3)}${o.limT ? tpT(Math.max(x + 14, Math.min(x + w - 14, x + (w * o.lim) / max)), y + 32, o.limT, 11, '#fff') : ''}` : ''}`;
};
/** Petit appareil avec son écran. */
const tpEcran = (x, y, t, v, c = '#cfe8d2', w = 84) =>
  `${flR(x - w / 2, y - 25, w, 50, 9, '#ffcf1a')}${flR(x - w / 2 + 5, y - 20, w - 10, 27, 5, c)}${flT(x, y - 1, v, 16)}${flT(x, y + 19, t, 11)}`;
const tpBoite = (x, y, w, h, t, o = {}) =>
  `${flR(x, y, w, h, o.r || 9, o.f || '#24315f', `stroke="${o.s || '#5b6da8'}" stroke-width="2"`)}${t ? flTx(x + w / 2, y + h / 2 + 4.5 - ((o.n || 99) < t.length ? 7 : 0), t, o.n || 99, o.z || 12.5, { c: o.c || TPC.t }) : ''}`;
/** Un personnage debout, avec le courant qui le traverse. */
const tpCorps = (x, y, I = 0, c = TPC.r) =>
  `<g transform="translate(${x} ${y})">${flC(0, -78, 15, '#c9d4f5')}${flL('M0 -60V-14', '#c9d4f5', 26)}${flL('M-8 -14L-13 34M8 -14L13 34', '#c9d4f5', 12)}${flL('M-10 -56L-40 -40M10 -56L26 -20', '#c9d4f5', 10)}${I > 0 ? `<path d="M-44 -38L-8 -54L0 -40V-14L-12 34" class="tp-co" fill="none" stroke="${c}" stroke-width="${2 + 5 * Math.min(1, I)}" stroke-dasharray="7 7" stroke-linecap="round" style="--v:.7s"/>` : ''}</g>`;
/** Tracé d'une fonction dans un cadre. */
const tpOnde = (x, y, w, h, fn, c, ep = 3, n = 90) => {
  let d = '';
  for (let i = 0; i <= n; i++)
    d += `${i ? 'L' : 'M'}${(x + (w * i) / n).toFixed(1)} ${(y - h * fn(i / n)).toFixed(1)}`;
  return flL(d, c, ep);
};
const tpAxes = (x, y, w, h, bas = 0) => flL(`M${x} ${y - h}V${y + bas}M${x} ${y}H${x + w}`, '#5b6da8', 2);
/** Chronogramme : L = [[nom, [0|1, …], couleur], …] */
const tpChrono = (L, on = -1) => {
  const n = L[0][1].length,
    x0 = 84,
    pw = 262 / n,
    h = Math.min(54, 176 / L.length);
  return `${on >= 0 ? flR(x0 + on * pw, 10, pw, 190, 4, '#ffcf1a', 'opacity=".16"') : ''}${L.map(
    ([t, V, c], j) => {
      const y = 14 + j * h + h * 0.78,
        a = h * 0.5;
      let d = `M${x0} ${y - V[0] * a}`;
      V.forEach((v, i) => (d += `V${y - v * a}H${x0 + (i + 1) * pw}`));
      return `${tpT(76, y - 5, t, 12, TPC.t, 'end')}${flL(`M${x0} ${y}H346`, '#33427a', 1.5)}${flL(d, c || TPC.v, 4)}`;
    }
  ).join('')}`;
};

// ---------- la courbe ----------
/** vus : états déjà réglés. plein : on relie les points. */
function tpGraphe(T, s, vus, plein) {
  const [kx, ky, o = {}] = T.g,
    X = T.v[kx][2].map(tpVal),
    cat = !X.every(x => typeof x === 'number') || Array.isArray(T.v[kx][2][0]) || o.cat,
    ici = X.map(x => T.f({ ...s, [kx]: x })[ky]),
    R = T.r.find(z => z[0] === ky) || [ky, o.n || '', o.u || '', 1],
    fin = ici.filter(isFinite),
    Y1 = Math.max(o.max || 0, (o.lim || 0) * 1.15, ...fin) || 1,
    x0 = 46,
    x1 = 346,
    y0 = 172,
    y1 = 26,
    a = Math.min(...X.filter(z => typeof z === 'number')),
    b = Math.max(...X.filter(z => typeof z === 'number')),
    px = (x, i) =>
      cat ? x0 + ((i + 0.5) * (x1 - x0)) / X.length : x0 + 8 + ((x - a) / (b - a || 1)) * (x1 - x0 - 16),
    l1 = Y1 / 1000,
    py = y =>
      !isFinite(y)
        ? y1
        : o.log
          ? y0 - (Math.max(0, Math.log10(Math.max(y, l1) / l1)) / 3) * (y0 - y1)
          : y0 - (Math.max(0, y) / Y1) * (y0 - y1),
    clef = z => JSON.stringify({ ...z, [kx]: 0, _: 0 }),
    k0 = clef(s),
    memes = vus.filter(z => clef(z) === k0).map(z => z[kx]);
  let dern = -99;
  const graX = X.map((x, i) => {
    const p = px(x, i),
      t = o.X ? o.X[i] : Array.isArray(T.v[kx][2][i]) ? T.v[kx][2][i][1] : tpFr(x);
    if (p - dern < Math.min(34, t.length * 6 + 6) && !cat) return '';
    dern = p;
    return tpT(
      p,
      y0 + 16,
      cat && t.length > 9 && X.length > 3 ? t.slice(0, 8) + '.' : t.length > 17 ? t.slice(0, 16) + '.' : t,
      10.5,
      TPC.d
    );
  }).join('');
  const oui = o.max === 1;
  const T3 = oui ? [1] : o.log ? [Y1 / 100, Y1 / 10, Y1] : [Y1 / 2, Y1];
  return `${T3.map(v => `${flL(`M${x0} ${py(v)}H${x1}`, '#2b3a70', 1.5)}${tpT(x0 - 6, py(v) + 4, oui ? 'oui' : tpFr(v, v < 10 ? 1 : 0), 10.5, TPC.d, 'end')}`).join('')}${tpAxes(x0, y0, x1 - x0, y0 - y1)}${tpT(x0, 15, `${R[1]}${R[2] ? ' (' + R[2] + ')' : ''}`, 12, TPC.v, 'start')}${tpT(x1, 204, `${T.v[kx][0]}${T.v[kx][1] ? ' (' + T.v[kx][1] + ')' : ''}`, 12, TPC.t, 'end')}${graX}${
    o.lim != null
      ? `${flL(`M${x0} ${py(o.lim)}H${x1}`, TPC.r, 2.5, 'stroke-dasharray="7 6"')}${Math.abs((fin[0] || 0) - o.lim) > Math.abs((fin[fin.length - 1] || 0) - o.lim) ? tpT(x0 + 8, py(o.lim) + (o.bas ? 14 : -6), o.limT || 'limite', 11, TPC.r, 'start') : tpT(x1, py(o.lim) + (o.bas ? 14 : -6), o.limT || 'limite', 11, TPC.r, 'end')}`
      : ''
  }${plein && !oui ? flL(X.map((x, i) => `${i ? 'L' : 'M'}${px(x, i).toFixed(1)} ${py(ici[i]).toFixed(1)}`).join(''), TPC.v, 3.5) : ''}${vus
    .filter(z => clef(z) !== k0)
    .map(z => {
      const y = T.f(z)[ky];
      return typeof y === 'number' && y <= Y1
        ? flC(px(z[kx], X.indexOf(z[kx])), py(y), 4, '#7f90c6', 'opacity=".7"')
        : '';
    })
    .join(
      ''
    )}${oui ? X.map((x, i) => (memes.includes(x) || plein ? flR(px(x, i) - 16, py(ici[i]), 32, y0 - py(ici[i]), 4, x === s[kx] ? '#fff' : TPC.v) : '')).join('') : ''}${X.map((x, i) => (memes.includes(x) || plein ? flC(px(x, i), py(ici[i]), x === s[kx] ? 8 : 5.5, x === s[kx] ? '#fff' : TPC.v, 'stroke="#111b3d" stroke-width="2.5"') : '')).join('')}`;
}

// ---------- jouer ----------
/** o.auto : en épreuve (ni idée de départ, ni aide, une seule validation). o.fin(note) remplace la fin normale. */
function tpJoue(id, back, o = {}) {
  const T = TP[id],
    s = tpDebut(T),
    vus = [{ ...s }],
    N = [];
  let et = o.auto ? 1 : 0,
    vue = 0,
    idee = null,
    essais = 0,
    dit = null,
    gagne = false,
    rate = false;
  paCarnet();
  const quit = () => go(back);
  app.innerHTML = `<div class="bo-at tp"><header class="bo-h"><button class="bo-x" id="bx" aria-label="Quitter">${ic('x')}</button><div><b>${esc(T.t)}</b><small>Labo théorique</small></div><button class="tp-vu" id="tvu"></button></header>
 <ol class="bo-av" id="tav"></ol><div id="tmi"></div>
 <div class="bo-sc tp-sc" id="tsc"></div>
 <div class="tp-le" id="tle" aria-live="polite"></div><div class="tp-cm" id="tcm"></div><div class="bo-pa" id="bpa"></div></div>`;
  scrollTo(0, 0);
  $('#bx').onclick = quit;
  $('#tvu').onclick = () => {
    vue = vue ? 0 : 1;
    scene();
  };
  const scene = plein => {
    const r = T.f(s);
    $('#tsc').innerHTML =
      `<svg viewBox="0 0 360 210" role="img" aria-label="${boAttr(T.t)}"><rect width="360" height="210" fill="#111b3d"/><path d="M0 30H360M0 60H360M0 90H360M0 120H360M0 150H360M0 180H360M30 0V210M60 0V210M90 0V210M120 0V210M150 0V210M180 0V210M210 0V210M240 0V210M270 0V210M300 0V210M330 0V210" stroke="#1a2650" stroke-width="1"/>${vue ? tpGraphe(T, s, vus, plein || et > 3) : T.sc(s, r)}</svg>`;
    $('#tvu').textContent = vue ? 'Dessin' : 'Courbe';
    app.firstElementChild.classList.toggle('tp-fin', et > 3 || et === 0);
    $('#tle').hidden = et > 3;
    $('#tle').innerHTML = T.r
      .map(([k, n, u, d, e]) => {
        const v = r[k],
          c = e ? e(s, r) : '';
        return `<div class="${c || ''}${typeof v === 'string' && v.length > 9 ? ' lg' : ''}"><small>${n}</small><b>${esc(tpFr(v, d))}</b>${u && typeof v !== 'string' ? `<i>${u}</i>` : ''}</div>`;
      })
      .join('');
  };
  const avance = () =>
    ($('#tav').innerHTML = [0, 1, 2, 3, 4, 5]
      .filter(i => !o.auto || i)
      .map(i => `<li class="${i < et ? 'ok' : i === et ? 'on' : ''}"></li>`)
      .join(''));
  const regle = () => {
    const bloque = et === 0 || et > 3 || gagne || rate;
    $('#tcm').innerHTML =
      et === 0 || et > 3
        ? ''
        : Object.entries(T.v)
            .map(([k, [n, u, L]]) => {
              const i = L.findIndex(z => tpVal(z) === s[k]),
                tx = L.map(z => tpEt(T, k, tpVal(z))),
                court = L.length <= 4 && tx.join('').length < 40;
              return `<div class="tp-r${n.length < 27 && (!court || (L.length - 1) * 14 + Math.max(...tx.map(z => z.length)) * L.length * 9.4 < 205) ? ' cote' : ''}"><span>${n}</span>${
                court
                  ? `<div class="tp-sg" role="group" aria-label="${boAttr(n)}">${L.map((z, j) => `<button data-k="${k}" data-j="${j}" aria-pressed="${i === j}"${bloque ? ' disabled' : ''}>${esc(tx[j])}</button>`).join('')}</div>`
                  : `<div class="tp-pm"><button data-k="${k}" data-j="${i - 1}" aria-label="${boAttr(n)} : moins"${i === 0 || bloque ? ' disabled' : ''}>−</button><b>${esc(tx[i])}</b><button data-k="${k}" data-j="${i + 1}" aria-label="${boAttr(n)} : plus"${i === L.length - 1 || bloque ? ' disabled' : ''}>+</button></div>`
              }</div>`;
            })
            .join('');
    $$('#tcm [data-k]').forEach(
      b =>
        (b.onclick = () => {
          s[b.dataset.k] = tpVal(T.v[b.dataset.k][2][+b.dataset.j]);
          if (!vus.some(z => JSON.stringify(z) === JSON.stringify(s))) vus.push({ ...s });
          dit = null;
          fxSound('tick');
          tout();
        })
    );
  };
  const mission = () => T.m[et - 1];
  const val = x => (typeof x === 'function' ? x(s, T.f(s)) : x);
  const pan = () => {
    $('#tmi').innerHTML =
      et >= 1 && et <= 3
        ? `<p class="tp-mi"><small>Mission ${et} sur 3</small>${esc(mission()[0])}</p>`
        : et === 0
          ? '<p class="tp-mi"><small>D’abord, ton idée</small>Sans note : on vérifiera ensemble.</p>'
          : '<p class="tp-mi"><small>Ce que tu viens de prouver</small>Regarde la courbe complète.</p>';
    if (et === 0) {
      const L = T._h || (T._h = shuf(T.h.slice(1).map((t, i) => [t, i])));
      boPa(
        `<h2 class="bo-q">${esc(T.h[0])}</h2><div class="bo-r">${L.map(([t, i]) => `<button data-h="${i}">${esc(t)}</button>`).join('')}</div>`
      );
      $$('[data-h]').forEach(
        b =>
          (b.onclick = () => {
            idee = +b.dataset.h;
            delete T._h;
            et = 1;
            fxSound('tick');
            tout();
          })
      );
    } else if (et <= 3) {
      boPa(
        gagne
          ? `<div class="bo-fb ok"><b>${N[et - 1] === 1 || o.auto ? 'Exact.' : 'Tu y es.'}</b><p>${esc(val(mission()[3]))}</p></div><button class="btn y bo-go" id="sui">${et < 3 ? 'Mission suivante' : o.auto ? 'Continuer' : 'Que faut-il retenir ?'}</button>`
          : dit
            ? `<div class="bo-fb ko"><p>${esc(dit)}</p></div>${o.auto ? '<button class="btn y bo-go" id="sui">Continuer</button>' : '<button class="btn y bo-go" id="va">Valider mon réglage</button>'}`
            : '<button class="btn y bo-go" id="va">Valider mon réglage</button>'
      );
      if ($('#va')) $('#va').onclick = valide;
      if ($('#sui'))
        $('#sui').onclick = () => {
          et++;
          essais = 0;
          gagne = rate = false;
          dit = null;
          if (o.auto && et > 3) return calculs();
          if (et === 4) vue = 1;
          tout();
          scrollTo(0, 0);
        };
    } else {
      const [f, x, ch] = T.l;
      boPa(
        `${idee != null ? `<div class="bo-fb ${idee === 0 ? 'ok' : 'ko'}"><b>${idee === 0 ? 'Ton idée était la bonne.' : 'Ton idée de départ ne tient pas.'}</b><p>La réponse : « ${esc(T.h[1])} ».</p></div>` : ''}<p class="tp-fo">${esc(f)}</p><p class="bo-cons">${esc(x)}</p><p class="tp-ch">${ic('helmet')}<span><b>Sur le chantier</b> ${esc(ch)}</span></p><button class="btn y bo-go" id="cal">Maintenant, sans le labo</button>`
      );
      $('#cal').onclick = calculs;
    }
  };
  const valide = () => {
    const ok = mission()[1](s, T.f(s), tpM(T, s));
    essais++;
    if (ok) {
      N[et - 1] = essais === 1 ? 1 : essais === 2 ? 0.7 : 0.4;
      gagne = true;
      fxSound('ok');
    } else {
      fxSound('ko');
      dit = o.auto ? 'Ce n’est pas ce réglage.' : val(mission()[2]);
      if (o.auto) {
        N[et - 1] = 0;
        rate = true;
        prFaute('norme', {
          p: T.t,
          q: mission()[0],
          toi: 'Un autre réglage',
          b: val(mission()[2]),
          x: T.l[1]
        });
      } else if (essais === 1)
        prFaute('norme', {
          p: T.t,
          q: mission()[0],
          toi: 'Pas du premier coup',
          b: val(mission()[2]),
          x: T.l[0]
        });
    }
    tout();
    $('#sui') && $('#sui').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const tout = () => {
    avance();
    scene();
    regle();
    pan();
  };
  const calculs = () => {
    const L = T.a().map(it => ({ ...it, g: it.g || 'tp:' + id })),
      nm = N.reduce((a, b) => a + b, 0) / 3;
    play(L, {
      title: `${T.t}, sans le labo`,
      c: (PAR[id.slice(0, 3)] || PAR[id.slice(0, -1)] || {}).c || '#2457c5',
      back,
      showMod: false,
      onEnd: res => {
        const nq = res.filter(Boolean).length / L.length,
          n = nm * 0.5 + nq * 0.5,
          b = tpS();
        b[id] = Math.max(b[id] || 0, rd(n, 2));
        save();
        if (o.fin) return o.fin(n);
        const KO = L.filter((_, i) => !res[i]);
        app.innerHTML = `<div class="wrap pa-b"><h2>${n >= 0.9 ? 'La loi est à toi' : n >= 0.6 ? 'C’est compris, encore un tour pour l’ancrer' : 'On reprend la manip'}</h2><div class="dx-st">${starsH(paEt(n))}</div><p class="tp-fo">${esc(T.l[0])}</p><p>Au labo : <b>${Math.round(nm * 100)} %</b>. Sans le labo : <b>${res.filter(Boolean).length} sur ${L.length}</b>.</p>${KO.map(it => `<details class="rv ko" open><summary><i>✗</i><span>${esc(exTitle(it))}</span></summary><div class="rvc">${explainHTML(it, false, '')}</div></details>`).join('')}<div class="acts"><button class="btn" id="re">Refaire</button><button class="btn y pa-nx" id="fi">Terminé</button></div></div>`;
        scrollTo(0, 0);
        fxSound(n >= 0.6 ? 'win' : 'tick');
        if (n >= 0.9) fxConfetti($('.dx-st'), 50);
        $('#re').onclick = () => go(() => tpJoue(id, back, o));
        $('#fi').onclick = quit;
        PR_C = null;
        paNote(n);
      }
    });
  };
  tout();
}

/** Contrôle : solutions, départ, dessins et questions. */
function tpVerif() {
  const E = [];
  for (const id in TP) {
    const T = TP[id];
    try {
      const S0 = tpDebut(T),
        K = Object.keys(T.v);
      let C = [{ ...S0 }];
      for (const k of K) C = C.flatMap(c => T.v[k][2].map(z => ({ ...c, [k]: tpVal(z) })));
      const ok = T.m.map(() => 0);
      for (const c of C) {
        const r = T.f(c),
          h = T.sc(c, r) + tpGraphe(T, c, [c], true);
        for (const [k, n] of T.r)
          if (r[k] === undefined || (typeof r[k] === 'number' && isNaN(r[k])))
            E.push(`${id} : lecture ${n} vide`);
        const f = h.match(/.{0,50}(NaN|undefined|Infinity).{0,20}/);
        if (f) E.push(`${id} dessin ${JSON.stringify(c)} ${f[0]}`);
        T.m.forEach((m, i) => {
          if (m[1](c, r, tpM(T, c))) {
            ok[i]++;
            if (/undefined|NaN/.test(String(typeof m[3] === 'function' ? m[3](c, r) : m[3])))
              E.push(`${id} constat ${i + 1}`);
          } else if (/undefined|NaN/.test(String(typeof m[2] === 'function' ? m[2](c, r) : m[2])))
            E.push(`${id} aide ${i + 1}`);
        });
      }
      ok.forEach((n, i) => {
        if (!n) E.push(`${id} mission ${i + 1} : aucune solution`);
        if (n > C.length * 0.5) E.push(`${id} mission ${i + 1} : trop facile (${n}/${C.length})`);
      });
      if (T.m[0][1](S0, T.f(S0), tpM(T, S0))) E.push(`${id} mission 1 : gagnée au départ`);
      for (let z = 0; z < 30; z++)
        for (const it of T.a()) {
          if (/undefined|NaN/.test(JSON.stringify(it)) || !it.x) E.push(`${id} question : ${it.t}`);
          if (it.k === 'num' && !(it.r > 0)) E.push(`${id} calcul nul : ${it.t}`);
          if (it.k === 'qcm' && new Set(it.a).size !== it.a.length) E.push(`${id} doublon : ${it.t}`);
        }
      if (T.h.length !== 4 || T.m.length !== 3 || T.l.length !== 3) E.push(`${id} : incomplet`);
    } catch (e) {
      E.push(`${id} : ${e.message}`);
    }
  }
  return [...new Set(E)];
}

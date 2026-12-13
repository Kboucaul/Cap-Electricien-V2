/**
 * Mini calculatrice
 *
 * Fenêtre flottante ouverte depuis la barre du haut (ou le bac à sable), qui reste affichée
 * quand on change de page. Calcul sans eval : petit analyseur (priorités, parenthèses,
 * puissances, racine, %, π, Ans, multiplication implicite). Historique des derniers résultats.
 */

if (!IC.calc)
  IC.calc =
    '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="4" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/>';

if (!IC.rot)
  IC.rot = '<rect x="3" y="8" width="18" height="10" rx="2"/><path d="M8 4h6a4 4 0 0 1 4 4M16 6l2 2 2-2"/>';
// disposition à l'horizontale : 3 rangées de 10 touches
const CALC_LAND = [
  'Ans',
  '^',
  '%',
  'inv',
  '7',
  '8',
  '9',
  '÷',
  'C',
  'del',
  '√',
  '²',
  '(',
  ')',
  '4',
  '5',
  '6',
  '×',
  '×10^',
  'π',
  '√3',
  'neg',
  ',',
  '0',
  '1',
  '2',
  '3',
  '−',
  '+',
  '='
];

// ---------- analyseur ----------
function calcEval(src, ans) {
  const s = src.replace(/\s+/g, '').replace(/,/g, '.');
  let i = 0;
  const peek = () => s[i],
    eat = c => (s.startsWith(c, i) ? ((i += c.length), true) : false),
    fail = m => {
      throw new Error(m);
    };
  const startsPrimary = () => /[0-9.(π√]/.test(peek() || '') || s.startsWith('Ans', i);
  function expr() {
    let v = term();
    for (;;) {
      if (eat('+')) v += term();
      else if (eat('-') || eat('−')) v -= term();
      else return v;
    }
  }
  function term() {
    let v = unary();
    for (;;) {
      if (eat('×') || eat('*')) v *= unary();
      else if (eat('÷') || eat('/')) {
        const d = unary();
        if (d === 0) fail('Division par zéro');
        v /= d;
      } else if (startsPrimary())
        v *= factor(); // 2π, 3(4+1), √3 après un nombre
      else return v;
    }
  }
  // le signe moins passe après la puissance : -2^2 = -4
  function unary() {
    if (eat('-') || eat('−')) return -unary();
    if (eat('+')) return unary();
    return factor();
  }
  function factor() {
    const b = postfix();
    if (eat('^')) return Math.pow(b, unary());
    return b;
  }
  function postfix() {
    let v = primary();
    for (;;) {
      if (eat('²')) v = v * v;
      else if (eat('%')) v = v / 100;
      else return v;
    }
  }
  function primary() {
    if (eat('(')) {
      const v = expr();
      if (!eat(')') && i < s.length) fail('Parenthèse manquante');
      return v;
    }
    if (eat('π')) return Math.PI;
    if (eat('Ans')) return ans || 0;
    if (eat('√')) {
      const v = postfix();
      if (v < 0) fail('Racine d’un nombre négatif');
      return Math.sqrt(v);
    }
    const m = /^\d*\.?\d+(e[+-]?\d+)?|^\d+\.?/.exec(s.slice(i));
    if (!m) fail('Expression incomplète');
    i += m[0].length;
    return parseFloat(m[0]);
  }
  if (!s) return null;
  const v = expr();
  if (i < s.length) fail('Expression incorrecte');
  if (!isFinite(v)) fail('Résultat infini');
  return v;
}
// écriture française : virgule, espaces de milliers, puissance de 10 si besoin
function calcFmt(v) {
  if (v == null) return '';
  const a = Math.abs(v);
  if (a !== 0 && (a >= 1e12 || a < 1e-6)) {
    const e = Math.floor(Math.log10(a)),
      m = v / 10 ** e;
    return `${m.toLocaleString('fr-FR', { maximumSignificantDigits: 8 })} × 10^${e}`;
  }
  return v.toLocaleString('fr-FR', { maximumSignificantDigits: 10 });
}

// ---------- fenêtre ----------
const CALC_KEYS = [
  ['Ans', 'Ans'],
  ['^', '^'],
  ['%', '%'],
  ['1/x', 'inv'],
  ['×10ⁿ', '×10^'],
  ['C', 'C'],
  ['(', '('],
  [')', ')'],
  ['⌫', 'del'],
  ['÷', '÷'],
  ['√', '√'],
  ['7', '7'],
  ['8', '8'],
  ['9', '9'],
  ['×', '×'],
  ['x²', '²'],
  ['4', '4'],
  ['5', '5'],
  ['6', '6'],
  ['−', '−'],
  ['π', 'π'],
  ['1', '1'],
  ['2', '2'],
  ['3', '3'],
  ['+', '+'],
  ['√3', '√3'],
  ['±', 'neg'],
  ['0', '0'],
  [',', ','],
  ['=', '=']
];
function calcOpen() {
  let el = document.getElementById('calc');
  if (el) {
    el.hidden = false;
    el.calcMini(false);
    return;
  }
  S.calc = S.calc || { h: [], ans: 0 };
  let ex = '',
    justDone = false;
  el = document.createElement('div');
  el.id = 'calc';
  el.className = 'calc';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Calculatrice');
  el.innerHTML = `<button class="calc-pill" id="calcpill" aria-label="Rouvrir la calculatrice">${ic('calc')}<span></span></button>
<div class="calc-body"><div class="calc-h" id="calch"><b>${ic('calc')} Calculatrice</b><span><button id="calcr" aria-label="Mettre à l'horizontale" title="Horizontale / verticale">${ic('rot')}</button><button id="calcm" aria-label="Réduire" title="Réduire"><i class="calc-min"></i></button><button id="calcx" aria-label="Fermer" title="Fermer">${ic('x')}</button></span></div>
<div class="calc-scr"><div class="calc-in" tabindex="0" aria-live="polite"></div><div class="calc-out"></div></div>
<div class="calc-hist"></div>
<div class="calc-keys">${CALC_KEYS.map(([t, k]) => `<button data-k="${esc(k)}" style="--o:${CALC_LAND.indexOf(k)}" class="${k === '=' ? 'eq' : /^[0-9,]$/.test(k) ? 'num' : k === 'C' || k === 'del' ? 'clr' : ''}">${t}</button>`).join('')}</div><div class="calc-tip"${S.calc.tip ? ' hidden' : ''}>Pince avec deux doigts pour agrandir ou rétrécir. Touche à côté pour la réduire.</div></div>`;
  document.body.append(el);
  const inn = el.querySelector('.calc-in'),
    out = el.querySelector('.calc-out'),
    hist = el.querySelector('.calc-hist');
  const show = () => {
    inn.textContent = ex || '0';
    let r = '';
    try {
      const v = calcEval(ex, S.calc.ans);
      r = v == null ? '' : '= ' + calcFmt(v);
      out.classList.remove('err');
    } catch (e) {
      r = '';
    }
    out.textContent = r;
    hist.innerHTML = S.calc.h
      .slice(0, 4)
      .map(
        (h, k) =>
          `<button data-h="${k}" title="Réutiliser">${esc(h.e)} <b>= ${esc(calcFmt(h.v))}</b></button>`
      )
      .join('');
    hist.querySelectorAll('[data-h]').forEach(
      b =>
        (b.onclick = () => {
          const v = S.calc.h[+b.dataset.h].v;
          ex = (justDone ? '' : ex) + calcFmt(v).replace(/\s/g, '').replace(/×10\^/, 'e');
          justDone = false;
          show();
        })
    );
  };
  const press = k => {
    if (k === 'C') ex = '';
    else if (k === 'del') ex = ex.slice(0, ex.endsWith('Ans') ? -3 : -1);
    else if (k === '=') {
      try {
        const v = calcEval(ex, S.calc.ans);
        if (v == null) return;
        S.calc.ans = v;
        S.calc.h = [{ e: ex, v }, ...S.calc.h].slice(0, 12);
        save();
        ex = calcFmt(v).replace(/\s/g, '').replace(/×10\^/, 'e');
        justDone = true;
        out.textContent = '';
        show();
        return;
      } catch (e) {
        out.textContent = e.message;
        out.classList.add('err');
        return;
      }
    } else if (k === 'inv') ex = ex ? `1÷(${ex})` : '1÷';
    else if (k === 'neg') {
      // change le signe du dernier nombre
      const m = /(\d*[.,]?\d+)$/.exec(ex);
      if (m) {
        const at = m.index,
          before = ex.slice(0, at);
        ex = before.endsWith('(−') ? before.slice(0, -2) + m[1] : before + '(−' + m[1];
      } else ex += '−';
    } else {
      // après « = », un chiffre recommence un calcul, un opérateur continue avec le résultat
      if (justDone && /^[0-9,π√(A]/.test(k)) ex = '';
      ex += k;
    }
    justDone = false;
    show();
  };
  el.querySelectorAll('[data-k]').forEach(b => (b.onclick = () => press(b.dataset.k)));
  // ---- réduire en pastille, fermer ----
  const pill = el.querySelector('#calcpill');
  el.calcMini = on => {
    el.classList.toggle('mini', on);
    pill.querySelector('span').textContent = on ? out.textContent.replace(/^= /, '') || (ex ? ex : '') : '';
    if (!on) {
      inn.focus({ preventScroll: true });
      requestAnimationFrame(keepIn);
    }
  };
  el.querySelector('#calcx').onclick = () => (el.hidden = true);
  el.querySelector('#calcm').onclick = () => el.calcMini(true);
  // horizontale : plus large, moins haute (choix mémorisé)
  const setLand = on => {
    el.classList.toggle('land', on);
    el.querySelector('#calcr').setAttribute('aria-pressed', on);
    // reste dans l'écran après le changement de format
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      if (r.right > innerWidth - 4 || r.bottom > innerHeight - 4) {
        el.style.left = el.style.top = '';
        el.style.right = el.style.bottom = '';
        el.style.removeProperty('--co');
      }
    });
  };
  setLand(!!S.calc.land);
  el.querySelector('#calcr').onclick = () => {
    S.calc.land = !S.calc.land;
    setLand(S.calc.land);
    save();
  };
  // la pastille se déplace au doigt et se range contre le bord le plus proche ; un simple toucher la rouvre
  const keepIn = () => {
    const r = el.getBoundingClientRect();
    if (!el.style.left) return;
    el.style.left = Math.max(6, Math.min(innerWidth - r.width - 6, r.left)) + 'px';
    el.style.top = Math.max(6, Math.min(innerHeight - r.height - 6, r.top)) + 'px';
  };
  let pd = null,
    dragged = false;
  pill.onpointerdown = e => {
    const r = el.getBoundingClientRect();
    pd = {
      x: e.clientX,
      y: e.clientY,
      dx: e.clientX - r.left,
      dy: e.clientY - r.top,
      w: r.width,
      h: r.height
    };
    dragged = false;
    pill.setPointerCapture(e.pointerId);
  };
  pill.onpointermove = e => {
    if (!pd) return;
    if (!dragged && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) < 6) return;
    dragged = true;
    el.classList.add('moving');
    el.style.right = el.style.bottom = 'auto';
    el.style.setProperty('--co', '0 0');
    el.style.left = Math.max(4, Math.min(innerWidth - pd.w - 4, e.clientX - pd.dx)) + 'px';
    el.style.top = Math.max(4, Math.min(innerHeight - pd.h - 4, e.clientY - pd.dy)) + 'px';
  };
  pill.onpointerup = () => {
    if (!pd) return;
    pd = null;
    el.classList.remove('moving');
    if (!dragged) return el.calcMini(false);
    // aimantation contre le bord gauche ou droit
    const r = el.getBoundingClientRect(),
      left = r.left + r.width / 2 < innerWidth / 2 ? 8 : innerWidth - r.width - 8;
    el.style.left = left + 'px';
    S.calc.pos = { l: left, t: r.top };
    save();
  };
  pill.onpointercancel = () => ((pd = null), el.classList.remove('moving'));
  // toucher en dehors : la calculatrice se réduit (le geste continue normalement sur la page)
  document.addEventListener(
    'pointerdown',
    e => {
      if (el.hidden || el.classList.contains('mini') || el.contains(e.target)) return;
      if (e.target.closest && e.target.closest('#calcb,#bcalc')) return;
      el.calcMini(true);
    },
    true
  );
  // ---- taille : pincer avec deux doigts (ou Ctrl + molette / pincement du pavé tactile) ----
  const setScale = z => {
    S.calc.z = Math.max(0.6, Math.min(1.4, z));
    el.style.setProperty('--cs', S.calc.z.toFixed(3));
  };
  setScale(S.calc.z || 1);
  let pinch = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  el.addEventListener(
    'touchstart',
    e => {
      if (e.touches.length === 2) pinch = { d: dist(e.touches), z: S.calc.z || 1 };
    },
    { passive: true }
  );
  el.addEventListener(
    'touchmove',
    e => {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      setScale((pinch.z * dist(e.touches)) / pinch.d);
    },
    { passive: false }
  );
  el.addEventListener('touchend', e => {
    if (pinch && e.touches.length < 2) {
      pinch = null;
      S.calc.tip = 1; // le geste est connu : on retire l'astuce
      el.querySelector('.calc-tip').hidden = true;
      save();
    }
  });
  // Safari : empêcher le zoom de la page pendant le pincement sur la calculatrice
  el.addEventListener('gesturestart', e => e.preventDefault());
  el.addEventListener(
    'wheel',
    e => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      setScale((S.calc.z || 1) * Math.exp(-e.deltaY / 200));
      save();
    },
    { passive: false }
  );
  // clavier (sauf si l'on tape dans un champ)
  el.addEventListener('keydown', e => {
    const map = {
      '*': '×',
      x: '×',
      '/': '÷',
      '-': '−',
      '.': ',',
      Enter: '=',
      '=': '=',
      Backspace: 'del',
      Escape: 'C'
    };
    const k = map[e.key] || (/^[0-9+^%(),]$/.test(e.key) ? e.key : null);
    if (k) {
      e.preventDefault();
      press(k);
    }
  });
  // déplacer la fenêtre par son en-tête
  const head = el.querySelector('#calch');
  head.onpointerdown = e => {
    if (e.target.closest('button')) return;
    const r = el.getBoundingClientRect(),
      dx = e.clientX - r.left,
      dy = e.clientY - r.top;
    head.setPointerCapture(e.pointerId);
    head.onpointermove = m => {
      el.style.left = Math.max(4, Math.min(innerWidth - r.width - 4, m.clientX - dx)) + 'px';
      el.style.top = Math.max(4, Math.min(innerHeight - 60, m.clientY - dy)) + 'px';
      el.style.right = 'auto';
      el.style.bottom = 'auto';
      el.style.setProperty('--co', '0 0');
    };
    head.onpointerup = () => (head.onpointermove = null);
  };
  show();
  inn.focus({ preventScroll: true });
}

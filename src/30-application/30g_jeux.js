/**
 * Moteurs de jeux
 *
 * Rendu interactif de chaque type d'exercice (R[kind]) : QCM, vrai/faux, trous, relier, mots croisés, ordre, tri…
 */

const R = {};
// Glisser-déposer au doigt ou à la souris, sans gêner le simple toucher (qui reste un clic).
// root : conteneur ; sel : ce qu'on peut prendre ; tgt : sélecteur des zones de dépôt ;
// drop(source, zone ou null) est appelé au lâcher.
function dnd(root, sel, tgt, drop) {
  $$(sel, root).forEach(src => {
    if (src.disabled) return;
    src.classList.add('dndable');
    src.addEventListener(
      'click',
      ev => {
        if (Date.now() - (+src.dataset.dragt || 0) < 450) {
          ev.stopImmediatePropagation();
          ev.preventDefault();
        }
      },
      true
    );
    src.addEventListener('pointerdown', e => {
      if (e.button > 0 || src.disabled) return;
      const x0 = e.clientX,
        y0 = e.clientY;
      let ghost = null,
        over = null;
      const mv = ev => {
        if (!ghost) {
          if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 7) return;
          const r = src.getBoundingClientRect();
          ghost = src.cloneNode(true);
          ghost.classList.add('dndghost');
          ghost.style.width = r.width + 'px';
          document.body.append(ghost);
          src.classList.add('dndsrc');
          root.classList.add('dnding');
        }
        if (ev.cancelable) ev.preventDefault();
        ghost.style.transform = `translate(${ev.clientX}px,${ev.clientY}px) translate(-50%,-60%) rotate(-3deg) scale(1.06)`;
        ghost.style.visibility = 'hidden';
        const el = document.elementFromPoint(ev.clientX, ev.clientY);
        ghost.style.visibility = '';
        let z = el && el.closest(tgt);
        if (z && !root.contains(z)) z = null;
        if (z !== over) {
          if (over) over.classList.remove('dndover');
          over = z;
          if (over) over.classList.add('dndover');
        }
      };
      const up = ev => {
        removeEventListener('pointermove', mv);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        if (!ghost) return;
        src.dataset.dragt = Date.now();
        ghost.remove();
        src.classList.remove('dndsrc');
        root.classList.remove('dnding');
        if (over) over.classList.remove('dndover');
        if (ev.type !== 'pointercancel') drop(src, over);
      };
      addEventListener('pointermove', mv, { passive: false });
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    });
  });
}
// petite secousse d'un élément
const shakeEl = el => {
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 420);
};
R.qcm = (it, h, done) => {
  const op = shuf(it.a.map((t, k) => ({ t, ok: k === 0 })));
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="opts">${op.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span>${esc(o.t)}</button>`).join('')}</div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const o = op[+b.dataset.k];
        $$('.opt', h).forEach((x, k) => {
          x.disabled = true;
          if (op[k].ok) x.classList.add('ok');
        });
        if (!o.ok) b.classList.add('ko');
        done(o.ok, o.ok ? '' : 'Bonne réponse : ' + it.a[0]);
      })
  );
};
R.symq = (it, h, done) => {
  const pool = SYM.filter(s => s.id !== it.s.id && s.c === it.s.c);
  const op = shuf([it.s, ...shuf(pool).slice(0, 3)]);
  h.innerHTML = `<div class="symbig">${symSvg(it.s)}</div><div class="opts">${op.map((s, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span>${esc(s.n)}</button>`).join('')}</div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const s = op[+b.dataset.k];
        $$('.opt', h).forEach((x, k) => {
          x.disabled = true;
          if (op[k] === it.s) x.classList.add('ok');
        });
        if (s !== it.s) b.classList.add('ko');
        done(s === it.s, s === it.s ? '' : "C'était : " + it.s.n);
      })
  );
};
R.symf = (it, h, done) => {
  const pool = SYM.filter(s => s.id !== it.s.id);
  const op = shuf([it.s, ...shuf(pool).slice(0, 3)]);
  h.innerHTML = `<div class="qt">Touche le symbole : « ${esc(it.s.n)} »</div><div class="symopts">${op.map((s, k) => `<button class="opt" data-k="${k}" aria-label="choix ${k + 1}">${symSvg(s)}</button>`).join('')}</div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const s = op[+b.dataset.k];
        $$('.opt', h).forEach((x, k) => {
          x.disabled = true;
          if (op[k] === it.s) x.classList.add('ok');
        });
        if (s !== it.s) b.classList.add('ko');
        done(s === it.s, s === it.s ? '' : 'Tu as touché : ' + s.n);
      })
  );
};
R.symd = (it, h, done) => {
  h.innerHTML = `<div class="qt">Dessine : « ${esc(it.s.n)} »</div><div class="draw"><canvas width="600" height="400"></canvas><div class="ghost" hidden>${symSvg(it.s)}</div></div><div class="acts"><button class="btn ghost" id="clr">Effacer</button><button class="btn y" id="cmp">Comparer avec le modèle</button></div><div id="self"></div>`;
  const cv = $('canvas', h),
    cx = cv.getContext('2d');
  let dn = false;
  const ink = getComputedStyle(document.body).color;
  cx.strokeStyle = ink;
  cx.lineWidth = 9;
  cx.lineCap = 'round';
  cx.lineJoin = 'round';
  const pt = e => {
    const r = cv.getBoundingClientRect();
    return [((e.clientX - r.left) * cv.width) / r.width, ((e.clientY - r.top) * cv.height) / r.height];
  };
  cv.onpointerdown = e => {
    dn = true;
    cv.setPointerCapture(e.pointerId);
    const [x, y] = pt(e);
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(x + 0.1, y);
    cx.stroke();
  };
  cv.onpointermove = e => {
    if (!dn) return;
    const [x, y] = pt(e);
    cx.lineTo(x, y);
    cx.stroke();
  };
  cv.onpointerup = cv.onpointercancel = () => (dn = false);
  $('#clr', h).onclick = () => cx.clearRect(0, 0, cv.width, cv.height);
  $('#cmp', h).onclick = () => {
    $('.ghost', h).hidden = false;
    $('#self', h).innerHTML =
      `<p style="font-weight:800;margin:12px 0 6px">Le modèle est en vert. Ton dessin est-il juste ?</p><div class="vfrow"><button class="opt" id="sok">Oui, réussi</button><button class="opt" id="sko">Non, à revoir</button></div>`;
    $('#sok', h).onclick = () => {
      $$('#self button', h).forEach(b => (b.disabled = true));
      done(true);
    };
    $('#sko', h).onclick = () => {
      $$('#self button', h).forEach(b => (b.disabled = true));
      done(false);
    };
  };
};
R.vf = (it, h, done) => {
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="vfrow"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const v = b.dataset.v === '1',
          ok = v === it.v;
        $$('.opt', h).forEach(x => {
          x.disabled = true;
          if ((x.dataset.v === '1') === it.v) x.classList.add('ok');
        });
        if (!ok) b.classList.add('ko');
        done(ok, ok ? '' : `C'était ${it.v ? 'VRAI' : 'FAUX'}.`);
      })
  );
};
R.trou = (it, h, done) => {
  const parts = it.t.split(/\[(.+?)\]/),
    ans = parts.filter((_, k) => k % 2);
  const bank = shuf([...ans, ...it.d].map((w, k) => ({ w, k })));
  const fill = ans.map(() => null);
  let cur = 0,
    just = -1;
  const draw = () => {
    h.innerHTML = `<div class="qt" style="margin-bottom:6px">Complète avec les étiquettes : touche-les ou fais-les glisser dans les trous.</div><div class="holes">${parts.map((p, k) => (k % 2 ? `<button class="slot${(k - 1) / 2 === cur ? ' cur' : ''}${(k - 1) / 2 === just ? ' just' : ''}" data-s="${(k - 1) / 2}">${fill[(k - 1) / 2] != null ? esc(bank[fill[(k - 1) / 2]].w) : '&nbsp;'}</button>` : esc(p))).join('')}</div>
  <div class="bank">${bank.map((b, k) => `<button class="chip${fill.includes(k) ? ' used' : ''}" data-b="${k}">${esc(b.w)}</button>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${fill.includes(null) ? 'disabled' : ''}>Valider</button></div>`;
    just = -1;
    $$('.slot', h).forEach(
      s =>
        (s.onclick = () => {
          const k = +s.dataset.s;
          if (fill[k] != null) fill[k] = null;
          cur = k;
          draw();
        })
    );
    const put = (b, k) => {
      const old = fill.indexOf(b);
      if (old >= 0) fill[old] = null;
      fill[k] = b;
      just = k;
      const nx = fill.indexOf(null);
      cur = nx < 0 ? k : nx;
      draw();
    };
    $$('.chip', h).forEach(
      c =>
        (c.onclick = () => {
          let k = fill[cur] == null ? cur : fill.indexOf(null);
          if (k < 0) return;
          put(+c.dataset.b, k);
        })
    );
    dnd(h, '.bank .chip:not(.used)', '.slot', (src, z) => {
      if (z) put(+src.dataset.b, +z.dataset.s);
    });
    $('#ok', h).onclick = check;
  };
  const check = () => {
    let all = true;
    $$('.slot', h).forEach((s, k) => {
      const good = bank[fill[k]].w.trim().toLowerCase() === ans[k].trim().toLowerCase();
      s.classList.add(good ? 'ok' : 'ko');
      s.disabled = true;
      if (!good) {
        all = false;
        s.innerHTML = `<s>${esc(bank[fill[k]].w)}</s>&nbsp;→ ${esc(ans[k])}`;
      }
      s.classList.remove('cur');
    });
    $$('.chip', h).forEach(c => (c.disabled = true));
    $('#ok', h).remove();
    done(all);
  };
  draw();
};
R.rel = (it, h, done) => {
  const L = shuf(it.p.map((p, k) => ({ t: p[0], k }))),
    Rr = shuf(it.p.map((p, k) => ({ t: p[1], k })));
  const COLS = ['#2457c5', '#e65100', '#2e9d3a', '#8e24aa', '#00838f', '#c62828', '#6d4c41', '#c79100'];
  let sel = null,
    err = 0,
    rub = null,
    flash = null;
  const pairs = [];
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="relw"><svg class="rellines" aria-hidden="true"></svg><div class="cols"><div class="opts">${L.map(x => `<button class="opt" data-l="${x.k}"><span class="pb"></span>${esc(x.t)}</button>`).join('')}</div><div class="opts">${Rr.map(x => `<button class="opt" data-r="${x.k}"><span class="pb"></span>${esc(x.t)}</button>`).join('')}</div></div></div><p class="relhint">Touche un élément de chaque colonne, ou relie-les d’un trait.</p>`;
  const wrap = $('.relw', h),
    svg = $('.rellines', h);
  const btn = (side, k) => $(`[data-${side}="${k}"]`, h);
  const anchor = (b, side) => {
    const r = b.getBoundingClientRect(),
      w = wrap.getBoundingClientRect();
    return [(side === 'l' ? r.right : r.left) - w.left, r.top + r.height / 2 - w.top];
  };
  const curve = (a, b) => {
    const m = (a[0] + b[0]) / 2;
    return `M${a[0]} ${a[1]}C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`;
  };
  const lines = () => {
    if (!wrap.isConnected) return;
    const w = wrap.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${w.width} ${w.height}`);
    let s = pairs
      .map(
        p =>
          `<path d="${curve(anchor(btn('l', p.l), 'l'), anchor(btn('r', p.r), 'r'))}" stroke="${p.col}" class="rl"/>`
      )
      .join('');
    if (flash)
      s += `<path d="${curve(anchor(btn('l', flash.l), 'l'), anchor(btn('r', flash.r), 'r'))}" class="rl bad"/>`;
    if (rub) s += `<path d="${curve(rub.a, rub.b)}" class="rl rub"/>`;
    svg.innerHTML = s;
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(lines) : null;
  if (ro) ro.observe(wrap);
  const selectB = (side, k) => {
    $$('.cols .opt', h).forEach(x => x.classList.remove('sel'));
    sel = { side, k };
    btn(side, k).classList.add('sel');
  };
  const tryPair = (l, r) => {
    const lb = btn('l', l),
      rbn = btn('r', r);
    $$('.cols .opt', h).forEach(x => x.classList.remove('sel'));
    sel = null;
    if (it.p[r][1] === it.p[l][1]) {
      const col = COLS[pairs.length % COLS.length];
      pairs.push({ l, r, col });
      [lb, rbn].forEach(b => {
        b.classList.add('done');
        b.style.setProperty('--pc', col);
        $('.pb', b).textContent = pairs.length;
      });
      lines();
      if (typeof fxSound === 'function') fxSound('tick');
      if (pairs.length === it.p.length) {
        if (ro) ro.disconnect();
        setTimeout(lines, 50);
        done(err === 0, err ? `${err} erreur${err > 1 ? 's' : ''} en route.` : '');
      }
    } else {
      err++;
      shakeEl(lb);
      shakeEl(rbn);
      flash = { l, r };
      lines();
      setTimeout(() => {
        flash = null;
        lines();
      }, 450);
    }
  };
  const onPick = (side, k) => {
    const b = btn(side, k);
    if (b.classList.contains('done')) return;
    if (!sel || sel.side === side) return selectB(side, k);
    side === 'r' ? tryPair(sel.k, k) : tryPair(k, sel.k);
  };
  $$('[data-l]', h).forEach(b => (b.onclick = () => onPick('l', +b.dataset.l)));
  $$('[data-r]', h).forEach(b => (b.onclick = () => onPick('r', +b.dataset.r)));
  // relier d'un trait : on part d'un élément et on lâche sur l'autre colonne
  $$('.cols .opt', h).forEach(b =>
    b.addEventListener('pointerdown', e => {
      if (e.button > 0 || b.classList.contains('done')) return;
      const side = b.dataset.l != null ? 'l' : 'r',
        k = +(b.dataset.l ?? b.dataset.r);
      const x0 = e.clientX,
        y0 = e.clientY;
      let moving = false;
      const mv = ev => {
        if (!moving && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
        if (!moving) {
          moving = true;
          selectB(side, k);
        }
        if (ev.cancelable) ev.preventDefault();
        const w = wrap.getBoundingClientRect();
        rub = { a: anchor(b, side), b: [ev.clientX - w.left, ev.clientY - w.top] };
        lines();
      };
      const up = ev => {
        removeEventListener('pointermove', mv);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        if (!moving) return;
        b.dataset.dragt = Date.now();
        rub = null;
        lines();
        const el = document.elementFromPoint(ev.clientX, ev.clientY);
        const t = el && el.closest('.cols .opt');
        if (!t || !h.contains(t) || t.classList.contains('done')) return;
        const s2 = t.dataset.l != null ? 'l' : 'r';
        if (s2 === side) return selectB(s2, +(t.dataset.l ?? t.dataset.r));
        side === 'l' ? tryPair(k, +t.dataset.r) : tryPair(+t.dataset.l, k);
      };
      addEventListener('pointermove', mv, { passive: false });
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    })
  );
  $$('.cols .opt', h).forEach(b =>
    b.addEventListener(
      'click',
      ev => {
        if (Date.now() - (+b.dataset.dragt || 0) < 450) ev.stopImmediatePropagation();
      },
      true
    )
  );
  requestAnimationFrame(lines);
};
R.err = (it, h, done) => {
  const m = it.t.match(/^(.*?)\{(.+?)\|(.+?)\}(.*)$/),
    toks = [];
  const add = (s, g) =>
    s
      .split(/\s+/)
      .filter(Boolean)
      .forEach(w => toks.push({ w, g }));
  add(m[1], 0);
  add(m[2], 1);
  add(m[4], 0);
  h.innerHTML = `<div class="qt" style="margin-bottom:6px">Une erreur s'est glissée dans la phrase : touche-la.</div><div class="words">${toks.map((t, k) => `<button class="w" data-k="${k}">${esc(t.w)}</button>`).join(' ')}</div><div id="fx"></div>`;
  $$('.w', h).forEach(
    b =>
      (b.onclick = () => {
        const t = toks[+b.dataset.k];
        $$('.w', h).forEach(x => (x.disabled = true));
        $$('.w', h).forEach((x, k) => {
          if (toks[k].g) x.classList.add('ok');
        });
        if (!t.g) b.classList.add('ko');

        done(!!t.g);
      })
  );
};
R.ord = (it, h, done) => {
  let pool = shuf(it.s.map((s, k) => ({ s, k })));
  if (pool.every((p, k) => p.k === k)) pool.reverse();
  let locked = false;
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><p class="ordhint">Fais glisser les étapes (poignée ⠿) ou utilise les flèches pour les remettre dans l’ordre.</p><div class="olist sortl">${pool
    .map(
      (p, k) =>
        `<div class="oitem" data-k="${p.k}"><span class="grip" aria-hidden="true">⠿</span><span class="n">${k + 1}</span><span class="ot">${esc(p.s)}</span><span class="oarr"><button data-mv="-1" aria-label="Monter">▲</button><button data-mv="1" aria-label="Descendre">▼</button></span></div>`
    )
    .join('')}</div><div class="acts"><button class="btn y" id="ok">Valider</button></div>`;
  const list = $('.sortl', h);
  const renum = () => $$('.oitem', list).forEach((el, k) => ($('.n', el).textContent = k + 1));
  // animation douce quand un élément change de place
  const flip = (els, mutate) => {
    const a = els.map(e => e.getBoundingClientRect().top);
    mutate();
    if (FX_CALM && FX_CALM()) return;
    els.forEach((e, k) => {
      const d = a[k] - e.getBoundingClientRect().top;
      if (d && e.animate)
        e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], {
          duration: 170,
          easing: 'ease-out'
        });
    });
  };
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-mv]');
    if (!b || locked) return;
    const el = b.closest('.oitem'),
      d = +b.dataset.mv;
    const other = d < 0 ? el.previousElementSibling : el.nextElementSibling;
    if (!other) return;
    flip([el, other], () => (d < 0 ? list.insertBefore(el, other) : list.insertBefore(other, el)));
    renum();
  });
  let drag = null;
  list.addEventListener('pointerdown', e => {
    const el = e.target.closest('.oitem');
    if (!el || locked || e.button > 0 || e.target.closest('button')) return;
    if (e.pointerType === 'touch' && !e.target.closest('.grip')) return;
    e.preventDefault();
    try {
      el.setPointerCapture(e.pointerId);
    } catch (er) {}
    drag = { el, y0: e.clientY, top0: el.getBoundingClientRect().top, id: e.pointerId };
    el.classList.add('lift');
  });
  list.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const el = drag.el;
    const want = drag.top0 + (e.clientY - drag.y0);
    el.style.transform = '';
    const mid = want + el.offsetHeight / 2;
    const prev = el.previousElementSibling,
      next = el.nextElementSibling;
    if (next) {
      const r = next.getBoundingClientRect();
      if (mid > r.top + r.height / 2) flip([next], () => list.insertBefore(next, el));
    }
    if (prev) {
      const r = prev.getBoundingClientRect();
      if (mid < r.top + r.height / 2) flip([prev], () => list.insertBefore(el, prev));
    }
    el.style.transform = `translateY(${want - el.getBoundingClientRect().top}px)`;
    renum();
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const el = drag.el;
    drag = null;
    const d = el.style.transform;
    el.style.transform = '';
    el.classList.remove('lift');
    if (d && el.animate && !(FX_CALM && FX_CALM()))
      el.animate([{ transform: d }, { transform: 'none' }], { duration: 150, easing: 'ease-out' });
  };
  list.addEventListener('pointerup', drop);
  list.addEventListener('pointercancel', drop);
  $('#ok', h).onclick = () => {
    locked = true;
    let all = true;
    $$('.oitem', list).forEach((el, k) => {
      const g = +el.dataset.k === k;
      if (!g) all = false;
      el.classList.add(g ? 'ok' : 'ko');
      $$('button', el).forEach(b => (b.disabled = true));
    });
    $('#ok', h).remove();
    done(all, all ? '' : 'Bon ordre : ' + it.s.map((s, k) => `${k + 1}) ${s}`).join(' · '));
  };
};
R.tri = (it, h, done) => {
  const cats = Object.keys(it.g),
    chips = shuf(cats.flatMap(c => it.g[c].map(w => ({ w, c }))));
  const where = chips.map(() => null);
  let sel = null,
    just = -1;
  const draw = () => {
    const chipH = k =>
      `<button class="chip${sel === k ? ' sel' : ''}${just === k ? ' just' : ''}" data-c="${k}">${esc(chips[k].w)}</button>`;
    h.innerHTML = `<div class="qt">${esc(it.t)}</div><p style="margin:-6px 0 8px;color:var(--ink2);font-weight:700;font-size:14px">Fais glisser chaque étiquette dans sa case (ou touche l’étiquette, puis la case).</p><div class="bank" data-k="-1">${chips.map((c, k) => (where[k] == null ? chipH(k) : '')).join('') || '<span style="color:var(--ink2)">Tout est rangé !</span>'}</div>
  <div class="buckets">${cats.map((c, ci) => `<div class="bucket${sel != null ? ' hot' : ''}" data-k="${ci}" role="button" tabindex="0"><h4>${esc(c)}</h4>${chips.map((x, k) => (where[k] === ci ? chipH(k) : '')).join('')}</div>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${where.includes(null) ? 'disabled' : ''}>Valider</button></div>`;
    just = -1;
    $$('.chip', h).forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          const k = +b.dataset.c;
          sel = sel === k ? null : k;
          draw();
        })
    );
    const place = (k, zone) => {
      where[k] = zone < 0 ? null : zone;
      just = k;
      sel = null;
      draw();
    };
    $$('.bucket', h).forEach(b => {
      b.onclick = () => {
        if (sel == null) return;
        place(sel, +b.dataset.k);
      };
      b.onkeydown = e => {
        if ((e.key === 'Enter' || e.key === ' ') && sel != null) {
          e.preventDefault();
          place(sel, +b.dataset.k);
        }
      };
    });
    dnd(h, '.chip', '.bucket, .bank', (src, z) => {
      if (z) place(+src.dataset.c, +z.dataset.k);
    });
    $('#ok', h).onclick = () => {
      let all = true;
      $$('.bucket .chip', h).forEach(b => {
        const k = +b.dataset.c,
          g = cats[where[k]] === chips[k].c;
        if (!g) all = false;
        b.classList.add(g ? 'ok' : 'ko');
        b.disabled = true;
      });
      $$('.bucket', h).forEach(b => (b.onclick = null));
      $('#ok', h).remove();
      done(all, all ? '' : 'Les étiquettes en rouge sont mal rangées.');
    };
  };
  draw();
};
R.num = (it, h, done) => {
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><form class="numrow" id="f"><input id="v" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse"><span class="u">${esc(it.u || '')}</span></form><p style="color:var(--ink2);font-size:14px;font-weight:700;margin:6px 0 0">Virgule ou point acceptés. Arrondis raisonnablement.</p><div class="acts"><button class="btn y" id="ok">Valider</button></div>`;
  const go2 = e => {
    if (e) e.preventDefault();
    const raw = $('#v', h).value.replace(/\s/g, '').replace(',', '.');
    if (raw === '' || isNaN(+raw)) return toast('Entre un nombre');
    const v = +raw,
      r = it.r;
    const ok =
      it.tol === 0 ? Math.abs(v - r) < 1e-6 : Math.abs(v - r) <= Math.max(Math.abs(r) * it.tol, 0.005);
    $('#v', h).disabled = true;
    $('#ok', h).remove();
    $('#v', h).style.borderColor = ok ? 'var(--ok)' : 'var(--ko)';
    done(ok, `Réponse attendue : ${String(Math.round(r * 1000) / 1000).replace('.', ',')} ${it.u || ''}`);
  };
  $('#f', h).onsubmit = go2;
  $('#ok', h).onclick = go2;
  setTimeout(() => {
    const i = $('#v', h);
    if (i && matchMedia('(pointer:fine)').matches) i.focus();
  }, 50);
};
// --- mots croisés ---
function buildCW(list) {
  const words = list.map(([w, q]) => ({ w: norm(w), q })).filter(x => x.w.length >= 3);
  let best = null;
  for (let att = 0; att < 40; att++) {
    const order = [words[0], ...shuf(words.slice(1))].sort((a, b) => (att % 2 ? 0 : b.w.length - a.w.length));
    const G = new Map(),
      D = new Map(),
      placed = [];
    const key = (r, c) => r + ',' + c;
    const can = (w, r, c, dr, dc, first) => {
      if (G.has(key(r - dr, c - dc)) || G.has(key(r + dr * w.length, c + dc * w.length))) return -1;
      let x = 0;
      for (let i = 0; i < w.length; i++) {
        const rr = r + dr * i,
          cc = c + dc * i,
          k = key(rr, cc);
        if (G.has(k)) {
          if (G.get(k) !== w[i] || D.get(k) === (dr ? 'v' : 'h') || D.get(k) === 'x') return -1;
          x++;
        } else {
          if (G.has(key(rr + dc, cc + dr)) || G.has(key(rr - dc, cc - dr))) return -1;
        }
      }
      return first || x ? x : -1;
    };
    const put = (o, r, c, dr, dc) => {
      for (let i = 0; i < o.w.length; i++) {
        const k = key(r + dr * i, c + dc * i);
        D.set(k, G.has(k) ? 'x' : dr ? 'v' : 'h');
        G.set(k, o.w[i]);
      }
      placed.push({ ...o, r, c, dir: dr ? 'v' : 'h' });
    };
    put(order[0], 0, 0, 0, 1);
    for (const o of order.slice(1)) {
      const opts = [];
      for (const [k, ch] of G) {
        const [r0, c0] = k.split(',').map(Number);
        for (let i = 0; i < o.w.length; i++)
          if (o.w[i] === ch)
            for (const [dr, dc] of [
              [0, 1],
              [1, 0]
            ]) {
              const r = r0 - dr * i,
                c = c0 - dc * i,
                s = can(o.w, r, c, dr, dc);
              if (s > 0) opts.push([s + Math.random(), r, c, dr, dc]);
            }
      }
      if (opts.length) {
        opts.sort((a, b) => b[0] - a[0]);
        const [, r, c, dr, dc] = opts[0];
        put(o, r, c, dr, dc);
      }
    }
    let r0 = 1e9,
      c0 = 1e9,
      r1 = -1e9,
      c1 = -1e9;
    for (const k of G.keys()) {
      const [r, c] = k.split(',').map(Number);
      r0 = Math.min(r0, r);
      c0 = Math.min(c0, c);
      r1 = Math.max(r1, r);
      c1 = Math.max(c1, c);
    }
    const sc = placed.length * 100 - (r1 - r0 + 1) * (c1 - c0 + 1) * 0.5 - Math.abs(r1 - r0 - (c1 - c0)) * 3;
    if (!best || sc > best.sc)
      best = {
        sc,
        placed: placed.map(p => ({ ...p, r: p.r - r0, c: p.c - c0 })),
        R: r1 - r0 + 1,
        C: c1 - c0 + 1
      };
  }
  const st = new Map();
  let n = 0;
  best.placed
    .sort((a, b) => a.r - b.r || a.c - b.c)
    .forEach(p => {
      const k = p.r + ',' + p.c;
      if (!st.has(k)) st.set(k, ++n);
      p.n = st.get(k);
    });
  return best;
}
R.cw = (it, h, done) => {
  const B = it.B || buildCW(it.w),
    cells = {};
  B.placed.forEach((p, wi) => {
    for (let i = 0; i < p.w.length; i++) {
      const r = p.r + (p.dir === 'v' ? i : 0),
        c = p.c + (p.dir === 'h' ? i : 0),
        k = r + ',' + c;
      (cells[k] || (cells[k] = { ch: p.w[i], ws: [] })).ws.push(wi);
    }
  });
  const avail = Math.min(h.clientWidth || 320, 640);
  const cs = Math.max(20, Math.min(38, Math.floor((avail - (B.C - 1) * 2) / B.C)));
  let cur = 0;
  const clue = d =>
    B.placed
      .map((p, k) => [p, k])
      .filter(([p]) => p.dir === d)
      .map(([p, k]) => `<li data-w="${k}"><b>${p.n}.</b> ${esc(p.q)} (${p.w.length})</li>`)
      .join('');
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="scroll"><div class="cwgrid" style="--cs:${cs}px;grid-template-columns:repeat(${B.C},var(--cs))">${Array.from(
    { length: B.R * B.C },
    (_, i) => {
      const r = Math.floor(i / B.C),
        c = i % B.C,
        k = r + ',' + c,
        x = cells[k];
      if (!x) return '<div class="cwc b"></div>';
      const nb = B.placed.find(p => p.r === r && p.c === c);
      return `<div class="cwc" data-k="${k}">${nb ? `<span class="nb">${nb.n}</span>` : ''}<input autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="case"></div>`;
    }
  ).join('')}</div></div>
 <div class="clues"><div><h4>Horizontalement →</h4><ol>${clue('h')}</ol></div><div><h4>Verticalement ↓</h4><ol>${clue('v')}</ol></div></div>
 <div class="acts"><button class="btn ghost" id="hint">Une lettre</button><button class="btn ghost" id="sol">Solution</button><button class="btn y" id="ok">Vérifier</button></div>`;
  const inp = k => $(`.cwc[data-k="${k}"] input`, h);
  const wcells = wi => {
    const p = B.placed[wi];
    return Array.from(
      { length: p.w.length },
      (_, i) => p.r + (p.dir === 'v' ? i : 0) + ',' + (p.c + (p.dir === 'h' ? i : 0))
    );
  };
  const hl = () => {
    $$('.cwc', h).forEach(c => c.classList.remove('hl'));
    wcells(cur).forEach(k => $(`.cwc[data-k="${k}"]`, h).classList.add('hl'));
    $$('.clues li', h).forEach(l => l.classList.toggle('cur', +l.dataset.w === cur));
  };
  let hints = 0,
    finished = false;
  $$('.cwc input', h).forEach(i => {
    const k = i.parentNode.dataset.k;
    // La case garde toujours UNE lettre : taper dans une case pleine remplace la lettre.
    let prev = '';
    const advance = () => {
      const cs2 = wcells(cur),
        p = cs2.indexOf(k);
      if (p >= 0 && p < cs2.length - 1) inp(cs2[p + 1]).focus();
    };
    const put = ch => {
      i.value = prev = ch;
      i.parentNode.classList.remove('ko', 'ok');
      if (ch) advance();
    };
    i.onfocus = () => {
      prev = i.value;
      if (!cells[k].ws.includes(cur)) cur = cells[k].ws[0];
      hl();
    };
    i.onclick = () => {
      const ws = cells[k].ws;
      if (ws.length > 1 && ws.includes(cur) && document.activeElement === i) {
        cur = ws[(ws.indexOf(cur) + 1) % ws.length];
        hl();
      }
    };
    // cas général (Safari, Chrome) : on intercepte la lettre avant qu'elle s'ajoute
    i.addEventListener('beforeinput', e => {
      if (e.inputType !== 'insertText' || !e.data) return;
      e.preventDefault();
      const ch = norm(e.data).slice(-1);
      if (ch) put(ch);
    });
    // secours (saisie prédictive, autres claviers) : on garde la lettre nouvellement tapée
    i.oninput = () => {
      const v = norm(i.value);
      let ch = v;
      if (v.length > 1)
        ch =
          (prev && v.startsWith(prev)
            ? v.slice(prev.length)
            : prev && v.endsWith(prev)
              ? v.slice(0, -prev.length)
              : v
          ).slice(-1) || v.slice(-1);
      if (ch) put(ch);
      else i.value = prev = '';
    };
    i.onkeydown = e => {
      if (e.key === 'Backspace' && !i.value) {
        const cs2 = wcells(cur),
          p = cs2.indexOf(k);
        if (p > 0) {
          e.preventDefault();
          const pr = inp(cs2[p - 1]);
          pr.value = '';
          pr.focus();
        }
      }
    };
  });
  $$('.clues li', h).forEach(
    l =>
      (l.onclick = () => {
        cur = +l.dataset.w;
        const f = wcells(cur).find(k => !inp(k).value) || wcells(cur)[0];
        inp(f).focus();
      })
  );
  const check = () => {
    let all = true;
    for (const k in cells) {
      const i = inp(k),
        g = i.value === cells[k].ch;
      i.parentNode.classList.toggle('ok', g && !!i.value);
      i.parentNode.classList.toggle('ko', !g && !!i.value);
      if (!g) all = false;
    }
    B.placed.forEach((p, wi) =>
      $(`.clues li[data-w="${wi}"]`, h).classList.toggle(
        'done',
        wcells(wi).every(k => inp(k).value === cells[k].ch)
      )
    );
    return all;
  };
  $('#ok', h).onclick = () => {
    if (finished) return;
    if (check()) {
      finished = true;
      $$('.cwc input', h).forEach(i => (i.disabled = true));
      done(
        hints <= (it.maxH != null ? it.maxH : 2),
        hints ? `Avec ${hints} lettre${hints > 1 ? 's' : ''} d'aide.` : 'Grille complète sans aide !'
      );
    } else toast('Il reste des cases vides ou fausses (en rouge).');
  };
  $('#hint', h).onclick = () => {
    const k = wcells(cur).find(k => inp(k).value !== cells[k].ch);
    if (!k) return;
    inp(k).value = cells[k].ch;
    hints++;
    check();
  };
  $('#sol', h).onclick = () => {
    if (finished) return;
    finished = true;
    for (const k in cells) {
      inp(k).value = cells[k].ch;
      inp(k).disabled = true;
    }
    check();
    done(false, 'Grille révélée : rejoue-la plus tard pour la réussir seul.');
  };
  if (it.give)
    B.placed.forEach((p, wi) => {
      const k = wcells(wi)[0],
        i = inp(k);
      i.value = cells[k].ch;
      i.disabled = true;
      i.parentNode.classList.add('given');
    });
  hl();
};
// --- mots mêlés ---
R.ws = (it, h, done) => {
  const words = it.w.map(([w]) => norm(w)).filter(w => w.length <= 11);
  const n = Math.min(12, Math.max(9, ...words.map(w => w.length)));
  let G, placed;
  for (let a = 0; a < 60; a++) {
    G = Array.from({ length: n }, () => Array(n).fill(''));
    placed = [];
    for (const w of shuf(words)) {
      let ok = false;
      for (let t = 0; t < 120 && !ok; t++) {
        const [dr, dc] = pick([
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 1],
          [1, 0]
        ]);
        const r = ri(0, n - 1 - dr * (w.length - 1)),
          c = ri(0, n - 1 - dc * (w.length - 1));
        if (r < 0 || c < 0) continue;
        if ([...w].every((ch, i) => !G[r + dr * i][c + dc * i] || G[r + dr * i][c + dc * i] === ch)) {
          [...w].forEach((ch, i) => (G[r + dr * i][c + dc * i] = ch));
          placed.push({ w, r, c, dr, dc });
          ok = true;
        }
      }
    }
    if (placed.length >= Math.min(words.length, 6)) break;
  }
  const AB = 'AEIOURSTLNCMDP';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!G[r][c]) G[r][c] = pick(AB.split(''));
  const avail = Math.min(h.clientWidth || 320, 560),
    cs = Math.max(22, Math.min(40, Math.floor((avail - (n - 1) * 3) / n)));
  const found = new Set();
  const HUES = [205, 25, 130, 285, 180, 345, 45, 95, 240, 0, 160, 310];
  let a = null,
    over = false;
  h.innerHTML = `<div class="qt">Retrouve les ${placed.length} mots cachés (→, ↓ ou en diagonale ↘). Fais glisser du doigt sur le mot, ou touche sa 1re lettre puis la dernière.</div><div class="ws" style="--cs:${cs}px;grid-template-columns:repeat(${n},var(--cs))">${G.flatMap((row, r) => row.map((ch, c) => `<button data-r="${r}" data-c="${c}">${ch}</button>`)).join('')}</div><div class="wlist">${placed.map(p => `<span data-w="${p.w}">${p.w}</span>`).join('')}</div><div class="acts"><button class="btn ghost" id="give">J'abandonne</button></div>`;
  const cell = (r, c) => $(`.ws button[data-r="${r}"][data-c="${c}"]`, h);
  const mark = (p, hue) => {
    for (let i = 0; i < p.w.length; i++) {
      const b = cell(p.r + p.dr * i, p.c + p.dc * i);
      b.classList.add('f');
      b.style.setProperty('--wh', hue);
      b.style.animationDelay = i * 40 + 'ms';
    }
    const s = $(`.wlist span[data-w="${p.w}"]`, h);
    s.classList.add('f');
    s.style.setProperty('--wh', hue);
  };
  // cases entre deux points (droite, bas, diagonale, ou l'inverse)
  const path = (r0, c0, r1, c1) => {
    const dr = Math.sign(r1 - r0),
      dc = Math.sign(c1 - c0),
      len = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0));
    if (!(r0 === r1 || c0 === c1 || Math.abs(r1 - r0) === Math.abs(c1 - c0))) return null;
    return Array.from({ length: len + 1 }, (_, i) => [r0 + dr * i, c0 + dc * i]);
  };
  const paint = cells => {
    $$('.ws button.a', h).forEach(b => b.classList.remove('a'));
    (cells || []).forEach(([r, c]) => cell(r, c).classList.add('a'));
  };
  const tryPair = (s, e) => {
    const p = placed.find(
      p =>
        !found.has(p.w) &&
        ((p.r === s[0] &&
          p.c === s[1] &&
          p.r + p.dr * (p.w.length - 1) === e[0] &&
          p.c + p.dc * (p.w.length - 1) === e[1]) ||
          (p.r === e[0] &&
            p.c === e[1] &&
            p.r + p.dr * (p.w.length - 1) === s[0] &&
            p.c + p.dc * (p.w.length - 1) === s[1]))
    );
    paint(null);
    if (p) {
      found.add(p.w);
      mark(p, HUES[(found.size - 1) % HUES.length]);
      if (typeof fxSound === 'function') fxSound('tick');
      if (found.size === placed.length) {
        over = true;
        $('#give', h).remove();
        done(true, 'Tous les mots sont trouvés !');
      }
      return true;
    }
    shakeEl(cell(e[0], e[1]));
    return false;
  };
  const grid = $('.ws', h);
  let dr = null;
  const at = ev => {
    const el = document.elementFromPoint(ev.clientX, ev.clientY);
    const b = el && el.closest('.ws button');
    return b && grid.contains(b) ? [+b.dataset.r, +b.dataset.c] : null;
  };
  grid.addEventListener('pointerdown', e => {
    if (over || e.button > 0) return;
    const p = at(e);
    if (!p) return;
    e.preventDefault();
    dr = { s: p, e: p, id: e.pointerId };
    try {
      grid.setPointerCapture(e.pointerId);
    } catch (er) {}
    paint([p]);
  });
  grid.addEventListener('pointermove', e => {
    if (!dr || e.pointerId !== dr.id) return;
    const p = at(e);
    if (!p) return;
    const cells = path(dr.s[0], dr.s[1], p[0], p[1]);
    if (cells) {
      dr.e = p;
      paint(cells);
    }
  });
  const up = e => {
    if (!dr || e.pointerId !== dr.id) return;
    const d = dr;
    dr = null;
    if (e.type === 'pointercancel') return paint(a ? [a] : null);
    if (d.e[0] !== d.s[0] || d.e[1] !== d.s[1]) {
      a = null;
      tryPair(d.s, d.e);
      return;
    }
    tap(d.s);
  };
  // simple toucher : première lettre, puis dernière
  const tap = q => {
    if (!a) {
      a = q;
      paint([a]);
    } else if (a[0] === q[0] && a[1] === q[1]) {
      a = null;
      paint(null);
    } else {
      const s = a;
      a = null;
      if (!path(s[0], s[1], q[0], q[1])) {
        paint(null);
        shakeEl(cell(q[0], q[1]));
      } else tryPair(s, q);
    }
  };
  grid.addEventListener('pointerup', up);
  grid.addEventListener('pointercancel', up);
  // au clavier (Entrée / Espace sur une lettre)
  grid.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (e.detail !== 0 || !b || over) return;
    tap([+b.dataset.r, +b.dataset.c]);
  });
  $('#give', h).onclick = () => {
    over = true;
    placed.forEach((p, k) => !found.has(p.w) && mark(p, 0));
    $$('.ws button', h).forEach(b => b.classList.add('gave'));
    $('#give', h).remove();
    done(found.size === placed.length, `${found.size} mot(s) trouvé(s) sur ${placed.length}.`);
  };
};
// --- mot mystère ---
R.hang = (it, h, done) => {
  const w = norm(it.w[0]),
    clue = it.w[1],
    got = new Set();
  let lives = 7,
    over = false,
    last = null;
  const fuse = (on, blown) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="${on ? 'var(--ink)' : 'var(--ko)'}" stroke-width="2" class="${blown ? 'blown' : ''}" style="opacity:${on ? 1 : 0.4}">${on ? IC.fuse : IC.fuse + '<path d="M10 9l4 6"/>'}</svg>`;
  const draw = () => {
    const win = [...w].every(ch => got.has(ch));
    const hit = last && w.includes(last);
    h.innerHTML = `<div class="qt">Indice : ${esc(clue)}</div><div class="fuses${last && !hit ? ' zap' : ''}" aria-label="${lives} fusibles restants">${Array.from({ length: 7 }, (_, i) => fuse(i < lives, last && !hit && i === lives)).join('')}</div><div class="mystery">${[...w].map(ch => `<span class="${ch === last ? 'pop' : ''}${over && !got.has(ch) ? ' miss' : ''}">${got.has(ch) || over ? ch : ''}</span>`).join('')}</div><div class="kbd">${'AZERTYUIOPQSDFGHJKLMWXCVBN'
      .split('')
      .map(
        ch =>
          `<button data-l="${ch}" ${got.has(ch) || over || win ? 'disabled' : ''} class="${got.has(ch) ? (w.includes(ch) ? 'ok' : 'no') : ''}">${ch}</button>`
      )
      .join('')}</div><p class="kbdh">Tu peux aussi taper les lettres au clavier.</p>`;
    $$('.kbd button', h).forEach(b => (b.onclick = () => guess(b.dataset.l)));
  };
  const guess = l => {
    if (over || got.has(l)) return;
    got.add(l);
    last = l;
    if (!w.includes(l)) {
      lives--;
      if (typeof fxSound === 'function') fxSound('ko');
    } else if (typeof fxSound === 'function') fxSound('tick');
    if (lives <= 0) over = true;
    const win2 = [...w].every(ch => got.has(ch));
    if (win2) over = true;
    draw();
    if (win2) done(true, `Le mot était ${w}.`);
    else if (lives <= 0) done(false, `Le mot était ${w}.`);
    if (over) removeEventListener('keydown', key);
  };
  const key = e => {
    if (!h.isConnected) return removeEventListener('keydown', key);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tg = e.target;
    if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
    const l = norm(e.key);
    if (l.length === 1 && e.key.length === 1) {
      e.preventDefault();
      guess(l);
    }
  };
  addEventListener('keydown', key);
  draw();
};
// --- memory ---
R.mem = (it, h, done) => {
  const cards = shuf(
    it.p.flatMap((p, k) => [
      { t: p[0], k, s: p.s0, side: 0 },
      { t: p[1], k, s: p.s1, side: 1 }
    ])
  );
  const pairOK = (x, y) =>
    x.k === y.k || (x.side !== y.side && (x.side ? it.p[y.k][1] === x.t : it.p[x.k][1] === y.t));
  let up = [],
    got = 0,
    moves = 0,
    lock = false;
  const face = c => (c.s ? symSvg(c.s) : esc(c.t));
  h.innerHTML = `<div class="qt">Retourne deux cartes qui vont ensemble.</div><div class="mem">${cards.map((c, i) => `<button class="mc" data-i="${i}" aria-label="Carte ${i + 1}"><span class="mci"><span class="mcf"><span class="back">?</span></span><span class="mcb">${face(c)}</span></span></button>`).join('')}</div><p id="mv" class="memmv">0 coup</p>`;
  const el = j => $(`.mc[data-i="${j}"]`, h);
  $$('.mc', h).forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.i;
        if (lock || up.includes(i) || b.classList.contains('done')) return;
        b.classList.add('up');
        up.push(i);
        if (up.length === 2) {
          moves++;
          $('#mv', h).textContent = moves + (moves > 1 ? ' coups' : ' coup');
          const [a, c] = up;
          if (pairOK(cards[a], cards[c])) {
            lock = true;
            setTimeout(() => {
              [a, c].forEach(j => el(j).classList.add('done'));
              if (typeof fxSound === 'function') fxSound('tick');
              lock = false;
            }, 380);
            up = [];
            if (++got === it.p.length) {
              // Le Memory fait aussi appel à la chance : on ne perd jamais, on note le nombre de coups.
              const n = it.p.length,
                st = moves <= 2 * n ? 3 : moves <= 3 * n ? 2 : 1,
                key = 'memcoups:' + n,
                prev = S.best[key];
              if (!prev || moves < prev) S.best[key] = moves;
              save();
              setTimeout(
                () =>
                  done(
                    true,
                    `Terminé en ${moves} coups (minimum possible : ${n}) ${'★'.repeat(st)}${'☆'.repeat(3 - st)}. ${
                      !prev
                        ? ''
                        : moves < prev
                          ? `Nouveau record, l'ancien était ${prev} coups.`
                          : `Ton record : ${prev} coups.`
                    }`
                  ),
                450
              );
            }
          } else {
            lock = true;
            setTimeout(() => [a, c].forEach(j => el(j).classList.add('nope')), 350);
            setTimeout(() => {
              [a, c].forEach(j => el(j).classList.remove('up', 'nope'));
              up = [];
              lock = false;
            }, 1000);
          }
        }
      })
  );
};

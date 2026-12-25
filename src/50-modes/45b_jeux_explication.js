/**
 * Jeux d'action : l'explication après une réponse, juste ou fausse
 *
 * Le jeu s'arrête, on lit, on repart quand on veut. Réglage : S.jxEx = 'tout' (par défaut), 'faux' ou 'non'.
 */
const JX_EX = ['tout', 'faux', 'non'];
const jxExplOn = ok => {
  const m = S.jxEx || 'tout';
  return m === 'tout' || (m === 'faux' && !ok);
};
/** Explication d'une question : la sienne, sinon la phrase du cours qui s'en approche le plus. */
function jxExplTxt(it) {
  const x = String(it.x || '').trim();
  if (x && !/^(Cours|Tableau du cours|Vocabulaire) ?:/.test(x)) return x;
  const c = courseFor(it) || courseFor(it, 3);
  return c ? c.txt : x.replace(/^(Cours|Tableau du cours|Vocabulaire) ?: ?/, '');
}
/** Animation du cours liée à la question, s'il y en a une. */
const jxExplAnim = it => {
  const c = courseFor(it, 3);
  return c ? anPour(c.m, c.h)[0] : null;
};
/** ov : affiche une carte par-dessus le jeu · bon : la bonne réponse · donne : la réponse choisie · suite : on repart */
function jxExpl(ov, it, ok, bon, donne, suite) {
  const an = jxExplAnim(it);
  ov(`<div class="rn-card sv-card jx-ex ${ok ? 'ok' : 'ko'}"><h3>${ok ? pick(['Exact !', 'Bien vu !', 'C’est ça !']) : donne ? 'Pas cette fois' : 'Trop tard'}</h3>
 <p class="rn-qq">${esc(it.t)}</p><p class="jx-bon">${ic('okc')}<span>${esc(bon)}</span></p>${!ok && donne ? `<p class="jx-pris">Tu avais pris : ${esc(donne)}</p>` : ''}
 <p class="jx-tx">${esc(jxExplTxt(it))}</p>${an ? `<button class="an-voir" data-anv="${an.id}">${ic('lire')} ${esc(an.t)}</button>` : ''}
 <button class="btn y rn-go" id="jxc" disabled>Continuer</button><button class="jx-op" id="jxo">${ok ? 'Ne plus m’arrêter quand j’ai juste' : 'Ne plus m’arrêter pour lire'}</button></div>`);
  const b = document.getElementById('jxc'),
    o = document.getElementById('jxo');
  // on jouait à toute vitesse : le bouton attend un instant pour ne pas être touché par accident
  setTimeout(() => (b.disabled = false), 420);
  b.onclick = suite;
  o.onclick = () => {
    S.jxEx = ok ? 'faux' : 'non';
    save();
    toast('C’est noté. Tu peux changer d’avis dans les réglages du jeu.');
    suite();
  };
}
/**
 * Question de secours ratée : on le dit tout de suite, en haut, avec le score et le record.
 * n : score, rec : ancien record, u : unité, quoi : ce qui s'arrête, b : boutons (HTML).
 */
const jxPerdu = (n, rec, u, quoi, b) => {
  const f = v => dNum(v) + u,
    bat = n > rec && n > 0;
  return `<div class="jx-per${bat ? ' rec' : ''}"><h3>${bat ? 'Perdu, mais record battu !' : 'C’est perdu'}</h3><p>${quoi}</p><div class="jx-pn"><span><b>${f(n)}</b>cette partie</span><span><b>${rec ? f(rec) : 'aucun'}</b>${bat ? 'ancien record' : 'ton record'}</span></div><p class="jx-pd">${bat ? (rec ? `${f(n - rec)} de plus que ton ancien record.` : 'Ton premier record.') : n === rec ? 'Tout juste ton record.' : `Il te manquait ${f(rec - n)} pour ton record.`}</p>${b}</div>`;
};
/** Fin de partie : toutes les questions posées, avec l'explication. L = [{ it, d, ok }] */
function jxRevoir(L) {
  if (!L.length) return '';
  const f = L.filter(x => !x.ok).length,
    art = ({ it, d, ok }) =>
      `<article class="${ok ? 'ok' : ''}"><p class="rn-qq">${ok ? '✓ ' : ''}${esc(it.t)}</p>${ok ? '' : `<p class="rn-given">Tu avais pris : <b>${esc(d)}</b></p>`}<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div></article>`;
  return `<details class="sv-err"><summary>Revoir mes ${L.length > 1 ? `${L.length} questions` : 'questions'}${f ? ` · ${f} erreur${f > 1 ? 's' : ''}` : ''}</summary>${[
    ...L
  ]
    .sort((a, b) => !!a.ok - !!b.ok)
    .map(art)
    .join('')}</details>`;
}
/** Trois boutons pour les réglages d'un jeu */
const jxExplSeg = () =>
  `<div class="rn-f">Explication après une réponse<div class="rn-seg" id="jxs" style="grid-template-columns:repeat(3,1fr)">${['toujours', 'si j’ai faux', 'jamais'].map((n, i) => `<button data-x="${JX_EX[i]}" aria-pressed="${(S.jxEx || 'tout') === JX_EX[i]}">${n}</button>`).join('')}</div></div>`;
const jxExplBind = r => {
  const g = r.querySelector('#jxs');
  if (g)
    g.querySelectorAll('button').forEach(
      b =>
        (b.onclick = () => {
          S.jxEx = b.dataset.x;
          save();
          g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
        })
    );
};
/**
 * Un geste du doigt = une seule action. gesteJeu(hôte, { libre(e), h(-1|1), v(-1|1), tap(x 0..1) }).
 * Le sens est lu dès 16 px s'il est franc. Tant que le doigt continue, il ne se passe plus rien : pour recommencer,
 * on lève le doigt, on marque un arrêt, ou on repart nettement dans un autre sens.
 */
function gesteJeu(root, o) {
  let P = null;
  const fait = (q, ax, s, x, y) => {
    q.d = ax + s;
    q.x0 = x;
    q.y0 = y;
    q.fait = true;
    ax === 'h' ? o.h(s) : o.v(s);
  };
  root.addEventListener('pointerdown', e => {
    if (!o.libre(e)) return;
    P = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      x: e.clientX,
      y: e.clientY,
      t: e.timeStamp,
      tm: e.timeStamp,
      d: '',
      fait: false
    };
  });
  root.addEventListener('pointermove', e => {
    const q = P;
    if (!q || e.pointerId !== q.id || !o.libre(e, true)) return;
    const x = e.clientX,
      y = e.clientY,
      t = e.timeStamp;
    // le doigt s'est arrêté puis repart : c'est un nouveau geste
    if (q.d && t - q.tm > 110) {
      q.d = '';
      q.x0 = q.x;
      q.y0 = q.y;
    }
    const mx = Math.abs(x - q.x),
      my = Math.abs(y - q.y);
    if (mx + my > 1.5) q.tm = t;
    q.x = x;
    q.y = y;
    const h = q.d[0] === 'h',
      s = q.d ? +q.d.slice(1) : 0;
    // le doigt poursuit sa course : le point de départ le suit, rien ne se déclenche
    if (h && (x - q.x0) * s > 0) {
      q.x0 = x;
      if (mx >= my) q.y0 += (y - q.y0) * 0.6;
    } else if (q.d && !h && (y - q.y0) * s > 0) {
      q.y0 = y;
      if (my >= mx) q.x0 += (x - q.x0) * 0.6;
    }
    const dx = x - q.x0,
      dy = y - q.y0,
      ax = Math.abs(dx),
      ay = Math.abs(dy);
    if (!q.d) {
      const net = Math.max(ax, ay) > 34 ? 1 : 1.25;
      if (ax >= 16 && ax >= ay * net) fait(q, 'h', Math.sign(dx), x, y);
      else if (ay >= 20 && ay > ax * net) fait(q, 'v', Math.sign(dy), x, y);
      return;
    }
    // après une première action : demi-tour, ou changement d'axe bien marqué
    if (h ? ax >= 36 && ax > ay : ax >= 44 && ax > ay * 1.7) fait(q, 'h', Math.sign(dx), x, y);
    else if (h ? ay >= 44 && ay > ax * 1.7 : ay >= 36 && ay > ax) fait(q, 'v', Math.sign(dy), x, y);
  });
  root.addEventListener('pointerup', e => {
    const q = P;
    if (!q || e.pointerId !== q.id) return;
    P = null;
    if (q.fait || !o.libre(e, true)) return;
    const dx = e.clientX - q.x0,
      dy = e.clientY - q.y0,
      ax = Math.abs(dx),
      ay = Math.abs(dy),
      dt = e.timeStamp - q.t;
    // petit coup de doigt trop court pour le seuil : c'était bien un geste, pas une touche
    if (Math.max(ax, ay) >= 8) {
      if (dt < 420) ax >= ay ? o.h(Math.sign(dx)) : o.v(Math.sign(dy));
    } else if (dt < 280) o.tap((e.clientX - root.getBoundingClientRect().left) / root.clientWidth);
  });
  root.addEventListener('pointercancel', e => P && e.pointerId === P.id && (P = null));
}

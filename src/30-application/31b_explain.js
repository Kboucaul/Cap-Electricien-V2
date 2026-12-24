/**
 * Correction expliquée
 *
 * Correction, explication et passage du cours retrouvé automatiquement (index pondéré).
 */

const STOPW = new Set(
  'les des une un le la de du et en au aux est sont pour par sur dans avec sans qui que quoi dont son sa ses leur leurs plus moins tres tout tous toute toutes cette ces cet ce il elle ils elles on nous vous pas ne se sa doit peut faut etre avoir fait comme mais ou donc car si quand alors entre apres avant chaque meme aussi tres bien quel quelle quels quelles combien pourquoi comment vrai faux reponse complete cours chapitre question correspond'.split(
    ' '
  )
);
const nrm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
// mots courts du métier qu'on garde malgré leur longueur
const SHORTW = new Set('ohm vmc kva kwh cos tbt ddr ups bt ht dj id pe ve pv gtb'.split(' '));
const tokz = s =>
  (nrm(s).match(/[a-z0-9]+(?:,[0-9]+)?/g) || []).filter(
    w => (w.length >= 4 || /\d/.test(w) || SHORTW.has(w)) && !STOPW.has(w)
  );
let CIDX = null;
function cIdx() {
  if (CIDX) return CIDX;
  const L = [],
    df = {};
  for (const m of MODS) {
    let h = m.t,
      tb = null;
    for (const raw of m.cours.split('\n')) {
      const ln = raw.trim();
      if (!ln) {
        tb = null;
        continue;
      }
      if (ln.startsWith('#')) {
        h = ln
          .replace(/^#+\s*/, '')
          .replace(/^\d+\.\s*/, '')
          .replace(/\*/g, '');
        tb = null;
        continue;
      }
      let txt;
      if (ln.startsWith('|')) {
        const cells = ln
          .replace(/^\||\|$/g, '')
          .split('|')
          .map(c => c.replace(/\*/g, '').trim());
        if (!tb) {
          tb = cells;
          continue;
        }
        txt =
          cells[0] +
          ' : ' +
          cells
            .slice(1)
            .map((c, i) => (tb[i + 1] ? tb[i + 1].toLowerCase() + ' ' : '') + c)
            .join(' ; ');
      } else txt = ln.replace(/^(- |> |! |= |~ )/, '').replace(/\*/g, '');
      if (txt.length < 25) continue;
      const tk = new Set(tokz(txt));
      if (!tk.size) continue;
      L.push({ m: m.id, mt: m.t, h, txt, tk });
      tk.forEach(w => (df[w] = (df[w] || 0) + 1));
    }
  }
  const N = L.length;
  const idf = w => Math.log(N / (df[w] || 1));
  return (CIDX = { L, idf });
}
for (const m of MODS) for (const e of m.ex) if (!e._m) e._m = m.id;
function answerText(it) {
  switch (it.k) {
    case 'qcm':
      return it.a[0];
    case 'trou':
      return (it.t.match(/\[(.+?)\]/g) || []).map(x => x.slice(1, -1)).join(' ');
    case 'err': {
      const m = it.t.match(/\{(.+?)\|(.+?)\}/);
      return m ? m[2] : '';
    }
    case 'num':
      return String(it.r);
    default:
      return '';
  }
}
function courseFor(it, min = 7) {
  const { L, idf } = cIdx(),
    mid = it._m || (it.m && it.m.id);
  // formules et unités : on les traduit en mots pour retrouver la bonne section
  const formula = t =>
    t
      .replace(/Ω/g, ' ohm ')
      .replace(/\b([UIR])\s*=\s*[UIR]\s*[×x*\/]\s*[UIR]\b/g, " loi d'ohm ")
      .replace(/\bP\s*=\s*U\s*[×x*]\s*I\b/g, ' puissance ')
      .replace(/\bkWh\b/g, ' énergie ');
  const q = new Set(
    tokz(
      formula(String(it.t || '').replace(/[\[\]{}|]/g, ' ') + ' ' + answerText(it) + ' ' + String(it.x || ''))
    )
  );
  // mots de la réponse (sans les nombres seuls, trop fréquents pour départager les sections)
  const ans = new Set(tokz(formula(answerText(it))).filter(w => !/^[\d,]+$/.test(w)));
  if (!q.size) return null;
  let best = null,
    bs = 0;
  for (const l of L) {
    let s = 0,
      hitA = 0;
    q.forEach(w => {
      if (l.tk.has(w)) {
        s += idf(w);
        if (ans.has(w)) hitA++;
      }
    });
    // un mot de la question présent dans le titre de la section compte davantage
    const ht = l.htk || (l.htk = new Set(tokz(l.h)));
    q.forEach(w => {
      if (ht.has(w)) s += idf(w) * 2;
    });
    if (ans.size && !hitA) s *= 0.35;
    if (l.m === mid) s *= 2.5;
    if (s > bs) {
      bs = s;
      best = l;
    }
  }
  return bs >= min ? best : null;
}
const FMTN = v => String(Math.round(v * 1000) / 1000).replace('.', ',');
function correctionHTML(it) {
  switch (it.k) {
    case 'qcm':
      return `la bonne réponse est <b>${esc(it.a[0])}</b>.`;
    case 'vf':
      return `c'est <b>${it.v ? 'VRAI' : 'FAUX'}</b>.`;
    case 'trou':
      return `« ${it.t
        .split(/\[(.+?)\]/)
        .map((p, k) => (k % 2 ? `<b>${esc(p)}</b>` : esc(p)))
        .join('')} »`;
    case 'err': {
      const m = it.t.match(/^(.*?)\{(.+?)\|(.+?)\}(.*)$/);
      return m
        ? `il fallait <b>${esc(m[3])}</b> et non « ${esc(m[2])} ». La phrase juste : « ${esc(m[1])}<b>${esc(m[3])}</b>${esc(m[4])} »`
        : '';
    }
    case 'num':
      return `<b>${FMTN(it.r)} ${esc(it.u || '')}</b>.`;
    case 'ord':
      return `<ol class="corrl">${it.s.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
    case 'tri':
      return `<ul class="corrl">${Object.entries(it.g)
        .map(([g, xs]) => `<li><b>${esc(g)}</b> : ${xs.map(esc).join(', ')}</li>`)
        .join('')}</ul>`;
    case 'rel':
      return `<ul class="corrl">${it.p.map(([a, b]) => `<li>${esc(a)} → <b>${esc(b)}</b></li>`).join('')}</ul>`;
    case 'symq':
    case 'symf':
    case 'symd':
      return it.s ? `c'est le symbole <b>${esc(it.s.n)}</b>.` : '';
    case 'multi':
      return `sélecteur <b>${MF.find(x => x[0] === it.f)[1]}</b> (${MFN[it.f]}), pointe rouge sur <b>${MS.find(x => x[0] === it.s)[1]}</b>, branchement <b>${MB.find(x => x[0] === it.b)[1].toLowerCase()}</b>.`;
    default:
      return '';
  }
}
// Le bloc complet de correction affiché après chaque exercice
function explainHTML(it, ok, extra) {
  const corr = correctionHTML(it);
  const x = it.x && String(it.x).trim();
  const skipExtra = /^(Bonne réponse|C'était|Réponse attendue|Bon ordre)/.test(extra || '');
  const it2 = it.k === 'rel' ? { ...it, t: it.t + ' ' + it.p.flat().join(' ') } : it,
    meth = methTxt(it);
  const c = ['cw', 'mem', 'ws', 'hang', 'multi'].includes(it.k)
    ? null
    : !x || x.length < 100 || /^Cours :|^Tableau du cours|^Vocabulaire :/.test(x)
      ? courseFor(it2)
      : null;
  const parts = [];
  if (corr) parts.push(`<span class="corr"><b>Correction :</b> ${corr}</span>`);
  if (extra && !skipExtra) parts.push(`<span class="ex">${esc(extra)}</span>`);
  if (x && !/^Cours :|^Tableau du cours|^Vocabulaire :/.test(x))
    parts.push(`<span class="ex"><b>Explication :</b> ${esc(x)}</span>`);
  if (meth) parts.push(`<span class="ex"><b>Méthode :</b> ${esc(meth)}</span>`);
  if (c)
    parts.push(
      `<span class="ex course"><b>Dans le cours</b> <small>(${esc(c.mt)} › ${esc(c.h)})</small> : ${esc(c.txt)}</span>`
    );
  else if (x && /^Cours :|^Tableau du cours|^Vocabulaire :/.test(x))
    parts.push(`<span class="ex"><small>${esc(x)}</small></span>`);
  // bouton de rappel : le passage du cours concerné, sinon le cours du chapitre
  const link = c || (['cw', 'mem', 'ws', 'hang', 'multi'].includes(it.k) ? null : courseFor(it, 3)),
    mid = it._m || (it.m && it.m.id);
  if (link)
    parts.push(
      `<button class="tocours" data-cm="${esc(link.m)}" data-ch="${esc(link.h)}" data-ct="${esc(link.txt.slice(0, 80))}">${ic('book')} Revoir ce point du cours <small>${esc(link.h)}</small></button>`
    );
  else if (mid && MODS.some(m => m.id === mid))
    parts.push(
      `<button class="tocours" data-cm="${esc(mid)}" data-ch="" data-ct="">${ic('book')} Revoir le cours du chapitre</button>`
    );
  // une animation explique cette partie du cours : on peut la lancer sans quitter l'exercice
  const an = link ? anPour(link.m, link.h)[0] : null;
  if (an)
    parts.push(
      `<button class="tocours" data-anv="${an.id}">${ic('lire')} Voir l'animation <small>${esc(an.t)}</small></button>`
    );
  return parts.join('');
}

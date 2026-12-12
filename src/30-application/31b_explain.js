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
const tokz = s =>
  (nrm(s).match(/[a-z0-9]+(?:,[0-9]+)?/g) || []).filter(
    w => (w.length >= 4 || /\d/.test(w)) && !STOPW.has(w)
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
      } else txt = ln.replace(/^(- |> |! |= )/, '').replace(/\*/g, '');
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
function courseFor(it) {
  const { L, idf } = cIdx(),
    mid = it._m || (it.m && it.m.id);
  const q = new Set(tokz(String(it.t || '').replace(/[\[\]{}|]/g, ' ') + ' ' + answerText(it)));
  const ans = new Set(tokz(answerText(it)));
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
    if (ans.size && !hitA) s *= 0.35;
    if (l.m === mid) s *= 1.5;
    if (s > bs) {
      bs = s;
      best = l;
    }
  }
  return bs >= 7 ? best : null;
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
  const c = ['rel', 'tri', 'cw', 'ord', 'mem', 'ws', 'hang', 'multi'].includes(it.k)
    ? null
    : !x || x.length < 40 || /^Cours :|^Tableau du cours|^Vocabulaire :/.test(x)
      ? courseFor(it)
      : null;
  const parts = [];
  if (corr) parts.push(`<span class="corr"><b>Correction :</b> ${corr}</span>`);
  if (extra && !skipExtra) parts.push(`<span class="ex">${esc(extra)}</span>`);
  if (x && !/^Cours :|^Tableau du cours|^Vocabulaire :/.test(x))
    parts.push(`<span class="ex"><b>Explication :</b> ${esc(x)}</span>`);
  if (c)
    parts.push(
      `<span class="ex course"><b>Dans le cours</b> <small>(${esc(c.mt)} › ${esc(c.h)})</small> : ${esc(c.txt)}</span>`
    );
  else if (x && /^Cours :|^Tableau du cours|^Vocabulaire :/.test(x))
    parts.push(`<span class="ex"><small>${esc(x)}</small></span>`);
  return parts.join('');
}

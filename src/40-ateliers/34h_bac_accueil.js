/**
 * Bac à sable — accueil et bibliothèque
 *
 * L'accueil propose de reprendre le montage en cours, de partir d'un plan vide, ou de choisir
 * dans la bibliothèque : expériences guidées, défis, montages du CAP, montages enregistrés.
 * Chaque carte montre une vraie image du montage, dessinée par le même moteur que le plan.
 * La même bibliothèque s'ouvre depuis le menu du plan de travail.
 */

const bacFini = () => BAC_EXP.filter(e => ((S.bac || {}).fini || {})[e.id]).length;
const bacDefN = () => BAC_DEFIS.filter(d => ((S.bac || {}).def || {})[d.id]).length;
const BAC_EXP_ORD = () => BAC_EXP_G.flatMap(([, ids]) => ids);
// l'expérience suivante : dans l'ordre de la bibliothèque, d'abord celles qui ne sont pas terminées
function bacExpNext(id) {
  const L = BAC_EXP_ORD(),
    i = L.indexOf(id),
    R = [...L.slice(i + 1), ...L.slice(0, Math.max(0, i))],
    f = (S.bac || {}).fini || {},
    n = R.find(x => !f[x]) || (id ? null : L[0]);
  return n ? BAC_EXP.find(e => e.id === n) : null;
}
function bacDefNext(id) {
  const i = BAC_DEFIS.findIndex(d => d.id === id),
    f = (S.bac || {}).def || {};
  return [...BAC_DEFIS.slice(i + 1), ...BAC_DEFIS.slice(0, Math.max(0, i))].find(d => !f[d.id]) || null;
}
const bacFromDefi = D => ({ ...bacNew(), def: D.id });
const bacNom = B =>
  (B.exp && (BAC_EXP.find(e => e.id === B.exp) || {}).t) ||
  (B.def && (BAC_DEFIS.find(d => d.id === B.def) || {}).t) ||
  (B.cir && (CIRCUITS[B.cir] || {}).t) ||
  'Plan libre';

// images dessinées seulement quand la carte arrive à l'écran
function bacLazy(root, get) {
  const L = $$('[data-prev]', root),
    paint = el => {
      if (el.dataset.ok) return;
      el.dataset.ok = 1;
      const B = get(el.dataset.prev);
      if (B) el.innerHTML = bacMini(B);
    };
  if (!('IntersectionObserver' in window)) return L.forEach(paint);
  const io = new IntersectionObserver(
    es => {
      for (const e of es)
        if (e.isIntersecting) {
          io.unobserve(e.target);
          paint(e.target);
        }
    },
    { rootMargin: '200px' }
  );
  L.forEach(el => io.observe(el));
}

/**
 * Bibliothèque des montages.
 * @param {Element} r - conteneur
 * @param {{tab?: string, load: (B: object) => void}} o
 */
function bacBiblio(r, o) {
  let tab = o.tab || 'exp';
  const s = () => S.bac || (S.bac = { cur: null, saves: [] }),
    prev = k => `<span class="bib-p" data-prev="${k}"></span>`,
    get = k => {
      const [t, id, w] = k.split(':');
      if (t === 'e') return bacFromExp(BAC_EXP.find(x => x.id === id));
      if (t === 'c') return bacFromCircuit(id, w === '1');
      if (t === 's') return bacMig(JSON.parse(JSON.stringify(s().saves[+id].B)));
    };
  const draw = () => {
    const fini = s().fini || {},
      pas = s().pas || {},
      def = s().def || {},
      sv = s().saves || [];
    let h = '';
    if (tab === 'exp')
      h = BAC_EXP_G.map(
        ([g, ids]) =>
          `<h4 class="bib-h">${esc(g)}</h4><div class="bib-g">${ids
            .map(id => BAC_EXP.find(e => e.id === id))
            .filter(Boolean)
            .map(e => {
              const n = (pas[e.id] || []).length;
              return `<button class="bib-c${fini[e.id] ? ' ok' : ''}" data-o="e:${e.id}">${prev('e:' + e.id)}<b>${esc(e.t)}</b><small>${esc(e.d)}</small><em>${fini[e.id] ? '✓ Terminée' : n ? `${n}/${e.obs.length} étapes` : `${e.obs.length} étapes`}</em></button>`;
            })
            .join('')}</div>`
      ).join('');
    if (tab === 'def') {
      const G = [...new Set(BAC_DEFIS.map(d => d.g))];
      h = `<p class="bib-d">Un objectif, un plan vide : à toi de choisir le matériel et de câbler. La simulation constate la réussite.</p>${G.map(
        g =>
          `<h4 class="bib-h">${esc(g)}</h4><div class="bib-l">${BAC_DEFIS.filter(d => d.g === g)
            .map(
              d =>
                `<button class="bib-r${def[d.id] ? ' ok' : ''}" data-o="d:${d.id}"><i>${ic(def[d.id] ? 'okc' : 'flag')}</i><span><b>${esc(d.t)}</b><small>${esc(d.d)}</small></span></button>`
            )
            .join('')}</div>`
      ).join('')}`;
    }
    if (tab === 'cap')
      h = `<p class="bib-d">Les ${Object.keys(CIRCUITS).length} montages de l'atelier de câblage : déjà câblés pour les tester et les casser, ou à câbler toi-même.</p>${[
        ...new Set(Object.values(CIRCUITS).map(C => C.cat))
      ]
        .map(
          c =>
            `<h4 class="bib-h">${esc(c)}</h4><div class="bib-g">${Object.entries(CIRCUITS)
              .filter(([, C]) => C.cat === c)
              .map(
                ([id, C]) =>
                  `<div class="bib-c">${prev(`c:${id}:1`)}<b>${esc(C.t)}</b><small>${'★'.repeat(C.lvl)}${'☆'.repeat(3 - C.lvl)}</small><span class="bib-2"><button data-o="c:${id}:1">Câblé</button><button data-o="c:${id}:0">À câbler</button></span></div>`
              )
              .join('')}</div>`
        )
        .join('')}`;
    if (tab === 'mes')
      h = sv.length
        ? `<div class="bib-g">${sv
            .map(
              (x, k) =>
                `<div class="bib-c">${prev('s:' + k)}<b>${esc(x.n)}</b><small>${new Date(x.t).toLocaleDateString('fr-FR')} · ${x.B.devs.length} appareils, ${x.B.wires.length} fils</small><span class="bib-2"><button data-o="s:${k}">Ouvrir</button><button class="ko" data-rm="${k}" aria-label="Supprimer ${esc(x.n)}">${ic('trash')}</button></span></div>`
            )
            .join('')}</div>`
        : '<p class="bib-d">Aucun montage enregistré. Sur le plan de travail, menu ☰ puis « Enregistrer ».</p>';
    const T = [
      ['exp', 'Expériences', `${bacFini()}/${BAC_EXP.length}`],
      ['def', 'Défis', `${bacDefN()}/${BAC_DEFIS.length}`],
      ['cap', 'CAP', Object.keys(CIRCUITS).length],
      ['mes', 'Mes montages', sv.length]
    ];
    r.innerHTML = `<div class="bib-t" role="tablist">${T.map(([k, n, c]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${n}<em>${c}</em></button>`).join('')}</div>${h}`;
    $$('[data-tab]', r).forEach(
      b =>
        (b.onclick = () => {
          tab = b.dataset.tab;
          draw();
        })
    );
    $$('[data-o]', r).forEach(
      b =>
        (b.onclick = () => {
          const [t, id] = b.dataset.o.split(':');
          o.load(t === 'd' ? bacFromDefi(BAC_DEFIS.find(d => d.id === id)) : get(b.dataset.o));
        })
    );
    $$('[data-rm]', r).forEach(
      b =>
        (b.onclick = () => {
          if (!b.dataset.sure) {
            b.dataset.sure = 1;
            b.textContent = 'Sûr ?';
            return setTimeout(() => {
              if (b.isConnected) ((b.innerHTML = ic('trash')), delete b.dataset.sure);
            }, 2500);
          }
          s().saves.splice(+b.dataset.rm, 1);
          save();
          draw();
        })
    );
    bacLazy(r, get);
  };
  draw();
}

function bacHome(back = home) {
  carnetAtelier('eclairage');
  S.bac = S.bac || { cur: null, saves: [] };
  const cur = S.bac.cur && S.bac.cur.devs && S.bac.cur.devs.length ? S.bac.cur : null,
    me = () => bacHome(back),
    open = B => go(() => bacOpen(B, me, false)),
    ne = bacExpNext(null),
    nd = bacDefNext(null);
  app.innerHTML = `<div class="wrap bh"><button class="back" id="bk">${ic('back')} Retour</button>
<header class="bh-h"><h2>Bac à sable</h2><p>Pose le matériel, câble, mets sous tension, mesure, provoque des défauts. Tout est calculé, et tu peux te tromper sans danger.</p></header>
${cur ? `<button class="bh-cur" id="bhc"><span class="bib-p" data-prev="cur"></span><span class="bh-ct"><small>Reprendre</small><b>${esc(bacNom(cur))}</b><em>${cur.devs.length} appareils, ${cur.wires.length} fils</em></span></button>` : ''}
<div class="bh-3"><button id="bhn"><i>${ic('plus')}</i><b>Plan vide</b><small>Construis ce que tu veux</small></button>${ne ? `<button id="bhe"><i>${ic('flask')}</i><b>${esc(ne.t)}</b><small>${bacFini() ? 'Prochaine expérience' : 'Commence par ici'}</small></button>` : ''}${nd ? `<button id="bhd"><i>${ic('flag')}</i><b>${esc(nd.t)}</b><small>Prochain défi</small></button>` : ''}</div>
<div class="bib" id="bib"></div></div>`;
  $('#bk').onclick = () => go(back);
  $('#bhn').onclick = () => open(bacNew());
  if (cur) {
    $('#bhc').onclick = () => open(cur);
    bacLazy($('#bhc'), () => bacMig(JSON.parse(JSON.stringify(cur))));
  }
  if (ne) $('#bhe').onclick = () => open(bacFromExp(ne));
  if (nd) $('#bhd').onclick = () => open(bacFromDefi(nd));
  bacBiblio($('#bib'), { load: open });
}

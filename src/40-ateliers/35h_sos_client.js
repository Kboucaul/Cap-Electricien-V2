/**
 * Le client, dessiné, et la façon de lui poser des questions
 *
 * pnjSvg(nom, humeur) : un visage par nom, toujours le même · sosScene(st, nom, humeur) : l'entrée du logement ·
 * quGrille(hôte, o) : les thèmes en grosses tuiles, puis les questions du thème, avec la réponse gardée dessous.
 */
/** Nombre tiré d'un texte : le même client garde la même tête. */
const pnjN = (s, k) => {
  let h = 7 + k * 31;
  for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  return h;
};
function pnjSvg(nom, hum = 0) {
  // un personnage de l'histoire garde son visage partout
  const hk = Object.keys(HI_PERSO).find(k => HI_PERSO[k].n === nom);
  if (hk)
    return `<svg class="pnj" viewBox="0 0 160 190" aria-hidden="true"><g transform="translate(5.6,4) scale(.62)">${hiPerso(hk, ['i', 'n', 'c'][hum]).replace('class="hi-bo"', 'class="hi-bo pnj-o"')}</g></svg>`;
  const fem = /^Mme|^Mlle/.test(nom),
    P = (k, L) => L[pnjN(nom, k) % L.length],
    [pe, om] = P(1, [
      ['#f2c9a5', '#dda984'],
      ['#e6b38a', '#cc946a'],
      ['#c98f62', '#ab7348'],
      ['#8d5a3a', '#724529'],
      ['#f6d6b8', '#e2b592']
    ]),
    ch = P(2, ['#3a2a20', '#6d4526', '#1f1c22', '#a8a29c', '#c08a3e', '#8f3d22']),
    [ve, vo] = P(3, [
      ['#2f6fb5', '#24578f'],
      ['#c2503f', '#9c3d2f'],
      ['#3f8a63', '#306b4c'],
      ['#7a5aa6', '#5f4585'],
      ['#d69a35', '#ae7a22'],
      ['#4b5a78', '#38455e']
    ]),
    co = P(4, fem ? [0, 1, 2, 3] : [0, 1, 2, 3, 4]),
    lun = pnjN(nom, 5) % 3 === 0,
    barbe = !fem && pnjN(nom, 6) % 3,
    // sourcils et bouche selon l'humeur : 0 inquiet, 1 attentif, 2 rassuré
    so = [
      ['M56 62q8 -7 16 -4', 'M88 58q8 -3 16 4'],
      ['M56 60q8 -5 16 -2', 'M88 58q8 -3 16 2'],
      ['M56 58q8 -5 16 -1', 'M88 57q8 -4 16 1']
    ][hum],
    bo = ['M69 99q11 -7 22 0', 'M69 97q11 3 22 0', 'M66 94q14 14 28 0'][hum];
  const dos = fem
      ? [
          `<path d="M40 74q-2 -44 40 -44t40 44q6 34 -2 62h-76q-8 -28 -2 -62z" fill="${ch}"/>`,
          `<path d="M43 74q-3 -42 37 -42t37 42q2 20 -4 34h-66q-6 -14 -4 -34z" fill="${ch}"/>`,
          `<circle cx="80" cy="24" r="15" fill="${ch}"/><path d="M44 72q-2 -40 36 -40t36 40z" fill="${ch}"/>`,
          `<path d="M42 74q-3 -43 38 -43t38 43q3 18 6 26q-14 8 -22 2h-44q-8 6 -22 -2q3 -8 6 -26z" fill="${ch}"/>`
        ][co]
      : '',
    dev = fem
      ? [
          `<path d="M45 72q0 -34 36 -34t34 34q-10 -4 -16 -18q-20 16 -54 18z" fill="${ch}"/>`,
          `<path d="M45 70q2 -33 35 -33t35 33q-9 -3 -12 -13q-22 8 -46 0q-3 10 -12 13z" fill="${ch}"/>`,
          `<path d="M46 66q4 -30 34 -30t34 30q-14 -14 -34 -14t-34 14z" fill="${ch}"/>`,
          `<path d="M45 72q-1 -35 36 -35t34 35q-6 -12 -22 -20q-14 16 -48 20z" fill="${ch}"/>`
        ][co]
      : [
          `<path d="M45 68q-3 -36 35 -36t35 36q-5 -14 -12 -17q-20 7 -46 0q-8 5 -12 17z" fill="${ch}"/>`,
          `<path d="M45 70q-6 -30 14 -36q26 -10 46 8q14 10 10 28q-4 -14 -10 -18q-26 4 -44 -6q-10 6 -16 24z" fill="${ch}"/>`,
          `<path d="M44 74q-2 -14 4 -20l2 22z M116 74q2 -14 -4 -20l-2 22z" fill="${ch}"/>`,
          `<path d="M45 68q-2 -35 35 -35t35 35q-3 -13 -9 -18l-5 -5l-6 4l-7 -6l-8 6l-8 -6l-8 6l-7 -4l-5 6q-5 5 -7 17z" fill="${ch}"/>`,
          `<path d="M43 56q2 -26 37 -26t37 26l12 4q-2 5 -12 4h-74z" fill="${vo}"/>`
        ][co];
  return `<svg class="pnj" viewBox="0 0 160 190" aria-hidden="true">${dos}
 <path d="M6 192q0 -52 44 -60h60q44 8 44 60z" fill="${ve}"/><path d="M60 131l20 22l20 -22l8 2l-28 34l-28 -34z" fill="${vo}"/>
 <path d="M65 108h30v24q-15 16 -30 0z" fill="${om}"/>
 <circle cx="45" cy="78" r="8" fill="${pe}"/><circle cx="115" cy="78" r="8" fill="${pe}"/>
 <path d="M46 68q0 -30 34 -30t34 30v14q0 36 -34 36t-34 -36z" fill="${pe}"/>
 ${barbe === 1 ? `<path d="M46 82q2 38 34 38t34 -38q-4 12 -14 11q-20 -9 -40 0q-10 1 -14 -11z" fill="${ch}"/>` : ''}
 ${dev}
 <g class="pnj-y"><ellipse cx="65" cy="73" rx="4.2" ry="5.2" fill="#1d2233"/><ellipse cx="95" cy="73" rx="4.2" ry="5.2" fill="#1d2233"/><circle cx="66.5" cy="71" r="1.5" fill="#fff"/><circle cx="96.5" cy="71" r="1.5" fill="#fff"/></g>
 ${lun ? '<g fill="none" stroke="#2a3350" stroke-width="2.6"><circle cx="65" cy="73" r="11.5"/><circle cx="95" cy="73" r="11.5"/><path d="M76.5 72q3.5 -3 7 0M53.5 72l-8 -2M106.5 72l8 -2"/></g>' : ''}
 <g fill="none" stroke="${ch === '#a8a29c' ? '#837c76' : ch}" stroke-width="3.6" stroke-linecap="round"><path d="${so[0]}"/><path d="${so[1]}"/></g>
 <path d="M80 76q5 9 -1 12" fill="none" stroke="${om}" stroke-width="3" stroke-linecap="round"/>
 ${barbe === 2 ? `<path d="M62 94q9 -7 18 -3q9 -4 18 3q-9 4 -18 1q-9 3 -18 -1z" fill="${ch}"/>` : ''}
 ${hum === 0 ? '' : `<g fill="#e2705a" opacity=".26"><circle cx="55" cy="87" r="7"/><circle cx="105" cy="87" r="7"/></g>`}
 <path class="pnj-b" d="${bo}" fill="none" stroke="#8e3a30" stroke-width="3.6" stroke-linecap="round"/><ellipse class="pnj-o" cx="80" cy="98" rx="8" ry="6" fill="#6d2620"/></svg>`;
}
/** Le chef : même trait, casque jaune et barbe grise. */
const CHEF_SVG = `<svg class="chf" viewBox="30 14 100 112" aria-hidden="true"><path d="M20 150q6 -22 40 -22h40q34 0 40 22z" fill="#ff7a1f"/><path d="M46 70q0 -30 34 -30t34 30v12q0 36 -34 36t-34 -36z" fill="#e6b38a"/><path d="M46 82q2 40 34 40t34 -40q-4 12 -14 11q-20 -9 -40 0q-10 1 -14 -11z" fill="#c9c4bd"/><path d="M62 94q9 -8 18 -3q9 -5 18 3q-9 5 -18 1q-9 4 -18 -1z" fill="#dedad4"/><ellipse cx="66" cy="75" rx="4" ry="5" fill="#1d2233"/><ellipse cx="94" cy="75" rx="4" ry="5" fill="#1d2233"/><path d="M42 60q0 -38 38 -38t38 38z" fill="#ffcf1a"/><path d="M34 58h92q4 0 4 5t-4 5h-92q-4 0 -4 -5t4 -5z" fill="#f0b400"/><path d="M74 23h12v36h-12z" fill="#f0b400"/><path d="M72 104q8 5 16 0" fill="none" stroke="#8e3a30" stroke-width="3" stroke-linecap="round"/></svg>`;
/** L'entrée : jour, nuit, pluie, ou maison dans le noir. */
function sosScene(st) {
  const nuit = st.night,
    noir = !st.H.C.some(c => powered(st, c)),
    ciel = nuit ? '#1b2750' : st.rain ? '#8ea2ba' : '#a9dcf5',
    G = Array.from(
      { length: 9 },
      (_, i) => `<path d="M${252 + ((i * 13) % 52)} ${34 + ((i * 29) % 62)}l-4 12"/>`
    ).join('');
  return `<svg class="sos-dec${noir ? ' noir' : ''}" viewBox="0 0 390 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="390" height="210" fill="${nuit ? '#4c4a6b' : '#f1dfc3'}"/><path d="M0 150h390v60h-390z" fill="${nuit ? '#3a3a58' : '#d9bf97'}"/><path d="M0 146h390v7h-390z" fill="#fff" opacity=".5"/>
 <g><rect x="236" y="18" width="88" height="96" rx="6" fill="#fff"/><rect x="243" y="25" width="74" height="82" rx="3" fill="${ciel}"/>${nuit ? '<circle cx="298" cy="44" r="9" fill="#fff3bf"/>' : st.rain ? '' : '<circle cx="298" cy="46" r="11" fill="#ffe27a"/>'}${st.rain ? `<g stroke="#e8f3ff" stroke-width="2.4" stroke-linecap="round">${G}</g>` : ''}<path d="M280 25v82M243 66h74" stroke="#fff" stroke-width="5"/></g>
 <g><path d="M342 210v-92h30v92z" fill="${nuit ? '#6a5a4a' : '#a9764a'}"/><path d="M334 112h46v9h-46z" fill="${nuit ? '#7d6a55' : '#c08a58'}"/><path d="M357 112q-20 -8 -18 -34q16 6 18 30q0 -28 20 -34q2 30 -20 38z" fill="${nuit ? '#33604a' : '#4f9a63'}"/></g>
 <g><rect x="14" y="26" width="52" height="42" rx="4" fill="${nuit ? '#7d6a55' : '#c08a58'}"/><rect x="20" y="32" width="40" height="30" fill="#fff6e4"/><path d="M20 62l13 -17l9 10l7 -8l11 15z" fill="#7fb38a"/></g></svg>`;
}

// ---------- les thèmes ----------
/** [nom, icône, couleur, questions (clés de SOS_Q)] */
const SOS_TH = [
  ['Quand ?', 'clock', '#0f6ea8', ['quand', 'delai', 'repet', 'meteo']],
  ['Que se passe-t-il ?', 'bolt', '#c2352b', ['quoi', 'saute', 'reset', 'zone']],
  ['Qu’est-ce qui marche ?', 'bulb', '#b87400', ['prises', 'lumieres', 'eau', 'voisins', 'compteur']],
  ['Qu’est-ce qui a changé ?', 'wrench', '#2f7d46', ['travaux', 'intervenu', 'nouveau', 'age']],
  ['Bruit, odeur, picotement', 'eye', '#7a3fb0', ['odeur', 'bruit', 'picote', 'clign', 'rongeurs']],
  ['Lui faire essayer', 'hand', '#0d7f86', ['debranch', 'ailleurs', 'ampoule', 'boutonT', 'forcer']],
  ['Son installation', 'house', '#4b5a78', ['schema', 'abo', 'hc', 'exter']],
  ['Le rassurer', 'heart', '#b8326e', ['calme', 'sante', 'photo', 'prix']]
];
/** Les mêmes sujets, pour le Diagnostic express (clés de DQ). */
const DX_TH = [
  ['Quand ?', 'clock', '#0f6ea8', ['quand', 'depuis', 'repet', 'heure', 'meteo']],
  ['Que se passe-t-il ?', 'bolt', '#c2352b', ['quoi', 'reset', 'zone', 'seul', 'appareil']],
  ['Qu’est-ce qui a changé ?', 'wrench', '#2f7d46', ['travaux', 'reglage', 'age']],
  ['Autour de lui', 'house', '#4b5a78', ['voisins', 'exterieur', 'abo', 'animaux']],
  ['Bruit, odeur, picotement', 'eye', '#7a3fb0', ['odeur', 'bruit', 'picote', 'lumiere', 'eau', 'mouv']],
  [
    'Lui faire regarder',
    'search',
    '#b87400',
    ['tableau', 'linky', 'voyant', 'branche', 'cable', 'marche', 'plaque']
  ],
  ['Lui faire essayer', 'hand', '#0d7f86', ['debranch', 'autre', 'lampe', 'test']]
];
/**
 * o : { th (liste façon SOS_TH), txt(clé), rep(clé) réponse déjà reçue ou '', dit : clé conseillée,
 *       ouvert : thème ouvert ou null, va(i), pose(clé), libre(texte) }
 */
function quGrille(h, o) {
  const T = o.ouvert != null ? o.th[o.ouvert] : null;
  h.className = 'qg' + (T ? ' lst' : '');
  if (!T) {
    h.innerHTML = `<div class="qg-t">${o.th
      .map(([n, i, c, Q], k) => {
        const f = Q.filter(q => o.rep(q)).length;
        return `<button data-i="${k}" style="--q:${c}" class="${f === Q.length ? 'fait' : ''}${o.dit && Q.includes(o.dit) ? ' montre' : ''}"><i>${ic(i)}</i><span>${esc(n).replace(' ?', '\u00a0?')}</span>${f ? `<em>${f === Q.length ? '✓' : `${f}/${Q.length}`}</em>` : ''}</button>`;
      })
      .join(
        ''
      )}</div>${o.ecrire === false ? '' : `<button class="qg-e" data-e>${ic('gest')} Écrire ma propre question</button>`}`;
    h.querySelectorAll('[data-i]').forEach(b => (b.onclick = () => o.va(+b.dataset.i)));
    if (o.ecrire === false) return;
    h.querySelector('[data-e]').onclick = e => {
      e.currentTarget.outerHTML = `<form class="qg-f"><input autocomplete="off" enterkeyhint="send" placeholder="Demande ce que tu veux…" aria-label="Ta question"><button aria-label="Envoyer">${ic('lire')}</button></form>`;
      const f = h.querySelector('form'),
        i = f.querySelector('input');
      i.focus();
      f.onsubmit = z => {
        z.preventDefault();
        const v = i.value.trim();
        if (v) o.libre(v);
      };
    };
    return;
  }
  const [n, i, c, Q] = T;
  h.innerHTML = `<header style="--q:${c}"><button data-r aria-label="Tous les sujets">${ic('back')}</button><i>${ic(i)}</i><b>${esc(n)}</b></header><div class="qg-l" style="--q:${c}">${Q.map(
    q => {
      const r = o.rep(q);
      return `<button data-q="${q}" class="${r ? 'fait' : ''}${o.dit === q ? ' montre' : ''}"><b>${esc(o.txt(q))}</b>${r ? `<small>${esc(r)}</small>` : ''}</button>`;
    }
  ).join('')}</div>`;
  h.querySelector('[data-r]').onclick = () => o.va(null);
  h.querySelectorAll('[data-q]').forEach(b => (b.onclick = () => o.pose(b.dataset.q)));
}

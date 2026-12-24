/**
 * Ma boîte : le décor du dépôt, qui grandit avec l'entreprise
 */
const BO_CO = ['#ffcf1a', '#e8590c', '#2457c5', '#1f9d55', '#c2255c', '#6a4fb0'];
/** Un fourgon à la couleur de l'enseigne. */
const boVan = (x, y, c, ini, elec) =>
  `<g transform="translate(${x},${y})">${flR(4, 40, 104, 6, 3, '#0a1230', 'opacity=".22"')}${flR(0, 0, 76, 38, 6, '#fff', 'stroke="#aab2c2" stroke-width="1.3"')}${flP('M76 8h13q6 0 9 6l8 12v12h-30z', '#fff', 'stroke="#aab2c2" stroke-width="1.3"')}${flP('M80 12h8q4 0 6 4l5 9h-19z', '#a9d3ea')}${flR(0, 25, 106, 6, 0, c)}${flP('M22 5l-9 11h6l-3 9l11 -13h-6z', c)}${flT(50, 19, ini, 11)}${[21, 85].map(q => `${flC(q, 38, 8, '#1b2233')}${flC(q, 38, 3.2, '#8b93a3')}`).join('')}${elec ? flP('M108 30q8 0 8 -8v-6', 'none', 'stroke="#1f9d55" stroke-width="2.5" stroke-linecap="round"') : ''}</g>`;
/** Une silhouette d'ouvrier. */
const boOuv = (x, y, c, peau, k = 1) =>
  `<g transform="translate(${x},${y}) scale(${k})">${flL('M-4 -26L-6 0M4 -26L6 0', '#1a2f5e', 7)}${flR(-10, -54, 20, 32, 8, '#23407c')}${flL('M-10 -38h20', c, 4)}${flL('M-9 -48l-6 16M9 -48l6 16', '#23407c', 6)}${flC(0, -63, 8, peau)}${flP('M-9 -64q0 -10 9 -10t9 10z', c)}</g>`;
function boDecor() {
  const s = boS(),
    ch = s.ch,
    sa = boSaison(),
    am = s.t % 2,
    c = s.mq ? s.mq.c : '#ffcf1a',
    nom = ch ? s.mq.n : 'Morel Électricité',
    ini = nom
      .split(/[\s-]+/)
      .filter(w => /^[A-ZÀ-Ý]/.test(w))
      .map(w => w[0])
      .join('')
      .slice(0, 2),
    ciel = am ? ['#ffd9a8', '#fdf0dc'] : sa === 'hiver' ? ['#c3d3e6', '#eef4fa'] : ['#8fd0f5', '#e2f3fc'],
    sol = sa === 'hiver' ? '#e9eff6' : sa === 'automne' ? '#c9a86a' : '#a3c585',
    toit = sa === 'hiver' ? '#f4f8fc' : null,
    nv = ch === 0 ? 2 : Math.min(4, 1 + s.eq.filter(e => e.k !== 'app').length),
    arb = (x, y, k) => {
      const f = { hiver: '', printemps: '#8fc97a', ete: '#5fa85a', automne: '#d98a35' }[sa];
      return `<g transform="translate(${x},${y}) scale(${k})">${flL('M0 0V-26M0 -16l-9 -10M0 -12l9 -12', '#7a5a3a', 4)}${f ? `${flC(0, -36, 16, f)}${flC(-11, -28, 11, f)}${flC(11, -27, 12, f)}` : flL('M-9 -26l-5 -7M-9 -26l3 -8M9 -24l6 -8M9 -24l-2 -8M0 -26l-3 -9M0 -26l5 -8', '#7a5a3a', 2.4)}</g>`;
    };
  let b = '';
  const ens = (x, y, w, t = nom) =>
    `${flR(x, y, w, 20, 4, c)}${flP(`M${x + 14} ${y + 3}l-6 8h4l-2 6l7 -9h-4z`, '#14204a')}<text x="${x + 22}" y="${y + 14.5}" font-size="${Math.min(12, (w - 28) / (t.length * 0.56))}" font-weight="900" fill="#14204a">${esc(t)}</text>`;
  if (ch === 1)
    b = `${flR(150, 62, 128, 76, 2, '#f4e8d2', 'stroke="#d8c49e"')}${flP('M138 66l76 -44l76 44l-8 8h-136z', '#b8523a')}${toit ? flP('M138 66l76 -44l76 44l-5 -1l-71 -38l-71 38z', toit) : ''}${flR(166, 92, 62, 46, 2, '#8c98a8')}${[0, 1, 2, 3].map(i => flL(`M166 ${100 + i * 10}h62`, '#7a8698', 1.5)).join('')}${flR(242, 84, 24, 24, 1, am ? '#ffe9a0' : '#a9d3ea', 'stroke="#fff" stroke-width="3"')}${ens(156, 69, 116)}`;
  else {
    const L = ch === 0 ? 214 : ch === 2 ? 216 : 250,
      x0 = 340 - L,
      h = ch === 3 ? 96 : 78,
      y0 = 138 - h;
    b = `${flR(x0, y0, L, h, 3, ch === 3 ? '#e6ebf2' : '#dfd6c8', 'stroke="#b9ad98"')}${flR(x0 - 4, y0 - 8, L + 8, 10, 2, toit || (ch === 3 ? '#39435c' : '#8a6242'))}${ch === 3 ? `${[0, 1, 2, 3].map(i => flR(x0 + 14 + i * 34, y0 + 36, 26, 20, 1, am ? '#ffe9a0' : '#a9d3ea', 'stroke="#fff" stroke-width="2"')).join('')}` : ''}${flR(x0 + 14, 92, 66, 46, 2, '#8c98a8')}${[0, 1, 2, 3].map(i => flL(`M${x0 + 14} ${100 + i * 10}h66`, '#7a8698', 1.5)).join('')}${ch > 1 ? `${flR(x0 + 90, 92, 58, 46, 2, '#39435c')}${flR(x0 + 96, 98, 46, 40, 1, '#5b6780')}${flL(`M${x0 + 100} 112h38M${x0 + 100} 124h38`, '#c98b3f', 4)}` : ''}${flR(x0 + L - 38, 104, 20, 34, 2, '#3a5a8c')}${flR(x0 + L - 62, 106, 18, 18, 1, am ? '#ffe9a0' : '#a9d3ea', 'stroke="#fff" stroke-width="2"')}${ens(x0 + 14, y0 + 7, Math.min(L - 28, 150))}`;
  }
  const kv = nv < 3 ? 1 : 0.72,
    van = Array.from(
      { length: nv },
      (_, i) =>
        `<g transform="translate(${nv < 3 ? 8 + i * 120 : [6, 88, 170, 46][i]},${nv < 3 ? 134 + i * 4 : [128, 131, 134, 156][i]}) scale(${kv})">${boVan(0, 0, c, ini, ch && s.veh === 'elec' && !i)}</g>`
    ).join(''),
    peau = ['#e0a57a', '#8d5a3a', '#f2c9a5', '#c98f62', '#e6b38a'],
    gens = [
      boOuv(262, 178, c, '#e6b38a', 0.9),
      ...(ch === 0
        ? [boOuv(290, 174, c, '#8d5a3a', 0.85)]
        : s.eq
            .slice(0, 4)
            .map((e, i) =>
              boOuv(290 + i * 20, 174 + (i % 2) * 7, c, peau[(i + 1) % 5], e.k === 'app' ? 0.72 : 0.85)
            ))
    ].join('');
  return `<defs><linearGradient id="bociel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ciel[0]}"/><stop offset="1" stop-color="${ciel[1]}"/></linearGradient></defs>${flR(0, 0, 360, 200, 0, 'url(#bociel)')}${flC(am ? 60 : 44, am ? 62 : 40, 15, am ? '#ffb347' : '#ffe27a')}<g fill="#fff" opacity=".8"><ellipse cx="96" cy="46" rx="24" ry="7"/><ellipse cx="112" cy="41" rx="14" ry="7"/></g>${flP('M0 118q50 -26 110 -8t130 -6t120 4v40h-360z', sa === 'hiver' ? '#d5dfea' : sa === 'automne' ? '#c4a56f' : '#8fb97a', 'opacity=".55"')}${arb(24, 132, 1)}${arb(122, 134, 0.8)}${b}${flR(0, 138, 360, 62, 0, '#8c98a8')}${flR(0, 136, 360, 4, 0, sol)}${flL('M0 192h360', '#fff', 2, 'stroke-dasharray="18 14" opacity=".6"')}${van}${gens}${sa === 'hiver' ? `<g class="flm-neige" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8">${Array.from({ length: 16 }, (_, i) => `<path d="M${(i * 71) % 360} ${(i * 47) % 200}l.1 0"/>`).join('')}</g>` : ''}`;
}
/** L'entrée du jeu, sur l'accueil et dans Pratique : le dépôt, tel qu'il est aujourd'hui. */
function boCarte() {
  const s = S.bo,
    b0 = S.bo;
  if (!s) S.bo = { ch: 0, t: 81, eq: [] };
  const h = boDecor();
  S.bo = b0;
  const fait = s ? boObj().filter(o => o[1] >= 1).length : 0;
  return `<button class="bo-car" id="t-bo">${boSvg(h, 360, 200, 'preserveAspectRatio="xMidYMax slice" aria-hidden="true"')}<span><b>Ma boîte</b><small>${s ? `${BO_CHAP[s.ch][0]}, ${fait} objectif${fait > 1 ? 's' : ''} sur ${boObj().length}. ${boE(s.ch ? s.eur : s.perso)} ${s.ch ? 'sur le compte' : 'de côté'}` : 'Le grand jeu : de jeune salarié à patron. Dépannages, chantiers, devis, équipe'}</small></span><i>${s ? 'Continuer' : 'Commencer'}</i></button>`;
}

/**
 * Avatar
 *
 * Éditeur d'avatar en SVG : tête, cheveux, barbe, vêtements, accessoires.
 */

const AV = {
  skin: ['#ffe0c2', '#f6c9a0', '#e0a878', '#c68642', '#8d5524', '#5c3a1e'],
  hairCol: [
    '#1d1d1d',
    '#4a2c17',
    '#8b5a2b',
    '#d4a24c',
    '#e8d18a',
    '#b5451b',
    '#9e9e9e',
    '#f2f2f2',
    '#2f6fd6',
    '#e0508a'
  ],
  face: [
    ['rond', 'Ronde'],
    ['ovale', 'Ovale'],
    ['carre', 'Carrée']
  ],
  eyes: [
    ['points', 'Points'],
    ['ronds', 'Grands'],
    ['rieurs', 'Rieurs'],
    ['clin', 'Clin d’œil']
  ],
  hair: [
    ['court', 'Court'],
    ['rase', 'Rasé'],
    ['herisse', 'Hérissé'],
    ['meche', 'Mèche'],
    ['boucles', 'Bouclé'],
    ['afro', 'Afro'],
    ['long', 'Long'],
    ['queue', 'Queue de cheval'],
    ['iroquoise', 'Iroquoise'],
    ['chauve', 'Chauve']
  ],
  beard: [
    ['aucune', 'Rien'],
    ['moustache', 'Moustache'],
    ['guidon', 'Guidon'],
    ['bouc', 'Bouc'],
    ['courte', 'Barbe courte'],
    ['longue', 'Barbe longue'],
    ['collier', 'Collier']
  ],
  outfit: [
    ['bleu', 'Bleu de travail'],
    ['tshirt', 'T-shirt'],
    ['sweat', 'Sweat à capuche'],
    ['gilet', 'Gilet haute visibilité'],
    ['chemise', 'Chemise'],
    ['polo', 'Polo']
  ],
  outCol: [
    '#1f4e8c',
    '#37474f',
    '#c62828',
    '#2e7d32',
    '#f9a825',
    '#6a1b9a',
    '#ef6c00',
    '#00838f',
    '#fafafa',
    '#212121'
  ],
  acc: [
    ['aucun', 'Rien', 0],
    ['crayon', 'Crayon à l’oreille', 0],
    ['lunettes', 'Lunettes de sécurité', 2],
    ['casquette', 'Casquette', 3],
    ['antibruit', 'Casque anti-bruit', 5],
    ['casque', 'Casque de chantier', 7],
    ['casqueor', 'Casque doré', 12]
  ],
  bg: ['#ffcf1a', '#90caf9', '#a5d6a7', '#f48fb1', '#ffab91', '#ce93d8', '#80deea', '#eeeeee']
};
const AVDEF = {
  skin: 1,
  face: 'ovale',
  eyes: 'points',
  hair: 'court',
  hairCol: 1,
  beard: 'aucune',
  beardCol: 1,
  outfit: 'bleu',
  outCol: 0,
  acc: 'aucun',
  bg: 0,
  nom: ''
};
function avatarSvg(a, size = 120) {
  a = { ...AVDEF, ...(a || {}) };
  const sk = AV.skin[a.skin],
    hc = AV.hairCol[a.hairCol],
    bc = AV.hairCol[a.beardCol],
    oc = AV.outCol[a.outCol],
    dark = 'color-mix(in srgb,' + oc + ' 70%,#000)';
  const fw = a.face === 'rond' ? 32 : a.face === 'carre' ? 31 : 29,
    fh = a.face === 'rond' ? 33 : a.face === 'carre' ? 34 : 37,
    cx = 60,
    cy = 58;
  const head =
    a.face === 'carre'
      ? `<rect x="${cx - fw}" y="${cy - fh}" width="${fw * 2}" height="${fh * 2}" rx="18" fill="${sk}" stroke="#1d2b4f" stroke-width="2.5"/>`
      : `<ellipse cx="${cx}" cy="${cy}" rx="${fw}" ry="${fh}" fill="${sk}" stroke="#1d2b4f" stroke-width="2.5"/>`;
  let back = '',
    hair = '',
    beard = '',
    acc = '',
    body = '';
  // cheveux arrière
  if (a.hair === 'long')
    back += `<path d="M${cx - fw - 4} ${cy - 6} Q${cx - fw - 10} ${cy + 46} ${cx - fw + 4} ${cy + 56} L${cx + fw - 4} ${cy + 56} Q${cx + fw + 10} ${cy + 46} ${cx + fw + 4} ${cy - 6} Z" fill="${hc}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.hair === 'queue')
    back += `<path d="M${cx + fw - 6} ${cy - 18} q22 4 16 40 q-3 12 -10 4 q4 -22 -10 -30z" fill="${hc}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.hair === 'afro')
    back += `<circle cx="${cx}" cy="${cy - 10}" r="${fw + 16}" fill="${hc}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.outfit === 'sweat')
    back += `<path d="M${cx - 30} ${cy + 30} Q${cx} ${cy + 50} ${cx + 30} ${cy + 30} L${cx + 26} ${cy + 46} Q${cx} ${cy + 58} ${cx - 26} ${cy + 46}Z" fill="${dark}" stroke="#1d2b4f" stroke-width="2"/>`;
  // corps et vêtements
  const torso = `M14 140 Q16 104 40 96 L80 96 Q104 104 106 140 Z`;
  body += `<rect x="${cx - 10}" y="${cy + 24}" width="20" height="18" fill="${sk}" stroke="#1d2b4f" stroke-width="2"/>`;
  const shirt = a.outfit === 'gilet' ? '#eceff1' : oc;
  body += `<path d="${torso}" fill="${shirt}" stroke="#1d2b4f" stroke-width="2.5"/>`;
  if (a.outfit === 'bleu')
    body += `<path d="M48 96 L60 112 L72 96" fill="none" stroke="#1d2b4f" stroke-width="2.5"/><path d="M42 96 L50 108 L60 112 M78 96 L70 108 L60 112" fill="${dark}" stroke="#1d2b4f" stroke-width="2"/><rect x="74" y="116" width="16" height="12" rx="2" fill="${dark}" stroke="#1d2b4f" stroke-width="1.5"/><path d="M33 112 l3 -6 l-1 5 h4 l-4 7 l1 -5z" fill="#ffd400" stroke="#1d2b4f" stroke-width=".8"/><path d="M60 112 L60 140" stroke="#1d2b4f" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  if (a.outfit === 'tshirt')
    body += `<path d="M48 96 Q60 108 72 96" fill="${sk}" stroke="#1d2b4f" stroke-width="2.5"/>`;
  if (a.outfit === 'sweat')
    body += `<path d="M46 96 Q60 112 74 96" fill="${dark}" stroke="#1d2b4f" stroke-width="2.5"/><path d="M55 104 L54 124 M65 104 L66 124" stroke="#fafafa" stroke-width="2.2" stroke-linecap="round"/><path d="M42 126 Q60 120 78 126 L78 140 L42 140Z" fill="${dark}" stroke="#1d2b4f" stroke-width="1.5"/>`;
  if (a.outfit === 'chemise')
    body += `<path d="M46 96 L56 108 L60 100 L64 108 L74 96" fill="#fff" stroke="#1d2b4f" stroke-width="2"/><path d="M60 104 L60 140" stroke="#1d2b4f" stroke-width="1.5"/>${[114, 124, 134].map(y => `<circle cx="63" cy="${y}" r="1.6" fill="#1d2b4f"/>`).join('')}`;
  if (a.outfit === 'polo')
    body += `<path d="M47 96 L57 106 L60 100 L63 106 L73 96" fill="${dark}" stroke="#1d2b4f" stroke-width="2"/><path d="M60 100 L60 118" stroke="#1d2b4f" stroke-width="1.5"/><circle cx="60" cy="110" r="1.6" fill="#1d2b4f"/><circle cx="60" cy="116" r="1.6" fill="#1d2b4f"/>`;
  if (a.outfit === 'gilet')
    body += `<path d="M48 96 Q60 108 72 96" fill="${sk}" stroke="#1d2b4f" stroke-width="2"/><path d="M22 140 Q24 108 44 99 L54 140Z M98 140 Q96 108 76 99 L66 140Z" fill="#c6ff00" stroke="#1d2b4f" stroke-width="2"/><path d="M26 124 L52 124 M68 124 L94 124 M27 132 L53 132 M67 132 L93 132" stroke="#cfd8dc" stroke-width="3.5"/>`;
  // oreilles
  const ears = `<ellipse cx="${cx - fw}" cy="${cy + 2}" rx="6" ry="8" fill="${sk}" stroke="#1d2b4f" stroke-width="2"/><ellipse cx="${cx + fw}" cy="${cy + 2}" rx="6" ry="8" fill="${sk}" stroke="#1d2b4f" stroke-width="2"/>`;
  // visage
  const ey = cy - 2,
    ex = 12;
  let eyes = '';
  if (a.eyes === 'points')
    eyes = `<circle cx="${cx - ex}" cy="${ey}" r="3.4" fill="#1d2b4f"/><circle cx="${cx + ex}" cy="${ey}" r="3.4" fill="#1d2b4f"/>`;
  if (a.eyes === 'ronds')
    eyes = [cx - ex, cx + ex]
      .map(
        x =>
          `<circle cx="${x}" cy="${ey}" r="6.5" fill="#fff" stroke="#1d2b4f" stroke-width="1.8"/><circle cx="${x + 1}" cy="${ey + 1}" r="3.2" fill="#1d2b4f"/>`
      )
      .join('');
  if (a.eyes === 'rieurs')
    eyes = [cx - ex, cx + ex]
      .map(
        x =>
          `<path d="M${x - 5} ${ey + 1} Q${x} ${ey - 5} ${x + 5} ${ey + 1}" fill="none" stroke="#1d2b4f" stroke-width="2.8" stroke-linecap="round"/>`
      )
      .join('');
  if (a.eyes === 'clin')
    eyes = `<circle cx="${cx - ex}" cy="${ey}" r="3.4" fill="#1d2b4f"/><path d="M${cx + ex - 5} ${ey} L${cx + ex + 5} ${ey}" stroke="#1d2b4f" stroke-width="2.8" stroke-linecap="round"/>`;
  const brows = `<path d="M${cx - ex - 6} ${ey - 9} Q${cx - ex} ${ey - 12} ${cx - ex + 6} ${ey - 9} M${cx + ex - 6} ${ey - 9} Q${cx + ex} ${ey - 12} ${cx + ex + 6} ${ey - 9}" fill="none" stroke="${a.hair === 'chauve' || a.hair === 'rase' ? bc : hc}" stroke-width="3" stroke-linecap="round"/>`;
  const nose = `<path d="M${cx} ${ey + 4} Q${cx + 4} ${ey + 12} ${cx - 1} ${ey + 13}" fill="none" stroke="#1d2b4f" stroke-width="2" stroke-linecap="round"/>`;
  const mouth = `<path d="M${cx - 9} ${ey + 20} Q${cx} ${ey + 28} ${cx + 9} ${ey + 20}" fill="#fff" stroke="#1d2b4f" stroke-width="2.2" stroke-linecap="round"/>`;
  const cheeks = `<circle cx="${cx - 19}" cy="${ey + 13}" r="4.5" fill="#ff8a80" opacity=".35"/><circle cx="${cx + 19}" cy="${ey + 13}" r="4.5" fill="#ff8a80" opacity=".35"/>`;
  // barbe / moustache
  if (a.beard === 'moustache')
    beard = `<path d="M${cx - 13} ${ey + 18} Q${cx - 6} ${ey + 11} ${cx} ${ey + 15} Q${cx + 6} ${ey + 11} ${cx + 13} ${ey + 18} Q${cx} ${ey + 16} ${cx - 13} ${ey + 18}Z" fill="${bc}" stroke="#1d2b4f" stroke-width="1.6"/>`;
  if (a.beard === 'guidon')
    beard = `<path d="M${cx - 19} ${ey + 12} Q${cx - 16} ${ey + 20} ${cx - 8} ${ey + 16} Q${cx} ${ey + 12} ${cx + 8} ${ey + 16} Q${cx + 16} ${ey + 20} ${cx + 19} ${ey + 12} Q${cx + 14} ${ey + 22} ${cx} ${ey + 18} Q${cx - 14} ${ey + 22} ${cx - 19} ${ey + 12}Z" fill="${bc}" stroke="#1d2b4f" stroke-width="1.6"/>`;
  if (a.beard === 'bouc')
    beard = `<path d="M${cx - 10} ${ey + 18} Q${cx} ${ey + 13} ${cx + 10} ${ey + 18} Q${cx} ${ey + 16} ${cx - 10} ${ey + 18}Z M${cx - 7} ${ey + 28} Q${cx} ${ey + 44} ${cx + 7} ${ey + 28} Q${cx} ${ey + 31} ${cx - 7} ${ey + 28}Z" fill="${bc}" stroke="#1d2b4f" stroke-width="1.6"/>`;
  if (a.beard === 'courte' || a.beard === 'longue' || a.beard === 'collier') {
    const lo = a.beard === 'longue' ? 30 : 12;
    beard = `<path d="M${cx - fw + 1} ${cy + 2} Q${cx - fw + 4} ${cy + fh + lo} ${cx} ${cy + fh + lo + 2} Q${cx + fw - 4} ${cy + fh + lo} ${cx + fw - 1} ${cy + 2} ${a.beard === 'collier' ? `Q${cx + fw - 6} ${cy + fh - 2} ${cx} ${cy + fh + 2} Q${cx - fw + 6} ${cy + fh - 2} ${cx - fw + 1} ${cy + 2}` : `Q${cx + 14} ${ey + 34} ${cx} ${ey + 32} Q${cx - 14} ${ey + 34} ${cx - fw + 1} ${cy + 2}`}Z" fill="${bc}" stroke="#1d2b4f" stroke-width="1.8"/>${a.beard === 'collier' ? '' : `<path d="M${cx - 12} ${ey + 18} Q${cx} ${ey + 12} ${cx + 12} ${ey + 18}" fill="none" stroke="${bc}" stroke-width="5" stroke-linecap="round"/>`}`;
  }
  // cheveux avant
  const top = cy - fh;
  if (a.hair === 'court' || a.hair === 'long' || a.hair === 'queue')
    hair = `<path d="M${cx - fw - 2} ${cy - 4} Q${cx - fw - 4} ${top - 12} ${cx} ${top - 8} Q${cx + fw + 4} ${top - 12} ${cx + fw + 2} ${cy - 4} Q${cx + fw - 4} ${top + 10} ${cx + 8} ${top + 12} Q${cx - 6} ${top + 4} ${cx - fw + 6} ${top + 16} Z" fill="${hc}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.hair === 'rase')
    hair = `<path d="M${cx - fw + 1} ${cy - 10} Q${cx} ${top - 10} ${cx + fw - 1} ${cy - 10} Q${cx} ${top + 4} ${cx - fw + 1} ${cy - 10}Z" fill="${hc}" opacity=".55"/>`;
  if (a.hair === 'herisse')
    hair = `<path d="M${cx - fw - 1} ${cy - 6} L${cx - fw + 2} ${top - 6} L${cx - 16} ${top + 2} L${cx - 10} ${top - 14} L${cx - 2} ${top} L${cx + 4} ${top - 15} L${cx + 10} ${top + 1} L${cx + 18} ${top - 12} L${cx + 20} ${top + 4} L${cx + fw + 1} ${top - 4} L${cx + fw + 1} ${cy - 6} Q${cx} ${top + 14} ${cx - fw - 1} ${cy - 6}Z" fill="${hc}" stroke="#1d2b4f" stroke-width="2" stroke-linejoin="round"/>`;
  if (a.hair === 'meche')
    hair = `<path d="M${cx - fw - 2} ${cy - 2} Q${cx - fw - 2} ${top - 10} ${cx + 4} ${top - 8} Q${cx + fw + 6} ${top - 6} ${cx + fw + 2} ${cy - 4} Q${cx + fw - 2} ${top + 10} ${cx + 14} ${top + 8} Q${cx - 6} ${top + 22} ${cx - fw + 2} ${cy + 2}Z" fill="${hc}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.hair === 'boucles')
    hair = [
      [-24, -18],
      [-14, -26],
      [-2, -29],
      [10, -27],
      [21, -20],
      [27, -9],
      [-29, -7]
    ]
      .map(
        ([dx, dy]) =>
          `<circle cx="${cx + dx}" cy="${cy + dy - 6}" r="10" fill="${hc}" stroke="#1d2b4f" stroke-width="2"/>`
      )
      .join('');
  if (a.hair === 'afro')
    hair = `<path d="M${cx - fw} ${cy - 8} Q${cx} ${top + 4} ${cx + fw} ${cy - 8}" fill="none" stroke="${hc}" stroke-width="6"/>`;
  if (a.hair === 'iroquoise')
    hair = `<path d="M${cx - 6} ${top + 4} L${cx - 9} ${top - 18} L${cx - 2} ${top - 8} L${cx} ${top - 24} L${cx + 3} ${top - 8} L${cx + 9} ${top - 18} L${cx + 6} ${top + 4}Z" fill="${hc}" stroke="#1d2b4f" stroke-width="2" stroke-linejoin="round"/>`;
  // accessoires
  if (a.acc === 'crayon')
    acc = `<path d="M${cx + fw - 2} ${cy - 18} L${cx + fw + 16} ${cy + 6}" stroke="#ffb300" stroke-width="5" stroke-linecap="round"/><path d="M${cx + fw + 14} ${cy + 3} L${cx + fw + 19} ${cy + 10}" stroke="#1d2b4f" stroke-width="2.5" stroke-linecap="round"/>`;
  if (a.acc === 'lunettes')
    acc = `<rect x="${cx - 24}" y="${ey - 8}" width="48" height="16" rx="7" fill="#b3e5fc" fill-opacity=".55" stroke="#1d2b4f" stroke-width="2.2"/><path d="M${cx - 24} ${ey - 2} L${cx - fw} ${ey - 4} M${cx + 24} ${ey - 2} L${cx + fw} ${ey - 4}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.acc === 'casquette')
    acc = `<path d="M${cx - fw - 2} ${cy - 12} Q${cx} ${top - 16} ${cx + fw + 2} ${cy - 12}Z" fill="${oc}" stroke="#1d2b4f" stroke-width="2.2"/><path d="M${cx - 4} ${cy - 14} Q${cx + 30} ${cy - 22} ${cx + 44} ${cy - 10} Q${cx + 20} ${cy - 10} ${cx - 4} ${cy - 10}Z" fill="${dark}" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.acc === 'antibruit')
    acc = `<path d="M${cx - fw - 4} ${cy} Q${cx} ${top - 24} ${cx + fw + 4} ${cy}" fill="none" stroke="#424242" stroke-width="5"/><rect x="${cx - fw - 12}" y="${cy - 10}" width="14" height="24" rx="6" fill="#e53935" stroke="#1d2b4f" stroke-width="2"/><rect x="${cx + fw - 2}" y="${cy - 10}" width="14" height="24" rx="6" fill="#e53935" stroke="#1d2b4f" stroke-width="2"/>`;
  if (a.acc === 'casque' || a.acc === 'casqueor') {
    const hcl = a.acc === 'casqueor' ? 'url(#avgold)' : '#fdd835';
    acc = `<path d="M${cx - fw - 8} ${cy - 10} Q${cx - fw - 4} ${top - 22} ${cx} ${top - 22} Q${cx + fw + 4} ${top - 22} ${cx + fw + 8} ${cy - 10}Z" fill="${hcl}" stroke="#1d2b4f" stroke-width="2.4"/><rect x="${cx - fw - 12}" y="${cy - 13}" width="${(fw + 12) * 2}" height="7" rx="3.5" fill="${hcl}" stroke="#1d2b4f" stroke-width="2"/><path d="M${cx} ${top - 22} L${cx} ${cy - 13}" stroke="#1d2b4f" stroke-width="1.5" opacity=".4"/><path d="M${cx - 4} ${top - 12} l3 -6 l-1 5 h4 l-4 7 l1 -5z" fill="#1d2b4f"/>`;
  }
  const hideHair =
    ['casque', 'casqueor', 'casquette'].includes(a.acc) &&
    !['long', 'queue', 'afro', 'boucles'].includes(a.hair);
  return `<svg viewBox="0 0 120 140" width="${size}" height="${(size * 140) / 120}" class="avsvg"><defs><linearGradient id="avgold" x1="0" x2="1"><stop offset="0" stop-color="#fff59d"/><stop offset=".5" stop-color="#ffc107"/><stop offset="1" stop-color="#ff8f00"/></linearGradient><clipPath id="avclip"><circle cx="60" cy="70" r="70"/></clipPath></defs><g clip-path="url(#avclip)"><rect width="120" height="140" fill="${AV.bg[a.bg]}"/>${back}${body}${ears}${head}${cheeks}${brows}${eyes}${nose}${mouth}${beard}${hideHair ? '' : hair}${acc}</g></svg>`;
}
function avatarEditor(back = home) {
  const a = { ...AVDEF, ...(S.avatar || {}) };
  let tab = 'tete';
  const [lv] = level();
  const TABS = [
    ['tete', 'Tête'],
    ['cheveux', 'Cheveux'],
    ['barbe', 'Moustache et barbe'],
    ['habits', 'Vêtements'],
    ['acc', 'Accessoires']
  ];
  const colRow = (key, arr) =>
    `<div class="avcols">${arr.map((c, i) => `<button class="avcol ${a[key] === i ? 'on' : ''}" data-ck="${key}" data-cv="${i}" style="background:${c}" aria-label="couleur ${i + 1}"></button>`).join('')}</div>`;
  const optRow = (key, arr) =>
    `<div class="avopts">${arr
      .map(([v, n, need]) => {
        const lock = need && lv < need;
        return `<button class="avopt ${a[key] === v ? 'on' : ''} ${lock ? 'lock' : ''}" data-ok="${key}" data-ov="${v}" ${lock ? `data-need="${need}"` : ''}>${avatarSvg({ ...a, [key]: v }, 64)}<span>${n}${lock ? ` · niv. ${need}` : ''}</span></button>`;
      })
      .join('')}</div>`;
  const draw = () => {
    const panel = {
      tete: `<p class="mlab">Couleur de peau</p>${colRow('skin', AV.skin)}<p class="mlab">Forme du visage</p>${optRow('face', AV.face)}<p class="mlab">Les yeux</p>${optRow('eyes', AV.eyes)}<p class="mlab">Le fond</p>${colRow('bg', AV.bg)}`,
      cheveux: `<p class="mlab">Couleur</p>${colRow('hairCol', AV.hairCol)}<p class="mlab">Coupe</p>${optRow('hair', AV.hair)}`,
      barbe: `<p class="mlab">Couleur</p>${colRow('beardCol', AV.hairCol)}<p class="mlab">Style</p>${optRow('beard', AV.beard)}`,
      habits: `<p class="mlab">Couleur</p>${colRow('outCol', AV.outCol)}<p class="mlab">Tenue</p>${optRow('outfit', AV.outfit)}`,
      acc: `<p class="mlab">Gagne des niveaux pour débloquer les équipements !</p>${optRow('acc', AV.acc)}`
    }[tab];
    app.innerHTML = `<div class="wrap" style="--c:#1d2b4f"><button class="back" id="bk">${ic('back')} Retour</button>
  <div class="avtop"><div class="avbig">${avatarSvg(a, 170)}</div><div><h2 style="margin:0">Mon avatar</h2><label class="mlab" style="display:block;margin-top:8px">Mon prénom<input id="nom" maxlength="20" value="${esc(a.nom || '')}" placeholder="ex. Kévin" class="avname"></label><p style="margin:6px 0 0;font-weight:700;color:var(--ink2)">Niveau ${lv} · ${S.xp} XP</p><button class="btn ghost" id="rnd" style="margin-top:8px">Au hasard</button></div></div>
  <div class="avtabs">${TABS.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div>
  <div class="card">${panel}</div>
  <div class="acts"><button class="btn y" id="ok">C'est moi !</button></div></div>`;
    $('#bk').onclick = () => go(back);
    $$('[data-tab]').forEach(
      b =>
        (b.onclick = () => {
          tab = b.dataset.tab;
          draw();
        })
    );
    $$('[data-ck]').forEach(
      b =>
        (b.onclick = () => {
          a[b.dataset.ck] = +b.dataset.cv;
          draw();
        })
    );
    $$('[data-ok]').forEach(
      b =>
        (b.onclick = () => {
          if (b.dataset.need) return toast(`Débloqué au niveau ${b.dataset.need} : continue à réviser !`);
          a[b.dataset.ok] = b.dataset.ov;
          draw();
        })
    );
    $('#nom').oninput = e => (a.nom = e.target.value.trim());
    $('#rnd').onclick = () => {
      a.skin = ri(0, AV.skin.length - 1);
      a.face = pick(AV.face)[0];
      a.eyes = pick(AV.eyes)[0];
      a.hair = pick(AV.hair)[0];
      a.hairCol = ri(0, 7);
      a.beard = pick(AV.beard)[0];
      a.beardCol = a.hairCol;
      a.outfit = pick(AV.outfit)[0];
      a.outCol = ri(0, AV.outCol.length - 1);
      a.acc = pick(AV.acc.filter(x => !x[2] || x[2] <= lv))[0];
      a.bg = ri(0, AV.bg.length - 1);
      draw();
    };
    $('#ok').onclick = () => {
      S.avatar = { ...a };
      save();
      topbar();
      toast(a.nom ? `Salut ${a.nom} !` : 'Avatar enregistré !');
      go(back);
    };
  };
  draw();
}

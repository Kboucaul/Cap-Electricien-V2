/**
 * Avatar
 *
 * Portrait en SVG, plus naturel que caricatural : forme du visage, teint, yeux (forme et couleur),
 * sourcils, nez, bouche, taches de rousseur, coupe et couleur de cheveux, barbe, tenue,
 * couvre-chef, lunettes et petit accessoire. Les équipements de chantier se débloquent avec le niveau.
 * Les anciens avatars enregistrés sont convertis automatiquement (avNorm).
 */

const AV = {
  skin: ['#fde3cf', '#f5cfb0', '#eab894', '#d9a074', '#bf8456', '#a06a43', '#7d4f30', '#5a3720'],
  hairCol: [
    '#1f1a17',
    '#3b2a20',
    '#5e3b22',
    '#8a5a33',
    '#b07a46',
    '#d8b170',
    '#e9d4a2',
    '#a8432a',
    '#8f8f8f',
    '#e4e4e4',
    '#3d5fa8',
    '#b8577e'
  ],
  eyeCol: ['#4b3221', '#7a5530', '#5f7f45', '#4f7fa8', '#7d8a94'],
  face: [
    ['ovale', 'Ovale'],
    ['rond', 'Rond'],
    ['carre', 'Carré'],
    ['long', 'Allongé'],
    ['coeur', 'En cœur']
  ],
  eyes: [
    ['amande', 'Amande'],
    ['ronds', 'Ronds'],
    ['tombants', 'Tombants'],
    ['rieurs', 'Rieurs'],
    ['clin', 'Clin d’œil']
  ],
  brows: [
    ['naturels', 'Naturels'],
    ['droits', 'Droits'],
    ['epais', 'Épais'],
    ['fins', 'Fins'],
    ['hausses', 'Haussés']
  ],
  nose: [
    ['petit', 'Petit'],
    ['droit', 'Droit'],
    ['rond', 'Rond'],
    ['long', 'Long']
  ],
  mouth: [
    ['sourire', 'Sourire'],
    ['grand', 'Grand sourire'],
    ['coin', 'En coin'],
    ['neutre', 'Neutre'],
    ['concentre', 'Concentré']
  ],
  marks: [
    ['aucune', 'Rien'],
    ['joues', 'Joues roses'],
    ['rousseur', 'Taches de rousseur'],
    ['grain', 'Grain de beauté']
  ],
  hair: [
    ['court', 'Court'],
    ['degrade', 'Dégradé'],
    ['raie', 'Raie sur le côté'],
    ['meche', 'Mèche'],
    ['rase', 'Rasé'],
    ['herisse', 'En pétard'],
    ['boucles', 'Bouclé'],
    ['afro', 'Afro'],
    ['carre', 'Carré'],
    ['long', 'Long'],
    ['queue', 'Queue de cheval'],
    ['chignon', 'Chignon'],
    ['iroquoise', 'Crête'],
    ['degarni', 'Dégarni'],
    ['chauve', 'Chauve']
  ],
  beard: [
    ['aucune', 'Rien'],
    ['trois', 'Barbe de 3 jours'],
    ['moustache', 'Moustache'],
    ['guidon', 'Moustache guidon'],
    ['bouc', 'Bouc'],
    ['collier', 'Collier'],
    ['courte', 'Barbe courte'],
    ['longue', 'Barbe longue']
  ],
  outfit: [
    ['bleu', 'Bleu de travail'],
    ['tshirt', 'T-shirt'],
    ['polo', 'Polo'],
    ['chemise', 'Chemise'],
    ['sweat', 'Sweat à capuche'],
    ['veste', 'Veste zippée'],
    ['gilet', 'Gilet haute visibilité']
  ],
  outCol: [
    '#2b4f86',
    '#3e4a52',
    '#9c3b35',
    '#3f7048',
    '#c99a2e',
    '#5b4a86',
    '#c26b2e',
    '#2f7d84',
    '#efefea',
    '#26282b'
  ],
  // couvre-chef : [valeur, nom, niveau requis]
  hat: [
    ['aucun', 'Rien', 0],
    ['bonnet', 'Bonnet', 0],
    ['casquette', 'Casquette', 3],
    ['antibruit', 'Casque anti-bruit', 5],
    ['casque', 'Casque de chantier', 7],
    ['casqueor', 'Casque doré', 12]
  ],
  glasses: [
    ['aucunes', 'Rien', 0],
    ['rondes', 'Lunettes rondes', 0],
    ['carrees', 'Lunettes carrées', 0],
    ['soleil', 'Lunettes de soleil', 0],
    ['secu', 'Lunettes de sécurité', 2]
  ],
  extra: [
    ['aucun', 'Rien'],
    ['crayon', 'Crayon à l’oreille'],
    ['boucle', 'Boucle d’oreille'],
    ['stylo', 'Testeur dans la poche']
  ],
  bg: ['#f6d55c', '#a9c8e8', '#b5d6b2', '#efc2cf', '#f2c4a8', '#cdbfe3', '#a9d8d8', '#e6e2d8']
};
const AVDEF = {
  skin: 2,
  face: 'ovale',
  eyes: 'amande',
  eyeCol: 0,
  brows: 'naturels',
  nose: 'petit',
  mouth: 'sourire',
  marks: 'aucune',
  hair: 'court',
  hairCol: 2,
  beard: 'aucune',
  beardCol: 2,
  outfit: 'bleu',
  outCol: 0,
  hat: 'aucun',
  glasses: 'aucunes',
  extra: 'aucun',
  bg: 0,
  nom: ''
};
// conversion des avatars enregistrés avec l'ancienne version
function avNorm(a0) {
  const a = { ...AVDEF, ...(a0 || {}) };
  if (a.acc) {
    if (a.acc === 'lunettes') a.glasses = 'secu';
    else if (a.acc === 'crayon') a.extra = 'crayon';
    else if (['casquette', 'antibruit', 'casque', 'casqueor'].includes(a.acc)) a.hat = a.acc;
    delete a.acc;
  }
  if (a.eyes === 'points') a.eyes = 'amande';
  const ok = (k, list) => list.some(x => x[0] === a[k]) || (a[k] = AVDEF[k]);
  ['face', 'eyes', 'brows', 'nose', 'mouth', 'marks', 'hair', 'beard', 'outfit', 'extra'].forEach(k =>
    ok(k, AV[k])
  );
  ok('hat', AV.hat);
  ok('glasses', AV.glasses);
  for (const [k, arr] of [
    ['skin', AV.skin],
    ['hairCol', AV.hairCol],
    ['beardCol', AV.hairCol],
    ['eyeCol', AV.eyeCol],
    ['outCol', AV.outCol],
    ['bg', AV.bg]
  ])
    if (!(a[k] >= 0 && a[k] < arr.length)) a[k] = AVDEF[k];
  return a;
}
const avMix = (c, k, w = '#000') => `color-mix(in srgb, ${c} ${k}%, ${w})`;

// crop : 'face' recadre sur le visage (vignettes de l'éditeur)
function avatarSvg(a0, size = 120, crop) {
  const a = avNorm(a0),
    sk = AV.skin[a.skin],
    hc = AV.hairCol[a.hairCol],
    bc = AV.hairCol[a.beardCol],
    oc = AV.outCol[a.outCol],
    ink = '#2a2f3a',
    skL = avMix(sk, 72, '#3a2418'), // trait du visage, plus doux que le noir
    hcL = avMix(hc, 70, '#000'),
    ocD = avMix(oc, 78, '#000');
  const F = {
      ovale: [25, 30, 18, 10],
      rond: [27, 28, 20, 15],
      carre: [26, 29, 25, 15],
      long: [23, 32, 19, 9],
      coeur: [26, 29, 12, 6]
    }[a.face],
    [w, h, jaw, chin] = F,
    cx = 60,
    cy = 60,
    top = cy - h;
  const headD = `M${cx - w} ${cy}C${cx - w} ${cy - h * 1.33} ${cx + w} ${cy - h * 1.33} ${cx + w} ${cy}C${cx + w} ${cy + jaw} ${cx + chin} ${cy + h} ${cx} ${cy + h}C${cx - chin} ${cy + h} ${cx - w} ${cy + jaw} ${cx - w} ${cy}Z`;
  let back = '',
    body = '',
    hair = '',
    beard = '',
    over = '';

  // ---- cheveux arrière ----
  const H = a.hair;
  if (H === 'long')
    back += `<path d="M${cx - w - 3} ${cy - 10}C${cx - w - 8} ${cy + 30} ${cx - w - 6} ${cy + 50} ${cx - w + 2} ${cy + 58}L${cx + w - 2} ${cy + 58}C${cx + w + 6} ${cy + 50} ${cx + w + 8} ${cy + 30} ${cx + w + 3} ${cy - 10}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.4"/>`;
  if (H === 'carre')
    back += `<path d="M${cx - w - 4} ${cy - 10}C${cx - w - 6} ${cy + 14} ${cx - w - 3} ${cy + 24} ${cx - w + 2} ${cy + 26}L${cx + w - 2} ${cy + 26}C${cx + w + 3} ${cy + 24} ${cx + w + 6} ${cy + 14} ${cx + w + 4} ${cy - 10}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.4"/>`;
  if (H === 'queue')
    back += `<path d="M${cx + w - 6} ${top + 10}c14 2 18 20 12 40c-2 6-7 6-7 0c2-14-2-26-10-32z" fill="${hc}" stroke="${hcL}" stroke-width="1.4"/>`;
  if (H === 'afro')
    back += `<circle cx="${cx}" cy="${cy - 9}" r="${w + 13}" fill="${hc}" stroke="${hcL}" stroke-width="1.4"/>`;
  if (H === 'chignon')
    back += `<circle cx="${cx}" cy="${top - 4}" r="9" fill="${hc}" stroke="${hcL}" stroke-width="1.4"/>`;
  if (a.outfit === 'sweat')
    back += `<path d="M${cx - 30} ${cy + 26}Q${cx} ${cy + 46} ${cx + 30} ${cy + 26}L${cx + 27} ${cy + 44}Q${cx} ${cy + 56} ${cx - 27} ${cy + 44}Z" fill="${ocD}" stroke="${ink}" stroke-width="1.4"/>`;

  // ---- cou et tenue ----
  const shoulders = 'M8 140C9 116 22 104 40 100C48 98 54 97 60 97C66 97 72 98 80 100C98 104 111 116 112 140Z';
  body += `<path d="M${cx - 9} ${cy + 18}L${cx - 9} ${cy + 40}L${cx + 9} ${cy + 40}L${cx + 9} ${cy + 18}Z" fill="${sk}"/><path d="M${cx - 9} ${cy + 24}Q${cx} ${cy + 32} ${cx + 9} ${cy + 24}" fill="${avMix(sk, 85, '#5a3a28')}" opacity=".5"/>`;
  const shirt = a.outfit === 'gilet' ? '#e9ecef' : oc;
  body += `<path d="${shoulders}" fill="${shirt}" stroke="${ink}" stroke-width="1.5"/>`;
  const O = a.outfit;
  if (O === 'bleu')
    body += `<path d="M47 98L60 114L73 98" fill="none" stroke="${ocD}" stroke-width="2"/><path d="M41 99L50 112L60 114M79 99L70 112L60 114" fill="${ocD}" stroke="${ink}" stroke-width="1.2"/><path d="M60 114V140" stroke="${ink}" stroke-width="1" stroke-dasharray="2.5 2.5" opacity=".7"/><rect x="72" y="118" width="15" height="11" rx="2" fill="${ocD}" stroke="${ink}" stroke-width="1"/><path d="M34 114l2.5-5-1 4h3.5l-3.5 6 1-4z" fill="#f6d55c"/>`;
  if (O === 'tshirt')
    body += `<path d="M48 98Q60 108 72 98" fill="${sk}" stroke="${ink}" stroke-width="1.4"/><path d="M48 98Q60 112 72 98" fill="none" stroke="${ocD}" stroke-width="2"/>`;
  if (O === 'polo')
    body += `<path d="M47 98L56 108L60 101L64 108L73 98" fill="${ocD}" stroke="${ink}" stroke-width="1.2"/><path d="M60 101V120" stroke="${ink}" stroke-width="1"/><circle cx="60" cy="111" r="1.2" fill="${ink}"/><circle cx="60" cy="116" r="1.2" fill="${ink}"/>`;
  if (O === 'chemise')
    body += `<path d="M46 98L56 110L60 101L64 110L74 98" fill="#fbfbf8" stroke="${ink}" stroke-width="1.2"/><path d="M60 103V140" stroke="${ink}" stroke-width="1"/>${[116, 126, 136].map(y => `<circle cx="62.5" cy="${y}" r="1.2" fill="${ink}"/>`).join('')}`;
  if (O === 'sweat')
    body += `<path d="M46 98Q60 113 74 98" fill="${ocD}" stroke="${ink}" stroke-width="1.4"/><path d="M55 106L54 124M65 106L66 124" stroke="#f2f2ee" stroke-width="1.8" stroke-linecap="round"/><path d="M42 128Q60 122 78 128V140H42Z" fill="${ocD}" stroke="${ink}" stroke-width="1"/>`;
  if (O === 'veste')
    body += `<path d="M48 98Q60 110 72 98" fill="${avMix(oc, 55, '#fff')}" stroke="${ink}" stroke-width="1.2"/><path d="M60 106V140" stroke="${ink}" stroke-width="1.6"/><path d="M57 106H63" stroke="${ink}" stroke-width="1"/><path d="M40 101L48 98L56 112M80 101L72 98L64 112" fill="none" stroke="${ocD}" stroke-width="2.4"/>`;
  if (O === 'gilet')
    body += `<path d="M48 98Q60 108 72 98" fill="${sk}" stroke="${ink}" stroke-width="1.2"/><path d="M20 140C22 114 32 104 45 100L54 140ZM100 140C98 114 88 104 75 100L66 140Z" fill="#c7e83a" stroke="${ink}" stroke-width="1.4"/><path d="M25 125H52M68 125H95M26 133H53M67 133H94" stroke="#dfe5e8" stroke-width="3"/>`;
  if (a.extra === 'stylo')
    body += `<rect x="${O === 'bleu' ? 76 : 74}" y="${O === 'bleu' ? 111 : 113}" width="4" height="14" rx="1.5" fill="#e53935" stroke="${ink}" stroke-width=".8"/><rect x="${O === 'bleu' ? 76 : 74}" y="${O === 'bleu' ? 111 : 113}" width="4" height="4" fill="#f6d55c"/>`;

  // ---- tête ----
  const earY = cy + 1;
  const ears = [cx - w + 1, cx + w - 1]
    .map(
      (x, k) =>
        `<ellipse cx="${x + (k ? 1.5 : -1.5)}" cy="${earY}" rx="4.5" ry="7" fill="${sk}" stroke="${skL}" stroke-width="1.2"/>`
    )
    .join('');
  const head = `<path d="${headD}" fill="${sk}" stroke="${skL}" stroke-width="1.3"/>`;

  // ---- yeux ----
  const ey = cy - 1,
    ex = 10,
    ec = AV.eyeCol[a.eyeCol],
    eyeOpen = (x, sc = 1, droop = 0) =>
      `<path d="M${x - 5.2 * sc} ${ey + droop}Q${x} ${ey - 4.4 * sc} ${x + 5.2 * sc} ${ey}Q${x} ${ey + 3.4 * sc} ${x - 5.2 * sc} ${ey + droop}Z" fill="#fff"/><circle cx="${x}" cy="${ey - 0.2}" r="${2.5 * sc}" fill="${ec}"/><circle cx="${x}" cy="${ey - 0.2}" r="${1.2 * sc}" fill="#1b1b1b"/><circle cx="${x + 0.8}" cy="${ey - 1.1}" r=".6" fill="#fff"/><path d="M${x - 5.4 * sc} ${ey + droop}Q${x} ${ey - 4.8 * sc} ${x + 5.4 * sc} ${ey}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`,
    eyeShut = x =>
      `<path d="M${x - 4.5} ${ey}Q${x} ${ey - 3.5} ${x + 4.5} ${ey}" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`;
  let eyes = '';
  if (a.eyes === 'amande') eyes = eyeOpen(cx - ex) + eyeOpen(cx + ex);
  if (a.eyes === 'ronds') eyes = eyeOpen(cx - ex, 1.18) + eyeOpen(cx + ex, 1.18);
  if (a.eyes === 'tombants') eyes = eyeOpen(cx - ex, 1, 1.6) + eyeOpen(cx + ex, 1, 1.6);
  if (a.eyes === 'rieurs') eyes = eyeShut(cx - ex) + eyeShut(cx + ex);
  if (a.eyes === 'clin') eyes = eyeOpen(cx - ex) + eyeShut(cx + ex);

  // ---- sourcils (couleur des cheveux, ou de la barbe si crâne rasé) ----
  const brC = ['chauve', 'rase', 'degarni'].includes(H) ? bc : hc,
    by = ey - 7.5,
    B = a.brows,
    bw = B === 'epais' ? 3 : B === 'fins' ? 1.3 : 2.1,
    brow = (x, s) =>
      B === 'droits'
        ? `M${x - 5.5 * s} ${by}L${x + 5 * s} ${by - 0.6}`
        : B === 'hausses'
          ? `M${x - 5.5 * s} ${by - 1}Q${x} ${by - 5.5} ${x + 5.5 * s} ${by - 2}`
          : `M${x - 5.5 * s} ${by + 0.5}Q${x - 0.5 * s} ${by - 3} ${x + 5.5 * s} ${by}`;
  const brows = `<path d="${brow(cx - ex, -1)} ${brow(cx + ex, 1)}" fill="none" stroke="${brC}" stroke-width="${bw}" stroke-linecap="round"/>`;

  // ---- nez ----
  const ny = ey + 3,
    nose = {
      petit: `<path d="M${cx - 1.5} ${ny + 7}Q${cx + 2.5} ${ny + 8.5} ${cx + 3} ${ny + 6}" fill="none" stroke="${skL}" stroke-width="1.4" stroke-linecap="round"/>`,
      droit: `<path d="M${cx + 0.5} ${ny}L${cx + 2} ${ny + 8}Q${cx} ${ny + 10} ${cx - 2.5} ${ny + 8.5}" fill="none" stroke="${skL}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`,
      rond: `<path d="M${cx - 4} ${ny + 8}Q${cx - 4} ${ny + 4} ${cx} ${ny + 4.5}Q${cx + 4} ${ny + 4} ${cx + 4} ${ny + 8}Q${cx} ${ny + 11} ${cx - 4} ${ny + 8}" fill="${avMix(sk, 90, '#7a4a33')}" stroke="${skL}" stroke-width="1.1"/>`,
      long: `<path d="M${cx + 0.5} ${ny - 2}L${cx + 3} ${ny + 10}Q${cx} ${ny + 12} ${cx - 3} ${ny + 10}" fill="none" stroke="${skL}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`
    }[a.nose];

  // ---- bouche ----
  const my = ey + 17,
    lip = avMix(sk, 60, '#b5524a'),
    mouth = {
      sourire: `<path d="M${cx - 7} ${my}Q${cx} ${my + 5} ${cx + 7} ${my}" fill="none" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`,
      grand: `<path d="M${cx - 8} ${my - 1}Q${cx} ${my + 9} ${cx + 8} ${my - 1}Z" fill="#8c3a36" stroke="${lip}" stroke-width="1.3" stroke-linejoin="round"/><path d="M${cx - 6.5} ${my}Q${cx} ${my + 2.6} ${cx + 6.5} ${my}Z" fill="#fff"/>`,
      coin: `<path d="M${cx - 6} ${my + 1}Q${cx + 1} ${my + 3} ${cx + 7} ${my - 2}" fill="none" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`,
      neutre: `<path d="M${cx - 6} ${my + 1}Q${cx} ${my + 2} ${cx + 6} ${my + 1}" fill="none" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`,
      concentre: `<path d="M${cx - 5} ${my + 1.5}Q${cx} ${my - 0.5} ${cx + 5} ${my + 1.5}" fill="none" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`
    }[a.mouth];

  // ---- marques du visage ----
  let marks = '';
  if (a.marks === 'joues')
    marks = `<ellipse cx="${cx - 15}" cy="${ey + 10}" rx="5" ry="3" fill="#e57373" opacity=".22"/><ellipse cx="${cx + 15}" cy="${ey + 10}" rx="5" ry="3" fill="#e57373" opacity=".22"/>`;
  if (a.marks === 'rousseur')
    marks = [
      [-16, 7],
      [-13, 10],
      [-18, 11],
      [-11, 7],
      [16, 7],
      [13, 10],
      [18, 11],
      [11, 7]
    ]
      .map(
        ([dx, dy]) => `<circle cx="${cx + dx}" cy="${ey + dy}" r=".9" fill="${avMix(sk, 55, '#6b3a1e')}"/>`
      )
      .join('');
  if (a.marks === 'grain')
    marks = `<circle cx="${cx + 12}" cy="${ey + 14}" r="1.1" fill="${avMix(sk, 40, '#3a2016')}"/>`;

  // ---- barbe ----
  const BD = a.beard,
    bL = avMix(bc, 70, '#000');
  if (BD === 'trois')
    beard = `<path d="M${cx - w + 1} ${cy + 4}C${cx - w + 2} ${cy + jaw + 2} ${cx - chin} ${cy + h} ${cx} ${cy + h}C${cx + chin} ${cy + h} ${cx + w - 2} ${cy + jaw + 2} ${cx + w - 1} ${cy + 4}Q${cx + 12} ${my + 6} ${cx} ${my + 5}Q${cx - 12} ${my + 6} ${cx - w + 1} ${cy + 4}Z" fill="${bc}" opacity=".28"/><path d="M${cx - 8} ${my - 3}Q${cx} ${my - 6} ${cx + 8} ${my - 3}" fill="none" stroke="${bc}" stroke-width="2.4" opacity=".3" stroke-linecap="round"/>`;
  if (BD === 'moustache')
    beard = `<path d="M${cx - 9} ${my - 1}Q${cx - 5} ${my - 7} ${cx} ${my - 4}Q${cx + 5} ${my - 7} ${cx + 9} ${my - 1}Q${cx} ${my - 3} ${cx - 9} ${my - 1}Z" fill="${bc}" stroke="${bL}" stroke-width=".8"/>`;
  if (BD === 'guidon')
    beard = `<path d="M${cx - 14} ${my - 5}Q${cx - 12} ${my + 1} ${cx - 6} ${my - 2}Q${cx} ${my - 6} ${cx + 6} ${my - 2}Q${cx + 12} ${my + 1} ${cx + 14} ${my - 5}Q${cx + 10} ${my + 3} ${cx} ${my - 2}Q${cx - 10} ${my + 3} ${cx - 14} ${my - 5}Z" fill="${bc}" stroke="${bL}" stroke-width=".8"/>`;
  if (BD === 'bouc')
    beard = `<path d="M${cx - 8} ${my - 1}Q${cx} ${my - 6} ${cx + 8} ${my - 1}Q${cx} ${my - 3} ${cx - 8} ${my - 1}Z M${cx - 5} ${my + 6}Q${cx} ${cy + h + 4} ${cx + 5} ${my + 6}Q${cx} ${my + 8} ${cx - 5} ${my + 6}Z" fill="${bc}" stroke="${bL}" stroke-width=".8"/>`;
  if (BD === 'collier' || BD === 'courte' || BD === 'longue') {
    const lo = BD === 'longue' ? 16 : BD === 'courte' ? 3 : 0;
    const inner =
      BD === 'collier'
        ? `Q${cx + w - 6} ${cy + h - 4} ${cx} ${cy + h - 1}Q${cx - w + 6} ${cy + h - 4} ${cx - w + 1} ${cy + 2}`
        : `Q${cx + 13} ${my + 7} ${cx} ${my + 6}Q${cx - 13} ${my + 7} ${cx - w + 1} ${cy + 2}`;
    beard = `<path d="M${cx - w + 1} ${cy + 2}C${cx - w + 1} ${cy + jaw + lo} ${cx - chin - 2} ${cy + h + lo + 2} ${cx} ${cy + h + lo + 2}C${cx + chin + 2} ${cy + h + lo + 2} ${cx + w - 1} ${cy + jaw + lo} ${cx + w - 1} ${cy + 2}${inner}Z" fill="${bc}" stroke="${bL}" stroke-width="1"/>${BD === 'collier' ? '' : `<path d="M${cx - 9} ${my - 1}Q${cx} ${my - 7} ${cx + 9} ${my - 1}" fill="none" stroke="${bc}" stroke-width="3.2" stroke-linecap="round"/>`}`;
  }

  // ---- cheveux avant ----
  const hairCap = (line, extra = '') =>
    `<path d="M${cx - w - 2} ${cy - 2}C${cx - w - 3} ${top - 14} ${cx + w + 3} ${top - 14} ${cx + w + 2} ${cy - 2}${line}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.4"/>${extra}`;
  if (H === 'court' || H === 'long' || H === 'queue' || H === 'chignon')
    hair = hairCap(
      `C${cx + w} ${top + 8} ${cx + 10} ${top + 11} ${cx} ${top + 10}C${cx - 10} ${top + 11} ${cx - w} ${top + 8} ${cx - w - 2} ${cy - 2}`
    );
  if (H === 'degrade')
    hair = `<path d="M${cx - w - 1} ${cy - 2}C${cx - w - 1} ${top - 8} ${cx + w + 1} ${top - 8} ${cx + w + 1} ${cy - 2}C${cx + w - 2} ${top + 8} ${cx - w + 2} ${top + 8} ${cx - w - 1} ${cy - 2}Z" fill="${hc}" opacity=".45"/><path d="M${cx - w + 4} ${top + 6}C${cx - w + 2} ${top - 12} ${cx + w - 2} ${top - 12} ${cx + w - 4} ${top + 6}C${cx + 8} ${top + 9} ${cx - 8} ${top + 9} ${cx - w + 4} ${top + 6}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.2"/>`;
  if (H === 'raie')
    hair = hairCap(
      `C${cx + w} ${top + 9} ${cx + 4} ${top + 6} ${cx - 8} ${top + 4}C${cx - 14} ${top + 8} ${cx - w} ${top + 10} ${cx - w - 2} ${cy - 2}`,
      `<path d="M${cx - 8} ${top + 4}Q${cx - 6} ${top - 4} ${cx - 2} ${top - 10}" fill="none" stroke="${hcL}" stroke-width="1"/>`
    );
  if (H === 'meche')
    hair = hairCap(
      `C${cx + w} ${top + 10} ${cx + 14} ${top + 9} ${cx + 8} ${top + 7}C${cx - 4} ${top + 18} ${cx - w + 2} ${top + 16} ${cx - w - 2} ${cy - 2}`
    );
  if (H === 'carre')
    hair = hairCap(
      `C${cx + w + 1} ${top + 14} ${cx + w - 6} ${top + 14} ${cx + 4} ${top + 13}C${cx - 6} ${top + 14} ${cx - w + 5} ${top + 15} ${cx - w - 2} ${cy - 2}`
    );
  if (H === 'rase')
    hair = `<path d="M${cx - w} ${cy - 6}C${cx - w} ${top - 9} ${cx + w} ${top - 9} ${cx + w} ${cy - 6}C${cx + w - 3} ${top + 7} ${cx - w + 3} ${top + 7} ${cx - w} ${cy - 6}Z" fill="${hc}" opacity=".5"/>`;
  if (H === 'herisse')
    hair = `<path d="M${cx - w - 1} ${cy - 4}L${cx - w + 1} ${top - 3}L${cx - 14} ${top + 1}L${cx - 10} ${top - 10}L${cx - 3} ${top - 1}L${cx + 2} ${top - 12}L${cx + 8} ${top}L${cx + 15} ${top - 9}L${cx + 17} ${top + 3}L${cx + w + 1} ${top - 2}L${cx + w + 1} ${cy - 4}C${cx + w - 3} ${top + 10} ${cx - w + 3} ${top + 10} ${cx - w - 1} ${cy - 4}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.3" stroke-linejoin="round"/>`;
  if (H === 'boucles')
    hair = [
      [-21, -14],
      [-13, -21],
      [-4, -24],
      [6, -23],
      [15, -19],
      [22, -11],
      [-25, -4],
      [25, -2]
    ]
      .map(
        ([dx, dy]) =>
          `<circle cx="${cx + dx}" cy="${cy + dy - 6}" r="7.5" fill="${hc}" stroke="${hcL}" stroke-width="1.2"/>`
      )
      .join('');
  if (H === 'afro')
    hair = `<path d="M${cx - w} ${cy - 6}C${cx - w + 2} ${top + 6} ${cx + w - 2} ${top + 6} ${cx + w} ${cy - 6}" fill="none" stroke="${hc}" stroke-width="5"/>`;
  if (H === 'iroquoise')
    hair = `<path d="M${cx - w + 2} ${cy - 6}C${cx - w + 2} ${top} ${cx + w - 2} ${top} ${cx + w - 2} ${cy - 6}" fill="none" stroke="${hc}" stroke-width="3" opacity=".35"/><path d="M${cx - 5} ${top + 4}L${cx - 7} ${top - 12}L${cx - 2} ${top - 6}L${cx} ${top - 17}L${cx + 2} ${top - 6}L${cx + 7} ${top - 12}L${cx + 5} ${top + 4}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.2" stroke-linejoin="round"/>`;
  if (H === 'degarni')
    hair = `<path d="M${cx - w - 1} ${cy - 2}C${cx - w - 1} ${top + 4} ${cx - w + 8} ${top + 2} ${cx - w + 10} ${top + 6}C${cx - w + 6} ${top + 12} ${cx - w + 2} ${cy - 10} ${cx - w - 1} ${cy - 2}Z M${cx + w + 1} ${cy - 2}C${cx + w + 1} ${top + 4} ${cx + w - 8} ${top + 2} ${cx + w - 10} ${top + 6}C${cx + w - 6} ${top + 12} ${cx + w - 2} ${cy - 10} ${cx + w + 1} ${cy - 2}Z" fill="${hc}" stroke="${hcL}" stroke-width="1.2"/>`;

  // ---- lunettes ----
  const G = a.glasses;
  let glasses = '';
  if (G === 'rondes' || G === 'carrees' || G === 'soleil') {
    const fr0 = G === 'soleil' ? '#2a2f3a' : '#3a3f4a',
      fill = G === 'soleil' ? '#2a2f3a' : '#dfeef7',
      op = G === 'soleil' ? '.9' : '.25',
      lens = x =>
        G === 'rondes'
          ? `<circle cx="${x}" cy="${ey}" r="6.6" fill="${fill}" fill-opacity="${op}" stroke="${fr0}" stroke-width="1.5"/>`
          : `<rect x="${x - 7.5}" y="${ey - 5.5}" width="15" height="11" rx="${G === 'soleil' ? 4 : 2.5}" fill="${fill}" fill-opacity="${op}" stroke="${fr0}" stroke-width="1.5"/>`;
    glasses = `${lens(cx - ex)}${lens(cx + ex)}<path d="M${cx - 3} ${ey - 1}Q${cx} ${ey - 3} ${cx + 3} ${ey - 1}M${cx - ex - 7} ${ey - 1}L${cx - w} ${ey - 3}M${cx + ex + 7} ${ey - 1}L${cx + w} ${ey - 3}" fill="none" stroke="${fr0}" stroke-width="1.4"/>`;
  }
  if (G === 'secu')
    glasses = `<rect x="${cx - 21}" y="${ey - 7}" width="42" height="14" rx="6" fill="#bfe3f2" fill-opacity=".45" stroke="${ink}" stroke-width="1.5"/><path d="M${cx - 21} ${ey - 2}L${cx - w} ${ey - 4}M${cx + 21} ${ey - 2}L${cx + w} ${ey - 4}" stroke="${ink}" stroke-width="1.5"/>`;

  // ---- couvre-chefs et petits accessoires ----
  const T = a.hat;
  if (a.extra === 'crayon')
    over += `<path d="M${cx + w - 3} ${cy - 15}L${cx + w + 12} ${cy + 4}" stroke="#e0a526" stroke-width="3.6" stroke-linecap="round"/><path d="M${cx + w + 10.5} ${cy + 2}L${cx + w + 14} ${cy + 7}" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
  if (a.extra === 'boucle')
    over += `<circle cx="${cx - w - 1}" cy="${earY + 7}" r="2" fill="none" stroke="#d4af37" stroke-width="1.4"/>`;
  if (T === 'bonnet')
    over += `<path d="M${cx - w - 3} ${cy - 8}C${cx - w - 3} ${top - 20} ${cx + w + 3} ${top - 20} ${cx + w + 3} ${cy - 8}Z" fill="${ocD}" stroke="${ink}" stroke-width="1.4"/><rect x="${cx - w - 4}" y="${cy - 13}" width="${(w + 4) * 2}" height="8" rx="3" fill="${oc}" stroke="${ink}" stroke-width="1.3"/>${[-16, -8, 0, 8, 16].map(d => `<path d="M${cx + d} ${cy - 12}V${cy - 6}" stroke="${ocD}" stroke-width="1"/>`).join('')}`;
  if (T === 'casquette')
    over += `<path d="M${cx - w - 2} ${cy - 10}C${cx - w - 2} ${top - 16} ${cx + w + 2} ${top - 16} ${cx + w + 2} ${cy - 10}Z" fill="${oc}" stroke="${ink}" stroke-width="1.4"/><path d="M${cx - 6} ${cy - 12}Q${cx + 26} ${cy - 20} ${cx + 40} ${cy - 9}Q${cx + 18} ${cy - 8} ${cx - 6} ${cy - 8}Z" fill="${ocD}" stroke="${ink}" stroke-width="1.3"/>`;
  if (T === 'antibruit')
    over += `<path d="M${cx - w - 3} ${cy}C${cx - w - 3} ${top - 22} ${cx + w + 3} ${top - 22} ${cx + w + 3} ${cy}" fill="none" stroke="#3d4247" stroke-width="4"/><rect x="${cx - w - 10}" y="${cy - 9}" width="12" height="21" rx="5" fill="#d84a3a" stroke="${ink}" stroke-width="1.3"/><rect x="${cx + w - 2}" y="${cy - 9}" width="12" height="21" rx="5" fill="#d84a3a" stroke="${ink}" stroke-width="1.3"/>`;
  if (T === 'casque' || T === 'casqueor') {
    const hcl = T === 'casqueor' ? 'url(#avgold)' : '#f2c94c';
    over += `<path d="M${cx - w - 6} ${cy - 9}C${cx - w - 6} ${top - 24} ${cx + w + 6} ${top - 24} ${cx + w + 6} ${cy - 9}Z" fill="${hcl}" stroke="${ink}" stroke-width="1.5"/><rect x="${cx - w - 10}" y="${cy - 12}" width="${(w + 10) * 2}" height="6" rx="3" fill="${hcl}" stroke="${ink}" stroke-width="1.3"/><path d="M${cx} ${top - 18}V${cy - 12}" stroke="${ink}" stroke-width="1" opacity=".3"/>`;
  }
  const hideTop = ['casque', 'casqueor', 'casquette', 'bonnet'].includes(T),
    keepWithHat = ['long', 'queue', 'carre', 'afro', 'boucles'].includes(H);
  const frontHair = hideTop && !keepWithHat ? '' : hair;
  const vb = crop === 'face' ? '30 34 60 60' : '0 0 120 140',
    hgt = crop === 'face' ? size : (size * 140) / 120;
  return `<svg viewBox="${vb}" width="${size}" height="${hgt}" class="avsvg" aria-hidden="true"><defs><linearGradient id="avgold" x1="0" x2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#e8b923"/><stop offset="1" stop-color="#c98a12"/></linearGradient><clipPath id="avclip"><circle cx="60" cy="70" r="70"/></clipPath></defs><g clip-path="url(#avclip)"><rect x="-10" y="-10" width="140" height="160" fill="${AV.bg[a.bg]}"/>${back}${body}${ears}${head}${marks}${brows}${eyes}${nose}${mouth}${beard}${frontHair}${glasses}${over}</g></svg>`;
}

function avatarEditor(back = home) {
  const a = avNorm(S.avatar);
  let tab = 'visage';
  const [lv] = level();
  const TABS = [
    ['visage', 'Visage'],
    ['traits', 'Yeux et bouche'],
    ['cheveux', 'Cheveux'],
    ['barbe', 'Barbe'],
    ['habits', 'Tenue'],
    ['acc', 'Accessoires']
  ];
  const colRow = (key, arr) =>
    `<div class="avcols">${arr.map((c, i) => `<button class="avcol ${a[key] === i ? 'on' : ''}" data-ck="${key}" data-cv="${i}" style="background:${c}" aria-label="couleur ${i + 1}"></button>`).join('')}</div>`;
  const optRow = (key, arr, crop) =>
    `<div class="avopts${crop ? ' face' : ''}">${arr
      .map(([v, n, need]) => {
        const lock = need && lv < need;
        return `<button class="avopt ${a[key] === v ? 'on' : ''} ${lock ? 'lock' : ''}" data-ok="${key}" data-ov="${v}" ${lock ? `data-need="${need}"` : ''}>${avatarSvg({ ...a, [key]: v }, 64, crop)}<span>${n}${lock ? ` · niv. ${need}` : ''}</span></button>`;
      })
      .join('')}</div>`;
  const draw = () => {
    const panel = {
      visage: `<p class="mlab">Teint</p>${colRow('skin', AV.skin)}<p class="mlab">Forme du visage</p>${optRow('face', AV.face, 'face')}<p class="mlab">Détails</p>${optRow('marks', AV.marks, 'face')}<p class="mlab">Le fond</p>${colRow('bg', AV.bg)}`,
      traits: `<p class="mlab">Les yeux</p>${optRow('eyes', AV.eyes, 'face')}<p class="mlab">Couleur des yeux</p>${colRow('eyeCol', AV.eyeCol)}<p class="mlab">Les sourcils</p>${optRow('brows', AV.brows, 'face')}<p class="mlab">Le nez</p>${optRow('nose', AV.nose, 'face')}<p class="mlab">La bouche</p>${optRow('mouth', AV.mouth, 'face')}`,
      cheveux: `<p class="mlab">Couleur</p>${colRow('hairCol', AV.hairCol)}<p class="mlab">Coupe</p>${optRow('hair', AV.hair)}`,
      barbe: `<p class="mlab">Couleur</p>${colRow('beardCol', AV.hairCol)}<p class="mlab">Style</p>${optRow('beard', AV.beard, 'face')}`,
      habits: `<p class="mlab">Couleur</p>${colRow('outCol', AV.outCol)}<p class="mlab">Tenue</p>${optRow('outfit', AV.outfit)}`,
      acc: `<p class="mlab">Sur la tête <small>(les équipements de chantier se débloquent avec les niveaux)</small></p>${optRow('hat', AV.hat)}<p class="mlab">Lunettes</p>${optRow('glasses', AV.glasses, 'face')}<p class="mlab">Petit détail</p>${optRow('extra', AV.extra)}`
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
      const p = arr => pick(arr)[0],
        free = arr => arr.filter(x => !x[2] || x[2] <= lv);
      a.skin = ri(0, AV.skin.length - 1);
      a.face = p(AV.face);
      a.eyes = Math.random() < 0.7 ? 'amande' : p(AV.eyes);
      a.eyeCol = ri(0, AV.eyeCol.length - 1);
      a.brows = p(AV.brows);
      a.nose = p(AV.nose);
      a.mouth = Math.random() < 0.6 ? 'sourire' : p(AV.mouth);
      a.marks = Math.random() < 0.6 ? 'aucune' : p(AV.marks);
      a.hair = p(AV.hair);
      a.hairCol = ri(0, 9);
      a.beard = Math.random() < 0.5 ? 'aucune' : p(AV.beard);
      a.beardCol = a.hairCol;
      a.outfit = p(AV.outfit);
      a.outCol = ri(0, AV.outCol.length - 1);
      a.hat = Math.random() < 0.6 ? 'aucun' : p(free(AV.hat));
      a.glasses = Math.random() < 0.7 ? 'aucunes' : p(free(AV.glasses));
      a.extra = Math.random() < 0.7 ? 'aucun' : p(AV.extra);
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

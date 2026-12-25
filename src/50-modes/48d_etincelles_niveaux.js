/**
 * Étincelles : les 100 niveaux, dix par lieu.
 *
 * Un niveau : 'forme|calques|couleurs à ramasser|nombre de couleurs|difficulté'
 *   forme : ET_FO ; calque : symbole + zone (ET_ZO) ; difficulté : f facile, n normale, d difficile, x très difficile.
 * Le nombre de coups (ET_CO) est calculé par outils/etincelles.js, qui joue chaque niveau des dizaines de fois.
 */
const ET_FO = {
  carre: ['........', '........', '........', '........', '........', '........', '........', '........'],
  petit: ['.......', '.......', '.......', '.......', '.......', '.......', '.......'],
  haut: ['.......', '.......', '.......', '.......', '.......', '.......', '.......', '.......', '.......'],
  grand: [
    '........',
    '........',
    '........',
    '........',
    '........',
    '........',
    '........',
    '........',
    '........'
  ],
  octo: [
    '__....__',
    '_......_',
    '........',
    '........',
    '........',
    '........',
    '........',
    '_......_',
    '__....__'
  ],
  croix: [
    '__....__',
    '__....__',
    '........',
    '........',
    '........',
    '........',
    '........',
    '__....__',
    '__....__'
  ],
  sable: [
    '........',
    '........',
    '_......_',
    '__....__',
    '__....__',
    '__....__',
    '_......_',
    '........',
    '........'
  ],
  h: [
    '...__...',
    '...__...',
    '........',
    '........',
    '........',
    '........',
    '........',
    '...__...',
    '...__...'
  ],
  anneau: [
    '........',
    '........',
    '........',
    '...__...',
    '...__...',
    '...__...',
    '........',
    '........',
    '........'
  ],
  yeux: [
    '........',
    '........',
    '.._.._..',
    '.._.._..',
    '........',
    '........',
    '.._.._..',
    '........',
    '........'
  ],
  coeur: ['_.._.._', '.......', '.......', '.......', '.......', '_....._', '_....._', '__...__'],
  ampoule: [
    '__....__',
    '_......_',
    '........',
    '........',
    '........',
    '_......_',
    '__....__',
    '__....__',
    '__....__'
  ],
  maison: [
    '___..___',
    '__....__',
    '_......_',
    '........',
    '........',
    '........',
    '........',
    '........',
    '........'
  ],
  marches: [
    '.....___',
    '......__',
    '......._',
    '........',
    '........',
    '........',
    '_.......',
    '__......',
    '___.....'
  ],
  deux: [
    '...__...',
    '...__...',
    '...__...',
    '........',
    '........',
    '........',
    '...__...',
    '...__...',
    '...__...'
  ],
  tour: [
    '_......_',
    '_......_',
    '_......_',
    '_......_',
    '_......_',
    '_......_',
    '_......_',
    '........',
    '........'
  ],
  u: [
    '...__...',
    '...__...',
    '...__...',
    '...__...',
    '........',
    '........',
    '........',
    '........',
    '........'
  ],
  trefle: [
    '...__...',
    '........',
    '........',
    '_......_',
    '_......_',
    '_......_',
    '........',
    '........',
    '...__...'
  ],
  trous: [
    '........',
    '._...._.',
    '........',
    '........',
    '...__...',
    '........',
    '........',
    '._...._.',
    '........'
  ]
};
/** Zones : la case (r, c) d'une grille h × w en fait-elle partie ? */
const ET_ZO = {
  tout: () => true,
  coeur: (r, c, h, w, n) => Math.abs(c - (w - 1) / 2) < n && Math.abs(r - (h - 1) / 2) < n,
  bas: (r, c, h, w, n) => r >= h - n,
  haut: (r, c, h, w, n) => r < n,
  cotes: (r, c, h, w, n) => c < n || c >= w - n,
  milieu: (r, c, h, w, n) => Math.abs(c - (w - 1) / 2) < n,
  rang: (r, c, h, w, n) => r === n,
  damier: (r, c, h, w, n) => (r + c) % 2 === 0 && r >= n,
  coins: (r, c, h, w, n) => (c < n || c >= w - n) && (r < n || r >= h - n),
  pieds: (r, c, h, w, n) => (c < n || c >= w - n) && r >= h - n,
  bord: (r, c, h, w) => !r || !c || r === h - 1 || c === w - 1,
  plus: (r, c, h, w, n) => Math.abs(c - (w - 1) / 2) < n || Math.abs(r - (h - 1) / 2) < n,
  diag: (r, c, h, w) => Math.abs(r - c - ((h - w) >> 1)) < 1 || Math.abs(r + c - w + 1 - ((h - w) >> 1)) < 1,
  piliers: (r, c, h, w, n) => (c === 1 || c === w - 2) && r >= n && r < h - 1,
  points: (r, c, h, w, n) => r % 2 === 1 && (c === 1 || c === w - 2) && r >= n
};
const ET_LIEUX = [
  {
    n: 'La ruelle',
    s: 'Quatre lampadaires, un chat, et plus de courant.',
    c: ['#1c2b66', '#0d1538'],
    h: '#ffb84d'
  },
  { n: 'Le marché', s: 'Les étals attendent leur guirlande.', c: ['#4a1f52', '#1d0c2e'], h: '#ff8fb0' },
  { n: 'Le parc', s: 'Le kiosque, l’étang et les lucioles.', c: ['#0f4a45', '#071f2a'], h: '#9dff8a' },
  { n: 'Le port', s: 'Les grues, les bateaux, et le phare éteint.', c: ['#0d3b66', '#06162f'], h: '#7ad7ff' },
  { n: 'La gare', s: 'Le dernier train cherche son quai.', c: ['#4c2c1c', '#1b0f16'], h: '#ffd27a' },
  {
    n: 'L’usine',
    s: 'Des tuyaux, des cheminées, et beaucoup de rouille.',
    c: ['#3c3350', '#16122a'],
    h: '#ff9d5c'
  },
  { n: 'Le stade', s: 'Quatre mâts, zéro projecteur.', c: ['#1d4a2c', '#081f1c'], h: '#ffffff' },
  { n: 'Le théâtre', s: 'Le rideau est rouge. Enfin, on suppose.', c: ['#5a1a2c', '#200a1c'], h: '#ffcf5c' },
  {
    n: 'La montagne',
    s: 'Des chalets, un téléphérique, et la neige.',
    c: ['#33507f', '#101c3c'],
    h: '#cfe9ff'
  },
  { n: 'Le barrage', s: 'D’ici part toute la lumière.', c: ['#12324a', '#050f22'], h: '#5ff0d8' }
];
const ET_NIV = [
  // La ruelle : apprendre
  'petit||0:12|4|f',
  'carre||0:15,1:15|4|f',
  'octo||0:18,2:18|4|f',
  'petit||1:22|4|f',
  'carre||0:20,1:20,2:20|4|n',
  'coeur|1coeur2||4|f',
  'carre|1coeur2||4|n',
  'croix|1bas2|0:20|5|f',
  'octo|1milieu1||5|n',
  'grand|1coeur3||5|d',
  // Le marché : le plâtre
  'carre|xbas1||4|f',
  'carre|xcoeur1|1:20|5|f',
  'octo|xbas2||5|n',
  'h|1coeur2,xrang8||5|n',
  'maison|xcotes1||5|d',
  'petit||0:24,3:24|5|f',
  'croix|Xcoeur2||5|n',
  'grand|ybas1|2:25|5|n',
  'anneau|1milieu2,xcoins2||5|d',
  'carre|xdamier4,1haut2||5|x',
  // Le parc : les caisses à descendre
  'haut|o2||4|f',
  'carre|o2,1bas2||5|f',
  'octo|o2,xbas1||5|n',
  'coeur|1tout||5|n',
  'grand|o4||5|d',
  'carre||0:25,1:25,2:25|5|f',
  'tour|o2,xrang4||5|n',
  'yeux|1milieu1,xcotes1||5|n',
  'croix|o2,ybas1||5|d',
  'ampoule|1tout||5|x',
  // Le port : les gaines
  'carre|gcoeur1|0:20,2:20|5|f',
  'octo|gbas2|0:20|5|f',
  'grand|Gcoeur2||5|n',
  'sable|1tout||5|n',
  'deux|grang4,1coins2||5|d',
  'carre|xpoints0||5|f',
  'haut|o2,grang4||5|n',
  'trefle|1coeur2,gcotes1||5|n',
  'grand|ycoeur2,1bas2||5|d',
  'octo|Gmilieu2||5|x',
  // La gare
  'carre|2coeur1|3:25|5|f',
  'grand|o3||5|n',
  'octo|2coeur2||5|n',
  'u|1cotes3||5|n',
  'grand|o2,xrang3,xrang6||5|d',
  'croix||0:22,1:22|5|f',
  'maison|1bas3,xrang5||5|n',
  'trous|1damier0||5|n',
  'tour|o2,grang3,grang5||5|d',
  'carre|2diag||5|x',
  // L'usine : la rouille
  'carre|rbas1||5|f',
  'octo|rcoeur1|2:25|5|n',
  'grand|1haut3,rbas1||5|n',
  'grand|rcoins1,1milieu1||5|n',
  'grand|rcoeur1,xrang8||5|d',
  'petit|1tout||5|f',
  'marches|o2,rpieds1||5|n',
  'octo|1bas3,rcoeur1||5|n',
  'carre|rpieds2,2coeur1||5|d',
  'grand|Rrang8,xrang5||5|x',
  // Le stade
  'octo||0:35,1:35|5|f',
  'grand|1bord||5|n',
  'sable|o2,xrang4||5|n',
  'carre|zcoeur1,1coins2||5|n',
  'deux|2rang4,xbas1||5|d',
  'trefle|1tout||5|f',
  'grand|gdamier5,1haut2||5|n',
  'grand|o2,gcoeur2||5|n',
  'croix|2coeur2,xcotes1||5|d',
  'grand|ypiliers2,1milieu1||5|x',
  // Le théâtre
  'coeur|2coeur2||5|f',
  'grand|xhaut1,1bas3||5|n',
  'maison|o2,grang4||5|n',
  'octo|Ycoeur2||5|n',
  'grand|1tout||6|d',
  'carre||2:24,3:24,4:24|6|f',
  'tour|1cotes2,ycoeur1||5|n',
  'trous|xrang4,1bas2||5|n',
  'grand|o4,xrang6||5|d',
  'anneau|2milieu2,gcotes1||5|x',
  // La montagne
  'ampoule|1coeur3||5|f',
  'grand|xpiliers1,o2||5|n',
  'marches|1tout||5|n',
  'carre|Rcoeur1,1bord||5|n',
  'octo|2plus1||5|d',
  'haut|xdamier5|1:30|5|f',
  'grand|Gbas2,o2||5|n',
  'deux|1tout||5|n',
  'sable|2coeur3||5|d',
  'grand|zrang4,1haut3||5|x',
  // Le barrage
  'carre|1tout||5|f',
  'grand|rcotes1||5|n',
  'octo|o3,grang5||5|n',
  'croix|2milieu1,xbas2||5|n',
  'grand|1damier0,yrang4||5|d',
  'carre||0:30,1:30,5:30|6|f',
  'yeux|2coeur2,rpieds1||5|n',
  'maison|o2,ycoeur1,1bas1||5|n',
  'trefle|2tout||5|d',
  'grand|2coeur3,zcoeur1,rcoins1||5|x'
];
// coups permis, un nombre par niveau (outils/etincelles.js)
const ET_CO = [
  11, 12, 13, 14, 10, 11, 10, 21, 13, 11, 14, 18, 15, 19, 12, 26, 15, 25, 20, 15, 22, 30, 25, 25, 25, 24, 27,
  26, 21, 18, 20, 20, 23, 29, 21, 15, 30, 11, 20, 36, 21, 29, 16, 27, 23, 21, 20, 26, 24, 22, 28, 19, 32, 24,
  11, 27, 27, 17, 18, 18, 29, 24, 29, 24, 18, 33, 14, 28, 14, 16, 18, 26, 27, 21, 30, 34, 23, 24, 27, 21, 18,
  28, 24, 25, 18, 24, 39, 31, 20, 23, 30, 29, 29, 19, 22, 40, 40, 23, 37, 22
];
/** Le plan d'un niveau. Après le dernier, les nuits suivantes reprennent les plans des quartiers, retournés. */
function etNiveau(n) {
  const N = ET_NIV.length,
    k = n <= N ? n - 1 : 30 + ((n * 37) % (N - 30)),
    [f, cal, coul, nc, d] = ET_NIV[k].split('|'),
    plan = ET_FO[f].map(l => [...l]),
    h = plan.length,
    w = plan[0].length;
  for (const z of cal ? cal.split(',') : []) {
    const [, s, nom, q] = z.match(/^([a-zA-Z0-9])([a-z]*)(\d*)$/) || [];
    if (s === 'o' && !nom) {
      // caisses réparties en haut, une par colonne
      const m = +q;
      for (let i = 0; i < m; i++) {
        const c = m === 1 ? w >> 1 : Math.round(((i + 0.5) * w) / m - 0.5);
        const r = plan.findIndex(l => l[c] !== '_');
        plan[r][c] = 'o';
      }
      continue;
    }
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++) {
        if (!ET_ZO[nom](r, c, h, w, +q || 0)) continue;
        const v = plan[r][c];
        if (v === '_' || v === 'o') continue;
        // un obstacle posé sur une case éteinte garde la case éteinte
        if (v === '1' && 'xyrg'.includes(s)) plan[r][c] = s.toUpperCase();
        else if (s === '1' && 'xyrg'.includes(v)) plan[r][c] = v.toUpperCase();
        else plan[r][c] = s;
      }
  }
  if (n > N && n % 2) plan.forEach(l => l.reverse());
  const but = {};
  if (coul) coul.split(',').forEach(x => (([a, b]) => b && (but[a] = +b))(x.split(':')));
  return {
    n,
    plan: plan.map(l => l.join('')),
    nc: +nc,
    d,
    but,
    coups: ET_CO[k] ? Math.max(8, n > N ? Math.round(ET_CO[k] * 0.94) : ET_CO[k]) : 25,
    lieu: n <= N ? Math.floor((n - 1) / 10) : (n - 1) % 10
  };
}
/** Couleurs du niveau : quelles pièces remplacent les numéros 0 à nc-1. */
const etPalette = n => {
  const L = [0, 1, 2, 3, 4, 5],
    r = etHasard(n * 77 + 5);
  if (n > 3)
    for (let k = 5; k > 0; k--) {
      const z = Math.floor(r() * (k + 1));
      [L[k], L[z]] = [L[z], L[k]];
    }
  return L;
};

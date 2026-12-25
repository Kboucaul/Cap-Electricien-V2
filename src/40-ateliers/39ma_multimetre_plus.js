/**
 * Labo multimètre : missions ajoutées pour les parcours (même format que MM_M, 39m_multimetre.js)
 * Toujours à la fin de la liste : les scores sont rangés par numéro.
 */
const mmCarte = (x, y, w, h, t, c = '#f3f6fc') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="#8d97a8" stroke-width="3"/><text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" class="g">${t}</text>`;
MM_M.push(
  {
    n: 'Lequel des trois fuit ?',
    dit: 'Le 30 mA saute. Les trois appareils sont débranchés. Entre une broche et la terre de chaque fiche, cherche celui qui fuit.',
    ind: 'En ohms. Une pointe sur la broche L, l’autre sur la terre de la même fiche. Un appareil sain donne OL.',
    i() {
      const k = ri(0, 2),
        N = ['Lave-linge', 'Four', 'Grille-pain'];
      return {
        E: () => N.map((_, i) => ({ a: 'L' + i, b: 'T' + i, r: i === k ? 4200 : 9e7 })),
        pts: Object.fromEntries(
          N.flatMap((_, i) => [
            ['L' + i, [66 + i * 114, 104, 'L']],
            ['T' + i, [66 + i * 114, 168, 'terre']]
          ])
        ),
        svg: () => N.map((n, i) => mmCarte(16 + i * 114, 40, 100, 168, n)).join(''),
        min: 3,
        cle: (p, l, m) => m.mode === 'ohm' && p.r && p.n && p.r[1] === p.n[1] && p.r !== p.n && p.r[1],
        q: 'Lequel fuit ?',
        D: N.map((n, i) => [n, i === k]),
        ordre: 1,
        x: `${N[k]} : 4,2 kΩ vers la carcasse. Sous 230 V, cela fait 55 mA : le 30 mA tombe. Un ohmmètre ne voit que les défauts francs ; pour les autres, on prend un mégohmmètre à 500 V.`
      };
    }
  },
  {
    n: 'Trois phases, des tensions folles',
    dit: 'Des lampes éclairent trop, d’autres presque pas. Mesure chaque phase avec le neutre de la maison.',
    ind: 'Trois mesures en alternatif : L1, L2, L3, toujours avec N.',
    i() {
      const b = ri(0, 1),
        P = [600, 2400, 1300],
        G = P.map(p => p / 52900);
      return {
        // neutre coupé en amont : la barrette N n'est tenue que par les appareils
        E: () => [
          ...['L1', 'L2', 'L3'].map((q, i) => mmSrc(q, 'O', 230, i * 120)),
          ...['L1', 'L2', 'L3'].map((q, i) => ({ a: q, b: 'N', r: 1 / G[i] })),
          { a: 'O', b: 'N', r: b ? 5e5 : 0.2 }
        ],
        pts: { L1: [66, 122, 'L1'], L2: [142, 122, 'L2'], L3: [218, 122, 'L3'], N: [294, 122, 'N'] },
        svg: () =>
          [
            [66, '#8a4f2a'],
            [142, '#2a2f42'],
            [218, '#8d97a8'],
            [294, '#2f8fdc']
          ]
            .map(
              ([x, c]) =>
                `<path d="M${x} 20V96" stroke="${c}" stroke-width="12"/><rect x="${x - 32}" y="66" width="64" height="112" rx="9" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/>${mmVis(x, 122)}`
            )
            .join(''),
        min: 3,
        cle: (p, l, m) => m.mode === 'V~' && (p.r === 'N' ? p.n : p.n === 'N' ? p.r : ''),
        q: 'Que fais-tu ?',
        D: [
          ['Je coupe le général : neutre coupé en amont', b],
          ['Rien d’anormal : je cherche côté lampes', !b],
          ['J’équilibre les phases', 0]
        ],
        x: b
          ? 'Une phase très haute, une autre très basse : la barrette de neutre flotte. Chaque minute grille un appareil. On coupe, puis on cherche la connexion, ou on appelle le gestionnaire du réseau.'
          : 'Trois fois 230 V : le neutre tient bon. Des lampes capricieuses, ici, c’est un variateur ou un mauvais contact plus loin.'
      };
    }
  },
  {
    n: 'Le panneau qu’on va brancher',
    dit: 'Deux câbles sortent d’un panneau solaire, sans étiquette. Trouve lequel est le plus avant de brancher l’onduleur.',
    ind: 'En continu, V⎓. Si l’écran montre un signe moins, le fil rouge est sur le moins.',
    i() {
      const b = ri(0, 1),
        U = rd(36.8 + Math.random() * 2, 1);
      return {
        dc: 1,
        E: () => [{ a: b ? 'A' : 'B', b: b ? 'B' : 'A', v: U, r: 4 }],
        pts: { A: [290, 84, 'A'], B: [290, 166, 'B'] },
        svg: () =>
          `<g transform="translate(24 24)"><rect width="206" height="190" rx="6" fill="#16315f" stroke="#c9ccd4" stroke-width="5"/>${[1, 2, 3, 4, 5].map(i => `<path d="M${i * 34.3} 4V186" stroke="#3b62a8" stroke-width="2"/>`).join('')}${[1, 2, 3].map(i => `<path d="M4 ${i * 47}H202" stroke="#3b62a8" stroke-width="2"/>`).join('')}</g><path d="M230 84H276M230 166H276" stroke="#2a2f42" stroke-width="9" stroke-linecap="round"/>`,
        pret: (p, l) => p.is('A', 'B') && Math.abs(l.U || 0) > 1 && !l.faux,
        q: 'Où est le plus ?',
        D: [
          ['Sur le câble A', b],
          ['Sur le câble B', !b],
          ['Peu importe', 0]
        ],
        ordre: 1,
        x: `${fr(U)} V. Une polarité inversée peut détruire l’onduleur. Et retiens : ce panneau est sous tension dès qu’il fait jour, même posé par terre.`
      };
    }
  },
  {
    n: 'La paire coupée du câble réseau',
    dit: 'Le lien réseau reste lent. Le câble est débranché aux deux bouts. Quelle paire est coupée ? (À l’autre bout, les deux fils de chaque paire ont été reliés ensemble.)',
    ind: 'En position bip. Les deux pointes sur les deux fils d’une même paire : le courant fait l’aller et le retour.',
    i() {
      const k = ri(0, 4),
        N = ['bleue', 'orange', 'verte', 'marron'],
        C = ['#2f8fdc', '#f28c28', '#3f9a3a', '#8a4f2a'];
      return {
        E: () => N.map((_, i) => ({ a: 'a' + i, b: 'b' + i, r: i === k ? 9e7 : 7.6 })),
        pts: Object.fromEntries(
          N.flatMap((_, i) => [
            ['a' + i, [56 + i * 76, 88, '']],
            ['b' + i, [56 + i * 76, 152, '']]
          ])
        ),
        svg: () =>
          `<rect x="16" y="30" width="328" height="176" rx="14" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/>${N.map((n, i) => `<rect x="${34 + i * 76}" y="66" width="44" height="108" rx="8" fill="#e3e9f6"/><path d="M${40 + i * 76} 88h32" stroke="${C[i]}" stroke-width="13"/><path d="M${40 + i * 76} 152h32" stroke="#fff" stroke-width="13"/><path d="M${40 + i * 76} 152h32" stroke="${C[i]}" stroke-width="5"/><text x="${56 + i * 76}" y="54" text-anchor="middle" class="g">${n}</text>`).join('')}`,
        min: 4,
        cle: (p, l, m) =>
          (m.mode === 'ohm' || m.mode === 'bip') && p.r && p.n && p.r[1] === p.n[1] && p.r !== p.n && p.r[1],
        q: 'Quelle paire est coupée ?',
        D: [...N.map((n, i) => ['La paire ' + n, i === k]), ['Aucune', k === 4]],
        ordre: 1,
        x:
          k < 4
            ? 'Sans cette paire, le gigabit est impossible : le lien se rabat sur 100 Mbit/s, ou tombe. On reprend la connexion aux deux bouts avant d’accuser le câble dans le mur.'
            : 'Les quatre paires passent. Le bip ne dit rien de la qualité : reste à contrôler l’ordre des fils et la longueur détorsadée.'
      };
    }
  },
  {
    n: 'Le picotement du lave-linge',
    dit: 'Le client sent un picotement. La machine est branchée. Mesure entre la carcasse et la vraie terre.',
    ind: 'En alternatif. Une pointe sur la carcasse, l’autre sur la terre du tableau. Garde les doigts derrière la garde des pointes.',
    i() {
      const b = ri(0, 1);
      return {
        E: () => [
          mmSrc('L', 'T', 231),
          { a: 'L', b: 'C', r: b ? 180000 : 9e7 },
          { a: 'C', b: 'T', r: b ? 220000 : 0.3 }
        ],
        pts: { C: [104, 132, 'carcasse'], T: [292, 132, 'terre'] },
        svg: () =>
          `<rect x="40" y="28" width="128" height="180" rx="12" fill="#f3f6fc" stroke="#8d97a8" stroke-width="3"/><circle cx="104" cy="160" r="36" fill="#c9d9f5" stroke="#8d97a8" stroke-width="4"/><rect x="54" y="40" width="100" height="22" rx="5" fill="#dfe5f1"/><rect x="236" y="118" width="112" height="28" rx="6" fill="#d9a441"/>${[258, 292, 326].map(x => mmVis(x, 132)).join('')}<path d="M168 190H252V146" stroke="#58b947" stroke-width="7" fill="none"/>`,
        pret: (p, l) => p.is('C', 'T') && l.U !== undefined && !l.faux,
        q: 'Que conclus-tu ?',
        D: [
          ['La terre de la machine est coupée', b],
          ['La terre est bonne : le picotement vient d’ailleurs', !b],
          ['C’est normal pour un lave-linge', 0]
        ],
        x: b
          ? 'Environ 120 V sur la carcasse : le filtre antiparasite laisse passer un tout petit courant, et la terre n’est plus là pour l’évacuer. Aujourd’hui un picotement, demain un vrai défaut. On débranche et on répare la terre.'
          : 'Presque 0 V : la carcasse est bien reliée. Cherche du côté de l’évier, de la robinetterie ou d’un autre appareil.'
      };
    }
  },
  {
    n: 'Le condensateur oublié',
    dit: 'Le moteur est coupé et cadenassé. Son condensateur de démarrage est devant toi. Mesure avant de toucher.',
    ind: 'Une charge qui reste, c’est du continu : V⎓.',
    i() {
      const b = ri(0, 1),
        U = b ? ri(160, 290) : rd(Math.random() * 1.5 + 0.3, 1);
      return {
        dc: 1,
        E: () => [{ a: 'P', b: 'M', v: U, r: 3 }],
        pts: { P: [140, 66, ''], M: [220, 66, ''] },
        svg: () =>
          `<rect x="104" y="76" width="152" height="136" rx="16" fill="#d9dfe8" stroke="#8d97a8" stroke-width="3"/><rect x="132" y="58" width="16" height="22" rx="3" fill="#c98f12"/><rect x="212" y="58" width="16" height="22" rx="3" fill="#c98f12"/><text x="180" y="138" text-anchor="middle" class="g">20 µF</text><text x="180" y="162" text-anchor="middle" class="g">450 V</text>`,
        pret: (p, l) => p.is('P', 'M') && l.U !== undefined && !l.faux && Math.abs(l.U) > 0.1,
        q: 'Et maintenant ?',
        D: [
          ['Je le décharge à travers une résistance, puis je remesure', b],
          ['Je peux le débrancher', !b],
          ['Je touche les deux bornes avec un tournevis', 0]
        ],
        x: b
          ? `${U} V encore là, cadenas posé. Un tournevis ferait un éclair et abîmerait le condensateur. Une résistance de quelques kilo-ohms, tenue avec des pinces isolées, le vide en douceur.`
          : `${fr(U)} V : il est vide. Tu l’as prouvé avant de toucher, c’est tout le métier.`
      };
    }
  },
  {
    n: 'La liaison équipotentielle est-elle partout ?',
    dit: 'Salle de bains terminée. Vérifie que chaque métal est bien relié à la liaison équipotentielle.',
    ind: 'En ohms. Une pointe sur la borne de liaison, l’autre sur chaque métal. On attend moins de 2 Ω.',
    i() {
      const k = ri(0, 3),
        N = ['Tuyau d’eau', 'Radiateur', 'Bac en acier'];
      return {
        E: () => N.map((_, i) => ({ a: 'O', b: 'm' + i, r: i === k ? 38000 : 0.4 })),
        pts: {
          O: [180, 196, 'liaison'],
          m0: [64, 92, ''],
          m1: [180, 92, ''],
          m2: [296, 92, '']
        },
        svg: () =>
          `${N.map((n, i) => `<path d="M${64 + i * 116} 120V166Q${64 + i * 116} 196 ${i === 1 ? 180 : i ? 214 : 146} 196" fill="none" stroke="#58b947" stroke-width="6"/>${mmCarte(12 + i * 116, 36, 104, 84, n)}`).join('')}<rect x="146" y="182" width="68" height="28" rx="6" fill="#d9a441"/>`,
        min: 3,
        cle: (p, l, m) =>
          (m.mode === 'ohm' || m.mode === 'bip') && (p.r === 'O' ? p.n : p.n === 'O' ? p.r : ''),
        q: 'Ta conclusion ?',
        D: [...N.map((n, i) => [`${n} : pas relié`, i === k]), ['Tout est relié', k === 3]],
        ordre: 1,
        x:
          k < 3
            ? `38 kΩ : ${N[k].toLowerCase()} n’est relié que par l’humidité du mur. En cas de défaut, il ne serait pas au même potentiel que le reste. On reprend le collier, sur le métal nu.`
            : 'Moins d’un ohm partout : tous les métaux sont au même potentiel. À noter sur le procès-verbal.'
      };
    }
  }
);

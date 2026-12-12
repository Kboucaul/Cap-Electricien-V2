/**
 * Montages de l'atelier de câblage
 *
 * Les 31 circuits (habitat, industrie, moteurs, énergies) et leurs solutions.
 */

// dev : appareils dans l'ordre d'affichage (br = nouvelle rangée) · nets : une solution · test : essais automatiques
const Q16 = (lab = 'Disjoncteur 16 A + terre') => ({ id: 'Q', ty: 'src', lab, p: { In: 16 } });
const Q20 = (lab = 'Disjoncteur 20 A + terre') => ({ id: 'Q', ty: 'src', lab, p: { In: 20 } });
const PEn = (...ids) => [...ids.map(i => i + '.PE'), 'Q.PE', 'PE'];
const CIRCUITS = {
  // ---------------- HABITAT ----------------
  sa: {
    t: 'Simple allumage',
    cat: 'Habitat',
    lvl: 1,
    but: 'Un point lumineux commandé par un interrupteur simple.',
    dev: [
      Q16(),
      { id: 'S', ty: 'sw', lab: 'Interrupteur S1', br: 1 },
      { id: 'E', ty: 'lamp', lab: 'Point lumineux E1' }
    ],
    nets: [['Q.L', 'S.L', 'L'], ['S.1', 'E.L', 'R'], ['E.N', 'Q.N', 'N'], PEn('E')],
    test(s) {
      s.set('S', 0);
      s.expect('E', 0, 'Interrupteur ouvert : la lampe doit être éteinte.');
      s.set('S', 1);
      s.expect('E', 1, "Interrupteur fermé : la lampe doit s'allumer.");
    }
  },
  prise: {
    t: 'Prise de courant 2P+T',
    cat: 'Habitat',
    lvl: 1,
    but: 'Raccorde une prise 2P+T sur son disjoncteur 20 A, avec la terre. Sous tension, branche des appareils dessus.',
    dev: [Q20(), { id: 'P', ty: 'prise', lab: 'Prise 2P+T 16 A', br: 1 }],
    nets: [['Q.L', 'P.L', 'L'], ['Q.N', 'P.N', 'N'], PEn('P')],
    test(s) {
      s.expect('P', 1, 'La prise doit être alimentée (phase et neutre).');
      s.raw.plug('P', 'fuite');
      if (!s.raw.S.idTrip.ID1)
        s.fail(
          "Un appareil avec un défaut d'isolement doit faire déclencher le différentiel : la terre de la prise est-elle bien raccordée ?"
        );
    }
  },
  pc: {
    t: 'Prise commandée',
    cat: 'Habitat',
    lvl: 1,
    but: "Une prise alimentée seulement quand l'interrupteur est fermé (pour une lampe d'appoint).",
    dev: [
      Q16(),
      { id: 'S', ty: 'sw', lab: 'Interrupteur S1', br: 1 },
      { id: 'P', ty: 'prise', lab: 'Prise commandée' }
    ],
    nets: [['Q.L', 'S.L', 'L'], ['S.1', 'P.L', 'R'], ['P.N', 'Q.N', 'N'], PEn('P')],
    test(s) {
      s.set('S', 0);
      s.expect('P', 0, 'Interrupteur ouvert : la prise ne doit pas être alimentée.');
      s.set('S', 1);
      s.expect('P', 1, 'Interrupteur fermé : la prise doit être alimentée.');
    }
  },
  da: {
    t: 'Double allumage',
    cat: 'Habitat',
    lvl: 1,
    but: 'Deux lampes commandées séparément par un interrupteur double (touche gauche, touche droite).',
    dev: [
      Q16(),
      { id: 'S', ty: 'sw2', lab: 'Interrupteur double S1', br: 1 },
      { id: 'E1', ty: 'lamp', lab: 'Lampe E1', br: 1 },
      { id: 'E2', ty: 'lamp', lab: 'Lampe E2' }
    ],
    nets: [
      ['Q.L', 'S.L', 'L'],
      ['S.1', 'E1.L', 'R'],
      ['S.2', 'E2.L', 'R'],
      ['E1.N', 'E2.N', 'Q.N', 'N'],
      PEn('E1', 'E2')
    ],
    test(s) {
      const r = [];
      for (const a of [0, 1])
        for (const b of [0, 1]) {
          s.set('S', [a, b]);
          r.push([a, b, s.lit('E1'), s.lit('E2')]);
        }
      const ok1 = r.every(x => x[2] === !!x[0] && x[3] === !!x[1]),
        ok2 = r.every(x => x[2] === !!x[1] && x[3] === !!x[0]);
      if (!ok1 && !ok2)
        s.fail("Chaque touche de l'interrupteur doit commander une seule lampe, indépendamment de l'autre.");
      s.set('S', [0, 0]);
      s.expect('E1', 0, '');
      s.expect('E2', 0, '');
    }
  },
  vv: {
    t: 'Va-et-vient',
    cat: 'Habitat',
    lvl: 1,
    but: 'Une lampe commandée depuis deux endroits (couloir, chambre…).',
    dev: [
      Q16(),
      { id: 'S1', ty: 'vv', lab: 'Va-et-vient S1', br: 1 },
      { id: 'S2', ty: 'vv', lab: 'Va-et-vient S2' },
      { id: 'E', ty: 'lamp', lab: 'Lampe E1', br: 1 }
    ],
    nets: [
      ['Q.L', 'S1.C', 'L'],
      ['S1.1', 'S2.1', 'R'],
      ['S1.2', 'S2.2', 'R'],
      ['S2.C', 'E.L', 'R'],
      ['E.N', 'Q.N', 'N'],
      PEn('E')
    ],
    test(s) {
      const l = {};
      for (const a of [0, 1])
        for (const b of [0, 1]) {
          s.set('S1', a);
          s.set('S2', b);
          l[a + '' + b] = s.lit('E');
          if (!l[a + '' + b] && s.live('E'))
            s.fail(
              "Lampe éteinte mais encore reliée à la phase : c'est la phase qui doit arriver sur le commun du premier va-et-vient."
            );
        }
      if (!(l['00'] === l['11'] && l['01'] === l['10'] && l['00'] !== l['01']))
        s.fail(
          "Chaque va-et-vient doit pouvoir allumer ET éteindre la lampe, quelle que soit la position de l'autre."
        );
    }
  },
  perm: {
    t: 'Va-et-vient + permutateur',
    cat: 'Habitat',
    lvl: 2,
    but: 'Une lampe commandée depuis trois endroits : deux va-et-vient aux extrémités, un permutateur au milieu.',
    dev: [
      Q16(),
      { id: 'S1', ty: 'vv', lab: 'Va-et-vient S1', br: 1 },
      { id: 'S2', ty: 'vv', lab: 'Va-et-vient S2' },
      { id: 'S3', ty: 'perm', lab: 'Permutateur S3', br: 1 },
      { id: 'E', ty: 'lamp', lab: 'Lampe E1', br: 1 }
    ],
    nets: [
      ['Q.L', 'S1.C', 'L'],
      ['S1.1', 'S3.1', 'R'],
      ['S1.2', 'S3.2', 'R'],
      ['S3.3', 'S2.1', 'R'],
      ['S3.4', 'S2.2', 'R'],
      ['S2.C', 'E.L', 'R'],
      ['E.N', 'Q.N', 'N'],
      PEn('E')
    ],
    test(s) {
      let bad = false;
      for (let m = 0; m < 8; m++) {
        const st = [m & 1, (m >> 1) & 1, (m >> 2) & 1];
        s.set('S1', st[0]);
        s.set('S2', st[1]);
        s.set('S3', st[2]);
        const l0 = s.lit('E');
        for (const [i, id] of [
          [0, 'S1'],
          [1, 'S2'],
          [2, 'S3']
        ]) {
          s.set(id, 1 - st[i]);
          if (s.lit('E') === l0) bad = true;
          s.set(id, st[i]);
        }
      }
      if (bad)
        s.fail(
          "Chacun des 3 points de commande doit inverser l'état de la lampe, dans toutes les positions."
        );
    }
  },
  sav: {
    t: 'Interrupteur avec voyant de localisation',
    cat: 'Habitat',
    lvl: 2,
    but: "Le voyant, placé en parallèle sur l'interrupteur, s'allume quand la lampe est éteinte pour trouver l'interrupteur dans le noir.",
    dev: [
      Q16(),
      { id: 'S', ty: 'sw', lab: 'Interrupteur S1', br: 1 },
      { id: 'H', ty: 'voy', lab: 'Voyant de localisation' },
      { id: 'E', ty: 'lamp', lab: 'Lampe E1', br: 1 }
    ],
    nets: [['Q.L', 'S.L', 'H.X1', 'L'], ['S.1', 'H.X2', 'E.L', 'R'], ['E.N', 'Q.N', 'N'], PEn('E')],
    test(s) {
      s.set('S', 0);
      s.expect(
        'H',
        1,
        "Lampe éteinte : le voyant doit être allumé (il est en parallèle sur l'interrupteur et le courant passe par la lampe)."
      );
      s.expect('E', 0, 'Interrupteur ouvert : la lampe doit rester éteinte.');
      s.set('S', 1);
      s.expect('E', 1, "Interrupteur fermé : la lampe doit s'allumer.");
      s.expect(
        'H',
        0,
        "Interrupteur fermé : le voyant doit s'éteindre (il est court-circuité par le contact)."
      );
    }
  },
  sa2: {
    t: 'Deux lampes sur un interrupteur',
    cat: 'Habitat',
    lvl: 2,
    but: 'Un interrupteur commande deux points lumineux en parallèle. Passe par la boîte de dérivation (bornes automatiques) pour le retour.',
    dev: [
      Q16(),
      { id: 'S', ty: 'sw', lab: 'Interrupteur S1', br: 1 },
      { id: 'W', ty: 'wago', lab: 'Borne de dérivation (retour)' },
      { id: 'E1', ty: 'lamp', lab: 'Lampe E1', br: 1 },
      { id: 'E2', ty: 'lamp', lab: 'Lampe E2' }
    ],
    nets: [
      ['Q.L', 'S.L', 'L'],
      ['S.1', 'W.a', 'R'],
      ['W.b', 'E1.L', 'R'],
      ['W.c', 'E2.L', 'R'],
      ['E1.N', 'E2.N', 'Q.N', 'N'],
      PEn('E1', 'E2')
    ],
    test(s) {
      s.set('S', 0);
      s.expect('E1', 0, 'Interrupteur ouvert : E1 éteinte.');
      s.expect('E2', 0, 'Interrupteur ouvert : E2 éteinte.');
      s.set('S', 1);
      s.expect('E1', 1, "Interrupteur fermé : E1 doit s'allumer pleinement.");
      s.expect('E2', 1, "Interrupteur fermé : E2 doit s'allumer pleinement.");
    }
  },
  tl: {
    t: 'Télérupteur, 2 poussoirs',
    cat: 'Habitat',
    lvl: 2,
    but: "Deux boutons poussoirs commandent une lampe via un télérupteur : chaque impulsion change l'état.",
    dev: [
      Q16(),
      { id: 'B1', ty: 'bp', lab: 'Poussoir S1', br: 1 },
      { id: 'B2', ty: 'bp', lab: 'Poussoir S2' },
      { id: 'K', ty: 'tl', lab: 'Télérupteur KA1', br: 1 },
      { id: 'E', ty: 'lamp', lab: 'Lampe E1', br: 1 }
    ],
    nets: [
      ['Q.L', 'B1.1', 'B2.1', 'K.1', 'L'],
      ['B1.2', 'B2.2', 'K.A1', 'R'],
      ['K.A2', 'E.N', 'Q.N', 'N'],
      ['K.2', 'E.L', 'R'],
      PEn('E')
    ],
    test(s) {
      if (s.coil('K'))
        return s.fail(
          "La bobine du télérupteur est alimentée en permanence : les poussoirs doivent l'alimenter seulement pendant l'appui."
        );
      s.expect('E', 0, 'Au départ la lampe doit être éteinte.');
      s.pulse('B1');
      s.expect('E', 1, 'Une impulsion sur S1 doit allumer la lampe.');
      s.pulse('B2');
      s.expect('E', 0, 'Une impulsion sur S2 doit éteindre la lampe.');
      s.pulse('B2');
      s.expect('E', 1, 'Une nouvelle impulsion sur S2 doit rallumer la lampe.');
      s.pulse('B1');
      s.expect('E', 0, "Une impulsion sur S1 doit l'éteindre.");
    }
  },
  tl3: {
    t: 'Télérupteur, 3 poussoirs, 2 lampes',
    cat: 'Habitat',
    lvl: 2,
    but: 'Un long couloir : trois poussoirs, deux points lumineux en parallèle sur le contact du télérupteur.',
    dev: [
      Q16(),
      { id: 'B1', ty: 'bp', lab: 'Poussoir S1', br: 1 },
      { id: 'B2', ty: 'bp', lab: 'Poussoir S2' },
      { id: 'B3', ty: 'bp', lab: 'Poussoir S3', br: 1 },
      { id: 'K', ty: 'tl', lab: 'Télérupteur KA1' },
      { id: 'E1', ty: 'lamp', lab: 'Lampe E1', br: 1 },
      { id: 'E2', ty: 'lamp', lab: 'Lampe E2' }
    ],
    nets: [
      ['Q.L', 'B1.1', 'B2.1', 'B3.1', 'K.1', 'L'],
      ['B1.2', 'B2.2', 'B3.2', 'K.A1', 'R'],
      ['K.A2', 'E1.N', 'E2.N', 'Q.N', 'N'],
      ['K.2', 'E1.L', 'E2.L', 'R'],
      PEn('E1', 'E2')
    ],
    test(s) {
      if (s.coil('K')) return s.fail('La bobine est alimentée en permanence.');
      for (const [b, v] of [
        ['B1', 1],
        ['B2', 0],
        ['B3', 1],
        ['B1', 0],
        ['B3', 1],
        ['B2', 0]
      ]) {
        s.pulse(b);
        s.expect(
          'E1',
          v,
          `Une impulsion sur ${b.replace('B', 'S')} doit ${v ? 'allumer' : 'éteindre'} les lampes.`
        );
        s.expect('E2', v, `E2 doit suivre E1 (${v ? 'allumée' : 'éteinte'}).`);
      }
    }
  },
  minu: {
    t: "Minuterie d'escalier",
    cat: 'Habitat',
    lvl: 2,
    but: "Trois poussoirs lancent la minuterie (20 s) qui allume l'escalier. Montage 4 fils : L, N, entrée poussoirs (BP), sortie lampe (S).",
    dev: [
      Q16(),
      { id: 'B1', ty: 'bp', lab: 'Poussoir rez-de-chaussée', br: 1 },
      { id: 'B2', ty: 'bp', lab: 'Poussoir 1er étage' },
      { id: 'B3', ty: 'bp', lab: 'Poussoir 2e étage', br: 1 },
      { id: 'M', ty: 'minu', lab: 'Minuterie KA1', p: { T: 20 } },
      { id: 'E', ty: 'lamp', lab: 'Éclairage escalier', br: 1 }
    ],
    nets: [
      ['Q.L', 'B1.1', 'B2.1', 'B3.1', 'M.L', 'L'],
      ['B1.2', 'B2.2', 'B3.2', 'M.BP', 'R'],
      ['M.N', 'E.N', 'Q.N', 'N'],
      ['M.S', 'E.L', 'R'],
      PEn('E')
    ],
    test(s) {
      s.expect('E', 0, "Au repos, l'escalier doit être éteint.");
      s.pulse('B2');
      s.expect('E', 1, "Un appui sur un poussoir doit allumer l'escalier.");
      s.tick(10);
      s.expect('E', 1, 'La lumière doit rester allumée pendant la temporisation.');
      s.tick(15);
      s.expect(
        'E',
        0,
        "Après la temporisation (20 s), la lumière doit s'éteindre : l'entrée BP ne doit recevoir la phase que pendant l'appui."
      );
      s.pulse('B3');
      s.expect('E', 1, 'Chaque poussoir doit relancer la minuterie.');
      s.tick(25);
      s.pulse('B1');
      s.expect('E', 1, 'Le poussoir du rez-de-chaussée doit aussi fonctionner.');
    }
  },
  det: {
    t: 'Détecteur de mouvement + forçage',
    cat: 'Habitat',
    lvl: 2,
    but: "Un détecteur allume l'entrée quand quelqu'un passe. Un interrupteur en parallèle sur sa sortie permet de forcer l'allumage.",
    dev: [
      Q16(),
      { id: 'D', ty: 'det', lab: 'Détecteur de mouvement', p: { T: 20 }, br: 1 },
      { id: 'S', ty: 'sw', lab: 'Interrupteur de forçage' },
      { id: 'E', ty: 'lamp', lab: "Éclairage d'entrée", br: 1 }
    ],
    nets: [['Q.L', 'D.L', 'S.L', 'L'], ['D.N', 'E.N', 'Q.N', 'N'], ['D.S', 'S.1', 'E.L', 'R'], PEn('E')],
    test(s) {
      s.expect('E', 0, 'Personne : la lumière doit être éteinte.');
      s.presence('D');
      s.expect('E', 1, "Quelqu'un passe : la lumière doit s'allumer.");
      s.tick(25);
      s.expect('E', 0, "Après la temporisation, la lumière doit s'éteindre.");
      s.set('S', 1);
      s.expect('E', 1, 'Interrupteur de forçage fermé : la lumière doit rester allumée.');
      s.set('S', 0);
      s.expect('E', 0, 'Forçage ouvert : retour au mode automatique.');
    }
  },
  repiq: {
    t: 'Trois prises en repiquage',
    cat: 'Habitat',
    lvl: 1,
    but: "Trois prises sur un circuit 20 A, raccordées l'une après l'autre (repiquage). Sous tension, essaie de brancher trois radiateurs…",
    dev: [
      Q20(),
      { id: 'P1', ty: 'prise', lab: 'Prise P1', br: 1 },
      { id: 'P2', ty: 'prise', lab: 'Prise P2' },
      { id: 'P3', ty: 'prise', lab: 'Prise P3', br: 1 }
    ],
    nets: [
      ['Q.L', 'P1.L', 'P2.L', 'P3.L', 'L'],
      ['Q.N', 'P1.N', 'P2.N', 'P3.N', 'N'],
      ['Q.PE', 'P1.PE', 'P2.PE', 'P3.PE', 'PE']
    ],
    test(s) {
      for (const p of ['P1', 'P2', 'P3']) s.expect(p, 1, `La prise ${p} doit être alimentée.`);
      s.plug('P1', 'radiateur');
      s.plug('P2', 'aspi');
      s.tick(5);
      for (const p of ['P1', 'P2', 'P3'])
        s.expect(p, 1, `${p} doit rester alimentée avec un radiateur et un aspirateur branchés.`);
    }
  },
  etoile: {
    t: 'Prises en étoile (boîte de dérivation)',
    cat: 'Habitat',
    lvl: 2,
    but: 'Le câble du tableau arrive dans une boîte de dérivation équipée de 3 bornes (phase, neutre, terre). Chaque prise repart de la boîte.',
    dev: [
      Q20(),
      { id: 'WL', ty: 'wago', lab: 'Borne phase', br: 1 },
      { id: 'WN', ty: 'wago', lab: 'Borne neutre' },
      { id: 'WT', ty: 'wago', lab: 'Borne terre', br: 1 },
      { id: 'P1', ty: 'prise', lab: 'Prise P1' },
      { id: 'P2', ty: 'prise', lab: 'Prise P2', br: 1 },
      { id: 'P3', ty: 'prise', lab: 'Prise P3' }
    ],
    nets: [
      ['Q.L', 'WL.a', 'L'],
      ['WL.b', 'P1.L', 'L'],
      ['WL.c', 'P2.L', 'L'],
      ['WL.d', 'P3.L', 'L'],
      ['Q.N', 'WN.a', 'N'],
      ['WN.b', 'P1.N', 'N'],
      ['WN.c', 'P2.N', 'N'],
      ['WN.d', 'P3.N', 'N'],
      ['Q.PE', 'WT.a', 'PE'],
      ['WT.b', 'P1.PE', 'PE'],
      ['WT.c', 'P2.PE', 'PE'],
      ['WT.d', 'P3.PE', 'PE']
    ],
    test(s) {
      for (const p of ['P1', 'P2', 'P3']) s.expect(p, 1, `La prise ${p} doit être alimentée.`);
    }
  },
  deuxcirc: {
    t: 'Deux circuits, deux différentiels',
    cat: 'Habitat',
    lvl: 3,
    but: "L'éclairage est sur Q1 (16 A, ID1) et la prise sur Q2 (20 A, ID2). Chaque neutre doit revenir sur SON disjoncteur, sinon les différentiels sautent.",
    dev: [
      { id: 'Q1', ty: 'src', lab: 'Q1 éclairage 16 A (ID1)', p: { In: 16, idg: 'ID1' } },
      { id: 'Q2', ty: 'src', lab: 'Q2 prises 20 A (ID2)', p: { In: 20, idg: 'ID2' }, br: 1 },
      { id: 'S', ty: 'sw', lab: 'Interrupteur S1', br: 1 },
      { id: 'E', ty: 'lamp', lab: 'Lampe E1' },
      { id: 'P', ty: 'prise', lab: 'Prise P1', br: 1 }
    ],
    nets: [
      ['Q1.L', 'S.L', 'L'],
      ['S.1', 'E.L', 'R'],
      ['E.N', 'Q1.N', 'N'],
      ['Q2.L', 'P.L', 'L'],
      ['P.N', 'Q2.N', 'N'],
      ['E.PE', 'Q1.PE', 'PE'],
      ['P.PE', 'Q2.PE', 'PE']
    ],
    test(s) {
      s.set('S', 1);
      s.expect('E', 1, "La lampe doit s'allumer.");
      s.plug('P', 'bouilloire');
      s.expect('P', 1, 'La prise doit alimenter la bouilloire.');
      s.set('S', 0);
      s.expect('E', 0, "La lampe doit s'éteindre.");
    }
  },
  volet: {
    t: 'Volet roulant',
    cat: 'Habitat',
    lvl: 1,
    but: "Un inverseur Montée / Arrêt / Descente commande le moteur tubulaire d'un volet.",
    dev: [
      Q16(),
      { id: 'S', ty: 'inv', lab: 'Inverseur de volet', br: 1 },
      { id: 'M', ty: 'mvol', lab: 'Moteur de volet' }
    ],
    nets: [['Q.L', 'S.L', 'L'], ['S.▲', 'M.▲', 'R'], ['S.▼', 'M.▼', 'R'], ['M.N', 'Q.N', 'N'], PEn('M')],
    test(s) {
      s.set('S', 0);
      if (s.motor('M') !== 0) return s.fail('Position Arrêt : le moteur ne doit pas tourner.');
      s.set('S', 1);
      if (s.motor('M') !== 1) return s.fail('Position ▲ : le volet doit monter.');
      s.set('S', 2);
      if (s.motor('M') !== -1) return s.fail('Position ▼ : le volet doit descendre.');
    }
  },
  vmc: {
    t: 'VMC deux vitesses',
    cat: 'Habitat',
    lvl: 1,
    but: 'Un commutateur 0 / petite vitesse / grande vitesse commande le moteur de la VMC.',
    dev: [
      Q16('Disjoncteur 2 A VMC + terre'),
      { id: 'C', ty: 'com3', lab: 'Commutateur VMC', br: 1 },
      { id: 'V', ty: 'vmc', lab: 'Moteur VMC' }
    ],
    nets: [['Q.L', 'C.L', 'L'], ['C.1', 'V.V1', 'R'], ['C.2', 'V.V2', 'R'], ['V.N', 'Q.N', 'N'], PEn('V')],
    test(s) {
      s.set('C', 0);
      if (s.motor('V') !== 0) return s.fail('Position 0 : la VMC doit être arrêtée.');
      s.set('C', 1);
      if (s.motor('V') !== 1) return s.fail('Position 1 : petite vitesse (V1).');
      s.set('C', 2);
      if (s.motor('V') !== 2) return s.fail('Position 2 : grande vitesse (V2) seule.');
    }
  },
  ce: {
    t: 'Chauffe-eau en heures creuses',
    cat: 'Habitat',
    lvl: 3,
    but: 'Le contact « heures creuses » du Linky (C1-C2) pilote la bobine du contacteur jour/nuit (protégée par un 2 A). Le contact 1-2 du contacteur alimente le chauffe-eau (20 A).',
    dev: [
      { id: 'Q', ty: 'src', lab: 'Disjoncteur 20 A chauffe-eau', p: { In: 20 } },
      { id: 'Q2', ty: 'src', lab: 'Disjoncteur 2 A commande', p: { In: 2 }, br: 1 },
      { id: 'T', ty: 'linky', lab: 'Linky : contact HC', br: 1 },
      { id: 'K', ty: 'cjn', lab: 'Contacteur jour/nuit' },
      { id: 'CE', ty: 'ce', lab: 'Chauffe-eau 3 000 W', br: 1 }
    ],
    nets: [
      ['Q2.L', 'T.C1', 'L'],
      ['T.C2', 'K.A1', 'R'],
      ['K.A2', 'Q2.N', 'N'],
      ['Q.L', 'K.1', 'L'],
      ['K.2', 'CE.L', 'R'],
      ['CE.N', 'Q.N', 'N'],
      ['CE.PE', 'Q.PE', 'PE']
    ],
    test(s) {
      s.set('K', 1);
      s.set('T', 0);
      s.expect('CE', 0, 'Heures pleines, contacteur sur Auto : le chauffe-eau ne doit pas chauffer.');
      s.set('T', 1);
      s.expect(
        'CE',
        1,
        'Heures creuses : le Linky ferme C1-C2, la bobine colle et le chauffe-eau doit chauffer.'
      );
      s.set('T', 0);
      s.set('K', 2);
      s.expect(
        'CE',
        1,
        'Contacteur sur I (marche forcée) : le chauffe-eau doit chauffer même en heures pleines.'
      );
      s.set('K', 0);
      s.expect('CE', 0, 'Contacteur sur 0 : le chauffe-eau doit être arrêté.');
    }
  },
  // ---------------- INDUSTRIE (commande) ----------------
  auto: {
    t: 'Marche-arrêt avec auto-maintien',
    cat: 'Industrie',
    lvl: 2,
    but: "Commande d'un contacteur : S1 arrêt (NF), S2 marche (NO), contact 13-14 d'auto-maintien, relais thermique 95-96. Le voyant H1 (via le contact 1-2) montre que le moteur tourne.",
    dev: [
      { id: 'Q', ty: 'src', lab: 'Protection commande 2 A', p: { In: 2 } },
      { id: 'F', ty: 'rt', lab: 'Thermique F1', br: 1 },
      { id: 'S1', ty: 'bpnc', lab: 'Arrêt S1' },
      { id: 'S2', ty: 'bp', lab: 'Marche S2', br: 1 },
      { id: 'K', ty: 'km', lab: 'Contacteur KM1' },
      { id: 'H', ty: 'voy', lab: 'Voyant H1', br: 1 }
    ],
    nets: [
      ['Q.L', 'F.95', 'K.1', 'L'],
      ['F.96', 'S1.1', 'C'],
      ['S1.2', 'S2.1', 'K.13', 'C'],
      ['S2.2', 'K.14', 'K.A1', 'C'],
      ['K.A2', 'H.X2', 'Q.N', 'N'],
      ['K.2', 'H.X1', 'C']
    ],
    test(s) {
      if (s.coil('K')) return s.fail('La bobine KM1 est alimentée sans appui sur Marche.');
      s.press('S2');
      if (!s.coil('K')) return s.fail('Un appui sur Marche (S2) doit alimenter la bobine KM1.');
      s.expect('H', 1, "Quand KM1 est enclenché, le voyant H1 doit s'allumer (contact 1-2).");
      s.release('S2');
      if (!s.coil('K'))
        return s.fail(
          "En relâchant Marche, KM1 doit rester enclenché : il manque l'auto-maintien (13-14 en parallèle sur S2)."
        );
      s.press('S1');
      if (s.coil('K')) return s.fail('Un appui sur Arrêt (S1) doit couper la bobine.');
      s.release('S1');
      if (s.coil('K')) return s.fail("Après l'arrêt, KM1 doit rester arrêté.");
      s.expect('H', 0, "Après l'arrêt, le voyant doit être éteint.");
      s.press('S2');
      s.release('S2');
      s.rtt('F');
      if (s.coil('K'))
        return s.fail('Si le relais thermique déclenche, son contact 95-96 doit couper la bobine.');
    }
  },
  deuxpostes: {
    t: 'Commande depuis deux postes',
    cat: 'Industrie',
    lvl: 2,
    but: "On peut démarrer et arrêter depuis deux endroits : les deux arrêts (NF) en SÉRIE, les deux marches (NO) en PARALLÈLE avec l'auto-maintien.",
    dev: [
      { id: 'Q', ty: 'src', lab: 'Protection commande 2 A', p: { In: 2 } },
      { id: 'F', ty: 'rt', lab: 'Thermique F1', br: 1 },
      { id: 'S1', ty: 'bpnc', lab: 'Arrêt poste 1' },
      { id: 'S3', ty: 'bpnc', lab: 'Arrêt poste 2', br: 1 },
      { id: 'S2', ty: 'bp', lab: 'Marche poste 1' },
      { id: 'S4', ty: 'bp', lab: 'Marche poste 2', br: 1 },
      { id: 'K', ty: 'km', lab: 'Contacteur KM1' },
      { id: 'H', ty: 'voy', lab: 'Voyant marche H1', br: 1 }
    ],
    nets: [
      ['Q.L', 'F.95', 'K.1', 'L'],
      ['F.96', 'S1.1', 'C'],
      ['S1.2', 'S3.1', 'C'],
      ['S3.2', 'S2.1', 'S4.1', 'K.13', 'C'],
      ['S2.2', 'S4.2', 'K.14', 'K.A1', 'C'],
      ['K.A2', 'H.X2', 'Q.N', 'N'],
      ['K.2', 'H.X1', 'C']
    ],
    test(s) {
      if (s.coil('K')) return s.fail('KM1 ne doit pas être enclenché au repos.');
      for (const [m, a] of [
        ['S2', 'S1'],
        ['S4', 'S3'],
        ['S2', 'S3'],
        ['S4', 'S1']
      ]) {
        s.press(m);
        s.release(m);
        if (!s.coil('K'))
          return s.fail(
            `Un appui sur ${m === 'S2' ? 'Marche poste 1' : 'Marche poste 2'} doit démarrer et s'auto-maintenir.`
          );
        s.expect('H', 1, 'Le voyant marche doit être allumé.');
        s.press(a);
        s.release(a);
        if (s.coil('K'))
          return s.fail(
            `${a === 'S1' ? 'Arrêt poste 1' : 'Arrêt poste 2'} doit arrêter KM1 : les arrêts sont en série.`
          );
      }
    }
  },
  sig: {
    t: 'Signalisation marche et défaut',
    cat: 'Industrie',
    lvl: 3,
    but: 'Voyant vert H1 « marche » (contact 1-2 de KM1) et voyant rouge H2 « défaut thermique » (contact 97-98 du relais thermique). Le bouton test du relais simule une surcharge.',
    dev: [
      { id: 'Q', ty: 'src', lab: 'Protection commande 2 A', p: { In: 2 } },
      { id: 'F', ty: 'rt', lab: 'Thermique F1', br: 1 },
      { id: 'S1', ty: 'bpnc', lab: 'Arrêt S1' },
      { id: 'S2', ty: 'bp', lab: 'Marche S2', br: 1 },
      { id: 'K', ty: 'km', lab: 'Contacteur KM1' },
      { id: 'H1', ty: 'voy', lab: 'H1 vert : marche', p: { col: '#2e9d3a' }, br: 1 },
      { id: 'H2', ty: 'voy', lab: 'H2 rouge : défaut', p: { col: '#d32f2f' } }
    ],
    nets: [
      ['Q.L', 'F.95', 'F.97', 'K.1', 'L'],
      ['F.96', 'S1.1', 'C'],
      ['S1.2', 'S2.1', 'K.13', 'C'],
      ['S2.2', 'K.14', 'K.A1', 'C'],
      ['K.A2', 'H1.X2', 'H2.X2', 'Q.N', 'N'],
      ['K.2', 'H1.X1', 'C'],
      ['F.98', 'H2.X1', 'C']
    ],
    test(s) {
      s.expect('H2', 0, 'Pas de défaut : le voyant rouge doit être éteint.');
      s.press('S2');
      s.release('S2');
      if (!s.coil('K')) return s.fail('Marche doit démarrer KM1 avec auto-maintien.');
      s.expect('H1', 1, "En marche, le voyant vert doit s'allumer.");
      s.rtt('F');
      if (s.coil('K'))
        return s.fail('Le défaut thermique doit arrêter KM1 (95-96 en série dans la commande).');
      s.expect('H1', 0, "Après le défaut, le voyant vert doit s'éteindre.");
      s.expect('H2', 1, "Défaut thermique : le voyant rouge doit s'allumer (contact 97-98).");
      s.rtt('F');
      s.expect('H2', 0, "Après réarmement du relais, le voyant rouge doit s'éteindre.");
    }
  },
  inv: {
    t: 'Inversion du sens : la commande',
    cat: 'Industrie',
    lvl: 3,
    but: 'KM1 (avant, poussoir S2) et KM2 (arrière, poussoir S3), arrêt S1, relais thermique F1, auto-maintiens 13-14 et verrouillage électrique par les contacts NF 21-22 : KM1 et KM2 ne doivent JAMAIS être enclenchés ensemble.',
    dev: [
      { id: 'Q', ty: 'src', lab: 'Protection commande 2 A', p: { In: 2 } },
      { id: 'F', ty: 'rt', lab: 'Thermique F1', br: 1 },
      { id: 'S1', ty: 'bpnc', lab: 'Arrêt S1' },
      { id: 'S2', ty: 'bp', lab: 'Avant S2', br: 1 },
      { id: 'S3', ty: 'bp', lab: 'Arrière S3' },
      { id: 'K1', ty: 'kmi', lab: 'KM1 avant', br: 1 },
      { id: 'K2', ty: 'kmi', lab: 'KM2 arrière', br: 1 }
    ],
    nets: [
      ['Q.L', 'F.95', 'L'],
      ['F.96', 'S1.1', 'C'],
      ['S1.2', 'S2.1', 'K1.13', 'S3.1', 'K2.13', 'C'],
      ['S2.2', 'K1.14', 'K2.21', 'C'],
      ['K2.22', 'K1.A1', 'C'],
      ['S3.2', 'K2.14', 'K1.21', 'C'],
      ['K1.22', 'K2.A1', 'C'],
      ['K1.A2', 'K2.A2', 'Q.N', 'N']
    ],
    test(s) {
      if (s.coil('K1') || s.coil('K2')) return s.fail('Une bobine est alimentée sans aucun appui.');
      s.press('S2');
      if (!s.coil('K1')) return s.fail('Un appui sur Avant (S2) doit enclencher KM1.');
      s.release('S2');
      if (!s.coil('K1'))
        return s.fail("KM1 doit rester enclenché après avoir relâché S2 : il manque l'auto-maintien.");
      s.press('S3');
      if (s.coil('K2'))
        return s.fail(
          "DANGER : KM2 s'enclenche alors que KM1 est déjà enclenché. Il manque le verrouillage (KM1 21-22 en série avec la bobine de KM2) : court-circuit entre phases !"
        );
      s.release('S3');
      s.press('S1');
      if (s.coil('K1')) return s.fail('Un appui sur Arrêt (S1) doit couper KM1.');
      s.release('S1');
      s.press('S3');
      if (!s.coil('K2')) return s.fail('Un appui sur Arrière (S3) doit enclencher KM2.');
      s.release('S3');
      if (!s.coil('K2')) return s.fail('KM2 doit rester enclenché : il manque son auto-maintien.');
      s.press('S2');
      if (s.coil('K1'))
        return s.fail(
          "DANGER : KM1 s'enclenche alors que KM2 est enclenché. Il manque le verrouillage (KM2 21-22 en série avec la bobine de KM1)."
        );
      s.release('S2');
      s.press('S1');
      if (s.coil('K2')) return s.fail('Arrêt (S1) doit aussi couper KM2.');
      s.release('S1');
    }
  },
  // ---------------- MOTEURS TRIPHASÉS (puissance) ----------------
  dd3p: {
    t: 'Démarrage direct : la puissance',
    cat: 'Moteurs',
    lvl: 2,
    but: "Câble le circuit de puissance : arrivée 400 V → sectionneur porte-fusibles Q1 → contacteur KM1 → relais thermique F1 → moteur. Respecte l'ordre des phases et n'oublie pas la terre. KM1 se commande à la main ici.",
    dev: [
      { id: 'A', ty: 'src3', lab: 'Arrivée 3 × 400 V + N + PE', p: { In: 16 } },
      { id: 'Q', ty: 'qf3', lab: 'Q1 sectionneur fusibles aM', p: { In: 6 }, br: 1 },
      { id: 'K', ty: 'km3m', lab: 'KM1 (commande manuelle)', br: 1 },
      { id: 'F', ty: 'rt3', lab: 'F1 relais thermique 3,4 A', p: { Ir: 3.4 }, br: 1 },
      { id: 'M', ty: 'm3', lab: 'Moteur M1 1,5 kW', br: 1 }
    ],
    cols: ['L', 'L2', 'L3', 'N', 'PE'],
    nets: [
      ['A.L1', 'Q.1', 'L'],
      ['A.L2', 'Q.3', 'L2'],
      ['A.L3', 'Q.5', 'L3'],
      ['Q.2', 'K.1', 'L'],
      ['Q.4', 'K.3', 'L2'],
      ['Q.6', 'K.5', 'L3'],
      ['K.2', 'F.1', 'L'],
      ['K.4', 'F.3', 'L2'],
      ['K.6', 'F.5', 'L3'],
      ['F.2', 'M.U', 'L'],
      ['F.4', 'M.V', 'L2'],
      ['F.6', 'M.W', 'L3'],
      ['M.PE', 'A.PE', 'PE']
    ],
    test(s) {
      if (s.motor('M') !== 0) return s.fail('KM1 ouvert : le moteur doit être arrêté.');
      s.set('K', 1);
      const r = s.motor('M');
      if (r === 3) return s.fail("Le moteur ronfle : une phase n'arrive pas.");
      if (r === -1)
        return s.fail("Le moteur tourne à l'envers : deux phases sont croisées (respecte L1→U, L2→V, L3→W).");
      if (r !== 1) return s.fail('KM1 fermé : le moteur doit tourner.');
      s.tick(5);
      if (s.motor('M') !== 1) return s.fail('Le moteur doit continuer à tourner sans déclenchement.');
      s.set('Q', 0);
      if (s.motor('M') !== 0) return s.fail("Sectionneur ouvert : le moteur doit s'arrêter.");
    }
  },
  dd3c: {
    t: 'Démarrage direct complet',
    cat: 'Moteurs',
    lvl: 3,
    but: "Puissance ET commande : la commande part de la phase L1 après le sectionneur (Q1.2), passe par 95-96, l'arrêt S1, la marche S2 (avec l'auto-maintien 13-14) et revient au neutre par A2.",
    dev: [
      { id: 'A', ty: 'src3', lab: 'Arrivée 3 × 400 V + N + PE', p: { In: 16 } },
      { id: 'Q', ty: 'qf3', lab: 'Q1 sectionneur fusibles aM', p: { In: 6 }, br: 1 },
      { id: 'S1', ty: 'bpnc', lab: 'Arrêt S1', br: 1 },
      { id: 'S2', ty: 'bp', lab: 'Marche S2' },
      { id: 'K', ty: 'km3', lab: 'Contacteur KM1', br: 1 },
      { id: 'F', ty: 'rt3', lab: 'F1 relais thermique 3,4 A', p: { Ir: 3.4 }, br: 1 },
      { id: 'M', ty: 'm3', lab: 'Moteur M1 1,5 kW', br: 1 }
    ],
    cols: ['L', 'L2', 'L3', 'C', 'N', 'PE'],
    nets: [
      ['A.L1', 'Q.1', 'L'],
      ['A.L2', 'Q.3', 'L2'],
      ['A.L3', 'Q.5', 'L3'],
      ['Q.2', 'K.1', 'L'],
      ['Q.4', 'K.3', 'L2'],
      ['Q.6', 'K.5', 'L3'],
      ['K.2', 'F.1', 'L'],
      ['K.4', 'F.3', 'L2'],
      ['K.6', 'F.5', 'L3'],
      ['F.2', 'M.U', 'L'],
      ['F.4', 'M.V', 'L2'],
      ['F.6', 'M.W', 'L3'],
      ['M.PE', 'A.PE', 'PE'],
      ['Q.2', 'F.95', 'C'],
      ['F.96', 'S1.1', 'C'],
      ['S1.2', 'S2.1', 'K.13', 'C'],
      ['S2.2', 'K.14', 'K.A1', 'C'],
      ['K.A2', 'A.N', 'N']
    ],
    test(s) {
      if (s.coil('K') || s.motor('M') !== 0)
        return s.fail('Au repos, KM1 doit être ouvert et le moteur arrêté.');
      s.press('S2');
      if (!s.coil('K')) return s.fail('Marche (S2) doit enclencher KM1.');
      s.release('S2');
      if (!s.coil('K')) return s.fail("KM1 doit s'auto-maintenir (13-14 en parallèle sur S2).");
      const r = s.motor('M');
      if (r === 3) return s.fail("Le moteur ronfle : une phase n'arrive pas.");
      if (r === -1) return s.fail("Le moteur tourne à l'envers : deux phases sont croisées.");
      if (r !== 1) return s.fail('KM1 enclenché : le moteur doit tourner.');
      s.press('S1');
      s.release('S1');
      if (s.coil('K') || s.motor('M') !== 0) return s.fail('Arrêt (S1) doit arrêter le moteur.');
      s.press('S2');
      s.release('S2');
      s.rtt('F');
      if (s.coil('K')) return s.fail('Le déclenchement du thermique (95-96) doit couper KM1.');
      s.rtt('F');
      s.set('Q', 0);
      s.press('S2');
      s.release('S2');
      if (s.coil('K'))
        return s.fail(
          'Sectionneur ouvert : la commande doit aussi être coupée (prends la phase de commande APRÈS le sectionneur).'
        );
    }
  },
  inv3: {
    t: 'Inversion du sens : la puissance',
    cat: 'Moteurs',
    lvl: 3,
    but: 'Deux contacteurs : KM1 donne L1-L2-L3 au moteur, KM2 croise deux phases (L1 et L3) pour inverser le sens. Ne ferme jamais les deux ensemble : court-circuit entre phases !',
    dev: [
      { id: 'A', ty: 'src3', lab: 'Arrivée 3 × 400 V + N + PE', p: { In: 16 } },
      { id: 'Q', ty: 'qf3', lab: 'Q1 sectionneur fusibles aM', p: { In: 6 }, br: 1 },
      { id: 'K1', ty: 'km3m', lab: 'KM1 avant', br: 1 },
      { id: 'K2', ty: 'km3m', lab: 'KM2 arrière' },
      { id: 'F', ty: 'rt3', lab: 'F1 relais thermique 3,4 A', p: { Ir: 3.4 }, br: 1 },
      { id: 'M', ty: 'm3', lab: 'Moteur M1 1,5 kW', br: 1 }
    ],
    cols: ['L', 'L2', 'L3', 'N', 'PE'],
    nets: [
      ['A.L1', 'Q.1', 'L'],
      ['A.L2', 'Q.3', 'L2'],
      ['A.L3', 'Q.5', 'L3'],
      ['Q.2', 'K1.1', 'K2.1', 'L'],
      ['Q.4', 'K1.3', 'K2.3', 'L2'],
      ['Q.6', 'K1.5', 'K2.5', 'L3'],
      ['K1.2', 'K2.6', 'F.1', 'L'],
      ['K1.4', 'K2.4', 'F.3', 'L2'],
      ['K1.6', 'K2.2', 'F.5', 'L3'],
      ['F.2', 'M.U', 'L'],
      ['F.4', 'M.V', 'L2'],
      ['F.6', 'M.W', 'L3'],
      ['M.PE', 'A.PE', 'PE']
    ],
    test(s) {
      if (s.motor('M') !== 0) return s.fail('Les deux contacteurs ouverts : moteur arrêté.');
      s.set('K1', 1);
      if (s.motor('M') !== 1)
        return s.fail('KM1 seul : le moteur doit tourner en marche avant (L1→U, L2→V, L3→W).');
      s.set('K1', 0);
      s.set('K2', 1);
      const r = s.motor('M');
      if (r === 3) return s.fail('Avec KM2, une phase manque : le moteur ronfle.');
      if (r !== -1)
        return s.fail("KM2 seul : le moteur doit tourner dans l'autre sens. KM2 doit croiser deux phases.");
      s.set('K2', 0);
    }
  },
  etoile3: {
    t: 'Couplage étoile',
    cat: 'Moteurs',
    lvl: 2,
    but: 'Moteur 230 V / 400 V sur un réseau 400 V : chaque enroulement supporte 230 V, il faut le coupler en ÉTOILE. Pose les barrettes sur la plaque à bornes (relie U2, V2 et W2).',
    dev: [
      { id: 'A', ty: 'src3', lab: 'Arrivée 3 × 400 V + N + PE', p: { In: 16 } },
      { id: 'K', ty: 'km3m', lab: 'KM1 (commande manuelle)', br: 1 },
      { id: 'M', ty: 'm3b', lab: 'Moteur 230/400 V (plaque à bornes)', p: { un: 230 }, br: 1 }
    ],
    cols: ['L', 'L2', 'L3', 'PE'],
    nets: [
      ['A.L1', 'K.1', 'L'],
      ['A.L2', 'K.3', 'L2'],
      ['A.L3', 'K.5', 'L3'],
      ['K.2', 'M.U1', 'L'],
      ['K.4', 'M.V1', 'L2'],
      ['K.6', 'M.W1', 'L3'],
      ['M.U2', 'M.V2', 'M.W2', 'L'],
      ['M.PE', 'A.PE', 'PE']
    ],
    test(s) {
      s.set('K', 1);
      const m = s.m3info('M');
      if (m.run === 3)
        return s.fail("Le moteur ronfle : il manque une phase ou un enroulement n'est pas fermé.");
      if (m.run === 0) return s.fail('Le moteur ne tourne pas.');
      if (m.ratio > 1.3)
        return s.fail(
          `Les enroulements reçoivent ${Math.round(m.avg)} V au lieu de 230 V : c'est un couplage TRIANGLE. Sur 400 V, ce moteur doit être couplé en étoile.`
        );
      if (m.ratio < 0.8)
        return s.fail(`Les enroulements ne reçoivent que ${Math.round(m.avg)} V : vérifie le couplage.`);
      if (m.run !== 1) return s.fail("Le moteur tourne à l'envers : respecte L1→U1, L2→V1, L3→W1.");
    }
  },
  triangle3: {
    t: 'Couplage triangle',
    cat: 'Moteurs',
    lvl: 3,
    but: 'Moteur 400 V / 690 V sur un réseau 400 V : chaque enroulement supporte 400 V, il faut le coupler en TRIANGLE. Barrettes verticales : U1-W2, V1-U2, W1-V2.',
    dev: [
      { id: 'A', ty: 'src3', lab: 'Arrivée 3 × 400 V + N + PE', p: { In: 16 } },
      { id: 'K', ty: 'km3m', lab: 'KM1 (commande manuelle)', br: 1 },
      { id: 'M', ty: 'm3b', lab: 'Moteur 400/690 V (plaque à bornes)', p: { un: 400 }, br: 1 }
    ],
    cols: ['L', 'L2', 'L3', 'PE'],
    nets: [
      ['A.L1', 'K.1', 'L'],
      ['A.L2', 'K.3', 'L2'],
      ['A.L3', 'K.5', 'L3'],
      ['K.2', 'M.U1', 'M.W2', 'L'],
      ['K.4', 'M.V1', 'M.U2', 'L2'],
      ['K.6', 'M.W1', 'M.V2', 'L3'],
      ['M.PE', 'A.PE', 'PE']
    ],
    test(s) {
      s.set('K', 1);
      const m = s.m3info('M');
      if (m.run === 3) return s.fail('Le moteur ronfle : il manque une phase ou une barrette.');
      if (m.run === 0) return s.fail('Le moteur ne tourne pas.');
      if (m.ratio < 0.8)
        return s.fail(
          `Les enroulements ne reçoivent que ${Math.round(m.avg)} V au lieu de 400 V : c'est un couplage ÉTOILE, le moteur manque de couple. Couple-le en triangle.`
        );
      if (m.run !== 1) return s.fail("Le moteur tourne à l'envers : respecte L1→U1, L2→V1, L3→W1.");
    }
  }
};
// ---------------- PHOTOVOLTAÏQUE, IRVE, GTB ----------------
Object.assign(CIRCUITS, {
  prenf: {
    t: 'Prise renforcée pour la voiture',
    cat: 'Énergies',
    lvl: 1,
    but: 'Circuit dédié 2,5 mm² / 20 A, protégé par un différentiel 30 mA de type A, pour recharger la voiture en mode 2 (3,7 kW). Sous tension, branche la voiture et laisse charger.',
    dev: [
      { id: 'Q', ty: 'src', lab: 'Disjoncteur 20 A + ID 30 mA type A', p: { In: 20 } },
      { id: 'P', ty: 'prise', lab: 'Prise renforcée', br: 1 }
    ],
    nets: [['Q.L', 'P.L', 'L'], ['Q.N', 'P.N', 'N'], PEn('P')],
    test(s) {
      s.expect('P', 1, 'La prise renforcée doit être alimentée.');
      s.plug('P', 'voiture');
      s.tick(30);
      s.expect(
        'P',
        1,
        'La voiture doit pouvoir charger pendant des heures sans déclenchement (16 A sur un circuit 20 A).'
      );
    }
  },
  irve: {
    t: 'Wallbox 7,4 kW en heures creuses',
    cat: 'Énergies',
    lvl: 3,
    but: "La wallbox (circuit dédié 32 A) est alimentée par le contact 1-2 d'un contacteur jour/nuit piloté par le contact heures creuses du Linky (commande protégée par 2 A). Une borne refuse de charger sans terre !",
    dev: [
      { id: 'Q', ty: 'src', lab: 'Disjoncteur 32 A + ID type A', p: { In: 32 } },
      { id: 'Q2', ty: 'src', lab: 'Disjoncteur 2 A commande', p: { In: 2 }, br: 1 },
      { id: 'T', ty: 'linky', lab: 'Linky : contact HC', br: 1 },
      { id: 'K', ty: 'cjn', lab: 'Contacteur jour/nuit' },
      { id: 'B', ty: 've', lab: 'Wallbox 7,4 kW', p: { P: 7.4 }, br: 1 }
    ],
    nets: [
      ['Q2.L', 'T.C1', 'L'],
      ['T.C2', 'K.A1', 'R'],
      ['K.A2', 'Q2.N', 'N'],
      ['Q.L', 'K.1', 'L'],
      ['K.2', 'B.L', 'R'],
      ['B.N', 'Q.N', 'N'],
      ['B.PE', 'Q.PE', 'PE']
    ],
    test(s) {
      s.set('B', 1);
      s.set('K', 1);
      s.set('T', 0);
      if (s.charging('B'))
        return s.fail('Heures pleines, contacteur sur Auto : la borne ne doit pas charger.');
      s.set('T', 1);
      if (!s.charging('B')) return s.fail('Heures creuses : le contacteur colle et la voiture doit charger.');
      s.tick(20);
      if (!s.charging('B'))
        return s.fail('La charge doit tenir sans déclenchement (32 A sur un disjoncteur 32 A).');
      s.set('K', 0);
      if (s.charging('B')) return s.fail("Contacteur sur 0 : la charge doit s'arrêter.");
    }
  },
  pvinj: {
    t: 'Injection photovoltaïque (coffret AC)',
    cat: 'Énergies',
    lvl: 3,
    but: "L'onduleur (3 kW) est raccordé sur un circuit dédié protégé par le disjoncteur bipolaire D1, en parallèle de la consommation de la maison. Sous tension : fais briller le soleil, branche des appareils et regarde le compteur s'inverser. Coupe le réseau : l'onduleur doit s'arrêter.",
    dev: [
      { id: 'Q', ty: 'src', lab: "Arrivée réseau + disjoncteur d'abonné", p: { In: 45 } },
      { id: 'D', ty: 'dj', lab: 'D1 disjoncteur PV 16 A', p: { In: 16 }, br: 1 },
      { id: 'O', ty: 'ond', lab: 'Onduleur 3 kW', p: { P: 3000 } },
      { id: 'P', ty: 'prise', lab: 'Prise de la maison', br: 1 }
    ],
    nets: [
      ['Q.L', 'D.1', 'P.L', 'L'],
      ['Q.N', 'D.3', 'P.N', 'N'],
      ['D.2', 'O.L', 'L'],
      ['D.4', 'O.N', 'N'],
      ['O.PE', 'P.PE', 'Q.PE', 'PE']
    ],
    test(s) {
      s.set('O', 1);
      if (!s.lit('O'))
        return s.fail(
          "Soleil + réseau présent : l'onduleur doit produire. Il doit être raccordé phase ET neutre derrière D1."
        );
      s.plug('P', 'radiateur');
      s.expect('P', 1, 'La maison doit rester alimentée.');
      if (s.srcP('Q') > -500)
        return s.fail(
          "L'onduleur produit 3 kW, le radiateur en consomme 2 : le surplus doit partir sur le réseau (le compteur doit s'inverser)."
        );
      s.set('D', 0);
      if (s.lit('O')) return s.fail("D1 ouvert : l'onduleur ne voit plus le réseau, il doit s'arrêter.");
      s.set('D', 1);
      s.raw.breaker('Q');
      if (s.raw.lit('O'))
        return s.fail(
          "DANGER : réseau coupé et l'onduleur produit encore ! Il doit s'arrêter (anti-îlotage)."
        );
      if (s.raw.lit('P'))
        s.fail("Réseau coupé : la maison ne doit pas rester alimentée par l'onduleur (pas d'îlotage).");
    }
  },
  gtbz: {
    t: "Zone d'éclairage pilotée par la GTB",
    cat: 'Énergies',
    lvl: 2,
    but: "Un module de sorties TOR (GTB) pilote la bobine du contacteur KM1 de la zone bureaux (sortie Q1) et un voyant d'alarme (sortie Q2). Le contact 1-2 de KM1 alimente les deux luminaires.",
    dev: [
      Q16(),
      { id: 'G', ty: 'gtbo', lab: 'Module TOR GTB', br: 1 },
      { id: 'K', ty: 'km', lab: 'Contacteur de zone KM1' },
      { id: 'E1', ty: 'lamp', lab: 'Bureaux E1', br: 1 },
      { id: 'E2', ty: 'lamp', lab: 'Bureaux E2' },
      { id: 'H', ty: 'voy', lab: 'Voyant alarme', p: { col: '#d32f2f' }, br: 1 }
    ],
    cols: ['L', 'C', 'R', 'N', 'PE'],
    nets: [
      ['Q.L', 'G.C', 'K.1', 'L'],
      ['G.Q1', 'K.A1', 'C'],
      ['G.Q2', 'H.X1', 'C'],
      ['K.A2', 'H.X2', 'E1.N', 'E2.N', 'Q.N', 'N'],
      ['K.2', 'E1.L', 'E2.L', 'R'],
      PEn('E1', 'E2')
    ],
    test(s) {
      s.set('G', [0, 0]);
      s.expect('E1', 0, 'Sortie Q1 au repos : la zone doit être éteinte.');
      s.set('G', [1, 0]);
      if (!s.coil('K')) return s.fail('Ordre « zone allumée » (Q1) : la bobine KM1 doit être alimentée.');
      s.expect('E1', 1, "Zone allumée : E1 doit s'allumer.");
      s.expect('E2', 1, "Zone allumée : E2 doit s'allumer.");
      s.expect('H', 0, "Pas d'alarme : voyant éteint.");
      s.set('G', [0, 1]);
      s.expect('E1', 0, "Ordre d'extinction : la zone doit s'éteindre.");
      s.expect('H', 1, "Sortie Q2 : le voyant d'alarme doit s'allumer.");
    }
  }
});

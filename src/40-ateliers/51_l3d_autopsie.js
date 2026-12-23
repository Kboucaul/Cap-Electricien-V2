/**
 * Labo 3D — Autopsie : l'intérieur des appareils
 *
 * Cinq appareils ouverts, éclatables et qui fonctionnent : disjoncteur, interrupteur différentiel,
 * contacteur, moteur asynchrone triphasé, transformateur.
 * Chaque appareil : parts (pièces : nom, rôle, déplacement dans la vue éclatée), sim (commandes),
 * ret (à retenir), qz (questions ; la première réponse est la bonne).
 *
 * Références : courbe C (déclenchement magnétique entre 5 et 10 In) et zones thermiques 1,13 / 1,45 / 2,55 In
 * de la NF EN 60898-1 ; seuils et temps des différentiels de la NF EN 61008-1.
 */

// --- Disjoncteur courbe C : modèle thermique à une constante de temps + seuil magnétique ---
const L3_TAU = 130, // s : place 1,45 In sous 1 h et 2,55 In entre 1 et 60 s
  L3_MAG = 7.5; // seuil magnétique retenu (courbe C : entre 5 et 10 In selon l'appareil)
/** Temps de déclenchement (s) pour x = I / In ; Infinity si rien ne déclenche. */
function l3Trip(x) {
  if (x >= L3_MAG) return 0.01;
  if (x <= 1.3) return Infinity;
  return L3_TAU * Math.log((x * x) / (x * x - 1.69));
}
const l3Dur = s =>
  !isFinite(s)
    ? 'jamais'
    : s < 0.1
      ? `${l3f(s * 1000, 0)} ms`
      : s < 60
        ? `${l3f(s, 1)} s`
        : `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')} s`;

const L3_DEV = {
  // ------------------------------------------------------------------ DISJONCTEUR
  disj: {
    n: 'Disjoncteur C16',
    i: 'fuse',
    c: '#e65100',
    s: 'bilame, bobine, chambre de coupure',
    mod: 'protections',
    cam: [5.5, 2.5, 13.5],
    ret: `<ul><li><b>Surcharge</b> (un peu trop de courant, longtemps) : le <b>bilame</b> chauffe, se courbe et libère le mécanisme. C'est la protection <b>thermique</b> : plus le courant est fort, plus elle est rapide.</li><li><b>Court-circuit</b> (énormément de courant) : la <b>bobine</b> tire son noyau, qui ouvre le contact en quelques millièmes de seconde. C'est la protection <b>magnétique</b>.</li><li>Courbe <b>C</b> : déclenchement magnétique entre <b>5 et 10 fois In</b>. Courbe B : 3 à 5 In. Courbe D : 10 à 20 In.</li><li>L'arc qui naît à l'ouverture est poussé dans la <b>chambre de coupure</b>, qui le découpe et le refroidit.</li><li>Le disjoncteur protège le <b>câble</b>. Il ne protège pas les personnes contre un défaut à la terre : c'est le rôle du différentiel.</li></ul>`,
    qz: [
      {
        t: 'Un circuit 16 A alimente 23 A pendant plusieurs minutes. Quelle pièce fait couper le disjoncteur ?',
        a: ['Le bilame', 'La bobine magnétique', 'Le tore', 'La chambre de coupure'],
        x: "23 A, c'est environ 1,45 fois le calibre : une surcharge. Le bilame chauffe et se courbe. La norme impose une coupure en moins d'une heure à 1,45 In."
      },
      {
        t: 'Sur un C16, à partir de quel courant le déclenchement magnétique est-il garanti ?',
        a: ['160 A', '16 A', '23 A', '32 A'],
        x: 'Courbe C : le seuil magnétique est entre 5 et 10 In. Il est donc certain à 10 × 16 = 160 A.'
      },
      {
        t: 'À quoi servent les plaques métalliques empilées dans la chambre de coupure ?',
        a: [
          "À découper et refroidir l'arc électrique",
          'À refroidir le bilame',
          'À mesurer le courant de fuite',
          'À bloquer la manette'
        ],
        x: "L'arc est divisé en plusieurs petits arcs entre les plaques : la tension d'arc monte, l'arc refroidit et s'éteint."
      },
      {
        t: 'Un disjoncteur vient de couper sur court-circuit. Que fais-tu ?',
        a: [
          'Je cherche et supprime la cause avant de réarmer',
          "Je réarme jusqu'à ce qu'il tienne",
          'Je mets un calibre plus gros',
          'Je bloque la manette en position haute'
        ],
        x: 'Réarmer sur un court-circuit fatigue l’appareil et chauffe le câble. Et la manette bloquée n’empêche pas de couper : le déclenchement est libre.'
      }
    ],
    build(st, G) {
      const P = {},
        T = THREE;
      const add = (id, n, r, ex, ...m) => {
        const g = l3Grp(id, ...m);
        G.add(g);
        return (P[id] = { g, n, r, ex });
      };
      const cu = L3M.cu,
        ac = L3M.acier;
      // coque arrière (demi-boîtier) et contour
      const sh = new T.Shape();
      [
        [-3.5, -4.25],
        [2.2, -4.25],
        [2.2, -2.3],
        [3.3, -2.3],
        [3.3, 2.3],
        [2.2, 2.3],
        [2.2, 4.25],
        [-3.5, 4.25]
      ].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
      sh.closePath();
      const back = l3Mesh(
        new T.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }),
        L3M.blanc(),
        0,
        0,
        -0.95
      );
      const edge = new T.LineSegments(
        new T.EdgesGeometry(new T.ExtrudeGeometry(sh, { depth: 1.75, bevelEnabled: false })),
        new T.LineBasicMaterial({ color: '#9fb4d8' })
      );
      edge.position.z = -0.9;
      edge.userData.ghost = true;
      const wall = l3Mesh(
        new T.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: false }),
        L3M.verre('#dfe9ff', 0.05),
        0,
        0,
        -0.88
      );
      add(
        'boit',
        'Boîtier isolant',
        'isole les pièces sous tension et se clipse sur le rail DIN',
        [0, 0, -2.2],
        back,
        edge,
        wall
      );
      // bornes
      const term = y => [
        l3Box(1.5, 0.95, 1.1, L3M.laiton(), -1.6, y, 0, 0.06),
        l3Cyl(0.32, 0.4, ac(), -1.6, y + Math.sign(y) * 0.5, 0),
        l3Box(0.46, 0.06, 0.09, L3M.noir(), -1.6, y + Math.sign(y) * 0.71, 0, 0)
      ];
      add(
        'bh',
        'Borne amont',
        "reçoit le conducteur qui vient du tableau (l'alimentation)",
        [-0.6, 1.4, 0],
        ...term(3.55)
      );
      add('bb', 'Borne aval', 'part vers le circuit à protéger', [-0.6, -1.4, 0], ...term(-3.55));
      // bobine et noyau
      const coil = l3Coil(0.62, 1.15, 7, 0.085, cu());
      coil.position.set(0.1, 2.75, 0);
      const plunger = l3Cyl(0.2, 1.35, ac(), 0.1, 2.85, 0);
      const pin = l3Cyl(0.08, 0.9, ac(), 0.1, 1.9, 0);
      const frame = l3Box(1.7, 0.14, 1.0, L3M.fer(), 0.1, 3.5, 0, 0.03);
      const mov = l3Grp(null, plunger, pin);
      add(
        'bob',
        'Bobine magnétique et son noyau',
        'ouvre le contact presque instantanément en cas de court-circuit',
        [1.4, 1.7, 1.4],
        coil,
        mov,
        frame
      );
      // contacts
      const fixC = l3Box(0.95, 0.16, 0.5, cu(), -1.35, 1.52, 0, 0.03),
        fixP = l3Box(0.3, 0.14, 0.42, L3M.argent(), -1.3, 1.4, 0, 0.03);
      add(
        'cf',
        'Contact fixe',
        'pièce immobile sur laquelle appuie le contact mobile',
        [-1.5, 0.5, 1.4],
        fixC,
        fixP
      );
      const arm = l3Grp(
        null,
        l3Box(2.7, 0.2, 0.34, cu(), -1.3, 0, 0, 0.05),
        l3Box(0.3, 0.14, 0.4, L3M.argent(), -2.55, 0.13, 0, 0.03),
        l3Cyl(0.17, 0.7, ac(), 0, 0, 0, 'z')
      );
      arm.position.set(1.25, 1.12, 0);
      add('cm', 'Contact mobile', "s'écarte pour ouvrir le circuit", [0.4, 0, 2.6], arm);
      // chambre de coupure
      const ch = [];
      for (let i = 0; i < 9; i++) ch.push(l3Box(1.35, 0.055, 1.0, L3M.fer(), -2.35, 0.35 - i * 0.24, 0, 0));
      add(
        'chc',
        'Chambre de coupure',
        "découpe et refroidit l'arc électrique pour l'éteindre",
        [-2.4, -0.3, 0.6],
        ...ch,
        l3Box(0.06, 2.3, 1.05, l3Mat('#c9a26a'), -3.08, -0.6, 0, 0)
      );
      // bilame
      const bg = new T.BoxGeometry(0.16, 2.5, 0.75, 1, 14, 1),
        b0 = bg.attributes.position.array.slice(),
        bm = l3Mat('#c98b5a', { metalness: 0.8, roughness: 0.35 }),
        bil = l3Mesh(bg, bm, 1.55, -1.75, 0);
      const foot = l3Box(0.5, 0.3, 0.8, ac(), 1.55, -3.1, 0, 0.04);
      add(
        'bil',
        'Bilame',
        'se courbe en chauffant et coupe en cas de surcharge',
        [2.0, -1.3, 1.2],
        bil,
        foot
      );
      // mécanisme et manette
      const lat = l3Grp(
        null,
        l3Box(0.22, 1.25, 0.4, L3M.gris(), 0, -0.5, 0, 0.05),
        l3Cyl(0.16, 0.6, ac(), 0, 0, 0, 'z')
      );
      lat.position.set(1.2, 0.35, 0.05);
      add(
        'mec',
        'Mécanisme de déclenchement',
        'libère le contact mobile dès qu’il est poussé, même si la manette est bloquée',
        [0.6, -0.5, 3.4],
        lat,
        l3Box(0.8, 0.16, 0.3, L3M.gris(), 1.9, 0.8, 0.05, 0.05)
      );
      const man = l3Grp(
        null,
        l3Cyl(0.62, 0.9, L3M.noir(), 0, 0, 0, 'z'),
        l3Box(1.15, 0.36, 0.85, l3Mat('#1f2733'), 0.85, 0, 0, 0.1)
      );
      man.position.set(2.75, 0.85, 0);
      add(
        'man',
        'Manette',
        'commande à la main et montre l’état : haut = fermé, bas = ouvert',
        [2.2, 0.6, 0],
        man
      );
      // conducteurs internes (discrets)
      const w1 = l3Tube(
          [
            [-1.6, 3.2, 0],
            [-1.2, 3.35, 0.1],
            [-0.5, 3.3, 0.2]
          ],
          0.09,
          cu(),
          24
        ),
        w2 = l3Tube(
          [
            [0.7, 2.2, 0],
            [0.75, 1.85, -0.35],
            [-0.6, 1.62, -0.35],
            [-1.0, 1.55, -0.1]
          ],
          0.08,
          cu(),
          30
        ),
        w3 = l3Tube(
          [
            [0.9, 1.05, -0.3],
            [0.7, 0.4, -0.45],
            [1.0, -0.3, -0.45],
            [1.5, -0.6, -0.2]
          ],
          0.09,
          cu(),
          40
        ),
        w4 = l3Tube(
          [
            [1.4, -3.15, 0],
            [0.4, -3.3, 0],
            [-0.9, -3.45, 0]
          ],
          0.1,
          cu(),
          30
        );
      const tr = l3Grp(null, w1, w2, w3, w4);
      G.add(tr);
      const path = [
        [-1.6, 4.2, 0],
        [-1.6, 3.3, 0],
        [-0.5, 3.35, 0.25],
        [0.1, 3.2, 0.62],
        [0.1, 2.6, 0.66],
        [0.7, 2.2, 0.2],
        [0.0, 1.75, 0],
        [-1.3, 1.55, 0],
        [-1.25, 1.2, 0],
        [1.2, 1.1, 0.2],
        [0.85, 0.3, -0.2],
        [1.55, -0.6, 0],
        [1.55, -3.1, 0],
        [0, -3.35, 0],
        [-1.6, -3.5, 0],
        [-1.6, -4.2, 0]
      ];
      const fl = l3Flow(st, path, '#ffd53d', { parent: G, top: true, r: 0.075, gap: 0.42 });
      const arc = l3Arc(st, G);
      // état
      const s = { x: 1, on: true, th: 0, t: 0, trip: null, open: 0, pl: 0, arcT: 0 };
      const reset = () => Object.assign(s, { on: true, th: 0, t: 0, trip: null, arcT: 0, pl: 0 });
      const bend = k => {
        const p = bg.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const u = (b0[i * 3 + 1] + 1.25) / 2.5;
          p.setX(i, b0[i * 3] - k * 0.62 * u * u);
        }
        p.needsUpdate = true;
        bg.computeVertexNormals();
      };
      return {
        P,
        inner: [tr],
        flows: [fl],
        ui(h) {
          h.innerHTML = `${l3Sl('dx', 'Courant dans le circuit :', 0, 100, 1, 30)}<div class="l3-chips"><button data-x="0.8">13 A normal</button><button data-x="1.45">23 A surcharge</button><button data-x="2.55">41 A forte surcharge</button><button data-x="60">960 A court-circuit</button></div><div class="l3-read" id="drd"></div><button class="btn y" id="drm">Réarmer</button><p class="l3-note">Une surcharge est jouée en accéléré, un court-circuit au ralenti. Le chronomètre donne le temps réel (modèle simplifié, calé sur les limites de la norme produit NF EN 60898-1).</p>`;
          const sl = $('#dx');
          const setX = (x, mv) => {
            s.x = x;
            if (mv) sl.value = (Math.log(x / 0.3) / Math.log(200)) * 100;
            $('#dxv').textContent = `${l3f(x * 16, 0)} A  (${l3f(x, 2)} × In)`;
          };
          sl.oninput = () => setX(0.3 * 200 ** (sl.value / 100));
          $$('[data-x]', h).forEach(b => (b.onclick = () => (reset(), setX(+b.dataset.x, 1))));
          $('#drm').onclick = () => {
            if (s.x >= L3_MAG || s.x > 1.3) toast('Le défaut est toujours là : il va recouper !');
            reset();
          };
          reset();
          setX(0.8, 1);
        },
        upd(dt, sim) {
          if (!sim) {
            s.on = true;
            s.th = s.pl = s.arcT = 0;
          } else if (s.on) {
            if (s.x >= L3_MAG) {
              // ralenti ×200 : le noyau part, puis le contact s'ouvre
              s.pl = Math.min(1, s.pl + dt * 1.3);
              s.t = 0.01 * s.pl;
              if (s.pl >= 1) {
                s.on = false;
                s.trip = 'mag';
                s.arcT = 1.3;
              }
            } else {
              s.pl = Math.max(0, s.pl - dt * 3);
              const acc = s.x > 1.3 ? Math.max(4, l3Trip(s.x) / 5) : 60,
                inf = (s.x * s.x) / 1.69,
                d = dt * acc;
              s.th = inf + (s.th - inf) * Math.exp(-d / L3_TAU);
              s.t += d;
              if (s.th >= 1) {
                s.on = false;
                s.trip = 'th';
                s.arcT = 0.5;
              }
            }
          } else {
            s.th *= Math.exp(-dt * 0.6);
            s.arcT -= dt;
            if (s.arcT < 0.9) s.pl = Math.max(0, s.pl - dt * 2);
          }
          s.open += ((s.on ? 0 : 1) - s.open) * Math.min(1, dt * 14);
          arm.rotation.z = 0.34 * s.open;
          lat.rotation.z = -0.35 * s.open - 0.12 * Math.min(1, s.th);
          man.rotation.z = 0.42 - 0.95 * s.open;
          mov.position.y = -0.62 * s.pl;
          bend(Math.min(1, s.th));
          const hot = Math.min(1, s.th);
          bm.emissive.setRGB(hot * 0.9, hot * 0.22, 0);
          coil.material.emissive.setRGB(sim && s.on && s.x > 5 ? 0.5 : 0, 0, 0);
          arc.on = sim && s.arcT > 0 && !s.on ? 1 : 0;
          if (arc.on) {
            const k = s.trip === 'mag' ? Math.min(1, (1.3 - s.arcT) / 0.7) : 0.1;
            arc.a.set(-1.35 - k * 0.8, 1.35 - k * 0.95, 0.1);
            arc.b.set(-1.2 - k * 0.8, 0.45 - k * 1.7, 0.1);
            arc.bow = -0.5 * k;
          }
          fl.set(sim ? (s.on ? Math.min(7, 1.2 + s.x * 0.9) : 0) : 0, s.x > 1.3 ? '#ff7043' : '#ffd53d');
          const r = $('#drd');
          if (sim && r) {
            const h = s.on
              ? s.x <= 1
                ? `<b class="ok">Passant.</b> Courant inférieur ou égal au calibre : il peut circuler en permanence.`
                : s.x <= 1.3
                  ? `<b class="warn">Légère surcharge.</b> Le bilame tiédit. À 1,13 In, la norme interdit même de déclencher avant 1 heure.`
                  : s.x < L3_MAG
                    ? `<b class="warn">Surcharge !</b> Le bilame se courbe… ${l3Dur(s.t)} écoulées.`
                    : `<b class="ko">Court-circuit !</b> Le noyau est aspiré par la bobine.`
              : s.trip === 'th'
                ? `<b class="ko">Déclenché par le bilame (thermique)</b> au bout de ${l3Dur(s.t)}, à ${l3f(s.x * 16, 0)} A.`
                : `<b class="ko">Déclenché par la bobine (magnétique)</b> en ${l3Dur(s.t)} environ, à ${l3f(s.x * 16, 0)} A. L'arc part dans la chambre de coupure.`;
            if (r._h !== h) r.innerHTML = r._h = h;
          }
        }
      };
    }
  },

  // ------------------------------------------------------------------ DIFFÉRENTIEL
  diff: {
    n: 'Interrupteur différentiel 30 mA',
    i: 'shield',
    c: '#00838f',
    s: 'tore, relais, bouton test',
    mod: 'protections',
    cam: [5, 4, 12.5],
    ret: `<ul><li>La phase et le neutre passent <b>ensemble dans le tore</b>. Sans défaut, leurs effets magnétiques s'annulent.</li><li>S'il y a une <b>fuite vers la terre</b>, il revient moins de courant par le neutre : un flux apparaît dans le tore, l'enroulement de détection alimente le <b>relais</b>, qui ouvre les contacts.</li><li>Un 30 mA ne doit pas couper jusqu'à <b>15 mA</b> et doit couper au plus tard à <b>30 mA</b> (en 300 ms maximum, et 40 ms à 5 fois 30 mA pour un modèle instantané).</li><li>Il ne voit <b>ni surcharge ni court-circuit</b> entre phase et neutre : il faut toujours des disjoncteurs.</li><li>Le <b>bouton test</b> crée un vrai déséquilibre à travers une résistance. Appuie dessus régulièrement, selon la notice du fabricant (souvent une fois par mois).</li></ul>`,
    qz: [
      {
        t: 'Pourquoi le tore ne détecte rien quand un radiateur fonctionne normalement ?',
        a: [
          'Le courant qui part par la phase est égal à celui qui revient par le neutre',
          'Le radiateur est trop puissant',
          "Le tore ne marche qu'en continu",
          'Le courant ne passe pas dans le tore'
        ],
        x: 'Les deux courants sont égaux et de sens opposés : leurs champs magnétiques s’annulent dans le tore.'
      },
      {
        t: 'Un court-circuit franc entre phase et neutre : que fait l’interrupteur différentiel seul ?',
        a: [
          'Rien : il ne le voit pas',
          'Il coupe en 30 ms',
          'Il coupe en 300 ms',
          'Il limite le courant à 30 mA'
        ],
        x: "Tout le courant qui part revient par le neutre : aucune différence. C'est le disjoncteur qui coupe."
      },
      {
        t: 'Un différentiel 30 mA peut-il déclencher avec 22 mA de fuite ?',
        a: [
          'Oui, entre 15 et 30 mA c’est possible et normal',
          'Non, jamais avant 30 mA',
          'Oui, dès 1 mA',
          'Seulement s’il est en panne'
        ],
        x: 'La norme produit lui demande de ne pas couper jusqu’à la moitié de sa sensibilité (15 mA) et de couper au plus tard à 30 mA.'
      },
      {
        t: 'Que se passe-t-il quand on appuie sur le bouton test ?',
        a: [
          'Une résistance dérive un peu de courant hors du tore',
          'Un aimant repousse les contacts',
          'La terre est mise en contact avec la phase',
          'Le ressort est comprimé'
        ],
        x: 'Le courant de test passe d’un pôle à l’autre en contournant le tore : il voit une vraie différence. Le test vérifie donc l’appareil, mais pas ta prise de terre.'
      }
    ],
    build(st, G) {
      const P = {},
        T = THREE,
        add = (id, n, r, ex, ...m) => {
          const g = l3Grp(id, ...m);
          G.add(g);
          return (P[id] = { g, n, r, ex });
        };
      const cuv = () => l3Mat(L3C.L1, { roughness: 0.4 }),
        neu = () => l3Mat(L3C.N, { roughness: 0.4 });
      const edge = new T.LineSegments(
        new T.EdgesGeometry(new T.BoxGeometry(7, 8.6, 3.6)),
        new T.LineBasicMaterial({ color: '#9fb4d8' })
      );
      edge.userData.ghost = true;
      add(
        'boit',
        'Boîtier isolant',
        'isole les pièces sous tension et se clipse sur le rail DIN',
        [0, 0, -2.4],
        edge,
        l3Box(7, 8.6, 0.12, L3M.blanc(), 0, 0, -1.8, 0.03)
      );
      const term = (x, y) => [
        l3Box(1.1, 0.85, 1.0, L3M.laiton(), x, y, 0, 0.06),
        l3Cyl(0.28, 0.3, L3M.acier(), x, y, 0.55, 'z')
      ];
      add(
        'ba',
        'Bornes amont',
        "reçoivent la phase et le neutre de l'alimentation",
        [0, 1.2, 0],
        ...term(-1, 3.7),
        ...term(1, 3.7)
      );
      add(
        'bv',
        'Bornes aval',
        'alimentent les disjoncteurs divisionnaires',
        [0, -1.2, 0],
        ...term(-1, -3.7),
        ...term(1, -3.7)
      );
      // tore
      const torM = l3Mat('#5b6472', { metalness: 0.4, roughness: 0.55 }),
        tor = l3Mesh(new T.TorusGeometry(1.35, 0.36, 20, 60), torM, 0, -0.7, 0);
      tor.rotation.x = Math.PI / 2;
      add(
        'tore',
        'Tore magnétique',
        'compare le courant de la phase et celui du neutre',
        [-2.6, -0.4, 1.8],
        tor
      );
      // enroulement de détection
      const pts = [];
      for (let i = 0; i <= 200; i++) {
        const a = -0.7 + (i / 200) * 1.4,
          b = (i / 200) * 9 * Math.PI * 2,
          r = 1.35 + 0.44 * Math.cos(b);
        pts.push(new T.Vector3(r * Math.cos(a), 0.44 * Math.sin(b), r * Math.sin(a)));
      }
      const enrM = l3Mat('#3ddc97', { roughness: 0.4 }),
        enr = l3Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 240, 0.05, 6), enrM, 0, -0.7, 0);
      add(
        'enr',
        'Enroulement de détection',
        'produit un petit courant quand un flux apparaît dans le tore',
        [2.4, -0.9, 1.6],
        enr
      );
      // relais
      const palette = l3Box(0.95, 0.12, 0.6, L3M.acier(), 2.55, 1.62, 0, 0.03);
      const relC = l3Coil(0.34, 0.8, 7, 0.05, L3M.cu());
      relC.position.set(2.55, 0.95, 0);
      add(
        'rel',
        'Relais de déclenchement',
        'libère le mécanisme quand la détection l’alimente',
        [1.9, 0.6, 1.2],
        relC,
        l3Cyl(0.18, 1.0, L3M.fer(), 2.55, 0.95, 0),
        l3Box(1.1, 0.16, 0.8, L3M.fer(), 2.55, 0.42, 0, 0.03),
        palette
      );
      G.add(
        l3Tube(
          [
            [1.7, -0.75, 0.75],
            [2.3, -0.4, 0.5],
            [2.6, 0.3, 0.3]
          ],
          0.04,
          l3Mat('#3ddc97'),
          30
        )
      );
      // pôles : contacts mobiles
      const mk = (x, m) => {
        const a = l3Grp(
          null,
          l3Cyl(0.13, 1.15, m(), 0, -0.57, 0),
          l3Cyl(0.12, 0.5, L3M.acier(), 0, 0, 0, 'z')
        );
        a.position.set(x, 1.55, 0);
        a.rotation.z = 0;
        return a;
      };
      const cL = mk(-0.5, cuv),
        cN = mk(0.5, neu);
      add(
        'cont',
        'Contacts principaux',
        'ouvrent la phase et le neutre en même temps',
        [0, 1.1, 2.2],
        cL,
        cN,
        l3Box(0.36, 0.2, 0.36, L3M.argent(), -0.5, 2.7, 0, 0.04),
        l3Box(0.36, 0.2, 0.36, L3M.argent(), 0.5, 2.7, 0, 0.04)
      );
      cL.children[0].position.y = cN.children[0].position.y = 0.5;
      // conducteurs principaux
      const wires = l3Grp(
        null,
        l3Tube(
          [
            [-1, 3.4, 0],
            [-0.8, 3.0, 0],
            [-0.5, 2.8, 0]
          ],
          0.13,
          cuv(),
          20
        ),
        l3Tube(
          [
            [1, 3.4, 0],
            [0.8, 3.0, 0],
            [0.5, 2.8, 0]
          ],
          0.13,
          neu(),
          20
        ),
        l3Tube(
          [
            [-0.5, 1.55, 0],
            [-0.5, 0.5, 0],
            [-0.5, -2, 0],
            [-1, -3.3, 0]
          ],
          0.13,
          cuv(),
          50
        ),
        l3Tube(
          [
            [0.5, 1.55, 0],
            [0.5, 0.5, 0],
            [0.5, -2, 0],
            [1, -3.3, 0]
          ],
          0.13,
          neu(),
          50
        )
      );
      G.add(wires);
      // bouton test + résistance
      const btn = l3Box(0.8, 0.8, 0.5, l3Mat('#ffcf1a'), -2.6, 2.2, 1.2, 0.12);
      add(
        'test',
        'Bouton test et sa résistance',
        'crée un déséquilibre volontaire pour vérifier que l’appareil coupe',
        [-1.9, 0.9, 1.0],
        btn,
        l3Cyl(0.17, 0.85, l3Mat('#d9b98a'), -2.6, 0.7, 0.4),
        l3Cyl(0.175, 0.08, l3Mat('#8a4b2a'), -2.6, 0.9, 0.4),
        l3Cyl(0.175, 0.08, l3Mat('#1c1f25'), -2.6, 0.7, 0.4)
      );
      const tw = [
        [-0.75, -2.7, 0],
        [-2.3, -2.3, 0.4],
        [-2.6, 0.2, 0.4],
        [-2.6, 1.8, 0.8],
        [-1.6, 3.15, 0.9],
        [0.4, 3.2, 0.7],
        [0.8, 3.05, 0]
      ];
      G.add(l3Tube(tw, 0.045, l3Mat('#ffcf1a'), 60));
      const man = l3Grp(
        null,
        l3Cyl(0.45, 1.2, L3M.noir(), 0, 0, 0, 'x'),
        l3Box(1.1, 0.3, 0.9, l3Mat('#1f2733'), 0, 0, 0.7, 0.1)
      );
      man.position.set(2.5, 2.7, 1.2);
      add('man', 'Manette', 'commande à la main et montre l’état', [1.6, 1.3, 0.6], man);
      // courants
      const pL = [
          [-1, 4.3, 0],
          [-1, 3.4, 0],
          [-0.5, 2.8, 0],
          [-0.5, -2, 0],
          [-1, -3.3, 0],
          [-1, -4.8, 0]
        ],
        fL = l3Flow(st, pL, '#ffd53d', { parent: G, top: true, r: 0.08, gap: 0.45 }),
        fN = l3Flow(st, pL.map(([x, y, z]) => [-x, y, z]).reverse(), '#ffd53d', {
          parent: G,
          top: true,
          r: 0.08,
          gap: 0.45
        }),
        fE = l3Flow(
          st,
          [
            [-1, -4.8, 0],
            [-1.8, -5, 0.4],
            [-3.6, -5.2, 0.6],
            [-4.4, -6.2, 0.6]
          ],
          '#ff5a5a',
          { parent: G, top: true, r: 0.085, gap: 0.5 }
        ),
        fT = l3Flow(st, tw, '#ff5a5a', { parent: G, top: true, r: 0.07, gap: 0.5 });
      const cir = [];
      for (let i = 0; i <= 40; i++)
        cir.push([1.35 * Math.cos((i / 40) * 6.283), -0.7, 1.35 * Math.sin((i / 40) * 6.283)]);
      const fF = l3Flow(st, cir, '#7dffcb', { parent: G, top: true, r: 0.075, n: 14 });
      const s = { I: 8, d: 0, on: true, test: false, op: 0, at: 0, seuil: 22, t: 0 };
      const re = () => Object.assign(s, { on: true, t: 0, seuil: 18 + Math.random() * 10, test: false });
      return {
        P,
        inner: [wires],
        ui(h) {
          re();
          s.d = 0;
          h.innerHTML = `${l3Sl('fi', 'Courant utile (appareils) :', 0, 40, 1, 8)}${l3Sl('fd', 'Fuite vers la terre :', 0, 60, 1, 0)}<div class="l3-row"><button class="btn y" id="ft">Bouton T (test)</button><button class="btn" id="fr">Réarmer</button></div><div class="l3-read" id="frd"></div><p class="l3-note">La différence entre phase et neutre est très exagérée à l'écran pour que tu la voies. Le sens du courant est dessiné à un instant donné : en alternatif 50 Hz, il s'inverse 100 fois par seconde.</p>`;
          const up = () => {
            s.I = +$('#fi').value;
            s.d = +$('#fd').value;
            $('#fiv').textContent = s.I + ' A';
            $('#fdv').textContent = s.d + ' mA';
          };
          $('#fi').oninput = $('#fd').oninput = up;
          up();
          $('#ft').onclick = () => {
            if (!s.on) return toast('Il est déjà ouvert : réarme d’abord.');
            s.test = true;
            s.t = 0;
          };
          $('#fr').onclick = re;
        },
        upd(dt, sim) {
          const leak = sim ? (s.test ? 60 : s.d) : 0;
          if (!sim) s.on = true;
          if (sim && s.on && leak >= s.seuil) {
            s.t += dt;
            if (s.t > 0.9) {
              s.on = false;
              s.at = leak;
              s.wt = s.test;
              s.test = false;
            }
          } else if (s.on) s.t = 0;
          s.op += ((s.on ? 0 : 1) - s.op) * Math.min(1, dt * 14);
          cL.rotation.z = 0.6 * s.op;
          cN.rotation.z = -0.6 * s.op;
          man.rotation.x = 0.5 * s.op;
          palette.position.y = 1.62 - 0.14 * (sim && s.on && s.t > 0.3 ? 1 : 0) + 0.12 * s.op;
          btn.position.z = s.test ? 0.95 : 1.2;
          const k = s.on ? Math.min(1, leak / 60) : 0;
          torM.emissive.setRGB(0.05 * k, 0.75 * k, 0.45 * k);
          enrM.emissive.setRGB(0, k * 0.9, k * 0.4);
          const v = sim && s.on && s.I + leak > 0 ? 1 + s.I * 0.08 : 0;
          fL.set(v);
          fN.set(v);
          fN.frac = s.test ? 1 : 1 - k * 0.55;
          fE.set(sim && s.on && !s.test && leak ? 1.2 + k : 0);
          fT.set(s.test && s.on ? 2 : 0);
          fF.set(k > 0 ? 0.6 + k * 2 : 0);
          const r = $('#frd');
          if (sim && r) {
            const h = s.on
              ? `Phase : <b>${s.I} A${leak ? ` + ${leak} mA` : ''}</b> · Neutre : <b>${s.I} A</b> · Différence : <b class="${leak >= 15 ? 'ko' : leak ? 'warn' : 'ok'}">${leak} mA</b><br>${leak === 0 ? 'Les deux courants sont égaux : aucun flux dans le tore. Monte le courant utile à 40 A : il ne se passe rien.' : leak <= 15 ? 'Fuite inférieure ou égale à 15 mA : il ne doit pas couper.' : leak < s.seuil ? 'Entre 15 et 30 mA, il a le droit de couper… ou pas encore.' : 'Le flux du tore excite le relais…'}`
              : `<b class="ko">Déclenché${s.wt ? ' par le bouton test' : ` pour ${s.at} mA de fuite`}.</b> ${s.wt ? 'Le mécanisme est bon. La prise de terre, elle, se contrôle avec un mesureur.' : `Seuil de cet exemplaire : ${l3f(s.seuil, 0)} mA (toujours entre 15 et 30). Phase et neutre sont coupés.`}`;
            if (r._h !== h) r.innerHTML = r._h = h;
          }
        }
      };
    }
  },

  // ------------------------------------------------------------------ CONTACTEUR
  cont: {
    n: 'Contacteur de puissance',
    i: 'tab',
    c: '#6a1b9a',
    s: 'bobine, noyau, auto-maintien',
    mod: 'moteurs',
    cam: [8.2, 5, 14.5],
    tgt: [1.5, -0.4, 0],
    ret: `<ul><li>Un petit courant dans la <b>bobine (A1-A2)</b> attire le noyau mobile, qui ferme d'un coup les <b>trois contacts de puissance</b> (1-2, 3-4, 5-6).</li><li>Le contact auxiliaire <b>13-14</b> (à fermeture), en parallèle sur le bouton Marche, garde la bobine alimentée : c'est l'<b>auto-maintien</b>.</li><li>Après une <b>coupure de courant</b>, la bobine retombe et la machine <b>ne redémarre pas seule</b> : c'est une sécurité essentielle.</li><li>Le bouton Arrêt et le contact <b>95-96</b> du relais thermique sont à <b>ouverture</b>, en série avec la bobine : un fil coupé arrête la machine.</li><li>Un contacteur commande ; il ne protège pas. Il lui faut un sectionneur à fusibles aM ou un disjoncteur moteur, et une protection contre les surcharges.</li></ul>`,
    qz: [
      {
        t: 'Où branche-t-on le contact 13-14 pour obtenir l’auto-maintien ?',
        a: [
          'En parallèle sur le bouton Marche',
          'En série avec le bouton Marche',
          'En parallèle sur le bouton Arrêt',
          'Entre A1 et A2'
        ],
        x: 'Quand on relâche Marche, le courant de la bobine continue de passer par 13-14.'
      },
      {
        t: 'Coupure de secteur pendant que le moteur tourne, puis le courant revient. Que se passe-t-il ?',
        a: [
          'Le moteur reste arrêté jusqu’à un nouvel appui sur Marche',
          'Le moteur redémarre seul',
          'Le contacteur grille',
          'Le relais thermique déclenche'
        ],
        x: 'La bobine est retombée et 13-14 s’est ouvert : il faut une action volontaire pour repartir.'
      },
      {
        t: 'Le contacteur « colle » : la bobine n’est plus alimentée mais le moteur tourne toujours. Cause probable ?',
        a: [
          'Les contacts de puissance sont soudés',
          'La bobine est coupée',
          'Le bouton Marche est cassé',
          'Le neutre est coupé'
        ],
        x: 'Un arc ou une surintensité peut souder les contacts : le contacteur doit être remplacé et la cause recherchée.'
      },
      {
        t: 'Que commande le contact 95-96 du relais thermique ?',
        a: [
          'Il ouvre le circuit de la bobine en cas de surcharge du moteur',
          'Il coupe directement les trois phases',
          'Il allume seulement un voyant',
          'Il inverse le sens de rotation'
        ],
        x: 'Le relais thermique ne coupe pas la puissance lui-même : son contact 95-96 s’ouvre, la bobine retombe et le contacteur coupe le moteur.'
      }
    ],
    build(st, G) {
      const P = {},
        T = THREE,
        add = (id, n, r, ex, ...m) => {
          const g = l3Grp(id, ...m);
          G.add(g);
          return (P[id] = { g, n, r, ex });
        };
      const X = [-2.4, -1.0, 0.4, 1.8],
        col = [L3C.L1, L3C.L2, L3C.L3, '#ff9f43'];
      const e = new T.LineSegments(
        new T.EdgesGeometry(new T.BoxGeometry(6.4, 6.6, 4.4)),
        new T.LineBasicMaterial({ color: '#9fb4d8' })
      );
      e.position.set(-0.3, 0.2, 0);
      e.userData.ghost = true;
      add(
        'boit',
        'Embase',
        'porte toutes les pièces et se fixe sur le rail',
        [0, -1.6, 0],
        e,
        l3Box(6.4, 0.25, 4.4, L3M.gris(), -0.3, -3.1, 0, 0.06)
      );
      // culasse fixe en E
      add(
        'cul',
        'Noyau fixe (culasse)',
        'canalise le champ magnétique et attire la partie mobile',
        [0, -0.9, 0],
        l3Box(4.2, 0.6, 1.3, L3M.fer(), -0.3, -2.6, 0, 0.03),
        l3Box(0.7, 1.7, 1.3, L3M.fer(), -2.05, -1.6, 0, 0.03),
        l3Box(0.9, 1.7, 1.3, L3M.fer(), -0.3, -1.6, 0, 0.03),
        l3Box(0.7, 1.7, 1.3, L3M.fer(), 1.45, -1.6, 0, 0.03)
      );
      const coilM = L3M.cu(),
        coil = l3Grp(null);
      [0, 0.11, 0.22].forEach(d => coil.add(l3Coil(0.82 + d, 1.25, 11, 0.055, coilM, 0.66 + d)));
      coil.position.set(-0.3, -1.6, 0);
      add(
        'bob',
        'Bobine A1-A2',
        'crée le champ magnétique quand elle est alimentée',
        [0, 0.3, 3.0],
        coil,
        l3Box(0.35, 0.3, 0.3, L3M.laiton(), -1.05, -2.05, 1.15, 0.03),
        l3Box(0.35, 0.3, 0.3, L3M.laiton(), 0.45, -2.05, 1.15, 0.03)
      );
      // équipage mobile
      const mob = l3Grp(
        null,
        l3Box(4.2, 0.5, 1.3, L3M.fer(), -0.3, 0, 0, 0.03),
        l3Box(0.5, 1.0, 0.5, L3M.noir(), -0.3, 0.7, 0, 0.05),
        l3Box(5.2, 0.3, 0.5, L3M.noir(), -0.3, 1.3, 0, 0.06)
      );
      add(
        'mob',
        'Noyau mobile (armature)',
        'est attiré par le noyau fixe et entraîne tous les contacts',
        [0, 1.1, 0],
        mob
      );
      const spr = l3Grp(null, l3Coil(0.22, 1, 6, 0.045, L3M.acier()), l3Coil(0.22, 1, 6, 0.045, L3M.acier()));
      spr.children[0].position.set(-1.22, 0, 0);
      spr.children[1].position.set(0.62, 0, 0);
      spr.position.y = -0.55;
      add(
        'res',
        'Ressorts de rappel',
        'ouvrent les contacts dès que la bobine n’est plus alimentée',
        [0, 0.2, -2.6],
        spr
      );
      // contacts
      const ponts = [];
      X.forEach((x, i) => {
        const p = l3Grp(
          null,
          l3Box(i < 3 ? 0.55 : 0.32, 0.14, 2.6, L3M.cu(), x, 1.55, 0, 0.03),
          l3Cyl(i < 3 ? 0.2 : 0.12, 0.12, L3M.argent(), x, 1.43, 1.1),
          l3Cyl(i < 3 ? 0.2 : 0.12, 0.12, L3M.argent(), x, 1.43, -1.1)
        );
        ponts.push(p);
      });
      const pp = l3Grp(null, ...ponts.slice(0, 3));
      add(
        'pui',
        'Contacts de puissance mobiles',
        'établissent et coupent les trois phases du moteur',
        [0, 2.2, 0],
        pp
      );
      const px = l3Grp(null, ponts[3]);
      add(
        'aux',
        'Contact auxiliaire 13-14',
        'maintient la bobine alimentée après avoir relâché Marche',
        [1.8, 1.7, 0],
        px
      );
      const fx = [];
      X.forEach((x, i) =>
        [1, -1].forEach(z =>
          fx.push(
            l3Box(
              i < 3 ? 0.5 : 0.3,
              0.16,
              1.0,
              l3Mat(col[i], { roughness: 0.4, metalness: 0.2 }),
              x,
              0.55,
              z * 1.55,
              0.03
            ),
            l3Cyl(i < 3 ? 0.2 : 0.12, 0.12, L3M.argent(), x, 0.68, z * 1.1)
          )
        )
      );
      add(
        'fix',
        'Contacts fixes et bornes',
        'reçoivent les conducteurs du réseau et du moteur',
        [0, 0.4, 0],
        ...fx
      );
      // petit moteur
      const fan = l3Grp(null);
      for (let i = 0; i < 6; i++) {
        const b = l3Box(0.3, 0.95, 0.06, l3Mat('#4aa3ff'), 0, 0.6, 0, 0.02);
        b.rotation.y = 0.5;
        fan.add(l3Grp(null, b));
        fan.children[i].rotation.z = (i / 6) * Math.PI * 2;
      }
      fan.add(l3Cyl(0.22, 0.3, L3M.acier(), 0, 0, 0, 'z'));
      fan.position.set(5.2, -1.4, 1.35);
      const mot = l3Grp(
        'mot',
        l3Cyl(1.0, 2.2, l3Mat('#2f7fd0', { metalness: 0.2 }), 5.2, -1.4, 0, 'z'),
        fan,
        l3Box(1.6, 0.25, 1.6, L3M.fer(), 5.2, -2.55, 0, 0.04)
      );
      G.add(mot);
      P.mot = { g: mot, n: 'Moteur', r: 'est le récepteur commandé par le contacteur', ex: [1.6, 0, 0] };
      const flows = [],
        ws = l3Grp(null);
      X.slice(0, 3).forEach((x, i) => {
        const pth = [
          [x, 0.7, -3.4],
          [x, 0.62, -1.9],
          [x, 0.7, -1.1],
          [x, 0.82, 0],
          [x, 0.7, 1.1],
          [x, 0.6, 2.1],
          [x + 0.4, -0.2, 2.9 - i * 0.25],
          [3.2, -0.9 - i * 0.25, 2.4 - i * 0.3],
          [4.6, -1.2 - i * 0.2, 0.5 - i * 0.4]
        ];
        ws.add(
          l3Tube(pth.slice(5), 0.09, l3Mat(col[i]), 40),
          l3Tube(pth.slice(0, 2), 0.09, l3Mat(col[i]), 6)
        );
        flows.push(l3Flow(st, pth, '#ffd53d', { parent: G, top: true, r: 0.075, gap: 0.5 }));
      });
      G.add(ws);
      const s = { km: false, sec: true, marche: false, arret: false, th: false, am: true, y: 1, w: 0 };
      return {
        P,
        inner: [ws],
        ui(h) {
          Object.assign(s, { km: false, sec: true, marche: false, arret: false, th: false, am: true });
          h.innerHTML = `<div class="l3-row l3-bps"><button class="l3-bp go" id="kS2">Marche<small>S2</small></button><button class="l3-bp st" id="kS1">Arrêt<small>S1</small></button></div>
 <div class="l3-chips"><button id="kSec" aria-pressed="false">Couper le secteur</button><button id="kTh" aria-pressed="false">Surcharge moteur (F1)</button><button id="kAm" aria-pressed="false">Débrancher 13-14</button></div>
 <div class="l3-eq" id="keq"></div><div class="l3-read" id="krd"></div>`;
          const hold = (id, k) => {
            const b = $(id);
            b.onpointerdown = e => {
              s[k] = true;
              b.setPointerCapture(e.pointerId);
            };
            b.onpointerup = b.onpointercancel = () => (s[k] = false);
            b.onkeydown = e => (e.key === ' ' || e.key === 'Enter') && (s[k] = true);
            b.onkeyup = () => (s[k] = false);
          };
          hold('#kS2', 'marche');
          hold('#kS1', 'arret');
          const tg = (id, f, a, b) =>
            ($(id).onclick = () => {
              const v = f();
              $(id).classList.toggle('on', v);
              $(id).setAttribute('aria-pressed', v);
              $(id).textContent = v ? b : a;
            });
          tg('#kSec', () => !(s.sec = !s.sec), 'Couper le secteur', 'Rétablir le secteur');
          tg('#kTh', () => (s.th = !s.th), 'Surcharge moteur (F1)', 'Réarmer le relais thermique');
          tg('#kAm', () => !(s.am = !s.am), 'Débrancher 13-14', 'Rebrancher 13-14');
        },
        upd(dt, sim) {
          const was = s.km;
          s.km = sim && s.sec && !s.arret && !s.th && (s.marche || (s.km && s.am));
          if (sim && was && !s.km) s.why = !s.sec ? 'sec' : s.arret ? 'arr' : s.th ? 'th' : 'am';
          s.y += ((s.km ? 0 : 1) - s.y) * Math.min(1, dt * 22);
          mob.position.y = -0.48 + 0.72 * s.y;
          pp.position.y = px.position.y = -0.76 + 0.72 * s.y;
          spr.scale.y = 0.42 + 0.72 * s.y;
          spr.position.y = -0.5 + 0.32 * s.y;
          coilM.emissive.setRGB(s.km ? 0.45 : 0, s.km ? 0.2 : 0, 0);
          s.w += ((s.km ? 14 : 0) - s.w) * Math.min(1, dt * 1.6);
          fan.rotation.z -= s.w * dt;
          flows.forEach(f => f.set(s.km && s.y < 0.15 ? 3 : 0));
          const r = $('#krd');
          if (sim && r) {
            const h = s.km
              ? `<b class="ok">KM1 collé, le moteur tourne.</b> ${s.marche ? (s.am ? 'Relâche Marche : 13-14 prend le relais.' : 'Sans 13-14, il s’arrêtera dès que tu relâches.') : 'Auto-maintien : la bobine est alimentée par 13-14.'}`
              : !s.sec
                ? '<b class="ko">Plus de secteur.</b> La bobine est retombée. Rétablis le secteur : la machine va-t-elle repartir seule ?'
                : s.th
                  ? '<b class="ko">Relais thermique déclenché.</b> 95-96 est ouvert : Marche est sans effet tant qu’on ne l’a pas réarmé (et trouvé la cause).'
                  : s.why === 'sec'
                    ? '<b class="ok">Le secteur est revenu et la machine reste arrêtée.</b> C’est voulu : personne ne se fait surprendre.'
                    : s.why === 'am'
                      ? '<b class="warn">Le moteur s’arrête dès que tu relâches Marche :</b> sans 13-14, pas d’auto-maintien.'
                      : 'Au repos : les ressorts tiennent les contacts ouverts. Appuie sur Marche.';
            if (r._h !== h) r.innerHTML = r._h = h;
            // équation du circuit de commande, contact par contact
            const c = (n, v) => `<span class="${v ? 'p' : ''}">${n}</span>`,
              q = `${c('Secteur', s.sec)}<i>·</i>${c('F1 95-96', !s.th)}<i>·</i>${c('S1', !s.arret)}<i>·</i>(${c('S2', s.marche)}<i>+</i>${c('KM1 13-14', s.km && s.am)})<i>=</i>${c('Bobine KM1', s.km)}`,
              k = $('#keq');
            if (k._h !== q) k.innerHTML = k._h = q;
          }
        }
      };
    }
  },

  // ------------------------------------------------------------------ MOTEUR
  mot: {
    n: 'Moteur asynchrone triphasé',
    i: 'motor',
    c: '#1565c0',
    s: 'champ tournant, glissement, inversion',
    mod: 'moteurs',
    cam: [6.5, 3.6, 10],
    zo: 1.05,
    ret: `<ul><li>Trois bobinages décalés de <b>120°</b>, alimentés par trois courants décalés d'un tiers de période, créent un <b>champ magnétique tournant</b>.</li><li>Vitesse du champ : <b>ns = f / p</b> tours par seconde, soit 60 × f / p en tr/min. À 50 Hz : 3 000 tr/min avec 1 paire de pôles, 1 500 avec 2, 1 000 avec 3.</li><li>Le rotor tourne toujours <b>un peu moins vite</b> : c'est le <b>glissement</b>, g = (ns − n) / ns. Sans écart, aucun courant induit, donc aucun couple.</li><li>Pour <b>inverser le sens</b>, on croise <b>deux phases</b>, n'importe lesquelles.</li><li>S'il <b>manque une phase</b>, le moteur arrêté ne démarre plus : il grogne, chauffe et peut griller. C'est le relais thermique ou le disjoncteur moteur qui le sauve.</li></ul>`,
    qz: [
      {
        t: 'Un moteur tourne à l’envers. Que fais-tu, après consignation ?',
        a: [
          'Je permute deux phases',
          'Je permute les trois phases en décalant tout d’un cran',
          'Je croise phase et terre',
          'Je passe du couplage étoile au triangle'
        ],
        x: 'Deux phases croisées inversent l’ordre de succession. Décaler les trois d’un cran garde le même ordre, donc le même sens.'
      },
      {
        t: 'Une plaque indique 1 440 tr/min sous 50 Hz. Combien de paires de pôles ?',
        a: ['2', '1', '3', '4'],
        x: 'La vitesse du champ juste au-dessus est 1 500 tr/min = 60 × 50 / 2, donc 2 paires de pôles.'
      },
      {
        t: 'ns = 1 500 tr/min et n = 1 440 tr/min. Quel est le glissement ?',
        a: ['4 %', '6 %', '1,04 %', '60 %'],
        x: 'g = (1 500 − 1 440) / 1 500 = 60 / 1 500 = 0,04, soit 4 %.'
      },
      {
        t: 'Au démarrage, un moteur grogne sans tourner. Premier soupçon ?',
        a: [
          'Une phase manque',
          'Deux phases sont croisées',
          'La fréquence est trop haute',
          'La terre est trop bonne'
        ],
        x: 'Avec deux phases seulement, le champ ne tourne plus : il va et vient. Fusible fondu, contact ou borne desserrée : à contrôler hors tension.'
      }
    ],
    build(st, G) {
      const P = {},
        T = THREE,
        add = (id, n, r, ex, ...m) => {
          const g = l3Grp(id, ...m);
          G.add(g);
          return (P[id] = { g, n, r, ex });
        };
      const open = Math.PI * 1.5;
      const ring = (r1, r2, len, mat, a0 = Math.PI * 0.5, da = open) => {
        const s = new T.Shape();
        s.absarc(0, 0, r2, a0, a0 + da, false);
        s.absarc(0, 0, r1, a0 + da, a0, true);
        s.closePath();
        const m = l3Mesh(
          new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 40 }),
          mat
        );
        m.position.z = -len / 2;
        return m;
      };
      const cm = l3Mat('#2f7fd0', { roughness: 0.5, metalness: 0.15 }),
        fins = [];
      for (let i = 0; i < 17; i++) {
        const a = Math.PI * 0.56 + (i / 16) * Math.PI * 1.38,
          f = l3Box(0.3, 0.08, 4.4, cm, Math.cos(a) * 2.98, Math.sin(a) * 2.98, 0, 0);
        f.rotation.z = a;
        fins.push(f);
      }
      add(
        'car',
        'Carcasse à ailettes',
        'porte le stator et évacue la chaleur',
        [-2.6, -0.6, -1.6],
        ring(2.68, 2.86, 4.4, cm),
        ...fins,
        l3Box(0.7, 0.25, 3.6, cm, -1.7, -3.1, 0, 0.04),
        l3Box(0.7, 0.25, 3.6, cm, 1.7, -3.1, 0, 0.04),
        l3Box(0.3, 0.7, 3.2, cm, -1.7, -2.75, 0, 0.03),
        l3Box(0.3, 0.7, 3.2, cm, 1.7, -2.75, 0, 0.03)
      );
      add(
        'sta',
        'Stator (tôles)',
        'porte les bobinages et canalise le champ',
        [-1.4, 0.4, 0.4],
        ring(2.15, 2.66, 3.4, L3M.fer())
      );
      // bobinages : trois phases, deux bobines face à face chacune
      const cols = [L3C.L1, '#3a4252', '#b4bac3'],
        phM = cols.map(c => l3Mat(c, { roughness: 0.4, metalness: 0.2 })),
        coils = [];
      for (let k = 0; k < 6; k++) {
        const ph = k % 3,
          a = (k * Math.PI) / 3,
          b = l3Mesh(new T.TorusGeometry(0.62, 0.16, 10, 36), phM[ph]);
        b.scale.set(0.62, 2.35, 1);
        b.rotation.set(Math.PI / 2, 0, 0);
        const g = l3Grp(null, b);
        b.position.set(1.93, 0, 0);
        b.rotation.set(Math.PI / 2, Math.PI / 2, 0);
        g.rotation.z = a;
        coils.push(g);
      }
      add('bob', 'Bobinages des trois phases', 'créent ensemble le champ tournant', [0, 0, 3.8], ...coils);
      // rotor
      const rot = l3Grp(null, l3Cyl(1.42, 3.2, L3M.fer(), 0, 0, 0, 'z', 1.42, 48));
      const cage = l3Grp(null);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        cage.add(l3Cyl(0.09, 3.5, L3M.cu(), Math.cos(a) * 1.43, Math.sin(a) * 1.43, 0, 'z', 0.09, 10));
      }
      [-1.75, 1.75].forEach(z => cage.add(l3Mesh(new T.TorusGeometry(1.4, 0.15, 12, 48), L3M.cu(), 0, 0, z)));
      const mark = l3Box(
        0.16,
        0.9,
        0.06,
        l3Mat('#ff5a5a', { emissive: '#ff2a2a', emissiveIntensity: 0.4 }),
        0,
        0.75,
        1.63,
        0
      );
      rot.add(mark);
      add('rot', 'Rotor', 'est entraîné par le champ, avec un léger retard', [0, 0, 6.6], rot);
      add(
        'cag',
        "Cage d'écureuil",
        'est le siège des courants induits qui font tourner le rotor',
        [4.2, -1.2, 4.5],
        cage
      );
      const arb = l3Grp(
        null,
        l3Cyl(0.36, 7.6, L3M.acier(), 0, 0, 0.6, 'z'),
        l3Box(0.18, 0.2, 1.1, L3M.laiton(), 0, 0.33, 3.7, 0.02)
      );
      add('arb', 'Arbre', 'transmet le mouvement à la machine', [1.2, 3.4, 5], arb);
      const fan = l3Grp(null);
      for (let i = 0; i < 7; i++) {
        const b = l3Box(0.5, 1.5, 0.07, l3Mat('#39465e'), 0, 1.15, 0, 0.02);
        b.rotation.y = 0.6;
        fan.add(l3Grp(null, b));
        fan.children[i].rotation.z = (i / 7) * Math.PI * 2;
      }
      fan.position.z = -2.7;
      add('ven', 'Ventilateur', 'refroidit le moteur', [0, 0, -3.4], fan);
      const plq = l3Plate(1.5, 1.0, (x, w, h) => {
        x.fillStyle = '#d7dbe0';
        x.fillRect(0, 0, w, h);
        l3Txt(x, 'U1  V1  W1', w / 2, h * 0.3, h * 0.2);
        l3Txt(x, 'W2  U2  V2', w / 2, h * 0.68, h * 0.2);
      });
      plq.mesh.position.set(-2.15, 2.75, 0.76);
      add(
        'pab',
        'Boîte à bornes',
        'reçoit les phases et les barrettes de couplage',
        [-1.8, 1.8, 0],
        l3Box(1.8, 1.4, 1.5, cm, -2.15, 2.75, 0, 0.08),
        plq.mesh
      );
      // champ tournant
      const fld = l3Arrow('#ffd53d', 0.09),
        comp = cols.map((c, i) => l3Arrow(['#ff9d5c', '#7f93b8', '#ffffff'][i], 0.045));
      const FG = l3Grp(null, fld, ...comp);
      FG.position.z = 2.25;
      G.add(FG);
      const s = { f: 50, sens: 1, load: 0.5, cut: false, on: false, w: 0, thF: 0, thR: 0, t: 0 };
      return {
        P,
        inner: [FG],
        ui(h) {
          Object.assign(s, { f: 50, sens: 1, load: 0.5, cut: false, on: true, thF: 0, thR: 0 });
          h.innerHTML = `${l3Sl('mf', 'Fréquence (variateur) :', 10, 50, 1, 50)}${l3Sl('ml', 'Charge sur l’arbre :', 0, 100, 5, 50)}<div class="l3-chips"><button id="mon" class="on">Arrêter</button><button id="mi">Croiser L2 et L3</button><button id="mc">Couper une phase</button></div><div class="l3-read" id="mrd"></div><p class="l3-note">Moteur dessiné à 1 paire de pôles, bobinage simplifié, vu côté arbre et ralenti environ 80 fois. Flèche jaune : le champ. Repère rouge : le rotor, qui prend du retard.</p>`;
          $('#mf').oninput = () => {
            s.f = +$('#mf').value;
            $('#mfv').textContent = s.f + ' Hz';
          };
          $('#ml').oninput = () => {
            s.load = $('#ml').value / 100;
            $('#mlv').textContent = $('#ml').value + ' % du nominal';
          };
          $('#mf').oninput();
          $('#ml').oninput();
          $('#mon').onclick = e => {
            s.on = !s.on;
            e.target.textContent = s.on ? 'Arrêter' : 'Démarrer';
            e.target.classList.toggle('on', s.on);
          };
          $('#mi').onclick = e => {
            s.sens *= -1;
            e.target.classList.toggle('on', s.sens < 0);
          };
          $('#mc').onclick = e => {
            s.cut = !s.cut;
            e.target.textContent = s.cut ? 'Remettre la phase' : 'Couper une phase';
            e.target.classList.toggle('on', s.cut);
          };
        },
        upd(dt, sim) {
          const run = sim && s.on;
          FG.visible = run;
          const ns = 60 * s.f, // tr/min, p = 1
            g = 0.005 + 0.045 * s.load * (50 / Math.max(s.f, 10)), // glissement, couple constant
            n = ns * (1 - g);
          s.g = g;
          const slow = 80,
            wF = ((ns / 60) * 2 * Math.PI) / slow;
          // un moteur lancé puis privé d'une phase peut continuer (mal) ; arrêté, il ne repart pas
          const tgt = run
            ? s.cut
              ? Math.abs(s.w) > 0.5 * wF
                ? -s.sens * wF * (s.load > 0.6 ? 0 : 0.93)
                : 0
              : -s.sens * wF * (1 - g)
            : 0;
          s.w += (tgt - s.w) * Math.min(1, dt * 1.8);
          s.thR += s.w * dt;
          rot.rotation.z = cage.rotation.z = arb.rotation.z = fan.rotation.z = s.thR;
          if (run) s.thF += wF * dt;
          const i = [0, 1, 2].map(k => {
            if (s.cut) return k === 2 ? 0 : k ? -Math.cos(s.thF) : Math.cos(s.thF);
            return Math.cos(s.thF - (s.sens * k * 2 * Math.PI) / 3);
          });
          let bx = 0,
            by = 0;
          i.forEach((v, k) => {
            const a = (-k * 2 * Math.PI) / 3,
              x = Math.cos(a) * v * 0.95,
              y = Math.sin(a) * v * 0.95;
            comp[k].to(x, y, 0);
            bx += x;
            by += y;
            phM[k].emissive.set(run ? '#ff8a1f' : '#000000');
            phM[k].emissiveIntensity = run ? Math.abs(v) * 0.75 : 0;
          });
          fld.to(bx * 1.25, by * 1.25, 0);
          const r = $('#mrd');
          if (sim && r) {
            const st0 = Math.abs(s.w) < 0.05 * wF;
            const h = !s.on
              ? 'Moteur à l’arrêt.'
              : s.cut
                ? st0
                  ? '<b class="ko">Il grogne et ne démarre pas !</b> Avec deux phases, le champ ne tourne plus : il va et vient. Les bobinages chauffent vite.'
                  : '<b class="warn">Marche en deux phases :</b> déjà lancé et peu chargé, il continue, mais les deux phases restantes sont surchargées. La protection thermique doit couper.'
                : `Champ : <b>${l3f(ns, 0)} tr/min</b> · Rotor : <b>${l3f(n, 0)} tr/min</b> · Glissement : <b>${l3f(g * 100, 1)} %</b><br>Sens ${s.sens > 0 ? 'direct : horaire, vu du côté de l’arbre' : 'inversé'}. ns = 60 × ${s.f} / 1 = ${l3f(ns, 0)} tr/min.`;
            if (r._h !== h) r.innerHTML = r._h = h;
          }
        }
      };
    }
  },

  // ------------------------------------------------------------------ TRANSFORMATEUR
  tra: {
    n: 'Transformateur monophasé',
    i: 'wave',
    c: '#2e7d32',
    s: 'flux, rapport de transformation',
    mod: 'alternatif',
    cam: [6, 4, 13],
    tgt: [1.1, -0.4, 0],
    ret: `<ul><li>Le primaire crée un <b>flux magnétique alternatif</b> dans le circuit en tôles ; ce flux traverse le secondaire et y induit une tension. Aucun fil ne relie les deux côtés : c'est l'<b>isolement galvanique</b>.</li><li>Rapport de transformation : <b>m = U2 / U1 = N2 / N1</b>. Pour les courants, c'est l'inverse : I1 = m × I2.</li><li>En <b>continu</b>, le flux ne varie plus : <b>aucune tension au secondaire</b>. Le primaire n'est plus limité que par sa résistance et surchauffe.</li><li>Le noyau est <b>feuilleté</b> (tôles isolées entre elles) pour réduire les courants de Foucault, donc l'échauffement.</li><li>En <b>TBTS</b> (12 V de la salle de bains), il faut un transformateur de <b>sécurité</b>, et on ne relie jamais le secondaire à la terre.</li></ul>`,
    qz: [
      {
        t: 'N1 = 460 spires sous 230 V, N2 = 48 spires. Quelle tension au secondaire ?',
        a: ['24 V', '48 V', '12 V', '2 204 V'],
        x: 'U2 = U1 × N2 / N1 = 230 × 48 / 460 = 24 V.'
      },
      {
        t: 'On alimente le primaire avec une batterie. Que donne le secondaire en régime établi ?',
        a: ['0 V', 'La même tension', 'La tension divisée par le rapport', 'Une tension alternative 50 Hz'],
        x: 'Pas de variation de flux, pas de tension induite.'
      },
      {
        t: 'Un transfo 230 V / 12 V alimente 60 W au secondaire. Quel est le courant au secondaire ?',
        a: ['5 A', '0,26 A', '12 A', '60 A'],
        x: 'I2 = P / U2 = 60 / 12 = 5 A. Au primaire, environ 60 / 230 = 0,26 A : la très basse tension demande de gros courants.'
      },
      {
        t: 'Pourquoi le noyau est-il fait de tôles fines isolées ?',
        a: [
          'Pour limiter les courants de Foucault',
          'Pour l’alléger',
          'Pour augmenter la tension',
          'Pour le visser plus facilement'
        ],
        x: 'Un bloc massif serait le siège de courants induits importants et chaufferait beaucoup.'
      }
    ],
    build(st, G) {
      const P = {},
        T = THREE,
        add = (id, n, r, ex, ...m) => {
          const g = l3Grp(id, ...m);
          G.add(g);
          return (P[id] = { g, n, r, ex });
        };
      // tôles
      const plates = [],
        fm = l3Mat('#7d8896', { metalness: 0.6, roughness: 0.45 });
      const shp = new T.Shape();
      shp.moveTo(-2.7, -2.5).lineTo(2.7, -2.5).lineTo(2.7, 2.5).lineTo(-2.7, 2.5).closePath();
      const hole = new T.Path();
      hole.moveTo(-1.5, -1.4).lineTo(1.5, -1.4).lineTo(1.5, 1.4).lineTo(-1.5, 1.4).closePath();
      shp.holes.push(hole);
      const pg = new T.ExtrudeGeometry(shp, { depth: 0.09, bevelEnabled: false });
      for (let i = 0; i < 10; i++) {
        const m = l3Mesh(pg, fm, 0, 0, -0.62 + i * 0.125);
        plates.push(m);
      }
      const noy = add(
        'noy',
        'Circuit magnétique feuilleté',
        'conduit le flux du primaire vers le secondaire',
        [0, 0, -1.8],
        ...plates
      );
      const pm = L3M.cu(),
        pr = l3Grp(null, l3Coil(0.98, 2.3, 14, 0.072, pm, 0.92));
      pr.position.set(-2.1, 0, 0);
      add('pri', 'Enroulement primaire', 'reçoit la tension du réseau et crée le flux', [-2.4, 0, 0.8], pr);
      const sm = l3Mat('#e0a04a', { metalness: 0.85, roughness: 0.3 }),
        se = l3Grp(null);
      se.position.set(2.1, 0, 0);
      add('sec', 'Enroulement secondaire', 'fournit la tension transformée au récepteur', [2.4, 0, 0.8], se);
      add(
        'bor',
        'Bornes',
        'raccordent le réseau et le récepteur',
        [0, -1.4, 0],
        l3Box(6.6, 0.25, 2.6, l3Mat('#7a4a2a', { roughness: 0.8 }), 0, -2.75, 0, 0.05),
        ...[-2.6, -1.7, 1.7, 2.6].map(x => l3Cyl(0.16, 0.45, L3M.laiton(), x, -2.45, 1.05))
      );
      const bm = new T.MeshStandardMaterial({
          color: '#fff3cf',
          emissive: '#ffc94d',
          emissiveIntensity: 0,
          roughness: 0.25,
          transparent: true,
          opacity: 0.92
        }),
        bulb = l3Mesh(new T.SphereGeometry(0.55, 24, 18), bm, 5, -0.9, 1),
        bl = new T.PointLight('#ffcf6a', 0, 9);
      bl.position.set(5, -0.6, 1.4);
      const lmp = l3Grp(
        'lam',
        bulb,
        l3Cyl(0.3, 0.6, L3M.acier(), 5, -1.6, 1),
        l3Cyl(0.6, 0.35, L3M.noir(), 5, -2.05, 1),
        bl
      );
      bulb.userData.ghost = false;
      G.add(lmp);
      P.lam = { g: lmp, n: 'Récepteur', r: 'utilise l’énergie transmise par le flux', ex: [1.6, 0, 0] };
      const ws = l3Grp(
        null,
        l3Tube(
          [
            [1.7, -2.3, 1.05],
            [2.4, -2.45, 2.0],
            [4.4, -2.3, 1.6],
            [4.85, -2.1, 1.2]
          ],
          0.05,
          l3Mat('#d9dde4'),
          40
        ),
        l3Tube(
          [
            [2.6, -2.3, 1.05],
            [3.2, -2.35, 1.5],
            [4.6, -2.3, 0.8],
            [5.1, -2.1, 0.9]
          ],
          0.05,
          l3Mat('#d9dde4'),
          40
        )
      );
      G.add(ws);
      const loop = [
          [-2.1, -1.9, 0.6],
          [-2.1, 1.95, 0.6],
          [2.1, 1.95, 0.6],
          [2.1, -1.95, 0.6],
          [-2.1, -1.95, 0.6]
        ],
        fF = l3Flow(st, loop, '#7dffcb', { parent: G, top: true, r: 0.09, n: 34 });
      let nT = 0;
      const turns = N2 => {
        const n = Math.max(1, Math.round((N2 / 460) * 14));
        if (n === nT) return;
        nT = n;
        se.children.forEach(c => c.geometry.dispose());
        se.clear();
        se.add(l3Coil(0.98, Math.max(0.25, 2.3 * Math.min(1, n / 10)), n, n < 5 ? 0.12 : 0.072, sm, 0.92));
      };
      turns(48);
      const s = { N2: 48, P: 40, dc: false, t: 0, on: false, puls: 0 };
      return {
        P,
        inner: [ws],
        ui(h) {
          Object.assign(s, { N2: 48, P: 40, dc: false, puls: 0 });
          h.innerHTML = `${l3Sl('tn', 'Spires au secondaire N2 :', 24, 460, 4, 48)}${l3Sl('tp', 'Puissance demandée :', 0, 100, 5, 40)}<div class="l3-chips"><button id="tac" class="on">Réseau 230 V ~ 50 Hz</button><button id="tdc">Batterie 12 V ⎓</button></div><div class="l3-read" id="trd"></div><p class="l3-note">Transformateur supposé parfait (sans pertes). N1 = 460 spires ; les spires dessinées sont en proportion. Souvent, les deux enroulements sont en réalité bobinés l'un sur l'autre.</p>`;
          const up = () => {
            s.N2 = +$('#tn').value;
            s.P = +$('#tp').value;
            $('#tnv').textContent = s.N2;
            $('#tpv').textContent = s.P + ' W';
            turns(s.N2);
          };
          $('#tn').oninput = $('#tp').oninput = up;
          up();
          const md = dc => {
            s.dc = dc;
            s.puls = 1;
            $('#tac').classList.toggle('on', !dc);
            $('#tdc').classList.toggle('on', dc);
          };
          $('#tac').onclick = () => md(false);
          $('#tdc').onclick = () => md(true);
        },
        upd(dt, sim) {
          s.t += dt;
          s.puls = Math.max(0, s.puls - dt * 2.5);
          const ph = Math.sin(s.t * 2.4);
          fF.set(!sim ? 0 : s.dc ? 0.0002 : ph * 5.5 || 0.001, s.dc ? '#8fa3c4' : '#7dffcb');
          const lit = sim ? (s.dc ? s.puls * 0.5 : Math.sqrt(s.P / 100)) : 0;
          bm.emissiveIntensity = lit * 2.4;
          bl.intensity = lit * 26;
          pm.emissive.setRGB(sim && s.dc ? 0.75 : sim ? 0.12 : 0, sim && s.dc ? 0.12 : 0.04, 0);
          const r = $('#trd');
          if (sim && r) {
            const U2 = (230 * s.N2) / 460,
              h = s.dc
                ? '<b class="ko">U2 = 0 V.</b> Une brève impulsion au branchement, puis plus rien : le flux est constant. Et le primaire chauffe, car seule la faible résistance du fil limite le courant.'
                : `m = N2 / N1 = ${s.N2} / 460 = <b>${l3f(s.N2 / 460, 3)}</b> · U2 = 230 × ${l3f(s.N2 / 460, 3)} = <b>${l3f(U2, 0)} V</b><br>I2 = ${s.P} / ${l3f(U2, 0)} = <b>${l3A(s.P / U2)}</b> · I1 = ${s.P} / 230 = <b>${l3A(s.P / 230)}</b>`;
            if (r._h !== h) r.innerHTML = r._h = h;
          }
        }
      };
    }
  }
};

/** Écran d'un appareil : Explorer · Faire marcher · Se tester. */
function autopsie(k, back) {
  const D = L3_DEV[k],
    st0 = l3S();
  l3Screen({ t: D.n, c: D.c, mod: D.mod, back }, (host, pan) => {
    const st = l3Stage(host, {
      cam: D.cam,
      min: 5,
      fov: 40,
      wide: 1.1,
      polar: Math.PI * 0.85,
      tgt: D.tgt,
      max: 34,
      bg: '#1c2843',
      env: 0.8
    });
    const G = new THREE.Group();
    st.scene.add(G);
    const X = D.build(st, G),
      P = X.P,
      ids = Object.keys(P);
    const TG = D.tgt || [0, 0, 0],
      home3 = (k = 1) =>
        st.fly(
          D.cam.map((v, i) => TG[i] + (v - TG[i]) * k),
          TG,
          700
        );
    let mode = 'voir',
      ex = 0,
      exT = 0,
      sel = null;
    // surbrillance
    const mats = {};
    ids.forEach(id => {
      mats[id] = [];
      P[id].g.traverse(n => n.material && n.material.emissive && mats[id].push(n.material));
    });
    const tag = st.label(G, '', 0, 'sel');
    tag.show(false);
    const mark = id => {
      sel = id;
      tag.show(!!id);
      if (id) {
        const b = new THREE.Box3().setFromObject(P[id].g),
          o = new THREE.Object3D();
        b.getCenter(o.position);
        o.position.y = b.max.y + 0.35;
        P[id].g.parent.worldToLocal(o.position);
        P[id].g.add(o);
        o.position.sub(P[id].g.position);
        if (tag.tmp) tag.tmp.removeFromParent();
        tag.obj = tag.tmp = o;
        tag.set(esc(P[id].n));
      }
    };
    st.tick((dt, t) => {
      const e0 = ex,
        zo = D.zo || 0.45;
      ex += (exT - ex) * Math.min(1, dt * 6);
      // la caméra recule à mesure que l'appareil s'éclate
      if (Math.abs(exT - ex) > 0.01) st.flying = null;
      if (!st.flying)
        st.cam.position
          .sub(st.ctl.target)
          .multiplyScalar((1 + ex * zo) / (1 + e0 * zo))
          .add(st.ctl.target);
      ids.forEach(id => P[id].g.position.set(...P[id].ex.map(v => v * ex)));
      (X.inner || []).forEach(g => (g.visible = ex < 0.04));
      X.upd(dt, mode === 'sim');
      if (sel)
        mats[sel].forEach(m => {
          m.emissive.set('#ffcf1a');
          m.emissiveIntensity = 0.32 + 0.16 * Math.sin(t * 5);
        });
    });
    const unmark = () => {
      if (sel)
        mats[sel].forEach(m => {
          m.emissive.set('#000000');
          m.emissiveIntensity = 1;
        });
      mark(null);
    };
    const info = id => {
      unmark();
      mark(id);
      const b = $('#aut-i');
      if (b) b.innerHTML = `<b>${esc(P[id].n)}</b> : ${P[id].r}.`;
      $$('[data-p]').forEach(x => x.classList.toggle('on', x.dataset.p === id));
    };
    const bar = `<div class="l3-tabs">${[
      ['voir', 'Explorer'],
      ['sim', 'Faire marcher'],
      ['test', 'Se tester']
    ]
      .map(([m, n]) => `<button data-md="${m}">${n}</button>`)
      .join('')}</div><div id="aut"></div>`;
    pan.innerHTML = bar;
    const set = m => {
      mode = m;
      unmark();
      exT = ex = 0;
      $$('[data-md]').forEach(b => b.classList.toggle('on', b.dataset.md === m));
      const h = $('#aut');
      if (m === 'voir') {
        h.innerHTML = `${l3Sl('exs', 'Vue éclatée', 0, 100, 1, 0)}<div class="l3-read" id="aut-i">Fais tourner l'appareil au doigt, éclate-le, puis touche une pièce pour savoir à quoi elle sert.</div><div class="l3-chips">${ids.map(id => `<button data-p="${id}">${esc(P[id].n)}</button>`).join('')}</div><details class="l3-ret" open><summary>À retenir</summary>${D.ret}</details>`;
        $('#exs').oninput = e => {
          exT = e.target.value / 100;
          $('#exsv').textContent = e.target.value + ' %';
        };
        $$('[data-p]').forEach(b => (b.onclick = () => info(b.dataset.p)));
        st.pick([G], id => mode === 'voir' && info(id));
        home3();
      } else if (m === 'sim') {
        st.pick([G], () => {});
        X.ui(h);
        home3();
      } else test(h);
    };
    // 5 pièces à toucher, puis 4 questions
    const test = h => {
      const todo = shuf(ids.filter(i => i !== 'boit')).slice(0, 5),
        n = todo.length + D.qz.length;
      let i = 0,
        good = 0,
        miss = 0;
      exT = ex = 0.55;
      home3(1 + 0.55 * (D.zo || 0.45));
      const part = () => {
        if (i >= todo.length) return quest(0);
        const id = todo[i];
        miss = 0;
        unmark();
        h.innerHTML = `<div class="l3-q"><small>Pièce ${i + 1} / ${todo.length}</small><p>Touche dans la 3D la pièce qui a ce rôle : « ${P[id].r} ».</p><div class="l3-fb"></div><button class="btn ghost" id="l3dn">Je ne sais pas</button></div>`;
        l3Top();
        const fin = ok => {
          st.pick([G], () => {});
          mark(id);
          if (ok) good++;
          bump(ok, ok ? 8 : 1);
          $('.l3-fb', h).innerHTML =
            `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Exact.' : 'La voici.'}</b> ${esc(P[id].n)} : ${P[id].r}.</div>`;
          const b = $('#l3dn');
          b.className = 'btn y';
          b.textContent = 'Continuer';
          b.onclick = () => (i++, part());
        };
        $('#l3dn').onclick = () => fin(false);
        st.pick([G], got => {
          if (got === id) return fin(miss === 0);
          miss++;
          if (miss >= 2) return fin(false);
          $('.l3-fb', h).innerHTML =
            `<div class="fb ko">Ça, c'est : ${esc(P[got].n)}. Encore un essai.</div>`;
        });
      };
      const Q = shuf(D.qz);
      const quest = j => {
        unmark();
        if (exT) ((exT = ex = 0), home3());
        if (j >= Q.length) {
          const p = good / n,
            stars = p >= 0.95 ? 3 : p >= 0.7 ? 2 : p >= 0.4 ? 1 : 0;
          st0.aut[k] = Math.max(st0.aut[k] || 0, stars);
          save();
          return l3End(h, {
            stars,
            t: `${good} / ${n}`,
            m:
              stars === 3
                ? 'Tu connais cet appareil par cœur.'
                : 'Refais un tour dans « Faire marcher », puis retente les 3 étoiles.',
            on: () => set('test'),
            back
          });
        }
        l3Ask(h, Q[j], () => quest(j + 1), {
          on: ok => {
            if (ok) good++;
            bump(ok, ok ? 10 : 2);
          }
        });
      };
      part();
    };
    $$('[data-md]').forEach(b => (b.onclick = () => set(b.dataset.md)));
    set('voir');
    L3.dbg = {
      set,
      X,
      get sel() {
        return sel;
      },
      exp: v => (exT = v)
    };
  });
}

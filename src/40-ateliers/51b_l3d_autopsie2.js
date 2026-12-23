/**
 * Labo 3D : appareils ouverts (suite) — chauffe-eau et télérupteur
 *
 * Même contrat que 51_l3d_autopsie.js : build(st, G) → { P (pièces), inner, ui(h), upd(dt, sim) }.
 */

/** Cylindre ouvert sur l'avant (coupe), angle d'ouverture en degrés. */
const l3Half = (r, h, mat, y = 0, open = 110, cap = false) =>
  l3Mesh(
    new THREE.CylinderGeometry(
      r,
      r,
      h,
      48,
      1,
      !cap,
      ((open / 2) * Math.PI) / 180,
      ((360 - open) * Math.PI) / 180
    ),
    mat,
    0,
    y,
    0
  );

L3_DEV.ce = {
  n: 'Chauffe-eau à accumulation',
  i: 'drop',
  c: '#00838f',
  s: 'résistance, thermostat, anode, groupe de sécurité',
  mod: 'energie',
  cam: [5, 1.6, 11],
  tgt: [0, -0.5, 0],
  zo: 0.55,
  ret: `<ul><li>L'eau froide entre <b>en bas</b>, l'eau chaude sort <b>par le haut</b> : la chaude est plus légère, les deux se mélangent peu.</li><li>Énergie à fournir : <b>E (Wh) = litres × 1,163 × écart de température</b>. 200 L de 15 à 60 °C : environ 10,5 kWh.</li><li>Le <b>thermostat de régulation</b> maintient la consigne. Le <b>thermostat de sécurité</b> coupe tout si l'eau devient trop chaude ; il se réarme à la main, après avoir cherché pourquoi.</li><li>L'eau se dilate de près de 3 % en chauffant : le <b>groupe de sécurité</b> goutte pendant la chauffe, c'est normal. On ne bouche <b>jamais</b> sa sortie.</li><li>L'<b>anode</b> en magnésium se laisse ronger à la place de la cuve : on la contrôle et on la remplace.</li><li>Avant d'ouvrir le capot : <b>consigner</b> la puissance <b>et</b> le contacteur jour-nuit, puis vérifier l'absence de tension.</li></ul>`,
  qz: [
    {
      t: 'Le groupe de sécurité goutte pendant la chauffe. Que fais-tu ?',
      a: [
        'Rien, c’est normal',
        'Je bouche la sortie',
        'Je remplace la résistance',
        'Je baisse le différentiel'
      ],
      x: 'L’eau se dilate en chauffant et le groupe évacue ce surplus, quelques litres par chauffe. Boucher la sortie ferait monter la pression jusqu’à l’éclatement. S’il coule sans arrêt, on contrôle le groupe et la pression du réseau.'
    },
    {
      t: '150 L à chauffer de 15 à 55 °C. Quelle énergie, environ ?',
      a: ['7 kWh', '0,7 kWh', '70 kWh', '15 kWh'],
      x: 'E = 150 × 1,163 × 40 = 6 978 Wh, soit environ 7 kWh. Avec une résistance de 2 kW, il faut 3 h 30.'
    },
    {
      t: 'Il y a 230 V aux bornes, mais 0 A et de l’eau froide. Quelle piste d’abord ?',
      a: ['Thermostat de sécurité déclenché', 'Anode usée', 'Groupe de sécurité bloqué', 'Contacteur ouvert'],
      x: 'La tension arrive, donc le contacteur est fermé. Sans courant, le circuit est ouvert dans l’appareil : sécurité thermique déclenchée ou résistance coupée. On consigne, puis on mesure à l’ohmmètre.'
    },
    {
      t: 'Le différentiel saute au début des heures creuses. Quelle pièce soupçonner ?',
      a: ['La résistance', 'L’anode', 'L’isolant', 'Le groupe de sécurité'],
      x: 'À cette heure, le chauffe-eau démarre. L’entartrage fait surchauffer la résistance, sa gaine se perce et le courant fuit vers l’eau, reliée à la terre.'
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
    const dbl = (c, o) => l3Mat(c, { side: T.DoubleSide, ...o });
    add(
      'env',
      'Enveloppe',
      'protège et habille l’appareil',
      [-4.6, 0, -0.6],
      l3Half(1.95, 6.2, dbl('#e9ecef', { roughness: 0.4 }), 0.2)
    );
    add(
      'iso',
      'Isolant',
      'garde l’eau chaude pendant des heures',
      [-2.4, 0, -0.6],
      l3Half(1.86, 5.7, dbl('#f3d47a', { roughness: 0.95 }), 0.25),
      l3Half(1.68, 5.65, dbl('#e5c05c', { roughness: 0.95 }), 0.25)
    );
    const top = l3Mesh(
      new T.SphereGeometry(1.6, 40, 16, Math.PI * 0.8, Math.PI * 1.4, 0, Math.PI / 2),
      dbl('#7f8da3', { metalness: 0.6, roughness: 0.4 }),
      0,
      2.45,
      0
    );
    top.scale.y = 0.35;
    add(
      'cuv',
      'Cuve en acier émaillé',
      'contient l’eau sous la pression du réseau',
      [0, 0, -2.6],
      l3Half(1.6, 4.9, dbl('#7f8da3', { metalness: 0.6, roughness: 0.4 })),
      top
    );
    const hot = l3Mat('#ff6a3d', { transparent: true, opacity: 0.42, depthWrite: false, roughness: 0.2 }),
      cold = l3Mat('#3fa0e8', { transparent: true, opacity: 0.42, depthWrite: false, roughness: 0.2 }),
      wh = l3Mesh(new T.CylinderGeometry(1.5, 1.5, 1, 40), hot),
      wc = l3Mesh(new T.CylinderGeometry(1.5, 1.5, 1, 40), cold),
      water = l3Grp(null, wh, wc);
    G.add(water);
    // résistance en épingle
    const rm = l3Mat('#a8693a', { metalness: 0.8, roughness: 0.4 }),
      loop = (x, z) =>
        l3Tube(
          [
            [x, -2.5, z],
            [x, -0.9, z],
            [x * 0.5, -0.45, z],
            [0, -0.35, z],
            [-x * 0.5, -0.45, z],
            [-x, -0.9, z],
            [-x, -2.5, z]
          ],
          0.085,
          rm,
          70
        );
    add(
      'res',
      'Résistance',
      'transforme le courant en chaleur (effet Joule)',
      [0, -2.2, 2.4],
      loop(0.62, 0.32),
      loop(0.62, -0.05)
    );
    add(
      'ano',
      'Anode en magnésium',
      'se corrode à la place de la cuve',
      [2.6, -1.2, 1],
      l3Cyl(0.13, 2.7, l3Mat('#cfd6dc', { metalness: 0.5, roughness: 0.7 }), 1, -1.1, -0.35)
    );
    const led = l3Mat('#ff5a3c', { emissive: '#ff3b1f', emissiveIntensity: 0 });
    add(
      'the',
      'Thermostats et capot',
      'régulent la température et coupent en cas de surchauffe',
      [0, -3.1, 1.6],
      l3Cyl(0.055, 2.1, L3M.laiton(), 0, -1.4, 0.55),
      l3Cyl(0.95, 0.12, L3M.acier(), 0, -2.6, 0),
      l3Box(0.95, 0.42, 0.7, L3M.noir(), 0, -2.88, 0.15, 0.06),
      l3Cyl(0.1, 0.1, led, 0.28, -2.88, 0.52, 'z'),
      l3Cyl(0.13, 0.12, L3M.blanc(), -0.2, -2.88, 0.52, 'z')
    );
    add(
      'sor',
      'Tube d’eau chaude',
      'puise l’eau tout en haut',
      [-2.7, 0.8, 1.2],
      l3Tube(
        [
          [-0.95, 2.35, 0],
          [-0.95, 0, 0],
          [-0.95, -3.6, 0]
        ],
        0.09,
        L3M.cu(),
        60
      )
    );
    const drip = l3Mesh(
      new T.SphereGeometry(0.09, 12, 10),
      l3Mat('#7cc6ff', { transparent: true, opacity: 0.9 })
    );
    G.add(drip);
    drip.visible = false;
    add(
      'gro',
      'Arrivée froide et groupe de sécurité',
      'évacue la dilatation et protège de la surpression',
      [2.3, -1.6, 1.2],
      l3Tube(
        [
          [0.95, -2.2, 0],
          [0.95, -3.6, 0]
        ],
        0.09,
        l3Mat('#3f8fd6', { metalness: 0.5, roughness: 0.4 }),
        20
      ),
      l3Box(0.55, 0.7, 0.45, L3M.laiton(), 0.95, -3.85, 0, 0.08),
      l3Cyl(0.15, 0.35, l3Mat('#d8342a'), 1.4, -3.85, 0, 'x'),
      l3Cyl(0.13, 0.35, l3Mat('#2f6fd0'), 0.95, -3.85, 0.4, 'z'),
      l3Cyl(0.16, 0.4, L3M.gris(), 0.95, -4.35, 0)
    );
    const fc = l3Flow(
        st,
        [
          [0.95, -5, 0.02],
          [0.95, -2, 0.02]
        ],
        '#5bb8ff',
        { parent: G, top: true, r: 0.075, n: 9 }
      ),
      fh = l3Flow(
        st,
        [
          [-0.95, 2.3, 0.02],
          [-0.95, 0, 0.02],
          [-0.95, -4.6, 0.02]
        ],
        '#ff8a5c',
        { parent: G, top: true, r: 0.075, n: 16 }
      );
    const s = { set: 60, q: 0, on: true, T: 15, h: 0, t: 0, kwh: 0, fault: false, cut: false };
    const V = 200,
      PW = 2200;
    return {
      P,
      inner: [water, fc.m, fh.m],
      ui(h) {
        Object.assign(s, { set: 60, q: 0, on: true, T: 15, h: 0.0, kwh: 0, fault: false, cut: false, t: 0 });
        h.innerHTML = `${l3Sl('cc', 'Consigne du thermostat :', 45, 65, 1, 60)}<div class="l3-chips"><button id="con" class="on">Heures creuses : chauffe</button><button id="cdo">Ouvrir le robinet</button><button id="cfu">Percer la résistance</button></div><div class="l3-read" id="crd"></div><p class="l3-note">Cuve de 200 L, résistance de 2 200 W, eau froide à 15 °C. Une seconde ici vaut environ 10 minutes. Le mélange chaud-froid est simplifié.</p>`;
        $('#cc').oninput = () => {
          s.set = +$('#cc').value;
          $('#ccv').textContent = s.set + ' °C';
        };
        $('#cc').oninput();
        $('#con').onclick = e => {
          s.on = !s.on;
          s.cut = false;
          e.target.textContent = s.on ? 'Heures creuses : chauffe' : 'Heures pleines : arrêt';
          e.target.classList.toggle('on', s.on);
        };
        $('#cdo').onclick = e => {
          s.q = s.q ? 0 : 1;
          e.target.textContent = s.q ? 'Fermer le robinet' : 'Ouvrir le robinet';
          e.target.classList.toggle('on', !!s.q);
        };
        $('#cfu').onclick = e => {
          s.fault = !s.fault;
          s.cut = false;
          e.target.textContent = s.fault ? 'Remplacer la résistance' : 'Percer la résistance';
          e.target.classList.toggle('on', s.fault);
        };
      },
      upd(dt, sim) {
        s.t += dt;
        const hr = dt / 6; // heures simulées
        // T : température moyenne de la cuve ; vol : part d'eau encore chaude
        const heat = sim && s.on && !s.cut && !(s.fault && (s.cut = true)) && s.T < s.set - 0.2;
        if (sim) {
          if (s.q) s.T = 15 + (s.T - 15) * Math.exp(-hr * 1.5);
          if (heat) {
            s.T += (PW * hr) / (V * 1.163);
            s.kwh += (PW * hr) / 1000;
          }
        }
        const frac = sim ? Math.max(0.02, Math.min(0.98, (s.T - 15) / (s.set - 15))) : 0.7,
          H = 4.7,
          y0 = -2.35;
        wh.scale.y = H * frac;
        wh.position.y = y0 + H - (H * frac) / 2;
        wc.scale.y = H * (1 - frac);
        wc.position.y = y0 + (H * (1 - frac)) / 2;
        rm.emissive.set('#ff4a12');
        rm.emissiveIntensity = heat ? 0.9 + Math.sin(s.t * 6) * 0.15 : 0;
        led.emissiveIntensity = heat ? 1.6 : 0;
        fc.set(sim && s.q ? 2.4 : 0);
        fh.set(sim && s.q ? 2.4 : 0);
        drip.visible = heat;
        const d = (s.t * 0.9) % 1;
        drip.position.set(0.95, -4.6 - d * d * 1.6, 0);
        const r = $('#crd');
        if (sim && r) {
          const need = (V * 1.163 * Math.max(0, s.set - s.T)) / 1000,
            h = s.cut
              ? '<b class="ko">Le différentiel 30 mA a coupé.</b> La gaine de la résistance est percée : le courant fuit dans l’eau, reliée à la terre. On consigne, on vide la cuve et on remplace la résistance.'
              : `Température moyenne : <b>${l3f(s.T, 0)} °C</b> · Courant : <b>${heat ? l3A(PW / 230) : '0 A'}</b> · Consommé : <b>${l3f(s.kwh, 1)} kWh</b><br>${heat ? `Reste ${V} × 1,163 × ${l3f(s.set - s.T, 0)} = ${l3f(need, 1)} kWh, soit ${l3f(need / (PW / 1000), 1)} h. Le groupe de sécurité goutte : normal.` : s.on ? 'Consigne atteinte : le thermostat a coupé.' : 'Le contacteur jour-nuit est ouvert : l’eau garde sa chaleur grâce à l’isolant.'}`;
          if (r._h !== h) r.innerHTML = r._h = h;
        }
      }
    };
  }
};

L3_DEV.tl = {
  n: 'Télérupteur',
  i: 'bulb',
  c: '#ad6800',
  s: 'bobine, cliquet, contact qui garde sa position',
  mod: 'eclairage',
  cam: [4.6, 2.2, 12.6],
  tgt: [0.4, 0, 0],
  ret: `<ul><li>Un appui sur un poussoir alimente la <b>bobine</b> (A1-A2) une fraction de seconde. Le noyau pousse un <b>cliquet</b> qui fait basculer le contact.</li><li>Le contact <b>garde sa position</b> sans courant : contrairement au contacteur, la bobine ne consomme rien entre deux appuis.</li><li>Les poussoirs se câblent <b>en parallèle</b>, avec deux fils seulement : on ajoute un point de commande quand on veut.</li><li>Deux circuits à ne pas confondre : la <b>commande</b> (poussoirs, bobine) et la <b>puissance</b> (contact 1-2, lampes).</li><li>Panne : « clac » mais pas de lumière → contact ou lampes. Pas de « clac » → poussoir, tension ou bobine.</li></ul>`,
  qz: [
    {
      t: 'Que se passe-t-il quand on relâche le poussoir ?',
      a: [
        'Le contact garde sa position',
        'La lampe s’éteint',
        'La bobine reste alimentée',
        'Le contact clignote'
      ],
      x: 'La bobine n’a servi qu’à faire basculer la mécanique. Le cliquet maintient le contact sans aucun courant.'
    },
    {
      t: 'On entend le « clac », mais la lampe reste éteinte. Où chercher ?',
      a: ['Contact 1-2 ou circuit des lampes', 'Bobine coupée', 'Poussoir défectueux', 'Fil A2 coupé'],
      x: 'Le « clac » prouve que la commande fonctionne : poussoir, fils et bobine sont bons. Le défaut est donc côté puissance.'
    },
    {
      t: 'Comment ajouter un point de commande ?',
      a: [
        'Un poussoir en parallèle',
        'Un poussoir en série',
        'Un va-et-vient en série',
        'Un second télérupteur'
      ],
      x: 'En parallèle, chaque poussoir alimente à lui seul la bobine. En série, il faudrait appuyer partout en même temps.'
    },
    {
      t: 'Un meuble appuie en permanence sur un poussoir. Quel risque ?',
      a: ['La bobine chauffe', 'La lampe clignote', 'Le disjoncteur saute aussitôt', 'Rien du tout'],
      x: 'Beaucoup de bobines sont prévues pour des impulsions : alimentées sans arrêt, elles chauffent. Et les autres poussoirs ne répondent plus.'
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
    // boîtier : un seul module, coupé
    const bx = L3M.blanc();
    add(
      'boi',
      'Boîtier d’un module',
      'se clipse sur le rail, 18 mm de large',
      [0, 0, -2.4],
      l3Box(3.3, 5.6, 0.12, bx, 0, 0, -0.75, 0.05),
      l3Box(3.3, 0.12, 1.4, bx, 0, 2.75, -0.1),
      l3Box(3.3, 0.12, 1.4, bx, 0, -2.75, -0.1),
      l3Box(0.12, 5.5, 1.4, bx, -1.6, 0, -0.1)
    );
    const cm = L3M.cu(),
      coil = l3Coil(0.62, 1.7, 15, 0.055, cm, 0.62);
    coil.position.set(-0.5, -1.05, 0);
    add(
      'bob',
      'Bobine A1-A2',
      'crée le champ magnétique pendant l’appui',
      [-2.6, -0.6, 0.5],
      coil,
      l3Cyl(0.5, 1.95, l3Mat('#e8dfc8'), -0.5, -1.05, 0)
    );
    const core = l3Cyl(0.27, 1.5, L3M.fer(), -0.5, -0.35, 0),
      tige = l3Cyl(0.08, 0.7, L3M.acier(), -0.5, 0.7, 0),
      noy = l3Grp(null, core, tige);
    add('noy', 'Noyau mobile', 'est aspiré par la bobine et pousse le cliquet', [-0.9, 1.1, 1.8], noy);
    // roue à cliquet : 8 dents, came carrée
    const wheel = l3Grp(null),
      pm = l3Mat('#ffb300', { roughness: 0.5 });
    wheel.add(l3Cyl(0.42, 0.3, pm, 0, 0, 0, 'z'));
    for (let i = 0; i < 8; i++) {
      const d = l3Box(
        0.2,
        0.2,
        0.28,
        pm,
        Math.cos((i * Math.PI) / 4) * 0.5,
        Math.sin((i * Math.PI) / 4) * 0.5,
        0,
        0.03
      );
      d.rotation.z = (i * Math.PI) / 4;
      wheel.add(d);
    }
    const cam4 = l3Grp(null);
    for (let i = 0; i < 4; i++) {
      const d = l3Box(
        0.34,
        0.24,
        0.2,
        l3Mat('#d84315'),
        Math.cos((i * Math.PI) / 2) * 0.42,
        Math.sin((i * Math.PI) / 2) * 0.42,
        0.26,
        0.05
      );
      d.rotation.z = (i * Math.PI) / 2;
      cam4.add(d);
    }
    wheel.add(cam4);
    wheel.position.set(0.1, 1.15, 0);
    add(
      'rou',
      'Roue à cliquet et came',
      'avance d’un cran à chaque impulsion et garde la position',
      [0.2, 1.5, 2.6],
      wheel
    );
    // contact
    const lame = l3Grp(
      null,
      l3Box(0.12, 1.5, 0.3, L3M.cu(), 0, 0.75, 0, 0.03),
      l3Cyl(0.13, 0.12, L3M.argent(), 0.1, 1.35, 0, 'x')
    );
    lame.position.set(1.05, 0.35, 0.1);
    add(
      'con',
      'Contact de puissance 1-2',
      'laisse passer ou coupe le courant des lampes',
      [2.6, 0.6, 0.6],
      lame,
      l3Box(0.14, 0.8, 0.3, L3M.cu(), 1.5, 1.85, 0.1, 0.03),
      l3Cyl(0.13, 0.1, L3M.argent(), 1.4, 1.7, 0.1, 'x')
    );
    const vis = (x, y) => l3Cyl(0.2, 0.16, L3M.acier(), x, y, 0.55, 'z');
    add(
      'bor',
      'Bornes',
      'A1-A2 pour la commande, 1-2 pour la puissance',
      [0, 0, 3.2],
      vis(-1.1, 2.4),
      vis(1.1, 2.4),
      vis(-1.1, -2.4),
      vis(1.1, -2.4)
    );
    // poussoir et lampe
    const pb = l3Cyl(0.42, 0.3, l3Mat('#ffffff'), -4.2, -1, 0.3, 'z'),
      ps = l3Grp(null, l3Box(1.5, 1.5, 0.3, L3M.gris(), -4.2, -1, 0, 0.08), pb);
    G.add(ps);
    const bm = new T.MeshStandardMaterial({
        color: '#fff3cf',
        emissive: '#ffc94d',
        emissiveIntensity: 0,
        roughness: 0.25,
        transparent: true,
        opacity: 0.92
      }),
      bulb = l3Mesh(new T.SphereGeometry(0.62, 24, 18), bm, 4.4, 1.7, 0),
      li = new T.PointLight('#ffcf6a', 0, 11);
    li.position.set(4.2, 1.7, 1.4);
    const lp = l3Grp(null, bulb, l3Cyl(0.3, 0.55, L3M.acier(), 4.4, 2.45, 0), li);
    G.add(lp);
    const cmd = l3Flow(
        st,
        [
          [-4.2, -1.8, 0.2],
          [-4.2, -3.3, 0.2],
          [-1.1, -3.3, 0.5],
          [-1.1, -2.4, 0.6],
          [-0.5, -1.9, 0.6],
          [-0.5, -0.1, 0.6],
          [-1.1, 2.4, 0.6],
          [-1.1, 3.3, 0.5],
          [-4.2, 3.3, 0.2],
          [-4.2, -0.2, 0.2]
        ],
        '#6fd3ff',
        { parent: G, top: true, r: 0.07, gap: 0.42 }
      ),
      pui = l3Flow(
        st,
        [
          [1.1, -3.6, 0.5],
          [1.1, -2.4, 0.6],
          [1.1, 0.4, 0.3],
          [1.15, 1.7, 0.3],
          [1.5, 2, 0.3],
          [1.1, 2.4, 0.6],
          [1.1, 3.4, 0.5],
          [4.4, 3.4, 0],
          [4.4, 2.2, 0]
        ],
        '#ffd53d',
        { parent: G, top: true, r: 0.08, gap: 0.42 }
      );
    const s = { dn: false, on: false, a: 0, aT: 0, k: 0, n: 0, hold: 0 };
    return {
      P,
      inner: [cmd.m, pui.m, ps, lp],
      ui(h) {
        Object.assign(s, { dn: false, on: false, n: 0, hold: 0, aT: 0, a: 0 });
        h.innerHTML = `<button class="btn y l3-big" id="tlb">Appuyer sur le poussoir</button><div class="l3-read" id="tlr"></div><p class="l3-note">Garde le bouton enfoncé pour voir ce que fait la bobine. Mécanisme simplifié : chaque fabricant a le sien, le principe est le même.</p>`;
        const b = $('#tlb');
        const dn = e => {
          e.preventDefault();
          if (s.dn) return;
          s.dn = true;
          s.hold = 0;
          s.n++;
          s.aT += Math.PI / 4;
          s.on = !s.on;
          fxSound('tick');
          fxBuzz(15);
        };
        b.addEventListener('pointerdown', dn);
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(n =>
          b.addEventListener(n, () => (s.dn = false))
        );
        b.addEventListener('keydown', e => ['Enter', ' '].includes(e.key) && dn(e));
        b.addEventListener('keyup', () => (s.dn = false));
      },
      upd(dt, sim) {
        const dn = sim && s.dn;
        if (dn) s.hold += dt;
        s.k += ((dn ? 1 : 0) - s.k) * Math.min(1, dt * 16);
        s.a += (s.aT - s.a) * Math.min(1, dt * 14);
        noy.position.y = s.k * 0.22;
        pb.position.z = 0.3 - s.k * 0.13;
        wheel.rotation.z = -s.a;
        const c = sim && s.on ? 1 : 0;
        lame.rotation.z += ((c ? -0.09 : 0.2) - lame.rotation.z) * Math.min(1, dt * 16);
        cm.emissive.set('#ff7a1f');
        cm.emissiveIntensity = dn ? 0.35 + Math.min(0.9, s.hold * 0.12) : 0;
        bm.emissiveIntensity += ((c ? 2.3 : 0) - bm.emissiveIntensity) * Math.min(1, dt * 12);
        bm.color.set(c ? '#ffd23d' : '#dfe4ec');
        li.intensity = bm.emissiveIntensity * 12;
        cmd.set(dn ? 3 : 0);
        pui.set(c ? 2.2 : 0);
        const r = $('#tlr');
        if (sim && r) {
          const h = `${dn ? (s.hold > 3 ? '<b class="ko">Appui trop long :</b> la bobine chauffe pour rien, et les autres poussoirs ne répondent plus.' : '<b>Bobine alimentée</b> : le noyau pousse la roue d’un cran.') : 'Bobine <b>au repos</b> : elle ne consomme rien.'}<br>Contact 1-2 <b>${s.on ? 'fermé, lampe allumée' : 'ouvert, lampe éteinte'}</b> · ${s.n} impulsion${s.n > 1 ? 's' : ''}`;
          if (r._h !== h) r.innerHTML = r._h = h;
        }
      }
    };
  }
};

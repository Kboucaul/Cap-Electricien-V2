/**
 * Labo 3D — Black-out au fournil (jeu d'évasion)
 *
 * 4 h du matin, la boulangerie est dans le noir. Six étapes de vrai métier, avec des valeurs tirées au hasard :
 * bilan des intensités, consignation, repérage de conducteurs, recherche du circuit en défaut,
 * couplage du moteur, sens de rotation. Chaque erreur coûte 30 secondes.
 */

const L3_CONS = [
  ['Séparer : ouvrir l’appareil de coupure du circuit', 'On isole d’abord l’ouvrage de ses sources.'],
  ['Condamner : cadenas et pancarte', 'Personne ne doit pouvoir refermer.'],
  ['Identifier : repérer l’ouvrage sur place', 'On s’assure de travailler sur le bon circuit.'],
  ['Tester le VAT sur une source connue', 'Un VAT en panne ferait croire à une absence de tension.'],
  [
    'Vérifier l’absence de tension entre tous les conducteurs et avec la terre',
    'Sur chaque conducteur actif, neutre compris.'
  ],
  ['Retester le VAT aussitôt après', 'Pour prouver qu’il marchait pendant la mesure.']
];

function blackView(back) {
  l3Screen({ t: 'Black-out au fournil', c: '#263238', mod: 'depannage', back }, (host, pan) => {
    const st = l3Stage(host, {
      cam: [0, 3.2, 10.5],
      tgt: [0, 1.4, 0],
      min: 3,
      max: 13,
      fov: 46,
      wide: 1.35,
      bg: '#05070c',
      env: 0.05,
      sun: 0.02,
      az: [-0.9, 0.9],
      polar: Math.PI * 0.56
    });
    const T = THREE,
      S3 = st.scene;
    // --- salle ---
    const mur = l3Mat('#c9bda6', { roughness: 0.95 });
    const plan = (w, h, m, x, y, z, ry = 0, rx = 0) => {
      const p = l3Mesh(new T.PlaneGeometry(w, h), m, x, y, z);
      p.rotation.set(rx, ry, 0);
      p.castShadow = false;
      S3.add(p);
      return p;
    };
    plan(12, 5, mur, 0, 2.5, -2.6);
    plan(7, 5, mur, -6, 2.5, 0.9, Math.PI / 2);
    plan(7, 5, mur, 6, 2.5, 0.9, -Math.PI / 2);
    const til = l3Plate(
      12,
      7,
      (x, w, h) => {
        x.fillStyle = '#a5573d';
        x.fillRect(0, 0, w, h);
        for (let i = 0; i < 16; i++)
          for (let j = 0; j < 10; j++) {
            x.fillStyle = `hsl(${14 + Math.random() * 6} 45% ${32 + Math.random() * 9}%)`;
            x.fillRect((i * w) / 16 + 2, (j * h) / 10 + 2, w / 16 - 4, h / 10 - 4);
          }
      },
      { res: 64, lit: true }
    );
    til.mesh.rotation.x = -Math.PI / 2;
    til.mesh.position.set(0, 0, 0.9);
    til.mesh.receiveShadow = true;
    S3.add(til.mesh);
    const ob = {},
      obj = (id, ...m) => {
        const g = l3Grp(id, ...m);
        S3.add(g);
        return (ob[id] = g);
      };
    // four
    const vit = l3Mat('#1a1410', { roughness: 0.15, emissive: '#ff6a1a', emissiveIntensity: 0 });
    obj(
      'four',
      l3Box(2.6, 2.9, 1.7, l3Mat('#aeb4bb', { metalness: 0.7, roughness: 0.4 }), -4.2, 1.45, -1.6, 0.06),
      l3Box(1.9, 0.6, 0.06, vit, -4.2, 1.95, -0.74, 0.03),
      l3Box(1.9, 0.6, 0.06, vit, -4.2, 1.1, -0.74, 0.03),
      l3Cyl(0.04, 1.7, L3M.acier(), -4.2, 2.35, -0.66, 'x'),
      l3Cyl(0.04, 1.7, L3M.acier(), -4.2, 1.5, -0.66, 'x')
    );
    // coffret cadenassé
    const pvt = l3Grp(
      null,
      l3Box(1.5, 2.0, 0.08, l3Mat('#7d8794', { metalness: 0.4, roughness: 0.5 }), 0.75, 0, 0, 0.03)
    );
    const dz = l3Plate(
      0.55,
      0.5,
      (x, w, h) => {
        x.fillStyle = '#ffcf1a';
        x.beginPath();
        x.moveTo(w / 2, 6);
        x.lineTo(w - 6, h - 6);
        x.lineTo(6, h - 6);
        x.fill();
        l3Txt(x, '⚡', w / 2, h * 0.66, h * 0.5, '#111');
      },
      { alpha: true, lit: true }
    );
    dz.mesh.position.set(0.75, 0.2, 0.06);
    pvt.add(dz.mesh);
    pvt.position.set(-1.95, 2.1, -1.95);
    const cad = l3Grp(
      null,
      l3Box(0.28, 0.24, 0.12, L3M.laiton(), 0, 0, 0, 0.03),
      l3Mesh(new T.TorusGeometry(0.1, 0.03, 8, 20, Math.PI), L3M.acier(), 0, 0.12, 0)
    );
    cad.position.set(1.4, 0, 0.1);
    pvt.add(cad);
    const lv = [],
      inn = l3Grp(
        null,
        l3Box(1.3, 0.08, 0.06, L3M.acier(), -1.2, 2.45, -2.42, 0),
        l3Box(1.3, 0.08, 0.06, L3M.acier(), -1.2, 1.7, -2.42, 0)
      );
    for (let i = 0; i < 7; i++) {
      const top = i === 0,
        x = top ? -1.65 : -1.68 + (i - 1) * 0.192,
        y = top ? 2.45 : 1.7;
      const l = l3Box(0.07, 0.13, 0.1, L3M.noir(), x, y + 0.05, -2.2, 0.01);
      lv.push(l);
      inn.add(l3Box(top ? 0.34 : 0.17, 0.5, 0.2, l3Mat(top ? '#fff3b8' : '#f4f4f0'), x, y, -2.33, 0.02), l);
    }
    obj(
      'cof',
      l3Box(1.6, 2.1, 0.1, L3M.gris(), -1.2, 2.1, -2.55, 0.02),
      l3Box(0.06, 2.1, 0.6, L3M.gris(), -2.0, 2.1, -2.27, 0.01),
      l3Box(0.06, 2.1, 0.6, L3M.gris(), -0.4, 2.1, -2.27, 0.01),
      l3Box(1.66, 0.06, 0.6, L3M.gris(), -1.2, 3.15, -2.27, 0.01),
      l3Box(1.66, 0.06, 0.6, L3M.gris(), -1.2, 1.05, -2.27, 0.01),
      inn,
      pvt
    );
    // faisceau non repéré
    const fais = [];
    ['#1c1f25', '#1c1f25', '#1c1f25', '#1c1f25'].forEach((c, i) =>
      fais.push(
        l3Tube(
          [
            [0.55 + i * 0.12, 4.9, -2.4],
            [0.55 + i * 0.12, 3.1, -2.4],
            [0.45 + i * 0.2, 2.3, -2.2],
            [0.3 + i * 0.32, 1.7 - (i % 2) * 0.15, -1.9 + (i % 2) * 0.2]
          ],
          0.045,
          l3Mat(c),
          40
        ),
        l3Cyl(0.022, 0.16, L3M.cu(), 0.3 + i * 0.32, 1.6 - (i % 2) * 0.15, -1.88 + (i % 2) * 0.2)
      )
    );
    obj('cab', l3Box(0.8, 1.7, 0.16, L3M.blanc(), 0.73, 4.1, -2.52, 0.02), ...fais);
    // pétrin et son moteur
    const cuve = l3Grp(
      null,
      l3Mesh(
        new T.LatheGeometry(
          [
            [0, 0],
            [0.75, 0.05],
            [1.05, 0.5],
            [1.12, 1.0],
            [1.05, 1.0],
            [0.98, 0.52],
            [0.7, 0.14],
            [0, 0.1]
          ].map(p => new T.Vector2(...p)),
          40
        ),
        l3Mat('#c5cbd2', { metalness: 0.85, roughness: 0.3, side: T.DoubleSide }),
        0,
        0,
        0
      ),
      l3Mesh(
        new T.SphereGeometry(0.85, 28, 14, 0, 6.3, 0, 1.4),
        l3Mat('#f0dfb8', { roughness: 0.9 }),
        0,
        0.15,
        0
      )
    );
    cuve.position.set(3.2, 0.75, -0.9);
    const spi = l3Coil(0.3, 1.3, 2, 0.06, L3M.acier());
    spi.position.set(3.5, 1.7, -0.9);
    const mg = l3Grp(
      null,
      l3Cyl(0.38, 0.9, l3Mat('#2f7fd0'), 0, 0, 0, 'x'),
      l3Box(0.4, 0.26, 0.3, l3Mat('#2f7fd0'), 0, 0.42, 0, 0.03)
    );
    mg.position.set(4.5, 2.95, -1.4);
    const vis = l3Grp(null);
    for (let i = 0; i < 5; i++) {
      const b = l3Box(0.05, 0.3, 0.12, l3Mat('#dde3ea'), 0, 0.17, 0, 0);
      const w = l3Grp(null, b);
      w.rotation.x = (i / 5) * 6.283;
      vis.add(w);
    }
    vis.position.set(5.02, 2.95, -1.4);
    obj(
      'pet',
      l3Box(2.2, 0.75, 2.0, l3Mat('#e9e4d8'), 3.5, 0.38, -1.1, 0.08),
      l3Box(0.8, 2.6, 0.9, l3Mat('#e9e4d8'), 4.6, 1.5, -1.5, 0.08),
      l3Box(2.0, 0.6, 0.8, l3Mat('#e9e4d8'), 3.9, 2.55, -1.2, 0.1),
      cuve,
      spi,
      mg,
      vis
    );
    // table du boulanger
    S3.add(
      l3Box(3.2, 0.14, 1.2, l3Mat('#b58450', { roughness: 0.8 }), -0.6, 1.0, 1.6, 0.03),
      ...[-2, 0.8].flatMap(x =>
        [1.15, 2.05].map(z => l3Box(0.12, 0.95, 0.12, l3Mat('#8a6238'), x, 0.48, z, 0.01))
      )
    );
    for (let i = 0; i < 3; i++) {
      const b = l3Mesh(
        new T.CapsuleGeometry(0.11, 0.7, 6, 12),
        l3Mat('#e8c98f', { roughness: 0.9 }),
        -1.5 + i * 0.45,
        1.16,
        1.6
      );
      b.rotation.set(Math.PI / 2, 0, 0.2);
      S3.add(b);
    }
    // lumières : la frontale de l'élève, puis l'éclairage rétabli
    const front = new T.SpotLight('#dfeaff', 130, 26, 0.5, 0.6, 1.6);
    front.castShadow = true;
    front.shadow.mapSize.set(512, 512);
    S3.add(front, front.target);
    const secu = new T.PointLight('#4dff88', 5, 8);
    secu.position.set(0, 4.3, -2);
    const bs = l3Plate(1.0, 0.36, (x, w, h) => {
      x.fillStyle = '#0c9a48';
      x.fillRect(0, 0, w, h);
      l3Txt(x, 'SORTIE →', w / 2, h / 2, h * 0.5, '#fff');
    });
    bs.mesh.position.set(-3.4, 4.35, -2.55);
    secu.position.set(-3.4, 4.1, -2);
    S3.add(secu, bs.mesh);
    const lm = [];
    [-3, 0, 3].forEach(x => {
      const m = new T.MeshStandardMaterial({ color: '#e8edf2', emissive: '#fff4d8', emissiveIntensity: 0 }),
        t = l3Box(1.9, 0.1, 0.28, m, x, 4.8, 0.2, 0.03),
        p = new T.PointLight('#fff1d0', 0, 12, 1.5);
      t.castShadow = false;
      p.position.set(x, 4.4, 0.4);
      S3.add(t, p);
      lm.push([m, p]);
    });
    // --- états animés ---
    const A = { door: 0, light: 0, mot: 0, w: 0, oven: 0 },
      lev = new Array(7).fill(false);
    let focus = null;
    const bcn = l3Mesh(
      new T.TorusGeometry(0.34, 0.035, 8, 36),
      new T.MeshBasicMaterial({ color: '#ffcf1a', toneMapped: false }),
      0,
      0,
      0
    );
    bcn.castShadow = false;
    S3.add(bcn);
    const bl = st.label(bcn, '', 0.55, 'sel');
    const SPOT = {
      four: [
        [-3.4, 2.4, 4.6],
        [-4.0, 1.6, -0.8],
        [-4.2, 3.35, -0.7]
      ],
      cof: [
        [-0.9, 2.5, 3.0],
        [-1.2, 2.05, -2.3],
        [-1.2, 3.55, -2.0]
      ],
      cab: [
        [0.9, 2.6, 2.6],
        [0.75, 2.2, -2.2],
        [0.78, 1.15, -1.7]
      ],
      pet: [
        [2.6, 3.2, 4.6],
        [3.9, 2.0, -1.1],
        [3.4, 3.5, -0.8]
      ]
    };
    const look = k => {
      focus = k;
      const [c, t, b] = SPOT[k];
      st.fly(c, t, 1300);
      bcn.position.set(...b);
    };
    st.tick((dt, tt) => {
      const k = Math.min(1, dt * 3);
      pvt.rotation.y += (-1.9 * A.door - pvt.rotation.y) * k;
      cad.visible = !A.door;
      front.position.copy(st.cam.position).add(new T.Vector3(0, 0.4, 0));
      front.target.position.copy(st.ctl.target);
      front.intensity += ((A.light ? 0 : 130) - front.intensity) * k;
      S3.environmentIntensity += ((A.light ? 0.35 : 0.05) - S3.environmentIntensity) * k;
      lm.forEach(([m, p], i) => {
        const on = A.light && tt - A.light > i * 0.35 ? 1 : 0,
          f = on && tt - A.light < 1.6 ? (Math.random() > 0.35 ? 1 : 0.2) : on;
        m.emissiveIntensity = f * 1.6;
        p.intensity = f * 34;
      });
      vit.emissiveIntensity += (A.oven * 0.9 - vit.emissiveIntensity) * dt * 0.7;
      A.w += (A.mot * 5 - A.w) * dt * 1.5;
      vis.rotation.x += A.w * dt * 2;
      spi.rotation.y -= A.w * dt;
      cuve.rotation.y -= A.w * dt * 0.3;
      lv.forEach(
        (l, i) =>
          (l.position.y += ((i ? 1.7 : 2.45) + (lev[i] ? 0.07 : -0.07) - l.position.y) * Math.min(1, dt * 16))
      );
      bcn.visible = !!focus;
      bcn.lookAt(st.cam.position);
      bcn.scale.setScalar(1 + 0.12 * Math.sin(tt * 5));
      bl.show(!!focus && !A.light);
    });

    // --- partie ---
    let step = 0,
      err = 0,
      pen = 0,
      t0 = Date.now(),
      over = false;
    const clock = setInterval(() => {
      if (!host.isConnected || over) return clearInterval(clock);
      const e = $('#bot');
      if (e) e.textContent = temps();
    }, 500);
    const secs = () => Math.round((Date.now() - t0) / 1000) + pen,
      temps = () => `${Math.floor(secs() / 60)} min ${String(secs() % 60).padStart(2, '0')}`;
    const bad = m => {
      err++;
      pen += 30;
      toast('+30 s : ' + m);
    };
    let shown = -1;
    const N = 6;
    const page = (t, txt, body) => {
      pan.innerHTML = `<div class="l3-bar"><span>Étape ${step + 1} / ${N}</span><span>${ic('clock')} <b id="bot">${temps()}</b></span></div><div class="l3-lbl">${t}</div><p class="l3-story">${txt}</p><div id="bob">${body}</div><div id="bof"></div>`;
      if (step !== shown) l3Top();
      shown = step;
    };
    const good = (x, cb) => {
      bump(true, 15);
      $$('#bob button, #bob input').forEach(b => (b.disabled = true));
      $('#bof').innerHTML = `<div class="fb ok">${x}</div><button class="btn y" id="bon">Continuer</button>`;
      $('#bon').onclick = () => (step++, cb());
      $('#bon').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    // 1. bilan des intensités → code du cadenas
    const s1 = () => {
      look('four');
      bl.set('Plaques des appareils');
      const it = shuf([
          ['Four à pain', pick([16, 18, 20])],
          ['Chambre de pousse', pick([4, 5, 6])],
          ['Vitrine froide', pick([2, 3])]
        ]),
        tot = it.reduce((s, x) => s + x[1], 0);
      page(
        'Le cadenas du coffret',
        'Il est 4 h. Tout est noir, les premiers clients arrivent à 6 h 30. Le coffret est fermé par un cadenas à code. Sur la porte, un mot du patron : « Code = l’intensité totale, en ampères, de mes trois appareils quand tout marche. »',
        `<div class="l3-plq">${it.map(([n, i]) => `<div><b>${n}</b><span>${l3f(i * 230, 0)} W</span><small>230 V ~ · cos φ = 1</small></div>`).join('')}</div><label class="l3-in">Code <input id="boc" inputmode="numeric" maxlength="2" autocomplete="off"> A</label><button class="btn y" id="bok">Ouvrir</button><details class="l3-ret"><summary>Un indice</summary>P = U × I, donc I = P / U. Additionne d’abord les puissances.</details>`
      );
      const go1 = () => {
        if (+$('#boc').value !== tot) return bad('le cadenas ne s’ouvre pas.');
        A.door = 1;
        look('cof');
        good(`Clac ! I = ${l3f(tot * 230, 0)} / 230 = ${tot} A. Le coffret s’ouvre.`, s2);
      };
      $('#bok').onclick = go1;
      $('#boc').onkeydown = e => e.key === 'Enter' && go1();
    };
    // 2. consignation
    const s2 = () => {
      look('cof');
      bl.set('Coffret');
      page(
        'Avant de mettre les mains dedans',
        'Tu vois un bornier noirci. Tu vas travailler hors tension : touche les étapes dans le bon ordre.',
        `<div class="l3-as" id="boa">${shuf(L3_CONS)
          .map(c => `<button>${esc(c[0])}</button>`)
          .join('')}</div>`
      );
      let i = 0;
      $$('#boa button').forEach(
        b =>
          (b.onclick = () => {
            if (b.textContent !== L3_CONS[i][0]) {
              b.classList.add('ko');
              setTimeout(() => b.classList.remove('ko'), 500);
              return bad('pas encore cette étape.');
            }
            b.classList.add('ok');
            b.disabled = true;
            b.innerHTML = `<b>${i + 1}.</b> ${esc(L3_CONS[i][0])}<small>${L3_CONS[i][1]}</small>`;
            if (++i === 6) good('Consigné dans les règles. Tu peux travailler.', s3);
          })
      );
    };
    // 3. repérage des conducteurs à l'ohmmètre
    const s3 = () => {
      look('cab');
      bl.set('Conducteurs sans repère');
      const map = shuf([0, 1, 2, 3]),
        found = {};
      let far = 0,
        last = '';
      const rd = () => {
        page(
          'Quatre fils noirs, aucun repère',
          'À l’autre bout, l’apprenti relie un fil à la fois à la terre. Ici, tu mesures la continuité entre chaque fil et la terre. Retrouve à quel numéro correspond chaque lettre.',
          `<div class="l3-lbl">Là-bas, relié à la terre</div>${l3Seg(
            'bof2',
            [0, 1, 2, 3].map(i => [i, 'Fil ' + (i + 1)]),
            far
          )}<div class="l3-lbl">Ici, je touche avec l’ohmmètre</div><div class="l3-seg" id="bol">${'ABCD'
            .split('')
            .map(
              (c, i) =>
                `<button data-l="${i}" ${found[i] != null ? 'class="ok"' : ''}>${c}${found[i] != null ? ' = ' + (found[i] + 1) : ''}</button>`
            )
            .join('')}</div><div class="l3-lcd">${last || '- - -'}</div>`
        );
        l3SegOn('bof2', v => {
          far = +v;
          $('.l3-lcd').textContent = '- - -';
        });
        $$('[data-l]').forEach(
          b =>
            (b.onclick = () => {
              const l = +b.dataset.l,
                hit = map[l] === far;
              last = hit ? '0,3 Ω  ♪ bip' : 'OL';
              if (hit) found[l] = far;
              rd();
              if (Object.keys(found).length === 4)
                good('Quatre fils repérés. On pose tout de suite les bagues de repérage aux deux bouts.', s4);
            })
        );
      };
      rd();
    };
    // 4. circuit en défaut
    const s4 = () => {
      look('cof');
      bl.set('Tableau');
      const C = ['Four', 'Pétrin', 'Vitrine froide', 'Prises fournil', 'Éclairage', 'Chambre de pousse'],
        f = pick([2, 3, 5]);
      for (let i = 1; i < 7; i++) lev[i] = true;
      lev[0] = false;
      let seen = false,
        held = false;
      const rd = m => {
        page(
          'L’interrupteur différentiel ne tient pas',
          'Tu déconsignes pour l’essai. Dès que tu réarmes le différentiel 30 mA, il retombe : un circuit fuit à la terre. Lequel ?',
          `<div class="l3-tabl"><button class="idb ${lev[0] ? 'on' : ''}" data-b="0"><b>ID 30 mA</b><small>${lev[0] ? 'enclenché' : 'déclenché'}</small></button>${C.map((c, i) => `<button class="${lev[i + 1] ? 'on' : ''}" data-b="${i + 1}"><b>${c}</b><small>${lev[i + 1] ? 'I' : 'O'}</small></button>`).join('')}</div><div class="l3-read">${m || 'Touche un appareil pour l’enclencher ou l’ouvrir.'}</div><div class="l3-lbl">Le circuit en défaut est…</div><div class="l3-chips">${C.map((c, i) => `<button data-d="${i}">${c}</button>`).join('')}</div><details class="l3-ret"><summary>Un indice</summary>Ouvre tous les disjoncteurs, réarme le différentiel, puis referme les circuits un par un.</details>`
        );
        $$('[data-b]').forEach(
          b =>
            (b.onclick = () => {
              const i = +b.dataset.b;
              lev[i] = !lev[i];
              let t = '';
              if (lev[0] && lev[f + 1]) {
                lev[0] = false;
                if (i) seen = true;
                t = i
                  ? `<b class="ko">Clac !</b> Le différentiel déclenche en fermant « ${C[i - 1]} ».`
                  : '<b class="ko">Clac !</b> Il retombe aussitôt. Le défaut est sur un circuit encore fermé.';
              } else if (lev[0]) {
                held = true;
                t = '<b class="ok">Le différentiel tient.</b>';
              }
              rd(t);
            })
        );
        $$('[data-d]').forEach(
          b =>
            (b.onclick = () => {
              if (+b.dataset.d !== f) return bad('ce circuit est sain.');
              if (!seen && !held)
                return bad('bonne pioche, mais prouve-le avec la méthode : ouvre et referme les circuits.');
              lev[f + 1] = false;
              lev[0] = true;
              for (let i = 1; i < 7; i++) if (i !== f + 1) lev[i] = true;
              A.light = st.t;
              A.oven = 1;
              bl.show(false);
              good(
                `Trouvé : « ${C[f]} ». Tu le laisses ouvert et condamné en attendant la réparation. Le reste du fournil revit !`,
                s5
              );
            })
        );
      };
      rd();
    };
    // 5. couplage
    const bor = k => {
      const X = [30, 75, 120],
        l = (a, b) => `<path d="M${a}L${b}" stroke="#d17a3f" stroke-width="9" stroke-linecap="round"/>`;
      return `<svg viewBox="0 0 150 110" aria-hidden="true"><rect x="4" y="4" width="142" height="102" rx="10" fill="#e9ecf0" stroke="#1d2b4f" stroke-width="2"/>${k === 'Y' ? l('30 32', '120 32') : k === 'D' ? X.map(x => l(`${x} 32`, `${x} 78`)).join('') : l('30 78', '120 78')}${X.map((x, i) => `<circle cx="${x}" cy="32" r="9" fill="#d8b45a" stroke="#6b5310"/><circle cx="${x}" cy="78" r="9" fill="#d8b45a" stroke="#6b5310"/><text x="${x}" y="18" font-size="11" font-weight="800" text-anchor="middle" fill="#1d2b4f">${['W2', 'U2', 'V2'][i]}</text><text x="${x}" y="101" font-size="11" font-weight="800" text-anchor="middle" fill="#1d2b4f">${['U1', 'V1', 'W1'][i]}</text>`).join('')}</svg>`;
    };
    const s5 = () => {
      look('pet');
      const star = Math.random() < 0.5,
        pl = star ? '230 / 400 V' : '400 / 690 V',
        ok = star ? 'Y' : 'D';
      const opt = shuf(['Y', 'D', 'X']);
      page(
        'Le moteur du pétrin',
        `Le boulanger a remplacé le moteur, livré sans barrettes. Réseau : 3 × 400 V. Plaque signalétique : <b>${pl}</b>, 1 460 tr/min. Quelles barrettes poses-tu (moteur consigné) ?`,
        `<div class="l3-bor">${opt.map(o => `<button data-k="${o}" aria-label="${o === 'Y' ? 'Étoile' : o === 'D' ? 'Triangle' : 'Barrette sur les arrivées'}">${bor(o)}</button>`).join('')}</div><details class="l3-ret"><summary>Un indice</summary>La plus petite tension de la plaque est celle qu’un enroulement supporte. En triangle, chaque enroulement reçoit la tension entre phases ; en étoile, cette tension divisée par √3.</details>`
      );
      $$('[data-k]').forEach(
        b =>
          (b.onclick = () => {
            const k = b.dataset.k;
            if (k === 'X') return bad('tu relies les trois phases entre elles : court-circuit !');
            if (k !== ok)
              return bad(
                star
                  ? 'en triangle, chaque enroulement 230 V recevrait 400 V : il grillerait.'
                  : 'en étoile, chaque enroulement 400 V ne recevrait que 230 V : couple trop faible.'
              );
            b.classList.add('ok');
            good(
              star
                ? 'Couplage étoile : chaque enroulement reçoit 400 / √3 = 230 V. Parfait.'
                : 'Couplage triangle : chaque enroulement reçoit 400 V. Parfait.',
              s6
            );
          })
      );
    };
    // 6. sens de rotation
    const s6 = () => {
      A.mot = -1;
      page(
        'Il tourne à l’envers !',
        'Premier essai : la spirale tourne dans le mauvais sens et la pâte remonte. Tu coupes et tu consignes. Que fais-tu au bornier ?',
        `<div class="l3-as">${shuf([
          ['Je croise deux phases', 1],
          ['Je décale les trois phases d’un cran', 'l’ordre des phases ne change pas : même sens.'],
          ['Je croise une phase et la terre', 'la carcasse serait sous tension !'],
          ['Je change les barrettes de couplage', 'le couplage ne change pas le sens.']
        ])
          .map(([t, r]) => `<button data-r="${r}">${t}</button>`)
          .join('')}</div>`
      );
      $$('[data-r]').forEach(
        b =>
          (b.onclick = () => {
            if (b.dataset.r !== '1') return ((b.disabled = true), b.classList.add('ko'), bad(b.dataset.r));
            b.classList.add('ok');
            A.mot = 1;
            good('Deux phases croisées, le champ tourne dans l’autre sens. Le pétrin travaille !', fin);
          })
      );
    };
    const fin = () => {
      over = true;
      focus = null;
      st.fly([0, 3.2, 10], [0, 1.6, 0], 1600);
      const T1 = secs(),
        stars = err <= 1 ? 3 : err <= 4 ? 2 : 1,
        s = l3S().esc;
      s.n = (s.n || 0) + 1;
      s.t = s.t ? Math.min(s.t, T1) : T1;
      s.best = Math.max(s.best || 0, stars);
      bump(true, 40);
      l3End(pan, {
        stars,
        t: 'Le pain sera prêt à 6 h 30 !',
        m: `Temps : ${Math.floor(T1 / 60)} min ${String(T1 % 60).padStart(2, '0')}, ${err ? `${err} erreur${err > 1 ? 's' : ''} (+30 s chacune)` : 'sans une seule erreur'}. Record : ${Math.floor(s.t / 60)} min ${String(s.t % 60).padStart(2, '0')}.`,
        again: 'Rejouer (autres valeurs)',
        on: () => go(() => blackView(back)),
        back
      });
    };
    const STP = [s1, s2, s3, s4, s5, s6, fin];
    s1();
    L3.dbg = { A, at: i => ((step = i), i > 0 && (A.door = 1), i > 3 && (A.light = st.t), STP[i]()) };
  });
}

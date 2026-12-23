/**
 * Labo 3D — La chaîne de protection (jeu de réflexes)
 *
 * Des circuits arrivent sur le tapis : envoie chacun vers la bonne section et le bon calibre maximal
 * (NF C 15-100, conducteurs en cuivre) avant la fin du tapis. Trois vies, la vitesse monte.
 */

const L3_BAC = [
  ['1,5 mm²', '2 A', '#8e24aa'],
  ['1,5 mm²', '16 A', '#1565c0'],
  ['2,5 mm²', '20 A', '#2e7d32'],
  ['6 mm²', '32 A', '#c62828']
];
// [circuit, bac, pourquoi]
const L3_CIR = [
  ['VMC', 0, 'La VMC a son circuit dédié : 1,5 mm² sous 2 A (jusqu’à 16 A dans des cas particuliers).'],
  ['Éclairage du séjour', 1, 'Éclairage : 1,5 mm², 16 A au maximum, 8 points lumineux par circuit.'],
  ['Éclairage, 6 points', 1, 'Éclairage : 1,5 mm², 16 A au maximum.'],
  ['Volets roulants', 1, 'Volets roulants : 1,5 mm² sous 16 A au maximum.'],
  ['8 prises en 1,5 mm²', 1, 'Un circuit de prises en 1,5 mm² : 16 A au maximum et 8 prises au plus.'],
  ['12 prises', 2, 'Au-delà de 8 prises, il faut du 2,5 mm² sous 20 A (12 prises au plus).'],
  ['Lave-linge', 2, 'Circuit spécialisé : 2,5 mm² sous 20 A.'],
  ['Lave-vaisselle', 2, 'Circuit spécialisé : 2,5 mm² sous 20 A.'],
  ['Sèche-linge', 2, 'Circuit spécialisé : 2,5 mm² sous 20 A.'],
  ['Four encastré', 2, 'Four seul : circuit spécialisé 2,5 mm² sous 20 A.'],
  ['Chauffe-eau', 2, 'Chauffe-eau : 2,5 mm² sous 20 A.'],
  ['Prises du plan de travail', 2, 'Circuit dédié : 2,5 mm², 20 A, 6 prises au plus.'],
  ['Plaque de cuisson', 3, 'Plaque de cuisson en monophasé : 6 mm² sous 32 A.'],
  ['Cuisinière électrique', 3, 'Cuisinière en monophasé : 6 mm² sous 32 A.'],
  ['Radiateurs, 4 500 W', 2, '4 500 / 230 = 19,6 A : 2,5 mm² sous 20 A.']
];

function chaineView(back) {
  l3Screen(
    {
      t: 'La chaîne de protection',
      c: '#ef6c00',
      mod: 'logement',
      back,
      sub: 'Envoie chaque circuit vers la bonne section et le bon calibre.'
    },
    (host, pan) => {
      const st = l3Stage(host, {
        cam: [0, 6.4, 10.4],
        tgt: [0, 0.2, 0.6],
        min: 7,
        max: 17,
        fov: 38,
        wide: 1.75,
        bg: '#1b2336',
        az: [-0.7, 0.7],
        polar: Math.PI * 0.48
      });
      const T = THREE,
        S3 = st.scene;
      l3Floor(st, -1.6);
      // tapis
      const tx = l3Plate(
        12,
        1.7,
        (x, w, h) => {
          x.fillStyle = '#2b303a';
          x.fillRect(0, 0, w, h);
          x.fillStyle = '#3a414e';
          for (let i = 0; i < 24; i++) x.fillRect((i * w) / 24, 0, 6, h);
        },
        { res: 64, lit: true }
      );
      tx.mesh.rotation.x = -Math.PI / 2;
      tx.mesh.position.set(0, 0.02, -1.9);
      const map = tx.mesh.material.map;
      map.wrapS = 1000; // RepeatWrapping
      S3.add(
        tx.mesh,
        l3Box(12.2, 0.4, 1.9, L3M.fer(), 0, -0.21, -1.9, 0.08),
        l3Box(12.2, 0.18, 0.08, l3Mat('#ffcf1a'), 0, 0.08, -1.0, 0.02),
        l3Box(12.2, 0.18, 0.08, l3Mat('#ffcf1a'), 0, 0.08, -2.8, 0.02)
      );
      [-5, 0, 5].forEach(x => S3.add(l3Box(0.25, 1.2, 1.5, L3M.fer(), x, -1, -1.9, 0.03)));
      const bx = i => -4.2 + i * 2.8;
      L3_BAC.forEach((b, i) => {
        const m = l3Mat(b[2], { roughness: 0.5 }),
          x = bx(i),
          g = l3Grp(
            'b' + i,
            l3Box(2.3, 0.1, 2.3, m, x, -0.7, 2.2, 0.02),
            l3Box(0.1, 1.1, 2.3, m, x - 1.15, -0.2, 2.2, 0.02),
            l3Box(0.1, 1.1, 2.3, m, x + 1.15, -0.2, 2.2, 0.02),
            l3Box(2.4, 1.1, 0.1, m, x, -0.2, 3.35, 0.02)
          );
        const p = l3Plate(
          2.2,
          0.95,
          (c, w, h) => {
            c.fillStyle = '#fffdf5';
            c.fillRect(0, 0, w, h);
            l3Txt(c, b[0], w / 2, h * 0.3, h * 0.36);
            l3Txt(c, b[1], w / 2, h * 0.73, h * 0.36, b[2]);
          },
          { lit: true }
        );
        p.mesh.position.set(x, -0.18, 3.41);
        g.add(p.mesh);
        S3.add(g);
      });
      const fire = new T.PointLight('#ff5a1f', 0, 7);
      S3.add(fire);
      let bo = [],
        run = false,
        vies = 3,
        sc = 0,
        combo = 0,
        deck = [],
        spd = 1,
        seen = 0,
        gap = 0,
        miss = [];
      const mats = ['#c99a62', '#b98a52', '#d5a970'];
      const spawn = () => {
        if (!deck.length) deck = shuf(L3_CIR);
        const c = deck.pop(),
          m = l3Grp(
            null,
            l3Box(1.25, 1.0, 1.15, l3Mat(pick(mats), { roughness: 0.85 }), 0, 0.5, 0, 0.05),
            l3Box(1.27, 0.12, 1.17, l3Mat('#e8d3ae'), 0, 0.62, 0, 0.02)
          );
        m.position.set(-7, 0.05, -1.9);
        S3.add(m);
        bo.push({ m, c, l: st.label(m, esc(c[0]), 1.45, 'v big'), st: 0, k: 0 });
        seen++;
      };
      const front = () => bo.filter(b => b.st === 0).sort((a, b) => b.m.position.x - a.m.position.x)[0];
      const kill = b => {
        b.l.show(false);
        b.l.e.remove();
        S3.remove(b.m);
        b.m.traverse(n => n.geometry && (n.geometry.dispose(), n.material.dispose()));
        bo = bo.filter(x => x !== b);
      };
      const hud = () => {
        const e = $('#chs');
        if (e)
          e.innerHTML = `<span>${'❤️'.repeat(vies)}${'🖤'.repeat(3 - vies)}</span><span><b>${sc}</b> points${combo > 2 ? ` · série ×${combo}` : ''}</span>`;
      };
      const perd = (b, msg) => {
        vies--;
        combo = 0;
        spd = Math.max(1, spd - 0.35);
        fire.position.copy(b.m.position).add(new T.Vector3(0, 1.2, 0.6));
        fire.intensity = 60;
        if (!miss.includes(b.c)) miss.push(b.c);
        $('#chm').innerHTML = `<div class="fb ko"><b>${esc(b.c[0])}.</b> ${msg} ${b.c[2]}</div>`;
        hud();
        if (vies <= 0) stop();
      };
      const send = i => {
        const b = run && front();
        if (!b || b.m.position.x < -5.9) return;
        b.st = 1;
        b.to = i;
        b.p0 = b.m.position.clone();
        if (i === b.c[1]) {
          combo++;
          sc += 10 + Math.min(10, combo);
          spd = Math.min(3.4, spd + 0.055);
          $('#chm').innerHTML =
            `<div class="fb ok">${esc(b.c[0])} : ${L3_BAC[i][0]}, ${L3_BAC[i][1]}. Exact.</div>`;
          hud();
        } else {
          b.ko = true;
          perd(
            b,
            i > b.c[1]
              ? 'Câble ou calibre surdimensionné : avec un calibre trop fort, le conducteur prévu n’est plus protégé.'
              : 'Trop faible : le circuit déclencherait sans arrêt.'
          );
        }
      };
      st.tick((dt, tt) => {
        fire.intensity *= 0.93;
        if (run) map.offset.x -= (dt * spd * 1.05) / 12;
        if (run) {
          gap -= dt * spd;
          if (gap <= 0) {
            spawn();
            gap = 3.7;
          }
        }
        for (const b of [...bo]) {
          if (b.st === 0) {
            if (run) b.m.position.x += dt * spd * 1.05;
            const f = b === front();
            b.l.cls('v big' + (f ? ' sel' : ''));
            if (b.m.position.x > 5.9 && run) {
              b.st = 2;
              perd(b, 'Trop tard, il est tombé du tapis.');
            }
          } else if (b.st === 1) {
            b.k = Math.min(1, b.k + dt * 2.2);
            const u = b.k;
            b.m.position.set(
              b.p0.x + (bx(b.to) - b.p0.x) * u,
              0.05 + Math.sin(u * Math.PI) * 1.9 - 0.7 * u,
              -1.9 + 4.1 * u
            );
            b.m.rotation.y = u * Math.PI * (b.ko ? 1.5 : 1);
            b.m.scale.setScalar(1 - 0.25 * u);
            if (u >= 1 && (b.w = (b.w || 0) + dt) > 0.5) kill(b);
          } else {
            b.m.position.x += dt * 2;
            b.m.position.y -= dt * 5;
            b.m.rotation.z -= dt * 3;
            if (b.m.position.y < -4) kill(b);
          }
        }
      });
      st.pick([S3], id => id[0] === 'b' && send(+id[1]));
      const onKey = e => {
        if (!host.isConnected) return removeEventListener('keydown', onKey);
        if ('1234'.includes(e.key) && e.key) send(+e.key - 1);
      };
      addEventListener('keydown', onKey);
      const start = () => {
        [...bo].forEach(kill);
        vies = 3;
        sc = combo = seen = 0;
        spd = 1;
        gap = 0;
        miss = [];
        deck = [];
        pan.innerHTML = `<div class="l3-bar" id="chs"></div><div class="l3-bacs">${L3_BAC.map((b, i) => `<button data-b="${i}" style="--k:${b[2]}"><b>${b[0]}</b><span>${b[1]}</span></button>`).join('')}</div><div id="chm" class="l3-read">Le premier carton en jaune : choisis sa section et son calibre maximal.</div>`;
        $$('[data-b]').forEach(b => (b.onclick = () => send(+b.dataset.b)));
        hud();
        run = true;
      };
      const stop = () => {
        run = false;
        const s = l3S().ch,
          rec = sc > (s.sc || 0),
          stars = sc >= 400 ? 3 : sc >= 200 ? 2 : sc >= 80 ? 1 : 0;
        s.sc = Math.max(s.sc || 0, sc);
        s.best = Math.max(s.best || 0, stars);
        bump(true, Math.min(60, 5 + Math.round(sc / 8)));
        setTimeout(() => {
          if (!host.isConnected) return;
          l3End(pan, {
            stars,
            t: `${sc} points${rec ? ' · nouveau record !' : ''}`,
            m: miss.length
              ? `À revoir :<br>${miss.map(c => `<b>${esc(c[0])}</b> : ${c[2]}`).join('<br>')}`
              : '',
            on: start,
            back
          });
        }, 1100);
      };
      pan.innerHTML = `<div class="l3-read">Chaque carton est un circuit de logement. Avant qu’il tombe du tapis, touche le bac qui correspond : section des conducteurs en cuivre et calibre <b>maximal</b> du disjoncteur. Trois erreurs et la chaîne s’arrête.</div><button class="btn y" id="chg">Démarrer la chaîne</button><p class="l3-note">3 étoiles à 400 points. Au clavier : touches 1 à 4. Record : ${l3S().ch.sc || 0} points.</p>`;
      $('#chg').onclick = start;
      L3.dbg = {
        start,
        send,
        front: () => front(),
        get sc() {
          return sc;
        }
      };
    }
  );
}

/**
 * Labo 3D — Le triphasé dans l'espace
 *
 * Trois tensions simples (230 V efficaces) décalées de 120° : chaque vecteur qui tourne trace une hélice
 * dans le temps, et l'ombre de l'hélice sur le mur est la sinusoïde. Charges résistives en étoile :
 * courant de neutre et tensions en cas de rupture du neutre calculés (théorème de Millman).
 */

/** P : [P1, P2, P3] en watts sous 230 V ; coupe : neutre coupé. */
function l3Tri(P, coupe) {
  const V = [0, -120, -240].map(d => [
      230 * Math.cos((d * Math.PI) / 180),
      230 * Math.sin((d * Math.PI) / 180)
    ]),
    Y = P.map(p => p / 52900),
    sY = Y[0] + Y[1] + Y[2];
  let N = [0, 0];
  if (coupe && sY > 0) N = [0, 1].map(k => (V[0][k] * Y[0] + V[1][k] * Y[1] + V[2][k] * Y[2]) / sY);
  const u = V.map(v => Math.hypot(v[0] - N[0], v[1] - N[1])),
    I = u.map((x, i) => x * Y[i]),
    In = coupe ? 0 : Math.hypot(...[0, 1].map(k => V.reduce((s, v, i) => s + v[k] * Y[i], 0)));
  return { V, N, u, I, In };
}
const L3_TQ = [
  {
    t: 'Entre deux phases d’un réseau 230/400 V, pourquoi mesure-t-on 400 V et pas 460 V ?',
    a: [
      'Les tensions sont décalées de 120° : on multiplie par √3',
      'Parce qu’il y a des pertes',
      'Le voltmètre indique la moyenne',
      'Le neutre retire 60 V'
    ],
    x: 'U = V × √3 = 230 × 1,732 ≈ 400 V. Les tensions s’ajoutent comme des vecteurs, pas comme des nombres.'
  },
  {
    t: 'Trois radiateurs identiques, un par phase, en étoile. Quel courant dans le neutre ?',
    a: [
      '0 A',
      'Trois fois le courant d’un radiateur',
      'Le courant d’un radiateur',
      'Le courant divisé par √3'
    ],
    x: 'Charge équilibrée : les trois courants se compensent à chaque instant.'
  },
  {
    t: 'Dans un immeuble triphasé, des lampes grillent chez certains et éclairent faiblement chez d’autres. Tu penses à…',
    a: [
      'Une rupture du neutre',
      'Un différentiel trop sensible',
      'Une phase et le neutre inversés',
      'Une mauvaise prise de terre'
    ],
    x: 'Neutre coupé et charges inégales : les phases peu chargées montent vers 400 V, les phases chargées s’effondrent.'
  },
  {
    t: 'Un moteur triphasé absorbe 5 A sous 400 V avec cos φ = 0,8. Quelle puissance active ?',
    a: ['2,77 kW', '1,6 kW', '4,8 kW', '2 kW'],
    x: 'P = √3 × U × I × cos φ = 1,732 × 400 × 5 × 0,8 ≈ 2 770 W.'
  }
];

function triView(back) {
  l3Screen(
    {
      t: 'Le triphasé dans l’espace',
      c: '#4527a0',
      mod: 'alternatif',
      back,
      sub: 'Trois vecteurs tournent, l’hélice montre le temps, l’ombre au mur donne les sinusoïdes.'
    },
    (host, pan) => {
      const st = l3Stage(host, {
        cam: [-4.6, 3.4, 11.6],
        tgt: [1.3, -0.5, 0],
        min: 6,
        max: 24,
        fov: 38,
        wide: 1.42,
        bg: '#10172a',
        polar: Math.PI * 0.7,
        sun: 1.4
      });
      const T = THREE,
        S3 = st.scene,
        R = 1.9,
        LAM = 5.2,
        x0 = -3.6,
        x1 = 7;
      st.ren.localClippingEnabled = true;
      const clip = [new T.Plane(new T.Vector3(1, 0, 0), -x0), new T.Plane(new T.Vector3(-1, 0, 0), x1)];
      const col = ['#c87a45', '#7b8db0', '#e6ebf2'],
        nm = ['L1', 'L2', 'L3'];
      // mur du fond et axes
      const wall = l3Mesh(
        new T.PlaneGeometry(x1 - x0, 5),
        l3Mat('#1d2a4a', { roughness: 0.95 }),
        (x0 + x1) / 2,
        0,
        -2.7
      );
      wall.castShadow = false;
      const ln = (a, b, c) => {
        const g = new T.BufferGeometry().setFromPoints([new T.Vector3(...a), new T.Vector3(...b)]);
        const l = new T.Line(g, new T.LineBasicMaterial({ color: c }));
        l.userData.ghost = true;
        return l;
      };
      S3.add(wall, ln([x0, 0, 0], [x1, 0, 0], '#5a6fa3'), ln([x0, 0, -2.68], [x1, 0, -2.68], '#5a6fa3'));
      for (let i = 1; i < 5; i++)
        S3.add(ln([x0 + i * LAM * 0.5, -2.3, -2.68], [x0 + i * LAM * 0.5, 2.3, -2.68], '#2f4270'));
      const disc = l3Mesh(
        new T.TorusGeometry(R, 0.025, 8, 80),
        new T.MeshBasicMaterial({ color: '#5a6fa3' }),
        x0,
        0,
        0
      );
      disc.rotation.y = Math.PI / 2;
      disc.castShadow = false;
      S3.add(disc);
      const hel = [],
        sin = [];
      nm.forEach((n, i) => {
        const pa = [],
          pb = [],
          N = 360;
        for (let k = 0; k <= N; k++) {
          const x = (k / N) * LAM * 4,
            a = -(x / LAM) * 2 * Math.PI - (i * 2 * Math.PI) / 3;
          pa.push(new T.Vector3(x, R * Math.sin(a), R * Math.cos(a)));
          pb.push(new T.Vector3(x, R * Math.sin(a), 0));
        }
        const mk = (p, r, o) => {
          const m = new T.Mesh(
            new T.TubeGeometry(new T.CatmullRomCurve3(p), 420, r, 6),
            new T.MeshBasicMaterial({
              color: col[i],
              clippingPlanes: clip,
              toneMapped: false,
              transparent: o < 1,
              opacity: o
            })
          );
          S3.add(m);
          return m;
        };
        hel.push(mk(pa, 0.03, 0.5));
        const s = mk(pb, 0.05, 1);
        s.position.z = -2.62;
        sin.push(s);
      });
      // vecteurs, point étoile, liaisons
      const vec = nm.map((n, i) => l3Arrow(col[i], 0.06)),
        star = l3Mesh(
          new T.SphereGeometry(0.14, 20, 14),
          new T.MeshBasicMaterial({ color: '#3fa0e8', toneMapped: false }),
          x0,
          0,
          0
        ),
        tips = nm.map(() => new T.Object3D()),
        comp = l3Arrow('#ffcf1a', 0.045);
      S3.add(star, ...vec, ...tips, comp);
      const labs = nm.map((n, i) => st.label(tips[i], n, 0.28)),
        lN = st.label(star, 'N', -0.3),
        mid = new T.Object3D();
      S3.add(mid);
      const lU = st.label(mid, 'U12 = 400 V', 0, 'sel');
      // trois lampes témoins
      const lam = nm.map((n, i) => {
        const x = -1.7 + i * 2.7,
          m = new T.MeshStandardMaterial({ color: '#fff3cf', emissive: '#ffc94d', roughness: 0.2 }),
          b = l3Mesh(new T.SphereGeometry(0.42, 24, 18), m, x, -2.15, 2.2),
          li = new T.PointLight('#ffcf6a', 0, 6);
        li.position.set(x, -1.6, 2.8);
        const base = l3Cyl(0.24, 0.5, L3M.acier(), x, -2.7, 2.2);
        S3.add(b, li, base, l3Cyl(0.5, 0.2, l3Mat(col[i]), x, -3.05, 2.2));
        return { m, li, lb: st.label(b, '', 0.72, 'v') };
      });
      const s = { P: [1500, 1500, 1500], cut: false, spd: 1, comp: true };
      let th = 0;
      st.tick((dt, tt) => {
        const r = l3Tri(s.P, s.cut);
        th += dt * 1.1 * s.spd;
        const k = R / 230,
          rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
        const n = rot(r.N, th).map(v => v * k);
        star.position.set(x0, n[1], n[0]);
        const tip = r.V.map(v => rot(v, th).map(q => q * k));
        tip.forEach((p, i) => {
          vec[i].position.copy(star.position);
          vec[i].to(0, p[1] - n[1], p[0] - n[0]);
          tips[i].position.set(x0, p[1], p[0]);
          // l'hélice défile : le présent est au niveau du disque
          const sh = ((((th / (2 * Math.PI)) * LAM) % LAM) + LAM) % LAM;
          hel[i].position.x = sin[i].position.x = x0 - LAM + sh;
          labs[i].set(`${nm[i]} · ${l3f(r.u[i], 0)} V`);
          const u = r.u[i],
            br = s.P[i] ? (u / 230) ** 2 : 0,
            hs = u > 253;
          lam[i].m.emissiveIntensity = Math.min(3.4, br * 1.1) * (hs ? 0.8 + 0.2 * Math.sin(tt * 30 + i) : 1);
          lam[i].m.emissive.set(hs ? '#ffffff' : '#ffc94d');
          lam[i].li.intensity = Math.min(26, br * 7);
          lam[i].lb.set(`<b class="${hs ? 'ko' : u < 207 ? 'warn' : ''}">${nm[i]} : ${l3f(u, 0)} V</b>`);
        });
        comp.visible = s.comp;
        comp.position.copy(tips[1].position);
        if (s.comp) comp.to(0, tip[0][1] - tip[1][1], tip[0][0] - tip[1][0]);
        mid.position.lerpVectors(tips[0].position, tips[1].position, 0.5);
        lU.show(s.comp);
        const h = `Courants : L1 <b>${l3A(r.I[0])}</b> · L2 <b>${l3A(r.I[1])}</b> · L3 <b>${l3A(r.I[2])}</b><br>${
          s.cut
            ? r.u.some(u => u > 253)
              ? '<b class="ko">Neutre coupé :</b> le point étoile se déplace. Des appareils reçoivent plus de 253 V (230 V + 10 %) : ils grillent.'
              : '<b class="warn">Neutre coupé</b>, mais les charges sont assez équilibrées pour l’instant.'
            : `Courant de neutre : <b class="${r.In < 0.1 ? 'ok' : ''}">${l3A(r.In)}</b>${r.In < 0.1 ? ' : charges équilibrées, il ne sert presque à rien… tant que ça dure.' : ''}`
        }`;
        const e = $('#tro');
        if (e && e._h !== h) e.innerHTML = e._h = h;
        if (goal) goal(r);
      });
      let goal = null;
      const tabs = k =>
        `<div class="l3-tabs"><button data-tt="ex" class="${k === 'ex' ? 'on' : ''}">Explorer</button><button data-tt="def" class="${k === 'def' ? 'on' : ''}">Défis</button></div>`;
      const bt = () =>
        $$('[data-tt]').forEach(b => (b.onclick = () => (b.dataset.tt === 'ex' ? free() : def(0, 0))));
      const ctrls = lock =>
        `${nm.map((n, i) => l3Sl('tr' + i, `Charge sur ${n} :`, 100, 3500, 50, s.P[i])).join('')}<div class="l3-chips"><button id="trn" class="${s.cut ? 'on' : ''}">${s.cut ? 'Rebrancher le neutre' : 'Couper le neutre'}</button>${lock ? '' : `<button id="tru" class="${s.comp ? 'on' : ''}">Voir U12 (400 V)</button><button id="trs">Figer</button>`}</div><div class="l3-read" id="tro"></div>`;
      const bind = (o = {}) => {
        nm.forEach((n, i) => {
          const e = $('#tr' + i),
            up = () => {
              s.P[i] = +e.value;
              $(`#tr${i}v`).textContent = l3f(s.P[i], 0) + ' W';
            };
          e.oninput = up;
          up();
          if (o.lock === i) e.disabled = true;
        });
        $('#trn').onclick = e => {
          if (o.neutre) return toast(o.neutre);
          s.cut = !s.cut;
          e.target.classList.toggle('on', s.cut);
          e.target.textContent = s.cut ? 'Rebrancher le neutre' : 'Couper le neutre';
        };
      };
      const free = () => {
        goal = null;
        s.spd = 1;
        s.comp = true;
        pan.innerHTML =
          tabs('ex') +
          ctrls() +
          `<details class="l3-ret" open><summary>À retenir</summary><ul><li><b>Tension simple</b> (phase-neutre) : V = 230 V. <b>Tension composée</b> (entre phases) : U = V × √3 ≈ 400 V.</li><li>Charges égales : le courant de neutre est nul. Charges inégales : le neutre transporte la différence (avec des appareils électroniques, il peut même être très chargé à cause des harmoniques).</li><li><b>Neutre coupé</b> : les phases peu chargées montent, jusqu'à 400 V au pire. On ne coupe donc jamais le neutre seul, et on serre bien ses bornes.</li><li>Répartis les circuits monophasés sur les trois phases.</li></ul></details><p class="l3-note">Charges supposées résistives. Tensions en valeurs efficaces ; rotation ralentie (en vrai : 50 tours par seconde).</p>`;
        bt();
        bind();
        $('#tru').onclick = e => e.target.classList.toggle('on', (s.comp = !s.comp));
        $('#trs').onclick = e => {
          s.spd = s.spd ? 0 : 1;
          e.target.textContent = s.spd ? 'Figer' : 'Relancer';
        };
      };
      const G = [
        {
          t: 'Annule le courant de neutre. La charge de L1 est imposée.',
          P: [2300, 700, 3100],
          cut: false,
          o: { lock: 0, neutre: 'Le neutre reste branché pour ce défi.' },
          ok: r => r.In < 0.12,
          x: 'Trois charges égales : les courants se compensent, IN = 0.'
        },
        {
          t: 'Montre le danger : neutre coupé, fais monter un appareil au-dessus de 330 V.',
          P: [1500, 1500, 1500],
          cut: false,
          o: {},
          ok: r => s.cut && Math.max(...r.u) > 330,
          x: 'La phase la moins chargée subit la surtension. Une ampoule ou une box 230 V est détruite.'
        },
        {
          t: 'Le neutre est coupé et tu ne peux pas le réparer. Ramène toutes les tensions entre 225 et 235 V.',
          P: [3200, 400, 1100],
          cut: true,
          o: { lock: 2, neutre: 'Il est coupé : agis sur les charges.' },
          ok: r => r.u.every(u => u > 225 && u < 235),
          x: 'Charges équilibrées : le point étoile revient au centre. C’est pour cela qu’un moteur triphasé n’a pas besoin de neutre.'
        }
      ];
      const def = (i, good) => {
        goal = null;
        s.spd = 1;
        if (i < G.length) {
          const g = G[i];
          s.P = [...g.P];
          s.cut = g.cut;
          s.comp = false;
          pan.innerHTML = `${tabs('def')}<div class="l3-q"><small>Défi ${i + 1} / ${G.length + L3_TQ.length}</small><p>${g.t}</p></div>${ctrls(1)}<div id="trg"></div>`;
          l3Top();
          bt();
          bind(g.o);
          let hold = 0;
          goal = r => {
            hold = g.ok(r) ? hold + 1 : 0;
            if (hold < 12) return;
            goal = null;
            bump(true, 15);
            $('#trg').innerHTML =
              `<div class="fb ok"><b>Réussi.</b> ${g.x}</div><button class="btn y" id="trk">Continuer</button>`;
            $('#trk').onclick = () => def(i + 1, good + 1);
            $('#trk').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          };
          return;
        }
        const j = i - G.length;
        s.P = [1500, 1500, 1500];
        s.cut = false;
        pan.innerHTML = tabs('def') + '<div id="trq"></div>';
        bt();
        if (j >= L3_TQ.length) {
          const n = G.length + L3_TQ.length,
            stars = good >= n ? 3 : good >= n - 1 ? 2 : good >= n - 3 ? 1 : 0,
            t = l3S().tri;
          t.best = Math.max(t.best || 0, stars);
          save();
          return l3End($('#trq'), {
            stars,
            t: `${good} / ${n}`,
            m: 'Équilibrer les phases et soigner le neutre : deux réflexes de pro.',
            on: () => def(0, 0),
            back
          });
        }
        let ok1 = false;
        l3Ask($('#trq'), L3_TQ[j], () => def(i + 1, good + (ok1 ? 1 : 0)), {
          on: ok => ((ok1 = ok), bump(ok, ok ? 10 : 2))
        });
      };
      free();
      L3.dbg = { s, def };
    }
  );
}

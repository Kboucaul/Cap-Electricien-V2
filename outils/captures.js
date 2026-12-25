/**
 * Captures des présentations (img/pres). Il faut Playwright et Python avec Pillow.
 *   python3 -m http.server 8123   puis   node outils/captures.js [id,id…]
 * R : pour chaque outil, la suite des gestes. r lancer l'outil, e exécuter, c toucher, y gros bouton jaune, w attendre, s capturer.
 */
const { chromium } = require('playwright'),
  { execFileSync } = require('child_process'),
  path = require('path');
const R = {
  't-bo': [
    [
      'e',
      () => {
        S.bo = null;
        TOOLS['t-bo'].run();
      }
    ],
    ['c', '#bgo'],
    ['w', 900],
    ['y'],
    ['w', 1500],
    ['s'],
    ['e', () => PA_K.po.go('bureau/impl', home)],
    ['w', 1500],
    ['s']
  ],
  't-anim': [
    ['e', () => animView('disjoncteur', home)],
    ['w', 1800],
    ['s'],
    ['e', () => animView('triphase', home)],
    ['w', 300],
    ['c', '#a3'],
    ['c', '#a3'],
    ['w', 1500],
    ['s']
  ],
  flash: [['r'], ['w', 300], ['s'], ['c', '#fl'], ['w', 700], ['s']],
  't-wire': [['e', () => PA_K.cb.go('sa', home)], ['w', 900], ['s'], ['r'], ['w', 400], ['s']],
  't-su': [['e', () => suJoue(3, home)], ['w', 900], ['s'], ['r'], ['s']],
  't-chf': [
    ['e', () => filmJoue('c_lustre', home)],
    ['w', 900],
    ['s'],
    ['c', '#f3'],
    ['c', '#f3'],
    ['c', '#f3'],
    ['c', '#f3'],
    ['w', 900],
    ['s']
  ],
  't-film': [
    ['e', () => filmJoue('f_lavelinge', home)],
    ['w', 300],
    ['c', '#f3'],
    ['c', '#f3'],
    ['w', 900],
    ['s'],
    [
      'e',
      () => {
        let k = 0;
        while (!document.querySelector('.flm-r') && k++ < 20) document.querySelector('#f3').click();
      }
    ],
    ['w', 500],
    ['s']
  ],
  't-pf': [['e', () => pfPlan(4, home)], ['w', 700], ['s'], ['r'], ['s']],
  't-tab': [
    ['r'],
    ['c', '#g2'],
    ['w', 700],
    [
      'e',
      () => {
        const g = [...document.querySelectorAll('#app svg')].sort(
          (a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height
        )[0];
        scrollTo(0, scrollY + g.getBoundingClientRect().top - 90);
      }
    ],
    ['w', 300],
    ['s'],
    ['r'],
    ['s']
  ],
  't-tp': [
    ['e', () => PA_K.tp.go('secu1', home)],
    ['w', 700],
    ['s'],
    ['e', () => PA_K.tp.go('pla3', home)],
    ['w', 700],
    ['s']
  ],
  't-vr': [['r'], ['w', 300], ['s']],
  't-rf': [
    ['r'],
    ['c', '[data-d=studio]'],
    ['w', 800],
    ['s'],
    ['r'],
    ['c', '[data-p=releve]'],
    ['w', 700],
    ['s']
  ],
  't-bac': [
    ['e', () => PA_K.bx.go('allumage', home)],
    ['w', 1000],
    ['s'],
    ['r'],
    ['w', 400],
    ['c', '[data-tab=exp]'],
    ['w', 500],
    ['e', () => scrollTo(0, 520)],
    ['s']
  ],
  't-rj': [
    ['r'],
    ['w', 300],
    [
      'e',
      () => {
        const L = ['bv', 'v', 'bo', 'b', 'bb', 'o', 'bm', 'm'];
        L.slice(0, 5).forEach((k, i) => {
          const b = document.querySelector('[data-k="' + k + '"]');
          if (b) {
            b.click();
            const z = document.querySelector('[data-i="' + i + '"]');
            z && z.click();
          }
        });
      }
    ],
    ['w', 300],
    ['s']
  ],
  't-lab': [
    ['e', () => autopsie('disj', home)],
    ['w', 2600],
    ['s'],
    ['e', () => msvView(home)],
    ['w', 2600],
    ['s']
  ],
  't-norme': [
    ['e', () => normePlace('cuisine', home)],
    ['w', 2500],
    ['s'],
    ['e', () => normeVol('sdb1', home)],
    ['w', 2500],
    ['s']
  ],
  't-app': [
    ['e', () => apJoue('vat', home, false)],
    ['w', 800],
    ['s'],
    ['e', () => apJoue('pince', home, false)],
    ['w', 800],
    ['s']
  ],
  't-mm': [
    ['e', () => mmMission(0, home)],
    ['w', 800],
    ['s'],
    ['e', () => mmMission(7, home)],
    ['w', 800],
    ['s']
  ],
  't-exp': [['e', () => PA_K.xe.go('studio', home)], ['w', 900], ['s'], ['r'], ['s']],
  't-ecole': [
    ['e', () => PA_K.ec.go(ECOLE[0].id, home)],
    ['w', 800],
    ['s'],
    ['e', () => PA_K.ec.go(ECOLE[4].id, home)],
    ['w', 600],
    ['s']
  ],
  't-sos': [
    ['r'],
    ['c', '#go'],
    ['w', 1600],
    ['s'],
    [
      'e',
      () => {
        const b = [...document.querySelectorAll('button')].find(b => /^Tableau$/.test(b.textContent.trim()));
        b && b.click();
      }
    ],
    ['w', 900],
    ['s']
  ],
  't-sim': [['r'], ['c', '.sm-go'], ['w', 1600], ['s'], ['r'], ['s']],
  't-diag': [['r'], ['c', '.dlv'], ['w', 2500], ['s'], ['r'], ['s']],
  't-ce': [['e', () => ceJoue('dep/3', home)], ['w', 500], ['s'], ['r'], ['w', 300], ['s']],
  't-rn': [
    ['r'],
    ['c', '[data-r="det/1"]'],
    ['w', 700],
    ['s'],
    ['r'],
    ['c', '[data-r="pas/1"]'],
    ['w', 700],
    ['s']
  ],
  't-jo': [['r'], ['c', '[data-j=toit]'], ['w', 900], ['s'], ['r'], ['s']],
  't-cons': [['r'], ['c', '[data-k="0"]'], ['w', 800], ['s'], ['r'], ['s']],
  't-gest': [['e', () => gesteView('prise', home)], ['w', 600], ['s'], ['r'], ['s']],
  't-pass': [['r'], ['w', 300], ['s']],
  't-devis': [['r'], ['w', 400], ['s']],
  daily: [['r'], ['w', 400], ['s'], ['c', '#ex .opt'], ['w', 900], ['s']],
  'tb-day': [['r'], ['w', 500], ['s'], ['c', '#go'], ['w', 2500], ['s']],
  'tb-age': [['r'], ['w', 400], ['s'], ['c', '#go'], ['w', 4500], ['s']],
  xpress: [['r'], ['w', 400], ['s'], ['c', '#ex .opt'], ['w', 900], ['s']],
  't-errs': [['r'], ['w', 400], ['s'], ['c', '#ex .opt'], ['w', 900], ['s']],
  't-asc': [['r'], ['c', '#g1'], ['w', 900], ['s'], ['r'], ['s']],
  't-xp': [['r'], ['c', '[data-c=pac]'], ['w', 800], ['s'], ['r'], ['c', '#x-mix'], ['w', 600], ['s']],
  't-brain': [
    ['e', () => runSeries({ acts: ['color'], mode: 'x', title: 'Code couleurs' }, home)],
    ['w', 500],
    ['y'],
    ['w', 2500],
    ['s'],
    ['e', () => runSeries({ acts: ['memo'], mode: 'x', title: 'Mémoire' }, home)],
    ['w', 500],
    ['y'],
    ['w', 2500],
    ['s']
  ],
  't-bul': [['r'], ['c', '#gD'], ['w', 1200], ['s'], ['r'], ['s']],
  't-cwx': [['r'], ['c', '[data-s=all]'], ['w', 900], ['s']],
  't-sym': [
    ['r'],
    ['c', '[data-g=symf]'],
    ['w', 700],
    ['s'],
    ['r'],
    ['c', '[data-g=symd]'],
    ['w', 700],
    ['s']
  ],
  't-calc': [['r'], ['w', 400], ['s']],
  't-prof': [['r'], ['s']],
  't-et': [['e', () => etGame(5, home)], ['w', 2500], ['s'], ['r'], ['w', 600], ['s']],
  't-hz': [['r'], ['c', '#go'], ['w', 5000], ['s'], ['r'], ['w', 900], ['s']],
  't-vl': [
    [
      'e',
      () => {
        vlGame(vlNeuf(5, false, 4), () => vlHome(home));
        document.getElementById('i1').click();
        const V = VL.V;
        V.eu = 4000;
        for (let z = 0; z < 9; z++) vlArrive(V);
        for (let g = 0; g < 3; g++)
          for (const n of V.N.slice(1))
            if (!n.ali) {
              let b = null,
                d = 1e9;
              for (const m of V.N) {
                if (m === n || (!m.ali && m.k !== 'poste')) continue;
                const q = vlLong(V, n, m);
                if (q < d) ((d = q), (b = m));
              }
              if (b) vlRelie(V, b, n);
            }
        V.h = 15;
      }
    ],
    ['w', 1500],
    ['s'],
    [
      'e',
      () => {
        VL.V.h = 20.6;
      }
    ],
    ['w', 900],
    ['s']
  ],
  't-run': [
    ['r'],
    ['w', 900],
    ['s'],
    [
      'e',
      () => {
        const b = [...document.querySelectorAll('#app button')].find(b =>
          /Jouer|Courir|partir|Go/i.test(b.textContent)
        );
        b && b.click();
      }
    ],
    ['w', 3500],
    ['s']
  ],
  't-vol': [['r'], ['c', '#go'], ['w', 2600], ['s'], ['r'], ['w', 700], ['s']],
  't-cj': [['r'], ['c', '#go'], ['w', 2500], ['s'], ['r'], ['w', 700], ['s']],
  't-net': [['r'], ['w', 900], ['s']],
  't-2k': [
    [
      'e',
      () => {
        S.g2k = null;
        const d = document.createElement('div');
      }
    ],
    ['r'],
    ['w', 500],
    [
      'e',
      async () => {
        const K = ['ArrowLeft', 'ArrowDown', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowDown'];
        for (let i = 0; i < 34; i++) {
          dispatchEvent(new KeyboardEvent('keydown', { key: K[i % 6], bubbles: true }));
          document.dispatchEvent(new KeyboardEvent('keydown', { key: K[i % 6], bubbles: true }));
          await new Promise(r => setTimeout(r, 70));
        }
      }
    ],
    ['w', 500],
    ['s']
  ],
  't-zen': [['r'], ['w', 500], ['s']],
  't-yt': [['r'], ['w', 500], ['s']],
  'g-qcm': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'qcm'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-vf': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'vf'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-trou': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'trou'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-rel': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'rel'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-cw': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'cw'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-err': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'err'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-ord': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'ord'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-tri': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'tri'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-multi': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.ex.some(e => e.k === 'multi')),
          'multi'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-num': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'num'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-ws': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'ws'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-hang': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'hang'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-mem': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'protections'),
          'mem'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'g-symb': [
    [
      'e',
      () =>
        startGame(
          MODS.find(m => m.id === 'schemas'),
          'symb'
        )
    ],
    ['w', 700],
    ['s']
  ],
  'x-ep1': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-ep1'] = 1;
      }
    ],
    ['c', '#x-ep1'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-ep2': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-ep2'] = 1;
      }
    ],
    ['c', '#x-ep2'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-ep3': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-ep3'] = 1;
      }
    ],
    ['c', '#x-ep3'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  't-jury': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['t-jury'] = 1;
      }
    ],
    ['c', '#t-jury'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-pro': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-pro'] = 1;
      }
    ],
    ['c', '#x-pro'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-w-mat': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-w-mat'] = preS()['x-w-pse'] = preS()['x-w-gen'] = preS()['x-w-tec'] = 1;
      }
    ],
    ['c', '#x-w-mat'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-w-pse': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-w-mat'] = preS()['x-w-pse'] = preS()['x-w-gen'] = preS()['x-w-tec'] = 1;
      }
    ],
    ['c', '#x-w-pse'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-w-gen': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-w-mat'] = preS()['x-w-pse'] = preS()['x-w-gen'] = preS()['x-w-tec'] = 1;
      }
    ],
    ['c', '#x-w-gen'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ],
  'x-w-tec': [
    [
      'e',
      () => {
        S.htab = 'exam';
        home();
      }
    ],
    [
      'e',
      () => {
        preS()['x-w-mat'] = preS()['x-w-pse'] = preS()['x-w-gen'] = preS()['x-w-tec'] = 1;
      }
    ],
    ['c', '#x-w-tec'],
    ['w', 900],
    ['s'],
    ['y'],
    ['w', 900],
    ['s']
  ]
};

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }),
    p = await b.newPage({ viewport: { width: 390, height: 680 }, deviceScaleFactor: 2 }),
    ids = (process.argv[2] || '').split(',').filter(Boolean),
    dossier = path.join(__dirname, '..', 'img', 'pres');
  await p.goto('http://localhost:8123/index.html');
  for (const id of ids.length ? ids : Object.keys(R)) {
    let n = 0;
    await p.evaluate(() => {
      const i = document.getElementById('intro');
      if (i) i.remove();
      Object.assign(S, { xp: 1e5, tuto: 1, nom: 'Léa', vl: null });
      sosS().vuA = 1;
      window.titreUp = () => {};
      document
        .querySelectorAll('body > *')
        .forEach(x => x.matches('#app,header,script,style,nav,svg') || x.remove());
    });
    for (const [k, a] of R[id]) {
      if (k === 'e') await p.evaluate(a);
      else if (k === 'r') await p.evaluate(i => TOOLS[i].run(), id);
      else if (k === 'w') await p.waitForTimeout(a);
      else if (k === 'c')
        (await p.waitForTimeout(250), await p.evaluate(s => document.querySelector(s).click(), a));
      else if (k === 'y')
        await p.evaluate(() =>
          [...document.querySelectorAll('.btn.y')]
            .filter(x => x.offsetHeight)
            .pop()
            ?.click()
        );
      else if (k === 's') {
        await p.waitForTimeout(350);
        const f = path.join(dossier, `${id}_${++n}`);
        await p.screenshot({ path: f + '.png' });
        execFileSync('python3', [
          '-c',
          `import os;from PIL import Image;f=${JSON.stringify(f)};Image.open(f+'.png').convert('RGB').resize((468,816),Image.LANCZOS).save(f+'.webp',quality=62,method=6);os.remove(f+'.png')`
        ]);
      }
    }
  }
  await b.close();
})();

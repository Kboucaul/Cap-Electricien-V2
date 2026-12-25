// Textes à enregistrer (légendes des cours animés, questions et réponses du jury), en JSON sur la sortie standard.
// v : qui parle (cours : le narrateur et l'électricien, jury : l'examinatrice, c2 à c4 : une cliente, c7 à c9 : un client,
// sinon un personnage de l'histoire).
//   python3 build.py && node outils/voix_textes.js > /tmp/textes.json && python3 outils/voix.py /tmp/textes.json && python3 build.py
const fs = require('fs'),
  path = require('path'),
  { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
(async () => {
  const b = await chromium.launch(),
    p = await b.newPage();
  await p.route('**/*', r => (r.request().url().startsWith('file:') ? r.continue() : r.abort()));
  await p.goto('file://' + path.join(__dirname, '..', 'index.html'));
  const L = await p.evaluate(() => {
    const V = new Map(JQ.map(q => [q.q, 'jury']));
    [...ANIMS.flatMap(a => a.et.map(e => anTxt(e.x))), ...JQ.map(q => q.r)].forEach(t => V.set(t, 'cours'));
    for (const f of FILMS)
      f.st.forEach(e => {
        const t = filmTx(e),
          v =
            e.qui === 1
              ? `c${(filmFem(f.cl) ? 2 : 7) + ([...f.cl].reduce((q, c) => q + c.charCodeAt(0), 0) % 3)}`
              : 'cours';
        if (!V.has(t) || v === 'cours') V.set(t, v);
      });
    // les tutos des appareils : consigne, ce qu'on voit, question, explication
    AP.forEach(a => {
      V.set(anTxt(a.ret), 'cours');
      a.et.forEach(e => [e.x, e.s, e.ok, e.q, e.e].forEach(t => t && V.set(anTxt(t), 'cours')));
    });
    // l'histoire de « Ma boîte » : chaque personnage a sa voix, le joueur (« moi ») n'en a pas
    const dit = (q, t) => {
      const k = anTxt(t);
      if (q === 'nar') V.set(k, 'cours');
      else if (HI_PERSO[q]) V.set(k, HI_PERSO[q].v);
    };
    const suit = L => {
      for (const l of L || []) {
        if (Array.isArray(l) && typeof l[1] === 'string') dit(l[0], l[1]);
        else if (l.c) l.c.forEach(c => suit(c[2]));
        else if (l.si) (suit(l.L), suit(l.non));
      }
    };
    HI.forEach(h => suit(h.L));
    EP.forEach(e => (suit(e.I), suit(e.ok), suit(e.ko)));
    for (const par of [30, 90])
      for (const f of [{}, { signal: 1, vfin: 1, accident: 1 }]) suit(hiFin({ par, hf: f }));
    VI_CON.forEach(([q, t]) => dit(q, t));
    Object.values(CH_MOT).forEach(L => L.forEach(([q, t]) => dit(q, t)));
    return [...V].map(([t, v]) => ({ t, v }));
  });
  fs.writeSync(1, JSON.stringify(L, null, 1));
  await b.close();
})();

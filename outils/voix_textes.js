// Textes à enregistrer (légendes des cours animés, questions et réponses du jury), en JSON sur la sortie standard.
// v : qui parle (cours : le narrateur, jury : l'examinatrice).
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
    return [...V].map(([t, v]) => ({ t, v }));
  });
  fs.writeSync(1, JSON.stringify(L, null, 1));
  await b.close();
})();

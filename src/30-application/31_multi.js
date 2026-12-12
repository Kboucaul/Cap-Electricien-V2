/**
 * Rendu de l'exercice « Multimètre »
 *
 * Rendu de l'exercice « Multimètre ».
 */

KINDS.multi = ['Multimètre', 'meter'];
const MF = [
  ['vdc', 'V⎓'],
  ['vac', 'V~'],
  ['ohm', 'Ω'],
  ['bip', '·)))'],
  ['adc', 'A⎓'],
  ['aac', 'A~']
];
const MS = [
  ['a10', '10 A'],
  ['ma', 'mA'],
  ['com', 'COM'],
  ['vo', 'VΩ']
];
const MB = [
  ['par', 'En parallèle (sous tension)'],
  ['ser', 'En série (circuit ouvert)'],
  ['hors', 'Hors tension, appareil isolé']
];
const MFN = {
  vdc: 'tension continue',
  vac: 'tension alternative',
  ohm: 'ohmmètre',
  bip: 'continuité',
  adc: 'courant continu',
  aac: 'courant alternatif'
};
R.multi = (it, h, done) => {
  const U = { f: null, s: null, b: null };
  let fin = false;
  const draw = () => {
    const disp = !U.f
      ? 'OFF'
      : { vdc: '--.- V', vac: '---.- V', ohm: '-.-- Ω', bip: '·)))', adc: '-.--- A', aac: '-.--- A' }[U.f];
    h.innerHTML = `<div class="qt">${esc(it.t)}</div>
  <div class="mmeter"><div class="mdisp">${disp}</div>
   <div class="mlab">1. Tourne le sélecteur</div><div class="mdial">${MF.map(([k, l]) => `<button class="mpos${U.f === k ? ' on' : ''}" data-f="${k}" ${fin ? 'disabled' : ''}>${l}</button>`).join('')}</div>
   <div class="mlab">2. Où brancher la pointe rouge ? (la noire reste sur COM)</div><div class="msock">${MS.map(([k, l]) => `<button class="msk${k === 'com' ? ' com' : ''}${U.s === k ? ' on' : ''}" data-s="${k}" ${k === 'com' || fin ? 'disabled' : ''}><i></i>${l}</button>`).join('')}</div></div>
  <div class="mlab" style="margin-top:12px">3. Comment brancher l'appareil ?</div><div class="opts">${MB.map(([k, l]) => `<button class="opt${U.b === k ? ' sel' : ''}" data-b="${k}" ${fin ? 'disabled' : ''}>${l}</button>`).join('')}</div>
  ${fin ? '' : `<div class="acts"><button class="btn y" id="ok" ${U.f && U.s && U.b ? '' : 'disabled'}>Mesurer</button></div>`}`;
    $$('.mpos', h).forEach(
      b =>
        (b.onclick = () => {
          U.f = b.dataset.f;
          draw();
        })
    );
    $$('.msk', h).forEach(
      b =>
        (b.onclick = () => {
          U.s = b.dataset.s;
          draw();
        })
    );
    $$('[data-b]', h).forEach(
      b =>
        (b.onclick = () => {
          U.b = b.dataset.b;
          draw();
        })
    );
    const ok = $('#ok', h);
    if (ok) ok.onclick = check;
  };
  const check = () => {
    fin = true;
    const e = [];
    if (U.f !== it.f) e.push(`Sélecteur : ${MF.find(x => x[0] === it.f)[1]} (${MFN[it.f]})`);
    if (U.s !== it.s) e.push(`Pointe rouge : borne ${MS.find(x => x[0] === it.s)[1]}`);
    if (U.b !== it.b) e.push(`Branchement : ${MB.find(x => x[0] === it.b)[1].toLowerCase()}`);
    const danger = (U.s === 'a10' || U.s === 'ma') && U.b === 'par';
    draw();
    $$('.mpos', h).forEach(b => b.dataset.f === it.f && b.classList.add('ok'));
    $$('.msk', h).forEach(b => b.dataset.s === it.s && b.classList.add('ok'));
    $$('[data-b]', h).forEach(b => {
      if (b.dataset.b === it.b) b.classList.add('ok');
      else if (b.dataset.b === U.b) b.classList.add('ko');
    });
    $('.mdisp', h).textContent = e.length ? (danger ? 'BANG !' : 'ERR') : 'OK';
    done(
      !e.length,
      e.length
        ? (danger ? 'Attention : borne A en parallèle = court-circuit ! ' : '') +
            'Il fallait : ' +
            e.join(' · ') +
            '.'
        : ''
    );
  };
  draw();
};

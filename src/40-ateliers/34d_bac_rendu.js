/**
 * Bac à sable — dessin du matériel
 *
 * Chaque appareil posé est un objet réaliste : borniers à vis, module de rail DIN, plaque murale,
 * ampoule, moteur… Il reflète l'état calculé par le moteur de simulation : lampe qui éclaire selon
 * sa tension, moteur qui tourne, résistance qui rougit, levier abaissé. Les organes de commande
 * montrent aussi leur contact interne (ouvert ou fermé) et leur bobine, comme sur un schéma.
 * Sans simulation (aperçu de la palette), l'appareil est dessiné au repos.
 */

const BAC_COL = {
  plast: '#f4f2ec',
  edge: '#aeb5c4',
  dark: '#2b3247',
  cu: '#c8773a',
  brass: '#d4a640',
  wago: '#f28c28',
  on: '#17904d', // contact fermé
  off: '#8d96aa' // contact ouvert
};

// état « bas niveau » d'un appareil, lisible même sans simulation
function bacState(d, sim) {
  const st = sim
    ? sim.st[d.id]
    : d.ty === 'sw2' || d.ty === 'gtbo'
      ? [0, 0]
      : ['cjn', 'dj', 'id2', 'qf3'].includes(d.ty)
        ? 1
        : 0;
  return { st, S: sim ? sim.S : null };
}

// ---------- pièces communes (coordonnées centrées sur 0,0) ----------
const bacR = (x, y, w, h, r, fill, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
// module de rail DIN : corps clair, bandeau avant en relief
const bacMod = (x, w, h, inner = '') =>
  `<g transform="translate(${x},0)">${bacR(-w / 2, -h / 2, w, h, 4, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width="1.2"')}${bacR(-w / 2 + 2, -h / 4, w - 4, h / 2, 2, 'url(#gPl)', 'stroke="#cfd0cd" stroke-width=".8"')}${inner}</g>`;
// levier de disjoncteur : en haut = fermé (I), en bas = ouvert (O) ; voyant rouge si déclenché sur défaut
const bacLever = (on, trip, w = 14) =>
  `${bacR(-w / 2 - 2, -14, w + 4, 28, 3, 'url(#gDk)')}${bacR(-w / 2, on ? -13 : trip ? -5 : 1, w, 12, 2.5, 'url(#gLv)', 'stroke="#0006" stroke-width=".7"')}<text y="${on ? -3.6 : trip ? 4.4 : 10.4}" class="bmini w">${on ? 'I' : 'O'}</text>${trip ? bacR(-w / 2, 16, w, 4, 1.5, '#e53935', 'class="blink"') : ''}`;
// plaque murale
const bacPlq = (w, h) =>
  `${bacR(-w / 2, -h / 2 + 1.5, w, h, 9, '#0002')}${bacR(-w / 2, -h / 2, w, h, 9, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="1.1"')}`;
// touche basculante
const bacRock = (x, w, h, on, inner = '') =>
  `<g transform="translate(${x},0)">${bacR(-w / 2 - 1.5, -h / 2 - 1.5, w + 3, h + 3, 5, '#c3c9d6')}${bacR(-w / 2, -h / 2, w, h, 4, `url(#${on ? 'gRk1' : 'gRk0'})`)}<path d="M${-w / 2 + 2} ${on ? h / 2 - 1.5 : -h / 2 + 1.5}h${w - 4}" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M${-w / 2} 0h${w}" stroke="#aab2c2" stroke-width=".7"/>${inner}</g>`;
const bacTxt = (x, y, t, c = '', st = '') =>
  `<text x="${x}" y="${y}" class="bmini ${c}"${st ? ` style="${st}"` : ''}>${t}</text>`;

// contact interne entre deux bornes du haut : lame fermée ou ouverte
function bacCtH(x1, x2, closed, y = 42) {
  const c = closed ? BAC_COL.on : BAC_COL.off,
    a = Math.min(x1, x2),
    b = Math.max(x1, x2),
    m = Math.min(12, (b - a) / 3);
  return `<g fill="none" stroke="${c}" stroke-width="${closed ? 2.8 : 2}" stroke-linecap="round" stroke-linejoin="round"><path d="M${a} 32V${y}h${m}M${b} 32V${y}h${-m}"/><path d="M${a + m} ${y}L${b - m} ${closed ? y : y - 9}"/></g><circle cx="${a + m}" cy="${y}" r="2.2" fill="${c}"/><circle cx="${b - m}" cy="${y}" r="2.2" fill="${c}"/>`;
}
// inverseur : le commun touche l'une ou l'autre borne
function bacCtInv(xc, xs, k, y = 43) {
  return xs
    .map(
      (x, i) =>
        `<path d="M${x} 32V${y - 5}" stroke="${i === k ? BAC_COL.on : BAC_COL.off}" stroke-width="${i === k ? 2.8 : 2}" stroke-linecap="round" fill="none"/>`
    )
    .concat(
      k >= 0
        ? `<path d="M${xc} 32V${y + 3}H${xs[k]}V${y - 5}" fill="none" stroke="${BAC_COL.on}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<path d="M${xc} 32V${y + 3}h12" fill="none" stroke="${BAC_COL.off}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join('');
}
// bobine entre deux bornes du haut
const bacCoilH = (x1, x2, on, y = 42) =>
  `<path d="M${x1} 32V${y}H${x2}V32" fill="none" stroke="${on ? '#c77d00' : BAC_COL.off}" stroke-width="2"/>${bacR((x1 + x2) / 2 - 8, y - 5, 16, 10, 2, on ? '#ffcf1a' : '#fff', `stroke="${on ? '#c77d00' : BAC_COL.off}" stroke-width="1.8"`)}`;
// pôle vertical (borne du haut vers borne du bas)
function bacPole(x, closed, y0 = 52, y1 = 110) {
  const c = closed ? BAC_COL.on : BAC_COL.off,
    a = y0 + 16,
    b = y1 - 16;
  return `<g fill="none" stroke="${c}" stroke-width="${closed ? 3 : 2.2}" stroke-linecap="round"><path d="M${x} ${y0}V${a}M${x} ${b}V${y1}"/><path d="M${x} ${b}L${closed ? x : x - 10} ${closed ? a : a + 3}"/></g><circle cx="${x}" cy="${a}" r="2.4" fill="${c}"/><circle cx="${x}" cy="${b}" r="2.4" fill="${c}"/>`;
}

// petit appareil branché sur une prise
function bacAppIcon(app, on, I) {
  switch (app) {
    case 'lampe':
      return `${on ? '<circle cx="0" cy="-4" r="24" fill="url(#bglow)" opacity=".9"/>' : ''}<path d="M-8-2h16l-4-10h-8z" fill="${on ? '#ffe066' : '#e8e8e8'}" stroke="#666"/><path d="M0-2v12M-6 10h12" stroke="#666" stroke-width="2"/>`;
    case 'chargeur':
      return `<rect x="-6" y="-11" width="12" height="20" rx="2.5" fill="#263238"/><rect x="-4" y="-8" width="8" height="13" fill="${on ? '#4fc3f7' : '#455a64'}"/>${on ? '<path d="M1-6l-3 4h2l-1 4 3-5h-2z" fill="#fff"/>' : ''}`;
    case 'aspi':
      return `<ellipse cx="-2" cy="2" rx="9" ry="7" fill="#7e57c2" stroke="#4527a0"/><path d="M6 0q6-10 2-14" fill="none" stroke="#555" stroke-width="2.5"/><circle cx="-7" cy="8" r="2" fill="#333"/><circle cx="3" cy="8" r="2" fill="#333"/>${on ? '<g class="hum"><path d="M-14-6h-4M-14 0h-5" stroke="#999"/></g>' : ''}`;
    case 'radiateur':
      return `<rect x="-12" y="-10" width="24" height="20" rx="3" fill="${on ? '#ff8a65' : '#eceff1'}" stroke="#78909c"/>${[-7, -2, 3, 8].map(x => `<path d="M${x}-7v14" stroke="${on ? '#d84315' : '#b0bec5'}" stroke-width="2.5"/>`).join('')}${on ? '<path class="heatw" d="M-8-14q2-3 0-6M0-14q2-3 0-6M8-14q2-3 0-6" fill="none" stroke="#ff7043" stroke-width="1.5"/>' : ''}`;
    case 'bouilloire':
      return `<path d="M-9 9h18l-2-15h-14z" fill="#cfd8dc" stroke="#607d8b"/><path d="M7-2q6 0 5 6" fill="none" stroke="#607d8b" stroke-width="2"/><rect x="-8" y="-9" width="14" height="3" rx="1" fill="#607d8b"/>${on ? '<path class="heatw" d="M-3-12q3-3 0-6M3-12q3-3 0-6" fill="none" stroke="#90a4ae" stroke-width="1.6"/>' : ''}`;
    case 'voiture':
      return `<path d="M-13 5v-5l4-6h14l5 6v5z" fill="${on ? '#43a047' : '#78909c'}" stroke="#37474f"/><circle cx="-7" cy="6" r="3" fill="#263238"/><circle cx="7" cy="6" r="3" fill="#263238"/>`;
    case 'fuite':
      return `<rect x="-11" y="-11" width="22" height="22" rx="3" fill="#eceff1" stroke="#607d8b"/><circle cy="2" r="6.5" fill="${on ? '#90caf9' : '#cfd8dc'}" stroke="#607d8b" stroke-width="1.5"/><path d="M5-14l-4 7h4l-3 6" fill="none" stroke="#e53935" stroke-width="2"/>`;
    case 'cc':
      return `<path d="M-13 4l5-6 4 6 4-8 4 8 4-6" fill="none" stroke="#5d4037" stroke-width="3"/>${I > 20 ? '<path d="M0-12l2 5 5-2-3 5 5 2-6 1 1 5-4-4-4 4 1-5-6-1 5-2-3-5 5 2z" fill="#ffeb3b" stroke="#f57f17"/>' : ''}`;
    default:
      return `<circle r="11" fill="#fff8" stroke="#6b7690" stroke-width="1.6" stroke-dasharray="3.5 3"/><path d="M-4 0h8M0-4v8" stroke="#6b7690" stroke-width="2" stroke-linecap="round"/>`;
  }
}
// hélice (ventilateur, bout d'arbre moteur)
const bacFan = (r, cls, c = '#7d8da3') =>
  `<g class="${cls}">${[0, 90, 180, 270].map(a => `<path d="M0 0C${r * 0.2} ${-r * 0.7} ${r * 0.75} ${-r * 0.8} ${r * 0.9} ${-r * 0.25}C${r * 0.6} ${-r * 0.1} ${r * 0.3} ${-r * 0.05} 0 0z" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${r * 0.2}" fill="#48556b"/></g>`;

// dessin + ligne d'état d'un appareil
// v : illustration centrée sur (0,0) · k : contacts internes en coordonnées de l'appareil · line : état
function bacDevVis(d, g, sim) {
  const { st, S } = bacState(d, sim),
    p = d.p || {},
    X = k => (g.term[k] || { x: 0 }).x,
    f1 = (x, n = 1) => fr(x, n);
  const U = (a, b) => (sim ? sim.V(d.id + '.' + a, d.id + '.' + b) : 0);
  let v = '',
    k = '',
    line = '';
  switch (d.ty) {
    case 'src':
    case 'src3': {
      const on = sim ? sim.srcOn(d.id) : false,
        trip = S && S.trip[d.id],
        idg = p.idg || 'ID1',
        idt = S && S.idTrip[idg],
        noId = idg === 'none',
        up = on || (!trip && !idt && sim && S.man[d.id]),
        mw = d.ty === 'src3' ? 66 : 38,
        x0 = noId ? 0 : -(mw / 2 + 21) + (mw / 2 + 21) / 2 - (d.ty === 'src3' ? 4 : 0);
      v = bacMod(
        x0,
        mw,
        66,
        `${bacTxt(0, -23, 'C' + (p.In || 16), 'b')}${bacLever(up, !!trip, d.ty === 'src3' ? 34 : 16)}${bacTxt(0, 28, d.ty === 'src3' ? '400 V' : '230 V')}`
      );
      if (!noId)
        v += bacMod(
          x0 + mw / 2 + 23,
          42,
          66,
          `${bacTxt(0, -23, Math.round((p.idS || 0.03) * 1000) + ' mA', 'b')}<g transform="translate(-7,0)">${bacLever(!idt, idt, 12)}</g>${bacR(6, -9, 11, 11, 2, '#ffd23a', 'stroke="#a98500" stroke-width=".8"')}${bacTxt(11.5, -0.5, 'T')}${bacTxt(0, 28, 'diff.')}`
        );
      const pw = sim && d.ty === 'src' ? sim.srcP(d.id) : 0;
      line = !sim
        ? `${d.ty === 'src3' ? '400 V' : '230 V'} · C${p.In || 16} · ${noId ? 'sans différentiel' : Math.round((p.idS || 0.03) * 1000) + ' mA'}`
        : trip
          ? `DÉCLENCHÉ (${trip === 'cc' ? 'court-circuit' : 'surcharge'}) · touche`
          : idt
            ? `DIFFÉRENTIEL DÉCLENCHÉ · touche`
            : on
              ? pw < -30
                ? `ON · injecte ${f1(-pw / 1000, 2)} kW`
                : `ON · ${f1(sim.srcI(d.id), sim.srcI(d.id) < 10 ? 2 : 1)} A`
              : 'OFF · touche pour enclencher';
      break;
    }
    case 'dj': {
      const on = !!st,
        trip = S && S.trip[d.id];
      k = bacPole(X('1'), on) + bacPole(X('3'), on);
      v = bacMod(0, 24, 60, `${bacTxt(0, -20, 'C' + (p.In || 16), 'b')}${bacLever(on, !!trip, 13)}`);
      line = trip
        ? 'DÉCLENCHÉ · touche'
        : on
          ? `fermé · ${sim ? f1(sim.cur('djp:' + d.id + ':L'), 1) : 0} A`
          : 'ouvert';
      break;
    }
    case 'qf3': {
      const fu = (S && S.fuse[d.id]) || {};
      ['1', '3', '5'].forEach((t, i) => {
        const x = X(t);
        k += `<path d="M${x} 52V110" stroke="${st && !fu[i] ? BAC_COL.on : BAC_COL.off}" stroke-width="3" stroke-linecap="round"/><g transform="translate(${st ? 0 : -8},0)">${bacR(x - 9, 60, 18, 42, 6, 'url(#gCe)', 'stroke="#a98d6c"')}${bacR(x - 9, 60, 18, 7, 2, 'url(#gMe)')}${bacR(x - 9, 95, 18, 7, 2, 'url(#gMe)')}${fu[i] ? `<path d="M${x - 5} 74l10 13M${x + 5} 74l-10 13" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M${x} 72V90" stroke="#b08a52" stroke-width="1.6"/>`}</g>`;
      });
      line = Object.values(fu).some(Boolean)
        ? 'FUSIBLE FONDU · touche : remplacer'
        : st
          ? `fermé · aM ${p.In || 6} A`
          : 'ouvert';
      break;
    }
    case 'km3m': {
      const on = !!st;
      k = ['1', '3', '5'].map(t => bacPole(X(t), on)).join('');
      k += `<path d="M${X('1') - (on ? 0 : 5)} 81H${X('5') - (on ? 0 : 5)}" stroke="#56607a" stroke-width="1.6" stroke-dasharray="4 3"/>`;
      line = on ? 'fermé (3 pôles)' : 'ouvert';
      break;
    }
    case 'sw':
    case 'vv':
    case 'perm': {
      const on = !!st,
        ico = {
          sw: '',
          vv: '<path d="M0-7V7M-3.2-4L0-7.2 3.2-4M-3.2 4L0 7.2 3.2 4" stroke="#8b96ab" fill="none" stroke-width="1.6"/>',
          perm: '<path d="M-8-4L8 4M-8 4L8-4" stroke="#8b96ab" fill="none" stroke-width="1.6"/>'
        }[d.ty];
      v = bacPlq(56, 54) + bacRock(0, 38, 38, on, ico);
      if (d.ty === 'sw') k = bacCtH(X('L'), X('1'), on);
      else if (d.ty === 'vv') k = bacCtInv(X('C'), [X('1'), X('2')], on ? 1 : 0);
      else {
        const pr = on
          ? [
              ['1', '4', 47],
              ['2', '3', 41]
            ]
          : [
              ['1', '3', 41],
              ['2', '4', 47]
            ];
        k = pr
          .map(
            ([a, b, y]) =>
              `<path d="M${X(a)} 32V${y}H${X(b)}V32" fill="none" stroke="${BAC_COL.on}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`
          )
          .join('');
      }
      line =
        d.ty === 'sw'
          ? on
            ? 'fermé'
            : 'ouvert'
          : d.ty === 'vv'
            ? `C relié à ${on ? '2' : '1'}`
            : on
              ? 'croisé : 1-4 et 2-3'
              : 'droit : 1-3 et 2-4';
      break;
    }
    case 'sw2': {
      const s = st || [0, 0];
      v = bacPlq(78, 54) + bacRock(-17, 30, 38, !!s[0]) + bacRock(17, 30, 38, !!s[1]);
      k = bacCtH(X('L'), X('1'), !!s[0], 40);
      k += `<path d="M${X('L')} 32V49H${X('2') - 24}M${X('2')} 32V49h-10" fill="none" stroke="${s[1] ? BAC_COL.on : BAC_COL.off}" stroke-width="${s[1] ? 2.8 : 2}" stroke-linejoin="round"/><path d="M${X('2') - 24} 49L${X('2') - 10} ${s[1] ? 49 : 42}" stroke="${s[1] ? BAC_COL.on : BAC_COL.off}" stroke-width="${s[1] ? 2.8 : 2}" stroke-linecap="round"/>`;
      line = `gauche ${s[0] ? 'fermé' : 'ouvert'} · droite ${s[1] ? 'fermé' : 'ouvert'}`;
      break;
    }
    case 'bp':
    case 'bpnc': {
      const pr = sim ? !!sim.press[d.id] : false,
        nc = d.ty === 'bpnc',
        r = pr ? 14 : 16;
      k = bacCtH(X('1'), X('2'), nc ? !pr : pr);
      v = `${bacPlq(56, 54)}<circle r="21" fill="url(#gMe)" stroke="#9aa3b3" stroke-width=".8"/><circle r="${r + 1.5}" cy="${pr ? 0 : 1.5}" fill="#0003"/><circle r="${r}" fill="url(#${nc ? 'gRo' : 'gVe'})"/><ellipse cx="-4" cy="${-r * 0.45}" rx="${r * 0.45}" ry="${r * 0.22}" fill="#fff" opacity="${pr ? 0.25 : 0.5}"/>`;
      line = pr ? 'APPUYÉ' : nc ? 'NF : maintiens pour ouvrir' : 'NO : maintiens appuyé';
      break;
    }
    case 'lamp': {
      // panne cachée du dépannage sur platine : une lampe grillée ne se voit pas, elle reste éteinte
      const burnt = S && S.burnt[d.id] && !(sim.flt && sim.flt.dev && sim.flt.dev[d.id] === 'burnt'),
        b = S && S.burnt[d.id] ? (burnt ? -1 : 0) : sim ? Math.min(1.3, sim.bright(d.id)) : 0,
        lit = b > 0.02,
        o = Math.min(1, Math.max(0, b)),
        led = (p.P || 60) <= 10;
      if (lit)
        v += `<circle cy="9" r="${36 + o * 34}" fill="url(#bglow)" opacity="${bacN2(0.35 + o * 0.65)}"/>`;
      v += `${bacR(-9, -33, 18, 7, 2, 'url(#gDk)')}${bacR(-10, -27, 20, 14, 2.5, 'url(#gMe)', 'stroke="#8b93a3" stroke-width=".8"')}<path d="M-10-23h20M-10-19h20M-10-15h20" stroke="#8b93a3" stroke-width="1"/>`;
      v += led
        ? `${bacR(-11, -13, 22, 13, 3, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width=".8"')}<path d="M-14 0h28c5 5 6 10 6 14a20 20 0 0 1-40 0c0-4 1-9 6-14z" fill="${burnt ? '#5b5f68' : lit ? 'url(#gOn)' : 'url(#gPl)'}" ${lit ? `fill-opacity="${bacN2(0.35 + 0.65 * o)}"` : ''} stroke="#9aa3b3"/>`
        : `<path d="M-8-13h16c1 7 13 12 13 25a21 21 0 0 1-42 0c0-13 12-18 13-25z" fill="${burnt ? '#5b5f68' : 'url(#gGl)'}" stroke="#93a0b5" stroke-width="1.2"/>${lit ? `<path d="M-8-13h16c1 7 13 12 13 25a21 21 0 0 1-42 0c0-13 12-18 13-25z" fill="url(#gOn)" opacity="${bacN2(0.25 + 0.75 * o)}"/>` : ''}<path d="M-4-12L-9 8M4-12L9 8" stroke="${burnt ? '#222' : '#8b93a3'}" stroke-width="1.2"/>${burnt ? '<path d="M-9 8l5 4M9 8l-4 6" stroke="#222" stroke-width="2"/>' : `<path d="M-9 8l3.5 5L-2 8l3.5 5L5 8l4 0" fill="none" stroke="${lit ? '#ff7a00' : '#7c869a'}" stroke-width="${lit ? 2.2 : 1.5}" stroke-linejoin="round"/>`}<path d="M-14 4q-3 9 1 16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/>`;
      line = burnt
        ? 'GRILLÉE · touche pour la changer'
        : lit
          ? `${Math.round(U('L', 'N'))} V · ${Math.round(Math.min(1, b) * 100)} % · ${Math.round(U('L', 'N') ** 2 / ((NET.E * NET.E) / (p.P || 60)))} W`
          : 'éteinte';
      break;
    }
    case 'voy': {
      const on = sim ? sim.lit(d.id) : false,
        c = p.col || '#ffd400';
      v = `${on ? `<circle r="42" fill="${c}" opacity=".18"/><circle r="32" fill="${c}" opacity=".3"/>` : ''}<circle r="24" fill="url(#gMe)" stroke="#8b93a3"/><circle r="18" fill="${c}" opacity="${on ? 1 : 0.35}" stroke="#0003"/><path d="M-10-7a13 13 0 0 1 12-6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>`;
      line = on ? 'allumé' : 'éteint';
      break;
    }
    case 'prise': {
      const app = (S && S.plug[d.id]) || p.app || 'rien',
        on = sim ? sim.lit(d.id) : false,
        A = APPS[app] || APPS.rien,
        I = sim && A.z ? sim.cur('app:' + d.id) : 0,
        run = on && I > 0.01;
      v = `<g transform="translate(-31,0)">${bacPlq(56, 56)}<circle r="21" fill="url(#gWl)" stroke="#c3c9d6"/><circle cx="-8" cy="2" r="3.2" fill="#1b2233"/><circle cx="8" cy="2" r="3.2" fill="#1b2233"/><circle cy="-11" r="3.4" fill="url(#gMe)" stroke="#7c869a" stroke-width=".8"/>${
        app !== 'rien' ? `<circle r="16" fill="url(#gDk)"/><circle r="10" fill="#39435c"/>` : ''
      }</g>`;
      if (app !== 'rien')
        v += `<path d="M-22 8C-14 30 6 30 14 14" fill="none" stroke="#2b3247" stroke-width="3.2" stroke-linecap="round"/><g transform="translate(33,-1) scale(1.75)">${bacAppIcon(app, run, I)}</g>`;
      else v += `<g transform="translate(33,0) scale(1.35)">${bacAppIcon('rien')}</g>`;
      line =
        app === 'rien'
          ? on
            ? '230 V · touche : brancher'
            : 'touche : brancher un appareil'
          : `${A.n.split(' (')[0].split(' avec')[0]}${on ? ` · ${f1(I, 1)} A` : ''}`;
      break;
    }
    case 'tl':
    case 'km':
    case 'kmi':
    case 'cjn': {
      const c = sim ? sim.coil(d.id) : false,
        closed = d.ty === 'tl' ? !!st : d.ty === 'cjn' ? st === 2 || (st === 1 && c) : c;
      k = bacCoilH(X('A1'), X('A2'), c);
      if (d.ty === 'tl' || d.ty === 'cjn') k += bacCtH(X('1'), X('2'), closed);
      if (d.ty === 'km') k += bacCtH(X('13'), X('14'), c) + bacCtH(X('1'), X('2'), c);
      if (d.ty === 'kmi') k += bacCtH(X('13'), X('14'), c) + bacCtH(X('21'), X('22'), !c);
      if (d.ty === 'tl' || d.ty === 'cjn')
        v = bacMod(
          0,
          44,
          54,
          `${bacTxt(0, -17, d.ty === 'tl' ? '16 A' : 'J/N', 'b')}${bacR(-12, -10, 24, 20, 3, 'url(#gDk)')}${d.ty === 'cjn' ? `<g transform="rotate(${[-35, 0, 35][st || 0]})">${bacR(-2, -8, 4, 13, 2, '#fff')}</g>` : `${bacR(-9, closed ? -8 : -1, 18, 9, 2, closed ? '#ffcf1a' : '#9aa3b3')}`}${bacTxt(0, 22, d.ty === 'cjn' ? ['0', 'AUTO', 'I'][st || 0] : closed ? 'I' : 'O', 'b')}`
        );
      else
        v = `${bacR(-46, -26, 92, 52, 5, 'url(#gDk)')}${bacR(-40, -20, 80, 40, 4, '#3a4460')}${bacR(-22, c ? -8 : -13, 44, 22, 3, 'url(#gGr)', 'stroke="#0005"')}${bacTxt(0, c ? 7 : 2, c ? 'collé' : 'repos', 'b')}<circle cx="34" cy="-13" r="3.5" fill="${c ? '#ffcf1a' : '#6b7690'}"/>`;
      line =
        d.ty === 'cjn'
          ? `${['0 arrêt', 'AUTO', 'I marche forcée'][st || 0]}${c ? ' · bobine alimentée' : ''}`
          : `${c ? 'bobine alimentée' : 'bobine au repos'}${d.ty === 'tl' ? ` · contact ${st ? 'fermé' : 'ouvert'}` : ''}`;
      break;
    }
    case 'km3': {
      const c = sim ? sim.coil(d.id) : false;
      k = ['1', '3', '5', '13'].map(t => bacPole(X(t), c)).join('') + bacPole(X('21'), !c);
      const xa = X('A1');
      k += `<path d="M${xa} 52V110" stroke="${c ? '#c77d00' : BAC_COL.off}" stroke-width="2.4"/>${bacR(xa - 11, 70, 22, 22, 3, c ? '#ffcf1a' : '#fff', `stroke="${c ? '#c77d00' : BAC_COL.off}" stroke-width="2"`)}<path d="M${X('1') - (c ? 0 : 5)} 81H${xa - 11}M${xa + 11} 81H${X('21') - (c ? 5 : 0)}" stroke="#56607a" stroke-width="1.6" stroke-dasharray="4 3"/>`;
      line = c ? 'bobine alimentée' : 'bobine au repos';
      break;
    }
    case 'rt':
    case 'rt3': {
      const tr = S && S.rtTrip[d.id];
      if (d.ty === 'rt') {
        k = bacCtH(X('95'), X('96'), !tr) + bacCtH(X('97'), X('98'), !!tr);
        v = bacMod(
          0,
          64,
          54,
          `${bacR(-26, -10, 14, 14, 3, tr ? '#e53935' : '#fff', 'stroke="#7c869a"')}<circle cx="4" cy="-3" r="9" fill="url(#gMe)" stroke="#7c869a"/><path d="M4-3l5-6" stroke="#e8590c" stroke-width="2.6" stroke-linecap="round"/><circle cx="23" cy="-3" r="6" fill="#1e6fd9" stroke="#0004"/>${bacTxt(-19, 20, tr ? 'déf.' : 'ok')}${bacTxt(23, 20, 'reset')}`
        );
      } else {
        k = ['1', '3', '5']
          .map(
            t =>
              `<path d="M${X(t)} 52V68M${X(t)} 94V110" stroke="${BAC_COL.on}" stroke-width="3" stroke-linecap="round"/>${bacR(X(t) - 9, 68, 18, 26, 2, '#fff', `stroke="${BAC_COL.on}" stroke-width="1.8"`)}<path d="M${X(t)} 68v7h-5v12h5v7" fill="none" stroke="${BAC_COL.on}" stroke-width="2"/>`
          )
          .join('');
        k += bacPole(X('95'), !tr) + bacPole(X('97'), !!tr);
        k += `${bacTxt((X('5') + X('95')) / 2, 62, f1(p.Ir || 3.4, 1) + ' A', 'b o')}`;
      }
      line = tr
        ? 'DÉCLENCHÉ · touche : réarmer'
        : d.ty === 'rt3' && sim
          ? `${f1(Math.max(...[0, 1, 2].map(q => sim.cur('rtp:' + d.id + ':' + q))), 2)} A`
          : 'touche : bouton test';
      break;
    }
    case 'minu':
    case 'det': {
      const t = (S && S.timer[d.id]) || 0,
        on = t > 0;
      k = bacCtH(X('L'), X('S'), on, 44);
      if (d.ty === 'minu')
        v = bacMod(
          0,
          54,
          52,
          `${bacR(-21, -18, 42, 18, 3, '#17202b')}${bacTxt(0, -5, on ? Math.ceil(t) + ' s' : '- - -', 'lcd')}<circle cy="13" r="8" fill="url(#gMe)" stroke="#7c869a"/><path d="M0 13l4-5" stroke="#e8590c" stroke-width="2.2" stroke-linecap="round"/>`
        );
      else
        v = `${on ? '<path class="heatw" d="M-34 6a36 36 0 0 1 68 0M-27 2a28 28 0 0 1 54 0" fill="none" stroke="#e53935" stroke-width="1.8" stroke-dasharray="4 4" opacity=".7"/>' : ''}${bacR(-28, 13, 56, 10, 4, 'url(#gGr)', 'stroke="#aeb0ae"')}<path d="M-22 13a22 22 0 0 1 44 0z" fill="url(#gWl)" stroke="#aab2c2"/><path d="M-14 13a14 20 0 0 1 28 0M-6 13a6 21 0 0 1 12 0M-20 4h40M-16-3h32" fill="none" stroke="#c3c9d6"/><circle cy="4" r="4" fill="${on ? '#e53935' : '#aab2c2'}"/>`;
      line = on
        ? `contact fermé · ${Math.ceil(t)} s`
        : d.ty === 'det'
          ? 'touche : passer devant'
          : 'au repos';
      break;
    }
    case 'linky': {
      const on = !!st;
      k = bacCtH(X('C1'), X('C2'), on);
      v = `${bacR(-27, -27, 54, 54, 9, 'url(#gGr)', 'stroke="#a7ada0"')}<path d="M-27 8h54v10a9 9 0 0 1-9 9h-36a9 9 0 0 1-9-9z" fill="#c9d957"/>${bacR(-19, -20, 38, 18, 3, '#17202b')}${bacTxt(0, -7, on ? 'HC' : 'HP', 'lcd')}<circle cx="-10" cy="17" r="3.5" fill="#fff" opacity=".85"/><circle cx="10" cy="17" r="3.5" fill="#fff" opacity=".85"/>`;
      line = on ? 'heures creuses : contact fermé' : 'heures pleines : contact ouvert';
      break;
    }
    case 'inv':
    case 'com3': {
      const s = st || 0,
        T = d.ty === 'inv' ? ['▲', '▼'] : ['1', '2'];
      k = bacCtInv(X('L'), [X(T[0]), X(T[1])], s - 1);
      v =
        d.ty === 'inv'
          ? `${bacPlq(56, 54)}<g>${bacR(-18, -20, 36, 19, 4, `url(#${s === 1 ? 'gRk1' : 'gPl'})`, 'stroke="#c3c9d6"')}${bacR(-18, 1, 36, 19, 4, `url(#${s === 2 ? 'gRk0' : 'gPl'})`, 'stroke="#c3c9d6"')}<path d="M0-15l6 8h-12z" fill="${s === 1 ? '#17904d' : '#8b96ab'}"/><path d="M0 15l6-8h-12z" fill="${s === 2 ? '#17904d' : '#8b96ab'}"/></g>`
          : `${bacPlq(56, 54)}<circle r="17" fill="url(#gMe)" stroke="#9aa3b3"/><g transform="rotate(${[0, -45, 45][s]})">${bacR(-4, -16, 8, 24, 4, 'url(#gDk)')}${bacR(-1.2, -14, 2.4, 8, 1.2, '#fff')}</g>${bacTxt(-21, -10, '1')}${bacTxt(21, -10, '2')}`;
      line = (
        d.ty === 'inv'
          ? ['arrêt', '▲ montée', '▼ descente']
          : ['0 arrêt', '1 petite vitesse', '2 grande vitesse']
      )[s];
      break;
    }
    case 'ce': {
      const on = sim ? sim.lit(d.id) : false,
        burnt = S && S.burnt[d.id];
      v = `${bacR(-21, -33, 42, 64, 18, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="1.2"')}${bacR(-15, -26, 30, 50, 12, on ? 'url(#gEc)' : '#dfeaf6', 'opacity=".9"')}<path d="M-7 22V0c0-8 7-8 7 0v14c0 8 7 8 7 0V-4" fill="none" stroke="${burnt ? '#424242' : on ? '#ff3d00' : '#8b93a3'}" stroke-width="3.2" stroke-linecap="round"/>${on ? '<circle r="34" fill="url(#hglow)" opacity=".45"/><path class="heatw" d="M-8-12q3-4 0-8M4-14q3-4 0-8" fill="none" stroke="#fff" stroke-width="1.8"/>' : ''}<path d="M-9 31v5M9 31v5" stroke="#c8773a" stroke-width="3"/>`;
      line = burnt
        ? 'résistance grillée'
        : on
          ? `chauffe · ${f1(sim.cur('ce:' + d.id), 1)} A · ${Math.round(U('L', 'N') ** 2 / 17.6)} W`
          : 'ne chauffe pas';
      break;
    }
    case 'vmc':
    case 'mvol':
    case 'm3':
    case 'm3b': {
      const m = sim ? sim.motor(d.id) : 0;
      if (d.ty === 'mvol') {
        const mv = m === 1 ? 'slatu' : m === -1 ? 'slatd' : m === 2 ? 'hum' : '';
        v = `${bacR(-38, -32, 76, 64, 3, '#aeb8c8')}${bacR(-33, -20, 66, 48, 1.5, 'url(#gSk)')}<path d="M0-20v48M-33 4h66" stroke="#fff" stroke-width="2.5"/>${bacR(-36, -32, 72, 13, 3, 'url(#gMe)', 'stroke="#8b93a3" stroke-width=".8"')}<g class="${mv}">${[0, 1, 2, 3].map(q => bacR(-33, -19 + q * 8, 66, 7, 1.5, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width=".7"')).join('')}</g>`;
        line = ['arrêt', '▲ monte', '▼ descend', 'LES DEUX SENS : danger moteur'][[0, 1, -1, 2].indexOf(m)];
      } else if (d.ty === 'vmc') {
        v = `${bacR(-36, -31, 72, 62, 8, 'url(#gGr)', 'stroke="#aeb0ae"')}<circle r="26" fill="#39435c"/><circle r="26" fill="none" stroke="#c3c9d6" stroke-width="3"/>${bacFan(24, m ? 'spin' + (m >= 2 ? ' fast' : '') : '', '#c3ccda')}`;
        line = ['arrêt', 'petite vitesse', 'grande vitesse', 'LES 2 VITESSES : danger'][m];
      } else {
        const cls = m === 1 ? 'spin' : m === -1 ? 'spinr' : m === 3 ? 'hum' : '';
        v = `<g class="${m === 3 ? 'hum' : ''}">${bacR(-50, 19, 14, 9, 2, '#38465e')}${bacR(-8, 19, 14, 9, 2, '#38465e')}${bacR(-58, -23, 72, 44, 9, 'url(#gMo)', 'stroke="#2f3b52"')}${[-15, -9, -3, 3, 9, 15].map(y => `<path d="M-52 ${y}h58" stroke="#36506f" stroke-width="2.2"/><path d="M-52 ${y + 1.6}h58" stroke="#7fa0c4" stroke-width=".7"/>`).join('')}${bacR(-38, -33, 32, 13, 3, 'url(#gMo)', 'stroke="#2f3b52"')}${bacR(14, -5, 16, 10, 1.5, 'url(#gMe)', 'stroke="#7c869a" stroke-width=".8"')}</g><g transform="translate(46,0)"><circle r="21" fill="#fff6" stroke="#8b93a3" stroke-dasharray="3 3"/>${bacFan(20, cls)}</g>${m === 1 || m === -1 ? `<path d="${m === 1 ? 'M36-25a27 27 0 0 1 26 3M62-22l-1-7M62-22l-7 1' : 'M56-25a27 27 0 0 0-26 3M30-22l1-7M30-22l7 1'}" fill="none" stroke="#17904d" stroke-width="2.4" stroke-linecap="round"/>` : ''}`;
        const mi = sim ? sim.m3info(d.id) : { avg: 0, ratio: 0 };
        line =
          m === 3
            ? 'RONFLE : il manque une phase'
            : m
              ? `${m === 1 ? 'tourne ↻' : 'tourne ↺'} · ${Math.round(mi.avg)} V/enroulement${mi.ratio > 1.15 ? ' : SURTENSION' : ''}`
              : 'arrêt';
      }
      break;
    }
    case 've': {
      const c = sim ? sim.charging(d.id) : false;
      v = `${bacR(-52, -31, 38, 62, 10, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="1.2"')}${bacR(-43, -21, 20, 6, 3, c ? '#43a047' : st ? '#fdd835' : '#c3c9d6', c ? 'class="blink"' : '')}<circle cx="-33" cy="6" r="10" fill="url(#gDk)"/><circle cx="-33" cy="6" r="5" fill="#0d1326"/>`;
      if (st)
        v += `<path d="M-33 8C-26 34-6 30 4 14" fill="none" stroke="#2b3247" stroke-width="4" stroke-linecap="round"/><path d="M-4 16V5l6-3 8-13h26l12 12 4 3v12z" fill="${c ? '#2e9d57' : '#5b7fb5'}" stroke="#24324c"/><path d="M12 1l5-8h7v8zM28 1v-8h6l7 8z" fill="#cfe3f7"/><circle cx="9" cy="17" r="6" fill="#1b2233"/><circle cx="41" cy="17" r="6" fill="#1b2233"/><circle cx="9" cy="17" r="2.5" fill="#aab2c2"/><circle cx="41" cy="17" r="2.5" fill="#aab2c2"/>`;
      else v += `<g transform="translate(26,2) scale(1.35)">${bacAppIcon('rien')}</g>`;
      line = c
        ? `en charge · ${f1(sim.cur('ve:' + d.id), 1)} A`
        : st
          ? 'voiture branchée · attente'
          : 'touche : brancher la voiture';
      break;
    }
    case 'ond': {
      const on = sim ? sim.lit(d.id) : false,
        sun = !!st;
      v = `${sun ? '<circle cx="38" cy="-20" r="20" fill="url(#bglow)"/><circle cx="38" cy="-20" r="9" fill="#ffcf1a" stroke="#e09a00"/>' : '<path d="M44-28a10 10 0 1 0 0 16 8 8 0 0 1 0-16z" fill="#8b96ab"/>'}<path d="M-56 24l12-48h52l-12 48z" fill="url(#gPv)" stroke="#c3ccda" stroke-width="2"/><path d="M-40-24l-12 48M-27-24l-12 48M-14-24l-12 48M-1-24l-12 48M-47-12h52M-50 0h52M-53 12h52" stroke="#7da2d8" stroke-width="1"/>${bacR(20, 0, 36, 28, 4, 'url(#gGr)', 'stroke="#aeb0ae"')}${bacR(25, 5, 18, 9, 1.5, '#17202b')}<circle cx="49" cy="10" r="3" fill="${on ? '#43a047' : sun ? '#e53935' : '#aab2c2'}"/><path d="M26 21c2-4 4-4 6 0s4 4 6 0 4-4 6 0" fill="none" stroke="#56607a" stroke-width="1.5"/>`;
      line = !sun
        ? 'nuit · touche : soleil'
        : on
          ? `produit ${f1(sim.ondP(d.id) / 1000, 1)} kW`
          : 'soleil, mais ARRÊT : pas de réseau';
      break;
    }
    case 'wago':
    case 'wago2':
    case 'wago3':
    case 'wago5': {
      // borne à leviers : corps transparent, barrette de cuivre, un levier orange par entrée
      const xs = Object.values(g.term).map(t => t.x),
        x0 = Math.min(...xs) - 17,
        x1 = Math.max(...xs) + 25;
      k = `${bacR(x0, 6, x1 - x0, 62, 8, '#e9eff7', 'fill-opacity=".85" stroke="#9fb0c6" stroke-width="1.3"')}${bacR(x0 + 6, 30, x1 - x0 - 12, 5, 2, 'url(#gCu)')}${xs.map(x => `${bacR(x - 11, 38, 22, 25, 4, '#c96a10')}${bacR(x - 11, 37, 22, 23, 4, 'url(#gWa)')}<path d="M${x - 6} 42h12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('')}`;
      line = 'entrées reliées entre elles';
      break;
    }
    case 'bar6': {
      const xs = Object.values(g.term).map(t => t.x),
        pe = p.kind === 'pe',
        x0 = xs[0] - 18,
        L = xs[xs.length - 1] - xs[0] + 44;
      k = `${bacR(x0 - 6, 38, L + 12, 20, 4, pe ? 'url(#vj)' : 'url(#gDk)', 'stroke="#0003"')}${bacR(x0, 5, L, 28, 4, 'url(#gBb)', 'stroke="#8f6a22"')}`;
      line = pe ? 'toutes les terres ici' : 'bornes reliées entre elles';
      break;
    }
    case 'id2': {
      const on = !!st,
        trip = S && S.trip[d.id];
      k = bacPole(X('1'), on) + bacPole(X('3'), on);
      v = bacMod(
        0,
        25,
        60,
        `${bacTxt(0, -21, Math.round((p.IdS || 0.03) * 1000) + 'mA', 's')}${bacLever(on, !!trip, 12)}${bacR(-6, 18, 12, 9, 2, '#ffd23a', 'stroke="#a98500" stroke-width=".8"')}${bacTxt(0, 25.5, 'T', 's')}`
      );
      const res = sim
        ? cabs(cadd(sim.R.cur['idp:' + d.id + ':L'] || C0, sim.R.cur['idp:' + d.id + ':N'] || C0))
        : 0;
      line = trip
        ? 'DÉCLENCHÉ · touche : réarmer'
        : on
          ? `fermé · fuite ${res < 0.001 ? '0' : Math.round(res * 1000)} mA`
          : 'ouvert';
      break;
    }
    case 'rec': {
      const on = sim ? sim.lit(d.id) : false,
        q = p.kind,
        hot = on ? '#ff4d1a' : '#5b6780',
        I = sim ? sim.cur('rec:' + d.id) : 0;
      if (q === 'plaque')
        v = `${bacR(-44, -29, 88, 58, 5, 'url(#gVi)', 'stroke="#8b93a3" stroke-width="1.5"')}${[
          [-22, -11, 14],
          [20, -13, 10],
          [-22, 14, 10],
          [20, 10, 14]
        ]
          .map(
            ([x, y, r]) =>
              `${on ? `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="url(#hglow)"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${hot}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="none" stroke="${hot}" stroke-width="1.4"/>`
          )
          .join('')}`;
      else if (q === 'four')
        v = `${bacR(-36, -32, 72, 64, 5, 'url(#gMe)', 'stroke="#7c869a"')}${bacR(-28, -14, 56, 40, 4, on ? 'url(#gFo)' : '#263045', 'stroke="#56607a"')}<path d="M-24 6h48M-24 14h48" stroke="${on ? '#ffd9a0' : '#56607a'}" stroke-width="1.5"/><path d="M-26-18h52" stroke="#56607a" stroke-width="4" stroke-linecap="round"/><circle cx="-20" cy="-26" r="3" fill="#39435c"/><circle cx="20" cy="-26" r="3" fill="#39435c"/>${bacR(-9, -30, 18, 7, 1.5, '#17202b')}`;
      else if (q === 'cong')
        v = `${bacR(-24, -33, 48, 66, 6, 'url(#gWl)', 'stroke="#8b93a3"')}<path d="M-24-8h48" stroke="#aab2c2" stroke-width="2"/><path d="M16-26v12M16 0v18" stroke="#8b93a3" stroke-width="3.5" stroke-linecap="round"/><g transform="translate(-6,-20)" stroke="${on ? '#1e88e5' : '#aab2c2'}" stroke-width="2.2" stroke-linecap="round"><path d="M0-7V7M-6-3.5L6 3.5M-6 3.5L6-3.5"/></g>`;
      else {
        v = `${bacR(-32, -33, 64, 66, 6, 'url(#gWl)', 'stroke="#8b93a3"')}<path d="M-32-18h64" stroke="#c3c9d6" stroke-width="1.5"/><circle cx="22" cy="-26" r="4" fill="url(#gMe)" stroke="#8b93a3"/>${bacR(-27, -29, 20, 6, 1.5, on ? '#4fc3f7' : '#c3c9d6')}`;
        v +=
          q === 'lv'
            ? `${bacR(-26, -13, 52, 41, 3, '#dfe6f0')}<path d="M-22-2h44M-22 11h44M-22 23h44" stroke="${on ? '#29a3e0' : '#9aa3b3'}" stroke-width="2.5"/>${on ? '<path class="heatw" d="M-12 7l-2-5M0 7V1M12 7l2-5" stroke="#4fc3f7" stroke-width="2"/>' : ''}`
            : `<circle cy="8" r="20" fill="url(#gMe)" stroke="#7c869a"/><circle cy="8" r="15" fill="${on ? (q === 'sl' ? '#ffcf9a' : '#8fc7f0') : '#7e8ba3'}" stroke="#56607a"/><g transform="translate(0,8)"><g class="${on ? 'spin' : ''}">${[0, 120, 240].map(a => `<path d="M0-13L3-6H-3z" fill="#fff" opacity=".85" transform="rotate(${a})"/>`).join('')}</g></g>`;
      }
      line =
        S && S.burnt[d.id]
          ? 'hors service'
          : !st
            ? 'arrêté · touche : marche'
            : on
              ? `en marche · ${fr(I, 1)} A · ${Math.round(sim.V(d.id + '.L', d.id + '.N') * I)} W`
              : 'pas de tension';
      break;
    }
    case 'rad': {
      const on = sim ? sim.lit(d.id) : false,
        o = (S && S.fp[d.id]) || 'confort',
        ssv = p.kind === 'ssv',
        c = on ? '#ff6a33' : '#9fabbd';
      if (on) v += '<ellipse rx="62" ry="42" fill="url(#hglow)" opacity=".5"/>';
      v += ssv
        ? `${bacR(-23, -32, 5, 64, 2.5, c)}${bacR(18, -32, 5, 64, 2.5, c)}${[-26, -18, -6, 2, 10, 22].map(y => `<path d="M-21 ${y}h42" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join('')}`
        : `${bacR(-46, -25, 92, 50, 6, on ? 'url(#gRa)' : 'url(#gWl)', 'stroke="#8b93a3"')}${[-36, -26, -16, -6, 4, 14, 24].map(x => bacR(x, -18, 5, 36, 2.5, on ? '#ff8a5c' : '#d3d9e4')).join('')}${bacR(33, -18, 8, 14, 2, '#fff', 'stroke="#8b93a3" stroke-width=".8"')}<path d="M-32 25v6M32 25v6" stroke="#8b93a3" stroke-width="4"/>`;
      if (on)
        v += `<path class="heatw" d="M-24-27q4-5 0-9M0-27q4-5 0-9M24-27q4-5 0-9" fill="none" stroke="#ff6a33" stroke-width="2.2" stroke-linecap="round"/>`;
      line = !st
        ? 'thermostat satisfait'
        : `${FP_N[o]}${on ? ' · ' + fr(sim.cur('rad:' + d.id), 1) + ' A' : sim && sim.V(d.id + '.L', d.id + '.N') > 150 ? ' · ne chauffe pas' : ''}`;
      break;
    }
    case 'prog': {
      const o = FP_ORD[st || 0];
      v = bacMod(
        0,
        74,
        60,
        `${bacR(-31, -23, 62, 22, 3, '#17202b')}${bacTxt(0, -8, FP_N[o].toUpperCase(), 'lcd')}${[-20, 0, 20].map((x, i) => `<circle cx="${x}" cy="14" r="6" fill="url(#gMe)" stroke="#8b93a3"/>${i === 1 ? `<circle cx="${x}" cy="14" r="2.5" fill="#e8590c"/>` : ''}`).join('')}`
      );
      line = `ordre ${FP_N[o]} · touche : changer`;
      break;
    }
    case 'pile': {
      const E = p.E || 4.5,
        dead = S && S.burnt[d.id];
      if (E >= 12)
        v = `${bacR(-41, -20, 82, 46, 5, 'url(#gDk)')}${bacR(-41, -20, 82, 9, 4, '#4a5670')}${bacR(-31, -29, 14, 10, 2, '#e53935')}${bacR(17, -29, 14, 10, 2, '#1b2233')}${bacTxt(-24, 2, '+', 'w', 'font-size:13px')}${bacTxt(24, 2, '−', 'w', 'font-size:13px')}${bacTxt(0, 14, '12 V', 'w', 'font-size:16px')}`;
      else if (E >= 9)
        v = `${bacR(-20, -24, 40, 56, 5, 'url(#gBl)', 'stroke="#0d47a1"')}${bacR(-20, 10, 40, 8, 0, '#ffcf1a')}<circle cx="-9" cy="-28" r="5" fill="url(#gMe)" stroke="#7c869a"/>${bacR(4, -33, 11, 9, 3, 'url(#gMe)', 'stroke="#7c869a"')}${bacTxt(0, -2, '9 V', 'w', 'font-size:16px')}`;
      else if (E > 2)
        v = `${bacR(-30, -22, 60, 54, 4, 'url(#gOr)', 'stroke="#a3430f"')}${bacR(-30, 14, 60, 9, 0, '#fff', 'opacity=".85"')}<path d="M-18-22v-10l12 3M14-22v-8l14 2" fill="none" stroke="#c9a44c" stroke-width="4"/>${bacTxt(0, 4, fr(E, 1) + ' V', 'w', 'font-size:16px')}`;
      else
        v = `${bacR(-42, -13, 78, 28, 7, 'url(#gDk)')}${bacR(14, -13, 22, 28, 5, 'url(#gCu)')}${bacR(36, -6, 6, 14, 2, 'url(#gMe)')}${bacTxt(-14, 6, fr(E, 1) + ' V', 'w', 'font-size:14px')}`;
      if (dead)
        v += `<path d="M-24-22l48 48M24-22l-48 48" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>`;
      const Iext = sim && !dead ? Math.max(0, (E - sim.V(d.id + '.+', d.id + '.-')) / (p.r || 0.5)) : 0;
      line = dead
        ? 'DÉTRUITE'
        : `${fr(E, 1)} V continu${Iext > 0.005 ? ' · débite ' + fr(Iext, Iext < 10 ? 2 : 0) + ' A' : ''}`;
      break;
    }
    case 'lbt': {
      const burnt = S && S.burnt[d.id],
        b = sim ? Math.min(1.2, sim.bright(d.id)) : 0,
        lit = b > 0.02,
        o = Math.min(1, b);
      if (lit)
        v += `<circle cy="6" r="${28 + o * 30}" fill="url(#bglow)" opacity="${bacN2(0.35 + 0.6 * o)}"/>`;
      v +=
        (p.U || 12) >= 8
          ? `${bacR(-6, -31, 4, 9, 1, 'url(#gMe)')}${bacR(2, -31, 4, 9, 1, 'url(#gMe)')}<path d="M-10-23h20l12 32h-44z" fill="url(#gMe)" stroke="#8b93a3"/><ellipse cy="10" rx="24" ry="10" fill="${burnt ? '#5b5f68' : lit ? 'url(#gOn)' : 'url(#gGl)'}" stroke="#7c869a"/><path d="M-5 10l3-4 4 5 3-5" fill="none" stroke="${lit ? '#ff7a00' : '#7c869a'}" stroke-width="1.8"/>`
          : `${bacR(-7, -30, 14, 16, 2, 'url(#gMe)', 'stroke="#8b93a3"')}<path d="M-7-26h14M-7-22h14M-7-18h14" stroke="#8b93a3"/><circle cy="4" r="18" fill="${burnt ? '#5b5f68' : lit ? 'url(#gOn)' : 'url(#gGl)'}" ${lit ? `fill-opacity="${bacN2(0.4 + 0.6 * o)}"` : ''} stroke="#93a0b5" stroke-width="1.2"/><path d="M-4-13L-6 4l4 4 4-4 4 4-2-17" fill="none" stroke="${lit ? '#ff7a00' : '#7c869a'}" stroke-width="1.7"/><path d="M-11 0q-1 7 3 11" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`;
      line = burnt
        ? 'GRILLÉE'
        : lit
          ? `${fr(sim.V(d.id + '.1', d.id + '.2'), 1)} V · ${Math.round(Math.min(1, b) * 100)} %`
          : `éteinte · prévue pour ${fr(p.U || 12, 1)} V`;
      break;
    }
    case 'car': {
      const on = sim ? sim.lit(d.id) : false;
      v = `${bacR(-32, -28, 64, 56, 12, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="1.2"')}<g class="${on ? 'hum' : ''}"><path d="M-14 9c3-4 3-7 3-12a11 11 0 0 1 22 0c0 5 0 8 3 12z" fill="${on ? '#ffcf1a' : '#c9b273'}" stroke="#8f6a22"/><circle cy="13" r="3.5" fill="#8f6a22"/></g>${on ? '<path class="heatw" d="M-40-12q-8 12 0 24M40-12q8 12 0 24M-47-18q-11 18 0 36M47-18q11 18 0 36" fill="none" stroke="#e8890c" stroke-width="2.6" stroke-linecap="round"/>' : ''}`;
      line = S && S.burnt[d.id] ? 'hors service' : on ? 'DING DONG' : 'silencieux';
      break;
    }
    case 'trf': {
      const T = (S && S.trf[d.id]) || {},
        cut = S && S.burnt[d.id],
        on = sim && T.E2 && cabs(T.E2) > 1,
        c1 = on ? '#d9480f' : BAC_COL.cu;
      const xa = X('L'),
        xb = X('N'),
        coil = (y, n, dir, col) =>
          Array.from(
            { length: n },
            (_, i) =>
              `<path d="M${xa + 4 + (i * (xb - xa - 8)) / n} ${y}a${(xb - xa - 8) / n / 2} 7 0 0 ${dir} ${(xb - xa - 8) / n} 0" fill="none" stroke="${col}" stroke-width="2.8"/>`
          ).join('');
      k = `<path d="M${xa} 52V70H${xa + 4}M${xb} 52V70H${xb - 4}M${xa} 110V94H${xa + 4}M${xb} 110V94H${xb - 4}" fill="none" stroke="${c1}" stroke-width="2.4" stroke-linejoin="round"/>${bacR(xa - 12, 78, xb - xa + 24, 8, 2, 'url(#gMe)', 'stroke="#7c869a" stroke-width=".8"')}${coil(70, 5, 0, c1)}${coil(94, 3, 1, c1)}${bacTxt(xb + 20, 72, '230', 'o')}${bacTxt(xb + 20, 99, (p.U2 || 12) + ' V', 'b o')}`;
      line = cut
        ? 'PROTECTION THERMIQUE · touche'
        : sim && T.E2
          ? `${fr(cabs(T.E2), 1)} V à vide · ${fr(T.Io || 0, 2)} A / ${fr((p.S || 60) / (p.U2 || 12), 1)} A`
          : `${p.S || 60} VA · sans tension`;
      break;
    }
    case 'gtbo': {
      const s = st || [0, 0];
      v = bacMod(
        0,
        84,
        56,
        `${bacR(-36, -20, 72, 16, 3, '#17202b')}${bacTxt(0, -8, 'GTB', 'lcd')}${[0, 1].map(i => `<circle cx="${-16 + i * 32}" cy="10" r="6" fill="${s[i] ? '#43a047' : '#c3c9d6'}" stroke="#7c869a"/>${bacTxt(-16 + i * 32, 23, 'Q' + (i + 1))}`).join('')}`
      );
      line = 'module GTB';
      break;
    }
  }
  return { v, k, line };
}

// ---------- l'appareil complet : corps, bornier, contacts, illustration, étiquette ----------
const bacN2 = x => Math.round(x * 100) / 100;
const BAC_RAIL = [
  'src',
  'src3',
  'dj',
  'id2',
  'qf3',
  'km3',
  'km3m',
  'rt',
  'rt3',
  'tl',
  'cjn',
  'minu',
  'prog',
  'trf',
  'km',
  'kmi',
  'gtbo'
];
const bacSides = g => {
  const T = Object.values(g.term);
  return { t: T.some(x => x.s === 't'), b: T.some(x => x.s === 'b') };
};
// centre de l'illustration selon la place des bornes
const bacCy = (d, g) => {
  const s = bacSides(g);
  if (s.t && s.b) return 81;
  if (s.b) return 71;
  return [
    'sw',
    'sw2',
    'vv',
    'perm',
    'bp',
    'bpnc',
    'tl',
    'km',
    'kmi',
    'cjn',
    'linky',
    'inv',
    'com3',
    'minu',
    'det',
    'rt'
  ].includes(d.ty)
    ? 79
    : 72;
};
function bacCoque(d, g) {
  const s = bacSides(g),
    rail = BAC_RAIL.includes(d.ty),
    free = d.ty.startsWith('wago') || d.ty === 'bar6';
  if (free)
    return `<rect class="bbox" x="0" y="0" width="${g.w}" height="${g.h}" rx="12" fill="#fff" fill-opacity=".001"/>`;
  const rec = y =>
    `<rect x="6" y="${y}" width="${g.w - 12}" height="26" rx="6" fill="url(#gRc)" stroke="#a9b0be" stroke-width=".8"/>`;
  return `${rail ? `<rect x="-13" y="${g.h / 2 - 13}" width="${g.w + 26}" height="26" rx="2" fill="url(#gMe)" stroke="#8b93a3" stroke-width=".8"/><path d="M-13 ${g.h / 2 - 7}h${g.w + 26}M-13 ${g.h / 2 + 7}h${g.w + 26}" stroke="#8b93a3" stroke-width=".7"/>` : ''}<rect x="1" y="4" width="${g.w}" height="${g.h}" rx="${rail ? 8 : 14}" class="bsh"/><rect class="bbox" width="${g.w}" height="${g.h}" rx="${rail ? 8 : 14}" fill="url(#${rail ? 'gGr' : 'gCd'})"/>${s.t ? rec(4) : ''}${s.b ? rec(g.h - 30) : ''}`;
}
// groupe SVG complet d'un appareil (sans ses bornes)
function bacDevSvg(d, g, sim, sel) {
  const { v, k, line } = bacDevVis(d, g, sim),
    s = bacSides(g),
    free = d.ty.startsWith('wago') || d.ty === 'bar6',
    cut = (t, n) => (t.length > n ? t.slice(0, Math.max(4, Math.floor(n) - 1)).trimEnd() + '…' : t),
    both = s.t && s.b,
    yn = both ? 45 : s.b ? 19 : g.h - (free ? 18 : 24),
    ys = both ? g.h - 37 : s.b ? 33 : g.h - (free ? 5 : 10),
    gy = both ? 42 : s.b ? 15 : g.h - (free ? 14 : 19),
    // en-dessous des bornes, l'engrenage occupe les deux lignes ; ailleurs, seulement celle du nom
    ws = both ? g.w - 14 : g.w - 36,
    al = /^(DÉCL|DIFF|FUSIB|GRILL|LES |RONFLE|DÉTR|PROT|soleil, mais)/.test(line);
  return `<g class="bdev" data-d="${d.id}" transform="translate(${d.x},${d.y})">${bacCoque(d, g)}${sel ? `<rect class="bsel" x="-5" y="-5" width="${g.w + 10}" height="${g.h + 10}" rx="17"/>` : ''}${k}<g transform="translate(${g.w / 2},${bacCy(d, g)})">${v}</g><text x="9" y="${yn}" class="bt${free ? ' fr' : ''}">${esc(cut(d.lab, (g.w - 34) / 6.3))}</text><text x="9" y="${ys}" class="bs${al ? ' al' : ''}${free ? ' fr' : ''}">${esc(cut(line, ws / 5.75))}</text><g class="bgear" data-g="${d.id}" transform="translate(${g.w - 14},${gy})"><circle r="16" fill="transparent"/><circle r="6.5" fill="none" stroke="#6b7690" stroke-width="2.4" stroke-dasharray="3 2.1"/><circle r="4.6" fill="none" stroke="#6b7690" stroke-width="1.4"/><circle r="1.4" fill="#6b7690"/></g></g>`;
}
// borne à vis (dessinée au-dessus des fils)
const bacScrew = (x, y, k, cls = '') =>
  `<circle cx="${x}" cy="${y}" r="8.5" class="bterm${cls}"/><circle cx="${x}" cy="${y}" r="5.8" fill="url(#gMe)" stroke="#6d5320" stroke-width=".6"/><path d="M${x - 3.6} ${y - 2.2}L${x + 3.6} ${y + 2.2}" stroke="#4a4436" stroke-width="1.7" stroke-linecap="round"/><text x="${x + 11.5}" y="${y + 4}" class="btl${String(k).length > 1 ? ' l2' : ''}">${esc(k)}</text>`;

// définitions communes : dégradés des matières, motif vert-jaune, halos, plaque perforée
const BAC_DEFS = (() => {
  const lg = (id, ...c) =>
      `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map((x, i) => `<stop offset="${c.length > 1 ? i / (c.length - 1) : 0}" stop-color="${x}"/>`).join('')}</linearGradient>`,
    rg = (id, ...c) =>
      `<radialGradient id="${id}" cx=".4" cy=".35" r=".75">${c.map((x, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${x}"/>`).join('')}</radialGradient>`;
  return `<defs><pattern id="vj" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="12" fill="#2e9d57"/><rect x="6" width="6" height="12" fill="#ffd400"/></pattern><radialGradient id="bglow"><stop offset="0" stop-color="#fff59d" stop-opacity="1"/><stop offset=".35" stop-color="#ffd84a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient><radialGradient id="hglow"><stop offset="0" stop-color="#ff7043" stop-opacity=".9"/><stop offset="1" stop-color="#ff7043" stop-opacity="0"/></radialGradient><radialGradient id="bnuit"><stop offset="0" stop-color="#000"/><stop offset=".3" stop-color="#000" stop-opacity=".9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>${lg('gPl', '#ffffff', '#f3f5f9', '#dfe3ec')}${lg('gCd', '#fbfcfe', '#edf0f6')}${lg('gGr', '#f7f7f4', '#e9e9e4', '#d9d9d2')}${lg('gRc', '#b9c0cd', '#d3d8e2')}${lg('gMe', '#fbfcfd', '#c9d0da', '#9aa3b1')}${lg('gDk', '#4b5674', '#2b3247', '#1b2136')}${lg('gLv', '#5f6c8f', '#39435f')}${lg('gRk1', '#ccd3df', '#eef1f6', '#ffffff')}${lg('gRk0', '#ffffff', '#eef1f6', '#ccd3df')}${lg('gCu', '#f0b07c', '#c8773a', '#94501f')}${lg('gBb', '#f6dc92', '#d4a640', '#a47a24')}${lg('gWa', '#ffb052', '#f28c28')}${lg('gMo', '#7fa3cb', '#4d7099', '#37547a')}${lg('gSk', '#bfe3ff', '#eaf6ff')}${lg('gEc', '#ff8a5c', '#ffc3a1')}${lg('gPv', '#2c5aa8', '#14295a')}${lg('gVi', '#2b3140', '#10141f')}${lg('gFo', '#ffd27a', '#ff8a3c')}${lg('gBl', '#4da3f5', '#1565c0')}${lg('gOr', '#ff9a5c', '#e8590c')}${lg('gCe', '#fffaf0', '#f0dcbc')}${lg('gRa', '#ffe3d6', '#ffc0a3')}${rg('gWl', '#ffffff', '#f1f3f8', '#d9deea')}${rg('gGl', '#ffffff', '#eef4fb', '#c9d8ea')}${rg('gOn', '#fffef2', '#ffe98a', '#ffbe1a')}${rg('gRo', '#ff8a80', '#e53935', '#a31b18')}${rg('gVe', '#8be0a4', '#2e9d57', '#17653a')}<pattern id="bgrid" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="4" y="9.5" width="16" height="5" rx="2.5" class="bgdot"/></pattern></defs>`;
})();
// les dégradés vivent une seule fois dans la page : tous les dessins s'y réfèrent
function bacDefsOn() {
  if (document.getElementById('bacdefs')) return;
  document.body.insertAdjacentHTML(
    'beforeend',
    `<svg id="bacdefs" width="0" height="0" style="position:absolute" aria-hidden="true">${BAC_DEFS}</svg>`
  );
}

// aperçu d'un article de la palette
function bacThumb(it) {
  bacDefsOn();
  const d = { id: 'x', ty: it.ty, lab: '', p: it.p || {}, x: 0, y: 0 },
    g = bacGeo(d),
    { v, k } = bacDevVis(d, g, null);
  return `<svg viewBox="${-14} ${-4} ${g.w + 28} ${g.h + 12}" class="bthumb" aria-hidden="true">${bacCoque(d, g)}${k}<g transform="translate(${g.w / 2},${bacCy(d, g)})">${v}</g>${Object.entries(
    g.term
  )
    .map(([n, t]) => bacScrew(t.x, t.y, n))
    .join('')}</svg>`;
}

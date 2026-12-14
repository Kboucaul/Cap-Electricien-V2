/**
 * Bac à sable — dessin du matériel
 *
 * Chaque appareil est dessiné de façon réaliste (module rail DIN, plaque murale, ampoule,
 * prise et appareil branché, moteur, borne Wago…) et reflète l'état calculé par le moteur :
 * lampe qui éclaire selon sa tension, moteur qui tourne, résistance qui rougit, levier déclenché.
 * Sans simulation (aperçu de la palette), l'appareil est dessiné au repos.
 */

const BAC_COL = {
  plast: '#f4f2ec',
  edge: '#8b8f99',
  dark: '#2b2f3a',
  cu: '#c8773a',
  brass: '#d4a640',
  wago: '#f28c28'
};

// état « bas niveau » d'un appareil, lisible même sans simulation
function bacState(d, sim) {
  const st = sim ? sim.st[d.id] : d.ty === 'sw2' || d.ty === 'gtbo' ? [0, 0] : d.ty === 'cjn' ? 1 : 0;
  return { st, S: sim ? sim.S : null };
}

// module rail DIN : corps blanc, face avant
const bacDin = (x, y, w, h, inner = '') =>
  `<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" rx="3" fill="${BAC_COL.plast}" stroke="${BAC_COL.edge}" stroke-width="1.5"/><rect x="2" y="${h / 2 - 4}" width="${w - 4}" height="8" fill="#e3e0d6"/>${inner}</g>`;
// levier de disjoncteur (haut = fermé)
const bacLever = (x, y, on, trip) =>
  `<rect x="${x - 6}" y="${y - 13}" width="12" height="26" rx="3" fill="${BAC_COL.dark}"/><rect x="${x - 4.5}" y="${on ? y - 12 : y + 1}" width="9" height="11" rx="2" fill="${trip ? '#e53935' : on ? '#43a047' : '#9aa0a6'}"/>`;

// petit appareil branché sur une prise
function bacAppIcon(app, on, I) {
  const hot = on ? 1 : 0;
  switch (app) {
    case 'lampe':
      return `${on ? '<circle cx="0" cy="-4" r="14" fill="url(#bglow)" opacity=".8"/>' : ''}<path d="M-8-2h16l-4-10h-8z" fill="${on ? '#ffe066' : '#e8e8e8'}" stroke="#666"/><path d="M0-2v12M-6 10h12" stroke="#666" stroke-width="2"/>`;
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
      return `<circle r="10" fill="none" stroke="var(--ink2)" stroke-dasharray="3 3"/><path d="M-4 0h8M0-4v8" stroke="var(--ink2)" stroke-width="2"/>`;
  }
}

// dessin + ligne d'état d'un appareil
function bacDevVis(d, g, sim) {
  const { st, S } = bacState(d, sim),
    p = d.p || {},
    w = g.w,
    cx = w / 2,
    cy = 50,
    f1 = (x, n = 1) => fr(x, n);
  const U = (a, b) => (sim ? sim.V(d.id + '.' + a, d.id + '.' + b) : 0);
  let v = '',
    line = '';
  switch (d.ty) {
    case 'src':
    case 'src3': {
      const on = sim ? sim.srcOn(d.id) : false,
        trip = S && S.trip[d.id],
        idg = p.idg || 'ID1',
        idt = S && S.idTrip[idg],
        noId = idg === 'none',
        mw = d.ty === 'src3' ? 52 : 30;
      const bx = cx - (noId ? mw / 2 : mw / 2 + 18);
      if (!noId)
        v += bacDin(
          bx - 4 + mw + 8,
          cy - 27,
          32,
          54,
          `${bacLever(16, 22, !idt, idt)}<rect x="10" y="42" width="12" height="7" rx="2" fill="#fdd835" stroke="#999"/><text x="16" y="48" text-anchor="middle" class="bmini">T</text><text x="16" y="6" text-anchor="middle" class="bmini">${Math.round((p.idS || 0.03) * 1000)}mA</text>`
        );
      v += bacDin(
        bx - 4,
        cy - 27,
        mw,
        54,
        `${bacLever(mw / 2, 22, on || (!trip && !idt && sim && S.man[d.id]), !!trip)}<text x="${mw / 2}" y="49" text-anchor="middle" class="bmini">C${p.In || 16}</text>`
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
      v = bacDin(
        cx - 15,
        cy - 27,
        30,
        54,
        `${bacLever(15, 22, on, !!trip)}<text x="15" y="49" text-anchor="middle" class="bmini">C${p.In || 16}</text>`
      );
      line = trip
        ? 'DÉCLENCHÉ · touche'
        : on
          ? `fermé · ${sim ? f1(sim.cur('djp:' + d.id + ':L'), 1) : 0} A`
          : 'ouvert';
      break;
    }
    case 'qf3': {
      const fu = (S && S.fuse[d.id]) || {};
      v = bacDin(
        cx - 33,
        cy - 27,
        66,
        54,
        [0, 1, 2]
          .map(
            k =>
              `<rect x="${7 + k * 19}" y="9" width="14" height="34" rx="6" fill="${fu[k] ? '#5d4037' : '#ffe0b2'}" stroke="#8d6e63"/>${fu[k] ? `<path d="M${10 + k * 19} 20l8 10M${18 + k * 19} 20l-8 10" stroke="#e53935" stroke-width="2"/>` : ''}`
          )
          .join('')
      );
      line = Object.values(fu).some(Boolean)
        ? 'FUSIBLE FONDU · touche : remplacer'
        : st
          ? `fermé · aM ${p.In || 6} A`
          : 'ouvert';
      break;
    }
    case 'sw':
    case 'vv':
    case 'perm':
    case 'km3m': {
      const on = !!st;
      v = `<rect x="${cx - 21}" y="${cy - 21}" width="42" height="42" rx="7" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><rect x="${cx - 14}" y="${cy - 14}" width="28" height="28" rx="4" fill="#fff" stroke="#c9ccd3"/><rect x="${cx - 14}" y="${on ? cy - 14 : cy + 2}" width="28" height="12" rx="3" fill="#dfe3ea"/>`;
      if (d.ty === 'vv')
        v += `<path d="M${cx + 8} ${cy - 6}v12M${cx + 5} ${cy - 3}l3-3 3 3M${cx + 5} ${cy + 3}l3 3 3-3" stroke="#90a4ae" fill="none" stroke-width="1.4"/>`;
      if (d.ty === 'perm')
        v += `<path d="M${cx - 6} ${cy}h12M${cx - 3} ${cy - 3}l-3 3 3 3M${cx + 3} ${cy - 3}l3 3-3 3" stroke="#90a4ae" fill="none" stroke-width="1.4"/>`;
      line =
        d.ty === 'sw'
          ? on
            ? 'fermé'
            : 'ouvert'
          : d.ty === 'vv'
            ? `C relié à ${on ? '2' : '1'}`
            : d.ty === 'perm'
              ? on
                ? 'croisé : 1-4 et 2-3'
                : 'droit : 1-3 et 2-4'
              : on
                ? 'fermé (3 pôles)'
                : 'ouvert';
      break;
    }
    case 'sw2': {
      const s = st || [0, 0];
      v = `<rect x="${cx - 30}" y="${cy - 21}" width="60" height="42" rx="7" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/>${[
        0, 1
      ]
        .map(k => {
          const x = cx - 25 + k * 26;
          return `<rect x="${x}" y="${cy - 15}" width="24" height="30" rx="4" fill="#fff" stroke="#c9ccd3"/><rect x="${x}" y="${s[k] ? cy - 15 : cy + 2}" width="24" height="13" rx="3" fill="#dfe3ea"/>`;
        })
        .join('')}`;
      line = `gauche ${s[0] ? 'fermé' : 'ouvert'} · droite ${s[1] ? 'fermé' : 'ouvert'}`;
      break;
    }
    case 'bp':
    case 'bpnc': {
      const pr = sim ? !!sim.press[d.id] : false,
        c = d.ty === 'bpnc' ? '#e53935' : '#2e9d3a';
      v = `<rect x="${cx - 21}" y="${cy - 21}" width="42" height="42" rx="7" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="13" fill="#e0e0e0"/><circle cx="${cx}" cy="${cy}" r="${pr ? 8.5 : 10.5}" fill="${c}" stroke="#0003" stroke-width="${pr ? 3 : 1}"/>`;
      line = pr ? 'APPUYÉ' : d.ty === 'bpnc' ? 'NF : maintiens pour ouvrir' : 'NO : maintiens appuyé';
      break;
    }
    case 'lamp': {
      // panne cachée du dépannage sur platine : une lampe grillée ne se voit pas, elle reste éteinte
      const burnt = S && S.burnt[d.id] && !(sim.flt && sim.flt.dev && sim.flt.dev[d.id] === 'burnt'),
        b = S && S.burnt[d.id] ? (burnt ? -1 : 0) : sim ? Math.min(1.3, sim.bright(d.id)) : 0,
        lit = b > 0.02,
        gx = cx,
        gy = cy - 4;
      if (lit)
        v += `<circle cx="${gx}" cy="${gy}" r="${20 + Math.min(1, b) * 30}" fill="url(#bglow)" opacity="${0.3 + Math.min(1, b) * 0.7}"/>`;
      v += `<path d="M${gx - 14} ${gy}a14 14 0 1 1 28 0c0 6-5 9-6 15h-16c-1-6-6-9-6-15z" fill="${burnt ? '#616161' : lit ? `rgba(255,214,0,${0.35 + 0.65 * Math.min(1, b)})` : '#eef3f8'}" stroke="#7a8595" stroke-width="1.5"/><path d="M${gx - 5} ${gy + 4}l2-7 3 5 3-5 2 7" fill="none" stroke="${burnt ? '#222' : lit ? '#ff6f00' : '#9e9e9e'}" stroke-width="1.5"/>${burnt ? `<path d="M${gx - 9} ${gy - 8}l6 5-3 3 6 4" fill="none" stroke="#fff" stroke-width="1.2"/>` : ''}<rect x="${gx - 8}" y="${gy + 15}" width="16" height="10" rx="2" fill="#a0a6ad"/><path d="M${gx - 8} ${gy + 18}h16M${gx - 8} ${gy + 21}h16" stroke="#7d848c"/>`;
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
      v = `${on ? `<circle cx="${cx}" cy="${cy}" r="24" fill="${c}" opacity=".35"/>` : ''}<circle cx="${cx}" cy="${cy}" r="15" fill="#cfd8dc" stroke="${BAC_COL.edge}"/><circle cx="${cx}" cy="${cy}" r="10" fill="${on ? c : '#eceff1'}" stroke="#0002"/>`;
      line = on ? 'allumé' : 'éteint';
      break;
    }
    case 'prise': {
      const app = (S && S.plug[d.id]) || p.app || 'rien',
        on = sim ? sim.lit(d.id) : false,
        A = APPS[app] || APPS.rien,
        I = sim && A.z ? sim.cur('app:' + d.id) : 0,
        sx = cx - 20;
      v = `<circle cx="${sx}" cy="${cy}" r="21" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><circle cx="${sx}" cy="${cy}" r="15" fill="#eceff1" stroke="#cfd8dc"/><circle cx="${sx - 6}" cy="${cy + 2}" r="2.6" fill="#37474f"/><circle cx="${sx + 6}" cy="${cy + 2}" r="2.6" fill="#37474f"/><rect x="${sx - 2}" y="${cy - 12}" width="4" height="6" rx="1" fill="#b0bec5"/>`;
      if (app !== 'rien')
        v += `<path d="M${sx + 10} ${cy + 6}q12 14 24 2" fill="none" stroke="#424242" stroke-width="2"/><g transform="translate(${cx + 26},${cy - 2})">${bacAppIcon(app, on && I > 0.01, I)}</g>`;
      else v += `<g transform="translate(${cx + 26},${cy})">${bacAppIcon('rien')}</g>`;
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
    case 'km3':
    case 'cjn': {
      const c = sim ? sim.coil(d.id) : false,
        closed = d.ty === 'tl' ? !!st : d.ty === 'cjn' ? st === 2 || (st === 1 && c) : c,
        mw = d.ty === 'km3' ? 60 : 36;
      v = bacDin(
        cx - mw / 2,
        cy - 27,
        mw,
        54,
        `<rect x="${mw / 2 - 11}" y="8" width="22" height="14" rx="2" fill="${c ? '#ffd54f' : '#cfd8dc'}" stroke="#90a4ae"/><text x="${mw / 2}" y="19" text-anchor="middle" class="bmini">${closed ? 'I' : 'O'}</text>${d.ty === 'cjn' ? `<text x="${mw / 2}" y="48" text-anchor="middle" class="bmini">${['0', 'AUTO', 'I'][st || 0]}</text>` : ''}`
      );
      line =
        d.ty === 'cjn'
          ? `${['0 arrêt', 'AUTO', 'I marche forcée'][st || 0]}${c ? ' · bobine alimentée' : ''}`
          : `${c ? 'bobine alimentée' : 'bobine au repos'}${d.ty === 'tl' ? ` · contact ${st ? 'fermé' : 'ouvert'}` : ''}`;
      break;
    }
    case 'rt':
    case 'rt3': {
      const tr = S && S.rtTrip[d.id];
      v = bacDin(
        cx - 22,
        cy - 27,
        44,
        54,
        `<rect x="8" y="8" width="12" height="12" rx="2" fill="${tr ? '#e53935' : '#66bb6a'}"/><circle cx="31" cy="14" r="6" fill="#1e88e5"/><text x="22" y="48" text-anchor="middle" class="bmini">${d.ty === 'rt3' ? f1(p.Ir || 3.4, 1) + ' A' : '95-98'}</text>`
      );
      line = tr
        ? 'DÉCLENCHÉ · touche : réarmer'
        : d.ty === 'rt3' && sim
          ? `${f1(Math.max(...[0, 1, 2].map(k => sim.cur('rtp:' + d.id + ':' + k))), 2)} A`
          : 'touche : bouton test';
      break;
    }
    case 'minu':
    case 'det': {
      const t = (S && S.timer[d.id]) || 0;
      if (d.ty === 'minu')
        v = bacDin(
          cx - 18,
          cy - 27,
          36,
          54,
          `<rect x="5" y="9" width="26" height="14" rx="2" fill="#263238"/><text x="18" y="20" text-anchor="middle" class="bmini" style="fill:#7cfc00">${t > 0 ? Math.ceil(t) + 's' : '--'}</text><circle cx="18" cy="40" r="5" fill="#90a4ae"/>`
        );
      else
        v = `<path d="M${cx - 20} ${cy + 8}a20 20 0 0 1 40 0z" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="7" fill="${t > 0 ? '#ef5350' : '#b0bec5'}" opacity=".85"/>${t > 0 ? `<path d="M${cx - 26} ${cy - 10}a30 30 0 0 1 52 0" fill="none" stroke="#ef5350" stroke-width="1.5" stroke-dasharray="3 4"/>` : ''}<rect x="${cx - 24}" y="${cy + 8}" width="48" height="5" rx="2" fill="#cfd8dc"/>`;
      line =
        t > 0 ? `contact fermé · ${Math.ceil(t)} s` : d.ty === 'det' ? 'touche : passer devant' : 'au repos';
      break;
    }
    case 'linky': {
      const on = !!st;
      v = `<rect x="${cx - 24}" y="${cy - 24}" width="48" height="48" rx="8" fill="#c5e1a5" stroke="#689f38" stroke-width="1.5"/><rect x="${cx - 16}" y="${cy - 16}" width="32" height="14" rx="2" fill="#263238"/><text x="${cx}" y="${cy - 5}" text-anchor="middle" class="bmini" style="fill:#7cfc00">${on ? 'HC' : 'HP'}</text>`;
      line = on ? 'heures creuses : contact fermé' : 'heures pleines : contact ouvert';
      break;
    }
    case 'inv':
    case 'com3': {
      const s = st || 0,
        ang = [0, -45, 45][s];
      v = `<rect x="${cx - 21}" y="${cy - 21}" width="42" height="42" rx="7" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="13" fill="#eceff1" stroke="#b0bec5"/><g transform="rotate(${ang} ${cx} ${cy})"><rect x="${cx - 3}" y="${cy - 13}" width="6" height="16" rx="3" fill="${BAC_COL.dark}"/></g>`;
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
      v = `<rect x="${cx - 16}" y="${cy - 28}" width="32" height="56" rx="14" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><path d="M${cx - 6} ${cy - 14}v26l4-4 4 4 4-4" fill="none" stroke="${burnt ? '#424242' : on ? '#ff5722' : '#b0bec5'}" stroke-width="2.5"/>${on ? `<circle cx="${cx}" cy="${cy}" r="22" fill="url(#hglow)" opacity=".6"/>` : ''}`;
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
        v = `<rect x="${cx - 24}" y="${cy - 26}" width="48" height="52" rx="3" fill="#eceff1" stroke="${BAC_COL.edge}"/><g class="${mv}">${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${cx - 21}" y="${cy - 22 + k * 8}" width="42" height="6" rx="1" fill="#b0bec5"/>`).join('')}</g>`;
        line = ['arrêt', '▲ monte', '▼ descend', 'LES DEUX SENS : danger moteur'][[0, 1, -1, 2].indexOf(m)];
      } else {
        const spin =
          d.ty === 'vmc'
            ? m
              ? 'spin' + (m >= 2 ? ' fast' : '')
              : ''
            : m === 1
              ? 'spin'
              : m === -1
                ? 'spinr'
                : m === 3
                  ? 'hum'
                  : '';
        const blades = `<g class="${spin}"><circle cx="${cx}" cy="${cy}" r="3" fill="#455a64"/>${[0, 120, 240].map(a => `<path d="M${cx} ${cy}q8-6 14 1q-6 4-14-1" fill="#78909c" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</g>`;
        if (d.ty === 'vmc')
          v = `<rect x="${cx - 24}" y="${cy - 24}" width="48" height="48" rx="6" fill="#fafafa" stroke="${BAC_COL.edge}"/><circle cx="${cx}" cy="${cy}" r="19" fill="#eceff1" stroke="#cfd8dc"/>${blades}`;
        else
          v = `<rect x="${cx - 30}" y="${cy - 19}" width="44" height="38" rx="8" fill="#5c7a96" stroke="#37474f"/>${[-12, -6, 0, 6, 12].map(y => `<path d="M${cx - 27} ${cy + y}h38" stroke="#46627c" stroke-width="2"/>`).join('')}<rect x="${cx + 14}" y="${cy - 3}" width="12" height="6" fill="#90a4ae"/><g transform="translate(14,0)"><circle cx="${cx + 14}" cy="${cy}" r="15" fill="none" stroke="#cfd8dc" stroke-dasharray="2 3"/></g><g transform="translate(28,0) scale(.8)" style="transform-origin:${cx}px ${cy}px">${blades}</g>`;
        if (d.ty === 'vmc')
          line = ['arrêt', 'petite vitesse', 'grande vitesse', 'LES 2 VITESSES : danger'][m];
        else {
          const mi = sim ? sim.m3info(d.id) : { avg: 0, ratio: 0 };
          line =
            m === 3
              ? 'RONFLE : il manque une phase'
              : m
                ? `${m === 1 ? 'tourne ↻' : 'tourne ↺'} · ${Math.round(mi.avg)} V/enroulement${mi.ratio > 1.15 ? ' : SURTENSION' : ''}`
                : 'arrêt';
        }
      }
      break;
    }
    case 've': {
      const c = sim ? sim.charging(d.id) : false;
      v = `<rect x="${cx - 18}" y="${cy - 26}" width="36" height="52" rx="8" fill="#fafafa" stroke="${BAC_COL.edge}" stroke-width="1.5"/><rect x="${cx - 10}" y="${cy - 16}" width="20" height="6" rx="3" fill="${c ? '#43a047' : st ? '#fdd835' : '#cfd8dc'}"${c ? ' class="blink"' : ''}/><circle cx="${cx}" cy="${cy + 8}" r="8" fill="#eceff1" stroke="#90a4ae"/>`;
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
      v = `${sun ? `<circle cx="${cx + 22}" cy="${cy - 20}" r="7" fill="#fdd835"/>` : ''}<path d="M${cx - 30} ${cy + 6}l8-24h34l-8 24z" fill="#1e3a6e" stroke="#90a4ae"/><path d="M${cx - 18} ${cy - 18}l-8 24M${cx - 6} ${cy - 18}l-8 24M${cx + 6} ${cy - 18}l-8 24M${cx - 27} ${cy - 3}h34M${cx - 24} ${cy - 11}h34" stroke="#5c7cb3" stroke-width="1"/><rect x="${cx + 8}" y="${cy + 2}" width="24" height="20" rx="3" fill="#fafafa" stroke="${BAC_COL.edge}"/><circle cx="${cx + 20}" cy="${cy + 12}" r="3" fill="${on ? '#43a047' : sun ? '#e53935' : '#b0bec5'}"/>`;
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
      const xs = Object.values(g.term).map(t => t.x),
        x0 = Math.min(...xs) - 16,
        x1 = Math.max(...xs) + 16;
      v = `<rect x="${x0}" y="24" width="${x1 - x0}" height="40" rx="6" fill="#e0e4ea" fill-opacity=".85" stroke="#9aa3ad"/><path d="M${x0 + 6} 56h${x1 - x0 - 12}" stroke="${BAC_COL.cu}" stroke-width="3"/>${xs.map(x => `<rect x="${x - 7}" y="27" width="14" height="20" rx="3" fill="${BAC_COL.wago}" stroke="#c46a10"/>`).join('')}`;
      line = 'entrées reliées entre elles';
      break;
    }
    case 'bar6': {
      const xs = Object.values(g.term).map(t => t.x),
        pe = p.kind === 'pe';
      v = `<rect x="${xs[0] - 16}" y="30" width="${xs[xs.length - 1] - xs[0] + 32}" height="16" rx="3" fill="${pe ? 'url(#vj)' : '#455a64'}" opacity=".9"/><rect x="${xs[0] - 12}" y="24" width="${xs[xs.length - 1] - xs[0] + 24}" height="10" rx="2" fill="${BAC_COL.brass}" stroke="#a07c2c"/>${xs.map(x => `<circle cx="${x}" cy="29" r="4" fill="#bfa14a" stroke="#7d6420"/><path d="M${x - 3} 29h6" stroke="#7d6420"/>`).join('')}`;
      line = pe ? 'toutes les terres ici' : 'bornes reliées entre elles';
      break;
    }
    case 'id2': {
      const on = !!st,
        trip = S && S.trip[d.id];
      v = bacDin(
        cx - 18,
        cy - 27,
        36,
        54,
        `${bacLever(18, 22, on, !!trip)}<rect x="12" y="41" width="12" height="7" rx="2" fill="#fdd835" stroke="#999"/><text x="18" y="47" text-anchor="middle" class="bmini">T</text><text x="18" y="7" text-anchor="middle" class="bmini">${Math.round((p.IdS || 0.03) * 1000)}mA ${p.type || 'AC'}</text>`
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
        k = p.kind,
        hot = on ? '#ff5722' : '#546e7a',
        I = sim ? sim.cur('rec:' + d.id) : 0;
      if (k === 'plaque')
        v = `<rect x="${cx - 26}" y="${cy - 24}" width="52" height="48" rx="5" fill="#212121" stroke="#9e9e9e"/>${[
          [-12, -10, 8],
          [12, -10, 6],
          [-12, 11, 6],
          [12, 11, 8]
        ]
          .map(
            ([x, y, r]) =>
              `<circle cx="${cx + x}" cy="${cy + y}" r="${r}" fill="none" stroke="${hot}" stroke-width="2"/>`
          )
          .join('')}`;
      else if (k === 'four')
        v = `<rect x="${cx - 24}" y="${cy - 24}" width="48" height="48" rx="5" fill="#eceff1" stroke="#78909c"/><rect x="${cx - 18}" y="${cy - 12}" width="36" height="28" rx="3" fill="${on ? '#ffab40' : '#37474f'}"/><path d="M${cx - 14} ${cy - 18}h28" stroke="#78909c" stroke-width="3"/>`;
      else if (k === 'cong')
        v = `<rect x="${cx - 18}" y="${cy - 28}" width="36" height="56" rx="5" fill="#fafafa" stroke="#78909c"/><path d="M${cx - 18} ${cy - 6}h36M${cx + 12} ${cy - 22}v10M${cx + 12} ${cy}v14" stroke="#90a4ae" stroke-width="2"/><path d="M${cx - 6} ${cy - 18}l6 6m0-6l-6 6" stroke="${on ? '#29b6f6' : '#b0bec5'}" stroke-width="2"/>`;
      else
        v = `<rect x="${cx - 24}" y="${cy - 26}" width="48" height="52" rx="5" fill="#fafafa" stroke="#78909c"/><path d="M${cx - 24} ${cy - 15}h48" stroke="#b0bec5"/>${k === 'lv' ? `<path d="M${cx - 16} ${cy - 6}h32M${cx - 16} ${cy + 4}h32M${cx - 16} ${cy + 14}h32" stroke="${on ? '#4fc3f7' : '#b0bec5'}" stroke-width="2"/>` : `<circle cx="${cx}" cy="${cy + 6}" r="13" fill="${on ? '#90caf9' : '#cfd8dc'}" stroke="#607d8b" stroke-width="2"${on ? ' class="spin"' : ''}/><path d="M${cx - 6} ${cy + 6}h12" stroke="#607d8b" stroke-width="2"${on ? ' class="spin"' : ''}/>`}`;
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
        ssv = p.kind === 'ssv';
      v = ssv
        ? `<rect x="${cx - 18}" y="${cy - 26}" width="36" height="52" rx="4" fill="none" stroke="${on ? '#ff7043' : '#90a4ae'}" stroke-width="3"/>${[-16, -6, 4, 14].map(y => `<path d="M${cx - 18} ${cy + y}h36" stroke="${on ? '#ff7043' : '#90a4ae'}" stroke-width="3"/>`).join('')}`
        : `<rect x="${cx - 30}" y="${cy - 20}" width="60" height="40" rx="5" fill="${on ? '#ffccbc' : '#eceff1'}" stroke="#78909c"/>${[-20, -10, 0, 10, 20].map(x => `<path d="M${cx + x} ${cy - 15}v30" stroke="${on ? '#ff7043' : '#b0bec5'}" stroke-width="3"/>`).join('')}`;
      if (on)
        v += `<path class="heatw" d="M${cx - 12} ${cy - 26}q3-4 0-8M${cx} ${cy - 26}q3-4 0-8M${cx + 12} ${cy - 26}q3-4 0-8" fill="none" stroke="#ff7043" stroke-width="1.6"/>`;
      line = !st
        ? 'thermostat satisfait'
        : `${FP_N[o]}${on ? ' · ' + fr(sim.cur('rad:' + d.id), 1) + ' A' : sim && sim.V(d.id + '.L', d.id + '.N') > 150 ? ' · ne chauffe pas' : ''}`;
      break;
    }
    case 'prog': {
      const o = FP_ORD[st || 0];
      v = bacDin(
        cx - 22,
        cy - 27,
        44,
        54,
        `<rect x="5" y="9" width="34" height="16" rx="2" fill="#263238"/><text x="22" y="21" text-anchor="middle" class="bmini" style="fill:#7cfc00">${FP_N[o].toUpperCase()}</text><circle cx="22" cy="40" r="6" fill="#90a4ae"/>`
      );
      line = `ordre ${FP_N[o]} · touche : changer`;
      break;
    }
    case 'pile': {
      const E = p.E || 4.5,
        dead = S && S.burnt[d.id];
      if (E >= 12)
        v = `<rect x="${cx - 26}" y="${cy - 18}" width="52" height="38" rx="4" fill="#37474f"/><rect x="${cx - 20}" y="${cy - 24}" width="10" height="6" fill="#e53935"/><rect x="${cx + 10}" y="${cy - 24}" width="10" height="6" fill="#263238"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" class="bmini" style="fill:#fff;font-size:11px">12 V</text>`;
      else if (E >= 9)
        v = `<rect x="${cx - 14}" y="${cy - 22}" width="28" height="44" rx="4" fill="#1e88e5"/><rect x="${cx - 10}" y="${cy - 27}" width="8" height="5" fill="#bdbdbd"/><rect x="${cx + 2}" y="${cy - 27}" width="8" height="5" fill="#bdbdbd"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" class="bmini" style="fill:#fff;font-size:11px">9 V</text>`;
      else
        v = `<rect x="${cx - 30}" y="${cy - 11}" width="56" height="22" rx="5" fill="${E > 2 ? '#ff7043' : '#455a64'}"/><rect x="${cx + 26}" y="${cy - 5}" width="5" height="10" rx="1" fill="#bdbdbd"/><text x="${cx - 2}" y="${cy + 4}" text-anchor="middle" class="bmini" style="fill:#fff;font-size:11px">${fr(E, 1)} V</text>`;
      if (dead)
        v += `<path d="M${cx - 18} ${cy - 18}l36 36M${cx + 18} ${cy - 18}l-36 36" stroke="#e53935" stroke-width="4"/>`;
      const Iext = sim && !dead ? Math.max(0, (E - sim.V(d.id + '.+', d.id + '.-')) / (p.r || 0.5)) : 0;
      line = dead
        ? 'DÉTRUITE'
        : `${fr(E, 1)} V continu${Iext > 0.005 ? ' · débite ' + fr(Iext, Iext < 10 ? 2 : 0) + ' A' : ''}`;
      break;
    }
    case 'lbt': {
      const burnt = S && S.burnt[d.id],
        b = sim ? Math.min(1.2, sim.bright(d.id)) : 0,
        lit = b > 0.02;
      v = `${lit ? `<circle cx="${cx}" cy="${cy - 4}" r="${14 + b * 20}" fill="url(#bglow)" opacity="${0.3 + 0.6 * Math.min(1, b)}"/>` : ''}<circle cx="${cx}" cy="${cy - 4}" r="11" fill="${burnt ? '#616161' : lit ? `rgba(255,214,0,${0.35 + 0.65 * Math.min(1, b)})` : '#eef3f8'}" stroke="#7a8595" stroke-width="1.5"/><path d="M${cx - 4} ${cy - 2}l2-5 2 4 2-4 2 5" fill="none" stroke="${lit ? '#ff6f00' : '#9e9e9e'}" stroke-width="1.3"/><rect x="${cx - 6}" y="${cy + 6}" width="12" height="9" rx="2" fill="#a0a6ad"/>`;
      line = burnt
        ? 'GRILLÉE'
        : lit
          ? `${fr(sim.V(d.id + '.1', d.id + '.2'), 1)} V · ${Math.round(Math.min(1, b) * 100)} %`
          : `éteinte · prévue pour ${fr(p.U || 12, 1)} V`;
      break;
    }
    case 'car': {
      const on = sim ? sim.lit(d.id) : false;
      v = `<rect x="${cx - 22}" y="${cy - 20}" width="44" height="40" rx="10" fill="#fafafa" stroke="#90a4ae" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="8" fill="${on ? '#ffd54f' : '#cfd8dc'}"/>${on ? `<path class="heatw" d="M${cx - 28} ${cy - 8}q-5 8 0 16M${cx + 28} ${cy - 8}q5 8 0 16" fill="none" stroke="#ff9800" stroke-width="2"/>` : ''}`;
      line = S && S.burnt[d.id] ? 'hors service' : on ? 'DING DONG' : 'silencieux';
      break;
    }
    case 'trf': {
      const T = (S && S.trf[d.id]) || {},
        cut = S && S.burnt[d.id];
      v = bacDin(
        cx - 26,
        cy - 27,
        52,
        54,
        `<path d="M14 12v30M38 12v30" stroke="#90a4ae"/>${[0, 1, 2, 3].map(k => `<path d="M14 ${14 + k * 7}a4 3.5 0 0 1 0 7M38 ${14 + k * 7}a4 3.5 0 0 0 0 7" fill="none" stroke="${BAC_COL.cu}" stroke-width="2"/>`).join('')}<text x="26" y="50" text-anchor="middle" class="bmini">230/${p.U2 || 12} V</text>`
      );
      line = cut
        ? 'PROTECTION THERMIQUE · touche'
        : sim && T.E2
          ? `${fr(cabs(T.E2), 1)} V à vide · ${fr(T.Io || 0, 2)} A / ${fr((p.S || 60) / (p.U2 || 12), 1)} A`
          : `${p.S || 60} VA · sans tension`;
      break;
    }
    case 'gtbo':
      line = 'module GTB';
      break;
  }
  return { v, line };
}

// groupe SVG complet d'un appareil (sans ses bornes)
function bacDevSvg(d, g, sim, sel) {
  const { v, line } = bacDevVis(d, g, sim),
    cut = (t, n) => (t.length > n ? t.slice(0, Math.max(4, Math.floor(n) - 1)) + '…' : t);
  return `<g class="bdev${sel ? ' sel' : ''}" data-d="${d.id}" transform="translate(${d.x},${d.y})"><rect class="bbox" width="${g.w}" height="${g.h}" rx="12"/>${v}<text x="10" y="18" class="bt">${esc(cut(d.lab, (g.w - 34) / 6.4))}</text><text x="10" y="${g.h - (Object.values(g.term).some(t => t.s === 'b') ? 12 : 8)}" class="bs">${esc(cut(line, (g.w - 14) / 5.5))}</text><g class="bgear" data-g="${d.id}"><circle cx="${g.w - 14}" cy="15" r="13" fill="transparent"/><circle cx="${g.w - 14}" cy="15" r="7" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="3 2"/><circle cx="${g.w - 14}" cy="15" r="2.2" fill="var(--ink2)"/></g></g>`;
}

// définitions communes (motif vert-jaune, halos)
const BAC_DEFS = `<defs><pattern id="vj" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="12" fill="#2e9d57"/><rect x="6" width="6" height="12" fill="#ffd400"/></pattern><radialGradient id="bglow"><stop offset="0" stop-color="#fff59d" stop-opacity="1"/><stop offset=".45" stop-color="#ffd400" stop-opacity=".55"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient><radialGradient id="hglow"><stop offset="0" stop-color="#ff7043" stop-opacity=".9"/><stop offset="1" stop-color="#ff7043" stop-opacity="0"/></radialGradient><pattern id="bgrid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.3" class="bgdot"/></pattern></defs>`;

// aperçu d'un article de la palette
function bacThumb(it) {
  const d = { id: 'x', ty: it.ty, lab: '', p: it.p || {}, x: 0, y: 0 },
    g = bacGeo(d),
    { v } = bacDevVis(d, g, null);
  return `<svg viewBox="${-6} ${-10} ${g.w + 12} ${g.h + 20}" class="bthumb" aria-hidden="true"><rect class="bbox" width="${g.w}" height="${g.h}" rx="12"/>${v}${Object.values(
    g.term
  )
    .map(t => `<circle cx="${t.x}" cy="${t.y}" r="6" class="bterm"/>`)
    .join('')}</svg>`;
}

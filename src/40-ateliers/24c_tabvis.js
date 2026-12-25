/**
 * Atelier tableau visuel
 *
 * Un vrai coffret à monter et à raccorder (rails, peignes, départs).
 */

const TV = { SW: 23, MH: 80, X0: 26, Y0: 108, RG: 74, N: 13 };
const secW = s => ({ '1,5': 2.2, '2,5': 3.2, 4: 4, 6: 5, 10: 6.2 })[s] || 2.5;
const circAbbr = n =>
  n
    .replace(/\(.*?\)/g, '')
    .replace(/^Prises? /, 'Pr. ')
    .replace(/^Éclairage /, 'Écl. ')
    .replace(/ – plan de travail/, ' plan')
    .trim();
// ---------- modèle physique ----------
// P = { agcp, rows, mods:[{k, ty:'id'|'dj'|'cjn', row, pos, w, cal, typ, circ, feed}] }
function tvGroups(P) {
  const ord = [...P.mods].sort((a, b) => a.row - b.row || a.pos - b.pos);
  let cur = null;
  for (const m of ord) {
    if (m.ty === 'id') cur = m;
    else m.grp = cur ? cur.k : null;
  }
  return ord;
}
function tvFree(P, row, pos, w, skip) {
  if (pos < 0 || pos + w > TV.N || row >= P.rows) return false;
  return !P.mods.some(m => m !== skip && m.row === row && pos < m.pos + m.w && m.pos < pos + w);
}
function tvFromSolution(B, L, T, rowsWanted) {
  const P = { agcp: B.agcp, rows: 1, mods: [] };
  let k = 0,
    row = 0,
    pos = 0;
  const put = o => {
    if (pos + o.w > TV.N) {
      row++;
      pos = 0;
    }
    o.row = row;
    o.pos = pos;
    o.k = 'm' + k++;
    pos += o.w;
    P.mods.push(o);
    return o;
  };
  T.ids.forEach((d, j) => {
    if (rowsWanted !== 'pack' && pos > 0) {
      row++;
      pos = 0;
    }
    put({ ty: 'id', w: 2, cal: +d.cal, typ: d.ty, feed: true });
    L.forEach((c, i) => {
      if (T.asg[i] !== j) return;
      put({ ty: 'dj', w: 1, cal: +T.sel[i][1], circ: i, sec: T.sel[i][0] });
      if (c.k === 'ce') put({ ty: 'cjn', w: 1 });
    });
  });
  P.rows = Math.max(row + 1, rowsWanted === 'pack' ? +T.rows || 1 : 1);
  const used = P.mods.reduce((s, m) => s + m.w, 0);
  if (rowsWanted !== 'pack' && P.rows * 13 - used < Math.ceil(P.rows * 13 * 0.2)) P.rows++;
  return P;
}
// ---------- dessin ----------
function tvSvg(P, L, o = {}) {
  const { SW, MH, X0, Y0, RG, N } = TV,
    W = X0 * 2 + N * SW,
    rowY = r => Y0 + r * (MH + RG);
  const H = rowY(P.rows) + 34,
    ord = tvGroups(P);
  const st = o.st || {},
    live = !!o.live,
    num = o.num || {};
  let s = `<defs><linearGradient id="cu" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f0a868"/><stop offset="1" stop-color="#b8632b"/></linearGradient></defs>`;
  // AGCP
  const ax = W / 2 - 52;
  s += `<g class="agcp"><rect x="${ax}" y="6" width="104" height="46" rx="6" fill="#eceff1" stroke="#1d2b4f" stroke-width="2"/><rect x="${ax + 8}" y="14" width="18" height="30" rx="3" fill="#455a64"/><rect x="${ax + 11}" y="17" width="12" height="11" rx="2" fill="${live ? '#2e9d3a' : '#90a4ae'}"/><text x="${ax + 32}" y="26" class="tvt">AGCP ${P.agcp} A</text><text x="${ax + 32}" y="40" class="tvs">500 mA · sélectif</text></g>`;
  // coffret
  s += `<rect x="6" y="64" width="${W - 12}" height="${H - 70}" rx="12" fill="#f7f9fa" stroke="#1d2b4f" stroke-width="2.5"/>`;
  if (o.boxKey)
    s += `<g class="tvhit${st[o.boxKey] ? ' ' + st[o.boxKey] : ''}" data-k="${o.boxKey}"><rect x="8" y="66" width="${W - 16}" height="18" rx="6" fill="transparent"/><text x="${W / 2}" y="79" text-anchor="middle" class="tvs">Coffret ${P.rows} rangée${P.rows > 1 ? 's' : ''} × 13 modules · ${P.mods.reduce((a, m) => a + m.w, 0)} occupés${o.boxKey ? ' (touche pour le marquer)' : ''}</text></g>`;
  else
    s += `<text x="${W / 2}" y="79" text-anchor="middle" class="tvs">Coffret ${P.rows} rangée${P.rows > 1 ? 's' : ''} × 13 modules · ${P.mods.reduce((a, m) => a + m.w, 0)} occupés · ${P.rows * 13 - P.mods.reduce((a, m) => a + m.w, 0)} libres</text>`;
  for (let r = 0; r < P.rows; r++) {
    const y = rowY(r);
    s += `<rect x="${X0 - 8}" y="${y - 16}" width="${N * SW + 16}" height="12" rx="3" fill="#fff" stroke="#b0bec5"/>`; // porte-étiquettes
    s += `<rect x="${X0 - 10}" y="${y + MH / 2 - 7}" width="${N * SW + 20}" height="14" fill="#b0bec5" stroke="#78909c"/>`; // rail DIN
    for (let p = 0; p < N; p++)
      if (tvFree(P, r, p, 1))
        s += `<rect class="tvslot${o.slots ? ' on' : ''}" data-r="${r}" data-p="${p}" x="${X0 + p * SW + 1}" y="${y + 2}" width="${SW - 2}" height="${MH - 4}" rx="3"/>`;
  }
  // câbles d'alimentation AGCP → ID
  const ids = ord.filter(m => m.ty === 'id');
  ids.forEach((m, j) => {
    if (!m.feed) return;
    const x = X0 + m.pos * SW + 6,
      y = rowY(m.row) + 4,
      lx = 14 + j * 5;
    s += `<path d="M${ax + 40 + j * 4} 52 L${ax + 40 + j * 4} 58 L${lx} 58 L${lx} ${y - 22} L${x} ${y - 22} L${x} ${y}" class="feed${live ? ' live' : ''}" stroke="#8b4513"/><path d="M${ax + 60 + j * 4} 52 L${ax + 60 + j * 4} 60 L${lx + 2} 60 L${lx + 2} ${y - 20} L${x + 10} ${y - 20} L${x + 10} ${y}" class="feed${live ? ' live' : ''}" stroke="#1e88e5"/>`;
  });
  // peignes
  const groups = {};
  ord.forEach(m => {
    if (m.ty !== 'id' && m.grp) (groups[m.grp] = groups[m.grp] || []).push(m);
  });
  for (const id of ids) {
    const g = groups[id.k] || [];
    const segs = {};
    g.forEach(m => (segs[m.row] = segs[m.row] || []).push(m));
    Object.entries(segs).forEach(([r, ms], si) => {
      r = +r;
      const y = rowY(r) + 5,
        x1 = Math.min(...ms.map(m => m.pos)),
        x2 = Math.max(...ms.map(m => m.pos + m.w));
      s += `<rect x="${X0 + x1 * SW + 2}" y="${y - 4}" width="${(x2 - x1) * SW - 4}" height="7" rx="2" fill="url(#cu)" stroke="#7a3e14" class="${live && id.feed ? 'glow' : ''}"/>`;
      const sx = r === id.row ? X0 + (id.pos + 2) * SW - 4 : X0 + x1 * SW + 2,
        sy = r === id.row ? rowY(r) + MH - 6 : rowY(r) - 26;
      s +=
        r === id.row
          ? `<path d="M${sx} ${sy} C${sx + 8} ${sy + 12} ${sx + 10} ${y + 16} ${sx + 6} ${y}" fill="none" stroke="#b8632b" stroke-width="3"/>`
          : `<path d="M${X0 + N * SW + 4} ${rowY(r - 1) + 5} L${X0 + N * SW + 4} ${rowY(r) - 22} L${sx} ${rowY(r) - 22} L${sx} ${y}" fill="none" stroke="#b8632b" stroke-width="3" stroke-dasharray="5 3"/>`;
    });
  }
  // modules
  for (const m of ord) {
    const x = X0 + m.pos * SW,
      y = rowY(m.row),
      w = m.w * SW - 2,
      cl = (st[m.k] || '') + (o.pick && o.pick(m) ? ' pick' : '');
    let body = `<rect x="${x + 1}" y="${y}" width="${w}" height="${MH}" rx="4" class="mbody"/>`;
    for (let p = 0; p < m.w * 2; p++) {
      const sx = x + 6 + (p * (w - 10)) / Math.max(1, m.w * 2 - 1);
      body += `<circle cx="${sx}" cy="${y + 7}" r="2.4" class="screw"/><circle cx="${sx}" cy="${y + MH - 7}" r="2.4" class="screw"/>`;
    }
    if (m.ty === 'id')
      body += `<text x="${x + w / 2 + 1}" y="${y + 24}" text-anchor="middle" class="tvt">ID ${m.cal || '?'}A</text><text x="${x + w / 2 + 1}" y="${y + 35}" text-anchor="middle" class="tvs">30 mA</text><rect x="${x + 7}" y="${y + 42}" width="${w - 22}" height="20" rx="3" fill="#1565c0"/><rect x="${x + 10}" y="${y + (live && m.feed ? 44 : 52)}" width="${w - 28}" height="8" rx="2" fill="#fff"/><rect x="${x + w - 12}" y="${y + 44}" width="9" height="9" rx="2" fill="#ffd400" stroke="#1d2b4f"/><text x="${x + w - 7.5}" y="${y + 51.5}" text-anchor="middle" style="font:900 7px Nunito">T</text><rect x="${x + 6}" y="${y + 64}" width="${w - 12}" height="10" rx="2" fill="${m.typ === 'A' || m.typ === 'F' ? '#fff3e0' : '#eceff1'}" stroke="#1d2b4f" stroke-width=".8"/><text x="${x + w / 2 + 1}" y="${y + 72}" text-anchor="middle" style="font:900 8px Nunito">type ${m.typ || '?'}</text>`;
    if (m.ty === 'dj')
      body += `<text x="${x + w / 2 + 1}" y="${y + 24}" text-anchor="middle" class="tvt">C${m.cal}</text><rect x="${x + 5}" y="${y + 32}" width="${w - 8}" height="26" rx="3" fill="#263238"/><rect x="${x + 7}" y="${y + (live && m.circ != null ? 34 : 45)}" width="${w - 12}" height="11" rx="2" fill="${live && m.circ != null ? '#2e9d3a' : '#cfd8dc'}"/>`;
    if (m.ty === 'cjn')
      body += `<text x="${x + w / 2 + 1}" y="${y + 24}" text-anchor="middle" class="tvt">J/N</text><circle cx="${x + w / 2 + 1}" cy="${y + 46}" r="7" fill="#fff" stroke="#1d2b4f"/><path d="M${x + w / 2 + 1} ${y + 46}L${x + w / 2 + 1} ${y + 40}" stroke="#1d2b4f" stroke-width="2.4"/><text x="${x + w / 2 + 1}" y="${y + 66}" text-anchor="middle" class="tvs">0 A I</text>`;
    // départ de câble
    if (m.ty === 'dj' && m.circ != null) {
      const sec = m.sec || '?';
      body += `<path d="M${x + w / 2 + 1} ${y + MH} L${x + w / 2 + 1} ${y + MH + 24}" stroke="#78909c" stroke-width="${secW(sec) * 2}" stroke-linecap="round" class="${live ? 'cablelive' : ''}"/><text x="${x + w / 2 + 1}" y="${y + MH + 36}" text-anchor="middle" class="tvs">${esc(String(sec))}</text>`;
    }
    if (m.ty === 'cjn')
      body += `<path d="M${x + w / 2 + 1} ${y + MH} L${x + w / 2 + 1} ${y + MH + 24}" stroke="#78909c" stroke-width="6" stroke-linecap="round"/>`;
    // étiquette / repère
    const lab =
      m.ty === 'id'
        ? 'ID' + (ids.indexOf(m) + 1)
        : m.ty === 'cjn'
          ? 'J/N'
          : m.circ != null
            ? num[m.circ] || String(m.circ + 1)
            : '—';
    body += `<text x="${x + w / 2 + 1}" y="${y - 7}" text-anchor="middle" class="tvlab">${esc(lab)}</text>`;
    s += `<g class="tvmod ${cl}" data-k="${m.k}">${body}<rect x="${x + 1}" y="${y - 16}" width="${w}" height="${MH + 16}" fill="transparent"/></g>`;
  }
  // bornier de terre
  const by = rowY(P.rows) - RG + MH + 44;
  s += `<g><rect x="${X0}" y="${by}" width="${N * SW}" height="9" rx="3" fill="url(#vj2)"/><text x="${X0 + (N * SW) / 2}" y="${by + 22}" text-anchor="middle" class="tvs">Bornier de terre → conducteur de terre vers le piquet</text></g>`;
  s = s.replace(
    '<defs>',
    '<defs><pattern id="vj2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="#2e9d57"/><rect x="5" width="5" height="10" fill="#ffd400"/></pattern>'
  );
  return `<svg viewBox="0 0 ${W} ${H + 8}" class="tvsvg">${s}</svg>`;
}
function tvLegend(P, L, num, st = {}, keyOf) {
  const ord = tvGroups(P),
    ids = ord.filter(m => m.ty === 'id');
  return `<div class="tvleg">${ids
    .map((d, j) => {
      const ms = ord.filter(m => m.grp === d.k && m.ty === 'dj');
      return `<div class="tvg"><b class="${st[d.k] || ''}">ID${j + 1} · ${d.cal || '?'} A · type ${d.typ || '?'}${d.feed ? '' : ' · NON ALIMENTÉ'}</b>${ms.map(m => `<span class="${st[m.k] || ''}">${m.circ != null ? `<em>${esc(num[m.circ] || String(m.circ + 1))}</em> C${m.cal} · ${esc(m.sec || '?')} mm² — ${esc(L[m.circ].n)}` : `<em>—</em> C${m.cal} · disjoncteur sans circuit`}</span>`).join('')}</div>`;
    })
    .join('')}</div>`;
}

// ---------- jeu 1 : monte et raccorde le tableau ----------
function tabBuild(B, back) {
  carnetAtelier('tableau', 'Répartir les circuits entre les ID');
  const L = needCircuits(B);
  const P = { agcp: B.agcp, rows: 2, mods: [] };
  const sec = L.map(() => '');
  let tool = 'id',
    idTyp = 'A',
    idCal = 40,
    djCal = 20,
    link = null,
    res = null,
    kk = 0,
    live = false;
  const num = Object.fromEntries(L.map((_, i) => [i, String(i + 1)]));
  const draw = () => {
    const st = res ? res.st : {};
    const ids = P.mods.filter(m => m.ty === 'id'),
      nFeed = ids.filter(m => m.feed).length,
      nLink = L.filter((_, i) => P.mods.some(x => x.circ === i)).length,
      nSec = sec.filter(Boolean).length,
      used = P.mods.reduce((a, m) => a + m.w, 0);
    const meter = (lab, v, n, ok) =>
      `<div class="tbm${ok ? ' ok' : ''}"><span>${lab}</span><b>${v}${n != null ? `/${n}` : ''}</b><i><u style="width:${n ? Math.min(100, (v / n) * 100) : v ? 100 : 0}%"></u></i></div>`;
    const hint =
      {
        id: `Touche un emplacement libre du rail pour poser un ID ${idTyp} ${idCal} A (2 modules).`,
        dj: `Touche un emplacement libre pour poser un disjoncteur ${djCal} A. Ceux placés après un ID (à sa droite, puis rangée suivante) sont sur son peigne.`,
        cjn: 'Pose le contacteur jour/nuit juste après le disjoncteur du chauffe-eau.',
        erase: 'Touche un module pour le retirer.',
        feed: 'Touche un interrupteur différentiel pour tirer (ou retirer) ses câbles depuis l’AGCP.',
        link:
          link != null
            ? `Raccorde « ${L[link].n} » : touche son disjoncteur (ceux qui clignotent sont libres).`
            : ''
      }[tool] || '';
    app.innerHTML = `<div class="wrap player tbw" style="--c:#0d47a1"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Monte le tableau</b><small>${esc(B.lab)} · AGCP ${B.agcp} A</small></div></div>
  <div class="tbgrid"><div class="tbleft">
  <div class="tvtools tbtools">
   <div class="tvrow"><b>1. Poser</b>
    <button class="chip ${tool === 'id' ? 'on' : ''}" data-t="id">Interrupteur différentiel</button>
    <select id="ityp" aria-label="Type de l'interrupteur différentiel">${['AC', 'A', 'F'].map(t => `<option ${t === idTyp ? 'selected' : ''}>${t}</option>`).join('')}</select><select id="ical" aria-label="Calibre de l'interrupteur différentiel">${[25, 40, 63].map(c => `<option value="${c}" ${c === idCal ? 'selected' : ''}>${c} A</option>`).join('')}</select>
   </div>
   <div class="tvrow"><span class="tvsp"></span>${[2, 10, 16, 20, 32].map(c => `<button class="chip ${tool === 'dj' && djCal === c ? 'on' : ''}" data-dj="${c}">Disj. ${c} A</button>`).join('')}${B.ce ? `<button class="chip ${tool === 'cjn' ? 'on' : ''}" data-t="cjn">Contacteur J/N</button>` : ''}<button class="chip ${tool === 'erase' ? 'on' : ''}" data-t="erase">Retirer</button></div>
   <div class="tvrow"><b>2. Alimenter</b><button class="chip ${tool === 'feed' ? 'on' : ''}" data-t="feed">Câbler AGCP → ID</button><span class="tbsep"></span><b>Coffret</b><button class="chip" id="rm" aria-label="Retirer une rangée">−</button><span class="tvsp">${P.rows} rangée${P.rows > 1 ? 's' : ''}</span><button class="chip" id="ra" aria-label="Ajouter une rangée">+</button></div>
   <p class="tbhint ${tool === 'link' ? 'link' : ''}">${esc(hint)}</p>
  </div>
  <div class="tvwrap ${live ? 'tblive' : ''}">${tvSvg(P, L, { st, live, num, slots: ['id', 'dj', 'cjn'].includes(tool), pick: tool === 'link' ? m => m.ty === 'dj' && m.circ == null : null })}</div>
  </div><div class="tbright">
  <details class="tbbrief"${nLink ? '' : ' open'}><summary>${ic('house')} Cahier des charges <small>${esc(B.lab)}</small></summary>${briefH(B)}</details>
  <div class="tbmeters">${meter('Modules posés', used, null, used > 0)}${meter('ID alimentés', nFeed, ids.length || null, ids.length && nFeed === ids.length)}${meter('Câbles choisis', nSec, L.length, nSec === L.length)}${meter('Départs raccordés', nLink, L.length, nLink === L.length)}</div>
  <h3 class="sec" style="font-size:22px;margin-top:10px">3. Raccorder les ${L.length} départs <small>choisis le câble : le raccordement démarre</small></h3>
  <div class="tvcircs">${L.map((c, i) => {
    const m = P.mods.find(x => x.circ === i);
    const e = res && res.row[i] && res.row[i].length;
    return `<div class="tvc ${link === i ? 'on' : ''} ${m ? 'lnkd' : ''} ${res ? (e ? 'bad' : 'good') : ''}" data-ci="${i}"><div><em>${i + 1}</em> <b>${esc(c.n)}</b></div><div class="tvcs">Câble ${['1,5', '2,5', '4', '6', '10'].map(s => `<button class="tsec ${sec[i] === s ? 'on' : ''}" data-s="${i}" data-v="${s}"><i style="height:${secW(s) * 2}px"></i>${s}</button>`).join('')}<button class="lnk ${m ? 'done' : ''}" data-l="${i}">${m ? `✓ sur C${m.cal}` : link === i ? 'Touche un disjoncteur…' : 'Raccorder'}</button></div>${e ? `<small class="why">${esc(res.row[i].join(' '))}</small>` : ''}</div>`;
  }).join('')}</div>
  <div id="out">${res ? outH() : ''}</div>
  <div class="acts tbacts"><button class="btn ghost" id="sol">Voir une solution</button><button class="btn y" id="chk">${ic('bolt')} Mettre sous tension et vérifier</button></div></div></div></div>`;
    bind();
  };
  const outH = () => {
    const nb = res.errs.length + res.row.filter(r => r.length).length;
    return `<div class="fb ${nb ? 'ko' : 'ok'}">${nb ? `${nb} problème${nb > 1 ? 's' : ''} : le tableau n'est pas conforme.` : 'Sous tension, tout fonctionne : tableau conforme ! Bravo.'}${res.errs.length ? `<ul class="chk ex">${res.errs.map(e => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}${res.warns.length ? `<ul class="chk ex">${res.warns.map(e => `<li>⚠ ${esc(e)}</li>`).join('')}</ul>` : ''}</div>${!nb ? '<div class="acts"><button class="btn y" id="nxt">Un autre logement</button></div>' : ''}`;
  };
  const place = (r, p) => {
    const w = tool === 'id' ? 2 : 1;
    let pp = p;
    if (!tvFree(P, r, pp, w) && w === 2 && tvFree(P, r, p - 1, 2)) pp = p - 1;
    if (!tvFree(P, r, pp, w)) return toast('Pas assez de place ici.');
    const m = { k: 'u' + kk++, row: r, pos: pp, w, ty: tool };
    if (tool === 'id') Object.assign(m, { cal: idCal, typ: idTyp, feed: false });
    if (tool === 'dj') m.cal = djCal;
    P.mods.push(m);
    res = null;
    live = false;
    draw();
  };
  function bind() {
    $('#quit').onclick = () => go(back);
    $$('[data-t]').forEach(
      b =>
        (b.onclick = () => {
          tool = b.dataset.t;
          link = null;
          draw();
        })
    );
    $$('[data-dj]').forEach(
      b =>
        (b.onclick = () => {
          tool = 'dj';
          djCal = +b.dataset.dj;
          link = null;
          draw();
        })
    );
    $('#ityp').onchange = e => {
      idTyp = e.target.value;
      tool = 'id';
      draw();
    };
    $('#ical').onchange = e => {
      idCal = +e.target.value;
      tool = 'id';
      draw();
    };
    $('#ra').onclick = () => {
      if (P.rows < 4) {
        P.rows++;
        res = null;
        draw();
      }
    };
    $('#rm').onclick = () => {
      if (P.rows > 1 && !P.mods.some(m => m.row === P.rows - 1)) {
        P.rows--;
        res = null;
        draw();
      } else toast('Vide d’abord la dernière rangée.');
    };
    $$('.tvslot').forEach(
      r =>
        (r.onclick = () => {
          if (['id', 'dj', 'cjn'].includes(tool)) place(+r.dataset.r, +r.dataset.p);
        })
    );
    $$('.tvmod').forEach(
      g =>
        (g.onclick = () => {
          const m = P.mods.find(x => x.k === g.dataset.k);
          res = null;
          live = false;
          if (tool === 'erase') {
            P.mods.splice(P.mods.indexOf(m), 1);
            return draw();
          }
          if (tool === 'feed') {
            if (m.ty !== 'id')
              return toast('Les câbles de l’AGCP arrivent sur les interrupteurs différentiels.');
            m.feed = !m.feed;
            return draw();
          }
          if (tool === 'link' && link != null) {
            if (m.ty !== 'dj') return toast('Raccorde le départ sur un disjoncteur.');
            P.mods.forEach(x => {
              if (x.circ === link) delete x.circ;
            });
            if (m.circ != null) toast(`Le circuit ${m.circ + 1} est débranché de ce disjoncteur.`);
            m.circ = link;
            m.sec = sec[link] || '?';
            const done = link;
            link = null;
            tool = 'dj';
            fxSound('tick');
            draw();
            if (innerWidth < 980) {
              const c = $(`[data-ci="${done}"]`);
              if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }
            return;
          }
          draw();
        })
    );
    $$('[data-s]').forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.s;
          sec[i] = b.dataset.v;
          const m = P.mods.find(x => x.circ === i);
          if (m) m.sec = sec[i];
          res = null;
          if (!m && P.mods.some(x => x.ty === 'dj' && x.circ == null)) {
            link = i;
            tool = 'link';
          }
          draw();
          if (link === i && innerWidth < 980)
            $('.tvwrap').scrollIntoView({ block: 'center', behavior: 'smooth' });
        })
    );
    $$('[data-l]').forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.l;
          if (!sec[i]) return toast('Choisis d’abord la section du câble.');
          link = i;
          tool = 'link';
          draw();
          if (innerWidth < 980) $('.tvwrap').scrollIntoView({ block: 'center', behavior: 'smooth' });
        })
    );
    $('#chk').onclick = check;
    $('#sol').onclick = () => {
      const T = solveTab(B, L),
        S2 = tvFromSolution(B, L, T);
      P.rows = S2.rows;
      P.mods = S2.mods;
      T.sel.forEach((x, i) => (sec[i] = x[0]));
      res = null;
      live = false;
      toast('Solution affichée : étudie-la, puis essaie un autre logement.');
      draw();
    };
    const nx = $('#nxt');
    if (nx) nx.onclick = () => go(() => tabBuild(mkBrief(), back));
  }
  const check = () => {
    const ord = tvGroups(P),
      ids = ord.filter(m => m.ty === 'id'),
      st = {},
      errs = [],
      warns = [];
    const U = {
      ids: ids.map(d => ({ ty: d.typ, cal: d.cal })),
      sel: L.map((_, i) => {
        const m = P.mods.find(x => x.circ === i);
        return [sec[i] || '', m ? String(m.cal) : ''];
      }),
      asg: L.map((_, i) => {
        const m = P.mods.find(x => x.circ === i);
        return m && m.grp ? ids.findIndex(d => d.k === m.grp) : '';
      }),
      rows: String(P.rows)
    };
    const r = checkTab(B, L, U);
    const row = r.row.map(x => [...x]);
    L.forEach((c, i) => {
      const m = P.mods.find(x => x.circ === i);
      if (!m) {
        row[i] = ['Ce départ n’est raccordé à aucun disjoncteur.'];
        return;
      }
      if (!m.grp)
        row[i].push('Son disjoncteur est placé avant tout différentiel : il n’est pas protégé à 30 mA.');
      st[m.k] = row[i].length ? 'bad' : 'good';
    });
    ids.forEach((d, j) => {
      if (!d.feed) {
        errs.push(`ID${j + 1} n'est pas alimenté depuis l'AGCP : tous ses circuits sont sans courant.`);
        st[d.k] = 'bad';
      }
    });
    r.errs.forEach(e => {
      errs.push(e);
      const mm = e.match(/^ID(\d+)/);
      if (mm && ids[+mm[1] - 1]) st[ids[+mm[1] - 1].k] = 'bad';
    });
    ids.forEach(d => {
      if (!st[d.k]) st[d.k] = 'good';
    });
    P.mods
      .filter(m => m.ty === 'dj' && m.circ == null)
      .forEach(m => {
        warns.push(`Un disjoncteur ${m.cal} A n'a aucun départ (réserve inutile : retire-le).`);
        st[m.k] = 'warn';
      });
    if (B.ce) {
      const i = L.findIndex(c => c.k === 'ce'),
        m = P.mods.find(x => x.circ === i),
        cj = P.mods.find(x => x.ty === 'cjn');
      if (!cj) errs.push('Il manque le contacteur jour/nuit du chauffe-eau.');
      else if (!m || cj.row !== m.row || cj.pos !== m.pos + 1) {
        errs.push(
          'Le contacteur jour/nuit doit être placé juste après le disjoncteur du chauffe-eau (il commande ce départ).'
        );
        st[cj.k] = 'bad';
      } else st[cj.k] = 'good';
    }
    res = { errs, warns: [...warns, ...r.warns], row, st };
    live = !errs.length && !row.some(x => x.length);
    const sd = S.tab || (S.tab = { n: 0, ok: 0, f: 0 });
    sd.n++;
    if (live) {
      sd.ok++;
      bump(true, 60);
      paNote(1);
    } else save();
    draw();
    if (live) {
      fxConfetti($('.tvwrap'), 70);
      fxSound('win');
      fxBuzz(40);
    } else {
      fxSound('ko');
      fxBuzz([40, 60, 40]);
    }
    $('#out').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  draw();
}

// ---------- jeu 2 : trouve les erreurs sur le coffret ----------
function tabHuntVis(back) {
  carnetAtelier('tableau');
  let B, L, T, errs;
  for (let a = 0; a < 20; a++) {
    B = mkBrief();
    L = needCircuits(B);
    T = solveTab(B, L);
    T.sel = T.sel.map(x => [...x]);
    T.ids = T.ids.map(d => ({ ...d }));
    errs = [];
    const n = ri(2, 4);
    for (const inj of shuf(INJ.filter(x => !x.soft))) {
      if (errs.length >= n) break;
      if (!inj.test(L, B)) continue;
      const sv = JSON.stringify([L, T]);
      const r = inj.f(L, T, B);
      if (r && !errs.some(e => e[0][0] === r[0][0] && e[0][1] === r[0][1])) errs.push(r);
      else {
        const [l2, t2] = JSON.parse(sv);
        L.splice(0, L.length, ...l2);
        Object.assign(T, t2);
      }
    }
    if (T.rows * 13 - T.mods < Math.ceil(T.rows * 13 * 0.2) && !errs.some(e => e[0][0] === 'k'))
      errs.push([['k', 0], 'Réserve insuffisante : moins de 20 % de modules libres.']);
    if (errs.length >= 2) break;
  }
  const P = tvFromSolution(B, L, T, 'pack'),
    ord = tvGroups(P),
    ids = ord.filter(m => m.ty === 'id');
  const keyOfErr = e =>
    e[0][0] === 'c' ? P.mods.find(m => m.circ === e[0][1]).k : e[0][0] === 'i' ? ids[e[0][1]].k : 'box';
  const ek = errs.map(keyOfErr);
  const picked = new Set();
  let done = false,
    info = null;
  const num = Object.fromEntries(L.map((_, i) => [i, String(i + 1)]));
  const draw = () => {
    const st = {};
    picked.forEach(k => (st[k] = 'sel'));
    if (done) {
      ek.forEach(k => (st[k] = picked.has(k) ? 'good' : 'miss'));
      picked.forEach(k => {
        if (!ek.includes(k)) st[k] = 'bad';
      });
    }
    app.innerHTML = `<div class="wrap player" style="--c:#0d47a1;max-width:860px"><div class="phead"><button class="x" id="quit">${ic('x')}</button><div class="alt"><b>Trouve les erreurs</b><small>${errs.length} non-conformités cachées</small></div></div>
  ${briefH(B)}
  <p style="font-weight:700">Touche un module pour lire sa fiche, touche-le encore pour le marquer. Le bandeau du coffret se marque aussi (taille, réserve).</p>
  <div class="tvwrap">${tvSvg(P, L, { st, num, boxKey: 'box' })}</div>
  <div class="note" style="margin-top:10px;font-weight:700;min-height:44px">${info ? infoH(info) : 'Touche un module pour voir le circuit qu’il protège.'}</div>
  ${tvLegend(P, L, num, st)}
  <div id="out"></div>
  <div class="acts">${done ? '<button class="btn" id="fin">Terminer</button><button class="btn y" id="re">Un autre tableau</button>' : `<button class="btn y" id="ok">Valider (${picked.size} marqué${picked.size > 1 ? 's' : ''})</button>`}</div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-k]').forEach(
      g =>
        (g.onclick = () => {
          const k = g.dataset.k;
          if (!done && info === k) picked.has(k) ? picked.delete(k) : picked.add(k);
          info = k;
          draw();
        })
    );
    if (done) {
      $('#fin').onclick = () => go(back);
      $('#re').onclick = () => go(() => tabHuntVis(back));
      res();
    } else
      $('#ok').onclick = () => {
        done = true;
        const found = ek.filter(k => picked.has(k)).length,
          fp = [...picked].filter(k => !ek.includes(k)).length;
        const sd = S.tab || (S.tab = { n: 0, ok: 0, f: 0 });
        sd.f += found;
        bump(found === errs.length && !fp, found * 10);
        paNote(Math.max(0.1, found / errs.length - fp * 0.15));
        draw();
      };
  };
  const infoH = k => {
    if (k === 'box')
      return (
        `Coffret : ${P.rows} rangée(s) de 13 = ${P.rows * 13} modules · ${T.mods} occupés · ${P.rows * 13 - T.mods} libres (il en faut 20 % au moins).` +
        (done && ek.includes(k)
          ? `<br><span style="color:var(--ko)">✗ ${esc(errs[ek.indexOf(k)][1])}</span>`
          : '')
      );
    const m = P.mods.find(x => x.k === k);
    let t =
      m.ty === 'id'
        ? `Interrupteur différentiel ID${ids.indexOf(m) + 1} · 30 mA · ${m.cal} A · type ${m.typ} · protège ${ord.filter(x => x.grp === m.k && x.ty === 'dj').length} circuits`
        : m.ty === 'cjn'
          ? 'Contacteur jour/nuit du chauffe-eau'
          : `Disjoncteur ${m.cal} A · câble ${m.sec} mm² · ${L[m.circ].n}`;
    if (done)
      t += ek.includes(k)
        ? `<br><span style="color:var(--ko)">✗ ${esc(errs[ek.indexOf(k)][1])}</span>`
        : '<br><span style="color:var(--ok)">✓ Conforme.</span>';
    else
      t += `<br><small style="color:var(--ink2)">${picked.has(k) ? 'Marqué (touche encore pour enlever).' : 'Touche encore pour le marquer comme non conforme.'}</small>`;
    return t;
  };
  const res = () => {
    const found = ek.filter(k => picked.has(k)).length,
      fp = [...picked].filter(k => !ek.includes(k)).length;
    $('#out').innerHTML =
      `<div class="fb ${found === errs.length && !fp ? 'ok' : 'ko'}">${found} / ${errs.length} trouvée${found > 1 ? 's' : ''}${fp ? ` · ${fp} marqué${fp > 1 ? 's' : ''} à tort` : ''}<ul class="chk ex">${errs.map((e, i) => `<li>${picked.has(ek[i]) ? '✓' : '⚠ Manqué :'} ${esc(e[1])}</li>`).join('')}</ul></div>`;
  };
  draw();
}
// ---------- pour « Lis le tableau » : le coffret dessiné ----------
function tabVisCard(X) {
  const { B, L, T, num } = X,
    P = tvFromSolution(B, L, T);
  return `<div class="tvwrap">${tvSvg(P, L, { num })}</div>${tvLegend(P, L, num)}`;
}

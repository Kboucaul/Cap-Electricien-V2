/**
 * Ma boîte : se protéger, tableau, contrôles, camion
 *
 * Suite des postes de 69b, avec la même convention : poste(J, fin).
 */

/** Poste : consignation courte. Un repérage faux au tableau peut se cacher derrière. */
function boSecu(J, fin) {
  const T = J.tb,
    M = T.L.flat().filter(m => m.k !== 'id'),
    cib = T.c, // clé du bon disjoncteur
    piege = J.piege; // clé du disjoncteur dont l'étiquette est fausse
  const vrai = piege || cib;
  let bas = null,
    cad = false,
    vat = 0, // 0 rien, 1 testé avant, 2 mesuré, 3 retesté
    err = 0,
    dit = `Tu vas travailler sur *${T.n}*. Rends ce circuit sûr, dans le bon ordre.`,
    cls = '';
  boCadre(J, { t: 'Se protéger', h: 268 });
  const pos = {};
  const A0 = [
    ['cad', 'Cadenas et étiquette'],
    ['v1', 'Tester le VAT sur une source connue'],
    ['v2', 'VAT : phase-neutre, phase-terre, neutre-terre'],
    ['v3', 'Retester le VAT sur la source'],
    ['go', 'Commencer le travail']
  ];
  const dess = () => {
    const W = 40;
    $('#bsc').innerHTML = boSvg(
      `${flR(0, 0, 360, 268, 0, '#cbd8e4')}${flR(10, 10, 340, 172, 12, '#fbfcfe', 'stroke="#b7c0d0" stroke-width="2"')}${T.L.map(
        (L, j) => {
          const y = 22 + j * 80;
          return `${flR(18, y + 14, 324, 14, 0, 'url(#gMe)')}${L.map((m, i) => {
            const x = 22 + i * (W + 5),
              on = bas !== m.k;
            pos[m.k] = [x + W / 2, y + 24];
            return `<g data-d="${m.k}" role="button">${flR(x, y, W, 46, 3, 'url(#gGr)', `stroke="${bas === m.k ? '#c62828' : '#aeb0ae'}" stroke-width="${bas === m.k ? 2.5 : 1}"`)}${flT(x + W / 2, y + 11, m.k === 'id' ? '30 mA' : 'C' + m.a, 9)}${flR(x + W / 2 - 8, y + 15, 16, 26, 3, 'url(#gDk)')}${flR(x + W / 2 - 6.5, y + (on ? 16.5 : 28), 13, 11, 2, 'url(#gLv)')}${flR(x, y + 50, W, 20, 2, '#fff', 'stroke="#c4ccda"')}${flTx(x + W / 2, y + (m.n.length > 9 ? 58 : 62), m.n, 9, 7.6)}</g>`;
          }).join('')}`;
        }
      ).join(
        ''
      )}${cad && bas ? `<g class="flm-pop">${flP(`M${pos[bas][0] - 7} ${pos[bas][1] + 4}v-7a7 7 0 0 1 14 0v7`, 'none', 'stroke="#8b93a3" stroke-width="3.5"')}${flR(pos[bas][0] - 11, pos[bas][1] + 3, 22, 18, 4, '#e53935', 'stroke="#8e1c1a" stroke-width="1.5"')}</g>` : ''}
 ${flR(10, 190, 156, 70, 12, '#fff')}${flT(88, 208, 'Au point de travail', 11.5, { c: '#4b5a78' })}${['L', 'N', 'T'].map((k, i) => `${flFil(`M${48 + i * 40} 260V238`, FLC[k], 9)}${flVis(48 + i * 40, 230, 8)}`).join('')}
 ${flR(176, 190, 174, 70, 12, '#3f5fa8')}${flR(182, 196, 162, 58, 8, '#232b42')}${[12, 50, 120, 230, 400].map((n, i) => `${flC(202 + i * 30, 214, 7, vat === 9 && n <= 230 ? '#ff4b3a' : '#48536f')}${flT(202 + i * 30, 231, n, 8.5, { c: '#dfe6f8' })}`).join('')}${flT(263, 247, vat === 9 ? 'TENSION !' : vat === 1 ? 'il répond, il est bon' : vat === 2 ? 'aucune tension' : vat === 3 ? 'il répond toujours' : 'VAT', 11.5, { c: vat === 9 ? '#ff8a7a' : vat ? '#8df58d' : '#dfe6f8' })}`,
      360,
      268
    );
    $$('[data-d]').forEach(
      g =>
        (g.onclick = () => {
          const k = g.dataset.d;
          if (k === 'id' || cad) return;
          bas = bas === k ? null : k;
          vat = 0;
          fxSound('tick');
          dit = bas ? `« ${M.find(m => m.k === k).n} » est ouvert.` : 'Le circuit est de nouveau alimenté.';
          cls = '';
          dess();
        })
    );
    const A = A0;
    boPa(
      `<div class="bo-fb ${cls}"><p>${boTx(dit)}</p></div><p class="bo-cons">Touche un disjoncteur pour le manœuvrer.</p><div class="bo-r serre">${(J._or || (J._or = shuf(A))).map(([k, t]) => `<button data-a="${k}" class="${(k === 'cad' && cad) || (k === 'v1' && [1, 2, 3].includes(vat)) || (k === 'v2' && [2, 3].includes(vat)) || (k === 'v3' && vat === 3) ? 'ok' : ''}">${t}</button>`).join('')}</div>`
    );
    $$('[data-a]').forEach(b => (b.onclick = () => act(b.dataset.a)));
  };
  const non = m => {
    err++;
    prFaute('secu', { p: 'Se protéger', q: geste, x: m });
    dit = m;
    cls = 'ko';
    fxSound('ko');
    fxBuzz(40);
    dess();
  };
  const oui = m => {
    dit = m;
    cls = 'ok';
    fxSound('ok');
    dess();
  };
  let geste = '';
  const act = k => {
    geste = (A0.find(z => z[0] === k) || ['', ''])[1];
    if (k === 'cad') {
      if (!bas)
        return non('Un cadenas sur un disjoncteur *fermé* n’a jamais protégé personne. On coupe d’abord.');
      if (cad) {
        cad = false;
        return oui('Cadenas retiré.');
      }
      cad = true;
      return oui('Condamné. Personne ne peut remettre le courant sans ta clé.');
    }
    if (k === 'v1') {
      vat = 1;
      return oui('Sur une prise vivante, il s’allume. *Il fonctionne*, tu peux lui faire confiance.');
    }
    if (k === 'v2') {
      if (vat !== 1)
        return non(
          vat === 0 || vat === 9
            ? 'Et s’il était en panne ? On teste le VAT sur une source connue *juste avant*.'
            : 'C’est déjà fait : reste à vérifier qu’il fonctionne toujours.'
        );
      if (bas !== vrai) {
        vat = 9;
        if (bas === cib && piege) {
          J.vuPiege = 1;
          dit = `*Tension !* Tu as pourtant coupé « ${T.n} ». L’étiquette du tableau est fausse. Ton VAT vient de te sauver : cherche le vrai disjoncteur.`;
          cls = 'ko';
          cad = false;
          fxSound('ko');
          fxBuzz([60, 40, 60]);
          return dess();
        }
        return non('*Tension !* Ce n’est pas ce disjoncteur qui alimente ton circuit.');
      }
      vat = 2;
      return oui('Aucune tension entre les trois conducteurs. Encore une chose…');
    }
    if (k === 'v3') {
      if (vat !== 2)
        return non('On reteste *après* la mesure, pour être sûr qu’il n’est pas tombé en panne entre-temps.');
      vat = 3;
      return oui('Il répond toujours : ta mesure est fiable.');
    }
    if (k === 'go') {
      if (!bas || bas !== vrai || vat !== 3) {
        if (vat < 3 || vat === 9) {
          boS() && boS().st.sec++;
          PR_DANG = 1;
          return non(
            !bas
              ? 'Le circuit est *sous tension*. Arrête-toi.'
              : 'Tu n’as pas prouvé l’absence de tension. *On ne touche pas.*'
          );
        }
      }
      if (!cad)
        return non(
          'N’importe qui peut remettre ce disjoncteur pendant que tu as les doigts dans la boîte. *Condamne.*'
        );
      fxSound('win');
      const x = [];
      if (J.vuPiege) x.push('Étiquette fausse au tableau, trouvée au VAT et corrigée.');
      fin({ n: Math.max(0.1, 1 - err * 0.2), h: 0, x });
    }
  };
  dess();
}

/** Poste : raccorder le nouveau circuit au tableau du client. J.nb = { n, cal, sec, a: type A exigé, ic } */
function boTablo(J, fin) {
  const Q = J.nb,
    T = J.tb2;
  let rg = null,
    cal = null,
    sec = null,
    err = 0,
    msg = null;
  const dess = () => {
    const W = 34;
    boCadre(J, { t: 'Au tableau', h: 252 });
    $('#bsc').innerHTML = boSvg(
      `${flR(0, 0, 360, 252, 0, '#cbd8e4')}${flR(8, 8, 344, 236, 12, '#fbfcfe', 'stroke="#b7c0d0" stroke-width="2"')}${T.map(
        (R, j) => {
          const y = 20 + j * 112,
            nx = 22 + W * 1.7 + 6 + R.c.length * (W + 3);
          return `<g data-r="${j}" role="button">${flR(14, y - 6, 332, 106, 8, rg === j ? '#fff3c4' : '#eef2f8', rg === j ? 'stroke="#f2b705" stroke-width="2.5"' : '')}${flR(18, y + 26, 324, 16, 0, 'url(#gMe)')}${flR(22, y, W * 1.7, 66, 3, 'url(#gGr)', 'stroke="#aeb0ae"')}${flT(22 + W * 0.85, y + 14, R.cal + ' A', 11)}${flT(22 + W * 0.85, y + 28, '30 mA', 9.5)}${flR(28 + W * 0.3, y + 34, W * 0.9, 18, 4, R.t === 'A' ? '#2457c5' : R.t === 'F' ? '#7a3fb0' : '#5b6780')}${flT(28 + W * 0.75, y + 47, 'type ' + R.t, 8.5, { c: '#fff' })}${flT(22 + W * 0.85, y + 84, `${R.c.length} circuit${R.c.length > 1 ? 's' : ''}`, 9.5, { c: '#4b5a78' })}${R.c
            .map((c, i) => {
              const x = 22 + W * 1.7 + 6 + i * (W + 3);
              return `${flR(x, y, W, 66, 3, 'url(#gGr)', 'stroke="#aeb0ae"')}${flT(x + W / 2, y + 14, 'C' + c[1], 10.5)}${flR(x + W / 2 - 7, y + 22, 14, 28, 3, 'url(#gDk)')}${flR(x + W / 2 - 6, y + 23, 12, 12, 2, 'url(#gLv)')}${flTx(x + W / 2, y + 78, c[0], 8, 7.4)}`;
            })
            .join(
              ''
            )}${R.c.length < R.max ? `${rg === j ? `${flR(nx, y, W, 66, 3, 'url(#gGr)', 'stroke="#f2b705" stroke-width="2.5"')}${flT(nx + W / 2, y + 14, cal ? 'C' + cal : '?', 10.5)}${flR(nx + W / 2 - 7, y + 22, 14, 28, 3, 'url(#gDk)')}${flR(nx + W / 2 - 6, y + 37, 12, 12, 2, 'url(#gLv)')}` : `<rect x="${nx}" y="${y}" width="${W}" height="66" rx="3" fill="none" stroke="#8b93a3" stroke-width="1.5" stroke-dasharray="4 4"/>`}` : ''}</g>`;
        }
      ).join('')}`,
      360,
      252
    );
    $$('[data-r]').forEach(
      g =>
        (g.onclick = () => {
          const j = +g.dataset.r;
          if (T[j].c.length >= T[j].max) {
            msg = 'Plus de place sur cette rangée.';
            return dess();
          }
          rg = j;
          msg = null;
          fxSound('pop');
          dess();
        })
    );
    boPa(
      `<h2 class="bo-q">${esc(Q.n)}</h2><p class="bo-cons">${boTx(Q.q)}</p><div class="bo-lig"><span>Rangée</span><b>${rg == null ? 'touche une place libre' : rg + 1}</b></div><div class="bo-lig"><span>Disjoncteur</span><div class="bo-3">${(Q.cals || [10, 16, 20, 32]).map(c => `<button data-c="${c}" class="${cal === c ? 'on' : ''}">${c} A</button>`).join('')}</div></div><div class="bo-lig"><span>Section</span><div class="bo-3">${(Q.secs || [1.5, 2.5, 6]).map(c => `<button data-s="${c}" class="${sec === c ? 'on' : ''}">${fr(c)}</button>`).join('')}</div></div>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<button class="btn y bo-go" id="bgo"${rg == null || !cal || !sec ? ' disabled' : ''}>Raccorder</button>`
    );
    $$('[data-c]').forEach(b => (b.onclick = () => ((cal = +b.dataset.c), (msg = null), dess())));
    $$('[data-s]').forEach(b => (b.onclick = () => ((sec = +b.dataset.s), (msg = null), dess())));
    $('#bgo').onclick = () => {
      const R = T[rg],
        E = [];
      if (sec !== Q.sec)
        E.push(
          sec < Q.sec
            ? `${fr(sec)} mm², c’est trop fin pour ${Q.pq}.`
            : `${fr(sec)} mm² irait, mais ${fr(Q.sec)} suffit ici : ${Q.pq}.`
        );
      if (cal !== Q.cal)
        E.push(
          cal > Q.cal
            ? `Un ${cal} A laisserait chauffer du ${fr(Q.sec)} mm². *Le disjoncteur protège le câble.*`
            : `Un ${cal} A sauterait sans arrêt : ${Q.pq}.`
        );
      if (Q.a && R.t === 'AC')
        E.push(
          'Cette rangée a un différentiel *type AC*. Pour ce circuit, il faut un *type A* : l’électronique de l’appareil peut aveugler un AC.'
        );
      if (R.c.length >= 8) E.push('Un différentiel protège *8 circuits au plus*.');
      if (E.length) {
        err++;
        msg = E[0];
        prFaute('norme', {
          p: 'Au tableau',
          q: `Protéger : ${Q.n.toLowerCase()}`,
          toi: `${cal} A et ${fr(sec)} mm²`,
          b: `${Q.cal} A et ${fr(Q.sec)} mm²${Q.a ? ', sous un différentiel type A' : ''}`,
          x: msg
        });
        fxSound('ko');
        return dess();
      }
      fxSound('win');
      fin({ n: Math.max(0.2, 1 - err * 0.22), h: err > 1 ? 1 : 0, x: [] });
    };
  };
  dess();
}

/**
 * Poste : contrôles. J.ctl = liste de contrôles, chacun :
 * { q, ap: appareil attendu, st: 'h' hors tension ou 's' sous tension, g: gros plan, a, pts: [p1, p2], ok: [valeur, unité], ko: [valeur, unité],
 *   at: attendu, def: { nom, cause, fix: [bon, mauvais, mauvais] }, x: pourquoi cet appareil }
 * Un défaut est présent si la clé est dans J.def (laissé par une erreur, ou par le hasard du chantier).
 */
const BO_APN = {
  C: 'Continuité',
  M: 'Isolement 500 V',
  V: 'Voltmètre',
  T: 'Mesure de terre',
  D: 'Test différentiel',
  A: 'Pince',
  RJ: 'Testeur réseau',
  DC: 'Voltmètre continu',
  PH: 'Rotation de phases'
};
function boControle(J, fin) {
  const L = J.ctl;
  let k = 0,
    err = 0,
    rates = [];
  const X = [];
  const pas = () => {
    if (k >= L.length)
      return fin({
        n: Math.max(0.1, 1 - err * 0.14 - rates.length * 0.35),
        h: Math.floor(err / 2),
        x: X,
        rate: rates
      });
    const c = L[k],
      def = J.def.includes(c.k),
      AP = shuf([...new Set([c.ap, ...(c.pi || ['V', 'C', 'M', 'A'])])].slice(0, 4)),
      r = FILM_GP[c.g](c.a || {}, 9, J.F || {});
    // fils serrés les uns contre les autres : on décale les points pour le doigt
    if (c.g === 'cable') Object.keys(r.pts).forEach((p, i) => (r.pts[p] = [70 + i * 74, r.pts[p][1]]));
    let ap = null,
      st = null,
      pt = [],
      lu = false,
      msg = null;
    const n2 = c.pts.length,
      dess = () => {
        const H = lu ? 396 : Math.min(372, Math.max(262, ...Object.values(r.pts).map(q => q[1] + 62)));
        boCadre(J, {
          t: `Contrôles, ${k + 1} sur ${L.length}${S.bo && boT('oeil') ? `, ${J.def.length || 'aucun'} défaut${J.def.length > 1 ? 's' : ''}` : ''}`,
          h: H
        });
        const v = def ? c.ko : c.ok;
        $('#bsc').innerHTML = boSvg(
          `${r.fond || flAtelier(J.F || {})}<g transform="translate(0,-28)">${r.h}</g>${
            lu
              ? filmMesure(
                  {},
                  { me: { t: c.ap, a: c.pts[0], b: c.pts[1], v: v[0], u: v[1], n: c.n, at: c.at } },
                  null,
                  { pts: r.pts, sig: '' },
                  { x: 0, y: -28, z: 1 },
                  1
                )
              : Object.entries(r.pts)
                  .filter(([p]) => !c.vis || c.vis.includes(p))
                  .map(
                    ([p, [x, y]]) =>
                      `<g data-p="${p}" role="button" aria-label="Point ${p}">${flC(x, y - 28, 26, 'transparent')}<circle cx="${x}" cy="${y - 28}" r="15" fill="${pt.includes(p) ? '#ffcf1a' : 'none'}" fill-opacity=".55" stroke="#2457c5" stroke-width="3" class="${pt.includes(p) ? '' : 'bo-poi'}"/></g>`
                  )
                  .join('')
          }`,
          360,
          H
        );
        $$('[data-p]').forEach(
          g =>
            (g.onclick = () => {
              const p = g.dataset.p;
              pt = pt.includes(p) ? pt.filter(z => z !== p) : [...pt, p].slice(-n2);
              msg = null;
              fxSound('tick');
              dess();
            })
        );
        boPa(
          lu
            ? `<h2 class="bo-q">${boTx(c.q)}</h2><p class="bo-cons">Attendu : <b>${esc(c.at)}</b>. Ta conclusion ?</p>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<div class="bo-2"><button class="btn" id="bko">Pas conforme</button><button class="btn" id="bok">Conforme</button></div>`
            : `<h2 class="bo-q">${boTx(c.q)}</h2><div class="bo-app">${AP.map(a => `<button data-ap="${a}" class="${ap === a ? 'on' : ''}"><i style="--q:${FL_AP[a][0]}"></i>${BO_APN[a]}</button>`).join('')}</div><div class="bo-2"><button data-st="h" class="btn${st === 'h' ? ' on' : ''}">Hors tension</button><button data-st="s" class="btn${st === 's' ? ' on' : ''}">Sous tension</button></div><p class="bo-cons">${n2 === 1 ? 'Touche le point à mesurer.' : 'Touche les deux points à mesurer.'}</p>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<button class="btn y bo-go" id="bgo"${ap && st && pt.length === n2 ? '' : ' disabled'}>Mesurer</button>`
        );
        $$('[data-ap]').forEach(b => (b.onclick = () => ((ap = b.dataset.ap), (msg = null), dess())));
        $$('[data-st]').forEach(b => (b.onclick = () => ((st = b.dataset.st), (msg = null), dess())));
        if ($('#bgo'))
          $('#bgo').onclick = () => {
            let m = null;
            if (ap !== c.ap) m = `${BO_APN[ap]} : ${c.x || 'ce n’est pas l’appareil pour ce contrôle.'}`;
            else if (st !== c.st)
              m =
                c.st === 'h'
                  ? c.ap === 'M'
                    ? 'Le mégohmmètre envoie 500 V : circuit *coupé*, appareils débranchés, sinon tu détruis tout.'
                    : 'Une mesure de résistance se fait *hors tension* : sinon la valeur est fausse, et l’appareil souffre.'
                  : 'Hors tension, il n’y a rien à lire. Ce contrôle se fait *sous tension*, avec les protections.';
            else if (![...pt].every(p => c.pts.includes(p) || (c.alt || []).includes(p)))
              m = `Pas ces points-là. ${c.px || ''}`;
            if (m) {
              err++;
              prFaute('mes', {
                p: 'Contrôles',
                q: c.q,
                toi:
                  ap !== c.ap
                    ? BO_APN[ap]
                    : st !== c.st
                      ? st === 'h'
                        ? 'hors tension'
                        : 'sous tension'
                      : 'mauvais points',
                b: `${BO_APN[c.ap]}, ${c.st === 'h' ? 'hors tension' : 'sous tension'}`,
                x: m
              });
              msg = m;
              fxSound('ko');
              return dess();
            }
            lu = true;
            msg = null;
            fxSound('ok');
            dess();
          };
        if ($('#bok'))
          $('#bok').onclick = () => {
            if (def) {
              // défaut laissé passer : il reviendra
              rates.push(c.k);
              prFaute('mes', {
                p: 'Contrôles',
                g: 1,
                q: c.q,
                toi: `« Conforme » avec ${v[0]} ${v[1] == null ? FL_AP[c.ap][2] : v[1]}`,
                b: `Pas conforme. Attendu : ${c.at}`,
                x: `${c.def.n}. ${c.def.g || ''}`
              });
              fxSound('ko');
              msg = null;
              return suite(
                false,
                `Attention : ${c.def.n}. Tu viens de signer un contrôle *faux*. ${c.def.g || ''}`
              );
            }
            fxSound('ok');
            suite(true, c.y || 'Conforme. Tu notes la valeur dans le procès-verbal.');
          };
        if ($('#bko'))
          $('#bko').onclick = () => {
            if (!def) {
              err++;
              fxSound('ko');
              msg = `Relis la valeur : elle respecte la limite (${c.at}).`;
              prFaute('mes', { p: 'Contrôles', q: c.q, toi: 'Pas conforme', b: 'Conforme', x: msg });
              return dess();
            }
            repare();
          };
      },
      suite = (ok, m) => {
        boPa(
          `<div class="bo-fb ${ok ? 'ok' : 'ko'}"><p>${boTx(m)}</p></div><button class="btn y bo-go" id="bgo">${k + 1 < L.length ? 'Contrôle suivant' : 'Contrôles terminés'}</button>`
        );
        $('#bgo').onclick = () => (k++, pas());
      },
      repare = () => {
        const R = shuf(c.def.fix.map((t, i) => ({ t, i })));
        boPa(
          `<h2 class="bo-q">Bien vu : ${esc(c.def.n)}. Que fais-tu ?</h2><div class="bo-r">${R.map((q, i) => `<button data-i="${i}">${boTx(q.t)}</button>`).join('')}</div>`
        );
        $$('[data-i]').forEach(
          b =>
            (b.onclick = () => {
              const q = R[+b.dataset.i];
              if (q.i) {
                err++;
                prFaute('mes', {
                  p: 'Réparer le défaut',
                  q: `Défaut : ${c.def.n}`,
                  toi: q.t,
                  b: c.def.fix[0],
                  x: c.def.g || ''
                });
                b.classList.add('ko');
                b.disabled = true;
                return fxSound('ko');
              }
              fxSound('win');
              X.push(`Défaut trouvé et réparé avant de partir : ${c.def.n}.`);
              J.def = J.def.filter(z => z !== c.k);
              suite(
                true,
                `Réparé, et mesuré à nouveau : *${c.ok[0]} ${c.ok[1] == null ? FL_AP[c.ap][2] : c.ok[1]}*. ${c.def.g || ''}`
              );
            })
        );
      };
    dess();
  };
  pas();
}

/** Poste : charger le camion. J.cam = { ok: [[nom, ce qui arrive si on l'oublie]], ko: [noms inutiles] } */
function boCamion(J, fin) {
  const O = J.cam.ok,
    A = J._cam || (J._cam = shuf([...O.map(o => o[0]), ...J.cam.ko])),
    C = new Set();
  boCadre(J, { t: 'Charger le camion', h: 150 });
  const s = boS(),
    cl = (s && s.mq && s.mq.c) || '#ffcf1a',
    place = O.length + 2;
  const dess = () => {
    $('#bsc').innerHTML = boSvg(
      `${flR(0, 0, 360, 150, 0, '#cbd8e4')}${flR(0, 122, 360, 28, 0, '#8c98a8')}<g transform="translate(20,14)">${flR(0, 0, 236, 100, 10, '#fff', 'stroke="#aab2c2" stroke-width="2"')}${flR(8, 8, 150, 84, 5, '#39435c')}${flP('M236 24h40q14 0 20 14l18 34v28h-78z', '#fff', 'stroke="#aab2c2" stroke-width="2"')}${flP('M246 34h26q8 0 12 8l14 26h-52z', '#a9d3ea')}${flR(0, 66, 314, 10, 0, cl, 'opacity=".0"')}${flR(166, 30, 62, 40, 6, cl)}${flP('M200 34l-14 18h9l-5 14l17 -19h-9z', '#14204a')}${[52, 262].map(x => `${flC(x, 104, 17, '#1b2233')}${flC(x, 104, 7, '#8b93a3')}`).join('')}${[...C].map((_, i) => flR(13 + (i % 6) * 23.5, 66 - Math.floor(i / 6) * 25, 20, 22, 3, ['#d69a35', '#c2503f', '#3f8a63', '#2f6fb5', '#7a5aa6'][i % 5])).join('')}</g>`,
      360,
      150
    );
    boPa(
      `<p class="bo-cons">${boTx(J.cam.q || 'Tu ne reviendras pas au dépôt : prends *ce qu’il faut*, et rien de plus.')}</p><div class="bo-ca">${A.map((n, i) => `<button data-i="${i}" class="${C.has(i) ? 'on' : ''}">${esc(n)}</button>`).join('')}</div><button class="btn y bo-go" id="bgo"${C.size ? '' : ' disabled'}>Partir avec ${C.size} article${C.size > 1 ? 's' : ''}</button>`
    );
    $$('[data-i]').forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.i;
          if (C.has(i)) C.delete(i);
          else if (C.size >= place) return toast(`Le camion est plein : ${place} articles au plus`);
          else C.add(i);
          fxSound('tick');
          dess();
        })
    );
    $('#bgo').onclick = () => {
      const P = new Set([...C].map(i => A[i]));
      let ou = O.filter(o => !P.has(o[0]));
      const ra = s ? (s.veh === 'neuf' ? 1 : 0) + (boA('rayon') ? 1 : 0) : 0,
        sauve = ou.length > 0 && ra;
      if (sauve) ou = ou.slice(ra);
      const tr = [...P].filter(n => J.cam.ko.includes(n)).length;
      fxSound(ou.length ? 'ko' : 'ok');
      ou.forEach(o =>
        prFaute('pose', { p: 'Charger le camion', q: `Oublié : ${o[0].toLowerCase()}`, x: o[1] })
      );
      boPa(
        ou.length
          ? `<h2 class="bo-q">Sur place, il manque ${ou.length > 1 ? 'des choses' : 'quelque chose'}</h2>${ou.map(o => `<div class="bo-fb ko"><b>${esc(o[0])}</b><p>${boTx(o[1])}</p></div>`).join('')}<p class="bo-cons">Aller-retour chez le grossiste : tu perds ${ou.length > 1 ? 'une heure' : 'une demi-heure'}.</p><button class="btn y bo-go" id="bgo">Au travail</button>`
          : `<h2 class="bo-q">Rien n’a été oublié${sauve ? ' (merci le rangement)' : ''}.</h2><p class="bo-cons">${tr ? `${tr} article${tr > 1 ? 's' : ''} pour rien, mais ça ne coûte que de la place.` : 'Le camion est chargé au plus juste.'}</p><button class="btn y bo-go" id="bgo">Au travail</button>`
      );
      $('#bgo').onclick = () =>
        fin({
          n: Math.max(0.2, 1 - ou.length * 0.2 - tr * 0.04),
          h: Math.min(2, ou.length),
          x: ou.length ? ['Matériel oublié au dépôt.'] : []
        });
    };
  };
  dess();
}

/**
 * Poste : utiliser un atelier existant du cahier (câblage, tableau, plan de pose, gestes…).
 * lance(retour) l'ouvre. bump() y signale la réussite : BO_EX la retient.
 */
let BO_EX = null;
function boAtelier(J, lance, fin, o = {}) {
  const t0 = Date.now();
  BO_EX = { ok: null, xp: 0, n: 0 };
  const rev = () => {
    const E = BO_EX;
    BO_EX = null;
    if (E && E.ok) return fin({ n: o.note ? o.note() : Math.max(0.55, 1 - (E.n - 1) * 0.15), h: 0, x: [] });
    // revenu sans avoir réussi
    if (E && E.er) prFaute('cab', { p: o.t || 'Atelier', q: 'Les essais ne passaient pas', x: E.er });
    boCadre(J, { t: o.t || 'Atelier' });
    $('#bsc').remove();
    boPa(
      `<h2 class="bo-q">Ce n’est pas terminé</h2><p class="bo-cons">${esc(o.non || 'Le chantier attend cette étape.')}</p><button class="btn y bo-go" id="b1">Y retourner</button><button class="btn" id="b2">${Date.now() - t0 > 4000 ? 'Demander à un collègue de finir' : 'Passer cette étape'}</button><p class="bo-cons">Un collègue le fera, mais tu perds une heure et la qualité ne sera pas la tienne.</p>`
    );
    $('#b1').onclick = () => boAtelier(J, lance, fin, o);
    $('#b2').onclick = () => fin({ n: 0.35, h: 2, x: ['Une étape a été confiée à un collègue.'] });
  };
  go(() => lance(rev));
}

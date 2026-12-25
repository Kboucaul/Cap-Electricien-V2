/**
 * Étincelles : les pièces, dessinées une fois par taille, et le décor de la grille.
 *
 * etSprites(s) → { n[6], h, v, b, f, l, x[4], r, o, g, lueur } : des canvas de s × s pixels.
 * Six pièces ordinaires, reconnaissables à la forme autant qu'à la couleur.
 */
const ET_PI = [
  { n: 'ampoules', c: '#ffc21a', e: '#ffe07a' },
  { n: 'prises', c: '#2f86f6', e: '#9ccbff' },
  { n: 'couronnes de câble', c: '#ff6b2c', e: '#ffb58f' },
  { n: 'casques', c: '#25b35a', e: '#9df0bb' },
  { n: 'piles', c: '#9b4dff', e: '#d7b8ff' },
  { n: 'écrous', c: '#e63e6d', e: '#ffabc3' }
];
const ET_SPR = {};
function etSprites(s) {
  s = Math.round(s);
  if (ET_SPR[s]) return ET_SPR[s];
  for (const k in ET_SPR) if (Object.keys(ET_SPR).length > 3) delete ET_SPR[k];
  const fais = f => {
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const x = c.getContext('2d');
    x.scale(s / 100, s / 100);
    x.lineJoin = x.lineCap = 'round';
    f(x);
    return c;
  };
  const gr = (x, y0, y1, ...C) => {
    const g = x.createLinearGradient(0, y0, 0, y1);
    C.forEach((c, i) => g.addColorStop(i / (C.length - 1), c));
    return g;
  };
  const rr = (x, a, b, w, h, r) => (x.beginPath(), x.roundRect(a, b, w, h, r));
  const el = (x, a, b, w, h, r = 0) => (x.beginPath(), x.ellipse(a, b, w, h, r, 0, 6.283));
  /** Une forme : ombre portée, tranche foncée, dessus en dégradé, reflet. */
  const corps = (x, trace, clair, plein, fonce, bord) => {
    x.save();
    x.translate(0, 5);
    x.fillStyle = '#04081c55';
    trace();
    x.fill();
    x.restore();
    x.lineWidth = 6;
    x.strokeStyle = bord;
    trace();
    x.stroke();
    x.save();
    x.translate(0, 3.5);
    x.fillStyle = fonce;
    trace();
    x.fill();
    x.restore();
    x.save();
    trace();
    x.clip();
    x.fillStyle = gr(x, 10, 90, clair, plein, plein);
    x.fillRect(0, 0, 100, 93);
    x.restore();
  };
  const reflet = (x, a, b, w, h, r = -0.5, o = 0.75) => {
    x.fillStyle = `rgba(255,255,255,${o})`;
    el(x, a, b, w, h, r);
    x.fill();
  };
  const N = [];
  // ampoule
  N[0] = fais(x => {
    const T = () => {
      x.beginPath();
      x.arc(50, 41, 31, 0.72 * Math.PI, 0.28 * Math.PI);
      x.quadraticCurveTo(63, 74, 62, 78);
      x.lineTo(38, 78);
      x.quadraticCurveTo(37, 74, 31.8, 66);
      x.closePath();
    };
    corps(x, T, '#fff3a6', '#ffc414', '#d98a00', '#8a5200');
    x.fillStyle = gr(x, 74, 92, '#f3f6fc', '#8f9cbd');
    rr(x, 36, 74, 28, 8, 4);
    x.fill();
    rr(x, 39, 83, 22, 8, 4);
    x.fill();
    x.strokeStyle = '#4a567a';
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(37, 82.5);
    x.lineTo(63, 82.5);
    x.stroke();
    x.strokeStyle = '#b86a00';
    x.lineWidth = 4.5;
    x.beginPath();
    x.moveTo(43, 70);
    x.lineTo(40, 50);
    x.lineTo(46, 56);
    x.lineTo(50, 48);
    x.lineTo(54, 56);
    x.lineTo(60, 50);
    x.lineTo(57, 70);
    x.stroke();
    reflet(x, 35, 29, 11, 6, -0.8, 0.9);
  });
  // prise
  N[1] = fais(x => {
    corps(x, () => rr(x, 15, 15, 70, 70, 19), '#8cc4ff', '#2f86f6', '#1650b8', '#0b2a6e');
    x.fillStyle = '#1a5fd0';
    el(x, 50, 51, 27, 27);
    x.fill();
    x.fillStyle = '#e9f3ff';
    el(x, 50, 50, 24, 24);
    x.fill();
    x.fillStyle = '#123079';
    el(x, 40, 52, 5, 5);
    x.fill();
    el(x, 60, 52, 5, 5);
    x.fill();
    x.fillStyle = '#ffcf1a';
    el(x, 50, 37, 4, 4);
    x.fill();
    reflet(x, 30, 22, 11, 4, -0.2, 0.8);
  });
  // couronne de câble
  N[2] = fais(x => {
    const T = () => {
      x.beginPath();
      x.arc(50, 50, 37, 0, 6.283);
      x.arc(50, 50, 13, 6.283, 0, true);
    };
    corps(x, T, '#ffa36b', '#ff6224', '#c43a05', '#7a1f00');
    x.lineWidth = 2.6;
    for (const r of [19, 25, 31]) {
      x.strokeStyle = '#a83000';
      x.beginPath();
      x.arc(50, 50, r, 0, 6.283);
      x.stroke();
      x.strokeStyle = '#ffc7a3';
      x.lineWidth = 1.8;
      x.beginPath();
      x.arc(50, 49, r + 2.4, 3.5, 5.6);
      x.stroke();
      x.lineWidth = 2.6;
    }
    // les colliers
    for (const a of [0.6, 2.7, 4.8]) {
      x.save();
      x.translate(50, 50);
      x.rotate(a);
      x.fillStyle = '#fff4e8';
      rr(x, 12, -4.5, 27, 9, 3);
      x.fill();
      x.strokeStyle = '#7a1f00';
      x.lineWidth = 1.6;
      x.stroke();
      x.restore();
    }
  });
  // casque
  N[3] = fais(x => {
    const T = () => {
      x.beginPath();
      x.moveTo(12, 70);
      x.quadraticCurveTo(10, 62, 18, 61);
      x.bezierCurveTo(18, 32, 32, 18, 50, 18);
      x.bezierCurveTo(68, 18, 82, 32, 82, 61);
      x.quadraticCurveTo(90, 62, 88, 70);
      x.quadraticCurveTo(50, 84, 12, 70);
      x.closePath();
    };
    corps(x, T, '#8df0ae', '#25b35a', '#0d7a37', '#06421d');
    x.fillStyle = '#5fdc8b';
    x.beginPath();
    x.moveTo(42, 19);
    x.quadraticCurveTo(38, 40, 40, 62);
    x.lineTo(60, 62);
    x.quadraticCurveTo(62, 40, 58, 19);
    x.fill();
    x.fillStyle = '#128f45';
    x.beginPath();
    x.moveTo(12, 68);
    x.quadraticCurveTo(50, 80, 88, 68);
    x.quadraticCurveTo(89, 62, 82, 61);
    x.quadraticCurveTo(50, 70, 18, 61);
    x.quadraticCurveTo(11, 62, 12, 68);
    x.fill();
    x.fillStyle = '#fff';
    x.beginPath();
    x.moveTo(53, 33);
    x.lineTo(43, 48);
    x.lineTo(49, 48);
    x.lineTo(46, 58);
    x.lineTo(58, 43);
    x.lineTo(51, 43);
    x.closePath();
    x.fill();
    reflet(x, 29, 36, 4.5, 10, 0.4, 0.75);
  });
  // pile
  N[4] = fais(x => {
    x.fillStyle = '#2b0d63';
    rr(x, 38, 7, 24, 14, 5);
    x.fill();
    x.fillStyle = gr(x, 8, 20, '#ffffff', '#a6b0cc');
    rr(x, 41, 10, 18, 10, 4);
    x.fill();
    corps(x, () => rr(x, 26, 18, 48, 72, 13), '#c79bff', '#9446ff', '#5e1cc4', '#2b0d63');
    x.fillStyle = '#5b19c2';
    x.fillRect(26, 62, 48, 7);
    x.fillStyle = '#ffd23a';
    x.fillRect(26, 22, 48, 13);
    x.strokeStyle = '#fff';
    x.lineWidth = 6;
    x.beginPath();
    x.moveTo(50, 41);
    x.lineTo(50, 56);
    x.moveTo(42.5, 48.5);
    x.lineTo(57.5, 48.5);
    x.moveTo(43, 78);
    x.lineTo(57, 78);
    x.stroke();
    x.fillStyle = '#ffffff66';
    rr(x, 30, 22, 7, 62, 3.5);
    x.fill();
  });
  // écrou
  N[5] = fais(x => {
    const T = () => {
      x.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        x.lineTo(50 + 39 * Math.cos(a), 50 + 39 * Math.sin(a));
      }
      x.closePath();
      x.moveTo(64, 50);
      x.arc(50, 50, 14, 0, 6.283, true);
    };
    corps(x, T, '#ff9ab8', '#ee3f70', '#a3123f', '#5c0522');
    x.strokeStyle = '#ffd0de';
    x.lineWidth = 3;
    x.beginPath();
    x.arc(50, 49, 26, 3.4, 5.9);
    x.stroke();
    x.strokeStyle = '#a3123f';
    x.beginPath();
    x.arc(50, 51, 26, 0.3, 2.8);
    x.stroke();
    x.strokeStyle = '#5c0522';
    x.lineWidth = 2.4;
    for (const r of [15.5, 18.5]) {
      x.beginPath();
      x.arc(50, 50, r, 0, 6.283);
      x.stroke();
    }
  });

  /** Un éclair, centré. */
  const eclair = (x, k = 1, c = '#fff') => {
    x.fillStyle = c;
    x.beginPath();
    [
      [6, -34],
      [-20, 6],
      [-3, 6],
      [-8, 34],
      [21, -8],
      [3, -8]
    ].forEach(([a, b]) => x.lineTo(50 + a * k, 50 + b * k));
    x.closePath();
    x.fill();
  };
  // ligne : une fusée de courant, flèches des deux côtés
  const ligne = (x, haut) => {
    x.translate(50, 50);
    if (haut) x.rotate(Math.PI / 2);
    x.translate(-50, -50);
    const T = () => {
      x.beginPath();
      x.moveTo(6, 50);
      x.lineTo(26, 28);
      x.lineTo(74, 28);
      x.lineTo(94, 50);
      x.lineTo(74, 72);
      x.lineTo(26, 72);
      x.closePath();
    };
    x.lineWidth = 7;
    x.strokeStyle = '#07204d';
    T();
    x.stroke();
    x.fillStyle = gr(x, 28, 72, '#e9fbff', '#35c3ff', '#0b6fd6');
    T();
    x.fill();
    x.fillStyle = '#fff';
    for (const s of [1, -1]) {
      x.beginPath();
      x.moveTo(50 + s * 38, 50);
      x.lineTo(50 + s * 24, 37);
      x.lineTo(50 + s * 24, 63);
      x.closePath();
      x.fill();
    }
    x.fillStyle = '#07204d';
    el(x, 50, 50, 18, 18);
    x.fill();
    x.save();
    x.translate(50, 50);
    if (haut) x.rotate(-Math.PI / 2);
    x.translate(-50, -50);
    eclair(x, 0.4, '#ffe14a');
    x.restore();
  };
  const SP = {
    n: N,
    h: fais(x => ligne(x, false)),
    v: fais(x => ligne(x, true)),
    // court-circuit : un disjoncteur qui va sauter
    b: fais(x => {
      x.fillStyle = '#ff5a1f';
      x.beginPath();
      for (let i = 0; i < 24; i++) {
        const r = i % 2 ? 46 : 36,
          a = (i * Math.PI) / 12;
        x.lineTo(50 + r * Math.cos(a), 50 + r * Math.sin(a));
      }
      x.fill();
      x.fillStyle = '#ffd23a';
      x.beginPath();
      for (let i = 0; i < 24; i++) {
        const r = i % 2 ? 39 : 31,
          a = (i * Math.PI) / 12 + 0.13;
        x.lineTo(50 + r * Math.cos(a), 50 + r * Math.sin(a));
      }
      x.fill();
      corps(x, () => rr(x, 30, 16, 40, 68, 9), '#4a567f', '#27315a', '#10183a', '#060b22');
      x.fillStyle = '#e8edfa';
      rr(x, 35, 22, 30, 15, 4);
      x.fill();
      x.fillStyle = '#e53935';
      x.font = '800 13px Nunito, sans-serif';
      x.textAlign = 'center';
      x.fillText('C16', 50, 34);
      x.fillStyle = '#060b22';
      rr(x, 40, 42, 20, 26, 5);
      x.fill();
      x.fillStyle = gr(x, 52, 68, '#ff8a5c', '#d62a1c');
      rr(x, 42, 53, 16, 13, 4);
      x.fill();
    }),
    // foudre : une boule plasma
    f: fais(x => {
      const g = x.createRadialGradient(50, 50, 4, 50, 50, 46);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.28, '#ffb3ff');
      g.addColorStop(0.62, '#8a3dff');
      g.addColorStop(1, '#2a0a7a');
      x.fillStyle = '#04081c66';
      el(x, 50, 56, 41, 40);
      x.fill();
      x.fillStyle = g;
      el(x, 50, 50, 42, 42);
      x.fill();
      x.lineWidth = 3;
      x.strokeStyle = '#ffe9ff';
      ['#ffe14a', '#7ad7ff', '#8dffae', '#ff9ab8', '#ffc08f', '#ffffff'].forEach((c, i) => {
        x.save();
        x.translate(50, 50);
        x.rotate((i * Math.PI) / 3 + 0.2);
        x.strokeStyle = c;
        x.beginPath();
        x.moveTo(6, 0);
        x.lineTo(15, -5);
        x.lineTo(21, 4);
        x.lineTo(30, -3);
        x.lineTo(37, 2);
        x.stroke();
        x.restore();
      });
      x.lineWidth = 4;
      x.strokeStyle = '#1a0650';
      el(x, 50, 50, 42, 42);
      x.stroke();
      eclair(x, 0.62, '#fff');
      reflet(x, 32, 25, 12, 6, -0.7, 0.8);
    }),
    // luciole
    l: fais(x => {
      const g = x.createRadialGradient(50, 62, 2, 50, 62, 34);
      g.addColorStop(0, '#f6ffb0');
      g.addColorStop(1, '#c8ff3a00');
      x.fillStyle = g;
      x.fillRect(0, 0, 100, 100);
      x.fillStyle = '#d9f3ffe0';
      x.strokeStyle = '#5a86a8';
      x.lineWidth = 2.5;
      for (const s of [-1, 1]) {
        el(x, 50 + s * 23, 40, 20, 11, s * -0.45);
        x.fill();
        x.stroke();
      }
      corps(x, () => el(x, 50, 64, 15, 20), '#fdffb8', '#cfff3f', '#8fc400', '#3f5a00');
      x.strokeStyle = '#7da800';
      x.lineWidth = 3;
      for (const y of [61, 70]) {
        x.beginPath();
        x.moveTo(37, y);
        x.quadraticCurveTo(50, y + 5, 63, y);
        x.stroke();
      }
      x.fillStyle = '#2b2350';
      el(x, 50, 36, 16, 14);
      x.fill();
      x.strokeStyle = '#2b2350';
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(43, 25);
      x.quadraticCurveTo(40, 14, 33, 13);
      x.moveTo(57, 25);
      x.quadraticCurveTo(60, 14, 67, 13);
      x.stroke();
      x.fillStyle = '#fff';
      el(x, 44, 36, 5.5, 6);
      x.fill();
      el(x, 56, 36, 5.5, 6);
      x.fill();
      x.fillStyle = '#10143a';
      el(x, 45, 37, 2.6, 3.2);
      x.fill();
      el(x, 55, 37, 2.6, 3.2);
      x.fill();
    }),
    // plâtre, plus ou moins épais
    x: [1, 2, 3].map(n =>
      fais(x => {
        x.fillStyle = '#04081c55';
        rr(x, 5, 9, 90, 88, 12);
        x.fill();
        x.fillStyle = ['', '#b9ad98', '#a59a8c', '#8d8797'][n];
        rr(x, 4, 6, 92, 88, 12);
        x.fill();
        x.fillStyle = gr(
          x,
          4,
          88,
          ...['', ['#fffdf6', '#e6dcc8'], ['#f1ece2', '#cfc4b2'], ['#dcdbe8', '#b3b0c6']][n]
        );
        rr(x, 4, 4, 92, 84, 12);
        x.fill();
        x.fillStyle = '#ffffff90';
        rr(x, 10, 8, 80, 8, 4);
        x.fill();
        x.strokeStyle = '#8a7c66';
        x.lineWidth = 3;
        if (n === 1) {
          x.beginPath();
          x.moveTo(30, 6);
          x.lineTo(42, 28);
          x.lineTo(33, 44);
          x.lineTo(52, 60);
          x.lineTo(46, 86);
          x.moveTo(52, 60);
          x.lineTo(72, 52);
          x.lineTo(94, 58);
          x.moveTo(42, 28);
          x.lineTo(64, 24);
          x.stroke();
        } else {
          // les rangs de briques sous l'enduit
          x.strokeStyle = n === 2 ? '#a8957a' : '#8f8ba8';
          x.beginPath();
          for (const y of n === 2 ? [46] : [32, 60]) (x.moveTo(6, y), x.lineTo(94, y));
          if (n === 2)
            (x.moveTo(50, 6),
              x.lineTo(50, 46),
              x.moveTo(28, 46),
              x.lineTo(28, 86),
              x.moveTo(72, 46),
              x.lineTo(72, 86));
          else
            (x.moveTo(50, 6),
              x.lineTo(50, 32),
              x.moveTo(28, 32),
              x.lineTo(28, 60),
              x.moveTo(72, 32),
              x.lineTo(72, 60),
              x.moveTo(50, 60),
              x.lineTo(50, 86));
          x.stroke();
        }
      })
    ),
    // rouille
    r: fais(x => {
      const T = () => {
        x.beginPath();
        [
          [10, 20],
          [30, 6],
          [54, 9],
          [78, 5],
          [94, 24],
          [91, 50],
          [96, 76],
          [76, 94],
          [50, 90],
          [24, 95],
          [6, 76],
          [9, 48]
        ].forEach(([a, b]) => x.lineTo(a, b));
        x.closePath();
      };
      corps(x, T, '#d2743a', '#9c4a1f', '#5c2408', '#331205');
      for (let i = 0; i < 26; i++) {
        x.fillStyle = ['#e8995a', '#7a3512', '#c9652c', '#5c2408'][i % 4];
        el(x, 14 + ((i * 37) % 74), 14 + ((i * 53) % 74), 2 + (i % 4) * 1.6, 2 + (i % 3) * 1.5);
        x.fill();
      }
      x.fillStyle = '#fff';
      el(x, 37, 46, 8, 9);
      x.fill();
      el(x, 63, 46, 8, 9);
      x.fill();
      x.fillStyle = '#2a0f04';
      el(x, 39, 48, 3.8, 4.6);
      x.fill();
      el(x, 61, 48, 3.8, 4.6);
      x.fill();
      x.strokeStyle = '#2a0f04';
      x.lineWidth = 4;
      x.beginPath();
      x.moveTo(27, 34);
      x.lineTo(44, 38);
      x.moveTo(73, 34);
      x.lineTo(56, 38);
      x.moveTo(38, 70);
      x.quadraticCurveTo(50, 62, 62, 70);
      x.stroke();
    }),
    // caisse à outils
    o: fais(x => {
      x.strokeStyle = '#4b0d10';
      x.lineWidth = 9;
      x.beginPath();
      x.moveTo(34, 36);
      x.lineTo(34, 20);
      x.lineTo(66, 20);
      x.lineTo(66, 36);
      x.stroke();
      x.strokeStyle = '#c3cce2';
      x.lineWidth = 5;
      x.stroke();
      corps(x, () => rr(x, 9, 34, 82, 50, 10), '#ff8a7a', '#e2352c', '#9a1410', '#4b0d10');
      x.fillStyle = '#b81f18';
      x.fillRect(9, 51, 82, 6);
      x.fillStyle = '#ffd23a';
      rr(x, 41, 45, 18, 19, 4);
      x.fill();
      x.fillStyle = '#8a5200';
      rr(x, 46, 51, 8, 7, 2);
      x.fill();
      x.fillStyle = '#ffffff70';
      rr(x, 15, 38, 24, 5, 2.5);
      x.fill();
    }),
    // gaine annelée, par-dessus la pièce
    g: fais(x => {
      x.lineWidth = 11;
      x.strokeStyle = '#0a1230';
      rr(x, 9, 9, 82, 82, 24);
      x.stroke();
      x.lineWidth = 7;
      x.strokeStyle = '#8d9bbf';
      x.stroke();
      x.setLineDash([3, 6]);
      x.strokeStyle = '#3a4668';
      x.stroke();
      x.setLineDash([]);
      for (const y of [32, 68]) {
        x.lineWidth = 12;
        x.strokeStyle = '#0a1230';
        x.beginPath();
        x.moveTo(9, y);
        x.lineTo(91, y);
        x.stroke();
        x.lineWidth = 8;
        x.strokeStyle = '#8d9bbf';
        x.stroke();
        x.setLineDash([3, 6]);
        x.lineCap = 'butt';
        x.strokeStyle = '#3a4668';
        x.stroke();
        x.setLineDash([]);
        x.lineCap = 'round';
      }
    }),
    halo: fais(x => {
      const g = x.createRadialGradient(50, 50, 0, 50, 50, 50);
      g.addColorStop(0, '#ffffffff');
      g.addColorStop(0.25, '#ffffffaa');
      g.addColorStop(1, '#ffffff00');
      x.fillStyle = g;
      x.fillRect(0, 0, 100, 100);
    })
  };
  ET_SPR[s] = SP;
  return SP;
}

// Détail pas à pas du DS blanc d'électronique TD7 (polarisation du JFET).

// ---------------------------------------------------------------------------
// Petits outils SVG : circuits à fils droits (mêmes symboles que le sujet) et graphes.
// Dans les étiquettes, « R_{D} » donne un R italique avec D en indice.
// ---------------------------------------------------------------------------
const ACC = 'var(--acc)';
const SUN = 'var(--sun)';
const fmt = (s) => s.replace(/([A-Za-z]+)_\{([^}]*)\}/g, '<tspan font-style="italic">$1</tspan><tspan baseline-shift="sub" font-size="10">$2</tspan>');

function circuit(w, h, build) {
  const wires = [], extra = [], solid = [], texts = [];
  const n = (v) => +v.toFixed(1);
  const c = {
    wire(...p) { wires.push('M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')); return c; },
    raw(s) { extra.push(s); return c; },
    dot(x, y) { solid.push(`<circle cx="${x}" cy="${y}" r="2.8"/>`); return c; },
    term(x, y) { extra.push(`<circle cx="${x}" cy="${y}" r="3.5"/>`); return c; },
    text(x, y, s, anchor = 'start', color = '', size = 0) {
      texts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}"${color ? ` fill="${color}"` : ''}${size ? ` font-size="${size}"` : ''}>${fmt(s)}</text>`);
      return c;
    },
    gnd(x, y) { return c.wire([x - 11, y], [x + 11, y]).wire([x - 7, y + 5], [x + 7, y + 5]).wire([x - 3, y + 10], [x + 3, y + 10]); },
    rail(x, y, label, down = false) {
      wires.push(`M${x - 6} ${y}L${x + 6} ${y}L${x} ${y + (down ? 10 : -10)}Z`);
      return c.text(x + 13, y + (down ? 13 : -1), label);
    },
    res(x, y, o, name, val = '', side = 'r') {
      if (o === 'v') {
        extra.push(`<rect x="${x - 8}" y="${y - 20}" width="16" height="40"/>`);
        const tx = side === 'r' ? x + 15 : x - 15, a = side === 'r' ? 'start' : 'end';
        if (val) c.text(tx, y - 6, name, a).text(tx, y + 14, val, a); else c.text(tx, y + 4, name, a);
      } else {
        extra.push(`<rect x="${x - 20}" y="${y - 8}" width="40" height="16"/>`);
        c.text(x, y - 15, name, 'middle'); if (val) c.text(x, y + 24, val, 'middle');
      }
      return c;
    },
    bat(x, y, name) {
      c.wire([x - 6, y - 4], [x + 6, y - 4]).wire([x - 11, y + 4], [x + 11, y + 4]);
      return c.text(x - 17, y + 5, name, 'end').text(x + 16, y - 5, '−').text(x + 16, y + 15, '+');
    },
    jfet(xd, y, mir = false, pins = true) {
      const s = mir ? -1 : 1, xb = xd - 14 * s;
      extra.push(`<path d="M${xb} ${y - 15}L${xb} ${y + 15}" stroke-width="3"/>`);
      c.wire([xb, y - 9], [xd, y - 9], [xd, y - 24]).wire([xb, y + 9], [xd, y + 9], [xd, y + 24]).wire([xd - 40 * s, y], [xb - 3 * s, y]);
      solid.push(`<path d="M${xb - 2 * s} ${y}L${xb - 11 * s} ${y - 4.5}L${xb - 11 * s} ${y + 4.5}Z"/>`);
      if (pins) { const a = mir ? 'end' : 'start'; c.text(xd + 6 * s, y - 13, 'D', a, '', 11).text(xd + 6 * s, y + 21, 'S', a, '', 11).text(xd - 33 * s, y - 6, 'G', 'middle', '', 11); }
      return c;
    },
    /** Flèche de courant (bleu) posée sur un fil : dir = 'd' (vers le bas) ou 'r' (vers la droite). */
    cur(x, y, dir, label) {
      if (dir === 'd') { extra.push(`<path d="M${x - 4.5} ${y - 3}L${x} ${y + 3}L${x + 4.5} ${y - 3}" stroke="${ACC}"/>`); c.text(x - 11, y + 3, label, 'end', ACC); }
      else { extra.push(`<path d="M${x - 3} ${y - 4.5}L${x + 3} ${y}L${x - 3} ${y + 4.5}" stroke="${ACC}"/>`); c.text(x, y - 13, label, 'middle', ACC); }
      return c;
    },
    /** Flèche de tension (jaune) verticale en x, de y1 vers y2 (pointe en y2, côté potentiel le plus haut). */
    volt(x, y1, y2, label) {
      const s = y2 < y1 ? 1 : -1;
      extra.push(`<path d="M${x} ${y1}L${x} ${y2}M${x - 4.5} ${y2 + 7 * s}L${x} ${y2}L${x + 4.5} ${y2 + 7 * s}" stroke="${SUN}"/>`);
      return c.text(x + 8, (y1 + y2) / 2 + 4, label, 'start', SUN);
    },
  };
  build(c);
  return `<svg viewBox="0 0 ${w} ${h}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${wires.join('')}"/>${extra.join('')}</g><g fill="currentColor" stroke="none">${solid.join('')}</g><g fill="currentColor" font-size="13">${texts.join('')}</g></svg>`;
}

/** Graphe : renvoie les fonctions de placement et un assembleur. m = marges [gauche, droite, haut, bas]. */
function graph(w, h, xr, yr, m, build) {
  const lines = [], solid = [], texts = [];
  const r = (v) => +v.toFixed(1);
  const X = (v) => r(m[0] + ((v - xr[0]) / (xr[1] - xr[0])) * (w - m[0] - m[1]));
  const Y = (v) => r(h - m[3] - ((v - yr[0]) / (yr[1] - yr[0])) * (h - m[2] - m[3]));
  const g = {
    X, Y,
    /** Ligne brisée entre points [x, y] donnés en unités du graphe. */
    line(pts, color = '', dash = '', width = 0) {
      lines.push(`<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])} ${Y(p[1])}`).join('')}"${color ? ` stroke="${color}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${width ? ` stroke-width="${width}"` : ''}/>`);
      return g;
    },
    fn(f, a, b, color = '', dash = '') { const p = []; for (let i = 0; i <= 48; i++) { const x = a + ((b - a) * i) / 48; p.push([x, f(x)]); } return g.line(p, color, dash); },
    px(s) { lines.push(s); return g; },
    dot(x, y, color = '') { solid.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="4"${color ? ` fill="${color}"` : ''}/>`); return g; },
    ring(x, y, color = '') { lines.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="5"${color ? ` stroke="${color}"` : ''}/>`); return g; },
    text(px, py, s, anchor = 'start', color = '') { texts.push(`<text x="${r(px)}" y="${r(py)}" text-anchor="${anchor}"${color ? ` fill="${color}"` : ''}>${fmt(s)}</text>`); return g; },
    /** Axe horizontal en y = 0 de xa à xb (flèche à droite), axe vertical en x = x0 jusqu'à yb (flèche en haut). */
    axes(xa, xb, x0, yb, xl, yl) {
      const ax = X(xb) + 22, ay = Y(yb) - 10, y0 = Y(0), xo = X(x0);
      lines.push(`<path d="M${X(xa)} ${y0}L${ax} ${y0}M${ax - 6} ${y0 - 5}L${ax} ${y0}L${ax - 6} ${y0 + 5}M${xo} ${y0}L${xo} ${ay}M${xo - 5} ${ay + 6}L${xo} ${ay}L${xo + 5} ${ay + 6}"/>`);
      return g.text(ax + 6, y0 + 4, xl).text(xo + 9, ay + 6, yl);
    },
    xt(v, label) { lines.push(`<path d="M${X(v)} ${Y(0) - 4}L${X(v)} ${Y(0) + 4}"/>`); return g.text(X(v), Y(0) + 18, label, 'middle'); },
    yt(v, label, side = 'l', x0 = xr[0]) { lines.push(`<path d="M${X(x0) - 4} ${Y(v)}L${X(x0) + 4} ${Y(v)}"/>`); return g.text(X(x0) + (side === 'l' ? -8 : 9), Y(v) + 4, label, side === 'l' ? 'end' : 'start'); },
  };
  build(g);
  return `<svg viewBox="0 0 ${w} ${h}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${lines.join('')}</g><g fill="currentColor" stroke="none">${solid.join('')}</g><g fill="currentColor" font-size="13">${texts.join('')}</g></svg>`;
}

// ------------------------------- Exercice 1 -------------------------------
const G_TRANSFERT = graph(460, 290, [-4.5, 0], [0, 17.5], [40, 110, 24, 50], (g) => {
  g.axes(-4.5, 0, 0, 17.5, 'V_{GS} (V)', 'I_{D} (mA)');
  g.fn((v) => 16 * (1 + v / 4) ** 2, -4, 0, ACC);
  [[0, 16], [-1, 9], [-2, 4], [-3, 1]].forEach(([v, i]) => {
    if (v) g.line([[v, 0], [v, i], [0, i]], '', '3 4', 1).xt(v, `−${-v}`);
    g.dot(v, i).yt(i, i === 16 ? '16 = I_{DSS}' : `${i}`, 'r', 0);
  });
  g.dot(-4, 0).xt(-4, '−4').text(g.X(-4), g.Y(0) + 34, 'V_{GS,off}', 'middle').xt(0, '0');
});

const C_SOURCE = circuit(440, 285, (c) => {
  c.rail(260, 34, 'V_{DD} = 14 V').wire([260, 34], [260, 54]).res(260, 74, 'v', 'R_{D}', '2 kΩ').wire([260, 94], [260, 126]);
  c.jfet(260, 150).wire([260, 174], [260, 250]).cur(260, 111, 'd', 'I_{D}');
  c.wire([220, 150], [150, 150], [150, 162]).res(150, 182, 'v', 'R_{G}', '1 MΩ', 'l').wire([150, 202], [150, 221]).bat(150, 225, 'E = 2 V').wire([150, 229], [150, 250], [260, 250]);
  c.dot(260, 250).wire([260, 250], [260, 260]).gnd(260, 260);
  c.cur(188, 150, 'r', 'I_{G} = 0').text(140, 154, 'V_{G} = −2 V', 'end', SUN).text(166, 187, 'tension nulle', 'start', SUN).text(272, 215, 'V_{S} = 0 (masse)', 'start', SUN);
});

const sortie = (deux) => graph(480, 280, [0, 16], [0, 8.5], [56, 74, 24, 40], (g) => {
  g.axes(0, 16, 0, 8.5, 'V_{DS} (V)', 'I_{D} (mA)');
  g.fn((x) => 4 * (x - (x * x) / 4), 0, 2).line([[2, 4], [15.5, 4]]);
  g.line([[2, 0], [2, 4]], '', '3 4', 1).xt(2, '2').xt(14, '14').yt(4, '4').yt(7, '7');
  g.line([[0, 7], [14, 0]], ACC);
  g.text(g.X(10.6), g.Y(4) - 9, 'V_{GS} = −2 V');
  if (deux) {
    g.line([[0, 14 / 3], [14, 0]], SUN).ring(2, 4, SUN);
    g.text(g.X(0.9), g.Y(7.3), 'R_{D} = 2 kΩ', 'start', ACC).text(g.X(2.6), g.Y(0.9), 'R_{D} = 3 kΩ : limite', 'start', SUN);
    g.dot(6, 4, ACC).xt(6, '6');
  } else {
    g.line([[6, 0], [6, 4]], '', '3 4', 1).xt(6, '6').dot(6, 4, SUN).text(g.X(6) + 9, g.Y(4) - 9, 'Q', 'start', SUN);
    g.text(g.X(1.6), g.Y(7.3), 'droite de charge', 'start', ACC);
  }
});
const G_CHARGE = sortie(false);
const G_LIMITE = sortie(true);

// ------------------------------- Exercice 2 -------------------------------
const auto = (num) => circuit(num ? 480 : 440, 315, (c) => {
  c.rail(260, 34, 'V_{DD} = 18 V').wire([260, 34], [260, 54]).res(260, 74, 'v', 'R_{D}', '2 kΩ').wire([260, 94], [260, 126]);
  c.jfet(260, 150).wire([260, 174], [260, 196]).res(260, 216, 'v', 'R_{S}', '1 kΩ').wire([260, 236], [260, 280]);
  c.wire([220, 150], [150, 150], [150, 196]).res(150, 216, 'v', 'R_{G}', '1 MΩ', 'l').wire([150, 236], [150, 280], [260, 280]);
  c.dot(260, 280).wire([260, 280], [260, 290]).gnd(260, 290);
  if (num) {
    c.cur(260, 111, 'd', '3 mA').cur(260, 258, 'd', '3 mA');
    c.text(140, 154, 'V_{G} = 0 V', 'end', SUN).text(292, 118, 'V_{D} = 12 V', 'start', SUN).text(292, 191, 'V_{S} = 3 V', 'start', SUN);
    c.volt(392, 188, 116, 'V_{DS} = 9 V');
  } else {
    c.cur(260, 111, 'd', 'I_{D}').cur(260, 258, 'd', 'I_{S} = I_{D}').cur(188, 150, 'r', 'I_{G} = 0');
    c.text(140, 154, 'V_{G} = 0', 'end', SUN).text(292, 191, 'V_{S} = R_{S} I_{D}', 'start', SUN);
  }
});
const C_AUTO = auto(false);
const C_AUTO_NUM = auto(true);

const G_AUTO = graph(460, 300, [-13.5, 0], [0, 14.5], [30, 120, 24, 40], (g) => {
  g.axes(-13.5, 0, 0, 14.5, 'V_{GS} (V)', 'I_{D} (mA)');
  const f = (v) => 12 * (1 + v / 6) ** 2;
  g.fn(f, -6, 0).fn(f, -12.5, -6, '', '5 4').line([[0, 0], [-13.3, 13.3]], ACC);
  g.xt(-12, '−12').xt(-6, '−6').xt(-3, '−3').yt(3, '3', 'r', 0).yt(12, '12 = I_{DSS}', 'r', 0);
  g.dot(-3, 3, SUN).ring(-12, 12).text(g.X(-3), g.Y(3) - 16, 'Q', 'middle', SUN);
  g.text(g.X(-11.5), g.Y(13.4), 'racine rejetée').text(g.X(-9.9), g.Y(10.6), 'droite : I_{D} = −V_{GS} / R_{S}', 'start', ACC);
  g.text(g.X(-1.7), g.Y(7.9), 'loi du JFET', 'end').text(g.X(-10.2), g.Y(1.1), 'bloqué', 'middle');
});

// ------------------------------- Exercice 3 -------------------------------
const C_DIVISEUR = circuit(400, 290, (c) => {
  c.rail(150, 40, 'V_{DD} = 15 V').wire([150, 40], [150, 72]).res(150, 92, 'v', 'R_{1}', '400 kΩ', 'l').wire([150, 112], [150, 192]).dot(150, 150);
  c.wire([150, 150], [250, 150]).cur(200, 150, 'r', 'I_{G} = 0').text(258, 154, 'grille : V_{G} = 3 V', 'start', SUN);
  c.res(150, 212, 'v', 'R_{2}', '100 kΩ', 'l').wire([150, 232], [150, 258]).gnd(150, 258);
  c.cur(150, 58, 'd', 'I_{p}').cur(150, 174, 'd', 'I_{p}');
});

const pont = (o) => circuit(500, 325, (c) => {
  c.wire([150, 56], [280, 56]).dot(215, 56).wire([215, 56], [215, 44]).rail(215, 44, 'V_{DD} = 15 V');
  c.wire([150, 56], [150, 72]).res(150, 92, 'v', 'R_{1}', o.r1, 'l').wire([150, 112], [150, 192]).dot(150, 150).wire([150, 150], [240, 150]);
  c.res(150, 212, 'v', 'R_{2}', o.r2, 'l').wire([150, 232], [150, 286], [280, 286]);
  c.wire([280, 56], [280, 68]).res(280, 88, 'v', 'R_{D}', o.rd).wire([280, 108], [280, 126]);
  c.jfet(280, 150).wire([280, 174], [280, 196]).res(280, 216, 'v', 'R_{S}', o.rs).wire([280, 236], [280, 286]);
  c.dot(215, 286).wire([215, 286], [215, 296]).gnd(215, 296);
  c.cur(280, 262, 'd', o.id);
  c.text(193, 140, `V_{G} = ${o.vg} V`, 'middle', SUN).text(350, 124, `V_{D} = ${o.vd} V`, 'start', SUN).text(350, 191, `V_{S} = ${o.vs} V`, 'start', SUN);
  c.raw(`<path d="M290 120L344 120M290 187L344 187" stroke="${SUN}" stroke-dasharray="3 4" stroke-width="1"/>`);
  c.volt(432, 190, 118, '').text(440, 150, 'V_{DS}', 'start', SUN).text(440, 168, `= ${o.vds} V`, 'start', SUN);
});
const C_PONT_NUM = pont({ r1: '400 kΩ', r2: '100 kΩ', rd: '1,5 kΩ', rs: '1 kΩ', id: '4 mA', vg: 3, vd: 9, vs: 4, vds: 5 });
const C_PONT_CONC = pont({ r1: '560 kΩ', r2: '40 kΩ', rd: '6 kΩ', rs: '3 kΩ', id: '1 mA', vg: 1, vd: 9, vs: 3, vds: 6 });

const G_PONT = graph(460, 300, [-7.2, 0], [0, 11], [30, 120, 24, 40], (g) => {
  g.axes(-7.2, 0, 0, 11, 'V_{GS} (V)', 'I_{D} (mA)');
  const f = (v) => (3 + v) ** 2;
  g.fn(f, -3, 0).fn(f, -6.3, -3, '', '5 4').line([[0, 3], [-7.2, 10.2]], ACC);
  g.xt(-6, '−6').xt(-3, '−3').xt(-1, '−1').yt(3, '3', 'r', 0).yt(4, '4', 'r', 0).yt(9, '9 = I_{DSS}', 'r', 0);
  g.line([[-1, 0], [-1, 4], [0, 4]], '', '3 4', 1);
  g.dot(-1, 4, SUN).ring(-6, 9).text(g.X(-1.25), g.Y(4) - 12, 'Q', 'middle', SUN);
  g.text(g.X(-5.75), g.Y(10.1), 'racine rejetée');
  g.text(g.X(-7.1), g.Y(2.1), 'droite (maille)', 'start', ACC).text(g.X(-7.1), g.Y(1.0), 'parabole (JFET)');
});

// ------------------------------- Exercice 4 -------------------------------
const C_ATT = circuit(460, 200, (c) => {
  c.term(100, 60).wire([103.5, 60], [160, 60]).res(180, 60, 'h', 'R_{} = 300 Ω').wire([200, 60], [356.5, 60]).term(360, 60).dot(280, 60);
  c.wire([280, 60], [280, 86]).res(280, 106, 'v', 'r_{DS}', '', 'l').wire([280, 126], [280, 158]).gnd(280, 158);
  c.text(90, 64, 'u_{e}', 'end').cur(240, 60, 'r', 'i_{}').cur(280, 144, 'd', 'i_{}');
  c.cur(325, 60, 'r', '0').volt(372, 156, 70, 'u_{s}');
});

// ------------------------------- Exercice 5 -------------------------------
const C_PAIRE = circuit(520, 335, (c) => {
  c.rail(200, 34, 'V_{DD} = 9 V').wire([200, 34], [200, 54]).res(200, 74, 'v', 'R_{D1}', '3 kΩ', 'l').wire([200, 94], [200, 126]);
  c.rail(320, 34, 'V_{DD} = 9 V').wire([320, 34], [320, 54]).res(320, 74, 'v', 'R_{D2}', '3 kΩ').wire([320, 94], [320, 126]);
  c.jfet(200, 150, false, false).jfet(320, 150, true, false).text(210, 155, 'T_{1}').text(310, 155, 'T_{2}', 'end');
  c.wire([200, 174], [200, 204], [320, 204], [320, 174]).dot(260, 204).text(260, 195, 'V_{S} = +1 V', 'middle', SUN);
  c.wire([260, 204], [260, 222]).res(260, 242, 'v', 'R_{}', '', 'l').wire([260, 262], [260, 296]).cur(260, 280, 'd', '2 mA').rail(260, 296, 'V_{EE} = −9 V', true);
  c.wire([160, 150], [120, 150], [120, 176]).gnd(120, 176).text(120, 140, 'V_{G} = 0', 'middle', SUN);
  c.wire([360, 150], [400, 150], [400, 176]).gnd(400, 176).text(400, 140, 'V_{G} = 0', 'middle', SUN);
  c.cur(200, 111, 'd', '1 mA').cur(320, 111, 'd', '1 mA').cur(200, 190, 'd', '1 mA').cur(320, 190, 'd', '');
  c.volt(300, 288, 212, 'V_{S} − V_{EE} = 10 V');
});

const ECHELLE = (() => {
  const Y = (v) => 150 - 14 * v;
  const lvl = (v, val, name) => `<path d="M150 ${Y(v)}L250 ${Y(v)}"/>` ;
  const rows = [[9, '+9 V', 'V_{DD}'], [6, '+6 V', 'drains'], [1, '+1 V', 'point S'], [0, '0 V', ''], [-9, '−9 V', 'V_{EE}']];
  const gap = (a, b, x) => `<path d="M${x} ${Y(a) + 3}L${x} ${Y(b) - 3}M${x - 4} ${Y(a) + 9}L${x} ${Y(a) + 3}L${x + 4} ${Y(a) + 9}M${x - 4} ${Y(b) - 9}L${x} ${Y(b) - 3}L${x + 4} ${Y(b) - 9}" stroke="${SUN}"/>`;
  const t = (x, y, s, a = 'start', col = '') => `<text x="${x}" y="${y}" text-anchor="${a}"${col ? ` fill="${col}"` : ''}>${fmt(s)}</text>`;
  return `<svg viewBox="0 0 560 300"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${rows.map((r) => lvl(r[0])).join('')}${gap(9, 6, 335)}${gap(6, 1, 335)}${gap(1, -9, 335)}</g><g fill="currentColor" font-size="13">${rows.map((r) => t(140, Y(r[0]) + 4, r[1], 'end') + t(258, Y(r[0]) + 4, r[2])).join('')}${t(140, Y(0) + 18, '(grilles, masse)', 'end')}${t(345, Y(7.5) + 4, 'R_{D} I_{D} = 3 V', 'start', SUN)}${t(345, Y(3.5) + 4, 'V_{DS} = 5 V', 'start', SUN)}${t(345, Y(-4) + 4, 'tension aux bornes de R_{} : 10 V', 'start', SUN)}</g></svg>`;
})();

export default {
  'elec-td7': {
    // ======================= Exercice 1 : grille polarisée par une source =======================
    '0.0': [
      { t: String.raw`Ce qu'on te demande : appliquer cinq fois la même loi`,
        b: [
          { p: String.raw`Tu as la loi du JFET en zone active (modèle de Shockley du cours) et deux constantes : $I_{DSS} = 16\ \mathrm{mA}$ et $V_{GS,off} = -4\ \mathrm{V}$. Il suffit de remplacer $V_{GS}$ par chaque valeur. Pour aller vite sans calculatrice, simplifie d'abord la parenthèse une fois pour toutes.` },
        ] },
      { t: String.raw`Simplifier la parenthèse avant de calculer`,
        b: [
          { f: String.raw`\frac{V_{GS}}{V_{GS,off}} = \frac{V_{GS}}{-4} = -\frac{V_{GS}}{4}`, n: String.raw`Diviser par $-4$, c'est diviser par 4 et changer le signe.` },
          { f: String.raw`1 - \frac{V_{GS}}{V_{GS,off}} = 1 - \left(-\frac{V_{GS}}{4}\right) = 1 + \frac{V_{GS}}{4}`, n: String.raw`Les deux signes moins se compensent. Avec $V_{GS}$ en volts.` },
          { f: String.raw`I_D = 16\left(1 + \frac{V_{GS}}{4}\right)^2\ \mathrm{mA}` },
        ] },
      { t: String.raw`Les cinq valeurs, une par ligne`,
        b: [
          { p: String.raw`Pour chaque valeur : la parenthèse, son carré, puis le produit par 16.` },
          { list: [
            String.raw`$V_{GS} = 0$ : parenthèse $1 + 0 = 1$, carré $1$, donc $I_D = 16 \times 1 = 16\ \mathrm{mA}$.`,
            String.raw`$V_{GS} = -1\ \mathrm{V}$ : parenthèse $1 - \frac{1}{4} = \frac{3}{4}$, carré $\frac{9}{16}$, donc $I_D = 16 \times \frac{9}{16} = 9\ \mathrm{mA}$.`,
            String.raw`$V_{GS} = -2\ \mathrm{V}$ : parenthèse $1 - \frac{2}{4} = \frac{1}{2}$, carré $\frac{1}{4}$, donc $I_D = \frac{16}{4} = 4\ \mathrm{mA}$.`,
            String.raw`$V_{GS} = -3\ \mathrm{V}$ : parenthèse $1 - \frac{3}{4} = \frac{1}{4}$, carré $\frac{1}{16}$, donc $I_D = \frac{16}{16} = 1\ \mathrm{mA}$.`,
            String.raw`$V_{GS} = -4\ \mathrm{V}$ : parenthèse $1 - \frac{4}{4} = 0$, donc $I_D = 0$.`,
          ] },
          { svg: G_TRANSFERT, cap: String.raw`Caractéristique de transfert : les cinq points sont sur un arc de parabole, de sommet $V_{GS,off}$.` },
        ] },
      { t: String.raw`Lire les deux extrêmes, et contrôler`,
        b: [
          { list: [
            String.raw`$V_{GS} = 0$ : la jonction grille-canal n'est pas polarisée en inverse, les zones désertées sont minces, le canal est le plus large possible. Le courant est maximal : c'est la définition de $I_{DSS}$.`,
            String.raw`$V_{GS} = V_{GS,off}$ : les zones désertées se rejoignent, le canal est fermé. $I_D = 0$ : le transistor est bloqué.`,
          ] },
          { p: String.raw`Contrôle : toutes les valeurs sont entre 0 et $I_{DSS}$, et elles décroissent quand $V_{GS}$ devient plus négatif. C'est ce qu'on attend.` },
          { warn: String.raw`Si tu écris $1 - \frac{V_{GS}}{4}$ (signe oublié), tu trouves $25\ \mathrm{mA}$ pour $V_{GS} = -1\ \mathrm{V}$ : plus que $I_{DSS}$, donc impossible. Ce contrôle détecte l'erreur de signe tout de suite.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`Règle d'or du FET : le courant de grille est nul`,
        b: [
          { p: String.raw`Pour un JFET canal N, la grille (zone P) et le canal (zone N) forment une jonction PN. La source $E$ met la grille à un potentiel plus bas que la source du transistor : la jonction est polarisée en inverse, comme une diode bloquée. Donc $I_G \approx 0$.` },
          { p: String.raw`Or $R_G$ est en série avec la grille : le courant dans $R_G$ est $I_G$, il est nul.` },
        ] },
      { t: String.raw`Conséquence : aucune tension aux bornes de $R_G$`,
        b: [
          { f: String.raw`U_{R_G} = R_G\,I_G = 10^{6} \times 0 = 0\ \mathrm{V}`, n: String.raw`Loi d'Ohm. La valeur de $R_G$ ne compte pas : même $1\ \mathrm{M\Omega}$ multiplié par zéro donne zéro.` },
          { p: String.raw`Les deux bornes de $R_G$ sont donc au même potentiel : la grille est au potentiel de la borne moins de la source $E$. La borne plus de $E$ est à la masse ($0\ \mathrm{V}$), donc la borne moins est $2\ \mathrm{V}$ plus bas : $V_G = -E = -2\ \mathrm{V}$.` },
          { svg: C_SOURCE, cap: String.raw`En jaune, les potentiels par rapport à la masse. Pas de courant dans $R_G$, donc pas de chute de tension : la grille est à $-2\ \mathrm{V}$.` },
        ] },
      { t: String.raw`$V_{GS}$ : une différence de deux potentiels`,
        b: [
          { p: String.raw`Rappel du cours : $V_{GS} = V_G - V_S$. Ici la source du transistor est reliée directement à la masse, donc $V_S = 0$.` },
          { f: String.raw`V_{GS} = V_G - V_S = -2 - 0 = -2\ \mathrm{V}` },
          { p: String.raw`Contrôle : $V_{GS}$ est entre $V_{GS,off} = -4\ \mathrm{V}$ et 0, le transistor conduit.` },
        ] },
      { t: String.raw`$I_D$ par la loi du JFET`,
        b: [
          { f: String.raw`\frac{V_{GS}}{V_{GS,off}} = \frac{-2}{-4} = \frac{1}{2}`, n: String.raw`Deux nombres négatifs : rapport positif.` },
          { f: String.raw`I_D = 16\left(1 - \frac{1}{2}\right)^2 = 16 \times \left(\frac{1}{2}\right)^2 = 16 \times \frac{1}{4} = 4\ \mathrm{mA}` },
          { p: String.raw`C'est la valeur déjà trouvée à la question précédente pour $V_{GS} = -2\ \mathrm{V}$. Cette loi suppose la zone à courant constant : on le vérifie à la question suivante.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Outil : la maille de drain`,
        b: [
          { p: String.raw`Tu connais $I_D$. Pour avoir $V_{DS}$, il faut une maille qui contient le transistor entre drain et source : pars de $V_{DD}$, descends par $R_D$, traverse le transistor du drain à la source, et tu arrives à la masse. C'est la troisième équation de base du cours (droite de charge), ici sans $R_S$.` },
        ] },
      { t: String.raw`Écrire la maille, puis isoler $V_{DS}$`,
        b: [
          { f: String.raw`V_{DD} = R_D\,I_D + V_{DS}`, n: String.raw`La tension d'alimentation se partage entre la résistance et le transistor.` },
          { f: String.raw`V_{DS} = V_{DD} - R_D\,I_D` },
          { f: String.raw`V_{DS} = 14 - 2 \times 4 = 14 - 8 = 6\ \mathrm{V}`, n: String.raw`$2\ \mathrm{k\Omega} \times 4\ \mathrm{mA} = 2 \cdot 10^{3} \times 4 \cdot 10^{-3} = 8\ \mathrm{V}$ : les puissances de dix se compensent, kilo-ohms fois milliampères donnent des volts.` },
        ] },
      { t: String.raw`La condition de zone à courant constant`,
        b: [
          { p: String.raw`L'énoncé la rappelle : il faut $V_{DS} \ge V_{GS} - V_{GS,off}$. C'est la tension à partir de laquelle le canal est pincé et le courant ne monte plus. Pour $V_{GS} = 0$, on retrouve $V_P = |V_{GS,off}|$ du cours.` },
          { f: String.raw`V_{GS} - V_{GS,off} = -2 - (-4) = -2 + 4 = 2\ \mathrm{V}` },
          { p: String.raw`On compare : $V_{DS} = 6\ \mathrm{V}$ est plus grand que $2\ \mathrm{V}$. Le transistor est bien en zone à courant constant, donc la loi utilisée pour trouver $4\ \mathrm{mA}$ était légitime.` },
        ] },
      { t: String.raw`Voir le résultat sur la caractéristique de sortie`,
        b: [
          { svg: G_CHARGE, cap: String.raw`Courbe du transistor pour $V_{GS} = -2\ \mathrm{V}$ (montée ohmique jusqu'à $2\ \mathrm{V}$, puis plateau à $4\ \mathrm{mA}$) et droite de charge $I_D = \frac{V_{DD} - V_{DS}}{R_D}$. Le point de repos Q est sur le plateau.` },
          { p: String.raw`La droite de charge coupe les axes en $V_{DS} = V_{DD} = 14\ \mathrm{V}$ (courant nul) et en $I_D = \frac{V_{DD}}{R_D} = \frac{14}{2} = 7\ \mathrm{mA}$ (tension nulle). Le point Q est à droite de la limite $2\ \mathrm{V}$ : zone à courant constant.` },
        ] },
    ],
    '0.3': [
      { t: String.raw`Qu'est-ce qui change quand $R_D$ augmente ?`,
        b: [
          { p: String.raw`$V_{GS}$ est fixé par la source $E$ : il reste à $-2\ \mathrm{V}$. Tant que le transistor est en zone à courant constant, $I_D$ ne dépend que de $V_{GS}$ : il reste à $4\ \mathrm{mA}$, quelle que soit $R_D$.` },
          { p: String.raw`Ce qui change, c'est la chute de tension $R_D\,I_D$ : elle augmente, donc $V_{DS} = V_{DD} - R_D\,I_D$ diminue. La limite est atteinte quand $V_{DS}$ descend à $V_{GS} - V_{GS,off} = 2\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Écrire la condition et isoler $R_D$`,
        b: [
          { f: String.raw`V_{DS} \ge 2 \iff 14 - 4\,R_D \ge 2`, n: String.raw`$R_D$ en kilo-ohms, $I_D = 4\ \mathrm{mA}$.` },
          { f: String.raw`14 - 2 \ge 4\,R_D \iff 12 \ge 4\,R_D`, n: String.raw`On passe $4\,R_D$ à droite et 2 à gauche.` },
          { f: String.raw`R_D \le \frac{12}{4} = 3\ \mathrm{k\Omega}`, n: String.raw`On divise par 4, positif : le sens de l'inégalité ne change pas.` },
        ] },
      { t: String.raw`Sur le graphe : la droite de charge pivote`,
        b: [
          { svg: G_LIMITE, cap: String.raw`Quand $R_D$ augmente, la droite de charge pivote autour du point $(14\ \mathrm{V},\ 0)$ et s'aplatit. Pour $R_D = 3\ \mathrm{k\Omega}$, elle passe juste par le coude de la caractéristique.` },
        ] },
      { t: String.raw`Contrôle à la limite, et au-delà`,
        b: [
          { p: String.raw`Pour $R_D = 3\ \mathrm{k\Omega}$ : $V_{DS} = 14 - 3 \times 4 = 2\ \mathrm{V}$, exactement la limite.` },
          { p: String.raw`Au-delà, la droite coupe la caractéristique dans sa partie montante : le transistor est en zone ohmique, le courant est inférieur à $4\ \mathrm{mA}$ et la loi quadratique ne s'applique plus.` },
        ] },
    ],
    '0.4': [
      { t: String.raw`Nouveau $V_{GS}$, donc nouveau $I_D$`,
        b: [
          { p: String.raw`La source $E$ est remplacée par un fil : $R_G$ relie la grille à la masse. Comme $I_G = 0$, la tension aux bornes de $R_G$ est toujours nulle, donc $V_G = 0$. La source est à la masse : $V_S = 0$.` },
          { f: String.raw`V_{GS} = 0 - 0 = 0 \quad\Longrightarrow\quad I_D = I_{DSS} = 16\ \mathrm{mA}`, n: String.raw`À $V_{GS} = 0$, la parenthèse de la loi vaut 1.` },
        ] },
      { t: String.raw`La tension $V_{DS}$ minimale`,
        b: [
          { f: String.raw`V_{DS} \ge V_{GS} - V_{GS,off} = 0 - (-4) = 4\ \mathrm{V}`, n: String.raw`C'est la tension de pincement $V_P = |V_{GS,off}|$ du cours.` },
        ] },
      { t: String.raw`Remonter à $V_{DD}$ par la maille de drain`,
        b: [
          { f: String.raw`V_{DD} = R_D\,I_D + V_{DS}`, n: String.raw`Même maille qu'avant. Le premier terme est fixé, le second doit valoir au moins $4\ \mathrm{V}$.` },
          { f: String.raw`R_D\,I_D = 0{,}5 \times 16 = 8\ \mathrm{V}`, n: String.raw`$500\ \Omega = 0{,}5\ \mathrm{k\Omega}$, et la moitié de 16 vaut 8.` },
          { f: String.raw`V_{DD} \ge 8 + 4 = 12\ \mathrm{V}` },
          { p: String.raw`Contrôle : avec $V_{DD} = 12\ \mathrm{V}$, on a $V_{DS} = 12 - 8 = 4\ \mathrm{V}$, pile la limite.` },
        ] },
    ],
    // ======================= Exercice 2 : autopolarisation =======================
    '1.0': [
      { t: String.raw`Le potentiel de grille : $I_G = 0$`,
        b: [
          { p: String.raw`Rappel : $V_{GS} = V_G - V_S$. On cherche donc les deux potentiels par rapport à la masse.` },
          { p: String.raw`Grille : $R_G$ relie la grille à la masse et elle est parcourue par $I_G = 0$. Tension à ses bornes : $R_G\,I_G = 0$. Donc $V_G = 0$, même avec $R_G = 1\ \mathrm{M\Omega}$.` },
        ] },
      { t: String.raw`Le potentiel de source : le courant $I_D$ traverse $R_S$`,
        b: [
          { p: String.raw`Seconde règle d'or : rien ne sort par la grille, donc tout le courant qui entre par le drain ressort par la source : $I_S = I_D$. Ce courant descend dans $R_S$ vers la masse.` },
          { f: String.raw`V_S = R_S\,I_S = R_S\,I_D`, n: String.raw`Loi d'Ohm : le bas de $R_S$ est à $0\ \mathrm{V}$, le haut est à $R_S\,I_D$ au-dessus.` },
          { svg: C_AUTO, cap: String.raw`Aucun courant dans $R_G$ : la grille reste à $0\ \mathrm{V}$. Le courant $I_D$ dans $R_S$ remonte la source à $R_S\,I_D$.` },
        ] },
      { t: String.raw`La différence`,
        b: [
          { f: String.raw`V_{GS} = V_G - V_S = 0 - R_S\,I_D = -R_S\,I_D` },
          { p: String.raw`Contrôle du signe : $R_S$ et $I_D$ sont positifs, donc $V_{GS}$ est négatif. C'est bien ce qu'il faut pour un JFET canal N, et c'est tout l'intérêt de $R_S$ : pas besoin de source négative.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`Choisir les unités : volts, milliampères, kilo-ohms`,
        b: [
          { p: String.raw`Avec $I_D$ en mA et $R_S$ en $\mathrm{k\Omega}$, le produit est en volts. Ici $R_S = 1\ \mathrm{k\Omega}$, donc :` },
          { f: String.raw`V_{GS} = -R_S\,I_D = -1 \times I_D = -I_D`, n: String.raw`$V_{GS}$ en volts, $I_D$ en milliampères.` },
          { p: String.raw`Deux équations, deux inconnues ($V_{GS}$ et $I_D$) : on reporte la première dans la loi du JFET pour ne garder que $I_D$.` },
        ] },
      { t: String.raw`Le rapport $\frac{V_{GS}}{V_{GS,off}}$, avec le bon signe`,
        b: [
          { f: String.raw`\frac{V_{GS}}{V_{GS,off}} = \frac{-I_D}{-6} = +\frac{I_D}{6}` },
          { f: String.raw`I_D = 12\left(1 - \frac{I_D}{6}\right)^2` },
          { warn: String.raw`Les deux signes moins se simplifient. La parenthèse est $1 - \frac{I_D}{6}$ : elle diminue quand le courant augmente. Écrire $1 + \frac{I_D}{6}$ est l'erreur classique.` },
        ] },
      { t: String.raw`Développer le carré`,
        b: [
          { f: String.raw`\left(1 - \frac{I_D}{6}\right)^2 = 1 - 2 \times \frac{I_D}{6} + \frac{I_D^2}{36} = 1 - \frac{I_D}{3} + \frac{I_D^2}{36}`, n: String.raw`Identité $(a - b)^2 = a^2 - 2ab + b^2$.` },
          { f: String.raw`I_D = 12 - \frac{12}{3}\,I_D + \frac{12}{36}\,I_D^2 = 12 - 4\,I_D + \frac{I_D^2}{3}`, n: String.raw`On multiplie chaque terme par 12.` },
        ] },
      { t: String.raw`Tout ramener d'un seul côté`,
        b: [
          { f: String.raw`\frac{I_D^2}{3} - 4\,I_D - I_D + 12 = 0 \iff \frac{I_D^2}{3} - 5\,I_D + 12 = 0`, n: String.raw`On retranche $I_D$ des deux côtés.` },
          { f: String.raw`I_D^2 - 15\,I_D + 36 = 0`, n: String.raw`On multiplie par 3 pour supprimer la fraction.` },
        ] },
      { t: String.raw`Résoudre le second degré`,
        b: [
          { f: String.raw`\Delta = b^2 - 4ac = (-15)^2 - 4 \times 1 \times 36 = 225 - 144 = 81 = 9^2` },
          { f: String.raw`I_D = \frac{15 - 9}{2} = 3\ \mathrm{mA} \qquad \text{ou} \qquad I_D = \frac{15 + 9}{2} = 12\ \mathrm{mA}` },
          { p: String.raw`Contrôle rapide : la somme des racines vaut $3 + 12 = 15$ et leur produit $3 \times 12 = 36$. Ce sont bien les coefficients de l'équation.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Le critère : la loi n'est valable qu'entre $V_{GS,off}$ et 0`,
        b: [
          { p: String.raw`Le modèle de Shockley ne vaut que pour $V_{GS,off} \le V_{GS} \le 0$. En dessous de $V_{GS,off}$ le transistor est bloqué et $I_D = 0$ : la parabole mathématique remonte, mais pas le vrai transistor. On teste donc chaque racine avec $V_{GS} = -I_D$.` },
          { list: [
            String.raw`$I_D = 12\ \mathrm{mA}$ : $V_{GS} = -12\ \mathrm{V}$, plus négatif que $-6\ \mathrm{V}$. Le transistor serait bloqué, donc $I_D = 0$ et non $12\ \mathrm{mA}$ : contradiction, on rejette.`,
            String.raw`$I_D = 3\ \mathrm{mA}$ : $V_{GS} = -3\ \mathrm{V}$, bien entre $-6\ \mathrm{V}$ et 0 : on garde.`,
          ] },
        ] },
      { t: String.raw`Voir les deux racines sur un graphe`,
        b: [
          { svg: G_AUTO, cap: String.raw`La droite $I_D = -\frac{V_{GS}}{R_S}$ coupe la vraie caractéristique (trait plein) en Q. L'autre racine est sur le prolongement en pointillés de la parabole, là où le transistor est en réalité bloqué.` },
        ] },
      { t: String.raw`Résultat et vérification dans la loi`,
        b: [
          { f: String.raw`I_D = 3\ \mathrm{mA} \qquad V_{GS} = -R_S\,I_D = -1 \times 3 = -3\ \mathrm{V}` },
          { f: String.raw`12\left(1 - \frac{-3}{-6}\right)^2 = 12\left(1 - \frac{1}{2}\right)^2 = 12 \times \frac{1}{4} = 3\ \mathrm{mA}`, n: String.raw`La loi redonne bien le courant de départ.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`$V_S$ : loi d'Ohm sur $R_S$`,
        b: [
          { f: String.raw`V_S = R_S\,I_D = 1 \times 3 = 3\ \mathrm{V}`, n: String.raw`Kilo-ohms fois milliampères : des volts. On retrouve $V_S = -V_{GS}$ puisque $V_G = 0$.` },
        ] },
      { t: String.raw`$V_D$ : on descend de $V_{DD}$ à travers $R_D$`,
        b: [
          { p: String.raw`Le courant $I_D$ traverse $R_D$ du haut vers le bas : le potentiel chute de $R_D\,I_D$ entre l'alimentation et le drain.` },
          { f: String.raw`V_D = V_{DD} - R_D\,I_D = 18 - 2 \times 3 = 18 - 6 = 12\ \mathrm{V}` },
        ] },
      { t: String.raw`$V_{DS}$ : différence des deux potentiels`,
        b: [
          { f: String.raw`V_{DS} = V_D - V_S = 12 - 3 = 9\ \mathrm{V}` },
          { svg: C_AUTO_NUM, cap: String.raw`Les potentiels par rapport à la masse. $V_{DS}$ est la tension entre le drain et la source, pas entre le drain et la masse.` },
          { p: String.raw`Recoupement par la droite de charge du cours : $V_{DS} = V_{DD} - (R_D + R_S)\,I_D = 18 - 3 \times 3 = 9\ \mathrm{V}$.` },
          { warn: String.raw`Si tu oublies $R_S$ dans la maille, tu trouves $12\ \mathrm{V}$ : c'est $V_D$, pas $V_{DS}$.` },
        ] },
      { t: String.raw`Vérifier l'hypothèse de départ`,
        b: [
          { p: String.raw`Tout le calcul supposait la zone à courant constant. Il faut le confirmer maintenant avec les valeurs trouvées.` },
          { f: String.raw`V_{GS} - V_{GS,off} = -3 - (-6) = -3 + 6 = 3\ \mathrm{V}` },
          { p: String.raw`$V_{DS} = 9\ \mathrm{V}$ est plus grand que $3\ \mathrm{V}$ : l'hypothèse est vérifiée, les résultats sont valables.` },
        ] },
    ],
    // ======================= Exercice 3 : pont diviseur =======================
    '2.0': [
      { t: String.raw`Pourquoi le pont n'est pas chargé`,
        b: [
          { p: String.raw`Loi des noeuds au point milieu du pont : le courant qui descend dans $R_1$ se partage entre $R_2$ et la grille. Or $I_G = 0$ (jonction grille-canal en inverse). Donc tout le courant de $R_1$ passe dans $R_2$ : les deux résistances sont en série, parcourues par le même courant $I_p$.` },
          { svg: C_DIVISEUR, cap: String.raw`Le pont vu seul : rien ne part vers la grille, donc $R_1$ et $R_2$ sont exactement en série.` },
          { p: String.raw`C'est la condition d'application du diviseur de tension. Avec un BJT il fallait négliger le courant de base ; ici il n'y a rien à négliger, la formule est exacte. Dans le cours : $V_G = V_{Th}$, sans chute dans $R_{Th}$.` },
        ] },
      { t: String.raw`Retrouver la formule du diviseur`,
        b: [
          { f: String.raw`I_p = \frac{V_{DD}}{R_1 + R_2}`, n: String.raw`Loi d'Ohm sur les deux résistances en série, entre $V_{DD}$ et la masse.` },
          { f: String.raw`V_G = R_2\,I_p = V_{DD}\,\frac{R_2}{R_1 + R_2}`, n: String.raw`$V_G$ est la tension aux bornes de $R_2$, celle du bas.` },
        ] },
      { t: String.raw`Application numérique`,
        b: [
          { f: String.raw`V_G = 15 \times \frac{100}{400 + 100} = 15 \times \frac{100}{500} = 15 \times \frac{1}{5} = 3\ \mathrm{V}`, n: String.raw`Les deux résistances sont en kilo-ohms : le rapport est sans unité.` },
          { p: String.raw`Contrôle : $R_2$ est la plus petite des deux, elle prend la plus petite part de $V_{DD}$ : un cinquième. Cohérent.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Le plan : deux équations pour deux inconnues`,
        b: [
          { p: String.raw`C'est la méthode du cours. Les inconnues sont $V_{GS}$ et $I_D$. Le circuit extérieur donne une première relation (une droite), le transistor en donne une seconde (une parabole). On les égale pour obtenir un second degré.` },
        ] },
      { t: String.raw`Première expression : la maille grille-source`,
        b: [
          { p: String.raw`Le potentiel de source vaut $V_S = R_S\,I_D$ (le courant $I_S = I_D$ traverse $R_S$). Donc :` },
          { f: String.raw`V_{GS} = V_G - V_S = V_G - R_S\,I_D` },
          { f: String.raw`I_D = \frac{V_G - V_{GS}}{R_S} = \frac{3 - V_{GS}}{1} = 3 - V_{GS}`, n: String.raw`En volts, kilo-ohms et milliampères.` },
        ] },
      { t: String.raw`Seconde expression : la loi du JFET`,
        b: [
          { f: String.raw`1 - \frac{V_{GS}}{V_{GS,off}} = 1 - \frac{V_{GS}}{-3} = 1 + \frac{V_{GS}}{3} = \frac{3 + V_{GS}}{3}`, n: String.raw`On met tout sur le dénominateur 3.` },
          { f: String.raw`I_D = 9\left(\frac{3 + V_{GS}}{3}\right)^2 = 9 \times \frac{(3 + V_{GS})^2}{9} = (3 + V_{GS})^2`, n: String.raw`Le 9 de $I_{DSS}$ se simplifie avec $3^2$.` },
        ] },
      { t: String.raw`Égaler, développer, regrouper`,
        b: [
          { f: String.raw`(3 + V_{GS})^2 = 3 - V_{GS}` },
          { f: String.raw`9 + 6\,V_{GS} + V_{GS}^2 = 3 - V_{GS}`, n: String.raw`Identité $(a + b)^2 = a^2 + 2ab + b^2$.` },
          { f: String.raw`V_{GS}^2 + 6\,V_{GS} + V_{GS} + 9 - 3 = 0 \iff V_{GS}^2 + 7\,V_{GS} + 6 = 0`, n: String.raw`On ramène tout à gauche.` },
        ] },
      { t: String.raw`Résoudre`,
        b: [
          { f: String.raw`\Delta = 7^2 - 4 \times 1 \times 6 = 49 - 24 = 25 = 5^2` },
          { f: String.raw`V_{GS} = \frac{-7 + 5}{2} = -1\ \mathrm{V} \qquad \text{ou} \qquad V_{GS} = \frac{-7 - 5}{2} = -6\ \mathrm{V}` },
          { p: String.raw`Plus rapide si tu le vois : deux nombres de somme 7 et de produit 6, ce sont 1 et 6, d'où $(V_{GS} + 1)(V_{GS} + 6) = 0$.` },
        ] },
      { t: String.raw`Choisir la racine physique`,
        b: [
          { p: String.raw`Il faut $V_{GS,off} \le V_{GS} \le 0$, soit $V_{GS}$ entre $-3\ \mathrm{V}$ et 0. La racine $-6\ \mathrm{V}$ est en dessous de $-3\ \mathrm{V}$ : le transistor serait bloqué, on la rejette. On garde $V_{GS} = -1\ \mathrm{V}$.` },
          { svg: G_PONT, cap: String.raw`La droite $I_D = 3 - V_{GS}$ coupe la vraie caractéristique (trait plein) en Q. L'autre intersection est sur le prolongement en pointillés, dans la zone où le transistor est bloqué.` },
        ] },
    ],
    '2.2': [
      { t: String.raw`$I_D$ par la droite, contrôlé par la loi`,
        b: [
          { f: String.raw`I_D = 3 - V_{GS} = 3 - (-1) = 4\ \mathrm{mA}` },
          { f: String.raw`9\left(1 - \frac{-1}{-3}\right)^2 = 9\left(1 - \frac{1}{3}\right)^2 = 9 \times \left(\frac{2}{3}\right)^2 = 9 \times \frac{4}{9} = 4\ \mathrm{mA}`, n: String.raw`Les deux expressions donnent la même valeur : la racine est la bonne.` },
        ] },
      { t: String.raw`Les potentiels de source et de drain`,
        b: [
          { f: String.raw`V_S = R_S\,I_D = 1 \times 4 = 4\ \mathrm{V}`, n: String.raw`Loi d'Ohm sur $R_S$, dont le bas est à la masse.` },
          { f: String.raw`V_D = V_{DD} - R_D\,I_D = 15 - 1{,}5 \times 4 = 15 - 6 = 9\ \mathrm{V}`, n: String.raw`On descend de $V_{DD}$ à travers $R_D$.` },
        ] },
      { t: String.raw`$V_{DS}$ et recoupement`,
        b: [
          { f: String.raw`V_{DS} = V_D - V_S = 9 - 4 = 5\ \mathrm{V}` },
          { svg: C_PONT_NUM, cap: String.raw`Le point de repos complet, potentiels par rapport à la masse.` },
          { p: String.raw`Recoupement par la droite de charge : $V_{DS} = V_{DD} - (R_D + R_S)\,I_D = 15 - 2{,}5 \times 4 = 15 - 10 = 5\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Vérifier la zone`,
        b: [
          { f: String.raw`V_{GS} - V_{GS,off} = -1 - (-3) = -1 + 3 = 2\ \mathrm{V}` },
          { p: String.raw`$V_{DS} = 5\ \mathrm{V}$ est plus grand que $2\ \mathrm{V}$ : zone à courant constant confirmée.` },
          { warn: String.raw`$V_G = 3\ \mathrm{V}$ est positif, et pourtant $V_{GS} = 3 - 4 = -1\ \mathrm{V}$ est négatif : c'est la source, remontée à $4\ \mathrm{V}$ par $R_S$, qui fait la différence. Ne confonds pas $V_G$ et $V_{GS}$.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`Problème inverse : dans quel ordre avancer`,
        b: [
          { p: String.raw`En analyse, on part des résistances et on trouve le point de repos. Ici c'est l'inverse : le point de repos est imposé, on remonte aux résistances. L'ordre naturel :` },
          { list: [
            String.raw`$I_D$ imposé donne $V_{GS}$ (loi du JFET inversée) ;`,
            String.raw`$R_S$ et $I_D$ donnent $V_S$, puis $V_G = V_{GS} + V_S$ ;`,
            String.raw`$V_G$ donne $R_2$ et $R_1$ (diviseur) ;`,
            String.raw`$V_{DS}$ imposé donne $R_D$ (maille de drain).`,
          ] },
        ] },
      { t: String.raw`Inverser la loi du JFET pour avoir $V_{GS}$`,
        b: [
          { f: String.raw`\left(1 - \frac{V_{GS}}{V_{GS,off}}\right)^2 = \frac{I_D}{I_{DSS}} = \frac{1}{9}`, n: String.raw`On divise la loi par $I_{DSS}$.` },
          { p: String.raw`On prend la racine carrée : la parenthèse vaut $+\frac{1}{3}$ ou $-\frac{1}{3}$. Entre $V_{GS,off}$ et 0, le rapport $\frac{V_{GS}}{V_{GS,off}}$ est entre 0 et 1, donc la parenthèse est positive : on garde $+\frac{1}{3}$.` },
          { f: String.raw`1 - \frac{V_{GS}}{-3} = \frac{1}{3} \iff 1 + \frac{V_{GS}}{3} = \frac{1}{3} \iff \frac{V_{GS}}{3} = -\frac{2}{3} \iff V_{GS} = -2\ \mathrm{V}` },
          { warn: String.raw`Avec $-\frac{1}{3}$ tu trouverais $\frac{V_{GS}}{3} = -\frac{4}{3}$, soit $V_{GS} = -4\ \mathrm{V}$ : en dessous du blocage. C'est la racine parasite, la même que celle qu'on rejette dans le second degré.` },
        ] },
      { t: String.raw`Potentiels de source et de grille`,
        b: [
          { f: String.raw`V_S = R_S\,I_D = 3 \times 1 = 3\ \mathrm{V}` },
          { f: String.raw`V_{GS} = V_G - V_S \iff V_G = V_{GS} + V_S = -2 + 3 = 1\ \mathrm{V}`, n: String.raw`Le pont doit donc fournir $1\ \mathrm{V}$ sur la grille.` },
        ] },
      { t: String.raw`Le pont : $R_2$, puis $R_1$`,
        b: [
          { p: String.raw`Le diviseur est exact ($I_G = 0$) : $V_G = V_{DD}\,\frac{R_2}{R_1 + R_2}$. La somme $R_1 + R_2$ est imposée, donc on isole $R_2$.` },
          { f: String.raw`R_2 = (R_1 + R_2)\,\frac{V_G}{V_{DD}} = 600 \times \frac{1}{15} = 40\ \mathrm{k\Omega}`, n: String.raw`$600 = 15 \times 40$.` },
          { f: String.raw`R_1 = 600 - 40 = 560\ \mathrm{k\Omega}` },
        ] },
      { t: String.raw`La maille de drain : $R_D$`,
        b: [
          { f: String.raw`V_{DD} = R_D\,I_D + V_{DS} + V_S`, n: String.raw`De $V_{DD}$ à la masse : chute dans $R_D$, puis $V_{DS}$, puis la tension $V_S = R_S\,I_D$ aux bornes de $R_S$.` },
          { f: String.raw`R_D = \frac{V_{DD} - V_{DS} - V_S}{I_D} = \frac{15 - 6 - 3}{1} = \frac{6}{1} = 6\ \mathrm{k\Omega}`, n: String.raw`Des volts divisés par des milliampères : des kilo-ohms.` },
          { svg: C_PONT_CONC, cap: String.raw`Le montage dimensionné et ses potentiels.` },
        ] },
      { t: String.raw`Tout revérifier dans le sens direct`,
        b: [
          { list: [
            String.raw`Pont : $15 \times \frac{40}{600} = 1\ \mathrm{V}$, c'est bien $V_G$.`,
            String.raw`Loi du JFET : $9\left(1 - \frac{-2}{-3}\right)^2 = 9 \times \left(\frac{1}{3}\right)^2 = 1\ \mathrm{mA}$.`,
            String.raw`Drain : $V_D = 15 - 6 \times 1 = 9\ \mathrm{V}$, donc $V_{DS} = 9 - 3 = 6\ \mathrm{V}$.`,
            String.raw`Zone : $V_{GS} - V_{GS,off} = -2 + 3 = 1\ \mathrm{V}$, et $6\ \mathrm{V}$ est bien au-dessus.`,
          ] },
        ] },
    ],
    // ======================= Exercice 4 : résistance commandée =======================
    '3.0': [
      { t: String.raw`Une droite passant par l'origine, c'est une résistance`,
        b: [
          { p: String.raw`Dans la région ohmique, chaque caractéristique de la figure de l'énoncé est une droite passant par l'origine : $I_D$ est proportionnel à $V_{DS}$. C'est la loi d'Ohm $V_{DS} = r_{DS}\,I_D$ : entre drain et source, le canal se comporte comme une résistance.` },
          { f: String.raw`r_{DS} = \frac{V_{DS}}{I_D}`, n: String.raw`C'est l'inverse de la pente de la droite. Comme elle passe par l'origine, un seul point suffit : celui d'abscisse $90\ \mathrm{mV}$.` },
        ] },
      { t: String.raw`Les trois lectures`,
        b: [
          { p: String.raw`Des millivolts divisés par des milliampères donnent des ohms (les deux $10^{-3}$ se simplifient). Pour diviser par un nombre à virgule, multiplie haut et bas par 10.` },
          { list: [
            String.raw`$V_{GS} = 0$ : $r_{DS} = \frac{90}{0{,}9} = \frac{900}{9} = 100\ \Omega$.`,
            String.raw`$V_{GS} = -1\ \mathrm{V}$ : $r_{DS} = \frac{90}{0{,}3} = \frac{900}{3} = 300\ \Omega$.`,
            String.raw`$V_{GS} = -2\ \mathrm{V}$ : $r_{DS} = \frac{90}{0{,}1} = \frac{900}{1} = 900\ \Omega$.`,
          ] },
        ] },
      { t: String.raw`Contrôle sur la figure`,
        b: [
          { p: String.raw`Plus la droite est couchée (pente faible), moins il passe de courant pour la même tension, donc plus la résistance est grande. La droite $V_{GS} = -2\ \mathrm{V}$ est la plus couchée et donne bien la plus grande valeur. Le courant est divisé par 3 d'une droite à l'autre, la résistance est multipliée par 3.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`Remplacer le transistor par sa résistance $r_{DS}$`,
        b: [
          { p: String.raw`L'amplitude de $u_e$ est $40\ \mathrm{mV}$ : on reste dans les très petites tensions $V_{DS}$, donc en région ohmique. Entre le drain (relié à la sortie) et la source (à la masse), le JFET vaut une résistance $r_{DS}$. La grille ne consomme aucun courant.` },
          { svg: C_ATT, cap: String.raw`Schéma équivalent. La sortie est à vide : aucun courant ne part vers la droite, le même courant $i$ traverse $R$ puis $r_{DS}$.` },
        ] },
      { t: String.raw`Pont diviseur : établir la formule`,
        b: [
          { f: String.raw`i = \frac{u_e}{R + r_{DS}}`, n: String.raw`$R$ et $r_{DS}$ sont en série entre $u_e$ et la masse.` },
          { f: String.raw`u_s = r_{DS}\,i = u_e\,\frac{r_{DS}}{R + r_{DS}}`, n: String.raw`$u_s$ est la tension aux bornes de $r_{DS}$.` },
          { warn: String.raw`La sortie est prise aux bornes du transistor : c'est $r_{DS}$ au numérateur, pas $R$.` },
        ] },
      { t: String.raw`Les trois cas`,
        b: [
          { p: String.raw`Avec $R = 300\ \Omega$ et une amplitude d'entrée de $40\ \mathrm{mV}$ :` },
          { list: [
            String.raw`$V_{GS} = 0$ : $\frac{u_s}{u_e} = \frac{100}{300 + 100} = \frac{100}{400} = \frac{1}{4} = 0{,}25$, donc $u_s = \frac{40}{4} = 10\ \mathrm{mV}$.`,
            String.raw`$V_{GS} = -1\ \mathrm{V}$ : $\frac{u_s}{u_e} = \frac{300}{300 + 300} = \frac{300}{600} = \frac{1}{2} = 0{,}5$, donc $u_s = \frac{40}{2} = 20\ \mathrm{mV}$.`,
            String.raw`$V_{GS} = -2\ \mathrm{V}$ : $\frac{u_s}{u_e} = \frac{900}{300 + 900} = \frac{900}{1200} = \frac{3}{4} = 0{,}75$, donc $u_s = 40 \times \frac{3}{4} = 30\ \mathrm{mV}$.`,
          ] },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { p: String.raw`Un pont diviseur donne toujours un rapport entre 0 et 1 : c'est le cas. Quand $r_{DS} = R$ (cas du milieu), la tension se partage en deux moitiés : $0{,}5$. Et plus $r_{DS}$ est grande, plus elle prend une grande part de $u_e$.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`Pourquoi le canal résiste davantage`,
        b: [
          { p: String.raw`La résistance d'un barreau conducteur est d'autant plus grande que sa section est petite. Quand $V_{GS}$ devient plus négatif, la jonction grille-canal est davantage polarisée en inverse : les zones désertées (sans porteurs) s'élargissent et mangent le canal. La section utile diminue, donc $r_{DS}$ augmente.` },
          { p: String.raw`C'est ce que montrent les valeurs : $100\ \Omega$, $300\ \Omega$, $900\ \Omega$ pour $0$, $-1$ et $-2\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Cas limite : $V_{GS} = V_{GS,off}$`,
        b: [
          { p: String.raw`Les zones désertées se rejoignent : le canal est fermé, $I_D = 0$. Entre drain et source, c'est un interrupteur ouvert, soit $r_{DS}$ infinie.` },
          { p: String.raw`Plus aucun courant ne traverse $R$ (la sortie est à vide et le transistor ne laisse rien passer) : la chute de tension $R\,i$ est nulle, donc $u_s = u_e$.` },
          { f: String.raw`\frac{u_s}{u_e} = \frac{r_{DS}}{R + r_{DS}} = \frac{1}{1 + \frac{R}{r_{DS}}} \longrightarrow 1 \quad \text{quand } r_{DS} \to \infty`, n: String.raw`Même conclusion par la formule : amplitude de sortie $40\ \mathrm{mV}$.` },
        ] },
    ],
    // ======================= Exercice 5 : paire de JFET =======================
    '4.0': [
      { t: String.raw`Repérer les potentiels communs sur la figure`,
        b: [
          { p: String.raw`Sur la figure de l'énoncé, les deux grilles sont reliées directement à la masse : $V_{G1} = V_{G2} = 0$. Les deux sources sont reliées par un fil au point $S$ : elles ont le même potentiel $V_S$.` },
        ] },
      { t: String.raw`Égalité des $V_{GS}$`,
        b: [
          { f: String.raw`V_{GS1} = V_{G1} - V_S = 0 - V_S = -V_S \qquad V_{GS2} = V_{G2} - V_S = 0 - V_S = -V_S` },
          { p: String.raw`Les deux transistors voient donc la même tension grille-source.` },
        ] },
      { t: String.raw`Même loi, même $V_{GS}$ : même courant`,
        b: [
          { p: String.raw`En zone à courant constant, $I_D$ est donné par la loi du JFET, où n'interviennent que $V_{GS}$, $I_{DSS}$ et $V_{GS,off}$. Les transistors sont identiques (mêmes $I_{DSS}$ et $V_{GS,off}$) et ont le même $V_{GS}$ : la loi donne le même résultat, $I_{D1} = I_{D2}$.` },
          { p: String.raw`Remarque : les résistances de drain n'apparaissent pas dans ce raisonnement. C'est ce qui servira à la dernière question.` },
        ] },
    ],
    '4.1': [
      { t: String.raw`Inverser la loi du JFET`,
        b: [
          { f: String.raw`\left(1 - \frac{V_{GS}}{V_{GS,off}}\right)^2 = \frac{I_D}{I_{DSS}} = \frac{1}{4}` },
          { p: String.raw`Racine carrée : la parenthèse vaut $\frac{1}{2}$ (valeur positive, car $V_{GS}$ est entre $V_{GS,off}$ et 0).` },
        ] },
      { t: String.raw`Isoler $V_{GS}$`,
        b: [
          { f: String.raw`1 - \frac{V_{GS}}{-2} = \frac{1}{2} \iff 1 + \frac{V_{GS}}{2} = \frac{1}{2} \iff \frac{V_{GS}}{2} = -\frac{1}{2} \iff V_{GS} = -1\ \mathrm{V}` },
          { p: String.raw`Contrôle : $-1\ \mathrm{V}$ est bien entre $-2\ \mathrm{V}$ et 0.` },
        ] },
      { t: String.raw`Le potentiel du point $S$`,
        b: [
          { f: String.raw`V_{GS} = V_G - V_S = -V_S \iff V_S = -V_{GS} = +1\ \mathrm{V}`, n: String.raw`Les grilles sont à la masse : la source doit être $1\ \mathrm{V}$ au-dessus.` },
        ] },
      { t: String.raw`Le courant dans $R$ : loi des noeuds en $S$`,
        b: [
          { p: String.raw`Chaque transistor envoie son courant de source ($I_S = I_D$) vers le point $S$. Le seul chemin pour repartir est $R$ :` },
          { f: String.raw`I = I_{D1} + I_{D2} = 1 + 1 = 2\ \mathrm{mA}` },
          { svg: C_PAIRE, cap: String.raw`Les deux courants de $1\ \mathrm{mA}$ se rejoignent en $S$ et traversent $R$. La résistance est branchée entre $V_S = +1\ \mathrm{V}$ et $V_{EE} = -9\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Loi d'Ohm sur $R$`,
        b: [
          { f: String.raw`U_R = V_S - V_{EE} = 1 - (-9) = 1 + 9 = 10\ \mathrm{V}`, n: String.raw`Tension aux bornes de $R$ : potentiel du haut moins potentiel du bas.` },
          { f: String.raw`R = \frac{U_R}{I} = \frac{10}{2} = 5\ \mathrm{k\Omega}`, n: String.raw`Des volts divisés par des milliampères : des kilo-ohms.` },
          { warn: String.raw`Deux pièges : le courant dans $R$ est $2\ \mathrm{mA}$ (pas $1\ \mathrm{mA}$), et le bas de $R$ n'est pas à la masse mais à $-9\ \mathrm{V}$, d'où $10\ \mathrm{V}$ et non $1\ \mathrm{V}$ ou $9\ \mathrm{V}$.` },
        ] },
    ],
    '4.2': [
      { t: String.raw`Grilles et point $S$ : déjà connus`,
        b: [
          { p: String.raw`Les grilles sont à la masse : $V_{G1} = V_{G2} = 0$. Le point $S$ est à $V_S = 1\ \mathrm{V}$ (question précédente).` },
        ] },
      { t: String.raw`Les drains : on descend de $V_{DD}$ à travers $R_D$`,
        b: [
          { f: String.raw`V_{D1} = V_{DD} - R_{D1}\,I_{D1} = 9 - 3 \times 1 = 6\ \mathrm{V}` },
          { p: String.raw`Même résistance et même courant de l'autre côté : $V_{D2} = 6\ \mathrm{V}$.` },
        ] },
      { t: String.raw`$V_{DS}$, sur une échelle de potentiels`,
        b: [
          { f: String.raw`V_{DS} = V_D - V_S = 6 - 1 = 5\ \mathrm{V}` },
          { svg: ECHELLE, cap: String.raw`Tous les potentiels du montage rangés du plus haut au plus bas. Contrôle : $3 + 5 + 10 = 18\ \mathrm{V}$, l'écart entre $V_{DD}$ et $V_{EE}$.` },
        ] },
      { t: String.raw`Confirmer la zone à courant constant`,
        b: [
          { f: String.raw`V_{GS} - V_{GS,off} = -1 - (-2) = -1 + 2 = 1\ \mathrm{V}` },
          { p: String.raw`$V_{DS} = 5\ \mathrm{V}$ est plus grand que $1\ \mathrm{V}$, pour les deux transistors : l'hypothèse de l'énoncé est confirmée.` },
        ] },
    ],
    '4.3': [
      { t: String.raw`Pourquoi $I_{D2}$ ne bouge pas`,
        b: [
          { p: String.raw`Reprends ce qui a fixé le courant : la loi du JFET (qui relie $I_D$ à $V_{GS}$) et la maille de $R$ (qui relie $V_S$, donc $V_{GS}$, au courant total). Aucune de ces équations ne contient $R_{D2}$. Tant que $T_2$ reste en zone à courant constant, il impose $1\ \mathrm{mA}$ dans sa résistance de drain, quelle qu'elle soit : il se comporte comme une source de courant.` },
        ] },
      { t: String.raw`Ce qui bouge : $V_{D2}$, donc $V_{DS2}$`,
        b: [
          { f: String.raw`V_{D2} = V_{DD} - R_{D2}\,I_{D2} = 9 - R_{D2} \times 1`, n: String.raw`$R_{D2}$ en kilo-ohms. Plus $R_{D2}$ est grande, plus le drain descend.` },
          { p: String.raw`La source, elle, reste à $V_S = 1\ \mathrm{V}$. Donc $V_{DS2} = V_{D2} - V_S$ diminue. La limite de la zone est $V_{DS2} \ge V_{GS} - V_{GS,off} = 1\ \mathrm{V}$.` },
        ] },
      { t: String.raw`La valeur maximale de $R_{D2}$`,
        b: [
          { f: String.raw`V_{DS2} \ge 1 \iff V_{D2} \ge V_S + 1 = 2\ \mathrm{V}` },
          { f: String.raw`9 - R_{D2} \ge 2 \iff R_{D2} \le 9 - 2 = 7\ \mathrm{k\Omega}` },
          { p: String.raw`Contrôle : avec $7\ \mathrm{k\Omega}$, $V_{D2} = 9 - 7 = 2\ \mathrm{V}$ et $V_{DS2} = 2 - 1 = 1\ \mathrm{V}$, pile la limite. Au-delà, $T_2$ passe en zone ohmique et n'est plus une source de courant.` },
        ] },
    ],
  },
};

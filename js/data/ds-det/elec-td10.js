// Détail pas à pas du DS blanc « De l'atome à la puce », TD10 (performances des circuits CMOS).

// ---- Petits outils pour dessiner les schémas (SVG)
const AC = 'var(--acc)', SUN = 'var(--sun)';
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const col = (c, body, sw = 1.6) => `<g stroke="${c}" stroke-width="${sw}">${body}</g>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="none"/>`;
const gnd = (x, y) => `<path d="M${x - 11} ${y} L${x + 11} ${y} M${x - 7} ${y + 5} L${x + 7} ${y + 5} M${x - 3} ${y + 10} L${x + 3} ${y + 10}"/>`;
const vdd = (x, y) => `<path d="M${x} ${y} L${x} ${y - 10} M${x - 12} ${y - 10} L${x + 12} ${y - 10}"/>${T(x, y - 19, it('V', 'DD'))}`;
const box = (x, y, w, h, attrs = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;
const lab = (x, y, s, a = 'middle', c = 'currentColor') => {
  const barred = s[0] === '!', name = barred ? s.slice(1) : s, w = 9 * name.length;
  const x1 = a === 'end' ? x - w : a === 'start' ? x : x - w / 2;
  return T(x, y, it(name), a, c) + (barred ? `<path d="M${x1} ${y - 12} L${x1 + w} ${y - 12}" stroke="${c}" stroke-width="1.2"/>` : '');
};
const rh = (x, y) => box(x - 22, y - 8, 44, 16);
const cap = (x, y) => `<path d="M${x - 11} ${y - 4} L${x + 11} ${y - 4} M${x - 11} ${y + 4} L${x + 11} ${y + 4}"/>`;

// ---- Transistors MOS et réseaux série / parallèle (mêmes dessins que le sujet)
const mos = (x, y, type, g) => {
  const xc = x - 8, xg = x - 13, xe = x - 30;
  return `<path d="M${x} ${y - 20} L${x} ${y - 9} L${xc} ${y - 9} L${xc} ${y + 9} L${x} ${y + 9} L${x} ${y + 20} M${xg} ${y - 8} L${xg} ${y + 8}"/>`
    + (type === 'p' ? `<circle cx="${xg - 3.5}" cy="${y}" r="3.5"/><path d="M${xg - 7} ${y} L${xe} ${y}"/>` : `<path d="M${xg} ${y} L${xe} ${y}"/>`)
    + lab(xe - 4, y + 4.5, g, 'end');
};
const S = (...a) => ({ s: a }), P = (...a) => ({ p: a });
const GAP = 4, BUS = 8;
const measure = (t) => {
  if (typeof t === 'string') return { t, w: 58, ax: 48, h: 40 };
  const k = (t.s || t.p).map(measure);
  if (t.s) {
    const ax = Math.max(...k.map((c) => c.ax));
    k.forEach((c, i) => { c.gap = i > 0 && c.p && k[i - 1].p ? 10 : 0; });
    return { s: k, ax, w: ax + Math.max(...k.map((c) => c.w - c.ax)), h: k.reduce((a, c) => a + c.h + c.gap, 0) };
  }
  let x = 0;
  for (const c of k) { c.x = x; x += c.w + GAP; }
  const last = k[k.length - 1];
  return { p: k, ax: Math.round((k[0].ax + last.x + last.ax) / 2), w: x - GAP, h: Math.max(...k.map((c) => c.h)) + 2 * BUS };
};
const drawNet = (m, x, y, type) => {
  if (m.t) return mos(x + m.ax, y + 20, type, m.t);
  if (m.s) {
    let yy = y, out = '';
    for (const c of m.s) {
      if (c.gap) { out += W([x + m.ax, yy], [x + m.ax, yy + c.gap]); yy += c.gap; }
      out += drawNet(c, x + m.ax - c.ax, yy, type); yy += c.h;
    }
    return out;
  }
  const xs = m.p.map((c) => x + c.x + c.ax), yb = y + m.h, xa = x + m.ax;
  let out = W([xs[0], y], [xs[xs.length - 1], y]) + W([xs[0], yb], [xs[xs.length - 1], yb]);
  m.p.forEach((c, i) => {
    out += W([xs[i], y], [xs[i], y + BUS]) + drawNet(c, x + c.x, y + BUS, type) + W([xs[i], y + BUS + c.h], [xs[i], yb]);
    if (i > 0 && i < xs.length - 1 && Math.abs(xs[i] - xa) > 1) out += dot(xs[i], y) + dot(xs[i], yb);
  });
  return out + dot(xa, y) + dot(xa, yb);
};
const cmos = (pTree, nTree, out, o = {}) => {
  const p = measure(pTree), n = measure(nTree), x0 = o.x || 0, y0 = o.y || 0;
  const ax = Math.max(p.ax, n.ax), xa = x0 + ax, right = Math.max(p.w - p.ax, n.w - n.ax);
  const yP = y0 + 40, yO = yP + p.h + 14, yN = yO + 14, yG = yN + n.h + 8, xo = xa + right + 16;
  let b = vdd(xa, yP) + drawNet(p, xa - p.ax, yP, 'p') + W([xa, yP + p.h], [xa, yN]) + dot(xa, yO) + W([xa, yO], [xo, yO])
    + drawNet(n, xa - n.ax, yN, 'n') + W([xa, yN + n.h], [xa, yG]) + gnd(xa, yG);
  if (o.cout) {
    b += dot(xo, yO) + W([xo, yO], [xo + 26, yO]) + lab(xo + 32, yO + 4.5, out, 'start')
      + `<g stroke="${AC}">${W([xo, yO], [xo, yO + 30]) + cap(xo, yO + 34) + W([xo, yO + 38], [xo, yO + 62]) + gnd(xo, yO + 62)}</g>`
      + T(xo + 16, yO + 39, it('C', 'OUT'), 'start', AC);
  } else b += lab(xo + 6, yO + 4.5, out, 'start');
  return { b, w: ax + right + 16 + (o.cout ? 60 : 30), h: yG - y0 + 14, yO: yO - y0 };
};
const cmosFig = (w, gates, gap = 40) => {
  const g = gates.map(([p, n, out, o]) => cmos(p, n, out, o)), total = g.reduce((a, c) => a + c.w, 0) + gap * (g.length - 1);
  const yO = Math.max(...g.map((c) => c.yO)), h = Math.max(...g.map((c) => c.h + yO - c.yO));
  let x = Math.round((w - total) / 2), b = '';
  gates.forEach(([p, n, out, o], i) => { b += cmos(p, n, out, { ...o, x, y: yO - g[i].yO }).b; x += g[i].w + gap; });
  return svg(w, h, b);
};

// ---- Portes logiques
const BUB = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5"/>`;
const gNot = (x, y) => `<path d="M${x} ${y - 11} L${x} ${y + 11} L${x + 20} ${y} Z"/>${BUB(x + 23.5, y)}`;
const gAnd = (x, y, inv) => `<path d="M${x} ${y - 15} L${x + 16} ${y - 15} A15 15 0 0 1 ${x + 16} ${y + 15} L${x} ${y + 15} Z"/>${inv ? BUB(x + 34.5, y) : ''}`;
const gOr = (x, y, inv) => `<path d="M${x} ${y - 15} Q${x + 20} ${y - 15} ${x + 34} ${y} Q${x + 20} ${y + 15} ${x} ${y + 15} Q${x + 9} ${y} ${x} ${y - 15} Z"/>${inv ? BUB(x + 37.5, y) : ''}`;

// ---- Couches d'un masque
const METAL = (rects) => `<g fill="currentColor" stroke="none" opacity="0.3">${rects}</g>`;
const POLY = 'fill="currentColor" fill-opacity="0.72" stroke="none"';
const DIFP = `fill="${AC}" fill-opacity="0.6" stroke="none"`, DIFN = `fill="${SUN}" fill-opacity="0.6" stroke="none"`;
const CONT = 'fill="currentColor" stroke="none"';
const legend = (x, y, items) => {
  let xx = x;
  return items.map(([kind, name]) => {
    const sw = kind === 'M' ? METAL(box(xx, y, 16, 12)) : kind === 'C' ? box(xx + 3, y + 1, 10, 10, CONT) : box(xx, y, 16, 12, kind === 'P' ? DIFP : kind === 'N' ? DIFN : POLY);
    const out = sw + T(xx + 22, y + 11, name, 'start');
    xx += 22 + 6.6 * name.length + 18;
    return out;
  }).join('');
};
const grid = (u, ox, oy, cols, rows) => {
  const X = (c) => ox + c * u, Y = (r) => oy + r * u;
  let lines = '';
  for (let c = 0; c <= cols; c++) lines += `M${X(c)} ${Y(0)} L${X(c)} ${Y(rows)} `;
  for (let r = 0; r <= rows; r++) lines += `M${X(0)} ${Y(r)} L${X(cols)} ${Y(r)} `;
  return {
    X, Y,
    lines: `<path d="${lines.trim()}" stroke-width="0.6" stroke-opacity="0.22"/>`,
    cells: (c0, r0, c1, r1, attrs = '') => box(X(c0), Y(r0), (c1 - c0 + 1) * u, (r1 - r0 + 1) * u, attrs),
    contact: (c, r) => box(X(c) - u / 2 + 2, Y(r) - u / 2 + 2, u - 4, u - 4, CONT),
  };
};

// ================= Exercice 1 =================
// Masque de la NOR : le métal de sortie entouré, avec le nombre de carreaux de chaque morceau.
const FIG_NOR_COMPTE = (() => {
  const g = grid(16, 44, 14, 17, 20);
  const outMetal = g.cells(8, 5, 9, 6) + g.cells(9, 7, 9, 9) + g.cells(5, 10, 16, 10) + g.cells(5, 11, 5, 12) + g.cells(5, 13, 6, 14);
  const railMetal = g.cells(0, 0, 12, 1) + g.cells(0, 18, 12, 19) + g.cells(2, 2, 3, 6) + g.cells(2, 13, 3, 17) + g.cells(8, 13, 9, 17);
  const n = (x, y, s, a = 'start') => T(x, y, s, a, AC);
  return svg(520, 348,
    g.lines + g.cells(2, 5, 9, 6, DIFP) + g.cells(2, 13, 9, 14, DIFN)
    + g.cells(4, 3, 4, 16, POLY) + g.cells(7, 3, 7, 16, POLY)
    + METAL(railMetal + outMetal)
    + col(AC, W([g.X(8), g.Y(5)], [g.X(10), g.Y(5)], [g.X(10), g.Y(10)], [g.X(17), g.Y(10)], [g.X(17), g.Y(11)], [g.X(6), g.Y(11)], [g.X(6), g.Y(13)], [g.X(7), g.Y(13)], [g.X(7), g.Y(15)], [g.X(5), g.Y(15)], [g.X(5), g.Y(10)], [g.X(9), g.Y(10)], [g.X(9), g.Y(7)], [g.X(8), g.Y(7)], [g.X(8), g.Y(5)]), 2)
    + [[3, 6], [9, 6], [3, 14], [6, 14], [9, 14]].map(([c, r]) => g.contact(c, r)).join('')
    + lab(g.X(4.5), g.Y(2.5) + 4, 'A') + lab(g.X(7.5), g.Y(2.5) + 4, 'B') + lab(g.X(17) + 8, g.Y(10.5) + 4.5, 'S', 'start')
    + T(g.X(0) - 6, g.Y(1) + 4.5, it('V', 'DD'), 'end') + T(g.X(13) + 6, g.Y(19) + 4.5, 'masse', 'start')
    + n(g.X(10) + 6, g.Y(6) + 4, '4') + n(g.X(10) + 6, g.Y(8.5) + 4, '3') + n(g.X(13), g.Y(10) - 6, '12', 'middle')
    + n(g.X(6.5), g.Y(12) + 4, '2', 'middle') + n(g.X(6), g.Y(16) + 4, '4', 'middle')
    + n(340, 60, 'Métal de sortie :') + n(340, 80, '4 + 3 + 12 + 2 + 4 = 25')
    + T(340, 116, 'Dessous :', 'start') + T(340, 136, 'drain P, 4 carreaux', 'start') + T(340, 156, 'drain N, 4 carreaux', 'start') + T(340, 176, '2 contacts', 'start')
    + T(g.X(8.5), g.Y(20) + 16, 'quadrillage : 1 carreau = 2λ de côté'));
})();
// Un carreau = 4 petits carrés de côté lambda.
const FIG_CARREAU = svg(360, 150,
  box(60, 30, 90, 90) + `<path d="M105 30 L105 120 M60 75 L150 75" stroke-dasharray="4 4" stroke-width="1"/>`
  + T(82, 57, 'λ²') + T(128, 57, 'λ²') + T(82, 102, 'λ²') + T(128, 102, 'λ²')
  + col(AC, W([60, 134], [150, 134]) + W([60, 130], [60, 138]) + W([150, 130], [150, 138]) + W([44, 30], [44, 120]) + W([40, 30], [48, 30]) + W([40, 120], [48, 120]))
  + T(105, 148, '2λ', 'middle', AC) + T(36, 79, '2λ', 'end', AC)
  + T(180, 70, '1 carreau = 2λ × 2λ = 4λ²', 'start') + T(180, 92, '(et non 2λ²)', 'start', SUN));
// Les deux pires chemins vus comme des circuits RC. up / down : liste des noms de résistance.
const rcFig = (up, down, node = 'S', csub = 'OUT') => {
  const R = (x, y, [name, sub]) => rh(x, y) + T(x, y - 14, it(name, sub));
  const yu = 44, yd = 144;
  const xu = (i) => 200 + i * 80, xn = xu(up.length - 1) + 62;
  let b = T(10, yu + 4.5, 'Montée', 'start', AC) + T(140, yu + 4.5, it('V', 'DD'), 'end') + W([146, yu], [xu(0) - 22, yu]);
  up.forEach((r, i) => { b += R(xu(i), yu, r) + W([xu(i) + 22, yu], [i < up.length - 1 ? xu(i + 1) - 22 : xn, yu]); });
  b += dot(xn, yu) + lab(xn, yu - 10, node) + col(AC, W([xn, yu], [xn, yu + 22]) + cap(xn, yu + 26) + W([xn, yu + 30], [xn, yu + 44]) + gnd(xn, yu + 44)) + T(xn + 16, yu + 31, it('C', csub), 'start', AC);
  const xs = 150, xd = (i) => 215 + i * 80, xe = xd(down.length - 1) + 56;
  b += T(10, yd + 4.5, 'Descente', 'start', SUN) + dot(xs, yd) + lab(xs, yd - 10, node)
    + col(AC, W([xs, yd], [xs, yd + 22]) + cap(xs, yd + 26) + W([xs, yd + 30], [xs, yd + 44]) + gnd(xs, yd + 44)) + T(xs - 16, yd + 31, it('C', csub), 'end', AC)
    + W([xs, yd], [xd(0) - 22, yd]);
  down.forEach((r, i) => { b += R(xd(i), yd, r) + W([xd(i) + 22, yd], [i < down.length - 1 ? xd(i + 1) - 22 : xe, yd]); });
  b += W([xe, yd], [xe, yd + 44]) + gnd(xe, yd + 44);
  return svg(520, 206, b);
};
const RP = ['R', 'P'], RN = ['R', 'N'];
const FIG_NOR_RC = rcFig([RP, RP], [RN]);
const FIG_NAND = cmosFig(400, [[P('A', 'B'), S('A', 'B'), 'S', { cout: true }]]);

// ================= Exercice 2 =================
// times : instants affichés aux sorties de G1..G7 ; hot : tracé du chemin mis en couleur.
const FIG_CHEMIN = (times, hot, fast = []) => {
  const pos = [[192, 42], [232, 128], [196, 216], [338, 72], [350, 188], [412, 72], [524, 113]];
  const names = [[146, 26], [146, 152], [140, 228], [286, 56], [286, 202], [376, 58], [476, 101]];
  return svg(580, 240,
    lab(28, 46.5, 'a', 'end') + lab(28, 89.5, 'b', 'end') + lab(28, 132.5, 'c', 'end') + lab(28, 204.5, 'd', 'end')
    + W([36, 42], [130, 42]) + W([36, 85], [80, 85]) + dot(80, 85) + W([130, 58], [80, 58], [80, 112], [133, 112])
    + W([36, 128], [133, 128]) + W([36, 200], [130, 200])
    + gAnd(130, 50, true) + gOr(130, 120, true) + gNot(130, 200)
    + W([168, 50], [222, 50], [222, 72], [273, 72]) + W([171, 120], [200, 120]) + dot(200, 120) + W([273, 88], [200, 88], [200, 162], [270, 162])
    + W([157, 200], [236, 200], [236, 178], [270, 178])
    + gOr(270, 80, true) + gAnd(270, 170, true)
    + W([311, 80], [366, 80]) + gNot(366, 80)
    + W([393, 80], [430, 80], [430, 117], [463, 117]) + W([308, 170], [430, 170], [430, 133], [463, 133])
    + gOr(460, 125, true) + W([501, 125], [540, 125]) + lab(548, 129.5, 'S', 'start')
    + names.map(([x, y], i) => T(x, y, `G${i + 1}`, 'middle', fast.includes(i + 1) ? SUN : 'currentColor')).join('')
    + (hot ? col(SUN, W([36, 85], [80, 85], [80, 112], [133, 112]) + W([171, 120], [200, 120], [200, 88], [273, 88]) + W([311, 80], [366, 80]) + W([393, 80], [430, 80], [430, 117], [463, 117]) + W([501, 125], [540, 125]), 2.6) : '')
    + pos.map(([x, y], i) => T(x, y, `t = ${times[i]}`, 'middle', AC)).join(''));
};
const FIG_CRITIQUE = FIG_CHEMIN([2, 3, 1, 6, 5, 7, 10], true);
const FIG_RAPIDE = FIG_CHEMIN([2, 3, 1, '4,5', 5, '5,5', 7], true, [4, 7]);

// ================= Exercice 3 =================
const FIG_E3_RC = rcFig([RP, RP, RP], [RN, RN], 'X', '');
const arrowR = (x, y) => `<path d="M${x - 8} ${y - 4} L${x} ${y} L${x - 8} ${y + 4}"/>`;
const FIG_CHAINE = svg(520, 130,
  T(20, 50, 'entrées', 'start') + T(20, 68, it('A') + ', ' + it('B') + ', ' + it('C') + ', ' + it('D'), 'start')
  + W([100, 56], [140, 56]) + arrowR(140, 56) + box(140, 30, 110, 52) + T(195, 52, 'étage 1') + T(195, 70, '80 ns', 'middle', AC)
  + W([250, 56], [320, 56]) + arrowR(320, 56) + lab(285, 46, 'X') + box(320, 30, 110, 52) + T(375, 52, 'étage 2 (NOR)') + T(375, 70, '50 ns', 'middle', AC)
  + W([430, 56], [470, 56]) + arrowR(470, 56) + lab(476, 60.5, 'OUT', 'start')
  + W([292, 108], [292, 92], [330, 92], [330, 82]) + lab(292, 122, 'E')
  + col(SUN, W([140, 100], [140, 108], [278, 108]) + W([306, 108], [430, 108], [430, 100]))
  + T(470, 112, '130 ns', 'middle', SUN));

// ================= Exercice 4 =================
// La piste découpée en huit éléments en série, numérotés de A vers B.
const FIG_PISTE_DECOUPE = (() => {
  const g = grid(22, 50, 16, 20, 10), p = (c, r) => `${g.X(c)} ${g.Y(r)}`;
  const n = (x, y, s, a = 'middle') => T(x, y, s, a, AC);
  const cut = (c0, r0, c1, r1) => W([g.X(c0), g.Y(r0)], [g.X(c1), g.Y(r1)]);
  return svg(540, 290,
    g.lines
    + `<path d="M${p(6, 1)} L${p(11, 1)} L${p(11, 2)} L${p(18, 2)} L${p(18, 7)} L${p(17, 7)} L${p(17, 3)} L${p(6, 3)} Z" ${POLY}/>`
    + METAL(g.cells(0, 1, 6, 2) + g.cells(17, 6, 17, 8))
    + g.contact(6.5, 1.5) + g.contact(6.5, 2.5) + g.contact(17.5, 6.5)
    + col(SUN, cut(6, 0.6, 6, 3.4) + cut(7, 0.6, 7, 3.4) + cut(11, 0.6, 11, 3.4) + cut(17, 1.6, 17, 3) + cut(17, 3, 18.4, 3) + cut(16.6, 6, 18.4, 6) + cut(16.6, 7, 18.4, 7), 2.2)
    + `<path d="M${p(2, 1)} L${p(2, 3)} M${p(4, 1)} L${p(4, 3)} M${p(9, 1)} L${p(9, 3)}" stroke="${SUN}" stroke-dasharray="4 4" stroke-width="1.2"/>`
    + n(g.X(3), g.Y(1) - 8, '1') + n(g.X(6.5), g.Y(1) - 8, '2') + n(g.X(9), g.Y(1) - 8, '3') + n(g.X(14), g.Y(2) - 8, '4')
    + n(g.X(18) + 12, g.Y(2.5) + 4.5, '5', 'start') + n(g.X(18) + 12, g.Y(4.5) + 4.5, '6', 'start') + n(g.X(18) + 12, g.Y(6.5) + 4.5, '7', 'start') + n(g.X(18) + 12, g.Y(7.5) + 4.5, '8', 'start')
    + T(g.X(0) - 8, g.Y(2) + 4.5, 'A', 'end') + T(g.X(17.5), g.Y(9) + 16, 'B')
    + col(AC, W([g.X(1), g.Y(4)], [g.X(5), g.Y(4)]) + arrowR(g.X(5), g.Y(4))) + n(g.X(3), g.Y(4) + 18, 'courant')
    + legend(130, 262, [['M', 'Métal 1'], ['C', 'Contact'], ['G', 'Polysilicium']]));
})();

// ================= Exercice 5 =================
// Échelle RC : sous le schéma, la résistance que traverse la décharge de chaque capacité.
const FIG_ELMORE_VU = (() => {
  const bar = (x2, y, s) => col(AC, W([98, y], [x2, y]) + W([98, y - 4], [98, y + 4]) + W([x2, y - 4], [x2, y + 4])) + T(x2 + 10, y + 4.5, s, 'start', AC);
  return svg(540, 262,
    W([60, 60], [98, 60]) + rh(120, 60) + W([142, 60], [218, 60]) + rh(240, 60) + W([262, 60], [338, 60]) + rh(360, 60) + W([382, 60], [470, 60])
    + [180, 300, 420].map((x, i) => dot(x, 60) + W([x, 60], [x, 101]) + cap(x, 105) + W([x, 109], [x, 150]) + dot(x, 150)
      + T(x + 16, 110, `${it('C', i + 1)} = ${i < 2 ? 2 : 10} pF`, 'start')
      + T(x - 60, 42, `${it('R', i + 1)} = 5 kΩ`)).join('')
    + W([60, 60], [60, 150], [420, 150]) + dot(60, 150) + W([60, 150], [60, 160]) + gnd(60, 160)
    + T(478, 64.5, 'sortie', 'start') + T(60, 190, 'masse')
    + bar(142, 204, `${it('C', 1)} voit ${it('R', 1)} = 5 kΩ`)
    + bar(262, 226, `${it('C', 2)} voit ${it('R', 1)} + ${it('R', 2)} = 10 kΩ`)
    + bar(382, 248, `${it('C', 3)} voit 15 kΩ`));
})();
// Coût total des trois méthodologies en fonction du nombre de circuits N.
const FIG_COUTS = (() => {
  const X = (n) => 70 + n * 0.04, Y = (c) => 240 - c * 0.005;
  const L = (n1, c1, n2, c2) => W([X(n1), Y(c1)], [X(n2), Y(c2)]);
  return svg(560, 290,
    W([X(0), Y(0)], [X(10500), Y(0)]) + arrowR(X(10500), Y(0)) + W([X(0), Y(0)], [X(0), Y(41500)]) + `<path d="M${X(0) - 4} ${Y(41500) + 8} L${X(0)} ${Y(41500)} L${X(0) + 4} ${Y(41500) + 8}"/>`
    + [10000, 20000, 30000, 40000].map((c) => W([X(0) - 4, Y(c)], [X(0), Y(c)]) + T(X(0) - 8, Y(c) + 4.5, `${c / 1000} 000`, 'end')).join('')
    + [2000, 7000, 10000].map((n) => W([X(n), Y(0)], [X(n), Y(0) + 4]) + T(X(n), Y(0) + 18, n === 10000 ? '10 000' : `${n / 1000} 000`)).join('')
    + T(X(10500) + 6, Y(0) + 18, it('N'), 'start') + T(X(0) + 8, Y(41500) + 6, 'coût total', 'start')
    + L(0, 20000, 10000, 30000) + T(X(10000) + 6, Y(30000) + 10, 'manuelle', 'start')
    + col(AC, L(0, 6000, 10000, 36000)) + T(X(10000) + 6, Y(36000) + 2, 'semi-auto.', 'start', AC)
    + col(SUN, L(0, 1000, 3000, 40000)) + T(X(3000) + 8, Y(40000) + 6, 'automatisée', 'start', SUN)
    + `<path d="M${X(2000)} ${Y(0)} L${X(2000)} ${Y(12000)} M${X(7000)} ${Y(0)} L${X(7000)} ${Y(27000)}" stroke-dasharray="4 4" stroke-width="1"/>`
    + dot(X(2000), Y(12000), AC) + dot(X(7000), Y(27000)) + dot(X(500), Y(7500), SUN)
    + T(X(7000) - 8, Y(27000) - 10, '27 000', 'end') + T(X(2000) + 10, Y(12000) + 16, '12 000', 'start', AC));
})();

export default {
  'elec-td10': {
    // ---------- Exercice 1 ----------
    '0.0': [
      { t: String.raw`Ce qu'on cherche et la méthode`, b: [
        { p: String.raw`$C_{OUT}$ est la capacité parasite entre la sortie $S$ et la masse. Rappel du cours : $C_{OUT}$ = somme, sur tous les matériaux reliés à la sortie, de (capacité par $\lambda^2$) $\times$ (surface).` },
        { list: [
          String.raw`Étape A : trouver tout ce qui est relié électriquement à $S$.`,
          String.raw`Étape B : compter les carreaux de chaque couche.`,
          String.raw`Étape C : convertir en $\lambda^2$, multiplier par la capacité de la couche, additionner.`,
        ] },
      ] },
      { t: String.raw`Suivre le métal depuis S pour trouver le nœud de sortie`, b: [
        { p: String.raw`Pars de l'étiquette $S$ et remonte la piste de métal. Elle fait deux choses : elle monte vers la diffusion P et elle descend vers la diffusion N. À chaque bout, un contact (carré plein) la relie à la diffusion du dessous.` },
        { svg: FIG_NOR_COMPTE, cap: String.raw`Le métal de sortie est entouré. Les nombres donnent les carreaux de métal de chaque morceau.` },
        { list: [
          String.raw`En haut : le contact touche la zone de diffusion P à droite de la grille $B$. C'est le drain du pMOS $B$.`,
          String.raw`En bas : le contact touche la zone de diffusion N entre les deux grilles. C'est le drain commun aux deux nMOS.`,
        ] },
        { p: String.raw`Une zone de diffusion s'arrête à la grille : le polysilicium la coupe en zones séparées. On ne prend donc que la zone qui porte le contact, pas toute la bande.` },
      ] },
      { t: String.raw`Ce qu'on ne compte pas`, b: [
        { list: [
          String.raw`Le polysilicium : ce sont les grilles $A$ et $B$, donc les entrées.`,
          String.raw`Les diffusions reliées par un contact au rail $V_{DD}$ ou au rail de masse : ce sont les sources.`,
          String.raw`La zone de diffusion P entre les deux grilles : elle n'a pas de contact, c'est le nœud interne entre les deux pMOS.`,
          String.raw`Le métal des rails et de leurs descentes.`,
        ] },
      ] },
      { t: String.raw`Compter les carreaux, couche par couche`, b: [
        { list: [
          String.raw`Diffusion P (drain du pMOS $B$) : 2 carreaux de large sur 2 de haut, soit $2\times 2 = 4$ carreaux.`,
          String.raw`Diffusion N (entre les grilles) : 2 sur 2, soit 4 carreaux.`,
          String.raw`Contacts : 2 contacts, chacun de la surface d'un carreau, soit 2 carreaux.`,
          String.raw`Métal : 4 (au-dessus du drain P) + 3 (descente) + 12 (piste horizontale) + 2 (descente vers le drain N) + 4 (au-dessus du drain N) $= 25$ carreaux.`,
        ] },
        { p: String.raw`Le métal passe au-dessus des diffusions et des contacts. La règle de l'énoncé dit que chaque couche compte : ces carreaux sont comptés une fois en métal et une fois en diffusion (ou en contact).` },
      ] },
      { t: String.raw`Convertir en surface puis en capacité`, b: [
        { svg: FIG_CARREAU, cap: String.raw`Un carreau de côté $2\lambda$ contient quatre carrés de côté $\lambda$.` },
        { list: [
          String.raw`Diffusion P : $4\times 4\lambda^2 = 16\lambda^2$, puis $16\times 0{,}10 = 1{,}6\ \mathrm{pF}$.`,
          String.raw`Diffusion N : $4\times 4\lambda^2 = 16\lambda^2$, puis $16\times 0{,}15 = 1{,}5 + 0{,}9 = 2{,}4\ \mathrm{pF}$.`,
          String.raw`Contacts : $2\times 4\lambda^2 = 8\lambda^2$, puis $8\times 0{,}5 = 4\ \mathrm{pF}$.`,
          String.raw`Métal : $25\times 4\lambda^2 = 100\lambda^2$, puis $100\times 0{,}02 = 2\ \mathrm{pF}$.`,
        ] },
      ] },
      { t: String.raw`Additionner et contrôler`, b: [
        { f: String.raw`C_{OUT} = 1{,}6 + 2{,}4 + 4 + 2 = 4 + 4 + 2 = 10\ \mathrm{pF}` },
        { p: String.raw`Contrôle : les deux contacts pèsent 4 pF sur 10 alors qu'ils n'occupent que 2 carreaux. C'est normal, leur capacité par $\lambda^2$ est 25 fois celle du métal. Un oubli de contact se voit tout de suite sur le total.` },
        { warn: String.raw`Si tu trouves 5 pF, tu as pris $2\lambda^2$ par carreau. Si tu trouves plus de 10 pF, tu as sans doute compté du polysilicium ou une source.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Lire la bande de diffusion P de gauche à droite`, b: [
        { p: String.raw`Règle de lecture d'un masque : chaque fois que le polysilicium croise une diffusion, il y a un transistor. La grille est le polysilicium, la source et le drain sont les deux zones de diffusion de part et d'autre.` },
        { p: String.raw`Bande P (en haut, donc des pMOS) : contact vers $V_{DD}$, grille $A$, zone sans contact, grille $B$, contact vers la sortie.` },
        { p: String.raw`Pour aller de $V_{DD}$ à $S$, le courant doit traverser le pMOS $A$ puis le pMOS $B$ : ils sont en série.` },
      ] },
      { t: String.raw`Lire la bande de diffusion N`, b: [
        { p: String.raw`Bande N (en bas, donc des nMOS) : contact vers la masse, grille $A$, contact vers la sortie, grille $B$, contact vers la masse.` },
        { p: String.raw`La sortie est au milieu. Elle rejoint la masse soit par le nMOS $A$ (à gauche), soit par le nMOS $B$ (à droite) : les deux nMOS sont en parallèle.` },
      ] },
      { t: String.raw`Reconnaître la porte et placer la capacité`, b: [
        { p: String.raw`Rappel du cours : réseau P en série et réseau N en parallèle, c'est la NOR. On le vérifie : réseau N, $\bar S = A + B$ ; réseau P, $S = \bar A\cdot\bar B$. Les deux réseaux sont bien duaux.` },
        { p: String.raw`$C_{OUT}$ est une capacité vers la masse : tu la dessines entre le fil de sortie et la masse, comme sur le schéma de la correction.` },
      ] },
      { t: String.raw`Pire chemin de chaque réseau`, b: [
        { p: String.raw`Un MOS passant se remplace par sa résistance. Rappel du cours : en série on additionne ; en parallèle, le pire cas est celui où un seul transistor conduit.` },
        { svg: FIG_NOR_RC, cap: String.raw`Montée : $C_{OUT}$ se charge depuis $V_{DD}$ à travers les deux pMOS. Descente, pire cas : elle se décharge à travers un seul nMOS.` },
        { list: [
          String.raw`Réseau P : $R_P + R_P = 2\times 12 = 24\ \mathrm{k\Omega}$. Il n'y a qu'un chemin, c'est forcément le pire.`,
          String.raw`Réseau N : si une seule entrée est à 1 (par exemple $A = 1$, $B = 0$), un seul nMOS conduit : $R_N = 6\ \mathrm{k\Omega}$.`,
        ] },
        { warn: String.raw`Si $A = B = 1$, les deux nMOS conduisent et la résistance tombe à $3\ \mathrm{k\Omega}$. C'est le meilleur cas, pas le pire : on ne le retient pas.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`La formule du cours et ce qu'elle veut dire`, b: [
        { p: String.raw`La sortie est un circuit RC. Elle descend avec la constante de temps $R_{\text{réseau N}}\,C_{OUT}$ et monte avec $R_{\text{réseau P}}\,C_{OUT}$. Le délai de la porte est la moyenne des deux :` },
        { f: String.raw`\tau = \frac{R_{\text{réseau N}} + R_{\text{réseau P}}}{2}\,C_{OUT}`, n: String.raw`Avec les résistances des pires chemins trouvées juste avant : $R_N = 6\ \mathrm{k\Omega}$ et $2\,R_P = 24\ \mathrm{k\Omega}$.` },
      ] },
      { t: String.raw`Les deux temps séparément`, b: [
        { list: [
          String.raw`Descente : $6\ \mathrm{k\Omega}\times 10\ \mathrm{pF} = 60\ \mathrm{ns}$.`,
          String.raw`Montée : $24\ \mathrm{k\Omega}\times 10\ \mathrm{pF} = 240\ \mathrm{ns}$.`,
        ] },
        { p: String.raw`Pour l'unité, sépare les puissances de dix : $1\ \mathrm{k\Omega}\times 1\ \mathrm{pF} = 10^{3}\times 10^{-12} = 10^{-9}\ \mathrm{s} = 1\ \mathrm{ns}$. Retiens : des kilo-ohms fois des picofarads donnent des nanosecondes.` },
      ] },
      { t: String.raw`La moyenne`, b: [
        { f: String.raw`\tau = \frac{60 + 240}{2} = \frac{300}{2} = 150\ \mathrm{ns}` },
        { p: String.raw`C'est le même calcul que dans la correction : $\frac{6 + 24}{2} = 15\ \mathrm{k\Omega}$, puis $15\times 10 = 150\ \mathrm{ns}$.` },
        { p: String.raw`Contrôle : le résultat est entre 60 et 240 ns, exactement au milieu. La montée est 4 fois plus lente que la descente, à cause des deux pMOS en série.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Dessiner la NAND : on échange série et parallèle`, b: [
        { p: String.raw`Rappel du cours : NAND, $S = \overline{A\cdot B}$. Réseau N : $\bar S = A\cdot B$, deux nMOS en série. Réseau P : $S = \bar A + \bar B$, deux pMOS en parallèle. C'est la NOR à l'envers.` },
        { svg: FIG_NAND, cap: String.raw`Porte NAND avec la même capacité de sortie.` },
      ] },
      { t: String.raw`Pires chemins de la NAND`, b: [
        { list: [
          String.raw`Réseau N : deux nMOS en série, $2\,R_N = 2\times 6 = 12\ \mathrm{k\Omega}$.`,
          String.raw`Réseau P : deux pMOS en parallèle, pire cas un seul, $R_P = 12\ \mathrm{k\Omega}$.`,
        ] },
      ] },
      { t: String.raw`Délai de la NAND`, b: [
        { f: String.raw`\tau_{NAND} = \frac{12 + 12}{2}\ \mathrm{k\Omega}\times 10\ \mathrm{pF} = 12\times 10 = 120\ \mathrm{ns}` },
      ] },
      { t: String.raw`Comparer et conclure`, b: [
        { p: String.raw`Somme des deux pires chemins : $R_N + 2\,R_P = 30\ \mathrm{k\Omega}$ pour la NOR, $2\,R_N + R_P = 24\ \mathrm{k\Omega}$ pour la NAND. La différence vient de ce qu'on double : la NOR double $R_P$ (la grande), la NAND double $R_N$ (la petite).` },
        { p: String.raw`Donc 120 ns contre 150 ns : la NAND est plus rapide. Comme un pMOS est plus résistif qu'un nMOS, on évite de mettre des pMOS en série, et on préfère la NAND à la NOR.` },
      ] },
    ],

    // ---------- Exercice 2 ----------
    '1.0': [
      { t: String.raw`Identifier chaque porte et son délai`, b: [
        { p: String.raw`Sur la figure, le petit rond en sortie veut dire que la porte inverse. Forme en D avec un rond : NAND. Forme en bouclier avec un rond : NOR. Triangle avec un rond : inverseur.` },
        { list: [
          String.raw`G1 et G5 : NAND, 2 unités.`,
          String.raw`G2, G4 et G7 : NOR, 3 unités.`,
          String.raw`G3 et G6 : inverseurs, 1 unité.`,
        ] },
      ] },
      { t: String.raw`La règle pour avancer`, b: [
        { p: String.raw`Rappel du cours : on cumule les délais porte par porte ; quand deux signaux arrivent sur une porte, on garde le plus tardif. Une porte ne peut donner sa sortie que quand toutes ses entrées sont prêtes.` },
        { f: String.raw`t_{\text{sortie}} = \max(t_{\text{entrées}}) + \text{délai de la porte}` },
        { p: String.raw`On traite les portes de gauche à droite, pour que les entrées d'une porte soient toujours déjà calculées.` },
      ] },
      { t: String.raw`Première colonne : G1, G2, G3`, b: [
        { p: String.raw`Leurs entrées sont $a$, $b$, $c$, $d$, toutes prêtes à $t = 0$.` },
        { list: [
          String.raw`G1 : $0 + 2 = 2$.`,
          String.raw`G2 : $0 + 3 = 3$.`,
          String.raw`G3 : $0 + 1 = 1$.`,
        ] },
      ] },
      { t: String.raw`Portes suivantes : G4, G5, G6, G7`, b: [
        { list: [
          String.raw`G4 reçoit G1 (prête à 2) et G2 (prête à 3) : $\max(2, 3) + 3 = 6$.`,
          String.raw`G5 reçoit G2 (3) et G3 (1) : $\max(3, 1) + 2 = 5$.`,
          String.raw`G6 reçoit G4 (6) : $6 + 1 = 7$.`,
          String.raw`G7 reçoit G6 (7) et G5 (5) : $\max(7, 5) + 3 = 10$.`,
        ] },
        { p: String.raw`La sortie $S$ est prête à $t = 10$ : le délai du circuit est de 10 unités.` },
      ] },
      { t: String.raw`Retrouver le chemin critique en remontant depuis S`, b: [
        { p: String.raw`Pars de la sortie et, à chaque porte, remonte par l'entrée la plus tardive, celle qui a fixé le max.` },
        { list: [
          String.raw`G7 : l'entrée tardive est G6 (7 contre 5).`,
          String.raw`G6 : une seule entrée, G4.`,
          String.raw`G4 : l'entrée tardive est G2 (3 contre 2).`,
          String.raw`G2 : ses entrées sont $b$ et $c$, prêtes en même temps.`,
        ] },
        { svg: FIG_CRITIQUE, cap: String.raw`En jaune, le chemin critique (ici tracé depuis $b$ ; depuis $c$, il est aussi long).` },
        { p: String.raw`Chemin critique : $b$ ou $c$, puis G2, G4, G6, G7. Contrôle en additionnant ses délais : $3 + 3 + 1 + 3 = 10$.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Lister tous les chemins entre une entrée et S`, b: [
        { p: String.raw`Il faut que tous les chemins durent 7 au plus, pas seulement le chemin critique. On les liste en partant de chaque porte de la première colonne.` },
        { list: [
          String.raw`G1, G4, G6, G7 : $2 + 3 + 1 + 3 = 9$.`,
          String.raw`G2, G4, G6, G7 : $3 + 3 + 1 + 3 = 10$.`,
          String.raw`G2, G5, G7 : $3 + 2 + 3 = 8$.`,
          String.raw`G3, G5, G7 : $1 + 2 + 3 = 6$.`,
        ] },
        { p: String.raw`Les trois premiers dépassent 7. Il faut gagner 3 unités sur le chemin de 10, 2 sur celui de 9 et 1 sur celui de 8.` },
      ] },
      { t: String.raw`Ce que rapporte chaque porte`, b: [
        { p: String.raw`Diviser le délai par deux fait gagner la moitié du délai :` },
        { list: [
          String.raw`une NOR (G2, G4, G7) : 3 devient 1,5, gain de 1,5 ;`,
          String.raw`une NAND (G1, G5) : 2 devient 1, gain de 1 ;`,
          String.raw`un inverseur (G3, G6) : 1 devient 0,5, gain de 0,5.`,
        ] },
      ] },
      { t: String.raw`Une seule porte ne suffit pas`, b: [
        { p: String.raw`Le chemin de 10 doit perdre 3 unités. Une seule porte fait gagner au mieux 1,5 : il resterait $10 - 1{,}5 = 8{,}5$, encore au-dessus de 7. Il faut donc au moins deux portes.` },
      ] },
      { t: String.raw`Quelles deux portes : le raisonnement`, b: [
        { p: String.raw`Avec deux portes, le chemin de 10 (G2, G4, G6, G7) ne peut perdre 3 que si les deux portes sont deux de ses NOR : $1{,}5 + 1{,}5 = 3$. Toute paire contenant G6 gagne au plus $1{,}5 + 0{,}5 = 2$. Les candidates sont donc les paires prises dans G2, G4, G7.` },
        { list: [
          String.raw`G2 et G4 : le chemin G1, G4, G6, G7 ne contient que G4, il passe à $9 - 1{,}5 = 7{,}5$. Trop long.`,
          String.raw`G2 et G7 : le même chemin ne contient que G7, il reste à $7{,}5$. Trop long.`,
          String.raw`G4 et G7 : elles sont toutes les deux sur le chemin de 10 et sur celui de 9. À vérifier.`,
        ] },
      ] },
      { t: String.raw`Vérifier G4 et G7 sur tous les chemins`, b: [
        { list: [
          String.raw`G2, G4, G6, G7 : $3 + 1{,}5 + 1 + 1{,}5 = 7$.`,
          String.raw`G1, G4, G6, G7 : $2 + 1{,}5 + 1 + 1{,}5 = 6$.`,
          String.raw`G2, G5, G7 : $3 + 2 + 1{,}5 = 6{,}5$.`,
          String.raw`G3, G5, G7 : $1 + 2 + 1{,}5 = 4{,}5$.`,
        ] },
        { svg: FIG_RAPIDE, cap: String.raw`Instants recalculés avec G4 et G7 accélérées (délai 1,5 chacune) : la sortie est prête à $t = 7$.` },
        { p: String.raw`Tous les chemins durent 7 au plus. Réponse : 2 portes au minimum, G4 et G7, et c'est la seule paire possible.` },
      ] },
    ],

    // ---------- Exercice 3 ----------
    '2.0': [
      { t: String.raw`Les règles de lecture d'un réseau`, b: [
        { p: String.raw`Rappel du cours : série = produit ($\cdot$), parallèle = somme ($+$).` },
        { list: [
          String.raw`Réseau P : chaque pMOS de grille $A$ donne $\bar A$ (il conduit quand $A = 0$). On obtient directement $X$.`,
          String.raw`Réseau N : chaque nMOS de grille $A$ donne $A$. Le réseau N met la sortie à 0, donc on obtient $\bar X$.`,
        ] },
      ] },
      { t: String.raw`Réseau P du premier étage`, b: [
        { p: String.raw`Sur la figure de l'énoncé, entre $V_{DD}$ et $X$ il y a deux branches côte à côte : à gauche les pMOS $A$, $B$, $C$ l'un sous l'autre (série), à droite le pMOS $D$ seul.` },
        { list: [
          String.raw`Branche de gauche, en série : $\bar A\cdot\bar B\cdot\bar C$.`,
          String.raw`Branche de droite : $\bar D$.`,
          String.raw`Les deux branches sont en parallèle : on met un $+$.`,
        ] },
        { f: String.raw`X = \bar A\,\bar B\,\bar C + \bar D` },
      ] },
      { t: String.raw`Réseau N du premier étage`, b: [
        { p: String.raw`Entre $X$ et la masse : d'abord les nMOS $A$, $B$, $C$ côte à côte (parallèle), puis en dessous le nMOS $D$ (en série avec le groupe).` },
        { f: String.raw`\bar X = (A + B + C)\cdot D` },
        { warn: String.raw`N'oublie pas les parenthèses : $A + B + C\cdot D$ serait un autre circuit.` },
      ] },
      { t: String.raw`Contrôle par De Morgan`, b: [
        { p: String.raw`Les deux équations doivent décrire la même fonction. On complémente celle du réseau N, en cassant la barre deux fois (rappel : on casse la barre, le signe change) :` },
        { f: String.raw`X = \overline{(A + B + C)\cdot D} = \overline{A + B + C} + \bar D = \bar A\,\bar B\,\bar C + \bar D` },
        { p: String.raw`On retombe sur l'équation du réseau P. Autre contrôle, la dualité : $A$, $B$, $C$ sont en série en haut et en parallèle en bas ; $D$ est en parallèle en haut et en série en bas.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Ce qu'on appelle le pire chemin`, b: [
        { p: String.raw`Rappel du cours : pour un réseau mixte, on prend le chemin vers l'alimentation qui traverse le plus de transistors en série, en supposant que lui seul conduit. C'est la situation la plus lente possible, donc celle qui fixe le délai.` },
      ] },
      { t: String.raw`Réseau P : comparer les deux branches`, b: [
        { list: [
          String.raw`Branche $A$, $B$, $C$ : trois pMOS en série, $3\,R_P = 3\times 8 = 24\ \mathrm{k\Omega}$.`,
          String.raw`Branche $D$ : un pMOS, $R_P = 8\ \mathrm{k\Omega}$.`,
        ] },
        { p: String.raw`Le pire cas est celui où seule la branche de trois conduit : $A = B = C = 0$ et $D = 1$. On retient $24\ \mathrm{k\Omega}$.` },
      ] },
      { t: String.raw`Réseau N : un seul du groupe parallèle, plus D`, b: [
        { p: String.raw`Le courant traverse le groupe ($A$, $B$, $C$) puis $D$. Dans le groupe en parallèle, pire cas : un seul nMOS conduit, $R_N$. Puis $D$ en série, encore $R_N$.` },
        { f: String.raw`R_N + R_N = 2\,R_N = 2\times 4 = 8\ \mathrm{k\Omega}` },
        { svg: FIG_E3_RC, cap: String.raw`Premier étage : la capacité $C$ de sortie se charge à travers trois pMOS et se décharge à travers deux nMOS.` },
      ] },
      { t: String.raw`Calcul de $\tau_1$`, b: [
        { f: String.raw`\tau_1 = \frac{R_{\text{réseau N}} + R_{\text{réseau P}}}{2}\,C = \frac{8 + 24}{2}\ \mathrm{k\Omega}\times 5\ \mathrm{pF}` },
        { f: String.raw`\tau_1 = \frac{32}{2}\times 5 = 16\times 5 = 80\ \mathrm{ns}`, n: String.raw`$\mathrm{k\Omega}\times\mathrm{pF} = \mathrm{ns}$.` },
        { p: String.raw`Contrôle : descente $8\times 5 = 40\ \mathrm{ns}$, montée $24\times 5 = 120\ \mathrm{ns}$, moyenne $\frac{40 + 120}{2} = 80\ \mathrm{ns}$.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Reconnaître le second étage`, b: [
        { p: String.raw`Sur la figure de l'énoncé, à droite : deux pMOS $X$ et $E$ l'un sous l'autre (série) entre $V_{DD}$ et $OUT$ ; deux nMOS $X$ et $E$ côte à côte (parallèle) entre $OUT$ et la masse. Série en haut, parallèle en bas : c'est une NOR d'entrées $X$ et $E$.` },
      ] },
      { t: String.raw`Pires chemins`, b: [
        { p: String.raw`C'est exactement la situation de l'exercice 1 (même schéma RC), avec d'autres valeurs :` },
        { list: [
          String.raw`Réseau P : deux pMOS en série, $2\,R_P = 2\times 8 = 16\ \mathrm{k\Omega}$.`,
          String.raw`Réseau N : deux nMOS en parallèle, pire cas un seul, $R_N = 4\ \mathrm{k\Omega}$.`,
        ] },
      ] },
      { t: String.raw`Calcul de $\tau_2$`, b: [
        { f: String.raw`\tau_2 = \frac{4 + 16}{2}\ \mathrm{k\Omega}\times 5\ \mathrm{pF} = \frac{20}{2}\times 5 = 10\times 5 = 50\ \mathrm{ns}` },
        { p: String.raw`Contrôle : $\tau_2$ est plus petit que $\tau_1$, logique, le second étage a moins de transistors en série.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`Délai du circuit : les étages se suivent`, b: [
        { p: String.raw`Rappel du cours : le délai d'un circuit est celui du chemin le plus long. Ici, un changement sur $A$, $B$, $C$ ou $D$ doit d'abord traverser l'étage 1 pour fixer $X$, puis l'étage 2 pour fixer $OUT$.` },
        { svg: FIG_CHAINE, cap: String.raw`Le chemin le plus long traverse les deux étages : les délais s'ajoutent.` },
        { f: String.raw`\tau = \tau_1 + \tau_2 = 80 + 50 = 130\ \mathrm{ns}` },
        { p: String.raw`Le chemin qui part de $E$ ne traverse que l'étage 2 (50 ns) : il est plus court, ce n'est pas lui qui compte.` },
      ] },
      { t: String.raw`Équation du second étage`, b: [
        { p: String.raw`Une NOR d'entrées $X$ et $E$ donne $OUT = \overline{X + E}$. On casse la barre avec De Morgan :` },
        { f: String.raw`OUT = \overline{X + E} = \bar X\cdot\bar E` },
        { p: String.raw`C'est aussi ce qu'on lit sur son réseau P : pMOS $X$ en série avec pMOS $E$, soit $\bar X\cdot\bar E$.` },
      ] },
      { t: String.raw`Remplacer $\bar X$`, b: [
        { p: String.raw`Bonne nouvelle : l'expression contient $\bar X$, et on l'a déjà lue sur le réseau N du premier étage : $\bar X = (A + B + C)\cdot D$. Il suffit de la recopier.` },
        { f: String.raw`OUT = (A + B + C)\cdot D\cdot\bar E` },
        { p: String.raw`Contrôle sur un cas : $A = 1$, $D = 1$, $E = 0$. Étage 1 : le réseau N conduit (par $A$ puis $D$), donc $X = 0$. Étage 2 : $X = 0$ et $E = 0$, la NOR donne $OUT = 1$. La formule donne $(1)\cdot 1\cdot 1 = 1$ : d'accord.` },
      ] },
    ],

    // ---------- Exercice 4 ----------
    '3.0': [
      { t: String.raw`La formule du cours : on compte des carrés`, b: [
        { p: String.raw`Rappel du cours : une piste de longueur $\ell$ et de largeur $w$ a pour résistance $R = R_\square\cdot\dfrac{\ell}{w}$, où $R_\square$ est la résistance d'un carré. $\ell$ se mesure dans le sens du courant, $w$ en travers.` },
        { p: String.raw`Le rapport $\dfrac{\ell}{w}$ est le nombre de carrés mis bout à bout. Un carré vaut $R_\square$ quelle que soit sa taille.` },
        { p: String.raw`Le courant va de A vers B en traversant tout l'un après l'autre : les éléments sont en série, on additionnera leurs résistances.` },
      ] },
      { t: String.raw`Suivre le courant et découper`, b: [
        { p: String.raw`On coupe à chaque changement : de matériau, de largeur, ou de direction. Les carreaux sous un contact ne comptent ni en métal ni en polysilicium (convention de l'énoncé) : le contact les remplace.` },
        { svg: FIG_PISTE_DECOUPE, cap: String.raw`Les huit éléments en série, de A vers B. Les pointillés montrent que les éléments 1 et 3, larges de 2 carreaux, se découpent en gros carrés.` },
        { list: [
          String.raw`1 : métal A. 2 : les deux contacts côté A. 3 : polysilicium large.`,
          String.raw`4 : polysilicium étroit horizontal. 5 : le coude. 6 : polysilicium vertical.`,
          String.raw`7 : le contact côté B. 8 : métal B.`,
        ] },
      ] },
      { t: String.raw`Le métal et les contacts`, b: [
        { list: [
          String.raw`Élément 1, métal A : il reste 6 carreaux de long avant les contacts, sur 2 de large. $\dfrac{\ell}{w} = \dfrac{6}{2} = 3$ carrés, soit $3\times 0{,}1 = 0{,}3\ \Omega$.`,
          String.raw`Élément 2, contacts côté A : ils sont côte à côte, le courant se partage entre les deux, donc en parallèle : $\dfrac{5}{2} = 2{,}5\ \Omega$.`,
          String.raw`Élément 7, contact côté B : un seul, $5\ \Omega$.`,
          String.raw`Élément 8, métal B : 2 carreaux de long après le contact, sur 1 de large, 2 carrés : $2\times 0{,}1 = 0{,}2\ \Omega$.`,
        ] },
      ] },
      { t: String.raw`Le polysilicium, tronçon par tronçon`, b: [
        { list: [
          String.raw`Élément 3, tronçon large : 4 carreaux de long après les contacts, sur 2 de large. $\dfrac{4}{2} = 2$ carrés, soit $2\times 20 = 40\ \Omega$.`,
          String.raw`Élément 4, tronçon étroit horizontal : 6 carreaux de long sur 1 de large, 6 carrés : $6\times 20 = 120\ \Omega$.`,
          String.raw`Élément 5, coude : le courant tourne, le carré de coude compte pour un demi : $\dfrac{20}{2} = 10\ \Omega$.`,
          String.raw`Élément 6, tronçon vertical : 3 carreaux entre le coude et le contact, 3 carrés : $3\times 20 = 60\ \Omega$.`,
        ] },
        { warn: String.raw`Le tronçon large contient 8 carreaux mais ne vaut que 2 carrés : deux fois plus large, donc deux fois moins résistif. Ce sont les carrés qui comptent, pas les carreaux.` },
      ] },
      { t: String.raw`Additionner`, b: [
        { p: String.raw`Regroupe pour calculer de tête : d'abord le polysilicium, puis les contacts, puis le métal.` },
        { list: [
          String.raw`Polysilicium : $40 + 120 + 10 + 60 = 230\ \Omega$.`,
          String.raw`Contacts : $2{,}5 + 5 = 7{,}5\ \Omega$.`,
          String.raw`Métal : $0{,}3 + 0{,}2 = 0{,}5\ \Omega$.`,
        ] },
        { f: String.raw`R_{AB} = 230 + 7{,}5 + 0{,}5 = 238\ \Omega` },
        { p: String.raw`Contrôle : le polysilicium fait $2 + 6 + 0{,}5 + 3 = 11{,}5$ carrés, et $11{,}5\times 20 = 230\ \Omega$. L'ordre de grandeur est celui du TD (environ $200\ \Omega$).` },
      ] },
    ],
    '3.1': [
      { t: String.raw`Quelle couche domine`, b: [
        { p: String.raw`Reprends les sous-totaux de la question précédente : polysilicium $230\ \Omega$, contacts $7{,}5\ \Omega$, métal $0{,}5\ \Omega$, sur un total de 238.` },
        { p: String.raw`Le polysilicium fait presque tout. La raison est dans les données : $\dfrac{20}{0{,}1} = 200$. À forme égale, un carré de polysilicium est 200 fois plus résistif qu'un carré de métal.` },
      ] },
      { t: String.raw`Le lien avec le délai`, b: [
        { p: String.raw`Rappel du cours : le délai est une constante de temps $\tau = R\,C$. La résistance de la piste s'ajoute à celle des transistors pour charger la capacité de la porte suivante : plus $R$ est grand, plus le signal est lent.` },
        { list: [
          String.raw`Piste courte : moins de carrés, donc $R$ plus petit.`,
          String.raw`Piste en métal : chaque carré vaut $0{,}1\ \Omega$ au lieu de $20\ \Omega$.`,
        ] },
        { p: String.raw`D'où la règle : on relie les portes en métal, avec les pistes les plus courtes possible. Le polysilicium est réservé aux grilles.` },
      ] },
      { t: String.raw`Effet de la température`, b: [
        { list: [
          String.raw`Métal (conducteur) : quand la température monte, sa résistance augmente.`,
          String.raw`Polysilicium (semi-conducteur) : quand la température monte, il y a plus de porteurs libres, sa résistance diminue.`,
        ] },
        { p: String.raw`Les deux effets sont opposés. C'est la couche dominante qui décide : ici le polysilicium ($230\ \Omega$ contre $0{,}5\ \Omega$). Donc $R_{AB}$ diminue un peu, et le délai $R\,C$ aussi.` },
      ] },
    ],

    // ---------- Exercice 5 ----------
    '4.0': [
      { t: String.raw`La formule d'Elmore et comment la lire`, b: [
        { p: String.raw`Rappel du cours : avec des capacités internes entre les transistors, chaque capacité est multipliée par toute la résistance qui la sépare du rail (ici la masse), et on additionne.` },
        { svg: FIG_ELMORE_VU, cap: String.raw`Pour se vider vers la masse, la charge de chaque capacité traverse les résistances situées à sa gauche.` },
        { f: String.raw`\tau = R_1\,C_1 + (R_1 + R_2)\,C_2 + (R_1 + R_2 + R_3)\,C_3` },
      ] },
      { t: String.raw`Les résistances cumulées`, b: [
        { list: [
          String.raw`Pour $C_1$ : $R_1 = 5\ \mathrm{k\Omega}$.`,
          String.raw`Pour $C_2$ : $R_1 + R_2 = 5 + 5 = 10\ \mathrm{k\Omega}$.`,
          String.raw`Pour $C_3$ : $R_1 + R_2 + R_3 = 15\ \mathrm{k\Omega}$.`,
        ] },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`On reste en $\mathrm{k\Omega}$ et en pF : le résultat sort directement en ns.` },
        { list: [
          String.raw`$5\times 2 = 10\ \mathrm{ns}$.`,
          String.raw`$10\times 2 = 20\ \mathrm{ns}$.`,
          String.raw`$15\times 10 = 150\ \mathrm{ns}$.`,
        ] },
        { f: String.raw`\tau = 10 + 20 + 150 = 180\ \mathrm{ns}` },
      ] },
      { t: String.raw`Comparaison sans les capacités internes`, b: [
        { p: String.raw`Si on ignore $C_1$ et $C_2$, il ne reste que le dernier terme : $\tau \approx (R_1 + R_2 + R_3)\,C_3 = 15\times 10 = 150\ \mathrm{ns}$. C'est l'approximation habituelle du cours, $(\Sigma R)\cdot C_{OUT}$.` },
        { p: String.raw`Écart : $180 - 150 = 30\ \mathrm{ns}$. En proportion : $\dfrac{30}{150} = \dfrac{1}{5} = 20\ \%$ de plus. Les petites capacités internes ne sont donc pas négligeables ici.` },
      ] },
    ],
    '4.1': [
      { t: String.raw`Trois transistors identiques`, b: [
        { p: String.raw`On reprend la formule avec $R_1 = R_2 = R_3 = R$ et $C_1 = C_2 = C_3 = C$ :` },
        { f: String.raw`\tau_3 = R\,C + (2R)\,C + (3R)\,C = (1 + 2 + 3)\,RC = 6\,RC` },
      ] },
      { t: String.raw`Quatre transistors`, b: [
        { p: String.raw`On ajoute un étage : la quatrième capacité voit les quatre résistances, soit $4R$. Les trois premiers termes ne changent pas.` },
        { f: String.raw`\tau_4 = \tau_3 + (4R)\,C = 6\,RC + 4\,RC = 10\,RC` },
      ] },
      { t: String.raw`Cas général et conclusion`, b: [
        { p: String.raw`Pour $n$ transistors, le facteur est $1 + 2 + \dots + n = \dfrac{n\,(n + 1)}{2}$. Contrôle : $\dfrac{3\times 4}{2} = 6$ et $\dfrac{4\times 5}{2} = 10$.` },
        { p: String.raw`Passer de 3 à 4 transistors, c'est 33 % de transistors en plus, mais le délai passe de 6 à 10, soit 67 % de plus. Le délai croît à peu près comme $\dfrac{n^2}{2}$ : on évite les longues chaînes en série, donc les portes à beaucoup d'entrées.` },
      ] },
    ],
    '4.2': [
      { t: String.raw`Le facteur de miniaturisation S`, b: [
        { p: String.raw`Rappel du cours : on divise toutes les dimensions par $S$, à $V_{DD}$ constante. $S$ = ancienne taille sur nouvelle taille, toujours plus grand que 1.` },
        { f: String.raw`S = \frac{90}{60} = \frac{3}{2} = 1{,}5` },
      ] },
      { t: String.raw`Nouvelle fréquence`, b: [
        { p: String.raw`Tableau du cours : le délai est divisé par $S^2$, donc la fréquence est multipliée par $S^2$.` },
        { f: String.raw`S^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2{,}25` },
        { f: String.raw`f' = f\,S^2 = 400\times\frac{9}{4} = 100\times 9 = 900\ \mathrm{MHz}` },
      ] },
      { t: String.raw`Nouvelle puissance`, b: [
        { p: String.raw`Tableau du cours : la puissance est divisée par $S$ (et pas par $S^2$).` },
        { f: String.raw`P' = \frac{P}{S} = \frac{3}{1{,}5} = 3\times\frac{2}{3} = 2\ \mathrm{W}` },
        { p: String.raw`Contrôle de bon sens : en miniaturisant, le circuit va plus vite (900 contre 400 MHz) et consomme moins (2 contre 3 W). Si tu trouves l'inverse, tu as pris $S = \dfrac{60}{90}$.` },
      ] },
    ],
    '4.3': [
      { t: String.raw`Écrire le coût total de chaque méthodologie`, b: [
        { p: String.raw`Le coût a une partie fixe (la conception, payée une fois : jours $\times$ coût d'un jour, plus les coûts de départ) et une partie proportionnelle au nombre $N$ de circuits fabriqués.` },
        { list: [
          String.raw`Manuelle : fixe $100\times 100 + 10\,000 = 10\,000 + 10\,000 = 20\,000$ ; total $20\,000 + N$.`,
          String.raw`Semi-automatisée : fixe $50\times 80 + 2\,000 = 4\,000 + 2\,000 = 6\,000$ ; total $6\,000 + 3N$.`,
          String.raw`Automatisée : fixe $10\times 50 + 500 = 500 + 500 = 1\,000$ ; total $1\,000 + 13N$.`,
        ] },
      ] },
      { t: String.raw`Pour 2 000 circuits`, b: [
        { list: [
          String.raw`Manuelle : $20\,000 + 2\,000 = 22\,000$.`,
          String.raw`Semi-automatisée : $6\,000 + 3\times 2\,000 = 6\,000 + 6\,000 = 12\,000$.`,
          String.raw`Automatisée : $1\,000 + 13\times 2\,000 = 1\,000 + 26\,000 = 27\,000$.`,
        ] },
        { p: String.raw`Le plus petit total est 12 000 : la méthodologie semi-automatisée est la plus économique.` },
      ] },
      { t: String.raw`Voir les trois droites`, b: [
        { svg: FIG_COUTS, cap: String.raw`Trois droites : l'ordonnée à l'origine est le coût fixe, la pente est le coût par circuit. La plus basse à un $N$ donné est la plus économique.` },
        { p: String.raw`La manuelle part de haut mais monte le moins vite (pente 1) : elle finit forcément sous les deux autres. Il reste à trouver à partir de quel $N$.` },
      ] },
      { t: String.raw`Le seuil où la manuelle passe sous la semi-automatisée`, b: [
        { p: String.raw`On écrit l'égalité des deux coûts et on résout, une opération par ligne :` },
        { f: String.raw`20\,000 + N = 6\,000 + 3N` },
        { f: String.raw`20\,000 - 6\,000 = 3N - N \quad\Longrightarrow\quad 14\,000 = 2N \quad\Longrightarrow\quad N = 7\,000` },
        { p: String.raw`Contrôle : à $N = 7\,000$, manuelle $20\,000 + 7\,000 = 27\,000$ et semi-automatisée $6\,000 + 21\,000 = 27\,000$. Égalité.` },
      ] },
      { t: String.raw`Vérifier que l'automatisée ne gêne pas`, b: [
        { p: String.raw`Pour être la plus économique, la manuelle doit battre les deux autres. À $N = 7\,000$, l'automatisée coûte $1\,000 + 13\times 7\,000 = 1\,000 + 91\,000 = 92\,000$ : très loin au-dessus.` },
        { f: String.raw`N \geq 7\,000\ \text{circuits}` },
        { p: String.raw`Pour information : l'automatisée n'est la meilleure que pour les très petites séries. Elle croise la semi-automatisée quand $1\,000 + 13N = 6\,000 + 3N$, soit $10N = 5\,000$, $N = 500$.` },
      ] },
    ],
  },
};

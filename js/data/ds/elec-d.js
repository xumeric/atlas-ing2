// DS blancs « De l'atome à la puce » : TD9 (logique CMOS), TD10 (performances des circuits CMOS)

// ---- Petits outils pour dessiner les schémas (SVG)
const AC = 'var(--acc)', SUN = 'var(--sun)';
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
/** Nom de grandeur en italique, avec indice éventuel. */
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="none"/>`;
const gnd = (x, y) => `<path d="M${x - 11} ${y} L${x + 11} ${y} M${x - 7} ${y + 5} L${x + 7} ${y + 5} M${x - 3} ${y + 10} L${x + 3} ${y + 10}"/>`;
const vdd = (x, y) => `<path d="M${x} ${y} L${x} ${y - 10} M${x - 12} ${y - 10} L${x + 12} ${y - 10}"/>${T(x, y - 19, it('V', 'DD'))}`;
const box = (x, y, w, h, attrs = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;
/** Nom d'un signal logique ; un « ! » en tête le surmonte d'une barre (complément). */
const lab = (x, y, s, a = 'middle', c = 'currentColor') => {
  const barred = s[0] === '!', name = barred ? s.slice(1) : s, w = 9 * name.length;
  const x1 = a === 'end' ? x - w : a === 'start' ? x : x - w / 2;
  return T(x, y, it(name), a, c) + (barred ? `<path d="M${x1} ${y - 12} L${x1 + w} ${y - 12}" stroke="${c}" stroke-width="1.2"/>` : '');
};
/** Résistance horizontale (bornes en x - 22 et x + 22) et condensateur vertical (armatures en y - 4 et y + 4). */
const rh = (x, y) => box(x - 22, y - 8, 44, 16);
const cap = (x, y) => `<path d="M${x - 11} ${y - 4} L${x + 11} ${y - 4} M${x - 11} ${y + 4} L${x + 11} ${y + 4}"/>`;

// ---- Transistors MOS et réseaux série / parallèle
/** MOS vertical : bornes en (x, y - 20) et (x, y + 20), grille à gauche. Le pMOS porte le rond d'inversion. */
const mos = (x, y, type, g) => {
  const xc = x - 8, xg = x - 13, xe = x - 30;
  return `<path d="M${x} ${y - 20} L${x} ${y - 9} L${xc} ${y - 9} L${xc} ${y + 9} L${x} ${y + 9} L${x} ${y + 20} M${xg} ${y - 8} L${xg} ${y + 8}"/>`
    + (type === 'p' ? `<circle cx="${xg - 3.5}" cy="${y}" r="3.5"/><path d="M${xg - 7} ${y} L${xe} ${y}"/>` : `<path d="M${xg} ${y} L${xe} ${y}"/>`)
    + lab(xe - 4, y + 4.5, g, 'end');
};
/** Un réseau est un arbre : 'A' (un transistor de grille A), { s: [...] } (série), { p: [...] } (parallèle). */
const S = (...a) => ({ s: a }), P = (...a) => ({ p: a });
const GAP = 4, BUS = 8;
const measure = (t) => {
  if (typeof t === 'string') return { t, w: 58, ax: 48, h: 40 };
  const k = (t.s || t.p).map(measure);
  if (t.s) {
    const ax = Math.max(...k.map((c) => c.ax));
    k.forEach((c, i) => { c.gap = i > 0 && c.p && k[i - 1].p ? 10 : 0; });   // petit fil entre deux groupes parallèles
    return { s: k, ax, w: ax + Math.max(...k.map((c) => c.w - c.ax)), h: k.reduce((a, c) => a + c.h + c.gap, 0) };
  }
  let x = 0;
  for (const c of k) { c.x = x; x += c.w + GAP; }
  const last = k[k.length - 1];
  return { p: k, ax: Math.round((k[0].ax + last.x + last.ax) / 2), w: x - GAP, h: Math.max(...k.map((c) => c.h)) + 2 * BUS };
};
/** Dessine le réseau mesuré m ; ses bornes sont en (x + m.ax, y) et (x + m.ax, y + m.h). */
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
/** Porte CMOS : réseau P vers V_DD, réseau N vers la masse, sortie au point commun. Renvoie le dessin et sa taille. */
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
/** Une ou plusieurs portes CMOS côte à côte, centrées dans un cadre de largeur w. */
const cmosFig = (w, gates, gap = 40) => {
  const g = gates.map(([p, n, out, o]) => cmos(p, n, out, o)), total = g.reduce((a, c) => a + c.w, 0) + gap * (g.length - 1);
  const yO = Math.max(...g.map((c) => c.yO)), h = Math.max(...g.map((c) => c.h + yO - c.yO));
  let x = Math.round((w - total) / 2), b = '';
  gates.forEach(([p, n, out, o], i) => { b += cmos(p, n, out, { ...o, x, y: yO - g[i].yO }).b; x += g[i].w + gap; });
  return svg(w, h, b);
};

// ---- Portes logiques (entrées à gauche, sortie à droite)
const BUB = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5"/>`;
/** Inverseur : entrée (x, y), sortie (x + 27, y). */
const gNot = (x, y) => `<path d="M${x} ${y - 11} L${x} ${y + 11} L${x + 20} ${y} Z"/>${BUB(x + 23.5, y)}`;
/** AND (sortie x + 31) ou NAND (sortie x + 38) : entrées (x, y - 8) et (x, y + 8). */
const gAnd = (x, y, inv) => `<path d="M${x} ${y - 15} L${x + 16} ${y - 15} A15 15 0 0 1 ${x + 16} ${y + 15} L${x} ${y + 15} Z"/>${inv ? BUB(x + 34.5, y) : ''}`;
/** OR (sortie x + 34) ou NOR (sortie x + 41) : entrées (x + 3, y - 8) et (x + 3, y + 8). */
const gOr = (x, y, inv) => `<path d="M${x} ${y - 15} Q${x + 20} ${y - 15} ${x + 34} ${y} Q${x + 20} ${y + 15} ${x} ${y + 15} Q${x + 9} ${y} ${x} ${y - 15} Z"/>${inv ? BUB(x + 37.5, y) : ''}`;

// ---- Layouts façon TD9 : rails en métal, deux diffusions, grilles verticales en polysilicium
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
/**
 * order : grilles de gauche à droite. pn, nn : ce à quoi est reliée chaque zone de diffusion (une de plus que de grilles) :
 * 'V' rail (V_DD en haut, masse en bas), 'O' sortie, 'S' nœud interne ponté en métal, '-' pas de contact.
 */
const mask = (order, pn, nn, out) => {
  const n = order.length, pitch = 76, x0 = 108, xn = (k) => x0 + k * pitch, xe = xn(n) + 44;
  const Y = { vdd: 30, pd: 78, out: 136, nd: 190, gnd: 246 };
  let metal = box(x0 - 44, Y.vdd, n * pitch + 88, 14) + box(x0 - 44, Y.gnd, n * pitch + 88, 14), cont = '';
  const side = (nodes, isP) => {
    const yd = isP ? Y.pd : Y.nd, sIdx = nodes.flatMap((c, i) => (c === 'S' ? [i] : []));
    let ys = 0;
    if (sIdx.length) {
      const inside = nodes.slice(sIdx[0] + 1, sIdx[sIdx.length - 1]);
      const railSide = isP ? 54 : 218, outSide = isP ? 106 : 166;
      ys = inside.includes('V') ? outSide : railSide;
      metal += box(xn(sIdx[0]) - 6, ys, xn(sIdx[sIdx.length - 1]) - xn(sIdx[0]) + 12, 10);
    }
    nodes.forEach((c, k) => {
      if (c === '-') return;
      const x = xn(k);
      const [y1, y2] = c === 'V' ? (isP ? [Y.vdd + 14, yd + 18] : [yd, Y.gnd])
        : c === 'O' ? (isP ? [yd, Y.out + 10] : [Y.out, yd + 18])
        : ys < yd ? [ys, yd + 18] : [yd, ys + 10];
      metal += box(x - 6, y1, 12, y2 - y1);
      cont += box(x - 4.5, yd + 4.5, 9, 9, CONT);
    });
  };
  side(pn, true); side(nn, false);
  const xo = Math.min(...[...pn, ...nn].flatMap((c, i) => (c === 'O' ? [xn(i % (n + 1))] : [])));
  metal += box(xo - 6, Y.out, xe - xo + 6, 10);
  const b = box(x0 - 18, Y.pd, n * pitch + 36, 18, DIFP) + box(x0 - 18, Y.nd, n * pitch + 36, 18, DIFN)
    + order.map((g, i) => box(xn(i) + pitch / 2 - 6, 50, 12, 186, POLY) + lab(xn(i) + pitch / 2, 20, g)).join('')
    + METAL(metal) + cont
    + T(x0 - 52, Y.vdd + 12, it('V', 'DD'), 'end') + T(x0 - 52, Y.gnd + 12, 'masse', 'end') + lab(xe + 8, Y.out + 10, out, 'start')
    + legend(8, 280, [['P', 'diffusion P+'], ['N', 'diffusion N+'], ['G', 'polysilicium'], ['M', 'métal 1'], ['C', 'contact']]);
  return svg(xe + 40, 304, b);
};

// ---- Quadrillages (TD10) : u = côté d'un carreau, (ox, oy) = coin haut gauche
const grid = (u, ox, oy, cols, rows) => {
  const X = (c) => ox + c * u, Y = (r) => oy + r * u;
  let lines = '';
  for (let c = 0; c <= cols; c++) lines += `M${X(c)} ${Y(0)} L${X(c)} ${Y(rows)} `;
  for (let r = 0; r <= rows; r++) lines += `M${X(0)} ${Y(r)} L${X(cols)} ${Y(r)} `;
  return {
    X, Y,
    lines: `<path d="${lines.trim()}" stroke-width="0.6" stroke-opacity="0.22"/>`,
    /** Rectangle couvrant les carreaux (c0, r0) à (c1, r1) inclus. */
    cells: (c0, r0, c1, r1, attrs = '') => box(X(c0), Y(r0), (c1 - c0 + 1) * u, (r1 - r0 + 1) * u, attrs),
    /** Contact de la taille d'un carreau, centré en (c, r) (coordonnées de quadrillage, demi-entiers admis). */
    contact: (c, r) => box(X(c) - u / 2 + 2, Y(r) - u / 2 + 2, u - 4, u - 4, CONT),
  };
};

// ================= TD9 =================
// Exercice 1 : Y = non(A + B) + non(A).non(C + D)
const FIG_LOGIGRAMME = svg(520, 215,
  lab(30, 48.5, 'A', 'end') + lab(30, 64.5, 'B', 'end') + lab(30, 158.5, 'C', 'end') + lab(30, 174.5, 'D', 'end')
  + W([38, 44], [153, 44]) + W([38, 60], [153, 60]) + gOr(150, 52, true)
  + dot(80, 44) + W([80, 44], [80, 104], [150, 104]) + gNot(150, 104)
  + W([38, 154], [153, 154]) + W([38, 170], [153, 170]) + gOr(150, 162, true)
  + W([177, 104], [230, 104], [230, 125], [270, 125]) + W([191, 162], [230, 162], [230, 141], [270, 141]) + gAnd(270, 133)
  + W([191, 52], [350, 52], [350, 84], [393, 84]) + W([301, 133], [350, 133], [350, 100], [393, 100]) + gOr(390, 92)
  + W([424, 92], [468, 92]) + lab(476, 96.5, 'Y', 'start')
  + T(170, 26, 'NOR') + T(163, 84, 'NOT') + T(170, 196, 'NOR') + T(285, 109, 'AND') + T(405, 68, 'OR'));
const E1_P = S('A', P('B', S('C', 'D'))), E1_N = P('A', S('B', P('C', 'D')));
const FIG_E1_CMOS = cmosFig(400, [[E1_P, E1_N, 'Y']]);
const FIG_E1_LAYOUT = mask(['A', 'B', 'D', 'C'], ['V', 'S', 'O', '-', 'S'], ['V', 'O', 'S', 'V', 'S'], 'Y');
// Exercice 2 : lecture
const E2_P = P(S('A', P('B', 'C')), S('D', 'E')), E2_N = S(P('A', S('B', 'C')), P('D', 'E'));
const FIG_E2_C1 = cmosFig(420, [[E2_P, E2_N, 'Y']]);
const FIG_E2_C2 = cmosFig(420, [[S('A', 'B'), P('A', 'B'), 'X'], ['X', 'X', 'S']], 50);
// Exercice 3 : layout mystère
const FIG_E3_LAYOUT = mask(['A', 'B', 'C', 'D'], ['V', '-', 'O', 'V', 'O'], ['S', 'V', 'S', '-', 'O'], 'Y');
const FIG_E3_CMOS = cmosFig(400, [[P(S('A', 'B'), 'C', 'D'), S(P('A', 'B'), 'C', 'D'), 'Y']]);
const FIG_COUPE = svg(520, 215,
  box(60, 96, 400, 96, 'fill="currentColor" fill-opacity="0.06"')
  + box(110, 96, 100, 34, DIFN) + box(310, 96, 100, 34, DIFN)
  + box(204, 88, 112, 8, 'fill="currentColor" fill-opacity="0.25" stroke-width="1"') + box(204, 62, 112, 26, POLY)
  + box(140, 66, 30, 30, 'fill="currentColor" fill-opacity="0.3" stroke-width="1"') + box(350, 66, 30, 30, 'fill="currentColor" fill-opacity="0.3" stroke-width="1"')
  + W([155, 66], [155, 44]) + W([260, 62], [260, 44]) + W([365, 66], [365, 44])
  + T(155, 20, 'source') + T(155, 36, '(métal 1)') + T(260, 20, 'grille') + T(260, 36, '(polysilicium)') + T(365, 20, 'drain') + T(365, 36, '(métal 1)')
  + T(160, 118, 'N+') + T(360, 118, 'N+') + T(260, 172, 'substrat P')
  + `<path d="M214 106 L306 106" stroke="${AC}" stroke-dasharray="5 4"/>` + T(260, 124, 'canal', 'middle', AC)
  + W([318, 92], [432, 78]) + T(438, 74, 'oxyde de', 'start') + T(438, 90, 'grille (mince)', 'start')
  + T(260, 208, 'contacts posés sur les deux zones N+'));
// Exercice 4 : comparateur d'égalité (XNOR)
const FIG_E4_CMOS = cmosFig(560, [['A', 'A', '!A'], ['B', 'B', '!B'], [P(S('A', 'B'), S('!A', '!B')), S(P('A', 'B'), P('!A', '!B')), 'E']], 34);

// ================= TD10 =================
// Exercice 1 : masque d'une porte NOR, 1 carreau = 2 lambda
const FIG_NOR_MASQUE = (hl) => {
  const g = grid(16, 44, 14, 17, 20);
  const outMetal = g.cells(8, 5, 9, 6) + g.cells(9, 7, 9, 9) + g.cells(5, 10, 16, 10) + g.cells(5, 11, 5, 12) + g.cells(5, 13, 6, 14);
  const railMetal = g.cells(0, 0, 12, 1) + g.cells(0, 18, 12, 19) + g.cells(2, 2, 3, 6) + g.cells(2, 13, 3, 17) + g.cells(8, 13, 9, 17);
  const lx = 344;
  return svg(500, 348,
    g.lines + g.cells(2, 5, 9, 6, DIFP) + g.cells(2, 13, 9, 14, DIFN)
    + g.cells(4, 3, 4, 16, POLY) + g.cells(7, 3, 7, 16, POLY)
    + METAL(railMetal + outMetal)
    + (hl ? `<g stroke="${AC}" stroke-width="2">${W([g.X(8), g.Y(5)], [g.X(10), g.Y(5)], [g.X(10), g.Y(10)], [g.X(17), g.Y(10)], [g.X(17), g.Y(11)], [g.X(6), g.Y(11)], [g.X(6), g.Y(13)], [g.X(7), g.Y(13)], [g.X(7), g.Y(15)], [g.X(5), g.Y(15)], [g.X(5), g.Y(10)], [g.X(9), g.Y(10)], [g.X(9), g.Y(7)], [g.X(8), g.Y(7)], [g.X(8), g.Y(5)])}</g>` : '')
    + [[3, 6], [9, 6], [3, 14], [6, 14], [9, 14]].map(([c, r]) => g.contact(c, r)).join('')
    + lab(g.X(4.5), g.Y(2.5) + 4, 'A') + lab(g.X(7.5), g.Y(2.5) + 4, 'B') + lab(g.X(17) + 8, g.Y(10.5) + 4.5, 'S', 'start')
    + T(g.X(0) - 6, g.Y(1) + 4.5, it('V', 'DD'), 'end') + T(g.X(13) + 6, g.Y(19) + 4.5, 'masse', 'start')
    + [['M', 'Métal 1'], ['C', 'Contact'], ['G', 'Polysilicium'], ['P', 'Diffusion P+'], ['N', 'Diffusion N+']].map((e, i) => legend(lx + 36, 60 + 30 * i, [e])).join('')
    + T(g.X(8.5), g.Y(20) + 16, 'quadrillage : 1 carreau = 2λ de côté'));
};
const FIG_NOR_EQ = cmosFig(400, [[S('A', 'B'), P('A', 'B'), 'S', { cout: true }]]);
// Exercice 2 : chemin critique
const FIG_CHEMIN = (times) => {
  const t = (x, y, v) => (times ? T(x, y, `t = ${v}`, 'middle', AC) : '');
  return svg(580, 240,
    lab(28, 46.5, 'a', 'end') + lab(28, 89.5, 'b', 'end') + lab(28, 132.5, 'c', 'end') + lab(28, 204.5, 'd', 'end')
    + W([36, 42], [130, 42]) + W([36, 85], [80, 85]) + dot(80, 85) + W([130, 58], [80, 58], [80, 112], [133, 112])
    + W([36, 128], [133, 128]) + W([36, 200], [130, 200])
    + gAnd(130, 50, true) + T(146, 26, 'G1') + gOr(130, 120, true) + T(146, 152, 'G2') + gNot(130, 200) + T(140, 228, 'G3')
    + W([168, 50], [222, 50], [222, 72], [273, 72]) + W([171, 120], [200, 120]) + dot(200, 120) + W([273, 88], [200, 88], [200, 162], [270, 162])
    + W([157, 200], [236, 200], [236, 178], [270, 178])
    + gOr(270, 80, true) + T(286, 56, 'G4') + gAnd(270, 170, true) + T(286, 202, 'G5')
    + W([311, 80], [366, 80]) + gNot(366, 80) + T(376, 58, 'G6')
    + W([393, 80], [430, 80], [430, 117], [463, 117]) + W([308, 170], [430, 170], [430, 133], [463, 133])
    + gOr(460, 125, true) + T(476, 101, 'G7') + W([501, 125], [540, 125]) + lab(548, 129.5, 'S', 'start')
    + t(192, 42, 2) + t(232, 128, 3) + t(196, 216, 1) + t(338, 72, 6) + t(350, 188, 5) + t(412, 72, 7) + t(524, 113, 10));
};
// Exercice 3 : deux étages
const FIG_DEUX_ETAGES = cmosFig(560, [[P(S('A', 'B', 'C'), 'D'), S(P('A', 'B', 'C'), 'D'), 'X'], [S('X', 'E'), P('X', 'E'), 'OUT']], 70);
// Exercice 4 : piste en polysilicium, quadrillage de 1 µm
const FIG_PISTE = (() => {
  const g = grid(22, 50, 16, 20, 10), p = (c, r) => `${g.X(c)} ${g.Y(r)}`;
  return svg(540, 290,
    g.lines
    + `<path d="M${p(6, 1)} L${p(11, 1)} L${p(11, 2)} L${p(18, 2)} L${p(18, 7)} L${p(17, 7)} L${p(17, 3)} L${p(6, 3)} Z" ${POLY}/>`
    + METAL(g.cells(0, 1, 6, 2) + g.cells(17, 6, 17, 8))
    + g.contact(6.5, 1.5) + g.contact(6.5, 2.5) + g.contact(17.5, 6.5)
    + T(g.X(0) - 8, g.Y(2) + 4.5, 'A', 'end') + T(g.X(17.5), g.Y(9) + 16, 'B')
    + legend(130, 262, [['M', 'Métal 1'], ['C', 'Contact'], ['G', 'Polysilicium']]));
})();
// Exercice 5 : schéma RC de la décharge à travers trois nMOS en série
const FIG_ELMORE = svg(540, 200,
  W([60, 60], [98, 60]) + rh(120, 60) + W([142, 60], [218, 60]) + rh(240, 60) + W([262, 60], [338, 60]) + rh(360, 60) + W([382, 60], [470, 60])
  + [180, 300, 420].map((x, i) => dot(x, 60) + W([x, 60], [x, 101]) + cap(x, 105) + W([x, 109], [x, 150]) + dot(x, 150)
    + T(x + 16, 110, `${it('C', i + 1)} = ${i < 2 ? 2 : 10} pF`, 'start')
    + T(x - 60, 42, `${it('R', i + 1)} = 5 kΩ`)).join('')
  + W([60, 60], [60, 150], [420, 150]) + dot(60, 150) + W([60, 150], [60, 160]) + gnd(60, 160)
  + T(478, 64.5, 'sortie', 'start') + T(60, 190, 'masse'));

export default {
  'elec-td9': {
    chapter: 'elec-7',
    td: 'TD9',
    title: String.raw`Logique CMOS : de l'équation au transistor`,
    intro: String.raw`Ce DS vérifie que tu sais passer d'une équation ou d'une table de vérité à un circuit CMOS (réseau P, réseau N, nombre de transistors, layout), et relire un schéma ou un layout pour retrouver sa fonction logique.`,
    calc: false,
    exos: [
      {
        t: String.raw`D'une équation logique au circuit CMOS, puis au layout`,
        from: String.raw`dans l'esprit du TD9, exercices 9.1 et 9.6`,
        enonce: [
          { p: String.raw`On veut réaliser en logique CMOS la fonction suivante, à quatre entrées $A$, $B$, $C$, $D$ et une sortie $Y$ :` },
          { f: String.raw`Y = \overline{A + B} + \bar A\cdot\overline{C + D}` },
        ],
        q: [
          { q: String.raw`Sans simplifier l'équation, dessine le circuit logique qui réalise $Y$ avec des portes NOT, AND, OR et NOR à deux entrées.`, pts: 1,
            corr: [
              { p: String.raw`Lis l'équation de l'intérieur vers l'extérieur. Les deux grandes barres sont deux NOR : $\overline{A + B}$ et $\overline{C + D}$. Il faut un inverseur pour fabriquer $\bar A$, une AND pour le produit $\bar A\cdot\overline{C + D}$, puis une OR pour la somme finale.` },
              { svg: FIG_LOGIGRAMME, cap: String.raw`Circuit logique de Y, sans simplification : cinq portes.` },
            ],
            crit: String.raw`Les deux NOR et l'inverseur sur A (0,5), la AND puis la OR finale bien câblées (0,5).` },
          { q: String.raw`Écris $Y$ uniquement avec des entrées complémentées, sous forme factorisée. C'est l'équation du réseau P.`, pts: 1,
            corr: [
              { p: String.raw`De Morgan sur chaque NOR : on casse la barre et le signe change.` },
              { f: String.raw`\overline{A + B} = \bar A\,\bar B \qquad \overline{C + D} = \bar C\,\bar D` },
              { f: String.raw`Y = \bar A\,\bar B + \bar A\,\bar C\,\bar D = \bar A\cdot\left(\bar B + \bar C\,\bar D\right)`, n: String.raw`$Y$ vaut 1 si $A$ est à 0 ET si ($B$ est à 0 OU $C$ et $D$ sont tous les deux à 0).` },
            ],
            crit: String.raw`De Morgan sur les deux NOR (0,5), mise en facteur de $\bar A$ (0,5).` },
          { q: String.raw`Écris $\bar Y$ uniquement avec des entrées non complémentées. C'est l'équation du réseau N.`, pts: 1,
            corr: [
              { p: String.raw`On barre l'expression précédente et on applique De Morgan, de l'extérieur vers l'intérieur.` },
              { f: String.raw`\bar Y = \overline{\bar A\cdot\left(\bar B + \bar C\,\bar D\right)} = A + \overline{\bar B + \bar C\,\bar D} = A + B\cdot\overline{\bar C\,\bar D}` },
              { f: String.raw`\bar Y = A + B\cdot(C + D)`, n: String.raw`$Y$ vaut 0 si $A$ est à 1 OU si $B$ est à 1 en même temps que $C$ ou $D$. Autrement dit $Y = \overline{A + B\,(C + D)}$.` },
              { warn: String.raw`Le réseau N câble $\bar Y$, pas $Y$. Si tu trouves encore des lettres barrées dans cette équation, c'est que De Morgan n'est pas allé au bout.` },
            ],
            crit: String.raw`Démarche par De Morgan (0,5), résultat $\bar Y = A + B\,(C + D)$ sans aucune lettre barrée (0,5).` },
          { q: String.raw`Dessine la structure CMOS complète de cette porte : réseau P, réseau N, sortie $Y$. Étiquette chaque grille par son entrée.`, pts: 1.5,
            corr: [
              { p: String.raw`Un produit donne des transistors en série, une somme des transistors en parallèle, une lettre un transistor.` },
              { list: [
                String.raw`Réseau P, d'après $Y = \bar A\cdot(\bar B + \bar C\,\bar D)$ : le pMOS de grille $A$ en série avec le groupe formé du pMOS $B$ en parallèle avec (pMOS $C$ en série avec pMOS $D$).`,
                String.raw`Réseau N, d'après $\bar Y = A + B\cdot(C + D)$ : le nMOS de grille $A$ en parallèle avec la branche formée du nMOS $B$ en série avec (nMOS $C$ en parallèle avec nMOS $D$).`,
              ] },
              { svg: FIG_E1_CMOS, cap: String.raw`Porte CMOS réalisant Y. Les pMOS (rond sur la grille) sont en haut, reliés à l'alimentation ; les nMOS en bas, reliés à la masse.` },
              { p: String.raw`Contrôle par la dualité : ce qui est en série en haut est en parallèle en bas, et inversement.` },
              { warn: String.raw`Les grilles des pMOS reçoivent $A$, $B$, $C$, $D$, pas leurs compléments : c'est le pMOS lui-même qui fait l'inversion.` },
            ],
            crit: String.raw`Réseau P correct (0,5), réseau N correct (0,5), alimentation, masse, sortie au point commun et grilles étiquetées sans barre (0,5).` },
          { q: String.raw`Combien de transistors cette porte contient-elle ? Combien en faudrait-il si on réalisait une à une, en CMOS, les cinq portes du circuit logique de la première question ?`, pts: 0.5,
            corr: [
              { p: String.raw`Porte unique : 2 transistors par lettre de l'équation simplifiée, soit 4 pMOS et 4 nMOS : 8 transistors.` },
              { p: String.raw`Porte par porte : deux NOR (4 chacune), un inverseur (2), une AND (NAND suivie d'un inverseur : 6), une OR (NOR suivie d'un inverseur : 6). Total : $4 + 4 + 2 + 6 + 6 = 22$ transistors. Simplifier avant de câbler divise presque le compte par trois.` },
            ],
            crit: String.raw`8 transistors (0,25), 22 transistors avec AND et OR à 6 (0,25).` },
          { q: String.raw`Propose un layout de la porte dont les deux zones actives sont continues (sans cassure) : donne l'ordre des grilles en polysilicium, le même pour les deux diffusions, et dis à quoi est reliée chaque zone de diffusion (alimentation, masse, sortie ou nœud interne).`, pts: 1.5,
            corr: [
              { p: String.raw`Méthode du parcours d'Euler : il faut un ordre des grilles qui traverse chaque transistor une fois et une seule en passant d'un nœud au suivant, et qui marche à la fois pour le réseau N et pour le réseau P.` },
              { list: [
                String.raw`Réseau N : $A$ est entre $Y$ et la masse, $B$ entre $Y$ et un nœud interne $n$, $C$ et $D$ entre $n$ et la masse.`,
                String.raw`Réseau P : $A$ est entre $V_{DD}$ et un nœud interne $p$, $B$ entre $p$ et $Y$, $C$ entre $p$ et un nœud $q$, $D$ entre $q$ et $Y$.`,
                String.raw`Ordre $A$, $B$, $D$, $C$. Côté N : masse, $A$, $Y$, $B$, $n$, $D$, masse, $C$, $n$. Côté P : $V_{DD}$, $A$, $p$, $B$, $Y$, $D$, $q$, $C$, $p$.`,
              ] },
              { svg: FIG_E1_LAYOUT, cap: String.raw`Layout sans cassure, grilles dans l'ordre A, B, D, C. Les nœuds p (en haut) et n (en bas) apparaissent deux fois : un pont en métal relie leurs deux zones. La zone entre D et C, côté P, est le nœud q : elle n'a pas de contact.` },
              { warn: String.raw`L'ordre $A$, $B$, $C$, $D$ marche côté N mais pas côté P : après $B$ on arrive sur $Y$, et le pMOS $C$ ne touche pas $Y$. Il faudrait couper la diffusion. Ici, seuls l'ordre $A$, $B$, $D$, $C$ et son miroir conviennent.` },
            ],
            crit: String.raw`Ordre des grilles valable des deux côtés (0,5), zones de la diffusion P bien attribuées (0,5), zones de la diffusion N bien attribuées (0,5).` },
        ],
      },
      {
        t: String.raw`Lecture de circuits CMOS`,
        from: String.raw`dans l'esprit du TD9, exercice 9.5, et des questions de lecture des partiels 2020-2021 et 2023-2024`,
        enonce: [
          { p: String.raw`Le circuit 1 a cinq entrées $A$, $B$, $C$, $D$, $E$ et une sortie $Y$.` },
          { svg: FIG_E2_C1, cap: String.raw`Circuit 1.` },
          { p: String.raw`Le circuit 2 a deux entrées $A$ et $B$ et une sortie $S$. La sortie $X$ du premier étage commande les deux grilles marquées $X$ du second.` },
          { svg: FIG_E2_C2, cap: String.raw`Circuit 2, en deux étages.` },
        ],
        q: [
          { q: String.raw`Circuit 1 : donne l'équation de $Y$ lue sur le réseau P.`, pts: 1,
            corr: [
              { p: String.raw`Chaque pMOS de grille $X$ se lit $\bar X$ (il conduit quand sa grille est à 0). Série : produit. Parallèle : somme.` },
              { list: [
                String.raw`Branche de gauche : le pMOS $A$ en série avec ($B$ en parallèle avec $C$), soit $\bar A\cdot(\bar B + \bar C)$.`,
                String.raw`Branche de droite : $D$ en série avec $E$, soit $\bar D\,\bar E$.`,
                String.raw`Les deux branches sont en parallèle entre $V_{DD}$ et $Y$ : on les additionne.`,
              ] },
              { f: String.raw`Y = \bar A\cdot(\bar B + \bar C) + \bar D\,\bar E` },
              { warn: String.raw`Oublier les barres, c'est lire le réseau P comme un réseau N.` },
            ],
            crit: String.raw`Structure série et parallèle bien lue (0,5), toutes les lettres barrées et résultat (0,5).` },
          { q: String.raw`Circuit 1 : donne l'équation de $\bar Y$ lue sur le réseau N.`, pts: 1,
            corr: [
              { p: String.raw`Chaque nMOS de grille $X$ se lit $X$. Le réseau N relie la sortie à la masse : il donne les cas où $Y$ vaut 0, donc $\bar Y$.` },
              { list: [
                String.raw`Groupe du haut : $A$ en parallèle avec ($B$ en série avec $C$), soit $A + B\,C$.`,
                String.raw`Groupe du bas : $D$ en parallèle avec $E$, soit $D + E$.`,
                String.raw`Les deux groupes sont en série entre $Y$ et la masse : on les multiplie.`,
              ] },
              { f: String.raw`\bar Y = (A + B\,C)\cdot(D + E)` },
            ],
            crit: String.raw`Structure bien lue (0,5), résultat écrit comme $\bar Y$ et non comme $Y$ (0,5).` },
          { q: String.raw`Vérifie par le calcul que ces deux équations décrivent bien la même fonction, puis écris $Y$ avec une seule grande barre.`, pts: 1,
            corr: [
              { p: String.raw`On part du réseau N et on applique De Morgan.` },
              { f: String.raw`Y = \overline{(A + B\,C)\cdot(D + E)} = \overline{A + B\,C} + \overline{D + E} = \bar A\cdot\overline{B\,C} + \bar D\,\bar E = \bar A\cdot(\bar B + \bar C) + \bar D\,\bar E` },
              { p: String.raw`On retrouve l'équation du réseau P : les deux réseaux sont bien complémentaires.` },
              { f: String.raw`Y = \overline{(A + B\,C)\cdot(D + E)}` },
            ],
            crit: String.raw`De Morgan mené correctement d'une forme à l'autre (0,5), forme à une seule barre (0,5).` },
          { q: String.raw`Circuit 1 : on applique $A = 1$, $B = 0$, $C = 1$, $D = 0$, $E = 0$. Quels transistors sont passants, et que vaut $Y$ ? Même question pour $A = 0$, $B = 1$, $C = 1$, $D = 1$, $E = 0$.`, pts: 1,
            corr: [
              { p: String.raw`Un nMOS est passant si sa grille est à 1, un pMOS si sa grille est à 0.` },
              { list: [
                String.raw`Premier cas. pMOS passants : $B$, $D$, $E$. nMOS passants : $A$, $C$. En haut, la branche $D$, $E$ conduit entièrement : $Y$ est relié à $V_{DD}$. En bas, le groupe $D$, $E$ est bloqué : aucun chemin vers la masse. Donc $Y = 1$.`,
                String.raw`Second cas. pMOS passants : $A$, $E$. nMOS passants : $B$, $C$, $D$. En haut, la branche de gauche est coupée par $B$ et $C$, celle de droite par $D$. En bas, $B$ et $C$ en série conduisent, puis $D$ : $Y$ est relié à la masse. Donc $Y = 0$.`,
              ] },
              { p: String.raw`Contrôle avec l'équation : $\bar Y = (1 + 0)\cdot(0 + 0) = 0$ dans le premier cas, $\bar Y = (0 + 1)\cdot(1 + 0) = 1$ dans le second.` },
            ],
            crit: String.raw`0,5 par cas : transistors passants corrects et valeur de $Y$ justifiée par un chemin vers $V_{DD}$ ou vers la masse.` },
          { q: String.raw`Circuit 2 : donne $X$, puis $S$, en fonction de $A$ et $B$. Quelle porte logique ce circuit réalise-t-il, et avec combien de transistors ?`, pts: 1,
            corr: [
              { p: String.raw`Premier étage : deux pMOS en série, deux nMOS en parallèle.` },
              { f: String.raw`X = \bar A\,\bar B = \overline{A + B}`, n: String.raw`C'est une NOR.` },
              { p: String.raw`Second étage : un pMOS et un nMOS commandés par $X$, c'est un inverseur.` },
              { f: String.raw`S = \bar X = A + B` },
              { p: String.raw`Le circuit est une porte OR, en 6 transistors. Un étage CMOS simple est toujours inverseur : pour une fonction non inversée (OR, AND), il faut ajouter un inverseur.` },
            ],
            crit: String.raw`$X$ identifié comme une NOR (0,5), $S = A + B$, porte OR et 6 transistors (0,5).` },
        ],
      },
      {
        t: String.raw`Du layout au schéma`,
        from: String.raw`dans l'esprit du TD9, exercices 9.2 et 9.4, et des layouts des partiels 2022-2023 et 2023-2024`,
        enonce: [
          { p: String.raw`Voici le layout d'une porte logique à quatre entrées $A$, $B$, $C$, $D$ (les bandes verticales de polysilicium) et une sortie $Y$. La diffusion du haut est de type P+, dans un caisson N ; celle du bas est de type N+. Les petits carrés pleins sont les contacts entre une diffusion et le métal 1.` },
          { svg: FIG_E3_LAYOUT, cap: String.raw`Layout d'une porte logique mystère.` },
        ],
        q: [
          { q: String.raw`Combien de transistors ce layout contient-il, et de quel type ? Pour chacune des deux diffusions, dis quels transistors sont en série et lesquels sont en parallèle, en t'appuyant sur les contacts.`, pts: 1,
            corr: [
              { p: String.raw`Il y a un transistor à chaque croisement entre une bande de polysilicium et une diffusion : 4 pMOS sur la diffusion P+ et 4 nMOS sur la diffusion N+, soit 8 transistors.` },
              { list: [
                String.raw`Diffusion P, de gauche à droite : $V_{DD}$, grille $A$, zone sans contact, grille $B$, $Y$, grille $C$, $V_{DD}$, grille $D$, $Y$. Pas de contact entre $A$ et $B$ : ils sont en série, entre $V_{DD}$ et $Y$. $C$ est entre $Y$ et $V_{DD}$, $D$ entre $V_{DD}$ et $Y$ : chacun est en parallèle avec la branche $A$, $B$.`,
                String.raw`Diffusion N, de gauche à droite : nœud ponté, grille $A$, masse, grille $B$, nœud ponté, grille $C$, zone sans contact, grille $D$, $Y$. Le pont en métal fait des deux zones pontées un seul nœud : $A$ et $B$ sont en parallèle entre ce nœud et la masse. Pas de contact entre $C$ et $D$ : ils sont en série, entre ce nœud et $Y$.`,
              ] },
            ],
            crit: String.raw`8 transistors, 4 pMOS en haut et 4 nMOS en bas (0,25), lecture de la diffusion P (0,25), lecture de la diffusion N avec le rôle du pont (0,5).` },
          { q: String.raw`Dessine le schéma CMOS correspondant.`, pts: 1.5,
            corr: [
              { p: String.raw`Réseau P : la branche ($A$ en série avec $B$) en parallèle avec $C$ et avec $D$. Réseau N : le groupe ($A$ en parallèle avec $B$) en série avec $C$ puis $D$.` },
              { svg: FIG_E3_CMOS, cap: String.raw`Schéma CMOS extrait du layout.` },
              { p: String.raw`Contrôle : les deux réseaux sont bien duaux l'un de l'autre.` },
            ],
            crit: String.raw`Réseau P (0,5), réseau N (0,5), assemblage complet avec sortie, alimentation, masse et grilles étiquetées (0,5).` },
          { q: String.raw`Donne l'équation de $Y$ à partir du réseau P, vérifie-la avec le réseau N, puis propose le circuit logique qui utilise le moins de portes possible.`, pts: 1,
            corr: [
              { f: String.raw`Y = \bar A\,\bar B + \bar C + \bar D`, n: String.raw`Réseau P.` },
              { f: String.raw`\bar Y = (A + B)\cdot C\cdot D \quad\Longrightarrow\quad Y = \overline{(A + B)\cdot C\cdot D} = \overline{A + B} + \bar C + \bar D = \bar A\,\bar B + \bar C + \bar D`, n: String.raw`Réseau N : on retombe sur la même fonction.` },
              { p: String.raw`Pour le circuit logique, garde la forme à une seule barre, $Y = \overline{(A + B)\cdot C\cdot D}$ : une porte OR qui calcule $A + B$, suivie d'une NAND à trois entrées. Deux portes suffisent. La forme $\bar A\,\bar B + \bar C + \bar D$ en demanderait quatre (une NOR, deux inverseurs et une OR à trois entrées).` },
            ],
            crit: String.raw`Équation par le réseau P et vérification par le réseau N (0,5), circuit à deux portes, OR puis NAND à trois entrées (0,5).` },
          { q: String.raw`Question de cours : dessine et légende la coupe transversale d'un des nMOS de ce layout (coupe le long de la diffusion, perpendiculaire à la grille). Qu'est-ce qui change pour un pMOS ?`, pts: 1,
            corr: [
              { svg: FIG_COUPE, cap: String.raw`Coupe d'un nMOS : deux zones N+ (source et drain) dans le substrat P, et la grille en polysilicium posée sur un oxyde mince au-dessus du canal.` },
              { list: [
                String.raw`Substrat dopé P, deux zones actives dopées N+ : la source et le drain.`,
                String.raw`Entre les deux, au-dessus du canal : une couche mince d'oxyde de silicium (isolant), puis la grille en polysilicium.`,
                String.raw`Des contacts relient la source et le drain aux pistes en métal 1.`,
                String.raw`Pour un pMOS : les zones actives sont dopées P+ et placées dans un caisson N (n-well) creusé dans le substrat P.`,
              ] },
            ],
            crit: String.raw`Substrat P et deux zones N+ (0,5), oxyde mince et grille en polysilicium au-dessus du canal (0,25), caisson N et diffusions P+ pour le pMOS (0,25).` },
        ],
      },
      {
        t: String.raw`D'une table de vérité au circuit : comparateur d'égalité`,
        from: String.raw`dans l'esprit du TD9, exercices 9.3 et 9.9`,
        enonce: [
          { p: String.raw`Un comparateur d'égalité à un bit a deux entrées $A$ et $B$ et une sortie $E$ qui vaut 1 quand les deux entrées sont égales :` },
          { f: String.raw`\begin{array}{cc|c} A & B & E \\ \hline 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \end{array}` },
        ],
        q: [
          { q: String.raw`Donne l'équation logique de $E$ à partir de la table. Quel est le lien entre $E$ et la porte XOR ?`, pts: 1,
            corr: [
              { p: String.raw`Somme des cas favorables : $E$ vaut 1 si $A = 0$ et $B = 0$, OU si $A = 1$ et $B = 1$. Une entrée qui vaut 0 s'écrit barrée.` },
              { f: String.raw`E = \bar A\,\bar B + A\,B` },
              { p: String.raw`Le XOR vaut 1 quand les entrées sont différentes : $\bar A\,B + A\,\bar B$. Sa table est exactement l'inverse de celle de $E$ : $E$ est le complément du XOR (porte XNOR).` },
            ],
            crit: String.raw`Équation (0,5), complément du XOR (0,5).` },
          { q: String.raw`Écris l'équation du réseau P (celle de $E$) et l'équation du réseau N (celle de $\bar E$). Quels signaux faut-il fabriquer en plus de $A$ et $B$, et comment ?`, pts: 1.5,
            corr: [
              { p: String.raw`Réseau P : il faut $E$ écrit avec des signaux barrés. Le terme $\bar A\,\bar B$ convient. Pour le terme $A\,B$, on écrit $A = \overline{\bar A}$ : ce sont des pMOS dont la grille reçoit $\bar A$ et $\bar B$.` },
              { f: String.raw`E = \bar A\,\bar B + \overline{\bar A}\;\overline{\bar B}`, n: String.raw`Deux branches en parallèle : (pMOS $A$ en série avec pMOS $B$) et (pMOS $\bar A$ en série avec pMOS $\bar B$).` },
              { p: String.raw`Réseau N : on barre $E$ et on applique De Morgan.` },
              { f: String.raw`\bar E = \overline{\bar A\,\bar B + A\,B} = \overline{\bar A\,\bar B}\cdot\overline{A\,B} = (A + B)\cdot(\bar A + \bar B)`, n: String.raw`Deux groupes en série : (nMOS $A$ en parallèle avec nMOS $B$) puis (nMOS $\bar A$ en parallèle avec nMOS $\bar B$). En développant, on retrouve $A\,\bar B + \bar A\,B$ : le XOR, comme attendu.` },
              { p: String.raw`Les signaux $\bar A$ et $\bar B$ ne sont pas disponibles : il faut les fabriquer avec deux inverseurs CMOS.` },
              { warn: String.raw`Dès qu'une lettre apparaît non barrée côté P ou barrée côté N, la porte ne peut pas se faire en un seul étage : il faut un inverseur par signal complémenté.` },
            ],
            crit: String.raw`Équation du réseau P avec ses deux branches (0,5), équation du réseau N par De Morgan (0,5), besoin de $\bar A$ et $\bar B$ fournis par deux inverseurs (0,5).` },
          { q: String.raw`Dessine le circuit CMOS complet et compte ses transistors.`, pts: 1.5,
            corr: [
              { svg: FIG_E4_CMOS, cap: String.raw`Comparateur d'égalité : deux inverseurs fabriquent les compléments de A et de B, qui commandent les grilles surmontées d'une barre.` },
              { p: String.raw`Compte : 4 pMOS et 4 nMOS pour la porte principale, plus 2 transistors par inverseur. Total : $8 + 2 + 2 = 12$ transistors, comme le XOR du TD.` },
              { p: String.raw`Contrôle rapide avec $A = B = 1$ : en haut, les pMOS de grilles $\bar A$ et $\bar B$ (à 0) conduisent, $E = 1$. En bas, le groupe $\bar A$, $\bar B$ est bloqué. C'est bien ce que dit la table.` },
            ],
            crit: String.raw`Réseau P (0,5), réseau N (0,5), les deux inverseurs et le total de 12 transistors (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 9.1 : équation logique vers circuit CMOS`, find: 'Exercice 9.1 : équation logique → circuit CMOS', page: 91, lvl: 1,
          why: String.raw`Tu sais passer d'une équation au réseau P et au réseau N avec De Morgan, en simplifiant avant de câbler.` },
        { ref: String.raw`Exercice 9.5 : Lecture de circuits CMOS`, find: 'Exercice 9.5 : Lecture de circuits CMOS', page: 96, lvl: 1,
          why: String.raw`Six circuits à lire dans les deux sens : c'est l'entraînement direct aux questions de lecture du partiel.` },
        { ref: String.raw`Exercice 9.2 : Reverse-engineering`, find: 'Exercice 9.2 : Reverse-engineering', page: 92, lvl: 2,
          why: String.raw`Tu sais remonter d'un layout au schéma puis à l'équation, en lisant les contacts et les ponts en métal.` },
        { ref: String.raw`Exercice 9.3 : Porte XOR`, find: 'Exercice 9.3 : Porte XOR', page: 94, lvl: 2,
          why: String.raw`Le cas où il faut des entrées complémentées : inverseurs en plus et 12 transistors au total.` },
        { ref: String.raw`Exercice 9.9 : Table de vérité vers circuit CMOS`, find: 'Exercice 9.9 : Table de vérité → circuit CMOS', page: 98, lvl: 2,
          why: String.raw`Tu sais partir d'une table, écrire l'équation par les cas minoritaires et la réduire au minimum de transistors.` },
        { ref: String.raw`Exercice 9.6 : équation logique vers circuit CMOS vers layout`, find: 'Exercice 9.6 : équation logique → circuit CMOS → Layout', page: 96, lvl: 3,
          why: String.raw`La chaîne complète jusqu'au layout sans cassure, avec le parcours d'Euler commun aux deux réseaux.` },
      ],
    },
  },

  'elec-td10': {
    chapter: 'elec-7',
    td: 'TD10',
    title: String.raw`Performances des circuits CMOS : capacités, résistances et délais`,
    intro: String.raw`Ce DS vérifie que tu sais tirer d'un masque une capacité de sortie et une résistance de piste, en déduire le délai d'une porte puis d'un circuit (pire chemin, chemin critique, Elmore), et raisonner sur la miniaturisation et le coût de conception.`,
    calc: false,
    exos: [
      {
        t: String.raw`Capacité de sortie et délai d'une porte NOR`,
        from: String.raw`dans l'esprit du TD10, exercice 10.1, et du partiel 2022-2023 (masque d'une porte NAND)`,
        enonce: [
          { p: String.raw`La figure donne le masque d'une porte NOR à deux entrées $A$ et $B$, de sortie $S$. Un carreau du quadrillage a pour côté $2\lambda$. Chaque contact (petit carré plein) occupe la surface d'un carreau.` },
          { svg: FIG_NOR_MASQUE(false), cap: String.raw`Masque d'une porte NOR.` },
          { p: String.raw`On donne :` },
          { list: [
            String.raw`diffusion N : $0{,}15\ \mathrm{pF}/\lambda^2$ ; diffusion P : $0{,}10\ \mathrm{pF}/\lambda^2$ ;`,
            String.raw`polysilicium : $0{,}01\ \mathrm{pF}/\lambda^2$ ; métal 1 : $0{,}02\ \mathrm{pF}/\lambda^2$ ; contact : $0{,}5\ \mathrm{pF}/\lambda^2$ ;`,
            String.raw`résistance unitaire d'un nMOS : $R_N = 6\ \mathrm{k\Omega}$ ; d'un pMOS : $R_P = 12\ \mathrm{k\Omega}$.`,
          ] },
          { p: String.raw`Règle de comptage : on additionne, couche par couche, toutes les surfaces reliées électriquement à la sortie. Là où le métal recouvre une diffusion ou un contact, chaque couche compte.` },
        ],
        q: [
          { q: String.raw`Calcule la capacité de sortie $C_{OUT}$.`, pts: 2,
            corr: [
              { p: String.raw`Repère d'abord le nœud de sortie : la piste en métal qui part vers $S$, les deux contacts qu'elle recouvre, et les deux zones de diffusion sous ces contacts (le drain du pMOS $B$ en haut à droite, le drain commun aux deux nMOS en bas au milieu).` },
              { svg: FIG_NOR_MASQUE(true), cap: String.raw`En couleur, le contour du métal relié à la sortie.` },
              { p: String.raw`Un carreau a pour surface $(2\lambda)^2 = 4\lambda^2$. On compte les carreaux, couche par couche :` },
              { list: [
                String.raw`Diffusion P : la zone à droite de la grille $B$, 2 carreaux sur 2, soit 4 carreaux : $16\lambda^2 \times 0{,}10 = 1{,}6\ \mathrm{pF}$.`,
                String.raw`Diffusion N : la zone entre les deux grilles, 4 carreaux : $16\lambda^2 \times 0{,}15 = 2{,}4\ \mathrm{pF}$.`,
                String.raw`Contacts : 2 contacts d'un carreau : $8\lambda^2 \times 0{,}5 = 4\ \mathrm{pF}$.`,
                String.raw`Métal : 4 carreaux sur le drain P, 3 pour la descente, 12 pour la piste horizontale, 2 pour la descente vers le drain N et 4 sur le drain N, soit 25 carreaux : $100\lambda^2 \times 0{,}02 = 2\ \mathrm{pF}$.`,
              ] },
              { f: String.raw`C_{OUT} = 1{,}6 + 2{,}4 + 4 + 2 = 10\ \mathrm{pF}` },
              { warn: String.raw`Trois pièges : compter un carreau pour $2\lambda^2$ au lieu de $4\lambda^2$ ; compter le polysilicium (il appartient aux entrées, pas à la sortie) ; compter les diffusions reliées à $V_{DD}$ ou à la masse, ou la zone sans contact entre les deux grilles côté P (nœud interne).` },
            ],
            crit: String.raw`Surfaces reliées à la sortie bien identifiées, sans le polysilicium ni les sources (1), conversion à $4\lambda^2$ par carreau (0,5), total de 10 pF (0,5).` },
          { q: String.raw`Dessine le circuit CMOS équivalent de cette porte en y faisant apparaître $C_{OUT}$, puis donne la résistance du pire chemin de chacun des deux réseaux.`, pts: 1.5,
            corr: [
              { p: String.raw`Lecture du masque. Diffusion P : $V_{DD}$, grille $A$, zone sans contact, grille $B$, sortie : les deux pMOS sont en série. Diffusion N : masse, grille $A$, sortie, grille $B$, masse : les deux nMOS sont en parallèle. C'est bien une NOR, et $C_{OUT}$ se place entre la sortie et la masse.` },
              { svg: FIG_NOR_EQ, cap: String.raw`Circuit équivalent : la porte NOR charge et décharge la capacité de sortie.` },
              { list: [
                String.raw`Réseau P (montée de la sortie) : deux pMOS en série, $R = 2\,R_P = 24\ \mathrm{k\Omega}$.`,
                String.raw`Réseau N (descente) : dans le pire cas un seul nMOS conduit, $R = R_N = 6\ \mathrm{k\Omega}$.`,
              ] },
              { warn: String.raw`En parallèle, on ne divise pas la résistance par deux : le pire chemin est celui où un seul transistor conduit.` },
            ],
            crit: String.raw`Schéma NOR avec $C_{OUT}$ entre la sortie et la masse (0,5), $24\ \mathrm{k\Omega}$ côté P (0,5), $6\ \mathrm{k\Omega}$ côté N (0,5).` },
          { q: String.raw`Calcule le délai (temps de propagation) $\tau$ de cette porte.`, pts: 1,
            corr: [
              { p: String.raw`Le délai est la moyenne du temps de descente (réseau N) et du temps de montée (réseau P).` },
              { f: String.raw`\tau = \frac{R_N + 2\,R_P}{2}\,C_{OUT} = \frac{6 + 24}{2}\ \mathrm{k\Omega}\times 10\ \mathrm{pF} = 15\ \mathrm{k\Omega}\times 10\ \mathrm{pF} = 150\ \mathrm{ns}`, n: String.raw`Unités : $1\ \mathrm{k\Omega}\times 1\ \mathrm{pF} = 10^{3}\times 10^{-12}\ \mathrm{s} = 1\ \mathrm{ns}$.` },
              { warn: String.raw`N'oublie pas le facteur $\frac{1}{2}$ : sans lui tu annonces 300 ns.` },
            ],
            crit: String.raw`Formule avec la moyenne des deux pires chemins (0,5), 150 ns avec l'unité (0,5).` },
          { q: String.raw`Avec la même capacité de sortie, quel serait le délai d'une porte NAND à deux entrées ? Conclus sur le choix entre NAND et NOR.`, pts: 1,
            corr: [
              { p: String.raw`NAND : les nMOS sont en série ($2\,R_N = 12\ \mathrm{k\Omega}$) et les pMOS en parallèle (pire cas : un seul, $R_P = 12\ \mathrm{k\Omega}$).` },
              { f: String.raw`\tau_{NAND} = \frac{12 + 12}{2}\ \mathrm{k\Omega}\times 10\ \mathrm{pF} = 120\ \mathrm{ns}` },
              { p: String.raw`La NAND est plus rapide (120 ns contre 150 ns). La NOR met en série les pMOS, qui sont les transistors les plus résistifs : on lui préfère la NAND.` },
            ],
            crit: String.raw`Pires chemins de la NAND et 120 ns (0,5), conclusion justifiée par les pMOS en série de la NOR (0,5).` },
        ],
      },
      {
        t: String.raw`Chemin critique d'un circuit logique`,
        from: String.raw`dans l'esprit du TD10, exercice 10.2`,
        enonce: [
          { p: String.raw`Le circuit de la figure comporte sept portes, numérotées G1 à G7. Les entrées $a$, $b$, $c$, $d$ sont toutes disponibles à l'instant 0.` },
          { svg: FIG_CHEMIN(false), cap: String.raw`Circuit logique à sept portes.` },
          { p: String.raw`On donne : délai d'un inverseur, 1 unité de temps ; d'une porte NAND, 2 unités ; d'une porte NOR, 3 unités.` },
        ],
        q: [
          { q: String.raw`Calcule le délai de ce circuit et donne son chemin critique.`, pts: 1.5,
            corr: [
              { p: String.raw`On avance porte par porte : la sortie d'une porte est prête à l'instant (entrée la plus tardive) + (délai de la porte).` },
              { list: [
                String.raw`G1 (NAND) : $0 + 2 = 2$. G2 (NOR) : $0 + 3 = 3$. G3 (inverseur) : $0 + 1 = 1$.`,
                String.raw`G4 (NOR), entrées prêtes à 2 et 3 : $3 + 3 = 6$.`,
                String.raw`G5 (NAND), entrées prêtes à 3 et 1 : $3 + 2 = 5$.`,
                String.raw`G6 (inverseur) : $6 + 1 = 7$.`,
                String.raw`G7 (NOR), entrées prêtes à 7 et 5 : $7 + 3 = 10$.`,
              ] },
              { svg: FIG_CHEMIN(true), cap: String.raw`Instant où chaque sortie est prête.` },
              { p: String.raw`Le délai du circuit est de 10 unités. Le chemin critique part de $b$ ou de $c$ et traverse G2, G4, G6 puis G7 : $3 + 3 + 1 + 3 = 10$.` },
              { warn: String.raw`Le délai n'est pas la somme de toutes les portes (15 ici) : c'est le chemin le plus long entre une entrée et la sortie.` },
            ],
            crit: String.raw`Instants intermédiaires corrects (0,5), délai de 10 unités (0,5), chemin critique G2, G4, G6, G7 (0,5).` },
          { q: String.raw`En la redimensionnant, on peut diviser par deux le délai de n'importe quelle porte. Quel est le nombre minimum de portes à redimensionner pour ramener le délai du circuit à 7 unités au plus ? Lesquelles ?`, pts: 1.5,
            corr: [
              { p: String.raw`Liste les chemins et leur durée : G2, G4, G6, G7 (10) ; G1, G4, G6, G7 (9) ; G2, G5, G7 (8) ; G3, G5, G7 (6). Les trois premiers dépassent 7.` },
              { p: String.raw`Une seule porte ne suffit pas. Le mieux est de prendre une NOR du chemin critique : en divisant G7 ou G4 on gagne 1,5 unité et le délai tombe à 8,5, encore trop long.` },
              { p: String.raw`Avec deux portes, on choisit G4 et G7, communes aux deux chemins les plus longs :` },
              { list: [
                String.raw`G2, G4, G6, G7 : $3 + 1{,}5 + 1 + 1{,}5 = 7$.`,
                String.raw`G1, G4, G6, G7 : $2 + 1{,}5 + 1 + 1{,}5 = 6$.`,
                String.raw`G2, G5, G7 : $3 + 2 + 1{,}5 = 6{,}5$.`,
              ] },
              { p: String.raw`Il faut donc redimensionner 2 portes au minimum : G4 et G7. C'est la seule paire qui convient : G2 et G7, par exemple, laissent le chemin G1, G4, G6, G7 à 7,5.` },
              { warn: String.raw`Après chaque accélération, le chemin critique peut changer : recalcule tous les chemins, pas seulement l'ancien chemin critique.` },
            ],
            crit: String.raw`Une porte ne suffit pas, avec justification (0,5), choix de G4 et G7 (0,5), vérification des autres chemins (0,5).` },
        ],
      },
      {
        t: String.raw`Délai d'un circuit CMOS à deux étages`,
        from: String.raw`dans l'esprit du TD10, exercice 10.3, et des partiels 2020-2021 et 2023-2024`,
        enonce: [
          { p: String.raw`Le circuit de la figure comporte deux portes CMOS. La sortie $X$ de la première commande les deux grilles marquées $X$ de la seconde.` },
          { svg: FIG_DEUX_ETAGES, cap: String.raw`Circuit CMOS à deux étages.` },
          { p: String.raw`On donne : résistance unitaire d'un nMOS, $R_N = 4\ \mathrm{k\Omega}$ ; d'un pMOS, $R_P = 8\ \mathrm{k\Omega}$ ; capacité de sortie de chaque porte, $C = 5\ \mathrm{pF}$.` },
        ],
        q: [
          { q: String.raw`Premier étage : donne l'équation de $X$ lue sur le réseau P et celle de $\bar X$ lue sur le réseau N.`, pts: 1,
            corr: [
              { p: String.raw`Réseau P : la branche ($A$, $B$, $C$ en série) en parallèle avec $D$. Réseau N : le groupe ($A$, $B$, $C$ en parallèle) en série avec $D$.` },
              { f: String.raw`X = \bar A\,\bar B\,\bar C + \bar D \qquad\qquad \bar X = (A + B + C)\cdot D` },
              { p: String.raw`Les deux sont cohérentes : $\overline{(A + B + C)\cdot D} = \overline{A + B + C} + \bar D = \bar A\,\bar B\,\bar C + \bar D$.` },
            ],
            crit: String.raw`Équation du réseau P (0,5), équation du réseau N (0,5).` },
          { q: String.raw`Donne la résistance du pire chemin de chaque réseau du premier étage, puis le temps de propagation $\tau_1$ de cet étage.`, pts: 1.5,
            corr: [
              { list: [
                String.raw`Réseau P : le chemin le plus résistif est la branche de trois pMOS en série, $3\,R_P = 24\ \mathrm{k\Omega}$ (l'autre branche, $D$ seul, ne vaut que $8\ \mathrm{k\Omega}$).`,
                String.raw`Réseau N : un seul des trois nMOS en parallèle, en série avec $D$ : $2\,R_N = 8\ \mathrm{k\Omega}$.`,
              ] },
              { f: String.raw`\tau_1 = \frac{24 + 8}{2}\ \mathrm{k\Omega}\times 5\ \mathrm{pF} = 16\ \mathrm{k\Omega}\times 5\ \mathrm{pF} = 80\ \mathrm{ns}` },
              { warn: String.raw`Le pire chemin est le plus résistif parmi ceux qui peuvent conduire seuls. Côté P, ne prends pas la branche $D$ sous prétexte qu'elle est la plus courte.` },
            ],
            crit: String.raw`$24\ \mathrm{k\Omega}$ côté P (0,5), $8\ \mathrm{k\Omega}$ côté N (0,5), 80 ns (0,5).` },
          { q: String.raw`Même question pour le second étage : calcule $\tau_2$.`, pts: 1,
            corr: [
              { p: String.raw`Le second étage est une NOR d'entrées $X$ et $E$ : deux pMOS en série ($2\,R_P = 16\ \mathrm{k\Omega}$), deux nMOS en parallèle (pire cas : un seul, $R_N = 4\ \mathrm{k\Omega}$).` },
              { f: String.raw`\tau_2 = \frac{16 + 4}{2}\ \mathrm{k\Omega}\times 5\ \mathrm{pF} = 10\ \mathrm{k\Omega}\times 5\ \mathrm{pF} = 50\ \mathrm{ns}` },
            ],
            crit: String.raw`Pires chemins $16\ \mathrm{k\Omega}$ et $4\ \mathrm{k\Omega}$ (0,5), 50 ns (0,5).` },
          { q: String.raw`Donne le temps de propagation du circuit complet, puis l'expression de $OUT$ en fonction de $A$, $B$, $C$, $D$ et $E$.`, pts: 1,
            corr: [
              { p: String.raw`Le signal le plus lent traverse les deux étages l'un après l'autre : les délais s'ajoutent.` },
              { f: String.raw`\tau = \tau_1 + \tau_2 = 80 + 50 = 130\ \mathrm{ns}` },
              { p: String.raw`Le second étage donne $OUT = \overline{X + E} = \bar X\cdot\bar E$, et on connaît déjà $\bar X$ :` },
              { f: String.raw`OUT = (A + B + C)\cdot D\cdot\bar E` },
            ],
            crit: String.raw`130 ns par addition des deux étages (0,5), expression de $OUT$ (0,5).` },
        ],
      },
      {
        t: String.raw`Résistance d'une piste en polysilicium`,
        from: String.raw`dans l'esprit du TD10, exercice 10.4, et du partiel 2022-2023`,
        enonce: [
          { p: String.raw`Une piste en polysilicium relie deux pistes en métal 1, de A vers B. Le quadrillage a un maillage de $1\ \mathrm{\mu m}$ de côté.` },
          { svg: FIG_PISTE, cap: String.raw`Liaison en polysilicium entre deux pistes en métal.` },
          { p: String.raw`On donne : métal 1, $0{,}1\ \Omega$ par carré ; polysilicium, $20\ \Omega$ par carré ; chaque contact, $5\ \Omega$.` },
          { p: String.raw`Conventions : le courant passe du métal au polysilicium par les contacts, donc les carreaux de métal et de polysilicium situés sous un contact ne comptent pas. Un carré de coude compte pour un demi-carré. On néglige les effets de bord au changement de largeur.` },
        ],
        q: [
          { q: String.raw`Découpe la structure en éléments résistifs placés en série de A vers B, puis calcule la résistance totale $R_{AB}$.`, pts: 2,
            corr: [
              { p: String.raw`Chaque tronçon vaut $R_\square\times\dfrac{\text{longueur}}{\text{largeur}}$, la longueur étant prise dans le sens du courant. De A vers B :` },
              { list: [
                String.raw`Métal A : longueur 6, largeur 2, soit 3 carrés : $0{,}3\ \Omega$.`,
                String.raw`Contacts côté A : 2 contacts en parallèle : $\frac{5}{2} = 2{,}5\ \Omega$.`,
                String.raw`Polysilicium large : longueur 4, largeur 2, soit 2 carrés : $40\ \Omega$.`,
                String.raw`Polysilicium étroit horizontal : 6 carrés : $120\ \Omega$.`,
                String.raw`Coude : un demi-carré : $10\ \Omega$.`,
                String.raw`Polysilicium vertical : 3 carrés : $60\ \Omega$.`,
                String.raw`Contact côté B : $5\ \Omega$.`,
                String.raw`Métal B : 2 carrés : $0{,}2\ \Omega$.`,
              ] },
              { f: String.raw`R_{AB} = 0{,}3 + 2{,}5 + 40 + 120 + 10 + 60 + 5 + 0{,}2 = 238\ \Omega` },
              { warn: String.raw`Un tronçon deux fois plus large est deux fois moins résistif : compte des carrés (longueur sur largeur), pas des carreaux. Et deux contacts côte à côte sont en parallèle, pas en série.` },
            ],
            crit: String.raw`Nombre de carrés de chaque tronçon, dont le tronçon large (1), coude à un demi-carré et contacts en parallèle (0,5), total de $238\ \Omega$ (0,5).` },
          { q: String.raw`Quelle couche domine $R_{AB}$ ? Déduis-en pourquoi on relie les portes entre elles avec des pistes en métal les plus courtes possible, puis dis comment évolue $R_{AB}$ si la température augmente un peu.`, pts: 1,
            corr: [
              { p: String.raw`Le polysilicium pèse $40 + 120 + 10 + 60 = 230\ \Omega$ sur 238, le métal seulement $0{,}5\ \Omega$ : à dimensions égales, il est 200 fois moins résistif.` },
              { p: String.raw`Le temps de propagation est proportionnel à la résistance traversée (il vaut $R\,C$). Pour le réduire, on réduit $R$ : pistes courtes, et en métal plutôt qu'en polysilicium.` },
              { p: String.raw`Température : le métal est un conducteur, sa résistivité augmente. Le polysilicium est un semi-conducteur, sa résistivité diminue. Comme le polysilicium domine ici, $R_{AB}$ diminue, et le temps de propagation avec elle.` },
            ],
            crit: String.raw`Polysilicium dominant et intérêt du métal et des pistes courtes pour le délai (0,5), effets opposés de la température et conclusion $R_{AB}$ diminue (0,5).` },
        ],
      },
      {
        t: String.raw`Transistors en série, miniaturisation et coût`,
        from: String.raw`d'après le cours (délai d'Elmore) et le TD10, exercice 10.7`,
        enonce: [
          { p: String.raw`Le réseau N d'une porte NAND à trois entrées est formé de trois nMOS en série. Quand ils conduisent tous les trois, la sortie se décharge vers la masse à travers le schéma RC de la figure : chaque nMOS passant est remplacé par sa résistance, $C_1$ et $C_2$ sont les capacités des deux nœuds internes, $C_3$ est la capacité de sortie.` },
          { svg: FIG_ELMORE, cap: String.raw`Schéma RC de la décharge de la sortie à travers trois nMOS en série.` },
          { p: String.raw`Les deux dernières questions sont indépendantes du schéma.` },
        ],
        q: [
          { q: String.raw`Calcule le délai d'Elmore $\tau$ de cette décharge. Compare-le à la valeur obtenue en ignorant les capacités internes.`, pts: 1,
            corr: [
              { p: String.raw`Chaque capacité se décharge à travers toutes les résistances qui la séparent de la masse.` },
              { f: String.raw`\tau = R_1\,C_1 + (R_1 + R_2)\,C_2 + (R_1 + R_2 + R_3)\,C_3` },
              { f: String.raw`\tau = 5\times 2 + 10\times 2 + 15\times 10 = 10 + 20 + 150 = 180\ \mathrm{ns}`, n: String.raw`En $\mathrm{k\Omega}\times\mathrm{pF}$, donc en ns.` },
              { p: String.raw`Sans les capacités internes, il resterait $3\,R\,C_3 = 150\ \mathrm{ns}$ : les nœuds internes ajoutent 30 ns, soit 20 % de plus.` },
            ],
            crit: String.raw`Formule d'Elmore avec les résistances cumulées (0,5), 180 ns et comparaison à 150 ns (0,5).` },
          { q: String.raw`On suppose maintenant toutes les résistances égales à $R$ et toutes les capacités égales à $C$. Exprime $\tau$ pour 3 transistors en série, puis pour 4. Conclus.`, pts: 0.5,
            corr: [
              { f: String.raw`\tau_3 = RC + 2\,RC + 3\,RC = 6\,RC \qquad \tau_4 = 6\,RC + 4\,RC = 10\,RC`, n: String.raw`Cas général : $\tau_n = \frac{n\,(n + 1)}{2}\,RC$.` },
              { p: String.raw`Le délai croît comme le carré du nombre de transistors en série : on limite le nombre d'entrées d'une porte.` },
            ],
            crit: String.raw`$6\,RC$ et $10\,RC$ (0,25), croissance en $n^2$ et conséquence (0,25).` },
          { q: String.raw`Un circuit gravé avec une finesse de 90 nm fonctionne à 400 MHz et consomme 3 W. On le redessine en 60 nm, à tension d'alimentation constante. Calcule le facteur de miniaturisation $S$, la nouvelle fréquence et la nouvelle puissance.`, pts: 1,
            corr: [
              { f: String.raw`S = \frac{90}{60} = 1{,}5` },
              { f: String.raw`f' = f\,S^2 = 400\times 2{,}25 = 900\ \mathrm{MHz} \qquad\qquad P' = \frac{P}{S} = \frac{3}{1{,}5} = 2\ \mathrm{W}` },
              { warn: String.raw`$S$ est le rapport ancienne taille sur nouvelle taille, toujours supérieur à 1. La fréquence varie en $S^2$, la puissance seulement en $\frac{1}{S}$.` },
            ],
            crit: String.raw`$S = 1{,}5$ (0,25), 900 MHz (0,5), 2 W (0,25).` },
          { q: String.raw`Trois méthodologies de conception sont possibles. Manuelle : 100 jours à 100 unités par jour, 10 000 unités de coûts de départ, 1 unité par circuit fabriqué. Semi-automatisée : 50 jours à 80 unités, 2 000 unités de départ, 3 unités par circuit. Automatisée : 10 jours à 50 unités, 500 unités de départ, 13 unités par circuit. Laquelle est la plus économique pour 2 000 circuits ? À partir de combien de circuits la méthodologie manuelle devient-elle la plus économique ?`, pts: 1.5,
            corr: [
              { p: String.raw`Coût total = jours $\times$ coût d'un jour + coûts de départ + $N\times$ coût unitaire, pour $N$ circuits.` },
              { list: [
                String.raw`Manuelle : $100\times 100 + 10\,000 + N = 20\,000 + N$.`,
                String.raw`Semi-automatisée : $50\times 80 + 2\,000 + 3N = 6\,000 + 3N$.`,
                String.raw`Automatisée : $10\times 50 + 500 + 13N = 1\,000 + 13N$.`,
              ] },
              { p: String.raw`Pour $N = 2\,000$ : 22 000 en manuel, 12 000 en semi-automatisé, 27 000 en automatisé. La méthodologie semi-automatisée est la plus économique.` },
              { p: String.raw`La méthodologie manuelle a le plus petit coût unitaire : elle finit par gagner. Elle passe sous la semi-automatisée quand $20\,000 + N = 6\,000 + 3N$, soit $N = 7\,000$. À ce niveau, l'automatisée coûte déjà 92 000 : elle est hors course.` },
              { f: String.raw`N \geq 7\,000\ \text{circuits}`, n: String.raw`Pour information, l'automatisée n'est la meilleure qu'en dessous de 500 circuits ($1\,000 + 13N = 6\,000 + 3N$).` },
            ],
            crit: String.raw`Les trois coûts en fonction de $N$ (0,5), semi-automatisée pour 2 000 circuits (0,5), seuil de 7 000 circuits (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 10.1 : Délai d'une porte NAND`, find: 'Exercice 10.1 : Délai d’une porte NAND', page: 101, lvl: 1,
          why: String.raw`Tu sais compter une capacité de sortie sur un masque et en tirer le délai d'une porte.` },
        { ref: String.raw`Exercice 10.3 : Délai d'un circuit CMOS`, find: 'Exercice 10.3 : Délai d’un circuit CMOS', page: 102, lvl: 2,
          why: String.raw`Pire chemin de chaque réseau, puis addition des étages : le calcul demandé dans presque tous les partiels.` },
        { ref: String.raw`Exercice 10.2 : Délai d'un circuit logique`, find: 'Exercice 10.2 : Délai d’un circuit logique', page: 102, lvl: 2,
          why: String.raw`Tu sais trouver un chemin critique et choisir les portes à accélérer.` },
        { ref: String.raw`Exercice 10.4 : Calcul de résistance`, find: 'Exercice 10.4 : Calcul de résistance', page: 103, lvl: 2,
          why: String.raw`Résistance par carrés avec coudes, contacts en parallèle et changements de largeur, plus l'effet de la température.` },
        { ref: String.raw`Exercice 10.7 : Dimensionnement et ordres de grandeur`, find: 'Exercice .10.7 : Dimensionnement et ordres de grandeur', page: 107, lvl: 1,
          why: String.raw`Miniaturisation (facteur $S$, fréquence, puissance) et coût des trois méthodologies : des points faciles à prendre.` },
        { ref: String.raw`Exercice 10.5 : Conception maladroite`, find: 'Exercice 10.5 : Conception maladroite', page: 104, lvl: 3,
          why: String.raw`Coupe transverse, étapes de fabrication et erreurs de dessin : les questions de cours sur le layout que ce DS ne couvre pas.` },
      ],
    },
  },
};

// Détail pas à pas du DS blanc « De l'atome à la puce », TD9 (logique CMOS).

// ---- Petits outils pour dessiner les schémas (SVG)
const AC = 'var(--acc)', SUN = 'var(--sun)';
const r1 = (v) => Math.round(v * 10) / 10;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="none"/>`;
const gnd = (x, y) => `<path d="M${x - 11} ${y} L${x + 11} ${y} M${x - 7} ${y + 5} L${x + 7} ${y + 5} M${x - 3} ${y + 10} L${x + 3} ${y + 10}"/>`;
const vdd = (x, y) => `<path d="M${x} ${y} L${x} ${y - 10} M${x - 12} ${y - 10} L${x + 12} ${y - 10}"/>${T(x, y - 19, it('V', 'DD'))}`;
const box = (x, y, w, h, attrs = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;
/** Cadre en pointillés qui entoure un groupe de transistors. */
const grp = (x, y, w, h, c = AC) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" stroke="${c}" stroke-dasharray="5 4"/>`;
/** Nom d'un signal logique ; un « ! » en tête le surmonte d'une barre (complément). */
const lab = (x, y, s, a = 'middle', c = 'currentColor') => {
  const barred = s[0] === '!', name = barred ? s.slice(1) : s, w = 9 * name.length;
  const x1 = a === 'end' ? x - w : a === 'start' ? x : x - w / 2;
  return T(x, y, it(name), a, c) + (barred ? `<path d="M${x1} ${y - 12} L${x1 + w} ${y - 12}" stroke="${c}" stroke-width="1.2"/>` : '');
};

// ---- Transistors MOS et réseaux série / parallèle
/** Quand VAL donne la valeur des entrées, les transistors passants sont en couleur et les bloqués estompés. */
let VAL = null;
const isOn = (type, g) => {
  const barred = g[0] === '!', v = VAL[barred ? g.slice(1) : g] ^ (barred ? 1 : 0);
  return type === 'n' ? v === 1 : v === 0;
};
/** MOS vertical : bornes en (x, y - 20) et (x, y + 20), grille à gauche. Le pMOS porte le rond d'inversion. */
const mos = (x, y, type, g) => {
  const xc = x - 8, xg = x - 13, xe = x - 30;
  const on = VAL ? isOn(type, g) : null;
  const body = `<path d="M${x} ${y - 20} L${x} ${y - 9} L${xc} ${y - 9} L${xc} ${y + 9} L${x} ${y + 9} L${x} ${y + 20} M${xg} ${y - 8} L${xg} ${y + 8}"/>`
    + (type === 'p' ? `<circle cx="${xg - 3.5}" cy="${y}" r="3.5"/><path d="M${xg - 7} ${y} L${xe} ${y}"/>` : `<path d="M${xg} ${y} L${xe} ${y}"/>`)
    + lab(xe - 4, y + 4.5, g, 'end', on ? AC : 'currentColor');
  if (on === null) return body;
  return on ? `<g stroke="${AC}" stroke-width="2.6">${body}</g>` : `<g opacity="0.4">${body}</g>`;
};
/** Un réseau est un arbre : 'A' (un transistor de grille A), { s: [...] } (série), { p: [...] } (parallèle). */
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
/** Porte CMOS : réseau P vers V_DD, réseau N vers la masse, sortie au point commun. Options : val (état des entrées), note, title. */
const cmos = (pTree, nTree, out, o = {}) => {
  const p = measure(pTree), n = measure(nTree), x0 = o.x || 0, y0 = o.y || 0;
  const ax = Math.max(p.ax, n.ax), xa = x0 + ax, right = Math.max(p.w - p.ax, n.w - n.ax);
  const yP = y0 + 40, yO = yP + p.h + 14, yN = yO + 14, yG = yN + n.h + 8, xo = xa + right + 16;
  VAL = o.val || null;
  let b = vdd(xa, yP) + drawNet(p, xa - p.ax, yP, 'p') + W([xa, yP + p.h], [xa, yN]) + dot(xa, yO) + W([xa, yO], [xo, yO])
    + drawNet(n, xa - n.ax, yN, 'n') + W([xa, yN + n.h], [xa, yG]) + gnd(xa, yG);
  VAL = null;
  b += lab(xo + 6, yO + 4.5, out, 'start');
  if (o.note) b += T(xo + 20, yO + 4.5, o.note, 'start', SUN);
  if (o.title) b += T(xa, yG + 32, o.title);
  return { b, w: ax + right + 16 + (o.note ? 56 : 30), h: yG - y0 + 14 + (o.title ? 24 : 0), yO: yO - y0, xa, yP, yN };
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
const gNot = (x, y) => `<path d="M${x} ${y - 11} L${x} ${y + 11} L${x + 20} ${y} Z"/>${BUB(x + 23.5, y)}`;
const gAnd = (x, y, inv) => `<path d="M${x} ${y - 15} L${x + 16} ${y - 15} A15 15 0 0 1 ${x + 16} ${y + 15} L${x} ${y + 15} Z"/>${inv ? BUB(x + 34.5, y) : ''}`;
const gOr = (x, y, inv) => `<path d="M${x} ${y - 15} Q${x + 20} ${y - 15} ${x + 34} ${y} Q${x + 20} ${y + 15} ${x} ${y + 15} Q${x + 9} ${y} ${x} ${y - 15} Z"/>${inv ? BUB(x + 37.5, y) : ''}`;

// ---- Graphe des noeuds : un rond par noeud, un trait par transistor
/** nodes : { nom: [x, y, étiquette, demi-largeur] } ; edges : [de, vers, texte, décalage de la courbe, décalage du texte]. */
const graph = (nodes, edges) => {
  let b = '';
  for (const [u, v, txt, off = [0, 0], lo = [0, 0]] of edges) {
    const [x1, y1, , ra = 15] = nodes[u], [x2, y2, , rb = 15] = nodes[v];
    const cx = (x1 + x2) / 2 + off[0], cy = (y1 + y2) / 2 + off[1];
    const sh = (x, y, R) => { const d = Math.hypot(cx - x, cy - y); return [r1(x + R * (cx - x) / d), r1(y + R * (cy - y) / d)]; };
    const [a1, b1] = sh(x1, y1, ra), [a2, b2] = sh(x2, y2, rb);
    b += `<path d="M${a1} ${b1} Q${r1(cx)} ${r1(cy)} ${a2} ${b2}"/>`;
    b += T(0.25 * x1 + 0.5 * cx + 0.25 * x2 + lo[0], 0.25 * y1 + 0.5 * cy + 0.25 * y2 + lo[1] + 4.5, txt, 'middle', AC);
  }
  for (const k of Object.keys(nodes)) {
    const [x, y, l, rx = 15] = nodes[k];
    b += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="15"/>` + T(x, y + 4.5, l);
  }
  return b;
};
const VDDT = it('V', 'DD');

// ---- Couleurs des couches (layout)
const POLY = 'fill="currentColor" fill-opacity="0.72" stroke="none"';
const DIFP = `fill="${AC}" fill-opacity="0.6" stroke="none"`, DIFN = `fill="${SUN}" fill-opacity="0.6" stroke="none"`;

// ================= Exercice 1 =================
const FIG_ORDRE = svg(520, 215,
  lab(30, 48.5, 'A', 'end') + lab(30, 64.5, 'B', 'end') + lab(30, 158.5, 'C', 'end') + lab(30, 174.5, 'D', 'end')
  + W([38, 44], [153, 44]) + W([38, 60], [153, 60]) + gOr(150, 52, true)
  + dot(80, 44) + W([80, 44], [80, 104], [150, 104]) + gNot(150, 104)
  + W([38, 154], [153, 154]) + W([38, 170], [153, 170]) + gOr(150, 162, true)
  + W([177, 104], [230, 104], [230, 125], [270, 125]) + W([191, 162], [230, 162], [230, 141], [270, 141]) + gAnd(270, 133)
  + W([191, 52], [350, 52], [350, 84], [393, 84]) + W([301, 133], [350, 133], [350, 100], [393, 100]) + gOr(390, 92)
  + W([424, 92], [468, 92]) + lab(476, 96.5, 'Y', 'start')
  + T(170, 26, '1 : NOR', 'middle', AC) + T(166, 84, '3 : NOT', 'middle', AC) + T(170, 196, '2 : NOR', 'middle', AC)
  + T(288, 109, '4 : AND', 'middle', AC) + T(408, 68, '5 : OR', 'middle', AC));

const FIG_REGLES = (() => {
  const a = measure('A'), s = measure(S('A', 'B')), p = measure(P('A', 'B'));
  return svg(500, 178,
    W([88, 38], [88, 50]) + drawNet(a, 40, 50, 'n') + W([88, 90], [88, 102])
    + W([238, 18], [238, 30]) + drawNet(s, 190, 30, 'n') + W([238, 110], [238, 122])
    + W([419, 30], [419, 42]) + drawNet(p, 340, 42, 'n') + W([419, 98], [419, 110])
    + T(80, 148, 'une lettre :') + T(80, 166, 'un transistor')
    + T(235, 148, 'un produit :') + T(235, 166, 'en série')
    + T(410, 148, 'une somme :') + T(410, 166, 'en parallèle'));
})();

const E1_P = S('A', P('B', S('C', 'D'))), E1_N = P('A', S('B', P('C', 'D')));
const FIG_NOEUDS = (() => {
  const g = cmos(E1_P, E1_N, 'Y', { x: 120, y: 0 }), xa = g.xa, yP = g.yP, yN = g.yN;
  return svg(440, g.h,
    g.b
    + dot(xa + 31, yP + 40, AC) + T(xa + 40, yP + 38, it('p'), 'start', AC)
    + dot(xa + 31, yP + 88, AC) + T(xa + 40, yP + 92.5, it('q'), 'start', AC)
    + dot(xa + 77, yN + 48, AC) + T(xa + 86, yN + 52.5, it('n'), 'start', AC));
})();

const FIG_EULER = svg(540, 232,
  T(130, 18, 'réseau N') + T(400, 18, 'réseau P')
  + graph({ Y: [130, 55, it('Y')], m: [50, 175, 'masse', 24], n: [210, 175, it('n')] }, [
    ['m', 'Y', `1 : ${it('A')}`, [0, 0], [-26, 0]],
    ['Y', 'n', `2 : ${it('B')}`, [0, 0], [26, 0]],
    ['n', 'm', `3 : ${it('D')}`, [0, -34], [0, -11]],
    ['m', 'n', `4 : ${it('C')}`, [0, 34], [0, 13]],
  ])
  + graph({ V: [400, 50, VDDT, 20], p: [400, 115, it('p')], Y: [470, 195, it('Y')], q: [330, 195, it('q')] }, [
    ['V', 'p', `1 : ${it('A')}`, [0, 0], [28, 0]],
    ['p', 'Y', `2 : ${it('B')}`, [0, 0], [28, -6]],
    ['Y', 'q', `3 : ${it('D')}`, [0, 0], [0, 14]],
    ['q', 'p', `4 : ${it('C')}`, [0, 0], [-28, -6]],
  ]));

// ================= Exercice 2 =================
const E2_P = P(S('A', P('B', 'C')), S('D', 'E')), E2_N = S(P('A', S('B', 'C')), P('D', 'E'));
const FIG_E2_P = (() => {
  const m = measure(E2_P), x = 150, y = 50, xa = x + m.ax;
  return svg(480, 200,
    vdd(xa, y) + drawNet(m, x, y, 'p') + W([xa, y + m.h], [xa, y + m.h + 14]) + lab(xa, y + m.h + 30, 'Y')
    + grp(144, 55, 125, 102) + grp(273, 55, 64, 102)
    + T(134, 100, 'branche', 'end', AC) + T(134, 118, 'de gauche', 'end', AC)
    + T(347, 100, 'branche', 'start', AC) + T(347, 118, 'de droite', 'start', AC));
})();
const FIG_E2_N = (() => {
  const m = measure(E2_N), x = 170, y = 44, xa = x + m.ax;
  return svg(480, 250,
    lab(xa, 18, 'Y') + W([xa, 26], [xa, y]) + drawNet(m, x, y, 'n') + W([xa, y + m.h], [xa, y + m.h + 14]) + gnd(xa, y + m.h + 14)
    + grp(164, 38, 134, 101) + grp(164, 147, 134, 63, SUN)
    + T(308, 85, 'groupe du haut', 'start', AC) + T(308, 183, 'groupe du bas', 'start', SUN));
})();
const FIG_E2_CAS = cmosFig(640, [
  [E2_P, E2_N, 'Y', { val: { A: 1, B: 0, C: 1, D: 0, E: 0 }, note: '= 1', title: 'premier cas : 1, 0, 1, 0, 0' }],
  [E2_P, E2_N, 'Y', { val: { A: 0, B: 1, C: 1, D: 1, E: 0 }, note: '= 0', title: 'second cas : 0, 1, 1, 1, 0' }],
], 60);

// ================= Exercice 3 =================
/** Bande de diffusion vue de gauche à droite : zones (étiquette = ce à quoi elles sont reliées) séparées par les grilles. */
const FIG_BANDES = (() => {
  const x0 = 70, zw = 64, gw = 30, xz = (k) => x0 + k * (zw + gw);
  const row = (y, zones, attrs) => zones.map((z, k) => box(xz(k), y, zw, 30, attrs) + T(xz(k) + zw / 2, y + 19.5, z)).join('');
  const P_ATTR = `fill="${AC}" fill-opacity="0.22" stroke="${AC}" stroke-width="1"`, N_ATTR = `fill="${SUN}" fill-opacity="0.22" stroke="${SUN}" stroke-width="1"`;
  let b = row(50, [VDDT, '(rien)', it('Y'), VDDT, it('Y')], P_ATTR) + row(120, [it('n'), 'masse', it('n'), '(rien)', it('Y')], N_ATTR);
  ['A', 'B', 'C', 'D'].forEach((g, k) => { b += box(xz(k) + zw + 9, 36, 12, 128, POLY) + lab(xz(k) + zw + 15, 26, g); });
  b += T(60, 69.5, 'P+', 'end') + T(60, 139.5, 'N+', 'end');
  b += `<path d="M${xz(0) + 32} 150 L${xz(0) + 32} 180 L${xz(2) + 32} 180 L${xz(2) + 32} 150" stroke="${SUN}" stroke-width="2.2"/>` + T((xz(0) + xz(2)) / 2 + 32, 198, 'pont en métal', 'middle', SUN);
  return svg(540, 208, b);
})();

const FIG_E3_GRAPHE = svg(540, 250,
  T(130, 18, 'diffusion P+') + T(400, 18, 'diffusion N+')
  + graph({ V: [130, 52, VDDT, 20], p: [55, 125, it('p')], Y: [130, 200, it('Y')] }, [
    ['V', 'p', it('A'), [0, 0], [-14, -8]],
    ['p', 'Y', it('B'), [0, 0], [-14, 10]],
    ['V', 'Y', it('C'), [0, 0], [11, 0]],
    ['V', 'Y', it('D'), [80, 0], [12, 0]],
  ])
  + graph({ Y: [400, 48, it('Y')], m: [400, 106, it('m')], n: [400, 164, it('n')], g: [400, 226, 'masse', 24] }, [
    ['Y', 'm', it('D'), [0, 0], [13, 0]],
    ['m', 'n', it('C'), [0, 0], [13, 0]],
    ['n', 'g', it('A'), [-46, 0], [-22, 0]],
    ['n', 'g', it('B'), [46, 0], [22, 0]],
  ]));

const FIG_E3_LOGI = svg(440, 160,
  lab(52, 56.5, 'A', 'end') + lab(52, 72.5, 'B', 'end') + lab(52, 94.5, 'C', 'end') + lab(52, 134.5, 'D', 'end')
  + W([60, 52], [153, 52]) + W([60, 68], [153, 68]) + gOr(150, 60)
  + W([184, 60], [250, 60], [250, 80], [290, 80]) + W([60, 90], [290, 90]) + W([60, 130], [250, 130], [250, 100], [290, 100])
  + gAnd(290, 90, true) + W([328, 90], [380, 90]) + lab(388, 94.5, 'Y', 'start')
  + T(166, 36, 'OR') + T(308, 64, 'NAND') + T(218, 50, `${it('A')} + ${it('B')}`, 'middle', AC));

const FIG_COUPE_P = svg(520, 222,
  box(60, 96, 400, 110, 'fill="currentColor" fill-opacity="0.06"')
  + `<rect x="92" y="96" width="336" height="70" rx="10" stroke="${SUN}" stroke-dasharray="5 4"/>`
  + box(110, 96, 100, 34, DIFP) + box(310, 96, 100, 34, DIFP)
  + box(204, 88, 112, 8, 'fill="currentColor" fill-opacity="0.25" stroke-width="1"') + box(204, 62, 112, 26, POLY)
  + box(140, 66, 30, 30, 'fill="currentColor" fill-opacity="0.3" stroke-width="1"') + box(350, 66, 30, 30, 'fill="currentColor" fill-opacity="0.3" stroke-width="1"')
  + W([155, 66], [155, 44]) + W([260, 62], [260, 44]) + W([365, 66], [365, 44])
  + T(155, 36, 'source') + T(260, 36, 'grille') + T(365, 36, 'drain')
  + T(160, 118, 'P+') + T(360, 118, 'P+') + T(260, 154, 'caisson N', 'middle', SUN) + T(260, 192, 'substrat P'));

// ================= Exercice 4 =================
const E4_P = P(S('A', 'B'), S('!A', '!B')), E4_N = S(P('A', 'B'), P('!A', '!B'));
const FIG_E4_CAS = cmosFig(560, [
  [E4_P, E4_N, 'E', { val: { A: 1, B: 1 }, note: '= 1', title: 'A = 1, B = 1' }],
  [E4_P, E4_N, 'E', { val: { A: 1, B: 0 }, note: '= 0', title: 'A = 1, B = 0' }],
], 70);

export default {
  'elec-td9': {
    // ---------------- Exercice 1 ----------------
    '0.0': [
      { t: String.raw`Repère les opérations cachées dans l'équation`,
        b: [
          { p: String.raw`Tu dois traduire l'équation telle quelle, sans la simplifier. Chaque symbole devient une porte :` },
          { list: [
            String.raw`une grande barre au-dessus d'une somme, comme $\overline{A + B}$ : une porte NOR ;`,
            String.raw`une petite barre sur une seule lettre, $\bar A$ : un inverseur NOT ;`,
            String.raw`un point (produit) : une porte AND ;`,
            String.raw`un plus (somme) : une porte OR.`,
          ] },
        ] },
      { t: String.raw`Fixe l'ordre : de l'intérieur vers l'extérieur`,
        b: [
          { p: String.raw`Une porte ne peut être dessinée que si ses entrées existent déjà. Tu commences donc par ce qui ne dépend que de $A$, $B$, $C$, $D$, et tu finis par l'opération la plus extérieure.` },
          { list: [
            String.raw`1 : $\overline{A + B}$, une NOR sur $A$ et $B$.`,
            String.raw`2 : $\overline{C + D}$, une NOR sur $C$ et $D$.`,
            String.raw`3 : $\bar A$, un NOT sur $A$.`,
            String.raw`4 : $\bar A\cdot\overline{C + D}$, une AND entre les sorties 3 et 2.`,
            String.raw`5 : la somme finale, une OR entre les sorties 1 et 4. Sa sortie est $Y$.`,
          ] },
        ] },
      { t: String.raw`Câble les portes dans cet ordre`,
        b: [
          { svg: FIG_ORDRE, cap: String.raw`Le même circuit que dans le corrigé, avec l'ordre dans lequel tu poses les portes.` },
          { p: String.raw`L'entrée $A$ sert deux fois (dans la NOR 1 et dans le NOT 3) : tu tires une dérivation sur son fil, marquée par un point.` },
          { warn: String.raw`Un croisement de fils sans point n'est pas une connexion. Mets un point partout où deux fils sont vraiment reliés.` },
        ] },
      { t: String.raw`Contrôle : compte les portes`,
        b: [
          { p: String.raw`L'équation contient deux grandes barres, une petite barre, un produit et une somme : $2 + 1 + 1 + 1 = 5$ portes. C'est bien ce que tu as dessiné.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`Ce qu'on cherche, et pourquoi`,
        b: [
          { p: String.raw`Le réseau P est fait de pMOS. Un pMOS conduit quand sa grille est à 0 : un pMOS de grille $X$ se lit $\bar X$. Pour câbler le réseau P, il te faut donc $Y$ écrit avec des lettres barrées une par une, sans grande barre.` },
          { p: String.raw`L'outil pour casser une grande barre, c'est De Morgan :` },
          { f: String.raw`\overline{X + Z} = \bar X\cdot\bar Z \qquad\qquad \overline{X\cdot Z} = \bar X + \bar Z`, n: String.raw`On casse la barre et le signe change.` },
        ] },
      { t: String.raw`De Morgan sur la première NOR`,
        b: [
          { f: String.raw`\overline{A + B} = \bar A\cdot\bar B`, n: String.raw`La barre est coupée en deux, le plus devient un point.` },
        ] },
      { t: String.raw`De Morgan sur la seconde NOR`,
        b: [
          { f: String.raw`\overline{C + D} = \bar C\cdot\bar D` },
          { p: String.raw`Tu remplaces les deux NOR dans l'équation de départ :` },
          { f: String.raw`Y = \bar A\,\bar B + \bar A\cdot\bar C\,\bar D` },
        ] },
      { t: String.raw`Mets le facteur commun en évidence`,
        b: [
          { p: String.raw`Les deux termes contiennent $\bar A$. Tu le sors, comme en algèbre ordinaire :` },
          { f: String.raw`Y = \bar A\,\bar B + \bar A\,\bar C\,\bar D = \bar A\cdot\left(\bar B + \bar C\,\bar D\right)` },
          { p: String.raw`Pourquoi factoriser : chaque lettre écrite coûte un transistor. La forme développée a 5 lettres, la forme factorisée n'en a plus que 4.` },
        ] },
      { t: String.raw`Contrôle sur une valeur`,
        b: [
          { p: String.raw`Prends $A = 0$, $B = 1$, $C = 0$, $D = 0$.` },
          { list: [
            String.raw`Équation de départ : $\overline{0 + 1} + \bar 0\cdot\overline{0 + 0} = 0 + 1\cdot 1 = 1$.`,
            String.raw`Forme factorisée : $\bar 0\cdot(\bar 1 + \bar 0\,\bar 0) = 1\cdot(0 + 1) = 1$.`,
          ] },
          { p: String.raw`Les deux écritures donnent la même valeur. Vérifie aussi qu'il ne reste que des lettres barrées : c'est le cas.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Ce qu'on cherche, et pourquoi`,
        b: [
          { p: String.raw`Le réseau N est fait de nMOS, qui relient la sortie à la masse : il décrit les cas où $Y$ vaut 0, donc $\bar Y$. Un nMOS de grille $X$ se lit $X$. Il te faut donc $\bar Y$ écrit sans aucune barre.` },
          { p: String.raw`Tu pars de la forme factorisée de $Y$, tu barres le tout, puis tu casses les barres avec De Morgan, de l'extérieur vers l'intérieur.` },
        ] },
      { t: String.raw`Première barre : celle du produit extérieur`,
        b: [
          { p: String.raw`L'expression est un produit de deux facteurs : $\bar A$ et la parenthèse. La barre d'un produit donne une somme de barres.` },
          { f: String.raw`\bar Y = \overline{\bar A\cdot\left(\bar B + \bar C\,\bar D\right)} = \overline{\bar A} + \overline{\bar B + \bar C\,\bar D}` },
          { p: String.raw`Deux barres l'une sur l'autre s'annulent : $\overline{\bar A} = A$.` },
          { f: String.raw`\bar Y = A + \overline{\bar B + \bar C\,\bar D}` },
        ] },
      { t: String.raw`Deuxième barre : celle de la somme`,
        b: [
          { p: String.raw`Sous la barre restante, il y a une somme de deux termes : $\bar B$ et $\bar C\,\bar D$. La barre d'une somme donne un produit de barres.` },
          { f: String.raw`\overline{\bar B + \bar C\,\bar D} = \overline{\bar B}\cdot\overline{\bar C\,\bar D} = B\cdot\overline{\bar C\,\bar D}` },
        ] },
      { t: String.raw`Troisième barre : celle du dernier produit`,
        b: [
          { f: String.raw`\overline{\bar C\,\bar D} = \overline{\bar C} + \overline{\bar D} = C + D` },
          { p: String.raw`Tu rassembles les trois morceaux :` },
          { f: String.raw`\bar Y = A + B\cdot(C + D)` },
          { warn: String.raw`Garde les parenthèses autour de $C + D$. Sans elles, tu lirais $B\,C + D$, qui est une autre fonction.` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { p: String.raw`Plus aucune lettre barrée : De Morgan est allé au bout. Et avec les mêmes valeurs que tout à l'heure ($A = 0$, $B = 1$, $C = 0$, $D = 0$) : $\bar Y = 0 + 1\cdot(0 + 0) = 0$, donc $Y = 1$. C'est cohérent avec la question précédente.` },
          { p: String.raw`Remarque : chaque point de $Y$ est devenu un plus dans $\bar Y$, et inversement. C'est la dualité que tu retrouveras entre les deux réseaux.` },
        ] },
    ],
    '0.3': [
      { t: String.raw`La règle de traduction`,
        b: [
          { p: String.raw`Tu as les deux équations. Il reste à les traduire en transistors, avec trois règles seulement.` },
          { svg: FIG_REGLES, cap: String.raw`Les trois règles, dessinées ici avec des nMOS. Elles sont les mêmes pour les pMOS.` },
        ] },
      { t: String.raw`Réseau P : de la parenthèse la plus intérieure vers l'extérieur`,
        b: [
          { p: String.raw`Tu pars de $Y = \bar A\cdot(\bar B + \bar C\,\bar D)$. Chaque lettre barrée est un pMOS dont la grille reçoit la lettre sans barre.` },
          { list: [
            String.raw`$\bar C\,\bar D$ est un produit : pMOS $C$ en série avec pMOS $D$.`,
            String.raw`$\bar B + \bar C\,\bar D$ est une somme : pMOS $B$ en parallèle avec la branche $C$, $D$.`,
            String.raw`$\bar A\cdot(\dots)$ est un produit : pMOS $A$ en série avec tout ce groupe.`,
          ] },
          { p: String.raw`Le réseau P se place entre $V_{DD}$ (en haut) et la sortie $Y$.` },
        ] },
      { t: String.raw`Réseau N : même démarche avec l'autre équation`,
        b: [
          { p: String.raw`Tu pars de $\bar Y = A + B\cdot(C + D)$. Chaque lettre est un nMOS.` },
          { list: [
            String.raw`$C + D$ est une somme : nMOS $C$ en parallèle avec nMOS $D$.`,
            String.raw`$B\cdot(C + D)$ est un produit : nMOS $B$ en série avec ce groupe.`,
            String.raw`$A + \dots$ est une somme : nMOS $A$ en parallèle avec toute la branche.`,
          ] },
          { p: String.raw`Le réseau N se place entre la sortie $Y$ et la masse (en bas).` },
        ] },
      { t: String.raw`Assemble la porte`,
        b: [
          { list: [
            String.raw`Le bas du réseau P et le haut du réseau N se rejoignent en un seul point : c'est la sortie $Y$.`,
            String.raw`Chaque entrée commande deux grilles : un pMOS et un nMOS.`,
            String.raw`Les pMOS portent un petit rond sur la grille, les nMOS non.`,
          ] },
          { p: String.raw`Tu obtiens le schéma du corrigé.` },
          { warn: String.raw`N'écris pas $\bar A$ sur la grille d'un pMOS. La barre de l'équation est déjà faite par le pMOS lui-même : sa grille reçoit $A$.` },
        ] },
      { t: String.raw`Contrôle par la dualité`,
        b: [
          { p: String.raw`Compare les deux réseaux groupe par groupe :` },
          { list: [
            String.raw`$C$ et $D$ : en série en haut, en parallèle en bas.`,
            String.raw`$B$ avec le groupe $C$, $D$ : en parallèle en haut, en série en bas.`,
            String.raw`$A$ avec le reste : en série en haut, en parallèle en bas.`,
          ] },
          { p: String.raw`Tout est inversé : la porte est correcte. Si deux transistors étaient en série dans les deux réseaux, il y aurait une erreur dans l'une des équations.` },
        ] },
    ],
    '0.4': [
      { t: String.raw`La porte unique : deux transistors par lettre`,
        b: [
          { p: String.raw`Rappel du cours : on compte 2 transistors par lettre de l'équation (un pMOS et un nMOS), plus 2 par inverseur.` },
          { p: String.raw`L'équation simplifiée $\bar Y = A + B\cdot(C + D)$ a 4 lettres et ne demande aucun inverseur :` },
          { f: String.raw`4\ \text{pMOS} + 4\ \text{nMOS} = 8\ \text{transistors}` },
        ] },
      { t: String.raw`Le coût de chaque porte élémentaire`,
        b: [
          { p: String.raw`Une porte CMOS simple est toujours inverseuse. Les portes non inversées coûtent donc un inverseur de plus.` },
          { list: [
            String.raw`NOT : 1 pMOS et 1 nMOS, soit 2.`,
            String.raw`NOR à deux entrées : 2 lettres, soit 4.`,
            String.raw`AND : c'est une NAND (4) suivie d'un inverseur (2), soit 6.`,
            String.raw`OR : c'est une NOR (4) suivie d'un inverseur (2), soit 6.`,
          ] },
        ] },
      { t: String.raw`Additionne sur les cinq portes`,
        b: [
          { p: String.raw`Le circuit de la première question contient deux NOR, un NOT, une AND et une OR.` },
          { f: String.raw`\underbrace{4 + 4}_{\text{deux NOR}} + \underbrace{2}_{\text{NOT}} + \underbrace{6}_{\text{AND}} + \underbrace{6}_{\text{OR}} = 22\ \text{transistors}` },
          { p: String.raw`Rapport : $22 / 8 = 2{,}75$. La porte unique en demande presque trois fois moins.` },
          { warn: String.raw`L'erreur classique est de compter 4 transistors pour la AND et pour la OR. Tu trouverais 18 au lieu de 22.` },
        ] },
    ],
    '0.5': [
      { t: String.raw`Ce qu'on cherche`,
        b: [
          { p: String.raw`Dans un layout, deux transistors voisins sur la même diffusion partagent la zone qui les sépare. Une diffusion continue impose donc que chaque transistor ait un noeud commun avec son voisin.` },
          { p: String.raw`Il faut trouver un ordre des grilles qui permette de traverser tous les transistors à la suite, une fois chacun, en passant d'un noeud au suivant. C'est un parcours d'Euler. Comme les bandes de polysilicium sont verticales, le même ordre doit marcher pour les nMOS et pour les pMOS.` },
        ] },
      { t: String.raw`Nomme les noeuds de chaque réseau`,
        b: [
          { svg: FIG_NOEUDS, cap: String.raw`La porte de la question précédente avec ses noeuds internes : p et q dans le réseau P, n dans le réseau N.` },
          { list: [
            String.raw`Réseau N : $A$ entre $Y$ et la masse ; $B$ entre $Y$ et $n$ ; $C$ et $D$ entre $n$ et la masse.`,
            String.raw`Réseau P : $A$ entre $V_{DD}$ et $p$ ; $B$ entre $p$ et $Y$ ; $C$ entre $p$ et $q$ ; $D$ entre $q$ et $Y$.`,
          ] },
        ] },
      { t: String.raw`Cherche l'ordre en commençant par le réseau le plus contraint`,
        b: [
          { p: String.raw`Redessine chaque réseau comme un graphe : un rond par noeud, un trait par transistor. Le réseau P est le plus contraint, car $V_{DD}$ n'est touché que par $A$ : le parcours doit commencer (ou finir) par $A$.` },
          { list: [
            String.raw`Côté P, tu pars de $V_{DD}$ : $A$ t'amène en $p$. De $p$ partent $B$ et $C$.`,
            String.raw`Si tu prends $B$ : tu arrives en $Y$, d'où seul $D$ repart vers $q$, puis $C$ te ramène en $p$. Ordre $A$, $B$, $D$, $C$.`,
            String.raw`Si tu prends $C$ : tu arrives en $q$, puis $D$ t'amène en $Y$, puis $B$ en $p$. Ordre $A$, $C$, $D$, $B$.`,
          ] },
        ] },
      { t: String.raw`Teste ces ordres côté N`,
        b: [
          { list: [
            String.raw`$A$, $B$, $D$, $C$ : masse, $A$, $Y$, $B$, $n$, $D$, masse, $C$, $n$. Chaque transistor part bien du noeud où le précédent est arrivé : ça marche.`,
            String.raw`$A$, $C$, $D$, $B$ : après $A$ tu es en $Y$ ou à la masse. $C$ doit partir de la masse et arrive en $n$, $D$ ramène à la masse, mais $B$ ne touche pas la masse : ça bloque.`,
          ] },
          { svg: FIG_EULER, cap: String.raw`Le parcours A, B, D, C dans les deux graphes. Les numéros donnent l'ordre de passage.` },
        ] },
      { t: String.raw`Lis les zones de diffusion le long du parcours`,
        b: [
          { p: String.raw`Les noeuds traversés, dans l'ordre, sont les zones de diffusion de gauche à droite. Il y en a une de plus que de grilles : 5 zones pour 4 grilles.` },
          { list: [
            String.raw`Diffusion P : $V_{DD}$, grille $A$, $p$, grille $B$, $Y$, grille $D$, $q$, grille $C$, $p$.`,
            String.raw`Diffusion N : masse, grille $A$, $Y$, grille $B$, $n$, grille $D$, masse, grille $C$, $n$.`,
          ] },
          { p: String.raw`Dans chaque colonne, la zone P et la zone N de $Y$ sont reliées en métal pour former la sortie.` },
        ] },
      { t: String.raw`Les noeuds qui reviennent deux fois, et le noeud sans contact`,
        b: [
          { list: [
            String.raw`$p$ apparaît deux fois côté P (zones 2 et 5), $n$ deux fois côté N (zones 3 et 5) : ce sont deux morceaux du même noeud. Un pont en métal les relie.`,
            String.raw`La masse apparaît deux fois côté N (zones 1 et 4) : chacune descend vers le rail de masse.`,
            String.raw`$q$ n'apparaît qu'une fois et ne sort pas de la diffusion : pas de contact.`,
          ] },
          { p: String.raw`Tu retrouves le layout du corrigé.` },
        ] },
      { t: String.raw`Contrôle : pourquoi l'ordre A, B, C, D ne convient pas`,
        b: [
          { p: String.raw`Côté N il marche : masse, $A$, $Y$, $B$, $n$, $C$, masse, $D$, $n$. Côté P : $V_{DD}$, $A$, $p$, $B$, $Y$, puis il faudrait $C$. Or $C$ est entre $p$ et $q$ : il ne touche pas $Y$. La diffusion P devrait être coupée.` },
          { p: String.raw`En testant les ordres un par un, seuls $A$, $B$, $D$, $C$ et son miroir $C$, $D$, $B$, $A$ conviennent des deux côtés.` },
        ] },
    ],
    // ---------------- Exercice 2 ----------------
    '1.0': [
      { t: String.raw`La règle de lecture d'un réseau P`,
        b: [
          { p: String.raw`C'est le chemin inverse de l'exercice 1 : tu pars des transistors et tu remontes à l'équation. Le réseau P relie $V_{DD}$ à la sortie : il dit quand $Y$ vaut 1, donc il donne directement $Y$.` },
          { list: [
            String.raw`Un pMOS de grille $X$ conduit quand $X = 0$ : il se lit $\bar X$.`,
            String.raw`Deux éléments en série conduisent si l'un ET l'autre conduisent : produit.`,
            String.raw`Deux éléments en parallèle conduisent si l'un OU l'autre conduit : somme.`,
          ] },
        ] },
      { t: String.raw`Découpe le réseau en branches`,
        b: [
          { p: String.raw`Pars de $V_{DD}$ et descends vers $Y$. Le fil se sépare tout de suite en deux branches, qui se rejoignent juste avant $Y$ : elles sont en parallèle.` },
          { svg: FIG_E2_P, cap: String.raw`Le réseau P du circuit 1, isolé. Deux branches en parallèle entre l'alimentation et la sortie.` },
        ] },
      { t: String.raw`Lis chaque branche`,
        b: [
          { list: [
            String.raw`Branche de gauche. En bas, $B$ et $C$ sont côte à côte, reliés par le haut et par le bas : parallèle, soit $\bar B + \bar C$. Le pMOS $A$ est au-dessus, sur le même fil : série, soit $\bar A\cdot(\bar B + \bar C)$.`,
            String.raw`Branche de droite. $D$ puis $E$ sur le même fil : série, soit $\bar D\,\bar E$.`,
          ] },
        ] },
      { t: String.raw`Additionne les deux branches`,
        b: [
          { f: String.raw`Y = \bar A\cdot(\bar B + \bar C) + \bar D\,\bar E` },
          { p: String.raw`Contrôle : 5 pMOS sur le schéma, 5 lettres dans l'équation, toutes barrées.` },
          { warn: String.raw`Les parenthèses comptent : $\bar A$ multiplie tout le groupe $B$, $C$, pas seulement $\bar B$.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`La règle de lecture d'un réseau N`,
        b: [
          { p: String.raw`Le réseau N relie la sortie à la masse : il dit quand $Y$ vaut 0. L'équation que tu lis est donc celle de $\bar Y$. Un nMOS de grille $X$ conduit quand $X = 1$ : il se lit $X$, sans barre. Série et parallèle se lisent comme avant.` },
        ] },
      { t: String.raw`Découpe le réseau en groupes`,
        b: [
          { p: String.raw`Pars de $Y$ et descends vers la masse. Tout le courant traverse un premier groupe, puis un second : ces deux groupes sont en série.` },
          { svg: FIG_E2_N, cap: String.raw`Le réseau N du circuit 1, isolé. Deux groupes en série entre la sortie et la masse.` },
        ] },
      { t: String.raw`Lis chaque groupe`,
        b: [
          { list: [
            String.raw`Groupe du haut. À droite, $B$ puis $C$ sur le même fil : série, soit $B\,C$. À gauche, $A$ seul, en parallèle avec cette branche : $A + B\,C$.`,
            String.raw`Groupe du bas. $D$ et $E$ côte à côte : parallèle, soit $D + E$.`,
          ] },
        ] },
      { t: String.raw`Multiplie les deux groupes`,
        b: [
          { f: String.raw`\bar Y = (A + B\,C)\cdot(D + E)` },
          { p: String.raw`Contrôle par la dualité avec la question précédente : $B$ et $C$ étaient en parallèle en haut, ils sont en série ici ; $D$ et $E$ étaient en série, ils sont en parallèle.` },
          { warn: String.raw`Écris bien $\bar Y$ à gauche du signe égal. Écrire $Y = (A + B\,C)\cdot(D + E)$ est faux et coûte la moitié des points.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Le plan`,
        b: [
          { p: String.raw`Tu as $Y$ d'un côté et $\bar Y$ de l'autre. Pour les comparer, barre l'équation du réseau N : tu obtiens une seconde expression de $Y$. Il reste à la transformer avec De Morgan jusqu'à retrouver celle du réseau P.` },
          { f: String.raw`Y = \overline{\bar Y} = \overline{(A + B\,C)\cdot(D + E)}` },
        ] },
      { t: String.raw`Casse la barre du produit`,
        b: [
          { p: String.raw`Sous la barre : un produit de deux parenthèses. La barre d'un produit donne la somme des barres.` },
          { f: String.raw`Y = \overline{A + B\,C} + \overline{D + E}` },
        ] },
      { t: String.raw`Casse les deux barres de somme`,
        b: [
          { p: String.raw`Chaque terme est la barre d'une somme : elle donne un produit de barres.` },
          { f: String.raw`\overline{A + B\,C} = \bar A\cdot\overline{B\,C} \qquad\qquad \overline{D + E} = \bar D\,\bar E` },
        ] },
      { t: String.raw`Casse la dernière barre`,
        b: [
          { f: String.raw`\overline{B\,C} = \bar B + \bar C` },
          { p: String.raw`En rassemblant :` },
          { f: String.raw`Y = \bar A\cdot(\bar B + \bar C) + \bar D\,\bar E` },
          { p: String.raw`C'est mot pour mot l'équation lue sur le réseau P. Les deux réseaux décrivent la même fonction : quand l'un conduit, l'autre est coupé.` },
        ] },
      { t: String.raw`La forme à une seule barre`,
        b: [
          { p: String.raw`C'est la ligne de départ du calcul : le réseau N, barré une fois.` },
          { f: String.raw`Y = \overline{(A + B\,C)\cdot(D + E)}` },
          { p: String.raw`Retiens le raccourci du cours : quand $Y$ s'écrit comme une grande barre sur une expression sans aucune barre, cette expression est directement le réseau N.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`La règle, à appliquer transistor par transistor`,
        b: [
          { list: [
            String.raw`nMOS : passant si sa grille est à 1.`,
            String.raw`pMOS : passant si sa grille est à 0.`,
          ] },
          { p: String.raw`Chaque entrée commande un pMOS et un nMOS : pour une valeur donnée, l'un des deux est passant et l'autre bloqué. Ensuite, tu cherches un chemin fait uniquement de transistors passants, de $V_{DD}$ à $Y$ ou de $Y$ à la masse.` },
        ] },
      { t: String.raw`Premier cas : liste des transistors passants`,
        b: [
          { p: String.raw`$A = 1$, $B = 0$, $C = 1$, $D = 0$, $E = 0$.` },
          { list: [
            String.raw`Entrées à 0 : $B$, $D$, $E$. Ce sont les pMOS passants.`,
            String.raw`Entrées à 1 : $A$, $C$. Ce sont les nMOS passants.`,
          ] },
        ] },
      { t: String.raw`Premier cas : cherche les chemins`,
        b: [
          { list: [
            String.raw`En haut, branche de droite : $D$ et $E$ en série, tous deux passants. $Y$ est relié à $V_{DD}$. (La branche de gauche est coupée par $A$, peu importe.)`,
            String.raw`En bas : le groupe $D$, $E$ est en série avec tout le reste, et ses deux nMOS sont bloqués. Aucun chemin vers la masse.`,
          ] },
          { p: String.raw`Donc $Y = 1$.` },
          { svg: FIG_E2_CAS, cap: String.raw`Les deux cas. En couleur et en trait épais : les transistors passants. Estompés : les transistors bloqués.` },
        ] },
      { t: String.raw`Second cas : liste des transistors passants`,
        b: [
          { p: String.raw`$A = 0$, $B = 1$, $C = 1$, $D = 1$, $E = 0$.` },
          { list: [
            String.raw`Entrées à 0 : $A$, $E$. Ce sont les pMOS passants.`,
            String.raw`Entrées à 1 : $B$, $C$, $D$. Ce sont les nMOS passants.`,
          ] },
        ] },
      { t: String.raw`Second cas : cherche les chemins`,
        b: [
          { list: [
            String.raw`En haut, branche de gauche : $A$ passe, mais ensuite $B$ et $C$ sont tous les deux bloqués. Coupée.`,
            String.raw`En haut, branche de droite : $E$ passe, mais $D$ est bloqué, et ils sont en série. Coupée.`,
            String.raw`En bas, groupe du haut : $B$ et $C$ en série, tous deux passants. Groupe du bas : $D$ passant. Le chemin est complet de $Y$ à la masse.`,
          ] },
          { p: String.raw`Donc $Y = 0$.` },
        ] },
      { t: String.raw`Contrôle avec l'équation`,
        b: [
          { f: String.raw`\bar Y = (A + B\,C)\cdot(D + E)` },
          { list: [
            String.raw`Premier cas : $\bar Y = (1 + 0\cdot 1)\cdot(0 + 0) = 1\cdot 0 = 0$, donc $Y = 1$.`,
            String.raw`Second cas : $\bar Y = (0 + 1\cdot 1)\cdot(1 + 0) = 1\cdot 1 = 1$, donc $Y = 0$.`,
          ] },
          { p: String.raw`Dans les deux cas, un seul des deux réseaux conduit : la sortie n'est jamais reliée à la fois à $V_{DD}$ et à la masse, ni laissée en l'air.` },
        ] },
    ],
    '1.4': [
      { t: String.raw`Découpe le circuit en étages`,
        b: [
          { p: String.raw`Quand la sortie d'une porte commande les grilles d'une autre, lis les étages l'un après l'autre, de gauche à droite. Ici : un premier étage d'entrées $A$, $B$ et de sortie $X$, puis un second d'entrée $X$ et de sortie $S$.` },
        ] },
      { t: String.raw`Premier étage : lis le réseau P`,
        b: [
          { p: String.raw`Deux pMOS, $A$ et $B$, en série entre $V_{DD}$ et $X$ : produit de lettres barrées.` },
          { f: String.raw`X = \bar A\,\bar B` },
          { p: String.raw`Vérification par le réseau N : deux nMOS en parallèle, $\bar X = A + B$. En barrant : $X = \overline{A + B}$, et De Morgan redonne $\bar A\,\bar B$.` },
          { p: String.raw`pMOS en série et nMOS en parallèle : c'est la signature d'une NOR.` },
        ] },
      { t: String.raw`Second étage : un inverseur`,
        b: [
          { p: String.raw`Un seul pMOS et un seul nMOS, grilles reliées à $X$. Réseau P : $S = \bar X$.` },
          { f: String.raw`S = \bar X = \overline{\overline{A + B}} = A + B` },
          { p: String.raw`Les deux barres s'annulent : le circuit complet est une porte OR.` },
        ] },
      { t: String.raw`Contrôle par la table de vérité, et comptage`,
        b: [
          { f: String.raw`\begin{array}{cc|c|c} A & B & X & S \\ \hline 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 \\ 1 & 1 & 0 & 1 \end{array}`, n: String.raw`$X$ ne vaut 1 que si $A = B = 0$ (NOR). $S$ est son inverse : c'est bien la table du OR.` },
          { p: String.raw`Transistors : 4 pour la NOR, 2 pour l'inverseur, soit 6.` },
          { warn: String.raw`Une porte CMOS à un seul étage est toujours inverseuse (NOT, NAND, NOR). Une OR ou une AND demande forcément un second étage inverseur.` },
        ] },
    ],
    // ---------------- Exercice 3 ----------------
    '2.0': [
      { t: String.raw`Compte les transistors`,
        b: [
          { p: String.raw`Rappel du cours : il y a un transistor partout où une bande de polysilicium croise une diffusion. La diffusion du haut (P+, dans le caisson N) porte les pMOS, celle du bas (N+) porte les nMOS.` },
          { p: String.raw`4 bandes de polysilicium, 2 diffusions : $4\times 2 = 8$ croisements, soit 4 pMOS et 4 nMOS.` },
        ] },
      { t: String.raw`Écris la suite des zones de chaque diffusion`,
        b: [
          { p: String.raw`Les grilles découpent chaque diffusion en 5 zones. Pour chaque zone, suis le métal qui part de son contact : il mène au rail du haut ($V_{DD}$), au rail du bas (masse), à la piste de sortie $Y$, ou à un pont vers une autre zone. Une zone sans carré plein n'est reliée à rien d'autre.` },
          { svg: FIG_BANDES, cap: String.raw`Les deux diffusions du layout, lues de gauche à droite. Chaque case est une zone, avec ce à quoi elle est reliée. Les barres verticales sont les grilles.` },
        ] },
      { t: String.raw`La règle pour lire série et parallèle`,
        b: [
          { p: String.raw`Chaque transistor relie la zone à sa gauche à la zone à sa droite.` },
          { list: [
            String.raw`Zone sans contact entre deux grilles : tout le courant du premier transistor passe dans le second. Ils sont en série.`,
            String.raw`Deux transistors qui relient les deux mêmes noeuds : ils sont en parallèle.`,
          ] },
        ] },
      { t: String.raw`Lis la diffusion P`,
        b: [
          { list: [
            String.raw`$A$ : entre $V_{DD}$ et la zone sans contact. $B$ : entre cette zone et $Y$. Donc $A$ et $B$ en série, entre $V_{DD}$ et $Y$.`,
            String.raw`$C$ : entre $Y$ et $V_{DD}$.`,
            String.raw`$D$ : entre $V_{DD}$ et $Y$.`,
          ] },
          { p: String.raw`Trois chemins relient les deux mêmes noeuds $V_{DD}$ et $Y$ : la branche $A$, $B$, le pMOS $C$ et le pMOS $D$ sont en parallèle.` },
        ] },
      { t: String.raw`Lis la diffusion N, avec le pont`,
        b: [
          { p: String.raw`Le pont en métal relie la première et la troisième zone : c'est un seul noeud, que le schéma appelle $n$.` },
          { list: [
            String.raw`$A$ : entre $n$ et la masse. $B$ : entre la masse et $n$. Mêmes noeuds : $A$ et $B$ en parallèle.`,
            String.raw`$C$ : entre $n$ et la zone sans contact. $D$ : entre cette zone et $Y$. Donc $C$ et $D$ en série, entre $n$ et $Y$.`,
          ] },
          { warn: String.raw`Sans le pont, la première zone N ne serait reliée à rien et le nMOS $A$ ne servirait à rien. Cherche toujours où va le métal avant de conclure.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Passe par le graphe des noeuds`,
        b: [
          { p: String.raw`Avant de dessiner des transistors, dessine un rond par noeud et un trait par transistor, à partir de la lecture de la question précédente. Appelle $p$ la zone sans contact du haut, $m$ celle du bas, $n$ le noeud ponté.` },
          { svg: FIG_E3_GRAPHE, cap: String.raw`Un trait par transistor. À gauche les pMOS, à droite les nMOS.` },
        ] },
      { t: String.raw`Dessine le réseau P`,
        b: [
          { p: String.raw`Entre $V_{DD}$ et $Y$, le graphe montre trois chemins : $A$ puis $B$, $C$ seul, $D$ seul.` },
          { p: String.raw`Tu dessines donc trois branches côte à côte, reliées en haut à $V_{DD}$ et en bas à $Y$ : la première porte deux pMOS l'un sous l'autre ($A$, $B$), les deux autres un seul pMOS.` },
        ] },
      { t: String.raw`Dessine le réseau N`,
        b: [
          { p: String.raw`Entre $Y$ et la masse, le graphe est une chaîne : $D$, puis $C$, puis le couple $A$, $B$ en parallèle.` },
          { p: String.raw`Des éléments en série peuvent être dessinés dans n'importe quel ordre sans changer la fonction. Le corrigé place le groupe $A$, $B$ en haut, puis $C$, puis $D$ : c'est la même porte.` },
        ] },
      { t: String.raw`Assemble et contrôle`,
        b: [
          { p: String.raw`Réseau P en haut, réseau N en bas, sortie $Y$ au point commun, chaque grille étiquetée. Tu obtiens le schéma du corrigé.` },
          { list: [
            String.raw`$A$ et $B$ : en série en haut, en parallèle en bas.`,
            String.raw`Le groupe $A$, $B$, puis $C$, puis $D$ : en parallèle en haut, en série en bas.`,
          ] },
          { p: String.raw`Les deux réseaux sont duaux : la lecture du layout est cohérente.` },
        ] },
    ],
    '2.2': [
      { t: String.raw`Équation par le réseau P`,
        b: [
          { p: String.raw`pMOS : lettre barrée. Série : produit. Parallèle : somme. Trois branches en parallèle :` },
          { list: [
            String.raw`$A$ en série avec $B$ : $\bar A\,\bar B$ ;`,
            String.raw`$C$ seul : $\bar C$ ;`,
            String.raw`$D$ seul : $\bar D$.`,
          ] },
          { f: String.raw`Y = \bar A\,\bar B + \bar C + \bar D` },
        ] },
      { t: String.raw`Équation par le réseau N`,
        b: [
          { p: String.raw`nMOS : lettre sans barre, et on lit $\bar Y$. Trois éléments en série : le groupe ($A$ parallèle $B$), puis $C$, puis $D$.` },
          { f: String.raw`\bar Y = (A + B)\cdot C\cdot D` },
        ] },
      { t: String.raw`Vérifie que c'est la même fonction`,
        b: [
          { p: String.raw`Barre l'équation du réseau N, puis De Morgan. La barre d'un produit de trois facteurs donne la somme des trois barres :` },
          { f: String.raw`Y = \overline{(A + B)\cdot C\cdot D} = \overline{A + B} + \bar C + \bar D` },
          { p: String.raw`Puis la barre de la somme :` },
          { f: String.raw`\overline{A + B} = \bar A\,\bar B \quad\Longrightarrow\quad Y = \bar A\,\bar B + \bar C + \bar D` },
          { p: String.raw`C'est l'équation du réseau P.` },
        ] },
      { t: String.raw`Choisis la forme qui coûte le moins de portes`,
        b: [
          { p: String.raw`Compte les portes de chaque écriture.` },
          { list: [
            String.raw`$Y = \overline{(A + B)\cdot C\cdot D}$ : une OR pour $A + B$, puis un produit de trois signaux suivi d'une barre, c'est-à-dire une NAND à trois entrées. 2 portes.`,
            String.raw`$Y = \bar A\,\bar B + \bar C + \bar D$ : une NOR pour $\bar A\,\bar B$, un inverseur pour $\bar C$, un autre pour $\bar D$, une OR à trois entrées. 4 portes.`,
          ] },
          { svg: FIG_E3_LOGI, cap: String.raw`Le circuit le plus économe : une OR suivie d'une NAND à trois entrées.` },
        ] },
      { t: String.raw`Contrôle sur deux valeurs`,
        b: [
          { list: [
            String.raw`$A = 1$, $B = 0$, $C = 1$, $D = 1$ : la OR sort 1, la NAND reçoit 1, 1, 1 et sort 0. Avec l'autre forme : $\bar 1\,\bar 0 + \bar 1 + \bar 1 = 0$. Accord.`,
            String.raw`$A = 1$, $B = 1$, $C = 0$, $D = 1$ : la NAND a une entrée à 0, elle sort 1. Avec l'autre forme : $0 + \bar 0 + 0 = 1$. Accord.`,
          ] },
        ] },
    ],
    '2.3': [
      { t: String.raw`Situe le plan de coupe`,
        b: [
          { p: String.raw`Tu coupes le long de la diffusion N+, donc en traversant la grille. De gauche à droite, tu rencontres : une zone N+ avec son contact, la grille, une autre zone N+ avec son contact. L'une est la source, l'autre le drain.` },
        ] },
      { t: String.raw`Empile les couches de bas en haut`,
        b: [
          { list: [
            String.raw`Le substrat, dopé P : c'est toute la plaquette.`,
            String.raw`Deux zones dopées N+ implantées en surface : la source et le drain. Elles s'arrêtent aux bords de la grille.`,
            String.raw`Entre les deux, sous la grille : le canal. Au repos, c'est du substrat P.`,
            String.raw`Sur le canal : une couche mince d'oxyde de silicium, isolante.`,
            String.raw`Sur l'oxyde : la grille en polysilicium.`,
            String.raw`Sur chaque zone N+ : un contact qui monte vers une piste en métal 1.`,
          ] },
          { p: String.raw`C'est le dessin du corrigé.` },
        ] },
      { t: String.raw`Pourquoi la grille et les zones N+ sont alignées`,
        b: [
          { p: String.raw`Rappel du cours : le polysilicium est déposé avant l'implantation de la source et du drain. La grille sert de cache, donc les zones N+ commencent exactement à ses bords. C'est le procédé auto-aligné. Sur ton dessin, ne fais pas passer une zone N+ continue sous la grille.` },
        ] },
      { t: String.raw`Ce qui change pour un pMOS`,
        b: [
          { p: String.raw`Il faut inverser les dopages : source et drain en P+, dans un matériau N. Comme la plaquette est de type P, on crée d'abord un caisson N (n-well) dans le substrat, et on y implante les deux zones P+. L'oxyde, la grille et les contacts ne changent pas.` },
          { svg: FIG_COUPE_P, cap: String.raw`Coupe d'un pMOS : mêmes couches que le nMOS, mais zones P+ dans un caisson N.` },
          { p: String.raw`C'est pour cela que l'énoncé précise que la diffusion du haut est dans un caisson N.` },
        ] },
    ],
    // ---------------- Exercice 4 ----------------
    '3.0': [
      { t: String.raw`La méthode : somme des lignes où la sortie vaut 1`,
        b: [
          { p: String.raw`Rappel du cours : pour passer d'une table de vérité à une équation, tu prends les lignes où la sortie vaut 1. Chaque ligne donne un produit des entrées (barrée si elle vaut 0, non barrée si elle vaut 1), et tu additionnes ces produits.` },
          { p: String.raw`Ici $E$ vaut 1 sur deux lignes : la première et la dernière.` },
        ] },
      { t: String.raw`Écris un produit par ligne`,
        b: [
          { list: [
            String.raw`Ligne $A = 0$, $B = 0$ : les deux entrées valent 0, donc les deux sont barrées : $\bar A\,\bar B$.`,
            String.raw`Ligne $A = 1$, $B = 1$ : aucune barre : $A\,B$.`,
          ] },
          { p: String.raw`$E$ vaut 1 dans le premier cas OU dans le second :` },
          { f: String.raw`E = \bar A\,\bar B + A\,B` },
        ] },
      { t: String.raw`Contrôle sur les deux autres lignes`,
        b: [
          { list: [
            String.raw`$A = 0$, $B = 1$ : $\bar 0\,\bar 1 + 0\cdot 1 = 1\cdot 0 + 0 = 0$.`,
            String.raw`$A = 1$, $B = 0$ : $\bar 1\,\bar 0 + 1\cdot 0 = 0\cdot 1 + 0 = 0$.`,
          ] },
          { p: String.raw`L'équation donne bien 0 là où la table donne 0.` },
        ] },
      { t: String.raw`Compare avec le XOR`,
        b: [
          { p: String.raw`Le XOR du cours vaut 1 quand les entrées sont différentes : $A \oplus B = \bar A\,B + A\,\bar B$. Mets les deux tables côte à côte :` },
          { f: String.raw`\begin{array}{cc|c|c} A & B & A \oplus B & E \\ \hline 0 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \end{array}` },
          { p: String.raw`Sur chaque ligne, $E$ est l'inverse du XOR : $E = \overline{A \oplus B}$. C'est la porte XNOR.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`Ce que chaque réseau exige`,
        b: [
          { list: [
            String.raw`Réseau P : $E$ écrit avec des signaux barrés uniquement (un pMOS de grille $X$ se lit $\bar X$).`,
            String.raw`Réseau N : $\bar E$ écrit avec des signaux non barrés uniquement (un nMOS de grille $X$ se lit $X$).`,
          ] },
          { p: String.raw`Regarde $E = \bar A\,\bar B + A\,B$ : le premier terme convient au réseau P, le second non, car $A$ et $B$ n'y sont pas barrés.` },
        ] },
      { t: String.raw`Réseau P : l'astuce de la double barre`,
        b: [
          { p: String.raw`Tu ne peux pas simplifier $E$ davantage. L'idée : considérer $\bar A$ comme un signal à part entière. Alors $A$ est ce signal barré : $A = \overline{\bar A}$. Un pMOS dont la grille reçoit $\bar A$ se lit $\overline{\bar A} = A$.` },
          { f: String.raw`E = \bar A\,\bar B + \overline{\bar A}\;\overline{\bar B}` },
          { list: [
            String.raw`Premier produit : pMOS de grille $A$ en série avec pMOS de grille $B$.`,
            String.raw`Second produit : pMOS de grille $\bar A$ en série avec pMOS de grille $\bar B$.`,
            String.raw`La somme : ces deux branches en parallèle.`,
          ] },
        ] },
      { t: String.raw`Réseau N : barre E et casse la barre de la somme`,
        b: [
          { f: String.raw`\bar E = \overline{\bar A\,\bar B + A\,B} = \overline{\bar A\,\bar B}\cdot\overline{A\,B}`, n: String.raw`Barre d'une somme : produit des barres.` },
        ] },
      { t: String.raw`Casse les deux barres de produit`,
        b: [
          { f: String.raw`\overline{\bar A\,\bar B} = \overline{\bar A} + \overline{\bar B} = A + B \qquad\qquad \overline{A\,B} = \bar A + \bar B` },
          { f: String.raw`\bar E = (A + B)\cdot(\bar A + \bar B)` },
          { list: [
            String.raw`Première parenthèse : nMOS $A$ en parallèle avec nMOS $B$.`,
            String.raw`Seconde parenthèse : nMOS de grille $\bar A$ en parallèle avec nMOS de grille $\bar B$.`,
            String.raw`Le produit : ces deux groupes en série.`,
          ] },
        ] },
      { t: String.raw`Contrôle : développe le réseau N`,
        b: [
          { f: String.raw`(A + B)\cdot(\bar A + \bar B) = A\,\bar A + A\,\bar B + B\,\bar A + B\,\bar B` },
          { p: String.raw`Or $A\,\bar A = 0$ et $B\,\bar B = 0$ (règle du cours $a\,\bar a = 0$). Il reste :` },
          { f: String.raw`\bar E = A\,\bar B + \bar A\,B` },
          { p: String.raw`C'est le XOR, comme trouvé à la question précédente.` },
        ] },
      { t: String.raw`Les signaux à fabriquer`,
        b: [
          { p: String.raw`Les grilles ont besoin de $A$, $B$, $\bar A$ et $\bar B$. Seuls $A$ et $B$ sont fournis. Il faut donc deux inverseurs CMOS : l'un reçoit $A$ et sort $\bar A$, l'autre reçoit $B$ et sort $\bar B$.` },
          { warn: String.raw`Ici, la barre sur la grille est un vrai signal, fabriqué par un inverseur. Ne confonds pas avec l'exercice 1, où les grilles des pMOS recevaient les lettres sans barre.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`Commence par les deux inverseurs`,
        b: [
          { p: String.raw`Un inverseur CMOS : un pMOS relié à $V_{DD}$ et un nMOS relié à la masse, grilles reliées (entrée), drains reliés (sortie). Tu en dessines un d'entrée $A$ et de sortie $\bar A$, un autre d'entrée $B$ et de sortie $\bar B$.` },
        ] },
      { t: String.raw`Dessine le réseau P de la porte principale`,
        b: [
          { p: String.raw`D'après $E = \bar A\,\bar B + \overline{\bar A}\;\overline{\bar B}$ : deux branches en parallèle entre $V_{DD}$ et $E$.` },
          { list: [
            String.raw`Branche de gauche : pMOS de grille $A$, puis pMOS de grille $B$, en série.`,
            String.raw`Branche de droite : pMOS de grille $\bar A$, puis pMOS de grille $\bar B$, en série.`,
          ] },
        ] },
      { t: String.raw`Dessine le réseau N`,
        b: [
          { p: String.raw`D'après $\bar E = (A + B)\cdot(\bar A + \bar B)$ : deux groupes en série entre $E$ et la masse.` },
          { list: [
            String.raw`Groupe du haut : nMOS $A$ en parallèle avec nMOS $B$.`,
            String.raw`Groupe du bas : nMOS de grille $\bar A$ en parallèle avec nMOS de grille $\bar B$.`,
          ] },
          { p: String.raw`Relie ensuite la sortie de chaque inverseur aux deux grilles marquées de la barre correspondante. Tu obtiens le schéma du corrigé.` },
        ] },
      { t: String.raw`Compte les transistors`,
        b: [
          { list: [
            String.raw`Porte principale : l'équation a 4 lettres ($A$, $B$, $\bar A$, $\bar B$), soit 4 pMOS et 4 nMOS : 8.`,
            String.raw`Deux inverseurs à 2 transistors : 4.`,
          ] },
          { f: String.raw`8 + 2 + 2 = 12\ \text{transistors}` },
          { p: String.raw`C'est le même compte que le XOR du cours, ce qui est logique : même structure, sortie inversée.` },
        ] },
      { t: String.raw`Contrôle sur deux lignes de la table`,
        b: [
          { p: String.raw`Une grille marquée $\bar A$ reçoit l'inverse de $A$. Avec $A = 1$ : elle est à 0, donc ce pMOS est passant et ce nMOS bloqué.` },
          { svg: FIG_E4_CAS, cap: String.raw`La porte principale pour deux lignes de la table. En couleur : les transistors passants.` },
          { list: [
            String.raw`$A = 1$, $B = 1$ : en haut, la branche $\bar A$, $\bar B$ (grilles à 0) conduit. En bas, le groupe $\bar A$, $\bar B$ est bloqué. $E = 1$.`,
            String.raw`$A = 1$, $B = 0$ : en haut, la branche de gauche est coupée par $A$, celle de droite par $\bar B$ (à 1). En bas, $A$ conduit dans le premier groupe et $\bar B$ dans le second. $E = 0$.`,
          ] },
          { p: String.raw`Les deux résultats sont ceux de la table.` },
        ] },
    ],
  },
};

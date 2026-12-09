// Détail pas à pas du partiel blanc d'électromagnétisme : chaque correction dépliée étape par étape.

const C = 'currentColor';
const ACC = 'var(--acc)';
const SUN = 'var(--sun)';
const n1 = (v) => Math.round(v * 10) / 10;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ln = (x1, y1, x2, y2, c = C, dash = '') =>
  `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const head = (x, y, ang, c = C) => {
  const h = 9, w = 3.8, ca = Math.cos(ang), sa = Math.sin(ang);
  const bx = x - h * ca, by = y - h * sa;
  return `<path d="M${n1(x)} ${n1(y)} L${n1(bx - w * sa)} ${n1(by + w * ca)} L${n1(bx + w * sa)} ${n1(by - w * ca)} Z" fill="${c}" stroke="${c}" stroke-width="1"/>`;
};
const arr = (x1, y1, x2, y2, c = C, dash = '') => ln(x1, y1, x2, y2, c, dash) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c);
const darr = (x1, y1, x2, y2, c = C) => arr(x1, y1, x2, y2, c) + head(x1, y1, Math.atan2(y1 - y2, x1 - x2), c);
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sb = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const arc = (cx, cy, r, a0, a1, c = C) => {   // angles en degrés, sens trigonométrique à l'écran (y vers le haut)
  const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${n1(x1)} ${n1(y1)}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
};
const poly = (pts, c = C) => `<path d="M${pts.map(([x, y]) => `${n1(x)} ${n1(y)}`).join(' L')}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
// flèche partant de (x, y), de longueur len, dans la direction deg (sens trigonométrique à l'écran)
const arrP = (x, y, len, deg, c = C, dash = '') => { const [x2, y2] = pol(x, y, len, deg); return arr(x, y, x2, y2, c, dash); };
const axes = (x, y) => arr(x, y, x + 50, y) + tx(x + 56, y + 4, it('x')) + arr(x, y, x, y - 50) + tx(x - 4, y - 56, it('y'), 'end') + cOut(x, y) + tx(x - 10, y + 20, it('z'), 'end');

// ---------------------------------------------------------------- Exercice 1 : boule
const figCoquille = (() => {
  const cx = 150, cy = 120;
  let s = circ(cx, cy, 95) + circ(cx, cy, 52, ACC, '5 4') + circ(cx, cy, 62, ACC, '5 4');
  s += dot(cx, cy) + tx(cx - 8, cy + 4, it('O'), 'end');
  const [ax, ay] = pol(cx, cy, 52, 30);
  s += arr(cx, cy, ax, ay) + tx(168, 98, it('r'));
  const [bx, by] = pol(cx, cy, 95, 240);
  s += arr(cx, cy, bx, by) + tx(104, 186, it('R'), 'end');
  s += ln(205, 140, 288, 140, SUN) + tx(294, 144, 'épaisseur ' + it('dr'), 'start', SUN);
  s += tx(294, 70, 'coquille sphérique de rayon ' + it('r'), 'start', ACC);
  s += tx(294, 92, 'surface : 4π' + it('r') + '²');
  s += tx(294, 190, 'volume : ' + it('d') + 'τ = 4π' + it('r') + '² ' + it('dr'));
  return svg(520, 240, s);
})();

const figSymBoule = (() => {
  const cx = 150, cy = 130;
  const [mx, my] = pol(cx, cy, 150, 25);
  const [lx, ly] = pol(cx, cy, 122, 205);
  let s = circ(cx, cy, 80) + dot(cx, cy) + tx(cx - 4, cy + 20, it('O'), 'end');
  s += ln(lx, ly, mx, my, ACC, '6 4') + tx(lx - 2, ly - 12, 'Π' + sb('2'), 'start', ACC);
  s += dot(mx, my) + tx(mx + 2, my + 20, it('M'));
  s += arrP(mx, my, 52, 25, SUN) + tx(mx + 54, my - 22, it('E'), 'start', SUN);
  s += tx(350, 110, 'Π' + sb('1') + ' : le plan de la figure', 'start', ACC);
  s += tx(350, 136, 'Π' + sb('2') + ' : perpendiculaire à la figure,', 'start', ACC);
  s += tx(350, 154, 'il la coupe selon la droite (' + it('OM') + ')', 'start', ACC);
  s += tx(350, 196, it('E') + ' est dans Π' + sb('1') + ' et dans Π' + sb('2') + ' :', 'start', SUN);
  s += tx(350, 214, it('E') + ' est porté par (' + it('OM') + ')', 'start', SUN);
  return svg(600, 250, s);
})();

const figGaussBoule = (() => {
  const cx = 160, cy = 145;
  let s = circ(cx, cy, 60) + circ(cx, cy, 105, ACC, '6 4') + dot(cx, cy) + tx(cx - 8, cy + 4, it('O'), 'end');
  for (const a of [20, 110, 200, 290]) { const [x, y] = pol(cx, cy, 105, a); s += arrP(x, y, 34, a, SUN); }
  const [mx, my] = pol(cx, cy, 105, 20);
  s += ln(cx, cy, mx, my, C, '4 4') + dot(mx, my) + tx(mx - 12, my + 2, it('M'), 'end') + tx(200, 118, it('r'));
  s += tx(mx + 38, my - 8, it('E'), 'start', SUN);
  const [rx, ry] = pol(cx, cy, 60, 250);
  s += arr(cx, cy, rx, ry) + tx(138, 178, it('R'), 'end');
  s += tx(330, 80, 'sphère de Gauss de rayon ' + it('r'), 'start', ACC);
  s += tx(330, 100, 'aire : 4π' + it('r') + '²', 'start', ACC);
  s += tx(330, 150, it('E') + ' est radial, comme ' + it('dS') + ' :', 'start', SUN);
  s += tx(330, 168, 'il traverse la sphère à angle droit', 'start', SUN);
  s += tx(330, 186, 'avec la même norme partout', 'start', SUN);
  s += tx(330, 236, 'boule chargée de rayon ' + it('R'));
  return svg(580, 290, s);
})();

const figQint = (() => {
  let s = '';
  // gauche : r inférieur à R
  s += circ(140, 125, 85) + circ(140, 125, 50, ACC, '6 4') + dot(140, 125);
  let [x, y] = pol(140, 125, 85, 135); s += arr(140, 125, x, y) + tx(84, 86, it('R'), 'end');
  [x, y] = pol(140, 125, 50, 20); s += arr(140, 125, x, y, ACC) + tx(158, 110, it('r'), 'start', ACC);
  s += tx(140, 238, it('r') + ' ≤ ' + it('R') + ' : la sphère de Gauss ne contient', 'middle');
  s += tx(140, 256, 'qu\'une partie de la charge', 'middle');
  // droite : r supérieur à R
  s += circ(440, 125, 55) + circ(440, 125, 95, ACC, '6 4') + dot(440, 125);
  [x, y] = pol(440, 125, 55, 135); s += arr(440, 125, x, y) + tx(398, 84, it('R'), 'end');
  [x, y] = pol(440, 125, 95, 20); s += arr(440, 125, x, y, ACC) + tx(500, 94, it('r'), 'start', ACC);
  s += tx(440, 238, it('r') + ' ≥ ' + it('R') + ' : la sphère de Gauss contient', 'middle');
  s += tx(440, 256, 'toute la charge ' + it('Q'), 'middle');
  return svg(600, 270, s);
})();

const figGrapheE = (() => {
  const x0 = 60, y0 = 200, xr = 200, h = 140;
  let s = arr(x0, y0, 490, y0) + tx(496, y0 + 4, it('r')) + arr(x0, y0, x0, 28) + tx(x0 - 8, 30, it('E'), 'end');
  const a = [], b = [];
  for (let x = x0; x <= xr; x += 5) a.push([x, y0 - h * ((x - x0) / (xr - x0)) ** 3]);
  for (let x = xr; x <= 470; x += 5) b.push([x, y0 - h * ((xr - x0) / (x - x0)) ** 2]);
  s += poly(a, ACC) + poly(b, SUN);
  s += ln(x0, y0 - h, xr, y0 - h, C, '3 5') + ln(xr, y0 - h, xr, y0, C, '3 5');
  s += tx(xr, y0 + 18, it('R'), 'middle') + tx(x0 - 8, y0 - h + 4, it('E') + '(' + it('R') + ')', 'end') + tx(x0 - 6, y0 + 16, '0', 'end');
  s += tx(72, 130, 'croît en ' + it('r') + '³', 'start', ACC) + tx(290, 100, 'décroît en 1/' + it('r') + '²', 'start', SUN);
  return svg(520, 235, s);
})();

// ---------------------------------------------------------------- Exercice 2 : câble coaxial
const figGaussCyl = (() => {
  const ya = 125;
  let s = ln(20, ya, 480, ya, C, '2 6') + head(490, ya, 0) + tx(498, ya + 4, it('z'));
  s += ln(30, ya - 12, 470, ya - 12, ACC) + ln(30, ya + 12, 470, ya + 12, ACC) + tx(36, ya - 20, 'âme (+λ)', 'start', ACC);
  s += ln(30, 35, 470, 35, SUN) + ln(30, 215, 470, 215, SUN) + tx(36, 27, 'gaine (−λ)', 'start', SUN);
  s += rect(160, 75, 180, 100, C, '6 4');
  for (const x of [200, 250, 300]) s += arr(x, 75, x, 46);
  for (const x of [200, 250, 300]) s += arr(x, 175, x, 204);
  s += tx(308, 62, it('E'));
  s += arr(340, 95, 374, 95) + tx(380, 99, it('dS'));
  s += arr(160, 95, 126, 95) + tx(120, 99, it('dS'), 'end');
  s += darr(162, 160, 338, 160) + tx(250, 154, it('h'), 'middle');
  s += darr(180, ya - 2, 180, 77) + tx(174, 100, it('r'), 'end');
  s += tx(250, 240, 'cylindre de Gauss (pointillés) vu de côté', 'middle');
  return svg(540, 252, s);
})();

const figGaussCoupe = (() => {
  const cx = 160, cy = 150;
  let s = circ(cx, cy, 30, ACC) + circ(cx, cy, 95, SUN) + circ(cx, cy, 62, C, '6 4') + circ(cx, cy, 125, C, '6 4');
  s += tx(cx, cy + 5, '+λ', 'middle', ACC) + tx(cx, cy + 88, '−λ', 'middle', SUN);
  s += tx(197, 92, '1') + tx(229, 38, '2');
  s += tx(320, 96, 'surface 1 : entre l\'âme et la gaine');
  s += tx(320, 116, 'elle ne contient que l\'âme', 'start', ACC);
  s += tx(320, 176, 'surface 2 : autour de tout le câble');
  s += tx(320, 196, 'elle contient l\'âme et la gaine', 'start', SUN);
  return svg(580, 300, s);
})();

const figSymCoax = (() => {
  const cx = 170, cy = 150;
  let s = circ(cx, cy, 30) + circ(cx, cy, 110) + cOut(cx, cy) + tx(cx - 10, cy + 22, it('I'), 'end');
  const [mx, my] = pol(cx, cy, 70, 20), [ax, ay] = pol(cx, cy, 140, 200), [bx, by] = pol(cx, cy, 150, 20);
  s += ln(ax, ay, bx, by, ACC, '6 4') + tx(bx + 6, by + 2, 'Π', 'start', ACC);
  s += dot(mx, my) + tx(mx + 4, my + 18, it('M'));
  s += arrP(mx, my, 50, 110, SUN) + tx(mx - 24, my - 48, it('B'), 'end', SUN);
  s += tx(345, 130, 'Π : plan contenant l\'axe (' + it('Oz') + ')', 'start', ACC);
  s += tx(345, 148, 'et le point ' + it('M') + ', vu par la tranche', 'start', ACC);
  s += tx(345, 190, it('B') + ' est perpendiculaire à Π :', 'start', SUN);
  s += tx(345, 208, 'il est porté par ' + it('u') + sb('θ'), 'start', SUN);
  return svg(600, 290, s);
})();

const figAmpere = (() => {
  const cx = 160, cy = 150;
  let s = circ(cx, cy, 40, ACC) + circ(cx, cy, 100, SUN) + cOut(cx, cy, ACC, 5);
  for (const a of [70, 160, 250, 340]) { const [x, y] = pol(cx, cy, 100, a); s += cIn(x, y, SUN); }
  for (const r of [22, 70, 128]) s += circ(cx, cy, r, C, '6 4') + head(cx - 4, cy - r, Math.PI);
  s += tx(176, 180, '1') + tx(214, 216, '2') + tx(255, 256, '3');
  s += tx(330, 60, 'contours orientés comme ' + it('u') + sb('θ'));
  s += tx(330, 78, '(sens trigonométrique, ' + it('z') + ' vers toi)');
  s += tx(330, 124, 'contour 1 : une partie de ' + it('I'), 'start', ACC);
  s += tx(330, 150, 'contour 2 : tout le courant ' + it('I'), 'start', ACC);
  s += tx(330, 176, 'contour 3 : ' + it('I') + ' de l\'âme', 'start', SUN);
  s += tx(330, 194, 'et −' + it('I') + ' de la gaine', 'start', SUN);
  s += tx(330, 240, 'point : courant vers toi') + tx(330, 258, 'croix : courant qui s\'éloigne');
  return svg(600, 300, s);
})();

const figGrapheB = (() => {
  const x0 = 60, y0 = 200, x1 = 130, x2 = 400, h = 140;
  let s = arr(x0, y0, 490, y0) + tx(496, y0 + 4, it('r')) + arr(x0, y0, x0, 28) + tx(x0 - 8, 30, it('B'), 'end');
  const b = [];
  for (let x = x1; x <= x2; x += 5) b.push([x, y0 - h * (x1 - x0) / (x - x0)]);
  const yb = y0 - h * (x1 - x0) / (x2 - x0);
  s += ln(x0, y0, x1, y0 - h, ACC) + poly(b, ACC) + ln(x2, yb, x2, y0, ACC, '3 5') + ln(x2, y0 - 1.5, 470, y0 - 1.5, ACC);
  s += ln(x0, y0 - h, x1, y0 - h, C, '3 5') + ln(x1, y0 - h, x1, y0, C, '3 5');
  s += tx(x1, y0 + 18, it('R') + sb('1'), 'middle') + tx(x2, y0 + 18, it('R') + sb('2'), 'middle') + tx(x0 - 6, y0 + 16, '0', 'end');
  s += tx(x1 + 10, y0 - h + 2, it('B') + sb('max') + ' = 1 mT');
  s += tx(230, 120, 'décroît en 1/' + it('r'), 'start', ACC) + tx(410, 180, 'nul', 'start', ACC);
  return svg(520, 235, s);
})();

const figLorentzCoax = (() => {
  const mx = 200, my = 130;
  let s = arr(mx, my, 290, my, ACC) + tx(296, my + 4, it('E'), 'start', ACC);
  s += arr(mx, my, mx, 46, SUN) + tx(mx + 8, 52, it('B'), 'start', SUN);
  s += arr(mx, my, 112, my, C, '5 4') + tx(110, my - 10, it('v') + ' ∧ ' + it('B'), 'middle');
  s += cOut(mx, my) + tx(mx + 10, my + 22, it('v') + ' (vers toi)');
  s += tx(60, 200, 'côté âme') + tx(300, 200, 'côté gaine');
  s += arr(360, 70, 410, 70) + tx(416, 74, it('u') + sb('r')) + arr(360, 70, 360, 20) + tx(368, 26, it('u') + sb('θ')) + cOut(360, 70) + tx(350, 90, it('u') + sb('z'), 'end');
  s += tx(330, 130, it('u') + sb('z') + ' ∧ ' + it('u') + sb('θ') + ' = −' + it('u') + sb('r'));
  return svg(480, 220, s);
})();

// ---------------------------------------------------------------- Exercice 3 : spectromètre
const figCondo = (() => {
  let s = ln(120, 40, 120, 220, ACC) + ln(300, 40, 300, 220, ACC);
  s += tx(120, 30, it('P') + sb('1'), 'middle', ACC) + tx(300, 30, it('P') + sb('2'), 'middle', ACC);
  for (const y of [70, 130, 190]) s += tx(104, y + 5, '+', 'middle') + tx(316, y + 5, '−', 'middle') + arr(134, y, 286, y, SUN);
  s += tx(210, 120, it('E'), 'middle', SUN);
  s += tx(92, 104, '+' + it('Q'), 'end') + tx(92, 124, 'potentiel', 'end') + tx(92, 142, 'élevé', 'end');
  s += tx(330, 104, '−' + it('Q')) + tx(330, 124, 'potentiel') + tx(330, 142, 'bas');
  s += darr(122, 240, 298, 240) + tx(210, 258, it('d'), 'middle');
  s += arr(400, 220, 450, 220) + tx(456, 224, it('x'));
  return svg(480, 268, s);
})();

const figForceO = (() => {
  const ox = 170, oy = 90;
  let s = dot(ox, oy) + tx(ox - 10, oy - 8, it('O'), 'end');
  s += arr(ox, oy, 270, oy, SUN) + tx(276, oy + 4, it('v') + sb('0') + ' (selon ' + it('x') + ')', 'start', SUN);
  s += cOut(110, 50, ACC) + tx(100, 54, it('B') + ' (vers toi)', 'end', ACC);
  s += arr(ox, oy, ox, 180) + tx(ox + 10, 176, it('f') + ' = ' + it('e') + ' ' + it('v') + sb('0') + ' ∧ ' + it('B') + ' (selon −' + it('y') + ')');
  s += axes(420, 110);
  s += tx(30, 214, 'main droite : pouce selon ' + it('v') + sb('0') + ', index selon ' + it('B') + ', majeur selon ' + it('f'));
  return svg(520, 228, s);
})();

const figCercle = (() => {
  const px = 120, kx = 120, ky = 160, R = 100;
  let s = ln(px, 24, px, 300, ACC) + tx(px, 16, it('P') + sb('2'), 'middle', ACC);
  s += `<path d="M120 60 A100 100 0 0 1 120 260" stroke="${SUN}" fill="none" stroke-width="1.6" stroke-dasharray="6 4"/>`;
  s += dot(px, 60, SUN) + tx(px - 8, 52, it('O'), 'end') + dot(px, 260, SUN) + tx(px - 8, 280, it('D'), 'end');
  s += dot(kx, ky) + tx(kx - 8, ky + 4, 'centre', 'end');
  s += arr(px, 60, 172, 60, SUN) + tx(150, 48, it('v') + sb('0'), 'middle', SUN);
  s += arr(kx + R, ky, kx + R, ky + 46, SUN) + tx(kx + R + 8, ky + 44, it('v'), 'start', SUN);
  for (const a of [45, 0, -45]) { const [x, y] = pol(kx, ky, R, a); s += arrP(x, y, 40, a + 180); }
  s += tx(184, 152, it('f'));
  s += ln(40, 60, 112, 60, C, '2 5') + ln(40, 260, 112, 260, C, '2 5') + darr(40, 62, 40, 258) + tx(34, 140, '2' + it('R'), 'end');
  s += tx(132, 284, it('y') + ' = −2' + it('R') + ' = −40 cm');
  for (const [x, y] of [[300, 50], [380, 50], [460, 50]]) s += cOut(x, y, ACC);
  s += tx(476, 54, it('B'), 'start', ACC);
  s += tx(270, 120, 'la force pointe toujours') + tx(270, 138, 'vers le centre du cercle');
  s += axes(400, 270);
  return svg(520, 312, s);
})();

const figHallDet = (() => {
  let s = rect(120, 70, 240, 100);
  s += arr(50, 120, 118, 120, ACC) + arr(362, 120, 430, 120, ACC) + tx(72, 110, it('I'), 'middle', ACC) + tx(404, 110, it('I'), 'middle', ACC);
  s += cOut(140, 120, SUN) + tx(152, 125, it('B'), 'start', SUN);
  s += dot(240, 120, C, 4);
  s += arr(233, 120, 185, 120) + tx(208, 112, it('v'), 'middle');
  s += arr(240, 127, 240, 160, SUN) + tx(232, 152, it('f') + sb('m'), 'end', SUN);
  s += arr(240, 113, 240, 80) + tx(232, 96, '−' + it('e') + it('E') + sb('H'), 'end');
  s += arr(310, 94, 310, 148, ACC) + tx(317, 126, it('E') + sb('H'), 'start', ACC);
  s += tx(175, 87, '+ + +', 'middle') + tx(340, 87, '+ +', 'middle') + tx(175, 166, '− − −', 'middle') + tx(340, 166, '− −', 'middle');
  s += tx(240, 60, 'face ' + it('y') + ' = +' + it('b') + '/2 : manque d\'électrons', 'middle');
  s += tx(240, 192, 'face ' + it('y') + ' = −' + it('b') + '/2 : les électrons s\'accumulent', 'middle');
  s += arr(440, 210, 490, 210) + tx(496, 214, it('x')) + arr(440, 210, 440, 160) + tx(436, 154, it('y'), 'end') + cOut(440, 210) + tx(430, 230, it('z'), 'end');
  return svg(520, 244, s);
})();

// ---------------------------------------------------------------- Exercice 4 : demi-cercle
const figSymArc = (() => {
  const ox = 250, oy = 160, a = 110;
  let s = ln(110, oy, 390, oy, C, '2 6') + arc(ox, oy, a, 0, 180);
  s += ln(ox, 28, ox, 278, ACC, '6 4') + tx(ox + 8, 34, 'plan (' + it('yOz') + ')', 'start', ACC);
  const [px, py] = pol(ox, oy, a, 50), [qx, qy] = pol(ox, oy, a, 130);
  s += ln(ox, oy, px, py, C, '4 4') + ln(ox, oy, qx, qy, C, '4 4');
  s += dot(px, py) + tx(px + 8, py - 4, it('P')) + dot(qx, qy) + tx(qx - 8, qy - 4, it('P') + '\'', 'end');
  s += arrP(ox, oy, 62, 230) + arrP(ox, oy, 62, 310);
  s += tx(204, 222, it('dE') + ' (dû à ' + it('P') + ')', 'end') + tx(298, 222, it('dE') + '\' (dû à ' + it('P') + '\')');
  s += arr(ox, oy, ox, 252, SUN) + tx(ox + 8, 262, 'somme', 'start', SUN);
  s += dot(ox, oy) + tx(222, 154, it('O'), 'end');
  s += tx(366, 178, it('A')) + tx(134, 178, it('A') + '\'', 'end');
  s += arc(ox, oy, 28, 0, 50) + tx(ox + 34, oy - 8, 'θ');
  s += axes(50, 80);
  return svg(500, 290, s);
})();

const figBiot = (() => {
  const ox = 200, oy = 200, a = 120;
  let s = ln(60, oy, 340, oy, C, '2 6') + arc(ox, oy, a, 0, 180, ACC);
  const [hx, hy] = pol(ox, oy, a, 130);
  s += head(hx, hy, Math.atan2(-Math.cos(130 * Math.PI / 180), -Math.sin(130 * Math.PI / 180)), ACC) + tx(108, 98, it('I'), 'end', ACC);
  const [px, py] = pol(ox, oy, a, 60);
  s += ln(ox, oy, px, py, C, '4 4') + dot(px, py) + tx(px + 8, py - 2, it('P'));
  s += arrP(px, py, 50, 150, ACC) + tx(210, 66, it('dl'), 'end', ACC);
  s += arrP(px, py, 60, 240, SUN) + tx(240, 146, it('PO'), 'start', SUN);
  s += cOut(ox, oy, SUN) + tx(ox - 12, oy + 20, it('O'), 'end') + tx(ox + 4, oy + 24, it('dB') + ' (vers toi)', 'start', SUN);
  s += arc(ox, oy, 26, 0, 60) + tx(ox + 32, oy - 10, 'θ');
  s += tx(320, oy + 18, it('A'), 'middle') + tx(80, oy + 18, it('A') + '\'', 'middle');
  s += tx(370, 70, it('dl') + ' selon ' + it('e') + sb('θ'), 'start', ACC);
  s += tx(370, 100, it('PO') + ' selon −' + it('e') + sb('r'), 'start', SUN);
  s += tx(370, 130, it('e') + sb('θ') + ' ∧ (−' + it('e') + sb('r') + ') = +' + it('e') + sb('z'));
  s += tx(370, 160, 'tire-bouchon : on tourne de');
  s += tx(370, 178, it('dl') + ' vers ' + it('PO') + ', on avance vers toi');
  return svg(590, 240, s);
})();

const circuit = (ox, oy, a) => {
  let s = arc(ox, oy, a, 0, 180, ACC) + arc(ox, oy, 2 * a, 0, 180, ACC);
  s += ln(ox + a, oy, ox + 2 * a, oy, ACC) + ln(ox - 2 * a, oy, ox - a, oy, ACC);
  const rad = Math.PI / 180;
  const [h1x, h1y] = pol(ox, oy, a, 65), [h2x, h2y] = pol(ox, oy, 2 * a, 115);
  s += head(h1x, h1y, Math.atan2(-Math.cos(65 * rad), -Math.sin(65 * rad)), ACC);
  s += head(h2x, h2y, Math.atan2(Math.cos(115 * rad), Math.sin(115 * rad)), ACC);
  s += head(ox + 1.2 * a, oy, Math.PI, ACC) + head(ox - 1.8 * a, oy, Math.PI, ACC);
  return s;
};

const figSegments = (() => {
  const ox = 250, oy = 190, a = 70;
  let s = circuit(ox, oy, a);
  s += dot(ox, oy) + tx(ox, oy + 18, it('O'), 'middle');
  s += tx(ox + a, oy + 18, it('A'), 'middle') + tx(ox - a, oy + 18, it('A') + '\'', 'middle') + tx(ox + 2 * a, oy + 18, it('B'), 'middle') + tx(ox - 2 * a, oy + 18, it('B') + '\'', 'middle');
  s += tx(ox + 10, oy - a + 20, it('C') + sb('1'), 'start', ACC) + tx(ox + 10, oy - 2 * a - 10, it('C') + sb('2'), 'start', ACC);
  s += dot(360, oy, SUN);
  s += arr(378, oy + 11, 344, oy + 11, SUN) + tx(360, oy + 30, it('dl'), 'middle', SUN);
  s += arr(372, oy - 11, 332, oy - 11) + tx(354, oy - 20, it('PO'), 'middle');
  s += tx(30, 250, 'Sur un segment, ' + it('dl') + ' et ' + it('PO') + ' sont portés par la même droite (' + it('Ox') + ').');
  s += tx(30, 272, it('C') + sb('1') + ' : parcouru dans le sens trigonométrique, champ en ' + it('O') + ' vers toi.');
  s += tx(30, 294, it('C') + sb('2') + ' : parcouru dans le sens horaire, champ en ' + it('O') + ' qui s\'éloigne de toi.');
  return svg(520, 306, s);
})();

const figLaplace = (() => {
  const ox = 250, oy = 215, a = 80;
  let s = circuit(ox, oy, a);
  for (const t of [40, 90, 140]) {
    const [x1, y1] = pol(ox, oy, a, t); s += arrP(x1, y1, 26, t, SUN);
    const [x2, y2] = pol(ox, oy, 2 * a, t); s += arrP(x2, y2, 26, t + 180, SUN);
  }
  s += arr(ox + 1.5 * a, oy, ox + 1.5 * a, oy - 26, SUN) + arr(ox - 1.5 * a, oy, ox - 1.5 * a, oy - 26, SUN);
  s += dot(ox, oy) + tx(ox, oy + 18, it('O'), 'middle');
  s += tx(ox + a, oy + 18, it('A'), 'middle') + tx(ox - a, oy + 18, it('A') + '\'', 'middle') + tx(ox + 2 * a, oy + 18, it('B'), 'middle') + tx(ox - 2 * a, oy + 18, it('B') + '\'', 'middle');
  s += cOut(40, 40, ACC) + tx(54, 45, it('B') + sb('0') + ' (vers toi)', 'start', ACC);
  s += tx(410, 50, it('C') + sb('1') + ' : forces vers l\'extérieur', 'start', SUN);
  s += tx(410, 72, it('C') + sb('2') + ' : forces vers l\'intérieur', 'start', SUN);
  s += tx(410, 94, 'segments : forces selon +' + it('y'), 'start', SUN);
  s += axes(480, 200);
  return svg(590, 246, s);
})();

// FIGS-END

export default {
  'em-partiel': {
    // ================================================================ Exercice 1
    '0.0': [
      { t: String.raw`L'unité de $\rho_0$`, b: [
        { p: String.raw`Dans $\rho(r) = \rho_0\,\dfrac{r^2}{R^2}$, la fraction est une longueur au carré divisée par une longueur au carré : elle n'a pas d'unité. Donc $\rho_0$ a la même unité que $\rho$.` },
        { p: String.raw`$\rho$ est une charge par unité de volume : $\rho_0$ s'exprime en $\mathrm{C\cdot m^{-3}}$. C'est la valeur de la densité à la surface, en $r = R$.` },
      ] },
      { t: String.raw`L'outil : sommer la charge de coquilles sphériques`, b: [
        { p: String.raw`Rappel de cours : $Q = \iiint \rho\,d\tau$. La densité change avec $r$, tu ne peux donc pas faire « densité fois volume ». Tu découpes la boule en morceaux où $\rho$ est constante : des coquilles sphériques de rayon $r$ et d'épaisseur $dr$.` },
        { svg: figCoquille, cap: String.raw`Sur toute la coquille, $r$ est le même, donc $\rho$ aussi. Son volume est sa surface $4\pi r^2$ multipliée par son épaisseur $dr$.` },
        { p: String.raw`C'est ce que donne l'élément de volume sphérique $d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi$ une fois les angles intégrés : $\int_0^{\pi}\sin\theta\,d\theta = 2$ et $\int_0^{2\pi}d\varphi = 2\pi$, soit $2\times 2\pi = 4\pi$.` },
        { f: String.raw`dQ = \rho(r)\times 4\pi r^2\,dr` },
      ] },
      { t: String.raw`Le calcul de l'intégrale, ligne par ligne`, b: [
        { p: String.raw`Tu sommes de $r = 0$ (centre) à $r = R$ (surface). Au-delà, $\rho = 0$.` },
        { f: String.raw`Q = \int_0^R \rho_0\,\frac{r^2}{R^2}\times 4\pi r^2\,dr`, n: String.raw`on remplace $\rho(r)$ par son expression` },
        { f: String.raw`Q = \frac{4\pi\rho_0}{R^2}\int_0^R r^4\,dr`, n: String.raw`on sort les constantes ; $r^2\times r^2 = r^4$` },
        { f: String.raw`Q = \frac{4\pi\rho_0}{R^2}\left[\frac{r^5}{5}\right]_0^R = \frac{4\pi\rho_0}{R^2}\times\frac{R^5}{5} = \frac{4\pi\rho_0 R^3}{5}`, n: String.raw`primitive de $r^4$ : $\frac{r^5}{5}$ ; puis $\frac{R^5}{R^2} = R^3$` },
      ] },
      { t: String.raw`Contrôle : unité et comparaison avec la boule uniforme`, b: [
        { p: String.raw`Unité : $\rho_0 R^3$ est en $\mathrm{C\cdot m^{-3}}\times\mathrm{m^3} = \mathrm{C}$. C'est bien une charge.` },
        { p: String.raw`Si la densité valait $\rho_0$ partout, tu aurais $\rho_0\times\frac43\pi R^3$. Ici la densité est plus faible que $\rho_0$ partout sauf à la surface : $Q$ doit être plus petite. Le rapport vaut $\dfrac{4\pi/5}{4\pi/3} = \dfrac35$, inférieur à $1$. C'est cohérent.` },
        { warn: String.raw`L'erreur classique est d'écrire $Q = \rho_0\times\frac43\pi R^3$. Dès que $\rho$ dépend de $r$, elle reste sous l'intégrale.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Symétries : la direction du champ`, b: [
        { p: String.raw`Rappel de cours : si un plan de symétrie des charges passe par $M$, alors $\vec E(M)$ est contenu dans ce plan.` },
        { p: String.raw`La densité ne dépend que de la distance à $O$. Tout plan qui contient $O$ et $M$ coupe donc la boule en deux moitiés identiques : c'est un plan de symétrie. Prends-en deux.` },
        { svg: figSymBoule, cap: String.raw`Deux plans de symétrie passant par $M$. Le champ doit être dans les deux à la fois, donc sur leur droite commune $(OM)$.` },
        { p: String.raw`La droite $(OM)$ est la direction du vecteur $\vec u_r$ des coordonnées sphériques : le champ est radial, il n'a pas de composante selon $\vec u_\theta$ ni selon $\vec u_\varphi$.` },
      ] },
      { t: String.raw`Invariances : la variable dont dépend la norme`, b: [
        { p: String.raw`Rappel de cours : si la distribution ne change pas quand on fait varier une coordonnée, le champ ne dépend pas de cette coordonnée.` },
        { p: String.raw`Si tu fais tourner la boule autour de $O$, d'un angle $\theta$ ou d'un angle $\varphi$ quelconque, tu retrouves exactement la même distribution. Le champ ne dépend donc ni de $\theta$ ni de $\varphi$. Il reste $r$.` },
        { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
      ] },
      { t: String.raw`Le choix de la surface de Gauss`, b: [
        { p: String.raw`Tu veux une surface fermée passant par $M$ sur laquelle le flux se calcule sans intégrale : le champ doit y être perpendiculaire à la surface et de norme constante. Comme $\vec E = E(r)\,\vec u_r$, c'est la sphère de centre $O$ et de rayon $r$.` },
        { svg: figGaussBoule, cap: String.raw`Sphère de Gauss passant par $M$. Ici elle est dessinée à l'extérieur de la boule, mais le raisonnement est le même pour $r \lt R$.` },
        { p: String.raw`Sur cette sphère, $d\vec S = dS\,\vec u_r$ (normale sortante), donc $\vec E\cdot d\vec S = E(r)\,dS$. Et $E(r)$ est le même en tout point de la sphère : il sort de l'intégrale.` },
        { f: String.raw`\Phi = \oiint \vec E\cdot d\vec S = E(r)\oiint dS = E(r)\times 4\pi r^2` },
      ] },
    ],
    '0.2': [
      { t: String.raw`Le théorème de Gauss et ce qu'il reste à trouver`, b: [
        { p: String.raw`Rappel de cours : le flux de $\vec E$ sortant d'une surface fermée vaut la charge intérieure divisée par $\varepsilon_0$.` },
        { f: String.raw`\oiint \vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0} \quad\text{soit ici}\quad E(r)\times 4\pi r^2 = \frac{Q_{\text{int}}(r)}{\varepsilon_0}` },
        { p: String.raw`Le membre de gauche est déjà calculé à la question précédente. Tout le travail est dans $Q_{\text{int}}$, qui change selon que la sphère de Gauss est dans la boule ou autour d'elle.` },
        { svg: figQint, cap: String.raw`Les deux cas. En pointillés bleus, la sphère de Gauss de rayon $r$.` },
      ] },
      { t: String.raw`Charge intérieure pour $r \le R$`, b: [
        { p: String.raw`C'est le même calcul que pour $Q$, mais tu t'arrêtes au rayon $r$ de la sphère de Gauss. La variable d'intégration est notée $r'$ pour ne pas la confondre avec la borne $r$.` },
        { f: String.raw`Q_{\text{int}}(r) = \int_0^r \rho_0\,\frac{r'^2}{R^2}\times 4\pi r'^2\,dr' = \frac{4\pi\rho_0}{R^2}\left[\frac{r'^5}{5}\right]_0^r = \frac{4\pi\rho_0\,r^5}{5R^2}` },
        { p: String.raw`L'énoncé veut le résultat avec $Q$. Tu fais apparaître $Q = \dfrac{4\pi\rho_0 R^3}{5}$ en multipliant en haut et en bas par $R^3$ :` },
        { f: String.raw`Q_{\text{int}}(r) = \frac{4\pi\rho_0 R^3}{5}\times\frac{r^5}{R^2\times R^3} = Q\,\frac{r^5}{R^5}` },
        { warn: String.raw`$Q_{\text{int}}$ n'est ni $Q$, ni $\rho(r)\times\frac43\pi r^3$ : la densité n'est pas la même partout à l'intérieur de la sphère de Gauss.` },
      ] },
      { t: String.raw`Champ à l'intérieur`, b: [
        { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q\,r^5}{\varepsilon_0 R^5}`, n: String.raw`Gauss avec $Q_{\text{int}} = Q\,\frac{r^5}{R^5}$` },
        { f: String.raw`E(r) = \frac{Q\,r^5}{4\pi\varepsilon_0 R^5\,r^2} = \frac{Q\,r^3}{4\pi\varepsilon_0 R^5} \qquad (r \le R)`, n: String.raw`on divise par $4\pi r^2$ ; $\frac{r^5}{r^2} = r^3$` },
        { p: String.raw`Si tu préfères garder $\rho_0$ : avec $Q = \frac{4\pi\rho_0 R^3}{5}$, les $4\pi$ se simplifient et il reste $E(r) = \dfrac{\rho_0\,r^3}{5\varepsilon_0 R^2}$.` },
      ] },
      { t: String.raw`Champ à l'extérieur`, b: [
        { p: String.raw`Pour $r \ge R$, la sphère de Gauss entoure toute la boule et il n'y a pas de charge au-delà de $R$ : $Q_{\text{int}} = Q$.` },
        { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q}{4\pi\varepsilon_0\,r^2} \qquad (r \ge R)` },
        { p: String.raw`C'est le champ d'une charge ponctuelle $Q$ placée en $O$ : vue de l'extérieur, une boule à symétrie sphérique se comporte comme un point.` },
      ] },
      { t: String.raw`Continuité en $r = R$`, b: [
        { p: String.raw`Tu remplaces $r$ par $R$ dans chaque expression.` },
        { f: String.raw`\text{intérieur : } \frac{Q\,R^3}{4\pi\varepsilon_0 R^5} = \frac{Q}{4\pi\varepsilon_0 R^2} \qquad\qquad \text{extérieur : } \frac{Q}{4\pi\varepsilon_0 R^2}` },
        { p: String.raw`Les deux valeurs sont égales : le champ est continu. C'est attendu, car le champ ne fait un saut que lorsqu'on traverse une surface chargée (densité $\sigma$). Ici la charge est répartie en volume.` },
        { svg: figGrapheE, cap: String.raw`Allure de $E(r)$ : une seule courbe sans saut, maximale à la surface de la boule.` },
      ] },
      { t: String.raw`Application numérique de $E(R)$, à la main`, b: [
        { p: String.raw`Tu convertis d'abord : $Q = 1\ \mathrm{nC} = 10^{-9}\ \mathrm{C}$, $R = 3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$, donc $R^2 = 9\cdot 10^{-4}\ \mathrm{m^2}$. Et $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$.` },
        { f: String.raw`E(R) = 9\cdot 10^{9}\times\frac{10^{-9}}{9\cdot 10^{-4}} = \frac{9}{9}\times 10^{\,9-9+4} = 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Les $9$ se simplifient : les valeurs de l'énoncé sont choisies pour cela. Quand un calcul sans calculatrice ne se simplifie pas, relis tes conversions.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`L'outil : relier $V$ à $E$, et d'où partir`, b: [
        { p: String.raw`Rappel de cours : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Comme $V$ ne dépend que de $r$, il reste $E(r) = -\dfrac{dV}{dr}$.` },
        { p: String.raw`En intégrant entre deux rayons $r_1$ et $r_2$ : $V(r_1) - V(r_2) = \displaystyle\int_{r_1}^{r_2} E(r')\,dr'$.` },
        { p: String.raw`Tu connais $V$ en un seul endroit : $V = 0$ à l'infini. Tu pars donc de l'infini et tu avances vers le centre : d'abord l'extérieur, ensuite l'intérieur.` },
      ] },
      { t: String.raw`Potentiel à l'extérieur`, b: [
        { p: String.raw`Tu prends $r_1 = r$ et $r_2 = \infty$, avec le champ extérieur :` },
        { f: String.raw`V(r) - \underbrace{V(\infty)}_{0} = \int_r^{\infty}\frac{Q}{4\pi\varepsilon_0\,r'^2}\,dr'` },
        { f: String.raw`V(r) = \frac{Q}{4\pi\varepsilon_0}\left[-\frac{1}{r'}\right]_r^{\infty} = \frac{Q}{4\pi\varepsilon_0}\left(0 + \frac1r\right) = \frac{Q}{4\pi\varepsilon_0\,r} \qquad (r \ge R)`, n: String.raw`primitive de $\frac{1}{r'^2}$ : $-\frac{1}{r'}$` },
        { p: String.raw`En particulier, à la surface : $V(R) = \dfrac{Q}{4\pi\varepsilon_0 R}$.` },
      ] },
      { t: String.raw`Potentiel à l'intérieur : on repart de la surface`, b: [
        { p: String.raw`Pour $r \le R$, le champ a une autre expression : tu ne peux pas prolonger la formule extérieure. Tu prends $r_1 = r$ et $r_2 = R$, où le potentiel est connu.` },
        { f: String.raw`V(r) - V(R) = \int_r^{R}\frac{Q\,r'^3}{4\pi\varepsilon_0 R^5}\,dr' = \frac{Q}{4\pi\varepsilon_0 R^5}\left[\frac{r'^4}{4}\right]_r^R = \frac{Q\,(R^4 - r^4)}{16\pi\varepsilon_0 R^5}` },
        { f: String.raw`V(r) = \frac{Q}{4\pi\varepsilon_0 R} + \frac{Q\,(R^4 - r^4)}{16\pi\varepsilon_0 R^5}`, n: String.raw`on ajoute $V(R)$` },
        { warn: String.raw`Utiliser la valeur $V(R)$ trouvée à l'extérieur, c'est écrire que le potentiel est continu en $R$. Ne pose pas $V(0) = 0$ : la référence est à l'infini.` },
      ] },
      { t: String.raw`Mise en forme du résultat intérieur`, b: [
        { p: String.raw`Tu mets les deux termes sur le même dénominateur $16\pi\varepsilon_0 R$.` },
        { f: String.raw`\frac{Q}{4\pi\varepsilon_0 R} = \frac{4\,Q}{16\pi\varepsilon_0 R} \qquad\qquad \frac{Q\,(R^4 - r^4)}{16\pi\varepsilon_0 R^5} = \frac{Q}{16\pi\varepsilon_0 R}\left(1 - \frac{r^4}{R^4}\right)` },
        { f: String.raw`V(r) = \frac{Q}{16\pi\varepsilon_0 R}\left(4 + 1 - \frac{r^4}{R^4}\right) = \frac{Q}{16\pi\varepsilon_0 R}\left(5 - \frac{r^4}{R^4}\right) \qquad (r \le R)` },
      ] },
      { t: String.raw`Applications numériques`, b: [
        { f: String.raw`V(R) = \frac{Q}{4\pi\varepsilon_0 R} = \frac{9\cdot 10^{9}\times 10^{-9}}{3\cdot 10^{-2}} = \frac{9}{3}\times 10^{2} = 300\ \mathrm{V}` },
        { p: String.raw`Au centre, $r = 0$ : la parenthèse vaut $5$. À la surface elle vaut $4$. Donc $V(0)$ est les cinq quarts de $V(R)$ :` },
        { f: String.raw`V(0) = \frac{5\,Q}{16\pi\varepsilon_0 R} = \frac54\times\frac{Q}{4\pi\varepsilon_0 R} = \frac54\times 300 = 375\ \mathrm{V}` },
      ] },
      { t: String.raw`Contrôles`, b: [
        { list: [
          String.raw`Raccord : la formule intérieure en $r = R$ donne $\frac{Q}{16\pi\varepsilon_0 R}\times 4 = \frac{Q}{4\pi\varepsilon_0 R}$, la valeur extérieure.`,
          String.raw`Dérivée : $-\frac{dV}{dr} = \frac{Q}{16\pi\varepsilon_0 R}\times\frac{4r^3}{R^4} = \frac{Q\,r^3}{4\pi\varepsilon_0 R^5}$, le champ intérieur.`,
          String.raw`Sens de variation : $Q \gt 0$, le champ pointe vers l'extérieur, donc $V$ diminue quand on s'éloigne. Le maximum est au centre : $375\ \mathrm{V}$ est bien supérieur à $300\ \mathrm{V}$.`,
        ] },
      ] },
    ],
    '0.4': [
      { t: String.raw`L'outil : la conservation de l'énergie`, b: [
        { p: String.raw`Tu ne cherches pas la trajectoire mais une condition sur l'énergie : c'est un bilan entre le départ et l'arrivée. La force électrostatique est conservative, d'énergie potentielle $E_P = q\,V$, ici $E_P = e\,V$.` },
        { f: String.raw`E_c + e\,V = \text{constante}` },
      ] },
      { t: String.raw`Le bilan entre l'infini et le centre`, b: [
        { p: String.raw`Au départ, très loin : $V = 0$, l'énergie totale vaut $E_{c,\text{départ}}$.` },
        { p: String.raw`Le potentiel augmente tout le long du trajet jusqu'à $V(0) = 375\ \mathrm{V}$ : le proton, positif, est repoussé et ralentit sans cesse. Le point le plus difficile à atteindre est donc $O$ lui-même. Le cas limite est celui où il y arrive avec une vitesse nulle.` },
        { f: String.raw`E_{c,\min} + e\times 0 = 0 + e\,V(0) \quad\Longrightarrow\quad E_{c,\min} = e\,V(0)` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`Tu sépares les nombres et les puissances de dix : $1{,}6\times 375 = 375 + 0{,}6\times 375 = 375 + 225 = 600$.` },
        { f: String.raw`E_{c,\min} = 1{,}6\cdot 10^{-19}\times 375 = 600\cdot 10^{-19} = 6\cdot 10^{-17}\ \mathrm{J}` },
        { p: String.raw`Contrôle : une charge en coulombs fois un potentiel en volts donne bien des joules. La valeur est minuscule, ce qui est normal pour une seule particule. C'est aussi le travail qu'un opérateur devrait fournir pour amener le proton de l'infini jusqu'en $O$.` },
      ] },
    ],
    // ================================================================ Exercice 2
    '1.0': [
      { t: String.raw`Les propriétés d'un conducteur en équilibre`, b: [
        { p: String.raw`C'est une question de cours. Dans un métal, il y a des charges libres. Si le champ n'était pas nul à l'intérieur, elles subiraient la force $q\vec E$ et bougeraient : ce ne serait pas un équilibre. Donc $\vec E = \vec 0$ partout dans le métal de l'âme.` },
        { p: String.raw`Conséquence par le théorème de Gauss : sur n'importe quelle petite surface fermée tracée dans le métal, le flux est nul, donc la charge intérieure est nulle. La densité volumique est nulle dans le métal : toute la charge de l'âme est sur sa surface, en $r = R_1$.` },
      ] },
      { t: String.raw`Passer de la charge par mètre à la charge par mètre carré`, b: [
        { p: String.raw`$\lambda$ est en $\mathrm{C\cdot m^{-1}}$, $\sigma_1$ en $\mathrm{C\cdot m^{-2}}$. Tu prends un tronçon de longueur $h$ et tu comptes sa charge de deux façons.` },
        { list: [
          String.raw`Avec $\lambda$ : charge $= \lambda\,h$.`,
          String.raw`Avec $\sigma_1$ : la charge est sur la surface latérale du cylindre, d'aire périmètre fois hauteur $= 2\pi R_1\,h$. Charge $= \sigma_1\times 2\pi R_1\,h$.`,
        ] },
        { f: String.raw`\sigma_1\times 2\pi R_1\,h = \lambda\,h \quad\Longrightarrow\quad \sigma_1 = \frac{\lambda}{2\pi R_1}` },
        { p: String.raw`Contrôle : $h$ disparaît (normal, le câble est le même partout) et $\dfrac{\mathrm{C\cdot m^{-1}}}{\mathrm{m}} = \mathrm{C\cdot m^{-2}}$.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`L'outil et la surface de Gauss`, b: [
        { p: String.raw`L'énoncé donne la forme du champ : $\vec E = E(r)\,\vec u_r$, radial et ne dépendant que de $r$. Une direction, une variable : le théorème de Gauss s'applique. Il faut une surface fermée sur laquelle $r$ est constant : un cylindre d'axe $(Oz)$, de rayon $r$. Comme le câble est infini, tu lui donnes une hauteur $h$ quelconque et tu le fermes par deux disques.` },
        { svg: figGaussCyl, cap: String.raw`Le cylindre de Gauss vu de côté. Sur la surface latérale, $\vec E$ et $d\vec S$ sont tous deux radiaux. Sur les deux disques, $d\vec S$ est selon $\pm\vec u_z$, perpendiculaire à $\vec E$.` },
      ] },
      { t: String.raw`Le flux, morceau par morceau`, b: [
        { list: [
          String.raw`Les deux disques : $d\vec S = \pm dS\,\vec u_z$ et $\vec E$ est selon $\vec u_r$. Comme $\vec u_r\cdot\vec u_z = 0$, le flux est nul.`,
          String.raw`La surface latérale : $d\vec S = dS\,\vec u_r$, donc $\vec E\cdot d\vec S = E(r)\,dS$, et $E(r)$ est constant sur cette surface d'aire $2\pi r\,h$.`,
        ] },
        { f: String.raw`\Phi = 0 + 0 + E(r)\times 2\pi r\,h` },
      ] },
      { t: String.raw`La charge intérieure dans chaque zone`, b: [
        { svg: figGaussCoupe, cap: String.raw`Les deux surfaces de Gauss vues en coupe (pointillés). Chacune a une hauteur $h$ le long de l'axe.` },
        { list: [
          String.raw`Zone $R_1 \lt r \lt R_2$ : la surface contient une longueur $h$ d'âme, donc $Q_{\text{int}} = \lambda\,h$. La gaine est dehors.`,
          String.raw`Zone $r \gt R_2$ : elle contient une longueur $h$ d'âme et une longueur $h$ de gaine, donc $Q_{\text{int}} = \lambda\,h + (-\lambda)\,h = 0$.`,
        ] },
      ] },
      { t: String.raw`Champ entre l'âme et la gaine`, b: [
        { f: String.raw`E(r)\times 2\pi r\,h = \frac{\lambda\,h}{\varepsilon_0}`, n: String.raw`Gauss : flux $= \frac{Q_{\text{int}}}{\varepsilon_0}$` },
        { f: String.raw`E(r) = \frac{\lambda\,h}{2\pi\varepsilon_0\,r\,h} = \frac{\lambda}{2\pi\varepsilon_0\,r} \qquad\text{soit}\qquad \vec E = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r`, n: String.raw`on divise par $2\pi r\,h$ ; $h$ se simplifie` },
        { p: String.raw`$\lambda \gt 0$ : le champ va de l'âme (positive) vers la gaine (négative). Il décroît en $\frac1r$, comme pour un fil infini.` },
      ] },
      { t: String.raw`Champ à l'extérieur, et contrôle`, b: [
        { f: String.raw`E(r)\times 2\pi r\,h = \frac{0}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = 0 \qquad (r \gt R_2)` },
        { p: String.raw`Le champ est confiné entre les deux armatures. Contrôle par l'unité : $\dfrac{\lambda}{\varepsilon_0\,r}$ est en $\dfrac{\mathrm{C\cdot m^{-1}}}{\mathrm{F\cdot m^{-1}}\times\mathrm{m}} = \dfrac{\mathrm{C}}{\mathrm{F\cdot m}} = \mathrm{V\cdot m^{-1}}$, car $\mathrm{C} = \mathrm{F\cdot V}$.` },
        { warn: String.raw`Seules les charges à l'intérieur de la surface de Gauss comptent. Entre les armatures, n'ajoute pas la charge de la gaine : elle est à l'extérieur de la surface 1.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`L'outil : la circulation du champ donne la tension`, b: [
        { p: String.raw`Rappel de cours : $V_A - V_B = \displaystyle\int_A^B \vec E\cdot d\vec l$. Tu vas de l'âme ($r = R_1$, potentiel $V_1$) à la gaine ($r = R_2$, potentiel $V_2$) en suivant un rayon : $d\vec l = dr\,\vec u_r$, donc $\vec E\cdot d\vec l = E(r)\,dr$.` },
        { f: String.raw`U = V_1 - V_2 = \int_{R_1}^{R_2} E(r)\,dr` },
        { p: String.raw`Entre $R_1$ et $R_2$ tu es dans le vide entre les armatures : c'est l'expression $E(r) = \dfrac{\lambda}{2\pi\varepsilon_0\,r}$ qu'il faut prendre.` },
      ] },
      { t: String.raw`Le calcul de $U$`, b: [
        { f: String.raw`U = \int_{R_1}^{R_2}\frac{\lambda}{2\pi\varepsilon_0\,r}\,dr = \frac{\lambda}{2\pi\varepsilon_0}\int_{R_1}^{R_2}\frac{dr}{r}`, n: String.raw`on sort les constantes` },
        { f: String.raw`U = \frac{\lambda}{2\pi\varepsilon_0}\Big[\ln r\Big]_{R_1}^{R_2} = \frac{\lambda}{2\pi\varepsilon_0}\,(\ln R_2 - \ln R_1) = \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{R_2}{R_1}`, n: String.raw`primitive de $\frac1r$ : $\ln r$ ; puis $\ln a - \ln b = \ln\frac ab$` },
        { p: String.raw`Signe : $R_2 \gt R_1$ donc le logarithme est positif, et $U \gt 0$. L'âme positive est bien au potentiel le plus élevé.` },
        { warn: String.raw`Le champ n'est pas uniforme : $U = E\times(R_2 - R_1)$ est faux ici. Cette formule ne vaut que pour le condensateur plan.` },
      ] },
      { t: String.raw`La capacité par unité de longueur`, b: [
        { p: String.raw`Rappel de cours : $C = \dfrac{Q}{U}$, avec $Q$ la charge de l'armature positive. Un mètre de câble porte la charge $\lambda$, donc la capacité par mètre est $\Gamma = \dfrac{\lambda}{U}$.` },
        { f: String.raw`\Gamma = \frac{\lambda}{\dfrac{\lambda}{2\pi\varepsilon_0}\,\ln\dfrac{R_2}{R_1}} = \frac{2\pi\varepsilon_0}{\ln(R_2/R_1)}` },
        { p: String.raw`$\lambda$ se simplifie : la capacité ne dépend que de la géométrie, jamais de la charge ni de la tension.` },
      ] },
      { t: String.raw`Application numérique de $\Gamma$`, b: [
        { p: String.raw`$\dfrac{R_2}{R_1} = \dfrac{7{,}4\ \mathrm{mm}}{1\ \mathrm{mm}} = 7{,}4$ (inutile de convertir, c'est un rapport), et l'énoncé donne $\ln 7{,}4 \approx 2$. Avec $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}$ :` },
        { f: String.raw`\Gamma = \frac{2\pi}{36\pi\cdot 10^{9}\times 2} = \frac{1}{36\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}`, n: String.raw`les $2\pi$ du haut se simplifient avec $\pi\times 2$ du bas` },
        { p: String.raw`Division à la main : $\dfrac{1}{36} = \dfrac{100}{36}\cdot 10^{-2} \approx 2{,}8\cdot 10^{-2}$ (car $36\times 2{,}8 = 100{,}8$).` },
        { f: String.raw`\Gamma \approx 2{,}8\cdot 10^{-2}\times 10^{-9} = 2{,}8\cdot 10^{-11}\ \mathrm{F\cdot m^{-1}} = 28\ \mathrm{pF\cdot m^{-1}}` },
      ] },
      { t: String.raw`Charge linéique et énergie par mètre`, b: [
        { p: String.raw`Pour $\lambda$, garde la forme exacte $\Gamma = \dfrac{1}{36\cdot 10^{9}}$ : avec $U = 36\ \mathrm{V}$, tout se simplifie.` },
        { f: String.raw`\lambda = \Gamma\,U = \frac{36}{36\cdot 10^{9}} = 10^{-9}\ \mathrm{C\cdot m^{-1}} = 1\ \mathrm{nC\cdot m^{-1}}` },
        { p: String.raw`Rappel de cours : l'énergie d'un condensateur est $W = \frac12\,C\,U^2 = \frac12\,Q\,U$. Par mètre, $C$ devient $\Gamma$ et $Q$ devient $\lambda$. La forme avec $\lambda$ est la plus rapide :` },
        { f: String.raw`\frac{W}{\ell} = \frac12\,\lambda\,U = \frac12\times 10^{-9}\times 36 = 18\cdot 10^{-9} = 1{,}8\cdot 10^{-8}\ \mathrm{J\cdot m^{-1}}` },
      ] },
      { t: String.raw`Contrôle des ordres de grandeur`, b: [
        { p: String.raw`Quelques dizaines de picofarads par mètre : c'est l'ordre de grandeur habituel d'un câble coaxial. L'énergie est minuscule, comme toujours pour un condensateur de quelques picofarads sous quelques dizaines de volts.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`La densité de courant dans l'âme`, b: [
        { p: String.raw`Rappel de cours : l'intensité est le flux de $\vec j$ à travers la section du conducteur. Le courant est réparti uniformément, donc $j$ est le même partout dans la section : $I = j\times S$.` },
        { p: String.raw`La section de l'âme est un disque de rayon $R_1$, d'aire $\pi R_1^2$. Le courant va vers $+\vec u_z$ :` },
        { f: String.raw`j = \frac{I}{\pi R_1^2} \qquad \vec j = \frac{I}{\pi R_1^2}\,\vec u_z \qquad (\mathrm{A\cdot m^{-2}})` },
      ] },
      { t: String.raw`Symétrie : la direction de $\vec B$`, b: [
        { p: String.raw`Rappel de cours : si un plan de symétrie des courants passe par $M$, alors $\vec B(M)$ est perpendiculaire à ce plan. C'est l'inverse de la règle pour $\vec E$.` },
        { p: String.raw`Prends le plan $\Pi$ qui contient l'axe $(Oz)$ et le point $M$. Les courants de l'âme et de la gaine sont parallèles à l'axe et répartis de la même façon de chaque côté de $\Pi$ : c'est un plan de symétrie des courants.` },
        { svg: figSymCoax, cap: String.raw`Coupe du câble, courant de l'âme vers toi. Le plan $\Pi$ contient les directions $\vec u_r$ et $\vec u_z$ : la seule direction perpendiculaire est $\vec u_\theta$.` },
      ] },
      { t: String.raw`Invariances : la variable`, b: [
        { list: [
          String.raw`Câble infini : si tu le fais glisser le long de $z$, rien ne change. $B$ ne dépend pas de $z$.`,
          String.raw`Si tu le fais tourner autour de son axe, rien ne change. $B$ ne dépend pas de $\theta$.`,
        ] },
        { f: String.raw`\vec B(M) = B(r)\,\vec u_\theta` },
        { warn: String.raw`Dans la partie A, le même plan $\Pi$ est un plan de symétrie des charges et $\vec E$ est dedans (selon $\vec u_r$). Pour $\vec B$, il est perpendiculaire au plan. Même plan, conclusions opposées.` },
      ] },
    ],
    '1.4': [
      { t: String.raw`L'outil et le contour d'Ampère`, b: [
        { p: String.raw`$\vec B = B(r)\,\vec u_\theta$ : une direction, une variable, le théorème d'Ampère s'applique.` },
        { f: String.raw`\oint_{\mathcal C}\vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}` },
        { p: String.raw`Il faut un contour fermé le long duquel $\vec B$ est tangent et de norme constante : le cercle d'axe $(Oz)$ et de rayon $r$ passant par $M$. Tu l'orientes dans le sens de $\vec u_\theta$. Avec la règle du tire-bouchon, la normale associée est $+\vec u_z$ : un courant selon $+\vec u_z$ compte positivement, un courant selon $-\vec u_z$ négativement.` },
        { svg: figAmpere, cap: String.raw`Les trois contours d'Ampère, un par zone. Ce qui compte est le courant qui traverse le disque délimité par le contour.` },
      ] },
      { t: String.raw`La circulation, valable dans les trois zones`, b: [
        { p: String.raw`Sur le cercle, $d\vec l = r\,d\theta\,\vec u_\theta$, donc $\vec B\cdot d\vec l = B(r)\,r\,d\theta$. Et $B(r)$ est constant sur le cercle :` },
        { f: String.raw`\oint \vec B\cdot d\vec l = B(r)\,r\int_0^{2\pi}d\theta = B(r)\times 2\pi r` },
      ] },
      { t: String.raw`Zone $r \lt R_1$ : dans l'âme`, b: [
        { p: String.raw`Le contour 1 n'entoure qu'un disque de rayon $r$, d'aire $\pi r^2$. Le courant qui le traverse est $j$ fois cette aire :` },
        { f: String.raw`I_{\text{enlacé}} = j\times\pi r^2 = \frac{I}{\pi R_1^2}\times\pi r^2 = I\,\frac{r^2}{R_1^2}` },
        { f: String.raw`B(r)\times 2\pi r = \mu_0\,I\,\frac{r^2}{R_1^2} \quad\Longrightarrow\quad B(r) = \frac{\mu_0\,I\,r^2}{2\pi r\,R_1^2} = \frac{\mu_0\,I\,r}{2\pi R_1^2}`, n: String.raw`on divise par $2\pi r$ ; $\frac{r^2}{r} = r$` },
      ] },
      { t: String.raw`Zone $R_1 \lt r \lt R_2$ : entre l'âme et la gaine`, b: [
        { p: String.raw`Le contour 2 entoure toute l'âme et il n'y a pas de courant dans le vide : $I_{\text{enlacé}} = I$.` },
        { f: String.raw`B(r)\times 2\pi r = \mu_0\,I \quad\Longrightarrow\quad B(r) = \frac{\mu_0\,I}{2\pi r}` },
        { p: String.raw`C'est le champ d'un fil rectiligne infini parcouru par $I$.` },
      ] },
      { t: String.raw`Zone $r \gt R_2$ : à l'extérieur`, b: [
        { p: String.raw`Le contour 3 entoure l'âme ($+I$) et la gaine, où le courant revient selon $-\vec u_z$ ($-I$) :` },
        { f: String.raw`I_{\text{enlacé}} = I - I = 0 \quad\Longrightarrow\quad B(r)\times 2\pi r = 0 \quad\Longrightarrow\quad B(r) = 0` },
        { warn: String.raw`Deux oublis fréquents : prendre $I$ entier dans l'âme, et oublier le courant de retour à l'extérieur.` },
      ] },
      { t: String.raw`Le maximum et sa valeur`, b: [
        { p: String.raw`Dans l'âme, $B$ est proportionnel à $r$ : il augmente. Ensuite il varie en $\frac1r$ : il diminue. Le maximum est à la jonction, en $r = R_1$, où les deux formules donnent la même valeur (le champ est continu).` },
        { svg: figGrapheB, cap: String.raw`Allure de $B(r)$ (échelle non respectée). En $R_2$ le champ tombe à zéro : la gaine est une nappe de courant.` },
        { p: String.raw`Avec $R_1 = 1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$ : tu simplifies $\dfrac{4\pi}{2\pi} = 2$ avant de calculer.` },
        { f: String.raw`B_{\max} = \frac{\mu_0\,I}{2\pi R_1} = \frac{4\pi\cdot 10^{-7}\times 5}{2\pi\times 10^{-3}} = \frac{2\times 5\cdot 10^{-7}}{10^{-3}} = 10\cdot 10^{-4} = 10^{-3}\ \mathrm{T}` },
      ] },
    ],
    '1.5': [
      { t: String.raw`La force de Lorentz et les deux champs à utiliser`, b: [
        { p: String.raw`Rappel de cours : $\vec f = q\,(\vec E + \vec v\wedge\vec B)$. La particule est entre l'âme et la gaine, il faut donc les expressions de la zone $R_1 \lt r \lt R_2$ :` },
        { f: String.raw`\vec E = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r \qquad\qquad \vec B = \frac{\mu_0\,I}{2\pi r}\,\vec u_\theta` },
      ] },
      { t: String.raw`Le produit vectoriel $\vec v\wedge\vec B$`, b: [
        { p: String.raw`La base $(\vec u_r, \vec u_\theta, \vec u_z)$ est directe : $\vec u_r\wedge\vec u_\theta = \vec u_z$, $\vec u_\theta\wedge\vec u_z = \vec u_r$, $\vec u_z\wedge\vec u_r = \vec u_\theta$. En échangeant les deux vecteurs, le signe change : $\vec u_z\wedge\vec u_\theta = -\vec u_r$.` },
        { f: String.raw`\vec v\wedge\vec B = (v\,\vec u_z)\wedge(B\,\vec u_\theta) = v\,B\,(\vec u_z\wedge\vec u_\theta) = -v\,B\,\vec u_r` },
        { svg: figLorentzCoax, cap: String.raw`Au point où se trouve la particule, pour $v \gt 0$ : $\vec E$ pointe vers la gaine, $\vec v\wedge\vec B$ pointe vers l'âme. Les deux termes s'opposent.` },
      ] },
      { t: String.raw`L'expression de la force`, b: [
        { f: String.raw`\vec f = q\,\big(E(r)\,\vec u_r - v\,B(r)\,\vec u_r\big) = q\,\big(E(r) - v\,B(r)\big)\,\vec u_r` },
        { p: String.raw`La force est radiale. Elle est nulle quand la parenthèse est nulle : $v = \dfrac{E(r)}{B(r)}$. Reste à voir si ce rapport dépend de $r$.` },
      ] },
      { t: String.raw`Le rapport $\dfrac{E}{B}$ ne dépend pas de $r$`, b: [
        { p: String.raw`Diviser par une fraction, c'est multiplier par son inverse :` },
        { f: String.raw`v_0 = \frac{E(r)}{B(r)} = \frac{\lambda}{2\pi\varepsilon_0\,r}\times\frac{2\pi r}{\mu_0\,I} = \frac{\lambda}{\varepsilon_0\,\mu_0\,I}` },
        { p: String.raw`Les $2\pi r$ se simplifient : les deux champs décroissent en $\frac1r$, leur rapport est le même à toute distance. Puis l'énoncé donne $\varepsilon_0\,\mu_0\,c^2 = 1$, soit $\dfrac{1}{\varepsilon_0\,\mu_0} = c^2$ :` },
        { f: String.raw`v_0 = \frac{\lambda\,c^2}{I}` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`$c^2 = (3\cdot 10^{8})^2 = 9\cdot 10^{16}$, $\lambda = 10^{-9}\ \mathrm{C\cdot m^{-1}}$ (question sur la capacité), $I = 5\ \mathrm{A}$.` },
        { f: String.raw`v_0 = \frac{10^{-9}\times 9\cdot 10^{16}}{5} = \frac{9}{5}\cdot 10^{7} = 1{,}8\cdot 10^{7}\ \mathrm{m\cdot s^{-1}}` },
      ] },
      { t: String.raw`Contrôles`, b: [
        { list: [
          String.raw`Avec les valeurs en $r = R_1$ : $\frac{1}{2\pi\varepsilon_0} = 2\times 9\cdot 10^{9} = 18\cdot 10^{9}$, donc $E(R_1) = 18\cdot 10^{9}\times\frac{10^{-9}}{10^{-3}} = 1{,}8\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$. Avec $B(R_1) = 10^{-3}\ \mathrm{T}$ : $\frac{E}{B} = 1{,}8\cdot 10^{7}\ \mathrm{m\cdot s^{-1}}$. Même valeur.`,
          String.raw`Ordre de grandeur : $v_0$ vaut $6\,\%$ de $c$. C'est rapide mais inférieur à $c$, donc possible.`,
          String.raw`Signe : $v_0 \gt 0$, la particule va dans le sens du courant de l'âme. $q$ s'est mis en facteur : le résultat ne dépend pas du signe de la charge.`,
        ] },
        { warn: String.raw`Si tu écris $\vec u_z\wedge\vec u_\theta = +\vec u_r$, tu obtiens $E + vB$ et une vitesse négative : la particule remonterait le courant. Vérifie toujours le signe sur la base directe.` },
      ] },
    ],
    // ================================================================ Exercice 3
    '2.0': [
      { t: String.raw`Direction et sens du champ`, b: [
        { p: String.raw`Rappel de cours : entre les armatures d'un condensateur plan (effets de bord négligés), le champ est uniforme et perpendiculaire aux armatures. Ici elles sont perpendiculaires à $(Ox)$ : $\vec E$ est porté par $\vec e_x$.` },
        { p: String.raw`Le sens : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$, le champ va toujours vers les potentiels décroissants. $U = V_{P_1} - V_{P_2} \gt 0$ : $P_1$ est au potentiel le plus élevé, le champ va de $P_1$ vers $P_2$, donc selon $+\vec e_x$.` },
        { svg: figCondo, cap: String.raw`Le champ part de l'armature positive $P_1$ et arrive sur l'armature négative $P_2$. Un ion positif est poussé dans le même sens.` },
      ] },
      { t: String.raw`Norme du champ`, b: [
        { p: String.raw`Champ uniforme : la circulation de $P_1$ à $P_2$ est simplement $E\times d$. Donc $U = E\,d$.` },
        { f: String.raw`\vec E = \frac{U}{d}\,\vec e_x \qquad E = \frac{1000}{10^{-2}} = 10^{3}\times 10^{2} = 10^{5}\ \mathrm{V\cdot m^{-1}}`, n: String.raw`$d = 1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$` },
      ] },
      { t: String.raw`Capacité`, b: [
        { p: String.raw`Rappel de cours : $C = \dfrac{\varepsilon_0\,S}{d}$ pour un condensateur plan dans le vide. Conversion de la surface : $1\ \mathrm{cm^2} = (10^{-2}\ \mathrm{m})^2 = 10^{-4}\ \mathrm{m^2}$, donc $S = 36\pi\cdot 10^{-4}\ \mathrm{m^2}$.` },
        { f: String.raw`C = \frac{1}{36\pi\cdot 10^{9}}\times\frac{36\pi\cdot 10^{-4}}{10^{-2}} = \frac{36\pi}{36\pi}\times 10^{\,-4-9+2} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
        { warn: String.raw`Le piège est la conversion des centimètres carrés : c'est $10^{-4}$, pas $10^{-2}$.` },
      ] },
      { t: String.raw`Charge de l'armature $P_1$`, b: [
        { f: String.raw`Q = C\,U = 10^{-11}\times 10^{3} = 10^{-8}\ \mathrm{C} = 10\ \mathrm{nC}` },
        { p: String.raw`Signe : l'armature au potentiel le plus élevé porte la charge positive. $P_1$ porte $+Q$ et $P_2$ porte $-Q$.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`L'outil : le théorème de l'énergie cinétique`, b: [
        { p: String.raw`On te demande une vitesse à l'arrivée connaissant la vitesse au départ, sans rien demander sur la durée : c'est un bilan d'énergie. Théorème de l'énergie cinétique entre $P_1$ et $O$ : la variation de $E_c$ est égale au travail des forces.` },
        { p: String.raw`Le poids est négligé : la seule force est la force électrique $q\vec E$.` },
      ] },
      { t: String.raw`Le travail de la force électrique`, b: [
        { p: String.raw`Rappel de cours : le travail de la force électrique sur une charge $q$ qui va de $A$ à $B$ vaut $q\,(V_A - V_B)$. Ici $q = e$, départ sur $P_1$, arrivée sur $P_2$ :` },
        { f: String.raw`W = e\,(V_{P_1} - V_{P_2}) = e\,U` },
        { p: String.raw`Tu retrouves la même chose avec force fois distance : $e\,E\times d = e\,\dfrac{U}{d}\,d = e\,U$.` },
      ] },
      { t: String.raw`L'expression de $v_0$`, b: [
        { f: String.raw`\frac12\,m\,v_0^2 - 0 = e\,U`, n: String.raw`vitesse initiale nulle` },
        { f: String.raw`v_0^2 = \frac{2\,e\,U}{m} \quad\Longrightarrow\quad v_0 = \sqrt{\frac{2\,e\,U}{m}}`, n: String.raw`on multiplie par $\frac{2}{m}$, puis racine carrée` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`Calcule d'abord $v_0^2$, la racine se fera à la fin. Tu regroupes les nombres d'un côté, les puissances de dix de l'autre :` },
        { f: String.raw`v_0^2 = \frac{2\times 1{,}6\cdot 10^{-19}\times 10^{3}}{3{,}2\cdot 10^{-26}} = \frac{3{,}2}{3{,}2}\times 10^{\,-19+3+26} = 10^{10}\ \mathrm{m^2\cdot s^{-2}}` },
        { f: String.raw`v_0 = \sqrt{10^{10}} = 10^{5}\ \mathrm{m\cdot s^{-1}}` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`$100\ \mathrm{km\cdot s^{-1}}$ : très rapide, mais $3000$ fois plus petit que $c$. La mécanique classique suffit.` },
        { warn: String.raw`$v_0$ ne dépend que de la tension $U$ traversée. Rapprocher les armatures augmente le champ mais raccourcit le trajet : le travail $e\,U$ est le même.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`La force en $O$ : direction et sens par le produit vectoriel`, b: [
        { p: String.raw`Pour $x \gt 0$ il n'y a pas de champ électrique : la force de Lorentz se réduit à $\vec f = q\,\vec v\wedge\vec B$, avec $q = e$, $\vec v = v_0\,\vec e_x$ et $\vec B = B\,\vec e_z$.` },
        { p: String.raw`Base directe : $\vec e_x\wedge\vec e_y = \vec e_z$, $\vec e_y\wedge\vec e_z = \vec e_x$, $\vec e_z\wedge\vec e_x = \vec e_y$. En échangeant l'ordre, le signe change : $\vec e_x\wedge\vec e_z = -\vec e_y$.` },
        { f: String.raw`\vec f = e\,(v_0\,\vec e_x)\wedge(B\,\vec e_z) = e\,v_0\,B\,(\vec e_x\wedge\vec e_z) = -e\,v_0\,B\,\vec e_y` },
        { svg: figForceO, cap: String.raw`En $O$ : la vitesse est vers la droite, le champ sort de la feuille, la force est vers le bas de la figure ($y$ négatifs).` },
      ] },
      { t: String.raw`Norme de la force`, b: [
        { f: String.raw`f = e\,v_0\,B = 1{,}6\cdot 10^{-19}\times 10^{5}\times 10^{-1} = 1{,}6\cdot 10^{\,-19+5-1} = 1{,}6\cdot 10^{-15}\ \mathrm{N}` },
        { p: String.raw`Ordre de grandeur : le poids de l'ion vaut $m\,g \approx 3{,}2\cdot 10^{-26}\times 10 = 3{,}2\cdot 10^{-25}\ \mathrm{N}$, dix milliards de fois plus petit. On a bien le droit de le négliger.` },
      ] },
      { t: String.raw`Pourquoi la norme de la vitesse ne change pas`, b: [
        { p: String.raw`Un produit vectoriel est toujours perpendiculaire à chacun de ses deux vecteurs : $\vec v\wedge\vec B$ est perpendiculaire à $\vec v$, à tout instant.` },
        { p: String.raw`Le travail d'une force pendant un petit déplacement $d\vec l = \vec v\,dt$ est $\vec f\cdot\vec v\,dt = 0$. La force magnétique ne travaille jamais. Théorème de l'énergie cinétique : $E_c$ reste constante, donc la norme de la vitesse reste $v_0$. Seule la direction tourne.` },
      ] },
      { t: String.raw`Le rayon du cercle par la deuxième loi de Newton`, b: [
        { p: String.raw`$m\,\vec a = \vec f$. La force a une norme constante $e\,v_0\,B$ (la vitesse reste perpendiculaire à $\vec B$) et elle est perpendiculaire à la vitesse : c'est elle qui pointe vers le centre. L'énoncé donne l'accélération : dirigée vers le centre, de norme $\dfrac{v_0^2}{R}$. En projetant vers le centre :` },
        { f: String.raw`m\,\frac{v_0^2}{R} = e\,v_0\,B` },
        { f: String.raw`R = \frac{m\,v_0^2}{e\,v_0\,B} = \frac{m\,v_0}{e\,B}`, n: String.raw`on isole $R$ ; un $v_0$ se simplifie` },
      ] },
      { t: String.raw`Application numérique de $R$`, b: [
        { f: String.raw`R = \frac{3{,}2\cdot 10^{-26}\times 10^{5}}{1{,}6\cdot 10^{-19}\times 10^{-1}} = \frac{3{,}2}{1{,}6}\times\frac{10^{-21}}{10^{-20}} = 2\times 10^{-1} = 0{,}2\ \mathrm{m}` },
        { p: String.raw`$20\ \mathrm{cm}$ : une taille raisonnable pour un appareil de laboratoire.` },
      ] },
      { t: String.raw`Le centre du cercle et le point d'impact $D$`, b: [
        { p: String.raw`En $O$, la force pointe vers le centre et elle est selon $-\vec e_y$ : le centre est sur l'axe $(Oy)$, à la distance $R$ de $O$, du côté des $y$ négatifs. Ses coordonnées sont $(0, -R)$.` },
        { svg: figCercle, cap: String.raw`L'ion part de $O$ vers la droite, tourne, et revient couper le plan $x = 0$ au point diamétralement opposé à $O$.` },
        { p: String.raw`L'ion reste dans la zone $x \gt 0$ pendant un demi-cercle. Il retrouve $x = 0$, c'est-à-dire l'armature $P_2$, au point $D$ situé à un diamètre de $O$ :` },
        { f: String.raw`D : \quad x = 0 \qquad y = -2R = -0{,}4\ \mathrm{m} = -40\ \mathrm{cm}` },
        { warn: String.raw`Le sens de la déviation ne se devine pas : il sort du produit vectoriel. Un ion négatif, ou un champ $\vec B$ inversé, enverrait la particule vers les $y$ positifs.` },
      ] },
      { t: String.raw`À quoi sert l'appareil`, b: [
        { p: String.raw`En remplaçant $v_0 = \sqrt{\dfrac{2eU}{m}}$ dans $R = \dfrac{m\,v_0}{e\,B}$ :` },
        { f: String.raw`R = \frac{m}{e\,B}\sqrt{\frac{2\,e\,U}{m}} = \frac1B\sqrt{\frac{m^2}{e^2}\times\frac{2\,e\,U}{m}} = \frac1B\sqrt{\frac{2\,m\,U}{e}}`, n: String.raw`on fait entrer $\frac{m}{e}$ sous la racine en l'élevant au carré` },
        { p: String.raw`À $U$ et $B$ fixés, $R$ grandit avec la masse : des ions de masses différentes arrivent en des points $D$ différents. La position de $D$ mesure la masse.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`La vitesse des électrons`, b: [
        { p: String.raw`Le courant $I$ traverse la section de la plaquette perpendiculaire à $\vec e_x$ : un rectangle de côtés $b$ (selon $y$) et $h$ (selon $z$), d'aire $b\,h$. Donc $j = \dfrac{I}{b\,h}$.` },
        { p: String.raw`Rappel de cours : $\vec j = n\,q\,\vec v$. Avec $q = -e$ et $\vec j$ selon $+\vec e_x$, la vitesse des électrons est selon $-\vec e_x$ : ils remontent le courant.` },
        { f: String.raw`\vec v = -v\,\vec e_x \qquad\text{avec}\qquad v = \frac{j}{n\,e} = \frac{I}{n\,e\,b\,h}` },
      ] },
      { t: String.raw`La force magnétique : de quel côté vont les électrons`, b: [
        { p: String.raw`Tu écris $\vec f_m = q\,\vec v\wedge\vec B$ en gardant tous les signes :` },
        { f: String.raw`\vec f_m = (-e)\,(-v\,\vec e_x)\wedge(B\,\vec e_z) = (+e\,v\,B)\,(\vec e_x\wedge\vec e_z) = -e\,v\,B\,\vec e_y` },
        { p: String.raw`Les deux signes moins (charge négative, vitesse vers $-\vec e_x$) se compensent, puis $\vec e_x\wedge\vec e_z = -\vec e_y$. Les électrons sont poussés vers les $y$ négatifs : ils s'accumulent sur la face $y = -\frac b2$, qui devient négative. La face $y = +\frac b2$, appauvrie en électrons, devient positive.` },
        { svg: figHallDet, cap: String.raw`Un électron de la plaquette en régime permanent : la force magnétique $\vec f_m$ (vers le bas) est compensée par la force électrique $-e\vec E_H$ (vers le haut).` },
      ] },
      { t: String.raw`Le champ de Hall et l'équilibre`, b: [
        { p: String.raw`Les charges accumulées créent un champ $\vec E_H$ qui va de la face positive vers la face négative, donc selon $-\vec e_y$. Il exerce sur l'électron la force $-e\,\vec E_H$, selon $+\vec e_y$ : elle s'oppose à $\vec f_m$. L'accumulation s'arrête quand les deux forces se compensent. Les électrons vont alors tout droit.` },
        { f: String.raw`-e\,\vec E_H + \vec f_m = \vec 0 \quad\Longrightarrow\quad -e\,\vec E_H = e\,v\,B\,\vec e_y \quad\Longrightarrow\quad \vec E_H = -v\,B\,\vec e_y` },
        { f: String.raw`E_H = v\,B` },
      ] },
      { t: String.raw`La tension de Hall`, b: [
        { p: String.raw`$\vec E_H$ est uniforme entre les deux faces, distantes de $b$ : comme pour le condensateur plan, la tension est champ fois distance. Puis tu remplaces $v$.` },
        { f: String.raw`U_H = E_H\times b = v\,B\,b = \frac{I}{n\,e\,b\,h}\times B\times b = \frac{I\,B}{n\,e\,h}` },
        { p: String.raw`$b$ se simplifie. C'est la formule de ton cours $U_H = R_H\,\dfrac{I\,B}{e}$ avec $R_H = \dfrac{1}{n\,|q|}$ : attention, dans le cours l'épaisseur est notée $e$, ici elle est notée $h$ et $e$ est la charge élémentaire.` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`Conversions : $I = 16\ \mathrm{mA} = 16\cdot 10^{-3}\ \mathrm{A}$, $h = 0{,}1\ \mathrm{mm} = 10^{-4}\ \mathrm{m}$.` },
        { list: [
          String.raw`Numérateur : $16\cdot 10^{-3}\times 0{,}1 = 1{,}6\cdot 10^{-3}$.`,
          String.raw`Dénominateur : $10^{21}\times 1{,}6\cdot 10^{-19}\times 10^{-4} = 1{,}6\cdot 10^{\,21-19-4} = 1{,}6\cdot 10^{-2}$.`,
        ] },
        { f: String.raw`U_H = \frac{1{,}6\cdot 10^{-3}}{1{,}6\cdot 10^{-2}} = 10^{-1} = 0{,}1\ \mathrm{V}` },
        { p: String.raw`Un dixième de volt se mesure facilement : c'est pour cela qu'on prend un semi-conducteur, où $n$ est petit. Dans un métal, $n$ est bien plus grand et $U_H$ serait de l'ordre du microvolt.` },
      ] },
    ],
    // ================================================================ Exercice 4
    '3.0': [
      { t: String.raw`La charge totale`, b: [
        { p: String.raw`La densité linéique est uniforme : charge $=$ densité fois longueur. Un demi-cercle de rayon $a$ a pour longueur la moitié de $2\pi a$, soit $\pi a$.` },
        { f: String.raw`q = \lambda\times\pi a` },
        { p: String.raw`Avec l'intégrale : un petit arc d'angle $d\theta$ a pour longueur $dl = a\,d\theta$ et porte $dq = \lambda\,a\,d\theta$ ; $\int_0^{\pi}\lambda\,a\,d\theta = \lambda\,a\,\pi$. Tu vas réutiliser ce $dq$.` },
      ] },
      { t: String.raw`Symétrie : la direction de $\vec E(O)$`, b: [
        { p: String.raw`Rappel de cours : $\vec E$ est contenu dans tout plan de symétrie des charges passant par le point étudié. Deux plans de symétrie passent par $O$ :` },
        { list: [
          String.raw`le plan $(xOy)$ qui contient le fil : $\vec E(O)$ n'a pas de composante selon $\vec e_z$ ;`,
          String.raw`le plan $(yOz)$ qui coupe le demi-cercle en deux quarts identiques : $\vec E(O)$ n'a pas de composante selon $\vec e_x$.`,
        ] },
        { svg: figSymArc, cap: String.raw`Deux éléments symétriques $P$ et $P'$ créent en $O$ des champs dont les composantes selon $x$ s'annulent. Il ne reste que la composante selon $y$.` },
        { p: String.raw`Conclusion : $\vec E(O)$ est porté par $\vec e_y$. Le dessin donne même le sens : vers les $y$ négatifs, à l'opposé des charges positives.` },
      ] },
      { t: String.raw`Le champ créé par un élément du fil`, b: [
        { p: String.raw`Rappel de cours (loi de Coulomb) : une charge $dq$ placée en $P$ crée en $O$ le champ $d\vec E = \dfrac{dq}{4\pi\varepsilon_0}\,\dfrac{\overrightarrow{PO}}{PO^3}$, dirigé de $P$ vers $O$ si $dq \gt 0$.` },
        { p: String.raw`Ici $\overrightarrow{OP} = a\,\vec e_r$, donc $\overrightarrow{PO} = -a\,\vec e_r$ et $PO = a$ pour tous les points du fil.` },
        { f: String.raw`d\vec E = \frac{\lambda\,a\,d\theta}{4\pi\varepsilon_0}\times\frac{-a\,\vec e_r}{a^3} = -\frac{\lambda}{4\pi\varepsilon_0\,a}\,\vec e_r\,d\theta`, n: String.raw`$\frac{a\times a}{a^3} = \frac1a$` },
      ] },
      { t: String.raw`Projeter avant d'intégrer`, b: [
        { p: String.raw`$\vec e_r$ change de direction quand $P$ se déplace : tu ne peux pas le sortir de l'intégrale. Tu le remplaces par son expression dans la base fixe, donnée par l'énoncé.` },
        { f: String.raw`d\vec E = -\frac{\lambda}{4\pi\varepsilon_0\,a}\,(\cos\theta\,\vec e_x + \sin\theta\,\vec e_y)\,d\theta` },
        { warn: String.raw`Ne somme pas les normes $dE$ : tu trouverais $\frac{\lambda}{4\varepsilon_0 a}$, trop grand, car les champs élémentaires ne sont pas alignés.` },
      ] },
      { t: String.raw`L'intégration de $0$ à $\pi$`, b: [
        { f: String.raw`\int_0^{\pi}\cos\theta\,d\theta = \Big[\sin\theta\Big]_0^{\pi} = 0 - 0 = 0 \qquad\qquad \int_0^{\pi}\sin\theta\,d\theta = \Big[-\cos\theta\Big]_0^{\pi} = -(-1) + 1 = 2` },
        { f: String.raw`\vec E(O) = -\frac{\lambda}{4\pi\varepsilon_0\,a}\,(0\,\vec e_x + 2\,\vec e_y) = -\frac{\lambda}{2\pi\varepsilon_0\,a}\,\vec e_y` },
      ] },
      { t: String.raw`Contrôles`, b: [
        { list: [
          String.raw`La composante selon $\vec e_x$ est nulle : le calcul confirme la symétrie.`,
          String.raw`Sens : $\lambda \gt 0$, le champ est selon $-\vec e_y$, il s'éloigne du fil chargé positivement.`,
          String.raw`Unité : $\frac{\lambda}{\varepsilon_0\,a}$ a la même forme que le champ $\frac{\lambda}{2\pi\varepsilon_0 r}$ du fil infini, en $\mathrm{V\cdot m^{-1}}$.`,
        ] },
        { p: String.raw`Le théorème de Gauss ne sert à rien ici : le champ dépend de plusieurs variables et aucune surface simple ne le rend constant. Fil de longueur finie : calcul direct.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`Symétrie : la direction de $\vec B(O)$`, b: [
        { p: String.raw`Rappel de cours : $\vec B$ est perpendiculaire à tout plan de symétrie des courants passant par le point étudié.` },
        { p: String.raw`Tout le circuit est dans le plan $(xOy)$ : ce plan est un plan de symétrie des courants (chaque morceau de fil est son propre symétrique) et il contient $O$. Donc $\vec B(O)$ est perpendiculaire à $(xOy)$ : il est porté par $\vec e_z$.` },
        { p: String.raw`Cela vaut pour le circuit entier et pour chacun de ses morceaux.` },
      ] },
      { t: String.raw`Biot et Savart : les deux vecteurs à écrire`, b: [
        { f: String.raw`d\vec B = \frac{\mu_0\,I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PO}}{PO^3}`, n: String.raw`$P$ : point du fil ; $O$ : point où on calcule le champ ; $d\vec l$ : dans le sens du courant` },
        { list: [
          String.raw`$d\vec l$ : le courant va de $A$ ($\theta = 0$) vers $A'$ ($\theta = \pi$), dans le sens des $\theta$ croissants. Un petit arc a pour longueur $a\,d\theta$ et il est tangent au cercle : $d\vec l = a\,d\theta\,\vec e_\theta$.`,
          String.raw`$\overrightarrow{PO}$ : du fil vers $O$, soit $-a\,\vec e_r$, de norme $PO = a$.`,
        ] },
        { svg: figBiot, cap: String.raw`Les deux vecteurs de la loi de Biot et Savart au point $P$, et le champ élémentaire en $O$.` },
      ] },
      { t: String.raw`Le produit vectoriel`, b: [
        { p: String.raw`Base directe $(\vec e_r, \vec e_\theta, \vec e_z)$ : $\vec e_r\wedge\vec e_\theta = \vec e_z$, donc $\vec e_\theta\wedge\vec e_r = -\vec e_z$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PO} = (a\,d\theta\,\vec e_\theta)\wedge(-a\,\vec e_r) = -a^2\,d\theta\,(\vec e_\theta\wedge\vec e_r) = +a^2\,d\theta\,\vec e_z` },
        { f: String.raw`d\vec B_1 = \frac{\mu_0\,I}{4\pi}\times\frac{a^2\,d\theta}{a^3}\,\vec e_z = \frac{\mu_0\,I}{4\pi a}\,d\theta\,\vec e_z` },
        { p: String.raw`Bonne nouvelle : tous les $d\vec B_1$ ont la même direction fixe $\vec e_z$ et la même norme. Pas de projection à faire, contrairement au champ électrique de la partie A.` },
      ] },
      { t: String.raw`L'intégration sur le demi-cercle`, b: [
        { f: String.raw`\vec B_1(O) = \frac{\mu_0\,I}{4\pi a}\left(\int_0^{\pi}d\theta\right)\vec e_z = \frac{\mu_0\,I}{4\pi a}\times\pi\,\vec e_z = \frac{\mu_0\,I}{4a}\,\vec e_z` },
      ] },
      { t: String.raw`Contrôles`, b: [
        { list: [
          String.raw`Une spire complète donnerait $\int_0^{2\pi}d\theta = 2\pi$, soit $\frac{\mu_0 I}{2a}$ : le résultat connu au centre d'une spire. Le demi-cercle en donne la moitié.`,
          String.raw`Sens : enroule les doigts de la main droite dans le sens du courant (sens trigonométrique), le pouce pointe vers toi, selon $+\vec e_z$.`,
        ] },
        { warn: String.raw`Même fil, même point : $\vec E(O)$ est dans le plan du demi-cercle, $\vec B(O)$ lui est perpendiculaire. Ne recopie pas la règle de symétrie de l'un pour l'autre.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Les segments ne créent aucun champ en $O$`, b: [
        { p: String.raw`Sur le segment $BA$ comme sur $A'B'$, tout point $P$ est sur l'axe $(Ox)$, et $O$ aussi. Donc $\overrightarrow{PO}$ est porté par $\vec e_x$. Le courant suit le segment : $d\vec l$ est aussi porté par $\vec e_x$.` },
        { svg: figSegments, cap: String.raw`Le circuit de la partie B. Sur le segment $BA$, les deux vecteurs de Biot et Savart sont colinéaires.` },
        { p: String.raw`Le produit vectoriel de deux vecteurs colinéaires est nul : $d\vec l\wedge\overrightarrow{PO} = \vec 0$ en chaque point, donc $\vec B_{BA}(O) = \vec B_{A'B'}(O) = \vec 0$. Un fil rectiligne ne crée pas de champ sur son propre prolongement.` },
      ] },
      { t: String.raw`Le demi-cercle $C_2$ : ce qui change par rapport à $C_1$`, b: [
        { list: [
          String.raw`Le rayon : $2a$ au lieu de $a$. Dans $\frac{\mu_0 I}{4a}$, tu remplaces $a$ par $2a$ : la norme devient $\frac{\mu_0 I}{8a}$.`,
          String.raw`Le sens : le courant va de $B'$ ($\theta = \pi$) vers $B$ ($\theta = 0$), dans le sens des $\theta$ décroissants. $d\vec l$ est selon $-\vec e_\theta$ : le produit vectoriel change de signe, le champ est selon $-\vec e_z$.`,
        ] },
        { p: String.raw`Si tu veux le vérifier par le calcul, avec $d\vec l = -2a\,d\theta\,\vec e_\theta$ et $\overrightarrow{PO} = -2a\,\vec e_r$ :` },
        { f: String.raw`d\vec B_2 = \frac{\mu_0\,I}{4\pi}\,\frac{4a^2\,d\theta\,(\vec e_\theta\wedge\vec e_r)}{(2a)^3} = -\frac{\mu_0\,I}{8\pi a}\,d\theta\,\vec e_z \quad\Longrightarrow\quad \vec B_2(O) = -\frac{\mu_0\,I}{8a}\,\vec e_z` },
      ] },
      { t: String.raw`Le champ total par superposition`, b: [
        { p: String.raw`Le champ total est la somme des champs des quatre morceaux ; les deux segments donnent zéro.` },
        { f: String.raw`\vec B(O) = \frac{\mu_0\,I}{4a}\,\vec e_z - \frac{\mu_0\,I}{8a}\,\vec e_z = \frac{\mu_0\,I}{4a}\left(1 - \frac12\right)\vec e_z = \frac{\mu_0\,I}{8a}\,\vec e_z` },
        { p: String.raw`Les deux demi-cercles s'opposent, mais le plus proche de $O$ crée le champ le plus fort : le total est selon $+\vec e_z$.` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`$a = \pi\ \mathrm{cm} = \pi\cdot 10^{-2}\ \mathrm{m}$ : la valeur est choisie pour que les $\pi$ se simplifient. Ne remplace surtout pas $\pi$ par $3{,}14$.` },
        { f: String.raw`B(O) = \frac{4\pi\cdot 10^{-7}\times 2}{8\times\pi\cdot 10^{-2}} = \frac{8\pi}{8\pi}\times\frac{10^{-7}}{10^{-2}} = 10^{-5}\ \mathrm{T}` },
        { p: String.raw`Ordre de grandeur : $10\ \mathrm{\mu T}$, un peu moins que le champ magnétique terrestre. Normal pour un courant de $2\ \mathrm{A}$ à quelques centimètres.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`L'outil : la force de Laplace`, b: [
        { p: String.raw`Rappel de cours : un élément de circuit $d\vec l$ parcouru par $I$ dans un champ $\vec B_0$ subit $d\vec F = I\,d\vec l\wedge\vec B_0$, avec $d\vec l$ dans le sens du courant.` },
        { p: String.raw`Pour un fil droit dans un champ uniforme, $I$ et $\vec B_0$ sortent de l'intégrale et $\int d\vec l$ est le vecteur qui joint le début à la fin du fil : $\vec F = I\,\vec L\wedge\vec B_0$.` },
        { warn: String.raw`Le champ dans cette formule est le champ extérieur $\vec B_0$, pas le champ $\vec B(O)$ créé par le circuit lui-même, calculé juste avant.` },
      ] },
      { t: String.raw`Le segment $BA$`, b: [
        { p: String.raw`Le courant va de $B(2a, 0)$ vers $A(a, 0)$ : $\overrightarrow{BA} = (a - 2a)\,\vec e_x = -a\,\vec e_x$.` },
        { f: String.raw`\vec F_{BA} = I\,(-a\,\vec e_x)\wedge(B_0\,\vec e_z) = -I\,a\,B_0\,(\vec e_x\wedge\vec e_z) = -I\,a\,B_0\,(-\vec e_y) = I\,a\,B_0\,\vec e_y` },
      ] },
      { t: String.raw`Le demi-cercle $C_1$ : force élémentaire`, b: [
        { p: String.raw`Ici $d\vec l = a\,d\theta\,\vec e_\theta$ change de direction le long du fil : il faut intégrer. Base directe : $\vec e_\theta\wedge\vec e_z = \vec e_r$.` },
        { f: String.raw`d\vec F = I\,(a\,d\theta\,\vec e_\theta)\wedge(B_0\,\vec e_z) = I\,a\,B_0\,d\theta\,(\vec e_\theta\wedge\vec e_z) = I\,a\,B_0\,\vec e_r\,d\theta` },
        { svg: figLaplace, cap: String.raw`Les forces de Laplace sur chaque morceau du circuit. Sur $C_1$ elles sont radiales et pointent vers l'extérieur.` },
      ] },
      { t: String.raw`Le demi-cercle $C_1$ : intégration`, b: [
        { p: String.raw`Comme dans la partie A, $\vec e_r$ tourne avec $P$ : tu le projettes sur la base fixe avant d'intégrer, et tu retrouves les deux mêmes intégrales ($0$ et $2$).` },
        { f: String.raw`\vec F_1 = I\,a\,B_0\int_0^{\pi}(\cos\theta\,\vec e_x + \sin\theta\,\vec e_y)\,d\theta = I\,a\,B_0\,(0\,\vec e_x + 2\,\vec e_y) = 2\,I\,a\,B_0\,\vec e_y` },
        { p: String.raw`Les composantes selon $x$ des forces se compensent deux à deux (symétrie par rapport à l'axe $y$), les composantes selon $y$ s'ajoutent.` },
        { warn: String.raw`$F_1$ n'est pas $I\times\pi a\times B_0$ (courant fois longueur fois champ). Le résultat $2\,I\,a\,B_0$ est celui d'un fil droit allant de $A$ à $A'$, de longueur $2a$ : $I\,\overrightarrow{AA'}\wedge\vec B_0 = I\,(-2a\,\vec e_x)\wedge B_0\,\vec e_z = 2\,I\,a\,B_0\,\vec e_y$.` },
      ] },
      { t: String.raw`Valeurs numériques`, b: [
        { p: String.raw`Le produit $I\,a\,B_0$ sert deux fois, calcule-le une fois. $2\times 0{,}5 = 1$ :` },
        { f: String.raw`I\,a\,B_0 = 2\times\pi\cdot 10^{-2}\times 0{,}5 = \pi\cdot 10^{-2}\ \mathrm{N} \approx 3{,}1\cdot 10^{-2}\ \mathrm{N}` },
        { f: String.raw`F_{BA} = I\,a\,B_0 \approx 3{,}1\cdot 10^{-2}\ \mathrm{N} \qquad\qquad F_1 = 2\,I\,a\,B_0 = 2\pi\cdot 10^{-2}\ \mathrm{N} \approx 6{,}3\cdot 10^{-2}\ \mathrm{N}` },
        { p: String.raw`Unité : $\mathrm{A\cdot m\cdot T} = \mathrm{N}$. Les deux forces sont selon $+\vec e_y$.` },
      ] },
      { t: String.raw`La résultante sur le circuit entier`, b: [
        { p: String.raw`Il manque deux morceaux, qui se calculent de la même façon :` },
        { list: [
          String.raw`Segment $A'B'$ : de $A'(-a, 0)$ vers $B'(-2a, 0)$, le vecteur est encore $-a\,\vec e_x$, donc $\vec F_{A'B'} = I\,a\,B_0\,\vec e_y$.`,
          String.raw`Demi-cercle $C_2$ : rayon $2a$ et sens inverse, $d\vec l = -2a\,d\theta\,\vec e_\theta$, donc $d\vec F = -2\,I\,a\,B_0\,\vec e_r\,d\theta$ et $\vec F_2 = -2\,I\,a\,B_0\times 2\,\vec e_y = -4\,I\,a\,B_0\,\vec e_y$.`,
        ] },
        { f: String.raw`\vec F_{\text{totale}} = (\underbrace{2}_{C_1} + \underbrace{1}_{A'B'} - \underbrace{4}_{C_2} + \underbrace{1}_{BA})\,I\,a\,B_0\,\vec e_y = \vec 0` },
        { p: String.raw`C'est un résultat général : dans un champ uniforme, $\vec F = I\left(\oint d\vec l\right)\wedge\vec B_0$, et la somme des $d\vec l$ sur un tour complet est nulle puisqu'on revient au point de départ. Un circuit fermé dans un champ uniforme ne subit aucune force résultante.` },
      ] },
    ],
    // DET-END
  },
};

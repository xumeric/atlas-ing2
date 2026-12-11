// Détail pas à pas des partiels blancs d'électromagnétisme 3 et suivants, regroupés.
const p3 = (() => {
// Détail pas à pas du troisième partiel blanc d'électromagnétisme : chaque correction dépliée étape par étape.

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
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sb = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const path = (d, c = C, dash = '') => `<path d="${d}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const triad = (x, y) => arr(x, y, x + 40, y) + tx(x + 44, y + 4, it('x')) + arr(x, y, x, y - 40) + tx(x - 4, y - 44, it('y'), 'end') + cOut(x, y) + tx(x - 10, y + 18, it('z'), 'end');

// ---------------------------------------------------------------- Exercice 1
// Les deux plans de symétrie passant par M.
const figSymCyl = (() => {
  const cx = 140, cy = 125, R = 58;
  let s = circ(cx, cy, R, ACC) + cOut(cx, cy) + tx(cx + 4, cy + 26, it('z'), 'middle');
  const [mx, my] = pol(cx, cy, 100, 20), [p0x, p0y] = pol(cx, cy, 80, 200), [p1x, p1y] = pol(cx, cy, 175, 20), [ex, ey] = pol(mx, my, 42, 20);
  s += ln(p0x, p0y, p1x, p1y, SUN, '6 4') + dot(mx, my) + tx(mx - 2, my + 20, it('M'), 'middle');
  s += arr(mx, my, ex, ey) + tx(ex - 14, ey - 10, it('E'), 'end');
  s += tx(p1x - 30, p1y - 10, 'Π' + sb('1'), 'start', SUN);
  s += tx(cx + 20, 232, 'vue de face : Π' + sb('1') + ' contient l\'axe et ' + it('M'), 'middle');
  // vue de côté
  const zy = 125, x0 = 370, x1 = 630, hR = 40, xm = 500, ym = 50;
  s += arr(x0 - 10, zy, x1 + 14, zy, C, '5 4') + tx(x1 + 18, zy + 4, it('z'));
  s += ln(x0, zy - hR, x1, zy - hR, ACC) + ln(x0, zy + hR, x1, zy + hR, ACC);
  s += ln(xm, 14, xm, 206, SUN, '6 4') + tx(xm + 8, 200, 'Π' + sb('2'), 'start', SUN);
  s += dot(xm, ym) + tx(xm - 8, ym + 5, it('M'), 'end') + arr(xm, ym, xm, 16) + tx(xm + 8, 24, it('E'));
  s += tx(x0 + 6, zy - hR + 18, 'cylindre chargé', 'start', ACC);
  s += tx(xm, 232, 'vue de côté : Π' + sb('2') + ' est perpendiculaire à l\'axe', 'middle');
  return svg(670, 245, s);
})();

// La surface de Gauss fermée, vue de côté.
const figGaussCyl = (() => {
  const zy = 150, hR = 36, hr = 86, xa = 210, xb = 410;
  let s = arr(30, zy, 590, zy, C, '5 4') + tx(596, zy + 4, it('z'));
  s += ln(40, zy - hR, 570, zy - hR, ACC) + ln(40, zy + hR, 570, zy + hR, ACC) + tx(46, zy - hR - 8, 'cylindre chargé', 'start', ACC);
  s += rect(xa, zy - hr, xb - xa, 2 * hr, SUN, '6 4');
  s += darr(100, zy, 100, zy - hR, ACC) + tx(108, zy - 14, it('R'), 'start', ACC);
  s += darr(180, zy, 180, zy - hr) + tx(172, zy - 54, it('r'), 'end');
  s += darr(xa, zy + hr + 20, xb, zy + hr + 20) + tx((xa + xb) / 2, zy + hr + 38, it('h'), 'middle');
  // surface latérale : E et dS dans le même sens
  s += dot(290, zy - hr) + arr(290, zy - hr, 290, zy - hr - 42) + tx(282, zy - hr - 28, it('E'), 'end');
  s += dot(340, zy - hr, SUN) + arr(340, zy - hr, 340, zy - hr - 42, SUN) + tx(348, zy - hr - 28, `d${it('S')}`, 'start', SUN);
  s += tx(xa + 6, zy - hr + 18, 'surface latérale :', 'start', SUN) + tx(xa + 6, zy - hr + 35, 'flux ' + it('E') + ' × 2π' + it('rh'), 'start', SUN);
  // disque : E perpendiculaire à dS
  s += dot(xb, zy + 58, SUN) + arr(xb, zy + 58, xb + 44, zy + 58, SUN) + tx(xb + 50, zy + 62, `d${it('S')}`, 'start', SUN);
  s += arr(xb - 12, zy + 50, xb - 12, zy + 80) + tx(xb - 20, zy + 72, it('E'), 'end');
  s += tx(xb + 14, zy + 84, 'disque : flux nul', 'start', SUN);
  return svg(620, 285, s);
})();

// Charge intérieure dans les deux cas.
const figGaussCas = (() => {
  const R = 62;
  let s = '';
  const one = (cx, cy, r, lab1, lab2) => {
    let t = circ(cx, cy, R, ACC) + circ(cx, cy, r, SUN, '6 4') + dot(cx, cy);
    const [ax, ay] = pol(cx, cy, R, 200), [bx, by] = pol(cx, cy, r, 60);
    t += ln(cx, cy, ax, ay, ACC) + ln(cx, cy, bx, by, SUN);
    t += tx(cx - 30, cy + 34, it('R'), 'middle', ACC);
    t += tx(bx + 8, by - 4, it('r'), 'start', SUN);
    t += tx(cx, 240, lab1, 'middle') + tx(cx, 258, lab2, 'middle', SUN);
    return t;
  };
  s += one(150, 120, 36, it('r') + ' inférieur à ' + it('R') + ' : la surface est pleine de charges', it('Q') + sb('int') + ' = ρ' + sb('0') + ' π ' + it('r') + '² ' + it('h'));
  s += one(480, 120, 98, it('r') + ' supérieur à ' + it('R') + ' : tout le cylindre, rien de plus', it('Q') + sb('int') + ' = ρ' + sb('0') + ' π ' + it('R') + '² ' + it('h'));
  return svg(660, 270, s);
})();

// Allure du potentiel.
const figVplot = (() => {
  const x0 = 70, y0 = 46, sx = 150, sy = 52;
  let s = arr(x0, y0, 560, y0) + tx(566, y0 + 4, it('r')) + arr(x0, 250, x0, 18) + tx(x0 - 8, 22, it('V'), 'end');
  let d = '';
  for (let i = 0; i <= 60; i++) { const u = i / 20; const v = u <= 1 ? u * u : 1 + 2 * Math.log(u); d += `${i ? 'L' : 'M'}${n1(x0 + sx * u)} ${n1(y0 + sy * v)} `; }
  s += path(d, ACC);
  s += ln(x0 + sx, y0, x0 + sx, y0 + sy, C, '4 4') + ln(x0, y0 + sy, x0 + sx, y0 + sy, C, '4 4');
  s += tx(x0 - 8, y0 + 4, '0', 'end') + tx(x0 + sx, y0 - 8, it('R'), 'middle') + tx(x0 - 8, y0 + sy + 4, '−45 V', 'end');
  s += dot(x0 + sx, y0 + sy, SUN);
  s += tx(x0 + 14, y0 + sy + 24, 'parabole', 'start', ACC) + tx(x0 + 14, y0 + sy + 41, '(intérieur)', 'start', ACC);
  s += tx(x0 + 2 * sx + 20, y0 + 2 * sy, 'logarithme (extérieur) :', 'start', ACC) + tx(x0 + 2 * sx + 20, y0 + 2 * sy + 17, 'descend sans fin', 'start', ACC);
  s += tx(x0 + sx + 10, y0 + sy - 6, 'raccord sans saut', 'start', SUN);
  return svg(620, 262, s);
})();

// L'électron lâché à la surface.
const figElec = (() => {
  const cx = 150, cy = 120, R = 80;
  let s = circ(cx, cy, R, ACC) + cOut(cx, cy) + tx(cx - 12, cy + 18, 'axe', 'end');
  const ex = cx + R, ey = cy;
  s += dot(ex, ey, SUN, 4) + tx(ex + 4, ey + 22, 'électron', 'start', SUN);
  s += arr(ex, ey - 16, ex + 56, ey - 16) + tx(ex + 60, ey - 12, it('E'));
  s += arr(ex, ey, ex - 56, ey, SUN) + tx(ex - 30, ey - 8, it('F'), 'middle', SUN);
  s += tx(360, 70, 'surface : ' + it('V') + ' = −45 V, ' + it('E') + sb('c') + ' = 0') + tx(360, 100, 'axe : ' + it('V') + ' = 0, ' + it('E') + sb('c') + ' cherchée');
  s += tx(360, 140, it('F') + ' = −' + it('e') + ' ' + it('E') + ' : opposée au champ,', 'start', SUN) + tx(360, 158, 'donc vers l\'axe', 'start', SUN);
  return svg(620, 225, s);
})();

// ---------------------------------------------------------------- Exercice 2
// Où sont les charges.
const figChargesSph = (() => {
  const cx = 160, cy = 150, ra = 44, rb = 104, rc = 124;
  let s = circ(cx, cy, ra, ACC) + circ(cx, cy, rb, SUN) + circ(cx, cy, rc, SUN);
  for (let a = 0; a < 360; a += 45) { const [x, y] = pol(cx, cy, ra + 9, a); s += tx(x, y + 4, '+', 'middle', ACC); }
  for (let a = 22; a < 360; a += 45) { const [x, y] = pol(cx, cy, rb - 9, a); s += tx(x, y + 4, '−', 'middle', SUN); }
  s += tx(cx, cy - 2, it('E') + ' = 0', 'middle', ACC) + tx(cx, cy + 15, '(métal)', 'middle', ACC);
  s += tx(330, 80, 'surface de ' + it('A') + ' : charge +' + it('Q'), 'start', ACC) + tx(330, 98, 'sur l\'aire 4π' + it('R') + sb('A') + '²', 'start', ACC);
  s += tx(330, 140, 'face intérieure de ' + it('B') + ' : charge −' + it('Q'), 'start', SUN) + tx(330, 158, 'sur l\'aire 4π' + it('R') + sb('B') + '²', 'start', SUN);
  s += tx(330, 200, 'aucune charge dans le métal,') + tx(330, 218, 'ni sur la face extérieure de ' + it('B'));
  return svg(620, 295, s);
})();

// Les trois sphères de Gauss.
const figGaussSph = (() => {
  const cx = 170, cy = 165, ra = 38, rb = 100, rc = 124;
  let s = circ(cx, cy, ra, ACC) + circ(cx, cy, rb, SUN) + circ(cx, cy, rc, SUN);
  s += tx(cx, cy + 5, '+' + it('Q'), 'middle', ACC);
  const G = [[68, '1', 55], [112, '2', 90], [150, '3', 125]];
  for (const [r, lab, a] of G) { const [x, y] = pol(cx, cy, r, a); s += circ(cx, cy, r, C, '5 4') + tx(x + 5, y - 5, lab, 'start'); }
  s += tx(cx, cy + rb - 8, '−' + it('Q'), 'middle', SUN);
  const [ex0, ey0] = pol(cx, cy, 71, 180), [ex1, ey1] = pol(cx, cy, 97, 180);
  s += arr(ex0, ey0, ex1, ey1) + tx(ex0 - 12, ey0 - 8, it('E'), 'middle');
  s += tx(355, 80, 'sphère 1, entre les armatures :') + tx(355, 98, it('Q') + sb('int') + ' = +' + it('Q') + ', champ non nul');
  s += tx(355, 140, 'sphère 2, dans le métal de ' + it('B') + ' :') + tx(355, 158, it('Q') + sb('int') + ' = +' + it('Q') + ' − ' + it('Q') + ' = 0');
  s += tx(355, 200, 'sphère 3, à l\'extérieur :') + tx(355, 218, it('Q') + sb('int') + ' = 0 aussi');
  s += tx(355, 262, 'pointillés : sphères de Gauss de rayon ' + it('r'));
  return svg(640, 330, s);
})();

// Le chemin de circulation de A vers B.
const figCircSph = (() => {
  const cx = 110, cy = 150, ra = 50, rb = 300;
  let s = circ(cx, cy, ra, ACC) + tx(cx, cy + 5, it('A'), 'middle', ACC);
  s += path(`M${n1(pol(cx, cy, rb, 22)[0])} ${n1(pol(cx, cy, rb, 22)[1])} A${rb} ${rb} 0 0 1 ${n1(pol(cx, cy, rb, -22)[0])} ${n1(pol(cx, cy, rb, -22)[1])}`, SUN);
  s += tx(cx + rb + 12, cy - 80, it('B'), 'start', SUN);
  s += ln(cx + ra, cy, cx + rb, cy, C, '4 4');
  s += arr(cx + ra + 20, cy - 26, cx + ra + 100, cy - 26) + tx(cx + ra + 60, cy - 34, it('E') + ' fort', 'middle');
  s += arr(cx + rb - 80, cy - 26, cx + rb - 50, cy - 26) + tx(cx + rb - 66, cy - 34, it('E') + ' faible', 'middle');
  s += arr(cx + 170, cy, cx + 215, cy, SUN) + tx(cx + 192, cy + 20, `d${it('l')} = d${it('r')} ${it('u')}${sb('r')}`, 'middle', SUN);
  s += dot(cx + ra, cy) + tx(cx + ra + 4, cy + 20, it('r') + ' = ' + it('R') + sb('A'), 'start');
  s += dot(cx + rb, cy) + tx(cx + rb - 6, cy + 20, it('r') + ' = ' + it('R') + sb('B'), 'end');
  s += tx(cx + ra + 20, cy + 70, 'on suit un rayon, de l\'armature positive vers la négative');
  return svg(560, 260, s);
})();

// Armatures très proches : un condensateur plan enroulé.
const figMince = (() => {
  const cx = 130, cy = 140;
  let s = circ(cx, cy, 86, ACC) + circ(cx, cy, 96, SUN) + dot(cx, cy);
  s += ln(cx, cy, cx + 86, cy, ACC) + tx(cx + 40, cy - 8, it('R') + sb('A'), 'middle', ACC);
  s += rect(cx - 22, cy - 106, 44, 30, C, '4 4');
  s += ln(cx + 22, cy - 106, 330, 70, C, '2 5') + ln(cx + 22, cy - 76, 330, 190, C, '2 5');
  s += ln(330, 100, 600, 100, SUN) + ln(330, 160, 600, 160, ACC);
  s += tx(606, 104, it('B'), 'start', SUN) + tx(606, 164, it('A'), 'start', ACC);
  for (const x of [380, 440, 500, 560]) s += arr(x, 154, x, 108);
  s += tx(470, 135, it('E'), 'start');
  s += darr(350, 158, 350, 102) + tx(358, 135, it('d'));
  s += tx(465, 60, 'zoom : deux plans parallèles', 'middle') + tx(465, 205, 'aire ' + it('S') + ' = 4π' + it('R') + sb('A') + '², écart ' + it('d'), 'middle');
  return svg(640, 255, s);
})();

// ---------------------------------------------------------------- Exercice 3
// Le plan de symétrie des courants passant par M.
const figSymSol = (() => {
  const cy = 140, top = 70, bot = 210, xm = 222;
  let s = '';
  for (let x = 40; x <= 348; x += 28) { s += cOut(x, top, ACC, 6); s += cIn(x, bot, ACC, 6); }
  s += arr(20, cy, 376, cy, C, '5 4') + tx(380, cy + 5, it('z'));
  s += ln(xm, 22, xm, 252, SUN, '6 4') + tx(xm + 8, 34, 'Π', 'start', SUN);
  s += dot(xm, 108) + tx(xm - 8, 112, it('M'), 'end') + arr(xm, 108, xm + 62, 108) + tx(xm + 66, 104, it('B'));
  s += tx(420, 70, 'Π : plan perpendiculaire à l\'axe', 'start', SUN) + tx(420, 88, 'passant par ' + it('M'), 'start', SUN);
  s += tx(420, 124, 'les spires sont identiques de') + tx(420, 142, 'part et d\'autre de Π :') + tx(420, 160, 'plan de symétrie des courants');
  s += tx(420, 196, it('B') + ' est perpendiculaire à Π,') + tx(420, 214, 'donc selon ' + it('e') + sb('z'));
  return svg(650, 265, s);
})();

// Le contour d'Ampère, côté par côté.
const figAmp = (() => {
  const yw = 122, ya = 252, xa = 180, xb = 420, yi = 192, yo = 52;
  let s = '';
  for (let x = 45; x <= 495; x += 30) s += cOut(x, yw, ACC, 6);
  s += arr(30, ya, 520, ya, C, '5 4') + tx(526, ya + 5, it('z'));
  s += ln(xa, yi, xb, yi, SUN) + ln(xb, yi, xb, yo, SUN) + ln(xb, yo, xa, yo, SUN) + ln(xa, yo, xa, yi, SUN);
  s += head(310, yi, 0, SUN) + head(xb, 100, -Math.PI / 2, SUN) + head(290, yo, Math.PI, SUN) + head(xa, 100, Math.PI / 2, SUN);
  s += tx(xa - 5, yi + 16, it('A'), 'end', SUN) + tx(xb + 5, yi + 16, it('B'), 'start', SUN) + tx(xb + 5, yo - 4, it('C'), 'start', SUN) + tx(xa - 5, yo - 4, it('D'), 'end', SUN);
  s += tx(300, yi - 8, it('AB') + ' : ' + it('B') + '(' + it('r') + ') × ' + it('ℓ'), 'middle', SUN);
  s += tx(300, yo - 8, it('CD') + ' : 0 (champ nul dehors)', 'middle', SUN);
  s += tx(xb + 8, 164, it('BC') + ' : 0', 'start', SUN) + tx(xa - 8, 164, it('DA') + ' : 0', 'end', SUN);
  s += tx(300, yw - 16, it('n ℓ') + ' spires traversent le rectangle', 'middle', ACC);
  for (const x of [70, 250, 450]) s += arr(x, 222, x + 50, 222);
  s += tx(306, 226, it('B'));
  s += darr(150, ya, 150, yi) + tx(142, 228, it('r'), 'end');
  s += cOut(560, 90) + tx(572, 86, 'normale') + tx(572, 103, 'vers toi');
  s += tx(548, 140, 'même sens que') + tx(548, 157, 'le courant du') + tx(548, 174, 'haut : signe +');
  return svg(670, 275, s);
})();

// La roue des produits vectoriels.
const figCycle = (() => {
  const cx = 110, cy = 105, r = 52;
  let s = circ(cx, cy, r, C, '4 4');
  const lab = [[90, 'x'], [-30, 'y'], [210, 'z']];
  for (const [a, n] of lab) { const [x, y] = pol(cx, cy, r + 20, a); s += tx(x, y + 5, it('e') + sb(n), 'middle', ACC); }
  for (const a of [30, 270, 150]) { const [x, y] = pol(cx, cy, r, a); const t = a * Math.PI / 180; s += head(x, y, Math.atan2(Math.cos(t), Math.sin(t))); }
  const e = (n) => it('e') + sb(n);
  s += tx(250, 40, 'dans le sens de la roue : signe +');
  [[e('x'), e('y'), e('z')], [e('y'), e('z'), e('x')], [e('z'), e('x'), e('y')]].forEach(([a, b, c], i) => { s += tx(270 + 130 * i, 64, `${a} ∧ ${b} = ${c}`, 'start', ACC); });
  s += tx(250, 110, 'à contresens : signe −');
  [[e('x'), e('z'), e('y')], [e('z'), e('y'), e('x')], [e('y'), e('x'), e('z')]].forEach(([a, b, c], i) => { s += tx(270 + 130 * i, 134, `${a} ∧ ${b} = −${c}`, 'start', SUN); });
  s += tx(250, 180, 'deux vecteurs identiques ou parallèles : produit nul');
  return svg(660, 205, s);
})();

// Les trois vecteurs pour la force sur l'électron.
const figVecElec = (() => {
  const ox = 150, oy = 125;
  let s = dot(ox, oy, C, 4) + tx(ox - 10, oy - 8, it('O'), 'end');
  s += arr(ox, oy, ox + 90, oy) + tx(ox + 96, oy + 4, it('v') + sb('0') + ' (selon +' + it('x') + ')');
  s += cOut(ox - 46, oy + 44, ACC) + tx(ox - 58, oy + 49, it('B') + ' (vers toi)', 'end', ACC);
  s += arr(ox, oy, ox, oy + 80, C, '5 4') + tx(ox + 10, oy + 76, it('v') + sb('0') + ' ∧ ' + it('B') + ' : vers le bas');
  s += arr(ox, oy, ox, oy - 80, SUN) + tx(ox + 10, oy - 70, it('f') + ' = −' + it('e') + ' ' + it('v') + sb('0') + ' ∧ ' + it('B') + ' : vers le haut', 'start', SUN);
  s += tx(400, 100, 'main droite : index sur ' + it('v') + sb('0') + ',') + tx(400, 118, 'majeur sur ' + it('B') + ', le pouce') + tx(400, 136, 'donne ' + it('v') + sb('0') + ' ∧ ' + it('B'));
  s += tx(400, 172, 'charge négative :', 'start', SUN) + tx(400, 190, 'on retourne le pouce', 'start', SUN);
  s += triad(590, 60);
  return svg(660, 235, s);
})();

// La trajectoire circulaire et la paroi.
const figTraj = (() => {
  const ox = 160, oy = 170, a = 100, rc = 45.5;
  let s = circ(ox, oy, a, ACC) + tx(ox - 78, oy + 84, 'paroi', 'end', ACC);
  s += circ(ox, oy - rc, rc, SUN, '6 4') + head(ox + rc, oy - rc - 2, -Math.PI / 2, SUN);
  s += dot(ox, oy, C, 3) + tx(ox - 8, oy + 16, it('O'), 'end');
  s += arr(ox, oy, ox + 48, oy) + tx(ox + 52, oy + 16, it('v') + sb('0'));
  s += arr(ox, oy, ox, oy - 30, C) + tx(ox + 8, oy - 14, it('f'), 'start');
  s += dot(ox, oy - rc, SUN, 2.5) + tx(ox - 7, oy - rc + 4, 'centre', 'end', SUN);
  s += dot(ox, oy - 2 * rc, SUN, 3);
  s += cOut(ox - 52, oy + 40) + tx(ox - 40, oy + 45, it('B'));
  s += ln(ox, oy - 2 * rc, 330, oy - 2 * rc, C, '2 5') + ln(ox, oy - a, 470, oy - a, C, '2 5') + ln(ox + 60, oy, 470, oy, C, '2 5');
  s += darr(330, oy, 330, oy - 2 * rc, SUN) + tx(338, oy - 38, '2' + it('R') + sb('c') + ' = 18,2 mm', 'start', SUN);
  s += darr(470, oy, 470, oy - a, ACC) + tx(478, oy - 46, it('a') + ' = 20 mm', 'start', ACC);
  s += tx(330, oy + 40, 'le point le plus éloigné de ' + it('O') + ' est en face de ' + it('O') + ',') + tx(330, oy + 58, 'à la distance 2' + it('R') + sb('c') + ' : il reste sous la paroi');
  s += triad(600, 60);
  return svg(660, 285, s);
})();

// La tige et la force de Laplace.
const figTige = (() => {
  const ox = 150, oy = 135, a = 100;
  let s = circ(ox, oy, a, C, '4 4') + tx(ox - 76, oy + 86, 'paroi', 'end');
  s += ln(ox - 75, oy - 2, ox + 75, oy - 2, ACC) + ln(ox - 75, oy + 2, ox + 75, oy + 2, ACC) + head(ox + 40, oy, 0, ACC);
  s += tx(ox + 40, oy - 12, it('i'), 'middle', ACC) + tx(ox - 50, oy - 12, 'tige', 'middle', ACC);
  s += cOut(ox - 40, oy - 56) + tx(ox - 28, oy - 51, it('B'));
  s += arr(ox, oy + 4, ox, oy + 70, SUN) + tx(ox + 9, oy + 62, it('F'), 'start', SUN);
  s += tx(310, 80, it('ℓ') + '\' : selon +' + it('x') + ', sens du courant', 'start', ACC);
  s += tx(310, 110, it('B') + ' : selon +' + it('z') + ', vers toi');
  s += tx(310, 140, it('F') + ' = ' + it('i') + ' ' + it('ℓ') + '\' ∧ ' + it('B') + ' : selon −' + it('y') + ',', 'start', SUN) + tx(310, 158, 'vers le bas de la figure', 'start', SUN);
  s += tx(310, 200, 'main droite : index sur le courant,') + tx(310, 218, 'majeur sur ' + it('B') + ', pouce vers le bas');
  s += triad(600, 60);
  return svg(660, 255, s);
})();

// ---------------------------------------------------------------- Exercice 4
const sq = (ox, oy, b, kind) => {   // carré, sommets et axes ; kind = 'q' (charges) ou 'i' (fils)
  let s = rect(ox - b, oy - b, 2 * b, 2 * b, C, '2 5');
  const P = [['A', 1, -1], ['B', -1, -1], ['C', -1, 1], ['D', 1, 1]];
  for (const [nm, sx, sy] of P) {
    const x = ox + sx * b, y = oy + sy * b, up = sy < 0, col = up ? ACC : SUN;
    if (kind === 'q') s += dot(x, y, col, 4) + tx(x + sx * 12, y + (up ? -10 : 20), `${it(nm)}  ${up ? '+' : '−'}${it('q')}`, sx > 0 ? 'start' : 'end', col);
    else s += (up ? cOut(x, y, col) : cIn(x, y, col)) + tx(x + sx * 13, y + (up ? -10 : 20), it(nm), sx > 0 ? 'start' : 'end', col);
  }
  return s;
};

// Le plan (yOz) pour les charges.
const figSymCarre = (() => {
  const ox = 160, oy = 150, b = 68;
  let s = sq(ox, oy, b, 'q');
  s += ln(ox, 22, ox, 282, SUN, '6 4') + tx(ox + 8, 34, 'plan (' + it('yOz') + ')', 'start', SUN);
  s += darr(ox - b + 14, oy - b, ox + b - 14, oy - b, SUN) + darr(ox - b + 14, oy + b, ox + b - 14, oy + b, SUN);
  s += dot(ox, oy) + tx(ox - 8, oy - 6, it('O'), 'end') + arr(ox, oy, ox, oy + 48) + tx(ox + 9, oy + 40, it('E') + '(' + it('O') + ')');
  s += tx(330, 70, 'le plan (' + it('yOz') + '), vu par la tranche, échange', 'start', SUN) + tx(330, 88, it('A') + ' et ' + it('B') + ' (même charge), ' + it('C') + ' et ' + it('D') + ' (même charge)', 'start', SUN);
  s += tx(330, 124, 'c\'est un plan de symétrie des charges');
  s += tx(330, 160, 'le plan de la feuille (' + it('xOy') + ') contient les') + tx(330, 178, 'quatre charges : plan de symétrie aussi');
  s += tx(330, 214, it('E') + '(' + it('O') + ') est dans les deux plans :') + tx(330, 232, 'il est porté par l\'axe (' + it('Oy') + ')');
  return svg(670, 295, s);
})();

// Les quatre champs électriques en O.
const figE4 = (() => {
  const ox = 170, oy = 150, b = 110, L = 60, k = Math.SQRT1_2;
  let s = sq(ox, oy, b, 'q') + ln(ox - b, oy - b, ox + b, oy + b, C, '2 5') + ln(ox + b, oy - b, ox - b, oy + b, C, '2 5');
  s += dot(ox, oy) + tx(ox, oy - 12, it('O'), 'middle');
  s += arr(ox, oy, ox - L * k, oy + L * k) + tx(ox - L * k - 8, oy + L * k - 2, it('E') + sb('A') + ', ' + it('E') + sb('C'), 'end');
  s += arr(ox, oy, ox + L * k, oy + L * k) + tx(ox + L * k + 8, oy + L * k - 2, it('E') + sb('B') + ', ' + it('E') + sb('D'), 'start');
  s += arr(ox, oy, ox, oy + 92, SUN) + tx(ox + 9, oy + 88, it('E') + '(' + it('O') + ')', 'start', SUN);
  s += tx(360, 60, it('E') + sb('A') + ' fuit ' + it('A') + ' (charge +) : vers ' + it('C'), 'start', ACC);
  s += tx(360, 82, it('E') + sb('C') + ' va vers ' + it('C') + ' (charge −) : vers ' + it('C'), 'start', SUN);
  s += tx(360, 118, it('E') + sb('B') + ' fuit ' + it('B') + ' (charge +) : vers ' + it('D'), 'start', ACC);
  s += tx(360, 140, it('E') + sb('D') + ' va vers ' + it('D') + ' (charge −) : vers ' + it('D'), 'start', SUN);
  s += tx(360, 180, 'quatre flèches de même longueur,') + tx(360, 198, 'à 45° de l\'axe (' + it('Oy') + ')');
  s += tx(360, 234, 'gauche et droite se compensent,') + tx(360, 252, 'les quatre parts vers le bas s\'ajoutent');
  s += triad(610, 296);
  return svg(670, 316, s);
})();

// Le champ d'un seul fil en O.
const figB1 = (() => {
  const ox = 150, oy = 196, ax = 222, ay = 124, r = Math.hypot(ax - ox, ay - oy), k = Math.SQRT1_2;
  let s = circ(ax, ay, r, ACC, '6 4') + head(ax - 2, ay - r, Math.PI, ACC);
  s += cOut(ax, ay, ACC) + tx(ax + 12, ay - 8, it('A'), 'start', ACC);
  s += ln(ax, ay, ox, oy, C, '2 5') + dot(ox, oy) + tx(ox - 10, oy + 18, it('O'), 'end');
  s += arr(ox, oy, ox + 62 * k, oy + 62 * k, SUN) + tx(ox + 62 * k + 6, oy + 62 * k + 14, it('B') + sb('A'), 'start', SUN);
  const m = 11; s += path(`M${n1(ox + m * k)} ${n1(oy - m * k)} L${n1(ox + 2 * m * k)} ${n1(oy)} L${n1(ox + m * k)} ${n1(oy + m * k)}`);
  s += tx(ax - 22, ay + 54, it('b') + '√2', 'start');
  s += tx(380, 42, 'fil ' + it('A') + ' : courant vers toi', 'start', ACC) + tx(380, 66, 'ligne de champ : cercle centré', 'start', ACC) + tx(380, 84, 'sur le fil, passant par ' + it('O'), 'start', ACC);
  s += tx(380, 114, 'sens : pouce de la main droite') + tx(380, 132, 'le long du courant (vers toi),') + tx(380, 150, 'les doigts tournent dans le') + tx(380, 168, 'sens inverse des aiguilles');
  s += tx(380, 204, 'en ' + it('O') + ' : ' + it('B') + sb('A') + ' est tangent au cercle,', 'start', SUN) + tx(380, 222, 'donc perpendiculaire à ' + it('AO'), 'start', SUN);
  s += triad(620, 280);
  return svg(670, 300, s);
})();

// Les quatre champs magnétiques en O.
const figB4 = (() => {
  const ox = 170, oy = 150, b = 110, L = 60, k = Math.SQRT1_2;
  let s = sq(ox, oy, b, 'i') + ln(ox - b, oy - b, ox + b, oy + b, C, '2 5') + ln(ox + b, oy - b, ox - b, oy + b, C, '2 5');
  s += dot(ox, oy) + tx(ox - 12, oy + 4, it('O'), 'end');
  s += arr(ox, oy, ox + L * k, oy + L * k) + tx(ox + L * k + 12, oy + L * k - 6, it('B') + sb('A') + ', ' + it('B') + sb('C'), 'start');
  s += arr(ox, oy, ox + L * k, oy - L * k) + tx(ox + L * k + 12, oy - L * k + 16, it('B') + sb('B') + ', ' + it('B') + sb('D'), 'start');
  s += arr(ox, oy, ox + 96, oy, SUN) + tx(ox + 102, oy + 4, it('B') + '(' + it('O') + ')', 'start', SUN);
  s += tx(390, 60, it('B') + sb('A') + ' : perpendiculaire à ' + it('AO') + ',', 'start', ACC) + tx(390, 78, 'sens inverse des aiguilles autour de ' + it('A'), 'start', ACC);
  s += tx(390, 110, it('B') + sb('C') + ' : perpendiculaire à ' + it('CO') + ',', 'start', SUN) + tx(390, 128, 'sens des aiguilles autour de ' + it('C'), 'start', SUN);
  s += tx(390, 160, 'les deux pointent vers le bas à droite');
  s += tx(390, 196, 'de même, ' + it('B') + sb('B') + ' et ' + it('B') + sb('D')) + tx(390, 214, 'pointent vers le haut à droite');
  s += tx(390, 250, 'haut et bas se compensent,') + tx(390, 268, 'les quatre parts vers la droite s\'ajoutent');
  s += triad(345, 304);
  return svg(680, 324, s);
})();

// Le cinquième fil.
const figF5 = (() => {
  const ox = 160, oy = 150, b = 80;
  let s = sq(ox, oy, b, 'i');
  s += cOut(ox, oy, C, 8) + tx(ox - 14, oy + 20, it('I') + '\'', 'end');
  s += arr(ox + 8, oy, ox + 66, oy) + tx(ox + 40, oy + 20, it('B') + '(' + it('O') + ')', 'middle');
  s += arr(ox, oy - 8, ox, oy - 62, SUN) + tx(ox + 9, oy - 48, it('F'), 'start', SUN);
  s += tx(350, 60, it('ℓ') + ' : selon +' + it('z') + ', vers toi (sens de ' + it('I') + '\')');
  s += tx(350, 90, it('B') + '(' + it('O') + ') : selon +' + it('x') + ', champ des quatre autres fils');
  s += tx(350, 120, it('F') + ' = ' + it('I') + '\' ' + it('ℓ') + ' ∧ ' + it('B') + ' : selon +' + it('y'), 'start', SUN);
  s += tx(350, 164, 'vers ' + it('A') + ' et ' + it('B') + ' : courants de même sens,', 'start', ACC) + tx(350, 182, 'attraction', 'start', ACC);
  s += tx(350, 212, 'loin de ' + it('C') + ' et ' + it('D') + ' : sens contraires,', 'start', SUN) + tx(350, 230, 'répulsion', 'start', SUN);
  s += triad(620, 285);
  return svg(670, 300, s);
})();


return {
  'em-partiel3': {
    // ================================================================= Exercice 1
    '0.0': [
      { t: String.raw`L'unité de la densité volumique`, b: [
        { p: String.raw`Rappel de cours : une densité volumique de charge est une charge par unité de volume, $dq = \rho\,d\tau$. Une charge est en coulombs, un volume en mètres cubes.` },
        { f: String.raw`[\rho_0] = \frac{\mathrm{C}}{\mathrm{m^3}} = \mathrm{C\cdot m^{-3}}` },
      ] },
      { t: String.raw`La charge d'une hauteur h : densité uniforme, donc un simple produit`, b: [
        { p: String.raw`La charge est $Q_h = \iiint \rho\,d\tau$. Ici $\rho = \rho_0$ est la même partout : elle sort de l'intégrale, et il reste le volume du morceau de cylindre.` },
        { f: String.raw`Q_h = \rho_0\iiint d\tau = \rho_0\times\underbrace{\pi R^2}_{\text{aire de la base}}\times\underbrace{h}_{\text{hauteur}}` },
        { p: String.raw`Si tu veux poser l'intégrale en cylindriques ($d\tau = r\,dr\,d\theta\,dz$), tu retrouves la même chose : $\int_0^R r\,dr = \frac{R^2}{2}$, $\int_0^{2\pi} d\theta = 2\pi$, $\int_0^h dz = h$.` },
      ] },
      { t: String.raw`La charge par unité de longueur`, b: [
        { p: String.raw`$\lambda$ est la charge portée par un mètre de cylindre : tu divises la charge de la hauteur $h$ par $h$.` },
        { f: String.raw`\lambda = \frac{Q_h}{h} = \frac{\rho_0\,\pi R^2\,h}{h} = \rho_0\,\pi R^2` },
        { p: String.raw`Contrôle des unités : $\mathrm{C\cdot m^{-3}}\times\mathrm{m^2} = \mathrm{C\cdot m^{-1}}$. C'est bien une charge par mètre. Garde cette relation : elle sert dans toute la suite pour remplacer $\rho_0 R^2$ par $\dfrac{\lambda}{\pi}$.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Symétries : la direction du champ`, b: [
        { p: String.raw`Rappel de cours : si un plan de symétrie des charges passe par $M$, alors $\vec E(M)$ est contenu dans ce plan. Avec deux plans, le champ est sur leur droite commune.` },
        { svg: figSymCyl, cap: String.raw`Les deux plans de symétrie passant par $M$. À gauche le cylindre vu de face, à droite vu de côté.` },
        { list: [
          String.raw`$\Pi_1$, le plan qui contient l'axe $(Oz)$ et $M$ : il coupe le cylindre en deux moitiés identiques.`,
          String.raw`$\Pi_2$, le plan perpendiculaire à l'axe passant par $M$ : le cylindre est infini, il y a autant de charges au-dessus qu'en dessous.`,
        ] },
        { p: String.raw`$\vec E(M)$ est dans $\Pi_1$ et dans $\Pi_2$. Leur intersection est la droite qui part de l'axe et passe par $M$ : c'est la direction de $\vec u_r$. Le champ n'a pas de composante selon $\vec u_\theta$ ni selon $\vec u_z$.` },
      ] },
      { t: String.raw`Invariances : la variable dont dépend la norme`, b: [
        { p: String.raw`Rappel de cours : si la distribution ne change pas quand on fait varier une coordonnée, le champ ne dépend pas de cette coordonnée.` },
        { list: [
          String.raw`Tu fais glisser le cylindre le long de $z$ : rien ne change (il est infini). Pas de dépendance en $z$.`,
          String.raw`Tu le fais tourner autour de son axe : rien ne change. Pas de dépendance en $\theta$.`,
        ] },
        { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
      ] },
      { t: String.raw`Le choix de la surface de Gauss et le flux`, b: [
        { p: String.raw`Tu veux une surface fermée passant par $M$ où le flux se calcule sans intégrale : là où le champ traverse, il doit être perpendiculaire à la surface et de norme constante. Avec $\vec E = E(r)\,\vec u_r$, c'est un cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$, fermé par deux disques.` },
        { svg: figGaussCyl, cap: String.raw`La surface de Gauss (en pointillés jaunes) vue de côté. Sur la surface latérale $\vec E$ et $d\vec S$ sont parallèles ; sur les disques ils sont perpendiculaires.` },
        { list: [
          String.raw`Surface latérale : $d\vec S = dS\,\vec u_r$, donc $\vec E\cdot d\vec S = E(r)\,dS$, et $E(r)$ est le même partout. Flux : $E(r)\times 2\pi r\,h$.`,
          String.raw`Deux disques : $d\vec S = \pm dS\,\vec u_z$ et $\vec u_r\cdot\vec u_z = 0$. Flux nul.`,
        ] },
        { f: String.raw`\Phi = \oiint \vec E\cdot d\vec S = E(r)\times 2\pi r\,h` },
        { warn: String.raw`La hauteur $h$ est arbitraire : elle disparaîtra du résultat. Si elle reste dans ton champ final, il y a une erreur.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`Le théorème de Gauss et ce qu'il reste à trouver`, b: [
        { p: String.raw`Rappel de cours : le flux de $\vec E$ sortant d'une surface fermée vaut la charge intérieure divisée par $\varepsilon_0$. Le flux est déjà calculé à la question précédente.` },
        { f: String.raw`E(r)\times 2\pi r\,h = \frac{Q_{\text{int}}}{\varepsilon_0}` },
        { p: String.raw`Tout le travail est dans $Q_{\text{int}}$ : la charge enfermée dans le cylindre de Gauss. Elle change selon que $M$ est dedans ou dehors.` },
        { svg: figGaussCas, cap: String.raw`Le cylindre de Gauss (pointillés) vu de face dans les deux cas. Seule la charge située à l'intérieur des pointillés compte.` },
      ] },
      { t: String.raw`À l'intérieur : la charge enfermée dépend de r`, b: [
        { p: String.raw`Pour $r \le R$, le cylindre de Gauss est entièrement dans la matière chargée. Il enferme la charge d'un cylindre de rayon $r$ (et non $R$) et de hauteur $h$ :` },
        { f: String.raw`Q_{\text{int}} = \rho_0\times\pi r^2 h` },
        { p: String.raw`Tu remplaces dans le théorème, puis tu isoles $E(r)$ en divisant par $2\pi r\,h$ :` },
        { f: String.raw`E(r)\times 2\pi r\,h = \frac{\rho_0\,\pi r^2 h}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{\rho_0\,\pi r^2 h}{\varepsilon_0\times 2\pi r\,h} = \frac{\rho_0\,r}{2\varepsilon_0}`, n: String.raw`$\pi$ et $h$ se simplifient, $\frac{r^2}{r} = r$.` },
      ] },
      { t: String.raw`À l'extérieur : toute la charge du cylindre, et rien de plus`, b: [
        { p: String.raw`Pour $r \ge R$, le cylindre de Gauss dépasse la matière. Entre $R$ et $r$ il n'y a que du vide : la charge enfermée s'arrête au rayon $R$.` },
        { f: String.raw`Q_{\text{int}} = \rho_0\,\pi R^2 h = \lambda\,h` },
        { f: String.raw`E(r)\times 2\pi r\,h = \frac{\rho_0\,\pi R^2 h}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{\rho_0\,R^2}{2\varepsilon_0\,r}` },
        { p: String.raw`En fonction de $\lambda$ : tu remplaces $\rho_0 R^2$ par $\dfrac{\lambda}{\pi}$ (question 1).` },
        { f: String.raw`E(r) = \frac{\lambda}{\pi}\times\frac{1}{2\varepsilon_0\,r} = \frac{\lambda}{2\pi\varepsilon_0\,r}` },
        { p: String.raw`Tu reconnais le champ du fil infini de densité linéique $\lambda$ (TD2, exercice 7). Vu de l'extérieur, le cylindre se comporte comme si toute sa charge était sur l'axe.` },
      ] },
      { t: String.raw`La continuité en r = R`, b: [
        { p: String.raw`Tu remplaces $r$ par $R$ dans chacune des deux expressions :` },
        { f: String.raw`\text{intérieur : } \frac{\rho_0\,R}{2\varepsilon_0} \qquad\qquad \text{extérieur : } \frac{\rho_0\,R^2}{2\varepsilon_0\,R} = \frac{\rho_0\,R}{2\varepsilon_0}` },
        { p: String.raw`Même valeur : le champ est continu. C'est toujours le cas quand la charge est répartie en volume. Un saut de champ n'apparaît que si on traverse une surface chargée (densité $\sigma$).` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`Utilise la forme en $\lambda$, puisque c'est $\lambda$ qui est donnée. Astuce : $\dfrac{1}{2\pi\varepsilon_0} = 2\times\dfrac{1}{4\pi\varepsilon_0} = 2\times 9\cdot 10^{9} = 18\cdot 10^{9}$.` },
        { f: String.raw`E(R) = 18\cdot 10^{9}\times\frac{\lambda}{R} = 18\cdot 10^{9}\times\frac{5\cdot 10^{-9}}{2\cdot 10^{-2}}` },
        { p: String.raw`Les nombres d'un côté, les puissances de dix de l'autre :` },
        { f: String.raw`\frac{18\times 5}{2} = 45 \qquad\qquad \frac{10^{9}\times 10^{-9}}{10^{-2}} = 10^{2} \qquad\Longrightarrow\qquad E(R) = 45\cdot 10^{2} = 4{,}5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
        { warn: String.raw`Convertis d'abord : $R = 2\ \mathrm{cm} = 2\cdot 10^{-2}\ \mathrm{m}$ et $\lambda = 5\ \mathrm{nC\cdot m^{-1}} = 5\cdot 10^{-9}\ \mathrm{C\cdot m^{-1}}$.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Le lien entre champ et potentiel`, b: [
        { p: String.raw`Rappel de cours : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Ici $V$ ne dépend que de $r$ et $\vec E = E(r)\,\vec u_r$ : seule la composante radiale du gradient compte.` },
        { f: String.raw`E(r) = -\frac{dV}{dr} \quad\Longleftrightarrow\quad dV = -E(r)\,dr` },
        { p: String.raw`Pour trouver $V$, tu intègres $-E$ en partant d'un point où $V$ est connu. L'énoncé le donne : $V = 0$ sur l'axe, en $r = 0$. Tu commences donc par l'intérieur.` },
      ] },
      { t: String.raw`À l'intérieur : intégrer depuis l'axe`, b: [
        { p: String.raw`Tu intègres $dV = -E\,dr$ entre $0$ et $r$, avec le champ intérieur $E = \dfrac{\rho_0\,r'}{2\varepsilon_0}$ (la variable d'intégration est notée $r'$ pour ne pas la confondre avec la borne) :` },
        { f: String.raw`V(r) - \underbrace{V(0)}_{=\,0} = -\int_0^r \frac{\rho_0\,r'}{2\varepsilon_0}\,dr' = -\frac{\rho_0}{2\varepsilon_0}\left[\frac{r'^2}{2}\right]_0^r` },
        { f: String.raw`V(r) = -\frac{\rho_0\,r^2}{4\varepsilon_0} \qquad (r \le R)` },
      ] },
      { t: String.raw`La valeur à la surface`, b: [
        { p: String.raw`Tu remplaces $r$ par $R$, puis $\rho_0 R^2$ par $\dfrac{\lambda}{\pi}$ :` },
        { f: String.raw`V(R) = -\frac{\rho_0 R^2}{4\varepsilon_0} = -\frac{\lambda}{\pi}\times\frac{1}{4\varepsilon_0} = -\frac{\lambda}{4\pi\varepsilon_0}` },
        { p: String.raw`Application numérique avec $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ :` },
        { f: String.raw`V(R) = -9\cdot 10^{9}\times 5\cdot 10^{-9} = -45\times 10^{0} = -45\ \mathrm{V}` },
        { p: String.raw`Le rayon $R$ a disparu : cette différence de potentiel entre l'axe et la surface ne dépend que de $\lambda$.` },
      ] },
      { t: String.raw`À l'extérieur : repartir de la surface`, b: [
        { p: String.raw`Le potentiel est continu : à l'extérieur, tu pars de $r = R$ où tu connais maintenant $V(R)$, et tu intègres le champ extérieur $E = \dfrac{\rho_0 R^2}{2\varepsilon_0\,r'}$ entre $R$ et $r$.` },
        { f: String.raw`V(r) - V(R) = -\int_R^r \frac{\rho_0 R^2}{2\varepsilon_0\,r'}\,dr' = -\frac{\rho_0 R^2}{2\varepsilon_0}\Big[\ln r'\Big]_R^r = -\frac{\rho_0 R^2}{2\varepsilon_0}\,\ln\frac{r}{R}` },
        { p: String.raw`Tu ajoutes $V(R) = -\dfrac{\rho_0 R^2}{4\varepsilon_0}$ et tu mets $-\dfrac{\rho_0 R^2}{4\varepsilon_0}$ en facteur (le deuxième terme vaut deux fois ce facteur fois le logarithme) :` },
        { f: String.raw`V(r) = -\frac{\rho_0 R^2}{4\varepsilon_0} - \frac{\rho_0 R^2}{2\varepsilon_0}\,\ln\frac{r}{R} = -\frac{\rho_0 R^2}{4\varepsilon_0}\left(1 + 2\ln\frac{r}{R}\right) \qquad (r \ge R)` },
        { p: String.raw`Contrôle : en $r = R$, $\ln 1 = 0$ et tu retrouves bien $V(R)$.` },
      ] },
      { t: String.raw`Pourquoi pas V = 0 à l'infini`, b: [
        { svg: figVplot, cap: String.raw`Allure de $V(r)$ : une parabole à l'intérieur, un logarithme à l'extérieur, raccordés sans saut en $r = R$.` },
        { p: String.raw`Quand $r$ tend vers l'infini, $\ln\dfrac{r}{R}$ tend vers l'infini : $V$ tend vers $-\infty$. Il n'a pas de limite finie, donc tu ne peux pas décider qu'il vaut $0$ là-bas.` },
        { p: String.raw`La cause est le modèle : un cylindre infini porte une charge totale infinie. On fixe alors la référence à distance finie (ici sur l'axe), comme pour le fil infini du TD3 où l'on posait $V(R_0) = V_0$.` },
        { warn: String.raw`Contrôle de signe : $\vec E$ pointe vers les potentiels décroissants. Ici le champ s'éloigne de l'axe ($\rho_0 \gt 0$), donc $V$ doit diminuer quand $r$ augmente. C'est bien ce que montre la courbe.` },
      ] },
    ],
    '0.4': [
      { t: String.raw`Le sens du départ : la force sur une charge négative`, b: [
        { p: String.raw`Rappel de cours : une charge $q$ placée dans un champ subit $\vec F = q\,\vec E$. Pour l'électron, $q = -e$ : la force est opposée au champ.` },
        { svg: figElec, cap: String.raw`À la surface, le champ est selon $+\vec u_r$ (il fuit les charges positives). La force sur l'électron est selon $-\vec u_r$.` },
        { f: String.raw`\vec F = -e\,E(R)\,\vec u_r` },
        { p: String.raw`L'électron part vers l'axe : il est attiré par le cylindre chargé positivement.` },
      ] },
      { t: String.raw`L'outil : la conservation de l'énergie`, b: [
        { p: String.raw`Rappel de cours : la force électrostatique est conservative, elle dérive de l'énergie potentielle $E_P = q\,V$. Sans autre force, $E_c + E_P$ garde la même valeur du départ à l'arrivée.` },
        { f: String.raw`\underbrace{E_c(R)}_{=\,0\ \text{(lâché sans vitesse)}} + (-e)\,V(R) = E_c(\text{axe}) + (-e)\,\underbrace{V(0)}_{=\,0}` },
        { p: String.raw`Pas besoin de connaître le champ ni la trajectoire : seules les valeurs de $V$ au départ et à l'arrivée comptent.` },
      ] },
      { t: String.raw`Le calcul, avec les deux signes`, b: [
        { f: String.raw`E_c(\text{axe}) = -e\,V(R) = -e\times(-45\ \mathrm{V}) = +e\times 45\ \mathrm{V}` },
        { f: String.raw`E_c = 1{,}6\cdot 10^{-19}\times 45 = 72\cdot 10^{-19} = 7{,}2\cdot 10^{-18}\ \mathrm{J}`, n: String.raw`$1{,}6\times 45 = 1{,}6\times 40 + 1{,}6\times 5 = 64 + 8 = 72$.` },
        { p: String.raw`Contrôle : une énergie cinétique est positive, et l'électron accélère bien puisque la force le pousse dans le sens de son mouvement. En électronvolts c'est immédiat : une charge $e$ qui traverse $45\ \mathrm{V}$ gagne $45\ \mathrm{eV}$.` },
      ] },
    ],
    // ================================================================= Exercice 2
    '1.0': [
      { t: String.raw`Ce que veut dire « conducteur en équilibre »`, b: [
        { p: String.raw`Rappel de cours : dans un conducteur, des charges sont libres de bouger. À l'équilibre elles ne bougent plus, donc aucune force ne s'exerce sur elles : $\vec E = \vec 0$ dans tout le métal.` },
        { p: String.raw`Conséquences du cours : le potentiel est le même dans tout le conducteur, la densité volumique de charge y est nulle, et toute la charge se place en surface.` },
        { svg: figChargesSph, cap: String.raw`Les charges du condensateur : $+Q$ à la surface de $A$, $-Q$ sur la face intérieure de $B$ (influence totale).` },
      ] },
      { t: String.raw`Les densités surfaciques : une charge divisée par une aire`, b: [
        { p: String.raw`Tout est à symétrie sphérique : la charge se répartit uniformément. Une densité surfacique uniforme est la charge divisée par l'aire qui la porte. L'aire d'une sphère de rayon $R$ est $4\pi R^2$.` },
        { f: String.raw`\sigma_A = \frac{+Q}{4\pi R_A^2} \qquad\qquad \sigma_B = \frac{-Q}{4\pi R_B^2}` },
        { p: String.raw`Contrôle : $\sigma_A$ est positive, $\sigma_B$ négative, en $\mathrm{C\cdot m^{-2}}$. Les charges sont opposées mais pas les densités : la sphère $B$ est plus grande, la même charge y est plus étalée.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`La surface de Gauss et le flux`, b: [
        { p: String.raw`L'énoncé donne $\vec E = E(r)\,\vec u_r$. La surface où ce champ est perpendiculaire et de norme constante est la sphère de centre $O$ et de rayon $r$. Sa normale sortante est $\vec u_r$.` },
        { f: String.raw`\Phi = \oiint \vec E\cdot d\vec S = E(r)\oiint dS = E(r)\times 4\pi r^2` },
        { p: String.raw`Théorème de Gauss : $E(r)\times 4\pi r^2 = \dfrac{Q_{\text{int}}}{\varepsilon_0}$. Il reste à compter la charge enfermée, zone par zone.` },
        { svg: figGaussSph, cap: String.raw`Trois sphères de Gauss, une par zone. Ce qui compte est la charge située à l'intérieur de chacune.` },
      ] },
      { t: String.raw`Entre les armatures`, b: [
        { p: String.raw`Pour $R_A \lt r \lt R_B$ (sphère 1), la sphère de Gauss enferme toute l'armature $A$ et rien d'autre. La charge $-Q$ de $B$ est plus loin, à l'extérieur.` },
        { f: String.raw`Q_{\text{int}} = +Q \quad\Longrightarrow\quad E(r)\times 4\pi r^2 = \frac{Q}{\varepsilon_0}` },
        { p: String.raw`Tu divises par $4\pi r^2$ :` },
        { f: String.raw`\vec E = \frac{Q}{4\pi\varepsilon_0\,r^2}\,\vec u_r \qquad (R_A \lt r \lt R_B)` },
        { p: String.raw`C'est le champ d'une charge ponctuelle $Q$ placée en $O$. Il est dirigé de $A$ (positive) vers $B$ (négative).` },
      ] },
      { t: String.raw`Dans le métal de B et à l'extérieur`, b: [
        { p: String.raw`Dans le métal de $B$ (sphère 2) : c'est un conducteur en équilibre, donc $E = 0$ directement. Gauss le confirme : la sphère enferme $+Q$ (sur $A$) et $-Q$ (face intérieure de $B$).` },
        { f: String.raw`Q_{\text{int}} = +Q - Q = 0 \quad\Longrightarrow\quad E(r)\times 4\pi r^2 = 0 \quad\Longrightarrow\quad E = 0` },
        { p: String.raw`À l'extérieur (sphère 3) : la face extérieure de $B$ n'est pas chargée, la charge enfermée est toujours $+Q - Q = 0$. Le champ est nul aussi.` },
        { p: String.raw`Bilan : le champ n'existe qu'entre les deux armatures. C'est la définition d'un condensateur : deux conducteurs en influence totale, avec un champ confiné entre eux.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`L'outil : la circulation du champ`, b: [
        { p: String.raw`Rappel de cours : la différence de potentiel entre deux points est la circulation du champ de l'un à l'autre, $V_A - V_B = \displaystyle\int_A^B \vec E\cdot d\vec l$. Cela vient de $dV = -\vec E\cdot d\vec l$.` },
        { svg: figCircSph, cap: String.raw`Le chemin le plus simple suit un rayon : $d\vec l$ et $\vec E$ sont tous deux selon $\vec u_r$.` },
        { p: String.raw`Sur ce chemin, $\vec E\cdot d\vec l = E(r)\,\vec u_r\cdot dr\,\vec u_r = E(r)\,dr$, et $r$ va de $R_A$ à $R_B$.` },
      ] },
      { t: String.raw`L'intégrale, ligne par ligne`, b: [
        { f: String.raw`U = V_A - V_B = \int_{R_A}^{R_B} \frac{Q}{4\pi\varepsilon_0\,r^2}\,dr = \frac{Q}{4\pi\varepsilon_0}\int_{R_A}^{R_B}\frac{dr}{r^2}` },
        { p: String.raw`Une primitive de $\dfrac{1}{r^2}$ est $-\dfrac{1}{r}$ :` },
        { f: String.raw`\int_{R_A}^{R_B}\frac{dr}{r^2} = \left[-\frac1r\right]_{R_A}^{R_B} = -\frac{1}{R_B} + \frac{1}{R_A} = \frac{1}{R_A} - \frac{1}{R_B}` },
        { f: String.raw`U = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{R_A} - \frac{1}{R_B}\right)` },
        { p: String.raw`Contrôle : $R_A \lt R_B$ donc $\dfrac{1}{R_A} \gt \dfrac{1}{R_B}$, la tension est positive. Normal : l'armature positive est au potentiel le plus haut.` },
      ] },
      { t: String.raw`Réduire au même dénominateur, puis la capacité`, b: [
        { f: String.raw`\frac{1}{R_A} - \frac{1}{R_B} = \frac{R_B}{R_A R_B} - \frac{R_A}{R_A R_B} = \frac{R_B - R_A}{R_A R_B} \quad\Longrightarrow\quad U = \frac{Q\,(R_B - R_A)}{4\pi\varepsilon_0\,R_A R_B}` },
        { p: String.raw`Rappel de cours : la capacité est le rapport entre la charge de l'armature positive et la tension, $C = \dfrac{Q}{U}$. Diviser par une fraction revient à multiplier par son inverse :` },
        { f: String.raw`C = \frac{Q}{U} = Q\times\frac{4\pi\varepsilon_0\,R_A R_B}{Q\,(R_B - R_A)} = \frac{4\pi\varepsilon_0\,R_A R_B}{R_B - R_A}` },
        { p: String.raw`$Q$ a disparu : la capacité ne dépend que de la géométrie. Contrôle d'unité : $\varepsilon_0$ est en $\mathrm{F\cdot m^{-1}}$ et $\dfrac{R_A R_B}{R_B - R_A}$ est une longueur, le produit est en farads.` },
        { warn: String.raw`N'écris pas $U = E\times(R_B - R_A)$ : cette formule est réservée au champ uniforme du condensateur plan. Ici $E$ varie en $\dfrac{1}{r^2}$, il faut intégrer.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`La capacité : d'abord la longueur, puis la constante`, b: [
        { p: String.raw`Convertis en mètres : $R_A = 6\cdot 10^{-2}\ \mathrm{m}$, $R_B = 18\cdot 10^{-2}\ \mathrm{m}$, $R_B - R_A = 12\cdot 10^{-2}\ \mathrm{m}$.` },
        { f: String.raw`\frac{R_A R_B}{R_B - R_A} = \frac{6\cdot 10^{-2}\times 18\cdot 10^{-2}}{12\cdot 10^{-2}} = \frac{6\times 18}{12}\cdot 10^{-2} = 9\cdot 10^{-2}\ \mathrm{m}`, n: String.raw`$\frac{6\times 18}{12} = \frac{18}{2} = 9$.` },
        { p: String.raw`Ensuite $4\pi\varepsilon_0 = \dfrac{1}{9\cdot 10^{9}}$, puisque $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ :` },
        { f: String.raw`C = \frac{9\cdot 10^{-2}}{9\cdot 10^{9}} = 10^{-2-9} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
      ] },
      { t: String.raw`La charge`, b: [
        { f: String.raw`Q = C\,U = 10^{-11}\times 400 = 4\cdot 10^{2}\cdot 10^{-11} = 4\cdot 10^{-9}\ \mathrm{C} = 4\ \mathrm{nC}` },
        { p: String.raw`Ordre de grandeur habituel : des picofarads et des nanocoulombs pour un objet de quelques centimètres.` },
      ] },
      { t: String.raw`Le champ à la surface de A`, b: [
        { p: String.raw`Tu prends le champ entre les armatures en $r = R_A$, avec $R_A^2 = (6\cdot 10^{-2})^2 = 36\cdot 10^{-4}\ \mathrm{m^2}$ :` },
        { f: String.raw`E(R_A) = \frac{1}{4\pi\varepsilon_0}\times\frac{Q}{R_A^2} = \frac{9\cdot 10^{9}\times 4\cdot 10^{-9}}{36\cdot 10^{-4}} = \frac{36}{36\cdot 10^{-4}} = 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Sur $B$, le rayon est trois fois plus grand, donc le champ est $3^2 = 9$ fois plus faible : environ $1{,}1\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$.` },
      ] },
      { t: String.raw`L'énergie emmagasinée`, b: [
        { p: String.raw`Rappel de cours : $W = \dfrac12\,C\,U^2 = \dfrac12\,Q\,U = \dfrac{Q^2}{2C}$. Prends la forme la plus simple à calculer, ici $\dfrac12\,Q\,U$.` },
        { f: String.raw`W = \frac12\times 4\cdot 10^{-9}\times 400 = 2\cdot 10^{-9}\times 4\cdot 10^{2} = 8\cdot 10^{-7}\ \mathrm{J} = 0{,}8\ \mathrm{\mu J}` },
        { p: String.raw`Contrôle avec l'autre forme : $\dfrac12\times 10^{-11}\times 400^2 = \dfrac12\times 10^{-11}\times 16\cdot 10^{4} = 8\cdot 10^{-7}\ \mathrm{J}$. Même valeur.` },
      ] },
      { t: String.raw`La vérification du théorème de Coulomb`, b: [
        { p: String.raw`Rappel de cours (théorème de Coulomb) : juste à l'extérieur d'un conducteur en équilibre, le champ est perpendiculaire à la surface et vaut $\dfrac{\sigma}{\varepsilon_0}$.` },
        { p: String.raw`Tu pars de $\sigma_A = \dfrac{Q}{4\pi R_A^2}$ (première question) et tu divises par $\varepsilon_0$ :` },
        { f: String.raw`\frac{\sigma_A}{\varepsilon_0} = \frac{Q}{4\pi R_A^2}\times\frac{1}{\varepsilon_0} = \frac{Q}{4\pi\varepsilon_0\,R_A^2} = E(R_A)` },
        { p: String.raw`C'est exactement le champ de Gauss pris en $r = R_A$ : les deux méthodes sont d'accord. La vérification est littérale, aucun calcul numérique n'est nécessaire.` },
      ] },
    ],
    '1.4': [
      { t: String.raw`Où faire l'approximation, et où ne pas la faire`, b: [
        { p: String.raw`Tu pars de la capacité exacte et tu remplaces $R_B$ par $R_A + d$ :` },
        { f: String.raw`C = \frac{4\pi\varepsilon_0\,R_A R_B}{R_B - R_A} = \frac{4\pi\varepsilon_0\,R_A\,(R_A + d)}{d}` },
        { p: String.raw`Au dénominateur, $R_B - R_A = d$ exactement : rien à approcher. Au numérateur, $R_A + d \approx R_A$ puisque $d$ est très petit devant $R_A$ :` },
        { f: String.raw`C \approx \frac{4\pi\varepsilon_0\,R_A^2}{d}` },
        { warn: String.raw`Si tu écris $R_B \approx R_A$ dans la différence, tu obtiens $R_B - R_A = 0$ et une capacité infinie. On ne néglige jamais un petit terme dans une différence où les grands termes s'annulent.` },
      ] },
      { t: String.raw`Reconnaître le condensateur plan`, b: [
        { p: String.raw`$4\pi R_A^2$ est l'aire $S$ de la sphère $A$ :` },
        { f: String.raw`C \approx \frac{\varepsilon_0\times 4\pi R_A^2}{d} = \frac{\varepsilon_0\,S}{d}` },
        { svg: figMince, cap: String.raw`Quand l'écart $d$ est très petit devant le rayon, un petit morceau du condensateur ressemble à deux plans parallèles.` },
        { p: String.raw`C'est la capacité du condensateur plan (TD4, exercice 2) de surface $S$ et d'épaisseur $d$. Le champ entre les armatures est alors presque uniforme : $r$ varie très peu entre $R_A$ et $R_A + d$.` },
      ] },
      { t: String.raw`L'application numérique`, b: [
        { p: String.raw`Écris $4\pi\varepsilon_0 = \dfrac{1}{9\cdot 10^{9}}$, avec $R_A^2 = 36\cdot 10^{-4}\ \mathrm{m^2}$ et $d = 10^{-3}\ \mathrm{m}$ :` },
        { f: String.raw`C \approx \frac{R_A^2}{9\cdot 10^{9}\times d} = \frac{36\cdot 10^{-4}}{9\cdot 10^{9}\times 10^{-3}} = \frac{36}{9}\times\frac{10^{-4}}{10^{6}} = 4\cdot 10^{-10}\ \mathrm{F} = 400\ \mathrm{pF}` },
        { p: String.raw`Contrôle : en rapprochant les armatures, la capacité est passée de $10\ \mathrm{pF}$ à $400\ \mathrm{pF}$. Plus l'écart est faible, plus la capacité est grande, comme pour le condensateur plan.` },
      ] },
    ],
    // ================================================================= Exercice 3
    '2.0': [
      { t: String.raw`La règle de symétrie pour B : l'inverse de celle de E`, b: [
        { p: String.raw`Rappel de cours : $\vec B$ est un pseudo-vecteur. En un point d'un plan de symétrie des courants, $\vec B$ est perpendiculaire à ce plan. En un point d'un plan d'antisymétrie, $\vec B$ est contenu dans ce plan.` },
        { p: String.raw`Un seul plan de symétrie passant par $M$ suffit donc à donner la direction de $\vec B(M)$ : c'est la perpendiculaire à ce plan.` },
      ] },
      { t: String.raw`Trouver le plan de symétrie des courants`, b: [
        { svg: figSymSol, cap: String.raw`Le solénoïde coupé par le plan $(xOz)$. Le plan $\Pi$ est vu par la tranche (trait jaune).` },
        { p: String.raw`Le solénoïde est infini et formé de spires circulaires identiques, toutes parallèles à $\Pi$. Si tu échanges ce qui est à gauche de $\Pi$ et ce qui est à droite, chaque spire retombe sur une spire identique, avec un courant qui tourne dans le même sens. $\Pi$ est un plan de symétrie des courants.` },
        { p: String.raw`$\vec B(M)$ est perpendiculaire à $\Pi$. La perpendiculaire à un plan perpendiculaire à l'axe, c'est l'axe lui-même : $\vec B$ est porté par $\vec e_z$.` },
      ] },
      { t: String.raw`Contrôle avec un plan d'antisymétrie`, b: [
        { p: String.raw`Le plan qui contient l'axe et $M$ coupe chaque spire en deux. La symétrie par rapport à ce plan renvoie le courant d'une demi-spire sur l'autre moitié, mais dans le sens opposé au courant qui y circule réellement : c'est un plan d'antisymétrie.` },
        { p: String.raw`$\vec B(M)$ doit donc être contenu dans ce plan. Un vecteur selon $\vec e_z$ l'est bien : les deux arguments sont d'accord.` },
        { warn: String.raw`Ne recopie pas le raisonnement de $\vec E$. Pour le cylindre chargé de l'exercice 1, les deux mêmes plans donnaient un champ selon $\vec u_r$. Ici, avec des courants, ils donnent un champ selon $\vec e_z$.` },
      ] },
      { t: String.raw`Invariances : la variable`, b: [
        { list: [
          String.raw`Translation le long de $z$ : le solénoïde infini est inchangé. Pas de dépendance en $z$.`,
          String.raw`Rotation autour de l'axe : inchangé aussi. Pas de dépendance en $\theta$.`,
        ] },
        { f: String.raw`\vec B(M) = B(r)\,\vec e_z` },
        { p: String.raw`À ce stade $B$ pourrait dépendre de $r$. C'est le théorème d'Ampère qui montrera qu'il n'en dépend pas.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Le théorème d'Ampère et le contour`, b: [
        { p: String.raw`Rappel de cours : la circulation de $\vec B$ sur un contour fermé orienté vaut $\mu_0$ fois le courant qui traverse la surface du contour, compté avec un signe.` },
        { f: String.raw`\oint_C \vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}` },
        { p: String.raw`Le contour est imposé : le rectangle $ABCD$, à cheval sur la paroi. Un côté est dans le champ ($AB$), le côté opposé est dans la zone où le champ est nul ($CD$).` },
        { svg: figAmp, cap: String.raw`Le rectangle $ABCD$ et ce que vaut la circulation sur chacun de ses côtés. Seule la moitié haute du solénoïde est dessinée.` },
      ] },
      { t: String.raw`La circulation, côté par côté`, b: [
        { list: [
          String.raw`$AB$ : tu avances selon $+\vec e_z$, $d\vec l = dz\,\vec e_z$. Le champ est $B(r)\,\vec e_z$, avec le même $r$ tout le long. $\vec B\cdot d\vec l = B(r)\,dz$, et l'intégrale sur la longueur $\ell$ donne $B(r)\,\ell$.`,
          String.raw`$BC$ et $DA$ : tu avances selon $\pm\vec e_r$. À l'intérieur, $\vec e_z\cdot\vec e_r = 0$ ; à l'extérieur, le champ est nul. Circulation nulle.`,
          String.raw`$CD$ : entièrement à l'extérieur, où $\vec B = \vec 0$ (admis par l'énoncé). Circulation nulle.`,
        ] },
        { f: String.raw`\oint_{ABCD} \vec B\cdot d\vec l = B(r)\,\ell + 0 + 0 + 0 = B(r)\,\ell` },
      ] },
      { t: String.raw`Le courant enlacé et son signe`, b: [
        { p: String.raw`Le solénoïde a $n$ spires par mètre. Sur la longueur $\ell$ du rectangle, il y en a $n\,\ell$. Chacune traverse le rectangle une fois, avec le courant $I$ : au total $n\,\ell\,I$.` },
        { p: String.raw`Le signe : enroule les doigts de ta main droite dans le sens de parcours $A \to B \to C \to D$ (vers la droite en bas, puis on remonte). Ton pouce sort de la feuille, vers toi. C'est la normale au rectangle. Le courant qui traverse le rectangle sort lui aussi vers toi (points en haut de la figure) : il est compté positivement.` },
        { f: String.raw`I_{\text{enlacé}} = +\,n\,\ell\,I` },
        { warn: String.raw`Ni $I$ (une seule spire), ni $N I$ (tout le solénoïde) : seulement les spires qui passent dans le rectangle.` },
      ] },
      { t: String.raw`Conclure : le champ, et son uniformité`, b: [
        { f: String.raw`B(r)\,\ell = \mu_0\,n\,\ell\,I \quad\Longrightarrow\quad B(r) = \mu_0\,n\,I \quad\Longrightarrow\quad \vec B = \mu_0\,n\,I\,\vec e_z` },
        { p: String.raw`La longueur $\ell$ se simplifie (elle était arbitraire). Et $r$, la distance du côté $AB$ à l'axe, n'apparaît pas dans le résultat : tu aurais trouvé la même valeur en plaçant $AB$ n'importe où à l'intérieur. Le champ est uniforme dans tout le solénoïde.` },
        { p: String.raw`Contrôle du sens avec la main droite : les doigts suivent le courant dans les spires (sens de $+\vec e_\theta$), le pouce donne $\vec B$, vers $+\vec e_z$.` },
      ] },
      { t: String.raw`Le nombre de spires par mètre`, b: [
        { p: String.raw`L'énoncé écrit $L = 0{,}2\,\pi$ mètre exprès : garde $\pi$ sans le remplacer, il va se simplifier.` },
        { f: String.raw`n = \frac{N}{L} = \frac{1000}{0{,}2\,\pi} = \frac{5000}{\pi} \approx \frac{5000}{3{,}14} \approx 1{,}6\cdot 10^{3}\ \text{spires par mètre}`, n: String.raw`$\frac{1000}{0{,}2} = 5000$ ; puis $3{,}14\times 1{,}6 \approx 5{,}0$.` },
      ] },
      { t: String.raw`Le champ, à la main`, b: [
        { p: String.raw`Remplace $n$ par $\dfrac{N}{L}$ dans la formule : le $\pi$ de $\mu_0$ et celui de $L$ s'éliminent.` },
        { f: String.raw`B = \mu_0\,\frac{N}{L}\,I = \frac{4\pi\cdot 10^{-7}\times 1000\times 5}{0{,}2\,\pi} = \frac{4\times 5000}{0{,}2}\cdot 10^{-7}` },
        { f: String.raw`\frac{4\times 5000}{0{,}2} = \frac{20\,000}{0{,}2} = 100\,000 = 10^{5} \quad\Longrightarrow\quad B = 10^{5}\times 10^{-7} = 10^{-2}\ \mathrm{T} = 10\ \mathrm{mT}` },
        { p: String.raw`Ordre de grandeur : c'est environ deux cents fois le champ magnétique terrestre (quelques $10^{-5}\ \mathrm{T}$), et dix fois moins qu'un aimant permanent. Raisonnable pour une bobine.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`La force de Lorentz, sans champ électrique`, b: [
        { p: String.raw`Rappel de cours : $\vec f = q\,(\vec E + \vec v\wedge\vec B)$. Ici il n'y a pas de champ électrique, $q = -e$, $\vec v = v_0\,\vec e_x$ et $\vec B = B\,\vec e_z$.` },
        { f: String.raw`\vec f = (-e)\,(v_0\,\vec e_x)\wedge(B\,\vec e_z) = -e\,v_0\,B\,(\vec e_x\wedge\vec e_z)` },
        { p: String.raw`Tout repose maintenant sur le produit vectoriel $\vec e_x\wedge\vec e_z$.` },
      ] },
      { t: String.raw`Le sens du produit vectoriel`, b: [
        { svg: figCycle, cap: String.raw`La roue $x \to y \to z \to x$. Si les deux vecteurs se suivent dans le sens de la roue, le résultat est le troisième avec un signe plus. À contresens, signe moins.` },
        { p: String.raw`De $x$ à $z$, tu tournes à contresens de la roue : $\vec e_x\wedge\vec e_z = -\vec e_y$.` },
        { f: String.raw`\vec f = -e\,v_0\,B\,(-\vec e_y) = +\,e\,v_0\,B\,\vec e_y` },
        { svg: figVecElec, cap: String.raw`Les trois vecteurs en $O$, dans le plan $(xOy)$. Le produit $\vec v_0\wedge\vec B$ pointe vers le bas ; la charge négative retourne la force vers le haut.` },
      ] },
      { t: String.raw`La norme de la force, à la main`, b: [
        { p: String.raw`$\vec v_0$ et $\vec B$ sont perpendiculaires : la norme est simplement le produit $e\,v_0\,B$.` },
        { f: String.raw`f = 1{,}6\cdot 10^{-19}\times 1{,}6\cdot 10^{7}\times 10^{-2}` },
        { f: String.raw`1{,}6\times 1{,}6 = 2{,}56 \qquad\qquad 10^{-19+7-2} = 10^{-14} \qquad\Longrightarrow\qquad f = 2{,}56\cdot 10^{-14}\ \mathrm{N}` },
        { p: String.raw`C'est minuscule, mais le poids de l'électron ($m\,g \approx 9\cdot 10^{-30}\ \mathrm{N}$) l'est bien plus encore : on a raison de le négliger.` },
      ] },
      { t: String.raw`Pourquoi la vitesse garde la même norme`, b: [
        { p: String.raw`Un produit vectoriel est toujours perpendiculaire à chacun de ses deux vecteurs : $\vec v\wedge\vec B$ est perpendiculaire à $\vec v$, à tout instant.` },
        { p: String.raw`La puissance d'une force est $\vec f\cdot\vec v$. Ici elle est nulle : la force magnétique ne travaille pas. Théorème de l'énergie cinétique : $\dfrac12\,m\,v^2$ ne varie pas, donc $v = v_0$ tout le temps.` },
        { p: String.raw`La force ne change que la direction de la vitesse : elle fait tourner l'électron.` },
      ] },
      { t: String.raw`Le rayon du cercle`, b: [
        { p: String.raw`Deuxième loi de Newton, $m\,\vec a = \vec f$, projetée sur la direction qui va de l'électron vers le centre du cercle. L'énoncé donne l'accélération : $\dfrac{v_0^2}{R_c}$ vers le centre. La force, de norme $e\,v_0\,B$, est elle aussi dirigée vers le centre.` },
        { f: String.raw`m\,\frac{v_0^2}{R_c} = e\,v_0\,B` },
        { p: String.raw`Tu simplifies par $v_0$, puis tu isoles $R_c$ :` },
        { f: String.raw`m\,\frac{v_0}{R_c} = e\,B \quad\Longrightarrow\quad R_c = \frac{m\,v_0}{e\,B}` },
        { f: String.raw`R_c = \frac{9{,}1\cdot 10^{-31}\times 1{,}6\cdot 10^{7}}{1{,}6\cdot 10^{-19}\times 10^{-2}} = 9{,}1\times\frac{10^{-31+7}}{10^{-19-2}} = 9{,}1\times\frac{10^{-24}}{10^{-21}} = 9{,}1\cdot 10^{-3}\ \mathrm{m}`, n: String.raw`Les deux $1{,}6$ se simplifient : c'est pour cela que $v_0$ a cette valeur.` },
        { p: String.raw`$R_c = 9{,}1\ \mathrm{mm}$. Contrôle : un électron plus rapide ou un champ plus faible donnent un cercle plus grand, ce qui est logique.` },
      ] },
      { t: String.raw`L'électron touche-t-il la paroi ?`, b: [
        { svg: figTraj, cap: String.raw`La trajectoire (pointillés jaunes) dans le plan $(xOy)$. Le centre du cercle est du côté où pointe la force, à la distance $R_c$ de $O$.` },
        { p: String.raw`La force en $O$ est selon $+\vec e_y$ et pointe vers le centre : le centre est en $y = +R_c$ sur l'axe $(Oy)$. Le cercle passe par $O$, qui est sur l'axe du solénoïde.` },
        { p: String.raw`Le point du cercle le plus éloigné de $O$ est le point diamétralement opposé, à la distance $2R_c$ :` },
        { f: String.raw`2R_c = 2\times 9{,}1 = 18{,}2\ \mathrm{mm} \;\lt\; a = 20\ \mathrm{mm}` },
        { p: String.raw`L'électron reste à l'intérieur : il ne touche pas la paroi et tourne indéfiniment.` },
        { warn: String.raw`Comparer $R_c$ à $a$ serait faux ici : le cercle n'est pas centré sur l'axe du solénoïde, il passe par l'axe.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`Un tour : une distance divisée par une vitesse`, b: [
        { p: String.raw`L'électron parcourt le cercle à vitesse constante $v_0$. Un tour, c'est la circonférence $2\pi R_c$.` },
        { f: String.raw`T = \frac{2\pi R_c}{v_0}` },
      ] },
      { t: String.raw`Remplacer le rayon : la vitesse disparaît`, b: [
        { p: String.raw`Tu remplaces $R_c$ par $\dfrac{m\,v_0}{e\,B}$ :` },
        { f: String.raw`T = \frac{2\pi}{v_0}\times\frac{m\,v_0}{e\,B} = \frac{2\pi\,m}{e\,B}` },
        { p: String.raw`$v_0$ se simplifie : la durée d'un tour ne dépend pas de la vitesse. Un électron deux fois plus rapide décrit un cercle deux fois plus grand, donc deux fois plus long, en allant deux fois plus vite : même durée. C'est ce qui permet au cyclotron du cours de fonctionner avec une tension de fréquence fixe.` },
      ] },
      { t: String.raw`La valeur approchée, à la main`, b: [
        { f: String.raw`T = \frac{2\pi\times 9{,}1\cdot 10^{-31}}{1{,}6\cdot 10^{-19}\times 10^{-2}} = 2\pi\times\frac{9{,}1}{1{,}6}\times\frac{10^{-31}}{10^{-21}}` },
        { f: String.raw`\frac{9{,}1}{1{,}6} \approx 5{,}7 \qquad 2\pi\times 5{,}7 \approx 6{,}28\times 5{,}7 \approx 36 \qquad\Longrightarrow\qquad T \approx 36\cdot 10^{-10}\ \mathrm{s} = 3{,}6\cdot 10^{-9}\ \mathrm{s}`, n: String.raw`$1{,}6\times 5{,}7 = 9{,}12$ ; $6{,}28\times 5{,}7 = 31{,}4 + 4{,}4 = 35{,}8$.` },
        { p: String.raw`Environ $3{,}6$ nanosecondes par tour. Contrôle avec l'autre formule : $\dfrac{2\pi R_c}{v_0} = \dfrac{6{,}28\times 9{,}1\cdot 10^{-3}}{1{,}6\cdot 10^{7}} \approx \dfrac{57\cdot 10^{-3}}{1{,}6\cdot 10^{7}} \approx 3{,}6\cdot 10^{-9}\ \mathrm{s}$.` },
      ] },
    ],
    '2.4': [
      { t: String.raw`La force de Laplace sur un fil droit dans un champ uniforme`, b: [
        { p: String.raw`Rappel de cours : un élément de fil $d\vec l$, orienté dans le sens du courant $i$, subit $d\vec F = i\,d\vec l\wedge\vec B$. Si le fil est droit et le champ le même partout sur le fil, la somme donne :` },
        { f: String.raw`\vec F = i\,\vec\ell'\wedge\vec B \qquad\text{avec } \vec\ell' = \ell'\,\vec e_x \text{ (longueur de la tige, sens du courant)}` },
        { p: String.raw`Le champ du solénoïde est uniforme à l'intérieur, et la tige ($3\ \mathrm{cm}$) tient dans le diamètre ($4\ \mathrm{cm}$) : la formule s'applique.` },
      ] },
      { t: String.raw`Direction, sens et norme`, b: [
        { svg: figTige, cap: String.raw`La tige dans le plan $(xOy)$, le champ vers toi, la force vers le bas.` },
        { p: String.raw`Même produit vectoriel que pour l'électron : $\vec e_x\wedge\vec e_z = -\vec e_y$ (à contresens de la roue).` },
        { f: String.raw`\vec F = i\,\ell'\,B\,(\vec e_x\wedge\vec e_z) = -\,i\,\ell'\,B\,\vec e_y` },
        { f: String.raw`F = 2\times 3\cdot 10^{-2}\times 10^{-2} = 6\cdot 10^{-4}\ \mathrm{N}` },
        { p: String.raw`Contrôle avec l'électron de la question précédente : il allait vers $+x$ et était poussé vers $+y$. Dans la tige, un courant vers $+x$ est porté par des électrons qui vont vers $-x$ : ils sont poussés vers $-y$, et la tige avec eux. Les deux résultats sont cohérents.` },
      ] },
      { t: String.raw`Tige le long de l'axe : force nulle`, b: [
        { p: String.raw`Si la tige est le long de $(Oz)$, alors $\vec\ell' = \ell'\,\vec e_z$ est parallèle à $\vec B = B\,\vec e_z$. Le produit vectoriel de deux vecteurs parallèles est nul :` },
        { f: String.raw`\vec F = i\,\ell'\,B\,(\vec e_z\wedge\vec e_z) = \vec 0` },
        { p: String.raw`Un courant parallèle au champ ne subit aucune force de Laplace. La force est maximale quand le courant est perpendiculaire au champ, comme dans le premier cas.` },
      ] },
    ],
    // ================================================================= Exercice 4
    '3.0': [
      { t: String.raw`Symétries : la direction de E(O)`, b: [
        { p: String.raw`Rappel de cours : $\vec E$ est contenu dans tout plan de symétrie des charges passant par le point étudié. Cherche deux plans de symétrie qui passent par $O$.` },
        { svg: figSymCarre, cap: String.raw`Le plan $(yOz)$ est vu par la tranche : c'est le trait jaune vertical. Il renvoie chaque charge sur une charge identique.` },
        { p: String.raw`$\vec E(O)$ appartient au plan $(yOz)$ et au plan $(xOy)$. Leur droite commune est l'axe $(Oy)$ : $\vec E(O)$ est porté par $\vec e_y$. Le calcul dira dans quel sens.` },
        { warn: String.raw`Le plan $(xOz)$ n'est pas un plan de symétrie : il échange $A$ ($+q$) et $D$ ($-q$). C'est un plan d'antisymétrie.` },
      ] },
      { t: String.raw`Le champ d'une seule charge : sa norme`, b: [
        { p: String.raw`Rappel de cours (loi de Coulomb) : une charge ponctuelle $q$ crée à la distance $d$ un champ de norme $\dfrac{|q|}{4\pi\varepsilon_0\,d^2}$.` },
        { p: String.raw`Chaque sommet est à la distance $d = b\sqrt 2$ de $O$ (demi-diagonale du carré de côté $2b$ : Pythagore, $d^2 = b^2 + b^2$). Les quatre charges ont la même valeur absolue : les quatre champs ont la même norme.` },
        { f: String.raw`E_1 = \frac{q}{4\pi\varepsilon_0\,(b\sqrt 2)^2} = \frac{q}{4\pi\varepsilon_0\times 2b^2} = \frac{q}{8\pi\varepsilon_0\,b^2}` },
      ] },
      { t: String.raw`Le sens de chacun des quatre champs`, b: [
        { p: String.raw`Règle : le champ d'une charge positive s'éloigne d'elle, celui d'une charge négative se dirige vers elle.` },
        { svg: figE4, cap: String.raw`Les quatre champs en $O$. Ils sont confondus deux à deux, le long des diagonales.` },
        { p: String.raw`Un vecteur unitaire le long d'une diagonale a des composantes $\pm\dfrac{1}{\sqrt 2}$ sur $\vec e_x$ et sur $\vec e_y$. Vers $C$ (en bas à gauche) : $\dfrac{-\vec e_x - \vec e_y}{\sqrt 2}$. Vers $D$ (en bas à droite) : $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$.` },
      ] },
      { t: String.raw`La somme vectorielle`, b: [
        { p: String.raw`Tu additionnes composante par composante. Deux champs vers $C$, deux champs vers $D$ :` },
        { f: String.raw`\vec E(O) = 2E_1\,\frac{-\vec e_x - \vec e_y}{\sqrt 2} + 2E_1\,\frac{\vec e_x - \vec e_y}{\sqrt 2}` },
        { f: String.raw`\text{selon } \vec e_x :\ \frac{2E_1}{\sqrt 2}\,(-1 + 1) = 0 \qquad\qquad \text{selon } \vec e_y :\ \frac{2E_1}{\sqrt 2}\,(-1 - 1) = -\frac{4E_1}{\sqrt 2}` },
        { p: String.raw`Tu simplifies $\dfrac{4}{\sqrt 2} = \dfrac{4\sqrt 2}{2} = 2\sqrt 2$, puis tu remplaces $E_1$ :` },
        { f: String.raw`\vec E(O) = -2\sqrt 2\,E_1\,\vec e_y = -2\sqrt 2\times\frac{q}{8\pi\varepsilon_0\,b^2}\,\vec e_y = -\frac{\sqrt 2\;q}{4\pi\varepsilon_0\,b^2}\,\vec e_y` },
        { p: String.raw`Le champ est bien selon $\vec e_y$, comme annoncé par les symétries, et il descend : des charges positives vers les charges négatives.` },
      ] },
      { t: String.raw`L'application numérique`, b: [
        { p: String.raw`Avec $b = 3\cdot 10^{-2}\ \mathrm{m}$, donc $b^2 = 9\cdot 10^{-4}\ \mathrm{m^2}$, et $q = 10^{-9}\ \mathrm{C}$ :` },
        { f: String.raw`\frac{q}{4\pi\varepsilon_0\,b^2} = \frac{9\cdot 10^{9}\times 10^{-9}}{9\cdot 10^{-4}} = \frac{9}{9\cdot 10^{-4}} = 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { f: String.raw`E(O) = \sqrt 2\times 10^{4} \approx 1{,}41\cdot 10^{4}\ \mathrm{V\cdot m^{-1}} \approx 1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Contrôle : une seule charge donne $E_1 = \dfrac{10^{4}}{2} = 5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$. Le total ($1{,}4\cdot 10^{4}$) est inférieur à $4E_1 = 2\cdot 10^{4}$ : normal, les vecteurs ne sont pas alignés.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`Le potentiel : une somme de nombres, pas de vecteurs`, b: [
        { p: String.raw`Rappel de cours : avec $V = 0$ à l'infini, une charge ponctuelle $q_i$ crée à la distance $d$ le potentiel $\dfrac{q_i}{4\pi\varepsilon_0\,d}$, avec le signe de la charge. Les potentiels s'additionnent comme des nombres.` },
        { f: String.raw`V(O) = \frac{+q}{4\pi\varepsilon_0\,b\sqrt 2} + \frac{+q}{4\pi\varepsilon_0\,b\sqrt 2} + \frac{-q}{4\pi\varepsilon_0\,b\sqrt 2} + \frac{-q}{4\pi\varepsilon_0\,b\sqrt 2} = \frac{q + q - q - q}{4\pi\varepsilon_0\,b\sqrt 2} = 0` },
        { p: String.raw`Les quatre distances sont égales et la somme des charges est nulle : le potentiel en $O$ est nul.` },
      ] },
      { t: String.raw`Le travail de l'opérateur`, b: [
        { p: String.raw`Rappel de cours : pour amener lentement une charge $q'$ d'un point à un autre, l'opérateur fournit la variation d'énergie potentielle $E_P = q'\,V$.` },
        { f: String.raw`W_{\text{op}} = q'\,\big(V(O) - V(\infty)\big) = q'\times(0 - 0) = 0` },
        { p: String.raw`Au total, amener la charge en $O$ ne coûte rien, quelle que soit $q'$.` },
      ] },
      { t: String.raw`Potentiel nul, champ non nul : pas de contradiction`, b: [
        { p: String.raw`$\vec E = -\overrightarrow{\mathrm{grad}}\,V$ : le champ mesure la façon dont $V$ varie autour du point, pas sa valeur au point.` },
        { p: String.raw`Ici $V$ vaut $0$ en $O$, mais il est positif un peu plus haut (près des charges $+q$) et négatif un peu plus bas (près des charges $-q$). Il décroît quand on descend le long de $(Oy)$ : le champ, qui pointe vers les potentiels décroissants, est bien selon $-\vec e_y$.` },
        { p: String.raw`Image : sur une pente, l'altitude peut valoir zéro à l'endroit où tu te trouves sans que le sol soit plat.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Le résultat de cours : champ d'un fil infini`, b: [
        { p: String.raw`Pour un fil infini porté par l'axe d'un repère cylindrique et parcouru par $I$ dans le sens de l'axe (cours, et TD5 exercice 2 question 1) :` },
        { f: String.raw`\vec B = \frac{\mu_0\,I}{2\pi\,r}\,\vec e_\theta` },
        { p: String.raw`Deux informations : la norme $\dfrac{\mu_0 I}{2\pi r}$ ne dépend que de la distance $r$ au fil, et la direction $\vec e_\theta$ dit que le champ tourne autour du fil.` },
      ] },
      { t: String.raw`La norme du champ d'un fil en O`, b: [
        { p: String.raw`Chaque fil passe à la distance $r = b\sqrt 2$ de $O$ et porte la même intensité : les quatre champs ont la même norme $B_1$.` },
        { f: String.raw`B_1 = \frac{\mu_0\,I}{2\pi\,b\sqrt 2} = \frac{4\pi\cdot 10^{-7}\times 3}{2\pi\times 3\cdot 10^{-2}\times\sqrt 2}` },
        { p: String.raw`Tu simplifies $\dfrac{4\pi}{2\pi} = 2$ et $\dfrac{3}{3} = 1$ :` },
        { f: String.raw`B_1 = \frac{2\cdot 10^{-7}}{10^{-2}\times\sqrt 2} = \frac{2\cdot 10^{-5}}{\sqrt 2} = \sqrt 2\cdot 10^{-5} \approx 1{,}4\cdot 10^{-5}\ \mathrm{T}`, n: String.raw`$\frac{2}{\sqrt 2} = \sqrt 2$.` },
      ] },
      { t: String.raw`Le sens du champ d'un fil : exemple du fil A`, b: [
        { svg: figB1, cap: String.raw`Le fil $A$ seul. Sa ligne de champ passant par $O$ est un cercle centré sur $A$ ; le champ en $O$ lui est tangent.` },
        { p: String.raw`En $O$, le champ $\vec B_A$ pointe vers le bas à droite : il est selon $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$.` },
        { p: String.raw`Contrôle par le calcul : pour un courant selon $+\vec e_z$, le champ est selon $\vec e_z\wedge\vec u$, avec $\vec u$ le vecteur unitaire du fil vers $O$. Ici $\vec u = \dfrac{-\vec e_x - \vec e_y}{\sqrt 2}$, et avec $\vec e_z\wedge\vec e_x = \vec e_y$, $\vec e_z\wedge\vec e_y = -\vec e_x$ :` },
        { f: String.raw`\vec e_z\wedge\frac{-\vec e_x - \vec e_y}{\sqrt 2} = \frac{-\vec e_y + \vec e_x}{\sqrt 2} = \frac{\vec e_x - \vec e_y}{\sqrt 2}` },
      ] },
      { t: String.raw`Les trois autres fils`, b: [
        { p: String.raw`Même méthode pour chaque fil : le champ est perpendiculaire à la droite qui joint le fil à $O$. Il tourne dans le sens inverse des aiguilles d'une montre autour d'un courant qui vient vers toi ($A$ et $B$), dans le sens des aiguilles autour d'un courant qui s'éloigne ($C$ et $D$).` },
        { svg: figB4, cap: String.raw`Les quatre champs en $O$. Ils sont confondus deux à deux.` },
        { list: [
          String.raw`fil $B$ (courant $+\vec e_z$), $\vec u = \dfrac{\vec e_x - \vec e_y}{\sqrt 2}$ : $\vec e_z\wedge\vec u = \dfrac{\vec e_y + \vec e_x}{\sqrt 2}$, vers le haut à droite ;`,
          String.raw`fil $C$ (courant $-\vec e_z$), $\vec u = \dfrac{\vec e_x + \vec e_y}{\sqrt 2}$ : $-\vec e_z\wedge\vec u = -\dfrac{\vec e_y - \vec e_x}{\sqrt 2} = \dfrac{\vec e_x - \vec e_y}{\sqrt 2}$, vers le bas à droite ;`,
          String.raw`fil $D$ (courant $-\vec e_z$), $\vec u = \dfrac{-\vec e_x + \vec e_y}{\sqrt 2}$ : $-\vec e_z\wedge\vec u = -\dfrac{-\vec e_y - \vec e_x}{\sqrt 2} = \dfrac{\vec e_x + \vec e_y}{\sqrt 2}$, vers le haut à droite.`,
        ] },
        { warn: String.raw`Pour $C$ et $D$, n'oublie pas le signe moins du courant. C'est lui qui fait que $\vec B_C$ s'ajoute à $\vec B_A$ au lieu de le compenser.` },
      ] },
      { t: String.raw`La somme vectorielle`, b: [
        { p: String.raw`Deux champs selon $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$ et deux selon $\dfrac{\vec e_x + \vec e_y}{\sqrt 2}$, tous de norme $B_1$ :` },
        { f: String.raw`\vec B(O) = 2B_1\,\frac{\vec e_x - \vec e_y}{\sqrt 2} + 2B_1\,\frac{\vec e_x + \vec e_y}{\sqrt 2} = \frac{2B_1}{\sqrt 2}\,(2\,\vec e_x + 0\,\vec e_y) = \frac{4B_1}{\sqrt 2}\,\vec e_x` },
        { p: String.raw`Tu remplaces $B_1$ ; les deux $\sqrt 2$ donnent $2$ au dénominateur :` },
        { f: String.raw`\vec B(O) = \frac{4}{\sqrt 2}\times\frac{\mu_0\,I}{2\pi\,b\sqrt 2}\,\vec e_x = \frac{4\,\mu_0\,I}{4\pi\,b}\,\vec e_x = \frac{\mu_0\,I}{\pi\,b}\,\vec e_x` },
      ] },
      { t: String.raw`L'application numérique`, b: [
        { f: String.raw`B(O) = \frac{4\pi\cdot 10^{-7}\times 3}{\pi\times 3\cdot 10^{-2}} = \frac{4\cdot 10^{-7}}{10^{-2}} = 4\cdot 10^{-5}\ \mathrm{T} = 40\ \mathrm{\mu T}`, n: String.raw`$\pi$ et $3$ se simplifient.` },
        { p: String.raw`Contrôle : $\dfrac{4B_1}{\sqrt 2} = 2\sqrt 2\times\sqrt 2\cdot 10^{-5} = 4\cdot 10^{-5}\ \mathrm{T}$. Même valeur. C'est l'ordre de grandeur du champ magnétique terrestre.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`Le plan (yOz) est un plan de symétrie des courants`, b: [
        { p: String.raw`La symétrie par rapport au plan $(yOz)$ change $x$ en $-x$. Elle envoie le fil $A$ sur le fil $B$, et le fil $D$ sur le fil $C$.` },
        { p: String.raw`Les courants sont dirigés selon $z$, donc parallèles à ce plan : la symétrie ne change pas leur sens. Le fil $A$ (courant vers $+z$) arrive sur $B$ avec un courant vers $+z$, ce qui est bien le courant réel de $B$. Même chose pour $D$ et $C$ (courant vers $-z$). La distribution est inchangée : c'est un plan de symétrie des courants, et il passe par $O$.` },
      ] },
      { t: String.raw`Conclusion pour B, et comparaison avec E`, b: [
        { p: String.raw`Rappel de cours : $\vec B$ est perpendiculaire à un plan de symétrie des courants. La perpendiculaire au plan $(yOz)$ est l'axe $(Ox)$ : $\vec B(O)$ est porté par $\vec e_x$. Le calcul a donné $\dfrac{\mu_0 I}{\pi b}\,\vec e_x$ : c'est cohérent.` },
        { p: String.raw`Dans la partie A, ce même plan était un plan de symétrie des charges et $\vec E(O)$ était contenu dedans (selon $\vec e_y$). Retiens le tableau :` },
        { list: [
          String.raw`plan de symétrie : $\vec E$ est dans le plan, $\vec B$ est perpendiculaire au plan ;`,
          String.raw`plan d'antisymétrie : $\vec E$ est perpendiculaire au plan, $\vec B$ est dans le plan.`,
        ] },
      ] },
    ],
    '3.4': [
      { t: String.raw`Quel champ agit sur le cinquième fil`, b: [
        { p: String.raw`Rappel de cours : la force de Laplace sur un élément de fil est $d\vec F = I'\,d\vec l\wedge\vec B$, où $\vec B$ est le champ créé par les autres courants. Un fil n'exerce pas de force sur lui-même.` },
        { p: String.raw`Le cinquième fil est l'axe $(Oz)$. Les quatre autres fils sont infinis et parallèles à $z$ : tout est invariant par translation selon $z$. Le champ qu'ils créent est donc le même en tout point de l'axe : $\vec B(O) = B(O)\,\vec e_x$, avec $B(O) = 4\cdot 10^{-5}\ \mathrm{T}$.` },
        { p: String.raw`Fil droit dans un champ identique en tous ses points : $\vec F = I'\,\vec\ell\wedge\vec B(O)$, avec $\vec\ell = \ell\,\vec e_z$ (longueur considérée, sens du courant).` },
      ] },
      { t: String.raw`Le produit vectoriel et le sens de la force`, b: [
        { svg: figF5, cap: String.raw`Le cinquième fil en $O$, son courant vers toi, le champ des quatre autres vers la droite, la force vers le haut.` },
        { p: String.raw`De $z$ à $x$, tu tournes dans le sens de la roue $x \to y \to z \to x$ : $\vec e_z\wedge\vec e_x = +\vec e_y$.` },
        { f: String.raw`\vec F = I'\,\ell\,B(O)\,(\vec e_z\wedge\vec e_x) = I'\,\ell\,B(O)\,\vec e_y = \frac{\mu_0\,I\,I'\,\ell}{\pi\,b}\,\vec e_y` },
      ] },
      { t: String.raw`L'application numérique`, b: [
        { f: String.raw`F = I'\times\ell\times B(O) = 5\times 1\times 4\cdot 10^{-5} = 20\cdot 10^{-5} = 2\cdot 10^{-4}\ \mathrm{N}` },
        { p: String.raw`Unités : $\mathrm{A\cdot m\cdot T} = \mathrm{N}$. C'est une force très faible (le poids de deux centièmes de gramme), pour un mètre de fil.` },
      ] },
      { t: String.raw`L'interprétation : attraction et répulsion`, b: [
        { p: String.raw`La force est selon $+\vec e_y$ : le cinquième fil est poussé vers le côté $AB$ du carré.` },
        { list: [
          String.raw`$A$ et $B$ portent un courant de même sens que $I'$ : deux courants parallèles de même sens s'attirent. Ils tirent le fil vers le haut.`,
          String.raw`$C$ et $D$ portent un courant de sens contraire : ils repoussent le fil, donc le poussent aussi vers le haut.`,
        ] },
        { p: String.raw`Les quatre fils agissent dans le même sens selon $y$, et leurs actions selon $x$ se compensent par symétrie. Le résultat du produit vectoriel est cohérent avec ce que tu sais de deux fils parallèles.` },
      ] },
    ],
  },
};

})();

const p4 = (() => {
// Détail pas à pas du quatrième partiel blanc d'électromagnétisme : chaque correction dépliée étape par étape.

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
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sb = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const ell = (cx, cy, rx, ry, c = C) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const path = (d, c = C, dash = '') => `<path d="${d}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const R1s = it('R') + sb('1'), R2s = it('R') + sb('2'), Qint = it('Q') + sb('int');

// ---------------------------------------------------------------- Exercice 1
// Deux plans de symétrie passant par M.
const figSymSph = (() => {
  const cx = 150, cy = 150, R1 = 40, R2 = 85;
  let s = circ(cx, cy, R1, ACC) + circ(cx, cy, R2, SUN) + dot(cx, cy) + tx(cx - 8, cy - 8, it('O'), 'end');
  const [mx, my] = pol(cx, cy, 125, 25), [p0x, p0y] = pol(cx, cy, 105, 205), [p1x, p1y] = pol(cx, cy, 185, 25), [ex, ey] = pol(cx, cy, 172, 25);
  s += ln(p0x, p0y, p1x, p1y, SUN, '6 4') + dot(mx, my) + tx(mx - 4, my + 20, it('M'), 'middle');
  s += arr(mx, my, ex, ey) + tx(ex, ey + 22, it('E'), 'middle');
  s += tx(p0x - 4, p0y + 20, 'Π' + sb('2'), 'start', SUN);
  s += tx(cx, cy + 26, 'ρ' + sb('0'), 'middle', ACC) + tx(cx - 70, cy - 62, 'σ', 'end', SUN);
  const x = 350;
  s += tx(x, 122, 'Π' + sb('1') + ' : le plan de la feuille', 'start', SUN);
  s += tx(x, 152, 'Π' + sb('2') + ' : le plan perpendiculaire à la', 'start', SUN) + tx(x, 170, 'feuille, qui contient la droite (' + it('OM') + ')', 'start', SUN);
  s += tx(x, 200, 'Chacun coupe la boule et la sphère') + tx(x, 218, 'en deux moitiés identiques.');
  s += tx(x, 248, it('E') + ' est dans Π' + sb('1') + ' et dans Π' + sb('2') + ' :') + tx(x, 266, 'il est sur la droite (' + it('OM') + ').');
  return svg(640, 290, s);
})();

// La sphère de Gauss, le champ et les éléments de surface.
const figGaussSph = (() => {
  const cx = 150, cy = 150, R1 = 34, R2 = 112, r = 66;
  let s = circ(cx, cy, R1, ACC) + circ(cx, cy, R2, SUN) + circ(cx, cy, r, C, '6 4') + dot(cx, cy) + tx(cx - 8, cy + 16, it('O'), 'end');
  s += ln(cx, cy, cx, cy - r, C, '3 4') + dot(cx, cy - r) + tx(cx + 9, cy - r - 8, it('M')) + tx(cx + 7, cy - 44, it('r'));
  for (const [a, lab] of [[30, it('E')], [150, 'd' + it('S')], [210, it('E')], [330, 'd' + it('S')]]) {
    const [x0, y0] = pol(cx, cy, r, a), [x1, y1] = pol(cx, cy, r + 32, a);
    const right = a < 90 || a > 270, [lx, ly] = pol(cx, cy, 88, right ? a - 15 : a + 15);
    s += arr(x0, y0, x1, y1) + tx(lx, ly + 4, lab, right ? 'start' : 'end');
  }
  const x = 300;
  s += tx(x, 84, 'En tirets : la surface de Gauss,') + tx(x, 102, 'sphère de centre ' + it('O') + ' et de rayon ' + it('r') + ',') + tx(x, 120, 'qui passe par ' + it('M') + '.');
  s += tx(x, 156, 'En chaque point de cette sphère :') + tx(x, 174, it('E') + ' et d' + it('S') + ' sont tous les deux selon ' + it('u') + sb('r') + ',') + tx(x, 192, 'et ' + it('E') + ' a la même norme.');
  s += tx(x, 228, 'flux = ' + it('E') + '(' + it('r') + ') × 4π' + it('r') + '²', 'start', ACC);
  return svg(580, 290, s);
})();

// Ce que contient la sphère de Gauss dans chaque zone.
const figZones = (() => {
  const cy = 100, R1 = 30, R2 = 62;
  const one = (cx, r, l1, l2) => circ(cx, cy, R1, ACC) + circ(cx, cy, R2, SUN) + circ(cx, cy, r, C, '6 4') + dot(cx, cy, C, 2)
    + tx(cx, 214, l1, 'middle') + tx(cx, 234, l2, 'middle', ACC);
  let s = one(115, 17, it('r') + ' inférieur à ' + R1s, Qint + ' = ρ' + sb('0') + ' × (4/3)π' + it('r') + '³');
  s += one(335, 46, it('r') + ' entre ' + R1s + ' et ' + R2s, Qint + ' = ' + it('Q') + sb('1') + ' (toute la boule)');
  s += one(555, 84, it('r') + ' supérieur à ' + R2s, Qint + ' = ' + it('Q') + sb('1') + ' + ' + it('Q') + sb('2'));
  return svg(670, 248, s);
})();

// Allure de E(r) quand Q2 = -Q1.
const figEplot = (() => {
  const x0 = 80, yb = 230, xr1 = 200, xr2 = 320, H = 170;
  let s = arr(x0, yb, 530, yb) + tx(536, yb + 4, it('r')) + arr(x0, yb, x0, 22) + tx(x0 + 10, 28, it('E') + ' (V/m)');
  let d = `M${x0} ${yb} L${xr1} ${yb - H} `;
  for (let i = 1; i <= 30; i++) { const u = 1 + i / 30; d += `L${n1(x0 + 120 * u)} ${n1(yb - H / (u * u))} `; }
  s += path(d, ACC) + ln(xr2, yb - H / 4, xr2, yb, ACC, '3 4') + ln(xr2, yb - 1.5, 500, yb - 1.5, ACC);
  s += ln(x0, yb - H, xr1, yb - H, C, '3 4') + ln(xr1, yb - H, xr1, yb, C, '3 4') + ln(x0, yb - H / 4, xr2, yb - H / 4, C, '3 4');
  s += tx(x0 - 8, yb - H + 4, '2·10⁴', 'end') + tx(x0 - 8, yb - H / 4 + 4, '5·10³', 'end') + tx(x0 - 8, yb + 4, '0', 'end');
  s += tx(xr1, yb + 18, R1s, 'middle') + tx(xr2, yb + 18, R2s, 'middle');
  s += dot(xr1, yb - H, SUN) + tx(xr1 + 10, yb - H - 6, 'pas de saut : charge en volume', 'start', SUN);
  s += tx(xr2 + 10, yb - H / 4 - 6, 'saut : charge en surface', 'start', SUN);
  s += tx(96, 120, 'droite', 'start', ACC) + tx(262, 118, 'en 1/' + it('r') + '²', 'start', ACC) + tx(420, yb - 12, it('E') + ' = 0', 'middle', ACC);
  return svg(570, 262, s);
})();

// ---------------------------------------------------------------- Exercice 2
// Deux points opposés de l'anneau : leurs champs en M.
const figSymAnneau = (() => {
  const cx = 180, cy = 235, rx = 115, ry = 32, ym = 110, L = 50;
  let s = ell(cx, cy, rx, ry, ACC) + arr(cx, 290, cx, 16) + tx(cx - 10, 24, it('z'), 'end');
  s += dot(cx, cy) + tx(cx - 10, cy + 16, it('O'), 'end');
  const px = cx + rx, qx = cx - rx, n = Math.hypot(rx, cy - ym), ux = rx / n, uy = (cy - ym) / n;
  s += dot(px, cy, ACC) + tx(px + 8, cy + 16, it('P'), 'start', ACC) + dot(qx, cy, ACC) + tx(qx - 8, cy + 16, it('P') + '′', 'end', ACC);
  s += ln(px, cy, cx, ym, C, '4 4') + ln(qx, cy, cx, ym, C, '4 4');
  const t1x = cx - L * ux, t2x = cx + L * ux, ty = ym - L * uy, sy = ym - 2 * L * uy;
  s += arr(cx, ym, t1x, ty) + arr(cx, ym, t2x, ty) + ln(t1x, ty, cx, sy, C, '3 4') + ln(t2x, ty, cx, sy, C, '3 4');
  s += arr(cx, ym, cx, sy, SUN) + dot(cx, ym) + tx(cx - 28, ym + 4, it('M'), 'end');
  s += tx(t1x - 8, ty - 2, 'd' + it('E') + ' de ' + it('P'), 'end') + tx(t2x + 8, ty - 2, 'd' + it('E') + ' de ' + it('P') + '′', 'start');
  s += tx(cx + 12, sy + 2, 'somme', 'start', SUN);
  const x = 350;
  s += tx(x, 130, it('P') + ' et ' + it('P') + '′ : deux points opposés') + tx(x, 148, 'de l\'anneau, de même charge d' + it('q') + '.');
  s += tx(x, 180, 'En ' + it('M') + ', leurs champs ont la même norme.');
  s += tx(x, 212, 'Les parties horizontales s\'annulent,', 'start', SUN) + tx(x, 230, 'les parties selon ' + it('z') + ' s\'ajoutent.', 'start', SUN);
  return svg(640, 305, s);
})();

// Le triangle rectangle OPM.
const figTriangle = (() => {
  const ox = 130, oy = 225, px = 310, my = 65;
  let s = arr(ox, 252, ox, 28) + tx(ox - 10, 36, it('z'), 'end');
  s += ln(ox, oy, px, oy, ACC) + ln(px, oy, ox, my, C, '5 4') + ln(ox, oy - 12, ox + 12, oy - 12) + ln(ox + 12, oy - 12, ox + 12, oy);
  s += dot(ox, oy) + dot(px, oy, ACC) + dot(ox, my);
  s += tx(ox - 10, oy + 16, it('O'), 'end') + tx(px + 8, oy + 16, it('P'), 'start', ACC) + tx(ox + 10, my - 2, it('M'));
  s += tx((ox + px) / 2, oy + 20, it('OP') + ' = ' + it('R'), 'middle', ACC) + tx(ox - 10, (oy + my) / 2 + 4, it('OM') + ' = |' + it('z') + '|', 'end');
  s += tx((ox + px) / 2 + 12, (oy + my) / 2 - 6, it('PM'));
  const x = 380;
  s += tx(x, 100, 'Triangle ' + it('OPM') + ' rectangle en ' + it('O') + ' :') + tx(x, 124, it('PM') + '² = ' + it('OP') + '² + ' + it('OM') + '²', 'start', SUN) + tx(x, 146, it('PM') + '² = ' + it('R') + '² + ' + it('z') + '²', 'start', SUN);
  s += tx(x, 184, 'Même distance pour tous') + tx(x, 202, 'les points ' + it('P') + ' de l\'anneau.');
  return svg(600, 265, s);
})();

// Le déplacement de la charge q' de M1 vers O.
const figTravail = (() => {
  const y = 150, xo = 140, xm = 500, xq = 330;
  let s = arr(60, y, 600, y) + tx(606, y + 4, it('z'));
  s += ln(xo, 90, xo, 210, ACC) + tx(xo, 234, 'anneau (vu par la tranche)', 'middle', ACC) + dot(xo, y) + dot(xm, y);
  s += tx(xo, 62, it('O') + ' : ' + it('V') + ' = 300 V', 'middle') + tx(xm, 62, it('M') + sb('1') + ' : ' + it('V') + ' = 180 V', 'middle');
  s += tx(xo - 8, y - 8, it('O'), 'end') + tx(xm, y + 20, it('M') + sb('1'), 'middle');
  s += dot(xq, y, SUN, 4) + tx(xq, y + 20, it('q') + '′', 'middle', SUN);
  s += arr(xq + 6, y - 18, xq + 76, y - 18) + tx(xq + 8, y - 28, 'force électrique');
  s += arr(xq - 6, y - 18, xq - 76, y - 18, SUN) + tx(xq - 8, y - 28, 'opérateur', 'end', SUN);
  s += arr(xm - 10, 190, xo + 20, 190, C, '5 4') + tx((xo + xm) / 2 + 20, 208, 'déplacement : de 180 V vers 300 V', 'middle');
  return svg(640, 250, s);
})();

// ---------------------------------------------------------------- Exercice 3
// Superposition des champs des deux armatures, zone par zone.
const figSuperp = (() => {
  const xa = 250, xb = 400, h = 32;
  let s = ln(xa, 50, xa, 215, ACC) + ln(xb, 50, xb, 215, SUN);
  s += tx(xa, 38, it('A') + ' : +σ', 'middle', ACC) + tx(xb, 38, it('B') + ' : −σ', 'middle', SUN);
  s += tx(20, 104, 'champ de ' + it('A'), 'start', ACC) + tx(20, 164, 'champ de ' + it('B'), 'start', SUN);
  const zones = [[165, -1, 1], [325, 1, 1], [500, 1, -1]];
  for (const [x, sa, sbb] of zones) s += arr(x - sa * h, 100, x + sa * h, 100, ACC) + arr(x - sbb * h, 160, x + sbb * h, 160, SUN);
  s += arr(110, 235, 590, 235) + tx(596, 239, it('z')) + ln(xa, 229, xa, 241) + ln(xb, 229, xb, 241) + tx(xa, 255, '0', 'middle') + tx(xb, 255, it('e'), 'middle');
  s += tx(165, 280, 'total : 0', 'middle') + tx(325, 280, 'total : σ/ε' + sb('0') + ' selon ' + it('u') + sb('z'), 'middle') + tx(500, 280, 'total : 0', 'middle');
  return svg(640, 295, s);
})();

// Avant et après l'écartement des armatures.
const figAvantApres = (() => {
  const plate = (xa, xb) => {
    let t = ln(xa, 70, xa, 180, ACC) + ln(xb, 70, xb, 180, SUN);
    for (const y of [85, 125, 165]) t += tx(xa - 7, y + 4, '+', 'end', ACC) + tx(xb + 7, y + 4, '−', 'start', SUN);
    for (const y of [105, 145]) t += arr(xa + 10, y, xb - 10, y);
    return t;
  };
  let s = plate(110, 170) + plate(400, 520);
  s += tx(140, 48, 'avant : écartement ' + it('e'), 'middle') + tx(460, 48, 'après : écartement 2' + it('e'), 'middle');
  s += tx(140, 208, it('U') + ' = 300 V', 'middle') + tx(140, 228, it('C') + ' = 200 pF', 'middle') + tx(140, 248, it('W') + ' = 9 μJ', 'middle');
  s += tx(460, 208, it('U') + '′ = 600 V', 'middle') + tx(460, 228, it('C') + '′ = 100 pF', 'middle') + tx(460, 248, it('W') + '′ = 18 μJ', 'middle');
  s += tx(285, 96, 'même ' + it('Q'), 'middle', SUN) + tx(285, 116, 'même σ', 'middle', SUN) + tx(285, 136, 'même ' + it('E'), 'middle', SUN) + arr(240, 156, 330, 156, SUN);
  return svg(640, 265, s);
})();

// ---------------------------------------------------------------- Exercice 4
// La section traversée par le courant : une couronne.
const figCouronne = (() => {
  const cx = 150, cy = 140, a = 45, b = 95;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC) + dot(cx, cy);
  for (let d = 0; d < 360; d += 45) { const [x, y] = pol(cx, cy, 70, d); s += cOut(x, y, ACC, 5); }
  const [ax, ay] = pol(cx, cy, a, 200), [bx, by] = pol(cx, cy, b, 292);
  s += ln(cx, cy, ax, ay) + tx(cx - 22, cy + 24, it('a'), 'middle') + ln(cx, cy, bx, by) + tx(cx + 30, cy + 46, it('b'));
  const x = 300;
  s += tx(x, 96, 'Le courant ne passe que dans le métal :', 'start', ACC) + tx(x, 114, 'la couronne entre ' + it('a') + ' et ' + it('b') + '.', 'start', ACC);
  s += tx(x, 150, it('S') + ' = π' + it('b') + '² − π' + it('a') + '² = π (' + it('b') + '² − ' + it('a') + '²)');
  s += tx(x, 186, 'Dans la cavité : aucun courant.');
  return svg(600, 270, s);
})();

// Le plan de symétrie des courants passant par M, et B perpendiculaire.
const figSymB = (() => {
  const cx = 150, cy = 150, a = 36, b = 72;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC) + cOut(cx, cy) + tx(cx + 12, cy + 20, it('z'));
  const [mx, my] = pol(cx, cy, 128, 30), [p0x, p0y] = pol(cx, cy, 100, 210), [p1x, p1y] = pol(cx, cy, 190, 30);
  s += ln(p0x, p0y, p1x, p1y, SUN, '6 4') + tx(p0x - 2, p0y + 22, 'Π', 'start', SUN);
  const [c1x, c1y] = pol(cx, cy, 54, 85), [c2x, c2y] = pol(cx, cy, 54, -25);
  s += ln(c1x, c1y, c2x, c2y, C, '3 4') + cOut(c1x, c1y, ACC, 5) + cOut(c2x, c2y, ACC, 5);
  const [bx, by] = pol(mx, my, 50, 120);
  s += dot(mx, my) + tx(mx + 4, my + 22, it('M')) + arr(mx, my, bx, by) + tx(bx - 8, by + 2, it('B'), 'end');
  const x = 350;
  s += tx(x, 122, 'Π : plan qui contient l\'axe (' + it('Oz') + ')', 'start', SUN) + tx(x, 140, 'et le point ' + it('M') + ' (vu par la tranche)', 'start', SUN);
  s += tx(x, 172, 'Les courants de part et d\'autre de Π') + tx(x, 190, 'sont le reflet l\'un de l\'autre.');
  s += tx(x, 222, it('B') + '(' + it('M') + ') est perpendiculaire à Π :') + tx(x, 240, 'il est selon ' + it('e') + sb('θ') + '.');
  return svg(640, 285, s);
})();

// Le contour d'Ampère : cercle de rayon r orienté selon e_theta.
const figAmpere = (() => {
  const cx = 150, cy = 150, a = 30, b = 60, r = 105;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC) + circ(cx, cy, r, C, '6 4') + cOut(cx, cy, C, 5) + tx(cx - 8, cy - 8, it('z'), 'end');
  for (const d of [90, 210, 330]) { const [x, y] = pol(cx, cy, 45, d); s += cOut(x, y, ACC, 5); }
  s += head(cx - 5, cy - r, Math.PI) + head(cx + 5, cy + r, 0);
  const [mx, my] = pol(cx, cy, r, 20), [bx, by] = pol(mx, my, 48, 110), [qx, qy] = pol(cx, cy, 64, 20);
  s += ln(qx, qy, mx, my, C, '3 4') + tx((qx + mx) / 2, (qy + my) / 2 + 16, it('r'), 'middle');
  s += dot(mx, my) + tx(mx + 8, my + 14, it('M')) + arr(mx, my, bx, by) + tx(bx + 9, by + 6, it('B'));
  const x = 320;
  s += tx(x, 96, 'En tirets : le contour d\'Ampère,') + tx(x, 114, 'cercle d\'axe (' + it('Oz') + ') et de rayon ' + it('r') + ',') + tx(x, 132, 'orienté dans le sens de ' + it('e') + sb('θ') + '.');
  s += tx(x, 166, it('B') + ' est tangent au cercle, avec la') + tx(x, 184, 'même norme en tout point du cercle.');
  s += tx(x, 220, 'circulation = ' + it('B') + '(' + it('r') + ') × 2π' + it('r'), 'start', ACC);
  return svg(590, 290, s);
})();

// Le courant enlacé quand le contour est dans le métal.
const figEnlaceMetal = (() => {
  const cx = 150, cy = 145, a = 40, b = 112, r = 78;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC) + circ(cx, cy, r, C, '6 4') + dot(cx, cy, C, 2);
  for (let d = 0; d < 360; d += 60) { const [x, y] = pol(cx, cy, 59, d); s += cOut(x, y, SUN, 5); }
  for (let d = 22; d < 360; d += 45) { const [x, y] = pol(cx, cy, 95, d); s += cOut(x, y, ACC, 5); }
  const [ax, ay] = pol(cx, cy, a, 150), [rx, ry] = pol(cx, cy, r, 30);
  s += ln(cx, cy, ax, ay) + tx(cx - 14, cy + 4, it('a'), 'middle') + ln(cx, cy, rx, ry, C, '3 4') + tx(cx + 22, cy - 2, it('r'), 'middle');
  const x = 310;
  s += tx(x, 80, 'En tirets : le contour, de rayon ' + it('r') + '.');
  s += tx(x, 114, 'En jaune : le courant enlacé, celui', 'start', SUN) + tx(x, 132, 'de la couronne entre ' + it('a') + ' et ' + it('r') + ',', 'start', SUN) + tx(x, 150, 'd\'aire π' + it('r') + '² − π' + it('a') + '².', 'start', SUN);
  s += tx(x, 184, 'En bleu : le courant du métal qui', 'start', ACC) + tx(x, 202, 'reste hors du contour (pas compté).', 'start', ACC);
  s += tx(x, 236, 'Cavité : aucun courant.');
  return svg(580, 285, s);
})();

// Allure de B(r).
const figBplot = (() => {
  const x0 = 90, yb = 230, u = 100, H = 160;
  let s = arr(x0, yb, 560, yb) + tx(566, yb + 4, it('r')) + arr(x0, yb, x0, 22) + tx(x0 + 10, 28, it('B'));
  let d = `M${x0} ${yb - 1.5} L${x0 + u} ${yb - 1.5} `;
  for (let i = 1; i <= 20; i++) { const r = 1 + i / 20; d += `L${n1(x0 + u * r)} ${n1(yb - H * (2 / r) * (r * r - 1) / 3)} `; }
  for (let i = 1; i <= 26; i++) { const r = 2 + i / 10; d += `L${n1(x0 + u * r)} ${n1(yb - H * 2 / r)} `; }
  s += path(d, ACC);
  s += ln(x0, yb - H, x0 + 2 * u, yb - H, C, '3 4') + ln(x0 + 2 * u, yb - H, x0 + 2 * u, yb, C, '3 4');
  s += tx(x0 - 8, yb - H + 4, '2·10⁻⁴ T', 'end') + tx(x0 - 8, yb + 4, '0', 'end') + tx(x0 + u, yb + 18, it('a'), 'middle') + tx(x0 + 2 * u, yb + 18, it('b'), 'middle');
  s += dot(x0 + u, yb - 1.5, SUN) + dot(x0 + 2 * u, yb - H, SUN) + tx(x0 + 2 * u + 10, yb - H - 6, 'pas de saut, ni en ' + it('a') + ' ni en ' + it('b'), 'start', SUN);
  s += tx(x0 + u / 2, yb - 12, it('B') + ' = 0', 'middle', ACC) + tx(x0 + 1.5 * u - 12, 130, 'métal', 'end', ACC) + tx(x0 + 2.9 * u, 96, 'en 1/' + it('r') + ' (comme un fil)', 'start', ACC);
  return svg(600, 262, s);
})();

// La force de Laplace sur le fil.
const figLaplace = (() => {
  const cx = 120, cy = 150, xf = 360;
  let s = circ(cx, cy, 22, ACC) + circ(cx, cy, 44, ACC) + dot(cx, cy, C, 2);
  for (const d of [45, 135, 225, 315]) { const [x, y] = pol(cx, cy, 33, d); s += cOut(x, y, ACC, 4); }
  s += tx(cx, 92, 'tube : ' + it('I') + ' vers toi', 'middle', ACC);
  s += cOut(xf, cy, SUN) + tx(xf - 8, cy + 28, 'fil : ' + it('I') + '′ vers toi', 'end', SUN);
  s += arr(xf, cy - 9, xf, 72) + tx(xf + 9, 84, it('B') + '(' + it('d') + ')');
  s += arr(xf - 9, cy, xf - 80, cy, SUN) + tx(xf - 46, cy - 9, it('F'), 'middle', SUN);
  s += arr(xf + 9, cy, xf + 55, cy, C, '4 3') + tx(xf + 60, cy + 4, it('e') + sb('r'));
  s += ln(cx, cy + 48, cx, 228, C, '3 4') + ln(xf, cy + 34, xf, 228, C, '3 4') + darr(cx, 220, xf, 220) + tx((cx + xf) / 2, 240, it('d'), 'middle');
  const x = 470;
  s += tx(x, 100, 'ℓ : vers toi (' + it('e') + sb('z') + ')') + tx(x, 126, it('B') + ' : vers le haut (' + it('e') + sb('θ') + ')');
  s += tx(x, 152, it('F') + ' : selon −' + it('e') + sb('r') + ',', 'start', SUN) + tx(x, 170, 'donc vers le tube', 'start', SUN);
  return svg(660, 255, s);
})();

return {
  'em-partiel4': {
    // ------------------------------------------------------------ Exercice 1
    '0.0': [
      { t: String.raw`Comment démarrer : lire le mot « densité »`, b: [
        { p: String.raw`Une densité de charge, c'est toujours « une charge divisée par la taille de l'objet qui la porte ». Il suffit de savoir si l'objet est un volume, une surface ou une ligne.` },
        { list: [
          String.raw`$\rho_0$ : densité volumique, des coulombs par mètre cube, $\mathrm{C\cdot m^{-3}}$ ;`,
          String.raw`$\sigma$ : densité surfacique, des coulombs par mètre carré, $\mathrm{C\cdot m^{-2}}$.`,
        ] },
        { p: String.raw`Dans l'autre sens : charge = densité fois taille. Comme les densités sont uniformes (la même partout), il n'y a pas d'intégrale, juste une multiplication.` },
      ] },
      { t: String.raw`La boule : densité volumique fois volume`, b: [
        { p: String.raw`La boule est pleine de charges. Sa taille est un volume, celui d'une boule de rayon $R_1$ : $\dfrac{4}{3}\pi R_1^3$.` },
        { f: String.raw`Q_1 = \rho_0\times\frac{4}{3}\pi R_1^3` },
      ] },
      { t: String.raw`La sphère : densité surfacique fois aire`, b: [
        { p: String.raw`La sphère est une peau très mince : les charges sont dessus, pas dedans. Sa taille est une aire, celle d'une sphère de rayon $R_2$ : $4\pi R_2^2$.` },
        { f: String.raw`Q_2 = \sigma\times 4\pi R_2^2` },
        { p: String.raw`$Q_2$ a le signe de $\sigma$, que l'énoncé laisse libre.` },
      ] },
      { t: String.raw`Contrôle par les unités`, b: [
        { p: String.raw`$\mathrm{C\cdot m^{-3}}\times\mathrm{m^{3}} = \mathrm{C}$ pour $Q_1$, et $\mathrm{C\cdot m^{-2}}\times\mathrm{m^{2}} = \mathrm{C}$ pour $Q_2$. Les deux résultats sont bien des charges.` },
        { warn: String.raw`Le piège est de mélanger les deux formules de géométrie : $\dfrac{4}{3}\pi R^3$ est un volume (puissance 3), $4\pi R^2$ est une aire (puissance 2). La puissance de $R$ te dit laquelle est laquelle.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`La méthode, toujours dans le même ordre`, b: [
        { p: String.raw`Tu ne calcules rien ici. Tu réponds à deux questions séparées, avec deux outils différents :` },
        { list: [
          String.raw`la direction du champ : avec les plans de symétrie des charges qui passent par $M$. Rappel de cours : $\vec E(M)$ est contenu dans tout plan de symétrie des charges passant par $M$ ;`,
          String.raw`la variable : avec les invariances. Si la distribution ne change pas quand on fait varier une coordonnée, la norme du champ ne dépend pas de cette coordonnée.`,
        ] },
      ] },
      { t: String.raw`Symétries : chercher les plans qui passent par M`, b: [
        { svg: figSymSph, cap: String.raw`Deux des plans de symétrie passant par $M$. Tous ceux qui contiennent la droite $(OM)$ conviennent.` },
        { p: String.raw`Prends un plan qui contient la droite $(OM)$. Il passe par le centre $O$, donc il coupe la boule et la sphère en deux moitiés qui sont le reflet l'une de l'autre : c'est un plan de symétrie des charges. Et il y en a une infinité (tous ceux qui tournent autour de la droite $(OM)$).` },
        { p: String.raw`$\vec E(M)$ doit être dans chacun de ces plans à la fois. La seule direction commune à tous est leur intersection, la droite $(OM)$. Or la direction de $O$ vers $M$, c'est $\vec u_r$ : le champ est porté par $\vec u_r$.` },
      ] },
      { t: String.raw`Invariances : chercher ce qui ne change rien`, b: [
        { p: String.raw`En coordonnées sphériques, un point est repéré par $r$ (distance à $O$) et par deux angles $\theta$ et $\varphi$. Fais tourner la boule et la sphère autour de $O$, de n'importe quel angle : tu retrouves exactement la même distribution.` },
        { p: String.raw`Changer $\theta$ ou $\varphi$ ne change donc rien : la norme du champ ne dépend ni de $\theta$ ni de $\varphi$. Il ne reste que $r$.` },
      ] },
      { t: String.raw`Rassembler les deux résultats`, b: [
        { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
        { p: String.raw`Cette écriture contient tout : la direction ($\vec u_r$) et la variable ($r$). $E(r)$ est un nombre qui peut être positif ou négatif, tu le trouveras avec le théorème de Gauss.` },
        { warn: String.raw`Sur ta copie, écris les deux arguments : « tout plan contenant $(OM)$ est plan de symétrie » pour la direction, « invariance par toute rotation de centre $O$ » pour la variable. « C'est radial parce que c'est sphérique » ne donne pas les points.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`L'énoncé du théorème, mot par mot`, b: [
        { f: String.raw`\Phi = \oiint_S \vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0}` },
        { list: [
          String.raw`$S$ est une surface fermée (elle sépare un dedans d'un dehors), que tu choisis toi-même ;`,
          String.raw`$d\vec S$ est un petit morceau de cette surface, orienté vers l'extérieur ;`,
          String.raw`$Q_{\text{int}}$ est la charge qui se trouve à l'intérieur de $S$, et rien d'autre.`,
        ] },
        { p: String.raw`En une phrase : le flux de $\vec E$ sortant d'une surface fermée vaut la charge intérieure divisée par $\varepsilon_0$.` },
      ] },
      { t: String.raw`Choisir la surface : celle qui rend le flux facile`, b: [
        { p: String.raw`Tu veux que l'intégrale se réduise à une multiplication. Il faut pour cela une surface fermée qui passe par $M$, sur laquelle $\vec E$ est parallèle à $d\vec S$ et garde la même norme.` },
        { p: String.raw`Tu sais que $\vec E = E(r)\,\vec u_r$ : la norme est la même partout où $r$ est le même. L'ensemble des points à la distance $r$ de $O$ est la sphère de centre $O$ et de rayon $r$. C'est elle, la surface de Gauss.` },
        { svg: figGaussSph, cap: String.raw`La surface de Gauss (en tirets) est une sphère imaginaire. Ici elle est dessinée entre la boule et la sphère chargée, mais le calcul du flux est le même quel que soit $r$.` },
      ] },
      { t: String.raw`Le flux, ligne par ligne`, b: [
        { p: String.raw`Sur la sphère, la normale sortante est $\vec u_r$, donc $d\vec S = dS\,\vec u_r$. On fait le produit scalaire, avec $\vec u_r\cdot\vec u_r = 1$ :` },
        { f: String.raw`\vec E\cdot d\vec S = E(r)\,\vec u_r\cdot dS\,\vec u_r = E(r)\,dS` },
        { p: String.raw`Tous les points de la surface ont le même $r$, donc $E(r)$ est une constante pour l'intégrale : on la sort. Il reste la somme des $dS$, qui est l'aire de la sphère de rayon $r$ :` },
        { f: String.raw`\Phi = \oiint_S E(r)\,dS = E(r)\oiint_S dS = E(r)\times 4\pi r^2` },
      ] },
      { t: String.raw`Ce qu'il faut retenir de cette étape`, b: [
        { p: String.raw`Le membre de gauche du théorème est réglé une fois pour toutes : $\Phi = E(r)\times 4\pi r^2$, que $M$ soit dans la boule, entre les deux, ou dehors. À la question suivante, il ne restera qu'à compter la charge intérieure.` },
        { warn: String.raw`Le rayon de la surface de Gauss est $r$, la distance $OM$. Ce n'est ni $R_1$ ni $R_2$ : ces deux-là sont les rayons des objets chargés, ils ne bougent pas. $r$, lui, est la variable.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Le plan : un seul flux, trois charges intérieures`, b: [
        { p: String.raw`Le théorème de Gauss s'écrit dans les trois zones $E(r)\times 4\pi r^2 = \dfrac{Q_{\text{int}}}{\varepsilon_0}$. Pour chaque zone, tu te poses une seule question : qu'y a-t-il à l'intérieur de ma sphère de rayon $r$ ?` },
        { svg: figZones, cap: String.raw`La sphère de Gauss (en tirets) dans chacune des trois zones, et la charge qu'elle contient.` },
      ] },
      { t: String.raw`Zone 1, dans la boule : la charge intérieure dépend de r`, b: [
        { p: String.raw`Pour $r \lt R_1$, la sphère de Gauss est à l'intérieur de la boule. Elle ne contient qu'une partie des charges : celles de la petite boule de rayon $r$. Densité fois volume, avec le rayon $r$ :` },
        { f: String.raw`Q_{\text{int}} = \rho_0\times\frac{4}{3}\pi r^3` },
        { p: String.raw`On écrit le théorème, puis on isole $E(r)$ en divisant les deux membres par $4\pi r^2$ :` },
        { f: String.raw`E(r)\times 4\pi r^2 = \frac{\rho_0}{\varepsilon_0}\times\frac{4}{3}\pi r^3` },
        { f: String.raw`E(r) = \frac{\rho_0}{\varepsilon_0}\times\frac{4\pi r^3}{3\times 4\pi r^2} = \frac{\rho_0\,r}{3\varepsilon_0}`, n: String.raw`Les $4\pi$ se simplifient, et $r^3/r^2 = r$.` },
      ] },
      { t: String.raw`Zone 2, entre la boule et la sphère : toute la boule, rien d'autre`, b: [
        { p: String.raw`Pour $R_1 \lt r \lt R_2$, la sphère de Gauss a avalé toute la boule, mais la sphère chargée de rayon $R_2$ est encore dehors. Donc $Q_{\text{int}} = Q_1$, qui ne dépend plus de $r$.` },
        { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q_1}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q_1}{4\pi\varepsilon_0\,r^2}` },
        { p: String.raw`Si on veut l'écrire avec $\rho_0$, on remplace $Q_1 = \rho_0\times\dfrac{4}{3}\pi R_1^3$ :` },
        { f: String.raw`E(r) = \frac{\rho_0\times 4\pi R_1^3}{3\times 4\pi\varepsilon_0\,r^2} = \frac{\rho_0\,R_1^3}{3\varepsilon_0\,r^2}` },
      ] },
      { t: String.raw`Zone 3, à l'extérieur : tout est dedans`, b: [
        { p: String.raw`Pour $r \gt R_2$, la sphère de Gauss contient la boule et la sphère chargée : $Q_{\text{int}} = Q_1 + Q_2$. Même calcul que dans la zone 2, avec cette nouvelle charge :` },
        { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q_1 + Q_2}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q_1 + Q_2}{4\pi\varepsilon_0\,r^2}` },
      ] },
      { t: String.raw`Contrôle : raccord en R1 et formule connue`, b: [
        { p: String.raw`En $r = R_1$, la formule de la zone 1 donne $\dfrac{\rho_0 R_1}{3\varepsilon_0}$, et celle de la zone 2 donne $\dfrac{\rho_0 R_1^3}{3\varepsilon_0 R_1^2} = \dfrac{\rho_0 R_1}{3\varepsilon_0}$. Les deux se rejoignent : bon signe.` },
        { p: String.raw`Dans les zones 2 et 3, tu reconnais $\dfrac{Q}{4\pi\varepsilon_0 r^2}$, le champ d'une charge ponctuelle placée en $O$. Vue de l'extérieur, une distribution à symétrie sphérique agit comme si toute sa charge était au centre.` },
        { warn: String.raw`L'erreur la plus fréquente : écrire $Q_{\text{int}} = Q_1$ dans la boule. Pour $r \lt R_1$, la surface de Gauss ne contient pas toute la boule, il faut le volume de rayon $r$, pas $R_1$.` },
      ] },
    ],
    '0.4': [
      { t: String.raw`Annuler le champ extérieur : une condition sur la charge totale`, b: [
        { p: String.raw`Pour $r \gt R_2$, $E(r) = \dfrac{Q_1 + Q_2}{4\pi\varepsilon_0 r^2}$. Le dénominateur ne peut pas être infini, donc le champ est nul seulement si le numérateur est nul :` },
        { f: String.raw`Q_1 + Q_2 = 0 \quad\Longleftrightarrow\quad Q_2 = -Q_1` },
        { p: String.raw`Pour $\sigma$, on reprend la première question, $Q_2 = \sigma\times 4\pi R_2^2$, et on isole $\sigma$ :` },
        { f: String.raw`\sigma = \frac{Q_2}{4\pi R_2^2} = -\frac{Q_1}{4\pi R_2^2}` },
        { p: String.raw`$\sigma$ est négative : la sphère porte une charge opposée à celle de la boule.` },
      ] },
      { t: String.raw`Préparer l'application numérique`, b: [
        { p: String.raw`Les deux valeurs demandées se calculent avec la même formule, $E = \dfrac{Q_1}{4\pi\varepsilon_0\,r^2}$ : elle est valable de $R_1$ à $R_2$, bornes comprises côté intérieur. Calcule d'abord le morceau commun, avec $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ et $Q_1 = 2\ \mathrm{nC} = 2\cdot 10^{-9}\ \mathrm{C}$ :` },
        { f: String.raw`\frac{Q_1}{4\pi\varepsilon_0} = 9\cdot 10^{9}\times 2\cdot 10^{-9} = 18\times 10^{9-9} = 18\ \mathrm{V\cdot m}` },
        { p: String.raw`Puis les rayons au carré, en mètres :` },
        { f: String.raw`R_1^2 = (3\cdot 10^{-2})^2 = 9\cdot 10^{-4}\ \mathrm{m^2} \qquad R_2^2 = (6\cdot 10^{-2})^2 = 36\cdot 10^{-4}\ \mathrm{m^2}` },
      ] },
      { t: String.raw`Les deux valeurs du champ`, b: [
        { f: String.raw`E(R_1) = \frac{18}{9\cdot 10^{-4}} = \frac{18}{9}\times 10^{4} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { f: String.raw`E(R_2^-) = \frac{18}{36\cdot 10^{-4}} = \frac{18}{36}\times 10^{4} = 0{,}5\cdot 10^{4} = 5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Rappel : diviser par $10^{-4}$, c'est multiplier par $10^{4}$. Contrôle : $R_2 = 2R_1$ et le champ est en $\dfrac{1}{r^2}$, donc il doit être divisé par $4$. On a bien $2\cdot 10^{4}/4 = 5\cdot 10^{3}$.` },
        { warn: String.raw`$3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$, et le carré porte aussi sur la puissance de dix : $(10^{-2})^2 = 10^{-4}$, pas $10^{-2}$.` },
      ] },
      { t: String.raw`Continuité : comparer les valeurs de chaque côté`, b: [
        { p: String.raw`Être continu en un point, c'est avoir la même valeur juste avant et juste après.` },
        { list: [
          String.raw`En $r = R_1$ : juste avant, $\dfrac{\rho_0 R_1}{3\varepsilon_0}$ ; juste après, $\dfrac{\rho_0 R_1^3}{3\varepsilon_0 R_1^2} = \dfrac{\rho_0 R_1}{3\varepsilon_0}$. Même valeur : le champ est continu.`,
          String.raw`En $r = R_2$ : juste avant, $5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$ ; juste après, $0$ (on a choisi $Q_2 = -Q_1$). Le champ saute : il est discontinu.`,
        ] },
        { svg: figEplot, cap: String.raw`Allure de $E(r)$ dans le cas $Q_2 = -Q_1$ : une droite, puis une décroissance en $1/r^2$, puis zéro.` },
      ] },
      { t: String.raw`Pourquoi un saut en R2 et pas en R1`, b: [
        { p: String.raw`Rappel de cours : le champ est continu à la traversée d'une charge en volume, et il fait un saut de $\dfrac{\sigma}{\varepsilon_0}$ à la traversée d'une surface chargée. En $R_1$ on traverse le bord d'un volume chargé, en $R_2$ on traverse une surface chargée.` },
        { p: String.raw`Contrôle du saut avec la valeur de $\sigma$ trouvée plus haut :` },
        { f: String.raw`\frac{|\sigma|}{\varepsilon_0} = \frac{Q_1}{4\pi\varepsilon_0\,R_2^2} = \frac{18}{36\cdot 10^{-4}} = 5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`C'est exactement la hauteur du saut, de $5\cdot 10^{3}$ à $0$.` },
      ] },
    ],
    // ------------------------------------------------------------ Exercice 2
    '1.0': [
      { t: String.raw`L'unité de la densité et la charge totale`, b: [
        { p: String.raw`L'anneau est un fil : sa taille est une longueur. $\lambda$ est donc une charge par unité de longueur, en $\mathrm{C\cdot m^{-1}}$.` },
        { p: String.raw`$\lambda$ est uniforme, donc charge = densité fois longueur. La longueur de l'anneau est le périmètre d'un cercle de rayon $R$, soit $2\pi R$ :` },
        { f: String.raw`Q = \lambda\times 2\pi R` },
        { p: String.raw`Contrôle : $\mathrm{C\cdot m^{-1}}\times\mathrm{m} = \mathrm{C}$.` },
      ] },
      { t: String.raw`Direction du champ : chercher les plans de symétrie passant par M`, b: [
        { p: String.raw`Rappel de cours : $\vec E(M)$ est contenu dans tout plan de symétrie des charges qui passe par $M$. Ici $M$ est sur l'axe $(Oz)$.` },
        { p: String.raw`Prends un plan qui contient l'axe $(Oz)$. Il coupe l'anneau en deux demi-cercles qui sont le reflet l'un de l'autre : c'est un plan de symétrie des charges, et il passe par $M$. Il y en a une infinité, tous ceux qui tournent autour de l'axe.` },
        { p: String.raw`$\vec E(M)$ est dans tous ces plans à la fois, donc sur leur intersection, qui est l'axe $(Oz)$ :` },
        { f: String.raw`\vec E(M) = E(z)\,\vec u_z` },
      ] },
      { t: String.raw`Le voir sur un dessin : deux points opposés`, b: [
        { svg: figSymAnneau, cap: String.raw`Les champs créés en $M$ par deux points opposés $P$ et $P'$ : leur somme est sur l'axe.` },
        { p: String.raw`Chaque point $P$ de l'anneau a un point opposé $P'$. Leurs deux champs en $M$ penchent de façon symétrique : ce qui part vers la gauche compense ce qui part vers la droite. En regroupant tout l'anneau par paires, il ne reste que du $\vec u_z$.` },
        { warn: String.raw`Cet argument ne marche que si $M$ est sur l'axe. Ailleurs, il n'y a plus assez de plans de symétrie, le champ a une partie radiale, et le théorème de Gauss est inutilisable. C'est pour cela que la suite passe par un calcul direct du potentiel.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Le plan : découper, écrire un petit potentiel, additionner`, b: [
        { p: String.raw`Pas de Gauss ici (pas assez de symétrie). On utilise le calcul direct : on découpe l'anneau en morceaux minuscules, chacun de charge $dq$, assez petits pour être traités comme des charges ponctuelles.` },
        { p: String.raw`Rappel de cours : une charge ponctuelle $q$ crée à la distance $d$ le potentiel $V = \dfrac{q}{4\pi\varepsilon_0\,d}$ (avec $V = 0$ à l'infini). Il faut donc d'abord la distance entre le morceau, placé en $P$, et le point $M$.` },
      ] },
      { t: String.raw`La distance PM par Pythagore`, b: [
        { svg: figTriangle, cap: String.raw`$O$ est le centre de l'anneau, $P$ un point de l'anneau, $M$ le point de l'axe.` },
        { p: String.raw`$OP$ est un rayon de l'anneau, dans le plan $z = 0$. $OM$ est sur l'axe, perpendiculaire à ce plan. L'angle en $O$ est donc droit, et $PM$ est l'hypoténuse :` },
        { f: String.raw`PM^2 = OP^2 + OM^2 = R^2 + z^2 \quad\Longrightarrow\quad PM = \sqrt{R^2 + z^2}` },
        { p: String.raw`Ça marche aussi pour $z$ négatif, puisque $z$ est au carré.` },
      ] },
      { t: String.raw`Le potentiel créé par un seul morceau`, b: [
        { p: String.raw`On applique la formule de la charge ponctuelle, avec la charge $dq$ et la distance $PM$ :` },
        { f: String.raw`dV = \frac{dq}{4\pi\varepsilon_0\,PM} = \frac{dq}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}` },
      ] },
      { t: String.raw`Additionner tous les morceaux`, b: [
        { p: String.raw`Le potentiel total est la somme des $dV$ de tous les morceaux, c'est-à-dire une intégrale sur l'anneau. Regarde ce qui change d'un morceau à l'autre : rien, sauf $dq$. $R$ et $z$ sont les mêmes pour tous les points $P$. Tout le reste est une constante, qu'on sort de l'intégrale :` },
        { f: String.raw`V(M) = \int_{\text{anneau}} dV = \frac{1}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}\int_{\text{anneau}} dq` },
        { p: String.raw`La somme de tous les $dq$ est la charge totale de l'anneau, $Q$ :` },
        { f: String.raw`V(M) = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}` },
      ] },
      { t: String.raw`Si tu veux poser l'intégrale explicitement`, b: [
        { p: String.raw`Un petit arc de l'anneau vu sous l'angle $d\theta$ a pour longueur $R\,d\theta$, donc pour charge $dq = \lambda\,R\,d\theta$. Pour faire tout le tour, $\theta$ va de $0$ à $2\pi$ :` },
        { f: String.raw`\int_{\text{anneau}} dq = \int_0^{2\pi}\lambda\,R\,d\theta = \lambda\,R\,\big[\theta\big]_0^{2\pi} = \lambda\,R\times 2\pi = Q` },
        { p: String.raw`On retrouve la charge totale de la première question.` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`C'est la formule $\dfrac{Q}{4\pi\varepsilon_0\,d}$ d'une charge ponctuelle, avec $d = PM$ : logique, toutes les charges sont à la même distance de $M$. Et $V$ est positif pour $Q$ positive, maximal en $z = 0$ (là où la racine est la plus petite).` },
        { warn: String.raw`Le potentiel est un nombre : on additionne les $dV$ tels quels, sans projeter. Pour le champ, il aurait fallu projeter chaque $d\vec E$ sur l'axe. C'est pour cela que l'énoncé fait calculer $V$ d'abord.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`L'outil : le champ est l'opposé de la pente du potentiel`, b: [
        { p: String.raw`Rappel de cours : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Sur l'axe, tu sais déjà que le champ est selon $\vec u_z$ (première question). Il ne reste qu'une composante à calculer, et elle s'obtient en dérivant $V$ par rapport à $z$ :` },
        { f: String.raw`E(z) = -\frac{dV}{dz}` },
        { p: String.raw`Tu as $V(z)$ en tout point de l'axe : il suffit de dériver.` },
      ] },
      { t: String.raw`Préparer la dérivée : écrire la racine comme une puissance`, b: [
        { p: String.raw`On isole la constante $K = \dfrac{Q}{4\pi\varepsilon_0}$ et on écrit $\dfrac{1}{\sqrt{X}} = X^{-1/2}$ :` },
        { f: String.raw`V(z) = K\,(R^2 + z^2)^{-1/2}` },
        { p: String.raw`C'est de la forme $u^n$ avec $u = R^2 + z^2$ et $n = -\dfrac12$. Rappel : la dérivée de $u^n$ est $n\,u'\,u^{n-1}$.` },
      ] },
      { t: String.raw`Dériver, une chose à la fois`, b: [
        { list: [
          String.raw`$u = R^2 + z^2$, donc $u' = 2z$ ($R$ est une constante) ;`,
          String.raw`$n - 1 = -\dfrac12 - 1 = -\dfrac32$.`,
        ] },
        { f: String.raw`\frac{dV}{dz} = K\times\left(-\frac12\right)\times 2z\times(R^2 + z^2)^{-3/2} = -\frac{K\,z}{(R^2 + z^2)^{3/2}}`, n: String.raw`Le $\frac12$ et le $2$ se simplifient.` },
      ] },
      { t: String.raw`Mettre le signe moins du gradient`, b: [
        { p: String.raw`$E = -\dfrac{dV}{dz}$ : moins par moins donne plus. On remet $K = \dfrac{Q}{4\pi\varepsilon_0}$ :` },
        { f: String.raw`\vec E(M) = \frac{Q\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}\,\vec u_z` },
        { p: String.raw`Contrôle du signe, avec $Q$ positive : pour $z$ positif le champ est selon $+\vec u_z$, pour $z$ négatif selon $-\vec u_z$. Dans les deux cas il s'éloigne de l'anneau, comme le champ de toute charge positive.` },
      ] },
      { t: String.raw`Au centre O : par la formule, puis par la symétrie`, b: [
        { p: String.raw`Par la formule : en $O$, $z = 0$. Le numérateur $Q\,z$ est nul, le dénominateur vaut $R^3$ (non nul), donc $\vec E(O) = \vec 0$.` },
        { p: String.raw`Par la symétrie : le plan $z = 0$, celui de l'anneau, est un plan de symétrie des charges et il passe par $O$. Le champ en $O$ doit être dans ce plan. Mais il doit aussi être sur l'axe, qui est perpendiculaire à ce plan. Le seul vecteur qui vérifie les deux est le vecteur nul.` },
        { p: String.raw`Autre façon de le dire, avec le schéma de la première question : en $O$, les champs de deux points opposés $P$ et $P'$ sont exactement opposés, ils s'annulent deux à deux.` },
        { warn: String.raw`Champ nul ne veut pas dire potentiel nul. En $O$, $V(O) = \dfrac{Q}{4\pi\varepsilon_0 R}$ : c'est même le maximum de $V$ sur l'axe. Et c'est cohérent : à un maximum, la dérivée est nulle, donc $E = -\dfrac{dV}{dz} = 0$.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`Ce que veut dire « très loin » dans les formules`, b: [
        { p: String.raw`$z \gg R$ signifie que $R$ est négligeable devant $z$. Dans une somme, on supprime alors le petit terme devant le grand : $R^2 + z^2 \approx z^2$.` },
        { f: String.raw`\sqrt{R^2 + z^2} \approx \sqrt{z^2} = z \qquad\qquad (R^2 + z^2)^{3/2} \approx (z^2)^{3/2} = z^3`, n: String.raw`On a pris $z \gt 0$, donc $\sqrt{z^2} = z$.` },
        { warn: String.raw`On ne néglige un terme que dans une somme, devant un terme beaucoup plus grand. On ne remplace jamais $R$ par zéro dans un produit ou tout seul.` },
      ] },
      { t: String.raw`Reporter dans le potentiel et dans le champ`, b: [
        { f: String.raw`V(M) = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + z^2}} \approx \frac{Q}{4\pi\varepsilon_0\,z}` },
        { f: String.raw`E(M) = \frac{Q\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}} \approx \frac{Q\,z}{4\pi\varepsilon_0\,z^3} = \frac{Q}{4\pi\varepsilon_0\,z^2}`, n: String.raw`Un $z$ du haut se simplifie avec un $z$ du bas.` },
      ] },
      { t: String.raw`Reconnaître le modèle`, b: [
        { p: String.raw`$\dfrac{Q}{4\pi\varepsilon_0\,z}$ et $\dfrac{Q}{4\pi\varepsilon_0\,z^2}$ sont le potentiel et le champ d'une charge ponctuelle $Q$ placée en $O$, vue à la distance $z$. Le rayon $R$ a disparu : de très loin, on ne distingue plus la forme de l'anneau, il ressemble à un point.` },
        { p: String.raw`C'est un contrôle utile pour n'importe quelle distribution de charge totale non nulle : loin d'elle, tu dois retrouver la charge ponctuelle.` },
      ] },
    ],
    '1.4': [
      { t: String.raw`Préparer : la constante et les distances, en mètres`, b: [
        { p: String.raw`Les trois valeurs demandées contiennent $\dfrac{Q}{4\pi\varepsilon_0}$. Calcule-le une fois, avec $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ et $Q = 2\cdot 10^{-9}\ \mathrm{C}$ :` },
        { f: String.raw`\frac{Q}{4\pi\varepsilon_0} = 9\cdot 10^{9}\times 2\cdot 10^{-9} = 18\ \mathrm{V\cdot m}` },
        { p: String.raw`Puis la distance $\sqrt{R^2 + z^2}$ en chaque point. En $O$ : $z = 0$, il reste $R = 6\cdot 10^{-2}\ \mathrm{m}$. En $M_1$, garde les centimètres le temps de la racine :` },
        { f: String.raw`\sqrt{R^2 + z_1^2} = \sqrt{6^2 + 8^2}\ \mathrm{cm} = \sqrt{36 + 64}\ \mathrm{cm} = \sqrt{100}\ \mathrm{cm} = 10\ \mathrm{cm} = 0{,}1\ \mathrm{m}`, n: String.raw`C'est le triangle 3, 4, 5 multiplié par 2 : les valeurs sont choisies pour tomber juste.` },
      ] },
      { t: String.raw`Les deux potentiels`, b: [
        { p: String.raw`Formule : $V = \dfrac{Q}{4\pi\varepsilon_0}\times\dfrac{1}{\sqrt{R^2 + z^2}}$, donc $18$ divisé par la distance.` },
        { f: String.raw`V(O) = \frac{18}{6\cdot 10^{-2}} = \frac{18}{6}\times 10^{2} = 300\ \mathrm{V}` },
        { f: String.raw`V(M_1) = \frac{18}{0{,}1} = 18\times 10 = 180\ \mathrm{V}` },
        { p: String.raw`Contrôle : $V(O)$ est plus grand que $V(M_1)$, normal, le potentiel est maximal au centre.` },
      ] },
      { t: String.raw`Le champ en M1`, b: [
        { p: String.raw`Formule : $E = \dfrac{Q}{4\pi\varepsilon_0}\times\dfrac{z_1}{(R^2 + z_1^2)^{3/2}}$. La puissance $\dfrac32$ veut dire « la racine, puis au cube » : $(R^2 + z_1^2)^{3/2} = (0{,}1)^3 = 10^{-3}\ \mathrm{m^3}$.` },
        { f: String.raw`E(M_1) = \frac{18\times 8\cdot 10^{-2}}{10^{-3}} = \frac{1{,}44}{10^{-3}} = 1{,}44\cdot 10^{3} = 1440\ \mathrm{V\cdot m^{-1}}`, n: String.raw`$18\times 8 = 144$, donc $18\times 8\cdot 10^{-2} = 1{,}44$.` },
        { warn: String.raw`Dans $V$, la distance est à la puissance 1. Dans $E$, elle est au cube, avec un $z$ au numérateur. Ne recopie pas l'une pour l'autre.` },
      ] },
      { t: String.raw`Le travail : passer par l'énergie potentielle`, b: [
        { p: String.raw`Rappel de cours : une charge $q'$ placée au potentiel $V$ a l'énergie potentielle $E_p = q'\,V$. Quand elle va de $M_1$ à $O$, la force électrique fournit le travail $W_{\text{él}} = q'\,\big(V(M_1) - V(O)\big)$ (départ moins arrivée).` },
        { p: String.raw`« Lentement » veut dire sans vitesse : l'opérateur compense exactement la force électrique à chaque instant. Son travail est donc l'opposé :` },
        { f: String.raw`W_{\text{op}} = -W_{\text{él}} = q'\,\big(V(O) - V(M_1)\big)`, n: String.raw`Arrivée moins départ : c'est la variation d'énergie potentielle de la charge.` },
        { svg: figTravail, cap: String.raw`La force électrique repousse $q'$ loin de l'anneau. L'opérateur pousse dans l'autre sens, celui du déplacement.` },
      ] },
      { t: String.raw`La valeur, puis le signe`, b: [
        { f: String.raw`W_{\text{op}} = 10^{-9}\times(300 - 180) = 120\cdot 10^{-9} = 1{,}2\cdot 10^{-7}\ \mathrm{J}` },
        { p: String.raw`Le résultat est positif : l'opérateur fournit de l'énergie. C'est logique, $q'$ et l'anneau sont tous les deux positifs, ils se repoussent, et il faut pousser pour amener $q'$ au centre. L'énergie dépensée est stockée en énergie potentielle : la charge est montée de $180\ \mathrm{V}$ à $300\ \mathrm{V}$.` },
        { warn: String.raw`Ne calcule pas ce travail avec « force fois distance » : le champ n'est pas constant entre $M_1$ et $O$ (il vaut $1440\ \mathrm{V\cdot m^{-1}}$ en $M_1$ et $0$ en $O$). La différence de potentiel fait le calcul à ta place.` },
      ] },
    ],
    // ------------------------------------------------------------ Exercice 3
    '2.0': [
      { t: String.raw`Trois propriétés de cours à réciter`, b: [
        { p: String.raw`« Conducteur en équilibre » veut dire : les charges libres du métal ne bougent plus. Tout le reste en découle, dans cet ordre :` },
        { list: [
          String.raw`si les charges ne bougent plus, c'est qu'aucune force ne les pousse : le champ est nul dans le métal, $\vec E = \vec 0$ ;`,
          String.raw`champ nul dans le métal, donc (par Gauss) pas de charge dans le volume : les charges sont à la surface. Ici elles se placent sur la face tournée vers l'autre armature, attirées par les charges opposées ;`,
          String.raw`champ nul, donc pas de variation de potentiel ($dV = -\vec E\cdot d\vec l = 0$) : le potentiel est le même partout dans une armature, $V_A$ dans $A$ et $V_B$ dans $B$.`,
        ] },
      ] },
      { t: String.raw`La densité surfacique : charge divisée par aire`, b: [
        { p: String.raw`La charge $+Q$ de l'armature $A$ est étalée uniformément sur un disque de rayon $a$, d'aire $S = \pi a^2$. Densité surfacique = charge par unité de surface :` },
        { f: String.raw`\sigma = \frac{Q}{S} = \frac{Q}{\pi a^2}` },
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-2}}$. L'armature $B$ porte $-Q$ sur la même aire, donc la densité $-\sigma$.` },
        { warn: String.raw`L'aire d'un disque est $\pi a^2$. Ce n'est pas $4\pi a^2$ (aire d'une sphère) ni $2\pi a$ (périmètre d'un cercle).` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Le plan : un champ par armature, puis on additionne`, b: [
        { p: String.raw`Principe de superposition : le champ créé par plusieurs distributions est la somme vectorielle des champs que chacune créerait seule. Ici, $\vec E = \vec E_A + \vec E_B$.` },
        { p: String.raw`Le rappel de l'énoncé donne le champ d'un plan seul. Les deux armatures portent $+\sigma$ et $-\sigma$, donc les deux champs ont la même norme, $\dfrac{\sigma}{2\varepsilon_0}$, partout. Seul leur sens change selon l'endroit :` },
        { list: [
          String.raw`le champ de $A$ (chargée $+$) s'éloigne de $A$ ;`,
          String.raw`le champ de $B$ (chargée $-$) pointe vers $B$.`,
        ] },
      ] },
      { t: String.raw`Dessiner les deux champs dans les trois zones`, b: [
        { svg: figSuperp, cap: String.raw`En haut le champ de $A$ seule, en dessous celui de $B$ seule, dans chacune des trois zones.` },
        { p: String.raw`Pour chaque zone, place-toi en un point et demande-toi : de quel côté de $A$ suis-je ? de quel côté de $B$ ? Cela donne le sens de chaque flèche.` },
      ] },
      { t: String.raw`Entre les armatures : les deux champs vont dans le même sens`, b: [
        { p: String.raw`Tu es à droite de $A$ : son champ s'éloigne d'elle, vers $+\vec u_z$. Tu es à gauche de $B$ : son champ va vers elle, donc aussi vers $+\vec u_z$.` },
        { f: String.raw`\vec E = \frac{\sigma}{2\varepsilon_0}\,\vec u_z + \frac{\sigma}{2\varepsilon_0}\,\vec u_z = \frac{2\sigma}{2\varepsilon_0}\,\vec u_z = \frac{\sigma}{\varepsilon_0}\,\vec u_z \qquad (0 \lt z \lt e)` },
      ] },
      { t: String.raw`À l'extérieur : les deux champs sont opposés`, b: [
        { p: String.raw`Pour $z \gt e$ : tu es à droite des deux armatures. Le champ de $A$ s'éloigne de $A$ ($+\vec u_z$), celui de $B$ revient vers $B$ ($-\vec u_z$).` },
        { p: String.raw`Pour $z \lt 0$ : tu es à gauche des deux. Le champ de $A$ s'éloigne de $A$ ($-\vec u_z$), celui de $B$ va vers $B$ ($+\vec u_z$).` },
        { f: String.raw`\vec E = \frac{\sigma}{2\varepsilon_0}\,\vec u_z - \frac{\sigma}{2\varepsilon_0}\,\vec u_z = \vec 0 \qquad (z \lt 0 \ \text{ou}\ z \gt e)` },
      ] },
      { t: String.raw`Bilan et contrôle`, b: [
        { p: String.raw`Le champ est uniforme entre les armatures, de norme $\dfrac{\sigma}{\varepsilon_0}$, dirigé de l'armature positive vers l'armature négative, et nul dehors. Le condensateur garde son champ pour lui.` },
        { p: String.raw`Contrôle : le théorème de Coulomb dit que le champ juste à la surface d'un conducteur vaut $\dfrac{\sigma}{\varepsilon_0}$. C'est bien ce qu'on trouve contre l'armature $A$.` },
        { warn: String.raw`$\dfrac{\sigma}{2\varepsilon_0}$ est le champ d'un seul plan. S'arrêter là, c'est oublier la deuxième armature : entre les deux, il y a un facteur 2.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`L'outil : la circulation du champ donne la tension`, b: [
        { p: String.raw`Rappel de cours : $dV = -\vec E\cdot d\vec l$. En additionnant de $A$ à $B$, on obtient la relation à connaître :` },
        { f: String.raw`\int_A^B \vec E\cdot d\vec l = V_A - V_B = U` },
        { p: String.raw`Tu connais $\vec E$ entre les armatures. Il suffit de choisir un chemin de $A$ à $B$ et de calculer l'intégrale. L'énoncé impose le plus simple : l'axe $(Oz)$, de $z = 0$ à $z = e$.` },
      ] },
      { t: String.raw`Calculer la circulation le long de l'axe`, b: [
        { p: String.raw`Sur l'axe, un petit déplacement s'écrit $d\vec l = dz\,\vec u_z$. Le champ est $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$. Produit scalaire, avec $\vec u_z\cdot\vec u_z = 1$ :` },
        { f: String.raw`\vec E\cdot d\vec l = \frac{\sigma}{\varepsilon_0}\,dz` },
        { p: String.raw`$\dfrac{\sigma}{\varepsilon_0}$ est une constante (champ uniforme) : on la sort de l'intégrale, et $\displaystyle\int_0^e dz = e$.` },
        { f: String.raw`U = \int_0^e \frac{\sigma}{\varepsilon_0}\,dz = \frac{\sigma}{\varepsilon_0}\int_0^e dz = \frac{\sigma\,e}{\varepsilon_0}` },
      ] },
      { t: String.raw`Faire apparaître Q, comme demandé`, b: [
        { p: String.raw`L'énoncé veut $U$ en fonction de $Q$, $e$, $S$, $\varepsilon_0$. On remplace $\sigma$ par $\dfrac{Q}{S}$ (première question) :` },
        { f: String.raw`U = \frac{Q}{S}\times\frac{e}{\varepsilon_0} = \frac{Q\,e}{\varepsilon_0\,S}` },
        { p: String.raw`Contrôle du signe : $U$ est positive, donc $V_A$ est plus grand que $V_B$. Normal, le champ va toujours des potentiels élevés vers les potentiels bas, et il va de $A$ vers $B$.` },
      ] },
      { t: String.raw`La capacité : le rapport Q sur U`, b: [
        { p: String.raw`Définition du cours : $Q = C\,U$, où $Q$ est la charge de l'armature positive. Diviser par une fraction, c'est multiplier par son inverse :` },
        { f: String.raw`C = \frac{Q}{U} = Q\times\frac{\varepsilon_0\,S}{Q\,e} = \frac{\varepsilon_0\,S}{e}` },
        { p: String.raw`$Q$ se simplifie : la capacité ne dépend que de la géométrie ($S$, $e$) et de $\varepsilon_0$. Unité : $\varepsilon_0$ est en $\mathrm{F\cdot m^{-1}}$ et $\dfrac{S}{e}$ en mètres, le produit est en farads.` },
        { warn: String.raw`Si ton expression de $C$ contient encore $Q$ ou $U$, il y a une erreur. Et la formule $U = E\times e$ n'est valable que parce que le champ est uniforme : c'est le cas du condensateur plan, pas des autres.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`Convertir et calculer l'aire en gardant le symbole pi`, b: [
        { p: String.raw`Tout en mètres : $a = 12\ \mathrm{cm} = 12\cdot 10^{-2}\ \mathrm{m}$ et $e = 2\ \mathrm{mm} = 2\cdot 10^{-3}\ \mathrm{m}$.` },
        { f: String.raw`S = \pi a^2 = \pi\times(12\cdot 10^{-2})^2 = 144\pi\cdot 10^{-4}\ \mathrm{m^2}` },
        { p: String.raw`Ne remplace pas $\pi$ par $3{,}14$ : la valeur de $\varepsilon_0$ donnée, $\dfrac{1}{36\pi\cdot 10^{9}}$, contient aussi un $\pi$, et les deux vont se simplifier.` },
      ] },
      { t: String.raw`La capacité`, b: [
        { p: String.raw`D'abord $\varepsilon_0\,S$. Multiplier par $\varepsilon_0$, c'est diviser par $36\pi\cdot 10^{9}$ :` },
        { f: String.raw`\varepsilon_0\,S = \frac{144\pi\cdot 10^{-4}}{36\pi\cdot 10^{9}} = \frac{144}{36}\times 10^{-4-9} = 4\cdot 10^{-13}\ \mathrm{F\cdot m}` },
        { p: String.raw`Puis on divise par $e$ :` },
        { f: String.raw`C = \frac{\varepsilon_0\,S}{e} = \frac{4\cdot 10^{-13}}{2\cdot 10^{-3}} = 2\cdot 10^{-13+3} = 2\cdot 10^{-10}\ \mathrm{F} = 200\ \mathrm{pF}`, n: String.raw`$1\ \mathrm{pF} = 10^{-12}\ \mathrm{F}$, et $2\cdot 10^{-10} = 200\cdot 10^{-12}$.` },
      ] },
      { t: String.raw`La charge sous 300 V`, b: [
        { p: String.raw`Définition de la capacité : $Q = C\,U$.` },
        { f: String.raw`Q = 2\cdot 10^{-10}\times 300 = 600\cdot 10^{-10} = 6\cdot 10^{-8}\ \mathrm{C} = 60\ \mathrm{nC}` },
      ] },
      { t: String.raw`Le champ entre les armatures`, b: [
        { p: String.raw`Le champ est uniforme, donc la question précédente donne $U = E\times e$ (c'est $U = \dfrac{\sigma e}{\varepsilon_0}$ avec $E = \dfrac{\sigma}{\varepsilon_0}$). On isole $E$ :` },
        { f: String.raw`E = \frac{U}{e} = \frac{300}{2\cdot 10^{-3}} = 150\times 10^{3} = 1{,}5\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
      ] },
      { t: String.raw`L'énergie emmagasinée`, b: [
        { p: String.raw`Rappel de cours : $W = \dfrac12\,Q\,U = \dfrac12\,C\,U^2 = \dfrac{Q^2}{2C}$. Les trois formes sont équivalentes (remplace $Q$ par $CU$). Tu as déjà $Q$ et $U$, prends la première :` },
        { f: String.raw`W = \frac12\times 6\cdot 10^{-8}\times 300 = 3\cdot 10^{-8}\times 300 = 900\cdot 10^{-8} = 9\cdot 10^{-6}\ \mathrm{J} = 9\ \mathrm{\mu J}` },
        { p: String.raw`Contrôle avec la deuxième forme : $\dfrac12\times 2\cdot 10^{-10}\times(300)^2 = 10^{-10}\times 9\cdot 10^{4} = 9\cdot 10^{-6}\ \mathrm{J}$. Même résultat.` },
      ] },
      { t: String.raw`La tension maximale`, b: [
        { p: String.raw`La limite porte sur le champ : $E$ ne doit pas dépasser $E_{\max} = 3\cdot 10^{6}\ \mathrm{V\cdot m^{-1}}$. Comme $E = \dfrac{U}{e}$, la tension la plus grande correspond au champ le plus grand :` },
        { f: String.raw`U_{\max} = E_{\max}\times e = 3\cdot 10^{6}\times 2\cdot 10^{-3} = 6\cdot 10^{3} = 6000\ \mathrm{V}` },
        { p: String.raw`Contrôle : sous $300\ \mathrm{V}$ le champ vaut $1{,}5\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$, soit 20 fois moins que la limite. Et $300\times 20 = 6000$ : cohérent.` },
        { warn: String.raw`Ordre de grandeur à connaître : un condensateur plan de cette taille dans le vide fait quelques dizaines ou centaines de picofarads. Si tu trouves des farads, tu as raté une puissance de dix (souvent le carré de $10^{-2}$).` },
      ] },
    ],
    '2.4': [
      { t: String.raw`D'abord : qu'est-ce qui ne peut pas changer ?`, b: [
        { p: String.raw`C'est la seule vraie difficulté de la question. Le générateur est débranché : les armatures ne sont plus reliées à rien. Les charges qu'elles portent ne peuvent ni partir ni arriver. C'est donc la charge qui est constante : $Q = 60\ \mathrm{nC}$.` },
        { p: String.raw`La tension, elle, n'est plus imposée par personne : elle est libre de changer. La méthode est ensuite mécanique : reprendre chaque formule, y mettre $2e$ à la place de $e$, et garder $Q$.` },
        { svg: figAvantApres, cap: String.raw`Avant et après l'écartement : la charge, donc la densité $\sigma$ et le champ, ne changent pas.` },
      ] },
      { t: String.raw`Le champ ne change pas`, b: [
        { p: String.raw`$E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0\,S}$. Regarde la formule : $e$ n'y figure pas. $Q$ et $S$ n'ont pas changé, donc $E$ non plus :` },
        { f: String.raw`E' = E = 1{,}5\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
      ] },
      { t: String.raw`La tension double`, b: [
        { p: String.raw`La tension est le champ fois la distance entre les armatures. Même champ, distance double :` },
        { f: String.raw`U' = E\times 2e = 2\,(E\,e) = 2U = 2\times 300 = 600\ \mathrm{V}` },
      ] },
      { t: String.raw`La capacité est divisée par deux`, b: [
        { f: String.raw`C' = \frac{\varepsilon_0\,S}{2e} = \frac12\times\frac{\varepsilon_0\,S}{e} = \frac{C}{2} = \frac{200}{2} = 100\ \mathrm{pF}` },
        { p: String.raw`Contrôle avec la définition : $\dfrac{Q}{U'} = \dfrac{6\cdot 10^{-8}}{600} = 10^{-10}\ \mathrm{F} = 100\ \mathrm{pF}$. Les deux chemins donnent la même chose.` },
      ] },
      { t: String.raw`L'énergie double`, b: [
        { p: String.raw`On prend la forme avec $Q$ (qui est constante) et la nouvelle tension :` },
        { f: String.raw`W' = \frac12\,Q\,U' = \frac12\,Q\times 2U = 2\times\frac12\,Q\,U = 2W = 18\ \mathrm{\mu J}` },
        { p: String.raw`Contrôle en chiffres : $\dfrac12\times 6\cdot 10^{-8}\times 600 = 3\cdot 10^{-8}\times 600 = 1{,}8\cdot 10^{-5}\ \mathrm{J} = 18\ \mathrm{\mu J}$.` },
      ] },
      { t: String.raw`Le travail de l'opérateur : un bilan d'énergie`, b: [
        { p: String.raw`Le condensateur est isolé : pas de générateur pour lui donner de l'énergie. Son énergie est pourtant passée de $9$ à $18\ \mathrm{\mu J}$. La différence ne peut venir que de l'opérateur :` },
        { f: String.raw`W_{\text{op}} = W' - W = 18 - 9 = 9\ \mathrm{\mu J}` },
        { p: String.raw`Contrôle du signe : les armatures portent des charges opposées, elles s'attirent. Pour les écarter, il faut tirer contre cette attraction, donc fournir un travail positif.` },
        { warn: String.raw`Si tu gardes $U = 300\ \mathrm{V}$, tout est faux. La tension n'est constante que si le générateur reste branché. Débranché, isolé : c'est $Q$ qui est constante.` },
      ] },
    ],
    // ------------------------------------------------------------ Exercice 4
    '3.0': [
      { t: String.raw`L'outil : courant = densité de courant fois section`, b: [
        { p: String.raw`Rappel de cours : l'intensité est le flux de $\vec j$ à travers la section du conducteur. Quand $\vec j$ est uniforme et perpendiculaire à la section, cela se réduit à $I = j\times S$.` },
        { p: String.raw`Tout le travail est donc de trouver $S$ : l'aire de la partie de la coupe où le courant passe vraiment.` },
      ] },
      { t: String.raw`La section du métal : une couronne`, b: [
        { svg: figCouronne, cap: String.raw`La coupe du tube. Les points entourés représentent le courant, qui vient vers toi.` },
        { p: String.raw`L'aire d'une couronne s'obtient par soustraction : le grand disque de rayon $b$ moins le petit disque de rayon $a$ (la cavité).` },
        { f: String.raw`S = \pi b^2 - \pi a^2 = \pi\,(b^2 - a^2)` },
      ] },
      { t: String.raw`Isoler j, et son unité`, b: [
        { f: String.raw`I = j\times\pi\,(b^2 - a^2) \quad\Longrightarrow\quad j = \frac{I}{\pi\,(b^2 - a^2)}` },
        { p: String.raw`$j$ est un courant divisé par une aire : des ampères par mètre carré, $\mathrm{A\cdot m^{-2}}$. Le courant va selon $+\vec e_z$, donc $\vec j = j\,\vec e_z$ dans le métal, et $\vec j = \vec 0$ dans la cavité et à l'extérieur.` },
        { warn: String.raw`$b^2 - a^2$ n'est pas $(b - a)^2$. Et la section n'est pas $\pi b^2$ : la cavité ne conduit rien.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`La règle pour B : l'inverse de celle pour E`, b: [
        { p: String.raw`Même démarche que dans l'exercice 1 (symétries pour la direction, invariances pour la variable), mais avec une règle différente pour les symétries :` },
        { list: [
          String.raw`$\vec E(M)$ est contenu dans tout plan de symétrie des charges passant par $M$ ;`,
          String.raw`$\vec B(M)$ est perpendiculaire à tout plan de symétrie des courants passant par $M$.`,
        ] },
        { p: String.raw`Pour $\vec B$, un seul plan de symétrie suffit : il n'y a qu'une direction perpendiculaire à un plan.` },
      ] },
      { t: String.raw`Trouver un plan de symétrie des courants passant par M`, b: [
        { svg: figSymB, cap: String.raw`Coupe du tube. Le plan $\Pi$ contient l'axe et $M$ : sur ce dessin, tu le vois par la tranche.` },
        { p: String.raw`Prends le plan qui contient l'axe $(Oz)$ et le point $M$ : c'est le plan $(M, \vec e_r, \vec e_z)$. Il coupe le tube en deux moitiés qui sont le reflet l'une de l'autre, avec des courants de même sens ($+\vec e_z$) des deux côtés. C'est un plan de symétrie des courants.` },
        { p: String.raw`$\vec B(M)$ est perpendiculaire à ce plan. Le plan contient $\vec e_r$ et $\vec e_z$, donc la direction perpendiculaire est la troisième de la base : $\vec e_\theta$.` },
      ] },
      { t: String.raw`Invariances : de quoi dépend la norme`, b: [
        { list: [
          String.raw`Le tube est infini : si tu le fais glisser le long de $(Oz)$, rien ne change. Le champ ne dépend pas de $z$.`,
          String.raw`Le tube est rond et le courant uniforme : si tu le fais tourner autour de $(Oz)$, rien ne change. Le champ ne dépend pas de $\theta$.`,
        ] },
        { p: String.raw`Il ne reste que la coordonnée $r$.` },
      ] },
      { t: String.raw`Conclusion`, b: [
        { f: String.raw`\vec B(M) = B(r)\,\vec e_\theta` },
        { p: String.raw`Le champ tourne autour de l'axe : ses lignes de champ sont des cercles d'axe $(Oz)$. C'est ce qui va dicter le choix du contour d'Ampère.` },
        { warn: String.raw`Si tu conclus « $\vec B$ est dans le plan de symétrie, donc selon $\vec e_r$ ou $\vec e_z$ », tu as appliqué la règle de $\vec E$. Pour $\vec B$, c'est perpendiculaire.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`L'énoncé du théorème d'Ampère`, b: [
        { f: String.raw`\oint_{\mathcal C} \vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}` },
        { list: [
          String.raw`$\mathcal C$ est un contour fermé et orienté, que tu choisis ;`,
          String.raw`$I_{\text{enlacé}}$ est le courant qui traverse la surface tendue sur ce contour, compté positivement s'il va dans le sens donné par la règle de la main droite.`,
        ] },
        { p: String.raw`C'est l'équivalent pour $\vec B$ du théorème de Gauss : une circulation sur une ligne fermée à la place d'un flux sur une surface fermée, un courant enlacé à la place d'une charge intérieure.` },
      ] },
      { t: String.raw`Choisir le contour et l'orienter`, b: [
        { p: String.raw`Tu veux que la circulation se réduise à une multiplication. Il faut un contour fermé passant par $M$, le long duquel $\vec B$ est parallèle à $d\vec l$ et de norme constante. Comme $\vec B = B(r)\,\vec e_\theta$, c'est le cercle d'axe $(Oz)$ et de rayon $r$ : une ligne de champ.` },
        { svg: figAmpere, cap: String.raw`Le contour d'Ampère, ici dessiné à l'extérieur du tube. Le calcul de la circulation est le même quel que soit $r$.` },
        { p: String.raw`Orientation : dans le sens de $+\vec e_\theta$. Main droite : enroule les doigts dans ce sens, le pouce pointe vers $+\vec e_z$. Un courant selon $+\vec e_z$ est donc compté positivement.` },
      ] },
      { t: String.raw`La circulation, ligne par ligne`, b: [
        { p: String.raw`Sur le cercle, un petit déplacement s'écrit $d\vec l = r\,d\theta\,\vec e_\theta$ (un arc de rayon $r$ et d'angle $d\theta$). Produit scalaire, avec $\vec e_\theta\cdot\vec e_\theta = 1$ :` },
        { f: String.raw`\vec B\cdot d\vec l = B(r)\,\vec e_\theta\cdot r\,d\theta\,\vec e_\theta = B(r)\,r\,d\theta` },
        { p: String.raw`Sur le cercle, $r$ est fixé : $B(r)\,r$ sort de l'intégrale, et $\theta$ fait un tour complet.` },
        { f: String.raw`\oint_{\mathcal C} \vec B\cdot d\vec l = B(r)\,r\int_0^{2\pi} d\theta = B(r)\times 2\pi r` },
        { p: String.raw`C'est simplement $B$ fois la longueur du cercle. Ce membre de gauche servira pour toutes les zones.` },
      ] },
      { t: String.raw`Dans la cavité : rien à enlacer`, b: [
        { p: String.raw`Pour $r \lt a$, le cercle est dans le vide de la cavité. Le disque qu'il délimite n'est traversé par aucun courant : $I_{\text{enlacé}} = 0$.` },
        { f: String.raw`B(r)\times 2\pi r = \mu_0\times 0 \quad\Longrightarrow\quad B(r) = 0 \qquad (r \lt a)` },
      ] },
      { t: String.raw`À l'extérieur : tout le courant est enlacé`, b: [
        { p: String.raw`Pour $r \gt b$, le cercle entoure tout le tube. Le disque qu'il délimite est traversé par la totalité du courant, dans le sens positif : $I_{\text{enlacé}} = I$. On divise ensuite par $2\pi r$ :` },
        { f: String.raw`B(r)\times 2\pi r = \mu_0\,I \quad\Longrightarrow\quad B(r) = \frac{\mu_0\,I}{2\pi r} \quad\Longrightarrow\quad \vec B = \frac{\mu_0\,I}{2\pi r}\,\vec e_\theta \qquad (r \gt b)` },
      ] },
      { t: String.raw`Reconnaître le résultat du cours`, b: [
        { p: String.raw`$\dfrac{\mu_0 I}{2\pi r}$ est le champ d'un fil rectiligne infini parcouru par $I$. Vu de l'extérieur, le tube agit comme si tout son courant passait sur l'axe. Les rayons $a$ et $b$ ont disparu de la formule.` },
        { warn: String.raw`La circulation vaut $B\times 2\pi r$, le périmètre, et pas $B\times\pi r^2$. L'aire du disque ne sert qu'à compter le courant qui le traverse.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`Ce qui change, ce qui ne change pas`, b: [
        { p: String.raw`Même contour (cercle de rayon $r$), même circulation : $B(r)\times 2\pi r$. La seule chose à refaire est le comptage du courant enlacé, parce que le cercle est maintenant dans le métal.` },
        { svg: figEnlaceMetal, cap: String.raw`Le contour dans le métal : il n'enlace que le courant qui passe entre $a$ et $r$.` },
      ] },
      { t: String.raw`Le courant enlacé : densité fois aire traversée`, b: [
        { p: String.raw`Le disque délimité par le contour contient la cavité (sans courant) et une couronne de métal entre $a$ et $r$. L'aire de cette couronne : grand disque moins petit disque, $\pi r^2 - \pi a^2 = \pi\,(r^2 - a^2)$.` },
        { p: String.raw`Le courant y est uniforme, de densité $j$ : courant = $j$ fois aire. On remplace ensuite $j$ par son expression de la première question :` },
        { f: String.raw`I_{\text{enlacé}} = j\times\pi\,(r^2 - a^2) = \frac{I}{\pi\,(b^2 - a^2)}\times\pi\,(r^2 - a^2)` },
        { f: String.raw`I_{\text{enlacé}} = I\,\frac{r^2 - a^2}{b^2 - a^2}`, n: String.raw`Les $\pi$ se simplifient.` },
        { p: String.raw`Lecture : c'est $I$ multiplié par une fraction comprise entre 0 et 1, la part de la section du métal qui est à l'intérieur du contour.` },
      ] },
      { t: String.raw`Appliquer le théorème et isoler B`, b: [
        { f: String.raw`B(r)\times 2\pi r = \mu_0\,I\,\frac{r^2 - a^2}{b^2 - a^2}` },
        { p: String.raw`On divise les deux membres par $2\pi r$ :` },
        { f: String.raw`B(r) = \frac{\mu_0\,I}{2\pi r}\times\frac{r^2 - a^2}{b^2 - a^2}` },
        { p: String.raw`C'est le champ du fil infini, multiplié par la même fraction : seul le courant enlacé compte.` },
      ] },
      { t: String.raw`Vérifier les raccords en a et en b`, b: [
        { list: [
          String.raw`En $r = a$ : $r^2 - a^2 = a^2 - a^2 = 0$, donc $B(a) = 0$. C'est la valeur trouvée dans la cavité.`,
          String.raw`En $r = b$ : $\dfrac{b^2 - a^2}{b^2 - a^2} = 1$, donc $B(b) = \dfrac{\mu_0 I}{2\pi b}$. C'est la formule extérieure prise en $r = b$.`,
        ] },
        { svg: figBplot, cap: String.raw`Allure de $B(r)$ avec les valeurs de l'énoncé : nul dans la cavité, croissant dans le métal, décroissant en $1/r$ dehors.` },
        { p: String.raw`Le champ est continu partout, parce que le courant est réparti en volume (il n'y a pas de nappe de courant en surface).` },
        { warn: String.raw`Deux erreurs à éviter pour le courant enlacé dans le métal : prendre $I$ tout entier (le contour n'entoure pas tout le métal) ou prendre $j\,\pi r^2$ (ce serait compter du courant dans la cavité).` },
      ] },
    ],
    '3.4': [
      { t: String.raw`Préparer : la constante commune`, b: [
        { p: String.raw`En $r = b$ et en $r = d$ (qui est plus grand que $b$), la bonne formule est celle de l'extérieur : $B = \dfrac{\mu_0 I}{2\pi r}$. Calcule d'abord ce qui ne dépend pas de $r$, avec $\dfrac{\mu_0}{2\pi} = 2\cdot 10^{-7}$ :` },
        { f: String.raw`\frac{\mu_0\,I}{2\pi} = 2\cdot 10^{-7}\times 20 = 40\cdot 10^{-7} = 4\cdot 10^{-6}\ \mathrm{T\cdot m}` },
        { p: String.raw`Distances en mètres : $b = 2\cdot 10^{-2}\ \mathrm{m}$, $d = 8\cdot 10^{-2}\ \mathrm{m}$, $\ell = 0{,}5\ \mathrm{m}$.` },
      ] },
      { t: String.raw`Les deux champs`, b: [
        { f: String.raw`B(b) = \frac{4\cdot 10^{-6}}{2\cdot 10^{-2}} = 2\cdot 10^{-6+2} = 2\cdot 10^{-4}\ \mathrm{T}` },
        { f: String.raw`B(d) = \frac{4\cdot 10^{-6}}{8\cdot 10^{-2}} = 0{,}5\cdot 10^{-4} = 5\cdot 10^{-5}\ \mathrm{T}` },
        { p: String.raw`Contrôle : $d = 4b$ et le champ est en $\dfrac{1}{r}$, donc $B(d) = \dfrac{B(b)}{4}$. On a bien $2\cdot 10^{-4}/4 = 5\cdot 10^{-5}$.` },
      ] },
      { t: String.raw`La force de Laplace : poser les trois vecteurs`, b: [
        { p: String.raw`Rappel de cours : un fil rectiligne de longueur $\ell$, parcouru par $I'$ et plongé dans un champ uniforme, subit $\vec F = I'\,\vec\ell\wedge\vec B$. $\vec\ell$ est orienté dans le sens du courant du fil, et $\vec B$ est le champ créé par l'autre circuit (ici le tube), à l'endroit du fil.` },
        { list: [
          String.raw`$\vec\ell = \ell\,\vec e_z$ : le courant $I'$ va selon $+\vec e_z$ ;`,
          String.raw`$\vec B = B(d)\,\vec e_\theta$ : le même tout le long du fil, puisque tous ses points sont à la distance $d$ de l'axe.`,
        ] },
        { svg: figLaplace, cap: String.raw`Vue en coupe. Le fil et le courant du tube viennent vers toi. Au niveau du fil, $\vec e_\theta$ pointe vers le haut du dessin.` },
      ] },
      { t: String.raw`Le produit vectoriel, sans se tromper de signe`, b: [
        { p: String.raw`La base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe. En tournant dans l'ordre $r \to \theta \to z \to r$, le produit de deux vecteurs donne le suivant : $\vec e_r\wedge\vec e_\theta = \vec e_z$, $\vec e_\theta\wedge\vec e_z = \vec e_r$, $\vec e_z\wedge\vec e_r = \vec e_\theta$. Dans l'ordre inverse, on met un signe moins :` },
        { f: String.raw`\vec e_z\wedge\vec e_\theta = -\,\vec e_\theta\wedge\vec e_z = -\,\vec e_r` },
        { f: String.raw`\vec F = I'\,\ell\,B(d)\,\vec e_z\wedge\vec e_\theta = -\,I'\,\ell\,B(d)\,\vec e_r` },
        { p: String.raw`Contrôle avec la main droite sur le schéma : index selon $\vec\ell$ (vers toi), majeur selon $\vec B$ (vers le haut), le pouce part vers la gauche, c'est-à-dire vers le tube.` },
      ] },
      { t: String.raw`La norme`, b: [
        { p: String.raw`$\vec\ell$ et $\vec B$ sont perpendiculaires, donc la norme est le simple produit :` },
        { f: String.raw`F = I'\,\ell\,B(d) = 4\times 0{,}5\times 5\cdot 10^{-5} = 2\times 5\cdot 10^{-5} = 10\cdot 10^{-5} = 1\cdot 10^{-4}\ \mathrm{N}` },
        { p: String.raw`C'est une force très faible (le poids d'un centième de gramme environ) : normal pour des courants de quelques ampères à quelques centimètres.` },
      ] },
      { t: String.raw`Attiré ou repoussé ?`, b: [
        { p: String.raw`$\vec F$ est selon $-\vec e_r$. Or $\vec e_r$ s'éloigne de l'axe, donc $-\vec e_r$ pointe vers l'axe du tube : le fil est attiré.` },
        { p: String.raw`C'est la règle du cours : deux courants parallèles de même sens s'attirent, deux courants de sens contraires se repoussent. Si $I'$ était selon $-\vec e_z$, $\vec\ell$ changerait de sens et la force aussi.` },
        { warn: String.raw`Le champ à mettre dans la force est $B(d)$, celui du tube à l'endroit du fil. Pas $B(b)$, et pas le champ que le fil crée lui-même : un fil n'exerce pas de force sur lui-même.` },
      ] },
    ],
  },
};

})();

const p5 = (() => {
// Détail pas à pas du cinquième partiel blanc d'électromagnétisme (coquille sphérique, tube et solénoïde court, trois armatures, bobine épaisse).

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
const ell = (cx, cy, rx, ry, c = C, dash = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const path = (pts, c = C, dash = '') => `<path d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join(' ')}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// Exercice 1, question 2 : la sphère de Gauss dans les trois zones.
const figGauss3 = (() => {
  let s = '';
  const cases = [[105, 34, 'cavité', `${it('Q')}${sb('int')} = 0`], [320, 64, 'coquille', `charge entre ${it('R')}${sb('1')} et ${it('r')}`], [535, 92, 'extérieur', `${it('Q')}${sb('int')} = ${it('Q')}`]];
  for (const [cx, rg, nom, q] of cases) {
    const cy = 120;
    s += circ(cx, cy, 44, ACC) + circ(cx, cy, 78, ACC) + circ(cx, cy, rg, SUN, '5 4') + dot(cx, cy, C, 2.2);
    const [mx, my] = pol(cx, cy, rg, 40);
    s += dot(mx, my, SUN) + tx(mx + 7, my - 4, it('M'), 'start', SUN);
    s += tx(cx, 232, nom, 'middle') + tx(cx, 252, q, 'middle', SUN);
  }
  return svg(640, 265, s);
})();

// Exercice 1, question 3 : allure de E(r) et de V(r) pour la coquille isolante (R2 = 2 R1).
const figProfils = (() => {
  const E = (x) => (x < 1 ? 0 : x < 2 ? (x * x * x - 1) / (3 * x * x) : 7 / (3 * x * x));          // en unités de rho R1 / eps0
  const V = (x) => (x < 1 ? 1.5 : x < 2 ? (6 - x * x / 2 - 1 / x) / 3 : 7 / (3 * x));             // en unités de rho R1^2 / eps0
  const X = (x0) => (x) => x0 + x * 58;
  const pts = (f, x0, y0, k) => { const a = []; for (let x = 0; x <= 4.001; x += 0.05) a.push([X(x0)(x), y0 - f(x) * k]); return a; };
  let s = '';
  const g = (x0, nom, f, k, lab) => {
    const y0 = 200;
    s += arr(x0, y0, x0 + 250, y0) + tx(x0 + 254, y0 + 4, it('r')) + arr(x0, y0, x0, 28) + tx(x0 - 7, 36, nom, 'end');
    s += ln(X(x0)(1), y0, X(x0)(1), 44, C, '2 5') + ln(X(x0)(2), y0, X(x0)(2), 44, C, '2 5');
    s += tx(X(x0)(1), y0 + 18, `${it('R')}${sb('1')}`, 'middle') + tx(X(x0)(2), y0 + 18, `${it('R')}${sb('2')}`, 'middle') + tx(x0 - 6, y0 + 16, '0', 'end');
    s += path(pts(f, x0, y0, k), SUN);
    s += tx(X(x0)(0.5), y0 + 38, 'cavité', 'middle') + tx(X(x0)(1.5), y0 + 38, 'coquille', 'middle') + tx(X(x0)(3), y0 + 38, 'extérieur', 'middle');
    s += lab(x0, y0);
  };
  g(50, `${it('E')}(${it('r')})`, E, 230, (x0, y0) => tx(X(x0)(0.5), y0 - 8, 'nul', 'middle', SUN) + tx(X(x0)(2) + 8, y0 - 136, `${it('E')}(${it('R')}${sb('2')})`, 'start', SUN) + tx(X(x0)(3), y0 - 70, `en 1/${it('r')}²`, 'middle', SUN));
  g(360, `${it('V')}(${it('r')})`, V, 100, (x0, y0) => tx(X(x0)(0.5), y0 - 158, `${it('V')}${sb('c')}`, 'middle', SUN) + tx(X(x0)(2) + 8, y0 - 120, `${it('V')}(${it('R')}${sb('2')})`, 'start', SUN) + tx(X(x0)(3.1), y0 - 88, `en 1/${it('r')}`, 'middle', SUN));
  return svg(660, 250, s);
})();

// Exercice 1, question 5 : coquille métallique, charge sur la face extérieure, sphère de Gauss dans le métal.
const figMetal = (() => {
  const cx = 150, cy = 135, r1 = 55, r2 = 105;
  let s = circ(cx, cy, r1, ACC) + circ(cx, cy, r2, ACC) + circ(cx, cy, 80, SUN, '5 4') + dot(cx, cy, C, 2.2) + tx(cx + 7, cy + 15, it('O'));
  for (let a = 0; a < 360; a += 30) { const [x, y] = pol(cx, cy, r2 + 12, a); s += tx(n1(x), n1(y + 5), '+', 'middle', ACC); }
  for (const a of [20, 110, 200, 290]) { const [x1, y1] = pol(cx, cy, r2 + 24, a), [x2, y2] = pol(cx, cy, r2 + 56, a); s += arr(x1, y1, x2, y2, SUN); }
  s += tx(cx, cy - 18, `${it('E')} = 0`, 'middle') + tx(cx, cy - 62, 'métal', 'middle', ACC);
  s += tx(350, 60, `sphère de Gauss dans le métal :`, 'start', SUN) + tx(350, 78, `${it('E')} = 0 partout sur elle,`, 'start', SUN) + tx(350, 96, `donc ${it('Q')}${sb('int')} = 0`, 'start', SUN);
  s += tx(350, 136, 'face intérieure : aucune charge', 'start', ACC) + tx(350, 154, `face extérieure : toute la charge ${it('Q')}`, 'start', ACC);
  s += tx(350, 194, `dehors : champ radial, comme une`) + tx(350, 212, `charge ponctuelle ${it('Q')} placée en ${it('O')}`);
  return svg(640, 290, s);
})();

// Exercice 2, question 1 : le triangle rectangle qui donne la distance PO.
const figTriangle = (() => {
  const ox = 150, oy = 50, py = 190, px = 300;
  let s = ln(ox, 20, ox, 240, C, '3 5') + tx(ox - 8, 28, it('z'), 'end');
  s += dot(ox, oy) + tx(ox - 9, oy + 4, it('O'), 'end') + dot(ox, py, C, 2.2) + dot(px, py, SUN) + tx(px + 9, py + 5, it('P'), 'start', SUN);
  s += ln(ox, py, px, py, ACC) + tx((ox + px) / 2, py + 18, it('R'), 'middle', ACC);
  s += ln(ox, oy, ox, py, SUN) + tx(ox - 9, (oy + py) / 2 + 4, it('s'), 'end', SUN);
  s += ln(ox, oy, px, py) + tx((ox + px) / 2 + 12, (oy + py) / 2 - 8, `${it('PO')} = √(${it('R')}² + ${it('s')}²)`);
  s += ln(ox + 12, py, ox + 12, py - 12) + ln(ox, py - 12, ox + 12, py - 12);
  s += ell(ox, py, 150, 26, ACC, '5 4');
  s += tx(400, 80, 'Toute la tranche est sur ce', 'start', ACC) + tx(400, 98, `cercle de rayon ${it('R')}, à la`, 'start', ACC) + tx(400, 116, `profondeur ${it('s')} sous ${it('O')}.`, 'start', ACC);
  s += tx(400, 152, 'Tous ses points sont donc') + tx(400, 170, `à la même distance de ${it('O')}.`);
  return svg(620, 250, s);
})();

// Exercice 2, question 3 : Biot et Savart pour une spire, décomposition de dB en O.
const figBiot = (() => {
  const ox = 200, oy = 100, py = 230, px = 330;
  let s = ln(ox, 262, ox, oy, C, '3 5') + arr(ox, oy, ox, 18) + tx(ox + 8, 26, `${it('u')}${sb('z')}`);
  s += ell(ox, py, 130, 24, ACC) + dot(ox, oy) + tx(ox - 9, oy + 4, it('O'), 'end');
  s += dot(px, py, ACC) + tx(px + 6, py + 18, it('P'), 'start', ACC) + cIn(px - 16, py + 26, ACC, 6) + tx(px - 28, py + 31, `d${it('l')}`, 'end', ACC);
  s += arr(px, py, ox + 6, oy + 7, C, '5 4') + tx((ox + px) / 2 + 12, (oy + py) / 2 + 6, it('PO'));
  s += arr(px, py, px + 58, py) + tx(px + 62, py + 4, `${it('u')}${sb('r')}`);
  // dB en O : perpendiculaire à PO, dans le plan de la figure, vers le haut et vers la droite
  const L = Math.hypot(px - ox, py - oy), ux = (py - oy) / L, uy = (px - ox) / L;
  s += arr(ox, oy, ox + 62 * ux, oy - 62 * uy, SUN) + tx(ox + 62 * ux + 6, oy - 62 * uy + 2, `d${it('B')}`, 'start', SUN);
  s += ln(ox + 62 * ux, oy - 62 * uy, ox, oy - 62 * uy, SUN, '2 4') + ln(ox + 62 * ux, oy - 62 * uy, ox + 62 * ux, oy, SUN, '2 4');
  s += tx(ox - 8, n1(oy - 62 * uy + 4), 'axiale', 'end', SUN) + tx(n1(ox + 62 * ux + 4), oy + 16, 'radiale', 'middle', SUN);
  s += tx(420, 60, `d${it('l')} s'enfonce dans la feuille en ${it('P')}.`, 'start', ACC);
  s += tx(420, 96, `d${it('B')} est perpendiculaire à ${it('PO')}.`, 'start', SUN) + tx(420, 114, 'Sa partie radiale est compensée', 'start', SUN) + tx(420, 132, `par celle du point opposé à ${it('P')}.`, 'start', SUN) + tx(420, 150, 'Sa partie axiale s\'ajoute.', 'start', SUN);
  return svg(660, 278, s);
})();

// Exercice 2, question 5 : un solénoïde infini vu comme deux moitiés accolées en O.
const figMoities = (() => {
  const x0 = 60, x1 = 440, xm = 250, yt = 90, yb = 150;
  let s = ln(x0, yt, x1, yt, ACC) + ln(x0, yb, x1, yb, ACC) + ln(xm, yt - 26, xm, yb + 26, C, '5 4') + dot(xm, 120) + tx(xm + 8, 138, it('O'));
  s += tx(x0 - 8, 124, '…', 'end', ACC) + tx(x1 + 8, 124, '…', 'start', ACC);
  s += arr(xm - 62, 112, xm - 6, 112, SUN) + tx(xm - 66, 108, `${it('B')}${sb('1')}`, 'end', SUN);
  s += arr(xm - 62, 128, xm - 6, 128, SUN) + tx(xm - 66, 136, `${it('B')}${sb('2')}`, 'end', SUN);
  s += tx(150, yt - 12, 'moitié 1', 'middle', ACC) + tx(350, yt - 12, 'moitié 2', 'middle', ACC);
  s += arr(x0, 200, x1, 200) + tx(x1 + 6, 204, it('z'));
  s += tx(470, 96, `${it('B')}${sb('1')} = ${it('B')}${sb('2')} en ${it('O')}`, 'start', SUN) + tx(470, 120, `${it('B')}${sb('1')} + ${it('B')}${sb('2')} = μ${sb('0')}${it('nI')}`, 'start', SUN) + tx(470, 144, `donc ${it('B')}${sb('1')} = μ${sb('0')}${it('nI')}/2`, 'start', SUN);
  return svg(640, 225, s);
})();

// Exercice 3, question 1 : les champs dans les deux intervalles et les normales sortantes de P.
const figChamps = (() => {
  const xa = 110, xb = 430, yA = 220, yP = 170, yB = 50;
  let s = ln(xa, yA, xb, yA, ACC) + ln(xa, yB, xb, yB, ACC) + ln(xa, yP, xb, yP, SUN);
  s += tx(xa - 8, yA + 4, it('A'), 'end', ACC) + tx(xa - 8, yB + 4, it('B'), 'end', ACC) + tx(xa - 8, yP + 4, it('P'), 'end', SUN);
  for (const x of [170, 250, 330]) { s += arr(x, yP + 6, x, yA - 5, SUN) + arr(x + 40, yP - 6, x + 40, yB + 5, SUN); }
  for (let x = 130; x <= 420; x += 20) s += tx(x, yP + 12, '+', 'middle', SUN);
  for (let x = 150; x <= 420; x += 60) s += tx(x, yP - 4, '+', 'middle', SUN);
  for (let x = 130; x <= 420; x += 20) s += tx(x, yA - 3, '−', 'middle', ACC);
  for (let x = 150; x <= 420; x += 60) s += tx(x, yB + 13, '−', 'middle', ACC);
  s += tx(448, yP + 30, `${it('E')}${sb('1')} = σ${sb('1')}/ε${sb('0')}, vers ${it('A')}`, 'start', SUN) + tx(448, 112, `${it('E')}${sb('2')} = σ${sb('2')}/ε${sb('0')}, vers ${it('B')}`, 'start', SUN);
  s += arr(60, 250, 60, 30) + tx(52, 38, it('z'), 'end');
  s += tx(270, 250, `Le champ part de ${it('P')} (potentiel le plus haut) des deux côtés.`, 'middle');
  return svg(640, 262, s);
})();

// Exercice 3, question 5 : trajectoire du proton sans champ magnétique, puis avec B selon y.
const figProton = (() => {
  let s = '';
  const g = (x0, titre, courbe) => {
    const xa = x0, xb = x0 + 230, yP = 60, yA = 190;
    s += ln(xa, yP, xb, yP, SUN) + ln(xa, yA, xb, yA, ACC) + tx(xa - 6, yP + 4, it('P'), 'end', SUN) + tx(xa - 6, yA + 4, it('A'), 'end', ACC);
    s += dot(x0 + 70, yP + 4, C, 3.2) + courbe(x0 + 70, yP + 4, yA) + tx(x0 + 115, 232, titre, 'middle');
  };
  g(50, `cas (a) et (b) : tout droit`, (x, y, yA) => arr(x, y, x, yA - 3));
  g(370, `cas (c) : dévié vers +${it('x')}`, (x, y, yA) => {
    const a = []; for (let t = 0; t <= 1.0001; t += 0.05) a.push([x + 95 * t * t, y + (yA - 4 - y) * (1.6 * t - 0.6 * t * t)]);
    const [p, q] = [a[a.length - 2], a[a.length - 1]];
    return path(a, C) + head(q[0], q[1], Math.atan2(q[1] - p[1], q[0] - p[0])) + cIn(x + 180, 110, SUN, 8) + tx(x + 180, 136, `${it('B')}`, 'middle', SUN);
  });
  s += arr(290, 215, 330, 215) + tx(334, 219, it('x')) + arr(290, 215, 290, 175) + tx(286, 170, it('z'), 'end') + cIn(290, 215) + tx(282, 236, it('y'), 'end');
  s += tx(140, 126, `${it('f')} = ${it('eE')}${sb('1')}, vers ${it('A')}`, 'start');
  return svg(650, 245, s);
})();

// Exercice 4, question 1 : le plan perpendiculaire à l'axe est un plan de symétrie des courants.
const figSym = (() => {
  const cx = 190;
  let s = ln(cx, 250, cx, 40, C, '3 5') + arr(cx, 40, cx, 16) + tx(cx + 8, 24, it('z'));
  for (const y of [75, 195]) { s += ell(cx, y, 110, 20, ACC) + head(cx + 6, y + 20, 0, ACC); }
  s += `<path d="M40 150 L300 150 L350 120 L90 120 Z" stroke="${SUN}" fill="none" stroke-width="1.6" stroke-dasharray="6 4"/>`;
  s += dot(250, 135, SUN) + tx(258, 131, it('M'), 'start', SUN) + arr(250, 135, 250, 88, SUN) + tx(258, 96, it('B'), 'start', SUN);
  s += tx(400, 70, 'Deux spires symétriques par', 'start', ACC) + tx(400, 88, 'rapport au plan : même rayon,', 'start', ACC) + tx(400, 106, 'même sens du courant.', 'start', ACC);
  s += tx(400, 146, `Plan passant par ${it('M')} et`, 'start', SUN) + tx(400, 164, `perpendiculaire à l'axe : plan`, 'start', SUN) + tx(400, 182, 'de symétrie des courants.', 'start', SUN);
  s += tx(400, 222, `${it('B')}(${it('M')}) lui est perpendiculaire.`);
  return svg(640, 262, s);
})();

// Exercice 4, question 2 : le contour ABCD dans les deux cas, avec la partie du bobinage qu'il enlace.
const figContours = (() => {
  let s = '';
  const g = (zx, xr, titre, enl) => {
    const q1 = 50, q2 = 120, yt = 40, yb = 210, y1 = 160, y2 = 90, xe = zx + 160;
    s += ln(zx, 225, zx, 22, C, '3 5') + tx(zx - 6, 30, it('z'), 'end');
    s += rect(zx + q1, yt, q2 - q1, yb - yt, ACC);
    s += rect(xr, y2, xe - xr, y1 - y2, SUN, '6 4') + head(xr, 120, -Math.PI / 2, SUN);
    s += tx(xr - 5, y1 + 4, it('A'), 'end', SUN) + tx(xr - 5, y2 + 4, it('B'), 'end', SUN) + tx(xe + 5, y2 + 4, it('C'), 'start', SUN) + tx(xe + 5, y1 + 4, it('D'), 'start', SUN);
    const xs = Math.max(xr, zx + q1);
    for (let x = xs + 12; x < zx + q2 - 4; x += 20) for (const y of [108, 142]) s += cIn(x, y, ACC, 5);
    s += tx(zx + 85, 246, titre, 'middle') + tx(zx + 85, 264, enl, 'middle', SUN);
    s += tx(zx + q1, yb + 15, `${it('R')}${sb('1')}`, 'middle') + tx(zx + q2, yb + 15, `${it('R')}${sb('2')}`, 'middle');
  };
  g(50, 75, `${it('AB')} dans le cœur`, `courant enlacé : ${it('j')} ℓ (${it('R')}${sb('2')} − ${it('R')}${sb('1')})`);
  g(370, 455, `${it('AB')} dans le bobinage`, `courant enlacé : ${it('j')} ℓ (${it('R')}${sb('2')} − ${it('r')})`);
  return svg(650, 275, s);
})();

// Exercice 4, question 3 : profil B(r) et couronne élémentaire pour le flux.
const figFlux = (() => {
  const x0 = 60, y0 = 190, k = 55, B0 = 120;
  let s = arr(x0, y0, x0 + 260, y0) + tx(x0 + 264, y0 + 4, it('r')) + arr(x0, y0, x0, 30) + tx(x0 + 8, 36, `${it('B')}(${it('r')})`);
  s += path([[x0, y0 - B0], [x0 + k * 1.5, y0 - B0], [x0 + k * 3, y0], [x0 + k * 4.4, y0]], SUN);
  s += ln(x0 + k * 1.5, y0, x0 + k * 1.5, y0 - B0, C, '2 5') + tx(x0 + k * 1.5, y0 + 18, `${it('R')}${sb('1')}`, 'middle') + tx(x0 + k * 3, y0 + 18, `${it('R')}${sb('2')}`, 'middle') + tx(x0 - 6, y0 - B0 + 4, `${it('B')}${sb('0')}`, 'end', SUN) + tx(x0 - 6, y0 + 16, '0', 'end');
  s += tx(x0 + k * 0.75, y0 + 38, 'cœur', 'middle') + tx(x0 + k * 2.25, y0 + 38, 'bobinage', 'middle') + tx(x0 + k * 3.7, y0 + 38, 'extérieur', 'middle');
  const cx = 500, cy = 115;
  s += circ(cx, cy, 45, ACC) + circ(cx, cy, 90, ACC) + circ(cx, cy, 62, SUN, '4 3') + circ(cx, cy, 70, SUN, '4 3') + cOut(cx, cy) + tx(cx - 11, cy + 5, it('z'), 'end');
  s += ln(cx + 7, cy, cx + 62, cy) + tx(cx + 30, cy - 6, it('r'), 'middle');
  s += tx(cx, 228, `couronne d${it('S')} = 2π${it('r')} d${it('r')}`, 'middle', SUN);
  return svg(640, 245, s);
})();

// Exercice 4, question 4 : force de Laplace sur un tronçon de la couche interne, vue de dessus.
const figLaplace = (() => {
  const cx = 170, cy = 130, r1 = 55, r2 = 105;
  let s = circ(cx, cy, r1, ACC) + circ(cx, cy, r2, ACC) + cOut(cx, cy, SUN, 8) + tx(cx - 13, cy + 5, `${it('B')}${sb('0')}`, 'end', SUN);
  const [x, y] = pol(cx, cy, r1, 0);
  s += dot(x, y) + arr(x, y, x, y - 40, ACC) + tx(x + 8, y - 22, it('i'), 'start', ACC);
  s += arr(x, y, x + 78, y, SUN) + tx(x + 84, y + 4, it('F'), 'start', SUN);
  s += tx(cx, cy + r2 + 22, `vue de dessus : ${it('B')}${sb('0')} pointe vers toi`, 'middle');
  s += tx(400, 50, `tronçon : courant ${it('i')} selon +${it('e')}${sb('θ')}`, 'start', ACC) + tx(400, 74, `force ${it('F')} selon +${it('e')}${sb('r')}`, 'start', SUN);
  s += tx(400, 114, 'Main droite : pouce selon le courant,') + tx(400, 132, `index selon ${it('B')}, le majeur donne ${it('F')}.`);
  s += tx(400, 172, `En ${it('r')} = ${it('R')}${sb('2')} le champ est nul :`, 'start', ACC) + tx(400, 190, 'aucune force sur la couche externe.', 'start', ACC);
  return svg(660, 262, s);
})();

return {
  'em-partiel5': {
    '0.0': [
      { t: String.raw`Ce qu'on cherche : une charge, donc une densité fois un volume`, b: [
        { p: String.raw`Rappel de cours : pour une charge volumique, $Q = \iiint \rho\,d\tau$. Ici $\rho$ est uniforme, il sort de l'intégrale : $Q = \rho\times\text{volume}$.` },
        { p: String.raw`Le volume de la coquille est celui de la boule de rayon $R_2$ auquel on retire celui de la boule de rayon $R_1$ (la cavité) :` },
        { f: String.raw`\text{volume} = \frac43\pi R_2^3 - \frac43\pi R_1^3 = \frac43\pi\,\big(R_2^3 - R_1^3\big) \quad\Longrightarrow\quad Q = \rho\,\frac43\pi\,\big(R_2^3 - R_1^3\big)` },
        { p: String.raw`Si tu préfères l'intégrale : en sphériques, une couche d'épaisseur $dr$ a le volume $4\pi r^2\,dr$, et $\int_{R_1}^{R_2} 4\pi r^2\,dr = \frac43\pi\big[r^3\big]_{R_1}^{R_2}$. Même résultat.` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`Convertis en mètres : $R_1 = 10^{-2}\ \mathrm{m}$, $R_2 = 2\cdot 10^{-2}\ \mathrm{m}$. Les cubes : $R_1^3 = 10^{-6}$ et $R_2^3 = 8\cdot 10^{-6}$, donc $R_2^3 - R_1^3 = 7\cdot 10^{-6}\ \mathrm{m^3}$.` },
        { f: String.raw`Q = 10^{-5}\times\frac{4\pi}{3}\times 7\cdot 10^{-6} = \frac{28\,\pi}{3}\cdot 10^{-11}\ \mathrm{C}` },
        { p: String.raw`Valeur approchée : $28\times 3{,}14 \approx 88$, et $88 / 3 \approx 29{,}3$. Donc $Q \approx 29{,}3\cdot 10^{-11} = 2{,}9\cdot 10^{-10}\ \mathrm{C}$, soit environ $0{,}29\ \mathrm{nC}$.` },
        { warn: String.raw`$(R_2 - R_1)^3 = 10^{-6}$ n'a rien à voir avec $R_2^3 - R_1^3 = 7\cdot 10^{-6}$. On soustrait les volumes.` },
      ] },
      { t: String.raw`Symétries : la direction du champ`, b: [
        { p: String.raw`Rappel de cours : $\vec E(M)$ est contenu dans tout plan de symétrie des charges passant par $M$.` },
        { p: String.raw`La coquille est une boule creuse centrée en $O$. Tout plan qui contient la droite $(OM)$ coupe la coquille en deux moitiés identiques : c'est un plan de symétrie. Il y en a une infinité, et leur intersection est la droite $(OM)$. Le champ est donc porté par $\vec u_r$.` },
      ] },
      { t: String.raw`Invariances : la variable dont dépend le champ`, b: [
        { p: String.raw`Si tu tournes autour de $O$ (en changeant $\theta$ ou $\varphi$), tu vois toujours la même coquille. La norme du champ ne dépend donc ni de $\theta$ ni de $\varphi$ : il ne reste que $r$.` },
        { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Le théorème de Gauss et la surface choisie`, b: [
        { p: String.raw`Rappel de cours : le flux de $\vec E$ sortant d'une surface fermée vaut la charge intérieure divisée par $\varepsilon_0$. On choisit une surface sur laquelle $E$ est constant et $\vec E$ parallèle à $d\vec S$ : la sphère de centre $O$ et de rayon $r$ passant par $M$.` },
        { p: String.raw`Sur cette sphère, $d\vec S = dS\,\vec u_r$ et $\vec E = E(r)\,\vec u_r$, donc $\vec E\cdot d\vec S = E(r)\,dS$. Comme $E(r)$ est le même partout sur la sphère, il sort de l'intégrale, et il reste l'aire $4\pi r^2$ :` },
        { f: String.raw`\oiint \vec E\cdot d\vec S = E(r)\times 4\pi r^2 = \frac{Q_{\text{int}}}{\varepsilon_0}` },
        { svg: figGauss3, cap: String.raw`La sphère de Gauss (pointillés) dans les trois zones. Seule la charge située à l'intérieur des pointillés compte.` },
      ] },
      { t: String.raw`Dans la cavité : rien à l'intérieur`, b: [
        { p: String.raw`Pour $r \lt R_1$, la sphère de Gauss est tout entière dans la cavité vide : $Q_{\text{int}} = 0$.` },
        { f: String.raw`E(r)\times 4\pi r^2 = 0 \quad\Longrightarrow\quad E(r) = 0` },
        { p: String.raw`Cette conclusion utilise la symétrie : c'est parce que $E$ a la même valeur partout sur la sphère qu'un flux nul impose un champ nul.` },
      ] },
      { t: String.raw`Dans la coquille : la charge entre R1 et r seulement`, b: [
        { p: String.raw`Pour $R_1 \lt r \lt R_2$, la sphère de Gauss enferme la cavité (vide) et la partie de la coquille comprise entre $R_1$ et $r$. Même calcul qu'à la question 1, avec $r$ à la place de $R_2$ :` },
        { f: String.raw`Q_{\text{int}} = \rho\,\frac43\pi\,\big(r^3 - R_1^3\big)` },
        { p: String.raw`Tu remplaces dans le théorème, puis tu divises par $4\pi r^2$ : les $4\pi$ se simplifient.` },
        { f: String.raw`E(r) = \frac{\rho\,\frac43\pi\,(r^3 - R_1^3)}{\varepsilon_0\times 4\pi r^2} = \frac{\rho\,(r^3 - R_1^3)}{3\,\varepsilon_0\,r^2}` },
      ] },
      { t: String.raw`À l'extérieur : toute la charge`, b: [
        { p: String.raw`Pour $r \gt R_2$, la sphère de Gauss enferme toute la coquille. Au-delà de $R_2$ il n'y a que du vide : $Q_{\text{int}} = Q$.` },
        { f: String.raw`E(r) = \frac{Q}{4\pi\varepsilon_0\,r^2} = \frac{\rho\,(R_2^3 - R_1^3)}{3\,\varepsilon_0\,r^2}`, n: String.raw`Pour la seconde forme, tu remplaces $Q$ par $\rho\,\frac43\pi(R_2^3 - R_1^3)$.` },
      ] },
      { t: String.raw`La continuité aux deux frontières`, b: [
        { p: String.raw`En $r = R_1$ : l'expression de la coquille contient $r^3 - R_1^3$, qui s'annule. Elle donne $0$, comme dans la cavité.` },
        { p: String.raw`En $r = R_2$ : l'expression de la coquille donne $\dfrac{\rho\,(R_2^3 - R_1^3)}{3\varepsilon_0 R_2^2}$, exactement l'expression extérieure prise en $r = R_2$.` },
        { p: String.raw`Le champ est continu partout. C'est la règle pour une charge volumique : un saut n'apparaît qu'à la traversée d'une surface chargée.` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`Simplifie d'abord en lettres avec $R_2 = 2R_1$ : $R_2^3 - R_1^3 = 7R_1^3$ et $R_2^2 = 4R_1^2$.` },
        { f: String.raw`E(R_2) = \frac{\rho\times 7R_1^3}{3\,\varepsilon_0\times 4R_1^2} = \frac{7\,\rho\,R_1}{12\,\varepsilon_0}` },
        { p: String.raw`Diviser par $\varepsilon_0$, c'est multiplier par $36\pi\cdot 10^{9}$. Nombres d'un côté, puissances de dix de l'autre :` },
        { f: String.raw`\frac{7\times 36\pi}{12} = 21\,\pi \qquad\qquad 10^{-5}\times 10^{-2}\times 10^{9} = 10^{2}` },
        { f: String.raw`E(R_2) = 21\,\pi\times 10^{2} = 2100\,\pi\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Et $2100\times 3{,}14 \approx 6600$ : $E(R_2) \approx 6{,}6\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`La relation entre E et V, et le plan de bataille`, b: [
        { p: String.raw`Rappel de cours : $\vec E = -\overrightarrow{\text{grad}}\,V$. Ici le champ est radial et ne dépend que de $r$, donc $E(r) = -\dfrac{dV}{dr}$.` },
        { p: String.raw`On connaît $V$ à l'infini (zéro). On avance donc de l'extérieur vers l'intérieur, zone après zone, en raccordant le potentiel à chaque frontière : le potentiel est toujours continu.` },
        { svg: figProfils, cap: String.raw`Allure de $E(r)$ et de $V(r)$. Là où le champ est nul (cavité), le potentiel est constant. Il décroît dès que le champ est non nul.` },
      ] },
      { t: String.raw`À l'extérieur : le potentiel d'une charge ponctuelle`, b: [
        { p: String.raw`Pour $r \ge R_2$ : $\dfrac{dV}{dr} = -\dfrac{Q}{4\pi\varepsilon_0\,r^2}$. Une primitive de $-\dfrac{1}{r^2}$ est $\dfrac{1}{r}$ :` },
        { f: String.raw`V(r) = \frac{Q}{4\pi\varepsilon_0\,r} + \text{cste}` },
        { p: String.raw`Quand $r \to \infty$, $V \to 0$ : la constante est nulle. Avec $Q = \rho\,\frac43\pi(R_2^3 - R_1^3)$, les $4\pi$ se simplifient :` },
        { f: String.raw`V(r) = \frac{\rho\,(R_2^3 - R_1^3)}{3\,\varepsilon_0\,r} \qquad\text{et en particulier}\qquad V(R_2) = \frac{\rho}{3\varepsilon_0}\left(R_2^2 - \frac{R_1^3}{R_2}\right)` },
      ] },
      { t: String.raw`Dans la coquille : intégrer le champ entre r et R2`, b: [
        { p: String.raw`De $E = -\dfrac{dV}{dr}$ on tire $V(r) - V(R_2) = \displaystyle\int_r^{R_2} E(r')\,dr'$ : en allant vers l'intérieur, contre le champ, le potentiel monte.` },
        { p: String.raw`Écris le champ de la coquille sous une forme facile à intégrer : $\dfrac{r'^3 - R_1^3}{r'^2} = r' - \dfrac{R_1^3}{r'^2}$.` },
        { p: String.raw`Primitives : $r'$ donne $\dfrac{r'^2}{2}$, et $-\dfrac{R_1^3}{r'^2}$ donne $+\dfrac{R_1^3}{r'}$.` },
        { f: String.raw`\int_r^{R_2} E\,dr' = \frac{\rho}{3\varepsilon_0}\left[\frac{r'^2}{2} + \frac{R_1^3}{r'}\right]_r^{R_2} = \frac{\rho}{3\varepsilon_0}\left(\frac{R_2^2}{2} + \frac{R_1^3}{R_2} - \frac{r^2}{2} - \frac{R_1^3}{r}\right)` },
      ] },
      { t: String.raw`Ajouter V(R2) et simplifier`, b: [
        { p: String.raw`Tu additionnes $V(R_2) = \dfrac{\rho}{3\varepsilon_0}\left(R_2^2 - \dfrac{R_1^3}{R_2}\right)$. Le terme $-\dfrac{R_1^3}{R_2}$ annule le $+\dfrac{R_1^3}{R_2}$ de l'intégrale, et $R_2^2 + \dfrac{R_2^2}{2} = \dfrac{3R_2^2}{2}$ :` },
        { f: String.raw`V(r) = \frac{\rho}{3\,\varepsilon_0}\left(\frac{3R_2^2}{2} - \frac{r^2}{2} - \frac{R_1^3}{r}\right) \quad (R_1 \le r \le R_2)` },
        { p: String.raw`Contrôle : en $r = R_2$ la parenthèse vaut $\dfrac{3R_2^2}{2} - \dfrac{R_2^2}{2} - \dfrac{R_1^3}{R_2} = R_2^2 - \dfrac{R_1^3}{R_2}$. On retrouve $V(R_2)$.` },
      ] },
      { t: String.raw`Dans la cavité : un potentiel constant`, b: [
        { p: String.raw`Dans la cavité $E = 0$, donc $\dfrac{dV}{dr} = 0$ : $V$ ne varie pas. Par continuité en $r = R_1$, il vaut partout $V(R_1)$. Tu remplaces $r$ par $R_1$ dans l'expression de la coquille, avec $\dfrac{R_1^3}{R_1} = R_1^2$ :` },
        { f: String.raw`V_c = \frac{\rho}{3\varepsilon_0}\left(\frac{3R_2^2}{2} - \frac{R_1^2}{2} - R_1^2\right) = \frac{\rho}{3\varepsilon_0}\left(\frac{3R_2^2}{2} - \frac{3R_1^2}{2}\right) = \frac{\rho\,(R_2^2 - R_1^2)}{2\,\varepsilon_0}` },
        { warn: String.raw`Champ nul ne veut pas dire potentiel nul. Dans la cavité le potentiel est uniforme et maximal.` },
      ] },
      { t: String.raw`Les deux applications numériques à la main`, b: [
        { p: String.raw`Avec $R_2 = 2R_1$ : $R_2^2 - \dfrac{R_1^3}{R_2} = 4R_1^2 - \dfrac{R_1^2}{2} = \dfrac{7R_1^2}{2}$, donc $V(R_2) = \dfrac{7\,\rho\,R_1^2}{6\,\varepsilon_0}$. Et $R_2^2 - R_1^2 = 3R_1^2$, donc $V_c = \dfrac{3\,\rho\,R_1^2}{2\,\varepsilon_0}$.` },
        { p: String.raw`Facteur commun : $\dfrac{\rho\,R_1^2}{\varepsilon_0} = 10^{-5}\times 10^{-4}\times 36\pi\cdot 10^{9} = 36\,\pi\ \mathrm{V}$.` },
        { f: String.raw`V(R_2) = \frac76\times 36\,\pi = 42\,\pi \approx 132\ \mathrm{V} \qquad\qquad V_c = \frac32\times 36\,\pi = 54\,\pi \approx 170\ \mathrm{V}` },
        { p: String.raw`À la main : $42\times 3{,}14 = 131{,}9$ et $54\times 3{,}14 = 169{,}6$. On a bien $V_c \gt V(R_2)$ : le potentiel monte quand on remonte le champ.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Au centre : pas de champ, donc pas de force`, b: [
        { p: String.raw`Rappel de cours : une charge $q$ dans un champ $\vec E$ subit $\vec f = q\,\vec E$. Dans la cavité, $\vec E = \vec 0$ (question 2), donc $\vec f = \vec 0$.` },
        { p: String.raw`Le proton est posé sans vitesse et ne subit aucune force : il reste immobile. Le potentiel de la cavité est élevé ($170\ \mathrm{V}$), mais une force vient d'une variation de potentiel, pas de sa valeur.` },
      ] },
      { t: String.raw`À la surface extérieure : le sens du départ`, b: [
        { p: String.raw`En $r = R_2$, le champ vaut $E(R_2)\,\vec u_r$ avec $E(R_2) \gt 0$. La force $e\,\vec E$ sur le proton (charge positive) est dans le sens du champ : il s'éloigne de la coquille, vers les potentiels décroissants.` },
      ] },
      { t: String.raw`La conservation de l'énergie`, b: [
        { p: String.raw`Rappel de cours : l'énergie potentielle d'une charge $q$ est $q\,V$. Sans autre force, $E_c + q\,V$ se conserve.` },
        { f: String.raw`\underbrace{0 + e\,V(R_2)}_{\text{départ}} = \underbrace{E_c(\infty) + e\times 0}_{\text{très loin}} \quad\Longrightarrow\quad E_c(\infty) = e\,V(R_2)` },
        { p: String.raw`Une charge $e$ qui descend une différence de potentiel de $1\ \mathrm{V}$ gagne $1\ \mathrm{eV}$. Ici $V(R_2) = 42\pi \approx 132\ \mathrm{V}$ :` },
        { f: String.raw`E_c(\infty) = 42\,\pi\ \mathrm{eV} \approx 132\ \mathrm{eV} = 132\times 1{,}6\cdot 10^{-19}\ \mathrm{J} \approx 2{,}1\cdot 10^{-17}\ \mathrm{J}` },
      ] },
    ],
    '0.4': [
      { t: String.raw`Les propriétés d'un conducteur en équilibre`, b: [
        { p: String.raw`Rappel de cours : dans un conducteur en équilibre électrostatique, le champ est nul en tout point du métal, le potentiel est uniforme, et la charge ne peut se trouver qu'en surface.` },
        { p: String.raw`La coquille a deux surfaces : la face intérieure ($r = R_1$) et la face extérieure ($r = R_2$). Il faut savoir comment $Q$ se partage entre elles.` },
      ] },
      { t: String.raw`Une sphère de Gauss dans le métal`, b: [
        { p: String.raw`Prends une sphère de centre $O$ et de rayon $r$ avec $R_1 \lt r \lt R_2$ : elle passe entièrement dans le métal. Sur elle $\vec E = \vec 0$, donc le flux est nul, donc $Q_{\text{int}} = 0$.` },
        { p: String.raw`Que contient cette sphère ? La cavité (vide, charge nulle) et la face intérieure. La face intérieure porte donc une charge nulle. Toute la charge $Q$ est sur la face extérieure.` },
        { svg: figMetal, cap: String.raw`La coquille métallique : le champ est nul dans la cavité et dans le métal, la charge est sur la face extérieure.` },
      ] },
      { t: String.raw`Le champ dans les trois zones`, b: [
        { p: String.raw`La symétrie sphérique est conservée : $\vec E = E(r)\,\vec u_r$ et $E(r)\times 4\pi r^2 = \dfrac{Q_{\text{int}}}{\varepsilon_0}$ comme à la question 2.` },
        { list: [
          String.raw`Cavité ($r \lt R_1$) : $Q_{\text{int}} = 0$, donc $E = 0$.`,
          String.raw`Métal ($R_1 \lt r \lt R_2$) : $E = 0$ (conducteur en équilibre).`,
          String.raw`Extérieur ($r \gt R_2$) : $Q_{\text{int}} = Q$, donc $E = \dfrac{Q}{4\pi\varepsilon_0\,r^2}$.`,
        ] },
      ] },
      { t: String.raw`La densité surfacique et le théorème de Coulomb`, b: [
        { p: String.raw`La charge $Q$ est répartie uniformément (symétrie sphérique) sur la sphère de rayon $R_2$, d'aire $4\pi R_2^2$ :` },
        { f: String.raw`\sigma = \frac{Q}{4\pi R_2^2}` },
        { p: String.raw`Juste à l'extérieur du conducteur, le champ trouvé par Gauss vaut $\dfrac{Q}{4\pi\varepsilon_0 R_2^2}$. Tu y reconnais $\sigma$ :` },
        { f: String.raw`E(R_2^+) = \frac{1}{\varepsilon_0}\times\frac{Q}{4\pi R_2^2} = \frac{\sigma}{\varepsilon_0}` },
        { p: String.raw`C'est le théorème de Coulomb, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$. Contrairement à la partie A, le champ est discontinu en $r = R_2$ : il saute de $0$ à $\dfrac{\sigma}{\varepsilon_0}$, parce qu'on traverse une surface chargée.` },
      ] },
    ],
    '0.5': [
      { t: String.raw`Le potentiel du conducteur`, b: [
        { p: String.raw`À l'extérieur, le champ est le même que dans la partie A, donc le potentiel aussi : $V(r) = \dfrac{Q}{4\pi\varepsilon_0\,r}$. Le conducteur est équipotentiel, son potentiel est la valeur à sa surface $r = R_2$ :` },
        { f: String.raw`V_0 = \frac{Q}{4\pi\varepsilon_0\,R_2} = 42\,\pi \approx 132\ \mathrm{V}`, n: String.raw`Même charge et même rayon extérieur que dans la partie A : c'est la valeur $V(R_2)$ déjà calculée.` },
      ] },
      { t: String.raw`La capacité, à la main`, b: [
        { p: String.raw`Rappel de cours : la capacité d'un conducteur seul est $C = \dfrac{Q}{V_0}$. Ici $Q$ se simplifie :` },
        { f: String.raw`C = 4\pi\varepsilon_0\,R_2 = \frac{R_2}{9\cdot 10^{9}} = \frac{2\cdot 10^{-2}}{9\cdot 10^{9}} = \frac29\cdot 10^{-11} \approx 2{,}2\cdot 10^{-12}\ \mathrm{F}`, n: String.raw`On utilise $4\pi\varepsilon_0 = \frac{1}{9\cdot 10^{9}}$ et $\frac29 \approx 0{,}22$.` },
        { p: String.raw`C'est la capacité d'une boule conductrice de rayon $R_2$ : que le conducteur soit plein ou creux ne change rien, toute la charge est à l'extérieur.` },
      ] },
      { t: String.raw`Le potentiel de la cavité, comparé à la partie A`, b: [
        { p: String.raw`Dans le métal et dans la cavité le champ est nul, donc le potentiel ne varie plus quand on entre : la cavité est à $V_0 \approx 132\ \mathrm{V}$.` },
        { p: String.raw`Dans la partie A elle était à $V_c \approx 170\ \mathrm{V}$. Les $38\ \mathrm{V}$ d'écart sont la montée du potentiel à travers la coquille isolante, où le champ n'était pas nul. Dans le métal, cette montée n'existe plus.` },
      ] },
    ],
    '1.0': [
      { t: String.raw`La méthode : découper le tube en tranches et additionner des potentiels`, b: [
        { p: String.raw`On ne peut pas utiliser le théorème de Gauss : le tube est de longueur finie, il n'y a pas assez de symétries. On fait un calcul direct. Rappel de cours : une charge $dq$ crée à la distance $d$ le potentiel $dV = \dfrac{dq}{4\pi\varepsilon_0\,d}$, et les potentiels s'additionnent (ce sont des nombres, pas des vecteurs).` },
        { p: String.raw`L'idée est de regrouper les charges qui sont à la même distance de $O$ : ce sont celles d'une même tranche horizontale.` },
        { svg: figTriangle, cap: String.raw`Le triangle rectangle formé par $O$, le centre de la tranche et un point $P$ de la tranche.` },
      ] },
      { t: String.raw`La charge d'une tranche`, b: [
        { p: String.raw`La tranche est une bande de la surface latérale : un ruban de longueur $2\pi R$ (le périmètre du tube) et de largeur $ds$. Son aire est $dS = 2\pi R\,ds$.` },
        { f: String.raw`dq = \sigma\,dS = \sigma\,2\pi R\,ds` },
      ] },
      { t: String.raw`La distance à O et le potentiel élémentaire`, b: [
        { p: String.raw`Dans le triangle rectangle de la figure, les côtés de l'angle droit valent $R$ et $s$ : $PO = \sqrt{R^2 + s^2}$, la même pour tous les points de la tranche.` },
        { f: String.raw`dV = \frac{dq}{4\pi\varepsilon_0\,PO} = \frac{\sigma\,2\pi R\,ds}{4\pi\varepsilon_0\sqrt{R^2 + s^2}} = \frac{\sigma\,R}{2\,\varepsilon_0}\,\frac{ds}{\sqrt{R^2 + s^2}}`, n: String.raw`$\frac{2\pi}{4\pi} = \frac12$.` },
      ] },
      { t: String.raw`L'intégration de s = 0 à s = L`, b: [
        { p: String.raw`Les tranches vont du haut du tube ($s = 0$) au bas ($s = L$). La constante $\dfrac{\sigma R}{2\varepsilon_0}$ sort de l'intégrale, et la première primitive de l'énoncé fait le reste :` },
        { f: String.raw`V(O) = \frac{\sigma\,R}{2\,\varepsilon_0}\Big[\ln\!\big(s + \sqrt{R^2 + s^2}\big)\Big]_0^L = \frac{\sigma\,R}{2\,\varepsilon_0}\Big(\ln\!\big(L + \sqrt{R^2 + L^2}\big) - \ln R\Big)` },
        { p: String.raw`En $s = 0$ : $\ln(0 + \sqrt{R^2}) = \ln R$. Puis $\ln a - \ln b = \ln\dfrac ab$ :` },
        { f: String.raw`V(O) = \frac{\sigma\,R}{2\,\varepsilon_0}\,\ln\frac{L + \sqrt{R^2 + L^2}}{R}` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`Le logarithme d'abord, en centimètres (c'est un rapport, les unités se simplifient) : $\sqrt{3^2 + 4^2} = 5$, donc $\dfrac{4 + 5}{3} = 3$ et le logarithme vaut $\ln 3 \approx 1{,}10$.` },
        { p: String.raw`Le préfacteur : $\dfrac{\sigma}{2\varepsilon_0} = \dfrac{2\cdot 10^{-8}\times 36\pi\cdot 10^{9}}{2} = 36\pi\times 10 = 360\,\pi\ \mathrm{V\cdot m^{-1}}$. Puis $360\pi\times R = 360\pi\times 3\cdot 10^{-2} = 10{,}8\,\pi\ \mathrm{V}$.` },
        { f: String.raw`V(O) = 10{,}8\,\pi\times 1{,}10 \approx 11{,}9\times 3{,}14 \approx 37\ \mathrm{V}` },
        { p: String.raw`Contrôle : le résultat est positif, comme il se doit pour une charge positive avec $V = 0$ à l'infini.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Pourquoi on ne dérive pas V(O)`, b: [
        { p: String.raw`Pour utiliser $\vec E = -\overrightarrow{\text{grad}}\,V$, il faut connaître $V$ comme une fonction de la position. À la question 1 tu as obtenu un nombre, le potentiel au seul point $O$ : on ne dérive pas un nombre.` },
        { p: String.raw`En revanche, pour un anneau, l'énoncé donne $V_a(s)$ en tout point de l'axe. On calcule donc le champ de l'anneau par le gradient, puis on additionne les champs des tranches.` },
      ] },
      { t: String.raw`Le champ d'un anneau : direction par les symétries`, b: [
        { p: String.raw`Tout plan contenant l'axe coupe l'anneau en deux moitiés identiques : c'est un plan de symétrie des charges. En un point de l'axe, le champ est contenu dans tous ces plans, donc dans leur intersection : l'axe.` },
        { p: String.raw`Il n'a donc qu'une composante, le long de l'axe, et elle se déduit de la variation de $V_a$ le long de l'axe : $E_a = -\dfrac{dV_a}{ds}$.` },
      ] },
      { t: String.raw`La dérivée, ligne par ligne`, b: [
        { p: String.raw`Écris $V_a(s) = \dfrac{q}{4\pi\varepsilon_0}\,(R^2 + s^2)^{-1/2}$. La dérivée de $u^{-1/2}$ est $-\frac12\,u^{-3/2}\,u'$, avec $u = R^2 + s^2$ et $u' = 2s$ :` },
        { f: String.raw`\frac{dV_a}{ds} = \frac{q}{4\pi\varepsilon_0}\times\left(-\frac12\right)\times 2s\times(R^2 + s^2)^{-3/2} = -\frac{q}{4\pi\varepsilon_0}\,\frac{s}{(R^2 + s^2)^{3/2}}` },
        { f: String.raw`E_a(s) = -\frac{dV_a}{ds} = \frac{q}{4\pi\varepsilon_0}\,\frac{s}{(R^2 + s^2)^{3/2}}`, n: String.raw`Positif pour $q \gt 0$ : le champ s'éloigne de l'anneau.` },
      ] },
      { t: String.raw`Le champ du tube : somme des tranches`, b: [
        { p: String.raw`Chaque tranche est un anneau de charge $dq = \sigma\,2\pi R\,ds$, situé à la distance $s$ sous $O$. Son champ en $O$ s'éloigne d'elle : il est selon $+\vec u_z$. Tous les champs ont le même sens, on additionne les normes :` },
        { f: String.raw`dE_z = \frac{\sigma\,2\pi R\,ds}{4\pi\varepsilon_0}\,\frac{s}{(R^2 + s^2)^{3/2}} = \frac{\sigma\,R}{2\,\varepsilon_0}\,\frac{s\,ds}{(R^2 + s^2)^{3/2}}` },
        { p: String.raw`Avec la deuxième primitive de l'énoncé, entre $0$ et $L$ :` },
        { f: String.raw`\left[\frac{-1}{\sqrt{R^2 + s^2}}\right]_0^L = -\frac{1}{\sqrt{R^2 + L^2}} + \frac1R` },
        { p: String.raw`Tu multiplies par $\dfrac{\sigma R}{2\varepsilon_0}$ : le $R$ se simplifie avec $\dfrac1R$.` },
        { f: String.raw`\vec E(O) = \frac{\sigma}{2\,\varepsilon_0}\left(1 - \frac{R}{\sqrt{R^2 + L^2}}\right)\vec u_z` },
      ] },
      { t: String.raw`L'application numérique et un contrôle`, b: [
        { p: String.raw`$\dfrac{R}{\sqrt{R^2 + L^2}} = \dfrac35$, donc la parenthèse vaut $\dfrac25 = 0{,}4$. Et $\dfrac{\sigma}{2\varepsilon_0} = 360\,\pi\ \mathrm{V\cdot m^{-1}}$ (question 1).` },
        { f: String.raw`E(O) = 360\,\pi\times 0{,}4 = 144\,\pi \approx 452\ \mathrm{V\cdot m^{-1}} \approx 4{,}5\cdot 10^{2}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Contrôle : si $L \to 0$ il n'y a plus de charge et la parenthèse tend bien vers $1 - 1 = 0$.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`La loi de Biot et Savart et ses ingrédients`, b: [
        { p: String.raw`Rappel de cours : un élément de courant $I\,d\vec l$ placé en $P$ crée en $M$ le champ $d\vec B = \dfrac{\mu_0\,I}{4\pi}\,\dfrac{d\vec l\wedge\overrightarrow{PM}}{PM^3}$. Ici le point de calcul est $O$.` },
        { list: [
          String.raw`Élément de courant : le long du cercle, dans le sens de $+\vec u_\theta$, de longueur $R\,d\theta$. Donc $d\vec l = R\,d\theta\,\vec u_\theta$.`,
          String.raw`Vecteur de la source vers le point : pour aller de $P$ à $O$, on revient sur l'axe ($-R\,\vec u_r$) puis on monte de $s$ ($+s\,\vec u_z$). Donc $\overrightarrow{PO} = -R\,\vec u_r + s\,\vec u_z$.`,
          String.raw`Distance : $PO = \sqrt{R^2 + s^2}$, la même pour tous les points de la spire.`,
        ] },
        { svg: figBiot, cap: String.raw`La spire vue en perspective, un élément de courant en $P$ et le champ élémentaire qu'il crée en $O$.` },
      ] },
      { t: String.raw`Le produit vectoriel`, b: [
        { p: String.raw`La base $(\vec u_r, \vec u_\theta, \vec u_z)$ est directe : $\vec u_r\wedge\vec u_\theta = \vec u_z$, $\vec u_\theta\wedge\vec u_z = \vec u_r$, $\vec u_z\wedge\vec u_r = \vec u_\theta$. Échanger les deux vecteurs change le signe.` },
        { f: String.raw`\vec u_\theta\wedge\big(-R\,\vec u_r + s\,\vec u_z\big) = -R\,\underbrace{(\vec u_\theta\wedge\vec u_r)}_{-\vec u_z} + s\,\underbrace{(\vec u_\theta\wedge\vec u_z)}_{+\vec u_r} = R\,\vec u_z + s\,\vec u_r` },
        { f: String.raw`d\vec B(O) = \frac{\mu_0\,I\,R\,d\theta}{4\pi\,(R^2 + s^2)^{3/2}}\,\big(R\,\vec u_z + s\,\vec u_r\big)` },
      ] },
      { t: String.raw`La somme sur toute la spire`, b: [
        { p: String.raw`On intègre sur $\theta$ de $0$ à $2\pi$. Le terme en $\vec u_z$ est le même pour tous les éléments : il s'additionne. Le terme en $\vec u_r$ pointe dans une direction qui tourne avec $P$ : pour deux points diamétralement opposés, les deux $\vec u_r$ sont opposés et les contributions s'annulent. Sur un tour complet, la somme est nulle.` },
        { f: String.raw`\vec B_{\text{spire}}(O) = \frac{\mu_0\,I\,R}{4\pi\,(R^2 + s^2)^{3/2}}\times R\times\int_0^{2\pi}d\theta\ \vec u_z = \frac{\mu_0\,I\,R^2}{4\pi\,(R^2 + s^2)^{3/2}}\times 2\pi\,\vec u_z` },
        { f: String.raw`\vec B_{\text{spire}}(O) = \frac{\mu_0\,I\,R^2}{2\,(R^2 + s^2)^{3/2}}\,\vec u_z`, n: String.raw`$\frac{2\pi}{4\pi} = \frac12$.` },
      ] },
      { t: String.raw`Deux contrôles`, b: [
        { p: String.raw`Symétries : tout plan contenant l'axe est un plan d'antisymétrie des courants (le courant le traverse perpendiculairement et change de sens dans le miroir). $\vec B$ est contenu dans tous ces plans, donc porté par l'axe : c'est bien ce que donne le calcul.` },
        { p: String.raw`Cas limite : pour $s = 0$, $(R^2)^{3/2} = R^3$ et la formule donne $\dfrac{\mu_0\,I\,R^2}{2R^3} = \dfrac{\mu_0\,I}{2R}$, le champ au centre d'une spire.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`Une tranche du bobinage vaut une spire de courant n I ds`, b: [
        { p: String.raw`$n$ est un nombre de spires par mètre. Sur une hauteur $ds$ il y a donc $n\,ds$ spires, chacune parcourue par $I$. Elles sont toutes à la même profondeur $s$ (à $ds$ près) : ensemble, elles valent une seule spire parcourue par $dI = n\,I\,ds$.` },
      ] },
      { t: String.raw`Le champ d'une tranche`, b: [
        { p: String.raw`Tu reprends la formule de la question 3 en remplaçant $I$ par $dI = n\,I\,ds$ :` },
        { f: String.raw`d\vec B = \frac{\mu_0\,(n\,I\,ds)\,R^2}{2\,(R^2 + s^2)^{3/2}}\,\vec u_z = \frac{\mu_0\,n\,I\,R^2}{2}\,\frac{ds}{(R^2 + s^2)^{3/2}}\,\vec u_z` },
        { p: String.raw`Toutes les tranches tournent dans le même sens : tous les $d\vec B$ sont selon $+\vec u_z$, ils s'ajoutent.` },
      ] },
      { t: String.raw`L'intégration de s = 0 à s = L`, b: [
        { p: String.raw`La troisième primitive de l'énoncé, entre $0$ et $L$ (elle vaut $0$ en $s = 0$) :` },
        { f: String.raw`\left[\frac{s}{R^2\sqrt{R^2 + s^2}}\right]_0^L = \frac{L}{R^2\sqrt{R^2 + L^2}}` },
        { p: String.raw`Tu multiplies par $\dfrac{\mu_0\,n\,I\,R^2}{2}$ : les $R^2$ se simplifient.` },
        { f: String.raw`\vec B(O) = \frac{\mu_0\,n\,I}{2}\,\frac{L}{\sqrt{R^2 + L^2}}\,\vec u_z` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`$\mu_0\,n\,I = 4\pi\cdot 10^{-7}\times 5\cdot 10^{3}\times 1 = 20\pi\cdot 10^{-4} = 2\pi\cdot 10^{-3}\ \mathrm{T}$. Et $\dfrac{L}{\sqrt{R^2 + L^2}} = \dfrac45 = 0{,}8$.` },
        { f: String.raw`B(O) = \frac{2\pi\cdot 10^{-3}}{2}\times 0{,}8 = 0{,}8\,\pi\cdot 10^{-3} \approx 2{,}5\cdot 10^{-3}\ \mathrm{T}` },
        { p: String.raw`Soit $2{,}5\ \mathrm{mT}$, environ cinquante fois le champ magnétique terrestre.` },
      ] },
    ],
    '1.4': [
      { t: String.raw`La comparaison avec le solénoïde infini`, b: [
        { p: String.raw`Le résultat s'écrit $B(O) = \mu_0\,n\,I\times\dfrac12\times\dfrac{L}{\sqrt{R^2 + L^2}}$. Avec $\dfrac12\times 0{,}8 = 0{,}4$ : le champ au centre de l'ouverture ne vaut que $40\,\%$ de $\mu_0\,n\,I$.` },
      ] },
      { t: String.raw`La limite du tube très long`, b: [
        { p: String.raw`Si $L \gg R$, alors $R^2$ est négligeable devant $L^2$ sous la racine : $\sqrt{R^2 + L^2} \approx L$ et le rapport $\dfrac{L}{\sqrt{R^2 + L^2}}$ tend vers $1$.` },
        { f: String.raw`B(O) \to \frac{\mu_0\,n\,I}{2}` },
        { p: String.raw`Au bout d'un solénoïde très long, le champ sur l'axe est la moitié du champ intérieur.` },
      ] },
      { t: String.raw`Le même résultat par superposition`, b: [
        { p: String.raw`Coupe par la pensée un solénoïde infini en deux moitiés au niveau de $O$. Le point $O$ est au centre de la face d'extrémité de chacune. D'après la formule de la question 3, une spire crée en $O$ un champ qui ne dépend que de sa distance $s$ à $O$, pas du côté où elle se trouve : les deux moitiés créent donc en $O$ le même champ $\vec B_1 = \vec B_2$.` },
        { svg: figMoities, cap: String.raw`Le solénoïde infini est la réunion de deux demi-solénoïdes accolés en $O$.` },
        { p: String.raw`Leur somme est le champ du solénoïde infini, $\mu_0\,n\,I$. Chacune apporte donc la moitié : $\dfrac{\mu_0\,n\,I}{2}$.` },
      ] },
    ],
    '2.0': [
      { t: String.raw`La densité de charge de la face de P tournée vers A`, b: [
        { p: String.raw`Sans effet de bord, la charge $Q_1$ est répartie uniformément sur un disque de rayon $a$, d'aire $S = \pi a^2$ :` },
        { f: String.raw`\sigma_1 = \frac{Q_1}{\pi a^2}` },
      ] },
      { t: String.raw`Le théorème de Coulomb et le sens du champ`, b: [
        { p: String.raw`Rappel de cours : juste à l'extérieur d'un conducteur en équilibre, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$, où $\vec n_{\text{ext}}$ est la normale qui sort du métal.` },
        { p: String.raw`Pour la face inférieure de $P$, sortir du métal c'est descendre : $\vec n_{\text{ext}} = -\vec u_z$. Et sans effet de bord, le champ garde la même valeur dans tout l'intervalle.` },
        { f: String.raw`\vec E_1 = -\frac{\sigma_1}{\varepsilon_0}\,\vec u_z` },
        { svg: figChamps, cap: String.raw`Le champ dans chaque intervalle part de l'armature $P$, chargée positivement, vers l'armature à la Terre.` },
      ] },
      { t: String.raw`La tension par la circulation du champ`, b: [
        { p: String.raw`Rappel de cours : $V_P - V_A = \displaystyle\int_P^A \vec E\cdot d\vec l$. On descend de $P$ ($z = d_1$) à $A$ ($z = 0$) le long de l'axe, avec $d\vec l = dz\,\vec u_z$ :` },
        { f: String.raw`V_P - V_A = \int_{d_1}^{0}\left(-\frac{\sigma_1}{\varepsilon_0}\right)dz = -\frac{\sigma_1}{\varepsilon_0}\,\big(0 - d_1\big) = \frac{\sigma_1\,d_1}{\varepsilon_0}` },
        { p: String.raw`Comme $V_A = 0$ et $\sigma_1 = \dfrac{Q_1}{\pi a^2}$ :` },
        { f: String.raw`V_P = \frac{Q_1\,d_1}{\varepsilon_0\,\pi a^2}` },
        { p: String.raw`Plus simplement : champ uniforme de norme $E_1$ sur une distance $d_1$, donc $V_P = E_1\,d_1$. Le signe est bon : $P$ est au potentiel le plus haut, le champ en part.` },
      ] },
      { t: String.raw`La capacité C1, expression puis valeur`, b: [
        { f: String.raw`C_1 = \frac{Q_1}{V_P} = \frac{\varepsilon_0\,\pi a^2}{d_1}`, n: String.raw`C'est la capacité d'un condensateur plan de surface $\pi a^2$ et d'épaisseur $d_1$.` },
        { p: String.raw`À la main : $\varepsilon_0\,\pi = \dfrac{\pi}{36\pi\cdot 10^{9}} = \dfrac{1}{36\cdot 10^{9}}$, les $\pi$ se simplifient. Et $a^2 = (18\cdot 10^{-2})^2 = 324\cdot 10^{-4}\ \mathrm{m^2}$.` },
        { f: String.raw`C_1 = \frac{324\cdot 10^{-4}}{36\cdot 10^{9}\times 3\cdot 10^{-3}} = \frac{324}{108}\times\frac{10^{-4}}{10^{6}} = 3\cdot 10^{-10}\ \mathrm{F} = 300\ \mathrm{pF}` },
      ] },
      { t: String.raw`L'intervalle 2 par analogie`, b: [
        { p: String.raw`Entre $P$ et $B$, tout est identique en remplaçant $Q_1$ par $Q_2$ et $d_1$ par $d_2$ : le champ part de $P$ vers $B$ (selon $+\vec u_z$), $V_P - V_B = \dfrac{\sigma_2\,d_2}{\varepsilon_0}$ et $V_B = 0$.` },
        { f: String.raw`C_2 = \frac{Q_2}{V_P} = \frac{\varepsilon_0\,\pi a^2}{d_2} = \frac{C_1}{3} = 100\ \mathrm{pF}`, n: String.raw`$d_2 = 3\,d_1$ : la capacité est trois fois plus petite.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Deux chemins pour un même potentiel`, b: [
        { p: String.raw`Le potentiel de $P$ est unique. On peut le calculer en descendant vers $A$ (question 1) ou en montant vers $B$. Comme $A$ et $B$ sont toutes les deux au potentiel $0$, les deux calculs doivent donner le même $V_P$ :` },
        { f: String.raw`\frac{Q_1\,d_1}{\varepsilon_0\,\pi a^2} = \frac{Q_2\,d_2}{\varepsilon_0\,\pi a^2} \quad\Longrightarrow\quad Q_1\,d_1 = Q_2\,d_2` },
      ] },
      { t: String.raw`Le système de deux équations`, b: [
        { p: String.raw`Deux inconnues $Q_1$ et $Q_2$, deux équations : $Q_1\,d_1 = Q_2\,d_2$ et $Q_1 + Q_2 = Q$. De la première, $Q_2 = Q_1\,\dfrac{d_1}{d_2}$. Dans la seconde :` },
        { f: String.raw`Q_1\left(1 + \frac{d_1}{d_2}\right) = Q \quad\Longrightarrow\quad Q_1\,\frac{d_1 + d_2}{d_2} = Q \quad\Longrightarrow\quad Q_1 = Q\,\frac{d_2}{d_1 + d_2}` },
        { f: String.raw`Q_2 = Q - Q_1 = Q\,\frac{d_1}{d_1 + d_2}` },
        { p: String.raw`Avec $d_1 = 3\ \mathrm{mm}$ et $d_2 = 9\ \mathrm{mm}$ : $Q_1 = \dfrac{9}{12}\,Q = \dfrac34\,Q$ et $Q_2 = \dfrac{3}{12}\,Q = \dfrac14\,Q$.` },
      ] },
      { t: String.raw`Quelle face est la plus chargée, et pourquoi`, b: [
        { p: String.raw`$Q_1 \gt Q_2$ : c'est la face tournée vers $A$, l'armature la plus proche. Les deux intervalles ont la même tension $V_P$. Dans le plus étroit, le champ $\dfrac{V_P}{d_1}$ est plus intense, et comme $E = \dfrac{\sigma}{\varepsilon_0}$, la densité de charge y est plus grande.` },
      ] },
      { t: String.raw`La capacité de l'ensemble`, b: [
        { p: String.raw`Par définition $C = \dfrac{Q}{V_P}$ avec $Q = Q_1 + Q_2$. Tu coupes la fraction en deux :` },
        { f: String.raw`C = \frac{Q_1}{V_P} + \frac{Q_2}{V_P} = C_1 + C_2 = 300 + 100 = 400\ \mathrm{pF}` },
        { p: String.raw`Les deux intervalles sont comme deux condensateurs branchés sous la même tension : leurs charges s'ajoutent, donc leurs capacités aussi.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`La charge totale et son partage`, b: [
        { f: String.raw`Q = C\,V_P = 4\cdot 10^{-10}\times 3\cdot 10^{2} = 12\cdot 10^{-8} = 1{,}2\cdot 10^{-7}\ \mathrm{C} = 120\ \mathrm{nC}` },
        { f: String.raw`Q_1 = \frac34\times 120 = 90\ \mathrm{nC} \qquad\qquad Q_2 = \frac14\times 120 = 30\ \mathrm{nC}` },
        { p: String.raw`Contrôle : $Q_1 = C_1\,V_P = 3\cdot 10^{-10}\times 300 = 9\cdot 10^{-8}\ \mathrm{C}$. C'est cohérent.` },
      ] },
      { t: String.raw`Le champ dans l'intervalle 1`, b: [
        { p: String.raw`Champ uniforme, tension $V_P$ sur l'épaisseur $d_1$ :` },
        { f: String.raw`E_1 = \frac{V_P}{d_1} = \frac{300}{3\cdot 10^{-3}} = 100\cdot 10^{3} = 10^{5}\ \mathrm{V\cdot m^{-1}}` },
      ] },
      { t: String.raw`L'énergie emmagasinée`, b: [
        { p: String.raw`Rappel de cours : l'énergie d'un système de conducteurs est $\frac12\sum q_i\,V_i$. Les armatures $A$ et $B$ sont au potentiel $0$ : leurs termes sont nuls. Il reste $P$, de charge $Q$ au potentiel $V_P$.` },
        { f: String.raw`W = \frac12\,Q\,V_P = \frac12\times 1{,}2\cdot 10^{-7}\times 300 = 180\cdot 10^{-7} = 1{,}8\cdot 10^{-5}\ \mathrm{J} = 18\ \mathrm{\mu J}` },
      ] },
    ],
    '2.3': [
      { t: String.raw`Ce qui est conservé une fois le générateur débranché`, b: [
        { p: String.raw`$P$ n'est plus reliée à rien : sa charge totale ne peut plus changer, $Q = 120\ \mathrm{nC}$. En revanche son potentiel et le partage entre $Q_1$ et $Q_2$ vont changer. $A$ et $B$ restent à $0\ \mathrm{V}$.` },
      ] },
      { t: String.raw`La nouvelle capacité`, b: [
        { p: String.raw`Les deux intervalles font maintenant $6\ \mathrm{mm}$. La capacité d'un intervalle est en $\dfrac{1}{\text{épaisseur}}$ : pour $6\ \mathrm{mm} = 2\times 3\ \mathrm{mm}$, elle vaut $\dfrac{C_1}{2} = 150\ \mathrm{pF}$.` },
        { f: String.raw`C' = 150 + 150 = 300\ \mathrm{pF}` },
      ] },
      { t: String.raw`Le nouveau potentiel et la nouvelle énergie`, b: [
        { f: String.raw`V_P' = \frac{Q}{C'} = \frac{1{,}2\cdot 10^{-7}}{3\cdot 10^{-10}} = 0{,}4\cdot 10^{3} = 400\ \mathrm{V}` },
        { f: String.raw`W' = \frac12\,Q\,V_P' = \frac12\times 1{,}2\cdot 10^{-7}\times 400 = 2{,}4\cdot 10^{-5}\ \mathrm{J} = 24\ \mathrm{\mu J}` },
        { f: String.raw`\Delta W = W' - W = 24 - 18 = +6\ \mathrm{\mu J}` },
      ] },
      { t: String.raw`Ce que dit le signe de la variation d'énergie`, b: [
        { p: String.raw`Le déplacement est lent : l'opérateur compense à chaque instant la force électrostatique. Son travail est égal à la variation d'énergie du système, $W_{\text{op}} = \Delta W = +6\ \mathrm{\mu J}$. Il est positif : l'opérateur a dû tirer $P$ contre la force électrostatique.` },
        { p: String.raw`Il a éloigné $P$ de $A$. La force électrostatique tirait donc $P$ vers $A$, l'armature la plus proche. C'est logique : la face tournée vers $A$ est la plus chargée, c'est elle qui est la plus attirée.` },
      ] },
    ],
    '2.4': [
      { t: String.raw`(a) La force électrique sur le proton`, b: [
        { p: String.raw`Dans l'intervalle 1, $\vec E_1 = -E_1\,\vec u_z$ avec $E_1 = 10^{5}\ \mathrm{V\cdot m^{-1}}$. Le proton porte $+e$ : $\vec f = e\,\vec E_1$ a le sens du champ, de $P$ vers $A$.` },
        { f: String.raw`f = e\,E_1 = 1{,}6\cdot 10^{-19}\times 10^{5} = 1{,}6\cdot 10^{-14}\ \mathrm{N}` },
      ] },
      { t: String.raw`(a) L'énergie cinétique à l'arrivée sur A`, b: [
        { p: String.raw`Conservation de $E_c + e\,V$ entre le départ (vitesse nulle, potentiel $V_P = 300\ \mathrm{V}$) et l'arrivée (potentiel $0$) :` },
        { f: String.raw`0 + e\,V_P = E_c(A) + 0 \quad\Longrightarrow\quad E_c(A) = e\,V_P = 300\ \mathrm{eV}` },
        { f: String.raw`E_c(A) = 300\times 1{,}6\cdot 10^{-19} = 480\cdot 10^{-19} = 4{,}8\cdot 10^{-17}\ \mathrm{J}` },
        { p: String.raw`Contrôle par le travail de la force : $f\times d_1 = 1{,}6\cdot 10^{-14}\times 3\cdot 10^{-3} = 4{,}8\cdot 10^{-17}\ \mathrm{J}$. C'est la même valeur.` },
      ] },
      { t: String.raw`(b) Champ magnétique parallèle au mouvement : aucun effet`, b: [
        { p: String.raw`Rappel de cours : force de Lorentz $\vec f = q\,(\vec E + \vec v\wedge\vec B)$. Le produit vectoriel de deux vecteurs parallèles est nul.` },
        { p: String.raw`Au départ $\vec v = \vec 0$, donc pas de force magnétique. La force électrique met le proton en mouvement selon $\vec u_z$. Dès lors $\vec v$ et $\vec B = B\,\vec u_z$ sont parallèles : $\vec v\wedge\vec B = \vec 0$, la force reste purement électrique et la vitesse reste selon $\vec u_z$. Rien ne change.` },
      ] },
      { t: String.raw`(c) Champ magnétique perpendiculaire : le sens de la déviation`, b: [
        { p: String.raw`Le proton descend : $\vec v = -v\,\vec u_z$. Avec $\vec B = B\,\vec u_y$ :` },
        { f: String.raw`\vec f_m = e\,\vec v\wedge\vec B = e\,(-v)\,B\,\big(\vec u_z\wedge\vec u_y\big) = -e\,v\,B\times(-\vec u_x) = +e\,v\,B\,\vec u_x` },
        { p: String.raw`On a utilisé $\vec u_y\wedge\vec u_z = \vec u_x$ (base directe), donc $\vec u_z\wedge\vec u_y = -\vec u_x$. La trajectoire se courbe vers les $x$ positifs.` },
        { svg: figProton, cap: String.raw`À gauche, la trajectoire sans champ magnétique ou avec $\vec B$ selon $\vec u_z$. À droite, avec $\vec B$ selon $\vec u_y$ (il s'enfonce dans la feuille).` },
      ] },
      { t: String.raw`(c) L'énergie à l'arrivée ne change pas`, b: [
        { p: String.raw`La force magnétique $e\,\vec v\wedge\vec B$ est toujours perpendiculaire à $\vec v$ : sa puissance $\vec f_m\cdot\vec v$ est nulle, elle ne travaille pas. Elle courbe la trajectoire sans changer la norme de la vitesse.` },
        { p: String.raw`Seule la force électrique travaille, et son travail entre $P$ et $A$ vaut $e\,(V_P - V_A)$ quel que soit le chemin :` },
        { f: String.raw`E_c(A) = e\,(V_P - V_A) = 300\ \mathrm{eV}` },
        { p: String.raw`Le proton touche $A$ plus loin vers les $x$ positifs, avec la même énergie cinétique.` },
      ] },
    ],
    '3.0': [
      { t: String.raw`Le plan étudié et ce qu'il fait aux courants`, b: [
        { p: String.raw`On regarde le plan qui passe par $M$ et qui est perpendiculaire à l'axe : le plan $(M, \vec e_r, \vec e_\theta)$. La symétrie par rapport à ce plan échange le haut et le bas.` },
        { p: String.raw`Une spire située à la distance $h$ au-dessus du plan est envoyée sur la spire située à la distance $h$ en dessous. Elle existe (la bobine est infinie), elle a le même rayon, et le courant y tourne dans le même sens : retourner le haut et le bas ne change pas le sens de rotation autour de l'axe.` },
        { svg: figSym, cap: String.raw`Le plan perpendiculaire à l'axe passant par $M$ est un plan de symétrie de la distribution de courants.` },
      ] },
      { t: String.raw`La règle pour le champ magnétique`, b: [
        { p: String.raw`Rappel de cours : si une distribution de courants admet un plan de symétrie, $\vec B$ est orthogonal à ce plan en tout point du plan. C'est l'inverse de $\vec E$, qui est contenu dans les plans de symétrie des charges.` },
        { p: String.raw`Le plan est perpendiculaire à $\vec e_z$, donc $\vec B(M)$ est porté par $\vec e_z$.` },
      ] },
      { t: String.raw`Invariances et lignes de champ`, b: [
        { p: String.raw`Si $M$ tourne autour de l'axe ou glisse le long de l'axe, il voit la même bobine : pas de dépendance en $\theta$ ni en $z$.` },
        { f: String.raw`\vec B(M) = B(r)\,\vec e_z` },
        { p: String.raw`Le champ est partout parallèle à l'axe : les lignes de champ sont des droites parallèles à $(Oz)$.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`Le théorème d'Ampère et l'orientation du contour`, b: [
        { p: String.raw`Rappel de cours : $\displaystyle\oint \vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}$, où $I_{\text{enlacé}}$ est la somme algébrique des courants qui traversent la surface délimitée par le contour.` },
        { p: String.raw`Le signe des courants est fixé par le sens de parcours, avec la règle de la main droite : les doigts suivent le contour ($A \to B$ vers le haut, puis $B \to C$ en s'éloignant de l'axe), le pouce donne la normale. Ici il s'enfonce dans la feuille à droite de l'axe : c'est $+\vec e_\theta$. Les courants du bobinage, qui vont selon $+\vec e_\theta$, sont donc comptés positivement.` },
        { svg: figContours, cap: String.raw`Le contour $ABCD$ dans les deux cas. Seul le courant du bobinage qui traverse l'intérieur du rectangle est enlacé.` },
      ] },
      { t: String.raw`La circulation, côté par côté`, b: [
        { list: [
          String.raw`$AB$ : $d\vec l = dz\,\vec e_z$, parallèle à $\vec B = B(r)\,\vec e_z$, et $B(r)$ est le même tout le long. Contribution : $B(r)\,\ell$.`,
          String.raw`$BC$ et $DA$ : $d\vec l$ est selon $\vec e_r$, perpendiculaire à $\vec B$. Contribution nulle.`,
          String.raw`$CD$ : il est à l'extérieur, où le champ est nul. Contribution nulle.`,
        ] },
        { f: String.raw`\oint \vec B\cdot d\vec l = B(r)\,\ell` },
      ] },
      { t: String.raw`AB dans le cœur : tout le bobinage est enlacé`, b: [
        { p: String.raw`Rappel : l'intensité à travers une surface est $I = j\times\text{aire}$ quand $\vec j$ est uniforme et perpendiculaire à la surface. Le rectangle coupe le bobinage sur une hauteur $\ell$ et sur toute son épaisseur $R_2 - R_1$.` },
        { f: String.raw`I_{\text{enlacé}} = j\,\ell\,(R_2 - R_1)` },
        { f: String.raw`B(r)\,\ell = \mu_0\,j\,\ell\,(R_2 - R_1) \quad\Longrightarrow\quad B = \mu_0\,j\,(R_2 - R_1)` },
        { p: String.raw`$\ell$ se simplifie, et $r$ n'apparaît pas : le champ est uniforme dans tout le cœur.` },
      ] },
      { t: String.raw`AB dans le bobinage : seulement la partie extérieure`, b: [
        { p: String.raw`Si $AB$ est à la distance $r$ avec $R_1 \lt r \lt R_2$, le rectangle ne contient plus que la partie du bobinage située entre $r$ et $R_2$ : aire $\ell\,(R_2 - r)$.` },
        { f: String.raw`B(r)\,\ell = \mu_0\,j\,\ell\,(R_2 - r) \quad\Longrightarrow\quad B(r) = \mu_0\,j\,(R_2 - r)` },
        { p: String.raw`Les couches situées entre $R_1$ et $r$ sont en dehors du rectangle : elles ne comptent pas. Plus on s'enfonce dans le bobinage vers l'extérieur, moins il reste de couches autour de soi, et plus le champ est faible.` },
      ] },
      { t: String.raw`La continuité`, b: [
        { p: String.raw`En $r = R_1$ : la formule du bobinage donne $\mu_0\,j\,(R_2 - R_1)$, la valeur du cœur. En $r = R_2$ : elle donne $0$, la valeur extérieure. Le champ est continu, ce qui est normal pour un courant réparti en volume.` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`$R_2 - R_1 = 3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$. Nombres d'un côté, puissances de dix de l'autre :` },
        { f: String.raw`4\pi\times 5\times 3 = 60\,\pi \qquad\qquad 10^{-7}\times 10^{6}\times 10^{-2} = 10^{-3}` },
        { f: String.raw`B_0 = 60\,\pi\cdot 10^{-3} = 6\pi\cdot 10^{-2}\ \mathrm{T}` },
        { p: String.raw`Et $6\times 3{,}14 = 18{,}8$ : $B_0 \approx 0{,}19\ \mathrm{T}$. C'est un champ intense, normal pour une bobine de plusieurs couches parcourue par $10\ \mathrm{A}$.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Poser le flux : un champ qui change d'expression`, b: [
        { p: String.raw`Rappel de cours : $\Phi = \displaystyle\iint \vec B\cdot d\vec S$. Sur le disque, $d\vec S = r\,dr\,d\theta\,\vec e_z$ est parallèle à $\vec B$, donc $\vec B\cdot d\vec S = B(r)\,r\,dr\,d\theta$. Comme rien ne dépend de $\theta$, l'intégrale sur $\theta$ donne $2\pi$ : on additionne des couronnes d'aire $2\pi r\,dr$.` },
        { svg: figFlux, cap: String.raw`À gauche le profil $B(r)$, à droite une couronne élémentaire du disque.` },
        { p: String.raw`$B(r)$ n'a pas la même expression dans le cœur et dans le bobinage : on calcule deux morceaux.` },
      ] },
      { t: String.raw`Le flux à travers le cœur`, b: [
        { p: String.raw`Dans le cœur le champ est uniforme : le flux est simplement champ fois aire.` },
        { f: String.raw`\Phi_{\text{cœur}} = \mu_0\,j\,(R_2 - R_1)\times\pi R_1^2 = \mu_0\,j\,\pi\,\big(R_2 R_1^2 - R_1^3\big)` },
      ] },
      { t: String.raw`Le flux à travers le bobinage`, b: [
        { f: String.raw`\Phi_{\text{bob}} = \int_{R_1}^{R_2}\mu_0\,j\,(R_2 - r)\,2\pi r\,dr = 2\pi\,\mu_0\,j\int_{R_1}^{R_2}\big(R_2\,r - r^2\big)\,dr` },
        { p: String.raw`Primitives : $R_2\,r$ donne $\dfrac{R_2\,r^2}{2}$, et $r^2$ donne $\dfrac{r^3}{3}$.` },
        { f: String.raw`\left[\frac{R_2\,r^2}{2} - \frac{r^3}{3}\right]_{R_1}^{R_2} = \left(\frac{R_2^3}{2} - \frac{R_2^3}{3}\right) - \left(\frac{R_2 R_1^2}{2} - \frac{R_1^3}{3}\right) = \frac{R_2^3}{6} - \frac{R_2 R_1^2}{2} + \frac{R_1^3}{3}` },
        { p: String.raw`Tu multiplies par $2\pi\,\mu_0\,j$ :` },
        { f: String.raw`\Phi_{\text{bob}} = \mu_0\,j\,\pi\left(\frac{R_2^3}{3} - R_2 R_1^2 + \frac{2R_1^3}{3}\right)` },
      ] },
      { t: String.raw`La somme et la simplification`, b: [
        { p: String.raw`Tu additionnes les deux parenthèses. Les termes $+R_2 R_1^2$ et $-R_2 R_1^2$ s'annulent, et $-R_1^3 + \dfrac{2R_1^3}{3} = -\dfrac{R_1^3}{3}$ :` },
        { f: String.raw`\Phi = \mu_0\,j\,\pi\left(\frac{R_2^3}{3} - \frac{R_1^3}{3}\right) = \frac{\mu_0\,j\,\pi}{3}\,\big(R_2^3 - R_1^3\big)` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { p: String.raw`En centimètres : $6^3 - 3^3 = 216 - 27 = 189$, donc $R_2^3 - R_1^3 = 189\cdot 10^{-6}\ \mathrm{m^3}$, et $\dfrac{189}{3} = 63$.` },
        { f: String.raw`4\pi\times 5\times\pi\times 63 = 1260\,\pi^2 \qquad\qquad 10^{-7}\times 10^{6}\times 10^{-6} = 10^{-7}` },
        { f: String.raw`\Phi = 1260\,\pi^2\cdot 10^{-7} = 126\,\pi^2\cdot 10^{-6}\ \mathrm{T\cdot m^{2}}` },
        { p: String.raw`Avec $\pi^2 \approx 9{,}87$ : $126\times 9{,}87 \approx 1244$. Donc $\Phi \approx 1{,}2\cdot 10^{-3}\ \mathrm{T\cdot m^{2}}$.` },
      ] },
      { t: String.raw`Le contrôle par encadrement`, b: [
        { p: String.raw`Le flux doit dépasser celui du cœur seul : $B_0\,\pi R_1^2 = 6\pi\cdot 10^{-2}\times\pi\times 9\cdot 10^{-4} = 54\,\pi^2\cdot 10^{-6} \approx 5{,}3\cdot 10^{-4}\ \mathrm{T\cdot m^2}$.` },
        { p: String.raw`Il doit rester inférieur à ce qu'on aurait avec $B_0$ sur tout le disque : $B_0\,\pi R_2^2 = 216\,\pi^2\cdot 10^{-6} \approx 2{,}1\cdot 10^{-3}\ \mathrm{T\cdot m^2}$. Le résultat $126\,\pi^2\cdot 10^{-6}$ est bien entre $54$ et $216$.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`La force de Laplace et le champ à utiliser`, b: [
        { p: String.raw`Rappel de cours : un élément de fil $d\vec l$ parcouru par un courant $i$ dans un champ $\vec B$ subit $d\vec F = i\,d\vec l\wedge\vec B$. Pour un tronçon court et un champ qui ne varie pas le long du tronçon : $\vec F = i\,\vec{\ell'}\wedge\vec B$.` },
        { p: String.raw`Le tronçon est sur la couche interne, en $r = R_1$ : le champ y vaut $B_0\,\vec e_z$ (question 2). Sa longueur $\ell' = 1\ \mathrm{cm}$ est petite devant le périmètre de la spire, on l'assimile à un segment dirigé selon $\vec e_\theta$.` },
      ] },
      { t: String.raw`Le produit vectoriel`, b: [
        { p: String.raw`Base directe $(\vec e_r, \vec e_\theta, \vec e_z)$ : $\vec e_\theta\wedge\vec e_z = +\vec e_r$.` },
        { f: String.raw`\vec F = i\,\ell'\,B_0\,\big(\vec e_\theta\wedge\vec e_z\big) = +\,i\,\ell'\,B_0\,\vec e_r` },
        { svg: figLaplace, cap: String.raw`Vue de dessus : le courant tourne dans le sens de $+\vec e_\theta$, le champ sort de la feuille, la force est radiale et vers l'extérieur.` },
      ] },
      { t: String.raw`La norme, à la main`, b: [
        { f: String.raw`F = i\,\ell'\,B_0 = 10\times 10^{-2}\times 6\pi\cdot 10^{-2} = 6\pi\cdot 10^{-3}\ \mathrm{N} \approx 1{,}9\cdot 10^{-2}\ \mathrm{N}` },
        { p: String.raw`Environ le poids d'un objet de $2\ \mathrm{g}$, pour un seul centimètre de fil.` },
      ] },
      { t: String.raw`Conclusion sur le bobinage, et la couche externe`, b: [
        { p: String.raw`La force est selon $+\vec e_r$ : elle pousse le fil loin de l'axe. Chaque spire est tirée vers l'extérieur sur tout son tour : le bobinage a tendance à s'élargir.` },
        { p: String.raw`Sur la couche externe, en $r = R_2$, le champ est nul : $\vec F = \vec 0$. Entre les deux, la force décroît comme le champ, linéairement.` },
      ] },
    ],
  },
};

})();

export default { ...p3, ...p4, ...p5 };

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


export default {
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

// Détail pas à pas du second DS blanc sur le TD4 (conducteurs et condensateurs).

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
const ell = (cx, cy, rx, ry, c = C, dash = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const pth = (pts, c = C, dash = '') => `<path d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join(' ')}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// Signes répartis sur un cercle de rayon r.
const ring = (cx, cy, r, n, ch, c = C, off = 0) => Array.from({ length: n }, (_, i) => {
  const a = off + (2 * Math.PI * i) / n;
  return tx(cx + r * Math.cos(a), cy + r * Math.sin(a) + 4.5, ch, 'middle', c);
}).join('');
// Signes alignés sur une horizontale.
const row = (x1, x2, y, n, ch, c = C) => Array.from({ length: n }, (_, i) => tx(x1 + ((x2 - x1) * i) / (n - 1), y + 4.5, ch, 'middle', c)).join('');

// ---------- Exercice 1 ----------
const filBase = ln(100, 60, 410, 60) + ln(100, 120, 410, 120) + ell(100, 90, 12, 30) + ell(410, 90, 12, 30) +
  tx(100, 44, it('A'), 'middle') + tx(410, 44, it('B'), 'middle');

const figSens = svg(520, 200, filBase +
  arr(190, 76, 300, 76, ACC) + tx(308, 80, it('j'), 'start', ACC) +
  [170, 250, 330].map((x) => circ(x, 104, 7, SUN) + tx(x, 108.5, '−', 'middle', SUN) + arr(x - 9, 104, x - 42, 104, SUN)).join('') +
  tx(352, 108, it('v'), 'start', SUN) +
  arr(22, 90, 80, 90, ACC) + tx(50, 80, it('I'), 'middle', ACC) + arr(430, 90, 488, 90, ACC) + tx(459, 80, it('I'), 'middle', ACC) +
  tx(255, 152, `courant ${it('I')} et vecteur ${it('j')} : de ${it('A')} vers ${it('B')}`, 'middle', ACC) +
  tx(255, 176, `électrons (charge −${it('e')}) : vitesse ${it('v')} de ${it('B')} vers ${it('A')}`, 'middle', SUN));

const figCirc = svg(520, 210, filBase +
  ln(100, 90, 410, 90, C, '4 4') +
  arr(150, 76, 230, 76, SUN) + tx(238, 80, it('E'), 'start', SUN) +
  arr(300, 90, 340, 90, ACC) + tx(320, 108, `d${it('l')}`, 'middle', ACC) +
  darr(100, 150, 410, 150) + tx(255, 170, it('ℓ'), 'middle') +
  tx(100, 196, `${it('V')}${sb('A')} : potentiel le plus haut`, 'middle') +
  tx(410, 196, `${it('V')}${sb('B')} : potentiel le plus bas`, 'middle'));

// ---------- Exercice 2 ----------
const R = (i) => `${it('R')}${sb(i)}`;
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];

// Sphère de Gauss tracée dans le métal de B, avec les trois couches de charge.
const figGaussMetal = svg(540, 330, (() => {
  const cx = 160, cy = 165, r1 = 40, r2 = 85, r3 = 135;
  return circ(cx, cy, r1, ACC) + circ(cx, cy, r2) + circ(cx, cy, r3) + circ(cx, cy, 110, SUN, '6 4') +
    ring(cx, cy, r1 - 9, 6, '+', ACC, 0.5) + ring(cx, cy, r2 + 9, 10, '−', C, 0.3) + ring(cx, cy, r3 - 9, 14, '+', C, 0.2) +
    dot(cx, cy) + tx(cx + 7, cy + 4, it('O')) + tx(cx, cy - 55, 'vide', 'middle') +
    ln(322, 60, 344, 60, ACC) + tx(352, 64, `surface de ${it('A')} : ${it('q')}`, 'start', ACC) +
    ln(322, 92, 344, 92) + tx(352, 96, `face ${R('2')} : ${it('q')}${sb('int')}`) +
    ln(322, 124, 344, 124) + tx(352, 128, `face ${R('3')} : ${it('q')}${sb('ext')}`) +
    ln(322, 166, 344, 166, SUN, '6 4') + tx(352, 170, `${it('S')}${sb('G')} : sphère de rayon ${it('r')}`, 'start', SUN) +
    tx(352, 190, `tracée dans le métal de ${it('B')}`, 'start', SUN) +
    tx(352, 210, `(${R('2')} inférieur à ${it('r')} inférieur à ${R('3')})`, 'start', SUN) +
    tx(352, 246, `sur ${it('S')}${sb('G')} : ${it('E')} = 0 partout`) +
    tx(352, 266, `dedans : ${it('q')} + ${it('q')}${sb('int')}`);
})());

// Plans de symétrie passant par un point M quelconque.
const figSymSph = svg(540, 300, (() => {
  const cx = 140, cy = 160;
  const [mx, my] = pol(cx, cy, 118, -30), [ex, ey] = pol(cx, cy, 166, -30);
  const [ax, ay] = pol(cx, cy, 125, 150), [bx, by] = pol(cx, cy, 185, -30);
  return circ(cx, cy, 30, ACC) + circ(cx, cy, 62) + circ(cx, cy, 92) +
    ln(ax, ay, bx, by, SUN, '6 4') + dot(cx, cy) + tx(cx - 4, cy + 20, it('O'), 'middle') +
    dot(mx, my, ACC) + tx(mx - 4, my - 10, it('M'), 'end', ACC) + arr(mx, my, ex, ey, ACC) + tx(ex + 4, ey + 20, it('E'), 'start', ACC) +
    tx(bx - 12, by - 6, 'Π' + sb('2'), 'end', SUN) +
    tx(330, 70, `Π${sb('1')} : le plan de la feuille`) + tx(330, 90, `(il contient ${it('O')} et ${it('M')})`) +
    tx(330, 126, `Π${sb('2')} : plan contenant (${it('OM')}),`, 'start', SUN) + tx(330, 146, 'perpendiculaire à la feuille,', 'start', SUN) + tx(330, 166, 'vu ici par la tranche', 'start', SUN) +
    tx(330, 202, `${it('E')} est dans Π${sb('1')} et dans Π${sb('2')} :`, 'start', ACC) + tx(330, 222, `il est porté par (${it('OM')})`, 'start', ACC);
})());

// Sphère de Gauss dans le vide et flux sortant.
const figGaussSph = svg(540, 300, (() => {
  const cx = 150, cy = 150, rg = 58;
  const arrows = [20, 110, 200, 290].map((d) => { const [x1, y1] = pol(cx, cy, rg, d), [x2, y2] = pol(cx, cy, rg + 30, d); return arr(x1, y1, x2, y2, ACC); }).join('');
  const [rx, ry] = pol(cx, cy, rg, -40);
  return circ(cx, cy, 28, ACC) + circ(cx, cy, 100) + circ(cx, cy, 130) + circ(cx, cy, rg, SUN, '6 4') + arrows +
    dot(cx, cy) + tx(cx - 6, cy + 16, it('O'), 'end') + ln(cx, cy, rx, ry, SUN) + tx(cx + 42, cy - 17, it('r'), 'start', SUN) +
    tx(cx, cy - 109, `métal de ${it('B')}`, 'middle') +
    ln(312, 70, 334, 70, SUN, '6 4') + tx(342, 74, `${it('S')}${sb('G')} : sphère de centre ${it('O')},`, 'start', SUN) + tx(342, 94, `de rayon ${it('r')}, d'aire 4π${it('r')}²`, 'start', SUN) +
    arr(312, 130, 336, 130, ACC) + tx(342, 134, `${it('E')}(${it('r')}) : même norme partout`, 'start', ACC) + tx(342, 154, `sur ${it('S')}${sb('G')}, parallèle à la`, 'start', ACC) + tx(342, 174, `normale sortante ${it('n')}`, 'start', ACC) +
    tx(342, 214, `flux = ${it('E')}(${it('r')}) × 4π${it('r')}²`);
})());

// Graphe de E(r).
const figEr = svg(540, 270, (() => {
  const x0 = 96, y0 = 205, sx = 32, X = (r) => x0 + sx * r, Y = (e) => y0 - 150 * e; // e en unités de E(R1)
  const seg = (a, b) => pth(Array.from({ length: 31 }, (_, i) => { const r = a + ((b - a) * i) / 30; return [X(r), Y(9 / (r * r))]; }), ACC);
  return arr(x0, y0, 500, y0) + tx(506, y0 + 4, it('r')) + arr(x0, y0, x0, 28) + tx(x0 + 8, 34, `${it('E')}(${it('r')})`) +
    pth([[x0, y0 - 1.5], [X(3), y0 - 1.5]], ACC) + ln(X(3), y0, X(3), Y(1), ACC, '3 3') + seg(3, 6) + ln(X(6), Y(0.25), X(6), y0, ACC, '3 3') +
    pth([[X(6), y0 - 1.5], [X(9), y0 - 1.5]], ACC) + ln(X(9), y0, X(9), Y(1 / 9), ACC, '3 3') + seg(9, 12.3) +
    ln(x0 - 5, Y(1), X(3), Y(1), C, '2 4') + tx(x0 - 8, Y(1) + 4, '2·10⁴', 'end') + ln(x0 - 5, Y(0.25), X(6), Y(0.25), C, '2 4') + tx(x0 - 8, Y(0.25) + 4, '5·10³', 'end') +
    tx(x0 - 8, 34, 'V/m', 'end') +
    tx(X(3), y0 + 18, R('1'), 'middle') + tx(X(6), y0 + 18, R('2'), 'middle') + tx(X(9), y0 + 18, R('3'), 'middle') +
    tx(X(1.5), y0 + 44, `métal ${it('A')}`, 'middle') + tx(X(4.5), y0 + 44, 'vide', 'middle') + tx(X(7.5), y0 + 44, `métal ${it('B')}`, 'middle') + tx(X(10.7), y0 + 44, 'vide', 'middle') +
    tx(X(4.5) + 14, Y(0.55), `${it('Kq')}/${it('r')}²`, 'start', ACC) + tx(X(10.5), Y(0.2), `${it('Kq')}/${it('r')}²`, 'middle', ACC);
})());

// Graphe de V(r).
const figVr = svg(540, 270, (() => {
  const x0 = 96, y0 = 205, sx = 32, X = (r) => x0 + sx * r, Y = (v) => y0 - 0.29 * v; // r en cm, v en volts
  const seg = (a, b, f) => pth(Array.from({ length: 31 }, (_, i) => { const r = a + ((b - a) * i) / 30; return [X(r), Y(f(r))]; }), ACC);
  return arr(x0, y0, 500, y0) + tx(506, y0 + 4, it('r')) + arr(x0, y0, x0, 28) + tx(x0 + 8, 34, `${it('V')}(${it('r')}) en volts`) +
    ln(x0, Y(500), X(3), Y(500), ACC) + seg(3, 6, (r) => 200 + 1800 / r - 300) + ln(X(6), Y(200), X(9), Y(200), ACC) + seg(9, 12.3, (r) => 1800 / r) +
    tx(x0 - 8, Y(500) + 4, '500', 'end') + ln(x0 - 5, Y(200), X(6), Y(200), C, '2 4') + tx(x0 - 8, Y(200) + 4, '200', 'end') +
    ln(X(3), y0, X(3), Y(500), C, '2 4') + ln(X(6), y0, X(6), Y(200), C, '2 4') + ln(X(9), y0, X(9), Y(200), C, '2 4') +
    tx(X(3), y0 + 18, R('1'), 'middle') + tx(X(6), y0 + 18, R('2'), 'middle') + tx(X(9), y0 + 18, R('3'), 'middle') +
    tx(X(1.5), y0 + 44, `métal ${it('A')}`, 'middle') + tx(X(4.5), y0 + 44, 'vide', 'middle') + tx(X(7.5), y0 + 44, `métal ${it('B')}`, 'middle') + tx(X(10.7), y0 + 44, 'vide', 'middle') +
    tx(X(1.5), Y(500) - 14, `${it('V')}${sb('A')}`, 'middle', ACC) + tx(X(7.5), Y(200) - 14, `${it('V')}${sb('B')}`, 'middle', ACC) + tx(X(10.9), Y(1800 / 10.9) - 10, `${it('Kq')}/${it('r')}`, 'middle', ACC) +
    darr(X(5) + 60, Y(500), X(5) + 60, Y(200), SUN) + tx(X(5) + 68, Y(350) + 4, '300 V', 'start', SUN);
})());

// Coquille reliée à la Terre.
const figTerre = svg(540, 320, (() => {
  const cx = 160, cy = 160, r1 = 40, r2 = 85, r3 = 135;
  return circ(cx, cy, r1, ACC) + circ(cx, cy, r2) + circ(cx, cy, r3) +
    ring(cx, cy, r1 - 9, 6, '+', ACC, 0.5) + ring(cx, cy, r2 + 9, 10, '−', C, 0.3) +
    dot(cx, cy) + tx(cx + 7, cy + 4, it('O')) + tx(cx, cy - 55, 'vide', 'middle') +
    ln(cx + r3, cy, 330, cy, SUN) + ln(330, cy, 330, 205, SUN) + ln(316, 205, 344, 205, SUN) + ln(321, 211, 339, 211, SUN) + ln(326, 217, 334, 217, SUN) +
    tx(352, 214, `Terre : ${it('V')}${sb('B')} = 0`, 'start', SUN) +
    tx(352, 60, `surface de ${it('A')} : +${it('q')} (inchangé)`, 'start', ACC) +
    tx(352, 84, `face ${R('2')} : −${it('q')} (inchangé)`) +
    tx(352, 108, `face ${R('3')} : plus aucune charge`) +
    tx(352, 132, `dehors : ${it('E')} = 0`);
})());

// ---------- Exercice 3 ----------
// Deux cylindres de Gauss entre l'armature positive et la lame.
const figGaussLame = svg(560, 290,
  rect(100, 216, 260, 24, ACC) + rect(100, 40, 260, 24, ACC) + rect(100, 112, 260, 50, SUN) +
  row(116, 344, 224, 9, '+') + row(116, 344, 154, 9, '−') + row(116, 344, 120, 9, '+') + row(116, 344, 56, 9, '−') +
  rect(131, 138, 55, 94, SUN, '6 4') + rect(274, 190, 55, 42, ACC, '6 4') +
  arr(301, 190, 301, 168, ACC) + tx(309, 184, it('E'), 'start', ACC) +
  tx(92, 232, 'armature +', 'end') + tx(92, 141, 'lame', 'end') + tx(92, 56, 'armature −', 'end') +
  ln(376, 70, 398, 70, SUN, '6 4') + tx(404, 74, 'cylindre 1 : une base', 'start', SUN) + tx(404, 94, 'dans chaque métal,', 'start', SUN) + tx(404, 114, 'flux nul', 'start', SUN) +
  ln(376, 160, 398, 160, ACC, '6 4') + tx(404, 164, 'cylindre 2 : base du', 'start', ACC) + tx(404, 184, `haut dans l'air,`, 'start', ACC) + tx(404, 204, `flux ${it('E')} × ${it('S')}${sb('b')}`, 'start', ACC) +
  tx(404, 244, `${it('S')}${sb('b')} : aire d'une base`));

// Profil du champ le long de (Oz) avec la lame.
const figEz = svg(540, 250, (() => {
  const x0 = 80, y0 = 195, X = (z) => x0 + 120 * z, yE = 85, z1 = 1.2;
  return arr(x0, y0, 490, y0) + tx(496, y0 + 4, it('z')) + arr(x0, y0, x0, 28) + tx(x0 + 8, 34, `${it('E')}(${it('z')})`) +
    pth([[x0, yE], [X(z1), yE], [X(z1), y0 - 1.5], [X(z1 + 1), y0 - 1.5], [X(z1 + 1), yE], [X(3), yE], [X(3), y0]], ACC) +
    tx(x0 - 8, yE + 4, `${it('E')}${sb('0')}`, 'end') + tx(x0 - 8, y0 + 4, '0', 'end') +
    tx(X(0), y0 + 20, '0', 'middle') + tx(X(z1), y0 + 20, `${it('z')}${sb('1')}`, 'middle') + tx(X(z1 + 1), y0 + 20, `${it('z')}${sb('1')} + ${it('d')}`, 'middle') + tx(X(3), y0 + 20, it('e'), 'middle') +
    tx(X(z1 / 2), 145, `aire ${it('E')}${sb('0')}${it('z')}${sb('1')}`, 'middle') +
    tx(X(z1 + 0.5), 145, 'lame :', 'middle', SUN) + tx(X(z1 + 0.5), 165, `${it('E')} = 0`, 'middle', SUN) +
    tx(X(3) + 8, 125, 'aire', 'start') + tx(X(3) + 8, 145, `${it('E')}${sb('0')}(${it('e')} − ${it('z')}${sb('1')} − ${it('d')})`, 'start') +
    tx(X(0.3), y0 + 44, 'armature +', 'middle') + tx(X(3), y0 + 44, 'armature −', 'middle');
})());

// Plan chargé seul : symétrie et cylindre de Gauss à cheval.
const figPlan = svg(540, 280,
  ln(70, 140, 320, 140, ACC) + ln(70, 143, 320, 143, ACC) + row(84, 306, 128, 8, '+', ACC) +
  rect(165, 62, 60, 156, SUN, '6 4') +
  arr(195, 62, 195, 26, ACC) + tx(203, 38, `${it('E')}(${it('z')})`, 'start', ACC) +
  arr(195, 218, 195, 254, ACC) + tx(203, 250, `${it('E')}(${it('z')})`, 'start', ACC) +
  arr(40, 262, 40, 22, C, '4 4') + tx(48, 30, it('z')) +
  ln(34, 62, 46, 62) + tx(30, 66, `+${it('z')}`, 'end') + ln(34, 218, 46, 218) + tx(30, 222, `−${it('z')}`, 'end') + ln(34, 141.5, 46, 141.5) + tx(30, 146, '0', 'end') +
  tx(328, 146, `+${it('σ')}`, 'start', ACC) +
  tx(366, 60, `cylindre à cheval sur le plan,`, 'start', SUN) + tx(366, 80, `bases d'aire ${it('S')}${sb('b')}`, 'start', SUN) +
  tx(366, 116, `flux par la base du haut : ${it('E S')}${sb('b')}`) + tx(366, 136, `flux par la base du bas : ${it('E S')}${sb('b')}`) + tx(366, 156, 'flux latéral : 0') +
  tx(366, 192, `charge intérieure : ${it('σ S')}${sb('b')}`, 'start', ACC));

// Forces sur l'armature négative pendant l'écartement.
const figForce = svg(540, 270,
  rect(120, 216, 250, 12, ACC) + rect(120, 92, 250, 12, ACC) +
  tx(382, 226, `armature +, charge +${it('Q')}(${it('x')}), fixe`, 'start') + tx(382, 102, `armature −, charge −${it('Q')}(${it('x')})`, 'start') +
  arr(190, 106, 190, 156, SUN) + tx(198, 150, `${it('F')} : attraction`, 'start', SUN) +
  arr(300, 90, 300, 40, ACC) + tx(308, 50, `${it('F')}${sb('op')} : opérateur`, 'start', ACC) +
  arr(245, 84, 245, 56) + tx(238, 66, `d${it('x')}`, 'end') +
  arr(70, 250, 70, 30, C, '4 4') + tx(78, 38, it('z')) + ln(64, 216, 76, 216) + tx(60, 220, '0', 'end') + ln(64, 104, 76, 104) + tx(60, 108, it('x'), 'end') +
  arr(150, 212, 150, 178, C, '3 3') + tx(158, 196, `champ de l'armature + seule`, 'start'));

// ---------- Exercice 4 ----------
// Plans de symétrie du condensateur cylindrique (coupe perpendiculaire à l'axe).
const figSymCyl = svg(560, 300, (() => {
  const cx = 150, cy = 150;
  const [mx, my] = pol(cx, cy, 62, -30), [ex, ey] = pol(cx, cy, 104, -30);
  const [ax, ay] = pol(cx, cy, 138, 150), [bx, by] = pol(cx, cy, 138, -30);
  return circ(cx, cy, 10, ACC) + circ(cx, cy, 118) + ln(ax, ay, bx, by, SUN, '6 4') +
    dot(mx, my, ACC) + tx(mx - 2, my - 10, it('M'), 'end', ACC) + arr(mx, my, ex, ey, ACC) + tx(ex - 2, ey + 22, it('E'), 'middle', ACC) +
    tx(bx + 4, by - 4, 'Π' + sb('1'), 'start', SUN) + tx(cx - 6, cy + 28, `axe (${it('Oz')})`, 'middle') +
    tx(318, 66, `Π${sb('1')} : plan contenant l'axe (${it('Oz')})`, 'start', SUN) + tx(318, 86, `et ${it('M')}, vu ici par la tranche`, 'start', SUN) +
    tx(318, 122, `Π${sb('2')} : le plan de la feuille,`) + tx(318, 142, `perpendiculaire à l'axe en ${it('M')}`) +
    tx(318, 178, `${it('E')} est dans Π${sb('1')} et dans Π${sb('2')} :`, 'start', ACC) + tx(318, 198, `il est radial, porté par ${it('u')}${sb('r')}`, 'start', ACC);
})());

// Cylindre de Gauss vu de côté.
const figGaussCyl = svg(590, 290,
  ln(40, 44, 390, 44) + ln(40, 244, 390, 244) + rect(40, 138, 350, 12, ACC) +
  tx(44, 36, `gaine (−${it('Q')})`) + tx(44, 130, `âme (+${it('Q')})`, 'start', ACC) + tx(396, 148, `(${it('Oz')})`) +
  ln(160, 89, 300, 89, SUN, '6 4') + ln(160, 199, 300, 199, SUN, '6 4') + ell(160, 144, 13, 55, SUN, '6 4') + ell(300, 144, 13, 55, SUN, '6 4') +
  arr(200, 89, 200, 56, ACC) + arr(260, 89, 260, 56, ACC) + arr(200, 199, 200, 232, ACC) + arr(260, 199, 260, 232, ACC) + tx(268, 70, it('E'), 'start', ACC) +
  arr(313, 110, 346, 110) + tx(350, 106, it('n')) + arr(313, 178, 313, 211, ACC) + tx(321, 206, it('E'), 'start', ACC) +
  ln(128, 144, 128, 89, SUN) + ln(122, 89, 134, 89, SUN) + ln(122, 144, 134, 144, SUN) + tx(118, 120, it('r'), 'end', SUN) +
  darr(160, 270, 300, 270, SUN) + tx(230, 286, it('h'), 'middle', SUN) +
  tx(452, 60, 'disques :', 'start', SUN) + tx(452, 80, `${it('E')} perpendiculaire`, 'start', SUN) + tx(452, 100, `à ${it('n')}, flux nul`, 'start', SUN) +
  tx(452, 150, 'surface latérale :', 'start', ACC) + tx(452, 170, `${it('E')} parallèle à ${it('n')},`, 'start', ACC) + tx(452, 190, `flux ${it('E')}(${it('r')}) × 2π${it('rh')}`, 'start', ACC));

// Potentiel entre les armatures.
const figVlog = svg(540, 270, (() => {
  const x0 = 84, y0 = 205, X = (r) => x0 + 38 * r, Y = (u) => y0 - 150 * u; // r en mm, u = V/U0
  const V = (r) => Math.log(10 / r) / Math.log(20);
  const curve = pth(Array.from({ length: 61 }, (_, i) => { const r = 0.5 + (9.5 * i) / 60; return [X(r), Y(V(r))]; }), ACC);
  const rm = Math.sqrt(5);
  return arr(x0, y0, 492, y0) + tx(498, y0 + 4, it('r')) + arr(x0, y0, x0, 28) + tx(x0 + 8, 34, `${it('V')}(${it('r')})`) + curve +
    ln(x0 - 5, Y(1), X(0.5), Y(1), C, '2 4') + tx(x0 - 8, Y(1) + 4, `${it('U')}${sb('0')}`, 'end') + ln(X(0.5), y0, X(0.5), Y(1), C, '2 4') +
    ln(x0 - 5, Y(0.5), X(rm), Y(0.5), SUN, '4 3') + ln(X(rm), Y(0.5), X(rm), y0, SUN, '4 3') + tx(x0 - 8, Y(0.5) + 4, `${it('U')}${sb('0')}/2`, 'end', SUN) +
    ln(X(5.25), y0, X(5.25), Y(V(5.25)), C, '2 4') + dot(X(5.25), Y(V(5.25))) + tx(X(5.25) + 8, Y(V(5.25)) - 8, `environ 0,2 ${it('U')}${sb('0')}`) +
    tx(X(0.5), y0 + 18, R('1'), 'middle') + tx(X(rm), y0 + 18, `${it('r')}${sb('m')}`, 'middle', SUN) + tx(X(5.25), y0 + 18, 'mi-distance', 'middle') + tx(X(10), y0 + 18, R('2'), 'middle') +
    tx(X(rm), y0 + 42, '2,2 mm', 'middle', SUN) + tx(X(5.25), y0 + 42, '5,25 mm', 'middle') + tx(X(10), y0 + 42, '10 mm', 'middle');
})());

// Les deux condensateurs reliés, interrupteur fermé.
const figApres = svg(520, 220, (() => {
  const cond = (x) => ln(x, 50, x, 100) + ln(x - 22, 100, x + 22, 100) + ln(x - 22, 120, x + 22, 120) + ln(x, 120, x, 170);
  return cond(130) + cond(390) + ln(130, 50, 390, 50, ACC) + ln(130, 170, 390, 170) +
    tx(160, 98, `+${it('Q')}${sb('1')}`, 'start', ACC) + tx(160, 132, `−${it('Q')}${sb('1')}`) +
    tx(100, 106, `${it('C')}${sb('1')}`, 'end') + tx(100, 124, '10 pF', 'end') +
    tx(420, 98, `+${it('Q')}${sb('2')}`, 'start', ACC) + tx(420, 132, `−${it('Q')}${sb('2')}`) +
    tx(360, 106, `${it('C')}${sb('2')}`, 'end') + tx(360, 124, '20 pF', 'end') +
    darr(260, 58, 260, 162, SUN) + tx(268, 114, `${it('U')}${sb('f')}`, 'start', SUN) +
    tx(260, 36, `âmes reliées, isolées du reste : ${it('Q')}${sb('1')} + ${it('Q')}${sb('2')} = ${it('Q')}${sb('0')}`, 'middle', ACC) +
    tx(260, 192, 'gaines reliées', 'middle') + tx(260, 212, `même tension ${it('U')}${sb('f')} aux bornes des deux`, 'middle', SUN);
})());


export default {
  'em-td4b': {
    // ================= Exercice 1 =================
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et les deux formules du cours`,
        b: [
          { p: String.raw`Deux grandeurs : la densité de courant $j$ (le courant par unité de surface) et la vitesse d'ensemble $v$ des électrons. Le cours donne une formule pour chacune.` },
          { f: String.raw`I = \iint_S \vec j\cdot\vec n\,dS \qquad\qquad \vec j = \rho\,\vec v`, n: String.raw`$\rho$ : densité volumique des charges mobiles, en $\mathrm{C\cdot m^{-3}}$ ; $\vec v$ : leur vitesse moyenne.` },
          { p: String.raw`Ici le courant est uniforme sur la section et perpendiculaire à elle : $\vec j\cdot\vec n = j$ est le même en tout point, il sort de l'intégrale. Il reste $I = j\,s$.` },
        ] },
      { t: String.raw`Convertir la section avant tout calcul`,
        b: [
          { p: String.raw`Un millimètre vaut $10^{-3}\ \mathrm{m}$. Un millimètre carré, c'est un carré de $1\ \mathrm{mm}$ de côté : on élève la conversion au carré.` },
          { f: String.raw`1\ \mathrm{mm^2} = (10^{-3}\ \mathrm{m})^2 = 10^{-6}\ \mathrm{m^2} \quad\Longrightarrow\quad s = 2\cdot 10^{-6}\ \mathrm{m^2}` },
          { warn: String.raw`C'est l'erreur la plus fréquente de l'exercice : écrire $2\cdot 10^{-3}\ \mathrm{m^2}$. Tous les résultats suivants seraient faux d'un facteur mille.` },
        ] },
      { t: String.raw`Calcul de $j$ à la main`,
        b: [
          { f: String.raw`j = \frac{I}{s} = \frac{16}{2\cdot 10^{-6}} = \frac{16}{2}\times\frac{1}{10^{-6}} = 8\times 10^{6}\ \mathrm{A\cdot m^{-2}}` },
          { p: String.raw`Diviser par $10^{-6}$ revient à multiplier par $10^{6}$. Unité : des ampères divisés par des mètres carrés.` },
        ] },
      { t: String.raw`Calcul de $v$ : d'abord $n\,e$, puis le quotient`,
        b: [
          { p: String.raw`Les charges mobiles sont les électrons, de charge $-e$, au nombre de $n$ par mètre cube : $\rho = -n\,e$. Pour la norme, on prend la valeur absolue.` },
          { f: String.raw`n\,e = 10^{29}\times 1{,}6\cdot 10^{-19} = 1{,}6\times 10^{29-19} = 1{,}6\cdot 10^{10}\ \mathrm{C\cdot m^{-3}}` },
          { f: String.raw`v = \frac{j}{n\,e} = \frac{8\cdot 10^{6}}{1{,}6\cdot 10^{10}} = \frac{8}{1{,}6}\times 10^{6-10} = 5\cdot 10^{-4}\ \mathrm{m\cdot s^{-1}}`, n: String.raw`$\dfrac{8}{1{,}6} = \dfrac{80}{16} = 5$. Et $5\cdot 10^{-4}\ \mathrm{m\cdot s^{-1}} = 0{,}5\ \mathrm{mm\cdot s^{-1}}$.` },
        ] },
      { t: String.raw`Le sens des électrons, et le contrôle`,
        b: [
          { p: String.raw`$\vec j = \rho\,\vec v$ avec $\rho = -n\,e$ négative : multiplier un vecteur par un nombre négatif le retourne. Donc $\vec v$ est opposée à $\vec j$.` },
          { svg: figSens, cap: String.raw`Le vecteur $\vec j$ suit le courant, de $A$ vers $B$. Les électrons remontent de $B$ vers $A$.` },
          { p: String.raw`Contrôle d'ordre de grandeur : le cours annonce une vitesse d'ensemble inférieure au millimètre par seconde dans un fil domestique. On trouve $0{,}5\ \mathrm{mm\cdot s^{-1}}$ : c'est cohérent.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`La loi d'Ohm locale, et ce qu'elle dit sur la direction`,
        b: [
          { f: String.raw`\vec j = \gamma\,\vec E`, n: String.raw`$\gamma$ : conductivité, en $\mathrm{S\cdot m^{-1}}$, toujours positive.` },
          { p: String.raw`C'est une égalité entre vecteurs. Multiplier $\vec E$ par un nombre positif ne change ni sa direction ni son sens : $\vec E$ est donc parallèle à $\vec j$ et de même sens.` },
          { list: [
            String.raw`Direction : l'axe du fil.`,
            String.raw`Sens : de $A$ vers $B$, comme le courant.`,
            String.raw`$\vec j$ est le même partout dans le fil, donc $\vec E = \vec j/\gamma$ aussi : le champ est uniforme.`,
          ] },
        ] },
      { t: String.raw`La norme de $\vec E$`,
        b: [
          { p: String.raw`On prend la norme de la loi d'Ohm : $j = \gamma\,E$, donc $E = j/\gamma$. On reprend $j = 8\cdot 10^{6}\ \mathrm{A\cdot m^{-2}}$ de la question précédente.` },
          { f: String.raw`E = \frac{j}{\gamma} = \frac{8\cdot 10^{6}}{4\cdot 10^{7}} = \frac{8}{4}\times 10^{6-7} = 2\cdot 10^{-1} = 0{,}2\ \mathrm{V\cdot m^{-1}}` },
        ] },
      { t: String.raw`Passer du champ à la tension : la circulation`,
        b: [
          { p: String.raw`Rappel du cours sur le potentiel : la différence de potentiel entre deux points est la circulation du champ de l'un à l'autre, départ moins arrivée.` },
          { f: String.raw`V_A - V_B = \int_A^B \vec E\cdot d\vec l` },
          { svg: figCirc, cap: String.raw`On va de $A$ à $B$ le long de l'axe. Le champ $\vec E$ et le petit déplacement $d\vec l$ sont parallèles et de même sens.` },
          { p: String.raw`Comme $\vec E$ et $d\vec l$ sont parallèles et de même sens, $\vec E\cdot d\vec l = E\,dl$. Comme $E$ est uniforme, il sort de l'intégrale.` },
        ] },
      { t: String.raw`Le calcul de $U$`,
        b: [
          { f: String.raw`U = \int_A^B E\,dl = E\int_A^B dl = E\,\ell` },
          { f: String.raw`U = 0{,}2\times 20 = 4\ \mathrm{V}` },
        ] },
      { t: String.raw`Contrôle : le signe et l'unité`,
        b: [
          { p: String.raw`$U = V_A - V_B$ est positive : $V_A$ est supérieur à $V_B$. Le champ pointe vers les potentiels décroissants, donc de $A$ vers $B$ : c'est bien le sens trouvé.` },
          { p: String.raw`Unité : des $\mathrm{V\cdot m^{-1}}$ multipliés par des mètres donnent des volts.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`L'idée : former le rapport $U/I$ avec les deux relations déjà écrites`,
        b: [
          { p: String.raw`La résistance est définie par $U = R\,I$. On a déjà $U$ et $I$ en fonction du champ $E$ : il suffit de faire le quotient, et $E$ va disparaître.` },
          { list: [
            String.raw`Question 1 : $I = j\,s$. Avec la loi d'Ohm locale $j = \gamma\,E$ : $I = \gamma\,E\,s$.`,
            String.raw`Question 2 : $U = E\,\ell$.`,
          ] },
        ] },
      { t: String.raw`Le quotient, ligne par ligne`,
        b: [
          { f: String.raw`\frac{U}{I} = \frac{E\,\ell}{\gamma\,E\,s}` },
          { p: String.raw`$E$ est au numérateur et au dénominateur : on simplifie.` },
          { f: String.raw`\frac{U}{I} = \frac{\ell}{\gamma\,s} \quad\Longrightarrow\quad R = \frac{1}{\gamma}\,\frac{\ell}{s}` },
          { p: String.raw`Le résultat ne contient plus ni $E$, ni $I$, ni $U$ : la résistance ne dépend que du matériau ($\gamma$) et de la géométrie ($\ell$ et $s$).` },
        ] },
      { t: String.raw`Application numérique à la main`,
        b: [
          { p: String.raw`On calcule d'abord le dénominateur, en regroupant les puissances de dix.` },
          { f: String.raw`\gamma\,s = 4\cdot 10^{7}\times 2\cdot 10^{-6} = 8\times 10^{7-6} = 80\ \mathrm{S\cdot m}` },
          { f: String.raw`R = \frac{\ell}{\gamma\,s} = \frac{20}{80} = \frac{1}{4} = 0{,}25\ \mathrm{\Omega}` },
        ] },
      { t: String.raw`Contrôle avec $U$ et $I$, et bon sens`,
        b: [
          { f: String.raw`\frac{U}{I} = \frac{4}{16} = \frac{1}{4} = 0{,}25\ \mathrm{\Omega}` },
          { p: String.raw`Les deux calculs donnent la même valeur. La formule est aussi logique : un fil plus long ($\ell$ au numérateur) résiste plus, un fil plus épais ou plus conducteur ($s$ et $\gamma$ au dénominateur) résiste moins.` },
        ] },
    ],
    '0.3': [
      { t: String.raw`D'où vient « champ nul dans un conducteur » : relire l'hypothèse`,
        b: [
          { p: String.raw`Dans le cours, tout part de la définition : un conducteur est en équilibre électrostatique quand ses charges libres n'ont plus de mouvement d'ensemble, c'est-à-dire $\vec j = \vec 0$. On applique ensuite la loi d'Ohm locale.` },
          { f: String.raw`\vec j = \vec 0 \quad\text{et}\quad \vec j = \gamma\,\vec E \quad\Longrightarrow\quad \vec E_{\text{int}} = \vec 0` },
          { p: String.raw`Le champ nul est donc une conséquence de l'absence de courant. Ici le fil est parcouru par $I = 16\ \mathrm{A}$ : $\vec j$ n'est pas nul, l'hypothèse n'est pas vérifiée, et la même loi d'Ohm donne $E = j/\gamma = 0{,}2\ \mathrm{V\cdot m^{-1}}$. Aucune contradiction.` },
        ] },
      { t: String.raw`Générateur débranché : la chaîne des trois conséquences`,
        b: [
          { p: String.raw`Plus rien n'entretient le courant. Une fois l'équilibre atteint, on déroule les propriétés du cours dans l'ordre.` },
          { list: [
            String.raw`Équilibre : $\vec j = \vec 0$.`,
            String.raw`Loi d'Ohm locale : $\vec E = \vec j/\gamma = \vec 0$ en tout point du métal.`,
            String.raw`$\vec E = -\overrightarrow{\text{grad}}\,V = \vec 0$ : le potentiel ne varie pas d'un point à l'autre, le fil est un volume équipotentiel.`,
          ] },
          { f: String.raw`V_A - V_B = \int_A^B \vec E\cdot d\vec l = 0` },
          { warn: String.raw`$\vec E = \vec 0$ ne veut pas dire $V = 0$ : le potentiel est le même partout dans le fil, mais sa valeur commune n'est pas forcément nulle.` },
        ] },
      { t: String.raw`Le fil chauffe : suivre $\gamma$ dans la formule de $R$`,
        b: [
          { p: String.raw`Modèle de Drude du cours : $\gamma = \dfrac{n\,e^2\,\tau}{m_e}$, où $\tau$ est la durée moyenne entre deux collisions. Quand le métal chauffe, le réseau vibre plus, les collisions sont plus fréquentes, $\tau$ diminue : $\gamma$ diminue.` },
          { p: String.raw`Dans $R = \dfrac{\ell}{\gamma\,s}$, $\gamma$ est au dénominateur, et $\ell$ et $s$ ne changent pratiquement pas. Si $\gamma$ diminue, $R$ augmente.` },
        ] },
    ],
    // ================= Exercice 2 =================
    '1.0': [
      { t: String.raw`Ce qu'on cherche, et les trois outils`,
        b: [
          { p: String.raw`On veut savoir où sont les charges sur trois surfaces : celle de $A$ ($r = R_1$) et les deux faces de $B$ ($r = R_2$ et $r = R_3$). Trois outils du cours suffisent.` },
          { list: [
            String.raw`Dans un conducteur en équilibre, $\rho_{\text{int}} = 0$ : toute la charge est en surface.`,
            String.raw`Dans le métal d'un conducteur en équilibre, $\vec E_{\text{int}} = \vec 0$.`,
            String.raw`Théorème de Gauss : $\displaystyle\oiint_{S_G} \vec E\cdot\vec n\,dS = \dfrac{Q_{\text{int}}}{\varepsilon_0}$, pour toute surface fermée $S_G$.`,
          ] },
        ] },
      { t: String.raw`La charge de $A$ : en surface`,
        b: [
          { p: String.raw`$A$ est un conducteur en équilibre : pas de charge en volume. Sa charge $q$ est donc entièrement sur sa surface, la sphère $r = R_1$. Par symétrie sphérique elle s'y répartit uniformément : la densité est la charge divisée par l'aire de la sphère.` },
          { f: String.raw`\sigma_A = \frac{q}{4\pi R_1^2}` },
        ] },
      { t: String.raw`La face intérieure de $B$ : une surface de Gauss dans le métal`,
        b: [
          { p: String.raw`L'astuce du cours (charge dans une cavité) : on choisit une surface de Gauss sur laquelle on connaît déjà le champ sans calcul. On prend une sphère de centre $O$ dont le rayon $r$ est compris entre $R_2$ et $R_3$ : elle passe entièrement dans le métal de $B$.` },
          { svg: figGaussMetal, cap: String.raw`En pointillés, la sphère de Gauss tracée dans l'épaisseur de $B$. Elle entoure la boule $A$ et la face intérieure de $B$, mais pas la face extérieure.` },
          { p: String.raw`En chaque point de $S_G$ on est dans un conducteur en équilibre : $\vec E = \vec 0$. Le flux est donc nul, et le théorème de Gauss donne $Q_{\text{int}} = 0$.` },
        ] },
      { t: String.raw`Faire l'inventaire de la charge intérieure`,
        b: [
          { p: String.raw`À l'intérieur de $S_G$ il y a : la charge $q$ de $A$, la charge $q_{\text{int}}$ de la face $r = R_2$, et du métal de $B$ sans charge en volume.` },
          { f: String.raw`Q_{\text{int}} = q + q_{\text{int}} = 0 \quad\Longrightarrow\quad q_{\text{int}} = -q = -2\ \mathrm{nC}` },
        ] },
      { t: String.raw`La face extérieure : la neutralité de $B$`,
        b: [
          { p: String.raw`$B$ est isolée : sa charge totale ne peut pas changer, elle reste nulle. Cette charge totale est la somme des charges de ses deux faces, puisqu'il n'y a rien en volume.` },
          { f: String.raw`q_{\text{int}} + q_{\text{ext}} = 0 \quad\Longrightarrow\quad q_{\text{ext}} = -q_{\text{int}} = +q = +2\ \mathrm{nC}` },
          { p: String.raw`Contrôle : la somme des trois charges vaut $q - q + q = q$. La coquille neutre n'a ni ajouté ni retiré de charge, elle a seulement séparé les siennes. C'est l'influence totale : la face en regard de $A$ porte exactement $-q$.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`Ce qu'on cherche, et le plan`,
        b: [
          { p: String.raw`Le champ dans quatre zones. Dans les deux zones de métal, la réponse est immédiate. Dans les deux zones de vide, on applique le théorème de Gauss, ce qui demande trois préparatifs : la direction du champ (symétries), sa variable (invariances), puis une surface fermée adaptée.` },
          { p: String.raw`L'énoncé donne le résultat des symétries ($\vec E = E(r)\,\vec u_r$). Les deux étapes suivantes montrent comment on le trouve : en examen tu dois savoir le rédiger.` },
        ] },
      { t: String.raw`Symétries : la direction du champ`,
        b: [
          { p: String.raw`Méthode du cours : on place un point $M$ quelconque et on cherche les plans de symétrie des charges qui passent par $M$. Le champ en $M$ appartient à chacun de ces plans.` },
          { svg: figSymSph, cap: String.raw`Tout plan contenant $O$ et $M$ coupe les trois sphères chargées en deux moitiés identiques : c'est un plan de symétrie. On en dessine deux.` },
          { p: String.raw`$\vec E(M)$ est dans les deux plans, donc sur leur droite d'intersection, la droite $(OM)$. C'est la direction de $\vec u_r$ : $\vec E = E\,\vec u_r$.` },
        ] },
      { t: String.raw`Invariances : la variable du champ`,
        b: [
          { p: String.raw`On fait varier une coordonnée de $M$ en gardant les deux autres fixes, et on regarde si la distribution vue depuis $M$ change.` },
          { list: [
            String.raw`$\theta$ varie ou $\varphi$ varie : $M$ tourne autour de $O$, il voit toujours les mêmes sphères uniformément chargées. Invariance par rotation : $E$ ne dépend ni de $\theta$ ni de $\varphi$.`,
            String.raw`$r$ varie : $M$ s'approche ou s'éloigne des charges, ce qu'il voit change. $E$ dépend de $r$.`,
          ] },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
        ] },
      { t: String.raw`La surface de Gauss et le calcul du flux`,
        b: [
          { p: String.raw`On choisit la surface sur laquelle $E$ garde la même valeur et reste perpendiculaire à la surface : la sphère de centre $O$ passant par $M$, de rayon $r$.` },
          { svg: figGaussSph, cap: String.raw`La sphère de Gauss, ici dans le vide entre $A$ et $B$. La normale sortante est $\vec n = \vec u_r$.` },
          { f: String.raw`\oiint_{S_G} \vec E\cdot\vec n\,dS = \oiint_{S_G} E(r)\,\vec u_r\cdot\vec u_r\,dS = E(r)\oiint_{S_G} dS = E(r)\times 4\pi r^2`, n: String.raw`$\vec u_r\cdot\vec u_r = 1$ ; $E(r)$ est constant sur la sphère, il sort de l'intégrale ; il reste l'aire de la sphère.` },
          { f: String.raw`\text{Gauss :}\quad E(r)\times 4\pi r^2 = \frac{Q_{\text{int}}}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q_{\text{int}}}{4\pi\varepsilon_0\,r^2} = \frac{K\,Q_{\text{int}}}{r^2}` },
        ] },
      { t: String.raw`Zone par zone : compter la charge intérieure`,
        b: [
          { p: String.raw`Tout se joue sur $Q_{\text{int}}$, la charge enfermée par la sphère de rayon $r$. On utilise les charges de la question précédente : $q$ en $R_1$, $-q$ en $R_2$, $+q$ en $R_3$.` },
          { list: [
            String.raw`$r \lt R_1$ : on est dans le métal de $A$. Conducteur en équilibre : $\vec E = \vec 0$. Gauss le confirme : la charge de $A$ est sur sa surface, donc $Q_{\text{int}} = 0$.`,
            String.raw`$R_1 \lt r \lt R_2$ : la sphère enferme seulement $A$. $Q_{\text{int}} = q$, donc $\vec E = \dfrac{Kq}{r^2}\,\vec u_r$.`,
            String.raw`$R_2 \lt r \lt R_3$ : on est dans le métal de $B$. $\vec E = \vec 0$, et $Q_{\text{int}} = q - q = 0$.`,
            String.raw`$r \gt R_3$ : la sphère enferme tout. $Q_{\text{int}} = q - q + q = q$, donc $\vec E = \dfrac{Kq}{r^2}\,\vec u_r$.`,
          ] },
          { warn: String.raw`La coquille neutre ne fait pas écran vers l'extérieur : dehors, le champ est le même que si $A$ était seule. Et n'oublie pas la zone $R_2 \lt r \lt R_3$, où le champ est nul.` },
        ] },
      { t: String.raw`Valeur juste à l'extérieur de $A$, à la main`,
        b: [
          { p: String.raw`On calcule une fois pour toutes le produit $Kq$, qui resservira : les puissances de dix se compensent.` },
          { f: String.raw`Kq = 9\cdot 10^{9}\times 2\cdot 10^{-9} = 18\ \mathrm{V\cdot m}` },
          { f: String.raw`R_1^2 = (3\cdot 10^{-2})^2 = 9\cdot 10^{-4}\ \mathrm{m^2}` },
          { f: String.raw`E(R_1) = \frac{Kq}{R_1^2} = \frac{18}{9\cdot 10^{-4}} = 2\times 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        ] },
      { t: String.raw`Contrôle : le théorème de Coulomb, et l'allure de $E(r)$`,
        b: [
          { p: String.raw`Théorème de Coulomb : juste à l'extérieur d'un conducteur, $\vec E_{\text{ext}} = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$. Pour $A$, $\vec n_{\text{ext}} = \vec u_r$ et $\sigma_A = \dfrac{q}{4\pi R_1^2}$.` },
          { f: String.raw`\frac{\sigma_A}{\varepsilon_0} = \frac{q}{4\pi\varepsilon_0\,R_1^2} = \frac{Kq}{R_1^2}`, n: String.raw`C'est exactement $E(R_1)$ : les deux méthodes concordent.` },
          { svg: figEr, cap: String.raw`Le champ saute à chaque surface chargée et s'annule dans les deux métaux. En $R_2$ il vaut $\dfrac{18}{36\cdot 10^{-4}} = 5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Ce qu'on cherche, et comment passer du champ au potentiel`,
        b: [
          { p: String.raw`Chaque conducteur est un volume équipotentiel : $V_A$ et $V_B$ sont deux nombres. On les obtient à partir du champ par la circulation le long d'un rayon, où $d\vec l = dr\,\vec u_r$.` },
          { f: String.raw`V(r_1) - V(r_2) = \int_{r_1}^{r_2} \vec E\cdot d\vec l = \int_{r_1}^{r_2} E(r)\,dr`, n: String.raw`Départ moins arrivée. C'est la forme intégrée de $dV = -E(r)\,dr$.` },
          { p: String.raw`Le seul endroit où l'on connaît le potentiel est l'infini ($V = 0$). On part donc de là et on avance vers le centre, zone par zone : d'abord $V_B$, puis $V_A$.` },
        ] },
      { t: String.raw`Le potentiel à l'extérieur de $B$`,
        b: [
          { p: String.raw`On applique la formule entre un point de rayon $r \ge R_3$ et l'infini. Dans cette zone, $E(r') = \dfrac{Kq}{r'^2}$ (on note $r'$ la variable d'intégration).` },
          { f: String.raw`V(r) - \underbrace{V(\infty)}_{0} = \int_r^{\infty} \frac{Kq}{r'^2}\,dr'` },
          { f: String.raw`V(r) = Kq\left[-\frac{1}{r'}\right]_r^{\infty} = Kq\left(0 + \frac{1}{r}\right) = \frac{Kq}{r}`, n: String.raw`Une primitive de $\dfrac{1}{r'^2}$ est $-\dfrac{1}{r'}$.` },
        ] },
      { t: String.raw`Le potentiel de la coquille`,
        b: [
          { p: String.raw`Le potentiel est continu : en $r = R_3$, la formule extérieure donne le potentiel de la surface de $B$. Et comme $B$ est un conducteur, tout son métal est à ce même potentiel.` },
          { f: String.raw`V_B = \frac{Kq}{R_3} = \frac{18}{9\cdot 10^{-2}} = 2\times 10^{2} = 200\ \mathrm{V}` },
        ] },
      { t: String.raw`De la coquille à la boule : circulation entre $R_1$ et $R_2$`,
        b: [
          { p: String.raw`On applique la même formule entre la surface de $A$ ($r = R_1$) et la face intérieure de $B$ ($r = R_2$). Dans le vide entre les deux, $E = \dfrac{Kq}{r^2}$.` },
          { f: String.raw`V_A - V_B = \int_{R_1}^{R_2} \frac{Kq}{r^2}\,dr = Kq\left[-\frac{1}{r}\right]_{R_1}^{R_2} = Kq\left(\frac{1}{R_1} - \frac{1}{R_2}\right)` },
          { p: String.raw`À la main : $\dfrac{1}{R_1} = \dfrac{1}{3\cdot 10^{-2}} = \dfrac{100}{3}\ \mathrm{m^{-1}}$ et $\dfrac{1}{R_2} = \dfrac{100}{6}\ \mathrm{m^{-1}}$. On met au même dénominateur.` },
          { f: String.raw`\frac{100}{3} - \frac{100}{6} = \frac{200}{6} - \frac{100}{6} = \frac{100}{6} \qquad V_A - V_B = 18\times\frac{100}{6} = 3\times 100 = 300\ \mathrm{V}` },
        ] },
      { t: String.raw`Le potentiel de la boule, et le profil complet`,
        b: [
          { f: String.raw`V_A = V_B + 300 = 200 + 300 = 500\ \mathrm{V}` },
          { svg: figVr, cap: String.raw`Le potentiel est constant dans chaque métal (paliers) et décroît dans le vide. Il ne fait aucun saut : il est continu.` },
        ] },
      { t: String.raw`Comparaison avec la boule seule`,
        b: [
          { p: String.raw`Sans coquille, le champ vaudrait $\dfrac{Kq}{r^2}$ de $R_1$ jusqu'à l'infini et le potentiel de la boule serait :` },
          { f: String.raw`\frac{Kq}{R_1} = \frac{18}{3\cdot 10^{-2}} = 6\times 10^{2} = 600\ \mathrm{V}` },
          { p: String.raw`Avec la coquille : $500\ \mathrm{V}$, soit $100\ \mathrm{V}$ de moins. Ce qui manque, c'est la circulation à travers l'épaisseur de $B$, où le champ est maintenant nul. On peut le vérifier :` },
          { f: String.raw`Kq\left(\frac{1}{R_2} - \frac{1}{R_3}\right) = 18\left(\frac{100}{6} - \frac{100}{9}\right) = 18\times\frac{300 - 200}{18} = 100\ \mathrm{V}` },
          { warn: String.raw`$V_A = \dfrac{Kq}{R_1}$ n'est vrai que pour une boule seule. Dès qu'il y a une zone où le champ change (ici le métal de $B$), on reconstruit le potentiel zone par zone.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`Ce qui change et ce qui ne change pas`,
        b: [
          { list: [
            String.raw`$A$ reste isolée : sa charge est toujours $q$.`,
            String.raw`$B$ n'est plus isolée : des charges peuvent circuler dans le fil de Terre. Sa charge totale n'est plus imposée, on ne peut plus écrire $q_{\text{int}} + q_{\text{ext}} = 0$.`,
            String.raw`À la place, c'est son potentiel qui est imposé : $V_B = 0$.`,
          ] },
          { p: String.raw`Il y a donc toujours deux inconnues, $q_{\text{int}}$ et $q_{\text{ext}}$, et il faut deux équations : Gauss dans le métal, puis la condition $V_B = 0$.` },
        ] },
      { t: String.raw`Première équation : la surface de Gauss dans le métal`,
        b: [
          { p: String.raw`Le raisonnement de la première question n'utilisait que le champ nul dans le métal de $B$ : il reste valable (même schéma). Le flux à travers la sphère tracée dans le métal est nul, donc :` },
          { f: String.raw`q + q_{\text{int}} = 0 \quad\Longrightarrow\quad q_{\text{int}} = -q` },
        ] },
      { t: String.raw`Seconde équation : $V_B = 0$ fixe la charge extérieure`,
        b: [
          { p: String.raw`À l'extérieur, la sphère de Gauss de rayon $r \gt R_3$ enferme $q + q_{\text{int}} + q_{\text{ext}} = q - q + q_{\text{ext}} = q_{\text{ext}}$. Le champ est celui d'une charge ponctuelle $q_{\text{ext}}$, et le calcul de potentiel de la question précédente se refait à l'identique en remplaçant $q$ par $q_{\text{ext}}$.` },
          { f: String.raw`E(r) = \frac{K\,q_{\text{ext}}}{r^2} \quad\Longrightarrow\quad V_B = \frac{K\,q_{\text{ext}}}{R_3}` },
          { f: String.raw`V_B = 0 \quad\Longrightarrow\quad q_{\text{ext}} = 0 \quad\Longrightarrow\quad \vec E = \vec 0\ \text{pour}\ r \gt R_3` },
          { svg: figTerre, cap: String.raw`La charge $+q$ de la face extérieure est partie à la Terre. Il ne reste que les deux couches en regard.` },
        ] },
      { t: String.raw`Le potentiel de $A$`,
        b: [
          { p: String.raw`Entre $A$ et $B$, la sphère de Gauss enferme toujours la seule charge $q$ : le champ $\dfrac{Kq}{r^2}$ n'a pas changé, donc la circulation de $R_1$ à $R_2$ non plus.` },
          { f: String.raw`V_A - V_B = 300\ \mathrm{V} \quad\text{et}\quad V_B = 0 \quad\Longrightarrow\quad V_A = 300\ \mathrm{V}` },
          { p: String.raw`La boule est passée de $500\ \mathrm{V}$ à $300\ \mathrm{V}$ : tous les potentiels ont baissé de $200\ \mathrm{V}$, l'ancienne valeur de $V_B$.` },
        ] },
      { t: String.raw`La capacité : expression littérale`,
        b: [
          { p: String.raw`$A$ et $B$ sont deux conducteurs en influence totale, avec $+q$ et $-q$ sur leurs faces en regard : c'est la définition d'un condensateur. Sa capacité est $C = \dfrac{q}{U}$ avec $U = V_A - V_B$. On réduit la parenthèse au même dénominateur, puis on remplace $K$ par $\dfrac{1}{4\pi\varepsilon_0}$.` },
          { f: String.raw`U = Kq\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = Kq\,\frac{R_2 - R_1}{R_1 R_2} = \frac{q}{4\pi\varepsilon_0}\,\frac{R_2 - R_1}{R_1 R_2}` },
          { f: String.raw`C = \frac{q}{U} = \frac{4\pi\varepsilon_0\,R_1 R_2}{R_2 - R_1}`, n: String.raw`La charge $q$ s'est simplifiée : il ne reste que $\varepsilon_0$ et la géométrie. C'est la formule du condensateur sphérique du cours.` },
        ] },
      { t: String.raw`La capacité : valeur, de deux façons`,
        b: [
          { f: String.raw`C = \frac{q}{U} = \frac{2\cdot 10^{-9}}{300} = \frac{2}{3}\cdot 10^{-11} \approx 0{,}67\cdot 10^{-11} = 6{,}7\cdot 10^{-12}\ \mathrm{F} = 6{,}7\ \mathrm{pF}`, n: String.raw`$\dfrac{2\cdot 10^{-9}}{3\cdot 10^{2}} = \dfrac{2}{3}\cdot 10^{-11}$.` },
          { p: String.raw`Contrôle par la formule littérale, avec $4\pi\varepsilon_0 = \dfrac{1}{K}$ :` },
          { f: String.raw`\frac{R_1 R_2}{R_2 - R_1} = \frac{3\cdot 10^{-2}\times 6\cdot 10^{-2}}{3\cdot 10^{-2}} = 6\cdot 10^{-2}\ \mathrm{m} \qquad C = \frac{6\cdot 10^{-2}}{9\cdot 10^{9}} = \frac{2}{3}\cdot 10^{-11}\ \mathrm{F}` },
          { p: String.raw`Même valeur. Et $U$ ne dépend pas de la charge de la face extérieure : elle valait déjà $300\ \mathrm{V}$ avant la mise à la Terre.` },
        ] },
    ],
    '1.4': [
      { t: String.raw`L'état de départ, une fois le fil de Terre retiré`,
        b: [
          { p: String.raw`Retirer le fil de Terre ne déplace aucune charge : il isole seulement $B$ avec ce qu'elle porte à ce moment-là.` },
          { list: [
            String.raw`$A$ : charge $+q$, potentiel $300\ \mathrm{V}$.`,
            String.raw`$B$ : charge totale $-q$ (sur sa face intérieure), potentiel $0$.`,
          ] },
        ] },
      { t: String.raw`On relie $A$ et $B$ : un seul conducteur`,
        b: [
          { p: String.raw`Le fil fait de $A$ et $B$ un seul conducteur, isolé. Deux conséquences.` },
          { list: [
            String.raw`Sa charge totale se conserve : $q + (-q) = 0$.`,
            String.raw`Il est équipotentiel : $V_A = V_B$. Or $V_A - V_B = Kq_A\left(\dfrac{1}{R_1} - \dfrac{1}{R_2}\right)$, où $q_A$ est la charge restée sur $A$. Cette différence ne peut être nulle que si $q_A = 0$.`,
          ] },
          { p: String.raw`$A$ ne porte plus rien. Gauss dans le métal de $B$ donne alors $q_{\text{int}} = -q_A = 0$, et la charge totale nulle donne $q_{\text{ext}} = 0$. La charge $+q$ de $A$ a traversé le fil et neutralisé la charge $-q$ de la face intérieure.` },
          { p: String.raw`Plus aucune charge nulle part : le champ est nul partout, et le potentiel, nul à l'infini, est nul partout aussi.` },
        ] },
      { t: String.raw`L'énergie libérée`,
        b: [
          { p: String.raw`Le cours définit l'énergie d'un condensateur comme celle qu'il libère quand on relie ses armatures par un fil : c'est exactement ce qu'on vient de faire. Avant, le condensateur portait $q$ sous la tension $U = 300\ \mathrm{V}$ ; après, il ne stocke plus rien.` },
          { f: String.raw`W_E = \frac{1}{2}\,q\,U = \frac{1}{2}\times 2\cdot 10^{-9}\times 300 = 10^{-9}\times 300 = 3\cdot 10^{-7}\ \mathrm{J} = 0{,}3\ \mathrm{\mu J}` },
          { p: String.raw`Cette énergie est dissipée dans le fil pendant que les charges le traversent.` },
        ] },
    ],
    // ================= Exercice 3 =================
    '2.0': [
      { t: String.raw`Les formules du condensateur plan, et les conversions`,
        b: [
          { p: String.raw`Rappel du cours (TD4, exercice 2) : entre les armatures le champ est uniforme, $E = \dfrac{\sigma}{\varepsilon_0}$ avec $\sigma = \dfrac{Q}{S}$. La tension est sa circulation sur la distance $e$ : $U = E\,e$. D'où $C = \dfrac{Q}{U} = \dfrac{\sigma S}{\sigma e/\varepsilon_0} = \dfrac{\varepsilon_0 S}{e}$.` },
          { p: String.raw`Avant tout calcul, on passe en unités SI.` },
          { f: String.raw`S = a^2 = (0{,}2)^2 = 0{,}04 = 4\cdot 10^{-2}\ \mathrm{m^2} \qquad e = 3\ \mathrm{mm} = 3\cdot 10^{-3}\ \mathrm{m}` },
        ] },
      { t: String.raw`Capacité $C_0$ : chiffres d'un côté, puissances de dix de l'autre`,
        b: [
          { f: String.raw`C_0 = \frac{\varepsilon_0\,S}{e} = \frac{9\cdot 10^{-12}\times 4\cdot 10^{-2}}{3\cdot 10^{-3}} = \frac{9\times 4}{3}\times 10^{-12-2+3} = 12\cdot 10^{-11}\ \mathrm{F}` },
          { f: String.raw`C_0 = 1{,}2\cdot 10^{-10}\ \mathrm{F} = 120\cdot 10^{-12}\ \mathrm{F} = 120\ \mathrm{pF}` },
        ] },
      { t: String.raw`Charge $Q_0$ et champ $E_0$`,
        b: [
          { f: String.raw`Q_0 = C_0\,U_0 = 1{,}2\cdot 10^{-10}\times 6\cdot 10^{2} = 7{,}2\cdot 10^{-8}\ \mathrm{C} = 72\ \mathrm{nC}` },
          { f: String.raw`E_0 = \frac{U_0}{e} = \frac{6\cdot 10^{2}}{3\cdot 10^{-3}} = 2\cdot 10^{2+3} = 2\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
          { p: String.raw`Contrôle de $E_0$ par l'autre formule : $\sigma = \dfrac{Q_0}{S} = \dfrac{7{,}2\cdot 10^{-8}}{4\cdot 10^{-2}} = 1{,}8\cdot 10^{-6}\ \mathrm{C\cdot m^{-2}}$, puis $\dfrac{\sigma}{\varepsilon_0} = \dfrac{1{,}8\cdot 10^{-6}}{9\cdot 10^{-12}} = 0{,}2\cdot 10^{6} = 2\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$. C'est bien la même valeur.` },
        ] },
      { t: String.raw`Énergie $W_0$`,
        b: [
          { p: String.raw`Le cours donne trois formes équivalentes : $W_E = \dfrac{1}{2}QU = \dfrac{1}{2}CU^2 = \dfrac{Q^2}{2C}$. On connaît $Q_0$ et $U_0$ : on prend la première, la plus courte à calculer.` },
          { f: String.raw`W_0 = \frac{1}{2}\,Q_0\,U_0 = \frac{1}{2}\times 7{,}2\cdot 10^{-8}\times 600 = 3{,}6\cdot 10^{-8}\times 600 = 2160\cdot 10^{-8}\ \mathrm{J}` },
          { f: String.raw`W_0 = 2{,}16\cdot 10^{-5}\ \mathrm{J} = 21{,}6\cdot 10^{-6}\ \mathrm{J} = 21{,}6\ \mathrm{\mu J}` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Le champ dans la lame, et ce que cela impose`,
        b: [
          { p: String.raw`La lame est un conducteur en équilibre : $\vec E = \vec 0$ dans son métal, et elle ne peut porter de charge que sur ses faces. Pourtant elle est plongée dans le champ du condensateur : pour l'annuler à l'intérieur, ses électrons libres se déplacent et des charges apparaissent sur ses deux faces. C'est ce qu'on va chiffrer.` },
          { p: String.raw`Géométrie : loin des bords, tout est invariant par translation parallèlement aux armatures, et le champ dans l'air est porté par $\vec u_z$ (même raisonnement de symétrie que pour le condensateur sans lame).` },
        ] },
      { t: String.raw`Face inférieure de la lame : un cylindre de Gauss entre deux métaux`,
        b: [
          { p: String.raw`Même astuce que pour la coquille de l'exercice 2 : on ferme la surface de Gauss dans du métal, là où le champ est nul. On prend un cylindre d'axe parallèle à $(Oz)$, de base $S_b$, avec une base dans l'armature positive et l'autre dans la lame (cylindre 1 du schéma).` },
          { svg: figGaussLame, cap: String.raw`Vue en coupe. Le cylindre 1 sert à trouver la charge de la lame, le cylindre 2 à trouver le champ dans l'air.` },
          { list: [
            String.raw`Les deux bases sont dans un métal : $\vec E = \vec 0$, flux nul.`,
            String.raw`Sur la surface latérale, dans l'air, $\vec E$ est selon $\vec u_z$ et la normale est horizontale : $\vec E\cdot\vec n = 0$, flux nul.`,
          ] },
          { p: String.raw`Le flux total est nul, donc la charge intérieure aussi. Le cylindre découpe l'aire $S_b$ sur l'armature (densité $\sigma$) et sur la face inférieure de la lame (densité inconnue $\sigma_{\text{inf}}$) :` },
          { f: String.raw`\sigma\,S_b + \sigma_{\text{inf}}\,S_b = 0 \quad\Longrightarrow\quad \sigma_{\text{inf}} = -\sigma` },
        ] },
      { t: String.raw`Face supérieure : la neutralité de la lame`,
        b: [
          { p: String.raw`La lame est neutre et ne touche rien : sa charge totale reste nulle. Ses deux faces ont la même aire $S$.` },
          { f: String.raw`\sigma_{\text{inf}}\,S + \sigma_{\text{sup}}\,S = 0 \quad\Longrightarrow\quad \sigma_{\text{sup}} = +\sigma` },
          { p: String.raw`Cette face $+\sigma$ est en regard de l'armature négative, qui porte $-\sigma$ : encore deux faces en influence totale.` },
        ] },
      { t: String.raw`Le champ dans la couche d'air du bas`,
        b: [
          { p: String.raw`Théorème de Coulomb : juste au-dessus de l'armature positive, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}} = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$. Pour voir que cette valeur reste la même dans toute la couche d'air, on reprend Gauss avec le cylindre 2 : base du bas dans le métal de l'armature, base du haut dans l'air à une cote $z$ quelconque.` },
          { f: String.raw`\underbrace{0}_{\text{base dans le métal}} + \underbrace{0}_{\text{latéral}} + \underbrace{E(z)\,S_b}_{\text{base dans l'air}} = \frac{\sigma\,S_b}{\varepsilon_0} \quad\Longrightarrow\quad E(z) = \frac{\sigma}{\varepsilon_0}` },
          { p: String.raw`Le résultat ne dépend pas de $z$ : le champ est uniforme dans la couche d'air.` },
        ] },
      { t: String.raw`La couche du haut, et la valeur numérique`,
        b: [
          { p: String.raw`Même calcul en partant de la face supérieure de la lame, qui porte $+\sigma$ et dont la normale sortante est aussi $\vec u_z$ : le champ vaut encore $\dfrac{\sigma}{\varepsilon_0}\,\vec u_z$.` },
          { p: String.raw`Reste à savoir ce que vaut $\sigma$. Le générateur est débranché : aucune charge ne peut arriver sur les armatures ni en partir. $Q_0$ est inchangée, donc $\sigma = \dfrac{Q_0}{S}$ aussi.` },
          { f: String.raw`\vec E = \frac{\sigma}{\varepsilon_0}\,\vec u_z = E_0\,\vec u_z \qquad E_0 = 2\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
          { p: String.raw`Bilan : le champ est le même qu'avant dans l'air, et il est supprimé dans l'épaisseur $d$ de la lame.` },
        ] },
    ],
    '2.2': [
      { t: String.raw`L'outil : la circulation de l'armature positive à l'armature négative`,
        b: [
          { p: String.raw`La tension est $U' = V_+ - V_-$, départ moins arrivée. On suit une ligne de champ, le long de $(Oz)$, de $z = 0$ à $z = e$, avec $d\vec l = dz\,\vec u_z$.` },
          { f: String.raw`U' = \int_0^{e} \vec E\cdot d\vec l = \int_0^{e} E(z)\,dz` },
          { p: String.raw`Le champ n'a pas la même valeur partout : $E_0$ dans l'air, $0$ dans la lame. On note $z_1$ la cote de la face inférieure de la lame, qui occupe donc l'intervalle de $z_1$ à $z_1 + d$.` },
          { svg: figEz, cap: String.raw`Le champ le long de $(Oz)$. La tension $U'$ est l'aire sous cette courbe : deux rectangles de hauteur $E_0$.` },
        ] },
      { t: String.raw`Découper l'intégrale en trois morceaux`,
        b: [
          { f: String.raw`U' = \int_0^{z_1} E_0\,dz + \int_{z_1}^{z_1+d} 0\,dz + \int_{z_1+d}^{e} E_0\,dz` },
          { f: String.raw`U' = E_0\,z_1 + 0 + E_0\,(e - z_1 - d)` },
          { f: String.raw`U' = E_0\,(z_1 + e - z_1 - d) = E_0\,(e - d)` },
          { p: String.raw`$z_1$ a disparu : la position de la lame ne compte pas. Seule intervient l'épaisseur totale d'air, $e - d$.` },
        ] },
      { t: String.raw`Valeur de $U'$`,
        b: [
          { f: String.raw`e - d = 3\ \mathrm{mm} - 1\ \mathrm{mm} = 2\cdot 10^{-3}\ \mathrm{m}` },
          { f: String.raw`U' = 2\cdot 10^{5}\times 2\cdot 10^{-3} = 4\cdot 10^{2} = 400\ \mathrm{V}` },
          { warn: String.raw`Ne garde pas $U_0 = 600\ \mathrm{V}$ : le générateur est débranché, plus rien n'impose la tension. C'est la charge $Q_0$ qui est conservée.` },
        ] },
      { t: String.raw`La nouvelle capacité, littérale puis numérique`,
        b: [
          { p: String.raw`Par définition $C' = \dfrac{Q}{U'}$, avec $Q = Q_0 = \sigma S$ et $U' = \dfrac{\sigma}{\varepsilon_0}(e - d)$. On simplifie par $\sigma$.` },
          { f: String.raw`C' = \frac{\sigma\,S}{\dfrac{\sigma}{\varepsilon_0}\,(e - d)} = \frac{\varepsilon_0\,S}{e - d}` },
          { f: String.raw`C' = \frac{Q_0}{U'} = \frac{7{,}2\cdot 10^{-8}}{4\cdot 10^{2}} = 1{,}8\cdot 10^{-10}\ \mathrm{F} = 180\ \mathrm{pF}` },
          { p: String.raw`Contrôle : c'est la formule du condensateur plan avec $e$ remplacé par $e - d$, comme si on avait rapproché les armatures de $d$. Donc $C' = C_0\times\dfrac{e}{e - d} = 120\times\dfrac{3}{2} = 180\ \mathrm{pF}$. La capacité augmente, ce qui est normal quand l'épaisseur d'air diminue.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`Choisir la bonne forme de l'énergie`,
        b: [
          { p: String.raw`Le condensateur est isolé : entre l'avant et l'après, $Q_0$ ne change pas, seule la tension change. On prend $W = \dfrac{1}{2}\,Q\,U$, où la seule grandeur à mettre à jour est $U$.` },
          { f: String.raw`W_0 = \frac{1}{2}\,Q_0\,U_0 \qquad W' = \frac{1}{2}\,Q_0\,U'` },
        ] },
      { t: String.raw`Calcul de $W'$ et de $\Delta W$`,
        b: [
          { f: String.raw`W' = \frac{1}{2}\times 7{,}2\cdot 10^{-8}\times 400 = 3{,}6\cdot 10^{-8}\times 400 = 1440\cdot 10^{-8}\ \mathrm{J} = 14{,}4\ \mathrm{\mu J}` },
          { p: String.raw`Raccourci pour vérifier : à charge fixée, l'énergie est proportionnelle à la tension. $\dfrac{W'}{W_0} = \dfrac{U'}{U_0} = \dfrac{400}{600} = \dfrac{2}{3}$, et $21{,}6\times\dfrac{2}{3} = 7{,}2\times 2 = 14{,}4\ \mathrm{\mu J}$.` },
          { f: String.raw`\Delta W = W' - W_0 = 14{,}4 - 21{,}6 = -7{,}2\ \mathrm{\mu J}` },
        ] },
      { t: String.raw`Bilan d'énergie : qui a reçu ces $7{,}2\ \mathrm{\mu J}$ ?`,
        b: [
          { p: String.raw`Le générateur est débranché : le seul à pouvoir échanger de l'énergie avec le condensateur est l'opérateur qui tient la lame et l'introduit lentement. La variation d'énergie du condensateur est donc égale au travail de l'opérateur.` },
          { f: String.raw`W_{\text{op}} = \Delta W = -7{,}2\ \mathrm{\mu J}` },
        ] },
      { t: String.raw`Interpréter le signe : attirée ou repoussée`,
        b: [
          { p: String.raw`Un travail négatif signifie que la force de l'opérateur est opposée au déplacement. La lame avance vers l'intérieur, donc l'opérateur tire vers l'extérieur : il la retient. S'il doit la retenir, c'est que le condensateur l'attire vers l'intérieur.` },
          { p: String.raw`Logique : un système laissé à lui-même évolue vers une énergie plus basse. Avec la lame à l'intérieur, l'énergie du condensateur est plus faible, donc la lame est aspirée.` },
          { p: String.raw`Comparaison avec le TD4, exercice 5 : écarter les armatures d'un condensateur isolé diminue $C$ et augmente l'énergie $\dfrac{Q^2}{2C}$, l'opérateur fournit un travail positif. Ici c'est l'inverse : la lame revient à réduire l'épaisseur d'air, $C$ augmente et l'énergie diminue.` },
        ] },
    ],
    '2.4': [
      { t: String.raw`Avant tout : quelle grandeur est fixée ?`,
        b: [
          { p: String.raw`En partie A le générateur était débranché : $Q$ était fixée. En partie B il reste branché : c'est la tension qui est fixée, $U = U_0 = 600\ \mathrm{V}$ du début à la fin. La charge, elle, est libre de changer : elle circule par le générateur.` },
          { p: String.raw`On recalcule donc tout à partir de $U_0$ et de la nouvelle géométrie : écartement $2e$ au lieu de $e$.` },
        ] },
      { t: String.raw`Capacité et charge`,
        b: [
          { f: String.raw`C_1 = \frac{\varepsilon_0\,S}{2e} = \frac{1}{2}\,\frac{\varepsilon_0\,S}{e} = \frac{C_0}{2} = \frac{120}{2} = 60\ \mathrm{pF}` },
          { f: String.raw`Q_1 = C_1\,U_0 = \frac{C_0\,U_0}{2} = \frac{Q_0}{2} = \frac{72}{2} = 36\ \mathrm{nC}` },
        ] },
      { t: String.raw`Champ`,
        b: [
          { p: String.raw`Le champ reste uniforme, et sa circulation sur la distance $2e$ doit toujours valoir $U_0$ : $E_1\times 2e = U_0$.` },
          { f: String.raw`E_1 = \frac{U_0}{2e} = \frac{E_0}{2} = \frac{2\cdot 10^{5}}{2} = 1\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
          { p: String.raw`Contrôle : $E = \dfrac{\sigma}{\varepsilon_0}$, et $\sigma = \dfrac{Q_1}{S}$ a été divisée par deux. Les deux raisonnements concordent.` },
        ] },
      { t: String.raw`Énergie`,
        b: [
          { p: String.raw`C'est $U$ qui est fixée : on prend la forme $\dfrac{1}{2}\,C\,U^2$, où seule $C$ change.` },
          { f: String.raw`W_1 = \frac{1}{2}\,C_1\,U_0^2 = \frac{1}{2}\times\frac{C_0}{2}\times U_0^2 = \frac{W_0}{2} = \frac{21{,}6}{2} = 10{,}8\ \mathrm{\mu J}` },
          { p: String.raw`Calcul direct pour vérifier : $\dfrac{1}{2}\times 6\cdot 10^{-11}\times (6\cdot 10^{2})^2 = 3\cdot 10^{-11}\times 36\cdot 10^{4} = 108\cdot 10^{-7}\ \mathrm{J} = 10{,}8\ \mathrm{\mu J}$.` },
        ] },
      { t: String.raw`Les deux variations demandées`,
        b: [
          { f: String.raw`\Delta W_B = W_1 - W_0 = 10{,}8 - 21{,}6 = -10{,}8\ \mathrm{\mu J}` },
          { f: String.raw`\Delta Q = Q_1 - Q_0 = 36 - 72 = -36\ \mathrm{nC}` },
          { p: String.raw`$\Delta Q$ est négative : la moitié de la charge a quitté les armatures. Elle n'a qu'un chemin possible, le circuit du générateur, qu'elle retraverse à l'envers.` },
          { warn: String.raw`Même geste (écarter), effet opposé sur l'énergie selon la grandeur fixée. À $Q$ fixée : $\dfrac{Q^2}{2C}$ augmente quand $C$ diminue. À $U$ fixée : $\dfrac{1}{2}CU^2$ diminue quand $C$ diminue.` },
        ] },
    ],
    '2.5': [
      { t: String.raw`Le plan de la question`,
        b: [
          { p: String.raw`Quatre étapes s'enchaînent : la charge $Q(x)$ quand l'écartement vaut $x$ ; le champ créé par l'armature positive seule ; la force sur l'armature négative ; le travail de l'opérateur par une intégrale. On termine par le bilan d'énergie.` },
          { p: String.raw`Charge à l'écartement $x$ : la tension est toujours $U_0$ et la capacité vaut $\dfrac{\varepsilon_0 S}{x}$.` },
          { f: String.raw`Q(x) = C(x)\,U_0 = \frac{\varepsilon_0\,S\,U_0}{x} \qquad \sigma(x) = \frac{Q(x)}{S} = \frac{\varepsilon_0\,U_0}{x}` },
        ] },
      { t: String.raw`Le champ d'un plan chargé seul : symétries et invariances`,
        b: [
          { p: String.raw`L'armature positive, vue de près ($x \ll a$), est un plan infini de densité $+\sigma$. On refait la méthode du cours 2.` },
          { list: [
            String.raw`Symétries : tout plan contenant $M$ et perpendiculaire à l'armature est un plan de symétrie des charges. $\vec E(M)$ est dans tous ces plans, donc sur leur intersection : la droite parallèle à $(Oz)$. $\vec E$ est porté par $\vec u_z$.`,
            String.raw`Invariances : le plan est invariant par toute translation parallèle à l'armature. $E$ ne dépend que de la cote $z$.`,
            String.raw`Le plan chargé est lui-même un plan de symétrie : le champ en $-z$ est le miroir du champ en $+z$. Il a la même norme et pointe dans l'autre sens.`,
          ] },
        ] },
      { t: String.raw`Le champ d'un plan chargé seul : Gauss`,
        b: [
          { p: String.raw`Surface de Gauss : un cylindre d'axe parallèle à $(Oz)$, à cheval sur le plan, avec ses bases d'aire $S_b$ aux cotes $+z$ et $-z$.` },
          { svg: figPlan, cap: String.raw`Le plan chargé vu par la tranche. Le champ sort par les deux bases : les deux flux sont positifs et égaux.` },
          { f: String.raw`\underbrace{E(z)\,S_b}_{\text{haut}} + \underbrace{E(z)\,S_b}_{\text{bas}} + \underbrace{0}_{\text{latéral}} = \frac{\sigma\,S_b}{\varepsilon_0} \quad\Longrightarrow\quad E = \frac{\sigma}{2\varepsilon_0}` },
          { p: String.raw`Au-dessus de l'armature positive, là où se trouve l'armature négative : $\vec E_+ = \dfrac{\sigma}{2\varepsilon_0}\,\vec u_z$.` },
          { warn: String.raw`Ne prends pas $\dfrac{\sigma}{\varepsilon_0}$ : c'est le champ total entre les armatures, somme des champs des deux armatures. Une armature ne peut pas exercer de force sur elle-même : seule compte la part créée par l'autre, $\dfrac{\sigma}{2\varepsilon_0}$.` },
        ] },
      { t: String.raw`La force sur l'armature négative`,
        b: [
          { p: String.raw`Une charge $q$ placée dans un champ $\vec E$ subit $\vec F = q\,\vec E$. L'armature négative porte $-Q$ et tous ses points voient le même champ $\vec E_+$.` },
          { f: String.raw`\vec F = -Q\,\vec E_+ = -\frac{Q\,\sigma}{2\varepsilon_0}\,\vec u_z`, n: String.raw`Selon $-\vec u_z$ : vers l'armature positive. Deux charges opposées s'attirent, c'est cohérent.` },
          { p: String.raw`On remplace $Q$ et $\sigma$ par leurs expressions en fonction de $x$, puis on simplifie un $\varepsilon_0$.` },
          { f: String.raw`F(x) = \frac{1}{2\varepsilon_0}\times\frac{\varepsilon_0\,S\,U_0}{x}\times\frac{\varepsilon_0\,U_0}{x} = \frac{\varepsilon_0\,S\,U_0^2}{2\,x^2}` },
          { svg: figForce, cap: String.raw`L'armature négative est attirée vers le bas. L'opérateur la tire vers le haut, dans le sens du déplacement.` },
        ] },
      { t: String.raw`Le travail de l'opérateur : une intégrale`,
        b: [
          { p: String.raw`Le déplacement est lent : à chaque instant l'armature est quasiment en équilibre, l'opérateur exerce donc $\vec F_{\text{op}} = -\vec F = +F(x)\,\vec u_z$. Pour un petit déplacement $dx\,\vec u_z$, son travail est $F(x)\,dx$. La force change avec $x$ : on additionne de $e$ à $2e$.` },
          { f: String.raw`W_{\text{op}} = \int_e^{2e} F(x)\,dx = \frac{\varepsilon_0\,S\,U_0^2}{2}\int_e^{2e}\frac{dx}{x^2} = \frac{\varepsilon_0\,S\,U_0^2}{2}\left[-\frac{1}{x}\right]_e^{2e}` },
          { f: String.raw`\left[-\frac{1}{x}\right]_e^{2e} = -\frac{1}{2e} + \frac{1}{e} = \frac{1}{2e} \quad\Longrightarrow\quad W_{\text{op}} = \frac{\varepsilon_0\,S\,U_0^2}{4e}` },
          { p: String.raw`On reconnaît $C_0 = \dfrac{\varepsilon_0 S}{e}$ et $W_0 = \dfrac{1}{2}C_0U_0^2$ :` },
          { f: String.raw`W_{\text{op}} = \frac{1}{4}\,C_0\,U_0^2 = \frac{1}{2}\,W_0 = \frac{21{,}6}{2} = +10{,}8\ \mathrm{\mu J}`, n: String.raw`Positif : l'opérateur tire dans le sens du déplacement, il fournit de l'énergie.` },
        ] },
      { t: String.raw`Le bilan d'énergie`,
        b: [
          { p: String.raw`Énergie reçue par le générateur, traversé à l'envers par la charge $|\Delta Q| = 36\ \mathrm{nC}$ :` },
          { f: String.raw`U_0\,|\Delta Q| = 600\times 36\cdot 10^{-9} = 21\,600\cdot 10^{-9}\ \mathrm{J} = 21{,}6\ \mathrm{\mu J}` },
          { p: String.raw`D'où vient-elle ? Du travail de l'opérateur ($10{,}8\ \mathrm{\mu J}$) et de l'énergie que le condensateur a perdue ($|\Delta W_B| = 10{,}8\ \mathrm{\mu J}$).` },
          { f: String.raw`W_{\text{op}} + |\Delta W_B| = 10{,}8 + 10{,}8 = 21{,}6\ \mathrm{\mu J} = U_0\,|\Delta Q|` },
          { p: String.raw`Écrit du point de vue du condensateur : $\Delta W_B = W_{\text{op}} - U_0\,|\Delta Q| = 10{,}8 - 21{,}6 = -10{,}8\ \mathrm{\mu J}$. Le compte est bon.` },
          { warn: String.raw`À tension constante, $W_{\text{op}}$ n'est pas égal à $\Delta W_B$ (ils sont même de signes opposés ici) : le générateur échange aussi de l'énergie. Et $W_{\text{op}}$ n'est pas $F\times e$ : la force varie pendant le déplacement.` },
        ] },
    ],
    // ================= Exercice 4 =================
    '3.0': [
      { t: String.raw`Ce qu'on cherche, et le plan`,
        b: [
          { p: String.raw`Le champ dans trois zones, par le théorème de Gauss. Comme toujours : direction du champ (symétries), variable (invariances), surface fermée adaptée, flux, puis charge intérieure zone par zone.` },
          { p: String.raw`L'énoncé admet $\vec E = E(r)\,\vec u_r$. Les deux étapes suivantes montrent d'où cela vient. Hypothèse clé : $H \gg R_2$, donc loin des extrémités on traite les deux cylindres comme infinis.` },
        ] },
      { t: String.raw`Symétries : le champ est radial`,
        b: [
          { p: String.raw`On place un point $M$ quelconque et on cherche les plans de symétrie des charges passant par $M$.` },
          { svg: figSymCyl, cap: String.raw`Vue en coupe perpendiculaire à l'axe. Les charges sont réparties uniformément sur l'âme et sur la gaine.` },
          { list: [
            String.raw`$\Pi_1$, le plan contenant l'axe $(Oz)$ et $M$ : il coupe les deux cylindres en deux moitiés identiques. Plan de symétrie.`,
            String.raw`$\Pi_2$, le plan perpendiculaire à l'axe passant par $M$ : les cylindres, supposés infinis, sont identiques au-dessus et au-dessous. Plan de symétrie.`,
          ] },
          { p: String.raw`$\vec E(M)$ est dans $\Pi_1$ et dans $\Pi_2$, donc sur leur droite d'intersection : la droite qui part de l'axe et passe par $M$. C'est la direction de $\vec u_r$.` },
        ] },
      { t: String.raw`Invariances : le champ ne dépend que de $r$`,
        b: [
          { list: [
            String.raw`$z$ varie : $M$ glisse parallèlement à l'axe. Les cylindres sont supposés infinis, il voit toujours la même chose. Invariance par translation selon $z$.`,
            String.raw`$\theta$ varie : $M$ tourne autour de l'axe. Les charges sont uniformes, il voit toujours la même chose. Invariance par rotation.`,
            String.raw`$r$ varie : $M$ s'éloigne de l'âme, ce qu'il voit change.`,
          ] },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
          { warn: String.raw`« Infini » est indispensable pour l'invariance selon $z$ et pour le plan $\Pi_2$. C'est pour cela que l'énoncé précise $H \gg R_2$ et qu'on néglige les effets de bord.` },
        ] },
      { t: String.raw`La surface de Gauss et le flux`,
        b: [
          { p: String.raw`On veut une surface fermée sur laquelle $E$ est constant et perpendiculaire à la surface, ou bien parallèle à elle. C'est un cylindre d'axe $(Oz)$, de rayon $r$, de hauteur $h$ (plus petite que $H$), fermé par deux disques.` },
          { svg: figGaussCyl, cap: String.raw`Le cylindre de Gauss vu de côté, ici entre l'âme et la gaine. Le champ, radial, sort par la surface latérale et glisse le long des disques.` },
          { list: [
            String.raw`Sur les deux disques, la normale est $\pm\vec u_z$ et le champ est selon $\vec u_r$ : $\vec E\cdot\vec n = 0$. Flux nul.`,
            String.raw`Sur la surface latérale, la normale est $\vec u_r$ : $\vec E\cdot\vec n = E(r)$, constant. Le flux est $E(r)$ multiplié par l'aire latérale $2\pi r\,h$.`,
          ] },
          { f: String.raw`\oiint_{S_G} \vec E\cdot\vec n\,dS = 0 + 0 + E(r)\times 2\pi r\,h = \frac{Q_{\text{int}}}{\varepsilon_0}` },
        ] },
      { t: String.raw`Zone par zone : la charge intérieure`,
        b: [
          { p: String.raw`La charge $Q$ est répartie uniformément sur la hauteur $H$ de l'âme : une hauteur $h$ en porte la fraction $\dfrac{h}{H}$, soit $Q\,\dfrac{h}{H}$. De même la gaine porte $-Q\,\dfrac{h}{H}$ sur une hauteur $h$.` },
          { list: [
            String.raw`$r \lt R_1$ : le cylindre de Gauss est dans le métal de l'âme. La charge de l'âme est sur sa surface, en $r = R_1$ : $Q_{\text{int}} = 0$, donc $E = 0$. C'est bien le champ nul d'un conducteur en équilibre.`,
            String.raw`$R_1 \lt r \lt R_2$ : il entoure une hauteur $h$ de l'âme. $Q_{\text{int}} = Q\,\dfrac{h}{H}$.`,
            String.raw`$r \gt R_2$ : il entoure l'âme et la gaine. $Q_{\text{int}} = Q\,\dfrac{h}{H} - Q\,\dfrac{h}{H} = 0$, donc $E = 0$.`,
          ] },
        ] },
      { t: String.raw`Le résultat entre les armatures, et les contrôles`,
        b: [
          { f: String.raw`E(r)\times 2\pi r\,h = \frac{Q\,h}{\varepsilon_0\,H}` },
          { p: String.raw`On divise les deux membres par $2\pi r\,h$. La hauteur $h$, choisie arbitrairement, se simplifie : c'est bon signe.` },
          { f: String.raw`E(r) = \frac{Q}{2\pi\varepsilon_0\,H\,r} \qquad \vec E = \frac{Q}{2\pi\varepsilon_0\,H\,r}\,\vec u_r \quad (R_1 \lt r \lt R_2)` },
          { list: [
            String.raw`Sens : $Q \gt 0$, le champ va de l'âme (positive) vers la gaine (négative).`,
            String.raw`Décroissance en $\dfrac{1}{r}$, comme pour un fil infini de densité linéique $\lambda = \dfrac{Q}{H}$ : $E = \dfrac{\lambda}{2\pi\varepsilon_0\,r}$.`,
            String.raw`Champ nul à l'extérieur : les deux armatures portent des charges opposées, toutes les lignes de champ parties de l'âme s'arrêtent sur la gaine.`,
          ] },
        ] },
    ],
    '3.1': [
      { t: String.raw`L'outil : circulation le long d'une ligne de champ`,
        b: [
          { p: String.raw`Méthode du cours pour une capacité : on a mis $+Q$ et $-Q$, on a le champ, il reste à calculer la tension par circulation de l'armature positive à l'armature négative, puis à former $C = Q/U$.` },
          { p: String.raw`Les lignes de champ sont les rayons. On va donc de l'âme ($r = R_1$, potentiel $V_1 = U_0$) à la gaine ($r = R_2$, potentiel $V_2 = 0$) le long d'un rayon : $d\vec l = dr\,\vec u_r$ et $\vec E\cdot d\vec l = E(r)\,dr$.` },
          { f: String.raw`U_0 = V_1 - V_2 = \int_{R_1}^{R_2} E(r)\,dr` },
        ] },
      { t: String.raw`Le calcul de l'intégrale`,
        b: [
          { p: String.raw`On sort tout ce qui ne dépend pas de $r$. Il reste $\dfrac{1}{r}$, dont une primitive est $\ln r$.` },
          { f: String.raw`U_0 = \frac{Q}{2\pi\varepsilon_0 H}\int_{R_1}^{R_2}\frac{dr}{r} = \frac{Q}{2\pi\varepsilon_0 H}\,\Big[\ln r\Big]_{R_1}^{R_2}` },
          { f: String.raw`U_0 = \frac{Q}{2\pi\varepsilon_0 H}\,(\ln R_2 - \ln R_1) = \frac{Q}{2\pi\varepsilon_0 H}\,\ln\frac{R_2}{R_1}`, n: String.raw`$\ln a - \ln b = \ln\dfrac{a}{b}$.` },
          { warn: String.raw`On intègre de l'armature positive vers l'armature négative, donc de $R_1$ à $R_2$. Dans l'autre sens tu obtiens $\ln\dfrac{R_1}{R_2}$, négatif, et une capacité négative : impossible.` },
        ] },
      { t: String.raw`La capacité : expression littérale`,
        b: [
          { f: String.raw`C_1 = \frac{Q}{U_0} = \frac{Q}{\dfrac{Q}{2\pi\varepsilon_0 H}\,\ln\dfrac{R_2}{R_1}} = \frac{2\pi\varepsilon_0\,H}{\ln(R_2/R_1)}` },
          { p: String.raw`$Q$ s'est simplifiée : il ne reste que $\varepsilon_0$ et la géométrie, comme il se doit. Le logarithme est au dénominateur.` },
        ] },
      { t: String.raw`Application numérique : préparer chaque morceau`,
        b: [
          { p: String.raw`La valeur de $\varepsilon_0$ de l'énoncé est choisie pour que les $\pi$ se simplifient.` },
          { f: String.raw`2\pi\varepsilon_0 = \frac{2\pi}{36\pi\cdot 10^{9}} = \frac{1}{18\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}` },
          { f: String.raw`\frac{R_2}{R_1} = \frac{10}{0{,}5} = 20 \qquad \ln 20 \approx 3 \qquad H = 54\ \mathrm{cm} = 0{,}54\ \mathrm{m}`, n: String.raw`Le rapport de deux longueurs se calcule directement en millimètres.` },
          { f: String.raw`C_1 = \frac{0{,}54}{18\cdot 10^{9}\times 3} = \frac{0{,}54}{54\cdot 10^{9}} = 0{,}01\cdot 10^{-9} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
        ] },
      { t: String.raw`La charge, et le contrôle`,
        b: [
          { f: String.raw`Q = C_1\,U_0 = 10^{-11}\times 6\cdot 10^{2} = 6\cdot 10^{-9}\ \mathrm{C} = 6\ \mathrm{nC}` },
          { p: String.raw`Ordre de grandeur : quelques picofarads pour un demi-mètre de câble, c'est dans la gamme usuelle ($10^{-12}$ à $10^{-3}\ \mathrm{F}$).` },
        ] },
    ],
    '3.2': [
      { t: String.raw`L'outil : circuler jusqu'à un point de potentiel connu`,
        b: [
          { p: String.raw`Pour avoir $V$ en un point de rayon $r$, on circule de ce point jusqu'à un endroit où le potentiel est connu. La gaine est à la Terre : $V(R_2) = 0$. On va donc de $r$ à $R_2$ le long d'un rayon. On note $r'$ la variable d'intégration, pour ne pas la confondre avec la borne $r$.` },
          { f: String.raw`V(r) - \underbrace{V(R_2)}_{0} = \int_r^{R_2} E(r')\,dr'` },
        ] },
      { t: String.raw`Le calcul : la même intégrale qu'avant, avec une borne mobile`,
        b: [
          { f: String.raw`V(r) = \frac{Q}{2\pi\varepsilon_0 H}\int_r^{R_2}\frac{dr'}{r'} = \frac{Q}{2\pi\varepsilon_0 H}\,\Big[\ln r'\Big]_r^{R_2} = \frac{Q}{2\pi\varepsilon_0 H}\,\ln\frac{R_2}{r}` },
          { p: String.raw`L'énoncé veut $U_0$ et pas $Q$. La question précédente donne $U_0 = \dfrac{Q}{2\pi\varepsilon_0 H}\,\ln\dfrac{R_2}{R_1}$, donc le facteur devant le logarithme vaut $\dfrac{Q}{2\pi\varepsilon_0 H} = \dfrac{U_0}{\ln(R_2/R_1)}$. On le remplace.` },
          { f: String.raw`V(r) = U_0\,\frac{\ln(R_2/r)}{\ln(R_2/R_1)}` },
        ] },
      { t: String.raw`Contrôles aux bornes, et équipotentielles`,
        b: [
          { list: [
            String.raw`En $r = R_1$ : le numérateur vaut $\ln(R_2/R_1)$, la fraction vaut $1$, $V = U_0$. C'est le potentiel de l'âme.`,
            String.raw`En $r = R_2$ : $\ln(R_2/R_2) = \ln 1 = 0$, $V = 0$. C'est le potentiel de la gaine.`,
          ] },
          { p: String.raw`Une équipotentielle est l'ensemble des points où $V$ a la même valeur. $V$ ne dépend que de $r$ : $V$ constant équivaut à $r$ constant. Ce sont les cylindres d'axe $(Oz)$. Les lignes de champ (les rayons) leur sont bien perpendiculaires.` },
        ] },
      { t: String.raw`Résoudre $V(r_m) = U_0/2$`,
        b: [
          { f: String.raw`U_0\,\frac{\ln(R_2/r_m)}{\ln(R_2/R_1)} = \frac{U_0}{2} \quad\Longrightarrow\quad \ln\frac{R_2}{r_m} = \frac{1}{2}\,\ln\frac{R_2}{R_1}` },
          { p: String.raw`On utilise $\dfrac{1}{2}\ln a = \ln\sqrt a$, puis on enlève les logarithmes des deux côtés.` },
          { f: String.raw`\ln\frac{R_2}{r_m} = \ln\sqrt{\frac{R_2}{R_1}} \quad\Longrightarrow\quad \frac{R_2}{r_m} = \sqrt{\frac{R_2}{R_1}}` },
          { f: String.raw`r_m = R_2\,\sqrt{\frac{R_1}{R_2}} = \sqrt{R_2^2\,\frac{R_1}{R_2}} = \sqrt{R_1 R_2}` },
          { f: String.raw`r_m = \sqrt{0{,}5\times 10}\ \mathrm{mm} = \sqrt 5\ \mathrm{mm} \approx 2{,}2\ \mathrm{mm}` },
        ] },
      { t: String.raw`Comparer à la mi-distance`,
        b: [
          { f: String.raw`\frac{R_1 + R_2}{2} = \frac{0{,}5 + 10}{2} = 5{,}25\ \mathrm{mm}` },
          { svg: figVlog, cap: String.raw`Le potentiel entre l'âme et la gaine. La moitié de la chute de potentiel est déjà faite à $2{,}2\ \mathrm{mm}$ de l'axe, bien avant la mi-distance.` },
          { p: String.raw`Explication : $dV = -E\,dr$, et $E$ varie en $\dfrac{1}{r}$. Le potentiel chute vite là où le champ est fort, près de l'âme, puis de plus en plus lentement.` },
          { warn: String.raw`Dans un condensateur plan, le champ est uniforme et $V$ est affine : la moitié de la tension est à mi-distance. Ce n'est plus vrai ici.` },
        ] },
    ],
    '3.3': [
      { t: String.raw`Exprimer $E(r)$ avec $U_0$`,
        b: [
          { p: String.raw`On reprend le champ de la première question et on y remplace le même facteur que pour le potentiel : $\dfrac{Q}{2\pi\varepsilon_0 H} = \dfrac{U_0}{\ln(R_2/R_1)}$.` },
          { f: String.raw`E(r) = \frac{Q}{2\pi\varepsilon_0 H}\times\frac{1}{r} = \frac{U_0}{r\,\ln(R_2/R_1)}` },
        ] },
      { t: String.raw`Les deux valeurs, à la main`,
        b: [
          { p: String.raw`Avec $\ln(R_2/R_1) \approx 3$, $R_1 = 0{,}5\ \mathrm{mm} = 5\cdot 10^{-4}\ \mathrm{m}$ et $R_2 = 10\ \mathrm{mm} = 10^{-2}\ \mathrm{m}$.` },
          { f: String.raw`E(R_1) = \frac{600}{5\cdot 10^{-4}\times 3} = \frac{600}{15\cdot 10^{-4}} = 40\cdot 10^{4} = 4\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
          { f: String.raw`E(R_2) = \frac{600}{10^{-2}\times 3} = \frac{600}{3}\cdot 10^{2} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        ] },
      { t: String.raw`Le théorème de Coulomb sur chaque armature`,
        b: [
          { p: String.raw`Rappel : juste à l'extérieur d'un conducteur, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$, où $\vec n_{\text{ext}}$ sort du métal.` },
          { list: [
            String.raw`Surface de l'âme : la normale qui sort du métal est $\vec n_{\text{ext}} = \vec u_r$. Donc $E(R_1)\,\vec u_r = \dfrac{\sigma_1}{\varepsilon_0}\,\vec u_r$, soit $\sigma_1 = \varepsilon_0\,E(R_1)$, positive.`,
            String.raw`Face intérieure de la gaine : pour sortir du métal vers le vide, on va vers l'axe, $\vec n_{\text{ext}} = -\vec u_r$. Donc $E(R_2)\,\vec u_r = -\dfrac{\sigma_2}{\varepsilon_0}\,\vec u_r$, soit $\sigma_2 = -\varepsilon_0\,E(R_2)$, négative.`,
          ] },
          { f: String.raw`\frac{\sigma_1}{|\sigma_2|} = \frac{\varepsilon_0\,E(R_1)}{\varepsilon_0\,E(R_2)} = \frac{4\cdot 10^{5}}{2\cdot 10^{4}} = 20` },
        ] },
      { t: String.raw`Contrôle : le rapport littéral et les charges`,
        b: [
          { p: String.raw`Comme $E$ varie en $\dfrac{1}{r}$, le rapport des champs est l'inverse du rapport des rayons :` },
          { f: String.raw`\frac{E(R_1)}{E(R_2)} = \frac{1/R_1}{1/R_2} = \frac{R_2}{R_1} = \frac{10}{0{,}5} = 20` },
          { p: String.raw`Autre vérification : les deux armatures portent des charges opposées, $\sigma_1\times 2\pi R_1 H = |\sigma_2|\times 2\pi R_2 H = Q$. On simplifie par $2\pi H$ : $\sigma_1 R_1 = |\sigma_2| R_2$, donc le même rapport $\dfrac{R_2}{R_1}$. La même charge est étalée sur une surface vingt fois plus petite, d'où une densité vingt fois plus grande.` },
        ] },
    ],
    '3.4': [
      { t: String.raw`La capacité du second condensateur`,
        b: [
          { p: String.raw`Dans $C = \dfrac{2\pi\varepsilon_0\,H}{\ln(R_2/R_1)}$, les rayons sont les mêmes et seule la hauteur change : $H$ devient $2H$. La capacité est proportionnelle à la hauteur.` },
          { f: String.raw`C_2 = \frac{2\pi\varepsilon_0\,(2H)}{\ln(R_2/R_1)} = 2\,C_1 = 20\ \mathrm{pF}` },
        ] },
      { t: String.raw`Les deux relations qui fixent l'état final`,
        b: [
          { svg: figApres, cap: String.raw`Interrupteur fermé : les deux âmes forment un seul conducteur, les deux gaines aussi.` },
          { list: [
            String.raw`Même tension. Deux conducteurs reliés par un fil forment un seul conducteur en équilibre, donc équipotentiel : les âmes sont au même potentiel, les gaines aussi. La tension $U_f$ est la même aux bornes des deux condensateurs : $\dfrac{Q_1}{C_1} = \dfrac{Q_2}{C_2} = U_f$.`,
            String.raw`Conservation de la charge. Les deux âmes ne sont reliées à rien d'autre (le générateur est débranché) : leur charge totale ne peut pas changer. Avant : $Q_0 + 0$. Après : $Q_1 + Q_2$. Donc $Q_1 + Q_2 = Q_0$.`,
          ] },
        ] },
      { t: String.raw`Résoudre le système`,
        b: [
          { p: String.raw`On écrit chaque charge avec la tension commune, $Q_1 = C_1 U_f$ et $Q_2 = C_2 U_f$, et on reporte dans la conservation de la charge.` },
          { f: String.raw`C_1\,U_f + C_2\,U_f = Q_0 \quad\Longrightarrow\quad U_f = \frac{Q_0}{C_1 + C_2}` },
          { f: String.raw`U_f = \frac{6\cdot 10^{-9}}{30\cdot 10^{-12}} = \frac{6}{30}\cdot 10^{3} = 0{,}2\cdot 10^{3} = 200\ \mathrm{V}` },
          { f: String.raw`Q_1 = C_1\,U_f = 10^{-11}\times 200 = 2\ \mathrm{nC} \qquad Q_2 = C_2\,U_f = 2\cdot 10^{-11}\times 200 = 4\ \mathrm{nC}` },
          { p: String.raw`Contrôle : $Q_1 + Q_2 = 2 + 4 = 6\ \mathrm{nC} = Q_0$. Et le plus gros condensateur a pris la plus grosse part, dans le rapport des capacités. L'ensemble équivaut à un seul câble de hauteur $3H$, de capacité $C_1 + C_2 = 30\ \mathrm{pF}$.` },
        ] },
      { t: String.raw`Les énergies avant et après`,
        b: [
          { p: String.raw`Avant : seul $C_1$ est chargé, sous $U_0 = 600\ \mathrm{V}$, et $U_0^2 = 36\cdot 10^{4}\ \mathrm{V^2}$.` },
          { f: String.raw`W_{\text{avant}} = \frac{1}{2}\,C_1\,U_0^2 = \frac{1}{2}\times 10^{-11}\times 36\cdot 10^{4} = 18\cdot 10^{-7}\ \mathrm{J} = 1{,}8\ \mathrm{\mu J}` },
          { p: String.raw`Après : les deux condensateurs sont sous $U_f = 200\ \mathrm{V}$, et $U_f^2 = 4\cdot 10^{4}\ \mathrm{V^2}$.` },
          { f: String.raw`W_{\text{après}} = \frac{1}{2}\,(C_1 + C_2)\,U_f^2 = \frac{1}{2}\times 3\cdot 10^{-11}\times 4\cdot 10^{4} = 6\cdot 10^{-7}\ \mathrm{J} = 0{,}6\ \mathrm{\mu J}` },
        ] },
      { t: String.raw`L'énergie perdue, et où elle est passée`,
        b: [
          { f: String.raw`W_{\text{avant}} - W_{\text{après}} = 1{,}8 - 0{,}6 = 1{,}2\ \mathrm{\mu J}` },
          { p: String.raw`Les deux tiers de l'énergie ont disparu du système des deux condensateurs. Elle a été dissipée dans les fils de liaison pendant que la charge $Q_2 = 4\ \mathrm{nC}$ passait d'un condensateur à l'autre.` },
          { warn: String.raw`N'écris pas la conservation de l'énergie pour trouver $U_f$ : elle n'est pas conservée. Ce qui est conservé, c'est la charge. Et ce qui s'égalise, ce sont les tensions, pas les charges. Même raisonnement que pour les deux sphères reliées par un fil du TD4, exercice 1.` },
        ] },
    ],
  },
};

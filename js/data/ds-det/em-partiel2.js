// Détail pas à pas du second partiel blanc d'électromagnétisme (couche plane, disque, lame métallique, tore).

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
const ell = (cx, cy, rx, ry, c = C, dash = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const hatch = (x0, x1, y0, y1, c = ACC) => { let s = ''; for (let y = y0 + 6; y < y1 - 2; y += 9) s += ln(x0 + 4, y, x1 - 4, y, c, '2 5'); return s; };
const uv = (k) => it('u') + sb(k);
const ev = (k) => it('e') + sb(k);
// Petit repère de la coupe de la couche : y vers la droite, z vers le haut, x vers le lecteur.
const triYZ = (x, y) => arr(x, y, x + 46, y) + tx(x + 52, y + 4, it('y')) + arr(x, y, x, y - 46) + tx(x - 5, y - 50, it('z'), 'end') + cOut(x, y) + tx(x - 10, y + 18, it('x'), 'end');

// ---------------------------------------------------------------- Exercice 1 : couche plane
const svgSymE = (() => {
  const zt = 140, zb = 230, mx = 230, my = 75;
  let s = ln(30, zt, 430, zt, ACC) + ln(30, zb, 430, zb, ACC) + tx(36, zb - 8, 'couche chargée', 'start', ACC);
  s += ln(mx, 262, mx, 12, C, '3 5') + tx(mx + 8, 258, `trace du plan (${it('M')}, ${uv('x')}, ${uv('z')})`);
  s += dot(150, 185, ACC) + tx(140, 189, it('P'), 'end', ACC) + dot(310, 185, ACC) + tx(320, 189, `${it('P')}'`, 'start', ACC);
  s += ln(150, 185, mx, my, ACC, '4 4') + ln(310, 185, mx, my, ACC, '4 4');
  s += arr(mx, my, 250, 47.5) + arr(mx, my, 210, 47.5) + arr(mx, my, mx, 20, SUN);
  s += tx(256, 50, `d${it('E')} dû à ${it('P')}`) + tx(204, 50, `d${it('E')} dû à ${it('P')}'`, 'end');
  s += tx(mx + 8, 24, `somme : selon ${uv('z')}`, 'start', SUN);
  s += dot(mx, my, SUN) + tx(mx + 10, my + 16, it('M'), 'start', SUN);
  s += tx(450, 150, 'Le plan de la feuille est') + tx(450, 168, `le plan (${it('M')}, ${uv('y')}, ${uv('z')}).`);
  s += triYZ(520, 250);
  return svg(620, 275, s);
})();

const svgPlanZ0 = (() => {
  const zt = 110, zb = 210, zm = 160;
  let s = ln(30, zt, 400, zt, ACC) + ln(30, zb, 400, zb, ACC) + ln(30, zm, 400, zm, C, '3 5');
  s += tx(410, zt + 4, `${it('z')} = +${it('a')}`, 'start', ACC) + tx(410, zb + 4, `${it('z')} = −${it('a')}`, 'start', ACC) + tx(410, zm + 4, `plan ${it('z')} = 0`);
  s += dot(150, 70, SUN) + tx(140, 74, `${it('M')} (cote ${it('z')})`, 'end', SUN) + arr(150, 70, 150, 28, SUN) + tx(158, 40, `${it('E')}(${it('z')}) ${uv('z')}`, 'start', SUN);
  s += dot(150, 250, SUN) + tx(140, 254, `${it('M')}' (cote −${it('z')})`, 'end', SUN) + arr(150, 250, 150, 292, SUN) + tx(158, 286, `−${it('E')}(${it('z')}) ${uv('z')}`, 'start', SUN);
  s += ln(150, 78, 150, 242, C, '2 5');
  s += dot(300, zm) + tx(300, zm - 10, `ici ${it('E')} = 0`, 'middle');
  s += tx(470, 250, 'Le champ en') + tx(470, 268, `${it('M')}' est le symétrique`) + tx(470, 286, `du champ en ${it('M')}.`);
  return svg(620, 305, s);
})();

const svgGauss = (() => {
  const zt = 120, zb = 200, zm = 160;
  let s = ln(30, zt, 440, zt, ACC) + ln(30, zb, 440, zb, ACC) + ln(30, zm, 440, zm, C, '3 5');
  s += tx(450, zt + 4, `${it('z')} = +${it('a')}`, 'start', ACC) + tx(450, zb + 4, `${it('z')} = −${it('a')}`, 'start', ACC) + tx(450, zm + 4, `${it('z')} = 0`);
  // cylindre 1 : dans la couche
  s += hatch(90, 170, 135, 185) + rect(90, 135, 80, 50, SUN);
  s += tx(82, 139, `+${it('z')}`, 'end', SUN) + tx(82, 189, `−${it('z')}`, 'end', SUN);
  s += tx(130, 250, 'cylindre dans la couche', 'middle') + tx(130, 268, 'tout le cylindre est chargé', 'middle');
  // cylindre 2 : dépasse de la couche
  s += hatch(290, 370, zt, zb) + rect(290, 85, 80, 150, SUN);
  s += tx(282, 89, `+${it('z')}`, 'end', SUN) + tx(282, 239, `−${it('z')}`, 'end', SUN);
  s += arr(312, 85, 312, 48) + tx(306, 52, it('E'), 'end') + arr(348, 85, 348, 48, SUN) + tx(356, 52, `d${it('S')}`, 'start', SUN);
  s += arr(312, 235, 312, 272) + tx(306, 276, it('E'), 'end') + arr(348, 235, 348, 272, SUN) + tx(356, 276, `d${it('S')}`, 'start', SUN);
  s += arr(370, 104, 408, 104, SUN) + tx(414, 100, `d${it('S')}`, 'start', SUN) + arr(388, 100, 388, 72) + tx(394, 78, it('E'));
  s += tx(500, 250, 'cylindre qui dépasse : seule la', 'middle') + tx(500, 268, 'partie hachurée est chargée', 'middle');
  return svg(620, 290, s);
})();

const svgProfilE = (() => {
  const ox = 280, oy = 130;
  let s = arr(40, oy, 530, oy) + tx(536, oy + 4, it('z')) + arr(ox, 235, ox, 22) + tx(ox + 8, 30, `${it('E')}(${it('z')})`);
  s += ln(200, 40, 200, 220, ACC, '3 5') + ln(360, 40, 360, 220, ACC, '3 5') + tx(200, 236, `−${it('a')}`, 'middle', ACC) + tx(360, 236, `+${it('a')}`, 'middle', ACC);
  s += `<path d="M50 190 L200 190 L360 70 L520 70" stroke="${SUN}" fill="none" stroke-width="1.6"/>`;
  s += tx(440, 60, `${it('ρa')} / ε${sb('0')}`, 'middle', SUN) + tx(120, 208, `−${it('ρa')} / ε${sb('0')}`, 'middle', SUN);
  s += tx(ox - 8, oy - 8, '0', 'end') + tx(236, 60, 'couche', 'middle', ACC) + tx(455, 100, 'vide : uniforme', 'middle') + tx(120, 170, 'vide : uniforme', 'middle');
  s += tx(330, 120, `pente ρ / ε${sb('0')}`, 'start', SUN);
  return svg(570, 245, s);
})();

const svgProfilV = (() => {
  const ox = 280, oy = 50;
  let s = arr(40, oy, 530, oy) + tx(536, oy + 4, it('z')) + arr(ox, 215, ox, 14) + tx(ox + 8, 22, `${it('V')}(${it('z')})`);
  s += ln(200, 34, 200, 200, ACC, '3 5') + ln(360, 34, 360, 200, ACC, '3 5') + tx(196, 30, `−${it('a')}`, 'end', ACC) + tx(364, 30, `+${it('a')}`, 'start', ACC);
  s += `<path d="M80 170 L200 80 Q280 20 360 80 L480 170" stroke="${SUN}" fill="none" stroke-width="1.6"/>`;
  s += ln(200, 80, 360, 80, C, '2 5') + tx(ox, 98, `${it('V')}(${it('a')}) ≈ −1,13 V`, 'middle');
  s += tx(ox + 8, oy + 16, `0 : maximum`, 'start', SUN);
  s += tx(440, 110, 'droite : le potentiel', 'start') + tx(440, 128, 'baisse sans limite', 'start') + tx(ox, 140, 'parabole', 'middle', SUN);
  return svg(600, 225, s);
})();

const svgSymB = (() => {
  const zt = 140, zb = 230, mx = 230, my = 75;
  let s = ln(30, zt, 430, zt, ACC) + ln(30, zb, 430, zb, ACC);
  s += ln(mx, 262, mx, 12, C, '3 5') + tx(mx + 8, 24, `trace du plan (${it('M')}, ${uv('x')}, ${uv('z')})`);
  for (const x of [70, 390]) s += cOut(x, 185, ACC, 5);
  s += cOut(150, 185, ACC) + tx(150, 212, it('P'), 'middle', ACC) + cOut(310, 185, ACC) + tx(310, 212, `${it('P')}'`, 'middle', ACC);
  s += ln(150, 185, mx, my, ACC, '4 4') + ln(310, 185, mx, my, ACC, '4 4');
  s += arr(mx, my, 202.5, 55) + arr(mx, my, 202.5, 95) + arr(mx, my, 172, my, SUN);
  s += tx(198, 48, `d${it('B')} du fil ${it('P')}`, 'end') + tx(198, 112, `d${it('B')} du fil ${it('P')}'`, 'end');
  s += tx(166, my + 4, `somme : selon −${uv('y')}`, 'end', SUN);
  s += dot(mx, my, SUN) + tx(mx + 10, my + 5, it('M'), 'start', SUN);
  s += tx(36, 250, `fils de courant vers toi (+${uv('x')})`, 'start', ACC);
  s += tx(450, 130, `Chaque d${it('B')} est`) + tx(450, 148, 'perpendiculaire à la') + tx(450, 166, `droite fil-${it('M')}.`);
  s += triYZ(520, 255);
  return svg(620, 280, s);
})();

const svgBz0 = (() => {
  const zt = 110, zb = 210, zm = 160, cx = 240;
  let s = ln(30, zt, 440, zt, ACC) + ln(30, zb, 440, zb, ACC) + ln(30, zm, 440, zm, C, '3 5');
  s += tx(450, zt + 4, `${it('z')} = +${it('a')}`, 'start', ACC) + tx(450, zb + 4, `${it('z')} = −${it('a')}`, 'start', ACC) + tx(450, zm + 4, `plan ${it('z')} = 0`);
  s += cOut(cx, zm, ACC) + tx(cx + 12, zm + 18, `fil en ${it('O')}`, 'start', ACC);
  s += circ(cx, zm, 100, C, '5 5') + head(140, 158, -Math.PI / 2) + head(340, 162, Math.PI / 2);
  s += dot(cx, 60, SUN) + arr(cx, 60, 185, 60, SUN) + tx(cx + 10, 52, `${it('M')} : ${it('B')} selon −${uv('y')}`, 'start', SUN);
  s += dot(cx, 260, SUN) + arr(cx, 260, 295, 260, SUN) + tx(cx - 10, 280, `${it('M')}' : ${it('B')} selon +${uv('y')}`, 'end', SUN);
  s += triYZ(540, 280);
  return svg(620, 305, s);
})();

const svgAmpere = (() => {
  const zt = 110, zm = 170, zb = 230;
  let s = ln(30, zt, 450, zt, ACC) + ln(30, zb, 450, zb, ACC) + ln(30, zm, 450, zm, C, '3 5');
  s += tx(460, zt + 4, `${it('z')} = +${it('a')}`, 'start', ACC) + tx(460, zb + 4, `${it('z')} = −${it('a')}`, 'start', ACC) + tx(460, zm + 4, `${it('z')} = 0`);
  const R = (xa, xb, yc, lab) => {
    let r = hatch(xa, xb, Math.max(yc, zt), zm) + rect(xa, yc, xb - xa, zm - yc, SUN);
    const xm = (xa + xb) / 2, ym = (yc + zm) / 2;
    r += head(xm + 5, zm, 0, SUN) + head(xb, ym - 5, -Math.PI / 2, SUN) + head(xm - 5, yc, Math.PI, SUN) + head(xa, ym + 5, Math.PI / 2, SUN);
    r += tx(xa - 6, zm + 16, it('A'), 'end', SUN) + tx(xb + 6, zm + 16, it('B'), 'start', SUN) + tx(xb + 6, yc - 4, it('C'), 'start', SUN) + tx(xa - 6, yc - 4, it('D'), 'end', SUN);
    r += tx(xm, zm + 18, it('L'), 'middle') + tx(xm, 268, lab, 'middle');
    return r;
  };
  s += R(80, 190, 135, 'contour dans la couche') + R(290, 400, 55, 'contour qui dépasse');
  s += tx(410, 59, `cote ${it('z')}`) + tx(200, 139, `cote ${it('z')}`);
  s += cOut(345, 140, C) + tx(345, 162, `normale +${uv('x')}`, 'middle');
  s += arr(110, 40, 160, 40) + tx(166, 44, `${uv('y')} : sens supposé de ${it('B')}`);
  s += triYZ(540, 268);
  return svg(620, 290, s);
})();

// ---------------------------------------------------------------- Exercice 2 : disque
const svgCouronne = (() => {
  const cx = 135, cy = 135;
  let s = circ(cx, cy, 112, ACC) + circ(cx, cy, 66, SUN) + circ(cx, cy, 80, SUN);
  s += dot(cx, cy) + tx(cx - 8, cy + 16, it('O'), 'end');
  const [px, py] = pol(cx, cy, 66, 35);
  s += ln(cx, cy, px, py) + tx((cx + px) / 2 - 6, (cy + py) / 2 - 6, it('r'), 'end');
  s += ln(cx + 66, cy + 14, cx + 80, cy + 14) + tx(cx + 73, cy + 30, `d${it('r')}`, 'middle');
  s += tx(cx, 268, 'la couronne, vue de dessus', 'middle', SUN);
  s += arr(262, 135, 302, 135) + tx(282, 125, 'on déroule', 'middle');
  s += rect(320, 128, 250, 14, SUN);
  s += darr(320, 108, 570, 108) + tx(445, 100, `longueur 2π${it('r')} (le périmètre)`, 'middle');
  s += tx(578, 140, `d${it('r')}`, 'start');
  s += tx(445, 176, `aire d${it('S')} = 2π${it('r')} × d${it('r')}`, 'middle', SUN);
  s += tx(445, 200, `charge d${it('q')} = σ d${it('S')}`, 'middle', SUN);
  return svg(620, 280, s);
})();

const svgTriangle = (() => {
  const ox = 220, oy = 220, mz = 80;
  let s = ln(60, oy, 380, oy, ACC) + tx(64, oy + 18, 'disque vu par la tranche', 'start', ACC);
  s += ln(ox, 250, ox, oy, C, '3 5') + arr(ox, oy, ox, 24) + tx(ox + 9, 32, it('z'));
  s += dot(ox, oy) + tx(ox - 8, oy - 8, it('O'), 'end');
  s += dot(ox, mz, SUN) + tx(ox - 10, mz + 4, it('M'), 'end', SUN);
  s += dot(320, oy, SUN) + tx(320, oy + 18, it('P'), 'middle', SUN) + dot(120, oy, SUN) + tx(120, oy - 10, `${it('P')}'`, 'middle', SUN);
  s += ln(320, oy, ox, mz, SUN) + ln(120, oy, ox, mz, SUN, '4 4');
  s += `<path d="M${ox} ${oy - 12} L${ox + 12} ${oy - 12} L${ox + 12} ${oy}" stroke="${C}" fill="none" stroke-width="1.6"/>`;
  s += tx(270, oy - 8, it('r'), 'middle') + tx(ox + 8, 150, it('z'));
  s += tx(284, 140, `${it('PM')} = √(${it('r')}² + ${it('z')}²)`, 'start', SUN);
  s += tx(400, 60, 'Triangle rectangle en') + tx(400, 78, `${it('O')} : Pythagore.`) + tx(400, 108, `Même distance pour ${it('P')}'`) + tx(400, 126, 'et pour toute la couronne.');
  return svg(600, 260, s);
})();

const svgSymDisque = (() => {
  const ox = 220, oy = 230, mz = 105;
  let s = ln(60, oy, 380, oy, ACC) + tx(64, oy + 18, 'disque vu par la tranche', 'start', ACC);
  s += ln(ox, 258, ox, oy, C, '3 5') + arr(ox, oy, ox, 14) + tx(ox - 9, 24, it('z'), 'end');
  s += dot(ox, oy) + tx(ox - 8, oy - 8, it('O'), 'end');
  s += dot(320, oy, ACC) + tx(320, oy + 18, it('P'), 'middle', ACC) + dot(120, oy, ACC) + tx(120, oy - 10, `${it('P')}'`, 'middle', ACC);
  s += ln(320, oy, ox, mz, ACC, '4 4') + ln(120, oy, ox, mz, ACC, '4 4');
  s += arr(ox, mz, 198, 76.5) + arr(ox, mz, 242, 76.5) + arr(ox, mz, ox, 48, SUN);
  s += tx(192, 74, `d${it('E')} dû à ${it('P')}`, 'end') + tx(248, 74, `d${it('E')} dû à ${it('P')}'`, 'start');
  s += tx(ox + 9, 44, `somme : selon ${uv('z')}`, 'start', SUN);
  s += dot(ox, mz, SUN) + tx(ox + 10, mz + 16, it('M'), 'start', SUN);
  s += tx(400, 130, 'Le plan qui contient') + tx(400, 148, `l'axe et ${it('P')} est un plan`) + tx(400, 166, 'de symétrie : il est vu') + tx(400, 184, 'ici de face.');
  return svg(600, 268, s);
})();

const svgElectron = (() => {
  const ox = 170, oy = 215, mz = 75;
  let s = ln(50, oy, 290, oy, ACC) + tx(54, oy + 18, `disque, σ positive`, 'start', ACC);
  s += arr(ox, oy, ox, 18) + tx(ox + 9, 26, it('z'));
  s += dot(ox, oy) + tx(ox + 10, oy - 8, `${it('O')} : ${it('V')} = 27π V`);
  s += dot(ox, mz, SUN) + tx(ox + 10, mz - 28, `${it('M')}${sb('1')} : ${it('V')} = 9π V`);
  s += arr(ox - 22, mz, ox - 22, mz - 42) + tx(ox - 30, mz - 30, it('E'), 'end');
  s += arr(ox, mz, ox, mz + 52, SUN) + tx(ox + 10, mz + 40, `force −${it('eE')} sur l'électron`, 'start', SUN);
  s += darr(ox - 60, mz, ox - 60, oy) + tx(ox - 68, 150, '4 cm', 'end');
  s += tx(360, 110, `Le champ va des potentiels`) + tx(360, 128, 'élevés vers les potentiels bas.') + tx(360, 158, `L'électron, négatif, remonte`, 'start', SUN) + tx(360, 176, 'vers les potentiels élevés.', 'start', SUN);
  return svg(600, 245, s);
})();

const svgSpire = (() => {
  const cx = 170, cy = 150, r = 95;
  let s = circ(cx, cy, r, ACC);
  for (const a of [120, 240, 345]) { const [hx, hy] = pol(cx, cy, r, a); s += head(hx, hy, -(a + 90) * Math.PI / 180, ACC); }
  s += tx(cx - 78, cy + 98, `courant ${it('I')}`, 'end', ACC);
  const [px, py] = pol(cx, cy, r, 30);
  s += ln(cx, cy, cx + r + 40, cy, C, '3 5') + ln(cx, cy, px, py, C, '3 5');
  s += `<path d="M${cx + 30} ${cy} A30 30 0 0 0 ${n1(cx + 30 * Math.cos(Math.PI / 6))} ${n1(cy - 30 * Math.sin(Math.PI / 6))}" stroke="${C}" fill="none" stroke-width="1.6"/>` + tx(cx + 38, cy - 6, 'θ');
  const [ax, ay] = pol(px, py, 46, 30), [bx, by] = pol(px, py, 46, 120), [gx, gy] = pol(px, py, 46, 210);
  s += arr(px, py, ax, ay) + tx(ax + 6, ay + 2, uv('r'));
  s += arr(px, py, bx, by, SUN) + tx(bx + 8, by - 2, `d${it('l')} = ${it('r')} dθ ${uv('θ')}`, 'start', SUN);
  s += arr(px, py, gx, gy, SUN) + tx(gx + 2, gy + 18, `−${uv('r')}`, 'start', SUN);
  s += dot(px, py, SUN) + tx(px + 8, py + 16, it('P'), 'start', SUN);
  s += cOut(cx, cy, SUN) + tx(cx - 12, cy + 4, it('O'), 'end') + tx(cx, cy + 26, `d${it('B')} vers toi (+${uv('z')})`, 'middle', SUN);
  s += tx((cx + px) / 2 - 4, (cy + py) / 2 - 12, it('r'), 'end');
  s += tx(400, 80, `Vue de dessus : ${uv('z')} pointe`) + tx(400, 98, 'vers toi.');
  s += tx(400, 136, `De ${it('P')} vers ${it('O')} : −${uv('r')}`, 'start', SUN);
  s += tx(400, 174, `${uv('r')} ∧ ${uv('θ')} = ${uv('z')}`) + tx(400, 196, `${uv('θ')} ∧ (−${uv('r')}) = +${uv('z')}`, 'start', SUN);
  return svg(620, 290, s);
})();

const svgRotation = (() => {
  const cx = 150, cy = 145;
  let s = circ(cx, cy, 115, ACC) + circ(cx, cy, 62, SUN, '5 4') + circ(cx, cy, 76, SUN, '5 4');
  s += dot(cx, cy) + tx(cx - 8, cy + 16, it('O'), 'end');
  for (const a of [70, 190, 310]) { const [hx, hy] = pol(cx, cy, 69, a); s += head(hx, hy, -(a + 90) * Math.PI / 180, SUN); }
  s += ln(cx + 50, cy, cx + 90, cy) + ln(cx + 50, cy - 5, cx + 50, cy + 5) + ln(cx + 90, cy - 5, cx + 90, cy + 5);
  s += tx(cx + 96, cy + 18, 'repère fixe', 'start');
  s += `<path d="M${cx - 20} ${cy - 30} A36 36 0 0 0 ${cx - 36} ${cy}" stroke="${C}" fill="none" stroke-width="1.6"/>` + head(cx - 36, cy + 1, Math.PI / 2) + tx(cx - 14, cy - 34, 'ω');
  s += tx(cx, 285, 'disque vu de dessus', 'middle', ACC);
  s += tx(330, 80, `La couronne porte la charge d${it('q')}.`, 'start', SUN);
  s += tx(330, 110, `En un tour, de durée ${it('T')}, toute`) + tx(330, 128, 'cette charge défile devant') + tx(330, 146, 'le repère fixe.');
  s += tx(330, 182, `d${it('I')} = d${it('q')} / ${it('T')}`, 'start', SUN);
  s += tx(330, 212, 'Le courant tourne dans le sens') + tx(330, 230, `de la rotation (σ positive).`);
  return svg(620, 295, s);
})();

// ---------------------------------------------------------------- Exercice 3 : condensateur
const signs = (xs, y, ch, c = ACC) => xs.map((x) => tx(x, y, ch, 'middle', c)).join('');

const svgCoulomb = (() => {
  let s = rect(110, 226, 300, 14, ACC) + rect(110, 60, 300, 14, ACC);
  s += signs([135, 190, 240, 295, 320, 385], 221, '+') + signs([135, 190, 240, 295, 320, 385], 90, '−');
  for (const x of [165, 265, 355]) s += arr(x, 208, x, 98, SUN);
  s += tx(273, 150, it('E'), 'start', SUN);
  s += arr(215, 226, 215, 184) + tx(222, 190, `${it('n')}${sb('ext')}`);
  s += arr(60, 262, 60, 36) + tx(52, 44, it('z'), 'end') + ln(55, 226, 65, 226) + tx(50, 230, '0', 'end') + ln(55, 74, 65, 74) + tx(50, 78, it('e'), 'end');
  s += tx(422, 238, `${it('A')} : charge +${it('Q')}, potentiel ${it('V')}${sb('A')}`, 'start', ACC) + tx(422, 72, `${it('B')} : charge −${it('Q')}, potentiel ${it('V')}${sb('B')}`, 'start', ACC);
  s += tx(422, 150, 'champ uniforme, de la plaque') + tx(422, 168, 'positive vers la négative');
  return svg(660, 275, s);
})();

const svgLame = (() => {
  const xs = [145, 175, 205, 245, 275, 350, 410];
  let s = rect(130, 250, 300, 14, ACC) + rect(130, 36, 300, 14, ACC) + rect(130, 110, 300, 80, SUN);
  s += signs(xs, 246, '+') + signs(xs, 185, '−', SUN) + signs(xs, 127, '+', SUN) + signs(xs, 64, '−');
  s += rect(160, 150, 60, 107, C, '5 4');
  s += tx(152, 216, 'surface', 'end') + tx(152, 232, 'de Gauss', 'end');
  s += arr(320, 242, 320, 198) + arr(380, 242, 380, 198) + arr(320, 104, 320, 58) + arr(380, 104, 380, 58);
  s += tx(326, 226, `${it('E')}${sb('0')}`) + tx(326, 88, `${it('E')}${sb('0')}`);
  s += tx(310, 155, `lame : ${it('E')} = 0`, 'middle', SUN);
  s += tx(122, 262, it('A'), 'end', ACC) + tx(122, 48, it('B'), 'end', ACC);
  s += tx(442, 262, `+${it('Q')}${sb('0')}`, 'start', ACC) + tx(442, 185, `−${it('Q')}${sb('0')} (face du bas)`, 'start', SUN) + tx(442, 127, `+${it('Q')}${sb('0')} (face du haut)`, 'start', SUN) + tx(442, 48, `−${it('Q')}${sb('0')}`, 'start', ACC);
  return svg(600, 280, s);
})();

const svgPotentiel = (() => {
  let s = arr(50, 240, 480, 240) + tx(486, 244, it('z')) + arr(70, 255, 70, 26) + tx(78, 32, `${it('V')}(${it('z')})`);
  s += tx(70, 270, '0', 'middle') + ln(430, 235, 430, 245) + tx(430, 262, it('e'), 'middle');
  s += ln(142, 46, 142, 240, SUN, '3 5') + ln(322, 46, 322, 240, SUN, '3 5') + tx(232, 40, `lame, épaisseur ${it('d')}`, 'middle', SUN);
  s += ln(70, 60, 430, 220, C, '5 5') + tx(300, 186, 'sans lame', 'end');
  s += `<path d="M70 60 L142 92 L322 92 L430 140" stroke="${SUN}" fill="none" stroke-width="1.6"/>` + tx(232, 84, 'palier : métal équipotentiel', 'middle', SUN);
  s += ln(70, 60, 545, 60, C, '2 5') + ln(430, 140, 470, 140, C, '2 5') + ln(430, 220, 545, 220, C, '2 5');
  s += darr(462, 62, 462, 138, SUN) + tx(470, 104, `${it('U')}'`, 'start', SUN);
  s += darr(535, 62, 535, 218) + tx(543, 144, `${it('U')}${sb('0')}`);
  s += tx(62, 64, `${it('V')}${sb('A')}`, 'end');
  return svg(590, 280, s);
})();

const svgFiltre = (() => {
  let s = ln(110, 250, 430, 250, ACC) + ln(110, 50, 430, 50, ACC) + tx(100, 254, `${it('A')} (+)`, 'end', ACC) + tx(100, 54, `${it('B')} (−)`, 'end', ACC);
  s += arr(150, 235, 150, 150, ACC) + tx(158, 196, `${it('E')}${sb('0')}`, 'start', ACC);
  s += arr(260, 150, 345, 150) + tx(350, 146, `${it('v')}${sb('0')}`);
  s += arr(260, 150, 260, 86, SUN) + tx(268, 92, `force électrique ${it('q E')}${sb('0')}`, 'start', SUN);
  s += arr(260, 150, 260, 214, SUN) + tx(268, 216, `force magnétique ${it('q v')}${sb('0')} ∧ ${it('B')}`, 'start', SUN);
  s += dot(260, 150, C, 4) + tx(250, 146, 'ion', 'end');
  s += cOut(390, 150, ACC) + tx(402, 172, `${it('B')} : vers toi`, 'start', ACC) + tx(402, 190, `(−${uv('y')})`, 'start', ACC);
  s += arr(540, 250, 590, 250) + tx(596, 254, it('x')) + arr(540, 250, 540, 200) + tx(536, 194, it('z'), 'end') + cIn(540, 250) + tx(530, 272, it('y'), 'end');
  return svg(640, 285, s);
})();

// ---------------------------------------------------------------- Exercice 4 : tore
const svgToreSym = (() => {
  const cx = 170, cy = 150, a = 45, b = 110;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC);
  s += ln(30, cy, 345, cy, C, '3 5') + tx(350, cy + 4, `plan (${it('M')}, ${ev('r')}, ${ev('z')})`);
  for (const [ang, lab] of [[40, it('S')], [-40, `${it('S')}'`]]) {
    const [x1, y1] = pol(cx, cy, a, ang), [x2, y2] = pol(cx, cy, b, ang), [hx, hy] = pol(cx, cy, 84, ang), [lx, ly] = pol(cx, cy, b + 16, ang);
    s += ln(x1, y1, x2, y2, ACC) + head(hx, hy, -ang * Math.PI / 180, ACC) + tx(lx, ly + 4, lab, 'middle', ACC);
  }
  s += arr(248, cy, 248, 108, SUN) + tx(240, 112, it('B'), 'end', SUN) + dot(248, cy, SUN) + tx(254, cy + 17, it('M'), 'start', SUN);
  s += cOut(cx, cy) + tx(cx - 11, cy + 5, it('z'), 'end');
  s += tx(cx, 285, 'tore vu de dessus', 'middle', ACC);
  s += tx(390, 60, `Le miroir échange les spires ${it('S')}`) + tx(390, 78, `et ${it('S')}'. Le courant du dessus`) + tx(390, 96, `va de ${it('a')} vers ${it('b')} dans les deux.`);
  s += tx(390, 220, `${it('B')} est perpendiculaire au`, 'start', SUN) + tx(390, 238, `plan : selon ${ev('θ')}.`, 'start', SUN);
  return svg(640, 295, s);
})();

const svgToreAmp = (() => {
  const ax = 280;
  let s = ln(ax, 244, ax, 48, C, '3 5') + arr(ax, 48, ax, 22) + tx(ax + 8, 30, it('z'));
  s += rect(330, 110, 80, 100, ACC) + rect(150, 110, 80, 100, ACC);
  s += head(330, 146, -Math.PI / 2, ACC) + head(230, 146, -Math.PI / 2, ACC) + head(410, 176, Math.PI / 2, ACC) + head(150, 176, Math.PI / 2, ACC);
  s += head(376, 110, 0, ACC) + head(184, 110, Math.PI, ACC) + head(364, 210, Math.PI, ACC) + head(196, 210, 0, ACC);
  s += tx(330, 228, it('a'), 'middle', ACC) + tx(410, 228, it('b'), 'middle', ACC);
  const disc = (y, r, lab, cross) => ln(ax - r, y, ax + r, y, SUN) + tx(ax + r + 8, y + 4, lab, 'start', SUN) + cross.map((x) => dot(x, y, SUN)).join('');
  s += disc(190, 90, '1', [230, 330]) + disc(162, 30, '2', []) + disc(130, 170, '3', [150, 230, 330, 410]) + disc(72, 100, '4', []);
  s += arr(200, 72, 200, 40, SUN) + tx(194, 50, `normale +${ev('z')}`, 'end', SUN);
  s += tx(30, 268, `1 : dans le tore, ${it('N')} brins montants`) + tx(30, 288, '2 : trou central, aucun fil');
  s += tx(320, 268, `3 : au-delà de ${it('b')}, ${it('N')} montants et ${it('N')} descendants`) + tx(320, 288, '4 : au-dessus du tore, aucun fil');
  return svg(650, 300, s);
})();

const svgSection = (() => {
  let s = ln(80, 255, 80, 60, C, '3 5') + arr(80, 60, 80, 30) + tx(88, 38, it('z')) + tx(72, 250, 'axe', 'end');
  s += rect(200, 70, 200, 140, ACC) + rect(270, 70, 14, 140, SUN);
  s += cIn(225, 105, C, 9) + cIn(225, 175, C, 9) + cIn(335, 105, C, 6.5) + cIn(335, 175, C, 6.5) + cIn(378, 140, C, 5);
  s += tx(200, 228, it('a'), 'middle', ACC) + tx(400, 228, it('b'), 'middle', ACC);
  s += darr(80, 246, 277, 246) + tx(178, 240, it('r'), 'middle') + ln(277, 210, 277, 246, SUN, '2 4');
  s += tx(277, 62, `d${it('r')}`, 'middle', SUN);
  s += darr(420, 70, 420, 210) + tx(428, 144, it('h'));
  s += tx(460, 90, `${it('B')} entre dans la feuille`) + tx(460, 108, `(selon ${ev('θ')}), plus fort`) + tx(460, 126, `près de ${it('a')}.`);
  s += tx(460, 170, `bande : d${it('S')} = ${it('h')} d${it('r')}`, 'start', SUN) + tx(460, 188, `${it('B')} y est constant`, 'start', SUN);
  return svg(640, 265, s);
})();

const svgLaplace = (() => {
  const cx = 180, cy = 180;
  let s = circ(cx, cy, 80, ACC) + circ(cx, cy, 160, ACC) + tx(cx, cy - 86, `${it('r')} = ${it('a')}`, 'middle', ACC) + tx(cx, cy - 142, `${it('r')} = ${it('b')}`, 'middle', ACC);
  s += cOut(cx, cy) + tx(cx - 11, cy + 5, it('z'), 'end') + ln(cx + 7, cy, 273, cy, C, '3 5') + tx(215, cy + 16, `${it('r')}${sb('0')}`, 'middle');
  s += arr(280, cy, 326, cy) + tx(318, cy + 18, ev('r'), 'middle');
  s += arr(280, cy, 280, 126, ACC) + tx(288, 132, it('B'), 'start', ACC);
  s += arr(280, cy, 236, cy, SUN) + tx(240, cy - 10, it('F'), 'start', SUN);
  s += cOut(280, cy, SUN);
  s += tx(380, 110, `Tige : courant ${it('i')} vers toi (+${ev('z')})`, 'start', SUN);
  s += tx(380, 140, `${it('B')} selon +${ev('θ')}`, 'start', ACC);
  s += tx(380, 170, `${ev('z')} ∧ ${ev('θ')} = −${ev('r')}`);
  s += tx(380, 200, `${it('F')} pointe vers l'axe`, 'start', SUN);
  s += tx(cx, 354, 'tore vu de dessus', 'middle', ACC);
  return svg(640, 362, s);
})();

export default {
  'em-partiel2': {
    // ====================================================================== Exercice 1
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et la règle du cours`, b: [
        { p: String.raw`Avant tout calcul, on veut savoir deux choses : selon quel vecteur pointe $\vec E(M)$, et de quelles coordonnées dépend sa norme. Cela permet ensuite de choisir une surface de Gauss sur laquelle le flux se calcule sans intégrale.` },
        { list: [
          String.raw`Direction : si un plan de symétrie des charges passe par $M$, alors $\vec E(M)$ est contenu dans ce plan.`,
          String.raw`Variables : si la distribution est invariante par une translation le long d'un axe, le champ ne dépend pas de la coordonnée correspondante.`,
        ] },
      ] },
      { t: String.raw`Deux plans de symétrie passant par M : le champ est selon $\vec u_z$`, b: [
        { p: String.raw`Prends un point $M$ quelconque. Le plan $(M, \vec u_x, \vec u_z)$ est vertical. La symétrie par rapport à ce plan change $y$ en $-y$. La couche, illimitée en $y$ et de charge uniforme, se superpose à elle-même : c'est un plan de symétrie des charges. Même raisonnement pour le plan $(M, \vec u_y, \vec u_z)$, qui change $x$ en $-x$.` },
        { svg: svgSymE, cap: String.raw`Deux éléments de charge $P$ et $P'$ symétriques par rapport au plan $(M, \vec u_x, \vec u_z)$ : leurs champs en $M$ ont des composantes horizontales opposées. Il ne reste que la composante selon $\vec u_z$.` },
        { p: String.raw`$\vec E(M)$ est dans le premier plan : pas de composante selon $\vec u_y$. Il est dans le second : pas de composante selon $\vec u_x$. Il est donc sur leur droite d'intersection, la verticale passant par $M$.` },
        { warn: String.raw`Les plans doivent passer par $M$. Un plan de symétrie qui ne contient pas $M$ ne dit rien sur la direction du champ en $M$.` },
      ] },
      { t: String.raw`Invariances : le champ ne dépend que de $z$`, b: [
        { p: String.raw`Si tu déplaces toute la couche de n'importe quelle longueur selon $x$ ou selon $y$, tu retrouves exactement la même couche (elle est illimitée et uniforme). Le champ ne peut donc dépendre ni de $x$ ni de $y$. En revanche, déplacer la couche selon $z$ la change : la dépendance en $z$ reste.` },
        { f: String.raw`\vec E(M) = E(z)\,\vec u_z`, n: String.raw`$E(z)$ est une valeur algébrique : positive si le champ pointe vers le haut.` },
      ] },
      { t: String.raw`Le plan $z = 0$ : champ nul dessus, et $E$ impaire`, b: [
        { p: String.raw`Le plan $z = 0$ coupe la couche en deux moitiés identiques : c'est un troisième plan de symétrie des charges. Pour un point $M$ de ce plan, $\vec E$ doit être contenu dans le plan (donc horizontal) et porté par $\vec u_z$ (donc vertical). Le seul vecteur à la fois horizontal et vertical est le vecteur nul.` },
        { svg: svgPlanZ0, cap: String.raw`Le champ en $M'$ est l'image dans un miroir (le plan $z = 0$) du champ en $M$ : un vecteur vertical vers le haut devient un vecteur vertical vers le bas.` },
        { p: String.raw`Pour un point $M$ hors du plan, de cote $z$, son symétrique $M'$ a la cote $-z$. Le champ en $M'$ est le symétrique du champ en $M$ : la composante perpendiculaire au plan change de signe.` },
        { f: String.raw`E(0) = 0 \qquad\text{et}\qquad E(-z) = -E(z)`, n: String.raw`Contrôle physique : avec $\rho \gt 0$ le champ fuit les charges. Il part vers le haut au-dessus du centre et vers le bas au-dessous.` },
      ] },
    ],

    '0.1': [
      { t: String.raw`L'outil : le théorème de Gauss, et pourquoi il suffit ici`, b: [
        { f: String.raw`\oiint_{S} \vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0}`, n: String.raw`$S$ est une surface fermée, $d\vec S$ pointe vers l'extérieur, $Q_{\text{int}}$ est la charge contenue dans $S$.` },
        { p: String.raw`On sait déjà que $\vec E = E(z)\,\vec u_z$ avec $E$ impaire. Il reste une seule inconnue, la fonction $E(z)$. Il suffit de trouver une surface fermée dont les morceaux sont soit perpendiculaires à $\vec u_z$ (le flux y vaut $E$ fois l'aire), soit parallèles à $\vec u_z$ (le flux y est nul).` },
      ] },
      { t: String.raw`Choisir la surface : un cylindre à cheval sur le plan $z = 0$`, b: [
        { p: String.raw`On prend un cylindre d'axe parallèle à $(Oz)$, de section $S$ quelconque, fermé par deux bases horizontales aux cotes $+z$ et $-z$, avec $z \gt 0$. Il est symétrique par rapport au plan $z = 0$ : c'est ce qui permet d'utiliser $E(-z) = -E(z)$.` },
        { svg: svgGauss, cap: String.raw`Coupe des deux cylindres de Gauss (un par zone). En jaune la surface et ses normales sortantes $d\vec S$, en blanc le champ. La partie hachurée est la partie du cylindre qui contient de la charge.` },
      ] },
      { t: String.raw`Le flux, morceau par morceau`, b: [
        { list: [
          String.raw`Surface latérale : $d\vec S$ est horizontal, $\vec E$ est vertical. Le produit scalaire est nul, le flux aussi.`,
          String.raw`Base du haut (cote $+z$) : $d\vec S = dS\,\vec u_z$ et $\vec E = E(z)\,\vec u_z$. Le flux vaut $E(z)\,S$, car $E(z)$ a la même valeur sur toute la base.`,
          String.raw`Base du bas (cote $-z$) : la normale sortante est $-\vec u_z$, donc $d\vec S = -dS\,\vec u_z$. Le champ vaut $E(-z)\,\vec u_z = -E(z)\,\vec u_z$. Le produit scalaire donne $(-E(z))\times(-dS) = +E(z)\,dS$. Le flux vaut encore $E(z)\,S$.`,
        ] },
        { f: String.raw`\oiint \vec E\cdot d\vec S = 0 + E(z)\,S + E(z)\,S = 2\,E(z)\,S` },
        { warn: String.raw`Les deux signes moins de la base du bas se compensent. Si tu oublies l'un des deux, tu trouves un flux total nul et tu ne peux plus rien conclure.` },
      ] },
      { t: String.raw`Dans la couche ($0 \lt z \lt a$) : toute la hauteur du cylindre est chargée`, b: [
        { p: String.raw`Le cylindre a pour hauteur $2z$ et pour section $S$, donc pour volume $2z\,S$. Il est entièrement dans la matière chargée, de densité uniforme $\rho$ :` },
        { f: String.raw`Q_{\text{int}} = \rho\times\text{volume} = \rho\times 2z\,S` },
        { p: String.raw`On écrit le théorème de Gauss, puis on divise les deux membres par $2S$ :` },
        { f: String.raw`2\,E(z)\,S = \frac{2\,\rho\,z\,S}{\varepsilon_0} \quad\Longrightarrow\quad E(z) = \frac{\rho\,z}{\varepsilon_0} \quad\Longrightarrow\quad \vec E = \frac{\rho\,z}{\varepsilon_0}\,\vec u_z \quad (|z| \lt a)`, n: String.raw`La section $S$ a disparu : elle était arbitraire, c'est normal. La formule est impaire en $z$, elle vaut donc aussi pour $z$ négatif.` },
      ] },
      { t: String.raw`Hors de la couche ($z \gt a$) : la charge intérieure ne grandit plus`, b: [
        { p: String.raw`Le flux s'écrit toujours $2\,E(z)\,S$. Mais le cylindre dépasse maintenant de la couche. Il ne contient de la charge qu'entre $-a$ et $+a$, sur une hauteur $2a$ (partie hachurée du schéma) :` },
        { f: String.raw`Q_{\text{int}} = \rho\times 2a\,S \quad\Longrightarrow\quad 2\,E(z)\,S = \frac{2\,\rho\,a\,S}{\varepsilon_0} \quad\Longrightarrow\quad E(z) = \frac{\rho\,a}{\varepsilon_0}` },
        { p: String.raw`Pour le dessous, on utilise $E(-z) = -E(z)$ :` },
        { f: String.raw`\vec E = +\frac{\rho\,a}{\varepsilon_0}\,\vec u_z \ \ (z \gt a) \qquad\qquad \vec E = -\frac{\rho\,a}{\varepsilon_0}\,\vec u_z \ \ (z \lt -a)` },
        { warn: String.raw`L'erreur classique est de garder $Q_{\text{int}} = 2\rho z S$ à l'extérieur. Au-delà de $z = a$ il n'y a plus de charge : $Q_{\text{int}}$ reste bloquée à $2\rho a S$.` },
      ] },
      { t: String.raw`Application numérique sans calculatrice`, b: [
        { p: String.raw`Diviser par $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}$ revient à multiplier par $36\pi\cdot 10^{9}$. On convertit $a = 2\ \mathrm{mm} = 2\cdot 10^{-3}\ \mathrm{m}$, puis on sépare les nombres et les puissances de dix :` },
        { f: String.raw`E_{\text{ext}} = \frac{\rho\,a}{\varepsilon_0} = \underbrace{5\times 2\times 36\pi}_{360\pi}\times\underbrace{10^{-6}\times 10^{-3}\times 10^{9}}_{10^{0}} = 360\pi\ \mathrm{V\cdot m^{-1}}` },
        { f: String.raw`360\times 3{,}14 = 1080 + 50{,}4 = 1130{,}4 \quad\Longrightarrow\quad E_{\text{ext}} \approx 1{,}13\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}`, n: String.raw`On a écrit $360\times 3{,}14 = 360\times 3 + 360\times 0{,}14$.` },
      ] },
      { t: String.raw`Contrôles : continuité et allure du champ`, b: [
        { p: String.raw`En $z = a$, la formule intérieure donne $\dfrac{\rho\,a}{\varepsilon_0}$, la même valeur que la formule extérieure. Le champ est continu, comme il doit l'être quand il n'y a pas de charge surfacique. Unité : $\rho\,a$ est en $\mathrm{C\cdot m^{-2}}$, et divisé par $\varepsilon_0$ cela donne bien des $\mathrm{V\cdot m^{-1}}$ (comme $\frac{\sigma}{\varepsilon_0}$).` },
        { svg: svgProfilE, cap: String.raw`Profil de $E(z)$ : nul au centre, linéaire dans la couche, uniforme et de signes opposés de part et d'autre.` },
      ] },
    ],

    '0.2': [
      { t: String.raw`Le lien entre champ et potentiel quand tout ne dépend que de $z$`, b: [
        { p: String.raw`Rappel du cours : $\vec E = -\overrightarrow{\text{grad}}\,V$, ou encore $dV = -\vec E\cdot d\vec l$. Ici $V$ ne dépend que de $z$, donc le gradient n'a qu'une composante, $\dfrac{dV}{dz}$, selon $\vec u_z$ :` },
        { f: String.raw`E(z) = -\frac{dV}{dz} \quad\Longleftrightarrow\quad \frac{dV}{dz} = -E(z)` },
        { p: String.raw`Trouver $V$, c'est donc chercher une primitive de $-E(z)$, zone par zone. La constante de chaque zone est fixée par $V(0) = 0$, puis par la continuité du potentiel.` },
      ] },
      { t: String.raw`Dans la couche : une primitive et la condition $V(0) = 0$`, b: [
        { f: String.raw`\frac{dV}{dz} = -\frac{\rho\,z}{\varepsilon_0} \quad\Longrightarrow\quad V(z) = -\frac{\rho}{\varepsilon_0}\times\frac{z^2}{2} + K`, n: String.raw`Une primitive de $z$ est $\frac{z^2}{2}$.` },
        { p: String.raw`En $z = 0$ : $V(0) = 0 + K$. Or on a choisi $V(0) = 0$, donc $K = 0$.` },
        { f: String.raw`V(z) = -\frac{\rho\,z^2}{2\,\varepsilon_0} \quad (|z| \le a)` },
      ] },
      { t: String.raw`Valeur de $V(a)$, en réutilisant $E_{\text{ext}}$`, b: [
        { p: String.raw`On remplace $z$ par $a$. Pour éviter de tout recalculer, on fait apparaître $E_{\text{ext}} = \dfrac{\rho\,a}{\varepsilon_0} = 360\pi\ \mathrm{V\cdot m^{-1}}$ :` },
        { f: String.raw`V(a) = -\frac{\rho\,a^2}{2\,\varepsilon_0} = -\frac{\rho\,a}{\varepsilon_0}\times\frac{a}{2} = -E_{\text{ext}}\times\frac{a}{2} = -360\pi\times 10^{-3} = -0{,}36\,\pi\ \mathrm{V}`, n: String.raw`$\frac{a}{2} = 1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$.` },
        { f: String.raw`0{,}36\times 3{,}14 \approx 1{,}13 \quad\Longrightarrow\quad V(a) \approx -1{,}13\ \mathrm{V}` },
      ] },
      { t: String.raw`Au-dessus de la couche : une droite raccordée en $z = a$`, b: [
        { p: String.raw`Pour $z \gt a$ le champ est constant, donc $\dfrac{dV}{dz} = -\dfrac{\rho\,a}{\varepsilon_0}$ est constant : $V$ est une fonction affine. On intègre de $a$ à $z$, en partant de la valeur $V(a)$ (le potentiel est continu) :` },
        { f: String.raw`V(z) = V(a) - \frac{\rho\,a}{\varepsilon_0}\,(z - a)` },
        { p: String.raw`On remplace $V(a)$ et on développe :` },
        { f: String.raw`V(z) = -\frac{\rho\,a^2}{2\,\varepsilon_0} - \frac{\rho\,a\,z}{\varepsilon_0} + \frac{\rho\,a^2}{\varepsilon_0} = \frac{\rho\,a^2}{2\,\varepsilon_0} - \frac{\rho\,a\,z}{\varepsilon_0}`, n: String.raw`$-\frac12 + 1 = +\frac12$ pour les termes en $a^2$.` },
        { p: String.raw`On met $-\dfrac{\rho\,a}{2\,\varepsilon_0}$ en facteur :` },
        { f: String.raw`V(z) = -\frac{\rho\,a}{2\,\varepsilon_0}\,(2z - a) \quad (z \ge a)`, n: String.raw`Contrôle : en $z = a$ la parenthèse vaut $a$ et on retrouve $-\frac{\rho a^2}{2\varepsilon_0}$.` },
      ] },
      { t: String.raw`Peut-on prendre $V = 0$ à l'infini ?`, b: [
        { p: String.raw`Quand $z$ devient très grand, $(2z - a)$ devient très grand : $V$ tend vers $-\infty$. Le potentiel n'a pas de limite finie à l'infini, on ne peut donc pas lui imposer d'y valoir zéro. C'est toujours ce qui arrive quand les charges s'étendent elles-mêmes jusqu'à l'infini (fil, cylindre, plan infinis). On fixe alors la référence ailleurs, ici dans le plan $z = 0$.` },
        { svg: svgProfilV, cap: String.raw`Profil de $V(z)$. Par symétrie $V(-z) = V(z)$ : une parabole dans la couche, deux demi-droites à l'extérieur.` },
        { warn: String.raw`Au centre le champ est nul et le potentiel est maximal. Champ nul veut dire tangente horizontale pour $V$, pas $V = 0$.` },
      ] },
    ],

    '0.3': [
      { t: String.raw`Compter la charge portée par une colonne de couche`, b: [
        { p: String.raw`Découpe par la pensée une colonne verticale de section $S$ qui traverse toute la couche, de $z = -a$ à $z = +a$. Sa hauteur est $2a$, son volume $2a\,S$, sa charge $\rho\times 2a\,S$. De très loin, on ne voit plus l'épaisseur : cette charge semble posée sur la surface $S$ d'un plan.` },
        { f: String.raw`\sigma = \frac{\text{charge}}{\text{surface}} = \frac{\rho\times 2a\,S}{S} = 2\,\rho\,a` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { f: String.raw`\sigma = 2\times 5\cdot 10^{-6}\times 2\cdot 10^{-3} = \underbrace{2\times 5\times 2}_{20}\times 10^{-9} = 2\cdot 10^{-8}\ \mathrm{C\cdot m^{-2}}`, n: String.raw`Unité : des $\mathrm{C\cdot m^{-3}}$ multipliés par des mètres donnent bien des $\mathrm{C\cdot m^{-2}}$.` },
      ] },
      { t: String.raw`Réécrire le champ extérieur avec $\sigma$`, b: [
        { p: String.raw`De $\sigma = 2\rho a$ on tire $\rho\,a = \dfrac{\sigma}{2}$. On remplace dans le champ extérieur :` },
        { f: String.raw`E_{\text{ext}} = \frac{\rho\,a}{\varepsilon_0} = \frac{\sigma}{2\,\varepsilon_0}` },
        { p: String.raw`C'est le champ du plan infini uniformément chargé du cours : uniforme, perpendiculaire au plan, de sens opposés des deux côtés. Pour le plan, le champ saute brutalement de $-\frac{\sigma}{2\varepsilon_0}$ à $+\frac{\sigma}{2\varepsilon_0}$ à la traversée. Pour la couche épaisse, ce saut est étalé en une rampe linéaire entre $-a$ et $+a$ (revois le profil de $E(z)$ de la question 2).` },
      ] },
    ],

    '0.4': [
      { t: String.raw`Ce qui change par rapport à la partie A`, b: [
        { p: String.raw`La source est maintenant un courant, et on cherche $\vec B$. La démarche est la même (plans de symétrie passant par $M$, puis invariances), mais la règle de direction est inversée par rapport à $\vec E$ :` },
        { list: [
          String.raw`plan de symétrie des courants passant par $M$ : $\vec B(M)$ est orthogonal à ce plan ;`,
          String.raw`plan d'antisymétrie des courants passant par $M$ : $\vec B(M)$ est contenu dans ce plan.`,
        ] },
        { p: String.raw`Pour décider si un plan est de symétrie, regarde ce que devient le vecteur $\vec j$ dans le miroir : s'il est inchangé, c'est un plan de symétrie ; s'il est retourné, c'est un plan d'antisymétrie.` },
      ] },
      { t: String.raw`Le plan $(M, \vec u_x, \vec u_z)$ est un plan de symétrie : $\vec B$ est selon $\vec u_y$`, b: [
        { p: String.raw`Ce plan contient la direction $\vec u_x$ des courants. La symétrie par rapport à lui change $y$ en $-y$. La couche se superpose à elle-même, et le vecteur $\vec j = j\,\vec u_x$, parallèle au miroir, n'est pas modifié. C'est donc un plan de symétrie des courants, et $\vec B(M)$ lui est orthogonal. La seule direction orthogonale au plan $(\vec u_x, \vec u_z)$ est $\vec u_y$.` },
        { svg: svgSymB, cap: String.raw`Deux fils de courant $P$ et $P'$ symétriques, courant vers toi. Chacun crée en $M$ un champ qui tourne autour de lui (main droite). Les composantes verticales s'annulent, il reste une composante horizontale, selon $\vec u_y$.` },
        { p: String.raw`Le schéma montre pourquoi la règle est « orthogonal » : chaque fil crée un champ qui tourne autour de lui, et les deux contributions symétriques ne gardent que leur partie perpendiculaire au plan.` },
      ] },
      { t: String.raw`Invariances : $B$ ne dépend que de $z$`, b: [
        { p: String.raw`Comme dans la partie A, la couche et son courant uniforme sont inchangés par toute translation selon $x$ ou selon $y$. La norme ne dépend donc ni de $x$ ni de $y$.` },
        { f: String.raw`\vec B(M) = B(z)\,\vec u_y`, n: String.raw`$B(z)$ est algébrique : son signe dira si le champ pointe vers $+\vec u_y$ ou $-\vec u_y$.` },
      ] },
      { t: String.raw`Le plan $z = 0$ : champ nul dessus, et $B$ impaire`, b: [
        { p: String.raw`Le plan $z = 0$ contient lui aussi $\vec u_x$. La symétrie $z \to -z$ échange les deux moitiés de la couche et ne modifie pas $\vec j$ : c'est encore un plan de symétrie des courants.` },
        { p: String.raw`Pour un point $M$ de ce plan : $\vec B$ doit lui être orthogonal, donc porté par $\vec u_z$. Mais on vient de montrer qu'il est porté par $\vec u_y$. Un vecteur porté à la fois par $\vec u_y$ et par $\vec u_z$ est nul.` },
        { svg: svgBz0, cap: String.raw`Le fil central seul : sa ligne de champ tourne dans le sens direct autour de $+\vec u_x$. Elle va vers $-\vec u_y$ au-dessus et vers $+\vec u_y$ au-dessous. Tous les fils de la couche donnent ce même renversement entre le dessus et le dessous.` },
        { f: String.raw`B(0) = 0 \qquad\text{et}\qquad B(-z) = -B(z)`, n: String.raw`De part et d'autre d'un plan de symétrie des courants, la composante de $\vec B$ parallèle au plan change de signe.` },
      ] },
      { t: String.raw`Contrôle par un plan d'antisymétrie, et comparaison avec $\vec E$`, b: [
        { p: String.raw`Le plan $(M, \vec u_y, \vec u_z)$ est perpendiculaire aux courants. La symétrie $x \to -x$ retourne $\vec j$ : c'est un plan d'antisymétrie. $\vec B$ doit être contenu dans ce plan, ce qui est bien le cas d'un vecteur selon $\vec u_y$.` },
        { warn: String.raw`Les plans $(M, \vec u_x, \vec u_z)$ et $z = 0$ sont des plans de symétrie dans les deux parties. Mais $\vec E$ est contenu dans un plan de symétrie des charges, alors que $\vec B$ est orthogonal à un plan de symétrie des courants. Résultat : $\vec E$ selon $\vec u_z$, $\vec B$ selon $\vec u_y$. Ne recopie pas les règles de $\vec E$ pour $\vec B$.` },
      ] },
    ],

    '0.5': [
      { t: String.raw`L'outil : le théorème d'Ampère, et le contour qui va avec`, b: [
        { f: String.raw`\oint_{\mathcal C} \vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}`, n: String.raw`$\mathcal C$ est un contour fermé orienté. $I_{\text{enlacé}}$ est la somme algébrique des courants qui traversent la surface délimitée par $\mathcal C$.` },
        { p: String.raw`On sait que $\vec B = B(z)\,\vec u_y$. Il faut un contour dont les côtés sont soit parallèles à $\vec u_y$ (la circulation y vaut $B$ fois la longueur), soit perpendiculaires à $\vec u_y$ (circulation nulle). C'est un rectangle dans un plan $x = \text{cste}$, comme pour le solénoïde du TD5. Et pour que le courant $\vec j$, selon $\vec u_x$, traverse bien le rectangle, il faut que celui-ci soit perpendiculaire à $\vec u_x$ : c'est le cas.` },
      ] },
      { t: String.raw`Placer et orienter le rectangle $ABCD$`, b: [
        { list: [
          String.raw`$AB$ : dans le plan $z = 0$, de longueur $L$, parcouru dans le sens de $+\vec u_y$. On le met là parce que le champ y est nul.`,
          String.raw`$BC$ : monte selon $+\vec u_z$ jusqu'à la cote $z$.`,
          String.raw`$CD$ : à la cote $z$, parcouru dans le sens de $-\vec u_y$.`,
          String.raw`$DA$ : redescend selon $-\vec u_z$.`,
        ] },
        { svg: svgAmpere, cap: String.raw`Les deux contours d'Ampère (un par zone), dans le plan de la feuille. Le sens de parcours $A \to B \to C \to D$ est le sens direct vu depuis $+x$. La zone hachurée est la partie du rectangle traversée par du courant.` },
        { p: String.raw`Orientation de la surface : enroule les doigts de la main droite dans le sens de parcours, le pouce donne la normale. Ici le pouce pointe vers toi, soit $+\vec u_x$. Un courant qui va vers $+\vec u_x$ sera donc compté positivement.` },
      ] },
      { t: String.raw`La circulation, côté par côté`, b: [
        { list: [
          String.raw`$AB$ ($z = 0$) : $B(0) = 0$, circulation nulle.`,
          String.raw`$BC$ et $DA$ : $d\vec l$ est selon $\pm\vec u_z$ et $\vec B$ selon $\vec u_y$. Ils sont perpendiculaires, circulation nulle.`,
          String.raw`$CD$ (cote $z$) : $d\vec l = -dl\,\vec u_y$ et $\vec B = B(z)\,\vec u_y$, donc $\vec B\cdot d\vec l = -B(z)\,dl$. Comme $B(z)$ est le même tout le long du côté, la circulation vaut $-B(z)\,L$.`,
        ] },
        { f: String.raw`\oint \vec B\cdot d\vec l = 0 + 0 - B(z)\,L + 0 = -B(z)\,L` },
        { p: String.raw`Le signe moins ne dit encore rien du sens du champ : $B(z)$ est une inconnue algébrique. Il vient seulement du fait qu'on parcourt $CD$ à l'envers de $\vec u_y$.` },
      ] },
      { t: String.raw`Dans la couche ($0 \lt z \lt a$) : courant enlacé $j\,L\,z$`, b: [
        { p: String.raw`Le rectangle, de côtés $L$ et $z$, est entièrement dans le conducteur. Avec $\vec j$ uniforme et perpendiculaire au rectangle, le courant qui le traverse vaut $j$ fois son aire. Il va vers $+\vec u_x$, comme la normale : il est compté positivement.` },
        { f: String.raw`I_{\text{enlacé}} = +\,j\times L\,z` },
        { f: String.raw`-B(z)\,L = \mu_0\,j\,L\,z \quad\Longrightarrow\quad B(z) = -\mu_0\,j\,z \quad\Longrightarrow\quad \vec B = -\mu_0\,j\,z\,\vec u_y \quad (|z| \lt a)`, n: String.raw`On a divisé par $-L$. La longueur $L$, arbitraire, disparaît. La formule est impaire : elle vaut aussi pour $z$ négatif.` },
      ] },
      { t: String.raw`Hors de la couche ($z \gt a$), puis sous la couche`, b: [
        { p: String.raw`La circulation s'écrit toujours $-B(z)\,L$. Le rectangle dépasse maintenant de la couche : le courant ne traverse que sa partie comprise entre $z = 0$ et $z = a$ (partie hachurée), d'aire $L\,a$.` },
        { f: String.raw`I_{\text{enlacé}} = j\,L\,a \quad\Longrightarrow\quad -B(z)\,L = \mu_0\,j\,L\,a \quad\Longrightarrow\quad \vec B = -\mu_0\,j\,a\,\vec u_y \quad (z \gt a)` },
        { p: String.raw`Pour $z \lt -a$, pas besoin d'un nouveau contour : $B(-z) = -B(z)$.` },
        { f: String.raw`\vec B = +\mu_0\,j\,a\,\vec u_y \quad (z \lt -a)` },
        { warn: String.raw`Le sens de parcours et le signe du courant sont liés par la main droite. Si tu parcours le rectangle dans l'autre sens, la circulation devient $+B(z)\,L$ mais le courant enlacé devient négatif : même résultat. Ce qui est faux, c'est de choisir les deux signes indépendamment.` },
      ] },
      { t: String.raw`Application numérique sans calculatrice`, b: [
        { f: String.raw`B_{\text{ext}} = \mu_0\,j\,a = \underbrace{4\pi\times 5\times 2}_{40\pi}\times\underbrace{10^{-7}\times 10^{6}\times 10^{-3}}_{10^{-4}} = 40\pi\cdot 10^{-4} = 4\pi\cdot 10^{-3}\ \mathrm{T}` },
        { f: String.raw`4\times 3{,}14 = 12{,}56 \quad\Longrightarrow\quad B_{\text{ext}} \approx 12{,}6\cdot 10^{-3}\ \mathrm{T} = 1{,}26\cdot 10^{-2}\ \mathrm{T}` },
      ] },
      { t: String.raw`Contrôle du sens, et comparaison des deux profils`, b: [
        { p: String.raw`Place-toi au-dessus de la couche. Tous les courants sont sous toi et vont vers $+\vec u_x$. Main droite : pouce selon $+\vec u_x$, les doigts tournent dans le sens direct autour du courant. Au-dessus d'un fil ils pointent vers $-\vec u_y$ (revois le schéma du fil central à la question 5). C'est bien le signe trouvé.` },
        { p: String.raw`Continuité en $z = a$ : la formule intérieure donne $-\mu_0\,j\,a$, comme la formule extérieure. Pas de saut, car il n'y a pas de courant surfacique.` },
        { list: [
          String.raw`$E(z)$ : nul au centre, $\frac{\rho z}{\varepsilon_0}$ dans la couche, $\pm\frac{\rho a}{\varepsilon_0}$ dehors.`,
          String.raw`$B(z)$ : nul au centre, $-\mu_0 j z$ dans la couche, $\mp\mu_0 j a$ dehors.`,
        ] },
        { p: String.raw`Même forme pour les deux (le profil de $E$ dessiné à la question 2, à un signe près pour $B$). Seule la direction diffère : $\vec E$ est perpendiculaire à la couche, $\vec B$ est parallèle à la couche et perpendiculaire aux courants.` },
      ] },
    ],

    // ====================================================================== Exercice 2
    '1.0': [
      { t: String.raw`La stratégie : additionner les potentiels de couronnes`, b: [
        { p: String.raw`On ne peut pas utiliser le théorème de Gauss : le disque n'a pas assez de symétries pour qu'une surface simple donne le flux. On revient donc au calcul direct. Et on calcule le potentiel plutôt que le champ, car $V$ est un nombre : on additionne des scalaires, sans se soucier de directions.` },
        { f: String.raw`dV(M) = \frac{dq}{4\pi\varepsilon_0\,PM}`, n: String.raw`Potentiel créé en $M$ par une charge $dq$ placée en $P$, avec $V = 0$ à l'infini.` },
        { p: String.raw`L'astuce est de découper le disque en morceaux dont tous les points sont à la même distance de $M$. Comme $M$ est sur l'axe, ces morceaux sont des couronnes de centre $O$.` },
      ] },
      { t: String.raw`La charge $dq$ d'une couronne`, b: [
        { p: String.raw`La couronne est la bande comprise entre les cercles de rayons $r$ et $r + dr$. Comme $dr$ est infiniment petit, on peut la dérouler en un rectangle de longueur $2\pi r$ (le périmètre) et de largeur $dr$.` },
        { svg: svgCouronne, cap: String.raw`La couronne déroulée : un rectangle très fin, de longueur $2\pi r$ et de largeur $dr$.` },
        { f: String.raw`dS = 2\pi r\,dr \quad\Longrightarrow\quad dq = \sigma\,dS = \sigma\,2\pi r\,dr` },
        { warn: String.raw`$\pi r^2$ est l'aire du disque entier de rayon $r$, pas celle de la couronne. Contrôle : la dérivée de $\pi r^2$ par rapport à $r$ est $2\pi r$, donc $d(\pi r^2) = 2\pi r\,dr$.` },
      ] },
      { t: String.raw`La distance de la couronne au point $M$`, b: [
        { p: String.raw`Prends un point $P$ de la couronne. Le triangle $OPM$ est rectangle en $O$, puisque l'axe est perpendiculaire au disque. Ses côtés de l'angle droit sont $OP = r$ et $OM = z$.` },
        { svg: svgTriangle, cap: String.raw`Le triangle $OPM$, rectangle en $O$. La distance $PM$ ne dépend pas de la position de $P$ sur la couronne.` },
        { f: String.raw`PM = \sqrt{OP^2 + OM^2} = \sqrt{r^2 + z^2}` },
      ] },
      { t: String.raw`Le potentiel $dV$ de la couronne, simplifié`, b: [
        { p: String.raw`Toute la charge $dq$ est à la même distance de $M$. On remplace $dq$ et $PM$ :` },
        { f: String.raw`dV = \frac{\sigma\,2\pi r\,dr}{4\pi\varepsilon_0\,\sqrt{r^2 + z^2}}` },
        { p: String.raw`On simplifie $\dfrac{2\pi}{4\pi} = \dfrac{1}{2}$ :` },
        { f: String.raw`dV = \frac{\sigma}{2\,\varepsilon_0}\,\frac{r\,dr}{\sqrt{r^2 + z^2}}` },
      ] },
      { t: String.raw`L'intégration sur $r$, de $0$ à $R$`, b: [
        { p: String.raw`On additionne toutes les couronnes, de la plus petite ($r = 0$) à la plus grande ($r = R$). Pendant cette intégration, $z$ est une constante. Il faut une primitive de $\dfrac{r}{\sqrt{r^2 + z^2}}$. On dérive $\sqrt{r^2 + z^2}$ par rapport à $r$ pour voir :` },
        { f: String.raw`\frac{d}{dr}\sqrt{r^2 + z^2} = \frac{2r}{2\sqrt{r^2 + z^2}} = \frac{r}{\sqrt{r^2 + z^2}}`, n: String.raw`Dérivée de $\sqrt{u}$ : $\frac{u'}{2\sqrt{u}}$, avec $u = r^2 + z^2$ et $u' = 2r$.` },
        { p: String.raw`C'est exactement la fonction à intégrer. Donc :` },
        { f: String.raw`V(z) = \frac{\sigma}{2\,\varepsilon_0}\int_0^R \frac{r\,dr}{\sqrt{r^2 + z^2}} = \frac{\sigma}{2\,\varepsilon_0}\Big[\sqrt{r^2 + z^2}\Big]_0^R = \frac{\sigma}{2\,\varepsilon_0}\left(\sqrt{R^2 + z^2} - \sqrt{z^2}\right)` },
        { p: String.raw`Enfin $\sqrt{z^2} = |z|$, qui vaut $z$ ici puisque $z \gt 0$ :` },
        { f: String.raw`V(z) = \frac{\sigma}{2\,\varepsilon_0}\left(\sqrt{R^2 + z^2} - z\right) \quad (z \gt 0)` },
      ] },
      { t: String.raw`Contrôle : très loin, le disque doit ressembler à une charge ponctuelle`, b: [
        { p: String.raw`On multiplie et on divise la parenthèse par la quantité conjuguée $\sqrt{R^2 + z^2} + z$ :` },
        { f: String.raw`\sqrt{R^2 + z^2} - z = \frac{(R^2 + z^2) - z^2}{\sqrt{R^2 + z^2} + z} = \frac{R^2}{\sqrt{R^2 + z^2} + z}` },
        { p: String.raw`Quand $z$ est très grand devant $R$, le dénominateur vaut à peu près $z + z = 2z$. Alors :` },
        { f: String.raw`V(z) \approx \frac{\sigma}{2\,\varepsilon_0}\times\frac{R^2}{2z} = \frac{\sigma\,\pi R^2}{4\pi\varepsilon_0\,z} = \frac{Q}{4\pi\varepsilon_0\,z}`, n: String.raw`$Q = \sigma\,\pi R^2$ est la charge totale du disque : on retrouve le potentiel d'une charge ponctuelle. Le résultat est aussi positif et décroissant, comme attendu pour $\sigma \gt 0$.` },
      ] },
    ],

    '1.1': [
      { t: String.raw`Symétries : sur l'axe, le champ est selon $\vec u_z$`, b: [
        { p: String.raw`Prends n'importe quel plan qui contient l'axe $(Oz)$. Il coupe le disque en deux moitiés identiques : c'est un plan de symétrie des charges, et il passe par $M$. Donc $\vec E(M)$ est contenu dans ce plan. Comme c'est vrai pour tous les plans contenant l'axe, $\vec E(M)$ est sur leur intersection commune : l'axe lui-même.` },
        { svg: svgSymDisque, cap: String.raw`Deux éléments symétriques $P$ et $P'$ : les composantes horizontales de leurs champs en $M$ se compensent, les composantes selon $\vec u_z$ s'ajoutent.` },
        { f: String.raw`\vec E(M) = E_z(z)\,\vec u_z \quad \text{(pour } M \text{ sur l'axe)}` },
      ] },
      { t: String.raw`Passer du potentiel au champ`, b: [
        { p: String.raw`Rappel : $\vec E = -\overrightarrow{\text{grad}}\,V$. La composante selon $\vec u_z$ du gradient est $\dfrac{\partial V}{\partial z}$. Donc $E_z = -\dfrac{dV}{dz}$, où l'on dérive l'expression $V(z)$ trouvée sur l'axe.` },
        { warn: String.raw`Tu ne connais $V$ que sur l'axe : tu ne peux pas calculer ses dérivées par rapport à $r$ ou $\theta$, donc pas les autres composantes. C'est l'étape de symétrie qui garantit qu'elles sont nulles. Elle n'est pas facultative.` },
      ] },
      { t: String.raw`La dérivation, terme par terme`, b: [
        { p: String.raw`Cette fois on dérive par rapport à $z$, et $R$ est une constante. Même règle que tout à l'heure, avec $u = R^2 + z^2$ et $u' = 2z$ :` },
        { f: String.raw`\frac{d}{dz}\sqrt{R^2 + z^2} = \frac{2z}{2\sqrt{R^2 + z^2}} = \frac{z}{\sqrt{R^2 + z^2}} \qquad\qquad \frac{d}{dz}(z) = 1` },
        { f: String.raw`\frac{dV}{dz} = \frac{\sigma}{2\,\varepsilon_0}\left(\frac{z}{\sqrt{R^2 + z^2}} - 1\right)` },
        { p: String.raw`On change le signe, ce qui échange les deux termes de la parenthèse :` },
        { f: String.raw`\vec E(M) = -\frac{dV}{dz}\,\vec u_z = \frac{\sigma}{2\,\varepsilon_0}\left(1 - \frac{z}{\sqrt{R^2 + z^2}}\right)\vec u_z \quad (z \gt 0)` },
      ] },
      { t: String.raw`Contrôle du signe et du comportement au loin`, b: [
        { p: String.raw`$\sqrt{R^2 + z^2}$ est plus grand que $z$, donc $\dfrac{z}{\sqrt{R^2 + z^2}}$ est plus petit que $1$ : la parenthèse est positive. Avec $\sigma \gt 0$, le champ pointe vers $+\vec u_z$, il s'éloigne du disque. C'est le bon sens pour des charges positives.` },
        { p: String.raw`Quand $z$ devient très grand, $\dfrac{z}{\sqrt{R^2 + z^2}}$ tend vers $1$ et le champ tend vers zéro : normal, on s'éloigne des charges.` },
      ] },
      { t: String.raw`La limite $z \to 0^+$ : on retrouve le plan infini`, b: [
        { p: String.raw`Quand $z$ tend vers $0$, le numérateur $z$ tend vers $0$ et le dénominateur tend vers $\sqrt{R^2} = R$. La fraction tend vers $\dfrac{0}{R} = 0$ :` },
        { f: String.raw`\vec E \to \frac{\sigma}{2\,\varepsilon_0}\,(1 - 0)\,\vec u_z = \frac{\sigma}{2\,\varepsilon_0}\,\vec u_z` },
        { p: String.raw`C'est le champ du plan infini uniformément chargé. Collé contre le centre du disque, tu ne vois plus ses bords : il te paraît infini. Le champ ne s'annule donc pas au centre (alors que celui d'un anneau y est nul). Du côté $z \lt 0$, la symétrie par rapport au plan du disque donne $-\frac{\sigma}{2\varepsilon_0}\,\vec u_z$ : le champ saute de $\frac{\sigma}{\varepsilon_0}$ à la traversée de la surface chargée.` },
      ] },
    ],

    '1.2': [
      { t: String.raw`Calculer d'abord le facteur commun $\frac{\sigma}{2\varepsilon_0}$`, b: [
        { p: String.raw`Les deux potentiels ont le même facteur devant la parenthèse. On le calcule une fois. Diviser par $\varepsilon_0$, c'est multiplier par $36\pi\cdot 10^{9}$ :` },
        { f: String.raw`\frac{\sigma}{2\,\varepsilon_0} = \frac{5\cdot 10^{-8}\times 36\pi\cdot 10^{9}}{2} = 5\times 18\pi\times 10^{-8+9} = 90\pi\times 10 = 900\pi\ \mathrm{V\cdot m^{-1}}` },
      ] },
      { t: String.raw`Les deux parenthèses, puis les deux potentiels`, b: [
        { p: String.raw`Travaille en centimètres dans la parenthèse, puis convertis en mètres.` },
        { list: [
          String.raw`En $O$ ($z = 0$) : $\sqrt{R^2 + 0} - 0 = R = 3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$.`,
          String.raw`En $M_1$ ($z_1 = 4\ \mathrm{cm}$) : $\sqrt{3^2 + 4^2} - 4 = \sqrt{25} - 4 = 5 - 4 = 1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$. C'est le triangle 3, 4, 5.`,
        ] },
        { f: String.raw`V(O) = 900\pi\times 3\cdot 10^{-2} = 27\pi \approx 85\ \mathrm{V} \qquad\qquad V(M_1) = 900\pi\times 10^{-2} = 9\pi \approx 28\ \mathrm{V}`, n: String.raw`$27\times 3{,}14 = 84{,}78$ et $9\times 3{,}14 = 28{,}26$.` },
      ] },
      { t: String.raw`Dans quel sens part l'électron ?`, b: [
        { p: String.raw`Force sur une charge $q$ : $\vec f = q\,\vec E$. Pour l'électron $q = -e$, donc $\vec f = -e\,\vec E$ : la force est opposée au champ. Le champ pointe vers $+\vec u_z$ (il s'éloigne du disque), la force pointe vers $-\vec u_z$ : l'électron part vers le disque.` },
        { svg: svgElectron, cap: String.raw`Le champ s'éloigne du disque positif. L'électron, de charge négative, est tiré en sens inverse, vers $O$.` },
        { p: String.raw`Autre façon de le voir : le disque est positif, l'électron est négatif, ils s'attirent. Une charge négative va vers les potentiels croissants, ici de $9\pi$ vers $27\pi$ volts.` },
      ] },
      { t: String.raw`L'énergie cinétique à l'arrivée en $O$`, b: [
        { p: String.raw`La force électrostatique est conservative : l'énergie mécanique $E_c + q\,V$ se conserve entre $M_1$ et $O$. Au départ $E_c(M_1) = 0$ (lâché sans vitesse).` },
        { f: String.raw`E_c(O) + q\,V(O) = 0 + q\,V(M_1) \quad\Longrightarrow\quad E_c(O) = q\,\big(V(M_1) - V(O)\big)` },
        { p: String.raw`On remplace $q = -e$ : le signe moins retourne la différence.` },
        { f: String.raw`E_c(O) = -e\,\big(V(M_1) - V(O)\big) = e\,\big(V(O) - V(M_1)\big) = e\times(27\pi - 9\pi)\ \mathrm{V} = 18\pi\ \mathrm{eV}` },
        { f: String.raw`18\times 3{,}14 = 56{,}5 \quad\Longrightarrow\quad E_c(O) \approx 57\ \mathrm{eV}`, n: String.raw`Un électron qui franchit une différence de potentiel de $1\ \mathrm{V}$ gagne $1\ \mathrm{eV}$ : aucune conversion à faire.` },
        { p: String.raw`En joules : $57\times 1{,}6\cdot 10^{-19} \approx 91\cdot 10^{-19} \approx 9\cdot 10^{-18}\ \mathrm{J}$. Contrôle : l'énergie cinétique trouvée est positive, ce qui confirme le sens du mouvement.` },
      ] },
    ],

    '1.3': [
      { t: String.raw`L'outil : la loi de Biot et Savart, et ses trois ingrédients`, b: [
        { p: String.raw`On ne peut pas utiliser le théorème d'Ampère : il n'existe pas de contour simple sur lequel $B$ serait constant pour une spire. On additionne donc les champs créés par chaque petit morceau de fil.` },
        { f: String.raw`d\vec B(O) = \frac{\mu_0\,I}{4\pi}\,\frac{d\vec l\wedge\vec u_{PO}}{PO^2}`, n: String.raw`$d\vec l$ : petit morceau de fil en $P$, orienté dans le sens du courant. $\vec u_{PO}$ : vecteur unitaire qui va de la source $P$ vers le point $O$ où l'on calcule le champ.` },
        { p: String.raw`Il faut donc écrire trois choses en coordonnées cylindriques : $d\vec l$, $\vec u_{PO}$ et la distance $PO$.` },
      ] },
      { t: String.raw`Écrire $d\vec l$, $\vec u_{PO}$ et $PO$ sur un schéma`, b: [
        { svg: svgSpire, cap: String.raw`La spire vue de dessus. En $P$ : l'élément $d\vec l$ est tangent au cercle, le vecteur qui va vers $O$ est $-\vec u_r$.` },
        { list: [
          String.raw`$d\vec l$ : quand $\theta$ augmente de $d\theta$, le point $P$ avance d'un arc de longueur $r\,d\theta$ le long du cercle, dans la direction $\vec u_\theta$. Le courant va dans ce sens : $d\vec l = r\,d\theta\,\vec u_\theta$.`,
          String.raw`$\vec u_{PO}$ : le vecteur $\vec u_r$ va du centre vers $P$. Pour aller de $P$ vers le centre, c'est l'opposé : $\vec u_{PO} = -\vec u_r$.`,
          String.raw`$PO = r$, le rayon de la spire. C'est le même pour tous les points $P$.`,
        ] },
      ] },
      { t: String.raw`Le produit vectoriel, sans se tromper de signe`, b: [
        { p: String.raw`La base $(\vec u_r, \vec u_\theta, \vec u_z)$ est directe : $\vec u_r\wedge\vec u_\theta = \vec u_z$. Échanger les deux vecteurs d'un produit vectoriel change son signe : $\vec u_\theta\wedge\vec u_r = -\vec u_z$. Donc :` },
        { f: String.raw`\vec u_\theta\wedge(-\vec u_r) = -\,(\vec u_\theta\wedge\vec u_r) = -\,(-\vec u_z) = +\vec u_z` },
        { p: String.raw`On reporte dans la loi de Biot et Savart :` },
        { f: String.raw`d\vec B(O) = \frac{\mu_0\,I}{4\pi}\,\frac{r\,d\theta}{r^2}\,\big(\vec u_\theta\wedge(-\vec u_r)\big) = \frac{\mu_0\,I}{4\pi\,r}\,d\theta\,\vec u_z`, n: String.raw`$\frac{r}{r^2} = \frac{1}{r}$.` },
        { warn: String.raw`Si tu prends $+\vec u_r$ (de $O$ vers $P$) à la place de $\vec u_{PO}$, tu trouves $-\vec u_z$ : le champ dans le mauvais sens. Le vecteur unitaire va toujours de la source vers le point de calcul.` },
      ] },
      { t: String.raw`Additionner tous les éléments de la spire`, b: [
        { p: String.raw`Le vecteur $\vec u_z$ est le même pour tous les points $P$, et rien d'autre dans $d\vec B$ ne dépend de $\theta$. Toutes les contributions ont la même direction et le même sens : on additionne simplement, en faisant varier $\theta$ de $0$ à $2\pi$ (un tour complet).` },
        { f: String.raw`\vec B(O) = \int_0^{2\pi}\frac{\mu_0\,I}{4\pi\,r}\,d\theta\,\vec u_z = \frac{\mu_0\,I}{4\pi\,r}\times 2\pi\,\vec u_z = \frac{\mu_0\,I}{2\,r}\,\vec u_z`, n: String.raw`$\frac{2\pi}{4\pi} = \frac12$.` },
      ] },
      { t: String.raw`Contrôles : sens par la main droite, unité`, b: [
        { p: String.raw`Main droite : enroule les doigts dans le sens du courant (sens de $+\vec u_\theta$, le sens direct vu de dessus). Le pouce pointe vers toi, donc vers $+\vec u_z$. C'est bien le sens trouvé.` },
        { p: String.raw`Unité : $\mu_0$ est en $\mathrm{T\cdot m\cdot A^{-1}}$. Multiplié par des ampères et divisé par des mètres, il reste des teslas. Et plus la spire est petite, plus le champ au centre est fort : logique, le fil est plus près.` },
      ] },
    ],

    '1.4': [
      { t: String.raw`L'idée : un disque chargé qui tourne est un empilement de spires`, b: [
        { p: String.raw`Un courant, c'est de la charge qui se déplace. Ici les charges sont collées au disque isolant et tournent avec lui : chaque couronne de charge qui tourne se comporte comme une spire circulaire parcourue par un courant. Le plan est donc :` },
        { list: [
          String.raw`trouver le courant $dI$ de la couronne de rayon $r$ ;`,
          String.raw`écrire le champ $d\vec B(O)$ de cette spire avec le résultat de la question 4 ;`,
          String.raw`additionner toutes les couronnes, de $r = 0$ à $r = R$.`,
        ] },
      ] },
      { t: String.raw`Le courant $dI$ d'une couronne`, b: [
        { p: String.raw`Une intensité est une charge qui passe par unité de temps : $I = \dfrac{\text{charge}}{\text{durée}}$. Place un repère fixe en travers de la couronne. Pendant un tour, de durée $T$, toute la charge $dq$ de la couronne défile devant lui, une fois.` },
        { svg: svgRotation, cap: String.raw`Pendant la durée $T$ d'un tour, la charge $dq$ de la couronne passe entièrement devant le repère fixe.` },
        { p: String.raw`On reprend $dq = \sigma\,2\pi r\,dr$ (question 1) et $T = \dfrac{2\pi}{\omega}$, donc $\dfrac{1}{T} = \dfrac{\omega}{2\pi}$ :` },
        { f: String.raw`dI = \frac{dq}{T} = \sigma\,2\pi r\,dr\times\frac{\omega}{2\pi} = \sigma\,\omega\,r\,dr`, n: String.raw`Les $2\pi$ se simplifient. Comme $\sigma \gt 0$, le courant tourne dans le sens de la rotation, celui de $+\vec u_\theta$.` },
      ] },
      { t: String.raw`Le champ créé en $O$ par cette couronne`, b: [
        { p: String.raw`On applique le résultat de la question 4, $\vec B(O) = \dfrac{\mu_0\,I}{2r}\,\vec u_z$, en remplaçant $I$ par $dI$. Le courant est bien dans le sens de $+\vec u_\theta$, donc le champ est selon $+\vec u_z$.` },
        { f: String.raw`d\vec B(O) = \frac{\mu_0\,dI}{2\,r}\,\vec u_z = \frac{\mu_0\,\sigma\,\omega\,r\,dr}{2\,r}\,\vec u_z = \frac{\mu_0\,\sigma\,\omega}{2}\,dr\,\vec u_z` },
        { p: String.raw`Le rayon $r$ se simplifie. Une grande couronne porte plus de courant (proportionnel à $r$) mais elle est plus loin du centre (champ en $\frac1r$) : les deux effets se compensent exactement.` },
        { warn: String.raw`Ne remplace pas le disque par une seule spire de rayon $R$ qui porterait tout le courant. Chaque couronne a son propre rayon : il faut additionner les $\frac{\mu_0\,dI}{2r}$.` },
      ] },
      { t: String.raw`L'intégration sur $r$`, b: [
        { p: String.raw`Ce qui multiplie $dr$ est une constante. Son intégrale de $0$ à $R$ vaut cette constante fois $R$ :` },
        { f: String.raw`\vec B(O) = \int_0^R \frac{\mu_0\,\sigma\,\omega}{2}\,dr\,\vec u_z = \frac{\mu_0\,\sigma\,\omega}{2}\,\big[r\big]_0^R\,\vec u_z = \frac{\mu_0\,\sigma\,\omega\,R}{2}\,\vec u_z` },
      ] },
      { t: String.raw`Application numérique sans calculatrice`, b: [
        { p: String.raw`On convertit $R = 3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$, puis on sépare les nombres et les puissances de dix :` },
        { f: String.raw`B(O) = \frac{4\pi\times 5\times 3}{2}\times 10^{-7}\times 10^{-8}\times 10^{3}\times 10^{-2} = 30\pi\times 10^{-14} = 3\pi\cdot 10^{-13}\ \mathrm{T}`, n: String.raw`$\frac{4\times 5\times 3}{2} = 30$ et $-7 - 8 + 3 - 2 = -14$.` },
        { f: String.raw`3\times 3{,}14 = 9{,}42 \quad\Longrightarrow\quad B(O) \approx 9{,}4\cdot 10^{-13}\ \mathrm{T}` },
      ] },
      { t: String.raw`Comparaison avec le champ terrestre, et pourquoi c'est si faible`, b: [
        { p: String.raw`On arrondit $9{,}4\cdot 10^{-13}$ à $10^{-12}\ \mathrm{T}$ pour faire le rapport de tête :` },
        { f: String.raw`\frac{B_{\text{Terre}}}{B(O)} \approx \frac{5\cdot 10^{-5}}{10^{-12}} = 5\cdot 10^{7}` },
        { p: String.raw`Le champ du disque est environ cinquante millions de fois plus faible que le champ terrestre : indécelable. La raison est le courant total, minuscule. On l'obtient en additionnant les $dI$ :` },
        { f: String.raw`I = \int_0^R \sigma\,\omega\,r\,dr = \frac{\sigma\,\omega\,R^2}{2} = \frac{5\cdot 10^{-8}\times 10^{3}\times 9\cdot 10^{-4}}{2} = 22{,}5\cdot 10^{-9} \approx 2\cdot 10^{-8}\ \mathrm{A}` },
        { p: String.raw`Vingt nanoampères, alors que le même disque crée près de sa surface un champ électrique $\frac{\sigma}{2\varepsilon_0} = 900\pi \approx 2{,}8\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$. Déplacer mécaniquement des charges statiques donne des courants infimes.` },
      ] },
    ],

    // ====================================================================== Exercice 3
    '2.0': [
      { t: String.raw`La densité surfacique de l'armature $A$`, b: [
        { p: String.raw`Sans effet de bord, la charge $+Q$ est répartie uniformément sur la face de $A$ tournée vers $B$. Cette face est un disque de rayon $a$, d'aire $S = \pi a^2$.` },
        { f: String.raw`\sigma = \frac{Q}{S} = \frac{Q}{\pi a^2}` },
      ] },
      { t: String.raw`Le champ par le théorème de Coulomb`, b: [
        { p: String.raw`Rappel : juste à l'extérieur d'un conducteur en équilibre, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$, où $\vec n_{\text{ext}}$ est la normale qui sort du métal. Pour la face supérieure de $A$, on sort du métal en montant : $\vec n_{\text{ext}} = +\vec u_z$.` },
        { svg: svgCoulomb, cap: String.raw`Les deux armatures, leurs charges en regard et le champ uniforme qui va de $A$ (positive) vers $B$ (négative).` },
        { p: String.raw`Sans effet de bord, le champ garde cette valeur dans tout l'espace entre les armatures :` },
        { f: String.raw`\vec E = \frac{\sigma}{\varepsilon_0}\,\vec u_z = \frac{Q}{\varepsilon_0\,\pi a^2}\,\vec u_z` },
        { warn: String.raw`C'est $\frac{\sigma}{\varepsilon_0}$ et non $\frac{\sigma}{2\varepsilon_0}$. La seconde valeur est le champ d'un plan chargé seul. Ici il y a deux plans, de charges opposées : entre eux leurs champs s'ajoutent, $\frac{\sigma}{2\varepsilon_0} + \frac{\sigma}{2\varepsilon_0}$.` },
      ] },
      { t: String.raw`La tension $U$, par circulation du champ de $A$ à $B$`, b: [
        { p: String.raw`Rappel : $dV = -\vec E\cdot d\vec l$, donc $V_A - V_B = \displaystyle\int_A^B \vec E\cdot d\vec l$. On va de $A$ ($z = 0$) à $B$ ($z = e$) le long de l'axe : $d\vec l = dz\,\vec u_z$ et $\vec E\cdot d\vec l = E\,dz$. Le champ est constant, il sort de l'intégrale.` },
        { f: String.raw`U = V_A - V_B = \int_0^e E\,dz = E\,e = \frac{\sigma\,e}{\varepsilon_0} = \frac{Q\,e}{\varepsilon_0\,\pi a^2}`, n: String.raw`$U$ est positif : le potentiel décroît dans le sens du champ, $V_A$ est supérieur à $V_B$.` },
      ] },
      { t: String.raw`La capacité $C_0$, littérale puis numérique`, b: [
        { p: String.raw`Par définition $C = \dfrac{Q}{U}$. On divise $Q$ par l'expression de $U$ : $Q$ se simplifie.` },
        { f: String.raw`C_0 = \frac{Q}{U} = Q\times\frac{\varepsilon_0\,\pi a^2}{Q\,e} = \frac{\varepsilon_0\,\pi a^2}{e}` },
        { p: String.raw`Numériquement : $a^2 = (6\cdot 10^{-2})^2 = 36\cdot 10^{-4}\ \mathrm{m^2}$ et $e = 2\cdot 10^{-3}\ \mathrm{m}$. Les facteurs $36$ et $\pi$ se simplifient avec ceux de $\varepsilon_0$ :` },
        { f: String.raw`C_0 = \frac{1}{36\pi\cdot 10^{9}}\times\frac{\pi\times 36\cdot 10^{-4}}{2\cdot 10^{-3}} = \frac{10^{-4}}{10^{9}\times 2\cdot 10^{-3}} = \frac{10^{-4}}{2\cdot 10^{6}} = 0{,}5\cdot 10^{-10} = 5\cdot 10^{-11}\ \mathrm{F}`, n: String.raw`Soit $50\ \mathrm{pF}$. Un condensateur à air de quelques centimètres fait toujours quelques dizaines de picofarads.` },
      ] },
      { t: String.raw`Charge, champ et énergie sous $U_0 = 200\ \mathrm{V}$`, b: [
        { f: String.raw`Q_0 = C_0\,U_0 = 5\cdot 10^{-11}\times 2\cdot 10^{2} = 10\cdot 10^{-9} = 10^{-8}\ \mathrm{C}` },
        { f: String.raw`E_0 = \frac{U_0}{e} = \frac{2\cdot 10^{2}}{2\cdot 10^{-3}} = 10^{5}\ \mathrm{V\cdot m^{-1}}`, n: String.raw`On utilise $U = E\,e$ de l'étape précédente.` },
        { f: String.raw`W_0 = \frac12\,Q_0\,U_0 = \frac12\times 10^{-8}\times 2\cdot 10^{2} = 10^{-6}\ \mathrm{J}`, n: String.raw`Les trois formes $\frac12 QU$, $\frac12 CU^2$ et $\frac{Q^2}{2C}$ sont équivalentes.` },
        { p: String.raw`Contrôle : avec $\frac12 C_0 U_0^2 = \frac12\times 5\cdot 10^{-11}\times 4\cdot 10^{4} = 10\cdot 10^{-7} = 10^{-6}\ \mathrm{J}$, on retrouve la même énergie.` },
      ] },
    ],

    '2.1': [
      { t: String.raw`Ce que le cours dit d'un conducteur en équilibre`, b: [
        { list: [
          String.raw`Le champ est nul en tout point du métal : $\vec E = \vec 0$ dans la lame. Sinon les charges libres bougeraient encore.`,
          String.raw`La charge d'un conducteur en équilibre ne se trouve que sur sa surface.`,
          String.raw`La lame est neutre et isolée (aucun contact) : la somme des charges de ses deux faces reste nulle.`,
        ] },
        { p: String.raw`Il reste à trouver combien de charge porte chaque face. Pour cela on enferme deux faces en regard dans une surface de Gauss.` },
      ] },
      { t: String.raw`Gauss entre le métal de $A$ et le métal de la lame : influence totale`, b: [
        { p: String.raw`On prend un cylindre d'axe parallèle à $(Oz)$, de section $S'$, dont la base du bas est dans le métal de l'armature $A$ et la base du haut dans le métal de la lame.` },
        { svg: svgLame, cap: String.raw`En pointillés, la surface de Gauss : ses deux bases sont dans du métal. Les signes montrent les charges des quatre faces, les flèches le champ dans les deux intervalles de vide.` },
        { list: [
          String.raw`Bases : elles sont dans du métal, où $\vec E = \vec 0$. Flux nul.`,
          String.raw`Surface latérale : dans le vide le champ est vertical, donc parallèle à cette surface. Flux nul.`,
        ] },
        { f: String.raw`\oiint \vec E\cdot d\vec S = 0 = \frac{Q_{\text{int}}}{\varepsilon_0} \quad\Longrightarrow\quad Q_{\text{int}} = \sigma_0\,S' + \sigma_{\text{bas}}\,S' = 0 \quad\Longrightarrow\quad \sigma_{\text{bas}} = -\sigma_0`, n: String.raw`$\sigma_0 = \frac{Q_0}{\pi a^2}$ est la densité de $A$, $\sigma_{\text{bas}}$ celle de la face de la lame tournée vers $A$.` },
      ] },
      { t: String.raw`Les charges des deux faces de la lame`, b: [
        { p: String.raw`La face du bas a la même aire $\pi a^2$ que $A$ et une densité opposée : elle porte $-Q_0$. La lame est neutre, donc la face du haut porte l'opposé :` },
        { f: String.raw`Q_{\text{bas}} = -Q_0 \qquad\qquad Q_{\text{haut}} = -Q_{\text{bas}} = +Q_0` },
        { p: String.raw`Contrôle : la face du haut ($+Q_0$) fait face à l'armature $B$ ($-Q_0$). Les charges en regard sont bien opposées là aussi. Physiquement, la charge positive de $A$ attire les électrons libres de la lame vers sa face du bas, ce qui laisse un défaut d'électrons sur sa face du haut.` },
      ] },
      { t: String.raw`Le champ dans les deux intervalles de vide`, b: [
        { p: String.raw`Le générateur est débranché : les armatures ne peuvent ni gagner ni perdre de charge. $A$ garde $+Q_0$, donc la même densité $\sigma_0$ qu'avant. Le théorème de Coulomb à la surface de $A$ donne le même champ qu'avant, dans l'intervalle du bas. Dans l'intervalle du haut, on l'applique à la face supérieure de la lame, de densité $+\sigma_0$ et de normale sortante $+\vec u_z$ :` },
        { f: String.raw`\vec E = \frac{\sigma_0}{\varepsilon_0}\,\vec u_z = E_0\,\vec u_z \ \text{ dans les deux intervalles de vide} \qquad\qquad \vec E = \vec 0 \ \text{ dans la lame}`, n: String.raw`$E_0 = 10^{5}\ \mathrm{V\cdot m^{-1}}$, la valeur de la question 1.` },
        { warn: String.raw`Ce qui est conservé ici est la charge des armatures, pas la tension. Si le générateur était resté branché, ce serait l'inverse : $U$ fixée et $Q$ modifiée.` },
      ] },
    ],

    '2.2': [
      { t: String.raw`Découper la circulation de $A$ à $B$ en trois tronçons`, b: [
        { p: String.raw`Comme à la question 1, $U' = V_A - V_B = \displaystyle\int_0^e E\,dz$. Mais le champ n'a plus la même valeur partout. Appelons $h_1$ l'épaisseur de vide sous la lame et $h_2$ celle au-dessus. L'épaisseur totale est $e = h_1 + d + h_2$, donc $h_1 + h_2 = e - d$.` },
        { list: [
          String.raw`vide du bas, épaisseur $h_1$ : champ $E_0$, contribution $E_0\,h_1$ ;`,
          String.raw`lame, épaisseur $d$ : champ nul, contribution $0$ ;`,
          String.raw`vide du haut, épaisseur $h_2$ : champ $E_0$, contribution $E_0\,h_2$.`,
        ] },
        { svg: svgPotentiel, cap: String.raw`Le potentiel le long de l'axe. En pointillés sans lame, en jaune avec la lame : même pente dans le vide (même champ), mais un palier dans le métal. La chute totale est plus petite.` },
      ] },
      { t: String.raw`La nouvelle tension $U'$`, b: [
        { f: String.raw`U' = E_0\,h_1 + 0 + E_0\,h_2 = E_0\,(h_1 + h_2) = E_0\,(e - d)` },
        { p: String.raw`Pour l'exprimer avec $U_0$, on remplace $E_0 = \dfrac{U_0}{e}$ :` },
        { f: String.raw`U' = U_0\,\frac{e - d}{e}` },
        { p: String.raw`Avec $d = \dfrac{e}{2}$ : $\dfrac{e - d}{e} = \dfrac{e/2}{e} = \dfrac12$.` },
        { f: String.raw`U' = \frac{U_0}{2} = \frac{200}{2} = 100\ \mathrm{V}` },
        { warn: String.raw`N'écris pas $U' = E_0\,e$ : dans la lame le champ est nul, le potentiel n'y baisse pas. Le métal est un volume équipotentiel.` },
      ] },
      { t: String.raw`La nouvelle capacité $C'$`, b: [
        { p: String.raw`La capacité est toujours le rapport de la charge des armatures à la tension entre elles. La charge est restée $Q_0 = C_0\,U_0$ :` },
        { f: String.raw`C' = \frac{Q_0}{U'} = \frac{C_0\,U_0}{U_0\,\dfrac{e - d}{e}} = C_0\,\frac{e}{e - d}` },
        { p: String.raw`Avec $C_0 = \dfrac{\varepsilon_0\,\pi a^2}{e}$, le $e$ se simplifie :` },
        { f: String.raw`C' = \frac{\varepsilon_0\,\pi a^2}{e - d} = 2\,C_0 = 100\ \mathrm{pF}`, n: String.raw`Contrôle direct : $\frac{Q_0}{U'} = \frac{10^{-8}}{10^{2}} = 10^{-10}\ \mathrm{F}$.` },
      ] },
      { t: String.raw`La position de la lame ne compte pas`, b: [
        { p: String.raw`Dans $U' = E_0\,(h_1 + h_2)$, seule la somme $h_1 + h_2 = e - d$ apparaît. Que la lame soit près de $A$, près de $B$ ou au milieu, le résultat est le même. Le condensateur avec lame se comporte comme un condensateur à vide dont les armatures seraient distantes de $e - d$.` },
        { p: String.raw`Autre lecture : la lame crée deux condensateurs en série, d'épaisseurs $h_1$ et $h_2$. Leurs inverses de capacité s'ajoutent : $\dfrac{1}{C'} = \dfrac{h_1}{\varepsilon_0\,\pi a^2} + \dfrac{h_2}{\varepsilon_0\,\pi a^2} = \dfrac{e - d}{\varepsilon_0\,\pi a^2}$. Même résultat.` },
      ] },
    ],

    '2.3': [
      { t: String.raw`Choisir la formule d'énergie adaptée`, b: [
        { p: String.raw`Le condensateur est isolé : sa charge $Q_0$ est connue et n'a pas changé. On prend donc une forme qui contient $Q$ : $W = \dfrac12\,Q\,U$ ou $W = \dfrac{Q^2}{2C}$.` },
        { f: String.raw`W' = \frac12\,Q_0\,U' = \frac12\times 10^{-8}\times 10^{2} = 0{,}5\cdot 10^{-6} = 5\cdot 10^{-7}\ \mathrm{J}`, n: String.raw`Contrôle : $\frac{Q_0^2}{2C'} = \frac{10^{-16}}{2\cdot 10^{-10}} = 5\cdot 10^{-7}\ \mathrm{J}$.` },
        { warn: String.raw`$\frac12 C U^2$ reste juste, mais seulement avec les nouvelles valeurs ensemble : $\frac12 C' U'^2$. Mélanger $C'$ avec $U_0$ est l'erreur classique.` },
      ] },
      { t: String.raw`La variation d'énergie`, b: [
        { f: String.raw`\Delta W = W' - W_0 = 5\cdot 10^{-7} - 10\cdot 10^{-7} = -5\cdot 10^{-7}\ \mathrm{J}`, n: String.raw`On écrit $W_0 = 10^{-6} = 10\cdot 10^{-7}\ \mathrm{J}$ pour soustraire avec la même puissance de dix.` },
        { p: String.raw`L'énergie a été divisée par deux. C'est cohérent : le champ vaut toujours $E_0$, mais il n'occupe plus que la moitié du volume (il est nul dans la lame).` },
      ] },
      { t: String.raw`Interpréter le signe : la lame est attirée`, b: [
        { p: String.raw`Un système laissé à lui-même évolue vers les énergies potentielles décroissantes. Ici l'énergie du condensateur isolé diminue quand la lame entre : les forces électrostatiques tirent la lame vers l'intérieur. Leur travail est positif et vaut $-\Delta W = +0{,}5\ \mathrm{\mu J}$.` },
        { p: String.raw`Pour introduire la lame lentement, l'opérateur doit la retenir. Son travail est $W_{\text{op}} = \Delta W = -0{,}5\ \mathrm{\mu J}$ : il est négatif, l'opérateur reçoit de l'énergie.` },
      ] },
    ],

    '2.4': [
      { t: String.raw`La condition : force de Lorentz nulle`, b: [
        { f: String.raw`\vec f = q\,\big(\vec E + \vec v\wedge\vec B\big)`, n: String.raw`Force de Lorentz sur une charge $q$ de vitesse $\vec v$.` },
        { p: String.raw`Le poids est négligé. D'après le principe d'inertie, l'ion va en ligne droite à vitesse constante si la force totale est nulle. Avec $\vec v = \vec v_0$ et $\vec E = E_0\,\vec u_z$, on divise par $q$ :` },
        { f: String.raw`E_0\,\vec u_z + \vec v_0\wedge\vec B = \vec 0 \quad\Longleftrightarrow\quad \vec v_0\wedge\vec B = -E_0\,\vec u_z` },
      ] },
      { t: String.raw`Voir les deux forces sur un schéma`, b: [
        { svg: svgFiltre, cap: String.raw`La force électrique pousse l'ion positif vers $B$ (vers le haut). La force magnétique doit le pousser vers $A$ avec la même norme. Il faut pour cela $\vec B$ selon $-\vec u_y$, qui sort de la feuille.` },
        { p: String.raw`La force électrique $q\,E_0\,\vec u_z$ est vers le haut (pour $q \gt 0$). La force magnétique doit donc être vers le bas, selon $-\vec u_z$.` },
      ] },
      { t: String.raw`Trouver $\vec B$ par le calcul des composantes`, b: [
        { p: String.raw`$\vec B$ est perpendiculaire à $\vec v_0$, donc sans composante selon $\vec u_x$ : $\vec B = B_y\,\vec u_y + B_z\,\vec u_z$. Dans la base directe $(\vec u_x, \vec u_y, \vec u_z)$ : $\vec u_x\wedge\vec u_y = \vec u_z$ et $\vec u_x\wedge\vec u_z = -\vec u_y$.` },
        { f: String.raw`\vec v_0\wedge\vec B = v_0\,\vec u_x\wedge\big(B_y\,\vec u_y + B_z\,\vec u_z\big) = v_0\,B_y\,\vec u_z - v_0\,B_z\,\vec u_y` },
        { p: String.raw`On veut que ce vecteur soit égal à $-E_0\,\vec u_z$. On identifie composante par composante :` },
        { f: String.raw`\text{selon } \vec u_y : \ -v_0\,B_z = 0 \ \Longrightarrow\ B_z = 0 \qquad\qquad \text{selon } \vec u_z : \ v_0\,B_y = -E_0 \ \Longrightarrow\ B_y = -\frac{E_0}{v_0}` },
        { f: String.raw`\vec B = -\frac{E_0}{v_0}\,\vec u_y` },
      ] },
      { t: String.raw`Norme, et contrôle du sens à la main droite`, b: [
        { f: String.raw`B = \frac{E_0}{v_0} = \frac{10^{5}}{2\cdot 10^{6}} = 0{,}5\cdot 10^{-1} = 5\cdot 10^{-2}\ \mathrm{T}`, n: String.raw`Soit $50\ \mathrm{mT}$.` },
        { p: String.raw`Main droite : index selon $\vec v_0$ ($+\vec u_x$, vers la droite), majeur selon $\vec B$ ($-\vec u_y$, vers toi), le pouce donne $\vec v_0\wedge\vec B$ : il pointe vers le bas, $-\vec u_z$. C'est bien opposé à $\vec E$. En formule : $\vec u_x\wedge(-\vec u_y) = -\vec u_z$.` },
        { p: String.raw`Le résultat ne contient ni $q$ ni la masse : tous les ions de vitesse $v_0 = \dfrac{E_0}{B}$ passent tout droit, quels qu'ils soient. C'est un filtre de vitesse.` },
        { warn: String.raw`Avec $\vec B$ selon $+\vec u_y$, la force magnétique serait vers le haut comme la force électrique : les deux s'ajouteraient au lieu de se compenser.` },
      ] },
      { t: String.raw`Les ions plus rapides`, b: [
        { p: String.raw`La force électrique $q\,E_0$ ne dépend pas de la vitesse. La force magnétique $q\,v\,B$ est proportionnelle à la vitesse. Pour $v = v_0$ elles sont égales. Pour $v \gt v_0$ :` },
        { f: String.raw`\vec f = q\,E_0\,\vec u_z - q\,v\,B\,\vec u_z = q\,B\,(v_0 - v)\,\vec u_z`, n: String.raw`On a remplacé $E_0 = v_0\,B$.` },
        { p: String.raw`Avec $v \gt v_0$ et $q \gt 0$, la force est selon $-\vec u_z$ : l'ion est dévié vers le bas, vers l'armature $A$ (la positive). Les ions plus lents, eux, sont déviés vers $B$.` },
      ] },
    ],

    // ====================================================================== Exercice 4
    '3.0': [
      { t: String.raw`La règle à appliquer pour $\vec B$`, b: [
        { p: String.raw`Comme pour la couche de l'exercice 1 : si un plan de symétrie des courants passe par $M$, alors $\vec B(M)$ est orthogonal à ce plan. Un seul plan de symétrie suffit donc à donner la direction de $\vec B$. L'énoncé te souffle lequel : le plan qui contient l'axe et le point $M$, c'est-à-dire le plan $(M, \vec e_r, \vec e_z)$.` },
      ] },
      { t: String.raw`Le plan $(M, \vec e_r, \vec e_z)$ est un plan de symétrie des courants`, b: [
        { p: String.raw`Chaque spire est dans un plan qui contient l'axe, et les spires sont réparties régulièrement tout autour. Prends une spire $S$ située d'un côté du plan étudié, décalée d'un angle $\alpha$. Son image dans le miroir est une spire $S'$ décalée de $-\alpha$, qui existe bien.` },
        { svg: svgToreSym, cap: String.raw`Vu de dessus, le plan étudié est la droite en pointillés. Il échange les spires $S$ et $S'$. Sur la face du dessus, le courant va de $r = a$ vers $r = b$ dans l'une comme dans l'autre.` },
        { p: String.raw`Le sens du courant est conservé : dans $S$ comme dans $S'$ il monte en $r = a$, s'éloigne de l'axe sur le dessus, redescend en $r = b$. Le miroir ne change ni « monter » ni « s'éloigner de l'axe ». La distribution de courants est donc identique à son image : c'est un plan de symétrie.` },
      ] },
      { t: String.raw`Conséquence : $\vec B$ est selon $\vec e_\theta$`, b: [
        { p: String.raw`$\vec B(M)$ est orthogonal au plan $(M, \vec e_r, \vec e_z)$. Il n'a donc de composante ni selon $\vec e_r$ ni selon $\vec e_z$. Il ne reste que $\vec e_\theta$.` },
        { p: String.raw`Les lignes de champ sont partout tangentes à $\vec e_\theta$ : ce sont des cercles d'axe $(Oz)$.` },
      ] },
      { t: String.raw`Invariances : de quoi dépend la norme ?`, b: [
        { p: String.raw`Avec $N$ très grand, faire tourner le tore d'un angle quelconque autour de $(Oz)$ redonne la même distribution : la norme ne dépend pas de $\theta$. En revanche le tore a une taille finie en $r$ (de $a$ à $b$) et en $z$ (de $-\frac{h}{2}$ à $\frac{h}{2}$) : aucune translation ne le laisse inchangé. On ne peut éliminer ni $r$ ni $z$.` },
        { f: String.raw`\vec B(M) = B(r, z)\,\vec e_\theta` },
        { warn: String.raw`Ne recopie pas le solénoïde infini : là-bas le champ est selon l'axe et ne dépend pas de $z$. Ici il tourne autour de l'axe $(Oz)$ et la dépendance en $z$ reste possible a priori. C'est le théorème d'Ampère qui dira ce qu'il en est.` },
      ] },
    ],

    '3.1': [
      { t: String.raw`Le contour d'Ampère : un cercle d'axe $(Oz)$ passant par $M$`, b: [
        { f: String.raw`\oint_{\mathcal C} \vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}` },
        { p: String.raw`On veut un contour le long duquel $\vec B$ est tangent et de norme constante. Les lignes de champ sont des cercles d'axe $(Oz)$, et sur un tel cercle $r$ et $z$ sont fixés : $B(r, z)$ y est constant. On prend donc le cercle de rayon $r$, à la cote $z$ de $M$, orienté dans le sens de $+\vec e_\theta$.` },
        { p: String.raw`Surface délimitée : le disque horizontal qui s'appuie sur ce cercle. Main droite : les doigts dans le sens de $+\vec e_\theta$, le pouce donne la normale $+\vec e_z$. Un fil qui traverse le disque en montant compte positivement, en descendant négativement.` },
      ] },
      { t: String.raw`La circulation`, b: [
        { p: String.raw`Sur le cercle, $d\vec l = r\,d\theta\,\vec e_\theta$ et $\vec B = B(r, z)\,\vec e_\theta$. Le produit scalaire vaut $B\,r\,d\theta$, et $B$ sort de l'intégrale :` },
        { f: String.raw`\oint \vec B\cdot d\vec l = B(r, z)\int_0^{2\pi} r\,d\theta = B(r, z)\times 2\pi r` },
      ] },
      { t: String.raw`Compter les fils qui traversent le disque, zone par zone`, b: [
        { svg: svgToreAmp, cap: String.raw`Coupe du tore. Chaque trait jaune est le disque d'Ampère vu par la tranche, pour une position de $M$. Les points marquent les endroits où il est traversé par les fils.` },
        { list: [
          String.raw`Cas 1, $M$ dans le tore : le bord du disque est entre $a$ et $b$. Le disque coupe les $N$ brins de la face intérieure ($r = a$), qui montent. Les brins de la face extérieure sont au-delà de son bord. $I_{\text{enlacé}} = +N\,I$.`,
          String.raw`Cas 2, $r \lt a$ : le disque tient dans le trou central, aucun fil ne le traverse. $I_{\text{enlacé}} = 0$.`,
          String.raw`Cas 3, $r \gt b$ et $|z| \lt \frac{h}{2}$ : le disque coupe les $N$ brins montants et les $N$ brins descendants. $I_{\text{enlacé}} = N\,I - N\,I = 0$.`,
          String.raw`Cas 4, au-dessus ou au-dessous du tore : le disque passe au-dessus (ou au-dessous) de tous les fils. $I_{\text{enlacé}} = 0$.`,
        ] },
      ] },
      { t: String.raw`Le champ dans le tore, et le champ nul dehors`, b: [
        { p: String.raw`Dans le tore, on égale la circulation à $\mu_0\,N\,I$ et on divise par $2\pi r$ :` },
        { f: String.raw`B\times 2\pi r = \mu_0\,N\,I \quad\Longrightarrow\quad \vec B = \frac{\mu_0\,N\,I}{2\pi\,r}\,\vec e_\theta \quad \text{(dans le tore)}` },
        { p: String.raw`Dans les trois autres cas :` },
        { f: String.raw`B\times 2\pi r = 0 \quad\Longrightarrow\quad \vec B = \vec 0 \quad \text{(partout hors du tore)}` },
        { p: String.raw`Le champ est confiné à l'intérieur du bobinage. Il ne dépend finalement pas de $z$ : la question laissée ouverte par les symétries est tranchée. Mais il dépend de $r$, donc il n'est pas uniforme : il décroît en $\frac1r$ de la face intérieure à la face extérieure.` },
        { warn: String.raw`Le courant enlacé est $N\,I$ et non $I$ : le même courant traverse le disque une fois par spire. Et pour $r \gt b$, n'oublie pas le signe moins des brins qui descendent.` },
      ] },
      { t: String.raw`Application numérique sans calculatrice`, b: [
        { p: String.raw`On calcule d'abord la constante $\dfrac{\mu_0\,N\,I}{2\pi}$, qui resservira. Les $\pi$ se simplifient : $\dfrac{\mu_0}{2\pi} = \dfrac{4\pi\cdot 10^{-7}}{2\pi} = 2\cdot 10^{-7}$.` },
        { f: String.raw`\frac{\mu_0\,N\,I}{2\pi} = 2\cdot 10^{-7}\times 10^{3}\times 2 = 4\cdot 10^{-4}\ \mathrm{T\cdot m}` },
        { p: String.raw`Puis on divise par $r$, en mètres : $a = 4\cdot 10^{-2}\ \mathrm{m}$ et $b = 8\cdot 10^{-2}\ \mathrm{m}$.` },
        { f: String.raw`B(a) = \frac{4\cdot 10^{-4}}{4\cdot 10^{-2}} = 10^{-2}\ \mathrm{T} \qquad\qquad B(b) = \frac{4\cdot 10^{-4}}{8\cdot 10^{-2}} = 0{,}5\cdot 10^{-2} = 5\cdot 10^{-3}\ \mathrm{T}`, n: String.raw`$b = 2a$, donc $B(b) = \frac{B(a)}{2}$ : cohérent avec la loi en $\frac1r$.` },
      ] },
      { t: String.raw`Contrôle du sens`, b: [
        { p: String.raw`Vu depuis l'intérieur du tore, les $N$ brins de la face intérieure forment comme un gros fil central parcouru par $N\,I$ vers $+\vec e_z$. Le champ d'un fil rectiligne selon $+\vec e_z$ est $\dfrac{\mu_0\,I}{2\pi r}\,\vec e_\theta$ : même formule, même sens. Main droite : pouce selon $+\vec e_z$, les doigts tournent selon $+\vec e_\theta$.` },
      ] },
    ],

    '3.2': [
      { t: String.raw`Poser le flux : la surface, son orientation, et pourquoi il faut intégrer`, b: [
        { f: String.raw`\Phi = \iint_{S} \vec B\cdot d\vec S`, n: String.raw`Flux de $\vec B$ à travers une surface $S$ orientée.` },
        { p: String.raw`La section droite est un rectangle dans un demi-plan $\theta = \text{cste}$. Dans ce demi-plan on se déplace selon $r$ et selon $z$ : un petit élément de surface a pour aire $dr\,dz$. L'énoncé l'oriente par $\vec e_\theta$ : $d\vec S = dr\,dz\,\vec e_\theta$. Le champ est aussi selon $\vec e_\theta$ :` },
        { f: String.raw`\vec B\cdot d\vec S = \frac{\mu_0\,N\,I}{2\pi\,r}\,dr\,dz` },
        { svg: svgSection, cap: String.raw`La section droite du tore. Le champ la traverse perpendiculairement, mais il est plus fort près de $r = a$. On découpe en bandes verticales de largeur $dr$, sur lesquelles $B$ est constant.` },
        { warn: String.raw`$\Phi = B\times S$ n'est vrai que si le champ est uniforme sur la surface. Ici $B$ varie avec $r$ : il faut une intégrale.` },
      ] },
      { t: String.raw`Intégrer d'abord sur $z$`, b: [
        { p: String.raw`Ce qu'on intègre ne dépend pas de $z$. L'intégrale sur $z$, de $-\frac{h}{2}$ à $\frac{h}{2}$, donne simplement la hauteur $h$. C'est le flux à travers une bande de hauteur $h$ et de largeur $dr$ :` },
        { f: String.raw`\Phi = \int_a^b\left(\int_{-h/2}^{h/2}dz\right)\frac{\mu_0\,N\,I}{2\pi\,r}\,dr = \frac{\mu_0\,N\,I\,h}{2\pi}\int_a^b\frac{dr}{r}`, n: String.raw`Les constantes sortent de l'intégrale, il ne reste que $\frac{1}{r}$.` },
      ] },
      { t: String.raw`Intégrer sur $r$ : le logarithme`, b: [
        { p: String.raw`Une primitive de $\dfrac1r$ est $\ln r$. Et $\ln b - \ln a = \ln\dfrac{b}{a}$ :` },
        { f: String.raw`\int_a^b\frac{dr}{r} = \big[\ln r\big]_a^b = \ln b - \ln a = \ln\frac{b}{a}` },
        { f: String.raw`\Phi = \frac{\mu_0\,N\,I\,h}{2\pi}\,\ln\frac{b}{a}` },
      ] },
      { t: String.raw`Application numérique sans calculatrice`, b: [
        { p: String.raw`On réutilise $\dfrac{\mu_0\,N\,I}{2\pi} = 4\cdot 10^{-4}\ \mathrm{T\cdot m}$. Avec $h = 5\cdot 10^{-2}\ \mathrm{m}$ et $\dfrac{b}{a} = \dfrac{8}{4} = 2$ :` },
        { f: String.raw`\Phi = 4\cdot 10^{-4}\times 5\cdot 10^{-2}\times\ln 2 = 20\cdot 10^{-6}\times 0{,}69 = 13{,}8\cdot 10^{-6} \approx 1{,}4\cdot 10^{-5}\ \mathrm{T\cdot m^{2}}`, n: String.raw`$\ln 2 \approx 0{,}69$ est donné dans l'énoncé. Le rapport $\frac{b}{a}$ est sans unité : inutile de convertir.` },
      ] },
      { t: String.raw`Contrôle par encadrement`, b: [
        { p: String.raw`L'aire de la section est $h\,(b - a) = 5\cdot 10^{-2}\times 4\cdot 10^{-2} = 2\cdot 10^{-3}\ \mathrm{m^2}$. Le champ y est compris entre $B(b) = 5\cdot 10^{-3}\ \mathrm{T}$ et $B(a) = 10^{-2}\ \mathrm{T}$. Le flux est donc compris entre :` },
        { f: String.raw`5\cdot 10^{-3}\times 2\cdot 10^{-3} = 1\cdot 10^{-5} \qquad\text{et}\qquad 10^{-2}\times 2\cdot 10^{-3} = 2\cdot 10^{-5}\ \mathrm{T\cdot m^{2}}` },
        { p: String.raw`La valeur $1{,}4\cdot 10^{-5}$ est bien entre les deux.` },
      ] },
    ],

    '3.3': [
      { t: String.raw`La force de Laplace sur une tige droite dans un champ uniforme`, b: [
        { p: String.raw`Rappel : un élément de fil $d\vec l$ parcouru par $i$ subit $d\vec F = i\,d\vec l\wedge\vec B$. Pour une tige rectiligne, si $\vec B$ est le même en tous ses points, la somme donne $\vec F = i\,\vec\ell\wedge\vec B$, où $\vec\ell$ a la longueur de la tige et le sens du courant.` },
        { p: String.raw`Est-ce le cas ici ? La tige est parallèle à $(Oz)$ : tous ses points ont le même $r = r_0$ et le même $\theta$. Or le champ ne dépend que de $r$, et $\vec e_\theta$ est le même le long de la tige. Donc oui, $\vec B$ est uniforme sur la tige. (Elle tient dans le tore : $\ell = 2\ \mathrm{cm}$ est inférieur à $h = 5\ \mathrm{cm}$, et $r_0$ est entre $a$ et $b$.)` },
        { f: String.raw`B(r_0) = \frac{\mu_0\,N\,I}{2\pi\,r_0} = \frac{4\cdot 10^{-4}}{5\cdot 10^{-2}} = 0{,}8\cdot 10^{-2} = 8\cdot 10^{-3}\ \mathrm{T}` },
      ] },
      { t: String.raw`Le produit vectoriel : direction et sens`, b: [
        { p: String.raw`Le courant est selon $+\vec e_z$ : $\vec\ell = \ell\,\vec e_z$. Le champ est $B(r_0)\,\vec e_\theta$. Il faut $\vec e_z\wedge\vec e_\theta$. La base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe : en faisant tourner les trois vecteurs, $\vec e_\theta\wedge\vec e_z = \vec e_r$. On échange les deux facteurs, le signe change :` },
        { f: String.raw`\vec e_z\wedge\vec e_\theta = -\,(\vec e_\theta\wedge\vec e_z) = -\vec e_r` },
        { svg: svgLaplace, cap: String.raw`La tige vue de dessus (courant vers toi). Main droite : index selon $\vec e_z$, majeur selon $\vec B$, le pouce donne la force, dirigée vers l'axe.` },
        { f: String.raw`\vec F = i\,\vec\ell\wedge\vec B = i\,\ell\,B(r_0)\,\big(\vec e_z\wedge\vec e_\theta\big) = -\,i\,\ell\,B(r_0)\,\vec e_r` },
      ] },
      { t: String.raw`La norme`, b: [
        { f: String.raw`F = i\,\ell\,B(r_0) = 5\times 2\cdot 10^{-2}\times 8\cdot 10^{-3} = 80\cdot 10^{-5} = 8\cdot 10^{-4}\ \mathrm{N}`, n: String.raw`$5\times 2\times 8 = 80$ et $10^{-2}\times 10^{-3} = 10^{-5}$.` },
        { p: String.raw`Moins d'un millinewton : à peu près le poids d'un objet de $0{,}08\ \mathrm{g}$.` },
      ] },
      { t: String.raw`Contrôle : deux courants de même sens s'attirent`, b: [
        { p: String.raw`La force est radiale et dirigée vers l'axe. On l'a vu à la question 2 : le champ dans le tore est celui d'un gros fil central parcouru par $N\,I$ vers $+\vec e_z$. La tige porte un courant de même sens. Deux courants parallèles de même sens s'attirent : la tige est tirée vers l'axe. Le signe est bon.` },
      ] },
    ],
  },
};

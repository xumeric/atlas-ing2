// Détail pas à pas du DS blanc d'électromagnétisme TD4 (conducteurs et condensateurs).

// ---------------------------------------------------------------------------
// Petits outils pour dessiner les schémas (SVG)
// ---------------------------------------------------------------------------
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
const circ = (cx, cy, r, c = C, dash = '') =>
  `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const ell = (cx, cy, rx, ry, c = C, dash = '') =>
  `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const path = (pts, c = C, dash = '') =>
  `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join(' ')}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const sample = (fn, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => fn(a + ((b - a) * i) / n));
const thick = (x1, y1, x2, y2, c, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" fill="none" stroke-width="3.2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// flèche radiale autour de (cx, cy), du rayon r1 au rayon r2, angle en degrés (sens trigonométrique)
const rad = (cx, cy, r1, r2, deg, c = C) => {
  const a = (deg * Math.PI) / 180;
  return arr(cx + r1 * Math.cos(a), cy - r1 * Math.sin(a), cx + r2 * Math.cos(a), cy - r2 * Math.sin(a), c);
};
// notations récurrentes
const R1 = `${it('R')}${sb('1')}`, R2 = `${it('R')}${sb('2')}`, R3 = `${it('R')}${sb('3')}`;
const EPS = `${it('ε')}${sb('0')}`;
const QINT = `${it('Q')}${sb('int')}`;
const zAxis = arr(80, 235, 80, 25) + tx(88, 32, it('z')) + ln(74, 170, 86, 170) + ln(74, 90, 86, 90) + tx(68, 174, '0', 'end') + tx(68, 94, it('e'), 'end');

// ----- Exercice 1 -----
const figConducteur = (() => {
  const cx = 150, cy = 115, rx = 95, ry = 65;
  let s = ell(cx, cy, rx, ry, ACC);
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    const px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a);
    let nx = Math.cos(a) / rx, ny = Math.sin(a) / ry;
    const n = Math.hypot(nx, ny); nx /= n; ny /= n;
    s += arr(px + 4 * nx, py + 4 * ny, px + 30 * nx, py + 30 * ny, SUN) + tx(px - 10 * nx, py - 10 * ny + 4.5, '+', 'middle');
  }
  s += ell(cx, cy, 44, 26, C, '5 4') + tx(cx, cy + 4, `${it('E')} = 0`, 'middle');
  s += tx(300, 62, `dans le métal : ${it('E')} = 0, ${it('V')} = cste, ${it('ρ')} = 0`);
  s += tx(300, 100, 'pointillés : surface fermée dans le métal,') + tx(300, 118, 'flux nul, donc charge intérieure nulle');
  s += tx(300, 156, `+ : la charge est en surface (densité ${it('σ')})`);
  s += tx(300, 194, `flèches : ${it('E')} = ${it('σ')}/${EPS}, normal à la surface`, 'start', SUN);
  return svg(600, 230, s);
})();

const figPlansSphere = svg(520, 260,
  `<rect x="30" y="24" width="460" height="212" stroke="${ACC}" fill="none" stroke-width="1.6" stroke-dasharray="6 4"/>` +
  path([[50, 165], [400, 165], [450, 95], [100, 95], [50, 165]], SUN, '6 4') +
  circ(150, 130, 55) + ln(150, 130, 330, 130) + arr(330, 130, 400, 130) +
  dot(150, 130, C, 2.5) + dot(330, 130, C, 3) +
  tx(144, 147, it('O'), 'end') + tx(330, 150, it('M'), 'middle') + tx(388, 120, `${it('E')}(${it('M')})`, 'middle') +
  tx(150, 62, `${it('S')}${sb('1')}`, 'middle') +
  tx(40, 44, `plan ${it('Π')}${sb('1')} : la feuille`, 'start', ACC) +
  tx(215, 184, `plan ${it('Π')}${sb('2')} : perpendiculaire à la feuille`, 'start', SUN));

const figGaussSphere = (() => {
  const ox = 160, oy = 145;
  let s = circ(ox, oy, 50, ACC) + circ(ox, oy, 100, SUN, '6 4') + dot(ox, oy, C, 2);
  for (let k = 0; k < 8; k++) {
    const a = ((22.5 + 45 * k) * Math.PI) / 180;
    s += tx(ox + 40 * Math.cos(a), oy + 40 * Math.sin(a) + 4.5, '+', 'middle', ACC);
  }
  for (const d of [0, 90, 180, 270]) s += rad(ox, oy, 100, 132, d);
  s += rad(ox, oy, 100, 130, 45, SUN) + tx(256, 52, it('n'), 'start', SUN);
  s += ln(ox, oy, ox + 70.7, oy + 70.7, C, '4 4') + tx(ox + 50, oy + 38, it('r'));
  s += ln(ox, oy, ox, oy - 50, C, '4 4') + tx(ox + 6, oy - 17, R1);
  s += dot(260, 145, C, 3) + tx(254, 163, it('M'), 'end') + tx(298, 149, it('E'));
  s += tx(ox - 8, oy + 14, it('O'), 'end');
  s += tx(320, 70, `${it('S')}${sb('1')} : charge ${it('Q')}${sb('0')} en surface`, 'start', ACC);
  s += tx(320, 100, `surface de Gauss ${it('S')}${sb('G')} :`, 'start', SUN) + tx(320, 118, `sphère de centre ${it('O')}, de rayon ${it('r')}`, 'start', SUN);
  s += tx(320, 200, `sur ${it('S')}${sb('G')} : ${it('E')} parallèle à ${it('n')},`) + tx(320, 218, `même norme ${it('E')}(${it('r')}) partout`);
  return svg(540, 290, s);
})();

const figVsphere = (() => {
  const ox = 60, oy = 195, R = 90, V1 = 120;
  const curve = sample((t) => [ox + R * t, oy - V1 / t], 1, 4.6);
  return svg(520, 232,
    arr(ox, oy, 495, oy) + tx(499, oy + 4, it('r')) + arr(ox, oy + 5, ox, 30) + tx(ox + 8, 36, it('V')) +
    path([[ox, oy - V1], [ox + R, oy - V1]], ACC) + path(curve, ACC) +
    ln(ox + R, oy, ox + R, oy - V1, C, '4 4') +
    tx(ox + R, oy + 17, R1, 'middle') + tx(ox - 4, oy + 17, '0', 'end') +
    tx(ox + 8, oy - V1 - 9, `${it('V')} = ${it('V')}${sb('1')}`) +
    tx(ox + R + 12, oy - V1 - 2, `${it('V')}${sb('1')} = ${it('KQ')}${sb('0')} / ${R1} = 300 V`) +
    tx(ox + 2 * R + 30, oy - 62, `dehors : ${it('KQ')}${sb('0')} / ${it('r')}`) +
    tx(ox + R / 2, oy - 12, 'métal', 'middle'));
})();

const figDeuxSpheresApres = svg(520, 215,
  circ(130, 110, 63, ACC) + circ(410, 110, 21, SUN) + ln(193, 110, 389, 110) +
  tx(130, 114, `${it('Q')}${sb('1')}`, 'middle', ACC) + tx(410, 78, `${it('Q')}${sb('2')}`, 'middle', SUN) +
  tx(291, 100, `fil : même potentiel ${it('V')}`, 'middle') +
  tx(291, 34, `charge totale : ${it('Q')}${sb('1')} + ${it('Q')}${sb('2')} = ${it('Q')}${sb('0')}`, 'middle') +
  tx(130, 200, `${it('V')} = ${it('KQ')}${sb('1')} / ${R1}`, 'middle') +
  tx(410, 200, `${it('V')} = ${it('KQ')}${sb('2')} / ${R2}`, 'middle'));

const figPointe = (() => {
  let s = circ(120, 112, 63, ACC) + circ(400, 112, 21, SUN);
  for (let k = 0; k < 8; k++) {
    const d = 22.5 + 45 * k;
    s += rad(120, 112, 67, 82, d) + rad(400, 112, 25, 70, d);
  }
  s += tx(120, 116, `${it('Q')}${sb('1')} = 2,25 nC`, 'middle', ACC) + tx(400, 28, `${it('Q')}${sb('2')} = 0,75 nC`, 'middle', SUN);
  s += tx(120, 218, `${it('σ')}${sb('1')} : ${it('E')}${sb('1')} = 2500 V/m`, 'middle');
  s += tx(400, 218, `${it('σ')}${sb('2')} = 3${it('σ')}${sb('1')} : ${it('E')}${sb('2')} = 7500 V/m`, 'middle');
  return svg(520, 234, s);
})();

// ----- Exercice 2 -----
const figSymPaire = (() => {
  const ox = 160, oy = 130, mx = 380, r = 70, a = (50 * Math.PI) / 180;
  const px = ox + r * Math.cos(a), dy = r * Math.sin(a);
  const d = Math.hypot(mx - px, dy), ux = (mx - px) / d, uy = dy / d, L = 60;
  const t1 = [mx + L * ux, oy + L * uy], t2 = [mx + L * ux, oy - L * uy], ts = [mx + 2 * L * ux, oy];
  return svg(560, 265,
    circ(ox, oy, r, ACC) + ln(40, oy, mx, oy, C, '2 4') +
    ln(px, oy - dy, mx, oy, C, '5 4') + ln(px, oy + dy, mx, oy, C, '5 4') +
    arr(mx, oy, t1[0], t1[1]) + arr(mx, oy, t2[0], t2[1]) + arr(mx, oy, ts[0], ts[1], SUN) +
    ln(t1[0], t1[1], ts[0], ts[1], C, '2 3') + ln(t2[0], t2[1], ts[0], ts[1], C, '2 3') +
    dot(ox, oy, C, 2.5) + dot(mx, oy, C, 3) + dot(px, oy - dy, ACC, 3.5) + dot(px, oy + dy, ACC, 3.5) +
    tx(ox - 8, oy + 17, it('O'), 'end') + tx(mx - 2, oy + 22, it('M'), 'middle') +
    tx(px, oy - dy - 10, it('P'), 'middle') + tx(px, oy + dy + 19, `${it('P')}′`, 'middle') +
    tx(t1[0] + 4, t1[1] + 16, `${it('dE')} (de ${it('P')})`) + tx(t2[0] + 4, t2[1] - 8, `${it('dE')}′ (de ${it('P')}′)`) +
    tx(ts[0] + 6, oy + 4, 'somme', 'start', SUN) +
    tx(ox, 36, 'sphère chargée', 'middle', ACC) +
    tx(280, 252, `le plan ${it('Π')} contient ${it('O')} et ${it('M')} : il est vu par la tranche (pointillés)`, 'middle'));
})();

const figZones = (() => {
  const ox = 150, oy = 142;
  let s = circ(ox, oy, 40, ACC) + circ(ox, oy, 72, SUN) + circ(ox, oy, 112, ACC) + dot(ox, oy, C, 2);
  for (const r of [22, 56, 92, 128]) s += circ(ox, oy, r, C, '4 4');
  s += tx(ox, oy - 43, `+${it('Q')}`, 'middle', ACC) + tx(ox, oy - 75, `−${it('Q')}`, 'middle', SUN) + tx(ox, oy - 115, `+${it('Q')}`, 'middle', ACC);
  const lead = (r, y) => {
    const dy = y - oy, x = ox + Math.sqrt(r * r - dy * dy);
    return dot(x, y, C, 2) + ln(x, y, 314, y);
  };
  s += dot(165.6, 126.4, C, 2) + ln(165.6, 126.4, 314, 56) + lead(56, 115) + lead(92, 170) + lead(128, 225);
  s += tx(320, 60, `${it('r')} inférieur à ${R1} : ${QINT} = 0`);
  s += tx(320, 119, `entre ${R1} et ${R2} : ${QINT} = +${it('Q')}`);
  s += tx(320, 174, `entre ${R2} et ${R3} : ${QINT} = +${it('Q')} − ${it('Q')} = 0`);
  s += tx(320, 229, `${it('r')} supérieur à ${R3} : ${QINT} = +${it('Q')} − ${it('Q')} + ${it('Q')} = +${it('Q')}`);
  return svg(610, 288, s);
})();

const figCourbeE3 = (() => {
  const ox = 60, oy = 200, a = 90, b = 180, c = 290, Em = 140;
  const f = (r) => [ox + r, oy - Em * (a / r) * (a / r)];
  return svg(540, 240,
    arr(ox, oy, 510, oy) + tx(514, oy + 4, it('r')) + arr(ox, oy + 5, ox, 30) + tx(ox + 8, 36, it('E')) +
    path([[ox, oy], [ox + a, oy]], ACC) + path(sample(f, a, b), ACC) + path([[ox + b, oy], [ox + c, oy]], ACC) + path(sample(f, c, 440), ACC) +
    ln(ox + a, oy, ox + a, oy - Em, C, '4 4') + ln(ox + b, oy, ox + b, f(b)[1], C, '4 4') + ln(ox + c, oy, ox + c, f(c)[1], C, '4 4') +
    tx(ox + a, oy + 17, R1, 'middle') + tx(ox + b, oy + 17, R2, 'middle') + tx(ox + c, oy + 17, R3, 'middle') + tx(ox - 4, oy + 17, '0', 'end') +
    tx(ox + a + 8, oy - Em + 4, `${it('σ')}${sb('1')} / ${EPS}`) +
    tx(ox + a + 55, oy - 75, `en 1/${it('r')}²`) + tx(ox + c + 40, oy - 26, `en 1/${it('r')}²`) +
    tx(ox + a / 2, oy - 8, '0', 'middle') + tx(ox + (b + c) / 2, oy - 8, '0', 'middle'));
})();

const figCirculation = (() => {
  const ox = 150, oy = 135;
  let s = circ(ox, oy, 45, ACC) + circ(ox, oy, 110, SUN) + dot(ox, oy, C, 2);
  for (const d of [60, 120, 180, 240, 300]) s += rad(ox, oy, 55, 98, d);
  s += arr(ox + 45, oy, ox + 110, oy, C) + tx(ox + 76, oy - 8, it('dl'), 'middle') + tx(ox + 77, oy + 18, `${R1} à ${R2}`, 'middle');
  s += tx(ox, oy + 16, `${it('V')}${sb('1')}`, 'middle', ACC) + tx(ox + 88, oy - 82, `${it('V')}${sb('2')}`, 'start', SUN) + tx(ox + 58, oy - 70, it('E'));
  s += tx(300, 80, `sphère (1) : +${it('Q')}, potentiel ${it('V')}${sb('1')}`, 'start', ACC);
  s += tx(300, 104, `sphère (2) : −${it('Q')}, potentiel ${it('V')}${sb('2')}`, 'start', SUN);
  s += tx(300, 150, `chemin : un rayon, de ${R1} à ${R2}`);
  s += tx(300, 174, `${it('E')} et ${it('dl')} de même sens : ${it('E')}·${it('dl')} = ${it('E')}(${it('r')}) ${it('dr')}`);
  return svg(600, 262, s);
})();

// ----- Exercice 3 -----
const figGaussPlan = svg(600, 235,
  thick(60, 120, 300, 120, ACC) + tx(52, 124, `+${it('σ')}`, 'end', ACC) +
  path([[140, 60], [220, 60], [220, 180], [140, 180], [140, 60]], SUN, '6 4') +
  arr(180, 60, 180, 28) + arr(180, 180, 180, 212) + tx(188, 40, it('E')) + tx(188, 206, it('E')) +
  tx(228, 64, `base : aire ${it('S')}`) + tx(228, 184, `base : aire ${it('S')}`) +
  tx(350, 80, 'cylindre de Gauss à cheval sur le plan', 'start', SUN) +
  tx(350, 110, `flux latéral nul (${it('E')} longe la paroi)`) +
  tx(350, 140, `flux des deux bases : 2 ${it('E S')}`) +
  tx(350, 170, `charge intérieure : ${it('σ S')}`));

const figSuperposition = svg(560, 262,
  zAxis + thick(130, 170, 330, 170, ACC) + thick(130, 90, 330, 90, SUN) +
  tx(124, 174, `+${it('σ')}`, 'end', ACC) + tx(124, 94, `−${it('σ')}`, 'end', SUN) +
  arr(200, 75, 200, 45, ACC) + arr(260, 45, 260, 75, SUN) +
  arr(200, 150, 200, 110, ACC) + arr(260, 150, 260, 110, SUN) +
  arr(200, 185, 200, 215, ACC) + arr(260, 215, 260, 185, SUN) +
  tx(345, 64, `${it('z')} supérieur à ${it('e')} : opposés, ${it('E')} = 0`) +
  tx(345, 134, `entre : même sens, ${it('E')} = ${it('σ')}/${EPS}`) +
  tx(345, 204, `${it('z')} négatif : opposés, ${it('E')} = 0`) +
  tx(130, 252, `bleu : champ du plan +${it('σ')}`, 'start', ACC) + tx(330, 252, `jaune : champ du plan −${it('σ')}`, 'start', SUN));

const figEquipot = (() => {
  let s = zAxis + thick(130, 170, 390, 170, ACC) + thick(130, 90, 390, 90, SUN);
  for (const x of [170, 230, 290, 350]) s += arr(x, 164, x, 97);
  for (const y of [150, 130, 110]) s += ln(120, y, 400, y, C, '5 4');
  s += tx(410, 174, `${it('z')} = 0 : ${it('V')}${sb('+')}`, 'start', ACC) + tx(410, 94, `${it('z')} = ${it('e')} : ${it('V')}${sb('−')}`, 'start', SUN);
  s += tx(410, 134, `plans ${it('z')} = cste`);
  s += tx(260, 222, `${it('V')} diminue quand on suit les flèches (${it('E')})`, 'middle');
  return svg(560, 240, s);
})();

const figEcartement = (() => {
  let s = thick(50, 175, 230, 175, ACC) + thick(50, 155, 230, 155, SUN) + thick(320, 175, 500, 175, ACC) + thick(320, 115, 500, 115, SUN);
  for (const x of [80, 140, 200]) s += arr(x, 172, x, 159);
  for (const x of [350, 410, 470]) s += arr(x, 171, x, 120);
  s += tx(238, 159, `−${it('Q')}`, 'start', SUN) + tx(238, 181, `+${it('Q')}`, 'start', ACC);
  s += tx(508, 119, `−${it('Q')}`, 'start', SUN) + tx(508, 179, `+${it('Q')}`, 'start', ACC);
  s += tx(140, 40, `avant : distance ${it('e')}`, 'middle') + tx(410, 40, `après : distance 3${it('e')}`, 'middle');
  s += tx(140, 208, `${it('U')}${sb('0')} = ${it('E e')} = 300 V`, 'middle') + tx(410, 208, `${it('U')}′ = ${it('E')} × 3${it('e')} = 900 V`, 'middle');
  s += tx(280, 236, `${it('Q')}, ${it('σ')} et ${it('E')} ne changent pas : seule la distance change`, 'middle');
  return svg(560, 248, s);
})();

const figForce = svg(560, 250,
  thick(120, 195, 380, 195, ACC) + thick(120, 165, 380, 165, SUN, '7 5') + thick(120, 95, 380, 95, SUN) +
  arr(160, 188, 160, 125, ACC) + arr(340, 188, 340, 125, ACC) +
  arr(220, 95, 220, 137) + tx(228, 132, it('F')) +
  arr(290, 95, 290, 53, SUN) + tx(298, 62, `${it('F')}${sb('op')}`, 'start', SUN) +
  darr(100, 165, 100, 95) + tx(92, 134, `2${it('e')}`, 'end') +
  arr(40, 225, 40, 185) + tx(46, 190, it('z')) +
  tx(400, 99, `−${it('Q')} (position finale)`, 'start', SUN) +
  tx(400, 130, `champ de l'armature +`, 'start', ACC) + tx(400, 148, `seule : ${it('σ')}/2${EPS}`, 'start', ACC) +
  tx(400, 173, 'position initiale', 'start', SUN) +
  tx(400, 199, `+${it('Q')}`, 'start', ACC));

// ----- Exercice 4 -----
const figPlansCoax = svg(600, 240,
  circ(140, 120, 30, ACC) + circ(140, 120, 90, SUN) + dot(140, 120, C, 2.5) +
  ln(44.7, 175, 243.9, 60, C, '5 4') + arr(192, 90, 224.9, 71) + dot(192, 90, C, 3) +
  tx(134, 138, it('O'), 'end') + tx(196, 108, it('M')) + tx(232, 88, it('E')) + tx(36, 196, `${it('Π')}${sb('1')}`) +
  tx(290, 70, `${it('Π')}${sb('1')} : plan contenant l'axe (${it('Oz')}) et ${it('M')},`) + tx(290, 88, 'vu par la tranche') +
  tx(290, 124, `${it('Π')}${sb('2')} : plan de la feuille, perpendiculaire`) + tx(290, 142, `à l'axe, passant par ${it('M')}`) +
  tx(290, 178, `${it('E')} est dans ${it('Π')}${sb('1')} et dans ${it('Π')}${sb('2')} : il est radial`) +
  tx(140, 232, 'vue en coupe', 'middle'));

const figGaussCyl = svg(540, 270,
  arr(30, 130, 505, 130, C, '8 3 2 3') + tx(511, 134, it('z')) +
  ln(40, 120, 480, 120, ACC) + ln(40, 140, 480, 140, ACC) +
  ln(40, 50, 480, 50, SUN) + ln(40, 210, 480, 210, SUN) +
  path([[180, 92], [340, 92]], C, '6 4') + path([[180, 168], [340, 168]], C, '6 4') +
  ell(180, 130, 9, 38, C, '6 4') + ell(340, 130, 9, 38, C, '6 4') +
  arr(220, 92, 220, 64) + arr(300, 92, 300, 64) + arr(220, 168, 220, 196) + arr(300, 168, 300, 196) + tx(228, 74, it('E')) +
  arr(349, 105, 382, 105, SUN) + tx(386, 109, it('n'), 'start', SUN) +
  arr(260, 92, 260, 70, SUN) + tx(266, 84, it('n'), 'start', SUN) +
  darr(180, 30, 340, 30) + tx(260, 22, it('h'), 'middle') +
  darr(160, 130, 160, 92) + tx(152, 114, it('r'), 'end') +
  tx(40, 252, `âme : +${it('Q')}`, 'start', ACC) + tx(140, 252, `gaine : −${it('Q')}`, 'start', SUN) +
  tx(250, 252, `pointillés : cylindre de Gauss (${it('r')}, ${it('h')})`));

const figCourbeCoax = (() => {
  const ox = 60, oy = 195, a = 100, b = 270, Em = 130;
  const f = (r) => [ox + r, oy - (Em * a) / r];
  return svg(520, 235,
    arr(ox, oy, 495, oy) + tx(499, oy + 4, it('r')) + arr(ox, oy + 5, ox, 28) + tx(ox + 8, 36, it('E')) +
    path([[ox, oy], [ox + a, oy]], ACC) + path(sample(f, a, b), ACC) + path([[ox + b, oy], [470, oy]], ACC) +
    ln(ox + a, oy, ox + a, oy - Em, C, '4 4') + ln(ox + b, oy, ox + b, f(b)[1], C, '4 4') +
    tx(ox + a, oy + 17, R1, 'middle') + tx(ox + b, oy + 17, R2, 'middle') + tx(ox - 4, oy + 17, '0', 'end') +
    tx(ox + a + 10, oy - Em - 2, `maximum : ${it('E')}(${R1}) = ${it('U')} / (${R1} ln(${R2}/${R1}))`) +
    tx(ox + 190, oy - 85, `en 1/${it('r')}`) +
    tx(ox + a / 2, oy - 8, '0 (métal)', 'middle') + tx(ox + 340, oy - 8, '0 (dehors)', 'middle'));
})();

export default {
  'em-td4': {
    // =====================================================================
    // Exercice 1 : sphère conductrice et partage de charge
    // =====================================================================
    '0.0': [
      { t: String.raw`Le point de départ : aucun courant`,
        b: [
          { p: String.raw`Un conducteur contient des charges libres. « En équilibre électrostatique » veut dire qu'elles n'ont plus aucun mouvement d'ensemble : la densité de courant est nulle partout, $\vec j = \vec 0$. Les quatre propriétés demandées se déduisent de cette seule phrase, dans l'ordre.` },
          { f: String.raw`\vec j = \gamma\,\vec E \quad\text{et}\quad \vec j = \vec 0 \quad\Longrightarrow\quad \vec E_{\text{int}} = \vec 0`, n: String.raw`Loi d'Ohm locale ; la conductivité $\gamma$ d'un conducteur n'est pas nulle, c'est donc le champ qui l'est.` },
        ] },
      { t: String.raw`Du champ nul au potentiel uniforme`,
        b: [
          { p: String.raw`Rappel du cours 3 : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$, c'est-à-dire $dV = -\vec E\cdot d\vec l$. Prends deux points $A$ et $B$ du métal et va de l'un à l'autre sans sortir du métal : le champ est nul tout le long du chemin.` },
          { f: String.raw`V_B - V_A = -\int_A^B \vec E_{\text{int}}\cdot d\vec l = 0` },
          { p: String.raw`Tous les points ont le même potentiel : le conducteur est un volume équipotentiel. Uniforme ne veut pas dire nul : la valeur dépend de la charge portée.` },
        ] },
      { t: String.raw`Où sont les charges : Gauss dans le métal`,
        b: [
          { p: String.raw`Trace n'importe quelle petite surface fermée entièrement dans le métal. Le champ est nul en chacun de ses points, donc son flux est nul, donc la charge qu'elle contient est nulle.` },
          { f: String.raw`\oiint_{S_G} \vec E_{\text{int}}\cdot\vec n\,dS = 0 = \frac{Q_{\text{int}}}{\varepsilon_0} \quad\Longrightarrow\quad \rho_{\text{int}} = 0` },
          { svg: figConducteur, cap: String.raw`Un conducteur chargé à l'équilibre : rien dans le volume, tout en surface.` },
          { p: String.raw`Si le conducteur porte une charge, elle ne peut se trouver qu'au seul endroit qui reste : la surface, avec une densité surfacique $\sigma$ (en $\mathrm{C\cdot m^{-2}}$).` },
        ] },
      { t: String.raw`Le champ juste à l'extérieur : théorème de Coulomb`,
        b: [
          { p: String.raw`Direction : la surface du conducteur est une équipotentielle, et le champ est toujours perpendiculaire aux équipotentielles. Juste dehors, $\vec E$ est donc normal à la surface.` },
          { p: String.raw`Norme : applique Gauss à un tout petit cylindre à cheval sur la surface, de base $dS$. La base intérieure est dans le métal (champ nul), la paroi latérale est longée par le champ (flux nul). Il ne reste que la base extérieure.` },
          { f: String.raw`E_{\text{ext}}\,dS = \frac{\sigma\,dS}{\varepsilon_0} \quad\Longrightarrow\quad \vec E_{\text{ext}} = \frac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}` },
          { warn: String.raw`Le plan chargé seul donne $\frac{\sigma}{2\varepsilon_0}$ parce que le flux sort par les deux bases. Ici il ne sort que d'un côté : le facteur 2 disparaît.` },
        ] },
    ],

    '0.1': [
      { t: String.raw`Ce qu'on cherche, et le chemin pour y arriver`,
        b: [
          { p: String.raw`On veut le potentiel $V_1$ de la sphère, puis $C_1 = \dfrac{Q_0}{V_1}$. Le potentiel se déduit du champ : il faut donc d'abord le champ créé par la sphère à l'extérieur. La distribution est très symétrique : l'outil est le théorème de Gauss.` },
          { list: [
            String.raw`Symétries : direction de $\vec E$.`,
            String.raw`Invariances : variables dont dépend sa norme.`,
            String.raw`Surface de Gauss, flux, charge intérieure : expression de $E$.`,
            String.raw`Passage au potentiel par $dV = -\vec E\cdot d\vec l$, puis valeur en $r = R_1$.`,
          ] },
          { p: String.raw`Répartition de la charge : elle est en surface (question précédente). La sphère est seule dans le vide, aucune direction n'est privilégiée : $\sigma$ est uniforme, $\sigma = \dfrac{Q_0}{4\pi R_1^2}$.` },
        ] },
      { t: String.raw`Symétries : la direction du champ`,
        b: [
          { p: String.raw`Règle du cours 2 : si un plan de symétrie des charges passe par le point $M$, alors $\vec E(M)$ appartient à ce plan. Le plan doit passer par $M$.` },
          { p: String.raw`Prends un point $M$ hors de la sphère. Tout plan qui contient le centre $O$ coupe la sphère uniformément chargée en deux moitiés images l'une de l'autre. Tous les plans qui contiennent $O$ et $M$ sont donc des plans de symétrie passant par $M$. Le schéma en montre deux.` },
          { svg: figPlansSphere, cap: String.raw`Deux plans de symétrie passant par $M$ : la feuille ($\Pi_1$) et le plan perpendiculaire à la feuille qui contient $(OM)$ ($\Pi_2$).` },
          { p: String.raw`$\vec E(M)$ doit être à la fois dans $\Pi_1$ et dans $\Pi_2$ : il est sur leur intersection, la droite $(OM)$. En coordonnées sphériques de centre $O$, c'est la direction de $\vec u_r$.` },
        ] },
      { t: String.raw`Invariances : la variable dont dépend le champ`,
        b: [
          { p: String.raw`Fais tourner $M$ autour de $O$ en gardant $r = OM$ fixe (tu changes $\theta$ ou $\varphi$) : $M$ voit toujours la même sphère chargée. La norme du champ ne dépend donc ni de $\theta$ ni de $\varphi$, seulement de $r$.` },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
        ] },
      { t: String.raw`Choisir la surface de Gauss`,
        b: [
          { p: String.raw`Il faut une surface fermée passant par $M$ sur laquelle le flux se calcule sans intégrale compliquée : $\vec E$ doit y être parallèle à la normale et de norme constante. Puisque $\vec E = E(r)\,\vec u_r$, c'est la sphère $S_G$ de centre $O$ et de rayon $r$, avec ici $r \gt R_1$.` },
          { svg: figGaussSphere, cap: String.raw`La surface de Gauss (pointillés) entoure toute la sphère $S_1$. La normale sortante est $\vec n = \vec u_r$.` },
        ] },
      { t: String.raw`Calculer le flux`,
        b: [
          { f: String.raw`\Phi = \oiint_{S_G} \vec E\cdot\vec n\,dS = \oiint_{S_G} E(r)\,\vec u_r\cdot\vec u_r\,dS = E(r)\oiint_{S_G} dS = E(r)\times 4\pi r^2` },
          { list: [
            String.raw`Deuxième égalité : on remplace $\vec E$ par $E(r)\,\vec u_r$ et $\vec n$ par $\vec u_r$ ; $\vec u_r\cdot\vec u_r = 1$.`,
            String.raw`Troisième égalité : sur $S_G$, $r$ est le même partout, donc $E(r)$ est une constante qui sort de l'intégrale.`,
            String.raw`Dernière égalité : il reste l'aire de la sphère de rayon $r$, soit $4\pi r^2$.`,
          ] },
        ] },
      { t: String.raw`Charge intérieure et expression du champ`,
        b: [
          { p: String.raw`Pour $r \gt R_1$, la surface de Gauss contient toute la sphère $S_1$ : $Q_{\text{int}} = Q_0$. Théorème de Gauss : $\Phi = \dfrac{Q_{\text{int}}}{\varepsilon_0}$.` },
          { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q_0}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q_0}{4\pi\varepsilon_0\,r^2} = \frac{K Q_0}{r^2}` },
          { p: String.raw`C'est exactement le champ d'une charge ponctuelle $Q_0$ placée en $O$ : voilà d'où vient la phrase du corrigé. Elle n'est vraie que dehors. Pour $r \lt R_1$ on est dans le métal : $\vec E = \vec 0$ (et Gauss le confirme, car $Q_{\text{int}} = 0$).` },
        ] },
      { t: String.raw`Du champ au potentiel`,
        b: [
          { p: String.raw`Le long d'un rayon, $d\vec l = dr\,\vec u_r$, donc $dV = -\vec E\cdot d\vec l = -E(r)\,dr$. On intègre depuis le point à la distance $r$ jusqu'à l'infini, où $V = 0$ par convention de l'énoncé.` },
          { f: String.raw`V(\infty) - V(r) = -\int_r^{\infty} \frac{K Q_0}{r'^2}\,dr' = -\left[-\frac{K Q_0}{r'}\right]_r^{\infty} = -\frac{K Q_0}{r}`, n: String.raw`Une primitive de $\frac{1}{r'^2}$ est $-\frac{1}{r'}$, qui vaut 0 à l'infini.` },
          { f: String.raw`V(r) = \frac{K Q_0}{r}\ \ (r \ge R_1) \qquad\Longrightarrow\qquad V_1 = V(R_1) = \frac{K Q_0}{R_1} = \frac{Q_0}{4\pi\varepsilon_0 R_1}` },
          { svg: figVsphere, cap: String.raw`Le potentiel est continu en $r = R_1$ et reste égal à $V_1$ dans tout le métal (volume équipotentiel).` },
        ] },
      { t: String.raw`Valeurs numériques et capacité`,
        b: [
          { f: String.raw`V_1 = \frac{9\cdot 10^{9}\times 3\cdot 10^{-9}}{9\cdot 10^{-2}} = \frac{27}{9\cdot 10^{-2}} = 3\cdot 10^{2} = 300\ \mathrm{V}`, n: String.raw`Au numérateur $10^{9}\times 10^{-9} = 1$ ; convertis $R_1 = 9\ \mathrm{cm} = 9\cdot 10^{-2}\ \mathrm{m}$.` },
          { f: String.raw`C_1 = \frac{Q_0}{V_1} = Q_0\times\frac{R_1}{K Q_0} = \frac{R_1}{K} = 4\pi\varepsilon_0 R_1`, n: String.raw`$Q_0$ se simplifie : la capacité ne dépend que de la géométrie.` },
          { f: String.raw`C_1 = \frac{9\cdot 10^{-2}}{9\cdot 10^{9}} = 10^{-2-9} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
          { p: String.raw`Contrôle par la définition : $\dfrac{Q_0}{V_1} = \dfrac{3\cdot 10^{-9}}{3\cdot 10^{2}} = 10^{-11}\ \mathrm{F}$. Quelques picofarads pour un objet de quelques centimètres : c'est le bon ordre de grandeur.` },
        ] },
    ],

    '0.2': [
      { t: String.raw`Traduire l'énoncé en deux équations`,
        b: [
          { list: [
            String.raw`« Reliées par un fil conducteur » : les deux sphères et le fil forment un seul conducteur à l'équilibre, donc un seul potentiel $V$.`,
            String.raw`« $S_2$ initialement neutre », rien n'est relié à l'extérieur : l'ensemble est isolé, la charge totale reste $Q_0 + 0$.`,
            String.raw`« Assez éloignées pour ne pas s'influencer » : chacune garde le potentiel d'une sphère seule, $V = \dfrac{KQ}{R}$ (résultat établi à la question précédente).`,
          ] },
          { svg: figDeuxSpheresApres, cap: String.raw`Après le branchement : deux inconnues $Q_1$ et $Q_2$, deux relations.` },
          { f: String.raw`\frac{K Q_1}{R_1} = \frac{K Q_2}{R_2} \qquad\text{et}\qquad Q_1 + Q_2 = Q_0` },
        ] },
      { t: String.raw`Résoudre le système`,
        b: [
          { p: String.raw`De la première relation, on simplifie par $K$ et on isole $Q_2$. On reporte ensuite dans la seconde.` },
          { f: String.raw`Q_2 = Q_1\,\frac{R_2}{R_1} \quad\Longrightarrow\quad Q_1 + Q_1\,\frac{R_2}{R_1} = Q_0 \quad\Longrightarrow\quad Q_1\,\frac{R_1 + R_2}{R_1} = Q_0` },
          { f: String.raw`Q_1 = Q_0\,\frac{R_1}{R_1 + R_2} \qquad\qquad Q_2 = Q_0 - Q_1 = Q_0\,\frac{R_2}{R_1 + R_2}` },
        ] },
      { t: String.raw`Les charges, à la main`,
        b: [
          { p: String.raw`Les rapports de rayons n'ont pas d'unité : tu peux laisser les rayons en centimètres.` },
          { f: String.raw`\frac{R_1}{R_1 + R_2} = \frac{9}{9 + 3} = \frac{3}{4} \qquad \frac{R_2}{R_1 + R_2} = \frac{3}{12} = \frac{1}{4}` },
          { f: String.raw`Q_1 = \frac{3}{4}\times 3\ \mathrm{nC} = 2{,}25\ \mathrm{nC} \qquad Q_2 = \frac{1}{4}\times 3\ \mathrm{nC} = 0{,}75\ \mathrm{nC}` },
          { p: String.raw`Contrôle : $2{,}25 + 0{,}75 = 3\ \mathrm{nC}$, la charge totale est bien conservée.` },
        ] },
      { t: String.raw`Le potentiel commun`,
        b: [
          { f: String.raw`V = \frac{K Q_1}{R_1} = \frac{K}{R_1}\times Q_0\,\frac{R_1}{R_1 + R_2} = \frac{K Q_0}{R_1 + R_2}` },
          { f: String.raw`V = \frac{9\cdot 10^{9}\times 3\cdot 10^{-9}}{12\cdot 10^{-2}} = \frac{27}{0{,}12} = \frac{2700}{12} = 225\ \mathrm{V}`, n: String.raw`$2700 = 12\times 225$, car $12\times 200 = 2400$ et $12\times 25 = 300$.` },
          { p: String.raw`Contrôle avec l'autre sphère : $\dfrac{K Q_2}{R_2} = \dfrac{9\cdot 10^{9}\times 0{,}75\cdot 10^{-9}}{3\cdot 10^{-2}} = \dfrac{6{,}75}{0{,}03} = 225\ \mathrm{V}$. Le potentiel a baissé de 300 à 225 V : normal, la même charge s'étale sur un conducteur plus grand.` },
        ] },
      { t: String.raw`Lire le résultat`,
        b: [
          { p: String.raw`La capacité de l'ensemble est $C = \dfrac{Q_0}{V} = \dfrac{R_1 + R_2}{K} = 4\pi\varepsilon_0\,(R_1 + R_2)$ : c'est $C_1 + C_2$, comme deux condensateurs en parallèle (même potentiel).` },
          { warn: String.raw`Le fil égalise les potentiels, pas les charges. À potentiel égal, $Q = \dfrac{R\,V}{K}$ est proportionnelle au rayon : la sphère trois fois plus grande porte trois fois plus de charge.` },
        ] },
    ],

    '0.3': [
      { t: String.raw`Relier le potentiel à la densité surfacique`,
        b: [
          { p: String.raw`Sur chaque sphère la charge est uniforme : charge = densité $\times$ aire, avec l'aire $4\pi R^2$. On remplace $Q$ dans le potentiel d'une sphère seule.` },
          { f: String.raw`Q = 4\pi R^2\,\sigma \quad\Longrightarrow\quad V = \frac{Q}{4\pi\varepsilon_0 R} = \frac{4\pi R^2\,\sigma}{4\pi\varepsilon_0 R} = \frac{\sigma R}{\varepsilon_0}` },
        ] },
      { t: String.raw`Comparer les densités`,
        b: [
          { p: String.raw`Les deux sphères sont au même potentiel $V$ :` },
          { f: String.raw`\frac{\sigma_1 R_1}{\varepsilon_0} = \frac{\sigma_2 R_2}{\varepsilon_0} \quad\Longrightarrow\quad \sigma_1 R_1 = \sigma_2 R_2 \quad\Longrightarrow\quad \frac{\sigma_2}{\sigma_1} = \frac{R_1}{R_2} = \frac{9}{3} = 3` },
          { p: String.raw`La petite sphère a une densité trois fois plus forte. Ce n'est pas contradictoire avec $Q_2 \lt Q_1$ : elle a trois fois moins de charge, mais sur une aire neuf fois plus petite.` },
        ] },
      { t: String.raw`Le champ à la surface de chaque sphère`,
        b: [
          { p: String.raw`Théorème de Coulomb (première question) : juste dehors, $E = \dfrac{\sigma}{\varepsilon_0}$. Or $V = \dfrac{\sigma R}{\varepsilon_0}$, donc $\dfrac{\sigma}{\varepsilon_0} = \dfrac{V}{R}$ : pas besoin de calculer $\sigma$.` },
          { f: String.raw`E_1 = \frac{V}{R_1} = \frac{225}{9\cdot 10^{-2}} = 25\cdot 10^{2} = 2500\ \mathrm{V\cdot m^{-1}} \qquad E_2 = \frac{V}{R_2} = \frac{225}{3\cdot 10^{-2}} = 75\cdot 10^{2} = 7500\ \mathrm{V\cdot m^{-1}}`, n: String.raw`$225 = 9\times 25 = 3\times 75$.` },
          { p: String.raw`Contrôle avec le champ de Gauss $E = \dfrac{KQ}{R^2}$ pris en $r = R_1$ : $\dfrac{9\cdot 10^{9}\times 2{,}25\cdot 10^{-9}}{81\cdot 10^{-4}} = \dfrac{20{,}25}{81}\cdot 10^{4} = 0{,}25\cdot 10^{4} = 2500\ \mathrm{V\cdot m^{-1}}$.` },
        ] },
      { t: String.raw`L'effet retrouvé : l'effet de pointe`,
        b: [
          { svg: figPointe, cap: String.raw`Même potentiel, mais un champ trois fois plus fort sur la sphère trois fois plus petite.` },
          { p: String.raw`À potentiel donné, $\sigma$ et $E$ varient comme $\dfrac{1}{R}$ : plus le rayon de courbure est petit, plus le champ est intense. Une pointe se comporte comme une sphère de très petit rayon : c'est l'effet de pointe (paratonnerre).` },
        ] },
    ],

    // =====================================================================
    // Exercice 2 : trois sphères concentriques
    // =====================================================================
    '1.0': [
      { t: String.raw`Ce qu'on cherche, et la méthode`,
        b: [
          { p: String.raw`Avant tout calcul, on veut la forme du champ. La méthode du cours 2 a deux temps : les symétries donnent la direction de $\vec E$, les invariances donnent les variables dont dépend sa norme. On travaille en coordonnées sphériques $(r, \theta, \varphi)$ de centre $O$, avec la base $(\vec u_r, \vec u_\theta, \vec u_\varphi)$.` },
        ] },
      { t: String.raw`Symétries : pourquoi le champ est radial`,
        b: [
          { p: String.raw`Prends un point $M$ quelconque et un plan $\Pi$ contenant $O$ et $M$. Chacune des trois sphères est uniformément chargée et centrée sur $O$ : $\Pi$ la coupe en deux moitiés images l'une de l'autre, avec les mêmes charges. $\Pi$ est donc un plan de symétrie des charges, et il passe par $M$.` },
          { svg: figSymPaire, cap: String.raw`À chaque charge en $P$ correspond la même charge en $P'$, son image par rapport à $\Pi$. Leurs deux champs en $M$ ont une somme contenue dans $\Pi$.` },
          { p: String.raw`C'est vrai pour toutes les paires de points, donc $\vec E(M)$ est dans $\Pi$. Et c'est vrai pour tous les plans contenant $O$ et $M$ : $\vec E(M)$ est sur leur intersection commune, la droite $(OM)$. Il est porté par $\vec u_r$.` },
          { warn: String.raw`Un plan de symétrie qui ne passe pas par $M$ ne dit rien sur le champ en $M$. Choisis toujours tes plans à partir du point où tu veux le champ.` },
        ] },
      { t: String.raw`Invariances : de quoi dépend la norme`,
        b: [
          { p: String.raw`Fais tourner tout le système autour de $O$, d'un angle quelconque : les trois sphères se retrouvent identiques à elles-mêmes. Autrement dit, si tu déplaces $M$ à $r$ fixé (en changeant $\theta$ ou $\varphi$), il voit la même distribution.` },
          { list: [
            String.raw`Invariance par rotation selon $\theta$ : $E$ ne dépend pas de $\theta$.`,
            String.raw`Invariance par rotation selon $\varphi$ : $E$ ne dépend pas de $\varphi$.`,
          ] },
        ] },
      { t: String.raw`Conclusion`,
        b: [
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
          { p: String.raw`$E(r)$ est ici une valeur algébrique : positive si le champ s'éloigne de $O$, négative s'il pointe vers $O$. C'est le théorème de Gauss qui donnera son signe et sa valeur dans chaque zone.` },
        ] },
    ],

    '1.1': [
      { t: String.raw`Surface de Gauss et flux`,
        b: [
          { p: String.raw`Le champ est radial et sa norme ne dépend que de $r$ : on prend pour surface de Gauss $S_G$ la sphère de centre $O$ et de rayon $r$ passant par $M$. C'est le même choix, pour la même raison, qu'à l'exercice 1 (voir son schéma) : sur $S_G$, $\vec E$ est parallèle à la normale $\vec n = \vec u_r$ et $E(r)$ est constant.` },
          { f: String.raw`\Phi = \oiint_{S_G} \vec E\cdot\vec n\,dS = E(r)\oiint_{S_G} dS = 4\pi r^2\,E(r)` },
          { p: String.raw`Cette expression du flux est valable dans les quatre zones. Seule la charge intérieure va changer.` },
        ] },
      { t: String.raw`Compter la charge intérieure, zone par zone`,
        b: [
          { p: String.raw`Les charges sont uniquement sur les trois surfaces $r = R_1$, $r = R_2$ et $r = R_3$. Pour un rayon $r$ donné, $Q_{\text{int}}$ est la somme algébrique des charges des sphères de rayon plus petit que $r$.` },
          { svg: figZones, cap: String.raw`Une surface de Gauss (pointillés) par zone : on additionne les charges des sphères qu'elle entoure.` },
          { warn: String.raw`Les sphères extérieures à la surface de Gauss existent toujours, mais elles ne comptent pas dans $Q_{\text{int}}$. Une sphère uniformément chargée ne crée aucun champ à l'intérieur d'elle-même.` },
        ] },
      { t: String.raw`Les quatre champs`,
        b: [
          { p: String.raw`On écrit $4\pi r^2\,E(r) = \dfrac{Q_{\text{int}}}{\varepsilon_0}$ et on isole $E(r)$ en divisant par $4\pi r^2$.` },
          { list: [
            String.raw`$r \lt R_1$ : $4\pi r^2\,E = 0$, donc $\vec E = \vec 0$.`,
            String.raw`$R_1 \lt r \lt R_2$ : $4\pi r^2\,E = \dfrac{Q}{\varepsilon_0}$, donc $\vec E = \dfrac{Q}{4\pi\varepsilon_0\,r^2}\,\vec u_r$.`,
            String.raw`$R_2 \lt r \lt R_3$ : $4\pi r^2\,E = \dfrac{Q - Q}{\varepsilon_0} = 0$, donc $\vec E = \vec 0$.`,
            String.raw`$r \gt R_3$ : $4\pi r^2\,E = \dfrac{Q - Q + Q}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0}$, donc $\vec E = \dfrac{Q}{4\pi\varepsilon_0\,r^2}\,\vec u_r$.`,
          ] },
          { p: String.raw`Comme $Q \gt 0$, le champ est dirigé selon $+\vec u_r$ là où il n'est pas nul : il s'éloigne de $O$.` },
        ] },
      { t: String.raw`Faire apparaître la densité $\sigma_1$`,
        b: [
          { p: String.raw`La sphère (1) porte $+Q$ répartie uniformément sur son aire $4\pi R_1^2$ : $\sigma_1 = \dfrac{Q}{4\pi R_1^2}$, soit $Q = 4\pi R_1^2\,\sigma_1$. On remplace $Q$ dans le champ de la deuxième zone et on simplifie par $4\pi$.` },
          { f: String.raw`\vec E = \frac{4\pi R_1^2\,\sigma_1}{4\pi\varepsilon_0\,r^2}\,\vec u_r = \frac{\sigma_1 R_1^2}{\varepsilon_0\,r^2}\,\vec u_r \qquad (R_1 \lt r \lt R_2)` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { svg: figCourbeE3, cap: String.raw`Allure de $E(r)$ : le champ saute à chaque surface chargée et décroît en $1/r^2$ entre deux sauts.` },
          { list: [
            String.raw`Juste au-dessus de la sphère (1), $r = R_1$ : $E = \dfrac{\sigma_1 R_1^2}{\varepsilon_0 R_1^2} = \dfrac{\sigma_1}{\varepsilon_0}$. C'est le théorème de Coulomb.`,
            String.raw`Dans la zone 3, le champ est nul : toutes les lignes de champ parties de (1) s'arrêtent sur (2). Les sphères (1) et (2) sont en influence totale, c'est un condensateur.`,
            String.raw`Très loin ($r \gt R_3$), on voit une charge totale $+Q$ : on retrouve le champ d'une charge ponctuelle $Q$ en $O$.`,
          ] },
        ] },
    ],

    '1.2': [
      { t: String.raw`La relation entre tension et champ`,
        b: [
          { p: String.raw`Rappel : $dV = -\vec E\cdot d\vec l$. On intègre de l'armature (1) à l'armature (2), puis on change de signe pour faire apparaître $U = V_1 - V_2$.` },
          { f: String.raw`V_2 - V_1 = -\int_1^2 \vec E\cdot d\vec l \quad\Longrightarrow\quad U = V_1 - V_2 = +\int_1^2 \vec E\cdot d\vec l` },
          { p: String.raw`La circulation ne dépend pas du chemin : on choisit le plus simple, une ligne de champ. Ici c'est un rayon, parcouru de $r = R_1$ à $r = R_2$.` },
        ] },
      { t: String.raw`Mettre en place l'intégrale`,
        b: [
          { svg: figCirculation, cap: String.raw`On suit un rayon de l'armature positive vers l'armature négative, dans le sens du champ.` },
          { p: String.raw`Sur le rayon, $d\vec l = dr\,\vec u_r$ et le champ est celui de la deuxième zone, $\vec E = \dfrac{Q}{4\pi\varepsilon_0 r^2}\,\vec u_r$. Le produit scalaire vaut $\vec E\cdot d\vec l = \dfrac{Q}{4\pi\varepsilon_0 r^2}\,dr$.` },
        ] },
      { t: String.raw`Calculer l'intégrale`,
        b: [
          { f: String.raw`U = \int_{R_1}^{R_2} \frac{Q}{4\pi\varepsilon_0\,r^2}\,dr = \frac{Q}{4\pi\varepsilon_0}\int_{R_1}^{R_2} \frac{dr}{r^2}`, n: String.raw`On sort les constantes.` },
          { f: String.raw`\int_{R_1}^{R_2} \frac{dr}{r^2} = \left[-\frac{1}{r}\right]_{R_1}^{R_2} = -\frac{1}{R_2} + \frac{1}{R_1} = \frac{1}{R_1} - \frac{1}{R_2}`, n: String.raw`Primitive de $\frac{1}{r^2}$ : $-\frac{1}{r}$.` },
          { f: String.raw`U = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \frac{Q}{4\pi\varepsilon_0}\times\frac{R_2 - R_1}{R_1 R_2} = \frac{Q\,(R_2 - R_1)}{4\pi\varepsilon_0\,R_1 R_2}`, n: String.raw`Réduction au même dénominateur $R_1 R_2$.` },
        ] },
      { t: String.raw`En déduire la capacité`,
        b: [
          { p: String.raw`Définition : $Q = C\,U$, où $Q$ est la charge de l'armature positive. Diviser par une fraction, c'est multiplier par son inverse.` },
          { f: String.raw`C = \frac{Q}{U} = Q\times\frac{4\pi\varepsilon_0\,R_1 R_2}{Q\,(R_2 - R_1)} = \frac{4\pi\varepsilon_0\,R_1 R_2}{R_2 - R_1}` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { list: [
            String.raw`Signe : $R_2 \gt R_1$, donc $U \gt 0$ et $C \gt 0$. L'armature positive est bien au potentiel le plus élevé.`,
            String.raw`$Q$ s'est simplifiée : $C$ ne dépend que de $\varepsilon_0$ et de la géométrie.`,
            String.raw`Unité : $\varepsilon_0$ est en $\mathrm{F\cdot m^{-1}}$ et $\dfrac{R_1 R_2}{R_2 - R_1}$ est une longueur : on a bien des farads.`,
            String.raw`Cas limite : si $R_2$ devient infini, $\dfrac{1}{R_2}$ disparaît de $U$ et $C = 4\pi\varepsilon_0 R_1$, la capacité de la sphère seule de l'exercice 1.`,
            String.raw`La sphère (3) n'apparaît pas : entre $R_1$ et $R_2$ elle ne crée aucun champ (elle est extérieure à toutes les surfaces de Gauss de cette zone).`,
          ] },
          { warn: String.raw`Si tu écris $V_1 - V_2 = -\int_1^2 \vec E\cdot d\vec l$, tu obtiens $U$ négative et une capacité négative. Une capacité est toujours positive : ce signe doit t'alerter.` },
        ] },
    ],

    '1.3': [
      { t: String.raw`Écrire $R_2$ avec l'épaisseur $e$`,
        b: [
          { p: String.raw`On pose $R_2 = R_1 + e$. Le dénominateur de $C$ devient exactement $e$. Au numérateur, on met $R_1$ en facteur pour faire apparaître le petit nombre $\dfrac{e}{R_1}$.` },
          { f: String.raw`R_1 R_2 = R_1\,(R_1 + e) = R_1^2\left(1 + \frac{e}{R_1}\right) \approx R_1^2 \qquad\text{car}\quad \frac{e}{R_1} \ll 1` },
          { warn: String.raw`On ne néglige $e$ que là où il est ajouté à quelque chose de beaucoup plus grand. Au dénominateur, $R_2 - R_1 = e$ tout seul : il faut le garder, sinon on divise par zéro.` },
        ] },
      { t: String.raw`La capacité approchée`,
        b: [
          { f: String.raw`C = \frac{4\pi\varepsilon_0\,R_1 R_2}{R_2 - R_1} \approx \frac{4\pi\varepsilon_0\,R_1^2}{e} = \frac{\varepsilon_0\,(4\pi R_1^2)}{e} = \frac{\varepsilon_0\,S}{e}`, n: String.raw`$S = 4\pi R_1^2$ est l'aire d'une armature.` },
        ] },
      { t: String.raw`Reconnaître le condensateur plan`,
        b: [
          { p: String.raw`$\dfrac{\varepsilon_0 S}{e}$ est la capacité d'un condensateur plan de surface $S$ et d'épaisseur $e$ (exercice 3). Quand les armatures sont très proches devant leur rayon, un petit morceau de l'une voit l'autre comme un plan parallèle : la courbure ne joue plus.` },
          { p: String.raw`Le champ le confirme : entre les armatures, $r$ varie à peine, donc $E = \dfrac{\sigma_1 R_1^2}{\varepsilon_0 r^2} \approx \dfrac{\sigma_1}{\varepsilon_0}$, uniforme, comme dans un condensateur plan.` },
        ] },
    ],

    // =====================================================================
    // Exercice 3 : condensateur plan
    // =====================================================================
    '2.0': [
      { t: String.raw`La condition « plans infinis »`,
        b: [
          { p: String.raw`Un disque ressemble à un plan infini pour un point qui en est très proche par rapport à sa taille. Il faut donc que la distance entre les armatures soit très petite devant leur rayon : $e \ll a$. Ici $\dfrac{a}{e} = \dfrac{60\ \mathrm{mm}}{1\ \mathrm{mm}} = 60$, la condition est bien remplie.` },
          { p: String.raw`On néglige alors les effets de bord : le champ près du pourtour des disques, où les lignes de champ se bombent.` },
        ] },
      { t: String.raw`D'où vient le champ d'un plan seul`,
        b: [
          { p: String.raw`L'énoncé donne $\dfrac{\sigma}{2\varepsilon_0}$. Voici d'où sort cette valeur (cours 2). Pour un plan infini uniformément chargé, le champ est perpendiculaire au plan et symétrique de part et d'autre. On prend un cylindre de Gauss à cheval sur le plan, de bases d'aire $S$.` },
          { svg: figGaussPlan, cap: String.raw`Plan chargé vu par la tranche. Le flux sort par les deux bases du cylindre.` },
          { f: String.raw`2\,E\,S = \frac{\sigma\,S}{\varepsilon_0} \quad\Longrightarrow\quad E = \frac{\sigma}{2\varepsilon_0}` },
          { p: String.raw`Sens : le champ s'éloigne d'un plan chargé positivement et se dirige vers un plan chargé négativement. Sa norme ne dépend pas de la distance au plan.` },
        ] },
      { t: String.raw`Écrire le champ de chaque armature`,
        b: [
          { list: [
            String.raw`Plan $+\sigma$ en $z = 0$ (le champ le fuit) : $+\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ au-dessus ($z \gt 0$), $-\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ en dessous ($z \lt 0$).`,
            String.raw`Plan $-\sigma$ en $z = e$ (le champ va vers lui) : $+\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ en dessous ($z \lt e$), $-\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ au-dessus ($z \gt e$).`,
          ] },
          { svg: figSuperposition, cap: String.raw`Dans chaque zone, les deux flèches représentent le champ de chaque plan pris seul.` },
        ] },
      { t: String.raw`Additionner zone par zone`,
        b: [
          { p: String.raw`Principe de superposition : le champ total est la somme vectorielle des deux champs.` },
          { list: [
            String.raw`$z \lt 0$ : $-\dfrac{\sigma}{2\varepsilon_0}\vec u_z + \dfrac{\sigma}{2\varepsilon_0}\vec u_z = \vec 0$.`,
            String.raw`$0 \lt z \lt e$ : $\dfrac{\sigma}{2\varepsilon_0}\vec u_z + \dfrac{\sigma}{2\varepsilon_0}\vec u_z = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$.`,
            String.raw`$z \gt e$ : $\dfrac{\sigma}{2\varepsilon_0}\vec u_z - \dfrac{\sigma}{2\varepsilon_0}\vec u_z = \vec 0$.`,
          ] },
          { p: String.raw`Entre les armatures, le champ est uniforme et va de l'armature positive vers l'armature négative. Dehors, il est nul.` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { p: String.raw`Chaque armature est un conducteur : juste à sa surface, le théorème de Coulomb impose $\dfrac{\sigma}{\varepsilon_0}$. C'est bien ce qu'on trouve entre les armatures. Et un champ nul à l'extérieur signifie que toutes les lignes de champ vont d'une armature à l'autre : influence totale.` },
        ] },
    ],

    '2.1': [
      { t: String.raw`L'outil : du champ au potentiel`,
        b: [
          { p: String.raw`On connaît $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$ entre les armatures. On remonte au potentiel par $dV = -\vec E\cdot d\vec l$. Le champ est selon $\vec u_z$, donc seul un déplacement selon $z$ fait varier $V$ : on prend $d\vec l = dz\,\vec u_z$.` },
          { f: String.raw`dV = -\frac{\sigma}{\varepsilon_0}\,\vec u_z\cdot dz\,\vec u_z = -\frac{\sigma}{\varepsilon_0}\,dz` },
        ] },
      { t: String.raw`Intégrer depuis l'armature positive`,
        b: [
          { p: String.raw`On intègre de $z = 0$, où $V = V_+$, jusqu'à une cote $z$ quelconque entre les armatures. $\dfrac{\sigma}{\varepsilon_0}$ est une constante.` },
          { f: String.raw`V(z) - V(0) = -\int_0^{z} \frac{\sigma}{\varepsilon_0}\,dz' = -\frac{\sigma}{\varepsilon_0}\,z \quad\Longrightarrow\quad V(z) = V_+ - \frac{\sigma}{\varepsilon_0}\,z` },
          { p: String.raw`$V$ est une fonction affine de $z$, décroissante : le potentiel baisse quand on avance dans le sens du champ.` },
        ] },
      { t: String.raw`La tension`,
        b: [
          { p: String.raw`L'armature négative est en $z = e$ : $V_- = V(e) = V_+ - \dfrac{\sigma e}{\varepsilon_0}$.` },
          { f: String.raw`U = V_+ - V_- = V(0) - V(e) = \frac{\sigma\,e}{\varepsilon_0} = E\,e` },
          { p: String.raw`$U = E\,e$ : cette relation simple n'est vraie que parce que le champ est uniforme. Elle donne aussi l'unité du champ, le volt par mètre.` },
        ] },
      { t: String.raw`Les surfaces équipotentielles`,
        b: [
          { p: String.raw`Une équipotentielle est l'ensemble des points où $V$ a la même valeur. Ici $V$ ne dépend que de $z$ : $V = \text{cste}$ équivaut à $z = \text{cste}$.` },
          { svg: figEquipot, cap: String.raw`Équipotentielles (pointillés) : des plans parallèles aux armatures, régulièrement espacés car $V$ est affine. Lignes de champ : des droites parallèles à $(Oz)$.` },
          { p: String.raw`Contrôle : les équipotentielles sont perpendiculaires aux lignes de champ, et les armatures elles-mêmes (des conducteurs) sont deux équipotentielles, $V_+$ et $V_-$.` },
        ] },
    ],

    '2.2': [
      { t: String.raw`Ce qu'on cherche : appliquer la méthode « capacité »`,
        b: [
          { p: String.raw`Méthode du cours : charge $Q$ en fonction de $\sigma$, tension $U$ en fonction de $\sigma$, puis $C_0 = \dfrac{Q}{U}$. La densité $\sigma$ doit disparaître du résultat.` },
          { list: [
            String.raw`Charge de l'armature positive : densité $\times$ aire du disque, $Q = \sigma\,S = \sigma\,\pi a^2$.`,
            String.raw`Tension (question précédente) : $U = \dfrac{\sigma e}{\varepsilon_0}$.`,
          ] },
        ] },
      { t: String.raw`Former le rapport`,
        b: [
          { f: String.raw`C_0 = \frac{Q}{U} = \sigma\,\pi a^2\times\frac{\varepsilon_0}{\sigma\,e} = \frac{\varepsilon_0\,\pi a^2}{e}`, n: String.raw`$\sigma$ se simplifie. On retrouve $C = \dfrac{\varepsilon_0 S}{e}$ avec $S = \pi a^2$.` },
        ] },
      { t: String.raw`Application numérique à la main`,
        b: [
          { p: String.raw`Tout en unités SI : $a = 6\cdot 10^{-2}\ \mathrm{m}$, $e = 10^{-3}\ \mathrm{m}$. On écrit $\varepsilon_0$ sous la forme donnée, pour que $\pi$ et $36$ se simplifient.` },
          { f: String.raw`C_0 = \frac{1}{36\pi\cdot 10^{9}}\times\frac{\pi\times(6\cdot 10^{-2})^2}{10^{-3}} = \frac{\pi\times 36\cdot 10^{-4}}{36\pi\cdot 10^{9}\times 10^{-3}}`, n: String.raw`$(6\cdot 10^{-2})^2 = 36\cdot 10^{-4}$.` },
          { f: String.raw`C_0 = \frac{36\cdot 10^{-4}}{36\cdot 10^{6}} = 10^{-4-6} = 10^{-10}\ \mathrm{F} = 100\ \mathrm{pF}`, n: String.raw`$\pi$ se simplifie ; $10^{9}\times 10^{-3} = 10^{6}$ ; $10^{-10}\ \mathrm{F} = 100\cdot 10^{-12}\ \mathrm{F}$.` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { list: [
            String.raw`Unité : $\varepsilon_0$ en $\mathrm{F\cdot m^{-1}}$, fois une aire en $\mathrm{m^2}$, divisée par une longueur en $\mathrm{m}$ : des farads.`,
            String.raw`Ordre de grandeur : le cours donne environ $0{,}9\ \mathrm{pF}$ pour $1\ \mathrm{cm^2}$ à $1\ \mathrm{mm}$. Ici l'aire vaut $\pi\times 36 \approx 113\ \mathrm{cm^2}$, donc environ $113\times 0{,}9 \approx 100\ \mathrm{pF}$.`,
            String.raw`Bon sens : $C_0$ augmente si on agrandit les disques ou si on les rapproche.`,
          ] },
        ] },
    ],

    '2.3': [
      { t: String.raw`La charge`,
        b: [
          { p: String.raw`Définition de la capacité : $Q = C_0\,U_0$.` },
          { f: String.raw`Q = 10^{-10}\times 3\cdot 10^{2} = 3\cdot 10^{-8}\ \mathrm{C} = 30\cdot 10^{-9}\ \mathrm{C} = 30\ \mathrm{nC}` },
        ] },
      { t: String.raw`Le champ entre les armatures`,
        b: [
          { p: String.raw`Le champ est uniforme, donc $U_0 = E\,e$ (question 2).` },
          { f: String.raw`E = \frac{U_0}{e} = \frac{3\cdot 10^{2}}{10^{-3}} = 3\cdot 10^{2+3} = 3\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
          { p: String.raw`Contrôle par l'autre expression : $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0\,\pi a^2}$, et $\varepsilon_0\,\pi a^2 = C_0\,e = 10^{-13}$ SI, d'où $E = \dfrac{3\cdot 10^{-8}}{10^{-13}} = 3\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$.` },
        ] },
      { t: String.raw`L'énergie stockée`,
        b: [
          { p: String.raw`Formule du cours : $W_E = \dfrac{1}{2}\,C\,U^2$. On calcule d'abord le carré : $U_0^2 = (3\cdot 10^{2})^2 = 9\cdot 10^{4}\ \mathrm{V^2}$.` },
          { f: String.raw`W_0 = \frac{1}{2}\times 10^{-10}\times 9\cdot 10^{4} = 4{,}5\cdot 10^{-6}\ \mathrm{J} = 4{,}5\ \mathrm{\mu J}` },
          { p: String.raw`Contrôle avec $W_E = \dfrac{1}{2}\,Q\,U$ : $\dfrac{1}{2}\times 3\cdot 10^{-8}\times 3\cdot 10^{2} = 4{,}5\cdot 10^{-6}\ \mathrm{J}$.` },
        ] },
      { t: String.raw`La tension maximale`,
        b: [
          { p: String.raw`L'air reste isolant tant que le champ ne dépasse pas $E_d$. Comme $E = \dfrac{U}{e}$, la condition $E \le E_d$ s'écrit $U \le E_d\,e$.` },
          { f: String.raw`U_{\max} = E_d\,e = 3\cdot 10^{6}\times 10^{-3} = 3\cdot 10^{3}\ \mathrm{V} = 3000\ \mathrm{V}` },
          { p: String.raw`Sous 300 V, on est à un dixième de la limite, pour la tension comme pour le champ ($3\cdot 10^{5}$ contre $3\cdot 10^{6}\ \mathrm{V\cdot m^{-1}}$).` },
        ] },
    ],

    '2.4': [
      { t: String.raw`Repérer ce qui se conserve`,
        b: [
          { p: String.raw`C'est la première question à te poser dans tout problème de condensateur qu'on déforme. Générateur débranché : les armatures ne sont reliées à rien, les charges n'ont aucun chemin pour partir. La charge $Q = 30\ \mathrm{nC}$ est constante. La tension, elle, n'est plus imposée par personne : elle est libre de changer.` },
          { svg: figEcartement, cap: String.raw`Avant et après l'écartement : mêmes charges, même champ, mais une distance triple.` },
        ] },
      { t: String.raw`Le champ`,
        b: [
          { p: String.raw`Les disques n'ont pas changé de taille : $\sigma = \dfrac{Q}{\pi a^2}$ est inchangée. Le champ entre les armatures ne dépend que de $\sigma$, pas de la distance.` },
          { f: String.raw`E = \frac{\sigma}{\varepsilon_0} = 3\cdot 10^{5}\ \mathrm{V\cdot m^{-1}} \quad\text{(inchangé)}` },
          { p: String.raw`Cela suppose que le modèle des plans infinis tient toujours : $e' = 3\ \mathrm{mm}$ reste très petit devant $a = 60\ \mathrm{mm}$.` },
        ] },
      { t: String.raw`La capacité`,
        b: [
          { p: String.raw`On reprend l'expression de la question 3 avec $e' = 3e$ à la place de $e$.` },
          { f: String.raw`C' = \frac{\varepsilon_0\,\pi a^2}{3e} = \frac{1}{3}\times\frac{\varepsilon_0\,\pi a^2}{e} = \frac{C_0}{3} = \frac{100}{3}\ \mathrm{pF} \approx 33\ \mathrm{pF}` },
        ] },
      { t: String.raw`La tension`,
        b: [
          { f: String.raw`U' = \frac{Q}{C'} = \frac{Q}{C_0/3} = 3\,\frac{Q}{C_0} = 3\,U_0 = 900\ \mathrm{V}` },
          { p: String.raw`Contrôle par le champ : $U' = E\times e' = 3\cdot 10^{5}\times 3\cdot 10^{-3} = 9\cdot 10^{2}\ \mathrm{V}$. Les deux chemins donnent 900 V.` },
          { warn: String.raw`Si le générateur était resté branché, ce serait l'inverse : $U$ imposée à 300 V, et c'est $Q = C'\,U$ qui serait divisée par 3. Lis bien « isolé » ou « branché » avant de commencer.` },
        ] },
    ],

    '2.5': [
      { t: String.raw`La variation d'énergie`,
        b: [
          { p: String.raw`Des trois formes de l'énergie, on prend celle qui contient la grandeur constante, ici $Q$ : $W_E = \dfrac{Q^2}{2C}$. Seule $C$ change.` },
          { f: String.raw`W' = \frac{Q^2}{2C'} = \frac{Q^2}{2\,C_0/3} = 3\,\frac{Q^2}{2C_0} = 3\,W_0 = 3\times 4{,}5 = 13{,}5\ \mathrm{\mu J}` },
          { f: String.raw`\Delta W = W' - W_0 = 3\,W_0 - W_0 = 2\,W_0 = +9\ \mathrm{\mu J}` },
          { p: String.raw`L'énergie du condensateur augmente alors qu'aucun générateur n'est branché : elle ne peut venir que de l'opérateur.` },
        ] },
      { t: String.raw`La force subie par l'armature négative`,
        b: [
          { p: String.raw`Une charge $q$ placée dans un champ $\vec E$ subit $\vec F = q\,\vec E$, où $\vec E$ est le champ créé par les autres charges. Pour l'armature négative, les autres charges sont celles de l'armature positive, qui crée au-dessus d'elle $\dfrac{\sigma}{2\varepsilon_0}\,\vec u_z$ (question 1).` },
          { svg: figForce, cap: String.raw`L'armature négative est attirée vers le bas par l'armature positive. L'opérateur la retient et la tire vers le haut.` },
          { f: String.raw`\vec F = (-Q)\times\frac{\sigma}{2\varepsilon_0}\,\vec u_z = -\frac{Q\,\sigma}{2\varepsilon_0}\,\vec u_z`, n: String.raw`Dirigée selon $-\vec u_z$ : deux armatures de signes opposés s'attirent.` },
        ] },
      { t: String.raw`Valeur de la force`,
        b: [
          { p: String.raw`On reconnaît $\dfrac{\sigma}{\varepsilon_0} = E$, le champ total déjà calculé : cela évite de calculer $\sigma$.` },
          { f: String.raw`F = \frac{Q\,\sigma}{2\varepsilon_0} = \frac{Q\,E}{2} = \frac{3\cdot 10^{-8}\times 3\cdot 10^{5}}{2} = \frac{9\cdot 10^{-3}}{2} = 4{,}5\cdot 10^{-3}\ \mathrm{N}` },
          { p: String.raw`$Q$ et $\sigma$ ne changent pas pendant l'écartement : cette force garde la même valeur du début à la fin.` },
        ] },
      { t: String.raw`Le travail de l'opérateur`,
        b: [
          { p: String.raw`Déplacement lent : l'armature n'acquiert pas d'énergie cinétique, l'opérateur compense exactement la force électrique. Il exerce $\vec F_{\text{op}} = -\vec F = +F\,\vec u_z$. Le déplacement est $(e' - e)\,\vec u_z$, dans le même sens, avec $e' - e = 3e - e = 2e = 2\cdot 10^{-3}\ \mathrm{m}$.` },
          { f: String.raw`W_{\text{op}} = \vec F_{\text{op}}\cdot(e' - e)\,\vec u_z = F\,(e' - e) = 4{,}5\cdot 10^{-3}\times 2\cdot 10^{-3} = 9\cdot 10^{-6}\ \mathrm{J} = 9\ \mathrm{\mu J}`, n: String.raw`Force constante : travail = force $\times$ déplacement. Il est positif, l'opérateur fournit de l'énergie.` },
        ] },
      { t: String.raw`Conclure et vérifier`,
        b: [
          { p: String.raw`$W_{\text{op}} = \Delta W = 9\ \mathrm{\mu J}$ : tout le travail de l'opérateur est stocké sous forme d'énergie électrostatique. Le calcul littéral le montre sans aucun chiffre, avec $C = \dfrac{\varepsilon_0 S}{e}$ et $Q = \sigma S$ :` },
          { f: String.raw`\Delta W = \frac{Q^2}{2}\left(\frac{e'}{\varepsilon_0 S} - \frac{e}{\varepsilon_0 S}\right) = \frac{Q^2}{2\varepsilon_0 S}\,(e' - e) = \frac{Q\,\sigma}{2\varepsilon_0}\,(e' - e) = F\,(e' - e)` },
          { warn: String.raw`Avec le champ total $\frac{\sigma}{\varepsilon_0}$ dans la force, tu trouverais $F = 9\ \mathrm{mN}$ et $W_{\text{op}} = 18\ \mathrm{\mu J}$, le double de $\Delta W$ : l'énergie ne serait pas conservée. Une armature ne se tire pas elle-même ; elle ne subit que le champ de l'autre.` },
        ] },
    ],

    // =====================================================================
    // Exercice 4 : câble coaxial
    // =====================================================================
    '3.0': [
      { t: String.raw`Ce qu'on cherche, et ce que l'énoncé admet`,
        b: [
          { p: String.raw`On veut $E(r)$ entre l'âme et la gaine par le théorème de Gauss. L'énoncé admet $\vec E = E(r)\,\vec u_r$ (coordonnées cylindriques d'axe $(Oz)$). Voici la justification, à savoir refaire : comme $H \gg R_2$, on raisonne comme si le câble était infini.` },
          { svg: figPlansCoax, cap: String.raw`Deux plans de symétrie des charges passant par $M$ : leur intersection est la droite radiale passant par $M$.` },
          { list: [
            String.raw`Symétries : $\vec E(M)$ est dans $\Pi_1$ et dans $\Pi_2$, donc porté par $\vec u_r$.`,
            String.raw`Invariances : par translation selon $z$ (câble très long) et par rotation d'angle $\theta$ autour de l'axe. La norme ne dépend que de $r$.`,
          ] },
        ] },
      { t: String.raw`Choisir la surface de Gauss`,
        b: [
          { p: String.raw`Il faut une surface fermée passant par $M$, sur laquelle le champ est soit perpendiculaire à la surface avec une norme constante, soit tangent. C'est un cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$ quelconque (plus petite que $H$), fermé par deux disques.` },
          { svg: figGaussCyl, cap: String.raw`Câble vu de côté. Sur la paroi latérale, $\vec n = \vec u_r$ est parallèle à $\vec E$ ; sur les disques, $\vec n = \pm\vec u_z$ est perpendiculaire à $\vec E$.` },
        ] },
      { t: String.raw`Calculer le flux, morceau par morceau`,
        b: [
          { list: [
            String.raw`Les deux disques : $\vec E\cdot\vec n = E(r)\,\vec u_r\cdot(\pm\vec u_z) = 0$. Flux nul.`,
            String.raw`La paroi latérale : $\vec E\cdot\vec n = E(r)$, constant car tous ses points sont à la même distance $r$ de l'axe.`,
          ] },
          { f: String.raw`\Phi = 0 + 0 + \iint_{\text{lat}} E(r)\,dS = E(r)\iint_{\text{lat}} dS = E(r)\times 2\pi r\,h`, n: String.raw`Aire latérale d'un cylindre : périmètre $2\pi r$ fois hauteur $h$.` },
        ] },
      { t: String.raw`La charge intérieure entre l'âme et la gaine`,
        b: [
          { p: String.raw`Pour $R_1 \lt r \lt R_2$, le cylindre de Gauss entoure un tronçon d'âme de hauteur $h$, et pas la gaine. L'âme porte $Q$ répartie uniformément sur sa hauteur $H$, soit $\dfrac{Q}{H}$ par mètre. Par proportionnalité :` },
          { f: String.raw`Q_{\text{int}} = \frac{Q}{H}\times h = Q\,\frac{h}{H}` },
        ] },
      { t: String.raw`Appliquer le théorème et isoler $E(r)$`,
        b: [
          { f: String.raw`E(r)\times 2\pi r\,h = \frac{1}{\varepsilon_0}\times Q\,\frac{h}{H} \quad\Longrightarrow\quad E(r) = \frac{Q\,h}{\varepsilon_0\,H\times 2\pi r\,h} = \frac{Q}{2\pi\varepsilon_0\,H\,r}` },
          { p: String.raw`La hauteur $h$ se simplifie : c'est normal, elle a été choisie arbitrairement et le résultat ne peut pas en dépendre. Le champ décroît en $\dfrac{1}{r}$ et va de l'âme vers la gaine ($Q \gt 0$).` },
          { p: String.raw`Contrôle en $r = R_1$ : la densité de l'âme est $\sigma_1 = \dfrac{Q}{2\pi R_1 H}$, donc $E(R_1) = \dfrac{Q}{2\pi\varepsilon_0 H R_1} = \dfrac{\sigma_1}{\varepsilon_0}$. On retrouve le théorème de Coulomb.` },
        ] },
      { t: String.raw`Pourquoi le champ est nul à l'extérieur`,
        b: [
          { p: String.raw`Même surface de Gauss, mais avec $r \gt R_2$ : elle entoure maintenant un tronçon de hauteur $h$ de l'âme et de la gaine. Le flux garde la même expression, seule la charge change.` },
          { f: String.raw`Q_{\text{int}} = Q\,\frac{h}{H} + (-Q)\,\frac{h}{H} = 0 \quad\Longrightarrow\quad E(r)\times 2\pi r\,h = 0 \quad\Longrightarrow\quad E(r) = 0` },
          { p: String.raw`Aucun champ ne sort du câble : toutes les lignes de champ vont de l'âme à la gaine (influence totale). C'est ce qui fait du câble un condensateur, et un câble blindé.` },
        ] },
    ],

    '3.1': [
      { t: String.raw`Mettre en place la circulation`,
        b: [
          { p: String.raw`Même outil qu'à l'exercice 2 : $U = V_1 - V_2 = \displaystyle\int_1^2 \vec E\cdot d\vec l$, de l'armature positive (l'âme, $r = R_1$) à l'armature négative (la gaine, $r = R_2$). On suit une ligne de champ : un rayon, perpendiculaire à l'axe. Sur ce rayon $d\vec l = dr\,\vec u_r$, donc $\vec E\cdot d\vec l = E(r)\,dr$.` },
          { f: String.raw`U = \int_{R_1}^{R_2} E(r)\,dr = \int_{R_1}^{R_2} \frac{Q}{2\pi\varepsilon_0\,H\,r}\,dr` },
        ] },
      { t: String.raw`Calculer l'intégrale`,
        b: [
          { f: String.raw`U = \frac{Q}{2\pi\varepsilon_0 H}\int_{R_1}^{R_2} \frac{dr}{r} = \frac{Q}{2\pi\varepsilon_0 H}\,\Big[\ln r\Big]_{R_1}^{R_2} = \frac{Q}{2\pi\varepsilon_0 H}\,(\ln R_2 - \ln R_1)`, n: String.raw`Primitive de $\frac{1}{r}$ : $\ln r$.` },
          { f: String.raw`U = \frac{Q}{2\pi\varepsilon_0 H}\,\ln\frac{R_2}{R_1}`, n: String.raw`$\ln a - \ln b = \ln\frac{a}{b}$. Comme $R_2 \gt R_1$, le logarithme est positif et $U \gt 0$.` },
        ] },
      { t: String.raw`La capacité et la capacité linéique`,
        b: [
          { f: String.raw`C = \frac{Q}{U} = Q\times\frac{2\pi\varepsilon_0 H}{Q\,\ln(R_2/R_1)} = \frac{2\pi\varepsilon_0\,H}{\ln(R_2/R_1)}` },
          { p: String.raw`$C$ est proportionnelle à la longueur $H$ : un câble deux fois plus long a une capacité double. On caractérise donc le câble par sa capacité par unité de longueur, en divisant par $H$.` },
          { f: String.raw`\frac{C}{H} = \frac{2\pi\varepsilon_0}{\ln(R_2/R_1)}` },
        ] },
      { t: String.raw`Application numérique à la main`,
        b: [
          { p: String.raw`$\dfrac{R_2}{R_1} = \dfrac{2{,}7\ \mathrm{mm}}{1\ \mathrm{mm}} = 2{,}7$ (rapport sans unité, inutile de convertir) et l'énoncé donne $\ln 2{,}7 \approx 1$.` },
          { f: String.raw`\frac{C}{H} = \frac{2\pi}{1}\times\frac{1}{36\pi\cdot 10^{9}} = \frac{2}{36\cdot 10^{9}} = \frac{1}{18\cdot 10^{9}} = \frac{1}{18}\cdot 10^{-9}\ \mathrm{F\cdot m^{-1}}`, n: String.raw`$\pi$ se simplifie, puis on divise haut et bas par 2.` },
          { f: String.raw`\frac{1}{18} \approx 0{,}056 \quad\Longrightarrow\quad \frac{C}{H} \approx 0{,}056\cdot 10^{-9} = 5{,}6\cdot 10^{-11}\ \mathrm{F\cdot m^{-1}} = 56\ \mathrm{pF\cdot m^{-1}}`, n: String.raw`À la main : $18\times 0{,}05 = 0{,}9$ et $18\times 0{,}006 \approx 0{,}1$, donc $18\times 0{,}056 \approx 1$.` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { list: [
            String.raw`Unité : le logarithme n'a pas d'unité, il reste celle de $\varepsilon_0$, des $\mathrm{F\cdot m^{-1}}$. C'est bien une capacité par mètre.`,
            String.raw`Bon sens : si $R_2$ se rapproche de $R_1$, $\ln\dfrac{R_2}{R_1}$ tend vers 0 et $C$ augmente. Des armatures plus proches donnent une plus grande capacité, comme pour le condensateur plan.`,
            String.raw`Ordre de grandeur : quelques dizaines de picofarads par mètre, c'est la valeur typique d'un câble coaxial.`,
          ] },
          { warn: String.raw`Le logarithme vient de $U$, il finit donc au dénominateur de $C$. Et c'est $\ln\dfrac{R_2}{R_1}$, pas $\ln\dfrac{R_1}{R_2}$ qui est négatif.` },
        ] },
    ],

    '3.2': [
      { t: String.raw`Remplacer la charge par la tension`,
        b: [
          { p: String.raw`En pratique on connaît la tension appliquée, pas la charge. On a deux relations qui contiennent le même groupe $\dfrac{Q}{2\pi\varepsilon_0 H}$ :` },
          { f: String.raw`E(r) = \frac{Q}{2\pi\varepsilon_0 H}\times\frac{1}{r} \qquad\text{et}\qquad U = \frac{Q}{2\pi\varepsilon_0 H}\times\ln\frac{R_2}{R_1}` },
          { p: String.raw`De la seconde on tire $\dfrac{Q}{2\pi\varepsilon_0 H} = \dfrac{U}{\ln(R_2/R_1)}$, qu'on reporte dans la première.` },
          { f: String.raw`E(r) = \frac{U}{r\,\ln(R_2/R_1)}` },
        ] },
      { t: String.raw`Où le champ est le plus intense`,
        b: [
          { p: String.raw`$U$ et le logarithme sont fixés : $E(r)$ varie comme $\dfrac{1}{r}$, fonction décroissante. Le champ est maximal pour le plus petit $r$ de la zone, c'est-à-dire à la surface de l'âme.` },
          { svg: figCourbeCoax, cap: String.raw`Allure de $E(r)$ : nul dans l'âme, maximal à sa surface, décroissant jusqu'à la gaine, nul dehors.` },
          { f: String.raw`E_{\max} = E(R_1) = \frac{U}{R_1\,\ln(R_2/R_1)}` },
        ] },
      { t: String.raw`La tension de claquage`,
        b: [
          { p: String.raw`L'air claque dès que le champ atteint $E_d$ quelque part. Il suffit donc de surveiller l'endroit où il est le plus fort : $E(R_1) \le E_d$. On isole $U$ en multipliant par $R_1\ln\dfrac{R_2}{R_1}$, qui est positif.` },
          { f: String.raw`\frac{U}{R_1\,\ln(R_2/R_1)} \le E_d \quad\Longrightarrow\quad U \le E_d\,R_1\,\ln\frac{R_2}{R_1} = U_{\max}` },
          { f: String.raw`U_{\max} = 3\cdot 10^{6}\times 10^{-3}\times 1 = 3\cdot 10^{3}\ \mathrm{V} = 3000\ \mathrm{V}`, n: String.raw`$R_1 = 1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$ et $\ln 2{,}7 \approx 1$.` },
        ] },
      { t: String.raw`Contrôle et piège`,
        b: [
          { p: String.raw`Unité : $\mathrm{V\cdot m^{-1}}\times\mathrm{m}$ donne bien des volts. Sous $U_{\max}$, le champ à la gaine ne vaut que $\dfrac{E_d\,R_1}{R_2} = \dfrac{E_d}{2{,}7}$ : c'est l'âme qui limite.` },
          { warn: String.raw`Le champ n'est pas uniforme : la formule du condensateur plan $U = E\,(R_2 - R_1)$ est fausse ici. Elle donnerait $3\cdot 10^{6}\times 1{,}7\cdot 10^{-3} = 5100\ \mathrm{V}$, une limite beaucoup trop optimiste : le câble aurait claqué bien avant.` },
        ] },
    ],
  },
};

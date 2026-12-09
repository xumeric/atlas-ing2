// Détail pas à pas du sujet « Spécial fil infini » (électromagnétisme).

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
// Arc de cercle : angles en degrés, sens trigonométrique à l'écran (y vers le haut).
const arc = (cx, cy, r, a0, a1, c = C, dash = '') => {
  const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${n1(x1)} ${n1(y1)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
};
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const ell = (cx, cy, rx, ry, c = C) =>
  `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" stroke="${c}" fill="none" stroke-width="1.6"/>` +
  `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}" stroke="${c}" fill="none" stroke-width="1.6" stroke-dasharray="4 4"/>`;
const poly = (pts, c = C, dash = '', close = false) =>
  `<path d="M${pts.map(([x, y]) => `${n1(x)} ${n1(y)}`).join(' L')}${close ? ' Z' : ''}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const vv = (a, b) => `${it(a)}${sb(b)}`;

// ── Exercices 1 et 4 : les deux plans passant par M (kind = 'E' ou 'B').
const figPlans = (kind) => svg(540, 300,
  poly([[150, 36], [450, 36], [450, 268], [150, 268]], ACC, '', true) +
  poly([[70, 196], [430, 196], [500, 128], [140, 128]], SUN, '', true) +
  ln(220, 290, 220, 22) + arr(220, 22, 220, 8) + tx(230, 18, it('z')) +
  (kind === 'E' ? tx(208, 288, it('λ'), 'end') : head(220, 240, -Math.PI / 2) + tx(208, 250, it('I'), 'end')) +
  ln(105, 162, 465, 162, C, '4 4') +
  dot(220, 162) + tx(210, 156, it('H'), 'end') +
  tx(444, 54, `Π${sb('1')} : contient le fil et ${it('M')}`, 'end', ACC) +
  tx(236, 216, `Π${sb('2')} : perpendiculaire au fil`, 'start', SUN) +
  (kind === 'E'
    ? dot(360, 162) + tx(360, 182, it('M'), 'middle') + arr(360, 162, 426, 162) + tx(398, 152, it('E'), 'middle')
    : cIn(360, 162) + tx(360, 186, it('M'), 'middle') + tx(374, 152, it('B'))));
const figPlansE = figPlans('E');
const figPlansB = figPlans('B');

// ── 1.2 : P et son symétrique P'.
const figSym = svg(560, 300,
  ln(120, 285, 120, 30, ACC) + arr(120, 30, 120, 12) + tx(130, 20, it('z')) +
  dot(120, 150) + tx(108, 154, it('H'), 'end') + dot(330, 150) + tx(322, 172, it('M'), 'end') +
  ln(120, 150, 330, 150) + tx(170, 143, it('r'), 'middle') +
  dot(120, 70, SUN) + tx(108, 74, it('P'), 'end', SUN) + dot(120, 230, SUN) + tx(108, 234, `${it('P')}′`, 'end', SUN) +
  ln(120, 70, 330, 150, SUN, '5 4') + ln(120, 230, 330, 150, SUN, '5 4') +
  arc(330, 150, 70, 180, 159.1, SUN) + arc(330, 150, 70, 180, 200.9, SUN) +
  tx(248, 143, 'α', 'start', SUN) + tx(248, 167, 'α', 'start', SUN) +
  arr(330, 150, 395.4, 174.9, SUN) + arr(330, 150, 395.4, 125.1, SUN) +
  tx(386, 196, `${it('dE')} (dû à ${it('P')})`, 'middle', SUN) + tx(386, 112, `${it('dE')}′ (dû à ${it('P')}′)`, 'middle', SUN) +
  ln(395.4, 174.9, 460.8, 150, C, '3 4') + ln(395.4, 125.1, 460.8, 150, C, '3 4') +
  arr(330, 150, 460.8, 150, ACC) + tx(470, 154, 'somme', 'start', ACC) +
  arr(490, 270, 530, 270) + tx(534, 266, vv('u', 'r')) + arr(490, 270, 490, 230) + tx(496, 232, vv('u', 'z')));

// ── 1.3 : le triangle HMP.
const figTri = svg(520, 300,
  ln(200, 285, 200, 30, ACC) + arr(200, 30, 200, 12) + tx(210, 20, it('z')) +
  dot(200, 220) + tx(190, 240, it('H'), 'end') + dot(460, 220) + tx(466, 240, it('M')) + dot(200, 70, SUN) + tx(190, 66, it('P'), 'end', SUN) +
  ln(200, 220, 460, 220) + ln(200, 70, 460, 220, SUN) +
  poly([[200, 208], [212, 208], [212, 220]]) +
  tx(330, 240, it('r'), 'middle') +
  tx(190, 150, `${it('z')} = ${it('r')} tan α`, 'end') +
  tx(338, 132, `${it('PM')} = ${it('r')} / cos α`, 'start', SUN) +
  arc(460, 220, 60, 180, 150, SUN) + tx(384, 212, 'α', 'start', SUN));

// ── 1.3 : les bornes de l'angle.
const figFan = (() => {
  const mx = 220, my = 150, L = 130;
  const ray = (deg) => { const a = deg * Math.PI / 180; return [mx - L * Math.cos(a), my - L * Math.sin(a)]; };
  const [ux, uy] = ray(80), [dx, dy] = ray(-80);
  return svg(520, 300,
    ln(120, 285, 120, 30, ACC) + arr(120, 30, 120, 12) + tx(108, 22, it('z'), 'end') +
    dot(120, 150) + tx(108, 154, it('H'), 'end') + dot(mx, my) + tx(232, 154, it('M')) +
    ln(120, 150, mx, my) +
    [50, 110, -50, -110].map((z) => dot(120, 150 - z, SUN) + ln(120, 150 - z, mx, my, SUN, '5 4')).join('') +
    arr(mx, my, ux, uy, SUN, '5 4') + arr(mx, my, dx, dy, SUN, '5 4') +
    arc(mx, my, 40, 100, 260, SUN) +
    tx(236, 44, `${it('P')} très haut : α tend vers +π/2`, 'start', SUN) +
    tx(236, 268, `${it('P')} très bas : α tend vers −π/2`, 'start', SUN) +
    tx(270, 154, `α balaie tout l'intervalle de −π/2 à +π/2`));
})();

// ── 1.4 : demi-fil.
const figDemi = svg(540, 270,
  ln(120, 150, 120, 30, ACC) + arr(120, 30, 120, 12) + tx(130, 20, it('z')) + ln(120, 150, 120, 260, C, '2 6') +
  tx(108, 90, 'fil', 'end', ACC) + tx(108, 230, 'vide', 'end') +
  dot(120, 150) + tx(108, 154, it('H'), 'end') + dot(330, 150) + tx(322, 142, it('M'), 'end') +
  ln(120, 150, 330, 150) + tx(200, 168, it('r'), 'middle') +
  dot(120, 70, SUN) + tx(108, 66, it('P'), 'end', SUN) + ln(120, 70, 330, 150, SUN, '5 4') +
  arc(330, 150, 70, 180, 159.1, SUN) + tx(246, 143, 'α', 'start', SUN) +
  arr(330, 150, 432.8, 189.2, SUN) + tx(440, 204, it('dE'), 'start', SUN) +
  ln(330, 150, 432.8, 150, SUN, '3 4') + ln(432.8, 150, 432.8, 189.2, SUN, '3 4') +
  tx(384, 142, `${it('dE')}${sb('r')}`, 'middle', SUN) + tx(440, 172, `${it('dE')}${sb('z')}`, 'start', SUN) +
  arr(330, 150, 384, 204, ACC) + tx(372, 228, `${it('E')} total, à 45°`, 'start', ACC) +
  arr(460, 80, 500, 80) + tx(504, 76, vv('u', 'r')) + arr(460, 80, 460, 40) + tx(466, 42, vv('u', 'z')));

// ── 2.1 : vue de dessus, champ radial de même norme sur le cercle.
const figTop = (() => {
  const cx = 200, cy = 150, r = 80;
  let s = cOut(cx, cy, ACC) + tx(cx - 12, cy + 24, 'fil', 'end', ACC) + circ(cx, cy, r, C, '4 4');
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
    s += arr(cx + r * ca, cy - r * sa, cx + (r + 44) * ca, cy - (r + 44) * sa, SUN);
  }
  s += ln(cx + 8, cy, cx + r, cy) + tx(cx + 40, cy - 6, it('r'), 'middle') + dot(cx + r, cy) + tx(cx + r - 6, cy + 18, it('M'), 'end');
  s += tx(cx + r + 50, cy + 4, `${it('E')}(${it('r')})`, 'start', SUN);
  s += tx(350, 60, `Vue de dessus (${it('z')} vers toi).`) + tx(350, 82, 'Sur le cercle en pointillés :') + tx(350, 104, `même distance ${it('r')}, donc même norme ;`) + tx(350, 126, 'champ partout radial.');
  return svg(600, 300, s);
})();

// ── 2.2 : flux sur chaque face du cylindre de Gauss.
const figFlux = svg(640, 300,
  ln(200, 290, 200, 28, ACC) + arr(200, 28, 200, 10) + tx(210, 18, it('z')) + tx(190, 290, it('λ'), 'end', ACC) +
  ell(200, 80, 90, 22) + ell(200, 220, 90, 22) + ln(110, 80, 110, 220) + ln(290, 80, 290, 220) +
  darr(80, 82, 80, 218) + tx(70, 154, it('h'), 'end') +
  ln(200, 150, 290, 150, C, '4 4') + tx(245, 144, it('r'), 'middle') +
  arr(290, 138, 356, 138, ACC) + tx(362, 136, it('E'), 'start', ACC) + arr(290, 162, 340, 162, SUN) + tx(346, 172, it('dS'), 'start', SUN) +
  arr(160, 80, 160, 38, SUN) + tx(152, 44, it('dS'), 'end', SUN) + arr(160, 80, 122, 80, ACC) + tx(140, 96, it('E'), 'middle', ACC) +
  arr(160, 222, 160, 264, SUN) + tx(152, 264, it('dS'), 'end', SUN) + arr(160, 222, 122, 222, ACC) + tx(140, 214, it('E'), 'middle', ACC) +
  tx(400, 50, `Base du haut : ${it('E')} ⊥ ${it('dS')}`) + tx(400, 70, 'flux = 0') +
  tx(400, 132, `Côté : ${it('E')} ∥ ${it('dS')}, ${it('E')} constant`, 'start') + tx(400, 152, `flux = ${it('E')}(${it('r')}) × 2π${it('rh')}`) +
  tx(400, 236, `Base du bas : ${it('E')} ⊥ ${it('dS')}`) + tx(400, 256, 'flux = 0'));

// ── 2.3 : fil épais vu en coupe, les deux positions du cylindre de Gauss.
const figEpais = svg(560, 300,
  circ(150, 140, 70, ACC) + circ(150, 140, 40, SUN, '5 4') + dot(150, 140, C, 2) +
  ln(150, 140, 199.5, 90.5, ACC) + tx(190, 118, it('a'), 'start', ACC) + ln(150, 140, 110, 140, SUN) + tx(130, 134, it('r'), 'middle', SUN) +
  tx(150, 262, `${it('r')} plus petit que ${it('a')}`, 'middle') + tx(150, 284, `${it('Q')}${sb('int')} = ρ π${it('r')}² ${it('h')}`, 'middle', SUN) +
  circ(410, 140, 55, ACC) + circ(410, 140, 100, SUN, '5 4') + dot(410, 140, C, 2) +
  ln(410, 140, 448.9, 101.1, ACC) + tx(424, 112, it('a'), 'end', ACC) + ln(410, 140, 310, 140, SUN) + tx(335, 134, it('r'), 'middle', SUN) +
  tx(410, 262, `${it('r')} plus grand que ${it('a')}`, 'middle') + tx(410, 284, `${it('Q')}${sb('int')} = ρ π${it('a')}² ${it('h')} = λ${it('h')}`, 'middle', SUN));

// ── 2.3 : allure de E(r) pour le fil épais.
const figGraphE = (() => {
  const ox = 130, oy = 240, xa = 270, ym = 70;
  const pts = [];
  for (let x = xa; x <= 490; x += 10) pts.push([x, oy - (oy - ym) * (xa - ox) / (x - ox)]);
  return svg(540, 280,
    arr(ox, oy, 510, oy) + tx(516, oy + 4, it('r')) + arr(ox, oy, ox, 30) + tx(ox - 8, 36, it('E'), 'end') +
    ln(ox, oy, xa, ym, ACC) + poly(pts, ACC) +
    ln(xa, ym, xa, oy, C, '4 4') + ln(ox, ym, xa, ym, C, '4 4') +
    tx(xa, oy + 18, it('a'), 'middle') + tx(ox, oy + 18, '0', 'middle') + tx(ox - 8, ym + 4, `λ / (2πε${sb('0')}${it('a')})`, 'end') +
    tx(214, 190, `en ${it('r')}`, 'start', ACC) + tx(380, 130, `en 1/${it('r')}`, 'start', ACC));
})();

// ── 3.1 : allure de V(r).
const figV = (() => {
  const ox = 70, oy = 250, xr = 190, yv = 130;
  const pts = [];
  for (let x = 86; x <= 480; x += 6) pts.push([x, yv + 50 * Math.log((x - ox) / (xr - ox))]);
  return svg(540, 290,
    arr(ox, oy, 505, oy) + tx(511, oy + 4, it('r')) + arr(ox, oy, ox, 22) + tx(ox - 8, 30, it('V'), 'end') +
    poly(pts, ACC) +
    ln(xr, yv, xr, oy, C, '4 4') + ln(ox, yv, xr, yv, C, '4 4') + dot(xr, yv, SUN) +
    tx(xr, oy + 18, vv('R', '0'), 'middle') + tx(ox - 8, yv + 4, vv('V', '0'), 'end') +
    tx(204, 122, 'référence imposée', 'start', SUN) +
    tx(112, 40, 'près du fil : monte sans limite') + tx(500, 222, 'loin du fil : descend sans limite', 'end'));
})();

// ── 3.4 : équipotentielles vues de dessus.
const figEqui = svg(620, 340,
  cOut(200, 180, ACC) + circ(200, 180, 35) + circ(200, 180, 70) + circ(200, 180, 140) +
  tx(200, 132, `${vv('r', '1')} = 5 cm`, 'middle') + tx(200, 80, `${vv('r', '2')} = 10 cm`, 'middle') + tx(200, 24, `${vv('r', '3')} = 20 cm`, 'middle') +
  arr(200 + 35, 180, 200 + 70, 180, SUN) + arr(200 + 70, 180, 200 + 140, 180, SUN) +
  tx(252, 200, `−${it('U')}`, 'middle', SUN) + tx(305, 200, `−${it('U')}`, 'middle', SUN) +
  tx(372, 130, `Vue de dessus (${it('z')} vers toi).`) + tx(372, 154, 'Chaque cercle est la trace') + tx(372, 174, "d'un cylindre équipotentiel.") +
  tx(372, 210, 'Quand la distance double,', 'start', SUN) + tx(372, 230, `le potentiel baisse de ${it('U')}.`, 'start', SUN));

// ── 4.1 : comparaison E et B, vues de dessus.
const figTopEB = svg(600, 250,
  tx(130, 22, `Fil chargé : ${it('E')} dans Π${sb('1')}`, 'middle') +
  ln(30, 130, 250, 130, ACC, '4 4') + tx(34, 122, `Π${sb('1')}`, 'start', ACC) +
  dot(100, 130, C, 4) + tx(100, 154, 'fil', 'middle') + dot(170, 130) + tx(170, 154, it('M'), 'middle') +
  arr(170, 130, 232, 130, SUN) + tx(214, 120, it('E'), 'middle', SUN) +
  tx(440, 22, `Fil avec courant : ${it('B')} perpendiculaire à Π${sb('1')}`, 'middle') +
  ln(330, 130, 580, 130, ACC, '4 4') + tx(576, 122, `Π${sb('1')}`, 'end', ACC) +
  cOut(420, 130) + tx(420, 154, `fil (${it('I')} vers toi)`, 'middle') + circ(420, 130, 80, C, '3 5') + head(420, 50, Math.PI) + head(420, 210, 0) +
  dot(500, 130) + tx(508, 150, it('M')) +
  arr(500, 130, 500, 68, SUN) + tx(510, 78, it('B'), 'start', SUN));

// ── 4.2 : Biot et Savart, les vecteurs du produit vectoriel.
const figBiot2 = svg(640, 300,
  ln(140, 285, 140, 30) + arr(140, 30, 140, 12) + tx(150, 20, it('z')) +
  head(140, 250, -Math.PI / 2) + tx(152, 262, it('I')) +
  dot(140, 190) + tx(128, 208, it('H'), 'end') +
  arr(140, 100, 140, 62, SUN) + dot(140, 100, SUN) + tx(152, 76, `${it('dl')} = ${it('dz')} ${vv('e', 'z')}`, 'start', SUN) + tx(128, 104, it('P'), 'end', SUN) +
  arr(122, 102, 122, 188) + tx(114, 150, `−${it('z')} ${vv('e', 'z')}`, 'end') +
  arr(142, 190, 350, 190) + tx(240, 210, `${it('r')} ${vv('e', 'r')}`, 'middle') +
  arr(140, 100, 352, 186.8, ACC) + tx(250, 132, it('PM'), 'start', ACC) +
  arc(360, 190, 70, 180, 157.8, SUN) + tx(274, 184, 'α', 'start', SUN) +
  cIn(360, 190, SUN) + tx(360, 216, it('M'), 'middle') +
  tx(376, 186, `${it('dB')} : entre dans la feuille,`, 'start', SUN) + tx(376, 206, `c'est le sens de ${vv('e', 'θ')}`, 'start', SUN) +
  arr(560, 280, 600, 280) + tx(604, 276, vv('e', 'r')) + arr(560, 280, 560, 240) + tx(566, 242, vv('e', 'z')));

// ── 4.3 : contour d'Ampère vu de dessus.
const figAmp = svg(640, 300,
  circ(200, 150, 100, SUN) + head(200, 50, Math.PI, SUN) + head(200, 250, 0, SUN) + head(100, 150, Math.PI / 2, SUN) +
  cOut(200, 150, ACC) + tx(200, 176, `${it('I')} vers toi`, 'middle', ACC) +
  ln(208, 150, 300, 150, C, '4 4') + tx(250, 143, it('r'), 'middle') + dot(300, 150) + tx(292, 168, it('M'), 'end') +
  arr(300, 150, 300, 82, ACC) + tx(292, 92, it('B'), 'end', ACC) +
  arr(310, 150, 310, 120, SUN) + tx(318, 140, it('dl'), 'start', SUN) +
  tx(200, 30, 'contour', 'middle', SUN) +
  tx(372, 96, `Vue de dessus (${vv('e', 'z')} vers toi).`) +
  tx(372, 130, `Contour orienté dans le sens de ${vv('e', 'θ')} :`, 'start', SUN) + tx(372, 150, 'sens trigonométrique ici.', 'start', SUN) +
  tx(372, 184, `Main droite : la normale au disque`) + tx(372, 204, `est ${vv('e', 'z')}, vers toi.`) +
  tx(372, 238, `${it('I')} va dans ce sens : compté +${it('I')}.`, 'start', ACC));

// ── Exercice 5 : base commune des vues en coupe.
const filsBase = (ox, oy, a, o = {}) => {
  const top = o.top ?? 30;
  return arr(ox, oy, ox + a + 90, oy) + tx(ox + a + 96, oy + 4, it('x')) + arr(ox, oy, ox, top) + tx(ox - 10, top + 6, it('y'), 'end') +
    cOut(ox + a, oy, ACC) + tx(ox + a, oy + 24, 'fil 1', 'middle', ACC) +
    cOut(ox, oy - a, ACC) + tx(ox - 14, oy - a + 4, 'fil 2', 'end', ACC) +
    dot(ox + a, oy - a);
};
const figFils1 = (() => {
  const ox = 170, oy = 250, a = 140, mx = ox + a, my = oy - a, L = 80;
  const t1 = 130 * Math.PI / 180, t2 = 40 * Math.PI / 180;
  return svg(580, 300,
    filsBase(ox, oy, a, { top: 16 }) + tx(ox - 10, oy + 20, it('O'), 'end') + tx(mx + 10, my + 18, it('M')) +
    ln(mx, oy, mx, my, C, '4 4') + ln(ox, my, mx, my, C, '4 4') +
    arc(mx, oy, a, 50, 130, ACC, '3 5') + head(mx + a * Math.cos(t1), oy - a * Math.sin(t1), Math.atan2(-Math.cos(t1), -Math.sin(t1)), ACC) +
    arc(ox, my, a, -40, 40, ACC, '3 5') + head(ox + a * Math.cos(t2), my - a * Math.sin(t2), Math.atan2(-Math.cos(t2), -Math.sin(t2)), ACC) +
    tx(mx + 98, my + 40, 'ligne de champ du fil 1', 'start', ACC) + tx(mx + 10, my + 96, 'ligne de champ du fil 2', 'start', ACC) +
    arr(mx, my, mx - L, my, SUN) + tx(mx - 76, my - 8, vv('B', '1'), 'start', SUN) +
    arr(mx, my, mx, my - L, SUN) + tx(mx + 8, my - 56, vv('B', '2'), 'start', SUN) +
    ln(mx - L, my, mx - L, my - L, C, '3 4') + ln(mx, my - L, mx - L, my - L, C, '3 4') +
    arr(mx, my, mx - L, my - L) + tx(mx - L - 8, my - L + 8, `${vv('B', '1')} + ${vv('B', '2')}`, 'end') +
    cOut(470, 262) + tx(484, 266, `${vv('e', 'z')} vers toi`));
})();
const figFils3 = (() => {
  const ox = 140, oy = 250, a = 140, mx = 280, my = 110;
  return svg(540, 300,
    filsBase(ox, oy, a) + circ(ox, oy, 7, SUN) + dot(ox, oy, SUN, 1.6) + tx(ox - 12, oy + 22, `${it('O')} : fil 3`, 'end', SUN) + tx(mx + 10, my + 18, it('M')) +
    ln(ox, oy, mx, my, C, '4 4') + tx(216, 200, `${it('d')} = ${it('a')}√2`) +
    poly([[mx - 9, my + 9], [mx - 18, my], [mx - 9, my - 9]]) +
    arr(mx, my, mx - 60, my - 60, ACC) + tx(mx - 22, my - 36, `${vv('B', '1')} + ${vv('B', '2')}`, 'start', ACC) +
    arr(mx - 60, my - 60, mx - 90, my - 90, SUN) + tx(mx - 66, my - 82, `${vv('B', '3')}  (si ${vv('I', '3')} = ${it('I')})`, 'start', SUN) +
    darr(ox + 2, oy + 38, mx - 2, oy + 38) + tx(210, oy + 34, it('a'), 'middle') +
    cOut(430, 262) + tx(444, 266, `${vv('e', 'z')} vers toi`));
})();
const figFilsO = (() => {
  const ox = 170, oy = 170, a = 120;
  return svg(540, 300,
    filsBase(ox, oy, a, { top: 24 }) + circ(ox, oy, 7, C) + dot(ox, oy, C, 1.6) + tx(ox - 12, oy - 8, `${it('O')} : fil 3`, 'end') + tx(ox + a + 10, oy - a + 4, it('M')) +
    arr(ox, oy, ox, oy + 55, SUN) + tx(ox - 8, oy + 50, `${vv('B', '1')}(${it('O')})`, 'end', SUN) +
    arr(ox, oy, ox + 55, oy, SUN) + tx(ox + 64, oy + 22, `${vv('B', '2')}(${it('O')})`, 'start', SUN) +
    ln(ox, oy + 55, ox + 55, oy + 55, C, '3 4') + ln(ox + 55, oy, ox + 55, oy + 55, C, '3 4') +
    arr(ox, oy, ox + 55, oy + 55, SUN) + tx(ox + 64, oy + 70, `${it('B')}(${it('O')})`, 'start', SUN) +
    arr(ox, oy, ox + 60, oy - 60, ACC) + tx(ox + 68, oy - 58, `force sur le fil 3 : vers ${it('M')}`, 'start', ACC) +
    cOut(430, 272) + tx(444, 276, `${vv('e', 'z')} vers toi`));
})();

// ── 5.4 : force de Lorentz sur le proton.
const figLorentz = svg(640, 280,
  ln(140, 265, 140, 30) + arr(140, 30, 140, 12) + tx(150, 20, it('z')) + head(140, 230, -Math.PI / 2) + tx(128, 240, it('I'), 'end') +
  darr(142, 200, 328, 200) + tx(235, 218, it('r'), 'middle') +
  dot(330, 150, C, 4) + tx(338, 170, `proton (+${it('e')})`) +
  arr(330, 150, 330, 84) + tx(338, 94, it('v')) +
  cIn(374, 132, SUN) + tx(390, 128, `${it('B')} : selon ${vv('e', 'θ')},`, 'start', SUN) + tx(390, 146, 'entre dans la feuille', 'start', SUN) +
  arr(330, 150, 256, 150, ACC) + tx(262, 140, it('F'), 'start', ACC) + tx(160, 140, 'vers le fil', 'start', ACC) +
  arr(540, 250, 580, 250) + tx(584, 246, vv('e', 'r')) + arr(540, 250, 540, 210) + tx(546, 212, vv('e', 'z')));

export default {
  'em-fil': {
    // ───────────────────────────── Exercice 1 ─────────────────────────────
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et la règle du cours`,
        b: [
          { p: String.raw`On ne calcule rien ici. On veut seulement la direction de $\vec E(M)$ et la variable dont dépend sa norme. C'est toujours la première étape, avant Coulomb comme avant Gauss.` },
          { list: [
            String.raw`Symétries, pour la direction : $\vec E(M)$ est contenu dans tout plan de symétrie des charges qui passe par $M$.`,
            String.raw`Invariances, pour la variable : si la distribution ne change pas quand on fait varier une coordonnée, la norme de $\vec E$ ne dépend pas de cette coordonnée.`,
          ] },
          { p: String.raw`Un plan ne donne pas une direction. Il en faut deux : leur intersection est une droite, et $\vec E$ est sur cette droite.` },
        ] },
      { t: String.raw`Dessiner les deux plans qui passent par M`,
        b: [
          { svg: figPlansE, cap: String.raw`$\Pi_1$ (en bleu) est le plan de la feuille : il contient le fil et $M$. $\Pi_2$ (en jaune) est horizontal : il coupe le fil à angle droit en $H$. Ils se coupent le long de la droite $(HM)$, en pointillés.` },
          { p: String.raw`Avec la base cylindrique en $M$ : $\Pi_1 = (M, \vec u_r, \vec u_z)$ et $\Pi_2 = (M, \vec u_r, \vec u_\theta)$.` },
        ] },
      { t: String.raw`Vérifier que chacun est bien un plan de symétrie`,
        b: [
          { p: String.raw`Le test : tu remplaces chaque charge par son image dans le plan, comme dans un miroir. Si tu retrouves exactement la même distribution, c'est un plan de symétrie.` },
          { list: [
            String.raw`$\Pi_1$ : le fil est dans le plan. Chaque point du fil est sa propre image. La distribution est inchangée : plan de symétrie.`,
            String.raw`$\Pi_2$ : le point du fil de cote $z$ au-dessus de $H$ a pour image le point de cote $-z$ en dessous. Le fil est infini et $\lambda$ est uniforme : la moitié du haut et la moitié du bas sont identiques. La distribution est inchangée : plan de symétrie.`,
          ] },
          { warn: String.raw`L'argument pour $\Pi_2$ tombe si le fil est fini et que $M$ n'est pas en face de son milieu, ou si le fil est coupé d'un côté (question 4). Vérifie toujours avant d'écrire.` },
        ] },
      { t: String.raw`Intersection des deux plans : la direction`,
        b: [
          { p: String.raw`$\vec E(M)$ est dans $\Pi_1$ : pas de composante sur $\vec u_\theta$, qui est perpendiculaire à $\Pi_1$. $\vec E(M)$ est dans $\Pi_2$ : pas de composante sur $\vec u_z$, qui est perpendiculaire à $\Pi_2$. Il ne reste que $\vec u_r$.` },
          { f: String.raw`\vec E(M) = E\,\vec u_r`, n: String.raw`$\vec E$ est porté par la droite $(HM)$.` },
        ] },
      { t: String.raw`Invariances : la variable`,
        b: [
          { p: String.raw`En coordonnées cylindriques, $E$ pourrait dépendre de $r$, $\theta$ et $z$. On élimine celles qui ne changent rien.` },
          { list: [
            String.raw`Translation le long de $(Oz)$ : si tu fais glisser le fil infini sur lui-même, tu ne vois aucune différence. Donc $E$ ne dépend pas de $z$.`,
            String.raw`Rotation autour de $(Oz)$ : si tu fais tourner le fil sur lui-même, tu ne vois aucune différence. Donc $E$ ne dépend pas de $\theta$.`,
          ] },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
          { p: String.raw`Contrôle de bon sens : si tu t'éloignes du fil, tout change (les charges sont plus loin). Il est normal qu'il reste $r$.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`L'outil : découper le fil en charges ponctuelles`,
        b: [
          { p: String.raw`La loi de Coulomb ne s'applique qu'à une charge ponctuelle. On découpe donc le fil en morceaux de longueur $dz$, si petits que chacun est une charge ponctuelle placée en $P$.` },
          { f: String.raw`dq = \lambda\,dz`, n: String.raw`$\lambda$ est une charge par mètre : charge du morceau = $\lambda$ fois sa longueur.` },
          { p: String.raw`Rappel du cours pour une charge ponctuelle $q$ placée en $P$ : $\vec E(M) = K\,\dfrac{q}{PM^2}\,\vec u_{PM}$, avec $\vec u_{PM}$ unitaire, dirigé de $P$ vers $M$.` },
        ] },
      { t: String.raw`Écrire le champ élémentaire`,
        b: [
          { p: String.raw`On remplace $q$ par $dq$ :` },
          { f: String.raw`d\vec E = K\,\frac{\lambda\,dz}{PM^2}\,\vec u_{PM} \qquad \vec u_{PM} = \frac{\overrightarrow{PM}}{PM}` },
          { p: String.raw`Sa norme est $dE = K\,\dfrac{\lambda\,dz}{PM^2}$. Sa direction est celle de la droite $(PM)$, et il s'éloigne de $P$ car $\lambda \gt 0$.` },
        ] },
      { t: String.raw`Le symétrique P' : les composantes sur l'axe se tuent deux à deux`,
        b: [
          { svg: figSym, cap: String.raw`$P$ (cote $z$) et $P'$ (cote $-z$) sont à la même distance de $M$. Leurs champs ont la même norme. L'un penche vers le bas, l'autre vers le haut, du même angle $\alpha$.` },
          { list: [
            String.raw`Composantes sur $\vec u_r$ : égales, elles s'ajoutent.`,
            String.raw`Composantes sur $\vec u_z$ : opposées, leur somme est nulle.`,
          ] },
          { p: String.raw`Tout le fil se range ainsi par paires $(P, P')$. Le champ total n'a donc pas de composante sur $\vec u_z$ : on retrouve la question 1. Il suffit de calculer la composante radiale.` },
        ] },
      { t: String.raw`Projeter sur la direction utile`,
        b: [
          { p: String.raw`Sur le schéma, $d\vec E$ prolonge la droite $(PM)$ au-delà de $M$, et $\vec u_r$ prolonge la droite $(HM)$ au-delà de $M$. L'angle entre ces deux droites est l'angle en $M$ du triangle $HMP$, c'est-à-dire $\alpha$.` },
          { p: String.raw`Projeter un vecteur de norme $dE$ sur un axe qui fait l'angle $\alpha$ avec lui : on multiplie par $\cos\alpha$.` },
          { f: String.raw`dE_r = dE\,\cos\alpha = K\,\frac{\lambda\,dz}{PM^2}\,\cos\alpha` },
          { warn: String.raw`On projette avant d'intégrer. Si tu intègres la norme $dE$ sans le $\cos\alpha$, tu additionnes des longueurs de flèches qui ne pointent pas dans la même direction : le résultat est faux (et trop grand).` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Pourquoi changer de variable`,
        b: [
          { p: String.raw`Dans $dE_r = K\lambda\,\dfrac{dz}{PM^2}\cos\alpha$, trois quantités changent quand $P$ se déplace : $z$, $PM$ et $\alpha$. On ne peut pas intégrer tant qu'il reste plusieurs variables. On les exprime toutes avec une seule. Le cours choisit l'angle $\alpha$, car l'intégrale devient alors très simple. $K$, $\lambda$ et $r$ sont des constantes : $M$ ne bouge pas.` },
        ] },
      { t: String.raw`Lire z et PM dans le triangle rectangle HMP`,
        b: [
          { svg: figTri, cap: String.raw`Triangle rectangle en $H$. Vu depuis l'angle $\alpha$ en $M$ : côté adjacent $HM = r$, côté opposé $HP = z$, hypoténuse $PM$.` },
          { f: String.raw`\tan\alpha = \frac{\text{opposé}}{\text{adjacent}} = \frac{z}{r} \;\Rightarrow\; z = r\tan\alpha` },
          { f: String.raw`\cos\alpha = \frac{\text{adjacent}}{\text{hypoténuse}} = \frac{r}{PM} \;\Rightarrow\; PM = \frac{r}{\cos\alpha}` },
        ] },
      { t: String.raw`Obtenir dz en dérivant`,
        b: [
          { p: String.raw`$z = r\tan\alpha$ avec $r$ constant. La dérivée de $\tan\alpha$ est $\dfrac{1}{\cos^2\alpha}$.` },
          { f: String.raw`\frac{dz}{d\alpha} = \frac{r}{\cos^2\alpha} \;\Rightarrow\; dz = \frac{r}{\cos^2\alpha}\,d\alpha` },
          { p: String.raw`Il nous faut aussi $\dfrac{1}{PM^2}$ : comme $PM = \dfrac{r}{\cos\alpha}$, on a $\dfrac{1}{PM^2} = \dfrac{\cos^2\alpha}{r^2}$.` },
        ] },
      { t: String.raw`Remplacer et simplifier, un facteur à la fois`,
        b: [
          { f: String.raw`dE_r = K\lambda\times\underbrace{\frac{r\,d\alpha}{\cos^2\alpha}}_{dz}\times\underbrace{\frac{\cos^2\alpha}{r^2}}_{1/PM^2}\times\cos\alpha` },
          { list: [
            String.raw`Les $\cos^2\alpha$ : un en bas, un en haut, ils se simplifient.`,
            String.raw`Les $r$ : $\dfrac{r}{r^2} = \dfrac{1}{r}$.`,
          ] },
          { f: String.raw`dE_r = \frac{K\lambda}{r}\,\cos\alpha\,d\alpha` },
        ] },
      { t: String.raw`Les bornes : tout le fil, c'est quel intervalle pour l'angle`,
        b: [
          { svg: figFan, cap: String.raw`Plus $P$ est loin sur le fil, plus la droite $(MP)$ se redresse. Elle devient parallèle au fil à la limite. Quand $P$ est en $H$, $\alpha = 0$.` },
          { p: String.raw`Par le calcul : $\tan\alpha = \dfrac{z}{r}$. Quand $z \to +\infty$, $\tan\alpha \to +\infty$, donc $\alpha \to +\dfrac{\pi}{2}$. Quand $z \to -\infty$, $\alpha \to -\dfrac{\pi}{2}$.` },
          { warn: String.raw`L'angle $\alpha$ n'est pas l'angle $\theta$ des coordonnées cylindriques. Il ne fait pas un tour : pas de bornes $0$ et $2\pi$ ici.` },
        ] },
      { t: String.raw`Intégrer`,
        b: [
          { p: String.raw`On sort les constantes. Une primitive de $\cos\alpha$ est $\sin\alpha$.` },
          { f: String.raw`E(r) = \frac{K\lambda}{r}\int_{-\pi/2}^{+\pi/2}\cos\alpha\,d\alpha = \frac{K\lambda}{r}\,\Big[\sin\alpha\Big]_{-\pi/2}^{+\pi/2}` },
          { f: String.raw`\sin\frac{\pi}{2} - \sin\!\left(-\frac{\pi}{2}\right) = 1 - (-1) = 2 \;\Rightarrow\; E(r) = \frac{2K\lambda}{r}` },
          { p: String.raw`Pour l'écrire avec $\varepsilon_0$ : $K = \dfrac{1}{4\pi\varepsilon_0}$, donc $2K = \dfrac{2}{4\pi\varepsilon_0} = \dfrac{1}{2\pi\varepsilon_0}$.` },
          { f: String.raw`\vec E(M) = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r` },
        ] },
      { t: String.raw`Application numérique à la main`,
        b: [
          { p: String.raw`On garde la forme $\dfrac{2K\lambda}{r}$, car $K$ est donné. Conversions : $\lambda = 2\cdot 10^{-9}\ \mathrm{C\cdot m^{-1}}$ et $r = 4\cdot 10^{-2}\ \mathrm{m}$.` },
          { list: [
            String.raw`Numérateur, les nombres : $2\times 9\times 2 = 36$. Les puissances : $10^{9}\times 10^{-9} = 1$. Donc $2K\lambda = 36$ (en volts).`,
            String.raw`Division : $\dfrac{36}{4\cdot 10^{-2}} = 9\cdot 10^{2}$.`,
          ] },
          { f: String.raw`E = 900\ \mathrm{V\cdot m^{-1}}` },
          { p: String.raw`Contrôles. Unité : $K\lambda$ est en volts (c'est $K\times$ charge $/$ longueur, comme un potentiel), divisé par une longueur : des volts par mètre. Cas limite : si $r$ grandit, $E$ diminue, ce qui est attendu.` },
        ] },
    ],
    '0.3': [
      { t: String.raw`Ce qui change : on a perdu un plan de symétrie`,
        b: [
          { p: String.raw`Refais le test de la question 1 avec le demi-fil.` },
          { list: [
            String.raw`$\Pi_1$ (contient le fil et $M$) : le demi-fil est toujours dedans. C'est encore un plan de symétrie. Donc toujours pas de composante sur $\vec u_\theta$.`,
            String.raw`$\Pi_2$ (perpendiculaire au fil en $H$) : l'image du demi-fil du haut serait un demi-fil en bas, qui n'existe plus. Ce n'est plus un plan de symétrie. Plus rien n'interdit une composante sur $\vec u_z$.`,
          ] },
          { p: String.raw`Il faut donc calculer deux composantes : $E_r$ et $E_z$. Les paires $(P, P')$ de la question 2 n'existent plus : rien ne compense la composante axiale.` },
        ] },
      { t: String.raw`Décomposer le champ élémentaire`,
        b: [
          { svg: figDemi, cap: String.raw`$P$ est au-dessus de $M$, donc $d\vec E$ (qui s'éloigne de $P$) part vers la droite et vers le bas.` },
          { p: String.raw`Le vecteur unitaire de $P$ vers $M$ fait l'angle $\alpha$ avec $\vec u_r$ et descend : $\vec u_{PM} = \cos\alpha\,\vec u_r - \sin\alpha\,\vec u_z$. La norme $dE$ est la même qu'avant, et on a déjà vu que $K\lambda\,\dfrac{dz}{PM^2} = \dfrac{K\lambda}{r}\,d\alpha$.` },
          { f: String.raw`dE_r = \frac{K\lambda}{r}\,\cos\alpha\,d\alpha \qquad dE_z = -\frac{K\lambda}{r}\,\sin\alpha\,d\alpha` },
        ] },
      { t: String.raw`Nouvelles bornes, puis les deux intégrales`,
        b: [
          { p: String.raw`Le fil commence en $H$ ($z = 0$, donc $\alpha = 0$) et monte à l'infini ($\alpha \to \dfrac{\pi}{2}$).` },
          { f: String.raw`E_r = \frac{K\lambda}{r}\Big[\sin\alpha\Big]_0^{\pi/2} = \frac{K\lambda}{r}\,(1 - 0) = \frac{K\lambda}{r}` },
          { p: String.raw`Une primitive de $\sin\alpha$ est $-\cos\alpha$ :` },
          { f: String.raw`E_z = -\frac{K\lambda}{r}\Big[-\cos\alpha\Big]_0^{\pi/2} = -\frac{K\lambda}{r}\,\big(-0 - (-1)\big) = -\frac{K\lambda}{r}` },
        ] },
      { t: String.raw`Norme et angle`,
        b: [
          { f: String.raw`\vec E(M) = \frac{K\lambda}{r}\,\big(\vec u_r - \vec u_z\big)` },
          { p: String.raw`Norme par Pythagore, les deux composantes ayant la même valeur absolue $\dfrac{K\lambda}{r}$ :` },
          { f: String.raw`E = \sqrt{E_r^2 + E_z^2} = \sqrt{2\left(\frac{K\lambda}{r}\right)^2} = \frac{\sqrt 2\,K\lambda}{r}` },
          { p: String.raw`Angle avec $\vec u_r$ : $\tan\varphi = \dfrac{|E_z|}{E_r} = 1$, donc $\varphi = 45^\circ$. Comme $E_z$ est négatif, le champ pointe vers le bas : du côté opposé au demi-fil.` },
        ] },
      { t: String.raw`Contrôle avec le fil entier`,
        b: [
          { p: String.raw`Ajoute par la pensée le demi-fil du bas. Par symétrie il apporte $E_r = \dfrac{K\lambda}{r}$ et $E_z = +\dfrac{K\lambda}{r}$. Total : $E_r = \dfrac{2K\lambda}{r}$ et $E_z = 0$. C'est bien le fil infini de la question 3.` },
          { warn: String.raw`Ici le théorème de Gauss ne sert à rien : il n'y a plus d'invariance par translation, et le champ a deux composantes. Seul le calcul direct fonctionne.` },
        ] },
    ],
    // ───────────────────────────── Exercice 2 ─────────────────────────────
    '1.0': [
      { t: String.raw`L'énoncé du théorème, mot par mot`,
        b: [
          { f: String.raw`\Phi = \oiint_{S_G}\vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0}` },
          { list: [
            String.raw`$S_G$ : une surface fermée (elle délimite un dedans et un dehors), que tu choisis toi-même. Elle est fictive, il n'y a pas de matière.`,
            String.raw`$d\vec S$ : petit vecteur perpendiculaire à la surface, de norme l'aire du petit morceau, dirigé vers l'extérieur.`,
            String.raw`$\Phi$ : le flux, somme des $\vec E\cdot d\vec S$ sur toute la surface.`,
            String.raw`$Q_{\text{int}}$ : la charge enfermée dans $S_G$, et seulement celle-là.`,
          ] },
        ] },
      { t: String.raw`La forme du champ (à réécrire sur la copie)`,
        b: [
          { p: String.raw`C'est exactement l'étude de l'exercice 1, question 1 (les deux plans y sont dessinés).` },
          { list: [
            String.raw`Plan contenant le fil et $M$, plan perpendiculaire au fil passant par $M$ : deux plans de symétrie des charges. $\vec E$ est sur leur intersection : selon $\vec u_r$.`,
            String.raw`Invariance par translation selon $z$ et par rotation d'angle $\theta$ : la norme ne dépend que de $r$.`,
          ] },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
        ] },
      { t: String.raw`Pourquoi cette forme rend le théorème utilisable`,
        b: [
          { p: String.raw`Le théorème donne un seul nombre (le flux total). Pour en tirer $E$ en un point, il faut pouvoir sortir $E$ de l'intégrale. C'est possible s'il existe une surface où $E$ garde la même valeur et où $\vec E$ est parallèle à $d\vec S$.` },
          { svg: figTop, cap: String.raw`Tous les points à la même distance $r$ du fil voient le même $E(r)$, et le champ y est perpendiculaire au cylindre de rayon $r$.` },
          { p: String.raw`Ici cette surface existe : le cylindre d'axe $(Oz)$ et de rayon $r$. C'est ce que donne la forme $E(r)\,\vec u_r$ : une seule direction, une seule variable.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`Choisir la surface et la découper en trois faces`,
        b: [
          { p: String.raw`Recette : la surface de Gauss passe par $M$ et suit la variable du champ. Le champ dépend de $r$ : on prend la surface $r = \text{cste}$, un cylindre d'axe $(Oz)$ de rayon $r$. On lui donne une hauteur $h$ quelconque et on le ferme par deux disques.` },
          { p: String.raw`Le flux total est la somme de trois flux : base du haut, base du bas, surface latérale.` },
        ] },
      { t: String.raw`Dessiner le champ et le vecteur surface sur chaque face`,
        b: [
          { svg: figFlux, cap: String.raw`En bleu le champ $\vec E$, toujours radial. En jaune $d\vec S$, toujours vers l'extérieur du cylindre.` },
        ] },
      { t: String.raw`Les deux bases : flux nul`,
        b: [
          { p: String.raw`Sur la base du haut, $d\vec S = dS\,\vec u_z$ (vers le haut, c'est l'extérieur). Sur celle du bas, $d\vec S = -dS\,\vec u_z$. Le champ est selon $\vec u_r$, et $\vec u_r\cdot\vec u_z = 0$ car ils sont perpendiculaires.` },
          { f: String.raw`\vec E\cdot d\vec S = E(r)\,\vec u_r\cdot(\pm dS\,\vec u_z) = 0 \;\Rightarrow\; \Phi_{\text{haut}} = \Phi_{\text{bas}} = 0` },
          { p: String.raw`Image : le champ rase les bases sans les traverser.` },
        ] },
      { t: String.raw`La surface latérale`,
        b: [
          { p: String.raw`Ici $d\vec S = dS\,\vec u_r$ : parallèle à $\vec E$. Donc $\vec E\cdot d\vec S = E(r)\,dS$. Et tous les points sont à la même distance $r$ : $E(r)$ est une constante, elle sort de l'intégrale.` },
          { f: String.raw`\Phi_{\text{lat}} = \iint E(r)\,dS = E(r)\iint dS = E(r)\times S_{\text{lat}}` },
          { p: String.raw`Aire latérale : déroule le cylindre, tu obtiens un rectangle de largeur $2\pi r$ (le périmètre) et de hauteur $h$. Ou par le calcul avec $dS = r\,d\theta\,dz$ :` },
          { f: String.raw`S_{\text{lat}} = \int_0^{h}\!\!\int_0^{2\pi} r\,d\theta\,dz = r\times 2\pi\times h \;\Rightarrow\; \Phi = E(r)\,2\pi r h` },
        ] },
      { t: String.raw`La charge intérieure`,
        b: [
          { p: String.raw`Qu'est-ce qui est enfermé dans le cylindre ? Un morceau de fil de longueur $h$, entre les deux bases. Le fil porte $\lambda$ coulombs par mètre.` },
          { f: String.raw`Q_{\text{int}} = \lambda\,h` },
        ] },
      { t: String.raw`Égaler et isoler le champ`,
        b: [
          { f: String.raw`E(r)\,2\pi r h = \frac{\lambda h}{\varepsilon_0}` },
          { p: String.raw`On simplifie par $h$ des deux côtés, puis on divise par $2\pi r$ :` },
          { f: String.raw`E(r) = \frac{\lambda}{2\pi\varepsilon_0\,r} \;\Rightarrow\; \vec E(M) = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r` },
          { p: String.raw`Contrôles : $h$ a disparu (elle était arbitraire, le résultat ne doit pas en dépendre) ; on retrouve le résultat de Coulomb de l'exercice 1 ; $\lambda \gt 0$ donne un champ qui s'éloigne du fil.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Relier la charge par mètre à la densité volumique`,
        b: [
          { p: String.raw`$\rho$ est une charge par mètre cube. Prends une tranche de fil épais de hauteur $h$ : c'est un cylindre de base $\pi a^2$, de volume $\pi a^2 h$.` },
          { f: String.raw`Q_{\text{tranche}} = \rho\,\pi a^2 h \;\Rightarrow\; \lambda = \frac{Q_{\text{tranche}}}{h} = \rho\,\pi a^2` },
        ] },
      { t: String.raw`Ce qui ne change pas, et ce qui change`,
        b: [
          { p: String.raw`Le cylindre plein a les mêmes symétries et invariances que le fil fin : $\vec E = E(r)\,\vec u_r$. On garde le même cylindre de Gauss (rayon $r$, hauteur $h$), donc le même flux $E(r)\,2\pi r h$. La seule chose à refaire est $Q_{\text{int}}$, qui dépend de la position de $M$.` },
          { svg: figEpais, cap: String.raw`Vue en coupe. En bleu le fil épais de rayon $a$, en pointillés jaunes le cylindre de Gauss de rayon $r$. À gauche il est dans la matière, à droite il l'entoure.` },
        ] },
      { t: String.raw`Cas r inférieur à a : on n'enferme qu'une partie de la charge`,
        b: [
          { p: String.raw`Le cylindre de Gauss a pour volume $\pi r^2 h$, et il est entièrement rempli de charge de densité $\rho$.` },
          { f: String.raw`Q_{\text{int}} = \rho\,\pi r^2 h \;\Rightarrow\; E(r)\,2\pi r h = \frac{\rho\,\pi r^2 h}{\varepsilon_0}` },
          { p: String.raw`On divise par $2\pi r h$ : $\pi$ et $h$ partent, $\dfrac{r^2}{r} = r$.` },
          { f: String.raw`E(r) = \frac{\rho\,r}{2\varepsilon_0}` },
          { p: String.raw`L'énoncé veut $\lambda$ : on remplace $\rho = \dfrac{\lambda}{\pi a^2}$.` },
          { f: String.raw`\vec E = \frac{\lambda\,r}{2\pi\varepsilon_0\,a^2}\,\vec u_r \qquad (r \lt a)` },
        ] },
      { t: String.raw`Cas r supérieur à a : on enferme toute la tranche`,
        b: [
          { p: String.raw`Le cylindre de Gauss est plus gros que le fil. La charge s'arrête en $r = a$ : au-delà, c'est du vide. Le volume chargé enfermé est $\pi a^2 h$.` },
          { f: String.raw`Q_{\text{int}} = \rho\,\pi a^2 h = \lambda h \;\Rightarrow\; E(r)\,2\pi r h = \frac{\lambda h}{\varepsilon_0} \;\Rightarrow\; \vec E = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r \qquad (r \gt a)` },
        ] },
      { t: String.raw`Continuité en r = a et allure`,
        b: [
          { p: String.raw`On met $r = a$ dans chaque formule.` },
          { f: String.raw`\frac{\lambda\,a}{2\pi\varepsilon_0\,a^2} = \frac{\lambda}{2\pi\varepsilon_0\,a} \qquad\text{et}\qquad \frac{\lambda}{2\pi\varepsilon_0\,a}` },
          { p: String.raw`Même valeur : le champ est continu. C'est la règle pour une charge répartie en volume.` },
          { svg: figGraphE, cap: String.raw`Nul sur l'axe, proportionnel à $r$ dans le fil, maximal à la surface, puis en $\dfrac{1}{r}$ dehors.` },
        ] },
      { t: String.raw`Fil épais ou fil fin, vu de l'extérieur`,
        b: [
          { p: String.raw`Pour $r \gt a$, la formule ne contient plus $a$ : c'est mot pour mot celle du fil fin de même $\lambda$. Dehors, aucune mesure du champ ne permet de savoir si la charge est sur l'axe ou étalée dans un cylindre. C'est pour cela qu'on a le droit de modéliser un fil réel par un fil sans épaisseur.` },
          { warn: String.raw`Le piège est toujours $Q_{\text{int}}$ : le rayon à mettre est le plus petit des deux entre $r$ (la surface de Gauss) et $a$ (la matière chargée).` },
        ] },
    ],
    // ───────────────────────────── Exercice 3 ─────────────────────────────
    '2.0': [
      { t: String.raw`L'outil : le lien entre champ et potentiel`,
        b: [
          { p: String.raw`Rappel du cours : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Le gradient donne une composante par coordonnée. Ici le champ n'a qu'une composante, sur $\vec u_r$, et elle ne dépend que de $r$. Donc $V$ ne dépend que de $r$, et il ne reste qu'une ligne du gradient :` },
          { f: String.raw`E(r) = -\frac{dV}{dr}` },
          { p: String.raw`On connaît $E(r)$, on cherche $V(r)$ : il faut remonter de la dérivée à la fonction, donc intégrer.` },
        ] },
      { t: String.raw`Séparer et intégrer`,
        b: [
          { p: String.raw`On passe $dr$ de l'autre côté et on remplace $E(r)$ :` },
          { f: String.raw`dV = -E(r)\,dr = -\frac{\lambda}{2\pi\varepsilon_0}\,\frac{dr}{r}` },
          { p: String.raw`$\dfrac{\lambda}{2\pi\varepsilon_0}$ est une constante. Une primitive de $\dfrac{1}{r}$ est $\ln r$. On n'oublie pas la constante d'intégration :` },
          { f: String.raw`V(r) = -\frac{\lambda}{2\pi\varepsilon_0}\,\ln r + \text{cste}` },
        ] },
      { t: String.raw`Fixer la constante avec la référence`,
        b: [
          { p: String.raw`L'énoncé impose $V(R_0) = V_0$. On écrit la formule en $r = R_0$ :` },
          { f: String.raw`V_0 = -\frac{\lambda}{2\pi\varepsilon_0}\,\ln R_0 + \text{cste} \;\Rightarrow\; \text{cste} = V_0 + \frac{\lambda}{2\pi\varepsilon_0}\,\ln R_0` },
          { p: String.raw`On remet cette constante dans $V(r)$ et on factorise :` },
          { f: String.raw`V(r) = V_0 - \frac{\lambda}{2\pi\varepsilon_0}\,\big(\ln r - \ln R_0\big)` },
          { p: String.raw`Règle des logarithmes : $\ln a - \ln b = \ln\dfrac{a}{b}$.` },
          { f: String.raw`V(r) = V_0 - \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{r}{R_0}` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { list: [
            String.raw`En $r = R_0$ : $\ln 1 = 0$, il reste $V_0$. La référence est respectée.`,
            String.raw`En dérivant : $-\dfrac{dV}{dr} = \dfrac{\lambda}{2\pi\varepsilon_0}\times\dfrac{1}{r}$. On retrouve $E(r)$.`,
            String.raw`Sens : pour $\lambda \gt 0$, $V$ diminue quand $r$ augmente. Le champ pointe bien vers les potentiels décroissants.`,
          ] },
          { svg: figV, cap: String.raw`Allure de $V(r)$ pour $\lambda \gt 0$ : une courbe en $-\ln r$, accrochée au point $(R_0, V_0)$.` },
          { warn: String.raw`Le logarithme porte sur un rapport de deux longueurs, donc sur un nombre sans unité. Écrire $\ln r$ seul dans le résultat final est mal vu.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Regarder la limite à l'infini`,
        b: [
          { p: String.raw`Choisir $V = 0$ à l'infini suppose que $V$ a une limite finie quand $r \to +\infty$. On regarde la formule : quand $r \to +\infty$, $\dfrac{r}{R_0} \to +\infty$ et $\ln\dfrac{r}{R_0} \to +\infty$.` },
          { f: String.raw`V(r) = V_0 - \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{r}{R_0} \;\xrightarrow[r\to+\infty]{}\; -\infty \qquad (\lambda \gt 0)` },
          { p: String.raw`Pas de limite finie : aucune constante ne peut rendre $V$ nul à l'infini. La réponse est non.` },
        ] },
      { t: String.raw`La raison physique`,
        b: [
          { p: String.raw`Pour une charge ponctuelle, $V = \dfrac{Kq}{r}$ tend vers $0$ : très loin, on ne sent plus la charge. Le fil infini, lui, porte une charge totale infinie et il y a des charges jusqu'à l'infini. On n'est jamais loin de toutes les charges.` },
          { p: String.raw`Ce qu'on fait à la place : on fixe la référence à distance finie, $V(R_0) = V_0$. Cela ne gêne pas, car seules les différences de potentiel se mesurent, et elles restent finies (question suivante).` },
        ] },
    ],
    '2.2': [
      { t: String.raw`Écrire les deux potentiels et soustraire`,
        b: [
          { f: String.raw`V(r_1) = V_0 - \frac{\lambda}{2\pi\varepsilon_0}\ln\frac{r_1}{R_0} \qquad V(r_2) = V_0 - \frac{\lambda}{2\pi\varepsilon_0}\ln\frac{r_2}{R_0}` },
          { p: String.raw`Dans la différence, $V_0 - V_0 = 0$. Attention au signe moins devant la deuxième ligne :` },
          { f: String.raw`U = -\frac{\lambda}{2\pi\varepsilon_0}\ln\frac{r_1}{R_0} + \frac{\lambda}{2\pi\varepsilon_0}\ln\frac{r_2}{R_0} = \frac{\lambda}{2\pi\varepsilon_0}\left(\ln\frac{r_2}{R_0} - \ln\frac{r_1}{R_0}\right)` },
        ] },
      { t: String.raw`Regrouper les logarithmes`,
        b: [
          { p: String.raw`$\ln a - \ln b = \ln\dfrac{a}{b}$, avec $a = \dfrac{r_2}{R_0}$ et $b = \dfrac{r_1}{R_0}$. Les $R_0$ se simplifient dans le rapport :` },
          { f: String.raw`\frac{r_2/R_0}{r_1/R_0} = \frac{r_2}{r_1} \;\Rightarrow\; U = \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{r_2}{r_1}` },
          { p: String.raw`Il ne reste ni $V_0$ ni $R_0$ : la différence de potentiel ne dépend pas de la référence. C'est général.` },
        ] },
      { t: String.raw`Application numérique à la main`,
        b: [
          { p: String.raw`On n'a pas $\varepsilon_0$ mais $K = \dfrac{1}{4\pi\varepsilon_0}$. On fait apparaître $K$ : $\dfrac{1}{2\pi\varepsilon_0} = \dfrac{2}{4\pi\varepsilon_0} = 2K$.` },
          { list: [
            String.raw`$2K\lambda$ avec $\lambda = 10\cdot 10^{-9}\ \mathrm{C\cdot m^{-1}}$ : nombres $2\times 9\times 10 = 180$, puissances $10^{9}\times 10^{-9} = 1$. Donc $2K\lambda = 180\ \mathrm{V}$.`,
            String.raw`Le rapport : $\dfrac{r_2}{r_1} = \dfrac{10}{5} = 2$. Pas besoin de convertir en mètres, les centimètres se simplifient.`,
            String.raw`$180\times 0{,}69$ : $180\times 0{,}7 = 126$, moins $180\times 0{,}01 = 1{,}8$, soit $124{,}2$.`,
          ] },
          { f: String.raw`U = 2K\lambda\,\ln 2 \approx 180\times 0{,}69 \approx 124\ \mathrm{V}` },
        ] },
      { t: String.raw`Contrôle du signe`,
        b: [
          { p: String.raw`$r_2 \gt r_1$, donc $\ln\dfrac{r_2}{r_1} \gt 0$ et $U \gt 0$ : le point le plus proche du fil positif est au potentiel le plus haut. C'est cohérent avec un potentiel qui décroît quand on s'éloigne.` },
          { warn: String.raw`Si tu trouves $\ln\dfrac{r_1}{r_2}$, ton $U$ est négatif : tu as perdu un signe moins dans la soustraction.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`Les équipotentielles`,
        b: [
          { p: String.raw`Une équipotentielle est l'ensemble des points où $V$ a la même valeur. $V$ ne dépend que de $r$ : même $V$ veut dire même $r$. Les points à distance $r$ fixée d'un axe forment un cylindre d'axe $(Oz)$.` },
          { svg: figEqui, cap: String.raw`Les trois équipotentielles de l'exercice. Le champ, radial, les traverse à angle droit.` },
        ] },
      { t: String.raw`Trouver la distance où la chute de potentiel est doublée`,
        b: [
          { p: String.raw`La formule de la question 3 marche pour n'importe quelle paire de distances : $V(r_1) - V(r_3) = \dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{r_3}{r_1}$. On veut que cela vaille $2U = 2\,\dfrac{\lambda}{2\pi\varepsilon_0}\ln 2$. On simplifie par $\dfrac{\lambda}{2\pi\varepsilon_0}$ :` },
          { f: String.raw`\ln\frac{r_3}{r_1} = 2\ln 2 = \ln\!\big(2^2\big) = \ln 4 \;\Rightarrow\; \frac{r_3}{r_1} = 4` },
          { f: String.raw`r_3 = 4\,r_1 = 4\times 5 = 20\ \mathrm{cm}` },
          { p: String.raw`Lecture : de $5$ à $10\ \mathrm{cm}$ le potentiel baisse de $U$, de $10$ à $20\ \mathrm{cm}$ encore de $U$. Doubler la distance coûte toujours la même chute.` },
        ] },
      { t: String.raw`Le travail de la force électrique`,
        b: [
          { p: String.raw`Rappel du cours : la force $q\vec E$ dérive de l'énergie potentielle $qV$. Son travail entre un départ et une arrivée vaut la diminution de cette énergie :` },
          { f: String.raw`W = q\,\big(V_{\text{départ}} - V_{\text{arrivée}}\big) = q\,\big(V(r_1) - V(r_2)\big) = q\,U` },
          { p: String.raw`Le chemin suivi n'intervient pas, seules les distances de départ et d'arrivée comptent.` },
        ] },
      { t: String.raw`Application numérique et signe`,
        b: [
          { p: String.raw`$q = 2\cdot 10^{-9}\ \mathrm{C}$ et $U \approx 124\ \mathrm{V}$ : $2\times 124 = 248$, donc $W \approx 248\cdot 10^{-9}\ \mathrm{J}$. En écriture scientifique :` },
          { f: String.raw`W \approx 2{,}48\cdot 10^{-7}\ \mathrm{J} \approx 2{,}5\cdot 10^{-7}\ \mathrm{J}` },
          { p: String.raw`$W \gt 0$ : la charge positive est repoussée par le fil positif, et elle s'éloigne. La force va dans le sens du déplacement, elle est motrice.` },
        ] },
    ],
    // ───────────────────────────── Exercice 4 ─────────────────────────────
    '3.0': [
      { t: String.raw`La règle du cours pour le champ magnétique`,
        b: [
          { p: String.raw`On teste encore les plans passant par $M$, mais sur les courants, et la conclusion est inversée par rapport à $\vec E$ :` },
          { list: [
            String.raw`Plan de symétrie des courants : $\vec B(M)$ est perpendiculaire à ce plan.`,
            String.raw`Plan d'antisymétrie des courants : $\vec B(M)$ est contenu dans ce plan.`,
          ] },
          { p: String.raw`Le test : tu prends l'image du courant dans le plan (miroir). Même courant, même sens : symétrie. Même courant, sens inversé : antisymétrie.` },
        ] },
      { t: String.raw`Le plan qui contient le fil : symétrie`,
        b: [
          { svg: figPlansB, cap: String.raw`Mêmes plans que pour le fil chargé. $\Pi_1$ (bleu) est la feuille, $\Pi_2$ (jaune) est horizontal. Le résultat : $\vec B(M)$ perpendiculaire à la feuille.` },
          { p: String.raw`Le fil est dans $\Pi_1$ : chaque morceau de courant est sa propre image, avec le même sens (vers le haut). $\Pi_1$ est un plan de symétrie. Donc $\vec B(M)$ est perpendiculaire à $\Pi_1 = (M, \vec e_r, \vec e_z)$ : il est selon $\vec e_\theta$. Un seul plan a suffi.` },
        ] },
      { t: String.raw`Le plan perpendiculaire au fil : antisymétrie`,
        b: [
          { p: String.raw`Dans le miroir $\Pi_2$, le haut et le bas s'échangent. Un courant qui monte a pour image un courant qui descend. On retrouve le même fil, mais avec le courant inversé : $\Pi_2$ est un plan d'antisymétrie.` },
          { p: String.raw`Donc $\vec B(M)$ est contenu dans $\Pi_2 = (M, \vec e_r, \vec e_\theta)$. C'est compatible avec l'étape précédente : $\vec e_\theta$ est bien dans ce plan. Les deux plans disent la même chose, c'est un bon contrôle.` },
        ] },
      { t: String.raw`Invariances : la variable`,
        b: [
          { p: String.raw`Comme pour le fil chargé : faire glisser le fil le long de $(Oz)$ ou le faire tourner autour de $(Oz)$ ne change rien au courant. La norme ne dépend ni de $z$ ni de $\theta$.` },
          { f: String.raw`\vec B(M) = B_\theta(r)\,\vec e_\theta` },
        ] },
      { t: String.raw`Comparer avec le champ électrique du fil chargé`,
        b: [
          { svg: figTopEB, cap: String.raw`Vue de dessus. La ligne bleue est la trace du plan $\Pi_1$. $\vec E$ est couché dedans, $\vec B$ le traverse à angle droit.` },
          { p: String.raw`Même plan $\Pi_1$, plan de symétrie dans les deux cas, conclusions opposées : $\vec E$ est dans $\Pi_1$ (radial, selon $\vec u_r$), $\vec B$ est perpendiculaire à $\Pi_1$ (orthoradial, selon $\vec e_\theta$). Le champ électrique part du fil, le champ magnétique tourne autour.` },
          { warn: String.raw`Ne recopie pas la phrase de l'électrostatique. Si tu écris que $\vec B$ est dans le plan de symétrie, tu trouves un champ radial et tout le reste de l'exercice est faux.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`La loi, et qui est qui`,
        b: [
          { f: String.raw`d\vec B = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PM}}{PM^3}` },
          { list: [
            String.raw`$d\vec l$ : petit morceau de fil en $P$, orienté dans le sens du courant. Ici $d\vec l = dz\,\vec e_z$.`,
            String.raw`$\overrightarrow{PM}$ : de la source $P$ vers le point $M$ où on veut le champ.`,
            String.raw`$PM^3$ en bas, car en haut il y a le vecteur $\overrightarrow{PM}$ entier (de longueur $PM$), pas un vecteur unitaire.`,
          ] },
        ] },
      { t: String.raw`Décomposer le vecteur PM dans la base`,
        b: [
          { svg: figBiot2, cap: String.raw`Pour aller de $P$ à $M$ : on descend de $z$ le long du fil jusqu'à $H$, puis on avance de $r$ jusqu'à $M$.` },
          { f: String.raw`\overrightarrow{PM} = \overrightarrow{PH} + \overrightarrow{HM} = -z\,\vec e_z + r\,\vec e_r` },
        ] },
      { t: String.raw`Le produit vectoriel, terme par terme`,
        b: [
          { p: String.raw`Rappel : la base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe. On tourne dans l'ordre $r \to \theta \to z \to r$ : $\vec e_r\wedge\vec e_\theta = \vec e_z$, $\vec e_\theta\wedge\vec e_z = \vec e_r$, $\vec e_z\wedge\vec e_r = \vec e_\theta$. Un vecteur avec lui-même donne $\vec 0$.` },
          { f: String.raw`d\vec l\wedge\overrightarrow{PM} = dz\,\vec e_z\wedge\big(r\,\vec e_r - z\,\vec e_z\big) = r\,dz\,\underbrace{\vec e_z\wedge\vec e_r}_{\vec e_\theta} - z\,dz\,\underbrace{\vec e_z\wedge\vec e_z}_{\vec 0}` },
          { f: String.raw`d\vec l\wedge\overrightarrow{PM} = r\,dz\,\vec e_\theta` },
          { p: String.raw`Vérification avec la main droite sur le schéma : index selon $d\vec l$ (vers le haut), majeur selon $\overrightarrow{PM}$ (vers la droite), le pouce s'enfonce dans la feuille. C'est bien $\vec e_\theta$ en $M$.` },
          { p: String.raw`Bonne nouvelle : le résultat est selon $\vec e_\theta$ quel que soit $P$. Tous les $d\vec B$ ont la même direction, il n'y a pas de projection à faire (pas de $\cos\alpha$ à rajouter à la main, contrairement à Coulomb).` },
        ] },
      { t: String.raw`Passer à l'angle, un facteur à la fois`,
        b: [
          { p: String.raw`On a $dB_\theta = \dfrac{\mu_0 I}{4\pi}\,\dfrac{r\,dz}{PM^3}$. Même triangle $HMP$ que dans l'exercice 1 : $z = r\tan\alpha$, $dz = \dfrac{r}{\cos^2\alpha}\,d\alpha$, $PM = \dfrac{r}{\cos\alpha}$, donc $\dfrac{1}{PM^3} = \dfrac{\cos^3\alpha}{r^3}$.` },
          { f: String.raw`dB_\theta = \frac{\mu_0 I}{4\pi}\times r\times\underbrace{\frac{r\,d\alpha}{\cos^2\alpha}}_{dz}\times\underbrace{\frac{\cos^3\alpha}{r^3}}_{1/PM^3}` },
          { list: [
            String.raw`Les cosinus : $\dfrac{\cos^3\alpha}{\cos^2\alpha} = \cos\alpha$.`,
            String.raw`Les $r$ : $\dfrac{r\times r}{r^3} = \dfrac{1}{r}$.`,
          ] },
          { f: String.raw`dB_\theta = \frac{\mu_0 I}{4\pi r}\,\cos\alpha\,d\alpha` },
        ] },
      { t: String.raw`Intégrer sur tout le fil`,
        b: [
          { p: String.raw`Fil infini : $\alpha$ va de $-\dfrac{\pi}{2}$ à $+\dfrac{\pi}{2}$ (même raisonnement et même schéma qu'à l'exercice 1, question 3).` },
          { f: String.raw`B_\theta = \frac{\mu_0 I}{4\pi r}\,\Big[\sin\alpha\Big]_{-\pi/2}^{+\pi/2} = \frac{\mu_0 I}{4\pi r}\times 2 = \frac{\mu_0 I}{2\pi r}` },
          { f: String.raw`\vec B(M) = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        ] },
      { t: String.raw`Contrôles : sens et analogie`,
        b: [
          { list: [
            String.raw`Sens : main droite, pouce dans le sens du courant, les doigts s'enroulent dans le sens de $\vec B$ (règle du tire-bouchon du cours). Avec $I$ selon $+\vec e_z$, on tourne selon $+\vec e_\theta$.`,
            String.raw`Analogie : c'est exactement l'intégrale du fil chargé, $\dfrac{K\lambda}{r}\cos\alpha\,d\alpha$, avec $K\lambda$ remplacé par $\dfrac{\mu_0 I}{4\pi}$. Les deux champs décroissent en $\dfrac{1}{r}$.`,
          ] },
          { warn: String.raw`L'ordre compte : $\overrightarrow{PM}\wedge d\vec l$ donnerait $-\vec e_\theta$. Et si tu mets $PM^2$ au lieu de $PM^3$, il te reste un $\cos^2\alpha$ et un résultat faux d'un facteur.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`L'énoncé du théorème`,
        b: [
          { f: String.raw`\oint_{\mathcal C}\vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}` },
          { list: [
            String.raw`$\mathcal C$ : une ligne fermée que tu choisis, et que tu orientes (tu décides d'un sens de parcours).`,
            String.raw`À gauche : la circulation de $\vec B$ le long de $\mathcal C$.`,
            String.raw`$I_{\text{enlacé}}$ : somme des courants qui traversent la surface tendue sur $\mathcal C$, chacun avec un signe.`,
          ] },
        ] },
      { t: String.raw`Choisir le contour et l'orienter`,
        b: [
          { p: String.raw`Recette, comme pour Gauss : le contour passe par $M$ et suit le champ. Ici $\vec B = B_\theta(r)\,\vec e_\theta$ : on prend le cercle d'axe $(Oz)$ et de rayon $r$. C'est une ligne de champ. On l'oriente dans le sens de $+\vec e_\theta$.` },
          { svg: figAmp, cap: String.raw`Le cercle d'Ampère (jaune) avec son sens de parcours. En tout point, $d\vec l$ et $\vec B$ sont tangents au cercle, dans le même sens.` },
        ] },
      { t: String.raw`Calculer la circulation`,
        b: [
          { p: String.raw`Sur le cercle, un petit déplacement vaut $d\vec l = r\,d\theta\,\vec e_\theta$ (longueur d'arc $r\,d\theta$). Donc $\vec B\cdot d\vec l = B_\theta(r)\,r\,d\theta$, car $\vec e_\theta\cdot\vec e_\theta = 1$. Sur tout le cercle $r$ est fixé : $B_\theta(r)$ et $r$ sortent de l'intégrale.` },
          { f: String.raw`\oint_{\mathcal C}\vec B\cdot d\vec l = B_\theta(r)\,r\int_0^{2\pi} d\theta = B_\theta(r)\times 2\pi r` },
          { p: String.raw`C'est le champ multiplié par le périmètre du cercle.` },
        ] },
      { t: String.raw`Le courant enlacé et son signe`,
        b: [
          { p: String.raw`La surface tendue sur le cercle est le disque de rayon $r$. Le fil le perce une fois : un seul courant, $I$.` },
          { p: String.raw`Le signe : main droite, les doigts dans le sens du contour ($+\vec e_\theta$), le pouce donne la normale positive du disque, ici $+\vec e_z$. Le courant va selon $+\vec e_z$, dans le sens du pouce : il compte positivement.` },
          { f: String.raw`I_{\text{enlacé}} = +I` },
        ] },
      { t: String.raw`Conclure`,
        b: [
          { f: String.raw`B_\theta(r)\times 2\pi r = \mu_0 I \;\Rightarrow\; B_\theta(r) = \frac{\mu_0 I}{2\pi r} \;\Rightarrow\; \vec B(M) = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
          { p: String.raw`Même résultat que Biot et Savart, sans intégrale. $B_\theta$ est positif : le champ tourne bien dans le sens choisi pour le contour.` },
          { warn: String.raw`Gauss : surface fermée, flux, aire $2\pi r h$. Ampère : ligne fermée, circulation, longueur $2\pi r$. Si un $h$ apparaît dans ton calcul d'Ampère, tu as mélangé les deux.` },
        ] },
    ],
    '3.3': [
      { t: String.raw`Préparer le calcul sans calculatrice`,
        b: [
          { p: String.raw`Dans $B = \dfrac{\mu_0 I}{2\pi r}$, on simplifie d'abord les $\pi$ :` },
          { f: String.raw`\frac{\mu_0}{2\pi} = \frac{4\pi\cdot 10^{-7}}{2\pi} = 2\cdot 10^{-7}\ \text{SI} \;\Rightarrow\; B = 2\cdot 10^{-7}\times\frac{I}{r}` },
          { p: String.raw`Conversion : $r = 2\ \mathrm{cm} = 2\cdot 10^{-2}\ \mathrm{m}$.` },
        ] },
      { t: String.raw`Le calcul`,
        b: [
          { list: [
            String.raw`$\dfrac{I}{r} = \dfrac{5}{2\cdot 10^{-2}} = 2{,}5\cdot 10^{2}$.`,
            String.raw`$2\cdot 10^{-7}\times 2{,}5\cdot 10^{2}$ : nombres $2\times 2{,}5 = 5$, puissances $10^{-7}\times 10^{2} = 10^{-5}$.`,
          ] },
          { f: String.raw`B = 5\cdot 10^{-5}\ \mathrm{T}` },
          { p: String.raw`Ordre de grandeur : c'est comparable au champ magnétique terrestre. Un fil ordinaire crée un champ faible.` },
        ] },
      { t: String.raw`Champ dix fois plus faible`,
        b: [
          { p: String.raw`$B$ est proportionnel à $\dfrac{1}{r}$ : le produit $B\times r$ reste constant. Pour diviser $B$ par $10$, il faut multiplier $r$ par $10$.` },
          { f: String.raw`r' = 10\times 2\ \mathrm{cm} = 20\ \mathrm{cm}` },
          { p: String.raw`Vérification : $2\cdot 10^{-7}\times\dfrac{5}{0{,}2} = 2\cdot 10^{-7}\times 25 = 5\cdot 10^{-6}\ \mathrm{T}$. C'est bien dix fois moins.` },
        ] },
    ],
    // ───────────────────────────── Exercice 5 ─────────────────────────────
    '4.0': [
      { t: String.raw`La méthode, la même pour chaque fil`,
        b: [
          { p: String.raw`Superposition : le champ total est la somme vectorielle des champs que chaque fil créerait seul. Pour un fil, on utilise le résultat de l'exercice 4 en trois gestes :` },
          { list: [
            String.raw`la distance $d$ du fil à $M$, qui donne la norme $\dfrac{\mu_0 I}{2\pi d}$ ;`,
            String.raw`le vecteur unitaire $\vec u$ qui va du fil vers $M$ (c'est le $\vec e_r$ de ce fil) ;`,
            String.raw`la direction $\vec e_\theta = \vec e_z\wedge\vec e_r$, donc ici $\vec e_z\wedge\vec u$.`,
          ] },
          { f: String.raw`\vec B = \frac{\mu_0 I}{2\pi d}\;\vec e_z\wedge\vec u` },
          { p: String.raw`Produits utiles, base $(\vec e_x, \vec e_y, \vec e_z)$ directe : $\vec e_z\wedge\vec e_x = \vec e_y$ et $\vec e_z\wedge\vec e_y = -\vec e_x$.` },
        ] },
      { t: String.raw`Dessiner : chaque champ est tangent au cercle centré sur son fil`,
        b: [
          { svg: figFils1, cap: String.raw`Les courants sortent de la feuille : les lignes de champ tournent dans le sens trigonométrique. En $M$, celle du fil 1 part vers la gauche, celle du fil 2 part vers le haut.` },
        ] },
      { t: String.raw`Fil 1, puis fil 2`,
        b: [
          { list: [
            String.raw`Fil 1, en $A_1(a, 0)$ : $\overrightarrow{A_1M} = (a - a)\,\vec e_x + (a - 0)\,\vec e_y = a\,\vec e_y$. Donc $d = a$, $\vec u = \vec e_y$, et $\vec e_z\wedge\vec e_y = -\vec e_x$.`,
            String.raw`Fil 2, en $A_2(0, a)$ : $\overrightarrow{A_2M} = (a - 0)\,\vec e_x + (a - a)\,\vec e_y = a\,\vec e_x$. Donc $d = a$, $\vec u = \vec e_x$, et $\vec e_z\wedge\vec e_x = \vec e_y$.`,
          ] },
          { f: String.raw`\vec B_1(M) = -\frac{\mu_0 I}{2\pi a}\,\vec e_x \qquad \vec B_2(M) = +\frac{\mu_0 I}{2\pi a}\,\vec e_y` },
          { p: String.raw`Contrôle sur le schéma : vers la gauche pour le fil 1, vers le haut pour le fil 2. C'est bien cela.` },
        ] },
      { t: String.raw`Somme vectorielle et norme`,
        b: [
          { p: String.raw`On ajoute composante par composante, en factorisant $\dfrac{\mu_0 I}{2\pi a}$ :` },
          { f: String.raw`\vec B_1 + \vec B_2 = \frac{\mu_0 I}{2\pi a}\,\big(-\vec e_x + \vec e_y\big)` },
          { p: String.raw`Norme du vecteur $-\vec e_x + \vec e_y$ : $\sqrt{(-1)^2 + 1^2} = \sqrt 2$.` },
          { f: String.raw`\|\vec B_1 + \vec B_2\| = \frac{\sqrt 2\,\mu_0 I}{2\pi a}` },
        ] },
      { t: String.raw`Application numérique à la main`,
        b: [
          { list: [
            String.raw`$\dfrac{\mu_0}{2\pi} = 2\cdot 10^{-7}$ SI, et $a = 10\ \mathrm{cm} = 0{,}1\ \mathrm{m}$.`,
            String.raw`$\dfrac{I}{a} = \dfrac{10}{0{,}1} = 100$, donc $\dfrac{\mu_0 I}{2\pi a} = 2\cdot 10^{-7}\times 10^{2} = 2\cdot 10^{-5}\ \mathrm{T}$.`,
            String.raw`On multiplie par $\sqrt 2 \approx 1{,}41$ : $1{,}41\times 2 = 2{,}82$.`,
          ] },
          { f: String.raw`\|\vec B_1 + \vec B_2\| \approx 2{,}8\cdot 10^{-5}\ \mathrm{T}` },
          { warn: String.raw`La norme de la somme n'est pas la somme des normes : $2\cdot 10^{-5} + 2\cdot 10^{-5} = 4\cdot 10^{-5}\ \mathrm{T}$ est faux, car les deux champs sont perpendiculaires.` },
        ] },
    ],
    '4.1': [
      { t: String.raw`Distance et direction pour le fil 3`,
        b: [
          { p: String.raw`Le fil 3 est en $O(0, 0)$ : $\overrightarrow{OM} = a\,\vec e_x + a\,\vec e_y$. Sa longueur est la diagonale du carré :` },
          { f: String.raw`d = \sqrt{a^2 + a^2} = a\sqrt 2 \qquad \vec u = \frac{\overrightarrow{OM}}{d} = \frac{\vec e_x + \vec e_y}{\sqrt 2}` },
          { svg: figFils3, cap: String.raw`$\vec B_3$ est perpendiculaire à la diagonale $(OM)$. Il est dans la même direction que $\vec B_1 + \vec B_2$ : on peut les mettre bout à bout.` },
        ] },
      { t: String.raw`Calculer le champ du fil 3`,
        b: [
          { p: String.raw`Le produit vectoriel, terme par terme : $\vec e_z\wedge(\vec e_x + \vec e_y) = \vec e_z\wedge\vec e_x + \vec e_z\wedge\vec e_y = \vec e_y - \vec e_x$.` },
          { f: String.raw`\vec B_3(M) = \frac{\mu_0 I_3}{2\pi\,a\sqrt 2}\times\frac{-\vec e_x + \vec e_y}{\sqrt 2}` },
          { p: String.raw`Les deux $\sqrt 2$ du dénominateur se multiplient : $\sqrt 2\times\sqrt 2 = 2$, et $2\pi\times 2 = 4\pi$.` },
          { f: String.raw`\vec B_3(M) = \frac{\mu_0 I_3}{4\pi a}\,\big(-\vec e_x + \vec e_y\big)` },
          { p: String.raw`La formule garde $I_3$ algébrique : si $I_3$ est négatif, le champ se retourne tout seul.` },
        ] },
      { t: String.raw`Champ total quand les trois courants sont égaux`,
        b: [
          { p: String.raw`On ajoute au résultat de la question 1. Les deux vecteurs ont le même facteur $(-\vec e_x + \vec e_y)$ : on additionne les coefficients, en mettant tout sur $4\pi a$.` },
          { f: String.raw`\frac{\mu_0 I}{2\pi a} + \frac{\mu_0 I}{4\pi a} = \frac{2\mu_0 I}{4\pi a} + \frac{\mu_0 I}{4\pi a} = \frac{3\mu_0 I}{4\pi a}` },
          { f: String.raw`\vec B(M) = \frac{3\mu_0 I}{4\pi a}\,\big(-\vec e_x + \vec e_y\big)` },
          { p: String.raw`Norme : $\dfrac{3\mu_0 I}{4\pi a} = \dfrac{3}{2}\times\dfrac{\mu_0 I}{2\pi a} = 1{,}5\times 2\cdot 10^{-5} = 3\cdot 10^{-5}\ \mathrm{T}$, à multiplier par $\sqrt 2$ : $3\times 1{,}41 = 4{,}23$, soit environ $4{,}2\cdot 10^{-5}\ \mathrm{T}$.` },
        ] },
      { t: String.raw`Annuler le champ en M`,
        b: [
          { p: String.raw`On reprend la somme avec $I_3$ quelconque et on demande que le coefficient soit nul :` },
          { f: String.raw`\frac{\mu_0 I}{2\pi a} + \frac{\mu_0 I_3}{4\pi a} = 0` },
          { p: String.raw`On multiplie tout par $\dfrac{4\pi a}{\mu_0}$ : $2I + I_3 = 0$.` },
          { f: String.raw`I_3 = -2I = -20\ \mathrm{A}` },
          { p: String.raw`Lecture : le signe moins veut dire que le courant va selon $-\vec e_z$ (il entre dans la feuille). Il faut $2I$ et non $I$ parce que le fil 3 est plus loin de $M$, et qu'il doit compenser deux fils à la fois.` },
        ] },
    ],
    '4.2': [
      { t: String.raw`Ce qu'on cherche : le champ des autres fils, là où est le fil 3`,
        b: [
          { p: String.raw`La force de Laplace sur un fil vient du champ créé par les autres. On calcule donc en $O$ le champ des fils 1 et 2, pas celui du fil 3. Même méthode : $\vec B = \dfrac{\mu_0 I}{2\pi d}\,\vec e_z\wedge\vec u$, avec $\vec u$ du fil vers $O$ cette fois.` },
          { svg: figFilsO, cap: String.raw`En $O$ : le champ du fil 1 est vers le bas, celui du fil 2 vers la droite. La force sur le fil 3 est dirigée vers $M$.` },
        ] },
      { t: String.raw`Les deux champs en O`,
        b: [
          { list: [
            String.raw`Fil 1 : de $A_1(a, 0)$ vers $O$, on recule selon $x$. $d = a$, $\vec u = -\vec e_x$, et $\vec e_z\wedge(-\vec e_x) = -\vec e_y$.`,
            String.raw`Fil 2 : de $A_2(0, a)$ vers $O$, on descend selon $y$. $d = a$, $\vec u = -\vec e_y$, et $\vec e_z\wedge(-\vec e_y) = +\vec e_x$.`,
          ] },
          { f: String.raw`\vec B(O) = \vec B_1(O) + \vec B_2(O) = \frac{\mu_0 I}{2\pi a}\,\big(\vec e_x - \vec e_y\big)` },
        ] },
      { t: String.raw`La force de Laplace par unité de longueur`,
        b: [
          { p: String.raw`Rappel du cours : $d\vec F = I\,d\vec l\wedge\vec B$, avec $d\vec l$ dans le sens du courant du fil qui subit la force. Ici $d\vec l = dl\,\vec e_z$. Le champ $\vec B(O)$ est le même tout le long du fil 3 : on divise par $dl$.` },
          { f: String.raw`\frac{d\vec F}{dl} = I\,\vec e_z\wedge\vec B(O) = \frac{\mu_0 I^2}{2\pi a}\,\big(\vec e_z\wedge\vec e_x - \vec e_z\wedge\vec e_y\big)` },
          { p: String.raw`On remplace : $\vec e_z\wedge\vec e_x = \vec e_y$ et $\vec e_z\wedge\vec e_y = -\vec e_x$, donc $-\,\vec e_z\wedge\vec e_y = +\vec e_x$.` },
          { f: String.raw`\frac{d\vec F}{dl} = \frac{\mu_0 I^2}{2\pi a}\,\big(\vec e_x + \vec e_y\big)` },
        ] },
      { t: String.raw`Direction, sens, norme`,
        b: [
          { p: String.raw`$\vec e_x + \vec e_y$ est la direction de $\overrightarrow{OM}$ : la force est sur la diagonale, de $O$ vers $M$. Sa norme porte encore un $\sqrt 2$.` },
          { list: [
            String.raw`$I^2 = 100\ \mathrm{A^2}$ et $\dfrac{I^2}{a} = \dfrac{100}{0{,}1} = 10^{3}$.`,
            String.raw`$\dfrac{\mu_0 I^2}{2\pi a} = 2\cdot 10^{-7}\times 10^{3} = 2\cdot 10^{-4}\ \mathrm{N\cdot m^{-1}}$.`,
            String.raw`Fois $1{,}41$ : $2{,}82\cdot 10^{-4}$.`,
          ] },
          { f: String.raw`\left\|\frac{d\vec F}{dl}\right\| = \frac{\sqrt 2\,\mu_0 I^2}{2\pi a} \approx 2{,}8\cdot 10^{-4}\ \mathrm{N\cdot m^{-1}}` },
        ] },
      { t: String.raw`Contrôle avec la règle des courants parallèles`,
        b: [
          { p: String.raw`Le terme selon $\vec e_x$ pointe de $O$ vers le fil 1, le terme selon $\vec e_y$ pointe de $O$ vers le fil 2. Le fil 3 est attiré par chacun, avec $\dfrac{\mu_0 I^2}{2\pi a}$ par mètre : c'est la formule du cours pour deux fils parallèles distants de $a$, et deux courants de même sens s'attirent. Tout est cohérent.` },
          { warn: String.raw`Si tu trouves une force vers l'extérieur du carré, tu as écrit $\vec B\wedge I\,d\vec l$ au lieu de $I\,d\vec l\wedge\vec B$.` },
        ] },
    ],
    '4.3': [
      { t: String.raw`Le champ du fil à l'endroit du proton`,
        b: [
          { p: String.raw`Un seul fil, sur l'axe : c'est le résultat de l'exercice 4, $\vec B = \dfrac{\mu_0 I}{2\pi r}\,\vec e_\theta$. Valeur avec $r = 2\cdot 10^{-2}\ \mathrm{m}$ :` },
          { list: [
            String.raw`$\dfrac{I}{r} = \dfrac{10}{2\cdot 10^{-2}} = 5\cdot 10^{2}$.`,
            String.raw`$B = 2\cdot 10^{-7}\times 5\cdot 10^{2} = 10\cdot 10^{-5} = 10^{-4}\ \mathrm{T}$.`,
          ] },
        ] },
      { t: String.raw`La force de Lorentz et son produit vectoriel`,
        b: [
          { p: String.raw`Rappel du cours : la force magnétique sur une charge $q$ de vitesse $\vec v$ est $\vec F = q\,\vec v\wedge\vec B$. Ici $q = +e$, $\vec v = v\,\vec e_z$, $\vec B = B\,\vec e_\theta$.` },
          { p: String.raw`Dans l'ordre $r \to \theta \to z$, on a $\vec e_\theta\wedge\vec e_z = \vec e_r$. Nous avons l'ordre inverse, donc un signe moins : $\vec e_z\wedge\vec e_\theta = -\vec e_r$.` },
          { f: String.raw`\vec F = e\,v\,B\;\vec e_z\wedge\vec e_\theta = -\,e\,v\,B\,\vec e_r = -\frac{\mu_0\,e\,v\,I}{2\pi r}\,\vec e_r` },
          { svg: figLorentz, cap: String.raw`Main droite : index selon $\vec v$ (haut), majeur selon $\vec B$ (dans la feuille), le pouce part vers la gauche, vers le fil.` },
        ] },
      { t: String.raw`Direction, sens, norme`,
        b: [
          { p: String.raw`La force est radiale, selon $-\vec e_r$ : le proton est attiré vers le fil. Les trois vecteurs sont perpendiculaires entre eux, donc la norme est simplement le produit :` },
          { f: String.raw`F = e\,v\,B = 1{,}6\cdot 10^{-19}\times 10^{6}\times 10^{-4}` },
          { p: String.raw`Puissances : $-19 + 6 - 4 = -17$.` },
          { f: String.raw`F = 1{,}6\cdot 10^{-17}\ \mathrm{N}` },
          { p: String.raw`Contrôle : un proton qui monte est un petit courant dans le sens de $I$. Deux courants de même sens s'attirent (question 3). C'est cohérent.` },
        ] },
      { t: String.raw`Et pour un électron`,
        b: [
          { p: String.raw`Seule la charge change : $q = -e$. Le signe moins retourne la force, la norme est la même.` },
          { f: String.raw`\vec F = -e\,v\,\vec e_z\wedge B\,\vec e_\theta = +\,e\,v\,B\,\vec e_r \qquad F = 1{,}6\cdot 10^{-17}\ \mathrm{N}` },
          { p: String.raw`L'électron est repoussé par le fil. Logique : un électron qui monte, c'est un courant qui descend, de sens opposé à $I$. Dans les deux cas la force est perpendiculaire à $\vec v$ : elle courbe la trajectoire sans changer la vitesse en norme.` },
        ] },
    ],
  },
};

// Détail pas à pas du DS blanc d'électromagnétisme TD2 : symétries, calcul direct de Coulomb, théorème de Gauss.

// ---------- utilitaires SVG ----------
const C = 'currentColor', ACC = 'var(--acc)', SUN = 'var(--sun)';
const DASH = 'stroke-dasharray="5 4"';
const n1 = (v) => Math.round(v * 10) / 10;
const st = (c = C, extra = '') => `stroke="${c}" fill="none" stroke-width="1.6"${extra ? ' ' + extra : ''}`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ln = (x1, y1, x2, y2, c = C, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" ${st(c, extra)}/>`;
const arrow = (x1, y1, x2, y2, c = C) => {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 10, w = 0.4;
  const p = (ang) => `${n1(x2 - s * Math.cos(ang))},${n1(y2 - s * Math.sin(ang))}`;
  return ln(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c)
    + `<polygon points="${n1(x2)},${n1(y2)} ${p(a - w)} ${p(a + w)}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
};
const circ = (cx, cy, r, c = C, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" ${st(c, extra)}/>`;
const ell = (cx, cy, rx, ry, c = C, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${st(c, extra)}/>`;
const path = (d, c = C, extra = '') => `<path d="${d}" ${st(c, extra)}/>`;
const area = (d, c = ACC, op = 0.18, extra = '') => `<path d="${d}" fill="${c}" fill-opacity="${op}" stroke="none"${extra ? ' ' + extra : ''}/>`;
const disc = (cx, cy, r, c = ACC, op = 0.18) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" fill-opacity="${op}" stroke="none"/>`;
const dot = (cx, cy, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const lines = (x, y, arr, c = C, dy = 18) => arr.map((s, i) => tx(x, y + i * dy, s, 'start', c)).join('');
const rad = (deg) => deg * Math.PI / 180;

// ---------- exercice 1 ----------
// Surface fermée quelconque, normales sortantes, charges dedans et dehors
const FIG_GAUSS_DEF = (() => {
  const blob = 'M120 115 C120 50 220 30 290 60 C350 85 350 160 290 185 C220 210 120 185 120 115 Z';
  return svg(520, 235,
    area(blob, C, 0.08) + path(blob, C, DASH)
    + dot(190, 105, ACC) + dot(250, 140, ACC) + dot(60, 60, ACC)
    + tx(200, 101, it('q') + sub('1'), 'start', ACC) + tx(260, 136, it('q') + sub('2'), 'start', ACC)
    + tx(60, 84, it('q') + sub('3'), 'middle', ACC) + tx(60, 104, '(dehors)', 'middle')
    + arrow(178.8, 51.9, 168, 13) + tx(160, 26, vec('n'), 'end')
    + arrow(335, 122.5, 385, 122.5) + tx(392, 127, vec('n'))
    + arrow(335, 122.5, 378, 88, SUN) + tx(384, 86, vec('E') + '(' + it('M') + ')', 'start', SUN)
    + dot(335, 122.5) + tx(326, 127, it('M'), 'end')
    + tx(215, 176, it('Q') + sub('int') + ' = ' + it('q') + sub('1') + ' + ' + it('q') + sub('2'), 'middle')
    + tx(215, 224, it('S') + sub('G') + ' : surface fermée, fictive', 'middle'));
})();

// (a) plan infini : deux plans de symétrie passant par M
const FIG_PLAN = svg(660, 270,
  area('M40 225 L360 225 L440 155 L120 155 Z') + path('M40 225 L360 225 L440 155 L120 155 Z', ACC)
  + area('M208 218 L272 162 L272 27 L208 83 Z', C, 0.1) + path('M208 218 L272 162 L272 27 L208 83 Z', C, DASH)
  + area('M130 190 L130 55 L350 55 L350 190 Z', C, 0.1) + path('M130 190 L130 55 L350 55 L350 190 Z', C, DASH)
  + ln(240, 190, 240, 55)
  + arrow(240, 120, 240, 68, SUN) + dot(240, 120)
  + tx(230, 125, it('M'), 'end') + tx(250, 82, vec('E') + '(' + it('M') + ')', 'start', SUN)
  + tx(342, 72, 'Π' + sub('1'), 'end') + tx(202, 78, 'Π' + sub('2'), 'end')
  + tx(74, 216, 'plan chargé, σ', 'start', ACC)
  + lines(456, 62, [
    'Π' + sub('1') + ' et Π' + sub('2') + ' passent par ' + it('M'),
    'et sont perpendiculaires',
    'au plan chargé : ce sont',
    'deux plans de symétrie.',
  ])
  + lines(456, 152, ['Leur intersection est', 'la verticale passant par ' + it('M') + '.'])
  + arrow(500, 240, 545, 240) + arrow(500, 240, 525, 218) + arrow(500, 240, 500, 195)
  + tx(551, 244, it('x')) + tx(531, 216, it('y')) + tx(506, 200, it('z')));

// (b) cylindre de densité sigma0 cos² theta, vu en coupe
const FIG_COS2 = (() => {
  const ox = 160, oy = 140, R = 60;
  let d = '';
  for (let a = 0; a <= 360; a += 6) {
    const r = R + 20 * Math.cos(rad(a)) ** 2;
    d += `${a ? ' L' : 'M'}${n1(ox + r * Math.cos(rad(a)))} ${n1(oy - r * Math.sin(rad(a)))}`;
  }
  d += ` Z M${ox + R} ${oy} A${R} ${R} 0 1 0 ${ox - R} ${oy} A${R} ${R} 0 1 0 ${ox + R} ${oy} Z`;
  const pt = (r, a) => [ox + r * Math.cos(rad(a)), oy - r * Math.sin(rad(a))];
  const M = pt(128, 35), P = pt(R, 85), Q = pt(R, -15), far = pt(165, 35);
  return svg(620, 280,
    area(d, ACC, 0.55, 'fill-rule="evenodd"') + circ(ox, oy, R, ACC)
    + arrow(ox, oy, 300, oy) + tx(306, oy + 4, it('x'))
    + ln(ox, oy, far[0], far[1], C, DASH)
    + path(`M${ox + 30} ${oy} A30 30 0 0 0 ${n1(ox + 30 * Math.cos(rad(35)))} ${n1(oy - 30 * Math.sin(rad(35)))}`)
    + tx(ox + 36, oy - 8, 'θ')
    + arrow(M[0], M[1], M[0] + 41, M[1] - 28.7, SUN) + arrow(M[0], M[1], M[0] - 23, M[1] - 32.8, SUN)
    + dot(M[0], M[1]) + dot(P[0], P[1], SUN) + dot(Q[0], Q[1], SUN) + dot(ox, oy)
    + tx(M[0] + 6, M[1] + 18, it('M'))
    + tx(M[0] + 47, M[1] - 28, it('E') + sub('r'), 'start', SUN) + tx(M[0] - 28, M[1] - 36, it('E') + sub('θ'), 'end', SUN)
    + tx(P[0] - 8, P[1] - 12, it('P'), 'end') + tx(Q[0] + 9, Q[1] + 17, it('P') + '\'')
    + tx(ox - 8, oy + 16, it('O'), 'end')
    + tx(ox, 252, 'bande épaisse : σ fort ; bande nulle : σ = 0', 'middle', ACC)
    + lines(352, 100, [
      'Le plan (' + it('Oz') + ', ' + it('M') + ') est en pointillés.',
      it('P') + ' et son miroir ' + it('P') + '\' ne portent pas',
      'la même densité : ce n\'est pas',
      'un plan de symétrie.',
    ])
    + lines(352, 196, ['Le champ garde donc deux', 'composantes, ' + it('E') + sub('r') + ' et ' + it('E') + sub('θ') + '.']));
})();

// (c) fil fini : le plan perpendiculaire à Oz passant par M n'est pas un plan de symétrie
const FIG_FILFINI = svg(620, 270,
  arrow(150, 258, 150, 14)
  + `<rect x="147" y="60" width="6" height="150" fill="${ACC}" fill-opacity="0.5" stroke="${ACC}" stroke-width="1.6"/>`
  + ln(140, 60, 160, 60) + ln(140, 210, 160, 210)
  + ln(150, 95, 330, 95, C, DASH)
  + arrow(280, 95, 335, 95) + arrow(280, 95, 280, 68) + arrow(280, 95, 333, 69, SUN)
  + dot(280, 95) + dot(150, 135)
  + tx(160, 22, it('z')) + tx(138, 64, '+' + it('a'), 'end') + tx(138, 214, '−' + it('a'), 'end') + tx(138, 139, it('O'), 'end')
  + tx(276, 114, it('M'), 'end')
  + tx(340, 110, it('E') + sub('r')) + tx(274, 62, it('E') + sub('z'), 'end') + tx(340, 66, vec('E') + '(' + it('M') + ')', 'start', SUN)
  + tx(166, 82, 'au-dessus : ' + it('a') + ' − ' + it('z')) + tx(166, 158, 'en dessous : ' + it('a') + ' + ' + it('z'))
  + tx(150, 240, 'fil, λ', 'end', ACC)
  + lines(400, 120, [
    'Plan de la figure (' + it('Oz') + ', ' + it('M') + ') :',
    'plan de symétrie.',
  ])
  + lines(400, 176, [
    'Plan horizontal passant par ' + it('M'),
    '(pointillés) : pas un plan de',
    'symétrie, il y a plus de fil',
    'en dessous qu\'au-dessus.',
  ]));

// cube vu en coupe : charge au centre puis décentrée
const FIG_CUBE = (() => {
  const one = (cx, cy, qx, qy) => {
    const h = 70;
    let s = path(`M${cx - h} ${cy - h} L${cx + h} ${cy - h} L${cx + h} ${cy + h} L${cx - h} ${cy + h} Z`);
    for (let k = 0; k < 12; k++) {
      const a = rad(15 + 30 * k), dx = Math.cos(a), dy = -Math.sin(a);
      const t = Math.min(dx > 0 ? (cx + h - qx) / dx : (cx - h - qx) / dx, dy > 0 ? (cy + h - qy) / dy : (cy - h - qy) / dy);
      s += arrow(qx + 9 * dx, qy + 9 * dy, qx + (t + 22) * dx, qy + (t + 22) * dy, SUN);
    }
    return s + dot(qx, qy, ACC);
  };
  return svg(600, 260,
    one(150, 115, 150, 115) + one(440, 115, 475, 115)
    + tx(150, 232, 'Charge au centre :', 'middle') + tx(150, 250, 'autant de lignes par face', 'middle')
    + tx(440, 232, 'Charge décentrée : plus de lignes', 'middle') + tx(440, 250, 'à travers la face la plus proche', 'middle'));
})();

// ---------- exercice 2 ----------
// anneau vu de dessus : les plans contenant Oz
const FIG_ANNEAU_SYM = (() => {
  const ox = 150, oy = 125, R = 85;
  let s = circ(ox, oy, R, ACC);
  for (const a of [0, 45, 90, 135]) s += ln(ox - 112 * Math.cos(rad(a)), oy + 112 * Math.sin(rad(a)), ox + 112 * Math.cos(rad(a)), oy - 112 * Math.sin(rad(a)), C, DASH);
  const P = [ox + R * Math.cos(rad(22)), oy - R * Math.sin(rad(22))], Q = [ox - R * Math.cos(rad(22)), oy - R * Math.sin(rad(22))];
  return svg(600, 250,
    s + dot(ox, oy) + dot(P[0], P[1], ACC) + dot(Q[0], Q[1], ACC)
    + tx(ox + 34, oy - 7, it('O') + ', ' + it('M'))
    + tx(P[0] + 9, P[1] - 6, it('P') + '\'') + tx(Q[0] - 9, Q[1] - 6, it('P'), 'end')
    + lines(300, 60, [
      'Vue de dessus : l\'axe ' + it('Oz') + ' sort de la figure',
      'en ' + it('O') + ', et ' + it('M') + ' est juste au-dessus de ' + it('O') + '.',
    ])
    + lines(300, 122, [
      'Chaque droite en pointillés est un plan',
      'vertical qui contient ' + it('Oz') + ', donc ' + it('M') + '.',
      'Il coupe l\'anneau en deux moitiés',
      'identiques (' + it('P') + ' et ' + it('P') + '\') : plan de symétrie.',
    ]));
})();

// coupe contenant l'axe : dE créé par P et par le point opposé P'
const FIG_PROJ = svg(620, 270,
  ell(220, 225, 120, 10, ACC)
  + ln(220, 225, 220, 105) + ln(220, 105, 220, 30, C, DASH) + arrow(220, 30, 220, 12)
  + ln(220, 225, 340, 225)
  + ln(340, 225, 220, 105, C, DASH) + ln(100, 225, 220, 105, C, DASH)
  + ln(174, 59, 220, 59, C, DASH) + ln(266, 59, 220, 59, C, DASH)
  + arrow(220, 105, 174, 59, SUN) + arrow(220, 105, 266, 59, SUN) + arrow(220, 105, 220, 61)
  + path('M220 137 A32 32 0 0 0 242.6 127.6')
  + dot(220, 105) + dot(340, 225, ACC) + dot(100, 225, ACC) + dot(220, 225)
  + tx(350, 222, it('P')) + tx(90, 222, it('P') + '\'', 'end') + tx(210, 250, it('O'), 'end')
  + tx(282, 250, it('R'), 'middle') + tx(212, 180, it('z'), 'end') + tx(206, 110, it('M'), 'end')
  + tx(227, 154, 'α') + tx(294, 160, it('PM') + ' = √(' + it('R') + '² + ' + it('z') + '²)')
  + tx(166, 52, it('d') + vec('E'), 'end', SUN) + tx(274, 52, it('d') + vec('E\''), 'start', SUN)
  + tx(226, 46, it('dE') + sub('z')) + tx(230, 20, it('z'))
  + lines(400, 60, [
    it('d') + vec('E') + ' (dû à ' + it('P') + ') et ' + it('d') + vec('E') + '\' (dû à ' + it('P') + '\')',
    'ont la même norme.',
    'Leurs parties horizontales',
    's\'annulent, leurs parties selon',
    it('z') + ' s\'ajoutent.',
  ]));

// couronne découpée en anneaux
const FIG_DECOUPE = svg(600, 250,
  area('M40 125 a100 100 0 1 0 200 0 a100 100 0 1 0 -200 0 M105 125 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0', ACC, 0.18, 'fill-rule="evenodd"')
  + area('M66 125 a74 74 0 1 0 148 0 a74 74 0 1 0 -148 0 M74 125 a66 66 0 1 0 132 0 a66 66 0 1 0 -132 0', SUN, 0.6, 'fill-rule="evenodd"')
  + circ(140, 125, 100, ACC) + circ(140, 125, 35, ACC) + circ(140, 125, 66, SUN) + circ(140, 125, 74, SUN)
  + ln(140, 125, 140 + 66 * Math.cos(rad(40)), 125 - 66 * Math.sin(rad(40)))
  + ln(140, 125, 140 - 35 * Math.cos(rad(30)), 125 - 35 * Math.sin(rad(30)))
  + ln(140, 125, 140 + 100 * Math.cos(rad(-50)), 125 - 100 * Math.sin(rad(-50)))
  + dot(140, 125)
  + tx(172, 92, it('r')) + tx(122, 133, it('R') + sub('1'), 'end') + tx(207, 188, it('R') + sub('2'))
  + tx(139, 110, it('O'), 'middle')
  + tx(218, 100, it('dr'), 'start', SUN)
  + lines(290, 50, [
    'Anneau de rayon ' + it('r') + ' et de largeur ' + it('dr') + ' :',
    'on le déroule en un rectangle.',
  ])
  + `<rect x="292" y="112" width="230" height="9" fill="${SUN}" fill-opacity="0.6" stroke="${SUN}" stroke-width="1.6"/>`
  + tx(407, 142, 'longueur 2π' + it('r'), 'middle') + tx(530, 121, it('dr'), 'start', SUN)
  + lines(290, 182, [
    'Aire : ' + it('dS') + ' = 2π' + it('r') + ' ' + it('dr'),
    'Charge : ' + it('dQ') + ' = σ 2π' + it('r') + ' ' + it('dr'),
  ]));

// ---------- exercice 3 ----------
// cylindre plein : les deux plans de symétrie passant par M
const FIG_SYM_CYL = svg(670, 300,
  area('M145 50 L145 250 A45 13 0 0 0 235 250 L235 50 A45 13 0 0 0 145 50 Z')
  + ell(190, 50, 45, 13, ACC) + path('M145 250 A45 13 0 0 0 235 250', ACC) + ln(145, 50, 145, 250, ACC) + ln(235, 50, 235, 250, ACC)
  + area('M70 30 L400 30 L400 270 L70 270 Z', C, 0.1) + path('M70 30 L400 30 L400 270 L70 270 Z', C, DASH)
  + area('M40 178 L370 178 L440 122 L110 122 Z', SUN, 0.14) + path('M40 178 L370 178 L440 122 L110 122 Z', SUN, DASH)
  + ln(190, 285, 190, 30, C, DASH) + arrow(190, 30, 190, 10)
  + ln(190, 150, 400, 150)
  + arrow(330, 150, 390, 150, SUN)
  + dot(330, 150) + dot(190, 150)
  + tx(200, 20, it('z')) + tx(182, 144, it('H'), 'end') + tx(326, 142, it('M'), 'end')
  + tx(396, 140, vec('E') + '(' + it('M') + ')', 'end', SUN)
  + tx(392, 48, 'Π' + sub('1'), 'end') + tx(356, 171, 'Π' + sub('2'), 'end', SUN)
  + tx(190, 296, 'cylindre plein', 'middle', ACC)
  + lines(456, 60, [
    'Π' + sub('1') + ' contient ' + it('Oz') + ' et ' + it('M') + '.',
    'Π' + sub('2') + ' est perpendiculaire à ' + it('Oz'),
    'et passe par ' + it('M') + '.',
  ])
  + lines(456, 144, [
    'Leur intersection est la droite',
    '(' + it('HM') + '), qui part de l\'axe et',
    'passe par ' + it('M') + ' : la direction',
    'de ' + vec('u') + sub('r') + '.',
  ]));

// surface de Gauss cylindrique et flux
const FIG_GAUSS_CYL = svg(660, 300,
  area('M150 16 L150 284 L210 284 L210 16 Z') + ln(150, 16, 150, 284, ACC) + ln(210, 16, 210, 284, ACC)
  + area('M90 80 L90 220 A90 24 0 0 0 270 220 L270 80 A90 24 0 0 0 90 80 Z', C, 0.1)
  + ell(180, 80, 90, 24, C, DASH)
  + path('M90 220 A90 24 0 0 0 270 220', C, DASH) + path('M90 220 A90 24 0 0 1 270 220', C, 'stroke-dasharray="2 5"')
  + ln(90, 80, 90, 220, C, DASH) + ln(270, 80, 270, 220, C, DASH)
  + ln(180, 290, 180, 30, C, 'stroke-dasharray="2 5"') + arrow(180, 30, 180, 8)
  + ln(180, 220, 270, 220) + tx(238, 214, it('r'), 'middle')
  + ln(62, 80, 62, 220) + ln(55, 80, 69, 80) + ln(55, 220, 69, 220) + tx(52, 154, it('h'), 'end')
  + arrow(232, 78, 232, 38) + tx(240, 46, vec('n'))
  + arrow(232, 86, 266, 86, SUN) + tx(222, 98, vec('E'), 'end', SUN)
  + arrow(232, 228, 232, 268) + tx(240, 266, vec('n'))
  + arrow(270, 140, 328, 140, SUN) + tx(334, 138, vec('E'), 'start', SUN)
  + arrow(270, 162, 312, 162) + tx(318, 168, vec('n'))
  + dot(270, 140) + tx(262, 134, it('M'), 'end')
  + tx(190, 16, it('z'))
  + lines(376, 52, ['Base du haut : ' + vec('n') + ' = +' + vec('u') + sub('z') + ',', vec('E') + ' perpendiculaire à ' + vec('n') + ' : flux nul.'])
  + lines(376, 130, ['Surface latérale : ' + vec('n') + ' = ' + vec('u') + sub('r') + ',', vec('E') + ' parallèle à ' + vec('n') + ', ' + it('E') + '(' + it('r') + ') constant,', 'aire 2π' + it('r') + ' ' + it('h') + '.'])
  + lines(376, 244, ['Base du bas : ' + vec('n') + ' = −' + vec('u') + sub('z') + ',', vec('E') + ' perpendiculaire à ' + vec('n') + ' : flux nul.']));

// les trois zones, en coupe : ce que contient la surface de Gauss
const FIG_ZONES = (() => {
  const one = (cx, rg, zone) => {
    const cy = 100, R = 30;
    let s = '';
    if (zone === 1) s += disc(cx, cy, R, ACC, 0.15) + disc(cx, cy, rg, ACC, 0.6);
    else s += disc(cx, cy, R, ACC, 0.6);
    s += circ(cx, cy, R, ACC) + circ(cx, cy, 2 * R, SUN, zone === 3 ? 'stroke-width="3"' : '').replace('stroke-width="1.6" stroke-width="3"', 'stroke-width="3"');
    s += circ(cx, cy, rg, C, DASH);
    const a = rad(40);
    s += ln(cx, cy, cx + rg * Math.cos(a), cy - rg * Math.sin(a)) + dot(cx + rg * Math.cos(a), cy - rg * Math.sin(a));
    s += tx(cx + rg * Math.cos(a) + 7, cy - rg * Math.sin(a) - 5, it('M'));
    return s;
  };
  return svg(680, 240,
    one(115, 17, 1) + one(340, 45, 2) + one(565, 80, 3)
    + tx(115, 205, it('r') + ' inférieur à ' + it('R'), 'middle') + tx(115, 225, 'dedans : une partie du plein', 'middle')
    + tx(340, 205, it('r') + ' entre ' + it('R') + ' et 2' + it('R'), 'middle') + tx(340, 225, 'dedans : tout le plein', 'middle')
    + tx(565, 205, it('r') + ' supérieur à 2' + it('R'), 'middle') + tx(565, 225, 'dedans : le plein et le creux', 'middle'));
})();

// allure de E(r) quand sigma annule le champ extérieur
const FIG_ER_CYL = (() => {
  let d = 'M170 60';
  for (let s = 1.05; s <= 2.001; s += 0.05) d += ` L${n1(60 + 110 * s)} ${n1(200 - 140 / s)}`;
  return svg(540, 245,
    arrow(60, 200, 500, 200) + arrow(60, 200, 60, 16)
    + path('M60 200 Q115 200 170 60', ACC) + path(d, ACC)
    + `<line x1="280" y1="200" x2="450" y2="200" stroke="${ACC}" fill="none" stroke-width="3.2"/>`
    + ln(170, 60, 170, 200, C, DASH)
    + arrow(280, 132, 280, 198, SUN)
    + tx(506, 204, it('r')) + tx(70, 24, it('E') + '(' + it('r') + ')') + tx(54, 218, '0', 'end')
    + tx(170, 218, it('R'), 'middle') + tx(280, 218, '2' + it('R'), 'middle')
    + tx(180, 56, 'ρ' + sub('0') + ' ' + it('R') + ' / (3ε' + sub('0') + ')')
    + tx(290, 124, 'ρ' + sub('0') + ' ' + it('R') + ' / (6ε' + sub('0') + ')')
    + tx(290, 168, 'saut σ / ε' + sub('0'), 'start', SUN)
    + tx(365, 190, it('E') + ' = 0', 'middle', ACC)
    + tx(100, 120, 'en ' + it('r') + '²', 'middle', ACC) + tx(232, 92, 'en 1 / ' + it('r'), 'start', ACC));
})();

// ---------- exercice 4 ----------
// boule : deux des plans qui contiennent la droite (OM)
const FIG_SYM_BOULE = svg(670, 280,
  disc(150, 140, 62) + circ(150, 140, 62, ACC)
  + area('M60 35 L400 35 L400 245 L60 245 Z', C, 0.1) + path('M60 35 L400 35 L400 245 L60 245 Z', C, DASH)
  + area('M25 172 L365 172 L435 108 L95 108 Z', SUN, 0.14) + path('M25 172 L365 172 L435 108 L95 108 Z', SUN, DASH)
  + ln(60, 140, 400, 140)
  + arrow(320, 140, 384, 140, SUN)
  + dot(150, 140) + dot(320, 140)
  + tx(144, 132, it('O'), 'end') + tx(316, 132, it('M'), 'end')
  + tx(392, 130, vec('E') + '(' + it('M') + ')', 'end', SUN)
  + tx(392, 53, 'Π' + sub('1'), 'end') + tx(350, 165, 'Π' + sub('2'), 'end', SUN)
  + tx(150, 228, 'boule, ρ(' + it('r') + ')', 'middle', ACC)
  + lines(452, 64, [
    'Π' + sub('1') + ' et Π' + sub('2') + ' contiennent tous',
    'les deux la droite (' + it('OM') + ').',
    'Ils coupent la boule en deux',
    'moitiés identiques.',
  ])
  + lines(452, 164, [
    'Leur intersection est la droite',
    '(' + it('OM') + ') : la direction de ' + vec('u') + sub('r') + '.',
  ]));

// sphère de Gauss, champ et normale
const FIG_GAUSS_BOULE = (() => {
  const ox = 150, oy = 138, rg = 92;
  let s = disc(ox, oy, 52) + circ(ox, oy, 52, ACC) + disc(ox, oy, rg, C, 0.08) + circ(ox, oy, rg, C, DASH);
  for (const a of [45, 90, 135, 180, 225, 270, 315]) s += arrow(ox + rg * Math.cos(rad(a)), oy - rg * Math.sin(rad(a)), ox + (rg + 32) * Math.cos(rad(a)), oy - (rg + 32) * Math.sin(rad(a)), SUN);
  const b = rad(200);
  return svg(640, 280,
    s + arrow(ox + rg, oy - 8, ox + rg + 46, oy - 8, SUN) + arrow(ox + rg, oy + 10, ox + rg + 36, oy + 10)
    + ln(ox, oy, ox + rg * Math.cos(b), oy - rg * Math.sin(b)) + ln(ox, oy, ox + 52 * Math.cos(rad(60)), oy - 52 * Math.sin(rad(60)))
    + dot(ox, oy) + dot(ox + rg, oy)
    + tx(ox + 8, oy + 16, it('O')) + tx(ox + rg - 8, oy + 5, it('M'), 'end')
    + tx(ox + rg + 52, oy - 6, vec('E'), 'start', SUN) + tx(ox + rg + 42, oy + 22, vec('n'))
    + tx(ox - 72, oy + 14, it('r'), 'middle') + tx(ox + 6, oy - 22, it('R'), 'end')
    + lines(360, 70, [
      'Sphère de Gauss (pointillés) :',
      'centre ' + it('O') + ', rayon ' + it('r') + ', passe par ' + it('M') + '.',
    ])
    + lines(360, 132, [
      'En chacun de ses points :',
      vec('n') + ' = ' + vec('u') + sub('r') + ', ' + vec('E') + ' est parallèle à ' + vec('n') + ',',
      'et ' + it('E') + '(' + it('r') + ') a la même valeur.',
    ])
    + lines(360, 212, ['Aire de la sphère : 4π' + it('r') + '²']));
})();

// coquille sphérique d'épaisseur dr
const FIG_COQUILLE = svg(600, 230,
  disc(125, 115, 95) + circ(125, 115, 95, ACC)
  + area('M65 115 a60 60 0 1 0 120 0 a60 60 0 1 0 -120 0 M73 115 a52 52 0 1 0 104 0 a52 52 0 1 0 -104 0', SUN, 0.6, 'fill-rule="evenodd"')
  + circ(125, 115, 52, SUN) + circ(125, 115, 60, SUN)
  + ln(125, 115, 125 + 52 * Math.cos(rad(35)), 115 - 52 * Math.sin(rad(35)))
  + ln(125, 115, 125 + 95 * Math.cos(rad(-40)), 115 - 95 * Math.sin(rad(-40)))
  + dot(125, 115)
  + tx(148, 92, it('r')) + tx(188, 150, it('R')) + tx(117, 131, it('O'), 'end')
  + tx(60, 100, it('dr'), 'end', SUN)
  + lines(260, 62, [
    'Coquille : tous ses points sont à la même',
    'distance ' + it('r') + ' du centre, donc à la même',
    'densité ρ(' + it('r') + ') = ' + it('A') + ' ' + it('r') + '.',
  ])
  + lines(260, 142, [
    'Volume : aire 4π' + it('r') + '² fois épaisseur ' + it('dr'),
    'Charge : ' + it('dq') + ' = ' + it('A') + ' ' + it('r') + ' × 4π' + it('r') + '² ' + it('dr'),
  ]));

// les deux zones de la boule
const FIG_ZONES_BOULE = svg(600, 245,
  disc(150, 105, 58, ACC, 0.15) + disc(150, 105, 36, ACC, 0.6) + circ(150, 105, 58, ACC) + circ(150, 105, 36, C, DASH)
  + ln(150, 105, 150 + 36 * Math.cos(rad(35)), 105 - 36 * Math.sin(rad(35))) + dot(150 + 36 * Math.cos(rad(35)), 105 - 36 * Math.sin(rad(35)))
  + tx(186, 78, it('M'))
  + disc(450, 105, 58, ACC, 0.6) + circ(450, 105, 58, ACC) + circ(450, 105, 88, C, DASH)
  + ln(450, 105, 450 + 88 * Math.cos(rad(35)), 105 - 88 * Math.sin(rad(35))) + dot(450 + 88 * Math.cos(rad(35)), 105 - 88 * Math.sin(rad(35)))
  + tx(530, 52, it('M'))
  + tx(150, 212, it('r') + ' inférieur à ' + it('R') + ' : une partie de la boule', 'middle')
  + tx(150, 232, it('Q') + sub('int') + ' = π ' + it('A') + ' ' + it('r') + '⁴', 'middle')
  + tx(450, 212, it('r') + ' supérieur à ' + it('R') + ' : toute la boule', 'middle')
  + tx(450, 232, it('Q') + sub('int') + ' = ' + it('Q'), 'middle'));

export default {
  'em-td2': {
    // ================= Exercice 1 : questions de cours =================
    '0.0': [
      { t: String.raw`Ce qu'on te demande`,
        b: [
          { p: String.raw`Une question de cours en deux morceaux : la formule avec chaque lettre définie, puis la condition qui dit quand la formule sert vraiment à calculer $\vec E$. Les deux moitiés rapportent des points.` },
        ] },
      { t: String.raw`La formule, lue de gauche à droite`,
        b: [
          { f: String.raw`\Phi = \oiint_{S_G} \vec E(M)\cdot\vec n\,dS = \frac{Q_{\text{int}}}{\varepsilon_0}` },
          { list: [
            String.raw`Le rond sur l'intégrale dit que la surface $S_G$ est fermée : elle sépare un dedans et un dehors. On la choisit soi-même, elle est fictive, et on la fait passer par le point $M$ où l'on veut le champ.`,
            String.raw`$\vec n$ est le vecteur unitaire perpendiculaire à la surface, dirigé vers l'extérieur. $\vec E\cdot\vec n\,dS$ est le flux qui sort par le petit morceau $dS$.`,
            String.raw`$Q_{\text{int}}$ est la somme des charges situées dans $S_G$ : $\sum q_i$ pour des charges ponctuelles, $\int dq$ pour une distribution continue.`,
            String.raw`$\varepsilon_0$ est la permittivité du vide.`,
          ] },
          { svg: FIG_GAUSS_DEF, cap: String.raw`La surface de Gauss, ses normales sortantes, et le tri des charges : $q_1$ et $q_2$ comptent, $q_3$ ne compte pas.` },
        ] },
      { t: String.raw`La condition d'emploi, et pourquoi elle existe`,
        b: [
          { p: String.raw`Le théorème est toujours vrai. Mais il ne donne qu'un nombre, le flux. Pour en tirer $E$, il faut pouvoir sortir $E$ de l'intégrale, donc trouver une surface sur laquelle $\vec E$ est parallèle à $\vec n$ avec une norme constante (ou perpendiculaire à $\vec n$, ce qui donne un flux nul).` },
          { p: String.raw`C'est possible quand le champ a une seule direction et que sa norme dépend d'une seule variable, celle du vecteur unitaire qui le porte : $\vec E = E(r)\,\vec u_r$ ou $\vec E = E(z)\,\vec u_z$.` },
          { warn: String.raw`Ne dis pas que Gauss est « faux » pour un disque ou un fil fini. Il reste vrai, il est seulement inutilisable pour calculer le champ.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`La méthode, la même pour les trois cas`,
        b: [
          { list: [
            String.raw`Direction : cherche les plans de symétrie des charges qui passent par $M$. Règle du cours : $\vec E(M)$ appartient à chaque plan de symétrie passant par $M$. Avec deux plans, il est porté par leur droite d'intersection.`,
            String.raw`Variables : fais bouger $M$ selon une coordonnée à la fois. Si $M$ voit toujours la même distribution, la norme ne dépend pas de cette coordonnée.`,
            String.raw`Conclusion : une direction et une variable, Gauss marche. Sinon, non.`,
          ] },
        ] },
      { t: String.raw`(a) Plan infini : la direction`,
        b: [
          { svg: FIG_PLAN, cap: String.raw`Deux plans de symétrie passant par $M$. Le champ est dans les deux à la fois, donc sur leur intersection.` },
          { p: String.raw`Le plan chargé est infini et uniforme : tout plan vertical passant par $M$ le coupe en deux moitiés identiques. Prends-en deux, $\Pi_1$ et $\Pi_2$. $\vec E(M)$ est dans $\Pi_1$ et dans $\Pi_2$ : il est porté par leur intersection, la verticale. Donc $\vec E(M)$ est selon $\vec u_z$.` },
        ] },
      { t: String.raw`(a) Plan infini : la variable et la conclusion`,
        b: [
          { p: String.raw`Déplace $M$ selon $x$ ou selon $y$ : le plan est infini et $\sigma$ est uniforme, $M$ voit exactement la même chose. Invariance par translation selon $x$ et $y$ : la norme ne dépend ni de $x$ ni de $y$. Si $M$ monte, il s'éloigne du plan : $z$ reste.` },
          { f: String.raw`\vec E(M) = E(z)\,\vec u_z`, n: String.raw`Une direction, une variable : Gauss est utilisable.` },
        ] },
      { t: String.raw`(b) Cylindre avec $\sigma_0\cos^2\theta$ : ce que la densité casse`,
        b: [
          { svg: FIG_COS2, cap: String.raw`Coupe perpendiculaire à l'axe. L'épaisseur de la bande bleue représente $\sigma = \sigma_0\cos^2\theta$ : maximale en $\theta = 0$ et $\pi$, nulle en $\theta = \pm\frac{\pi}{2}$.` },
          { list: [
            String.raw`Le plan de la figure (perpendiculaire à $Oz$, passant par $M$) est un plan de symétrie : le cylindre est infini et $\sigma$ ne dépend pas de $z$, il y a autant de charges au-dessus qu'en dessous. Donc pas de composante selon $\vec u_z$.`,
            String.raw`Le plan qui contient $Oz$ et $M$ n'en est pas un pour un $M$ quelconque : la densité n'est pas la même de part et d'autre (points $P$ et $P'$ de la figure). On ne peut pas éliminer $\vec u_\theta$.`,
            String.raw`Invariances : par translation selon $z$, oui. Par rotation d'angle $\theta$, non, puisque $\sigma$ dépend de $\theta$.`,
          ] },
          { f: String.raw`\vec E(M) = E_r(r,\theta)\,\vec u_r + E_\theta(r,\theta)\,\vec u_\theta`, n: String.raw`Deux composantes, deux variables : Gauss est inutilisable.` },
        ] },
      { t: String.raw`(c) Fil fini : ce que les extrémités cassent`,
        b: [
          { svg: FIG_FILFINI, cap: String.raw`Le fil de longueur $2a$ et un point $M$ quelconque, d'altitude $z$ non nulle.` },
          { list: [
            String.raw`Le plan qui contient $Oz$ et $M$ (le plan de la figure) coupe le fil dans sa longueur : c'est un plan de symétrie. Donc pas de composante selon $\vec u_\theta$.`,
            String.raw`Le plan perpendiculaire à $Oz$ passant par $M$ laisse une longueur $a - z$ au-dessus et $a + z$ en dessous : ce n'est pas un plan de symétrie (sauf si $z = 0$). On ne peut pas éliminer $\vec u_z$.`,
            String.raw`Invariances : par rotation autour de $Oz$, oui. Par translation selon $z$, non : en montant, $M$ se rapproche d'un bout du fil.`,
          ] },
          { f: String.raw`\vec E(M) = E_r(r,z)\,\vec u_r + E_z(r,z)\,\vec u_z`, n: String.raw`Deux composantes, deux variables : Gauss est inutilisable, il faut le calcul direct de Coulomb.` },
        ] },
      { t: String.raw`Le réflexe à garder`,
        b: [
          { p: String.raw`Les résultats « fil infini : $E(r)\,\vec u_r$ » et « cylindre infini : $E(r)\,\vec u_r$ » supposent un objet infini et une densité uniforme. Dès que l'énoncé change l'un des deux (longueur finie, densité en $\theta$), refais l'inventaire des plans et des invariances au lieu de réciter.` },
          { warn: String.raw`Un plan de symétrie qui ne passe pas par $M$ ne dit rien sur la direction de $\vec E(M)$. Dans le cas (a), le plan chargé lui-même est un plan de symétrie, mais il ne contient pas $M$ : il donne seulement $E(-z) = -E(z)$.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Flux total : Gauss, sans aucun calcul d'intégrale`,
        b: [
          { p: String.raw`Le cube est une surface fermée et la charge $q$ est dedans. Le théorème de Gauss donne directement le flux sortant :` },
          { f: String.raw`\Phi_{\text{total}} = \frac{Q_{\text{int}}}{\varepsilon_0} = \frac{q}{\varepsilon_0}` },
          { p: String.raw`L'arête $a$ n'apparaît pas : le flux à travers une surface fermée ne dépend que de la charge intérieure, pas de la forme ni de la taille de la surface.` },
          { warn: String.raw`N'essaie pas de calculer $\iint \vec E\cdot\vec n\,dS$ sur une face carrée : le champ n'y est ni constant ni parallèle à la normale. C'est une question de raisonnement.` },
        ] },
      { t: String.raw`Flux par face : un argument de symétrie`,
        b: [
          { p: String.raw`Charge au centre : les six faces sont à la même distance de la charge et la voient de la même façon. Elles reçoivent donc le même flux $\Phi_1$, et la somme des six redonne le flux total.` },
          { f: String.raw`6\,\Phi_1 = \frac{q}{\varepsilon_0} \quad\Longrightarrow\quad \Phi_1 = \frac{q}{6\,\varepsilon_0}` },
        ] },
      { t: String.raw`Charge déplacée : ce qui change et ce qui ne change pas`,
        b: [
          { svg: FIG_CUBE, cap: String.raw`Le cube vu en coupe avec les lignes de champ de la charge. Dans les deux cas, toutes les lignes sortent du cube : le flux total est le même.` },
          { list: [
            String.raw`Flux total : la charge est toujours à l'intérieur, donc $Q_{\text{int}} = q$ et le flux total reste $\dfrac{q}{\varepsilon_0}$. Il ne change pas.`,
            String.raw`Flux par face : les six faces ne jouent plus le même rôle, l'argument de symétrie tombe. La face la plus proche reçoit plus que $\dfrac{q}{6\varepsilon_0}$, la plus éloignée moins. Il change.`,
          ] },
        ] },
    ],
    // ================= Exercice 2 : anneau puis couronne =================
    '1.0': [
      { t: String.raw`La charge totale : densité uniforme, donc un produit`,
        b: [
          { p: String.raw`Rappel : sur un fil, un petit bout de longueur $dl$ porte $dq = \lambda\,dl$. Sur un cercle de rayon $R$, un petit arc vu sous l'angle $d\theta$ a pour longueur $dl = R\,d\theta$.` },
          { f: String.raw`Q = \int dq = \int_0^{2\pi} \lambda\,R\,d\theta = \lambda R\,\Big[\theta\Big]_0^{2\pi} = 2\pi R\,\lambda` },
          { p: String.raw`Comme $\lambda$ est uniforme, tu peux aussi écrire directement : charge $=$ densité $\times$ longueur du cercle, soit $\lambda\times 2\pi R$.` },
        ] },
      { t: String.raw`Les plans de symétrie qui passent par $M$`,
        b: [
          { svg: FIG_ANNEAU_SYM, cap: String.raw`L'anneau vu de dessus. Tous les plans qui contiennent l'axe sont des plans de symétrie, et tous passent par $M$.` },
          { p: String.raw`$M$ est sur l'axe : il appartient à tous les plans qui contiennent $Oz$. Chacun de ces plans coupe l'anneau en deux moitiés identiques, puisque $\lambda$ est uniforme.` },
        ] },
      { t: String.raw`Conclusion sur la direction`,
        b: [
          { p: String.raw`$\vec E(M)$ doit appartenir à tous ces plans à la fois. La seule droite commune à tous est leur intersection : l'axe $Oz$. Et sur l'axe, la seule coordonnée de $M$ est $z$.` },
          { f: String.raw`\vec E(M) = E(z)\,\vec u_z` },
          { warn: String.raw`Ce résultat ne vaut que pour $M$ sur l'axe. Ailleurs, un seul plan de symétrie passe par $M$ et le champ a deux composantes : c'est pour cela qu'on fait ici un calcul direct, pas Gauss.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`L'outil : le champ d'une charge ponctuelle, appliqué à $dq$`,
        b: [
          { p: String.raw`On découpe l'anneau en petits morceaux. Le morceau autour de $P$ porte $dq$ et se comporte comme une charge ponctuelle : il crée en $M$ un champ de norme $dE = \dfrac{dq}{4\pi\varepsilon_0\,PM^2}$, dirigé de $P$ vers $M$ (car $\lambda \gt 0$).` },
        ] },
      { t: String.raw`Écrire $dq$ et la distance $PM$`,
        b: [
          { svg: FIG_PROJ, cap: String.raw`Coupe par un plan contenant l'axe. Le triangle $OPM$ est rectangle en $O$, l'angle en $M$ est $\alpha$.` },
          { list: [
            String.raw`Charge : $dq = \lambda\,dl = \lambda\,R\,d\theta$.`,
            String.raw`Distance : le triangle $OPM$ est rectangle en $O$, avec $OP = R$ et $OM = z$. Pythagore : $PM^2 = R^2 + z^2$.`,
          ] },
          { f: String.raw`dE = \frac{dq}{4\pi\varepsilon_0\,PM^2} = \frac{\lambda R\,d\theta}{4\pi\varepsilon_0\,(R^2 + z^2)}` },
        ] },
      { t: String.raw`Pourquoi il faut projeter`,
        b: [
          { p: String.raw`Regarde la figure : le champ $d\vec E$ dû à $P$ et celui dû au point opposé $P'$ sont inclinés de part et d'autre de l'axe. Leurs composantes horizontales sont opposées et s'annulent. Leurs composantes selon $\vec u_z$ s'ajoutent. C'est la traduction, morceau par morceau, du résultat de la question précédente : seul $dE_z$ sert.` },
          { warn: String.raw`Si tu intègres la norme $dE$ telle quelle, tu additionnes des vecteurs qui ne sont pas parallèles comme s'ils l'étaient : le résultat est trop grand.` },
        ] },
      { t: String.raw`Projeter sur l'axe avec $\cos\alpha$`,
        b: [
          { p: String.raw`$d\vec E$ fait avec l'axe le même angle $\alpha$ que la droite $(MP)$ (angles opposés par le sommet). Donc $dE_z = dE\,\cos\alpha$. Dans le triangle $OPM$, le côté adjacent à $\alpha$ est $OM$ et l'hypoténuse est $PM$ :` },
          { f: String.raw`\cos\alpha = \frac{OM}{PM} = \frac{z}{\sqrt{R^2 + z^2}}` },
          { f: String.raw`dE_z = \frac{\lambda R\,d\theta}{4\pi\varepsilon_0\,(R^2 + z^2)}\times\frac{z}{(R^2 + z^2)^{1/2}} = \frac{\lambda R\,z\,d\theta}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}`, n: String.raw`Les puissances s'ajoutent : $1 + \frac12 = \frac32$.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Repérer ce qui varie pendant l'intégration`,
        b: [
          { p: String.raw`On additionne les $dE_z$ de tous les points $P$ de l'anneau. Quand $P$ fait le tour, seul $\theta$ change, de $0$ à $2\pi$. Le rayon $R$, l'altitude $z$, donc la distance $PM$ et l'angle $\alpha$ sont les mêmes pour tous les points $P$ : tout sort de l'intégrale.` },
        ] },
      { t: String.raw`Intégrer sur $\theta$`,
        b: [
          { f: String.raw`E_z = \int_0^{2\pi} \frac{\lambda R\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}\,d\theta = \frac{\lambda R\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}\times 2\pi` },
          { p: String.raw`On simplifie $\dfrac{2\pi}{4\pi} = \dfrac{1}{2}$ :` },
          { f: String.raw`\vec E(M) = \frac{\lambda R\,z}{2\varepsilon_0\,(R^2 + z^2)^{3/2}}\,\vec u_z` },
        ] },
      { t: String.raw`Passer de $\lambda$ à $Q$`,
        b: [
          { p: String.raw`D'après la question 1, $Q = 2\pi R\,\lambda$, donc $\lambda R = \dfrac{Q}{2\pi}$. On remplace :` },
          { f: String.raw`\frac{\lambda R\,z}{2\varepsilon_0\,(R^2 + z^2)^{3/2}} = \frac{Q}{2\pi}\times\frac{z}{2\varepsilon_0\,(R^2 + z^2)^{3/2}} = \frac{Q\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}` },
        ] },
      { t: String.raw`Contrôle : homogénéité et sens`,
        b: [
          { list: [
            String.raw`Unité : $(R^2 + z^2)^{3/2}$ est une longueur au cube. $\dfrac{Q\,z}{\varepsilon_0\times\text{longueur}^3}$ est donc une charge divisée par $\varepsilon_0$ et par une longueur au carré, comme $\dfrac{q}{4\pi\varepsilon_0 r^2}$.`,
            String.raw`Sens : pour $\lambda \gt 0$ et $z \gt 0$, $E_z \gt 0$. Le champ s'éloigne des charges positives, c'est cohérent.`,
          ] },
        ] },
    ],
    '1.3': [
      { t: String.raw`Au centre : remplacer $z$ par $0$`,
        b: [
          { p: String.raw`Le numérateur contient le facteur $z$ et le dénominateur vaut $(R^2)^{3/2} = R^3$, qui n'est pas nul :` },
          { f: String.raw`E(0) = \frac{Q\times 0}{4\pi\varepsilon_0\,R^3} = 0 \quad\Longrightarrow\quad \vec E(O) = \vec 0` },
        ] },
      { t: String.raw`Commenter le champ nul en $O$`,
        b: [
          { list: [
            String.raw`Par compensation : en $O$, deux points diamétralement opposés $P$ et $P'$ sont à la même distance $R$ et créent des champs opposés. Tout l'anneau se compense deux à deux.`,
            String.raw`Par les symétries : $O$ est sur l'axe (champ selon $\vec u_z$) et dans le plan de l'anneau, qui est aussi un plan de symétrie (champ dans ce plan). Un vecteur à la fois sur l'axe et perpendiculaire à l'axe est nul.`,
          ] },
        ] },
      { t: String.raw`Loin de l'anneau : simplifier $(R^2 + z^2)^{3/2}$`,
        b: [
          { p: String.raw`On met $z^2$ en facteur pour faire apparaître le petit terme $\dfrac{R^2}{z^2}$ :` },
          { f: String.raw`(R^2 + z^2)^{3/2} = \left[z^2\left(1 + \frac{R^2}{z^2}\right)\right]^{3/2} = z^3\left(1 + \frac{R^2}{z^2}\right)^{3/2} \approx z^3`, n: String.raw`Pour $z \gg R$, $\frac{R^2}{z^2}$ est négligeable devant $1$.` },
          { f: String.raw`\vec E(M) \approx \frac{Q\,z}{4\pi\varepsilon_0\,z^3}\,\vec u_z = \frac{Q}{4\pi\varepsilon_0\,z^2}\,\vec u_z` },
        ] },
      { t: String.raw`Commenter la limite`,
        b: [
          { p: String.raw`C'est le champ d'une charge ponctuelle $Q$ placée en $O$, à la distance $z$. Vu de très loin, on ne distingue plus la forme de l'anneau : seule compte sa charge totale. Ce cas limite est aussi un bon contrôle de la formule de la question 3.` },
        ] },
    ],
    '1.4': [
      { t: String.raw`L'idée : la couronne est un empilement d'anneaux`,
        b: [
          { p: String.raw`On connaît le champ d'un anneau de charge $Q$ et de rayon $R$ (question 3). On découpe la couronne en anneaux fins de rayon $r$, on écrit le champ de chacun avec cette formule, puis on additionne pour $r$ allant de $R_1$ à $R_2$.` },
        ] },
      { t: String.raw`La charge $dQ$ d'un anneau fin`,
        b: [
          { svg: FIG_DECOUPE, cap: String.raw`La couronne vue de dessus et un anneau élémentaire (en jaune), de rayon $r$ et de largeur $dr$.` },
          { p: String.raw`Charge en surface : $dQ = \sigma\,dS$. L'anneau fin, une fois déroulé, est un rectangle de longueur $2\pi r$ et de largeur $dr$ :` },
          { f: String.raw`dS = 2\pi r\,dr \quad\Longrightarrow\quad dQ = \sigma\,2\pi r\,dr` },
        ] },
      { t: String.raw`Le champ créé par cet anneau`,
        b: [
          { p: String.raw`On reprend le résultat de la question 3 en remplaçant $R$ par $r$ et $Q$ par $dQ$ :` },
          { f: String.raw`dE = \frac{dQ\;z}{4\pi\varepsilon_0\,(r^2 + z^2)^{3/2}} = \frac{\sigma\,2\pi r\,dr\;z}{4\pi\varepsilon_0\,(r^2 + z^2)^{3/2}}` },
          { p: String.raw`On simplifie $\dfrac{2\pi}{4\pi} = \dfrac12$ et on range ce qui dépend de $r$ à droite :` },
          { f: String.raw`dE = \frac{\sigma\,z}{2\varepsilon_0}\times\frac{r\,dr}{(r^2 + z^2)^{3/2}}` },
        ] },
      { t: String.raw`Additionner les anneaux`,
        b: [
          { p: String.raw`Tous ces champs sont portés par $\vec u_z$ : cette fois on peut additionner directement, sans nouvelle projection. $\dfrac{\sigma z}{2\varepsilon_0}$ ne dépend pas de $r$ et sort de l'intégrale. On reconnaît la fonction dont l'énoncé donne la primitive.` },
          { f: String.raw`E = \frac{\sigma\,z}{2\varepsilon_0}\int_{R_1}^{R_2}\frac{r\,dr}{(r^2 + z^2)^{3/2}} = \frac{\sigma\,z}{2\varepsilon_0}\left[\frac{-1}{\sqrt{r^2 + z^2}}\right]_{R_1}^{R_2}` },
        ] },
      { t: String.raw`Le crochet, sans erreur de signe`,
        b: [
          { p: String.raw`Valeur en haut moins valeur en bas :` },
          { f: String.raw`\left[\frac{-1}{\sqrt{r^2 + z^2}}\right]_{R_1}^{R_2} = \frac{-1}{\sqrt{R_2^2 + z^2}} - \frac{-1}{\sqrt{R_1^2 + z^2}} = \frac{1}{\sqrt{z^2 + R_1^2}} - \frac{1}{\sqrt{z^2 + R_2^2}}` },
          { f: String.raw`\vec E(M) = \frac{\sigma\,z}{2\varepsilon_0}\left[\frac{1}{\sqrt{z^2 + R_1^2}} - \frac{1}{\sqrt{z^2 + R_2^2}}\right]\vec u_z` },
          { warn: String.raw`Les deux signes moins (celui de la primitive et celui de la soustraction) font que le terme en $R_1$ arrive en premier avec un plus. Écris la ligne intermédiaire.` },
        ] },
      { t: String.raw`Contrôle du signe`,
        b: [
          { p: String.raw`$R_1 \lt R_2$ donc $\sqrt{z^2 + R_1^2} \lt \sqrt{z^2 + R_2^2}$, et l'inverse du plus petit est le plus grand : le crochet est positif. Pour $\sigma \gt 0$ et $z \gt 0$, le champ est selon $+\vec u_z$ : il s'éloigne des charges positives.` },
        ] },
    ],
    '1.5': [
      { t: String.raw`Traduire les deux conditions dans le crochet`,
        b: [
          { list: [
            String.raw`$R_1 = 0$ (plus de trou) : $\dfrac{1}{\sqrt{z^2 + 0}} = \dfrac{1}{\sqrt{z^2}} = \dfrac{1}{z}$, car $z \gt 0$.`,
            String.raw`$R_2 \to \infty$ (bord rejeté à l'infini) : $\sqrt{z^2 + R_2^2}$ devient infiniment grand, donc $\dfrac{1}{\sqrt{z^2 + R_2^2}} \to 0$.`,
          ] },
        ] },
      { t: String.raw`Simplifier et reconnaître le modèle`,
        b: [
          { f: String.raw`E = \frac{\sigma\,z}{2\varepsilon_0}\left[\frac{1}{z} - 0\right] = \frac{\sigma\,z}{2\varepsilon_0\,z} = \frac{\sigma}{2\varepsilon_0}` },
          { p: String.raw`Le $z$ se simplifie : le champ ne dépend plus de la distance. C'est le champ du plan infini uniformément chargé du cours, $\vec E = +\dfrac{\sigma}{2\varepsilon_0}\,\vec u_z$ pour $z \gt 0$. Normal : un disque sans trou et de rayon infini est un plan.` },
        ] },
    ],
    // ================= Exercice 3 : cylindres coaxiaux =================
    '2.0': [
      { t: String.raw`Le plan de travail : la méthode de Gauss en quatre temps`,
        b: [
          { list: [
            String.raw`Symétries : elles donnent la direction de $\vec E(M)$.`,
            String.raw`Invariances : elles donnent la variable dont dépend la norme.`,
            String.raw`Surface de Gauss : fermée, passant par $M$, adaptée à cette direction.`,
            String.raw`Flux à travers cette surface, morceau par morceau.`,
          ] },
          { p: String.raw`L'axe $Oz$ est celui des cylindres : on travaille en coordonnées cylindriques $(r, \theta, z)$, avec $r$ la distance de $M$ à l'axe.` },
        ] },
      { t: String.raw`Symétries : deux plans passant par $M$`,
        b: [
          { svg: FIG_SYM_CYL, cap: String.raw`Les deux plans de symétrie passant par $M$. Le cylindre creux, de même axe, n'est pas dessiné : il a les mêmes plans de symétrie.` },
          { list: [
            String.raw`$\Pi_1$, le plan qui contient $Oz$ et $M$ : c'est un plan de symétrie car $\rho$ et $\sigma$ ne dépendent pas de $\theta$. Les charges sont les mêmes de chaque côté.`,
            String.raw`$\Pi_2$, le plan perpendiculaire à $Oz$ passant par $M$ : c'est un plan de symétrie car les cylindres sont infinis et les densités ne dépendent pas de $z$. Il y a autant de charges au-dessus qu'en dessous.`,
          ] },
          { p: String.raw`$\vec E(M)$ appartient à $\Pi_1$ et à $\Pi_2$ : il est porté par leur intersection, la droite qui part de l'axe et passe par $M$. C'est la direction de $\vec u_r$.` },
        ] },
      { t: String.raw`Invariances : la norme ne dépend que de $r$`,
        b: [
          { list: [
            String.raw`Déplace $M$ parallèlement à l'axe : les cylindres sont infinis, $M$ voit la même distribution. Invariance par translation selon $z$.`,
            String.raw`Fais tourner $M$ autour de l'axe : les densités ne dépendent pas de $\theta$, $M$ voit la même distribution. Invariance par rotation d'angle $\theta$.`,
            String.raw`Éloigne $M$ de l'axe : la distance aux charges change. La variable $r$ reste.`,
          ] },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r`, n: String.raw`Une seule direction, une seule variable (celle de $\vec u_r$) : le théorème de Gauss est utilisable.` },
        ] },
      { t: String.raw`Choisir la surface de Gauss`,
        b: [
          { p: String.raw`On veut une surface fermée passant par $M$ sur laquelle $r$ est constant (pour que $E(r)$ le soit) et dont la normale est $\vec u_r$. C'est la surface latérale d'un cylindre d'axe $Oz$ et de rayon $r$. Elle n'est pas fermée : on la limite à une hauteur $h$ quelconque et on la ferme par deux disques.` },
          { svg: FIG_GAUSS_CYL, cap: String.raw`La surface de Gauss (en pointillés) : cylindre d'axe $Oz$, de rayon $r$ et de hauteur $h$, fermé par deux bases. En bleu, le cylindre chargé, qui continue au-delà.` },
        ] },
      { t: String.raw`Le flux, morceau par morceau`,
        b: [
          { f: String.raw`\Phi = \Phi_{\text{haut}} + \Phi_{\text{bas}} + \Phi_{\text{lat}}` },
          { list: [
            String.raw`Bases : $\vec n = \pm\vec u_z$ et $\vec E$ est selon $\vec u_r$. Comme $\vec u_r\cdot\vec u_z = 0$, on a $\vec E\cdot\vec n = 0$ : $\Phi_{\text{haut}} = \Phi_{\text{bas}} = 0$.`,
            String.raw`Surface latérale : $\vec n = \vec u_r$, donc $\vec E\cdot\vec n = E(r)$. Tous ses points sont à la même distance $r$ de l'axe : $E(r)$ y est constant et sort de l'intégrale.`,
          ] },
          { f: String.raw`\Phi = \iint_{\text{lat}} E(r)\,dS = E(r)\iint_{\text{lat}} dS = E(r)\times 2\pi r\,h`, n: String.raw`Aire latérale : périmètre $2\pi r$ fois hauteur $h$.` },
        ] },
      { t: String.raw`Ce qui servira pour toutes les zones`,
        b: [
          { p: String.raw`Rien dans ce raisonnement ne dépend de la position de $M$ par rapport aux cylindres. Pour les trois zones, la surface de Gauss a la même forme et le flux vaut $E(r)\,2\pi r\,h$. D'une question à l'autre, seul le membre de droite $\dfrac{Q_{\text{int}}}{\varepsilon_0}$ change.` },
          { warn: String.raw`La hauteur $h$ est une longueur que tu as inventée. Elle doit disparaître du résultat final : si elle reste, il y a une erreur.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Ce que contient la surface de Gauss quand $r \lt R$`,
        b: [
          { svg: FIG_ZONES, cap: String.raw`Les trois zones vues en coupe. En pointillés la surface de Gauss de rayon $r$, en bleu foncé la charge qu'elle contient, en jaune le cylindre creux. Ce schéma sert aussi pour les deux questions suivantes.` },
          { p: String.raw`Zone 1 : la surface de Gauss est à l'intérieur du cylindre plein. Elle ne contient que la matière chargée située à une distance de l'axe inférieure à $r$, sur la hauteur $h$.` },
        ] },
      { t: String.raw`Poser $Q_{\text{int}}$ : la densité reste sous l'intégrale`,
        b: [
          { p: String.raw`La densité n'est pas uniforme : $Q_{\text{int}} = \iiint \rho\,d\tau$. En cylindriques, $d\tau = r'\,dr'\,d\theta\,dz$. On note $r'$ la variable d'intégration, car $r$ désigne déjà le rayon de la surface de Gauss, qui est la borne.` },
          { f: String.raw`Q_{\text{int}} = \int_0^h\!\!\int_0^{2\pi}\!\!\int_0^r \rho_0\,\frac{r'}{R}\;r'\,dr'\,d\theta\,dz` },
          { warn: String.raw`Écrire $Q_{\text{int}} = \rho(r)\times\pi r^2 h$ est faux : cela suppose que tout le volume a la densité du bord. On obtiendrait $\dfrac{\rho_0 r^2}{2\varepsilon_0 R}$ au lieu du bon résultat.` },
        ] },
      { t: String.raw`Calculer les trois intégrales`,
        b: [
          { p: String.raw`Rien ne mélange les variables : l'intégrale triple est le produit de trois intégrales simples. On sort la constante $\dfrac{\rho_0}{R}$.` },
          { f: String.raw`Q_{\text{int}} = \frac{\rho_0}{R}\times\int_0^r r'^2\,dr'\times\int_0^{2\pi} d\theta\times\int_0^h dz` },
          { f: String.raw`\int_0^r r'^2\,dr' = \left[\frac{r'^3}{3}\right]_0^r = \frac{r^3}{3} \qquad \int_0^{2\pi} d\theta = 2\pi \qquad \int_0^h dz = h` },
          { f: String.raw`Q_{\text{int}} = \frac{\rho_0}{R}\times\frac{r^3}{3}\times 2\pi\times h = \frac{2\pi\rho_0\,h\,r^3}{3R}` },
        ] },
      { t: String.raw`Appliquer Gauss et isoler $E(r)$`,
        b: [
          { f: String.raw`E(r)\,2\pi r\,h = \frac{Q_{\text{int}}}{\varepsilon_0} = \frac{2\pi\rho_0\,h\,r^3}{3\varepsilon_0 R}` },
          { p: String.raw`On divise les deux membres par $2\pi r\,h$ : les $2\pi$ et les $h$ se simplifient, et $\dfrac{r^3}{r} = r^2$.` },
          { f: String.raw`E(r) = \frac{\rho_0\,r^2}{3\varepsilon_0 R} \quad\Longrightarrow\quad \vec E(M) = \frac{\rho_0\,r^2}{3\varepsilon_0 R}\,\vec u_r` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { list: [
            String.raw`$h$ a disparu.`,
            String.raw`Unité : $\dfrac{r^2}{R}$ est une longueur, donc l'expression a la forme $\dfrac{\rho\times\text{longueur}}{\varepsilon_0}$, comme le résultat du cours $\dfrac{\rho_0 r}{2\varepsilon_0}$ pour le cylindre uniforme.`,
            String.raw`Sur l'axe, $E(0) = 0$ : la surface de Gauss ne contient plus aucune charge.`,
            String.raw`Sens : $\rho_0 \gt 0$ donne $E \gt 0$, le champ est selon $+\vec u_r$, il s'éloigne des charges positives.`,
          ] },
        ] },
    ],
    '2.2': [
      { t: String.raw`Ce qui change : seulement $Q_{\text{int}}$`,
        b: [
          { p: String.raw`Zone 2 du schéma de la question précédente : la surface de Gauss entoure tout le cylindre plein mais reste à l'intérieur du cylindre creux. Entre $R$ et $r$ il y a du vide. La charge intérieure est donc celle du cylindre plein entier sur la hauteur $h$ : l'intégrale sur $r'$ s'arrête à $R$, pas à $r$.` },
          { f: String.raw`Q_{\text{int}} = \frac{\rho_0}{R}\times\int_0^R r'^2\,dr'\times 2\pi\times h = \frac{\rho_0}{R}\times\frac{R^3}{3}\times 2\pi\,h = \frac{2\pi\rho_0\,h\,R^2}{3}` },
          { warn: String.raw`Le cylindre creux est à l'extérieur de la surface de Gauss : sa charge n'entre pas dans $Q_{\text{int}}$, même s'il entoure $M$.` },
        ] },
      { t: String.raw`Appliquer Gauss`,
        b: [
          { p: String.raw`Le flux garde la même expression (question 1) :` },
          { f: String.raw`E(r)\,2\pi r\,h = \frac{2\pi\rho_0\,h\,R^2}{3\varepsilon_0}` },
          { p: String.raw`On divise par $2\pi r\,h$ :` },
          { f: String.raw`E(r) = \frac{\rho_0\,R^2}{3\varepsilon_0\,r} \quad\Longrightarrow\quad \vec E(M) = \frac{\rho_0\,R^2}{3\varepsilon_0\,r}\,\vec u_r` },
          { p: String.raw`Le champ décroît en $\dfrac{1}{r}$, comme celui d'un fil infini : vu de l'extérieur, le cylindre plein se comporte comme un fil portant la même charge par unité de longueur.` },
        ] },
      { t: String.raw`Continuité en $r = R$ : comparer les deux expressions`,
        b: [
          { list: [
            String.raw`Par l'intérieur (formule de la zone 1 en $r = R$) : $\dfrac{\rho_0\,R^2}{3\varepsilon_0 R} = \dfrac{\rho_0 R}{3\varepsilon_0}$.`,
            String.raw`Par l'extérieur (formule de la zone 2 en $r = R$) : $\dfrac{\rho_0\,R^2}{3\varepsilon_0 R} = \dfrac{\rho_0 R}{3\varepsilon_0}$.`,
          ] },
          { p: String.raw`Les deux valeurs sont égales : le champ est continu en $r = R$. C'est la règle du cours : à la traversée d'une distribution volumique, le champ est continu. Sers-t'en comme vérification de tes deux formules.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`Inventaire des charges intérieures`,
        b: [
          { p: String.raw`Zone 3 du schéma : la surface de Gauss entoure maintenant les deux cylindres. $Q_{\text{int}}$ est la somme de deux termes, chacun pris sur la hauteur $h$.` },
          { list: [
            String.raw`Cylindre plein entier : déjà calculé, $\dfrac{2\pi\rho_0\,h\,R^2}{3}$.`,
            String.raw`Cylindre creux : charge en surface uniforme, donc $\sigma\times$ aire. L'aire de la portion de hauteur $h$ d'un cylindre de rayon $2R$ est $2\pi(2R)\,h = 4\pi R\,h$.`,
          ] },
          { f: String.raw`Q_{\text{int}} = \frac{2\pi\rho_0\,h\,R^2}{3} + \sigma\,4\pi R\,h` },
        ] },
      { t: String.raw`Appliquer Gauss et diviser terme à terme`,
        b: [
          { f: String.raw`E(r)\,2\pi r\,h = \frac{1}{\varepsilon_0}\left[\frac{2\pi\rho_0\,h\,R^2}{3} + 4\pi\sigma R\,h\right]` },
          { p: String.raw`On divise chaque terme par $2\pi r\,h$. Dans le second, $\dfrac{4\pi}{2\pi} = 2$.` },
          { f: String.raw`E(r) = \frac{\rho_0\,R^2}{3\varepsilon_0\,r} + \frac{2\sigma R}{\varepsilon_0\,r}` },
        ] },
      { t: String.raw`Mettre sous la forme factorisée`,
        b: [
          { p: String.raw`On réduit au même dénominateur $3\varepsilon_0 r$ (le second terme devient $\dfrac{6\sigma R}{3\varepsilon_0 r}$), puis on met $R$ en facteur :` },
          { f: String.raw`E(r) = \frac{\rho_0 R^2 + 6\sigma R}{3\varepsilon_0\,r} \quad\Longrightarrow\quad \vec E(M) = \frac{R\left(\rho_0 R + 6\sigma\right)}{3\varepsilon_0\,r}\,\vec u_r` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { list: [
            String.raw`Homogénéité de la parenthèse : $\rho_0 R$ est en $\mathrm{C\cdot m^{-3}}\times\mathrm{m} = \mathrm{C\cdot m^{-2}}$, comme $\sigma$. On peut bien les additionner.`,
            String.raw`Si $\sigma = 0$, on retrouve le champ de la zone 2.`,
            String.raw`Le terme $\dfrac{2\sigma R}{\varepsilon_0 r}$ est le champ du cours pour un cylindre chargé en surface, $\dfrac{\sigma_0 R}{\varepsilon_0 r}$, avec un rayon $2R$ : les champs des deux cylindres s'ajoutent.`,
          ] },
        ] },
    ],
    '2.4': [
      { t: String.raw`Annuler le champ extérieur`,
        b: [
          { p: String.raw`Dans $\dfrac{R(\rho_0 R + 6\sigma)}{3\varepsilon_0 r}$, le seul facteur qui peut s'annuler est la parenthèse :` },
          { f: String.raw`\rho_0 R + 6\sigma = 0 \quad\Longrightarrow\quad 6\sigma = -\rho_0 R \quad\Longrightarrow\quad \sigma = -\frac{\rho_0 R}{6}` },
          { p: String.raw`$\sigma$ est négatif. Cela revient à $Q_{\text{int}} = 0$ dans la zone 3 : sur une même hauteur $h$, le cylindre creux porte une charge opposée à celle du cylindre plein. Vérification : $\sigma\,4\pi R\,h = -\dfrac{\rho_0 R}{6}\times 4\pi R\,h = -\dfrac{2\pi\rho_0\,h\,R^2}{3}$.` },
        ] },
      { t: String.raw`Le champ juste avant et juste après la surface $r = 2R$`,
        b: [
          { list: [
            String.raw`Juste avant ($r = 2R^-$) : on est encore dans la zone 2. On remplace $r$ par $2R$ : $E(2R^-) = \dfrac{\rho_0 R^2}{3\varepsilon_0\times 2R} = \dfrac{\rho_0 R}{6\varepsilon_0}$.`,
            String.raw`Juste après ($r = 2R^+$) : on est dans la zone 3, où le champ est nul avec cette valeur de $\sigma$ : $E(2R^+) = 0$.`,
          ] },
        ] },
      { t: String.raw`Le saut, comparé à $\frac{\sigma}{\varepsilon_0}$`,
        b: [
          { p: String.raw`Le saut se calcule dans le sens des $r$ croissants : valeur après moins valeur avant.` },
          { f: String.raw`E(2R^+) - E(2R^-) = 0 - \frac{\rho_0 R}{6\varepsilon_0} = -\frac{\rho_0 R}{6\varepsilon_0}` },
          { p: String.raw`De l'autre côté, avec $\sigma = -\dfrac{\rho_0 R}{6}$ :` },
          { f: String.raw`\frac{\sigma}{\varepsilon_0} = \frac{1}{\varepsilon_0}\times\left(-\frac{\rho_0 R}{6}\right) = -\frac{\rho_0 R}{6\varepsilon_0}` },
          { p: String.raw`Les deux sont égaux : le saut vaut $\dfrac{\sigma}{\varepsilon_0}$, signe compris. C'est la règle du cours : le champ est discontinu à la traversée d'une surface chargée, avec un saut de $\dfrac{\sigma}{\varepsilon_0}$.` },
        ] },
      { t: String.raw`Vue d'ensemble`,
        b: [
          { svg: FIG_ER_CYL, cap: String.raw`Allure de $E(r)$ avec $\sigma = -\frac{\rho_0 R}{6}$ : continu en $R$ (charge en volume), discontinu en $2R$ (charge en surface).` },
          { warn: String.raw`Continu en volume, discontinu en surface. Ne « vérifie » pas la continuité en $r = 2R$ : elle n'a pas lieu, et c'est normal.` },
        ] },
    ],
    // ================= Exercice 4 : boule chargée =================
    '3.0': [
      { t: String.raw`Symétries : la direction`,
        b: [
          { p: String.raw`On travaille en coordonnées sphériques $(r, \theta, \varphi)$ de centre $O$, avec $r = OM$. La densité $\rho(r) = A\,r$ ne dépend que de la distance au centre.` },
          { svg: FIG_SYM_BOULE, cap: String.raw`Deux des plans de symétrie passant par $M$. On pourrait en tracer une infinité : tous ceux qui contiennent la droite $(OM)$.` },
          { p: String.raw`Tout plan contenant $(OM)$ passe par le centre de la boule : il la coupe en deux moitiés identiques. C'est un plan de symétrie passant par $M$. $\vec E(M)$ appartient à tous ces plans, donc à leur intersection, la droite $(OM)$ : il est porté par $\vec u_r$.` },
        ] },
      { t: String.raw`Invariances : la variable`,
        b: [
          { p: String.raw`Fais tourner $M$ autour de $O$ en gardant $r$ fixe, selon $\theta$ ou selon $\varphi$ : la boule a le même aspect, $M$ voit la même distribution. Invariance par rotation selon $\theta$ et $\varphi$ : la norme ne dépend que de $r$.` },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r`, n: String.raw`Une direction, une variable : Gauss est utilisable.` },
        ] },
      { t: String.raw`La surface de Gauss`,
        b: [
          { p: String.raw`On veut une surface fermée passant par $M$ où $r$ est constant et dont la normale est $\vec u_r$ : c'est la sphère de centre $O$ et de rayon $r$. Elle est déjà fermée, pas besoin de couvercles.` },
          { svg: FIG_GAUSS_BOULE, cap: String.raw`La sphère de Gauss vue en coupe. Elle est dessinée ici à l'extérieur de la boule, mais le raisonnement est le même si $r \lt R$.` },
        ] },
      { t: String.raw`Le flux`,
        b: [
          { p: String.raw`Sur la sphère, $\vec n = \vec u_r$ donc $\vec E\cdot\vec n = E(r)$, constant. L'élément de surface d'une sphère de rayon $r$ est $dS = r^2\sin\theta\,d\theta\,d\varphi$.` },
          { f: String.raw`\Phi = \oiint E(r)\,dS = E(r)\,r^2\int_0^{\pi}\sin\theta\,d\theta\int_0^{2\pi}d\varphi` },
          { f: String.raw`\int_0^{\pi}\sin\theta\,d\theta = \Big[-\cos\theta\Big]_0^{\pi} = 1 + 1 = 2 \qquad \int_0^{2\pi}d\varphi = 2\pi` },
          { f: String.raw`\Phi = E(r)\,r^2\times 2\times 2\pi = E(r)\times 4\pi r^2`, n: String.raw`En examen tu peux écrire directement : $E(r)$ fois l'aire de la sphère, $4\pi r^2$.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`L'idée : la charge totale du modèle doit valoir $Q$`,
        b: [
          { p: String.raw`$A$ n'est pas une donnée libre. L'énoncé impose la charge totale $Q$ de la boule. On calcule donc la charge totale que donne la densité $\rho = A\,r$, on l'égale à $Q$, et on isole $A$.` },
        ] },
      { t: String.raw`Découper la boule en coquilles`,
        b: [
          { svg: FIG_COQUILLE, cap: String.raw`Une coquille sphérique (en jaune) de rayon $r$ et d'épaisseur $dr$ : sur elle, la densité est constante.` },
          { p: String.raw`Rappel : $Q = \iiint\rho\,d\tau$. Comme $\rho$ ne dépend que de $r$, on prend comme volume élémentaire une coquille : $d\tau = 4\pi r^2\,dr$. Elle porte $dq = \rho(r)\,d\tau = A\,r\times 4\pi r^2\,dr$.` },
        ] },
      { t: String.raw`Intégrer de $0$ à $R$`,
        b: [
          { f: String.raw`Q = \int_0^R A\,r\times 4\pi r^2\,dr = 4\pi A\int_0^R r^3\,dr` },
          { f: String.raw`\int_0^R r^3\,dr = \left[\frac{r^4}{4}\right]_0^R = \frac{R^4}{4} \quad\Longrightarrow\quad Q = 4\pi A\times\frac{R^4}{4} = \pi A\,R^4` },
          { warn: String.raw`$Q = A\,R\times\frac43\pi R^3$ est faux : la densité n'est pas uniforme, on ne peut pas multiplier la densité du bord par le volume.` },
        ] },
      { t: String.raw`Isoler $A$ et donner son unité`,
        b: [
          { f: String.raw`A = \frac{Q}{\pi R^4}` },
          { p: String.raw`Unité : $\rho = A\,r$ donne $A = \dfrac{\rho}{r}$, soit des $\mathrm{C\cdot m^{-3}}$ divisés par des mètres : $A$ est en $\mathrm{C\cdot m^{-4}}$. La formule $\dfrac{Q}{\pi R^4}$ donne bien des coulombs divisés par des $\mathrm{m^4}$. $A$ est positif puisque $Q \gt 0$.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`Ce que contient la sphère de Gauss`,
        b: [
          { svg: FIG_ZONES_BOULE, cap: String.raw`Les deux zones. En pointillés la sphère de Gauss, en bleu foncé la charge qu'elle contient. Ce schéma sert aussi pour la question suivante.` },
          { p: String.raw`Pour $r \lt R$, la sphère de Gauss est à l'intérieur de la boule : elle ne contient que les coquilles de rayon compris entre $0$ et $r$.` },
        ] },
      { t: String.raw`Calculer $Q_{\text{int}}$`,
        b: [
          { p: String.raw`Même intégrale qu'à la question précédente, mais la borne du haut est $r$ au lieu de $R$. On note $r'$ la variable d'intégration pour ne pas la confondre avec la borne.` },
          { f: String.raw`Q_{\text{int}} = \int_0^r A\,r'\times 4\pi r'^2\,dr' = 4\pi A\left[\frac{r'^4}{4}\right]_0^r = \pi A\,r^4` },
          { warn: String.raw`$Q_{\text{int}}$ n'est pas $Q$ : une partie de la boule est à l'extérieur de la surface de Gauss. Ce n'est pas non plus $A\,r\times\frac43\pi r^3$ : la densité n'est pas uniforme.` },
        ] },
      { t: String.raw`Appliquer Gauss et isoler $E(r)$`,
        b: [
          { p: String.raw`Le flux vaut $E(r)\,4\pi r^2$ (question 1) :` },
          { f: String.raw`E(r)\,4\pi r^2 = \frac{\pi A\,r^4}{\varepsilon_0}` },
          { p: String.raw`On divise par $4\pi r^2$ : les $\pi$ se simplifient et $\dfrac{r^4}{r^2} = r^2$.` },
          { f: String.raw`E(r) = \frac{A\,r^2}{4\varepsilon_0} \quad\Longrightarrow\quad \vec E(M) = \frac{A\,r^2}{4\varepsilon_0}\,\vec u_r` },
        ] },
      { t: String.raw`Écrire le résultat avec $Q$`,
        b: [
          { p: String.raw`On remplace $A$ par $\dfrac{Q}{\pi R^4}$ :` },
          { f: String.raw`\frac{A\,r^2}{4\varepsilon_0} = \frac{Q}{\pi R^4}\times\frac{r^2}{4\varepsilon_0} = \frac{Q\,r^2}{4\pi\varepsilon_0 R^4} \quad\Longrightarrow\quad \vec E(M) = \frac{Q\,r^2}{4\pi\varepsilon_0 R^4}\,\vec u_r` },
        ] },
      { t: String.raw`Contrôles`,
        b: [
          { list: [
            String.raw`Unité : $\dfrac{r^2}{R^4}$ est l'inverse d'une longueur au carré, on a bien la forme $\dfrac{Q}{4\pi\varepsilon_0\times\text{longueur}^2}$.`,
            String.raw`Au centre : $E(0) = 0$, la sphère de Gauss ne contient plus de charge.`,
            String.raw`Sens : $Q \gt 0$, le champ est selon $+\vec u_r$.`,
          ] },
        ] },
    ],
    '3.3': [
      { t: String.raw`Le champ pour $r \gt R$`,
        b: [
          { p: String.raw`Zone de droite du schéma de la question précédente : la sphère de Gauss entoure toute la boule et l'extérieur est vide. Donc $Q_{\text{int}} = Q$, sans calcul. Le flux garde la même expression.` },
          { f: String.raw`E(r)\,4\pi r^2 = \frac{Q}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q}{4\pi\varepsilon_0\,r^2} \quad\Longrightarrow\quad \vec E(M) = \frac{Q}{4\pi\varepsilon_0\,r^2}\,\vec u_r` },
          { p: String.raw`C'est exactement le champ d'une charge ponctuelle $Q$ placée en $O$.` },
        ] },
      { t: String.raw`Continuité en $r = R$`,
        b: [
          { list: [
            String.raw`Par l'intérieur : $\dfrac{Q\,R^2}{4\pi\varepsilon_0 R^4} = \dfrac{Q}{4\pi\varepsilon_0 R^2}$ (on simplifie par $R^2$).`,
            String.raw`Par l'extérieur : $\dfrac{Q}{4\pi\varepsilon_0 R^2}$.`,
          ] },
          { p: String.raw`Même valeur des deux côtés : le champ est continu, comme attendu pour une distribution volumique.` },
        ] },
      { t: String.raw`Tracer l'allure de $E(r)$`,
        b: [
          { p: String.raw`Construis la courbe du corrigé en plaçant quelques points sûrs :` },
          { list: [
            String.raw`De $0$ à $R$ : $E$ est proportionnel à $r^2$. Morceau de parabole qui part de l'origine avec une tangente horizontale et monte de plus en plus vite. À mi-rayon, $E$ ne vaut que le quart du maximum.`,
            String.raw`En $r = R$ : maximum, $E_{\max} = \dfrac{Q}{4\pi\varepsilon_0 R^2}$. Les deux morceaux se raccordent sans saut, mais avec un point anguleux (la pente change de signe).`,
            String.raw`Au-delà de $R$ : $E$ décroît en $\dfrac{1}{r^2}$. En $r = 2R$ il vaut $\dfrac{E_{\max}}{4}$, puis il tend vers $0$ sans jamais l'atteindre.`,
          ] },
          { warn: String.raw`Sur le graphe, indique les axes ($r$ en abscisse, $E$ en ordonnée), la valeur $R$ sur l'axe horizontal et la valeur du maximum sur l'axe vertical : c'est ce que le correcteur regarde.` },
        ] },
    ],
  },
};

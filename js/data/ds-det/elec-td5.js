// Détail pas à pas du DS blanc d'électronique TD5 (polarisation du transistor bipolaire).

/* ---------- Petite boîte à outils pour les schémas SVG ---------- */
const ACC = 'var(--acc)';
const SUN = 'var(--sun)';
// Mini-balisage des textes : X_{y} donne X en italique avec y en indice, ~x~ donne x en italique.
const fmt = (s) => s
  .replace(/([A-Za-zβ]+)_\{([^}]+)\}/g, '<tspan font-style="italic">$1</tspan><tspan baseline-shift="sub" font-size="10">$2</tspan>')
  .replace(/~([^~]+)~/g, '<tspan font-style="italic">$1</tspan>');
const T = (x, y, s, anchor = 'start', col) => `<text x="${x}" y="${y}" text-anchor="${anchor}"${col ? ` fill="${col}"` : ''}>${fmt(s)}</text>`;
const P = (...p) => `<polyline points="${p.join(' ')}"/>`;
const PC = (col, dash, ...p) => `<polyline points="${p.join(' ')}" stroke="${col}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const RH = (x, y) => `<rect x="${x - 20}" y="${y - 7}" width="40" height="14"/>`;
const RV = (x, y) => `<rect x="${x - 7}" y="${y - 20}" width="14" height="40"/>`;
const DOT = (x, y, col = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${col}" stroke="${col}"/>`;
const TERM = (x, y) => `<circle cx="${x}" cy="${y}" r="3"/>`;
const GND = (x, y) => P(x - 11, y, x + 11, y) + P(x - 7, y, x - 11, y + 6) + P(x + 1, y, x - 3, y + 6) + P(x + 9, y, x + 5, y + 6);
const HEAD = (x, y, dx, dy, s = 8, col = 'currentColor') => {
  const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, bx = x - ux * s, by = y - uy * s, k = s * 0.42, f = (v) => +v.toFixed(1);
  return `<path d="M${f(x)} ${f(y)}L${f(bx - uy * k)} ${f(by + ux * k)}L${f(bx + uy * k)} ${f(by - ux * k)}Z" fill="${col}" stroke="${col}"/>`;
};
// Flèche de courant posée sur un fil, au point (x, y), dans la direction d ('r', 'l', 'u', 'd').
const CUR = (x, y, d) => { const v = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] }[d]; return HEAD(x + v[0] * 5, y + v[1] * 5, v[0], v[1], 10, ACC); };
// Flèche de tension (la pointe est du côté du potentiel le plus haut).
const W = 'currentColor';
const ARR = (x1, y1, x2, y2, col = SUN) => PC(col, null, x1, y1, x2, y2) + HEAD(x2, y2, x2 - x1, y2 - y1, 8, col);
// Barre verticale avec deux petits taquets : un écart de potentiel.
const BAR = (x, y1, y2, col = SUN) => PC(col, null, x, y1, x, y2) + PC(col, null, x - 4, y1, x + 4, y1) + PC(col, null, x - 4, y2, x + 4, y2);
// Source de tension continue (cercle, + en haut).
const SRC = (x, y) => `<circle cx="${x}" cy="${y}" r="15"/>` + P(x - 4, y - 7, x + 4, y - 7) + P(x, y - 11, x, y - 3) + P(x - 4, y + 7, x + 4, y + 7);
// Diode Zener verticale, cathode en haut.
const ZEN = (x, y) => `<path d="M${x - 10} ${y + 9}L${x + 10} ${y + 9}L${x} ${y - 9}Z"/>` + P(x - 15, y - 4, x - 10, y - 9, x + 10, y - 9, x + 15, y - 14);
// LED verticale, anode en haut ; on = avec les deux petites flèches de lumière.
const LED = (x, y, on = true) => `<path d="M${x - 10} ${y - 9}L${x + 10} ${y - 9}L${x} ${y + 9}Z"/>` + P(x - 10, y + 9, x + 10, y + 9)
  + (on ? P(x + 15, y + 2, x + 24, y - 7) + HEAD(x + 26, y - 9, 1, -1, 5) + P(x + 15, y + 10, x + 24, y + 1) + HEAD(x + 26, y - 1, 1, -1, 5) : '');
// Transistor NPN : (x, y) = milieu du trait de base. Bornes : B (x - 20, y), C (x + 20, y - 30), E (x + 20, y + 30).
const NPN = (x, y) => P(x - 20, y, x, y) + P(x, y - 14, x, y + 14) + P(x, y - 6, x + 20, y - 20, x + 20, y - 30)
  + P(x, y + 6, x + 20, y + 20, x + 20, y + 30) + HEAD(x + 19, y + 19.3, 20, 14, 9);
const SVG = (vb, s, t) => `<svg viewBox="${vb}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.join('')}</g><g fill="currentColor" stroke="none" font-size="13">${t.join('')}</g></svg>`;

/* ---------- Schémas ---------- */
// Émetteur commun redessiné avec les flèches de tension : maille de base en bleu, maille de collecteur en jaune.
function mailles({ left, r2, re }) {
  const gy = re ? 270 : r2 ? 250 : 215;
  const s = [P(150, 36, 330, 36), TERM(333, 36), P(290, 36, 290, 58), RV(290, 78), P(290, 98, 290, 120), NPN(270, 150),
    P(150, 36, 150, 70), RV(150, 90), P(150, 110, 150, 150, 250, 150), GND(290, gy),
    CUR(205, 150, 'r'), CUR(290, 106, 'd'),
    ARR(166, 108, 166, 72), ARR(238, 184, 238, 158), ARR(306, 96, 306, 60, W), ARR(306, 180, 306, 120, W)];
  const t = [T(342, 40, 'V_{CC}'), T(277, 82, 'R_{C}', 'end'), T(137, 94, left, 'end'),
    T(205, 139, 'I_{B}', 'middle', ACC), T(279, 116, 'I_{C}', 'end', ACC),
    T(173, 94, left.slice(0, 5) + ' I_{B}', 'start', SUN), T(231, 176, 'V_{BE}', 'end', SUN), T(314, 82, 'R_{C} I_{C}'), T(314, 154, 'V_{CE}')];
  if (r2) { const ym = (150 + gy) / 2; s.push(DOT(150, 150), P(150, 150, 150, ym - 20), RV(150, ym), P(150, ym + 20, 150, gy), GND(150, gy)); t.push(T(137, ym + 4, r2, 'end')); }
  if (re) {
    s.push(P(290, 180, 290, 196), RV(290, 216), P(290, 236, 290, gy), CUR(290, 247, 'd'), ARR(272, 234, 272, 198));
    t.push(T(303, 220, 'R_{E}'), T(301, 258, 'I_{E}', 'start', ACC), T(265, 220, 'R_{E} I_{E}', 'end', SUN));
  } else { s.push(P(290, 180, 290, gy), CUR(290, 192, 'd')); t.push(T(301, 202, 'I_{E}', 'start', ACC)); }
  return SVG(`5 0 460 ${gy + 22}`, s, t);
}
const svgMaillesBase = mailles({ left: 'R_{B}' });
const svgMaillesRE = mailles({ left: 'R_{B}', re: true });

// Transistor saturé : la jonction BE vaut 0,7 V, l'espace collecteur-émetteur vaut 0,2 V.
const svgSature = SVG('5 0 460 250', [
  P(150, 36, 330, 36), TERM(333, 36), P(290, 36, 290, 58), RV(290, 78), P(290, 98, 290, 145), SRC(290, 160), P(290, 175, 290, 228), GND(290, 228),
  P(150, 36, 150, 70), RV(150, 90), P(150, 110, 150, 135, 215, 135, 215, 155), SRC(215, 170), P(215, 185, 215, 205, 290, 205),
  DOT(215, 135), DOT(290, 120), DOT(290, 205), CUR(168, 135, 'r'), CUR(290, 98, 'd'),
  `<rect x="190" y="114" width="166" height="102" stroke="${SUN}" stroke-dasharray="5 4"/>`,
], [
  T(342, 40, 'V_{CC} = 5 V'), T(277, 82, 'R_{C}', 'end'), T(137, 94, 'R_{B}', 'end'), T(170, 124, 'I_{B}', 'middle', ACC), T(301, 106, 'I_{C}', 'start', ACC),
  T(222, 128, 'B'), T(299, 128, 'C'), T(299, 212, 'E'), T(236, 174, '0,7 V', 'start'), T(310, 164, '0,2 V', 'start'),
  T(366, 160, 'transistor', 'start', SUN), T(366, 177, 'saturé', 'start', SUN),
]);

// Droite de charge : construction par ses deux extrémités, puis points Q1 et Q2.
const svgCharge = SVG('0 0 500 250', [
  P(70, 215, 402, 215), HEAD(410, 215, 1, 0), P(70, 215, 70, 34), HEAD(70, 26, 0, -1),
  PC(SUN, null, 70, 215, 82, 151, 86, 138, 96, 135, 386, 135),
  PC(ACC, null, 70, 48, 370, 215), PC(ACC, '6 4', 70, 148, 370, 215),
  PC('currentColor', '3 4', 226, 135, 226, 215), PC('currentColor', '3 4', 70, 135, 96, 135),
  DOT(226, 135, ACC), DOT(82, 151, ACC), DOT(70, 48), DOT(370, 215), P(65, 148, 70, 148),
], [
  T(418, 219, 'V_{CE}'), T(70, 18, 'I_{C}', 'middle'), T(370, 235, '5 V (bloqué)', 'middle'), T(70, 235, '0', 'middle'), T(226, 235, '2,6 V', 'middle'),
  T(60, 52, '10,4 mA', 'end'), T(60, 139, '5 mA', 'end'), T(60, 157, '4,2 mA', 'end'),
  T(238, 124, 'Q_{1}'), T(90, 172, 'Q_{2}'),
  T(140, 74, 'R_{C} = 480 Ω', 'start', ACC), T(130, 203, 'R_{C} = 1,2 kΩ', 'start', ACC), T(394, 139, 'I_{B} = 50 µA', 'start', SUN),
]);

// Échelle des potentiels de l'exercice 2.
const svgEchelle = SVG('0 0 500 285', [
  P(150, 262, 150, 24), HEAD(150, 16, 0, -1), GND(150, 262),
  ...[258, 228, 198, 118, 30].map((y) => PC('currentColor', '3 4', 150, y, 400, y)),
  ...[258, 228, 198, 118, 30].map((y) => DOT(150, y)),
  BAR(215, 258, 228), BAR(215, 228, 198), BAR(215, 118, 30), BAR(350, 228, 118), BAR(215, 198, 118, 'currentColor'),
], [
  T(138, 262, 'masse : 0 V', 'end'), T(138, 232, 'V_{E} = 1 V', 'end'), T(138, 202, 'V_{B} = 1,7 V', 'end'), T(138, 122, 'V_{C} = 6 V', 'end'), T(138, 34, 'V_{CC} = 10 V', 'end'),
  T(160, 14, 'potentiel'),
  T(225, 248, 'R_{E} I_{E} = 1 V', 'start', SUN), T(225, 218, 'V_{BE} = 0,7 V', 'start', SUN), T(225, 78, 'R_{C} I_{C} = 4 V', 'start', SUN),
  T(360, 177, 'V_{CE} = 5 V', 'start', SUN), T(225, 162, 'V_{C} − V_{B} = 4,3 V'),
]);

// Thévenin du pont vu de la base.
const svgThevenin = SVG('0 0 520 240', [
  TERM(110, 24), P(110, 27, 110, 50), RV(110, 70), P(110, 90, 110, 150), RV(110, 170), P(110, 190, 110, 214), GND(110, 214), DOT(110, 120), P(110, 120, 167, 120), TERM(170, 120),
  P(225, 120, 272, 120), HEAD(280, 120, 1, 0),
  SRC(340, 165), P(340, 180, 340, 214), GND(340, 214), P(340, 150, 340, 120, 385, 120), RH(405, 120), P(425, 120, 467, 120), TERM(470, 120),
  ARR(190, 206, 190, 128),
], [
  T(122, 28, 'V_{CC} = 6 V'), T(97, 74, 'R_{1} = 20 kΩ', 'end'), T(97, 174, 'R_{2} = 5 kΩ', 'end'), T(170, 108, 'B', 'middle'), T(198, 172, 'V_{Th}', 'start', SUN),
  T(252, 106, 'équivaut à', 'middle'), T(318, 169, 'V_{Th} = 1,2 V', 'end'), T(405, 100, 'R_{Th} = 4 kΩ', 'middle'), T(470, 108, 'B', 'middle'),
]);

// Les deux droites statiques du montage à pont.
const svgDroites = SVG('0 0 620 240', [
  P(70, 195, 262, 195), HEAD(270, 195, 1, 0), P(70, 195, 70, 34), HEAD(70, 26, 0, -1),
  PC(ACC, null, 70, 55, 250, 195), DOT(70, 55), DOT(250, 195), DOT(175, 136.7, ACC),
  PC('currentColor', '3 4', 175, 136.7, 175, 195), PC('currentColor', '3 4', 70, 136.7, 175, 136.7),
  P(390, 195, 582, 195), HEAD(590, 195, 1, 0), P(390, 195, 390, 34), HEAD(390, 26, 0, -1),
  PC(SUN, null, 390, 55, 570, 195), DOT(390, 55), DOT(570, 195), DOT(480, 125, SUN),
  PC('currentColor', '3 4', 480, 125, 480, 195), PC('currentColor', '3 4', 390, 125, 480, 125),
], [
  T(70, 18, 'I_{B}', 'middle'), T(276, 199, 'V_{BE}'), T(62, 59, '300 µA', 'end'), T(62, 141, '125 µA', 'end'), T(250, 215, '1,2 V', 'middle'), T(175, 215, '0,7 V', 'middle'),
  T(183, 130, '~Q~'), T(150, 60, 'droite d\'attaque', 'start', ACC), T(150, 78, 'pente −1/R_{Th}', 'start', ACC),
  T(390, 18, 'I_{C}', 'middle'), T(596, 199, 'V_{CE}'), T(382, 59, '25 mA', 'end'), T(382, 129, '12,5 mA', 'end'), T(566, 215, '6 V', 'middle'), T(480, 215, '3 V', 'middle'),
  T(488, 119, '~Q~'), T(470, 60, 'droite de charge', 'start', SUN), T(470, 78, 'pente −1/R_{C}', 'start', SUN),
]);

// Montage à pont après Thévenin : deux mailles, comme à l'exercice 1.
const svgPontEq = SVG('0 0 460 250', [
  SRC(110, 190), P(110, 205, 110, 228), GND(110, 228), P(110, 175, 110, 150, 140, 150), RH(160, 150), P(180, 150, 250, 150), NPN(270, 150),
  P(290, 120, 290, 98), RV(290, 78), P(290, 58, 290, 36, 330, 36), TERM(333, 36), P(290, 180, 290, 228), GND(290, 228),
  CUR(213, 150, 'r'), CUR(290, 106, 'd'), ARR(178, 166, 142, 166), ARR(238, 188, 238, 160), ARR(306, 96, 306, 60, W), ARR(306, 180, 306, 120, W),
], [
  T(342, 40, 'V_{CC} = 6 V'), T(277, 82, 'R_{C}', 'end'), T(88, 194, 'V_{Th} = 1,2 V', 'end'), T(160, 134, 'R_{Th} = 4 kΩ', 'middle'), T(218, 139, 'I_{B}', 'middle', ACC),
  T(279, 116, 'I_{C}', 'end', ACC), T(160, 186, 'R_{Th} I_{B}', 'middle', SUN), T(231, 204, 'V_{BE}', 'end', SUN), T(314, 82, 'R_{C} I_{C}'), T(314, 154, 'V_{CE}'),
]);

// Branche de collecteur de la commande de LED, transistor saturé : répartition des 5 V.
const svgLedMaille = SVG('0 0 480 250', [
  TERM(200, 18), P(200, 21, 200, 35), RV(200, 55), P(200, 75, 200, 91), LED(200, 100), P(200, 109, 200, 140), NPN(180, 170), P(200, 200, 200, 226), GND(200, 226),
  P(100, 170, 160, 170), CUR(200, 120, 'd'), CUR(125, 170, 'r'),
  ARR(252, 75, 252, 35), ARR(252, 112, 252, 88), ARR(252, 200, 252, 140),
], [
  T(212, 22, 'V_{CC} = 5 V'), T(187, 59, 'R_{C}', 'end'), T(184, 104, 'LED', 'end'), T(189, 132, 'I_{d} = 20 mA', 'end', ACC), T(125, 159, 'I_{B}', 'middle', ACC),
  T(262, 59, 'R_{C} I_{d} = 2,8 V', 'start', SUN), T(262, 104, 'V_{d} = 2 V', 'start', SUN), T(262, 174, 'V_{CE,sat} = 0,2 V', 'start', SUN),
]);

// Les deux états de la commutation : interrupteur fermé, interrupteur ouvert.
const etat = (x, on) => [TERM(x, 40), P(x, 43, x, 55), RV(x, 75), P(x, 95, x, 111), LED(x, 120, on), P(x, 129, x, 160), DOT(x, 160), DOT(x, 196),
  on ? P(x, 160, x, 196) : P(x, 196, x + 16, 164), P(x, 196, x, 222), GND(x, 222), on ? CUR(x, 142, 'd') : ''].join('');
const svgEtats = SVG('0 0 560 250', [etat(140, true), etat(410, false)], [
  T(140, 20, 'État haut : 3,3 V', 'middle'), T(410, 20, 'État bas : 0 V', 'middle'),
  T(152, 44, '5 V'), T(422, 44, '5 V'), T(127, 79, 'R_{C}', 'end'), T(397, 79, 'R_{C}', 'end'),
  T(176, 150, 'I_{C} = 20 mA', 'start', ACC), T(432, 150, 'I_{C} = 0', 'start', ACC),
  T(154, 183, 'saturé : 0,2 V', 'start', SUN), T(432, 183, 'bloqué : ouvert', 'start', SUN),
  T(127, 124, 'allumée', 'end'), T(397, 124, 'éteinte', 'end'),
]);

// Régulateur à Zener et transistor, avec les potentiels trouvés.
const svgBallast = SVG('27 0 460 284', [
  P(175, 36, 340, 36), TERM(343, 36), P(175, 36, 175, 70), RV(175, 90), P(175, 110, 175, 191), ZEN(175, 200), P(175, 209, 175, 262), GND(175, 262), DOT(175, 150), P(175, 150, 250, 150),
  NPN(270, 150), P(290, 120, 290, 36), DOT(290, 36), P(290, 180, 290, 206), RV(290, 226), P(290, 246, 290, 262), GND(290, 262),
  CUR(175, 50, 'd'), CUR(175, 166, 'd'), CUR(212, 150, 'r'), CUR(290, 187, 'd'),
], [
  T(352, 40, 'V_{CC} = 9 V'), T(162, 94, 'R_{1}', 'end'), T(155, 204, 'V_{Z} = 4,7 V', 'end'), T(303, 230, 'R_{L}'), T(163, 58, 'I_{R1}', 'end', ACC), T(163, 176, 'I_{Z}', 'end', ACC),
  T(215, 139, 'I_{B}', 'middle', ACC), T(301, 197, 'I_{L}', 'start', ACC),
  T(162, 140, 'V_{B} = 4,7 V', 'end', SUN), T(301, 84, 'V_{C} = 9 V', 'start', SUN), T(340, 197, 'V_{E} = 4 V', 'start', SUN),
]);

// Loi des nœuds à la base du régulateur, pour les deux valeurs de la charge.
const noeud = (x, iz, ib) => [P(x, 46, x, 190), P(x, 118, x + 100, 118), DOT(x, 118), CUR(x, 76, 'd'), CUR(x, 156, 'd'), CUR(x + 50, 118, 'r')].join('');
const svgNoeud = SVG('0 0 560 210', [noeud(130), noeud(400)], [
  T(130, 22, 'R_{L} = 200 Ω', 'middle'), T(400, 22, 'R_{L} = 100 Ω', 'middle'),
  T(118, 84, 'I_{R1} = 10 mA', 'end', ACC), T(118, 164, 'I_{Z} = 9,8 mA', 'end', ACC), T(185, 106, 'I_{B} = 0,2 mA', 'middle', ACC), T(122, 122, 'B', 'end'),
  T(388, 84, 'I_{R1} = 10 mA', 'end', ACC), T(388, 164, 'I_{Z} = 9,6 mA', 'end', ACC), T(455, 106, 'I_{B} = 0,4 mA', 'middle', ACC), T(392, 122, 'B', 'end'),
  T(130, 205, 'vers la Zener', 'middle'), T(400, 205, 'vers la Zener', 'middle'),
]);

export default {
  'elec-td5': {
    /* ================= Exercice 1 : polarisation par la base ================= */
    '0.0': [
      { t: String.raw`Ce qu'on cherche et la méthode : supposer, calculer, vérifier`, b: [
        { p: String.raw`On veut trois grandeurs : $I_B$, $I_C$, $V_{CE}$. On ne connaît pas encore l'état du transistor, donc on fait comme pour une diode : on suppose un état, on calcule avec le modèle de cet état, puis on vérifie que le résultat ne contredit pas l'hypothèse.` },
        { list: [
          String.raw`Hypothèse : régime linéaire (amplification). Le modèle donne alors deux égalités : $V_{BE} = 0{,}7\ \mathrm{V}$ et $I_C = \beta\,I_B$.`,
          String.raw`Vérification à faire à la fin : $V_{CE} \gt V_{CE,sat} = 0{,}2\ \mathrm{V}$.`,
        ] },
      ] },
      { t: String.raw`Mise en place : les deux mailles du montage`, b: [
        { svg: svgMaillesBase, cap: String.raw`En jaune, les tensions de la maille de base (de $V_{CC}$ à la masse par $R_B$ et la jonction BE). En blanc, celles de la maille de collecteur (de $V_{CC}$ à la masse par $R_C$ et l'espace collecteur-émetteur). La pointe d'une flèche de tension est du côté du potentiel le plus haut.` },
        { p: String.raw`L'émetteur est à la masse. Chaque maille part de $V_{CC}$ et descend jusqu'à la masse : la somme des chutes de tension rencontrées vaut $V_{CC}$.` },
      ] },
      { t: String.raw`Premier temps : la maille de base donne $I_B$`, b: [
        { f: String.raw`V_{CC} = R_B\,I_B + V_{BE}`, n: String.raw`De $V_{CC}$ à la masse : chute dans $R_B$, puis $0{,}7\ \mathrm{V}$ aux bornes de la jonction BE.` },
        { f: String.raw`I_B = \frac{V_{CC} - V_{BE}}{R_B} = \frac{5 - 0{,}7}{86 \cdot 10^{3}} = \frac{4{,}3}{86} \cdot 10^{-3}\ \mathrm{A}`, n: String.raw`On isole $I_B$, puis on sort la puissance de dix.` },
        { f: String.raw`\frac{4{,}3}{86} = 0{,}05 \quad\Longrightarrow\quad I_B = 0{,}05 \cdot 10^{-3}\ \mathrm{A} = 50 \cdot 10^{-6}\ \mathrm{A} = 50\ \mu\mathrm{A}`, n: String.raw`À la main : $86 \times 5 = 430$, donc $86 \times 0{,}05 = 4{,}3$.` },
      ] },
      { t: String.raw`Le gain donne $I_C$, la maille de collecteur donne $V_{CE}$`, b: [
        { f: String.raw`I_C = \beta\,I_B = 100 \times 50 \cdot 10^{-6} = 5 \cdot 10^{-3}\ \mathrm{A} = 5\ \mathrm{mA}` },
        { f: String.raw`V_{CC} = R_C\,I_C + V_{CE} \quad\Longrightarrow\quad V_{CE} = V_{CC} - R_C\,I_C`, n: String.raw`Maille de collecteur : chute dans $R_C$, puis $V_{CE}$.` },
        { f: String.raw`R_C\,I_C = 480 \times 5 \cdot 10^{-3} = 2400 \cdot 10^{-3} = 2{,}4\ \mathrm{V} \quad\Longrightarrow\quad V_{CE} = 5 - 2{,}4 = 2{,}6\ \mathrm{V}` },
      ] },
      { t: String.raw`Second temps : vérifier l'hypothèse`, b: [
        { p: String.raw`On compare : $V_{CE} = 2{,}6\ \mathrm{V} \gt V_{CE,sat} = 0{,}2\ \mathrm{V}$. Le résultat ne contredit pas l'hypothèse, donc elle est bonne : le transistor est en régime linéaire.` },
        { p: String.raw`Contrôle par les jonctions : $V_B = 0{,}7\ \mathrm{V}$ et $V_C = 2{,}6\ \mathrm{V}$, donc $V_{BC} = 0{,}7 - 2{,}6 = -1{,}9\ \mathrm{V} \lt 0$. Jonction BE en direct, jonction BC en inverse : c'est bien le mode amplification du cours.` },
        { warn: String.raw`Ne t'arrête pas au calcul de $V_{CE}$. Sans la comparaison avec $V_{CE,sat}$, tu n'as pas montré que le régime est linéaire et tu perds le demi-point.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Ce qui change et ce qui ne change pas`, b: [
        { p: String.raw`Seule $R_C$ change. Or $R_C$ n'apparaît pas dans la maille de base : $I_B = \dfrac{V_{CC} - V_{BE}}{R_B}$ reste égal à $50\ \mu\mathrm{A}$. On reprend la même méthode en deux temps.` },
      ] },
      { t: String.raw`Premier temps : hypothèse du régime linéaire`, b: [
        { f: String.raw`I_C = \beta\,I_B = 5\ \mathrm{mA}`, n: String.raw`Si le transistor était linéaire, rien ne changerait pour $I_C$.` },
        { f: String.raw`R_C\,I_C = 1{,}2 \cdot 10^{3} \times 5 \cdot 10^{-3} = 6\ \mathrm{V} \quad\Longrightarrow\quad V_{CE} = V_{CC} - R_C\,I_C = 5 - 6 = -1\ \mathrm{V}`, n: String.raw`Les puissances de dix se compensent : $10^{3} \times 10^{-3} = 1$.` },
      ] },
      { t: String.raw`Second temps : la vérification échoue`, b: [
        { p: String.raw`La résistance $R_C$ devrait faire chuter $6\ \mathrm{V}$ alors que l'alimentation n'en fournit que $5$. Un $V_{CE}$ négatif est impossible pour ce montage : il est inférieur à $V_{CE,sat}$. L'hypothèse est fausse, le transistor est saturé.` },
        { p: String.raw`Même conclusion avec le test du cours : le collecteur ne peut pas laisser passer plus de $I_{C,sat} = \dfrac{V_{CC} - V_{CE,sat}}{R_C} = 4\ \mathrm{mA}$ (calcul à l'étape suivante), et $\beta\,I_B = 5\ \mathrm{mA}$ dépasse cette valeur.` },
      ] },
      { t: String.raw`On recommence avec le modèle du transistor saturé`, b: [
        { svg: svgSature, cap: String.raw`Modèle en saturation : $V_{BE} = 0{,}7\ \mathrm{V}$ et $V_{CE} = V_{CE,sat} = 0{,}2\ \mathrm{V}$. Il n'y a plus de lien $\beta$ entre $I_B$ et $I_C$.` },
        { f: String.raw`V_{CC} = R_C\,I_C + V_{CE,sat} \quad\Longrightarrow\quad I_C = \frac{V_{CC} - V_{CE,sat}}{R_C}`, n: String.raw`Maille de collecteur.` },
        { f: String.raw`I_C = \frac{5 - 0{,}2}{1{,}2 \cdot 10^{3}} = \frac{4{,}8}{1{,}2} \cdot 10^{-3}\ \mathrm{A} = 4\ \mathrm{mA}`, n: String.raw`À la main : $1{,}2 \times 4 = 4{,}8$.` },
      ] },
      { t: String.raw`Comparer $I_C$ et $\beta\,I_B$`, b: [
        { f: String.raw`I_C = 4\ \mathrm{mA} \lt \beta\,I_B = 100 \times 50\ \mu\mathrm{A} = 5\ \mathrm{mA}` },
        { p: String.raw`L'égalité $I_C = \beta\,I_B$ n'est plus vraie. La base injecte assez de courant pour commander $5\ \mathrm{mA}$, mais le circuit de collecteur ($V_{CC}$ et $R_C$) ne peut en fournir que $4$. Le courant $I_B$, lui, vaut toujours $50\ \mu\mathrm{A}$.` },
        { warn: String.raw`En saturation, $\beta\,I_B$ est un courant que le transistor voudrait faire passer, pas le courant réel. Le courant réel se lit sur la maille de collecteur.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`Le courant de saturation $I_{C,sat}$`, b: [
        { p: String.raw`C'est le plus grand courant de collecteur possible : celui qui circule quand $V_{CE}$ est descendu à $V_{CE,sat}$. On le lit sur la maille de collecteur, sans utiliser $\beta$.` },
        { f: String.raw`I_{C,sat} = \frac{V_{CC} - V_{CE,sat}}{R_C} = \frac{5 - 0{,}2}{480} = \frac{4{,}8}{480} = 0{,}01\ \mathrm{A} = 10\ \mathrm{mA}`, n: String.raw`À la main : $480 = 4{,}8 \times 100$, donc $4{,}8 / 480 = 1/100$.` },
      ] },
      { t: String.raw`Traduire « régime linéaire » en condition sur $I_B$`, b: [
        { p: String.raw`Le transistor reste linéaire tant que le courant demandé $\beta\,I_B$ reste inférieur à ce que le collecteur peut fournir.` },
        { f: String.raw`\beta\,I_B \lt I_{C,sat} \quad\Longleftrightarrow\quad I_B \lt I_{B,sat} = \frac{I_{C,sat}}{\beta} = \frac{10 \cdot 10^{-3}}{100} = 100 \cdot 10^{-6}\ \mathrm{A} = 100\ \mu\mathrm{A}` },
      ] },
      { t: String.raw`Passer de $I_B$ à $R_B$ : attention au sens de l'inégalité`, b: [
        { f: String.raw`\frac{V_{CC} - V_{BE}}{R_B} \lt \frac{I_{C,sat}}{\beta}`, n: String.raw`On remplace $I_B$ par son expression (maille de base).` },
        { f: String.raw`\beta\,(V_{CC} - V_{BE}) \lt R_B\,I_{C,sat} \quad\Longleftrightarrow\quad R_B \gt \frac{\beta\,(V_{CC} - V_{BE})}{I_{C,sat}}`, n: String.raw`On multiplie les deux membres par $R_B$ et par $\beta$, puis on divise par $I_{C,sat}$. Tout est positif, donc le sens ne change pas : $R_B$ se retrouve du grand côté.` },
        { f: String.raw`R_B \gt \frac{100 \times 4{,}3}{10 \cdot 10^{-3}} = \frac{430}{10^{-2}} = 430 \times 100 = 43\,000\ \Omega = 43\ \mathrm{k\Omega}` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { list: [
          String.raw`Sens physique : une grande $R_B$ laisse passer peu de courant de base, donc éloigne de la saturation. L'inégalité $R_B \gt 43\ \mathrm{k\Omega}$ va dans le bon sens.`,
          String.raw`Cohérence avec la question 1 : $R_B = 86\ \mathrm{k\Omega}$ est le double de la limite, et on avait bien $I_B = 50\ \mu\mathrm{A}$, la moitié de $I_{B,sat}$.`,
        ] },
      ] },
    ],
    '0.3': [
      { t: String.raw`D'où vient la droite de charge`, b: [
        { p: String.raw`C'est la maille de collecteur, écrite sans rien supposer sur l'état du transistor. Elle relie $I_C$ et $V_{CE}$ : on la trace donc sur la caractéristique de sortie $I_C = f(V_{CE})$.` },
        { f: String.raw`V_{CC} = R_C\,I_C + V_{CE} \quad\Longrightarrow\quad I_C = \frac{V_{CC} - V_{CE}}{R_C} = -\frac{1}{R_C}\,V_{CE} + \frac{V_{CC}}{R_C}`, n: String.raw`Forme $y = a\,x + b$ avec $y = I_C$, $x = V_{CE}$, pente $a = -1/R_C$ et ordonnée à l'origine $b = V_{CC}/R_C$.` },
      ] },
      { t: String.raw`Les deux points extrêmes pour $R_C = 480\ \Omega$`, b: [
        { list: [
          String.raw`Sur l'axe horizontal, $I_C = 0$ : il n'y a aucune chute dans $R_C$, donc $V_{CE} = V_{CC} = 5\ \mathrm{V}$. C'est le transistor bloqué.`,
          String.raw`Sur l'axe vertical, $V_{CE} = 0$ : toute la tension est aux bornes de $R_C$, donc $I_C = \dfrac{V_{CC}}{R_C} = \dfrac{5}{480}\ \mathrm{A}$.`,
        ] },
        { f: String.raw`\frac{5}{480} = \frac{5}{0{,}48} \cdot 10^{-3} \approx 10{,}4 \cdot 10^{-3}\ \mathrm{A} = 10{,}4\ \mathrm{mA}`, n: String.raw`Aide de l'énoncé : $5 / 0{,}48 \approx 10{,}4$. C'est un peu plus que $I_{C,sat} = 10\ \mathrm{mA}$, car ici on a pris $V_{CE} = 0$ et non $0{,}2\ \mathrm{V}$.` },
      ] },
      { t: String.raw`Tracer et placer $Q_1$ et $Q_2$`, b: [
        { svg: svgCharge, cap: String.raw`Trait plein oblique : droite de charge pour $480\ \Omega$. Tirets obliques : pour $1{,}2\ \mathrm{k\Omega}$. Courbe avec un palier : caractéristique du transistor pour $I_B = 50\ \mu\mathrm{A}$.` },
        { list: [
          String.raw`Le point de polarisation est l'intersection de la droite de charge et de la caractéristique $I_B = 50\ \mu\mathrm{A}$.`,
          String.raw`$Q_1$ ($2{,}6\ \mathrm{V}$ ; $5\ \mathrm{mA}$) : il tombe sur le palier horizontal de la caractéristique, vers le milieu de la droite. Zone linéaire.`,
          String.raw`$Q_2$ ($0{,}2\ \mathrm{V}$ ; $4\ \mathrm{mA}$) : avec $1{,}2\ \mathrm{k\Omega}$ la droite est moins pentue et part de $5 / 1200 \approx 4{,}2\ \mathrm{mA}$. Elle passe sous le palier et coupe la caractéristique dans sa partie montante, collée à l'axe vertical. Zone de saturation.`,
        ] },
      ] },
      { t: String.raw`Contrôle : les points sont bien sur leur droite`, b: [
        { f: String.raw`Q_1 : \frac{5 - 2{,}6}{480} = \frac{2{,}4}{480} = 5\ \mathrm{mA} \qquad Q_2 : \frac{5 - 0{,}2}{1200} = \frac{4{,}8}{1200} = 4\ \mathrm{mA}` },
        { warn: String.raw`Changer $R_C$ change la pente de la droite, pas le point $V_{CE} = V_{CC}$ sur l'axe horizontal : les deux droites pivotent autour de ce point.` },
      ] },
    ],
    /* ================= Exercice 2 : résistance d'émetteur ================= */
    '1.0': [
      { t: String.raw`Ce qu'on cherche et pourquoi la maille de base ne suffit plus seule`, b: [
        { p: String.raw`On veut $I_B$. L'outil est encore la maille de base, mais elle traverse maintenant $R_E$, qui est parcourue par $I_E$ et non par $I_B$. Il y a deux inconnues ($I_B$ et $I_E$) : il faut une seconde relation, la loi des nœuds sur le transistor.` },
        { p: String.raw`Hypothèse donnée par l'énoncé : régime linéaire, donc $V_{BE} = 0{,}7\ \mathrm{V}$ et $I_C = \beta\,I_B$.` },
      ] },
      { t: String.raw`Mise en place : la maille de base passe par $R_E$`, b: [
        { svg: svgMaillesRE, cap: String.raw`En jaune, les trois chutes de tension de la maille de base : $R_B\,I_B$, $V_{BE}$ et $R_E\,I_E$. En blanc, celles de la maille de collecteur.` },
        { f: String.raw`V_{CC} = R_B\,I_B + V_{BE} + R_E\,I_E`, n: String.raw`De $V_{CC}$ à la masse en passant par la base.` },
      ] },
      { t: String.raw`Exprimer $I_E$ avec $I_B$`, b: [
        { f: String.raw`I_E = I_B + I_C = I_B + \beta\,I_B = (\beta + 1)\,I_B`, n: String.raw`Loi des nœuds (le transistor vu comme un gros nœud), puis $I_C = \beta\,I_B$.` },
        { warn: String.raw`L'erreur classique est d'écrire $R_E\,I_B$ dans la maille. $R_E$ est traversée par $I_E$, qui est environ cent fois plus grand que $I_B$.` },
      ] },
      { t: String.raw`Isoler $I_B$`, b: [
        { f: String.raw`V_{CC} = R_B\,I_B + V_{BE} + (\beta + 1)\,R_E\,I_B`, n: String.raw`On remplace $I_E$.` },
        { f: String.raw`V_{CC} - V_{BE} = \big[R_B + (\beta + 1)\,R_E\big]\,I_B`, n: String.raw`On passe $V_{BE}$ à gauche et on factorise $I_B$.` },
        { f: String.raw`I_B = \frac{V_{CC} - V_{BE}}{R_B + (\beta + 1)\,R_E}`, n: String.raw`Vue depuis la base, $R_E$ compte pour $(\beta + 1)\,R_E$.` },
      ] },
      { t: String.raw`Application numérique à la main`, b: [
        { f: String.raw`V_{CC} - V_{BE} = 10 - 0{,}7 = 9{,}3\ \mathrm{V} \qquad (\beta + 1)\,R_E \approx 100 \times 100 = 10 \cdot 10^{3}\ \Omega`, n: String.raw`Approximation autorisée : $\beta + 1 \approx \beta$.` },
        { f: String.raw`I_B \approx \frac{9{,}3}{83 \cdot 10^{3} + 10 \cdot 10^{3}} = \frac{9{,}3}{93 \cdot 10^{3}} = 0{,}1 \cdot 10^{-3}\ \mathrm{A} = 100\ \mu\mathrm{A}`, n: String.raw`$9{,}3 / 93 = 0{,}1$.` },
        { f: String.raw`I_C = \beta\,I_B = 100 \times 100\ \mu\mathrm{A} = 10\ \mathrm{mA} \qquad I_E = I_B + I_C = 10{,}1\ \mathrm{mA} \approx 10\ \mathrm{mA}` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`On remet les valeurs dans la maille : $R_B\,I_B = 83 \cdot 10^{3} \times 100 \cdot 10^{-6} = 8{,}3\ \mathrm{V}$, $V_{BE} = 0{,}7\ \mathrm{V}$, $R_E\,I_E = 100 \times 10 \cdot 10^{-3} = 1\ \mathrm{V}$. La somme fait $10\ \mathrm{V} = V_{CC}$.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Méthode : partir de la masse et remonter`, b: [
        { p: String.raw`Un potentiel se mesure par rapport à la masse ($0\ \mathrm{V}$). On part d'un point de potentiel connu et on ajoute ou retranche la tension de chaque composant traversé. L'émetteur n'est plus à la masse : il en est séparé par $R_E$.` },
      ] },
      { t: String.raw`$V_E$ puis $V_B$, en remontant depuis la masse`, b: [
        { f: String.raw`V_E = R_E\,I_E = 100 \times 10 \cdot 10^{-3} = 1\ \mathrm{V}`, n: String.raw`$I_E$ descend vers la masse dans $R_E$ : le haut de $R_E$ est au-dessus de la masse.` },
        { f: String.raw`V_{BE} = V_B - V_E \quad\Longrightarrow\quad V_B = V_E + V_{BE} = 1 + 0{,}7 = 1{,}7\ \mathrm{V}`, n: String.raw`La base est $0{,}7\ \mathrm{V}$ au-dessus de l'émetteur.` },
      ] },
      { t: String.raw`$V_C$, en descendant depuis $V_{CC}$`, b: [
        { f: String.raw`V_C = V_{CC} - R_C\,I_C = 10 - 400 \times 10 \cdot 10^{-3} = 10 - 4 = 6\ \mathrm{V}`, n: String.raw`$I_C$ descend dans $R_C$ : le collecteur est en dessous de $V_{CC}$ de $R_C\,I_C$.` },
        { svg: svgEchelle, cap: String.raw`Échelle des potentiels du montage (les écarts ne sont pas dessinés à l'échelle). Elle sert aussi aux questions 3 et 4.` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`On retrouve $V_B$ par l'autre côté : $V_B = V_{CC} - R_B\,I_B = 10 - 8{,}3 = 1{,}7\ \mathrm{V}$. Les potentiels sont bien rangés dans l'ordre $V_E \lt V_B \lt V_C \lt V_{CC}$, ce qu'on attend d'un NPN qui amplifie.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`Le critère du cours : l'état des deux jonctions`, b: [
        { p: String.raw`Un NPN a deux jonctions, vues comme deux diodes dont la base est le côté P. Amplification : jonction BE en direct et jonction BC en inverse. Une jonction est en direct si son côté P (la base) est au potentiel le plus haut.` },
      ] },
      { t: String.raw`Calculer les deux tensions de jonction`, b: [
        { f: String.raw`V_{BE} = V_B - V_E = 1{,}7 - 1 = 0{,}7\ \mathrm{V} \gt 0`, n: String.raw`Base au-dessus de l'émetteur : jonction BE en direct.` },
        { f: String.raw`V_{BC} = V_B - V_C = 1{,}7 - 6 = -4{,}3\ \mathrm{V} \lt 0`, n: String.raw`Base en dessous du collecteur : jonction BC en inverse.` },
        { warn: String.raw`On compare des différences de potentiel, jamais un potentiel seul. Ici $V_B = 1{,}7\ \mathrm{V}$ ne dit rien tant qu'on ne lui retranche pas $V_E$ ou $V_C$.` },
      ] },
      { t: String.raw`Conclure, et recouper avec $V_{CE}$`, b: [
        { p: String.raw`BE en direct, BC en inverse : le transistor est en amplification, l'hypothèse de l'énoncé est validée.` },
        { f: String.raw`V_{CE} = V_C - V_E = 6 - 1 = 5\ \mathrm{V} \gt V_{CE,sat}`, n: String.raw`Même conclusion avec le test habituel. Sur l'échelle des potentiels de la question 2, c'est l'écart entre $V_C$ et $V_E$.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`Ce qui bouge quand $R_C$ augmente`, b: [
        { p: String.raw`$R_C$ n'est pas dans la maille de base. Tant que le transistor reste linéaire, $I_B = 100\ \mu\mathrm{A}$, $I_C = 10\ \mathrm{mA}$ et $V_E = 1\ \mathrm{V}$ ne changent pas.` },
        { p: String.raw`Seul $V_C = V_{CC} - R_C\,I_C$ descend. Sur l'échelle des potentiels de la question 2, le niveau $V_C$ se rapproche du niveau $V_E$. La limite est atteinte quand l'écart $V_{CE}$ tombe à $V_{CE,sat}$.` },
      ] },
      { t: String.raw`Écrire la condition du régime linéaire sur la maille de sortie`, b: [
        { f: String.raw`V_{CC} = R_C\,I_C + V_{CE} + R_E\,I_E \quad\Longrightarrow\quad V_{CE} = V_{CC} - R_C\,I_C - R_E\,I_E`, n: String.raw`Maille de collecteur : de $V_{CC}$ à la masse par $R_C$, le transistor et $R_E$.` },
        { f: String.raw`V_{CC} - R_C\,I_C - R_E\,I_E \gt V_{CE,sat}`, n: String.raw`Condition du régime linéaire.` },
        { warn: String.raw`Avec une résistance d'émetteur, $V_{CE}$ n'est pas $V_C$ : il faut retrancher $V_E = R_E\,I_E$.` },
      ] },
      { t: String.raw`Isoler $R_C$`, b: [
        { f: String.raw`R_C\,I_C \lt V_{CC} - R_E\,I_E - V_{CE,sat}`, n: String.raw`On passe $R_C\,I_C$ à droite et $V_{CE,sat}$ à gauche, puis on lit l'inégalité dans l'autre sens.` },
        { f: String.raw`R_C \lt \frac{V_{CC} - R_E\,I_E - V_{CE,sat}}{I_C}`, n: String.raw`On divise par $I_C$, positif : le sens est conservé.` },
      ] },
      { t: String.raw`Application numérique et contrôle`, b: [
        { f: String.raw`R_C \lt \frac{10 - 1 - 0{,}2}{10 \cdot 10^{-3}} = \frac{8{,}8}{10^{-2}} = 8{,}8 \times 100 = 880\ \Omega` },
        { p: String.raw`Contrôle : avec $R_C = 880\ \Omega$, la chute vaut $880 \times 10\ \mathrm{mA} = 8{,}8\ \mathrm{V}$, donc $V_C = 1{,}2\ \mathrm{V}$ et $V_{CE} = 1{,}2 - 1 = 0{,}2\ \mathrm{V}$ : on est pile à la limite. La valeur actuelle, $400\ \Omega$, est bien en dessous.` },
      ] },
    ],
    /* ================= Exercice 3 : polarisation par pont ================= */
    '2.0': [
      { t: String.raw`L'idée : remplacer le pont par un générateur de Thévenin`, b: [
        { p: String.raw`Vu de la base, le bloc ($V_{CC}$, $R_1$, $R_2$) est un dipôle linéaire entre la base B et la masse. Le théorème de Thévenin dit qu'il équivaut à une source $V_{Th}$ en série avec une résistance $R_{Th}$. Pour les trouver, on débranche la base.` },
        { svg: svgThevenin, cap: String.raw`À gauche, le pont avec la base débranchée. À droite, son équivalent de Thévenin vu entre B et la masse.` },
      ] },
      { t: String.raw`$V_{Th}$ : la tension à vide`, b: [
        { p: String.raw`Base débranchée, aucun courant ne sort par B : $R_1$ et $R_2$ sont en série et parcourues par le même courant. $V_{Th}$ est la tension aux bornes de $R_2$ : c'est un pont diviseur.` },
        { f: String.raw`V_{Th} = V_{CC}\,\frac{R_2}{R_1 + R_2} = 6 \times \frac{5}{20 + 5} = 6 \times \frac{5}{25} = 6 \times 0{,}2 = 1{,}2\ \mathrm{V}`, n: String.raw`Les $\mathrm{k\Omega}$ se simplifient dans le rapport.` },
      ] },
      { t: String.raw`$R_{Th}$ : la résistance vue de B, source éteinte`, b: [
        { p: String.raw`On éteint $V_{CC}$ : une source de tension éteinte est un fil. Le haut de $R_1$ se retrouve alors à la masse. Depuis B, on voit $R_1$ vers la masse d'un côté et $R_2$ vers la masse de l'autre : elles sont en parallèle.` },
        { f: String.raw`R_{Th} = \frac{R_1\,R_2}{R_1 + R_2} = \frac{20 \times 5}{25} = \frac{100}{25} = 4\ \mathrm{k\Omega}` },
        { warn: String.raw`$R_1$ et $R_2$ sont en série pour le calcul de $V_{Th}$, mais en parallèle pour $R_{Th}$. Ce n'est pas le même circuit : dans le second, la source est éteinte et on regarde depuis B.` },
      ] },
      { t: String.raw`Conclure : on retrouve le montage à deux sources`, b: [
        { p: String.raw`La base est attaquée par $V_{Th} = 1{,}2\ \mathrm{V}$ à travers $R_{Th} = 4\ \mathrm{k\Omega}$, et le collecteur par $V_{CC}$ à travers $R_C$. C'est le montage de base du cours, avec $V_{Th}$ dans le rôle de $V_{BB}$ et $R_{Th}$ dans le rôle de $R_B$.` },
        { p: String.raw`Contrôle : $R_{Th}$ est plus petite que la plus petite des deux résistances ($4 \lt 5\ \mathrm{k\Omega}$) et $V_{Th}$ est inférieure à $V_{CC}$.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Une droite par maille`, b: [
        { svg: svgPontEq, cap: String.raw`Le montage après Thévenin. En jaune les tensions de la maille de base, en blanc celles de la maille de collecteur.` },
        { p: String.raw`Chaque maille relie un courant et une tension du transistor, sans rien supposer sur son état. Tracée dans le bon plan, c'est une droite.` },
      ] },
      { t: String.raw`Droite d'attaque statique : la maille de base`, b: [
        { f: String.raw`V_{Th} = R_{Th}\,I_B + V_{BE} \quad\Longrightarrow\quad I_B = \frac{V_{Th} - V_{BE}}{R_{Th}} = -\frac{1}{R_{Th}}\,V_{BE} + \frac{V_{Th}}{R_{Th}}`, n: String.raw`Ici $y = I_B$ et $x = V_{BE}$ : elle se trace sur la caractéristique d'entrée $I_B = f(V_{BE})$.` },
        { list: [
          String.raw`Axe vertical, $V_{BE} = 0$ : $I_B = \dfrac{V_{Th}}{R_{Th}} = \dfrac{1{,}2}{4 \cdot 10^{3}} = 0{,}3 \cdot 10^{-3}\ \mathrm{A} = 300\ \mu\mathrm{A}$.`,
          String.raw`Axe horizontal, $I_B = 0$ : $V_{BE} = V_{Th} = 1{,}2\ \mathrm{V}$.`,
        ] },
      ] },
      { t: String.raw`Droite de charge statique : la maille de collecteur`, b: [
        { f: String.raw`V_{CC} = R_C\,I_C + V_{CE} \quad\Longrightarrow\quad I_C = -\frac{1}{R_C}\,V_{CE} + \frac{V_{CC}}{R_C}`, n: String.raw`Ici $y = I_C$ et $x = V_{CE}$ : elle se trace sur la caractéristique de sortie $I_C = f(V_{CE})$.` },
        { list: [
          String.raw`Axe vertical, $V_{CE} = 0$ : $I_C = \dfrac{V_{CC}}{R_C} = \dfrac{6}{240} = \dfrac{1}{40} = 0{,}025\ \mathrm{A} = 25\ \mathrm{mA}$.`,
          String.raw`Axe horizontal, $I_C = 0$ : $V_{CE} = V_{CC} = 6\ \mathrm{V}$.`,
        ] },
      ] },
      { t: String.raw`Le tracé`, b: [
        { svg: svgDroites, cap: String.raw`À gauche, droite d'attaque dans le plan d'entrée. À droite, droite de charge dans le plan de sortie. Le point $Q$ est celui de la question 3.` },
        { warn: String.raw`Les deux droites descendent (pente négative) et se construisent de la même façon : un point sur chaque axe. Ne les mets pas dans le même plan, elles n'ont ni les mêmes axes ni les mêmes échelles.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Méthode : hypothèse linéaire, deux mailles, vérification`, b: [
        { p: String.raw`Même démarche qu'à l'exercice 1, sur le montage équivalent (schéma de la question 2). Hypothèse : régime linéaire, donc $V_{BE} = 0{,}7\ \mathrm{V}$ et $I_C = \beta\,I_B$.` },
      ] },
      { t: String.raw`Premier temps : $I_B$, $I_C$ puis $V_{CE}$`, b: [
        { f: String.raw`I_B = \frac{V_{Th} - V_{BE}}{R_{Th}} = \frac{1{,}2 - 0{,}7}{4 \cdot 10^{3}} = \frac{0{,}5}{4} \cdot 10^{-3} = 0{,}125 \cdot 10^{-3}\ \mathrm{A} = 125\ \mu\mathrm{A}`, n: String.raw`Maille de base (droite d'attaque avec $V_{BE} = 0{,}7\ \mathrm{V}$).` },
        { f: String.raw`I_C = \beta\,I_B = 100 \times 125\ \mu\mathrm{A} = 12\,500\ \mu\mathrm{A} = 12{,}5\ \mathrm{mA}` },
        { f: String.raw`R_C\,I_C = 240 \times 12{,}5 \cdot 10^{-3} = 3000 \cdot 10^{-3} = 3\ \mathrm{V} \quad\Longrightarrow\quad V_{CE} = V_{CC} - R_C\,I_C = 6 - 3 = 3\ \mathrm{V}`, n: String.raw`À la main : $240 \times 12{,}5 = 240 \times 100 / 8 = 3000$.` },
      ] },
      { t: String.raw`Second temps : vérifier le régime`, b: [
        { p: String.raw`$V_{CE} = 3\ \mathrm{V} \gt V_{CE,sat} = 0{,}2\ \mathrm{V}$ : l'hypothèse est cohérente, le transistor est en régime linéaire. Le point est au milieu de la droite de charge (la moitié de $6\ \mathrm{V}$, la moitié de $25\ \mathrm{mA}$).` },
      ] },
      { t: String.raw`La jonction base-collecteur`, b: [
        { p: String.raw`L'émetteur est à la masse, donc les potentiels se lisent directement : $V_B = V_{BE} = 0{,}7\ \mathrm{V}$ et $V_C = V_{CE} = 3\ \mathrm{V}$.` },
        { f: String.raw`V_{BC} = V_B - V_C = 0{,}7 - 3 = -2{,}3\ \mathrm{V} \lt 0`, n: String.raw`Base en dessous du collecteur : la jonction BC est en inverse.` },
        { warn: String.raw`Le potentiel de base n'est pas $V_{Th} = 1{,}2\ \mathrm{V}$. Dès que la base est rebranchée, elle consomme $I_B$ et $R_{Th}$ fait chuter $4 \cdot 10^{3} \times 125 \cdot 10^{-6} = 0{,}5\ \mathrm{V}$.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`Changement de point de vue : on ne connaît plus le transistor`, b: [
        { p: String.raw`On n'a ni $\beta$ ni $V_{BE}$ : interdit d'écrire $V_{BE} = 0{,}7\ \mathrm{V}$ ou $I_C = 100\,I_B$. En revanche le circuit autour n'a pas changé : les deux droites de la question 2 restent vraies, et le point de fonctionnement est sur les deux à la fois.` },
        { list: [
          String.raw`$I_B$ mesuré, reporté sur la droite d'attaque, donne $V_{BE}$.`,
          String.raw`$V_{CE}$ mesuré, reporté sur la droite de charge, donne $I_C$.`,
        ] },
      ] },
      { t: String.raw`$V_{BE}$ par la droite d'attaque`, b: [
        { f: String.raw`V_{Th} = R_{Th}\,I_B + V_{BE} \quad\Longrightarrow\quad V_{BE} = V_{Th} - R_{Th}\,I_B` },
        { f: String.raw`R_{Th}\,I_B = 4 \cdot 10^{3} \times 150 \cdot 10^{-6} = 600 \cdot 10^{-3} = 0{,}6\ \mathrm{V} \quad\Longrightarrow\quad V_{BE} = 1{,}2 - 0{,}6 = 0{,}6\ \mathrm{V}` },
      ] },
      { t: String.raw`$I_C$ par la droite de charge`, b: [
        { f: String.raw`I_C = \frac{V_{CC} - V_{CE}}{R_C} = \frac{6 - 1{,}5}{240} = \frac{4{,}5}{240} = 18{,}75 \cdot 10^{-3}\ \mathrm{A} = 18{,}75\ \mathrm{mA}`, n: String.raw`Aide de l'énoncé. Sinon : $4{,}5 / 240 = 0{,}45 / 24 = 0{,}15 / 8 = 0{,}01875$.` },
      ] },
      { t: String.raw`Les gains $\beta$ et $\alpha$`, b: [
        { f: String.raw`\beta = \frac{I_C}{I_B} = \frac{18{,}75\ \mathrm{mA}}{0{,}15\ \mathrm{mA}} = \frac{1875}{15} = 125`, n: String.raw`Mets les deux courants dans la même unité : $150\ \mu\mathrm{A} = 0{,}15\ \mathrm{mA}$. Puis $15 \times 125 = 1875$.` },
        { f: String.raw`\alpha = \frac{I_C}{I_E} = \frac{I_C}{I_B + I_C} = \frac{\beta\,I_B}{(\beta + 1)\,I_B} = \frac{\beta}{\beta + 1} = \frac{125}{126} \approx 0{,}992`, n: String.raw`Définition du cours, puis loi des nœuds $I_E = I_B + I_C$. Aide de l'énoncé pour la division.` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { list: [
          String.raw`$V_{CE} = 1{,}5\ \mathrm{V} \gt V_{CE,sat}$ : le transistor est en régime linéaire, donc $\beta = I_C / I_B$ a bien un sens. En saturation, ce rapport ne serait pas le gain.`,
          String.raw`$\alpha$ est un peu inférieur à $1$, comme toujours. Vérification directe : $I_E = 18{,}75 + 0{,}15 = 18{,}9\ \mathrm{mA}$ et $18{,}75 / 18{,}9 \approx 0{,}992$.`,
          String.raw`$V_{BE} = 0{,}6\ \mathrm{V}$ reste une valeur réaliste pour une jonction au silicium passante.`,
        ] },
      ] },
    ],
    /* ================= Exercice 4 : commutation, LED ================= */
    '3.0': [
      { t: String.raw`Pourquoi pas de branchement direct : comparer les courants`, b: [
        { p: String.raw`La LED a besoin de $I_d = 20\ \mathrm{mA}$. La sortie logique ne peut pas fournir plus de $I_{OH,max} = 1\ \mathrm{mA}$ : il en faudrait vingt fois plus. Branchée en direct, la LED serait à peine alimentée ou la sortie serait surchargée.` },
        { p: String.raw`Le transistor sert d'interrupteur commandé. La sortie logique ne fournit que le petit courant de base, et c'est l'alimentation $V_{CC}$ qui fournit les $20\ \mathrm{mA}$ par le collecteur.` },
      ] },
      { t: String.raw`Mise en place : la maille de collecteur, transistor saturé`, b: [
        { p: String.raw`En commutation, « allumé » veut dire transistor saturé : $V_{CE} = V_{CE,sat} = 0{,}2\ \mathrm{V}$. La LED passante garde $V_d = 2\ \mathrm{V}$ à ses bornes (résistance interne négligée). $R_C$, la LED et le transistor sont en série : le même courant $I_C = I_d$ les traverse.` },
        { svg: svgLedMaille, cap: String.raw`Les $5\ \mathrm{V}$ de l'alimentation se répartissent entre $R_C$, la LED et le transistor saturé.` },
      ] },
      { t: String.raw`Écrire la maille et isoler $R_C$`, b: [
        { f: String.raw`V_{CC} = R_C\,I_d + V_d + V_{CE,sat}`, n: String.raw`De $V_{CC}$ à la masse.` },
        { f: String.raw`R_C\,I_d = V_{CC} - V_d - V_{CE,sat} = 5 - 2 - 0{,}2 = 2{,}8\ \mathrm{V}`, n: String.raw`$R_C$ doit absorber ce qui reste une fois servis la LED et le transistor.` },
        { f: String.raw`R_C = \frac{2{,}8}{20 \cdot 10^{-3}} = \frac{2{,}8}{2} \cdot 10^{2} = 1{,}4 \times 100 = 140\ \Omega` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`$140 \times 20 \cdot 10^{-3} = 2{,}8\ \mathrm{V}$, et $2{,}8 + 2 + 0{,}2 = 5\ \mathrm{V}$ : le compte est bon.` },
        { warn: String.raw`N'oublie ni $V_d$ ni $V_{CE,sat}$ dans la maille. En oubliant la LED on trouverait $240\ \Omega$, et le courant réel serait trop faible.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`La condition de saturation`, b: [
        { p: String.raw`Le transistor sature quand le courant que la base permet, $\beta\,I_B$, atteint ou dépasse le courant que le circuit de collecteur laisse passer, $I_{C,sat}$. Ici $R_C$ a été calculée pour que $I_{C,sat} = I_d = 20\ \mathrm{mA}$.` },
        { f: String.raw`\beta\,I_B \ge I_{C,sat} \quad\Longleftrightarrow\quad I_B \ge I_{B,min} = \frac{I_{C,sat}}{\beta} = \frac{20 \cdot 10^{-3}}{100} = 0{,}2 \cdot 10^{-3}\ \mathrm{A} = 200\ \mu\mathrm{A}` },
      ] },
      { t: String.raw`La maille de base à l'état haut`, b: [
        { p: String.raw`À l'état haut, la sortie logique joue le rôle de la source de base : $V_{OH} = 3{,}3\ \mathrm{V}$. L'émetteur est à la masse et la jonction BE passante vaut $0{,}7\ \mathrm{V}$.` },
        { f: String.raw`V_{OH} = R_B\,I_B + V_{BE} \quad\Longrightarrow\quad I_B = \frac{V_{OH} - V_{BE}}{R_B}` },
      ] },
      { t: String.raw`De $I_{B,min}$ à $R_{B,max}$`, b: [
        { f: String.raw`\frac{V_{OH} - V_{BE}}{R_B} \ge I_{B,min} \quad\Longleftrightarrow\quad R_B \le \frac{V_{OH} - V_{BE}}{I_{B,min}}`, n: String.raw`Un courant minimal donne une résistance maximale : plus $R_B$ est grande, moins il passe de courant.` },
        { f: String.raw`R_{B,max} = \frac{3{,}3 - 0{,}7}{200 \cdot 10^{-6}} = \frac{2{,}6}{2 \cdot 10^{-4}} = 1{,}3 \cdot 10^{4}\ \Omega = 13\ \mathrm{k\Omega}` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`$13 \cdot 10^{3} \times 200 \cdot 10^{-6} = 2{,}6\ \mathrm{V}$, et $2{,}6 + 0{,}7 = 3{,}3\ \mathrm{V}$. De plus $200\ \mu\mathrm{A}$ est bien inférieur à $1\ \mathrm{mA}$ : la sortie logique peut fournir ce courant.` },
        { warn: String.raw`La source de la maille de base est $V_{OH} = 3{,}3\ \mathrm{V}$, pas $V_{CC} = 5\ \mathrm{V}$.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`État haut, premier temps : le courant de base réel`, b: [
        { f: String.raw`I_B = \frac{V_{OH} - V_{BE}}{R_B} = \frac{2{,}6}{10 \cdot 10^{3}} = 0{,}26 \cdot 10^{-3}\ \mathrm{A} = 260\ \mu\mathrm{A}`, n: String.raw`Maille de base avec $R_B = 10\ \mathrm{k\Omega}$.` },
        { f: String.raw`\beta\,I_B = 100 \times 260\ \mu\mathrm{A} = 26\ \mathrm{mA}`, n: String.raw`Courant que le transistor laisserait passer s'il était linéaire.` },
      ] },
      { t: String.raw`État haut, second temps : le test de saturation`, b: [
        { f: String.raw`\beta\,I_B = 26\ \mathrm{mA} \gt I_{C,sat} = 20\ \mathrm{mA}` },
        { p: String.raw`Le circuit de collecteur ne peut pas fournir $26\ \mathrm{mA}$ : le transistor est saturé. Donc $V_{CE} = 0{,}2\ \mathrm{V}$ et $I_C$ reste bloqué à $I_{C,sat} = 20\ \mathrm{mA}$, exactement le courant nominal de la LED.` },
        { p: String.raw`Autre lecture : $I_B = 260\ \mu\mathrm{A}$ dépasse $I_{B,min} = 200\ \mu\mathrm{A}$, ou encore $R_B = 10\ \mathrm{k\Omega}$ est inférieure à $R_{B,max} = 13\ \mathrm{k\Omega}$. Les trois tests disent la même chose.` },
      ] },
      { t: String.raw`La sortie logique tient-elle ?`, b: [
        { p: String.raw`Elle ne fournit que le courant de base : $260\ \mu\mathrm{A} = 0{,}26\ \mathrm{mA} \lt I_{OH,max} = 1\ \mathrm{mA}$. Elle n'est pas surchargée.` },
      ] },
      { t: String.raw`État bas : le transistor est bloqué`, b: [
        { p: String.raw`La commande vaut $0\ \mathrm{V}$. Il n'y a aucune source dans la maille de base, donc $V_{BE}$ ne peut pas atteindre $0{,}7\ \mathrm{V}$ : la jonction BE est bloquée et $I_B = 0$. Alors $I_C = 0$ : plus de courant dans la LED, elle est éteinte.` },
        { svg: svgEtats, cap: String.raw`Le transistor vu comme un interrupteur entre collecteur et émetteur : fermé à l'état haut, ouvert à l'état bas.` },
      ] },
      { t: String.raw`Pourquoi prendre $R_B$ sous la valeur limite`, b: [
        { p: String.raw`Avec $R_B = 13\ \mathrm{k\Omega}$ pile, la saturation ne tient que si $\beta$ vaut exactement $100$. Avec $10\ \mathrm{k\Omega}$, il suffit que $\beta \ge \dfrac{I_{C,sat}}{I_B} = \dfrac{20}{0{,}26} \approx 77$ : on a une marge si $\beta$ est plus faible que prévu.` },
      ] },
    ],
    /* ================= Exercice 5 : Zener et transistor ================= */
    '4.0': [
      { t: String.raw`Méthode : lire le montage potentiel après potentiel`, b: [
        { p: String.raw`Pas d'hypothèse à faire sur la Zener : l'énoncé dit qu'elle est passante et idéale. Elle se comporte comme une source de tension $V_Z$. On part de ce potentiel imposé et on avance de proche en proche.` },
        { svg: svgBallast, cap: String.raw`Le montage avec, en jaune, les trois potentiels trouvés dans cet exercice.` },
      ] },
      { t: String.raw`$V_B$ : imposé par la Zener`, b: [
        { p: String.raw`La Zener est entre la base et la masse, cathode côté base. Passante en inverse avec $r_Z = 0$, elle garde $V_Z$ à ses bornes quel que soit son courant.` },
        { f: String.raw`V_B = V_Z = 4{,}7\ \mathrm{V}` },
      ] },
      { t: String.raw`$I_{R1}$ : loi d'Ohm aux bornes de $R_1$`, b: [
        { p: String.raw`$R_1$ est entre $V_{CC}$ (en haut) et la base (en bas). Ses deux potentiels sont connus.` },
        { f: String.raw`I_{R1} = \frac{V_{CC} - V_B}{R_1} = \frac{9 - 4{,}7}{430} = \frac{4{,}3}{430} = 0{,}01\ \mathrm{A} = 10\ \mathrm{mA}`, n: String.raw`$430 = 4{,}3 \times 100$, donc $4{,}3 / 430 = 1/100$.` },
      ] },
      { t: String.raw`$V_E$ : une chute de jonction sous la base`, b: [
        { p: String.raw`Le transistor conduit (il alimente la charge), donc $V_{BE} = 0{,}7\ \mathrm{V}$.` },
        { f: String.raw`V_{BE} = V_B - V_E \quad\Longrightarrow\quad V_E = V_B - V_{BE} = 4{,}7 - 0{,}7 = 4\ \mathrm{V}` },
        { warn: String.raw`$I_{R1}$ n'est pas le courant de la Zener : au nœud B, il se partage entre la Zener et la base (question 3).` },
      ] },
    ],
    '4.1': [
      { t: String.raw`$I_L$ : loi d'Ohm sur la charge`, b: [
        { p: String.raw`$R_L$ est entre l'émetteur ($V_E = 4\ \mathrm{V}$) et la masse. Elle est en série avec l'émetteur : le courant de charge est le courant d'émetteur.` },
        { f: String.raw`I_L = I_E = \frac{V_E}{R_L} = \frac{4}{200} = 0{,}02\ \mathrm{A} = 20\ \mathrm{mA}` },
      ] },
      { t: String.raw`$V_{CE}$ : différence de deux potentiels connus`, b: [
        { p: String.raw`Le collecteur est relié directement à l'alimentation, sans résistance : $V_C = V_{CC} = 9\ \mathrm{V}$.` },
        { f: String.raw`V_{CE} = V_C - V_E = 9 - 4 = 5\ \mathrm{V}` },
      ] },
      { t: String.raw`Le régime : vérifier ce qu'on a supposé`, b: [
        { p: String.raw`On a utilisé $V_{BE} = 0{,}7\ \mathrm{V}$, donc supposé le transistor passant. On vérifie maintenant qu'il n'est pas saturé.` },
        { list: [
          String.raw`$V_{CE} = 5\ \mathrm{V} \gt V_{CE,sat} = 0{,}2\ \mathrm{V}$.`,
          String.raw`Jonction BE en direct ($V_{BE} = 0{,}7\ \mathrm{V}$), jonction BC en inverse : $V_{BC} = V_B - V_C = 4{,}7 - 9 = -4{,}3\ \mathrm{V} \lt 0$.`,
        ] },
        { p: String.raw`Le transistor est en régime linéaire. Ici ce n'est pas $R_C$ qui fixe $V_{CE}$ (il n'y en a pas) : ce sont les potentiels $V_{CC}$ et $V_E$.` },
      ] },
    ],
    '4.2': [
      { t: String.raw`$I_B$ à partir de $I_E$`, b: [
        { p: String.raw`Dans ce montage on connaît d'abord $I_E$ (fixé par la charge), et on en déduit $I_B$. Le régime est linéaire, donc $I_E = (\beta + 1)\,I_B$.` },
        { f: String.raw`I_B = \frac{I_E}{\beta + 1} \approx \frac{I_E}{\beta} = \frac{20\ \mathrm{mA}}{100} = 0{,}2\ \mathrm{mA}`, n: String.raw`Approximation autorisée par l'énoncé : $\beta + 1 \approx \beta$.` },
      ] },
      { t: String.raw`$I_Z$ : loi des nœuds à la base`, b: [
        { p: String.raw`Au nœud B, le courant $I_{R1}$ arrive par $R_1$ et repart en deux branches : la Zener et la base.` },
        { f: String.raw`I_{R1} = I_Z + I_B \quad\Longrightarrow\quad I_Z = I_{R1} - I_B = 10 - 0{,}2 = 9{,}8\ \mathrm{mA}` },
        { svg: svgNoeud, cap: String.raw`Le nœud B pour les deux valeurs de la charge : $I_{R1}$ ne change pas, la base prend sa part et la Zener garde le reste.` },
      ] },
      { t: String.raw`Avec $R_L = 100\ \Omega$ : refaire la chaîne`, b: [
        { list: [
          String.raw`$V_B = V_Z = 4{,}7\ \mathrm{V}$ et $V_E = V_Z - V_{BE} = 4\ \mathrm{V}$ : aucune de ces deux expressions ne contient $R_L$. La tension aux bornes de la charge ne change pas.`,
          String.raw`$I_L = \dfrac{V_E}{R_L} = \dfrac{4}{100} = 40\ \mathrm{mA}$ : le courant double.`,
          String.raw`$I_B \approx \dfrac{40}{100} = 0{,}4\ \mathrm{mA}$, puis $I_Z = 10 - 0{,}4 = 9{,}6\ \mathrm{mA}$.`,
        ] },
        { p: String.raw`$I_Z$ reste positif et presque inchangé : la Zener est toujours passante, elle régule toujours. Et $V_{CE} = 9 - 4 = 5\ \mathrm{V}$ : le transistor reste linéaire.` },
      ] },
      { t: String.raw`L'intérêt du transistor`, b: [
        { p: String.raw`Avec une Zener seule et la même $R_1$, la charge serait branchée au nœud B. Elle prendrait son courant sur les $10\ \mathrm{mA}$ de $R_1$ : au-delà, il ne reste rien pour la Zener, qui se bloque et ne régule plus.` },
        { p: String.raw`Avec le transistor, le nœud B ne fournit que $I_B$, environ $\beta$ fois plus petit que $I_L$. Le courant de charge vient directement de $V_{CC}$ par le collecteur. Le montage peut donc débiter environ $\beta$ fois plus avant que la Zener manque de courant.` },
        { warn: String.raw`Le prix à payer : la tension régulée est $V_Z - V_{BE} = 4\ \mathrm{V}$, pas $V_Z$.` },
      ] },
    ],
  },
};

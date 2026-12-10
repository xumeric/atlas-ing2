// Détail pas à pas du DS blanc d'électronique TD6 (transistor bipolaire en régime dynamique).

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
const CH = (x, y) => P(x - 4, y - 11, x - 4, y + 11) + P(x + 4, y - 11, x + 4, y + 11);
const CV = (x, y) => P(x - 11, y - 4, x + 11, y - 4) + P(x - 11, y + 4, x + 11, y + 4);
const HEAD = (x, y, dx, dy, s = 8, col = 'currentColor') => {
  const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, bx = x - ux * s, by = y - uy * s, k = s * 0.42, f = (v) => +v.toFixed(1);
  return `<path d="M${f(x)} ${f(y)}L${f(bx - uy * k)} ${f(by + ux * k)}L${f(bx + uy * k)} ${f(by - ux * k)}Z" fill="${col}" stroke="${col}"/>`;
};
// Flèche de courant posée sur un fil, au point (x, y), dans la direction d ('r', 'l', 'u', 'd').
const CUR = (x, y, d) => { const v = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] }[d]; return HEAD(x + v[0] * 5, y + v[1] * 5, v[0], v[1], 10, ACC); };
// Source de tension (cercle) : continue (+ en haut, - en bas) ou alternative (sinusoïde).
const SRC = (x, y, ac) => `<circle cx="${x}" cy="${y}" r="15"/>` + (ac
  ? `<path d="M${x - 9} ${y}q4.5 -10 9 0t9 0"/>`
  : P(x - 4, y - 7, x + 4, y - 7) + P(x, y - 11, x, y - 3) + P(x - 4, y + 7, x + 4, y + 7));
// Transistor NPN : (x, y) = milieu du trait de base. Bornes : B (x - 20, y), C (x + 20, y - 30), E (x + 20, y + 30).
const NPN = (x, y) => P(x - 20, y, x, y) + P(x, y - 14, x, y + 14) + P(x, y - 6, x + 20, y - 20, x + 20, y - 30)
  + P(x, y + 6, x + 20, y + 20, x + 20, y + 30) + HEAD(x + 19, y + 19.3, 20, 14, 9);
// Source de courant commandée (losange, flèche vers le bas). Bornes en y - 18 et y + 18.
const SCC = (x, y) => `<path d="M${x} ${y - 18}L${x + 16} ${y}L${x} ${y + 18}L${x - 16} ${y}Z"/>` + P(x, y - 9, x, y + 4) + HEAD(x, y + 11, 0, 1, 7);
// Source de tension commandée (losange, + en haut). Bornes en y - 22 et y + 22.
const SVC = (x, y) => `<path d="M${x} ${y - 22}L${x + 22} ${y}L${x} ${y + 22}L${x - 22} ${y}Z"/>` + P(x - 4, y - 8, x + 4, y - 8) + P(x, y - 12, x, y - 4) + P(x - 4, y + 9, x + 4, y + 9);
const SVG = (vb, s, t) => `<svg viewBox="${vb}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.join('')}</g><g fill="currentColor" stroke="none" font-size="13">${t.join('')}</g></svg>`;

/* ---------- Exercice 1 : condensateurs ---------- */
const svgCondo = SVG('0 0 540 150', [
  P(170, 45, 206, 45), CH(210, 45), P(214, 45, 250, 45), P(268, 45, 296, 45), HEAD(304, 45, 1, 0),
  P(325, 45, 352, 45), TERM(355, 45), TERM(385, 45), P(388, 45, 415, 45),
  P(170, 110, 206, 110), CH(210, 110), P(214, 110, 250, 110), P(268, 110, 296, 110), HEAD(304, 110, 1, 0),
  PC(ACC, null, 325, 110, 415, 110),
], [
  T(10, 49, 'En continu (~f~ = 0)'), T(210, 24, '~C~', 'middle'), T(430, 49, 'circuit ouvert'),
  T(10, 114, 'En alternatif (1 kHz)'), T(430, 114, 'fil (10 Ω)', 'start', ACC),
]);
const svgMailleCouplage = SVG('-100 0 520 192', [
  P(70, 165, 70, 50, 120, 50), RH(140, 50), P(160, 50, 216, 50), CH(220, 50), P(224, 50, 290, 50, 290, 85), RV(290, 105), P(290, 125, 290, 165, 70, 165),
  PC(ACC, '5 4', 180, 82, 250, 82, 250, 140, 110, 140, 110, 82, 168, 82), HEAD(178, 82, 1, 0, 9, ACC),
], [
  T(58, 104, 'source', 'end'), T(58, 121, 'éteinte : fil', 'end'), T(140, 33, 'R_{g} = 1 kΩ', 'middle'), T(220, 28, '~C~', 'middle'), T(303, 109, '~R~ = 7 kΩ'),
  T(180, 108, 'une seule maille :', 'middle', ACC), T(180, 126, 'R_{g} + ~R~ = 8 kΩ', 'middle', ACC),
]);
const svgVuDecouplage = SVG('-100 0 540 192', [
  P(70, 165, 70, 50, 120, 50), RH(140, 50), P(160, 50, 320, 50, 320, 101), CV(320, 105), P(320, 109, 320, 165), DOT(240, 50), P(240, 50, 240, 85), RV(240, 105), P(240, 125, 240, 165),
  P(70, 165, 320, 165), DOT(240, 165), P(195, 165, 195, 172), GND(195, 172), CUR(205, 50, 'l'), CUR(240, 62, 'd'),
], [
  T(58, 104, 'source', 'end'), T(58, 121, 'éteinte : fil', 'end'), T(140, 33, 'R_{1} = 2 kΩ', 'middle'), T(240, 38, 'A', 'middle'), T(227, 109, 'R_{2} = 2 kΩ', 'end'), T(338, 109, '~C~'),
  T(338, 60, 'deux chemins de A', 'start', ACC), T(338, 77, 'vers la masse', 'start', ACC),
]);

/* ---------- Exercice 2 : émetteur commun polarisé par la base ---------- */
const svgStatique1 = SVG('25 0 470 237', [
  P(175, 36, 340, 36), TERM(343, 36), P(290, 36, 290, 58), RV(290, 78), P(290, 98, 290, 120), NPN(270, 150),
  P(175, 36, 175, 70), RV(175, 90), P(175, 110, 175, 150, 250, 150), P(290, 180, 290, 215), GND(290, 215),
  CUR(212, 150, 'r'), CUR(290, 106, 'd'), CUR(290, 192, 'd'),
], [
  T(352, 40, 'V_{CC} = 15 V'), T(277, 82, 'R_{C} = 4 kΩ', 'end'), T(162, 94, 'R_{B} = 550 kΩ', 'end'),
  T(215, 139, 'I_{B}', 'middle', ACC), T(301, 116, 'I_{C}', 'start', ACC), T(301, 202, 'I_{E}', 'start', ACC),
  T(240, 172, 'V_{BE}', 'end'), T(322, 154, 'V_{CE}'),
]);
const svgAC1 = SVG('30 0 470 224', [
  TERM(80, 110), P(83, 110, 250, 110), NPN(270, 110), DOT(160, 110), P(160, 110, 160, 130), RV(160, 150), P(160, 170, 160, 190), GND(160, 190),
  P(290, 140, 290, 190), GND(290, 190), P(290, 80, 290, 60, 437, 60), TERM(440, 60), DOT(370, 60), P(370, 60, 370, 100), RV(370, 120), P(370, 140, 370, 190), GND(370, 190),
], [
  T(70, 114, 'u_{e}', 'end'), T(147, 154, 'R_{B}', 'end'), T(383, 124, 'R_{C}'), T(450, 64, 'u_{s}'),
  T(118, 97, 'C_{1} : fil', 'middle', ACC), T(408, 47, 'C_{2} : fil', 'middle', ACC),
  T(160, 214, 'ancien V_{CC}', 'middle', ACC), T(370, 214, 'ancien V_{CC}', 'middle', ACC),
  T(240, 99, 'B', 'end'), T(301, 78, 'C'), T(301, 152, 'E'),
]);
const svgPS = SVG('0 0 570 204', [
  TERM(50, 50), TERM(50, 170), P(53, 50, 200, 50, 200, 90), RV(200, 110), P(200, 130, 200, 170), DOT(120, 50), P(120, 50, 120, 90), RV(120, 110), P(120, 130, 120, 170), DOT(120, 170),
  DOT(200, 170), P(53, 170, 527, 170), P(275, 170, 275, 180), GND(275, 180), DOT(275, 170), CUR(160, 50, 'r'),
  SCC(350, 110), P(350, 92, 350, 50, 527, 50), P(350, 128, 350, 170), DOT(350, 170),
  DOT(410, 50), P(410, 50, 410, 90), RV(410, 110), P(410, 130, 410, 170), DOT(410, 170), DOT(470, 50), P(470, 50, 470, 90), RV(470, 110), P(470, 130, 470, 170), DOT(470, 170), TERM(530, 50), TERM(530, 170),
], [
  T(40, 72, '+', 'end'), T(40, 158, '−', 'end'), T(38, 115, 'u_{e}', 'end'), T(133, 115, 'R_{B}'), T(213, 115, '(~β~ + 1) r_{E}'), T(162, 38, 'i_{b}', 'middle', ACC),
  T(200, 38, 'B', 'middle'), T(350, 38, 'C', 'middle'), T(288, 190, 'E'), T(327, 115, '~β~ i_{b}', 'end'), T(423, 115, 'r_{o}'), T(483, 115, 'R_{C}'), T(540, 72, '+'), T(540, 158, '−'), T(540, 115, 'u_{s}'),
]);
const svgZout1 = SVG('0 0 500 200', [
  P(120, 80, 120, 50, 397, 50), P(120, 140, 120, 170, 397, 170), TERM(120, 83), TERM(120, 137), TERM(400, 50), TERM(400, 170),
  DOT(230, 50), P(230, 50, 230, 90), RV(230, 110), P(230, 130, 230, 170), DOT(230, 170), DOT(310, 50), P(310, 50, 310, 90), RV(310, 110), P(310, 130, 310, 170), DOT(310, 170),
  PC(ACC, null, 470, 110, 424, 110), HEAD(416, 110, -1, 0, 9, ACC),
], [
  T(105, 106, '~β~ i_{b} = 0', 'end'), T(105, 124, 'ouvert', 'end'), T(243, 115, 'r_{o}'), T(323, 115, 'R_{C}'), T(446, 98, 'Z_{out}', 'middle', ACC),
]);
const sinus = (y0, amp, sign) => { const pts = []; for (let i = 0; i <= 72; i++) { const x = 70 + i * 5; pts.push(x, +(y0 - sign * amp * Math.sin((2 * Math.PI * (x - 70)) / 180)).toFixed(1)); } return pts; };
const svgChrono = SVG('0 0 480 240', [
  P(70, 65, 442, 65), HEAD(450, 65, 1, 0), P(70, 105, 70, 22), HEAD(70, 14, 0, -1),
  P(70, 170, 442, 170), HEAD(450, 170, 1, 0), P(70, 225, 70, 122), HEAD(70, 114, 0, -1),
  PC('currentColor', '4 4', 115, 35, 115, 215),
  PC(ACC, null, ...sinus(65, 30, 1)), PC(SUN, null, ...sinus(170, 45, -1)),
], [
  T(58, 30, 'u_{e}', 'end', ACC), T(58, 130, 'u_{s}', 'end', SUN), T(458, 69, '~t~'), T(458, 174, '~t~'),
  T(123, 30, '+2 mV', 'start', ACC), T(123, 229, '−0,8 V', 'start', SUN), T(60, 69, '0', 'end'), T(60, 174, '0', 'end'),
]);

/* ---------- Exercice 3 : pont de base et résistance d'émetteur ---------- */
const svgThevenin = SVG('-40 0 460 280', [
  SRC(70, 175, false), P(70, 160, 70, 130, 120, 130), RH(140, 130), P(160, 130, 230, 130), NPN(250, 130), P(70, 190, 70, 255), GND(70, 255),
  P(270, 100, 270, 90), RV(270, 70), P(270, 50, 270, 31), TERM(270, 28), P(270, 160, 270, 195), RV(270, 215), P(270, 235, 270, 255), GND(270, 255),
  CUR(190, 130, 'r'), CUR(270, 172, 'd'),
  PC(ACC, '5 4', 170, 152, 232, 152, 232, 238, 102, 238, 102, 152, 158, 152), HEAD(168, 152, 1, 0, 9, ACC),
], [
  T(48, 179, 'V_{Th} = 2 V', 'end'), T(140, 113, 'R_{Th} = 20 kΩ', 'middle'), T(205, 119, 'I_{B}', 'middle', ACC), T(282, 32, 'V_{CC} = 10 V'), T(283, 74, 'R_{C} = 4 kΩ'),
  T(283, 219, 'R_{E} = 800 Ω'), T(282, 186, 'I_{E}', 'start', ACC), T(167, 192, 'maille', 'middle', ACC), T(167, 209, 'de base', 'middle', ACC),
]);
const svgPS2 = SVG('0 0 640 204', [
  TERM(50, 50), TERM(50, 170), P(53, 50, 280, 50, 280, 90), RV(280, 110), P(280, 130, 280, 170), DOT(280, 170),
  DOT(120, 50), P(120, 50, 120, 90), RV(120, 110), P(120, 130, 120, 170), DOT(120, 170), DOT(200, 50), P(200, 50, 200, 90), RV(200, 110), P(200, 130, 200, 170), DOT(200, 170),
  P(53, 170, 587, 170), P(370, 170, 370, 180), GND(370, 180), DOT(370, 170), CUR(240, 50, 'r'),
  SCC(460, 110), P(460, 92, 460, 50, 587, 50), P(460, 128, 460, 170), DOT(460, 170),
  DOT(530, 50), P(530, 50, 530, 90), RV(530, 110), P(530, 130, 530, 170), DOT(530, 170), TERM(590, 50), TERM(590, 170),
], [
  T(40, 72, '+', 'end'), T(40, 158, '−', 'end'), T(38, 115, 'u_{e}', 'end'), T(133, 115, 'R_{1}'), T(213, 115, 'R_{2}'), T(293, 115, '(~β~ + 1) r_{E}'), T(242, 38, 'i_{b}', 'middle', ACC),
  T(280, 38, 'B', 'middle'), T(460, 38, 'C', 'middle'), T(383, 190, 'E'), T(437, 115, '~β~ i_{b}', 'end'), T(543, 115, 'R_{C}'), T(600, 72, '+'), T(600, 158, '−'), T(600, 115, 'u_{s}'),
]);
const svgPS3 = SVG('0 0 640 250', [
  TERM(50, 50), TERM(50, 210), P(53, 50, 280, 50, 280, 75), RV(280, 95), P(280, 115, 280, 140, 460, 140), DOT(360, 140),
  DOT(120, 50), P(120, 50, 120, 110), RV(120, 130), P(120, 150, 120, 210), DOT(120, 210), DOT(200, 50), P(200, 50, 200, 110), RV(200, 130), P(200, 150, 200, 210), DOT(200, 210),
  P(53, 210, 587, 210), P(450, 210, 450, 220), GND(450, 220), DOT(450, 210), CUR(240, 50, 'r'),
  SCC(460, 95), P(460, 77, 460, 50, 587, 50), P(460, 113, 460, 140),
  PC(SUN, null, 360, 140, 360, 155), `<rect x="353" y="155" width="14" height="40" stroke="${SUN}"/>`, PC(SUN, null, 360, 195, 360, 210), DOT(360, 210),
  DOT(530, 50), P(530, 50, 530, 110), RV(530, 130), P(530, 150, 530, 210), DOT(530, 210), TERM(590, 50), TERM(590, 210),
], [
  T(40, 72, '+', 'end'), T(40, 198, '−', 'end'), T(38, 135, 'u_{e}', 'end'), T(133, 135, 'R_{1}'), T(213, 135, 'R_{2}'), T(293, 100, '(~β~ + 1) r_{E}'), T(242, 38, 'i_{b}', 'middle', ACC),
  T(280, 38, 'B', 'middle'), T(460, 38, 'C', 'middle'), T(360, 130, 'E', 'middle'), T(437, 100, '~β~ i_{b}', 'end'), T(373, 180, 'R_{E1}', 'start', SUN),
  T(345, 180, '(~β~ + 1) i_{b}', 'end', ACC), T(543, 135, 'R_{C}'), T(600, 72, '+'), T(600, 198, '−'), T(600, 135, 'u_{s}'),
]);
const svgModele = SVG('0 0 520 200', [
  TERM(50, 60), TERM(50, 160), P(53, 60, 120, 60, 120, 90), RV(120, 110), P(120, 130, 120, 160, 53, 160),
  SVC(270, 110), P(270, 88, 270, 60, 320, 60), RH(340, 60), P(360, 60, 430, 60, 430, 90), RV(430, 110), P(430, 130, 430, 160, 270, 160, 270, 132), CUR(392, 60, 'r'),
  `<rect x="85" y="22" width="300" height="160" stroke="${ACC}" stroke-dasharray="5 4"/>`,
], [
  T(38, 114, 'u_{e}', 'end'), T(133, 114, 'Z_{in}'), T(240, 114, 'A_{V} u_{e}', 'end'), T(340, 43, 'Z_{out}', 'middle'), T(443, 114, 'R_{L}'), T(417, 114, 'u_{s}', 'end'),
  T(398, 48, 'i_{s}', 'middle', ACC), T(235, 14, 'étage amplificateur', 'middle', ACC),
]);

/* ---------- Exercice 4 : cascade ---------- */
const svgChaine = SVG('0 0 650 196', [
  SRC(40, 110, true), P(40, 95, 40, 60, 70, 60), RH(90, 60), P(110, 60, 150, 60, 150, 90), RV(150, 110), P(150, 130, 150, 160, 40, 160, 40, 125), CUR(112, 60, 'r'),
  SVC(240, 110), P(240, 88, 240, 60, 280, 60), RH(300, 60), P(320, 60, 370, 60, 370, 90), RV(370, 110), P(370, 130, 370, 160, 240, 160, 240, 132),
  SVC(460, 110), P(460, 88, 460, 60, 500, 60), RH(520, 60), P(540, 60, 590, 60, 590, 90), RV(590, 110), P(590, 130, 590, 160, 460, 160, 460, 132), CUR(569, 60, 'r'),
  `<rect x="133" y="22" width="197" height="160" stroke="${ACC}" stroke-dasharray="5 4"/>`, `<rect x="338" y="22" width="217" height="160" stroke="${ACC}" stroke-dasharray="5 4"/>`,
], [
  T(20, 114, 'u_{g}', 'end'), T(90, 43, 'R_{g}', 'middle'), T(163, 106, 'Z_{i1}'), T(163, 127, 'u_{e}'), T(113, 80, 'i_{e}', 'middle', ACC),
  T(234, 50, 'A_{v1} u_{e}', 'end'), T(300, 43, 'Z_{o1}', 'middle'), T(383, 114, 'Z_{i2}'), T(357, 114, 'u_{2}', 'end'),
  T(454, 50, 'A_{v2} u_{2}', 'end'), T(520, 43, 'Z_{o2}', 'middle'), T(603, 114, 'R_{L}'), T(577, 114, 'u_{s}', 'end'), T(575, 80, 'i_{s}', 'middle', ACC),
  T(231, 14, 'étage 1', 'middle', ACC), T(450, 14, 'étage 2', 'middle', ACC),
]);

export default {
  'elec-td6': {
    /* ============ Exercice 1 : condensateurs de liaison et de découplage ============ */
    '0.0': [
      { t: String.raw`La formule, et les unités à convertir d'abord`,
        b: [
          { p: String.raw`Tu appliques directement le rappel de l'énoncé. La formule veut $f$ en hertz et $C$ en farads, donc tu convertis avant de calculer.` },
          { f: String.raw`|Z_C| = \frac{1}{2\pi f C} \qquad f = 1\ \mathrm{kHz} = 10^{3}\ \mathrm{Hz} \qquad C = 16\ \mu\mathrm{F} = 16 \cdot 10^{-6}\ \mathrm{F}` },
        ] },
      { t: String.raw`Le calcul à la main`,
        b: [
          { p: String.raw`Tu sépares $\dfrac{1}{2\pi} \approx 0{,}16$ du reste, puis tu calcules le dénominateur seul.` },
          { f: String.raw`f\,C = 10^{3} \times 16 \cdot 10^{-6} = 16 \cdot 10^{-3} = 0{,}016` },
          { f: String.raw`|Z_C| \approx \frac{0{,}16}{0{,}016} = 10\ \Omega`, n: String.raw`Diviser $0{,}16$ par $0{,}016$, c'est diviser 160 par 16.` },
        ] },
      { t: String.raw`Comparer, puis conclure pour le continu et l'alternatif`,
        b: [
          { p: String.raw`$10\ \Omega$ contre $1\ \mathrm{k\Omega} = 1\,000\ \Omega$ : le condensateur est 100 fois plus petit. En série avec cette résistance, il ne prend que 1 % de la tension : on le remplace par un fil.` },
          { p: String.raw`En continu, la fréquence est nulle. Le dénominateur $2\pi f C$ tend vers 0, donc $|Z_C|$ tend vers l'infini : aucun courant ne passe, c'est un circuit ouvert.` },
          { svg: svgCondo, cap: String.raw`Les deux remplacements à connaître par coeur (tableau du cours).` },
          { warn: String.raw`« Fil en alternatif » n'est vrai que si la fréquence est assez grande. À $10\ \mathrm{Hz}$, le même condensateur ferait $1\ \mathrm{k\Omega}$ : plus du tout négligeable.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`Ce que voit le condensateur : une seule maille`,
        b: [
          { p: String.raw`Le condensateur de couplage est en série dans la maille. Pour trouver la résistance qu'il voit, tu éteins la source (elle devient un fil) et tu regardes ce qui reste entre ses deux bornes.` },
          { svg: svgMailleCouplage, cap: String.raw`Source éteinte : $R_g$ et $R$ sont traversées par le même courant, elles sont en série.` },
          { f: String.raw`R_g + R = 1 + 7 = 8\ \mathrm{k\Omega} \qquad f_c = \frac{1}{2\pi\,(R_g + R)\,C}`, n: String.raw`Un condensateur en série avec une résistance forme un passe-haut : il coupe les basses fréquences.` },
        ] },
      { t: String.raw`Quelle fréquence prendre pour le calcul`,
        b: [
          { p: String.raw`Le cas le plus difficile est la fréquence la plus basse : c'est là que $|Z_C|$ est la plus grande. Si le condensateur est un fil à $200\ \mathrm{Hz}$, il l'est aussi à $20\ \mathrm{kHz}$.` },
          { p: String.raw`Règle du TD : tu places la coupure une décade plus bas que $f_{min}$.` },
          { f: String.raw`f_c = \frac{f_{min}}{10} = \frac{200}{10} = 20\ \mathrm{Hz}` },
        ] },
      { t: String.raw`Isoler $C$ et faire l'application numérique`,
        b: [
          { f: String.raw`f_c = \frac{1}{2\pi\,(R_g + R)\,C} \quad\Longrightarrow\quad C = \frac{1}{2\pi\,f_c\,(R_g + R)}`, n: String.raw`Tu échanges $f_c$ et $C$ : ils jouent le même rôle dans le produit.` },
          { f: String.raw`f_c\,(R_g + R) = 20 \times 8 \cdot 10^{3} = 160 \cdot 10^{3} = 1{,}6 \cdot 10^{5}` },
          { f: String.raw`C \approx \frac{0{,}16}{1{,}6 \cdot 10^{5}} = 0{,}1 \cdot 10^{-5} = 10^{-6}\ \mathrm{F} = 1\ \mu\mathrm{F}` },
        ] },
      { t: String.raw`Contrôle à 200 Hz`,
        b: [
          { f: String.raw`|Z_C|(200\ \mathrm{Hz}) \approx \frac{0{,}16}{200 \times 10^{-6}} = \frac{0{,}16}{2 \cdot 10^{-4}} = 800\ \Omega` },
          { p: String.raw`C'est dix fois moins que $8\ \mathrm{k\Omega}$ : à la fréquence la plus basse du signal, le condensateur est bien négligeable. Un condensateur plus gros a une impédance encore plus faible, donc toute valeur à partir de $1\ \mu\mathrm{F}$ convient.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Le rôle du condensateur et la résistance qu'il voit`,
        b: [
          { p: String.raw`Ici le condensateur n'est pas en série : il relie A à la masse. Quand il devient un fil, il met A à la masse. Pour savoir à partir de quelle fréquence, il faut la résistance vue entre ses bornes, source éteinte.` },
          { svg: svgVuDecouplage, cap: String.raw`Source éteinte : depuis A, on rejoint la masse soit par $R_1$, soit par $R_2$. Les deux résistances sont en parallèle.` },
          { f: String.raw`R_{TOT} = R_1 /\!/ R_2 = \frac{R_1\,R_2}{R_1 + R_2} = \frac{2 \times 2}{2 + 2} = 1\ \mathrm{k\Omega}`, n: String.raw`Deux résistances égales en parallèle : la moitié de l'une.` },
        ] },
      { t: String.raw`La fréquence de calcul`,
        b: [
          { p: String.raw`Le montage est un passe-bas pour la tension en A, de coupure $f_c = \dfrac{1}{2\pi\,R_{TOT}\,C}$ : au-dessus, le signal en A est écrasé. Tu veux que ce soit vrai dès $160\ \mathrm{Hz}$, avec la marge d'une décade.` },
          { f: String.raw`f_c = \frac{160}{10} = 16\ \mathrm{Hz}` },
        ] },
      { t: String.raw`Isoler $C$ et calculer à la main`,
        b: [
          { f: String.raw`C = \frac{1}{2\pi\,f_c\,R_{TOT}} \approx \frac{0{,}16}{16 \times 10^{3}}` },
          { f: String.raw`\frac{0{,}16}{16} = 0{,}01 \quad\Longrightarrow\quad C = 0{,}01 \cdot 10^{-3} = 10^{-5}\ \mathrm{F} = 10\ \mu\mathrm{F}` },
        ] },
      { t: String.raw`Contrôle à 160 Hz et piège`,
        b: [
          { f: String.raw`|Z_C|(160\ \mathrm{Hz}) \approx \frac{0{,}16}{160 \times 10^{-5}} = \frac{0{,}16}{1{,}6 \cdot 10^{-3}} = 100\ \Omega`, n: String.raw`Dix fois moins que $R_{TOT} = 1\ \mathrm{k\Omega}$ : A est bien « à la masse » pour le signal.` },
          { warn: String.raw`Ne recopie pas la question précédente : là-bas les résistances étaient en série (même courant), ici elles sont en parallèle (mêmes bornes, A et la masse). C'est le schéma source éteinte qui te le dit.` },
        ] },
    ],
    /* ============ Exercice 2 : émetteur commun polarisé par la base ============ */
    '1.0': [
      { t: String.raw`Passer au schéma en continu`,
        b: [
          { p: String.raw`Statique veut dire continu. Règle du cours : en continu, un condensateur est un interrupteur ouvert. $C_1$ coupe la branche de $u_e$, $C_2$ coupe la sortie. Tu les effaces avec tout ce qui est derrière.` },
          { svg: svgStatique1, cap: String.raw`Ce qui reste en continu : $V_{CC}$, $R_B$, $R_C$ et le transistor. L'émetteur est à la masse.` },
          { p: String.raw`Hypothèse à vérifier à la fin : le transistor est en régime linéaire, donc $V_{BE} = 0{,}7\ \mathrm{V}$ et $I_C = \beta\,I_B$.` },
        ] },
      { t: String.raw`Maille d'entrée : le courant de base`,
        b: [
          { p: String.raw`Tu pars de $V_{CC}$, tu descends par $R_B$, tu traverses la jonction base-émetteur et tu arrives à la masse.` },
          { f: String.raw`V_{CC} = R_B\,I_B + V_{BE} \quad\Longrightarrow\quad I_B = \frac{V_{CC} - V_{BE}}{R_B} = \frac{15 - 0{,}7}{550\ \mathrm{k\Omega}} = \frac{14{,}3\ \mathrm{V}}{550\ \mathrm{k\Omega}}` },
          { f: String.raw`I_B = 0{,}026\ \mathrm{mA} = 26\ \mu\mathrm{A}`, n: String.raw`Des volts divisés par des kilo-ohms donnent des milliampères. L'énoncé donne $14{,}3 / 550 = 0{,}026$.` },
        ] },
      { t: String.raw`Les courants de collecteur et d'émetteur`,
        b: [
          { f: String.raw`I_C = \beta\,I_B = 100 \times 26\ \mu\mathrm{A} = 2\,600\ \mu\mathrm{A} = 2{,}6\ \mathrm{mA}` },
          { f: String.raw`I_E = I_B + I_C = (\beta + 1)\,I_B = 2{,}626\ \mathrm{mA} \approx 2{,}6\ \mathrm{mA}`, n: String.raw`Loi des noeuds sur le transistor. Avec $\beta + 1 \approx \beta$, $I_E \approx I_C$.` },
        ] },
      { t: String.raw`Maille de sortie : la tension collecteur-émetteur`,
        b: [
          { p: String.raw`Tu pars de $V_{CC}$, tu descends par $R_C$, puis du collecteur à l'émetteur, qui est à la masse.` },
          { f: String.raw`V_{CC} = R_C\,I_C + V_{CE} \quad\Longrightarrow\quad V_{CE} = V_{CC} - R_C\,I_C` },
          { f: String.raw`R_C\,I_C = 4\ \mathrm{k\Omega} \times 2{,}6\ \mathrm{mA} = 10{,}4\ \mathrm{V} \qquad V_{CE} = 15 - 10{,}4 = 4{,}6\ \mathrm{V}`, n: String.raw`Des kilo-ohms fois des milliampères donnent des volts.` },
        ] },
      { t: String.raw`Vérifier l'hypothèse du régime linéaire`,
        b: [
          { p: String.raw`Le transistor est linéaire si $V_{CE}$ reste au-dessus de $V_{CE,sat}$. Ici $4{,}6\ \mathrm{V}$ est bien plus grand que $0{,}2\ \mathrm{V}$ : l'hypothèse $I_C = \beta\,I_B$ était correcte.` },
          { p: String.raw`Si tu avais trouvé $V_{CE}$ inférieure à $0{,}2\ \mathrm{V}$ (ou négative), le transistor serait saturé et il faudrait tout refaire avec $V_{CE} = V_{CE,sat}$.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`La formule, avec le courant du point de repos`,
        b: [
          { p: String.raw`Pour les petites variations, la jonction base-émetteur se comporte comme une résistance $r_E$. Le cours donne $r_E = \dfrac{26\ \mathrm{mV}}{I_E}$, où $I_E$ est le courant continu trouvé à la question précédente : $I_E \approx 2{,}6\ \mathrm{mA}$.` },
        ] },
      { t: String.raw`Le calcul`,
        b: [
          { f: String.raw`r_E = \frac{26\ \mathrm{mV}}{2{,}6\ \mathrm{mA}} = 10\ \Omega`, n: String.raw`Des millivolts divisés par des milliampères donnent des ohms : les deux « milli » se simplifient.` },
          { warn: String.raw`Tu ne peux pas calculer $r_E$ sans l'étude statique. Si le point de repos change, $r_E$ change, et le gain aussi.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Les trois règles du passage en alternatif`,
        b: [
          { list: [
            String.raw`Condensateurs : des fils (l'énoncé le dit pour $C_1$ et $C_2$ à la fréquence de travail).`,
            String.raw`Source continue $V_{CC}$ : elle ne varie pas, sa variation est nulle. Pour le signal, le rail $V_{CC}$ est donc relié à la masse.`,
            String.raw`Transistor : remplacé par son modèle petits signaux (modèle en $\pi$ avec $r_E$).`,
          ] },
          { p: String.raw`Les grandeurs continues ($0{,}7\ \mathrm{V}$, $V_{CC}$) disparaissent : il ne reste que les variations, notées en minuscules.` },
        ] },
      { t: String.raw`Appliquer les deux premières règles et redessiner`,
        b: [
          { p: String.raw`$R_B$ allait de la base à $V_{CC}$ : elle va maintenant de la base à la masse. $R_C$ allait du collecteur à $V_{CC}$ : elle va du collecteur à la masse. $u_e$ arrive directement sur la base, $u_s$ est prise sur le collecteur.` },
          { svg: svgAC1, cap: String.raw`Étape intermédiaire : condensateurs remplacés par des fils et $V_{CC}$ à la masse. Le transistor n'est pas encore remplacé.` },
        ] },
      { t: String.raw`Remplacer le transistor par son modèle`,
        b: [
          { list: [
            String.raw`Entre B et E : une résistance $(\beta + 1)\,r_E$. Pourquoi ce facteur ? $r_E$ est traversée par $i_e = (\beta + 1)\,i_b$ ; vue depuis la base, où n'entre que $i_b$, elle paraît $(\beta + 1)$ fois plus grande.`,
            String.raw`Entre C et E : une source de courant commandée $\beta\,i_b$, dirigée de C vers E.`,
            String.raw`Entre C et E aussi : la résistance $r_o$, en parallèle avec la source (l'énoncé donne $r_o = 36\ \mathrm{k\Omega}$, donc on la garde).`,
          ] },
          { svg: svgPS, cap: String.raw`Schéma équivalent petits signaux complet. E est à la masse.` },
        ] },
      { t: String.raw`Relire le schéma : qui est en parallèle avec qui`,
        b: [
          { p: String.raw`À l'entrée, $R_B$ et $(\beta + 1)\,r_E$ ont les mêmes bornes (B et la masse) : elles sont en parallèle, toutes deux soumises à $u_e$.` },
          { p: String.raw`À la sortie, la source $\beta\,i_b$, $r_o$ et $R_C$ ont les mêmes bornes (C et la masse) : en parallèle, et $u_s$ est la tension à leurs bornes.` },
          { warn: String.raw`L'entrée et la sortie ne sont reliées que par la source commandée. Aucun fil ne va de B à C.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`Ce qu'on cherche : tout ce que voit la source`,
        b: [
          { p: String.raw`$Z_{in} = u_e / i_e$ : c'est la résistance entre la borne d'entrée et la masse. Sur le schéma équivalent de la question précédente, deux branches partent de l'entrée vers la masse.` },
          { f: String.raw`Z_{in} = R_B /\!/ (\beta + 1)\,r_E` },
        ] },
      { t: String.raw`La branche du transistor`,
        b: [
          { f: String.raw`(\beta + 1)\,r_E \approx \beta\,r_E = 100 \times 10 = 1\,000\ \Omega = 1\ \mathrm{k\Omega}` },
        ] },
      { t: String.raw`La mise en parallèle`,
        b: [
          { f: String.raw`Z_{in} = \frac{550 \times 1}{550 + 1}\ \mathrm{k\Omega} = \frac{550}{551}\ \mathrm{k\Omega} \approx 0{,}998\ \mathrm{k\Omega} \approx 1\ \mathrm{k\Omega}` },
          { p: String.raw`À retenir : quand une résistance est très grande devant l'autre, leur mise en parallèle vaut presque la plus petite. Ici $R_B$ est 550 fois plus grande, tu peux conclure sans calcul. Contrôle : le résultat est bien un peu plus petit que la plus petite des deux.` },
        ] },
    ],
    '1.4': [
      { t: String.raw`La méthode : éteindre l'entrée et regarder depuis la sortie`,
        b: [
          { p: String.raw`$Z_{out}$ est la résistance de Thévenin vue par la charge. Tu éteins la source indépendante : $u_e = 0$. Alors plus aucun courant n'entre dans la base, $i_b = 0$, et la source commandée débite $\beta\,i_b = 0$ : une source de courant nulle est un circuit ouvert.` },
          { svg: svgZout1, cap: String.raw`Côté sortie, entrée éteinte : il ne reste que $r_o$ et $R_C$ entre la borne de sortie et la masse.` },
        ] },
      { t: String.raw`Le calcul de la mise en parallèle`,
        b: [
          { f: String.raw`Z_{out} = r_o /\!/ R_C = \frac{r_o\,R_C}{r_o + R_C} = \frac{36 \times 4}{36 + 4}\ \mathrm{k\Omega} = \frac{144}{40}\ \mathrm{k\Omega} = 3{,}6\ \mathrm{k\Omega}` },
          { p: String.raw`Contrôle : le résultat est plus petit que la plus petite des deux ($4\ \mathrm{k\Omega}$), et proche d'elle car $r_o$ est 9 fois plus grande.` },
        ] },
    ],
    '1.5': [
      { t: String.raw`Écrire $u_s$ en fonction de $i_b$`,
        b: [
          { p: String.raw`Tu négliges $r_o$ : à la sortie il reste la source $\beta\,i_b$ et $R_C$. La source tire le courant $\beta\,i_b$ de C vers la masse. Ce courant revient par $R_C$, de la masse vers C : il traverse $R_C$ du bas vers le haut, donc le potentiel de C est négatif par rapport à la masse.` },
          { f: String.raw`u_s = -R_C\,\beta\,i_b` },
        ] },
      { t: String.raw`Écrire $u_e$ en fonction de $i_b$`,
        b: [
          { p: String.raw`À l'entrée, $u_e$ est la tension aux bornes de $(\beta + 1)\,r_E$, traversée par $i_b$. $R_B$ est en parallèle : elle prend du courant à la source mais ne change pas cette tension.` },
          { f: String.raw`u_e = (\beta + 1)\,r_E\,i_b` },
        ] },
      { t: String.raw`Le quotient et l'application numérique`,
        b: [
          { f: String.raw`A_V = \frac{u_s}{u_e} = \frac{-R_C\,\beta\,i_b}{(\beta + 1)\,r_E\,i_b} = -\frac{\beta}{\beta + 1}\,\frac{R_C}{r_E}`, n: String.raw`$i_b$ se simplifie : le gain ne dépend pas de l'amplitude du signal.` },
          { f: String.raw`\frac{\beta}{\beta + 1} \approx 1 \quad\Longrightarrow\quad A_V \approx -\frac{R_C}{r_E} = -\frac{4\,000}{10} = -400`, n: String.raw`Mets les deux résistances en ohms avant de diviser.` },
        ] },
      { t: String.raw`Le signe et l'amplitude de sortie`,
        b: [
          { p: String.raw`Le signe moins : quand $u_e$ monte, $u_s$ descend. La sortie est en opposition de phase (déphasage de $\pi$). L'amplitude, elle, est multipliée par 400.` },
          { f: String.raw`400 \times 2\ \mathrm{mV} = 800\ \mathrm{mV} = 0{,}8\ \mathrm{V}` },
          { svg: svgChrono, cap: String.raw`Opposition de phase : le maximum de $u_e$ tombe sur le minimum de $u_s$ (les deux échelles verticales sont différentes).` },
          { p: String.raw`Contrôle : au repos $V_{CE} = 4{,}6\ \mathrm{V}$. Avec $\pm 0{,}8\ \mathrm{V}$ autour, le collecteur reste entre $3{,}8$ et $5{,}4\ \mathrm{V}$, loin de la saturation et de $V_{CC}$ : le signal n'est pas écrêté.` },
          { warn: String.raw`Avec $r_o$, la source débite dans $r_o /\!/ R_C = Z_{out}$ et le gain vaut $-3\,600 / 10 = -360$. L'énoncé demande de la négliger : écris-le dans ta copie.` },
        ] },
    ],
    /* ============ Exercice 3 : pont de base et résistance d'émetteur ============ */
    '2.0': [
      { t: String.raw`Remplacer le pont par son générateur de Thévenin`,
        b: [
          { p: String.raw`En continu, les trois condensateurs sont ouverts. Il reste le pont $R_1$, $R_2$ sur la base. Thévenin vu de la base : la tension à vide est celle du diviseur, la résistance est celle vue quand $V_{CC}$ est éteinte ($R_1$ et $R_2$ alors en parallèle).` },
          { f: String.raw`V_{Th} = V_{CC}\,\frac{R_2}{R_1 + R_2} = 10 \times \frac{25}{100 + 25} = 10 \times \frac{25}{125} = 10 \times 0{,}2 = 2\ \mathrm{V}` },
          { f: String.raw`R_{Th} = \frac{R_1\,R_2}{R_1 + R_2} = \frac{100 \times 25}{125}\ \mathrm{k\Omega} = \frac{2\,500}{125}\ \mathrm{k\Omega} = 20\ \mathrm{k\Omega}` },
        ] },
      { t: String.raw`Le circuit équivalent et la maille de base`,
        b: [
          { svg: svgThevenin, cap: String.raw`Circuit en continu après Thévenin. $C_E$ est ouvert : $R_E = R_{E1} + R_{E2} = 800\ \Omega$ est entière dans la maille.` },
          { p: String.raw`Tu suis la maille : $V_{Th}$, puis $R_{Th}$ traversée par $I_B$, la jonction ($V_{BE}$), puis $R_E$ traversée par $I_E = (\beta + 1)\,I_B$.` },
          { f: String.raw`V_{Th} = R_{Th}\,I_B + V_{BE} + R_E\,(\beta + 1)\,I_B` },
        ] },
      { t: String.raw`Isoler $I_B$ et calculer`,
        b: [
          { f: String.raw`I_B = \frac{V_{Th} - V_{BE}}{R_{Th} + (\beta + 1)\,R_E}`, n: String.raw`Tu mets $I_B$ en facteur dans les deux termes qui le contiennent.` },
          { f: String.raw`(\beta + 1)\,R_E \approx 100 \times 800 = 80\,000\ \Omega = 80\ \mathrm{k\Omega}` },
          { f: String.raw`I_B \approx \frac{2 - 0{,}7}{20 + 80} = \frac{1{,}3\ \mathrm{V}}{100\ \mathrm{k\Omega}} = 0{,}013\ \mathrm{mA} = 13\ \mu\mathrm{A}` },
        ] },
      { t: String.raw`Les courants de repos, puis $r_E$`,
        b: [
          { f: String.raw`I_C = \beta\,I_B = 100 \times 13\ \mu\mathrm{A} = 1{,}3\ \mathrm{mA} \qquad I_E \approx I_C = 1{,}3\ \mathrm{mA}` },
          { f: String.raw`r_E = \frac{26\ \mathrm{mV}}{I_E} = \frac{26}{1{,}3} = 20\ \Omega` },
        ] },
      { t: String.raw`Maille de sortie et vérification du régime linéaire`,
        b: [
          { p: String.raw`De $V_{CC}$ à la masse : $R_C$ (courant $I_C$), le transistor ($V_{CE}$), puis $R_E$ (courant $I_E \approx I_C$).` },
          { f: String.raw`V_{CE} = V_{CC} - (R_C + R_E)\,I_C = 10 - (4 + 0{,}8)\ \mathrm{k\Omega} \times 1{,}3\ \mathrm{mA}` },
          { f: String.raw`4{,}8 \times 1{,}3 = 6{,}24 \quad\Longrightarrow\quad V_{CE} = 10 - 6{,}24 = 3{,}76\ \mathrm{V}`, n: String.raw`Produit donné par l'énoncé. $3{,}76\ \mathrm{V}$ est au-dessus de $V_{CE,sat} = 0{,}2\ \mathrm{V}$ : régime linéaire, l'hypothèse $I_C = \beta\,I_B$ tient.` },
          { warn: String.raw`La méthode rapide ($V_B \approx V_{Th}$, donc $I_E \approx 1{,}3 / 800 \approx 1{,}6\ \mathrm{mA}$) n'est valable que si $R_{Th}$ est négligeable devant $(\beta + 1)\,R_E$. Ici $20\ \mathrm{k\Omega}$ contre $80\ \mathrm{k\Omega}$ : pas négligeable, il faut la maille complète.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Le schéma en alternatif avec $C_E$ en $E_1$`,
        b: [
          { p: String.raw`$C_E$ est un fil entre $E_1$ et la masse : il court-circuite $R_{E1} + R_{E2}$, l'émetteur est à la masse. $V_{CC}$ passe à la masse, donc $R_1$ va de la base à la masse, comme $R_2$. $r_o$ est infinie : on ne la dessine pas.` },
          { svg: svgPS2, cap: String.raw`Schéma équivalent petits signaux, $C_E$ en $E_1$ : trois résistances en parallèle à l'entrée, la source et $R_C$ à la sortie.` },
          { warn: String.raw`En continu $R_1$ et $R_2$ formaient un pont diviseur. En alternatif elles sont en parallèle. C'est le piège le plus fréquent du chapitre.` },
        ] },
      { t: String.raw`L'impédance d'entrée`,
        b: [
          { f: String.raw`Z_{in} = R_1 /\!/ R_2 /\!/ (\beta + 1)\,r_E` },
          { f: String.raw`R_1 /\!/ R_2 = 20\ \mathrm{k\Omega} \qquad (\beta + 1)\,r_E \approx 100 \times 20 = 2\ \mathrm{k\Omega}`, n: String.raw`$R_1 /\!/ R_2$ est exactement le $R_{Th}$ déjà calculé.` },
          { f: String.raw`Z_{in} \approx \frac{20 \times 2}{20 + 2}\ \mathrm{k\Omega} = \frac{40}{22}\ \mathrm{k\Omega} \approx 1{,}8\ \mathrm{k\Omega}`, n: String.raw`Contrôle : un peu moins que la plus petite des deux ($2\ \mathrm{k\Omega}$).` },
        ] },
      { t: String.raw`L'impédance de sortie`,
        b: [
          { p: String.raw`Même méthode qu'à l'exercice 2 : $u_e = 0$ donne $i_b = 0$, la source $\beta\,i_b$ devient un circuit ouvert. Comme $r_o$ est infinie, il ne reste que $R_C$ entre la sortie et la masse.` },
          { f: String.raw`Z_{out} = R_C = 4\ \mathrm{k\Omega}` },
        ] },
    ],
    '2.2': [
      { t: String.raw`Écrire $u_s$ et $u_e$ avec $i_b$`,
        b: [
          { p: String.raw`Tu lis le schéma équivalent de la question précédente. À la sortie, le courant $\beta\,i_b$ remonte dans $R_C$. À l'entrée, $u_e$ est aux bornes de $(\beta + 1)\,r_E$.` },
          { f: String.raw`u_s = -R_C\,\beta\,i_b \qquad u_e = (\beta + 1)\,r_E\,i_b` },
          { p: String.raw`$R_1$ et $R_2$ n'apparaissent pas : elles sont en parallèle sur $u_e$ et ne changent pas la tension de base. Elles comptent pour $Z_{in}$, pas pour $A_V$.` },
        ] },
      { t: String.raw`Le quotient`,
        b: [
          { f: String.raw`A_V = \frac{u_s}{u_e} = -\frac{\beta\,R_C\,i_b}{(\beta + 1)\,r_E\,i_b} \approx -\frac{R_C}{r_E} = -\frac{4\,000}{20} = -200` },
          { p: String.raw`Contrôle : même formule qu'à l'exercice 2, avec $r_E$ deux fois plus grande (courant de repos deux fois plus faible), donc un gain deux fois plus petit.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`Le point de repos : rien ne change`,
        b: [
          { p: String.raw`Le point de repos se calcule en continu, où $C_E$ est ouvert quel que soit son point de branchement. La résistance d'émetteur vaut toujours $180 + 620 = 800\ \Omega$. Donc $I_E = 1{,}3\ \mathrm{mA}$ et $r_E = 20\ \Omega$ sont conservés.` },
        ] },
      { t: String.raw`Le nouveau schéma en alternatif`,
        b: [
          { p: String.raw`$C_E$ relie maintenant $E_2$ à la masse : seule $R_{E2}$ est court-circuitée. $R_{E1}$ reste entre l'émetteur et la masse. L'émetteur n'est plus à la masse.` },
          { svg: svgPS3, cap: String.raw`Schéma équivalent, $C_E$ en $E_2$ : $R_{E1}$ (en jaune) reçoit $i_b$ venant de la base et $\beta\,i_b$ venant de la source, soit $(\beta + 1)\,i_b$.` },
        ] },
      { t: String.raw`La tension d'entrée par la loi des mailles`,
        b: [
          { p: String.raw`De la base à la masse : $(\beta + 1)\,r_E$ traversée par $i_b$, puis $R_{E1}$ traversée par $(\beta + 1)\,i_b$.` },
          { f: String.raw`u_e = (\beta + 1)\,r_E\,i_b + R_{E1}\,(\beta + 1)\,i_b = (\beta + 1)\,(r_E + R_{E1})\,i_b` },
          { f: String.raw`(\beta + 1)\,(r_E + R_{E1}) \approx 100 \times (20 + 180) = 100 \times 200 = 20\ \mathrm{k\Omega}`, n: String.raw`C'est la résistance vue depuis la base : $R_{E1}$ s'ajoute à $r_E$ et subit le même facteur $(\beta + 1)$.` },
        ] },
      { t: String.raw`La nouvelle impédance d'entrée`,
        b: [
          { f: String.raw`Z_{in} = R_1 /\!/ R_2 /\!/ (\beta + 1)(r_E + R_{E1}) \approx 20\ \mathrm{k\Omega} /\!/ 20\ \mathrm{k\Omega} = 10\ \mathrm{k\Omega}`, n: String.raw`Deux résistances égales en parallèle : la moitié.` },
        ] },
      { t: String.raw`Le nouveau gain`,
        b: [
          { p: String.raw`La sortie n'a pas changé : $u_s = -R_C\,\beta\,i_b$ (la tension de sortie est toujours prise entre le collecteur et la masse, aux bornes de $R_C$).` },
          { f: String.raw`A_V = \frac{-R_C\,\beta\,i_b}{(\beta + 1)(r_E + R_{E1})\,i_b} \approx -\frac{R_C}{r_E + R_{E1}} = -\frac{4\,000}{200} = -20` },
          { p: String.raw`Bilan : le gain passe de $-200$ à $-20$, $Z_{in}$ passe de $1{,}8$ à $10\ \mathrm{k\Omega}$, $Z_{out} = R_C$ ne bouge pas. Et comme $R_{E1}$ domine $r_E$, le gain dépend surtout de deux résistances fixes, presque plus du transistor.` },
        ] },
    ],
    '2.4': [
      { t: String.raw`Partir de la formule du gain et imposer la valeur`,
        b: [
          { p: String.raw`La formule de la question précédente est valable pour n'importe quelle $R_{E1}$. L'inconnue est maintenant $R_{E1}$.` },
          { f: String.raw`-\frac{R_C}{r_E + R_{E1}} = -10 \quad\Longrightarrow\quad r_E + R_{E1} = \frac{R_C}{10} = \frac{4\,000}{10} = 400\ \Omega` },
        ] },
      { t: String.raw`Isoler $R_{E1}$ et contrôler`,
        b: [
          { f: String.raw`R_{E1} = 400 - r_E = 400 - 20 = 380\ \Omega \qquad R_{E2} = 800 - 380 = 420\ \Omega` },
          { p: String.raw`$r_E$ vaut toujours $20\ \Omega$ parce que la somme $R_{E1} + R_{E2}$ reste $800\ \Omega$ : le point de repos ne bouge pas. Contrôle : $-4\,000 / (20 + 380) = -10$.` },
          { warn: String.raw`N'oublie pas $r_E$ : écrire $R_{E1} = R_C / 10 = 400\ \Omega$ donnerait un gain de $-4\,000 / 420 \approx -9{,}5$.` },
        ] },
    ],
    '2.5': [
      { t: String.raw`Remplacer l'étage par son modèle d'amplificateur`,
        b: [
          { p: String.raw`Une fois $Z_{in}$, $Z_{out}$ et $A_V$ connus, tu oublies le transistor. Vu de l'entrée : $Z_{in}$. Vu de la sortie : un générateur de Thévenin, de tension à vide $A_V\,u_e$ et de résistance $Z_{out}$. Valeurs avec $R_{E1} = 180\ \Omega$ : $Z_{in} = 10\ \mathrm{k\Omega}$, $Z_{out} = 4\ \mathrm{k\Omega}$, $A_V = -20$.` },
          { svg: svgModele, cap: String.raw`Modèle de l'étage et sa charge. $Z_{out}$ et $R_L$ sont en série dans la maille de sortie.` },
        ] },
      { t: String.raw`La tension de sortie : un pont diviseur`,
        b: [
          { p: String.raw`La tension $A_V\,u_e$ se partage entre $Z_{out}$ et $R_L$. $u_s$ est la part prise par $R_L$.` },
          { f: String.raw`u_s = \frac{R_L}{Z_{out} + R_L}\,A_V\,u_e` },
        ] },
      { t: String.raw`Le courant de sortie`,
        b: [
          { p: String.raw`Loi d'Ohm sur la charge, puis tu remplaces $u_s$ : $R_L$ se simplifie.` },
          { f: String.raw`i_s = \frac{u_s}{R_L} = \frac{A_V\,u_e}{Z_{out} + R_L}`, n: String.raw`C'est aussi la loi d'Ohm sur la maille entière : la tension de la source divisée par la résistance totale.` },
        ] },
      { t: String.raw`Application numérique : le gain en charge`,
        b: [
          { f: String.raw`\frac{u_s}{u_e} = \frac{4}{4 + 4} \times (-20) = \frac{1}{2} \times (-20) = -10` },
          { f: String.raw`i_s = \frac{-20\,u_e}{8\ \mathrm{k\Omega}} = -\frac{u_e}{400\ \Omega}` },
          { warn: String.raw`Gain à vide et gain en charge sont deux choses différentes. Ici $R_L = Z_{out}$ : la moitié de la tension reste dans $Z_{out}$.` },
        ] },
    ],
    /* ============ Exercice 4 : deux étages en cascade ============ */
    '3.0': [
      { t: String.raw`Remplacer chaque étage par son modèle`,
        b: [
          { p: String.raw`Chaque étage devient : son impédance d'entrée, puis une source de tension (gain à vide fois sa tension d'entrée) en série avec son impédance de sortie. Je note $u_2$ la tension à l'entrée du second étage.` },
          { svg: svgChaine, cap: String.raw`La chaîne complète. $Z_{i1} = 9\ \mathrm{k\Omega}$, $Z_{o1} = 1\ \mathrm{k\Omega}$, $A_{v1} = -50$ ; $Z_{i2} = 4\ \mathrm{k\Omega}$, $Z_{o2} = 2\ \mathrm{k\Omega}$, $A_{v2} = -100$ ; $R_g = 1\ \mathrm{k\Omega}$, $R_L = 2\ \mathrm{k\Omega}$. Ce schéma sert pour les quatre questions.` },
        ] },
      { t: String.raw`Le premier étage, chargé par le second`,
        b: [
          { p: String.raw`Au milieu du schéma, la source $A_{v1}\,u_e$ débite dans $Z_{o1}$ et $Z_{i2}$ en série. $u_2$ est la tension aux bornes de $Z_{i2}$ : pont diviseur.` },
          { f: String.raw`u_2 = \frac{Z_{i2}}{Z_{o1} + Z_{i2}}\,A_{v1}\,u_e \quad\Longrightarrow\quad A_{v1,L} = \frac{u_2}{u_e} = \frac{4}{1 + 4} \times (-50) = 0{,}8 \times (-50) = -40` },
        ] },
      { t: String.raw`Le second étage à vide, puis le produit`,
        b: [
          { p: String.raw`$R_L$ est débranchée : aucun courant dans $Z_{o2}$, donc aucune chute de tension. $u_s = A_{v2}\,u_2$.` },
          { f: String.raw`A_{V,TOT} = \frac{u_s}{u_e} = \frac{u_s}{u_2} \times \frac{u_2}{u_e} = A_{v2} \times A_{v1,L} = (-100) \times (-40) = 4\,000` },
          { warn: String.raw`Multiplier les deux gains à vide ($5\,000$) est faux : le premier étage n'est pas à vide, il débite dans $Z_{i2}$.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`Ce qui change : seulement la sortie du second étage`,
        b: [
          { p: String.raw`À droite du schéma de la question précédente, $R_L$ forme maintenant un pont diviseur avec $Z_{o2}$. Le reste (premier étage chargé par $Z_{i2}$) est inchangé : $A_{v1,L} = -40$.` },
          { f: String.raw`A_{v2,L} = \frac{u_s}{u_2} = \frac{R_L}{Z_{o2} + R_L}\,A_{v2} = \frac{2}{2 + 2} \times (-100) = -50` },
        ] },
      { t: String.raw`Le gain total en charge`,
        b: [
          { f: String.raw`A_{V,TOT,L} = A_{v1,L} \times A_{v2,L} = (-40) \times (-50) = 2\,000` },
          { p: String.raw`Contrôle : $R_L = Z_{o2}$, on perd la moitié de la tension, et $2\,000$ est bien la moitié de $4\,000$.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`Écrire chaque courant avec la loi d'Ohm`,
        b: [
          { p: String.raw`Sur le schéma de la chaîne : $i_e$ traverse $Z_{i1}$, qui a $u_e$ à ses bornes ; $i_s$ traverse $R_L$, qui a $u_s$ à ses bornes.` },
          { f: String.raw`i_e = \frac{u_e}{Z_{i1}} \qquad i_s = \frac{u_s}{R_L}` },
        ] },
      { t: String.raw`Faire le rapport et reconnaître le gain en tension`,
        b: [
          { f: String.raw`A_{i,TOT,L} = \frac{i_s}{i_e} = \frac{u_s}{R_L} \times \frac{Z_{i1}}{u_e} = \frac{u_s}{u_e} \times \frac{Z_{i1}}{R_L} = A_{V,TOT,L}\,\frac{Z_{i1}}{R_L}` },
          { f: String.raw`A_{i,TOT,L} = 2\,000 \times \frac{9}{2} = 2\,000 \times 4{,}5 = 9\,000`, n: String.raw`Il faut le gain en tension avec charge, puisque $i_s$ circule dans $R_L$.` },
        ] },
    ],
    '3.3': [
      { t: String.raw`De la source à l'entrée : encore un pont diviseur`,
        b: [
          { p: String.raw`À gauche du schéma, $u_g$ se partage entre $R_g$ et $Z_{i1}$. $u_e$ est la part prise par $Z_{i1}$.` },
          { f: String.raw`u_e = \frac{Z_{i1}}{R_g + Z_{i1}}\,u_g = \frac{9}{1 + 9} \times 1\ \mathrm{mV} = 0{,}9\ \mathrm{mV}` },
        ] },
      { t: String.raw`La sortie et sa phase`,
        b: [
          { f: String.raw`u_s = A_{V,TOT,L}\,u_e = 2\,000 \times 0{,}9\ \mathrm{mV} = 1\,800\ \mathrm{mV} = 1{,}8\ \mathrm{V}`, n: String.raw`$R_L$ est branchée : c'est le gain avec charge qu'il faut.` },
          { p: String.raw`Le gain total est positif : chaque étage inverse, deux inversions se compensent. La sortie est en phase avec l'entrée.` },
          { warn: String.raw`Le gain $2\,000$ est défini par rapport à $u_e$, pas à $u_g$. Multiplier directement $1\ \mathrm{mV}$ par $2\,000$ oublie la perte dans $R_g$.` },
        ] },
    ],
  },
};

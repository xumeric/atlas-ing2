// DS blancs d'électronique fondamentale : TD4 (diode Zener), TD5 (polarisation du bipolaire), TD6 (bipolaire en dynamique).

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
// Diode Zener verticale, cathode en haut (bornes en y - 9 et y + 9).
const ZEN = (x, y) => `<path d="M${x - 10} ${y + 9}L${x + 10} ${y + 9}L${x} ${y - 9}Z"/>` + P(x - 15, y - 4, x - 10, y - 9, x + 10, y - 9, x + 15, y - 14);
// LED verticale, anode en haut (bornes en y - 9 et y + 9).
const LED = (x, y) => `<path d="M${x - 10} ${y - 9}L${x + 10} ${y - 9}L${x} ${y + 9}Z"/>` + P(x - 10, y + 9, x + 10, y + 9)
  + P(x + 15, y + 2, x + 24, y - 7) + HEAD(x + 26, y - 9, 1, -1, 5) + P(x + 15, y + 10, x + 24, y + 1) + HEAD(x + 26, y - 1, 1, -1, 5);
// Transistor NPN : (x, y) = milieu du trait de base. Bornes : B (x - 20, y), C (x + 20, y - 30), E (x + 20, y + 30).
const NPN = (x, y) => P(x - 20, y, x, y) + P(x, y - 14, x, y + 14) + P(x, y - 6, x + 20, y - 20, x + 20, y - 30)
  + P(x, y + 6, x + 20, y + 20, x + 20, y + 30) + HEAD(x + 19, y + 19.3, 20, 14, 9);
const SVG = (vb, s, t) => `<svg viewBox="${vb}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.join('')}</g><g fill="currentColor" stroke="none" font-size="13">${t.join('')}</g></svg>`;

/* ---------- Schémas ---------- */
// Régulateur à diode Zener : source, R série, Zener (une ou deux en série) en parallèle sur la charge.
function regulateur({ src, ac = false, r, z, rl, nz = 1 }) {
  const s = [SRC(80, 125, ac), P(80, 110, 80, 50, 175, 50), RH(195, 50), P(215, 50, 430, 50, 430, 100), RV(430, 120), P(430, 140, 430, 190), GND(430, 190),
    P(80, 140, 80, 190), GND(80, 190), DOT(300, 50), GND(300, 190), CUR(125, 50, 'r'), CUR(362, 50, 'r'), CUR(300, 66, 'd')];
  const t = [T(58, 129, src, 'end'), T(195, 33, r, 'middle'), T(128, 38, 'I_{R}', 'middle', ACC), T(366, 38, 'I_{L}', 'middle', ACC), T(311, 78, 'I_{Z}', 'start', ACC),
    T(300, 38, 'A', 'middle'), T(416, 124, rl, 'end'), T(453, 104, '+'), T(453, 148, '−'), T(466, 126, 'u_{L}')];
  if (nz === 1) { s.push(P(300, 50, 300, 111), ZEN(300, 120), P(300, 129, 300, 190)); t.push(T(279, 126, z, 'end')); }
  else { s.push(P(300, 50, 300, 96), ZEN(300, 105), P(300, 114, 300, 141), ZEN(300, 150), P(300, 159, 300, 190)); t.push(T(279, 110, 'D_{1} : ' + z, 'end'), T(279, 155, 'D_{2} : ' + z, 'end')); }
  return SVG('-25 0 530 212', s, t);
}

// Famille « émetteur commun » : polarisation par la base (rb) ou par pont (r1, r2), avec ou sans résistance(s) d'émetteur, avec ou sans condensateurs.
function ec({ vcc, rb, r1, r2, rc, re, re2, c1, c2, ce, cur }) {
  const two = !!re2, gy = two ? 312 : re ? 270 : r2 ? 250 : 215;
  const s = [P(175, 36, 340, 36), TERM(343, 36), P(290, 36, 290, 58), RV(290, 78), P(290, 98, 290, 120), NPN(270, 150),
    P(175, 36, 175, 70), RV(175, 90), P(175, 110, 175, 150, 250, 150), GND(290, gy)];
  const t = [T(352, 40, vcc), T(277, 82, rc, 'end'), T(162, 94, rb || r1, 'end')];
  if (r2) { const ym = Math.round((150 + gy) / 2); s.push(DOT(175, 150), P(175, 150, 175, ym - 20), RV(175, ym), P(175, ym + 20, 175, gy), GND(175, gy)); t.push(T(162, ym + 4, r2, 'end')); }
  if (two) {
    s.push(P(290, 180, 290, 194), RV(290, 214), P(290, 234, 290, 258), RV(290, 278), P(290, 298, 290, gy), DOT(290, 186), DOT(290, 246));
    t.push(T(303, 218, re), T(303, 282, re2), T(279, 192, 'E_{1}', 'end'), T(279, 251, 'E_{2}', 'end'));
  } else if (re) { s.push(P(290, 180, 290, 196), RV(290, 216), P(290, 236, 290, gy)); t.push(T(303, 220, re)); }
  else s.push(P(290, 180, 290, gy));
  if (ce) { const y0 = 186, ym = Math.round((y0 + gy) / 2); s.push(P(290, y0, 395, y0, 395, ym - 4), CV(395, ym), P(395, ym + 4, 395, gy), GND(395, gy)); t.push(T(412, ym + 4, 'C_{E}')); }
  if (c1) { s.push(TERM(75, 150), P(78, 150, 126, 150), CH(130, 150), P(134, 150, 175, 150), DOT(175, 150)); t.push(T(130, 130, 'C_{1}', 'middle'), T(66, 154, 'u_{e}', 'end')); }
  if (c2) { s.push(DOT(290, 110), P(290, 110, 366, 110), CH(370, 110), P(374, 110, 427, 110), TERM(430, 110)); t.push(T(370, 90, 'C_{2}', 'middle'), T(440, 114, 'u_{s}')); }
  if (cur) {
    s.push(CUR(212, 150, 'r'), CUR(290, 106, 'd')); t.push(T(215, 139, 'I_{B}', 'middle', ACC), T(301, 116, 'I_{C}', 'start', ACC));
    if (!two) { const ye = re ? 249 : 192; s.push(CUR(290, ye, 'd')); t.push(T(301, ye + 10, 'I_{E}', 'start', ACC)); }
  }
  return SVG(`${c1 ? 15 : 25} 0 470 ${gy + 22}`, s, t);
}

// Schéma équivalent petits signaux (modèle r_E) de l'émetteur commun polarisé par la base.
function petitsSignaux() {
  const s = [TERM(50, 50), TERM(50, 170), P(53, 50, 200, 50, 200, 90), RV(200, 110), P(200, 130, 200, 170), DOT(120, 50), P(120, 50, 120, 90), RV(120, 110), P(120, 130, 120, 170), DOT(120, 170),
    DOT(200, 170), P(53, 170, 527, 170), P(275, 170, 275, 180), GND(275, 180), DOT(275, 170), CUR(160, 50, 'r'),
    `<path d="M350 92L366 110L350 128L334 110Z"/>`, P(350, 101, 350, 114), HEAD(350, 121, 0, 1, 7), P(350, 92, 350, 50, 527, 50), P(350, 128, 350, 170), DOT(350, 170),
    DOT(410, 50), P(410, 50, 410, 90), RV(410, 110), P(410, 130, 410, 170), DOT(410, 170), DOT(470, 50), P(470, 50, 470, 90), RV(470, 110), P(470, 130, 470, 170), DOT(470, 170), TERM(530, 50), TERM(530, 170)];
  const t = [T(40, 72, '+', 'end'), T(40, 158, '−', 'end'), T(38, 115, 'u_{e}', 'end'), T(133, 115, 'R_{B}'), T(213, 115, '(~β~ + 1) r_{E}'), T(162, 38, 'i_{b}', 'middle', ACC),
    T(200, 38, 'B', 'middle'), T(350, 38, 'C', 'middle'), T(288, 190, 'E'), T(327, 115, '~β~ i_{b}', 'end'), T(423, 115, 'r_{o}'), T(483, 115, 'R_{C}'), T(540, 72, '+'), T(540, 158, '−'), T(540, 115, 'u_{s}')];
  return SVG('0 0 570 204', s, t);
}

/* ---------- TD4 : schémas ---------- */
const svgZenerAC = regulateur({ src: 'u_{e}', ac: true, r: '~R~ = 100 Ω', z: 'D_{Z}', rl: 'R_{L} = 400 Ω' });
const svgStab = regulateur({ src: '~E~', r: '~R~ = 100 Ω', z: 'V_{Z} = 6 V', rl: 'R_{L}' });
const svgTransfertCircuit = regulateur({ src: '~E~', r: '~R~', z: 'V_{Z} = 9 V', rl: 'R_{L} = 300 Ω' });
const svgDeuxZener = regulateur({ src: '~E~', r: '~R~', z: '6 V', rl: 'R_{L} = 400 Ω', nz: 2 });
const svgTransfert = SVG('0 0 500 212', [
  P(60, 180, 462, 180), HEAD(470, 180, 1, 0), P(60, 180, 60, 26), HEAD(60, 18, 0, -1),
  PC('currentColor', '4 4', 285, 180, 285, 45, 60, 45), P(420, 180, 420, 185),
  PC(ACC, null, 60, 180, 285, 45, 420, 45), DOT(285, 45, ACC),
], [
  T(478, 184, '~E~'), T(60, 12, 'u_{L}', 'middle'), T(52, 49, '9 V', 'end'), T(52, 184, '0', 'end'), T(285, 198, '11,25 V', 'middle'), T(420, 198, '18 V', 'middle'),
  T(150, 150, 'Zener bloquée :'), T(150, 167, 'pente 0,8'), T(352, 34, 'régulation : u_{L} = 9 V', 'middle'),
]);

/* ---------- TD5 : schémas ---------- */
const svgBase = ec({ vcc: 'V_{CC} = 5 V', rb: 'R_{B} = 86 kΩ', rc: 'R_{C} = 480 Ω', cur: true });
const svgRE = ec({ vcc: 'V_{CC} = 10 V', rb: 'R_{B} = 83 kΩ', rc: 'R_{C} = 400 Ω', re: 'R_{E} = 100 Ω', cur: true });
const svgPont = ec({ vcc: 'V_{CC} = 6 V', r1: 'R_{1} = 20 kΩ', r2: 'R_{2} = 5 kΩ', rc: 'R_{C} = 240 Ω', cur: true });
const svgCharge = SVG('0 0 480 244', [
  P(60, 215, 392, 215), HEAD(400, 215, 1, 0), P(60, 215, 60, 34), HEAD(60, 26, 0, -1),
  PC(SUN, null, 60, 215, 72, 151, 76, 138, 86, 135, 376, 135),
  PC(ACC, null, 60, 48, 360, 215), PC(ACC, '6 4', 60, 148, 360, 215),
  DOT(216, 135, ACC), DOT(72, 151, ACC), P(360, 215, 360, 220), P(55, 48, 60, 48), P(55, 148, 60, 148),
], [
  T(408, 219, 'V_{CE}'), T(60, 18, 'I_{C}', 'middle'), T(360, 235, '5 V', 'middle'), T(60, 235, '0', 'middle'), T(50, 52, '10,4 mA', 'end'), T(50, 152, '4,2 mA', 'end'),
  T(222, 127, 'Q_{1}'), T(80, 172, 'Q_{2}'), T(262, 62, 'Q_{1} : 2,6 V ; 5 mA'), T(262, 82, 'Q_{2} : 0,2 V ; 4 mA'),
  T(128, 72, 'R_{C} = 480 Ω', 'start', ACC), T(116, 203, 'R_{C} = 1,2 kΩ', 'start', ACC), T(384, 139, 'I_{B} = 50 µA', 'start', SUN),
]);
const svgLed = SVG('-8 0 460 250', [
  `<rect x="52" y="148" width="88" height="44" stroke-dasharray="5 4"/>`, P(140, 170, 175, 170), RH(195, 170), P(215, 170, 250, 170), NPN(270, 170),
  TERM(290, 18), P(290, 21, 290, 32), RV(290, 52), P(290, 72, 290, 84), LED(290, 93), P(290, 102, 290, 140), P(290, 200, 290, 226), GND(290, 226), CUR(227, 170, 'r'), CUR(290, 120, 'd'),
], [
  T(96, 166, 'sortie', 'middle'), T(96, 182, 'logique', 'middle'), T(195, 154, 'R_{B}', 'middle'), T(232, 190, 'I_{B}', 'middle', ACC), T(301, 22, 'V_{CC} = 5 V'), T(277, 56, 'R_{C}', 'end'),
  T(272, 97, 'LED', 'end'), T(326, 100, 'V_{d} = 2 V'), T(301, 130, 'I_{C}', 'start', ACC),
]);
const svgBallast = SVG('27 0 460 284', [
  P(175, 36, 340, 36), TERM(343, 36), P(175, 36, 175, 70), RV(175, 90), P(175, 110, 175, 191), ZEN(175, 200), P(175, 209, 175, 262), GND(175, 262), DOT(175, 150), P(175, 150, 250, 150),
  NPN(270, 150), P(290, 120, 290, 36), DOT(290, 36), P(290, 180, 290, 206), RV(290, 226), P(290, 246, 290, 262), GND(290, 262),
  CUR(175, 50, 'd'), CUR(175, 166, 'd'), CUR(212, 150, 'r'), CUR(290, 187, 'd'),
], [
  T(352, 40, 'V_{CC} = 9 V'), T(162, 94, 'R_{1} = 430 Ω', 'end'), T(155, 204, 'V_{Z} = 4,7 V', 'end'), T(303, 230, 'R_{L} = 200 Ω'), T(163, 58, 'I_{R1}', 'end', ACC), T(163, 176, 'I_{Z}', 'end', ACC),
  T(215, 139, 'I_{B}', 'middle', ACC), T(301, 197, 'I_{L}', 'start', ACC), T(184, 144, 'B'), T(277, 190, 'E', 'end'),
]);

/* ---------- TD6 : schémas ---------- */
const svgCouplage = SVG('-30 0 460 192', [
  SRC(70, 115, true), P(70, 100, 70, 50, 120, 50), RH(140, 50), P(160, 50, 216, 50), CH(220, 50), P(224, 50, 290, 50, 290, 85), RV(290, 105), P(290, 125, 290, 165), GND(290, 165), P(70, 130, 70, 165), GND(70, 165),
], [T(48, 119, 'u_{e}', 'end'), T(140, 33, 'R_{g} = 1 kΩ', 'middle'), T(220, 28, '~C~', 'middle'), T(303, 109, '~R~ = 7 kΩ')]);
const svgDecouplage = SVG('-30 0 460 192', [
  SRC(70, 115, true), P(70, 100, 70, 50, 120, 50), RH(140, 50), P(160, 50, 320, 50, 320, 101), CV(320, 105), P(320, 109, 320, 165), GND(320, 165), DOT(240, 50), P(240, 50, 240, 85), RV(240, 105), P(240, 125, 240, 165), GND(240, 165),
  P(70, 130, 70, 165), GND(70, 165),
], [T(48, 119, 'u_{e}', 'end'), T(140, 33, 'R_{1} = 2 kΩ', 'middle'), T(240, 38, 'A', 'middle'), T(227, 109, 'R_{2} = 2 kΩ', 'end'), T(338, 109, '~C~')]);
const svgEC1 = ec({ vcc: 'V_{CC} = 15 V', rb: 'R_{B} = 550 kΩ', rc: 'R_{C} = 4 kΩ', c1: true, c2: true });
const svgEC2 = ec({ vcc: 'V_{CC} = 10 V', r1: 'R_{1} = 100 kΩ', r2: 'R_{2} = 25 kΩ', rc: 'R_{C} = 4 kΩ', re: 'R_{E1}', re2: 'R_{E2}', c1: true, c2: true, ce: true });
const svgPS = petitsSignaux();
const svgCascade = SVG('0 0 620 172', [
  SRC(50, 90, true), P(50, 75, 50, 50, 90, 50), RH(110, 50), P(130, 50, 200, 50), P(50, 105, 50, 130, 200, 130), P(120, 130, 120, 140), GND(120, 140), DOT(120, 130),
  `<rect x="200" y="30" width="110" height="120"/>`, `<rect x="350" y="30" width="110" height="120"/>`, P(310, 50, 350, 50), P(310, 130, 350, 130),
  P(460, 50, 530, 50, 530, 70), RV(530, 90), P(530, 110, 530, 130, 460, 130), CUR(155, 50, 'r'), CUR(488, 50, 'r'),
], [
  T(28, 94, 'u_{g}', 'end'), T(110, 31, 'R_{g} = 1 kΩ', 'middle'), T(160, 38, 'i_{e}', 'middle', ACC), T(172, 70, '+', 'middle'), T(172, 95, 'u_{e}', 'middle'), T(172, 122, '−', 'middle'),
  T(255, 22, 'étage 1', 'middle'), T(255, 70, 'Z_{i1} = 9 kΩ', 'middle'), T(255, 95, 'Z_{o1} = 1 kΩ', 'middle'), T(255, 120, 'A_{v1} = −50', 'middle'),
  T(405, 22, 'étage 2', 'middle'), T(405, 70, 'Z_{i2} = 4 kΩ', 'middle'), T(405, 95, 'Z_{o2} = 2 kΩ', 'middle'), T(405, 120, 'A_{v2} = −100', 'middle'),
  T(492, 38, 'i_{s}', 'middle', ACC), T(512, 72, '+', 'end'), T(512, 95, 'u_{s}', 'end'), T(512, 120, '−', 'end'), T(545, 94, 'R_{L} = 2 kΩ'),
]);

export default {
  /* ================================================================== */
  /* TD4 : la diode Zener                                               */
  /* ================================================================== */
  'elec-td4': {
    chapter: 'elec-3',
    td: 'TD4',
    title: String.raw`Diode Zener : modèles et régulation de tension`,
    intro: String.raw`Ce DS vérifie que tu sais modéliser une Zener dans ses deux sens de conduction et mener un calcul de régulation complet : limites de charge, limites de la tension d'entrée, seuil de régulation, caractéristique de transfert et choix de la résistance série.`,
    calc: false,
    exos: [
      {
        t: String.raw`Une Zener sous tension positive, puis négative`,
        from: String.raw`dans l'esprit du TD4, exercices 4.1 et 4.5`,
        enonce: [
          { p: String.raw`Un générateur de tension $u_e$ alimente, à travers $R = 100\ \Omega$, une diode Zener $D_Z$ placée en parallèle sur une charge $R_L = 400\ \Omega$. La cathode de la Zener est reliée au nœud A, son anode à la masse.` },
          { svg: svgZenerAC, cap: String.raw`Les courants sont comptés positivement dans le sens des flèches. $u_L$ est la tension du nœud A par rapport à la masse.` },
          { p: String.raw`La Zener est idéale (résistances internes nulles) : tension Zener $V_Z = 6\ \mathrm{V}$, tension de seuil en direct $V_S = 0{,}6\ \mathrm{V}$.` },
        ],
        q: [
          { q: String.raw`Donne le modèle idéal de la Zener dans ses trois états : passante en inverse, passante en direct, bloquée. Pour chaque état, précise la valeur de $u_L$ (ou l'intervalle où elle se trouve) et le signe de $I_Z$.`, pts: 1,
            corr: [
              { list: [
                String.raw`Passante en inverse (effet Zener, le courant descend de la cathode vers l'anode) : elle se comporte comme une source de tension, $u_L = +V_Z = 6\ \mathrm{V}$ et $I_Z \gt 0$.`,
                String.raw`Passante en direct (le courant monte de l'anode vers la cathode) : c'est une diode ordinaire, $u_L = -V_S = -0{,}6\ \mathrm{V}$ et $I_Z \lt 0$.`,
                String.raw`Bloquée : interrupteur ouvert, $I_Z = 0$. Cet état n'est possible que si $-V_S \lt u_L \lt V_Z$, soit $-0{,}6\ \mathrm{V} \lt u_L \lt 6\ \mathrm{V}$.`,
              ] },
            ],
            crit: String.raw`Les deux états passants avec la bonne tension (0,5), l'état bloqué avec son intervalle et les signes de $I_Z$ (0,5).` },
          { q: String.raw`On règle $u_e = +10\ \mathrm{V}$. Montre que la Zener conduit en inverse, puis calcule $u_L$, $I_R$, $I_L$ et $I_Z$.`, pts: 1.5,
            corr: [
              { p: String.raw`Raisonnement par l'absurde : suppose la Zener bloquée. Elle est alors un circuit ouvert et $R$, $R_L$ forment un pont diviseur.` },
              { f: String.raw`u_L = u_e\,\frac{R_L}{R + R_L} = 10 \times \frac{400}{500} = 8\ \mathrm{V} \gt V_Z` },
              { p: String.raw`C'est impossible : une Zener bloquée ne supporte pas plus de $V_Z$. Elle conduit donc en inverse et impose $u_L = V_Z = 6\ \mathrm{V}$.` },
              { f: String.raw`I_R = \frac{u_e - V_Z}{R} = \frac{4}{100} = 40\ \mathrm{mA} \qquad I_L = \frac{V_Z}{R_L} = \frac{6}{400} = 15\ \mathrm{mA}` },
              { f: String.raw`I_Z = I_R - I_L = 40 - 15 = 25\ \mathrm{mA}`, n: String.raw`Loi des nœuds en A.` },
              { warn: String.raw`$I_Z$ n'est pas $I_R$ : la charge prend sa part du courant. L'erreur classique est d'oublier $I_L$.` },
            ],
            crit: String.raw`Test de l'état de la Zener (0,5), $u_L = 6\ \mathrm{V}$ et $I_R = 40\ \mathrm{mA}$ (0,5), $I_L = 15\ \mathrm{mA}$ et $I_Z = 25\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`On règle maintenant $u_e = -10\ \mathrm{V}$. Dans quel état est la Zener ? Calcule $u_L$ et le courant qui traverse la Zener (valeur et sens).`, pts: 1,
            corr: [
              { p: String.raw`Si la Zener était bloquée, le diviseur donnerait $u_L = -8\ \mathrm{V}$, bien en dessous de $-V_S$ : impossible. La Zener conduit en direct et impose $u_L = -V_S = -0{,}6\ \mathrm{V}$.` },
              { f: String.raw`I_R = \frac{u_e - u_L}{R} = \frac{-10 + 0{,}6}{100} = -94\ \mathrm{mA} \qquad I_L = \frac{u_L}{R_L} = \frac{-0{,}6}{400} = -1{,}5\ \mathrm{mA}` },
              { f: String.raw`I_Z = I_R - I_L = -94 + 1{,}5 = -92{,}5\ \mathrm{mA}` },
              { p: String.raw`Le signe moins dit que le courant réel va de l'anode vers la cathode : $92{,}5\ \mathrm{mA}$ traversent la Zener en direct.` },
            ],
            crit: String.raw`État passant en direct et $u_L = -0{,}6\ \mathrm{V}$ (0,5), courant de $92{,}5\ \mathrm{mA}$ avec son sens (0,5).` },
          { q: String.raw`Pour quelles valeurs de $u_e$ la Zener est-elle bloquée ? Donne alors $u_L$ en fonction de $u_e$. Décris ensuite l'allure de $u_L(t)$ quand $u_e$ est une sinusoïde d'amplitude $10\ \mathrm{V}$.`, pts: 1,
            corr: [
              { p: String.raw`Zener bloquée : $u_L = u_e\,\dfrac{R_L}{R + R_L} = 0{,}8\,u_e$. Elle reste bloquée tant que $-V_S \lt 0{,}8\,u_e \lt V_Z$.` },
              { f: String.raw`-\frac{0{,}6}{0{,}8} \lt u_e \lt \frac{6}{0{,}8} \quad\Longleftrightarrow\quad -0{,}75\ \mathrm{V} \lt u_e \lt 7{,}5\ \mathrm{V}` },
              { p: String.raw`Avec une sinusoïde d'amplitude $10\ \mathrm{V}$ : $u_L$ suit $0{,}8\,u_e$ entre ces deux seuils. Elle est écrêtée à $+6\ \mathrm{V}$ tant que $u_e \gt 7{,}5\ \mathrm{V}$, et à $-0{,}6\ \mathrm{V}$ tant que $u_e \lt -0{,}75\ \mathrm{V}$. L'alternance négative est donc presque entièrement rabotée.` },
            ],
            crit: String.raw`Les deux seuils $-0{,}75\ \mathrm{V}$ et $7{,}5\ \mathrm{V}$ (0,5), $u_L = 0{,}8\,u_e$ et l'écrêtage à $+6\ \mathrm{V}$ et $-0{,}6\ \mathrm{V}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Stabilisateur : charge variable, puis entrée variable`,
        from: String.raw`dans l'esprit du TD4, exercice 4.2`,
        enonce: [
          { p: String.raw`On étudie le régulateur ci-dessous. La Zener est idéale, de tension $V_Z = 6\ \mathrm{V}$. Elle régule dès qu'un courant la traverse ($I_{Z,min} = 0$) et supporte au plus $I_{Z,max} = 90\ \mathrm{mA}$. La résistance série vaut $R = 100\ \Omega$.` },
          { svg: svgStab, cap: String.raw`Régulateur de tension à diode Zener.` },
          { list: [
            String.raw`Partie 1 (questions 1 à 3), régulation aval : $E = 18\ \mathrm{V}$ est fixe et la charge $R_L$ varie.`,
            String.raw`Partie 2 (questions 4 à 6), régulation amont : $R_L = 150\ \Omega$ est fixe et la tension $E$ varie.`,
          ] },
        ],
        q: [
          { q: String.raw`Partie 1. La Zener régule. Calcule le courant $I_R$. Dépend-il de $R_L$ ?`, pts: 1,
            corr: [
              { p: String.raw`Tant que la Zener régule, la tension au nœud A vaut $V_Z$. La loi d'Ohm sur $R$ donne :` },
              { f: String.raw`I_R = \frac{E - V_Z}{R} = \frac{18 - 6}{100} = 120\ \mathrm{mA}` },
              { p: String.raw`$I_R$ ne dépend ni de $R_L$ ni de $I_Z$ : il est fixé par $E$, $V_Z$ et $R$. C'est sa répartition entre la Zener et la charge qui change.` },
            ],
            crit: String.raw`Expression (0,5), valeur $120\ \mathrm{mA}$ et indépendance vis-à-vis de $R_L$ (0,5).` },
          { q: String.raw`Écris la loi des nœuds en A. Déduis-en les valeurs minimale et maximale du courant $I_L$ pour lesquelles la tension reste régulée sans détruire la Zener.`, pts: 1,
            corr: [
              { f: String.raw`I_R = I_Z + I_L \quad\Longrightarrow\quad I_L = I_R - I_Z` },
              { list: [
                String.raw`$I_L$ est minimal quand la Zener prend le plus de courant possible : $I_{L,min} = I_R - I_{Z,max} = 120 - 90 = 30\ \mathrm{mA}$.`,
                String.raw`$I_L$ est maximal quand la Zener ne prend plus rien : $I_{L,max} = I_R - I_{Z,min} = 120 - 0 = 120\ \mathrm{mA}$.`,
              ] },
            ],
            crit: String.raw`Loi des nœuds (0,5), $I_{L,min} = 30\ \mathrm{mA}$ et $I_{L,max} = 120\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`Déduis-en $R_{L,min}$ et $R_{L,max}$. Que se passe-t-il si $R_L$ sort de cet intervalle, par le bas puis par le haut ?`, pts: 1.5,
            corr: [
              { p: String.raw`La charge est sous la tension $V_Z$ : $R_L = \dfrac{V_Z}{I_L}$. La plus petite résistance correspond au plus grand courant.` },
              { f: String.raw`R_{L,min} = \frac{V_Z}{I_{L,max}} = \frac{6}{0{,}12} = 50\ \Omega \qquad R_{L,max} = \frac{V_Z}{I_{L,min}} = \frac{6}{0{,}03} = 200\ \Omega` },
              { list: [
                String.raw`$R_L \lt 50\ \Omega$ : la charge réclame plus que $I_R$, la Zener se bloque. Il reste un pont diviseur, $u_L \lt V_Z$ : plus de régulation.`,
                String.raw`$R_L \gt 200\ \Omega$ : la charge prend moins de $30\ \mathrm{mA}$, la Zener doit écouler plus de $90\ \mathrm{mA}$ : elle est détruite.`,
              ] },
              { warn: String.raw`Ne croise pas les indices : $R_{L,min}$ va avec $I_{L,max}$ et $R_{L,max}$ avec $I_{L,min}$.` },
            ],
            crit: String.raw`$R_{L,min} = 50\ \Omega$ (0,5), $R_{L,max} = 200\ \Omega$ (0,5), les deux conséquences (0,5).` },
          { q: String.raw`Partie 2. Avec $R_L = 150\ \Omega$, calcule $I_L$, puis les valeurs minimale et maximale de $I_R$ compatibles avec la régulation.`, pts: 1,
            corr: [
              { f: String.raw`I_L = \frac{V_Z}{R_L} = \frac{6}{150} = 40\ \mathrm{mA}`, n: String.raw`Cette fois c'est $I_L$ qui est fixe.` },
              { f: String.raw`I_{R,min} = I_{Z,min} + I_L = 0 + 40 = 40\ \mathrm{mA}` },
              { f: String.raw`I_{R,max} = I_{Z,max} + I_L = 90 + 40 = 130\ \mathrm{mA}` },
            ],
            crit: String.raw`$I_L = 40\ \mathrm{mA}$ (0,5), $I_{R,min} = 40\ \mathrm{mA}$ et $I_{R,max} = 130\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`Déduis-en la plage de variation de $E$ pour laquelle la tension de sortie est régulée sans destruction de la Zener.`, pts: 1,
            corr: [
              { p: String.raw`Loi des mailles : $E = R\,I_R + V_Z$.` },
              { f: String.raw`E_{min} = R\,I_{R,min} + V_Z = 100 \times 0{,}04 + 6 = 10\ \mathrm{V}` },
              { f: String.raw`E_{max} = R\,I_{R,max} + V_Z = 100 \times 0{,}13 + 6 = 19\ \mathrm{V}` },
              { p: String.raw`La tension est régulée pour $10\ \mathrm{V} \le E \le 19\ \mathrm{V}$.` },
            ],
            crit: String.raw`Loi des mailles (0,5), $E_{min} = 10\ \mathrm{V}$ et $E_{max} = 19\ \mathrm{V}$ (0,5).` },
          { q: String.raw`La charge est débranchée alors que $E = E_{max}$. Calcule $I_Z$ et conclus. Quelle nouvelle valeur de $E_{max}$ protège la Zener dans tous les cas ?`, pts: 1.5,
            corr: [
              { p: String.raw`Sans charge, $I_L = 0$ : tout le courant de $R$ passe dans la Zener.` },
              { f: String.raw`I_Z = I_R = \frac{E_{max} - V_Z}{R} = \frac{19 - 6}{100} = 130\ \mathrm{mA} \gt I_{Z,max} = 90\ \mathrm{mA}` },
              { p: String.raw`La Zener est détruite. Pour la protéger même à vide, il faut $I_Z \le I_{Z,max}$ avec $I_L = 0$ :` },
              { f: String.raw`E_{max} = V_Z + R\,I_{Z,max} = 6 + 100 \times 0{,}09 = 15\ \mathrm{V}` },
            ],
            crit: String.raw`$I_Z = 130\ \mathrm{mA}$ (0,5), conclusion sur la destruction (0,5), nouvelle limite $15\ \mathrm{V}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Seuil de régulation, caractéristique de transfert et Zener réelle`,
        from: String.raw`dans l'esprit du TD4, exercices 4.3, 4.4 et 4.6`,
        enonce: [
          { p: String.raw`Même montage, autres valeurs : $V_Z = 9\ \mathrm{V}$ et $R_L = 300\ \Omega$. La résistance $R$ est inconnue. La tension $E$ est une tension redressée et filtrée qui peut varier. La Zener est idéale, sauf à la question 5.` },
          { svg: svgTransfertCircuit, cap: String.raw`Régulateur étudié. La valeur de $R$ est à déterminer.` },
        ],
        q: [
          { q: String.raw`Pour $E = 6\ \mathrm{V}$, on mesure $I_R = 16\ \mathrm{mA}$. Dans quel état est la Zener ? Déduis-en $R$. On donne $6 / 0{,}016 = 375$.`, pts: 1,
            corr: [
              { p: String.raw`Avec $E = 6\ \mathrm{V}$, la tension aux bornes de la Zener ne peut pas atteindre $V_Z = 9\ \mathrm{V}$ : elle est bloquée ($I_Z = 0$). $R$ et $R_L$ sont en série et parcourues par le même courant.` },
              { f: String.raw`E = (R + R_L)\,I_R \quad\Longrightarrow\quad R = \frac{E}{I_R} - R_L = 375 - 300 = 75\ \Omega` },
              { warn: String.raw`Écrire $R = \dfrac{E - V_Z}{I_R}$ serait faux ici : la Zener ne régule pas, la tension au nœud A n'est pas $V_Z$. Le résultat négatif doit t'alerter.` },
            ],
            crit: String.raw`Zener bloquée, justifié (0,5), $R = 75\ \Omega$ (0,5).` },
          { q: String.raw`À partir de quelle valeur de $E$ la tension de sortie est-elle régulée ?`, pts: 1,
            corr: [
              { p: String.raw`La Zener commence à conduire quand la tension du pont diviseur atteint $V_Z$ :` },
              { f: String.raw`E\,\frac{R_L}{R + R_L} \ge V_Z \quad\Longleftrightarrow\quad E \ge V_Z\,\frac{R + R_L}{R_L} = 9 \times \frac{375}{300} = 11{,}25\ \mathrm{V}` },
            ],
            crit: String.raw`Condition sur le pont diviseur (0,5), $E_{seuil} = 11{,}25\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Trace la caractéristique de transfert $u_L = f(E)$ pour $E$ variant de $0$ à $18\ \mathrm{V}$. Indique la pente de la première partie et les coordonnées du point de cassure.`, pts: 1,
            corr: [
              { list: [
                String.raw`Pour $E \lt 11{,}25\ \mathrm{V}$ : Zener bloquée, $u_L = \dfrac{R_L}{R + R_L}\,E = 0{,}8\,E$. C'est une droite passant par l'origine, de pente $0{,}8$.`,
                String.raw`Pour $E \ge 11{,}25\ \mathrm{V}$ : Zener passante, $u_L = V_Z = 9\ \mathrm{V}$. C'est un palier horizontal.`,
                String.raw`Point de cassure : $(11{,}25\ \mathrm{V}\ ;\ 9\ \mathrm{V})$.`,
              ] },
              { svg: svgTransfert, cap: String.raw`Caractéristique de transfert du régulateur.` },
            ],
            crit: String.raw`Droite de pente 0,8 (0,5), palier à $9\ \mathrm{V}$ à partir de $11{,}25\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Calcule le courant $I_Z$ dans la Zener lorsque $E = 18\ \mathrm{V}$.`, pts: 1,
            corr: [
              { p: String.raw`$E = 18\ \mathrm{V}$ dépasse le seuil : la Zener régule et $u_L = 9\ \mathrm{V}$.` },
              { f: String.raw`I_R = \frac{E - V_Z}{R} = \frac{9}{75} = 120\ \mathrm{mA} \qquad I_L = \frac{V_Z}{R_L} = \frac{9}{300} = 30\ \mathrm{mA}` },
              { f: String.raw`I_Z = I_R - I_L = 90\ \mathrm{mA}` },
            ],
            crit: String.raw`$I_R$ et $I_L$ (0,5), $I_Z = 90\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`On débranche la charge et on tient compte de la résistance Zener $r_Z = 5\ \Omega$. La tension $E$ varie de $13\ \mathrm{V}$ à $17\ \mathrm{V}$. Calcule les valeurs extrêmes de $I_Z$, puis celles de la tension aux bornes de la Zener. Commente.`, pts: 1.5,
            corr: [
              { p: String.raw`Zener réelle passante en inverse : source $V_Z$ en série avec $r_Z$. Sans charge, il n'y a qu'une maille : $E$, $R$, $r_Z$ et $V_Z$.` },
              { f: String.raw`I_Z = \frac{E - V_Z}{R + r_Z} \qquad I_{Z,min} = \frac{13 - 9}{80} = 50\ \mathrm{mA} \qquad I_{Z,max} = \frac{17 - 9}{80} = 100\ \mathrm{mA}` },
              { f: String.raw`u_L = V_Z + r_Z\,I_Z \qquad u_{L,min} = 9 + 5 \times 0{,}05 = 9{,}25\ \mathrm{V}` },
              { f: String.raw`u_{L,max} = 9 + 5 \times 0{,}1 = 9{,}5\ \mathrm{V}` },
              { p: String.raw`L'entrée varie de $4\ \mathrm{V}$, la sortie de $0{,}25\ \mathrm{V}$ seulement : la variation est divisée par $\dfrac{R + r_Z}{r_Z} = 16$. La régulation n'est plus parfaite, mais elle reste bonne tant que $r_Z$ est petite devant $R$.` },
            ],
            crit: String.raw`Modèle $V_Z + r_Z\,I_Z$ et maille (0,5), courants $50$ et $100\ \mathrm{mA}$ (0,5), tensions $9{,}25$ et $9{,}5\ \mathrm{V}$ avec commentaire (0,5).` },
        ],
      },
      {
        t: String.raw`Choisir la résistance série`,
        from: String.raw`dans l'esprit du TD4, exercices 4.7 et 4.8`,
        enonce: [
          { p: String.raw`Deux diodes Zener identiques et idéales, de tension $V_Z = 6\ \mathrm{V}$ chacune, sont montées en série. Elles régulent correctement tant que le courant qui les traverse reste compris entre $I_{Z,min} = 10\ \mathrm{mA}$ et $I_{Z,max} = 110\ \mathrm{mA}$.` },
          { svg: svgDeuxZener, cap: String.raw`Régulation avec deux Zener en série.` },
          { p: String.raw`La charge vaut $R_L = 400\ \Omega$ et la tension d'entrée $E$ peut varier entre $20\ \mathrm{V}$ et $26\ \mathrm{V}$. On cherche les valeurs de $R$ qui assurent la régulation sur toute cette plage.` },
        ],
        q: [
          { q: String.raw`Quelle est la tension régulée $u_L$ ? Calcule le courant $I_L$ dans la charge.`, pts: 1,
            corr: [
              { p: String.raw`Les deux Zener sont en série et toutes deux passantes en inverse : leurs tensions s'ajoutent.` },
              { f: String.raw`u_L = V_Z + V_Z = 12\ \mathrm{V} \qquad I_L = \frac{u_L}{R_L} = \frac{12}{400} = 30\ \mathrm{mA}` },
            ],
            crit: String.raw`$u_L = 12\ \mathrm{V}$ (0,5), $I_L = 30\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`Détermine la valeur maximale $R_{max}$ de la résistance série. Précise dans quel cas de fonctionnement tu te places.`, pts: 1,
            corr: [
              { p: String.raw`Si $R$ est trop grande, le courant manque et les Zener décrochent. Le cas le plus défavorable est la tension d'entrée la plus faible, $E_{min} = 20\ \mathrm{V}$ : il doit rester au moins $I_{Z,min}$ dans les Zener.` },
              { f: String.raw`I_R = \frac{E_{min} - u_L}{R} \ge I_{Z,min} + I_L` },
              { f: String.raw`R_{max} = \frac{E_{min} - u_L}{I_{Z,min} + I_L} = \frac{20 - 12}{0{,}01 + 0{,}03} = 200\ \Omega` },
            ],
            crit: String.raw`Cas $E_{min}$ avec $I_{Z,min}$ (0,5), $R_{max} = 200\ \Omega$ (0,5).` },
          { q: String.raw`Détermine de même la valeur minimale $R_{min}$, puis donne la plage de valeurs acceptables pour $R$.`, pts: 1,
            corr: [
              { p: String.raw`Si $R$ est trop petite, le courant est trop fort et les Zener sont détruites. Le cas le plus défavorable est $E_{max} = 26\ \mathrm{V}$ : le courant dans les Zener ne doit pas dépasser $I_{Z,max}$.` },
              { f: String.raw`R_{min} = \frac{E_{max} - u_L}{I_{Z,max} + I_L} = \frac{26 - 12}{0{,}11 + 0{,}03} = \frac{14}{0{,}14} = 100\ \Omega` },
              { p: String.raw`Il faut donc choisir $100\ \Omega \le R \le 200\ \Omega$.` },
              { warn: String.raw`N'oublie pas $I_L$ au dénominateur : $R$ est traversée par $I_Z + I_L$, pas par $I_Z$ seul.` },
            ],
            crit: String.raw`Cas $E_{max}$ avec $I_{Z,max}$ (0,5), $R_{min} = 100\ \Omega$ et plage finale (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 4.2 : Stabilisateur de tension`, find: 'Exercice 4.2 : Stabilisateur de tension', page: 34, lvl: 1,
          why: String.raw`C'est l'exercice type : tu sais mener une régulation aval (limites de la charge) puis amont (limites de l'entrée), et penser à la charge débranchée.` },
        { ref: String.raw`Exercice 4.4 : Régulation de tension`, find: 'Exercice 4.4 : Régulation de tension', page: 38, lvl: 1,
          why: String.raw`Tu sais remplacer la Zener par son modèle idéal puis réel, et voir ce que change la résistance Zener.` },
        { ref: String.raw`Exercice 4.6 : Régulation de tension et caractéristique de transfert`, find: 'Exercice 4.6 : Régulation de tension et caractéristique de transfert', page: 40, lvl: 2,
          why: String.raw`Tu sais repérer quand la Zener est bloquée, trouver le seuil de régulation et tracer la caractéristique de transfert. Pas de corrigé dans le poly : fais-le seul.` },
        { ref: String.raw`Exercice 4.5 : Diode classique et diode Zener`, find: 'Exercice 4.5 : Diode classique et diode Zener', page: 39, lvl: 2,
          why: String.raw`Tu sais raisonner selon le signe de la tension d'entrée, avec une Zener tantôt en direct, tantôt en inverse.` },
        { ref: String.raw`Exercice 4.8 : Régulation de tension`, find: 'Exercice 4.8 : Régulation de tension', page: 41, lvl: 3,
          why: String.raw`Problème inverse : tu sais choisir la résistance série à partir des cas les plus défavorables.` },
      ],
    },
  },

  /* ================================================================== */
  /* TD5 : polarisation du transistor bipolaire                         */
  /* ================================================================== */
  'elec-td5': {
    chapter: 'elec-4',
    td: 'TD5',
    title: String.raw`Polarisation du transistor bipolaire`,
    intro: String.raw`Ce DS vérifie que tu sais trouver le point de polarisation d'un NPN dans les montages du TD (par la base, avec résistance d'émetteur, par pont), décider entre régime linéaire et saturation, dimensionner un transistor en commutation et lire un régulateur à Zener et transistor.`,
    calc: false,
    exos: [
      {
        t: String.raw`Polarisation par la base : linéaire ou saturé ?`,
        from: String.raw`dans l'esprit du TD5, exercice 5.1`,
        enonce: [
          { p: String.raw`On considère l'émetteur commun ci-dessous. Le transistor NPN est au silicium : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$ quand il conduit, $V_{CE,sat} = 0{,}2\ \mathrm{V}$.` },
          { svg: svgBase, cap: String.raw`Émetteur commun polarisé par la base.` },
          { p: String.raw`Aide au calcul : $4{,}3 / 86 = 0{,}05$ et $5 / 0{,}48 \approx 10{,}4$.` },
        ],
        q: [
          { q: String.raw`Montre que le transistor est polarisé dans sa zone de fonctionnement linéaire et calcule son point de polarisation ($I_B$, $I_C$, $V_{CE}$).`, pts: 1.5,
            corr: [
              { p: String.raw`Raisonnement par l'absurde. Hypothèse : le transistor est en régime linéaire, donc $V_{BE} = 0{,}7\ \mathrm{V}$ et $I_C = \beta\,I_B$.` },
              { f: String.raw`V_{CC} - R_B\,I_B - V_{BE} = 0 \quad\Longrightarrow\quad I_B = \frac{V_{CC} - V_{BE}}{R_B} = \frac{4{,}3}{86 \cdot 10^{3}} = 50\ \mu\mathrm{A}`, n: String.raw`Maille de base.` },
              { f: String.raw`I_C = \beta\,I_B = 100 \times 50\ \mu\mathrm{A} = 5\ \mathrm{mA}` },
              { f: String.raw`V_{CE} = V_{CC} - R_C\,I_C = 5 - 480 \times 5 \cdot 10^{-3} = 5 - 2{,}4 = 2{,}6\ \mathrm{V} \gt V_{CE,sat}`, n: String.raw`Maille de collecteur.` },
              { p: String.raw`Le résultat est cohérent avec l'hypothèse : le transistor est bien en régime linéaire. Point de polarisation : $I_B = 50\ \mu\mathrm{A}$, $I_C = 5\ \mathrm{mA}$, $V_{CE} = 2{,}6\ \mathrm{V}$.` },
            ],
            crit: String.raw`$I_B = 50\ \mu\mathrm{A}$ (0,5), $I_C = 5\ \mathrm{mA}$ (0,5), $V_{CE} = 2{,}6\ \mathrm{V}$ comparé à $V_{CE,sat}$ (0,5).` },
          { q: String.raw`On remplace $R_C$ par $1{,}2\ \mathrm{k\Omega}$. Montre que le transistor est saturé, calcule $I_C$ et vérifie que l'égalité $I_C = \beta\,I_B$ n'est plus vraie.`, pts: 1.5,
            corr: [
              { p: String.raw`Même hypothèse de départ. $V_{CC}$, $R_B$ et $V_{BE}$ n'ont pas changé : on aurait encore $I_B = 50\ \mu\mathrm{A}$ et $I_C = 5\ \mathrm{mA}$.` },
              { f: String.raw`V_{CE} = V_{CC} - R_C\,I_C = 5 - 1{,}2 \cdot 10^{3} \times 5 \cdot 10^{-3} = 5 - 6 = -1\ \mathrm{V}` },
              { p: String.raw`Une tension $V_{CE}$ négative est impossible : l'hypothèse est fausse, le transistor est saturé et $V_{CE} = V_{CE,sat} = 0{,}2\ \mathrm{V}$.` },
              { f: String.raw`I_C = \frac{V_{CC} - V_{CE,sat}}{R_C} = \frac{4{,}8}{1{,}2 \cdot 10^{3}} = 4\ \mathrm{mA} \lt \beta\,I_B = 5\ \mathrm{mA}` },
              { warn: String.raw`En saturation, c'est le circuit de collecteur qui fixe $I_C$. Ne garde surtout pas $I_C = \beta\,I_B$.` },
            ],
            crit: String.raw`$V_{CE} = -1\ \mathrm{V}$ impossible donc saturation (0,5), $I_C = 4\ \mathrm{mA}$ (0,5), comparaison avec $\beta\,I_B = 5\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`On revient à $R_C = 480\ \Omega$, mais $R_B$ est maintenant réglable. Calcule le courant de saturation $I_{C,sat}$, puis la condition sur $R_B$ pour que le transistor reste en régime linéaire.`, pts: 1,
            corr: [
              { f: String.raw`I_{C,sat} = \frac{V_{CC} - V_{CE,sat}}{R_C} = \frac{4{,}8}{480} = 10\ \mathrm{mA}` },
              { p: String.raw`Régime linéaire : il faut $I_B \lt I_{B,sat} = \dfrac{I_{C,sat}}{\beta} = 100\ \mu\mathrm{A}$.` },
              { f: String.raw`\frac{V_{CC} - V_{BE}}{R_B} \lt \frac{I_{C,sat}}{\beta} \quad\Longleftrightarrow\quad R_B \gt \frac{\beta\,(V_{CC} - V_{BE})}{I_{C,sat}} = \frac{100 \times 4{,}3}{10 \cdot 10^{-3}} = 43\ \mathrm{k\Omega}` },
            ],
            crit: String.raw`$I_{C,sat} = 10\ \mathrm{mA}$ (0,5), $R_B \gt 43\ \mathrm{k\Omega}$ avec le bon sens de l'inégalité (0,5).` },
          { q: String.raw`Donne l'équation de la droite de charge statique et dis sur quelle caractéristique elle se trace. Pour $R_C = 480\ \Omega$, donne ses deux points extrêmes, puis place sur un croquis les points de polarisation des questions 1 et 2.`, pts: 1,
            corr: [
              { f: String.raw`I_C = \frac{V_{CC} - V_{CE}}{R_C} = -\frac{1}{R_C}\,V_{CE} + \frac{V_{CC}}{R_C}`, n: String.raw`Maille de collecteur. Elle se trace sur la caractéristique de sortie $I_C = f(V_{CE})$.` },
              { list: [
                String.raw`Pour $I_C = 0$ : $V_{CE} = V_{CC} = 5\ \mathrm{V}$ (transistor bloqué).`,
                String.raw`Pour $V_{CE} = 0$ : $I_C = \dfrac{V_{CC}}{R_C} = \dfrac{5}{480} \approx 10{,}4\ \mathrm{mA}$.`,
                String.raw`$Q_1$ ($2{,}6\ \mathrm{V}$ ; $5\ \mathrm{mA}$) est vers le milieu de la droite : zone linéaire. $Q_2$ ($0{,}2\ \mathrm{V}$ ; $4\ \mathrm{mA}$) est sur la droite de charge de $R_C = 1{,}2\ \mathrm{k\Omega}$, collé à l'axe vertical : zone de saturation.`,
              ] },
              { svg: svgCharge, cap: String.raw`Caractéristique de sortie pour $I_B = 50\ \mu\mathrm{A}$ et droites de charge des deux valeurs de $R_C$.` },
            ],
            crit: String.raw`Équation et caractéristique de sortie (0,5), points extrêmes et placement de $Q_1$ et $Q_2$ (0,5).` },
        ],
      },
      {
        t: String.raw`Émetteur commun à résistance d'émetteur`,
        from: String.raw`dans l'esprit du TD5, exercice 5.2, et du DS 2023-2024`,
        enonce: [
          { p: String.raw`On ajoute une résistance d'émetteur. Données du transistor : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$, $V_{CE,sat} = 0{,}2\ \mathrm{V}$.` },
          { svg: svgRE, cap: String.raw`Émetteur commun à résistance d'émetteur.` },
          { p: String.raw`On suppose le transistor en régime linéaire (tu le vérifieras à la question 3). Approximation autorisée dans les applications numériques : $\beta + 1 \approx \beta$, donc $I_E \approx I_C$.` },
        ],
        q: [
          { q: String.raw`Établis l'expression littérale de $I_B$ en fonction de $V_{CC}$, $V_{BE}$, $R_B$, $R_E$ et $\beta$. Calcule ensuite $I_B$, $I_C$ et $I_E$.`, pts: 1.5,
            corr: [
              { f: String.raw`V_{CC} - R_B\,I_B - V_{BE} - R_E\,I_E = 0 \qquad I_E = I_B + I_C = (\beta + 1)\,I_B`, n: String.raw`Maille de base et loi des nœuds.` },
              { f: String.raw`I_B = \frac{V_{CC} - V_{BE}}{R_B + (\beta + 1)\,R_E} \approx \frac{9{,}3}{83 \cdot 10^{3} + 100 \times 100} = \frac{9{,}3}{93 \cdot 10^{3}} = 100\ \mu\mathrm{A}` },
              { f: String.raw`I_C = \beta\,I_B = 10\ \mathrm{mA} \qquad I_E = I_B + I_C \approx 10\ \mathrm{mA}` },
              { warn: String.raw`$R_E$ est traversée par $I_E$, pas par $I_B$ : vue depuis la maille de base, elle compte pour $(\beta + 1)\,R_E$.` },
            ],
            crit: String.raw`Maille de base avec $I_E = (\beta + 1)\,I_B$ (0,5), expression de $I_B$ (0,5), valeurs $100\ \mu\mathrm{A}$ et $10\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`Calcule les potentiels $V_E$, $V_B$ et $V_C$ par rapport à la masse.`, pts: 1,
            corr: [
              { f: String.raw`V_E = R_E\,I_E = 100 \times 10 \cdot 10^{-3} = 1\ \mathrm{V} \qquad V_B = V_E + V_{BE} = 1{,}7\ \mathrm{V}` },
              { f: String.raw`V_C = V_{CC} - R_C\,I_C = 10 - 400 \times 10 \cdot 10^{-3} = 6\ \mathrm{V}` },
            ],
            crit: String.raw`$V_E = 1\ \mathrm{V}$ et $V_B = 1{,}7\ \mathrm{V}$ (0,5), $V_C = 6\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Vérifie que le transistor est bien en amplification en étudiant le signe de la polarisation de ses deux jonctions.`, pts: 0.5,
            corr: [
              { list: [
                String.raw`$V_{BE} = V_B - V_E = 0{,}7\ \mathrm{V} \gt 0$ : la jonction base-émetteur est polarisée en direct.`,
                String.raw`$V_{BC} = V_B - V_C = 1{,}7 - 6 = -4{,}3\ \mathrm{V} \lt 0$ : la jonction base-collecteur est polarisée en inverse.`,
              ] },
              { p: String.raw`Jonction BE en direct et jonction BC en inverse : le transistor est en amplification. On a aussi $V_{CE} = V_C - V_E = 5\ \mathrm{V} \gt V_{CE,sat}$.` },
            ],
            crit: String.raw`Les deux signes avec la conclusion (0,5).` },
          { q: String.raw`Les autres éléments étant inchangés, jusqu'à quelle valeur peut-on augmenter $R_C$ en gardant le transistor en régime linéaire ?`, pts: 1,
            corr: [
              { p: String.raw`En régime linéaire, $I_B$ et donc $I_C$ ne dépendent pas de $R_C$ : $I_C = 10\ \mathrm{mA}$ et $V_E = 1\ \mathrm{V}$. Seule la tension $V_{CE}$ diminue quand $R_C$ augmente.` },
              { f: String.raw`V_{CE} = V_{CC} - R_C\,I_C - R_E\,I_E \gt V_{CE,sat}`, n: String.raw`Maille de sortie : c'est la condition du régime linéaire.` },
              { f: String.raw`R_C \lt \frac{V_{CC} - R_E\,I_E - V_{CE,sat}}{I_C} = \frac{10 - 1 - 0{,}2}{10 \cdot 10^{-3}} = 880\ \Omega` },
              { warn: String.raw`Avec une résistance d'émetteur, $V_{CE}$ n'est pas $V_C$ : il faut retrancher $V_E$.` },
            ],
            crit: String.raw`Maille de sortie avec $R_E\,I_E$ (0,5), $R_C \lt 880\ \Omega$ (0,5).` },
        ],
      },
      {
        t: String.raw`Polarisation par pont : Thévenin et droites statiques`,
        from: String.raw`dans l'esprit du TD5, exercice 5.5, repris au partiel 2023-2024`,
        enonce: [
          { p: String.raw`Le transistor est maintenant polarisé par un pont de résistances, avec une seule alimentation.` },
          { svg: svgPont, cap: String.raw`Émetteur commun polarisé par pont.` },
          { p: String.raw`Pour les questions 1 à 3 : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$ et $V_{CE,sat} = 0{,}2\ \mathrm{V}$. Aide au calcul : $4{,}5 / 240 = 18{,}75 \cdot 10^{-3}$ et $125 / 126 \approx 0{,}992$.` },
        ],
        q: [
          { q: String.raw`Montre que, vu de la base, ce montage à une seule source équivaut à une polarisation à deux sources : $V_{CC}$ côté collecteur et un générateur de Thévenin ($V_{Th}$, $R_{Th}$) côté base. Calcule $V_{Th}$ et $R_{Th}$.`, pts: 1,
            corr: [
              { p: String.raw`On débranche la base et on cherche le générateur de Thévenin du pont ($V_{CC}$, $R_1$, $R_2$) vu entre la base et la masse.` },
              { f: String.raw`V_{Th} = V_{CC}\,\frac{R_2}{R_1 + R_2} = 6 \times \frac{5}{25} = 1{,}2\ \mathrm{V}`, n: String.raw`Tension à vide : pont diviseur. Le poly la note $E_{Th}$.` },
              { f: String.raw`R_{Th} = R_1 /\!/ R_2 = \frac{20 \times 5}{25} = 4\ \mathrm{k\Omega}`, n: String.raw`Source $V_{CC}$ éteinte (remplacée par un fil), $R_1$ et $R_2$ sont en parallèle.` },
              { p: String.raw`La base est donc attaquée par une source $V_{Th} = 1{,}2\ \mathrm{V}$ en série avec $R_{Th} = 4\ \mathrm{k\Omega}$ : on retrouve le montage à deux sources, avec $R_{Th}$ dans le rôle de $R_B$.` },
            ],
            crit: String.raw`$V_{Th} = 1{,}2\ \mathrm{V}$ (0,5), $R_{Th} = 4\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`Donne les équations de la droite d'attaque statique et de la droite de charge statique sous la forme $y = a\,x + b$. Sur quelle caractéristique trace-t-on chacune ? Donne leurs points d'intersection avec les axes.`, pts: 1,
            corr: [
              { f: String.raw`I_B = -\frac{1}{R_{Th}}\,V_{BE} + \frac{V_{Th}}{R_{Th}}`, n: String.raw`Droite d'attaque (maille de base), tracée sur la caractéristique d'entrée $I_B = f(V_{BE})$. Elle coupe les axes en $I_B = 300\ \mu\mathrm{A}$ et $V_{BE} = 1{,}2\ \mathrm{V}$.` },
              { f: String.raw`I_C = -\frac{1}{R_C}\,V_{CE} + \frac{V_{CC}}{R_C}`, n: String.raw`Droite de charge (maille de collecteur), tracée sur la caractéristique de sortie $I_C = f(V_{CE})$. Elle coupe les axes en $I_C = 25\ \mathrm{mA}$ et $V_{CE} = 6\ \mathrm{V}$.` },
            ],
            crit: String.raw`Droite d'attaque sur la caractéristique d'entrée (0,5), droite de charge sur la caractéristique de sortie (0,5).` },
          { q: String.raw`Calcule le point de polarisation ($I_B$, $I_C$, $V_{CE}$). Le transistor est-il en régime linéaire ? La jonction base-collecteur est-elle polarisée en inverse ?`, pts: 1.5,
            corr: [
              { f: String.raw`I_B = \frac{V_{Th} - V_{BE}}{R_{Th}} = \frac{1{,}2 - 0{,}7}{4 \cdot 10^{3}} = 125\ \mu\mathrm{A} \qquad I_C = \beta\,I_B = 12{,}5\ \mathrm{mA}` },
              { f: String.raw`V_{CE} = V_{CC} - R_C\,I_C = 6 - 240 \times 12{,}5 \cdot 10^{-3} = 6 - 3 = 3\ \mathrm{V} \gt V_{CE,sat}` },
              { p: String.raw`L'hypothèse du régime linéaire est cohérente. L'émetteur est à la masse, donc $V_B = 0{,}7\ \mathrm{V}$ et $V_C = 3\ \mathrm{V}$ : $V_{BC} = V_B - V_C = -2{,}3\ \mathrm{V} \lt 0$, la jonction base-collecteur est bien en inverse.` },
              { warn: String.raw`Le potentiel de base n'est pas $V_{Th}$ : la base consomme $I_B$ et $R_{Th}$ fait chuter $0{,}5\ \mathrm{V}$.` },
            ],
            crit: String.raw`$I_B = 125\ \mu\mathrm{A}$ et $I_C = 12{,}5\ \mathrm{mA}$ (0,5), $V_{CE} = 3\ \mathrm{V}$ et régime (0,5), $V_{BC} \lt 0$ (0,5).` },
          { q: String.raw`On change de transistor : son $\beta$ et son $V_{BE}$ sont inconnus. On mesure au point de fonctionnement $I_B = 150\ \mu\mathrm{A}$ et $V_{CE} = 1{,}5\ \mathrm{V}$. Détermine $V_{BE}$, $I_C$, puis les gains $\beta$ et $\alpha$ de ce transistor.`, pts: 1.5,
            corr: [
              { p: String.raw`Le point de fonctionnement est à la fois sur la droite d'attaque et sur la droite de charge.` },
              { f: String.raw`V_{BE} = V_{Th} - R_{Th}\,I_B = 1{,}2 - 4 \cdot 10^{3} \times 150 \cdot 10^{-6} = 1{,}2 - 0{,}6 = 0{,}6\ \mathrm{V}` },
              { f: String.raw`I_C = \frac{V_{CC} - V_{CE}}{R_C} = \frac{4{,}5}{240} = 18{,}75\ \mathrm{mA}` },
              { f: String.raw`\beta = \frac{I_C}{I_B} = \frac{18{,}75}{0{,}15} = 125 \qquad \alpha = \frac{I_C}{I_E} = \frac{\beta}{\beta + 1} = \frac{125}{126} \approx 0{,}992` },
              { p: String.raw`$V_{CE} = 1{,}5\ \mathrm{V}$ est bien au-dessus de la saturation : le régime est linéaire et la définition $\beta = I_C / I_B$ s'applique.` },
            ],
            crit: String.raw`$V_{BE} = 0{,}6\ \mathrm{V}$ par la droite d'attaque (0,5), $I_C = 18{,}75\ \mathrm{mA}$ (0,5), $\beta = 125$ et $\alpha \approx 0{,}992$ (0,5).` },
        ],
      },
      {
        t: String.raw`Commutation : allumer une LED depuis une sortie logique`,
        from: String.raw`dans l'esprit du TD5, exercices 5.6, 5.7 et 5.10`,
        enonce: [
          { p: String.raw`La sortie logique d'un microcontrôleur vaut $0\ \mathrm{V}$ à l'état bas et $V_{OH} = 3{,}3\ \mathrm{V}$ à l'état haut. Elle ne peut pas fournir plus de $I_{OH,max} = 1\ \mathrm{mA}$. On veut qu'elle allume une LED.` },
          { svg: svgLed, cap: String.raw`Commande d'une LED par un transistor en commutation.` },
          { list: [
            String.raw`LED : tension de seuil $V_d = 2\ \mathrm{V}$, courant nominal $I_d = 20\ \mathrm{mA}$, résistance interne négligée.`,
            String.raw`Transistor : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$, $V_{CE,sat} = 0{,}2\ \mathrm{V}$.`,
            String.raw`Alimentation : $V_{CC} = 5\ \mathrm{V}$.`,
          ] },
        ],
        q: [
          { q: String.raw`Pourquoi ne branche-t-on pas la LED directement sur la sortie logique ? À l'état haut, on veut le transistor saturé et $I_d = 20\ \mathrm{mA}$ dans la LED : calcule $R_C$.`, pts: 1,
            corr: [
              { p: String.raw`La LED demande $20\ \mathrm{mA}$ alors que la sortie logique ne fournit que $1\ \mathrm{mA}$ au maximum. Le transistor sert d'interrupteur commandé : un petit courant de base commande un gros courant de collecteur.` },
              { f: String.raw`V_{CC} - R_C\,I_d - V_d - V_{CE,sat} = 0`, n: String.raw`Maille de collecteur, transistor saturé.` },
              { f: String.raw`R_C = \frac{V_{CC} - V_d - V_{CE,sat}}{I_d} = \frac{5 - 2 - 0{,}2}{20 \cdot 10^{-3}} = 140\ \Omega` },
            ],
            crit: String.raw`Justification par les courants (0,5), $R_C = 140\ \Omega$ (0,5).` },
          { q: String.raw`Calcule le courant de base minimal $I_{B,min}$ qui sature le transistor, puis la valeur maximale de $R_B$.`, pts: 1,
            corr: [
              { f: String.raw`I_{B,min} = \frac{I_{C,sat}}{\beta} = \frac{20\ \mathrm{mA}}{100} = 200\ \mu\mathrm{A}`, n: String.raw`Condition de saturation : $\beta\,I_B \ge I_{C,sat}$, avec ici $I_{C,sat} = I_d$.` },
              { f: String.raw`V_{OH} - R_B\,I_B - V_{BE} = 0`, n: String.raw`Maille de base à l'état haut.` },
              { f: String.raw`R_{B,max} = \frac{V_{OH} - V_{BE}}{I_{B,min}} = \frac{2{,}6}{200 \cdot 10^{-6}} = 13\ \mathrm{k\Omega}` },
            ],
            crit: String.raw`$I_{B,min} = 200\ \mu\mathrm{A}$ (0,5), $R_{B,max} = 13\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`On choisit $R_B = 10\ \mathrm{k\Omega}$. Vérifie que le transistor est saturé à l'état haut et que la sortie logique supporte le courant demandé. Que se passe-t-il à l'état bas ?`, pts: 1,
            corr: [
              { f: String.raw`I_B = \frac{V_{OH} - V_{BE}}{R_B} = \frac{2{,}6}{10 \cdot 10^{3}} = 260\ \mu\mathrm{A} \qquad \beta\,I_B = 26\ \mathrm{mA} \gt I_{C,sat} = 20\ \mathrm{mA}` },
              { p: String.raw`$\beta\,I_B$ dépasse ce que le circuit de collecteur peut laisser passer : le transistor est saturé, $V_{CE} = 0{,}2\ \mathrm{V}$ et $I_C$ reste à $20\ \mathrm{mA}$. De plus $260\ \mu\mathrm{A} \lt I_{OH,max} = 1\ \mathrm{mA}$ : la sortie logique n'est pas surchargée.` },
              { p: String.raw`État bas : la commande vaut $0\ \mathrm{V}$, donc $V_{BE} \lt 0{,}7\ \mathrm{V}$. Le transistor est bloqué, $I_B = I_C = 0$ : la LED est éteinte.` },
              { warn: String.raw`En commutation, on prend $R_B$ plus petite que la valeur limite : plus de courant de base, saturation garantie même si $\beta$ est plus faible que prévu.` },
            ],
            crit: String.raw`Saturation et courant de sortie vérifiés (0,5), état bas : transistor bloqué et LED éteinte (0,5).` },
        ],
      },
      {
        t: String.raw`Zener et transistor : un régulateur qui débite`,
        from: String.raw`dans l'esprit du TD5, exercice 5.9, repris au partiel 2022-2023`,
        enonce: [
          { p: String.raw`Une diode Zener fixe le potentiel de base d'un transistor, qui alimente la charge $R_L$ par son émetteur. Le collecteur est relié directement à $V_{CC}$.` },
          { svg: svgBallast, cap: String.raw`Régulateur de tension à diode Zener et transistor.` },
          { p: String.raw`La Zener est idéale et passante ($V_Z = 4{,}7\ \mathrm{V}$, $r_Z = 0$). Transistor : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$, $V_{CE,sat} = 0{,}2\ \mathrm{V}$. Tu peux prendre $\beta + 1 \approx \beta$.` },
        ],
        q: [
          { q: String.raw`Donne le potentiel de base $V_B$, le courant $I_{R1}$ dans $R_1$ et le potentiel d'émetteur $V_E$.`, pts: 1,
            corr: [
              { p: String.raw`La Zener est passante et idéale : elle impose $V_B = V_Z = 4{,}7\ \mathrm{V}$.` },
              { f: String.raw`I_{R1} = \frac{V_{CC} - V_Z}{R_1} = \frac{9 - 4{,}7}{430} = 10\ \mathrm{mA} \qquad V_E = V_B - V_{BE} = 4{,}7 - 0{,}7 = 4\ \mathrm{V}` },
            ],
            crit: String.raw`$V_B = 4{,}7\ \mathrm{V}$ et $I_{R1} = 10\ \mathrm{mA}$ (0,5), $V_E = 4\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Calcule le courant $I_L$ dans la charge et la tension $V_{CE}$. Dans quel régime fonctionne le transistor ?`, pts: 1,
            corr: [
              { f: String.raw`I_L = I_E = \frac{V_E}{R_L} = \frac{4}{200} = 20\ \mathrm{mA}` },
              { f: String.raw`V_{CE} = V_C - V_E = V_{CC} - V_E = 9 - 4 = 5\ \mathrm{V} \gt V_{CE,sat}` },
              { p: String.raw`Le transistor est en régime linéaire (jonction BE en direct, $V_{BC} = 4{,}7 - 9 \lt 0$).` },
            ],
            crit: String.raw`$I_L = 20\ \mathrm{mA}$ (0,5), $V_{CE} = 5\ \mathrm{V}$ et régime linéaire (0,5).` },
          { q: String.raw`Calcule $I_B$ et le courant $I_Z$ dans la Zener. Si $R_L$ passe à $100\ \Omega$, la tension aux bornes de la charge change-t-elle ? Quel est l'intérêt du transistor par rapport à une Zener seule ?`, pts: 1,
            corr: [
              { f: String.raw`I_B = \frac{I_E}{\beta + 1} \approx \frac{20\ \mathrm{mA}}{100} = 0{,}2\ \mathrm{mA} \qquad I_Z = I_{R1} - I_B = 10 - 0{,}2 = 9{,}8\ \mathrm{mA}` },
              { p: String.raw`Avec $R_L = 100\ \Omega$ : $V_E = V_Z - V_{BE} = 4\ \mathrm{V}$ ne dépend pas de la charge. Le courant double ($I_L = 40\ \mathrm{mA}$), $I_B$ passe à $0{,}4\ \mathrm{mA}$ et la Zener garde $9{,}6\ \mathrm{mA}$ : elle régule toujours.` },
              { p: String.raw`Intérêt : la Zener ne fournit que le courant de base, $\beta$ fois plus petit que le courant de charge. Une Zener seule, avec la même $R_1$, ne pourrait pas donner plus de $10\ \mathrm{mA}$ à la charge. Ici le montage peut débiter environ $\beta$ fois plus.` },
            ],
            crit: String.raw`$I_B = 0{,}2\ \mathrm{mA}$ et $I_Z = 9{,}8\ \mathrm{mA}$ (0,5), tension de charge indépendante de $R_L$ et intérêt du transistor (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 5.1 : Amplificateur à émetteur commun`, find: 'Exercice 5.1 : Amplificateur à émetteur commun', page: 43, lvl: 1,
          why: String.raw`Tu sais calculer un point de polarisation, prouver le régime linéaire ou la saturation par l'absurde, et trouver la condition sur la résistance de base.` },
        { ref: String.raw`Exercice 5.2 : Émetteur commun à résistance d'émetteur`, find: 'Exercice 5.2 : Émetteur commun à résistance d’émetteur', page: 46, lvl: 1,
          why: String.raw`Tu sais écrire la maille de base avec une résistance d'émetteur, calculer les trois potentiels et tester les deux jonctions.` },
        { ref: String.raw`Exercice 5.3 : Polarisation par pont d'un émetteur commun`, find: 'Exercice 5.3 : Polarisation par pont d’un émetteur commun', page: 48, lvl: 2,
          why: String.raw`Problème inverse : tu sais dimensionner les résistances d'un montage à pont à partir d'un point de polarisation imposé.` },
        { ref: String.raw`Exercice 5.5 : Polarisation par pont`, find: 'Exercice 5.5 : Polarisation par pont', page: 50, lvl: 2,
          why: String.raw`Thévenin du pont, droites d'attaque et de charge, gains alpha et bêta : repris tel quel au partiel 2023-2024. Pas de corrigé dans le poly.` },
        { ref: String.raw`Exercice 5.9 : Régulateur de tension`, find: 'Exercice 5.9 : Régulateur de tension', page: 54, lvl: 2,
          why: String.raw`Tu sais lire un montage qui mélange Zener et transistor, potentiel après potentiel : repris tel quel au partiel 2022-2023.` },
        { ref: String.raw`Exercice 5.8 : Transistor en commutation`, find: 'Exercice 5.8 : Transistor en commutation', page: 52, lvl: 3,
          why: String.raw`Tu sais traiter un transistor en tout ou rien, cas par cas, et reconnaître la porte logique réalisée.` },
      ],
    },
  },

  /* ================================================================== */
  /* TD6 : transistor bipolaire en régime dynamique                     */
  /* ================================================================== */
  'elec-td6': {
    chapter: 'elec-5',
    td: 'TD6',
    title: String.raw`Transistor bipolaire en régime dynamique : l'émetteur commun en amplificateur`,
    intro: String.raw`Ce DS vérifie que tu sais dimensionner un condensateur de liaison ou de découplage, passer du point de repos au modèle petits signaux, calculer impédances et gain d'un émetteur commun (avec ou sans découplage de l'émetteur) et chaîner des étages.`,
    calc: false,
    exos: [
      {
        t: String.raw`Condensateurs de liaison et de découplage`,
        from: String.raw`dans l'esprit du TD6, exercices 6.2 et 6.3`,
        enonce: [
          { p: String.raw`On rappelle le module de l'impédance d'un condensateur : $|Z_C| = \dfrac{1}{2\pi f C}$. Pour les applications numériques, prends $\dfrac{1}{2\pi} \approx 0{,}16$.` },
          { p: String.raw`Règle de dimensionnement du TD : pour être sûr du résultat à la fréquence la plus basse $f_{min}$, on fait le calcul une décade plus bas, à $f_{min} / 10$.` },
          { svg: svgCouplage, cap: String.raw`Figure (a) : condensateur de couplage (ou de liaison).` },
          { svg: svgDecouplage, cap: String.raw`Figure (b) : condensateur de découplage.` },
        ],
        q: [
          { q: String.raw`Un condensateur vaut $C = 16\ \mu\mathrm{F}$. Calcule $|Z_C|$ à $f = 1\ \mathrm{kHz}$ et compare à une résistance de $1\ \mathrm{k\Omega}$. Par quoi remplace-t-on ce condensateur dans un schéma en continu ? dans un schéma en alternatif à cette fréquence ?`, pts: 1,
            corr: [
              { f: String.raw`|Z_C| = \frac{1}{2\pi f C} \approx \frac{0{,}16}{10^{3} \times 16 \cdot 10^{-6}} = 10\ \Omega` },
              { p: String.raw`C'est 100 fois plus petit que $1\ \mathrm{k\Omega}$ : en alternatif, à cette fréquence, on remplace le condensateur par un fil. En continu, $f = 0$ et $|Z_C|$ est infinie : on le remplace par un circuit ouvert.` },
            ],
            crit: String.raw`$|Z_C| = 10\ \Omega$ (0,5), circuit ouvert en continu et fil en alternatif (0,5).` },
          { q: String.raw`Figure (a). La source délivre un signal dont la fréquence est comprise entre $200\ \mathrm{Hz}$ et $20\ \mathrm{kHz}$. Calcule la capacité $C$ du condensateur de couplage qui assure un fonctionnement correct sur toute cette plage.`, pts: 1,
            corr: [
              { p: String.raw`Le condensateur en série forme un filtre passe-haut avec la résistance totale de la maille, $R_g + R = 8\ \mathrm{k\Omega}$. Sa fréquence de coupure est $f_c = \dfrac{1}{2\pi\,(R_g + R)\,C}$.` },
              { p: String.raw`Avec la marge d'une décade, on place la coupure à $f_{min} / 10 = 20\ \mathrm{Hz}$ (ce qui revient à imposer $|Z_C| \lt R_g + R$ à cette fréquence).` },
              { f: String.raw`C = \frac{1}{2\pi\,f_c\,(R_g + R)} \approx \frac{0{,}16}{20 \times 8 \cdot 10^{3}} = 1\ \mu\mathrm{F}` },
              { p: String.raw`Toute valeur supérieure ou égale à $1\ \mu\mathrm{F}$ convient.` },
            ],
            crit: String.raw`Résistance totale $R_g + R$ et fréquence de $20\ \mathrm{Hz}$ (0,5), $C = 1\ \mu\mathrm{F}$ (0,5).` },
          { q: String.raw`Figure (b). On veut que le point A soit à la masse en alternatif pour toutes les fréquences à partir de $160\ \mathrm{Hz}$. Calcule la capacité $C$ du condensateur de découplage.`, pts: 1,
            corr: [
              { p: String.raw`Vu du condensateur (source éteinte), $R_1$ et $R_2$ sont en parallèle : $R_{TOT} = R_1 /\!/ R_2 = 1\ \mathrm{k\Omega}$. Le montage est un passe-bas de fréquence de coupure $f_c = \dfrac{1}{2\pi\,R_{TOT}\,C}$ : au-delà, le signal en A est ramené à la masse.` },
              { p: String.raw`Avec la marge d'une décade, on place la coupure à $160 / 10 = 16\ \mathrm{Hz}$.` },
              { f: String.raw`C = \frac{1}{2\pi\,f_c\,(R_1 /\!/ R_2)} \approx \frac{0{,}16}{16 \times 10^{3}} = 10\ \mu\mathrm{F}` },
              { warn: String.raw`Ici les résistances se combinent en parallèle (elles sont toutes deux reliées au point A), pas en série comme pour le couplage.` },
            ],
            crit: String.raw`$R_1 /\!/ R_2 = 1\ \mathrm{k\Omega}$ et fréquence de $16\ \mathrm{Hz}$ (0,5), $C = 10\ \mu\mathrm{F}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Émetteur commun polarisé par la base : modèle petits signaux`,
        from: String.raw`dans l'esprit du TD6, exercice 6.1, repris au partiel 2023-2024`,
        enonce: [
          { p: String.raw`L'étage ci-dessous amplifie un signal sinusoïdal $u_e$ de petite amplitude. À la fréquence de travail, les condensateurs $C_1$ et $C_2$ se comportent comme des fils.` },
          { svg: svgEC1, cap: String.raw`Émetteur commun soumis à un signal d'entrée de petite amplitude.` },
          { list: [
            String.raw`Transistor : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$, $V_{CE,sat} = 0{,}2\ \mathrm{V}$, résistance de sortie $r_o = 36\ \mathrm{k\Omega}$.`,
            String.raw`Notations : $r_E = \dfrac{26\ \mathrm{mV}}{I_E}$ (notée $r_e$ dans le poly), impédance d'entrée $Z_{in}$, impédance de sortie $Z_{out}$ ($Z_i$ et $Z_o$ dans le poly), gain en tension $A_V = u_s / u_e$.`,
            String.raw`Aide au calcul : $14{,}3 / 550 = 0{,}026$. Tu peux prendre $\beta + 1 \approx \beta$.`,
          ] },
        ],
        q: [
          { q: String.raw`Étude statique. Que deviennent les condensateurs en continu ? Calcule $I_B$, $I_C$, $I_E$ et $V_{CE}$, et vérifie que le transistor est en régime linéaire.`, pts: 1.5,
            corr: [
              { p: String.raw`En continu, les condensateurs sont des circuits ouverts : la source $u_e$ et la sortie sont isolées, il reste $V_{CC}$, $R_B$, $R_C$ et le transistor.` },
              { f: String.raw`I_B = \frac{V_{CC} - V_{BE}}{R_B} = \frac{14{,}3}{550 \cdot 10^{3}} = 26\ \mu\mathrm{A}` },
              { f: String.raw`I_C = \beta\,I_B = 2{,}6\ \mathrm{mA} \qquad I_E = (\beta + 1)\,I_B \approx 2{,}6\ \mathrm{mA}` },
              { f: String.raw`V_{CE} = V_{CC} - R_C\,I_C = 15 - 4 \cdot 10^{3} \times 2{,}6 \cdot 10^{-3} = 15 - 10{,}4 = 4{,}6\ \mathrm{V} \gt V_{CE,sat}` },
              { p: String.raw`Le transistor est en régime linéaire : on peut l'utiliser en amplificateur.` },
            ],
            crit: String.raw`Condensateurs ouverts et $I_B = 26\ \mu\mathrm{A}$ (0,5), $I_C$ et $I_E$ (0,5), $V_{CE} = 4{,}6\ \mathrm{V}$ et régime (0,5).` },
          { q: String.raw`Calcule la résistance dynamique d'émetteur $r_E$.`, pts: 0.5,
            corr: [
              { f: String.raw`r_E = \frac{26\ \mathrm{mV}}{I_E} = \frac{26\ \mathrm{mV}}{2{,}6\ \mathrm{mA}} = 10\ \Omega` },
              { warn: String.raw`$I_E$ est le courant continu du point de repos : il faut toujours faire l'étude statique avant l'étude dynamique.` },
            ],
            crit: String.raw`$r_E = 10\ \Omega$ (0,5).` },
          { q: String.raw`Dessine le schéma équivalent petits signaux (modèle $r_E$) de l'étage complet, en expliquant les règles utilisées.`, pts: 1.5,
            corr: [
              { list: [
                String.raw`Les condensateurs de couplage sont remplacés par des fils.`,
                String.raw`La source continue $V_{CC}$ est éteinte : elle est reliée à la masse. $R_B$ et $R_C$ ont donc leur borne du haut à la masse.`,
                String.raw`Le transistor est remplacé par son modèle : entre B et E, une résistance $(\beta + 1)\,r_E$ ; entre C et E, une source de courant commandée $\beta\,i_b$ en parallèle avec $r_o$.`,
              ] },
              { svg: svgPS, cap: String.raw`Schéma équivalent petits signaux : $R_B$ et $(\beta + 1)\,r_E$ en parallèle à l'entrée ; source $\beta\,i_b$, $r_o$ et $R_C$ en parallèle à la sortie.` },
            ],
            crit: String.raw`Condensateurs en fils et $V_{CC}$ à la masse (0,5), modèle du transistor correct (0,5), $R_B$ en parallèle à l'entrée et $R_C$ en parallèle à la sortie (0,5).` },
          { q: String.raw`Calcule l'impédance d'entrée $Z_{in}$ de l'étage.`, pts: 1,
            corr: [
              { f: String.raw`Z_{in} = R_B /\!/ (\beta + 1)\,r_E \qquad (\beta + 1)\,r_E \approx 100 \times 10 = 1\ \mathrm{k\Omega}` },
              { p: String.raw`$R_B = 550\ \mathrm{k\Omega}$ est 550 fois plus grande que $1\ \mathrm{k\Omega}$ : en parallèle, elle ne change presque rien. Donc $Z_{in} \approx 1\ \mathrm{k\Omega}$ (valeur exacte : $998\ \Omega$).` },
            ],
            crit: String.raw`Expression $R_B /\!/ (\beta + 1)\,r_E$ (0,5), $Z_{in} \approx 1\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`Calcule l'impédance de sortie $Z_{out}$ de l'étage.`, pts: 1,
            corr: [
              { p: String.raw`On éteint $u_e$ : $i_b = 0$, donc la source $\beta\,i_b$ est un circuit ouvert. Vue de la sortie, il reste $r_o$ en parallèle avec $R_C$.` },
              { f: String.raw`Z_{out} = r_o /\!/ R_C = \frac{36 \times 4}{36 + 4} = 3{,}6\ \mathrm{k\Omega}` },
            ],
            crit: String.raw`Expression $r_o /\!/ R_C$ (0,5), $Z_{out} = 3{,}6\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`Calcule le gain en tension à vide $A_V$ en négligeant $r_o$, comme dans le TD. Que signifie son signe ? Quelle est l'amplitude de $u_s$ si $u_e$ a une amplitude de $2\ \mathrm{mV}$ ?`, pts: 1,
            corr: [
              { f: String.raw`u_s = -R_C\,\beta\,i_b \qquad u_e = (\beta + 1)\,r_E\,i_b`, n: String.raw`Lues sur le schéma équivalent, sans $r_o$.` },
              { f: String.raw`A_V = \frac{u_s}{u_e} = -\frac{\beta\,R_C}{(\beta + 1)\,r_E} \approx -\frac{R_C}{r_E} = -\frac{4\,000}{10} = -400` },
              { p: String.raw`Le signe moins indique que la sortie est en opposition de phase avec l'entrée (déphasage de $\pi$). Amplitude de sortie : $400 \times 2\ \mathrm{mV} = 0{,}8\ \mathrm{V}$.` },
              { warn: String.raw`Si on garde $r_o$, la charge de la source de courant est $r_o /\!/ R_C$ et le gain devient $-Z_{out} / r_E = -360$. Le poly néglige $r_o$ dans le gain : sans consigne, fais comme lui et écris ton hypothèse.` },
            ],
            crit: String.raw`$A_V = -400$ (0,5), opposition de phase et amplitude $0{,}8\ \mathrm{V}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Pont de base et résistance d'émetteur partiellement découplée`,
        from: String.raw`dans l'esprit du TD6, exercice 6.4`,
        enonce: [
          { p: String.raw`L'étage est maintenant polarisé par pont, avec une résistance d'émetteur coupée en deux : $R_E = R_{E1} + R_{E2} = 800\ \Omega$. Au départ, le condensateur $C_E$ est branché au point $E_1$, comme sur la figure : il découple toute la résistance d'émetteur.` },
          { svg: svgEC2, cap: String.raw`Émetteur commun polarisé par pont. $C_E$ peut être branché en $E_1$ (figure) ou en $E_2$.` },
          { list: [
            String.raw`Transistor : $\beta = 100$, $V_{BE} = 0{,}7\ \mathrm{V}$, $V_{CE,sat} = 0{,}2\ \mathrm{V}$, $r_o$ infinie (on la retire du modèle).`,
            String.raw`À la fréquence de travail, $C_1$, $C_2$ et $C_E$ se comportent comme des fils.`,
            String.raw`Tu peux prendre $\beta + 1 \approx \beta$. Aide au calcul : $40 / 22 \approx 1{,}8$ et $4{,}8 \times 1{,}3 = 6{,}24$.`,
          ] },
        ],
        q: [
          { q: String.raw`Étude statique. À l'aide du théorème de Thévenin appliqué au pont, calcule $V_{Th}$, $R_{Th}$, $I_B$, $I_E$ puis $r_E$. Vérifie que le transistor est en régime linéaire.`, pts: 1.5,
            corr: [
              { f: String.raw`V_{Th} = V_{CC}\,\frac{R_2}{R_1 + R_2} = 10 \times \frac{25}{125} = 2\ \mathrm{V}` },
              { f: String.raw`R_{Th} = R_1 /\!/ R_2 = \frac{100 \times 25}{125} = 20\ \mathrm{k\Omega}` },
              { f: String.raw`I_B = \frac{V_{Th} - V_{BE}}{R_{Th} + (\beta + 1)\,R_E} \approx \frac{1{,}3}{20 \cdot 10^{3} + 80 \cdot 10^{3}} = 13\ \mu\mathrm{A}`, n: String.raw`En continu, $C_E$ est ouvert : toute la résistance $R_E = 800\ \Omega$ est dans la maille.` },
              { f: String.raw`I_E \approx I_C = \beta\,I_B = 1{,}3\ \mathrm{mA} \qquad r_E = \frac{26\ \mathrm{mV}}{1{,}3\ \mathrm{mA}} = 20\ \Omega` },
              { f: String.raw`V_{CE} = V_{CC} - (R_C + R_E)\,I_C = 10 - 4{,}8 \cdot 10^{3} \times 1{,}3 \cdot 10^{-3} = 3{,}76\ \mathrm{V} \gt V_{CE,sat}` },
              { warn: String.raw`Ici $R_{Th} = 20\ \mathrm{k\Omega}$ n'est pas négligeable devant $(\beta + 1)\,R_E = 80\ \mathrm{k\Omega}$ : la méthode approchée ($V_B \approx V_{Th}$) donnerait $I_E \approx 1{,}6\ \mathrm{mA}$, ce qui est faux.` },
            ],
            crit: String.raw`$V_{Th} = 2\ \mathrm{V}$ et $R_{Th} = 20\ \mathrm{k\Omega}$ (0,5), $I_B = 13\ \mu\mathrm{A}$ et $I_E = 1{,}3\ \mathrm{mA}$ (0,5), $r_E = 20\ \Omega$ et régime linéaire (0,5).` },
          { q: String.raw`$C_E$ est branché en $E_1$. Calcule les impédances d'entrée $Z_{in}$ et de sortie $Z_{out}$.`, pts: 1,
            corr: [
              { p: String.raw`En alternatif, $C_E$ court-circuite $R_{E1} + R_{E2}$ : l'émetteur est à la masse. $V_{CC}$ étant à la masse, $R_1$ et $R_2$ se retrouvent en parallèle à l'entrée.` },
              { f: String.raw`Z_{in} = R_1 /\!/ R_2 /\!/ (\beta + 1)\,r_E \approx 20\ \mathrm{k\Omega} /\!/ 2\ \mathrm{k\Omega} = \frac{20 \times 2}{22} \approx 1{,}8\ \mathrm{k\Omega}` },
              { f: String.raw`Z_{out} = R_C = 4\ \mathrm{k\Omega}`, n: String.raw`$r_o$ est infinie : il ne reste que $R_C$ quand la source $\beta\,i_b$ est éteinte.` },
            ],
            crit: String.raw`$Z_{in} \approx 1{,}8\ \mathrm{k\Omega}$ (0,5), $Z_{out} = 4\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`Toujours avec $C_E$ en $E_1$, calcule le gain en tension à vide $A_V$.`, pts: 1,
            corr: [
              { f: String.raw`A_V = \frac{u_s}{u_e} = -\frac{\beta\,R_C\,i_b}{(\beta + 1)\,r_E\,i_b} \approx -\frac{R_C}{r_E} = -\frac{4\,000}{20} = -200` },
            ],
            crit: String.raw`Expression $-R_C / r_E$ (0,5), $A_V = -200$ (0,5).` },
          { q: String.raw`On branche maintenant $C_E$ au point $E_2$, avec $R_{E1} = 180\ \Omega$ (donc $R_{E2} = 620\ \Omega$). Le point de repos change-t-il ? Calcule la nouvelle impédance d'entrée et le nouveau gain en tension.`, pts: 1.5,
            corr: [
              { p: String.raw`En continu, $C_E$ est ouvert où qu'il soit branché : la résistance d'émetteur vaut toujours $800\ \Omega$. Le point de repos ne change pas, donc $r_E = 20\ \Omega$.` },
              { p: String.raw`En alternatif, seule $R_{E2}$ est court-circuitée. $R_{E1}$ reste entre l'émetteur et la masse, en série avec $r_E$, et elle est traversée par le courant d'émetteur $(\beta + 1)\,i_b$.` },
              { f: String.raw`u_e = (\beta + 1)\,(r_E + R_{E1})\,i_b`, n: String.raw`Vue de la base, la branche d'émetteur vaut $(\beta + 1)(r_E + R_{E1}) \approx 100 \times 200 = 20\ \mathrm{k\Omega}$.` },
              { f: String.raw`Z_{in} = R_1 /\!/ R_2 /\!/ (\beta + 1)(r_E + R_{E1}) \approx 20\ \mathrm{k\Omega} /\!/ 20\ \mathrm{k\Omega} = 10\ \mathrm{k\Omega}` },
              { f: String.raw`A_V = -\frac{\beta\,R_C}{(\beta + 1)(r_E + R_{E1})} \approx -\frac{R_C}{r_E + R_{E1}} = -\frac{4\,000}{200} = -20` },
              { p: String.raw`Le gain est divisé par 10, mais l'impédance d'entrée est bien plus grande et le gain ne dépend presque plus de $r_E$, donc du transistor. $Z_{out} = R_C$ est inchangée.` },
            ],
            crit: String.raw`Point de repos inchangé, justifié (0,5), $Z_{in} = 10\ \mathrm{k\Omega}$ (0,5), $A_V = -20$ (0,5).` },
          { q: String.raw`Quelle valeur de $R_{E1}$ faut-il choisir pour obtenir un gain en tension égal à $-10$ ?`, pts: 1,
            corr: [
              { f: String.raw`-\frac{R_C}{r_E + R_{E1}} = -10 \quad\Longrightarrow\quad r_E + R_{E1} = \frac{R_C}{10} = 400\ \Omega \quad\Longrightarrow\quad R_{E1} = 380\ \Omega` },
              { p: String.raw`Il reste $R_{E2} = 800 - 380 = 420\ \Omega$ : la somme ne change pas, le point de repos non plus.` },
            ],
            crit: String.raw`Équation sur $r_E + R_{E1}$ (0,5), $R_{E1} = 380\ \Omega$ (0,5).` },
          { q: String.raw`On garde $R_{E1} = 180\ \Omega$ et on branche une charge $R_L = 4\ \mathrm{k\Omega}$ en sortie. En remplaçant l'étage par son modèle d'amplificateur ($Z_{in}$, $Z_{out}$, $A_V$), exprime la tension de sortie $u_s$ et le courant de sortie $i_s$ en fonction de $u_e$. Calcule le gain en charge.`, pts: 1,
            corr: [
              { p: String.raw`Modèle : $Z_{in}$ à l'entrée ; à la sortie, une source de tension $A_V\,u_e$ en série avec $Z_{out}$. La charge forme un pont diviseur avec $Z_{out}$.` },
              { f: String.raw`u_s = \frac{R_L}{Z_{out} + R_L}\,A_V\,u_e \qquad i_s = \frac{u_s}{R_L} = \frac{A_V\,u_e}{Z_{out} + R_L}` },
              { f: String.raw`\frac{u_s}{u_e} = \frac{4}{4 + 4} \times (-20) = -10` },
              { warn: String.raw`Le gain à vide n'est jamais le gain en charge : ici $R_L = Z_{out}$ et on perd la moitié de la tension.` },
            ],
            crit: String.raw`Expressions de $u_s$ et $i_s$ (0,5), gain en charge $-10$ (0,5).` },
        ],
      },
      {
        t: String.raw`Deux étages en cascade`,
        from: String.raw`dans l'esprit du TD6, exercice 6.5`,
        enonce: [
          { p: String.raw`Deux amplificateurs sont montés en cascade entre une source (tension à vide $u_g$, résistance interne $R_g$) et une charge $R_L$. Chaque étage est décrit par son impédance d'entrée, son impédance de sortie et son gain en tension à vide.` },
          { svg: svgCascade, cap: String.raw`Deux amplificateurs en cascade. $u_e$ est la tension à l'entrée du premier étage, $u_s$ la tension aux bornes de la charge.` },
        ],
        q: [
          { q: String.raw`La charge $R_L$ est débranchée. Calcule le gain en tension total sans charge $A_{V,TOT} = u_s / u_e$.`, pts: 1,
            corr: [
              { p: String.raw`Le premier étage est chargé par l'impédance d'entrée du second : pont diviseur entre $Z_{o1}$ et $Z_{i2}$.` },
              { f: String.raw`A_{v1,L} = \frac{Z_{i2}}{Z_{o1} + Z_{i2}}\,A_{v1} = \frac{4}{1 + 4} \times (-50) = -40` },
              { f: String.raw`A_{V,TOT} = A_{v1,L} \times A_{v2} = (-40) \times (-100) = 4\,000`, n: String.raw`Le second étage est à vide.` },
              { warn: String.raw`Le produit $A_{v1} \times A_{v2} = 5\,000$ est faux : il oublie que le second étage charge le premier.` },
            ],
            crit: String.raw`Gain du premier étage chargé par $Z_{i2}$ (0,5), $A_{V,TOT} = 4\,000$ (0,5).` },
          { q: String.raw`On rebranche $R_L$. Calcule le gain en tension total avec charge $A_{V,TOT,L}$.`, pts: 1,
            corr: [
              { f: String.raw`A_{v2,L} = \frac{R_L}{Z_{o2} + R_L}\,A_{v2} = \frac{2}{2 + 2} \times (-100) = -50` },
              { f: String.raw`A_{V,TOT,L} = A_{v1,L} \times A_{v2,L} = (-40) \times (-50) = 2\,000` },
            ],
            crit: String.raw`Gain du second étage chargé (0,5), $A_{V,TOT,L} = 2\,000$ (0,5).` },
          { q: String.raw`Calcule le gain en courant total avec charge $A_{i,TOT,L} = i_s / i_e$, où $i_e$ est le courant qui entre dans le premier étage et $i_s$ le courant dans la charge.`, pts: 1,
            corr: [
              { f: String.raw`i_e = \frac{u_e}{Z_{i1}} \qquad i_s = \frac{u_s}{R_L} \qquad A_{i,TOT,L} = \frac{i_s}{i_e} = A_{V,TOT,L}\,\frac{Z_{i1}}{R_L} = 2\,000 \times \frac{9}{2} = 9\,000` },
            ],
            crit: String.raw`Expressions de $i_e$ et $i_s$ (0,5), $A_{i,TOT,L} = 9\,000$ (0,5).` },
          { q: String.raw`La source a une amplitude à vide de $1\ \mathrm{mV}$. Calcule l'amplitude de $u_e$, puis celle de $u_s$. La sortie est-elle en phase avec l'entrée ?`, pts: 0.5,
            corr: [
              { f: String.raw`u_e = \frac{Z_{i1}}{R_g + Z_{i1}}\,u_g = \frac{9}{10} \times 1\ \mathrm{mV} = 0{,}9\ \mathrm{mV} \qquad u_s = 2\,000 \times 0{,}9\ \mathrm{mV} = 1{,}8\ \mathrm{V}` },
              { p: String.raw`Le gain total est positif : deux étages inverseurs à la suite redonnent une sortie en phase avec l'entrée.` },
            ],
            crit: String.raw`$u_e = 0{,}9\ \mathrm{mV}$ et $u_s = 1{,}8\ \mathrm{V}$, sortie en phase (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 6.1 : émetteur commun et modèle re`, find: 'Exercice 6.1 : émetteur commun et modèle re', page: 58, lvl: 1,
          why: String.raw`Toute la chaîne de base : point de repos, résistance dynamique, schéma petits signaux, impédances et gain. Repris tel quel au partiel 2023-2024.` },
        { ref: String.raw`Exercice 6.2 : condensateur de couplage`, find: 'Exercice 6.2 : condensateur de couplage', page: 60, lvl: 1,
          why: String.raw`Tu sais dimensionner un condensateur de liaison à partir de la fréquence la plus basse et de la résistance de la maille.` },
        { ref: String.raw`Exercice 6.3 : condensateur de découplage`, find: 'Exercice 6.3 : condensateur de découplage', page: 60, lvl: 1,
          why: String.raw`Même idée pour un découplage : tu sais trouver la résistance vue par le condensateur (ici en parallèle).` },
        { ref: String.raw`Exercice 6.4 : émetteur commun et modèle re`, find: 'Exercice 6.4 : émetteur commun et modèle re', page: 61, lvl: 2,
          why: String.raw`L'exercice le plus complet : pont, découplage total puis partiel de l'émetteur, réglage du gain, charge en sortie. Pas de corrigé dans le poly.` },
        { ref: String.raw`Exercice 6.5 : Amplificateurs en cascade`, find: 'Exercice 6.5 : Amplificateurs en cascade', page: 62, lvl: 2,
          why: String.raw`Tu sais chaîner deux étages avec leurs impédances et distinguer gain à vide, gain en charge et gain en courant.` },
        { ref: String.raw`Exercice 6.6 : Conception d'un amplificateur EC`, find: 'Exercice 6.6 : Conception d’un amplificateur EC', page: 63, lvl: 3,
          why: String.raw`Problème inverse : tu sais dimensionner toutes les résistances d'un émetteur commun à partir d'un gain et d'un courant imposés.` },
      ],
    },
  },
};

// Détail pas à pas du DS blanc d'électronique TD4 (diode Zener).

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
// Source de tension (cercle) : continue (+ en haut) ou alternative (sinusoïde).
const SRC = (x, y, ac) => `<circle cx="${x}" cy="${y}" r="15"/>` + (ac
  ? `<path d="M${x - 9} ${y}q4.5 -10 9 0t9 0"/>`
  : P(x - 4, y - 7, x + 4, y - 7) + P(x, y - 11, x, y - 3) + P(x - 4, y + 7, x + 4, y + 7));
// Source de tension continue retournée : - en haut, + en bas.
const SRCI = (x, y) => `<circle cx="${x}" cy="${y}" r="15"/>` + P(x - 4, y - 7, x + 4, y - 7) + P(x - 4, y + 7, x + 4, y + 7) + P(x, y + 3, x, y + 11);
// Diode Zener verticale, cathode en haut (bornes en y - 9 et y + 9).
const ZEN = (x, y) => `<path d="M${x - 10} ${y + 9}L${x + 10} ${y + 9}L${x} ${y - 9}Z"/>` + P(x - 15, y - 4, x - 10, y - 9, x + 10, y - 9, x + 15, y - 14);
const SVG = (vb, s, t) => `<svg viewBox="${vb}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.join('')}</g><g fill="currentColor" stroke="none" font-size="13">${t.join('')}</g></svg>`;

// Régulateur à Zener redessiné : la branche du milieu prend la forme du modèle choisi.
// mid : 'zen' (symbole), 'zen2' (deux Zener), 'open' (bloquée), 'src' (source + en haut), 'srci' (source - en haut), 'real' (r_Z puis source).
function reg({ src, ac = false, r, mid = 'zen', ml = [], rl, load = true, iR, iL, iZ, dR = 'r', dL = 'r', dZ = 'd', uL = 'u_{L}' }) {
  const s = [SRC(80, 125, ac), P(80, 110, 80, 50, 175, 50), RH(195, 50), P(80, 140, 80, 190), GND(80, 190), DOT(300, 50), GND(300, 190)];
  const t = [T(58, 129, src, 'end'), T(195, 76, r, 'middle'), T(300, 38, 'A', 'middle')];
  if (iR) { s.push(CUR(125, 50, dR)); t.push(T(128, 38, iR, 'middle', ACC)); }
  if (load) {
    s.push(P(215, 50, 430, 50, 430, 100), RV(430, 120), P(430, 140, 430, 190), GND(430, 190));
    t.push(T(416, 124, rl, 'end'), T(453, 104, '+'), T(453, 148, '−'), T(466, 126, uL));
    if (iL) { s.push(CUR(362, 50, dL)); t.push(T(366, 38, iL, 'middle', ACC)); }
  } else {
    s.push(P(215, 50, 300, 50));
    t.push(T(340, 104, '+'), T(340, 148, '−'), T(353, 126, uL));
  }
  const real = mid === 'real';
  if (mid === 'zen') s.push(P(300, 50, 300, 111), ZEN(300, 120), P(300, 129, 300, 190));
  else if (mid === 'zen2') s.push(P(300, 50, 300, 96), ZEN(300, 105), P(300, 114, 300, 141), ZEN(300, 150), P(300, 159, 300, 190));
  else if (mid === 'open') s.push(P(300, 50, 300, 98), TERM(300, 101), TERM(300, 139), P(300, 142, 300, 190));
  else if (mid === 'src') s.push(P(300, 50, 300, 105), SRC(300, 120), P(300, 135, 300, 190));
  else if (mid === 'srci') s.push(P(300, 50, 300, 105), SRCI(300, 120), P(300, 135, 300, 190));
  else s.push(P(300, 50, 300, 72), RV(300, 92), P(300, 112, 300, 133), SRC(300, 148), P(300, 163, 300, 190));
  if (real || mid === 'zen2') { t.push(T(279, real ? 96 : 110, ml[0], 'end'), T(279, real ? 152 : 155, ml[1], 'end')); }
  else ml.forEach((l, i) => t.push(T(279, 124 - (ml.length - 1) * 8 + i * 17, l, 'end')));
  if (iZ) { s.push(CUR(300, real ? 56 : 66, dZ)); t.push(T(311, real ? 66 : 78, iZ, 'start', ACC)); }
  return SVG('-50 0 620 212', s, t);
}

// Axe gradué à trois zones : deux bornes, la zone du milieu est surlignée.
function axe(name, ticks, zones) {
  const s = [P(30, 70, 482, 70), HEAD(490, 70, 1, 0), P(180, 63, 180, 77), P(340, 63, 340, 77), PC(ACC, null, 180, 70, 340, 70)];
  const t = [T(498, 74, name), T(180, 96, ticks[0], 'middle'), T(340, 96, ticks[1], 'middle')];
  [105, 260, 412].forEach((x, i) => zones[i].forEach((l, j) => t.push(T(x, 28 + j * 18, l, 'middle', i === 1 ? ACC : undefined))));
  return SVG('0 0 540 110', s, t);
}

/* ---------- Schémas de l'exercice 1 ---------- */
const svgModeles = SVG('0 0 520 200', [
  TERM(90, 40), P(90, 43, 90, 85), SRC(90, 100), P(90, 115, 90, 160), GND(90, 160), CUR(90, 58, 'd'),
  TERM(260, 40), P(260, 43, 260, 85), SRCI(260, 100), P(260, 115, 260, 160), GND(260, 160), CUR(260, 68, 'u'),
  TERM(430, 40), P(430, 43, 430, 82), TERM(430, 85), TERM(430, 115), P(430, 118, 430, 160), GND(430, 160),
], [
  T(90, 18, 'passante en inverse', 'middle'), T(260, 18, 'passante en direct', 'middle'), T(430, 18, 'bloquée', 'middle'),
  T(78, 44, 'A', 'end'), T(248, 44, 'A', 'end'), T(418, 44, 'A', 'end'),
  T(113, 104, 'V_{Z} = 6 V'), T(283, 104, 'V_{S} = 0,6 V'), T(445, 104, 'ouvert'),
  T(102, 68, 'I_{Z}', 'start', ACC), T(272, 72, 'I_{Z} réel', 'start', ACC),
  T(90, 190, 'u_{L} = +6 V', 'middle', ACC), T(260, 190, 'u_{L} = −0,6 V', 'middle', ACC), T(430, 190, 'I_{Z} = 0', 'middle', ACC),
]);
const svgHypBloq = reg({ src: 'u_{e} = +10 V', r: '~R~ = 100 Ω', mid: 'open', ml: ['hypothèse :', 'I_{Z} = 0'], rl: 'R_{L} = 400 Ω', iR: '~I~', iL: '~I~', uL: 'u_{L} = 8 V ?' });
const svgInvPass = reg({ src: 'u_{e} = +10 V', r: '~R~ = 100 Ω', mid: 'src', ml: ['V_{Z} = 6 V'], rl: 'R_{L} = 400 Ω', iR: 'I_{R} = 40 mA', iL: 'I_{L} = 15 mA', iZ: 'I_{Z} = 25 mA', uL: 'u_{L} = 6 V' });
const svgDirect = reg({ src: 'u_{e} = −10 V', r: '~R~ = 100 Ω', mid: 'srci', ml: ['V_{S} = 0,6 V'], rl: 'R_{L} = 400 Ω', iR: '94 mA', iL: '1,5 mA', iZ: '92,5 mA', dR: 'l', dL: 'l', dZ: 'u', uL: 'u_{L} = −0,6 V' });
const svgAxeUe = axe('u_{e}', ['−0,75 V', '7,5 V'], [['Zener en direct', 'u_{L} = −0,6 V'], ['Zener bloquée', 'u_{L} = 0,8 u_{e}'], ['Zener en inverse', 'u_{L} = +6 V']]);
const svgChrono = (() => {
  const ue = [], ul = [];
  for (let x = 60; x <= 450; x += 3) {
    const v = 10 * Math.sin((x - 60) / 260 * 2 * Math.PI), w = Math.max(-0.6, Math.min(6, 0.8 * v));
    ue.push(x, +(125 - 8 * v).toFixed(1)); ul.push(x, +(125 - 8 * w).toFixed(1));
  }
  return SVG('0 0 520 230', [
    P(60, 125, 472, 125), HEAD(480, 125, 1, 0), P(60, 215, 60, 30), HEAD(60, 22, 0, -1),
    P(55, 45, 60, 45), P(55, 77, 60, 77), P(55, 205, 60, 205),
    PC(SUN, '3 5', 60, 77, 450, 77), PC('currentColor', '5 4', ...ue), PC(ACC, null, ...ul),
  ], [
    T(488, 129, '~t~'), T(50, 49, '10 V', 'end'), T(50, 81, '6 V', 'end'), T(50, 129, '0', 'end'), T(50, 209, '−10 V', 'end'),
    T(140, 40, 'u_{e}'), T(125, 98, 'u_{L}', 'middle', ACC), T(255, 148, '−0,6 V', 'middle', ACC), T(385, 98, 'u_{L}', 'middle', ACC),
  ]);
})();

/* ---------- Schémas de l'exercice 2 ---------- */
const svgStab = reg({ src: '~E~ = 18 V', r: '12 V aux bornes', mid: 'src', ml: ['V_{Z} = 6 V'], rl: 'R_{L} variable', iR: 'I_{R} = 120 mA', iL: 'I_{L}', iZ: 'I_{Z}', uL: 'u_{L} = 6 V' });
const svgPartage = SVG('0 0 520 170', [
  `<rect x="130" y="40" width="270" height="30" stroke="${SUN}"/>`, `<rect x="400" y="40" width="90" height="30" stroke="${ACC}"/>`,
  `<rect x="130" y="110" width="360" height="30" stroke="${ACC}"/>`,
], [
  T(310, 22, 'I_{R} = 120 mA à partager entre la Zener et la charge', 'middle'),
  T(120, 60, 'Zener au maximum', 'end'), T(265, 60, 'I_{Z} = 90 mA', 'middle', SUN), T(445, 60, 'I_{L} = 30 mA', 'middle', ACC),
  T(120, 130, 'Zener à zéro', 'end'), T(310, 130, 'I_{L} = 120 mA', 'middle', ACC),
]);
const svgAxeRL = axe('R_{L}', ['50 Ω', '200 Ω'], [['Zener bloquée', 'plus de régulation'], ['régulation', 'u_{L} = 6 V'], ['I_{Z} dépasse 90 mA', 'Zener détruite']]);
const svgAxeE = axe('~E~', ['10 V', '19 V'], [['Zener bloquée', 'u_{L} sous 6 V'], ['régulation', 'u_{L} = 6 V'], ['I_{Z} dépasse 90 mA', 'Zener détruite']]);
const svgVide = reg({ src: '~E~ = 19 V', r: '~R~ = 100 Ω', mid: 'src', ml: ['V_{Z} = 6 V'], load: false, iR: 'I_{R} = 130 mA', iZ: 'I_{Z} = I_{R}', uL: 'u_{L} = 6 V' });

/* ---------- Schémas de l'exercice 3 ---------- */
const svgSerie = reg({ src: '~E~ = 6 V', r: '~R~ = ?', mid: 'open', ml: ['Zener bloquée', 'I_{Z} = 0'], rl: 'R_{L} = 300 Ω', iR: 'I_{R} = 16 mA', iL: '16 mA', uL: 'u_{L} = 4,8 V' });
const svgTransfert = SVG('0 0 500 212', [
  P(60, 180, 462, 180), HEAD(470, 180, 1, 0), P(60, 180, 60, 26), HEAD(60, 18, 0, -1),
  PC('currentColor', '4 4', 285, 180, 285, 45, 60, 45), PC('currentColor', '4 4', 180, 180, 180, 108, 60, 108), P(420, 180, 420, 185),
  PC(ACC, null, 60, 180, 285, 45, 420, 45), DOT(285, 45, ACC), DOT(180, 108, SUN),
], [
  T(478, 184, '~E~'), T(60, 12, 'u_{L}', 'middle'), T(52, 49, '9 V', 'end'), T(52, 112, '4,8 V', 'end'), T(52, 184, '0', 'end'),
  T(180, 198, '6 V', 'middle'), T(285, 198, '11,25 V', 'middle'), T(420, 198, '18 V', 'middle'),
  T(72, 72, 'Zener bloquée :'), T(72, 89, 'pente 0,8'), T(352, 34, 'régulation : u_{L} = 9 V', 'middle'),
]);
const svgReel = reg({ src: '~E~ : 13 à 17 V', r: '~R~ = 75 Ω', mid: 'real', ml: ['r_{Z} = 5 Ω', 'V_{Z} = 9 V'], load: false, iR: 'I_{Z}', uL: 'u_{L} = V_{Z} + r_{Z} I_{Z}' });

/* ---------- Schémas de l'exercice 4 ---------- */
const svgDeux = reg({ src: '~E~ : 20 à 26 V', r: '~R~ = ?', mid: 'zen2', ml: ['6 V', '6 V'], rl: 'R_{L} = 400 Ω', iR: 'I_{R} = I_{Z} + I_{L}', iL: 'I_{L} = 30 mA', iZ: 'I_{Z}', uL: 'u_{L} = 12 V' });
const svgAxeR = axe('~R~', ['100 Ω', '200 Ω'], [['~R~ trop petite', 'destruction à 26 V'], ['régulation sur', 'toute la plage de ~E~'], ['~R~ trop grande', 'décrochage à 20 V']]);

export default {
  'elec-td4': {
    /* ============================ Exercice 1 ============================ */
    '0.0': [
      { t: String.raw`Ce qu'on te demande : trois modèles, un par état`,
        b: [
          { p: String.raw`Une Zener idéale se remplace par un composant simple, différent selon son état. Il y a trois états, donc trois modèles à donner, avec pour chacun la tension $u_L$ et le signe de $I_Z$.` },
          { p: String.raw`Repère d'abord les conventions de la figure : $u_L$ est la tension du nœud A (cathode) par rapport à la masse (anode), et $I_Z$ est compté positif quand il descend de la cathode vers l'anode. C'est le sens inverse d'une diode ordinaire.` },
        ] },
      { t: String.raw`Les deux états passants : une source de tension`,
        b: [
          { svg: svgModeles, cap: String.raw`Les trois modèles de la Zener idéale, vus entre le nœud A et la masse.` },
          { list: [
            String.raw`Passante en inverse : la tension inverse est bloquée à $V_Z$. Modèle : source de tension $V_Z$, borne + côté cathode. Donc $u_L = +V_Z = 6\ \mathrm{V}$. Le courant descend, dans le sens de la flèche : $I_Z \gt 0$.`,
            String.raw`Passante en direct : la Zener redevient une diode ordinaire de seuil $V_S$. Modèle : source $V_S$, borne + côté anode. L'anode est à la masse, donc A est $0{,}6\ \mathrm{V}$ plus bas : $u_L = -V_S = -0{,}6\ \mathrm{V}$. Le courant monte, contre la flèche : $I_Z \lt 0$.`,
          ] },
        ] },
      { t: String.raw`L'état bloqué : un interrupteur ouvert`,
        b: [
          { p: String.raw`Entre les deux, aucun courant ne passe : $I_Z = 0$, la branche est ouverte. La tension $u_L$ n'est alors plus imposée par la Zener, c'est le reste du circuit qui la fixe.` },
          { f: String.raw`-V_S \lt u_L \lt V_Z \quad\Longleftrightarrow\quad -0{,}6\ \mathrm{V} \lt u_L \lt 6\ \mathrm{V}`, n: String.raw`Condition pour rester bloquée : ne toucher aucun des deux seuils.` },
          { warn: String.raw`Dans l'état bloqué, on connaît le courant (zéro) mais pas la tension. Dans un état passant, c'est l'inverse : on connaît la tension, et le courant se calcule avec le reste du circuit.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`La méthode : supposer un état, puis le vérifier`,
        b: [
          { p: String.raw`Tu ne sais pas d'avance dans quel état est la Zener. La méthode est toujours la même : tu supposes un état, tu calcules, et tu regardes si le résultat respecte la condition de cet état.` },
          { p: String.raw`L'hypothèse la plus simple à tester est « bloquée », car le circuit devient un simple pont diviseur. Sa condition de validité est $-0{,}6\ \mathrm{V} \lt u_L \lt 6\ \mathrm{V}$ (question précédente).` },
        ] },
      { t: String.raw`Temps 1 : hypothèse « Zener bloquée »`,
        b: [
          { svg: svgHypBloq, cap: String.raw`Hypothèse : la branche de la Zener est ouverte. $R$ et $R_L$ sont en série, parcourues par le même courant $I$.` },
          { f: String.raw`u_L = u_e\,\frac{R_L}{R + R_L} = 10 \times \frac{400}{100 + 400} = 10 \times \frac{4}{5} = 8\ \mathrm{V}`, n: String.raw`Pont diviseur : la tension se partage au prorata des résistances.` },
        ] },
      { t: String.raw`Temps 2 : la vérification échoue`,
        b: [
          { p: String.raw`On trouve $u_L = 8\ \mathrm{V}$, qui est supérieur à $V_Z = 6\ \mathrm{V}$. Or une Zener bloquée ne peut pas avoir plus de $V_Z$ à ses bornes. L'hypothèse est contradictoire : la Zener n'est pas bloquée.` },
          { p: String.raw`La tension dépasse par le haut, du côté de $+V_Z$ : la Zener conduit donc en inverse. Elle se remplace par une source $V_Z$ et impose $u_L = V_Z = 6\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Les trois courants avec le bon modèle`,
        b: [
          { svg: svgInvPass, cap: String.raw`Zener remplacée par une source de $6\ \mathrm{V}$. Le nœud A est à $6\ \mathrm{V}$.` },
          { f: String.raw`I_R = \frac{u_e - u_L}{R} = \frac{10 - 6}{100} = \frac{4}{100} = 0{,}04\ \mathrm{A} = 40\ \mathrm{mA}`, n: String.raw`Loi d'Ohm sur $R$ : la tension à ses bornes est l'écart entre la source et le nœud A.` },
          { f: String.raw`I_L = \frac{u_L}{R_L} = \frac{6}{400} = \frac{1{,}5}{100} = 0{,}015\ \mathrm{A} = 15\ \mathrm{mA}`, n: String.raw`Loi d'Ohm sur $R_L$, qui est sous $6\ \mathrm{V}$.` },
          { f: String.raw`I_R = I_Z + I_L \quad\Longrightarrow\quad I_Z = I_R - I_L = 40 - 15 = 25\ \mathrm{mA}`, n: String.raw`Loi des nœuds en A : ce qui arrive par $R$ repart par la Zener et par la charge.` },
        ] },
      { t: String.raw`Contrôle : le nouvel état est-il cohérent ?`,
        b: [
          { p: String.raw`Dans l'état « passante en inverse », la condition à vérifier porte sur le courant : il faut $I_Z \gt 0$. On trouve $+25\ \mathrm{mA}$ : c'est cohérent, l'état est le bon.` },
          { warn: String.raw`$I_Z$ n'est pas $I_R$. Sur les $40\ \mathrm{mA}$ qui arrivent, la charge en prend $15$ : il n'en reste que $25$ pour la Zener.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Même méthode, avec une entrée négative`,
        b: [
          { p: String.raw`On refait le test de la question précédente : on suppose la Zener bloquée et on calcule $u_L$ avec le pont diviseur.` },
          { f: String.raw`u_L = u_e\,\frac{R_L}{R + R_L} = -10 \times \frac{4}{5} = -8\ \mathrm{V}` },
          { p: String.raw`$-8\ \mathrm{V}$ est en dessous de $-V_S = -0{,}6\ \mathrm{V}$ : impossible pour une Zener bloquée. La tension sort cette fois par le bas, du côté de $-V_S$ : la Zener conduit en direct, comme une diode ordinaire.` },
        ] },
      { t: String.raw`Le modèle : source de 0,6 V, borne + à la masse`,
        b: [
          { svg: svgDirect, cap: String.raw`Zener passante en direct. Les flèches montrent le sens réel des courants : tout remonte vers la source.` },
          { p: String.raw`En direct, l'anode (à la masse) est $0{,}6\ \mathrm{V}$ au-dessus de la cathode (nœud A). Donc $u_L = -V_S = -0{,}6\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Les courants, en gardant les flèches de l'énoncé`,
        b: [
          { p: String.raw`On garde les formules de la question précédente, avec les flèches de l'énoncé. Les signes sortiront tout seuls.` },
          { f: String.raw`I_R = \frac{u_e - u_L}{R} = \frac{-10 - (-0{,}6)}{100} = \frac{-9{,}4}{100} = -0{,}094\ \mathrm{A} = -94\ \mathrm{mA}` },
          { f: String.raw`I_L = \frac{u_L}{R_L} = \frac{-0{,}6}{400} = \frac{-0{,}15}{100} = -0{,}0015\ \mathrm{A} = -1{,}5\ \mathrm{mA}` },
          { f: String.raw`I_Z = I_R - I_L = -94 - (-1{,}5) = -94 + 1{,}5 = -92{,}5\ \mathrm{mA}`, n: String.raw`Loi des nœuds en A, inchangée.` },
        ] },
      { t: String.raw`Lire le signe : valeur et sens`,
        b: [
          { p: String.raw`$I_Z$ est négatif : le courant réel circule contre la flèche de l'énoncé, donc de l'anode vers la cathode. C'est bien le sens direct, ce qui confirme l'état choisi. La Zener est traversée par $92{,}5\ \mathrm{mA}$ en direct.` },
          { p: String.raw`Contrôle sur le schéma : au nœud A arrivent $92{,}5\ \mathrm{mA}$ par la Zener et $1{,}5\ \mathrm{mA}$ par la charge, et $94\ \mathrm{mA}$ repartent par $R$. Le compte est bon.` },
          { warn: String.raw`Attention au double signe moins dans $u_e - u_L$ : $-10 - (-0{,}6) = -9{,}4$ et non $-10{,}6$.` },
        ] },
    ],
    '0.3': [
      { t: String.raw`Zener bloquée : traduire la condition sur l'entrée`,
        b: [
          { p: String.raw`Quand la Zener est bloquée, on a vu que le circuit est un pont diviseur : $u_L = u_e \times \dfrac{400}{500} = 0{,}8\,u_e$.` },
          { p: String.raw`Elle reste bloquée tant que $u_L$ est entre ses deux seuils. On remplace $u_L$ par $0{,}8\,u_e$ dans cette condition :` },
          { f: String.raw`-V_S \lt 0{,}8\,u_e \lt V_Z \quad\Longleftrightarrow\quad -0{,}6 \lt 0{,}8\,u_e \lt 6` },
        ] },
      { t: String.raw`Diviser par 0,8, à la main`,
        b: [
          { p: String.raw`$0{,}8$ est positif : on divise les trois membres sans changer le sens des inégalités. Diviser par $0{,}8$, c'est multiplier par $\dfrac{10}{8} = 1{,}25$.` },
          { f: String.raw`\frac{6}{0{,}8} = 6 \times 1{,}25 = 7{,}5 \qquad \frac{0{,}6}{0{,}8} = 0{,}6 \times 1{,}25 = 0{,}75` },
          { f: String.raw`-0{,}75\ \mathrm{V} \lt u_e \lt 7{,}5\ \mathrm{V}` },
          { svg: svgAxeUe, cap: String.raw`Les trois états de la Zener selon la valeur de $u_e$.` },
        ] },
      { t: String.raw`Construire la courbe par morceaux`,
        b: [
          { p: String.raw`La sinusoïde d'amplitude $10\ \mathrm{V}$ traverse les trois zones. Tu traces d'abord $0{,}8\,u_e$ (une sinusoïde d'amplitude $8\ \mathrm{V}$), puis tu la coupes aux deux niveaux que la Zener impose.` },
          { list: [
            String.raw`$-0{,}75\ \mathrm{V} \lt u_e \lt 7{,}5\ \mathrm{V}$ : Zener bloquée, $u_L = 0{,}8\,u_e$.`,
            String.raw`$u_e \gt 7{,}5\ \mathrm{V}$ : Zener passante en inverse, $u_L$ reste à $+6\ \mathrm{V}$.`,
            String.raw`$u_e \lt -0{,}75\ \mathrm{V}$ : Zener passante en direct, $u_L$ reste à $-0{,}6\ \mathrm{V}$.`,
          ] },
          { svg: svgChrono, cap: String.raw`En pointillés $u_e(t)$, en trait plein $u_L(t)$ : écrêtée à $+6\ \mathrm{V}$ en haut et à $-0{,}6\ \mathrm{V}$ en bas.` },
        ] },
      { t: String.raw`Contrôle de l'allure`,
        b: [
          { p: String.raw`Aux deux seuils, la courbe est continue : $0{,}8 \times 7{,}5 = 6\ \mathrm{V}$ et $0{,}8 \times (-0{,}75) = -0{,}6\ \mathrm{V}$. Les morceaux se raccordent sans saut.` },
          { p: String.raw`Le seuil négatif ($-0{,}75\ \mathrm{V}$) est très proche de zéro : l'alternance négative est presque entièrement rabotée, alors que l'alternance positive garde sa forme jusqu'à $6\ \mathrm{V}$.` },
        ] },
    ],
    /* ============================ Exercice 2 ============================ */
    '1.0': [
      { t: String.raw`Ce que « la Zener régule » t'apprend`,
        b: [
          { p: String.raw`« La Zener régule » veut dire qu'elle est passante en inverse : elle se remplace par une source $V_Z$ et fixe la tension du nœud A à $u_L = V_Z = 6\ \mathrm{V}$, quelle que soit la charge.` },
          { svg: svgStab, cap: String.raw`Zener remplacée par son modèle. La résistance $R$ est coincée entre $E = 18\ \mathrm{V}$ et le nœud A à $6\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Loi d'Ohm sur la résistance série`,
        b: [
          { p: String.raw`Les deux bornes de $R$ sont à des potentiels connus : $E$ à gauche, $V_Z$ à droite. La tension à ses bornes est leur différence.` },
          { f: String.raw`I_R = \frac{E - V_Z}{R} = \frac{18 - 6}{100} = \frac{12}{100} = 0{,}12\ \mathrm{A} = 120\ \mathrm{mA}` },
        ] },
      { t: String.raw`Dépend-il de la charge ?`,
        b: [
          { p: String.raw`Regarde la formule : elle ne contient que $E$, $V_Z$ et $R$. Ni $R_L$ ni $I_Z$ n'y figurent. Tant que la Zener régule, $I_R$ reste à $120\ \mathrm{mA}$.` },
          { p: String.raw`Ce qui change avec $R_L$, c'est la façon dont ces $120\ \mathrm{mA}$ se partagent entre la Zener et la charge. C'est l'idée clé de toute la partie 1.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`La loi des nœuds en A`,
        b: [
          { p: String.raw`Au nœud A, un courant arrive ($I_R$, par la résistance) et deux repartent ($I_Z$ vers la Zener, $I_L$ vers la charge). La somme de ce qui entre vaut la somme de ce qui sort.` },
          { f: String.raw`I_R = I_Z + I_L \quad\Longrightarrow\quad I_L = I_R - I_Z` },
        ] },
      { t: String.raw`Les limites de la Zener fixent celles de la charge`,
        b: [
          { p: String.raw`$I_R$ est fixe ($120\ \mathrm{mA}$). Donc quand $I_Z$ augmente, $I_L$ diminue d'autant, et inversement. Rappel du cours : la Zener régule seulement si $I_{Z,min} \le I_Z \le I_{Z,max}$, ici $0 \le I_Z \le 90\ \mathrm{mA}$.` },
          { svg: svgPartage, cap: String.raw`Les deux cas extrêmes du partage de $I_R$.` },
        ] },
      { t: String.raw`Les deux valeurs extrêmes`,
        b: [
          { f: String.raw`I_{L,min} = I_R - I_{Z,max} = 120 - 90 = 30\ \mathrm{mA}`, n: String.raw`La Zener prend le plus possible : il reste le moins possible pour la charge.` },
          { f: String.raw`I_{L,max} = I_R - I_{Z,min} = 120 - 0 = 120\ \mathrm{mA}`, n: String.raw`La Zener ne prend plus rien : tout va dans la charge.` },
          { warn: String.raw`Les indices se croisent à cause du signe moins : le minimum de $I_L$ va avec le maximum de $I_Z$.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Passer du courant à la résistance`,
        b: [
          { p: String.raw`Tant que la régulation tient, la charge est sous $V_Z = 6\ \mathrm{V}$. La loi d'Ohm donne $R_L = \dfrac{V_Z}{I_L}$.` },
          { p: String.raw`$I_L$ est au dénominateur : un grand courant correspond à une petite résistance. Les indices se croisent donc encore une fois.` },
        ] },
      { t: String.raw`Les deux divisions, à la main`,
        b: [
          { f: String.raw`R_{L,min} = \frac{V_Z}{I_{L,max}} = \frac{6}{0{,}12} = \frac{600}{12} = 50\ \Omega`, n: String.raw`On multiplie haut et bas par 100 pour faire disparaître la virgule.` },
          { f: String.raw`R_{L,max} = \frac{V_Z}{I_{L,min}} = \frac{6}{0{,}03} = \frac{600}{3} = 200\ \Omega` },
          { warn: String.raw`Convertis les mA en A avant de diviser : $120\ \mathrm{mA} = 0{,}12\ \mathrm{A}$ et $30\ \mathrm{mA} = 0{,}03\ \mathrm{A}$.` },
        ] },
      { t: String.raw`Sortie par le bas : la Zener se bloque`,
        b: [
          { p: String.raw`Si $R_L$ est inférieure à $50\ \Omega$, la charge sous $6\ \mathrm{V}$ réclamerait plus de $120\ \mathrm{mA}$, donc plus que $I_R$. Il faudrait $I_Z$ négatif, ce qui est impossible en inverse : la Zener se bloque.` },
          { p: String.raw`Il reste un pont diviseur $R$, $R_L$. Exemple avec $R_L = 25\ \Omega$ : $u_L = 18 \times \dfrac{25}{125} = 3{,}6\ \mathrm{V}$, en dessous de $V_Z$. La tension n'est plus régulée.` },
        ] },
      { t: String.raw`Sortie par le haut : la Zener est détruite`,
        b: [
          { p: String.raw`Si $R_L$ est supérieure à $200\ \Omega$, la charge prend moins de $30\ \mathrm{mA}$. La Zener doit écouler le reste, soit plus de $90\ \mathrm{mA}$ : elle dépasse $I_{Z,max}$ et elle est détruite.` },
          { svg: svgAxeRL, cap: String.raw`Bilan de la régulation aval : la plage de charge acceptable.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`Ce qui change dans la partie 2`,
        b: [
          { p: String.raw`Les rôles s'inversent. La charge est fixe, donc $I_L$ est fixe. C'est $E$ qui varie, donc $I_R$ varie. Le schéma et la loi des nœuds $I_R = I_Z + I_L$ restent les mêmes.` },
        ] },
      { t: String.raw`Le courant de charge`,
        b: [
          { f: String.raw`I_L = \frac{V_Z}{R_L} = \frac{6}{150} = \frac{2}{50} = \frac{4}{100} = 0{,}04\ \mathrm{A} = 40\ \mathrm{mA}`, n: String.raw`On simplifie par 3, puis on double haut et bas pour avoir un dénominateur de 100.` },
        ] },
      { t: String.raw`Les limites de la Zener, reportées sur le courant de R`,
        b: [
          { p: String.raw`Cette fois il n'y a pas de signe moins : $I_R = I_Z + I_L$ avec $I_L$ fixe. $I_R$ est minimal quand $I_Z$ est minimal, maximal quand $I_Z$ est maximal.` },
          { f: String.raw`I_{R,min} = I_{Z,min} + I_L = 0 + 40 = 40\ \mathrm{mA}` },
          { f: String.raw`I_{R,max} = I_{Z,max} + I_L = 90 + 40 = 130\ \mathrm{mA}` },
        ] },
    ],
    '1.4': [
      { t: String.raw`Relier la tension d'entrée au courant de R`,
        b: [
          { p: String.raw`On parcourt la maille de gauche : source $E$, résistance $R$, Zener. La tension de la source se retrouve aux bornes de $R$ (soit $R\,I_R$) et aux bornes de la Zener (soit $V_Z$).` },
          { f: String.raw`E = R\,I_R + V_Z`, n: String.raw`Loi des mailles. C'est la même relation qu'à la question 1, écrite dans l'autre sens.` },
          { p: String.raw`$E$ augmente avec $I_R$ : la plus petite tension va avec le plus petit courant.` },
        ] },
      { t: String.raw`Les deux bornes de la plage`,
        b: [
          { f: String.raw`E_{min} = R\,I_{R,min} + V_Z = 100 \times 0{,}04 + 6 = 4 + 6 = 10\ \mathrm{V}` },
          { f: String.raw`E_{max} = R\,I_{R,max} + V_Z = 100 \times 0{,}13 + 6 = 13 + 6 = 19\ \mathrm{V}` },
          { p: String.raw`La tension de sortie est régulée pour $10\ \mathrm{V} \le E \le 19\ \mathrm{V}$.` },
          { svg: svgAxeE, cap: String.raw`Bilan de la régulation amont, avec $R_L = 150\ \Omega$.` },
        ] },
      { t: String.raw`Contrôle par le pont diviseur`,
        b: [
          { p: String.raw`À $E_{min}$, la Zener est juste à la limite du blocage ($I_Z = 0$). Le pont diviseur doit alors donner exactement $V_Z$ :` },
          { f: String.raw`u_L = E_{min}\,\frac{R_L}{R + R_L} = 10 \times \frac{150}{250} = 10 \times 0{,}6 = 6\ \mathrm{V}`, n: String.raw`On retombe bien sur $V_Z$.` },
        ] },
    ],
    '1.5': [
      { t: String.raw`Débrancher la charge : où va le courant ?`,
        b: [
          { p: String.raw`Sans charge, la branche de droite disparaît : $I_L = 0$. La loi des nœuds devient $I_R = I_Z$. Tout le courant de $R$ passe dans la Zener.` },
          { svg: svgVide, cap: String.raw`Charge débranchée avec $E = E_{max} = 19\ \mathrm{V}$ : une seule maille.` },
        ] },
      { t: String.raw`Le courant dans la Zener à vide`,
        b: [
          { f: String.raw`I_Z = I_R = \frac{E_{max} - V_Z}{R} = \frac{19 - 6}{100} = \frac{13}{100} = 0{,}13\ \mathrm{A} = 130\ \mathrm{mA}` },
          { p: String.raw`$130\ \mathrm{mA}$ dépasse $I_{Z,max} = 90\ \mathrm{mA}$ : la Zener est détruite. La limite $E_{max} = 19\ \mathrm{V}$ n'était valable que parce que la charge détournait $40\ \mathrm{mA}$.` },
        ] },
      { t: String.raw`La limite qui protège la Zener dans tous les cas`,
        b: [
          { p: String.raw`Le pire cas pour la Zener est la marche à vide, puisqu'elle reçoit tout. On impose donc $I_Z = I_R \le I_{Z,max}$ avec $I_L = 0$, et on reprend la loi des mailles.` },
          { f: String.raw`E_{max} = V_Z + R\,I_{Z,max} = 6 + 100 \times 0{,}09 = 6 + 9 = 15\ \mathrm{V}` },
          { p: String.raw`Avec $E \le 15\ \mathrm{V}$, la Zener survit avec ou sans charge. Contrôle : $\dfrac{15 - 6}{100} = 90\ \mathrm{mA}$, pile la limite.` },
        ] },
    ],
    /* ============================ Exercice 3 ============================ */
    '2.0': [
      { t: String.raw`Trouver l'état de la Zener avant tout calcul`,
        b: [
          { p: String.raw`Pour qu'une Zener conduise en inverse, il faut que la tension à ses bornes atteigne $V_Z = 9\ \mathrm{V}$. Or la source ne fournit que $E = 6\ \mathrm{V}$, et la tension du nœud A ne peut pas dépasser celle de la source. La Zener est donc bloquée : $I_Z = 0$.` },
          { svg: svgSerie, cap: String.raw`Zener bloquée : $R$ et $R_L$ sont en série, traversées par le même courant de $16\ \mathrm{mA}$.` },
        ] },
      { t: String.raw`La maille unique`,
        b: [
          { p: String.raw`La branche de la Zener étant ouverte, il ne reste qu'une maille : $E$, $R$, $R_L$. Les deux résistances en série s'ajoutent.` },
          { f: String.raw`E = (R + R_L)\,I_R` },
          { f: String.raw`R + R_L = \frac{E}{I_R} \quad\Longrightarrow\quad R = \frac{E}{I_R} - R_L`, n: String.raw`On divise par $I_R$, puis on passe $R_L$ de l'autre côté.` },
        ] },
      { t: String.raw`Application numérique`,
        b: [
          { f: String.raw`\frac{E}{I_R} = \frac{6}{0{,}016} = 375\ \Omega`, n: String.raw`Valeur donnée par l'énoncé. Pour la retrouver : $\dfrac{6000}{16} = 375$.` },
          { f: String.raw`R = 375 - 300 = 75\ \Omega` },
        ] },
      { t: String.raw`Contrôle de l'hypothèse`,
        b: [
          { f: String.raw`u_L = R_L\,I_R = 300 \times 0{,}016 = 4{,}8\ \mathrm{V} \lt V_Z = 9\ \mathrm{V}`, n: String.raw`La Zener est bien bloquée.` },
          { warn: String.raw`Le réflexe $R = \dfrac{E - V_Z}{I_R}$ est faux ici : il suppose que le nœud A est à $V_Z$, ce qui n'est vrai que si la Zener régule. Il donnerait $\dfrac{6 - 9}{0{,}016}$, une résistance négative : signal d'alarme.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Ce qui se passe au seuil`,
        b: [
          { p: String.raw`Quand $E$ augmente en partant de zéro, la Zener est d'abord bloquée et $u_L$ est donnée par le pont diviseur. La régulation commence à l'instant où cette tension atteint $V_Z$ : la Zener se met alors à conduire.` },
          { f: String.raw`u_L = E\,\frac{R_L}{R + R_L} = E \times \frac{300}{375} = 0{,}8\,E`, n: String.raw`Zener bloquée. $\dfrac{300}{375} = \dfrac{4}{5}$ en simplifiant par 75.` },
        ] },
      { t: String.raw`Isoler la tension d'entrée`,
        b: [
          { f: String.raw`E\,\frac{R_L}{R + R_L} \ge V_Z` },
          { f: String.raw`E \ge V_Z\,\frac{R + R_L}{R_L}`, n: String.raw`On multiplie les deux membres par $\dfrac{R + R_L}{R_L}$, qui est positif.` },
        ] },
      { t: String.raw`Application numérique`,
        b: [
          { f: String.raw`E_{seuil} = 9 \times \frac{375}{300} = 9 \times 1{,}25 = 9 + \frac{9}{4} = 9 + 2{,}25 = 11{,}25\ \mathrm{V}` },
          { p: String.raw`Contrôle : $0{,}8 \times 11{,}25 = 9\ \mathrm{V}$. Et le seuil est supérieur à $V_Z$, ce qui est normal : le pont diviseur fait perdre une partie de $E$ dans $R$.` },
        ] },
    ],
    '2.2': [
      { t: String.raw`Deux régimes, deux morceaux de courbe`,
        b: [
          { p: String.raw`Une caractéristique de transfert donne la sortie en fonction de l'entrée. Ici la Zener a deux états possibles ($E$ est positif), donc la courbe a deux morceaux, séparés par le seuil $11{,}25\ \mathrm{V}$.` },
          { list: [
            String.raw`$E \lt 11{,}25\ \mathrm{V}$ : Zener bloquée, $u_L = 0{,}8\,E$. C'est une droite qui passe par l'origine, de pente $0{,}8$.`,
            String.raw`$E \ge 11{,}25\ \mathrm{V}$ : Zener passante, $u_L = V_Z = 9\ \mathrm{V}$. C'est un palier horizontal.`,
          ] },
        ] },
      { t: String.raw`Placer les points utiles`,
        b: [
          { list: [
            String.raw`L'origine : $E = 0$ donne $u_L = 0$.`,
            String.raw`Le point de cassure : $(11{,}25\ \mathrm{V}\ ;\ 9\ \mathrm{V})$, où la droite rejoint le palier.`,
            String.raw`La fin du tracé : $(18\ \mathrm{V}\ ;\ 9\ \mathrm{V})$.`,
            String.raw`Un point de contrôle : celui de la question 1, $(6\ \mathrm{V}\ ;\ 4{,}8\ \mathrm{V})$. Il est bien sur la droite : $0{,}8 \times 6 = 4{,}8$.`,
          ] },
          { svg: svgTransfert, cap: String.raw`Caractéristique de transfert. En jaune, le point de mesure de la question 1.` },
        ] },
      { t: String.raw`Ce qu'il faut écrire sur la copie`,
        b: [
          { p: String.raw`Gradue les deux axes en volts, indique la pente $0{,}8$ sur la partie montante, les coordonnées du point de cassure, et la valeur $9\ \mathrm{V}$ du palier. La courbe est continue : pas de saut au seuil.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`D'abord l'état de la Zener`,
        b: [
          { p: String.raw`$E = 18\ \mathrm{V}$ est au-dessus du seuil $11{,}25\ \mathrm{V}$ : on est sur le palier. La Zener régule et le nœud A est à $u_L = V_Z = 9\ \mathrm{V}$. On peut cette fois utiliser les formules de régulation.` },
        ] },
      { t: String.raw`Les deux courants connus par la loi d'Ohm`,
        b: [
          { f: String.raw`I_R = \frac{E - V_Z}{R} = \frac{18 - 9}{75} = \frac{9}{75} = \frac{3}{25} = \frac{12}{100} = 0{,}12\ \mathrm{A} = 120\ \mathrm{mA}`, n: String.raw`On simplifie par 3, puis on multiplie haut et bas par 4.` },
          { f: String.raw`I_L = \frac{V_Z}{R_L} = \frac{9}{300} = \frac{3}{100} = 0{,}03\ \mathrm{A} = 30\ \mathrm{mA}` },
        ] },
      { t: String.raw`La loi des nœuds en A`,
        b: [
          { f: String.raw`I_Z = I_R - I_L = 120 - 30 = 90\ \mathrm{mA}` },
          { p: String.raw`Contrôle : $I_Z$ est positif, la Zener conduit bien en inverse. C'est cohérent avec l'état annoncé.` },
        ] },
    ],
    '2.4': [
      { t: String.raw`Le modèle de la Zener réelle`,
        b: [
          { p: String.raw`Une Zener réelle passante en inverse n'est plus une source parfaite : sa tension monte un peu quand le courant augmente. Modèle du cours : une source $V_Z$ en série avec une petite résistance $r_Z$.` },
          { svg: svgReel, cap: String.raw`Charge débranchée, Zener réelle : une seule maille, un seul courant $I_Z$.` },
        ] },
      { t: String.raw`La maille : le courant`,
        b: [
          { p: String.raw`Sans charge, le courant de $R$ est aussi celui de la Zener. Dans la maille, $E$ se répartit entre $R$, $r_Z$ et la source $V_Z$.` },
          { f: String.raw`E = R\,I_Z + r_Z\,I_Z + V_Z \quad\Longrightarrow\quad I_Z = \frac{E - V_Z}{R + r_Z}`, n: String.raw`Avec $R + r_Z = 75 + 5 = 80\ \Omega$.` },
          { f: String.raw`I_{Z,min} = \frac{13 - 9}{80} = \frac{4}{80} = \frac{1}{20} = 0{,}05\ \mathrm{A} = 50\ \mathrm{mA}` },
          { f: String.raw`I_{Z,max} = \frac{17 - 9}{80} = \frac{8}{80} = \frac{1}{10} = 0{,}1\ \mathrm{A} = 100\ \mathrm{mA}` },
        ] },
      { t: String.raw`La tension aux bornes de la Zener`,
        b: [
          { p: String.raw`La tension de sortie est prise aux bornes de l'ensemble source et $r_Z$ : à $V_Z$ s'ajoute la chute de tension dans $r_Z$.` },
          { f: String.raw`u_L = V_Z + r_Z\,I_Z` },
          { f: String.raw`u_{L,min} = 9 + 5 \times 0{,}05 = 9 + 0{,}25 = 9{,}25\ \mathrm{V}` },
          { f: String.raw`u_{L,max} = 9 + 5 \times 0{,}1 = 9 + 0{,}5 = 9{,}5\ \mathrm{V}` },
        ] },
      { t: String.raw`Commentaire : la qualité de la régulation`,
        b: [
          { p: String.raw`L'entrée varie de $17 - 13 = 4\ \mathrm{V}$, la sortie de $9{,}5 - 9{,}25 = 0{,}25\ \mathrm{V}$ seulement. Le rapport vaut $\dfrac{4}{0{,}25} = 16$.` },
          { f: String.raw`\frac{\Delta E}{\Delta u_L} = \frac{R + r_Z}{r_Z} = \frac{80}{5} = 16`, n: String.raw`Pour les variations, $r_Z$ et $R$ forment un pont diviseur : la sortie ne récupère que la part de $r_Z$.` },
          { p: String.raw`La régulation n'est plus parfaite, mais elle reste bonne tant que $r_Z$ est petite devant $R$.` },
        ] },
    ],
    /* ============================ Exercice 4 ============================ */
    '3.0': [
      { t: String.raw`Deux Zener en série : les tensions s'ajoutent`,
        b: [
          { p: String.raw`Les deux Zener sont dans la même branche : elles sont traversées par le même courant $I_Z$ et, quand elles régulent, chacune a $V_Z = 6\ \mathrm{V}$ à ses bornes. La tension entre A et la masse est la somme des deux.` },
          { f: String.raw`u_L = V_Z + V_Z = 6 + 6 = 12\ \mathrm{V}` },
          { svg: svgDeux, cap: String.raw`L'ensemble des deux Zener se comporte comme une seule Zener de $12\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Le courant dans la charge`,
        b: [
          { f: String.raw`I_L = \frac{u_L}{R_L} = \frac{12}{400} = \frac{3}{100} = 0{,}03\ \mathrm{A} = 30\ \mathrm{mA}`, n: String.raw`Loi d'Ohm sur $R_L$, sous $12\ \mathrm{V}$.` },
          { p: String.raw`Ce courant est fixe : ni $E$ ni $R$ ne le changent tant que la régulation tient. Il servira dans les deux questions suivantes.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`Exprimer le courant des Zener`,
        b: [
          { p: String.raw`Tout part de deux relations déjà vues : la loi d'Ohm sur $R$ et la loi des nœuds en A.` },
          { f: String.raw`I_R = \frac{E - u_L}{R} \qquad I_R = I_Z + I_L \quad\Longrightarrow\quad I_Z = \frac{E - u_L}{R} - I_L` },
          { p: String.raw`Lis cette formule : $I_Z$ diminue quand $R$ augmente, et diminue aussi quand $E$ diminue.` },
        ] },
      { t: String.raw`Choisir le cas le plus défavorable`,
        b: [
          { p: String.raw`Une résistance trop grande laisse passer trop peu de courant : le risque est de descendre sous $I_{Z,min} = 10\ \mathrm{mA}$, et les Zener décrochent. Ce risque est le plus fort quand $E$ est la plus faible.` },
          { p: String.raw`Tu te places donc à $E_{min} = 20\ \mathrm{V}$ et tu imposes $I_Z \ge I_{Z,min}$. Si la condition tient là, elle tient pour toutes les valeurs de $E$ plus grandes.` },
        ] },
      { t: String.raw`Résoudre l'inégalité`,
        b: [
          { f: String.raw`\frac{E_{min} - u_L}{R} \ge I_{Z,min} + I_L`, n: String.raw`Le courant de $R$ doit couvrir le minimum des Zener plus la charge.` },
          { f: String.raw`R \le \frac{E_{min} - u_L}{I_{Z,min} + I_L} = R_{max}`, n: String.raw`On échange $R$ et le second membre, tous deux positifs : le sens de l'inégalité se retourne pour $R$.` },
        ] },
      { t: String.raw`Application numérique`,
        b: [
          { f: String.raw`R_{max} = \frac{20 - 12}{0{,}01 + 0{,}03} = \frac{8}{0{,}04} = \frac{800}{4} = 200\ \Omega` },
          { p: String.raw`Contrôle : avec $R = 200\ \Omega$ et $E = 20\ \mathrm{V}$, $I_R = \dfrac{8}{200} = 40\ \mathrm{mA}$, donc $I_Z = 40 - 30 = 10\ \mathrm{mA}$. C'est exactement $I_{Z,min}$.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`L'autre cas défavorable`,
        b: [
          { p: String.raw`Une résistance trop petite laisse passer trop de courant : le risque est de dépasser $I_{Z,max} = 110\ \mathrm{mA}$ et de détruire les Zener. Ce risque est le plus fort quand $E$ est la plus grande.` },
          { p: String.raw`Tu te places à $E_{max} = 26\ \mathrm{V}$ et tu imposes $I_Z \le I_{Z,max}$.` },
        ] },
      { t: String.raw`Résoudre l'inégalité`,
        b: [
          { f: String.raw`\frac{E_{max} - u_L}{R} \le I_{Z,max} + I_L \quad\Longrightarrow\quad R \ge \frac{E_{max} - u_L}{I_{Z,max} + I_L} = R_{min}` },
          { f: String.raw`R_{min} = \frac{26 - 12}{0{,}11 + 0{,}03} = \frac{14}{0{,}14} = \frac{1400}{14} = 100\ \Omega` },
          { warn: String.raw`N'oublie pas $I_L$ au dénominateur : $R$ est traversée par $I_Z + I_L$, pas par $I_Z$ seul. Sans lui tu trouverais $\dfrac{14}{0{,}11}$, une valeur fausse.` },
        ] },
      { t: String.raw`La plage finale`,
        b: [
          { p: String.raw`Les deux conditions doivent être vraies en même temps : $100\ \Omega \le R \le 200\ \Omega$.` },
          { svg: svgAxeR, cap: String.raw`Choix de la résistance série.` },
        ] },
      { t: String.raw`Contrôle aux deux bouts`,
        b: [
          { p: String.raw`Avec $R = 100\ \Omega$ et $E = 26\ \mathrm{V}$ : $I_R = \dfrac{14}{100} = 140\ \mathrm{mA}$, donc $I_Z = 140 - 30 = 110\ \mathrm{mA}$. C'est exactement $I_{Z,max}$.` },
          { p: String.raw`La plage existe parce que $R_{min}$ est inférieure à $R_{max}$. Si tu trouvais l'inverse, aucune résistance ne conviendrait : il faudrait d'autres Zener ou une plage de $E$ plus étroite.` },
        ] },
    ],
  },
};

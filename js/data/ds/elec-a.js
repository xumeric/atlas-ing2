// DS blancs « De l'atome à la puce » : TD1 (résistivité et capacité), TD2 (semi-conducteurs), TD3 (diode à jonction PN)

// ---- Petits outils pour dessiner les schémas (SVG)
const AC = 'var(--acc)', SUN = 'var(--sun)';
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
/** Nom de grandeur en italique, avec indice éventuel. */
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const sup = (s) => `<tspan baseline-shift="super" font-size="10">${s}</tspan>`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const dash = (x1, y1, x2, y2, c = 'currentColor') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-dasharray="5 4"/>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="none"/>`;
const pin = (x, y) => `<circle cx="${x}" cy="${y}" r="3"/>`;
const gnd = (x, y) => `<path d="M${x - 11} ${y} L${x + 11} ${y} M${x - 7} ${y + 5} L${x + 7} ${y + 5} M${x - 3} ${y + 10} L${x + 3} ${y + 10}"/>`;
/** Résistance horizontale (bornes en x - 22 et x + 22) ou verticale (bornes en y - 22 et y + 22). */
const rh = (x, y) => `<rect x="${x - 22}" y="${y - 8}" width="44" height="16"/>`;
const rv = (x, y) => `<rect x="${x - 8}" y="${y - 22}" width="16" height="44"/>`;
/** Diode centrée en (x, y), bornes à 9 du centre, pointe vers d : 'r', 'l', 'd' ou 'u'. */
const dio = (x, y, d) => {
  const s = d === 'r' || d === 'd' ? 1 : -1;
  return d === 'r' || d === 'l'
    ? `<path d="M${x - 9 * s} ${y - 9} L${x - 9 * s} ${y + 9} L${x + 9 * s} ${y} Z M${x + 9 * s} ${y - 9} L${x + 9 * s} ${y + 9}"/>`
    : `<path d="M${x - 9} ${y - 9 * s} L${x + 9} ${y - 9 * s} L${x} ${y + 9 * s} Z M${x - 9} ${y + 9 * s} L${x + 9} ${y + 9 * s}"/>`;
};
/** Source de tension continue verticale (bornes en y - 4 et y + 4), grande plaque = borne +. */
const bat = (x, y, plusTop = true) => {
  const s = plusTop ? -1 : 1;
  return `<path d="M${x - 13} ${y + 4 * s} L${x + 13} ${y + 4 * s} M${x - 6} ${y - 4 * s} L${x + 6} ${y - 4 * s}"/>${T(x + 22, y + 4 * s + (plusTop ? -3 : 12), '+')}`;
};
/** Source de tension variable (cercle, bornes en y - 16 et y + 16, + en haut). */
const src = (x, y) => `<circle cx="${x}" cy="${y}" r="16"/>${T(x, y - 2, '+')}${T(x, y + 12, '−')}`;
/** Flèche de (x1, y1) vers (x2, y2). */
const arrow = (x1, y1, x2, y2, c = 'currentColor') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (da) => `${(x2 - 8 * Math.cos(a + da)).toFixed(1)} ${(y2 - 8 * Math.sin(a + da)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.45)} L${x2} ${y2} L${p(-0.45)}" stroke="${c}"/>`;
};
/** Pointe de flèche de courant posée sur un fil, en (x, y), dans le sens d. */
const cur = (x, y, d) => {
  const [dx, dy] = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] }[d];
  return arrow(x - 5 * dx, y - 5 * dy, x + 5 * dx, y + 5 * dy, AC);
};
/** AOP : entrées en (x, y - 15) (+) et (x, y + 15) (−), sortie en (x + 60, y). */
const aop = (x, y) => `<path d="M${x} ${y - 35} L${x} ${y + 35} L${x + 60} ${y} Z"/>${T(x + 11, y - 11, '+')}${T(x + 11, y + 19, '−')}`;

// ---- TD1 : barreau conducteur
const FIG_BARREAU = svg(560, 170,
  W([120, 70], [440, 70], [440, 110], [120, 110], [120, 70]) + W([120, 70], [136, 56], [456, 56], [440, 70]) + W([456, 56], [456, 96], [440, 110])
  + T(104, 95, '32 mV', 'end') + T(472, 86, '0 V', 'start')
  + arrow(280, 138, 120, 138) + arrow(280, 138, 440, 138) + T(280, 158, `${it('ℓ')} = 2 m`)
  + T(280, 44, `section carrée de côté ${it('a')} = 2 mm`));

// ---- TD2 : plaquette à deux zones, puis sa zone de charge d'espace
const FIG_ZONES = svg(560, 150,
  W([100, 40], [460, 40], [460, 110], [100, 110], [100, 40]) + dash(280, 40, 280, 110)
  + T(190, 68, 'zone 1 : gallium') + T(190, 90, `${it('N', 'A')} = 5·10${sup('16')} cm${sup('−3')}`)
  + T(370, 68, 'zone 2 : phosphore') + T(370, 90, `${it('N', 'D')} = 2·10${sup('16')} cm${sup('−3')}`)
  + T(280, 134, 'frontière entre les deux zones'));
const FIG_ZCE = svg(560, 190,
  W([70, 50], [490, 50], [490, 130], [70, 130], [70, 50]) + dash(240, 50, 240, 130) + dash(320, 50, 320, 130) + W([280, 50], [280, 130])
  + T(155, 86, 'zone P') + T(155, 106, 'trous majoritaires') + T(405, 86, 'zone N') + T(405, 106, 'électrons majoritaires')
  + [72, 96, 120].map((y) => T(260, y, '−', 'middle', AC) + T(300, y, '+', 'middle', SUN)).join('')
  + arrow(318, 32, 242, 32, AC) + T(332, 36, `${it('E')} interne`, 'start', AC)
  + T(260, 150, 'anions', 'end') + T(300, 150, 'cations', 'start') + T(280, 174, 'zone de charge d\'espace : plus de porteurs mobiles'));

// ---- TD3, exercice 1 : LED derrière un pont diviseur
const FIG_LED = svg(560, 240,
  bat(70, 135) + W([70, 131], [70, 60], [128, 60]) + rh(150, 60) + W([172, 60], [298, 60]) + rh(320, 60) + W([342, 60], [430, 60], [430, 116])
  + dio(430, 125, 'd') + W([430, 134], [430, 205]) + W([240, 60], [240, 103]) + rv(240, 125) + W([240, 147], [240, 205])
  + W([70, 139], [70, 205], [430, 205]) + W([240, 205], [240, 215]) + gnd(240, 215) + dot(240, 60) + dot(240, 205)
  + arrow(417, 121, 405, 111) + arrow(417, 131, 405, 121)
  + T(52, 139, `${it('E')} = 9 V`, 'end') + T(150, 42, `${it('R', '1')} = 300 Ω`) + T(320, 42, `${it('R', '3')} = 200 Ω`)
  + T(256, 130, `${it('R', '2')} = 600 Ω`, 'start') + T(240, 48, 'A') + T(398, 146, 'LED', 'end')
  + cur(430, 92, 'd') + T(442, 96, it('i', 'D'), 'start', AC)
  + arrow(462, 142, 462, 108, SUN) + T(472, 130, it('u', 'D'), 'start', SUN));
const FIG_LED_Q = (() => {
  const X = (u) => 70 + 65 * u, Y = (i) => 240 - 12.5 * i;
  return svg(560, 280,
    arrow(60, 240, 498, 240) + arrow(70, 250, 70, 24)
    + [1, 2, 3, 4, 5, 6].map((u) => W([X(u), 237], [X(u), 243]) + T(X(u), 258, String(u))).join('')
    + [5, 10, 15].map((i) => W([67, Y(i)], [73, Y(i)]) + T(60, Y(i) + 4, String(i), 'end')).join('')
    + T(506, 244, `${it('u', 'D')} (V)`, 'start') + T(82, 30, `${it('i', 'D')} (mA)`, 'start')
    + W([X(0), Y(15)], [X(6), Y(0)]) + T(X(4.1), Y(6.6), 'droite de charge', 'start')
    + `<path d="M${X(0)} ${Y(0)} L${X(1.8)} ${Y(0)} L${X(2.12)} ${Y(16)}" stroke="${AC}"/>` + T(X(2.2), Y(15.2), 'caractéristique de la LED', 'start', AC)
    + dash(X(2), Y(10), X(2), Y(0), SUN) + dash(X(2), Y(10), X(0), Y(10), SUN) + dot(X(2), Y(10), SUN) + T(X(2) + 10, Y(10) - 6, 'Q (2,0 V ; 10 mA)', 'start', SUN));
})();

// ---- TD3, exercice 2 : quatre circuits à diodes
const FIG_AB = (() => {
  const a = bat(75, 135) + W([75, 131], [75, 60], [116, 60]) + dio(125, 60, 'r') + W([134, 60], [166, 60]) + dio(175, 60, 'r') + W([184, 60], [215, 60], [215, 103])
    + rv(215, 125) + W([215, 147], [215, 195]) + gnd(215, 195) + W([75, 139], [75, 195]) + gnd(75, 195)
    + `<text x="16" y="28" text-anchor="start" fill="currentColor" stroke="none" font-size="13" font-weight="bold">(a)</text>`
    + T(57, 139, `${it('E')} = 6 V`, 'end') + T(125, 40, it('D', '1')) + T(175, 40, it('D', '2')) + cur(150, 60, 'r') + T(150, 80, it('i'), 'middle', AC)
    + T(200, 122, it('R'), 'end') + T(200, 139, '2,3 kΩ', 'end') + arrow(240, 147, 240, 103, SUN) + T(250, 130, it('S'), 'start', SUN);
  const b = bat(375, 135) + W([375, 131], [375, 60], [403, 60]) + rh(425, 60) + W([447, 60], [476, 60]) + dio(485, 60, 'r') + W([494, 60], [520, 60], [520, 103])
    + rv(520, 125) + W([520, 147], [520, 186]) + pin(520, 189) + W([375, 139], [375, 195]) + gnd(375, 195)
    + `<text x="316" y="28" text-anchor="start" fill="currentColor" stroke="none" font-size="13" font-weight="bold">(b)</text>`
    + T(357, 139, `${it('E')} = 3 V`, 'end') + T(425, 42, `${it('R', '1')} = 1 kΩ`) + T(485, 40, it('D')) + cur(461, 60, 'r') + T(461, 80, it('i'), 'middle', AC)
    + T(505, 130, `${it('R', '2')} = 2 kΩ`, 'end') + arrow(545, 147, 545, 103, SUN) + T(555, 130, it('S'), 'start', SUN) + T(532, 194, '+5 V', 'start');
  return svg(600, 215, a + b);
})();
const FIG_CD = (() => {
  const c = bat(80, 150) + W([80, 146], [80, 55], [156, 55]) + dio(165, 55, 'r') + W([174, 55], [250, 55], [250, 128])
    + bat(145, 165) + W([145, 161], [145, 100], [186, 100]) + dio(195, 100, 'r') + W([204, 100], [250, 100]) + dot(250, 100)
    + rv(250, 150) + W([250, 172], [250, 205]) + gnd(250, 205) + W([80, 154], [80, 205]) + gnd(80, 205) + W([145, 169], [145, 205]) + gnd(145, 205)
    + `<text x="16" y="28" text-anchor="start" fill="currentColor" stroke="none" font-size="13" font-weight="bold">(c)</text>`
    + T(62, 154, `${it('E', '1')} = 3 V`, 'end') + T(160, 192, `${it('E', '2')} = 5 V`, 'start') + T(165, 36, it('D', '1')) + T(195, 84, it('D', '2'))
    + T(260, 92, 'A', 'start') + cur(250, 117, 'd') + T(238, 121, it('i'), 'end', AC)
    + T(236, 146, it('R'), 'end') + T(236, 163, '4,3 kΩ', 'end') + arrow(276, 172, 276, 128, SUN) + T(285, 155, it('S'), 'start', SUN);
  const d = bat(375, 135) + W([375, 131], [375, 60], [403, 60]) + rh(425, 60) + W([447, 60], [555, 60], [555, 116]) + dot(480, 60)
    + W([480, 60], [480, 116]) + dio(480, 125, 'd') + W([480, 134], [480, 195]) + gnd(480, 195) + dio(555, 125, 'd') + W([555, 134], [555, 195]) + gnd(555, 195)
    + W([375, 139], [375, 195]) + gnd(375, 195)
    + `<text x="316" y="28" text-anchor="start" fill="currentColor" stroke="none" font-size="13" font-weight="bold">(d)</text>`
    + T(357, 139, `${it('E')} = 5 V`, 'end') + T(425, 42, `${it('R')} = 1 kΩ`) + cur(463, 60, 'r') + T(463, 80, it('i'), 'middle', AC)
    + cur(480, 98, 'd') + T(470, 102, it('i', '1'), 'end', AC) + cur(555, 98, 'd') + T(545, 102, it('i', '2'), 'end', AC)
    + T(466, 150, `${it('D', '1')} (Si)`, 'end') + T(541, 150, `${it('D', '2')} (Ge)`, 'end')
    + arrow(580, 190, 580, 66, SUN) + T(588, 132, it('S'), 'start', SUN);
  return svg(610, 225, c + d);
})();

// ---- TD3, exercice 3 : écrêteur à deux seuils
const FIG_ECR = svg(560, 240,
  src(70, 150) + W([70, 134], [70, 60], [118, 60]) + rh(140, 60) + W([162, 60], [477, 60]) + pin(480, 60) + W([70, 166], [70, 210]) + gnd(70, 210)
  + dot(250, 60) + W([250, 60], [250, 96]) + dio(250, 105, 'd') + W([250, 114], [250, 156]) + bat(250, 160) + W([250, 164], [250, 210]) + gnd(250, 210)
  + dot(360, 60) + W([360, 60], [360, 96]) + dio(360, 105, 'u') + W([360, 114], [360, 156]) + bat(360, 160, false) + W([360, 164], [360, 210]) + gnd(360, 210)
  + gnd(480, 210) + arrow(480, 204, 480, 70, SUN) + T(490, 140, `${it('u', 's')}(${it('t')})`, 'start', SUN)
  + T(46, 154, `${it('u', 'e')}(${it('t')})`, 'end') + T(140, 42, `${it('R')} = 1 kΩ`)
  + T(234, 109, it('D', '1'), 'end') + T(230, 172, `${it('E', '1')} = 3 V`, 'end') + T(344, 109, it('D', '2'), 'end') + T(340, 172, `${it('E', '2')} = 2 V`, 'end'));
/** Chronogramme sur une période : entrée amp·cos, sortie f(entrée), lignes horizontales de seuil. */
const chrono = (amp, f, lines) => {
  const X0 = 70, X1 = 500, Y0 = 130, k = 90 / amp, y = (v) => Y0 - k * v;
  const path = (g) => Array.from({ length: 145 }, (_, j) => `${(X0 + (X1 - X0) * j / 144).toFixed(1)} ${y(g(amp * Math.cos(2 * Math.PI * j / 144))).toFixed(1)}`).join(' L');
  return svg(560, 260,
    arrow(60, Y0, 535, Y0) + arrow(X0, 245, X0, 18) + T(535, Y0 + 18, it('t'), 'end')
    + W([67, y(amp)], [73, y(amp)]) + T(60, y(amp) + 4, `${amp} V`, 'end') + W([67, y(-amp)], [73, y(-amp)]) + T(60, y(-amp) + 4, `−${amp} V`, 'end')
    + W([(X0 + X1) / 2, Y0 - 3], [(X0 + X1) / 2, Y0 + 3]) + W([X1, Y0 - 3], [X1, Y0 + 3])
    + lines.map(([v, lab]) => dash(X0, y(v), X1, y(v), SUN) + T(X1 + 8, y(v) + 4, lab, 'start', SUN)).join('')
    + `<path d="M${path((v) => v)}" stroke-dasharray="5 4"/>` + `<path d="M${path(f)}" stroke="${AC}"/>`);
};
const FIG_ECR_T = (() => {
  const s = chrono(6, (v) => Math.min(3, Math.max(-2, v)), [[3, '+3 V'], [-2, '−2 V']]);
  return s.replace('</g></svg>', T(120, 34, `${it('u', 'e')} (pointillés)`, 'start') + T(120, 100, it('u', 's'), 'start', AC) + T(292, 148, `${it('T')}/2`, 'start') + T(497, 148, it('T'), 'end') + '</g></svg>');
})();

// ---- TD3, exercice 4 : redresseur sans seuil
const FIG_AOP = svg(560, 245,
  src(70, 165) + W([70, 149], [70, 85], [180, 85]) + W([70, 181], [70, 215]) + gnd(70, 215) + aop(180, 100)
  + W([240, 100], [311, 100]) + dio(320, 100, 'l') + W([329, 100], [450, 100], [450, 133]) + rv(450, 155) + W([450, 177], [450, 215]) + gnd(450, 215)
  + dot(275, 100) + dot(370, 100) + W([370, 100], [370, 165], [150, 165], [150, 115], [180, 115])
  + T(46, 169, `${it('u', 'e')}(${it('t')})`, 'end') + T(275, 88, 'A') + T(370, 88, 'B') + T(436, 160, it('R'), 'end')
  + arrow(478, 177, 478, 133, SUN) + T(488, 160, `${it('u', 's')}(${it('t')})`, 'start', SUN));
const FIG_AOP_T = (() => {
  const s = chrono(2, (v) => Math.min(0, v), []);
  return s.replace('</g></svg>', T(120, 34, `${it('u', 'e')} (pointillés)`, 'start') + T(292, 236, it('u', 's'), 'start', AC) + T(292, 122, `${it('T')}/2`, 'start') + T(497, 148, it('T'), 'end') + '</g></svg>');
})();

export default {
  // =====================================================================
  'elec-td1': {
    chapter: 'elec-1',
    td: 'TD1',
    title: String.raw`Résistivité, vitesse de dérive et condensateur plan`,
    intro: String.raw`Ce DS vérifie que tu sais passer d'un matériau et d'une géométrie à une résistance, remonter du courant jusqu'à la vitesse de dérive des électrons, et calculer un condensateur plan. Il se fait sans calculatrice : soigne les puissances de 10 et les conversions d'unités.`,
    calc: false,
    exos: [
      {
        t: String.raw`Une ligne électrique : cuivre ou aluminium ?`,
        from: String.raw`dans l'esprit du TD1, exercices 1.1 et 1.2`,
        enonce: [
          { p: String.raw`On veut relier deux bâtiments distants de $\ell = 1\ \mathrm{km}$ par un câble électrique. On hésite entre le cuivre et l'aluminium. Pour ne pas confondre les deux « $\rho$ », on note $\rho$ la résistivité électrique et $m_0$ la masse volumique. Données à $20\ ^\circ\mathrm{C}$ :` },
          { list: [
            String.raw`Cuivre : $\rho_{Cu} = 1{,}7\ \mathrm{\mu\Omega\cdot cm}$ et $m_{0,Cu} = 9{,}0\ \mathrm{g/cm^3}$.`,
            String.raw`Aluminium : $\rho_{Al} = 2{,}8\ \mathrm{\mu\Omega\cdot cm}$ et $m_{0,Al} = 2{,}7\ \mathrm{g/cm^3}$.`,
          ] },
        ],
        q: [
          { q: String.raw`Le câble est en cuivre pur, de section $S = 17\ \mathrm{mm^2}$. Calcule sa résistance $R$.`, pts: 1,
            corr: [
              { p: String.raw`On met tout en unités SI : $\rho_{Cu} = 1{,}7\cdot 10^{-6}\ \mathrm{\Omega\cdot cm} = 1{,}7\cdot 10^{-8}\ \mathrm{\Omega\cdot m}$, $S = 17\cdot 10^{-6}\ \mathrm{m^2}$ et $\ell = 10^{3}\ \mathrm{m}$.` },
              { f: String.raw`R = \rho_{Cu}\,\frac{\ell}{S} = \frac{1{,}7\cdot 10^{-8}\times 10^{3}}{17\cdot 10^{-6}} = \frac{1{,}7\cdot 10^{-5}}{1{,}7\cdot 10^{-5}} = 1\ \Omega` },
              { warn: String.raw`Deux conversions à ne pas rater : $1\ \mathrm{\Omega\cdot cm} = 10^{-2}\ \mathrm{\Omega\cdot m}$ et $1\ \mathrm{mm^2} = 10^{-6}\ \mathrm{m^2}$ (et pas $10^{-3}$).` },
            ],
            crit: String.raw`Formule $R = \rho\,\ell/S$ (0,5). Conversions justes et résultat $1\ \Omega$ (0,5).` },
          { q: String.raw`On veut obtenir la même résistance avec un câble en aluminium de même longueur. Quelle section $S_{Al}$ faut-il ?`, pts: 1,
            corr: [
              { p: String.raw`On inverse la même formule, avec $\rho_{Al} = 2{,}8\cdot 10^{-8}\ \mathrm{\Omega\cdot m}$ :` },
              { f: String.raw`S_{Al} = \rho_{Al}\,\frac{\ell}{R} = \frac{2{,}8\cdot 10^{-8}\times 10^{3}}{1} = 2{,}8\cdot 10^{-5}\ \mathrm{m^2} = 28\ \mathrm{mm^2}` },
              { p: String.raw`C'est logique : à résistance et longueur égales, la section est proportionnelle à la résistivité, et $28/17 = 2{,}8/1{,}7$.` },
            ],
            crit: String.raw`Expression $S_{Al} = \rho_{Al}\,\ell/R$ (0,5). Résultat $28\ \mathrm{mm^2}$ (0,5).` },
          { q: String.raw`Calcule la masse de chacun des deux câbles. Lequel choisis-tu pour une ligne aérienne ? Montre qu'à résistance et longueur imposées, il suffit de comparer le produit $\rho\,m_0$ des deux matériaux.`, pts: 1.5,
            corr: [
              { p: String.raw`La masse est $m = m_0\,S\,\ell$. En unités SI, $9{,}0\ \mathrm{g/cm^3} = 9{,}0\cdot 10^{3}\ \mathrm{kg/m^3}$ et $2{,}7\ \mathrm{g/cm^3} = 2{,}7\cdot 10^{3}\ \mathrm{kg/m^3}$.` },
              { f: String.raw`m_{Cu} = 9{,}0\cdot 10^{3}\times 17\cdot 10^{-6}\times 10^{3} = 153\ \mathrm{kg} \qquad m_{Al} = 2{,}7\cdot 10^{3}\times 28\cdot 10^{-6}\times 10^{3} = 75{,}6\ \mathrm{kg}` },
              { p: String.raw`Le câble en aluminium est plus gros mais environ deux fois plus léger : c'est lui qu'on choisit pour une ligne aérienne.` },
              { p: String.raw`Cas général : la résistance impose la section, $S = \rho\,\ell/R$. On remplace dans la masse :` },
              { f: String.raw`m = m_0\,S\,\ell = \frac{\rho\,m_0\,\ell^{2}}{R}`, n: String.raw`À $\ell$ et $R$ fixés, la masse est proportionnelle à $\rho\,m_0$. Cuivre : $1{,}7\times 9{,}0 = 15{,}3$. Aluminium : $2{,}8\times 2{,}7 = 7{,}56$. Le rapport vaut environ $0{,}49$, comme $75{,}6/153$.` },
            ],
            crit: String.raw`Masse du cuivre $153\ \mathrm{kg}$ (0,5). Masse de l'aluminium $75{,}6\ \mathrm{kg}$ et choix de l'aluminium (0,5). Relation $m = \rho\,m_0\,\ell^2/R$ ou raisonnement équivalent (0,5).` },
          { q: String.raw`En réalité, le cuivre du commerce contient des impuretés : 50 ppm de fer, 200 ppm de chrome et 400 ppm d'argent. On admet que chaque impureté ajoute à la résistivité une quantité proportionnelle à sa teneur : $0{,}10\ \mathrm{\mu\Omega\cdot cm}$ pour 100 ppm de fer, $0{,}05\ \mathrm{\mu\Omega\cdot cm}$ pour 100 ppm de chrome et $0{,}005\ \mathrm{\mu\Omega\cdot cm}$ pour 100 ppm d'argent. Calcule la résistivité $\rho_{com}$ de ce cuivre, puis la résistance du câble de la question 1 s'il est fait de ce cuivre.`, pts: 1.5,
            corr: [
              { p: String.raw`Chaque contribution se calcule par proportionnalité, puis on les additionne (loi de Matthiessen) :` },
              { list: [
                String.raw`Fer : $0{,}10\times 50/100 = 0{,}05\ \mathrm{\mu\Omega\cdot cm}$.`,
                String.raw`Chrome : $0{,}05\times 200/100 = 0{,}10\ \mathrm{\mu\Omega\cdot cm}$.`,
                String.raw`Argent : $0{,}005\times 400/100 = 0{,}02\ \mathrm{\mu\Omega\cdot cm}$.`,
              ] },
              { f: String.raw`\rho_{com} = \rho_{Cu} + \Delta\rho = 1{,}7 + (0{,}05 + 0{,}10 + 0{,}02) = 1{,}87\ \mathrm{\mu\Omega\cdot cm}` },
              { p: String.raw`La géométrie ne change pas, donc la résistance augmente dans le même rapport que la résistivité : $1{,}87/1{,}7 = 1{,}1$.` },
              { f: String.raw`R_{com} = 1{,}1\times 1\ \Omega = 1{,}1\ \Omega`, n: String.raw`Soit $10\ \%$ de plus que le cuivre pur.` },
              { warn: String.raw`Une impureté augmente toujours la résistivité, même l'argent qui conduit mieux que le cuivre : elle dérange le réseau cristallin et multiplie les collisions.` },
            ],
            crit: String.raw`Les trois contributions et leur somme $0{,}17\ \mathrm{\mu\Omega\cdot cm}$ (0,5). $\rho_{com} = 1{,}87\ \mathrm{\mu\Omega\cdot cm}$ (0,5). $R_{com} = 1{,}1\ \Omega$ (0,5).` },
          { q: String.raw`On revient au cuivre pur. En plein été, le câble monte à $70\ ^\circ\mathrm{C}$. On donne $\rho(T) = \rho_0\,\big(1 + \alpha\,(T - T_0)\big)$ avec $T_0 = 20\ ^\circ\mathrm{C}$ et $\alpha = 4\cdot 10^{-3}\ \mathrm{K^{-1}}$. Que devient la résistance du câble ? Si la tension à ses bornes ne change pas, par combien est multiplié le nombre d'électrons qui traversent sa section chaque seconde ?`, pts: 1,
            corr: [
              { f: String.raw`1 + \alpha\,(T - T_0) = 1 + 4\cdot 10^{-3}\times 50 = 1{,}2 \quad\Rightarrow\quad R(70\ ^\circ\mathrm{C}) = 1{,}2\times 1\ \Omega = 1{,}2\ \Omega` },
              { p: String.raw`Le nombre d'électrons par seconde est $x = I/e$ avec $I = U/R$. À tension fixée, il est inversement proportionnel à la résistance : il est multiplié par $1/1{,}2 \approx 0{,}83$. Le débit d'électrons baisse d'environ $17\ \%$.` },
              { warn: String.raw`Dans un métal, chauffer ne crée pas de porteurs : cela augmente seulement les collisions, donc la résistivité monte. C'est l'inverse d'un semi-conducteur.` },
            ],
            crit: String.raw`Facteur $1{,}2$ et $R = 1{,}2\ \Omega$ (0,5). Débit d'électrons multiplié par $1/1{,}2$, donc en baisse (0,5).` },
        ],
      },
      {
        t: String.raw`Du courant à la vitesse de dérive`,
        from: String.raw`dans l'esprit du TD1, exercices 1.4 et 1.5, et des QCM de DS sur le courant`,
        enonce: [
          { p: String.raw`Un barreau métallique de longueur $\ell = 2\ \mathrm{m}$ a une section carrée de côté $a = 2\ \mathrm{mm}$. Son extrémité gauche est au potentiel $32\ \mathrm{mV}$ et son extrémité droite à $0\ \mathrm{V}$. Il est alors traversé par un courant d'intensité $I = 3{,}2\ \mathrm{A}$. Le barreau contient $N = 8\cdot 10^{23}$ électrons libres. On donne $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$.` },
          { svg: FIG_BARREAU, cap: String.raw`Le barreau et les potentiels de ses deux extrémités` },
        ],
        q: [
          { q: String.raw`Calcule la résistance $R$ du barreau, puis la conductivité $\gamma$ du métal.`, pts: 1,
            corr: [
              { p: String.raw`La tension aux bornes est $U = 32\ \mathrm{mV}$ et la section vaut $S = a^2 = 4\ \mathrm{mm^2} = 4\cdot 10^{-6}\ \mathrm{m^2}$.` },
              { f: String.raw`R = \frac{U}{I} = \frac{32\cdot 10^{-3}}{3{,}2} = 10^{-2}\ \Omega = 10\ \mathrm{m\Omega}` },
              { f: String.raw`R = \frac{\ell}{\gamma\,S} \quad\Rightarrow\quad \gamma = \frac{\ell}{R\,S} = \frac{2}{10^{-2}\times 4\cdot 10^{-6}} = 5\cdot 10^{7}\ \mathrm{S/m}` },
            ],
            crit: String.raw`$R = 10\ \mathrm{m\Omega}$ (0,5). $\gamma = 5\cdot 10^{7}\ \mathrm{S/m}$ avec la section en $\mathrm{m^2}$ (0,5).` },
          { q: String.raw`Calcule la densité de courant $j$ et le champ électrique $E$ dans le barreau. Vérifie la loi d'Ohm locale.`, pts: 1,
            corr: [
              { f: String.raw`j = \frac{I}{S} = \frac{3{,}2}{4\cdot 10^{-6}} = 8\cdot 10^{5}\ \mathrm{A/m^2} \qquad E = \frac{U}{\ell} = \frac{32\cdot 10^{-3}}{2} = 1{,}6\cdot 10^{-2}\ \mathrm{V/m}` },
              { p: String.raw`Vérification : $\gamma\,E = 5\cdot 10^{7}\times 1{,}6\cdot 10^{-2} = 8\cdot 10^{5}\ \mathrm{A/m^2}$. On retrouve bien $j = \gamma\,E$.` },
            ],
            crit: String.raw`$j = 8\cdot 10^{5}\ \mathrm{A/m^2}$ (0,5). $E = 1{,}6\cdot 10^{-2}\ \mathrm{V/m}$ et vérification de $j = \gamma E$ (0,5).` },
          { q: String.raw`Sur la figure, dans quel sens sont dirigés le champ $\vec E$ et la densité de courant $\vec j$ ? Dans quel sens se déplacent les électrons ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Le champ va des potentiels élevés vers les potentiels faibles : $\vec E$ est dirigé de la gauche ($32\ \mathrm{mV}$) vers la droite ($0\ \mathrm{V}$).`,
                String.raw`$\vec j = \gamma\,\vec E$ avec $\gamma$ positif : $\vec j$ a le même sens que $\vec E$, de la gauche vers la droite. C'est le sens conventionnel du courant.`,
                String.raw`Les électrons portent une charge négative : la force $-e\vec E$ les pousse à contre-sens du champ. Ils vont de la droite vers la gauche, vers le potentiel le plus élevé.`,
              ] },
              { warn: String.raw`Ce sont bien les électrons qui bougent, pas les protons ni les neutrons. Et ils remontent le champ : sens des électrons et sens du courant sont opposés.` },
            ],
            crit: String.raw`$\vec E$ et $\vec j$ de la gauche vers la droite (0,5). Électrons de la droite vers la gauche, avec la justification par la charge négative (0,5).` },
          { q: String.raw`Calcule la densité $n$ d'électrons libres, en $\mathrm{m^{-3}}$.`, pts: 1,
            corr: [
              { p: String.raw`Le volume du barreau est $S\,\ell = 4\cdot 10^{-6}\times 2 = 8\cdot 10^{-6}\ \mathrm{m^3}$.` },
              { f: String.raw`n = \frac{N}{S\,\ell} = \frac{8\cdot 10^{23}}{8\cdot 10^{-6}} = 10^{29}\ \mathrm{m^{-3}}`, n: String.raw`Soit $10^{23}\ \mathrm{cm^{-3}}$ : c'est bien l'ordre de grandeur d'un métal.` },
            ],
            crit: String.raw`Volume $8\cdot 10^{-6}\ \mathrm{m^3}$ (0,5). $n = 10^{29}\ \mathrm{m^{-3}}$ (0,5).` },
          { q: String.raw`Déduis-en la vitesse de dérive $v$ des électrons, puis leur mobilité $\mu$.`, pts: 1.5,
            corr: [
              { p: String.raw`En norme, $j = n\,e\,v$ :` },
              { f: String.raw`v = \frac{j}{n\,e} = \frac{8\cdot 10^{5}}{10^{29}\times 1{,}6\cdot 10^{-19}} = \frac{8\cdot 10^{5}}{1{,}6\cdot 10^{10}} = 5\cdot 10^{-5}\ \mathrm{m/s}`, n: String.raw`Soit $0{,}05\ \mathrm{mm/s}$.` },
              { p: String.raw`La mobilité relie la vitesse de dérive au champ, $v = \mu\,E$ :` },
              { f: String.raw`\mu = \frac{v}{E} = \frac{5\cdot 10^{-5}}{1{,}6\cdot 10^{-2}} \approx 3{,}1\cdot 10^{-3}\ \mathrm{m^2/(V\cdot s)}`, n: String.raw`Même résultat avec $\mu = \gamma/(n\,e) = 5\cdot 10^{7}/1{,}6\cdot 10^{10}$.` },
            ],
            crit: String.raw`Relation $v = j/(n\,e)$ (0,5). $v = 5\cdot 10^{-5}\ \mathrm{m/s}$ (0,5). $\mu \approx 3{,}1\cdot 10^{-3}\ \mathrm{m^2/(V\cdot s)}$ avec son unité (0,5).` },
          { q: String.raw`Combien d'électrons traversent une section du barreau chaque seconde ? Combien de temps un électron met-il pour parcourir tout le barreau ? Commente ce dernier résultat.`, pts: 1,
            corr: [
              { f: String.raw`x = \frac{I}{e} = \frac{3{,}2}{1{,}6\cdot 10^{-19}} = 2\cdot 10^{19}\ \text{électrons par seconde}` },
              { f: String.raw`t = \frac{\ell}{v} = \frac{2}{5\cdot 10^{-5}} = 4\cdot 10^{4}\ \mathrm{s} \approx 11\ \mathrm{h}` },
              { p: String.raw`Un électron met donc une demi-journée à traverser le barreau, alors que le courant s'établit tout de suite. Ce n'est pas contradictoire : c'est le champ électrique qui se propage très vite, et tous les électrons libres du barreau se mettent en mouvement presque en même temps.` },
            ],
            crit: String.raw`$x = 2\cdot 10^{19}$ électrons par seconde (0,5). $t = 4\cdot 10^{4}\ \mathrm{s}$, soit une dizaine d'heures (0,5).` },
        ],
      },
      {
        t: String.raw`Temps de transit dans une thermistance en silicium`,
        from: String.raw`dans l'esprit du TD1, exercice 1.3`,
        enonce: [
          { p: String.raw`Une thermistance est une pastille de silicium en forme de disque, d'épaisseur $e = 0{,}3\ \mathrm{mm}$ (dans cet exercice, $e$ est une épaisseur et pas la charge élémentaire). On applique une tension $U = 3\ \mathrm{V}$ entre ses deux faces. Dans ce silicium, la mobilité des électrons vaut $\mu_n = 0{,}15\ \mathrm{m^2/(V\cdot s)}$. On rappelle que la vitesse de dérive vaut, en norme, $v = \mu\,E$.` },
        ],
        q: [
          { q: String.raw`Calcule le champ électrique $E$ dans la pastille, puis la vitesse de dérive $v$ des électrons.`, pts: 1,
            corr: [
              { f: String.raw`E = \frac{U}{e} = \frac{3}{3\cdot 10^{-4}} = 10^{4}\ \mathrm{V/m} \qquad v = \mu_n\,E = 0{,}15\times 10^{4} = 1500\ \mathrm{m/s}` },
              { p: String.raw`C'est énorme devant les $0{,}05\ \mathrm{mm/s}$ d'un fil métallique : la mobilité est environ 50 fois plus grande dans le silicium et, surtout, le champ est ici plusieurs centaines de milliers de fois plus fort.` },
              { warn: String.raw`Le champ se calcule avec l'épaisseur en mètres : $0{,}3\ \mathrm{mm} = 3\cdot 10^{-4}\ \mathrm{m}$. Écrire $E = U\,e$ ou $E = e/U$ est l'erreur classique.` },
            ],
            crit: String.raw`$E = 10^{4}\ \mathrm{V/m}$ (0,5). $v = 1500\ \mathrm{m/s}$ (0,5).` },
          { q: String.raw`Combien de temps un électron met-il pour traverser la pastille dans son épaisseur ?`, pts: 1,
            corr: [
              { f: String.raw`t = \frac{e}{v} = \frac{3\cdot 10^{-4}}{1500} = 2\cdot 10^{-7}\ \mathrm{s} = 0{,}2\ \mathrm{\mu s}` },
            ],
            crit: String.raw`Relation $t = e/v$ (0,5). Résultat $0{,}2\ \mathrm{\mu s}$ (0,5).` },
          { q: String.raw`Exprime ce temps de transit $t$ en fonction de $e$, $\mu_n$ et $U$. Que devient-il si on double l'épaisseur sans changer la tension ?`, pts: 1,
            corr: [
              { f: String.raw`t = \frac{e}{v} = \frac{e}{\mu_n\,E} = \frac{e}{\mu_n\,U/e} = \frac{e^{2}}{\mu_n\,U}` },
              { p: String.raw`Le temps de transit varie comme le carré de l'épaisseur. En doublant $e$, il est multiplié par 4 : $t = 0{,}8\ \mathrm{\mu s}$. Il y a deux effets qui s'ajoutent : le trajet est deux fois plus long et le champ est deux fois plus faible, donc l'électron va deux fois moins vite.` },
            ],
            crit: String.raw`Expression $t = e^{2}/(\mu_n\,U)$ (0,5). Temps multiplié par 4, soit $0{,}8\ \mathrm{\mu s}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Condensateur plan et diélectrique`,
        from: String.raw`dans l'esprit du TD1, exercice 1.6`,
        enonce: [
          { p: String.raw`Un condensateur plan est formé de deux armatures de surface $S = 100\ \mathrm{cm^2}$, séparées par une distance $e = 0{,}9\ \mathrm{mm}$. On veut y stocker une charge $Q = 2\ \mathrm{nC}$. Pour calculer à la main, on prend $\varepsilon_0 \approx 9\cdot 10^{-12}\ \mathrm{F/m}$.` },
        ],
        q: [
          { q: String.raw`L'espace entre les armatures est vide. Calcule la capacité $C_0$ du condensateur.`, pts: 1,
            corr: [
              { p: String.raw`En unités SI : $S = 100\ \mathrm{cm^2} = 10^{-2}\ \mathrm{m^2}$ et $e = 9\cdot 10^{-4}\ \mathrm{m}$.` },
              { f: String.raw`C_0 = \varepsilon_0\,\frac{S}{e} = \frac{9\cdot 10^{-12}\times 10^{-2}}{9\cdot 10^{-4}} = 10^{-10}\ \mathrm{F} = 100\ \mathrm{pF}` },
              { warn: String.raw`$1\ \mathrm{cm^2} = 10^{-4}\ \mathrm{m^2}$, donc $100\ \mathrm{cm^2} = 10^{-2}\ \mathrm{m^2}$. Se tromper ici décale le résultat d'un facteur 100.` },
            ],
            crit: String.raw`Formule $C = \varepsilon_0\,S/e$ (0,5). Résultat $100\ \mathrm{pF}$ (0,5).` },
          { q: String.raw`Quelle tension $U_0$ faut-il appliquer pour stocker la charge $Q$ ?`, pts: 1,
            corr: [
              { f: String.raw`Q = C_0\,U_0 \quad\Rightarrow\quad U_0 = \frac{Q}{C_0} = \frac{2\cdot 10^{-9}}{10^{-10}} = 20\ \mathrm{V}` },
            ],
            crit: String.raw`Relation $Q = C\,U$ (0,5). Résultat $20\ \mathrm{V}$ (0,5).` },
          { q: String.raw`On remplit maintenant l'espace entre les armatures avec un diélectrique de permittivité relative $\varepsilon_r = 5$. Calcule la nouvelle capacité $C$ et la tension $U$ nécessaire pour stocker la même charge $Q$.`, pts: 1,
            corr: [
              { f: String.raw`C = \varepsilon_r\,C_0 = 5\times 100\ \mathrm{pF} = 500\ \mathrm{pF} \qquad U = \frac{Q}{C} = \frac{2\cdot 10^{-9}}{5\cdot 10^{-10}} = 4\ \mathrm{V}` },
              { p: String.raw`Le diélectrique multiplie la capacité par $\varepsilon_r$ : pour la même charge, il faut $\varepsilon_r$ fois moins de tension ($20/5 = 4\ \mathrm{V}$).` },
            ],
            crit: String.raw`$C = 500\ \mathrm{pF}$ (0,5). $U = 4\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Calcule la densité superficielle de charge $\sigma$ sur les armatures, en $\mathrm{\mu C/m^2}$.`, pts: 0.5,
            corr: [
              { f: String.raw`\sigma = \frac{Q}{S} = \frac{2\cdot 10^{-9}}{10^{-2}} = 2\cdot 10^{-7}\ \mathrm{C/m^2} = 0{,}2\ \mathrm{\mu C/m^2}` },
              { p: String.raw`Elle ne dépend que de la charge et de la surface : elle est la même avec ou sans diélectrique.` },
            ],
            crit: String.raw`$\sigma = Q/S = 0{,}2\ \mathrm{\mu C/m^2}$ (0,5).` },
          { q: String.raw`Le condensateur garde son diélectrique, mais on le branche cette fois sur une source de tension de $20\ \mathrm{V}$. Quelle charge porte-t-il ? Compare avec la charge du condensateur à vide sous la même tension.`, pts: 1,
            corr: [
              { f: String.raw`Q' = C\,U_0 = 500\cdot 10^{-12}\times 20 = 10^{-8}\ \mathrm{C} = 10\ \mathrm{nC}` },
              { p: String.raw`À vide, sous $20\ \mathrm{V}$, il portait $2\ \mathrm{nC}$. Avec le diélectrique, il stocke $\varepsilon_r = 5$ fois plus de charge sous la même tension.` },
              { warn: String.raw`Regarde toujours ce qui est imposé. À charge imposée, le diélectrique divise la tension par $\varepsilon_r$. À tension imposée, il multiplie la charge par $\varepsilon_r$.` },
            ],
            crit: String.raw`$Q' = 10\ \mathrm{nC}$ (0,5). Comparaison : 5 fois plus de charge qu'à vide (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 1.2 : Résistivité du cuivre présentant des impuretés`,
          find: 'Exercice 1.2 : Résistivité du cuivre présentant des impuretés',
          page: 6, lvl: 1,
          why: String.raw`Tu sais additionner les contributions des impuretés, puis calculer une résistance avec $R = \rho\,\ell/S$ sans te tromper d'unités ni de diamètre.` },
        { ref: String.raw`Exercice 1.3 : Vitesse de dérive`,
          find: 'Exercice 1.3 : Vitesse de dérive',
          page: 7, lvl: 1,
          why: String.raw`Tu sais enchaîner champ, vitesse de dérive $v = \mu\,E$ et temps de transit.` },
        { ref: String.raw`Exercice 1.5 : Vitesse de dérive`,
          find: 'Exercice 1.5 : Vitesse de dérive',
          page: 9, lvl: 2,
          why: String.raw`C'est l'exercice complet du chapitre, sans corrigé : conductivité, densité de courant, champ, puis vitesse de dérive à partir du nombre d'électrons.` },
        { ref: String.raw`Exercice 1.6 : Capacité électrique`,
          find: 'Exercice 1.6 : Capacité électrique',
          page: 9, lvl: 2,
          why: String.raw`Tu sais calculer une capacité plane, la tension pour une charge donnée, l'effet d'un diélectrique et la densité de charge.` },
        { ref: String.raw`Exercice 1.1 : Choix d’un matériau`,
          find: 'Exercice 1.1 : Choix d’un matériau',
          page: 5, lvl: 3,
          why: String.raw`Tu sais mener un raisonnement littéral à masse imposée et trouver le bon critère de comparaison, le produit $\rho\,m_0$.` },
      ],
    },
  },

  // =====================================================================
  'elec-td2': {
    chapter: 'elec-2',
    td: 'TD2',
    title: String.raw`Semi-conducteurs : bandes d'énergie, dopage et température`,
    intro: String.raw`Ce DS vérifie que tu sais raisonner avec le modèle des bandes, mener de bout en bout un calcul de dopage (concentrations, conductivité, résistivité) et prévoir l'effet de la lumière et de la température. Il se fait sans calculatrice : les aides numériques sont dans les énoncés.`,
    calc: false,
    exos: [
      {
        t: String.raw`Bandes d'énergie et photorésistance`,
        from: String.raw`dans l'esprit du TD2, exercices 2.1 et 2.2`,
        enonce: [
          { p: String.raw`Une photorésistance est fabriquée dans un semi-conducteur dont la bande interdite (le gap) vaut $E_g = 2{,}5\ \mathrm{eV}$. L'énergie d'un photon de longueur d'onde $\lambda$ est $E = \dfrac{h\,c}{\lambda}$. On donne $h = 6{,}6\cdot 10^{-34}\ \mathrm{J\cdot s}$, $c = 3\cdot 10^{8}\ \mathrm{m/s}$ et $1\ \mathrm{eV} = 1{,}6\cdot 10^{-19}\ \mathrm{J}$.` },
        ],
        q: [
          { q: String.raw`Avec le modèle des bandes, explique ce qui distingue un métal, un semi-conducteur et un isolant. Comment se comporte un semi-conducteur pur à $0\ \mathrm{K}$ ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Métal : la bande de valence et la bande de conduction se recouvrent, le gap est nul. Les électrons de valence circulent librement, même à basse température.`,
                String.raw`Semi-conducteur : le gap est petit, de l'ordre de $1\ \mathrm{eV}$. L'agitation thermique suffit à faire passer quelques électrons dans la bande de conduction.`,
                String.raw`Isolant : le gap vaut plusieurs $\mathrm{eV}$. L'agitation thermique ne permet pas de le franchir : la bande de conduction reste vide.`,
              ] },
              { p: String.raw`À $0\ \mathrm{K}$, il n'y a plus d'agitation thermique : la bande de valence du semi-conducteur est pleine, sa bande de conduction est vide. Il n'a aucun porteur libre et se comporte comme un isolant.` },
            ],
            crit: String.raw`Les trois cas décrits par la largeur du gap (0,5). Semi-conducteur isolant à $0\ \mathrm{K}$, car sa bande de conduction est vide (0,5).` },
          { q: String.raw`Quelle est la plus grande longueur d'onde $\lambda_{max}$ qu'un photon peut avoir pour faire passer un électron de la bande de valence à la bande de conduction de ce matériau ?`, pts: 1,
            corr: [
              { p: String.raw`Le photon doit apporter au moins l'énergie du gap. En joules : $E_g = 2{,}5\times 1{,}6\cdot 10^{-19} = 4\cdot 10^{-19}\ \mathrm{J}$.` },
              { f: String.raw`\frac{h\,c}{\lambda} \ge E_g \iff \lambda \le \lambda_{max} = \frac{h\,c}{E_g} = \frac{6{,}6\cdot 10^{-34}\times 3\cdot 10^{8}}{4\cdot 10^{-19}} = \frac{19{,}8\cdot 10^{-26}}{4\cdot 10^{-19}} = 4{,}95\cdot 10^{-7}\ \mathrm{m}`, n: String.raw`Soit environ $495\ \mathrm{nm}$ ($0{,}5\ \mathrm{\mu m}$), dans le bleu-vert.` },
              { warn: String.raw`Le gap doit être converti en joules avant le calcul. Et attention au sens de l'inégalité : plus la longueur d'onde est courte, plus le photon est énergétique.` },
            ],
            crit: String.raw`Condition $h\,c/\lambda \ge E_g$ et conversion du gap en joules (0,5). $\lambda_{max} \approx 495\ \mathrm{nm}$ (0,5).` },
          { q: String.raw`On éclaire la photorésistance avec une LED rouge ($\lambda = 660\ \mathrm{nm}$), puis avec une LED bleue ($\lambda = 450\ \mathrm{nm}$). Calcule l'énergie d'un photon de chaque LED, en $\mathrm{eV}$. Laquelle fait chuter la résistance ?`, pts: 1,
            corr: [
              { p: String.raw`On réutilise $h\,c = 19{,}8\cdot 10^{-26}\ \mathrm{J\cdot m}$.` },
              { f: String.raw`E_{rouge} = \frac{19{,}8\cdot 10^{-26}}{6{,}6\cdot 10^{-7}} = 3\cdot 10^{-19}\ \mathrm{J} = \frac{3}{1{,}6}\ \mathrm{eV} \approx 1{,}9\ \mathrm{eV}` },
              { f: String.raw`E_{bleu} = \frac{19{,}8\cdot 10^{-26}}{4{,}5\cdot 10^{-7}} = 4{,}4\cdot 10^{-19}\ \mathrm{J} = \frac{4{,}4}{1{,}6}\ \mathrm{eV} = 2{,}75\ \mathrm{eV}` },
              { p: String.raw`Le photon rouge apporte moins que le gap ($1{,}9\ \mathrm{eV}$ contre $2{,}5\ \mathrm{eV}$) : il ne crée pas de porteurs, la résistance ne bouge pas. Le photon bleu apporte plus que le gap : la LED bleue fait chuter la résistance. On le voyait déjà avec les longueurs d'onde : $660\ \mathrm{nm}$ dépasse $\lambda_{max}$, $450\ \mathrm{nm}$ est en dessous.` },
            ],
            crit: String.raw`Les deux énergies, environ $1{,}9\ \mathrm{eV}$ et $2{,}75\ \mathrm{eV}$ (0,5). Conclusion : seule la LED bleue agit, comparaison au gap à l'appui (0,5).` },
          { q: String.raw`Explique pourquoi la résistance d'une photorésistance diminue quand on l'éclaire avec une lumière adaptée. Comment évolue la conductivité d'un semi-conducteur pur quand on le chauffe, et pourquoi ?`, pts: 1,
            corr: [
              { p: String.raw`Chaque photon assez énergétique est absorbé par un électron de la bande de valence, qui passe dans la bande de conduction en laissant un trou. Plus de lumière, c'est plus de paires électron-trou, donc plus de porteurs : la conductivité augmente et la résistance diminue.` },
              { p: String.raw`La chaleur agit de la même façon : l'agitation thermique fait passer de plus en plus d'électrons dans la bande de conduction. Le nombre de porteurs augmente très vite avec la température, donc la conductivité d'un semi-conducteur pur augmente quand on le chauffe.` },
              { warn: String.raw`C'est l'inverse d'un métal, dont la résistivité augmente avec la température. Dans un semi-conducteur, la mobilité baisse aussi, mais le nombre de porteurs augmente beaucoup plus vite.` },
            ],
            crit: String.raw`Lumière : création de paires électron-trou, donc plus de porteurs (0,5). Chaleur : la conductivité augmente car le nombre de porteurs augmente (0,5).` },
        ],
      },
      {
        t: String.raw`Dopage d'un barreau de silicium`,
        from: String.raw`dans l'esprit du TD2, exercices 2.3 et 2.4, et du DS 2019-2020 (exercice 2)`,
        enonce: [
          { p: String.raw`On étudie un barreau de silicium à température ambiante ($300\ \mathrm{K}$). Données :` },
          { list: [
            String.raw`Concentration intrinsèque : $n_i = 10^{10}\ \mathrm{cm^{-3}}$.`,
            String.raw`Mobilités : $\mu_n = 1500\ \mathrm{cm^2/(V\cdot s)}$ pour les électrons et $\mu_p = 500\ \mathrm{cm^2/(V\cdot s)}$ pour les trous.`,
            String.raw`Masse molaire $M_{Si} = 28\ \mathrm{g/mol}$, masse volumique $2{,}33\ \mathrm{g/cm^3}$, nombre d'Avogadro $\mathcal{N}_A = 6\cdot 10^{23}\ \mathrm{mol^{-1}}$.`,
            String.raw`Charge élémentaire : $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$.`,
          ] },
        ],
        q: [
          { q: String.raw`Calcule le nombre $N$ d'atomes de silicium par $\mathrm{cm^3}$.`, pts: 1,
            corr: [
              { p: String.raw`Dans $1\ \mathrm{cm^3}$, il y a $2{,}33\ \mathrm{g}$ de silicium, soit $2{,}33/28$ mole, et chaque mole contient $\mathcal{N}_A$ atomes.` },
              { f: String.raw`N = \frac{\mathcal{N}_A\times 2{,}33}{M_{Si}} = \frac{6\cdot 10^{23}\times 2{,}33}{28} \approx \frac{14\cdot 10^{23}}{28} = 5\cdot 10^{22}\ \mathrm{cm^{-3}}` },
            ],
            crit: String.raw`Relation $N = \mathcal{N}_A\,\rho_{masse}/M$ (0,5). Résultat $5\cdot 10^{22}\ \mathrm{cm^{-3}}$ (0,5).` },
          { q: String.raw`Le silicium est d'abord pur (intrinsèque). Calcule sa conductivité $\gamma_i$ en $\mathrm{S/cm}$, puis sa résistivité $\rho_i$ en $\mathrm{\Omega\cdot cm}$ et en $\mathrm{\Omega\cdot m}$.`, pts: 1.5,
            corr: [
              { p: String.raw`Dans un semi-conducteur intrinsèque, $n = p = n_i$ : les électrons et les trous conduisent tous les deux.` },
              { f: String.raw`\gamma_i = e\,n_i\,(\mu_n + \mu_p) = 1{,}6\cdot 10^{-19}\times 10^{10}\times 2000 = 3{,}2\cdot 10^{-6}\ \mathrm{S/cm}` },
              { f: String.raw`\rho_i = \frac{1}{\gamma_i} = \frac{1}{3{,}2\cdot 10^{-6}} \approx 3{,}1\cdot 10^{5}\ \mathrm{\Omega\cdot cm} = 3{,}1\cdot 10^{3}\ \mathrm{\Omega\cdot m}`, n: String.raw`Calcul à la main : $1/3{,}2 = 0{,}3125$. Et $1\ \mathrm{\Omega\cdot cm} = 10^{-2}\ \mathrm{\Omega\cdot m}$.` },
              { warn: String.raw`Avec des $\mathrm{cm^{-3}}$ et des $\mathrm{cm^2/(V\cdot s)}$, la conductivité sort en $\mathrm{S/cm}$, pas en $\mathrm{S/m}$. Et il faut additionner les deux mobilités : oublier les trous donne un résultat faux de $25\ \%$.` },
            ],
            crit: String.raw`Formule avec les deux types de porteurs (0,5). $\gamma_i = 3{,}2\cdot 10^{-6}\ \mathrm{S/cm}$ (0,5). $\rho_i \approx 3{,}1\cdot 10^{5}\ \mathrm{\Omega\cdot cm}$, soit $3{,}1\ \mathrm{k\Omega\cdot m}$ (0,5).` },
          { q: String.raw`Dans ce silicium pur, quelle fraction des atomes a libéré un électron ? Compare avec un métal.`, pts: 0.5,
            corr: [
              { f: String.raw`\frac{n_i}{N} = \frac{10^{10}}{5\cdot 10^{22}} = 2\cdot 10^{-13}`, n: String.raw`Un atome sur $5\cdot 10^{12}$ seulement.` },
              { p: String.raw`Dans un métal, chaque atome libère au moins un électron (1 pour le cuivre, 3 pour l'aluminium) : la fraction vaut 1 ou plus. C'est pour cela que le silicium pur conduit si mal.` },
            ],
            crit: String.raw`Fraction $2\cdot 10^{-13}$ et comparaison avec un métal, où chaque atome fournit au moins un électron (0,5).` },
          { q: String.raw`On dope maintenant ce silicium avec du gallium (colonne 13 du tableau périodique), à raison d'un atome de gallium pour $10^{6}$ atomes de silicium. On suppose que tous les atomes de gallium sont ionisés. L'impureté est-elle donneuse ou accepteuse d'électrons ? Quel type de semi-conducteur obtient-on ? Quel ion fixe le gallium devient-il ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Colonne 13 : le gallium a 3 électrons de valence, alors que le cristal en attend 4 par atome. Il lui manque un électron pour faire ses quatre liaisons : il en capte un. C'est un accepteur.`,
                String.raw`L'électron capté laisse un trou dans le cristal : on a créé des trous, le semi-conducteur est de type P.`,
                String.raw`En captant un électron, l'atome de gallium devient un ion négatif fixe : un anion.`,
              ] },
              { warn: String.raw`Ne confonds pas l'ion et le porteur : en type P, l'ion fixe est négatif alors que les porteurs majoritaires (les trous) sont positifs. Le matériau reste neutre dans son ensemble.` },
            ],
            crit: String.raw`Accepteur, justifié par les 3 électrons de valence (0,5). Type P et ion négatif fixe (0,5).` },
          { q: String.raw`Calcule la concentration $N_A$ d'atomes de gallium, puis les concentrations $p$ en trous et $n$ en électrons libres du silicium dopé.`, pts: 1.5,
            corr: [
              { f: String.raw`N_A = \frac{N}{10^{6}} = \frac{5\cdot 10^{22}}{10^{6}} = 5\cdot 10^{16}\ \mathrm{cm^{-3}}` },
              { p: String.raw`Tous les atomes de gallium sont ionisés et $N_A$ est très grand devant $n_i$ : les trous viennent presque tous du dopage.` },
              { f: String.raw`p \approx N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}` },
              { p: String.raw`Les électrons sont minoritaires. On les obtient avec la loi d'action de masse $n\,p = n_i^2$ :` },
              { f: String.raw`n = \frac{n_i^{2}}{p} = \frac{10^{20}}{5\cdot 10^{16}} = 2\cdot 10^{3}\ \mathrm{cm^{-3}}`, n: String.raw`On vérifie que $n$ est négligeable devant $p$ : c'est cohérent.` },
            ],
            crit: String.raw`$N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}$ (0,5). $p \approx N_A$ avec la justification $N_A \gg n_i$ (0,5). $n = n_i^2/p = 2\cdot 10^{3}\ \mathrm{cm^{-3}}$ (0,5).` },
          { q: String.raw`Calcule la nouvelle conductivité $\gamma$ et la nouvelle résistivité $\rho$. Par combien la résistivité a-t-elle été divisée ? Conclus sur l'intérêt du dopage.`, pts: 1.5,
            corr: [
              { p: String.raw`Comme $n$ est négligeable devant $p$, seuls les trous comptent :` },
              { f: String.raw`\gamma \approx e\,p\,\mu_p = 1{,}6\cdot 10^{-19}\times 5\cdot 10^{16}\times 500 = 4\ \mathrm{S/cm} \qquad \rho = \frac{1}{\gamma} = 0{,}25\ \mathrm{\Omega\cdot cm}` },
              { f: String.raw`\frac{\rho_i}{\rho} = \frac{3{,}125\cdot 10^{5}}{0{,}25} = 1{,}25\cdot 10^{6}` },
              { p: String.raw`Un seul atome d'impureté pour un million d'atomes de silicium divise la résistivité par plus d'un million. Le dopage permet de régler la conductivité du matériau, et de choisir le type de porteurs.` },
              { warn: String.raw`En type P, c'est la mobilité des trous $\mu_p$ qu'il faut prendre, pas celle des électrons.` },
            ],
            crit: String.raw`$\gamma = 4\ \mathrm{S/cm}$ avec $\mu_p$ (0,5). $\rho = 0{,}25\ \mathrm{\Omega\cdot cm}$ (0,5). Rapport de l'ordre de $10^{6}$ et conclusion (0,5).` },
          { q: String.raw`Le barreau a une longueur $L = 1\ \mathrm{cm}$ et une section $S = 1\ \mathrm{mm^2}$. Calcule sa résistance avant et après dopage.`, pts: 1,
            corr: [
              { p: String.raw`On reste en centimètres, puisque les résistivités sont en $\mathrm{\Omega\cdot cm}$ : $S = 1\ \mathrm{mm^2} = 10^{-2}\ \mathrm{cm^2}$, donc $L/S = 100\ \mathrm{cm^{-1}}$.` },
              { f: String.raw`R_{pur} = \rho_i\,\frac{L}{S} = 3{,}125\cdot 10^{5}\times 100 \approx 3{,}1\cdot 10^{7}\ \Omega \approx 31\ \mathrm{M\Omega} \qquad R_{\text{dopé}} = 0{,}25\times 100 = 25\ \Omega` },
            ],
            crit: String.raw`$L/S$ dans des unités cohérentes avec la résistivité (0,5). $R \approx 31\ \mathrm{M\Omega}$ avant dopage et $25\ \Omega$ après (0,5).` },
        ],
      },
      {
        t: String.raw`Silicium pur et température`,
        from: String.raw`dans l'esprit du TD2, exercice 2.5`,
        enonce: [
          { p: String.raw`La concentration intrinsèque d'un semi-conducteur dépend de la température : $n_i = A\,T^{3/2}\,\exp\!\left(-\dfrac{E_g}{2\,k_B\,T}\right)$, où $A$ est une constante du matériau, $T$ la température en kelvins et $n_i$ une concentration en $\mathrm{cm^{-3}}$.` },
          { p: String.raw`Pour le silicium, $n_i = 10^{10}\ \mathrm{cm^{-3}}$ à $T_0 = 300\ \mathrm{K}$ et $\dfrac{E_g}{2\,k_B} \approx 6500\ \mathrm{K}$. Aides numériques : $\exp(2) \approx 7{,}4$ et $1{,}1^{3/2} \approx 1{,}15$.` },
        ],
        q: [
          { q: String.raw`Quelle est l'unité de la constante $A$ ?`, pts: 1,
            corr: [
              { p: String.raw`L'argument d'une exponentielle n'a pas d'unité (c'est bien le cas : $E_g$ et $k_B T$ sont deux énergies), donc l'exponentielle non plus. Il reste $A = n_i / T^{3/2}$ en unités.` },
              { f: String.raw`[A] = \mathrm{cm^{-3}\cdot K^{-3/2}}`, n: String.raw`Ou $\mathrm{m^{-3}\cdot K^{-3/2}}$ si $n_i$ est en $\mathrm{m^{-3}}$.` },
            ],
            crit: String.raw`Exponentielle sans unité (0,5). Unité $\mathrm{cm^{-3}\cdot K^{-3/2}}$ (0,5).` },
          { q: String.raw`La température passe de $T_0 = 300\ \mathrm{K}$ à $T_1 = 330\ \mathrm{K}$. Montre que $n_i$ est multipliée par 8 environ.`, pts: 1.5,
            corr: [
              { p: String.raw`On fait le rapport des deux expressions : la constante $A$ disparaît.` },
              { f: String.raw`\frac{n_i(T_1)}{n_i(T_0)} = \left(\frac{T_1}{T_0}\right)^{3/2}\exp\!\left[\frac{E_g}{2\,k_B}\left(\frac{1}{T_0} - \frac{1}{T_1}\right)\right]` },
              { list: [
                String.raw`Premier facteur : $(330/300)^{3/2} = 1{,}1^{3/2} \approx 1{,}15$.`,
                String.raw`Dans l'exponentielle : $\dfrac{1}{300} - \dfrac{1}{330} = \dfrac{30}{300\times 330} = \dfrac{1}{3300}\ \mathrm{K^{-1}}$, puis $6500/3300 \approx 2$.`,
              ] },
              { f: String.raw`\frac{n_i(T_1)}{n_i(T_0)} \approx 1{,}15\times \exp(2) \approx 1{,}15\times 7{,}4 \approx 8{,}5`, n: String.raw`Le calcul exact donne $8{,}3$ : $n_i$ est bien multipliée par 8 environ, et passe à $8\cdot 10^{10}\ \mathrm{cm^{-3}}$.` },
              { p: String.raw`Presque toute la variation vient de l'exponentielle : $30\ \mathrm{K}$ de plus suffisent à multiplier le nombre de porteurs par 8.` },
            ],
            crit: String.raw`Rapport des deux expressions, sans la constante $A$ (0,5). Argument de l'exponentielle proche de 2 (0,5). Produit $1{,}15\times 7{,}4$, soit environ 8 (0,5).` },
          { q: String.raw`On suppose que les mobilités ne changent pas entre $T_0$ et $T_1$. Par combien est divisée la résistivité du silicium pur ? Un silicium de type P dopé à $N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}$ voit-il lui aussi sa résistivité divisée par 8 ? Justifie en donnant $p$ et $n$ à $T_1$.`, pts: 1.5,
            corr: [
              { p: String.raw`Silicium pur : $\gamma_i = e\,n_i\,(\mu_n + \mu_p)$ est proportionnelle à $n_i$. Si $n_i$ est multipliée par 8, la conductivité aussi, et la résistivité est divisée par 8.` },
              { p: String.raw`Silicium dopé : à $T_1$, $n_i \approx 8\cdot 10^{10}\ \mathrm{cm^{-3}}$ reste très petit devant $N_A$. Les trous viennent toujours du dopage :` },
              { f: String.raw`p \approx N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}} \qquad n = \frac{n_i^{2}}{N_A} = \frac{64\cdot 10^{20}}{5\cdot 10^{16}} \approx 1{,}3\cdot 10^{5}\ \mathrm{cm^{-3}}` },
              { p: String.raw`Les minoritaires ont été multipliés par 64, mais ils restent totalement négligeables. La conductivité $\gamma \approx e\,N_A\,\mu_p$ ne change donc pas : la résistivité du silicium dopé reste la même. Un matériau dopé est bien moins sensible à la température qu'un matériau pur.` },
              { warn: String.raw`Ne multiplie pas $p$ par 8 : en régime dopé, c'est le dopage qui fixe les majoritaires. Seuls les minoritaires suivent $n_i^2$.` },
            ],
            crit: String.raw`Silicium pur : résistivité divisée par 8, car $\gamma_i$ est proportionnelle à $n_i$ (0,5). Dopé : $p \approx N_A$ inchangé et $n \approx 1{,}3\cdot 10^{5}\ \mathrm{cm^{-3}}$ (0,5). Conclusion : résistivité du dopé inchangée (0,5).` },
        ],
      },
      {
        t: String.raw`Deux zones dopées : vers la jonction PN`,
        from: String.raw`dans l'esprit du TD2, exercice 2.8, et de la fin du cours 2 (jonction PN)`,
        enonce: [
          { p: String.raw`Sur une même plaquette de silicium ($n_i = 10^{10}\ \mathrm{cm^{-3}}$ à $300\ \mathrm{K}$), on a créé deux zones voisines par diffusion d'impuretés. La zone 1 contient $N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}$ atomes de gallium (colonne 13). La zone 2 contient $N_D = 2\cdot 10^{16}\ \mathrm{cm^{-3}}$ atomes de phosphore (colonne 15). On donne $\dfrac{k_B T}{e} = 0{,}026\ \mathrm{V}$ et $\ln 10 \approx 2{,}3$.` },
          { svg: FIG_ZONES, cap: String.raw`La plaquette et ses deux zones dopées` },
        ],
        q: [
          { q: String.raw`Donne le type de chaque zone, puis les concentrations $n$ et $p$ dans chacune. Précise à chaque fois quels porteurs sont majoritaires.`, pts: 1,
            corr: [
              { list: [
                String.raw`Zone 1 : le gallium (colonne 13) est un accepteur, la zone est de type P. Les trous sont majoritaires : $p \approx N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}$ et $n = \dfrac{n_i^2}{N_A} = \dfrac{10^{20}}{5\cdot 10^{16}} = 2\cdot 10^{3}\ \mathrm{cm^{-3}}$.`,
                String.raw`Zone 2 : le phosphore (colonne 15) a 5 électrons de valence, c'est un donneur, la zone est de type N. Les électrons sont majoritaires : $n \approx N_D = 2\cdot 10^{16}\ \mathrm{cm^{-3}}$ et $p = \dfrac{n_i^2}{N_D} = \dfrac{10^{20}}{2\cdot 10^{16}} = 5\cdot 10^{3}\ \mathrm{cm^{-3}}$.`,
              ] },
            ],
            crit: String.raw`Types P et N avec les majoritaires (0,5). Les quatre concentrations (0,5).` },
          { q: String.raw`À la frontière entre les deux zones apparaît une zone de charge d'espace (ZCE). Explique sa formation. Quels ions fixes trouve-t-on de chaque côté, et dans quel sens est dirigé le champ électrique interne ?`, pts: 1.5,
            corr: [
              { p: String.raw`Les électrons, très nombreux côté N, diffusent vers le côté P. Les trous, très nombreux côté P, diffusent vers le côté N. Près de la frontière, ils se recombinent : il ne reste plus de porteurs mobiles.` },
              { p: String.raw`Les ions, eux, ne bougent pas. Côté P, il reste les atomes de gallium qui ont capté un électron : des anions. Côté N, il reste les atomes de phosphore qui ont perdu un électron : des cations.` },
              { svg: FIG_ZCE, cap: String.raw`La zone de charge d'espace et le champ interne` },
              { p: String.raw`Le champ va des charges positives vers les charges négatives : il est dirigé de la zone N vers la zone P. Il repousse les porteurs majoritaires et s'oppose à la diffusion. C'est lui qui crée la barrière de potentiel.` },
            ],
            crit: String.raw`Diffusion des majoritaires puis recombinaison (0,5). Anions côté P et cations côté N (0,5). Champ dirigé de N vers P (0,5).` },
          { q: String.raw`Calcule la barrière de potentiel $V_0 = \dfrac{k_B T}{e}\,\ln\!\left(\dfrac{N_A\,N_D}{n_i^2}\right)$ de cette jonction.`, pts: 1.5,
            corr: [
              { f: String.raw`\frac{N_A\,N_D}{n_i^{2}} = \frac{5\cdot 10^{16}\times 2\cdot 10^{16}}{10^{20}} = \frac{10^{33}}{10^{20}} = 10^{13}` },
              { f: String.raw`V_0 = 0{,}026\times \ln\!\left(10^{13}\right) = 0{,}026\times 13\times 2{,}3 = 0{,}026\times 29{,}9 \approx 0{,}78\ \mathrm{V}` },
              { p: String.raw`On retrouve l'ordre de grandeur de la tension de seuil d'une diode au silicium.` },
              { warn: String.raw`C'est un logarithme népérien, d'où $\ln(10^{13}) = 13\,\ln 10$. Et c'est bien $n_i^2$ au dénominateur : avec $n_i$ seul, on trouverait une valeur bien trop grande.` },
            ],
            crit: String.raw`Rapport $N_A N_D/n_i^2 = 10^{13}$ (0,5). $\ln(10^{13}) = 13\times 2{,}3$ (0,5). $V_0 \approx 0{,}78\ \mathrm{V}$ (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 2.1 : Questions de cours`,
          find: 'Exercice 2.1 : Questions de cours',
          page: 10, lvl: 1,
          why: String.raw`Tu sais justifier avec les bandes d'énergie le comportement d'un métal, d'un semi-conducteur et d'un isolant, et l'effet de la température.` },
        { ref: String.raw`Exercice 2.2 : La photorésistance`,
          find: 'Exercice 2.2 : La photorésistance',
          page: 10, lvl: 1,
          why: String.raw`Tu sais relier l'énergie d'un photon au gap et trouver la longueur d'onde limite, conversion en joules comprise.` },
        { ref: String.raw`Exercice 2.3 : étude du dopage d’un semi-conducteur`,
          find: 'Exercice 2.3 : étude du dopage d’un semi-conducteur',
          page: 11, lvl: 1,
          why: String.raw`C'est le déroulé complet d'un dopage N, avec corrigé : type, $N_D$, $n$, $p$, conductivité, résistivité.` },
        { ref: String.raw`Exercice 2.4 : étude du dopage d’un semi-conducteur`,
          find: 'Exercice 2.4 : étude du dopage d’un semi-conducteur',
          page: 13, lvl: 2,
          why: String.raw`Le même déroulé en type P et sans corrigé, tombé presque tel quel au DS 2019-2020 : il faut aussi calculer le nombre d'atomes par $\mathrm{cm^3}$.` },
        { ref: String.raw`Exercice 2.8 : étude d’un matériau à dopages multiples`,
          find: 'Exercice 2.8 : étude d’un matériau à dopages multiples',
          page: 17, lvl: 2,
          why: String.raw`Tu sais donner très vite le type et les concentrations $n$ et $p$ de plusieurs zones avec la loi d'action de masse.` },
        { ref: String.raw`Exercice 2.5 : Résistivité du germanium pur`,
          find: 'Exercice 2.5 : Résistivité du germanium pur',
          page: 13, lvl: 3,
          why: String.raw`Tu sais manipuler la loi $n_i(T)$, son unité et son effet sur la résistivité : c'est l'exercice le plus long du TD.` },
      ],
    },
  },

  // =====================================================================
  'elec-td3': {
    chapter: 'elec-3',
    td: 'TD3',
    title: String.raw`Diodes : état, droite de charge, écrêtage et redressement`,
    intro: String.raw`Ce DS vérifie que tu sais trouver l'état d'une diode par l'absurde, choisir le bon modèle (idéale, parfaite, réelle), tracer une droite de charge et prévoir la sortie d'un écrêteur ou d'un redresseur. Il se fait sans calculatrice.`,
    calc: false,
    exos: [
      {
        t: String.raw`Une LED derrière un pont diviseur`,
        from: String.raw`dans l'esprit du TD3, exercices 3.2 et 3.3, et du DS 2019-2020 (droite de charge)`,
        enonce: [
          { p: String.raw`Dans le circuit ci-dessous, une LED rouge est alimentée à travers un pont diviseur. On donne $E = 9\ \mathrm{V}$, $R_1 = 300\ \Omega$, $R_2 = 600\ \Omega$ et $R_3 = 200\ \Omega$. La LED est décrite par le modèle de la diode réelle : tension de seuil $V_S = 1{,}8\ \mathrm{V}$ et résistance dynamique $r = 20\ \Omega$.` },
          { svg: FIG_LED, cap: String.raw`LED alimentée par un pont diviseur` },
        ],
        q: [
          { q: String.raw`Montre par l'absurde que la LED est passante.`, pts: 1,
            corr: [
              { p: String.raw`Hypothèse : la LED est bloquée, donc $i_D = 0$. Aucun courant ne traverse $R_3$ : il n'y a pas de chute de tension à ses bornes et $u_D = V_A$. De plus, $R_1$ et $R_2$ sont alors en série, ce qui donne un pont diviseur :` },
              { f: String.raw`u_D = V_A = E\,\frac{R_2}{R_1 + R_2} = 9\times\frac{600}{900} = 6\ \mathrm{V}` },
              { p: String.raw`Une diode bloquée doit vérifier $u_D \lt V_S$. Or $6\ \mathrm{V} \gt 1{,}8\ \mathrm{V}$ : c'est contradictoire. L'hypothèse est fausse, la LED est passante.` },
            ],
            crit: String.raw`Hypothèse bloquée et calcul de $u_D = 6\ \mathrm{V}$ (0,5). Comparaison à $V_S$ et conclusion (0,5).` },
          { q: String.raw`Détermine le générateur de Thévenin ($E_{th}$, $R_{th}$) vu par la LED.`, pts: 1.5,
            corr: [
              { p: String.raw`On retire la LED et on regarde le circuit depuis ses deux bornes.` },
              { list: [
                String.raw`$E_{th}$ est la tension à vide. Sans la LED, aucun courant dans $R_3$ : on retrouve le pont diviseur, $E_{th} = E\,\dfrac{R_2}{R_1 + R_2} = 6\ \mathrm{V}$.`,
                String.raw`$R_{th}$ est la résistance vue depuis les bornes quand la source $E$ est éteinte (remplacée par un fil). $R_1$ et $R_2$ se retrouvent en parallèle, et $R_3$ en série avec l'ensemble.`,
              ] },
              { f: String.raw`R_{th} = R_3 + \frac{R_1\,R_2}{R_1 + R_2} = 200 + \frac{300\times 600}{900} = 200 + 200 = 400\ \Omega` },
              { warn: String.raw`$R_3$ n'intervient pas dans $E_{th}$ (aucun courant ne la traverse à vide), mais elle compte dans $R_{th}$.` },
            ],
            crit: String.raw`$E_{th} = 6\ \mathrm{V}$ (0,5). Méthode pour $R_{th}$ : source éteinte, $R_1$ en parallèle avec $R_2$, le tout en série avec $R_3$ (0,5). $R_{th} = 400\ \Omega$ (0,5).` },
          { q: String.raw`Écris l'équation de la droite de charge sous la forme $i_D = a\,u_D + b$, puis donne ses deux points particuliers : $i_D$ quand $u_D = 0$, et $u_D$ quand $i_D = 0$.`, pts: 1,
            corr: [
              { p: String.raw`Loi des mailles dans le circuit équivalent ($E_{th}$, $R_{th}$ et la LED en série) : $E_{th} = R_{th}\,i_D + u_D$.` },
              { f: String.raw`i_D = -\frac{1}{R_{th}}\,u_D + \frac{E_{th}}{R_{th}} \qquad a = -\frac{1}{400\ \Omega} \qquad b = \frac{6}{400} = 15\ \mathrm{mA}` },
              { list: [
                String.raw`Pour $u_D = 0$ : $i_D = E_{th}/R_{th} = 15\ \mathrm{mA}$.`,
                String.raw`Pour $i_D = 0$ : $u_D = E_{th} = 6\ \mathrm{V}$.`,
              ] },
            ],
            crit: String.raw`Équation $i_D = (E_{th} - u_D)/R_{th}$ mise sous la forme demandée (0,5). Les deux points $(0\ ;\ 15\ \mathrm{mA})$ et $(6\ \mathrm{V}\ ;\ 0)$ (0,5).` },
          { q: String.raw`Calcule le point de fonctionnement ($i_D$, $u_D$) de la LED.`, pts: 1,
            corr: [
              { p: String.raw`LED passante, modèle réel : $u_D = V_S + r\,i_D$. On remplace dans la loi des mailles : $E_{th} = R_{th}\,i_D + V_S + r\,i_D$.` },
              { f: String.raw`i_D = \frac{E_{th} - V_S}{R_{th} + r} = \frac{6 - 1{,}8}{400 + 20} = \frac{4{,}2}{420} = 10\ \mathrm{mA}` },
              { f: String.raw`u_D = V_S + r\,i_D = 1{,}8 + 20\times 0{,}010 = 2{,}0\ \mathrm{V}` },
              { p: String.raw`Vérification sur la droite de charge : $i_D = 15 - 2{,}0/0{,}4 = 15 - 5 = 10\ \mathrm{mA}$. Le point Q est bien l'intersection de la droite de charge et de la caractéristique.` },
              { svg: FIG_LED_Q, cap: String.raw`Droite de charge, caractéristique de la LED (modèle réel) et point de fonctionnement Q` },
            ],
            crit: String.raw`$i_D = 10\ \mathrm{mA}$ avec $r$ au dénominateur (0,5). $u_D = 2{,}0\ \mathrm{V}$ (0,5).` },
          { q: String.raw`On veut limiter le courant de la LED à $5\ \mathrm{mA}$ sans toucher à $E$, $R_1$ et $R_2$. Quelle valeur faut-il donner à $R_3$ ?`, pts: 1,
            corr: [
              { p: String.raw`$E_{th}$ ne dépend pas de $R_3$ : il vaut toujours $6\ \mathrm{V}$. La résistance totale de la maille doit valoir :` },
              { f: String.raw`R_{th} + r = \frac{E_{th} - V_S}{i_D} = \frac{4{,}2}{5\cdot 10^{-3}} = 840\ \Omega` },
              { p: String.raw`Or $R_{th} = R_3 + 200\ \Omega$ (la partie $R_1$ en parallèle avec $R_2$ ne change pas).` },
              { f: String.raw`R_3 = 840 - 20 - 200 = 620\ \Omega` },
              { warn: String.raw`Deux oublis classiques : la résistance dynamique $r$ de la LED, et les $200\ \Omega$ du pont déjà présents dans $R_{th}$.` },
            ],
            crit: String.raw`Résistance totale de $840\ \Omega$ (0,5). $R_3 = 620\ \Omega$ après avoir retiré $r$ et les $200\ \Omega$ du pont (0,5).` },
        ],
      },
      {
        t: String.raw`Quatre circuits à diodes`,
        from: String.raw`dans l'esprit du TD3, exercice 3.6, et des QCM de DS sur les diodes`,
        enonce: [
          { p: String.raw`Dans les quatre circuits ci-dessous, les diodes sont parfaites. Elles sont au silicium ($V_S = 0{,}7\ \mathrm{V}$), sauf la diode $D_2$ du circuit (d) qui est au germanium ($V_S = 0{,}3\ \mathrm{V}$). Pour chaque circuit, donne l'état de chaque diode en le justifiant, puis calcule les grandeurs demandées. Les flèches indiquent le sens positif choisi pour chaque grandeur.` },
          { svg: FIG_AB, cap: String.raw`Circuits (a) et (b)` },
          { svg: FIG_CD, cap: String.raw`Circuits (c) et (d)` },
        ],
        q: [
          { q: String.raw`Circuit (a) : calcule le courant $i$ et la tension $S$ aux bornes de $R$.`, pts: 1,
            corr: [
              { p: String.raw`Les deux diodes sont en série et dans le même sens. Hypothèse : elles sont passantes, chacune impose $0{,}7\ \mathrm{V}$. Loi des mailles : $E = V_S + V_S + R\,i$.` },
              { f: String.raw`i = \frac{E - 2\,V_S}{R} = \frac{6 - 1{,}4}{2{,}3\ \mathrm{k\Omega}} = 2\ \mathrm{mA} \qquad S = R\,i = 4{,}6\ \mathrm{V}` },
              { p: String.raw`Le courant trouvé est positif (il va de l'anode vers la cathode) : l'hypothèse est cohérente.` },
            ],
            crit: String.raw`Deux seuils en série dans la loi des mailles (0,5). $i = 2\ \mathrm{mA}$ et $S = 4{,}6\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Circuit (b) : calcule le courant $i$, la tension $S$ aux bornes de $R_2$ et la tension $u_D$ aux bornes de la diode (potentiel de l'anode moins potentiel de la cathode).`, pts: 1.5,
            corr: [
              { p: String.raw`Hypothèse : la diode est passante. En partant de la masse, on monte de $E$, puis on descend dans $R_1$, la diode et $R_2$ pour arriver au potentiel $+5\ \mathrm{V}$ : $E - R_1\,i - V_S - R_2\,i = 5$.` },
              { f: String.raw`i = \frac{E - V_S - 5}{R_1 + R_2} = \frac{3 - 0{,}7 - 5}{3\ \mathrm{k\Omega}} = -0{,}9\ \mathrm{mA}` },
              { p: String.raw`Un courant négatif irait de la cathode vers l'anode : impossible dans une diode passante. L'hypothèse est fausse, la diode est bloquée.` },
              { f: String.raw`i = 0 \qquad S = R_2\,i = 0\ \mathrm{V}` },
              { p: String.raw`Sans courant, il n'y a aucune chute de tension dans les résistances : l'anode est à $3\ \mathrm{V}$ et la cathode à $5\ \mathrm{V}$. Donc $u_D = 3 - 5 = -2\ \mathrm{V}$, bien inférieure à $V_S$ : c'est cohérent.` },
              { warn: String.raw`Ne suppose pas qu'une diode conduit parce qu'elle est tournée « dans le bon sens ». Ici la borne à $+5\ \mathrm{V}$ tire la cathode plus haut que l'anode : la diode est polarisée en inverse.` },
            ],
            crit: String.raw`Mise en évidence de la contradiction, par le courant négatif ou par $u_D \lt V_S$ (0,5). $i = 0$ et $S = 0\ \mathrm{V}$ (0,5). $u_D = -2\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Circuit (c) : calcule le potentiel du point A (c'est la tension $S$), le courant $i$ dans $R$ et la tension aux bornes de la diode bloquée.`, pts: 1.5,
            corr: [
              { p: String.raw`Les deux cathodes sont reliées en A. Si $D_1$ conduisait seule, on aurait $V_A = E_1 - V_S = 2{,}3\ \mathrm{V}$, et $D_2$ verrait $E_2 - V_A = 2{,}7\ \mathrm{V}$, plus que son seuil alors qu'on la supposait bloquée : impossible. Les deux ne peuvent pas non plus conduire ensemble, car $V_A$ ne peut pas valoir à la fois $2{,}3\ \mathrm{V}$ et $4{,}3\ \mathrm{V}$.` },
              { p: String.raw`Reste le cas où $D_2$ est passante et $D_1$ bloquée :` },
              { f: String.raw`S = V_A = E_2 - V_S = 4{,}3\ \mathrm{V} \qquad i = \frac{V_A}{R} = \frac{4{,}3}{4{,}3\ \mathrm{k\Omega}} = 1\ \mathrm{mA}` },
              { f: String.raw`u_{D_1} = E_1 - V_A = 3 - 4{,}3 = -1{,}3\ \mathrm{V}`, n: String.raw`Inférieure à $V_S$ : $D_1$ est bien bloquée, et le courant dans $D_2$ est positif. Tout est cohérent.` },
              { p: String.raw`À retenir : avec des cathodes communes, c'est la diode reliée à la source la plus élevée qui conduit et qui bloque l'autre.` },
            ],
            crit: String.raw`$D_2$ passante et $D_1$ bloquée, avec une justification (0,5). $V_A = 4{,}3\ \mathrm{V}$ et $i = 1\ \mathrm{mA}$ (0,5). $u_{D_1} = -1{,}3\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Circuit (d) : calcule la tension $S$ et les courants $i$, $i_1$ et $i_2$.`, pts: 1,
            corr: [
              { p: String.raw`Les deux diodes sont en parallèle : elles ont la même tension $S$ à leurs bornes. Quand cette tension monte, la diode au germanium atteint son seuil la première et impose $S = 0{,}3\ \mathrm{V}$. La diode au silicium ne voit que $0{,}3\ \mathrm{V}$, moins que son seuil de $0{,}7\ \mathrm{V}$ : elle reste bloquée.` },
              { f: String.raw`S = 0{,}3\ \mathrm{V} \qquad i = \frac{E - S}{R} = \frac{5 - 0{,}3}{1\ \mathrm{k\Omega}} = 4{,}7\ \mathrm{mA} \qquad i_1 = 0 \qquad i_2 = i = 4{,}7\ \mathrm{mA}` },
              { warn: String.raw`Deux diodes en parallèle ne se partagent le courant que si elles ont le même seuil. Sinon, celle qui a le plus petit seuil prend tout.` },
            ],
            crit: String.raw`$D_2$ (germanium) passante, $D_1$ bloquée, $S = 0{,}3\ \mathrm{V}$ (0,5). $i = i_2 = 4{,}7\ \mathrm{mA}$ et $i_1 = 0$ (0,5).` },
        ],
      },
      {
        t: String.raw`Écrêteur à deux seuils`,
        from: String.raw`dans l'esprit du TD3, exercices 3.4 et 3.9`,
        enonce: [
          { p: String.raw`L'écrêteur ci-dessous est attaqué par la tension $u_e(t) = E_0\cos(\omega t)$, avec $E_0 = 6\ \mathrm{V}$ et $f = 50\ \mathrm{Hz}$. On donne $E_1 = 3\ \mathrm{V}$, $E_2 = 2\ \mathrm{V}$ et $R = 1\ \mathrm{k\Omega}$. Les sources $E_1$ et $E_2$ sont idéales, les diodes aussi (pas de tension de seuil). La sortie est à vide : aucun courant ne sort par la borne de sortie.` },
          { svg: FIG_ECR, cap: String.raw`Écrêteur à deux diodes. Le signe $+$ repère la borne positive de chaque source.` },
        ],
        q: [
          { q: String.raw`On suppose d'abord les deux diodes bloquées. Que vaut alors $u_s$ ? Déduis-en la condition sur $u_e$ pour que $D_1$ devienne passante, puis celle pour que $D_2$ devienne passante.`, pts: 1,
            corr: [
              { p: String.raw`Diodes bloquées et sortie à vide : aucun courant ne traverse $R$, donc pas de chute de tension et $u_s = u_e$.` },
              { list: [
                String.raw`$D_1$ : son anode est sur la ligne de sortie, sa cathode est au potentiel $+E_1$. Sa tension vaut $u_{D_1} = u_s - E_1 = u_e - E_1$. Elle devient passante quand cette tension devient positive : $u_e \gt E_1 = 3\ \mathrm{V}$.`,
                String.raw`$D_2$ : son anode est au potentiel $-E_2$ (la borne $+$ de $E_2$ est à la masse), sa cathode est sur la ligne de sortie. $u_{D_2} = -E_2 - u_e$. Elle devient passante quand $u_e \lt -E_2 = -2\ \mathrm{V}$.`,
              ] },
            ],
            crit: String.raw`$u_s = u_e$ quand tout est bloqué, avec la justification (0,5). Les deux conditions $u_e \gt 3\ \mathrm{V}$ et $u_e \lt -2\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Donne l'expression de $u_s$ dans chacun des trois cas : $u_e \lt -E_2$, puis $-E_2 \lt u_e \lt E_1$, puis $u_e \gt E_1$.`, pts: 1,
            corr: [
              { p: String.raw`Une diode idéale passante se comporte comme un fil : elle relie la sortie à sa source.` },
              { f: String.raw`u_s = \begin{cases} -E_2 = -2\ \mathrm{V} & \text{si } u_e \lt -2\ \mathrm{V} \quad (D_2 \text{ passante}) \\ u_e & \text{si } -2\ \mathrm{V} \lt u_e \lt 3\ \mathrm{V} \quad (\text{tout bloqué}) \\ E_1 = 3\ \mathrm{V} & \text{si } u_e \gt 3\ \mathrm{V} \quad (D_1 \text{ passante}) \end{cases}` },
              { p: String.raw`Les deux diodes ne conduisent jamais en même temps. Quand une diode conduit, la différence entre $u_e$ et $u_s$ se retrouve aux bornes de $R$.` },
            ],
            crit: String.raw`Les deux paliers $-2\ \mathrm{V}$ et $3\ \mathrm{V}$ (0,5). $u_s = u_e$ entre les deux seuils (0,5).` },
          { q: String.raw`Trace l'allure de $u_e(t)$ et de $u_s(t)$ sur une période, en indiquant les valeurs remarquables.`, pts: 1,
            corr: [
              { svg: FIG_ECR_T, cap: String.raw`En pointillés $u_e(t)$, en couleur $u_s(t)$ : la sinusoïde est rabotée à $+3\ \mathrm{V}$ et à $-2\ \mathrm{V}$` },
              { p: String.raw`Méthode : trace la sinusoïde d'amplitude $6\ \mathrm{V}$, puis une ligne horizontale à chaque seuil. $u_s$ suit $u_e$ entre les deux lignes et reste collée à la ligne dès que $u_e$ la dépasse.` },
            ],
            crit: String.raw`Sinusoïde d'amplitude $6\ \mathrm{V}$ partant de son maximum (0,5). Paliers à $+3\ \mathrm{V}$ et $-2\ \mathrm{V}$ placés aux bons endroits (0,5).` },
          { q: String.raw`Pendant quelle fraction de la période la diode $D_1$ conduit-elle ? Donne aussi cette durée en millisecondes.`, pts: 1,
            corr: [
              { p: String.raw`$D_1$ conduit quand $u_e \gt E_1$, soit $6\cos(\omega t) \gt 3$, donc $\cos(\omega t) \gt \dfrac{1}{2}$.` },
              { p: String.raw`Sur une période, cela correspond à $-\dfrac{\pi}{3} \lt \omega t \lt \dfrac{\pi}{3}$ : un angle total de $\dfrac{2\pi}{3}$ sur les $2\pi$ de la période.` },
              { f: String.raw`\frac{2\pi/3}{2\pi} = \frac{1}{3} \qquad T = \frac{1}{f} = 20\ \mathrm{ms} \quad\Rightarrow\quad \frac{T}{3} \approx 6{,}7\ \mathrm{ms}` },
            ],
            crit: String.raw`Condition $\cos(\omega t) \gt 1/2$ et angle de $2\pi/3$ (0,5). Un tiers de la période, soit environ $6{,}7\ \mathrm{ms}$ (0,5).` },
          { q: String.raw`Calcule le courant maximal qui traverse $D_1$, puis celui qui traverse $D_2$.`, pts: 1,
            corr: [
              { p: String.raw`Quand $D_1$ conduit, la sortie est fixée à $E_1$ et tout le courant de $R$ passe dans $D_1$ (la sortie est à vide). Ce courant est maximal quand $u_e$ est maximale :` },
              { f: String.raw`i_{D_1,max} = \frac{E_0 - E_1}{R} = \frac{6 - 3}{1\ \mathrm{k\Omega}} = 3\ \mathrm{mA}` },
              { p: String.raw`Quand $D_2$ conduit, la sortie est fixée à $-E_2$. Le courant est maximal quand $u_e = -E_0$ : la tension aux bornes de $R$ vaut alors $-2 - (-6) = 4\ \mathrm{V}$.` },
              { f: String.raw`i_{D_2,max} = \frac{E_0 - E_2}{R} = \frac{6 - 2}{1\ \mathrm{k\Omega}} = 4\ \mathrm{mA}` },
              { p: String.raw`C'est le rôle de $R$ : sans elle, rien ne limiterait le courant dans les diodes.` },
            ],
            crit: String.raw`$i_{D_1,max} = 3\ \mathrm{mA}$ (0,5). $i_{D_2,max} = 4\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`Que deviennent les deux niveaux d'écrêtage si les diodes sont parfaites, au silicium ($V_S = 0{,}7\ \mathrm{V}$) ?`, pts: 0.5,
            corr: [
              { p: String.raw`Chaque diode ne conduit que si sa tension atteint $V_S$, et garde $V_S$ à ses bornes quand elle conduit. Les seuils s'écartent de $0{,}7\ \mathrm{V}$ :` },
              { f: String.raw`E_1 + V_S = 3{,}7\ \mathrm{V} \qquad -(E_2 + V_S) = -2{,}7\ \mathrm{V}` },
            ],
            crit: String.raw`Les deux niveaux $+3{,}7\ \mathrm{V}$ et $-2{,}7\ \mathrm{V}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Redresseur sans seuil à AOP`,
        from: String.raw`dans l'esprit du TD3, exercice 3.7 (ici la diode est retournée)`,
        enonce: [
          { p: String.raw`Le montage ci-dessous utilise un AOP idéal, alimenté en $\pm 12\ \mathrm{V}$ : en régime saturé, sa sortie vaut $+V_{sat} = +12\ \mathrm{V}$ ou $-V_{sat} = -12\ \mathrm{V}$. La diode est idéale. Le signal d'entrée est $u_e(t) = V_0\cos(\omega t)$ avec $V_0 = 2\ \mathrm{V}$. On note $V_A$ le potentiel de la sortie de l'AOP (point A) et $V^-$ celui de son entrée inverseuse. Regarde bien le sens de la diode : sa cathode est du côté de l'AOP.` },
          { svg: FIG_AOP, cap: String.raw`Redresseur à AOP : la diode est dans la boucle de contre-réaction` },
        ],
        q: [
          { q: String.raw`On suppose la diode bloquée. Montre que $u_s = 0$ et que $V^- = 0$. Dans quel régime l'AOP fonctionne-t-il ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Diode bloquée : aucun courant ne la traverse. L'entrée inverseuse d'un AOP idéal n'absorbe aucun courant non plus. Il n'y a donc aucun courant dans $R$ : $u_s = R\times 0 = 0$.`,
                String.raw`L'entrée inverseuse est reliée par un fil au point B, c'est-à-dire au sommet de $R$ : $V^- = u_s = 0$.`,
                String.raw`La diode bloquée coupe le lien entre la sortie et l'entrée inverseuse : il n'y a plus de contre-réaction. L'AOP fonctionne en régime saturé (en comparateur).`,
              ] },
            ],
            crit: String.raw`$u_s = 0$, justifié par l'absence de courant dans $R$, et $V^- = 0$ (0,5). Régime saturé, faute de contre-réaction (0,5).` },
          { q: String.raw`Toujours avec la diode bloquée : que vaut $V_A$ selon le signe de $u_e$ ? Pour quel signe de $u_e$ la diode est-elle réellement bloquée ?`, pts: 1,
            corr: [
              { p: String.raw`En comparateur, la sortie dépend du signe de $V^+ - V^- = u_e - 0 = u_e$.` },
              { list: [
                String.raw`Si $u_e \gt 0$ : $V_A = +12\ \mathrm{V}$. L'anode de la diode (point B) est à $0\ \mathrm{V}$, sa cathode (point A) à $+12\ \mathrm{V}$. La tension de la diode vaut $V_B - V_A = -12\ \mathrm{V}$, négative : elle est bien bloquée. C'est cohérent.`,
                String.raw`Si $u_e \lt 0$ : $V_A = -12\ \mathrm{V}$. La tension de la diode vaudrait $0 - (-12) = +12\ \mathrm{V}$, positive : impossible pour une diode bloquée.`,
              ] },
              { p: String.raw`La diode est donc bloquée quand $u_e \gt 0$, et dans ce cas $u_s = 0$.` },
            ],
            crit: String.raw`$V_A = +12\ \mathrm{V}$ ou $-12\ \mathrm{V}$ selon le signe de $u_e$ (0,5). Diode bloquée seulement pour $u_e \gt 0$, avec le signe de sa tension (0,5).` },
          { q: String.raw`Pour l'autre signe de $u_e$, la diode est donc passante. Quel est alors le régime de l'AOP ? Déduis-en l'expression de $u_s$.`, pts: 1,
            corr: [
              { p: String.raw`La diode passante (un fil, puisqu'elle est idéale) relie la sortie à l'entrée inverseuse : il y a contre-réaction, l'AOP fonctionne en régime linéaire, donc $V^+ = V^-$.` },
              { f: String.raw`V^+ = u_e \qquad V^- = u_s \quad\Rightarrow\quad u_s = u_e \quad \text{pour } u_e \lt 0` },
              { p: String.raw`Vérification du sens du courant : $u_s$ est négative, donc le courant monte de la masse vers B à travers $R$, puis va de B vers A. Il traverse bien la diode de l'anode vers la cathode.` },
            ],
            crit: String.raw`Régime linéaire grâce à la contre-réaction, donc $V^+ = V^-$ (0,5). $u_s = u_e$ pour $u_e \lt 0$ (0,5).` },
          { q: String.raw`Donne $u_s$ pour $u_e = +1{,}5\ \mathrm{V}$ et pour $u_e = -1{,}5\ \mathrm{V}$, puis trace l'allure de $u_s(t)$. Si la diode était parfaite ($V_S = 0{,}7\ \mathrm{V}$) au lieu d'idéale, que vaudrait $V_A$ pour $u_e = -1{,}5\ \mathrm{V}$, et $u_s$ changerait-elle ?`, pts: 1,
            corr: [
              { p: String.raw`Pour $u_e = +1{,}5\ \mathrm{V}$ : diode bloquée, $u_s = 0$. Pour $u_e = -1{,}5\ \mathrm{V}$ : diode passante, $u_s = -1{,}5\ \mathrm{V}$. Le montage ne garde que les alternances négatives.` },
              { svg: FIG_AOP_T, cap: String.raw`En pointillés $u_e(t)$, en couleur $u_s(t)$ : seules les alternances négatives passent` },
              { p: String.raw`Avec une diode parfaite, la contre-réaction impose toujours $V^- = V^+$, donc $u_s = u_e = -1{,}5\ \mathrm{V}$ : rien ne change en sortie. C'est la sortie de l'AOP qui s'adapte pour fournir le seuil : $V_B - V_A = 0{,}7\ \mathrm{V}$, donc $V_A = -1{,}5 - 0{,}7 = -2{,}2\ \mathrm{V}$.` },
              { p: String.raw`D'où le nom de redresseur sans seuil : une diode seule ferait perdre $0{,}7\ \mathrm{V}$ et ne laisserait rien passer d'un signal de moins de $0{,}7\ \mathrm{V}$ d'amplitude.` },
            ],
            crit: String.raw`$u_s = 0$ puis $-1{,}5\ \mathrm{V}$, et tracé des seules alternances négatives (0,5). Diode parfaite : $u_s$ inchangée et $V_A = -2{,}2\ \mathrm{V}$ (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 3.2 : Diode en sortie d’un pont diviseur de tension`,
          find: 'Exercice 3.2 : Diode en sortie d’un pont diviseur de tension',
          page: 20, lvl: 1,
          why: String.raw`Tu sais trouver l'état d'une diode par l'absurde, puis son courant avec la loi des nœuds.` },
        { ref: String.raw`Exercice 3.3 : Allumage d’une LED`,
          find: 'Exercice 3.3 : Allumage d’une LED',
          page: 22, lvl: 1,
          why: String.raw`Tu sais utiliser le modèle réel ($V_S$ et résistance dynamique) pour dimensionner une résistance de limitation.` },
        { ref: String.raw`Exercice 3.4 : écrêteur à diodes`,
          find: 'Exercice 3.4 : écrêteur à diodes',
          page: 23, lvl: 2,
          why: String.raw`Tu sais trouver les seuils de basculement de chaque diode et tracer la tension de sortie d'un écrêteur.` },
        { ref: String.raw`Exercice 3.5 : Exploitation de la caractéristique de deux diodes`,
          find: 'Exercice 3.5 : Exploitation de la caractéristique de deux diodes',
          page: 24, lvl: 2,
          why: String.raw`Tu sais tracer une droite de charge et lire graphiquement un point de fonctionnement, y compris avec deux diodes en parallèle.` },
        { ref: String.raw`Exercice 3.6 : étude de quelques circuits presque simples`,
          find: 'Exercice 3.6 : étude de quelques circuits presque simples',
          page: 28, lvl: 2,
          why: String.raw`Quatre circuits sans corrigé : tu dois choisir seul l'hypothèse sur chaque diode et la vérifier.` },
        { ref: String.raw`Exercice 3.7 : Redresseur simple alternance`,
          find: 'Exercice 3.7 : Redresseur simple alternance',
          page: 28, lvl: 3,
          why: String.raw`Tu sais mêler AOP et diode : régime saturé quand la diode est bloquée, régime linéaire quand elle conduit.` },
      ],
    },
  },
};

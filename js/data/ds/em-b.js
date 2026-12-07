// DS blancs d'électromagnétisme : TD3 (potentiel), TD4 (conducteurs et condensateurs), TD5 (champ magnétique).

// ---------------------------------------------------------------------------
// Petits outils pour dessiner les figures (SVG)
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
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sb = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const circ = (cx, cy, r, c = C, dash = '') =>
  `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
// courant qui sort de la figure / qui entre dans la figure
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => {
  const d = r * 0.7;
  return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c);
};
const path = (pts, c = C, dash = '') =>
  `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join(' ')}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const sample = (fn, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return fn(t); });

// ----- TD3 -----
const figDeuxCharges = svg(520, 240,
  arr(40, 180, 490, 180) + tx(494, 184, it('x')) +
  arr(260, 225, 260, 22) + tx(268, 28, it('y')) +
  ln(190, 180, 260, 58.8, C, '5 4') + ln(330, 180, 260, 58.8, C, '5 4') +
  dot(190, 180, ACC, 5) + dot(330, 180, SUN, 5) + dot(260, 180, C, 2.5) + dot(260, 58.8, C, 3) +
  tx(190, 203, `${it('A')} (−${it('a')}, 0)`, 'middle') + tx(190, 166, `+2${it('q')}`, 'end', ACC) +
  tx(330, 203, `${it('B')} (+${it('a')}, 0)`, 'middle') + tx(338, 166, `−${it('q')}`, 'start', SUN) +
  tx(268, 197, it('O')) + tx(270, 56, it('C')) +
  tx(205, 115, `2${it('a')}`, 'end') + tx(315, 115, `2${it('a')}`, 'start'));

const figAnneau = svg(520, 220,
  arr(50, 120, 480, 120) + tx(484, 124, it('z')) +
  `<ellipse cx="160" cy="120" rx="22" ry="80" stroke="${ACC}" fill="none" stroke-width="1.6"/>` +
  ln(160, 120, 160, 40, C, '5 4') + ln(160, 40, 380, 120, C, '5 4') +
  dot(160, 120, C, 2.5) + dot(380, 120, C, 3) + dot(160, 40, ACC, 3) +
  tx(146, 136, it('O'), 'end') + tx(380, 140, it('M'), 'middle') + tx(166, 34, it('P')) +
  tx(152, 86, it('R'), 'end') + tx(270, 140, it('z'), 'middle') +
  tx(196, 204, `anneau de charge ${it('Q')}`, 'start', ACC) +
  tx(290, 70, it('PM')));

const figCourbesCylindre = (() => {
  // E(r) à gauche, V(r) à droite ; R = 80 px
  const ox = 50, oy = 190, R = 80, Em = 110;
  const e1 = [[ox, oy], [ox + R, oy - Em]];
  const e2 = sample((t) => [ox + R * t, oy - Em / t], 1, 2.7);
  const vx = 350, vy = 120, V0 = 60;
  const v1 = sample((t) => [vx + R * t, vy - V0 * (1 - t * t)], 0, 1, 24);
  const v2 = sample((t) => [vx + R * t, vy + 2 * V0 * Math.log(t)], 1, 2.2, 30);
  return svg(600, 235,
    arr(ox, oy, 290, oy) + tx(294, oy + 4, it('r')) + arr(ox, oy + 5, ox, 30) + tx(ox + 8, 36, it('E')) +
    path(e1, ACC) + path(e2, ACC) + ln(ox + R, oy, ox + R, oy - Em, C, '4 4') + ln(ox, oy - Em, ox + R, oy - Em, C, '4 4') +
    tx(ox + R, oy + 17, it('R'), 'middle') + tx(ox - 4, oy + 17, '0', 'end') +
    tx(ox + R + 8, oy - Em - 6, `${it('ρR')} / 2${it('ε')}${sb('0')}`) +
    tx(ox + 2 * R + 6, oy - 62, `en 1/${it('r')}`) +
    arr(vx, vy, 585, vy) + tx(578, vy - 8, it('r')) + arr(vx, 222, vx, 30) + tx(vx + 8, 36, it('V')) +
    path(v1, SUN) + path(v2, SUN) +
    tx(vx + R + 4, vy - 8, it('R')) + tx(vx - 6, vy + 4, '0', 'end') +
    dot(vx + R, vy, C, 2.5) +
    tx(vx + 10, vy - V0 - 6, `${it('ρR')}² / 4${it('ε')}${sb('0')}`) +
    tx(vx + 2 * R - 8, vy + 60, `en −ln ${it('r')}`, 'end'));
})();

// ----- TD4 -----
const figDeuxSpheres = svg(520, 210,
  circ(130, 105, 63, ACC) + circ(410, 105, 21, SUN) + ln(193, 105, 389, 105) +
  ln(130, 105, 174.5, 60.5, C, '4 4') + ln(410, 105, 424.8, 90.2, C, '4 4') +
  dot(130, 105, C, 2) + dot(410, 105, C, 2) +
  tx(130, 195, `${it('S')}${sb('1')} : ${it('R')}${sb('1')} = 9 cm`, 'middle') +
  tx(410, 195, `${it('S')}${sb('2')} : ${it('R')}${sb('2')} = 3 cm`, 'middle') +
  tx(291, 96, 'fil conducteur long et fin', 'middle') +
  tx(146, 76, `${it('R')}${sb('1')}`, 'end') + tx(432, 82, `${it('R')}${sb('2')}`));

const figTroisSpheres = svg(520, 260,
  circ(170, 130, 40, ACC) + circ(170, 130, 72, SUN) + circ(170, 130, 112, ACC) + dot(170, 130, C, 2.5) +
  tx(162, 146, it('O'), 'end') +
  arr(170, 130, 198.3, 101.7) + tx(190, 124, `${it('R')}${sb('1')}`) +
  arr(170, 130, 106, 97) + tx(128, 100, `${it('R')}${sb('2')}`, 'end') +
  arr(170, 130, 170, 242) + tx(177, 222, `${it('R')}${sb('3')}`) +
  ln(205, 110.5, 330, 60) + tx(336, 64, `sphère (1) : charge +${it('Q')}`, 'start', ACC) +
  ln(242, 130, 330, 130) + tx(336, 134, `sphère (2) : charge −${it('Q')}`, 'start', SUN) +
  ln(266, 188, 330, 200) + tx(336, 204, `sphère (3) : charge +${it('Q')}`, 'start', ACC));

const figCondoPlan = svg(520, 240,
  arr(90, 215, 90, 25) + tx(98, 32, it('z')) +
  `<line x1="160" y1="170" x2="420" y2="170" stroke="${ACC}" fill="none" stroke-width="3.2"/>` +
  `<line x1="160" y1="90" x2="420" y2="90" stroke="${SUN}" fill="none" stroke-width="3.2"/>` +
  ln(84, 170, 96, 170) + ln(84, 90, 96, 90) + tx(78, 174, '0', 'end') + tx(78, 94, it('e'), 'end') +
  arr(220, 160, 220, 102) + arr(290, 160, 290, 102) + arr(360, 160, 360, 102) + tx(298, 135, it('E')) +
  tx(430, 174, `+${it('Q')}, densité +${it('σ')}`, 'start', ACC) + tx(430, 94, `−${it('Q')}, densité −${it('σ')}`, 'start', SUN) +
  ln(290, 176, 290, 205, C, '4 4') + darr(290, 200, 420, 200) + tx(355, 218, it('a'), 'middle') +
  tx(290, 222, 'axe', 'middle'));

const figCoax = svg(520, 230,
  circ(140, 115, 24, ACC) + circ(140, 115, 80, SUN) + circ(140, 115, 52, C, '5 4') + dot(140, 115, C, 2) +
  arr(140, 115, 157, 98) + arr(140, 115, 62.7, 94.3) + arr(140, 115, 140, 167) +
  tx(160, 92, `${it('R')}${sb('1')}`) + tx(88, 92, `${it('R')}${sb('2')}`) + tx(146, 152, it('r')) +
  ln(162, 124, 270, 70) + tx(276, 74, `âme : rayon ${it('R')}${sb('1')}, charge +${it('Q')}`, 'start', ACC) +
  ln(218, 132, 270, 120) + tx(276, 124, `gaine : rayon ${it('R')}${sb('2')}, charge −${it('Q')}`, 'start', SUN) +
  ln(184, 142, 270, 170) + tx(276, 174, `surface de Gauss de rayon ${it('r')}`) +
  tx(140, 222, `vue en coupe, axe (${it('Oz')}) au centre`, 'middle'));

// ----- TD5 -----
const figEpingle = svg(560, 270,
  `<path d="M200 60 A70 70 0 0 0 200 200" stroke="${ACC}" fill="none" stroke-width="1.6"/>` +
  ln(200, 60, 530, 60, ACC) + ln(200, 200, 530, 200, ACC) +
  head(430, 60, Math.PI, ACC) + head(440, 200, 0, ACC) + head(130, 136, Math.PI / 2, ACC) +
  tx(436, 50, it('I'), 'middle', ACC) + tx(436, 222, it('I'), 'middle', ACC) + tx(118, 134, it('I'), 'end', ACC) +
  dot(200, 130, C, 3) + tx(208, 146, it('O')) +
  ln(200, 130, 200, 60, C, '5 4') + tx(192, 100, it('a'), 'end') + dot(200, 60, C, 2.5) + tx(200, 50, it('H'), 'middle') +
  ln(200, 130, 330, 60, C, '5 4') + dot(330, 60, C, 2.5) + tx(330, 50, it('P'), 'middle') +
  `<path d="M200 100 A30 30 0 0 1 226.4 115.8" stroke="${C}" fill="none" stroke-width="1.6"/>` + tx(214, 98, it('α')) +
  tx(540, 50, `${it('y')} = +${it('a')}`, 'end') +
  tx(540, 218, `${it('y')} = −${it('a')}`, 'end') +
  arr(40, 240, 90, 240) + tx(94, 244, it('x')) + arr(40, 240, 40, 190) + tx(46, 194, it('y')) + cOut(40, 240, C, 6) +
  tx(30, 262, `${it('z')} sort de la feuille`));

const figDeuxFils = svg(520, 250,
  arr(50, 160, 480, 160) + tx(484, 164, it('x')) + arr(260, 240, 260, 20) + tx(268, 28, it('y')) +
  ln(170, 160, 260, 75, C, '5 4') + ln(350, 160, 260, 75, C, '5 4') +
  cOut(170, 160, ACC, 9) + cIn(350, 160, SUN, 9) + dot(260, 75, C, 3) + dot(260, 160, C, 2.5) +
  tx(170, 190, `fil 1 : ${it('A')}${sb('1')} (−${it('b')}, 0)`, 'middle', ACC) + tx(170, 208, `courant ${it('I')} sortant`, 'middle', ACC) +
  tx(350, 190, `fil 2 : ${it('A')}${sb('2')} (+${it('b')}, 0)`, 'middle', SUN) + tx(350, 208, `courant ${it('I')} entrant`, 'middle', SUN) +
  tx(268, 72, `${it('M')} (0, ${it('y')})`) + tx(268, 177, it('O')) +
  tx(205, 112, it('r'), 'end') + tx(315, 112, it('r')));

const figLignesDeuxFils = (() => {
  const ox = 260, oy = 150, b = 60;
  let s = arr(ox, 285, ox, 18, C);
  for (const c of [66, 82, 112]) {
    const r = Math.sqrt(c * c - b * b);
    s += circ(ox - c, oy, r, ACC) + head(ox - c - 5, oy - r, Math.PI, ACC);
    s += circ(ox + c, oy, r, SUN) + head(ox + c + 5, oy - r, 0, SUN);
  }
  s += cOut(ox - b, oy, C, 7) + cIn(ox + b, oy, C, 7);
  s += tx(ox - b, oy + 24, 'fil 1', 'middle') + tx(ox + b, oy + 24, 'fil 2', 'middle');
  s += tx(ox + 8, 28, `axe (${it('Oy')})`);
  return svg(520, 300, s);
})();

const figTube = svg(520, 240,
  circ(140, 120, 42) + circ(140, 120, 88) + dot(140, 120, C, 2) +
  [[140, 55], [186, 74], [205, 120], [186, 166], [140, 185], [94, 166], [75, 120], [94, 74]].map((p) => cOut(p[0], p[1], ACC, 6)).join('') +
  arr(140, 120, 169.7, 90.3) + tx(150, 98, `${it('R')}${sb('1')}`, 'end') +
  arr(140, 120, 63.8, 164) + tx(98, 158, `${it('R')}${sb('2')}`) +
  ln(150, 132, 290, 70) + tx(296, 74, `cavité vide (${it('r')} inférieur à ${it('R')}${sb('1')})`) +
  ln(212, 120, 290, 120) + tx(296, 124, `métal : courant ${it('I')} sortant,`, 'start', ACC) + tx(296, 142, `densité ${it('j')} uniforme`, 'start', ACC) +
  tx(140, 232, `vue en coupe, axe (${it('Oz')}) au centre`, 'middle'));

const figCourbeTube = (() => {
  const ox = 60, oy = 185, R1 = 80, R2 = 160, Bm = 120;
  const mid = sample((r) => [ox + r, oy - Bm * (R2 / r) * ((r * r - R1 * R1) / (R2 * R2 - R1 * R1))], R1, R2, 30);
  const ext = sample((r) => [ox + r, oy - (Bm * R2) / r], R2, 420, 30);
  return svg(520, 225,
    arr(ox, oy, 500, oy) + tx(504, oy + 4, it('r')) + arr(ox, oy + 5, ox, 30) + tx(ox + 8, 36, it('B')) +
    path([[ox, oy], [ox + R1, oy]], ACC) + path(mid, ACC) + path(ext, ACC) +
    ln(ox + R2, oy, ox + R2, oy - Bm, C, '4 4') + ln(ox, oy - Bm, ox + R2, oy - Bm, C, '4 4') +
    tx(ox + R1, oy + 17, `${it('R')}${sb('1')}`, 'middle') + tx(ox + R2, oy + 17, `${it('R')}${sb('2')}`, 'middle') + tx(ox - 4, oy + 17, '0', 'end') +
    tx(ox + R2 + 8, oy - Bm - 6, `${it('μ')}${sb('0')}${it('I')} / 2π${it('R')}${sb('2')}`) +
    tx(ox + 30, oy - 10, 'cavité : 0') + tx(ox + 300, oy - 70, `en 1/${it('r')}`));
})();

const figSolenoides = (() => {
  const zy = 140, R1 = 45, R2 = 100;
  let s = arr(25, zy, 575, zy) + tx(579, zy + 4, it('z'));
  for (let x = 70; x <= 520; x += 30) {
    s += cOut(x, zy - R1, ACC, 5) + cIn(x, zy + R1, ACC, 5);
    s += cOut(x, zy - R2, SUN, 5) + cIn(x, zy + R2, SUN, 5);
  }
  // contour ABCD
  s += path([[235, 116], [355, 116], [355, 68], [235, 68], [235, 116]], C, '6 4');
  s += head(300, 116, 0, C) + head(290, 68, Math.PI, C);
  s += tx(229, 120, it('A'), 'end') + tx(361, 120, it('B')) + tx(361, 66, it('C')) + tx(229, 66, it('D'), 'end');
  s += tx(295, 133, it('L'), 'middle');
  s += tx(545, zy - R1 + 4, `${it('S')}${sb('1')}`, 'start', ACC) + tx(545, zy - R2 + 4, `${it('S')}${sb('2')}`, 'start', SUN);
  s += darr(48, zy, 48, zy + R1) + tx(42, zy + 28, `${it('R')}${sb('1')}`, 'end');
  s += tx(300, 272, 'coupe par un plan contenant l\'axe : point = courant sortant, croix = courant entrant', 'middle');
  return svg(600, 280, s);
})();

export default {
  // =========================================================================
  'em-td3': {
    chapter: 'em-3',
    td: 'TD3',
    title: String.raw`Potentiel et énergie électrostatiques`,
    intro: String.raw`Ce sujet vérifie que tu sais passer du champ au potentiel (circulation, gradient, continuité, choix de la référence) et utiliser le potentiel pour calculer un travail ou une énergie. Les quatre exercices sont indépendants.`,
    calc: false,
    exos: [
      {
        t: String.raw`Deux charges ponctuelles : potentiel, travail, énergie`,
        from: String.raw`dans l'esprit du TD3, exercice 1, et du cours sur l'énergie potentielle`,
        enonce: [
          { p: String.raw`Dans le vide, une charge $q_A = +2q$ est fixée au point $A(-a, 0)$ et une charge $q_B = -q$ au point $B(+a, 0)$ du plan $(Oxy)$, avec $q \gt 0$. On note $O$ le milieu de $[AB]$ et $C$ le point de l'axe $(Oy)$, d'ordonnée positive, tel que $AC = BC = 2a$. Le potentiel est pris nul à l'infini.` },
          { svg: figDeuxCharges, cap: String.raw`Les deux charges et les points $O$ et $C$.` },
          { p: String.raw`Données : $q = 2\ \mathrm{nC}$, $a = 3\ \mathrm{cm}$, $K = \dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI.` },
        ],
        q: [
          { q: String.raw`Exprime le potentiel $V(M)$ en un point $M$ quelconque en fonction de $r_A = AM$ et $r_B = BM$. Calcule ensuite $V(O)$ et $V(C)$ : expression littérale, puis valeur.`, pts: 1,
            corr: [
              { p: String.raw`Le potentiel est additif : $V(M)$ est la somme des potentiels créés par chaque charge, chacun nul à l'infini.` },
              { f: String.raw`V(M) = K\left(\frac{2q}{r_A} - \frac{q}{r_B}\right)` },
              { p: String.raw`En $O$ : $r_A = r_B = a$.` },
              { f: String.raw`V(O) = \frac{Kq}{a} = \frac{9\cdot 10^{9}\times 2\cdot 10^{-9}}{3\cdot 10^{-2}} = 600\ \mathrm{V}` },
              { p: String.raw`En $C$ : $r_A = r_B = 2a$.` },
              { f: String.raw`V(C) = \frac{Kq}{2a} = 300\ \mathrm{V}` },
              { warn: String.raw`Le potentiel est un scalaire : tu additionnes des nombres avec leur signe, sans aucune projection. Projeter comme pour un champ est l'erreur classique.` },
            ],
            crit: String.raw`Expression de $V(M)$ avec les signes (0,5) ; $V(O) = 600\ \mathrm{V}$ (0,25) ; $V(C) = 300\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Trouve les points de l'axe $(Ox)$ où le potentiel est nul. Le champ électrostatique est-il nul en ces points ?`, pts: 1,
            corr: [
              { p: String.raw`$V = 0$ équivaut à $\dfrac{2q}{r_A} = \dfrac{q}{r_B}$, soit $r_A = 2\,r_B$. Sur l'axe, $r_A = |x + a|$ et $r_B = |x - a|$. On traite chaque zone.` },
              { list: [
                String.raw`Entre $A$ et $B$ ($-a \lt x \lt a$) : $x + a = 2(a - x)$, donc $x = \dfrac{a}{3}$.`,
                String.raw`À droite de $B$ ($x \gt a$) : $x + a = 2(x - a)$, donc $x = 3a$.`,
                String.raw`À gauche de $A$ ($x \lt -a$) : $-x - a = 2(a - x)$ donne $x = 3a$, qui n'est pas dans la zone. Aucune solution.`,
              ] },
              { f: String.raw`x = \frac{a}{3} = 1\ \mathrm{cm} \qquad\text{et}\qquad x = 3a = 9\ \mathrm{cm}` },
              { p: String.raw`Le champ n'y est pas nul. En $x = \frac{a}{3}$, la charge positive (à gauche) repousse et la charge négative (à droite) attire : les deux champs sont dans le sens de $+\vec u_x$ et s'ajoutent. En $x = 3a$ : $E_x = K\left(\dfrac{2q}{(4a)^2} - \dfrac{q}{(2a)^2}\right) = -\dfrac{Kq}{8a^2}$, non nul.` },
              { warn: String.raw`$V = 0$ en un point ne dit rien sur $\vec E$ en ce point : le champ dépend de la variation de $V$, pas de sa valeur.` },
            ],
            crit: String.raw`Condition $r_A = 2r_B$ (0,25) ; les deux points (0,25 chacun) ; champ non nul avec une justification (0,25).` },
          { q: String.raw`On déplace une charge $q_0 = 5\ \mathrm{nC}$ du point $C$ au point $O$. Calcule le travail $W_{CO}$ de la force électrostatique exercée par $q_A$ et $q_B$ sur $q_0$. Dépend-il du chemin suivi ? Quel travail l'opérateur doit-il fournir si la charge est immobile au départ et à l'arrivée ?`, pts: 1,
            corr: [
              { f: String.raw`W_{CO} = q_0\,(V_C - V_O) = 5\cdot 10^{-9}\times(300 - 600) = -1{,}5\cdot 10^{-6}\ \mathrm{J}` },
              { p: String.raw`La force de Coulomb est conservative : ce travail ne dépend que des points de départ et d'arrivée, pas du chemin.` },
              { p: String.raw`Il est négatif : la force électrostatique s'oppose au déplacement (la charge positive $q_0$ remonte les potentiels). Théorème de l'énergie cinétique : $\Delta E_C = 0 = W_{CO} + W_{\text{op}}$, donc l'opérateur fournit $W_{\text{op}} = -W_{CO} = +1{,}5\ \mathrm{\mu J}$.` },
              { warn: String.raw`L'ordre compte : $W_{AB} = q\,(V_A - V_B)$, potentiel de départ moins potentiel d'arrivée.` },
            ],
            crit: String.raw`Formule $W = q_0(V_C - V_O)$ (0,5) ; valeur et signe (0,25) ; indépendance du chemin et travail de l'opérateur (0,25).` },
          { q: String.raw`Calcule l'énergie potentielle d'interaction $E_P$ du système formé par $q_A$ et $q_B$ seules. Interprète son signe.`, pts: 1,
            corr: [
              { p: String.raw`Les deux charges sont distantes de $AB = 2a$.` },
              { f: String.raw`E_P = \frac{K\,q_A\,q_B}{AB} = \frac{K\,(2q)(-q)}{2a} = -\frac{Kq^2}{a} = -\frac{Kq}{a}\times q = -600\times 2\cdot 10^{-9} = -1{,}2\cdot 10^{-6}\ \mathrm{J}` },
              { p: String.raw`$E_P$ est négative : les charges, de signes opposés, s'attirent. Il faut fournir $1{,}2\ \mathrm{\mu J}$ pour les séparer jusqu'à l'infini, où $E_P = 0$.` },
            ],
            crit: String.raw`Formule avec $AB = 2a$ (0,5) ; valeur $-1{,}2\ \mathrm{\mu J}$ (0,25) ; interprétation du signe (0,25).` },
        ],
      },
      {
        t: String.raw`Champ et potentiel reliés par le gradient`,
        from: String.raw`dans l'esprit du TD3, exercices 3 et 6`,
        enonce: [
          { p: String.raw`Les trois parties sont indépendantes. On rappelle que $\vec E = -\overrightarrow{\mathrm{grad}}\,V$ et qu'en coordonnées cylindriques $(r, \theta, z)$ :` },
          { f: String.raw`\overrightarrow{\mathrm{grad}}\,V = \frac{\partial V}{\partial r}\,\vec u_r + \frac{1}{r}\,\frac{\partial V}{\partial \theta}\,\vec u_\theta + \frac{\partial V}{\partial z}\,\vec u_z` },
          { list: [
            String.raw`Partie A. Dans une région de l'espace règne le champ $\vec E_1 = k\,y\,\vec u_x + k\,(x + z)\,\vec u_y + k\,y\,\vec u_z$, où $k$ est une constante positive.`,
            String.raw`Partie B. En coordonnées cylindriques, on donne pour $r \gt 0$ le champ $\vec E_2 = \dfrac{A\cos\theta}{r^2}\,\vec u_r + \dfrac{A\sin\theta}{r^2}\,\vec u_\theta$, où $A$ est une constante positive.`,
            String.raw`Partie C. Un anneau de centre $O$, d'axe $(Oz)$ et de rayon $R$ porte la charge $Q$ répartie uniformément. $M$ est un point de l'axe, de cote $z$. On prend $V = 0$ à l'infini.`,
          ] },
          { svg: figAnneau, cap: String.raw`Partie C : anneau chargé et point $M$ de son axe.` },
        ],
        q: [
          { q: String.raw`Partie A. Donne l'unité de $k$, puis détermine le potentiel $V_1(x, y, z)$ sachant que $V_1(0, 0, 0) = V_0$.`, pts: 1.5,
            corr: [
              { p: String.raw`$E$ est en $\mathrm{V\cdot m^{-1}}$ et $x$, $y$, $z$ en mètres : $k$ est en $\mathrm{V\cdot m^{-2}}$.` },
              { p: String.raw`$\vec E_1 = -\overrightarrow{\mathrm{grad}}\,V_1$ donne trois équations :` },
              { f: String.raw`\frac{\partial V_1}{\partial x} = -k\,y \qquad \frac{\partial V_1}{\partial y} = -k\,(x + z) \qquad \frac{\partial V_1}{\partial z} = -k\,y` },
              { p: String.raw`On intègre la première par rapport à $x$ : $V_1 = -k\,x\,y + g(y, z)$.` },
              { p: String.raw`On dérive par rapport à $y$ : $-k\,x + \dfrac{\partial g}{\partial y} = -k\,(x + z)$, donc $\dfrac{\partial g}{\partial y} = -k\,z$ et $g = -k\,y\,z + h(z)$.` },
              { p: String.raw`On dérive par rapport à $z$ : $-k\,y + h'(z) = -k\,y$, donc $h$ est une constante. La condition $V_1(0,0,0) = V_0$ donne $h = V_0$.` },
              { f: String.raw`V_1(x, y, z) = V_0 - k\,y\,(x + z)` },
              { p: String.raw`Vérification : en dérivant ce résultat et en changeant le signe, on retrouve bien les trois composantes de $\vec E_1$.` },
              { warn: String.raw`Quand tu intègres par rapport à $x$, la « constante » est une fonction de $y$ et $z$. L'oublier fait perdre le terme $-k\,y\,z$.` },
            ],
            crit: String.raw`Unité de $k$ (0,25) ; les trois équations avec le signe moins (0,5) ; intégration avec une fonction $g(y, z)$ (0,5) ; résultat avec $V_0$ (0,25).` },
          { q: String.raw`Partie B. Détermine le potentiel $V_2(r, \theta)$, pris nul quand $r$ tend vers l'infini.`, pts: 1.5,
            corr: [
              { p: String.raw`On identifie les composantes de $\vec E_2 = -\overrightarrow{\mathrm{grad}}\,V_2$ :` },
              { f: String.raw`\frac{\partial V_2}{\partial r} = -\frac{A\cos\theta}{r^2} \qquad \frac{1}{r}\,\frac{\partial V_2}{\partial \theta} = -\frac{A\sin\theta}{r^2} \qquad \frac{\partial V_2}{\partial z} = 0` },
              { p: String.raw`On intègre la première par rapport à $r$ : $V_2 = \dfrac{A\cos\theta}{r} + g(\theta)$.` },
              { p: String.raw`On calcule $\dfrac{1}{r}\dfrac{\partial V_2}{\partial \theta} = -\dfrac{A\sin\theta}{r^2} + \dfrac{g'(\theta)}{r}$. La comparaison avec la deuxième équation impose $g'(\theta) = 0$ : $g$ est une constante, nulle puisque $V_2$ tend vers $0$ à l'infini.` },
              { f: String.raw`V_2(r, \theta) = \frac{A\cos\theta}{r}` },
              { warn: String.raw`N'oublie pas le facteur $\frac{1}{r}$ devant $\frac{\partial}{\partial\theta}$ : sans lui, la deuxième équation paraît incompatible avec la première.` },
            ],
            crit: String.raw`Les deux équations, facteur $\frac{1}{r}$ compris (0,5) ; intégration en $r$ avec $g(\theta)$ (0,5) ; $g$ constante puis nulle, résultat (0,5).` },
          { q: String.raw`Partie C. Par un calcul direct (sans passer par le champ), établis le potentiel $V(z)$ créé par l'anneau au point $M$.`, pts: 1,
            corr: [
              { p: String.raw`Chaque élément de charge $dq$ de l'anneau, placé en $P$, est à la même distance de $M$ : $PM = \sqrt{R^2 + z^2}$.` },
              { f: String.raw`V(M) = \int \frac{dq}{4\pi\varepsilon_0\,PM} = \frac{1}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}\int dq = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}` },
              { p: String.raw`C'est une somme de scalaires : aucune projection. Avec $\lambda = \dfrac{Q}{2\pi R}$ et $dq = \lambda\,R\,d\theta$, on obtient le même résultat.` },
            ],
            crit: String.raw`Formule intégrale du potentiel (0,25) ; distance $PM$ constante (0,5) ; résultat (0,25).` },
          { q: String.raw`Partie C. Déduis-en le champ $\vec E(M)$ sur l'axe. Que valent $\vec E$ et $V$ au centre $O$ ? Commente.`, pts: 1,
            corr: [
              { p: String.raw`Tout plan contenant l'axe $(Oz)$ est un plan de symétrie des charges : sur l'axe, $\vec E$ est porté par $\vec u_z$ et $E_z = -\dfrac{dV}{dz}$.` },
              { f: String.raw`\vec E(M) = \frac{Q\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}\,\vec u_z` },
              { p: String.raw`Au centre : $\vec E(O) = \vec 0$ alors que $V(O) = \dfrac{Q}{4\pi\varepsilon_0 R}$ n'est pas nul. Le champ s'annule là où $V$ est extrémal sur l'axe, pas là où $V$ est nul.` },
              { warn: String.raw`Sur l'axe tu ne connais $V$ qu'en fonction de $z$ : tu n'obtiens que $E_z$. Cela suffit ici parce que les symétries annulent les autres composantes sur l'axe.` },
            ],
            crit: String.raw`Direction par symétrie et $E_z = -\frac{dV}{dz}$ (0,25) ; dérivée correcte (0,5) ; $\vec E(O) = \vec 0$ avec $V(O)$ non nul (0,25).` },
        ],
      },
      {
        t: String.raw`Cylindre infini chargé en volume`,
        from: String.raw`dans l'esprit du TD3, exercices 2, 4 et 5`,
        enonce: [
          { p: String.raw`Un cylindre de longueur infinie, d'axe $(Oz)$ et de rayon $R$, porte une densité volumique de charge uniforme $\rho \gt 0$. On repère un point $M$ par ses coordonnées cylindriques $(r, \theta, z)$.` },
        ],
        q: [
          { q: String.raw`Par les symétries et les invariances de la distribution, précise la direction du champ $\vec E(M)$ et les variables dont il dépend.`, pts: 1,
            corr: [
              { list: [
                String.raw`Le plan contenant l'axe $(Oz)$ et $M$ est un plan de symétrie des charges.`,
                String.raw`Le plan perpendiculaire à l'axe passant par $M$ est aussi un plan de symétrie (cylindre infini).`,
                String.raw`$\vec E(M)$ appartient à ces deux plans, donc à leur intersection : la droite radiale passant par $M$. $\vec E$ est porté par $\vec u_r$.`,
                String.raw`Invariance par translation le long de $(Oz)$ et par rotation autour de $(Oz)$ : $E$ ne dépend ni de $z$ ni de $\theta$.`,
              ] },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
            ],
            crit: String.raw`Deux plans de symétrie passant par $M$ (0,5) ; invariances en $z$ et $\theta$ (0,25) ; conclusion $\vec E = E(r)\,\vec u_r$ (0,25).` },
          { q: String.raw`Par le théorème de Gauss, calcule $E(r)$ pour $r \lt R$ puis pour $r \gt R$.`, pts: 2,
            corr: [
              { p: String.raw`Surface de Gauss : cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$, fermé par deux disques. Sur les disques, $\vec E$ est perpendiculaire à la normale : flux nul. Sur la surface latérale, $\vec E$ est parallèle à la normale et de norme constante.` },
              { f: String.raw`\Phi = E(r)\times 2\pi r\,h = \frac{Q_{\text{int}}}{\varepsilon_0}` },
              { p: String.raw`Pour $r \lt R$ : $Q_{\text{int}} = \rho\,\pi r^2 h$. Pour $r \gt R$ : la charge s'arrête en $R$, donc $Q_{\text{int}} = \rho\,\pi R^2 h$.` },
              { f: String.raw`E(r \lt R) = \frac{\rho\,r}{2\varepsilon_0} \qquad\qquad E(r \gt R) = \frac{\rho\,R^2}{2\varepsilon_0\,r}` },
              { p: String.raw`Les deux expressions donnent $\dfrac{\rho R}{2\varepsilon_0}$ en $r = R$ : le champ est continu, comme toujours pour une distribution volumique.` },
              { warn: String.raw`Pour $r \gt R$, n'écris pas $Q_{\text{int}} = \rho\,\pi r^2 h$ : il n'y a plus de charge au-delà de $R$.` },
            ],
            crit: String.raw`Surface de Gauss et flux $E\,2\pi r h$ (0,5) ; charge intérieure dans chaque zone (0,5) ; les deux expressions de $E$ (0,5 chacune).` },
          { q: String.raw`Peut-on choisir ici $V = 0$ à l'infini ? Justifie en une phrase.`, pts: 0.5,
            corr: [
              { p: String.raw`Non. À l'extérieur, $E$ varie en $\frac{1}{r}$, donc $V$ varie en $-\ln r$ et tend vers $-\infty$ quand $r$ tend vers l'infini : aucune constante ne peut l'annuler à l'infini. La distribution elle-même s'étend jusqu'à l'infini. On fixe donc la référence à distance finie.` },
            ],
            crit: String.raw`Réponse non (0,25) ; argument du logarithme qui diverge ou de la distribution infinie (0,25).` },
          { q: String.raw`On prend l'origine des potentiels sur la surface du cylindre : $V(R) = 0$. Détermine $V(r)$ pour $r \ge R$, puis pour $r \le R$.`, pts: 1.5,
            corr: [
              { p: String.raw`On part de $dV = -\vec E\cdot d\vec l = -E(r)\,dr$ et on intègre depuis $R$, où $V = 0$.` },
              { f: String.raw`r \ge R :\quad V(r) = -\int_R^r \frac{\rho R^2}{2\varepsilon_0\,r'}\,dr' = -\frac{\rho R^2}{2\varepsilon_0}\,\ln\frac{r}{R}` },
              { f: String.raw`r \le R :\quad V(r) = -\int_R^r \frac{\rho\,r'}{2\varepsilon_0}\,dr' = \frac{\rho\,(R^2 - r^2)}{4\varepsilon_0}` },
              { p: String.raw`Vérifications : les deux expressions s'annulent en $r = R$ ($V$ continu), et $-\dfrac{dV}{dr}$ redonne bien $E(r)$ dans chaque zone.` },
            ],
            crit: String.raw`Relation $dV = -E\,dr$ (0,25) ; expression extérieure (0,5) ; expression intérieure (0,5) ; continuité ou vérification par dérivation (0,25).` },
          { q: String.raw`Trace l'allure de $E(r)$ et de $V(r)$. Où le potentiel est-il maximal, et que vaut-il en ce point ?`, pts: 0.5,
            corr: [
              { svg: figCourbesCylindre, cap: String.raw`À gauche $E(r)$ : linéaire puis en $\frac{1}{r}$. À droite $V(r)$ : parabole puis logarithme, nul en $r = R$.` },
              { p: String.raw`$E$ est positif partout : le champ est dirigé vers les $r$ croissants, donc $V$ décroît quand on s'éloigne de l'axe. Le potentiel est maximal sur l'axe : $V(0) = \dfrac{\rho R^2}{4\varepsilon_0}$. Il est négatif à l'extérieur.` },
            ],
            crit: String.raw`Allures correctes et continues en $R$ (0,25) ; maximum sur l'axe, $V(0) = \frac{\rho R^2}{4\varepsilon_0}$ (0,25).` },
        ],
      },
      {
        t: String.raw`Modèle d'atome : noyau ponctuel et nuage électronique`,
        from: String.raw`d'après l'annale du TD3, exercice 7 (DS 2009-2010), avec une autre densité`,
        enonce: [
          { p: String.raw`On modélise un atome d'hydrogène par un noyau ponctuel de charge $+e$ placé en $O$, entouré d'un nuage électronique de charge totale $-e$, réparti dans la boule de centre $O$ et de rayon $R$ avec la densité volumique :` },
          { f: String.raw`\rho(r) = \rho_0\left(1 - \frac{r^2}{R^2}\right)\ \text{pour } r \le R \qquad\qquad \rho(r) = 0\ \text{pour } r \gt R` },
          { p: String.raw`$\rho_0$ est une constante. On travaille en coordonnées sphériques de centre $O$ et on prend $V = 0$ à l'infini.` },
        ],
        q: [
          { q: String.raw`On note $Q(r)$ la charge du nuage contenue dans la sphère de centre $O$ et de rayon $r$. Montre que, pour $r \le R$ : $Q(r) = \dfrac{4}{3}\pi\rho_0\,r^3\left(1 - \dfrac{3r^2}{5R^2}\right)$.`, pts: 1.5,
            corr: [
              { p: String.raw`La densité dépend de $r$ : on découpe la boule en coquilles sphériques de rayon $r'$ et d'épaisseur $dr'$, de volume $d\tau = 4\pi r'^2\,dr'$.` },
              { f: String.raw`Q(r) = \int_0^r \rho(r')\,4\pi r'^2\,dr' = 4\pi\rho_0\int_0^r\left(r'^2 - \frac{r'^4}{R^2}\right)dr' = 4\pi\rho_0\left(\frac{r^3}{3} - \frac{r^5}{5R^2}\right)` },
              { p: String.raw`En mettant $\dfrac{4}{3}\pi\rho_0 r^3$ en facteur, on obtient l'expression demandée.` },
              { warn: String.raw`$Q(r)$ n'est pas $\rho(r)\times\frac{4}{3}\pi r^3$ : ce produit n'est valable que si la densité est uniforme.` },
            ],
            crit: String.raw`Élément de volume $4\pi r'^2\,dr'$ (0,5) ; intégrale posée avec les bonnes bornes (0,5) ; calcul et mise en forme (0,5).` },
          { q: String.raw`Que vaut $Q(r)$ pour $r \ge R$ ? Déduis-en que $\rho_0 = -\dfrac{15\,e}{8\pi R^3}$.`, pts: 0.5,
            corr: [
              { p: String.raw`Pour $r \ge R$, la sphère contient tout le nuage : $Q(r) = Q(R) = -e$.` },
              { f: String.raw`Q(R) = \frac{4}{3}\pi\rho_0 R^3\left(1 - \frac{3}{5}\right) = \frac{8\pi\rho_0 R^3}{15} = -e \quad\Longrightarrow\quad \rho_0 = -\frac{15\,e}{8\pi R^3}` },
            ],
            crit: String.raw`$Q(r \ge R) = Q(R) = -e$ (0,25) ; valeur de $\rho_0$ (0,25).` },
          { q: String.raw`Détermine le champ $\vec E_2(M)$ créé par le nuage seul, pour $r \lt R$ puis pour $r \gt R$ : direction et dépendances justifiées brièvement, puis théorème de Gauss. Garde $\rho_0$ dans l'expression intérieure.`, pts: 1.5,
            corr: [
              { p: String.raw`Tout plan contenant $O$ et $M$ est un plan de symétrie : le champ est radial. La distribution est invariante par toute rotation autour de $O$ : $\vec E_2 = E_2(r)\,\vec u_r$.` },
              { p: String.raw`Surface de Gauss : sphère de centre $O$ et de rayon $r$. Le flux vaut $4\pi r^2\,E_2(r) = \dfrac{Q_{\text{int}}}{\varepsilon_0}$.` },
              { f: String.raw`r \lt R :\quad \vec E_2 = \frac{Q(r)}{4\pi\varepsilon_0 r^2}\,\vec u_r = \frac{\rho_0}{\varepsilon_0}\left(\frac{r}{3} - \frac{r^3}{5R^2}\right)\vec u_r` },
              { f: String.raw`r \gt R :\quad \vec E_2 = -\frac{e}{4\pi\varepsilon_0 r^2}\,\vec u_r` },
              { p: String.raw`Comme $\rho_0$ est négatif, le champ du nuage est partout dirigé vers $O$.` },
            ],
            crit: String.raw`Direction et dépendance (0,25) ; flux $4\pi r^2 E_2$ (0,25) ; expression intérieure (0,5) ; expression extérieure (0,5).` },
          { q: String.raw`On superpose le noyau et le nuage. Donne le champ total $\vec E(M)$ pour $r \gt R$, puis montre que pour $r \lt R$ : $\vec E = \dfrac{e}{4\pi\varepsilon_0}\left(\dfrac{1}{r^2} - \dfrac{5r}{2R^3} + \dfrac{3r^3}{2R^5}\right)\vec u_r$.`, pts: 1,
            corr: [
              { p: String.raw`Principe de superposition : $\vec E = \vec E_1 + \vec E_2$, avec le champ du noyau $\vec E_1 = \dfrac{e}{4\pi\varepsilon_0 r^2}\,\vec u_r$.` },
              { p: String.raw`Pour $r \gt R$ : $\vec E = \vec 0$. L'atome est neutre, la charge intérieure totale est nulle.` },
              { p: String.raw`Pour $r \lt R$, on remplace $\rho_0$ : $\dfrac{\rho_0}{\varepsilon_0} = -\dfrac{e}{4\pi\varepsilon_0}\times\dfrac{15}{2R^3}$, et $\dfrac{15}{2R^3}\left(\dfrac{r}{3} - \dfrac{r^3}{5R^2}\right) = \dfrac{5r}{2R^3} - \dfrac{3r^3}{2R^5}$.` },
              { f: String.raw`\vec E(r \lt R) = \frac{e}{4\pi\varepsilon_0}\left(\frac{1}{r^2} - \frac{5r}{2R^3} + \frac{3r^3}{2R^5}\right)\vec u_r` },
              { p: String.raw`Contrôle : en $r = R$, la parenthèse vaut $\dfrac{1}{R^2}\left(1 - \dfrac{5}{2} + \dfrac{3}{2}\right) = 0$. Le champ se raccorde bien au champ nul extérieur.` },
            ],
            crit: String.raw`Champ du noyau et principe de superposition (0,25) ; champ nul à l'extérieur (0,25) ; remplacement de $\rho_0$ et expression intérieure (0,5).` },
          { q: String.raw`Détermine le potentiel total $V(r)$ pour $r \ge R$, puis pour $r \lt R$.`, pts: 1,
            corr: [
              { p: String.raw`Pour $r \ge R$ : le champ est nul, donc $V$ est constant. Comme $V$ est nul à l'infini, $V = 0$ pour tout $r \ge R$.` },
              { p: String.raw`Pour $r \lt R$ : $dV = -E\,dr$ et $V(R) = 0$ par continuité, donc $V(r) = \displaystyle\int_r^R E(r')\,dr'$.` },
              { f: String.raw`V(r) = \frac{e}{4\pi\varepsilon_0}\left[\left(\frac{1}{r} - \frac{1}{R}\right) - \frac{5\,(R^2 - r^2)}{4R^3} + \frac{3\,(R^4 - r^4)}{8R^5}\right]` },
              { f: String.raw`V(r \lt R) = \frac{e}{4\pi\varepsilon_0}\left(\frac{1}{r} - \frac{15}{8R} + \frac{5r^2}{4R^3} - \frac{3r^4}{8R^5}\right)` },
              { p: String.raw`Contrôle : en $r = R$, $1 - \dfrac{15}{8} + \dfrac{10}{8} - \dfrac{3}{8} = 0$. Près du noyau, le terme $\dfrac{e}{4\pi\varepsilon_0 r}$ domine : on retrouve le potentiel de la charge ponctuelle.` },
              { warn: String.raw`Champ nul à l'extérieur ne suffit pas pour dire $V = 0$ : c'est la référence à l'infini qui fixe la constante à zéro. Ensuite, c'est la continuité en $R$ qui fixe la constante intérieure.` },
            ],
            crit: String.raw`$V = 0$ pour $r \ge R$, justifié (0,25) ; intégrale de $E$ entre $r$ et $R$ (0,25) ; primitives correctes (0,25) ; expression finale, nulle en $R$ (0,25).` },
        ],
      },
    ],
    cles: {
      doc: 'em-td3',
      items: [
        { ref: String.raw`Exercice 2 : potentiel d'un fil infini`, find: 'Exercice 2: Calcul du potentiel', page: 1, lvl: 1,
          why: String.raw`Tu sais enchaîner symétries, champ puis $dV = -E\,dr$ avec une référence imposée $V(R_0) = V_0$, et tu sais pourquoi on ne prend pas $V = 0$ à l'infini.` },
        { ref: String.raw`Exercice 3 : calculs de potentiels`, find: 'Exercice 3: Calculs de potentiels', page: 1, lvl: 1,
          why: String.raw`Tu sais remonter du champ au potentiel par le gradient, en cartésien puis en sphérique, jusqu'au dipôle.` },
        { ref: String.raw`Exercice 4 : sphères chargées en surface et en volume`, find: 'Exercice 4: Champs et potentiels', page: 2, lvl: 2,
          why: String.raw`Tu sais calculer $E$ par Gauss dans chaque zone, intégrer pour obtenir $V$, raccorder par continuité et tracer les courbes.` },
        { ref: String.raw`Exercice 7 : annale, modélisation électrique d'un atome`, find: 'Exercice 7: ANNALE', page: 3, lvl: 2,
          why: String.raw`Tu sais traiter une densité non uniforme (charge $Q(r)$ par intégration), puis superposer deux distributions : c'est le format du partiel.` },
        { ref: String.raw`Exercice 6 : fil de longueur finie (DM)`, find: 'Exercice 6 : Champ et potentiel', page: 2, lvl: 3,
          why: String.raw`Tu sais calculer un potentiel par intégration directe sur les charges, puis en déduire le champ par le gradient.` },
      ],
    },
  },

  // =========================================================================
  'em-td4': {
    chapter: 'em-4',
    td: 'TD4',
    title: String.raw`Conducteurs en équilibre et condensateurs`,
    intro: String.raw`Ce sujet vérifie que tu connais les propriétés d'un conducteur en équilibre et que tu sais mener un calcul de capacité de bout en bout (champ, différence de potentiel, capacité, énergie) dans les trois géométries du TD. Les quatre exercices sont indépendants.`,
    calc: false,
    exos: [
      {
        t: String.raw`Sphère conductrice et partage de charge`,
        from: String.raw`dans l'esprit du TD4, exercice 1`,
        enonce: [
          { p: String.raw`Une sphère conductrice $S_1$ de rayon $R_1 = 9\ \mathrm{cm}$, seule dans le vide et en équilibre électrostatique, porte la charge $Q_0 = 3\ \mathrm{nC}$. Le potentiel est pris nul à l'infini. On donne $K = \dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI.` },
          { p: String.raw`On la relie ensuite par un fil conducteur long et fin à une sphère conductrice $S_2$ de rayon $R_2 = 3\ \mathrm{cm}$, initialement neutre. Les sphères sont assez éloignées pour ne pas s'influencer et on néglige la charge portée par le fil.` },
          { svg: figDeuxSpheres, cap: String.raw`Les deux sphères après le branchement.` },
        ],
        q: [
          { q: String.raw`Rappelle les propriétés d'un conducteur en équilibre électrostatique : champ et potentiel à l'intérieur, localisation des charges, champ au voisinage immédiat de la surface.`, pts: 1,
            corr: [
              { list: [
                String.raw`À l'équilibre, il n'y a pas de courant : $\vec j = \vec 0$, donc $\vec E_{\text{int}} = \vec 0$.`,
                String.raw`Le potentiel est le même en tout point : le conducteur est un volume équipotentiel.`,
                String.raw`$\rho_{\text{int}} = 0$ : la charge se répartit en surface, avec une densité $\sigma$.`,
                String.raw`Juste à l'extérieur, le champ est normal à la surface : $\vec E_{\text{ext}} = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$ (théorème de Coulomb).`,
              ] },
              { warn: String.raw`Près d'un conducteur c'est $\frac{\sigma}{\varepsilon_0}$, et non $\frac{\sigma}{2\varepsilon_0}$ qui est le champ d'un plan chargé seul.` },
            ],
            crit: String.raw`Champ intérieur nul (0,25) ; potentiel uniforme (0,25) ; charge en surface (0,25) ; théorème de Coulomb (0,25).` },
          { q: String.raw`Avant le branchement : exprime le potentiel $V_1$ de $S_1$ et sa capacité $C_1$, puis calcule leurs valeurs.`, pts: 1,
            corr: [
              { p: String.raw`Par symétrie, la charge se répartit uniformément sur la surface. À l'extérieur, la sphère crée le même champ et le même potentiel qu'une charge ponctuelle $Q_0$ placée au centre : $V(r) = \dfrac{KQ_0}{r}$. Le potentiel étant continu, $V_1 = V(R_1)$.` },
              { f: String.raw`V_1 = \frac{Q_0}{4\pi\varepsilon_0 R_1} = \frac{9\cdot 10^{9}\times 3\cdot 10^{-9}}{9\cdot 10^{-2}} = 300\ \mathrm{V}` },
              { f: String.raw`C_1 = \frac{Q_0}{V_1} = 4\pi\varepsilon_0 R_1 = \frac{R_1}{K} = \frac{9\cdot 10^{-2}}{9\cdot 10^{9}} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
            ],
            crit: String.raw`$V_1$ littéral (0,25) et $300\ \mathrm{V}$ (0,25) ; $C_1 = 4\pi\varepsilon_0 R_1$ (0,25) et $10\ \mathrm{pF}$ (0,25).` },
          { q: String.raw`Après le branchement, à l'équilibre : écris les deux relations qui lient les charges finales $Q_1$ et $Q_2$, puis calcule $Q_1$, $Q_2$ et le potentiel commun $V$.`, pts: 1.5,
            corr: [
              { p: String.raw`Reliées par un fil, les deux sphères forment un seul conducteur : elles sont au même potentiel. L'ensemble est isolé : la charge totale se conserve.` },
              { f: String.raw`\frac{KQ_1}{R_1} = \frac{KQ_2}{R_2} \qquad\text{et}\qquad Q_1 + Q_2 = Q_0` },
              { f: String.raw`Q_1 = Q_0\,\frac{R_1}{R_1 + R_2} = \frac{3}{4}\,Q_0 = 2{,}25\ \mathrm{nC} \qquad Q_2 = Q_0\,\frac{R_2}{R_1 + R_2} = \frac{1}{4}\,Q_0 = 0{,}75\ \mathrm{nC}` },
              { f: String.raw`V = \frac{KQ_0}{R_1 + R_2} = \frac{27}{0{,}12} = 225\ \mathrm{V}` },
              { p: String.raw`Au passage, la capacité de l'ensemble est $C = \dfrac{Q_0}{V} = 4\pi\varepsilon_0\,(R_1 + R_2)$.` },
              { warn: String.raw`Ce ne sont pas les charges qui s'égalisent, ce sont les potentiels. La grande sphère garde la plus grande charge.` },
            ],
            crit: String.raw`Égalité des potentiels (0,5) ; conservation de la charge (0,25) ; $Q_1$ et $Q_2$ (0,5) ; $V = 225\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Compare les densités surfaciques $\sigma_1$ et $\sigma_2$, puis calcule le champ au voisinage immédiat de chaque sphère. Quel effet retrouves-tu ?`, pts: 1,
            corr: [
              { p: String.raw`Pour une sphère, $Q = 4\pi R^2\sigma$, donc $V = \dfrac{Q}{4\pi\varepsilon_0 R} = \dfrac{\sigma R}{\varepsilon_0}$. Les potentiels sont égaux :` },
              { f: String.raw`\sigma_1 R_1 = \sigma_2 R_2 \quad\Longrightarrow\quad \frac{\sigma_2}{\sigma_1} = \frac{R_1}{R_2} = 3` },
              { p: String.raw`Théorème de Coulomb : $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{V}{R}$.` },
              { f: String.raw`E_1 = \frac{225}{0{,}09} = 2500\ \mathrm{V\cdot m^{-1}} \qquad E_2 = \frac{225}{0{,}03} = 7500\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`La petite sphère porte moins de charge, mais une densité et un champ trois fois plus grands : c'est l'effet de pointe.` },
            ],
            crit: String.raw`$\sigma_1 R_1 = \sigma_2 R_2$ (0,5) ; $E_1 = 2500\ \mathrm{V\cdot m^{-1}}$ et $E_2 = 7500\ \mathrm{V\cdot m^{-1}}$ (0,25) ; effet de pointe (0,25).` },
        ],
      },
      {
        t: String.raw`Trois sphères conductrices concentriques`,
        from: String.raw`d'après l'annale du TD4, exercice 6, transposée en géométrie sphérique (voir aussi l'exercice 4)`,
        enonce: [
          { p: String.raw`Trois sphères conductrices creuses, minces et concentriques, de centre $O$, ont pour rayons $R_1 \lt R_2 \lt R_3$. La sphère (1) porte la charge $+Q$, la sphère (2) la charge $-Q$ et la sphère (3) la charge $+Q$, avec $Q \gt 0$. Les charges sont réparties uniformément sur chaque surface et les sphères sont séparées par du vide. On utilise les coordonnées sphériques de centre $O$.` },
          { svg: figTroisSpheres, cap: String.raw`Vue en coupe des trois sphères.` },
        ],
        q: [
          { q: String.raw`Détermine la direction du champ électrostatique et les variables dont il dépend.`, pts: 1,
            corr: [
              { p: String.raw`Tout plan contenant $O$ et $M$ est un plan de symétrie des charges : $\vec E(M)$ appartient à tous ces plans, donc à leur intersection, la droite $(OM)$. Le champ est porté par $\vec u_r$.` },
              { p: String.raw`La distribution est invariante par toute rotation autour de $O$ : le champ ne dépend ni de $\theta$ ni de $\varphi$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
            ],
            crit: String.raw`Plans de symétrie contenant $(OM)$ (0,5) ; invariances par rotation (0,25) ; $\vec E = E(r)\,\vec u_r$ (0,25).` },
          { q: String.raw`Par le théorème de Gauss, calcule le champ dans les quatre zones : $r \lt R_1$, $R_1 \lt r \lt R_2$, $R_2 \lt r \lt R_3$ et $r \gt R_3$. Exprime aussi le champ de la deuxième zone avec la densité surfacique $\sigma_1$ de la sphère (1).`, pts: 2,
            corr: [
              { p: String.raw`Surface de Gauss : sphère de centre $O$ et de rayon $r$. Le champ y est radial et de norme constante.` },
              { f: String.raw`\Phi = 4\pi r^2\,E(r) = \frac{Q_{\text{int}}}{\varepsilon_0}` },
              { list: [
                String.raw`$r \lt R_1$ : $Q_{\text{int}} = 0$, donc $\vec E = \vec 0$.`,
                String.raw`$R_1 \lt r \lt R_2$ : $Q_{\text{int}} = +Q$, donc $\vec E = \dfrac{Q}{4\pi\varepsilon_0 r^2}\,\vec u_r$.`,
                String.raw`$R_2 \lt r \lt R_3$ : $Q_{\text{int}} = Q - Q = 0$, donc $\vec E = \vec 0$.`,
                String.raw`$r \gt R_3$ : $Q_{\text{int}} = Q - Q + Q = +Q$, donc $\vec E = \dfrac{Q}{4\pi\varepsilon_0 r^2}\,\vec u_r$.`,
              ] },
              { p: String.raw`Avec $\sigma_1 = \dfrac{Q}{4\pi R_1^2}$, le champ de la deuxième zone s'écrit $\vec E = \dfrac{\sigma_1 R_1^2}{\varepsilon_0\,r^2}\,\vec u_r$. Juste au-dessus de la sphère (1), il vaut $\dfrac{\sigma_1}{\varepsilon_0}$ : on retrouve le théorème de Coulomb.` },
              { warn: String.raw`$Q_{\text{int}}$ est la somme algébrique des charges de toutes les sphères de rayon inférieur à $r$. Les sphères extérieures à la surface de Gauss ne comptent pas.` },
            ],
            crit: String.raw`Flux $4\pi r^2 E$ (0,5) ; charge intérieure dans chaque zone (0,5) ; les quatre champs (0,75) ; expression avec $\sigma_1$ (0,25).` },
          { q: String.raw`Les sphères (1) et (2) forment un condensateur. Calcule la différence de potentiel $U = V_1 - V_2$ par une circulation du champ, puis déduis-en la capacité $C$.`, pts: 1.5,
            corr: [
              { p: String.raw`On circule le long d'un rayon (une ligne de champ), de $R_1$ à $R_2$ : $V_1 - V_2 = \displaystyle\int_{R_1}^{R_2} \vec E\cdot d\vec l$.` },
              { f: String.raw`U = \int_{R_1}^{R_2} \frac{Q}{4\pi\varepsilon_0 r^2}\,dr = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \frac{Q\,(R_2 - R_1)}{4\pi\varepsilon_0\,R_1 R_2}` },
              { f: String.raw`C = \frac{Q}{U} = \frac{4\pi\varepsilon_0\,R_1 R_2}{R_2 - R_1}` },
              { p: String.raw`$U$ est positive : l'armature positive est au potentiel le plus élevé. $Q$ s'est simplifiée : $C$ ne dépend que de la géométrie. La sphère (3) n'intervient pas, car elle ne crée aucun champ à l'intérieur d'elle-même.` },
              { warn: String.raw`$V_1 - V_2 = +\int_1^2 \vec E\cdot d\vec l$. Avec un signe moins tu trouves une capacité négative, ce qui doit t'alerter.` },
            ],
            crit: String.raw`Circulation de $R_1$ à $R_2$ avec le bon signe (0,5) ; expression de $U$ (0,5) ; capacité (0,5).` },
          { q: String.raw`Que devient $C$ si les deux armatures sont très proches, c'est-à-dire $e = R_2 - R_1 \ll R_1$ ? À quel condensateur cette expression te fait-elle penser ?`, pts: 1,
            corr: [
              { p: String.raw`Si $e \ll R_1$, alors $R_2 \approx R_1$ au numérateur : $R_1 R_2 \approx R_1^2$.` },
              { f: String.raw`C \approx \frac{4\pi\varepsilon_0\,R_1^2}{e} = \frac{\varepsilon_0\,S}{e} \qquad\text{avec } S = 4\pi R_1^2` },
              { p: String.raw`C'est la capacité d'un condensateur plan de surface $S$ (l'aire d'une armature) et d'épaisseur $e$. Vues de près, deux armatures très proches se comportent comme deux plans parallèles : la courbure ne joue plus.` },
            ],
            crit: String.raw`Approximation $R_1 R_2 \approx R_1^2$ (0,5) ; forme $\frac{\varepsilon_0 S}{e}$ avec $S = 4\pi R_1^2$ et lien avec le condensateur plan (0,5).` },
        ],
      },
      {
        t: String.raw`Condensateur plan : capacité, tension limite, énergie`,
        from: String.raw`dans l'esprit du TD4, exercices 2 et 5`,
        enonce: [
          { p: String.raw`Un condensateur est formé de deux disques conducteurs de rayon $a$, de même axe $(Oz)$, parallèles et distants de $e$, séparés par de l'air de permittivité $\varepsilon_0$. L'armature placée en $z = 0$ porte la charge $+Q$ (densité surfacique $+\sigma$), celle placée en $z = e$ porte la charge $-Q$ (densité $-\sigma$).` },
          { svg: figCondoPlan, cap: String.raw`Vue en coupe du condensateur.` },
          { p: String.raw`Données : $a = 6\ \mathrm{cm}$, $e = 1\ \mathrm{mm}$, $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$. Champ maximal que l'air supporte (champ disruptif) : $E_d = 3\cdot 10^{6}\ \mathrm{V\cdot m^{-1}}$.` },
        ],
        q: [
          { q: String.raw`À quelle condition peut-on traiter les armatures comme des plans infinis ? Sachant qu'un plan infini de densité $\sigma$ crée de chaque côté un champ de norme $\dfrac{\sigma}{2\varepsilon_0}$, détermine le champ $\vec E$ entre les armatures et à l'extérieur.`, pts: 1,
            corr: [
              { p: String.raw`Il faut $e \ll a$ : on néglige alors les effets de bord.` },
              { p: String.raw`Le plan positif ($z = 0$) crée un champ qui s'éloigne de lui : $+\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ pour $z \gt 0$, $-\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ pour $z \lt 0$. Le plan négatif ($z = e$) crée un champ dirigé vers lui : $+\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ pour $z \lt e$, $-\dfrac{\sigma}{2\varepsilon_0}\vec u_z$ pour $z \gt e$.` },
              { list: [
                String.raw`Entre les armatures ($0 \lt z \lt e$) : les deux champs s'ajoutent, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$, uniforme, dirigé de l'armature positive vers l'armature négative.`,
                String.raw`À l'extérieur ($z \lt 0$ ou $z \gt e$) : les deux champs sont opposés, $\vec E = \vec 0$.`,
              ] },
            ],
            crit: String.raw`Condition $e \ll a$ (0,25) ; sens des deux champs (0,25) ; $\frac{\sigma}{\varepsilon_0}\,\vec u_z$ entre les armatures (0,25) ; champ nul à l'extérieur (0,25).` },
          { q: String.raw`Détermine le potentiel $V(z)$ entre les armatures, en notant $V_+$ le potentiel de l'armature positive, puis la tension $U = V_+ - V_-$. Quelles sont les surfaces équipotentielles ?`, pts: 1,
            corr: [
              { p: String.raw`$dV = -\vec E\cdot d\vec l = -\dfrac{\sigma}{\varepsilon_0}\,dz$, avec $V(0) = V_+$.` },
              { f: String.raw`V(z) = V_+ - \frac{\sigma}{\varepsilon_0}\,z \qquad\qquad U = V(0) - V(e) = \frac{\sigma\,e}{\varepsilon_0} = E\,e` },
              { p: String.raw`$V$ ne dépend que de $z$ : les équipotentielles sont les plans $z = \text{cste}$, parallèles aux armatures. Elles sont bien perpendiculaires aux lignes de champ, qui sont des droites parallèles à $(Oz)$.` },
            ],
            crit: String.raw`$V(z)$ affine et décroissant (0,5) ; $U = \frac{\sigma e}{\varepsilon_0}$ (0,25) ; équipotentielles planes (0,25).` },
          { q: String.raw`Établis l'expression de la capacité $C_0$ en fonction de $a$, $e$ et $\varepsilon_0$, puis calcule sa valeur.`, pts: 1,
            corr: [
              { p: String.raw`La charge d'une armature est $Q = \sigma S = \sigma\,\pi a^2$, et $U = \dfrac{\sigma e}{\varepsilon_0}$.` },
              { f: String.raw`C_0 = \frac{Q}{U} = \frac{\varepsilon_0\,\pi a^2}{e}` },
              { f: String.raw`C_0 = \frac{\pi\times(6\cdot 10^{-2})^2}{36\pi\cdot 10^{9}\times 10^{-3}} = \frac{36\cdot 10^{-4}}{36\cdot 10^{6}} = 10^{-10}\ \mathrm{F} = 100\ \mathrm{pF}` },
            ],
            crit: String.raw`$Q = \sigma\pi a^2$ et $C_0 = \frac{\varepsilon_0\pi a^2}{e}$ (0,5) ; valeur $100\ \mathrm{pF}$ (0,5).` },
          { q: String.raw`On charge le condensateur sous $U_0 = 300\ \mathrm{V}$. Calcule la charge $Q$, le champ entre les armatures et l'énergie stockée $W_0$. Quelle tension maximale ce condensateur peut-il supporter ?`, pts: 1,
            corr: [
              { f: String.raw`Q = C_0\,U_0 = 10^{-10}\times 300 = 3\cdot 10^{-8}\ \mathrm{C} = 30\ \mathrm{nC}` },
              { f: String.raw`E = \frac{U_0}{e} = \frac{300}{10^{-3}} = 3\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
              { f: String.raw`W_0 = \frac{1}{2}\,C_0\,U_0^2 = \frac{1}{2}\times 10^{-10}\times 9\cdot 10^{4} = 4{,}5\cdot 10^{-6}\ \mathrm{J}` },
              { p: String.raw`Le champ est dix fois plus faible que le champ disruptif. La limite est atteinte pour $U_{\max} = E_d\,e = 3\cdot 10^{6}\times 10^{-3} = 3000\ \mathrm{V}$.` },
            ],
            crit: String.raw`$Q = 30\ \mathrm{nC}$ (0,25) ; $E = 3\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $W_0 = 4{,}5\ \mathrm{\mu J}$ (0,25) ; $U_{\max} = 3\ \mathrm{kV}$ (0,25).` },
          { q: String.raw`On débranche le générateur : le condensateur est isolé. Un opérateur écarte alors les armatures jusqu'à la distance $e' = 3e$. Que deviennent la charge, le champ, la capacité et la tension ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Condensateur isolé : la charge ne peut pas partir, $Q = 30\ \mathrm{nC}$ reste constante.`,
                String.raw`$\sigma$ est donc inchangée, et le champ $E = \dfrac{\sigma}{\varepsilon_0} = 3\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$ aussi.`,
                String.raw`$C' = \dfrac{\varepsilon_0\,\pi a^2}{3e} = \dfrac{C_0}{3} \approx 33\ \mathrm{pF}$.`,
                String.raw`$U' = \dfrac{Q}{C'} = 3\,U_0 = 900\ \mathrm{V}$ (on retrouve $U' = E\times 3e$).`,
              ] },
              { warn: String.raw`Ce n'est pas la tension qui se conserve ici. $U$ ne reste constante que si le générateur reste branché ; isolé, c'est $Q$ qui est constante.` },
            ],
            crit: String.raw`$Q$ constante (0,25) ; champ inchangé (0,25) ; $C' = C_0/3$ (0,25) ; $U' = 900\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Calcule la variation d'énergie $\Delta W$ du condensateur pendant l'écartement. L'armature négative est soumise au champ créé par la seule armature positive : exprime la force qu'elle subit, calcule le travail fourni par l'opérateur (déplacement lent) et conclus.`, pts: 1.5,
            corr: [
              { f: String.raw`W' = \frac{Q^2}{2C'} = 3\,W_0 = 13{,}5\ \mathrm{\mu J} \qquad\Longrightarrow\qquad \Delta W = W' - W_0 = 2\,W_0 = +9\ \mathrm{\mu J}` },
              { p: String.raw`L'armature négative (charge $-Q$) est plongée dans le champ de l'armature positive seule, $\dfrac{\sigma}{2\varepsilon_0}\vec u_z$. Elle subit $\vec F = -Q\,\dfrac{\sigma}{2\varepsilon_0}\,\vec u_z$ : elle est attirée vers l'armature positive.` },
              { f: String.raw`F = \frac{Q\,\sigma}{2\varepsilon_0} = \frac{Q\,E}{2} = \frac{3\cdot 10^{-8}\times 3\cdot 10^{5}}{2} = 4{,}5\cdot 10^{-3}\ \mathrm{N}` },
              { p: String.raw`Cette force est constante pendant le déplacement, puisque $\sigma$ ne change pas. L'opérateur exerce la force opposée sur la distance $e' - e = 2\ \mathrm{mm}$ :` },
              { f: String.raw`W_{\text{op}} = F\,(e' - e) = 4{,}5\cdot 10^{-3}\times 2\cdot 10^{-3} = 9\cdot 10^{-6}\ \mathrm{J}` },
              { p: String.raw`$W_{\text{op}} = \Delta W$ : le travail fourni par l'opérateur est intégralement stocké sous forme d'énergie électrostatique.` },
              { warn: String.raw`Le champ subi par une armature est celui de l'autre armature seule, $\frac{\sigma}{2\varepsilon_0}$, et non le champ total $\frac{\sigma}{\varepsilon_0}$ : une armature n'exerce pas de force sur elle-même. Avec $\frac{\sigma}{\varepsilon_0}$ tu trouverais un travail double de $\Delta W$.` },
            ],
            crit: String.raw`$\Delta W = +9\ \mathrm{\mu J}$ (0,5) ; force avec le champ $\frac{\sigma}{2\varepsilon_0}$, $F = 4{,}5\ \mathrm{mN}$ (0,5) ; $W_{\text{op}} = 9\ \mathrm{\mu J}$ et conclusion (0,5).` },
        ],
      },
      {
        t: String.raw`Câble coaxial : capacité linéique et tension de claquage`,
        from: String.raw`dans l'esprit du TD4, exercices 3 et 6`,
        enonce: [
          { p: String.raw`Un câble coaxial de longueur $H$ est formé d'une âme conductrice cylindrique de rayon $R_1$, portant la charge $+Q$, et d'une gaine conductrice cylindrique mince de rayon $R_2 \gt R_1$, portant la charge $-Q$. Les deux conducteurs ont le même axe $(Oz)$ et sont séparés par de l'air. Comme $H \gg R_2$, on néglige les effets de bord. On admet que le champ est radial et ne dépend que de $r$ : $\vec E = E(r)\,\vec u_r$.` },
          { svg: figCoax, cap: String.raw`Vue en coupe du câble.` },
          { p: String.raw`Données : $R_1 = 1\ \mathrm{mm}$, $R_2 = 2{,}7\ \mathrm{mm}$, $\ln 2{,}7 \approx 1$, $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$, champ disruptif de l'air $E_d = 3\cdot 10^{6}\ \mathrm{V\cdot m^{-1}}$.` },
        ],
        q: [
          { q: String.raw`Par le théorème de Gauss, détermine $E(r)$ entre l'âme et la gaine ($R_1 \lt r \lt R_2$). Justifie que le champ est nul pour $r \gt R_2$.`, pts: 1,
            corr: [
              { p: String.raw`Surface de Gauss : cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$, fermé par deux disques. Le flux à travers les disques est nul (champ radial) ; à travers la surface latérale il vaut $E(r)\times 2\pi r\,h$.` },
              { p: String.raw`Pour $R_1 \lt r \lt R_2$, la surface entoure une hauteur $h$ de l'âme : $Q_{\text{int}} = Q\,\dfrac{h}{H}$.` },
              { f: String.raw`E(r)\times 2\pi r\,h = \frac{Q\,h}{\varepsilon_0\,H} \quad\Longrightarrow\quad E(r) = \frac{Q}{2\pi\varepsilon_0\,H\,r}` },
              { p: String.raw`Pour $r \gt R_2$, la surface entoure l'âme et la gaine : $Q_{\text{int}} = (Q - Q)\,\dfrac{h}{H} = 0$, donc $E = 0$.` },
            ],
            crit: String.raw`Surface de Gauss et flux latéral (0,25) ; charge intérieure $Q\frac{h}{H}$ (0,25) ; $E(r)$ (0,25) ; champ nul à l'extérieur car charge intérieure nulle (0,25).` },
          { q: String.raw`Calcule $U = V_1 - V_2$, puis la capacité $C$ du câble et sa capacité par unité de longueur. Donne la valeur de cette dernière.`, pts: 1.5,
            corr: [
              { f: String.raw`U = V_1 - V_2 = \int_{R_1}^{R_2} E(r)\,dr = \frac{Q}{2\pi\varepsilon_0 H}\,\ln\frac{R_2}{R_1}` },
              { f: String.raw`C = \frac{Q}{U} = \frac{2\pi\varepsilon_0\,H}{\ln(R_2/R_1)} \qquad\qquad \frac{C}{H} = \frac{2\pi\varepsilon_0}{\ln(R_2/R_1)}` },
              { f: String.raw`\frac{C}{H} = \frac{2\pi}{36\pi\cdot 10^{9}\times 1} = \frac{1}{18\cdot 10^{9}} \approx 5{,}6\cdot 10^{-11}\ \mathrm{F\cdot m^{-1}} = 56\ \mathrm{pF\cdot m^{-1}}` },
              { warn: String.raw`Le logarithme est au dénominateur de $C$ : il vient de $U$. Vérifie avec le bon sens : si $R_2$ se rapproche de $R_1$, la capacité doit augmenter.` },
            ],
            crit: String.raw`Circulation et logarithme (0,5) ; $C = \frac{2\pi\varepsilon_0 H}{\ln(R_2/R_1)}$ (0,5) ; capacité linéique littérale (0,25) et valeur voisine de $56\ \mathrm{pF\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`Exprime $E(r)$ en fonction de $U$, $r$, $R_1$ et $R_2$. Où le champ est-il le plus intense ? Calcule la tension maximale que le câble supporte sans claquage de l'air.`, pts: 1,
            corr: [
              { p: String.raw`D'après la question précédente, $\dfrac{Q}{2\pi\varepsilon_0 H} = \dfrac{U}{\ln(R_2/R_1)}$.` },
              { f: String.raw`E(r) = \frac{U}{r\,\ln(R_2/R_1)}` },
              { p: String.raw`Le champ décroît en $\frac{1}{r}$ : il est maximal à la surface de l'âme, en $r = R_1$. La condition $E(R_1) \le E_d$ donne :` },
              { f: String.raw`U_{\max} = E_d\,R_1\,\ln\frac{R_2}{R_1} = 3\cdot 10^{6}\times 10^{-3}\times 1 = 3000\ \mathrm{V}` },
              { warn: String.raw`Le champ n'est pas uniforme : n'écris pas $U = E\,(R_2 - R_1)$ comme pour un condensateur plan.` },
            ],
            crit: String.raw`$E(r) = \frac{U}{r\ln(R_2/R_1)}$ (0,5) ; maximum en $r = R_1$ (0,25) ; $U_{\max} = 3\ \mathrm{kV}$ (0,25).` },
        ],
      },
    ],
    cles: {
      doc: 'em-td4',
      items: [
        { ref: String.raw`Exercice 2 : condensateur plan`, find: 'Exercice 2. Calculs', page: 1, lvl: 1,
          why: String.raw`Tu connais les définitions (conducteur en équilibre, condensateur) et tu sais dérouler la méthode complète : champ par superposition, circulation, tension, capacité.` },
        { ref: String.raw`Exercice 4 : condensateur sphérique`, find: 'Exercice 4. Condensateur', page: 2, lvl: 1,
          why: String.raw`Tu sais refaire seul la chaîne densités, Gauss, champ nul à l'extérieur, différence de potentiel, capacité, dans une géométrie courbe.` },
        { ref: String.raw`Exercice 1 : deux sphères reliées par un fil`, find: 'Exercice 1.', page: 1, lvl: 2,
          why: String.raw`Tu sais traduire « reliées par un fil » par l'égalité des potentiels, comparer les densités et trouver la capacité de l'ensemble.` },
        { ref: String.raw`Exercice 6 : annale, trois cylindres coaxiaux`, find: 'Exercice 6. ANNALE', page: 4, lvl: 2,
          why: String.raw`Tu sais traiter plusieurs armatures zone par zone, obtenir la capacité linéique du condensateur cylindrique et retrouver le condensateur plan à la limite. C'est le format du partiel.` },
        { ref: String.raw`Exercice 5 : condensateur à disques, parties A et B`, find: 'Exercice 5.', page: 3, lvl: 3,
          why: String.raw`Tu sais exploiter un condensateur isolé qu'on déforme : nouvelle tension, travail de l'opérateur et variation d'énergie, puis conclure.` },
      ],
    },
  },

  // =========================================================================
  'em-td5': {
    chapter: 'em-5',
    td: 'TD5',
    title: String.raw`Champ magnétique : Biot et Savart, théorème d'Ampère`,
    intro: String.raw`Ce sujet vérifie que tu sais calculer un champ magnétique par intégration directe (Biot et Savart), par superposition, puis par le théorème d'Ampère, en justifiant à chaque fois la direction du champ par les symétries des courants. Les quatre exercices sont indépendants.`,
    calc: false,
    exos: [
      {
        t: String.raw`Fil en épingle à cheveux`,
        from: String.raw`dans l'esprit du TD5, exercices 1 et 3`,
        enonce: [
          { p: String.raw`Un fil très long, parcouru par un courant d'intensité $I$, est plié en épingle dans le plan $(Oxy)$ : un demi-cercle de centre $O$ et de rayon $a$, du côté $x \lt 0$, prolongé par deux demi-droites parallèles à $(Ox)$, d'équations $y = +a$ et $y = -a$, pour $x \ge 0$. Le courant arrive de l'infini par le brin $y = +a$, parcourt le demi-cercle, puis repart vers l'infini par le brin $y = -a$. On cherche le champ magnétique au point $O$.` },
          { svg: figEpingle, cap: String.raw`Le circuit en épingle. $H$ est l'extrémité du brin supérieur, $P$ un point courant de ce brin.` },
          { p: String.raw`Données pour l'application numérique : $I = 10\ \mathrm{A}$, $a = 2\ \mathrm{cm}$, $\mu_0 = 4\pi\cdot 10^{-7}$ SI.` },
        ],
        q: [
          { q: String.raw`Écris la loi de Biot et Savart pour un élément de courant $I\,d\vec l$ placé en $P$, le champ étant calculé en $O$. Montre que tout élément du circuit crée en $O$ un champ élémentaire porté par $\vec e_z$, et précise son sens pour un élément du demi-cercle.`, pts: 1,
            corr: [
              { f: String.raw`d\vec B(O) = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PO}}{PO^3}` },
              { p: String.raw`$d\vec l$ et $\overrightarrow{PO}$ sont tous les deux dans le plan $(Oxy)$ : leur produit vectoriel est perpendiculaire à ce plan, donc porté par $\vec e_z$. Autre argument : le plan du circuit est un plan de symétrie des courants passant par $O$, et $\vec B(O)$ lui est orthogonal.` },
              { p: String.raw`Sur le demi-cercle, le courant tourne dans le sens trigonométrique : $d\vec l = a\,d\theta\,\vec e_\theta$ et $\overrightarrow{PO} = -a\,\vec e_r$. Alors $d\vec l\wedge\overrightarrow{PO} = -a^2\,d\theta\,(\vec e_\theta\wedge\vec e_r) = +a^2\,d\theta\,\vec e_z$. Le champ est selon $+\vec e_z$, comme le donne la règle du tire-bouchon.` },
            ],
            crit: String.raw`Loi de Biot et Savart correcte (0,5) ; direction $\vec e_z$ justifiée (0,25) ; sens $+\vec e_z$ (0,25).` },
          { q: String.raw`Calcule le champ $\vec B_1(O)$ créé par le demi-cercle.`, pts: 1.5,
            corr: [
              { p: String.raw`Pour chaque élément du demi-cercle, $d\vec l$ est perpendiculaire à $\overrightarrow{PO}$ et $PO = a$ : la norme du produit vectoriel est $a\,dl$.` },
              { f: String.raw`d\vec B_1 = \frac{\mu_0 I}{4\pi}\,\frac{a\,dl}{a^3}\,\vec e_z = \frac{\mu_0 I}{4\pi a^2}\,dl\,\vec e_z` },
              { p: String.raw`Tous les champs élémentaires ont le même sens : on somme sur la longueur du demi-cercle, $\pi a$.` },
              { f: String.raw`\vec B_1(O) = \frac{\mu_0 I}{4\pi a^2}\times\pi a\,\vec e_z = \frac{\mu_0 I}{4a}\,\vec e_z` },
              { p: String.raw`C'est la moitié du champ au centre d'une spire complète, $\dfrac{\mu_0 I}{2a}$.` },
            ],
            crit: String.raw`$d\vec l$ perpendiculaire à $\overrightarrow{PO}$ et $PO = a$ (0,5) ; intégration sur la longueur $\pi a$ (0,5) ; résultat $\frac{\mu_0 I}{4a}$ (0,5).` },
          { q: String.raw`Calcule le champ $\vec B_2(O)$ créé par le brin rectiligne $y = +a$. Repère un point $P(x, a)$ du brin par l'angle $\alpha$ entre $\overrightarrow{OH}$ et $\overrightarrow{OP}$, où $H(0, a)$ est l'extrémité du brin.`, pts: 1.5,
            corr: [
              { p: String.raw`Sur ce brin, le courant va vers les $x$ décroissants : $d\vec l = -dx\,\vec e_x$ avec $dx \gt 0$. De plus $\overrightarrow{PO} = -x\,\vec e_x - a\,\vec e_y$.` },
              { f: String.raw`d\vec l\wedge\overrightarrow{PO} = (-dx\,\vec e_x)\wedge(-x\,\vec e_x - a\,\vec e_y) = a\,dx\,\vec e_z` },
              { p: String.raw`Avec l'angle $\alpha$ : $x = a\tan\alpha$, donc $dx = \dfrac{a}{\cos^2\alpha}\,d\alpha$, et $PO = \dfrac{a}{\cos\alpha}$.` },
              { f: String.raw`d\vec B_2 = \frac{\mu_0 I}{4\pi}\;\frac{a\,\dfrac{a}{\cos^2\alpha}\,d\alpha}{\dfrac{a^3}{\cos^3\alpha}}\;\vec e_z = \frac{\mu_0 I}{4\pi a}\,\cos\alpha\,d\alpha\,\vec e_z` },
              { p: String.raw`Le brin va de $x = 0$ à l'infini : $\alpha$ varie de $0$ à $\dfrac{\pi}{2}$.` },
              { f: String.raw`\vec B_2(O) = \frac{\mu_0 I}{4\pi a}\Big[\sin\alpha\Big]_0^{\pi/2}\,\vec e_z = \frac{\mu_0 I}{4\pi a}\,\vec e_z` },
              { p: String.raw`C'est la moitié du champ d'un fil infini à la distance $a$, ce qui est logique : $O$ ne voit qu'un demi-fil.` },
              { warn: String.raw`Les bornes sont $0$ et $\frac{\pi}{2}$, pas $-\frac{\pi}{2}$ et $\frac{\pi}{2}$ : ne recopie pas le résultat du fil infini.` },
            ],
            crit: String.raw`Produit vectoriel et sens (0,5) ; changement de variable menant à $\cos\alpha\,d\alpha$ (0,5) ; bornes et résultat $\frac{\mu_0 I}{4\pi a}$ (0,5).` },
          { q: String.raw`Déduis-en le champ total $\vec B(O)$ et calcule sa norme.`, pts: 1,
            corr: [
              { p: String.raw`Sur le brin $y = -a$, le courant va vers les $x$ croissants : $d\vec l = dx\,\vec e_x$ et $\overrightarrow{PO} = -x\,\vec e_x + a\,\vec e_y$, donc $d\vec l\wedge\overrightarrow{PO} = a\,dx\,\vec e_z$. Même sens et même norme que pour l'autre brin : $\vec B_3 = \vec B_2$.` },
              { f: String.raw`\vec B(O) = \vec B_1 + 2\,\vec B_2 = \left(\frac{\mu_0 I}{4a} + \frac{\mu_0 I}{2\pi a}\right)\vec e_z = \frac{\mu_0 I}{4a}\left(1 + \frac{2}{\pi}\right)\vec e_z` },
              { p: String.raw`Application numérique : $\dfrac{\mu_0 I}{4a} = \dfrac{4\pi\cdot 10^{-7}\times 10}{8\cdot 10^{-2}} = \dfrac{\pi}{2}\cdot 10^{-4} \approx 1{,}57\cdot 10^{-4}\ \mathrm{T}$ et $\dfrac{\mu_0 I}{2\pi a} = \dfrac{2\cdot 10^{-7}\times 10}{2\cdot 10^{-2}} = 1{,}0\cdot 10^{-4}\ \mathrm{T}$.` },
              { f: String.raw`B(O) \approx 2{,}6\cdot 10^{-4}\ \mathrm{T}` },
            ],
            crit: String.raw`Contribution du second brin, de même sens (0,25) ; somme littérale (0,5) ; valeur voisine de $2{,}6\cdot 10^{-4}\ \mathrm{T}$ (0,25).` },
        ],
      },
      {
        t: String.raw`Deux fils parallèles parcourus par des courants opposés`,
        from: String.raw`dans l'esprit du TD5, exercices 2 et 4`,
        enonce: [
          { p: String.raw`Deux fils rectilignes infinis, parallèles à l'axe $(Oz)$, coupent le plan $(Oxy)$ aux points $A_1(-b, 0)$ et $A_2(+b, 0)$. Le fil 1 est parcouru par un courant $I$ dans le sens de $+\vec e_z$ (il sort de la figure), le fil 2 par un courant $I$ dans le sens de $-\vec e_z$ (il entre dans la figure). On étudie le champ en un point $M(0, y)$ de l'axe $(Oy)$.` },
          { svg: figDeuxFils, cap: String.raw`Coupe par le plan $(Oxy)$, perpendiculaire aux fils.` },
          { p: String.raw`Données : $I = 5\ \mathrm{A}$, $b = 1\ \mathrm{cm}$, $\mu_0 = 4\pi\cdot 10^{-7}$ SI, charge élémentaire $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$.` },
        ],
        q: [
          { q: String.raw`Rappelle l'expression du champ magnétique créé par un fil infini parcouru par un courant $I$, à la distance $r$ du fil, et la forme de ses lignes de champ.`, pts: 0.5,
            corr: [
              { f: String.raw`\vec B = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta`, n: String.raw`Coordonnées cylindriques dont l'axe est le fil, orienté dans le sens du courant.` },
              { p: String.raw`Les lignes de champ sont des cercles centrés sur le fil, dans les plans perpendiculaires au fil. Leur sens est donné par la règle du tire-bouchon.` },
            ],
            crit: String.raw`Norme $\frac{\mu_0 I}{2\pi r}$ (0,25) ; direction orthoradiale, cercles orientés (0,25).` },
          { q: String.raw`Sans calcul, par des arguments de symétrie, détermine la direction de $\vec B(M)$ pour $M$ sur l'axe $(Oy)$.`, pts: 1,
            corr: [
              { list: [
                String.raw`Plan $(Oyz)$, qui contient $M$ : la symétrie par rapport à ce plan échange les positions des deux fils sans changer le sens des courants. Or les courants réels sont opposés : c'est un plan d'antisymétrie des courants. $\vec B(M)$ est contenu dans ce plan.`,
                String.raw`Plan $(Oxy)$, qui contient $M$ : la symétrie laisse chaque fil à sa place mais inverse le sens de son courant. C'est aussi un plan d'antisymétrie. $\vec B(M)$ est contenu dans ce plan.`,
              ] },
              { p: String.raw`$\vec B(M)$ appartient aux deux plans, donc à leur intersection, la droite $(Oy)$ : $\vec B(M) = B_y\,\vec e_y$.` },
              { warn: String.raw`Les règles sont inversées par rapport à $\vec E$ : $\vec B$ est contenu dans les plans d'antisymétrie et orthogonal aux plans de symétrie des courants.` },
            ],
            crit: String.raw`Un plan d'antisymétrie correctement identifié avec sa conséquence (0,5) ; le second plan et la conclusion $\vec B$ selon $\vec e_y$ (0,5).` },
          { q: String.raw`Calcule $\vec B(M)$ par superposition, en fonction de $\mu_0$, $I$, $b$ et $y$.`, pts: 1.5,
            corr: [
              { p: String.raw`$M$ est à la même distance $r = \sqrt{b^2 + y^2}$ des deux fils : les deux champs ont la même norme $B_1 = B_2 = \dfrac{\mu_0 I}{2\pi r}$.` },
              { p: String.raw`$\vec B_1$ est perpendiculaire à $A_1M$ et tourne dans le sens trigonométrique autour du fil 1 ; $\vec B_2$ est perpendiculaire à $A_2M$ et tourne dans le sens horaire autour du fil 2. En composantes sur $(\vec e_x, \vec e_y)$ :` },
              { f: String.raw`\vec B_1 = \frac{\mu_0 I}{2\pi r}\left(-\frac{y}{r}\,\vec e_x + \frac{b}{r}\,\vec e_y\right) \qquad \vec B_2 = \frac{\mu_0 I}{2\pi r}\left(+\frac{y}{r}\,\vec e_x + \frac{b}{r}\,\vec e_y\right)` },
              { p: String.raw`Les composantes selon $\vec e_x$ se compensent, les composantes selon $\vec e_y$ s'ajoutent.` },
              { f: String.raw`\vec B(M) = 2\times\frac{\mu_0 I}{2\pi r}\times\frac{b}{r}\,\vec e_y = \frac{\mu_0\,I\,b}{\pi\,(b^2 + y^2)}\,\vec e_y` },
              { p: String.raw`Le résultat est bien porté par $\vec e_y$, comme prévu par les symétries.` },
              { warn: String.raw`La superposition est vectorielle. Additionner les deux normes ne donne le bon résultat qu'au point $O$, où les deux champs sont colinéaires.` },
            ],
            crit: String.raw`Normes $\frac{\mu_0 I}{2\pi\sqrt{b^2 + y^2}}$ (0,5) ; directions et projection sur $\vec e_y$ (0,5) ; résultat (0,5).` },
          { q: String.raw`Calcule la norme du champ en $O$. Un électron (charge $-e$) passe en $O$ avec la vitesse $\vec v = v\,\vec e_z$, où $v = 10^{6}\ \mathrm{m\cdot s^{-1}}$ : détermine la force magnétique qu'il subit (direction, sens et norme).`, pts: 1,
            corr: [
              { f: String.raw`\vec B(O) = \frac{\mu_0 I}{\pi b}\,\vec e_y \qquad B(O) = \frac{4\pi\cdot 10^{-7}\times 5}{\pi\times 10^{-2}} = 2\cdot 10^{-4}\ \mathrm{T}` },
              { p: String.raw`Partie magnétique de la force de Lorentz : $\vec f = q\,\vec v\wedge\vec B$ avec $q = -e$.` },
              { f: String.raw`\vec f = (-e)\,v\,B\,(\vec e_z\wedge\vec e_y) = (-e)\,v\,B\,(-\vec e_x) = e\,v\,B\,\vec e_x` },
              { f: String.raw`f = 1{,}6\cdot 10^{-19}\times 10^{6}\times 2\cdot 10^{-4} = 3{,}2\cdot 10^{-17}\ \mathrm{N}` },
              { p: String.raw`La force est selon $+\vec e_x$ : l'électron est dévié vers le fil 2. Elle est perpendiculaire à la vitesse, donc elle ne travaille pas.` },
              { warn: String.raw`Deux pièges de signe : la charge de l'électron est négative, et $\vec e_z\wedge\vec e_y = -\vec e_x$.` },
            ],
            crit: String.raw`$B(O) = \frac{\mu_0 I}{\pi b} = 2\cdot 10^{-4}\ \mathrm{T}$ (0,5) ; force selon $+\vec e_x$ (0,25) ; norme $3{,}2\cdot 10^{-17}\ \mathrm{N}$ (0,25).` },
          { q: String.raw`Trace l'allure des lignes de champ dans le plan $(Oxy)$, en les orientant. Comment varie $B(M)$ sur l'axe $(Oy)$ quand $y \gg b$ ?`, pts: 1,
            corr: [
              { svg: figLignesDeuxFils, cap: String.raw`Lignes de champ de deux courants opposés : sens trigonométrique autour du fil 1, sens horaire autour du fil 2.` },
              { list: [
                String.raw`Près de chaque fil, les lignes sont presque des cercles entourant ce fil, orientés par la règle du tire-bouchon.`,
                String.raw`Entre les fils, les deux champs s'ajoutent : les lignes sont resserrées et toutes orientées selon $+\vec e_y$.`,
                String.raw`L'axe $(Oy)$ est lui-même une ligne de champ. Deux lignes de champ ne se coupent jamais.`,
              ] },
              { p: String.raw`Pour $y \gg b$ : $B(M) \approx \dfrac{\mu_0\,I\,b}{\pi\,y^2}$. Le champ décroît en $\dfrac{1}{y^2}$, plus vite que celui d'un fil seul (en $\dfrac{1}{r}$) : vus de loin, les deux courants opposés se compensent presque.` },
            ],
            crit: String.raw`Lignes fermées autour de chaque fil avec les bons sens (0,5) ; axe $(Oy)$ ligne de champ, lignes resserrées entre les fils (0,25) ; décroissance en $\frac{1}{y^2}$ (0,25).` },
        ],
      },
      {
        t: String.raw`Conducteur cylindrique creux`,
        from: String.raw`dans l'esprit du TD5, exercices 6 et 7`,
        enonce: [
          { p: String.raw`Un tube conducteur rectiligne, infini, d'axe $(Oz)$, occupe l'espace compris entre les cylindres de rayons $R_1$ et $R_2$, avec $R_1 \lt R_2$. Il transporte un courant d'intensité $I$ dans le sens de $+\vec e_z$, avec une densité de courant $\vec j$ uniforme dans le métal. La cavité ($r \lt R_1$) est vide. On utilise les coordonnées cylindriques $(r, \theta, z)$.` },
          { svg: figTube, cap: String.raw`Vue en coupe du tube : le courant sort de la figure.` },
        ],
        q: [
          { q: String.raw`Donne la relation entre $j$ et $I$.`, pts: 0.5,
            corr: [
              { p: String.raw`$I$ est le flux de $\vec j$ à travers la section du conducteur. Le métal occupe une couronne d'aire $\pi\,(R_2^2 - R_1^2)$ et $\vec j$ y est uniforme.` },
              { f: String.raw`I = j\,\pi\,(R_2^2 - R_1^2) \qquad\Longleftrightarrow\qquad j = \frac{I}{\pi\,(R_2^2 - R_1^2)}` },
            ],
            crit: String.raw`Section $\pi(R_2^2 - R_1^2)$ (0,25) ; relation (0,25).` },
          { q: String.raw`Détermine la direction de $\vec B(M)$ et les variables dont il dépend. Peut-on utiliser le théorème d'Ampère ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Le plan contenant l'axe $(Oz)$ et $M$ est un plan de symétrie des courants : $\vec B(M)$ lui est orthogonal, donc porté par $\vec e_\theta$.`,
                String.raw`Invariance par translation selon $z$ (tube infini) et par rotation autour de $(Oz)$ : $B$ ne dépend ni de $z$ ni de $\theta$.`,
              ] },
              { f: String.raw`\vec B(M) = B_\theta(r)\,\vec e_\theta` },
              { p: String.raw`Le champ a une seule composante, qui dépend d'une variable différente de sa direction : le théorème d'Ampère est utilisable, avec un contour circulaire d'axe $(Oz)$.` },
            ],
            crit: String.raw`Plan de symétrie et champ orthogonal (0,5) ; invariances (0,25) ; Ampère utilisable avec la raison (0,25).` },
          { q: String.raw`Par le théorème d'Ampère, calcule $\vec B(M)$ dans les trois zones : $r \lt R_1$, $R_1 \lt r \lt R_2$ et $r \gt R_2$.`, pts: 2.5,
            corr: [
              { p: String.raw`Contour $\Gamma$ : cercle d'axe $(Oz)$ et de rayon $r$ passant par $M$, orienté dans le sens de $\vec e_\theta$. Avec cette orientation, un courant selon $+\vec e_z$ est compté positivement.` },
              { f: String.raw`\oint_\Gamma \vec B\cdot d\vec l = B_\theta(r)\times 2\pi r = \mu_0\,I_{\text{enlacé}}` },
              { list: [
                String.raw`$r \lt R_1$ : aucun courant ne traverse le disque de rayon $r$, $I_{\text{enlacé}} = 0$, donc $\vec B = \vec 0$ dans la cavité.`,
                String.raw`$R_1 \lt r \lt R_2$ : le disque intercepte la couronne de métal comprise entre $R_1$ et $r$, soit $I_{\text{enlacé}} = j\,\pi\,(r^2 - R_1^2) = I\,\dfrac{r^2 - R_1^2}{R_2^2 - R_1^2}$.`,
                String.raw`$r \gt R_2$ : tout le courant est enlacé, $I_{\text{enlacé}} = I$.`,
              ] },
              { f: String.raw`\vec B(R_1 \lt r \lt R_2) = \frac{\mu_0 I}{2\pi r}\,\frac{r^2 - R_1^2}{R_2^2 - R_1^2}\,\vec e_\theta \qquad\qquad \vec B(r \gt R_2) = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
              { warn: String.raw`Dans le métal, le courant enlacé ne commence qu'à $R_1$ : $j\,\pi\,(r^2 - R_1^2)$, et non $j\,\pi r^2$.` },
            ],
            crit: String.raw`Contour circulaire et circulation $2\pi r\,B_\theta$ (0,5) ; champ nul dans la cavité (0,5) ; courant enlacé dans le métal (0,5) et champ correspondant (0,5) ; champ extérieur (0,5).` },
          { q: String.raw`Le champ est-il continu en $r = R_1$ et en $r = R_2$ ? Trace l'allure de $B(r)$ et indique où le champ est maximal.`, pts: 1,
            corr: [
              { p: String.raw`En $r = R_1$, l'expression dans le métal donne $0$, comme dans la cavité. En $r = R_2$, elle donne $\dfrac{\mu_0 I}{2\pi R_2}$, comme l'expression extérieure. Le champ est continu partout : c'est normal pour un courant réparti en volume.` },
              { svg: figCourbeTube, cap: String.raw`Allure de $B(r)$, tracée pour $R_2 = 2R_1$.` },
              { p: String.raw`Le champ est nul dans la cavité, croît dans le métal, atteint son maximum $\dfrac{\mu_0 I}{2\pi R_2}$ à la surface extérieure, puis décroît en $\dfrac{1}{r}$ comme pour un fil.` },
            ],
            crit: String.raw`Continuité vérifiée aux deux rayons (0,5) ; allure et maximum en $r = R_2$ (0,5).` },
          { q: String.raw`On place sur l'axe $(Oz)$ un fil fin parcouru par un courant $I$ dans le sens de $-\vec e_z$ : le tube sert de conducteur de retour, comme dans un câble coaxial. Que devient le champ dans la cavité et à l'extérieur du tube ?`, pts: 1,
            corr: [
              { p: String.raw`Les symétries et les invariances sont inchangées : on garde $\vec B = B_\theta(r)\,\vec e_\theta$ et le même contour. Seul le courant enlacé change.` },
              { list: [
                String.raw`Dans la cavité ($0 \lt r \lt R_1$) : $I_{\text{enlacé}} = -I$, donc $\vec B = -\dfrac{\mu_0 I}{2\pi r}\,\vec e_\theta$. C'est le champ du fil central seul.`,
                String.raw`À l'extérieur ($r \gt R_2$) : $I_{\text{enlacé}} = -I + I = 0$, donc $\vec B = \vec 0$. Un câble coaxial ne crée aucun champ magnétique à l'extérieur.`,
              ] },
            ],
            crit: String.raw`Cavité : $-\frac{\mu_0 I}{2\pi r}\,\vec e_\theta$, signe compris (0,5) ; extérieur : champ nul car le courant enlacé total est nul (0,5).` },
        ],
      },
      {
        t: String.raw`Deux solénoïdes coaxiaux`,
        from: String.raw`dans l'esprit du TD5, exercice 5`,
        enonce: [
          { p: String.raw`Un solénoïde $S_1$ de rayon $R_1$ et d'axe $(Oz)$ comporte $n_1$ spires jointives par unité de longueur, parcourues par un courant $I_1$ qui tourne autour de l'axe dans le sens de $+\vec e_\theta$. Il est assez long pour être considéré comme infini. On admet que le champ magnétique d'un solénoïde infini est nul à l'extérieur de ce solénoïde.` },
          { p: String.raw`Un second solénoïde infini $S_2$, de même axe et de rayon $R_2 \gt R_1$, entoure le premier. Il comporte $n_2$ spires par unité de longueur, parcourues par un courant $I_2$.` },
          { svg: figSolenoides, cap: String.raw`Coupe des deux solénoïdes et contour rectangulaire $ABCD$ : $AB$ est à l'intérieur de $S_1$, $CD$ à l'extérieur de $S_1$.` },
          { p: String.raw`Données : $n_1 = 1000$ spires par mètre, $I_1 = 2\ \mathrm{A}$, $n_2 = 500$ spires par mètre, $\mu_0 = 4\pi\cdot 10^{-7}$ SI.` },
        ],
        q: [
          { q: String.raw`Pour $S_1$ seul : détermine la direction de $\vec B(M)$ et les variables dont il dépend.`, pts: 1,
            corr: [
              { p: String.raw`Les spires étant jointives, on assimile le solénoïde à un empilement de spires circulaires planes.` },
              { list: [
                String.raw`Le plan perpendiculaire à l'axe passant par $M$ est un plan de symétrie des courants (solénoïde infini) : $\vec B(M)$ lui est orthogonal, donc porté par $\vec e_z$.`,
                String.raw`Invariance par translation selon $z$ et par rotation autour de $(Oz)$ : $B$ ne dépend que de $r$.`,
              ] },
              { f: String.raw`\vec B(M) = B_z(r)\,\vec e_z` },
            ],
            crit: String.raw`Plan de symétrie perpendiculaire à l'axe (0,5) ; invariances (0,25) ; $\vec B = B_z(r)\,\vec e_z$ (0,25).` },
          { q: String.raw`Pour $S_1$ seul : applique le théorème d'Ampère au contour rectangulaire $ABCD$ de la figure ($AB$ de longueur $L$, parallèle à l'axe) et établis l'expression de $\vec B$ à l'intérieur. Le champ intérieur dépend-il de $r$ ?`, pts: 1.5,
            corr: [
              { p: String.raw`Circulation sur chaque côté, le contour étant parcouru dans le sens $A$, $B$, $C$, $D$ :` },
              { list: [
                String.raw`$AB$ (à l'intérieur, selon $+\vec e_z$) : $B_z(r)\times L$.`,
                String.raw`$BC$ et $DA$ (radiaux) : $\vec B$ est perpendiculaire à $d\vec l$ à l'intérieur et nul à l'extérieur, la circulation est nulle.`,
                String.raw`$CD$ (à l'extérieur) : $\vec B = \vec 0$, la circulation est nulle.`,
              ] },
              { p: String.raw`Courant enlacé : le rectangle est traversé par $n_1 L$ spires, chacune parcourue par $I_1$, dans le sens positif associé au contour (règle du tire-bouchon).` },
              { f: String.raw`B_z(r)\,L = \mu_0\,n_1\,L\,I_1 \quad\Longrightarrow\quad \vec B = \mu_0\,n_1\,I_1\,\vec e_z` },
              { p: String.raw`Le résultat ne dépend pas de la position de $AB$ : le champ est uniforme à l'intérieur du solénoïde.` },
              { warn: String.raw`Le courant enlacé est $n_1 L\,I_1$ (le nombre de spires traversant le rectangle fois $I_1$), et non $I_1$ seul.` },
            ],
            crit: String.raw`Circulation réduite au côté $AB$, les autres côtés étant justifiés (0,5) ; courant enlacé $n_1 L I_1$ (0,5) ; $\vec B = \mu_0 n_1 I_1\,\vec e_z$, uniforme (0,5).` },
          { q: String.raw`Les deux solénoïdes sont maintenant alimentés, les deux courants tournant dans le sens de $+\vec e_\theta$. Donne le champ total dans les trois zones : $r \lt R_1$, $R_1 \lt r \lt R_2$ et $r \gt R_2$.`, pts: 1,
            corr: [
              { p: String.raw`Principe de superposition. $S_1$ crée $\mu_0 n_1 I_1\,\vec e_z$ pour $r \lt R_1$ et rien ailleurs ; $S_2$ crée $\mu_0 n_2 I_2\,\vec e_z$ pour $r \lt R_2$ et rien ailleurs.` },
              { list: [
                String.raw`$r \lt R_1$ : $\vec B = \mu_0\,(n_1 I_1 + n_2 I_2)\,\vec e_z$.`,
                String.raw`$R_1 \lt r \lt R_2$ : $\vec B = \mu_0\,n_2\,I_2\,\vec e_z$.`,
                String.raw`$r \gt R_2$ : $\vec B = \vec 0$.`,
              ] },
            ],
            crit: String.raw`Principe de superposition (0,25) ; zone centrale (0,25) ; zone intermédiaire (0,25) ; extérieur (0,25).` },
          { q: String.raw`Calcule la norme du champ créé par $S_1$ seul. Quel courant $I_2$ faut-il dans $S_2$, et dans quel sens, pour annuler le champ dans la zone $r \lt R_1$ ?`, pts: 0.5,
            corr: [
              { f: String.raw`B_1 = \mu_0\,n_1\,I_1 = 4\pi\cdot 10^{-7}\times 1000\times 2 = 8\pi\cdot 10^{-4} \approx 2{,}5\cdot 10^{-3}\ \mathrm{T}` },
              { p: String.raw`Pour annuler le champ au centre, le courant de $S_2$ doit tourner en sens inverse (selon $-\vec e_\theta$) avec $n_2 I_2 = n_1 I_1$ : $I_2 = \dfrac{1000\times 2}{500} = 4\ \mathrm{A}$. Il reste alors $-2{,}5\ \mathrm{mT}$ selon $\vec e_z$ entre les deux solénoïdes.` },
            ],
            crit: String.raw`$B_1 \approx 2{,}5\ \mathrm{mT}$ (0,25) ; $I_2 = 4\ \mathrm{A}$ en sens inverse (0,25).` },
        ],
      },
    ],
    cles: {
      doc: 'em-td5',
      items: [
        { ref: String.raw`Exercice 2 : quatre fils infinis`, find: 'Exercice 2: Champ', page: 1, lvl: 1,
          why: String.raw`Tu connais le champ du fil infini et tu sais superposer des champs vectoriellement, puis contrôler le résultat par les symétries.` },
        { ref: String.raw`Exercice 5 : solénoïde infini`, find: 'Exercice 5: Champ', page: 3, lvl: 1,
          why: String.raw`Tu sais justifier la direction de $\vec B$, choisir le contour rectangulaire et retrouver $B = \mu_0 n I$, résultat à connaître par cœur.` },
        { ref: String.raw`Exercice 1 : courant angulaire`, find: 'Exercice 1: Champ', page: 1, lvl: 2,
          why: String.raw`Tu sais poser Biot et Savart sur un élément de fil, voir qu'un brin aligné avec $M$ ne crée rien, et intégrer avec les bonnes bornes.` },
        { ref: String.raw`Exercice 3 : spire sur son axe`, find: 'Exercice 3. Champ B', page: 2, lvl: 2,
          why: String.raw`Tu sais utiliser les symétries pour ne garder que la composante axiale et intégrer Biot et Savart sur une spire.` },
        { ref: String.raw`Exercice 7 : câble coaxial`, find: 'Exercice 7: Champ', page: 4, lvl: 2,
          why: String.raw`Tu sais appliquer Ampère zone par zone avec un courant enlacé partiel (densité uniforme), tracer $B(r)$ et discuter la continuité. Il contient l'exercice 6.` },
        { ref: String.raw`Exercice 8 : tore de section rectangulaire`, find: 'Exercice 8 : Champ', page: 5, lvl: 3,
          why: String.raw`Tu sais adapter les symétries et le contour d'Ampère à une géométrie moins guidée, et dire où le champ est nul.` },
      ],
    },
  },
};

// Détail pas à pas du DS blanc em-td1 (charges et champ de Coulomb).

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
const area = (d, c = ACC, extra = '') => `<path d="${d}" fill="${c}" fill-opacity="0.18" stroke="none"${extra ? ' ' + extra : ''}/>`;
const dot = (cx, cy, c = C) => `<circle cx="${cx}" cy="${cy}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;

// ---------- schémas ----------
// Exercice 1 : la tige découpée en tranches dx
const S_TIGE = svg(460, 160,
  arrow(30, 100, 430, 100)
  + `<rect x="70" y="96" width="300" height="8" fill="${ACC}" fill-opacity="0.4" stroke="${ACC}" stroke-width="1.6"/>`
  + ln(70, 88, 70, 112) + ln(370, 88, 370, 112)
  + `<rect x="244" y="86" width="14" height="28" fill="${SUN}" fill-opacity="0.4" stroke="${SUN}" stroke-width="1.6"/>`
  + ln(251, 82, 251, 58, SUN)
  + tx(251, 48, it('dq') + ' = λ(' + it('x') + ') ' + it('dx'), 'middle', SUN)
  + tx(251, 134, it('x'), 'middle') + tx(70, 134, it('O'), 'middle') + tx(370, 134, it('L'), 'middle') + tx(438, 104, it('x'))
  + tx(70, 76, 'λ = 0', 'middle') + tx(370, 76, 'λ = λ' + sub('0'), 'middle'));

// Exercice 1 : la charge est l'aire sous la courbe de λ(x)
const S_TRIANGLE = svg(420, 200,
  arrow(60, 160, 390, 160) + arrow(60, 160, 60, 18)
  + area('M60 160 L320 160 L320 50 Z')
  + ln(60, 160, 320, 50, ACC)
  + ln(60, 50, 320, 50, C, DASH) + ln(320, 50, 320, 160, C, DASH)
  + tx(52, 54, 'λ' + sub('0'), 'end') + tx(320, 178, it('L'), 'middle') + tx(52, 178, '0', 'end')
  + tx(396, 164, it('x')) + tx(70, 24, 'λ(' + it('x') + ')')
  + tx(250, 140, 'aire = ' + it('Q') + sub('1'), 'middle', ACC)
  + tx(150, 80, 'rectangle λ' + sub('0') + ' ' + it('L'), 'middle'));

// Exercice 1 : élément d'arc sur le demi-cercle
const S_ARC = svg(400, 250,
  arrow(140, 125, 290, 125) + arrow(140, 240, 140, 10)
  + path('M140 215 A90 90 0 0 0 140 35', ACC)
  + ln(140, 125, 217.9, 80, C, DASH) + ln(140, 125, 191.6, 51.3, C, DASH)
  + path('M217.9 80 A90 90 0 0 0 191.6 51.3', SUN)
  + dot(217.9, 80, SUN) + dot(191.6, 51.3, SUN)
  + tx(177, 95, it('d') + 'θ', 'middle')
  + tx(198, 116, it('a'))
  + tx(222, 58, it('dl') + ' = ' + it('a') + ' ' + it('d') + 'θ', 'start', SUN)
  + tx(296, 129, it('x')) + tx(150, 18, it('y')) + tx(132, 141, it('O'), 'end')
  + tx(130, 222, 'θ = −π/2', 'end') + tx(130, 40, 'θ = +π/2', 'end'));

// Exercice 1 : x / a sur un intervalle symétrique
const S_IMPAIR = svg(420, 220,
  arrow(40, 110, 390, 110) + arrow(210, 205, 210, 15)
  + area('M210 110 L330 110 L330 50 Z') + area('M210 110 L90 110 L90 170 Z', SUN)
  + ln(90, 170, 330, 50, ACC)
  + ln(90, 110, 90, 170, C, DASH) + ln(330, 110, 330, 50, C, DASH)
  + tx(90, 100, '−' + it('a') + '/2', 'middle') + tx(330, 128, it('a') + '/2', 'middle')
  + tx(300, 100, '+', 'middle', ACC) + tx(120, 130, '−', 'middle', SUN)
  + tx(340, 44, it('x') + ' / ' + it('a'), 'start', ACC)
  + tx(396, 114, it('x')) + tx(220, 128, it('O')));

// Exercice 2 : élément de surface sur la couronne
const S_DS = svg(440, 240,
  area('M60 120 a90 90 0 1 0 180 0 a90 90 0 1 0 -180 0 M105 120 a45 45 0 1 0 90 0 a45 45 0 1 0 -90 0', ACC, 'fill-rule="evenodd"')
  + circ(150, 120, 90, ACC) + circ(150, 120, 45, ACC)
  + arrow(150, 120, 272, 120) + arrow(150, 120, 150, 10)
  + ln(150, 120, 118.2, 151.8) + ln(150, 120, 72.1, 75)
  + ln(150, 120, 215, 82.5, C, DASH) + ln(150, 120, 198.2, 62.5, C, DASH)
  + area('M202 90 L215 82.5 A75 75 0 0 0 198.2 62.5 L188.6 74 A60 60 0 0 1 202 90 Z', SUN)
  + path('M202 90 L215 82.5 A75 75 0 0 0 198.2 62.5 L188.6 74 A60 60 0 0 1 202 90 Z', SUN)
  + dot(150, 120)
  + tx(278, 124, it('x')) + tx(160, 18, it('y')) + tx(156, 137, it('O'))
  + tx(126, 131, it('a'), 'middle') + tx(100, 83, '2' + it('a'), 'middle')
  + tx(296, 60, it('dS') + ' = ' + it('r') + ' ' + it('dr') + ' ' + it('d') + 'θ', 'start', SUN)
  + tx(296, 84, 'côté radial : ' + it('dr'))
  + tx(296, 104, 'côté arrondi : ' + it('r') + ' ' + it('d') + 'θ')
  + tx(296, 160, it('r') + ' de ' + it('a') + ' à 2' + it('a'))
  + tx(296, 180, 'θ de 0 à 2π'));

// Exercice 2 : cos²θ sur un tour
const S_COS2 = (() => {
  let d = 'M40 60';
  for (let i = 1; i <= 72; i++) { const th = i * Math.PI / 36; d += ` L${n1(40 + 5 * i)} ${n1(160 - 100 * Math.cos(th) ** 2)}`; }
  return svg(460, 200,
    area(d + ' L400 160 L40 160 Z')
    + arrow(40, 160, 432, 160) + arrow(40, 160, 40, 18)
    + path(d, ACC)
    + ln(40, 110, 400, 110, SUN, DASH)
    + tx(32, 64, '1', 'end') + tx(32, 114, '1/2', 'end') + tx(32, 178, '0', 'end')
    + tx(220, 178, 'π', 'middle') + tx(400, 178, '2π', 'middle') + tx(440, 164, 'θ')
    + tx(246, 50, 'cos²θ', 'start', ACC)
    + tx(310, 102, 'moyenne 1/2', 'middle', SUN));
})();

// Exercice 3 : les trois faces chargées du cylindre
const S_FACES = svg(470, 250,
  ell(190, 60, 80, 20, ACC)
  + path('M110 190 A80 20 0 0 0 270 190', ACC) + path('M110 190 A80 20 0 0 1 270 190', ACC, DASH)
  + ln(110, 60, 110, 190, SUN) + ln(270, 60, 270, 190, SUN)
  + ln(190, 190, 190, 60, C, DASH) + arrow(190, 60, 190, 12)
  + ln(190, 60, 270, 60) + dot(190, 190)
  + tx(200, 20, it('z')) + tx(228, 54, it('R'), 'middle') + tx(180, 186, it('O'), 'end')
  + tx(100, 130, it('h'), 'end')
  + tx(284, 64, 'base du haut : π' + it('R') + '²', 'start', ACC)
  + tx(284, 130, 'surface latérale : 2π' + it('R') + it('h'), 'start', SUN)
  + tx(284, 196, 'base du bas : π' + it('R') + '²', 'start', ACC));

// Exercice 4 : coquille sphérique
const S_COQUILLE = svg(450, 230,
  circ(130, 115, 90)
  + area('M67 115 a63 63 0 1 0 126 0 a63 63 0 1 0 -126 0 M75 115 a55 55 0 1 0 110 0 a55 55 0 1 0 -110 0', SUN, 'fill-rule="evenodd"')
  + circ(130, 115, 63, SUN) + circ(130, 115, 55, SUN)
  + ln(130, 115, 185, 115) + ln(130, 115, 66.4, 178.6, C, DASH)
  + dot(130, 115)
  + tx(158, 109, it('r'), 'middle') + tx(90, 138, it('R'), 'end') + tx(124, 108, it('O'), 'end')
  + tx(250, 70, 'coquille de rayon ' + it('r') + ',', 'start', SUN)
  + tx(250, 88, 'épaisseur ' + it('dr'), 'start', SUN)
  + tx(250, 122, 'aire : 4π' + it('r') + '²')
  + tx(250, 142, 'volume : 4π' + it('r') + '² ' + it('dr'))
  + tx(250, 162, it('dq') + ' = ρ(' + it('r') + ') 4π' + it('r') + '² ' + it('dr')));

// Exercice 4 : boule et sphère creuse
const S_DEUX = svg(450, 240,
  `<circle cx="130" cy="120" r="50" fill="${ACC}" fill-opacity="0.18" stroke="${ACC}" stroke-width="1.6"/>`
  + circ(130, 120, 100, SUN)
  + ln(130, 120, 180, 120) + ln(130, 120, 59.3, 49.3, C, DASH)
  + dot(130, 120)
  + tx(155, 114, it('R'), 'middle') + tx(84, 64, '2' + it('R')) + tx(124, 138, it('O'), 'end')
  + tx(250, 70, 'boule de rayon ' + it('R') + ' :', 'start', ACC)
  + tx(250, 90, it('Q') + ' = πρ' + sub('0') + ' ' + it('R') + '³ / 3, positive')
  + tx(250, 140, 'sphère creuse, rayon 2' + it('R') + ' :', 'start', SUN)
  + tx(250, 160, it('Q') + sub('s') + ' = σ × 4π(2' + it('R') + ')²'));

// Exercice 4 : demi-boule du haut vue en coupe
const S_DEMI = svg(450, 215,
  area('M40 170 A110 110 0 0 1 260 170 Z')
  + path('M40 170 A110 110 0 0 1 260 170', ACC)
  + ln(20, 170, 280, 170) + arrow(150, 170, 150, 22)
  + ln(150, 170, 201.4, 108.7) + dot(201.4, 108.7) + dot(150, 170)
  + path('M150 140 A30 30 0 0 1 169.3 147')
  + tx(156, 133, 'θ') + tx(208, 104, it('M')) + tx(190, 146, it('r'))
  + tx(160, 30, it('z')) + tx(140, 58, 'θ = 0', 'end') + tx(150, 190, it('O'), 'middle') + tx(230, 190, it('R'), 'middle')
  + tx(290, 174, 'plan ' + it('xOy') + ' : θ = π/2')
  + tx(290, 70, it('r') + ' de 0 à ' + it('R'))
  + tx(290, 90, 'θ de 0 à π/2')
  + tx(290, 110, 'φ de 0 à 2π (tour complet)'));

// Exercice 5 : forces entre A et B
const S_FORCES = svg(460, 160,
  arrow(30, 90, 430, 90)
  + arrow(120, 90, 185, 90, ACC) + arrow(340, 90, 275, 90, SUN)
  + dot(120, 90, ACC) + dot(340, 90, SUN)
  + tx(120, 112, it('A') + ', +' + it('q'), 'middle', ACC) + tx(340, 112, it('B') + ', −' + it('q'), 'middle', SUN)
  + tx(160, 76, vec('F') + sub('B/A'), 'middle', ACC) + tx(300, 76, vec('F') + sub('A/B'), 'middle', SUN)
  + ln(120, 132, 340, 132) + ln(120, 126, 120, 138) + ln(340, 126, 340, 138)
  + tx(230, 150, it('d') + ' = ' + it('AB') + ' = 2' + it('a'), 'middle')
  + arrow(380, 40, 425, 40) + tx(402, 30, vec('u') + sub('x'), 'middle') + tx(438, 94, it('x')));

// Exercice 5 : les deux champs en O
const S_CHAMPS_O = svg(460, 150,
  arrow(30, 80, 430, 80)
  + dot(120, 80, ACC) + dot(340, 80, SUN) + dot(230, 80)
  + arrow(230, 66, 295, 66, ACC) + arrow(230, 94, 295, 94, SUN)
  + tx(262, 52, vec('E') + sub('A'), 'middle', ACC)
  + tx(262, 116, vec('E') + sub('B'), 'middle', SUN)
  + tx(120, 104, it('A') + ', +' + it('q'), 'middle', ACC) + tx(340, 104, it('B') + ', −' + it('q'), 'middle', SUN)
  + tx(222, 104, it('O'), 'end') + tx(438, 84, it('x'))
  + tx(175, 70, it('a'), 'middle') + tx(318, 70, it('a'), 'middle'));

// Exercice 5 : géométrie (mode 'geo'), somme des champs (mode 'champs'), force sur q' (mode 'force')
const figCharges = (mode) => svg(460, 245,
  arrow(40, 180, 425, 180) + arrow(230, 225, 230, 12)
  + ln(120, 180, 230, 70, C, DASH) + ln(340, 180, 230, 70, C, DASH)
  + dot(120, 180, ACC) + dot(340, 180, SUN) + dot(230, 70) + dot(230, 180)
  + tx(120, 202, it('A') + ' (−' + it('a') + ', 0)', 'middle') + tx(340, 202, it('B') + ' (' + it('a') + ', 0)', 'middle')
  + tx(120, 166, '+' + it('q'), 'middle', ACC) + tx(340, 166, '−' + it('q'), 'middle', SUN)
  + tx(220, 196, it('O'), 'end') + tx(432, 184, it('x')) + tx(240, 20, it('y'))
  + (mode === 'geo'
    ? path('M218 180 L218 168 L230 168')
      + tx(220, 66, it('M') + ' (0, ' + it('a') + ')', 'end')
      + tx(175, 174, it('a'), 'middle') + tx(285, 174, it('a'), 'middle') + tx(238, 130, it('a'))
      + tx(164, 116, it('a') + '√2', 'end') + tx(296, 116, it('a') + '√2')
    : mode === 'champs'
      ? ln(265.4, 34.6, 265.4, 105.4, C, DASH) + ln(265.4, 34.6, 300.7, 70, C, DASH) + ln(265.4, 105.4, 300.7, 70, C, DASH)
        + arrow(230, 70, 265.4, 34.6, ACC) + arrow(230, 70, 265.4, 105.4, SUN) + arrow(230, 70, 300.7, 70)
        + tx(270, 30, vec('E') + sub('A'), 'start', ACC) + tx(222, 114, vec('E') + sub('B'), 'end', SUN)
        + tx(308, 74, vec('E') + '(' + it('M') + ')') + tx(220, 62, it('M'), 'end')
      : arrow(230, 70, 300, 70) + arrow(230, 70, 160, 70, SUN)
        + tx(308, 74, vec('E') + '(' + it('M') + ')') + tx(152, 74, vec('F'), 'end', SUN)
        + tx(238, 56, it('M') + ', ' + it('q') + '′ négative')));

export default {
  'em-td1': {
    // ================= Exercice 1 : fils chargés et pavé =================
    '0.0': [
      { t: String.raw`L'unité de $\lambda_0$ : on la lit dans la formule`, b: [
        { p: String.raw`Rappel du cours : une densité linéique $\lambda$ est une charge par mètre de fil, en $\mathrm{C\cdot m^{-1}}$ ($dq = \lambda\,dl$).` },
        { p: String.raw`Dans $\lambda(x) = \lambda_0\,\dfrac{x}{L}$, le rapport $\dfrac{x}{L}$ est une longueur divisée par une longueur : il n'a pas d'unité. Donc $\lambda_0$ a la même unité que $\lambda$ : $\mathrm{C\cdot m^{-1}}$.` },
      ] },
      { t: String.raw`Découper la tige en petites tranches`, b: [
        { p: String.raw`La densité change le long de la tige (nulle en $O$, égale à $\lambda_0$ au bout). Tu ne peux donc pas écrire « densité fois longueur ». Tu découpes la tige en tranches de largeur $dx$, assez petites pour que $\lambda$ y soit constante.` },
        { svg: S_TIGE, cap: String.raw`La tranche située à l'abscisse $x$ porte la petite charge $dq = \lambda(x)\,dx$.` },
        { p: String.raw`Sur une tige posée sur l'axe $Ox$, la longueur élémentaire est $dl = dx$. La tige va de $x = 0$ à $x = L$ : ce sont les bornes.` },
        { f: String.raw`Q_1 = \int dq = \int_0^L \lambda_0\,\frac{x}{L}\,dx` },
      ] },
      { t: String.raw`Calculer l'intégrale, une opération par ligne`, b: [
        { p: String.raw`Tu sors les constantes $\lambda_0$ et $\dfrac1L$ :` },
        { f: String.raw`Q_1 = \frac{\lambda_0}{L}\int_0^L x\,dx` },
        { p: String.raw`Une primitive de $x$ est $\dfrac{x^2}{2}$. Tu l'évalues en $L$, puis en $0$, et tu soustrais :` },
        { f: String.raw`Q_1 = \frac{\lambda_0}{L}\left[\frac{x^2}{2}\right]_0^L = \frac{\lambda_0}{L}\left(\frac{L^2}{2} - 0\right) = \frac{\lambda_0 L}{2}` },
      ] },
      { t: String.raw`Contrôle : unité et aire sous la courbe`, b: [
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-1}}\times\mathrm{m} = \mathrm{C}$. C'est bien une charge.` },
        { svg: S_TRIANGLE, cap: String.raw`$Q_1$ est l'aire sous la droite $\lambda(x)$ : un triangle de base $L$ et de hauteur $\lambda_0$, donc la moitié du rectangle $\lambda_0 L$.` },
        { p: String.raw`Le rectangle $\lambda_0 L$ serait la charge d'une tige uniforme de densité $\lambda_0$. Ici tu en trouves la moitié : la densité moyenne de la tige est $\dfrac{\lambda_0}{2}$.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`La longueur d'un petit arc de cercle`, b: [
        { p: String.raw`Sur le demi-cercle, la distance au centre ne change pas ($r = a$). Seul l'angle $\theta$ varie. Quand il augmente de $d\theta$, le point avance d'un petit arc.` },
        { svg: S_ARC, cap: String.raw`Un arc de cercle vaut rayon fois angle (en radians) : ici $dl = a\,d\theta$.` },
        { p: String.raw`C'est le déplacement élémentaire des coordonnées polaires (cours 0) avec $dr = 0$ : il ne reste que $r\,d\theta = a\,d\theta$.` },
      ] },
      { t: String.raw`Poser l'intégrale avec les bornes de l'énoncé`, b: [
        { p: String.raw`Le morceau d'arc repéré par $\theta$ porte $dq = \lambda(\theta)\,dl = \lambda_0\cos\theta\times a\,d\theta$. Le demi-cercle est décrit quand $\theta$ va de $-\dfrac{\pi}{2}$ à $+\dfrac{\pi}{2}$.` },
        { f: String.raw`Q_2 = \int_{-\pi/2}^{+\pi/2} \lambda_0\cos\theta\;a\,d\theta = \lambda_0\,a\int_{-\pi/2}^{+\pi/2}\cos\theta\,d\theta` },
      ] },
      { t: String.raw`Calculer l'intégrale du cosinus`, b: [
        { p: String.raw`Une primitive de $\cos\theta$ est $\sin\theta$ :` },
        { f: String.raw`\int_{-\pi/2}^{+\pi/2}\cos\theta\,d\theta = \big[\sin\theta\big]_{-\pi/2}^{+\pi/2}` },
        { f: String.raw`= \sin\left(\frac{\pi}{2}\right) - \sin\left(-\frac{\pi}{2}\right) = 1 - (-1) = 2` },
        { f: String.raw`Q_2 = \lambda_0\,a\times 2 = 2\lambda_0\,a` },
        { warn: String.raw`Attention au signe : $\sin\left(-\frac{\pi}{2}\right) = -1$, et tu soustrais ce $-1$. Le résultat est $2$, pas $0$.` },
      ] },
      { t: String.raw`Contrôle : unité et comparaison avec le cas uniforme`, b: [
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-1}}\times\mathrm{m} = \mathrm{C}$.` },
        { p: String.raw`Un demi-cercle uniforme de densité $\lambda_0$ porterait $\lambda_0\times\pi a \approx 3{,}14\,\lambda_0 a$. Ici $\cos\theta \le 1$ partout, et il s'annule aux deux bouts : tu dois trouver moins. C'est le cas, $2\lambda_0 a$ est inférieur à $\pi\lambda_0 a$.` },
        { warn: String.raw`Écrire $Q_2 = \lambda_0\times\pi a$ revient à oublier le $\cos\theta$. Avec une densité non uniforme, la densité reste dans l'intégrale.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`L'unité de $\rho_0$`, b: [
        { p: String.raw`Une densité volumique $\rho$ est en $\mathrm{C\cdot m^{-3}}$ ($dq = \rho\,d\tau$). Dans la formule, $\dfrac{x}{a}$ est sans unité et un sinus aussi (son argument $\dfrac{\pi y}{b}$ est un nombre). Donc $\rho_0$ est en $\mathrm{C\cdot m^{-3}}$.` },
      ] },
      { t: String.raw`Poser l'intégrale triple et la couper en trois`, b: [
        { p: String.raw`Pavé : coordonnées cartésiennes, avec $d\tau = dx\,dy\,dz$. Les bornes sont celles de l'énoncé : $x$ de $0$ à $a$, $y$ de $0$ à $b$, $z$ de $0$ à $c$.` },
        { f: String.raw`Q_3 = \iiint \rho\,d\tau = \int_0^c\!\!\int_0^b\!\!\int_0^a \rho_0\,\frac{x}{a}\,\sin\left(\frac{\pi y}{b}\right)dx\,dy\,dz` },
        { p: String.raw`La densité est un produit : une fonction de $x$ seul, fois une fonction de $y$ seul (et rien en $z$). Les bornes sont des constantes. Dans ce cas l'intégrale triple est le produit de trois intégrales simples :` },
        { f: String.raw`Q_3 = \rho_0\int_0^a \frac{x}{a}\,dx\;\times\int_0^b \sin\left(\frac{\pi y}{b}\right)dy\;\times\int_0^c dz` },
      ] },
      { t: String.raw`Les intégrales en $x$ et en $z$`, b: [
        { f: String.raw`\int_0^a \frac{x}{a}\,dx = \frac1a\left[\frac{x^2}{2}\right]_0^a = \frac1a\times\frac{a^2}{2} = \frac{a}{2}` },
        { f: String.raw`\int_0^c dz = \big[z\big]_0^c = c` },
      ] },
      { t: String.raw`L'intégrale en $y$ : primitive d'un sinus`, b: [
        { p: String.raw`Tu cherches une fonction dont la dérivée est $\sin\left(\dfrac{\pi y}{b}\right)$. Essaie $\cos\left(\dfrac{\pi y}{b}\right)$ : sa dérivée est $-\dfrac{\pi}{b}\sin\left(\dfrac{\pi y}{b}\right)$. Il faut donc diviser par $-\dfrac{\pi}{b}$, c'est-à-dire multiplier par $-\dfrac{b}{\pi}$.` },
        { f: String.raw`\int_0^b \sin\left(\frac{\pi y}{b}\right)dy = \left[-\frac{b}{\pi}\cos\left(\frac{\pi y}{b}\right)\right]_0^b = -\frac{b}{\pi}\big(\cos\pi - \cos 0\big)` },
        { f: String.raw`= -\frac{b}{\pi}\big(-1 - 1\big) = \frac{2b}{\pi}` },
      ] },
      { t: String.raw`Le produit final et son contrôle`, b: [
        { f: String.raw`Q_3 = \rho_0\times\frac{a}{2}\times\frac{2b}{\pi}\times c = \frac{\rho_0\,a\,b\,c}{\pi}`, n: String.raw`Le $2$ du haut simplifie le $2$ du bas.` },
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-3}}\times\mathrm{m^3} = \mathrm{C}$. Ordre de grandeur : $\dfrac{x}{a}$ et le sinus sont compris entre $0$ et $1$ dans tout le pavé, donc $Q_3$ doit être positive et inférieure à $\rho_0\,abc$. C'est bien le cas, puisque $\dfrac1\pi \approx 0{,}32$.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Ce qui change : seulement les bornes`, b: [
        { p: String.raw`La formule de $\rho$ est la même, donc la séparation en trois intégrales tient toujours. Tu remplaces juste les bornes :` },
        { f: String.raw`Q = \rho_0\int_{-a/2}^{+a/2} \frac{x}{a}\,dx\;\times\int_{-b/2}^{+b/2} \sin\left(\frac{\pi y}{b}\right)dy\;\times\int_{-c/2}^{+c/2} dz` },
      ] },
      { t: String.raw`L'intégrale en $x$ est nulle`, b: [
        { f: String.raw`\int_{-a/2}^{+a/2} \frac{x}{a}\,dx = \left[\frac{x^2}{2a}\right]_{-a/2}^{+a/2} = \frac{1}{2a}\left(\frac{a^2}{4} - \frac{a^2}{4}\right) = 0`, n: String.raw`Le carré efface le signe : $\left(-\frac a2\right)^2 = \left(\frac a2\right)^2 = \frac{a^2}{4}$.` },
        { svg: S_IMPAIR, cap: String.raw`$\dfrac{x}{a}$ est une fonction impaire : sur un intervalle symétrique, l'aire négative compense exactement l'aire positive.` },
      ] },
      { t: String.raw`Un seul facteur nul suffit`, b: [
        { p: String.raw`$Q$ est un produit de trois intégrales. Dès que l'une vaut $0$, le produit vaut $0$, sans calculer les autres :` },
        { f: String.raw`Q = \rho_0\times 0\times(\dots)\times(\dots) = 0` },
        { p: String.raw`Pour info, l'intégrale en $y$ est nulle elle aussi (le sinus est impair), et celle en $z$ vaut $c$.` },
      ] },
      { t: String.raw`Ce qu'il faut conclure`, b: [
        { p: String.raw`Physiquement : du côté $x \lt 0$ la densité est de signe opposé à celle du point symétrique côté $x \gt 0$. Le pavé porte autant de charges négatives que de charges positives.` },
        { p: String.raw`Le pavé a la même taille qu'à la question précédente, et pourtant sa charge passe de $\dfrac{\rho_0\,abc}{\pi}$ à $0$. Conclusion (c'est celle de l'exercice 2 du TD1) : une densité non uniforme est une formule écrite dans un repère. Si tu déplaces l'origine sans réécrire la formule, tu décris un autre objet chargé. Seule une densité uniforme donne la même charge quelle que soit l'origine.` },
      ] },
    ],

    // ================= Exercice 2 : couronne =================
    '1.0': [
      { t: String.raw`Unité de $\sigma_0$ et choix des coordonnées`, b: [
        { p: String.raw`Une densité surfacique est une charge par mètre carré : $\sigma_0$ est en $\mathrm{C\cdot m^{-2}}$ ($dq = \sigma\,dS$).` },
        { p: String.raw`La couronne est limitée par deux cercles centrés sur $O$ : sa frontière s'écrit simplement avec $r$ ($r = a$ et $r = 2a$). Tu prends donc les coordonnées cylindriques, dans le plan $z = 0$.` },
      ] },
      { t: String.raw`L'élément de surface et ses bornes`, b: [
        { svg: S_DS, cap: String.raw`Le petit morceau de couronne est presque un rectangle : un côté $dr$, un côté $r\,d\theta$.` },
        { p: String.raw`Son aire est le produit des deux côtés : $dS = r\,dr\,d\theta$. Pour couvrir toute la couronne, $r$ va du bord du trou au bord extérieur ($a$ à $2a$) et $\theta$ fait un tour complet ($0$ à $2\pi$).` },
        { warn: String.raw`Le côté arrondi vaut $r\,d\theta$, pas $d\theta$ (un angle n'est pas une longueur). Le $r$ de $dS$ ne disparaît jamais.` },
      ] },
      { t: String.raw`Calculer l'intégrale double`, b: [
        { p: String.raw`$\sigma_0$ est constante : elle sort. Les bornes sont constantes : tu sépares $r$ et $\theta$.` },
        { f: String.raw`Q_a = \sigma_0\int_0^{2\pi}d\theta\;\times\int_a^{2a} r\,dr` },
        { f: String.raw`\int_0^{2\pi}d\theta = 2\pi` },
        { f: String.raw`\int_a^{2a} r\,dr = \left[\frac{r^2}{2}\right]_a^{2a} = \frac{(2a)^2 - a^2}{2} = \frac{4a^2 - a^2}{2} = \frac{3a^2}{2}` },
        { f: String.raw`Q_a = \sigma_0\times 2\pi\times\frac{3a^2}{2} = 3\pi\sigma_0\,a^2` },
      ] },
      { t: String.raw`Contrôle par la géométrie`, b: [
        { p: String.raw`La densité est uniforme, donc $Q_a$ doit valoir $\sigma_0$ fois l'aire de la couronne. Cette aire est celle du grand disque moins celle du trou :` },
        { f: String.raw`\pi(2a)^2 - \pi a^2 = 4\pi a^2 - \pi a^2 = 3\pi a^2` },
        { p: String.raw`Tu retrouves $3\pi\sigma_0 a^2$. Unité : $\mathrm{C\cdot m^{-2}}\times\mathrm{m^2} = \mathrm{C}$.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`La densité entre dans l'intégrale`, b: [
        { p: String.raw`Même couronne, mêmes bornes, même $dS$ (figure de la question précédente). Mais $\sigma$ dépend de $r$ : elle ne sort plus de l'intégrale. Tu écris la petite charge :` },
        { f: String.raw`dq = \sigma(r)\,dS = \sigma_0\,\frac{a}{r}\times r\,dr\,d\theta = \sigma_0\,a\,dr\,d\theta`, n: String.raw`Le $r$ de $dS$ simplifie le $\frac1r$ de la densité.` },
      ] },
      { t: String.raw`Calculer`, b: [
        { p: String.raw`Il ne reste que des constantes à intégrer :` },
        { f: String.raw`Q_b = \sigma_0\,a\int_0^{2\pi}d\theta\;\times\int_a^{2a}dr = \sigma_0\,a\times 2\pi\times\big[r\big]_a^{2a}` },
        { f: String.raw`Q_b = \sigma_0\,a\times 2\pi\times(2a - a) = 2\pi\sigma_0\,a^2` },
      ] },
      { t: String.raw`Contrôle : comparer à $Q_a$`, b: [
        { p: String.raw`Sur la couronne, $r \ge a$, donc $\dfrac{a}{r} \le 1$ : la densité vaut $\sigma_0$ au bord du trou et descend à $\dfrac{\sigma_0}{2}$ au bord extérieur. La charge doit être comprise entre la moitié de $Q_a$ et $Q_a$, soit entre $1{,}5\,\pi\sigma_0 a^2$ et $3\pi\sigma_0 a^2$. Avec $2\pi\sigma_0 a^2$, c'est cohérent.` },
        { warn: String.raw`Tu connais peut-être par coeur $2\pi\sigma_0 a^2$ pour le disque plein du TD (avec $r$ de $0$ à $a$). Ici le résultat a la même forme par hasard : la largeur de la couronne, $2a - a$, vaut aussi $a$. Refais toujours le calcul avec les bornes du sujet.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`Écrire $dq$ et séparer les variables`, b: [
        { p: String.raw`Toujours la même couronne et le même $dS = r\,dr\,d\theta$. Tu multiplies la densité par $dS$ :` },
        { f: String.raw`dq = \sigma_0\,\frac{r}{a}\cos^2\theta\times r\,dr\,d\theta = \frac{\sigma_0}{a}\,r^2\cos^2\theta\,dr\,d\theta` },
        { p: String.raw`Tu obtiens une fonction de $r$ seul fois une fonction de $\theta$ seul, avec des bornes constantes : l'intégrale double est un produit.` },
        { f: String.raw`Q_c = \frac{\sigma_0}{a}\int_a^{2a} r^2\,dr\;\times\int_0^{2\pi}\cos^2\theta\,d\theta` },
        { warn: String.raw`Le $r$ de la densité et le $r$ de $dS$ se multiplient : tu intègres $r^2$, pas $r$.` },
      ] },
      { t: String.raw`L'intégrale radiale`, b: [
        { p: String.raw`Une primitive de $r^2$ est $\dfrac{r^3}{3}$. Pense que $(2a)^3 = 8a^3$.` },
        { f: String.raw`\int_a^{2a} r^2\,dr = \left[\frac{r^3}{3}\right]_a^{2a} = \frac{(2a)^3 - a^3}{3} = \frac{8a^3 - a^3}{3} = \frac{7a^3}{3}` },
      ] },
      { t: String.raw`L'intégrale angulaire : linéariser $\cos^2\theta$`, b: [
        { p: String.raw`Tu ne connais pas de primitive directe de $\cos^2\theta$. Tu utilises la formule de linéarisation (même méthode que pour $\sin^2\theta$ dans l'exercice 3 du TD1) : $\cos^2\theta = \dfrac{1 + \cos(2\theta)}{2}$.` },
        { f: String.raw`\int_0^{2\pi}\cos^2\theta\,d\theta = \frac12\int_0^{2\pi}d\theta + \frac12\int_0^{2\pi}\cos(2\theta)\,d\theta` },
        { f: String.raw`= \frac12\times 2\pi + \frac12\left[\frac{\sin(2\theta)}{2}\right]_0^{2\pi} = \pi + \frac12\times\frac{\sin(4\pi) - \sin 0}{2} = \pi + 0 = \pi` },
        { svg: S_COS2, cap: String.raw`Sur un tour, $\cos^2\theta$ oscille entre $0$ et $1$ autour de sa moyenne $\dfrac12$ : l'aire vaut $\dfrac12\times 2\pi = \pi$.` },
      ] },
      { t: String.raw`Le produit final et son contrôle`, b: [
        { f: String.raw`Q_c = \frac{\sigma_0}{a}\times\frac{7a^3}{3}\times\pi = \frac{7\pi\sigma_0\,a^2}{3}`, n: String.raw`$\frac{a^3}{a} = a^2$.` },
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-2}}\times\mathrm{m^2} = \mathrm{C}$. Signe : $\cos^2\theta \ge 0$, la densité n'est jamais négative, donc $Q_c$ est positive.` },
        { warn: String.raw`L'intégrale de $\cos^2\theta$ sur un tour vaut $\pi$. Elle ne vaut pas $0$ (c'est $\cos\theta$ qui donne $0$) ni $2\pi$ (c'est la fonction constante $1$).` },
      ] },
    ],

    // ================= Exercice 3 : cylindre =================
    '2.0': [
      { t: String.raw`Densité uniforme : il suffit de compter les surfaces`, b: [
        { p: String.raw`Rappel du cours : avec une densité uniforme, $Q$ = densité fois surface chargée. Pas d'intégrale à poser, mais il faut la bonne surface. L'énoncé dit « toute la surface du cylindre » : le tour et les deux couvercles.` },
        { svg: S_FACES, cap: String.raw`Un cylindre plein a trois faces : la surface latérale et deux bases.` },
      ] },
      { t: String.raw`L'aire de chaque face`, b: [
        { list: [
          String.raw`Surface latérale : si tu la déroules, c'est un rectangle de largeur le périmètre $2\pi R$ et de hauteur $h$. Aire $2\pi R h$.`,
          String.raw`Chaque base est un disque de rayon $R$ : aire $\pi R^2$. Il y en a deux, soit $2\pi R^2$.`,
        ] },
        { f: String.raw`S = 2\pi R h + 2\pi R^2` },
      ] },
      { t: String.raw`La charge, puis la forme factorisée`, b: [
        { f: String.raw`Q = \sigma_0\,S = \sigma_0\left(2\pi R h + 2\pi R^2\right)` },
        { p: String.raw`Les deux termes contiennent $2\pi R$ : tu le mets en facteur.` },
        { f: String.raw`Q = 2\pi\sigma_0\,R\,(h + R) = 2\pi\sigma_0\,R\,(R + h)` },
        { p: String.raw`Unité : $R\,(R + h)$ est en $\mathrm{m^2}$, et $\mathrm{C\cdot m^{-2}}\times\mathrm{m^2} = \mathrm{C}$.` },
        { warn: String.raw`Oublier les deux bases est l'erreur la plus fréquente. Dans le TD, on précise que le résultat change si seule la paroi latérale est chargée : lis toujours quelle surface l'énoncé charge.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`L'unité de $\rho_0$`, b: [
        { p: String.raw`$\dfrac{r}{R}$ et $\dfrac{z}{h}$ sont des rapports de longueurs, sans unité. Donc $\rho_0$ a l'unité de $\rho$ : $\mathrm{C\cdot m^{-3}}$.` },
      ] },
      { t: String.raw`Poser l'intégrale en cylindriques`, b: [
        { p: String.raw`Cylindre : coordonnées cylindriques, $d\tau = r\,dr\,d\theta\,dz$. Le cylindre plein de la figure précédente est décrit par $r$ de $0$ à $R$, $\theta$ de $0$ à $2\pi$, $z$ de $0$ à $h$.` },
        { p: String.raw`La petite charge :` },
        { f: String.raw`dq = \rho\,d\tau = \rho_0\,\frac{r}{R}\,\frac{z}{h}\times r\,dr\,d\theta\,dz = \frac{\rho_0}{R\,h}\;r^2\;z\;dr\,d\theta\,dz` },
        { p: String.raw`Chaque variable est dans son propre facteur et les bornes sont constantes : tu sépares.` },
        { f: String.raw`Q = \frac{\rho_0}{R\,h}\int_0^R r^2\,dr\;\times\int_0^{2\pi}d\theta\;\times\int_0^h z\,dz` },
      ] },
      { t: String.raw`Les trois intégrales simples`, b: [
        { f: String.raw`\int_0^R r^2\,dr = \left[\frac{r^3}{3}\right]_0^R = \frac{R^3}{3} \qquad \int_0^{2\pi}d\theta = 2\pi \qquad \int_0^h z\,dz = \left[\frac{z^2}{2}\right]_0^h = \frac{h^2}{2}` },
        { warn: String.raw`C'est bien $r^2$ qu'on intègre : un $r$ vient de la densité, l'autre de $d\tau$.` },
      ] },
      { t: String.raw`Le produit, simplifié pas à pas`, b: [
        { f: String.raw`Q = \frac{\rho_0}{R\,h}\times\frac{R^3}{3}\times 2\pi\times\frac{h^2}{2}` },
        { p: String.raw`Tu simplifies : $\dfrac{R^3}{R} = R^2$, $\dfrac{h^2}{h} = h$, et le $2$ de $2\pi$ avec le $2$ du dénominateur.` },
        { f: String.raw`Q = \rho_0\times\frac{R^2}{3}\times\pi\times h = \frac{\pi\rho_0\,R^2 h}{3}` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-3}}\times\mathrm{m^3} = \mathrm{C}$.` },
        { p: String.raw`Ordre de grandeur : la densité vaut $0$ sur l'axe et en bas, et $\rho_0$ seulement sur le bord du haut. La charge doit être nettement inférieure à celle du cylindre uniforme, $\rho_0\times\pi R^2 h$. Tu en trouves le tiers : cohérent.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Isoler $\sigma_0$ et $\rho_0$`, b: [
        { p: String.raw`Les deux modèles décrivent la même charge mesurée $Q$. Tu reprends chaque formule et tu isoles la densité.` },
        { f: String.raw`Q = 2\pi\sigma_0\,R\,(R + h) \quad\Longrightarrow\quad \sigma_0 = \frac{Q}{2\pi R\,(R + h)}`, n: String.raw`Modèle A : tu divises les deux membres par $2\pi R\,(R + h)$.` },
        { f: String.raw`Q = \frac{\pi\rho_0\,R^2 h}{3} \quad\Longrightarrow\quad \rho_0 = \frac{3Q}{\pi R^2 h}`, n: String.raw`Modèle B : tu multiplies par $3$, puis tu divises par $\pi R^2 h$.` },
      ] },
      { t: String.raw`Convertir en mètres avant tout calcul`, b: [
        { p: String.raw`$R = 1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$ et $h = 6\ \mathrm{cm} = 6\cdot 10^{-2}\ \mathrm{m}$.` },
        { f: String.raw`R^2 = \left(10^{-2}\right)^2 = 10^{-4}\ \mathrm{m^2} \qquad R^2 h = 10^{-4}\times 6\cdot 10^{-2} = 6\cdot 10^{-6}\ \mathrm{m^3}` },
        { warn: String.raw`Si tu laisses $R^2 h = 6\ \mathrm{cm^3}$, tu te trompes d'un facteur $10^{6}$.` },
      ] },
      { t: String.raw`L'application numérique à la main`, b: [
        { f: String.raw`\rho_0 = \frac{3\times 2\pi\cdot 10^{-9}}{\pi\times 6\cdot 10^{-6}}` },
        { p: String.raw`Tu regroupes les nombres d'un côté et les puissances de dix de l'autre. Le $\pi$ du haut simplifie celui du bas (c'est pour cela que l'énoncé donne $Q$ avec un $2\pi$).` },
        { f: String.raw`\rho_0 = \frac{3\times 2}{6}\times\frac{10^{-9}}{10^{-6}} = 1\times 10^{-9+6} = 10^{-3}\ \mathrm{C\cdot m^{-3}}` },
        { p: String.raw`Unité : des coulombs divisés par des $\mathrm{m^3}$, c'est bien une densité volumique.` },
      ] },
    ],

    // ================= Exercice 4 : boule =================
    '3.0': [
      { t: String.raw`L'outil : $dq = \rho\,d\tau$ en sphériques`, b: [
        { p: String.raw`Boule : coordonnées sphériques, avec $d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi$. La boule entière est décrite par $r$ de $0$ à $R$, $\theta$ de $0$ à $\pi$, $\varphi$ de $0$ à $2\pi$.` },
        { f: String.raw`Q = \int_0^R \rho_0\left(1 - \frac{r}{R}\right) r^2\,dr\;\times\int_0^{\pi}\sin\theta\,d\theta\;\times\int_0^{2\pi}d\varphi`, n: String.raw`La densité ne dépend que de $r$ : elle reste dans l'intégrale radiale.` },
      ] },
      { t: String.raw`La partie angulaire donne $4\pi$`, b: [
        { f: String.raw`\int_0^{\pi}\sin\theta\,d\theta = \big[-\cos\theta\big]_0^{\pi} = -\cos\pi + \cos 0 = 1 + 1 = 2 \qquad \int_0^{2\pi}d\varphi = 2\pi` },
        { p: String.raw`Le produit vaut $2\times 2\pi = 4\pi$. Il reste $Q = 4\pi\displaystyle\int_0^R \rho(r)\,r^2\,dr$.` },
        { svg: S_COQUILLE, cap: String.raw`Lecture géométrique : tu additionnes des coquilles sphériques de volume $4\pi r^2\,dr$, chacune à densité constante.` },
        { p: String.raw`C'est l'astuce du cours pour une densité qui ne dépend que de $r$ : tu peux écrire directement $dq = \rho(r)\,4\pi r^2\,dr$.` },
      ] },
      { t: String.raw`L'intégrale radiale`, b: [
        { p: String.raw`Tu développes d'abord le produit pour n'avoir que des puissances de $r$ :` },
        { f: String.raw`\left(1 - \frac{r}{R}\right) r^2 = r^2 - \frac{r^3}{R}` },
        { p: String.raw`Puis tu intègres terme à terme ($\frac1R$ est une constante) :` },
        { f: String.raw`\int_0^R\left(r^2 - \frac{r^3}{R}\right)dr = \left[\frac{r^3}{3} - \frac{r^4}{4R}\right]_0^R` },
        { f: String.raw`= \frac{R^3}{3} - \frac{R^4}{4R} = \frac{R^3}{3} - \frac{R^3}{4}` },
        { p: String.raw`Tu réduis au même dénominateur $12$ :` },
        { f: String.raw`\frac{R^3}{3} - \frac{R^3}{4} = \frac{4R^3 - 3R^3}{12} = \frac{R^3}{12}` },
      ] },
      { t: String.raw`Le résultat et son contrôle`, b: [
        { f: String.raw`Q = 4\pi\rho_0\times\frac{R^3}{12} = \frac{\pi\rho_0 R^3}{3}`, n: String.raw`$\frac{4}{12} = \frac13$.` },
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-3}}\times\mathrm{m^3} = \mathrm{C}$. Ordre de grandeur : une boule uniforme de densité $\rho_0$ porterait $\rho_0\times\dfrac43\pi R^3$. Ici la densité descend de $\rho_0$ au centre à $0$ au bord, donc tu dois trouver moins. Tu trouves le quart : $\dfrac{\pi\rho_0 R^3}{3} = \dfrac14\times\dfrac43\pi\rho_0 R^3$.` },
        { warn: String.raw`Ne multiplie pas $\rho(r)$ par $\dfrac43\pi R^3$ : avec une densité non uniforme, la densité reste dans l'intégrale.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`Deux objets, deux charges à additionner`, b: [
        { svg: S_DEUX, cap: String.raw`Le dispositif : la boule chargée en volume et, autour, la sphère creuse chargée en surface.` },
        { p: String.raw`La charge totale est la somme $Q + Q_s$. Tu connais $Q$ (question précédente). Il reste à écrire $Q_s$.` },
      ] },
      { t: String.raw`La charge de la sphère creuse`, b: [
        { p: String.raw`La densité $\sigma$ est uniforme : $Q_s$ = densité fois aire. L'aire d'une sphère de rayon $r$ est $4\pi r^2$, et ici le rayon est $2R$.` },
        { f: String.raw`Q_s = \sigma\times 4\pi(2R)^2 = \sigma\times 4\pi\times 4R^2 = 16\pi\sigma R^2` },
        { warn: String.raw`$(2R)^2 = 4R^2$, pas $2R^2$ : le $2$ est au carré lui aussi.` },
      ] },
      { t: String.raw`Écrire que la somme est nulle et isoler $\sigma$`, b: [
        { f: String.raw`Q + Q_s = 0 \quad\Longrightarrow\quad 16\pi\sigma R^2 = -\frac{\pi\rho_0 R^3}{3}` },
        { p: String.raw`Tu divises les deux membres par $16\pi R^2$. Les $\pi$ se simplifient et $\dfrac{R^3}{R^2} = R$ :` },
        { f: String.raw`\sigma = -\frac{\pi\rho_0 R^3}{3\times 16\pi R^2} = -\frac{\rho_0 R}{48}` },
      ] },
      { t: String.raw`Contrôle : unité et signe`, b: [
        { p: String.raw`Unité : $\rho_0 R$ est en $\mathrm{C\cdot m^{-3}}\times\mathrm{m} = \mathrm{C\cdot m^{-2}}$, l'unité d'une densité surfacique.` },
        { p: String.raw`Signe : la boule est chargée positivement ($\rho_0 \gt 0$ et $1 - \dfrac rR \ge 0$). Pour l'annuler, la sphère creuse doit être négative : le signe moins est obligatoire.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Traduire « demi-boule du haut » en bornes`, b: [
        { svg: S_DEMI, cap: String.raw`Coupe verticale. L'angle $\theta$ part de l'axe $Oz$ : il vaut $0$ en haut et $\dfrac{\pi}{2}$ dans le plan $xOy$.` },
        { p: String.raw`La moitié $z \ge 0$ correspond donc à $\theta$ de $0$ à $\dfrac{\pi}{2}$. L'angle $\varphi$ tourne autour de $Oz$ : il fait toujours le tour complet. Et $r$ va de $0$ à $R$.` },
        { warn: String.raw`C'est $\theta$ qui s'arrête à $\dfrac{\pi}{2}$, pas $\varphi$. Couper $\varphi$ en deux donnerait une demi-boule « de droite », pas celle du haut.` },
      ] },
      { t: String.raw`Écrire $dq$ et séparer`, b: [
        { f: String.raw`dq = \rho\,d\tau = \rho_0\,\frac{r}{R}\cos\theta\times r^2\sin\theta\,dr\,d\theta\,d\varphi = \frac{\rho_0}{R}\;r^3\;\cos\theta\sin\theta\;dr\,d\theta\,d\varphi`, n: String.raw`Le $r$ de la densité s'ajoute au $r^2$ de $d\tau$ : $r\times r^2 = r^3$.` },
        { f: String.raw`Q' = \frac{\rho_0}{R}\int_0^R r^3\,dr\;\times\int_0^{\pi/2}\cos\theta\,\sin\theta\,d\theta\;\times\int_0^{2\pi}d\varphi` },
      ] },
      { t: String.raw`Les intégrales en $r$ et en $\varphi$`, b: [
        { f: String.raw`\int_0^R r^3\,dr = \left[\frac{r^4}{4}\right]_0^R = \frac{R^4}{4} \qquad \int_0^{2\pi}d\varphi = 2\pi` },
      ] },
      { t: String.raw`L'intégrale en $\theta$ : reconnaître $u\,u'$`, b: [
        { p: String.raw`$\cos\theta$ est la dérivée de $\sin\theta$. Le produit $\sin\theta\cos\theta$ est donc de la forme $u\,u'$ avec $u = \sin\theta$, et une primitive de $u\,u'$ est $\dfrac{u^2}{2}$.` },
        { f: String.raw`\int_0^{\pi/2}\cos\theta\,\sin\theta\,d\theta = \left[\frac{\sin^2\theta}{2}\right]_0^{\pi/2}` },
        { f: String.raw`= \frac{\sin^2\left(\frac{\pi}{2}\right) - \sin^2 0}{2} = \frac{1 - 0}{2} = \frac12` },
        { p: String.raw`Vérifie en dérivant : la dérivée de $\dfrac{\sin^2\theta}{2}$ est $\dfrac{2\sin\theta\cos\theta}{2} = \sin\theta\cos\theta$.` },
      ] },
      { t: String.raw`Le produit final et son contrôle`, b: [
        { f: String.raw`Q' = \frac{\rho_0}{R}\times\frac{R^4}{4}\times\frac12\times 2\pi` },
        { p: String.raw`$\dfrac{R^4}{R} = R^3$, et $\dfrac12\times 2\pi = \pi$ :` },
        { f: String.raw`Q' = \rho_0\times\frac{R^3}{4}\times\pi = \frac{\pi\rho_0 R^3}{4}` },
        { p: String.raw`Unité : $\mathrm{C\cdot m^{-3}}\times\mathrm{m^3} = \mathrm{C}$. Signe : dans la demi-boule du haut, $\cos\theta \ge 0$, donc la densité est positive et $Q'$ aussi. C'est le résultat annoncé dans l'exercice 6 du TD1 : la demi-sphère du bas donne $-\dfrac{\pi\rho_0 R^3}{4}$, celle du haut donne l'opposé.` },
      ] },
    ],

    // ================= Exercice 5 : deux charges ponctuelles =================
    '4.0': [
      { t: String.raw`La loi de Coulomb : identifier chaque terme`, b: [
        { f: String.raw`\vec F_{1/2} = K\,\frac{q_1 q_2}{d^2}\,\vec u_{12}`, n: String.raw`$\vec u_{12}$ : vecteur unitaire orienté de $q_1$ (celle qui agit) vers $q_2$ (celle qui subit).` },
        { p: String.raw`Ici la charge qui agit est en $A$ et celle qui subit est en $B$ :` },
        { list: [
          String.raw`$q_1 = +q$ et $q_2 = -q$, avec leurs signes ;`,
          String.raw`$d = AB = a - (-a) = 2a$ ;`,
          String.raw`$\vec u_{12}$ va de $A$ vers $B$, donc vers les $x$ croissants : c'est $\vec u_x$.`,
        ] },
        { svg: S_FORCES, cap: String.raw`Les deux charges sur l'axe $Ox$. La force $\vec F_{A/B}$ se dessine sur $B$, celle qui la subit.` },
      ] },
      { t: String.raw`L'expression vectorielle`, b: [
        { f: String.raw`\vec F_{A/B} = K\,\frac{(+q)(-q)}{(2a)^2}\,\vec u_x` },
        { p: String.raw`Tu calcules le produit des charges, $(+q)(-q) = -q^2$, et le carré de la distance, $(2a)^2 = 4a^2$ :` },
        { f: String.raw`\vec F_{A/B} = -\frac{K q^2}{4a^2}\,\vec u_x` },
      ] },
      { t: String.raw`Attractive ou répulsive : lire le signe`, b: [
        { p: String.raw`La force sur $B$ est selon $-\vec u_x$ : elle pointe vers la gauche, c'est-à-dire vers $A$. La charge en $B$ est tirée vers celle en $A$ : la force est attractive. C'est la règle du cours, deux charges de signes opposés s'attirent.` },
        { p: String.raw`Troisième loi de Newton : $\vec F_{B/A} = -\vec F_{A/B}$, la charge en $A$ est tirée vers $B$ avec la même norme.` },
      ] },
      { t: String.raw`La norme, calculée à la main`, b: [
        { p: String.raw`La norme est $F = \dfrac{K q^2}{4a^2} = \dfrac{K q^2}{(2a)^2}$. Tu convertis : $q = 2\ \mathrm{nC} = 2\cdot 10^{-9}\ \mathrm{C}$ et $2a = 6\ \mathrm{cm} = 6\cdot 10^{-2}\ \mathrm{m}$.` },
        { f: String.raw`q^2 = \left(2\cdot 10^{-9}\right)^2 = 4\cdot 10^{-18}\ \mathrm{C^2} \qquad (2a)^2 = \left(6\cdot 10^{-2}\right)^2 = 36\cdot 10^{-4}\ \mathrm{m^2}` },
        { f: String.raw`F = \frac{9\cdot 10^{9}\times 4\cdot 10^{-18}}{36\cdot 10^{-4}} = \frac{36\cdot 10^{-9}}{36\cdot 10^{-4}} = 10^{-9+4} = 10^{-5}\ \mathrm{N}` },
        { p: String.raw`C'est le calcul du corrigé, où $36\cdot 10^{-9}$ est écrit $3{,}6\cdot 10^{-8}$ et $36\cdot 10^{-4}$ est écrit $3{,}6\cdot 10^{-3}$. Garder les deux $36$ évite toute virgule.` },
      ] },
    ],
    '4.1': [
      { t: String.raw`L'outil : le champ de chaque charge, puis la superposition`, b: [
        { p: String.raw`Rappel : une charge $q$ placée en $P$ crée en $M$ un champ de norme $\dfrac{K\,|q|}{PM^2}$, fuyant si $q \gt 0$, rentrant si $q \lt 0$. Avec plusieurs charges, tu additionnes les vecteurs.` },
        { p: String.raw`$O$ est le milieu de $AB$ : $AO = OB = a$. Les deux charges ont la même valeur absolue $q$ et sont à la même distance. Les deux champs ont donc la même norme :` },
        { f: String.raw`E_A = E_B = \frac{Kq}{a^2}` },
      ] },
      { t: String.raw`Le sens de chaque champ en $O$`, b: [
        { svg: S_CHAMPS_O, cap: String.raw`Les deux flèches partent de $O$ (elles sont décalées de part et d'autre de l'axe pour être lisibles).` },
        { list: [
          String.raw`$+q$ en $A$ : champ fuyant. En $O$, il s'éloigne de $A$, donc il va vers la droite : $+\vec u_x$.`,
          String.raw`$-q$ en $B$ : champ rentrant. En $O$, il va vers $B$, donc vers la droite aussi : $+\vec u_x$.`,
        ] },
      ] },
      { t: String.raw`La somme vectorielle`, b: [
        { p: String.raw`Les deux vecteurs ont la même direction et le même sens : ici, et seulement dans ce cas, les normes s'ajoutent.` },
        { f: String.raw`\vec E(O) = \frac{Kq}{a^2}\,\vec u_x + \frac{Kq}{a^2}\,\vec u_x = \frac{2Kq}{a^2}\,\vec u_x` },
        { warn: String.raw`Avec deux charges de même signe, les deux champs seraient opposés en $O$ et leur somme serait nulle. Dessine toujours les flèches avant d'additionner.` },
      ] },
      { t: String.raw`La valeur numérique à la main`, b: [
        { p: String.raw`$a = 3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$, donc $a^2 = 9\cdot 10^{-4}\ \mathrm{m^2}$. Au numérateur, les puissances de dix se compensent : $9\cdot 10^{9}\times 2\cdot 10^{-9} = 18$.` },
        { f: String.raw`\frac{Kq}{a^2} = \frac{18}{9\cdot 10^{-4}} = \frac{18}{9}\times 10^{4} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { f: String.raw`E(O) = 2\times 2\cdot 10^{4} = 4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
        { p: String.raw`Garde $\dfrac{Kq}{a^2} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ en tête : il resservira à la question suivante.` },
      ] },
    ],
    '4.2': [
      { t: String.raw`Choisir la forme du cours qui évite les angles`, b: [
        { p: String.raw`$M$ n'est plus sur l'axe : les deux champs sont obliques. Plutôt que de projeter avec des cosinus, tu prends la seconde écriture du cours, avec le vecteur $\overrightarrow{PM}$ et le cube de la distance :` },
        { f: String.raw`\vec E(M) = \frac{K\,q_P}{PM^3}\,\overrightarrow{PM}`, n: String.raw`$q_P$ : la charge placée en $P$, avec son signe.` },
        { p: String.raw`Il suffit alors de connaître les coordonnées de $\overrightarrow{AM}$ et de $\overrightarrow{BM}$ : les composantes sortent toutes seules.` },
      ] },
      { t: String.raw`La géométrie : vecteurs et distances`, b: [
        { p: String.raw`Coordonnées d'un vecteur : arrivée moins départ, avec $A(-a, 0)$, $B(a, 0)$ et $M(0, a)$.` },
        { f: String.raw`\overrightarrow{AM} = \big(0 - (-a)\big)\vec u_x + (a - 0)\,\vec u_y = a\,\vec u_x + a\,\vec u_y` },
        { f: String.raw`\overrightarrow{BM} = (0 - a)\,\vec u_x + (a - 0)\,\vec u_y = -a\,\vec u_x + a\,\vec u_y` },
        { f: String.raw`AM = BM = \sqrt{a^2 + a^2} = a\sqrt 2 \qquad AM^3 = a^3\left(\sqrt 2\right)^3 = 2\sqrt 2\,a^3`, n: String.raw`$\left(\sqrt 2\right)^3 = \sqrt 2\times\sqrt 2\times\sqrt 2 = 2\sqrt 2$.` },
        { svg: figCharges('geo'), cap: String.raw`Les triangles $AOM$ et $BOM$ sont rectangles en $O$ avec deux côtés égaux à $a$ : l'hypoténuse vaut $a\sqrt 2$.` },
      ] },
      { t: String.raw`Le champ de chaque charge`, b: [
        { p: String.raw`Charge $+q$ en $A$. Tu mets $a$ en facteur dans $\overrightarrow{AM}$, puis tu simplifies $\dfrac{a}{a^3} = \dfrac{1}{a^2}$ :` },
        { f: String.raw`\vec E_A = \frac{K q}{2\sqrt 2\,a^3}\;a\left(\vec u_x + \vec u_y\right) = \frac{Kq}{2\sqrt 2\,a^2}\left(\vec u_x + \vec u_y\right)` },
        { p: String.raw`Charge $-q$ en $B$. Même calcul, puis tu fais entrer le signe moins dans la parenthèse :` },
        { f: String.raw`\vec E_B = \frac{K(-q)}{2\sqrt 2\,a^3}\;a\left(-\vec u_x + \vec u_y\right) = \frac{Kq}{2\sqrt 2\,a^2}\left(\vec u_x - \vec u_y\right)` },
      ] },
      { t: String.raw`La somme, composante par composante`, b: [
        { f: String.raw`\vec E(M) = \frac{Kq}{2\sqrt 2\,a^2}\Big[(1 + 1)\,\vec u_x + (1 - 1)\,\vec u_y\Big] = \frac{2Kq}{2\sqrt 2\,a^2}\,\vec u_x = \frac{Kq}{\sqrt 2\,a^2}\,\vec u_x` },
        { svg: figCharges('champs'), cap: String.raw`$\vec E_A$ fuit $A$, $\vec E_B$ pointe vers $B$. Leurs composantes selon $\vec u_y$ sont opposées, celles selon $\vec u_x$ sont égales.` },
      ] },
      { t: String.raw`La norme à la main`, b: [
        { p: String.raw`Tu reconnais $\dfrac{Kq}{a^2} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$, calculé à la question précédente.` },
        { f: String.raw`E(M) = \frac{1}{\sqrt 2}\times\frac{Kq}{a^2} = \frac{2\cdot 10^{4}}{\sqrt 2}` },
        { p: String.raw`Pour éviter une division par $1{,}41$, écris $2 = \sqrt 2\times\sqrt 2$ :` },
        { f: String.raw`\frac{2}{\sqrt 2} = \frac{\sqrt 2\times\sqrt 2}{\sqrt 2} = \sqrt 2 \qquad\Longrightarrow\qquad E(M) = \sqrt 2\cdot 10^{4} \approx 1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
      ] },
      { t: String.raw`Contrôles : symétrie et ordre de grandeur`, b: [
        { p: String.raw`Symétrie : le plan médiateur de $AB$ (le plan $x = 0$) échange $+q$ et $-q$. C'est un plan d'antisymétrie des charges, et $M$ est dedans. Le champ en $M$ est alors perpendiculaire à ce plan, donc porté par $\vec u_x$ : c'est ce que tu trouves. Il va de $+q$ vers $-q$, comme dans le doublet du cours.` },
        { p: String.raw`Ordre de grandeur : $M$ est plus loin des charges que $O$, le champ doit être plus faible qu'en $O$. On a bien $1{,}4\cdot 10^{4}$ inférieur à $4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$.` },
        { warn: String.raw`Chaque champ a pour norme $\dfrac{Kq}{AM^2} = \dfrac{Kq}{2a^2} = 10^{4}\ \mathrm{V\cdot m^{-1}}$. Additionner les normes donnerait $2\cdot 10^{4}$ : faux. La superposition est une somme de vecteurs.` },
      ] },
    ],
    '4.3': [
      { t: String.raw`L'outil : $\vec F = q'\,\vec E(M)$`, b: [
        { p: String.raw`Tu connais déjà le champ créé en $M$ par les deux charges. Une charge $q'$ placée en $M$ subit $\vec F = q'\,\vec E(M)$ : inutile de refaire deux lois de Coulomb.` },
        { p: String.raw`$\vec E(M)$ est le champ créé par les autres charges. La charge $q'$ ne compte pas dans son propre champ.` },
      ] },
      { t: String.raw`Le calcul`, b: [
        { p: String.raw`$q' = -1\ \mathrm{nC} = -10^{-9}\ \mathrm{C}$ et $\vec E(M) \approx 1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}\;\vec u_x$.` },
        { f: String.raw`\vec F = -10^{-9}\times 1{,}4\cdot 10^{4}\;\vec u_x = -1{,}4\cdot 10^{-9+4}\;\vec u_x = -1{,}4\cdot 10^{-5}\ \mathrm{N}\;\vec u_x` },
        { p: String.raw`Unité : $\mathrm{C}\times\mathrm{V\cdot m^{-1}} = \mathrm{N}$ (le champ est aussi une force par coulomb).` },
      ] },
      { t: String.raw`Direction, sens, norme, et le contrôle physique`, b: [
        { list: [
          String.raw`Direction : celle de l'axe $Ox$.`,
          String.raw`Sens : $-\vec u_x$, opposé au champ, parce que $q'$ est négative.`,
          String.raw`Norme : $|q'|\,E(M) \approx 1{,}4\cdot 10^{-5}\ \mathrm{N}$.`,
        ] },
        { svg: figCharges('force'), cap: String.raw`Une charge négative subit une force de sens opposé au champ.` },
        { p: String.raw`Contrôle sans calcul : $q'$ est négative, donc attirée par $+q$ (à gauche) et repoussée par $-q$ (à droite). Les deux effets la poussent vers la gauche : le sens $-\vec u_x$ est le bon.` },
      ] },
    ],
  },
};

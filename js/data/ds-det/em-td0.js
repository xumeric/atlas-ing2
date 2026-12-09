// Détail pas à pas du DS blanc d'électromagnétisme TD0 (outils mathématiques).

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
const circ = (cx, cy, r, c = C, extra = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" ${st(c, extra)}/>`;
const ell = (cx, cy, rx, ry, c = C, extra = '') => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" ${st(c, extra)}/>`;
const path = (d, c = C, extra = '') => `<path d="${d}" ${st(c, extra)}/>`;
const area = (d, c = ACC, extra = '') => `<path d="${d}" fill="${c}" fill-opacity="0.18" stroke="none"${extra ? ' ' + extra : ''}/>`;
const dot = (cx, cy, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const rad = (d) => d * Math.PI / 180;
// angle mesuré depuis l'axe horizontal (cylindriques, vue de dessus)
const pc = (cx, cy, r, d) => [n1(cx + r * Math.cos(rad(d))), n1(cy - r * Math.sin(rad(d)))];
// angle mesuré depuis l'axe vertical (sphériques, vue en coupe)
const ps = (cx, cy, r, d) => [n1(cx + r * Math.sin(rad(d))), n1(cy - r * Math.cos(rad(d)))];

// ---------- schémas ----------
// 0.0 : le petit carreau en cylindriques, vu de dessus
const S_PAVE = (() => {
  const O = [60, 215];
  const A = pc(...O, 170, 20), B = pc(...O, 225, 20), Cc = pc(...O, 225, 38), D = pc(...O, 170, 38);
  const d = `M${A} L${B} A225 225 0 0 0 ${Cc} L${D} A170 170 0 0 1 ${A} Z`;
  const e1 = pc(...O, 255, 20), e2 = pc(...O, 255, 38), a0 = pc(...O, 40, 0), a1 = pc(...O, 40, 20);
  return svg(520, 250,
    arrow(O[0], O[1], 330, 215)
    + ln(O[0], O[1], e1[0], e1[1], C, DASH) + ln(O[0], O[1], e2[0], e2[1], C, DASH)
    + area(d) + path(d, ACC)
    + path(`M${a0} A40 40 0 0 0 ${a1}`)
    + tx(108, 206, 'θ') + tx(336, 219, it('x')) + tx(50, 230, it('O'), 'end')
    + tx(150, 200, it('r'))
    + tx(140, 160, it('d') + 'θ', 'middle')
    + tx(252, 166, it('dr'))
    + tx(272, 104, it('r d') + 'θ')
    + tx(345, 60, 'aire du petit carreau :')
    + tx(345, 80, it('dr') + ' × ' + it('r d') + 'θ', 'start', ACC)
    + tx(345, 112, 'le troisième côté, ' + it('dz') + ',')
    + tx(345, 130, 'sort de la feuille'));
})();

// 0.1 : la face courbe du secteur, déroulée
const S_DEV = (() => {
  const O = [40, 200];
  const P = pc(...O, 120, 0), Q = pc(...O, 120, 60), a1 = pc(...O, 30, 60);
  return svg(520, 235,
    area(`M${O} L${P} A120 120 0 0 0 ${Q} Z`)
    + ln(O[0], O[1], P[0], P[1]) + ln(O[0], O[1], Q[0], Q[1])
    + path(`M${P} A120 120 0 0 0 ${Q}`, SUN)
    + path(`M70 200 A30 30 0 0 0 ${a1}`)
    + tx(76, 188, 'π/3') + tx(100, 217, it('R'), 'middle') + tx(32, 216, it('O'), 'end')
    + tx(146, 112, 'face courbe', 'start', SUN) + tx(152, 130, it('r') + ' = ' + it('R'), 'start', SUN)
    + arrow(250, 150, 296, 150) + tx(268, 140, 'on déroule', 'middle')
    + `<rect x="325" y="70" width="175" height="110" ${st(SUN)}/>`
    + `<rect x="398" y="108" width="26" height="18" fill="${ACC}" fill-opacity="0.35" stroke="${ACC}" stroke-width="1.6"/>`
    + tx(411, 143, it('R d') + 'θ', 'middle', ACC) + tx(431, 122, it('dz'), 'start', ACC)
    + tx(412, 200, 'longueur de l\'arc : ' + it('R') + ' × π/3', 'middle')
    + tx(316, 130, it('h'), 'end'));
})();

// 0.2 : les côtés du petit pavé en sphériques, vus en coupe
const S_SPH = (() => {
  const O = [140, 225];
  const M = ps(...O, 150, 40), M2 = ps(...O, 192, 40), N = ps(...O, 150, 58), N2 = ps(...O, 172, 58);
  const b0 = ps(...O, 36, 0), b1 = ps(...O, 36, 40);
  return svg(520, 245,
    arrow(140, 238, 140, 14)
    + ln(O[0], O[1], M[0], M[1]) + ln(O[0], O[1], N2[0], N2[1], C, DASH)
    + ln(140, M[1], M[0], M[1], C, DASH)
    + path(`M${M} A150 150 0 0 1 ${N}`, ACC)
    + arrow(M[0], M[1], M2[0], M2[1], SUN)
    + path(`M${b0} A36 36 0 0 1 ${b1}`)
    + dot(M[0], M[1])
    + tx(150, 20, it('z')) + tx(130, 232, it('O'), 'end')
    + tx(153, 176, 'θ') + tx(180, 158, it('r'), 'end')
    + tx(188, 103, it('r') + ' sin θ', 'middle')
    + tx(226, 104, it('M'), 'end')
    + tx(270, 80, it('dr'), 'start', SUN)
    + tx(268, 126, it('r d') + 'θ', 'start', ACC)
    + tx(345, 160, 'troisième côté, hors du plan :')
    + tx(345, 180, it('r') + ' sin θ ' + it('d') + 'φ', 'start', ACC)
    + tx(345, 200, '(' + it('M') + ' tourne autour de ' + it('Oz') + ' sur')
    + tx(345, 218, 'un cercle de rayon ' + it('r') + ' sin θ)'));
})();

// 0.3 : la calotte découpée en bandes
const S_BANDE = (() => {
  const O = [160, 140], R = 95;
  const L = ps(...O, R, -60), Rr = ps(...O, R, 60), c0 = ps(...O, 30, 0), c1 = ps(...O, 30, 60);
  const band = (t) => ell(160, 140 - R * Math.cos(rad(t)), R * Math.sin(rad(t)), 9, SUN);
  return svg(540, 250,
    circ(160, 140, R, C, DASH)
    + area(`M${O} L${L} A${R} ${R} 0 0 1 ${Rr} Z`)
    + path(`M${L} A${R} ${R} 0 0 1 ${Rr}`, ACC)
    + ln(O[0], O[1], L[0], L[1]) + ln(O[0], O[1], Rr[0], Rr[1])
    + arrow(160, 242, 160, 16)
    + band(36) + band(45)
    + path(`M${c0} A30 30 0 0 1 ${c1}`)
    + tx(172, 104, 'π/3') + tx(170, 22, it('z')) + tx(150, 156, it('O'), 'end') + tx(212, 128, it('R'))
    + tx(66, 84, 'calotte', 'end', ACC)
    + tx(262, 60, 'une bande à l\'angle θ :', 'start', SUN)
    + tx(262, 80, 'rayon ' + it('R') + ' sin θ, largeur ' + it('R d') + 'θ', 'start', SUN)
    + tx(262, 130, 'aire de la bande :')
    + tx(262, 150, '2π ' + it('R') + ' sin θ × ' + it('R d') + 'θ')
    + tx(262, 190, 'on additionne les bandes')
    + tx(262, 208, 'de θ = 0 à θ = π/3'));
})();

// 1.0 : une composante du gradient = variation de f / longueur parcourue
const S_GRAD = (() => {
  const O = [50, 215];
  const M = pc(...O, 200, 15), Mp = pc(...O, 200, 33), e1 = pc(...O, 235, 15), e2 = pc(...O, 235, 33);
  return svg(520, 240,
    ln(O[0], O[1], e1[0], e1[1], C, DASH) + ln(O[0], O[1], e2[0], e2[1], C, DASH)
    + path(`M${M} A200 200 0 0 0 ${Mp}`, ACC)
    + dot(M[0], M[1]) + dot(Mp[0], Mp[1])
    + tx(40, 230, it('O'), 'end')
    + tx(150, 206, it('r'))
    + tx(141, 176, it('d') + 'θ', 'middle')
    + tx(254, 172, it('M') + ' : ' + it('f'))
    + tx(206, 96, it('M\'') + ' : ' + it('f') + ' + ' + it('df'), 'end')
    + tx(250, 134, it('r d') + 'θ', 'start', ACC)
    + tx(345, 80, 'De ' + it('M') + ' à ' + it('M\'') + ' :')
    + tx(345, 100, 'on avance de ' + it('r d') + 'θ,')
    + tx(345, 120, it('f') + ' varie de ' + it('df') + '.')
    + tx(345, 156, 'Composante sur ' + vec('u') + sub('θ') + ' :')
    + tx(345, 178, it('df') + ' / (' + it('r d') + 'θ)', 'start', ACC));
})();

// 2.0 : le cylindre fermé et ses trois normales sortantes
const S_CYLN = svg(520, 265,
  ell(240, 60, 80, 20)
  + path('M160 190 A80 20 0 0 0 320 190') + path('M160 190 A80 20 0 0 1 320 190', C, DASH)
  + ln(160, 60, 160, 190) + ln(320, 60, 320, 190)
  + ln(240, 190, 240, 60, C, DASH) + arrow(240, 60, 240, 12)
  + ln(240, 60, 160, 60) + dot(240, 190)
  + tx(228, 22, it('z'), 'end') + tx(200, 54, it('a'), 'middle') + tx(230, 186, it('O'), 'end')
  + arrow(280, 58, 280, 16, SUN) + arrow(320, 125, 372, 125, SUN) + arrow(280, 208, 280, 250, SUN)
  + tx(292, 30, 'haut : ' + it('d') + vec('S') + ' selon +' + vec('u') + sub('z'), 'start', SUN)
  + tx(380, 120, 'latérale :', 'start', SUN) + tx(380, 138, it('d') + vec('S') + ' selon +' + vec('u') + sub('r'), 'start', SUN)
  + tx(292, 246, 'bas : ' + it('d') + vec('S') + ' selon −' + vec('u') + sub('z'), 'start', SUN)
  + tx(150, 128, it('h'), 'end'));

// 2.1 : le champ A sur la paroi, vu en coupe
const S_LAT = svg(540, 250,
  arrow(80, 220, 80, 20) + arrow(80, 220, 330, 220)
  + ln(240, 220, 240, 90, ACC) + ln(80, 90, 240, 90, C, DASH)
  + arrow(240, 155, 290, 130) + arrow(240, 90, 290, 40)
  + arrow(240, 220, 290, 220, SUN) + arrow(240, 155, 290, 155, SUN) + arrow(240, 90, 290, 90, SUN)
  + tx(70, 26, it('z'), 'end') + tx(336, 224, it('r')) + tx(70, 94, it('h'), 'end') + tx(70, 236, it('O'), 'end')
  + tx(240, 238, it('a'), 'middle')
  + tx(230, 160, 'paroi', 'end', ACC)
  + tx(298, 42, vec('A')) + tx(298, 130, vec('A'))
  + tx(350, 80, 'En blanc : le champ ' + vec('A') + ' sur la paroi.')
  + tx(350, 100, 'Il penche de plus en plus vers le')
  + tx(350, 118, 'haut quand ' + it('z') + ' augmente.')
  + tx(350, 152, 'En jaune : sa composante sur ' + vec('u') + sub('r') + ',', 'start', SUN)
  + tx(350, 170, 'égale à ' + it('A') + sub('0') + ' partout. C\'est la', 'start', SUN)
  + tx(350, 188, 'seule qui traverse la paroi.', 'start', SUN));

// 2.2 : la base du haut vue de dessus, découpée en anneaux
const S_TOP = svg(520, 250,
  `<circle cx="150" cy="125" r="100" fill="${ACC}" fill-opacity="0.12" stroke="${ACC}" stroke-width="1.6"/>`
  + circ(150, 125, 56, SUN) + circ(150, 125, 68, SUN)
  + ln(150, 125, 198.5, 97) + ln(150, 125, 50, 125, C, DASH)
  + dot(150, 125)
  + tx(150, 146, it('O'), 'middle') + tx(170, 102, it('r')) + tx(67, 118, it('a'), 'middle')
  + tx(285, 60, 'Anneau de rayon ' + it('r') + ', largeur ' + it('dr') + ' :', 'start', SUN)
  + tx(285, 80, 'aire 2π ' + it('r dr'), 'start', SUN)
  + tx(285, 120, 'Composante verticale du champ')
  + tx(285, 140, 'sur l\'anneau : ' + it('A') + sub('0') + ' ' + it('r') + ' / ' + it('a'))
  + tx(285, 180, 'Nulle au centre, elle vaut ' + it('A') + sub('0'))
  + tx(285, 198, 'seulement au bord (' + it('r') + ' = ' + it('a') + ').'));

// 2.3 : le champ G sur la sphère, en coupe
const S_G = (() => {
  const O = [170, 138], R = 70;
  let b = circ(O[0], O[1], R, ACC) + ln(170, 208, 170, 68, C, DASH) + dot(O[0], O[1]);
  for (const t of [0, 30, 60, 120, 150, 180, 210, 240, 300, 330]) {
    const L = 55 * Math.cos(rad(t)) ** 2;
    const p0 = ps(...O, R, t), p1 = ps(...O, R + L, t);
    b += arrow(p0[0], p0[1], p1[0], p1[1], SUN);
  }
  return svg(540, 276,
    b
    + tx(160, 154, it('O'), 'end')
    + tx(182, 18, 'axe ' + it('z'))
    + tx(250, 142, 'θ = π/2 : champ nul')
    + tx(240, 28, 'θ = 0 : ' + it('G') + ' = ' + it('G') + sub('0'))
    + tx(240, 262, 'θ = π : ' + it('G') + ' = ' + it('G') + sub('0'))
    + tx(390, 100, 'Flèches : ' + vec('G') + ' sur la sphère.', 'start', SUN)
    + tx(390, 120, 'Longueur en cos² θ.', 'start', SUN)
    + tx(390, 180, 'Partout dirigé vers')
    + tx(390, 198, 'l\'extérieur (cos² θ positif).'));
})();

// 3.0 : le cercle et son déplacement élémentaire
const S_CERCLE = (() => {
  const O = [160, 135], R = 85;
  const M = pc(...O, R, 30), a0 = pc(...O, 30, 0), a1 = pc(...O, 30, 30);
  const s = Math.sin(rad(30)), c = Math.cos(rad(30));
  return svg(520, 250,
    arrow(50, 135, 300, 135) + arrow(160, 240, 160, 20)
    + circ(O[0], O[1], R, ACC)
    + ln(O[0], O[1], M[0], M[1])
    + arrow(M[0], M[1], M[0] + 42 * c, M[1] - 42 * s)
    + arrow(M[0], M[1], M[0] - 46 * s, M[1] - 46 * c, SUN)
    + path(`M${a0} A30 30 0 0 0 ${a1}`)
    + dot(M[0], M[1])
    + tx(306, 139, it('x')) + tx(150, 28, it('y'), 'end') + tx(150, 152, it('O'), 'end')
    + tx(196, 128, 'θ') + tx(190, 106, it('R'), 'end')
    + tx(240, 104, it('M'))
    + tx(276, 68, vec('u') + sub('r'))
    + tx(218, 38, it('d') + vec('l') + ' = ' + it('R d') + 'θ ' + vec('u') + sub('θ'), 'start', SUN)
    + tx(100, 232, 'Γ', 'end', ACC)
    + tx(350, 150, it('r') + ' = ' + it('R') + ' et ' + it('z') + ' = 0 sont fixés.')
    + tx(350, 170, 'Seul θ varie : ' + it('M') + ' avance')
    + tx(350, 188, 'le long de la tangente.'));
})();

// 3.1 : A1 radial, dl tangent
const S_A1 = (() => {
  const O = [150, 125], R = 75;
  let b = circ(O[0], O[1], R, C, DASH) + dot(O[0], O[1]);
  for (const t of [30, 150, 210, 330]) {
    const p0 = pc(...O, R, t), c = Math.cos(rad(t)), s = Math.sin(rad(t));
    const p1 = pc(...O, R + 46 * c, t);
    b += arrow(p0[0], p0[1], p1[0], p1[1], ACC);
    b += arrow(p0[0], p0[1], p0[0] - 30 * s, p0[1] - 30 * c, SUN);
  }
  for (const t of [90, 270]) {
    const p0 = pc(...O, R, t), s = Math.sin(rad(t));
    b += arrow(p0[0], p0[1], p0[0] - 30 * s, p0[1], SUN);
  }
  return svg(520, 250,
    b
    + tx(140, 141, it('O'), 'end')
    + tx(320, 80, 'Bleu : ' + vec('A') + sub('1') + ', le long du rayon', 'start', ACC)
    + tx(320, 100, '(vers l\'extérieur à droite, vers', 'start', ACC)
    + tx(320, 118, 'l\'intérieur à gauche, nul en haut', 'start', ACC)
    + tx(320, 136, 'et en bas).', 'start', ACC)
    + tx(320, 170, 'Jaune : ' + it('d') + vec('l') + ', le long de la', 'start', SUN)
    + tx(320, 188, 'tangente.', 'start', SUN)
    + tx(320, 222, 'Angle droit en chaque point.'));
})();

// 3.2 : cos² θ sur un tour, et sa moyenne
const S_COS2 = (() => {
  const X = (t) => 50 + 360 * t / (2 * Math.PI), Y = (v) => 190 - 120 * v;
  let d = '';
  for (let i = 0; i <= 72; i++) {
    const t = i * Math.PI / 36;
    d += `${i ? ' L' : 'M'}${n1(X(t))} ${n1(Y(Math.cos(t) ** 2))}`;
  }
  return svg(520, 240,
    arrow(50, 190, 450, 190) + arrow(50, 190, 50, 30)
    + area(d + ' L410 190 L50 190 Z') + path(d, ACC)
    + ln(50, 130, 410, 130, SUN, DASH)
    + ln(230, 186, 230, 194) + ln(410, 186, 410, 194) + ln(140, 186, 140, 194) + ln(320, 186, 320, 194)
    + tx(40, 74, '1', 'end') + tx(40, 134, '1/2', 'end') + tx(40, 206, '0', 'end')
    + tx(140, 210, 'π/2', 'middle') + tx(230, 210, 'π', 'middle') + tx(320, 210, '3π/2', 'middle') + tx(410, 210, '2π', 'middle')
    + tx(458, 194, 'θ') + tx(60, 34, 'cos² θ', 'start', ACC)
    + tx(420, 126, 'moyenne 1/2', 'start', SUN));
})();

export default {
  'em-td0': {
    // ================= Exercice 1 : éléments d'intégration =================
    '0.0': [
      { t: String.raw`Repérer le point et écrire le vecteur position`,
        b: [
          { p: String.raw`En cylindriques, $r$ est la distance de $M$ à l'axe $Oz$, $\theta$ l'angle mesuré depuis $Ox$ dans le plan $xOy$, et $z$ la hauteur. Pour aller de $O$ à $M$ : on avance de $r$ dans la direction $\vec u_r$, puis on monte de $z$.` },
          { f: String.raw`\overrightarrow{OM} = r\,\vec u_r + z\,\vec u_z` },
          { warn: String.raw`Pas de terme en $\theta$ dans $\overrightarrow{OM}$. L'angle est caché dans la direction de $\vec u_r$, qui tourne avec $M$.` },
        ] },
      { t: String.raw`Le déplacement élémentaire : une coordonnée à la fois`,
        b: [
          { p: String.raw`On fait varier chaque coordonnée un tout petit peu, les deux autres bloquées, et on note la longueur parcourue.` },
          { list: [
            String.raw`$r$ varie de $dr$ : $M$ s'éloigne de l'axe de $dr$, selon $\vec u_r$.`,
            String.raw`$\theta$ varie de $d\theta$ : $M$ parcourt un arc de cercle de rayon $r$. Longueur d'un arc = rayon $\times$ angle, donc $r\,d\theta$, selon $\vec u_\theta$.`,
            String.raw`$z$ varie de $dz$ : $M$ monte de $dz$, selon $\vec u_z$.`,
          ] },
          { svg: S_PAVE, cap: String.raw`Le plan $xOy$ vu de dessus. Le petit carreau bleu a pour côtés $dr$ et $r\,d\theta$.` },
          { f: String.raw`d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + dz\,\vec u_z` },
        ] },
      { t: String.raw`Les trois surfaces : on bloque une coordonnée`,
        b: [
          { p: String.raw`Règle du cours : on fixe une coordonnée. $d\vec S$ est le produit des deux côtés qui restent, et il est porté par le vecteur de la coordonnée fixée (il est perpendiculaire à la surface).` },
          { list: [
            String.raw`$z$ fixé (un disque, une base) : côtés $dr$ et $r\,d\theta$, donc $d\vec S_1 = r\,dr\,d\theta\,\vec u_z$.`,
            String.raw`$\theta$ fixé (un demi-plan contenant $Oz$) : côtés $dr$ et $dz$, donc $d\vec S_2 = dr\,dz\,\vec u_\theta$.`,
            String.raw`$r$ fixé (la paroi d'un cylindre) : côtés $r\,d\theta$ et $dz$, donc $d\vec S_3 = r\,d\theta\,dz\,\vec u_r$.`,
          ] },
        ] },
      { t: String.raw`Le volume, les unités et les domaines`,
        b: [
          { p: String.raw`Le volume élémentaire est le produit des trois côtés du petit pavé :` },
          { f: String.raw`d\tau = dr \times r\,d\theta \times dz = r\,dr\,d\theta\,dz` },
          { list: [
            String.raw`Unités : $r$, $z$, $dr$, $dz$ sont en mètres et $d\theta$ est sans dimension. Donc $\overrightarrow{OM}$ et $d\vec l$ sont en $\mathrm{m}$, les $d\vec S$ en $\mathrm{m^2}$ et $d\tau$ en $\mathrm{m^3}$.`,
            String.raw`Domaines : $r \ge 0$ (une distance), $\theta \in [0, 2\pi]$ (un tour complet autour de $Oz$), $z$ réel quelconque.`,
          ] },
          { p: String.raw`Contrôle rapide : chaque $d\vec S$ contient exactement deux longueurs, $d\tau$ en contient trois. Si un $r$ manque devant $d\theta$, l'unité est fausse.` },
        ] },
    ],

    '0.1': [
      { t: String.raw`Le volume : quel élément, quelles bornes`,
        b: [
          { p: String.raw`Un volume est la somme de tous les petits volumes $d\tau$ contenus dans l'objet. En cylindriques, $d\tau = r\,dr\,d\theta\,dz$. Les bornes sont celles de l'énoncé : $r$ de $0$ à $R$, $\theta$ de $0$ à $\dfrac{\pi}{3}$, $z$ de $0$ à $h$.` },
          { f: String.raw`V = \iiint d\tau = \int_{r=0}^{R}\int_{\theta=0}^{\pi/3}\int_{z=0}^{h} r\,dr\,d\theta\,dz` },
          { p: String.raw`Les bornes sont des constantes et la fonction à intégrer ($r$) est un produit de facteurs qui ne dépendent chacun que d'une variable. On peut donc séparer en trois intégrales simples.` },
          { f: String.raw`V = \int_0^R r\,dr \times \int_0^{\pi/3} d\theta \times \int_0^h dz` },
        ] },
      { t: String.raw`Les trois intégrales, une par une`,
        b: [
          { f: String.raw`\int_0^R r\,dr = \left[\frac{r^2}{2}\right]_0^R = \frac{R^2}{2} \qquad \int_0^{\pi/3} d\theta = \big[\theta\big]_0^{\pi/3} = \frac{\pi}{3} \qquad \int_0^h dz = \big[z\big]_0^h = h` },
          { p: String.raw`On multiplie les trois résultats :` },
          { f: String.raw`V = \frac{R^2}{2}\times\frac{\pi}{3}\times h = \frac{\pi R^2 h}{6}` },
        ] },
      { t: String.raw`Contrôle du volume`,
        b: [
          { list: [
            String.raw`Unité : $R^2 h$ est en $\mathrm{m^3}$, c'est bien un volume.`,
            String.raw`Bon sens : l'angle $\dfrac{\pi}{3}$ est un sixième du tour complet $2\pi$. On trouve bien un sixième du cylindre entier $\pi R^2 h$.`,
          ] },
        ] },
      { t: String.raw`La face courbe : ce qui change`,
        b: [
          { p: String.raw`Sur la face courbe, $r$ est bloqué à la valeur $R$ : ce n'est plus une variable. On se déplace seulement en $\theta$ et en $z$. L'élément de surface est celui de « $r$ fixé », avec $r = R$ :` },
          { f: String.raw`dS = R\,d\theta\,dz` },
          { svg: S_DEV, cap: String.raw`À gauche le secteur vu de dessus : la face courbe est l'arc jaune, qui monte sur la hauteur $h$. Déroulée, c'est un rectangle de côtés $R\times\frac{\pi}{3}$ et $h$.` },
          { warn: String.raw`N'écris pas $r\,dr\,d\theta$ ici : c'est l'élément d'une base ($z$ fixé). Et on n'intègre pas sur $r$, puisque $r$ ne varie pas.` },
        ] },
      { t: String.raw`Calcul de l'aire courbe et contrôle`,
        b: [
          { p: String.raw`$R$ est une constante, on la sort. Il reste deux intégrales simples déjà calculées.` },
          { f: String.raw`S_c = \int_0^{\pi/3}\!\!\int_0^h R\,d\theta\,dz = R\times\int_0^{\pi/3} d\theta\times\int_0^h dz = R\times\frac{\pi}{3}\times h = \frac{\pi R h}{3}` },
          { p: String.raw`Contrôle : $R h$ est en $\mathrm{m^2}$. Et c'est un sixième de la surface latérale $2\pi R h$ du cylindre entier, comme pour le volume.` },
        ] },
    ],

    '0.2': [
      { t: String.raw`Repérer le point en sphériques`,
        b: [
          { p: String.raw`En sphériques, $r$ est la distance $OM$ au centre, $\theta$ l'angle entre l'axe $Oz$ et $OM$, et $\varphi$ l'angle de rotation autour de $Oz$. Le vecteur $\vec u_r$ pointe de $O$ vers $M$, donc :` },
          { f: String.raw`\overrightarrow{OM} = r\,\vec u_r` },
          { warn: String.raw`Le $r$ sphérique (distance au centre) n'est pas le $r$ cylindrique (distance à l'axe). Et le $\theta$ sphérique part de $Oz$, pas de $Ox$.` },
        ] },
      { t: String.raw`Les trois côtés du petit pavé`,
        b: [
          { p: String.raw`Même méthode qu'en cylindriques : une coordonnée varie, les deux autres sont bloquées.` },
          { list: [
            String.raw`$r$ varie de $dr$ : $M$ s'éloigne de $O$ de $dr$, selon $\vec u_r$.`,
            String.raw`$\theta$ varie de $d\theta$ : $M$ parcourt un arc de rayon $r$, de longueur $r\,d\theta$, selon $\vec u_\theta$.`,
            String.raw`$\varphi$ varie de $d\varphi$ : $M$ tourne autour de $Oz$ sur un cercle dont le rayon est sa distance à l'axe, $r\sin\theta$. Longueur $r\sin\theta\,d\varphi$, selon $\vec u_\varphi$.`,
          ] },
          { svg: S_SPH, cap: String.raw`Coupe par un plan contenant $Oz$ et $M$. La distance de $M$ à l'axe se lit dans le triangle rectangle : $r\sin\theta$.` },
          { f: String.raw`d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + r\sin\theta\,d\varphi\,\vec u_\varphi` },
        ] },
      { t: String.raw`Surface de la sphère et volume élémentaire`,
        b: [
          { p: String.raw`Sur la sphère, $r$ est fixé à $R$. La surface élémentaire est le produit des deux côtés restants, pris en $r = R$, et elle est portée par $\vec u_r$ (coordonnée fixée).` },
          { f: String.raw`d\vec S = (R\,d\theta)\times(R\sin\theta\,d\varphi)\,\vec u_r = R^2\sin\theta\,d\theta\,d\varphi\,\vec u_r` },
          { p: String.raw`Le volume élémentaire est le produit des trois côtés :` },
          { f: String.raw`d\tau = dr\times r\,d\theta\times r\sin\theta\,d\varphi = r^2\sin\theta\,dr\,d\theta\,d\varphi` },
        ] },
      { t: String.raw`Les domaines, et pourquoi le sien à chaque angle`,
        b: [
          { list: [
            String.raw`$r \ge 0$ : une distance.`,
            String.raw`$\theta \in [0, \pi]$ : de l'axe $Oz$ vers le haut ($\theta = 0$) à l'axe vers le bas ($\theta = \pi$). Un demi-tour suffit.`,
            String.raw`$\varphi \in [0, 2\pi]$ : le tour complet autour de $Oz$. C'est lui qui fait tourner le demi-cercle décrit par $\theta$ et balaie toute la sphère.`,
          ] },
          { warn: String.raw`Si tu intègres $\theta$ de $0$ à $2\pi$, tu obtiens $\int_0^{2\pi}\sin\theta\,d\theta = 0$ : la surface de la sphère sortirait nulle. Signe que les bornes sont fausses.` },
        ] },
    ],

    '0.3': [
      { t: String.raw`Aire de la calotte : poser l'intégrale`,
        b: [
          { p: String.raw`La calotte est un morceau de la sphère : $r = R$ est fixé, on prend donc $dS = R^2\sin\theta\,d\theta\,d\varphi$. Bornes : $\theta$ de $0$ à $\dfrac{\pi}{3}$ (énoncé), et $\varphi$ de $0$ à $2\pi$ car la calotte fait tout le tour de l'axe $Oz$.` },
          { svg: S_BANDE, cap: String.raw`Sphère en coupe. Intégrer sur $\varphi$ revient à découper la calotte en bandes circulaires ; intégrer sur $\theta$ revient à les additionner du pôle jusqu'à $\frac{\pi}{3}$.` },
          { f: String.raw`S = \int_{\theta=0}^{\pi/3}\int_{\varphi=0}^{2\pi} R^2\sin\theta\,d\theta\,d\varphi = R^2\int_0^{\pi/3}\sin\theta\,d\theta\times\int_0^{2\pi}d\varphi`, n: String.raw`$R^2$ est constant, on le sort. Les bornes sont constantes, on sépare.` },
        ] },
      { t: String.raw`Les deux intégrales angulaires`,
        b: [
          { p: String.raw`Une primitive de $\sin\theta$ est $-\cos\theta$. On calcule « valeur en haut moins valeur en bas » :` },
          { f: String.raw`\int_0^{\pi/3}\sin\theta\,d\theta = \big[-\cos\theta\big]_0^{\pi/3} = -\cos\frac{\pi}{3} + \cos 0 = -\frac12 + 1 = \frac12` },
          { f: String.raw`\int_0^{2\pi}d\varphi = 2\pi` },
          { warn: String.raw`Attention au double signe moins : $-(-\cos 0) = +1$. Un résultat négatif pour une aire doit t'alerter.` },
        ] },
      { t: String.raw`Résultat pour l'aire`,
        b: [
          { f: String.raw`S = R^2\times\frac12\times 2\pi = \pi R^2` },
        ] },
      { t: String.raw`Volume de la portion de boule`,
        b: [
          { p: String.raw`Cette fois $r$ varie aussi, de $0$ à $R$. On prend $d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi$ avec le même domaine angulaire. Les deux intégrales angulaires sont déjà faites ; seule celle sur $r$ est nouvelle.` },
          { f: String.raw`V' = \int_0^R r^2\,dr\times\int_0^{\pi/3}\sin\theta\,d\theta\times\int_0^{2\pi}d\varphi \qquad\text{avec}\qquad \int_0^R r^2\,dr = \left[\frac{r^3}{3}\right]_0^R = \frac{R^3}{3}` },
          { f: String.raw`V' = \frac{R^3}{3}\times\frac12\times 2\pi = \frac{\pi R^3}{3}` },
        ] },
      { t: String.raw`Contrôle : un quart de la sphère`,
        b: [
          { list: [
            String.raw`Unités : $R^2$ en $\mathrm{m^2}$ pour l'aire, $R^3$ en $\mathrm{m^3}$ pour le volume.`,
            String.raw`$\dfrac{S}{4\pi R^2} = \dfrac{\pi R^2}{4\pi R^2} = \dfrac14$ et $\dfrac{V'}{\frac43\pi R^3} = \dfrac{\pi R^3}{3}\times\dfrac{3}{4\pi R^3} = \dfrac14$ : même fraction, car les deux calculs partagent la même intégrale angulaire.`,
          ] },
          { warn: String.raw`L'angle $\dfrac{\pi}{3}$ est un tiers de $\pi$, mais la calotte n'est pas un tiers de la sphère. Le facteur $\sin\theta$ pèse peu près du pôle : les bandes y sont petites (rayon $R\sin\theta$).` },
        ] },
    ],

    // ================= Exercice 2 : gradients et unités =================
    '1.0': [
      { t: String.raw`D'où vient la formule : dérivée divisée par longueur`,
        b: [
          { p: String.raw`Le cours définit le gradient par $df = \overrightarrow{\mathrm{grad}}\,f\cdot d\vec l$. Chaque composante du gradient est donc la variation de $f$ divisée par la longueur parcourue dans la direction correspondante.` },
          { svg: S_GRAD, cap: String.raw`Quand seul $\theta$ varie, on avance de $r\,d\theta$ : la composante sur $\vec u_\theta$ est $\frac{1}{r}\frac{\partial f}{\partial\theta}$.` },
          { p: String.raw`Recette : devant chaque dérivée partielle, on met 1 divisé par ce qui multiplie le « d » dans $d\vec l$.` },
        ] },
      { t: String.raw`En cylindriques`,
        b: [
          { p: String.raw`$d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + dz\,\vec u_z$ : les facteurs sont $1$, $r$ et $1$.` },
          { f: String.raw`\overrightarrow{\mathrm{grad}}\,f = \frac{\partial f}{\partial r}\,\vec u_r + \frac{1}{r}\frac{\partial f}{\partial \theta}\,\vec u_\theta + \frac{\partial f}{\partial z}\,\vec u_z` },
        ] },
      { t: String.raw`En sphériques`,
        b: [
          { p: String.raw`$d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + r\sin\theta\,d\varphi\,\vec u_\varphi$ : les facteurs sont $1$, $r$ et $r\sin\theta$.` },
          { f: String.raw`\overrightarrow{\mathrm{grad}}\,f = \frac{\partial f}{\partial r}\,\vec u_r + \frac{1}{r}\frac{\partial f}{\partial \theta}\,\vec u_\theta + \frac{1}{r\sin\theta}\frac{\partial f}{\partial \varphi}\,\vec u_\varphi` },
        ] },
      { t: String.raw`L'unité de l'opérateur`,
        b: [
          { p: String.raw`Dans chaque composante on divise par une longueur : $dr$, $r\,d\theta$, $dz$ ou $r\sin\theta\,d\varphi$ sont en mètres. L'opérateur gradient est donc en $\mathrm{m^{-1}}$, et $\overrightarrow{\mathrm{grad}}\,f$ a l'unité de $f$ divisée par des mètres.` },
          { warn: String.raw`Test pour ne pas oublier le $\frac{1}{r}$ : $\frac{\partial f}{\partial\theta}$ a la même unité que $f$ (un angle n'a pas d'unité). Sans le $\frac{1}{r}$, cette composante n'aurait pas l'unité des deux autres.` },
        ] },
    ],

    '1.1': [
      { t: String.raw`La méthode et la mise en forme de $V$`,
        b: [
          { p: String.raw`En cartésiennes, $d\vec l = dx\,\vec u_x + dy\,\vec u_y + dz\,\vec u_z$ : tous les facteurs valent 1. Le gradient est simplement le vecteur des trois dérivées partielles. On développe $V$ pour voir les deux termes :` },
          { f: String.raw`V = \frac{V_0}{a^3}\,x^2\,y + V_0\ln\left(\frac{z}{a}\right)` },
          { p: String.raw`Dériver « par rapport à $x$ » veut dire : $y$ et $z$ sont traités comme des nombres fixes. Le premier terme dépend de $x$ et $y$, le second seulement de $z$.` },
        ] },
      { t: String.raw`Dérivée par rapport à x`,
        b: [
          { p: String.raw`Dans le premier terme, $\dfrac{V_0}{a^3}\,y$ est une constante multiplicative et la dérivée de $x^2$ est $2x$. Le second terme ne contient pas $x$ : sa dérivée est nulle.` },
          { f: String.raw`\frac{\partial V}{\partial x} = \frac{V_0}{a^3}\,y\times 2x + 0 = \frac{2V_0\,x\,y}{a^3}` },
        ] },
      { t: String.raw`Dérivée par rapport à y`,
        b: [
          { p: String.raw`Cette fois $\dfrac{V_0}{a^3}\,x^2$ est la constante, et la dérivée de $y$ est $1$. Le logarithme ne contient pas $y$.` },
          { f: String.raw`\frac{\partial V}{\partial y} = \frac{V_0}{a^3}\,x^2\times 1 + 0 = \frac{V_0\,x^2}{a^3}` },
        ] },
      { t: String.raw`Dérivée par rapport à z`,
        b: [
          { p: String.raw`Le premier terme ne contient pas $z$. Pour le logarithme, le plus simple est de le couper en deux : $\ln\left(\dfrac{z}{a}\right) = \ln z - \ln a$, et $\ln a$ est une constante.` },
          { f: String.raw`\frac{\partial V}{\partial z} = 0 + V_0\,\frac{\partial}{\partial z}\big(\ln z - \ln a\big) = V_0\times\frac{1}{z} = \frac{V_0}{z}` },
          { warn: String.raw`La réponse n'est pas $\dfrac{V_0\,a}{z}$ ni $\dfrac{V_0}{a z}$ : la constante $a$ disparaît complètement.` },
        ] },
      { t: String.raw`Passer au champ et contrôler`,
        b: [
          { p: String.raw`$\vec E = -\overrightarrow{\mathrm{grad}}\,V$ : on change le signe des trois composantes et on met $-V_0$ en facteur.` },
          { f: String.raw`\vec E = -\frac{2V_0\,x\,y}{a^3}\,\vec u_x - \frac{V_0\,x^2}{a^3}\,\vec u_y - \frac{V_0}{z}\,\vec u_z = -V_0\left[\frac{2\,x\,y}{a^3}\,\vec u_x + \frac{x^2}{a^3}\,\vec u_y + \frac{1}{z}\,\vec u_z\right]` },
          { p: String.raw`Contrôle d'unité : $\dfrac{x\,y}{a^3}$, $\dfrac{x^2}{a^3}$ et $\dfrac{1}{z}$ sont tous en $\mathrm{m^{-1}}$. Chaque composante est donc en volts par mètre.` },
        ] },
    ],

    '1.2': [
      { t: String.raw`La formule à appliquer`,
        b: [
          { p: String.raw`$V$ dépend de $(r, \theta, z)$ : on prend le gradient en cylindriques, avec son facteur $\dfrac{1}{r}$ sur la composante $\vec u_\theta$. On développe $V$ :` },
          { f: String.raw`V = \frac{V_0}{a^2}\,r^2\cos(2\theta) + \frac{V_0}{a}\,z` },
          { p: String.raw`Le premier terme dépend de $r$ et de $\theta$, le second seulement de $z$.` },
        ] },
      { t: String.raw`Composante sur $\vec u_r$`,
        b: [
          { p: String.raw`$\theta$ est bloqué, donc $\cos(2\theta)$ est une constante. La dérivée de $r^2$ est $2r$.` },
          { f: String.raw`\frac{\partial V}{\partial r} = \frac{V_0}{a^2}\times 2r\times\cos(2\theta) = \frac{2V_0\,r}{a^2}\cos(2\theta)` },
        ] },
      { t: String.raw`Composante sur $\vec u_\theta$, en deux temps`,
        b: [
          { p: String.raw`D'abord la dérivée par rapport à $\theta$, avec $r$ bloqué. La dérivée de $\cos(2\theta)$ est $-2\sin(2\theta)$ (le 2 vient de la dérivée de $2\theta$).` },
          { f: String.raw`\frac{\partial V}{\partial \theta} = \frac{V_0}{a^2}\,r^2\times\big(-2\sin(2\theta)\big) = -\frac{2V_0\,r^2}{a^2}\sin(2\theta)` },
          { p: String.raw`Ensuite on divise par $r$ : un des deux $r$ se simplifie.` },
          { f: String.raw`\frac{1}{r}\frac{\partial V}{\partial \theta} = -\frac{2V_0\,r}{a^2}\sin(2\theta)` },
        ] },
      { t: String.raw`Composante sur $\vec u_z$`,
        b: [
          { p: String.raw`Seul le terme $\dfrac{V_0}{a}\,z$ contient $z$, et la dérivée de $z$ est $1$.` },
          { f: String.raw`\frac{\partial V}{\partial z} = \frac{V_0}{a}` },
        ] },
      { t: String.raw`Le champ : signes, factorisation, contrôle`,
        b: [
          { p: String.raw`On change le signe de chaque composante. Attention à la deuxième : moins par moins donne plus.` },
          { f: String.raw`\vec E = -\frac{2V_0\,r}{a^2}\cos(2\theta)\,\vec u_r + \frac{2V_0\,r}{a^2}\sin(2\theta)\,\vec u_\theta - \frac{V_0}{a}\,\vec u_z` },
          { p: String.raw`Les deux premières composantes ont $\dfrac{2V_0\,r}{a^2}$ en commun, on le met en facteur :` },
          { f: String.raw`\vec E = \frac{2V_0\,r}{a^2}\Big[-\cos(2\theta)\,\vec u_r + \sin(2\theta)\,\vec u_\theta\Big] - \frac{V_0}{a}\,\vec u_z` },
          { p: String.raw`Contrôle : $\dfrac{r}{a^2}$ et $\dfrac{1}{a}$ sont en $\mathrm{m^{-1}}$, donc tout est en volts par mètre. Si tu avais oublié le $\dfrac{1}{r}$, la composante $\vec u_\theta$ serait en $r^2$, en volts : incohérent.` },
        ] },
    ],

    '1.3': [
      { t: String.raw`La formule et la forme de $V$`,
        b: [
          { p: String.raw`$V$ dépend de $(r, \theta, \varphi)$ : gradient en sphériques, avec $\dfrac{1}{r}$ sur $\vec u_\theta$ et $\dfrac{1}{r\sin\theta}$ sur $\vec u_\varphi$. Ici $V$ est un produit de trois facteurs, un par variable :` },
          { f: String.raw`V = \frac{E_0}{b}\times r^2\times\sin\theta\times\cos\varphi` },
          { p: String.raw`Pour chaque dérivée, on ne dérive que le facteur qui contient la variable ; les deux autres restent tels quels.` },
        ] },
      { t: String.raw`Composante sur $\vec u_r$`,
        b: [
          { p: String.raw`On dérive $r^2$, qui donne $2r$.` },
          { f: String.raw`\frac{\partial V}{\partial r} = \frac{E_0}{b}\times 2r\times\sin\theta\cos\varphi = \frac{2E_0\,r}{b}\sin\theta\cos\varphi` },
        ] },
      { t: String.raw`Composante sur $\vec u_\theta$`,
        b: [
          { p: String.raw`On dérive $\sin\theta$, qui donne $\cos\theta$, puis on divise par $r$.` },
          { f: String.raw`\frac{\partial V}{\partial \theta} = \frac{E_0\,r^2}{b}\cos\theta\cos\varphi \qquad\Longrightarrow\qquad \frac{1}{r}\frac{\partial V}{\partial \theta} = \frac{E_0\,r}{b}\cos\theta\cos\varphi` },
        ] },
      { t: String.raw`Composante sur $\vec u_\varphi$`,
        b: [
          { p: String.raw`On dérive $\cos\varphi$, qui donne $-\sin\varphi$.` },
          { f: String.raw`\frac{\partial V}{\partial \varphi} = -\frac{E_0\,r^2}{b}\sin\theta\sin\varphi` },
          { p: String.raw`Puis on divise par $r\sin\theta$ : un $r$ se simplifie, et le $\sin\theta$ aussi.` },
          { f: String.raw`\frac{1}{r\sin\theta}\frac{\partial V}{\partial \varphi} = -\frac{E_0\,r^2\sin\theta\sin\varphi}{b\;r\sin\theta} = -\frac{E_0\,r}{b}\sin\varphi` },
        ] },
      { t: String.raw`Le champ et le contrôle`,
        b: [
          { p: String.raw`On change les trois signes (le dernier devient positif) et on met $\dfrac{E_0\,r}{b}$ en facteur.` },
          { f: String.raw`\vec E = \frac{E_0\,r}{b}\Big[-2\sin\theta\cos\varphi\,\vec u_r - \cos\theta\cos\varphi\,\vec u_\theta + \sin\varphi\,\vec u_\varphi\Big]` },
          { p: String.raw`Contrôle : les trois composantes ont le même préfacteur $\dfrac{E_0\,r}{b}$, multiplié par des sinus et cosinus sans dimension. Même unité partout, c'est bon signe.` },
        ] },
    ],

    '1.4': [
      { t: String.raw`L'unité du champ`,
        b: [
          { p: String.raw`$\vec E = -\overrightarrow{\mathrm{grad}}\,V$, et l'opérateur gradient est en $\mathrm{m^{-1}}$ (première question). Donc $\vec E$ est en volts divisés par des mètres : $\mathrm{V\cdot m^{-1}}$.` },
        ] },
      { t: String.raw`La constante a : l'argument du logarithme`,
        b: [
          { p: String.raw`Règle : l'argument d'un logarithme (comme d'un sinus ou d'une exponentielle) est un nombre sans unité. Dans $\ln\left(\dfrac{z}{a}\right)$, $z$ est en mètres, donc $a$ est en mètres.` },
          { p: String.raw`On vérifie avec les autres termes : $\dfrac{x^2 y}{a^3}$ est en $\dfrac{\mathrm{m^3}}{\mathrm{m^3}}$, et $\dfrac{r^2}{a^2}$, $\dfrac{z}{a}$ sont sans dimension aussi. Tout est cohérent.` },
        ] },
      { t: String.raw`Les constantes $V_0$ et $E_0$`,
        b: [
          { list: [
            String.raw`$V_0$ : dans les deux premiers potentiels, $V = V_0\times[\text{crochet sans dimension}]$. Comme $V$ est en volts, $V_0$ est en volts.`,
            String.raw`$E_0$ : l'énoncé dit qu'il est homogène à un champ électrique, donc $\mathrm{V\cdot m^{-1}}$.`,
          ] },
        ] },
      { t: String.raw`La constante b : équation aux unités`,
        b: [
          { p: String.raw`Dans $V = E_0\,\dfrac{r^2}{b}\sin\theta\cos\varphi$, les sinus et cosinus sont sans dimension. On écrit l'égalité des unités, en notant $[b]$ l'unité de $b$ :` },
          { f: String.raw`\mathrm{V} = \frac{\mathrm{V\cdot m^{-1}}\times\mathrm{m^2}}{[b]} = \frac{\mathrm{V\cdot m}}{[b]} \qquad\Longrightarrow\qquad [b] = \mathrm{m}` },
          { p: String.raw`Contrôle avec le champ trouvé : $\dfrac{E_0\,r}{b}$ est en $\mathrm{V\cdot m^{-1}}\times\dfrac{\mathrm{m}}{\mathrm{m}}$, soit $\mathrm{V\cdot m^{-1}}$. C'est bien l'unité de $\vec E$.` },
        ] },
    ],

    // ================= Exercice 3 : flux =================
    '2.0': [
      { t: String.raw`Découper la surface fermée et orienter`,
        b: [
          { p: String.raw`Le cylindre fermé est fait de trois faces. Pour une surface fermée, la convention est la normale sortante : $d\vec S$ pointe de l'intérieur vers l'extérieur. Pour chaque face on se demande : quelle coordonnée est fixée, et de quel côté est l'extérieur ?` },
          { svg: S_CYLN, cap: String.raw`Les trois faces et leur normale sortante (en jaune).` },
        ] },
      { t: String.raw`La surface latérale`,
        b: [
          { p: String.raw`C'est la face $r = a$ : $r$ est fixé. Les deux côtés restants sont $a\,d\theta$ (l'arc, pris en $r = a$) et $dz$. La direction est $\vec u_r$, qui s'éloigne de l'axe : c'est bien vers l'extérieur.` },
          { f: String.raw`d\vec S = a\,d\theta\,dz\,\vec u_r` },
        ] },
      { t: String.raw`Les deux bases`,
        b: [
          { p: String.raw`Sur une base, $z$ est fixé. Les côtés restants sont $dr$ et $r\,d\theta$, et la direction est portée par $\vec u_z$. Ici $r$ reste une variable (de $0$ à $a$), on garde donc un petit $r$.` },
          { list: [
            String.raw`Base du haut ($z = h$) : l'extérieur est au-dessus, donc $d\vec S = +\,r\,dr\,d\theta\,\vec u_z$.`,
            String.raw`Base du bas ($z = 0$) : l'extérieur est en dessous, donc $d\vec S = -\,r\,dr\,d\theta\,\vec u_z$.`,
          ] },
          { warn: String.raw`Le signe moins de la base du bas est le point noté. Sans lui, tu comptes un flux entrant comme un flux sortant.` },
        ] },
    ],

    '2.1': [
      { t: String.raw`Ce qu'on calcule et la valeur du champ sur la face`,
        b: [
          { p: String.raw`Le flux à travers une surface est $\Phi = \iint \vec A\cdot d\vec S$. Première chose à faire : écrire le champ sur la face. Sur la surface latérale, $r = a$, donc $\dfrac{r}{a} = 1$ :` },
          { f: String.raw`\vec A(r = a) = A_0\left[\vec u_r + \frac{z}{h}\,\vec u_z\right]` },
        ] },
      { t: String.raw`Le produit scalaire`,
        b: [
          { p: String.raw`On multiplie par $d\vec S = a\,d\theta\,dz\,\vec u_r$. La base est orthonormée : $\vec u_r\cdot\vec u_r = 1$ et $\vec u_z\cdot\vec u_r = 0$. La composante verticale du champ longe la paroi sans la traverser.` },
          { f: String.raw`\vec A\cdot d\vec S = A_0\left[1 + \frac{z}{h}\times 0\right] a\,d\theta\,dz = A_0\,a\,d\theta\,dz` },
          { svg: S_LAT, cap: String.raw`Coupe du cylindre par un demi-plan contenant l'axe. Seule la composante radiale du champ traverse la paroi.` },
        ] },
      { t: String.raw`L'intégrale`,
        b: [
          { p: String.raw`La paroi fait tout le tour ($\theta$ de $0$ à $2\pi$) sur toute la hauteur ($z$ de $0$ à $h$). $A_0\,a$ est constant, on le sort.` },
          { f: String.raw`\Phi_{\text{lat}} = A_0\,a\int_0^{2\pi}d\theta\times\int_0^h dz = A_0\,a\times 2\pi\times h = 2\pi A_0\,a\,h` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { p: String.raw`La composante qui traverse vaut $A_0$ partout sur la paroi. Le flux doit donc être $A_0$ fois l'aire de la paroi, soit $A_0\times 2\pi a h$ : c'est bien ce qu'on trouve. Unité : celle de $A_0$ multipliée par des $\mathrm{m^2}$.` },
        ] },
    ],

    '2.2': [
      { t: String.raw`Base du haut : champ, produit scalaire`,
        b: [
          { p: String.raw`Sur cette base, $z = h$, donc $\dfrac{z}{h} = 1$ et $\vec A = A_0\,\dfrac{r}{a}\big[\vec u_r + \vec u_z\big]$. On multiplie par $d\vec S = r\,dr\,d\theta\,\vec u_z$ : seule la composante sur $\vec u_z$ reste ($\vec u_r\cdot\vec u_z = 0$).` },
          { f: String.raw`\vec A\cdot d\vec S = A_0\,\frac{r}{a}\times r\,dr\,d\theta = \frac{A_0}{a}\,r^2\,dr\,d\theta` },
          { svg: S_TOP, cap: String.raw`La base du haut vue de dessus. Le champ qui la traverse dépend de $r$ : il faut intégrer, pas multiplier par l'aire.` },
        ] },
      { t: String.raw`Base du haut : l'intégrale`,
        b: [
          { p: String.raw`Bornes du disque : $r$ de $0$ à $a$, $\theta$ de $0$ à $2\pi$. On sort la constante $\dfrac{A_0}{a}$ et on sépare.` },
          { f: String.raw`\Phi_{\text{haut}} = \frac{A_0}{a}\int_0^a r^2\,dr\times\int_0^{2\pi}d\theta \qquad\text{avec}\qquad \int_0^a r^2\,dr = \left[\frac{r^3}{3}\right]_0^a = \frac{a^3}{3}` },
          { f: String.raw`\Phi_{\text{haut}} = \frac{A_0}{a}\times\frac{a^3}{3}\times 2\pi = \frac{2\pi A_0\,a^2}{3}`, n: String.raw`$\frac{a^3}{a} = a^2$.` },
          { warn: String.raw`Deux facteurs $r$ sous l'intégrale : celui du champ ($\frac{r}{a}$) et celui de $dS = r\,dr\,d\theta$. En oublier un donne $\pi A_0\,a$, qui n'a même pas la bonne unité.` },
        ] },
      { t: String.raw`Base du bas`,
        b: [
          { p: String.raw`En $z = 0$, $\dfrac{z}{h} = 0$ : le champ se réduit à $\vec A = A_0\,\dfrac{r}{a}\,\vec u_r$. Il est horizontal, il glisse le long de la base sans la traverser.` },
          { f: String.raw`\vec A\cdot d\vec S = A_0\,\frac{r}{a}\,\vec u_r\cdot\big(-r\,dr\,d\theta\,\vec u_z\big) = 0 \qquad\Longrightarrow\qquad \Phi_{\text{bas}} = 0` },
        ] },
      { t: String.raw`Flux total`,
        b: [
          { p: String.raw`Le flux sortant de la surface fermée est la somme des trois flux. On met ensuite $2\pi A_0\,a$ en facteur.` },
          { f: String.raw`\Phi = 2\pi A_0\,a\,h + \frac{2\pi A_0\,a^2}{3} + 0 = 2\pi A_0\,a\left(h + \frac{a}{3}\right)` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { list: [
            String.raw`Homogénéité : $a\,h$ et $a^2$ sont deux surfaces, on peut les additionner. Dans la parenthèse, $h$ et $\frac{a}{3}$ sont deux longueurs.`,
            String.raw`Ordre de grandeur : $\Phi_{\text{haut}} = \frac23\times A_0\,\pi a^2$. C'est moins que $A_0\times\pi a^2$, logique puisque le champ vaut moins que $A_0$ partout sauf au bord.`,
          ] },
        ] },
    ],

    '2.3': [
      { t: String.raw`Mise en place : surface, champ, produit scalaire`,
        b: [
          { p: String.raw`Sur la sphère de rayon $R$, l'élément de surface sortant est $d\vec S = R^2\sin\theta\,d\theta\,d\varphi\,\vec u_r$ (exercice 1). Le champ $\vec G$ est porté par $\vec u_r$ lui aussi, et $\vec u_r\cdot\vec u_r = 1$ :` },
          { f: String.raw`\vec G\cdot d\vec S = G_0\cos^2\theta\times R^2\sin\theta\,d\theta\,d\varphi` },
          { svg: S_G, cap: String.raw`Coupe de la sphère. Le champ est fort près des pôles, nul sur l'équateur, et sortant partout.` },
        ] },
      { t: String.raw`Poser l'intégrale sur toute la sphère`,
        b: [
          { p: String.raw`Sphère entière : $\theta$ de $0$ à $\pi$ et $\varphi$ de $0$ à $2\pi$. On sort $G_0 R^2$ et on sépare les deux angles.` },
          { f: String.raw`\Phi = G_0 R^2\int_0^{\pi}\cos^2\theta\,\sin\theta\,d\theta\times\int_0^{2\pi}d\varphi` },
          { warn: String.raw`Le champ n'a pas la même valeur partout sur la sphère : tu ne peux pas écrire $G_0\times 4\pi R^2$. Le $\cos^2\theta$ reste sous l'intégrale.` },
        ] },
      { t: String.raw`Trouver la primitive`,
        b: [
          { p: String.raw`On reconnaît une fonction ($\cos\theta$) au carré, multipliée par sa dérivée au signe près ($-\sin\theta$). On pose $u = \cos\theta$, donc $du = -\sin\theta\,d\theta$ :` },
          { f: String.raw`\int\cos^2\theta\,\sin\theta\,d\theta = -\int u^2\,du = -\frac{u^3}{3} = -\frac{\cos^3\theta}{3}` },
          { p: String.raw`Vérification en dérivant : $\dfrac{d}{d\theta}\left(-\dfrac{\cos^3\theta}{3}\right) = -\dfrac{3\cos^2\theta\times(-\sin\theta)}{3} = \cos^2\theta\,\sin\theta$. C'est bon.` },
        ] },
      { t: String.raw`Évaluer entre 0 et pi`,
        b: [
          { p: String.raw`On utilise $\cos\pi = -1$, donc $\cos^3\pi = -1$, et $\cos 0 = 1$.` },
          { f: String.raw`\left[-\frac{\cos^3\theta}{3}\right]_0^{\pi} = \left(-\frac{(-1)^3}{3}\right) - \left(-\frac{1^3}{3}\right) = \frac13 + \frac13 = \frac23` },
          { p: String.raw`Les deux hémisphères contribuent chacun pour $\dfrac13$ : le champ sort en haut comme en bas, rien ne se compense.` },
        ] },
      { t: String.raw`Le flux sortant`,
        b: [
          { f: String.raw`\Phi = G_0 R^2\times\frac23\times 2\pi = \frac{4\pi G_0 R^2}{3}` },
          { p: String.raw`Contrôle : c'est $\dfrac13\times G_0\times 4\pi R^2$. Le facteur $\dfrac13$ est la valeur moyenne de $\cos^2\theta$ sur la sphère : inférieur à 1, comme attendu pour un champ qui s'annule sur l'équateur.` },
        ] },
      { t: String.raw`Le flux de l'extérieur vers l'intérieur`,
        b: [
          { p: String.raw`Changer le sens de comptage, c'est remplacer $d\vec S$ par $-d\vec S$ (normale entrante). Chaque produit scalaire change de signe, donc l'intégrale aussi :` },
          { f: String.raw`\Phi_{\text{entrant}} = -\Phi = -\frac{4\pi G_0 R^2}{3}` },
          { p: String.raw`Aucun nouveau calcul : seul le signe change.` },
        ] },
    ],

    // ================= Exercice 4 : circulation =================
    '3.0': [
      { t: String.raw`Partir du déplacement général et bloquer ce qui ne varie pas`,
        b: [
          { p: String.raw`En cylindriques, $d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + dz\,\vec u_z$. Sur le cercle $\Gamma$, deux coordonnées sont fixées : $r = R$ et $z = 0$. Une coordonnée fixée ne varie pas, donc $dr = 0$ et $dz = 0$.` },
          { svg: S_CERCLE, cap: String.raw`Le cercle $\Gamma$ dans le plan $z = 0$. Le déplacement élémentaire est tangent au cercle.` },
        ] },
      { t: String.raw`Le résultat, le sens et un contrôle`,
        b: [
          { p: String.raw`Il ne reste que le terme en $d\theta$, pris en $r = R$ :` },
          { f: String.raw`d\vec l = R\,d\theta\,\vec u_\theta \qquad \theta \text{ de } 0 \text{ à } 2\pi \text{ pour un tour}` },
          { p: String.raw`Le sens trigonométrique est celui des $\theta$ croissants, c'est aussi le sens de $\vec u_\theta$ : pas de signe moins. Contrôle : la somme des longueurs $R\,d\theta$ sur un tour vaut $R\times 2\pi$, le périmètre du cercle.` },
        ] },
    ],

    '3.1': [
      { t: String.raw`Écrire la circulation et le champ sur le cercle`,
        b: [
          { p: String.raw`La circulation d'un champ le long d'une courbe est $C = \int \vec A\cdot d\vec l$. Sur le cercle, $r = R$, donc $\vec A_1 = A_0\cos\theta\,\vec u_r$ et $d\vec l = R\,d\theta\,\vec u_\theta$.` },
        ] },
      { t: String.raw`Regarder les directions avant de calculer`,
        b: [
          { p: String.raw`$\vec A_1$ est porté par $\vec u_r$ et $d\vec l$ par $\vec u_\theta$. Ces deux vecteurs sont perpendiculaires : $\vec u_r\cdot\vec u_\theta = 0$.` },
          { f: String.raw`\vec A_1\cdot d\vec l = A_0\cos\theta\;R\,d\theta\;\big(\vec u_r\cdot\vec u_\theta\big) = 0 \qquad\Longrightarrow\qquad C_1 = 0` },
          { svg: S_A1, cap: String.raw`Un champ radial est perpendiculaire au déplacement en tout point du cercle.` },
          { warn: String.raw`Ne te lance pas dans $\int_0^{2\pi}\cos\theta\,d\theta$. Elle vaut zéro aussi, mais ce n'est pas la bonne raison : la circulation serait nulle même sur un quart de cercle, parce que le produit scalaire est nul en chaque point.` },
        ] },
    ],

    '3.2': [
      { t: String.raw`Poser l'intégrale`,
        b: [
          { p: String.raw`Cette fois le champ est porté par $\vec u_\theta$, comme $d\vec l$ : $\vec u_\theta\cdot\vec u_\theta = 1$. Le contour est fermé (d'où le rond sur le signe intégrale), parcouru avec $\theta$ de $0$ à $2\pi$.` },
          { f: String.raw`C_2 = \oint_\Gamma \vec A_2\cdot d\vec l = \int_0^{2\pi} A_0\cos^2\theta\;R\,d\theta = A_0 R\int_0^{2\pi}\cos^2\theta\,d\theta` },
        ] },
      { t: String.raw`Linéariser le cosinus carré`,
        b: [
          { p: String.raw`On ne connaît pas directement une primitive de $\cos^2\theta$. On part de la formule de l'angle double $\cos(2\theta) = 2\cos^2\theta - 1$ et on isole $\cos^2\theta$ :` },
          { f: String.raw`\cos^2\theta = \frac{1 + \cos(2\theta)}{2} = \frac12 + \frac{\cos(2\theta)}{2}` },
        ] },
      { t: String.raw`Primitive terme à terme`,
        b: [
          { p: String.raw`Une primitive de $\dfrac12$ est $\dfrac{\theta}{2}$. Une primitive de $\cos(2\theta)$ est $\dfrac{\sin(2\theta)}{2}$ ; avec le $\dfrac12$ devant, cela donne $\dfrac{\sin(2\theta)}{4}$.` },
          { f: String.raw`\int\cos^2\theta\,d\theta = \frac{\theta}{2} + \frac{\sin(2\theta)}{4}` },
        ] },
      { t: String.raw`Évaluer sur un tour`,
        b: [
          { p: String.raw`En $\theta = 2\pi$ : $\dfrac{2\pi}{2} = \pi$ et $\sin(4\pi) = 0$. En $\theta = 0$ : tout est nul.` },
          { f: String.raw`\left[\frac{\theta}{2} + \frac{\sin(2\theta)}{4}\right]_0^{2\pi} = \left(\pi + 0\right) - \left(0 + 0\right) = \pi \qquad\Longrightarrow\qquad C_2 = \pi A_0 R` },
        ] },
      { t: String.raw`Contrôle par la valeur moyenne`,
        b: [
          { svg: S_COS2, cap: String.raw`Sur un tour, $\cos^2\theta$ oscille entre $0$ et $1$ autour de sa moyenne $\frac12$. L'aire sous la courbe vaut $\frac12\times 2\pi = \pi$.` },
          { p: String.raw`Lecture : $C_2 = \big(\text{valeur moyenne du champ}\big)\times\big(\text{longueur du cercle}\big) = \dfrac{A_0}{2}\times 2\pi R = \pi A_0 R$. Pour $A_0$ positif le résultat est positif : le champ est partout dans le sens du parcours.` },
        ] },
    ],

    '3.3': [
      { t: String.raw`Même intégrale, nouvelles bornes`,
        b: [
          { p: String.raw`Rien ne change sauf le chemin : $\theta$ va de $0$ à $\pi$. On garde la primitive de la question précédente.` },
          { f: String.raw`C_2' = A_0 R\int_0^{\pi}\cos^2\theta\,d\theta = A_0 R\left[\frac{\theta}{2} + \frac{\sin(2\theta)}{4}\right]_0^{\pi}` },
        ] },
      { t: String.raw`Évaluer`,
        b: [
          { p: String.raw`En $\theta = \pi$ : $\dfrac{\pi}{2}$ et $\sin(2\pi) = 0$. En $\theta = 0$ : zéro.` },
          { f: String.raw`C_2' = A_0 R\left(\frac{\pi}{2} + 0 - 0\right) = \frac{\pi A_0 R}{2}` },
        ] },
      { t: String.raw`Pourquoi exactement la moitié`,
        b: [
          { p: String.raw`Regarde la courbe de $\cos^2\theta$ de la question précédente : le motif entre $0$ et $\pi$ se répète à l'identique entre $\pi$ et $2\pi$ (période $\pi$). Chaque demi-cercle apporte donc la même circulation, la moitié de $C_2$.` },
          { warn: String.raw`Ce raisonnement « demi-chemin, demi-résultat » ne marche que parce que le champ se répète. Pour un champ quelconque, refais l'intégrale avec les nouvelles bornes.` },
        ] },
    ],

    '3.4': [
      { t: String.raw`La propriété du cours à utiliser`,
        b: [
          { p: String.raw`Un champ de gradient s'écrit $\vec A = \overrightarrow{\mathrm{grad}}\,F$. Comme $dF = \overrightarrow{\mathrm{grad}}\,F\cdot d\vec l$, sa circulation de $M_1$ à $M_2$ est la somme des petites variations de $F$ :` },
          { f: String.raw`\int_{M_1}^{M_2}\overrightarrow{\mathrm{grad}}\,F\cdot d\vec l = \int_{M_1}^{M_2} dF = F(M_2) - F(M_1)` },
          { p: String.raw`Elle ne dépend que des deux extrémités, pas du chemin. Sur un contour fermé, on revient au point de départ : $M_2 = M_1$, donc la circulation est nulle.` },
        ] },
      { t: String.raw`Appliquer au champ étudié`,
        b: [
          { p: String.raw`Le cercle $\Gamma$ est un contour fermé, et on a trouvé $C_2 = \pi A_0 R$, qui n'est pas nul. Si $\vec A_2$ était un gradient, on aurait trouvé zéro. Conclusion : $\vec A_2$ ne peut pas être le gradient d'une fonction scalaire.` },
          { p: String.raw`Il suffit d'un seul contour fermé à circulation non nulle pour conclure.` },
        ] },
      { t: String.raw`Le piège de la réciproque`,
        b: [
          { warn: String.raw`$C_1 = 0$ sur ce cercle ne prouve pas que $\vec A_1$ est un gradient. Pour cela il faudrait une circulation nulle sur tous les contours fermés possibles, pas sur un seul. Un contour nul ne prouve rien ; un contour non nul suffit à dire non.` },
        ] },
    ],
  },
};

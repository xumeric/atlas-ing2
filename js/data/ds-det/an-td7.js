// Détail pas à pas du DS blanc d'Analyse 3, chapitre 7 (optimisation).

// ---------- petits outils pour dessiner les schémas (SVG) ----------
const C = 'currentColor', ACC = 'var(--acc)', SUN = 'var(--sun)';
const DASH = 'stroke-dasharray="5 4"';
const n1 = (v) => Math.round(v * 10) / 10;
const st = (c = C, extra = '') => `stroke="${c}" fill="none" stroke-width="1.6"${extra ? ' ' + extra : ''}`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ln = (x1, y1, x2, y2, c = C, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" ${st(c, extra)}/>`;
const head = (x, y, a, c = C) => {
  const s = 10, w = 0.4;
  const p = (ang) => `${n1(x - s * Math.cos(ang))},${n1(y - s * Math.sin(ang))}`;
  return `<polygon points="${n1(x)},${n1(y)} ${p(a - w)} ${p(a + w)}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
};
const arrow = (x1, y1, x2, y2, c = C) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return ln(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c) + head(x2, y2, a, c);
};
const circ = (cx, cy, r, c = C, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" ${st(c, extra)}/>`;
const ell = (cx, cy, rx, ry, c = C, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${st(c, extra)}/>`;
const path = (d, c = C, extra = '') => `<path d="${d}" ${st(c, extra)}/>`;
const dot = (cx, cy, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const sup = (s) => `<tspan baseline-shift="super" font-size="10">${s}</tspan>`;
// courbe y = fn(x) pour x de a à b ; px et py convertissent en pixels
const curve = (fn, a, b, px, py, step = 0.05) => {
  const pts = [];
  for (let x = a; x <= b + 1e-9; x += step) pts.push(`${n1(px(x))},${n1(py(fn(x)))}`);
  return 'M' + pts.join(' L');
};

// ---------- exercice 1 ----------
// Le point (2,1) et le petit déplacement (h1, h2)
const S_TAYLOR = svg(420, 240,
  arrow(50, 190, 400, 190) + arrow(80, 220, 80, 20)
  + ln(220, 190, 220, 120, C, DASH) + ln(80, 120, 220, 120, C, DASH)
  + arrow(220, 120, 300, 120, ACC) + arrow(300, 120, 300, 72, ACC)
  + dot(220, 120, SUN) + dot(300, 72)
  + tx(220, 208, '2', 'middle') + tx(70, 124, '1', 'end') + tx(70, 208, it('O'), 'end')
  + tx(404, 208, it('x'), 'end') + tx(90, 26, it('y'))
  + tx(212, 110, '(2, 1)', 'end', SUN) + tx(260, 138, it('h') + sub('1'), 'middle', ACC) + tx(310, 102, it('h') + sub('2'), 'start', ACC)
  + tx(300, 58, '(2 + ' + it('h') + sub('1') + ', 1 + ' + it('h') + sub('2') + ')', 'middle'));

// Lignes de niveau de g autour de son maximum
const S_SINSIN = svg(420, 270,
  circ(210, 135, 40, ACC) + circ(210, 135, 75, ACC) + circ(210, 135, 108, ACC)
  + arrow(210, 135, 360, 135) + arrow(210, 135, 210, 12)
  + dot(210, 135, SUN)
  + tx(366, 139, it('h') + sub('1')) + tx(220, 20, it('h') + sub('2'))
  + tx(202, 153, it('g') + ' = 1', 'end', SUN)
  + tx(210, 262, it('g') + ' diminue quand on s' + "'" + 'éloigne du centre', 'middle', ACC));

// ---------- exercice 2 ----------
const X2 = (x) => 230 + 50 * x, Y2 = (y) => 160 - 50 * y;
const hyp2 = (sgn) => curve((x) => 2 / x, 0.7, 3.6, (x) => X2(sgn * x), (y) => Y2(sgn * y));
// Cercle x² + y² = 5 et hyperbole xy = 2 : quatre intersections
const S_SYST = svg(460, 320,
  arrow(30, 160, 445, 160) + arrow(230, 312, 230, 10)
  + circ(230, 160, 111.8, ACC) + path(hyp2(1), SUN) + path(hyp2(-1), SUN)
  + dot(280, 60) + dot(330, 110) + dot(180, 260) + dot(130, 210)
  + tx(290, 52, '(1, 2)') + tx(342, 100, '(2, 1)') + tx(170, 278, '(−1, −2)', 'end') + tx(116, 232, '(−2, −1)', 'end')
  + tx(104, 50, it('x') + sup('2') + ' + ' + it('y') + sup('2') + ' = 5', 'middle', ACC)
  + tx(444, 118, it('xy') + ' = 2', 'end', SUN)
  + tx(448, 178, it('x'), 'end') + tx(240, 18, it('y')));

// Signe de Delta = 36 (x² - y²) et nature des quatre points
const S_NATURE = svg(460, 320,
  arrow(30, 160, 445, 160) + arrow(230, 312, 230, 10)
  + ln(90, 300, 370, 20, C, DASH) + ln(90, 20, 370, 300, C, DASH)
  + dot(280, 60, SUN) + dot(180, 260, SUN) + dot(330, 110, ACC) + dot(130, 210, ACC)
  + tx(284, 44, '(1, 2) col', 'middle', SUN) + tx(176, 284, '(−1, −2) col', 'middle', SUN)
  + tx(342, 114, '(2, 1) min local', 'start', ACC)
  + tx(120, 206, '(−2, −1)', 'end', ACC) + tx(120, 224, 'max local', 'end', ACC)
  + tx(400, 204, 'Δ positif', 'middle') + tx(64, 120, 'Δ positif', 'middle')
  + tx(160, 32, 'Δ négatif', 'middle') + tx(300, 300, 'Δ négatif', 'middle')
  + tx(448, 178, it('x'), 'end') + tx(240, 18, it('y')));

// Allure de x -> x³ - 15x
const S_CUBIC = svg(420, 260,
  arrow(20, 130, 405, 130) + arrow(210, 252, 210, 8)
  + path(curve((x) => x * x * x - 15 * x, -5, 5, (x) => 210 + 34 * x, (v) => 130 - 2.2 * v, 0.1), ACC)
  + tx(362, 34, 'vers +∞', 'end', ACC) + tx(56, 242, 'vers −∞', 'start', ACC)
  + tx(408, 148, it('x'), 'end') + tx(220, 16, it('f') + '(' + it('x') + ', 0) = ' + it('x') + sup('3') + ' − 15' + it('x')));

// Deux coupes de h = x² - y⁴ en (0,0)
const S_COUPES = svg(480, 220,
  arrow(30, 150, 215, 150) + arrow(120, 180, 120, 30)
  + path(curve((x) => x * x, -1.2, 1.2, (x) => 120 + 60 * x, (v) => 150 - 60 * v), SUN) + dot(120, 150)
  + tx(218, 168, it('x'), 'end') + tx(120, 206, 'axe des ' + it('x') + ' : ' + it('h') + ' = ' + it('x') + sup('2') + ', on monte', 'middle', SUN)
  + arrow(270, 70, 455, 70) + arrow(360, 180, 360, 30)
  + path(curve((y) => -y * y * y * y, -1.15, 1.15, (y) => 360 + 60 * y, (v) => 70 - 60 * v), ACC) + dot(360, 70)
  + tx(458, 88, it('y'), 'end') + tx(360, 206, 'axe des ' + it('y') + ' : ' + it('h') + ' = −' + it('y') + sup('4') + ', on descend', 'middle', ACC));

// ---------- exercice 3 ----------
// Le disque fermé : intérieur et bord
const S_DISQUE = svg(430, 280,
  `<circle cx="190" cy="140" r="100" fill="${ACC}" fill-opacity="0.14" stroke="none"/>` + circ(190, 140, 100, SUN)
  + arrow(60, 140, 340, 140) + arrow(190, 270, 190, 12)
  + dot(240, 140, ACC)
  + tx(240, 128, '(1/2, 0)', 'middle', ACC) + tx(140, 100, 'intérieur', 'middle', ACC)
  + tx(280, 56, 'bord : ' + it('x') + sup('2') + ' + ' + it('y') + sup('2') + ' = 1', 'start', SUN)
  + tx(296, 158, '1') + tx(346, 144, it('x')) + tx(200, 20, it('y')));

// Le cercle paramétré par t et les quatre candidats
const S_CERCLE = svg(460, 300,
  circ(220, 150, 100)
  + arrow(80, 150, 385, 150) + arrow(220, 290, 220, 12)
  + ln(220, 150, 170, 63.4, ACC, DASH) + path('M248 150 A28 28 0 0 0 206 125.8', ACC)
  + head(290.7, 79.3, Math.atan2(-1, -1))
  + dot(320, 150, SUN) + dot(120, 150, SUN) + dot(170, 63.4, SUN) + dot(170, 236.6, SUN)
  + tx(328, 140, it('t') + ' = 0 et 2π', 'start', SUN) + tx(112, 140, it('t') + ' = π', 'end', SUN)
  + tx(160, 54, it('t') + ' = 2π/3', 'end', SUN) + tx(160, 256, it('t') + ' = 4π/3', 'end', SUN)
  + tx(246, 120, it('t'), 'start', ACC)
  + tx(392, 154, it('x')) + tx(230, 20, it('y')));

// ---------- exercice 4 ----------
// Ellipse x² + 4y² = 8 et les deux droites y = x/2, y = -x/2
const S_ELL = svg(540, 300,
  arrow(60, 150, 505, 150) + arrow(270, 292, 270, 10)
  + ell(270, 150, 169.7, 84.9, ACC)
  + ln(78, 246, 462, 54, SUN) + ln(78, 54, 462, 246, SUN, DASH)
  + dot(390, 90) + dot(150, 210) + dot(390, 210) + dot(150, 90)
  + tx(390, 68, '(2, 1)', 'middle') + tx(150, 236, '(−2, −1)', 'middle')
  + tx(390, 236, '(2, −1)', 'middle') + tx(150, 68, '(−2, 1)', 'middle')
  + tx(532, 40, it('y') + ' = ' + it('x') + '/2 (λ = 1/4)', 'end', SUN)
  + tx(532, 276, it('y') + ' = −' + it('x') + '/2 (λ = −1/4)', 'end', SUN)
  + tx(512, 168, it('x')) + tx(280, 18, it('y')));

// Partie B vue dans le plan (y, z) : cercle de rayon 2 et droites y + z = constante
const S_YZ = svg(500, 320,
  arrow(90, 165, 400, 165) + arrow(220, 306, 220, 14)
  + circ(220, 165, 90, ACC)
  + ln(223.6, 41.4, 343.6, 161.4, SUN) + ln(96.4, 168.6, 216.4, 288.6, SUN)
  + dot(283.6, 101.4, SUN) + dot(156.4, 228.6, SUN)
  + tx(296, 98, it('M') + sub('1') + ' : ' + it('F') + ' = 1 + 2√2', 'start', SUN)
  + tx(140, 252, it('M') + sub('2') + ' : ' + it('F') + ' = 1 − 2√2', 'end', SUN)
  + tx(350, 184, it('y') + ' + ' + it('z') + ' = 2√2', 'start', SUN)
  + tx(232, 302, it('y') + ' + ' + it('z') + ' = −2√2', 'start', SUN)
  + tx(150, 92, it('y') + sup('2') + ' + ' + it('z') + sup('2') + ' = 4', 'end', ACC)
  + tx(406, 169, it('y')) + tx(230, 22, it('z')));

// ---------- exercice 5 ----------
// Patron de la boîte
const S_PATRON = svg(480, 230,
  `<rect x="50" y="50" width="250" height="110" ${st()}/>`
  + circ(390, 60, 38, ACC) + circ(390, 160, 38, ACC)
  + ln(390, 60, 428, 60, ACC) + ln(390, 160, 428, 160, ACC) + dot(390, 60, ACC) + dot(390, 160, ACC)
  + tx(409, 54, it('r'), 'middle', ACC) + tx(409, 154, it('r'), 'middle', ACC)
  + tx(384, 84, 'π' + it('r') + sup('2'), 'middle', ACC) + tx(384, 184, 'π' + it('r') + sup('2'), 'middle', ACC)
  + ln(50, 178, 300, 178, SUN) + ln(50, 172, 50, 184, SUN) + ln(300, 172, 300, 184, SUN)
  + ln(32, 50, 32, 160, SUN) + ln(26, 50, 38, 50, SUN) + ln(26, 160, 38, 160, SUN)
  + tx(175, 198, '2π' + it('r') + ' (le tour du disque)', 'middle', SUN) + tx(22, 109, it('h'), 'end', SUN)
  + tx(175, 100, 'paroi déroulée', 'middle') + tx(175, 120, 'aire 2π' + it('r') + ' × ' + it('h'), 'middle')
  + tx(390, 222, 'fond et couvercle', 'middle', ACC));

// Aire sur la contrainte : 2 pi r² + 32 pi / r
const S_AIRE = svg(470, 270,
  arrow(50, 230, 445, 230) + arrow(60, 242, 60, 14)
  + path(curve((r) => 2 * r * r + 32 / r, 0.6, 5, (r) => 60 + 70 * r, (v) => 230 - 3.4 * v), ACC)
  + ln(200, 230, 200, 148.4, C, DASH) + ln(60, 148.4, 200, 148.4, C, DASH) + dot(200, 148.4, SUN)
  + tx(200, 250, '2', 'middle') + tx(52, 152, '24π', 'end') + tx(450, 248, it('r'), 'end') + tx(70, 22, 'aire')
  + tx(200, 136, 'minimum', 'middle', SUN)
  + tx(128, 60, it('r') + ' petit : 32π/' + it('r') + ' explose', 'start', ACC)
  + tx(440, 196, it('r') + ' grand : 2π' + it('r') + sup('2') + ' explose', 'end', ACC));

export default {
  'an-td7': {
    // ================= Exercice 1 : Taylor à l'ordre 2 =================
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et la formule du cours`,
        b: [
          { p: String.raw`On veut remplacer $f$, près du point $(a,b) = (2,1)$, par un polynôme de degré 2 en $h_1$ et $h_2$, les petits écarts en $x$ et en $y$. C'est la formule de Taylor-Young à l'ordre 2 du cours, avec les notations de Monge $r$, $s$, $t$.` },
          { f: String.raw`\begin{aligned} f(a+h_1,\ b+h_2) = {} & f(a,b) + \frac{\partial f}{\partial x}(a,b)\,h_1 + \frac{\partial f}{\partial y}(a,b)\,h_2 \\ & + \frac12\left(r\,h_1^2 + 2s\,h_1h_2 + t\,h_2^2\right) + o(h_1^2+h_2^2) \end{aligned}`, n: String.raw`$r = \frac{\partial^2 f}{\partial x^2}(a,b)$, $s = \frac{\partial^2 f}{\partial x\partial y}(a,b)$, $t = \frac{\partial^2 f}{\partial y^2}(a,b)$.` },
          { svg: S_TAYLOR, cap: String.raw`On se place en $(2,1)$ et on se décale de $h_1$ en $x$ et de $h_2$ en $y$. Le point $(2,1)$ est bien dans le domaine $y \gt 0$, où $f$ est de classe $C^2$.` },
          { p: String.raw`Il faut donc six nombres : $f$, deux dérivées premières, trois dérivées secondes, tous calculés en $(2,1)$.` },
        ] },
      { t: String.raw`Les deux dérivées premières`,
        b: [
          { p: String.raw`Par rapport à $x$ : $\ln y$ est une constante, et la dérivée de $x$ vaut $1$.` },
          { f: String.raw`\frac{\partial f}{\partial x} = 1\times\ln y = \ln y` },
          { p: String.raw`Par rapport à $y$ : $x$ est une constante, et la dérivée de $\ln y$ vaut $\frac1y$.` },
          { f: String.raw`\frac{\partial f}{\partial y} = x\times\frac{1}{y} = \frac{x}{y}` },
        ] },
      { t: String.raw`Les trois dérivées secondes`,
        b: [
          { p: String.raw`On dérive encore une fois chaque dérivée première.` },
          { list: [
            String.raw`$\frac{\partial^2 f}{\partial x^2}$ : on dérive $\ln y$ par rapport à $x$. Il n'y a pas de $x$ dedans : $0$.`,
            String.raw`$\frac{\partial^2 f}{\partial x\partial y}$ : on dérive $\ln y$ par rapport à $y$ : $\frac1y$. Vérification par Schwarz : $\frac{x}{y}$ dérivé par rapport à $x$ donne aussi $\frac1y$.`,
            String.raw`$\frac{\partial^2 f}{\partial y^2}$ : on dérive $\frac{x}{y} = x\,y^{-1}$ par rapport à $y$ : $x\times(-y^{-2}) = -\frac{x}{y^2}$.`,
          ] },
        ] },
      { t: String.raw`Les six valeurs au point $(2,1)$`,
        b: [
          { p: String.raw`On remplace $x$ par $2$ et $y$ par $1$. Tout repose sur $\ln 1 = 0$.` },
          { list: [
            String.raw`$f(2,1) = 2\ln 1 = 0$.`,
            String.raw`$\frac{\partial f}{\partial x}(2,1) = \ln 1 = 0$ et $\frac{\partial f}{\partial y}(2,1) = \frac{2}{1} = 2$.`,
            String.raw`$r = 0$, $s = \frac{1}{1} = 1$, $t = -\frac{2}{1^2} = -2$.`,
          ] },
        ] },
      { t: String.raw`On remplace dans la formule`,
        b: [
          { f: String.raw`\begin{aligned} f(2+h_1,\ 1+h_2) = {} & 0 + 0\times h_1 + 2\,h_2 \\ & + \frac12\left(0\times h_1^2 + 2\times 1\times h_1h_2 + (-2)\,h_2^2\right) + o(h_1^2+h_2^2) \end{aligned}` },
          { p: String.raw`On distribue le $\frac12$ : $\frac12\times 2h_1h_2 = h_1h_2$ et $\frac12\times(-2h_2^2) = -h_2^2$.` },
          { f: String.raw`f(2+h_1,\ 1+h_2) = 2h_2 + h_1h_2 - h_2^2 + o(h_1^2+h_2^2)` },
          { p: String.raw`Contrôle avec $h_1 = 0$ : $f(2,\ 1+h_2) = 2\ln(1+h_2)$, et tu connais $\ln(1+u) = u - \frac{u^2}{2} + o(u^2)$, ce qui donne $2h_2 - h_2^2$. C'est bien ce que dit la formule.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`La définition à appliquer`,
        b: [
          { p: String.raw`Un point critique est un point où le gradient est nul : $\nabla f(a,b) = (0,0)$, c'est-à-dire les deux dérivées premières nulles en même temps. Une seule ne suffit pas.` },
        ] },
      { t: String.raw`On lit le gradient déjà calculé`,
        b: [
          { f: String.raw`\nabla f(2,1) = \left(\frac{\partial f}{\partial x}(2,1),\ \frac{\partial f}{\partial y}(2,1)\right) = (0,\ 2)` },
          { p: String.raw`La deuxième composante vaut $2$, pas $0$ : le gradient n'est pas nul, donc $(2,1)$ n'est pas un point critique. Tu le vois aussi dans le développement : il reste un terme de degré 1, $2h_2$.` },
          { p: String.raw`Conséquence (théorème 7.3.1, condition nécessaire) : pas de point critique, donc pas d'extremum local en $(2,1)$. Le critère de Monge ne s'applique qu'en un point critique : calculer $rt - s^2$ ici ne servirait à rien.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Même méthode : dérivées premières de $g$`,
        b: [
          { p: String.raw`On reprend la formule de la question 1 avec $g(x,y) = \sin x\,\sin y$ et $(a,b) = \left(\frac{\pi}{2},\frac{\pi}{2}\right)$. Quand on dérive par rapport à $x$, le facteur $\sin y$ est une constante, et inversement.` },
          { f: String.raw`\frac{\partial g}{\partial x} = \cos x\,\sin y \qquad \frac{\partial g}{\partial y} = \sin x\,\cos y` },
        ] },
      { t: String.raw`Dérivées secondes de $g$`,
        b: [
          { list: [
            String.raw`$\frac{\partial^2 g}{\partial x^2}$ : on dérive $\cos x\,\sin y$ par rapport à $x$. La dérivée de $\cos x$ est $-\sin x$ : on obtient $-\sin x\,\sin y$.`,
            String.raw`$\frac{\partial^2 g}{\partial y^2}$ : on dérive $\sin x\,\cos y$ par rapport à $y$ : $-\sin x\,\sin y$ aussi.`,
            String.raw`$\frac{\partial^2 g}{\partial x\partial y}$ : on dérive $\cos x\,\sin y$ par rapport à $y$ : $\cos x\,\cos y$.`,
          ] },
        ] },
      { t: String.raw`Valeurs au point $\left(\frac{\pi}{2},\frac{\pi}{2}\right)$`,
        b: [
          { p: String.raw`Deux valeurs suffisent : $\sin\frac{\pi}{2} = 1$ et $\cos\frac{\pi}{2} = 0$.` },
          { list: [
            String.raw`$g = 1\times 1 = 1$.`,
            String.raw`$\frac{\partial g}{\partial x} = 0\times 1 = 0$ et $\frac{\partial g}{\partial y} = 1\times 0 = 0$.`,
            String.raw`$r = -1\times 1 = -1$, $t = -1\times 1 = -1$, $s = 0\times 0 = 0$.`,
          ] },
        ] },
      { t: String.raw`Le développement`,
        b: [
          { f: String.raw`\begin{aligned} g\left(\frac{\pi}{2}+h_1,\ \frac{\pi}{2}+h_2\right) = {} & 1 + 0\times h_1 + 0\times h_2 \\ & + \frac12\left(-h_1^2 + 2\times 0\times h_1h_2 - h_2^2\right) + o(h_1^2+h_2^2) \end{aligned}` },
          { f: String.raw`g\left(\frac{\pi}{2}+h_1,\ \frac{\pi}{2}+h_2\right) = 1 - \frac12\left(h_1^2+h_2^2\right) + o(h_1^2+h_2^2)` },
        ] },
      { t: String.raw`Point critique, puis critère de Monge`,
        b: [
          { p: String.raw`Les deux dérivées premières sont nulles au point : $\nabla g = (0,0)$, le point est critique. On peut donc appliquer le théorème de Monge (théorème 7.3.2). On calcule d'abord $\Delta$, ensuite seulement on regarde $r$.` },
          { f: String.raw`\Delta = rt - s^2 = (-1)\times(-1) - 0^2 = 1 \gt 0 \qquad r = -1 \lt 0` },
          { p: String.raw`$\Delta \gt 0$ : c'est un extremum local. $r \lt 0$ : c'est un maximum local, de valeur $g = 1$.` },
        ] },
      { t: String.raw`Ce que dit le développement, et le bonus « global »`,
        b: [
          { p: String.raw`Près du point, $g - 1 \approx -\frac12(h_1^2+h_2^2)$, qui est négatif dès qu'on bouge : on descend dans toutes les directions. C'est exactement un sommet.` },
          { svg: S_SINSIN, cap: String.raw`Près du point critique, les lignes de niveau de $g$ sont presque des cercles $h_1^2 + h_2^2 = \text{constante}$ autour du sommet.` },
          { p: String.raw`Le maximum est même global : un sinus est toujours compris entre $-1$ et $1$, donc $g(x,y) = \sin x\,\sin y \le 1 = g\left(\frac{\pi}{2},\frac{\pi}{2}\right)$ pour tout $(x,y)$.` },
        ] },
    ],

    // ================= Exercice 2 : points critiques et Monge =================
    '1.0': [
      { t: String.raw`L'outil : annuler le gradient`,
        b: [
          { p: String.raw`Un point critique vérifie $\nabla f = (0,0)$ (théorème 7.3.1). On calcule les deux dérivées premières, puis on résout le système de deux équations à deux inconnues.` },
          { p: String.raw`Par rapport à $x$ : $x^3$ donne $3x^2$, $3xy^2$ donne $3y^2$, $-15x$ donne $-15$, $-12y$ donne $0$. Par rapport à $y$ : $3xy^2$ donne $3x\times 2y = 6xy$ et $-12y$ donne $-12$, le reste donne $0$.` },
          { f: String.raw`\frac{\partial f}{\partial x} = 3x^2 + 3y^2 - 15 \qquad \frac{\partial f}{\partial y} = 6xy - 12` },
        ] },
      { t: String.raw`On simplifie le système`,
        b: [
          { p: String.raw`On divise la première équation par $3$ et la deuxième par $6$.` },
          { f: String.raw`3x^2 + 3y^2 - 15 = 0 \iff x^2 + y^2 = 5 \qquad\qquad 6xy - 12 = 0 \iff xy = 2` },
          { svg: S_SYST, cap: String.raw`Les points critiques sont les intersections du cercle $x^2+y^2 = 5$ et de l'hyperbole $xy = 2$ : on en attend quatre.` },
        ] },
      { t: String.raw`Substitution : une seule inconnue`,
        b: [
          { p: String.raw`Dans $xy = 2$, $x$ ne peut pas valoir $0$ (sinon $0 = 2$). On a donc le droit de diviser par $x$ : $y = \frac{2}{x}$. On remplace dans la première équation.` },
          { f: String.raw`x^2 + \left(\frac{2}{x}\right)^2 = 5 \iff x^2 + \frac{4}{x^2} = 5` },
          { p: String.raw`On multiplie tout par $x^2$ (non nul), puis on passe tout à gauche.` },
          { f: String.raw`x^4 + 4 = 5x^2 \iff x^4 - 5x^2 + 4 = 0` },
        ] },
      { t: String.raw`Équation bicarrée : on pose $X = x^2$`,
        b: [
          { f: String.raw`X^2 - 5X + 4 = 0 \qquad \text{discriminant : } 25 - 16 = 9 \qquad X = \frac{5-3}{2} = 1 \ \text{ ou } \ X = \frac{5+3}{2} = 4` },
          { p: String.raw`C'est la factorisation $(x^2-1)(x^2-4) = 0$ du corrigé. Donc $x^2 = 1$ ou $x^2 = 4$, ce qui donne quatre valeurs : $x = 1$, $x = -1$, $x = 2$, $x = -2$.` },
          { warn: String.raw`$x^2 = 1$ donne deux solutions, $1$ et $-1$. Si tu oublies les négatives, tu perds deux points critiques sur quatre.` },
        ] },
      { t: String.raw`On revient à $y$ et on liste les couples`,
        b: [
          { p: String.raw`Pour chaque $x$, on calcule $y = \frac{2}{x}$.` },
          { list: [
            String.raw`$x = 1$ : $y = 2$. Point $(1,2)$.`,
            String.raw`$x = -1$ : $y = -2$. Point $(-1,-2)$.`,
            String.raw`$x = 2$ : $y = 1$. Point $(2,1)$.`,
            String.raw`$x = -2$ : $y = -1$. Point $(-2,-1)$.`,
          ] },
          { p: String.raw`Contrôle : dans les quatre cas, $x^2 + y^2 = 1 + 4 = 5$ et $xy = 2$. Les quatre points sont bien ceux du schéma.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`L'outil : le théorème de Monge`,
        b: [
          { p: String.raw`En un point critique, on calcule $r$, $s$, $t$ puis $\Delta = rt - s^2$ (théorème 7.3.2).` },
          { list: [
            String.raw`$\Delta \gt 0$ et $r \gt 0$ : minimum local.`,
            String.raw`$\Delta \gt 0$ et $r \lt 0$ : maximum local.`,
            String.raw`$\Delta \lt 0$ : point col (point selle), pas d'extremum.`,
            String.raw`$\Delta = 0$ : le théorème ne conclut pas.`,
          ] },
        ] },
      { t: String.raw`Dérivées secondes et formule générale de $\Delta$`,
        b: [
          { p: String.raw`On dérive $\frac{\partial f}{\partial x} = 3x^2 + 3y^2 - 15$ par rapport à $x$ puis à $y$, et $\frac{\partial f}{\partial y} = 6xy - 12$ par rapport à $y$.` },
          { f: String.raw`r = \frac{\partial^2 f}{\partial x^2} = 6x \qquad s = \frac{\partial^2 f}{\partial x\partial y} = 6y \qquad t = \frac{\partial^2 f}{\partial y^2} = 6x` },
          { f: String.raw`\Delta = rt - s^2 = 6x\times 6x - (6y)^2 = 36x^2 - 36y^2 = 36\,(x^2 - y^2)` },
          { p: String.raw`Le signe de $\Delta$ est donc celui de $x^2 - y^2$ : positif quand $|x| \gt |y|$, négatif quand $|x| \lt |y|$.` },
        ] },
      { t: String.raw`Les points $(2,1)$ et $(-2,-1)$ : $\Delta \gt 0$`,
        b: [
          { p: String.raw`Dans les deux cas $x^2 - y^2 = 4 - 1 = 3$, donc $\Delta = 36\times 3 = 108 \gt 0$ : extremum local. On regarde $r = 6x$.` },
          { list: [
            String.raw`En $(2,1)$ : $r = 12 \gt 0$, minimum local.`,
            String.raw`En $(-2,-1)$ : $r = -12 \lt 0$, maximum local.`,
          ] },
          { p: String.raw`Valeurs, terme par terme dans $f = x^3 + 3xy^2 - 15x - 12y$ :` },
          { f: String.raw`\begin{aligned} f(2,1) &= 8 + 3\times 2\times 1 - 30 - 12 = 8 + 6 - 42 = -28 \\ f(-2,-1) &= -8 + 3\times(-2)\times 1 + 30 + 12 = -14 + 42 = 28 \end{aligned}` },
        ] },
      { t: String.raw`Les points $(1,2)$ et $(-1,-2)$ : $\Delta \lt 0$`,
        b: [
          { p: String.raw`Ici $x^2 - y^2 = 1 - 4 = -3$, donc $\Delta = 36\times(-3) = -108 \lt 0$ : ce sont deux points cols. Inutile de regarder $r$, et on ne te demande pas la valeur de $f$ puisque ce ne sont pas des extrema.` },
          { svg: S_NATURE, cap: String.raw`Les droites $y = x$ et $y = -x$ séparent les zones où $\Delta = 36(x^2-y^2)$ est positif (à gauche et à droite) ou négatif (en haut et en bas).` },
          { warn: String.raw`En $(1,2)$, $r = 6 \gt 0$, mais ce n'est pas un minimum : $rt = 36$ et $s^2 = 144$, donc $\Delta \lt 0$. Toujours le signe de $\Delta$ d'abord.` },
        ] },
      { t: String.raw`Contrôle par symétrie`,
        b: [
          { p: String.raw`Tous les termes de $f$ sont de degré impair : $f(-x,-y) = -f(x,y)$. Un minimum local en $(2,1)$ de valeur $-28$ donne donc forcément un maximum local en $(-2,-1)$ de valeur $28$, et les deux cols se correspondent. C'est cohérent.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Ce que veut dire « global », et l'idée`,
        b: [
          { p: String.raw`Un maximum global serait une valeur que $f$ ne dépasse nulle part sur $\mathbb{R}^2$. Pour montrer qu'il n'y en a pas, il suffit de trouver un chemin le long duquel $f$ devient aussi grande qu'on veut. Même idée pour le minimum, avec $f$ aussi négative qu'on veut.` },
          { p: String.raw`Le chemin le plus simple : l'axe des abscisses, où $y = 0$ fait disparaître deux termes.` },
        ] },
      { t: String.raw`$f$ sur l'axe des abscisses`,
        b: [
          { f: String.raw`f(x,0) = x^3 + 3x\times 0 - 15x - 0 = x^3 - 15x = x^3\left(1 - \frac{15}{x^2}\right)` },
          { p: String.raw`Quand $x \to \pm\infty$, la parenthèse tend vers $1$ : c'est $x^3$ qui commande. Donc $f(x,0) \to +\infty$ quand $x \to +\infty$ et $f(x,0) \to -\infty$ quand $x \to -\infty$.` },
          { svg: S_CUBIC, cap: String.raw`Sur l'axe $y = 0$, $f$ monte sans limite à droite et descend sans limite à gauche.` },
        ] },
      { t: String.raw`Conclusion`,
        b: [
          { p: String.raw`$f$ n'est ni majorée ni minorée : pas de maximum global, pas de minimum global. Exemple concret : $f(5,0) = 125 - 75 = 50$ dépasse déjà le maximum local $28$, et $f(-5,0) = -50$ est déjà sous le minimum local $-28$.` },
          { p: String.raw`Ce n'est pas contradictoire avec le cours : le théorème des bornes atteintes demande un compact (fermé et borné). $\mathbb{R}^2$ n'est pas borné, donc rien ne garantit l'existence d'extrema globaux.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`$(0,0)$ est critique pour $g$ et pour $h$`,
        b: [
          { p: String.raw`On dérive : $x^2$ donne $2x$ par rapport à $x$, et $y^4$ donne $4y^3$ par rapport à $y$.` },
          { f: String.raw`\nabla g = (2x,\ 4y^3) \qquad \nabla h = (2x,\ -4y^3)` },
          { p: String.raw`En $(0,0)$, les deux gradients valent $(0,0)$ : c'est un point critique pour les deux fonctions.` },
        ] },
      { t: String.raw`Monge ne conclut pas : $\Delta = 0$`,
        b: [
          { p: String.raw`Dérivées secondes : $r = 2$ (dérivée de $2x$ par rapport à $x$), $s = 0$ (aucun terme ne mélange $x$ et $y$), et $t = 12y^2$ pour $g$, $t = -12y^2$ pour $h$. En $(0,0)$, $t = 0$ dans les deux cas.` },
          { f: String.raw`\Delta = rt - s^2 = 2\times 0 - 0^2 = 0` },
          { p: String.raw`$\Delta = 0$ : c'est la ligne « on ne peut pas conclure » du théorème. Le cours dit quoi faire : comparer directement $f(x,y)$ et $f(a,b)$, par une inégalité évidente ou par deux chemins de signes contraires.` },
        ] },
      { t: String.raw`Pour $g$ : une inégalité évidente`,
        b: [
          { p: String.raw`$g(0,0) = 0$. Or $x^2 \ge 0$ et $y^4 \ge 0$ pour tous $x$ et $y$, donc leur somme est positive ou nulle :` },
          { f: String.raw`g(x,y) = x^2 + y^4 \ge 0 = g(0,0) \quad \text{pour tout } (x,y)` },
          { p: String.raw`C'est la définition d'un minimum, et l'inégalité est vraie partout : minimum local et même global.` },
        ] },
      { t: String.raw`Pour $h$ : deux chemins de signes contraires`,
        b: [
          { p: String.raw`$h(0,0) = 0$. On passe par $(0,0)$ en suivant un axe puis l'autre.` },
          { list: [
            String.raw`Sur l'axe des $x$ ($y = 0$) : $h(x,0) = x^2 \gt 0$ dès que $x \neq 0$. On monte.`,
            String.raw`Sur l'axe des $y$ ($x = 0$) : $h(0,y) = -y^4 \lt 0$ dès que $y \neq 0$. On descend.`,
          ] },
          { svg: S_COUPES, cap: String.raw`Les deux coupes de $h$ passant par $(0,0)$ : une cuvette dans un sens, une bosse dans l'autre.` },
          { p: String.raw`Aussi près qu'on veut de $(0,0)$, $h - h(0,0)$ prend les deux signes : c'est un point col.` },
          { warn: String.raw`Même $r$, même $s$, même $t$, même $\Delta = 0$, et pourtant deux natures différentes. $\Delta = 0$ ne veut rien dire tout seul : il faut étudier le signe à la main.` },
        ] },
    ],

    // ================= Exercice 3 : extrema globaux sur un disque =================
    '2.0': [
      { t: String.raw`Le théorème à citer, et ses deux hypothèses`,
        b: [
          { p: String.raw`Théorème des bornes atteintes (théorème 7.3.3) : toute fonction continue sur un compact $\Omega$ admet un maximum global et un minimum global sur $\Omega$. Il y a deux choses à vérifier : $\Omega$ est compact, $f$ est continue.` },
        ] },
      { t: String.raw`$\Omega$ est compact : fermé et borné`,
        b: [
          { list: [
            String.raw`Fermé : l'inégalité $x^2+y^2 \le 1$ est large, donc $\Omega$ contient sa frontière, le cercle $x^2+y^2 = 1$.`,
            String.raw`Borné : tous les points de $\Omega$ sont à distance au plus $1$ de l'origine. $\Omega$ tient dans un disque de rayon fini.`,
          ] },
          { svg: S_DISQUE, cap: String.raw`Le disque $\Omega$ : son intérieur $x^2+y^2 \lt 1$ et son bord, le cercle, qui en fait partie. Le point $\left(\frac12,0\right)$ servira à la question suivante.` },
          { warn: String.raw`Avec $x^2+y^2 \lt 1$ (inégalité stricte), le disque serait ouvert, donc pas compact, et le théorème ne s'appliquerait pas.` },
        ] },
      { t: String.raw`$f$ est continue, donc on conclut`,
        b: [
          { p: String.raw`$f(x,y) = x^2 + 2y^2 - x$ est un polynôme en $x$ et $y$ : elle est continue sur $\mathbb{R}^2$, donc sur $\Omega$. Les deux hypothèses sont vérifiées : $f$ admet un maximum global et un minimum global sur $\Omega$.` },
          { p: String.raw`Le théorème dit qu'ils existent, pas où ils sont. Le cours donne la méthode : ils sont soit à l'intérieur (en un point critique), soit sur le bord. C'est le plan des questions suivantes.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Points critiques : on annule le gradient`,
        b: [
          { p: String.raw`Par rapport à $x$ : $x^2$ donne $2x$ et $-x$ donne $-1$. Par rapport à $y$ : $2y^2$ donne $4y$.` },
          { f: String.raw`\nabla f = (2x - 1,\ 4y) = (0,0) \iff x = \frac12 \ \text{ et } \ y = 0` },
          { p: String.raw`Un seul point critique : $\left(\frac12,\ 0\right)$.` },
        ] },
      { t: String.raw`Est-il à l'intérieur de $\Omega$ ?`,
        b: [
          { p: String.raw`Il faut le vérifier, sinon on ne le garde pas. L'intérieur, c'est $x^2 + y^2 \lt 1$.` },
          { f: String.raw`\left(\frac12\right)^2 + 0^2 = \frac14 \lt 1` },
          { p: String.raw`Le point est strictement à l'intérieur du disque (voir le schéma de la question 1).` },
        ] },
      { t: String.raw`Sa nature par Monge`,
        b: [
          { p: String.raw`On dérive $2x - 1$ par rapport à $x$ : $r = 2$. On dérive $2x - 1$ par rapport à $y$ : $s = 0$. On dérive $4y$ par rapport à $y$ : $t = 4$.` },
          { f: String.raw`\Delta = rt - s^2 = 2\times 4 - 0 = 8 \gt 0 \qquad r = 2 \gt 0` },
          { p: String.raw`$\Delta \gt 0$ et $r \gt 0$ : minimum local.` },
        ] },
      { t: String.raw`La valeur de $f$ en ce point`,
        b: [
          { f: String.raw`f\left(\frac12,\ 0\right) = \left(\frac12\right)^2 + 2\times 0^2 - \frac12 = \frac14 - \frac24 = -\frac14` },
          { p: String.raw`C'est cette valeur, $-\frac14$, qu'on comparera aux valeurs du bord. Pour la recherche des extrema globaux, la nature locale ne sert pas : seule la valeur compte.` },
        ] },
    ],
    '2.2': [
      { t: String.raw`L'idée : sur le bord, il ne reste qu'une variable`,
        b: [
          { p: String.raw`Sur le cercle, $x$ et $y$ ne sont plus libres. Tout point du cercle unité s'écrit $(\cos t,\ \sin t)$ avec $t \in [0,2\pi]$. En remplaçant dans $f$, on obtient une fonction d'une seule variable, $\varphi(t)$, qu'on étudie comme en terminale : dérivée, zéros, valeurs.` },
          { svg: S_CERCLE, cap: String.raw`Le cercle parcouru dans le sens trigonométrique quand $t$ va de $0$ à $2\pi$, avec les quatre points qu'on va trouver.` },
        ] },
      { t: String.raw`Calcul de $\varphi(t)$`,
        b: [
          { p: String.raw`On remplace $x$ par $\cos t$ et $y$ par $\sin t$ dans $f(x,y) = x^2 + 2y^2 - x$.` },
          { f: String.raw`\varphi(t) = \cos^2 t + 2\sin^2 t - \cos t` },
          { p: String.raw`On coupe $2\sin^2 t$ en $\sin^2 t + \sin^2 t$ pour faire apparaître $\cos^2 t + \sin^2 t = 1$.` },
          { f: String.raw`\varphi(t) = \left(\cos^2 t + \sin^2 t\right) + \sin^2 t - \cos t = 1 + \sin^2 t - \cos t` },
        ] },
      { t: String.raw`Dérivée, puis factorisation`,
        b: [
          { p: String.raw`$1$ donne $0$. $\sin^2 t$ est de la forme $u^2$, de dérivée $2u\,u'$ : $2\sin t\cos t$. Et $-\cos t$ donne $+\sin t$.` },
          { f: String.raw`\varphi'(t) = 2\sin t\cos t + \sin t = \sin t\,(2\cos t + 1)` },
          { p: String.raw`On factorise par $\sin t$ : un produit est nul si l'un des facteurs est nul.` },
        ] },
      { t: String.raw`Les valeurs de $t$ qui annulent $\varphi'$`,
        b: [
          { list: [
            String.raw`$\sin t = 0$ sur $[0,2\pi]$ : $t = 0$, $t = \pi$, $t = 2\pi$.`,
            String.raw`$2\cos t + 1 = 0$, soit $\cos t = -\frac12$ : $t = \frac{2\pi}{3}$ ou $t = \frac{4\pi}{3}$ (les deux angles du cercle trigonométrique d'abscisse $-\frac12$).`,
          ] },
          { p: String.raw`Les bornes $t = 0$ et $t = 2\pi$ de l'intervalle sont toujours des candidats. Ici elles sont déjà dans la liste, et elles donnent le même point du cercle.` },
          { warn: String.raw`Ne divise pas par $\sin t$ : tu perdrais $t = 0$ et $t = \pi$, donc les points $(1,0)$ et $(-1,0)$.` },
        ] },
      { t: String.raw`Les points et les valeurs de $f$`,
        b: [
          { p: String.raw`Pour chaque $t$ : le point $(\cos t,\ \sin t)$, puis $\varphi(t) = 1 + \sin^2 t - \cos t$.` },
          { list: [
            String.raw`$t = 0$ ou $2\pi$ : $\cos t = 1$, $\sin t = 0$. Point $(1,0)$, $f = 1 + 0 - 1 = 0$.`,
            String.raw`$t = \pi$ : $\cos t = -1$, $\sin t = 0$. Point $(-1,0)$, $f = 1 + 0 - (-1) = 2$.`,
            String.raw`$t = \frac{2\pi}{3}$ : $\cos t = -\frac12$, $\sin t = \frac{\sqrt3}{2}$, donc $\sin^2 t = \frac34$. Point $\left(-\frac12,\ \frac{\sqrt3}{2}\right)$, $f = 1 + \frac34 + \frac12 = \frac44 + \frac34 + \frac24 = \frac94$.`,
            String.raw`$t = \frac{4\pi}{3}$ : $\cos t = -\frac12$, $\sin t = -\frac{\sqrt3}{2}$, $\sin^2 t = \frac34$ encore. Point $\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$, $f = \frac94$.`,
          ] },
          { p: String.raw`Contrôle direct dans $f$ pour le troisième point : $x^2 + 2y^2 - x = \frac14 + 2\times\frac34 + \frac12 = \frac14 + \frac64 + \frac24 = \frac94$.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`On rassemble tous les candidats`,
        b: [
          { p: String.raw`Le maximum et le minimum existent (question 1) et se trouvent forcément parmi les candidats : le point critique intérieur (question 2) et les quatre points du bord (question 3).` },
          { list: [
            String.raw`Intérieur : $\left(\frac12,0\right)$, valeur $-\frac14$.`,
            String.raw`Bord : $(1,0)$, valeur $0$ ; $(-1,0)$, valeur $2$ ; $\left(-\frac12,\ \pm\frac{\sqrt3}{2}\right)$, valeur $\frac94$.`,
          ] },
        ] },
      { t: String.raw`On compare les valeurs`,
        b: [
          { p: String.raw`Tout en quarts pour comparer sans calculatrice : $2 = \frac84$.` },
          { f: String.raw`-\frac14 \ \lt\ 0 \ \lt\ \frac84 \ \lt\ \frac94` },
          { list: [
            String.raw`La plus petite valeur est $-\frac14$ : minimum global, atteint en $\left(\frac12,0\right)$, à l'intérieur.`,
            String.raw`La plus grande est $\frac94$ : maximum global, atteint aux deux points $\left(-\frac12,\ \frac{\sqrt3}{2}\right)$ et $\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$, sur le bord.`,
          ] },
          { p: String.raw`Ici, pas besoin de Monge : sur un compact, on compare seulement des valeurs. Le point $(-1,0)$, de valeur $2$, est un piège : c'est presque le maximum, mais $\frac94 = 2{,}25$ est plus grand. La figure du corrigé place les cinq candidats.` },
        ] },
    ],
    '2.4': [
      { t: String.raw`L'outil : le Lagrangien, et son hypothèse`,
        b: [
          { p: String.raw`Le bord est une contrainte d'égalité $g(x,y) = x^2 + y^2 - 1 = 0$. Le théorème des extrema liés (théorème 7.5.1) dit qu'un extremum de $f$ sur la contrainte est un point critique du Lagrangien, avec la convention du cours (signe moins devant $\lambda$) :` },
          { f: String.raw`L(x,y,\lambda) = f(x,y) - \lambda\,g(x,y) = x^2 + 2y^2 - x - \lambda\,(x^2 + y^2 - 1)` },
          { p: String.raw`Hypothèse (qualification de la contrainte) : $\nabla g = (2x,\ 2y)$ ne doit pas être nul sur la contrainte. Il ne s'annule qu'en $(0,0)$, qui n'est pas sur le cercle : c'est bon.` },
        ] },
      { t: String.raw`Les trois équations`,
        b: [
          { p: String.raw`On annule la dérivée de $L$ par rapport à $x$, à $y$, puis à $\lambda$ (cette dernière redonne la contrainte).` },
          { list: [
            String.raw`Par rapport à $x$ : $x^2$ donne $2x$, $-x$ donne $-1$, $-\lambda x^2$ donne $-2\lambda x$. Équation : $2x - 1 - 2\lambda x = 0$.`,
            String.raw`Par rapport à $y$ : $2y^2$ donne $4y$, $-\lambda y^2$ donne $-2\lambda y$. Équation : $4y - 2\lambda y = 0$.`,
            String.raw`Contrainte : $x^2 + y^2 = 1$.`,
          ] },
        ] },
      { t: String.raw`On factorise la deuxième équation`,
        b: [
          { f: String.raw`4y - 2\lambda y = 0 \iff 2y\,(2 - \lambda) = 0 \iff y = 0 \ \text{ ou } \ \lambda = 2` },
          { p: String.raw`Deux cas à traiter séparément.` },
          { warn: String.raw`Si tu simplifies par $y$, tu ne gardes que $\lambda = 2$ et tu perds le cas $y = 0$, donc les points $(1,0)$ et $(-1,0)$.` },
        ] },
      { t: String.raw`Premier cas : $y = 0$`,
        b: [
          { p: String.raw`La contrainte donne $x^2 = 1$, soit $x = 1$ ou $x = -1$. La première équation sert alors à trouver $\lambda$ (il doit exister) :` },
          { list: [
            String.raw`$x = 1$ : $2 - 1 - 2\lambda = 0$, donc $\lambda = \frac12$. Point $(1,0)$.`,
            String.raw`$x = -1$ : $-2 - 1 + 2\lambda = 0$, donc $\lambda = \frac32$. Point $(-1,0)$.`,
          ] },
        ] },
      { t: String.raw`Deuxième cas : $\lambda = 2$`,
        b: [
          { p: String.raw`On remplace $\lambda$ par $2$ dans la première équation, puis $x$ dans la contrainte.` },
          { f: String.raw`2x - 1 - 4x = 0 \iff -2x = 1 \iff x = -\frac12 \qquad\quad y^2 = 1 - \frac14 = \frac34 \iff y = \pm\frac{\sqrt3}{2}` },
          { p: String.raw`Points $\left(-\frac12,\ \frac{\sqrt3}{2}\right)$ et $\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$.` },
        ] },
      { t: String.raw`Comparaison avec la question 3`,
        b: [
          { p: String.raw`On retrouve exactement les quatre candidats du bord : $(1,0)$, $(-1,0)$ et $\left(-\frac12,\ \pm\frac{\sqrt3}{2}\right)$. Les deux méthodes font le même travail : la paramétrisation ramène à une variable, Lagrange garde $x$ et $y$ et ajoute l'inconnue $\lambda$.` },
        ] },
    ],

    // ================= Exercice 4 : extrema liés =================
    '3.0': [
      { t: String.raw`Mettre la contrainte sous la forme $g = 0$`,
        b: [
          { p: String.raw`Le cours écrit toujours la contrainte avec tout du même côté : $x^2 + 4y^2 = 8$ devient` },
          { f: String.raw`g(x,y) = x^2 + 4y^2 - 8 = 0` },
          { p: String.raw`Qualification : $\nabla g = (2x,\ 8y)$ ne s'annule qu'en $(0,0)$, qui n'est pas sur l'ellipse ($0 \neq 8$). Le théorème des extrema liés s'applique en tout point de l'ellipse.` },
        ] },
      { t: String.raw`Le Lagrangien, convention du cours`,
        b: [
          { p: String.raw`Définition 7.5.1 : $L = f - \lambda g$, avec un signe moins devant $\lambda$.` },
          { f: String.raw`L(x,y,\lambda) = xy - \lambda\,(x^2 + 4y^2 - 8)` },
          { warn: String.raw`Avec un signe plus, tu trouverais les mêmes points mais des $\lambda$ de signe opposé. Le sujet demande la convention du cours : garde le moins.` },
        ] },
      { t: String.raw`Le système : une dérivée par inconnue`,
        b: [
          { list: [
            String.raw`Par rapport à $x$ : $xy$ donne $y$, $-\lambda x^2$ donne $-2\lambda x$. Équation : $y - 2\lambda x = 0$.`,
            String.raw`Par rapport à $y$ : $xy$ donne $x$, $-\lambda\times 4y^2$ donne $-8\lambda y$. Équation : $x - 8\lambda y = 0$.`,
            String.raw`Par rapport à $\lambda$ : $-(x^2 + 4y^2 - 8) = 0$, c'est la contrainte $x^2 + 4y^2 = 8$.`,
          ] },
          { p: String.raw`Trois équations pour trois inconnues $x$, $y$, $\lambda$. Les deux premières disent $\nabla f = \lambda\nabla g$, soit $(y,\ x) = \lambda\,(2x,\ 8y)$.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`Éliminer $y$ entre les deux premières équations`,
        b: [
          { p: String.raw`La première équation donne $y$ en fonction de $x$ : $y = 2\lambda x$. On remplace dans la deuxième.` },
          { f: String.raw`x - 8\lambda\,(2\lambda x) = 0 \iff x - 16\lambda^2 x = 0 \iff x\,(1 - 16\lambda^2) = 0` },
          { p: String.raw`On factorise au lieu de diviser : soit $x = 0$, soit $1 - 16\lambda^2 = 0$.` },
        ] },
      { t: String.raw`Le cas $x = 0$ est impossible`,
        b: [
          { p: String.raw`Si $x = 0$, alors $y = 2\lambda\times 0 = 0$. Mais $(0,0)$ ne vérifie pas la contrainte : $0 + 0 \neq 8$. Ce cas ne donne aucun point.` },
          { p: String.raw`Il reste $16\lambda^2 = 1$, soit $\lambda^2 = \frac{1}{16}$ : $\lambda = \frac14$ ou $\lambda = -\frac14$.` },
        ] },
      { t: String.raw`Cas $\lambda = \frac14$`,
        b: [
          { p: String.raw`$y = 2\times\frac14\times x = \frac{x}{2}$. On remplace dans la contrainte.` },
          { f: String.raw`x^2 + 4\left(\frac{x}{2}\right)^2 = x^2 + 4\times\frac{x^2}{4} = 2x^2 = 8 \iff x^2 = 4 \iff x = 2 \ \text{ ou } \ x = -2` },
          { p: String.raw`Avec $y = \frac{x}{2}$ : les points $(2,1)$ et $(-2,-1)$.` },
        ] },
      { t: String.raw`Cas $\lambda = -\frac14$`,
        b: [
          { p: String.raw`$y = 2\times\left(-\frac14\right)\times x = -\frac{x}{2}$. Le carré efface le signe : la contrainte donne encore $2x^2 = 8$, donc $x = 2$ ou $x = -2$.` },
          { p: String.raw`Avec $y = -\frac{x}{2}$ : les points $(2,-1)$ et $(-2,1)$.` },
          { svg: S_ELL, cap: String.raw`Les quatre candidats sont les intersections de l'ellipse avec les droites $y = \frac{x}{2}$ et $y = -\frac{x}{2}$.` },
          { p: String.raw`Contrôle : pour les quatre points, $x^2 + 4y^2 = 4 + 4 = 8$. Ils sont bien sur l'ellipse.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`Valeur de $f = xy$ aux quatre candidats`,
        b: [
          { list: [
            String.raw`$f(2,1) = 2\times 1 = 2$ et $f(-2,-1) = (-2)\times(-1) = 2$.`,
            String.raw`$f(2,-1) = -2$ et $f(-2,1) = -2$.`,
          ] },
        ] },
      { t: String.raw`Pourquoi on a le droit de conclure en comparant`,
        b: [
          { p: String.raw`Lagrange ne donne que des candidats (condition nécessaire). Pour conclure, le cours propose le plus simple : montrer que l'ensemble des contraintes est compact.` },
          { list: [
            String.raw`Fermée : l'ellipse est définie par une égalité, elle contient tous ses points limites.`,
            String.raw`Bornée : sur l'ellipse, $x^2 \le 8$ et $4y^2 \le 8$, donc $|x| \le 2\sqrt2$ et $|y| \le \sqrt2$.`,
          ] },
          { p: String.raw`L'ellipse est compacte et $f$ est continue (polynôme) : par le théorème des bornes atteintes, $f$ y atteint un maximum et un minimum. Ce sont des extrema liés, donc ils font partie des quatre candidats.` },
        ] },
      { t: String.raw`Conclusion`,
        b: [
          { p: String.raw`On compare $2$ et $-2$. Le maximum de $f$ sur l'ellipse vaut $2$, atteint en $(2,1)$ et $(-2,-1)$. Le minimum vaut $-2$, atteint en $(2,-1)$ et $(-2,1)$.` },
          { p: String.raw`Contrôle : $xy$ est positif quand $x$ et $y$ ont le même signe (premier et troisième quadrants), négatif sinon. Les maxima et les minima sont bien dans les bons quadrants. La figure du corrigé montre les lignes de niveau $xy = 2$ et $xy = -2$ tangentes à l'ellipse en ces points.` },
        ] },
    ],
    '3.3': [
      { t: String.raw`Deux contraintes, donc deux multiplicateurs`,
        b: [
          { p: String.raw`On écrit chaque contrainte sous la forme $g_i = 0$ : $g_1(x,y,z) = y^2 + z^2 - 4$ et $g_2(x,y,z) = x + y - 1$. Le cours donne $L = f - \lambda_1 g_1 - \lambda_2 g_2$ :` },
          { f: String.raw`L(x,y,z,\lambda_1,\lambda_2) = x + 2y + z - \lambda_1\,(y^2 + z^2 - 4) - \lambda_2\,(x + y - 1)` },
          { p: String.raw`Qualification : $\nabla g_1 = (0,\ 2y,\ 2z)$ et $\nabla g_2 = (1,\ 1,\ 0)$ doivent former une famille libre. Sur la contrainte $y^2+z^2 = 4$, $\nabla g_1$ n'est pas nul, et sa première composante vaut $0$ alors que celle de $\nabla g_2$ vaut $1$ : ils ne sont pas colinéaires.` },
        ] },
      { t: String.raw`Les cinq équations`,
        b: [
          { p: String.raw`Trois variables et deux contraintes : cinq équations.` },
          { list: [
            String.raw`Par rapport à $x$ : $x$ donne $1$, $-\lambda_2 x$ donne $-\lambda_2$. Équation : $1 - \lambda_2 = 0$.`,
            String.raw`Par rapport à $y$ : $2y$ donne $2$, $-\lambda_1 y^2$ donne $-2\lambda_1 y$, $-\lambda_2 y$ donne $-\lambda_2$. Équation : $2 - 2\lambda_1 y - \lambda_2 = 0$.`,
            String.raw`Par rapport à $z$ : $z$ donne $1$, $-\lambda_1 z^2$ donne $-2\lambda_1 z$. Équation : $1 - 2\lambda_1 z = 0$.`,
            String.raw`Les deux contraintes : $y^2 + z^2 = 4$ et $x + y = 1$.`,
          ] },
        ] },
      { t: String.raw`Résolution : d'abord $\lambda_2$, puis $y = z$`,
        b: [
          { p: String.raw`La première équation donne tout de suite $\lambda_2 = 1$. On le reporte dans la deuxième :` },
          { f: String.raw`2 - 2\lambda_1 y - 1 = 0 \iff 2\lambda_1 y = 1 \qquad\text{et la troisième : }\ 2\lambda_1 z = 1` },
          { p: String.raw`Un produit égal à $1$ n'a aucun facteur nul : $\lambda_1 \neq 0$. Comme $2\lambda_1 y = 2\lambda_1 z$, on peut diviser par $2\lambda_1$ : $y = z$.` },
        ] },
      { t: String.raw`Les contraintes donnent les points`,
        b: [
          { p: String.raw`Avec $z = y$ dans la première contrainte, puis $x = 1 - y$ par la deuxième :` },
          { f: String.raw`y^2 + y^2 = 4 \iff y^2 = 2 \iff y = \sqrt2 \ \text{ ou } \ y = -\sqrt2` },
          { list: [
            String.raw`$y = z = \sqrt2$ : $x = 1 - \sqrt2$. Point $M_1 = (1-\sqrt2,\ \sqrt2,\ \sqrt2)$, avec $\lambda_1 = \frac{1}{2\sqrt2}$.`,
            String.raw`$y = z = -\sqrt2$ : $x = 1 + \sqrt2$. Point $M_2 = (1+\sqrt2,\ -\sqrt2,\ -\sqrt2)$, avec $\lambda_1 = -\frac{1}{2\sqrt2}$.`,
          ] },
        ] },
      { t: String.raw`Valeurs de $F = x + 2y + z$`,
        b: [
          { p: String.raw`On écrit les trois termes, puis on regroupe les $\sqrt2$.` },
          { f: String.raw`F(M_1) = (1 - \sqrt2) + 2\sqrt2 + \sqrt2 = 1 + (-1 + 2 + 1)\sqrt2 = 1 + 2\sqrt2` },
          { f: String.raw`F(M_2) = (1 + \sqrt2) - 2\sqrt2 - \sqrt2 = 1 + (1 - 2 - 1)\sqrt2 = 1 - 2\sqrt2` },
          { warn: String.raw`N'oublie aucun des trois termes : sans $x$ tu trouverais $3\sqrt2$, sans $z$ tu trouverais $1 + \sqrt2$.` },
        ] },
      { t: String.raw`Conclusion et contrôle par un dessin`,
        b: [
          { p: String.raw`L'ensemble des contraintes est l'intersection du cylindre $y^2+z^2 = 4$ et du plan $x + y = 1$. Il est fermé (deux égalités) et borné ($|y| \le 2$, $|z| \le 2$ et $x = 1 - y$ donc $|x| \le 3$) : compact. $F$ est continue, donc atteint son maximum et son minimum, forcément en $M_1$ ou $M_2$. Comme $1 + 2\sqrt2 \gt 1 - 2\sqrt2$ : maximum $1 + 2\sqrt2$ en $M_1$, minimum $1 - 2\sqrt2$ en $M_2$.` },
          { p: String.raw`Contrôle : sur le plan, $x = 1 - y$, donc $F = (1 - y) + 2y + z = 1 + y + z$. Il reste à rendre $y + z$ le plus grand ou le plus petit possible sur le cercle $y^2 + z^2 = 4$.` },
          { svg: S_YZ, cap: String.raw`Dans le plan $(y,z)$ : les droites $y + z = \text{constante}$ touchent le cercle de rayon $2$ en $y = z = \sqrt2$ et en $y = z = -\sqrt2$, où $y + z = \pm 2\sqrt2$.` },
        ] },
    ],

    // ================= Exercice 5 : boîte de conserve =================
    '4.0': [
      { t: String.raw`Qui est l'objectif, qui est la contrainte`,
        b: [
          { p: String.raw`Lis la phrase : on « minimise l'aire », le volume est « imposé ». L'objectif est donc l'aire $A(r,h)$, et la contrainte est l'égalité sur le volume.` },
        ] },
      { t: String.raw`L'aire : on déplie la boîte`,
        b: [
          { svg: S_PATRON, cap: String.raw`Le patron de la boîte : la paroi déroulée est un rectangle de largeur $2\pi r$ (le périmètre du disque) et de hauteur $h$, plus deux disques.` },
          { list: [
            String.raw`Fond et couvercle : deux disques d'aire $\pi r^2$, soit $2\pi r^2$.`,
            String.raw`Paroi : un rectangle $2\pi r\times h$, soit $2\pi r h$.`,
          ] },
          { f: String.raw`A(r,h) = 2\pi r^2 + 2\pi r h` },
        ] },
      { t: String.raw`La contrainte de volume`,
        b: [
          { p: String.raw`Volume d'un cylindre : aire de la base fois hauteur, $\pi r^2 h$. Il doit valoir $16\pi$. On simplifie par $\pi$, puis on passe tout du même côté.` },
          { f: String.raw`\pi r^2 h = 16\pi \iff r^2 h = 16 \iff g(r,h) = r^2 h - 16 = 0` },
          { p: String.raw`Unités : $r$ et $h$ en cm, $r^2h$ en $\mathrm{cm}^3$, $A$ en $\mathrm{cm}^2$.` },
        ] },
    ],
    '4.1': [
      { t: String.raw`Le Lagrangien`,
        b: [
          { p: String.raw`Une fonction à minimiser, une contrainte d'égalité : $L = A - \lambda g$, les variables sont $r$ et $h$.` },
          { f: String.raw`L(r,h,\lambda) = 2\pi r^2 + 2\pi r h - \lambda\,(r^2 h - 16)` },
          { p: String.raw`Qualification : $\nabla g = (2rh,\ r^2)$ n'est jamais nul puisque $r \gt 0$.` },
        ] },
      { t: String.raw`Les trois équations`,
        b: [
          { list: [
            String.raw`Par rapport à $r$ : $2\pi r^2$ donne $4\pi r$, $2\pi r h$ donne $2\pi h$, $-\lambda r^2 h$ donne $-2\lambda r h$. Équation : $4\pi r + 2\pi h - 2\lambda r h = 0$.`,
            String.raw`Par rapport à $h$ : $2\pi r h$ donne $2\pi r$, $-\lambda r^2 h$ donne $-\lambda r^2$. Équation : $2\pi r - \lambda r^2 = 0$.`,
            String.raw`Contrainte : $r^2 h = 16$.`,
          ] },
        ] },
      { t: String.raw`On tire $\lambda$ de la deuxième, on remplace dans la première`,
        b: [
          { f: String.raw`2\pi r - \lambda r^2 = 0 \iff r\,(2\pi - \lambda r) = 0 \iff \lambda = \frac{2\pi}{r} \quad (\text{car } r \gt 0)` },
          { p: String.raw`Dans la première équation, le terme $2\lambda r h$ devient $2\times\frac{2\pi}{r}\times r h = 4\pi h$.` },
          { f: String.raw`4\pi r + 2\pi h - 4\pi h = 0 \iff 4\pi r - 2\pi h = 0 \iff h = 2r` },
        ] },
      { t: String.raw`La contrainte donne $r$, puis $h$ et l'aire`,
        b: [
          { f: String.raw`r^2\times 2r = 16 \iff 2r^3 = 16 \iff r^3 = 8 \iff r = 2\ \mathrm{cm} \qquad h = 2r = 4\ \mathrm{cm}` },
          { p: String.raw`Aire, terme par terme :` },
          { f: String.raw`A = 2\pi\times 2^2 + 2\pi\times 2\times 4 = 8\pi + 16\pi = 24\pi\ \mathrm{cm}^2` },
          { p: String.raw`Contrôles : $r^2 h = 4\times 4 = 16$, le volume est bon. Ordre de grandeur : $24\pi \approx 24\times 3{,}14 \approx 75\ \mathrm{cm}^2$.` },
        ] },
      { t: String.raw`Pourquoi c'est bien un minimum`,
        b: [
          { p: String.raw`Lagrange donne un candidat, pas sa nature. Et ici l'ensemble des contraintes ($r^2h = 16$ avec $r \gt 0$) n'est pas borné, donc pas compact : on ne peut pas invoquer le théorème des bornes atteintes. On regarde l'aire le long de la contrainte, où $h = \frac{16}{r^2}$ :` },
          { f: String.raw`A = 2\pi r^2 + 2\pi r\times\frac{16}{r^2} = 2\pi r^2 + \frac{32\pi}{r}` },
          { svg: S_AIRE, cap: String.raw`L'aire en fonction de $r$ quand le volume est fixé : elle tend vers $+\infty$ aux deux bouts et passe par un minimum en $r = 2$.` },
          { p: String.raw`Quand $r \to 0$, $\frac{32\pi}{r} \to +\infty$ ; quand $r \to +\infty$, $2\pi r^2 \to +\infty$. Une fonction continue qui part à $+\infty$ des deux côtés atteint un minimum, en un point où sa dérivée s'annule. Il n'y a qu'un candidat : c'est lui. Vérification : la dérivée $4\pi r - \frac{32\pi}{r^2}$ s'annule pour $r^3 = 8$, soit $r = 2$.` },
          { p: String.raw`À retenir : $h = 2r$, la boîte la plus économe a une hauteur égale à son diamètre.` },
        ] },
    ],
  },
};

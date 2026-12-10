// DS blancs d'Analyse 3 : chapitre 6 (intégrales de surface) et chapitre 7 (optimisation).

// ---------- utilitaires SVG ----------
const C = 'currentColor', ACC = 'var(--acc)', SUN = 'var(--sun)';
const DASH = 'stroke-dasharray="5 4"';
const n1 = (v) => Math.round(v * 10) / 10;
const st = (c = C, extra = '') => `stroke="${c}" fill="none" stroke-width="1.6"${extra ? ' ' + extra : ''}`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ln = (x1, y1, x2, y2, c = C, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" ${st(c, extra)}/>`;
// pointe de flèche : sommet en (x, y), direction a (radians, repère écran)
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
const area = (d, c = ACC) => `<path d="${d}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
const dot = (cx, cy, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const sup = (s) => `<tspan baseline-shift="super" font-size="10">${s}</tspan>`;

// ---------- figures du chapitre 6 ----------
// Plaque triangulaire 2x + y + z = 4 dans le premier octant
const FIG_PLAN = svg(420, 270,
  arrow(150, 200, 92, 240) + arrow(150, 200, 330, 200) + arrow(150, 200, 150, 28)
  + area('M118 222 L286 200 L150 64 Z')
  + path('M118 222 L286 200 L150 64 Z', ACC)
  + head(207, 210.3, Math.atan2(-22, 168), ACC) + head(214, 128, Math.atan2(-136, -136), ACC) + head(133, 148, Math.atan2(158, -32), ACC)
  + arrow(184.7, 162, 192.7, 114, SUN)
  + dot(118, 222) + dot(286, 200) + dot(150, 64)
  + tx(108, 214, it('A') + ' (2, 0, 0)', 'end') + tx(290, 220, it('B') + ' (0, 4, 0)', 'middle') + tx(162, 62, it('E') + ' (0, 0, 4)')
  + tx(82, 254, it('x')) + tx(336, 204, it('y')) + tx(138, 30, it('z'), 'end') + tx(146, 192, it('O'), 'end')
  + tx(180, 128, vec('N'), 'end', SUN) + tx(226, 186, 'Σ', 'start', ACC) + tx(232, 124, it('C'), 'start', ACC));

// Domaine des paramètres de la plaque
const FIG_PLAN_D = svg(340, 250,
  area('M90 210 L170 210 L90 50 Z') + path('M90 210 L170 210 L90 50 Z', ACC)
  + arrow(60, 210, 240, 210) + arrow(90, 235, 90, 24)
  + tx(170, 228, '2', 'middle') + tx(80, 54, '4', 'end') + tx(80, 228, it('O'), 'end')
  + tx(246, 214, it('x')) + tx(100, 30, it('y'))
  + tx(142, 124, it('y') + ' = 4 − 2' + it('x'), 'start', ACC) + tx(108, 176, it('D'), 'start', ACC));

// Demi-sphère de rayon 2 et disque qui la ferme
const FIG_HEMI = svg(460, 250,
  `<ellipse cx="210" cy="190" rx="110" ry="26" fill="${ACC}" fill-opacity="0.16" stroke="none"/>`
  + path('M100 190 A110 110 0 0 1 320 190') + path('M100 190 A110 26 0 0 0 320 190') + path('M100 190 A110 26 0 0 1 320 190', C, DASH)
  + ln(210, 190, 210, 80, C, DASH) + arrow(210, 80, 210, 24) + ln(210, 190, 320, 190, C, DASH) + dot(210, 190)
  + arrow(287.8, 112.2, 314.8, 85.2, SUN) + arrow(132.2, 112.2, 105.2, 85.2, SUN)
  + tx(322, 82, vec('N'), 'start', SUN) + tx(220, 32, it('z')) + tx(200, 186, it('O'), 'end') + tx(268, 184, '2', 'middle')
  + tx(150, 140, it('S')) + tx(150, 200, it('D') + sub('0'), 'start', ACC)
  + tx(336, 194, 'disque ' + it('D') + sub('0') + ' : ' + it('z') + ' = 0'));

// Bol parabolique z = x² + y², z ≤ 4 ; sens = true : bord orienté (sens horaire vu du dessus)
const figParab = (sens) => svg(460, 280,
  path('M100 70 Q200 390 300 70') + ell(200, 70, 100, 22, sens ? ACC : C)
  + ln(200, 230, 200, 70, C, DASH) + arrow(200, 70, 200, 20) + ln(200, 70, 300, 70, C, DASH)
  + arrow(150, 190, 122, 207.5, SUN) + arrow(250, 190, 278, 207.5, SUN) + arrow(200, 230, 200, 266, SUN)
  + tx(286, 224, vec('N'), 'start', SUN) + tx(210, 26, it('z')) + tx(250, 64, '2', 'middle')
  + tx(310, 74, it('z') + ' = 4') + tx(232, 150, it('S'))
  + arrow(390, 230, 368, 248) + arrow(390, 230, 430, 230) + arrow(390, 230, 390, 192)
  + tx(360, 262, it('x')) + tx(436, 234, it('y')) + tx(396, 196, it('z'))
  + (sens ? head(190, 92, Math.PI, ACC) + head(210, 48, 0, ACC) + tx(92, 60, it('C'), 'end', ACC) : ''));

// Cylindre plein -1 ≤ z ≤ 2, rayon 2
const FIG_CYL = svg(480, 280,
  ell(170, 60, 80, 20) + path('M90 210 A80 20 0 0 0 250 210') + path('M90 210 A80 20 0 0 1 250 210', C, DASH)
  + ln(90, 60, 90, 210) + ln(250, 60, 250, 210)
  + ln(170, 210, 170, 60, C, DASH) + arrow(170, 60, 170, 14) + ln(170, 60, 250, 60, C, DASH) + dot(170, 160)
  + arrow(130, 60, 130, 22, SUN) + arrow(130, 228, 130, 266, SUN) + arrow(250, 135, 292, 135, SUN)
  + tx(180, 22, it('z')) + tx(160, 164, it('O'), 'end') + tx(214, 54, '2', 'middle')
  + tx(118, 30, vec('N'), 'end', SUN) + tx(118, 262, vec('N'), 'end', SUN) + tx(296, 126, vec('N'), 'start', SUN)
  + tx(306, 64, it('S') + sub('2') + ' : disque ' + it('z') + ' = 2')
  + tx(306, 156, it('S') + sub('1') + ' : paroi de rayon 2')
  + tx(306, 232, it('S') + sub('3') + ' : disque ' + it('z') + ' = −1'));

// ---------- figures du chapitre 7 ----------
// Disque unité avec les points candidats et les valeurs de f
const FIG_DISC = svg(460, 300,
  `<circle cx="210" cy="150" r="100" fill="${ACC}" fill-opacity="0.12" stroke="none"/>` + circ(210, 150, 100)
  + arrow(70, 150, 370, 150) + arrow(210, 290, 210, 12)
  + dot(260, 150, ACC) + dot(160, 63.4, SUN) + dot(160, 236.6, SUN) + dot(310, 150) + dot(110, 150)
  + tx(260, 172, '−1/4 (min)', 'middle', ACC) + tx(150, 54, '9/4 (max)', 'end', SUN) + tx(150, 256, '9/4 (max)', 'end', SUN)
  + tx(318, 142, '0') + tx(102, 142, '2', 'end') + tx(376, 154, it('x')) + tx(220, 20, it('y')));

// Ellipse x² + 4y² = 8 ; sol = true : lignes de niveau xy = 2 et xy = -2 et points de tangence
const hyp = (sx, sy) => {
  const pts = [];
  for (let x = 0.9; x <= 3.71; x += 0.1) pts.push(`${n1(270 + sx * 60 * x)},${n1(150 - sy * 120 / x)}`);
  return 'M' + pts.join(' L');
};
const figEll = (sol) => svg(540, 300,
  arrow(60, 150, 505, 150) + arrow(270, 292, 270, 10)
  + ell(270, 150, 169.7, 84.9, ACC)
  + tx(512, 154, it('x')) + tx(280, 18, it('y'))
  + (sol
    ? path(hyp(1, 1), SUN) + path(hyp(-1, -1), SUN) + path(hyp(1, -1), SUN, DASH) + path(hyp(-1, 1), SUN, DASH)
      + dot(390, 90, SUN) + dot(150, 210, SUN) + dot(390, 210, SUN) + dot(150, 90, SUN)
      + tx(398, 84, '(2, 1)') + tx(142, 228, '(−2, −1)', 'end') + tx(398, 228, '(2, −1)') + tx(142, 84, '(−2, 1)', 'end')
      + tx(486, 104, it('xy') + ' = 2', 'middle', SUN) + tx(486, 206, it('xy') + ' = −2', 'middle', SUN)
    : dot(439.7, 150, ACC) + dot(270, 65.1, ACC) + tx(444, 168, '2√2') + tx(280, 58, '√2')
      + tx(120, 52, it('x') + sup('2') + ' + 4' + it('y') + sup('2') + ' = 8', 'middle', ACC)));

// Boîte de conserve
const FIG_CAN = svg(360, 240,
  ell(150, 60, 70, 18) + path('M80 190 A70 18 0 0 0 220 190') + path('M80 190 A70 18 0 0 1 220 190', C, DASH)
  + ln(80, 60, 80, 190) + ln(220, 60, 220, 190) + ln(150, 60, 220, 60, ACC) + dot(150, 60, ACC)
  + ln(252, 60, 252, 190, ACC) + ln(245, 60, 259, 60, ACC) + ln(245, 190, 259, 190, ACC)
  + tx(185, 54, it('r'), 'middle', ACC) + tx(264, 130, it('h'), 'start', ACC)
  + tx(150, 230, 'volume 16π cm' + sup('3'), 'middle'));

export default {
  // =====================================================================================
  'an-td6': {
    chapter: 'an-6',
    td: 'Chapitre 6',
    title: String.raw`Intégrales de surface : flux, Stokes, Green-Ostrogradsky`,
    intro: String.raw`Ce DS vérifie que tu sais paramétrer une surface, calculer $T_u\wedge T_v$ et un flux en respectant l'orientation, puis choisir entre calcul direct, théorème de Stokes et théorème de Green-Ostrogradsky. Tous les résultats sont exacts : fractions et multiples de $\pi$.`,
    calc: false,
    exos: [
      {
        t: String.raw`Plaque triangulaire dans un plan`,
        from: String.raw`dans l'esprit du TD chapitre 6, exercice 1, et de la feuille supplémentaire, exercice 3`,
        enonce: [
          { p: String.raw`On considère la surface $\Sigma = \{(x,y,z)\in\mathbb{R}^3,\ 2x+y+z = 4,\ x \ge 0,\ y \ge 0,\ z \ge 0\}$. C'est un triangle de sommets $A(2,0,0)$, $B(0,4,0)$ et $E(0,0,4)$.` },
          { p: String.raw`$\Sigma$ est orientée par la normale dirigée vers le haut (troisième composante positive). Son bord $C$ est le triangle $ABE$, parcouru dans le sens $A \to B \to E \to A$, c'est-à-dire dans le sens antihoraire quand on le regarde du dessus.` },
          { svg: FIG_PLAN, cap: String.raw`La plaque $\Sigma$, sa normale $N$ et son bord orienté $C$.` },
          { p: String.raw`On donne les champs de vecteurs $F(x,y,z) = (0,\ x,\ z)$ et $G(x,y,z) = (z^2,\ x,\ y)$.` },
        ],
        q: [
          {
            q: String.raw`Donne une paramétrisation $\Psi(x,y)$ de $\Sigma$ en prenant $x$ et $y$ comme paramètres. Précise et dessine le domaine $D$ des paramètres.`,
            pts: 1,
            corr: [
              { p: String.raw`Sur $\Sigma$, on a $z = 4 - 2x - y$ : la surface est le graphe d'une fonction de $(x,y)$.` },
              { f: String.raw`\Psi(x,y) = (x,\ y,\ 4-2x-y), \qquad (x,y)\in D` },
              { p: String.raw`Les conditions $x \ge 0$ et $y \ge 0$ se gardent telles quelles. La condition $z \ge 0$ devient $2x + y \le 4$.` },
              { f: String.raw`D = \{(x,y),\ 0 \le x \le 2,\ 0 \le y \le 4-2x\}` },
              { svg: FIG_PLAN_D, cap: String.raw`Le domaine $D$ : un triangle d'aire $\frac{2\times 4}{2} = 4$.` },
            ],
            crit: String.raw`Paramétrisation (0,5) ; domaine $D$ avec la condition $2x+y \le 4$ et dessin (0,5).`,
          },
          {
            q: String.raw`Calcule $T_x$, $T_y$ et $T_x\wedge T_y$. La surface est-elle régulière ? Ce vecteur respecte-t-il l'orientation imposée ?`,
            pts: 1,
            corr: [
              { f: String.raw`T_x = \frac{\partial\Psi}{\partial x} = (1,\ 0,\ -2) \qquad T_y = \frac{\partial\Psi}{\partial y} = (0,\ 1,\ -1)` },
              { f: String.raw`T_x\wedge T_y = \big(0\times(-1) - (-2)\times 1,\ \ (-2)\times 0 - 1\times(-1),\ \ 1\times 1 - 0\times 0\big) = (2,\ 1,\ 1)` },
              { p: String.raw`Ce vecteur est constant et jamais nul : $\Sigma$ est régulière. Sa troisième composante vaut $1 \gt 0$ : il pointe vers le haut, l'orientation imposée est respectée. On retrouve les coefficients $(2,1,1)$ de l'équation du plan, ce qui est un bon contrôle.` },
              { warn: String.raw`Pour un graphe $z = g(x,y)$, le vecteur $T_x\wedge T_y = \left(-\frac{\partial g}{\partial x},\ -\frac{\partial g}{\partial y},\ 1\right)$ pointe toujours vers le haut. Si l'énoncé impose une normale vers le bas, il faut changer le signe du flux.` },
            ],
            crit: String.raw`$T_x$ et $T_y$ (0,5) ; produit vectoriel, régularité et sens (0,5).`,
          },
          {
            q: String.raw`Calcule l'aire de $\Sigma$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`L'élément d'aire est $\|T_x\wedge T_y\|\,dx\,dy$ avec $\|T_x\wedge T_y\| = \sqrt{4+1+1} = \sqrt 6$, constant.` },
              { f: String.raw`\mathrm{Aire}(\Sigma) = \iint_D \sqrt 6\,dx\,dy = \sqrt 6\times\mathrm{Aire}(D) = 4\sqrt 6` },
            ],
            crit: String.raw`Norme $\sqrt 6$ et aire de $D$ égale à $4$, soit $4\sqrt 6$ (0,5).`,
          },
          {
            q: String.raw`Calcule le flux $\iint_\Sigma F\cdot dS$ ($\Sigma$ orientée vers le haut).`,
            pts: 1.5,
            corr: [
              { p: String.raw`On remplace $z$ par $4-2x-y$ dans $F$, puis on fait le produit scalaire avec $T_x\wedge T_y$.` },
              { f: String.raw`F\big(\Psi(x,y)\big)\cdot(T_x\wedge T_y) = (0,\ x,\ 4-2x-y)\cdot(2,\ 1,\ 1) = 4 - x - y` },
              { f: String.raw`\iint_\Sigma F\cdot dS = \int_0^2\left(\int_0^{4-2x}(4-x-y)\,dy\right)dx` },
              { f: String.raw`\int_0^{4-2x}(4-x-y)\,dy = (4-x)(4-2x) - \frac{(4-2x)^2}{2} = (4-2x)\big[(4-x)-(2-x)\big] = 8-4x` },
              { f: String.raw`\iint_\Sigma F\cdot dS = \int_0^2 (8-4x)\,dx = \big[8x-2x^2\big]_0^2 = 8` },
              { warn: String.raw`On utilise $T_x\wedge T_y = (2,1,1)$ tel quel. Si tu le normalises, tu trouves $\frac{8}{\sqrt 6}$, ce qui est faux : le vecteur contient déjà le facteur d'aire.` },
            ],
            crit: String.raw`Produit scalaire $4-x-y$ (0,5) ; intégrale double avec les bonnes bornes (0,5) ; résultat $8$ (0,5).`,
          },
          {
            q: String.raw`Calcule $\mathrm{rot}\,G$, puis la circulation $\int_C G\cdot ds$ à l'aide du théorème de Stokes.`,
            pts: 2,
            corr: [
              { p: String.raw`Avec $G = (P,Q,R) = (z^2,\ x,\ y)$ :` },
              { f: String.raw`\mathrm{rot}\,G = \left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right) = (1,\ 2z,\ 1)` },
              { p: String.raw`$C$ est le bord de $\Sigma$. Il est parcouru dans le sens antihoraire vu du dessus et la normale pointe vers le haut : les orientations sont compatibles (règle du tire-bouchon). Le théorème de Stokes donne $\int_C G\cdot ds = \iint_\Sigma \mathrm{rot}\,G\cdot dS$.` },
              { f: String.raw`\mathrm{rot}\,G\big(\Psi(x,y)\big)\cdot(2,\ 1,\ 1) = 2 + 2z + 1 = 3 + 2(4-2x-y) = 11 - 4x - 2y` },
              { f: String.raw`\int_0^{4-2x}(11-4x-2y)\,dy = (11-4x)(4-2x) - (4-2x)^2 = (4-2x)(7-2x) = 28 - 22x + 4x^2` },
              { f: String.raw`\int_C G\cdot ds = \int_0^2 (28-22x+4x^2)\,dx = 56 - 44 + \frac{32}{3} = \frac{68}{3}` },
              { p: String.raw`Le calcul direct demanderait trois intégrales curvilignes, une par côté du triangle. Il donne bien la même valeur.` },
            ],
            crit: String.raw`Rotationnel (0,5) ; orientations compatibles citées et Stokes écrit (0,5) ; intégrande $11-4x-2y$ (0,5) ; résultat $\frac{68}{3}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Demi-sphère : calcul direct puis Green-Ostrogradsky`,
        from: String.raw`dans l'esprit de la feuille supplémentaire (exercices 1 et 6) et du TD chapitre 6, exercice 5`,
        enonce: [
          { p: String.raw`Soit $S = \{(x,y,z)\in\mathbb{R}^3,\ x^2+y^2+z^2 = 4,\ z \ge 0\}$ la demi-sphère supérieure de rayon $2$. Elle est orientée par la normale sortante : celle qui s'éloigne de l'origine, donc dirigée vers le haut.` },
          { p: String.raw`On note $D_0 = \{x^2+y^2 \le 4,\ z = 0\}$ le disque qui ferme $S$ et $\Omega = \{x^2+y^2+z^2 \le 4,\ z \ge 0\}$ la demi-boule. On donne $F(x,y,z) = (xz,\ yz,\ x^2+y^2)$.` },
          { svg: FIG_HEMI, cap: String.raw`La demi-sphère $S$ avec sa normale sortante, et le disque $D_0$.` },
        ],
        q: [
          {
            q: String.raw`On prend la paramétrisation du cours $\Psi(\theta,\varphi) = (2\cos\theta\sin\varphi,\ 2\sin\theta\sin\varphi,\ 2\cos\varphi)$. Précise le domaine des paramètres, calcule $T_\theta\wedge T_\varphi$ et montre que $T_\theta\wedge T_\varphi = -2\sin\varphi\,\overrightarrow{OM}$ où $M = \Psi(\theta,\varphi)$. Ce vecteur est-il sortant ?`,
            pts: 1.5,
            corr: [
              { p: String.raw`$z \ge 0$ équivaut à $\cos\varphi \ge 0$ : le domaine est $\theta\in[0,2\pi]$, $\varphi\in\left[0,\frac{\pi}{2}\right]$.` },
              { f: String.raw`T_\theta = (-2\sin\theta\sin\varphi,\ 2\cos\theta\sin\varphi,\ 0) \qquad T_\varphi = (2\cos\theta\cos\varphi,\ 2\sin\theta\cos\varphi,\ -2\sin\varphi)` },
              { f: String.raw`T_\theta\wedge T_\varphi = \big(-4\cos\theta\sin^2\varphi,\ -4\sin\theta\sin^2\varphi,\ -4\sin\varphi\cos\varphi\,(\sin^2\theta+\cos^2\theta)\big)` },
              { f: String.raw`T_\theta\wedge T_\varphi = -2\sin\varphi\,(2\cos\theta\sin\varphi,\ 2\sin\theta\sin\varphi,\ 2\cos\varphi) = -2\sin\varphi\,\overrightarrow{OM}` },
              { p: String.raw`Sur le domaine, $\sin\varphi \ge 0$ : le vecteur est de sens opposé à $\overrightarrow{OM}$. Il pointe vers l'origine, il est rentrant.` },
              { warn: String.raw`C'est le piège du cours : avec l'ordre $(\theta,\varphi)$, la normale obtenue sur la sphère est rentrante. Pour un flux sortant, on intègre $F\cdot(-T_\theta\wedge T_\varphi) = F\cdot(2\sin\varphi\,\overrightarrow{OM})$.` },
            ],
            crit: String.raw`Domaine avec $\varphi\in\left[0,\frac{\pi}{2}\right]$ (0,5) ; produit vectoriel (0,5) ; conclusion « rentrant » (0,5).`,
          },
          {
            q: String.raw`Calcule directement le flux $\iint_S F\cdot dS$ ($S$ orientée par la normale sortante).`,
            pts: 1.5,
            corr: [
              { p: String.raw`Le flux sortant vaut $\iint F(\Psi)\cdot(2\sin\varphi\,\overrightarrow{OM})\,d\theta\,d\varphi$. On calcule d'abord $F\cdot\overrightarrow{OM}$ :` },
              { f: String.raw`F\cdot\overrightarrow{OM} = xz\cdot x + yz\cdot y + (x^2+y^2)\,z = 2z\,(x^2+y^2)` },
              { p: String.raw`Sur la sphère, $z = 2\cos\varphi$ et $x^2+y^2 = 4\sin^2\varphi$, donc $F\cdot\overrightarrow{OM} = 16\sin^2\varphi\cos\varphi$ et l'intégrande vaut $32\sin^3\varphi\cos\varphi$.` },
              { f: String.raw`\iint_S F\cdot dS = \int_0^{2\pi}d\theta\int_0^{\pi/2} 32\sin^3\varphi\cos\varphi\,d\varphi = 2\pi\times 32\left[\frac{\sin^4\varphi}{4}\right]_0^{\pi/2} = 16\pi` },
              { warn: String.raw`N'ajoute pas un jacobien $R^2\sin\varphi$ en plus : $T_\theta\wedge T_\varphi$ le contient déjà. Et si tu gardes $T_\theta\wedge T_\varphi$ sans changer le signe, tu trouves $-16\pi$, le flux rentrant.` },
            ],
            crit: String.raw`Signe corrigé pour l'orientation sortante (0,5) ; intégrande $32\sin^3\varphi\cos\varphi$ (0,5) ; résultat $16\pi$ (0,5).`,
          },
          {
            q: String.raw`Calcule $\mathrm{div}\,F$, puis $\iiint_\Omega \mathrm{div}\,F\,dx\,dy\,dz$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\mathrm{div}\,F = \frac{\partial (xz)}{\partial x} + \frac{\partial (yz)}{\partial y} + \frac{\partial (x^2+y^2)}{\partial z} = z + z + 0 = 2z` },
              { p: String.raw`En coordonnées sphériques : $z = r\cos\varphi$, jacobien $r^2\sin\varphi$, avec $r\in[0,2]$, $\theta\in[0,2\pi]$, $\varphi\in\left[0,\frac{\pi}{2}\right]$. Les bornes sont indépendantes, l'intégrale est un produit.` },
              { f: String.raw`\iiint_\Omega 2z\,dx\,dy\,dz = 2\int_0^2 r^3\,dr\int_0^{2\pi}d\theta\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi = 2\times 4\times 2\pi\times\frac12 = 8\pi` },
              { warn: String.raw`À l'intérieur de la boule, $z = r\cos\varphi$ avec $r$ variable. Écrire $z = 2\cos\varphi$ n'est vrai que sur la sphère.` },
            ],
            crit: String.raw`Divergence $2z$ (0,5) ; intégrale triple posée avec le jacobien $r^2\sin\varphi$ et les bonnes bornes (0,5) ; résultat $8\pi$ (0,5).`,
          },
          {
            q: String.raw`Le bord de $\Omega$ est $S\cup D_0$. Calcule le flux de $F$ à travers $D_0$ orienté vers l'extérieur de $\Omega$, puis retrouve le résultat de la question 2 avec le théorème de Green-Ostrogradsky.`,
            pts: 1,
            corr: [
              { p: String.raw`Sur $D_0$, la normale extérieure à $\Omega$ est $(0,0,-1)$ : elle pointe vers le bas. Avec $\Psi(r,\theta) = (r\cos\theta,\ r\sin\theta,\ 0)$, on a $T_r\wedge T_\theta = (0,0,r)$, dirigé vers le haut : on prend l'opposé.` },
              { f: String.raw`\iint_{D_0} F\cdot dS = \int_0^{2\pi}\int_0^2 (x^2+y^2)\times(-r)\,dr\,d\theta = -\int_0^{2\pi}d\theta\int_0^2 r^3\,dr = -8\pi` },
              { p: String.raw`Green-Ostrogradsky sur la surface fermée $S\cup D_0$, de normale extérieure :` },
              { f: String.raw`\iint_S F\cdot dS + \iint_{D_0} F\cdot dS = 8\pi \quad\Longrightarrow\quad \iint_S F\cdot dS = 8\pi - (-8\pi) = 16\pi` },
              { warn: String.raw`Le théorème ne s'applique qu'à une surface fermée. $S$ seule n'est pas fermée : écrire que son flux vaut $8\pi$ revient à oublier le disque.` },
            ],
            crit: String.raw`Normale $(0,0,-1)$ et flux $-8\pi$ à travers $D_0$ (0,5) ; bilan $16\pi$, identique à la question 2 (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Bol parabolique et théorème de Stokes`,
        from: String.raw`dans l'esprit du TD chapitre 6, exercices 3 et 4, et de la préparation au DS2`,
        enonce: [
          { p: String.raw`Soit $S = \{(x,y,z)\in\mathbb{R}^3,\ z = x^2+y^2,\ z \le 4\}$ : un bol, morceau de paraboloïde d'axe $Oz$. $S$ est orientée par la normale extérieure au bol : celle qui s'éloigne de l'axe $Oz$ et pointe vers le bas.` },
          { svg: figParab(false), cap: String.raw`Le bol $S$ et sa normale extérieure $N$.` },
          { p: String.raw`On donne $F(x,y,z) = (z-y,\ xz,\ y^2)$ et on veut calculer $I = \iint_S \mathrm{rot}\,F\cdot dS$.` },
        ],
        q: [
          {
            q: String.raw`Calcule $\mathrm{rot}\,F$.`,
            pts: 1,
            corr: [
              { p: String.raw`Avec $P = z-y$, $Q = xz$, $R = y^2$ :` },
              { f: String.raw`\mathrm{rot}\,F = \left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right) = (2y-x,\ 1,\ z+1)` },
              { p: String.raw`Attention à la troisième composante : $\frac{\partial P}{\partial y} = -1$, donc $z - (-1) = z+1$.` },
            ],
            crit: String.raw`Trois composantes justes (1) ; une seule erreur de signe : 0,5.`,
          },
          {
            q: String.raw`Décris le bord $C$ de $S$. Dans quel sens faut-il le parcourir pour que son orientation soit compatible avec celle de $S$ ? Donne une paramétrisation de $C$ parcouru dans ce sens.`,
            pts: 1,
            corr: [
              { p: String.raw`Le bord est obtenu pour $z = 4$ : c'est le cercle $C = \{x^2+y^2 = 4,\ z = 4\}$, de rayon $2$, dans le plan horizontal $z = 4$.` },
              { p: String.raw`Règle du tire-bouchon : une normale vers le haut correspond au sens trigonométrique vu du dessus. Ici la normale pointe vers le bas (au fond du bol, $N = (0,0,-1)$) : $C$ doit être parcouru dans le sens des aiguilles d'une montre vu du dessus.` },
              { f: String.raw`c(t) = (2\cos t,\ -2\sin t,\ 4), \qquad t\in[0,2\pi]` },
              { svg: figParab(true), cap: String.raw`Le bord $C$ orienté : sens horaire vu du dessus.` },
              { warn: String.raw`« Extérieure » ne veut pas dire « vers le haut ». Teste toujours en un point simple : au fond du bol, la normale extérieure est $(0,0,-1)$.` },
            ],
            crit: String.raw`Cercle de rayon $2$ à la cote $z = 4$ (0,5) ; sens horaire vu du dessus avec une paramétrisation correcte (0,5).`,
          },
          {
            q: String.raw`Calcule $I$ à l'aide d'une intégrale curviligne.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Par le théorème de Stokes, $I = \int_C F\cdot ds$ avec $C$ orienté comme à la question précédente.` },
              { f: String.raw`c'(t) = (-2\sin t,\ -2\cos t,\ 0) \qquad F\big(c(t)\big) = (4+2\sin t,\ 8\cos t,\ 4\sin^2 t)` },
              { f: String.raw`F\big(c(t)\big)\cdot c'(t) = -8\sin t - 4\sin^2 t - 16\cos^2 t` },
              { p: String.raw`Sur $[0,2\pi]$ : $\int \sin t\,dt = 0$ et $\int \sin^2 t\,dt = \int \cos^2 t\,dt = \pi$.` },
              { f: String.raw`I = \int_0^{2\pi}\big(-8\sin t - 4\sin^2 t - 16\cos^2 t\big)\,dt = -4\pi - 16\pi = -20\pi` },
            ],
            crit: String.raw`$c'(t)$ et $F(c(t))$ (0,5) ; produit scalaire (0,5) ; résultat $-20\pi$ (0,5). Si tu as gardé le sens trigonométrique et trouvé $+20\pi$ : 1 point sur 1,5.`,
          },
          {
            q: String.raw`Retrouve $I$ en remplaçant $S$ par une surface plane de même bord. Précise l'orientation de cette surface.`,
            pts: 1,
            corr: [
              { p: String.raw`Le disque $D_1 = \{x^2+y^2 \le 4,\ z = 4\}$ a le même bord $C$. Pour être compatible avec $C$ parcouru dans le sens horaire, il doit être orienté par la normale $(0,0,-1)$, vers le bas. Stokes appliqué à $S$ puis à $D_1$ donne la même circulation, donc le même flux.` },
              { f: String.raw`I = \iint_{D_1}\mathrm{rot}\,F\cdot(0,0,-1)\,dx\,dy = -\iint_{D_1}(z+1)\,dx\,dy = -5\times\mathrm{Aire}(D_1) = -5\times 4\pi = -20\pi` },
              { p: String.raw`C'est la méthode la plus rapide : sur le disque, $z = 4$ et seule la troisième composante du rotationnel compte.` },
            ],
            crit: String.raw`Disque $z = 4$ orienté vers le bas (0,5) ; calcul $-5\times 4\pi = -20\pi$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Cylindre fermé : vérifier Green-Ostrogradsky`,
        from: String.raw`dans l'esprit du TD chapitre 6, exercice 10, et de la feuille Stokes et Green-Ostrogradsky, exercices 3 et 4`,
        enonce: [
          { p: String.raw`Soit $\Omega = \{(x,y,z)\in\mathbb{R}^3,\ x^2+y^2 \le 4,\ -1 \le z \le 2\}$ un cylindre plein et $S$ son bord, orienté par la normale extérieure. $S$ est formé de trois morceaux : la paroi latérale $S_1$ ($x^2+y^2 = 4$), le disque du haut $S_2$ ($z = 2$) et le disque du bas $S_3$ ($z = -1$).` },
          { svg: FIG_CYL, cap: String.raw`Le cylindre $\Omega$ et les normales extérieures à ses trois faces.` },
          { p: String.raw`On donne $F(x,y,z) = (xy^2,\ x^2y,\ z^2)$.` },
        ],
        q: [
          {
            q: String.raw`Calcule $\mathrm{div}\,F$, puis le flux $\iint_S F\cdot dS$ par le théorème de Green-Ostrogradsky.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\mathrm{div}\,F = y^2 + x^2 + 2z` },
              { p: String.raw`$S$ est fermée et orientée vers l'extérieur : le flux vaut $\iiint_\Omega \mathrm{div}\,F\,dx\,dy\,dz$. En coordonnées cylindriques, $x^2+y^2 = r^2$, jacobien $r$, avec $r\in[0,2]$, $\theta\in[0,2\pi]$, $z\in[-1,2]$.` },
              { f: String.raw`\iint_S F\cdot dS = \int_0^{2\pi}d\theta\left(\int_0^2 r^3\,dr\int_{-1}^{2}dz + \int_0^2 r\,dr\int_{-1}^{2}2z\,dz\right) = 2\pi\,(4\times 3 + 2\times 3) = 36\pi` },
              { p: String.raw`Détail : $\int_{-1}^{2} 2z\,dz = \big[z^2\big]_{-1}^{2} = 4 - 1 = 3$.` },
            ],
            crit: String.raw`Divergence (0,5) ; intégrale en cylindriques avec le jacobien $r$ (0,5) ; résultat $36\pi$ (0,5).`,
          },
          {
            q: String.raw`Calcule le flux sortant à travers chacun des deux disques $S_2$ et $S_3$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Sur $S_2$ : normale $(0,0,1)$ et $z = 2$, donc $F\cdot N = z^2 = 4$. Sur $S_3$ : normale $(0,0,-1)$ et $z = -1$, donc $F\cdot N = -z^2 = -1$. Chaque disque a pour aire $4\pi$.` },
              { f: String.raw`\iint_{S_2} F\cdot dS = 4\times 4\pi = 16\pi \qquad \iint_{S_3} F\cdot dS = -1\times 4\pi = -4\pi` },
              { warn: String.raw`Sur le disque du bas, la normale extérieure est $(0,0,-1)$. Avec $(0,0,1)$ tu trouverais $+4\pi$ et le bilan final serait faux.` },
            ],
            crit: String.raw`$16\pi$ (0,25) ; $-4\pi$ avec le bon signe (0,25).`,
          },
          {
            q: String.raw`Calcule le flux sortant à travers la paroi latérale $S_1$, puis vérifie le théorème.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Paramétrisation : $\Psi(\theta,z) = (2\cos\theta,\ 2\sin\theta,\ z)$, $\theta\in[0,2\pi]$, $z\in[-1,2]$.` },
              { f: String.raw`T_\theta = (-2\sin\theta,\ 2\cos\theta,\ 0) \qquad T_z = (0,\ 0,\ 1) \qquad T_\theta\wedge T_z = (2\cos\theta,\ 2\sin\theta,\ 0)` },
              { p: String.raw`Ce vecteur s'éloigne de l'axe : il est sortant, on le garde.` },
              { f: String.raw`F(\Psi)\cdot(T_\theta\wedge T_z) = 8\cos\theta\sin^2\theta\times 2\cos\theta + 8\cos^2\theta\sin\theta\times 2\sin\theta = 32\cos^2\theta\sin^2\theta = 8\sin^2(2\theta)` },
              { f: String.raw`\iint_{S_1} F\cdot dS = \int_{-1}^{2}dz\int_0^{2\pi} 8\sin^2(2\theta)\,d\theta = 3\times 8\pi = 24\pi` },
              { p: String.raw`Bilan : $24\pi + 16\pi - 4\pi = 36\pi$. On retrouve la valeur donnée par l'intégrale triple, le théorème est vérifié.` },
            ],
            crit: String.raw`$T_\theta\wedge T_z$ sortant (0,5) ; intégrande $32\cos^2\theta\sin^2\theta$ et flux $24\pi$ (0,5) ; somme des trois flux égale à $36\pi$ (0,5).`,
          },
          {
            q: String.raw`Sans nouveau calcul : que vaut le flux de $F$ à travers $S$ orienté par la normale intérieure ? Que vaut $\iint_S \mathrm{rot}\,F\cdot dS$ ?`,
            pts: 0.5,
            corr: [
              { p: String.raw`Changer l'orientation change le signe : avec la normale intérieure, le flux vaut $-36\pi$.` },
              { p: String.raw`$S$ est une surface fermée : elle n'a pas de bord, donc le théorème de Stokes donne $\iint_S \mathrm{rot}\,F\cdot dS = 0$. Autre argument : par Green-Ostrogradsky, ce flux vaut $\iiint_\Omega \mathrm{div}(\mathrm{rot}\,F)\,dx\,dy\,dz$ et $\mathrm{div}(\mathrm{rot}\,F) = 0$.` },
            ],
            crit: String.raw`$-36\pi$ (0,25) ; $0$ avec une justification (0,25).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1 (intégrales de surfaces)`, find: 'Exercice 1:', page: 14, lvl: 1,
          why: String.raw`Tu sais paramétrer un morceau de plan comme un graphe, calculer $T_x\wedge T_y$ et poser l'intégrale double du flux sur un triangle.` },
        { ref: String.raw`Exercice 2 (intégrales de surfaces)`, find: 'Exercice 2:', page: 14, lvl: 1,
          why: String.raw`Tu sais paramétrer un cône, calculer $T_r\wedge T_\theta$ sans ajouter de jacobien en trop et préciser l'orientation que l'énoncé ne donne pas.` },
        { ref: String.raw`Exercice 4 (intégrales de surfaces)`, find: 'Exercice 4:', page: 14, lvl: 2,
          why: String.raw`Tu sais utiliser Stokes pour remplacer une demi-sphère par le disque de même bord, avec la bonne orientation.` },
        { ref: String.raw`Exercice 11 (théorème de Green)`, find: 'Exercice 11:', page: 15, lvl: 2,
          why: String.raw`Tu sais transformer un flux à travers une surface fermée en intégrale triple de la divergence, y compris sur un demi-domaine.` },
        { ref: String.raw`Exercice 3 : Refroidissement d'une batterie électrique`, find: 'Exercice 3 : Refroidissement d’une batterie électrique', doc: 'an-stokes', page: 2, lvl: 2,
          why: String.raw`Tu sais vérifier Green-Ostrogradsky sur un cylindre en calculant le flux face par face, avec la bonne normale sur chaque face.` },
        { ref: String.raw`Préparation DS2, exercice 2 (surfaces)`, find: 'Exercice 2', doc: 'an-prepads', page: 1, lvl: 3,
          why: String.raw`C'est le niveau annoncé pour le DS : cône elliptique, ellipsoïde, normale intérieure ou extérieure, choix entre Stokes et Green-Ostrogradsky.` },
      ],
    },
  },

  // =====================================================================================
  'an-td7': {
    chapter: 'an-7',
    td: 'Chapitre 7',
    title: String.raw`Optimisation : points critiques, extrema globaux, Lagrange`,
    intro: String.raw`Ce DS vérifie que tu sais écrire un développement de Taylor à l'ordre 2, trouver et classer des points critiques avec $r$, $s$, $t$, chercher des extrema globaux sur un compact et mener un calcul de Lagrange à une ou deux contraintes.`,
    calc: false,
    exos: [
      {
        t: String.raw`Développements de Taylor à l'ordre 2`,
        from: String.raw`dans l'esprit du TD chapitre 7, exercice 1`,
        enonce: [
          { p: String.raw`On considère $f(x,y) = x\ln y$, définie pour $y \gt 0$, et $g(x,y) = \sin x\,\sin y$, définie sur $\mathbb{R}^2$.` },
        ],
        q: [
          {
            q: String.raw`Écris le développement de Taylor-Young à l'ordre 2 de $f$ au point $(2,1)$.`,
            pts: 1,
            corr: [
              { f: String.raw`\frac{\partial f}{\partial x} = \ln y \qquad \frac{\partial f}{\partial y} = \frac{x}{y} \qquad \frac{\partial^2 f}{\partial x^2} = 0 \qquad \frac{\partial^2 f}{\partial x\partial y} = \frac{1}{y} \qquad \frac{\partial^2 f}{\partial y^2} = -\frac{x}{y^2}` },
              { p: String.raw`Au point $(2,1)$ : $f = 0$, $\frac{\partial f}{\partial x} = 0$, $\frac{\partial f}{\partial y} = 2$, puis $r = 0$, $s = 1$, $t = -2$.` },
              { f: String.raw`f(2+h_1,\ 1+h_2) = 2h_2 + \frac12\left(2h_1h_2 - 2h_2^2\right) + o(h_1^2+h_2^2) = 2h_2 + h_1h_2 - h_2^2 + o(h_1^2+h_2^2)` },
              { warn: String.raw`Deux oublis classiques : le facteur $\frac12$ devant le terme d'ordre 2, et le $2$ devant $s\,h_1h_2$.` },
            ],
            crit: String.raw`Les six valeurs au point (0,5) ; développement final (0,5).`,
          },
          {
            q: String.raw`Le point $(2,1)$ est-il un point critique de $f$ ?`,
            pts: 0.5,
            corr: [
              { p: String.raw`$\nabla f(2,1) = (0,\ 2) \neq (0,0)$ : ce n'est pas un point critique. Il n'y a donc pas d'extremum local en ce point, et il est inutile de regarder $rt - s^2$.` },
            ],
            crit: String.raw`Gradient non nul, donc non (0,5).`,
          },
          {
            q: String.raw`Écris le développement de Taylor-Young à l'ordre 2 de $g$ au point $\left(\frac{\pi}{2},\frac{\pi}{2}\right)$. Ce point est-il critique ? Si oui, quelle est sa nature ?`,
            pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial g}{\partial x} = \cos x\sin y \qquad \frac{\partial g}{\partial y} = \sin x\cos y \qquad \frac{\partial^2 g}{\partial x^2} = \frac{\partial^2 g}{\partial y^2} = -\sin x\sin y \qquad \frac{\partial^2 g}{\partial x\partial y} = \cos x\cos y` },
              { p: String.raw`Au point $\left(\frac{\pi}{2},\frac{\pi}{2}\right)$ : $g = 1$, $\nabla g = (0,0)$, $r = -1$, $s = 0$, $t = -1$.` },
              { f: String.raw`g\left(\frac{\pi}{2}+h_1,\ \frac{\pi}{2}+h_2\right) = 1 - \frac12\left(h_1^2+h_2^2\right) + o(h_1^2+h_2^2)` },
              { p: String.raw`Le gradient est nul : le point est critique. $\Delta = rt - s^2 = 1 \gt 0$ et $r \lt 0$ : c'est un maximum local. C'est même un maximum global, puisque $g \le 1$ partout.` },
            ],
            crit: String.raw`Dérivées au point (0,5) ; développement (0,5) ; point critique et maximum local justifié par $\Delta$ et $r$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Points critiques et théorème de Monge`,
        from: String.raw`dans l'esprit du TD chapitre 7, exercices 2 et 5`,
        enonce: [
          { p: String.raw`Soit $f(x,y) = x^3 + 3xy^2 - 15x - 12y$, définie sur $\mathbb{R}^2$.` },
        ],
        q: [
          {
            q: String.raw`Détermine les quatre points critiques de $f$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial f}{\partial x} = 3x^2 + 3y^2 - 15 \qquad \frac{\partial f}{\partial y} = 6xy - 12` },
              { p: String.raw`Le système $\nabla f = (0,0)$ s'écrit $x^2 + y^2 = 5$ et $xy = 2$. La seconde équation impose $x \neq 0$ et $y = \frac{2}{x}$. On remplace dans la première :` },
              { f: String.raw`x^2 + \frac{4}{x^2} = 5 \iff x^4 - 5x^2 + 4 = 0 \iff (x^2-1)(x^2-4) = 0` },
              { p: String.raw`Donc $x \in \{1,\ -1,\ 2,\ -2\}$ et $y = \frac{2}{x}$. Les points critiques sont $(1,2)$, $(-1,-2)$, $(2,1)$ et $(-2,-1)$.` },
            ],
            crit: String.raw`Gradient (0,5) ; système ramené à une équation en $x$ (0,5) ; les quatre points (0,5).`,
          },
          {
            q: String.raw`Donne la nature de chacun de ces points critiques et la valeur de $f$ aux extrema locaux.`,
            pts: 2,
            corr: [
              { f: String.raw`\frac{\partial^2 f}{\partial x^2} = 6x \qquad \frac{\partial^2 f}{\partial x\partial y} = 6y \qquad \frac{\partial^2 f}{\partial y^2} = 6x \qquad \Delta = rt - s^2 = 36\,(x^2-y^2)` },
              { list: [
                String.raw`En $(2,1)$ : $\Delta = 108 \gt 0$ et $r = 12 \gt 0$. Minimum local, $f(2,1) = 8 + 6 - 30 - 12 = -28$.`,
                String.raw`En $(-2,-1)$ : $\Delta = 108 \gt 0$ et $r = -12 \lt 0$. Maximum local, $f(-2,-1) = 28$.`,
                String.raw`En $(1,2)$ : $\Delta = -108 \lt 0$. Point col.`,
                String.raw`En $(-1,-2)$ : $\Delta = -108 \lt 0$. Point col.`,
              ] },
              { warn: String.raw`En $(1,2)$, $r = 6 \gt 0$ mais ce n'est pas un minimum : on regarde d'abord le signe de $\Delta$, et ici $s^2 = 144$ l'emporte sur $rt = 36$.` },
            ],
            crit: String.raw`Dérivées secondes et $\Delta = 36(x^2-y^2)$ (0,5) ; minimum local en $(2,1)$ et maximum local en $(-2,-1)$ (0,5) ; deux points cols (0,5) ; valeurs $-28$ et $28$ (0,5).`,
          },
          {
            q: String.raw`$f$ admet-elle un maximum global ou un minimum global sur $\mathbb{R}^2$ ?`,
            pts: 0.5,
            corr: [
              { p: String.raw`Non. Sur l'axe des abscisses, $f(x,0) = x^3 - 15x$ tend vers $+\infty$ quand $x \to +\infty$ et vers $-\infty$ quand $x \to -\infty$. $f$ n'est ni majorée ni minorée : les extrema trouvés ne sont que locaux.` },
              { p: String.raw`$\mathbb{R}^2$ n'est pas compact : le théorème des bornes atteintes ne s'applique pas et rien ne garantit l'existence d'extrema globaux.` },
            ],
            crit: String.raw`Réponse « non » avec une direction où $f$ tend vers l'infini (0,5).`,
          },
          {
            q: String.raw`On pose $g(x,y) = x^2 + y^4$ et $h(x,y) = x^2 - y^4$. Vérifie que $(0,0)$ est un point critique de $g$ et de $h$ et que le théorème de Monge ne permet pas de conclure. Donne quand même la nature de $(0,0)$ pour chacune des deux fonctions.`,
            pts: 1,
            corr: [
              { p: String.raw`$\nabla g = (2x,\ 4y^3)$ et $\nabla h = (2x,\ -4y^3)$ s'annulent en $(0,0)$. Dans les deux cas $r = 2$, $s = 0$ et $t = \pm 12y^2 = 0$ en $(0,0)$ : $\Delta = 0$, le théorème ne conclut pas. On revient au signe de la différence avec la valeur au point.` },
              { list: [
                String.raw`$g(x,y) = x^2 + y^4 \ge 0 = g(0,0)$ pour tout $(x,y)$ : minimum local, et même global.`,
                String.raw`$h(x,0) = x^2 \gt 0$ et $h(0,y) = -y^4 \lt 0$ aussi près qu'on veut de $(0,0)$ : $h - h(0,0)$ change de signe, c'est un point col.`,
              ] },
              { warn: String.raw`$\Delta = 0$ ne veut dire ni « point col » ni « pas d'extremum » : les deux situations existent, il faut étudier le signe à la main.` },
            ],
            crit: String.raw`$\Delta = 0$ pour les deux fonctions (0,5) ; minimum pour $g$ et point col pour $h$ avec l'étude du signe (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Extrema globaux sur un disque`,
        from: String.raw`dans l'esprit du TD chapitre 7, exercices 3 et 8`,
        enonce: [
          { p: String.raw`Soit $f(x,y) = x^2 + 2y^2 - x$ et $\Omega = \{(x,y)\in\mathbb{R}^2,\ x^2+y^2 \le 1\}$ le disque unité fermé.` },
        ],
        q: [
          {
            q: String.raw`Pourquoi $f$ admet-elle un maximum global et un minimum global sur $\Omega$ ?`,
            pts: 0.5,
            corr: [
              { p: String.raw`$\Omega$ est fermé (il contient son bord, le cercle) et borné : c'est un compact. $f$ est continue car polynomiale. Par le théorème des bornes atteintes, $f$ admet un maximum global et un minimum global sur $\Omega$.` },
            ],
            crit: String.raw`Compact (fermé et borné) et $f$ continue (0,5).`,
          },
          {
            q: String.raw`Détermine les points critiques de $f$ situés à l'intérieur de $\Omega$, leur nature et la valeur de $f$ en ces points.`,
            pts: 1,
            corr: [
              { p: String.raw`$\nabla f = (2x-1,\ 4y) = (0,0)$ donne le seul point $\left(\frac12,\ 0\right)$. Il vérifie $x^2+y^2 = \frac14 \lt 1$ : il est bien à l'intérieur du disque.` },
              { p: String.raw`$r = 2$, $s = 0$, $t = 4$ : $\Delta = 8 \gt 0$ et $r \gt 0$, c'est un minimum local.` },
              { f: String.raw`f\left(\frac12,\ 0\right) = \frac14 - \frac12 = -\frac14` },
            ],
            crit: String.raw`Point $\left(\frac12,0\right)$ et vérification qu'il est à l'intérieur (0,5) ; nature et valeur $-\frac14$ (0,5).`,
          },
          {
            q: String.raw`Étudie $f$ sur le cercle $x^2+y^2 = 1$ avec la paramétrisation $c(t) = (\cos t,\ \sin t)$, $t\in[0,2\pi]$ : pose $\varphi(t) = f(\cos t,\sin t)$, puis donne les points candidats et la valeur de $f$ en chacun.`,
            pts: 2,
            corr: [
              { f: String.raw`\varphi(t) = \cos^2 t + 2\sin^2 t - \cos t = 1 + \sin^2 t - \cos t` },
              { f: String.raw`\varphi'(t) = 2\sin t\cos t + \sin t = \sin t\,(2\cos t + 1)` },
              { p: String.raw`$\varphi'(t) = 0$ si $\sin t = 0$, soit $t = 0$, $\pi$ ou $2\pi$, ou si $\cos t = -\frac12$, soit $t = \frac{2\pi}{3}$ ou $\frac{4\pi}{3}$.` },
              { list: [
                String.raw`$t = 0$ ou $2\pi$ : point $(1,0)$, $f = 1 + 0 - 1 = 0$.`,
                String.raw`$t = \pi$ : point $(-1,0)$, $f = 1 + 0 + 1 = 2$.`,
                String.raw`$t = \frac{2\pi}{3}$ : point $\left(-\frac12,\ \frac{\sqrt3}{2}\right)$, $f = 1 + \frac34 + \frac12 = \frac94$.`,
                String.raw`$t = \frac{4\pi}{3}$ : point $\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$, $f = \frac94$.`,
              ] },
            ],
            crit: String.raw`Expression de $\varphi(t)$ (0,5) ; dérivée factorisée (0,5) ; les quatre points candidats (0,5) ; valeurs $0$, $2$, $\frac94$, $\frac94$ (0,5).`,
          },
          {
            q: String.raw`Conclus : donne le maximum global et le minimum global de $f$ sur $\Omega$ et les points où ils sont atteints.`,
            pts: 0.5,
            corr: [
              { p: String.raw`On compare toutes les valeurs candidates : $-\frac14$ (intérieur), puis $0$, $2$, $\frac94$ et $\frac94$ (bord).` },
              { list: [
                String.raw`Minimum global : $-\frac14$, atteint en $\left(\frac12,\ 0\right)$, à l'intérieur.`,
                String.raw`Maximum global : $\frac94$, atteint en $\left(-\frac12,\ \frac{\sqrt3}{2}\right)$ et en $\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$, sur le bord.`,
              ] },
              { svg: FIG_DISC, cap: String.raw`Les cinq points candidats et la valeur de $f$ en chacun.` },
              { warn: String.raw`Si tu oublies l'intérieur, tu annonces $0$ comme minimum. Si tu oublies le bord, tu ne trouves aucun maximum.` },
            ],
            crit: String.raw`Minimum $-\frac14$ avec son point (0,25) ; maximum $\frac94$ avec ses deux points (0,25).`,
          },
          {
            q: String.raw`Retrouve les points candidats du bord par la méthode de Lagrange, avec la contrainte $g(x,y) = x^2+y^2-1 = 0$.`,
            pts: 1,
            corr: [
              { f: String.raw`L(x,y,\lambda) = x^2 + 2y^2 - x - \lambda\,(x^2+y^2-1)` },
              { f: String.raw`\frac{\partial L}{\partial x} = 2x - 1 - 2\lambda x = 0 \qquad \frac{\partial L}{\partial y} = 4y - 2\lambda y = 0 \qquad x^2+y^2 = 1` },
              { p: String.raw`La deuxième équation s'écrit $2y\,(2-\lambda) = 0$ : soit $y = 0$, soit $\lambda = 2$.` },
              { list: [
                String.raw`Si $y = 0$ : la contrainte donne $x = 1$ ou $x = -1$, d'où les points $(1,0)$ et $(-1,0)$ (avec $\lambda = \frac12$ et $\lambda = \frac32$).`,
                String.raw`Si $\lambda = 2$ : la première équation donne $2x - 1 - 4x = 0$, soit $x = -\frac12$, puis $y^2 = \frac34$, d'où les points $\left(-\frac12,\ \frac{\sqrt3}{2}\right)$ et $\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$.`,
              ] },
              { p: String.raw`Ce sont exactement les quatre candidats de la question 3.` },
              { warn: String.raw`Ne simplifie pas par $y$ dans $4y = 2\lambda y$ : tu perdrais les deux points $(1,0)$ et $(-1,0)$.` },
            ],
            crit: String.raw`Lagrangien et système de trois équations (0,5) ; discussion $y = 0$ ou $\lambda = 2$ et les quatre points (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Extrema liés : une puis deux contraintes`,
        from: String.raw`dans l'esprit du TD chapitre 7, exercice 6`,
        enonce: [
          { p: String.raw`Partie A. On cherche les extrema de $f(x,y) = xy$ sous la contrainte $x^2 + 4y^2 = 8$. L'ensemble des contraintes est une ellipse.` },
          { svg: figEll(false), cap: String.raw`L'ellipse $x^2 + 4y^2 = 8$, de demi-axes $2\sqrt2$ et $\sqrt2$.` },
          { p: String.raw`Partie B. On cherche les extrema de $F(x,y,z) = x + 2y + z$ sous les deux contraintes $y^2 + z^2 = 4$ et $x + y = 1$.` },
        ],
        q: [
          {
            q: String.raw`Partie A. Écris le Lagrangien avec la convention du cours, puis le système vérifié par ses points critiques.`,
            pts: 1,
            corr: [
              { p: String.raw`On écrit la contrainte sous la forme $g(x,y) = x^2 + 4y^2 - 8 = 0$.` },
              { f: String.raw`L(x,y,\lambda) = xy - \lambda\,(x^2 + 4y^2 - 8)` },
              { f: String.raw`\frac{\partial L}{\partial x} = y - 2\lambda x = 0 \qquad \frac{\partial L}{\partial y} = x - 8\lambda y = 0 \qquad x^2 + 4y^2 = 8` },
            ],
            crit: String.raw`Lagrangien avec le signe moins (0,5) ; trois équations, contrainte comprise (0,5).`,
          },
          {
            q: String.raw`Partie A. Résous ce système et donne tous les points candidats.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La première équation donne $y = 2\lambda x$. On remplace dans la deuxième : $x - 16\lambda^2 x = 0$, soit $x\,(1 - 16\lambda^2) = 0$.` },
              { p: String.raw`Si $x = 0$, alors $y = 0$, mais $(0,0)$ n'est pas sur l'ellipse : impossible. Donc $\lambda = \frac14$ ou $\lambda = -\frac14$.` },
              { list: [
                String.raw`$\lambda = \frac14$ : $y = \frac{x}{2}$, la contrainte devient $2x^2 = 8$, d'où $(2,1)$ et $(-2,-1)$.`,
                String.raw`$\lambda = -\frac14$ : $y = -\frac{x}{2}$, d'où $(2,-1)$ et $(-2,1)$.`,
              ] },
            ],
            crit: String.raw`Élimination menant à $\lambda = \frac14$ ou $-\frac14$, cas $x = 0$ écarté (0,5) ; les deux points pour $\lambda = \frac14$ (0,5) ; les deux points pour $\lambda = -\frac14$ (0,5).`,
          },
          {
            q: String.raw`Partie A. Conclus : maximum et minimum de $f$ sur l'ellipse.`,
            pts: 0.5,
            corr: [
              { p: String.raw`$f(2,1) = f(-2,-1) = 2$ et $f(2,-1) = f(-2,1) = -2$.` },
              { p: String.raw`L'ellipse est fermée et bornée, donc compacte, et $f$ est continue : le maximum et le minimum existent et sont parmi les candidats. On compare les valeurs : le maximum vaut $2$, atteint en $(2,1)$ et $(-2,-1)$ ; le minimum vaut $-2$, atteint en $(2,-1)$ et $(-2,1)$.` },
              { svg: figEll(true), cap: String.raw`Aux points trouvés, les lignes de niveau $xy = 2$ et $xy = -2$ sont tangentes à l'ellipse : $\nabla f$ et $\nabla g$ y sont colinéaires.` },
            ],
            crit: String.raw`Valeurs $2$ et $-2$ (0,25) ; conclusion justifiée par la compacité de l'ellipse (0,25).`,
          },
          {
            q: String.raw`Partie B. Écris le Lagrangien à deux multiplicateurs, trouve les points candidats et conclus.`,
            pts: 2,
            corr: [
              { p: String.raw`On pose $g_1(x,y,z) = y^2 + z^2 - 4$ et $g_2(x,y,z) = x + y - 1$.` },
              { f: String.raw`L = x + 2y + z - \lambda_1\,(y^2+z^2-4) - \lambda_2\,(x+y-1)` },
              { f: String.raw`1 - \lambda_2 = 0 \qquad 2 - 2\lambda_1 y - \lambda_2 = 0 \qquad 1 - 2\lambda_1 z = 0 \qquad y^2+z^2 = 4 \qquad x+y = 1` },
              { p: String.raw`La première équation donne $\lambda_2 = 1$. Les deux suivantes deviennent $2\lambda_1 y = 1$ et $2\lambda_1 z = 1$ : $\lambda_1 \neq 0$ et $y = z$. La contrainte $y^2+z^2 = 4$ donne $2y^2 = 4$, soit $y = z = \sqrt2$ ou $y = z = -\sqrt2$. Enfin $x = 1 - y$.` },
              { f: String.raw`M_1 = (1-\sqrt2,\ \sqrt2,\ \sqrt2) \qquad M_2 = (1+\sqrt2,\ -\sqrt2,\ -\sqrt2)` },
              { f: String.raw`F(M_1) = 1 - \sqrt2 + 2\sqrt2 + \sqrt2 = 1 + 2\sqrt2 \qquad F(M_2) = 1 + \sqrt2 - 2\sqrt2 - \sqrt2 = 1 - 2\sqrt2` },
              { p: String.raw`L'ensemble des contraintes est l'intersection d'un cylindre et d'un plan : une courbe fermée et bornée (une ellipse), donc compacte. $F$ y atteint son maximum $1 + 2\sqrt2$ en $M_1$ et son minimum $1 - 2\sqrt2$ en $M_2$.` },
              { warn: String.raw`Calcule la valeur de $F$ avec ses trois termes. Oublier $x$ ou $z$ dans la valeur finale est une erreur fréquente : elle donne ici $3\sqrt2$ ou $1 + \sqrt2$ au lieu de $1 + 2\sqrt2$.` },
            ],
            crit: String.raw`Lagrangien et cinq équations (0,5) ; $\lambda_2 = 1$ puis $y = z$ (0,5) ; les deux points (0,5) ; valeurs $1 + 2\sqrt2$ et $1 - 2\sqrt2$ avec la conclusion (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Boîte de conserve la plus économe`,
        from: String.raw`dans l'esprit du TD chapitre 7, exercices 9 et 10`,
        enonce: [
          { p: String.raw`On fabrique une boîte de conserve cylindrique fermée (un fond, un couvercle et une paroi latérale), de rayon $r \gt 0$ et de hauteur $h \gt 0$, en centimètres. Son volume est imposé : $16\pi\ \mathrm{cm}^3$. On cherche les dimensions qui minimisent l'aire $A$ de métal utilisée.` },
          { svg: FIG_CAN, cap: String.raw`La boîte : rayon $r$, hauteur $h$.` },
        ],
        q: [
          {
            q: String.raw`Exprime l'aire $A(r,h)$ à minimiser et écris la contrainte sous la forme $g(r,h) = 0$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Deux disques d'aire $\pi r^2$ et une paroi latérale d'aire $2\pi r h$. Le volume vaut $\pi r^2 h = 16\pi$, soit $r^2h = 16$.` },
              { f: String.raw`A(r,h) = 2\pi r^2 + 2\pi r h \qquad g(r,h) = r^2 h - 16 = 0` },
              { warn: String.raw`Ne confonds pas l'objectif et la contrainte : on minimise l'aire, le volume est imposé.` },
            ],
            crit: String.raw`Aire avec les deux disques (0,25) ; contrainte de volume (0,25).`,
          },
          {
            q: String.raw`Trouve par la méthode de Lagrange le rayon et la hauteur de la boîte, puis l'aire minimale. Justifie qu'il s'agit bien d'un minimum.`,
            pts: 1.5,
            corr: [
              { f: String.raw`L(r,h,\lambda) = 2\pi r^2 + 2\pi r h - \lambda\,(r^2h - 16)` },
              { f: String.raw`\frac{\partial L}{\partial r} = 4\pi r + 2\pi h - 2\lambda r h = 0 \qquad \frac{\partial L}{\partial h} = 2\pi r - \lambda r^2 = 0 \qquad r^2 h = 16` },
              { p: String.raw`Comme $r \gt 0$, la deuxième équation donne $\lambda = \frac{2\pi}{r}$. On remplace dans la première : $4\pi r + 2\pi h - 4\pi h = 0$, soit $h = 2r$. La contrainte devient $2r^3 = 16$.` },
              { f: String.raw`r = 2\ \mathrm{cm} \qquad h = 4\ \mathrm{cm} \qquad A = 2\pi\times 4 + 2\pi\times 2\times 4 = 24\pi\ \mathrm{cm}^2` },
              { p: String.raw`Minimum : sur la contrainte, $h = \frac{16}{r^2}$ et l'aire vaut $2\pi r^2 + \frac{32\pi}{r}$, qui tend vers $+\infty$ quand $r \to 0$ et quand $r \to +\infty$. Elle atteint donc un minimum, forcément en un point critique, et il n'y a qu'un candidat. La boîte optimale a une hauteur égale à son diamètre.` },
            ],
            crit: String.raw`Système de Lagrange (0,5) ; $h = 2r$ puis $r = 2\ \mathrm{cm}$ et $h = 4\ \mathrm{cm}$ (0,5) ; aire $24\pi\ \mathrm{cm}^2$ et argument de minimum (0,5).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1 (optimisation)`, find: 'Exercice 1', page: 16, lvl: 1,
          why: String.raw`Tu sais écrire un développement de Taylor à l'ordre 2 et y lire le gradient, $r$, $s$, $t$ et la nature du point.` },
        { ref: String.raw`Exercice 2 (optimisation)`, find: 'Exercice 2', page: 16, lvl: 1,
          why: String.raw`Tu sais résoudre $\nabla f = \vec 0$ sans perdre de solution et classer chaque point avec $rt - s^2$, y compris quand $\Delta = 0$.` },
        { ref: String.raw`Exercice 3 (optimisation)`, find: 'Exercice 3', page: 16, lvl: 2,
          why: String.raw`Tu sais chercher des extrema globaux sur le disque : points critiques intérieurs, étude du bord paramétré, comparaison des valeurs.` },
        { ref: String.raw`Exercice 6`, find: 'Exercice 6', page: 17, lvl: 2,
          why: String.raw`Tu sais mener un calcul de Lagrange à une puis deux contraintes, et reconnaître le cas où le système n'a pas de solution.` },
        { ref: String.raw`Exercice 10`, find: 'Exercice 10', page: 17, lvl: 2,
          why: String.raw`Tu sais traduire un problème concret en fonction à optimiser et contrainte, puis le résoudre par Lagrange.` },
        { ref: String.raw`Exercice 5`, find: 'Exercice 5', page: 17, lvl: 3,
          why: String.raw`Tu sais décider si un extremum local est global, et traiter les cas où le théorème de Monge ne conclut pas.` },
      ],
    },
  },
};

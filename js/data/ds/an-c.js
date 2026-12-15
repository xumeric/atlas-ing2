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

const base = {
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

// <partiels>
const P1 = (() => {
// Partiel blanc 1 d'Analyse 3 : chapitres 4 à 7 (intégrales multiples, curvilignes, de surface, optimisation).

// ---------- utilitaires SVG ----------
const C = 'currentColor', ACC = 'var(--acc)', SUN = 'var(--sun)';
const DASH = 'stroke-dasharray="5 4"';
const n1 = (v) => Math.round(v * 10) / 10;
const S = (c = C, extra = '') => `stroke="${c}" fill="none" stroke-width="1.6"${extra ? ' ' + extra : ''}`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ln = (x1, y1, x2, y2, c = C, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" ${S(c, extra)}/>`;
const path = (d, c = C, extra = '') => `<path d="${d}" ${S(c, extra)}/>`;
const area = (d, c = ACC, op = 0.16) => `<path d="${d}" fill="${c}" fill-opacity="${op}" stroke="none"/>`;
const head = (x, y, a, c = C) => {
  const s = 10, w = 0.4, p = (g) => `${n1(x - s * Math.cos(g))},${n1(y - s * Math.sin(g))}`;
  return `<polygon points="${n1(x)},${n1(y)} ${p(a - w)} ${p(a + w)}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
};
const arrow = (x1, y1, x2, y2, c = C) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return ln(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c) + head(x2, y2, a, c);
};
const dot = (x, y, c = C) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="3.2" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;

// Exercice 1 : secteur de couronne 1 ≤ r ≤ 2, 0 ≤ θ ≤ π/4 (origine en (70, 240), unité 90 px)
const FIG_SECT = (() => {
  const ox = 70, oy = 240, u = 90, k = Math.SQRT1_2;
  const X = (x) => n1(ox + u * x), Y = (y) => n1(oy - u * y);
  const d = `M${X(1)} ${Y(0)} L${X(2)} ${Y(0)} A${2 * u} ${2 * u} 0 0 0 ${X(2 * k)} ${Y(2 * k)} L${X(k)} ${Y(k)} A${u} ${u} 0 0 1 ${X(1)} ${Y(0)} Z`;
  return svg(420, 280,
    area(d) + path(d, ACC)
    + path(`M${X(2 * k)} ${Y(2 * k)} A${2 * u} ${2 * u} 0 0 0 ${X(0)} ${Y(2)}`, C, DASH)
    + path(`M${X(k)} ${Y(k)} A${u} ${u} 0 0 0 ${X(0)} ${Y(1)}`, C, DASH)
    + ln(X(0), Y(0), X(k), Y(k), C, DASH) + ln(X(2 * k), Y(2 * k), X(2.25), Y(2.25), C, DASH)
    + arrow(X(-0.35), Y(0), X(3.4), Y(0)) + arrow(X(0), Y(-0.3), X(0), Y(2.5))
    + path(`M${X(0.42)} ${Y(0)} A${0.42 * u} ${0.42 * u} 0 0 0 ${X(0.42 * k)} ${Y(0.42 * k)}`)
    + tx(X(0.5), Y(0.12), 'π/4')
    + tx(X(1), Y(-0.2), '1', 'middle') + tx(X(2), Y(-0.2), '2', 'middle') + tx(X(-0.08), Y(-0.2), it('O'), 'end')
    + tx(X(3.45), Y(-0.05), it('x')) + tx(X(0.1), Y(2.45), it('y'))
    + tx(X(2.3), Y(2.2), it('y') + ' = ' + it('x')) + tx(X(1.45), Y(0.38), it('D'), 'middle', ACC));
})();

// Exercice 2 : quart de cercle C1 et segment C2 de A(2,0) à B(0,2) (origine en (80, 240), unité 90 px)
const FIG_ARC = (() => {
  const ox = 80, oy = 240, u = 90, k = Math.SQRT1_2;
  const X = (x) => n1(ox + u * x), Y = (y) => n1(oy - u * y);
  const d = `M${X(2)} ${Y(0)} A${2 * u} ${2 * u} 0 0 0 ${X(0)} ${Y(2)} Z`;
  return svg(430, 290,
    area(d)
    + arrow(X(-0.4), Y(0), X(3.2), Y(0)) + arrow(X(0), Y(-0.35), X(0), Y(2.55))
    + path(`M${X(2)} ${Y(0)} A${2 * u} ${2 * u} 0 0 0 ${X(0)} ${Y(2)}`, ACC) + ln(X(2), Y(0), X(0), Y(2), SUN)
    + head(X(2 * k), Y(2 * k), -3 * Math.PI / 4, ACC) + head(X(0.95), Y(1.05), -3 * Math.PI / 4, SUN)
    + dot(X(2), Y(0)) + dot(X(0), Y(2))
    + tx(X(2.05), Y(-0.22), it('A') + ' (2, 0)', 'middle') + tx(X(-0.1), Y(2.05), it('B') + ' (0, 2)', 'end')
    + tx(X(-0.1), Y(-0.22), it('O'), 'end') + tx(X(3.25), Y(-0.05), it('x')) + tx(X(0.1), Y(2.5), it('y'))
    + tx(X(1.62), Y(1.55), it('C') + sub('1'), 'start', ACC) + tx(X(0.72), Y(0.88), it('C') + sub('2'), 'end', SUN)
    + tx(X(1.22), Y(1.14), it('D'), 'middle', ACC));
})();

// Exercice 3 : cône plein fermé par le disque z = 2
const FIG_CONE = svg(520, 290,
  `<ellipse cx="190" cy="80" rx="110" ry="24" fill="${ACC}" fill-opacity="0.16" stroke="none"/>`
  + `<ellipse cx="190" cy="80" rx="110" ry="24" ${S(C)}/>`
  + ln(80, 80, 190, 250) + ln(300, 80, 190, 250)
  + ln(190, 250, 190, 80, C, DASH) + arrow(190, 80, 190, 16) + ln(190, 80, 300, 80, C, DASH) + dot(190, 250)
  + arrow(150, 80, 150, 38, SUN) + arrow(250.5, 156.5, 285.8, 179.3, SUN) + arrow(129.5, 156.5, 94.2, 179.3, SUN)
  + tx(138, 46, it('N'), 'end', SUN) + tx(292, 196, it('N'), 'start', SUN)
  + tx(200, 24, it('z')) + tx(178, 262, it('O'), 'end') + tx(246, 74, '2', 'middle')
  + tx(332, 84, it('S') + sub('2') + ' : disque ' + it('z') + ' = 2', 'start', ACC)
  + tx(332, 150, it('S') + sub('1') + ' : paroi du cône')
  + tx(332, 170, it('z') + ' = √(' + it('x') + '² + ' + it('y') + '²)')
  + tx(332, 236, 'Ω : intérieur du cône'));

return {
  'an-partiel1': {
    chapter: 'an',
    td: 'Partiel blanc 1',
    duree: 120,
    title: String.raw`Premier partiel blanc : secteur de couronne et paraboloïde, circulation et Green-Riemann, cône fermé, extrema libres et liés`,
    intro: String.raw`Sujet au niveau de la feuille « Préparation DS2 », à faire en conditions réelles : 2 h, sans calculatrice, sans document. Il balaie les chapitres 4 à 7, un exercice par chapitre : intégrales double et triple (polaires, cylindriques), intégrales curvilignes (calcul direct, potentiel, Green-Riemann), flux (Green-Ostrogradsky et calcul direct sur une surface paramétrée), puis optimisation (points critiques, théorème de Monge, multiplicateurs de Lagrange). Les quatre exercices sont indépendants et tous les résultats sont exacts.`,
    calc: false,
    exos: [
      // ------------------------------------------------------------------ Exercice 1
      {
        t: String.raw`Secteur de couronne et solide sous un paraboloïde`,
        from: String.raw`dans l'esprit du TD du chapitre 4 (coordonnées polaires et cylindriques, centre de masse)`,
        enonce: [
          { p: String.raw`Partie A (questions 1 et 2). On considère le domaine du plan` },
          { f: String.raw`D = \{(x,y)\in\mathbb{R}^2,\ 1 \le x^2+y^2 \le 4,\ 0 \le y \le x\}` },
          { svg: FIG_SECT, cap: String.raw`Le domaine $D$ : un secteur de couronne.` },
          { p: String.raw`Partie B (questions 3 à 5). On considère le solide homogène, de densité $1$, situé sous le paraboloïde $z = 4 - x^2 - y^2$ et au-dessus du plan $z = 0$ :` },
          { f: String.raw`E = \{(x,y,z)\in\mathbb{R}^3,\ 0 \le z \le 4 - x^2 - y^2\}` },
        ],
        q: [
          {
            q: String.raw`Partie A. Décris $D$ en coordonnées polaires, puis calcule son aire par une intégrale double.`,
            pts: 1,
            corr: [
              { p: String.raw`On pose $x = r\cos\theta$, $y = r\sin\theta$. La condition $1 \le x^2+y^2 \le 4$ devient $1 \le r \le 2$. La condition $0 \le y \le x$ impose $x \ge 0$ : on est entre le demi-axe des $x$ positifs ($\theta = 0$) et la demi-droite $y = x$ ($\theta = \frac{\pi}{4}$).` },
              { f: String.raw`D \ \longleftrightarrow\ \Delta = \left\{(r,\theta),\ 1 \le r \le 2,\ 0 \le \theta \le \frac{\pi}{4}\right\}` },
              { p: String.raw`Avec le jacobien $r$ :` },
              { f: String.raw`\text{Aire}(D) = \iint_D dx\,dy = \int_0^{\pi/4}\!\!\int_1^2 r\,dr\,d\theta = \frac{\pi}{4}\left[\frac{r^2}{2}\right]_1^2 = \frac{\pi}{4}\times\frac{3}{2} = \frac{3\pi}{8}` },
              { p: String.raw`Contrôle : la couronne entière a pour aire $4\pi - \pi = 3\pi$, et $D$ en représente un huitième.` },
              { warn: String.raw`Le jacobien : $dx\,dy = r\,dr\,d\theta$. Sans le $r$ tu trouves $\frac{\pi}{4}$, qui est faux.` },
            ],
            crit: String.raw`Bornes $1 \le r \le 2$ et $0 \le \theta \le \frac{\pi}{4}$ (0,5) ; intégrale avec le jacobien et aire $\frac{3\pi}{8}$ (0,5).`,
          },
          {
            q: String.raw`Partie A. Calcule $I = \iint_D x\,dx\,dy$, puis l'abscisse $\bar x = \dfrac{1}{\text{Aire}(D)}\iint_D x\,dx\,dy$ du centre de gravité de $D$.`,
            pts: 1,
            corr: [
              { p: String.raw`En polaires $x = r\cos\theta$, et l'intégrande se sépare en un produit d'une fonction de $r$ et d'une fonction de $\theta$ :` },
              { f: String.raw`I = \int_0^{\pi/4}\!\!\int_1^2 r\cos\theta\; r\,dr\,d\theta = \left(\int_0^{\pi/4}\cos\theta\,d\theta\right)\left(\int_1^2 r^2\,dr\right) = \frac{\sqrt2}{2}\times\frac{7}{3} = \frac{7\sqrt2}{6}` },
              { f: String.raw`\bar x = \frac{7\sqrt2}{6}\times\frac{8}{3\pi} = \frac{28\sqrt2}{9\pi}`, n: String.raw`Environ $1{,}4$ : bien entre $1$ et $2$, c'est cohérent avec le dessin.` },
            ],
            crit: String.raw`Intégrande $r^2\cos\theta$ et séparation des variables (0,5) ; $I = \frac{7\sqrt2}{6}$ (0,25) ; $\bar x = \frac{28\sqrt2}{9\pi}$ (0,25).`,
          },
          {
            q: String.raw`Partie B. Décris $E$ en coordonnées cylindriques, puis calcule son volume $V$.`,
            pts: 1,
            corr: [
              { p: String.raw`On pose $x = r\cos\theta$, $y = r\sin\theta$, $z = z$. La condition devient $0 \le z \le 4 - r^2$, ce qui exige $4 - r^2 \ge 0$, donc $r \le 2$ : la projection de $E$ sur le plan $z = 0$ est le disque de centre $O$ et de rayon $2$.` },
              { f: String.raw`E \ \longleftrightarrow\ 0 \le r \le 2, \qquad 0 \le \theta \le 2\pi, \qquad 0 \le z \le 4 - r^2` },
              { f: String.raw`V = \iiint_E dx\,dy\,dz = \int_0^{2\pi}\!\!\int_0^2\!\!\int_0^{4-r^2} r\,dz\,dr\,d\theta = 2\pi\int_0^2 (4r - r^3)\,dr = 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 2\pi\,(8-4) = 8\pi` },
              { warn: String.raw`À l'intérieur du solide, $x^2+y^2$ vaut $r^2$ et non $4$ : la borne du haut dépend de $r$, donc l'intégrale en $z$ se fait avant celle en $r$.` },
            ],
            crit: String.raw`Bornes en cylindriques (0,5) ; intégrale posée avec le jacobien $r$ et $V = 8\pi$ (0,5).`,
          },
          {
            q: String.raw`Partie B. Calcule $\iiint_E z\,dx\,dy\,dz$, puis les coordonnées $(\bar x, \bar y, \bar z)$ du centre de masse de $E$.`,
            pts: 1,
            corr: [
              { f: String.raw`\iiint_E z\,dx\,dy\,dz = \int_0^{2\pi}\!\!\int_0^2 r\left[\frac{z^2}{2}\right]_0^{4-r^2} dr\,d\theta = \pi\int_0^2 r\,(4-r^2)^2\,dr` },
              { p: String.raw`On reconnaît une forme $u'u^2$ avec $u = 4 - r^2$ et $u' = -2r$ :` },
              { f: String.raw`\pi\int_0^2 r\,(4-r^2)^2\,dr = \pi\left[-\frac{(4-r^2)^3}{6}\right]_0^2 = \pi\times\frac{64}{6} = \frac{32\pi}{3}` },
              { p: String.raw`Le solide est homogène, sa masse est égale à son volume $8\pi$. Il est invariant par rotation autour de l'axe $(Oz)$ : le centre de masse est sur cet axe, donc $\bar x = \bar y = 0$.` },
              { f: String.raw`\bar z = \frac{1}{V}\iiint_E z\,dx\,dy\,dz = \frac{32\pi}{3}\times\frac{1}{8\pi} = \frac{4}{3} \qquad\Longrightarrow\qquad G\left(0,\ 0,\ \frac{4}{3}\right)`, n: String.raw`Le centre de masse est au tiers de la hauteur : le solide est plus large en bas.` },
            ],
            crit: String.raw`Intégrale en $z$ puis $\pi\int_0^2 r(4-r^2)^2\,dr$ (0,5) ; valeur $\frac{32\pi}{3}$ (0,25) ; $\bar x = \bar y = 0$ par symétrie et $\bar z = \frac43$ (0,25).`,
          },
          {
            q: String.raw`Partie B. Soit $h$ un réel avec $0 \le h \le 4$. Calcule le volume $V(h)$ de la partie de $E$ située au-dessus du plan $z = h$. Pour quelle valeur de $h$ ce plan partage-t-il $E$ en deux parties de même volume ?`,
            pts: 1,
            corr: [
              { p: String.raw`La partie haute est décrite par $h \le z \le 4 - r^2$, ce qui exige $r^2 \le 4 - h$. On pose $a = \sqrt{4-h}$ : c'est le rayon du disque découpé par le plan $z = h$.` },
              { f: String.raw`V(h) = \int_0^{2\pi}\!\!\int_0^{a} (4 - h - r^2)\,r\,dr\,d\theta = 2\pi\left[(4-h)\frac{r^2}{2} - \frac{r^4}{4}\right]_0^{a} = 2\pi\left(\frac{(4-h)^2}{2} - \frac{(4-h)^2}{4}\right) = \frac{\pi\,(4-h)^2}{2}` },
              { p: String.raw`Contrôle : $V(0) = 8\pi$, le volume total, et $V(4) = 0$.` },
              { p: String.raw`On veut $V(h) = \frac{V}{2} = 4\pi$, soit $(4-h)^2 = 8$. Comme $4 - h \ge 0$ : $4 - h = 2\sqrt2$.` },
              { f: String.raw`h = 4 - 2\sqrt2`, n: String.raw`Environ $1{,}17$. La moitié du volume est sous cette cote, bien plus bas que la mi-hauteur $z = 2$.` },
              { warn: String.raw`Le rayon maximal dépend de $h$ : intégrer $r$ jusqu'à $2$ donnerait une hauteur $4 - h - r^2$ négative sur une partie du domaine.` },
            ],
            crit: String.raw`Bornes $0 \le r \le \sqrt{4-h}$ et $h \le z \le 4-r^2$ (0,5) ; $V(h) = \frac{\pi(4-h)^2}{2}$ (0,25) ; $h = 4 - 2\sqrt2$ (0,25).`,
          },
        ],
      },
      // ------------------------------------------------------------------ Exercice 2
      {
        t: String.raw`Circulation, potentiel et Green-Riemann sur un segment de disque`,
        from: String.raw`dans l'esprit du TD du chapitre 5 et de la feuille Préparation DS2 (exercice sur les intégrales curvilignes)`,
        enonce: [
          { p: String.raw`Dans le plan, on considère le champ de vecteurs` },
          { f: String.raw`F(x,y) = \big(P(x,y),\,Q(x,y)\big) = \big(y^2 + 2x - y,\ \ 2xy + x - 1\big)` },
          { p: String.raw`et les points $A(2,0)$ et $B(0,2)$. On note $C_1$ le quart de cercle de centre $O$ et de rayon $2$ parcouru de $A$ vers $B$, et $C_2$ le segment parcouru de $A$ vers $B$.` },
          { svg: FIG_ARC, cap: String.raw`Les deux chemins de $A$ à $B$, et le domaine $D$ compris entre eux.` },
        ],
        q: [
          {
            q: String.raw`Donne une paramétrisation de $C_2$, puis calcule directement $\int_{C_2} F\cdot ds = \int_{C_2} P\,dx + Q\,dy$.`,
            pts: 1,
            corr: [
              { p: String.raw`Segment de $A$ vers $B$ : $c_2(t) = A + t\,\overrightarrow{AB}$ avec $\overrightarrow{AB} = (-2,2)$.` },
              { f: String.raw`c_2(t) = (2 - 2t,\ 2t), \quad t\in[0,1], \qquad c_2'(t) = (-2,\ 2)` },
              { p: String.raw`On remplace $x = 2-2t$ et $y = 2t$ dans $P$ et $Q$ :` },
              { f: String.raw`P = 4t^2 + 2(2-2t) - 2t = 4t^2 - 6t + 4 \qquad Q = 2(2-2t)(2t) + (2-2t) - 1 = -8t^2 + 6t + 1` },
              { f: String.raw`F\big(c_2(t)\big)\cdot c_2'(t) = -2P + 2Q = -24t^2 + 24t - 6` },
              { f: String.raw`\int_{C_2} F\cdot ds = \int_0^1 (-24t^2 + 24t - 6)\,dt = -8 + 12 - 6 = -2` },
            ],
            crit: String.raw`Paramétrisation orientée de $A$ vers $B$ et $c_2'(t)$ (0,25) ; intégrande $-24t^2+24t-6$ (0,5) ; résultat $-2$ (0,25).`,
          },
          {
            q: String.raw`Le champ $F$ est-il un champ de gradient sur $\mathbb{R}^2$ ?`,
            pts: 0.5,
            corr: [
              { f: String.raw`\frac{\partial P}{\partial y} = 2y - 1 \qquad \frac{\partial Q}{\partial x} = 2y + 1` },
              { p: String.raw`Ces deux dérivées sont différentes. Or si $F = \nabla f$ avec $f$ de classe $C^2$, le théorème de Schwarz impose $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$. Donc $F$ n'est pas un champ de gradient.` },
            ],
            crit: String.raw`Les deux dérivées partielles (0,25) ; conclusion « non » justifiée (0,25).`,
          },
          {
            q: String.raw`On écrit $F = G + H$ avec $G(x,y) = (y^2 + 2x,\ 2xy - 1)$ et $H(x,y) = (-y,\ x)$. Montre que $G$ est un champ de gradient sur $\mathbb{R}^2$, détermine un potentiel $f$ de $G$, puis calcule $\int_{C_1} G\cdot ds$.`,
            pts: 1,
            corr: [
              { p: String.raw`On note $G = (P_1, Q_1)$. Alors $\frac{\partial P_1}{\partial y} = 2y = \frac{\partial Q_1}{\partial x}$, et $G$ est de classe $C^1$ sur $\mathbb{R}^2$ tout entier (domaine sans trou) : $G$ est un champ de gradient.` },
              { p: String.raw`On cherche $f$ telle que $\frac{\partial f}{\partial x} = y^2 + 2x$ et $\frac{\partial f}{\partial y} = 2xy - 1$. On intègre la première par rapport à $x$ :` },
              { f: String.raw`f(x,y) = xy^2 + x^2 + g(y)` },
              { p: String.raw`On dérive par rapport à $y$ et on identifie : $2xy + g'(y) = 2xy - 1$, donc $g'(y) = -1$ et $g(y) = -y$ (à une constante près).` },
              { f: String.raw`f(x,y) = xy^2 + x^2 - y` },
              { p: String.raw`La circulation d'un champ de gradient ne dépend que des extrémités :` },
              { f: String.raw`\int_{C_1} G\cdot ds = f(B) - f(A) = f(0,2) - f(2,0) = -2 - 4 = -6` },
              { warn: String.raw`La « constante » d'intégration en $x$ est une fonction de $y$. Et c'est bien arrivée moins départ : $f(B) - f(A)$.` },
            ],
            crit: String.raw`Test des dérivées croisées sur $\mathbb{R}^2$ (0,25) ; potentiel $f = xy^2 + x^2 - y$ (0,5) ; $f(B) - f(A) = -6$ (0,25).`,
          },
          {
            q: String.raw`Donne une paramétrisation de $C_1$ et calcule directement $\int_{C_1} H\cdot ds$. Déduis-en $\int_{C_1} F\cdot ds$.`,
            pts: 1,
            corr: [
              { f: String.raw`c_1(t) = (2\cos t,\ 2\sin t), \quad t\in\left[0,\frac{\pi}{2}\right], \qquad c_1'(t) = (-2\sin t,\ 2\cos t)`, n: String.raw`$c_1(0) = A$ et $c_1\left(\frac{\pi}{2}\right) = B$ : le sens est le bon.` },
              { f: String.raw`H\big(c_1(t)\big)\cdot c_1'(t) = (-2\sin t)(-2\sin t) + (2\cos t)(2\cos t) = 4` },
              { f: String.raw`\int_{C_1} H\cdot ds = \int_0^{\pi/2} 4\,dt = 2\pi` },
              { p: String.raw`Par linéarité, puisque $F = G + H$ :` },
              { f: String.raw`\int_{C_1} F\cdot ds = \int_{C_1} G\cdot ds + \int_{C_1} H\cdot ds = 2\pi - 6` },
              { p: String.raw`Les deux chemins $C_1$ et $C_2$ ont les mêmes extrémités mais donnent $2\pi - 6$ et $-2$ : on retrouve que $F$ n'est pas un champ de gradient.` },
            ],
            crit: String.raw`Paramétrisation et $c_1'(t)$ (0,25) ; produit scalaire égal à $4$ et intégrale $2\pi$ (0,5) ; $\int_{C_1} F\cdot ds = 2\pi - 6$ (0,25).`,
          },
          {
            q: String.raw`On note $\Gamma$ la courbe fermée obtenue en parcourant $C_1$ de $A$ à $B$, puis le segment de $B$ à $A$, et $D$ le domaine qu'elle délimite. Déduis des questions précédentes la valeur de $\int_\Gamma F\cdot ds$, puis retrouve-la avec le théorème de Green-Riemann.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Le segment parcouru de $B$ à $A$ est $C_2^-$ : changer le sens change le signe de la circulation.` },
              { f: String.raw`\int_\Gamma F\cdot ds = \int_{C_1} F\cdot ds - \int_{C_2} F\cdot ds = (2\pi - 6) - (-2) = 2\pi - 4` },
              { p: String.raw`Green-Riemann : $P$ et $Q$ sont de classe $C^1$, $\Gamma$ est une courbe fermée simple, et elle est parcourue dans le sens trigonométrique (le domaine $D$ reste à gauche). Donc $\Gamma = \partial D$ orienté positivement.` },
              { f: String.raw`\int_\Gamma P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy = \iint_D \big((2y+1) - (2y-1)\big)\,dx\,dy = 2\,\text{Aire}(D)` },
              { p: String.raw`$D$ est le quart de disque de rayon $2$ privé du triangle $OAB$ :` },
              { f: String.raw`\text{Aire}(D) = \frac{\pi\times 2^2}{4} - \frac{2\times 2}{2} = \pi - 2 \qquad\Longrightarrow\qquad \int_\Gamma F\cdot ds = 2(\pi - 2) = 2\pi - 4` },
              { p: String.raw`Les deux méthodes donnent la même valeur.` },
              { warn: String.raw`Green-Riemann demande une courbe fermée et le sens trigonométrique. Parcourue dans l'autre sens, $\Gamma$ donnerait $4 - 2\pi$.` },
            ],
            crit: String.raw`$\int_\Gamma F\cdot ds = 2\pi - 4$ par juxtaposition, avec le signe moins sur $C_2$ (0,5) ; orientation positive justifiée et $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 2$ (0,5) ; aire $\pi - 2$ et résultat $2\pi - 4$ (0,5).`,
          },
        ],
      },
      // ------------------------------------------------------------------ Exercice 3
      {
        t: String.raw`Flux à travers un cône fermé`,
        from: String.raw`dans l'esprit de la feuille Préparation DS2 (paramétrisation d'un cône, normale extérieure) et du TD du chapitre 6 (Green-Ostrogradsky)`,
        enonce: [
          { p: String.raw`On considère le solide $\Omega$ et le champ de vecteurs $F$ définis par` },
          { f: String.raw`\Omega = \left\{(x,y,z)\in\mathbb{R}^3,\ \sqrt{x^2+y^2} \le z \le 2\right\} \qquad F(x,y,z) = (x,\ y,\ z^2)` },
          { p: String.raw`Le bord de $\Omega$ est la surface fermée $S = S_1\cup S_2$, où $S_1$ est la paroi du cône d'équation $z = \sqrt{x^2+y^2}$ avec $0 \le z \le 2$, et $S_2$ le disque $x^2+y^2 \le 4$ du plan $z = 2$. Sauf mention contraire, $S$ est orientée par la normale sortante de $\Omega$.` },
          { svg: FIG_CONE, cap: String.raw`Le solide $\Omega$, sa paroi conique $S_1$ et son couvercle $S_2$, avec la normale sortante.` },
        ],
        q: [
          {
            q: String.raw`Calcule $\mathrm{div}\,F$, puis le flux sortant $\iint_S F\cdot dS$ à l'aide du théorème de Green-Ostrogradsky.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\mathrm{div}\,F = \frac{\partial}{\partial x}(x) + \frac{\partial}{\partial y}(y) + \frac{\partial}{\partial z}(z^2) = 2 + 2z` },
              { p: String.raw`$S$ est une surface fermée orientée par la normale sortante et $F$ est de classe $C^1$ : $\iint_S F\cdot dS = \iiint_\Omega \mathrm{div}\,F\,dx\,dy\,dz$.` },
              { p: String.raw`En coordonnées cylindriques, $\sqrt{x^2+y^2} = r$, donc $\Omega$ est décrit par $0 \le r \le 2$, $0 \le \theta \le 2\pi$, $r \le z \le 2$.` },
              { f: String.raw`\iiint_\Omega (2+2z)\,dx\,dy\,dz = \int_0^{2\pi}\!\!\int_0^2 r\,\Big[2z + z^2\Big]_r^2\,dr\,d\theta = 2\pi\int_0^2 r\,(8 - 2r - r^2)\,dr` },
              { f: String.raw`2\pi\int_0^2 (8r - 2r^2 - r^3)\,dr = 2\pi\left[4r^2 - \frac{2r^3}{3} - \frac{r^4}{4}\right]_0^2 = 2\pi\left(16 - \frac{16}{3} - 4\right) = \frac{40\pi}{3}` },
              { warn: String.raw`Dans le cône plein, $z$ va de $r$ (la paroi) à $2$ (le couvercle), pas de $0$ à $2$ : sinon tu intègres sur tout le cylindre.` },
            ],
            crit: String.raw`Divergence $2 + 2z$ (0,5) ; bornes $r \le z \le 2$, $0 \le r \le 2$ et jacobien $r$ (0,5) ; résultat $\frac{40\pi}{3}$ (0,5).`,
          },
          {
            q: String.raw`Calcule le flux sortant de $F$ à travers le disque $S_2$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`$S_2$ est une face plane, en haut du solide : la normale unitaire sortante est $N = (0,0,1)$. Sur $S_2$, $z = 2$, donc $F\cdot N = z^2 = 4$, constant.` },
              { f: String.raw`\iint_{S_2} F\cdot dS = 4\times\text{Aire}(S_2) = 4\times 4\pi = 16\pi` },
            ],
            crit: String.raw`Normale $(0,0,1)$ et $F\cdot N = 4$ (0,25) ; flux $16\pi$ (0,25).`,
          },
          {
            q: String.raw`On paramètre $S_1$ par $\Psi(r,\theta) = (r\cos\theta,\ r\sin\theta,\ r)$. Précise le domaine des paramètres, calcule $T_r$, $T_\theta$ et $T_r\wedge T_\theta$. Ce vecteur est-il sortant ou rentrant pour $\Omega$ ?`,
            pts: 1,
            corr: [
              { p: String.raw`Sur le cône, $z = \sqrt{x^2+y^2} = r$ et $0 \le z \le 2$ : le domaine est $(r,\theta)\in[0,2]\times[0,2\pi]$.` },
              { f: String.raw`T_r = \frac{\partial\Psi}{\partial r} = (\cos\theta,\ \sin\theta,\ 1) \qquad T_\theta = \frac{\partial\Psi}{\partial\theta} = (-r\sin\theta,\ r\cos\theta,\ 0)` },
              { f: String.raw`T_r\wedge T_\theta = \big(\sin\theta\times 0 - 1\times r\cos\theta,\ \ 1\times(-r\sin\theta) - \cos\theta\times 0,\ \ r\cos^2\theta + r\sin^2\theta\big) = (-r\cos\theta,\ -r\sin\theta,\ r)` },
              { p: String.raw`Test en un point simple : pour $r = 1$ et $\theta = 0$, le point est $(1,0,1)$ et le vecteur vaut $(-1,0,1)$. Il pointe vers l'axe $(Oz)$ et vers le haut, c'est-à-dire vers l'intérieur du cône plein : $T_r\wedge T_\theta$ est rentrant.` },
              { p: String.raw`La normale sortante est donc donnée par $T_\theta\wedge T_r = (r\cos\theta,\ r\sin\theta,\ -r)$ : elle s'écarte de l'axe et pointe vers le bas, comme sur la figure.` },
              { p: String.raw`Remarque : ce vecteur est nul seulement pour $r = 0$. La surface est régulière partout sauf au sommet du cône, ce qui ne change rien aux intégrales.` },
            ],
            crit: String.raw`Domaine $[0,2]\times[0,2\pi]$ avec $T_r$ et $T_\theta$ (0,5) ; produit vectoriel $(-r\cos\theta, -r\sin\theta, r)$ (0,25) ; « rentrant » justifié en un point (0,25).`,
          },
          {
            q: String.raw`Calcule directement le flux sortant $\iint_{S_1} F\cdot dS$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`On utilise le vecteur sortant $T_\theta\wedge T_r = (r\cos\theta,\ r\sin\theta,\ -r)$. Sur la surface, $F\big(\Psi(r,\theta)\big) = (r\cos\theta,\ r\sin\theta,\ r^2)$.` },
              { f: String.raw`F\big(\Psi(r,\theta)\big)\cdot\big(T_\theta\wedge T_r\big) = r^2\cos^2\theta + r^2\sin^2\theta - r^3 = r^2 - r^3` },
              { f: String.raw`\iint_{S_1} F\cdot dS = \int_0^{2\pi}\!\!\int_0^2 (r^2 - r^3)\,dr\,d\theta = 2\pi\left[\frac{r^3}{3} - \frac{r^4}{4}\right]_0^2 = 2\pi\left(\frac{8}{3} - 4\right) = -\frac{8\pi}{3}` },
              { warn: String.raw`N'ajoute pas de jacobien $r$ : le vecteur $T_\theta\wedge T_r$ contient déjà le facteur d'aire. Et ne garde pas $T_r\wedge T_\theta$ tel quel, il est rentrant : tu trouverais $+\frac{8\pi}{3}$.` },
            ],
            crit: String.raw`Vecteur sortant utilisé (0,5) ; produit scalaire $r^2 - r^3$ sans jacobien en plus (0,5) ; résultat $-\frac{8\pi}{3}$ (0,5). Avec $+\frac{8\pi}{3}$ par oubli de l'orientation : 1 point sur 1,5.`,
          },
          {
            q: String.raw`Vérifie la cohérence des trois résultats précédents. Sans nouveau calcul, que vaut le flux de $F$ à travers $S_1$ orientée par la normale qui pointe vers le haut ?`,
            pts: 0.5,
            corr: [
              { p: String.raw`Le flux sortant à travers la surface fermée est la somme des flux sortants à travers ses deux morceaux :` },
              { f: String.raw`\iint_{S_1} F\cdot dS + \iint_{S_2} F\cdot dS = -\frac{8\pi}{3} + 16\pi = \frac{40\pi}{3}` },
              { p: String.raw`C'est bien la valeur donnée par Green-Ostrogradsky à la question 1.` },
              { p: String.raw`Sur $S_1$, la normale qui pointe vers le haut est la normale rentrante (troisième composante $r \ge 0$). Changer l'orientation change le signe : le flux vaut $+\frac{8\pi}{3}$.` },
            ],
            crit: String.raw`Somme $-\frac{8\pi}{3} + 16\pi = \frac{40\pi}{3}$ comparée à la question 1 (0,25) ; flux $+\frac{8\pi}{3}$ pour l'autre orientation (0,25).`,
          },
        ],
      },
      // ------------------------------------------------------------------ Exercice 4
      {
        t: String.raw`Points critiques, puis extrema sur un cercle`,
        from: String.raw`dans l'esprit du TD du chapitre 7 (théorème de Monge, méthode de Lagrange)`,
        enonce: [
          { p: String.raw`Partie A (questions 1 à 3). On considère la fonction définie sur $\mathbb{R}^2$ par` },
          { f: String.raw`f(x,y) = xy\,(3 - x - y) = 3xy - x^2y - xy^2` },
          { p: String.raw`Partie B (questions 4 et 5). On cherche les extrema de $h(x,y) = x^2y$ sous la contrainte $x^2 + y^2 = 3$.` },
        ],
        q: [
          {
            q: String.raw`Partie A. Calcule le gradient de $f$ et détermine tous ses points critiques.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial f}{\partial x} = 3y - 2xy - y^2 = y\,(3 - 2x - y) \qquad \frac{\partial f}{\partial y} = 3x - x^2 - 2xy = x\,(3 - x - 2y)` },
              { p: String.raw`Il faut résoudre $y\,(3 - 2x - y) = 0$ et $x\,(3 - x - 2y) = 0$. On discute sur la première équation.` },
              { list: [
                String.raw`Si $y = 0$ : la seconde devient $x\,(3 - x) = 0$, d'où $x = 0$ ou $x = 3$. Points $(0,0)$ et $(3,0)$.`,
                String.raw`Si $y = 3 - 2x$ et $x = 0$ : $y = 3$. Point $(0,3)$.`,
                String.raw`Si $y = 3 - 2x$ et $3 - x - 2y = 0$ : $3 - x - 6 + 4x = 0$, donc $x = 1$ puis $y = 1$. Point $(1,1)$.`,
              ] },
              { f: String.raw`\text{Points critiques : } (0,0), \quad (3,0), \quad (0,3), \quad (1,1)` },
              { warn: String.raw`Ne simplifie pas par $x$ ou par $y$ : tu perdrais les trois points situés sur les axes. Un produit nul se traite cas par cas.` },
            ],
            crit: String.raw`Gradient factorisé (0,5) ; discussion par cas menée sans diviser (0,5) ; les quatre points (0,5). Si seul $(1,1)$ est trouvé : 0,5 sur 1,5.`,
          },
          {
            q: String.raw`Partie A. Donne la nature de chaque point critique et la valeur de $f$ en l'extremum local trouvé.`,
            pts: 1,
            corr: [
              { f: String.raw`r = \frac{\partial^2 f}{\partial x^2} = -2y \qquad s = \frac{\partial^2 f}{\partial x\partial y} = 3 - 2x - 2y \qquad t = \frac{\partial^2 f}{\partial y^2} = -2x` },
              { list: [
                String.raw`En $(0,0)$ : $r = 0$, $s = 3$, $t = 0$, donc $\Delta = rt - s^2 = -9 \lt 0$ : point col.`,
                String.raw`En $(3,0)$ : $r = 0$, $s = -3$, $t = -6$, donc $\Delta = -9 \lt 0$ : point col.`,
                String.raw`En $(0,3)$ : $r = -6$, $s = -3$, $t = 0$, donc $\Delta = -9 \lt 0$ : point col.`,
                String.raw`En $(1,1)$ : $r = -2$, $s = -1$, $t = -2$, donc $\Delta = 4 - 1 = 3 \gt 0$ et $r \lt 0$ : maximum local.`,
              ] },
              { f: String.raw`f(1,1) = 1\times 1\times(3 - 1 - 1) = 1` },
              { p: String.raw`Lecture géométrique : $f$ s'annule sur les trois droites $x = 0$, $y = 0$ et $x + y = 3$. Les trois points cols sont les sommets du triangle qu'elles forment, et le maximum local est à l'intérieur, là où $f$ est positive.` },
              { warn: String.raw`En $(0,3)$, $r = -6$ est négatif mais ce n'est pas un maximum : on regarde d'abord le signe de $\Delta$.` },
            ],
            crit: String.raw`Dérivées secondes $r$, $s$, $t$ (0,25) ; trois points cols avec $\Delta = -9$ (0,5) ; maximum local en $(1,1)$ avec $\Delta = 3$, $r \lt 0$ et $f(1,1) = 1$ (0,25).`,
          },
          {
            q: String.raw`Partie A. La fonction $f$ admet-elle un maximum global ou un minimum global sur $\mathbb{R}^2$ ?`,
            pts: 0.5,
            corr: [
              { p: String.raw`On regarde $f$ le long de la droite $y = x$ :` },
              { f: String.raw`f(x,x) = x^2\,(3 - 2x) = 3x^2 - 2x^3` },
              { p: String.raw`Cette quantité tend vers $-\infty$ quand $x \to +\infty$ et vers $+\infty$ quand $x \to -\infty$. Donc $f$ n'est ni majorée ni minorée : elle n'a ni maximum global ni minimum global. La valeur $f(1,1) = 1$ est seulement un maximum local.` },
            ],
            crit: String.raw`Réponse « ni l'un ni l'autre » avec une direction où $f$ tend vers $+\infty$ et une où elle tend vers $-\infty$ (0,5) ; un seul des deux : 0,25.`,
          },
          {
            q: String.raw`Partie B. Justifie que $h$ admet un maximum et un minimum sur le cercle $x^2+y^2 = 3$. Écris le Lagrangien avec la convention du cours, puis le système vérifié par ses points critiques.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Le cercle est une partie fermée et bornée de $\mathbb{R}^2$, donc compacte, et $h$ est continue : $h$ y est bornée et atteint ses bornes.` },
              { p: String.raw`On écrit la contrainte sous la forme $g(x,y) = x^2 + y^2 - 3 = 0$.` },
              { f: String.raw`L(x,y,\lambda) = x^2y - \lambda\,(x^2 + y^2 - 3)` },
              { f: String.raw`\frac{\partial L}{\partial x} = 2xy - 2\lambda x = 0 \qquad \frac{\partial L}{\partial y} = x^2 - 2\lambda y = 0 \qquad x^2 + y^2 = 3` },
              { p: String.raw`Remarque : $\nabla g = (2x, 2y)$ ne s'annule qu'en $(0,0)$, qui n'est pas sur le cercle. La méthode de Lagrange s'applique donc en tout point de la contrainte.` },
            ],
            crit: String.raw`Compacité du cercle et continuité de $h$ (0,25) ; Lagrangien et les trois équations, contrainte comprise (0,25).`,
          },
          {
            q: String.raw`Partie B. Résous le système, donne tous les points candidats, puis conclus : valeurs du maximum et du minimum de $h$ sur le cercle et points où ils sont atteints.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La première équation se factorise : $2x\,(y - \lambda) = 0$. Donc $x = 0$ ou $\lambda = y$.` },
              { list: [
                String.raw`Si $x = 0$ : la contrainte donne $y^2 = 3$, soit $y = \sqrt3$ ou $y = -\sqrt3$. La deuxième équation donne $\lambda y = 0$, donc $\lambda = 0$. Points $(0,\sqrt3)$ et $(0,-\sqrt3)$.`,
                String.raw`Si $\lambda = y$ : la deuxième équation donne $x^2 = 2y^2$. La contrainte devient $3y^2 = 3$, donc $y = 1$ ou $y = -1$, et $x^2 = 2$. Points $(\sqrt2,1)$, $(-\sqrt2,1)$, $(\sqrt2,-1)$ et $(-\sqrt2,-1)$.`,
              ] },
              { p: String.raw`On compare les valeurs de $h = x^2y$ aux six points candidats :` },
              { f: String.raw`h(0,\pm\sqrt3) = 0 \qquad h(\pm\sqrt2,\,1) = 2 \qquad h(\pm\sqrt2,\,-1) = -2` },
              { p: String.raw`Le maximum et le minimum existent (question précédente) et sont atteints en des points candidats. Donc :` },
              { f: String.raw`\max h = 2 \ \text{ en } (\sqrt2,1) \text{ et } (-\sqrt2,1) \qquad\qquad \min h = -2 \ \text{ en } (\sqrt2,-1) \text{ et } (-\sqrt2,-1)` },
              { p: String.raw`Les points $(0,\pm\sqrt3)$ sont des candidats qui ne donnent ni le maximum ni le minimum : la condition de Lagrange est nécessaire, pas suffisante.` },
              { warn: String.raw`Ne divise pas la première équation par $x$ : tu perdrais le cas $x = 0$. Ici il ne change pas la conclusion, mais il fait partie de la réponse à « tous les points candidats ».` },
            ],
            crit: String.raw`Factorisation $x = 0$ ou $\lambda = y$ (0,25) ; les deux points avec $x = 0$ (0,25) ; les quatre points avec $x^2 = 2$ et $y = \pm 1$ (0,5) ; valeurs $0$, $2$, $-2$ et conclusion avec les points (0,5).`,
          },
        ],
      },
    ],
  },
};
})();
const P2 = (() => {
// Partiel blanc 2 d'Analyse 3 : chapitres 4 à 7.

// ---------- utilitaires SVG ----------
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
const path = (d, c = C, extra = '') => `<path d="${d}" ${st(c, extra)}/>`;
const area = (d, c = ACC) => `<path d="${d}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
const dot = (cx, cy, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const sup = (s) => `<tspan baseline-shift="super" font-size="10">${s}</tspan>`;
// courbe y = g(x) tracée point par point, (ox, oy) origine écran, (ux, uy) pixels par unité
const curve = (g, a, b, ox, oy, ux, uy, n = 40) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push(`${n1(ox + ux * x)},${n1(oy - uy * g(x))}`); }
  return pts;
};

// ---------- exercice 1 ----------
// Domaine sous la parabole y = x², 0 ≤ x ≤ 2 (origine (70, 225), 70 px en x, 42 px en y)
const P1 = curve((x) => x * x, 0, 2, 70, 225, 70, 42);
const FIG_INV = svg(440, 260,
  area('M' + P1.join(' L') + ' L210 225 Z')
  + arrow(40, 225, 300, 225) + arrow(70, 250, 70, 20)
  + path('M' + P1.join(' L'), ACC) + ln(210, 225, 210, 57, ACC)
  + ln(70, 57, 210, 57, C, DASH)
  + arrow(160, 225, 160, 159, SUN) + arrow(123, 130, 210, 130, SUN)
  + dot(210, 57)
  + tx(210, 243, '2', 'middle') + tx(60, 61, '4', 'end') + tx(60, 243, it('O'), 'end')
  + tx(306, 229, it('x')) + tx(80, 26, it('y'))
  + tx(218, 52, '(2, 4)')
  + tx(120, 84, it('y') + ' = ' + it('x') + sup('2'), 'end', ACC)
  + tx(222, 134, it('y') + ' fixé : ' + it('x') + ' de √' + it('y') + ' à 2', 'start', SUN)
  + tx(222, 196, it('x') + ' fixé : ' + it('y') + ' de 0 à ' + it('x') + sup('2'), 'start', SUN)
  + tx(178, 208, it('D'), 'start', ACC));

// Coupe du solide (cône dans la boule) par le plan y = 0 : origine (220, 235), 80 px par unité
const FIG_CORNET = svg(460, 270,
  area('M220 235 L358.6 155 A160 160 0 0 0 81.4 155 Z')
  + arrow(40, 235, 410, 235) + arrow(220, 258, 220, 30)
  + path('M380 235 A160 160 0 0 0 60 235', C, DASH)
  + path('M358.6 155 A160 160 0 0 0 81.4 155', ACC)
  + ln(220, 235, 358.6, 155, ACC) + ln(220, 235, 81.4, 155, ACC)
  + ln(81.4, 155, 358.6, 155, C, DASH)
  + dot(358.6, 155) + dot(81.4, 155)
  + tx(380, 252, '2', 'middle') + tx(210, 252, it('O'), 'end') + tx(416, 239, it('x')) + tx(230, 36, it('z'))
  + tx(366, 150, '(√3, 0, 1)') + tx(232, 70, '2') + tx(228, 140, 'Ω', 'start', ACC)
  + tx(318, 200, it('z') + ' = ' + it('x') + ' / √3'));

// ---------- exercice 2 ----------
// Domaine limité par y = x², x + y = 2 et l'axe Oy : origine (150, 235), 95 px par unité
const P2 = curve((x) => x * x, 0, 1, 150, 235, 95, 95, 24);
const FIG_C = svg(440, 270,
  area('M' + P2.join(' L') + ' L150 45 Z')
  + arrow(110, 235, 330, 235) + arrow(150, 258, 150, 18)
  + path('M' + P2.join(' L'), ACC) + ln(245, 140, 150, 45, ACC) + ln(150, 45, 150, 235, ACC)
  + head(204.2, 204.2, Math.atan2(-1.3, 1), ACC) + head(194, 89, Math.atan2(-1, -1), ACC) + head(150, 150, Math.PI / 2, ACC)
  + dot(150, 235) + dot(245, 140) + dot(150, 45)
  + tx(140, 252, it('O'), 'end') + tx(254, 144, it('A') + ' (1, 1)') + tx(140, 49, it('B') + ' (0, 2)', 'end')
  + tx(336, 239, it('x')) + tx(160, 24, it('y'))
  + tx(218, 212, it('C') + sub('1') + ' : ' + it('y') + ' = ' + it('x') + sup('2'), 'start', ACC)
  + tx(206, 84, it('C') + sub('2') + ' : ' + it('x') + ' + ' + it('y') + ' = 2', 'start', ACC)
  + tx(140, 154, it('C') + sub('3'), 'end', ACC)
  + tx(178, 150, it('D'), 'start', ACC));

// ---------- exercice 3 ----------
// Cône elliptique, sommet en bas, fermé en haut par le disque elliptique D1
const FIG_CONE = svg(500, 290,
  `<ellipse cx="190" cy="80" rx="130" ry="26" fill="${ACC}" fill-opacity="0.16" stroke="none"/>`
  + `<ellipse cx="190" cy="80" rx="130" ry="26" ${st(ACC)}/>`
  + ln(61, 83, 190, 250) + ln(319, 83, 190, 250)
  + ln(190, 250, 190, 80, C, DASH) + arrow(190, 80, 190, 18) + dot(190, 250)
  + arrow(118, 160, 80, 189.4, SUN) + arrow(262, 160, 300, 189.4, SUN)
  + tx(306, 204, vec('N'), 'start', SUN) + tx(200, 26, it('z')) + tx(200, 262, it('O'))
  + tx(236, 160, it('S'), 'middle')
  + tx(250, 84, it('D') + sub('1'), 'middle', ACC)
  + tx(336, 70, 'plan ' + it('z') + ' = 1')
  + tx(336, 90, 'demi-axes : 2 sur ' + it('x') + ',')
  + tx(336, 108, '3 sur ' + it('y'))
  + arrow(420, 240, 398, 258) + arrow(420, 240, 460, 240) + arrow(420, 240, 420, 202)
  + tx(390, 272, it('x')) + tx(466, 244, it('y')) + tx(426, 206, it('z')));

// ---------- exercice 4 ----------
// Disque unité et points candidats : centre (220, 155), 100 px par unité
const FIG_K = svg(480, 310,
  `<circle cx="220" cy="155" r="100" fill="${ACC}" fill-opacity="0.12" stroke="none"/>`
  + `<circle cx="220" cy="155" r="100" ${st()}/>`
  + arrow(80, 155, 380, 155) + arrow(220, 296, 220, 16)
  + dot(220, 55, SUN) + dot(220, 255) + dot(306.6, 205, ACC) + dot(133.4, 205, ACC) + dot(220, 155) + dot(220, 221.7)
  + tx(230, 46, '2 (max)', 'start', SUN) + tx(230, 274, '0')
  + tx(318, 196, '−1/4 (min)', 'start', ACC) + tx(122, 196, '−1/4 (min)', 'end', ACC)
  + tx(230, 147, '0 (col)') + tx(230, 228, '4/27')
  + tx(386, 159, it('x')) + tx(230, 24, it('y')));

return {
  'an-partiel2': {
    chapter: 'an',
    td: 'Partiel blanc 2',
    title: String.raw`Partiel blanc 2 : ordre d'intégration, sphériques, Stokes sur un cône, extrema sur un disque`,
    intro: String.raw`Conditions du partiel : 2 h, sans calculatrice, sans document. Le sujet balaie les chapitres 4 à 7 : inversion de l'ordre d'intégration et coordonnées sphériques, circulation sur une courbe fermée faite de trois arcs, théorème de Stokes et flux à travers une surface ouverte, extrema globaux sur un compact. Il est un cran au-dessus de la feuille de préparation : garde-le pour te tester en dernier. Tous les résultats sont exacts.`,
    calc: false,
    duree: 120,
    exos: [
      // ===================================================================== chapitre 4
      {
        t: String.raw`Ordre d'intégration et cône dans une boule`,
        from: String.raw`dans l'esprit du TD chapitre 4 (domaines de type 1 et 2, coordonnées sphériques)`,
        enonce: [
          { p: String.raw`Les deux parties sont indépendantes.` },
          { p: String.raw`Partie A. On considère l'intégrale` },
          { f: String.raw`I = \int_0^4\left(\int_{\sqrt y}^{2}\sqrt{1+x^3}\,dx\right)dy` },
          { p: String.raw`Partie B. On considère le solide $\Omega = \left\{(x,y,z)\in\mathbb{R}^3,\ x^2+y^2+z^2 \le 4,\ z \ge \sqrt{\dfrac{x^2+y^2}{3}}\right\}$ : la partie de la boule de centre $O$ et de rayon $2$ située à l'intérieur du cône d'équation $x^2+y^2 = 3z^2$, $z \ge 0$. Il est homogène, de masse volumique $1$.` },
          { svg: FIG_CORNET, cap: String.raw`Coupe de $\Omega$ par le plan $y = 0$. Le solide s'obtient en faisant tourner cette coupe autour de l'axe $Oz$.` },
        ],
        q: [
          {
            q: String.raw`Partie A. Représente le domaine $D$ du plan sur lequel porte l'intégrale $I$, puis décris-le comme un domaine de type 1 (balayage vertical : $x$ fixé, $y$ varie).`,
            pts: 1,
            corr: [
              { p: String.raw`On lit les bornes telles qu'elles sont écrites : $y$ varie de $0$ à $4$ et, à $y$ fixé, $x$ varie de $\sqrt y$ à $2$.` },
              { f: String.raw`D = \{(x,y),\ 0 \le y \le 4,\ \sqrt y \le x \le 2\}` },
              { p: String.raw`La courbe $x = \sqrt y$ est la branche $x \ge 0$ de la parabole $y = x^2$. La condition $x \ge \sqrt y$ s'écrit $y \le x^2$ : $D$ est la zone située sous la parabole, au-dessus de l'axe des $x$ et à gauche de la droite $x = 2$.` },
              { svg: FIG_INV, cap: String.raw`Le domaine $D$ et ses deux balayages.` },
              { f: String.raw`D = \{(x,y),\ 0 \le x \le 2,\ 0 \le y \le x^2\}`, n: String.raw`Type 1 : à $x$ fixé, on entre par l'axe ($y = 0$) et on sort par la parabole ($y = x^2$).` },
              { warn: String.raw`Ne recopie pas les bornes en échangeant seulement $dx$ et $dy$. Il faut repasser par le dessin : les bornes extérieures sont des constantes, les bornes intérieures dépendent de la variable extérieure.` },
            ],
            crit: String.raw`Dessin correct avec la parabole et le point $(2,4)$ (0,5) ; description $0 \le x \le 2$, $0 \le y \le x^2$ (0,5).`,
          },
          {
            q: String.raw`Explique pourquoi on ne peut pas calculer $I$ dans l'ordre donné, puis calcule $I$.`,
            pts: 1,
            corr: [
              { p: String.raw`Dans l'ordre donné, il faudrait une primitive de $x \mapsto \sqrt{1+x^3}$ : on n'en connaît pas avec les fonctions usuelles. On inverse l'ordre grâce à la question 1.` },
              { f: String.raw`I = \int_0^2\left(\int_0^{x^2}\sqrt{1+x^3}\,dy\right)dx = \int_0^2 x^2\sqrt{1+x^3}\,dx` },
              { p: String.raw`Cette fois, la fonction ne dépend pas de $y$ : l'intégrale intérieure fait apparaître le facteur $x^2$, qui est, à un facteur $3$ près, la dérivée de $1+x^3$. On reconnaît $u'\sqrt u$ avec $u = 1+x^3$.` },
              { f: String.raw`I = \left[\frac{2}{9}\,(1+x^3)^{3/2}\right]_0^2 = \frac{2}{9}\left(9^{3/2} - 1\right) = \frac{2}{9}\,(27-1) = \frac{52}{9}` },
            ],
            crit: String.raw`Raison de l'inversion et intégrale $\int_0^2 x^2\sqrt{1+x^3}\,dx$ (0,5) ; primitive et résultat $\frac{52}{9}$ (0,5).`,
          },
          {
            q: String.raw`Partie B. Décris $\Omega$ en coordonnées sphériques $(r,\theta,\varphi)$ avec $x = r\sin\varphi\cos\theta$, $y = r\sin\varphi\sin\theta$, $z = r\cos\varphi$. Calcule ensuite le volume de $\Omega$.`,
            pts: 1,
            corr: [
              { p: String.raw`La condition $x^2+y^2+z^2 \le 4$ donne $0 \le r \le 2$. Pour le cône, $\sqrt{x^2+y^2} = r\sin\varphi$ et $z = r\cos\varphi$ :` },
              { f: String.raw`z \ge \sqrt{\frac{x^2+y^2}{3}} \iff r\cos\varphi \ge \frac{r\sin\varphi}{\sqrt 3} \iff \tan\varphi \le \sqrt 3 \iff 0 \le \varphi \le \frac{\pi}{3}` },
              { p: String.raw`Aucune condition sur $\theta$ : le solide est de révolution autour de $Oz$.` },
              { f: String.raw`\Omega : \quad 0 \le r \le 2, \qquad 0 \le \theta \le 2\pi, \qquad 0 \le \varphi \le \frac{\pi}{3}` },
              { p: String.raw`Le jacobien vaut $r^2\sin\varphi$ et les bornes sont indépendantes : l'intégrale est un produit de trois intégrales simples.` },
              { f: String.raw`\mathrm{Vol}(\Omega) = \int_0^2 r^2\,dr\int_0^{2\pi}d\theta\int_0^{\pi/3}\sin\varphi\,d\varphi = \frac{8}{3}\times 2\pi\times\left(1-\frac12\right) = \frac{8\pi}{3}` },
              { warn: String.raw`$\varphi$ est l'angle avec l'axe $Oz$, pas avec le plan horizontal. Sur la coupe, le point $(\sqrt 3, 0, 1)$ du bord donne $\tan\varphi = \frac{\sqrt 3}{1}$, donc $\varphi = \frac{\pi}{3}$ et non $\frac{\pi}{6}$.` },
            ],
            crit: String.raw`Bornes, dont $\varphi \le \frac{\pi}{3}$ justifié (0,5) ; jacobien $r^2\sin\varphi$ et volume $\frac{8\pi}{3}$ (0,5).`,
          },
          {
            q: String.raw`Détermine les coordonnées du centre de gravité $G$ de $\Omega$.`,
            pts: 1,
            corr: [
              { p: String.raw`$\Omega$ est homogène et de révolution autour de $Oz$ : $G$ est sur l'axe, donc $x_G = y_G = 0$. On peut le voir aussi par le calcul, car $\int_0^{2\pi}\cos\theta\,d\theta = \int_0^{2\pi}\sin\theta\,d\theta = 0$.` },
              { f: String.raw`z_G = \frac{1}{\mathrm{Vol}(\Omega)}\iiint_\Omega z\,dx\,dy\,dz` },
              { f: String.raw`\iiint_\Omega z\,dx\,dy\,dz = \int_0^2 r^3\,dr\int_0^{2\pi}d\theta\int_0^{\pi/3}\sin\varphi\cos\varphi\,d\varphi = 4\times 2\pi\times\left[\frac{\sin^2\varphi}{2}\right]_0^{\pi/3} = 8\pi\times\frac38 = 3\pi` },
              { f: String.raw`z_G = \frac{3\pi}{8\pi/3} = \frac98 \qquad G\left(0,\ 0,\ \frac98\right)` },
              { p: String.raw`Contrôle : $z_G = 1{,}125$ est bien entre $0$ et $2$, et dans la moitié haute du solide, là où il est le plus large.` },
            ],
            crit: String.raw`$x_G = y_G = 0$ justifié (0,25) ; intégrale de $z$ égale à $3\pi$ (0,5) ; $z_G = \frac98$ (0,25).`,
          },
          {
            q: String.raw`Calcule $J = \iiint_\Omega (x^2+y^2)\,dx\,dy\,dz$.`,
            pts: 1,
            corr: [
              { p: String.raw`En sphériques, $x^2+y^2 = r^2\sin^2\varphi$. Avec le jacobien, l'intégrande devient $r^4\sin^3\varphi$.` },
              { f: String.raw`J = \int_0^2 r^4\,dr\int_0^{2\pi}d\theta\int_0^{\pi/3}\sin^3\varphi\,d\varphi` },
              { p: String.raw`Pour $\sin^3\varphi$, on écrit $\sin^3\varphi = \sin\varphi\,(1-\cos^2\varphi)$, de primitive $-\cos\varphi + \frac{\cos^3\varphi}{3}$.` },
              { f: String.raw`\int_0^{\pi/3}\sin^3\varphi\,d\varphi = \left[-\cos\varphi + \frac{\cos^3\varphi}{3}\right]_0^{\pi/3} = \left(-\frac12+\frac{1}{24}\right) - \left(-1+\frac13\right) = \frac{5}{24}` },
              { f: String.raw`J = \frac{32}{5}\times 2\pi\times\frac{5}{24} = \frac{8\pi}{3}` },
              { warn: String.raw`$x^2+y^2$ n'est pas $r^2$ en sphériques : c'est le carré de la distance à l'axe $Oz$, soit $r^2\sin^2\varphi$. La confusion vient des coordonnées cylindriques.` },
            ],
            crit: String.raw`Intégrande $r^4\sin^3\varphi$ (0,5) ; intégrale de $\sin^3\varphi$ égale à $\frac{5}{24}$ (0,25) ; résultat $\frac{8\pi}{3}$ (0,25).`,
          },
        ],
      },
      // ===================================================================== chapitre 5
      {
        t: String.raw`Circulation sur une courbe fermée faite de trois arcs`,
        from: String.raw`dans l'esprit de la feuille « Préparation DS2 » (boucle entre deux paraboles) et du TD chapitre 5`,
        enonce: [
          { p: String.raw`Soit $D$ le domaine du plan limité par la parabole d'équation $y = x^2$, la droite d'équation $x + y = 2$ et l'axe $Oy$, dans le demi-plan $x \ge 0$. Son bord $C$ est parcouru dans le sens direct (antihoraire). Il est fait de trois arcs :` },
          { list: [
            String.raw`$C_1$ : l'arc de parabole $y = x^2$ de $O(0,0)$ à $A(1,1)$ ;`,
            String.raw`$C_2$ : le segment de $A(1,1)$ à $B(0,2)$ ;`,
            String.raw`$C_3$ : le segment de $B(0,2)$ à $O(0,0)$.`,
          ] },
          { svg: FIG_C, cap: String.raw`Le domaine $D$ et son bord orienté $C = C_1\cup C_2\cup C_3$.` },
          { p: String.raw`On donne le champ de vecteurs $F(x,y) = (P,Q) = (y^2,\ x^2+xy)$.` },
        ],
        q: [
          {
            q: String.raw`Donne une paramétrisation de chacun des trois arcs, dans le sens de parcours imposé.`,
            pts: 0.5,
            corr: [
              { list: [
                String.raw`$C_1$ : $c_1(t) = (t,\ t^2)$, $t\in[0,1]$. On va bien de $O$ ($t = 0$) à $A$ ($t = 1$).`,
                String.raw`$C_2$ : $c_2(t) = A + t\,\overrightarrow{AB} = (1-t,\ 1+t)$, $t\in[0,1]$.`,
                String.raw`$C_3$ : $c_3(t) = (0,\ 2-t)$, $t\in[0,2]$. On descend de $B$ à $O$.`,
              ] },
              { p: String.raw`D'autres choix sont possibles (par exemple $x$ comme paramètre sur $C_2$, de $1$ à $0$), à condition de respecter le sens.` },
            ],
            crit: String.raw`Trois paramétrisations correctes et dans le bon sens (0,5) ; une erreur de sens enlève 0,25.`,
          },
          {
            q: String.raw`Calcule directement la circulation $\displaystyle\int_C F\cdot ds = \int_C y^2\,dx + (x^2+xy)\,dy$, arc par arc.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Sur $C_1$ : $x = t$, $y = t^2$, $dx = dt$, $dy = 2t\,dt$.` },
              { f: String.raw`\int_{C_1} F\cdot ds = \int_0^1\Big(t^4 + (t^2+t^3)\,2t\Big)dt = \int_0^1 (3t^4+2t^3)\,dt = \frac35+\frac12 = \frac{11}{10}` },
              { p: String.raw`Sur $C_2$ : $x = 1-t$, $y = 1+t$, $dx = -dt$, $dy = dt$.` },
              { f: String.raw`\int_{C_2} F\cdot ds = \int_0^1\Big(-(1+t)^2 + (1-t)^2 + (1-t)(1+t)\Big)dt = \int_0^1 (1-4t-t^2)\,dt = 1-2-\frac13 = -\frac43` },
              { p: String.raw`Sur $C_3$ : $x = 0$ donc $dx = 0$ et $Q(0,y) = 0$. Les deux termes sont nuls.` },
              { f: String.raw`\int_{C_3} F\cdot ds = 0` },
              { f: String.raw`\int_C F\cdot ds = \frac{11}{10} - \frac43 + 0 = \frac{33-40}{30} = -\frac{7}{30}` },
            ],
            crit: String.raw`$C_1$ : $\frac{11}{10}$ (0,5) ; $C_2$ : $-\frac43$ (0,5) ; $C_3$ nul et total $-\frac{7}{30}$ (0,5).`,
          },
          {
            q: String.raw`Retrouve ce résultat avec le théorème de Green-Riemann. Vérifie d'abord ses hypothèses.`,
            pts: 1,
            corr: [
              { p: String.raw`$C$ est une courbe fermée simple, parcourue dans le sens direct, qui borde le domaine $D$. $P$ et $Q$ sont des polynômes, donc de classe $C^1$ sur $D$. Le théorème s'applique :` },
              { f: String.raw`\int_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy = \iint_D (2x+y-2y)\,dx\,dy = \iint_D (2x-y)\,dx\,dy` },
              { p: String.raw`$D$ est de type 1 : $0 \le x \le 1$ et $x^2 \le y \le 2-x$.` },
              { f: String.raw`\int_{x^2}^{2-x}(2x-y)\,dy = 2x\,(2-x-x^2) - \frac{(2-x)^2-x^4}{2} = -2+6x-\frac52x^2-2x^3+\frac{x^4}{2}` },
              { f: String.raw`\iint_D (2x-y)\,dx\,dy = -2+3-\frac56-\frac12+\frac{1}{10} = \frac{-60+90-25-15+3}{30} = -\frac{7}{30}` },
              { p: String.raw`On retrouve bien $-\frac{7}{30}$.` },
            ],
            crit: String.raw`Hypothèses et $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y} = 2x-y$ (0,5) ; bornes de $D$ et résultat $-\frac{7}{30}$ (0,5).`,
          },
          {
            q: String.raw`Le champ $F$ est-il conservatif (est-ce un champ de gradient) sur $\mathbb{R}^2$ ? Justifie. Donne ensuite, sans nouveau calcul d'intégrale, la circulation le long de $C$ du champ $G(x,y) = (y^2+2x,\ x^2+xy+3y^2)$.`,
            pts: 1,
            corr: [
              { p: String.raw`Si $F$ était un champ de gradient, sa circulation le long de toute courbe fermée serait nulle. Or $\int_C F\cdot ds = -\frac{7}{30} \neq 0$ : $F$ n'est pas conservatif.` },
              { p: String.raw`Autre argument : un champ de gradient de classe $C^1$ vérifie $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$. Ici $\frac{\partial Q}{\partial x} = 2x+y$ et $\frac{\partial P}{\partial y} = 2y$ ne sont pas égales partout.` },
              { p: String.raw`Pour $G$, on remarque que $G = F + (2x,\ 3y^2)$ et que $(2x,\ 3y^2) = \nabla h$ avec $h(x,y) = x^2+y^3$. La circulation d'un gradient le long d'une courbe fermée est nulle :` },
              { f: String.raw`\int_C G\cdot ds = \int_C F\cdot ds + \int_C \nabla h\cdot ds = -\frac{7}{30} + 0 = -\frac{7}{30}` },
              { p: String.raw`On peut aussi le voir avec Green-Riemann : $G$ et $F$ ont la même quantité $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y} = 2x-y$, donc la même intégrale double.` },
              { warn: String.raw`Une circulation nulle sur une seule courbe fermée ne prouverait rien. C'est dans l'autre sens que l'argument marche : une seule circulation non nulle suffit à dire que le champ n'est pas conservatif.` },
            ],
            crit: String.raw`$F$ non conservatif avec un argument valable (0,5) ; circulation de $G$ égale à $-\frac{7}{30}$ avec justification (0,5).`,
          },
          {
            q: String.raw`Calcule l'aire de $D$ à l'aide d'une intégrale curviligne le long de $C$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Green-Riemann avec $P = 0$ et $Q = x$ donne $\mathrm{Aire}(D) = \iint_D 1\,dx\,dy = \int_C x\,dy$. On réutilise les paramétrisations de la question 1.` },
              { f: String.raw`\int_{C_1} x\,dy = \int_0^1 t\times 2t\,dt = \frac23 \qquad \int_{C_2} x\,dy = \int_0^1 (1-t)\,dt = \frac12 \qquad \int_{C_3} x\,dy = 0` },
              { f: String.raw`\mathrm{Aire}(D) = \frac23+\frac12 = \frac76` },
              { p: String.raw`Contrôle par l'intégrale simple : $\int_0^1 (2-x-x^2)\,dx = 2-\frac12-\frac13 = \frac76$.` },
            ],
            crit: String.raw`Formule $\int_C x\,dy$ (ou $-\int_C y\,dx$, ou la demi-somme) (0,25) ; résultat $\frac76$ (0,25).`,
          },
        ],
      },
      // ===================================================================== chapitre 6
      {
        t: String.raw`Cône elliptique : Stokes, puis un flux en fermant la surface`,
        from: String.raw`dans l'esprit de la feuille « Préparation DS2 » (surface $S_1$) et du TD chapitre 6`,
        enonce: [
          { p: String.raw`Soit $S = \left\{(x,y,z)\in\mathbb{R}^3,\ \dfrac{x^2}{4}+\dfrac{y^2}{9} = z^2,\ 0 \le z \le 1\right\}$. C'est un cône elliptique de sommet $O$, ouvert vers le haut. $S$ est orientée par la normale extérieure : celle qui s'éloigne de l'axe $Oz$. Sa troisième composante est négative.` },
          { svg: FIG_CONE, cap: String.raw`Le cône $S$ avec sa normale extérieure $N$, et le disque elliptique $D_1$ qui le ferme.` },
          { p: String.raw`On note $C$ le bord de $S$, $D_1 = \left\{\dfrac{x^2}{4}+\dfrac{y^2}{9} \le 1,\ z = 1\right\}$ le disque elliptique qui ferme $S$, et $\Omega$ le cône plein limité par $S$ et $D_1$.` },
          { p: String.raw`On donne les champs $F(x,y,z) = (y^2-yz,\ xz,\ z^2)$ et $G(x,y,z) = (xz,\ yz,\ x^2+z^2)$.` },
        ],
        q: [
          {
            q: String.raw`Donne une paramétrisation $\Psi(r,\theta)$ de $S$ et son domaine. Calcule $T_r\wedge T_\theta$. Ce vecteur respecte-t-il l'orientation imposée ?`,
            pts: 1,
            corr: [
              { p: String.raw`À la hauteur $z = r$, la section de $S$ est l'ellipse $\frac{x^2}{4}+\frac{y^2}{9} = r^2$, de demi-axes $2r$ et $3r$. D'où :` },
              { f: String.raw`\Psi(r,\theta) = (2r\cos\theta,\ 3r\sin\theta,\ r), \qquad r\in[0,1],\ \theta\in[0,2\pi]` },
              { p: String.raw`Vérification : $\frac{4r^2\cos^2\theta}{4}+\frac{9r^2\sin^2\theta}{9} = r^2 = z^2$.` },
              { f: String.raw`T_r = (2\cos\theta,\ 3\sin\theta,\ 1) \qquad T_\theta = (-2r\sin\theta,\ 3r\cos\theta,\ 0)` },
              { f: String.raw`T_r\wedge T_\theta = \big(-3r\cos\theta,\ -2r\sin\theta,\ 6r\cos^2\theta+6r\sin^2\theta\big) = (-3r\cos\theta,\ -2r\sin\theta,\ 6r)` },
              { p: String.raw`Sa troisième composante $6r$ est positive : ce vecteur pointe vers le haut, vers l'axe. C'est l'opposé de l'orientation imposée. Pour tous les flux à travers $S$, on utilisera donc` },
              { f: String.raw`N = -\,T_r\wedge T_\theta = (3r\cos\theta,\ 2r\sin\theta,\ -6r)` },
            ],
            crit: String.raw`Paramétrisation et domaine (0,5) ; produit vectoriel (0,25) ; conclusion « sens opposé, on prend l'opposé » (0,25).`,
          },
          {
            q: String.raw`Calcule $\mathrm{rot}\,F$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Avec $F = (P,Q,R) = (y^2-yz,\ xz,\ z^2)$ :` },
              { f: String.raw`\mathrm{rot}\,F = \left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right) = \big(0-x,\ -y-0,\ z-(2y-z)\big)` },
              { f: String.raw`\mathrm{rot}\,F = (-x,\ -y,\ 2z-2y)` },
            ],
            crit: String.raw`Les trois composantes justes (0,5) ; une composante fausse : 0,25.`,
          },
          {
            q: String.raw`Calcule directement le flux $\displaystyle\iint_S \mathrm{rot}\,F\cdot dS$ ($S$ orientée par la normale extérieure).`,
            pts: 1,
            corr: [
              { p: String.raw`On remplace $(x,y,z)$ par $\Psi(r,\theta)$ dans $\mathrm{rot}\,F$ et on fait le produit scalaire avec $N$.` },
              { f: String.raw`\mathrm{rot}\,F\big(\Psi(r,\theta)\big) = (-2r\cos\theta,\ -3r\sin\theta,\ 2r-6r\sin\theta)` },
              { f: String.raw`\mathrm{rot}\,F\cdot N = -6r^2\cos^2\theta - 6r^2\sin^2\theta - 12r^2 + 36r^2\sin\theta = -18r^2 + 36r^2\sin\theta` },
              { p: String.raw`Le terme en $\sin\theta$ a une intégrale nulle sur $[0,2\pi]$.` },
              { f: String.raw`\iint_S \mathrm{rot}\,F\cdot dS = \int_0^1\int_0^{2\pi}\big(-18r^2+36r^2\sin\theta\big)\,d\theta\,dr = -18\times\frac13\times 2\pi = -12\pi` },
              { warn: String.raw`Pas de jacobien en plus : le vecteur $T_r\wedge T_\theta$ contient déjà le facteur d'aire. Et si tu oublies de changer son signe, tu trouves $+12\pi$.` },
            ],
            crit: String.raw`Intégrande $-18r^2+36r^2\sin\theta$ (0,5) ; résultat $-12\pi$ avec le bon signe (0,5).`,
          },
          {
            q: String.raw`Décris le bord $C$ de $S$ et précise son sens de parcours pour qu'il soit compatible avec la normale extérieure. Paramètre $C$ dans ce sens, calcule $\displaystyle\int_C F\cdot ds$ et conclus.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Le bord de $S$ est sa section à la hauteur $z = 1$ : l'ellipse $\frac{x^2}{4}+\frac{y^2}{9} = 1$ du plan $z = 1$. Le sommet $O$ n'est pas un bord.` },
              { p: String.raw`Orientation : la normale a une troisième composante négative. Par la règle du tire-bouchon, un tire-bouchon qui avance vers le bas tourne dans le sens horaire quand on le regarde du dessus. $C$ doit donc être parcourue dans le sens horaire vu du dessus.` },
              { f: String.raw`c(t) = (2\cos t,\ -3\sin t,\ 1), \qquad t\in[0,2\pi]`, n: String.raw`Le signe moins sur $y$ donne le sens horaire : on part de $(2,0,1)$ vers $(0,-3,1)$.` },
              { f: String.raw`c'(t) = (-2\sin t,\ -3\cos t,\ 0) \qquad F\big(c(t)\big) = (9\sin^2 t+3\sin t,\ 2\cos t,\ 1)` },
              { f: String.raw`F\big(c(t)\big)\cdot c'(t) = -18\sin^3 t - 6\sin^2 t - 6\cos^2 t = -18\sin^3 t - 6` },
              { p: String.raw`$\int_0^{2\pi}\sin^3 t\,dt = 0$ : la fonction est impaire et $2\pi$-périodique (ou bien $\sin^3 t = \sin t\,(1-\cos^2 t)$, de primitive $-\cos t+\frac{\cos^3 t}{3}$, qui reprend la même valeur en $0$ et en $2\pi$).` },
              { f: String.raw`\int_C F\cdot ds = \int_0^{2\pi}(-18\sin^3 t-6)\,dt = -12\pi` },
              { p: String.raw`On a bien $\int_C F\cdot ds = \iint_S \mathrm{rot}\,F\cdot dS = -12\pi$ : le théorème de Stokes est vérifié.` },
              { warn: String.raw`Si tu parcours l'ellipse dans le sens direct, avec $c(t) = (2\cos t,\ 3\sin t,\ 1)$, tu trouves $+12\pi$ : c'est la circulation associée à la normale vers le haut. Le signe de Stokes se joue entièrement sur cette cohérence.` },
            ],
            crit: String.raw`Bord identifié et sens horaire justifié (0,5) ; paramétrisation dans ce sens et produit scalaire (0,5) ; résultat $-12\pi$ et conclusion (0,5).`,
          },
          {
            q: String.raw`Calcule $\mathrm{div}\,G$, puis $\displaystyle\iiint_\Omega \mathrm{div}\,G\,dx\,dy\,dz$. Tu pourras poser $x = 2\rho\cos\theta$, $y = 3\rho\sin\theta$ et garder $z$.`,
            pts: 1,
            corr: [
              { f: String.raw`\mathrm{div}\,G = \frac{\partial (xz)}{\partial x}+\frac{\partial (yz)}{\partial y}+\frac{\partial (x^2+z^2)}{\partial z} = z+z+2z = 4z` },
              { p: String.raw`Le cône plein est $\Omega = \left\{\frac{x^2}{4}+\frac{y^2}{9} \le z^2,\ 0 \le z \le 1\right\}$. Avec $x = 2\rho\cos\theta$, $y = 3\rho\sin\theta$, on a $\frac{x^2}{4}+\frac{y^2}{9} = \rho^2$ : la condition devient $0 \le \rho \le z$. Le jacobien vaut $2\times 3\times\rho = 6\rho$.` },
              { f: String.raw`\iiint_\Omega 4z\,dx\,dy\,dz = \int_0^1\int_0^{2\pi}\int_0^{z} 4z\times 6\rho\,d\rho\,d\theta\,dz = \int_0^1 4z\times 6\times\frac{z^2}{2}\times 2\pi\,dz` },
              { f: String.raw`\iiint_\Omega \mathrm{div}\,G\,dx\,dy\,dz = 24\pi\int_0^1 z^3\,dz = 6\pi` },
              { p: String.raw`Autre lecture : à la hauteur $z$, la tranche de $\Omega$ est une ellipse pleine d'aire $\pi\times 2z\times 3z = 6\pi z^2$, donc l'intégrale vaut $\int_0^1 4z\times 6\pi z^2\,dz = 6\pi$.` },
              { warn: String.raw`Ici $\rho$ ne va pas jusqu'à $1$ mais jusqu'à $z$ : le cône se rétrécit vers le bas. Avec $0 \le \rho \le 1$, tu intègres sur un cylindre elliptique.` },
            ],
            crit: String.raw`Divergence $4z$ (0,25) ; bornes $0 \le \rho \le z$ et jacobien $6\rho$ (0,5) ; résultat $6\pi$ (0,25).`,
          },
          {
            q: String.raw`Déduis-en le flux $\displaystyle\iint_S G\cdot dS$ ($S$ orientée par la normale extérieure) en fermant la surface avec $D_1$.`,
            pts: 1,
            corr: [
              { p: String.raw`Le bord de $\Omega$ est la surface fermée $S\cup D_1$. La normale extérieure à $S$ sort bien de $\Omega$. Sur $D_1$, la normale sortante est $(0,0,1)$. Le théorème de Green-Ostrogradsky donne :` },
              { f: String.raw`\iint_S G\cdot dS + \iint_{D_1} G\cdot dS = \iiint_\Omega \mathrm{div}\,G\,dx\,dy\,dz = 6\pi` },
              { p: String.raw`Flux à travers $D_1$ : sur ce disque, $z = 1$ et $G\cdot(0,0,1) = x^2+z^2 = x^2+1$. On paramètre $D_1$ par $x = 2\rho\cos\theta$, $y = 3\rho\sin\theta$, $\rho\in[0,1]$, d'élément d'aire $6\rho\,d\rho\,d\theta$.` },
              { f: String.raw`\iint_{D_1} G\cdot dS = \int_0^{2\pi}\int_0^1 \big(1+4\rho^2\cos^2\theta\big)\,6\rho\,d\rho\,d\theta = 6\pi + 24\times\frac14\times\pi = 12\pi` },
              { p: String.raw`On a utilisé $\mathrm{Aire}(D_1) = \pi\times 2\times 3 = 6\pi$ et $\int_0^{2\pi}\cos^2\theta\,d\theta = \pi$.` },
              { f: String.raw`\iint_S G\cdot dS = 6\pi - 12\pi = -6\pi` },
              { p: String.raw`Contrôle par le calcul direct : $G(\Psi)\cdot N = 6r^3\cos^2\theta+6r^3\sin^2\theta-6r\,(4r^2\cos^2\theta+r^2) = -24r^3\cos^2\theta$, d'intégrale $-24\times\frac14\times\pi = -6\pi$.` },
              { warn: String.raw`Green-Ostrogradsky ne s'applique qu'à une surface fermée. $S$ seule est ouverte : écrire $\iint_S G\cdot dS = 6\pi$ est l'erreur classique. Il faut retirer le flux à travers le couvercle.` },
            ],
            crit: String.raw`Green-Ostrogradsky écrit sur $S\cup D_1$ avec les normales sortantes (0,25) ; flux à travers $D_1$ égal à $12\pi$ (0,5) ; résultat $-6\pi$ (0,25).`,
          },
        ],
      },
      // ===================================================================== chapitre 7
      {
        t: String.raw`Extrema globaux sur un disque, avec un point où $\Delta = 0$`,
        from: String.raw`dans l'esprit du TD chapitre 7 (extrema sur un compact, multiplicateurs de Lagrange)`,
        enonce: [
          { p: String.raw`Soit $f(x,y) = x^2y + y^2 + y^3$ et $K = \{(x,y)\in\mathbb{R}^2,\ x^2+y^2 \le 1\}$ le disque fermé de centre $O$ et de rayon $1$.` },
        ],
        q: [
          {
            q: String.raw`Justifie que $f$ admet un maximum global et un minimum global sur $K$. Détermine les points critiques de $f$ et vérifie qu'ils sont à l'intérieur de $K$.`,
            pts: 1,
            corr: [
              { p: String.raw`$K$ est fermé et borné : c'est un compact. $f$ est un polynôme, donc continue sur $K$. Une fonction continue sur un compact est bornée et atteint ses bornes : $f$ a un maximum global et un minimum global sur $K$.` },
              { f: String.raw`\frac{\partial f}{\partial x} = 2xy \qquad \frac{\partial f}{\partial y} = x^2+2y+3y^2` },
              { p: String.raw`$2xy = 0$ donne $x = 0$ ou $y = 0$.` },
              { list: [
                String.raw`Si $x = 0$ : la seconde équation devient $y\,(2+3y) = 0$, donc $y = 0$ ou $y = -\frac23$.`,
                String.raw`Si $y = 0$ : la seconde équation devient $x^2 = 0$, donc $x = 0$.`,
              ] },
              { f: String.raw`\text{Deux points critiques : } O(0,0) \quad\text{et}\quad A\left(0,\ -\frac23\right)` },
              { p: String.raw`Les deux vérifient $x^2+y^2 \lt 1$ : ils sont à l'intérieur de $K$.` },
            ],
            crit: String.raw`Existence : continuité sur un compact (0,25) ; dérivées partielles (0,25) ; les deux points critiques, dans $K$ (0,5).`,
          },
          {
            q: String.raw`Calcule $r$, $s$, $t$ et $\Delta = rt - s^2$ en chaque point critique. Que peux-tu conclure ?`,
            pts: 1,
            corr: [
              { f: String.raw`r = \frac{\partial^2 f}{\partial x^2} = 2y \qquad s = \frac{\partial^2 f}{\partial x\,\partial y} = 2x \qquad t = \frac{\partial^2 f}{\partial y^2} = 2+6y` },
              { p: String.raw`En $A\left(0,-\frac23\right)$ : $r = -\frac43$, $s = 0$, $t = -2$, donc $\Delta = \frac83 \gt 0$ avec $r \lt 0$. $f$ admet un maximum local en $A$, de valeur` },
              { f: String.raw`f\left(0,-\frac23\right) = \frac49-\frac{8}{27} = \frac{4}{27}` },
              { p: String.raw`En $O(0,0)$ : $r = 0$, $s = 0$, $t = 2$, donc $\Delta = 0$. Le théorème ne permet pas de conclure : il faut étudier le signe de $f(x,y)-f(0,0)$ à la main.` },
            ],
            crit: String.raw`Dérivées secondes (0,25) ; maximum local en $A$ et valeur $\frac{4}{27}$ (0,5) ; $\Delta = 0$ en $O$, pas de conclusion (0,25).`,
          },
          {
            q: String.raw`Détermine la nature du point critique $O(0,0)$. Tu pourras comparer les signes de $f(0,y)$ et de $f(x,-x^2)$.`,
            pts: 1,
            corr: [
              { p: String.raw`On a $f(0,0) = 0$ : il faut donc étudier le signe de $f$ près de $O$. On factorise : $f(x,y) = y\,(x^2+y+y^2)$.` },
              { p: String.raw`Sur l'axe $Oy$ : $f(0,y) = y^2\,(1+y)$, strictement positif pour $y \neq 0$ et $y \gt -1$. Aussi près de $O$ qu'on veut, $f$ prend des valeurs strictement positives.` },
              { p: String.raw`Sur la parabole $y = -x^2$ :` },
              { f: String.raw`f(x,-x^2) = -x^2\,(x^2-x^2+x^4) = -x^6 \lt 0 \quad\text{pour } x \neq 0` },
              { p: String.raw`Aussi près de $O$ qu'on veut, $f$ prend aussi des valeurs strictement négatives. Donc $f(x,y)-f(0,0)$ change de signe dans tout voisinage de $O$ : $O$ n'est ni un maximum local ni un minimum local. C'est un point col.` },
              { warn: String.raw`Tester seulement des droites ne suffit pas. Sur une droite $y = mx$ avec $m \neq 0$, $f(x,mx) = x^2\,(m^2+mx+m^3x)$ est positif près de $0$, et sur $y = 0$, $f$ est nulle : on croirait à un minimum. C'est le long d'une parabole que $f$ devient négative.` },
            ],
            crit: String.raw`Signe de $f(0,y)$ (0,25) ; $f(x,-x^2) = -x^6$ (0,25) ; conclusion argumentée : changement de signe dans tout voisinage, donc point col (0,5).`,
          },
          {
            q: String.raw`Étudie $f$ sur le bord de $K$, le cercle $x^2+y^2 = 1$, par la méthode des multiplicateurs de Lagrange. Donne enfin le maximum global et le minimum global de $f$ sur $K$, et les points où ils sont atteints.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La contrainte est $g(x,y) = x^2+y^2-1 = 0$, avec $\nabla g = (2x,\ 2y)$, qui ne s'annule pas sur le cercle. Les extrema de $f$ sur le cercle vérifient $\nabla f = \lambda\,\nabla g$ :` },
              { f: String.raw`\begin{cases} 2xy = 2\lambda x \\ x^2+2y+3y^2 = 2\lambda y \\ x^2+y^2 = 1 \end{cases}` },
              { p: String.raw`La première équation s'écrit $x\,(y-\lambda) = 0$ : deux cas.` },
              { list: [
                String.raw`Cas $x = 0$ : la contrainte donne $y = 1$ ou $y = -1$. La deuxième équation fournit alors $\lambda$ ($\frac52$ et $-\frac12$) : les points $(0,1)$ et $(0,-1)$ sont candidats.`,
                String.raw`Cas $\lambda = y$ : la deuxième équation devient $x^2+2y+3y^2 = 2y^2$, soit $x^2+y^2+2y = 0$. Avec $x^2+y^2 = 1$, il reste $1+2y = 0$, donc $y = -\frac12$ et $x^2 = \frac34$ : les points $\left(\pm\frac{\sqrt 3}{2},\ -\frac12\right)$ sont candidats.`,
              ] },
              { f: String.raw`f(0,1) = 2 \qquad f(0,-1) = 1-1 = 0 \qquad f\left(\pm\frac{\sqrt 3}{2},-\frac12\right) = -\frac38+\frac14-\frac18 = -\frac14` },
              { p: String.raw`Contrôle : sur le cercle, $x^2 = 1-y^2$ donc $f = y\,(1-y^2)+y^2+y^3 = y+y^2$ avec $y\in[-1,1]$. Cette fonction est minimale en $y = -\frac12$ (valeur $-\frac14$) et maximale en $y = 1$ (valeur $2$).` },
              { p: String.raw`Bilan : les extrema globaux sont à chercher parmi les points critiques intérieurs et les candidats du bord. On compare toutes les valeurs : $0$ en $O$, $\frac{4}{27}$ en $A$, puis $2$, $0$ et $-\frac14$ sur le bord.` },
              { f: String.raw`\max_K f = 2 \ \text{ atteint en } (0,1) \qquad \min_K f = -\frac14 \ \text{ atteint en } \left(\pm\frac{\sqrt 3}{2},\ -\frac12\right)` },
              { svg: FIG_K, cap: String.raw`Les candidats et la valeur de $f$ en chacun : $0$ au point col $O$, $\frac{4}{27}$ au maximum local $A$. Les deux extrema globaux sont sur le bord.` },
              { warn: String.raw`Ne simplifie pas la première équation par $x$ : tu perdrais le cas $x = 0$, donc le maximum global. Et le maximum local $\frac{4}{27}$ trouvé à l'intérieur n'est pas le maximum global : il faut toujours comparer avec le bord.` },
            ],
            crit: String.raw`Système de Lagrange posé (0,25) ; les deux cas traités, quatre candidats (0,5) ; valeurs sur le bord (0,25) ; maximum $2$ et minimum $-\frac14$ avec les points (0,5).`,
          },
        ],
      },
    ],
  },
};
})();
// </partiels>

export default { ...base, ...P1, ...P2 };

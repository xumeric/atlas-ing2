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
    duree: 90,
    title: String.raw`Premier partiel blanc : secteur de couronne et paraboloïde, circulation et Green-Riemann, cône fermé, extrema libres et liés`,
    intro: String.raw`Sujet au niveau de la feuille « Préparation DS2 », à faire en conditions réelles : 1 h 30, sans calculatrice, sans document. Il balaie les chapitres 4 à 7, un exercice par chapitre : intégrales double et triple (polaires, cylindriques), intégrales curvilignes (calcul direct, potentiel, Green-Riemann), flux (Green-Ostrogradsky et calcul direct sur une surface paramétrée), puis optimisation (points critiques, théorème de Monge, multiplicateurs de Lagrange). Les quatre exercices sont indépendants et tous les résultats sont exacts.`,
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
          { p: String.raw`Partie B (questions 3 et 4). On considère le solide homogène, de densité $1$, situé sous le paraboloïde $z = 4 - x^2 - y^2$ et au-dessus du plan $z = 0$ :` },
          { f: String.raw`E = \{(x,y,z)\in\mathbb{R}^3,\ 0 \le z \le 4 - x^2 - y^2\}` },
        ],
        q: [
          {
            q: String.raw`Partie A. Décris $D$ en coordonnées polaires, puis calcule son aire par une intégrale double.`,
            pts: 1.5,
            corr: [
              { p: String.raw`On pose $x = r\cos\theta$, $y = r\sin\theta$. La condition $1 \le x^2+y^2 \le 4$ devient $1 \le r \le 2$. La condition $0 \le y \le x$ impose $x \ge 0$ : on est entre le demi-axe des $x$ positifs ($\theta = 0$) et la demi-droite $y = x$ ($\theta = \frac{\pi}{4}$).` },
              { f: String.raw`D \ \longleftrightarrow\ \Delta = \left\{(r,\theta),\ 1 \le r \le 2,\ 0 \le \theta \le \frac{\pi}{4}\right\}` },
              { p: String.raw`Avec le jacobien $r$ :` },
              { f: String.raw`\text{Aire}(D) = \iint_D dx\,dy = \int_0^{\pi/4}\!\!\int_1^2 r\,dr\,d\theta = \frac{\pi}{4}\left[\frac{r^2}{2}\right]_1^2 = \frac{\pi}{4}\times\frac{3}{2} = \frac{3\pi}{8}` },
              { p: String.raw`Contrôle : la couronne entière a pour aire $4\pi - \pi = 3\pi$, et $D$ en représente un huitième.` },
              { warn: String.raw`Le jacobien : $dx\,dy = r\,dr\,d\theta$. Sans le $r$ tu trouves $\frac{\pi}{4}$, qui est faux.` },
            ],
            crit: String.raw`Bornes $1 \le r \le 2$ et $0 \le \theta \le \frac{\pi}{4}$ (0,5) ; intégrale double posée avec le jacobien $r$ (0,5) ; aire $\frac{3\pi}{8}$ (0,5).`,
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
            pts: 1.5,
            corr: [
              { f: String.raw`\iiint_E z\,dx\,dy\,dz = \int_0^{2\pi}\!\!\int_0^2 r\left[\frac{z^2}{2}\right]_0^{4-r^2} dr\,d\theta = \pi\int_0^2 r\,(4-r^2)^2\,dr` },
              { p: String.raw`On reconnaît une forme $u'u^2$ avec $u = 4 - r^2$ et $u' = -2r$ :` },
              { f: String.raw`\pi\int_0^2 r\,(4-r^2)^2\,dr = \pi\left[-\frac{(4-r^2)^3}{6}\right]_0^2 = \pi\times\frac{64}{6} = \frac{32\pi}{3}` },
              { p: String.raw`Le solide est homogène, sa masse est égale à son volume $8\pi$. Il est invariant par rotation autour de l'axe $(Oz)$ : le centre de masse est sur cet axe, donc $\bar x = \bar y = 0$.` },
              { f: String.raw`\bar z = \frac{1}{V}\iiint_E z\,dx\,dy\,dz = \frac{32\pi}{3}\times\frac{1}{8\pi} = \frac{4}{3} \qquad\Longrightarrow\qquad G\left(0,\ 0,\ \frac{4}{3}\right)`, n: String.raw`Le centre de masse est au tiers de la hauteur : le solide est plus large en bas.` },
            ],
            crit: String.raw`Intégrale en $z$ puis $\pi\int_0^2 r(4-r^2)^2\,dr$ (0,5) ; valeur $\frac{32\pi}{3}$ (0,5) ; $\bar x = \bar y = 0$ par symétrie (0,25) ; $\bar z = \frac43$ (0,25).`,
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
            pts: 1.5,
            corr: [
              { p: String.raw`Segment de $A$ vers $B$ : $c_2(t) = A + t\,\overrightarrow{AB}$ avec $\overrightarrow{AB} = (-2,2)$.` },
              { f: String.raw`c_2(t) = (2 - 2t,\ 2t), \quad t\in[0,1], \qquad c_2'(t) = (-2,\ 2)` },
              { p: String.raw`On remplace $x = 2-2t$ et $y = 2t$ dans $P$ et $Q$ :` },
              { f: String.raw`P = 4t^2 + 2(2-2t) - 2t = 4t^2 - 6t + 4 \qquad Q = 2(2-2t)(2t) + (2-2t) - 1 = -8t^2 + 6t + 1` },
              { f: String.raw`F\big(c_2(t)\big)\cdot c_2'(t) = -2P + 2Q = -24t^2 + 24t - 6` },
              { f: String.raw`\int_{C_2} F\cdot ds = \int_0^1 (-24t^2 + 24t - 6)\,dt = -8 + 12 - 6 = -2` },
            ],
            crit: String.raw`Paramétrisation orientée de $A$ vers $B$ et $c_2'(t)$ (0,5) ; intégrande $-24t^2+24t-6$ (0,5) ; résultat $-2$ (0,5).`,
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
              { p: String.raw`Les deux chemins $C_1$ et $C_2$ ont les mêmes extrémités mais donnent $2\pi - 6$ et $-2$ : la circulation de $F$ dépend du chemin, donc $F$ n'est pas un champ de gradient. On le voit aussi sur les dérivées croisées : $\frac{\partial P}{\partial y} = 2y - 1$ et $\frac{\partial Q}{\partial x} = 2y + 1$ sont différentes.` },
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
            q: String.raw`Calcule directement le flux sortant $\iint_{S_1} F\cdot dS$, puis vérifie la cohérence avec les résultats des questions 1 et 2.`,
            pts: 2,
            corr: [
              { p: String.raw`On utilise le vecteur sortant $T_\theta\wedge T_r = (r\cos\theta,\ r\sin\theta,\ -r)$. Sur la surface, $F\big(\Psi(r,\theta)\big) = (r\cos\theta,\ r\sin\theta,\ r^2)$.` },
              { f: String.raw`F\big(\Psi(r,\theta)\big)\cdot\big(T_\theta\wedge T_r\big) = r^2\cos^2\theta + r^2\sin^2\theta - r^3 = r^2 - r^3` },
              { f: String.raw`\iint_{S_1} F\cdot dS = \int_0^{2\pi}\!\!\int_0^2 (r^2 - r^3)\,dr\,d\theta = 2\pi\left[\frac{r^3}{3} - \frac{r^4}{4}\right]_0^2 = 2\pi\left(\frac{8}{3} - 4\right) = -\frac{8\pi}{3}` },
              { warn: String.raw`N'ajoute pas de jacobien $r$ : le vecteur $T_\theta\wedge T_r$ contient déjà le facteur d'aire. Et ne garde pas $T_r\wedge T_\theta$ tel quel, il est rentrant : tu trouverais $+\frac{8\pi}{3}$.` },
              { p: String.raw`Cohérence : le flux sortant à travers la surface fermée est la somme des flux sortants à travers ses deux morceaux.` },
              { f: String.raw`\iint_{S_1} F\cdot dS + \iint_{S_2} F\cdot dS = -\frac{8\pi}{3} + 16\pi = \frac{40\pi}{3}`, n: String.raw`C'est bien la valeur donnée par Green-Ostrogradsky à la question 1.` },
            ],
            crit: String.raw`Vecteur sortant utilisé (0,5) ; produit scalaire $r^2 - r^3$ sans jacobien en plus (0,5) ; résultat $-\frac{8\pi}{3}$ (0,5) ; somme $-\frac{8\pi}{3} + 16\pi = \frac{40\pi}{3}$ comparée à la question 1 (0,5). Avec $+\frac{8\pi}{3}$ par oubli de l'orientation : 1 point sur les 1,5 du calcul.`,
          },
        ],
      },
      // ------------------------------------------------------------------ Exercice 4
      {
        t: String.raw`Points critiques, puis extrema sur un cercle`,
        from: String.raw`dans l'esprit du TD du chapitre 7 (théorème de Monge, méthode de Lagrange)`,
        enonce: [
          { p: String.raw`Partie A (questions 1 et 2). On considère la fonction définie sur $\mathbb{R}^2$ par` },
          { f: String.raw`f(x,y) = xy\,(3 - x - y) = 3xy - x^2y - xy^2` },
          { p: String.raw`Partie B (question 3). On cherche les extrema de $h(x,y) = x^2y$ sous la contrainte $x^2 + y^2 = 3$.` },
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
            pts: 1.5,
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
            crit: String.raw`Dérivées secondes $r$, $s$, $t$ (0,5) ; trois points cols avec $\Delta = -9$ (0,5) ; maximum local en $(1,1)$ avec $\Delta = 3$, $r \lt 0$ et $f(1,1) = 1$ (0,5).`,
          },
          {
            q: String.raw`Partie B. Justifie que $h$ admet un maximum et un minimum sur le cercle $x^2+y^2 = 3$. Écris le Lagrangien avec la convention du cours et le système vérifié par ses points critiques. Résous ce système, donne tous les points candidats, puis conclus : valeurs du maximum et du minimum de $h$ sur le cercle et points où ils sont atteints.`,
            pts: 2,
            corr: [
              { p: String.raw`Le cercle est une partie fermée et bornée de $\mathbb{R}^2$, donc compacte, et $h$ est continue : $h$ y est bornée et atteint ses bornes.` },
              { p: String.raw`On écrit la contrainte sous la forme $g(x,y) = x^2 + y^2 - 3 = 0$.` },
              { f: String.raw`L(x,y,\lambda) = x^2y - \lambda\,(x^2 + y^2 - 3)` },
              { f: String.raw`\frac{\partial L}{\partial x} = 2xy - 2\lambda x = 0 \qquad \frac{\partial L}{\partial y} = x^2 - 2\lambda y = 0 \qquad x^2 + y^2 = 3` },
              { p: String.raw`Remarque : $\nabla g = (2x, 2y)$ ne s'annule qu'en $(0,0)$, qui n'est pas sur le cercle. La méthode de Lagrange s'applique donc en tout point de la contrainte.` },
              { p: String.raw`La première équation se factorise : $2x\,(y - \lambda) = 0$. Donc $x = 0$ ou $\lambda = y$.` },
              { list: [
                String.raw`Si $x = 0$ : la contrainte donne $y^2 = 3$, soit $y = \sqrt3$ ou $y = -\sqrt3$. La deuxième équation donne $\lambda y = 0$, donc $\lambda = 0$. Points $(0,\sqrt3)$ et $(0,-\sqrt3)$.`,
                String.raw`Si $\lambda = y$ : la deuxième équation donne $x^2 = 2y^2$. La contrainte devient $3y^2 = 3$, donc $y = 1$ ou $y = -1$, et $x^2 = 2$. Points $(\sqrt2,1)$, $(-\sqrt2,1)$, $(\sqrt2,-1)$ et $(-\sqrt2,-1)$.`,
              ] },
              { p: String.raw`On compare les valeurs de $h = x^2y$ aux six points candidats :` },
              { f: String.raw`h(0,\pm\sqrt3) = 0 \qquad h(\pm\sqrt2,\,1) = 2 \qquad h(\pm\sqrt2,\,-1) = -2` },
              { p: String.raw`Le maximum et le minimum existent (compacité du cercle) et sont atteints en des points candidats. Donc :` },
              { f: String.raw`\max h = 2 \ \text{ en } (\sqrt2,1) \text{ et } (-\sqrt2,1) \qquad\qquad \min h = -2 \ \text{ en } (\sqrt2,-1) \text{ et } (-\sqrt2,-1)` },
              { p: String.raw`Les points $(0,\pm\sqrt3)$ sont des candidats qui ne donnent ni le maximum ni le minimum : la condition de Lagrange est nécessaire, pas suffisante.` },
              { warn: String.raw`Ne divise pas la première équation par $x$ : tu perdrais le cas $x = 0$. Ici il ne change pas la conclusion, mais il fait partie de la réponse à « tous les points candidats ».` },
            ],
            crit: String.raw`Compacité du cercle et continuité de $h$ (0,25) ; Lagrangien et les trois équations, contrainte comprise (0,25) ; factorisation $x = 0$ ou $\lambda = y$ (0,25) ; les deux points avec $x = 0$ (0,25) ; les quatre points avec $x^2 = 2$ et $y = \pm 1$ (0,5) ; valeurs $0$, $2$, $-2$ et conclusion avec les points (0,5).`,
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
    intro: String.raw`Conditions du partiel : 1 h 30, sans calculatrice, sans document. Le sujet balaie les chapitres 4 à 7 : inversion de l'ordre d'intégration et coordonnées sphériques, circulation sur une courbe fermée faite de trois arcs, théorème de Stokes et flux à travers une surface ouverte, extrema globaux sur un compact. Il est un cran au-dessus de la feuille de préparation : garde-le pour te tester en dernier. Tous les résultats sont exacts.`,
    calc: false,
    duree: 90,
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
            pts: 1.5,
            corr: [
              { p: String.raw`La condition $x^2+y^2+z^2 \le 4$ donne $0 \le r \le 2$. Pour le cône, $\sqrt{x^2+y^2} = r\sin\varphi$ et $z = r\cos\varphi$ :` },
              { f: String.raw`z \ge \sqrt{\frac{x^2+y^2}{3}} \iff r\cos\varphi \ge \frac{r\sin\varphi}{\sqrt 3} \iff \tan\varphi \le \sqrt 3 \iff 0 \le \varphi \le \frac{\pi}{3}` },
              { p: String.raw`Aucune condition sur $\theta$ : le solide est de révolution autour de $Oz$.` },
              { f: String.raw`\Omega : \quad 0 \le r \le 2, \qquad 0 \le \theta \le 2\pi, \qquad 0 \le \varphi \le \frac{\pi}{3}` },
              { p: String.raw`Le jacobien vaut $r^2\sin\varphi$ et les bornes sont indépendantes : l'intégrale est un produit de trois intégrales simples.` },
              { f: String.raw`\mathrm{Vol}(\Omega) = \int_0^2 r^2\,dr\int_0^{2\pi}d\theta\int_0^{\pi/3}\sin\varphi\,d\varphi = \frac{8}{3}\times 2\pi\times\left(1-\frac12\right) = \frac{8\pi}{3}` },
              { warn: String.raw`$\varphi$ est l'angle avec l'axe $Oz$, pas avec le plan horizontal. Sur la coupe, le point $(\sqrt 3, 0, 1)$ du bord donne $\tan\varphi = \frac{\sqrt 3}{1}$, donc $\varphi = \frac{\pi}{3}$ et non $\frac{\pi}{6}$.` },
            ],
            crit: String.raw`Bornes, dont $\varphi \le \frac{\pi}{3}$ justifié (0,75) ; jacobien $r^2\sin\varphi$ (0,25) ; volume $\frac{8\pi}{3}$ (0,5).`,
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
            q: String.raw`Paramètre chacun des trois arcs dans le sens de parcours imposé, puis calcule directement la circulation $\displaystyle\int_C F\cdot ds = \int_C y^2\,dx + (x^2+xy)\,dy$, arc par arc.`,
            pts: 2,
            corr: [
              { p: String.raw`Une paramétrisation par arc, dans le sens imposé :` },
              { list: [
                String.raw`$C_1$ : $c_1(t) = (t,\ t^2)$, $t\in[0,1]$, de $O$ à $A$.`,
                String.raw`$C_2$ : $c_2(t) = A + t\,\overrightarrow{AB} = (1-t,\ 1+t)$, $t\in[0,1]$.`,
                String.raw`$C_3$ : $c_3(t) = (0,\ 2-t)$, $t\in[0,2]$, de $B$ à $O$.`,
              ] },
              { p: String.raw`Sur $C_1$ : $x = t$, $y = t^2$, $dx = dt$, $dy = 2t\,dt$.` },
              { f: String.raw`\int_{C_1} F\cdot ds = \int_0^1\Big(t^4 + (t^2+t^3)\,2t\Big)dt = \int_0^1 (3t^4+2t^3)\,dt = \frac35+\frac12 = \frac{11}{10}` },
              { p: String.raw`Sur $C_2$ : $x = 1-t$, $y = 1+t$, $dx = -dt$, $dy = dt$.` },
              { f: String.raw`\int_{C_2} F\cdot ds = \int_0^1\Big(-(1+t)^2 + (1-t)^2 + (1-t)(1+t)\Big)dt = \int_0^1 (1-4t-t^2)\,dt = 1-2-\frac13 = -\frac43` },
              { p: String.raw`Sur $C_3$ : $x = 0$ donc $dx = 0$ et $Q(0,y) = 0$. Les deux termes sont nuls.` },
              { f: String.raw`\int_{C_3} F\cdot ds = 0` },
              { f: String.raw`\int_C F\cdot ds = \frac{11}{10} - \frac43 + 0 = \frac{33-40}{30} = -\frac{7}{30}` },
            ],
            crit: String.raw`Trois paramétrisations dans le bon sens (0,5) ; $C_1$ : $\frac{11}{10}$ (0,5) ; $C_2$ : $-\frac43$ (0,5) ; $C_3$ nul et total $-\frac{7}{30}$ (0,5).`,
          },
          {
            q: String.raw`Retrouve ce résultat avec le théorème de Green-Riemann. Vérifie d'abord ses hypothèses.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$C$ est une courbe fermée simple, parcourue dans le sens direct, qui borde le domaine $D$. $P$ et $Q$ sont des polynômes, donc de classe $C^1$ sur $D$. Le théorème s'applique :` },
              { f: String.raw`\int_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy = \iint_D (2x+y-2y)\,dx\,dy = \iint_D (2x-y)\,dx\,dy` },
              { p: String.raw`$D$ est de type 1 : $0 \le x \le 1$ et $x^2 \le y \le 2-x$.` },
              { f: String.raw`\int_{x^2}^{2-x}(2x-y)\,dy = 2x\,(2-x-x^2) - \frac{(2-x)^2-x^4}{2} = -2+6x-\frac52x^2-2x^3+\frac{x^4}{2}` },
              { f: String.raw`\iint_D (2x-y)\,dx\,dy = -2+3-\frac56-\frac12+\frac{1}{10} = \frac{-60+90-25-15+3}{30} = -\frac{7}{30}` },
              { p: String.raw`On retrouve bien $-\frac{7}{30}$.` },
            ],
            crit: String.raw`Hypothèses, dont le sens direct (0,25) ; $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y} = 2x-y$ (0,5) ; bornes de $D$ (0,25) ; résultat $-\frac{7}{30}$ (0,5).`,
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
            q: String.raw`Décris le bord $C$ de $S$ et précise son sens de parcours pour qu'il soit compatible avec la normale extérieure. Paramètre $C$ dans ce sens, calcule $\displaystyle\int_C F\cdot ds$, puis déduis-en $\displaystyle\iint_S \mathrm{rot}\,F\cdot dS$ ($S$ orientée par la normale extérieure) grâce au théorème de Stokes.`,
            pts: 2.5,
            corr: [
              { p: String.raw`Le bord de $S$ est sa section à la hauteur $z = 1$ : l'ellipse $\frac{x^2}{4}+\frac{y^2}{9} = 1$ du plan $z = 1$. Le sommet $O$ n'est pas un bord.` },
              { p: String.raw`Orientation : la normale a une troisième composante négative. Par la règle du tire-bouchon, un tire-bouchon qui avance vers le bas tourne dans le sens horaire quand on le regarde du dessus. $C$ doit donc être parcourue dans le sens horaire vu du dessus.` },
              { f: String.raw`c(t) = (2\cos t,\ -3\sin t,\ 1), \qquad t\in[0,2\pi]`, n: String.raw`Le signe moins sur $y$ donne le sens horaire : on part de $(2,0,1)$ vers $(0,-3,1)$.` },
              { f: String.raw`c'(t) = (-2\sin t,\ -3\cos t,\ 0) \qquad F\big(c(t)\big) = (9\sin^2 t+3\sin t,\ 2\cos t,\ 1)` },
              { f: String.raw`F\big(c(t)\big)\cdot c'(t) = -18\sin^3 t - 6\sin^2 t - 6\cos^2 t = -18\sin^3 t - 6` },
              { p: String.raw`$\int_0^{2\pi}\sin^3 t\,dt = 0$ : la fonction est impaire et $2\pi$-périodique (ou bien $\sin^3 t = \sin t\,(1-\cos^2 t)$, de primitive $-\cos t+\frac{\cos^3 t}{3}$, qui reprend la même valeur en $0$ et en $2\pi$).` },
              { f: String.raw`\int_C F\cdot ds = \int_0^{2\pi}(-18\sin^3 t-6)\,dt = -12\pi` },
              { p: String.raw`$C$ est le bord de $S$ et les orientations sont compatibles : le théorème de Stokes donne le flux du rotationnel sans calculer d'intégrale de surface.` },
              { f: String.raw`\iint_S \mathrm{rot}\,F\cdot dS = \int_C F\cdot ds = -12\pi` },
              { p: String.raw`Contrôle par le calcul direct : $\mathrm{rot}\,F = (-x,\ -y,\ 2z-2y)$ et, avec $N$ de la question 1, $\mathrm{rot}\,F\cdot N = -18r^2+36r^2\sin\theta$, d'intégrale $-18\times\frac13\times 2\pi = -12\pi$.` },
              { warn: String.raw`Si tu parcours l'ellipse dans le sens direct, avec $c(t) = (2\cos t,\ 3\sin t,\ 1)$, tu trouves $+12\pi$ : c'est la circulation associée à la normale vers le haut. Le signe de Stokes se joue entièrement sur cette cohérence.` },
            ],
            crit: String.raw`Bord identifié et sens horaire justifié (0,75) ; paramétrisation dans ce sens (0,5) ; produit scalaire $-18\sin^3 t-6$ (0,5) ; circulation $-12\pi$ (0,5) ; Stokes cité et flux du rotationnel (0,25).`,
          },
          {
            q: String.raw`Calcule $\mathrm{div}\,G$, puis $\displaystyle\iiint_\Omega \mathrm{div}\,G\,dx\,dy\,dz$. Tu pourras poser $x = 2\rho\cos\theta$, $y = 3\rho\sin\theta$ et garder $z$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\mathrm{div}\,G = \frac{\partial (xz)}{\partial x}+\frac{\partial (yz)}{\partial y}+\frac{\partial (x^2+z^2)}{\partial z} = z+z+2z = 4z` },
              { p: String.raw`Le cône plein est $\Omega = \left\{\frac{x^2}{4}+\frac{y^2}{9} \le z^2,\ 0 \le z \le 1\right\}$. Avec $x = 2\rho\cos\theta$, $y = 3\rho\sin\theta$, on a $\frac{x^2}{4}+\frac{y^2}{9} = \rho^2$ : la condition devient $0 \le \rho \le z$. Le jacobien vaut $2\times 3\times\rho = 6\rho$.` },
              { f: String.raw`\iiint_\Omega 4z\,dx\,dy\,dz = \int_0^1\int_0^{2\pi}\int_0^{z} 4z\times 6\rho\,d\rho\,d\theta\,dz = \int_0^1 4z\times 6\times\frac{z^2}{2}\times 2\pi\,dz` },
              { f: String.raw`\iiint_\Omega \mathrm{div}\,G\,dx\,dy\,dz = 24\pi\int_0^1 z^3\,dz = 6\pi` },
              { p: String.raw`Autre lecture : à la hauteur $z$, la tranche de $\Omega$ est une ellipse pleine d'aire $\pi\times 2z\times 3z = 6\pi z^2$, donc l'intégrale vaut $\int_0^1 4z\times 6\pi z^2\,dz = 6\pi$.` },
              { warn: String.raw`Ici $\rho$ ne va pas jusqu'à $1$ mais jusqu'à $z$ : le cône se rétrécit vers le bas. Avec $0 \le \rho \le 1$, tu intègres sur un cylindre elliptique.` },
            ],
            crit: String.raw`Divergence $4z$ (0,25) ; bornes $0 \le \rho \le z$ et jacobien $6\rho$ (0,75) ; résultat $6\pi$ (0,5).`,
          },
          {
            q: String.raw`Déduis-en le flux $\displaystyle\iint_S G\cdot dS$ ($S$ orientée par la normale extérieure) en fermant la surface avec $D_1$.`,
            pts: 1.5,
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
            crit: String.raw`Green-Ostrogradsky écrit sur $S\cup D_1$ avec les normales sortantes (0,5) ; flux à travers $D_1$ égal à $12\pi$ (0,5) ; résultat $-6\pi$ (0,5).`,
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
// <gr>
const G1 = (() => {
// Partiel blanc 1 de Théorie des graphes (ING2) : QCM, parcours et Dijkstra, coloration, tournée eulérienne
const R = 15;
const node = (p, name) =>
  `<circle cx="${p[0]}" cy="${p[1]}" r="${R}" stroke="currentColor" fill="none" stroke-width="1.6"/>` +
  `<text x="${p[0]}" y="${p[1] + 5}" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">${name}</text>`;
// arête de bord à bord ; poids posé à côté du milieu (side = +1 ou -1 choisit le côté, t = position le long de l'arête)
const edge = (a, b, label, side = 1, t = 0.5, col = 'currentColor', sw = 1.6) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
  const x1 = a[0] + ux * R, y1 = a[1] + uy * R, x2 = b[0] - ux * R, y2 = b[1] - uy * R;
  let s = `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" fill="none" stroke-width="${sw}"/>`;
  if (label !== undefined && label !== '') {
    const mx = a[0] + dx * t - uy * 13 * side, my = a[1] + dy * t + ux * 13 * side;
    s += `<text x="${mx.toFixed(1)}" y="${(my + 4.5).toFixed(1)}" fill="${col}" font-size="13" text-anchor="middle">${label}</text>`;
  }
  return s;
};
const graph = (w, h, pos, edges, extra = '') =>
  `<svg viewBox="0 0 ${w} ${h}">` +
  edges.map(([u, v, l, s, t, c, sw]) => edge(pos[u], pos[v], l, s, t, c, sw)).join('') +
  Object.entries(pos).map(([k, p]) => node(p, k)).join('') + extra + `</svg>`;

// Exercice 2
const P2 = { A: [50, 150], B: [180, 50], C: [180, 250], D: [310, 110], E: [370, 250], F: [450, 50], G: [550, 160] };
const svgG = graph(600, 300, P2, [
  ['A', 'B', 4, -1], ['A', 'C', 2, 1], ['B', 'C', 1, 1], ['B', 'D', 5, -1], ['C', 'D', 8, -1], ['C', 'E', 10, 1],
  ['D', 'E', 2, 1], ['D', 'F', 6, -1], ['E', 'F', 3, -1], ['E', 'G', 7, 1], ['F', 'G', 2, -1],
]);

// Exercice 3
const P3 = { A: [170, 100], B: [310, 100], C: [310, 220], D: [170, 220], E: [200, 24], F: [460, 150], G: [280, 296], H: [50, 190] };
const E3 = [['A', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'C'], ['B', 'D'], ['C', 'D'], ['A', 'E'], ['B', 'E'], ['E', 'F'], ['C', 'F'], ['F', 'G'], ['D', 'G'], ['G', 'H'], ['A', 'H'], ['E', 'H']];
const K4 = 'ABCD';
const svgChim = graph(520, 322, P3, E3.map(([u, v]) => (K4.includes(u) && K4.includes(v) ? [u, v, '', 1, 0.5, 'var(--acc)', 2.4] : [u, v])));

// Exercice 4
const P4 = { A: [80, 50], B: [250, 50], C: [420, 50], D: [80, 180], E: [250, 180], F: [420, 180], G: [80, 310], H: [250, 310] };
const svgRues = graph(500, 360, P4, [
  ['A', 'B', 3, -1], ['B', 'C', 2, -1], ['A', 'D', 2, 1], ['B', 'E', 2, -1], ['C', 'F', 3, -1], ['D', 'E', 3, 1],
  ['E', 'F', 2, 1], ['D', 'G', 3, 1], ['E', 'H', 2, -1], ['G', 'H', 4, 1], ['F', 'H', 5, -1], ['B', 'D', 4, -1],
], `<text x="38" y="26" fill="var(--acc)" font-size="13" text-anchor="middle">dépôt</text>`);

const qcm = (q, lettre, why) => ({
  q, pts: 0.25,
  corr: [{ p: String.raw`Réponse ${lettre}. ` + why }],
  crit: String.raw`0,25 pour la bonne lettre.`,
});

return {
  'gr-partiel1': {
    chapter: 'gr',
    td: 'Partiel blanc 1',
    title: String.raw`Parcours et Dijkstra, stockage de produits chimiques, tournée de déneigeuse`,
    intro: String.raw`Partiel blanc d'1 h 30, sans calculatrice ni document. Quatre exercices, comme annoncé par l'enseignant : un QCM de cours (3 points), un exercice classique d'application (6,5 points) et deux situations concrètes à modéliser par un graphe avant de choisir l'algorithme adapté (5 et 5,5 points). Les flots ne sont pas au programme.`,
    duree: 90,
    calc: false,
    exos: [
      // ------------------------------------------------------------------
      {
        t: String.raw`Questions de cours (QCM)`,
        from: String.raw`tous les chapitres au programme, une seule bonne réponse par question`,
        enonce: [
          { p: String.raw`Douze questions, 0,25 point chacune. Une seule proposition est exacte à chaque fois. Compte une dizaine de minutes : si tu hésites, passe et reviens à la fin.` },
        ],
        q: [
          qcm(String.raw`Un graphe simple non orienté a 6 sommets, de degrés 3, 3, 2, 2, 1, 1. Quelle est sa taille ? A. 5 B. 6 C. 12 D. On ne peut pas le savoir sans le dessin`,
            'B', String.raw`La somme des degrés vaut $2m$ : $3 + 3 + 2 + 2 + 1 + 1 = 12$, donc $m = 6$ arêtes. La taille est le nombre d'arêtes, l'ordre (6) est le nombre de sommets.`),
          qcm(String.raw`Un graphe orienté simple est mémorisé par sa matrice d'adjacence $M$, avec $m_{ij} = 1$ si $j$ est un successeur de $i$. Où lit-on les prédécesseurs du sommet $j$ ? A. Sur la ligne $j$ B. Sur la diagonale C. Nulle part, il faut la matrice du graphe transposé D. Sur la colonne $j$`,
            'D', String.raw`Un 1 en ligne $i$, colonne $j$ signifie qu'il y a un arc de $i$ vers $j$ : les 1 de la colonne $j$ donnent donc les prédécesseurs de $j$, ceux de la ligne $j$ ses successeurs.`),
          qcm(String.raw`Quel est le nombre chromatique d'un cycle à 5 sommets (un pentagone) ? A. 3 B. 2 C. 4 D. 5`,
            'A', String.raw`En alternant deux couleurs le long d'un cycle de longueur impaire, le dernier sommet se retrouve voisin d'un sommet de chaque couleur : il en faut une troisième. Trois couleurs suffisent (0, 1, 0, 1, 2).`),
          qcm(String.raw`Que garantit l'algorithme de Welsh et Powell ? A. Une coloration avec le nombre chromatique de couleurs B. Une coloration avec exactement autant de couleurs que le plus grand degré C. Une coloration valide, pas forcément minimale D. Une coloration minimale si le graphe est connexe`,
            'C', String.raw`C'est un algorithme glouton : deux sommets adjacents n'ont jamais la même couleur, mais le nombre de couleurs obtenu peut dépasser le nombre chromatique. Pour conclure qu'il est minimal, il faut un argument en plus (une clique par exemple).`),
          qcm(String.raw`Dans la méthode d'exploration du cours, on remplace la file par une pile. Qu'obtient-on ? A. Un parcours en largeur B. Un parcours en profondeur C. L'algorithme de Dijkstra D. Un parcours qui ne découvre plus tous les sommets atteignables`,
            'B', String.raw`Pile (LIFO) : parcours en profondeur (DFS). File (FIFO) : parcours en largeur (BFS). Les deux découvrent les mêmes sommets, mais pas dans le même ordre.`),
          qcm(String.raw`Un graphe non orienté a 7 sommets numérotés de 1 à 7 et trois arêtes : 1-2, 2-3 et 4-5. Combien a-t-il de composantes connexes ? A. 2 B. 3 C. 5 D. 4`,
            'D', String.raw`Les composantes sont $\{1, 2, 3\}$, $\{4, 5\}$, $\{6\}$ et $\{7\}$. Un sommet isolé forme une composante connexe à lui tout seul.`),
          qcm(String.raw`À quelle condition sur les poids l'algorithme de Dijkstra donne-t-il des résultats justes ? A. Les poids sont positifs ou nuls B. Les poids sont entiers C. Les poids sont tous différents D. Le graphe est non orienté`,
            'A', String.raw`Le marquage définitif de $s_{\min}$ repose sur le fait qu'un détour ne peut pas raccourcir un chemin, ce qui est faux avec un poids négatif. Dijkstra fonctionne en orienté comme en non orienté.`),
          qcm(String.raw`Un BFS lancé depuis un sommet $s$ d'un graphe orienté $G$ découvre tous les sommets. Que peut-on conclure ? A. $G$ est fortement connexe B. $G$ possède un circuit passant par tous les sommets C. Tous les sommets sont des descendants de $s$, rien de plus D. $G$ ne possède aucun circuit`,
            'C', String.raw`Ce BFS prouve seulement qu'il existe un chemin de $s$ vers chaque sommet. Pour la forte connexité, il faut aussi un chemin de chaque sommet vers $s$ : second BFS depuis $s$ sur le graphe transposé.`),
          qcm(String.raw`Graphe orienté de sommets 1 à 6 et d'arcs (1,2), (2,3), (3,1), (3,4), (4,5), (5,4), (5,6). Combien a-t-il de composantes fortement connexes ? A. 1 B. 2 C. 4 D. 3`,
            'D', String.raw`Les circuits 1, 2, 3, 1 et 4, 5, 4 donnent $\{1, 2, 3\}$ et $\{4, 5\}$. Aucun arc ne revient de 4 vers 3 ni de 6 vers 5 : le sommet 6, qui n'est sur aucun circuit, forme une CFC à lui seul. Total : 3.`),
          qcm(String.raw`Comment obtient-on la composante fortement connexe d'un sommet $x$ ? A. $\mathrm{Desc}(x) \cap \mathrm{Asc}(x)$ B. $\mathrm{Desc}(x) \cup \mathrm{Asc}(x)$ C. $\mathrm{Succ}(x) \cap \mathrm{Pred}(x)$ D. $\mathrm{Desc}(x)$ seul`,
            'A', String.raw`$y$ est dans $\mathrm{CFC}(x)$ s'il existe un chemin de $x$ à $y$ et un chemin de $y$ à $x$ : $y$ est à la fois un descendant (BFS sur $G$) et un ascendant (BFS sur le transposé) de $x$.`),
          qcm(String.raw`Un graphe non orienté connexe a 5 sommets, de degrés 4, 3, 3, 2, 2. Que peut-on affirmer ? A. Il admet un cycle eulérien B. Il admet une chaîne eulérienne mais pas de cycle eulérien C. Il n'admet ni chaîne ni cycle eulérien D. Il admet un cycle hamiltonien`,
            'B', String.raw`Théorème d'Euler : connexe avec exactement 2 sommets de degré impair, donc une chaîne eulérienne dont les extrémités sont ces deux sommets, et pas de cycle eulérien (il faudrait 0 sommet de degré impair).`),
          qcm(String.raw`À quelle condition un graphe orienté admet-il un circuit eulérien ? A. Il est connexe et tous ses sommets ont un degré pair B. Il est fortement connexe, sans autre condition C. Il est fortement connexe et chaque sommet a autant d'arcs entrants que d'arcs sortants D. Il a exactement deux sommets de degré impair`,
            'C', String.raw`En orienté, le critère est $\deg^+(s) = \deg^-(s)$ pour tout sommet, avec la forte connexité. La parité du degré total ne suffit pas : 3 arcs sortants et 1 entrant donnent un degré pair mais bloquent tout circuit eulérien.`),
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Parcours et plus courts chemins dans un graphe pondéré`,
        from: String.raw`exercice classique, dans l'esprit des tableaux BFS et Dijkstra des partiels 2022 et 2024`,
        enonce: [
          { p: String.raw`On considère le graphe non orienté pondéré $G$ ci-dessous, de sommets A, B, C, D, E, F, G. Ses arêtes, avec leur poids, sont :` },
          { list: [
            String.raw`A-B : 4, A-C : 2, B-C : 1, B-D : 5 ;`,
            String.raw`C-D : 8, C-E : 10, D-E : 2, D-F : 6 ;`,
            String.raw`E-F : 3, E-G : 7, F-G : 2.`,
          ] },
          { svg: svgG, cap: String.raw`Le graphe $G$ : 7 sommets, le poids est écrit à côté de chaque arête.` },
          { p: String.raw`Règle de départage pour tout l'exercice : les voisins d'un sommet sont toujours examinés dans l'ordre alphabétique et, en cas d'égalité, on choisit le sommet qui vient en premier dans l'alphabet.` },
        ],
        q: [
          { q: String.raw`Donne l'ordre et la taille de $G$, puis le degré de chaque sommet. Contrôle ton résultat par une relation du cours.`, pts: 0.75,
            corr: [
              { p: String.raw`Ordre : 7 sommets. Taille : 11 arêtes.` },
              { list: [
                String.raw`$\deg(A) = 2$, $\deg(B) = 3$, $\deg(C) = 4$, $\deg(D) = 4$ ;`,
                String.raw`$\deg(E) = 4$, $\deg(F) = 3$, $\deg(G) = 2$.`,
              ] },
              { f: String.raw`\sum_{s \in S} \deg(s) = 2 + 3 + 4 + 4 + 4 + 3 + 2 = 22 = 2 \times 11 = 2m`, n: String.raw`Chaque arête compte pour 2 dans la somme des degrés : le contrôle est bon.` },
            ],
            crit: String.raw`Ordre et taille (0,25), les sept degrés (0,25), contrôle par la somme des degrés égale à deux fois la taille (0,25).` },
          { q: String.raw`Écris les listes d'adjacence de $G$ : pour chaque sommet, la liste de ses couples (voisin, poids), voisins dans l'ordre alphabétique. Si on représentait plutôt $G$ par sa matrice d'adjacence (sans les poids), combien contiendrait-elle de 1 et quelle propriété aurait-elle ?`, pts: 0.75,
            corr: [
              { list: [
                String.raw`A : (B, 4), (C, 2)`,
                String.raw`B : (A, 4), (C, 1), (D, 5)`,
                String.raw`C : (A, 2), (B, 1), (D, 8), (E, 10)`,
                String.raw`D : (B, 5), (C, 8), (E, 2), (F, 6)`,
                String.raw`E : (C, 10), (D, 2), (F, 3), (G, 7)`,
                String.raw`F : (D, 6), (E, 3), (G, 2)`,
                String.raw`G : (E, 7), (F, 2)`,
              ] },
              { p: String.raw`Chaque arête est mémorisée deux fois (B chez A et A chez B) : les listes contiennent 22 couples en tout. La matrice d'adjacence est une matrice $7 \times 7$ qui contient de même 22 coefficients égaux à 1 (deux par arête) sur 49. Elle est symétrique, car le graphe est non orienté, et sa diagonale est nulle (pas de boucle).` },
            ],
            crit: String.raw`Listes complètes et dans l'ordre (0,5 ; 0,25 s'il y a une seule erreur), 22 coefficients égaux à 1 et matrice symétrique (0,25).` },
          { q: String.raw`Déroule un parcours en largeur (BFS) depuis le sommet G, sans tenir compte des poids. Donne, étape par étape, le sommet retiré de la file et l'état de la file, puis l'ordre de découverte des sommets et le parent de chaque sommet.`, pts: 1,
            corr: [
              { p: String.raw`Méthode du cours avec une file (FIFO) : on marque G et on l'enfile. À chaque étape, on retire le sommet en tête de file et on enfile ses voisins non marqués, dans l'ordre alphabétique, en les marquant dès qu'ils entrent dans la file.` },
              { list: [
                String.raw`Départ : file = [G].`,
                String.raw`On retire G : on découvre E et F (parent G). File = [E, F].`,
                String.raw`On retire E : on découvre C et D (parent E), F est déjà marqué. File = [F, C, D].`,
                String.raw`On retire F : D, E, G sont déjà marqués. File = [C, D].`,
                String.raw`On retire C : on découvre A et B (parent C). File = [D, A, B].`,
                String.raw`On retire D : rien de nouveau. File = [A, B].`,
                String.raw`On retire A : rien de nouveau. File = [B].`,
                String.raw`On retire B : rien de nouveau. File vide, fin.`,
              ] },
              { p: String.raw`Ordre de découverte : G, E, F, C, D, A, B. Parents : Parent(E) = G, Parent(F) = G, Parent(C) = E, Parent(D) = E, Parent(A) = C, Parent(B) = C.` },
              { warn: String.raw`Un sommet est marqué quand il entre dans la file, pas quand il en sort. Sinon D serait enfilé deux fois (par E, puis par F).` },
            ],
            crit: String.raw`États successifs de la file (0,5), ordre de découverte G, E, F, C, D, A, B (0,25), parents (0,25).` },
          { q: String.raw`Déduis-en, à l'aide des parents, une chaîne de G à A. Combien d'arêtes comporte-t-elle, quelle propriété le BFS garantit-il sur ce nombre, et quel est le poids total de cette chaîne ?`, pts: 0.5,
            corr: [
              { p: String.raw`On remonte les parents depuis A : Parent(A) = C, Parent(C) = E, Parent(E) = G. La chaîne est donc G, E, C, A.` },
              { p: String.raw`Elle comporte 3 arêtes. Le BFS explore les sommets par distance croissante en nombre d'arêtes depuis G : aucune chaîne de G à A n'a moins de 3 arêtes. Son poids total est $7 + 10 + 2 = 19$.` },
            ],
            crit: String.raw`Chaîne G, E, C, A obtenue par les parents (0,25), 3 arêtes, minimal en nombre d'arêtes, poids 19 (0,25).` },
          { q: String.raw`Déroule maintenant un parcours en profondeur (DFS) depuis G avec la méthode d'exploration du cours et une pile : quand on retire un sommet de la pile, on empile tous ses voisins non marqués dans l'ordre alphabétique. Donne l'état de la pile à chaque étape et l'ordre dans lequel les sommets sont retirés de la pile.`, pts: 1,
            corr: [
              { p: String.raw`Même algorithme que le BFS, la file est remplacée par une pile (LIFO) : le prochain sommet exploré est le dernier empilé. La pile est écrite du fond vers le sommet.` },
              { list: [
                String.raw`Départ : pile = [G].`,
                String.raw`On retire G : on empile E puis F. Pile = [E, F].`,
                String.raw`On retire F : on empile D (E et G sont marqués). Pile = [E, D].`,
                String.raw`On retire D : on empile B puis C. Pile = [E, B, C].`,
                String.raw`On retire C : on empile A. Pile = [E, B, A].`,
                String.raw`On retire A : rien à empiler. Pile = [E, B].`,
                String.raw`On retire B : rien à empiler. Pile = [E].`,
                String.raw`On retire E : rien à empiler. Pile vide, fin.`,
              ] },
              { p: String.raw`Ordre de retrait de la pile (ordre d'exploration) : G, F, D, C, A, B, E.` },
              { warn: String.raw`Ne confonds pas avec le DFS récursif, qui part sur le premier voisin non marqué et donnerait ici G, E, C, A, B, D, F. L'énoncé impose la version avec pile du cours.` },
            ],
            crit: String.raw`États successifs de la pile (0,5), ordre G, F, D, C, A, B, E (0,5). Rien pour l'ordre du DFS récursif.` },
          { q: String.raw`Applique l'algorithme de Dijkstra depuis le sommet A. Présente le déroulement étape par étape : sommet marqué, puis distances provisoires et parents mis à jour.`, pts: 2,
            corr: [
              { p: String.raw`Initialisation : aucun sommet marqué, $dp(A) = 0$ et $dp = \infty$ pour les autres. À chaque étape, on marque le sommet non marqué de plus petite distance provisoire, puis on met à jour ses voisins non marqués si le passage par ce sommet est plus court.` },
              { dij: { from: 'A', e: [['A','B',4],['A','C',2],['B','C',1],['B','D',5],['C','D',8],['C','E',10],['D','E',2],['D','F',6],['E','F',3],['E','G',7],['F','G',2]] } },
              { p: String.raw`Détail des calculs, étape par étape :` },
              { list: [
                String.raw`Étape 1 : on marque A ($dp = 0$). Mises à jour : $dp(B) = 4$ (parent A), $dp(C) = 2$ (parent A).`,
                String.raw`Étape 2 : on marque C ($dp = 2$). $dp(B) = 2 + 1 = 3$, mieux que 4 (parent C). $dp(D) = 2 + 8 = 10$ (parent C). $dp(E) = 2 + 10 = 12$ (parent C).`,
                String.raw`Étape 3 : on marque B ($dp = 3$). $dp(D) = 3 + 5 = 8$, mieux que 10 (parent B).`,
                String.raw`Étape 4 : on marque D ($dp = 8$). $dp(E) = 8 + 2 = 10$, mieux que 12 (parent D). $dp(F) = 8 + 6 = 14$ (parent D).`,
                String.raw`Étape 5 : on marque E ($dp = 10$). $dp(F) = 10 + 3 = 13$, mieux que 14 (parent E). $dp(G) = 10 + 7 = 17$ (parent E).`,
                String.raw`Étape 6 : on marque F ($dp = 13$). $dp(G) = 13 + 2 = 15$, mieux que 17 (parent F).`,
                String.raw`Étape 7 : on marque G ($dp = 15$). Tous les sommets sont marqués, fin.`,
              ] },
              { p: String.raw`Distances définitives depuis A : B = 3, C = 2, D = 8, E = 10, F = 13, G = 15. Parents : Parent(C) = A, Parent(B) = C, Parent(D) = B, Parent(E) = D, Parent(F) = E, Parent(G) = F.` },
              { warn: String.raw`Le sommet à marquer se choisit parmi tous les sommets non marqués, pas seulement parmi les voisins du dernier sommet marqué. Et une distance provisoire peut encore baisser tant que le sommet n'est pas marqué : B passe de 4 à 3, D de 10 à 8, E de 12 à 10, F de 14 à 13, G de 17 à 15.` },
            ],
            crit: String.raw`Initialisation et principe du choix du sommet marqué (0,25), ordre de marquage A, C, B, D, E, F, G (0,75), mises à jour des distances et des parents (0,75), distances finales (0,25). 0 à partir de la première étape où le sommet marqué n'est pas celui de distance minimale.` },
          { q: String.raw`Donne un plus court chemin de A à G et sa longueur. Compare avec la chaîne trouvée par le BFS entre ces deux sommets et explique la différence.`, pts: 0.5,
            corr: [
              { p: String.raw`On remonte les parents depuis G : F, E, D, B, C, A. Le plus court chemin est A, C, B, D, E, F, G, de longueur $2 + 1 + 5 + 2 + 3 + 2 = 15$.` },
              { p: String.raw`La chaîne du BFS (G, E, C, A) n'a que 3 arêtes mais pèse 19, alors que le plus court chemin pondéré a 6 arêtes et pèse 15. Le BFS minimise le nombre d'arêtes sans regarder les poids. Dans un graphe pondéré, c'est Dijkstra qui minimise la somme des poids.` },
            ],
            crit: String.raw`Chemin A, C, B, D, E, F, G et longueur 15 (0,25), comparaison : le BFS minimise le nombre d'arêtes, Dijkstra le poids total (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Stockage de produits chimiques`,
        from: String.raw`situation concrète, dans l'esprit des exercices de coloration des annales (aquariums du DS 2019, Welsh et Powell des partiels 2022 et 2024)`,
        enonce: [
          { p: String.raw`Un laboratoire doit stocker huit produits chimiques, notés A, B, C, D, E, F, G, H. Certains produits réagissent dangereusement entre eux : deux produits incompatibles ne doivent jamais se trouver dans le même local. Le responsable sécurité a relevé les 15 paires de produits incompatibles :` },
          { list: [
            String.raw`A-B, A-C, A-D, A-E, A-H ;`,
            String.raw`B-C, B-D, B-E ;`,
            String.raw`C-D, C-F ;`,
            String.raw`D-G ;`,
            String.raw`E-F, E-H ;`,
            String.raw`F-G ;`,
            String.raw`G-H.`,
          ] },
          { p: String.raw`Chaque local coûte cher à équiper : le laboratoire veut en utiliser le moins possible. La capacité d'un local n'est pas limitée.` },
        ],
        q: [
          { q: String.raw`Modélise la situation par un graphe : que représentent les sommets, les arêtes ? Le graphe est-il orienté ? À quel problème du cours la recherche du nombre minimal de locaux correspond-elle, et que représente alors un local ?`, pts: 0.75,
            corr: [
              { list: [
                String.raw`Un sommet = un produit (8 sommets).`,
                String.raw`Une arête entre deux sommets = les deux produits sont incompatibles (15 arêtes).`,
                String.raw`L'incompatibilité est une relation symétrique : le graphe est non orienté. C'est un graphe simple (pas de boucle, pas d'arête multiple).`,
              ] },
              { p: String.raw`Ranger les produits dans des locaux revient à colorer les sommets : une couleur = un local, et deux sommets adjacents ne doivent pas avoir la même couleur. Le nombre minimal de locaux est le nombre chromatique $\chi(G)$ du graphe.` },
              { svg: svgChim, cap: String.raw`Le graphe d'incompatibilité. Les arêtes épaisses relient A, B, C et D, tous incompatibles deux à deux (utile à la question 4).` },
            ],
            crit: String.raw`Sommets et arêtes (0,25), non orienté car relation symétrique (0,25), coloration avec une couleur par local et nombre chromatique (0,25).` },
          { q: String.raw`Calcule le degré de chaque sommet et contrôle ton résultat.`, pts: 0.75,
            corr: [
              { list: [
                String.raw`$\deg(A) = 5$ (voisins B, C, D, E, H) ;`,
                String.raw`$\deg(B) = 4$ (A, C, D, E), $\deg(C) = 4$ (A, B, D, F), $\deg(D) = 4$ (A, B, C, G), $\deg(E) = 4$ (A, B, F, H) ;`,
                String.raw`$\deg(F) = 3$ (C, E, G), $\deg(G) = 3$ (D, F, H), $\deg(H) = 3$ (A, E, G).`,
              ] },
              { p: String.raw`Contrôle : $5 + 4 \times 4 + 3 \times 3 = 30 = 2 \times 15$, deux fois le nombre d'arêtes.` },
              { warn: String.raw`La liste de l'énoncé donne chaque paire une seule fois : pour le degré de E, pense aux paires A-E et B-E écrites plus haut, pas seulement à la ligne qui commence par E.` },
            ],
            crit: String.raw`Les huit degrés (0,5 ; 0,25 s'il y a une seule erreur), contrôle par la somme égale à 30 (0,25).` },
          { q: String.raw`Applique l'algorithme de Welsh et Powell (à degré égal, ordre alphabétique ; couleurs numérotées à partir de 0). Donne le tableau (sommet, degré, couleur) et la répartition des produits par local.`, pts: 2,
            corr: [
              { p: String.raw`Tri par degrés décroissants, ordre alphabétique à égalité : A (5), B (4), C (4), D (4), E (4), F (3), G (3), H (3). On traite une couleur à la fois en parcourant cette liste.` },
              { list: [
                String.raw`Couleur 0 : A la reçoit. B, C, D, E sont voisins de A : non. F n'est pas voisin de A : oui. G est voisin de F : non. H est voisin de A : non. Couleur 0 = A, F.`,
                String.raw`Couleur 1 : B la reçoit. C, D, E sont voisins de B : non. G n'est pas voisin de B : oui. H est voisin de G : non. Couleur 1 = B, G.`,
                String.raw`Couleur 2 : C la reçoit. D est voisin de C : non. E n'est pas voisin de C : oui. H est voisin de E : non. Couleur 2 = C, E.`,
                String.raw`Couleur 3 : D la reçoit. H n'est pas voisin de D : oui. Couleur 3 = D, H.`,
              ] },
              { p: String.raw`Tableau (sommet, degré, couleur) : A, 5, 0 ; B, 4, 1 ; C, 4, 2 ; D, 4, 3 ; E, 4, 2 ; F, 3, 0 ; G, 3, 1 ; H, 3, 3.` },
              { p: String.raw`La coloration utilise 4 couleurs, donc 4 locaux : local 0 avec A et F, local 1 avec B et G, local 2 avec C et E, local 3 avec D et H.` },
              { warn: String.raw`Dans Welsh et Powell, seul un voisin qui porte déjà la couleur en cours empêche de la donner. Quand on distribue la couleur 2, E est voisin de A (couleur 0) et de B (couleur 1) : cela ne gêne pas.` },
            ],
            crit: String.raw`Liste triée par degrés décroissants (0,5 ; 0 pour toute la question si elle n'est pas triée), une couleur à la fois avec les bons sommets (1 ; 0,25 retiré par couleur fausse), phrase de conclusion avec 4 couleurs et la répartition par local (0,5).` },
          { q: String.raw`Le laboratoire peut-il se contenter de moins de locaux ? Justifie, et donne le nombre chromatique du graphe.`, pts: 0.75,
            corr: [
              { p: String.raw`Non. Les produits A, B, C, D sont incompatibles deux à deux (arêtes A-B, A-C, A-D, B-C, B-D, C-D) : ils forment une clique de 4 sommets. Dans une clique, tous les sommets ont des couleurs différentes, donc $\chi(G) \ge 4$.` },
              { p: String.raw`Welsh et Powell a trouvé une coloration valide à 4 couleurs, donc $\chi(G) \le 4$. Conclusion : $\chi(G) = 4$, il faut exactement 4 locaux au minimum.` },
              { warn: String.raw`Écrire « Welsh et Powell donne 4, donc le minimum est 4 » ne vaut rien : l'algorithme est glouton et ne garantit pas le minimum. Il faut la minoration par la clique et la majoration par la coloration trouvée.` },
            ],
            crit: String.raw`Clique A, B, C, D donc au moins 4 couleurs (0,5), coloration à 4 couleurs trouvée donc nombre chromatique égal à 4 (0,25).` },
          { q: String.raw`Le produit D est finalement retiré du catalogue. Quel est alors le nombre minimal de locaux pour les sept produits restants ? Justifie par une minoration et par une répartition explicite.`, pts: 0.75,
            corr: [
              { p: String.raw`On supprime le sommet D et ses arêtes (A-D, B-D, C-D, D-G). Minoration : A, B, C restent incompatibles deux à deux (un triangle), donc il faut au moins 3 locaux.` },
              { p: String.raw`Majoration : on cherche une coloration à 3 couleurs, par exemple avec Welsh et Powell. Nouveaux degrés : A 4, E 4, B 3, C 3, F 3, H 3, G 2. Couleur 0 : A, puis F. Couleur 1 : E, puis C, puis G. Couleur 2 : B, puis H.` },
              { p: String.raw`Vérification : A-F, E-C, E-G, C-G et B-H ne sont pas des paires incompatibles. Trois locaux suffisent : local 0 avec A et F, local 1 avec C, E et G, local 2 avec B et H. Le nombre minimal de locaux passe donc à 3.` },
            ],
            crit: String.raw`Triangle A, B, C donc au moins 3 (0,25), une répartition valide en 3 locaux, quelle qu'elle soit (0,25), conclusion : 3 locaux (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Tournée d'une déneigeuse`,
        from: String.raw`situation concrète, dans l'esprit du sujet du parc (théorème d'Euler) et du facteur chinois du chapitre 8`,
        enonce: [
          { p: String.raw`Après une chute de neige, une déneigeuse doit dégager toutes les rues d'un quartier. Le quartier compte 8 carrefours, notés A à H, et 12 rues. Chaque rue relie deux carrefours et se parcourt dans les deux sens. Un seul passage suffit pour dégager une rue. Les longueurs sont données en centaines de mètres :` },
          { list: [
            String.raw`A-B : 3, B-C : 2, A-D : 2, B-D : 4 ;`,
            String.raw`B-E : 2, C-F : 3, D-E : 3, E-F : 2 ;`,
            String.raw`D-G : 3, E-H : 2, F-H : 5, G-H : 4.`,
          ] },
          { svg: svgRues, cap: String.raw`Plan du quartier : les carrefours, les rues et leur longueur en centaines de mètres. Le dépôt de la déneigeuse est au carrefour A.` },
          { p: String.raw`Le conducteur voudrait une tournée qui emprunte chaque rue une fois et une seule, pour ne jamais rouler sur une rue déjà dégagée.` },
        ],
        q: [
          { q: String.raw`Modélise le problème par un graphe (sommets, arêtes, orienté ou non). Quel objet du cours le conducteur cherche-t-il ? Énonce le théorème qui dit quand cet objet existe.`, pts: 1,
            corr: [
              { list: [
                String.raw`Un sommet = un carrefour (8 sommets). Une arête = une rue (12 arêtes), pondérée par sa longueur.`,
                String.raw`Les rues se parcourent dans les deux sens : le graphe est non orienté.`,
              ] },
              { p: String.raw`Une tournée qui passe une et une seule fois par chaque arête est une chaîne eulérienne. Si elle revient à son point de départ, c'est un cycle eulérien.` },
              { p: String.raw`Théorème d'Euler : un graphe non orienté admet une chaîne eulérienne si et seulement s'il est connexe et possède 0 ou 2 sommets de degré impair. Avec 0 sommet de degré impair, c'est un cycle eulérien. Avec 2, la chaîne a pour extrémités ces deux sommets et il n'y a pas de cycle eulérien.` },
              { warn: String.raw`Eulérien concerne les arêtes (toutes les rues), hamiltonien concerne les sommets (tous les carrefours). Ici, ce sont les rues qu'il faut dégager.` },
            ],
            crit: String.raw`Modélisation, graphe non orienté (0,25), chaîne ou cycle eulérien nommé et défini (0,25), théorème d'Euler complet avec la connexité et les deux cas 0 ou 2 (0,5).` },
          { q: String.raw`Applique ce théorème au quartier : degrés, connexité, conclusion. La tournée souhaitée existe-t-elle ? Peut-elle partir d'un carrefour et y revenir ? D'où doit-elle partir et où finit-elle ?`, pts: 1.25,
            corr: [
              { p: String.raw`Connexité : un parcours depuis A découvre B et D, puis C, E, G, puis F et H. Tous les carrefours sont atteints, le graphe est connexe.` },
              { list: [
                String.raw`$\deg(A) = 2$, $\deg(B) = 4$, $\deg(C) = 2$, $\deg(D) = 4$ ;`,
                String.raw`$\deg(E) = 4$, $\deg(F) = 3$, $\deg(G) = 2$, $\deg(H) = 3$.`,
              ] },
              { p: String.raw`Contrôle : la somme vaut $24 = 2 \times 12$. Il y a exactement 2 sommets de degré impair : F et H.` },
              { p: String.raw`Conclusion : le graphe admet une chaîne eulérienne mais pas de cycle eulérien. La tournée qui emprunte chaque rue une seule fois existe, mais elle ne peut pas revenir à son point de départ : elle part forcément de F et finit en H, ou l'inverse.` },
            ],
            crit: String.raw`Connexité justifiée (0,25), les huit degrés (0,5), exactement deux sommets impairs F et H donc chaîne eulérienne sans cycle (0,25), départ et arrivée en F et H (0,25).` },
          { q: String.raw`Construis une telle tournée : donne la suite des carrefours traversés et sa longueur totale en kilomètres.`, pts: 1.25,
            corr: [
              { p: String.raw`Méthode : on part de F (sommet de degré impair), on suit à chaque pas une rue pas encore empruntée et on la marque. Si on se retrouve bloqué en H alors qu'il reste des rues, on insère un détour : un cycle formé de rues restantes, greffé sur un carrefour déjà traversé (principe de l'algorithme de Hierholzer).` },
              { p: String.raw`Une tournée possible : F, C, B, A, D, B, E, D, G, H, E, F, H.` },
              { p: String.raw`Contrôle : 12 rues, toutes différentes (F-C, C-B, B-A, A-D, D-B, B-E, E-D, D-G, G-H, H-E, E-F, F-H), départ en F, arrivée en H. Longueur : la somme de toutes les rues, $3 + 2 + 2 + 4 + 2 + 3 + 3 + 2 + 3 + 2 + 5 + 4 = 35$ centaines de mètres, soit 3,5 km.` },
              { p: String.raw`Exemple de détour : F, H, G, D, A, B, C, F, E, H bloque en H après 9 rues. Il reste B-D, D-E, E-B, qui forment le cycle B, D, E, B. On l'insère au passage en B : F, H, G, D, A, B, D, E, B, C, F, E, H.` },
              { warn: String.raw`Plusieurs tournées sont correctes. La tienne est juste si elle part de F et finit en H (ou l'inverse), compte 12 rues et ne répète aucune rue. La longueur est la même pour toutes : 3,5 km.` },
            ],
            crit: String.raw`Chaîne de 12 arêtes sans répétition (0,75 ; 0 si une rue manque ou est répétée), extrémités F et H (0,25), longueur 3,5 km (0,25).` },
          { q: String.raw`En réalité, la déneigeuse doit partir du dépôt A et y revenir, en dégageant toutes les rues. Elle est donc obligée de repasser sur certaines rues. Lesquelles choisir pour que la tournée soit la plus courte possible ? Justifie par l'algorithme adapté, donne la longueur minimale en kilomètres et une tournée qui convient.`, pts: 1.5,
            corr: [
              { p: String.raw`C'est le problème du facteur chinois. Un cycle qui passe par toutes les arêtes existe sans répétition seulement si tous les degrés sont pairs. Ici F et H sont de degré impair : on double les arêtes d'un plus court chemin entre F et H, ce qui rend tous les degrés pairs (les sommets intermédiaires gagnent 2, F et H gagnent 1).` },
              { p: String.raw`Plus court chemin de F à H par Dijkstra depuis F (à égalité, ordre alphabétique) :` },
              { dij: { from: 'F', e: [['A','B',3],['B','C',2],['A','D',2],['B','E',2],['C','F',3],['D','E',3],['E','F',2],['D','G',3],['E','H',2],['G','H',4],['F','H',5],['B','D',4]] } },
              { p: String.raw`Détail des calculs, étape par étape :` },
              { list: [
                String.raw`Étape 1 : on marque F ($dp = 0$). $dp(C) = 3$, $dp(E) = 2$, $dp(H) = 5$ (parent F).`,
                String.raw`Étape 2 : on marque E ($dp = 2$). $dp(B) = 4$, $dp(D) = 5$, et $dp(H) = 2 + 2 = 4$, mieux que 5 (parent E).`,
                String.raw`Étape 3 : on marque C ($dp = 3$). $3 + 2 = 5$ n'améliore pas $dp(B) = 4$.`,
                String.raw`Étape 4 : B et H sont à égalité à 4, on marque B. $dp(A) = 7$.`,
                String.raw`Étape 5 : on marque H ($dp = 4$). La cible est marquée, on s'arrête.`,
              ] },
              { p: String.raw`Le plus court chemin de F à H est F, E, H, de longueur 4 : il est plus court que la rue directe F-H, de longueur 5. On repasse donc sur les rues E-F et E-H.` },
              { f: String.raw`35 + 4 = 39 \text{ centaines de mètres} = 3{,}9 \text{ km}`, n: String.raw`Longueur minimale de la tournée fermée : somme de toutes les rues, plus le chemin doublé.` },
              { p: String.raw`Avec E-F et E-H doublées, tous les degrés sont pairs (E passe à 6, F et H à 4) : il existe un cycle eulérien dans ce nouveau graphe. Par exemple : A, B, C, F, E, B, D, E, F, H, E, H, G, D, A, soit 14 passages de rue pour 3,9 km.` },
              { warn: String.raw`Le piège est de doubler la rue directe F-H parce que F et H sont voisins : on obtiendrait 40 au lieu de 39. C'est un plus court chemin pondéré qu'il faut doubler, pas le chemin qui a le moins d'arêtes.` },
            ],
            crit: String.raw`Idée de doubler un plus court chemin entre les deux sommets impairs F et H (0,5), plus court chemin F, E, H de longueur 4 justifié (0,5), longueur totale 3,9 km (0,25), une tournée fermée valide depuis A (0,25).` },
          { q: String.raw`La mairie envisage de mettre toutes les rues du quartier en sens unique pendant l'épisode neigeux. Quelle est alors la condition pour qu'une tournée fermée passe une fois et une seule par chaque rue ? Peut-elle être satisfaite ici ?`, pts: 0.5,
            corr: [
              { p: String.raw`Le graphe devient orienté et on cherche un circuit eulérien. Condition : le graphe doit être fortement connexe et chaque sommet doit avoir autant d'arcs entrants que d'arcs sortants, $\deg^+(s) = \deg^-(s)$.` },
              { p: String.raw`Ici c'est impossible, quel que soit le choix des sens : F et H ont chacun 3 rues, et 3 arcs ne peuvent pas se partager en autant d'entrants que de sortants.` },
            ],
            crit: String.raw`Circuit eulérien : forte connexité et autant d'arcs entrants que sortants en chaque sommet (0,25), impossible car F et H ont un nombre impair de rues (0,25).` },
        ],
      },
    ],
  },
};

})();
const G2 = (() => {
// Partiel blanc 2 de Théorie des graphes : graphe orienté, Dijkstra, coloration.
const R = 16;
const f1 = (x) => Math.round(x * 10) / 10;
// Dessine un graphe : pos = { A: [x, y] }, edges = [[u, v, poids ou null, décalage du poids]], dir = orienté ou non.
function graph(w, h, pos, edges, dir) {
  let s = `<svg viewBox="0 0 ${w} ${h}">`;
  for (const [u, v, wt, off] of edges) {
    const [x1, y1] = pos[u], [x2, y2] = pos[v];
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const ax = x1 + ux * R, ay = y1 + uy * R;
    const gap = dir ? R + 2 : R;
    const bx = x2 - ux * gap, by = y2 - uy * gap;
    const ex = dir ? bx - ux * 8 : bx, ey = dir ? by - uy * 8 : by;
    s += `<line x1="${f1(ax)}" y1="${f1(ay)}" x2="${f1(ex)}" y2="${f1(ey)}" stroke="currentColor" fill="none" stroke-width="1.6"/>`;
    if (dir) {
      const px = -uy, py = ux, cx = bx - ux * 11, cy = by - uy * 11;
      s += `<polygon points="${f1(bx)},${f1(by)} ${f1(cx + px * 5)},${f1(cy + py * 5)} ${f1(cx - px * 5)},${f1(cy - py * 5)}" fill="currentColor" stroke="none"/>`;
    }
    if (wt != null) {
      const o = off || 13, mx = (x1 + x2) / 2 - uy * o, my = (y1 + y2) / 2 + ux * o;
      s += `<text x="${f1(mx)}" y="${f1(my + 4.5)}" text-anchor="middle" fill="var(--acc)" font-size="13">${wt}</text>`;
    }
  }
  for (const k of Object.keys(pos)) {
    const [x, y] = pos[k];
    s += `<circle cx="${x}" cy="${y}" r="${R}" stroke="currentColor" fill="none" stroke-width="1.6"/>`;
    s += `<text x="${x}" y="${y + 4.5}" text-anchor="middle" fill="currentColor" font-size="13">${k}</text>`;
  }
  return s + '</svg>';
}

// Exercice 2 : graphe orienté G
const P2 = { A: [50, 150], B: [170, 55], C: [170, 245], D: [310, 55], E: [450, 55], F: [600, 115], G: [530, 250], H: [405, 165] };
const A2 = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'D'], ['D', 'E'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']];
const SVG_G = graph(650, 300, P2, A2, true);
// Graphe réduit
const SVG_GR = (() => {
  const box = (x, y, w, t) => `<rect x="${x}" y="${y}" width="${w}" height="36" rx="18" stroke="currentColor" fill="none" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + 22.5}" text-anchor="middle" fill="currentColor" font-size="13">${t}</text>`;
  const arrow = (x1, y1, x2, y2) => {
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, px = -uy, py = ux, cx = x2 - ux * 11, cy = y2 - uy * 11;
    return `<line x1="${x1}" y1="${y1}" x2="${f1(x2 - ux * 8)}" y2="${f1(y2 - uy * 8)}" stroke="currentColor" fill="none" stroke-width="1.6"/><polygon points="${x2},${y2} ${f1(cx + px * 5)},${f1(cy + py * 5)} ${f1(cx - px * 5)},${f1(cy - py * 5)}" fill="currentColor" stroke="none"/>`;
  };
  return '<svg viewBox="0 0 520 170">'
    + box(20, 110, 110, '{A, B, C}') + box(220, 20, 70, '{D}') + box(380, 110, 120, '{E, F, G, H}')
    + arrow(100, 108, 222, 50) + arrow(288, 50, 410, 108) + arrow(132, 128, 378, 128)
    + '<text x="75" y="164" text-anchor="middle" fill="var(--acc)" font-size="13">source</text><text x="440" y="164" text-anchor="middle" fill="var(--acc)" font-size="13">puits</text></svg>';
})();

// Exercice 3 : réseau de livraison
const P3 = { D: [45, 150], A: [185, 50], B: [185, 250], C: [325, 50], E: [325, 250], F: [465, 50], G: [465, 250], H: [605, 150] };
const E3 = [['D', 'A', 12, -13], ['D', 'B', 3, 13], ['A', 'B', 4, 12], ['A', 'C', 3, -13], ['B', 'E', 12, 13], ['A', 'E', 5, -14], ['C', 'E', 11, 14],
  ['C', 'F', 4, -13], ['E', 'G', 8, 13], ['C', 'G', 12, -15], ['F', 'G', 3, -12], ['F', 'H', 4, -13], ['G', 'H', 6, 13]];
const SVG_R = graph(650, 300, P3, E3, false);

// Exercice 4 : graphe des interférences
const P4 = { G: [60, 55], F: [200, 55], D: [340, 55], C: [480, 55], B: [60, 195], E: [200, 195], H: [340, 195], A: [480, 195] };
const E4 = [['G', 'F'], ['F', 'D'], ['D', 'C'], ['E', 'H'], ['H', 'A'], ['G', 'B'], ['F', 'E'], ['D', 'H'], ['C', 'A'], ['B', 'F'], ['D', 'E'], ['D', 'A']];
const SVG_I = graph(540, 250, P4, E4, false);

const qcm = (q, corr) => ({ q, pts: 0.25, corr: [{ p: corr }], crit: String.raw`0,25 pour la bonne lettre` });

return {
  'gr-partiel2': {
    chapter: 'gr',
    td: 'Partiel blanc 2',
    title: String.raw`Partiel blanc 2 : graphe orienté, tournée de livraison, fréquences d'antennes`,
    intro: String.raw`Sujet d'1 h 30, sans calculatrice ni document, sur tous les chapitres sauf les flots. Il suit la structure annoncée : un QCM de cours sur 3 points, un exercice classique sur 6,5 points, puis deux situations concrètes à modéliser (5 et 5,5 points). Garde du temps pour la forte connexité et l'eulérien : ils sont dans l'exercice 2.`,
    duree: 90,
    calc: false,
    exos: [
      // ------------------------------------------------------------------ 1
      {
        t: String.raw`Questions de cours (QCM)`,
        from: String.raw`format annoncé : 12 questions à 0,25 point, tous les chapitres`,
        enonce: [
          { p: String.raw`Une seule bonne réponse par question. Écris la lettre choisie. Pas de point négatif. Compte une minute par question.` },
        ],
        q: [
          qcm(String.raw`Un graphe simple non orienté possède 7 arêtes. Que vaut la somme des degrés de ses sommets ? A. 7. B. 14. C. 21. D. On ne peut pas le savoir sans connaître l'ordre du graphe.`,
            String.raw`Réponse B. Chaque arête compte pour 2 dans la somme des degrés : $\sum \deg(s) = 2m = 14$, quel que soit le nombre de sommets.`),
          qcm(String.raw`Dans la matrice d'adjacence d'un graphe orienté (convention du cours : $m_{ij} = 1$ si $j$ est un successeur de $i$), où lit-on les prédécesseurs du sommet $j$ ? A. Sur la ligne $j$. B. Sur la diagonale. C. Dans la colonne $j$. D. Nulle part : il faut le graphe transposé.`,
            String.raw`Réponse C. Les 1 de la colonne $j$ repèrent les sommets $i$ tels que l'arc $(i,j)$ existe : ce sont les prédécesseurs de $j$. La ligne $j$ donne ses successeurs.`),
          qcm(String.raw`Quel est le nombre chromatique d'un cycle à 5 sommets ? A. 3. B. 2. C. 5. D. 4.`,
            String.raw`Réponse A. Avec 2 couleurs il faudrait les alterner le long du cycle, ce qui est impossible avec un nombre impair de sommets. Une coloration à 3 couleurs existe (0, 1, 0, 1, 2), donc $\chi = 3$.`),
          qcm(String.raw`L'algorithme de Welsh et Powell appliqué à un graphe $G$ utilise $k$ couleurs. Que peut-on affirmer ? A. $\chi(G) = k$. B. $\chi(G) = k - 1$. C. $\chi(G) \ge k$. D. $\chi(G) \le k$.`,
            String.raw`Réponse D. Welsh et Powell est un algorithme glouton : il fournit une coloration propre, donc un majorant de $\chi(G)$, sans garantie d'optimalité.`),
          qcm(String.raw`Graphe non orienté d'arêtes A-B, A-C, B-D, C-D, C-F, D-E. On lance un BFS depuis A, voisins traités par ordre alphabétique. Quel est l'ordre de découverte ? A. A, B, D, C, F, E. B. A, B, C, D, E, F. C. A, B, C, D, F, E. D. A, C, F, D, B, E.`,
            String.raw`Réponse C. A découvre B et C. B découvre D. C découvre F (D est déjà marqué). D découvre E. D'où A, B, C, D, F, E. La réponse A est l'ordre d'un parcours en profondeur récursif.`),
          qcm(String.raw`Dans la méthode d'exploration du cours, quel conteneur des sommets en attente donne un parcours en profondeur (DFS) ? A. Une pile (LIFO). B. Une file (FIFO). C. Une file de priorité. D. Un tableau trié par degrés.`,
            String.raw`Réponse A. Avec une pile, on explore d'abord le dernier sommet découvert : on suit un chemin jusqu'au bout. La file donne le BFS, la file de priorité sert à Dijkstra.`),
          qcm(String.raw`Graphe non orienté de sommets A, B, C, D, E, F, G et d'arêtes A-B, A-C, B-C, D-E. Combien a-t-il de composantes connexes ? A. 2. B. 3. C. 5. D. 4.`,
            String.raw`Réponse D. Les composantes sont $\{A,B,C\}$, $\{D,E\}$, $\{F\}$ et $\{G\}$ : un sommet isolé forme une composante à lui seul.`),
          qcm(String.raw`Graphe orienté pondéré d'arcs $(A,B)$ de poids 5, $(A,C)$ de poids 2, $(C,B)$ de poids 1, $(B,D)$ de poids 4, $(C,D)$ de poids 7. Quelle distance l'algorithme de Dijkstra lancé depuis A donne-t-il pour D ? A. 9. B. 7. C. 6. D. 11.`,
            String.raw`Réponse B. On marque A (0), puis C (2), qui améliore B : $2 + 1 = 3$, inférieur à 5. On marque B (3), qui améliore D : $3 + 4 = 7$, inférieur à $2 + 7 = 9$. Le chemin est A, C, B, D.`),
          qcm(String.raw`Un graphe orienté est fortement connexe si, pour tous sommets $x$ et $y$ : A. il existe un chemin de $x$ à $y$ et un chemin de $y$ à $x$. B. il existe un chemin de $x$ à $y$ ou un chemin de $y$ à $x$. C. il existe une chaîne entre $x$ et $y$. D. il existe un arc de $x$ à $y$ ou un arc de $y$ à $x$.`,
            String.raw`Réponse A. Il faut un chemin dans les deux sens. Le « ou » est le piège classique, et la réponse C définit seulement la connexité (faible).`),
          qcm(String.raw`Graphe orienté d'arcs $(A,B)$, $(B,C)$, $(C,A)$, $(C,D)$, $(D,E)$, $(E,D)$, $(E,F)$. Combien a-t-il de composantes fortement connexes ? A. 1. B. 2. C. 3. D. 4.`,
            String.raw`Réponse C. Les CFC sont $\{A,B,C\}$ (circuit A, B, C, A), $\{D,E\}$ (circuit D, E, D) et $\{F\}$ : aucun chemin ne repart de F, il forme une CFC à lui seul.`),
          qcm(String.raw`Un graphe non orienté connexe a six sommets, de degrés 2, 3, 3, 4, 4, 2. Il admet : A. un cycle eulérien. B. ni chaîne ni cycle eulérien. C. un cycle eulérien mais pas de chaîne eulérienne. D. une chaîne eulérienne mais pas de cycle eulérien.`,
            String.raw`Réponse D. Théorème d'Euler : il est connexe et a exactement 2 sommets de degré impair, donc il admet une chaîne eulérienne qui relie ces deux sommets. Pour un cycle, il faudrait tous les degrés pairs.`),
          qcm(String.raw`Un graphe orienté admet un circuit eulérien si et seulement si : A. il est connexe et tous ses sommets ont un degré total pair. B. il est fortement connexe et $\deg^+(s) = \deg^-(s)$ pour tout sommet $s$. C. il est fortement connexe. D. il a autant d'arcs que de sommets.`,
            String.raw`Réponse B. En orienté, le critère porte sur l'égalité entre arcs entrants et arcs sortants en chaque sommet, pas sur la parité, et il faut la forte connexité.`),
        ],
      },
      // ------------------------------------------------------------------ 2
      {
        t: String.raw`Étude d'un graphe orienté`,
        from: String.raw`application du cours : chapitres 2, 4, 6 et 8`,
        enonce: [
          { p: String.raw`On considère le graphe orienté $G$ de la figure, d'ordre 8. Ses 10 arcs sont : $(A,B)$, $(B,C)$, $(B,D)$, $(C,A)$, $(C,G)$, $(D,E)$, $(E,F)$, $(F,G)$, $(G,H)$, $(H,E)$.` },
          { svg: SVG_G, cap: String.raw`Le graphe orienté G` },
          { p: String.raw`Notations du cours : $\deg^+(s)$ est le nombre d'arcs sortant de $s$, $\deg^-(s)$ le nombre d'arcs entrant en $s$. Dans tous les parcours, les successeurs sont traités par ordre alphabétique.` },
        ],
        q: [
          { q: String.raw`Donne, dans un tableau, $\deg^+(s)$ et $\deg^-(s)$ pour chaque sommet. Quelle relation doivent vérifier les deux sommes ? Vérifie-la. $G$ possède-t-il une source ou un puits ?`, pts: 0.75,
            corr: [
              { list: [
                String.raw`$\deg^+$ : A = 1, B = 2, C = 2, D = 1, E = 1, F = 1, G = 1, H = 1.`,
                String.raw`$\deg^-$ : A = 1, B = 1, C = 1, D = 1, E = 2, F = 1, G = 2, H = 1.`,
              ] },
              { f: String.raw`\sum_{s} \deg^+(s) = \sum_{s} \deg^-(s) = m = 10`, n: String.raw`Chaque arc sort d'un sommet et entre dans un autre : les deux sommes valent le nombre d'arcs. Ici $1+2+2+1+1+1+1+1 = 10$ et $1+1+1+1+2+1+2+1 = 10$.` },
              { p: String.raw`Aucun sommet n'a $\deg^- = 0$ : pas de source. Aucun sommet n'a $\deg^+ = 0$ : pas de puits.` },
            ],
            crit: String.raw`Les deux lignes de degrés (0,5 ; 0,25 si une seule erreur), relation vérifiée et absence de source et de puits (0,25).` },
          { q: String.raw`Écris la matrice d'adjacence de $G$ (sommets dans l'ordre alphabétique, convention du cours : $m_{ij} = 1$ si $j$ est un successeur de $i$). Explique comment y lire $\mathrm{Succ}(C)$ et $\mathrm{Pred}(G)$, et donne ces deux ensembles.`, pts: 1,
            corr: [
              { f: String.raw`M = \begin{pmatrix} 0&1&0&0&0&0&0&0 \\ 0&0&1&1&0&0&0&0 \\ 1&0&0&0&0&0&1&0 \\ 0&0&0&0&1&0&0&0 \\ 0&0&0&0&0&1&0&0 \\ 0&0&0&0&0&0&1&0 \\ 0&0&0&0&0&0&0&1 \\ 0&0&0&0&1&0&0&0 \end{pmatrix}`, n: String.raw`Lignes et colonnes dans l'ordre A, B, C, D, E, F, G, H. Contrôle : la matrice contient 10 fois le chiffre 1, autant que d'arcs.` },
              { p: String.raw`Les successeurs de C sont les 1 de la ligne C : $\mathrm{Succ}(C) = \{A, G\}$. Les prédécesseurs de G sont les 1 de la colonne G : $\mathrm{Pred}(G) = \{C, F\}$.` },
              { warn: String.raw`La somme de la ligne $s$ redonne $\deg^+(s)$ et la somme de la colonne $s$ redonne $\deg^-(s)$ : sers-t'en pour contrôler la question 1. La matrice d'un graphe orienté n'est pas symétrique.` },
            ],
            crit: String.raw`Matrice (0,5 ; 0,25 si une seule ligne fausse), ligne pour les successeurs et colonne pour les prédécesseurs (0,25), les deux ensembles (0,25).` },
          { q: String.raw`Déroule un parcours en largeur (BFS) de $G$ depuis A : donne, étape par étape, le sommet exploré et l'état de la file, puis l'ordre de découverte des sommets. Déduis-en $\mathrm{Desc}(A)$.`, pts: 1,
            corr: [
              { p: String.raw`On marque A et on l'enfile. À chaque étape on défile un sommet et on enfile ses successeurs non marqués, par ordre alphabétique.` },
              { list: [
                String.raw`Départ : file = [A].`,
                String.raw`On explore A : on découvre B. File = [B].`,
                String.raw`On explore B : on découvre C puis D. File = [C, D].`,
                String.raw`On explore C : A est déjà marqué, on découvre G. File = [D, G].`,
                String.raw`On explore D : on découvre E. File = [G, E].`,
                String.raw`On explore G : on découvre H. File = [E, H].`,
                String.raw`On explore E : on découvre F. File = [H, F].`,
                String.raw`On explore H : E est déjà marqué. File = [F].`,
                String.raw`On explore F : G est déjà marqué. File vide, fin.`,
              ] },
              { p: String.raw`Ordre de découverte : A, B, C, D, G, E, H, F. Tous les sommets sont découverts, donc $\mathrm{Desc}(A) = \{A, B, C, D, E, F, G, H\}$ : tout sommet est accessible depuis A.` },
              { warn: String.raw`G est découvert avant E : la file est FIFO, C sort avant D. Et un sommet est marqué dès qu'il entre dans la file, sinon E serait enfilé deux fois.` },
            ],
            crit: String.raw`États successifs de la file (0,5), ordre de découverte A, B, C, D, G, E, H, F (0,25), $\mathrm{Desc}(A)$ (0,25).` },
          { q: String.raw`Le BFS précédent suffit-il pour dire que $G$ est fortement connexe ? Donne les listes de successeurs du graphe transposé $^tG$, puis détermine $\mathrm{Asc}(A)$ par un parcours de $^tG$ depuis A.`, pts: 0.75,
            corr: [
              { p: String.raw`Non. Le BFS montre seulement qu'il existe un chemin de A vers chaque sommet. Il faut aussi un chemin de chaque sommet vers A, ce que dit un parcours du graphe transposé depuis A.` },
              { p: String.raw`On inverse tous les arcs : les successeurs de $s$ dans $^tG$ sont les prédécesseurs de $s$ dans $G$ (les colonnes de la matrice).` },
              { list: [
                String.raw`$^tG$ : A : C ; B : A ; C : B ; D : B ; E : D, H ; F : E ; G : C, F ; H : G.`,
                String.raw`BFS de $^tG$ depuis A : on explore A, on découvre C. On explore C, on découvre B. On explore B : A est déjà marqué. File vide.`,
              ] },
              { p: String.raw`Donc $\mathrm{Asc}(A) = \{A, B, C\}$. Le parcours de $^tG$ ne découvre pas tous les sommets : $G$ n'est pas fortement connexe (par exemple, aucun chemin ne va de D à A).` },
            ],
            crit: String.raw`« Non » justifié (0,25), listes de $^tG$ (0,25), $\mathrm{Asc}(A)$ et conclusion sur la forte connexité (0,25).` },
          { q: String.raw`Détermine toutes les composantes fortement connexes de $G$ par la méthode du cours (descendants et ascendants).`, pts: 1.5,
            corr: [
              { f: String.raw`\mathrm{CFC}(x) = \mathrm{Desc}(x) \cap \mathrm{Asc}(x)`, n: String.raw`On calcule Desc par un parcours de $G$, Asc par un parcours de $^tG$, puis on recommence avec un sommet non encore classé.` },
              { list: [
                String.raw`Depuis A : $\mathrm{Desc}(A) = \{A,B,C,D,E,F,G,H\}$ et $\mathrm{Asc}(A) = \{A,B,C\}$, donc $\mathrm{CFC}(A) = \{A, B, C\}$.`,
                String.raw`Premier sommet non classé : D. Parcours de $G$ depuis D : D, E, F, G, H, donc $\mathrm{Desc}(D) = \{D,E,F,G,H\}$. Parcours de $^tG$ depuis D : D, B, A, C, donc $\mathrm{Asc}(D) = \{A,B,C,D\}$. Intersection : $\mathrm{CFC}(D) = \{D\}$.`,
                String.raw`Premier sommet non classé : E. Parcours de $G$ depuis E : E, F, G, H, donc $\mathrm{Desc}(E) = \{E,F,G,H\}$. Parcours de $^tG$ depuis E : E, D, H, B, G, A, C, F, donc $\mathrm{Asc}(E)$ contient tous les sommets. Intersection : $\mathrm{CFC}(E) = \{E, F, G, H\}$.`,
              ] },
              { p: String.raw`Tous les sommets sont classés. $G$ a trois composantes fortement connexes : $\{A,B,C\}$, $\{D\}$ et $\{E,F,G,H\}$. Contrôle : A, B, C, A et E, F, G, H, E sont bien des circuits.` },
              { warn: String.raw`D n'est sur aucun circuit, mais il ne disparaît pas : il forme une CFC à lui tout seul. Les CFC forment une partition des 8 sommets.` },
            ],
            crit: String.raw`0,5 par composante correcte avec ses ensembles Desc et Asc (0,25 si la composante est donnée sans justification).` },
          { q: String.raw`Dessine le graphe réduit de $G$. Indique ses sources et ses puits.`, pts: 0.5,
            corr: [
              { p: String.raw`Un sommet par CFC. On parcourt les arcs de $G$ qui relient deux CFC différentes : $(B,D)$ donne un arc de $\{A,B,C\}$ vers $\{D\}$, $(D,E)$ un arc de $\{D\}$ vers $\{E,F,G,H\}$, et $(C,G)$ un arc de $\{A,B,C\}$ vers $\{E,F,G,H\}$.` },
              { svg: SVG_GR, cap: String.raw`Graphe réduit de G : 3 sommets, 3 arcs, sans circuit` },
              { p: String.raw`Source : $\{A,B,C\}$ (aucun arc entrant). Puits : $\{E,F,G,H\}$ (aucun arc sortant). Le graphe réduit est sans circuit, comme toujours.` },
            ],
            crit: String.raw`Les trois arcs du graphe réduit (0,25), source et puits (0,25).` },
          { q: String.raw`$G$ admet-il un circuit eulérien ? Justifie avec le théorème du cours. On ajoute à $G$ les deux arcs $(E,C)$ et $(G,B)$ : le nouveau graphe $G'$ admet-il un circuit eulérien ? Si oui, donnes-en un qui part de A.`, pts: 1,
            corr: [
              { p: String.raw`Théorème : un graphe orienté admet un circuit eulérien si et seulement s'il est fortement connexe et si $\deg^+(s) = \deg^-(s)$ pour tout sommet $s$.` },
              { p: String.raw`$G$ : non. Il n'est pas fortement connexe (3 CFC), et de plus $\deg^+(B) = 2$ alors que $\deg^-(B) = 1$ (même défaut en C, E et G).` },
              { p: String.raw`$G'$ : l'arc $(E,C)$ ajoute 1 à $\deg^+(E)$ et à $\deg^-(C)$, l'arc $(G,B)$ ajoute 1 à $\deg^+(G)$ et à $\deg^-(B)$. Alors B, C, E et G ont 2 arcs entrants et 2 arcs sortants, les autres sommets 1 et 1 : les degrés sont équilibrés partout. De plus $G'$ est fortement connexe : le parcours depuis A découvre toujours tous les sommets (les arcs de $G$ sont encore là) et le parcours du transposé de $G'$ depuis A découvre A, C, B, E, G, D, H, F, donc tous les sommets. Les deux conditions sont réunies : $G'$ admet un circuit eulérien.` },
              { p: String.raw`Un circuit eulérien de $G'$ depuis A : A, B, D, E, F, G, H, E, C, G, B, C, A. Il compte 12 arcs, autant que $G'$, et chaque arc y figure une seule fois.` },
              { warn: String.raw`En orienté, on ne regarde pas la parité du degré total mais l'égalité entre arcs entrants et arcs sortants, sommet par sommet. Et cette égalité ne suffit pas : il faut aussi la forte connexité.` },
            ],
            crit: String.raw`Théorème énoncé avec ses deux conditions (0,25), « non » pour $G$ (0,25), « oui » pour $G'$ avec degrés équilibrés et forte connexité (0,25), un circuit correct de 12 arcs (0,25).` },
        ],
      },
      // ------------------------------------------------------------------ 3
      {
        t: String.raw`Tournée de livraison à vélo`,
        from: String.raw`situation concrète, dans l'esprit des examens 2022-2023 et 2024-2025 (plus court chemin pondéré)`,
        enonce: [
          { p: String.raw`Une coursière à vélo part du dépôt D pour livrer des clients situés aux points A, B, C, E, F, G et H d'un quartier. Le plan ci-dessous indique les tronçons cyclables, tous à double sens, et la durée de parcours de chacun en minutes.` },
          { svg: SVG_R, cap: String.raw`Plan du quartier : durée de chaque tronçon en minutes` },
          { p: String.raw`Tronçons et durées : D-A 12, D-B 3, A-B 4, A-C 3, A-E 5, B-E 12, C-E 11, C-F 4, C-G 12, E-G 8, F-G 3, F-H 4, G-H 6.` },
          { p: String.raw`Règles imposées : à distance égale, on marque d'abord le sommet qui vient en premier dans l'ordre alphabétique ; les voisins sont traités par ordre alphabétique.` },
        ],
        q: [
          { q: String.raw`Modélise la situation par un graphe : que représentent les sommets, les arêtes et les poids ? Le graphe est-il orienté ? Quel algorithme du cours donne les trajets les plus rapides depuis D, et pourquoi peut-on l'appliquer ici ? Pourquoi un BFS ne convient-il pas ?`, pts: 0.5,
            corr: [
              { list: [
                String.raw`Sommets : le dépôt et les 7 points de livraison (8 sommets). Arêtes : les 13 tronçons cyclables. Poids d'une arête : la durée du tronçon en minutes.`,
                String.raw`Les tronçons sont à double sens avec la même durée : le graphe est non orienté (chaque arête se lit dans les deux sens).`,
                String.raw`On cherche des plus courts chemins dans un graphe pondéré depuis un sommet unique : algorithme de Dijkstra. Il s'applique car tous les poids sont positifs.`,
                String.raw`Un BFS minimise le nombre de tronçons, pas la durée : il enverrait par exemple en A par le tronçon direct D-A (12 min) alors que D, B, A ne prend que 7 min.`,
              ] },
            ],
            crit: String.raw`Sommets, arêtes, poids et graphe non orienté (0,25), Dijkstra avec la condition des poids positifs (0,25).` },
          { q: String.raw`Applique l'algorithme de Dijkstra depuis D jusqu'à ce que tous les sommets soient marqués. Présente un tableau avec une ligne par étape : sommet marqué, puis distance provisoire $dp$ et parent de chaque sommet modifié.`, pts: 2.5,
            corr: [
              { p: String.raw`Initialisation : aucun sommet marqué, $dp(D) = 0$, $dp = \infty$ pour les autres, pas de parents. À chaque étape on marque le sommet non marqué de plus petite $dp$, puis on met à jour ses voisins non marqués si le passage par lui est strictement plus court.` },
              { dij: { from: 'D', e: E3 } },
              { p: String.raw`Détail des calculs, étape par étape :` },
              { list: [
                String.raw`Étape 1 : on marque D (0). $dp(A) = 12$, parent D. $dp(B) = 3$, parent D.`,
                String.raw`Étape 2 : on marque B (3). A : $3 + 4 = 7$, inférieur à 12, donc $dp(A) = 7$, parent B. $dp(E) = 3 + 12 = 15$, parent B.`,
                String.raw`Étape 3 : on marque A (7). $dp(C) = 7 + 3 = 10$, parent A. E : $7 + 5 = 12$, inférieur à 15, donc $dp(E) = 12$, parent A.`,
                String.raw`Étape 4 : on marque C (10). E : $10 + 11 = 21$, pas mieux que 12, inchangé. $dp(F) = 10 + 4 = 14$, parent C. $dp(G) = 10 + 12 = 22$, parent C.`,
                String.raw`Étape 5 : on marque E (12). G : $12 + 8 = 20$, inférieur à 22, donc $dp(G) = 20$, parent E.`,
                String.raw`Étape 6 : on marque F (14). G : $14 + 3 = 17$, inférieur à 20, donc $dp(G) = 17$, parent F. $dp(H) = 14 + 4 = 18$, parent F.`,
                String.raw`Étape 7 : on marque G (17). H : $17 + 6 = 23$, pas mieux que 18, inchangé.`,
                String.raw`Étape 8 : on marque H (18). Tous les sommets sont marqués, fin.`,
              ] },
              { p: String.raw`Bilan (distance, parent) : A (7, B), B (3, D), C (10, A), E (12, A), F (14, C), G (17, F), H (18, F). Ordre de marquage : D, B, A, C, E, F, G, H.` },
              { warn: String.raw`Le sommet à marquer se choisit parmi tous les sommets non marqués, pas seulement parmi les voisins du dernier marqué : à l'étape 5, c'est E (12) et non F (14), alors qu'on vient de marquer C. Et quand $dp$ change, le parent change aussi : G change trois fois de valeur et de parent (C, puis E, puis F).` },
            ],
            crit: String.raw`0,25 par étape correcte (sommet marqué et mises à jour) pour les étapes 1 à 8 (2 points), bilan des distances et des parents (0,5). Aucun point si les distances ne sont pas cumulées depuis D ou si le sommet marqué n'est pas celui de $dp$ minimale.` },
          { q: String.raw`Déduis-en le trajet le plus rapide et sa durée pour livrer E, puis G, puis H (trois livraisons indépendantes, chacune au départ de D). Explique comment tu lis les trajets dans ton tableau.`, pts: 1,
            corr: [
              { p: String.raw`On remonte les parents depuis la destination jusqu'à D, puis on inverse la liste.` },
              { list: [
                String.raw`E : parent A, parent B, parent D. Trajet D, B, A, E, durée $3 + 4 + 5 = 12$ min.`,
                String.raw`G : parent F, parent C, parent A, parent B, parent D. Trajet D, B, A, C, F, G, durée $3 + 4 + 3 + 4 + 3 = 17$ min.`,
                String.raw`H : parent F, puis comme ci-dessus. Trajet D, B, A, C, F, H, durée $3 + 4 + 3 + 4 + 4 = 18$ min.`,
              ] },
              { p: String.raw`Un seul passage de Dijkstra depuis D suffit pour toutes les destinations : les parents forment l'arborescence des plus courts chemins.` },
              { warn: String.raw`Écris le trajet dans le bon sens et la durée avec son unité. Le trajet le plus rapide vers G compte 5 tronçons alors que D, B, E, G n'en compte que 3 (mais dure 23 min).` },
            ],
            crit: String.raw`Méthode de remontée des parents (0,25), puis 0,25 par destination (trajet et durée).` },
          { q: String.raw`Le tronçon C-F est fermé pour travaux. Sans refaire tout l'algorithme, dis quels points de livraison voient leur durée minimale changer et pourquoi. Reprends ensuite Dijkstra à partir de la première étape modifiée et donne les nouvelles durées et les nouveaux trajets vers ces points.`, pts: 1,
            corr: [
              { p: String.raw`Les points concernés sont ceux dont le plus court chemin emprunte C-F, c'est-à-dire F et ses descendants dans l'arborescence des parents : F, G et H. Pour A, B, C et E, le trajet trouvé n'utilise pas C-F : il reste le plus rapide.` },
              { p: String.raw`Les étapes 1 à 3 sont inchangées. On reprend à l'étape 4, avec $dp(C) = 10$ et $dp(E) = 12$.` },
              { list: [
                String.raw`Étape 4 : on marque C (10). F n'est plus voisin de C. $dp(G) = 22$, parent C.`,
                String.raw`Étape 5 : on marque E (12). G : $12 + 8 = 20$, inférieur à 22, donc $dp(G) = 20$, parent E.`,
                String.raw`Étape 6 : on marque G (20). $dp(F) = 20 + 3 = 23$, parent G. $dp(H) = 20 + 6 = 26$, parent G.`,
                String.raw`Étape 7 : on marque F (23). H : $23 + 4 = 27$, pas mieux que 26, inchangé.`,
                String.raw`Étape 8 : on marque H (26).`,
              ] },
              { p: String.raw`Nouveaux trajets : G par D, B, A, E, G en 20 min (au lieu de 17) ; F par D, B, A, E, G, F en 23 min (au lieu de 14) ; H par D, B, A, E, G, H en 26 min (au lieu de 18).` },
            ],
            crit: String.raw`F, G et H identifiés avec la raison (0,5), nouvelles durées 23, 20 et 26 min avec les trajets (0,5 ; 0,25 si une erreur).` },
        ],
      },
      // ------------------------------------------------------------------ 4
      {
        t: String.raw`Fréquences d'un réseau d'antennes`,
        from: String.raw`situation concrète, dans l'esprit du chapitre 3 et des partiels 2022 et 2024 (Welsh et Powell)`,
        enonce: [
          { p: String.raw`Un opérateur installe 8 antennes-relais, notées A à H, dans une vallée. Deux antennes trop proches l'une de l'autre se brouillent si elles émettent sur la même fréquence. Chaque fréquence louée coûte cher : l'opérateur veut en utiliser le moins possible.` },
          { p: String.raw`Les 12 paires d'antennes trop proches sont : A-C, A-D, A-H, B-F, B-G, C-D, D-E, D-F, D-H, E-F, E-H, F-G.` },
          { p: String.raw`Les fréquences sont numérotées 0, 1, 2, ... (convention du cours pour les couleurs). À degré égal, les sommets sont rangés par ordre alphabétique.` },
        ],
        q: [
          { q: String.raw`Modélise le problème par un graphe : que représentent les sommets, les arêtes et les couleurs ? Dessine ce graphe. Quelle quantité du cours l'opérateur cherche-t-il ?`, pts: 0.75,
            corr: [
              { list: [
                String.raw`Sommets : les 8 antennes. Arête entre deux antennes : elles sont trop proches (incompatibles). Le graphe est simple et non orienté, il a 12 arêtes.`,
                String.raw`Couleur d'un sommet : la fréquence attribuée à l'antenne. Une coloration propre donne des fréquences différentes à deux antennes trop proches.`,
                String.raw`Le plus petit nombre de fréquences est le nombre chromatique $\chi(G)$.`,
              ] },
              { svg: SVG_I, cap: String.raw`Graphe des interférences (une disposition possible)` },
            ],
            crit: String.raw`Sommets, arêtes et couleurs (0,25), dessin avec les 12 arêtes (0,25), nombre chromatique (0,25).` },
          { q: String.raw`Donne le degré de chaque sommet et contrôle ton résultat par une formule du cours. Que vaut le degré maximal $\Delta(G)$ ?`, pts: 0.75,
            corr: [
              { p: String.raw`Degrés : A = 3, B = 2, C = 2, D = 5, E = 3, F = 4, G = 2, H = 3.` },
              { f: String.raw`\sum_{s} \deg(s) = 3 + 2 + 2 + 5 + 3 + 4 + 2 + 3 = 24 = 2 \times 12 = 2m`, n: String.raw`La somme des degrés vaut deux fois le nombre d'arêtes : le contrôle est bon.` },
              { p: String.raw`Le plus grand degré est celui de D : $\Delta(G) = 5$.` },
            ],
            crit: String.raw`Les 8 degrés (0,5 ; 0,25 si une erreur), contrôle par la somme et $\Delta(G) = 5$ (0,25).` },
          { q: String.raw`Applique l'algorithme de Welsh et Powell. Présente le tableau (sommet, degré, couleur) trié, détaille le passage de chaque couleur et donne le nombre de fréquences obtenu.`, pts: 2,
            corr: [
              { p: String.raw`Tri par degrés décroissants, ordre alphabétique à égalité : D (5), F (4), A (3), E (3), H (3), B (2), C (2), G (2).` },
              { list: [
                String.raw`Couleur 0 : D la reçoit. F, A, E, H sont voisins de D : non. B n'est pas voisin de D : B reçoit 0. C est voisin de D : non. G est voisin de B : non. Couleur 0 : D, B.`,
                String.raw`Couleur 1 : F la reçoit. A n'est pas voisin de F : A reçoit 1. E est voisin de F : non. H est voisin de A : non. C est voisin de A : non. G est voisin de F : non. Couleur 1 : F, A.`,
                String.raw`Couleur 2 : E la reçoit. H est voisin de E : non. C n'est pas voisin de E : C reçoit 2. G n'est voisin ni de E ni de C : G reçoit 2. Couleur 2 : E, C, G.`,
                String.raw`Couleur 3 : il reste H, qui la reçoit.`,
              ] },
              { p: String.raw`Tableau final (sommet, degré, couleur) : D, 5, 0 ; F, 4, 1 ; A, 3, 1 ; E, 3, 2 ; H, 3, 3 ; B, 2, 0 ; C, 2, 2 ; G, 2, 2. La coloration de Welsh et Powell utilise 4 fréquences.` },
              { warn: String.raw`Welsh et Powell traite une couleur à la fois : pour donner la couleur $c$ à un sommet, seuls comptent ses voisins qui ont déjà la couleur $c$. H ne peut pas prendre 2 à cause de E, et il avait déjà été refusé en 0 (à cause de D) et en 1 (à cause de A).` },
            ],
            crit: String.raw`Tableau trié par degrés décroissants (0,5 ; 0 à toute la question s'il n'est pas trié), 0,25 par couleur correcte (1 point), conclusion « 4 fréquences » (0,5).` },
          { q: String.raw`Trouve un sous-graphe complet (clique) le plus grand possible et déduis des questions précédentes un encadrement de $\chi(G)$, d'abord avec $\omega(G)$ et $\Delta(G)$, puis en utilisant le résultat de Welsh et Powell.`, pts: 1,
            corr: [
              { p: String.raw`A, D, H sont deux à deux reliés (arêtes A-D, A-H, D-H) : c'est une clique d'ordre 3. D'autres triangles existent : A, C, D ; D, E, F ; D, E, H ; B, F, G. Il n'y a pas de clique d'ordre 4 : il faudrait 4 sommets de degré au moins 3, donc pris parmi A, D, E, F, H, et parmi eux A n'est relié ni à E ni à F, alors que F et H ne sont pas reliés. Donc $\omega(G) = 3$.` },
              { f: String.raw`\omega(G) \le \chi(G) \le \Delta(G) + 1 \quad \Longrightarrow \quad 3 \le \chi(G) \le 6`, n: String.raw`Encadrement général du cours.` },
              { p: String.raw`Welsh et Powell fournit une coloration propre à 4 couleurs, donc $\chi(G) \le 4$. Finalement $3 \le \chi(G) \le 4$ : il faut au moins 3 fréquences, et 4 suffisent.` },
              { warn: String.raw`À ce stade on ne peut pas conclure : un algorithme glouton ne donne qu'un majorant, et la clique seulement un minorant.` },
            ],
            crit: String.raw`Un triangle cité avec ses trois arêtes (0,25), encadrement $3 \le \chi \le 6$ (0,25), amélioration $\chi \le 4$ par Welsh et Powell (0,25), conclusion $3 \le \chi \le 4$ (0,25).` },
          { q: String.raw`Un technicien propose le plan suivant : fréquence 0 pour D et G, fréquence 1 pour A, B et E, fréquence 2 pour C, F et H. Ce plan est-il valable ? Conclus sur la valeur de $\chi(G)$ et sur l'optimalité de Welsh et Powell.`, pts: 1,
            corr: [
              { p: String.raw`On vérifie qu'aucune des 12 arêtes ne relie deux sommets de même fréquence.` },
              { list: [
                String.raw`Fréquence 0, D et G : pas d'arête D-G.`,
                String.raw`Fréquence 1, A, B et E : pas d'arête A-B, A-E ni B-E.`,
                String.raw`Fréquence 2, C, F et H : pas d'arête C-F, C-H ni F-H.`,
              ] },
              { p: String.raw`Le plan est une coloration propre à 3 couleurs, donc $\chi(G) \le 3$. Avec la clique d'ordre 3, $\chi(G) \ge 3$. Donc $\chi(G) = 3$ : l'opérateur a besoin de 3 fréquences exactement.` },
              { p: String.raw`Welsh et Powell en a utilisé 4 : sur ce graphe, il n'est pas optimal. C'est normal pour un algorithme glouton : il fait des choix locaux sans revenir en arrière (ici, A reçoit 1 et E reçoit 2, si bien que H, voisin de D, A et E, a besoin d'une quatrième couleur). Seule une recherche exhaustive garantit l'optimum.` },
            ],
            crit: String.raw`Vérification des trois groupes (0,5), $\chi(G) = 3$ justifié par clique et coloration (0,25), Welsh et Powell non optimal car glouton (0,25).` },
        ],
      },
    ],
  },
};

})();
const G3 = (() => {
// Partiel blanc 3 de Théorie des graphes (ING2). Résultats vérifiés par work/grp/p3v/v.py.

// Dessin d'un graphe : nodes = { A: [x, y] }, edges = [[u, v, étiquette, côté, position]].
const R = 15;
const r1 = (x) => Math.round(x * 10) / 10;
function gsvg(w, h, nodes, edges, directed = false) {
  let s = `<svg viewBox="0 0 ${w} ${h}">`;
  for (const [u, v, lab, side = 1, pos = 0.5] of edges) {
    const [x1, y1] = nodes[u], [x2, y2] = nodes[v];
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    const ax = x1 + ux * R, ay = y1 + uy * R, bx = x2 - ux * R, by = y2 - uy * R;
    const ex = directed ? bx - ux * 9 : bx, ey = directed ? by - uy * 9 : by;
    s += `<line x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(ex)}" y2="${r1(ey)}" stroke="currentColor" fill="none" stroke-width="1.6"/>`;
    if (directed) {
      const px = bx - ux * 11, py = by - uy * 11;
      s += `<polygon points="${r1(bx)},${r1(by)} ${r1(px - uy * 5)},${r1(py + ux * 5)} ${r1(px + uy * 5)},${r1(py - ux * 5)}" fill="currentColor" stroke="none"/>`;
    }
    if (lab !== undefined && lab !== null) {
      const mx = x1 + (x2 - x1) * pos - uy * 12 * side, my = y1 + (y2 - y1) * pos + ux * 12 * side;
      s += `<text x="${r1(mx)}" y="${r1(my + 4.5)}" text-anchor="middle" fill="currentColor" font-size="13">${lab}</text>`;
    }
  }
  for (const [name, [x, y]] of Object.entries(nodes)) {
    s += `<circle cx="${x}" cy="${y}" r="${R}" stroke="currentColor" fill="none" stroke-width="1.6"/>`;
    s += `<text x="${x}" y="${y + 4.5}" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">${name}</text>`;
  }
  return s + '</svg>';
}

// Exercice 2 : graphe non orienté, 8 sommets, 13 arêtes.
const SVG_G = gsvg(440, 360,
  { A: [60, 50], B: [220, 50], C: [380, 50], D: [60, 190], E: [220, 190], F: [380, 190], G: [140, 315], H: [300, 315] },
  [['A', 'B'], ['B', 'C'], ['A', 'D'], ['B', 'E'], ['C', 'F'], ['D', 'E'], ['E', 'F'], ['A', 'E'], ['B', 'F'], ['D', 'G'], ['E', 'G'], ['E', 'H'], ['F', 'H']]);

// Exercice 3 : réseau de serveurs, graphe orienté, 8 sommets, 11 arcs.
const SVG_R = gsvg(540, 290,
  { A: [40, 145], B: [135, 145], C: [225, 55], D: [225, 235], E: [340, 55], F: [420, 145], G: [340, 235], H: [500, 235] },
  [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'B'], ['C', 'E'], ['D', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'E'], ['F', 'H'], ['G', 'H']], true);

// Exercice 3, corrigé : graphe réduit.
const SVG_RED = gsvg(460, 70,
  { 'C1': [50, 35], 'C2': [170, 35], 'C3': [290, 35], 'C4': [410, 35] },
  [['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4']], true);

// Exercice 4 : donjon, graphe non orienté. Sans poids puis avec poids.
const N4 = { A: [45, 150], B: [170, 45], C: [170, 150], D: [170, 255], E: [310, 45], F: [310, 150], G: [310, 255], H: [435, 150] };
const E4 = [['A', 'B', 2, -1], ['A', 'C', 5, 1], ['A', 'D', 9, 1], ['B', 'C', 2, 1], ['B', 'E', 6, 1], ['C', 'D', 3, 1], ['C', 'E', 3, 1], ['C', 'F', 7, -1],
  ['D', 'G', 8, -1], ['E', 'F', 2, -1], ['E', 'H', 9, -1], ['F', 'H', 4, 1], ['F', 'G', 1, -1], ['G', 'H', 2, 1]];
const SVG_D0 = gsvg(480, 300, N4, E4.map(([u, v]) => [u, v]));
const SVG_D1 = gsvg(480, 300, N4, E4);

const qcm = (q, lettre, why) => ({
  q, pts: 0.25,
  corr: [{ p: String.raw`Réponse ${lettre}. ` + why }],
  crit: String.raw`0,25 pour la bonne lettre.`,
});

return {
  'gr-partiel3': {
    chapter: 'gr',
    td: 'Partiel blanc 3',
    title: String.raw`Coloration, serveurs en réseau et donjon à traverser`,
    intro: String.raw`Sujet d'1 h 30, sans calculatrice ni document, sur tout le programme sauf les flots. Un QCM de cours sur 3 points, un exercice d'application sur 6,5 points, puis deux situations concrètes à modéliser par un graphe avant de choisir l'algorithme du cours (5,5 et 5 points). Quand un ordre de traitement compte, la règle est toujours l'ordre alphabétique.`,
    duree: 90,
    calc: false,
    exos: [
      // ------------------------------------------------------------------ 1
      {
        t: String.raw`Questions de cours (QCM)`,
        from: String.raw`questions de cours, tous les chapitres au programme`,
        enonce: [
          { p: String.raw`Douze questions, une seule bonne réponse par question. Chaque bonne réponse rapporte 0,25 point, une mauvaise réponse n'enlève rien. Note seulement la lettre choisie.` },
        ],
        q: [
          qcm(String.raw`Un graphe simple non orienté (sans boucle ni arête multiple) d'ordre 6 possède au maximum : A. 12 arêtes. B. 15 arêtes. C. 30 arêtes. D. 36 arêtes.`,
            'B', String.raw`Chaque paire de sommets porte au plus une arête : $\frac{n(n-1)}{2} = \frac{6 \times 5}{2} = 15$. C'est le graphe complet $K_6$.`),
          qcm(String.raw`Dans la matrice d'adjacence d'un graphe simple non orienté, la somme des coefficients de la ligne du sommet $s$ est égale : A. à la taille du graphe. B. à l'ordre du graphe. C. au degré de $s$. D. au nombre de composantes connexes.`,
            'C', String.raw`La ligne de $s$ contient un 1 par voisin de $s$ et des 0 ailleurs : la somme compte les voisins, donc le degré de $s$.`),
          qcm(String.raw`L'algorithme de Welsh et Powell : A. donne toujours une coloration propre, sans garantie d'utiliser le nombre minimal de couleurs. B. donne toujours une coloration avec exactement $\chi(G)$ couleurs. C. teste toutes les colorations possibles. D. ne s'applique qu'aux graphes complets.`,
            'A', String.raw`C'est un algorithme glouton : il est rapide et la coloration obtenue est toujours propre, mais la solution optimale n'est pas garantie. Seul l'algorithme exhaustif la garantit.`),
          qcm(String.raw`Un graphe $G$ contient 4 sommets deux à deux adjacents et son plus grand degré vaut 5. Sans autre information, on peut affirmer : A. $\chi(G) = 4$. B. $\chi(G) = 5$. C. $4 \le \chi(G) \le 6$. D. $\chi(G) \ge 6$.`,
            'C', String.raw`Les 4 sommets deux à deux adjacents exigent 4 couleurs différentes, et $\chi(G) \le \Delta(G) + 1 = 6$. L'encadrement $\omega(G) \le \chi(G) \le \Delta(G) + 1$ ne donne rien de plus précis.`),
          qcm(String.raw`Les conteneurs utilisés par le parcours en largeur (BFS) et par le parcours en profondeur (DFS) sont, dans cet ordre : A. une pile, une file. B. une file, une pile. C. une file de priorité, une file. D. une pile, une file de priorité.`,
            'B', String.raw`BFS : file (premier entré, premier sorti). DFS : pile (dernier entré, premier sorti), explicite ou pile d'appels de la récursivité. La file de priorité est le conteneur de Dijkstra.`),
          qcm(String.raw`Dans un graphe non pondéré, un BFS lancé depuis un sommet $s$ découvre les sommets : A. par ordre alphabétique. B. par degrés décroissants. C. dans un ordre quelconque. D. par distance croissante à $s$, comptée en nombre d'arêtes.`,
            'D', String.raw`Le BFS explore tous les chemins au même rythme : d'abord les sommets à 1 arête de $s$, puis ceux à 2 arêtes, etc. C'est pour cela qu'il donne les plus courts chemins en nombre d'arêtes.`),
          qcm(String.raw`Pour trouver toutes les composantes connexes d'un graphe non orienté, on : A. relance un parcours (BFS ou DFS) depuis un sommet non encore marqué, tant qu'il en reste. B. applique Dijkstra depuis chaque sommet. C. trie les sommets par degrés décroissants. D. construit le graphe transposé.`,
            'A', String.raw`Un parcours marque exactement la composante connexe de son sommet de départ. Le nombre de lancements nécessaires est le nombre de composantes connexes.`),
          qcm(String.raw`À chaque étape de l'algorithme de Dijkstra, le sommet que l'on marque est : A. le sommet en tête de la file. B. le successeur le plus proche du dernier sommet marqué. C. le sommet de plus petite distance provisoire parmi tous les sommets non marqués. D. le sommet non marqué de plus grand degré.`,
            'C', String.raw`Le sommet $s_{\min}$ se choisit parmi tous les sommets non marqués, pas seulement parmi les successeurs du dernier sommet marqué. Sa distance provisoire devient alors définitive.`),
          qcm(String.raw`Dans un graphe orienté, la composante fortement connexe d'un sommet $x$ est : A. $\mathrm{Desc}(x) \cup \mathrm{Asc}(x)$. B. $\mathrm{Desc}(x)$. C. $\mathrm{Succ}(x) \cap \mathrm{Pred}(x)$. D. $\mathrm{Desc}(x) \cap \mathrm{Asc}(x)$.`,
            'D', String.raw`$y$ est dans $\mathrm{CFC}(x)$ si et seulement s'il existe un chemin de $x$ à $y$ (descendant) et un chemin de $y$ à $x$ (ascendant). $\mathrm{Asc}(x)$ s'obtient par un BFS sur le graphe transposé.`),
          qcm(String.raw`Le graphe réduit d'un graphe orienté $G$ : A. peut contenir un circuit. B. est toujours sans circuit. C. a toujours le même ordre que $G$. D. est toujours fortement connexe.`,
            'B', String.raw`Un circuit passant par plusieurs CFC les rendrait mutuellement accessibles : elles ne formeraient qu'une seule CFC. Son ordre est le nombre de CFC de $G$.`),
          qcm(String.raw`Un graphe non orienté connexe a pour degrés 2, 3, 3, 4, 4, 4. Il admet : A. un cycle eulérien. B. ni chaîne eulérienne ni cycle eulérien. C. on ne peut pas conclure sans le dessin. D. une chaîne eulérienne mais pas de cycle eulérien.`,
            'D', String.raw`Il est connexe et a exactement 2 sommets de degré impair : d'après le théorème d'Euler, il admet une chaîne eulérienne entre ces deux sommets. Un cycle eulérien exigerait que tous les degrés soient pairs.`),
          qcm(String.raw`Un graphe orienté admet un circuit eulérien si et seulement si : A. il est fortement connexe et $\deg^+(s) = \deg^-(s)$ pour tout sommet $s$. B. il est connexe et tous ses degrés sont pairs. C. il possède exactement une source et un puits. D. il est sans circuit.`,
            'A', String.raw`En orienté, le critère n'est pas la parité : il faut autant d'arcs entrants que d'arcs sortants en chaque sommet, et la forte connexité.`),
        ],
      },
      // ------------------------------------------------------------------ 2
      {
        t: String.raw`Degrés, coloration et parcours eulérien d'un graphe`,
        from: String.raw`dans l'esprit des chapitres 3, 4 et 8 du cours`,
        enonce: [
          { p: String.raw`On considère le graphe non orienté $G$ ci-dessous, de sommets A, B, C, D, E, F, G, H.` },
          { svg: SVG_G, cap: String.raw`Le graphe G` },
          { p: String.raw`Liste des arêtes, pour lever toute ambiguïté : A-B, A-D, A-E, B-C, B-E, B-F, C-F, D-E, D-G, E-F, E-G, E-H, F-H.` },
          { p: String.raw`Règle de départage pour tout l'exercice : à égalité, on traite les sommets dans l'ordre alphabétique.` },
        ],
        q: [
          { q: String.raw`Donne l'ordre et la taille de $G$, puis le degré de chaque sommet. Énonce le lemme des poignées de main et vérifie-le sur $G$.`, pts: 1,
            corr: [
              { p: String.raw`Ordre : $n = 8$ sommets. Taille : $m = 13$ arêtes.` },
              { list: [
                String.raw`$\deg(A) = 3$ (B, D, E) ; $\deg(B) = 4$ (A, C, E, F) ; $\deg(C) = 2$ (B, F) ; $\deg(D) = 3$ (A, E, G).`,
                String.raw`$\deg(E) = 6$ (A, B, D, F, G, H) ; $\deg(F) = 4$ (B, C, E, H) ; $\deg(G) = 2$ (D, E) ; $\deg(H) = 2$ (E, F).`,
              ] },
              { p: String.raw`Lemme des poignées de main : dans un graphe non orienté, la somme des degrés vaut deux fois le nombre d'arêtes, car chaque arête compte une fois pour chacune de ses deux extrémités.` },
              { f: String.raw`\sum_{s \in S} \deg(s) = 3 + 4 + 2 + 3 + 6 + 4 + 2 + 2 = 26 = 2 \times 13 = 2m` },
            ],
            crit: String.raw`Ordre et taille (0,25), les 8 degrés justes (0,5), lemme énoncé et vérifié (0,25).` },
          { q: String.raw`Applique un parcours en largeur (BFS) depuis A : donne l'ordre de découverte des sommets et l'état de la file après chaque retrait. Le graphe $G$ est-il connexe ?`, pts: 1,
            corr: [
              { p: String.raw`On marque un sommet dès sa découverte, on enfile les voisins non marqués dans l'ordre alphabétique.` },
              { list: [
                String.raw`Départ : file = [A].`,
                String.raw`On retire A, on découvre B, D, E : file = [B, D, E].`,
                String.raw`On retire B, on découvre C, F : file = [D, E, C, F].`,
                String.raw`On retire D, on découvre G : file = [E, C, F, G].`,
                String.raw`On retire E, on découvre H : file = [C, F, G, H].`,
                String.raw`On retire C, F, G puis H sans rien découvrir : la file est vide.`,
              ] },
              { p: String.raw`Ordre de découverte : A, B, D, E, C, F, G, H. Le parcours lancé depuis A découvre les 8 sommets : il existe une chaîne entre A et tout autre sommet, donc $G$ est connexe (une seule composante connexe).` },
              { warn: String.raw`« Aucun sommet n'est isolé » ne prouve pas la connexité. L'argument attendu est : un seul parcours découvre tous les sommets.` },
            ],
            crit: String.raw`Ordre de découverte A, B, D, E, C, F, G, H (0,5), file correcte (0,25), conclusion justifiée par le parcours (0,25).` },
          { q: String.raw`Applique l'algorithme de Welsh et Powell à $G$. Présente le tableau des sommets triés avec leur degré et leur couleur, et indique le nombre de couleurs utilisées.`, pts: 1.5,
            corr: [
              { p: String.raw`Tri par degrés décroissants, ordre alphabétique à égalité : E (6), B (4), F (4), A (3), D (3), C (2), G (2), H (2).` },
              { list: [
                String.raw`Couleur 1 : E. B, F, A, D sont voisins de E : refusés. C n'est pas voisin de E : couleur 1. G et H sont voisins de E : refusés. Couleur 1 = E, C.`,
                String.raw`Couleur 2 : B. F et A sont voisins de B : refusés. D n'est pas voisin de B : couleur 2. G est voisin de D : refusé. H n'est voisin ni de B ni de D : couleur 2. Couleur 2 = B, D, H.`,
                String.raw`Couleur 3 : F. A n'est pas voisin de F : couleur 3. G n'est voisin ni de F ni de A : couleur 3. Couleur 3 = F, A, G.`,
              ] },
              { p: String.raw`Tableau final (sommet, degré, couleur) : E, 6, 1 ; B, 4, 2 ; F, 4, 3 ; A, 3, 3 ; D, 3, 2 ; C, 2, 1 ; G, 2, 3 ; H, 2, 2. Welsh et Powell utilise 3 couleurs.` },
              { p: String.raw`Contrôle : aucune arête ne relie deux sommets de même couleur (E et C non adjacents ; B, D, H deux à deux non adjacents ; F, A, G deux à deux non adjacents).` },
              { warn: String.raw`Welsh et Powell traite une couleur à la fois : seul un voisin déjà coloré avec la couleur en cours empêche de la donner. Ne passe pas à la couleur suivante avant d'avoir parcouru toute la liste triée.` },
            ],
            crit: String.raw`Liste triée par degrés décroissants avec la règle de départage (0,5), les trois classes de couleurs justes (0,75), nombre de couleurs (0,25).` },
          { q: String.raw`Détermine le nombre chromatique $\chi(G)$. Justifie.`, pts: 0.75,
            corr: [
              { p: String.raw`Majoration : la question précédente donne une coloration propre à 3 couleurs, donc $\chi(G) \le 3$.` },
              { p: String.raw`Minoration : A, B et E sont deux à deux adjacents (arêtes A-B, A-E, B-E). Ce triangle exige 3 couleurs différentes, donc $\chi(G) \ge 3$.` },
              { f: String.raw`\chi(G) = 3` },
              { warn: String.raw`« Welsh et Powell trouve 3 couleurs, donc $\chi(G) = 3$ » ne suffit pas : l'algorithme est glouton et ne garantit pas l'optimum. Il faut aussi l'argument du triangle.` },
            ],
            crit: String.raw`Majoration par la coloration trouvée (0,25), minoration par un triangle nommé (0,25), conclusion (0,25).` },
          { q: String.raw`Le graphe $G$ admet-il un cycle eulérien ? Une chaîne eulérienne ? Justifie avec le théorème d'Euler.`, pts: 0.75,
            corr: [
              { p: String.raw`Théorème d'Euler : un graphe non orienté admet une chaîne eulérienne si et seulement s'il est connexe et possède 0 ou 2 sommets de degré impair. Avec 0 sommet de degré impair, c'est un cycle eulérien.` },
              { p: String.raw`$G$ est connexe (question 2). Ses sommets de degré impair sont A (3) et D (3) : il y en a exactement 2.` },
              { p: String.raw`Conclusion : $G$ n'admet pas de cycle eulérien (tous les degrés ne sont pas pairs), mais il admet une chaîne eulérienne, dont les extrémités sont obligatoirement A et D.` },
            ],
            crit: String.raw`Théorème cité avec la connexité (0,25), sommets de degré impair A et D (0,25), les deux conclusions (0,25).` },
          { q: String.raw`Construis une chaîne eulérienne de $G$ : donne la suite des sommets parcourus et vérifie qu'elle contient le bon nombre d'arêtes.`, pts: 1,
            corr: [
              { p: String.raw`On part d'un sommet de degré impair (A) et on doit finir sur l'autre (D). Une solution possible :` },
              { f: String.raw`A - B - C - F - B - E - A - D - E - F - H - E - G - D` },
              { p: String.raw`Arêtes utilisées dans l'ordre : A-B, B-C, C-F, F-B, B-E, E-A, A-D, D-E, E-F, F-H, H-E, E-G, G-D. Cela fait 13 arêtes, toutes différentes : chaque arête de $G$ est parcourue une fois et une seule.` },
              { p: String.raw`D'autres chaînes conviennent. Pour te corriger : ta suite doit compter 14 sommets (13 arêtes), commencer en A et finir en D (ou l'inverse), et ne répéter aucune arête.` },
              { warn: String.raw`Une chaîne eulérienne passe une seule fois par chaque arête, mais elle peut repasser par un sommet : ici E est traversé trois fois.` },
            ],
            crit: String.raw`Extrémités A et D (0,25), chaîne valide sans arête répétée ni oubliée (0,5), contrôle des 13 arêtes (0,25).` },
          { q: String.raw`Quelle arête de $G$ faut-il supprimer pour que le graphe obtenu admette un cycle eulérien ? Justifie.`, pts: 0.5,
            corr: [
              { p: String.raw`Supprimer une arête diminue de 1 le degré de ses deux extrémités. Pour que tous les degrés deviennent pairs, il faut changer la parité de A et de D et d'aucun autre sommet : la seule arête possible est A-D.` },
              { p: String.raw`Sans A-D : $\deg(A) = 2$ et $\deg(D) = 2$, tous les degrés sont pairs, et le graphe reste connexe (A reste relié à B et E, D reste relié à E et G). Il admet donc un cycle eulérien, par exemple A - B - C - F - B - E - F - H - E - G - D - E - A (12 arêtes).` },
            ],
            crit: String.raw`Arête A-D (0,25), justification par la parité des degrés et la connexité conservée (0,25).` },
        ],
      },
      // ------------------------------------------------------------------ 3
      {
        t: String.raw`Un réseau de serveurs à liaisons à sens unique`,
        from: String.raw`dans l'esprit du chapitre 6 (exercices 10 et 11) et des questions de modélisation des annales`,
        enonce: [
          { p: String.raw`Huit serveurs d'une entreprise, notés A à H, se transmettent des messages par des liaisons à sens unique. Un message peut être relayé de serveur en serveur. Le tableau des liaisons directes est le suivant :` },
          { list: [
            String.raw`A envoie vers B. B envoie vers C. C envoie vers D et E. D envoie vers B et G.`,
            String.raw`E envoie vers F. F envoie vers G et H. G envoie vers E et H. H n'envoie vers aucun serveur.`,
          ] },
          { svg: SVG_R, cap: String.raw`Le réseau : une flèche de X vers Y signifie que X peut envoyer directement un message à Y` },
          { p: String.raw`L'administratrice se demande si n'importe quel serveur peut faire parvenir un message à n'importe quel autre. Règle de départage pour tout l'exercice : ordre alphabétique.` },
        ],
        q: [
          { q: String.raw`Modélise la situation par un graphe : que représentent les sommets et les liens, le graphe est-il orienté, quels sont son ordre et sa taille ? Quelle propriété du graphe traduit la question de l'administratrice ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Sommets : les 8 serveurs. Arc $(X, Y)$ : X peut envoyer directement un message à Y.`,
                String.raw`Le graphe est orienté, car une liaison ne fonctionne que dans un sens (la relation n'est pas symétrique). Il n'est pas pondéré.`,
                String.raw`Ordre 8, taille 11 (11 arcs).`,
              ] },
              { p: String.raw`Un message relayé de serveur en serveur suit un chemin du graphe. « Tout serveur peut joindre tout autre » signifie : quels que soient deux sommets $x$ et $y$, il existe un chemin de $x$ à $y$. C'est la définition d'un graphe fortement connexe.` },
              { warn: String.raw`La connexité (sans tenir compte du sens des arcs) ne suffit pas : ce graphe est connexe, et pourtant tu vas montrer qu'il n'est pas fortement connexe.` },
            ],
            crit: String.raw`Sommets et arcs définis (0,25), orienté avec justification (0,25), ordre 8 et taille 11 (0,25), forte connexité nommée et définie (0,25).` },
          { q: String.raw`Lance un BFS sur $G$ depuis A : donne l'ordre de découverte des sommets. Que vaut $\mathrm{Desc}(A)$ ? Ce seul parcours permet-il de conclure ?`, pts: 0.75,
            corr: [
              { list: [
                String.raw`File = [A]. On retire A, on découvre B : file = [B].`,
                String.raw`On retire B, on découvre C : file = [C].`,
                String.raw`On retire C, on découvre D, E : file = [D, E].`,
                String.raw`On retire D (B déjà marqué), on découvre G : file = [E, G].`,
                String.raw`On retire E, on découvre F : file = [G, F].`,
                String.raw`On retire G (E déjà marqué), on découvre H : file = [F, H]. Puis F et H ne découvrent rien.`,
              ] },
              { p: String.raw`Ordre de découverte : A, B, C, D, E, G, F, H. Donc $\mathrm{Desc}(A) = \{A, B, C, D, E, F, G, H\}$ : A peut joindre tous les serveurs.` },
              { p: String.raw`On ne peut pas conclure : ce parcours montre seulement que tous les sommets sont des descendants de A. Il reste à savoir si A est accessible depuis tous les sommets.` },
            ],
            crit: String.raw`Ordre A, B, C, D, E, G, F, H (0,5), « on ne peut pas conclure » avec la raison (0,25).` },
          { q: String.raw`Donne les listes de successeurs du graphe transposé $^tG$, puis lance un BFS sur $^tG$ depuis A. Conclus : le réseau répond-il au souhait de l'administratrice ?`, pts: 1,
            corr: [
              { p: String.raw`Dans $^tG$, tous les arcs sont inversés : les successeurs d'un sommet dans $^tG$ sont ses prédécesseurs dans $G$.` },
              { list: [
                String.raw`A : aucun. B : A, D. C : B. D : C.`,
                String.raw`E : C, G. F : E. G : D, F. H : F, G.`,
              ] },
              { p: String.raw`BFS sur $^tG$ depuis A : A n'a aucun successeur dans $^tG$, le parcours s'arrête tout de suite. $\mathrm{Asc}(A) = \{A\}$.` },
              { p: String.raw`Le second parcours ne découvre pas tous les sommets : le graphe n'est pas fortement connexe. Concrètement, aucun serveur ne peut envoyer de message à A. Le réseau ne répond pas au souhait de l'administratrice.` },
            ],
            crit: String.raw`Transposé juste, 11 arcs (0,5), BFS sur le transposé et $\mathrm{Asc}(A)$ (0,25), conclusion (0,25).` },
          { q: String.raw`Détermine toutes les composantes fortement connexes du graphe par la méthode du cours (descendants, ascendants, intersection).`, pts: 1.5,
            corr: [
              { p: String.raw`Méthode : $\mathrm{CFC}(x) = \mathrm{Desc}(x) \cap \mathrm{Asc}(x)$, avec $\mathrm{Desc}(x)$ par un BFS sur $G$ et $\mathrm{Asc}(x)$ par un BFS sur $^tG$. On recommence avec un sommet pas encore classé.` },
              { list: [
                String.raw`Sommet A : $\mathrm{Desc}(A)$ = tous les sommets, $\mathrm{Asc}(A) = \{A\}$. Donc $\mathrm{CFC}(A) = \{A\}$.`,
                String.raw`Sommet B : BFS sur $G$ : B, C, D, E, G, F, H, donc $\mathrm{Desc}(B) = \{B, C, D, E, F, G, H\}$. BFS sur $^tG$ : B, A, D, C, donc $\mathrm{Asc}(B) = \{A, B, C, D\}$. Intersection : $\mathrm{CFC}(B) = \{B, C, D\}$.`,
                String.raw`Sommet E : BFS sur $G$ : E, F, G, H, donc $\mathrm{Desc}(E) = \{E, F, G, H\}$. BFS sur $^tG$ : E, C, G, B, D, F, A, donc $\mathrm{Asc}(E) = \{A, B, C, D, E, F, G\}$. Intersection : $\mathrm{CFC}(E) = \{E, F, G\}$.`,
                String.raw`Sommet H : H n'a aucun successeur, $\mathrm{Desc}(H) = \{H\}$. Donc $\mathrm{CFC}(H) = \{H\}$.`,
              ] },
              { p: String.raw`Le graphe a 4 composantes fortement connexes : $\{A\}$, $\{B, C, D\}$, $\{E, F, G\}$ et $\{H\}$. Contrôle : elles forment une partition des 8 sommets, et B, C, D sont bien sur un même circuit (B, C, D, B), de même que E, F, G (E, F, G, E).` },
              { warn: String.raw`Un sommet qui n'est sur aucun circuit (ici A et H) forme une composante fortement connexe à lui tout seul. Ne l'oublie pas dans la liste.` },
            ],
            crit: String.raw`Méthode Desc, Asc, intersection écrite (0,5), les deux composantes de 3 sommets (0,5), les deux composantes d'un sommet (0,25), bilan de 4 composantes (0,25).` },
          { q: String.raw`Dessine le graphe réduit. Indique les composantes sources et les composantes puits.`, pts: 0.5,
            corr: [
              { p: String.raw`Notons $C_1 = \{A\}$, $C_2 = \{B, C, D\}$, $C_3 = \{E, F, G\}$, $C_4 = \{H\}$. On garde un arc entre deux composantes dès qu'un arc de $G$ va de l'une à l'autre : A vers B donne $C_1 \to C_2$ ; C vers E et D vers G donnent $C_2 \to C_3$ ; F vers H et G vers H donnent $C_3 \to C_4$.` },
              { svg: SVG_RED, cap: String.raw`Graphe réduit : C1 contient A ; C2 contient B, C, D ; C3 contient E, F, G ; C4 contient H` },
              { p: String.raw`Source (aucun arc entrant) : $C_1 = \{A\}$. Puits (aucun arc sortant) : $C_4 = \{H\}$. Le graphe réduit est sans circuit, comme toujours.` },
            ],
            crit: String.raw`Graphe réduit à 4 sommets et 3 arcs (0,25), source et puits (0,25).` },
          { q: String.raw`L'administratrice ne peut installer qu'une seule liaison à sens unique supplémentaire. Laquelle rend le réseau fortement connexe ? Justifie qu'elle convient et que c'est la seule possible.`, pts: 0.75,
            corr: [
              { p: String.raw`C'est la seule possible : H n'a aucun successeur, il faut donc un arc qui part de H, sinon H ne peut joindre personne. A n'a aucun prédécesseur, il faut donc un arc qui arrive en A, sinon personne ne peut joindre A. Avec un seul arc, c'est forcément l'arc $(H, A)$.` },
              { p: String.raw`Elle convient : on sait que tout sommet est un descendant de A ($\mathrm{Desc}(A)$ = tous les sommets) et que tout sommet a H pour descendant (un BFS sur $^tG$ depuis H découvre les 8 sommets). Pour deux serveurs $x$ et $y$ quelconques : chemin de $x$ à H, puis arc $(H, A)$, puis chemin de A à $y$. Il existe donc un chemin de $x$ à $y$ : le graphe est fortement connexe.` },
              { p: String.raw`Réponse : une liaison de H vers A. Dans le graphe réduit, cela revient à relier le puits à la source, ce qui crée un circuit passant par toutes les composantes : elles fusionnent en une seule.` },
            ],
            crit: String.raw`Arc de H vers A (0,25), unicité par « H sans successeur, A sans prédécesseur » (0,25), preuve de la forte connexité (0,25).` },
        ],
      },
      // ------------------------------------------------------------------ 4
      {
        t: String.raw`Traverser un donjon : le moins de portes, puis le moins de dégâts`,
        from: String.raw`dans l'esprit des activités 9 et 10 (les limites du BFS, recherche d'itinéraires)`,
        enonce: [
          { p: String.raw`Dans un jeu vidéo, un donjon comporte huit salles notées A à H. Le héros entre par la salle A et doit atteindre la salle du trésor H. Chaque trait du plan est une porte entre deux salles, franchissable dans les deux sens.` },
          { svg: SVG_D0, cap: String.raw`Plan du donjon (partie 1)` },
          { p: String.raw`Liste des portes : A-B, A-C, A-D, B-C, B-E, C-D, C-E, C-F, D-G, E-F, E-H, F-G, F-H, G-H.` },
          { p: String.raw`Partie 1 (questions 1 et 2) : le héros veut franchir le moins de portes possible.` },
          { p: String.raw`Partie 2 (questions 3 à 5) : chaque porte est maintenant piégée. La franchir fait perdre un nombre de points de vie indiqué à côté de la porte, le même dans les deux sens. Le héros veut perdre le moins de points de vie possible.` },
          { svg: SVG_D1, cap: String.raw`Plan du donjon avec les points de vie perdus à chaque porte (partie 2)` },
          { p: String.raw`Points de vie perdus par porte : A-B 2, A-C 5, A-D 9, B-C 2, B-E 6, C-D 3, C-E 3, C-F 7, D-G 8, E-F 2, E-H 9, F-G 1, F-H 4, G-H 2.` },
          { p: String.raw`Règle de départage pour tout l'exercice : ordre alphabétique.` },
        ],
        q: [
          { q: String.raw`Partie 1. Modélise le donjon par un graphe (sommets, liens, orienté ou non, pondéré ou non). Quel algorithme du cours donne un itinéraire de A à H avec le moins de portes possible, et quel conteneur utilise-t-il ?`, pts: 0.75,
            corr: [
              { list: [
                String.raw`Sommets : les 8 salles. Arête entre deux salles : une porte les relie.`,
                String.raw`Graphe non orienté (une porte se franchit dans les deux sens) et non pondéré dans la partie 1. Ordre 8, taille 14.`,
              ] },
              { p: String.raw`Le moins de portes = un plus court chemin en nombre d'arêtes dans un graphe non pondéré : c'est le parcours en largeur (BFS) depuis A, avec une file. Il découvre les sommets par distance croissante en nombre d'arêtes.` },
            ],
            crit: String.raw`Modélisation complète (0,25), BFS avec la raison (0,25), file (0,25).` },
          { q: String.raw`Applique cet algorithme depuis A : donne la file après chaque retrait, l'ordre de découverte et le parent de chaque sommet. Déduis-en l'itinéraire obtenu de A à H et son nombre de portes.`, pts: 1.25,
            corr: [
              { list: [
                String.raw`File = [A].`,
                String.raw`On retire A, on découvre B, C, D (parent A) : file = [B, C, D].`,
                String.raw`On retire B, on découvre E (parent B) : file = [C, D, E].`,
                String.raw`On retire C, on découvre F (parent C) : file = [D, E, F].`,
                String.raw`On retire D, on découvre G (parent D) : file = [E, F, G].`,
                String.raw`On retire E, on découvre H (parent E) : file = [F, G, H]. H est découvert, on peut s'arrêter.`,
              ] },
              { p: String.raw`Ordre de découverte : A, B, C, D, E, F, G, H. Parents : B, C, D ont pour parent A ; E a pour parent B ; F a pour parent C ; G a pour parent D ; H a pour parent E.` },
              { p: String.raw`On remonte les parents depuis H : H, E, B, A. Itinéraire : A - B - E - H, soit 3 portes. C'est le minimum : les seuls voisins de H sont E, F et G, tous à 2 portes de A.` },
              { p: String.raw`D'autres itinéraires à 3 portes existent (A - C - F - H par exemple). Avec la règle alphabétique, le BFS fournit A - B - E - H.` },
              { warn: String.raw`Dans un BFS, un sommet est marqué dès sa découverte, pas quand il sort de la file. Sinon C serait enfilé deux fois (par A puis par B) et les parents seraient faux.` },
            ],
            crit: String.raw`File et ordre de découverte (0,5), parents (0,25), itinéraire A - B - E - H lu en remontant les parents (0,25), 3 portes (0,25).` },
          { q: String.raw`Partie 2. Explique pourquoi l'algorithme précédent ne convient plus. Quel algorithme faut-il utiliser, et à quelle condition sur les poids est-il valable ?`, pts: 0.5,
            corr: [
              { p: String.raw`Le BFS compte les arêtes et ignore les poids : il minimise le nombre de portes, pas la somme des points de vie perdus. Or un chemin avec plus d'arêtes peut coûter moins cher. Exemple : la porte directe A-C coûte 5, alors que A - B - C coûte $2 + 2 = 4$. L'itinéraire du BFS, A - B - E - H, coûte $2 + 6 + 9 = 17$.` },
              { p: String.raw`Le graphe est maintenant pondéré : il faut l'algorithme de Dijkstra, qui explore par distance pondérée croissante et autorise l'amélioration des distances provisoires. Il est valable parce que tous les poids sont positifs ou nuls.` },
            ],
            crit: String.raw`Le BFS ignore les poids, avec un exemple chiffré (0,25), Dijkstra et poids positifs ou nuls (0,25).` },
          { q: String.raw`Applique cet algorithme depuis A jusqu'à ce que H soit marqué. À chaque étape, indique le sommet marqué, puis les distances provisoires et les parents modifiés.`, pts: 2,
            corr: [
              { p: String.raw`Notations du cours : $dp(s)$ distance provisoire, un sommet marqué a une distance définitive. À chaque étape on marque le sommet non marqué de plus petite $dp$ (ordre alphabétique à égalité) et on ne met à jour que ses voisins non marqués, seulement si c'est strictement mieux.` },
              { dij: { from: 'A', e: E4 } },
              { p: String.raw`Détail des calculs, étape par étape :` },
              { list: [
                String.raw`Initialisation : $dp(A) = 0$, $dp = \infty$ pour les autres, aucun sommet marqué.`,
                String.raw`Étape 1 : on marque A (0). $dp(B) = 2$, $dp(C) = 5$, $dp(D) = 9$, parent A pour les trois.`,
                String.raw`Étape 2 : on marque B (2). C : $2 + 2 = 4 \lt 5$, donc $dp(C) = 4$, parent B. E : $2 + 6 = 8$, donc $dp(E) = 8$, parent B.`,
                String.raw`Étape 3 : on marque C (4). D : $4 + 3 = 7 \lt 9$, donc $dp(D) = 7$, parent C. E : $4 + 3 = 7 \lt 8$, donc $dp(E) = 7$, parent C. F : $4 + 7 = 11$, donc $dp(F) = 11$, parent C.`,
                String.raw`Étape 4 : D et E sont à égalité (7), on marque D (ordre alphabétique). G : $7 + 8 = 15$, donc $dp(G) = 15$, parent D.`,
                String.raw`Étape 5 : on marque E (7). F : $7 + 2 = 9 \lt 11$, donc $dp(F) = 9$, parent E. H : $7 + 9 = 16$, donc $dp(H) = 16$, parent E.`,
                String.raw`Étape 6 : on marque F (9). G : $9 + 1 = 10 \lt 15$, donc $dp(G) = 10$, parent F. H : $9 + 4 = 13 \lt 16$, donc $dp(H) = 13$, parent F.`,
                String.raw`Étape 7 : on marque G (10). H : $10 + 2 = 12 \lt 13$, donc $dp(H) = 12$, parent G.`,
                String.raw`Étape 8 : on marque H (12). Fin.`,
              ] },
              { p: String.raw`Bilan (sommet, distance définitive, parent) : A, 0, aucun ; B, 2, A ; C, 4, B ; D, 7, C ; E, 7, C ; F, 9, E ; G, 10, F ; H, 12, G.` },
              { warn: String.raw`H reçoit une distance provisoire dès l'étape 5 (16), mais elle est améliorée deux fois ensuite. On ne s'arrête que lorsque H est marqué, pas lorsqu'il est découvert.` },
              { warn: String.raw`À l'étape 4, on choisit le plus petit $dp$ parmi tous les sommets non marqués (D, E, F), pas seulement parmi les voisins de C.` },
            ],
            crit: String.raw`Initialisation et ordre de marquage A, B, C, D, E, F, G, H (0,5), mises à jour justes à chaque étape, 0,25 en moins par erreur (1), distances finales et parents (0,5).` },
          { q: String.raw`Donne l'itinéraire de A à H qui fait perdre le moins de points de vie et son coût. Compare-le à l'itinéraire de la partie 1.`, pts: 0.5,
            corr: [
              { p: String.raw`On remonte les parents depuis H : H, G, F, E, C, B, A.` },
              { f: String.raw`A - B - C - E - F - G - H \qquad \text{coût} = 2 + 2 + 3 + 2 + 1 + 2 = 12 \text{ points de vie}` },
              { p: String.raw`Cet itinéraire franchit 6 portes et coûte 12 points de vie. Celui de la partie 1 (A - B - E - H) ne franchit que 3 portes mais coûte 17 points de vie. Le chemin le plus court en nombre d'arêtes n'est pas le chemin de poids minimal : le critère a changé, donc l'algorithme aussi.` },
            ],
            crit: String.raw`Itinéraire A - B - C - E - F - G - H (0,25), coût 12 et comparaison avec 3 portes pour 17 points (0,25).` },
        ],
      },
    ],
  },
};

})();
// </gr>

export default { ...base, ...P1, ...P2, ...G1, ...G2, ...G3 };

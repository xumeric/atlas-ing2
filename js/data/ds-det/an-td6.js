// Détail pas à pas du DS blanc d'Analyse 3, chapitre 6 (intégrales de surface).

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
const circ = (cx, cy, r, c = C, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" ${st(c, extra)}/>`;
const ell = (cx, cy, rx, ry, c = C, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${st(c, extra)}/>`;
const path = (d, c = C, extra = '') => `<path d="${d}" ${st(c, extra)}/>`;
const area = (d, c = ACC) => `<path d="${d}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
const dot = (cx, cy, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;

// ---------- exercice 1 ----------
// La plaque et son ombre D sur le plan z = 0
const FIG_PROJ = svg(420, 270,
  arrow(150, 200, 92, 240) + arrow(150, 200, 330, 200) + arrow(150, 200, 150, 28)
  + area('M118 222 L286 200 L150 64 Z') + path('M118 222 L286 200 L150 64 Z', ACC)
  + area('M150 200 L118 222 L286 200 Z', SUN) + path('M118 222 L286 200', SUN)
  + ln(176, 137.5, 176, 205.5, C, DASH) + dot(176, 137.5, ACC) + dot(176, 205.5, SUN)
  + dot(118, 222) + dot(286, 200) + dot(150, 64)
  + tx(108, 214, it('A') + ' (2, 0, 0)', 'end') + tx(292, 220, it('B') + ' (0, 4, 0)', 'middle') + tx(162, 62, it('E') + ' (0, 0, 4)')
  + tx(82, 254, it('x')) + tx(336, 204, it('y')) + tx(138, 30, it('z'), 'end') + tx(146, 192, it('O'), 'end')
  + tx(184, 134, it('M'), 'start', ACC)
  + tx(244, 96, it('M') + ' = (' + it('x') + ', ' + it('y') + ', 4 − 2' + it('x') + ' − ' + it('y') + ')', 'start', ACC)
  + tx(140, 254, it('D') + ' : ombre de Σ sur le plan ' + it('z') + ' = 0', 'start', SUN)
  + tx(232, 176, 'Σ', 'start', ACC));

// Domaine D avec une tranche verticale : ordre d'intégration
const FIG_D_SLICE = svg(420, 250,
  area('M90 210 L170 210 L90 50 Z') + path('M90 210 L170 210 L90 50 Z', ACC)
  + arrow(60, 210, 250, 210) + arrow(90, 235, 90, 24)
  + arrow(130, 210, 130, 130, SUN) + dot(130, 210, SUN)
  + tx(170, 228, '2', 'middle') + tx(80, 54, '4', 'end') + tx(80, 228, it('O'), 'end')
  + tx(130, 228, it('x'), 'middle', SUN)
  + tx(256, 214, it('x')) + tx(100, 30, it('y'))
  + tx(132, 92, it('y') + ' = 4 − 2' + it('x'), 'start', ACC) + tx(100, 196, it('D'), 'start', ACC)
  + tx(186, 150, 'à ' + it('x') + ' fixé entre 0 et 2,', 'start', SUN)
  + tx(186, 170, it('y') + ' monte de 0 à 4 − 2' + it('x'), 'start', SUN));

// ---------- exercice 2 ----------
// Coupe méridienne de la demi-sphère : angle phi, vecteur rentrant et vecteur sortant
const FIG_MERID = svg(520, 260,
  path('M50 210 A150 150 0 0 1 350 210') + ln(30, 210, 380, 210)
  + ln(200, 210, 200, 60, C, DASH) + arrow(200, 60, 200, 20)
  + ln(200, 210, 314.9, 113.6, ACC) + path('M200 174 A36 36 0 0 1 227.6 186.9', ACC)
  + ln(200, 113.6, 314.9, 113.6, C, DASH) + ln(314.9, 113.6, 314.9, 210, C, DASH)
  + arrow(314.9, 113.6, 276.6, 145.7, SUN) + arrow(314.9, 113.6, 353.2, 81.5, ACC)
  + dot(200, 210) + dot(314.9, 113.6)
  + tx(210, 28, it('z')) + tx(190, 228, it('O'), 'end') + tx(215, 160, 'φ', 'start', ACC)
  + tx(192, 118, '2 cos φ', 'end') + tx(315, 228, '2 sin φ', 'middle')
  + tx(326, 134, it('M'))
  + tx(236, 196, vec('T') + sub('θ') + ' ∧ ' + vec('T') + sub('φ'), 'start', SUN)
  + tx(362, 80, 'sens de ' + vec('OM') + ' : sortant', 'start', ACC)
  + tx(60, 100, it('S') + ' (rayon 2)'));

// Surface fermée S union D0 et bilan des flux sortants
const FIG_CLOSED = svg(560, 260,
  `<ellipse cx="210" cy="190" rx="110" ry="26" fill="${ACC}" fill-opacity="0.16" stroke="none"/>`
  + path('M100 190 A110 110 0 0 1 320 190') + path('M100 190 A110 26 0 0 0 320 190') + path('M100 190 A110 26 0 0 1 320 190', C, DASH)
  + arrow(287.8, 112.2, 314.8, 85.2, SUN) + arrow(132.2, 112.2, 105.2, 85.2, SUN)
  + arrow(250, 196, 250, 244, SUN)
  + tx(322, 80, vec('N'), 'start', SUN) + tx(260, 244, vec('N') + ' = (0, 0, −1)', 'start', SUN)
  + tx(196, 130, 'Ω', 'middle') + tx(150, 198, it('D') + sub('0'), 'start', ACC)
  + tx(352, 118, 'à travers ' + it('S') + ' : flux cherché')
  + tx(352, 160, 'dans Ω : intégrale de div ' + it('F') + ' = 8π')
  + tx(352, 202, 'à travers ' + it('D') + sub('0') + ' : à calculer d\'abord', 'start', ACC));

// ---------- exercice 3 ----------
// Le bord C vu du dessus : sens horaire
const FIG_TOP = svg(440, 300,
  arrow(60, 150, 380, 150) + arrow(190, 280, 190, 22)
  + circ(190, 150, 90, ACC)
  + head(253.6, 86.4, Math.PI / 4, ACC) + head(126.4, 213.6, -3 * Math.PI / 4, ACC)
  + dot(280, 150, SUN) + dot(190, 240, SUN)
  + circ(150, 112, 8, SUN) + ln(144.3, 106.3, 155.7, 117.7, SUN) + ln(144.3, 117.7, 155.7, 106.3, SUN)
  + tx(138, 116, vec('N'), 'end', SUN)
  + tx(288, 140, it('t') + ' = 0 : (2, 0)', 'start', SUN) + tx(200, 260, it('t') + ' = π/2 : (0, −2)', 'start', SUN)
  + tx(386, 154, it('x')) + tx(200, 30, it('y')) + tx(264, 74, it('C'), 'start', ACC)
  + tx(20, 24, 'plan ' + it('z') + ' = 4, vu du dessus'));

// Le bol et le disque D1 qui a le même bord
const FIG_LID = svg(460, 280,
  `<ellipse cx="200" cy="70" rx="100" ry="22" fill="${ACC}" fill-opacity="0.16" stroke="none"/>`
  + path('M100 70 Q200 390 300 70') + ell(200, 70, 100, 22, ACC)
  + ln(200, 230, 200, 70, C, DASH) + arrow(200, 70, 200, 20)
  + arrow(150, 190, 122, 207.5, SUN) + arrow(250, 190, 278, 207.5, SUN)
  + arrow(160, 72, 160, 116, SUN)
  + head(190, 92, Math.PI, ACC) + head(210, 48, 0, ACC)
  + tx(160, 134, '(0, 0, −1)', 'middle', SUN)
  + tx(286, 224, vec('N'), 'start', SUN) + tx(210, 26, it('z')) + tx(92, 60, it('C'), 'end', ACC)
  + tx(312, 74, it('D') + sub('1') + ' : disque ' + it('z') + ' = 4', 'start', ACC) + tx(228, 170, it('S')));

// ---------- exercice 4 ----------
// Cylindre : flux sortant face par face
const FIG_BILAN = svg(500, 280,
  ell(170, 60, 80, 20) + path('M90 210 A80 20 0 0 0 250 210') + path('M90 210 A80 20 0 0 1 250 210', C, DASH)
  + ln(90, 60, 90, 210) + ln(250, 60, 250, 210)
  + ln(170, 210, 170, 60, C, DASH) + arrow(170, 60, 170, 14)
  + arrow(130, 60, 130, 22, SUN) + arrow(130, 228, 130, 266, SUN) + arrow(250, 135, 292, 135, SUN)
  + tx(180, 22, it('z'))
  + tx(306, 54, it('S') + sub('2') + ' (' + it('z') + ' = 2) : +16π', 'start', SUN)
  + tx(306, 140, it('S') + sub('1') + ' (paroi) : +24π', 'start', SUN)
  + tx(306, 250, it('S') + sub('3') + ' (' + it('z') + ' = −1) : −4π', 'start', SUN)
  + tx(306, 196, 'total : 36π', 'start', ACC));

export default {
  'an-td6': {
    // ================= Exercice 1 : plaque triangulaire =================
    '0.0': [
      { t: String.raw`L'outil : une surface qui est un graphe`, b: [
        { p: String.raw`L'équation $2x+y+z = 4$ permet d'isoler $z$ : on passe $2x$ et $y$ à droite.` },
        { f: String.raw`z = 4 - 2x - y` },
        { p: String.raw`Rappel du cours : un graphe $z = g(x,y)$ au-dessus de $D$ se paramètre par $\Psi(x,y) = \big(x,\ y,\ g(x,y)\big)$. Ici $g(x,y) = 4-2x-y$.` },
        { f: String.raw`\Psi(x,y) = (x,\ y,\ 4-2x-y)` },
      ] },
      { t: String.raw`Traduire les trois conditions sur les paramètres`, b: [
        { p: String.raw`$D$ est l'ensemble des $(x,y)$ autorisés. Tu traduis chaque condition de $\Sigma$ en n'utilisant que $x$ et $y$.` },
        { list: [
          String.raw`$x \ge 0$ : rien à changer.`,
          String.raw`$y \ge 0$ : rien à changer.`,
          String.raw`$z \ge 0$ : tu remplaces $z$ par $4-2x-y$, ce qui donne $4-2x-y \ge 0$, soit $2x+y \le 4$.`,
        ] },
        { svg: FIG_PROJ, cap: String.raw`Chaque point $M$ de $\Sigma$ est au-dessus d'un seul point $(x,y)$ de $D$. $D$ est le triangle de sommets $O$, $A$ et $B$ dans le plan $z = 0$.` },
      ] },
      { t: String.raw`Écrire $D$ avec des bornes`, b: [
        { p: String.raw`Bornes de $x$ : sur l'axe des $x$ on a $y = 0$, donc $2x \le 4$, soit $x \le 2$. Donc $x$ va de $0$ à $2$.` },
        { p: String.raw`Bornes de $y$ à $x$ fixé : $y \ge 0$ et $y \le 4-2x$.` },
        { f: String.raw`D = \{(x,y),\ 0 \le x \le 2,\ 0 \le y \le 4-2x\}` },
        { p: String.raw`Le dessin de $D$ avec ces bornes est à la question 4 du détail (triangle de sommets $(0,0)$, $(2,0)$ et $(0,4)$).` },
      ] },
      { t: String.raw`Contrôle : les sommets et l'aire de $D$`, b: [
        { p: String.raw`Les trois coins de $D$ doivent donner les trois sommets de la plaque.` },
        { f: String.raw`\Psi(2,0) = (2,0,0) = A \qquad \Psi(0,4) = (0,4,0) = B \qquad \Psi(0,0) = (0,0,4) = E` },
        { p: String.raw`$D$ est un triangle rectangle de côtés $2$ et $4$ : son aire vaut $\frac{2\times 4}{2} = 4$. Tu t'en serviras à la question 3.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Dériver $\Psi$ composante par composante`, b: [
        { p: String.raw`Rappel : $T_x = \frac{\partial\Psi}{\partial x}$ et $T_y = \frac{\partial\Psi}{\partial y}$. Tu dérives chacune des trois composantes de $\Psi(x,y) = (x,\ y,\ 4-2x-y)$.` },
        { list: [
          String.raw`Par rapport à $x$ ($y$ est une constante) : $x$ donne $1$, $y$ donne $0$, $4-2x-y$ donne $-2$.`,
          String.raw`Par rapport à $y$ ($x$ est une constante) : $x$ donne $0$, $y$ donne $1$, $4-2x-y$ donne $-1$.`,
        ] },
        { f: String.raw`T_x = (1,\ 0,\ -2) \qquad T_y = (0,\ 1,\ -1)` },
      ] },
      { t: String.raw`Le produit vectoriel, une composante à la fois`, b: [
        { p: String.raw`Formule : pour $a = (a_1,a_2,a_3)$ et $b = (b_1,b_2,b_3)$,` },
        { f: String.raw`a\wedge b = (a_2b_3 - a_3b_2,\ \ a_3b_1 - a_1b_3,\ \ a_1b_2 - a_2b_1)` },
        { p: String.raw`Ici $a = T_x = (1,0,-2)$ et $b = T_y = (0,1,-1)$.` },
        { list: [
          String.raw`Première : $a_2b_3 - a_3b_2 = 0\times(-1) - (-2)\times 1 = 0 + 2 = 2$.`,
          String.raw`Deuxième : $a_3b_1 - a_1b_3 = (-2)\times 0 - 1\times(-1) = 0 + 1 = 1$.`,
          String.raw`Troisième : $a_1b_2 - a_2b_1 = 1\times 1 - 0\times 0 = 1$.`,
        ] },
        { f: String.raw`T_x\wedge T_y = (2,\ 1,\ 1)` },
      ] },
      { t: String.raw`Régularité et orientation`, b: [
        { p: String.raw`Définition du cours : $S$ est régulière si $T_u\wedge T_v \neq \vec 0$ en tout point. Ici le vecteur $(2,1,1)$ ne dépend pas de $(x,y)$ et il n'est pas nul : $\Sigma$ est régulière.` },
        { p: String.raw`Orientation : l'énoncé veut une normale vers le haut, donc une troisième composante positive. Celle de $(2,1,1)$ vaut $1 \gt 0$ : le vecteur respecte l'orientation, tu le gardes tel quel dans les calculs de flux.` },
      ] },
      { t: String.raw`Deux contrôles rapides`, b: [
        { list: [
          String.raw`Un plan $ax+by+cz = d$ a pour vecteur normal $(a,b,c)$. Pour $2x+y+z = 4$ c'est $(2,1,1)$ : le même vecteur.`,
          String.raw`Formule du cours pour un graphe : $T_x\wedge T_y = \left(-\frac{\partial g}{\partial x},\ -\frac{\partial g}{\partial y},\ 1\right)$. Avec $g = 4-2x-y$ : $(-(-2),\ -(-1),\ 1) = (2,1,1)$.`,
        ] },
        { warn: String.raw`Pour un graphe, $T_x\wedge T_y$ pointe toujours vers le haut. Si l'énoncé demandait une normale vers le bas, il faudrait changer le signe du flux.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`La formule de l'aire et la norme`, b: [
        { p: String.raw`Rappel du cours : l'élément d'aire est $\|T_u\wedge T_v\|\,du\,dv$, donc $\mathrm{Aire}(\Sigma) = \iint_D \|T_x\wedge T_y\|\,dx\,dy$.` },
        { f: String.raw`\|T_x\wedge T_y\| = \sqrt{2^2+1^2+1^2} = \sqrt{4+1+1} = \sqrt 6` },
      ] },
      { t: String.raw`Sortir la constante de l'intégrale`, b: [
        { p: String.raw`$\sqrt 6$ ne dépend ni de $x$ ni de $y$ : il sort de l'intégrale. Il reste $\iint_D dx\,dy$, qui est l'aire de $D$, égale à $4$ (question 1).` },
        { f: String.raw`\mathrm{Aire}(\Sigma) = \sqrt 6\iint_D dx\,dy = \sqrt 6\times\mathrm{Aire}(D) = 4\sqrt 6` },
      ] },
      { t: String.raw`Contrôle par la géométrie`, b: [
        { p: String.raw`L'aire d'un triangle $ABE$ vaut $\frac12\|\overrightarrow{AB}\wedge\overrightarrow{AE}\|$. Avec $\overrightarrow{AB} = (-2,4,0)$ et $\overrightarrow{AE} = (-2,0,4)$ :` },
        { f: String.raw`\overrightarrow{AB}\wedge\overrightarrow{AE} = (4\times 4 - 0\times 0,\ \ 0\times(-2) - (-2)\times 4,\ \ (-2)\times 0 - 4\times(-2)) = (16,\ 8,\ 8) = 8\,(2,1,1)` },
        { f: String.raw`\frac12\times 8\sqrt 6 = 4\sqrt 6` },
        { p: String.raw`Même valeur. Et $4\sqrt 6$ est plus grand que $4$ : normal, la plaque est inclinée, donc plus grande que son ombre $D$.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`La méthode : calcul direct du flux`, b: [
        { p: String.raw`Tu as déjà la paramétrisation, le domaine $D$ et $T_x\wedge T_y$. Il reste à appliquer la formule du cours :` },
        { f: String.raw`\iint_\Sigma F\cdot dS = \iint_D F\big(\Psi(x,y)\big)\cdot(T_x\wedge T_y)\,dx\,dy` },
        { p: String.raw`$T_x\wedge T_y = (2,1,1)$ pointe vers le haut, comme l'orientation imposée : pas de signe à changer.` },
      ] },
      { t: String.raw`Écrire $F$ sur la surface, puis le produit scalaire`, b: [
        { p: String.raw`$F(x,y,z) = (0,\ x,\ z)$. Sur $\Sigma$, tu remplaces $z$ par $4-2x-y$.` },
        { f: String.raw`F\big(\Psi(x,y)\big) = (0,\ x,\ 4-2x-y)` },
        { p: String.raw`Produit scalaire avec $(2,1,1)$ : tu multiplies composante par composante et tu additionnes.` },
        { f: String.raw`0\times 2 + x\times 1 + (4-2x-y)\times 1 = x + 4 - 2x - y = 4 - x - y` },
      ] },
      { t: String.raw`Poser l'intégrale double sur $D$`, b: [
        { svg: FIG_D_SLICE, cap: String.raw`Le domaine $D$. Tu intègres d'abord en $y$ le long de la tranche jaune, puis en $x$ de $0$ à $2$.` },
        { f: String.raw`\iint_\Sigma F\cdot dS = \int_0^2\left(\int_0^{4-2x}(4-x-y)\,dy\right)dx` },
        { warn: String.raw`La borne qui dépend de $x$ va sur l'intégrale intérieure (celle en $y$). Les bornes de l'intégrale extérieure sont des nombres.` },
      ] },
      { t: String.raw`L'intégrale intérieure, en $y$`, b: [
        { p: String.raw`$x$ est une constante. Une primitive de $4-x-y$ par rapport à $y$ est $(4-x)\,y - \frac{y^2}{2}$.` },
        { f: String.raw`\int_0^{4-2x}(4-x-y)\,dy = \left[(4-x)\,y - \frac{y^2}{2}\right]_0^{4-2x} = (4-x)(4-2x) - \frac{(4-2x)^2}{2}` },
        { p: String.raw`Tu mets $(4-2x)$ en facteur. Comme $\frac{4-2x}{2} = 2-x$ :` },
        { f: String.raw`(4-2x)\big[(4-x) - (2-x)\big] = (4-2x)\times 2 = 8 - 4x` },
      ] },
      { t: String.raw`L'intégrale extérieure, en $x$`, b: [
        { p: String.raw`Une primitive de $8-4x$ est $8x - 2x^2$.` },
        { f: String.raw`\int_0^2 (8-4x)\,dx = \big[8x-2x^2\big]_0^2 = (16 - 8) - 0 = 8` },
        { f: String.raw`\iint_\Sigma F\cdot dS = 8` },
      ] },
      { t: String.raw`Contrôle du signe et piège de la normalisation`, b: [
        { p: String.raw`Sur $D$, on a $x + y \le 2x + y \le 4$, donc l'intégrande $4-x-y$ est positive ou nulle : un flux positif est cohérent.` },
        { warn: String.raw`Tu utilises $T_x\wedge T_y = (2,1,1)$ tel quel. Si tu le divises par sa norme $\sqrt 6$, tu trouves $\frac{8}{\sqrt 6}$, ce qui est faux : ce vecteur contient déjà le facteur d'aire.` },
      ] },
    ],
    '0.4': [
      { t: String.raw`Le rotationnel de $G$, dérivée par dérivée`, b: [
        { p: String.raw`$G = (P,Q,R)$ avec $P = z^2$, $Q = x$, $R = y$. Formule du cours :` },
        { f: String.raw`\mathrm{rot}\,G = \left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)` },
        { list: [
          String.raw`Première : $\frac{\partial R}{\partial y} = \frac{\partial y}{\partial y} = 1$ et $\frac{\partial Q}{\partial z} = \frac{\partial x}{\partial z} = 0$, donc $1 - 0 = 1$.`,
          String.raw`Deuxième : $\frac{\partial P}{\partial z} = \frac{\partial (z^2)}{\partial z} = 2z$ et $\frac{\partial R}{\partial x} = \frac{\partial y}{\partial x} = 0$, donc $2z - 0 = 2z$.`,
          String.raw`Troisième : $\frac{\partial Q}{\partial x} = \frac{\partial x}{\partial x} = 1$ et $\frac{\partial P}{\partial y} = \frac{\partial (z^2)}{\partial y} = 0$, donc $1 - 0 = 1$.`,
        ] },
        { f: String.raw`\mathrm{rot}\,G = (1,\ 2z,\ 1)` },
      ] },
      { t: String.raw`Pourquoi Stokes, et ses hypothèses une à une`, b: [
        { p: String.raw`$C$ est une courbe fermée en trois morceaux : le calcul direct demande trois intégrales curvilignes. Stokes les remplace par une seule intégrale double sur $\Sigma$, où tout est déjà prêt.` },
        { list: [
          String.raw`$\Sigma$ est régulière et orientée (question 2), et son bord est $C$.`,
          String.raw`$G$ est de classe $C^1$ : ses composantes sont des polynômes.`,
          String.raw`Orientations compatibles (règle du tire-bouchon) : la normale pointe vers le haut et $C$ est parcouru dans le sens antihoraire vu du dessus, comme sur la figure de l'énoncé.`,
        ] },
        { f: String.raw`\int_C G\cdot ds = \iint_\Sigma \mathrm{rot}\,G\cdot dS = \iint_D \mathrm{rot}\,G\big(\Psi(x,y)\big)\cdot(T_x\wedge T_y)\,dx\,dy` },
      ] },
      { t: String.raw`L'intégrande en fonction de $x$ et $y$`, b: [
        { p: String.raw`Produit scalaire de $(1,\ 2z,\ 1)$ avec $(2,1,1)$, puis tu remplaces $z$ par $4-2x-y$.` },
        { f: String.raw`1\times 2 + 2z\times 1 + 1\times 1 = 3 + 2z` },
        { f: String.raw`3 + 2(4-2x-y) = 3 + 8 - 4x - 2y = 11 - 4x - 2y` },
      ] },
      { t: String.raw`L'intégrale intérieure, en $y$`, b: [
        { p: String.raw`Mêmes bornes qu'à la question 4. Une primitive de $11-4x-2y$ par rapport à $y$ est $(11-4x)\,y - y^2$.` },
        { f: String.raw`\int_0^{4-2x}(11-4x-2y)\,dy = \big[(11-4x)\,y - y^2\big]_0^{4-2x} = (11-4x)(4-2x) - (4-2x)^2` },
        { p: String.raw`Tu mets $(4-2x)$ en facteur, puis tu développes.` },
        { f: String.raw`(4-2x)\big[(11-4x) - (4-2x)\big] = (4-2x)(7-2x) = 28 - 8x - 14x + 4x^2 = 28 - 22x + 4x^2` },
      ] },
      { t: String.raw`L'intégrale extérieure, en $x$`, b: [
        { p: String.raw`Une primitive de $28 - 22x + 4x^2$ est $28x - 11x^2 + \frac{4x^3}{3}$.` },
        { f: String.raw`\int_0^2 (28-22x+4x^2)\,dx = \left[28x - 11x^2 + \frac{4x^3}{3}\right]_0^2 = 56 - 44 + \frac{32}{3}` },
        { f: String.raw`\int_C G\cdot ds = 12 + \frac{32}{3} = \frac{36}{3} + \frac{32}{3} = \frac{68}{3}` },
      ] },
      { t: String.raw`Contrôle : le calcul direct côté par côté`, b: [
        { p: String.raw`Tu n'as pas à le faire en examen, mais il confirme le résultat. Chaque côté est paramétré par $t\in[0,1]$ et tu calcules $\int_0^1 G\big(c(t)\big)\cdot c'(t)\,dt$.` },
        { list: [
          String.raw`De $A$ à $B$ : $c(t) = (2-2t,\ 4t,\ 0)$, $c'(t) = (-2,4,0)$, $G = (0,\ 2-2t,\ 4t)$, produit $8-8t$, intégrale $8 - 4 = 4$.`,
          String.raw`De $B$ à $E$ : $c(t) = (0,\ 4-4t,\ 4t)$, $c'(t) = (0,-4,4)$, $G = (16t^2,\ 0,\ 4-4t)$, produit $16-16t$, intégrale $16 - 8 = 8$.`,
          String.raw`De $E$ à $A$ : $c(t) = (2t,\ 0,\ 4-4t)$, $c'(t) = (2,0,-4)$, $G = \big((4-4t)^2,\ 2t,\ 0\big)$, produit $32(1-t)^2$, intégrale $\frac{32}{3}$.`,
        ] },
        { f: String.raw`4 + 8 + \frac{32}{3} = \frac{68}{3}` },
      ] },
    ],
    // ================= Exercice 2 : demi-sphère =================
    '1.0': [
      { t: String.raw`Le domaine des paramètres`, b: [
        { p: String.raw`$\theta$ fait le tour de l'axe $Oz$ : $\theta\in[0,2\pi]$. $\varphi$ est l'angle entre l'axe $Oz$ et $\overrightarrow{OM}$ : sur la sphère entière, $\varphi\in[0,\pi]$.` },
        { p: String.raw`La condition $z \ge 0$ s'écrit $2\cos\varphi \ge 0$, soit $\cos\varphi \ge 0$. Sur $[0,\pi]$, cela donne $\varphi\in\left[0,\frac{\pi}{2}\right]$.` },
        { f: String.raw`(\theta,\varphi)\in[0,2\pi]\times\left[0,\frac{\pi}{2}\right]` },
        { svg: FIG_MERID, cap: String.raw`Coupe de la demi-sphère par un demi-plan contenant $Oz$. $\varphi$ part de l'axe $Oz$ ($\varphi = 0$ au pôle) et vaut $\frac{\pi}{2}$ à l'équateur. En jaune, le vecteur $T_\theta\wedge T_\varphi$ trouvé plus bas.` },
      ] },
      { t: String.raw`Les deux vecteurs tangents`, b: [
        { p: String.raw`Tu dérives $\Psi = (2\cos\theta\sin\varphi,\ 2\sin\theta\sin\varphi,\ 2\cos\varphi)$ composante par composante.` },
        { list: [
          String.raw`Par rapport à $\theta$ ($\varphi$ constant) : $\cos\theta$ devient $-\sin\theta$, $\sin\theta$ devient $\cos\theta$, et $2\cos\varphi$ ne contient pas $\theta$, sa dérivée est $0$.`,
          String.raw`Par rapport à $\varphi$ ($\theta$ constant) : $\sin\varphi$ devient $\cos\varphi$, et $\cos\varphi$ devient $-\sin\varphi$.`,
        ] },
        { f: String.raw`T_\theta = (-2\sin\theta\sin\varphi,\ 2\cos\theta\sin\varphi,\ 0)` },
        { f: String.raw`T_\varphi = (2\cos\theta\cos\varphi,\ 2\sin\theta\cos\varphi,\ -2\sin\varphi)` },
      ] },
      { t: String.raw`Le produit vectoriel, une composante à la fois`, b: [
        { p: String.raw`Avec $a = T_\theta$, $b = T_\varphi$ et $a\wedge b = (a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1)$. N'oublie pas que $a_3 = 0$.` },
        { f: String.raw`a_2b_3 - a_3b_2 = (2\cos\theta\sin\varphi)(-2\sin\varphi) - 0 = -4\cos\theta\sin^2\varphi` },
        { f: String.raw`a_3b_1 - a_1b_3 = 0 - (-2\sin\theta\sin\varphi)(-2\sin\varphi) = -4\sin\theta\sin^2\varphi` },
        { f: String.raw`a_1b_2 - a_2b_1 = -4\sin^2\theta\sin\varphi\cos\varphi - 4\cos^2\theta\sin\varphi\cos\varphi = -4\sin\varphi\cos\varphi\,(\sin^2\theta+\cos^2\theta) = -4\sin\varphi\cos\varphi` },
      ] },
      { t: String.raw`Faire apparaître $\overrightarrow{OM}$`, b: [
        { p: String.raw`Les trois composantes contiennent $-2\sin\varphi$. Tu le mets en facteur et tu regardes ce qui reste.` },
        { f: String.raw`T_\theta\wedge T_\varphi = -2\sin\varphi\,(2\cos\theta\sin\varphi,\ 2\sin\theta\sin\varphi,\ 2\cos\varphi)` },
        { p: String.raw`La parenthèse est exactement $\Psi(\theta,\varphi)$, c'est-à-dire les coordonnées de $M$, donc le vecteur $\overrightarrow{OM}$.` },
        { f: String.raw`T_\theta\wedge T_\varphi = -2\sin\varphi\,\overrightarrow{OM}` },
      ] },
      { t: String.raw`Le sens du vecteur, avec un point test`, b: [
        { p: String.raw`Sur $\left[0,\frac{\pi}{2}\right]$, $\sin\varphi \ge 0$, donc le coefficient $-2\sin\varphi$ est négatif ou nul : le vecteur est de sens opposé à $\overrightarrow{OM}$. Il pointe vers l'origine, il est rentrant.` },
        { p: String.raw`Point test : $\theta = 0$, $\varphi = \frac{\pi}{2}$ donne $M = (2,0,0)$ et $T_\theta\wedge T_\varphi = -2\,(2,0,0) = (-4,0,0)$, bien dirigé vers $O$.` },
        { p: String.raw`Contrôle de la norme : $\|\overrightarrow{OM}\| = 2$, donc $\|T_\theta\wedge T_\varphi\| = 4\sin\varphi$. C'est le $R^2\sin\varphi$ du cours avec $R = 2$.` },
        { warn: String.raw`L'énoncé oriente $S$ par la normale sortante. Pour tout flux à travers $S$, tu utiliseras donc l'opposé : $-T_\theta\wedge T_\varphi = 2\sin\varphi\,\overrightarrow{OM}$.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Mise en place : la formule du flux avec le bon signe`, b: [
        { p: String.raw`Formule du cours : $\iint_S F\cdot dS = \iint_D F(\Psi)\cdot(T_u\wedge T_v)\,du\,dv$, dans la direction de $T_u\wedge T_v$. Ici $T_\theta\wedge T_\varphi$ est rentrant et on veut le flux sortant : on prend l'opposé (question 1).` },
        { f: String.raw`\iint_S F\cdot dS = \int_0^{2\pi}\int_0^{\pi/2} F(\Psi)\cdot\big(2\sin\varphi\,\overrightarrow{OM}\big)\,d\varphi\,d\theta = \int_0^{2\pi}\int_0^{\pi/2} 2\sin\varphi\,\big(F\cdot\overrightarrow{OM}\big)\,d\varphi\,d\theta` },
        { p: String.raw`Il suffit donc de calculer $F\cdot\overrightarrow{OM}$. C'est plus court de le faire d'abord en $x$, $y$, $z$.` },
      ] },
      { t: String.raw`Calculer $F\cdot\overrightarrow{OM}$ en $x$, $y$, $z$`, b: [
        { p: String.raw`$F = (xz,\ yz,\ x^2+y^2)$ et $\overrightarrow{OM} = (x,y,z)$.` },
        { f: String.raw`F\cdot\overrightarrow{OM} = xz\times x + yz\times y + (x^2+y^2)\times z = x^2z + y^2z + (x^2+y^2)\,z` },
        { f: String.raw`F\cdot\overrightarrow{OM} = (x^2+y^2)\,z + (x^2+y^2)\,z = 2z\,(x^2+y^2)` },
      ] },
      { t: String.raw`Passer aux paramètres $\theta$ et $\varphi$`, b: [
        { p: String.raw`Sur la sphère, $z = 2\cos\varphi$ et` },
        { f: String.raw`x^2+y^2 = 4\cos^2\theta\sin^2\varphi + 4\sin^2\theta\sin^2\varphi = 4\sin^2\varphi\,(\cos^2\theta+\sin^2\theta) = 4\sin^2\varphi` },
        { f: String.raw`F\cdot\overrightarrow{OM} = 2\times 2\cos\varphi\times 4\sin^2\varphi = 16\sin^2\varphi\cos\varphi` },
        { p: String.raw`Tu multiplies par $2\sin\varphi$ : l'intégrande est $32\sin^3\varphi\cos\varphi$. Elle ne dépend pas de $\theta$.` },
      ] },
      { t: String.raw`Intégrer : changement de variable $u = \sin\varphi$`, b: [
        { p: String.raw`Rien ne dépend de $\theta$ : l'intégrale en $\theta$ donne $2\pi$. Pour celle en $\varphi$, tu reconnais $u^3\,u'$ avec $u = \sin\varphi$, $du = \cos\varphi\,d\varphi$. Bornes : $\varphi = 0$ donne $u = 0$, $\varphi = \frac{\pi}{2}$ donne $u = 1$.` },
        { f: String.raw`\int_0^{\pi/2} 32\sin^3\varphi\cos\varphi\,d\varphi = 32\int_0^1 u^3\,du = 32\left[\frac{u^4}{4}\right]_0^1 = \frac{32}{4} = 8` },
        { f: String.raw`\iint_S F\cdot dS = 2\pi\times 8 = 16\pi` },
      ] },
      { t: String.raw`Contrôle du signe et pièges`, b: [
        { p: String.raw`Sur $S$, $z \ge 0$, donc $F\cdot\overrightarrow{OM} = 2z(x^2+y^2) \ge 0$ : le champ traverse la demi-sphère vers l'extérieur, un flux sortant positif est cohérent.` },
        { warn: String.raw`N'ajoute pas un jacobien $R^2\sin\varphi$ en plus : $T_\theta\wedge T_\varphi$ le contient déjà. Et si tu gardes $T_\theta\wedge T_\varphi$ sans changer le signe, tu trouves $-16\pi$, le flux rentrant.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`La divergence, terme par terme`, b: [
        { p: String.raw`Rappel : $\mathrm{div}\,F = \frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$ avec $P = xz$, $Q = yz$, $R = x^2+y^2$.` },
        { list: [
          String.raw`$\frac{\partial (xz)}{\partial x} = z$ ($z$ est une constante quand on dérive en $x$).`,
          String.raw`$\frac{\partial (yz)}{\partial y} = z$.`,
          String.raw`$\frac{\partial (x^2+y^2)}{\partial z} = 0$ : il n'y a pas de $z$.`,
        ] },
        { f: String.raw`\mathrm{div}\,F = z + z + 0 = 2z` },
      ] },
      { t: String.raw`Choisir les coordonnées sphériques et décrire $\Omega$`, b: [
        { p: String.raw`$\Omega$ est une demi-boule : les coordonnées sphériques donnent des bornes constantes. Tu poses $x = r\cos\theta\sin\varphi$, $y = r\sin\theta\sin\varphi$, $z = r\cos\varphi$, avec le jacobien $r^2\sin\varphi$.` },
        { list: [
          String.raw`$x^2+y^2+z^2 \le 4$ devient $r^2 \le 4$ : $r\in[0,2]$.`,
          String.raw`Tour complet autour de $Oz$ : $\theta\in[0,2\pi]$.`,
          String.raw`$z \ge 0$ devient $\cos\varphi \ge 0$ : $\varphi\in\left[0,\frac{\pi}{2}\right]$.`,
        ] },
        { warn: String.raw`À l'intérieur de la boule, $z = r\cos\varphi$ avec $r$ variable. Écrire $z = 2\cos\varphi$ n'est vrai que sur la sphère.` },
      ] },
      { t: String.raw`Poser l'intégrale triple et séparer les variables`, b: [
        { p: String.raw`Tu remplaces $2z$ par $2r\cos\varphi$ et $dx\,dy\,dz$ par $r^2\sin\varphi\,dr\,d\theta\,d\varphi$.` },
        { f: String.raw`\iiint_\Omega 2z\,dx\,dy\,dz = \int_0^{2\pi}\int_0^{\pi/2}\int_0^2 2r\cos\varphi\times r^2\sin\varphi\,dr\,d\varphi\,d\theta` },
        { p: String.raw`Les bornes sont des constantes et l'intégrande est un produit d'une fonction de $r$ par une fonction de $\varphi$ : l'intégrale est un produit de trois intégrales simples.` },
        { f: String.raw`= 2\int_0^2 r^3\,dr\times\int_0^{2\pi}d\theta\times\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi` },
      ] },
      { t: String.raw`Les trois intégrales simples`, b: [
        { f: String.raw`\int_0^2 r^3\,dr = \left[\frac{r^4}{4}\right]_0^2 = \frac{16}{4} = 4 \qquad \int_0^{2\pi}d\theta = 2\pi` },
        { p: String.raw`Pour la troisième, $\sin\varphi\cos\varphi$ est de la forme $u\,u'$ avec $u = \sin\varphi$ : une primitive est $\frac{\sin^2\varphi}{2}$.` },
        { f: String.raw`\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi = \left[\frac{\sin^2\varphi}{2}\right]_0^{\pi/2} = \frac12 - 0 = \frac12` },
        { f: String.raw`\iiint_\Omega \mathrm{div}\,F\,dx\,dy\,dz = 2\times 4\times 2\pi\times\frac12 = 8\pi` },
      ] },
    ],
    '1.3': [
      { t: String.raw`La normale extérieure sur le disque $D_0$`, b: [
        { p: String.raw`$\Omega$ est au-dessus de $D_0$. Sortir de $\Omega$ en traversant $D_0$, c'est descendre : la normale extérieure est $(0,0,-1)$.` },
        { svg: FIG_CLOSED, cap: String.raw`Le bord de $\Omega$ est la surface fermée $S\cup D_0$. La normale extérieure pointe vers le haut sur $S$ et vers le bas sur $D_0$.` },
      ] },
      { t: String.raw`Paramétrer $D_0$ et corriger le signe`, b: [
        { p: String.raw`Disque horizontal du cours : $\Psi(r,\theta) = (r\cos\theta,\ r\sin\theta,\ 0)$, $r\in[0,2]$, $\theta\in[0,2\pi]$.` },
        { f: String.raw`T_r = (\cos\theta,\ \sin\theta,\ 0) \qquad T_\theta = (-r\sin\theta,\ r\cos\theta,\ 0)` },
        { f: String.raw`T_r\wedge T_\theta = (0,\ 0,\ \cos\theta\times r\cos\theta - \sin\theta\times(-r\sin\theta)) = (0,\ 0,\ r)` },
        { p: String.raw`Comme $r \ge 0$, ce vecteur pointe vers le haut. On veut le bas : on utilise $-T_r\wedge T_\theta = (0,0,-r)$.` },
      ] },
      { t: String.raw`Le flux à travers $D_0$`, b: [
        { p: String.raw`Sur $D_0$, $z = 0$ et $x^2+y^2 = r^2$, donc $F = (0,\ 0,\ r^2)$.` },
        { f: String.raw`F(\Psi)\cdot(0,0,-r) = r^2\times(-r) = -r^3` },
        { f: String.raw`\iint_{D_0} F\cdot dS = \int_0^{2\pi}\int_0^2 (-r^3)\,dr\,d\theta = -2\pi\left[\frac{r^4}{4}\right]_0^2 = -2\pi\times 4 = -8\pi` },
        { p: String.raw`Signe cohérent : sur $D_0$ le champ $F = (0,0,r^2)$ pointe vers le haut, donc il entre dans $\Omega$.` },
      ] },
      { t: String.raw`Green-Ostrogradsky : hypothèses et bilan`, b: [
        { list: [
          String.raw`$\Omega$ est un domaine fermé et borné, et son bord $S\cup D_0$ est une surface fermée.`,
          String.raw`Les deux morceaux sont orientés par la normale extérieure.`,
          String.raw`$F$ est de classe $C^1$ : ses composantes sont des polynômes.`,
        ] },
        { p: String.raw`Le flux à travers le bord est la somme des flux à travers $S$ et $D_0$, et il vaut l'intégrale triple de la question 3.` },
        { f: String.raw`\iint_S F\cdot dS + \iint_{D_0} F\cdot dS = \iiint_\Omega \mathrm{div}\,F\,dx\,dy\,dz = 8\pi` },
      ] },
      { t: String.raw`Isoler le flux à travers $S$`, b: [
        { f: String.raw`\iint_S F\cdot dS = 8\pi - \iint_{D_0} F\cdot dS = 8\pi - (-8\pi) = 16\pi` },
        { p: String.raw`C'est bien la valeur trouvée par le calcul direct à la question 2.` },
        { warn: String.raw`Le théorème ne s'applique qu'à une surface fermée. $S$ seule n'est pas fermée : écrire que son flux vaut $8\pi$ revient à oublier le disque.` },
      ] },
    ],
    // ================= Exercice 3 : bol parabolique =================
    '2.0': [
      { t: String.raw`Repérer $P$, $Q$, $R$ et écrire la formule`, b: [
        { p: String.raw`$F = (P,Q,R)$ avec $P = z-y$, $Q = xz$, $R = y^2$.` },
        { f: String.raw`\mathrm{rot}\,F = \left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)` },
      ] },
      { t: String.raw`Les six dérivées partielles`, b: [
        { list: [
          String.raw`$\frac{\partial R}{\partial y} = \frac{\partial (y^2)}{\partial y} = 2y$ et $\frac{\partial Q}{\partial z} = \frac{\partial (xz)}{\partial z} = x$.`,
          String.raw`$\frac{\partial P}{\partial z} = \frac{\partial (z-y)}{\partial z} = 1$ et $\frac{\partial R}{\partial x} = \frac{\partial (y^2)}{\partial x} = 0$.`,
          String.raw`$\frac{\partial Q}{\partial x} = \frac{\partial (xz)}{\partial x} = z$ et $\frac{\partial P}{\partial y} = \frac{\partial (z-y)}{\partial y} = -1$.`,
        ] },
      ] },
      { t: String.raw`Assembler, en surveillant les signes`, b: [
        { f: String.raw`\mathrm{rot}\,F = \big(2y - x,\ \ 1 - 0,\ \ z - (-1)\big) = (2y-x,\ 1,\ z+1)` },
        { warn: String.raw`Troisième composante : on soustrait $\frac{\partial P}{\partial y} = -1$, donc $z - (-1) = z + 1$ et pas $z - 1$.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Trouver le bord`, b: [
        { p: String.raw`$S$ est le paraboloïde $z = x^2+y^2$ coupé par la condition $z \le 4$. Le bord est l'endroit où la surface s'arrête : là où $z = 4$.` },
        { p: String.raw`En $z = 4$, l'équation $z = x^2+y^2$ donne $x^2+y^2 = 4$.` },
        { f: String.raw`C = \{(x,y,z),\ x^2+y^2 = 4,\ z = 4\}` },
        { p: String.raw`C'est un cercle de rayon $2$, centré sur l'axe $Oz$, dans le plan horizontal $z = 4$.` },
      ] },
      { t: String.raw`Dans quel sens pointe la normale extérieure ?`, b: [
        { p: String.raw`$S$ est un graphe $z = g(x,y)$ avec $g = x^2+y^2$. D'après le cours, $T_x\wedge T_y = \left(-\frac{\partial g}{\partial x},\ -\frac{\partial g}{\partial y},\ 1\right) = (-2x,\ -2y,\ 1)$ : vers le haut et vers l'axe, donc vers l'intérieur du bol.` },
        { p: String.raw`La normale extérieure est l'opposé : $(2x,\ 2y,\ -1)$. Sa troisième composante est négative partout. Point test au fond du bol, en $(0,0,0)$ : $N = (0,0,-1)$.` },
        { warn: String.raw`« Extérieure » ne veut pas dire « vers le haut ». Ici la normale extérieure pointe vers le bas.` },
      ] },
      { t: String.raw`La règle du tire-bouchon`, b: [
        { p: String.raw`Rappel du cours : si $N$ pointe vers le haut, $C$ est parcourue dans le sens trigonométrique vu du dessus. Ici $N$ pointe vers le bas : tout s'inverse, $C$ doit être parcouru dans le sens des aiguilles d'une montre vu du dessus.` },
        { svg: FIG_TOP, cap: String.raw`Le cercle $C$ vu du dessus. La croix indique que $N$ s'éloigne de toi (vers le bas). Le parcours part de $(2,0)$ et descend vers $(0,-2)$ : sens horaire.` },
      ] },
      { t: String.raw`Écrire la paramétrisation dans ce sens`, b: [
        { p: String.raw`Le cercle parcouru dans le sens trigonométrique serait $(2\cos t,\ 2\sin t,\ 4)$. Pour inverser le sens, tu changes le signe du sinus.` },
        { f: String.raw`c(t) = (2\cos t,\ -2\sin t,\ 4), \qquad t\in[0,2\pi]` },
        { p: String.raw`Contrôles : $(2\cos t)^2 + (-2\sin t)^2 = 4$, on est bien sur $C$. En $t = 0$ : $(2,0,4)$. En $t = \frac{\pi}{2}$ : $(0,-2,4)$. On va de l'axe des $x$ positifs vers les $y$ négatifs : c'est le sens horaire de la figure.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Stokes : hypothèses et intégrale à calculer`, b: [
        { list: [
          String.raw`$S$ est une surface orientée dont le bord est $C$.`,
          String.raw`$F$ est de classe $C^1$ (composantes polynomiales).`,
          String.raw`$C$ est orienté de façon compatible avec $N$ (question 2).`,
        ] },
        { f: String.raw`I = \iint_S \mathrm{rot}\,F\cdot dS = \int_C F\cdot ds = \int_0^{2\pi} F\big(c(t)\big)\cdot c'(t)\,dt` },
      ] },
      { t: String.raw`Calculer $c'(t)$ et $F(c(t))$`, b: [
        { p: String.raw`Tu dérives $c(t) = (2\cos t,\ -2\sin t,\ 4)$ :` },
        { f: String.raw`c'(t) = (-2\sin t,\ -2\cos t,\ 0)` },
        { p: String.raw`Dans $F = (z-y,\ xz,\ y^2)$, tu remplaces $x = 2\cos t$, $y = -2\sin t$, $z = 4$.` },
        { list: [
          String.raw`$z - y = 4 - (-2\sin t) = 4 + 2\sin t$.`,
          String.raw`$xz = 2\cos t\times 4 = 8\cos t$.`,
          String.raw`$y^2 = (-2\sin t)^2 = 4\sin^2 t$.`,
        ] },
        { f: String.raw`F\big(c(t)\big) = (4+2\sin t,\ 8\cos t,\ 4\sin^2 t)` },
      ] },
      { t: String.raw`Le produit scalaire`, b: [
        { f: String.raw`F\big(c(t)\big)\cdot c'(t) = (4+2\sin t)(-2\sin t) + 8\cos t\times(-2\cos t) + 4\sin^2 t\times 0` },
        { f: String.raw`= -8\sin t - 4\sin^2 t - 16\cos^2 t` },
        { p: String.raw`La troisième composante de $c'(t)$ est nulle (le cercle est horizontal) : le terme en $y^2$ disparaît.` },
      ] },
      { t: String.raw`Trois intégrales à connaître sur $[0,2\pi]$`, b: [
        { f: String.raw`\int_0^{2\pi}\sin t\,dt = \big[-\cos t\big]_0^{2\pi} = -1 + 1 = 0` },
        { p: String.raw`Pour les carrés, tu linéarises : $\sin^2 t = \frac{1-\cos(2t)}{2}$ et $\cos^2 t = \frac{1+\cos(2t)}{2}$. L'intégrale de $\cos(2t)$ sur $[0,2\pi]$ est nulle (deux périodes complètes).` },
        { f: String.raw`\int_0^{2\pi}\sin^2 t\,dt = \int_0^{2\pi}\cos^2 t\,dt = \frac{2\pi}{2} = \pi` },
      ] },
      { t: String.raw`Assembler`, b: [
        { f: String.raw`I = -8\times 0 - 4\times\pi - 16\times\pi = -20\pi` },
        { p: String.raw`Le signe dépend du sens de parcours : avec le sens trigonométrique, tu aurais trouvé $+20\pi$, c'est-à-dire le flux pour la normale intérieure.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`L'idée : deux surfaces de même bord`, b: [
        { p: String.raw`Stokes dit que le flux de $\mathrm{rot}\,F$ à travers une surface ne dépend que de la circulation sur son bord. Deux surfaces qui ont le même bord $C$, orienté de la même façon, donnent donc le même flux.` },
        { p: String.raw`La surface plane de bord $C$ la plus simple est le disque $D_1 = \{x^2+y^2 \le 4,\ z = 4\}$ : le couvercle du bol.` },
        { svg: FIG_LID, cap: String.raw`Le bol $S$ et le disque $D_1$ ont le même bord $C$. Pour le même sens de parcours de $C$, la normale de $D_1$ pointe vers le bas.` },
      ] },
      { t: String.raw`Orienter le disque`, b: [
        { p: String.raw`$C$ est parcouru dans le sens horaire vu du dessus. Règle du tire-bouchon appliquée à $D_1$ : sens horaire vu du dessus, donc normale vers le bas.` },
        { f: String.raw`N = (0,\ 0,\ -1)` },
        { p: String.raw`Paramétrisation : $\Psi(x,y) = (x,\ y,\ 4)$ sur le disque $x^2+y^2 \le 4$, avec $T_x\wedge T_y = (0,0,1)$. Ce vecteur pointe vers le haut : tu prends l'opposé, $(0,0,-1)$.` },
      ] },
      { t: String.raw`L'intégrande sur le disque`, b: [
        { p: String.raw`$\mathrm{rot}\,F = (2y-x,\ 1,\ z+1)$. Le produit scalaire avec $(0,0,-1)$ ne garde que la troisième composante, avec un signe moins. Sur $D_1$, $z = 4$.` },
        { f: String.raw`\mathrm{rot}\,F\cdot(0,0,-1) = -(z+1) = -(4+1) = -5` },
      ] },
      { t: String.raw`Intégrer une constante : constante fois aire`, b: [
        { p: String.raw`$D_1$ est un disque de rayon $2$ : son aire vaut $\pi\times 2^2 = 4\pi$.` },
        { f: String.raw`I = \iint_{D_1}(-5)\,dx\,dy = -5\times\mathrm{Aire}(D_1) = -5\times 4\pi = -20\pi` },
        { p: String.raw`Même valeur qu'à la question 3, en deux lignes. Quand on te demande le flux d'un rotationnel, pense toujours à cette surface plane de même bord.` },
      ] },
    ],
    // ================= Exercice 4 : cylindre fermé =================
    '3.0': [
      { t: String.raw`La divergence, terme par terme`, b: [
        { p: String.raw`$F = (P,Q,R) = (xy^2,\ x^2y,\ z^2)$ et $\mathrm{div}\,F = \frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$.` },
        { list: [
          String.raw`$\frac{\partial (xy^2)}{\partial x} = y^2$.`,
          String.raw`$\frac{\partial (x^2y)}{\partial y} = x^2$.`,
          String.raw`$\frac{\partial (z^2)}{\partial z} = 2z$.`,
        ] },
        { f: String.raw`\mathrm{div}\,F = y^2 + x^2 + 2z` },
      ] },
      { t: String.raw`Green-Ostrogradsky : les hypothèses une à une`, b: [
        { list: [
          String.raw`$\Omega$ est un domaine fermé et borné de $\mathbb{R}^3$.`,
          String.raw`$S$ est tout son bord : paroi et deux disques. C'est une surface fermée.`,
          String.raw`$S$ est orientée par la normale extérieure : pas de signe à changer.`,
          String.raw`$F$ est de classe $C^1$ (composantes polynomiales).`,
        ] },
        { f: String.raw`\iint_S F\cdot dS = \iiint_\Omega (x^2+y^2+2z)\,dx\,dy\,dz` },
      ] },
      { t: String.raw`Passer en coordonnées cylindriques`, b: [
        { p: String.raw`$\Omega$ est un cylindre d'axe $Oz$ : tu poses $x = r\cos\theta$, $y = r\sin\theta$, $z = z$, avec le jacobien $r$. Alors $x^2+y^2 = r^2$.` },
        { list: [
          String.raw`$x^2+y^2 \le 4$ devient $r\in[0,2]$.`,
          String.raw`Tour complet : $\theta\in[0,2\pi]$.`,
          String.raw`$z\in[-1,2]$, inchangé.`,
        ] },
        { p: String.raw`L'intégrande devient $(r^2+2z)\times r = r^3 + 2zr$.` },
        { f: String.raw`\iint_S F\cdot dS = \int_0^{2\pi}\int_0^2\int_{-1}^{2}(r^3 + 2zr)\,dz\,dr\,d\theta` },
      ] },
      { t: String.raw`Séparer en deux termes et calculer les intégrales simples`, b: [
        { p: String.raw`Les bornes sont constantes. Chaque terme est un produit d'une fonction de $r$ par une fonction de $z$, et rien ne dépend de $\theta$.` },
        { f: String.raw`\iint_S F\cdot dS = \int_0^{2\pi}d\theta\left(\int_0^2 r^3\,dr\int_{-1}^{2}dz + \int_0^2 r\,dr\int_{-1}^{2}2z\,dz\right)` },
        { list: [
          String.raw`$\int_0^{2\pi}d\theta = 2\pi$.`,
          String.raw`$\int_0^2 r^3\,dr = \left[\frac{r^4}{4}\right]_0^2 = 4$ et $\int_{-1}^{2}dz = 2-(-1) = 3$.`,
          String.raw`$\int_0^2 r\,dr = \left[\frac{r^2}{2}\right]_0^2 = 2$ et $\int_{-1}^{2}2z\,dz = \big[z^2\big]_{-1}^{2} = 4 - 1 = 3$.`,
        ] },
        { f: String.raw`\iint_S F\cdot dS = 2\pi\,(4\times 3 + 2\times 3) = 2\pi\times 18 = 36\pi` },
      ] },
    ],
    '3.1': [
      { t: String.raw`La méthode pour un disque horizontal`, b: [
        { p: String.raw`Sur un disque horizontal, la normale unitaire est $(0,0,1)$ ou $(0,0,-1)$ et l'élément d'aire est $dx\,dy$. Le flux vaut donc $\iint F\cdot N\,dx\,dy$, et seule la troisième composante de $F$, $z^2$, intervient.` },
        { p: String.raw`Chaque disque a pour rayon $2$, donc pour aire $\pi\times 2^2 = 4\pi$.` },
      ] },
      { t: String.raw`Le disque du haut $S_2$`, b: [
        { p: String.raw`Sortir de $\Omega$ par le haut, c'est monter : $N = (0,0,1)$. Sur $S_2$, $z = 2$.` },
        { f: String.raw`F\cdot N = z^2 = 2^2 = 4` },
        { p: String.raw`C'est une constante : le flux vaut la constante fois l'aire.` },
        { f: String.raw`\iint_{S_2} F\cdot dS = 4\times 4\pi = 16\pi` },
      ] },
      { t: String.raw`Le disque du bas $S_3$`, b: [
        { p: String.raw`Sortir de $\Omega$ par le bas, c'est descendre : $N = (0,0,-1)$. Sur $S_3$, $z = -1$.` },
        { f: String.raw`F\cdot N = -z^2 = -(-1)^2 = -1` },
        { f: String.raw`\iint_{S_3} F\cdot dS = -1\times 4\pi = -4\pi` },
        { warn: String.raw`Sur le disque du bas, la normale extérieure est $(0,0,-1)$. Avec $(0,0,1)$ tu trouverais $+4\pi$ et le bilan final serait faux.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Paramétrer la paroi et calculer $T_\theta\wedge T_z$`, b: [
        { p: String.raw`Cylindre du cours avec $R = 2$ : $\Psi(\theta,z) = (2\cos\theta,\ 2\sin\theta,\ z)$, $\theta\in[0,2\pi]$, $z\in[-1,2]$.` },
        { f: String.raw`T_\theta = (-2\sin\theta,\ 2\cos\theta,\ 0) \qquad T_z = (0,\ 0,\ 1)` },
        { p: String.raw`Produit vectoriel avec $a = T_\theta$ et $b = T_z$ :` },
        { f: String.raw`T_\theta\wedge T_z = \big(2\cos\theta\times 1 - 0\times 0,\ \ 0\times 0 - (-2\sin\theta)\times 1,\ \ (-2\sin\theta)\times 0 - 2\cos\theta\times 0\big) = (2\cos\theta,\ 2\sin\theta,\ 0)` },
      ] },
      { t: String.raw`Vérifier l'orientation`, b: [
        { p: String.raw`Point test : $\theta = 0$ donne le point $(2,0,z)$ et le vecteur $(2,0,0)$, qui s'éloigne de l'axe $Oz$. Le vecteur est sortant : tu le gardes tel quel.` },
      ] },
      { t: String.raw`Écrire $F$ sur la paroi, puis le produit scalaire`, b: [
        { p: String.raw`Dans $F = (xy^2,\ x^2y,\ z^2)$, tu remplaces $x = 2\cos\theta$ et $y = 2\sin\theta$.` },
        { list: [
          String.raw`$xy^2 = 2\cos\theta\times 4\sin^2\theta = 8\cos\theta\sin^2\theta$.`,
          String.raw`$x^2y = 4\cos^2\theta\times 2\sin\theta = 8\cos^2\theta\sin\theta$.`,
        ] },
        { f: String.raw`F(\Psi)\cdot(T_\theta\wedge T_z) = 8\cos\theta\sin^2\theta\times 2\cos\theta + 8\cos^2\theta\sin\theta\times 2\sin\theta + z^2\times 0` },
        { f: String.raw`= 16\cos^2\theta\sin^2\theta + 16\cos^2\theta\sin^2\theta = 32\cos^2\theta\sin^2\theta` },
      ] },
      { t: String.raw`Linéariser avant d'intégrer`, b: [
        { p: String.raw`Tu utilises $\sin(2\theta) = 2\sin\theta\cos\theta$, donc $\sin^2(2\theta) = 4\sin^2\theta\cos^2\theta$.` },
        { f: String.raw`32\cos^2\theta\sin^2\theta = 8\times 4\sin^2\theta\cos^2\theta = 8\sin^2(2\theta)` },
        { p: String.raw`Puis $\sin^2(2\theta) = \frac{1-\cos(4\theta)}{2}$, et l'intégrale de $\cos(4\theta)$ sur $[0,2\pi]$ est nulle (quatre périodes complètes).` },
        { f: String.raw`\int_0^{2\pi} 8\sin^2(2\theta)\,d\theta = 8\times\frac{2\pi}{2} = 8\pi` },
      ] },
      { t: String.raw`Le flux à travers $S_1$`, b: [
        { p: String.raw`L'intégrande ne dépend pas de $z$ : l'intégrale en $z$ donne la longueur de l'intervalle, $2-(-1) = 3$.` },
        { f: String.raw`\iint_{S_1} F\cdot dS = \int_{-1}^{2}dz\int_0^{2\pi} 8\sin^2(2\theta)\,d\theta = 3\times 8\pi = 24\pi` },
      ] },
      { t: String.raw`Le bilan : vérifier le théorème`, b: [
        { svg: FIG_BILAN, cap: String.raw`Les trois flux sortants. Leur somme doit redonner l'intégrale triple de la question 1.` },
        { f: String.raw`\iint_{S_1} F\cdot dS + \iint_{S_2} F\cdot dS + \iint_{S_3} F\cdot dS = 24\pi + 16\pi - 4\pi = 36\pi` },
        { p: String.raw`C'est la valeur de $\iiint_\Omega \mathrm{div}\,F\,dx\,dy\,dz$ : le théorème de Green-Ostrogradsky est vérifié.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`Normale intérieure : on change le signe`, b: [
        { p: String.raw`Propriété du cours : $\iint_{S^-} F\cdot dS = -\iint_{S^+} F\cdot dS$. La normale intérieure est l'opposée de la normale extérieure.` },
        { f: String.raw`\text{flux pour la normale intérieure} = -36\pi` },
      ] },
      { t: String.raw`Flux du rotationnel à travers une surface fermée`, b: [
        { p: String.raw`Par Stokes, le flux de $\mathrm{rot}\,F$ est égal à la circulation de $F$ sur le bord de la surface. $S$ est fermée : elle n'a pas de bord, il n'y a rien sur quoi circuler.` },
        { f: String.raw`\iint_S \mathrm{rot}\,F\cdot dS = 0` },
        { p: String.raw`Autre argument, par Green-Ostrogradsky : ce flux vaut $\iiint_\Omega \mathrm{div}(\mathrm{rot}\,F)\,dx\,dy\,dz$, et $\mathrm{div}(\mathrm{rot}\,F) = 0$ pour tout champ $F$.` },
      ] },
      { t: String.raw`Contrôle sur ce champ précis`, b: [
        { p: String.raw`Ici on peut même calculer : avec $P = xy^2$, $Q = x^2y$, $R = z^2$,` },
        { f: String.raw`\mathrm{rot}\,F = \big(0 - 0,\ \ 0 - 0,\ \ 2xy - 2xy\big) = (0,0,0)` },
        { p: String.raw`Le rotationnel est nul partout, donc son flux aussi. Mais le résultat $0$ reste vrai pour n'importe quel champ $C^1$, grâce aux deux arguments ci-dessus.` },
      ] },
    ],
  },
};

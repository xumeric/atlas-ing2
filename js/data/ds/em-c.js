// DS blanc supplémentaire d'électromagnétisme : second sujet sur le TD5 (champ magnétique), un peu plus exigeant.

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
const circ = (cx, cy, r, c = C) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const arc = (cx, cy, r, a0, a1, c = C) => {   // angles en degrés, sens trigonométrique à l'écran (y vers le haut)
  const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${n1(x1)} ${n1(y1)}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
};
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };

// Exercice 1 : segment AB sur l'axe Oz, point M dans le plan z = 0.
const figSegment = svg(440, 300,
  arr(120, 285, 120, 18, C, '4 4') + tx(130, 24, it('z')) +
  ln(120, 250, 120, 50, ACC) + head(120, 120, -Math.PI / 2, ACC) + tx(100, 124, it('I'), 'end', ACC) +
  dot(120, 250, ACC) + tx(108, 255, it('A'), 'end') + dot(120, 50, ACC) + tx(108, 54, it('B'), 'end') +
  dot(120, 170) + tx(108, 174, it('H'), 'end') + dot(330, 170) + tx(340, 174, it('M')) +
  ln(120, 170, 330, 170) + tx(225, 188, it('r'), 'middle') +
  ln(330, 170, 120, 50, C, '5 4') + ln(330, 170, 120, 250, C, '5 4') +
  dot(120, 95, SUN) + tx(108, 99, it('P'), 'end', SUN) + ln(330, 170, 120, 95, SUN) +
  arc(330, 170, 130, 180, 150.3) + tx(176, 152, `α${sb('2')}`) +
  arc(330, 170, 74, 180, 200.9) + tx(240, 200, `α${sb('1')}`) +
  arc(330, 170, 96, 180, 160.3, SUN) + tx(222, 132, 'α', 'start', SUN) +
  arr(330, 170, 400, 170) + tx(404, 166, `${it('e')}${sb('r')}`));

// Exercice 4 : fil infini et cadre rectangulaire dans le même plan.
const figCadre = svg(480, 280,
  ln(70, 262, 70, 18, ACC) + head(70, 110, -Math.PI / 2, ACC) + tx(56, 114, `${it('I')}${sb('1')}`, 'end', ACC) +
  rect(210, 60, 120, 150, SUN) +
  head(210, 125, -Math.PI / 2, SUN) + head(275, 60, 0, SUN) + head(330, 145, Math.PI / 2, SUN) + head(265, 210, Math.PI, SUN) +
  tx(222, 140, `${it('I')}${sb('2')}`, 'start', SUN) +
  tx(204, 52, it('P'), 'end') + tx(336, 52, it('Q')) + tx(336, 226, it('R')) + tx(204, 226, it('S'), 'end') +
  darr(70, 240, 210, 240) + tx(140, 256, it('d'), 'middle') +
  darr(210, 240, 330, 240) + tx(270, 256, it('a'), 'middle') +
  darr(352, 60, 352, 210) + tx(362, 140, it('L')) +
  arr(400, 250, 450, 250) + tx(456, 254, it('x')) + arr(400, 250, 400, 200) + tx(396, 192, it('y'), 'end') + cOut(400, 250) + tx(388, 270, it('z'), 'end'));

// Exercice 4 : plaquette à effet Hall vue de dessus.
const figHall = svg(480, 250,
  rect(110, 70, 260, 110) +
  arr(40, 125, 108, 125, ACC) + arr(372, 125, 440, 125, ACC) + tx(60, 116, it('I'), 'middle', ACC) + tx(410, 116, it('I'), 'middle', ACC) +
  cOut(240, 125, SUN, 9) + tx(256, 130, `${it('B')} (vers toi)`, 'start', SUN) +
  darr(140, 72, 140, 178) + tx(150, 112, it('b')) +
  tx(240, 62, `face ${it('y')} = +${it('b')}/2`, 'middle') + tx(240, 198, `face ${it('y')} = −${it('b')}/2`, 'middle') +
  arr(400, 225, 450, 225) + tx(456, 229, it('x')) + arr(400, 225, 400, 180) + tx(396, 176, it('y'), 'end') + cOut(400, 225) + tx(388, 244, it('z'), 'end') +
  tx(110, 228, `épaisseur ${it('h')} selon ${it('z')}`));

export default {
  'em-td5b': {
    chapter: 'em-5',
    td: 'TD5 bis',
    title: String.raw`Champ magnétique, second sujet : segment, spires, Ampère, forces`,
    intro: String.raw`Un second sujet sur le TD5, un peu plus exigeant que le premier. Il reprend les mêmes méthodes sur d'autres géométries : Biot et Savart sur un segment puis sur une spire, théorème d'Ampère avec une densité de courant non uniforme, puis force de Laplace et effet Hall. Les quatre exercices sont indépendants. On donne $\mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\cdot m\cdot A^{-1}}$.`,
    calc: false,
    exos: [
      {
        t: String.raw`Segment de fil, puis spire carrée`,
        from: String.raw`dans l'esprit du TD5, exercices 1 et 2`,
        enonce: [
          { p: String.raw`Un segment de fil $AB$, porté par l'axe $(Oz)$, fait partie d'un circuit parcouru par un courant $I$ dirigé de $A$ vers $B$, dans le sens de $+\vec e_z$. On cherche le champ magnétique $\vec B$ créé par ce seul segment en un point $M$ situé à la distance $r$ de l'axe. On note $H$ le projeté de $M$ sur l'axe, pris comme origine des cotes, et on travaille en coordonnées cylindriques.` },
          { p: String.raw`Un point $P$ du segment, de cote $z$, est repéré par l'angle $\alpha$ entre $MH$ et $MP$, compté positivement quand $P$ est au-dessus de $H$. Les extrémités $A$ et $B$ sont vues sous les angles $\alpha_1$ et $\alpha_2$ (sur la figure, $\alpha_1$ est négatif).` },
          { svg: figSegment, cap: String.raw`Le segment $AB$ et le point $M$. L'angle $\alpha$ repère le point courant $P$.` },
        ],
        q: [
          { q: String.raw`En utilisant un plan de symétrie ou d'antisymétrie de la distribution de courant passant par $M$, donne la direction de $\vec B(M)$.`, pts: 1,
            corr: [
              { p: String.raw`Le plan $(M, \vec e_r, \vec e_z)$ contient le segment : c'est un plan de symétrie de la distribution de courant.` },
              { p: String.raw`Le champ magnétique est perpendiculaire aux plans de symétrie des courants. Donc $\vec B(M)$ est perpendiculaire à ce plan :` },
              { f: String.raw`\vec B(M) = B_\theta\,\vec e_\theta` },
              { warn: String.raw`C'est l'inverse du champ électrique. Pour $\vec E$, le champ est contenu dans les plans de symétrie des charges. Pour $\vec B$, il leur est perpendiculaire.` },
            ],
            crit: String.raw`Plan correctement nommé et qualifié de plan de symétrie (0,5) ; conclusion $\vec B$ selon $\vec e_\theta$ (0,5).` },
          { q: String.raw`Écris la loi de Biot et Savart pour l'élément $d\vec l = dz\,\vec e_z$ placé en $P$. Exprime $z$, $dz$ et $PM$ en fonction de $r$ et de $\alpha$, puis montre que $\vec B(M) = \dfrac{\mu_0 I}{4\pi r}\,(\sin\alpha_2 - \sin\alpha_1)\,\vec e_\theta$.`, pts: 2,
            corr: [
              { f: String.raw`d\vec B = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PM}}{PM^3}`, n: String.raw`Loi de Biot et Savart.` },
              { p: String.raw`Ici $\overrightarrow{PM} = r\,\vec e_r - z\,\vec e_z$, donc $d\vec l\wedge\overrightarrow{PM} = r\,dz\,(\vec e_z\wedge\vec e_r) = r\,dz\,\vec e_\theta$. On retrouve bien la direction de la question 1.` },
              { p: String.raw`Dans le triangle $HMP$, rectangle en $H$ :` },
              { f: String.raw`z = r\tan\alpha \qquad dz = \frac{r\,d\alpha}{\cos^2\alpha} \qquad PM = \frac{r}{\cos\alpha}` },
              { f: String.raw`dB_\theta = \frac{\mu_0 I}{4\pi}\,\frac{r\,dz}{PM^3} = \frac{\mu_0 I}{4\pi}\cdot r\cdot\frac{r\,d\alpha}{\cos^2\alpha}\cdot\frac{\cos^3\alpha}{r^3} = \frac{\mu_0 I}{4\pi r}\,\cos\alpha\,d\alpha` },
              { p: String.raw`On intègre de $\alpha_1$ (point $A$) à $\alpha_2$ (point $B$) :` },
              { f: String.raw`\vec B(M) = \frac{\mu_0 I}{4\pi r}\,\big(\sin\alpha_2 - \sin\alpha_1\big)\,\vec e_\theta` },
              { warn: String.raw`Le changement de variable en angle est la clé. Si tu restes en $z$, tu tombes sur une primitive en $(r^2 + z^2)^{-3/2}$, faisable mais bien plus risquée.` },
            ],
            crit: String.raw`Biot et Savart écrite et produit vectoriel (0,5) ; les trois relations en $\alpha$ (0,5) ; $dB_\theta$ simplifié en $\cos\alpha\,d\alpha$ (0,5) ; intégration avec les bonnes bornes (0,5).` },
          { q: String.raw`Retrouve à partir de ce résultat le champ créé par un fil infini.`, pts: 0.5,
            corr: [
              { p: String.raw`Pour un fil infini, $A$ part à l'infini vers le bas et $B$ vers le haut : $\alpha_1 \to -\dfrac{\pi}{2}$ et $\alpha_2 \to +\dfrac{\pi}{2}$, donc $\sin\alpha_2 - \sin\alpha_1 = 2$.` },
              { f: String.raw`\vec B = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
            ],
            crit: String.raw`Limites des deux angles (0,25) ; résultat (0,25).` },
          { q: String.raw`Une spire carrée de côté $2a$, de centre $O$, est parcourue par un courant $I$. Calcule la norme du champ magnétique en $O$ et précise sa direction. Application numérique : $I = 5\ \mathrm{A}$, $a = 10\ \mathrm{cm}$, avec $\sqrt 2 \approx 1{,}41$.`, pts: 1.5,
            corr: [
              { p: String.raw`Chaque côté est un segment situé à la distance $r = a$ du centre. Ses extrémités sont vues depuis $O$ sous les angles $\alpha_1 = -\dfrac{\pi}{4}$ et $\alpha_2 = +\dfrac{\pi}{4}$.` },
              { f: String.raw`B_{\text{côté}} = \frac{\mu_0 I}{4\pi a}\left(\frac{\sqrt 2}{2} + \frac{\sqrt 2}{2}\right) = \frac{\sqrt 2\,\mu_0 I}{4\pi a}` },
              { p: String.raw`Les quatre côtés créent en $O$ des champs de même direction et de même sens : perpendiculaires au plan de la spire, dans le sens donné par la règle de la main droite (les doigts suivent le courant, le pouce donne $\vec B$). Ils s'ajoutent.` },
              { f: String.raw`B(O) = 4\times\frac{\sqrt 2\,\mu_0 I}{4\pi a} = \frac{\sqrt 2\,\mu_0 I}{\pi a}` },
              { f: String.raw`B(O) = \frac{1{,}41\times 4\pi\cdot 10^{-7}\times 5}{\pi\times 0{,}1} = 1{,}41\times 2\cdot 10^{-5} \approx 2{,}8\cdot 10^{-5}\ \mathrm{T}` },
            ],
            crit: String.raw`Distance $a$ et angles de $-\frac{\pi}{4}$ à $\frac{\pi}{4}$ (0,5) ; les quatre champs s'ajoutent, direction perpendiculaire au plan (0,5) ; expression et valeur $2{,}8\cdot 10^{-5}\ \mathrm{T}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Spire circulaire, puis deux spires face à face`,
        from: String.raw`dans l'esprit du TD5, exercice 3`,
        enonce: [
          { p: String.raw`Une spire circulaire de centre $O$, de rayon $R$ et d'axe $(Oz)$ est placée dans le plan $z = 0$. Elle est parcourue par un courant $I$ qui tourne dans le sens direct autour de $\vec e_z$. On cherche le champ magnétique en un point $M$ de l'axe, de cote $z$.` },
        ],
        q: [
          { q: String.raw`Montre, par un argument de symétrie, que $\vec B(M)$ est porté par l'axe $(Oz)$.`, pts: 1,
            corr: [
              { p: String.raw`Tout plan contenant l'axe $(Oz)$ est un plan d'antisymétrie de la distribution de courant : la symétrie par rapport à ce plan échange les deux moitiés de la spire en inversant le sens du courant.` },
              { p: String.raw`Le champ magnétique est contenu dans les plans d'antisymétrie des courants. Le point $M$ de l'axe appartient à tous ces plans à la fois : $\vec B(M)$ est donc porté par leur intersection, l'axe $(Oz)$.` },
              { f: String.raw`\vec B(M) = B_z(z)\,\vec e_z` },
            ],
            crit: String.raw`Plans contenant l'axe identifiés comme plans d'antisymétrie (0,5) ; $\vec B$ contenu dans ces plans, donc porté par leur intersection (0,5).` },
          { q: String.raw`Établis l'expression de $\vec B(M)$ en fonction de $\mu_0$, $I$, $R$ et $z$. Donne sa valeur au centre $O$.`, pts: 2,
            corr: [
              { p: String.raw`Pour un élément $d\vec l$ de la spire placé en $P$ : $d\vec l$ est perpendiculaire à $\overrightarrow{PM}$, donc $\lVert d\vec l\wedge\overrightarrow{PM}\rVert = dl\times PM$ et` },
              { f: String.raw`dB = \frac{\mu_0 I}{4\pi}\,\frac{dl}{PM^2} \qquad\text{avec}\qquad PM^2 = R^2 + z^2` },
              { p: String.raw`D'après la question 1, seule la composante sur l'axe compte. Le vecteur $d\vec B$ est perpendiculaire à $PM$ : il fait avec l'axe un angle dont le cosinus vaut $\dfrac{R}{PM}$.` },
              { f: String.raw`dB_z = \frac{\mu_0 I}{4\pi}\,\frac{dl}{PM^2}\cdot\frac{R}{PM} = \frac{\mu_0 I\,R}{4\pi\,(R^2 + z^2)^{3/2}}\,dl` },
              { p: String.raw`Tout est constant sur la spire. Il reste $\oint dl = 2\pi R$ :` },
              { f: String.raw`\vec B(M) = \frac{\mu_0 I\,R^2}{2\,(R^2 + z^2)^{3/2}}\,\vec e_z \qquad\qquad \vec B(O) = \frac{\mu_0 I}{2R}\,\vec e_z` },
              { warn: String.raw`N'intègre pas la norme $dB$ : les composantes perpendiculaires à l'axe se compensent deux à deux. Il faut projeter avant d'intégrer.` },
            ],
            crit: String.raw`$dB$ avec $d\vec l$ perpendiculaire à $PM$ (0,5) ; projection sur l'axe avec le facteur $\frac{R}{PM}$ (0,5) ; intégration sur $2\pi R$ et résultat (0,5) ; valeur au centre (0,5).` },
          { q: String.raw`On place deux spires identiques, de même axe $(Oz)$, dans les plans $z = -\dfrac{d}{2}$ et $z = +\dfrac{d}{2}$. Elles sont parcourues par le même courant $I$, dans le même sens. Exprime le champ au point $O$, milieu des deux centres, puis simplifie dans le cas $d = R$.`, pts: 1,
            corr: [
              { p: String.raw`Principe de superposition. Le point $O$ est à la distance $\dfrac{d}{2}$ du centre de chaque spire, et les deux champs ont le même sens (mêmes courants, même sens) :` },
              { f: String.raw`B(O) = 2\times\frac{\mu_0 I\,R^2}{2\left(R^2 + \frac{d^2}{4}\right)^{3/2}} = \frac{\mu_0 I\,R^2}{\left(R^2 + \frac{d^2}{4}\right)^{3/2}}` },
              { p: String.raw`Pour $d = R$ : $R^2 + \dfrac{R^2}{4} = \dfrac{5R^2}{4}$ et $\left(\dfrac{5R^2}{4}\right)^{3/2} = \dfrac{5\sqrt 5}{8}\,R^3$.` },
              { f: String.raw`B(O) = \frac{8}{5\sqrt 5}\,\frac{\mu_0 I}{R} \approx 0{,}72\,\frac{\mu_0 I}{R}` },
            ],
            crit: String.raw`Superposition avec $z = \frac{d}{2}$ pour chaque spire (0,5) ; simplification pour $d = R$ (0,5).` },
          { q: String.raw`Que vaut le champ en $O$ si l'on inverse le sens du courant dans une seule des deux spires ? Justifie sans calcul.`, pts: 0.5,
            corr: [
              { p: String.raw`Les deux spires créent alors en $O$ des champs de même norme (même distance $\dfrac{d}{2}$, même intensité) mais de sens opposés. Ils se compensent : $\vec B(O) = \vec 0$.` },
            ],
            crit: String.raw`Champ nul (0,25) ; justification par des normes égales et des sens opposés (0,25).` },
        ],
      },
      {
        t: String.raw`Conducteur cylindrique à densité de courant non uniforme`,
        from: String.raw`dans l'esprit du TD5, exercices 6 et 7`,
        enonce: [
          { p: String.raw`Un conducteur cylindrique plein, infini, d'axe $(Oz)$ et de rayon $R$, est parcouru par un courant de densité volumique non uniforme :` },
          { f: String.raw`\vec j = j_0\,\frac{r}{R}\,\vec e_z \quad\text{pour } r \le R`, n: String.raw`$j_0$ est une constante positive, $r$ est la distance à l'axe.` },
        ],
        q: [
          { q: String.raw`Calcule l'intensité totale $I$ qui traverse une section droite du conducteur, en fonction de $j_0$ et $R$.`, pts: 1,
            corr: [
              { p: String.raw`L'intensité est le flux de $\vec j$ à travers la section. Comme $j$ dépend de $r$, on découpe le disque en couronnes de rayon $r$ et de largeur $dr$, de surface $dS = 2\pi r\,dr$ :` },
              { f: String.raw`I = \iint \vec j\cdot d\vec S = \int_0^R j_0\,\frac{r}{R}\,2\pi r\,dr = \frac{2\pi j_0}{R}\cdot\frac{R^3}{3} = \frac{2\pi j_0 R^2}{3}` },
              { warn: String.raw`$I = j\times S$ ne marche que si $j$ est uniforme. Ici $j_0\,\pi R^2$ est faux.` },
            ],
            crit: String.raw`Élément de surface $2\pi r\,dr$ et intégrale posée (0,5) ; résultat (0,5).` },
          { q: String.raw`Par les symétries et les invariances, donne la direction de $\vec B$ en un point $M$ quelconque et les variables dont il dépend.`, pts: 1,
            corr: [
              { p: String.raw`Le plan $(M, \vec e_r, \vec e_z)$, qui contient l'axe, est un plan de symétrie des courants : $\vec B(M)$ lui est perpendiculaire, donc porté par $\vec e_\theta$.` },
              { p: String.raw`La distribution est invariante par rotation autour de $(Oz)$ et par translation le long de $(Oz)$ : $B$ ne dépend ni de $\theta$ ni de $z$.` },
              { f: String.raw`\vec B(M) = B_\theta(r)\,\vec e_\theta` },
            ],
            crit: String.raw`Plan de symétrie et champ perpendiculaire (0,5) ; les deux invariances et la conclusion (0,5).` },
          { q: String.raw`Avec le théorème d'Ampère, détermine $\vec B$ à l'intérieur du conducteur ($r \lt R$).`, pts: 1.5,
            corr: [
              { p: String.raw`Contour d'Ampère : le cercle d'axe $(Oz)$ et de rayon $r$, orienté dans le sens de $\vec e_\theta$ (règle de la main droite avec $\vec e_z$). Sur ce cercle $\vec B$ est tangent et de norme constante :` },
              { f: String.raw`\oint \vec B\cdot d\vec l = B_\theta(r)\times 2\pi r` },
              { p: String.raw`Courant enlacé : on reprend le calcul de la question 1 en s'arrêtant à $r$.` },
              { f: String.raw`I_{\text{enlacé}} = \int_0^r j_0\,\frac{r'}{R}\,2\pi r'\,dr' = \frac{2\pi j_0\,r^3}{3R}` },
              { f: String.raw`B_\theta\times 2\pi r = \mu_0\,\frac{2\pi j_0\,r^3}{3R} \quad\Longrightarrow\quad \vec B = \frac{\mu_0\,j_0\,r^2}{3R}\,\vec e_\theta` },
              { warn: String.raw`Le réflexe $I_{\text{enlacé}} = I\,\dfrac{r^2}{R^2}$ vient du cas uniforme. Ici il faut refaire l'intégrale : on trouve $I\,\dfrac{r^3}{R^3}$.` },
            ],
            crit: String.raw`Contour circulaire orienté et circulation $2\pi r\,B_\theta$ (0,5) ; courant enlacé par intégration (0,5) ; résultat en $r^2$ (0,5).` },
          { q: String.raw`Détermine $\vec B$ à l'extérieur ($r \gt R$), en fonction de $j_0$ puis de $I$.`, pts: 1,
            corr: [
              { p: String.raw`Même contour, mais tout le courant est enlacé : $I_{\text{enlacé}} = I = \dfrac{2\pi j_0 R^2}{3}$.` },
              { f: String.raw`B_\theta\times 2\pi r = \mu_0 I \quad\Longrightarrow\quad \vec B = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta = \frac{\mu_0\,j_0\,R^2}{3r}\,\vec e_\theta` },
              { p: String.raw`Vu de l'extérieur, le conducteur crée le même champ qu'un fil infini parcouru par $I$, quelle que soit la répartition du courant dans la section.` },
            ],
            crit: String.raw`Courant enlacé total (0,5) ; les deux expressions (0,5).` },
          { q: String.raw`Vérifie la continuité de $B$ en $r = R$ et décris l'allure de la courbe $B_\theta(r)$.`, pts: 0.5,
            corr: [
              { p: String.raw`En $r = R$, les deux expressions donnent $\dfrac{\mu_0\,j_0\,R}{3}$ : le champ est continu, ce qui est attendu pour un courant réparti en volume.` },
              { p: String.raw`La courbe part de zéro sur l'axe, monte comme une parabole ($r^2$) jusqu'à son maximum en $r = R$, puis décroît en $\dfrac{1}{r}$.` },
            ],
            crit: String.raw`Continuité vérifiée (0,25) ; parabole puis décroissance en $\frac{1}{r}$, maximum en $R$ (0,25).` },
          { q: String.raw`On entoure le conducteur d'une gaine cylindrique très fine, de même axe et de rayon $R_2 \gt R$, parcourue par le courant total $I$ dans le sens de $-\vec e_z$. Que devient le champ pour $R \lt r \lt R_2$, puis pour $r \gt R_2$ ?`, pts: 0.5,
            corr: [
              { p: String.raw`Les symétries sont inchangées, on garde le même contour circulaire.` },
              { list: [
                String.raw`Pour $R \lt r \lt R_2$ : le cercle n'enlace que le conducteur central. Le champ est inchangé, $\vec B = \dfrac{\mu_0 I}{2\pi r}\,\vec e_\theta$.`,
                String.raw`Pour $r \gt R_2$ : le courant enlacé vaut $I - I = 0$, donc $\vec B = \vec 0$. C'est le principe du câble coaxial.`,
              ] },
            ],
            crit: String.raw`Champ inchangé entre les deux conducteurs (0,25) ; champ nul à l'extérieur avec la raison (0,25).` },
        ],
      },
      {
        t: String.raw`Force de Laplace sur un cadre, puis effet Hall`,
        from: String.raw`cours (forces de Laplace) et TD5, exercice 9`,
        enonce: [
          { p: String.raw`Partie A. Un fil rectiligne infini, porté par l'axe $(Oy)$, est parcouru par un courant $I_1$ dans le sens de $+\vec e_y$. Un cadre rectangulaire rigide $PQRS$, placé dans le plan $(Oxy)$, est parcouru par un courant $I_2$. Ses côtés $SP$ et $QR$, de longueur $L$, sont parallèles au fil, aux abscisses $x = d$ et $x = d + a$. Dans le côté $SP$, le plus proche du fil, le courant $I_2$ circule dans le sens de $+\vec e_y$.` },
          { svg: figCadre, cap: String.raw`Le fil infini et le cadre, dans le même plan. Les flèches donnent le sens des courants.` },
          { p: String.raw`Partie B. Une plaquette de semi-conducteur de largeur $b$ (selon $y$) et d'épaisseur $h$ (selon $z$) est parcourue par un courant $I$ dans le sens de $+\vec e_x$, réparti uniformément. Elle est placée dans un champ uniforme $\vec B = B\,\vec e_z$. Les porteurs de charge sont des électrons, de charge $-e$ et de densité volumique $n$.` },
          { svg: figHall, cap: String.raw`La plaquette vue de dessus. Le champ $\vec B$ sort de la figure.` },
        ],
        q: [
          { q: String.raw`Partie A. Donne le champ $\vec B_1$ créé par le fil en un point du plan $(Oxy)$ d'abscisse $x \gt 0$ (norme, direction, sens). Déduis-en la force de Laplace $\vec F_{SP}$ sur le côté $SP$. Le fil attire-t-il ou repousse-t-il ce côté ?`, pts: 1,
            corr: [
              { p: String.raw`Champ du fil infini : norme $\dfrac{\mu_0 I_1}{2\pi x}$, orthoradial autour du fil. Avec la règle de la main droite (pouce selon $+\vec e_y$), le champ entre dans la feuille du côté $x \gt 0$ :` },
              { f: String.raw`\vec B_1 = -\frac{\mu_0 I_1}{2\pi x}\,\vec e_z`, n: String.raw`Contrôle : $\vec e_y\wedge\vec e_x = -\vec e_z$.` },
              { p: String.raw`Sur $SP$, le champ est uniforme ($x = d$) et $I_2\,\vec L = I_2 L\,\vec e_y$ :` },
              { f: String.raw`\vec F_{SP} = I_2 L\,\vec e_y\wedge\vec B_1 = -\frac{\mu_0 I_1 I_2 L}{2\pi d}\,(\vec e_y\wedge\vec e_z) = -\frac{\mu_0 I_1 I_2 L}{2\pi d}\,\vec e_x` },
              { p: String.raw`La force est dirigée vers le fil : deux courants parallèles et de même sens s'attirent.` },
            ],
            crit: String.raw`Champ du fil avec le bon sens (0,5) ; force sur $SP$ et attraction (0,5).` },
          { q: String.raw`Calcule la force sur le côté $QR$, justifie que les forces sur $PQ$ et $RS$ se compensent, puis donne la force totale sur le cadre. Application numérique : $I_1 = 10\ \mathrm{A}$, $I_2 = 5\ \mathrm{A}$, $L = 20\ \mathrm{cm}$, $d = a = 2\ \mathrm{cm}$.`, pts: 1.5,
            corr: [
              { p: String.raw`Sur $QR$, le courant est selon $-\vec e_y$ et $x = d + a$ :` },
              { f: String.raw`\vec F_{QR} = +\frac{\mu_0 I_1 I_2 L}{2\pi (d + a)}\,\vec e_x`, n: String.raw`Courants de sens opposés : répulsion, mais plus faible car le côté est plus loin.` },
              { p: String.raw`Les côtés $PQ$ et $RS$ occupent les mêmes abscisses, de $d$ à $d + a$, et sont parcourus en sens opposés. En chaque abscisse $x$, les forces élémentaires $I_2\,d\vec l\wedge\vec B_1$ sont opposées : $\vec F_{PQ} + \vec F_{RS} = \vec 0$.` },
              { f: String.raw`\vec F = -\frac{\mu_0 I_1 I_2 L}{2\pi}\left(\frac{1}{d} - \frac{1}{d + a}\right)\vec e_x = -\frac{\mu_0 I_1 I_2 L\,a}{2\pi\,d\,(d + a)}\,\vec e_x` },
              { p: String.raw`Le cadre est attiré par le fil. Avec $\dfrac{\mu_0}{2\pi} = 2\cdot 10^{-7}$ et $\dfrac{1}{0{,}02} - \dfrac{1}{0{,}04} = 25\ \mathrm{m^{-1}}$ :` },
              { f: String.raw`F = 2\cdot 10^{-7}\times 10\times 5\times 0{,}2\times 25 = 5\cdot 10^{-5}\ \mathrm{N}` },
              { warn: String.raw`Le champ n'est pas uniforme sur le cadre : c'est pour cela que la force totale n'est pas nulle. Dans un champ uniforme, la force de Laplace sur un circuit fermé est nulle.` },
            ],
            crit: String.raw`Force sur $QR$ avec le bon sens (0,5) ; compensation des deux autres côtés justifiée (0,25) ; force totale littérale (0,5) ; valeur $5\cdot 10^{-5}\ \mathrm{N}$ (0,25).` },
          { q: String.raw`Partie B. Exprime la vitesse $v$ des électrons en fonction de $I$, $n$, $e$, $b$ et $h$. Dans quel sens se déplacent-ils ?`, pts: 0.5,
            corr: [
              { p: String.raw`Le courant est uniforme sur la section $b\,h$ : $j = \dfrac{I}{b\,h}$. Et $j = n\,e\,v$ en norme.` },
              { f: String.raw`v = \frac{I}{n\,e\,b\,h}` },
              { p: String.raw`Les électrons, de charge négative, se déplacent en sens inverse du courant : $\vec v = -v\,\vec e_x$.` },
            ],
            crit: String.raw`Expression de $v$ (0,25) ; sens opposé au courant (0,25).` },
          { q: String.raw`Vers quelle face les électrons sont-ils déviés ? Déduis-en le sens du champ de Hall $\vec E_H$, puis montre que la tension de Hall vaut $U_H = \dfrac{I\,B}{n\,e\,h}$. Quelle face est au potentiel le plus élevé ?`, pts: 1,
            corr: [
              { f: String.raw`\vec F_m = -e\,\vec v\wedge\vec B = -e\,(-v\,\vec e_x)\wedge(B\,\vec e_z) = e\,v\,B\,(\vec e_x\wedge\vec e_z) = -e\,v\,B\,\vec e_y` },
              { p: String.raw`Les électrons sont déviés vers la face $y = -\dfrac{b}{2}$, qui se charge négativement. La face $y = +\dfrac{b}{2}$ se charge positivement. Le champ de Hall va de la face positive vers la face négative : $\vec E_H$ est selon $-\vec e_y$.` },
              { p: String.raw`En régime permanent, la force électrique compense la force magnétique :` },
              { f: String.raw`-e\,\vec E_H + \vec F_m = \vec 0 \quad\Longrightarrow\quad E_H = v\,B` },
              { f: String.raw`U_H = E_H\times b = v\,B\,b = \frac{I}{n\,e\,b\,h}\,B\,b = \frac{I\,B}{n\,e\,h}` },
              { p: String.raw`La face $y = +\dfrac{b}{2}$ est au potentiel le plus élevé. La largeur $b$ a disparu : seule l'épaisseur $h$ compte.` },
            ],
            crit: String.raw`Force magnétique et face où vont les électrons (0,5) ; équilibre $E_H = vB$ et expression de $U_H$ (0,25) ; face au potentiel le plus élevé (0,25).` },
          { q: String.raw`Application numérique : $I = 1{,}6\ \mathrm{mA}$, $B = 0{,}5\ \mathrm{T}$, $h = 0{,}1\ \mathrm{mm}$, $n = 10^{22}\ \mathrm{m^{-3}}$, $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$. Calcule $U_H$. Que changerait-on si les porteurs étaient des trous, de charge $+e$ ?`, pts: 1,
            corr: [
              { f: String.raw`U_H = \frac{1{,}6\cdot 10^{-3}\times 0{,}5}{10^{22}\times 1{,}6\cdot 10^{-19}\times 10^{-4}} = \frac{8\cdot 10^{-4}}{0{,}16} = 5\cdot 10^{-3}\ \mathrm{V} = 5\ \mathrm{mV}` },
              { p: String.raw`Avec des trous, $\vec v = +v\,\vec e_x$ et $\vec F_m = e\,v\,B\,(\vec e_x\wedge\vec e_z) = -e\,v\,B\,\vec e_y$ : les trous sont déviés vers la même face $y = -\dfrac{b}{2}$, qui devient cette fois positive. La tension de Hall garde la même valeur mais change de signe.` },
              { p: String.raw`C'est ce qui permet, en mesurant le signe de $U_H$, de savoir si un semi-conducteur est dopé N ou P.` },
              { warn: String.raw`Convertis tout en unités SI avant de calculer : $h = 10^{-4}\ \mathrm{m}$ et $I = 1{,}6\cdot 10^{-3}\ \mathrm{A}$.` },
            ],
            crit: String.raw`Valeur $5\ \mathrm{mV}$ avec les conversions (0,5) ; même face atteinte par les trous, signe de $U_H$ inversé (0,5).` },
        ],
      },
    ],
  },
};

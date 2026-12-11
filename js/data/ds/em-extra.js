// Sujets hors TD (TD bis, fil infini, partiels blancs) : un bloc par sujet, chacun avec ses propres outils de dessin.

// ---- em-c.js
const part0 = (() => {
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

return {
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
})();

// ---- em-f.js
const part1 = (() => {
// DS blanc supplémentaire d'électromagnétisme : second sujet sur le TD4 (conducteurs et condensateurs), un peu plus exigeant.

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
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const ell = (cx, cy, rx, ry, c = C) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"/>`;

// Exercice 1 : fil cylindrique parcouru par un courant.
const figFil = svg(520, 190,
  ln(100, 55, 410, 55) + ln(100, 115, 410, 115) + ell(100, 85, 12, 30) + ell(410, 85, 12, 30) +
  arr(22, 85, 82, 85, ACC) + tx(52, 75, it('I'), 'middle', ACC) + arr(428, 85, 488, 85, ACC) + tx(458, 75, it('I'), 'middle', ACC) +
  arr(170, 75, 250, 75, ACC) + tx(258, 79, it('j'), 'start', ACC) +
  arr(170, 99, 250, 99, SUN) + tx(258, 103, it('E'), 'start', SUN) +
  tx(432, 124, `section ${it('s')}`, 'start') +
  darr(100, 150, 410, 150) + tx(255, 170, it('ℓ'), 'middle') +
  tx(100, 38, it('A'), 'middle') + tx(380, 38, it('B'), 'middle'));

// Exercice 2 : boule conductrice A dans une coquille conductrice épaisse B (coupe).
const figCoquille = svg(440, 330, (() => {
  const cx = 190, cy = 165, r1 = 40, r2 = 80, r3 = 120;
  const p = (r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const [x1, y1] = p(r1, 0), [x2, y2] = p(r2, 40), [x3, y3] = p(r3, 80);
  return circ(cx, cy, r1, ACC) + circ(cx, cy, r2) + circ(cx, cy, r3) +
    dot(cx, cy) + tx(cx - 8, cy - 6, it('O'), 'end') +
    tx(cx - 18, cy + 24, `${it('A')}`, 'middle', ACC) +
    tx(cx, cy - 56, 'vide', 'middle') + tx(cx, cy - 94, `${it('B')} (métal)`, 'middle') +
    arr(cx, cy, x1, y1) + tx(cx + 24, cy - 7, `${it('R')}${sb('1')}`, 'middle') +
    arr(cx, cy, x2, y2) + tx(x2 - 34, y2 - 6, `${it('R')}${sb('2')}`, 'end') +
    arr(cx, cy, x3, y3) + tx(x3 - 12, y3 - 22, `${it('R')}${sb('3')}`, 'end') +
    ln(340, 60, 362, 60, ACC) + tx(370, 64, `boule ${it('A')}`) +
    ln(340, 84, 362, 84) + tx(370, 88, `faces de ${it('B')}`);
})());

// Exercice 3 : condensateur plan et lame métallique (coupe).
const figLame = svg(480, 270,
  rect(110, 205, 250, 10, ACC) + rect(110, 55, 250, 10, ACC) + rect(110, 112, 250, 47, SUN) +
  tx(100, 215, `+${it('Q')}`, 'end', ACC) + tx(100, 65, `−${it('Q')}`, 'end', ACC) +
  tx(235, 140, 'lame métallique (neutre)', 'middle', SUN) +
  arr(190, 202, 190, 166) + tx(198, 190, it('E')) + arr(190, 108, 190, 70) + tx(198, 94, it('E')) +
  arr(50, 245, 50, 30, C, '4 4') + tx(58, 38, it('z')) + ln(44, 205, 56, 205) + tx(40, 209, '0', 'end') + ln(44, 65, 56, 65) + tx(40, 69, it('e'), 'end') +
  darr(385, 66, 385, 204) + tx(393, 195, it('e')) +
  darr(420, 113, 420, 158) + tx(428, 140, it('d')) +
  tx(235, 240, `armature positive, aire ${it('S')}`, 'middle') + tx(235, 44, 'armature négative', 'middle'));

// Exercice 4 : condensateur cylindrique (coupe) et branchement sur un second condensateur.
const figCyl = svg(440, 300, (() => {
  const cx = 150, cy = 150, r1 = 8, r2 = 120;
  const a = 35 * Math.PI / 180, b = 200 * Math.PI / 180;
  const mx = cx + 66 * Math.cos(b), my = cy + 66 * Math.sin(b);
  return circ(cx, cy, r1, ACC) + circ(cx, cy, r2) +
    arr(cx, cy, cx + r2 * Math.cos(a), cy + r2 * Math.sin(a)) + tx(cx + 62, cy + 62, `${it('R')}${sb('2')}`) +
    ln(cx, cy, mx, my, SUN) + dot(mx, my, SUN) + tx(mx - 8, my - 6, it('M'), 'end', SUN) + tx(cx - 34, cy - 20, it('r'), 'middle', SUN) +
    ln(cx + 6, cy - 7, 290, 70, ACC, '3 3') + tx(296, 66, `âme, rayon ${it('R')}${sb('1')}`, 'start', ACC) + tx(296, 84, `potentiel ${it('U')}${sb('0')}`, 'start', ACC) +
    tx(296, 150, `gaine, rayon ${it('R')}${sb('2')}`) + tx(296, 168, 'reliée à la Terre') +
    tx(cx, 22, `axe (${it('Oz')}) vers toi`, 'middle');
})());

const figPartage = svg(520, 220, (() => {
  const cond = (x) => ln(x, 50, x, 100) + ln(x - 22, 100, x + 22, 100) + ln(x - 22, 120, x + 22, 120) + ln(x, 120, x, 170);
  return cond(130) + cond(390) +
    ln(130, 50, 235, 50) + ln(285, 50, 390, 50) + dot(235, 50) + dot(285, 50) + ln(235, 50, 278, 28) + tx(260, 20, it('K'), 'middle') +
    ln(130, 170, 390, 170) +
    tx(160, 98, `+${it('Q')}${sb('0')}`, 'start', ACC) + tx(160, 130, `−${it('Q')}${sb('0')}`, 'start', ACC) +
    tx(100, 106, `${it('C')}${sb('1')}`, 'end') + tx(100, 124, '10 pF', 'end') +
    tx(420, 106, `${it('C')}${sb('2')}`) + tx(420, 124, 'déchargé') +
    tx(182, 42, 'âmes', 'middle') + tx(338, 42, 'âmes', 'middle') + tx(260, 190, 'gaines', 'middle');
})());

return {
  'em-td4b': {
    chapter: 'em-4',
    td: 'TD4 bis',
    title: String.raw`Conducteurs et condensateurs : second sujet`,
    intro: String.raw`Second sujet sur le TD4, un peu plus exigeant que le premier, à faire en 1 h 30 sans calculatrice. Il reprend toutes les compétences du chapitre dans des situations nouvelles : loi d'Ohm locale, influence totale dans un conducteur creux, condensateur plan qu'on modifie à charge constante puis à tension constante, condensateur cylindrique et partage de charge. Les quatre exercices sont indépendants.`,
    calc: false,
    exos: [
      {
        t: String.raw`Fil conducteur : densité de courant, loi d'Ohm locale, résistance`,
        from: String.raw`d'après le cours, chapitre 3, partie 1 (conduction électrique)`,
        enonce: [
          { p: String.raw`Un fil métallique cylindrique, de longueur $\ell = 20\ \mathrm{m}$ et de section droite $s = 2\ \mathrm{mm^2}$, est parcouru par un courant permanent d'intensité $I = 16\ \mathrm{A}$, réparti uniformément sur la section et dirigé de l'extrémité $A$ vers l'extrémité $B$.` },
          { svg: figFil, cap: String.raw`Le fil, sa section $s$, sa longueur $\ell$, les vecteurs $\vec j$ et $\vec E$.` },
          { p: String.raw`Données : conductivité du métal $\gamma = 4\cdot 10^{7}\ \mathrm{S\cdot m^{-1}}$ ; densité d'électrons libres $n = 1\cdot 10^{29}\ \mathrm{m^{-3}}$ ; charge élémentaire $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$.` },
        ],
        q: [
          { q: String.raw`Calcule la norme $j$ de la densité de courant, puis la vitesse d'ensemble $v$ des électrons libres. Dans quel sens se déplacent-ils par rapport à $\vec j$ ?`, pts: 1,
            corr: [
              { p: String.raw`Le courant est uniforme sur la section, donc $I = j\,s$. Attention à l'unité : $s = 2\ \mathrm{mm^2} = 2\cdot 10^{-6}\ \mathrm{m^2}$.` },
              { f: String.raw`j = \frac{I}{s} = \frac{16}{2\cdot 10^{-6}} = 8\cdot 10^{6}\ \mathrm{A\cdot m^{-2}}` },
              { p: String.raw`La densité de courant s'écrit $\vec j = \rho\,\vec v$, où $\rho$ est la densité volumique des charges mobiles. Ici ce sont les électrons : $\rho = -n\,e$, de valeur absolue $n\,e = 10^{29}\times 1{,}6\cdot 10^{-19} = 1{,}6\cdot 10^{10}\ \mathrm{C\cdot m^{-3}}$.` },
              { f: String.raw`v = \frac{j}{n\,e} = \frac{8\cdot 10^{6}}{1{,}6\cdot 10^{10}} = 5\cdot 10^{-4}\ \mathrm{m\cdot s^{-1}} = 0{,}5\ \mathrm{mm\cdot s^{-1}}` },
              { p: String.raw`Comme $\rho$ est négative, $\vec v$ est opposée à $\vec j$ : les électrons vont de $B$ vers $A$, à contre-sens du courant.` },
              { warn: String.raw`$1\ \mathrm{mm^2} = 10^{-6}\ \mathrm{m^2}$, et non $10^{-3}\ \mathrm{m^2}$. Vérifie l'ordre de grandeur : la vitesse d'ensemble est toujours très faible, de l'ordre du millimètre par seconde.` },
            ],
            crit: String.raw`$j = 8\cdot 10^{6}\ \mathrm{A\cdot m^{-2}}$ avec la bonne conversion (0,5) ; $v = 0{,}5\ \mathrm{mm\cdot s^{-1}}$ (0,25) ; électrons à contre-sens de $\vec j$ (0,25).` },
          { q: String.raw`Énonce la loi d'Ohm locale. Déduis-en la direction, le sens et la norme du champ électrique $\vec E$ dans le fil, puis la tension $U = V_A - V_B$ entre ses extrémités.`, pts: 1,
            corr: [
              { f: String.raw`\vec j = \gamma\,\vec E` },
              { p: String.raw`$\gamma$ est positive : $\vec E$ a la direction et le sens de $\vec j$, il est donc parallèle à l'axe du fil et dirigé de $A$ vers $B$. Comme $\vec j$ est uniforme, $\vec E$ l'est aussi.` },
              { f: String.raw`E = \frac{j}{\gamma} = \frac{8\cdot 10^{6}}{4\cdot 10^{7}} = 0{,}2\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`La tension est la circulation du champ de $A$ à $B$, le long du fil. Le champ est uniforme et parallèle au déplacement :` },
              { f: String.raw`U = V_A - V_B = \int_A^B \vec E\cdot d\vec l = E\,\ell = 0{,}2\times 20 = 4\ \mathrm{V}` },
              { p: String.raw`$U$ est positive : le potentiel décroît dans le sens du champ, donc dans le sens du courant.` },
            ],
            crit: String.raw`Loi $\vec j = \gamma\vec E$ et champ dans le sens du courant (0,25) ; $E = 0{,}2\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $U = E\,\ell$ par circulation (0,25) ; $U = 4\ \mathrm{V}$ (0,25).` },
          { q: String.raw`À partir des relations précédentes, établis l'expression de la résistance $R$ du fil en fonction de $\gamma$, $\ell$ et $s$. Calcule $R$ et vérifie la cohérence avec $U$ et $I$.`, pts: 1,
            corr: [
              { p: String.raw`On a $I = j\,s = \gamma\,E\,s$ et $U = E\,\ell$. On élimine $E$ en faisant le rapport :` },
              { f: String.raw`\frac{U}{I} = \frac{E\,\ell}{\gamma\,E\,s} \quad\Longrightarrow\quad U = R\,I \quad\text{avec}\quad R = \frac{1}{\gamma}\,\frac{\ell}{s}` },
              { f: String.raw`R = \frac{20}{4\cdot 10^{7}\times 2\cdot 10^{-6}} = \frac{20}{80} = 0{,}25\ \mathrm{\Omega}` },
              { p: String.raw`Vérification : $\dfrac{U}{I} = \dfrac{4}{16} = 0{,}25\ \mathrm{\Omega}$. C'est cohérent.` },
            ],
            crit: String.raw`Démonstration à partir de $I = \gamma E s$ et $U = E\ell$ (0,5) ; $R = \frac{\ell}{\gamma s}$ (0,25) ; $R = 0{,}25\ \mathrm{\Omega}$ (0,25).` },
          { q: String.raw`Le cours affirme que le champ est nul dans un conducteur en équilibre. Pourquoi n'est-ce pas contradictoire avec le champ trouvé ici ? On débranche le générateur : que valent, une fois l'équilibre atteint, $\vec j$, $\vec E$ et la différence de potentiel $V_A - V_B$ ? Enfin, le fil chauffe : comment varie sa résistance ?`, pts: 1,
            corr: [
              { p: String.raw`Un conducteur est en équilibre électrostatique quand il n'est parcouru par aucun courant macroscopique : $\vec j = \vec 0$. C'est de là que vient $\vec E_{\text{int}} = \vec 0$, par la loi d'Ohm locale. Ici le fil est parcouru par un courant : il n'est pas en équilibre, et le champ $\vec E = \vec j/\gamma$ n'est pas nul.` },
              { p: String.raw`Une fois le générateur débranché et l'équilibre atteint :` },
              { list: [
                String.raw`$\vec j = \vec 0$ : plus de courant.`,
                String.raw`$\vec E = \vec j/\gamma = \vec 0$ en tout point du métal.`,
                String.raw`$\vec E = -\overrightarrow{\text{grad}}\,V = \vec 0$, donc le potentiel est uniforme : $V_A - V_B = 0$.`,
              ] },
              { p: String.raw`Dans un métal, $\gamma$ diminue quand la température augmente. Comme $R = \dfrac{\ell}{\gamma\,s}$, la résistance du fil augmente quand il chauffe.` },
              { warn: String.raw`« Champ nul dans un conducteur » n'est vrai qu'à l'équilibre. Dans un fil parcouru par un courant, il y a un champ, et c'est lui qui met les charges en mouvement.` },
            ],
            crit: String.raw`Le fil n'est pas en équilibre car $\vec j \neq \vec 0$ (0,5) ; à l'équilibre $\vec j = \vec 0$, $\vec E = \vec 0$, $V_A = V_B$ (0,25) ; $\gamma$ diminue donc $R$ augmente (0,25).` },
        ],
      },
      {
        t: String.raw`Boule conductrice dans une coquille conductrice : influence totale`,
        from: String.raw`d'après le cours (charge dans une cavité, influence totale) et le TD4, exercice 4`,
        enonce: [
          { p: String.raw`Une boule conductrice $A$, de centre $O$ et de rayon $R_1$, porte la charge $q \gt 0$. Elle est placée au centre d'une coquille sphérique conductrice $B$, épaisse, de rayon intérieur $R_2$ et de rayon extérieur $R_3$. La coquille $B$ est isolée et globalement neutre. Entre $A$ et $B$, et à l'extérieur de $B$, c'est le vide. L'ensemble est en équilibre électrostatique.` },
          { svg: figCoquille, cap: String.raw`Vue en coupe. Le métal de $B$ occupe la zone $R_2 \lt r \lt R_3$.` },
          { p: String.raw`On utilise les coordonnées sphériques de centre $O$. Par symétrie, le champ est radial et ne dépend que de $r$ : $\vec E = E(r)\,\vec u_r$, et les charges se répartissent uniformément sur chaque surface. Le potentiel est pris nul à l'infini.` },
          { p: String.raw`Données : $R_1 = 3\ \mathrm{cm}$, $R_2 = 6\ \mathrm{cm}$, $R_3 = 9\ \mathrm{cm}$, $q = 2\ \mathrm{nC}$, $K = \dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI.` },
        ],
        q: [
          { q: String.raw`Où se trouve la charge de $A$ ? Détermine, en le justifiant par le théorème de Gauss, la charge $q_{\text{int}}$ portée par la face intérieure de $B$ ($r = R_2$), puis la charge $q_{\text{ext}}$ portée par sa face extérieure ($r = R_3$).`, pts: 1,
            corr: [
              { p: String.raw`$A$ est un conducteur en équilibre : sa charge $q$ est entièrement à sa surface, en $r = R_1$, avec la densité $\sigma_A = \dfrac{q}{4\pi R_1^2}$.` },
              { p: String.raw`Surface de Gauss : une sphère de centre $O$ et de rayon $r$ avec $R_2 \lt r \lt R_3$, donc tracée dans le métal de $B$. En chacun de ses points le champ est nul (conducteur en équilibre), donc le flux est nul et la charge intérieure aussi :` },
              { f: String.raw`q + q_{\text{int}} = 0 \quad\Longrightarrow\quad q_{\text{int}} = -q = -2\ \mathrm{nC}` },
              { p: String.raw`Le métal de $B$ ne porte aucune charge en volume. Comme $B$ est neutre, $q_{\text{int}} + q_{\text{ext}} = 0$ :` },
              { f: String.raw`q_{\text{ext}} = +q = +2\ \mathrm{nC}` },
              { p: String.raw`C'est l'influence totale : la face en regard de $A$ porte exactement la charge opposée à celle de $A$.` },
            ],
            crit: String.raw`Charge de $A$ en surface (0,25) ; surface de Gauss dans le métal, flux nul (0,25) ; $q_{\text{int}} = -q$ (0,25) ; $q_{\text{ext}} = +q$ par neutralité (0,25).` },
          { q: String.raw`Détermine le champ $E(r)$ dans les quatre zones : $r \lt R_1$, $R_1 \lt r \lt R_2$, $R_2 \lt r \lt R_3$ et $r \gt R_3$. Calcule sa valeur juste à l'extérieur de $A$ et vérifie qu'elle est conforme au théorème de Coulomb.`, pts: 1.5,
            corr: [
              { p: String.raw`Dans le métal de $A$ ($r \lt R_1$) et dans celui de $B$ ($R_2 \lt r \lt R_3$), le champ est nul : ce sont des conducteurs en équilibre.` },
              { p: String.raw`Dans le vide, on applique le théorème de Gauss sur une sphère de centre $O$ et de rayon $r$ : $4\pi r^2\,E(r) = \dfrac{Q_{\text{int}}}{\varepsilon_0}$.` },
              { list: [
                String.raw`$R_1 \lt r \lt R_2$ : $Q_{\text{int}} = q$, donc $\vec E = \dfrac{q}{4\pi\varepsilon_0\,r^2}\,\vec u_r = \dfrac{Kq}{r^2}\,\vec u_r$.`,
                String.raw`$r \gt R_3$ : $Q_{\text{int}} = q - q + q = q$, donc $\vec E = \dfrac{Kq}{r^2}\,\vec u_r$ aussi.`,
              ] },
              { p: String.raw`Juste à l'extérieur de $A$, en $r = R_1$ :` },
              { f: String.raw`E(R_1) = \frac{Kq}{R_1^2} = \frac{9\cdot 10^{9}\times 2\cdot 10^{-9}}{(3\cdot 10^{-2})^2} = \frac{18}{9\cdot 10^{-4}} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Théorème de Coulomb : le champ au voisinage de $A$ doit valoir $\dfrac{\sigma_A}{\varepsilon_0}\,\vec n_{\text{ext}}$ avec $\vec n_{\text{ext}} = \vec u_r$. Or $\dfrac{\sigma_A}{\varepsilon_0} = \dfrac{q}{4\pi\varepsilon_0 R_1^2} = \dfrac{Kq}{R_1^2}$ : c'est bien la même expression.` },
              { warn: String.raw`La coquille neutre ne fait pas écran : à l'extérieur de $B$, le champ est le même que si $A$ était seule. En revanche le champ est nul dans l'épaisseur du métal, zone que l'on oublie souvent.` },
            ],
            crit: String.raw`Champ nul dans les deux métaux (0,5) ; $\frac{Kq}{r^2}$ entre $A$ et $B$ et à l'extérieur, avec la charge intérieure (0,5) ; $E(R_1) = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; accord avec $\frac{\sigma_A}{\varepsilon_0}$ (0,25).` },
          { q: String.raw`Calcule le potentiel $V_B$ de la coquille, puis le potentiel $V_A$ de la boule. Compare $V_A$ au potentiel qu'aurait la boule $A$ si elle était seule dans l'espace.`, pts: 1.5,
            corr: [
              { p: String.raw`On part de l'infini, où $V = 0$, et on remonte vers le centre avec $dV = -E(r)\,dr$.` },
              { p: String.raw`Pour $r \ge R_3$, le champ est celui d'une charge ponctuelle $q$ : $V(r) = \dfrac{Kq}{r}$. La coquille est un volume équipotentiel, son potentiel est la valeur en $r = R_3$ :` },
              { f: String.raw`V_B = \frac{Kq}{R_3} = \frac{18}{9\cdot 10^{-2}} = 200\ \mathrm{V}` },
              { p: String.raw`Entre $A$ et $B$, on circule le long d'un rayon de $R_1$ à $R_2$ :` },
              { f: String.raw`V_A - V_B = \int_{R_1}^{R_2} \frac{Kq}{r^2}\,dr = Kq\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = 18\left(\frac{100}{3} - \frac{100}{6}\right) = 18\times\frac{100}{6} = 300\ \mathrm{V}` },
              { f: String.raw`V_A = V_B + 300 = 500\ \mathrm{V}` },
              { p: String.raw`Seule, la boule serait au potentiel $\dfrac{Kq}{R_1} = \dfrac{18}{3\cdot 10^{-2}} = 600\ \mathrm{V}$. La présence de la coquille abaisse son potentiel de $100\ \mathrm{V}$ : dans l'épaisseur du métal, entre $R_2$ et $R_3$, le champ est nul et le potentiel ne varie pas.` },
              { warn: String.raw`N'écris pas $V_A = \frac{Kq}{R_1}$ : cette formule suppose que le champ vaut $\frac{Kq}{r^2}$ de $R_1$ jusqu'à l'infini, ce qui est faux dans le métal de $B$.` },
            ],
            crit: String.raw`$V_B = \frac{Kq}{R_3} = 200\ \mathrm{V}$ (0,5) ; circulation entre $R_1$ et $R_2$, $V_A - V_B = 300\ \mathrm{V}$ (0,5) ; $V_A = 500\ \mathrm{V}$ (0,25) ; comparaison avec $600\ \mathrm{V}$ (0,25).` },
          { q: String.raw`On relie la coquille $B$ à la Terre (potentiel nul). Que deviennent $q_{\text{ext}}$, $q_{\text{int}}$, le champ à l'extérieur de $B$ et le potentiel $V_A$ ? Déduis-en la capacité $C$ du condensateur formé par $A$ et $B$, en expression littérale puis en valeur.`, pts: 1,
            corr: [
              { p: String.raw`À l'extérieur, le théorème de Gauss donne toujours $E(r) = \dfrac{K\,(q + q_{\text{int}} + q_{\text{ext}})}{r^2}$, donc $V_B = \dfrac{K\,(q + q_{\text{int}} + q_{\text{ext}})}{R_3}$.` },
              { p: String.raw`Le raisonnement de la première question reste valable (surface de Gauss dans le métal) : $q_{\text{int}} = -q$. Il reste $V_B = \dfrac{K\,q_{\text{ext}}}{R_3}$. La Terre impose $V_B = 0$ :` },
              { f: String.raw`q_{\text{ext}} = 0 \qquad q_{\text{int}} = -q \qquad \vec E = \vec 0 \ \text{pour}\ r \gt R_3` },
              { p: String.raw`La charge $+q$ de la face extérieure s'est écoulée vers la Terre. Entre $A$ et $B$, rien n'a changé : le champ vaut toujours $\dfrac{Kq}{r^2}$, donc $V_A - V_B = 300\ \mathrm{V}$ et $V_A = 300\ \mathrm{V}$.` },
              { p: String.raw`$A$ et $B$ sont en influence totale et portent $+q$ et $-q$ sur leurs faces en regard : c'est un condensateur sphérique, de tension $U = V_A - V_B$.` },
              { f: String.raw`C = \frac{q}{U} = \frac{4\pi\varepsilon_0\,R_1 R_2}{R_2 - R_1} = \frac{2\cdot 10^{-9}}{300} \approx 6{,}7\cdot 10^{-12}\ \mathrm{F} = 6{,}7\ \mathrm{pF}` },
              { p: String.raw`La tension $U$ ne dépend pas de la charge de la face extérieure : elle valait déjà $300\ \mathrm{V}$ avant la mise à la Terre.` },
            ],
            crit: String.raw`$q_{\text{ext}} = 0$ justifié par $V_B = 0$, champ extérieur nul (0,5) ; $q_{\text{int}} = -q$ et $V_A = 300\ \mathrm{V}$ (0,25) ; $C$ littérale et valeur voisine de $6{,}7\ \mathrm{pF}$ (0,25).` },
          { q: String.raw`On retire le fil de Terre, puis on relie $A$ et $B$ par un fil conducteur. Quel est l'état final (charges, champ, potentiels) ? Quelle énergie a été libérée ?`, pts: 0.5,
            corr: [
              { p: String.raw`Une fois le fil de Terre retiré, $B$ est isolée et porte la charge totale $-q$. Reliées par un fil, $A$ et $B$ forment un seul conducteur, de charge totale $q - q = 0$, au même potentiel. La charge $+q$ de $A$ neutralise la charge $-q$ de la face intérieure de $B$ : il ne reste aucune charge, le champ est nul partout et les potentiels sont nuls.` },
              { p: String.raw`Le condensateur s'est déchargé. L'énergie libérée est celle qu'il stockait :` },
              { f: String.raw`W_E = \frac{1}{2}\,q\,U = \frac{1}{2}\times 2\cdot 10^{-9}\times 300 = 3\cdot 10^{-7}\ \mathrm{J} = 0{,}3\ \mathrm{\mu J}` },
            ],
            crit: String.raw`État final entièrement déchargé (0,25) ; $W_E = \frac{1}{2}qU = 0{,}3\ \mathrm{\mu J}$ (0,25).` },
        ],
      },
      {
        t: String.raw`Condensateur plan : lame métallique, puis écartement sous tension constante`,
        from: String.raw`dans l'esprit du TD4, exercice 5 (parties A et B), avec deux variantes`,
        enonce: [
          { p: String.raw`Un condensateur plan est formé de deux armatures carrées de côté $a$, d'aire $S = a^2$, parallèles et distantes de $e$, séparées par de l'air de permittivité $\varepsilon_0$. L'armature positive est dans le plan $z = 0$, l'armature négative dans le plan $z = e$. Comme $e \ll a$, on néglige les effets de bord. Un générateur le charge sous la tension $U_0$.` },
          { p: String.raw`Données : $a = 20\ \mathrm{cm}$, $e = 3\ \mathrm{mm}$, $U_0 = 600\ \mathrm{V}$. On prendra la valeur arrondie $\varepsilon_0 = 9\cdot 10^{-12}\ \mathrm{F\cdot m^{-1}}$.` },
          { p: String.raw`Partie A (questions 1 à 4). Une fois le condensateur chargé, on débranche le générateur : le condensateur est isolé. On glisse alors entre les armatures une lame métallique neutre, parallèle aux armatures, de même aire $S$ et d'épaisseur $d = 1\ \mathrm{mm}$, sans contact avec elles.` },
          { svg: figLame, cap: String.raw`Partie A : la lame métallique entre les armatures, vue en coupe.` },
          { p: String.raw`Partie B (questions 5 et 6). On retire la lame et on rebranche le générateur : le condensateur retrouve son état initial. Le générateur reste branché et maintient la tension $U_0$ pendant qu'un opérateur écarte lentement l'armature négative, jusqu'à la distance $2e$.` },
        ],
        q: [
          { q: String.raw`État initial (sans lame). Calcule la capacité $C_0$, la charge $Q_0$, la norme $E_0$ du champ entre les armatures et l'énergie stockée $W_0$.`, pts: 0.5,
            corr: [
              { f: String.raw`C_0 = \frac{\varepsilon_0\,S}{e} = \frac{9\cdot 10^{-12}\times 4\cdot 10^{-2}}{3\cdot 10^{-3}} = 1{,}2\cdot 10^{-10}\ \mathrm{F} = 120\ \mathrm{pF}` },
              { f: String.raw`Q_0 = C_0\,U_0 = 1{,}2\cdot 10^{-10}\times 600 = 7{,}2\cdot 10^{-8}\ \mathrm{C} = 72\ \mathrm{nC}` },
              { f: String.raw`E_0 = \frac{U_0}{e} = \frac{600}{3\cdot 10^{-3}} = 2\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
              { f: String.raw`W_0 = \frac{1}{2}\,Q_0\,U_0 = \frac{1}{2}\times 7{,}2\cdot 10^{-8}\times 600 = 2{,}16\cdot 10^{-5}\ \mathrm{J} = 21{,}6\ \mathrm{\mu J}` },
            ],
            crit: String.raw`$C_0 = 120\ \mathrm{pF}$ et $Q_0 = 72\ \mathrm{nC}$ (0,25) ; $E_0 = 2\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$ et $W_0 = 21{,}6\ \mathrm{\mu J}$ (0,25).` },
          { q: String.raw`Partie A. On note $\sigma = \dfrac{Q_0}{S}$. Que vaut le champ dans la lame ? Détermine, en le justifiant, les densités de charge qui apparaissent sur ses deux faces. Que vaut le champ dans chacune des deux couches d'air ?`, pts: 1,
            corr: [
              { p: String.raw`La lame est un conducteur en équilibre : le champ y est nul.` },
              { p: String.raw`Surface de Gauss : un cylindre d'axe parallèle à $(Oz)$, dont une base est dans le métal de l'armature positive et l'autre dans le métal de la lame. Le champ est nul sur les deux bases et parallèle à la surface latérale : le flux est nul. La charge intérieure est donc nulle : la face inférieure de la lame porte la densité $-\sigma$, opposée à celle de l'armature positive.` },
              { p: String.raw`La lame est neutre : sa face supérieure porte $+\sigma$, en regard de l'armature négative qui porte $-\sigma$. C'est encore de l'influence totale.` },
              { p: String.raw`Le condensateur est isolé : $Q_0$ et donc $\sigma$ n'ont pas changé. Par le théorème de Coulomb, le champ dans chaque couche d'air vaut, au voisinage des surfaces chargées puis partout puisqu'il est uniforme :` },
              { f: String.raw`\vec E = \frac{\sigma}{\varepsilon_0}\,\vec u_z = E_0\,\vec u_z \qquad E_0 = 2\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Le champ est inchangé dans l'air et il est supprimé dans l'épaisseur de la lame.` },
            ],
            crit: String.raw`Champ nul dans la lame (0,25) ; $-\sigma$ sur la face en regard de l'armature positive, justifié (0,25) ; $+\sigma$ sur l'autre face par neutralité (0,25) ; champ $\frac{\sigma}{\varepsilon_0}$ inchangé dans l'air (0,25).` },
          { q: String.raw`Calcule la nouvelle tension $U'$ entre les armatures, puis la nouvelle capacité $C'$ (expression littérale et valeur). Le résultat dépend-il de la position de la lame entre les armatures ?`, pts: 1,
            corr: [
              { p: String.raw`On circule de l'armature positive à l'armature négative le long de $(Oz)$. Le champ vaut $E_0$ dans l'air, sur une épaisseur totale $e - d$, et $0$ dans la lame :` },
              { f: String.raw`U' = \int_0^{e} E\,dz = E_0\,(e - d) = 2\cdot 10^{5}\times 2\cdot 10^{-3} = 400\ \mathrm{V}` },
              { f: String.raw`C' = \frac{Q_0}{U'} = \frac{\sigma S}{\frac{\sigma}{\varepsilon_0}(e - d)} = \frac{\varepsilon_0\,S}{e - d} = \frac{7{,}2\cdot 10^{-8}}{400} = 1{,}8\cdot 10^{-10}\ \mathrm{F} = 180\ \mathrm{pF}` },
              { p: String.raw`Seule l'épaisseur totale d'air $e - d$ intervient : le résultat ne dépend pas de la position de la lame. Tout se passe comme si on avait rapproché les armatures de $d$.` },
              { warn: String.raw`Le condensateur est isolé : c'est $Q$ qui se conserve, pas $U$. La tension baisse de $600\ \mathrm{V}$ à $400\ \mathrm{V}$.` },
            ],
            crit: String.raw`Circulation sur l'épaisseur d'air $e - d$ (0,25) ; $U' = 400\ \mathrm{V}$ (0,25) ; $C' = \frac{\varepsilon_0 S}{e - d} = 180\ \mathrm{pF}$ (0,25) ; indépendance de la position (0,25).` },
          { q: String.raw`Calcule la variation d'énergie $\Delta W = W' - W_0$ du condensateur lors de l'introduction de la lame. Interprète son signe : la lame est-elle attirée ou repoussée par le condensateur ?`, pts: 1,
            corr: [
              { f: String.raw`W' = \frac{1}{2}\,Q_0\,U' = \frac{1}{2}\times 7{,}2\cdot 10^{-8}\times 400 = 1{,}44\cdot 10^{-5}\ \mathrm{J} = 14{,}4\ \mathrm{\mu J}` },
              { f: String.raw`\Delta W = W' - W_0 = 14{,}4 - 21{,}6 = -7{,}2\ \mathrm{\mu J}` },
              { p: String.raw`Le condensateur est isolé : il n'échange d'énergie qu'avec l'opérateur qui tient la lame. Le travail de l'opérateur vaut donc $W_{\text{op}} = \Delta W = -7{,}2\ \mathrm{\mu J}$. Il est négatif : l'opérateur retient la lame, qui est attirée vers l'intérieur du condensateur.` },
              { p: String.raw`C'est le contraire de l'exercice 5 du TD : écarter les armatures d'un condensateur isolé augmente son énergie et demande un travail positif ; ici on réduit l'épaisseur d'air, l'énergie diminue.` },
            ],
            crit: String.raw`$W' = 14{,}4\ \mathrm{\mu J}$ (0,25) ; $\Delta W = -7{,}2\ \mathrm{\mu J}$ (0,25) ; travail de l'opérateur négatif, lame attirée (0,5).` },
          { q: String.raw`Partie B. Le générateur maintient $U_0$ et l'écartement passe de $e$ à $2e$. Que deviennent la capacité, la charge, le champ et l'énergie stockée ? Calcule la variation d'énergie $\Delta W_B$ du condensateur et la variation de charge $\Delta Q$.`, pts: 1,
            corr: [
              { p: String.raw`Cette fois c'est la tension qui est imposée : $U = U_0 = 600\ \mathrm{V}$.` },
              { list: [
                String.raw`$C_1 = \dfrac{\varepsilon_0 S}{2e} = \dfrac{C_0}{2} = 60\ \mathrm{pF}$.`,
                String.raw`$Q_1 = C_1\,U_0 = \dfrac{Q_0}{2} = 36\ \mathrm{nC}$.`,
                String.raw`$E_1 = \dfrac{U_0}{2e} = \dfrac{E_0}{2} = 1\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$.`,
                String.raw`$W_1 = \dfrac{1}{2}\,C_1\,U_0^2 = \dfrac{W_0}{2} = 10{,}8\ \mathrm{\mu J}$.`,
              ] },
              { f: String.raw`\Delta W_B = W_1 - W_0 = -10{,}8\ \mathrm{\mu J} \qquad \Delta Q = Q_1 - Q_0 = -36\ \mathrm{nC}` },
              { p: String.raw`La moitié de la charge a quitté les armatures et est repartie à travers le générateur.` },
              { warn: String.raw`À charge constante, écarter les armatures augmente l'énergie ($\frac{Q^2}{2C}$ avec $C$ qui diminue). À tension constante, cela la diminue ($\frac{1}{2}CU^2$ avec $C$ qui diminue). Commence toujours par te demander quelle grandeur est fixée.` },
            ],
            crit: String.raw`$C_1 = 60\ \mathrm{pF}$ et $Q_1 = 36\ \mathrm{nC}$ (0,5) ; $E_1 = 10^{5}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $\Delta W_B = -10{,}8\ \mathrm{\mu J}$ (0,25).` },
          { q: String.raw`Quand l'écartement vaut $x$ (entre $e$ et $2e$), l'armature négative, de charge $-Q(x)$, est soumise au champ créé par la seule armature positive. Exprime la norme $F(x)$ de la force qu'elle subit en fonction de $\varepsilon_0$, $S$, $U_0$ et $x$, puis calcule le travail $W_{\text{op}}$ fourni par l'opérateur. Sachant que le générateur reçoit l'énergie $U_0\,|\Delta Q|$ quand la charge $|\Delta Q|$ le retraverse, vérifie le bilan d'énergie.`, pts: 1.5,
            corr: [
              { p: String.raw`À l'écartement $x$, la capacité vaut $\dfrac{\varepsilon_0 S}{x}$, donc $Q(x) = \dfrac{\varepsilon_0 S\,U_0}{x}$ et $\sigma(x) = \dfrac{\varepsilon_0 U_0}{x}$.` },
              { p: String.raw`L'armature positive seule crée le champ d'un plan chargé, $\dfrac{\sigma}{2\varepsilon_0}\,\vec u_z$. L'armature négative, de charge $-Q$, subit $\vec F = -Q\,\dfrac{\sigma}{2\varepsilon_0}\,\vec u_z$ : elle est attirée vers l'armature positive, avec la norme` },
              { f: String.raw`F(x) = \frac{Q(x)\,\sigma(x)}{2\varepsilon_0} = \frac{\varepsilon_0\,S\,U_0^2}{2\,x^2}` },
              { p: String.raw`Le déplacement est lent : l'opérateur exerce la force opposée, dans le sens du déplacement. La force dépend de $x$, il faut intégrer :` },
              { f: String.raw`W_{\text{op}} = \int_e^{2e} \frac{\varepsilon_0\,S\,U_0^2}{2\,x^2}\,dx = \frac{\varepsilon_0\,S\,U_0^2}{2}\left(\frac{1}{e} - \frac{1}{2e}\right) = \frac{\varepsilon_0\,S\,U_0^2}{4e} = \frac{1}{4}\,C_0\,U_0^2` },
              { f: String.raw`W_{\text{op}} = \frac{W_0}{2} = +10{,}8\ \mathrm{\mu J}` },
              { p: String.raw`Bilan. Le générateur reçoit $U_0\,|\Delta Q| = 600\times 36\cdot 10^{-9} = 21{,}6\ \mathrm{\mu J}$. Cette énergie vient de deux sources : le travail de l'opérateur ($10{,}8\ \mathrm{\mu J}$) et la baisse de l'énergie du condensateur ($10{,}8\ \mathrm{\mu J}$). On a bien :` },
              { f: String.raw`W_{\text{op}} + |\Delta W_B| = 10{,}8 + 10{,}8 = 21{,}6\ \mathrm{\mu J} = U_0\,|\Delta Q|` },
              { warn: String.raw`Deux pièges. Le champ subi par une armature est celui de l'autre seule, $\frac{\sigma}{2\varepsilon_0}$, et non $\frac{\sigma}{\varepsilon_0}$. Et à tension constante la force n'est pas constante : $W_{\text{op}}$ n'est pas égal à $F\times e$, ni à $\Delta W_B$ (le générateur échange aussi de l'énergie).` },
            ],
            crit: String.raw`$Q(x)$ et champ $\frac{\sigma}{2\varepsilon_0}$ de l'armature positive seule (0,5) ; $F(x) = \frac{\varepsilon_0 S U_0^2}{2x^2}$ (0,25) ; intégrale et $W_{\text{op}} = 10{,}8\ \mathrm{\mu J}$ (0,5) ; bilan avec $U_0|\Delta Q| = 21{,}6\ \mathrm{\mu J}$ (0,25).` },
        ],
      },
      {
        t: String.raw`Condensateur cylindrique : potentiel, densités de charge, partage de charge`,
        from: String.raw`dans l'esprit du TD4, exercices 3 et 6 (annale), et de l'exercice 1 pour le partage de charge`,
        enonce: [
          { p: String.raw`Un condensateur cylindrique de hauteur $H$ est formé d'une âme conductrice de rayon $R_1$ et d'une gaine conductrice mince de rayon $R_2 \gt R_1$, de même axe $(Oz)$, séparées par du vide. La gaine est reliée à la Terre (potentiel nul) et un générateur porte l'âme au potentiel $U_0$. À l'équilibre, l'âme porte la charge $+Q$ et la gaine la charge $-Q$, réparties uniformément. Comme $H \gg R_2$, on néglige les effets de bord et on admet que $\vec E = E(r)\,\vec u_r$ en coordonnées cylindriques.` },
          { svg: figCyl, cap: String.raw`Vue en coupe (le dessin n'est pas à l'échelle : l'âme est en réalité vingt fois plus fine que la gaine).` },
          { p: String.raw`Données : $R_1 = 0{,}5\ \mathrm{mm}$, $R_2 = 10\ \mathrm{mm}$, $H = 54\ \mathrm{cm}$, $U_0 = 600\ \mathrm{V}$, $\ln 20 \approx 3$, $\sqrt 5 \approx 2{,}2$, $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$.` },
          { svg: figPartage, cap: String.raw`Dernière question : le condensateur chargé ($C_1$) est relié au second ($C_2$) quand on ferme l'interrupteur $K$.` },
        ],
        q: [
          { q: String.raw`Par le théorème de Gauss, détermine $E(r)$ en fonction de $Q$, $H$, $\varepsilon_0$ et $r$ dans les trois zones : $r \lt R_1$, $R_1 \lt r \lt R_2$ et $r \gt R_2$.`, pts: 1,
            corr: [
              { p: String.raw`Surface de Gauss : cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$, fermé par deux disques. Le champ est radial : le flux est nul à travers les disques et vaut $E(r)\times 2\pi r\,h$ à travers la surface latérale.` },
              { list: [
                String.raw`$r \lt R_1$ : on est dans le métal de l'âme, conducteur en équilibre, donc $E = 0$ (la charge de l'âme est sur sa surface, $Q_{\text{int}} = 0$).`,
                String.raw`$R_1 \lt r \lt R_2$ : la surface entoure une hauteur $h$ de l'âme, $Q_{\text{int}} = Q\,\dfrac{h}{H}$.`,
                String.raw`$r \gt R_2$ : $Q_{\text{int}} = (Q - Q)\,\dfrac{h}{H} = 0$, donc $E = 0$.`,
              ] },
              { f: String.raw`R_1 \lt r \lt R_2 :\quad E(r)\times 2\pi r\,h = \frac{Q\,h}{\varepsilon_0\,H} \quad\Longrightarrow\quad \vec E = \frac{Q}{2\pi\varepsilon_0\,H\,r}\,\vec u_r` },
            ],
            crit: String.raw`Surface de Gauss et flux $2\pi r h\,E$ (0,25) ; charge intérieure $Q\frac{h}{H}$ et $E(r)$ entre les armatures (0,5) ; champ nul dans l'âme et à l'extérieur, justifié (0,25).` },
          { q: String.raw`Calcule la tension $U_0 = V_1 - V_2$ en fonction de $Q$ par une circulation, puis établis l'expression de la capacité $C_1$ du condensateur. Calcule $C_1$ et la charge $Q$.`, pts: 1,
            corr: [
              { p: String.raw`On circule le long d'un rayon, de l'âme ($V_1 = U_0$) à la gaine ($V_2 = 0$) :` },
              { f: String.raw`U_0 = V_1 - V_2 = \int_{R_1}^{R_2} \frac{Q}{2\pi\varepsilon_0 H\,r}\,dr = \frac{Q}{2\pi\varepsilon_0 H}\,\ln\frac{R_2}{R_1}` },
              { f: String.raw`C_1 = \frac{Q}{U_0} = \frac{2\pi\varepsilon_0\,H}{\ln(R_2/R_1)}` },
              { p: String.raw`Avec $2\pi\varepsilon_0 = \dfrac{1}{18\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$ et $\dfrac{R_2}{R_1} = 20$ :` },
              { f: String.raw`C_1 = \frac{0{,}54}{18\cdot 10^{9}\times 3} = \frac{0{,}54}{54\cdot 10^{9}} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
              { f: String.raw`Q = C_1\,U_0 = 10^{-11}\times 600 = 6\cdot 10^{-9}\ \mathrm{C} = 6\ \mathrm{nC}` },
            ],
            crit: String.raw`Circulation et logarithme (0,25) ; $C_1 = \frac{2\pi\varepsilon_0 H}{\ln(R_2/R_1)}$ (0,25) ; $C_1 = 10\ \mathrm{pF}$ (0,25) ; $Q = 6\ \mathrm{nC}$ (0,25).` },
          { q: String.raw`Exprime le potentiel $V(r)$ entre les armatures en fonction de $U_0$, $r$, $R_1$ et $R_2$. Quelles sont les surfaces équipotentielles ? À quelle distance $r_m$ de l'axe le potentiel vaut-il $\dfrac{U_0}{2}$ ? Compare à la mi-distance entre les armatures.`, pts: 1,
            corr: [
              { p: String.raw`On circule d'un point de rayon $r$ jusqu'à la gaine, où $V = 0$ :` },
              { f: String.raw`V(r) - 0 = \int_r^{R_2} \frac{Q}{2\pi\varepsilon_0 H\,r'}\,dr' = \frac{Q}{2\pi\varepsilon_0 H}\,\ln\frac{R_2}{r}` },
              { p: String.raw`D'après la question précédente, $\dfrac{Q}{2\pi\varepsilon_0 H} = \dfrac{U_0}{\ln(R_2/R_1)}$ :` },
              { f: String.raw`V(r) = U_0\,\frac{\ln(R_2/r)}{\ln(R_2/R_1)}` },
              { p: String.raw`Vérification : $V(R_1) = U_0$ et $V(R_2) = 0$. Le potentiel ne dépend que de $r$ : les équipotentielles sont les cylindres d'axe $(Oz)$, perpendiculaires aux lignes de champ radiales.` },
              { p: String.raw`$V(r_m) = \dfrac{U_0}{2}$ s'écrit $\ln\dfrac{R_2}{r_m} = \dfrac{1}{2}\ln\dfrac{R_2}{R_1}$, soit $\dfrac{R_2}{r_m} = \sqrt{\dfrac{R_2}{R_1}}$ :` },
              { f: String.raw`r_m = \sqrt{R_1 R_2} = \sqrt{0{,}5\times 10}\ \mathrm{mm} = \sqrt 5\ \mathrm{mm} \approx 2{,}2\ \mathrm{mm}` },
              { p: String.raw`La mi-distance est à $\dfrac{R_1 + R_2}{2} = 5{,}25\ \mathrm{mm}$ de l'axe. Le potentiel a déjà perdu la moitié de sa valeur bien avant : il chute surtout près de l'âme, là où le champ, en $\frac{1}{r}$, est le plus intense.` },
              { warn: String.raw`Le potentiel n'est pas affine en $r$ comme dans un condensateur plan : le champ n'est pas uniforme.` },
            ],
            crit: String.raw`$V(r) = U_0\frac{\ln(R_2/r)}{\ln(R_2/R_1)}$ (0,5) ; équipotentielles cylindriques (0,25) ; $r_m = \sqrt{R_1R_2} \approx 2{,}2\ \mathrm{mm}$ (0,25).` },
          { q: String.raw`Exprime $E(r)$ en fonction de $U_0$, puis calcule le champ à la surface de l'âme et contre la gaine. Avec le théorème de Coulomb, déduis-en le rapport $\dfrac{\sigma_1}{|\sigma_2|}$ des densités surfaciques de charge de l'âme et de la gaine.`, pts: 0.5,
            corr: [
              { f: String.raw`E(r) = \frac{Q}{2\pi\varepsilon_0 H\,r} = \frac{U_0}{r\,\ln(R_2/R_1)}` },
              { f: String.raw`E(R_1) = \frac{600}{5\cdot 10^{-4}\times 3} = 4\cdot 10^{5}\ \mathrm{V\cdot m^{-1}} \qquad E(R_2) = \frac{600}{10^{-2}\times 3} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Théorème de Coulomb : au voisinage d'un conducteur, la norme du champ vaut $\dfrac{|\sigma|}{\varepsilon_0}$. Donc $\sigma_1 = \varepsilon_0\,E(R_1)$ et $|\sigma_2| = \varepsilon_0\,E(R_2)$ :` },
              { f: String.raw`\frac{\sigma_1}{|\sigma_2|} = \frac{E(R_1)}{E(R_2)} = \frac{R_2}{R_1} = 20` },
              { p: String.raw`C'est cohérent avec des charges opposées : $\sigma_1\times 2\pi R_1 H = |\sigma_2|\times 2\pi R_2 H = Q$. La même charge est répartie sur une surface vingt fois plus petite.` },
            ],
            crit: String.raw`$E(R_1) = 4\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$ et $E(R_2) = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; rapport des densités égal à $20$ (0,25).` },
          { q: String.raw`On débranche le générateur : le condensateur, de capacité $C_1$, garde sa charge $Q_0 = Q$. On le relie alors (âme avec âme, gaine avec gaine) à un second condensateur cylindrique, de mêmes rayons mais de hauteur $2H$, initialement déchargé. Que vaut sa capacité $C_2$ ? Écris les deux relations qui fixent l'état final, puis calcule la tension finale $U_f$, les charges $Q_1$ et $Q_2$ et l'énergie perdue.`, pts: 1,
            corr: [
              { p: String.raw`La capacité est proportionnelle à la hauteur : $C_2 = \dfrac{2\pi\varepsilon_0\,(2H)}{\ln(R_2/R_1)} = 2\,C_1 = 20\ \mathrm{pF}$.` },
              { p: String.raw`Les deux âmes reliées par un fil forment un seul conducteur en équilibre : elles sont au même potentiel. De même pour les deux gaines. Les deux condensateurs ont donc la même tension $U_f$. L'ensemble des deux âmes est isolé : sa charge totale se conserve.` },
              { f: String.raw`\frac{Q_1}{C_1} = \frac{Q_2}{C_2} = U_f \qquad\text{et}\qquad Q_1 + Q_2 = Q_0` },
              { f: String.raw`U_f = \frac{Q_0}{C_1 + C_2} = \frac{6\cdot 10^{-9}}{30\cdot 10^{-12}} = 200\ \mathrm{V} \qquad Q_1 = C_1 U_f = 2\ \mathrm{nC} \qquad Q_2 = C_2 U_f = 4\ \mathrm{nC}` },
              { p: String.raw`Tout se passe comme si on avait un seul condensateur de hauteur $3H$, de capacité $C_1 + C_2 = 30\ \mathrm{pF}$.` },
              { f: String.raw`W_{\text{avant}} = \frac{1}{2}\,C_1 U_0^2 = \frac{1}{2}\times 10^{-11}\times 36\cdot 10^{4} = 1{,}8\ \mathrm{\mu J} \qquad W_{\text{après}} = \frac{1}{2}\,(C_1 + C_2)\,U_f^2 = \frac{1}{2}\times 3\cdot 10^{-11}\times 4\cdot 10^{4} = 0{,}6\ \mathrm{\mu J}` },
              { p: String.raw`L'énergie perdue vaut $1{,}8 - 0{,}6 = 1{,}2\ \mathrm{\mu J}$ : elle a été dissipée dans les fils pendant le déplacement des charges.` },
              { warn: String.raw`Ce sont les tensions qui s'égalisent, pas les charges, et c'est la charge qui se conserve, pas l'énergie. Même raisonnement que pour deux sphères reliées par un fil.` },
            ],
            crit: String.raw`$C_2 = 2C_1 = 20\ \mathrm{pF}$ (0,25) ; même tension et conservation de la charge (0,25) ; $U_f = 200\ \mathrm{V}$, $Q_1 = 2\ \mathrm{nC}$, $Q_2 = 4\ \mathrm{nC}$ (0,25) ; énergie perdue $1{,}2\ \mathrm{\mu J}$ (0,25).` },
        ],
      },
    ],
  },
};
})();

// ---- em-e.js
const part2 = (() => {
// Partiel blanc d'électromagnétisme : un sujet de 2 h sur tout le semestre, avec des exercices qui mélangent les chapitres.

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
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const arc = (cx, cy, r, a0, a1, c = C) => {   // angles en degrés, sens trigonométrique à l'écran (y vers le haut)
  const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${n1(x1)} ${n1(y1)}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
};
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];

// Exercice 2 : câble coaxial en coupe (z vers le lecteur).
const figCoax = (() => {
  const cx = 190, cy = 160, r1 = 36, r2 = 120;
  let s = circ(cx, cy, r1, ACC) + circ(cx, cy, r2, SUN);
  s += cOut(cx, cy, ACC) + tx(cx - 12, cy + 5, it('I'), 'end', ACC) + tx(cx + 10, cy + 18, it('z'));
  for (const a of [70, 160, 250, 340]) { const [x, y] = pol(cx, cy, r2, a); s += cIn(x, y, SUN); }
  s += tx(cx + r2 * 0.72 + 18, cy + r2 * 0.72 + 16, it('I') + ' (retour)', 'start', SUN);
  // rayons
  const [ax, ay] = pol(cx, cy, r1, 270), [bx, by] = pol(cx, cy, r2, 120);
  s += arr(cx, cy, ax, ay) + tx(ax - 4, ay + 16, `${it('R')}${sb('1')}`, 'end');
  s += arr(cx, cy, bx, by) + tx(bx + 14, by + 28, `${it('R')}${sb('2')}`);
  // point M et base locale
  const [mx, my] = pol(cx, cy, 80, 20), [ux, uy] = pol(mx, my, 44, 20), [vx, vy] = pol(mx, my, 44, 110);
  s += ln(cx, cy, mx, my, C, '4 4') + dot(mx, my) + tx(mx + 2, my + 18, it('M')) + tx(cx + 46, cy - 24, it('r'));
  s += arr(mx, my, ux, uy) + tx(ux + 5, uy + 4, `${it('u')}${sb('r')}`);
  s += arr(mx, my, vx, vy) + tx(vx - 6, vy - 4, `${it('u')}${sb('θ')}`, 'end');
  // légende
  s += tx(350, 70, 'âme : conducteur plein,', 'start', ACC) + tx(350, 88, 'charge +λ par mètre', 'start', ACC);
  s += tx(350, 126, 'gaine : conducteur mince,', 'start', SUN) + tx(350, 144, 'charge −λ par mètre', 'start', SUN);
  s += tx(350, 182, 'entre les deux : vide');
  return svg(540, 320, s);
})();

// Exercice 3 : spectromètre de masse.
const figSpectro = (() => {
  let s = '';
  s += ln(90, 30, 90, 290, ACC) + tx(84, 24, `${it('P')}${sb('1')}`, 'middle', ACC);
  s += ln(190, 30, 190, 82, ACC) + ln(190, 98, 190, 290, ACC) + tx(190, 24, `${it('P')}${sb('2')}`, 'middle', ACC);
  s += dot(96, 90, SUN) + tx(74, 94, 'ions', 'end');
  s += arr(104, 90, 150, 90, C, '4 4');
  s += arr(112, 150, 168, 150) + tx(140, 142, it('E'), 'middle');
  s += darr(92, 270, 188, 270) + tx(140, 262, it('d'), 'middle');
  s += tx(184, 112, it('O'), 'end');
  s += arr(190, 90, 250, 90, SUN) + tx(254, 84, `${it('v')}${sb('0')}`, 'start', SUN);
  s += `<path d="M190 90 A80 80 0 0 1 190 250" stroke="${SUN}" fill="none" stroke-width="1.6" stroke-dasharray="6 4"/>` + head(270, 172, Math.PI / 2, SUN);
  s += dot(190, 250, SUN) + tx(182, 246, it('D'), 'end', SUN);
  s += darr(206, 98, 206, 250) + tx(214, 176, `2${it('R')}`);
  for (const [x, y] of [[330, 60], [420, 60], [330, 170], [420, 170], [330, 270], [420, 270]]) s += cOut(x, y, ACC);
  s += tx(436, 64, it('B'), 'start', ACC);
  s += tx(300, 120, 'champ magnétique uniforme') + tx(300, 138, 'dans toute la zone ' + it('x') + ' positif');
  s += arr(480, 250, 530, 250) + tx(536, 254, it('x')) + arr(480, 250, 480, 200) + tx(476, 194, it('y'), 'end') + cOut(480, 250) + tx(470, 270, it('z'), 'end');
  return svg(560, 300, s);
})();

// Exercice 3 : sonde à effet Hall, vue de dessus.
const figHall = (() => {
  let s = rect(120, 70, 240, 100);
  s += arr(50, 120, 118, 120, ACC) + arr(362, 120, 430, 120, ACC) + tx(72, 110, it('I'), 'middle', ACC) + tx(404, 110, it('I'), 'middle', ACC);
  s += cOut(240, 120, SUN) + tx(254, 125, it('B'), 'start', SUN);
  s += darr(140, 72, 140, 168) + tx(150, 125, it('b'));
  s += tx(240, 60, 'face ' + it('y') + ' = +' + it('b') + '/2', 'middle') + tx(240, 190, 'face ' + it('y') + ' = −' + it('b') + '/2', 'middle');
  s += tx(240, 222, 'épaisseur ' + it('h') + ' selon ' + it('z'), 'middle');
  s += arr(440, 200, 490, 200) + tx(496, 204, it('x')) + arr(440, 200, 440, 150) + tx(436, 144, it('y'), 'end') + cOut(440, 200) + tx(430, 220, it('z'), 'end');
  return svg(520, 240, s);
})();

// Exercice 4 : circuit formé de deux demi-cercles et de deux segments.
const figArcs = (() => {
  const ox = 250, oy = 250, a = 75;
  let s = ln(40, oy, 470, oy, C, '3 5');
  s += arc(ox, oy, a, 0, 180, ACC) + arc(ox, oy, 2 * a, 0, 180, ACC);
  s += ln(ox + a, oy, ox + 2 * a, oy, ACC) + ln(ox - 2 * a, oy, ox - a, oy, ACC);
  s += head(ox - 4, oy - a, Math.PI, ACC) + head(ox + 4, oy - 2 * a, 0, ACC);
  s += head(ox + 1.45 * a, oy, Math.PI, ACC) + head(ox - 1.55 * a, oy, Math.PI, ACC);
  s += tx(ox + 8, oy - a + 20, `${it('C')}${sb('1')}`, 'start', ACC) + tx(ox + 14, oy - 2 * a - 10, `${it('C')}${sb('2')}`, 'start', ACC);
  s += tx(ox + 2 * a + 12, oy - 60, it('I'), 'start', ACC);
  s += dot(ox, oy) + tx(ox, oy + 18, it('O'), 'middle');
  s += dot(ox + a, oy, ACC) + tx(ox + a, oy + 18, it('A'), 'middle') + dot(ox - a, oy, ACC) + tx(ox - a, oy + 18, `${it('A')}'`, 'middle');
  s += dot(ox + 2 * a, oy, ACC) + tx(ox + 2 * a, oy + 18, it('B'), 'middle') + dot(ox - 2 * a, oy, ACC) + tx(ox - 2 * a, oy + 18, `${it('B')}'`, 'middle');
  const [px, py] = pol(ox, oy, a, 50);
  s += ln(ox, oy, px, py, SUN, '4 4') + dot(px, py, SUN) + tx(px + 8, py - 4, it('P'), 'start', SUN);
  s += arc(ox, oy, 26, 0, 50, SUN) + tx(ox + 30, oy - 10, 'θ', 'start', SUN);
  s += tx(ox + 14, oy - 32, it('a'), 'end', SUN);
  s += arr(60, 80, 110, 80) + tx(116, 84, it('x')) + arr(60, 80, 60, 30) + tx(56, 26, it('y'), 'end') + cOut(60, 80) + tx(50, 100, it('z'), 'end');
  return svg(500, 285, s);
})();

return {
  'em-partiel': {
    chapter: 'em',
    td: 'Partiel blanc',
    title: String.raw`Partiel blanc : tout le semestre, exercices croisés`,
    intro: String.raw`Un sujet de 2 h dans les conditions du partiel : sans calculatrice, sans document. Chaque exercice mélange plusieurs chapitres : charge totale, théorème de Gauss, potentiel, énergie, conducteurs et condensateurs, puis force de Lorentz, Biot et Savart, théorème d'Ampère, force de Laplace et effet Hall. Les quatre exercices sont indépendants. Constantes pour tout le sujet : $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$, donc $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI ; $\mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\cdot m\cdot A^{-1}}$ ; $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$ ; $c = 3\cdot 10^{8}\ \mathrm{m\cdot s^{-1}}$ avec $\varepsilon_0\,\mu_0\,c^2 = 1$. Les vecteurs unitaires sont notés $\vec u$ dans les exercices 1 et 2 et $\vec e$ dans les exercices 3 et 4, comme dans tes cours.`,
    calc: false,
    duree: 120,
    exos: [
      // ---------------------------------------------------------------------
      {
        t: String.raw`Boule chargée non uniformément : charge, champ, potentiel, énergie`,
        from: String.raw`dans l'esprit du TD1 (exercice 5), du TD2 bis (exercice 1) et de l'annale du TD3 (exercice 7), avec une autre densité`,
        enonce: [
          { p: String.raw`Une boule de centre $O$ et de rayon $R$ est chargée en volume avec la densité :` },
          { f: String.raw`\rho(r) = \rho_0\,\frac{r^2}{R^2}\ \text{ pour } r \le R \qquad\qquad \rho(r) = 0\ \text{ pour } r \gt R` },
          { p: String.raw`$\rho_0$ est une constante positive. L'extérieur de la boule est vide. On utilise les coordonnées sphériques $(r, \theta, \varphi)$ de centre $O$ et on prend $V = 0$ à l'infini.` },
          { p: String.raw`Données pour les applications numériques : charge totale $Q = 1\ \mathrm{nC}$, $R = 3\ \mathrm{cm}$.` },
        ],
        q: [
          { q: String.raw`Donne l'unité de $\rho_0$, puis calcule la charge totale $Q$ de la boule en fonction de $\rho_0$ et $R$.`, pts: 1,
            corr: [
              { p: String.raw`$\frac{r^2}{R^2}$ est sans dimension : $\rho_0$ est une densité volumique de charge, en $\mathrm{C\cdot m^{-3}}$.` },
              { p: String.raw`La densité ne dépend que de $r$. On intègre avec $d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi$ ; les angles donnent $4\pi$ :` },
              { f: String.raw`Q = \iiint \rho\,d\tau = \int_0^R \rho_0\,\frac{r^2}{R^2}\,4\pi r^2\,dr = \frac{4\pi\rho_0}{R^2}\times\frac{R^5}{5} = \frac{4\pi\rho_0 R^3}{5}` },
              { warn: String.raw`$Q$ n'est pas $\rho_0\times\frac43\pi R^3$ : la densité n'est pas uniforme, elle reste sous l'intégrale. Ici on trouve les trois cinquièmes de cette valeur.` },
            ],
            crit: String.raw`Unité (0,25) ; intégrale posée avec $4\pi r^2\,dr$ (0,5) ; $Q = \frac{4\pi\rho_0 R^3}{5}$ (0,25).` },
          { q: String.raw`Par les symétries et les invariances, donne la direction de $\vec E(M)$ et la variable dont dépend sa norme. Quelle surface de Gauss choisis-tu ?`, pts: 0.5,
            corr: [
              { p: String.raw`Tout plan contenant $O$ et $M$ est un plan de symétrie des charges : $\vec E(M)$ appartient à tous ces plans, donc à leur intersection, la droite $(OM)$. Le champ est radial.` },
              { p: String.raw`La distribution est invariante par toute rotation autour de $O$ : la norme ne dépend ni de $\theta$ ni de $\varphi$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
              { p: String.raw`Surface de Gauss : la sphère de centre $O$ et de rayon $r$ passant par $M$. Le champ y est normal et de norme constante : $\Phi = E(r)\times 4\pi r^2$.` },
            ],
            crit: String.raw`Plans de symétrie et direction radiale (0,25) ; invariances, $E(r)$ et sphère de Gauss (0,25).` },
          { q: String.raw`Avec le théorème de Gauss, détermine $E(r)$ pour $r \le R$ puis pour $r \ge R$, en fonction de $Q$, $R$, $r$ et $\varepsilon_0$. Le champ est-il continu en $r = R$ ? Calcule $E(R)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Pour $r \le R$, la sphère de Gauss ne contient que la charge située à une distance inférieure à $r$ :` },
              { f: String.raw`Q_{\text{int}}(r) = \int_0^r \rho_0\,\frac{r'^2}{R^2}\,4\pi r'^2\,dr' = \frac{4\pi\rho_0\,r^5}{5R^2} = Q\,\frac{r^5}{R^5}` },
              { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q\,r^5}{\varepsilon_0 R^5} \quad\Longrightarrow\quad E(r) = \frac{Q\,r^3}{4\pi\varepsilon_0 R^5} = \frac{\rho_0\,r^3}{5\varepsilon_0 R^2} \qquad (r \le R)` },
              { p: String.raw`Pour $r \ge R$, la sphère contient toute la charge : $Q_{\text{int}} = Q$.` },
              { f: String.raw`E(r) = \frac{Q}{4\pi\varepsilon_0\,r^2} \qquad (r \ge R)` },
              { p: String.raw`En $r = R$ les deux expressions donnent $\frac{Q}{4\pi\varepsilon_0 R^2}$ : le champ est continu, comme toujours pour une distribution volumique (pas de charge surfacique).` },
              { f: String.raw`E(R) = 9\cdot 10^{9}\times\frac{10^{-9}}{(3\cdot 10^{-2})^2} = \frac{9}{9\cdot 10^{-4}} = 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { warn: String.raw`Pour $r \le R$, la charge intérieure n'est pas $Q$ et n'est pas non plus $\rho(r)\times\frac43\pi r^3$. Il faut refaire l'intégrale de $0$ à $r$.` },
            ],
            crit: String.raw`$Q_{\text{int}}(r) = Q\frac{r^5}{R^5}$ (0,5) ; champ intérieur (0,25) ; champ extérieur (0,25) ; continuité justifiée (0,25) ; $E(R) = 10^4\ \mathrm{V\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`Déduis-en le potentiel $V(r)$ à l'extérieur puis à l'intérieur de la boule. Calcule $V(R)$ et $V(0)$.`, pts: 1,
            corr: [
              { p: String.raw`$\vec E = -\overrightarrow{\mathrm{grad}}\,V$ donne ici $E(r) = -\dfrac{dV}{dr}$. À l'extérieur, avec $V(\infty) = 0$ :` },
              { f: String.raw`V(r) = \int_r^{\infty} \frac{Q}{4\pi\varepsilon_0\,r'^2}\,dr' = \frac{Q}{4\pi\varepsilon_0\,r} \qquad (r \ge R)` },
              { p: String.raw`À l'intérieur, on part de la surface, où le potentiel est continu :` },
              { f: String.raw`V(r) = V(R) + \int_r^{R} \frac{Q\,r'^3}{4\pi\varepsilon_0 R^5}\,dr' = \frac{Q}{4\pi\varepsilon_0 R} + \frac{Q\,(R^4 - r^4)}{16\pi\varepsilon_0 R^5}` },
              { f: String.raw`V(r) = \frac{Q}{16\pi\varepsilon_0 R}\left(5 - \frac{r^4}{R^4}\right) \qquad (r \le R)` },
              { f: String.raw`V(R) = \frac{Q}{4\pi\varepsilon_0 R} = \frac{9\cdot 10^{9}\times 10^{-9}}{3\cdot 10^{-2}} = 300\ \mathrm{V} \qquad\qquad V(0) = \frac54\,V(R) = 375\ \mathrm{V}` },
              { warn: String.raw`Le potentiel est continu en $r = R$ : c'est cette condition qui fixe la constante à l'intérieur. Ne prends pas $V = 0$ au centre, la référence est à l'infini.` },
            ],
            crit: String.raw`Potentiel extérieur (0,25) ; intégration à l'intérieur avec raccord en $R$ (0,5) ; $V(R) = 300\ \mathrm{V}$ et $V(0) = 375\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Un proton (charge $+e$) est lancé de très loin vers le centre $O$. On suppose qu'il traverse la boule sans autre interaction que la force électrostatique. Quelle énergie cinétique minimale doit-il avoir au départ pour atteindre $O$ ? Donne-la en joules.`, pts: 0.5,
            corr: [
              { p: String.raw`La force de Coulomb est conservative : l'énergie $E_c + e\,V$ se conserve. Au départ $V = 0$ ; le potentiel croît jusqu'à son maximum $V(0)$ au centre. Le proton atteint tout juste $O$ s'il y arrive avec une vitesse nulle :` },
              { f: String.raw`E_{c,\min} = e\,V(0) = 1{,}6\cdot 10^{-19}\times 375 = 6\cdot 10^{-17}\ \mathrm{J}` },
              { p: String.raw`C'est aussi le travail qu'un opérateur devrait fournir pour amener le proton de l'infini jusqu'en $O$.` },
            ],
            crit: String.raw`Conservation de l'énergie avec $E_P = e\,V$ (0,25) ; $6\cdot 10^{-17}\ \mathrm{J}$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Câble coaxial : condensateur, puis conducteur de courant`,
        from: String.raw`dans l'esprit du TD4 (exercices 3 et 6, annale) et du TD5 (exercices 6 et 7), réunis dans un même problème`,
        enonce: [
          { p: String.raw`Un câble coaxial d'axe $(Oz)$ est formé d'une âme, cylindre conducteur plein de rayon $R_1$, et d'une gaine, cylindre conducteur creux très mince de rayon $R_2 \gt R_1$. Entre les deux, le vide. Le câble est assez long pour être considéré comme infini. On utilise les coordonnées cylindriques $(r, \theta, z)$.` },
          { svg: figCoax, cap: String.raw`Coupe du câble, l'axe $z$ pointe vers toi. Le courant ne concerne que la partie B.` },
          { p: String.raw`Données : $R_1 = 1\ \mathrm{mm}$, $R_2 = 7{,}4\ \mathrm{mm}$, $\ln 7{,}4 \approx 2$.` },
          { p: String.raw`Partie A, le câble comme condensateur. Un générateur maintient la tension $U = V_1 - V_2 = 36\ \mathrm{V}$ entre l'âme (potentiel $V_1$) et la gaine (potentiel $V_2$). À l'équilibre, l'âme porte la charge $+\lambda$ par unité de longueur et la gaine la charge $-\lambda$ par unité de longueur ($\lambda \gt 0$). On admet que le champ électrostatique s'écrit $\vec E = E(r)\,\vec u_r$.` },
          { p: String.raw`Partie B, le câble comme conducteur de courant. L'âme est parcourue par un courant permanent d'intensité $I = 5\ \mathrm{A}$ dans le sens de $+\vec u_z$, réparti uniformément dans sa section. Le courant revient par la gaine, dans le sens de $-\vec u_z$.` },
        ],
        q: [
          { q: String.raw`Partie A. L'âme est un conducteur en équilibre. Où se trouve sa charge ? Que vaut le champ à l'intérieur de l'âme ? Exprime sa densité surfacique de charge $\sigma_1$ en fonction de $\lambda$ et $R_1$.`, pts: 0.5,
            corr: [
              { p: String.raw`Dans un conducteur en équilibre, les charges libres sont immobiles : $\vec E = \vec 0$ en tout point du métal, la densité volumique de charge y est nulle et la charge se répartit en surface.` },
              { p: String.raw`Une longueur $h$ de l'âme porte la charge $\lambda h$ sur la surface latérale $2\pi R_1 h$ :` },
              { f: String.raw`\sigma_1 = \frac{\lambda h}{2\pi R_1 h} = \frac{\lambda}{2\pi R_1}` },
            ],
            crit: String.raw`Charge en surface et champ nul dans le métal (0,25) ; $\sigma_1 = \frac{\lambda}{2\pi R_1}$ (0,25).` },
          { q: String.raw`Avec le théorème de Gauss, détermine $E(r)$ pour $R_1 \lt r \lt R_2$, puis pour $r \gt R_2$.`, pts: 1,
            corr: [
              { p: String.raw`Surface de Gauss : cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$, fermé par deux disques. Le champ est radial : le flux est nul à travers les deux disques et vaut $E(r)\times 2\pi r\,h$ à travers la surface latérale.` },
              { p: String.raw`Pour $R_1 \lt r \lt R_2$, la surface contient une hauteur $h$ de l'âme : $Q_{\text{int}} = \lambda h$.` },
              { f: String.raw`E(r)\times 2\pi r\,h = \frac{\lambda h}{\varepsilon_0} \quad\Longrightarrow\quad \vec E = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r` },
              { p: String.raw`Pour $r \gt R_2$, la surface contient l'âme et la gaine : $Q_{\text{int}} = \lambda h - \lambda h = 0$, donc $E = 0$. Le champ est confiné entre les deux armatures.` },
              { warn: String.raw`Le champ entre les armatures ne dépend que de la charge de l'âme. La gaine, située à l'extérieur de la surface de Gauss, ne change rien au flux.` },
            ],
            crit: String.raw`Surface de Gauss et flux $E\,2\pi r h$ (0,25) ; $Q_{\text{int}} = \lambda h$ (0,25) ; $E = \frac{\lambda}{2\pi\varepsilon_0 r}$ (0,25) ; champ nul à l'extérieur justifié (0,25).` },
          { q: String.raw`Exprime $U$ en fonction de $\lambda$, puis la capacité par unité de longueur $\Gamma$ du câble. Calcule $\Gamma$, la charge linéique $\lambda$ et l'énergie emmagasinée par mètre de câble.`, pts: 1.5,
            corr: [
              { p: String.raw`On fait circuler le champ de l'âme à la gaine, le long d'un rayon :` },
              { f: String.raw`U = V_1 - V_2 = \int_{R_1}^{R_2} E(r)\,dr = \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{R_2}{R_1}` },
              { p: String.raw`Un mètre de câble porte la charge $\lambda$ sous la tension $U$ :` },
              { f: String.raw`\Gamma = \frac{\lambda}{U} = \frac{2\pi\varepsilon_0}{\ln(R_2/R_1)} = \frac{2\pi}{36\pi\cdot 10^{9}\times 2} = \frac{1}{36\cdot 10^{9}} \approx 2{,}8\cdot 10^{-11}\ \mathrm{F\cdot m^{-1}} = 28\ \mathrm{pF\cdot m^{-1}}` },
              { f: String.raw`\lambda = \Gamma\,U = \frac{36}{36\cdot 10^{9}} = 10^{-9}\ \mathrm{C\cdot m^{-1}}` },
              { f: String.raw`\frac{W}{\ell} = \frac12\,\Gamma\,U^2 = \frac12\,\lambda\,U = \frac12\times 10^{-9}\times 36 = 1{,}8\cdot 10^{-8}\ \mathrm{J\cdot m^{-1}}` },
              { warn: String.raw`Le champ n'est pas uniforme : $U$ n'est pas $E\times(R_2 - R_1)$. Et le logarithme finit au dénominateur de la capacité.` },
            ],
            crit: String.raw`$U$ avec le logarithme (0,5) ; $\Gamma$ littérale (0,25) et $28\ \mathrm{pF\cdot m^{-1}}$ (0,25) ; $\lambda = 1\ \mathrm{nC\cdot m^{-1}}$ (0,25) ; énergie $1{,}8\cdot 10^{-8}\ \mathrm{J\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`Partie B. Exprime la densité de courant $j$ dans l'âme. Par les symétries et les invariances de la distribution de courants, donne la direction de $\vec B(M)$ et la variable dont il dépend.`, pts: 1,
            corr: [
              { f: String.raw`\vec j = \frac{I}{\pi R_1^2}\,\vec u_z` },
              { p: String.raw`Le plan contenant l'axe $(Oz)$ et le point $M$ est un plan de symétrie des courants. $\vec B$ est un pseudo-vecteur : il est orthogonal à ce plan, donc porté par $\vec u_\theta$.` },
              { p: String.raw`La distribution est invariante par translation selon $z$ et par rotation autour de $(Oz)$ : $B$ ne dépend ni de $z$ ni de $\theta$.` },
              { f: String.raw`\vec B(M) = B(r)\,\vec u_\theta` },
              { warn: String.raw`Compare avec la partie A : le même plan est aussi un plan de symétrie des charges, et $\vec E$ est contenu dans ce plan. Pour $\vec B$ la règle est inversée.` },
            ],
            crit: String.raw`$j = \frac{I}{\pi R_1^2}$ (0,25) ; plan de symétrie et $\vec B$ orthogonal, selon $\vec u_\theta$ (0,5) ; invariances, $B(r)$ (0,25).` },
          { q: String.raw`Avec le théorème d'Ampère, détermine $B(r)$ dans les trois zones : $r \lt R_1$, $R_1 \lt r \lt R_2$ et $r \gt R_2$. Où le champ est-il maximal ? Calcule cette valeur maximale.`, pts: 1.5,
            corr: [
              { p: String.raw`Contour d'Ampère : le cercle d'axe $(Oz)$ et de rayon $r$ passant par $M$, orienté dans le sens de $\vec u_\theta$. Avec cette orientation, un courant selon $+\vec u_z$ est compté positivement. La circulation vaut $B(r)\times 2\pi r$.` },
              { p: String.raw`Pour $r \lt R_1$, le contour n'enlace qu'une partie du courant de l'âme : $I_{\text{enlacé}} = j\,\pi r^2 = I\,\dfrac{r^2}{R_1^2}$.` },
              { f: String.raw`B(r)\times 2\pi r = \mu_0\,I\,\frac{r^2}{R_1^2} \quad\Longrightarrow\quad B(r) = \frac{\mu_0\,I\,r}{2\pi R_1^2}` },
              { p: String.raw`Pour $R_1 \lt r \lt R_2$, le contour enlace tout le courant de l'âme : $I_{\text{enlacé}} = I$.` },
              { f: String.raw`B(r) = \frac{\mu_0\,I}{2\pi r}` },
              { p: String.raw`Pour $r \gt R_2$, il enlace l'aller et le retour : $I_{\text{enlacé}} = I - I = 0$, donc $B = 0$. Le câble ne rayonne aucun champ magnétique à l'extérieur.` },
              { p: String.raw`$B$ croît linéairement dans l'âme puis décroît en $\frac1r$ : il est maximal à la surface de l'âme.` },
              { f: String.raw`B_{\max} = B(R_1) = \frac{\mu_0\,I}{2\pi R_1} = \frac{4\pi\cdot 10^{-7}\times 5}{2\pi\times 10^{-3}} = 10^{-3}\ \mathrm{T}` },
              { warn: String.raw`Dans l'âme, le courant enlacé est $I\frac{r^2}{R_1^2}$ et non $I$. À l'extérieur, n'oublie pas le courant de retour, compté négativement.` },
            ],
            crit: String.raw`Contour et circulation $B\,2\pi r$ (0,25) ; zone $r \lt R_1$ (0,5) ; zone intermédiaire (0,25) ; champ nul à l'extérieur justifié (0,25) ; maximum en $R_1$ et $1\ \mathrm{mT}$ (0,25).` },
          { q: String.raw`Le câble est à la fois chargé (partie A) et parcouru par le courant (partie B). Une particule de charge $q$ se déplace entre l'âme et la gaine avec la vitesse $\vec v = v\,\vec u_z$. Exprime la force de Lorentz qu'elle subit. Montre qu'il existe une vitesse $v_0$, la même pour toute distance $r$, pour laquelle cette force est nulle. Calcule $v_0$.`, pts: 1,
            corr: [
              { p: String.raw`Entre les armatures, $\vec E = \dfrac{\lambda}{2\pi\varepsilon_0 r}\,\vec u_r$ et $\vec B = \dfrac{\mu_0 I}{2\pi r}\,\vec u_\theta$. Comme $\vec u_z\wedge\vec u_\theta = -\vec u_r$ :` },
              { f: String.raw`\vec f = q\,(\vec E + \vec v\wedge\vec B) = q\,\big(E(r) - v\,B(r)\big)\,\vec u_r` },
              { p: String.raw`La force est nulle si $v = \dfrac{E(r)}{B(r)}$. Les deux champs varient en $\frac1r$, leur rapport ne dépend pas de $r$ :` },
              { f: String.raw`v_0 = \frac{E}{B} = \frac{\lambda}{\varepsilon_0\,\mu_0\,I} = \frac{\lambda\,c^2}{I} = \frac{10^{-9}\times 9\cdot 10^{16}}{5} = 1{,}8\cdot 10^{7}\ \mathrm{m\cdot s^{-1}}` },
              { p: String.raw`Vérification avec les valeurs à la surface de l'âme : $E(R_1) = \dfrac{\lambda}{2\pi\varepsilon_0 R_1} = 18\cdot 10^{9}\times\dfrac{10^{-9}}{10^{-3}} = 1{,}8\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ et $B(R_1) = 10^{-3}\ \mathrm{T}$, soit le même $v_0$. La particule doit aller dans le sens du courant de l'âme ($v_0 \gt 0$), quel que soit le signe de $q$.` },
              { warn: String.raw`Attention au signe du produit vectoriel : $\vec u_z\wedge\vec u_\theta = -\vec u_r$. Avec le mauvais signe, tu trouverais une particule qui remonte le courant.` },
            ],
            crit: String.raw`Force $q(E - vB)\,\vec u_r$ avec le bon signe (0,5) ; $v_0 = \frac{E}{B}$ indépendant de $r$ (0,25) ; $1{,}8\cdot 10^{7}\ \mathrm{m\cdot s^{-1}}$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Spectromètre de masse : condensateur plan, force de Lorentz, sonde de Hall`,
        from: String.raw`d'après le cours (condensateur plan, force de Lorentz, mouvement d'une particule chargée) et le TD5, exercice 9`,
        enonce: [
          { p: String.raw`Des ions de charge $q = +e$ et de masse $m$ sont produits sans vitesse initiale contre l'armature $P_1$ d'un condensateur plan. Les armatures $P_1$ et $P_2$, de surface $S$, sont perpendiculaires à l'axe $(Ox)$ et distantes de $d$. Un générateur impose la tension $U = V_{P_1} - V_{P_2} \gt 0$. Les ions sortent par un petit trou percé en $O$ dans $P_2$, avec la vitesse $\vec v_0 = v_0\,\vec e_x$.` },
          { p: String.raw`Dans la zone $x \gt 0$ règne un champ magnétique uniforme $\vec B = B\,\vec e_z$ avec $B \gt 0$, et aucun champ électrique. On néglige le poids des ions et les effets de bord du condensateur.` },
          { svg: figSpectro, cap: String.raw`Le condensateur accélère les ions, le champ magnétique les ramène sur l'armature $P_2$, au point $D$.` },
          { svg: figHall, cap: String.raw`Sonde de Hall de la dernière question, vue de dessus : le champ $\vec B$ pointe vers toi.` },
          { p: String.raw`Données : $U = 1000\ \mathrm{V}$, $d = 1\ \mathrm{cm}$, $S = 36\pi\ \mathrm{cm^2}$ (environ $113\ \mathrm{cm^2}$), $m = 3{,}2\cdot 10^{-26}\ \mathrm{kg}$, $B = 0{,}1\ \mathrm{T}$.` },
        ],
        q: [
          { q: String.raw`Donne la direction, le sens et la norme du champ $\vec E$ entre les armatures. Calcule la capacité $C$ du condensateur et la charge $Q$ portée par l'armature $P_1$.`, pts: 1,
            corr: [
              { p: String.raw`Entre les armatures d'un condensateur plan, le champ est uniforme, perpendiculaire aux armatures et dirigé dans le sens des potentiels décroissants, de $P_1$ vers $P_2$ :` },
              { f: String.raw`\vec E = \frac{U}{d}\,\vec e_x \qquad E = \frac{1000}{10^{-2}} = 10^{5}\ \mathrm{V\cdot m^{-1}}` },
              { f: String.raw`C = \frac{\varepsilon_0\,S}{d} = \frac{36\pi\cdot 10^{-4}}{36\pi\cdot 10^{9}\times 10^{-2}} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
              { f: String.raw`Q = C\,U = 10^{-11}\times 10^{3} = 10^{-8}\ \mathrm{C} = 10\ \mathrm{nC}` },
              { p: String.raw`$P_1$ est au potentiel le plus élevé : elle porte $+Q$, et $P_2$ porte $-Q$. Le champ accélère bien les ions positifs vers $P_2$.` },
            ],
            crit: String.raw`Direction et sens de $\vec E$ (0,25) ; $E = 10^5\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $C = 10\ \mathrm{pF}$ (0,25) ; $Q = 10\ \mathrm{nC}$ (0,25).` },
          { q: String.raw`Exprime la vitesse $v_0$ des ions en $O$ en fonction de $e$, $U$ et $m$, puis calcule-la.`, pts: 1,
            corr: [
              { p: String.raw`Seule la force électrique travaille. Entre $P_1$ et $P_2$, son travail vaut $W = q\,(V_{P_1} - V_{P_2}) = e\,U$. Théorème de l'énergie cinétique, avec une vitesse initiale nulle :` },
              { f: String.raw`\frac12\,m\,v_0^2 = e\,U \quad\Longrightarrow\quad v_0 = \sqrt{\frac{2\,e\,U}{m}}` },
              { f: String.raw`v_0^2 = \frac{2\times 1{,}6\cdot 10^{-19}\times 10^{3}}{3{,}2\cdot 10^{-26}} = 10^{10} \quad\Longrightarrow\quad v_0 = 10^{5}\ \mathrm{m\cdot s^{-1}}` },
              { warn: String.raw`$v_0$ ne dépend ni de $d$ ni de la valeur du champ, seulement de la tension traversée.` },
            ],
            crit: String.raw`Travail $eU$ et théorème de l'énergie cinétique (0,5) ; expression de $v_0$ (0,25) ; $10^5\ \mathrm{m\cdot s^{-1}}$ (0,25).` },
          { q: String.raw`Exprime la force subie par un ion à son entrée en $O$ dans le champ magnétique (direction, sens, norme). Justifie que la norme de la vitesse reste égale à $v_0$. On admet que la trajectoire est alors un cercle, et que pour un mouvement circulaire de rayon $R$ à la vitesse constante $v_0$ l'accélération est dirigée vers le centre et vaut $\dfrac{v_0^2}{R}$. Exprime $R$, calcule-le et donne la position du point d'impact $D$ sur $P_2$.`, pts: 1.5,
            corr: [
              { p: String.raw`Pour $x \gt 0$ il n'y a que la partie magnétique de la force de Lorentz. En $O$, avec $\vec e_x\wedge\vec e_z = -\vec e_y$ :` },
              { f: String.raw`\vec f = e\,\vec v_0\wedge\vec B = e\,v_0\,B\,(\vec e_x\wedge\vec e_z) = -e\,v_0\,B\,\vec e_y` },
              { p: String.raw`La force vaut $e\,v_0\,B = 1{,}6\cdot 10^{-19}\times 10^{5}\times 0{,}1 = 1{,}6\cdot 10^{-15}\ \mathrm{N}$ et dévie l'ion vers les $y$ négatifs.` },
              { p: String.raw`Cette force est à chaque instant perpendiculaire à la vitesse : elle ne travaille pas. D'après le théorème de l'énergie cinétique, la norme de la vitesse reste $v_0$ ; seule sa direction change.` },
              { p: String.raw`Deuxième loi de Newton projetée vers le centre du cercle :` },
              { f: String.raw`m\,\frac{v_0^2}{R} = e\,v_0\,B \quad\Longrightarrow\quad R = \frac{m\,v_0}{e\,B} = \frac{3{,}2\cdot 10^{-26}\times 10^{5}}{1{,}6\cdot 10^{-19}\times 0{,}1} = 0{,}2\ \mathrm{m}` },
              { p: String.raw`Le centre du cercle est sur l'axe $(Oy)$, en $y = -R$. L'ion décrit un demi-cercle et retombe sur $P_2$ au point $D$ diamétralement opposé à $O$ : $x = 0$, $y = -2R = -40\ \mathrm{cm}$.` },
              { p: String.raw`Comme $R = \dfrac1B\sqrt{\dfrac{2mU}{e}}$, deux ions de masses différentes arrivent en des points différents : l'appareil trie les masses.` },
              { warn: String.raw`Le sens de la déviation se trouve avec le produit vectoriel, pas au hasard. Un ion négatif tournerait dans l'autre sens.` },
            ],
            crit: String.raw`Force $-e v_0 B\,\vec e_y$ avec le bon sens (0,5) ; force perpendiculaire à la vitesse, donc pas de travail (0,25) ; $R = \frac{m v_0}{eB}$ (0,25) et $R = 20\ \mathrm{cm}$ (0,25) ; point $D$ en $y = -40\ \mathrm{cm}$ (0,25).` },
          { q: String.raw`Pour contrôler la valeur de $B$, on place dans le champ une sonde de Hall : une plaquette semi-conductrice de largeur $b$ selon $y$ et d'épaisseur $h = 0{,}1\ \mathrm{mm}$ selon $z$, parcourue par un courant $I = 16\ \mathrm{mA}$ dans le sens de $+\vec e_x$. Les porteurs sont des électrons (charge $-e$), au nombre de $n = 10^{21}$ par mètre cube. Sur quelle face les électrons s'accumulent-ils ? En écrivant l'équilibre d'un électron en régime permanent, exprime la tension de Hall $U_H$ entre les deux faces en fonction de $I$, $B$, $n$, $e$ et $h$. Quelle valeur de $U_H$ la sonde doit-elle afficher pour $B = 0{,}1\ \mathrm{T}$ ?`, pts: 1,
            corr: [
              { p: String.raw`Le courant est selon $+\vec e_x$ : $j = \dfrac{I}{b\,h}$. Les électrons vont à contre-courant, avec la vitesse $\vec v = -v\,\vec e_x$ où $v = \dfrac{j}{n\,e}$.` },
              { f: String.raw`\vec f_m = (-e)\,(-v\,\vec e_x)\wedge(B\,\vec e_z) = e\,v\,B\,(\vec e_x\wedge\vec e_z) = -e\,v\,B\,\vec e_y` },
              { p: String.raw`Les électrons sont déviés vers les $y$ négatifs : la face $y = -\frac b2$ se charge négativement, la face $y = +\frac b2$ positivement. Il apparaît un champ de Hall dirigé de la face positive vers la face négative. En régime permanent, la force électrique compense la force magnétique :` },
              { f: String.raw`-e\,\vec E_H + \vec f_m = \vec 0 \quad\Longrightarrow\quad \vec E_H = -v\,B\,\vec e_y \qquad E_H = v\,B` },
              { f: String.raw`U_H = E_H\times b = \frac{I}{n\,e\,b\,h}\,B\,b = \frac{I\,B}{n\,e\,h}` },
              { f: String.raw`U_H = \frac{16\cdot 10^{-3}\times 0{,}1}{10^{21}\times 1{,}6\cdot 10^{-19}\times 10^{-4}} = \frac{1{,}6\cdot 10^{-3}}{1{,}6\cdot 10^{-2}} = 0{,}1\ \mathrm{V}` },
              { p: String.raw`La largeur $b$ disparaît du résultat. C'est le même équilibre entre force électrique et force magnétique que dans la dernière question du câble coaxial.` },
              { warn: String.raw`Les électrons vont dans le sens opposé au courant, mais leur charge est négative : les deux signes se compensent, et les porteurs sont déviés du même côté que les ions positifs du spectromètre.` },
            ],
            crit: String.raw`Face $y = -\frac b2$ justifiée par le produit vectoriel (0,25) ; équilibre $E_H = vB$ (0,25) ; $U_H = \frac{IB}{neh}$ (0,25) ; $0{,}1\ \mathrm{V}$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Demi-cercle : chargé, puis parcouru par un courant`,
        from: String.raw`dans l'esprit du TD2 (exercices 3 et 4, calcul direct) et du TD5 (exercices 1 et 3, Biot et Savart), sur une même géométrie`,
        enonce: [
          { p: String.raw`Dans le plan $(xOy)$, on note $C_1$ le demi-cercle de centre $O$ et de rayon $a$ situé du côté $y \ge 0$, entre $A(a, 0)$ et $A'(-a, 0)$. Un point $P$ de $C_1$ est repéré par l'angle $\theta$ entre $(Ox)$ et $OP$, avec $0 \le \theta \le \pi$. On note $\vec e_r = \cos\theta\,\vec e_x + \sin\theta\,\vec e_y$ et $\vec e_\theta = -\sin\theta\,\vec e_x + \cos\theta\,\vec e_y$ les vecteurs de la base polaire en $P$.` },
          { svg: figArcs, cap: String.raw`Le circuit complet de la partie B. Dans la partie A, seul le demi-cercle $C_1$ existe.` },
          { p: String.raw`Partie A. Le demi-cercle $C_1$ est un fil isolant qui porte la densité linéique de charge uniforme $\lambda \gt 0$. Il n'y a aucun courant.` },
          { p: String.raw`Partie B. Le fil n'est plus chargé. $C_1$ fait maintenant partie d'un circuit fermé parcouru par un courant d'intensité $I$ : le courant suit $C_1$ de $A$ vers $A'$, le segment $A'B'$, le demi-cercle $C_2$ de centre $O$ et de rayon $2a$ de $B'(-2a, 0)$ vers $B(2a, 0)$, puis le segment $BA$.` },
          { p: String.raw`Données : $I = 2\ \mathrm{A}$, $a = \pi\ \mathrm{cm}$ (environ $3{,}1\ \mathrm{cm}$).` },
        ],
        q: [
          { q: String.raw`Partie A. Calcule la charge totale de $C_1$. Par un argument de symétrie, donne la direction du champ $\vec E(O)$. Calcule ensuite $\vec E(O)$ par un calcul direct (loi de Coulomb).`, pts: 1.5,
            corr: [
              { p: String.raw`Un élément de longueur $dl = a\,d\theta$ porte $dq = \lambda\,a\,d\theta$. La charge totale est $q = \lambda\times\pi a$.` },
              { p: String.raw`Le plan $(yOz)$ est un plan de symétrie des charges et il contient $O$ ; le plan $(xOy)$ du fil aussi. $\vec E(O)$ appartient aux deux plans, donc à leur intersection : il est porté par $\vec e_y$.` },
              { p: String.raw`L'élément placé en $P$ crée en $O$ un champ dirigé de $P$ vers $O$ (charge positive), donc selon $-\vec e_r$, à la distance $PO = a$ :` },
              { f: String.raw`d\vec E = \frac{\lambda\,a\,d\theta}{4\pi\varepsilon_0\,a^2}\,(-\vec e_r) = -\frac{\lambda}{4\pi\varepsilon_0\,a}\,(\cos\theta\,\vec e_x + \sin\theta\,\vec e_y)\,d\theta` },
              { p: String.raw`On intègre de $0$ à $\pi$ : $\int_0^\pi \cos\theta\,d\theta = 0$ (cohérent avec la symétrie) et $\int_0^\pi \sin\theta\,d\theta = 2$.` },
              { f: String.raw`\vec E(O) = -\frac{\lambda}{2\pi\varepsilon_0\,a}\,\vec e_y` },
              { p: String.raw`Le champ est dans le plan du fil et s'éloigne des charges positives.` },
              { warn: String.raw`Ne somme pas les normes : les champs élémentaires n'ont pas tous la même direction. Il faut projeter avant d'intégrer. Et Gauss est inutilisable ici, il n'y a pas assez de symétries.` },
            ],
            crit: String.raw`$q = \pi a\lambda$ (0,25) ; direction par les deux plans de symétrie (0,25) ; champ élémentaire avec $-\vec e_r$ (0,5) ; projection et intégrale (0,25) ; résultat avec le sens (0,25).` },
          { q: String.raw`Partie B. Par un argument de symétrie, donne la direction du champ magnétique $\vec B(O)$ créé par le circuit. Avec la loi de Biot et Savart, calcule le champ $\vec B_1(O)$ créé par le seul demi-cercle $C_1$.`, pts: 1,
            corr: [
              { p: String.raw`Le plan $(xOy)$ contient tout le circuit : c'est un plan de symétrie des courants, et il passe par $O$. $\vec B(O)$ lui est orthogonal, donc porté par $\vec e_z$.` },
              { p: String.raw`Sur $C_1$, le courant va de $A$ vers $A'$, dans le sens des $\theta$ croissants : $d\vec l = a\,d\theta\,\vec e_\theta$ et $\overrightarrow{PO} = -a\,\vec e_r$. Comme $\vec e_\theta\wedge\vec e_r = -\vec e_z$ :` },
              { f: String.raw`d\vec B_1 = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PO}}{PO^3} = \frac{\mu_0 I}{4\pi}\,\frac{a^2\,d\theta}{a^3}\,\vec e_z = \frac{\mu_0 I}{4\pi a}\,d\theta\,\vec e_z` },
              { f: String.raw`\vec B_1(O) = \frac{\mu_0 I}{4\pi a}\int_0^{\pi} d\theta\ \vec e_z = \frac{\mu_0\,I}{4a}\,\vec e_z` },
              { p: String.raw`C'est la moitié du champ au centre d'une spire complète. Le sens est celui du tire-bouchon : courant dans le sens trigonométrique, champ vers toi.` },
              { warn: String.raw`Même fil, même point : $\vec E(O)$ est dans le plan du demi-cercle, $\vec B(O)$ lui est perpendiculaire. Les règles de symétrie de $\vec E$ et de $\vec B$ sont inversées.` },
            ],
            crit: String.raw`Plan de symétrie des courants et $\vec B$ selon $\vec e_z$ (0,25) ; $d\vec l$, $\overrightarrow{PO}$ et produit vectoriel (0,5) ; $\vec B_1 = \frac{\mu_0 I}{4a}\,\vec e_z$ (0,25).` },
          { q: String.raw`Quelle est la contribution des segments $A'B'$ et $BA$ au champ en $O$ ? Déduis de la question précédente le champ créé par $C_2$, puis le champ total $\vec B(O)$. Calcule sa norme.`, pts: 1,
            corr: [
              { p: String.raw`Les deux segments sont portés par la droite $(Ox)$, qui passe par $O$ : en chacun de leurs points, $d\vec l$ est parallèle à $\overrightarrow{PO}$, le produit vectoriel est nul. Ils ne créent aucun champ en $O$.` },
              { p: String.raw`$C_2$ est un demi-cercle de rayon $2a$ parcouru dans le sens des $\theta$ décroissants : on remplace $a$ par $2a$ et on change le signe.` },
              { f: String.raw`\vec B_2(O) = -\frac{\mu_0\,I}{8a}\,\vec e_z` },
              { f: String.raw`\vec B(O) = \vec B_1 + \vec B_2 = \frac{\mu_0 I}{4a}\left(1 - \frac12\right)\vec e_z = \frac{\mu_0\,I}{8a}\,\vec e_z` },
              { f: String.raw`B(O) = \frac{4\pi\cdot 10^{-7}\times 2}{8\times\pi\cdot 10^{-2}} = 10^{-5}\ \mathrm{T}` },
              { p: String.raw`Le demi-cercle le plus proche l'emporte : le champ total est selon $+\vec e_z$.` },
            ],
            crit: String.raw`Segments : contribution nulle justifiée (0,25) ; $\vec B_2$ avec le signe et le facteur $\frac12$ (0,25) ; $\vec B(O) = \frac{\mu_0 I}{8a}\,\vec e_z$ (0,25) ; $10^{-5}\ \mathrm{T}$ (0,25).` },
          { q: String.raw`On place le circuit dans un champ magnétique extérieur uniforme $\vec B_0 = B_0\,\vec e_z$, avec $B_0 = 0{,}5\ \mathrm{T}$. Calcule la force de Laplace sur le segment $BA$, puis sur le demi-cercle $C_1$ (expression vectorielle et valeur numérique). Que vaut la résultante des forces de Laplace sur le circuit entier ?`, pts: 1,
            corr: [
              { p: String.raw`Segment $BA$ : fil droit dans un champ uniforme, parcouru de $B$ vers $A$, donc $\overrightarrow{BA} = -a\,\vec e_x$.` },
              { f: String.raw`\vec F_{BA} = I\,\overrightarrow{BA}\wedge\vec B_0 = -I\,a\,B_0\,(\vec e_x\wedge\vec e_z) = I\,a\,B_0\,\vec e_y` },
              { p: String.raw`Demi-cercle $C_1$ : $d\vec l = a\,d\theta\,\vec e_\theta$ et $\vec e_\theta\wedge\vec e_z = \vec e_r$.` },
              { f: String.raw`\vec F_1 = \int_0^{\pi} I\,a\,B_0\,\vec e_r\,d\theta = I\,a\,B_0\int_0^{\pi}(\cos\theta\,\vec e_x + \sin\theta\,\vec e_y)\,d\theta = 2\,I\,a\,B_0\,\vec e_y` },
              { f: String.raw`I\,a\,B_0 = 2\times\pi\cdot 10^{-2}\times 0{,}5 = \pi\cdot 10^{-2}\ \mathrm{N} \approx 3{,}1\cdot 10^{-2}\ \mathrm{N} \qquad F_{BA} \approx 3{,}1\cdot 10^{-2}\ \mathrm{N} \qquad F_1 \approx 6{,}3\cdot 10^{-2}\ \mathrm{N}` },
              { p: String.raw`De la même façon, $\vec F_{A'B'} = I\,a\,B_0\,\vec e_y$ (même vecteur $-a\,\vec e_x$) et, pour $C_2$ de rayon $2a$ parcouru en sens inverse, $\vec F_2 = -4\,I\,a\,B_0\,\vec e_y$. La résultante vaut $(1 + 2 + 1 - 4)\,I\,a\,B_0\,\vec e_y = \vec 0$.` },
              { p: String.raw`C'est général : dans un champ uniforme, $\vec F = I\left(\oint d\vec l\right)\wedge\vec B_0$ et $\oint d\vec l = \vec 0$ sur un circuit fermé.` },
              { warn: String.raw`La force sur $C_1$ n'est pas $I\times\pi a\times B_0$ : les forces élémentaires sont radiales et se compensent en partie. Tout se passe comme si le courant suivait la corde $AA'$, de longueur $2a$.` },
            ],
            crit: String.raw`$\vec F_{BA} = I a B_0\,\vec e_y$ avec le sens (0,25) ; $\vec F_1 = 2 I a B_0\,\vec e_y$ par intégration (0,25) ; valeurs numériques (0,25) ; résultante nulle justifiée (0,25).` },
        ],
      },
    ],
  },
};
})();

// ---- em-g.js
const part3 = (() => {
// Second partiel blanc d'électromagnétisme : 2 h sur tout le semestre, d'autres géométries que le premier (couche plane, disque, lame métallique, tore).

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
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const ell = (cx, cy, rx, ry, c = C, dash = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];

// Exercice 1 : couche plane en coupe (x vers le lecteur).
const figCouche = (() => {
  const x0 = 30, x1 = 400, zt = 100, zb = 200, zm = 150, ox = 215;
  let s = ln(x0, zt, x1, zt, ACC) + ln(x0, zb, x1, zb, ACC) + ln(x0, zm, x1, zm, C, '3 5');
  s += tx(x1 + 10, zt + 4, `${it('z')} = +${it('a')}`, 'start', ACC) + tx(x1 + 10, zb + 4, `${it('z')} = −${it('a')}`, 'start', ACC) + tx(x1 + 10, zm + 4, `${it('z')} = 0`);
  s += arr(ox, 262, ox, 22) + tx(ox + 8, 30, it('z')) + dot(ox, zm) + tx(ox - 8, zm - 6, it('O'), 'end');
  s += dot(ox, 55, SUN) + tx(ox - 10, 59, it('M'), 'end', SUN);
  s += tx(60, 130, 'partie A : charge', 'start', ACC) + tx(60, 180, 'volumique ρ uniforme', 'start', ACC);
  for (const x of [270, 320, 370]) s += cOut(x, 125, SUN) + cOut(x, 175, SUN);
  s += tx(480, 120, 'partie B : courant', 'start', SUN) + tx(480, 138, 'volumique ' + it('j') + ' uniforme,', 'start', SUN) + tx(480, 156, 'selon +' + it('x') + ' (vers toi)', 'start', SUN);
  s += tx(30, 60, 'vide') + tx(30, 245, 'vide') + tx(30, 282, 'La couche est illimitée selon ' + it('x') + ' et ' + it('y') + '.');
  s += arr(510, 250, 560, 250) + tx(566, 254, it('y')) + arr(510, 250, 510, 200) + tx(506, 194, it('z'), 'end') + cOut(510, 250) + tx(500, 270, it('x'), 'end');
  return svg(620, 295, s);
})();

// Exercice 2 : disque chargé vu en perspective.
const figDisque = (() => {
  const cx = 200, cy = 205;
  let s = ell(cx, cy, 140, 40, ACC);
  s += ell(cx, cy, 84, 24, SUN, '5 4') + ell(cx, cy, 98, 28, SUN, '5 4');
  s += ln(cx, 262, cx, cy + 40, C, '3 5') + arr(cx, cy, cx, 22) + tx(cx + 9, 30, it('z'));
  s += dot(cx, cy) + tx(cx - 8, cy + 16, it('O'), 'end');
  s += dot(cx, 78, SUN) + tx(cx - 10, 82, it('M') + ' (cote ' + it('z') + ')', 'end', SUN);
  const px = cx + 84 * Math.cos(-0.5), py = cy - 24 * Math.sin(-0.5);
  s += ln(cx, cy, px, py) + dot(px, py, SUN) + tx(px + 10, py + 16, it('P'), 'start', SUN) + tx((cx + px) / 2 + 2, (cy + py) / 2 - 6, it('r'));
  s += ln(px, py, cx, 78, SUN, '4 4');
  s += ln(cx, cy, cx - 140, cy) + tx(cx - 122, cy - 5, it('R'), 'middle');
  s += `<path d="M178 136 A22 7 0 0 0 222 136" stroke="${C}" fill="none" stroke-width="1.6"/>` + head(223, 135, -1.1) + tx(170, 140, 'ω (partie B)', 'end');
  s += tx(370, 120, 'disque : charge surfacique', 'start', ACC) + tx(370, 138, 'σ uniforme', 'start', ACC);
  s += tx(370, 176, 'couronne comprise entre', 'start', SUN) + tx(370, 194, 'les rayons ' + it('r') + ' et ' + it('r') + ' + d' + it('r'), 'start', SUN);
  return svg(580, 275, s);
})();

// Exercice 3 : condensateur plan et lame métallique.
const figCondo = (() => {
  const xa = 130, xb = 420, yA = 240, yB = 80, yl = 130, hl = 80;
  let s = ln(xa, yA, xb, yA, ACC) + ln(xa, yB, xb, yB, ACC);
  s += tx(275, yA + 20, 'armature ' + it('A') + ' : charge +' + it('Q'), 'middle', ACC) + tx(275, yB - 10, 'armature ' + it('B') + ' : charge −' + it('Q'), 'middle', ACC);
  s += rect(xa, yl, xb - xa, hl, SUN) + tx(275, yl + hl / 2 + 5, 'lame métallique (questions 2 à 4)', 'middle', SUN);
  s += arr(60, 262, 60, 40) + tx(52, 46, it('z'), 'end') + ln(55, yA, 65, yA) + tx(50, yA + 5, '0', 'end') + ln(55, yB, 65, yB) + tx(50, yB + 5, it('e'), 'end');
  s += darr(450, yl, 450, yl + hl, SUN) + tx(458, yl + hl / 2 + 5, it('d'), 'start', SUN);
  s += darr(480, yB, 480, yA) + tx(488, 165, it('e'));
  s += arr(72, 105, 122, 105, C, '4 4') + tx(96, 125, `ions, ${it('v')}${sb('0')}`, 'middle');
  s += arr(530, 250, 580, 250) + tx(586, 254, it('x')) + arr(530, 250, 530, 200) + tx(526, 194, it('z'), 'end') + cIn(530, 250) + tx(520, 272, it('y'), 'end');
  return svg(620, 285, s);
})();

// Exercice 4 : bobine torique, vue de dessus et coupe.
const figTore = (() => {
  const cx = 135, cy = 150, a = 48, b = 108;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC);
  for (let k = 0; k < 12; k++) {
    const [x1, y1] = pol(cx, cy, a, 30 * k), [x2, y2] = pol(cx, cy, b, 30 * k);
    s += ln(x1, y1, x2, y2, ACC);
    if (k % 3 === 1) { const [hx, hy] = pol(cx, cy, (a + b) / 2 + 5, 30 * k); s += head(hx, hy, -30 * k * Math.PI / 180, ACC); }
  }
  s += circ(cx, cy, 78, SUN, '5 4');
  const [mx, my] = pol(cx, cy, 78, 15), [ux, uy] = pol(mx, my, 40, 105);
  s += dot(mx, my, SUN) + tx(mx + 8, my + 14, it('M'), 'start', SUN) + arr(mx, my, ux, uy, SUN) + tx(ux + 8, uy + 2, `${it('e')}${sb('θ')}`, 'start', SUN);
  s += cOut(cx, cy) + tx(cx - 11, cy + 5, it('z'), 'end');
  s += tx(cx, 284, 'vue de dessus', 'middle');
  // coupe par un plan contenant l'axe
  const ax = 450, ra = 40, rb = 120, yt = 100, yb = 200;
  s += ln(ax, 262, ax, 60, C, '3 5') + arr(ax, 60, ax, 30) + tx(ax + 8, 38, it('z'));
  s += rect(ax + ra, yt, rb - ra, yb - yt, ACC) + rect(ax - rb, yt, rb - ra, yb - yt, ACC);
  s += head(ax + ra, 144, -Math.PI / 2, ACC) + head(ax + 86, yt, 0, ACC) + head(ax + rb, 156, Math.PI / 2, ACC) + head(ax + 74, yb, Math.PI, ACC);
  s += head(ax - ra, 144, -Math.PI / 2, ACC) + head(ax - 86, yt, Math.PI, ACC) + head(ax - rb, 156, Math.PI / 2, ACC) + head(ax - 74, yb, 0, ACC);
  s += tx(ax + 80, 155, it('I'), 'middle', ACC) + tx(ax - 80, 155, it('I'), 'middle', ACC);
  s += darr(ax, 225, ax + ra, 225) + tx(ax + ra / 2, 219, it('a'), 'middle');
  s += darr(ax, 250, ax + rb, 250) + tx(ax + 80, 244, it('b'), 'middle');
  s += darr(ax + rb + 22, yt, ax + rb + 22, yb) + tx(ax + rb + 30, 155, it('h'));
  s += tx(ax, 284, 'coupe par un plan contenant l\'axe', 'middle');
  return svg(640, 295, s);
})();

return {
  'em-partiel2': {
    chapter: 'em',
    td: 'Partiel blanc 2',
    title: String.raw`Second partiel blanc : couche plane, disque, lame métallique, tore`,
    intro: String.raw`Un second sujet de 2 h dans les conditions du partiel : sans calculatrice, sans document. Les géométries changent par rapport au premier partiel blanc, mais les méthodes sont les mêmes : symétries et invariances, théorème de Gauss, potentiel et énergie, conducteurs et condensateurs, puis Biot et Savart, théorème d'Ampère, force de Lorentz et force de Laplace. Les quatre exercices sont indépendants. Constantes pour tout le sujet : $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$ ; $\mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\cdot m\cdot A^{-1}}$ ; $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$ ; $\pi \approx 3{,}14$ ; $\ln 2 \approx 0{,}69$. Les vecteurs unitaires sont notés $\vec u$ dans les exercices 1 à 3 et $\vec e$ dans l'exercice 4, comme dans tes cours. Toutes les bases utilisées sont directes.`,
    calc: false,
    duree: 120,
    exos: [
      // ---------------------------------------------------------------------
      {
        t: String.raw`Couche plane : chargée en volume, puis parcourue par un courant`,
        from: String.raw`dans l'esprit du TD2 (théorème de Gauss, plan infini), du TD3 (potentiel) et du TD5 (théorème d'Ampère sur un contour rectangulaire, comme pour le solénoïde), sur une même géométrie`,
        enonce: [
          { p: String.raw`Une couche plane occupe tout l'espace compris entre les plans $z = -a$ et $z = +a$. Elle est illimitée dans les directions $x$ et $y$. De part et d'autre, le vide. On utilise les coordonnées cartésiennes $(x, y, z)$ et la base $(\vec u_x, \vec u_y, \vec u_z)$.` },
          { svg: figCouche, cap: String.raw`Coupe de la couche par un plan $x = \text{cste}$ : l'axe $x$ pointe vers toi.` },
          { p: String.raw`Partie A, couche chargée. La couche porte une charge volumique uniforme $\rho \gt 0$. Il n'y a aucun courant.` },
          { p: String.raw`Partie B, couche conductrice. La couche est maintenant neutre et parcourue par un courant permanent de densité volumique uniforme $\vec j = j\,\vec u_x$ avec $j \gt 0$.` },
          { p: String.raw`Données : $a = 2\ \mathrm{mm}$, $\rho = 5\cdot 10^{-6}\ \mathrm{C\cdot m^{-3}}$, $j = 5\cdot 10^{6}\ \mathrm{A\cdot m^{-2}}$.` },
        ],
        q: [
          { q: String.raw`Partie A. Par les symétries et les invariances de la distribution de charges, donne la direction de $\vec E(M)$ et la variable dont il dépend. Que vaut le champ en un point du plan $z = 0$ ? Quelle relation lie $E(-z)$ et $E(z)$ ?`, pts: 1,
            corr: [
              { p: String.raw`Soit $M$ un point quelconque. Les plans $(M, \vec u_x, \vec u_z)$ et $(M, \vec u_y, \vec u_z)$ sont deux plans de symétrie des charges. $\vec E(M)$ appartient à chacun d'eux, donc à leur intersection : il est porté par $\vec u_z$.` },
              { p: String.raw`La distribution est invariante par toute translation selon $x$ et selon $y$ : la norme ne dépend ni de $x$ ni de $y$.` },
              { f: String.raw`\vec E(M) = E(z)\,\vec u_z` },
              { p: String.raw`Le plan $z = 0$ est aussi un plan de symétrie des charges. En un point de ce plan, $\vec E$ doit être contenu dans le plan et porté par $\vec u_z$ : c'est impossible sauf si $\vec E = \vec 0$. Deux points symétriques par rapport à ce plan ont des champs symétriques l'un de l'autre :` },
              { f: String.raw`E(0) = 0 \qquad\text{et}\qquad E(-z) = -E(z)` },
            ],
            crit: String.raw`Deux plans de symétrie, champ selon $\vec u_z$ (0,5) ; invariances, $E(z)$ (0,25) ; $E(0) = 0$ et fonction impaire (0,25).` },
          { q: String.raw`Avec le théorème de Gauss, détermine $\vec E(M)$ à l'intérieur de la couche ($|z| \lt a$), puis à l'extérieur ($|z| \gt a$). Précise la surface de Gauss. Calcule la norme du champ à l'extérieur.`, pts: 1.5,
            corr: [
              { p: String.raw`Surface de Gauss : un cylindre d'axe parallèle à $(Oz)$, de section $S$, symétrique par rapport au plan $z = 0$, dont les deux bases sont aux cotes $+z$ et $-z$ (avec $z \gt 0$). Le champ est parallèle à la surface latérale : le flux y est nul. Sur la base du haut, $\vec E\cdot d\vec S = E(z)\,dS$. Sur la base du bas, la normale sortante est $-\vec u_z$ et le champ vaut $-E(z)\,\vec u_z$ : le flux vaut encore $E(z)\,S$.` },
              { f: String.raw`\oiint \vec E\cdot d\vec S = 2\,E(z)\,S = \frac{Q_{\text{int}}}{\varepsilon_0}` },
              { p: String.raw`Pour $0 \lt z \lt a$, le cylindre est entièrement dans la couche : $Q_{\text{int}} = \rho\times 2z\,S$.` },
              { f: String.raw`2\,E(z)\,S = \frac{2\rho\,z\,S}{\varepsilon_0} \quad\Longrightarrow\quad \vec E = \frac{\rho\,z}{\varepsilon_0}\,\vec u_z \quad (|z| \lt a)`, n: String.raw`Formule valable aussi pour $z$ négatif, puisque $E$ est impaire.` },
              { p: String.raw`Pour $z \gt a$, le cylindre dépasse de la couche et ne contient que la charge située entre $-a$ et $+a$ : $Q_{\text{int}} = \rho\times 2a\,S$.` },
              { f: String.raw`\vec E = +\frac{\rho\,a}{\varepsilon_0}\,\vec u_z \ \ (z \gt a) \qquad\qquad \vec E = -\frac{\rho\,a}{\varepsilon_0}\,\vec u_z \ \ (z \lt -a)` },
              { p: String.raw`Le champ est continu en $z = \pm a$ (charge volumique, pas de charge surfacique). À l'extérieur il est uniforme :` },
              { f: String.raw`E_{\text{ext}} = \frac{\rho\,a}{\varepsilon_0} = 5\cdot 10^{-6}\times 2\cdot 10^{-3}\times 36\pi\cdot 10^{9} = 360\pi \approx 1{,}13\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
              { warn: String.raw`Si tu poses un cylindre entre les cotes $0$ et $z$, c'est juste aussi, à condition d'avoir dit que $E(0) = 0$. L'erreur classique est de garder $Q_{\text{int}} = 2\rho z S$ à l'extérieur : hors de la couche il n'y a plus de charge.` },
            ],
            crit: String.raw`Surface de Gauss fermée et flux $2ES$ justifié (0,5) ; champ intérieur $\frac{\rho z}{\varepsilon_0}$ (0,5) ; champ extérieur $\pm\frac{\rho a}{\varepsilon_0}$ avec le sens des deux côtés (0,25) ; $1{,}13\ \mathrm{kV\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`On choisit $V = 0$ dans le plan $z = 0$. Détermine le potentiel $V(z)$ à l'intérieur de la couche, puis à l'extérieur du côté $z \gt a$. Calcule $V(a)$. Aurait-on pu choisir $V = 0$ à l'infini ?`, pts: 1,
            corr: [
              { p: String.raw`Le champ ne dépend que de $z$ : $\vec E = -\overrightarrow{\text{grad}}\,V$ se réduit à $E(z) = -\dfrac{dV}{dz}$.` },
              { p: String.raw`À l'intérieur, avec $V(0) = 0$ :` },
              { f: String.raw`\frac{dV}{dz} = -\frac{\rho\,z}{\varepsilon_0} \quad\Longrightarrow\quad V(z) = -\frac{\rho\,z^2}{2\varepsilon_0} \quad (|z| \le a)` },
              { f: String.raw`V(a) = -\frac{\rho\,a^2}{2\varepsilon_0} = -\frac{E_{\text{ext}}\times a}{2} = -\frac{360\pi\times 2\cdot 10^{-3}}{2} = -0{,}36\,\pi \approx -1{,}13\ \mathrm{V}` },
              { p: String.raw`À l'extérieur ($z \gt a$), $\dfrac{dV}{dz} = -\dfrac{\rho\,a}{\varepsilon_0}$, et le potentiel est continu en $z = a$ :` },
              { f: String.raw`V(z) = V(a) - \frac{\rho\,a}{\varepsilon_0}\,(z - a) = -\frac{\rho\,a}{2\varepsilon_0}\,(2z - a) \quad (z \ge a)` },
              { p: String.raw`Le potentiel décroît sans limite quand $z$ tend vers l'infini : on ne peut pas imposer $V = 0$ à l'infini. C'est toujours le cas quand la distribution s'étend elle-même jusqu'à l'infini (fil, cylindre, plan).` },
              { warn: String.raw`Le potentiel est maximal au centre de la couche, là où le champ est nul. Un champ nul ne veut pas dire un potentiel nul, et inversement.` },
            ],
            crit: String.raw`$V$ intérieur (0,25) ; $V(a) \approx -1{,}13\ \mathrm{V}$ (0,25) ; $V$ extérieur avec continuité en $a$ (0,25) ; impossibilité de $V = 0$ à l'infini justifiée (0,25).` },
          { q: String.raw`Vue de loin, la couche ressemble à un plan chargé en surface. Exprime la densité surfacique équivalente $\sigma$ en fonction de $\rho$ et $a$, calcule-la, puis écris le champ extérieur en fonction de $\sigma$. Quel résultat du cours retrouves-tu ?`, pts: 0.5,
            corr: [
              { p: String.raw`Une portion de couche de section $S$ contient la charge $\rho\times 2a\,S$. Rapportée à la surface $S$ :` },
              { f: String.raw`\sigma = 2\,\rho\,a = 2\times 5\cdot 10^{-6}\times 2\cdot 10^{-3} = 2\cdot 10^{-8}\ \mathrm{C\cdot m^{-2}}` },
              { f: String.raw`E_{\text{ext}} = \frac{\rho\,a}{\varepsilon_0} = \frac{\sigma}{2\varepsilon_0}` },
              { p: String.raw`C'est le champ du plan infini uniformément chargé : uniforme, de sens opposés de part et d'autre. L'épaisseur de la couche ne change rien à l'extérieur. Elle remplace seulement le saut brutal du champ à la traversée du plan par une variation linéaire entre $-a$ et $+a$.` },
            ],
            crit: String.raw`$\sigma = 2\rho a = 2\cdot 10^{-8}\ \mathrm{C\cdot m^{-2}}$ (0,25) ; $E = \frac{\sigma}{2\varepsilon_0}$, plan infini (0,25).` },
          { q: String.raw`Partie B. Étudie la symétrie des courants par rapport au plan $(M, \vec u_x, \vec u_z)$, puis par rapport au plan $z = 0$. Déduis-en la direction de $\vec B(M)$, la variable dont il dépend, sa valeur dans le plan $z = 0$ et la relation entre $B(-z)$ et $B(z)$.`, pts: 1,
            corr: [
              { p: String.raw`Le plan $(M, \vec u_x, \vec u_z)$ contient la direction des courants. La symétrie par rapport à ce plan change $y$ en $-y$ : elle laisse la couche et le vecteur $\vec j = j\,\vec u_x$ inchangés. C'est un plan de symétrie des courants. $\vec B$ est orthogonal à un plan de symétrie des courants : il est porté par $\vec u_y$.` },
              { p: String.raw`La distribution est invariante par translation selon $x$ et selon $y$.` },
              { f: String.raw`\vec B(M) = B(z)\,\vec u_y` },
              { p: String.raw`Le plan $z = 0$ contient lui aussi la direction des courants et la symétrie $z \to -z$ laisse la couche et $\vec j$ inchangés : c'est un autre plan de symétrie des courants. En un point de ce plan, $\vec B$ doit lui être orthogonal, donc porté par $\vec u_z$. Il est aussi porté par $\vec u_y$ : il est nul. De part et d'autre d'un plan de symétrie des courants, le champ magnétique change de sens :` },
              { f: String.raw`B(0) = 0 \qquad\text{et}\qquad B(-z) = -B(z)` },
              { warn: String.raw`Compare avec la partie A : les mêmes plans sont des plans de symétrie, mais $\vec E$ est contenu dans un plan de symétrie des charges alors que $\vec B$ est orthogonal à un plan de symétrie des courants. Résultat : $\vec E$ est selon $\vec u_z$ et $\vec B$ selon $\vec u_y$.` },
            ],
            crit: String.raw`Plan $(M, \vec u_x, \vec u_z)$ de symétrie et $\vec B$ selon $\vec u_y$ (0,5) ; invariances, $B(z)$ (0,25) ; $B(0) = 0$ et fonction impaire par le plan $z = 0$ (0,25).` },
          { q: String.raw`Avec le théorème d'Ampère appliqué à un contour rectangulaire que tu préciseras (forme, position, orientation), détermine $\vec B(M)$ pour $0 \lt z \lt a$, puis pour $z \gt a$. Donne aussi le champ pour $z \lt -a$. Calcule la norme du champ à l'extérieur et compare les profils de $E(z)$ et de $B(z)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Contour d'Ampère : un rectangle $ABCD$ dans un plan $x = \text{cste}$. Le côté $AB$, de longueur $L$, est dans le plan $z = 0$ et parcouru dans le sens de $+\vec u_y$. Le côté $BC$ monte selon $+\vec u_z$ jusqu'à la cote $z$. Le côté $CD$, à la cote $z$, est parcouru dans le sens de $-\vec u_y$. Le côté $DA$ redescend. Avec ce sens de parcours, la règle de la main droite donne une normale $+\vec u_x$ : un courant selon $+\vec u_x$ est compté positivement.` },
              { p: String.raw`Circulation : sur $AB$ le champ est nul ($B(0) = 0$). Sur $BC$ et $DA$, $\vec B$ est perpendiculaire au déplacement. Sur $CD$, $\vec B\cdot d\vec l = B(z)\,\vec u_y\cdot(-dl\,\vec u_y)$.` },
              { f: String.raw`\oint \vec B\cdot d\vec l = -B(z)\,L = \mu_0\,I_{\text{enlacé}}` },
              { p: String.raw`Pour $0 \lt z \lt a$, le rectangle est entièrement dans la couche : $I_{\text{enlacé}} = j\times L\,z$.` },
              { f: String.raw`-B(z)\,L = \mu_0\,j\,L\,z \quad\Longrightarrow\quad \vec B = -\mu_0\,j\,z\,\vec u_y \quad (|z| \lt a)` },
              { p: String.raw`Pour $z \gt a$, seul le courant qui traverse la partie du rectangle située dans la couche compte : $I_{\text{enlacé}} = j\,L\,a$.` },
              { f: String.raw`\vec B = -\mu_0\,j\,a\,\vec u_y \ \ (z \gt a) \qquad\qquad \vec B = +\mu_0\,j\,a\,\vec u_y \ \ (z \lt -a)`, n: String.raw`Le champ du dessous se déduit de $B(-z) = -B(z)$.` },
              { f: String.raw`B_{\text{ext}} = \mu_0\,j\,a = 4\pi\cdot 10^{-7}\times 5\cdot 10^{6}\times 2\cdot 10^{-3} = 4\pi\cdot 10^{-3} \approx 1{,}26\cdot 10^{-2}\ \mathrm{T}` },
              { p: String.raw`Vérification du sens : au-dessus de la couche, tous les courants sont sous le point $M$ et vont vers $+\vec u_x$. Avec la règle de la main droite (pouce selon $+\vec u_x$), le champ au-dessus pointe vers $-\vec u_y$. C'est bien le signe trouvé.` },
              { p: String.raw`Les deux profils ont la même forme : nuls au centre, linéaires dans la couche ($\frac{\rho z}{\varepsilon_0}$ et $-\mu_0 j z$), uniformes à l'extérieur, de sens opposés de part et d'autre. Seule la direction change : $\vec E$ est perpendiculaire à la couche, $\vec B$ lui est parallèle et perpendiculaire aux courants.` },
              { warn: String.raw`Le signe vient du sens de parcours du côté $CD$. Si tu orientes le contour dans l'autre sens, le courant enlacé devient négatif et le résultat final est le même. Ce qui est faux, c'est de choisir le sens de parcours et le signe du courant indépendamment l'un de l'autre.` },
            ],
            crit: String.raw`Contour rectangulaire dans un plan $x = \text{cste}$, orientation cohérente avec le signe du courant (0,5) ; champ intérieur $-\mu_0 j z\,\vec u_y$ (0,5) ; champ extérieur des deux côtés avec le bon sens (0,25) ; $12{,}6\ \mathrm{mT}$ et comparaison des profils (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Disque chargé : potentiel sur l'axe, champ, puis disque en rotation`,
        from: String.raw`dans l'esprit du TD3 (potentiel par calcul direct, champ par le gradient) et du TD5 (exercice 3, spire circulaire), réunis sur un disque`,
        enonce: [
          { p: String.raw`Un disque isolant de centre $O$, de rayon $R$ et d'axe $(Oz)$ porte une charge surfacique uniforme $\sigma \gt 0$. On cherche le potentiel et le champ en un point $M$ de l'axe, de cote $z \gt 0$. On prend $V = 0$ à l'infini. On utilise les coordonnées cylindriques $(r, \theta, z)$ et la base $(\vec u_r, \vec u_\theta, \vec u_z)$.` },
          { svg: figDisque, cap: String.raw`Le disque, une couronne élémentaire et le point $M$ de l'axe.` },
          { p: String.raw`Partie A, disque immobile (questions 1 à 3).` },
          { p: String.raw`Partie B, disque en rotation (questions 4 et 5). Le disque tourne autour de l'axe $(Oz)$ à la vitesse angulaire constante $\omega$, dans le sens de $+\vec u_\theta$. Les charges, entraînées par le disque, forment des courants circulaires. On admet que la couronne comprise entre les rayons $r$ et $r + dr$, de charge $dq$, équivaut à une spire circulaire de rayon $r$ parcourue, dans le sens de $+\vec u_\theta$, par le courant $dI = \dfrac{dq}{T}$, où $T = \dfrac{2\pi}{\omega}$ est la durée d'un tour.` },
          { p: String.raw`Données : $R = 3\ \mathrm{cm}$, $\sigma = 5\cdot 10^{-8}\ \mathrm{C\cdot m^{-2}}$, $\omega = 10^{3}\ \mathrm{rad\cdot s^{-1}}$. Point $M_1$ de l'axe : $z_1 = 4\ \mathrm{cm}$.` },
        ],
        q: [
          { q: String.raw`Exprime la charge $dq$ de la couronne comprise entre $r$ et $r + dr$, puis le potentiel $dV$ qu'elle crée en $M$. Intègre pour établir $V(z)$ sur l'axe, pour $z \gt 0$.`, pts: 1.5,
            corr: [
              { p: String.raw`La couronne a pour aire $dS = 2\pi r\,dr$ (périmètre fois largeur) :` },
              { f: String.raw`dq = \sigma\,dS = \sigma\,2\pi r\,dr` },
              { p: String.raw`Tous les points $P$ de la couronne sont à la même distance de $M$ : $PM = \sqrt{r^2 + z^2}$. Le potentiel est un scalaire, il suffit d'additionner :` },
              { f: String.raw`dV = \frac{dq}{4\pi\varepsilon_0\,PM} = \frac{\sigma}{2\varepsilon_0}\,\frac{r\,dr}{\sqrt{r^2 + z^2}}` },
              { p: String.raw`On intègre de $r = 0$ à $r = R$, en reconnaissant que $\dfrac{r}{\sqrt{r^2 + z^2}}$ est la dérivée de $\sqrt{r^2 + z^2}$ par rapport à $r$ :` },
              { f: String.raw`V(z) = \frac{\sigma}{2\varepsilon_0}\Big[\sqrt{r^2 + z^2}\Big]_0^R = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{R^2 + z^2} - z\right) \quad (z \gt 0)` },
              { warn: String.raw`En $r = 0$ la primitive vaut $\sqrt{z^2} = |z|$, soit $z$ ici puisque $z \gt 0$. N'écris pas $dq = \sigma\,\pi r^2$ ni $dq = \sigma\,dr$ : l'aire de la couronne est $2\pi r\,dr$.` },
            ],
            crit: String.raw`$dq = \sigma\,2\pi r\,dr$ (0,5) ; $dV$ avec la distance $\sqrt{r^2 + z^2}$ (0,5) ; intégration et résultat (0,5).` },
          { q: String.raw`Justifie par les symétries la direction de $\vec E(M)$ sur l'axe, puis déduis $\vec E(M)$ du potentiel. Que devient le champ quand $M$ se rapproche du centre du disque ($z \to 0^+$) ? Commente.`, pts: 1,
            corr: [
              { p: String.raw`Tout plan contenant l'axe $(Oz)$ est un plan de symétrie des charges. $\vec E(M)$ appartient à tous ces plans, donc à leur intersection : il est porté par $\vec u_z$. Sur l'axe, $\vec E = -\overrightarrow{\text{grad}}\,V$ se réduit donc à $E_z = -\dfrac{dV}{dz}$.` },
              { f: String.raw`\vec E(M) = -\frac{dV}{dz}\,\vec u_z = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{R^2 + z^2}}\right)\vec u_z \quad (z \gt 0)` },
              { p: String.raw`La parenthèse est positive : avec $\sigma \gt 0$ le champ s'éloigne du disque, comme attendu.` },
              { p: String.raw`Quand $z \to 0^+$, le terme $\dfrac{z}{\sqrt{R^2 + z^2}}$ tend vers $0$ :` },
              { f: String.raw`\vec E \to \frac{\sigma}{2\varepsilon_0}\,\vec u_z` },
              { p: String.raw`C'est le champ du plan infini uniformément chargé : vu de très près, le disque paraît infini. Le champ ne s'annule pas au centre, contrairement à celui d'un anneau.` },
              { warn: String.raw`Tu ne connais $V$ que sur l'axe : tu ne peux en tirer que la composante $E_z$. C'est l'argument de symétrie qui garantit que les autres composantes sont nulles sur l'axe.` },
            ],
            crit: String.raw`Symétries, champ selon $\vec u_z$ (0,25) ; dérivation correcte et expression de $\vec E$ (0,5) ; limite $\frac{\sigma}{2\varepsilon_0}$ et lien avec le plan infini (0,25).` },
          { q: String.raw`Calcule $V(O)$ et $V(M_1)$. Un électron est lâché sans vitesse en $M_1$. Dans quel sens part-il ? Avec quelle énergie cinétique, en électronvolts, arrive-t-il en $O$ ?`, pts: 0.5,
            corr: [
              { f: String.raw`\frac{\sigma}{2\varepsilon_0} = \frac{5\cdot 10^{-8}\times 36\pi\cdot 10^{9}}{2} = 900\pi\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`En $O$ : $\sqrt{R^2 + 0} - 0 = R = 3\ \mathrm{cm}$. En $M_1$ : $\sqrt{3^2 + 4^2} - 4 = 5 - 4 = 1\ \mathrm{cm}$.` },
              { f: String.raw`V(O) = 900\pi\times 3\cdot 10^{-2} = 27\pi \approx 85\ \mathrm{V} \qquad V(M_1) = 900\pi\times 10^{-2} = 9\pi \approx 28\ \mathrm{V}` },
              { p: String.raw`L'électron subit $\vec f = -e\,\vec E$, de sens opposé au champ : il part vers le disque (vers les potentiels croissants). L'énergie mécanique $E_c + q\,V$ se conserve, avec $q = -e$ et $E_c(M_1) = 0$ :` },
              { f: String.raw`E_c(O) = -e\,V(M_1) + e\,V(O) = e\,\big(V(O) - V(M_1)\big) = 18\pi\ \mathrm{eV} \approx 57\ \mathrm{eV}` },
              { p: String.raw`Soit environ $9\cdot 10^{-18}\ \mathrm{J}$.` },
            ],
            crit: String.raw`$V(O) = 27\pi\ \mathrm{V}$ et $V(M_1) = 9\pi\ \mathrm{V}$ (0,25) ; sens du mouvement et $E_c = 18\pi \approx 57\ \mathrm{eV}$ (0,25).` },
          { q: String.raw`Partie B. Établis d'abord un résultat utile : avec la loi de Biot et Savart, calcule le champ magnétique créé en son centre $O$ par une spire circulaire de rayon $r$, d'axe $(Oz)$, parcourue par un courant $I$ dans le sens de $+\vec u_\theta$.`, pts: 1,
            corr: [
              { p: String.raw`Un élément de la spire, placé en $P$, s'écrit $d\vec l = r\,d\theta\,\vec u_\theta$. Le vecteur unitaire qui va de $P$ vers $O$ est $-\vec u_r$ et la distance vaut $PO = r$. Loi de Biot et Savart :` },
              { f: String.raw`d\vec B(O) = \frac{\mu_0\,I}{4\pi}\,\frac{d\vec l\wedge(-\vec u_r)}{r^2} = \frac{\mu_0\,I}{4\pi}\,\frac{r\,d\theta}{r^2}\,\big(\vec u_\theta\wedge(-\vec u_r)\big) = \frac{\mu_0\,I}{4\pi r}\,d\theta\,\vec u_z` },
              { p: String.raw`En effet $\vec u_r\wedge\vec u_\theta = \vec u_z$, donc $\vec u_\theta\wedge(-\vec u_r) = +\vec u_z$. Tous les éléments donnent un champ de même direction et de même sens. On intègre sur $\theta$ de $0$ à $2\pi$ :` },
              { f: String.raw`\vec B(O) = \frac{\mu_0\,I}{4\pi r}\times 2\pi\,\vec u_z = \frac{\mu_0\,I}{2r}\,\vec u_z` },
              { p: String.raw`Le sens est celui de la règle de la main droite : les doigts suivent le courant, le pouce donne $\vec B$.` },
              { warn: String.raw`Dans Biot et Savart, le vecteur unitaire va de la source $P$ vers le point $O$ où tu calcules le champ. Avec $+\vec u_r$ (de $O$ vers $P$) tu trouverais le champ dans le mauvais sens.` },
            ],
            crit: String.raw`$d\vec l = r\,d\theta\,\vec u_\theta$ et vecteur unitaire $-\vec u_r$ (0,25) ; produit vectoriel selon $+\vec u_z$ (0,25) ; intégration et $\frac{\mu_0 I}{2r}\,\vec u_z$ (0,5).` },
          { q: String.raw`Exprime le courant $dI$ associé à la couronne $(r, r + dr)$ du disque en rotation. Déduis-en le champ magnétique $\vec B(O)$ créé au centre par tout le disque. Calcule sa norme et compare-la au champ magnétique terrestre, environ $5\cdot 10^{-5}\ \mathrm{T}$.`, pts: 1,
            corr: [
              { p: String.raw`La couronne porte $dq = \sigma\,2\pi r\,dr$ et fait un tour en $T = \dfrac{2\pi}{\omega}$ :` },
              { f: String.raw`dI = \frac{dq}{T} = \sigma\,2\pi r\,dr\times\frac{\omega}{2\pi} = \sigma\,\omega\,r\,dr` },
              { p: String.raw`D'après la question précédente, cette spire de rayon $r$ crée en $O$ :` },
              { f: String.raw`d\vec B(O) = \frac{\mu_0\,dI}{2r}\,\vec u_z = \frac{\mu_0\,\sigma\,\omega}{2}\,dr\,\vec u_z` },
              { p: String.raw`Le rayon $r$ se simplifie : toutes les couronnes de même largeur contribuent autant. On intègre de $0$ à $R$ :` },
              { f: String.raw`\vec B(O) = \frac{\mu_0\,\sigma\,\omega\,R}{2}\,\vec u_z` },
              { f: String.raw`B(O) = \frac{4\pi\cdot 10^{-7}\times 5\cdot 10^{-8}\times 10^{3}\times 3\cdot 10^{-2}}{2} = 3\pi\cdot 10^{-13} \approx 9{,}4\cdot 10^{-13}\ \mathrm{T}` },
              { p: String.raw`C'est environ $5\cdot 10^{7}$ fois plus faible que le champ terrestre : totalement indécelable. Une charge statique déplacée mécaniquement donne des courants infimes (ici le courant total vaut $\frac12\sigma\omega R^2 \approx 2\cdot 10^{-8}\ \mathrm{A}$), alors que le même disque crée un champ électrique de plusieurs kilovolts par mètre.` },
              { warn: String.raw`Ne remplace pas le disque par une seule spire de rayon $R$ parcourue par le courant total : chaque couronne a son propre rayon, il faut intégrer $\frac{\mu_0\,dI}{2r}$.` },
            ],
            crit: String.raw`$dI = \sigma\,\omega\,r\,dr$ (0,25) ; $dB$ et intégration, $\frac{\mu_0\sigma\omega R}{2}\,\vec u_z$ (0,5) ; $9{,}4\cdot 10^{-13}\ \mathrm{T}$ et comparaison (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Condensateur plan : lame métallique, puis filtre de vitesse`,
        from: String.raw`dans l'esprit du TD4 (exercices 2 et 5 : condensateur plan, condensateur isolé, énergie) et du cours sur la force de Lorentz, avec une lame conductrice à la place de l'écartement des armatures`,
        enonce: [
          { p: String.raw`Un condensateur plan est formé de deux disques métalliques de rayon $a$, parallèles, de même axe $(Oz)$, séparés par du vide. L'armature $A$, dans le plan $z = 0$, porte la charge $+Q$ et se trouve au potentiel $V_A$. L'armature $B$, dans le plan $z = e$, porte la charge $-Q$ et se trouve au potentiel $V_B$. On note $U = V_A - V_B$. Comme $e \ll a$, on néglige les effets de bord : les charges sont uniformément réparties sur les faces en regard.` },
          { svg: figCondo, cap: String.raw`Coupe du condensateur. L'axe $y$ s'enfonce dans la feuille. La lame n'est présente que dans les questions 2 à 4, le faisceau de vitesse $\vec v_0$ que dans la question 5.` },
          { p: String.raw`Données : $a = 6\ \mathrm{cm}$, $e = 2\ \mathrm{mm}$. Attention : dans cet exercice, $e$ désigne la distance entre les armatures, pas la charge élémentaire.` },
        ],
        q: [
          { q: String.raw`Exprime la densité surfacique $\sigma$ de l'armature $A$, puis, avec le théorème de Coulomb, le champ $\vec E$ entre les armatures. Déduis-en $U$ et la capacité $C_0$. Le condensateur est chargé sous $U_0 = 200\ \mathrm{V}$ : calcule $C_0$, la charge $Q_0$, la norme $E_0$ du champ et l'énergie emmagasinée $W_0$.`, pts: 1,
            corr: [
              { f: String.raw`\sigma = \frac{Q}{S} = \frac{Q}{\pi a^2}` },
              { p: String.raw`Théorème de Coulomb : au voisinage d'un conducteur en équilibre, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$. Pour l'armature $A$, la normale sortante côté vide est $+\vec u_z$. Sans effet de bord, le champ est uniforme dans tout l'espace entre les armatures :` },
              { f: String.raw`\vec E = \frac{\sigma}{\varepsilon_0}\,\vec u_z = \frac{Q}{\varepsilon_0\,\pi a^2}\,\vec u_z` },
              { p: String.raw`Il va de l'armature positive vers l'armature négative. On fait circuler le champ de $A$ à $B$ le long de l'axe :` },
              { f: String.raw`U = V_A - V_B = \int_0^e E\,dz = \frac{\sigma\,e}{\varepsilon_0} = \frac{Q\,e}{\varepsilon_0\,\pi a^2} \quad\Longrightarrow\quad C_0 = \frac{Q}{U} = \frac{\varepsilon_0\,\pi a^2}{e}` },
              { f: String.raw`C_0 = \frac{\pi\times 36\cdot 10^{-4}}{36\pi\cdot 10^{9}\times 2\cdot 10^{-3}} = 5\cdot 10^{-11}\ \mathrm{F} = 50\ \mathrm{pF}` },
              { f: String.raw`Q_0 = C_0\,U_0 = 10^{-8}\ \mathrm{C} \qquad E_0 = \frac{U_0}{e} = 10^{5}\ \mathrm{V\cdot m^{-1}} \qquad W_0 = \frac12\,Q_0\,U_0 = 10^{-6}\ \mathrm{J}` },
              { warn: String.raw`Entre les armatures le champ vaut $\frac{\sigma}{\varepsilon_0}$, pas $\frac{\sigma}{2\varepsilon_0}$ : cette dernière valeur est celle d'un plan chargé seul. Ici les champs des deux armatures s'ajoutent.` },
            ],
            crit: String.raw`$\vec E = \frac{\sigma}{\varepsilon_0}\,\vec u_z$ avec le sens (0,25) ; $U$ et $C_0 = \frac{\varepsilon_0\pi a^2}{e}$ (0,25) ; $C_0 = 50\ \mathrm{pF}$ et $Q_0 = 10\ \mathrm{nC}$ (0,25) ; $E_0 = 10^{5}\ \mathrm{V\cdot m^{-1}}$ et $W_0 = 1\ \mathrm{\mu J}$ (0,25).` },
          { q: String.raw`On débranche le générateur : le condensateur est isolé. On glisse alors entre les armatures une lame métallique neutre, de même rayon $a$, d'épaisseur $d = \dfrac{e}{2}$, parallèle aux armatures et sans contact avec elles. À l'équilibre, que vaut le champ dans la lame ? Quelles charges portent ses deux faces ? Que vaut le champ dans chacun des deux intervalles de vide ?`, pts: 1,
            corr: [
              { p: String.raw`La lame est un conducteur en équilibre : le champ est nul en tout point du métal, et sa charge ne peut se trouver qu'en surface.` },
              { p: String.raw`Applique le théorème de Gauss à un cylindre d'axe parallèle à $(Oz)$, de section $S'$, dont une base est dans le métal de l'armature $A$ et l'autre dans le métal de la lame. Le champ est nul sur les deux bases et parallèle à la surface latérale : le flux est nul, donc la charge intérieure est nulle. La face de la lame tournée vers $A$ porte donc une densité opposée à celle de $A$ : c'est l'influence totale.` },
              { f: String.raw`\text{face inférieure de la lame : } -\sigma_0 \ \ (\text{charge } -Q_0) \qquad\qquad \text{face supérieure : } +\sigma_0 \ \ (\text{charge } +Q_0)`, n: String.raw`La lame est neutre : la somme des charges de ses deux faces est nulle. On note $\sigma_0 = \frac{Q_0}{\pi a^2}$.` },
              { p: String.raw`Le condensateur est isolé : les armatures gardent les charges $\pm Q_0$, donc la même densité $\sigma_0$. Le théorème de Coulomb donne dans chaque intervalle de vide le même champ qu'avant :` },
              { f: String.raw`\vec E = \frac{\sigma_0}{\varepsilon_0}\,\vec u_z = E_0\,\vec u_z \ \text{ dans le vide} \qquad\qquad \vec E = \vec 0 \ \text{ dans la lame}` },
              { warn: String.raw`La lame reste globalement neutre, mais ses charges libres se séparent. Ce qui est conservé ici, c'est la charge des armatures, pas la tension : le générateur est débranché.` },
            ],
            crit: String.raw`Champ nul dans le métal (0,25) ; charges $-Q_0$ et $+Q_0$ sur les faces, justifiées (0,5) ; champ $E_0$ inchangé dans les deux intervalles de vide (0,25).` },
          { q: String.raw`Déduis-en la nouvelle tension $U'$ entre les armatures et la nouvelle capacité $C'$, en fonction de $U_0$, $C_0$, $e$ et $d$, puis leurs valeurs. Le résultat dépend-il de la position de la lame entre les armatures ?`, pts: 1,
            corr: [
              { p: String.raw`On fait circuler le champ de $A$ à $B$ le long de l'axe. Seuls les intervalles de vide contribuent, sur une épaisseur totale $e - d$ :` },
              { f: String.raw`U' = \int_0^e E\,dz = E_0\,(e - d) = U_0\,\frac{e - d}{e} = \frac{U_0}{2} = 100\ \mathrm{V}` },
              { f: String.raw`C' = \frac{Q_0}{U'} = C_0\,\frac{e}{e - d} = \frac{\varepsilon_0\,\pi a^2}{e - d} = 2\,C_0 = 100\ \mathrm{pF}` },
              { p: String.raw`Seule l'épaisseur totale de vide $e - d$ intervient : la position de la lame n'a aucune importance. Tout se passe comme si l'on avait rapproché les armatures à la distance $e - d$.` },
              { warn: String.raw`La lame métallique est un volume équipotentiel : la traverser ne fait pas chuter le potentiel. N'écris pas $U' = E_0\,e$.` },
            ],
            crit: String.raw`Circulation sur l'épaisseur de vide $e - d$ (0,25) ; $U' = 100\ \mathrm{V}$ (0,25) ; $C' = C_0\frac{e}{e - d} = 100\ \mathrm{pF}$ (0,25) ; indépendance vis-à-vis de la position (0,25).` },
          { q: String.raw`Calcule la nouvelle énergie $W'$ du condensateur et la variation $\Delta W = W' - W_0$. Interprète son signe : la lame est-elle attirée ou repoussée par le condensateur ?`, pts: 0.5,
            corr: [
              { f: String.raw`W' = \frac12\,Q_0\,U' = \frac12\times 10^{-8}\times 100 = 5\cdot 10^{-7}\ \mathrm{J} \qquad \Delta W = W' - W_0 = -5\cdot 10^{-7}\ \mathrm{J}` },
              { p: String.raw`L'énergie du condensateur isolé a diminué de moitié. Un système évolue spontanément vers les énergies potentielles décroissantes : la lame est attirée vers l'intérieur du condensateur. Les forces électrostatiques fournissent un travail positif de $0{,}5\ \mathrm{\mu J}$, et l'opérateur qui retient la lame pour l'introduire lentement fournit le travail $W_{\text{op}} = \Delta W = -0{,}5\ \mathrm{\mu J}$ : il reçoit de l'énergie.` },
              { warn: String.raw`À charge constante, utilise $W = \frac12 Q U$ ou $\frac{Q^2}{2C}$. La formule $\frac12 C U^2$ reste vraie, à condition de prendre les nouvelles valeurs $C'$ et $U'$ ensemble.` },
            ],
            crit: String.raw`$W' = 0{,}5\ \mathrm{\mu J}$ et $\Delta W = -0{,}5\ \mathrm{\mu J}$ (0,25) ; lame attirée, travail récupéré par l'opérateur (0,25).` },
          { q: String.raw`On retire la lame et on rebranche le générateur : $U = U_0$ et le champ vaut $E_0\,\vec u_z$. Des ions positifs de charge $q$ entrent entre les armatures avec la vitesse $\vec v_0 = v_0\,\vec u_x$, où $v_0 = 2\cdot 10^{6}\ \mathrm{m\cdot s^{-1}}$. On néglige leur poids. On ajoute un champ magnétique uniforme $\vec B$ perpendiculaire à $\vec v_0$. Détermine sa direction, son sens et sa norme pour que les ions traversent le condensateur en ligne droite. Vers quelle armature sont déviés des ions plus rapides ?`, pts: 1,
            corr: [
              { p: String.raw`Force de Lorentz : $\vec f = q\,(\vec E + \vec v\wedge\vec B)$. La trajectoire est rectiligne et uniforme si la force est nulle : il faut $\vec v_0\wedge\vec B = -E_0\,\vec u_z$.` },
              { p: String.raw`$\vec B$ est perpendiculaire à $\vec v_0$ : on pose $\vec B = B_y\,\vec u_y + B_z\,\vec u_z$. Avec $\vec u_x\wedge\vec u_y = \vec u_z$ et $\vec u_x\wedge\vec u_z = -\vec u_y$ :` },
              { f: String.raw`\vec v_0\wedge\vec B = v_0\,B_y\,\vec u_z - v_0\,B_z\,\vec u_y = -E_0\,\vec u_z \quad\Longrightarrow\quad B_z = 0,\quad B_y = -\frac{E_0}{v_0}` },
              { f: String.raw`\vec B = -\frac{E_0}{v_0}\,\vec u_y \qquad B = \frac{E_0}{v_0} = \frac{10^{5}}{2\cdot 10^{6}} = 5\cdot 10^{-2}\ \mathrm{T}` },
              { p: String.raw`Le champ magnétique est parallèle aux armatures, perpendiculaire à la vitesse, dans le sens de $-\vec u_y$ (il sort de la feuille sur la figure). Le résultat ne dépend ni de la charge ni de la masse des ions : le dispositif trie les vitesses.` },
              { p: String.raw`Pour un ion de vitesse $v \gt v_0$, la force magnétique $-q\,v\,B\,\vec u_z$ l'emporte sur la force électrique $+q\,E_0\,\vec u_z$ : la résultante est selon $-\vec u_z$, l'ion est dévié vers l'armature $A$, l'armature positive.` },
              { warn: String.raw`Vérifie le sens avec la main droite plutôt qu'au hasard : $\vec u_x\wedge(-\vec u_y) = -\vec u_z$. Avec $\vec B$ selon $+\vec u_y$, les deux forces s'ajouteraient au lieu de se compenser.` },
            ],
            crit: String.raw`Condition $\vec E + \vec v_0\wedge\vec B = \vec 0$ (0,25) ; $\vec B$ selon $-\vec u_y$, justifié par le produit vectoriel (0,25) ; $B = 50\ \mathrm{mT}$ (0,25) ; ions rapides déviés vers $A$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Bobine torique : théorème d'Ampère, flux, force de Laplace`,
        from: String.raw`d'après le TD5, exercice 8 (tore de section rectangulaire), prolongé par un calcul de flux (TD0) et une force de Laplace (cours)`,
        enonce: [
          { p: String.raw`Un tore d'axe $(Oz)$ a une section rectangulaire : il occupe la région $a \le r \le b$, $-\dfrac{h}{2} \le z \le \dfrac{h}{2}$, en coordonnées cylindriques $(r, \theta, z)$ de base $(\vec e_r, \vec e_\theta, \vec e_z)$. Sur ce tore on a bobiné $N$ spires rectangulaires jointives, régulièrement réparties, chacune contenue dans un plan passant par l'axe. Elles sont toutes parcourues par le même courant permanent $I$ : il monte, dans le sens de $+\vec e_z$, le long de la face intérieure $r = a$, et redescend le long de la face extérieure $r = b$. L'intérieur du tore est vide. $N$ est assez grand pour considérer la répartition des courants comme invariante par rotation autour de $(Oz)$.` },
          { svg: figTore, cap: String.raw`À gauche, le tore vu de dessus (quelques spires seulement sont dessinées) et un cercle de rayon $r$ passant par $M$. À droite, une coupe avec le sens du courant dans une spire.` },
          { p: String.raw`Données : $N = 1000$, $I = 2\ \mathrm{A}$, $a = 4\ \mathrm{cm}$, $b = 8\ \mathrm{cm}$, $h = 5\ \mathrm{cm}$.` },
        ],
        q: [
          { q: String.raw`Soit $M$ un point quelconque, hors des fils. En étudiant le plan qui contient l'axe $(Oz)$ et le point $M$, donne la direction de $\vec B(M)$. De quelles variables sa norme peut-elle dépendre a priori ?`, pts: 1,
            corr: [
              { p: String.raw`Le plan $(M, \vec e_r, \vec e_z)$ contient l'axe. Les spires sont contenues dans des plans passant par l'axe et sont régulièrement réparties : la symétrie par rapport à ce plan échange les spires deux à deux en conservant le sens du courant. C'est un plan de symétrie des courants.` },
              { p: String.raw`$\vec B$ est orthogonal à un plan de symétrie des courants : il est porté par $\vec e_\theta$.` },
              { p: String.raw`La distribution est invariante par rotation autour de $(Oz)$ : la norme ne dépend pas de $\theta$. Il n'y a en revanche aucune invariance par translation, ni selon $z$ ni selon $r$.` },
              { f: String.raw`\vec B(M) = B(r, z)\,\vec e_\theta` },
              { p: String.raw`Les lignes de champ sont des cercles d'axe $(Oz)$.` },
              { warn: String.raw`Ne recopie pas le résultat du solénoïde infini : ici le champ n'est pas selon l'axe du tore $(Oz)$, et rien ne permet d'écarter d'emblée la dépendance en $z$. C'est le théorème d'Ampère qui tranchera.` },
            ],
            crit: String.raw`Plan contenant l'axe reconnu comme plan de symétrie des courants (0,5) ; $\vec B$ selon $\vec e_\theta$ (0,25) ; invariance par rotation seulement, $B(r, z)$ (0,25).` },
          { q: String.raw`Avec le théorème d'Ampère, détermine $\vec B(M)$ à l'intérieur du tore, puis montre qu'il est nul partout à l'extérieur (distingue les trois cas : $r \lt a$, $r \gt b$, et au-dessus ou au-dessous du tore). Le champ est-il uniforme dans le tore ? Calcule $B(a)$ et $B(b)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Contour d'Ampère : le cercle d'axe $(Oz)$, de rayon $r$, passant par $M$ (donc à la cote $z$ de $M$), orienté dans le sens de $+\vec e_\theta$. Sur ce cercle, $B$ a la même valeur partout et $\vec B$ est tangent au contour. Le disque qui s'appuie sur ce cercle a pour normale $+\vec e_z$ : un courant qui le traverse vers le haut est compté positivement.` },
              { f: String.raw`\oint \vec B\cdot d\vec l = B(r, z)\times 2\pi r = \mu_0\,I_{\text{enlacé}}` },
              { p: String.raw`$M$ dans le tore ($a \lt r \lt b$ et $|z| \lt \frac{h}{2}$) : le disque est traversé par les $N$ brins de la face intérieure, qui montent. Les brins de la face extérieure passent en dehors du disque. $I_{\text{enlacé}} = +N\,I$.` },
              { f: String.raw`\vec B = \frac{\mu_0\,N\,I}{2\pi r}\,\vec e_\theta \quad \text{(dans le tore)}` },
              { p: String.raw`$r \lt a$ (dans le trou central) : aucun fil ne traverse le disque, $I_{\text{enlacé}} = 0$. $r \gt b$ avec $|z| \lt \frac{h}{2}$ : le disque est traversé par $N$ brins qui montent et $N$ brins qui descendent, $I_{\text{enlacé}} = N I - N I = 0$. Au-dessus ou au-dessous du tore ($|z| \gt \frac{h}{2}$) : aucun fil ne traverse le disque. Dans les trois cas $B\times 2\pi r = 0$ :` },
              { f: String.raw`\vec B = \vec 0 \quad \text{(partout hors du tore)}` },
              { p: String.raw`Le champ est confiné dans le tore. Il n'y est pas uniforme : il ne dépend pas de $z$ mais décroît en $\frac1r$, de la face intérieure à la face extérieure. Avec $\dfrac{\mu_0\,N\,I}{2\pi} = 2\cdot 10^{-7}\times 2000 = 4\cdot 10^{-4}\ \mathrm{T\cdot m}$ :` },
              { f: String.raw`B(a) = \frac{4\cdot 10^{-4}}{4\cdot 10^{-2}} = 10^{-2}\ \mathrm{T} \qquad B(b) = \frac{4\cdot 10^{-4}}{8\cdot 10^{-2}} = 5\cdot 10^{-3}\ \mathrm{T}` },
              { warn: String.raw`Le courant enlacé est $N I$, pas $I$ : chaque spire traverse le disque une fois. Et à l'extérieur ($r \gt b$) les brins descendants comptent négativement.` },
            ],
            crit: String.raw`Cercle d'axe $(Oz)$ orienté, circulation $B\,2\pi r$ (0,25) ; $I_{\text{enlacé}} = N I$ et $B = \frac{\mu_0 N I}{2\pi r}$ selon $+\vec e_\theta$ (0,5) ; champ nul dans les trois zones extérieures, justifié (0,5) ; non uniforme, $10\ \mathrm{mT}$ et $5\ \mathrm{mT}$ (0,25).` },
          { q: String.raw`Calcule le flux $\Phi$ de $\vec B$ à travers une section droite du tore, c'est-à-dire le rectangle $a \le r \le b$, $-\dfrac{h}{2} \le z \le \dfrac{h}{2}$ d'un demi-plan $\theta = \text{cste}$, orienté par $\vec e_\theta$. Donne l'expression littérale puis la valeur.`, pts: 1,
            corr: [
              { p: String.raw`Dans un demi-plan $\theta = \text{cste}$, l'élément de surface est $d\vec S = dr\,dz\,\vec e_\theta$. Le champ est parallèle à $d\vec S$ mais dépend de $r$ : il faut intégrer.` },
              { f: String.raw`\Phi = \iint \vec B\cdot d\vec S = \int_{-h/2}^{h/2}dz\int_a^b \frac{\mu_0\,N\,I}{2\pi r}\,dr = \frac{\mu_0\,N\,I\,h}{2\pi}\,\ln\frac{b}{a}` },
              { f: String.raw`\Phi = 4\cdot 10^{-4}\times 5\cdot 10^{-2}\times\ln 2 = 2\cdot 10^{-5}\times 0{,}69 \approx 1{,}4\cdot 10^{-5}\ \mathrm{T\cdot m^{2}}` },
              { p: String.raw`Contrôle d'ordre de grandeur : le champ varie entre $5$ et $10\ \mathrm{mT}$ sur une section d'aire $h\,(b - a) = 2\cdot 10^{-3}\ \mathrm{m^2}$, donc le flux est compris entre $1\cdot 10^{-5}$ et $2\cdot 10^{-5}\ \mathrm{T\cdot m^2}$. C'est cohérent.` },
              { warn: String.raw`Le champ n'est pas uniforme sur la section : $\Phi$ n'est pas $B(a)\times h\,(b - a)$. Un flux se calcule par une intégrale dès que le champ varie sur la surface.` },
            ],
            crit: String.raw`$d\vec S = dr\,dz\,\vec e_\theta$ et intégrale posée (0,25) ; logarithme et expression littérale (0,5) ; $1{,}4\cdot 10^{-5}\ \mathrm{T\cdot m^2}$ (0,25).` },
          { q: String.raw`On place dans le tore, à la distance $r_0 = 5\ \mathrm{cm}$ de l'axe, une petite tige conductrice rectiligne de longueur $\ell = 2\ \mathrm{cm}$, parallèle à $(Oz)$, parcourue par un courant $i = 5\ \mathrm{A}$ dans le sens de $+\vec e_z$. Donne la force de Laplace qu'elle subit : direction, sens et norme.`, pts: 0.5,
            corr: [
              { p: String.raw`Tous les points de la tige sont à la même distance $r_0$ de l'axe : le champ y est le même, $B(r_0) = \dfrac{4\cdot 10^{-4}}{5\cdot 10^{-2}} = 8\cdot 10^{-3}\ \mathrm{T}$, selon $\vec e_\theta$.` },
              { f: String.raw`\vec F = i\,\vec\ell\wedge\vec B = i\,\ell\,B(r_0)\,\big(\vec e_z\wedge\vec e_\theta\big) = -\,i\,\ell\,B(r_0)\,\vec e_r` },
              { f: String.raw`F = 5\times 2\cdot 10^{-2}\times 8\cdot 10^{-3} = 8\cdot 10^{-4}\ \mathrm{N}` },
              { p: String.raw`La force est radiale et dirigée vers l'axe. C'est logique : la tige porte un courant de même sens que les brins de la face intérieure, et deux courants parallèles de même sens s'attirent.` },
              { warn: String.raw`$\vec e_z\wedge\vec e_\theta = -\vec e_r$, et non $+\vec e_r$ : la base directe est $(\vec e_r, \vec e_\theta, \vec e_z)$, donc $\vec e_\theta\wedge\vec e_z = +\vec e_r$.` },
            ],
            crit: String.raw`$\vec F = i\,\vec\ell\wedge\vec B$ et direction radiale vers l'axe (0,25) ; $F = 8\cdot 10^{-4}\ \mathrm{N}$ (0,25).` },
        ],
      },
    ],
  },
};
})();

// ---- em-d.js
const part4 = (() => {
// Feuille d'entraînement d'électromagnétisme « Spécial fil infini » : champ E (Coulomb, Gauss), potentiel, champ B (Biot et Savart, Ampère), superposition et forces.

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
const arc = (cx, cy, r, a0, a1, c = C) => {   // angles en degrés, sens trigonométrique à l'écran (y vers le haut)
  const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${n1(x1)} ${n1(y1)}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
};
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
// Ellipse en perspective : moitié avant en trait plein, moitié arrière en pointillés.
const ell = (cx, cy, rx, ry, c = C) =>
  `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" stroke="${c}" fill="none" stroke-width="1.6"/>` +
  `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}" stroke="${c}" fill="none" stroke-width="1.6" stroke-dasharray="4 4"/>`;

// Exercice 1 : fil chargé sur Oz, point M, élément de charge en P.
const figCoulomb = svg(480, 300,
  ln(120, 285, 120, 30, ACC) + arr(120, 30, 120, 12) + tx(130, 20, it('z')) +
  tx(100, 284, `${it('λ')}`, 'end', ACC) +
  dot(120, 170) + tx(108, 174, it('H'), 'end') + dot(330, 170) + tx(326, 192, it('M')) +
  ln(120, 170, 330, 170) + tx(215, 188, it('r'), 'middle') +
  dot(120, 90, SUN) + tx(108, 94, it('P'), 'end', SUN) + tx(108, 132, it('z'), 'end') + darr(92, 92, 92, 168) +
  ln(120, 90, 330, 170, SUN, '5 4') +
  arc(330, 170, 80, 180, 159.1, SUN) + tx(236, 160, 'α', 'start', SUN) +
  arr(330, 170, 386, 191.3, SUN) + tx(392, 206, `${it('d')}${it('E')}`, 'start', SUN) +
  arr(330, 170, 400, 170) + tx(406, 166, `${it('u')}${sb('r')}`) +
  arr(430, 280, 430, 240) + tx(438, 246, `${it('u')}${sb('z')}`));

// Exercice 2 : surface de Gauss cylindrique autour du fil.
const figGauss = svg(480, 300,
  ln(200, 290, 200, 28, ACC) + arr(200, 28, 200, 10) + tx(210, 18, it('z')) + tx(186, 288, it('λ'), 'end', ACC) +
  ell(200, 80, 90, 22) + ell(200, 220, 90, 22) + ln(110, 80, 110, 220) + ln(290, 80, 290, 220) +
  ln(200, 80, 290, 80, C, '4 4') + tx(245, 74, it('r'), 'middle') +
  darr(86, 82, 86, 218) + tx(76, 154, it('h'), 'end') +
  dot(290, 150) + tx(282, 144, it('M'), 'end') +
  arr(290, 150, 350, 150, SUN) + tx(356, 146, `${it('d')}${it('S')}${sb('lat')}`, 'start', SUN) +
  arr(150, 76, 150, 36, SUN) + tx(144, 44, `${it('d')}${it('S')}${sb('haut')}`, 'end', SUN) +
  arr(150, 228, 150, 268, SUN) + tx(144, 268, `${it('d')}${it('S')}${sb('bas')}`, 'end', SUN) +
  arr(410, 240, 450, 240) + tx(454, 236, `${it('u')}${sb('r')}`) + arr(410, 240, 410, 200) + tx(416, 200, `${it('u')}${sb('z')}`));

// Exercice 4 : fil parcouru par un courant, élément de courant en P, champ en M.
const figBiot = svg(480, 300,
  ln(120, 285, 120, 30, ACC) + arr(120, 30, 120, 12) + tx(130, 20, it('z')) +
  head(120, 230, -Math.PI / 2, ACC) + tx(106, 240, it('I'), 'end', ACC) +
  dot(120, 170) + tx(108, 174, it('H'), 'end') + dot(330, 170) + tx(326, 192, it('M')) +
  ln(120, 170, 330, 170) + tx(215, 188, it('r'), 'middle') +
  arr(120, 104, 120, 78, SUN) + dot(120, 100, SUN) + tx(108, 104, it('P'), 'end', SUN) + tx(108, 84, `${it('d')}${it('l')}`, 'end', SUN) +
  ln(120, 100, 330, 170, SUN, '5 4') +
  arc(330, 170, 80, 180, 161.6, SUN) + tx(236, 162, 'α', 'start', SUN) +
  arr(330, 170, 400, 170) + tx(406, 166, `${it('e')}${sb('r')}`) +
  arr(430, 280, 430, 240) + tx(438, 246, `${it('e')}${sb('z')}`) +
  cIn(330, 130) + tx(344, 134, `${it('e')}${sb('θ')} entre dans la feuille`));

// Exercice 5 : trois fils vus en coupe, dans le plan (Oxy).
const fils3 = (extra) => svg(480, 300,
  arr(120, 230, 330, 230) + tx(336, 234, it('x')) + arr(120, 230, 120, 30) + tx(110, 34, it('y'), 'end') +
  ln(260, 230, 260, 90, C, '4 4') + ln(120, 90, 260, 90, C, '4 4') +
  cOut(260, 230, ACC) + tx(260, 254, `fil 1 (${it('I')})`, 'middle', ACC) +
  cOut(120, 90, ACC) + tx(106, 86, `fil 2 (${it('I')})`, 'end', ACC) +
  circ(120, 230, 7, SUN) + tx(106, 254, `${it('O')} : fil 3`, 'end', SUN) +
  dot(260, 90) + tx(270, 84, it('M')) +
  darr(122, 276, 258, 276) + tx(190, 292, it('a'), 'middle') + darr(40, 92, 40, 228) + tx(32, 164, it('a'), 'end') +
  cOut(400, 250) + tx(414, 254, `${it('e')}${sb('z')} vers toi`) +
  extra);
const figFils = fils3('');
const figFilsCorr = fils3(
  arr(260, 90, 200, 90, SUN) + tx(204, 108, `${it('B')}${sb('1')}`, 'start', SUN) +
  arr(260, 90, 260, 30, SUN) + tx(268, 40, `${it('B')}${sb('2')}`, 'start', SUN) +
  arr(260, 90, 200, 30, ACC) + tx(196, 26, `${it('B')}${sb('1')} + ${it('B')}${sb('2')}`, 'end', ACC));

return {
  'em-fil': {
    chapter: 'em',
    td: 'Fil infini',
    title: String.raw`Spécial fil infini : champ, potentiel, courant, forces`,
    intro: String.raw`Tout ce qu'on peut te demander sur un fil rectiligne infini, du plus guidé au plus exigeant : champ $\vec E$ par Coulomb puis par Gauss, potentiel, champ $\vec B$ par Biot et Savart puis par Ampère, superposition et forces. La méthode est toujours la même : symétries (direction), invariances (variable), choix de la surface de Gauss ou du contour d'Ampère, calcul. Les exercices sont indépendants. Comme dans ton cours, la base cylindrique est notée $(\vec u_r, \vec u_\theta, \vec u_z)$ en électrostatique et $(\vec e_r, \vec e_\theta, \vec e_z)$ en magnétostatique. On donne $K = \dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI et $\mu_0 = 4\pi\cdot 10^{-7}$ SI.`,
    calc: false,
    duree: 90,
    exos: [
      // ───────────────────────────── Exercice 1 ─────────────────────────────
      {
        t: String.raw`Fil infini chargé : calcul direct de Coulomb`,
        from: String.raw`TD2, exercice 2 (traité en amphi), prolongé par un demi-fil`,
        enonce: [
          { p: String.raw`Un fil rectiligne infini, confondu avec l'axe $(Oz)$, porte une charge uniforme de densité linéique $\lambda \gt 0$. On cherche le champ $\vec E$ en un point $M$ situé à la distance $r$ du fil. On note $H$ le projeté de $M$ sur le fil, pris comme origine des cotes. Un point $P$ du fil est repéré par sa cote $z = \overline{HP}$ ou par l'angle $\alpha$ entre $\overrightarrow{MH}$ et $\overrightarrow{MP}$, compté positivement quand $z \gt 0$.` },
          { svg: figCoulomb, cap: String.raw`Le fil chargé, le point $M$ et un élément de charge placé en $P$.` },
        ],
        q: [
          { q: String.raw`Par les symétries et les invariances, donne la direction de $\vec E(M)$ et la variable dont dépend sa norme.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : on cherche les plans de symétrie de la distribution de charges qui passent par $M$. Le champ $\vec E$ est contenu dans chacun d'eux.` },
              { list: [
                String.raw`Le plan $\Pi_1$ qui contient le fil et le point $M$, c'est-à-dire le plan $(M, \vec u_r, \vec u_z)$, est un plan de symétrie : le fil est dedans.`,
                String.raw`Le plan $\Pi_2$ perpendiculaire au fil et passant par $M$, c'est-à-dire le plan $(M, \vec u_r, \vec u_\theta)$, est aussi un plan de symétrie : le fil est infini, il y a autant de charges au-dessus qu'en dessous.`,
                String.raw`$\vec E(M)$ appartient aux deux plans, donc à leur intersection : la droite $(HM)$, dirigée par $\vec u_r$.`,
              ] },
              { p: String.raw`Invariances : la distribution ne change pas si on la translate le long de $(Oz)$ ni si on la fait tourner autour de $(Oz)$. La norme ne dépend donc ni de $z$ ni de $\theta$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
              { warn: String.raw`Un seul plan de symétrie ne suffit pas : il dit seulement que $\vec E$ est dans ce plan. Il en faut deux pour obtenir une droite. Et ne confonds pas les rôles : les symétries donnent la direction, les invariances donnent la variable.` },
            ],
            crit: String.raw`Les deux plans de symétrie nommés et la direction $\vec u_r$ (0,5) ; les deux invariances et $E(r)$ (0,5).` },
          { q: String.raw`Écris le champ élémentaire $d\vec E$ créé en $M$ par la charge $dq$ portée par l'élément de longueur $dz$ placé en $P$. Explique, avec le point $P'$ symétrique de $P$ par rapport à $H$, pourquoi seule sa composante sur $\vec u_r$ compte, et exprime cette composante $dE_r$ en fonction de $K$, $\lambda$, $dz$, $PM$ et $\alpha$.`, pts: 1,
            corr: [
              { p: String.raw`L'élément $dz$ porte la charge $dq = \lambda\,dz$. C'est une charge ponctuelle : on applique la loi de Coulomb.` },
              { f: String.raw`d\vec E = K\,\frac{\lambda\,dz}{PM^2}\,\vec u_{PM} \qquad \vec u_{PM} = \frac{\overrightarrow{PM}}{PM}`, n: String.raw`$\vec u_{PM}$ va de la source $P$ vers le point de mesure $M$.` },
              { p: String.raw`Ce vecteur a une composante sur $\vec u_r$ et une composante sur $\vec u_z$. Le point $P'$, de cote $-z$, crée un champ de même norme, de même composante radiale et de composante axiale opposée. En ajoutant les deux, les composantes sur $\vec u_z$ se compensent : on retrouve la conclusion de la question 1.` },
              { p: String.raw`On projette donc sur $\vec u_r$. L'angle entre $\vec u_{PM}$ et $\vec u_r$ est $\alpha$ :` },
              { f: String.raw`dE_r = K\,\frac{\lambda\,dz}{PM^2}\,\cos\alpha` },
              { warn: String.raw`N'intègre jamais la norme $dE$ : les vecteurs $d\vec E$ n'ont pas tous la même direction. On projette d'abord sur la direction trouvée par les symétries, on intègre ensuite. Oublier le $\cos\alpha$ est l'erreur la plus fréquente.` },
            ],
            crit: String.raw`$dq = \lambda\,dz$ et loi de Coulomb correcte (0,5) ; argument de compensation et projection avec $\cos\alpha$ (0,5).` },
          { q: String.raw`Exprime $z$, $dz$ et $PM$ en fonction de $r$ et de $\alpha$, puis intègre sur tout le fil. Donne $\vec E(M)$ en fonction de $\lambda$, $\varepsilon_0$ et $r$. Application numérique : $\lambda = 2\ \mathrm{nC\cdot m^{-1}}$ et $r = 4\ \mathrm{cm}$.`, pts: 1.5,
            corr: [
              { p: String.raw`Il y a trois quantités qui varient ensemble ($z$, $PM$, $\alpha$). On les exprime toutes avec une seule, l'angle $\alpha$, grâce au triangle $HMP$ rectangle en $H$ :` },
              { f: String.raw`\tan\alpha = \frac{z}{r} \;\Rightarrow\; z = r\tan\alpha \qquad dz = \frac{r}{\cos^2\alpha}\,d\alpha \qquad \cos\alpha = \frac{r}{PM} \;\Rightarrow\; PM = \frac{r}{\cos\alpha}` },
              { p: String.raw`On remplace :` },
              { f: String.raw`dE_r = K\lambda\cdot\frac{r\,d\alpha}{\cos^2\alpha}\cdot\frac{\cos^2\alpha}{r^2}\cdot\cos\alpha = \frac{K\lambda}{r}\,\cos\alpha\,d\alpha` },
              { p: String.raw`Quand $P$ parcourt tout le fil, $z$ va de $-\infty$ à $+\infty$, donc $\alpha$ va de $-\dfrac{\pi}{2}$ à $+\dfrac{\pi}{2}$ :` },
              { f: String.raw`E(r) = \frac{K\lambda}{r}\int_{-\pi/2}^{+\pi/2}\cos\alpha\,d\alpha = \frac{K\lambda}{r}\,\big[\sin\alpha\big]_{-\pi/2}^{+\pi/2} = \frac{2K\lambda}{r}` },
              { f: String.raw`\vec E(M) = \frac{2K\lambda}{r}\,\vec u_r = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r`, n: String.raw`À retenir : le champ du fil infini décroît en $\frac{1}{r}$. Il s'éloigne du fil si $\lambda \gt 0$ et pointe vers le fil si $\lambda \lt 0$.` },
              { p: String.raw`Application numérique : $E = \dfrac{2\times 9\cdot 10^{9}\times 2\cdot 10^{-9}}{4\cdot 10^{-2}} = \dfrac{36}{0{,}04} = 900\ \mathrm{V\cdot m^{-1}}$.` },
              { warn: String.raw`Les bornes sont celles de $\alpha$, pas celles de $z$ : de $-\frac{\pi}{2}$ à $+\frac{\pi}{2}$, et non de $0$ à $2\pi$. Vérifie aussi l'homogénéité : $\frac{K\lambda}{r}$ a bien la forme $K\times\frac{\text{charge}}{\text{longueur}^2}$.` },
            ],
            crit: String.raw`Les trois relations en $\alpha$ (0,5) ; $dE_r = \frac{K\lambda}{r}\cos\alpha\,d\alpha$ et bornes $\pm\frac{\pi}{2}$ (0,5) ; résultat vectoriel (0,25) ; $900\ \mathrm{V\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`On coupe le fil : il n'occupe plus que le demi-axe $z \ge 0$, et $M$ est dans le plan $z = 0$, à la distance $r$ de l'extrémité $H$. En réutilisant le calcul précédent, détermine les composantes $E_r$ et $E_z$ du champ en $M$. Donne sa norme et l'angle qu'il fait avec $\vec u_r$.`, pts: 1,
            corr: [
              { p: String.raw`Le plan $\Pi_2$ n'est plus un plan de symétrie : toutes les charges sont du même côté. Le champ garde donc une composante sur $\vec u_z$, qu'il faut calculer. Le plan $\Pi_1$ reste un plan de symétrie : pas de composante sur $\vec u_\theta$.` },
              { p: String.raw`Les relations en $\alpha$ sont les mêmes. La composante radiale de $d\vec E$ porte un $\cos\alpha$, la composante axiale un $\sin\alpha$, avec un signe moins car $\overrightarrow{PM}$ descend quand $P$ est au-dessus de $M$ :` },
              { f: String.raw`dE_r = \frac{K\lambda}{r}\,\cos\alpha\,d\alpha \qquad dE_z = -\frac{K\lambda}{r}\,\sin\alpha\,d\alpha` },
              { p: String.raw`Le demi-fil correspond à $\alpha$ de $0$ à $\dfrac{\pi}{2}$ :` },
              { f: String.raw`E_r = \frac{K\lambda}{r}\int_0^{\pi/2}\cos\alpha\,d\alpha = \frac{K\lambda}{r} \qquad E_z = -\frac{K\lambda}{r}\int_0^{\pi/2}\sin\alpha\,d\alpha = -\frac{K\lambda}{r}` },
              { f: String.raw`\vec E(M) = \frac{K\lambda}{r}\,\big(\vec u_r - \vec u_z\big) \qquad E = \frac{\sqrt 2\,K\lambda}{r}`, n: String.raw`Le champ fait un angle de $45°$ avec $\vec u_r$ et pointe du côté opposé au demi-fil.` },
              { p: String.raw`Vérification : $E_r$ vaut la moitié de celui du fil entier. C'est logique, l'autre moitié du fil apporterait la même composante radiale et une composante axiale opposée.` },
              { warn: String.raw`Dès que le fil n'est plus infini des deux côtés, tu perds un plan de symétrie et l'invariance par translation. Le résultat $\frac{\lambda}{2\pi\varepsilon_0 r}$ ne s'applique plus tel quel, et le théorème de Gauss devient inutilisable : il ne reste que le calcul direct.` },
            ],
            crit: String.raw`$E_r = \frac{K\lambda}{r}$ avec les bonnes bornes (0,5) ; $E_z = -\frac{K\lambda}{r}$, signe compris (0,25) ; norme et angle de $45°$ (0,25).` },
        ],
      },
      // ───────────────────────────── Exercice 2 ─────────────────────────────
      {
        t: String.raw`Le même fil par le théorème de Gauss, puis un fil épais`,
        from: String.raw`TD2, exercices 7 et 8, avec une écriture en fonction de la charge linéique`,
        enonce: [
          { p: String.raw`On reprend le fil infini d'axe $(Oz)$, de densité linéique uniforme $\lambda \gt 0$. On veut retrouver son champ par le théorème de Gauss, en rédigeant chaque étape comme sur une copie.` },
          { svg: figGauss, cap: String.raw`Surface de Gauss proposée : cylindre fermé d'axe $(Oz)$, de rayon $r$ et de hauteur $h$, passant par $M$.` },
        ],
        q: [
          { q: String.raw`Énonce le théorème de Gauss. Rappelle la forme du champ obtenue par les symétries et les invariances, et explique pourquoi le théorème est utilisable ici.`, pts: 1,
            corr: [
              { f: String.raw`\Phi = \oiint_{S_G}\vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0}`, n: String.raw`$S_G$ : surface fermée fictive, $d\vec S$ orienté vers l'extérieur, $Q_{\text{int}}$ : charge contenue à l'intérieur de $S_G$.` },
              { p: String.raw`Symétries : le plan contenant le fil et $M$ et le plan perpendiculaire au fil passant par $M$ sont deux plans de symétrie. $\vec E$ est sur leur intersection, selon $\vec u_r$. Invariances par translation selon $z$ et par rotation d'angle $\theta$ : la norme ne dépend que de $r$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
              { p: String.raw`Le théorème est utilisable parce que le champ a une seule direction et que sa norme dépend d'une seule variable, celle du vecteur unitaire qui le porte ($r$ et $\vec u_r$). On peut alors trouver une surface sur laquelle $E$ est constant.` },
              { warn: String.raw`Le théorème de Gauss est toujours vrai, mais il ne permet de calculer $\vec E$ que si les symétries sont suffisantes. Sur une copie, l'étape « symétries et invariances » est notée : ne la saute jamais, même si tu connais le résultat.` },
            ],
            crit: String.raw`Énoncé complet avec surface fermée et charge intérieure (0,5) ; forme $E(r)\,\vec u_r$ justifiée et condition d'utilisation (0,5).` },
          { q: String.raw`Avec la surface de Gauss de la figure, calcule le flux de $\vec E$ à travers chacune des trois faces, puis la charge intérieure. Déduis-en $\vec E(M)$.`, pts: 1.5,
            corr: [
              { p: String.raw`On choisit un cylindre parce que sa surface latérale est à distance constante $r$ du fil : $E$ y est constant. Il faut le fermer par deux bases, sinon ce n'est pas une surface de Gauss.` },
              { list: [
                String.raw`Base du haut : $d\vec S = dS\,\vec u_z$. Or $\vec E$ est selon $\vec u_r$, donc $\vec E\cdot d\vec S = 0$. Flux nul.`,
                String.raw`Base du bas : $d\vec S = -dS\,\vec u_z$. Même raison, flux nul.`,
                String.raw`Surface latérale : $d\vec S = r\,d\theta\,dz\,\vec u_r$, parallèle à $\vec E$, et $E(r)$ y est constant. Le flux vaut $E(r)$ fois l'aire latérale.`,
              ] },
              { f: String.raw`\Phi = 0 + 0 + \int_0^{h}\!\!\int_0^{2\pi} E(r)\,r\,d\theta\,dz = E(r)\times 2\pi r h` },
              { p: String.raw`Charge intérieure : le cylindre contient une longueur $h$ de fil, donc $Q_{\text{int}} = \lambda h$.` },
              { f: String.raw`E(r)\,2\pi r h = \frac{\lambda h}{\varepsilon_0} \;\Rightarrow\; \vec E(M) = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r` },
              { p: String.raw`La hauteur $h$ disparaît : c'est normal, elle a été choisie arbitrairement. On retrouve le résultat du calcul direct, en trois lignes au lieu d'une page.` },
              { warn: String.raw`Deux erreurs classiques. Écrire le flux $E\times 2\pi r^2$ ou $E\times\pi r^2 h$ : l'aire latérale d'un cylindre est $2\pi r h$. Et oublier les deux bases : il faut dire explicitement que leur flux est nul et pourquoi.` },
            ],
            crit: String.raw`Flux nul sur les deux bases avec la raison (0,5) ; flux latéral $E\,2\pi r h$ (0,5) ; $Q_{\text{int}} = \lambda h$ et résultat (0,5).` },
          { q: String.raw`Fil épais. Le fil est en réalité un cylindre plein infini d'axe $(Oz)$ et de rayon $a$, chargé en volume avec une densité uniforme $\rho \gt 0$. Exprime sa charge par unité de longueur $\lambda$ en fonction de $\rho$ et $a$. Détermine ensuite $\vec E$ pour $r \lt a$ et pour $r \gt a$, en fonction de $\lambda$, $a$, $r$ et $\varepsilon_0$. Le champ est-il continu en $r = a$ ? Vu de l'extérieur, peut-on distinguer le fil épais du fil fin ?`, pts: 1.5,
            corr: [
              { p: String.raw`Une longueur $h$ du cylindre a pour volume $\pi a^2 h$ et porte la charge $\rho\,\pi a^2 h$. Par unité de longueur : $\lambda = \rho\,\pi a^2$.` },
              { p: String.raw`Les symétries et les invariances sont les mêmes que pour le fil fin : $\vec E = E(r)\,\vec u_r$. On garde la même surface de Gauss, donc le même flux $E(r)\,2\pi r h$. Seule la charge intérieure change selon la zone.` },
              { p: String.raw`Pour $r \lt a$, le cylindre de Gauss est dans la matière chargée. Il ne contient que la charge du volume $\pi r^2 h$ :` },
              { f: String.raw`Q_{\text{int}} = \rho\,\pi r^2 h \;\Rightarrow\; E(r)\,2\pi r h = \frac{\rho\,\pi r^2 h}{\varepsilon_0} \;\Rightarrow\; \vec E = \frac{\rho\,r}{2\varepsilon_0}\,\vec u_r = \frac{\lambda\,r}{2\pi\varepsilon_0\,a^2}\,\vec u_r` },
              { p: String.raw`Pour $r \gt a$, le cylindre de Gauss contient toute la charge d'une tranche de hauteur $h$ :` },
              { f: String.raw`Q_{\text{int}} = \rho\,\pi a^2 h = \lambda h \;\Rightarrow\; \vec E = \frac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r` },
              { p: String.raw`En $r = a$, les deux expressions donnent $\dfrac{\lambda}{2\pi\varepsilon_0\,a}$ : le champ est continu, ce qui est attendu pour une charge volumique. Il est nul sur l'axe, croît linéairement jusqu'à la surface où il est maximal, puis décroît en $\dfrac{1}{r}$.` },
              { p: String.raw`À l'extérieur, le champ est exactement celui du fil fin de même $\lambda$ : on ne peut pas les distinguer. C'est ce qui justifie le modèle du fil sans épaisseur.` },
              { warn: String.raw`Pour $r \lt a$, la charge intérieure n'est pas $\lambda h$ : on ne compte que la charge située à l'intérieur de la surface de Gauss, soit $\rho\,\pi r^2 h$. Et pour $r \gt a$, le volume chargé s'arrête à $a$ : c'est $\pi a^2 h$, pas $\pi r^2 h$.` },
            ],
            crit: String.raw`$\lambda = \rho\,\pi a^2$ (0,25) ; champ intérieur avec la bonne charge intérieure (0,5) ; champ extérieur (0,25) ; continuité vérifiée (0,25) ; conclusion sur le modèle du fil fin (0,25).` },
        ],
      },
      // ───────────────────────────── Exercice 3 ─────────────────────────────
      {
        t: String.raw`Potentiel du fil infini`,
        from: String.raw`TD3, exercice 2, avec des applications numériques`,
        enonce: [
          { p: String.raw`Le fil infini d'axe $(Oz)$, de densité linéique uniforme $\lambda \gt 0$, crée le champ $\vec E = \dfrac{\lambda}{2\pi\varepsilon_0\,r}\,\vec u_r$. On pose que le potentiel vaut $V_0$ à la distance $R_0$ du fil.` },
          { p: String.raw`Pour les applications numériques : $\lambda = 10\ \mathrm{nC\cdot m^{-1}}$, $K = \dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI, $\ln 2 \approx 0{,}69$.` },
        ],
        q: [
          { q: String.raw`À partir de la relation entre $\vec E$ et $V$, établis l'expression de $V(r)$ en tout point où il est défini.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Le champ n'a qu'une composante, selon $\vec u_r$, et ne dépend que de $r$ : le potentiel ne dépend que de $r$ et la relation se réduit à une dérivée.` },
              { f: String.raw`E(r) = -\frac{dV}{dr} \;\Rightarrow\; dV = -E(r)\,dr = -\frac{\lambda}{2\pi\varepsilon_0}\,\frac{dr}{r}` },
              { p: String.raw`On intègre : la primitive de $\dfrac{1}{r}$ est $\ln r$.` },
              { f: String.raw`V(r) = -\frac{\lambda}{2\pi\varepsilon_0}\,\ln r + \text{cste}` },
              { p: String.raw`La constante se fixe avec la référence donnée, $V(R_0) = V_0$ : $\text{cste} = V_0 + \dfrac{\lambda}{2\pi\varepsilon_0}\ln R_0$.` },
              { f: String.raw`V(r) = V_0 - \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{r}{R_0}`, n: String.raw`Défini pour $r \gt 0$. Pour $\lambda \gt 0$, le potentiel décroît quand on s'éloigne du fil : le champ pointe vers les potentiels décroissants.` },
              { p: String.raw`Vérification rapide : en dérivant, $-\dfrac{dV}{dr} = \dfrac{\lambda}{2\pi\varepsilon_0\,r}$. On retrouve bien $E(r)$.` },
              { warn: String.raw`Deux pièges. Le signe moins : $dV = -E\,dr$, pas $+E\,dr$. Et la primitive : le champ du fil est en $\frac{1}{r}$, son potentiel est en $\ln r$, pas en $\frac{1}{r}$ (cela, c'est la charge ponctuelle). Écris toujours le logarithme d'un rapport de longueurs, sans unité.` },
            ],
            crit: String.raw`$dV = -E\,dr$ (0,25) ; intégration en logarithme (0,5) ; constante fixée par $V(R_0) = V_0$ (0,25).` },
          { q: String.raw`Peut-on choisir $V = 0$ à l'infini, comme pour une charge ponctuelle ? Justifie.`, pts: 0.5,
            corr: [
              { p: String.raw`Non. Quand $r \to +\infty$, $\ln\dfrac{r}{R_0} \to +\infty$, donc $V(r) \to -\infty$ : le potentiel n'a pas de limite finie à l'infini, on ne peut pas lui imposer d'y valoir zéro.` },
              { p: String.raw`Raison physique : la convention $V(\infty) = 0$ suppose que, vu de très loin, on ne voit plus de charges. Ici le fil est infini : il porte une charge totale infinie et il y a des charges jusqu'à l'infini. On fixe donc la référence à distance finie : $V(R_0) = V_0$.` },
              { warn: String.raw`Ce n'est pas grave physiquement : seules les différences de potentiel ont un sens, et elles sont finies. Le potentiel diverge aussi quand $r \to 0$ : il n'est pas défini sur le fil lui-même, comme le champ.` },
            ],
            crit: String.raw`Réponse non (0,25) ; argument du logarithme qui diverge ou de la distribution qui s'étend à l'infini (0,25).` },
          { q: String.raw`Exprime la différence de potentiel $U = V(r_1) - V(r_2)$ entre deux points situés aux distances $r_1 \lt r_2$ du fil. Dépend-elle du choix de $R_0$ et $V_0$ ? Calcule $U$ pour $r_1 = 5\ \mathrm{cm}$ et $r_2 = 10\ \mathrm{cm}$.`, pts: 1,
            corr: [
              { p: String.raw`On soustrait les deux expressions. $V_0$ s'élimine, et les logarithmes se regroupent :` },
              { f: String.raw`U = V(r_1) - V(r_2) = -\frac{\lambda}{2\pi\varepsilon_0}\left(\ln\frac{r_1}{R_0} - \ln\frac{r_2}{R_0}\right) = \frac{\lambda}{2\pi\varepsilon_0}\,\ln\frac{r_2}{r_1}` },
              { p: String.raw`$U$ ne dépend ni de $R_0$ ni de $V_0$ : une différence de potentiel ne dépend jamais de la référence choisie. Elle est positive : le point le plus proche du fil chargé positivement est au potentiel le plus élevé.` },
              { p: String.raw`Application numérique. L'astuce sans calculatrice : $\dfrac{1}{2\pi\varepsilon_0} = 2K$.` },
              { f: String.raw`\frac{\lambda}{2\pi\varepsilon_0} = 2K\lambda = 2\times 9\cdot 10^{9}\times 10\cdot 10^{-9} = 180\ \mathrm{V} \qquad U = 180\times\ln 2 \approx 180\times 0{,}69 \approx 124\ \mathrm{V}` },
              { warn: String.raw`Attention à l'ordre dans le logarithme : $V(r_1) - V(r_2)$ fait apparaître $\ln\frac{r_2}{r_1}$, avec la plus grande distance en haut. Contrôle par le signe : pour $\lambda \gt 0$, le potentiel le plus élevé est le plus près du fil.` },
            ],
            crit: String.raw`Expression littérale avec le bon signe (0,5) ; indépendance vis-à-vis de la référence (0,25) ; $U \approx 124\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Quelle est la forme des surfaces équipotentielles ? À quelle distance $r_3$ du fil a-t-on $V(r_1) - V(r_3) = 2U$ ? Calcule enfin le travail de la force électrique sur une charge $q = 2\ \mathrm{nC}$ qui va de la distance $r_1$ à la distance $r_2$.`, pts: 1,
            corr: [
              { p: String.raw`$V$ ne dépend que de $r$ : les équipotentielles sont les surfaces $r = \text{cste}$, des cylindres d'axe $(Oz)$. Les lignes de champ, radiales, leur sont bien perpendiculaires.` },
              { p: String.raw`On veut $\dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{r_3}{r_1} = 2\,\dfrac{\lambda}{2\pi\varepsilon_0}\ln 2$, soit $\ln\dfrac{r_3}{r_1} = \ln 4$ :` },
              { f: String.raw`r_3 = 4\,r_1 = 20\ \mathrm{cm}`, n: String.raw`Chaque fois que la distance double, le potentiel baisse de la même quantité, ici $124\ \mathrm{V}$. C'est la signature du logarithme.` },
              { p: String.raw`Travail de la force électrique : il ne dépend que des potentiels de départ et d'arrivée.` },
              { f: String.raw`W = q\,\big(V(r_1) - V(r_2)\big) = q\,U \approx 2\cdot 10^{-9}\times 124 \approx 2{,}5\cdot 10^{-7}\ \mathrm{J}` },
              { p: String.raw`$W$ est positif : la charge positive est repoussée par le fil positif, la force est motrice quand elle s'éloigne.` },
              { warn: String.raw`Le travail est $q\,(V_{\text{départ}} - V_{\text{arrivée}})$, dans cet ordre. Et $r_3$ n'est pas $3r_1$ ni $r_1 + 2(r_2 - r_1)$ : le potentiel n'est pas affine en $r$, il est logarithmique.` },
            ],
            crit: String.raw`Cylindres coaxiaux (0,25) ; $r_3 = 20\ \mathrm{cm}$ (0,25) ; formule du travail (0,25) ; valeur $2{,}5\cdot 10^{-7}\ \mathrm{J}$ et signe (0,25).` },
        ],
      },
      // ───────────────────────────── Exercice 4 ─────────────────────────────
      {
        t: String.raw`Fil infini parcouru par un courant : Biot et Savart, puis Ampère`,
        from: String.raw`cours du chapitre 4 (sections 7 et 8) et TD5, exercice 2, question 1`,
        enonce: [
          { p: String.raw`Le fil infini d'axe $(Oz)$ est maintenant parcouru par un courant d'intensité $I$ dans le sens de $+\vec e_z$. On cherche le champ magnétique $\vec B$ en un point $M$ à la distance $r$ du fil. On note $H$ le projeté de $M$ sur le fil, origine des cotes. Un point $P$ du fil est repéré par sa cote $z$ ou par l'angle $\alpha$ entre $\overrightarrow{MH}$ et $\overrightarrow{MP}$, positif quand $z \gt 0$.` },
          { svg: figBiot, cap: String.raw`Le fil, un élément de courant $I\,d\vec l$ placé en $P$ et le point $M$. La base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe : en $M$, $\vec e_\theta$ entre dans la feuille.` },
        ],
        q: [
          { q: String.raw`Étudie les symétries de la distribution de courant pour les deux plans suivants passant par $M$ : le plan $\Pi_1$ qui contient le fil, et le plan $\Pi_2$ perpendiculaire au fil. Déduis-en la direction de $\vec B(M)$, puis la variable dont dépend sa norme. Compare avec le champ $\vec E$ du fil chargé de l'exercice 1 : où se trouve chaque champ par rapport au plan $\Pi_1$ ?`, pts: 1,
            corr: [
              { p: String.raw`Règle du cours pour $\vec B$, à l'envers de celle de $\vec E$ : $\vec B$ est orthogonal à un plan de symétrie des courants, et contenu dans un plan d'antisymétrie.` },
              { list: [
                String.raw`$\Pi_1 = (M, \vec e_r, \vec e_z)$ contient le fil : la symétrie par rapport à ce plan laisse le courant inchangé. C'est un plan de symétrie, donc $\vec B(M)$ lui est perpendiculaire : $\vec B$ est selon $\vec e_\theta$.`,
                String.raw`$\Pi_2 = (M, \vec e_r, \vec e_\theta)$ est perpendiculaire au fil : la symétrie par rapport à ce plan renverse le sens du courant. C'est un plan d'antisymétrie, donc $\vec B(M)$ est contenu dans ce plan. C'est cohérent : $\vec e_\theta$ est bien dans $\Pi_2$.`,
              ] },
              { p: String.raw`Invariances par translation selon $z$ et par rotation autour du fil : la norme ne dépend que de $r$.` },
              { f: String.raw`\vec B(M) = B_\theta(r)\,\vec e_\theta` },
              { p: String.raw`Comparaison. Pour le fil chargé, $\Pi_1$ est un plan de symétrie des charges et $\vec E$ est dedans, selon $\vec u_r$. Pour le fil parcouru par un courant, $\Pi_1$ est un plan de symétrie des courants et $\vec B$ lui est perpendiculaire, selon $\vec e_\theta$. Même plan, conclusions opposées : $\vec E$ est radial, $\vec B$ tourne autour du fil.` },
              { warn: String.raw`L'erreur numéro un du chapitre : appliquer à $\vec B$ la règle de $\vec E$ et conclure que $\vec B$ est radial. Retiens : plan de symétrie, $\vec E$ dedans, $\vec B$ perpendiculaire. Pour $\vec B$, un seul plan de symétrie suffit à donner la direction.` },
            ],
            crit: String.raw`$\Pi_1$ plan de symétrie et $\vec B$ selon $\vec e_\theta$ (0,5) ; $\Pi_2$ plan d'antisymétrie ou invariances et $B_\theta(r)$ (0,25) ; comparaison avec $\vec E$ (0,25).` },
          { q: String.raw`Écris la loi de Biot et Savart pour l'élément $d\vec l = dz\,\vec e_z$ placé en $P$. Calcule le produit vectoriel, passe à la variable $\alpha$, puis intègre sur tout le fil pour obtenir $\vec B(M)$.`, pts: 1.5,
            corr: [
              { f: String.raw`d\vec B = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PM}}{PM^3}`, n: String.raw`$d\vec l$ est orienté dans le sens du courant, $\overrightarrow{PM}$ va de la source vers le point de mesure.` },
              { p: String.raw`Étape 1, le produit vectoriel. On décompose $\overrightarrow{PM} = \overrightarrow{PH} + \overrightarrow{HM} = -z\,\vec e_z + r\,\vec e_r$. Comme $\vec e_z\wedge\vec e_z = \vec 0$ et $\vec e_z\wedge\vec e_r = \vec e_\theta$ :` },
              { f: String.raw`d\vec l\wedge\overrightarrow{PM} = dz\,\vec e_z\wedge\big(r\,\vec e_r - z\,\vec e_z\big) = r\,dz\,\vec e_\theta` },
              { p: String.raw`Tous les $d\vec B$ sont selon $\vec e_\theta$, quel que soit $P$ : ici, pas de projection à faire, ils s'ajoutent directement. On retrouve la direction de la question 1.` },
              { p: String.raw`Étape 2, le changement de variable, le même que pour le fil chargé : $z = r\tan\alpha$, $dz = \dfrac{r}{\cos^2\alpha}\,d\alpha$, $PM = \dfrac{r}{\cos\alpha}$.` },
              { f: String.raw`dB_\theta = \frac{\mu_0 I}{4\pi}\,\frac{r\,dz}{PM^3} = \frac{\mu_0 I}{4\pi}\cdot r\cdot\frac{r\,d\alpha}{\cos^2\alpha}\cdot\frac{\cos^3\alpha}{r^3} = \frac{\mu_0 I}{4\pi r}\,\cos\alpha\,d\alpha` },
              { p: String.raw`Étape 3, l'intégration. Fil infini : $\alpha$ va de $-\dfrac{\pi}{2}$ à $+\dfrac{\pi}{2}$, et l'intégrale de $\cos\alpha$ vaut $2$.` },
              { f: String.raw`\vec B(M) = \frac{\mu_0 I}{4\pi r}\,\big[\sin\alpha\big]_{-\pi/2}^{+\pi/2}\,\vec e_\theta = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
              { p: String.raw`Sens : avec $I$ selon $+\vec e_z$, le champ est selon $+\vec e_\theta$. Règle de la main droite : le pouce dans le sens du courant, les doigts s'enroulent dans le sens de $\vec B$. Les lignes de champ sont des cercles centrés sur le fil.` },
              { warn: String.raw`Le produit vectoriel est $d\vec l\wedge\overrightarrow{PM}$, dans cet ordre : dans l'autre sens, tu obtiens $-\vec e_\theta$ et un champ à l'envers. Attention aussi aux puissances : $PM^3$ au dénominateur avec le vecteur $\overrightarrow{PM}$ au numérateur, d'où $\cos^3\alpha$.` },
            ],
            crit: String.raw`Loi écrite et produit vectoriel $r\,dz\,\vec e_\theta$ (0,5) ; passage à $\alpha$ et $dB_\theta = \frac{\mu_0 I}{4\pi r}\cos\alpha\,d\alpha$ (0,5) ; bornes et résultat avec le sens (0,5).` },
          { q: String.raw`Retrouve ce résultat par le théorème d'Ampère : énonce-le, précise le contour choisi et son orientation, calcule la circulation et le courant enlacé.`, pts: 1,
            corr: [
              { f: String.raw`\oint_{\mathcal C}\vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}`, n: String.raw`$\mathcal C$ : contour fermé orienté ; $I_{\text{enlacé}}$ : somme algébrique des courants qui traversent la surface s'appuyant sur $\mathcal C$.` },
              { p: String.raw`Choix du contour : on sait que $\vec B = B_\theta(r)\,\vec e_\theta$. On prend la ligne de champ passant par $M$ : le cercle d'axe $(Oz)$ et de rayon $r$, orienté dans le sens de $+\vec e_\theta$. Sur ce cercle, $d\vec l = r\,d\theta\,\vec e_\theta$ est parallèle à $\vec B$ et $B_\theta$ est constant.` },
              { f: String.raw`\oint_{\mathcal C}\vec B\cdot d\vec l = \int_0^{2\pi} B_\theta(r)\,r\,d\theta = B_\theta(r)\times 2\pi r` },
              { p: String.raw`Courant enlacé : le fil traverse le disque qui s'appuie sur le cercle. Avec le contour orienté selon $+\vec e_\theta$, la normale au disque est $+\vec e_z$ (règle de la main droite) : le courant $I$, selon $+\vec e_z$, est compté positivement. $I_{\text{enlacé}} = +I$.` },
              { f: String.raw`B_\theta(r)\,2\pi r = \mu_0 I \;\Rightarrow\; \vec B(M) = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
              { p: String.raw`Le parallèle avec Gauss est complet : pour $\vec E$, une surface fermée, un flux et la charge intérieure ; pour $\vec B$, un contour fermé, une circulation et le courant enlacé. Dans les deux cas le fil infini donne une décroissance en $\dfrac{1}{r}$.` },
              { warn: String.raw`Ne confonds pas les deux théorèmes : Ampère se fait avec un contour (une ligne fermée) et une circulation $B\times 2\pi r$, pas avec une surface fermée et un flux $B\times 2\pi r h$. Et le signe du courant enlacé dépend de l'orientation du contour : précise-la toujours.` },
            ],
            crit: String.raw`Énoncé (0,25) ; cercle de rayon $r$ orienté (0,25) ; circulation $2\pi r\,B_\theta$ (0,25) ; courant enlacé $+I$ et résultat (0,25).` },
          { q: String.raw`Application numérique : calcule $B$ à $r = 2\ \mathrm{cm}$ d'un fil parcouru par $I = 5\ \mathrm{A}$. À quelle distance du fil le champ est-il dix fois plus faible ?`, pts: 0.5,
            corr: [
              { p: String.raw`L'astuce sans calculatrice : $\dfrac{\mu_0}{2\pi} = \dfrac{4\pi\cdot 10^{-7}}{2\pi} = 2\cdot 10^{-7}$ SI.` },
              { f: String.raw`B = \frac{\mu_0 I}{2\pi r} = 2\cdot 10^{-7}\times\frac{5}{2\cdot 10^{-2}} = 5\cdot 10^{-5}\ \mathrm{T}` },
              { p: String.raw`C'est l'ordre de grandeur du champ magnétique terrestre. Le champ est en $\dfrac{1}{r}$ : pour le diviser par dix, il faut multiplier la distance par dix, soit $r = 20\ \mathrm{cm}$.` },
              { warn: String.raw`Convertis les centimètres en mètres avant de calculer. Et ne dis pas « dix fois plus loin, cent fois plus faible » : la loi en $\frac{1}{r^2}$ est celle d'une source ponctuelle, pas celle du fil infini.` },
            ],
            crit: String.raw`$B = 5\cdot 10^{-5}\ \mathrm{T}$ avec l'unité (0,25) ; $r = 20\ \mathrm{cm}$ (0,25).` },
        ],
      },
      // ───────────────────────────── Exercice 5 ─────────────────────────────
      {
        t: String.raw`Trois fils parallèles : superposition, force de Laplace, force de Lorentz`,
        from: String.raw`dans l'esprit du TD5, exercice 2, sur une autre géométrie, et du cours sur les forces`,
        enonce: [
          { p: String.raw`Des fils rectilignes infinis, tous parallèles à l'axe $(Oz)$, coupent le plan $(Oxy)$ en $A_1(a, 0)$ pour le fil 1, en $A_2(0, a)$ pour le fil 2 et en $O(0, 0)$ pour le fil 3. Les fils 1 et 2 sont parcourus par le même courant $I$ dans le sens de $+\vec e_z$ (ils sortent de la figure). Le fil 3 n'intervient qu'à partir de la question 2. On étudie le champ au point $M(a, a)$, quatrième sommet du carré.` },
          { p: String.raw`Rappel : un fil parcouru par $I$ selon $+\vec e_z$ crée à la distance $d$ un champ de norme $\dfrac{\mu_0 I}{2\pi d}$, qui tourne autour du fil dans le sens trigonométrique sur la figure. Données : $I = 10\ \mathrm{A}$, $a = 10\ \mathrm{cm}$, $\sqrt 2 \approx 1{,}41$, $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$.` },
          { svg: figFils, cap: String.raw`Vue en coupe dans le plan $(Oxy)$. L'axe $(Oz)$ sort de la feuille.` },
        ],
        q: [
          { q: String.raw`Les fils 1 et 2 sont seuls. Donne, dans la base $(\vec e_x, \vec e_y)$, les champs $\vec B_1(M)$ et $\vec B_2(M)$ créés par chaque fil, puis le champ total. Calcule sa norme.`, pts: 1,
            corr: [
              { p: String.raw`Méthode pour chaque fil : la norme est $\dfrac{\mu_0 I}{2\pi d}$ avec $d$ la distance du fil à $M$ ; la direction est perpendiculaire au segment qui joint le fil à $M$, dans le sens donné par la main droite. En formule : $\vec B = \dfrac{\mu_0 I}{2\pi d}\,\vec e_z\wedge\vec u$, où $\vec u$ est le vecteur unitaire qui va du fil vers $M$.` },
              { list: [
                String.raw`Fil 1 : $\overrightarrow{A_1M} = a\,\vec e_y$, donc $d = a$ et $\vec u = \vec e_y$. Or $\vec e_z\wedge\vec e_y = -\vec e_x$ : $\vec B_1(M) = -\dfrac{\mu_0 I}{2\pi a}\,\vec e_x$.`,
                String.raw`Fil 2 : $\overrightarrow{A_2M} = a\,\vec e_x$, donc $d = a$ et $\vec u = \vec e_x$. Or $\vec e_z\wedge\vec e_x = \vec e_y$ : $\vec B_2(M) = +\dfrac{\mu_0 I}{2\pi a}\,\vec e_y$.`,
              ] },
              { svg: figFilsCorr, cap: String.raw`Chaque champ est perpendiculaire au segment qui joint son fil à $M$. On les ajoute comme des vecteurs.` },
              { f: String.raw`\vec B_1 + \vec B_2 = \frac{\mu_0 I}{2\pi a}\,\big(-\vec e_x + \vec e_y\big) \qquad \|\vec B_1 + \vec B_2\| = \frac{\sqrt 2\,\mu_0 I}{2\pi a}` },
              { p: String.raw`Application numérique : $\dfrac{\mu_0 I}{2\pi a} = 2\cdot 10^{-7}\times\dfrac{10}{0{,}1} = 2\cdot 10^{-5}\ \mathrm{T}$, donc la norme vaut $1{,}41\times 2\cdot 10^{-5} \approx 2{,}8\cdot 10^{-5}\ \mathrm{T}$.` },
              { warn: String.raw`Les champs s'ajoutent en vecteurs, jamais en normes : ici $B_1 + B_2 = 4\cdot 10^{-5}\ \mathrm{T}$ serait faux. Et le champ d'un fil n'est pas dirigé le long du segment fil-point, il lui est perpendiculaire.` },
            ],
            crit: String.raw`$\vec B_1$ et $\vec B_2$ avec les bons sens (0,5) ; somme vectorielle (0,25) ; norme $2{,}8\cdot 10^{-5}\ \mathrm{T}$ (0,25).` },
          { q: String.raw`On ajoute le fil 3 en $O$, parcouru par un courant $I_3$ compté positivement dans le sens de $+\vec e_z$. Exprime $\vec B_3(M)$. Donne le champ total en $M$ quand $I_3 = I$. Quelle valeur de $I_3$ faut-il pour que le champ total soit nul en $M$ ?`, pts: 1,
            corr: [
              { p: String.raw`Fil 3 : $\overrightarrow{OM} = a\,\vec e_x + a\,\vec e_y$, donc $d = a\sqrt 2$ et $\vec u = \dfrac{\vec e_x + \vec e_y}{\sqrt 2}$. On calcule $\vec e_z\wedge(\vec e_x + \vec e_y) = \vec e_y - \vec e_x$ :` },
              { f: String.raw`\vec B_3(M) = \frac{\mu_0 I_3}{2\pi\,a\sqrt 2}\cdot\frac{-\vec e_x + \vec e_y}{\sqrt 2} = \frac{\mu_0 I_3}{4\pi a}\,\big(-\vec e_x + \vec e_y\big)` },
              { p: String.raw`$\vec B_3$ a la même direction que $\vec B_1 + \vec B_2$ : c'est normal, la figure est symétrique par rapport à la diagonale $(OM)$. Avec $I_3 = I$ :` },
              { f: String.raw`\vec B(M) = \left(\frac{\mu_0 I}{2\pi a} + \frac{\mu_0 I}{4\pi a}\right)\big(-\vec e_x + \vec e_y\big) = \frac{3\mu_0 I}{4\pi a}\,\big(-\vec e_x + \vec e_y\big)`, n: String.raw`Norme : $\frac{3\sqrt 2\,\mu_0 I}{4\pi a} \approx 4{,}2\cdot 10^{-5}\ \mathrm{T}$.` },
              { p: String.raw`Champ nul : il faut $\dfrac{\mu_0 I}{2\pi a} + \dfrac{\mu_0 I_3}{4\pi a} = 0$.` },
              { f: String.raw`I_3 = -2I = -20\ \mathrm{A}`, n: String.raw`Un courant deux fois plus intense, dans le sens de $-\vec e_z$ (il entre dans la figure).` },
              { warn: String.raw`Le fil 3 est plus loin de $M$ : sa distance est la diagonale $a\sqrt 2$, pas $a$. Ne mets pas non plus $2a^2$ au dénominateur : le champ d'un fil est en $\frac{1}{d}$, pas en $\frac{1}{d^2}$.` },
            ],
            crit: String.raw`$\vec B_3(M)$ avec la distance $a\sqrt 2$ et la bonne direction (0,5) ; champ total pour $I_3 = I$ (0,25) ; $I_3 = -2I$ avec son sens (0,25).` },
          { q: String.raw`On prend $I_3 = I$, dans le sens de $+\vec e_z$. Calcule le champ créé en $O$ par les fils 1 et 2, puis la force de Laplace par unité de longueur subie par le fil 3. Donne sa direction, son sens et sa norme. Le résultat est-il conforme à ce que tu sais de deux courants parallèles de même sens ?`, pts: 1,
            corr: [
              { p: String.raw`Le fil 3 ne subit pas son propre champ : on calcule en $O$ le champ des deux autres, avec la même méthode qu'à la question 1.` },
              { list: [
                String.raw`Fil 1 : le vecteur unitaire de $A_1$ vers $O$ est $-\vec e_x$, et $\vec e_z\wedge(-\vec e_x) = -\vec e_y$. Donc $\vec B_1(O) = -\dfrac{\mu_0 I}{2\pi a}\,\vec e_y$.`,
                String.raw`Fil 2 : le vecteur unitaire de $A_2$ vers $O$ est $-\vec e_y$, et $\vec e_z\wedge(-\vec e_y) = +\vec e_x$. Donc $\vec B_2(O) = +\dfrac{\mu_0 I}{2\pi a}\,\vec e_x$.`,
              ] },
              { f: String.raw`\vec B(O) = \frac{\mu_0 I}{2\pi a}\,\big(\vec e_x - \vec e_y\big)` },
              { p: String.raw`Force de Laplace sur un élément $d\vec l = dl\,\vec e_z$ du fil 3 : $d\vec F = I\,d\vec l\wedge\vec B(O)$. Le champ est le même tout le long du fil, donc par unité de longueur :` },
              { f: String.raw`\frac{d\vec F}{dl} = I\,\vec e_z\wedge\vec B(O) = \frac{\mu_0 I^2}{2\pi a}\,\big(\vec e_z\wedge\vec e_x - \vec e_z\wedge\vec e_y\big) = \frac{\mu_0 I^2}{2\pi a}\,\big(\vec e_x + \vec e_y\big)` },
              { p: String.raw`La force est dirigée selon la diagonale, de $O$ vers $M$ : le fil 3 est attiré à la fois par le fil 1 (terme selon $\vec e_x$) et par le fil 2 (terme selon $\vec e_y$). C'est conforme à la règle : deux courants parallèles de même sens s'attirent, avec une force $\dfrac{\mu_0 I^2}{2\pi a}$ par unité de longueur.` },
              { f: String.raw`\left\|\frac{d\vec F}{dl}\right\| = \frac{\sqrt 2\,\mu_0 I^2}{2\pi a} = 1{,}41\times 2\cdot 10^{-7}\times\frac{100}{0{,}1} \approx 2{,}8\cdot 10^{-4}\ \mathrm{N\cdot m^{-1}}` },
              { warn: String.raw`Contrairement aux charges, les courants de même sens s'attirent et les courants de sens opposés se repoussent. Si ton calcul donne une répulsion ici, tu as inversé l'ordre du produit vectoriel : c'est $I\,d\vec l\wedge\vec B$, pas $\vec B\wedge I\,d\vec l$.` },
            ],
            crit: String.raw`$\vec B(O)$ correct (0,5) ; force par unité de longueur selon $\vec e_x + \vec e_y$ et attraction (0,25) ; norme $2{,}8\cdot 10^{-4}\ \mathrm{N\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`On ne garde que le fil 3, sur l'axe $(Oz)$, parcouru par $I = 10\ \mathrm{A}$ selon $+\vec e_z$. Un proton de charge $+e$ passe à la distance $r = 2\ \mathrm{cm}$ du fil avec la vitesse $\vec v = v\,\vec e_z$, où $v = 10^{6}\ \mathrm{m\cdot s^{-1}}$. Détermine la force magnétique qu'il subit dans la base cylindrique : direction, sens et norme. Que devient-elle pour un électron de même vitesse ?`, pts: 1,
            corr: [
              { p: String.raw`Champ du fil au niveau du proton : $\vec B = \dfrac{\mu_0 I}{2\pi r}\,\vec e_\theta$, de norme $2\cdot 10^{-7}\times\dfrac{10}{0{,}02} = 10^{-4}\ \mathrm{T}$.` },
              { p: String.raw`Force de Lorentz magnétique : $\vec F = q\,\vec v\wedge\vec B$. La base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe, donc $\vec e_z\wedge\vec e_\theta = -\vec e_r$ :` },
              { f: String.raw`\vec F = e\,v\,\vec e_z\wedge B\,\vec e_\theta = -\,e\,v\,B\,\vec e_r = -\frac{\mu_0\,e\,v\,I}{2\pi r}\,\vec e_r` },
              { p: String.raw`La force est radiale et dirigée vers le fil : le proton est attiré. C'est cohérent avec la question 3 : un proton qui avance dans le sens du courant est lui-même un petit courant de même sens que $I$.` },
              { f: String.raw`F = e\,v\,B = 1{,}6\cdot 10^{-19}\times 10^{6}\times 10^{-4} = 1{,}6\cdot 10^{-17}\ \mathrm{N}` },
              { p: String.raw`Pour un électron, $q = -e$ : la force change de sens, $\vec F = +e\,v\,B\,\vec e_r$, de même norme. L'électron est repoussé par le fil. Dans les deux cas la force est perpendiculaire à la vitesse : elle dévie la particule sans changer la norme de sa vitesse.` },
              { warn: String.raw`N'oublie pas le signe de la charge dans $q\,\vec v\wedge\vec B$, et respecte l'ordre $\vec v\wedge\vec B$. La force magnétique n'est jamais dirigée selon $\vec B$ : elle est perpendiculaire à la fois à $\vec v$ et à $\vec B$.` },
            ],
            crit: String.raw`$B = 10^{-4}\ \mathrm{T}$ (0,25) ; produit vectoriel et force vers le fil (0,25) ; $F = 1{,}6\cdot 10^{-17}\ \mathrm{N}$ (0,25) ; sens inversé pour l'électron (0,25).` },
        ],
      },
    ],
  },
};
})();

// ---- em-h.js
const part5 = (() => {
// Troisième partiel blanc d'électromagnétisme : 2 h, tout le semestre, au niveau du premier partiel blanc, sur d'autres géométries de TD.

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
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sb = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];

// Exercice 1 : cylindre chargé en volume, vu en coupe (z vers le lecteur).
const figCyl = (() => {
  const cx = 160, cy = 150, R = 70;
  let s = circ(cx, cy, R, ACC);
  s += cOut(cx, cy) + tx(cx - 12, cy - 8, it('z'), 'end');
  const [ax, ay] = pol(cx, cy, R, 215);
  s += arr(cx, cy, ax, ay, ACC) + tx(ax + 34, ay - 8, it('R'), 'start', ACC);
  s += tx(cx, cy - 34, 'ρ' + sb('0'), 'middle', ACC);
  const [mx, my] = pol(cx, cy, 118, 15), [ux, uy] = pol(mx, my, 44, 15);
  s += ln(cx, cy, mx, my, C, '4 4') + dot(mx, my) + tx(mx - 4, my + 20, it('M'), 'middle') + tx(cx + 50, cy - 20, it('r'));
  s += arr(mx, my, ux, uy) + tx(ux + 4, uy - 6, `${it('u')}${sb('r')}`);
  s += tx(350, 110, 'intérieur : densité de charge', 'start', ACC) + tx(350, 128, 'volumique uniforme ρ' + sb('0'), 'start', ACC);
  s += tx(350, 166, 'extérieur : vide');
  s += tx(350, 204, 'cylindre infini selon ' + it('z'));
  return svg(560, 290, s);
})();

// Exercice 2 : condensateur sphérique en coupe.
const figSph = (() => {
  const cx = 170, cy = 160, ra = 44, rb = 118, rc = 136;
  let s = circ(cx, cy, ra, ACC) + circ(cx, cy, rb, SUN) + circ(cx, cy, rc, SUN);
  s += dot(cx, cy) + tx(cx - 8, cy + 16, it('O'), 'end');
  const [ax, ay] = pol(cx, cy, ra, 140), [bx, by] = pol(cx, cy, rb, 40);
  s += arr(cx, cy, ax, ay, ACC) + tx(ax + 20, ay + 6, `${it('R')}${sb('A')}`, 'start', ACC);
  s += arr(cx, cy, bx, by, SUN) + tx(cx + 66, cy - 36, `${it('R')}${sb('B')}`, 'start', SUN);
  s += tx(cx, cy + 32, it('A'), 'middle', ACC) + tx(cx, cy + rb + 14, it('B'), 'middle', SUN);
  s += tx(cx, cy + 84, 'vide', 'middle');
  s += tx(350, 80, 'armature ' + it('A') + ' : boule conductrice', 'start', ACC) + tx(350, 98, 'pleine, charge +' + it('Q'), 'start', ACC);
  s += tx(350, 140, 'armature ' + it('B') + ' : conducteur creux,', 'start', SUN) + tx(350, 158, 'charge −' + it('Q') + ' sur sa face', 'start', SUN) + tx(350, 176, 'intérieure, de rayon ' + `${it('R')}${sb('B')}`, 'start', SUN);
  s += tx(350, 218, 'entre les deux : vide');
  return svg(580, 315, s);
})();

// Exercice 3 : solénoïde, coupe contenant l'axe puis coupe perpendiculaire à l'axe.
const figSol = (() => {
  const cy = 150, top = 80, bot = 220;
  let s = '';
  // coupe longitudinale
  for (let x = 40; x <= 320; x += 28) { s += cOut(x, top, ACC, 6); s += cIn(x, bot, ACC, 6); }
  s += arr(20, cy, 356, cy, C, '5 4') + tx(360, cy + 5, it('z'));
  s += arr(180, cy, 180, 34) + tx(188, 40, it('x'));
  s += dot(180, cy) + tx(174, cy + 17, it('O'), 'end');
  s += tx(334, top + 5, it('I'), 'start', ACC) + tx(334, bot + 5, it('I'), 'start', ACC);
  // contour d'Ampère
  const xa = 222, xb = 306, yi = 118, yo = 48;
  s += ln(xa, yi, xb, yi, SUN) + ln(xb, yi, xb, yo, SUN) + ln(xb, yo, xa, yo, SUN) + ln(xa, yo, xa, yi, SUN);
  s += head(270, yi, 0, SUN) + head(258, yo, Math.PI, SUN);
  s += tx(xa - 4, yi + 15, it('A'), 'end', SUN) + tx(xb + 4, yi + 15, it('B'), 'start', SUN) + tx(xb + 5, yo - 3, it('C'), 'start', SUN) + tx(xa - 5, yo - 3, it('D'), 'end', SUN);
  s += darr(xa, yo - 18, xb, yo - 18) + tx((xa + xb) / 2, yo - 24, it('ℓ'), 'middle');
  s += darr(60, cy - 2, 60, top + 8) + tx(68, 120, it('a'));
  s += tx(180, 262, 'coupe contenant l\'axe', 'middle');
  // coupe transversale
  const ox = 500, oy = 150, a = 88;
  s += circ(ox, oy, a, ACC);
  s += head(ox - 2, oy - a, Math.PI, ACC) + tx(ox + 12, oy - a - 8, it('I'), 'start', ACC);
  s += dot(ox, oy, SUN, 3) + tx(ox - 8, oy + 17, it('O'), 'end');
  s += arr(ox, oy, ox + 52, oy, SUN) + tx(ox + 40, oy - 8, `${it('v')}${sb('0')}`, 'middle', SUN);
  s += cOut(ox - 44, oy - 34) + tx(ox - 32, oy - 29, it('B'));
  const [px, py] = pol(ox, oy, a, 300);
  s += darr(ox, oy, px, py) + tx(ox + 32, oy + 40, it('a'));
  s += arr(ox + 116, 232, ox + 156, 232) + tx(ox + 160, 236, it('x')) + arr(ox + 116, 232, ox + 116, 192) + tx(ox + 112, 188, it('y'), 'end') + cOut(ox + 116, 232) + tx(ox + 106, 250, it('z'), 'end');
  s += tx(ox, 262, 'coupe perpendiculaire à l\'axe', 'middle');
  return svg(680, 275, s);
})();

// Exercice 4 : carré de charges ponctuelles, puis quatre fils infinis.
const figCarre = (() => {
  const b = 62;
  const panel = (ox, oy, part) => {
    let s = rect(ox - b, oy - b, 2 * b, 2 * b, C, '3 5');
    s += arr(ox - b - 44, oy, ox + b + 50, oy) + tx(ox + b + 54, oy + 4, it('x'));
    s += arr(ox, oy + b + 40, ox, oy - b - 46) + tx(ox + 7, oy - b - 40, it('y'));
    s += dot(ox, oy) + tx(ox - 7, oy + 16, it('O'), 'end');
    const P = [['A', 1, -1], ['B', -1, -1], ['C', -1, 1], ['D', 1, 1]];
    for (const [nm, sx, sy] of P) {
      const x = ox + sx * b, y = oy + sy * b, up = sy < 0, col = up ? ACC : SUN;
      if (part === 'A') s += dot(x, y, col, 4) + tx(x + sx * 12, y + (up ? -10 : 20), `${it(nm)}  ${up ? '+' : '−'}${it('q')}`, sx > 0 ? 'start' : 'end', col);
      else s += (up ? cOut(x, y, col) : cIn(x, y, col)) + tx(x + sx * 13, y + (up ? -10 : 20), `${it(nm)}  ${it('I')}`, sx > 0 ? 'start' : 'end', col);
    }
    s += darr(ox - b, oy + b + 26, ox + b, oy + b + 26) + tx(ox + 22, oy + b + 42, `2${it('b')}`, 'middle');
    return s;
  };
  let s = panel(160, 150, 'A') + panel(500, 150, 'B');
  s += tx(160, 22, 'partie A : quatre charges ponctuelles', 'middle') + tx(500, 22, 'partie B : quatre fils infinis', 'middle');
  s += cOut(424, 282) + tx(436, 286, 'courant vers toi (+' + it('z') + ')') + cIn(424, 304) + tx(436, 308, 'courant vers le fond (−' + it('z') + ')');
  return svg(680, 318, s);
})();

return {
  'em-partiel3': {
    chapter: 'em',
    td: 'Partiel blanc 3',
    title: String.raw`Troisième partiel blanc : cylindre chargé, condensateur sphérique, solénoïde, quatre fils`,
    intro: String.raw`Un troisième sujet de 2 h dans les conditions du partiel : sans calculatrice, sans document. Il est au niveau du premier partiel blanc, sur d'autres géométries de tes TD : chaque exercice démarre par des questions de cours et de méthode (symétries, théorème de Gauss, potentiel, capacité, théorème d'Ampère, champ d'un fil, forces de Lorentz et de Laplace). Les quatre exercices sont indépendants. Constantes pour tout le sujet : $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$, donc $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI ; $\mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\cdot m\cdot A^{-1}}$ ; $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$ ; masse de l'électron $m = 9{,}1\cdot 10^{-31}\ \mathrm{kg}$ ; $\sqrt 2 \approx 1{,}41$ ; $\pi \approx 3{,}14$. Les vecteurs unitaires sont notés $\vec u$ dans les exercices 1 et 2 et $\vec e$ dans les exercices 3 et 4, comme dans tes cours. Toutes les bases utilisées sont directes.`,
    calc: false,
    duree: 120,
    exos: [
      // ---------------------------------------------------------------------
      {
        t: String.raw`Cylindre infini chargé en volume : charge, champ, potentiel, énergie`,
        from: String.raw`dans l'esprit du TD1 (exercice 4), du TD2 (exercice 8) et du TD3 (exercices 2 et 5)`,
        enonce: [
          { p: String.raw`Un cylindre d'axe $(Oz)$ et de rayon $R$, assez long pour être considéré comme infini, est chargé en volume avec une densité uniforme $\rho_0 \gt 0$. L'extérieur est vide. On utilise les coordonnées cylindriques $(r, \theta, z)$.` },
          { svg: figCyl, cap: String.raw`Coupe du cylindre par un plan perpendiculaire à son axe. L'axe $z$ pointe vers toi.` },
          { p: String.raw`Données pour les applications numériques : $R = 2\ \mathrm{cm}$ ; charge par unité de longueur du cylindre $\lambda = 5\ \mathrm{nC\cdot m^{-1}}$.` },
        ],
        q: [
          { q: String.raw`Donne l'unité de $\rho_0$. Calcule la charge $Q_h$ portée par une hauteur $h$ du cylindre, puis exprime la charge par unité de longueur $\lambda$ en fonction de $\rho_0$ et $R$.`, pts: 0.5,
            corr: [
              { p: String.raw`$\rho_0$ est une densité volumique de charge, en $\mathrm{C\cdot m^{-3}}$. Elle est uniforme : la charge est le produit de $\rho_0$ par le volume.` },
              { f: String.raw`Q_h = \rho_0\times\pi R^2 h \qquad\qquad \lambda = \frac{Q_h}{h} = \rho_0\,\pi R^2` },
              { p: String.raw`Avec les données : $\rho_0 = \dfrac{\lambda}{\pi R^2} = \dfrac{5\cdot 10^{-9}}{\pi\times 4\cdot 10^{-4}} \approx 4\cdot 10^{-6}\ \mathrm{C\cdot m^{-3}}$ (non demandé).` },
            ],
            crit: String.raw`Unité (0,25) ; $Q_h = \rho_0\pi R^2 h$ et $\lambda = \rho_0\pi R^2$ (0,25).` },
          { q: String.raw`Par les symétries et les invariances de la distribution de charges, donne la direction de $\vec E(M)$ et la variable dont dépend sa norme. Quelle surface de Gauss choisis-tu ?`, pts: 1,
            corr: [
              { p: String.raw`Le plan qui contient l'axe $(Oz)$ et le point $M$ est un plan de symétrie des charges. Le plan perpendiculaire à l'axe passant par $M$ aussi (le cylindre est infini). $\vec E(M)$ appartient aux deux plans, donc à leur intersection : il est porté par $\vec u_r$.` },
              { p: String.raw`La distribution est invariante par translation selon $z$ et par rotation autour de $(Oz)$ : la norme ne dépend ni de $z$ ni de $\theta$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
              { p: String.raw`Surface de Gauss : le cylindre d'axe $(Oz)$, de rayon $r$ et de hauteur $h$ passant par $M$, fermé par deux disques. Le flux est nul à travers les deux disques (champ parallèle aux disques) et vaut $E(r)\times 2\pi r\,h$ à travers la surface latérale.` },
              { warn: String.raw`Une surface de Gauss est toujours fermée : n'oublie pas les deux disques, même si leur flux est nul. Il faut le dire.` },
            ],
            crit: String.raw`Deux plans de symétrie et champ radial (0,5) ; invariances et $E(r)$ (0,25) ; cylindre fermé de rayon $r$ et de hauteur $h$ (0,25).` },
          { q: String.raw`Avec le théorème de Gauss, détermine $E(r)$ pour $r \le R$ puis pour $r \ge R$, en fonction de $\rho_0$, $R$, $r$ et $\varepsilon_0$. Écris aussi le champ extérieur en fonction de $\lambda$ : que reconnais-tu ? Le champ est-il continu en $r = R$ ? Calcule $E(R)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Théorème de Gauss : $\Phi = E(r)\times 2\pi r\,h = \dfrac{Q_{\text{int}}}{\varepsilon_0}$.` },
              { p: String.raw`Pour $r \le R$, la surface de Gauss est remplie de charges : $Q_{\text{int}} = \rho_0\,\pi r^2 h$.` },
              { f: String.raw`E(r)\times 2\pi r\,h = \frac{\rho_0\,\pi r^2 h}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{\rho_0\,r}{2\varepsilon_0} \qquad (r \le R)` },
              { p: String.raw`Pour $r \ge R$, elle ne contient que la charge du cylindre de rayon $R$ : $Q_{\text{int}} = \rho_0\,\pi R^2 h = \lambda h$.` },
              { f: String.raw`E(r) = \frac{\rho_0\,R^2}{2\varepsilon_0\,r} = \frac{\lambda}{2\pi\varepsilon_0\,r} \qquad (r \ge R)` },
              { p: String.raw`À l'extérieur, c'est le champ d'un fil infini de densité linéique $\lambda$ placé sur l'axe. En $r = R$ les deux expressions donnent $\dfrac{\rho_0 R}{2\varepsilon_0}$ : le champ est continu (distribution volumique, pas de charge surfacique).` },
              { f: String.raw`E(R) = \frac{\lambda}{2\pi\varepsilon_0 R} = 2\times 9\cdot 10^{9}\times\frac{5\cdot 10^{-9}}{2\cdot 10^{-2}} = 4{,}5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
              { warn: String.raw`À l'intérieur, la charge enfermée est $\rho_0\pi r^2 h$ avec le rayon $r$ de la surface de Gauss, pas $\rho_0\pi R^2 h$. Et $\dfrac{1}{2\pi\varepsilon_0} = 2\times 9\cdot 10^{9}$, pas $9\cdot 10^{9}$.` },
            ],
            crit: String.raw`$Q_{\text{int}}$ dans les deux zones (0,5) ; champ intérieur (0,25) ; champ extérieur et fil infini reconnu (0,25) ; continuité (0,25) ; $E(R) = 4{,}5\ \mathrm{kV\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`On choisit $V = 0$ sur l'axe ($r = 0$). Détermine le potentiel $V(r)$ à l'intérieur puis à l'extérieur du cylindre. Montre que $V(R) = -\dfrac{\lambda}{4\pi\varepsilon_0}$ et calcule sa valeur. Pourquoi ne peut-on pas choisir ici $V = 0$ à l'infini ?`, pts: 1,
            corr: [
              { p: String.raw`$\vec E = -\overrightarrow{\mathrm{grad}}\,V$ donne ici $E(r) = -\dfrac{dV}{dr}$. À l'intérieur, en partant de l'axe où $V = 0$ :` },
              { f: String.raw`V(r) = -\int_0^r \frac{\rho_0\,r'}{2\varepsilon_0}\,dr' = -\frac{\rho_0\,r^2}{4\varepsilon_0} \qquad (r \le R)` },
              { f: String.raw`V(R) = -\frac{\rho_0 R^2}{4\varepsilon_0} = -\frac{\lambda}{4\pi\varepsilon_0} = -9\cdot 10^{9}\times 5\cdot 10^{-9} = -45\ \mathrm{V}` },
              { p: String.raw`À l'extérieur, on part de la surface, où le potentiel est continu :` },
              { f: String.raw`V(r) = V(R) - \int_R^r \frac{\rho_0 R^2}{2\varepsilon_0\,r'}\,dr' = -\frac{\rho_0 R^2}{4\varepsilon_0}\left(1 + 2\ln\frac{r}{R}\right) \qquad (r \ge R)` },
              { p: String.raw`Le potentiel extérieur varie en $\ln r$ : il tend vers $-\infty$ quand $r$ tend vers l'infini. On ne peut donc pas y fixer $V = 0$. C'est la conséquence du modèle de cylindre infini, qui porte une charge totale infinie. On fixe la référence à distance finie, comme dans le TD3 avec le fil infini.` },
              { warn: String.raw`Le potentiel décroît quand on s'éloigne de l'axe : le champ pointe vers les potentiels décroissants. Un signe plus devant $\dfrac{\rho_0 r^2}{4\varepsilon_0}$ est une erreur de signe sur $E = -\dfrac{dV}{dr}$.` },
            ],
            crit: String.raw`$V$ intérieur avec le bon signe (0,25) ; $V(R) = -45\ \mathrm{V}$ (0,25) ; $V$ extérieur avec continuité en $R$ (0,25) ; logarithme qui diverge, pas de zéro à l'infini (0,25).` },
          { q: String.raw`Un électron (charge $-e$) est lâché sans vitesse à la surface du cylindre ($r = R$). On suppose qu'il traverse le cylindre sans autre interaction que la force électrostatique. Dans quel sens part-il ? Avec quelle énergie cinétique arrive-t-il sur l'axe ? Donne-la en joules.`, pts: 0.5,
            corr: [
              { p: String.raw`$\vec F = -e\,\vec E$ : le champ est selon $+\vec u_r$, la force est selon $-\vec u_r$. L'électron part vers l'axe.` },
              { p: String.raw`La force électrostatique est conservative : $E_c + E_P$ se conserve, avec $E_P = q\,V = -e\,V$.` },
              { f: String.raw`0 + (-e)\,V(R) = E_c(\text{axe}) + (-e)\times 0 \quad\Longrightarrow\quad E_c = -e\,V(R) = e\times 45\ \mathrm{V}` },
              { f: String.raw`E_c = 1{,}6\cdot 10^{-19}\times 45 = 7{,}2\cdot 10^{-18}\ \mathrm{J}` },
              { warn: String.raw`Attention aux deux signes : $q = -e$ et $V(R) = -45\ \mathrm{V}$. Une énergie cinétique est toujours positive, c'est ton garde-fou.` },
            ],
            crit: String.raw`Sens du mouvement justifié et conservation de l'énergie avec $E_P = qV$ (0,25) ; $7{,}2\cdot 10^{-18}\ \mathrm{J}$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Condensateur sphérique : champ, tension, capacité, énergie`,
        from: String.raw`dans l'esprit du TD4 (exercice 4, puis exercice 6 pour la dernière question) et du TD3 (exercice 4)`,
        enonce: [
          { p: String.raw`Un condensateur sphérique est formé de deux conducteurs en équilibre, de même centre $O$. L'armature $A$ est une boule conductrice pleine de rayon $R_A$, qui porte la charge $+Q$ ($Q \gt 0$). L'armature $B$ est un conducteur creux qui entoure $A$ ; sa face intérieure, de rayon $R_B \gt R_A$, porte la charge $-Q$ (influence totale) et sa face extérieure n'est pas chargée. Entre les deux, le vide. On utilise les coordonnées sphériques de centre $O$ et on admet que $\vec E = E(r)\,\vec u_r$.` },
          { svg: figSph, cap: String.raw`Coupe du condensateur sphérique par un plan passant par $O$.` },
          { p: String.raw`Données : $R_A = 6\ \mathrm{cm}$, $R_B = 18\ \mathrm{cm}$, tension $U = V_A - V_B = 400\ \mathrm{V}$.` },
        ],
        q: [
          { q: String.raw`$A$ est un conducteur en équilibre. Que vaut le champ dans le métal de $A$ ? Où se trouve sa charge ? Exprime les densités surfaciques de charge $\sigma_A$ (surface de $A$) et $\sigma_B$ (face intérieure de $B$) en fonction de $Q$, $R_A$ et $R_B$.`, pts: 0.5,
            corr: [
              { p: String.raw`Dans un conducteur en équilibre, les charges libres sont immobiles : $\vec E = \vec 0$ dans tout le métal, le potentiel y est uniforme et la charge se répartit en surface.` },
              { p: String.raw`Par symétrie sphérique, la charge est répartie uniformément sur chaque sphère :` },
              { f: String.raw`\sigma_A = \frac{Q}{4\pi R_A^2} \qquad\qquad \sigma_B = \frac{-Q}{4\pi R_B^2}` },
              { p: String.raw`Les deux armatures portent des charges opposées mais pas des densités opposées : la face de $B$ est plus grande, sa densité est plus faible en valeur absolue.` },
            ],
            crit: String.raw`Champ nul dans le métal et charge en surface (0,25) ; $\sigma_A$ et $\sigma_B$ avec le signe (0,25).` },
          { q: String.raw`Avec le théorème de Gauss, détermine $E(r)$ entre les armatures ($R_A \lt r \lt R_B$). Justifie que le champ est nul dans le métal de $B$ et à l'extérieur du condensateur.`, pts: 1,
            corr: [
              { p: String.raw`Surface de Gauss : la sphère de centre $O$ et de rayon $r$. Le champ y est normal et de norme constante : $\Phi = E(r)\times 4\pi r^2$.` },
              { p: String.raw`Pour $R_A \lt r \lt R_B$, la sphère contient toute l'armature $A$ : $Q_{\text{int}} = +Q$.` },
              { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q}{\varepsilon_0} \quad\Longrightarrow\quad \vec E = \frac{Q}{4\pi\varepsilon_0\,r^2}\,\vec u_r \qquad (R_A \lt r \lt R_B)` },
              { p: String.raw`Dans le métal de $B$, le champ est nul car c'est un conducteur en équilibre. On le retrouve avec Gauss : une sphère tracée dans ce métal contient $+Q - Q = 0$. À l'extérieur, la sphère de Gauss contient toujours une charge totale nulle (la face extérieure de $B$ n'est pas chargée) : $E = 0$.` },
              { p: String.raw`Le champ est confiné entre les armatures : c'est ce qui fait de l'ensemble un condensateur.` },
              { warn: String.raw`Entre les armatures, la charge $-Q$ de $B$ est à l'extérieur de la surface de Gauss : elle ne compte pas dans $Q_{\text{int}}$.` },
            ],
            crit: String.raw`Sphère de Gauss et flux $E\,4\pi r^2$ (0,25) ; $Q_{\text{int}} = Q$ et $E = \frac{Q}{4\pi\varepsilon_0 r^2}$ (0,5) ; champ nul dans $B$ et à l'extérieur, justifié (0,25).` },
          { q: String.raw`Exprime la tension $U = V_A - V_B$ en fonction de $Q$, $R_A$, $R_B$ et $\varepsilon_0$. Déduis-en que la capacité vaut $C = \dfrac{4\pi\varepsilon_0\,R_A R_B}{R_B - R_A}$.`, pts: 1,
            corr: [
              { p: String.raw`On fait circuler le champ de $A$ vers $B$ le long d'un rayon ($d\vec l = dr\,\vec u_r$) :` },
              { f: String.raw`U = V_A - V_B = \int_{R_A}^{R_B} E(r)\,dr = \frac{Q}{4\pi\varepsilon_0}\left[-\frac1r\right]_{R_A}^{R_B} = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{R_A} - \frac{1}{R_B}\right)` },
              { f: String.raw`U = \frac{Q}{4\pi\varepsilon_0}\,\frac{R_B - R_A}{R_A R_B} \quad\Longrightarrow\quad C = \frac{Q}{U} = \frac{4\pi\varepsilon_0\,R_A R_B}{R_B - R_A}` },
              { p: String.raw`$U$ est positive : l'armature positive est au potentiel le plus élevé, le champ va de $A$ vers $B$. La capacité ne dépend que de la géométrie.` },
              { warn: String.raw`Le champ n'est pas uniforme : $U$ n'est pas $E\times(R_B - R_A)$. Il faut intégrer.` },
            ],
            crit: String.raw`Circulation posée de $R_A$ à $R_B$ (0,25) ; primitive de $\frac{1}{r^2}$ et expression de $U$ (0,5) ; $C = \frac{Q}{U}$ et résultat (0,25).` },
          { q: String.raw`Calcule la capacité $C$, la charge $Q$, le champ $E(R_A)$ juste à la surface de $A$ et l'énergie $W$ emmagasinée. Vérifie que $E(R_A) = \dfrac{\sigma_A}{\varepsilon_0}$ (théorème de Coulomb).`, pts: 1.5,
            corr: [
              { f: String.raw`\frac{R_A R_B}{R_B - R_A} = \frac{0{,}06\times 0{,}18}{0{,}12} = 0{,}09\ \mathrm{m} \qquad C = \frac{0{,}09}{9\cdot 10^{9}} = 10^{-11}\ \mathrm{F} = 10\ \mathrm{pF}` },
              { f: String.raw`Q = C\,U = 10^{-11}\times 400 = 4\cdot 10^{-9}\ \mathrm{C} = 4\ \mathrm{nC}` },
              { f: String.raw`E(R_A) = \frac{Q}{4\pi\varepsilon_0 R_A^2} = \frac{9\cdot 10^{9}\times 4\cdot 10^{-9}}{36\cdot 10^{-4}} = 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { f: String.raw`W = \frac12\,C\,U^2 = \frac12\,Q\,U = \frac12\times 4\cdot 10^{-9}\times 400 = 8\cdot 10^{-7}\ \mathrm{J} = 0{,}8\ \mathrm{\mu J}` },
              { p: String.raw`Théorème de Coulomb : au voisinage d'un conducteur en équilibre, $E = \dfrac{\sigma}{\varepsilon_0}$. Ici :` },
              { f: String.raw`\frac{\sigma_A}{\varepsilon_0} = \frac{Q}{4\pi R_A^2\,\varepsilon_0} = E(R_A)` },
              { p: String.raw`C'est bien la même expression. Le champ est maximal à la surface de $A$ et tombe à $E(R_B) = \dfrac{E(R_A)}{9} \approx 1{,}1\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$ sur $B$.` },
            ],
            crit: String.raw`$C = 10\ \mathrm{pF}$ (0,5) ; $Q = 4\ \mathrm{nC}$ (0,25) ; $E(R_A) = 10^4\ \mathrm{V\cdot m^{-1}}$ (0,25) ; accord avec $\frac{\sigma_A}{\varepsilon_0}$ (0,25) ; $W = 0{,}8\ \mathrm{\mu J}$ (0,25).` },
          { q: String.raw`On rapproche maintenant les armatures : $R_B = R_A + d$ avec $d$ très petit devant $R_A$. Montre que la capacité devient $C \approx \dfrac{\varepsilon_0\,S}{d}$, où $S$ est l'aire de la sphère $A$. À quel condensateur cela te fait-il penser ? Calcule $C$ pour $R_A = 6\ \mathrm{cm}$ et $d = 1\ \mathrm{mm}$.`, pts: 0.5,
            corr: [
              { p: String.raw`Au numérateur, $R_B \approx R_A$ ; au dénominateur, $R_B - R_A = d$ exactement :` },
              { f: String.raw`C = \frac{4\pi\varepsilon_0\,R_A\,(R_A + d)}{d} \approx \frac{4\pi\varepsilon_0\,R_A^2}{d} = \frac{\varepsilon_0\,S}{d} \qquad \text{avec } S = 4\pi R_A^2` },
              { p: String.raw`C'est la capacité d'un condensateur plan de surface $S$ et d'épaisseur $d$. Vues de près, deux sphères très proches ressemblent à deux plans parallèles : la courbure ne se voit plus et le champ est presque uniforme entre elles.` },
              { f: String.raw`C \approx \frac{R_A^2}{9\cdot 10^{9}\times d} = \frac{36\cdot 10^{-4}}{9\cdot 10^{9}\times 10^{-3}} = 4\cdot 10^{-10}\ \mathrm{F} = 400\ \mathrm{pF}` },
              { warn: String.raw`Ne remplace pas $R_B$ par $R_A$ dans la différence $R_B - R_A$ : tu trouverais une capacité infinie. L'approximation ne se fait que dans le produit.` },
            ],
            crit: String.raw`Approximation faite au bon endroit et $C \approx \frac{\varepsilon_0 S}{d}$ (0,25) ; condensateur plan reconnu et $400\ \mathrm{pF}$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Solénoïde long : théorème d'Ampère, électron dans le champ, force de Laplace`,
        from: String.raw`dans l'esprit du TD5 (exercice 5) et du cours (mouvement d'une particule chargée, force de Laplace)`,
        enonce: [
          { p: String.raw`Un solénoïde d'axe $(Oz)$, de rayon $a$ et de longueur $L$ très grande devant $a$, comporte $N$ spires jointives parcourues par un courant permanent d'intensité $I$. On le considère comme infini, formé de $n = \dfrac{N}{L}$ spires circulaires par unité de longueur. Le courant tourne dans le sens de $+\vec e_\theta$ (coordonnées cylindriques d'axe $(Oz)$). L'intérieur et l'extérieur sont vides. On admet que le champ magnétique est nul à l'extérieur du solénoïde.` },
          { svg: figSol, cap: String.raw`À gauche, coupe par le plan $(xOz)$ : le courant sort de la figure en haut et y rentre en bas ; $ABCD$ est le contour de la deuxième question. À droite, coupe par le plan $(xOy)$ pour les questions sur l'électron : l'axe $z$ pointe vers toi.` },
          { p: String.raw`Données : $N = 1000$ spires, $L = 62{,}8\ \mathrm{cm}$ (soit $0{,}2\,\pi$ mètre), $a = 2\ \mathrm{cm}$, $I = 5\ \mathrm{A}$.` },
        ],
        q: [
          { q: String.raw`Par les symétries et les invariances de la distribution de courants, donne la direction de $\vec B(M)$ en un point $M$ intérieur au solénoïde et la variable dont il dépend.`, pts: 1,
            corr: [
              { p: String.raw`Le plan perpendiculaire à l'axe passant par $M$ est un plan de symétrie des courants : le solénoïde est infini et chaque spire est parallèle à ce plan. $\vec B$ est un pseudo-vecteur : il est orthogonal à ce plan, donc porté par $\vec e_z$.` },
              { p: String.raw`La distribution est invariante par translation selon $z$ et par rotation autour de $(Oz)$ : $B$ ne dépend ni de $z$ ni de $\theta$.` },
              { f: String.raw`\vec B(M) = B(r)\,\vec e_z` },
              { warn: String.raw`Pour $\vec B$, la règle est l'inverse de celle de $\vec E$ : il est perpendiculaire aux plans de symétrie des courants. Le plan contenant l'axe et $M$ est ici un plan d'antisymétrie, et $\vec B$ est contenu dans ce plan : les deux arguments sont cohérents.` },
            ],
            crit: String.raw`Plan de symétrie des courants identifié (0,25) ; $\vec B$ orthogonal à ce plan, selon $\vec e_z$ (0,5) ; invariances et $B(r)$ (0,25).` },
          { q: String.raw`Applique le théorème d'Ampère au contour rectangulaire $ABCD$ de la figure : $AB$, de longueur $\ell$, est à l'intérieur à la distance $r$ de l'axe, $CD$ est à l'extérieur, et le contour est parcouru dans le sens $A \to B \to C \to D$. Montre que $\vec B = \mu_0\,n\,I\,\vec e_z$ à l'intérieur. Le champ dépend-il de $r$ ? Calcule $n$ puis $B$.`, pts: 2,
            corr: [
              { p: String.raw`Circulation de $\vec B$ sur chaque côté :` },
              { list: [
                String.raw`sur $AB$ : $d\vec l = dz\,\vec e_z$ et $\vec B = B(r)\,\vec e_z$, la circulation vaut $B(r)\,\ell$ ;`,
                String.raw`sur $BC$ et $DA$ : $d\vec l$ est selon $\vec e_r$, perpendiculaire à $\vec B$ à l'intérieur, et $\vec B$ est nul à l'extérieur : circulation nulle ;`,
                String.raw`sur $CD$ : le champ est nul à l'extérieur, circulation nulle.`,
              ] },
              { p: String.raw`Courant enlacé : la surface du rectangle est traversée par $n\,\ell$ spires, chacune parcourue par $I$. Avec le sens de parcours choisi, la règle du tire-bouchon donne une normale vers toi sur la figure, dans le sens du courant qui traverse le rectangle : $I_{\text{enlacé}} = +n\,\ell\,I$.` },
              { f: String.raw`\oint \vec B\cdot d\vec l = B(r)\,\ell = \mu_0\,n\,\ell\,I \quad\Longrightarrow\quad \vec B = \mu_0\,n\,I\,\vec e_z` },
              { p: String.raw`Le résultat ne dépend pas de $r$ : le champ est uniforme dans tout l'intérieur du solénoïde.` },
              { f: String.raw`n = \frac{N}{L} = \frac{1000}{0{,}2\,\pi} = \frac{5000}{\pi} \approx 1{,}6\cdot 10^{3}\ \text{spires par mètre}` },
              { f: String.raw`B = \mu_0\,\frac{N}{L}\,I = \frac{4\pi\cdot 10^{-7}\times 1000\times 5}{0{,}2\,\pi} = 10^{-2}\ \mathrm{T} = 10\ \mathrm{mT}` },
              { warn: String.raw`Le courant enlacé n'est pas $I$ ni $N I$ : le rectangle n'attrape que les $n\,\ell$ spires situées sur sa longueur. Vérifie le sens avec la main droite : les doigts suivent le courant, le pouce donne $\vec B$, ici vers $+\vec e_z$.` },
            ],
            crit: String.raw`Circulation sur les quatre côtés, seule $AB$ compte (0,5) ; $I_{\text{enlacé}} = n\ell I$ avec le signe justifié (0,5) ; $\vec B = \mu_0 n I\,\vec e_z$ (0,25) ; champ uniforme (0,25) ; $n$ voisin de $1{,}6\cdot 10^{3}\ \mathrm{m^{-1}}$ (0,25) ; $B = 10\ \mathrm{mT}$ (0,25).` },
          { q: String.raw`Un électron (charge $-e$, masse $m$) passe en $O$, sur l'axe, avec la vitesse $\vec v_0 = v_0\,\vec e_x$, où $v_0 = 1{,}6\cdot 10^{7}\ \mathrm{m\cdot s^{-1}}$. On néglige son poids. Exprime la force qu'il subit en $O$ (direction, sens, norme) et calcule sa norme. Justifie que la norme de sa vitesse reste égale à $v_0$. On admet que la trajectoire est un cercle, et que pour un mouvement circulaire de rayon $R_c$ à la vitesse constante $v_0$ l'accélération est dirigée vers le centre et vaut $\dfrac{v_0^2}{R_c}$. Exprime $R_c$ et calcule-le. L'électron touche-t-il la paroi du solénoïde ?`, pts: 1.5,
            corr: [
              { p: String.raw`Il n'y a pas de champ électrique : la force de Lorentz se réduit à sa partie magnétique. Avec $\vec e_x\wedge\vec e_z = -\vec e_y$ :` },
              { f: String.raw`\vec f = (-e)\,\vec v_0\wedge\vec B = -e\,v_0\,B\,(\vec e_x\wedge\vec e_z) = +e\,v_0\,B\,\vec e_y` },
              { f: String.raw`f = e\,v_0\,B = 1{,}6\cdot 10^{-19}\times 1{,}6\cdot 10^{7}\times 10^{-2} = 2{,}56\cdot 10^{-14}\ \mathrm{N}` },
              { p: String.raw`Cette force est à chaque instant perpendiculaire à la vitesse : elle ne travaille pas. D'après le théorème de l'énergie cinétique, la norme de la vitesse reste $v_0$ ; seule sa direction change.` },
              { p: String.raw`Deuxième loi de Newton projetée vers le centre du cercle :` },
              { f: String.raw`m\,\frac{v_0^2}{R_c} = e\,v_0\,B \quad\Longrightarrow\quad R_c = \frac{m\,v_0}{e\,B} = \frac{9{,}1\cdot 10^{-31}\times 1{,}6\cdot 10^{7}}{1{,}6\cdot 10^{-19}\times 10^{-2}} = 9{,}1\cdot 10^{-3}\ \mathrm{m} = 9{,}1\ \mathrm{mm}` },
              { p: String.raw`Le cercle passe par $O$ et son centre est sur l'axe $(Oy)$, en $y = +R_c$ (du côté où pointe la force). Le point de la trajectoire le plus éloigné de l'axe du solénoïde est diamétralement opposé à $O$, à la distance $2R_c = 18{,}2\ \mathrm{mm}$. C'est inférieur à $a = 20\ \mathrm{mm}$ : l'électron ne touche pas la paroi, il tourne indéfiniment dans le plan $(xOy)$.` },
              { warn: String.raw`Deux pièges de signe : la charge est $-e$ et $\vec e_x\wedge\vec e_z = -\vec e_y$. Les deux signes moins se compensent. Et pour la paroi, c'est le diamètre $2R_c$ qu'il faut comparer à $a$, pas le rayon.` },
            ],
            crit: String.raw`Force $+e v_0 B\,\vec e_y$ avec le bon sens (0,5) ; $2{,}56\cdot 10^{-14}\ \mathrm{N}$ (0,25) ; force perpendiculaire à la vitesse, pas de travail (0,25) ; $R_c = \frac{m v_0}{eB} = 9{,}1\ \mathrm{mm}$ (0,25) ; comparaison de $2R_c$ avec $a$ (0,25).` },
          { q: String.raw`Exprime la durée $T$ d'un tour en fonction de $m$, $e$ et $B$. Dépend-elle de la vitesse $v_0$ ? Donne sa valeur approchée.`, pts: 0.5,
            corr: [
              { p: String.raw`L'électron parcourt la circonférence $2\pi R_c$ à la vitesse constante $v_0$ :` },
              { f: String.raw`T = \frac{2\pi R_c}{v_0} = \frac{2\pi\,m}{e\,B}` },
              { p: String.raw`$T$ ne dépend pas de $v_0$ : un électron plus rapide décrit un cercle plus grand, dans le même temps. C'est la propriété utilisée dans le cyclotron.` },
              { f: String.raw`T = \frac{2\pi\times 9{,}1\cdot 10^{-31}}{1{,}6\cdot 10^{-19}\times 10^{-2}} \approx 6{,}28\times 5{,}7\cdot 10^{-10} \approx 3{,}6\cdot 10^{-9}\ \mathrm{s}` },
            ],
            crit: String.raw`$T = \frac{2\pi m}{eB}$, indépendante de $v_0$ (0,25) ; valeur voisine de $3{,}6\ \mathrm{ns}$ (0,25).` },
          { q: String.raw`On retire l'électron. On place dans le solénoïde une tige conductrice rectiligne de longueur $\ell' = 3\ \mathrm{cm}$, portée par l'axe $(Ox)$ et centrée sur $O$, parcourue par un courant $i = 2\ \mathrm{A}$ dans le sens de $+\vec e_x$. Calcule la force de Laplace qu'elle subit (expression vectorielle et norme). Que vaudrait cette force si la tige était placée le long de l'axe $(Oz)$ ?`, pts: 0.5,
            corr: [
              { p: String.raw`Le champ est uniforme sur toute la tige. Pour un fil rectiligne dans un champ uniforme, $\vec F = i\,\vec\ell'\wedge\vec B$ avec $\vec\ell' = \ell'\,\vec e_x$ orienté dans le sens du courant :` },
              { f: String.raw`\vec F = i\,\ell'\,B\,(\vec e_x\wedge\vec e_z) = -i\,\ell'\,B\,\vec e_y \qquad F = 2\times 3\cdot 10^{-2}\times 10^{-2} = 6\cdot 10^{-4}\ \mathrm{N}` },
              { p: String.raw`Le long de l'axe $(Oz)$, $d\vec l$ est parallèle à $\vec B$ : le produit vectoriel est nul, la tige ne subit aucune force.` },
              { p: String.raw`Remarque : la force sur la tige est selon $-\vec e_y$ alors que la force sur l'électron était selon $+\vec e_y$. C'est cohérent : dans la tige, un courant selon $+\vec e_x$ correspond à des électrons qui vont vers $-\vec e_x$.` },
            ],
            crit: String.raw`$\vec F = -i\ell' B\,\vec e_y$ et $6\cdot 10^{-4}\ \mathrm{N}$ (0,25) ; force nulle le long de l'axe, justifiée (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Aux sommets d'un carré : quatre charges, puis quatre fils infinis`,
        from: String.raw`dans l'esprit du cours sur les charges ponctuelles (champ, potentiel, travail) et du TD5 (exercice 2), sur une même géométrie`,
        enonce: [
          { p: String.raw`Dans le plan $(xOy)$, on considère le carré de centre $O$ et de côté $2b$, de sommets $A(b, b)$, $B(-b, b)$, $C(-b, -b)$ et $D(b, -b)$. Chaque sommet est à la distance $b\sqrt 2$ de $O$.` },
          { svg: figCarre, cap: String.raw`Les deux situations étudiées, dans le plan $(xOy)$. L'axe $z$ pointe vers toi.` },
          { p: String.raw`Partie A. Quatre charges ponctuelles sont placées aux sommets : $+q$ en $A$ et en $B$, $-q$ en $C$ et en $D$, avec $q \gt 0$. Il n'y a aucun courant. On prend $V = 0$ à l'infini.` },
          { p: String.raw`Partie B. Les charges sont retirées. Quatre fils rectilignes infinis, parallèles à $(Oz)$, passent par les sommets. Ils sont parcourus par des courants de même intensité $I$ : dans le sens de $+\vec e_z$ pour les fils passant par $A$ et $B$, dans le sens de $-\vec e_z$ pour les fils passant par $C$ et $D$.` },
          { p: String.raw`Données : $b = 3\ \mathrm{cm}$, $q = 1\ \mathrm{nC}$, $I = 3\ \mathrm{A}$.` },
        ],
        q: [
          { q: String.raw`Partie A. Par un argument de symétrie, donne la direction du champ $\vec E(O)$. Calcule ensuite $\vec E(O)$ en additionnant les champs des quatre charges (expression vectorielle, puis valeur numérique de la norme).`, pts: 1.5,
            corr: [
              { p: String.raw`Le plan $(yOz)$ est un plan de symétrie des charges (il échange $A$ et $B$, qui portent la même charge, et $C$ et $D$ aussi). Le plan $(xOy)$ contient toutes les charges : c'est aussi un plan de symétrie. $O$ appartient aux deux : $\vec E(O)$ est dans leur intersection, il est porté par $\vec e_y$.` },
              { p: String.raw`Chaque charge est à la distance $b\sqrt 2$ de $O$ : les quatre champs ont la même norme.` },
              { f: String.raw`E_1 = \frac{q}{4\pi\varepsilon_0\,(b\sqrt 2)^2} = \frac{q}{8\pi\varepsilon_0\,b^2}` },
              { p: String.raw`Le champ d'une charge positive s'éloigne d'elle, celui d'une charge négative pointe vers elle :` },
              { list: [
                String.raw`charge $+q$ en $A$ : champ de $A$ vers $O$, selon $\dfrac{-\vec e_x - \vec e_y}{\sqrt 2}$ ;`,
                String.raw`charge $+q$ en $B$ : champ de $B$ vers $O$, selon $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$ ;`,
                String.raw`charge $-q$ en $C$ : champ de $O$ vers $C$, selon $\dfrac{-\vec e_x - \vec e_y}{\sqrt 2}$ ;`,
                String.raw`charge $-q$ en $D$ : champ de $O$ vers $D$, selon $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$.`,
              ] },
              { p: String.raw`Les composantes selon $\vec e_x$ se compensent deux à deux, les quatre composantes selon $\vec e_y$ s'ajoutent :` },
              { f: String.raw`\vec E(O) = -4\times\frac{E_1}{\sqrt 2}\,\vec e_y = -\frac{\sqrt 2\;q}{4\pi\varepsilon_0\,b^2}\,\vec e_y` },
              { f: String.raw`E(O) = \sqrt 2\times\frac{9\cdot 10^{9}\times 10^{-9}}{9\cdot 10^{-4}} = \sqrt 2\cdot 10^{4} \approx 1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Le champ va des charges positives (en haut) vers les charges négatives (en bas) : le sens est cohérent.` },
              { warn: String.raw`On additionne des vecteurs, pas des normes : $4E_1$ est faux. Et la distance est $b\sqrt 2$ (demi-diagonale), pas $b$.` },
            ],
            crit: String.raw`Direction par les deux plans de symétrie (0,25) ; norme $E_1$ avec la distance $b\sqrt 2$ (0,25) ; sens des quatre champs (0,5) ; $\vec E(O) = -\frac{\sqrt 2 q}{4\pi\varepsilon_0 b^2}\,\vec e_y$ (0,25) ; $1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`Calcule le potentiel $V(O)$. Quel travail un opérateur doit-il fournir pour amener une cinquième charge $q'$ de l'infini jusqu'en $O$ ? Un potentiel nul en un point impose-t-il un champ nul en ce point ?`, pts: 0.5,
            corr: [
              { p: String.raw`Le potentiel est un scalaire : on additionne les potentiels des quatre charges, toutes à la distance $b\sqrt 2$.` },
              { f: String.raw`V(O) = \frac{1}{4\pi\varepsilon_0\,b\sqrt 2}\,(q + q - q - q) = 0` },
              { p: String.raw`Travail de l'opérateur : $W_{\text{op}} = q'\,\big(V(O) - V(\infty)\big) = 0$. Il ne coûte rien d'amener une charge en $O$.` },
              { p: String.raw`Pourtant $\vec E(O)$ n'est pas nul. Le champ est lié aux variations du potentiel ($\vec E = -\overrightarrow{\mathrm{grad}}\,V$), pas à sa valeur : ici $V$ diminue quand on descend le long de $(Oy)$, des charges positives vers les charges négatives.` },
            ],
            crit: String.raw`$V(O) = 0$ par somme de scalaires (0,25) ; travail nul et $V = 0$ n'impose pas $\vec E = \vec 0$ (0,25).` },
          { q: String.raw`Partie B. Rappelle l'expression du champ magnétique créé par un fil infini parcouru par un courant $I$, à la distance $r$ du fil (résultat du cours). Donne la norme $B_1$ du champ créé en $O$ par un seul des quatre fils et calcule-la. Détermine ensuite la direction et le sens du champ créé en $O$ par chacun des fils, puis le champ total $\vec B(O)$ (expression vectorielle et valeur numérique).`, pts: 2,
            corr: [
              { p: String.raw`Fil infini porté par l'axe d'un repère cylindrique, courant dans le sens de l'axe : les lignes de champ sont des cercles centrés sur le fil, orientés par la règle du tire-bouchon.` },
              { f: String.raw`\vec B = \frac{\mu_0\,I}{2\pi\,r}\,\vec e_\theta` },
              { f: String.raw`B_1 = \frac{\mu_0\,I}{2\pi\,b\sqrt 2} = \frac{4\pi\cdot 10^{-7}\times 3}{2\pi\times 3\cdot 10^{-2}\times\sqrt 2} = \frac{2\cdot 10^{-5}}{\sqrt 2} \approx 1{,}4\cdot 10^{-5}\ \mathrm{T}` },
              { p: String.raw`Pour un fil passant par $P$ avec un courant selon $+\vec e_z$, le champ en $O$ est selon $\vec e_z\wedge\vec u$, où $\vec u$ est le vecteur unitaire de $P$ vers $O$. Il est perpendiculaire à $PO$. Pour un courant selon $-\vec e_z$, on change le signe. On utilise $\vec e_z\wedge\vec e_x = \vec e_y$ et $\vec e_z\wedge\vec e_y = -\vec e_x$ :` },
              { list: [
                String.raw`fil $A$ (courant $+\vec e_z$), $\vec u = \dfrac{-\vec e_x - \vec e_y}{\sqrt 2}$ : champ selon $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$ ;`,
                String.raw`fil $B$ (courant $+\vec e_z$), $\vec u = \dfrac{\vec e_x - \vec e_y}{\sqrt 2}$ : champ selon $\dfrac{\vec e_x + \vec e_y}{\sqrt 2}$ ;`,
                String.raw`fil $C$ (courant $-\vec e_z$), $\vec u = \dfrac{\vec e_x + \vec e_y}{\sqrt 2}$ : champ selon $\dfrac{\vec e_x - \vec e_y}{\sqrt 2}$ ;`,
                String.raw`fil $D$ (courant $-\vec e_z$), $\vec u = \dfrac{-\vec e_x + \vec e_y}{\sqrt 2}$ : champ selon $\dfrac{\vec e_x + \vec e_y}{\sqrt 2}$.`,
              ] },
              { p: String.raw`Les composantes selon $\vec e_y$ se compensent, les quatre composantes selon $\vec e_x$ s'ajoutent :` },
              { f: String.raw`\vec B(O) = 4\times\frac{B_1}{\sqrt 2}\,\vec e_x = \frac{\mu_0\,I}{\pi\,b}\,\vec e_x` },
              { f: String.raw`B(O) = \frac{4\pi\cdot 10^{-7}\times 3}{\pi\times 3\cdot 10^{-2}} = 4\cdot 10^{-5}\ \mathrm{T} = 40\ \mathrm{\mu T}` },
              { warn: String.raw`Le champ d'un fil n'est pas dirigé vers le fil ni à l'opposé : il est perpendiculaire à la droite qui joint le fil au point $O$. Fais le dessin des quatre vecteurs avant de sommer.` },
            ],
            crit: String.raw`Champ du fil infini (0,25) ; $B_1$ avec la distance $b\sqrt 2$ et sa valeur (0,5) ; direction et sens des quatre champs (0,75) ; $\vec B(O) = \frac{\mu_0 I}{\pi b}\,\vec e_x$ (0,25) ; $40\ \mathrm{\mu T}$ (0,25).` },
          { q: String.raw`Vérifie la direction de $\vec B(O)$ par un argument de symétrie utilisant le plan $(yOz)$. Compare avec le rôle que jouait ce même plan pour $\vec E(O)$ dans la partie A.`, pts: 0.5,
            corr: [
              { p: String.raw`Le plan $(yOz)$ échange les fils $A$ et $B$, parcourus par le même courant, et les fils $C$ et $D$ aussi. Les courants, parallèles à ce plan, gardent leur sens dans la symétrie : c'est un plan de symétrie des courants, et il contient $O$.` },
              { p: String.raw`$\vec B$ est un pseudo-vecteur : en un point d'un plan de symétrie des courants, il est orthogonal à ce plan. $\vec B(O)$ est donc porté par $\vec e_x$, ce que donne le calcul.` },
              { p: String.raw`Dans la partie A, le même plan était un plan de symétrie des charges et $\vec E(O)$ était contenu dans ce plan (selon $\vec e_y$). Même plan, conclusions opposées : $\vec E$ est dans les plans de symétrie, $\vec B$ leur est perpendiculaire.` },
            ],
            crit: String.raw`Plan $(yOz)$ reconnu comme plan de symétrie des courants et $\vec B$ orthogonal (0,25) ; comparaison avec $\vec E$ contenu dans le plan (0,25).` },
          { q: String.raw`On ajoute un cinquième fil infini, parallèle aux autres, passant par $O$ et parcouru par un courant $I' = 5\ \mathrm{A}$ dans le sens de $+\vec e_z$. Calcule la force de Laplace exercée par les quatre premiers fils sur une longueur $\ell = 1\ \mathrm{m}$ de ce fil (expression vectorielle et valeur numérique). Vers quels fils est-il poussé ? Est-ce cohérent avec ce que tu sais de deux fils parallèles parcourus par des courants de même sens ?`, pts: 1,
            corr: [
              { p: String.raw`En tout point du cinquième fil, le champ créé par les quatre autres est le même : $\vec B(O) = B(O)\,\vec e_x$ (tout est invariant par translation selon $z$). Fil rectiligne dans un champ uniforme, avec $\vec\ell = \ell\,\vec e_z$ dans le sens du courant :` },
              { f: String.raw`\vec F = I'\,\vec\ell\wedge\vec B(O) = I'\,\ell\,B(O)\,(\vec e_z\wedge\vec e_x) = I'\,\ell\,B(O)\,\vec e_y = \frac{\mu_0\,I\,I'\,\ell}{\pi\,b}\,\vec e_y` },
              { f: String.raw`F = 5\times 1\times 4\cdot 10^{-5} = 2\cdot 10^{-4}\ \mathrm{N}` },
              { p: String.raw`La force est selon $+\vec e_y$ : le fil est poussé vers le côté $AB$, donc vers les deux fils parcourus dans le même sens que lui, et il s'éloigne des fils $C$ et $D$ parcourus en sens inverse. C'est cohérent : deux fils parallèles parcourus par des courants de même sens s'attirent, de sens contraires ils se repoussent. Les quatre fils poussent ici dans le même sens.` },
              { warn: String.raw`Dans la force de Laplace sur le cinquième fil, le champ est celui créé par les autres fils seulement. Le fil ne subit pas son propre champ.` },
            ],
            crit: String.raw`$\vec F = I'\vec\ell\wedge\vec B$ posé avec le champ des quatre fils (0,25) ; sens $+\vec e_y$ par le produit vectoriel (0,25) ; $2\cdot 10^{-4}\ \mathrm{N}$ (0,25) ; interprétation attraction et répulsion (0,25).` },
        ],
      },
    ],
  },
};
})();

// <partiel4>
const part6 = (() => {
// Quatrième partiel blanc d'électromagnétisme : niveau des annales des TD, très guidé.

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
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${n1(x)}" y="${n1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sb = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const ell = (cx, cy, rx, ry, c = C) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];

// Exercice 1 : boule (rayon R1) et sphère concentrique (rayon R2), en coupe.
const figBoule = (() => {
  const cx = 160, cy = 150, R1 = 45, R2 = 95;
  let s = circ(cx, cy, R1, ACC) + circ(cx, cy, R2, SUN) + dot(cx, cy) + tx(cx - 8, cy - 8, it('O'), 'end');
  const [ax, ay] = pol(cx, cy, R1, 215), [bx, by] = pol(cx, cy, R2, 270);
  s += arr(cx, cy, ax, ay, ACC) + tx(ax - 6, ay + 14, it('R') + sb('1'), 'end', ACC);
  s += arr(cx, cy, bx, by, SUN) + tx(bx + 8, by - 22, it('R') + sb('2'), 'start', SUN);
  s += tx(cx + 6, cy - 22, 'ρ' + sb('0'), 'start', ACC);
  s += tx(cx - 74, cy - 70, 'σ', 'end', SUN);
  const [mx, my] = pol(cx, cy, 135, 20), [ex, ey] = pol(cx, cy, 178, 20);
  s += ln(cx, cy, mx, my, C, '4 4') + dot(mx, my) + tx(mx - 2, my + 20, it('M'), 'middle');
  s += tx(cx + 62, cy - 34, it('r'));
  s += arr(mx, my, ex, ey) + tx(ex + 4, ey - 4, it('u') + sb('r'));
  s += tx(360, 150, 'boule de rayon ' + it('R') + sb('1') + ' : charge', 'start', ACC);
  s += tx(360, 168, 'volumique uniforme ρ' + sb('0'), 'start', ACC);
  s += tx(360, 200, 'sphère de rayon ' + it('R') + sb('2') + ' : charge', 'start', SUN);
  s += tx(360, 218, 'surfacique uniforme σ', 'start', SUN);
  s += tx(360, 250, 'ailleurs : vide');
  return svg(560, 290, s);
})();

// Exercice 2 : anneau chargé vu en perspective, point M sur l'axe.
const figAnneau = (() => {
  const cx = 190, cy = 205, rx = 120, ry = 34, ym = 80;
  let s = ell(cx, cy, rx, ry, ACC) + arr(cx, 275, cx, 28) + tx(cx + 10, 36, it('z'));
  s += dot(cx, cy) + tx(cx - 10, cy + 16, it('O'), 'end');
  const px = cx + rx * Math.cos(40 * Math.PI / 180), py = cy + ry * Math.sin(40 * Math.PI / 180);
  s += ln(cx, cy, px, py, ACC) + tx((cx + px) / 2 - 4, (cy + py) / 2 + 18, it('R'), 'middle', ACC);
  s += dot(px, py, ACC) + tx(px + 10, py + 14, it('P'), 'start', ACC);
  s += ln(px, py, cx, ym, C, '4 4') + tx((px + cx) / 2 + 12, (py + ym) / 2, it('PM'));
  s += dot(cx, ym) + tx(cx + 10, ym - 4, it('M'));
  s += darr(cx - 22, cy, cx - 22, ym) + tx(cx - 30, (cy + ym) / 2 + 4, it('z'), 'end');
  s += tx(cx - rx - 8, cy - 22, 'λ', 'end', ACC);
  s += tx(350, 120, 'anneau de centre ' + it('O') + ', de rayon ' + it('R') + ',', 'start', ACC);
  s += tx(350, 138, 'dans le plan ' + it('z') + ' = 0', 'start', ACC);
  s += tx(350, 170, it('P') + ' : point courant de l\'anneau');
  s += tx(350, 202, it('M') + ' : point de l\'axe, de cote ' + it('z'));
  return svg(580, 300, s);
})();

// Exercice 3 : condensateur plan en coupe, axe z horizontal.
const figCondo = (() => {
  const xa = 170, xb = 300, y0 = 56, y1 = 206;
  let s = ln(xa, y0, xa, y1, ACC) + ln(xb, y0, xb, y1, SUN);
  s += tx(xa, 40, it('A') + ' : +' + it('Q') + ', ' + it('V') + sb('A'), 'middle', ACC);
  s += tx(xb, 40, it('B') + ' : −' + it('Q') + ', ' + it('V') + sb('B'), 'middle', SUN);
  for (const y of [78, 112, 150, 188]) s += tx(xa - 8, y + 4, '+', 'end', ACC) + tx(xb + 8, y + 4, '−', 'start', SUN);
  for (const y of [95, 131, 169]) s += arr(xa + 22, y, xb - 22, y);
  s += tx((xa + xb) / 2, 122, it('E'), 'middle');
  s += arr(110, 240, 380, 240) + tx(386, 244, it('z'));
  s += ln(xa, 234, xa, 246) + ln(xb, 234, xb, 246) + tx(xa, 262, '0', 'middle') + tx(xb, 262, it('e'), 'middle');
  s += tx(410, 96, 'armatures : deux disques');
  s += tx(410, 114, 'de rayon ' + it('a') + ', d\'axe (' + it('Oz') + ')');
  s += tx(410, 146, 'entre les deux : le vide');
  s += tx(410, 178, 'on néglige les effets de bord');
  return svg(600, 275, s);
})();

// Exercice 4 : tube conducteur en coupe, courant vers le lecteur, fil voisin.
const figTube = (() => {
  const cx = 170, cy = 170, a = 40, b = 80;
  let s = circ(cx, cy, a, ACC) + circ(cx, cy, b, ACC) + cOut(cx, cy) + tx(cx - 10, cy - 10, it('z'), 'end');
  for (const d of [30, 90, 150, 210, 270, 330]) { const [x, y] = pol(cx, cy, 60, d); s += cOut(x, y, ACC, 5); }
  const [ax, ay] = pol(cx, cy, a, 180), [bx, by] = pol(cx, cy, b, 240);
  s += arr(cx - 7, cy, ax, ay, ACC) + tx(cx - 22, cy + 16, it('a'), 'middle', ACC);
  s += arr(cx - 3.5, cy + 6, bx, by, ACC) + tx(bx - 10, by - 6, it('b'), 'end', ACC);
  const [mx, my] = pol(cx, cy, 122, 60), [qx, qy] = pol(cx, cy, 8, 60);
  s += ln(qx, qy, mx, my, C, '4 4') + dot(mx, my) + tx(mx + 12, my + 12, it('M'));
  s += tx(cx + 60, cy - 72, it('r'));
  const [erx, ery] = pol(mx, my, 38, 60), [etx, ety] = pol(mx, my, 38, 150);
  s += arr(mx, my, erx, ery) + tx(erx + 6, ery + 6, it('e') + sb('r'));
  s += arr(mx, my, etx, ety) + tx(etx - 6, ety + 2, it('e') + sb('θ'), 'end');
  const wx = cx + 150;
  s += ln(cx + 8, cy, wx - 8, cy, SUN, '4 4') + cOut(wx, cy, SUN) + tx(wx, cy - 14, it('I') + '′', 'middle', SUN);
  s += tx(cx + 112, cy + 18, it('d'), 'middle', SUN);
  s += tx(380, 80, 'métal du tube (entre ' + it('a') + ' et ' + it('b') + ') :', 'start', ACC);
  s += tx(380, 98, 'courant ' + it('I') + ' vers toi', 'start', ACC);
  s += tx(380, 130, 'cavité et extérieur : vide');
  s += tx(380, 232, 'fil fin parallèle à l\'axe,', 'start', SUN);
  s += tx(380, 250, 'à la distance ' + it('d') + ' (question 5)', 'start', SUN);
  return svg(600, 300, s);
})();

return {
  'em-partiel4': {
    chapter: 'em',
    td: 'Partiel blanc 4',
    title: String.raw`Quatrième partiel blanc : niveau annales, guidé pas à pas`,
    intro: String.raw`Un quatrième sujet de 2 h, sans calculatrice et sans document. Il est exactement au niveau des annales de tes TD (TD2, TD2 bis, TD3) et des exercices standards des TD4 et TD5, et il est plus guidé que les trois premiers : chaque exercice avance par petites questions (symétries, surface de Gauss ou contour d'Ampère, calcul, vérification, application numérique simple) et commence par du cours. Les quatre exercices sont indépendants. Constantes pour tout le sujet : $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$, donc $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI ; $\mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\cdot m\cdot A^{-1}}$, donc $\dfrac{\mu_0}{2\pi} = 2\cdot 10^{-7}$ SI. Les vecteurs unitaires sont notés $\vec u$ dans les exercices 1 à 3 et $\vec e$ dans l'exercice 4, comme dans tes cours. Toutes les bases utilisées sont directes.`,
    calc: false,
    duree: 120,
    exos: [
      // ---------------------------------------------------------------------
      {
        t: String.raw`Boule chargée entourée d'une sphère chargée : théorème de Gauss`,
        from: String.raw`au niveau des annales du TD2 bis : exercice 2 (DS1 d'octobre 2022) et exercice 3 (DS1 2017-2018)`,
        enonce: [
          { p: String.raw`Une boule de centre $O$ et de rayon $R_1$ est chargée en volume avec une densité uniforme $\rho_0 \gt 0$. Elle est entourée d'une sphère très mince, de même centre $O$ et de rayon $R_2 \gt R_1$, chargée en surface avec une densité uniforme $\sigma$ (de signe quelconque). Partout ailleurs, c'est le vide. On utilise les coordonnées sphériques $(r, \theta, \varphi)$ de centre $O$.` },
          { svg: figBoule, cap: String.raw`Coupe du dispositif par un plan passant par $O$.` },
          { p: String.raw`Données pour les applications numériques : $R_1 = 3\ \mathrm{cm}$, $R_2 = 6\ \mathrm{cm}$, charge totale de la boule $Q_1 = 2\ \mathrm{nC}$.` },
        ],
        q: [
          { q: String.raw`Donne les unités de $\rho_0$ et de $\sigma$. Exprime la charge $Q_1$ de la boule en fonction de $\rho_0$ et $R_1$, puis la charge $Q_2$ de la sphère en fonction de $\sigma$ et $R_2$.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : une densité uniforme se multiplie simplement par la taille de l'objet chargé. Densité volumique fois volume, densité surfacique fois aire. Aucune intégrale à poser ici.` },
              { p: String.raw`$\rho_0$ est une charge par unité de volume : $\mathrm{C\cdot m^{-3}}$. $\sigma$ est une charge par unité de surface : $\mathrm{C\cdot m^{-2}}$.` },
              { f: String.raw`Q_1 = \rho_0\times\frac{4}{3}\pi R_1^3 \qquad\qquad Q_2 = \sigma\times 4\pi R_2^2` },
              { warn: String.raw`Ne confonds pas le volume de la boule, $\dfrac{4}{3}\pi R^3$, avec l'aire de la sphère, $4\pi R^2$. Vérifie avec les unités : $\mathrm{C\cdot m^{-3}}\times\mathrm{m^3}$ et $\mathrm{C\cdot m^{-2}}\times\mathrm{m^2}$ donnent bien des coulombs.` },
            ],
            crit: String.raw`Les deux unités (0,5) ; $Q_1 = \dfrac{4}{3}\pi R_1^3\rho_0$ (0,25) ; $Q_2 = 4\pi R_2^2\sigma$ (0,25).` },
          { q: String.raw`Soit $M$ un point quelconque. Par les symétries puis les invariances de la distribution de charges, donne la direction du champ $\vec E(M)$ et la variable dont dépend sa norme.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : toujours dans cet ordre. Les plans de symétrie passant par $M$ donnent la direction du champ. Les invariances donnent la variable.` },
              { p: String.raw`Symétries : tout plan qui contient la droite $(OM)$ coupe la boule et la sphère en deux moitiés identiques. C'est un plan de symétrie des charges. $\vec E(M)$ appartient à tous ces plans, donc à leur intersection, la droite $(OM)$ : le champ est porté par $\vec u_r$.` },
              { p: String.raw`Invariances : la distribution ne change pas quand on la fait tourner autour de $O$, quel que soit l'angle. La norme du champ ne dépend donc ni de $\theta$ ni de $\varphi$, seulement de $r$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
              { warn: String.raw`Écrire « le champ est radial car c'est une sphère » ne rapporte pas les points. Il faut citer les plans de symétrie (pour la direction) et les rotations (pour la variable).` },
            ],
            crit: String.raw`Plans de symétrie contenant $(OM)$ et champ selon $\vec u_r$ (0,5) ; invariance par rotation et dépendance en $r$ seul (0,5).` },
          { q: String.raw`Énonce le théorème de Gauss. Quelle surface de Gauss choisis-tu pour un point $M$ situé à la distance $r$ de $O$ ? Exprime le flux de $\vec E$ à travers cette surface en fonction de $E(r)$ et de $r$.`, pts: 1,
            corr: [
              { p: String.raw`Théorème de Gauss : le flux du champ électrostatique sortant d'une surface fermée $S$ est égal à la charge contenue à l'intérieur de $S$, divisée par $\varepsilon_0$.` },
              { f: String.raw`\Phi = \oiint_S \vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0}` },
              { p: String.raw`Méthode pour choisir la surface : elle doit être fermée, passer par $M$, et le champ doit y avoir une norme constante et être parallèle à $d\vec S$. Ici $\vec E = E(r)\,\vec u_r$ : on prend la sphère de centre $O$ et de rayon $r$.` },
              { p: String.raw`Sur cette sphère, $d\vec S = dS\,\vec u_r$ et $E(r)$ a la même valeur partout, donc il sort de l'intégrale :` },
              { f: String.raw`\Phi = \oiint_S E(r)\,dS = E(r)\times 4\pi r^2` },
              { warn: String.raw`Le rayon de la surface de Gauss est $r$, la distance $OM$, pas $R_1$ ni $R_2$. C'est une surface imaginaire que tu fais passer par le point où tu veux le champ.` },
            ],
            crit: String.raw`Énoncé avec surface fermée et charge intérieure (0,5) ; sphère de centre $O$ et de rayon $r$ (0,25) ; $\Phi = E(r)\,4\pi r^2$ (0,25).` },
          { q: String.raw`Détermine $E(r)$ dans les trois zones. Montre que pour $r \lt R_1$ on a $E(r) = \dfrac{\rho_0\,r}{3\varepsilon_0}$, et que pour $R_1 \lt r \lt R_2$ on a $E(r) = \dfrac{Q_1}{4\pi\varepsilon_0\,r^2}$. Donne enfin $E(r)$ pour $r \gt R_2$ en fonction de $Q_1$ et $Q_2$.`, pts: 1.5,
            corr: [
              { p: String.raw`Méthode : le flux est le même dans les trois zones, $E(r)\times 4\pi r^2$. Seule la charge intérieure change. Pour chaque zone, demande-toi : qu'est-ce qui se trouve à l'intérieur de ma sphère de rayon $r$ ?` },
              { p: String.raw`Pour $r \lt R_1$ : la sphère de Gauss est dans la boule. Elle contient une boule de rayon $r$ remplie de charges : $Q_{\text{int}} = \rho_0\times\dfrac{4}{3}\pi r^3$.` },
              { f: String.raw`E(r)\times 4\pi r^2 = \frac{\rho_0}{\varepsilon_0}\times\frac{4}{3}\pi r^3 \quad\Longrightarrow\quad E(r) = \frac{\rho_0\,r}{3\varepsilon_0}` },
              { p: String.raw`Pour $R_1 \lt r \lt R_2$ : la sphère de Gauss contient toute la boule, mais pas la sphère chargée : $Q_{\text{int}} = Q_1$.` },
              { f: String.raw`E(r)\times 4\pi r^2 = \frac{Q_1}{\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{Q_1}{4\pi\varepsilon_0\,r^2} = \frac{\rho_0\,R_1^3}{3\varepsilon_0\,r^2}` },
              { p: String.raw`Pour $r \gt R_2$ : la sphère de Gauss contient tout, $Q_{\text{int}} = Q_1 + Q_2$.` },
              { f: String.raw`E(r) = \frac{Q_1 + Q_2}{4\pi\varepsilon_0\,r^2}` },
              { p: String.raw`À l'extérieur de chaque objet, tout se passe comme si sa charge était concentrée en $O$ : tu retrouves le champ d'une charge ponctuelle.` },
              { warn: String.raw`Dans la boule, la charge intérieure se calcule avec le rayon $r$ de la surface de Gauss, pas avec $R_1$ : écrire $Q_{\text{int}} = Q_1$ pour $r \lt R_1$ est l'erreur la plus fréquente.` },
            ],
            crit: String.raw`Charge intérieure correcte dans chaque zone (0,75) ; champ intérieur (0,25) ; champ entre $R_1$ et $R_2$ (0,25) ; champ extérieur (0,25).` },
          { q: String.raw`À quelle condition sur $Q_2$ le champ est-il nul pour $r \gt R_2$ ? Exprime alors $\sigma$ en fonction de $Q_1$ et $R_2$. On se place dans ce cas : calcule $E(R_1)$, puis la valeur du champ juste avant la sphère ($r$ très proche de $R_2$, côté intérieur). Le champ est-il continu en $r = R_1$ ? en $r = R_2$ ?`, pts: 1,
            corr: [
              { p: String.raw`Le champ extérieur est proportionnel à $Q_1 + Q_2$. Il est nul si la charge totale est nulle :` },
              { f: String.raw`Q_2 = -Q_1 \quad\Longrightarrow\quad \sigma = \frac{Q_2}{4\pi R_2^2} = -\frac{Q_1}{4\pi R_2^2}` },
              { p: String.raw`Application numérique : on utilise $E = \dfrac{Q_1}{4\pi\varepsilon_0\,r^2}$ avec $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$, donc $\dfrac{Q_1}{4\pi\varepsilon_0} = 9\cdot 10^{9}\times 2\cdot 10^{-9} = 18\ \mathrm{V\cdot m}$. Convertis les rayons en mètres : $R_1^2 = 9\cdot 10^{-4}\ \mathrm{m^2}$ et $R_2^2 = 36\cdot 10^{-4}\ \mathrm{m^2}$.` },
              { f: String.raw`E(R_1) = \frac{18}{9\cdot 10^{-4}} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}} \qquad E(R_2^-) = \frac{18}{36\cdot 10^{-4}} = 5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`En $r = R_1$, les deux expressions donnent la même valeur $\dfrac{\rho_0 R_1}{3\varepsilon_0}$ : le champ est continu (charge en volume). En $r = R_2$, le champ passe de $5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$ à $0$ : il est discontinu, parce que la sphère porte une charge en surface. Le saut vaut $\dfrac{|\sigma|}{\varepsilon_0}$.` },
              { warn: String.raw`Les rayons sont donnés en centimètres : $3\ \mathrm{cm} = 3\cdot 10^{-2}\ \mathrm{m}$, et son carré vaut $9\cdot 10^{-4}\ \mathrm{m^2}$, pas $9\cdot 10^{-2}$.` },
            ],
            crit: String.raw`$Q_2 = -Q_1$ et $\sigma = -\dfrac{Q_1}{4\pi R_2^2}$ (0,25) ; $E(R_1) = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $5\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; continu en $R_1$, discontinu en $R_2$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Anneau chargé : potentiel et champ sur l'axe, travail`,
        from: String.raw`au niveau de l'annale du TD2 (exercice 4, DS1 d'octobre 2021) et du TD3 (exercices 3 et 6), avec un anneau à la place du disque`,
        enonce: [
          { p: String.raw`Un anneau très fin, de centre $O$, de rayon $R$ et d'axe $(Oz)$, est placé dans le plan $z = 0$. Il porte une charge répartie uniformément, avec la densité linéique $\lambda \gt 0$. On étudie le potentiel et le champ en un point $M$ de l'axe, de cote $z$. On prend $V = 0$ à l'infini.` },
          { svg: figAnneau, cap: String.raw`L'anneau chargé, un de ses points $P$, et le point $M$ de l'axe.` },
          { p: String.raw`Données pour les applications numériques : charge totale de l'anneau $Q = 2\ \mathrm{nC}$, $R = 6\ \mathrm{cm}$. Point $M_1$ de l'axe : $z_1 = 8\ \mathrm{cm}$.` },
        ],
        q: [
          { q: String.raw`Donne l'unité de $\lambda$ et exprime la charge totale $Q$ de l'anneau en fonction de $\lambda$ et $R$. Par un argument de symétrie, donne la direction du champ $\vec E(M)$ en un point $M$ de l'axe.`, pts: 1,
            corr: [
              { p: String.raw`$\lambda$ est une charge par unité de longueur : $\mathrm{C\cdot m^{-1}}$. Elle est uniforme, donc la charge totale est $\lambda$ fois la longueur de l'anneau (son périmètre) :` },
              { f: String.raw`Q = \lambda\times 2\pi R` },
              { p: String.raw`Méthode pour la direction : cherche les plans de symétrie des charges qui passent par $M$. Tout plan qui contient l'axe $(Oz)$ coupe l'anneau en deux moitiés identiques : c'est un plan de symétrie, et il passe par $M$. Le champ appartient à tous ces plans, donc à leur intersection, qui est l'axe :` },
              { f: String.raw`\vec E(M) = E(z)\,\vec u_z` },
              { warn: String.raw`Ce résultat n'est vrai que sur l'axe. En un point quelconque, le champ a aussi une composante radiale : c'est pour cela qu'on ne peut pas utiliser le théorème de Gauss ici.` },
            ],
            crit: String.raw`Unité (0,25) ; $Q = 2\pi R\lambda$ (0,25) ; plans de symétrie contenant l'axe et champ selon $\vec u_z$ (0,5).` },
          { q: String.raw`Soit $P$ un point de l'anneau. Exprime la distance $PM$ en fonction de $R$ et $z$. Écris le potentiel $dV$ créé en $M$ par la charge $dq$ située autour de $P$. Déduis-en que $V(M) = \dfrac{Q}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}$.`, pts: 1.5,
            corr: [
              { p: String.raw`Méthode : c'est un calcul direct. On découpe l'anneau en petites charges $dq$, on écrit le potentiel de chacune comme celui d'une charge ponctuelle, puis on additionne (on intègre).` },
              { p: String.raw`Le triangle $OPM$ est rectangle en $O$, avec $OP = R$ et $OM = |z|$. Par le théorème de Pythagore :` },
              { f: String.raw`PM = \sqrt{R^2 + z^2}` },
              { p: String.raw`Potentiel d'une charge ponctuelle $dq$ à la distance $PM$ (avec $V = 0$ à l'infini) :` },
              { f: String.raw`dV = \frac{dq}{4\pi\varepsilon_0\,PM} = \frac{dq}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}` },
              { p: String.raw`Le point clé : $PM$ est la même pour tous les points $P$ de l'anneau. Elle sort donc de l'intégrale, et il ne reste que la somme des $dq$, qui est la charge totale $Q$ :` },
              { f: String.raw`V(M) = \frac{1}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}\int_{\text{anneau}} dq = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}` },
              { p: String.raw`Si tu veux détailler : $dq = \lambda\,R\,d\theta$ avec $\theta$ de $0$ à $2\pi$, ce qui donne bien $\lambda\times 2\pi R = Q$.` },
              { warn: String.raw`Le potentiel est un nombre, pas un vecteur : on additionne les $dV$ directement, sans projection. C'est ce qui rend ce calcul plus simple que celui du champ.` },
            ],
            crit: String.raw`$PM = \sqrt{R^2 + z^2}$ (0,5) ; expression de $dV$ (0,5) ; $PM$ constante sur l'anneau et intégration (0,5).` },
          { q: String.raw`Déduis du potentiel l'expression du champ $\vec E(M)$ sur l'axe. Que vaut le champ au centre $O$ ? Retrouve cette valeur par un argument de symétrie.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Sur l'axe le champ est selon $\vec u_z$ (première question), donc il suffit de dériver $V$ par rapport à $z$ : $E(z) = -\dfrac{dV}{dz}$.` },
              { p: String.raw`On écrit $\dfrac{1}{\sqrt{R^2 + z^2}} = (R^2 + z^2)^{-1/2}$. Sa dérivée par rapport à $z$ est $-\dfrac{1}{2}\times 2z\times(R^2 + z^2)^{-3/2} = -\dfrac{z}{(R^2 + z^2)^{3/2}}$. Le signe moins de la dérivée et celui du gradient se compensent :` },
              { f: String.raw`\vec E(M) = \frac{Q\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}\,\vec u_z` },
              { p: String.raw`En $O$, $z = 0$ donc $\vec E(O) = \vec 0$. Par symétrie : le plan $z = 0$ qui contient l'anneau est aussi un plan de symétrie des charges, et il passe par $O$. Le champ en $O$ doit être dans ce plan et sur l'axe à la fois : il est nul. On peut aussi dire que les champs créés par deux points diamétralement opposés de l'anneau se compensent en $O$.` },
              { warn: String.raw`Champ nul ne veut pas dire potentiel nul : en $O$, $E = 0$ mais $V(O) = \dfrac{Q}{4\pi\varepsilon_0 R}$, qui est même la valeur maximale du potentiel sur l'axe.` },
            ],
            crit: String.raw`$E = -\dfrac{dV}{dz}$ (0,25) ; dérivée et expression du champ (0,5) ; $\vec E(O) = \vec 0$ justifié (0,25).` },
          { q: String.raw`On se place très loin de l'anneau : $z \gg R$ (avec $z \gt 0$). Que deviennent $V(M)$ et $E(M)$ ? Vers quel modèle a-t-on basculé ?`, pts: 0.5,
            corr: [
              { p: String.raw`Méthode : quand $z \gg R$, on néglige $R^2$ devant $z^2$, donc $\sqrt{R^2 + z^2} \approx z$ et $(R^2 + z^2)^{3/2} \approx z^3$.` },
              { f: String.raw`V(M) \approx \frac{Q}{4\pi\varepsilon_0\,z} \qquad\qquad E(M) \approx \frac{Q\,z}{4\pi\varepsilon_0\,z^3} = \frac{Q}{4\pi\varepsilon_0\,z^2}` },
              { p: String.raw`Ce sont le potentiel et le champ d'une charge ponctuelle $Q$ placée en $O$. Vu de très loin, l'anneau se réduit à un point : c'est le modèle de la charge ponctuelle.` },
            ],
            crit: String.raw`Les deux expressions approchées (0,25) ; charge ponctuelle $Q$ en $O$ reconnue (0,25).` },
          { q: String.raw`Applications numériques. Calcule $V(O)$, $V(M_1)$ et $E(M_1)$. Un opérateur déplace lentement une charge ponctuelle $q' = 1\ \mathrm{nC}$ de $M_1$ jusqu'en $O$. Quel travail doit-il fournir ? Commente son signe.`, pts: 1,
            corr: [
              { p: String.raw`On calcule d'abord $\dfrac{Q}{4\pi\varepsilon_0} = 9\cdot 10^{9}\times 2\cdot 10^{-9} = 18\ \mathrm{V\cdot m}$. En $O$, la distance à l'anneau est $R = 6\cdot 10^{-2}\ \mathrm{m}$. En $M_1$ : $\sqrt{R^2 + z_1^2} = \sqrt{36 + 64}\ \mathrm{cm} = 10\ \mathrm{cm} = 0{,}1\ \mathrm{m}$.` },
              { f: String.raw`V(O) = \frac{18}{6\cdot 10^{-2}} = 300\ \mathrm{V} \qquad\qquad V(M_1) = \frac{18}{0{,}1} = 180\ \mathrm{V}` },
              { f: String.raw`E(M_1) = \frac{18\times z_1}{(0{,}1)^3} = \frac{18\times 8\cdot 10^{-2}}{10^{-3}} = 1440\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Travail : la force électrostatique fournit $W = q'\,(V(M_1) - V(O))$ entre $M_1$ et $O$. L'opérateur, qui déplace la charge lentement (sans lui donner de vitesse), fournit l'opposé :` },
              { f: String.raw`W_{\text{op}} = q'\,\big(V(O) - V(M_1)\big) = 10^{-9}\times(300 - 180) = 1{,}2\cdot 10^{-7}\ \mathrm{J}` },
              { p: String.raw`Ce travail est positif : la charge $q'$ et l'anneau sont de même signe, ils se repoussent, et l'opérateur doit pousser pour rapprocher $q'$ du centre. Il fait monter la charge vers les potentiels élevés.` },
              { warn: String.raw`Dans $V$ la distance est à la puissance 1, dans $E$ elle est au cube avec un $z$ au numérateur. Ne mélange pas les deux formules, et mets tout en mètres avant de calculer.` },
            ],
            crit: String.raw`$V(O) = 300\ \mathrm{V}$ et $V(M_1) = 180\ \mathrm{V}$ (0,5) ; $E(M_1) = 1440\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $W_{\text{op}} = 1{,}2\cdot 10^{-7}\ \mathrm{J}$, positif (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Condensateur plan : champ, tension, capacité, énergie`,
        from: String.raw`au niveau du TD4 : exercice 2 (calcul de capacité du condensateur plan) et exercice 5 (application numérique et partie B)`,
        enonce: [
          { p: String.raw`Un condensateur plan est formé de deux disques métalliques de rayon $a$, parallèles, de même axe $(Oz)$, séparés par du vide. L'armature $A$, dans le plan $z = 0$, porte la charge $+Q$ ($Q \gt 0$) et se trouve au potentiel $V_A$. L'armature $B$, dans le plan $z = e$, porte la charge $-Q$ et se trouve au potentiel $V_B$. On note $U = V_A - V_B$ et $S$ l'aire d'une armature. Comme $e \ll a$, on néglige les effets de bord : les charges sont réparties uniformément sur les faces en regard, et chaque armature crée le même champ qu'un plan infini.` },
          { svg: figCondo, cap: String.raw`Coupe du condensateur par un plan contenant l'axe $(Oz)$.` },
          { p: String.raw`Rappel : un plan infini qui porte la densité surfacique uniforme $\sigma$ crée, de chaque côté, un champ uniforme de norme $\dfrac{|\sigma|}{2\varepsilon_0}$, perpendiculaire au plan. Ce champ s'éloigne du plan si $\sigma \gt 0$ et pointe vers le plan si $\sigma \lt 0$.` },
          { p: String.raw`Données : $a = 12\ \mathrm{cm}$, $e = 2\ \mathrm{mm}$. Attention : dans cet exercice, $e$ désigne la distance entre les armatures, pas la charge élémentaire.` },
        ],
        q: [
          { q: String.raw`Chaque armature est un conducteur en équilibre. Que vaut le champ électrique à l'intérieur du métal ? Où se trouvent les charges ? Que peut-on dire du potentiel dans une armature ? Exprime la densité surfacique de charge $\sigma$ de l'armature $A$ en fonction de $Q$ et $a$.`, pts: 0.5,
            corr: [
              { p: String.raw`Question de cours. Dans un conducteur en équilibre, les charges libres ne bougent plus, donc :` },
              { list: [
                String.raw`le champ est nul dans le métal : $\vec E = \vec 0$ ;`,
                String.raw`les charges se trouvent uniquement à la surface (ici, sur la face tournée vers l'autre armature) ;`,
                String.raw`le potentiel est le même en tout point du conducteur : $V_A$ partout dans $A$, $V_B$ partout dans $B$.`,
              ] },
              { p: String.raw`La charge $+Q$ est répartie uniformément sur un disque d'aire $S = \pi a^2$ :` },
              { f: String.raw`\sigma = \frac{Q}{S} = \frac{Q}{\pi a^2}` },
              { p: String.raw`L'armature $B$ porte la densité opposée, $-\sigma$.` },
            ],
            crit: String.raw`Les trois propriétés du conducteur en équilibre (0,25) ; $\sigma = \dfrac{Q}{\pi a^2}$ (0,25).` },
          { q: String.raw`En utilisant le rappel et le principe de superposition, détermine le champ $\vec E$ entre les armatures ($0 \lt z \lt e$), puis à l'extérieur du condensateur ($z \lt 0$ et $z \gt e$).`, pts: 1,
            corr: [
              { p: String.raw`Méthode : le champ total est la somme du champ de $A$ seule et du champ de $B$ seule. Les deux ont la même norme $\dfrac{\sigma}{2\varepsilon_0}$. Il reste à trouver leur sens dans chaque zone : le champ de $A$ (chargée $+$) s'éloigne de $A$, le champ de $B$ (chargée $-$) pointe vers $B$.` },
              { p: String.raw`Entre les armatures : le champ de $A$ est selon $+\vec u_z$ (il s'éloigne de $A$), le champ de $B$ aussi (il va vers $B$). Ils s'ajoutent :` },
              { f: String.raw`\vec E = \frac{\sigma}{2\varepsilon_0}\,\vec u_z + \frac{\sigma}{2\varepsilon_0}\,\vec u_z = \frac{\sigma}{\varepsilon_0}\,\vec u_z \qquad (0 \lt z \lt e)` },
              { p: String.raw`Pour $z \gt e$ : le champ de $A$ est selon $+\vec u_z$, celui de $B$ selon $-\vec u_z$ (il revient vers $B$). Pour $z \lt 0$ : le champ de $A$ est selon $-\vec u_z$, celui de $B$ selon $+\vec u_z$. Dans les deux cas ils se compensent :` },
              { f: String.raw`\vec E = \vec 0 \qquad (z \lt 0 \ \text{ou}\ z \gt e)` },
              { p: String.raw`Le champ est uniforme entre les armatures, dirigé de l'armature positive vers l'armature négative, et nul à l'extérieur. On retrouve le théorème de Coulomb : près d'un conducteur, $E = \dfrac{\sigma}{\varepsilon_0}$.` },
              { warn: String.raw`Ne t'arrête pas à $\dfrac{\sigma}{2\varepsilon_0}$ : c'est le champ d'un seul plan. Entre les armatures il y en a deux qui s'ajoutent.` },
            ],
            crit: String.raw`Sens des deux champs dans chaque zone (0,5) ; $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$ entre les armatures (0,25) ; champ nul à l'extérieur (0,25).` },
          { q: String.raw`Calcule la circulation de $\vec E$ le long de l'axe $(Oz)$, de l'armature $A$ à l'armature $B$. Déduis-en la tension $U = V_A - V_B$ en fonction de $Q$, $e$, $S$ et $\varepsilon_0$, puis établis l'expression de la capacité $C$ du condensateur.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : la tension s'obtient en faisant circuler le champ d'une armature à l'autre. C'est la relation du cours entre circulation et potentiel : $\displaystyle\int_A^B \vec E\cdot d\vec l = V_A - V_B$.` },
              { p: String.raw`Le long de l'axe, $d\vec l = dz\,\vec u_z$ et $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec u_z$ est constant :` },
              { f: String.raw`U = V_A - V_B = \int_0^e \frac{\sigma}{\varepsilon_0}\,dz = \frac{\sigma\,e}{\varepsilon_0} = \frac{Q\,e}{\varepsilon_0\,S}` },
              { p: String.raw`La capacité est définie par $Q = C\,U$ :` },
              { f: String.raw`C = \frac{Q}{U} = \frac{\varepsilon_0\,S}{e}` },
              { p: String.raw`Contrôle : la charge $Q$ a disparu, $C$ ne dépend que de la géométrie ($S$, $e$) et de $\varepsilon_0$. Et $U \gt 0$ : l'armature positive est au potentiel le plus élevé.` },
              { warn: String.raw`Si ta capacité dépend encore de $Q$ ou de $U$, il y a une erreur : une capacité ne dépend que de la géométrie.` },
            ],
            crit: String.raw`Relation entre circulation et différence de potentiel (0,25) ; $U = \dfrac{Qe}{\varepsilon_0 S}$ (0,5) ; $C = \dfrac{\varepsilon_0 S}{e}$ (0,25).` },
          { q: String.raw`Applications numériques. Calcule la capacité $C$. On charge le condensateur sous la tension $U = 300\ \mathrm{V}$ : calcule la charge $Q$, la norme $E$ du champ entre les armatures et l'énergie $W$ emmagasinée. Un isolant placé entre les armatures deviendrait conducteur si le champ dépasse $3\cdot 10^{6}\ \mathrm{V\cdot m^{-1}}$ : quelle tension maximale $U_{\max}$ ce condensateur peut-il supporter ?`, pts: 1,
            corr: [
              { p: String.raw`Aire : $S = \pi a^2 = \pi\times(0{,}12)^2 = 144\pi\cdot 10^{-4}\ \mathrm{m^2}$. Garde le $\pi$ : il se simplifie avec celui de $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}$.` },
              { f: String.raw`C = \frac{\varepsilon_0\,S}{e} = \frac{144\pi\cdot 10^{-4}}{36\pi\cdot 10^{9}\times 2\cdot 10^{-3}} = \frac{4\cdot 10^{-13}}{2\cdot 10^{-3}} = 2\cdot 10^{-10}\ \mathrm{F} = 200\ \mathrm{pF}` },
              { f: String.raw`Q = C\,U = 2\cdot 10^{-10}\times 300 = 6\cdot 10^{-8}\ \mathrm{C} = 60\ \mathrm{nC}` },
              { p: String.raw`Le champ est uniforme, donc $U = E\,e$ :` },
              { f: String.raw`E = \frac{U}{e} = \frac{300}{2\cdot 10^{-3}} = 1{,}5\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}` },
              { f: String.raw`W = \frac{1}{2}\,Q\,U = \frac{1}{2}\times 6\cdot 10^{-8}\times 300 = 9\cdot 10^{-6}\ \mathrm{J} = 9\ \mathrm{\mu J}` },
              { p: String.raw`Tension maximale : le champ $E = \dfrac{U}{e}$ ne doit pas dépasser $E_{\max} = 3\cdot 10^{6}\ \mathrm{V\cdot m^{-1}}$.` },
              { f: String.raw`U_{\max} = E_{\max}\times e = 3\cdot 10^{6}\times 2\cdot 10^{-3} = 6000\ \mathrm{V}` },
              { warn: String.raw`Conversions : $12\ \mathrm{cm} = 0{,}12\ \mathrm{m}$ et $2\ \mathrm{mm} = 2\cdot 10^{-3}\ \mathrm{m}$. Une capacité de condensateur plan dans le vide se compte en picofarads : si tu trouves des farads, cherche l'erreur de puissance de dix.` },
            ],
            crit: String.raw`$C = 200\ \mathrm{pF}$ (0,25) ; $Q = 60\ \mathrm{nC}$ et $E = 1{,}5\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$ (0,25) ; $W = 9\ \mathrm{\mu J}$ (0,25) ; $U_{\max} = 6000\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Le condensateur étant chargé sous $300\ \mathrm{V}$, on débranche le générateur : il est isolé. Un opérateur écarte alors les armatures jusqu'à la distance $2e$. Quelle grandeur reste constante ? Que deviennent le champ, la tension, la capacité et l'énergie (expressions puis valeurs) ? Quel travail l'opérateur a-t-il fourni ?`, pts: 1,
            corr: [
              { p: String.raw`Méthode : repère d'abord ce qui ne change pas. Le condensateur est isolé, les charges ne peuvent aller nulle part : c'est $Q$ qui reste constante ($Q = 60\ \mathrm{nC}$). Ensuite, reprends chaque formule avec $2e$ à la place de $e$.` },
              { list: [
                String.raw`Champ : $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0 S}$ ne dépend pas de l'écartement. Il reste égal à $1{,}5\cdot 10^{5}\ \mathrm{V\cdot m^{-1}}$.`,
                String.raw`Tension : $U' = E\times 2e = 2U = 600\ \mathrm{V}$.`,
                String.raw`Capacité : $C' = \dfrac{\varepsilon_0 S}{2e} = \dfrac{C}{2} = 100\ \mathrm{pF}$.`,
                String.raw`Énergie : $W' = \dfrac{1}{2}\,Q\,U' = 2W = 18\ \mathrm{\mu J}$.`,
              ] },
              { p: String.raw`L'énergie du condensateur a augmenté. Comme il est isolé, cette énergie ne peut venir que de l'opérateur :` },
              { f: String.raw`W_{\text{op}} = W' - W = 18 - 9 = 9\ \mathrm{\mu J}` },
              { p: String.raw`C'est cohérent : les armatures portent des charges opposées et s'attirent, il faut tirer pour les écarter, donc fournir un travail positif.` },
              { warn: String.raw`Ne garde pas $U = 300\ \mathrm{V}$ : la tension n'est constante que si le générateur reste branché. Isolé veut dire $Q$ constante.` },
            ],
            crit: String.raw`$Q$ constante (0,25) ; champ inchangé et $U' = 600\ \mathrm{V}$ (0,25) ; $C' = 100\ \mathrm{pF}$ et $W' = 18\ \mathrm{\mu J}$ (0,25) ; $W_{\text{op}} = 9\ \mathrm{\mu J}$ (0,25).` },
        ],
      },
      // ---------------------------------------------------------------------
      {
        t: String.raw`Tube conducteur parcouru par un courant : théorème d'Ampère, force de Laplace`,
        from: String.raw`au niveau du TD5 : exercice 6 (cylindre parcouru par un courant) et exercice 7 (zone du conducteur extérieur), puis force de Laplace du cours`,
        enonce: [
          { p: String.raw`Un tube conducteur d'axe $(Oz)$, assez long pour être considéré comme infini, a pour rayon intérieur $a$ et pour rayon extérieur $b$. Le métal occupe la zone $a \lt r \lt b$. Il est parcouru par un courant permanent d'intensité $I$, dans le sens de $+\vec e_z$, réparti uniformément dans la section du métal. La cavité ($r \lt a$) et l'extérieur ($r \gt b$) sont vides. On utilise les coordonnées cylindriques $(r, \theta, z)$ et la base $(\vec e_r, \vec e_\theta, \vec e_z)$.` },
          { svg: figTube, cap: String.raw`Coupe du tube par un plan perpendiculaire à son axe. L'axe $z$ et le courant pointent vers toi. Le fil fin ne sert que dans la dernière question.` },
          { p: String.raw`Données : $I = 20\ \mathrm{A}$, $a = 1\ \mathrm{cm}$, $b = 2\ \mathrm{cm}$.` },
        ],
        q: [
          { q: String.raw`Exprime la norme $j$ de la densité de courant dans le métal en fonction de $I$, $a$ et $b$. Quelle est son unité ?`, pts: 0.5,
            corr: [
              { p: String.raw`Méthode : quand le courant est réparti uniformément, $I = j\times S$, où $S$ est l'aire de la section traversée par le courant. Ici cette section est une couronne : le disque de rayon $b$ moins le disque de rayon $a$.` },
              { f: String.raw`S = \pi b^2 - \pi a^2 = \pi\,(b^2 - a^2) \qquad\Longrightarrow\qquad j = \frac{I}{\pi\,(b^2 - a^2)}` },
              { p: String.raw`$j$ est un courant par unité de surface : $\mathrm{A\cdot m^{-2}}$. Vectoriellement, $\vec j = j\,\vec e_z$ dans le métal et $\vec j = \vec 0$ ailleurs.` },
              { warn: String.raw`La section n'est pas $\pi b^2$ : il n'y a pas de courant dans la cavité.` },
            ],
            crit: String.raw`$j = \dfrac{I}{\pi(b^2 - a^2)}$ (0,25) ; unité $\mathrm{A\cdot m^{-2}}$ (0,25).` },
          { q: String.raw`Soit $M$ un point quelconque. Par les symétries puis les invariances de la distribution de courants, donne la direction du champ magnétique $\vec B(M)$ et la variable dont il dépend.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : même démarche que pour $\vec E$, avec une différence essentielle. $\vec B(M)$ est perpendiculaire à tout plan de symétrie des courants passant par $M$ (alors que $\vec E$ est contenu dans les plans de symétrie des charges).` },
              { p: String.raw`Symétries : le plan qui contient l'axe $(Oz)$ et le point $M$, c'est-à-dire le plan $(M, \vec e_r, \vec e_z)$, coupe le tube en deux moitiés identiques parcourues par les mêmes courants. C'est un plan de symétrie des courants. $\vec B(M)$ lui est perpendiculaire : il est porté par $\vec e_\theta$.` },
              { p: String.raw`Invariances : la distribution est inchangée par translation le long de $(Oz)$ (tube infini) et par rotation autour de $(Oz)$. Le champ ne dépend ni de $z$ ni de $\theta$.` },
              { f: String.raw`\vec B(M) = B(r)\,\vec e_\theta` },
              { p: String.raw`Les lignes de champ sont des cercles d'axe $(Oz)$.` },
              { warn: String.raw`L'erreur classique : appliquer à $\vec B$ la règle de $\vec E$ et conclure que le champ est dans le plan de symétrie. Pour $\vec B$, c'est perpendiculaire.` },
            ],
            crit: String.raw`Plan de symétrie $(M, \vec e_r, \vec e_z)$ et champ perpendiculaire, selon $\vec e_\theta$ (0,5) ; invariances et dépendance en $r$ seul (0,5).` },
          { q: String.raw`Énonce le théorème d'Ampère. Précise le contour que tu choisis et son orientation, puis exprime la circulation de $\vec B$ sur ce contour. Déduis-en $B(r)$ dans la cavité ($r \lt a$), puis à l'extérieur du tube ($r \gt b$). Quel résultat du cours reconnais-tu à l'extérieur ?`, pts: 1.5,
            corr: [
              { p: String.raw`Théorème d'Ampère : la circulation du champ magnétique le long d'un contour fermé orienté $\mathcal C$ est égale à $\mu_0$ fois le courant enlacé par ce contour (somme algébrique des courants qui traversent la surface délimitée par $\mathcal C$).` },
              { f: String.raw`\oint_{\mathcal C} \vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}` },
              { p: String.raw`Méthode pour choisir le contour : il doit être fermé, passer par $M$, et suivre une ligne de champ sur laquelle la norme de $\vec B$ est constante. Ici $\vec B = B(r)\,\vec e_\theta$ : on prend le cercle d'axe $(Oz)$ et de rayon $r$, orienté dans le sens de $+\vec e_\theta$. Avec cette orientation, un courant selon $+\vec e_z$ est compté positivement (règle de la main droite).` },
              { p: String.raw`Sur ce cercle, $d\vec l = r\,d\theta\,\vec e_\theta$ et $B(r)$ est constant :` },
              { f: String.raw`\oint_{\mathcal C} \vec B\cdot d\vec l = B(r)\times 2\pi r` },
              { p: String.raw`Pour $r \lt a$ : le cercle est dans la cavité, aucun courant ne le traverse. $I_{\text{enlacé}} = 0$, donc :` },
              { f: String.raw`B(r) = 0 \qquad (r \lt a)` },
              { p: String.raw`Pour $r \gt b$ : le cercle entoure tout le tube. $I_{\text{enlacé}} = I$, donc :` },
              { f: String.raw`B(r)\times 2\pi r = \mu_0\,I \quad\Longrightarrow\quad \vec B = \frac{\mu_0\,I}{2\pi r}\,\vec e_\theta \qquad (r \gt b)` },
              { p: String.raw`À l'extérieur, on reconnaît le champ d'un fil infini placé sur l'axe et parcouru par le même courant $I$.` },
              { warn: String.raw`La circulation vaut $B\times 2\pi r$ (périmètre du cercle), pas $B\times\pi r^2$. La surface n'intervient que pour compter le courant enlacé.` },
            ],
            crit: String.raw`Énoncé (0,25) ; cercle de rayon $r$ orienté et circulation $B\,2\pi r$ (0,5) ; $B = 0$ dans la cavité (0,25) ; $B = \dfrac{\mu_0 I}{2\pi r}$ à l'extérieur (0,25) ; fil infini reconnu (0,25).` },
          { q: String.raw`Dans le métal ($a \lt r \lt b$), exprime le courant enlacé par le contour, puis montre que $B(r) = \dfrac{\mu_0\,I}{2\pi r}\times\dfrac{r^2 - a^2}{b^2 - a^2}$. Vérifie que cette expression se raccorde aux deux précédentes en $r = a$ et en $r = b$.`, pts: 1,
            corr: [
              { p: String.raw`Méthode : la circulation ne change pas, $B(r)\times 2\pi r$. Seul le courant enlacé change. Le cercle de rayon $r$ n'enlace que le courant qui traverse la couronne de métal comprise entre $a$ et $r$, d'aire $\pi\,(r^2 - a^2)$.` },
              { f: String.raw`I_{\text{enlacé}} = j\times\pi\,(r^2 - a^2) = \frac{I}{\pi\,(b^2 - a^2)}\times\pi\,(r^2 - a^2) = I\,\frac{r^2 - a^2}{b^2 - a^2}` },
              { f: String.raw`B(r)\times 2\pi r = \mu_0\,I\,\frac{r^2 - a^2}{b^2 - a^2} \quad\Longrightarrow\quad B(r) = \frac{\mu_0\,I}{2\pi r}\times\frac{r^2 - a^2}{b^2 - a^2}` },
              { p: String.raw`Vérification. En $r = a$ : le numérateur $r^2 - a^2$ s'annule, $B(a) = 0$, comme dans la cavité. En $r = b$ : la fraction vaut $1$, $B(b) = \dfrac{\mu_0 I}{2\pi b}$, comme l'expression extérieure. Le champ est continu partout (courant réparti en volume).` },
              { warn: String.raw`Le courant enlacé n'est ni $I$ (le contour n'entoure pas tout le métal) ni $j\,\pi r^2$ (la cavité ne porte aucun courant).` },
            ],
            crit: String.raw`Courant enlacé $I\,\dfrac{r^2 - a^2}{b^2 - a^2}$ (0,5) ; expression de $B(r)$ (0,25) ; raccords en $a$ et en $b$ (0,25).` },
          { q: String.raw`Applications numériques. Calcule $B$ à la surface extérieure du tube ($r = b$). On place ensuite un fil fin rectiligne, parallèle à l'axe, à la distance $d = 8\ \mathrm{cm}$ de l'axe. Il est parcouru par un courant $I' = 4\ \mathrm{A}$ dans le sens de $+\vec e_z$. Calcule le champ $B(d)$ créé par le tube au niveau du fil, puis la force de Laplace exercée par le tube sur une longueur $\ell = 50\ \mathrm{cm}$ de ce fil (direction, sens, norme). Le fil est-il attiré ou repoussé par le tube ?`, pts: 1,
            corr: [
              { p: String.raw`À l'extérieur et en $r = b$, $B = \dfrac{\mu_0 I}{2\pi r}$ avec $\dfrac{\mu_0}{2\pi} = 2\cdot 10^{-7}$ SI, donc $\dfrac{\mu_0 I}{2\pi} = 2\cdot 10^{-7}\times 20 = 4\cdot 10^{-6}\ \mathrm{T\cdot m}$.` },
              { f: String.raw`B(b) = \frac{4\cdot 10^{-6}}{2\cdot 10^{-2}} = 2\cdot 10^{-4}\ \mathrm{T} \qquad\qquad B(d) = \frac{4\cdot 10^{-6}}{8\cdot 10^{-2}} = 5\cdot 10^{-5}\ \mathrm{T}` },
              { p: String.raw`Méthode pour la force : $\vec F = I'\,\vec\ell\wedge\vec B$, où $\vec\ell$ est orienté dans le sens du courant $I'$ et $\vec B$ est le champ créé par le tube à l'endroit du fil. Ici $\vec\ell = \ell\,\vec e_z$ et $\vec B = B(d)\,\vec e_\theta$, uniforme le long du fil. Dans la base directe $(\vec e_r, \vec e_\theta, \vec e_z)$, $\vec e_z\wedge\vec e_\theta = -\vec e_r$ :` },
              { f: String.raw`\vec F = I'\,\ell\,B(d)\,\vec e_z\wedge\vec e_\theta = -I'\,\ell\,B(d)\,\vec e_r` },
              { f: String.raw`F = I'\,\ell\,B(d) = 4\times 0{,}5\times 5\cdot 10^{-5} = 1\cdot 10^{-4}\ \mathrm{N}` },
              { p: String.raw`La force est selon $-\vec e_r$ : elle est dirigée vers l'axe du tube. Le fil est attiré. C'est le résultat du cours : deux courants parallèles de même sens s'attirent.` },
              { warn: String.raw`Le champ à utiliser est celui du tube à l'endroit du fil, $B(d)$, pas $B(b)$. Et l'ordre du produit vectoriel compte : $\vec e_z\wedge\vec e_\theta = -\vec e_r$, alors que $\vec e_\theta\wedge\vec e_z = +\vec e_r$.` },
            ],
            crit: String.raw`$B(b) = 2\cdot 10^{-4}\ \mathrm{T}$ (0,25) ; $B(d) = 5\cdot 10^{-5}\ \mathrm{T}$ (0,25) ; force selon $-\vec e_r$, attraction (0,25) ; $F = 10^{-4}\ \mathrm{N}$ (0,25).` },
        ],
      },
    ],
  },
};
})();
// </partiel4>
// <partiel5>
const part7 = (() => {
// Cinquième partiel blanc d'électromagnétisme : 2 h sur tout le semestre, à la difficulté du partiel blanc 2,
// sur d'autres géométries (coquille sphérique, tube et solénoïde court, condensateur à trois armatures, bobine épaisse).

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
const circ = (cx, cy, r, c = C, dash = '') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const ell = (cx, cy, rx, ry, c = C, dash = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const rect = (x, y, w, h, c = C, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];

// Exercice 1 : coquille sphérique en coupe par un plan passant par O.
const figCoquille = (() => {
  const cx = 165, cy = 150, r1 = 58, r2 = 122, rm = 92;
  let s = circ(cx, cy, r1, ACC) + circ(cx, cy, r2, ACC) + circ(cx, cy, rm, SUN, '5 4');
  s += dot(cx, cy) + tx(cx + 7, cy + 17, it('O'), 'start');
  const [ax, ay] = pol(cx, cy, r1, 205), [bx, by] = pol(cx, cy, r2, 270);
  s += ln(cx, cy, ax, ay) + tx(cx - 36, cy + 30, `${it('R')}${sb('1')}`, 'middle');
  s += ln(cx, cy, bx, by) + tx(cx + 9, cy + 100, `${it('R')}${sb('2')}`);
  const [mx, my] = pol(cx, cy, rm, 35), [ux, uy] = pol(cx, cy, rm + 46, 35);
  s += ln(cx, cy, mx, my, SUN) + dot(mx, my, SUN) + tx(mx + 11, my + 19, it('M'), 'start', SUN) + tx(cx + 26, cy - 30, it('r'), 'middle', SUN);
  s += arr(mx, my, ux, uy, SUN) + tx(ux + 6, uy + 2, `${it('u')}${sb('r')}`, 'start', SUN);
  s += tx(330, 52, `coquille : ${it('R')}${sb('1')} ≤ ${it('r')} ≤ ${it('R')}${sb('2')}`, 'start', ACC);
  s += tx(330, 88, 'partie A : isolant, charge', 'start', ACC) + tx(330, 106, 'volumique ρ uniforme', 'start', ACC);
  s += tx(330, 142, 'partie B : métal en équilibre,', 'start', ACC) + tx(330, 160, `charge totale ${it('Q')}`, 'start', ACC);
  s += tx(330, 196, `cavité (${it('r')} inférieur à ${it('R')}${sb('1')}) et extérieur : vide`);
  s += tx(330, 232, `sphère de centre ${it('O')} et de rayon ${it('r')}`, 'start', SUN) + tx(330, 250, `passant par ${it('M')}`, 'start', SUN);
  return svg(600, 290, s);
})();

// Exercice 2 : tube de longueur finie vu en perspective, tranche à la profondeur s.
const figTube = (() => {
  const cx = 170, yt = 82, yb = 242, rx = 90, ry = 24, ys = 156;
  let s = ell(cx, yt, rx, ry, ACC) + ell(cx, yb, rx, ry, ACC) + ln(cx - rx, yt, cx - rx, yb, ACC) + ln(cx + rx, yt, cx + rx, yb, ACC);
  s += ell(cx, ys - 6, rx, ry, SUN, '5 4') + ell(cx, ys + 6, rx, ry, SUN, '5 4');
  s += ln(cx, yt, cx, 285, C, '3 5') + arr(cx, yt, cx, 20) + tx(cx + 9, 28, it('z'));
  s += dot(cx, yt) + tx(cx - 8, yt - 6, it('O'), 'end');
  s += ln(cx, yt, cx + rx, yt) + tx(cx + 48, yt - 6, it('R'), 'middle');
  const px = cx + rx * Math.cos(1.0), py = ys + ry * Math.sin(1.0);
  s += dot(px, py, SUN) + tx(px + 6, py + 16, it('P'), 'start', SUN) + ln(px, py, cx, yt, SUN, '4 4');
  s += ln(cx + rx, yt, 300, yt, C, '2 4') + ln(cx + rx, ys, 300, ys, C, '2 4') + ln(cx + rx, yb, 335, yb, C, '2 4') + ln(300, yt, 335, yt, C, '2 4');
  s += darr(292, yt, 292, ys, SUN) + tx(286, 124, it('s'), 'end', SUN);
  s += darr(327, yt, 327, yb) + tx(335, 168, it('L'));
  s += `<path d="M130 263.5 A90 24 0 0 0 210 263.5" stroke="${SUN}" fill="none" stroke-width="1.6"/>` + head(212, 263, -0.28, SUN) + tx(cx + 48, 284, `${it('I')} (partie B)`, 'start', SUN);
  s += tx(375, 70, 'partie A : surface latérale', 'start', ACC) + tx(375, 88, 'chargée, densité σ uniforme', 'start', ACC);
  s += tx(375, 124, 'tranche comprise entre les', 'start', SUN) + tx(375, 142, `profondeurs ${it('s')} et ${it('s')} + d${it('s')}`, 'start', SUN) + tx(375, 160, `(cote ${it('z')} = −${it('s')})`, 'start', SUN);
  s += tx(375, 196, `partie B : ${it('n')} spires par mètre,`, 'start', SUN) + tx(375, 214, `courant ${it('I')} dans le sens de +${it('u')}${sb('θ')}`, 'start', SUN);
  s += tx(375, 250, `Le tube occupe −${it('L')} ≤ ${it('z')} ≤ 0.`);
  return svg(620, 300, s);
})();

// Exercice 3 : condensateur à trois armatures en coupe.
const figTrois = (() => {
  const xa = 150, xb = 430, yA = 236, yP = 191, yB = 56;
  let s = ln(xa, yA, xb, yA, ACC) + ln(xa, yB, xb, yB, ACC) + ln(xa, yP, xb, yP, SUN);
  s += ln(xa, yA, 112, yA) + ln(112, yA, 112, yB) + ln(112, yB, xa, yB);
  s += ln(112, yA, 112, 258) + ln(100, 258, 124, 258) + ln(104, 263, 120, 263) + ln(108, 268, 116, 268);
  s += arr(50, 280, 50, 24) + tx(42, 32, it('z'), 'end') + ln(45, yA, 55, yA) + tx(40, yA + 5, '0', 'end') + ln(45, yP, 55, yP) + tx(40, yP + 5, `${it('d')}${sb('1')}`, 'end') + ln(45, yB, 55, yB) + tx(60, yB - 6, `${it('d')}${sb('1')} + ${it('d')}${sb('2')}`);
  s += tx(290, yB - 10, `armature ${it('B')}, à la Terre : charge −${it('Q')}${sb('2')}`, 'middle', ACC);
  s += tx(290, yA + 19, `armature ${it('A')}, à la Terre : charge −${it('Q')}${sb('1')}`, 'middle', ACC);
  s += tx(320, yP - 9, `armature ${it('P')}, potentiel ${it('V')}${sb('P')}`, 'middle', SUN);
  s += tx(170, yP - 9, `+${it('Q')}${sb('2')}`, 'start', SUN) + tx(170, yP + 19, `+${it('Q')}${sb('1')}`, 'start', SUN);
  s += tx(290, 128, 'intervalle 2 (vide)', 'middle') + tx(250, yP + 28, 'intervalle 1', 'middle');
  s += dot(345, yP + 7, C, 3.2) + arr(345, yP + 7, 345, yA - 5) + tx(354, yP + 28, 'proton (question 5)');
  s += ln(xb, yA, 500, yA, C, '2 4') + ln(xb, yP, 500, yP, C, '2 4') + ln(xb, yB, 500, yB, C, '2 4');
  s += darr(492, yP, 492, yA) + tx(500, yP + 27, `${it('d')}${sb('1')}`);
  s += darr(492, yB, 492, yP) + tx(500, 128, `${it('d')}${sb('2')}`);
  s += arr(550, 262, 600, 262) + tx(604, 266, it('x')) + arr(550, 262, 550, 212) + tx(546, 206, it('z'), 'end') + cIn(550, 262) + tx(540, 284, it('y'), 'end');
  return svg(630, 295, s);
})();

// Exercice 4 : bobine épaisse, vue de dessus et coupe par un plan contenant l'axe.
const figBobine = (() => {
  const cx = 125, cy = 140, r1 = 45, r2 = 95;
  let s = circ(cx, cy, r1, ACC) + circ(cx, cy, r2, ACC);
  for (const a of [60, 180, 300]) {
    const [hx, hy] = pol(cx, cy, 70, a), t = a * Math.PI / 180;
    const [qx, qy] = pol(cx, cy, 70, a - 22);
    s += `<path d="M${n1(qx)} ${n1(qy)} A70 70 0 0 0 ${n1(hx)} ${n1(hy)}" stroke="${ACC}" fill="none" stroke-width="1.6"/>` + head(hx, hy, Math.atan2(-Math.cos(t), -Math.sin(t)), ACC);
  }
  s += cOut(cx, cy) + tx(cx - 11, cy + 5, it('z'), 'end');
  const [ax, ay] = pol(cx, cy, r1, 20), [bx, by] = pol(cx, cy, r2, -35);
  s += ln(cx + 7, cy - 2.5, ax, ay) + tx(cx + 16, cy - 20, `${it('R')}${sb('1')}`, 'middle');
  s += ln(cx + 6, cy + 4, bx, by) + tx(cx + 60, cy + 30, `${it('R')}${sb('2')}`, 'middle');
  s += tx(cx + 2, cy - 74, it('j'), 'middle', ACC);
  s += tx(cx, 262, 'vue de dessus : le courant', 'middle') + tx(cx, 280, `tourne dans le sens de +${it('e')}${sb('θ')}`, 'middle');
  // coupe
  const zx = 420, q1 = 44, q2 = 104, yt = 62, yb = 222;
  s += ln(zx, 240, zx, yt - 12, C, '3 5') + arr(zx, yt - 12, zx, 22) + tx(zx + 8, 30, it('z'));
  s += rect(zx + q1, yt, q2 - q1, yb - yt, ACC) + rect(zx - q2, yt, q2 - q1, yb - yt, ACC);
  for (const y of [86, 142, 198]) for (const dx of [60, 88]) { s += cIn(zx + dx, y, ACC, 6) + cOut(zx - dx, y, ACC, 6); }
  const xr = zx + 28, xe = zx + 148, y1 = 170, y2 = 114;
  s += rect(xr, y2, xe - xr, y1 - y2, SUN, '6 4') + head(xr, 138, -Math.PI / 2, SUN) + head(zx + 132, y2, 0, SUN) + head(xe, 146, Math.PI / 2, SUN) + head(zx + 120, y1, Math.PI, SUN);
  s += darr(zx, y1 + 26, xr, y1 + 26, SUN) + tx(zx - 6, y1 + 30, it('r'), 'end', SUN) + ln(xr, y1, xr, y1 + 30, SUN, '2 3');
  s += tx(xr + 5, y1 + 14, it('A'), 'start', SUN) + tx(xr - 5, y2 - 5, it('B'), 'end', SUN) + tx(xe + 5, y2 - 5, it('C'), 'start', SUN) + tx(xe + 5, y1 + 14, it('D'), 'start', SUN);
  s += darr(xe + 26, y2, xe + 26, y1, SUN) + tx(xe + 34, 147, 'ℓ', 'start', SUN);
  s += darr(zx, 246, zx + q1, 246) + tx(zx + q1 + 6, 250, `${it('R')}${sb('1')}`);
  s += darr(zx, 268, zx + q2, 268) + tx(zx + q2 + 6, 272, `${it('R')}${sb('2')}`);
  s += tx(zx - q2, 250, 'bobinage', 'start', ACC);
  s += tx(zx + 20, 298, 'coupe par un plan contenant l\'axe', 'middle');
  return svg(640, 308, s);
})();

return {
  'em-partiel5': {
    chapter: 'em',
    td: 'Partiel blanc 5',
    duree: 120,
    title: String.raw`Cinquième partiel blanc : coquille sphérique, tube et solénoïde court, trois armatures, bobine épaisse`,
    intro: String.raw`Ce cinquième sujet a la difficulté du partiel blanc 2 et se fait en conditions réelles, en dernier, pour te tester : 2 h, sans calculatrice, sans document. Les géométries sont nouvelles, les méthodes sont celles du semestre : symétries et invariances, théorème de Gauss, potentiel et énergie, conducteurs et condensateurs, puis Biot et Savart, théorème d'Ampère, force de Lorentz et force de Laplace. Les quatre exercices sont indépendants. Constantes pour tout le sujet : $\varepsilon_0 = \dfrac{1}{36\pi\cdot 10^{9}}\ \mathrm{F\cdot m^{-1}}$, donc $\dfrac{1}{4\pi\varepsilon_0} = 9\cdot 10^{9}$ SI ; $\mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\cdot m\cdot A^{-1}}$ ; $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$ ; $\pi \approx 3{,}14$ ; $\pi^2 \approx 9{,}87$ ; $\ln 3 \approx 1{,}10$. Les vecteurs unitaires sont notés $\vec u$ dans les exercices 1 à 3 et $\vec e$ dans l'exercice 4, comme dans tes cours. Toutes les bases utilisées sont directes.`,
    calc: false,
    exos: [
      {
        t: String.raw`Coquille sphérique : chargée en volume, puis métallique`,
        from: String.raw`dans l'esprit du TD2 bis (exercice 1, sphères chargées), du TD3 (exercice 4, champ et potentiel d'une sphère) et du cours sur les conducteurs (capacité d'un conducteur sphérique), sur une même géométrie`,
        enonce: [
          { p: String.raw`Une coquille sphérique de centre $O$ occupe la région $R_1 \le r \le R_2$. La cavité ($r \lt R_1$) et l'extérieur ($r \gt R_2$) sont vides. On utilise les coordonnées sphériques $(r, \theta, \varphi)$ de centre $O$, la base $(\vec u_r, \vec u_\theta, \vec u_\varphi)$, et on prend $V = 0$ à l'infini.` },
          { svg: figCoquille, cap: String.raw`Coupe de la coquille par un plan passant par $O$.` },
          { p: String.raw`Partie A, coquille isolante (questions 1 à 4). La coquille porte une charge volumique uniforme $\rho \gt 0$.` },
          { p: String.raw`Partie B, coquille métallique (questions 5 et 6). La coquille est maintenant un conducteur en équilibre électrostatique. Elle porte la même charge totale $Q$ que dans la partie A.` },
          { p: String.raw`Données : $R_1 = 1\ \mathrm{cm}$, $R_2 = 2\ \mathrm{cm}$, $\rho = 10^{-5}\ \mathrm{C\cdot m^{-3}}$.` },
        ],
        q: [
          { q: String.raw`Partie A. Exprime la charge totale $Q$ de la coquille en fonction de $\rho$, $R_1$ et $R_2$, puis calcule-la. Par les symétries et les invariances de la distribution de charges, donne la direction de $\vec E(M)$ et la variable dont dépend sa norme.`, pts: 1,
            corr: [
              { p: String.raw`La densité est uniforme : la charge est le produit de $\rho$ par le volume de la coquille, différence entre deux boules.` },
              { f: String.raw`Q = \rho\,\frac{4}{3}\pi\,\big(R_2^3 - R_1^3\big)`, n: String.raw`Même résultat avec $Q = \int_{R_1}^{R_2}\rho\,4\pi r^2\,dr$.` },
              { p: String.raw`Avec $R_2^3 - R_1^3 = (8 - 1)\cdot 10^{-6} = 7\cdot 10^{-6}\ \mathrm{m^3}$ :` },
              { f: String.raw`Q = 10^{-5}\times\frac{4\pi}{3}\times 7\cdot 10^{-6} = \frac{28\pi}{3}\cdot 10^{-11} \approx 2{,}9\cdot 10^{-10}\ \mathrm{C}` },
              { p: String.raw`Symétries : tout plan contenant la droite $(OM)$ est un plan de symétrie des charges. $\vec E(M)$ appartient à tous ces plans, donc à leur intersection : il est porté par $\vec u_r$.` },
              { p: String.raw`Invariances : la distribution est invariante par toute rotation autour de $O$. La norme ne dépend ni de $\theta$ ni de $\varphi$.` },
              { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
              { warn: String.raw`Le volume de la coquille n'est pas $\frac43\pi (R_2 - R_1)^3$ : on soustrait les volumes, pas les rayons.` },
            ],
            crit: String.raw`$Q = \rho\,\frac43\pi(R_2^3 - R_1^3)$ (0,25) ; $Q \approx 2{,}9\cdot 10^{-10}\ \mathrm{C}$ (0,25) ; plans de symétrie, champ radial (0,25) ; invariances, $E(r)$ (0,25).` },
          { q: String.raw`Avec le théorème de Gauss, détermine $E(r)$ dans les trois zones : dans la cavité ($r \lt R_1$), dans la coquille ($R_1 \lt r \lt R_2$), à l'extérieur ($r \gt R_2$). Précise la surface de Gauss. Le champ est-il continu en $r = R_1$ et en $r = R_2$ ? Calcule $E(R_2)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Surface de Gauss : la sphère de centre $O$ et de rayon $r$ passant par $M$. Sur cette sphère, $\vec E$ est parallèle à $d\vec S = dS\,\vec u_r$ et sa norme est la même partout.` },
              { f: String.raw`\oiint \vec E\cdot d\vec S = E(r)\times 4\pi r^2 = \frac{Q_{\text{int}}}{\varepsilon_0}` },
              { p: String.raw`Cavité ($r \lt R_1$) : la sphère de Gauss ne contient aucune charge, $Q_{\text{int}} = 0$.` },
              { f: String.raw`E(r) = 0 \quad (r \lt R_1)` },
              { p: String.raw`Coquille ($R_1 \lt r \lt R_2$) : la sphère contient seulement la charge située entre $R_1$ et $r$, soit $Q_{\text{int}} = \rho\,\frac43\pi\,(r^3 - R_1^3)$.` },
              { f: String.raw`E(r)\times 4\pi r^2 = \frac{\rho\,4\pi\,(r^3 - R_1^3)}{3\,\varepsilon_0} \quad\Longrightarrow\quad E(r) = \frac{\rho\,(r^3 - R_1^3)}{3\,\varepsilon_0\,r^2} \quad (R_1 \lt r \lt R_2)` },
              { p: String.raw`Extérieur ($r \gt R_2$) : la sphère contient toute la charge, $Q_{\text{int}} = Q$.` },
              { f: String.raw`E(r) = \frac{Q}{4\pi\varepsilon_0\,r^2} = \frac{\rho\,(R_2^3 - R_1^3)}{3\,\varepsilon_0\,r^2} \quad (r \gt R_2)`, n: String.raw`Vue de l'extérieur, la coquille se comporte comme une charge ponctuelle $Q$ placée en $O$.` },
              { p: String.raw`En $r = R_1$ l'expression de la coquille donne $0$, comme dans la cavité. En $r = R_2$ elle donne la même valeur que l'expression extérieure. Le champ est continu partout : la charge est volumique, il n'y a pas de charge surfacique.` },
              { p: String.raw`Application numérique, avec $R_2 = 2R_1$ : $R_2^3 - R_1^3 = 7R_1^3$ et $R_2^2 = 4R_1^2$.` },
              { f: String.raw`E(R_2) = \frac{7\,\rho\,R_1}{12\,\varepsilon_0} = \frac{7\times 10^{-5}\times 10^{-2}\times 36\pi\cdot 10^{9}}{12} = 2100\,\pi \approx 6{,}6\cdot 10^{3}\ \mathrm{V\cdot m^{-1}}` },
              { warn: String.raw`Dans la coquille, la charge intérieure n'est pas $\rho\,\frac43\pi r^3$ : la cavité est vide, il faut retirer $\rho\,\frac43\pi R_1^3$. Et un champ nul dans la cavité ne vient pas d'un écran : il vient de $Q_{\text{int}} = 0$ et de la symétrie sphérique.` },
            ],
            crit: String.raw`Sphère de Gauss et flux $E\,4\pi r^2$ (0,25) ; champ nul dans la cavité (0,25) ; champ dans la coquille avec $r^3 - R_1^3$ (0,5) ; champ extérieur (0,25) ; continuité et $E(R_2) = 2100\pi \approx 6{,}6\ \mathrm{kV\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`Détermine le potentiel $V(r)$ pour $r \ge R_2$, puis pour $R_1 \le r \le R_2$. Que peut-on dire du potentiel dans la cavité ? Montre qu'il y vaut $V_c = \dfrac{\rho\,(R_2^2 - R_1^2)}{2\,\varepsilon_0}$. Calcule $V(R_2)$ et $V_c$.`, pts: 1.5,
            corr: [
              { p: String.raw`Le champ est radial et ne dépend que de $r$ : $\vec E = -\overrightarrow{\text{grad}}\,V$ se réduit à $E(r) = -\dfrac{dV}{dr}$.` },
              { p: String.raw`À l'extérieur, avec $V = 0$ à l'infini :` },
              { f: String.raw`V(r) = \frac{Q}{4\pi\varepsilon_0\,r} = \frac{\rho\,(R_2^3 - R_1^3)}{3\,\varepsilon_0\,r} \quad (r \ge R_2)` },
              { p: String.raw`Dans la coquille, on part de $r = R_2$ où le potentiel est continu : $V(r) = V(R_2) + \displaystyle\int_r^{R_2} E(r')\,dr'$.` },
              { f: String.raw`\int_r^{R_2}\frac{\rho}{3\varepsilon_0}\left(r' - \frac{R_1^3}{r'^2}\right)dr' = \frac{\rho}{3\varepsilon_0}\left[\frac{r'^2}{2} + \frac{R_1^3}{r'}\right]_r^{R_2} = \frac{\rho}{3\varepsilon_0}\left(\frac{R_2^2}{2} + \frac{R_1^3}{R_2} - \frac{r^2}{2} - \frac{R_1^3}{r}\right)` },
              { p: String.raw`On ajoute $V(R_2) = \dfrac{\rho}{3\varepsilon_0}\left(R_2^2 - \dfrac{R_1^3}{R_2}\right)$. Les termes en $\dfrac{R_1^3}{R_2}$ se simplifient :` },
              { f: String.raw`V(r) = \frac{\rho}{3\,\varepsilon_0}\left(\frac{3R_2^2}{2} - \frac{r^2}{2} - \frac{R_1^3}{r}\right) \quad (R_1 \le r \le R_2)` },
              { p: String.raw`Dans la cavité le champ est nul, donc $\dfrac{dV}{dr} = 0$ : le potentiel y est uniforme. Par continuité il vaut $V(R_1)$ :` },
              { f: String.raw`V_c = V(R_1) = \frac{\rho}{3\varepsilon_0}\left(\frac{3R_2^2}{2} - \frac{R_1^2}{2} - R_1^2\right) = \frac{\rho}{3\varepsilon_0}\times\frac32\big(R_2^2 - R_1^2\big) = \frac{\rho\,(R_2^2 - R_1^2)}{2\,\varepsilon_0}` },
              { f: String.raw`V(R_2) = \frac{7\,\rho\,R_1^2}{6\,\varepsilon_0} = \frac{7\times 10^{-5}\times 10^{-4}\times 36\pi\cdot 10^{9}}{6} = 42\,\pi \approx 132\ \mathrm{V}`, n: String.raw`Avec $R_2 = 2R_1$ : $\frac{R_2^3 - R_1^3}{3R_2} = \frac{7R_1^2}{6}$.` },
              { f: String.raw`V_c = \frac{3\,\rho\,R_1^2}{2\,\varepsilon_0} = \frac{3\times 10^{-5}\times 10^{-4}\times 36\pi\cdot 10^{9}}{2} = 54\,\pi \approx 170\ \mathrm{V}` },
              { p: String.raw`Contrôle : si $R_1 = 0$ on retrouve le potentiel au centre d'une boule uniformément chargée, $\dfrac{\rho R_2^2}{2\varepsilon_0}$.` },
              { warn: String.raw`Dans la cavité le champ est nul mais le potentiel ne l'est pas : il est constant, et c'est même là qu'il est le plus élevé. Champ nul veut dire potentiel uniforme, pas potentiel nul.` },
            ],
            crit: String.raw`$V$ extérieur (0,25) ; intégration dans la coquille avec continuité en $R_2$ (0,5) ; potentiel uniforme dans la cavité et $V_c$ établi (0,5) ; $V(R_2) = 42\pi \approx 132\ \mathrm{V}$ et $V_c = 54\pi \approx 170\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Un proton (charge $+e$) est posé sans vitesse au centre $O$ : que fait-il ? On le lâche maintenant sans vitesse à la surface extérieure de la coquille ($r = R_2$) : dans quel sens part-il, et avec quelle énergie cinétique, en électronvolts, arrive-t-il très loin de la coquille ?`, pts: 0.5,
            corr: [
              { p: String.raw`En $O$, comme partout dans la cavité, le champ est nul : la force $\vec f = e\,\vec E$ est nulle. Le proton, sans vitesse, reste immobile. Le potentiel élevé de la cavité ne crée aucune force : seule sa variation compte.` },
              { p: String.raw`En $r = R_2$ le champ est dirigé selon $+\vec u_r$ ($\rho \gt 0$) : le proton est repoussé, il s'éloigne de la coquille. L'énergie mécanique $E_c + e\,V$ se conserve, avec $E_c = 0$ au départ et $V = 0$ à l'infini :` },
              { f: String.raw`E_c(\infty) = e\,\big(V(R_2) - 0\big) = 42\,\pi\ \mathrm{eV} \approx 132\ \mathrm{eV}` },
              { p: String.raw`Soit environ $132\times 1{,}6\cdot 10^{-19} \approx 2{,}1\cdot 10^{-17}\ \mathrm{J}$.` },
            ],
            crit: String.raw`Proton immobile en $O$ car $\vec E = \vec 0$ (0,25) ; il s'éloigne et $E_c = e\,V(R_2) = 42\pi \approx 132\ \mathrm{eV}$ (0,25).` },
          { q: String.raw`Partie B. La coquille est maintenant métallique, en équilibre, de charge totale $Q$. Que vaut le champ dans le métal ? Justifie avec le théorème de Gauss que la face intérieure ($r = R_1$) ne porte aucune charge. Où se trouve donc la charge $Q$ ? Donne $E(r)$ dans les trois zones, puis la densité surfacique $\sigma$ de la face extérieure, et vérifie le théorème de Coulomb en $r = R_2$.`, pts: 1,
            corr: [
              { p: String.raw`Dans un conducteur en équilibre, le champ est nul en tout point du métal et la charge ne peut se trouver qu'en surface : sur la face intérieure $r = R_1$ ou sur la face extérieure $r = R_2$.` },
              { p: String.raw`Prends comme surface de Gauss une sphère de centre $O$ et de rayon $r$ compris entre $R_1$ et $R_2$ : elle est tout entière dans le métal, où $\vec E = \vec 0$. Le flux est nul, donc $Q_{\text{int}} = 0$. Or cette sphère contient la cavité, qui est vide, et la face intérieure : la face intérieure ne porte aucune charge.` },
              { p: String.raw`Toute la charge $Q$ est donc sur la face extérieure, uniformément répartie par symétrie sphérique.` },
              { p: String.raw`Champ : dans la cavité, une sphère de Gauss de rayon $r \lt R_1$ ne contient aucune charge et la symétrie est sphérique, donc $E = 0$. Dans le métal, $E = 0$. À l'extérieur, la sphère de Gauss contient $Q$.` },
              { f: String.raw`E(r) = 0 \ \ (r \lt R_2) \qquad\qquad E(r) = \frac{Q}{4\pi\varepsilon_0\,r^2} \ \ (r \gt R_2)` },
              { f: String.raw`\sigma = \frac{Q}{4\pi R_2^2} \qquad\text{et}\qquad E(R_2^+) = \frac{Q}{4\pi\varepsilon_0\,R_2^2} = \frac{\sigma}{\varepsilon_0}`, n: String.raw`C'est le théorème de Coulomb : $\vec E = \frac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$ au voisinage du conducteur, avec ici $\vec n_{\text{ext}} = \vec u_r$.` },
              { p: String.raw`À l'extérieur, rien n'a changé par rapport à la partie A. La différence est dans la coquille : le champ y était non nul, il y est maintenant nul, et il saute de $0$ à $\frac{\sigma}{\varepsilon_0}$ à la traversée de la face extérieure.` },
              { warn: String.raw`Ne répartis pas la charge sur les deux faces. Une cavité vide dans un conducteur en équilibre a une paroi non chargée : c'est le début de l'effet cage de Faraday.` },
            ],
            crit: String.raw`Champ nul dans le métal, charge en surface (0,25) ; face intérieure non chargée, justifiée par une sphère de Gauss dans le métal (0,25) ; champ nul pour $r \lt R_2$ et en $\frac{Q}{4\pi\varepsilon_0 r^2}$ dehors (0,25) ; $\sigma = \frac{Q}{4\pi R_2^2}$ et $E(R_2^+) = \frac{\sigma}{\varepsilon_0}$ (0,25).` },
          { q: String.raw`Exprime le potentiel $V_0$ du conducteur, puis sa capacité $C$. Calcule-les. Que vaut maintenant le potentiel dans la cavité ? Compare-le à la valeur $V_c$ de la partie A et explique l'écart.`, pts: 0.5,
            corr: [
              { p: String.raw`À l'extérieur, le potentiel est encore $\dfrac{Q}{4\pi\varepsilon_0\,r}$. Le conducteur est un volume équipotentiel : son potentiel est la valeur en $r = R_2$.` },
              { f: String.raw`V_0 = \frac{Q}{4\pi\varepsilon_0\,R_2} = 42\,\pi \approx 132\ \mathrm{V}`, n: String.raw`C'est la valeur $V(R_2)$ de la partie A : même charge, même champ extérieur.` },
              { f: String.raw`C = \frac{Q}{V_0} = 4\pi\varepsilon_0\,R_2 = \frac{2\cdot 10^{-2}}{9\cdot 10^{9}} \approx 2{,}2\cdot 10^{-12}\ \mathrm{F} = 2{,}2\ \mathrm{pF}`, n: String.raw`Capacité d'un conducteur sphérique : seul le rayon extérieur compte.` },
              { p: String.raw`Dans le métal et dans la cavité le champ est nul : le potentiel y garde la valeur $V_0 = 42\pi \approx 132\ \mathrm{V}$. Dans la partie A, la cavité était à $V_c = 54\pi \approx 170\ \mathrm{V}$. L'écart vient de la traversée de la coquille : dans l'isolant chargé le champ n'est pas nul, donc le potentiel continue de monter quand on s'enfonce de $R_2$ à $R_1$. Dans le métal il ne monte plus.` },
            ],
            crit: String.raw`$V_0 = \frac{Q}{4\pi\varepsilon_0 R_2} \approx 132\ \mathrm{V}$ et $C = 4\pi\varepsilon_0 R_2 \approx 2{,}2\ \mathrm{pF}$ (0,25) ; cavité à $V_0$, plus bas que $V_c$, écart expliqué par le champ dans la coquille (0,25).` },
        ],
      },
      {
        t: String.raw`Tube de longueur finie : chargé en surface, puis bobiné en solénoïde court`,
        from: String.raw`dans l'esprit du TD3 (exercices 3 et 6 : potentiel par calcul direct, champ par le gradient), du TD2 (exercice 3, découpage en anneaux) et du TD5 (exercices 3 et 5 : spire, solénoïde), réunis sur un tube`,
        enonce: [
          { p: String.raw`Un tube cylindrique d'axe $(Oz)$, de rayon $R$ et de longueur $L$, ouvert aux deux bouts et d'épaisseur négligeable, occupe la région $-L \le z \le 0$. L'origine $O$ est le centre de son ouverture supérieure. On utilise les coordonnées cylindriques $(r, \theta, z)$ et la base $(\vec u_r, \vec u_\theta, \vec u_z)$. On découpe le tube en tranches : la tranche comprise entre les profondeurs $s$ et $s + ds$ est située à la cote $z = -s$, avec $0 \le s \le L$.` },
          { svg: figTube, cap: String.raw`Le tube, une tranche à la profondeur $s$ et un de ses points $P$.` },
          { p: String.raw`Partie A, tube chargé (questions 1 et 2). La surface latérale du tube porte une charge surfacique uniforme $\sigma \gt 0$. On prend $V = 0$ à l'infini.` },
          { p: String.raw`Partie B, solénoïde court (questions 3 à 5). Le tube est maintenant neutre. On y a bobiné un fil fin en spires circulaires jointives, à raison de $n$ spires par unité de longueur. Chaque spire est parcourue par le même courant permanent $I$, dans le sens de $+\vec u_\theta$.` },
          { p: String.raw`Données : $R = 3\ \mathrm{cm}$, $L = 4\ \mathrm{cm}$, $\sigma = 2\cdot 10^{-8}\ \mathrm{C\cdot m^{-2}}$, $n = 5000$ spires par mètre, $I = 1\ \mathrm{A}$. On donne trois primitives par rapport à $s$ :` },
          { f: String.raw`\int\frac{ds}{\sqrt{R^2 + s^2}} = \ln\!\big(s + \sqrt{R^2 + s^2}\big)` },
          { f: String.raw`\int\frac{s\,ds}{(R^2 + s^2)^{3/2}} = \frac{-1}{\sqrt{R^2 + s^2}} \qquad\qquad \int\frac{ds}{(R^2 + s^2)^{3/2}} = \frac{s}{R^2\sqrt{R^2 + s^2}}` },
        ],
        q: [
          { q: String.raw`Partie A. Exprime la charge $dq$ de la tranche comprise entre $s$ et $s + ds$. À quelle distance de $O$ se trouvent ses points ? Écris le potentiel $dV$ qu'elle crée en $O$, puis intègre pour obtenir $V(O)$ en fonction de $\sigma$, $R$, $L$ et $\varepsilon_0$. Calcule $V(O)$.`, pts: 1.5,
            corr: [
              { p: String.raw`La tranche est un anneau de rayon $R$ et de hauteur $ds$. Son aire est $dS = 2\pi R\,ds$ (périmètre fois hauteur) :` },
              { f: String.raw`dq = \sigma\,2\pi R\,ds` },
              { p: String.raw`Un point $P$ de la tranche est à la distance $R$ de l'axe et à la profondeur $s$ sous $O$. Par le théorème de Pythagore, tous les points de la tranche sont à la même distance de $O$ : $PO = \sqrt{R^2 + s^2}$. Le potentiel est un scalaire, il suffit d'additionner :` },
              { f: String.raw`dV = \frac{dq}{4\pi\varepsilon_0\,PO} = \frac{\sigma\,R}{2\,\varepsilon_0}\,\frac{ds}{\sqrt{R^2 + s^2}}` },
              { p: String.raw`On intègre de $s = 0$ à $s = L$ avec la première primitive donnée :` },
              { f: String.raw`V(O) = \frac{\sigma\,R}{2\,\varepsilon_0}\Big[\ln\!\big(s + \sqrt{R^2 + s^2}\big)\Big]_0^L = \frac{\sigma\,R}{2\,\varepsilon_0}\,\ln\frac{L + \sqrt{R^2 + L^2}}{R}` },
              { p: String.raw`Application numérique : $\sqrt{R^2 + L^2} = \sqrt{9 + 16} = 5\ \mathrm{cm}$, donc le logarithme vaut $\ln\dfrac{4 + 5}{3} = \ln 3$. Et $\dfrac{\sigma}{2\varepsilon_0} = \dfrac{2\cdot 10^{-8}\times 36\pi\cdot 10^{9}}{2} = 360\,\pi\ \mathrm{V\cdot m^{-1}}$.` },
              { f: String.raw`V(O) = 360\,\pi\times 3\cdot 10^{-2}\times\ln 3 = 10{,}8\,\pi\times 1{,}10 \approx 37\ \mathrm{V}` },
              { warn: String.raw`L'aire de la tranche est $2\pi R\,ds$, pas $\pi R^2$ ni $2\pi s\,ds$ : c'est la surface latérale qui est chargée, et son rayon est toujours $R$. En $s = 0$ la primitive vaut $\ln R$, pas $0$.` },
            ],
            crit: String.raw`$dq = \sigma\,2\pi R\,ds$ (0,25) ; distance $\sqrt{R^2 + s^2}$ et $dV$ (0,5) ; intégration, logarithme correct (0,5) ; $V(O) \approx 37\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Un anneau de rayon $R$ et de charge $q$ crée, en un point de son axe situé à la distance $s$ de son plan, le potentiel $V_a(s) = \dfrac{q}{4\pi\varepsilon_0\sqrt{R^2 + s^2}}$ : c'est ce que tu viens d'utiliser. Par les symétries, donne la direction du champ de l'anneau en ce point, puis déduis son expression de $V_a$. Déduis-en le champ $\vec E(O)$ créé par le tube : expression, puis valeur.`, pts: 1,
            corr: [
              { p: String.raw`Tout plan contenant l'axe de l'anneau est un plan de symétrie des charges. En un point de l'axe, le champ appartient à tous ces plans : il est porté par l'axe. Le long de l'axe, $\vec E = -\overrightarrow{\text{grad}}\,V$ se réduit à $E_a = -\dfrac{dV_a}{ds}$, compté positivement quand le champ s'éloigne de l'anneau :` },
              { f: String.raw`E_a(s) = -\frac{d}{ds}\left[\frac{q}{4\pi\varepsilon_0}\,(R^2 + s^2)^{-1/2}\right] = \frac{q}{4\pi\varepsilon_0}\,\frac{s}{(R^2 + s^2)^{3/2}}` },
              { p: String.raw`Pour le tube, le point $O$ est au-dessus de toutes les tranches : chacune crée en $O$ un champ dirigé selon $+\vec u_z$ (il s'éloigne de la tranche, car $\sigma \gt 0$). Avec $q = dq = \sigma\,2\pi R\,ds$ :` },
              { f: String.raw`dE_z = \frac{\sigma\,R}{2\,\varepsilon_0}\,\frac{s\,ds}{(R^2 + s^2)^{3/2}}` },
              { p: String.raw`On intègre de $0$ à $L$ avec la deuxième primitive donnée :` },
              { f: String.raw`\vec E(O) = \frac{\sigma\,R}{2\,\varepsilon_0}\left[\frac{-1}{\sqrt{R^2 + s^2}}\right]_0^L\vec u_z = \frac{\sigma}{2\,\varepsilon_0}\left(1 - \frac{R}{\sqrt{R^2 + L^2}}\right)\vec u_z` },
              { f: String.raw`E(O) = 360\,\pi\times\left(1 - \frac35\right) = 144\,\pi \approx 4{,}5\cdot 10^{2}\ \mathrm{V\cdot m^{-1}}` },
              { warn: String.raw`Tu ne peux pas dériver $V(O)$ pour obtenir $\vec E(O)$ : tu connais le potentiel du tube en un seul point, pas comme une fonction de la position. Le gradient s'applique ici à l'anneau, dont on connaît le potentiel tout le long de l'axe.` },
            ],
            crit: String.raw`Symétries, champ porté par l'axe (0,25) ; $E_a = -\frac{dV_a}{ds}$ et son expression (0,25) ; $dE_z$ et intégration, expression de $\vec E(O)$ selon $+\vec u_z$ (0,25) ; $144\pi \approx 450\ \mathrm{V\cdot m^{-1}}$ (0,25).` },
          { q: String.raw`Partie B. On considère d'abord une seule spire circulaire de rayon $R$, d'axe $(Oz)$, située dans le plan $z = -s$ et parcourue par le courant $I$ dans le sens de $+\vec u_\theta$. Avec la loi de Biot et Savart, montre que le champ magnétique qu'elle crée en $O$ vaut $\vec B_{\text{spire}}(O) = \dfrac{\mu_0\,I\,R^2}{2\,(R^2 + s^2)^{3/2}}\,\vec u_z$.`, pts: 1,
            corr: [
              { p: String.raw`Un élément de la spire, placé en $P$, s'écrit $d\vec l = R\,d\theta\,\vec u_\theta$. Le vecteur qui va de la source $P$ au point $O$ est $\overrightarrow{PO} = -R\,\vec u_r + s\,\vec u_z$, de norme $PO = \sqrt{R^2 + s^2}$. Loi de Biot et Savart :` },
              { f: String.raw`d\vec B(O) = \frac{\mu_0\,I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PO}}{PO^3} = \frac{\mu_0\,I\,R\,d\theta}{4\pi\,(R^2 + s^2)^{3/2}}\;\vec u_\theta\wedge\big(-R\,\vec u_r + s\,\vec u_z\big)` },
              { p: String.raw`Avec $\vec u_\theta\wedge\vec u_r = -\vec u_z$ et $\vec u_\theta\wedge\vec u_z = \vec u_r$ :` },
              { f: String.raw`d\vec B(O) = \frac{\mu_0\,I\,R\,d\theta}{4\pi\,(R^2 + s^2)^{3/2}}\,\big(R\,\vec u_z + s\,\vec u_r\big)` },
              { p: String.raw`On intègre sur $\theta$ de $0$ à $2\pi$. Le vecteur $\vec u_r$ dépend de $\theta$ et fait un tour complet : la somme des termes en $\vec u_r$ est nulle (deux éléments diamétralement opposés donnent des composantes radiales opposées). C'est cohérent avec les symétries : tout plan contenant l'axe est un plan d'antisymétrie des courants, donc $\vec B(O)$ est porté par l'axe. Il reste :` },
              { f: String.raw`\vec B_{\text{spire}}(O) = \frac{\mu_0\,I\,R^2}{4\pi\,(R^2 + s^2)^{3/2}}\times 2\pi\,\vec u_z = \frac{\mu_0\,I\,R^2}{2\,(R^2 + s^2)^{3/2}}\,\vec u_z` },
              { p: String.raw`Le sens est celui de la règle de la main droite : les doigts suivent le courant, le pouce donne $\vec B$. Pour $s = 0$ on retrouve le champ au centre d'une spire, $\dfrac{\mu_0 I}{2R}$.` },
              { warn: String.raw`Ne sors pas $\vec u_r$ de l'intégrale comme s'il était constant : il tourne avec $P$. Et le vecteur du produit vectoriel va de la source $P$ vers le point $O$ où tu calcules le champ, pas l'inverse.` },
            ],
            crit: String.raw`$d\vec l = R\,d\theta\,\vec u_\theta$, vecteur $\overrightarrow{PO}$ et sa norme (0,25) ; produit vectoriel correct (0,25) ; composante radiale éliminée, justifiée (0,25) ; intégration et résultat (0,25).` },
          { q: String.raw`Combien de spires contient la tranche comprise entre $s$ et $s + ds$ ? Exprime le champ $d\vec B$ qu'elle crée en $O$, puis intègre pour obtenir $\vec B(O)$ en fonction de $\mu_0$, $n$, $I$, $R$ et $L$. Calcule sa norme.`, pts: 1,
            corr: [
              { p: String.raw`Il y a $n$ spires par unité de longueur : la tranche de hauteur $ds$ contient $n\,ds$ spires. Elle équivaut à une spire unique, à la profondeur $s$, parcourue par le courant $dI = n\,I\,ds$. D'après la question précédente :` },
              { f: String.raw`d\vec B = \frac{\mu_0\,n\,I\,R^2}{2}\,\frac{ds}{(R^2 + s^2)^{3/2}}\,\vec u_z` },
              { p: String.raw`Toutes les tranches donnent un champ de même direction et de même sens. On intègre de $0$ à $L$ avec la troisième primitive donnée :` },
              { f: String.raw`\vec B(O) = \frac{\mu_0\,n\,I\,R^2}{2}\left[\frac{s}{R^2\sqrt{R^2 + s^2}}\right]_0^L\vec u_z = \frac{\mu_0\,n\,I}{2}\,\frac{L}{\sqrt{R^2 + L^2}}\,\vec u_z` },
              { p: String.raw`Application numérique : $\mu_0\,n\,I = 4\pi\cdot 10^{-7}\times 5000\times 1 = 2\pi\cdot 10^{-3}\ \mathrm{T}$ et $\dfrac{L}{\sqrt{R^2 + L^2}} = \dfrac45$.` },
              { f: String.raw`B(O) = \frac{2\pi\cdot 10^{-3}}{2}\times\frac45 = 0{,}8\,\pi\cdot 10^{-3} \approx 2{,}5\cdot 10^{-3}\ \mathrm{T}` },
              { warn: String.raw`Le courant de la tranche est $n\,I\,ds$, pas $I\,ds$ ni $n\,I$ : $n$ est un nombre de spires par mètre, il faut le multiplier par la hauteur $ds$.` },
            ],
            crit: String.raw`$n\,ds$ spires, $dI = n\,I\,ds$ (0,25) ; $d\vec B$ (0,25) ; intégration et expression de $\vec B(O)$ (0,25) ; $B(O) = 0{,}8\pi\cdot 10^{-3} \approx 2{,}5\ \mathrm{mT}$ (0,25).` },
          { q: String.raw`Compare $B(O)$ au champ $\mu_0\,n\,I$ qui règne à l'intérieur d'un solénoïde infini. Que devient $B(O)$ si le tube est très long ($L \gg R$) ? Retrouve cette limite sans calcul, par un argument de superposition.`, pts: 0.5,
            corr: [
              { p: String.raw`Ici $B(O) = 0{,}4\,\mu_0\,n\,I$ : au centre de la face d'entrée de cette bobine courte, le champ ne vaut que $40\,\%$ de celui du solénoïde infini.` },
              { p: String.raw`Si $L \gg R$, alors $\dfrac{L}{\sqrt{R^2 + L^2}} \to 1$ :` },
              { f: String.raw`B(O) \to \frac{\mu_0\,n\,I}{2}` },
              { p: String.raw`Superposition : un solénoïde infini est la réunion de deux demi-solénoïdes très longs, l'un sous le plan $z = 0$, l'autre au-dessus, accolés en $O$. Une spire située à la distance $s$ au-dessus de $O$ crée en $O$ le même champ qu'une spire située à la distance $s$ en dessous (la formule de la question 3 ne dépend que de la distance, et le sens du courant est le même). Les deux moitiés créent donc en $O$ le même champ, et leur somme vaut $\mu_0\,n\,I$ : chacune apporte $\dfrac{\mu_0\,n\,I}{2}$.` },
              { warn: String.raw`La formule $\mu_0\,n\,I$ n'est valable que loin des extrémités d'un solénoïde long. Au bout, le champ est deux fois plus faible, et pour une bobine courte il faut revenir à la somme des spires.` },
            ],
            crit: String.raw`$B(O) = 0{,}4\,\mu_0 n I$ et limite $\frac{\mu_0 n I}{2}$ (0,25) ; argument des deux demi-solénoïdes (0,25).` },
        ],
      },
      {
        t: String.raw`Condensateur à trois armatures, puis proton entre les armatures`,
        from: String.raw`dans l'esprit du TD4 (exercices 2 et 5 : condensateur plan, condensateur isolé, énergie) et du cours sur la force de Lorentz, avec une armature centrale placée entre deux armatures à la Terre`,
        enonce: [
          { p: String.raw`Trois disques métalliques minces, identiques, de rayon $a$, sont parallèles, de même axe $(Oz)$ et séparés par du vide. L'armature $A$ est dans le plan $z = 0$, l'armature centrale $P$ dans le plan $z = d_1$, l'armature $B$ dans le plan $z = d_1 + d_2$. Les armatures $A$ et $B$ sont reliées entre elles et à la Terre : $V_A = V_B = 0$. L'armature $P$ est au potentiel $V_P \gt 0$.` },
          { p: String.raw`L'armature $P$ porte la charge totale $Q = Q_1 + Q_2$ : $Q_1$ sur sa face tournée vers $A$, $Q_2$ sur sa face tournée vers $B$. Comme $d_1$ et $d_2$ sont très petits devant $a$, on néglige les effets de bord : les charges sont uniformément réparties et, par influence totale, la face de $A$ en regard de $P$ porte $-Q_1$, celle de $B$ porte $-Q_2$. Les faces extérieures de $A$ et de $B$ ne portent aucune charge.` },
          { svg: figTrois, cap: String.raw`Coupe du condensateur. L'axe $y$ s'enfonce dans la feuille. L'échelle verticale est très dilatée.` },
          { p: String.raw`Données : $a = 18\ \mathrm{cm}$, $d_1 = 3\ \mathrm{mm}$, $d_2 = 9\ \mathrm{mm}$.` },
        ],
        q: [
          { q: String.raw`On s'intéresse à l'intervalle 1, entre $A$ et $P$. Exprime la densité surfacique $\sigma_1$ de la face de $P$ tournée vers $A$, puis, avec le théorème de Coulomb, le champ $\vec E_1$ dans cet intervalle. Déduis-en $V_P$ en fonction de $Q_1$, puis la capacité $C_1 = \dfrac{Q_1}{V_P}$. Calcule $C_1$ puis, par analogie, $C_2 = \dfrac{Q_2}{V_P}$ pour l'intervalle 2.`, pts: 1,
            corr: [
              { f: String.raw`\sigma_1 = \frac{Q_1}{S} = \frac{Q_1}{\pi a^2}` },
              { p: String.raw`Théorème de Coulomb : au voisinage d'un conducteur en équilibre, $\vec E = \dfrac{\sigma}{\varepsilon_0}\,\vec n_{\text{ext}}$. Pour la face de $P$ tournée vers $A$, la normale sortante est $-\vec u_z$. Sans effet de bord, le champ est uniforme dans tout l'intervalle 1 :` },
              { f: String.raw`\vec E_1 = -\frac{\sigma_1}{\varepsilon_0}\,\vec u_z = -\frac{Q_1}{\varepsilon_0\,\pi a^2}\,\vec u_z`, n: String.raw`Le champ va de $P$ (potentiel le plus haut) vers $A$.` },
              { p: String.raw`On fait circuler le champ de $P$ à $A$ le long de l'axe ($d\vec l = dz\,\vec u_z$, $z$ allant de $d_1$ à $0$) :` },
              { f: String.raw`V_P - V_A = \int_P^A \vec E_1\cdot d\vec l = \int_{d_1}^{0}\left(-\frac{\sigma_1}{\varepsilon_0}\right)dz = \frac{\sigma_1\,d_1}{\varepsilon_0} \quad\Longrightarrow\quad V_P = \frac{Q_1\,d_1}{\varepsilon_0\,\pi a^2}` },
              { f: String.raw`C_1 = \frac{Q_1}{V_P} = \frac{\varepsilon_0\,\pi a^2}{d_1} = \frac{\pi\times 324\cdot 10^{-4}}{36\pi\cdot 10^{9}\times 3\cdot 10^{-3}} = 3\cdot 10^{-10}\ \mathrm{F} = 300\ \mathrm{pF}` },
              { p: String.raw`L'intervalle 2 se traite de la même façon avec $Q_2$ et $d_2$. Comme $d_2 = 3\,d_1$ :` },
              { f: String.raw`C_2 = \frac{\varepsilon_0\,\pi a^2}{d_2} = \frac{C_1}{3} = 100\ \mathrm{pF}` },
              { warn: String.raw`Le champ entre deux armatures vaut $\frac{\sigma}{\varepsilon_0}$, pas $\frac{\sigma}{2\varepsilon_0}$ (valeur d'un plan chargé seul). Et attention au carré : $a^2 = (0{,}18)^2 = 324\cdot 10^{-4}\ \mathrm{m^2}$.` },
            ],
            crit: String.raw`$\vec E_1 = -\frac{\sigma_1}{\varepsilon_0}\,\vec u_z$ avec le sens (0,25) ; circulation et $V_P = \frac{Q_1 d_1}{\varepsilon_0 \pi a^2}$ (0,25) ; $C_1 = \frac{\varepsilon_0\pi a^2}{d_1} = 300\ \mathrm{pF}$ (0,25) ; $C_2 = 100\ \mathrm{pF}$ (0,25).` },
          { q: String.raw`Les armatures $A$ et $B$ sont au même potentiel. Écris la relation que cela impose entre $Q_1$ et $Q_2$, puis exprime $Q_1$ et $Q_2$ en fonction de $Q$, $d_1$ et $d_2$. Quelle face de $P$ est la plus chargée ? Montre que la capacité $C = \dfrac{Q}{V_P}$ de l'ensemble vaut $C_1 + C_2$ et calcule-la.`, pts: 1,
            corr: [
              { p: String.raw`Le potentiel de $P$ se calcule de deux façons : en descendant vers $A$ ou en montant vers $B$. Comme $V_A = V_B = 0$, les deux circulations donnent la même valeur $V_P$ :` },
              { f: String.raw`V_P = \frac{Q_1\,d_1}{\varepsilon_0\,\pi a^2} = \frac{Q_2\,d_2}{\varepsilon_0\,\pi a^2} \quad\Longrightarrow\quad Q_1\,d_1 = Q_2\,d_2` },
              { p: String.raw`Avec la conservation $Q_1 + Q_2 = Q$, on remplace $Q_2 = Q_1\,\dfrac{d_1}{d_2}$ :` },
              { f: String.raw`Q_1 = Q\,\frac{d_2}{d_1 + d_2} = \frac34\,Q \qquad\qquad Q_2 = Q\,\frac{d_1}{d_1 + d_2} = \frac14\,Q` },
              { p: String.raw`La face la plus chargée est celle qui regarde l'armature la plus proche, ici $A$ : pour une même différence de potentiel, un intervalle trois fois plus étroit demande un champ, donc une densité de charge, trois fois plus grands.` },
              { f: String.raw`C = \frac{Q}{V_P} = \frac{Q_1 + Q_2}{V_P} = C_1 + C_2 = 400\ \mathrm{pF}` },
              { p: String.raw`Les deux intervalles se comportent comme deux condensateurs soumis à la même tension $V_P$, dont les charges s'ajoutent.` },
              { warn: String.raw`La charge ne se partage pas moitié-moitié entre les deux faces. Ce qui est commun aux deux intervalles, c'est la tension, pas la charge.` },
            ],
            crit: String.raw`$Q_1 d_1 = Q_2 d_2$ justifié par $V_A = V_B$ (0,25) ; $Q_1 = \frac{d_2}{d_1 + d_2}Q$ et $Q_2 = \frac{d_1}{d_1 + d_2}Q$ (0,25) ; face côté $A$ la plus chargée (0,25) ; $C = C_1 + C_2 = 400\ \mathrm{pF}$ (0,25).` },
          { q: String.raw`Un générateur impose $V_P = 300\ \mathrm{V}$. Calcule $Q$, $Q_1$, $Q_2$, la norme $E_1$ du champ dans l'intervalle 1 et l'énergie électrostatique $W$ emmagasinée.`, pts: 0.5,
            corr: [
              { f: String.raw`Q = C\,V_P = 4\cdot 10^{-10}\times 300 = 1{,}2\cdot 10^{-7}\ \mathrm{C} = 120\ \mathrm{nC}` },
              { f: String.raw`Q_1 = \frac34\,Q = 90\ \mathrm{nC} \qquad Q_2 = \frac14\,Q = 30\ \mathrm{nC}`, n: String.raw`Ou directement $Q_1 = C_1 V_P$ et $Q_2 = C_2 V_P$.` },
              { f: String.raw`E_1 = \frac{V_P}{d_1} = \frac{300}{3\cdot 10^{-3}} = 10^{5}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Énergie : seule $P$ est à un potentiel non nul ($A$ et $B$ sont au potentiel $0$), donc $\frac12\sum q_i V_i$ se réduit à :` },
              { f: String.raw`W = \frac12\,Q\,V_P = \frac12\times 1{,}2\cdot 10^{-7}\times 300 = 1{,}8\cdot 10^{-5}\ \mathrm{J} = 18\ \mathrm{\mu J}`, n: String.raw`C'est aussi $\frac12 C V_P^2$.` },
            ],
            crit: String.raw`$Q = 120\ \mathrm{nC}$, $Q_1 = 90\ \mathrm{nC}$, $Q_2 = 30\ \mathrm{nC}$ (0,25) ; $E_1 = 10^{5}\ \mathrm{V\cdot m^{-1}}$ et $W = 18\ \mathrm{\mu J}$ (0,25).` },
          { q: String.raw`On débranche le générateur : $P$ est isolée, $A$ et $B$ restent à la Terre. Un opérateur déplace alors lentement $P$ jusqu'au milieu, à $6\ \mathrm{mm}$ de chaque armature. Calcule la nouvelle capacité $C'$, le nouveau potentiel $V_P'$ et la nouvelle énergie $W'$. Quel est le signe de $\Delta W = W' - W$ ? Vers quelle armature $P$ était-elle attirée ?`, pts: 0.5,
            corr: [
              { p: String.raw`$P$ est isolée : sa charge $Q = 120\ \mathrm{nC}$ est conservée (elle se répartit autrement entre les deux faces). Chaque intervalle a maintenant l'épaisseur $6\ \mathrm{mm} = 2\,d_1$, donc la capacité $\dfrac{C_1}{2} = 150\ \mathrm{pF}$ :` },
              { f: String.raw`C' = 150 + 150 = 300\ \mathrm{pF} \qquad V_P' = \frac{Q}{C'} = \frac{1{,}2\cdot 10^{-7}}{3\cdot 10^{-10}} = 400\ \mathrm{V}` },
              { f: String.raw`W' = \frac12\,Q\,V_P' = \frac12\times 1{,}2\cdot 10^{-7}\times 400 = 24\ \mathrm{\mu J} \qquad \Delta W = W' - W = +6\ \mathrm{\mu J}` },
              { p: String.raw`L'énergie a augmenté : l'opérateur a fourni un travail positif $W_{\text{op}} = \Delta W = 6\ \mathrm{\mu J}$ (les armatures $A$ et $B$ sont au potentiel nul, la Terre n'échange pas d'énergie). Il a donc dû lutter contre les forces électrostatiques : $P$ était attirée vers l'armature la plus proche, $A$. Laissée libre, elle irait vers $A$, dans le sens où l'énergie diminue.` },
              { warn: String.raw`À charge constante, la tension n'est pas conservée : elle passe de $300$ à $400\ \mathrm{V}$. Ne réutilise pas $V_P = 300\ \mathrm{V}$ après avoir débranché le générateur.` },
            ],
            crit: String.raw`$C' = 300\ \mathrm{pF}$, $V_P' = 400\ \mathrm{V}$, $W' = 24\ \mathrm{\mu J}$ (0,25) ; $\Delta W = +6\ \mathrm{\mu J}$, travail fourni par l'opérateur, $P$ attirée vers $A$ (0,25).` },
          { q: String.raw`On revient à l'état de la question 3 ($d_1 = 3\ \mathrm{mm}$, $V_P = 300\ \mathrm{V}$). Un proton (charge $+e$) est lâché sans vitesse contre la face de $P$ tournée vers $A$. On néglige son poids. (a) Donne la force qu'il subit (direction, sens, norme) et son énergie cinétique à l'arrivée sur $A$, en électronvolts puis en joules. (b) On ajoute un champ magnétique uniforme $\vec B = B\,\vec u_z$ : le mouvement est-il modifié ? (c) On remplace ce champ par $\vec B = B\,\vec u_y$ avec $B \gt 0$, assez faible pour que le proton atteigne encore $A$ : dans quel sens la trajectoire est-elle déviée au départ ? Que vaut l'énergie cinétique à l'arrivée sur $A$ ?`, pts: 1.5,
            corr: [
              { p: String.raw`(a) Force électrique : $\vec f = e\,\vec E_1 = -e\,E_1\,\vec u_z$. Elle est perpendiculaire aux armatures, dirigée de $P$ vers $A$ (le proton va vers les potentiels décroissants).` },
              { f: String.raw`f = e\,E_1 = 1{,}6\cdot 10^{-19}\times 10^{5} = 1{,}6\cdot 10^{-14}\ \mathrm{N}` },
              { p: String.raw`Conservation de l'énergie $E_c + e\,V$ entre $P$ (vitesse nulle, potentiel $V_P$) et $A$ (potentiel $0$) :` },
              { f: String.raw`E_c(A) = e\,(V_P - V_A) = 300\ \mathrm{eV} = 300\times 1{,}6\cdot 10^{-19} = 4{,}8\cdot 10^{-17}\ \mathrm{J}` },
              { p: String.raw`(b) Force de Lorentz : $\vec f = e\,(\vec E_1 + \vec v\wedge\vec B)$. Le proton part sans vitesse et la force électrique est selon $\vec u_z$ : sa vitesse est selon $\vec u_z$, donc parallèle à $\vec B = B\,\vec u_z$. Alors $\vec v\wedge\vec B = \vec 0$ et la vitesse reste selon $\vec u_z$ à tout instant. Le mouvement n'est pas modifié : même trajectoire rectiligne, même énergie à l'arrivée.` },
              { p: String.raw`(c) Dès que le proton a pris de la vitesse, $\vec v = -v\,\vec u_z$ et la force magnétique vaut :` },
              { f: String.raw`\vec f_m = e\,\vec v\wedge\vec B = -e\,v\,B\,\big(\vec u_z\wedge\vec u_y\big) = +e\,v\,B\,\vec u_x`, n: String.raw`Car $\vec u_y\wedge\vec u_z = \vec u_x$, donc $\vec u_z\wedge\vec u_y = -\vec u_x$.` },
              { p: String.raw`La trajectoire se courbe vers les $x$ positifs. Mais la force magnétique est toujours perpendiculaire à la vitesse : elle ne travaille pas et ne change pas l'énergie cinétique. Seule la force électrique travaille, et son travail entre $P$ et $A$ ne dépend pas du chemin suivi :` },
              { f: String.raw`E_c(A) = e\,(V_P - V_A) = 300\ \mathrm{eV}\quad\text{(inchangée)}` },
              { warn: String.raw`Un champ magnétique dévie une particule mais ne l'accélère pas : il ne peut ni augmenter ni diminuer sa vitesse en norme. Le proton arrive ailleurs sur $A$, avec la même énergie.` },
            ],
            crit: String.raw`(a) force $1{,}6\cdot 10^{-14}\ \mathrm{N}$ vers $A$ (0,25), $E_c = 300\ \mathrm{eV} = 4{,}8\cdot 10^{-17}\ \mathrm{J}$ (0,25) ; (b) $\vec v$ parallèle à $\vec B$, force magnétique nulle, rien ne change (0,5) ; (c) déviation selon $+\vec u_x$ (0,25), énergie inchangée car la force magnétique ne travaille pas (0,25).` },
        ],
      },
      {
        t: String.raw`Bobine épaisse : théorème d'Ampère, flux, force de Laplace`,
        from: String.raw`d'après l'exemple du cours (solénoïde infini, contours rectangulaires) et le TD5, exercice 5, avec un bobinage épais, prolongé par un calcul de flux (TD0) et une force de Laplace (cours)`,
        enonce: [
          { p: String.raw`Une bobine longue, d'axe $(Oz)$, est faite d'un fil de cuivre de section carrée $s_f$, enroulé en spires circulaires jointives sur plusieurs couches. Le bobinage remplit toute la région $R_1 \le r \le R_2$, en coordonnées cylindriques $(r, \theta, z)$ de base $(\vec e_r, \vec e_\theta, \vec e_z)$. Le fil est parcouru par un courant permanent $i$ qui tourne autour de l'axe dans le sens de $+\vec e_\theta$.` },
          { p: String.raw`On modélise le bobinage par une densité volumique de courant uniforme $\vec j = j\,\vec e_\theta$, avec $j = \dfrac{i}{s_f}$, dans la région $R_1 \le r \le R_2$. Le cœur de la bobine ($r \lt R_1$) et l'extérieur ($r \gt R_2$) sont vides. La bobine est assez longue pour être considérée comme infinie, et on admet que le champ magnétique est nul à l'extérieur ($r \gt R_2$).` },
          { svg: figBobine, cap: String.raw`À gauche, la bobine vue de dessus. À droite, une coupe par un plan contenant l'axe : le courant s'enfonce dans la feuille à droite de l'axe et en sort à gauche. En pointillés, le contour $ABCD$ de la question 2.` },
          { p: String.raw`Données : $R_1 = 3\ \mathrm{cm}$, $R_2 = 6\ \mathrm{cm}$, $i = 10\ \mathrm{A}$, $s_f = 2\ \mathrm{mm^2}$, soit $j = 5\cdot 10^{6}\ \mathrm{A\cdot m^{-2}}$.` },
        ],
        q: [
          { q: String.raw`Soit $M$ un point quelconque. En étudiant le plan passant par $M$ et perpendiculaire à l'axe $(Oz)$, donne la direction de $\vec B(M)$. De quelle variable dépend-il ? Quelle est la forme des lignes de champ ?`, pts: 1,
            corr: [
              { p: String.raw`Le plan $(M, \vec e_r, \vec e_\theta)$ est perpendiculaire à l'axe. Les courants sont des cercles d'axe $(Oz)$, répartis de la même façon au-dessus et au-dessous de ce plan (bobine infinie) : la symétrie par rapport à ce plan change $z$ en $-z$ et laisse $\vec j = j\,\vec e_\theta$ inchangé. C'est un plan de symétrie des courants.` },
              { p: String.raw`$\vec B$ est orthogonal à un plan de symétrie des courants : il est porté par $\vec e_z$.` },
              { p: String.raw`La distribution est invariante par rotation autour de $(Oz)$ et par translation le long de $(Oz)$ : la norme ne dépend ni de $\theta$ ni de $z$.` },
              { f: String.raw`\vec B(M) = B(r)\,\vec e_z` },
              { p: String.raw`Les lignes de champ sont des droites parallèles à l'axe.` },
              { warn: String.raw`Ne confonds pas avec le fil rectiligne ou le tore, où $\vec B$ est selon $\vec e_\theta$. Ici ce sont les courants qui sont selon $\vec e_\theta$, et le champ est selon l'axe. Le plan qui contient l'axe et $M$ est, lui, un plan d'antisymétrie des courants : $\vec B$ y est contenu, ce qui ne suffit pas à fixer sa direction.` },
            ],
            crit: String.raw`Plan perpendiculaire à l'axe reconnu comme plan de symétrie des courants (0,5) ; $\vec B$ selon $\vec e_z$ (0,25) ; invariances, $B(r)$, lignes de champ parallèles à l'axe (0,25).` },
          { q: String.raw`Applique le théorème d'Ampère au contour rectangulaire $ABCD$ de la figure, parcouru dans le sens $A \to B \to C \to D$ : $AB$, de longueur $\ell$, est parallèle à l'axe à la distance $r$ de celui-ci, et $CD$ est à l'extérieur de la bobine. Détermine $\vec B$ dans le cœur ($r \lt R_1$), puis dans le bobinage ($R_1 \lt r \lt R_2$). Le champ est-il continu en $r = R_1$ et en $r = R_2$ ? Calcule sa norme $B_0$ dans le cœur.`, pts: 1.5,
            corr: [
              { p: String.raw`Orientation : le contour est parcouru de $A$ vers $B$ dans le sens de $+\vec e_z$, puis de $B$ vers $C$ dans le sens de $+\vec e_r$. La règle de la main droite donne une normale $\vec e_z\wedge\vec e_r = +\vec e_\theta$ : un courant selon $+\vec e_\theta$ qui traverse le rectangle est compté positivement.` },
              { p: String.raw`Circulation : sur $AB$, $\vec B\cdot d\vec l = B(r)\,dz$. Sur $BC$ et $DA$, le déplacement est radial, perpendiculaire à $\vec B$ : contribution nulle. Sur $CD$, à l'extérieur, le champ est nul.` },
              { f: String.raw`\oint \vec B\cdot d\vec l = B(r)\,\ell = \mu_0\,I_{\text{enlacé}}` },
              { p: String.raw`Si $r \lt R_1$ ($AB$ dans le cœur) : le rectangle coupe le bobinage sur toute son épaisseur. La surface traversée par le courant est $\ell\,(R_2 - R_1)$, donc $I_{\text{enlacé}} = j\,\ell\,(R_2 - R_1)$.` },
              { f: String.raw`\vec B = \mu_0\,j\,(R_2 - R_1)\,\vec e_z \quad (r \lt R_1)`, n: String.raw`Le champ est uniforme dans le cœur.` },
              { p: String.raw`Si $R_1 \lt r \lt R_2$ ($AB$ dans le bobinage) : seul le courant qui passe entre $r$ et $R_2$ traverse le rectangle, $I_{\text{enlacé}} = j\,\ell\,(R_2 - r)$.` },
              { f: String.raw`\vec B = \mu_0\,j\,(R_2 - r)\,\vec e_z \quad (R_1 \lt r \lt R_2)` },
              { p: String.raw`En $r = R_1$ les deux expressions coïncident. En $r = R_2$ la seconde s'annule et rejoint le champ extérieur nul. Le champ est continu : il est uniforme dans le cœur, puis décroît linéairement jusqu'à $0$ à travers le bobinage.` },
              { f: String.raw`B_0 = \mu_0\,j\,(R_2 - R_1) = 4\pi\cdot 10^{-7}\times 5\cdot 10^{6}\times 3\cdot 10^{-2} = 6\pi\cdot 10^{-2} \approx 0{,}19\ \mathrm{T}` },
              { p: String.raw`Contrôle : $j\,(R_2 - R_1)$ est le courant qui tourne autour de l'axe par mètre de bobine. Il joue le rôle de $n\,I$ dans la formule $\mu_0\,n\,I$ du solénoïde à une seule couche.` },
              { warn: String.raw`Dans le bobinage, le courant enlacé est celui qui passe à l'extérieur de $AB$, entre $r$ et $R_2$, pas celui qui passe entre $R_1$ et $r$. C'est l'inverse du cylindre parcouru par un courant axial, où l'on compte ce qui est à l'intérieur du cercle.` },
            ],
            crit: String.raw`Orientation du contour et circulation $B(r)\,\ell$ (0,25) ; $I_{\text{enlacé}} = j\,\ell\,(R_2 - R_1)$ et champ uniforme dans le cœur (0,5) ; champ $\mu_0 j (R_2 - r)$ dans le bobinage (0,5) ; continuité et $B_0 = 6\pi\cdot 10^{-2} \approx 0{,}19\ \mathrm{T}$ (0,25).` },
          { q: String.raw`Calcule le flux $\Phi$ de $\vec B$ à travers une section droite complète de la bobine : le disque d'axe $(Oz)$ et de rayon $R_2$, orienté par $\vec e_z$. Donne l'expression littérale en fonction de $\mu_0$, $j$, $R_1$ et $R_2$, puis la valeur.`, pts: 1,
            corr: [
              { p: String.raw`Sur un disque perpendiculaire à l'axe, $d\vec S = r\,dr\,d\theta\,\vec e_z$. Le champ est parallèle à $d\vec S$ mais il n'a pas la même expression dans le cœur et dans le bobinage : on coupe l'intégrale en deux.` },
              { f: String.raw`\Phi = \iint \vec B\cdot d\vec S = \underbrace{\mu_0\,j\,(R_2 - R_1)\times\pi R_1^2}_{\text{cœur}} + \underbrace{\int_{R_1}^{R_2}\mu_0\,j\,(R_2 - r)\,2\pi r\,dr}_{\text{bobinage}}` },
              { f: String.raw`\int_{R_1}^{R_2}(R_2 - r)\,r\,dr = \left[\frac{R_2\,r^2}{2} - \frac{r^3}{3}\right]_{R_1}^{R_2} = \frac{R_2^3}{6} - \frac{R_2 R_1^2}{2} + \frac{R_1^3}{3}` },
              { p: String.raw`On additionne, en mettant $\mu_0\,j\,\pi$ en facteur :` },
              { f: String.raw`\Phi = \mu_0\,j\,\pi\left(R_2 R_1^2 - R_1^3 + \frac{R_2^3}{3} - R_2 R_1^2 + \frac{2R_1^3}{3}\right) = \frac{\mu_0\,j\,\pi}{3}\,\big(R_2^3 - R_1^3\big)` },
              { p: String.raw`Application numérique : $R_2^3 - R_1^3 = (216 - 27)\cdot 10^{-6} = 189\cdot 10^{-6}\ \mathrm{m^3}$.` },
              { f: String.raw`\Phi = \frac{4\pi\cdot 10^{-7}\times 5\cdot 10^{6}\times\pi\times 189\cdot 10^{-6}}{3} = 126\,\pi^2\cdot 10^{-6} \approx 1{,}2\cdot 10^{-3}\ \mathrm{T\cdot m^{2}}` },
              { p: String.raw`Contrôle d'ordre de grandeur : le flux à travers le cœur seul vaut $B_0\,\pi R_1^2 \approx 5\cdot 10^{-4}\ \mathrm{T\cdot m^2}$, et si le champ valait $B_0$ sur tout le disque on aurait $B_0\,\pi R_2^2 \approx 2\cdot 10^{-3}\ \mathrm{T\cdot m^2}$. Le résultat est bien entre les deux.` },
              { warn: String.raw`Le flux n'est pas $B_0\,\pi R_2^2$ : le champ décroît dans le bobinage. Et n'oublie pas le facteur $r$ de l'élément de surface $r\,dr\,d\theta$, c'est lui qui donne $2\pi r\,dr$.` },
            ],
            crit: String.raw`$d\vec S = r\,dr\,d\theta\,\vec e_z$ et intégrale coupée en deux zones (0,25) ; intégrale sur le bobinage (0,25) ; expression $\frac{\mu_0 j \pi}{3}(R_2^3 - R_1^3)$ (0,25) ; $\Phi = 126\pi^2\cdot 10^{-6} \approx 1{,}2\cdot 10^{-3}\ \mathrm{T\cdot m^2}$ (0,25).` },
          { q: String.raw`On considère un petit tronçon du fil de la couche la plus interne ($r = R_1$), de longueur $\ell' = 1\ \mathrm{cm}$, parcouru par le courant $i$ dans le sens de $+\vec e_\theta$. Donne la force de Laplace qu'il subit de la part de la bobine : direction, sens et norme. Le bobinage a-t-il tendance à se resserrer ou à s'élargir ? Que vaut la force sur un tronçon identique de la couche la plus externe ($r = R_2$) ?`, pts: 1,
            corr: [
              { p: String.raw`Le tronçon est assez court pour être assimilé à un segment $\vec{\ell'} = \ell'\,\vec e_\theta$. En $r = R_1$ le champ vaut $B_0\,\vec e_z$.` },
              { f: String.raw`\vec F = i\,\vec{\ell'}\wedge\vec B = i\,\ell'\,B_0\,\big(\vec e_\theta\wedge\vec e_z\big) = +\,i\,\ell'\,B_0\,\vec e_r` },
              { f: String.raw`F = 10\times 10^{-2}\times 6\pi\cdot 10^{-2} = 6\pi\cdot 10^{-3} \approx 1{,}9\cdot 10^{-2}\ \mathrm{N}` },
              { p: String.raw`La force est radiale et dirigée vers l'extérieur : elle écarte le fil de l'axe. Il en est de même pour toutes les couches où le champ n'est pas nul : le bobinage a tendance à s'élargir. Dans les bobines à champ intense, il faut le fretter pour qu'il n'éclate pas.` },
              { p: String.raw`En $r = R_2$ le champ est nul : $\vec F = \vec 0$. La force décroît de la couche interne à la couche externe, comme le champ.` },
              { warn: String.raw`$\vec e_\theta\wedge\vec e_z = +\vec e_r$ : la base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe, les produits vectoriels suivent l'ordre $r \to \theta \to z \to r$. Avec le mauvais signe tu conclurais que la bobine se contracte.` },
            ],
            crit: String.raw`$\vec F = i\,\vec{\ell'}\wedge\vec B$ selon $+\vec e_r$ (0,5) ; $F = 6\pi\cdot 10^{-3} \approx 1{,}9\cdot 10^{-2}\ \mathrm{N}$ (0,25) ; bobinage qui tend à s'élargir, force nulle en $r = R_2$ (0,25).` },
        ],
      },
    ],
  },
};
})();
// </partiel5>
export default { ...part0, ...part1, ...part2, ...part3, ...part5, ...part4, ...part6, ...part7 };

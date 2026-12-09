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

export default {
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

// Détail pas à pas du DS blanc em-td5 (champ magnétique : Lorentz, Biot et Savart, Ampère).

// ---------------------------------------------------------------------------
// Petits outils pour dessiner les schémas (SVG)
// ---------------------------------------------------------------------------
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
const circ = (cx, cy, r, c = C, dash = '') =>
  `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, c = C, r = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
// courant (ou vecteur) qui sort de la figure / qui entre dans la figure
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => {
  const d = r * 0.7;
  return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c);
};
const path = (pts, c = C, dash = '') =>
  `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join(' ')}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const arcp = (d, c = C) => `<path d="${d}" stroke="${c}" fill="none" stroke-width="1.6"/>`;
// petit carré d'angle droit au point (x, y), entre les directions unitaires u et v
const sq = (x, y, u, v, c = C, s = 8) =>
  path([[x + s * u[0], y + s * u[1]], [x + s * (u[0] + v[0]), y + s * (u[1] + v[1])], [x + s * v[0], y + s * v[1]]], c);
// points régulièrement répartis sur un cercle
const ring = (cx, cy, r, n, a0 = 0) => Array.from({ length: n }, (_, i) => {
  const a = a0 + (2 * Math.PI * i) / n;
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
});

// ----- Exercice 1 : épingle -----
const epingle = (extra) => svg(560, 270,
  arcp('M200 60 A70 70 0 0 0 200 200') + ln(200, 60, 530, 60) + ln(200, 200, 530, 200) +
  head(450, 60, Math.PI) + head(460, 200, 0) + head(150.5, 179.5, Math.PI / 4) +
  tx(440, 82, it('I'), 'middle') + tx(466, 222, it('I'), 'middle') + tx(140, 196, it('I'), 'end') +
  arr(40, 240, 90, 240) + tx(94, 244, it('x')) + arr(40, 240, 40, 190) + tx(46, 194, it('y')) + cOut(40, 240, C, 6) +
  tx(30, 262, `${it('z')} sort de la feuille`) + extra);

const figDemiCercleVecteurs = epingle(
  sq(139.4, 95, [-0.5, 0.866], [0.866, 0.5]) +
  arr(139.4, 95, 116.9, 134, ACC) + tx(108, 150, it('dl'), 'end', ACC) +
  arr(139.4, 95, 193.5, 126.2, SUN) + tx(172, 100, it('PO'), 'start', SUN) +
  dot(139.4, 95, C, 3) + tx(134, 86, it('P'), 'end') +
  cOut(200, 130, C, 7) + tx(206, 150, it('O')) +
  tx(280, 112, `${it('dl')} : dans le sens du courant`, 'start', ACC) +
  tx(280, 134, `${it('PO')} : du fil vers ${it('O')}, longueur ${it('a')}`, 'start', SUN) +
  tx(280, 156, `${it('dB')} en ${it('O')} : sort de la feuille, vers toi`));

const figBrinHaut = epingle(
  ln(200, 123, 200, 60, C, '5 4') + sq(200, 60, [1, 0], [0, 1]) + tx(192, 100, it('a'), 'end') +
  dot(200, 60, C, 2.5) + tx(192, 52, it('H'), 'end') +
  arr(330, 60, 288, 60, ACC) + tx(309, 52, it('dl'), 'middle', ACC) +
  dot(330, 60, C, 3) + tx(338, 52, it('P')) +
  darr(200, 34, 330, 34) + tx(265, 26, it('x'), 'middle') +
  arr(330, 60, 207.9, 125.7, SUN) + tx(286, 104, it('PO'), 'start', SUN) +
  arcp('M200 100 A30 30 0 0 1 226.4 115.8') + tx(214, 98, it('α')) +
  cOut(200, 130, C, 7) + tx(206, 150, it('O')) +
  tx(360, 120, `${it('x')} = ${it('a')} tan ${it('α')}`) +
  tx(360, 142, `${it('PO')} = ${it('a')} / cos ${it('α')}`) +
  tx(360, 164, `${it('α')} va de 0 à π/2`));

const figBrinBas = epingle(
  arr(330, 200, 372, 200, ACC) + tx(351, 218, it('dl'), 'middle', ACC) +
  dot(330, 200, C, 3) + tx(324, 220, it('P'), 'end') +
  arr(330, 200, 207.9, 134.3, SUN) + tx(286, 166, it('PO'), 'start', SUN) +
  cOut(200, 130, C, 7) + tx(188, 134, it('O'), 'end') +
  tx(300, 100, `En ${it('O')}, les trois champs`) +
  tx(300, 118, 'sortent de la feuille :') +
  tx(300, 138, `${it('B')}${sb('1')} (demi-cercle), ${it('B')}${sb('2')} et ${it('B')}${sb('3')} (brins)`));

const EXO1 = {
  '0.0': [
    { t: String.raw`Écrire la loi avec les lettres de l'énoncé`,
      b: [
        { p: String.raw`Rappel du cours : un courant filiforme crée en $M$ le champ $\vec B(M) = \displaystyle\int \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PM}}{PM^3}$. Ici le point où l'on calcule le champ s'appelle $O$ : tu remplaces $M$ par $O$, et tu écris la contribution d'un seul élément.` },
        { f: String.raw`d\vec B(O) = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PO}}{PO^3}` },
        { list: [
          String.raw`$d\vec l$ : petit morceau de fil placé en $P$, orienté dans le sens du courant.`,
          String.raw`$\overrightarrow{PO}$ : il part du fil et arrive au point où tu calcules le champ.`,
        ] },
        { warn: String.raw`L'ordre et le sens comptent : c'est $d\vec l\wedge\overrightarrow{PO}$, pas $\overrightarrow{PO}\wedge d\vec l$ ni $d\vec l\wedge\overrightarrow{OP}$. Chacune de ces erreurs inverse le sens du champ.` },
      ] },
    { t: String.raw`Direction : perpendiculaire au plan du circuit`,
      b: [
        { p: String.raw`Un produit vectoriel $\vec u\wedge\vec v$ est toujours perpendiculaire à $\vec u$ et à $\vec v$. Ici tout le fil est dans le plan $(Oxy)$, et $O$ aussi : $d\vec l$ et $\overrightarrow{PO}$ sont deux vecteurs de ce plan. Leur produit vectoriel est perpendiculaire au plan, donc porté par $\vec e_z$. C'est vrai pour n'importe quel point $P$ du circuit.` },
        { p: String.raw`Même conclusion par les symétries. Le plan $(Oxy)$ contient tout le circuit : dans ce miroir, chaque morceau de fil est sa propre image, avec le même sens de courant. C'est un plan de symétrie des courants, il passe par $O$, et $\vec B$ est orthogonal à un plan de symétrie : $\vec B(O)$ est selon $\vec e_z$.` },
      ] },
    { t: String.raw`Sens pour le demi-cercle : le dessin des trois vecteurs`,
      b: [
        { svg: figDemiCercleVecteurs, cap: String.raw`Un élément du demi-cercle : $d\vec l$ est tangent au cercle, $\overrightarrow{PO}$ suit le rayon vers le centre.` },
        { p: String.raw`Règle de la main droite pour $\vec u\wedge\vec v$ : pouce sur le premier vecteur, index sur le second, le majeur donne le produit. Ici : pouce le long de $d\vec l$, index vers $O$. Ton majeur pointe vers toi : le champ sort de la feuille, c'est $+\vec e_z$.` },
        { p: String.raw`Même résultat avec le tire-bouchon : pour amener $d\vec l$ sur $\overrightarrow{PO}$, tu tournes dans le sens trigonométrique, et un tire-bouchon tourné dans ce sens avance vers toi.` },
      ] },
    { t: String.raw`Vérifier le sens par le calcul en base polaire`,
      b: [
        { p: String.raw`Sur le demi-cercle, le courant tourne dans le sens des $\theta$ croissants : $d\vec l = a\,d\theta\,\vec e_\theta$. Le vecteur $\overrightarrow{OP}$ vaut $a\,\vec e_r$, donc $\overrightarrow{PO} = -a\,\vec e_r$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PO} = (a\,d\theta\,\vec e_\theta)\wedge(-a\,\vec e_r) = -a^2\,d\theta\,(\vec e_\theta\wedge\vec e_r)` },
        { p: String.raw`La base $(\vec e_r, \vec e_\theta, \vec e_z)$ est directe : $\vec e_r\wedge\vec e_\theta = \vec e_z$. Inverser l'ordre change le signe : $\vec e_\theta\wedge\vec e_r = -\vec e_z$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PO} = -a^2\,d\theta\times(-\vec e_z) = +a^2\,d\theta\,\vec e_z` },
      ] },
  ],
  '0.1': [
    { t: String.raw`Ce qu'on cherche, et pourquoi le calcul est simple`,
      b: [
        { p: String.raw`Tu sommes les $d\vec B$ de tous les éléments du demi-cercle. D'après la question précédente, ils sont tous selon $+\vec e_z$ : il suffit d'additionner leurs normes. Il reste à trouver la norme de $d\vec l\wedge\overrightarrow{PO}$.` },
      ] },
    { t: String.raw`Norme du produit vectoriel`,
      b: [
        { p: String.raw`Rappel : la norme de $\vec u\wedge\vec v$ vaut $u\,v\,\sin(\vec u,\vec v)$. Sur un cercle, la tangente est perpendiculaire au rayon : l'angle entre $d\vec l$ et $\overrightarrow{PO}$ vaut $\dfrac{\pi}{2}$ et son sinus vaut 1. De plus $PO = a$ pour tous les points du demi-cercle (voir le schéma de la question 1).` },
        { f: String.raw`\left\|d\vec l\wedge\overrightarrow{PO}\right\| = dl\times a\times 1 = a\,dl` },
      ] },
    { t: String.raw`Champ élémentaire`,
      b: [
        { p: String.raw`Tu remplaces dans la loi de Biot et Savart, avec $PO^3 = a^3$, puis tu simplifies par $a$.` },
        { f: String.raw`d\vec B_1 = \frac{\mu_0 I}{4\pi}\,\frac{a\,dl}{a^3}\,\vec e_z = \frac{\mu_0 I}{4\pi a^2}\,dl\,\vec e_z` },
      ] },
    { t: String.raw`Somme sur le demi-cercle`,
      b: [
        { p: String.raw`Le facteur $\dfrac{\mu_0 I}{4\pi a^2}$ est le même pour tous les éléments : il sort de l'intégrale. Il reste la somme des $dl$, c'est-à-dire la longueur du demi-cercle, $\pi a$ (la moitié de $2\pi a$).` },
        { f: String.raw`\vec B_1(O) = \frac{\mu_0 I}{4\pi a^2}\int_{\text{demi-cercle}} dl\;\vec e_z = \frac{\mu_0 I}{4\pi a^2}\times\pi a\,\vec e_z` },
        { p: String.raw`Tu simplifies par $\pi$ et par $a$ :` },
        { f: String.raw`\vec B_1(O) = \frac{\mu_0 I}{4a}\,\vec e_z` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { p: String.raw`Une spire complète donnerait une longueur $2\pi a$, donc $\dfrac{\mu_0 I}{2a}$ : c'est bien le résultat du cours au centre d'une spire. Un demi-cercle donne la moitié, $\dfrac{\mu_0 I}{4a}$. C'est cohérent.` },
      ] },
  ],
  '0.2': [
    { t: String.raw`Mise en place : les deux vecteurs sur le brin du haut`,
      b: [
        { svg: figBrinHaut, cap: String.raw`Le brin $y = +a$ : triangle $OHP$ rectangle en $H$, avec $OH = a$ et $HP = x$.` },
        { list: [
          String.raw`Le courant arrive de l'infini et va vers $H$ : il se déplace vers les $x$ décroissants. Donc $d\vec l = -dx\,\vec e_x$, avec $dx \gt 0$.`,
          String.raw`$P$ a pour coordonnées $(x, a)$ et $O$ est l'origine : $\overrightarrow{PO} = (0 - x)\,\vec e_x + (0 - a)\,\vec e_y = -x\,\vec e_x - a\,\vec e_y$.`,
        ] },
      ] },
    { t: String.raw`Produit vectoriel, terme par terme`,
      b: [
        { p: String.raw`Tu développes. Deux règles suffisent : $\vec e_x\wedge\vec e_x = \vec 0$ (deux vecteurs colinéaires) et $\vec e_x\wedge\vec e_y = \vec e_z$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PO} = \underbrace{(-dx)(-x)\,\vec e_x\wedge\vec e_x}_{\vec 0} + (-dx)(-a)\,\vec e_x\wedge\vec e_y = a\,dx\,\vec e_z` },
        { p: String.raw`Contrôle à la main droite sur le schéma : pouce vers la gauche (le long de $d\vec l$), index vers $O$ (en bas à gauche). Le majeur pointe vers toi : c'est bien $+\vec e_z$, le même sens que pour le demi-cercle.` },
      ] },
    { t: String.raw`Passer à l'angle $\alpha$`,
      b: [
        { p: String.raw`Avec la variable $x$, il faudrait intégrer $\dfrac{a\,dx}{(x^2 + a^2)^{3/2}}$, ce qui est pénible. L'angle $\alpha$ simplifie tout. Dans le triangle $OHP$ rectangle en $H$ :` },
        { list: [
          String.raw`$\tan\alpha = \dfrac{HP}{OH} = \dfrac{x}{a}$, donc $x = a\tan\alpha$.`,
          String.raw`Tu dérives par rapport à $\alpha$ (la dérivée de $\tan\alpha$ est $\dfrac{1}{\cos^2\alpha}$) : $dx = \dfrac{a}{\cos^2\alpha}\,d\alpha$.`,
          String.raw`$\cos\alpha = \dfrac{OH}{OP} = \dfrac{a}{PO}$, donc $PO = \dfrac{a}{\cos\alpha}$.`,
        ] },
      ] },
    { t: String.raw`Remplacer dans Biot et Savart et simplifier`,
      b: [
        { p: String.raw`Numérateur : $a\,dx = \dfrac{a^2}{\cos^2\alpha}\,d\alpha$. Dénominateur : $PO^3 = \dfrac{a^3}{\cos^3\alpha}$. Diviser par une fraction, c'est multiplier par son inverse :` },
        { f: String.raw`\frac{a\,dx}{PO^3} = \frac{a^2}{\cos^2\alpha}\,d\alpha\times\frac{\cos^3\alpha}{a^3} = \frac{\cos\alpha}{a}\,d\alpha` },
        { f: String.raw`d\vec B_2 = \frac{\mu_0 I}{4\pi}\times\frac{\cos\alpha}{a}\,d\alpha\,\vec e_z = \frac{\mu_0 I}{4\pi a}\,\cos\alpha\,d\alpha\,\vec e_z` },
      ] },
    { t: String.raw`Bornes et intégration`,
      b: [
        { p: String.raw`Quand $P$ est en $H$ ($x = 0$), $\alpha = 0$. Quand $P$ part à l'infini, la droite $(OP)$ devient presque horizontale : $\alpha$ tend vers $\dfrac{\pi}{2}$. Une primitive de $\cos\alpha$ est $\sin\alpha$.` },
        { f: String.raw`\vec B_2(O) = \frac{\mu_0 I}{4\pi a}\int_0^{\pi/2}\cos\alpha\,d\alpha\;\vec e_z = \frac{\mu_0 I}{4\pi a}\Big[\sin\alpha\Big]_0^{\pi/2}\vec e_z = \frac{\mu_0 I}{4\pi a}\,(1 - 0)\,\vec e_z` },
        { f: String.raw`\vec B_2(O) = \frac{\mu_0 I}{4\pi a}\,\vec e_z` },
      ] },
    { t: String.raw`Contrôle : la moitié d'un fil infini`,
      b: [
        { p: String.raw`Un fil infini à la distance $a$ crée $\dfrac{\mu_0 I}{2\pi a}$. Ici $O$ est en face de l'extrémité $H$ : il ne voit que la moitié du fil, et tu trouves bien la moitié, $\dfrac{\mu_0 I}{4\pi a}$. C'est le résultat du cours pour le demi-fil infini.` },
        { warn: String.raw`Pour le fil infini, $\alpha$ va de $-\dfrac{\pi}{2}$ à $\dfrac{\pi}{2}$. Ici le brin s'arrête en $H$ : $\alpha$ va de $0$ à $\dfrac{\pi}{2}$. Ne recopie pas le résultat du fil infini.` },
      ] },
  ],
  '0.3': [
    { t: String.raw`Le brin du bas : même sens, même norme`,
      b: [
        { svg: figBrinBas, cap: String.raw`Le brin $y = -a$ : le courant repart vers la droite, et $\overrightarrow{PO}$ monte vers $O$.` },
        { p: String.raw`Sur ce brin, le courant va vers les $x$ croissants : $d\vec l = +dx\,\vec e_x$. Le point $P$ est en $(x, -a)$ : $\overrightarrow{PO} = -x\,\vec e_x + a\,\vec e_y$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PO} = (dx)(-x)\,\underbrace{\vec e_x\wedge\vec e_x}_{\vec 0} + (dx)(a)\,\vec e_x\wedge\vec e_y = a\,dx\,\vec e_z` },
        { p: String.raw`Main droite : pouce vers la droite ($d\vec l$), index vers $O$ (en haut à gauche), le majeur pointe encore vers toi. Le courant a changé de sens, mais $\overrightarrow{PO}$ aussi a changé de côté : les deux effets se compensent. Les distances sont les mêmes que pour le brin du haut, donc $\vec B_3 = \vec B_2$.` },
      ] },
    { t: String.raw`Somme des trois contributions`,
      b: [
        { p: String.raw`Les trois champs sont selon $+\vec e_z$ : tu additionnes. D'abord les deux brins : $2\times\dfrac{\mu_0 I}{4\pi a} = \dfrac{\mu_0 I}{2\pi a}$.` },
        { f: String.raw`\vec B(O) = \vec B_1 + 2\,\vec B_2 = \left(\frac{\mu_0 I}{4a} + \frac{\mu_0 I}{2\pi a}\right)\vec e_z` },
        { p: String.raw`Pour factoriser par $\dfrac{\mu_0 I}{4a}$, tu écris $\dfrac{\mu_0 I}{2\pi a} = \dfrac{\mu_0 I}{4a}\times\dfrac{2}{\pi}$ :` },
        { f: String.raw`\vec B(O) = \frac{\mu_0 I}{4a}\left(1 + \frac{2}{\pi}\right)\vec e_z` },
      ] },
    { t: String.raw`Application numérique à la main`,
      b: [
        { p: String.raw`D'abord l'unité : $a = 2\ \mathrm{cm} = 2\cdot 10^{-2}\ \mathrm{m}$. Tu calcules les deux termes séparément, c'est plus simple que la forme factorisée.` },
        { f: String.raw`\frac{\mu_0 I}{4a} = \frac{4\pi\cdot 10^{-7}\times 10}{4\times 2\cdot 10^{-2}} = \frac{4\pi\cdot 10^{-6}}{8\cdot 10^{-2}} = \frac{\pi}{2}\cdot 10^{-4} \approx 1{,}57\cdot 10^{-4}\ \mathrm{T}` },
        { p: String.raw`Pour le second terme, $\dfrac{\mu_0}{2\pi} = \dfrac{4\pi\cdot 10^{-7}}{2\pi} = 2\cdot 10^{-7}$ : le $\pi$ disparaît.` },
        { f: String.raw`\frac{\mu_0 I}{2\pi a} = \frac{2\cdot 10^{-7}\times 10}{2\cdot 10^{-2}} = \frac{2\cdot 10^{-6}}{2\cdot 10^{-2}} = 1{,}0\cdot 10^{-4}\ \mathrm{T}` },
        { f: String.raw`B(O) \approx 1{,}57\cdot 10^{-4} + 1{,}0\cdot 10^{-4} = 2{,}57\cdot 10^{-4} \approx 2{,}6\cdot 10^{-4}\ \mathrm{T}` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { p: String.raw`Ordre de grandeur : quelques $10^{-4}\ \mathrm{T}$, soit environ cinq fois le champ terrestre ($\approx 4{,}7\cdot 10^{-5}\ \mathrm{T}$). C'est raisonnable pour $10\ \mathrm{A}$ à $2\ \mathrm{cm}$. Sens : le courant fait le tour de $O$ dans le sens trigonométrique, et la main droite (doigts enroulés dans le sens du courant) donne un pouce vers toi, $+\vec e_z$.` },
      ] },
  ],
};

// ----- Exercice 2 : deux fils -----
const figFilEnBout = svg(520, 230,
  circ(150, 115, 50, SUN) + circ(150, 115, 80, SUN) +
  head(150, 65, Math.PI, SUN) + head(150, 35, Math.PI, SUN) + head(150, 165, 0, SUN) + head(150, 195, 0, SUN) +
  cOut(150, 115, ACC, 9) +
  ln(158, 110.4, 219.3, 75, C, '5 4') + tx(176, 118, it('r')) +
  dot(219.3, 75, C, 3) + tx(224, 92, it('M')) +
  arr(219.3, 75, 253.9, 55) + tx(258, 54, `${it('e')}${sb('r')}`) +
  arr(219.3, 75, 199.3, 40.4) + tx(193, 34, `${it('e')}${sb('θ')}`, 'end') +
  tx(300, 70, `courant ${it('I')} : sort de la feuille`, 'start', ACC) +
  tx(300, 100, 'pouce droit vers toi :') +
  tx(300, 118, 'les doigts s\'enroulent dans le') +
  tx(300, 136, 'sens trigonométrique') +
  tx(300, 166, `lignes de ${it('B')} : cercles orientés`, 'start', SUN));

const figPlanAntisym = svg(520, 250,
  arr(50, 160, 480, 160) + tx(484, 164, it('x')) +
  ln(260, 195, 260, 20, SUN, '6 4') + tx(268, 24, `trace du plan (${it('Oyz')})`, 'start', SUN) +
  cOut(170, 160, C, 9) + cIn(350, 160, C, 9) +
  tx(170, 188, 'fil 1 : sortant', 'middle') + tx(350, 188, 'fil 2 : entrant', 'middle') +
  darr(186, 132, 334, 132, ACC) + tx(190, 122, 'miroir', 'start', ACC) +
  dot(260, 90, C, 3) + tx(252, 94, it('M'), 'end') +
  arr(260, 90, 260, 48, ACC) + tx(252, 58, it('B'), 'end', ACC) +
  tx(260, 218, `Dans le miroir (${it('Oyz')}), le fil 1 arrive sur le fil 2 en restant sortant.`, 'middle') +
  tx(260, 238, 'Le vrai fil 2 est entrant : plan d\'antisymétrie.', 'middle'));

const figSuperposition = svg(520, 290,
  arr(60, 205, 470, 205) + tx(474, 209, it('x')) + ln(260, 250, 260, 115) +
  ln(170, 205, 260, 115, C, '5 4') + ln(350, 205, 260, 115, C, '5 4') +
  cOut(170, 205, ACC, 9) + cIn(350, 205, SUN, 9) +
  arcp('M194 205 A24 24 0 0 0 170 181', ACC) + head(170, 181, Math.PI, ACC) +
  arcp('M326 205 A24 24 0 0 1 350 181', SUN) + head(350, 181, 0, SUN) +
  sq(260, 115, [-0.707, 0.707], [-0.707, -0.707]) + sq(260, 115, [0.707, 0.707], [0.707, -0.707]) +
  arr(260, 115, 217.6, 72.6, ACC) + tx(210, 68, `${it('B')}${sb('1')}`, 'end', ACC) +
  arr(260, 115, 302.4, 72.6, SUN) + tx(310, 68, `${it('B')}${sb('2')}`, 'start', SUN) +
  ln(217.6, 72.6, 260, 30.2, C, '3 4') + ln(302.4, 72.6, 260, 30.2, C, '3 4') +
  arr(260, 115, 260, 30.2) + tx(268, 28, `${it('B')}(${it('M')}), selon +${it('e')}${sb('y')}`) +
  dot(260, 115, C, 3) + tx(267, 146, it('M')) +
  tx(206, 152, it('r'), 'end') + tx(314, 152, it('r')) +
  tx(215, 222, it('b'), 'middle') + tx(305, 222, it('b'), 'middle') + tx(266, 170, it('y')) + tx(254, 222, it('O'), 'end') +
  tx(170, 244, 'fil 1 (sortant)', 'middle', ACC) + tx(350, 244, 'fil 2 (entrant)', 'middle', SUN) +
  tx(260, 276, `Chaque champ est perpendiculaire à la droite qui joint son fil à ${it('M')}.`, 'middle'));

const figForceElectron = svg(520, 200,
  cOut(60, 120, C, 7) + cIn(240, 120, C, 7) + tx(60, 146, 'fil 1', 'middle') + tx(240, 146, 'fil 2', 'middle') +
  arr(150, 120, 150, 58, ACC) + tx(158, 66, it('B'), 'start', ACC) +
  arr(150, 120, 96, 120, C, '5 4') + tx(118, 110, `${it('v')} ∧ ${it('B')}`, 'middle') +
  arr(150, 120, 204, 120, SUN) + tx(182, 110, it('f'), 'middle', SUN) +
  cOut(150, 120, C, 6) + tx(150, 172, `${it('v')} : sort de la feuille (en ${it('O')})`, 'middle') +
  tx(300, 62, `pouce : ${it('v')} (vers toi)`) +
  tx(300, 84, `index : ${it('B')} (vers le haut)`, 'start', ACC) +
  tx(300, 106, `majeur : ${it('v')} ∧ ${it('B')} (vers la gauche)`) +
  tx(300, 140, `charge négative : ${it('f')} est à l'opposé,`, 'start', SUN) +
  tx(300, 158, `donc vers la droite (+${it('e')}${sb('x')})`, 'start', SUN));

const EXO2 = {
  '1.0': [
    { t: String.raw`La formule, et le repère dans lequel elle est écrite`,
      b: [
        { p: String.raw`C'est un résultat du cours à connaître par cœur. Il s'écrit en coordonnées cylindriques dont l'axe est le fil, orienté dans le sens du courant ; $r$ est la distance du point $M$ au fil.` },
        { f: String.raw`\vec B(M) = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        { p: String.raw`Le champ ne dépend que de $r$ et décroît en $\dfrac{1}{r}$. Il n'a aucune composante le long du fil ni vers le fil.` },
      ] },
    { t: String.raw`Les lignes de champ et leur sens`,
      b: [
        { svg: figFilEnBout, cap: String.raw`Le fil vu en bout, courant vers toi : le champ tourne dans le sens trigonométrique.` },
        { p: String.raw`$\vec B$ est partout selon $\vec e_\theta$, c'est-à-dire tangent au cercle d'axe le fil qui passe par $M$ : les lignes de champ sont des cercles centrés sur le fil, dans les plans perpendiculaires au fil.` },
        { p: String.raw`Sens : main droite, pouce dans le sens du courant, les doigts s'enroulent dans le sens de $\vec B$ (c'est la règle du tire-bouchon). Par le calcul : $\vec e_z\wedge\vec e_r = +\vec e_\theta$. Si le courant entre dans la feuille, tout s'inverse : le champ tourne dans le sens horaire.` },
      ] },
  ],
  '1.1': [
    { t: String.raw`La méthode : chercher les plans qui passent par $M$`,
      b: [
        { p: String.raw`Rappel du cours pour $\vec B$ : il est orthogonal à un plan de symétrie des courants et contenu dans un plan d'antisymétrie. Seuls les plans qui passent par $M$ renseignent sur $\vec B(M)$.` },
        { p: String.raw`Pour reconnaître un plan, imagine un miroir. Un courant parallèle au miroir garde son sens dans l'image ; un courant perpendiculaire au miroir change de sens. Tu compares ensuite l'image aux vrais courants : identiques, c'est un plan de symétrie ; tous opposés, c'est un plan d'antisymétrie.` },
        { p: String.raw`$M(0, y)$ appartient à deux plans simples : $(Oyz)$ et $(Oxy)$.` },
      ] },
    { t: String.raw`Le plan $(Oyz)$`,
      b: [
        { svg: figPlanAntisym, cap: String.raw`Le plan $(Oyz)$ vu en coupe : il passe entre les deux fils et contient $M$.` },
        { p: String.raw`Les fils sont parallèles à ce plan : dans le miroir, leurs courants gardent leur sens. L'image du fil 1 (sortant) se place en $A_2$ et reste sortante. Or le vrai fil en $A_2$ est entrant : l'image est l'opposé de la réalité. De même pour l'image du fil 2.` },
        { p: String.raw`$(Oyz)$ est un plan d'antisymétrie : $\vec B(M)$ est contenu dans ce plan. Il n'a donc pas de composante selon $\vec e_x$.` },
      ] },
    { t: String.raw`Le plan $(Oxy)$`,
      b: [
        { p: String.raw`C'est le plan de la figure. Chaque fil le traverse perpendiculairement : dans ce miroir, chaque fil reste à sa place, mais son courant change de sens. L'image est encore l'opposé de la réalité.` },
        { p: String.raw`$(Oxy)$ est aussi un plan d'antisymétrie : $\vec B(M)$ est contenu dans ce plan. Il n'a donc pas de composante selon $\vec e_z$.` },
      ] },
    { t: String.raw`Conclusion : l'intersection des deux plans`,
      b: [
        { p: String.raw`$\vec B(M)$ est à la fois dans $(Oyz)$ et dans $(Oxy)$ : il est porté par leur droite commune, l'axe $(Oy)$.` },
        { f: String.raw`\vec B(M) = B_y\,\vec e_y` },
        { warn: String.raw`Ne recopie pas les règles de $\vec E$, elles sont inversées. Pour $\vec B$ : plan de symétrie donne « orthogonal », plan d'antisymétrie donne « contenu ».` },
      ] },
  ],
  '1.2': [
    { t: String.raw`L'outil : superposition, avec deux normes égales`,
      b: [
        { p: String.raw`Le champ total est la somme vectorielle des champs des deux fils, chacun donné par la formule du fil infini. La distance de $M$ à chaque fil se lit dans le triangle rectangle $A_1OM$ (Pythagore) :` },
        { f: String.raw`r = A_1M = A_2M = \sqrt{b^2 + y^2} \qquad\Longrightarrow\qquad B_1 = B_2 = \frac{\mu_0 I}{2\pi r}` },
      ] },
    { t: String.raw`Direction et sens de chaque champ`,
      b: [
        { svg: figSuperposition, cap: String.raw`Les deux champs en $M$ : mêmes normes, directions symétriques par rapport à l'axe $(Oy)$.` },
        { list: [
          String.raw`Fil 1, courant vers toi : main droite, pouce vers toi, les doigts tournent dans le sens trigonométrique autour de $A_1$. En $M$, $\vec B_1$ est perpendiculaire à $A_1M$ et pointe en haut à gauche.`,
          String.raw`Fil 2, courant qui s'éloigne de toi : pouce vers la feuille, les doigts tournent dans le sens horaire autour de $A_2$. En $M$, $\vec B_2$ est perpendiculaire à $A_2M$ et pointe en haut à droite.`,
        ] },
      ] },
    { t: String.raw`Composantes de $\vec B_1$ et $\vec B_2$`,
      b: [
        { p: String.raw`Pour le fil 1, le vecteur unitaire qui va du fil vers $M$ est $\vec u_1 = \dfrac{\overrightarrow{A_1M}}{r} = \dfrac{b\,\vec e_x + y\,\vec e_y}{r}$. Le champ est selon $\vec e_z\wedge\vec u_1$ (courant selon $+\vec e_z$). Avec $\vec e_z\wedge\vec e_x = \vec e_y$ et $\vec e_z\wedge\vec e_y = -\vec e_x$ :` },
        { f: String.raw`\vec e_z\wedge\vec u_1 = \frac{b\,\vec e_y - y\,\vec e_x}{r} \qquad\Longrightarrow\qquad \vec B_1 = \frac{\mu_0 I}{2\pi r}\left(-\frac{y}{r}\,\vec e_x + \frac{b}{r}\,\vec e_y\right)` },
        { p: String.raw`Pour le fil 2, $\vec u_2 = \dfrac{\overrightarrow{A_2M}}{r} = \dfrac{-b\,\vec e_x + y\,\vec e_y}{r}$ et le courant est selon $-\vec e_z$ : le champ est selon $(-\vec e_z)\wedge\vec u_2$.` },
        { f: String.raw`(-\vec e_z)\wedge\vec u_2 = -\,\frac{-b\,\vec e_y - y\,\vec e_x}{r} = \frac{y\,\vec e_x + b\,\vec e_y}{r} \qquad\Longrightarrow\qquad \vec B_2 = \frac{\mu_0 I}{2\pi r}\left(+\frac{y}{r}\,\vec e_x + \frac{b}{r}\,\vec e_y\right)` },
        { p: String.raw`Contrôle sur le schéma : $\vec B_1$ a une composante $x$ négative (vers la gauche), $\vec B_2$ une composante $x$ positive, et les deux montent.` },
      ] },
    { t: String.raw`Somme des deux vecteurs`,
      b: [
        { p: String.raw`Selon $\vec e_x$ : $-\dfrac{y}{r} + \dfrac{y}{r} = 0$. Selon $\vec e_y$ : $\dfrac{b}{r} + \dfrac{b}{r} = \dfrac{2b}{r}$.` },
        { f: String.raw`\vec B(M) = \frac{\mu_0 I}{2\pi r}\times\frac{2b}{r}\,\vec e_y = \frac{\mu_0\,I\,b}{\pi\,r^2}\,\vec e_y` },
        { p: String.raw`Tu remplaces $r^2$ par $b^2 + y^2$ :` },
        { f: String.raw`\vec B(M) = \frac{\mu_0\,I\,b}{\pi\,(b^2 + y^2)}\,\vec e_y` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { list: [
          String.raw`Direction : selon $\vec e_y$, comme annoncé par les symétries.`,
          String.raw`Cas $y = 0$ : $B(O) = \dfrac{\mu_0 I}{\pi b} = 2\times\dfrac{\mu_0 I}{2\pi b}$. En $O$, les deux champs sont parallèles et de même sens, ils s'ajoutent simplement.`,
        ] },
        { warn: String.raw`La superposition est vectorielle. Ajouter les deux normes donnerait $\dfrac{\mu_0 I}{\pi r}$, ce qui n'est juste qu'en $O$.` },
      ] },
  ],
  '1.3': [
    { t: String.raw`Le champ en $O$ et sa valeur`,
      b: [
        { p: String.raw`Tu fais $y = 0$ dans le résultat précédent : $b^2 + y^2 = b^2$, et un $b$ se simplifie.` },
        { f: String.raw`\vec B(O) = \frac{\mu_0\,I\,b}{\pi\,b^2}\,\vec e_y = \frac{\mu_0 I}{\pi b}\,\vec e_y` },
        { p: String.raw`Application numérique, avec $b = 1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$. Le $\pi$ de $\mu_0$ se simplifie avec celui du dénominateur :` },
        { f: String.raw`B(O) = \frac{4\pi\cdot 10^{-7}\times 5}{\pi\times 10^{-2}} = \frac{20\cdot 10^{-7}}{10^{-2}} = 20\cdot 10^{-5} = 2\cdot 10^{-4}\ \mathrm{T}` },
      ] },
    { t: String.raw`La force : dessin des trois vecteurs`,
      b: [
        { p: String.raw`Rappel du cours : la partie magnétique de la force de Lorentz est $\vec f = q\,\vec v\wedge\vec B$. Ici $q = -e$, $\vec v = v\,\vec e_z$ (vers toi) et $\vec B = B\,\vec e_y$ (vers le haut de la figure).` },
        { svg: figForceElectron, cap: String.raw`Les trois vecteurs en $O$, dans le plan de coupe $(Oxy)$.` },
        { p: String.raw`Main droite : pouce selon $\vec v$, index selon $\vec B$, le majeur donne $\vec v\wedge\vec B$, vers la gauche ($-\vec e_x$). La charge est négative : la force est à l'opposé, vers la droite.` },
      ] },
    { t: String.raw`Le même résultat par le calcul`,
      b: [
        { p: String.raw`Dans l'ordre $x$, $y$, $z$, $x$, $y$ : $\vec e_x\wedge\vec e_y = \vec e_z$, $\vec e_y\wedge\vec e_z = \vec e_x$, $\vec e_z\wedge\vec e_x = \vec e_y$. Ici l'ordre est inversé : $\vec e_z\wedge\vec e_y = -\vec e_x$.` },
        { f: String.raw`\vec f = (-e)\,v\,B\,(\vec e_z\wedge\vec e_y) = (-e)\,v\,B\,(-\vec e_x) = +\,e\,v\,B\,\vec e_x` },
        { warn: String.raw`Deux signes moins à ne pas oublier : celui de la charge de l'électron et celui de $\vec e_z\wedge\vec e_y$. Ils se compensent.` },
      ] },
    { t: String.raw`Norme, à la main`,
      b: [
        { p: String.raw`$\vec v$ et $\vec B$ sont perpendiculaires : $f = e\,v\,B$. Tu multiplies les nombres d'un côté, les puissances de dix de l'autre : $1{,}6\times 1\times 2 = 3{,}2$ et $10^{-19}\times 10^{6}\times 10^{-4} = 10^{-19+6-4} = 10^{-17}$.` },
        { f: String.raw`f = 1{,}6\cdot 10^{-19}\times 10^{6}\times 2\cdot 10^{-4} = 3{,}2\cdot 10^{-17}\ \mathrm{N}` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { p: String.raw`La force est selon $+\vec e_x$ : l'électron est dévié vers le fil 2. Elle est perpendiculaire à $\vec v$, donc elle ne travaille pas : la norme de la vitesse ne change pas, seule la trajectoire se courbe.` },
      ] },
  ],
  '1.4': [
    { t: String.raw`Près de chaque fil : des cercles orientés`,
      b: [
        { p: String.raw`Très près d'un fil, son champ en $\dfrac{1}{r}$ domine celui de l'autre fil. Les lignes ressemblent donc à des cercles autour de ce fil : sens trigonométrique autour du fil 1 (courant sortant), sens horaire autour du fil 2 (courant entrant), comme à la question 1. Quand on s'éloigne, ces boucles se déforment et se décalent vers l'extérieur, mais elles restent fermées (voir la figure de la correction).` },
      ] },
    { t: String.raw`Entre les fils et sur l'axe $(Oy)$`,
      b: [
        { list: [
          String.raw`Sur l'axe $(Oy)$, on a montré que $\vec B = B_y\,\vec e_y$ avec $B_y \gt 0$ : le champ est tangent à l'axe en chaque point. L'axe $(Oy)$ est donc une ligne de champ, orientée vers les $y$ croissants.`,
          String.raw`Entre les fils, les deux champs ont le même sens (vers le haut) et s'ajoutent : le champ y est le plus fort, les lignes y sont resserrées.`,
          String.raw`Deux lignes de champ ne se coupent jamais : les boucles du fil 1 restent à gauche de l'axe, celles du fil 2 à droite.`,
        ] },
      ] },
    { t: String.raw`Loin des fils : $y \gg b$`,
      b: [
        { p: String.raw`Dans $b^2 + y^2$, le terme $b^2$ devient négligeable devant $y^2$ : $b^2 + y^2 \approx y^2$.` },
        { f: String.raw`B(M) = \frac{\mu_0\,I\,b}{\pi\,(b^2 + y^2)} \approx \frac{\mu_0\,I\,b}{\pi\,y^2}` },
        { p: String.raw`Le champ décroît en $\dfrac{1}{y^2}$, plus vite que celui d'un fil seul (en $\dfrac{1}{r}$). Vus de loin, les deux courants opposés sont presque au même endroit et leurs champs se compensent presque.` },
      ] },
  ],
};

// ----- Exercice 3 : tube -----
const figTubeSym = svg(600, 250,
  circ(140, 125, 42) + circ(140, 125, 88) + dot(140, 125, C, 2) + tx(132, 141, it('O'), 'end') +
  ln(20, 125, 300, 125, SUN, '6 4') + tx(308, 129, `plan Π : contient (${it('Oz')}) et ${it('M')}`, 'start', SUN) +
  ln(181.8, 75.2, 265, 125, C, '3 4') + ln(181.8, 174.8, 265, 125, C, '3 4') +
  cOut(181.8, 75.2, ACC, 6) + cOut(181.8, 174.8, ACC, 6) +
  tx(172, 66, it('P'), 'end', ACC) + tx(172, 194, `${it('P')}'`, 'end', ACC) +
  arr(265, 125, 290.7, 82.1) + tx(296, 84, it('dB')) +
  arr(265, 125, 239.3, 82.1) + tx(236, 76, `${it('dB')}'`, 'end') +
  arr(265, 125, 265, 39.2, ACC) + tx(272, 40, `${it('B')}(${it('M')}), selon ${it('e')}${sb('θ')}`, 'start', ACC) +
  dot(265, 125, C, 3) + tx(270, 143, it('M')) +
  tx(330, 186, `${it('P')} et ${it('P')}' : même courant sortant`, 'start', ACC) +
  tx(330, 206, 'composantes dans le plan : opposées') +
  tx(330, 226, 'composantes perpendiculaires : ajoutées'));

const figTubeContours = svg(600, 264,
  circ(150, 132, 50) + circ(150, 132, 100) +
  ring(150, 132, 62, 6, Math.PI / 6).map((p) => cOut(p[0], p[1], ACC, 5)).join('') +
  ring(150, 132, 88, 8, Math.PI / 8).map((p) => cOut(p[0], p[1], ACC, 5)).join('') +
  circ(150, 132, 28, SUN, '6 4') + circ(150, 132, 75, SUN, '6 4') + circ(150, 132, 122, SUN, '6 4') +
  head(146, 104, Math.PI, SUN) + head(146, 57, Math.PI, SUN) + head(146, 10, Math.PI, SUN) +
  ln(176, 122, 300, 62) + tx(306, 66, `${it('r')} inférieur à ${it('R')}${sb('1')} : aucun courant enlacé`) +
  ln(225, 132, 300, 122) + tx(306, 126, `dans le métal : couronne de ${it('R')}${sb('1')} à ${it('r')}`) +
  ln(272, 136, 300, 182) + tx(306, 186, `${it('r')} supérieur à ${it('R')}${sb('2')} : tout le courant ${it('I')}`) +
  tx(306, 26, `courant vers toi : compté positivement`, 'start', ACC) +
  tx(306, 236, `contours parcourus dans le sens de ${it('e')}${sb('θ')}`, 'start', SUN));

const figCoaxial = svg(600, 244,
  circ(140, 122, 50) + circ(140, 122, 95) +
  ring(140, 122, 72, 8, Math.PI / 8).map((p) => cOut(p[0], p[1], ACC, 5)).join('') +
  cIn(140, 122, SUN, 7) +
  circ(140, 122, 28, C, '6 4') + circ(140, 122, 112, C, '6 4') +
  head(136, 94, Math.PI) + head(136, 10, Math.PI) +
  ln(160, 102, 300, 52) + tx(306, 48, 'contour dans la cavité :') + tx(306, 66, `il enlace −${it('I')} (fil central, entrant)`, 'start', SUN) +
  ln(252, 122, 300, 140) + tx(306, 136, 'contour extérieur :') + tx(306, 154, `il enlace −${it('I')} + ${it('I')} = 0`) +
  tx(306, 206, `tube : +${it('I')} réparti dans le métal (sortant)`, 'start', ACC) +
  tx(306, 226, `sens de parcours : celui de ${it('e')}${sb('θ')}`));

const EXO3 = {
  '2.0': [
    { t: String.raw`Ce que relie $j$ à $I$`,
      b: [
        { p: String.raw`Rappel : l'intensité $I$ est le flux de la densité de courant $\vec j$ à travers une section du conducteur. Ici $\vec j$ est uniforme et perpendiculaire à la section (il est selon $\vec e_z$) : le flux se réduit à un produit.` },
        { f: String.raw`I = j\times S_{\text{métal}}` },
      ] },
    { t: String.raw`L'aire traversée par le courant`,
      b: [
        { p: String.raw`Le courant ne passe que dans le métal, c'est-à-dire dans la couronne comprise entre les rayons $R_1$ et $R_2$. Son aire est celle du grand disque moins celle de la cavité : $\pi R_2^2 - \pi R_1^2 = \pi\,(R_2^2 - R_1^2)$.` },
        { f: String.raw`I = j\,\pi\,(R_2^2 - R_1^2) \qquad\Longleftrightarrow\qquad j = \frac{I}{\pi\,(R_2^2 - R_1^2)}` },
        { warn: String.raw`La section n'est pas $\pi R_2^2$ : la cavité ne transporte aucun courant. Contrôle d'unité : $j$ est en $\mathrm{A\cdot m^{-2}}$.` },
      ] },
  ],
  '2.1': [
    { t: String.raw`Un plan de symétrie passant par $M$ donne la direction`,
      b: [
        { svg: figTubeSym, cap: String.raw`Vue en coupe. Le plan $\Pi$ contient l'axe du tube et le point $M$ ; il est vu par la tranche.` },
        { p: String.raw`Prends le plan $\Pi$ qui contient l'axe $(Oz)$ et $M$. Tous les courants sont selon $\vec e_z$, donc parallèles à $\Pi$ : dans le miroir, ils gardent leur sens. Et l'image du tube est le tube lui-même. Image et réalité coïncident : $\Pi$ est un plan de symétrie des courants.` },
        { p: String.raw`$\vec B(M)$ est orthogonal à un plan de symétrie. Or $\Pi$ contient $\vec e_r$ et $\vec e_z$ : le seul vecteur de base qui lui est perpendiculaire est $\vec e_\theta$. Donc $\vec B(M)$ est porté par $\vec e_\theta$. Le schéma le montre sur deux fils de courant symétriques $P$ et $P'$.` },
      ] },
    { t: String.raw`Contrôle avec un plan d'antisymétrie`,
      b: [
        { p: String.raw`Le plan perpendiculaire à l'axe passant par $M$ (le plan de la coupe) est traversé perpendiculairement par tous les courants : dans ce miroir, ils changent tous de sens. C'est un plan d'antisymétrie, et $\vec B(M)$ est contenu dedans : pas de composante selon $\vec e_z$. C'est cohérent avec $\vec e_\theta$. Un seul plan de symétrie suffisait.` },
      ] },
    { t: String.raw`Invariances : de quelles variables dépend $B$`,
      b: [
        { list: [
          String.raw`Le tube est infini : si tu le translates le long de $(Oz)$, rien ne change. $B$ ne dépend pas de $z$.`,
          String.raw`Si tu fais tourner le tube autour de $(Oz)$, rien ne change non plus. $B$ ne dépend pas de $\theta$.`,
        ] },
        { f: String.raw`\vec B(M) = B_\theta(r)\,\vec e_\theta` },
      ] },
    { t: String.raw`Peut-on utiliser le théorème d'Ampère ?`,
      b: [
        { p: String.raw`Critère du cours : $\vec B$ doit avoir une seule composante, qui dépend d'une variable différente de sa direction. C'est le cas de $B_\theta(r)$. Le long d'un cercle d'axe $(Oz)$ et de rayon $r$, le champ est alors tangent au cercle et de norme constante : la circulation sera un simple produit. Le théorème d'Ampère est utilisable, avec ce cercle comme contour.` },
      ] },
  ],
  '2.2': [
    { t: String.raw`Le contour d'Ampère et son sens de parcours`,
      b: [
        { p: String.raw`Rappel : $\displaystyle\oint_{\Gamma}\vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}$. Tu prends pour $\Gamma$ le cercle d'axe $(Oz)$ et de rayon $r$ qui passe par $M$, et tu choisis de le parcourir dans le sens de $\vec e_\theta$ (sens trigonométrique sur la figure).` },
        { svg: figTubeContours, cap: String.raw`Les trois positions possibles du contour (en pointillés) : dans la cavité, dans le métal, à l'extérieur.` },
        { p: String.raw`Ce choix fixe le signe des courants. Main droite : enroule les doigts dans le sens de parcours, le pouce donne le sens positif. Ici le pouce pointe vers toi, selon $+\vec e_z$ : le courant du tube est compté positivement.` },
      ] },
    { t: String.raw`La circulation, valable dans les trois zones`,
      b: [
        { p: String.raw`Sur le cercle, $d\vec l = r\,d\theta\,\vec e_\theta$. Donc $\vec B\cdot d\vec l = B_\theta(r)\,r\,d\theta$. Sur tout le cercle, $r$ est constant, donc $B_\theta(r)$ aussi : il sort de l'intégrale.` },
        { f: String.raw`\oint_\Gamma \vec B\cdot d\vec l = B_\theta(r)\,r\int_0^{2\pi} d\theta = B_\theta(r)\times 2\pi r` },
        { p: String.raw`Il reste à compter le courant qui traverse le disque de rayon $r$ limité par le contour, zone par zone.` },
      ] },
    { t: String.raw`Zone $r \lt R_1$ : la cavité`,
      b: [
        { p: String.raw`Le disque de rayon $r$ est tout entier dans la cavité vide : aucun courant ne le traverse.` },
        { f: String.raw`B_\theta(r)\times 2\pi r = \mu_0\times 0 \quad\Longrightarrow\quad \vec B = \vec 0` },
      ] },
    { t: String.raw`Zone $R_1 \lt r \lt R_2$ : dans le métal`,
      b: [
        { p: String.raw`Le disque de rayon $r$ ne coupe le métal que sur la couronne comprise entre $R_1$ et $r$, d'aire $\pi\,(r^2 - R_1^2)$. Avec $\vec j$ uniforme, le courant enlacé est $j$ fois cette aire. Tu remplaces ensuite $j$ par $\dfrac{I}{\pi\,(R_2^2 - R_1^2)}$ : les $\pi$ se simplifient.` },
        { f: String.raw`I_{\text{enlacé}} = j\,\pi\,(r^2 - R_1^2) = I\,\frac{r^2 - R_1^2}{R_2^2 - R_1^2}` },
        { p: String.raw`Tu égalises avec la circulation et tu divises par $2\pi r$ :` },
        { f: String.raw`B_\theta(r)\times 2\pi r = \mu_0\,I\,\frac{r^2 - R_1^2}{R_2^2 - R_1^2} \quad\Longrightarrow\quad \vec B = \frac{\mu_0 I}{2\pi r}\,\frac{r^2 - R_1^2}{R_2^2 - R_1^2}\,\vec e_\theta` },
        { warn: String.raw`Le courant enlacé ne commence qu'à $R_1$ : c'est $j\,\pi\,(r^2 - R_1^2)$, pas $j\,\pi r^2$.` },
      ] },
    { t: String.raw`Zone $r \gt R_2$ : à l'extérieur`,
      b: [
        { p: String.raw`Le disque contient toute la section du tube : tout le courant est enlacé, et agrandir $r$ n'ajoute rien.` },
        { f: String.raw`B_\theta(r)\times 2\pi r = \mu_0\,I \quad\Longrightarrow\quad \vec B = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        { p: String.raw`C'est le champ d'un fil infini placé sur l'axe : vu de l'extérieur, le tube se comporte comme un fil.` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { p: String.raw`Cas limite $R_1 = 0$ (cylindre plein de rayon $R_2$) : l'expression dans le métal devient $\dfrac{\mu_0 I}{2\pi r}\times\dfrac{r^2}{R_2^2} = \dfrac{\mu_0 I\,r}{2\pi R_2^2}$. C'est bien le résultat du cours pour le fil cylindrique plein. Le sens est bon aussi : $B_\theta \gt 0$, le champ tourne dans le sens trigonométrique autour d'un courant qui vient vers toi.` },
      ] },
  ],
  '2.3': [
    { t: String.raw`Continuité en $r = R_1$`,
      b: [
        { p: String.raw`Tu fais $r = R_1$ dans l'expression du métal : le numérateur $r^2 - R_1^2$ vaut $0$, donc $B = 0$. Du côté de la cavité, $B = 0$ aussi. Les deux valeurs sont égales : le champ est continu en $R_1$.` },
      ] },
    { t: String.raw`Continuité en $r = R_2$`,
      b: [
        { p: String.raw`Tu fais $r = R_2$ dans l'expression du métal : la fraction $\dfrac{r^2 - R_1^2}{R_2^2 - R_1^2}$ vaut $1$.` },
        { f: String.raw`B(R_2^-) = \frac{\mu_0 I}{2\pi R_2}\times 1 = \frac{\mu_0 I}{2\pi R_2} = B(R_2^+)` },
        { p: String.raw`Le champ est continu en $R_2$. C'est attendu : le courant est réparti en volume, donc le courant enlacé augmente progressivement quand $r$ grandit, sans saut.` },
      ] },
    { t: String.raw`Sens de variation et maximum`,
      b: [
        { p: String.raw`Dans le métal, tu sépares la partie qui dépend de $r$ : $\dfrac{r^2 - R_1^2}{r} = r - \dfrac{R_1^2}{r}$. Quand $r$ augmente, $r$ augmente et $\dfrac{R_1^2}{r}$ diminue : la différence augmente. $B$ croît donc de $0$ (en $R_1$) à $\dfrac{\mu_0 I}{2\pi R_2}$ (en $R_2$).` },
        { p: String.raw`À l'extérieur, $B = \dfrac{\mu_0 I}{2\pi r}$ décroît en $\dfrac{1}{r}$. Le maximum est donc à la surface extérieure du tube :` },
        { f: String.raw`B_{\max} = B(R_2) = \frac{\mu_0 I}{2\pi R_2}` },
        { p: String.raw`Pour le tracé (figure de la correction) : un palier à zéro jusqu'à $R_1$, une montée jusqu'à $R_2$, puis une branche en $\dfrac{1}{r}$, sans aucun saut.` },
      ] },
  ],
  '2.4': [
    { t: String.raw`Ce qui change et ce qui ne change pas`,
      b: [
        { svg: figCoaxial, cap: String.raw`Le câble coaxial en coupe : fil central entrant (croix), tube sortant (points), et les deux contours utiles.` },
        { p: String.raw`Le fil ajouté est sur l'axe : tout plan contenant $(Oz)$ reste un plan de symétrie, et les invariances selon $z$ et $\theta$ sont conservées. On garde donc $\vec B = B_\theta(r)\,\vec e_\theta$, le même contour circulaire orienté selon $\vec e_\theta$, et la même circulation $B_\theta(r)\times 2\pi r$. Seul le courant enlacé change.` },
      ] },
    { t: String.raw`Dans la cavité : $0 \lt r \lt R_1$`,
      b: [
        { p: String.raw`Le contour n'entoure que le fil central. Son courant est selon $-\vec e_z$, alors que le sens positif est $+\vec e_z$ : il compte négativement, $I_{\text{enlacé}} = -I$.` },
        { f: String.raw`B_\theta(r)\times 2\pi r = -\mu_0\,I \quad\Longrightarrow\quad \vec B = -\frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        { p: String.raw`Le signe moins a un sens physique : le champ tourne dans le sens horaire. Main droite : pouce selon le courant du fil central (il s'éloigne de toi), les doigts s'enroulent bien dans le sens horaire. C'est le champ du fil central seul, puisque le tube ne crée rien dans sa cavité.` },
      ] },
    { t: String.raw`À l'extérieur : $r \gt R_2$`,
      b: [
        { p: String.raw`Le contour entoure le fil central ($-I$) et tout le tube ($+I$). La somme algébrique est nulle.` },
        { f: String.raw`B_\theta(r)\times 2\pi r = \mu_0\,(-I + I) = 0 \quad\Longrightarrow\quad \vec B = \vec 0` },
        { p: String.raw`C'est le résultat du cours pour le câble coaxial : aucun champ magnétique à l'extérieur, parce que le courant aller et le courant retour se compensent exactement.` },
      ] },
  ],
};

// ----- Exercice 4 : solénoïdes -----
const spires = (zy, R, c, x0 = 70, x1 = 520) => {
  let s = '';
  for (let x = x0; x <= x1; x += 30) s += cOut(x, zy - R, c, 5) + cIn(x, zy + R, c, 5);
  return s;
};

const figSoleSym = svg(600, 250,
  arr(25, 125, 575, 125) + tx(579, 129, it('z')) + spires(125, 55, ACC) +
  ln(295, 34, 295, 198, SUN, '6 4') +
  tx(295, 22, `plan Π : perpendiculaire à l'axe, passant par ${it('M')}`, 'middle', SUN) +
  darr(222, 50, 368, 50) + tx(232, 42, 'miroir') +
  dot(295, 100, C, 3) + tx(287, 96, it('M'), 'end') +
  arr(295, 100, 352, 100) + tx(358, 104, `${it('B')}(${it('M')})`) +
  tx(300, 220, 'Le miroir Π envoie chaque spire sur une autre spire, avec le même sens de courant :', 'middle') +
  tx(300, 240, `Π est un plan de symétrie, ${it('B')}(${it('M')}) lui est perpendiculaire.`, 'middle'));

const figSoleContour = svg(600, 270,
  arr(25, 150, 575, 150) + tx(579, 154, it('z')) + spires(150, 60, ACC) +
  path([[235, 125], [355, 125], [355, 50], [235, 50], [235, 125]], SUN, '6 4') +
  head(302, 125, 0, SUN) + head(355, 70, -Math.PI / 2, SUN) + head(288, 50, Math.PI, SUN) + head(235, 78, Math.PI / 2, SUN) +
  tx(229, 129, it('A'), 'end') + tx(361, 129, it('B')) + tx(361, 48, it('C')) + tx(229, 48, it('D'), 'end') +
  tx(295, 142, it('L'), 'middle') +
  arr(90, 178, 150, 178) + tx(156, 182, `${it('B')} = ${it('B')}${sb('z')}(${it('r')}) ${it('e')}${sb('z')}`) +
  tx(470, 44, `extérieur : ${it('B')} = 0`, 'middle') +
  tx(300, 244, `Sens ${it('A')}, ${it('B')}, ${it('C')}, ${it('D')} : la main droite donne un pouce vers toi.`, 'middle') +
  tx(300, 262, 'Les courants sortants (points) sont donc comptés positivement.', 'middle'));

const figSoleZones = svg(600, 262,
  arr(25, 130, 575, 130) + tx(579, 134, it('z')) + spires(130, 45, ACC) + spires(130, 100, SUN) +
  tx(545, 89, `${it('S')}${sb('1')}`, 'start', ACC) + tx(545, 34, `${it('S')}${sb('2')}`, 'start', SUN) +
  arr(150, 110, 230, 110, ACC) + tx(240, 114, `${it('B')}${sb('1')} (créé par ${it('S')}${sb('1')})`, 'start', ACC) +
  arr(150, 152, 230, 152, SUN) + tx(240, 156, `${it('B')}${sb('2')} (créé par ${it('S')}${sb('2')})`, 'start', SUN) +
  arr(150, 58, 230, 58, SUN) + tx(240, 62, `${it('B')}${sb('2')} seul`, 'start', SUN) +
  arr(150, 203, 230, 203, SUN) + tx(240, 207, `${it('B')}${sb('2')} seul`, 'start', SUN) +
  tx(300, 14, 'extérieur : champ nul', 'middle') + tx(300, 256, 'extérieur : champ nul', 'middle'));

const EXO4 = {
  '3.0': [
    { t: String.raw`Le modèle et le repère`,
      b: [
        { p: String.raw`Les spires sont jointives : tu remplaces l'enroulement par un empilement de spires circulaires planes, toutes perpendiculaires à l'axe $(Oz)$. Tu travailles en coordonnées cylindriques $(r, \theta, z)$ d'axe $(Oz)$ ; le courant de chaque spire est selon $\vec e_\theta$.` },
      ] },
    { t: String.raw`Un plan de symétrie passant par $M$`,
      b: [
        { svg: figSoleSym, cap: String.raw`Coupe par un plan contenant l'axe : points pour le courant sortant, croix pour le courant entrant.` },
        { p: String.raw`Prends le plan $\Pi$ perpendiculaire à l'axe et passant par $M$. Les courants des spires sont parallèles à $\Pi$ : dans le miroir, ils gardent leur sens. Comme le solénoïde est infini, il y a autant de spires de chaque côté et l'image de l'ensemble est l'ensemble lui-même. $\Pi$ est un plan de symétrie des courants.` },
        { p: String.raw`$\vec B(M)$ est orthogonal à $\Pi$. Or $\Pi$ contient $\vec e_r$ et $\vec e_\theta$ : le seul vecteur de base perpendiculaire est $\vec e_z$. Donc $\vec B(M)$ est porté par $\vec e_z$.` },
      ] },
    { t: String.raw`Contrôle avec un plan d'antisymétrie`,
      b: [
        { p: String.raw`Le plan qui contient l'axe et $M$ (le plan de la coupe) est traversé perpendiculairement par le courant de chaque spire : dans ce miroir, chaque spire reste en place mais son courant change de sens. C'est un plan d'antisymétrie, et $\vec B(M)$ est contenu dedans : pas de composante selon $\vec e_\theta$. C'est cohérent avec $\vec e_z$.` },
      ] },
    { t: String.raw`Invariances et conclusion`,
      b: [
        { list: [
          String.raw`Solénoïde infini : une translation le long de $(Oz)$ ne change rien. $B$ ne dépend pas de $z$.`,
          String.raw`Une rotation autour de $(Oz)$ ne change rien. $B$ ne dépend pas de $\theta$.`,
        ] },
        { f: String.raw`\vec B(M) = B_z(r)\,\vec e_z` },
      ] },
  ],
  '3.1': [
    { t: String.raw`Le contour et son sens de parcours`,
      b: [
        { p: String.raw`Le champ est $B_z(r)\,\vec e_z$ : il faut un contour avec des côtés parallèles à l'axe (où $\vec B$ est parallèle à $d\vec l$) et des côtés perpendiculaires (où $\vec B\cdot d\vec l = 0$). C'est le rectangle $ABCD$, à cheval sur l'enroulement, parcouru dans le sens $A$, $B$, $C$, $D$.` },
        { svg: figSoleContour, cap: String.raw`Le rectangle d'Ampère : $AB$ à l'intérieur, $CD$ à l'extérieur, de longueur $L$.` },
      ] },
    { t: String.raw`La circulation, côté par côté`,
      b: [
        { list: [
          String.raw`$AB$ : $d\vec l = dz\,\vec e_z$, donc $\vec B\cdot d\vec l = B_z(r)\,dz$. Tout le côté est à la même distance $r$ de l'axe, $B_z(r)$ est constant : la circulation vaut $B_z(r)\times L$.`,
          String.raw`$BC$ et $DA$ : $d\vec l$ est selon $\vec e_r$. Dans la partie intérieure, $\vec e_z\cdot\vec e_r = 0$ ; dans la partie extérieure, $\vec B = \vec 0$. La circulation est nulle.`,
          String.raw`$CD$ : il est à l'extérieur, où le champ est nul (admis par l'énoncé). La circulation est nulle.`,
        ] },
        { f: String.raw`\oint_{ABCD}\vec B\cdot d\vec l = B_z(r)\,L + 0 + 0 + 0 = B_z(r)\,L` },
      ] },
    { t: String.raw`Le courant enlacé, avec son signe`,
      b: [
        { p: String.raw`Il y a $n_1$ spires par mètre : sur la longueur $L$, le rectangle est traversé par $n_1 L$ fils, chacun parcouru par $I_1$.` },
        { p: String.raw`Signe : main droite, doigts enroulés dans le sens $A$, $B$, $C$, $D$ (sens trigonométrique sur la figure), le pouce pointe vers toi. Les courants qui traversent le rectangle sortent de la feuille, vers toi aussi : ils sont comptés positivement.` },
        { f: String.raw`I_{\text{enlacé}} = +\,n_1\,L\,I_1` },
        { warn: String.raw`Le courant enlacé n'est pas $I_1$ : le même courant traverse le rectangle une fois par spire, soit $n_1 L$ fois.` },
      ] },
    { t: String.raw`Égaliser et isoler $B$`,
      b: [
        { p: String.raw`Tu écris le théorème d'Ampère, puis tu divises par $L$ des deux côtés.` },
        { f: String.raw`B_z(r)\,L = \mu_0\,n_1\,L\,I_1 \quad\Longrightarrow\quad B_z(r) = \mu_0\,n_1\,I_1 \quad\Longrightarrow\quad \vec B = \mu_0\,n_1\,I_1\,\vec e_z` },
      ] },
    { t: String.raw`Le champ dépend-il de $r$ ? Contrôle du sens`,
      b: [
        { p: String.raw`Le résultat ne contient pas $r$. Tu peux rapprocher ou éloigner $AB$ de l'axe, tant qu'il reste à l'intérieur : le courant enlacé ne change pas, donc $B_z$ non plus. Le champ est uniforme à l'intérieur du solénoïde.` },
        { p: String.raw`Sens : main droite, doigts enroulés dans le sens du courant des spires (selon $+\vec e_\theta$), le pouce donne $\vec B$, selon $+\vec e_z$. C'est cohérent avec le signe trouvé.` },
      ] },
  ],
  '3.2': [
    { t: String.raw`Le champ de chaque solénoïde seul`,
      b: [
        { p: String.raw`Tu utilises le principe de superposition : le champ total est la somme des champs que chaque solénoïde créerait seul. La démonstration précédente s'applique à $S_2$ en remplaçant $n_1$, $I_1$, $R_1$ par $n_2$, $I_2$, $R_2$ (son courant tourne aussi selon $+\vec e_\theta$).` },
        { list: [
          String.raw`$S_1$ seul : $\mu_0\,n_1\,I_1\,\vec e_z$ pour $r \lt R_1$, et $\vec 0$ pour $r \gt R_1$.`,
          String.raw`$S_2$ seul : $\mu_0\,n_2\,I_2\,\vec e_z$ pour $r \lt R_2$, et $\vec 0$ pour $r \gt R_2$.`,
        ] },
      ] },
    { t: String.raw`Addition zone par zone`,
      b: [
        { svg: figSoleZones, cap: String.raw`Dans chaque zone, tu ne gardes que les solénoïdes à l'intérieur desquels tu te trouves.` },
        { list: [
          String.raw`$r \lt R_1$ : tu es à l'intérieur des deux solénoïdes. $\vec B = \mu_0\,n_1\,I_1\,\vec e_z + \mu_0\,n_2\,I_2\,\vec e_z = \mu_0\,(n_1 I_1 + n_2 I_2)\,\vec e_z$.`,
          String.raw`$R_1 \lt r \lt R_2$ : tu es à l'extérieur de $S_1$ et à l'intérieur de $S_2$. $\vec B = \vec 0 + \mu_0\,n_2\,I_2\,\vec e_z = \mu_0\,n_2\,I_2\,\vec e_z$.`,
          String.raw`$r \gt R_2$ : tu es à l'extérieur des deux. $\vec B = \vec 0$.`,
        ] },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { p: String.raw`Si tu coupes $S_2$ ($I_2 = 0$), tu retrouves le champ de $S_1$ seul dans les trois zones. Les deux champs sont colinéaires (tous deux selon $\vec e_z$) : ici, additionner les vecteurs revient à additionner les composantes $B_z$, avec leur signe.` },
      ] },
  ],
  '3.3': [
    { t: String.raw`Norme du champ de $S_1$, à la main`,
      b: [
        { p: String.raw`Tu regroupes les nombres : $4\times 1000\times 2 = 8000 = 8\cdot 10^{3}$, puis $10^{3}\times 10^{-7} = 10^{-4}$.` },
        { f: String.raw`B_1 = \mu_0\,n_1\,I_1 = 4\pi\cdot 10^{-7}\times 1000\times 2 = 8\pi\cdot 10^{-4}\ \mathrm{T}` },
        { p: String.raw`Avec $\pi \approx 3{,}14$ : $8\times 3{,}14 = 25{,}1$.` },
        { f: String.raw`B_1 \approx 25{,}1\cdot 10^{-4} \approx 2{,}5\cdot 10^{-3}\ \mathrm{T} = 2{,}5\ \mathrm{mT}` },
      ] },
    { t: String.raw`Annuler le champ au centre : sens et valeur de $I_2$`,
      b: [
        { p: String.raw`Dans la zone $r \lt R_1$, le champ est la somme de celui de $S_1$ (selon $+\vec e_z$) et de celui de $S_2$. Pour que la somme soit nulle, le champ de $S_2$ doit être selon $-\vec e_z$ : son courant doit tourner en sens inverse, selon $-\vec e_\theta$ (main droite : doigts dans le sens du courant, pouce vers $-\vec e_z$).` },
        { p: String.raw`Les normes doivent être égales : $\mu_0\,n_2\,I_2 = \mu_0\,n_1\,I_1$. Tu simplifies par $\mu_0$ et tu isoles $I_2$.` },
        { f: String.raw`I_2 = \frac{n_1\,I_1}{n_2} = \frac{1000\times 2}{500} = \frac{2000}{500} = 4\ \mathrm{A}` },
      ] },
    { t: String.raw`Contrôle : ce qui reste entre les deux solénoïdes`,
      b: [
        { p: String.raw`$S_2$ a deux fois moins de spires par mètre : il lui faut un courant deux fois plus grand, c'est logique. Entre $R_1$ et $R_2$, seul $S_2$ crée un champ : $-\mu_0\,n_2\,I_2\,\vec e_z$, de norme $4\pi\cdot 10^{-7}\times 500\times 4 = 8\pi\cdot 10^{-4} \approx 2{,}5\ \mathrm{mT}$. Le champ n'est annulé que dans la zone centrale.` },
      ] },
  ],
};

export default {
  'em-td5': {
    ...EXO1,
    ...EXO2,
    ...EXO3,
    ...EXO4,
  },
};

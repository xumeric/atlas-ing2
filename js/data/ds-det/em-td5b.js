// Détail pas à pas du second sujet sur le TD5 (champ magnétique).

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
// Arc de cercle, angles en degrés, sens trigonométrique à l'écran (y vers le haut). hd : pointe de flèche au bout.
const arc = (cx, cy, r, a0, a1, c = C, dash = '', hd = false) => {
  const p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const s = a1 > a0 ? 1 : -1, t = a1 * Math.PI / 180;
  return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${n1(x1)} ${n1(y1)}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` +
    (hd ? head(x1, y1, Math.atan2(-s * Math.cos(t), -s * Math.sin(t)), c) : '');
};
const cOut = (x, y, c = C, r = 7) => circ(x, y, r, c) + dot(x, y, c, 1.6);
const cIn = (x, y, c = C, r = 7) => { const d = r * 0.7; return circ(x, y, r, c) + ln(x - d, y - d, x + d, y + d, c) + ln(x - d, y + d, x + d, y - d, c); };
const er = `${it('e')}${sb('r')}`, eth = `${it('e')}${sb('θ')}`, ez = `${it('e')}${sb('z')}`;

// ---------- Exercice 1 ----------
// Vue de dessus : le fil vient vers le lecteur, le plan de symétrie est vu par la tranche.
const figPlanFil = svg(520, 250,
  tx(20, 26, `trait jaune pointillé : plan (${it('M')}, ${er}, ${ez}), vu par la tranche`, 'start', SUN) +
  ln(30, 140, 490, 140, SUN, '6 5') +
  cOut(150, 140, ACC) + tx(150, 166, `fil : ${it('I')} vient vers toi`, 'middle', ACC) +
  arc(150, 140, 180, -22, 22, C, '2 5') +
  dot(330, 140) + tx(322, 160, it('M'), 'end') +
  arr(330, 140, 392, 140) + tx(396, 158, er) +
  arr(330, 140, 330, 68, SUN) + tx(340, 76, `${it('B')}(${it('M')}), selon ${eth}`, 'start', SUN) +
  ln(330, 128, 342, 128) + ln(342, 128, 342, 140));

// Vue de face : les trois vecteurs du produit vectoriel de Biot et Savart.
const figTroisVect = svg(520, 300,
  arr(120, 285, 120, 18, C, '4 4') + tx(130, 24, it('z')) +
  ln(120, 250, 120, 50, ACC) + dot(120, 250, ACC) + tx(108, 255, it('A'), 'end') + dot(120, 50, ACC) + tx(108, 54, it('B'), 'end') +
  dot(120, 170) + tx(108, 186, it('H'), 'end') +
  ln(120, 170, 322, 170) + tx(225, 188, it('r'), 'middle') +
  dot(120, 110, ACC) + tx(108, 122, it('P'), 'end') +
  arr(122, 110, 122, 72, SUN) + tx(134, 84, `${it('dl')} = ${it('dz')} ${ez}`, 'start', SUN) +
  darr(84, 112, 84, 168) + tx(76, 144, it('z'), 'end') +
  arr(120, 110, 322, 167.7) + tx(232, 128, it('PM')) +
  arc(330, 170, 90, 180, 164.1) + tx(222, 162, 'α') +
  cIn(330, 170, SUN, 8) + tx(330, 196, it('M'), 'middle') +
  tx(346, 152, `${it('dB')} : entre dans la feuille`, 'start', SUN) +
  arr(340, 170, 400, 170) + tx(404, 174, er) +
  ln(120, 158, 132, 158) + ln(132, 158, 132, 170));

// Spire carrée : un côté vu depuis le centre.
const figCarre = svg(400, 300,
  rect(100, 50, 200, 200, ACC) +
  head(256, 250, 0, ACC) + head(300, 140, -Math.PI / 2, ACC) + head(190, 50, Math.PI, ACC) + head(100, 160, Math.PI / 2, ACC) +
  tx(200, 40, it('I'), 'middle', ACC) +
  tx(92, 268, it('A'), 'end') + tx(308, 268, it('B')) +
  ln(200, 150, 100, 250, C, '5 4') + ln(200, 150, 300, 250, C, '5 4') + ln(200, 157, 200, 250) +
  dot(200, 250) + tx(192, 243, it('H'), 'end') + tx(207, 232, it('a')) +
  arc(200, 150, 40, -135, -90) + arc(200, 150, 46, -90, -45) +
  tx(166, 212, `α${sb('1')}`, 'middle') + tx(236, 212, `α${sb('2')}`, 'middle') +
  cOut(200, 150, SUN, 7) + tx(214, 146, `${it('B')}(${it('O')}) vers toi`, 'start', SUN) + tx(190, 140, it('O'), 'end') +
  darr(320, 150, 320, 250) + tx(328, 204, it('a')) +
  darr(100, 284, 300, 284) + tx(200, 278, `2${it('a')}`, 'middle'));

const ex1 = {
  '0.0': [
    { t: String.raw`Ce qu'on cherche : une direction, sans aucun calcul`,
      b: [
        { p: String.raw`On veut seulement savoir selon quel vecteur de base pointe $\vec B(M)$. L'outil du cours : les plans de symétrie et d'antisymétrie des courants qui passent par $M$.` },
        { list: [
          String.raw`Plan de symétrie des courants passant par $M$ : $\vec B(M)$ est orthogonal à ce plan.`,
          String.raw`Plan d'antisymétrie des courants passant par $M$ : $\vec B(M)$ est contenu dans ce plan.`,
        ] },
        { p: String.raw`Pour reconnaître le type de plan, imagine un miroir à sa place. Un courant parallèle au miroir garde son sens dans le reflet. Un courant perpendiculaire au miroir est retourné. Si le reflet redonne les vrais courants, c'est un plan de symétrie. S'il donne les courants inversés, c'est un plan d'antisymétrie.` },
      ] },
    { t: String.raw`Tester le plan qui contient le fil et le point $M$`,
      b: [
        { p: String.raw`Le plan $(M, \vec e_r, \vec e_z)$ contient l'axe $(Oz)$, donc tout le segment $AB$. Chaque morceau du fil est dans le miroir : son reflet, c'est lui-même, avec le même sens de courant. Le reflet redonne exactement la distribution de départ.` },
        { p: String.raw`C'est donc un plan de symétrie des courants, et il passe par $M$.` },
        { svg: figPlanFil, cap: String.raw`Vue de dessus (l'axe $z$ pointe vers toi). Le plan de symétrie est vu par la tranche. $\vec B(M)$ lui est perpendiculaire : il est tangent au cercle d'axe $(Oz)$ qui passe par $M$.` },
      ] },
    { t: String.raw`Conclusion : $\vec B$ est selon $\vec e_\theta$`,
      b: [
        { p: String.raw`$\vec B(M)$ est orthogonal au plan $(M, \vec e_r, \vec e_z)$. Il n'a donc ni composante sur $\vec e_r$, ni composante sur $\vec e_z$. Il ne reste que la troisième direction de la base cylindrique :` },
        { f: String.raw`\vec B(M) = B_\theta\,\vec e_\theta` },
        { p: String.raw`Un seul plan de symétrie suffit pour donner la direction. Le sens (signe de $B_\theta$) viendra du calcul de la question suivante.` },
        { warn: String.raw`Ne cherche pas à utiliser le plan perpendiculaire au fil passant par $M$. Pour un fil infini c'est un plan d'antisymétrie, mais pour un segment ce n'est vrai que si $H$ est le milieu de $AB$. Ici ce n'est pas le cas.` },
      ] },
  ],
  '0.1': [
    { t: String.raw`L'outil : la loi de Biot et Savart, morceau de fil par morceau de fil`,
      b: [
        { p: String.raw`Le fil n'est pas infini : pas de théorème d'Ampère possible. On découpe le segment en petits morceaux $d\vec l$, on écrit le champ $d\vec B$ de chacun, puis on additionne.` },
        { f: String.raw`d\vec B = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PM}}{PM^3}`, n: String.raw`$P$ : le point du fil où se trouve le morceau. $d\vec l$ : orienté dans le sens du courant. $\overrightarrow{PM}$ : va du fil vers le point où on veut le champ.` },
        { p: String.raw`Ici le courant va vers $+\vec e_z$, donc $d\vec l = dz\,\vec e_z$.` },
      ] },
    { t: String.raw`Le produit vectoriel $d\vec l\wedge\overrightarrow{PM}$, avec les trois vecteurs dessinés`,
      b: [
        { p: String.raw`Pour aller de $P$ à $M$ : on descend de $z$ le long de l'axe (de $P$ à $H$), puis on s'écarte de $r$ (de $H$ à $M$). Donc $\overrightarrow{PM} = -z\,\vec e_z + r\,\vec e_r$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PM} = dz\,\vec e_z\wedge\big(r\,\vec e_r - z\,\vec e_z\big) = r\,dz\,(\vec e_z\wedge\vec e_r) - z\,dz\,(\vec e_z\wedge\vec e_z)` },
        { p: String.raw`Un vecteur croisé avec lui-même donne zéro : $\vec e_z\wedge\vec e_z = \vec 0$. Pour l'autre, on lit l'ordre cyclique $r \to \theta \to z \to r$ : deux vecteurs qui se suivent donnent le troisième, donc $\vec e_z\wedge\vec e_r = +\vec e_\theta$.` },
        { f: String.raw`d\vec l\wedge\overrightarrow{PM} = r\,dz\,\vec e_\theta` },
        { svg: figTroisVect, cap: String.raw`Main droite : pouce selon $d\vec l$ (vers le haut), index selon $\overrightarrow{PM}$ (vers la droite), le majeur donne $d\vec B$. Il s'enfonce dans la feuille : c'est bien $\vec e_\theta$ au point $M$ de cette figure.` },
      ] },
    { t: String.raw`Tout exprimer avec l'angle $\alpha$`,
      b: [
        { p: String.raw`Quand $P$ parcourt le fil, $z$ et $PM$ changent tous les deux. On les relie à une seule variable, $\alpha$, grâce au triangle $HMP$ rectangle en $H$ (côtés $HM = r$ et $HP = z$, hypoténuse $PM$) :` },
        { f: String.raw`\tan\alpha = \frac{HP}{HM} = \frac{z}{r} \;\Rightarrow\; z = r\tan\alpha \qquad\qquad \cos\alpha = \frac{HM}{PM} = \frac{r}{PM} \;\Rightarrow\; PM = \frac{r}{\cos\alpha}` },
        { p: String.raw`Pour $dz$, on dérive $z = r\tan\alpha$ par rapport à $\alpha$, avec $r$ fixe. La dérivée de $\tan\alpha$ est $\dfrac{1}{\cos^2\alpha}$ :` },
        { f: String.raw`dz = \frac{r}{\cos^2\alpha}\,d\alpha` },
      ] },
    { t: String.raw`Remplacer dans $dB_\theta$ et simplifier`,
      b: [
        { f: String.raw`dB_\theta = \frac{\mu_0 I}{4\pi}\,\frac{r\,dz}{PM^3}`, n: String.raw`On a remplacé le produit vectoriel par $r\,dz\,\vec e_\theta$.` },
        { f: String.raw`\frac{1}{PM^3} = \frac{\cos^3\alpha}{r^3} \qquad\text{donc}\qquad dB_\theta = \frac{\mu_0 I}{4\pi}\times r\times\frac{r\,d\alpha}{\cos^2\alpha}\times\frac{\cos^3\alpha}{r^3}` },
        { p: String.raw`On compte les puissances. En $r$ : $r\times r$ en haut, $r^3$ en bas, il reste $\dfrac{1}{r}$. En cosinus : $\cos^3\alpha$ en haut, $\cos^2\alpha$ en bas, il reste $\cos\alpha$.` },
        { f: String.raw`dB_\theta = \frac{\mu_0 I}{4\pi r}\,\cos\alpha\,d\alpha` },
      ] },
    { t: String.raw`Intégrer de $A$ à $B$`,
      b: [
        { p: String.raw`Le courant va de $A$ vers $B$ : $P$ part de $A$ (angle $\alpha_1$) et arrive en $B$ (angle $\alpha_2$). Le facteur $\dfrac{\mu_0 I}{4\pi r}$ ne dépend pas de $\alpha$, il sort de l'intégrale. Une primitive de $\cos\alpha$ est $\sin\alpha$.` },
        { f: String.raw`B_\theta = \frac{\mu_0 I}{4\pi r}\int_{\alpha_1}^{\alpha_2}\cos\alpha\,d\alpha = \frac{\mu_0 I}{4\pi r}\,\Big[\sin\alpha\Big]_{\alpha_1}^{\alpha_2} = \frac{\mu_0 I}{4\pi r}\,\big(\sin\alpha_2 - \sin\alpha_1\big)` },
        { f: String.raw`\vec B(M) = \frac{\mu_0 I}{4\pi r}\,\big(\sin\alpha_2 - \sin\alpha_1\big)\,\vec e_\theta` },
      ] },
    { t: String.raw`Contrôle : signe et bon sens`,
      b: [
        { list: [
          String.raw`Sur la figure, $\alpha_2$ est positif et $\alpha_1$ est négatif : $\sin\alpha_2 \gt 0$ et $-\sin\alpha_1 \gt 0$. Les deux morceaux du fil, au-dessus et en dessous de $H$, s'ajoutent. $B_\theta$ est positif, le champ est bien selon $+\vec e_\theta$.`,
          String.raw`La direction $\vec e_\theta$ est celle trouvée à la question 1.`,
          String.raw`Plus $M$ est loin (grand $r$), plus le champ est faible : cohérent.`,
        ] },
        { warn: String.raw`Les angles sont algébriques. Si tu prends $\alpha_1$ positif alors que $A$ est sous $H$, tu soustrais au lieu d'ajouter.` },
      ] },
  ],
  '0.2': [
    { t: String.raw`Ce que deviennent les angles quand le fil s'allonge`,
      b: [
        { p: String.raw`On garde $M$ fixe et on envoie $B$ à l'infini vers le haut : sa cote $z_B$ tend vers $+\infty$. Comme $\tan\alpha_2 = \dfrac{z_B}{r}$, la tangente tend vers $+\infty$, donc $\alpha_2 \to +\dfrac{\pi}{2}$. De même $A$ part vers le bas : $\alpha_1 \to -\dfrac{\pi}{2}$.` },
        { p: String.raw`Sur le dessin : les droites $MA$ et $MB$ deviennent parallèles au fil, donc perpendiculaires à $MH$.` },
      ] },
    { t: String.raw`Remplacer dans la formule du segment`,
      b: [
        { f: String.raw`\sin\alpha_2 - \sin\alpha_1 = \sin\frac{\pi}{2} - \sin\left(-\frac{\pi}{2}\right) = 1 - (-1) = 2` },
        { f: String.raw`\vec B = \frac{\mu_0 I}{4\pi r}\times 2\,\vec e_\theta = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        { p: String.raw`C'est la formule du fil infini de ton cours. La formule du segment est donc cohérente.` },
      ] },
  ],
  '0.3': [
    { t: String.raw`La stratégie : quatre segments, donc quatre fois la question 2`,
      b: [
        { p: String.raw`Une spire carrée, c'est quatre segments de fil parcourus par le même courant. Le champ total en $O$ est la somme des quatre champs (principe de superposition). Pour chaque côté, on utilise la formule déjà démontrée :` },
        { f: String.raw`B_{\text{côté}} = \frac{\mu_0 I}{4\pi r}\,\big(\sin\alpha_2 - \sin\alpha_1\big)` },
        { p: String.raw`Il faut donc trois choses pour un côté : la distance $r$ du point $O$ à ce côté, et les deux angles sous lesquels on voit ses extrémités.` },
      ] },
    { t: String.raw`La géométrie d'un côté vu depuis $O$`,
      b: [
        { svg: figCarre, cap: String.raw`Le côté du bas, noté $AB$ ici, parcouru de $A$ vers $B$. $H$ est le projeté de $O$ sur ce côté. Le sens du courant est choisi pour le dessin.` },
        { list: [
          String.raw`Distance : le carré a pour côté $2a$, son centre est à $a$ de chaque côté. Donc $r = OH = a$.`,
          String.raw`Angles : $H$ est le milieu du côté, donc $HB = a$. Dans le triangle $OHB$ rectangle en $H$ : $\tan\alpha_2 = \dfrac{HB}{OH} = \dfrac{a}{a} = 1$, donc $\alpha_2 = +\dfrac{\pi}{4}$. Par symétrie, $\alpha_1 = -\dfrac{\pi}{4}$.`,
        ] },
      ] },
    { t: String.raw`Le champ d'un seul côté`,
      b: [
        { p: String.raw`On utilise $\sin\dfrac{\pi}{4} = \dfrac{\sqrt 2}{2}$ et $\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt 2}{2}$ :` },
        { f: String.raw`\sin\alpha_2 - \sin\alpha_1 = \frac{\sqrt 2}{2} - \left(-\frac{\sqrt 2}{2}\right) = \sqrt 2` },
        { f: String.raw`B_{\text{côté}} = \frac{\mu_0 I}{4\pi a}\times\sqrt 2 = \frac{\sqrt 2\,\mu_0 I}{4\pi a}` },
      ] },
    { t: String.raw`Direction, sens, et somme des quatre côtés`,
      b: [
        { p: String.raw`Direction : le plan de la spire contient tous les courants, c'est un plan de symétrie passant par $O$. Donc $\vec B(O)$ est perpendiculaire au plan de la spire.` },
        { p: String.raw`Sens : main droite sur le côté du bas. Pouce selon le courant (vers la droite), index vers $O$ (vers le haut), le majeur sort de la feuille. Refais-le sur le côté de droite : pouce vers le haut, index vers la gauche, le majeur sort encore. Les quatre côtés donnent le même sens. Plus rapide : enroule les doigts dans le sens du courant, le pouce donne $\vec B$ au centre.` },
        { f: String.raw`B(O) = 4\times\frac{\sqrt 2\,\mu_0 I}{4\pi a} = \frac{\sqrt 2\,\mu_0 I}{\pi a}` },
        { warn: String.raw`On additionne les normes seulement parce que les quatre vecteurs ont la même direction et le même sens. Vérifie-le toujours avant.` },
      ] },
    { t: String.raw`Application numérique à la main`,
      b: [
        { p: String.raw`Conversion : $a = 10\ \mathrm{cm} = 0{,}1\ \mathrm{m}$. On remplace $\mu_0$ par $4\pi\cdot 10^{-7}$ : les $\pi$ se simplifient.` },
        { f: String.raw`\frac{\mu_0 I}{\pi a} = \frac{4\pi\cdot 10^{-7}\times 5}{\pi\times 0{,}1} = \frac{20\cdot 10^{-7}}{10^{-1}} = 20\cdot 10^{-6} = 2\cdot 10^{-5}\ \mathrm{T}` },
        { f: String.raw`B(O) = \sqrt 2\times 2\cdot 10^{-5} \approx 1{,}41\times 2\cdot 10^{-5} = 2{,}82\cdot 10^{-5} \approx 2{,}8\cdot 10^{-5}\ \mathrm{T}` },
        { p: String.raw`Contrôle : une spire circulaire de rayon $a$ donnerait au centre $\dfrac{\mu_0 I}{2a} = \pi\cdot 10^{-5} \approx 3{,}1\cdot 10^{-5}\ \mathrm{T}$. Le carré entoure ce cercle, son fil est un peu plus loin de $O$ : on trouve un peu moins. C'est aussi l'ordre de grandeur du champ terrestre.` },
      ] },
  ],
};

// ---------- Exercice 2 ----------
// Spire vue de face (l'axe z vient vers le lecteur) : un plan contenant l'axe est un plan d'antisymétrie.
const figAntiSpire = (() => {
  const cx = 250, cy = 145, R = 90, d = Math.PI / 180;
  const P = [cx + R * Math.cos(30 * d), cy - R * Math.sin(30 * d)], Q = [cx - R * Math.cos(30 * d), cy - R * Math.sin(30 * d)];
  const tP = [-0.5, -0.866], tQ = [-0.5, 0.866];        // sens réel du courant (trigonométrique) en P et en P'
  const iQ = [Q[0] - 15.6, Q[1] - 9];                   // image du courant de P, décalée vers l'extérieur
  return svg(500, 290,
    circ(cx, cy, R, ACC) +
    ln(cx, 34, cx, 270, SUN, '6 5') + tx(cx + 10, 28, `plan contenant l'axe (${it('Oz')}), vu par la tranche`, 'start', SUN) +
    cOut(cx, cy) + tx(cx + 12, cy + 18, it('z')) +
    head(cx - 4, cy + R, 0, ACC) + tx(cx - 30, cy + R + 20, it('I'), 'middle', ACC) +
    arr(P[0] - 20 * tP[0], P[1] - 20 * tP[1], P[0] + 20 * tP[0], P[1] + 20 * tP[1], ACC) + dot(P[0], P[1]) + tx(P[0] + 14, P[1] + 6, it('P')) +
    arr(Q[0] - 20 * tQ[0], Q[1] - 20 * tQ[1], Q[0] + 20 * tQ[0], Q[1] + 20 * tQ[1], ACC) + dot(Q[0], Q[1]) + tx(Q[0] + 12, Q[1] + 16, `${it('P')}′`) +
    arr(iQ[0] + 20 * tQ[0], iQ[1] + 20 * tQ[1], iQ[0] - 20 * tQ[0], iQ[1] - 20 * tQ[1], C, '4 3') +
    tx(iQ[0] - 16, iQ[1] - 22, 'reflet du courant de', 'end') + tx(iQ[0] - 16, iQ[1] - 6, `${it('P')} : sens opposé`, 'end') +
    ln(Q[0], Q[1], P[0], P[1], C, '2 5'));
})();

// Spire vue en coupe : dB en M pour deux éléments diamétralement opposés.
const figSpireCoupe = svg(560, 300,
  arr(40, 160, 525, 160, C, '4 4') + tx(532, 164, it('z')) +
  ln(120, 77, 120, 243, ACC) +
  cOut(120, 70, ACC) + cIn(120, 250, ACC) +
  tx(104, 66, it('P'), 'end') + tx(104, 262, `${it('P')}′`, 'end') + tx(134, 62, `${it('dl')} vers toi`, 'start', ACC) + tx(134, 268, `${it('dl')}′ s'éloigne`, 'start', ACC) +
  dot(120, 160) + tx(108, 178, it('O'), 'end') + tx(108, 120, it('R'), 'end') +
  ln(126, 72.6, 330, 160) + tx(236, 106, it('PM')) +
  ln(126, 247.4, 330, 160, C, '2 5') +
  arc(330, 160, 70, 180, 156.8) + tx(246, 153, 'α') +
  dot(330, 160) + tx(322, 180, it('M'), 'end') +
  arr(330, 160, 365.5, 77.3, SUN) + tx(372, 78, it('dB'), 'start', SUN) +
  arr(330, 160, 365.5, 242.7, SUN, '5 4') + tx(372, 252, `${it('dB')}′`, 'start', SUN) +
  ln(365.5, 77.3, 365.5, 242.7, C, '2 5') +
  arr(330, 160, 365.5, 160, ACC) + tx(374, 154, `${it('dB')}${sb('z')}`, 'start', ACC) +
  ln(322.6, 156.8, 325.8, 149.5) + ln(325.8, 149.5, 333.2, 152.6) +
  tx(225, 178, it('z'), 'middle'));

// Deux spires de même axe, vues en coupe.
const figDeuxSpires = svg(520, 250,
  arr(40, 125, 490, 125, C, '4 4') + tx(496, 129, it('z')) +
  ln(170, 62, 170, 188, ACC) + cOut(170, 55, ACC) + cIn(170, 195, ACC) + tx(170, 36, 'spire 1', 'middle', ACC) +
  ln(350, 62, 350, 188, ACC) + cOut(350, 55, ACC) + cIn(350, 195, ACC) + tx(350, 36, 'spire 2', 'middle', ACC) +
  dot(260, 125) + tx(250, 144, it('O'), 'end') +
  arr(260, 112, 312, 112, SUN) + tx(318, 110, `${it('B')}${sb('1')}`, 'start', SUN) +
  arr(260, 138, 312, 138, SUN) + tx(318, 146, `${it('B')}${sb('2')}`, 'start', SUN) +
  darr(170, 226, 259, 226) + tx(215, 243, `${it('d')}/2`, 'middle') +
  darr(261, 226, 350, 226) + tx(305, 243, `${it('d')}/2`, 'middle'));

const ex2 = {
  '1.0': [
    { t: String.raw`La règle à utiliser et comment reconnaître le plan`,
      b: [
        { p: String.raw`On veut une direction : on cherche des plans de symétrie ou d'antisymétrie des courants qui passent par $M$. Rappel : plan de symétrie, $\vec B$ est orthogonal au plan ; plan d'antisymétrie, $\vec B$ est contenu dans le plan.` },
        { p: String.raw`Le plan de la spire ($z = 0$) est un plan de symétrie, mais il ne passe pas par $M$ dès que $z \neq 0$ : il ne sert à rien ici. Il faut des plans qui contiennent $M$, donc on essaie ceux qui contiennent l'axe.` },
      ] },
    { t: String.raw`Tester un plan qui contient l'axe $(Oz)$ : le test du miroir`,
      b: [
        { svg: figAntiSpire, cap: String.raw`Spire vue de face, courant réel en bleu. Le miroir envoie $P$ sur $P'$. Le reflet du courant de $P$ (pointillé blanc) est opposé au courant réel en $P'$.` },
        { p: String.raw`Le miroir échange les deux moitiés de la spire : $P$ va sur $P'$. Il retourne la partie de la flèche perpendiculaire au plan et garde la partie parallèle. Le reflet du courant de $P$ tourne alors dans le sens horaire, alors que le vrai courant en $P'$ tourne dans le sens trigonométrique.` },
        { p: String.raw`Le reflet donne donc la même spire avec le courant inversé : c'est un plan d'antisymétrie. Et c'est vrai pour n'importe quel plan contenant l'axe.` },
      ] },
    { t: String.raw`Conclusion : $\vec B$ est sur l'intersection de tous ces plans`,
      b: [
        { p: String.raw`$\vec B(M)$ est contenu dans chaque plan d'antisymétrie qui passe par $M$. Or $M$ est sur l'axe : il appartient à tous les plans contenant $(Oz)$. Un vecteur contenu à la fois dans deux plans différents est porté par leur droite commune, ici l'axe.` },
        { f: String.raw`\vec B(M) = B_z(z)\,\vec e_z` },
        { p: String.raw`Il dépend seulement de $z$ parce que, sur l'axe, la position de $M$ est fixée par sa seule cote.` },
        { warn: String.raw`Un seul plan d'antisymétrie ne suffit pas : il laisse deux directions possibles. Il en faut deux, ou bien un plan de symétrie.` },
      ] },
  ],
  '1.1': [
    { t: String.raw`L'outil : Biot et Savart pour un petit morceau de spire`,
      b: [
        { p: String.raw`Pas de contour d'Ampère simple pour une spire seule : on revient à Biot et Savart. On prend un morceau $d\vec l$ de la spire en un point $P$ et on écrit son champ en $M$.` },
        { f: String.raw`d\vec B = \frac{\mu_0 I}{4\pi}\,\frac{d\vec l\wedge\overrightarrow{PM}}{PM^3}` },
        { p: String.raw`Distance $PM$ : le triangle $OPM$ est rectangle en $O$, avec $OP = R$ et $OM = z$. Par Pythagore, $PM^2 = R^2 + z^2$. C'est la même valeur pour tous les points $P$ de la spire.` },
      ] },
    { t: String.raw`La norme de $d\vec B$ : $d\vec l$ et $\overrightarrow{PM}$ sont perpendiculaires`,
      b: [
        { p: String.raw`$d\vec l$ est tangent au cercle : il est selon $\vec e_\theta$. Le vecteur $\overrightarrow{PM} = -R\,\vec e_r + z\,\vec e_z$ n'a aucune composante sur $\vec e_\theta$. Les deux vecteurs sont donc perpendiculaires, et la norme du produit vectoriel est le produit des normes (le sinus de l'angle vaut $1$).` },
        { f: String.raw`\lVert d\vec l\wedge\overrightarrow{PM}\rVert = dl\times PM \qquad\Longrightarrow\qquad dB = \frac{\mu_0 I}{4\pi}\,\frac{dl\times PM}{PM^3} = \frac{\mu_0 I}{4\pi}\,\frac{dl}{PM^2}` },
      ] },
    { t: String.raw`Le sens de $d\vec B$ : le dessin en coupe et la main droite`,
      b: [
        { svg: figSpireCoupe, cap: String.raw`Coupe par un plan contenant l'axe. En $P$ le courant vient vers toi, en $P'$ il s'éloigne. $d\vec B$ est perpendiculaire à $PM$. Les parties verticales de $d\vec B$ et $d\vec B'$ se compensent, les parties sur l'axe s'ajoutent.` },
        { p: String.raw`Main droite en $P$ : pouce selon $d\vec l$ (vers toi), index selon $\overrightarrow{PM}$ (vers $M$, en bas à droite), le majeur donne $d\vec B$ : vers la droite et vers le haut. Par le calcul, avec $d\vec l = dl\,\vec e_\theta$ :` },
        { f: String.raw`\vec e_\theta\wedge\big(-R\,\vec e_r + z\,\vec e_z\big) = -R\,(\vec e_\theta\wedge\vec e_r) + z\,(\vec e_\theta\wedge\vec e_z) = R\,\vec e_z + z\,\vec e_r`, n: String.raw`Ordre cyclique $r \to \theta \to z \to r$ : $\vec e_\theta\wedge\vec e_z = \vec e_r$ et $\vec e_\theta\wedge\vec e_r = -\vec e_z$.` },
        { p: String.raw`La composante sur $\vec e_z$ est positive pour tous les points $P$. La composante sur $\vec e_r$ change de sens avec $P$ (le vecteur $\vec e_r$ tourne) : sur un tour complet elle s'annule, comme prévu à la question 1.` },
      ] },
    { t: String.raw`Projeter sur l'axe avant d'intégrer`,
      b: [
        { p: String.raw`On ne garde que $dB_z$. Sur la figure, $\alpha$ est l'angle sous lequel $M$ voit le rayon $OP$ : $\sin\alpha = \dfrac{R}{PM}$. Comme $d\vec B$ est perpendiculaire à $PM$, il fait avec l'axe l'angle $\dfrac{\pi}{2} - \alpha$, dont le cosinus est $\sin\alpha$.` },
        { f: String.raw`dB_z = dB\times\frac{R}{PM} = \frac{\mu_0 I}{4\pi}\,\frac{dl}{PM^2}\times\frac{R}{PM} = \frac{\mu_0 I\,R}{4\pi\,PM^3}\,dl` },
        { f: String.raw`PM^3 = \big(R^2 + z^2\big)^{3/2} \qquad\Longrightarrow\qquad dB_z = \frac{\mu_0 I\,R}{4\pi\,(R^2 + z^2)^{3/2}}\,dl` },
        { p: String.raw`On retrouve le même facteur que dans le calcul vectoriel : la partie sur $\vec e_z$ du produit vectoriel valait $R\,dl$, à diviser par $PM^3$.` },
        { warn: String.raw`Si tu intègres la norme $dB$ sans projeter, tu comptes aussi les composantes qui se compensent. Le résultat est faux.` },
      ] },
    { t: String.raw`Intégrer sur toute la spire`,
      b: [
        { p: String.raw`Quand $P$ fait le tour de la spire, $\mu_0$, $I$, $R$ et $z$ ne changent pas : tout le facteur sort. Il reste la somme des $dl$, c'est-à-dire la longueur de la spire, $2\pi R$.` },
        { f: String.raw`B_z = \frac{\mu_0 I\,R}{4\pi\,(R^2 + z^2)^{3/2}}\oint dl = \frac{\mu_0 I\,R}{4\pi\,(R^2 + z^2)^{3/2}}\times 2\pi R` },
        { p: String.raw`On simplifie $\dfrac{2\pi}{4\pi} = \dfrac{1}{2}$ et $R\times R = R^2$ :` },
        { f: String.raw`\vec B(M) = \frac{\mu_0 I\,R^2}{2\,(R^2 + z^2)^{3/2}}\,\vec e_z` },
      ] },
    { t: String.raw`Valeur au centre et contrôles`,
      b: [
        { p: String.raw`Au centre, $z = 0$ : $(R^2)^{3/2} = R^3$.` },
        { f: String.raw`\vec B(O) = \frac{\mu_0 I\,R^2}{2\,R^3}\,\vec e_z = \frac{\mu_0 I}{2R}\,\vec e_z` },
        { list: [
          String.raw`Sens : enroule les doigts de la main droite dans le sens du courant (sens direct autour de $\vec e_z$), le pouce pointe vers $+\vec e_z$. Cohérent.`,
          String.raw`C'est la formule de ton cours : $\dfrac{\mu_0 I}{2R}\sin^3\alpha$ avec $\sin\alpha = \dfrac{R}{\sqrt{R^2 + z^2}}$.`,
          String.raw`Le champ est le même en $z$ et en $-z$ (seul $z^2$ apparaît) et il diminue quand on s'éloigne.`,
        ] },
      ] },
  ],
  '1.2': [
    { t: String.raw`L'outil : superposition, avec la formule de la question 2`,
      b: [
        { p: String.raw`Le champ en $O$ est la somme vectorielle des champs créés par chaque spire seule. Pour chacune, on reprend la formule sur l'axe. Attention : dans cette formule, $z$ est la distance entre le point et le centre de la spire qui crée le champ.` },
        { f: String.raw`B_{\text{une spire}} = \frac{\mu_0 I\,R^2}{2\,(R^2 + z^2)^{3/2}}` },
      ] },
    { t: String.raw`Distance et sens pour chaque spire`,
      b: [
        { svg: figDeuxSpires, cap: String.raw`Les deux spires en coupe : le courant vient vers toi en haut et s'éloigne en bas, pour les deux. Les deux champs en $O$ sont selon $+\vec e_z$.` },
        { list: [
          String.raw`Distance : $O$ est au milieu, à $\dfrac{d}{2}$ du centre de chaque spire. On remplace $z$ par $\dfrac{d}{2}$, donc $z^2$ par $\dfrac{d^2}{4}$.`,
          String.raw`Sens : main droite, doigts enroulés dans le sens du courant, le pouce donne $\vec B$ sur l'axe. Les deux courants tournent dans le même sens : les deux pouces pointent vers $+\vec e_z$, que l'on soit devant ou derrière la spire.`,
        ] },
      ] },
    { t: String.raw`Additionner`,
      b: [
        { p: String.raw`Même direction, même sens, même norme : on double.` },
        { f: String.raw`B(O) = 2\times\frac{\mu_0 I\,R^2}{2\left(R^2 + \frac{d^2}{4}\right)^{3/2}} = \frac{\mu_0 I\,R^2}{\left(R^2 + \frac{d^2}{4}\right)^{3/2}}` },
      ] },
    { t: String.raw`Le cas $d = R$, puissance $3/2$ calculée pas à pas`,
      b: [
        { f: String.raw`R^2 + \frac{R^2}{4} = \frac{4R^2}{4} + \frac{R^2}{4} = \frac{5R^2}{4}` },
        { p: String.raw`Une puissance $\dfrac{3}{2}$, c'est « le nombre fois sa racine carrée » : $x^{3/2} = x\sqrt x$.` },
        { f: String.raw`\left(\frac{5R^2}{4}\right)^{3/2} = \frac{5R^2}{4}\times\sqrt{\frac{5R^2}{4}} = \frac{5R^2}{4}\times\frac{\sqrt 5\,R}{2} = \frac{5\sqrt 5}{8}\,R^3` },
        { f: String.raw`B(O) = \mu_0 I\,R^2\times\frac{8}{5\sqrt 5\,R^3} = \frac{8}{5\sqrt 5}\,\frac{\mu_0 I}{R} \approx 0{,}72\,\frac{\mu_0 I}{R}`, n: String.raw`À la main : $\dfrac{8}{5\sqrt 5} = \dfrac{8\sqrt 5}{25} \approx \dfrac{8\times 2{,}24}{25} = \dfrac{17{,}9}{25} \approx 0{,}72$.` },
        { p: String.raw`Contrôle : une seule spire donne en son centre $0{,}5\,\dfrac{\mu_0 I}{R}$. Deux spires un peu éloignées donnent plus qu'une seule et moins que le double : $0{,}72$ est plausible.` },
      ] },
  ],
  '1.3': [
    { t: String.raw`Ce qui change quand on inverse un courant`,
      b: [
        { p: String.raw`Le champ d'une spire est proportionnel à $I$. Si on remplace $I$ par $-I$ dans la spire 2, son champ en $O$ garde la même norme (même rayon, même distance $\dfrac{d}{2}$) mais change de sens : il devient selon $-\vec e_z$. Main droite : les doigts s'enroulent dans l'autre sens, le pouce se retourne.` },
      ] },
    { t: String.raw`Somme des deux champs, et contrôle par les symétries`,
      b: [
        { f: String.raw`\vec B(O) = B_1\,\vec e_z - B_1\,\vec e_z = \vec 0` },
        { p: String.raw`Contrôle : le miroir $z = 0$ envoie la spire 1 sur la spire 2. Les courants sont parallèles à ce miroir, donc leur reflet garde son sens. Or le vrai courant de la spire 2 est maintenant opposé : le plan $z = 0$ est un plan d'antisymétrie, $\vec B(O)$ est contenu dedans. Mais $\vec B(O)$ est aussi porté par l'axe. Le seul vecteur qui vérifie les deux, c'est le vecteur nul.` },
      ] },
  ],
};

// ---------- Exercice 3 ----------
// Section droite découpée en couronnes.
const figCouronne = svg(520, 270,
  circ(150, 135, 110) + circ(150, 135, 50, SUN) + circ(150, 135, 64, SUN) +
  dot(150, 135) + tx(142, 152, it('O'), 'end') +
  ln(150, 135, 200, 135) + tx(172, 129, it('r')) +
  ln(207, 138, 224, 164) + tx(226, 177, it('dr')) +
  ln(150, 135, 205, 39.7) + tx(194, 84, it('R')) +
  cOut(96, 154, ACC, 5) + tx(86, 176, it('j'), 'end', ACC) +
  tx(285, 100, `couronne de rayon ${it('r')},`) + tx(285, 118, `de largeur ${it('dr')}`) +
  tx(285, 152, `${it('dS')} = 2π${it('r')} ${it('dr')}`, 'start', SUN) +
  tx(285, 186, `${it('j')} ne dépend que de ${it('r')} :`) + tx(285, 204, 'il est le même sur toute la couronne'));

// Section droite : deux filets de courant symétriques par rapport au plan (M, e_r, e_z).
const figSymCyl = svg(480, 280,
  tx(20, 24, `trait jaune pointillé : plan (${it('M')}, ${er}, ${ez}), vu par la tranche`, 'start', SUN) +
  ln(30, 140, 460, 140, SUN, '6 5') +
  circ(170, 140, 80) + dot(170, 140) + tx(162, 158, it('O'), 'end') +
  cOut(200, 85, ACC, 5) + tx(190, 82, '1', 'end', ACC) + cOut(200, 195, ACC, 5) + tx(190, 206, '2', 'end', ACC) +
  ln(205, 87.1, 330, 140, C, '2 5') + ln(205, 192.9, 330, 140, C, '2 5') +
  dot(330, 140) + tx(340, 158, it('M')) +
  arr(330, 140, 351.4, 89.3) + tx(358, 98, `${it('dB')}${sb('1')}`) +
  arr(330, 140, 308.6, 89.3) + tx(302, 98, `${it('dB')}${sb('2')}`, 'end') +
  arr(330, 140, 330, 42, SUN) + tx(340, 50, `somme : selon ${eth}`, 'start', SUN));

// Contour d'Ampère circulaire de rayon rc (intérieur ou extérieur au conducteur de rayon 80).
const figAmp = (rc, enl) => svg(600, 290,
  circ(170, 145, 80) + cOut(170, 145, ACC) + tx(160, 134, it('j'), 'end', ACC) +
  ln(175, 150, 226.6, 201.6) + tx(196, 211, it('R')) +
  circ(170, 145, rc, SUN, '6 5') + arc(170, 145, rc, 40, 75, SUN, '', true) +
  ln(177, 145, 170 + rc, 145) + tx(rc > 80 ? 262 : 194, 139, it('r')) +
  dot(170 + rc, 145) + tx(178 + rc, 163, it('M')) +
  arr(170 + rc, 145, 170 + rc, 88, SUN) + tx(178 + rc, 98, it('B'), 'start', SUN) +
  tx(340, 70, `contour d'Ampère (pointillé) :`) + tx(340, 88, `cercle de rayon ${it('r')}, d'axe (${it('Oz')})`) +
  tx(340, 122, `sens de parcours : celui de ${eth}`) + tx(340, 140, `(pouce selon ${ez}, vers toi :`) + tx(340, 158, 'les doigts donnent le sens)') +
  tx(340, 194, enl, 'start', SUN));
const figAmpInt = figAmp(50, `enlace le courant du disque de rayon ${it('r')}`);
const figAmpExt = figAmp(115, `enlace tout le courant ${it('I')}`);

// Allure de B_theta(r).
const figCourbe = (() => {
  const pts = [];
  for (let u = 0; u <= 1.0001; u += 0.05) pts.push([60 + 140 * u, 220 - 150 * u * u]);
  for (let u = 1.05; u <= 2.6001; u += 0.05) pts.push([60 + 140 * u, 220 - 150 / u]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join(' ');
  return svg(480, 260,
    arr(60, 220, 452, 220) + tx(458, 224, it('r')) + arr(60, 220, 60, 28) + tx(50, 34, `${it('B')}${sb('θ')}`, 'end') +
    tx(52, 238, '0', 'end') +
    `<path d="${d}" stroke="${SUN}" fill="none" stroke-width="1.6"/>` +
    ln(200, 70, 200, 220, C, '2 5') + ln(60, 70, 200, 70, C, '2 5') + tx(200, 238, it('R'), 'middle') +
    tx(208, 60, `maximum : μ${sb('0')} ${it('j')}${sb('0')} ${it('R')} / 3`) +
    tx(72, 110, `parabole en ${it('r')}²`) + tx(290, 108, `décroissance en 1/${it('r')}`));
})();

// Câble coaxial : les deux contours.
const figCoax = svg(620, 300,
  circ(170, 150, 50) + cOut(170, 150, ACC) + tx(182, 140, `+${it('I')}`, 'start', ACC) +
  circ(170, 150, 95, ACC) + cIn(170, 55, ACC, 6) + cIn(170, 245, ACC, 6) + cIn(75, 150, ACC, 6) +
  circ(170, 150, 72, SUN, '6 5') + arc(170, 150, 72, 40, 70, SUN, '', true) + tx(247, 146, '1', 'start', SUN) +
  circ(170, 150, 128, SUN, '6 5') + arc(170, 150, 128, 40, 60, SUN, '', true) + tx(303, 146, '2', 'start', SUN) +
  tx(340, 70, `au centre : conducteur, +${it('I')} (vers toi)`, 'start', ACC) +
  tx(340, 90, `croix : gaine de rayon ${it('R')}${sb('2')}, −${it('I')}`, 'start', ACC) +
  tx(340, 130, `contour 1, entre ${it('R')} et ${it('R')}${sb('2')} :`, 'start', SUN) + tx(340, 148, `enlace +${it('I')}`, 'start', SUN) +
  tx(340, 184, `contour 2, au-delà de ${it('R')}${sb('2')} :`, 'start', SUN) + tx(340, 202, `enlace +${it('I')} − ${it('I')} = 0`, 'start', SUN));

const ex3 = {
  '2.0': [
    { t: String.raw`Ce qu'on cherche et pourquoi $I = j\times S$ ne marche pas`,
      b: [
        { p: String.raw`L'intensité est le flux du vecteur $\vec j$ à travers la section droite du conducteur (un disque de rayon $R$) :` },
        { f: String.raw`I = \iint_{\text{section}} \vec j\cdot d\vec S` },
        { p: String.raw`Si $j$ était uniforme, on sortirait $j$ et on aurait $I = j\times\pi R^2$. Ici $j = j_0\,\dfrac{r}{R}$ change avec $r$ : nul sur l'axe, maximal au bord. Il faut vraiment intégrer.` },
      ] },
    { t: String.raw`Découper la section en couronnes où $j$ est constant`,
      b: [
        { svg: figCouronne, cap: String.raw`La couronne comprise entre $r$ et $r + dr$. Le courant vient vers toi.` },
        { p: String.raw`Surface d'une couronne : on la déroule en une bande de longueur $2\pi r$ (son périmètre) et de largeur $dr$. Donc $dS = 2\pi r\,dr$.` },
        { p: String.raw`$\vec j$ et $d\vec S$ sont tous les deux selon $\vec e_z$ : le produit scalaire vaut simplement $j\,dS$. Le courant qui traverse la couronne est $dI = j_0\,\dfrac{r}{R}\times 2\pi r\,dr$.` },
      ] },
    { t: String.raw`Calculer l'intégrale`,
      b: [
        { p: String.raw`On additionne les couronnes de $r = 0$ à $r = R$. On sort les constantes $\dfrac{2\pi j_0}{R}$ et on regroupe $r\times r = r^2$ :` },
        { f: String.raw`I = \int_0^R j_0\,\frac{r}{R}\,2\pi r\,dr = \frac{2\pi j_0}{R}\int_0^R r^2\,dr` },
        { f: String.raw`\int_0^R r^2\,dr = \left[\frac{r^3}{3}\right]_0^R = \frac{R^3}{3} \qquad\Longrightarrow\qquad I = \frac{2\pi j_0}{R}\times\frac{R^3}{3} = \frac{2\pi j_0 R^2}{3}` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { list: [
          String.raw`Unité : $j_0$ en $\mathrm{A\cdot m^{-2}}$ fois $R^2$ en $\mathrm{m^2}$ donne des ampères.`,
          String.raw`Ordre de grandeur : $I = \dfrac{2}{3}\,j_0\,\pi R^2$. C'est moins que $j_0\,\pi R^2$, ce qui est logique : $j$ est plus petit que $j_0$ partout sauf au bord.`,
        ] },
        { warn: String.raw`L'oubli classique est le $r$ de $dS = 2\pi r\,dr$. Sans lui tu intègres $r$ au lieu de $r^2$ et tu trouves un résultat qui n'a pas la bonne unité.` },
      ] },
  ],
  '2.1': [
    { t: String.raw`La méthode : symétries pour la direction, invariances pour les variables`,
      b: [
        { p: String.raw`Il y a un axe, donc coordonnées cylindriques $(r, \theta, z)$. A priori $\vec B(M)$ a trois composantes qui dépendent chacune de $r$, $\theta$ et $z$. On va en éliminer le plus possible.` },
        { list: [
          String.raw`Plans de symétrie ou d'antisymétrie des courants passant par $M$ : ils donnent la direction.`,
          String.raw`Invariances de la distribution : elles donnent les variables.`,
        ] },
      ] },
    { t: String.raw`Direction : le plan $(M, \vec e_r, \vec e_z)$ est un plan de symétrie`,
      b: [
        { p: String.raw`Ce plan contient l'axe du cylindre. Les courants sont selon $\vec e_z$, donc parallèles à ce plan : dans le miroir, ils gardent leur sens. Et le miroir échange les deux moitiés du cylindre, qui portent la même densité $j_0\,\dfrac{r}{R}$ (même distance à l'axe). Le reflet redonne la vraie distribution : plan de symétrie.` },
        { svg: figSymCyl, cap: String.raw`Section vue de dessus, courant vers toi. Deux filets symétriques 1 et 2 créent en $M$ des champs perpendiculaires à leurs rayons (main droite autour de chaque filet). Leurs composantes le long du plan s'annulent : la somme est perpendiculaire au plan.` },
        { p: String.raw`Donc $\vec B(M)$ est orthogonal à ce plan : il est selon $\vec e_\theta$.` },
      ] },
    { t: String.raw`Variables : les deux invariances`,
      b: [
        { list: [
          String.raw`Le cylindre est infini : si on le translate le long de $(Oz)$, rien ne change. $B$ ne dépend pas de $z$.`,
          String.raw`$j$ ne dépend que de $r$ : si on tourne autour de $(Oz)$, rien ne change. $B$ ne dépend pas de $\theta$.`,
        ] },
        { p: String.raw`Il reste une seule variable, $r$.` },
      ] },
    { t: String.raw`Conclusion et vérification`,
      b: [
        { f: String.raw`\vec B(M) = B_\theta(r)\,\vec e_\theta` },
        { p: String.raw`Vérification avec un autre plan : le plan perpendiculaire à l'axe passant par $M$. Les courants lui sont perpendiculaires, le miroir les retourne : c'est un plan d'antisymétrie (le cylindre est infini, donc le miroir l'envoie bien sur lui-même). $\vec B$ doit être contenu dedans, donc sans composante sur $\vec e_z$. C'est bien le cas de $\vec e_\theta$.` },
        { p: String.raw`Cette forme, une seule direction et une variable différente de cette direction, est exactement celle qui permet d'utiliser le théorème d'Ampère.` },
      ] },
  ],
  '2.2': [
    { t: String.raw`L'outil : le théorème d'Ampère`,
      b: [
        { f: String.raw`\oint_{\mathcal C}\vec B\cdot d\vec l = \mu_0\,I_{\text{enlacé}}`, n: String.raw`$\mathcal C$ : contour fermé et orienté. $I_{\text{enlacé}}$ : somme algébrique des courants qui traversent la surface délimitée par $\mathcal C$.` },
        { p: String.raw`Il y a deux choses à calculer séparément : la circulation à gauche, le courant enlacé à droite. Puis on égalise.` },
      ] },
    { t: String.raw`Choisir le contour et son sens de parcours`,
      b: [
        { p: String.raw`On veut un contour passant par $M$ sur lequel $\vec B$ est tangent et de norme constante. Comme $\vec B = B_\theta(r)\,\vec e_\theta$, on prend le cercle d'axe $(Oz)$ et de rayon $r$ : tous ses points ont le même $r$, et sa tangente est $\vec e_\theta$.` },
        { svg: figAmpInt, cap: String.raw`Cas $r \lt R$ : le contour est à l'intérieur du conducteur. La flèche jaune sur le cercle donne le sens de parcours.` },
        { p: String.raw`Sens de parcours : on tourne dans le sens de $\vec e_\theta$. Avec la main droite, les doigts suivent le contour et le pouce pointe vers $+\vec e_z$. Les courants qui vont vers $+\vec e_z$ seront donc comptés positivement.` },
      ] },
    { t: String.raw`La circulation de $\vec B$ sur le cercle`,
      b: [
        { p: String.raw`Sur le cercle, $d\vec l = dl\,\vec e_\theta$ (on avance dans le sens de $\vec e_\theta$). Donc $\vec B\cdot d\vec l = B_\theta(r)\,dl$. Comme $r$ est le même partout sur le cercle, $B_\theta(r)$ sort de l'intégrale. Il reste la longueur du cercle :` },
        { f: String.raw`\oint\vec B\cdot d\vec l = B_\theta(r)\oint dl = B_\theta(r)\times 2\pi r` },
      ] },
    { t: String.raw`Le courant enlacé : on refait l'intégrale en s'arrêtant à $r$`,
      b: [
        { p: String.raw`Seul le courant qui traverse le disque de rayon $r$ compte. C'est le calcul de la question 1 avec la borne $r$ au lieu de $R$. On note $r'$ la variable d'intégration pour ne pas la confondre avec le rayon $r$ du contour.` },
        { f: String.raw`I_{\text{enlacé}} = \int_0^r j_0\,\frac{r'}{R}\,2\pi r'\,dr' = \frac{2\pi j_0}{R}\left[\frac{r'^3}{3}\right]_0^r = \frac{2\pi j_0\,r^3}{3R}` },
        { p: String.raw`Il est positif : $\vec j$ est selon $+\vec e_z$, dans le sens du pouce.` },
        { warn: String.raw`N'écris pas $I\,\dfrac{r^2}{R^2}$ : ce rapport de surfaces ne vaut que pour $j$ uniforme. Ici, en divisant par $I = \dfrac{2\pi j_0 R^2}{3}$, on trouve $I_{\text{enlacé}} = I\,\dfrac{r^3}{R^3}$.` },
      ] },
    { t: String.raw`Égaliser et isoler $B_\theta$`,
      b: [
        { f: String.raw`B_\theta\times 2\pi r = \mu_0\,\frac{2\pi j_0\,r^3}{3R}` },
        { p: String.raw`On divise les deux côtés par $2\pi r$ : les $2\pi$ partent, et $\dfrac{r^3}{r} = r^2$.` },
        { f: String.raw`B_\theta = \frac{\mu_0\,j_0\,r^2}{3R} \qquad\Longrightarrow\qquad \vec B = \frac{\mu_0\,j_0\,r^2}{3R}\,\vec e_\theta` },
        { p: String.raw`Contrôle : $B_\theta$ est positif, le champ tourne dans le sens de $\vec e_\theta$ autour d'un courant selon $+\vec e_z$, comme pour un fil (main droite, pouce selon le courant). Sur l'axe, $r = 0$ donne $B = 0$.` },
      ] },
  ],
  '2.3': [
    { t: String.raw`Même contour, mais à l'extérieur`,
      b: [
        { p: String.raw`Les symétries sont les mêmes partout, donc on garde un cercle d'axe $(Oz)$, de rayon $r \gt R$ cette fois, orienté dans le sens de $\vec e_\theta$. La circulation se calcule de la même façon : $B_\theta(r)\times 2\pi r$.` },
        { svg: figAmpExt, cap: String.raw`Cas $r \gt R$ : le contour entoure tout le conducteur.` },
      ] },
    { t: String.raw`Le courant enlacé : tout le courant $I$`,
      b: [
        { p: String.raw`Le disque de rayon $r$ contient toute la section du conducteur. Au-delà de $R$ il n'y a plus de courant ($j = 0$) : l'intégrale s'arrête à $R$. C'est exactement celle de la question 1.` },
        { f: String.raw`I_{\text{enlacé}} = I = \frac{2\pi j_0 R^2}{3}` },
      ] },
    { t: String.raw`Égaliser, puis donner les deux expressions`,
      b: [
        { f: String.raw`B_\theta\times 2\pi r = \mu_0\,I \qquad\Longrightarrow\qquad \vec B = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        { p: String.raw`En fonction de $j_0$ : on remplace $I$, les $2\pi$ se simplifient.` },
        { f: String.raw`B_\theta = \frac{\mu_0}{2\pi r}\times\frac{2\pi j_0 R^2}{3} = \frac{\mu_0\,j_0\,R^2}{3r}` },
        { p: String.raw`C'est le champ d'un fil infini parcouru par $I$. De l'extérieur, on ne peut pas savoir comment le courant est réparti dans la section.` },
      ] },
  ],
  '2.4': [
    { t: String.raw`Valeur en $r = R$ par l'intérieur et par l'extérieur`,
      b: [
        { p: String.raw`On remplace $r$ par $R$ dans chaque formule et on compare.` },
        { f: String.raw`\text{intérieur : } \frac{\mu_0\,j_0\,R^2}{3R} = \frac{\mu_0\,j_0\,R}{3} \qquad\qquad \text{extérieur : } \frac{\mu_0\,j_0\,R^2}{3R} = \frac{\mu_0\,j_0\,R}{3}` },
        { p: String.raw`Même valeur : $B$ est continu en $r = R$. C'est normal pour un courant réparti en volume. Si tu trouvais deux valeurs différentes, il y aurait une erreur dans l'une des deux zones.` },
      ] },
    { t: String.raw`Allure de la courbe`,
      b: [
        { svg: figCourbe, cap: String.raw`$B_\theta$ en fonction de $r$ : parabole dans le conducteur, hyperbole à l'extérieur, raccordées en $r = R$.` },
        { list: [
          String.raw`Pour $r \lt R$ : $B_\theta$ est proportionnel à $r^2$. Départ de zéro avec une tangente horizontale, puis la courbe monte de plus en plus vite.`,
          String.raw`En $r = R$ : maximum, $\dfrac{\mu_0\,j_0\,R}{3}$.`,
          String.raw`Pour $r \gt R$ : $B_\theta$ est proportionnel à $\dfrac{1}{r}$, il décroît et tend vers zéro à l'infini.`,
        ] },
      ] },
  ],
  '2.5': [
    { t: String.raw`Ce qui ne change pas, et le signe du courant de la gaine`,
      b: [
        { p: String.raw`La gaine a le même axe et elle est invariante par rotation et par translation : les symétries sont les mêmes. On a toujours $\vec B = B_\theta(r)\,\vec e_\theta$, le même cercle d'Ampère orienté selon $\vec e_\theta$, et la même circulation $B_\theta\times 2\pi r$.` },
        { p: String.raw`Seul le courant enlacé change. Le contour est orienté avec le pouce selon $+\vec e_z$ : le conducteur central compte pour $+I$, la gaine, parcourue selon $-\vec e_z$, compte pour $-I$.` },
        { svg: figCoax, cap: String.raw`Les deux contours d'Ampère (pointillés jaunes), parcourus dans le sens de $\vec e_\theta$.` },
      ] },
    { t: String.raw`Entre le conducteur et la gaine : $R \lt r \lt R_2$`,
      b: [
        { p: String.raw`Le contour 1 entoure le conducteur central mais pas la gaine, qui est plus loin que lui. Le courant enlacé est $+I$, comme à la question 4.` },
        { f: String.raw`B_\theta\times 2\pi r = \mu_0\,I \qquad\Longrightarrow\qquad \vec B = \frac{\mu_0 I}{2\pi r}\,\vec e_\theta` },
        { p: String.raw`Le champ est inchangé : un courant situé à l'extérieur du contour ne compte pas.` },
      ] },
    { t: String.raw`À l'extérieur de la gaine : $r \gt R_2$`,
      b: [
        { p: String.raw`Le contour 2 entoure les deux conducteurs. On fait la somme algébrique :` },
        { f: String.raw`I_{\text{enlacé}} = I - I = 0 \qquad\Longrightarrow\qquad B_\theta\times 2\pi r = 0 \qquad\Longrightarrow\qquad \vec B = \vec 0` },
        { p: String.raw`C'est le principe du câble coaxial : aucun champ magnétique à l'extérieur. Comme la gaine est très fine, $B$ passe brusquement de $\dfrac{\mu_0 I}{2\pi R_2}$ à zéro en $r = R_2$.` },
      ] },
  ],
};

// ---------- Exercice 4 ----------
const I1 = `${it('I')}${sb('1')}`, I2 = `${it('I')}${sb('2')}`, B1 = `${it('B')}${sb('1')}`;
const axes = (x, y) => arr(x, y, x + 50, y) + tx(x + 56, y + 4, it('x')) + arr(x, y, x, y - 46) + tx(x - 4, y - 52, it('y'), 'end') + cOut(x, y) + tx(x - 12, y + 18, it('z'), 'end');

// Le champ du fil de part et d'autre, et les trois vecteurs sur le côté SP.
const figFilSP = svg(520, 292,
  ln(90, 272, 90, 20, ACC) + head(90, 100, -Math.PI / 2, ACC) + tx(76, 106, I1, 'end', ACC) +
  cOut(35, 60) + cOut(35, 230) + tx(14, 36, `ici ${B1} sort`) +
  cIn(160, 60) + cIn(160, 230) + cIn(340, 60) + cIn(340, 230) + cIn(430, 145) + tx(356, 64, `${B1} : entre dans la feuille`) +
  ln(240, 215, 240, 75, SUN) + head(240, 96, -Math.PI / 2, SUN) + tx(240, 234, it('S'), 'middle') + tx(240, 66, it('P'), 'middle') +
  tx(250, 112, `${I2} ${it('L')}`, 'start', SUN) +
  cIn(260, 145) + tx(272, 150, B1) +
  arr(240, 145, 160, 145, ACC) + tx(196, 136, `${it('F')}${sb('SP')}`, 'middle', ACC) +
  darr(92, 262, 238, 262) + tx(165, 282, it('d'), 'middle') +
  axes(440, 262));

// Les quatre forces sur le cadre.
const figForcesCadre = svg(520, 300,
  ln(70, 282, 70, 18, ACC) + head(70, 110, -Math.PI / 2, ACC) + tx(56, 116, I1, 'end', ACC) +
  rect(220, 80, 120, 140, SUN) +
  head(220, 118, -Math.PI / 2, SUN) + head(316, 80, 0, SUN) + head(340, 186, Math.PI / 2, SUN) + head(244, 220, Math.PI, SUN) +
  tx(232, 114, I2, 'start', SUN) +
  tx(214, 72, it('P'), 'end') + tx(346, 72, it('Q')) + tx(346, 236, it('R')) + tx(214, 236, it('S'), 'end') +
  cIn(290, 170) + tx(302, 175, B1) +
  arr(220, 150, 130, 150, ACC) + tx(175, 141, `${it('F')}${sb('SP')}`, 'middle', ACC) +
  arr(340, 150, 385, 150, ACC) + tx(392, 154, `${it('F')}${sb('QR')}`, 'start', ACC) +
  arr(280, 80, 280, 34, ACC) + tx(288, 46, `${it('F')}${sb('PQ')}`, 'start', ACC) +
  arr(280, 220, 280, 266, ACC) + tx(288, 264, `${it('F')}${sb('RS')}`, 'start', ACC) +
  axes(450, 270));

// Plaquette à effet Hall : porteur, vitesse, force magnétique, charges des faces, champ de Hall.
const figHallDet = (trou) => {
  const s = trou ? 1 : -1;
  const row = (y, ch) => [150, 180, 210, 240, 270, 300, 330].map((x) => tx(x, y, ch, 'middle')).join('');
  return svg(520, 262,
    rect(110, 70, 260, 110) +
    arr(40, 125, 108, 125, ACC) + arr(372, 125, 440, 125, ACC) + tx(60, 116, it('I'), 'middle', ACC) + tx(410, 116, it('I'), 'middle', ACC) +
    cOut(340, 96, SUN, 8) + tx(338, 118, it('B'), 'middle', SUN) +
    dot(200, 125, C, 4) + tx(200, 112, trou ? `+${it('e')}` : `−${it('e')}`, 'middle') +
    arr(200, 125, 200 + s * 56, 125) + tx(200 + s * 40, 142, it('v'), 'middle') +
    arr(200, 125, 200, 168, ACC) + tx(208, 162, `${it('F')}${sb('m')}`, 'start', ACC) +
    (trou ? arr(290, 165, 290, 85, SUN) : arr(290, 85, 290, 165, SUN)) + tx(298, 148, `${it('E')}${sb('H')}`, 'start', SUN) +
    row(62, trou ? '−' : '+') + row(197, trou ? '+' : '−') +
    tx(100, 74, `${it('y')} = +${it('b')}/2`, 'end') + tx(100, 186, `${it('y')} = −${it('b')}/2`, 'end') +
    axes(440, 240));
};

const ex4 = {
  '3.0': [
    { t: String.raw`Le champ du fil infini : la norme`,
      b: [
        { p: String.raw`Résultat de cours, à connaître : un fil infini parcouru par $I$ crée à la distance $r$ un champ de norme $\dfrac{\mu_0 I}{2\pi r}$, qui tourne autour du fil. Ici le fil est l'axe $(Oy)$ et le point est dans le plan $(Oxy)$ : sa distance au fil est son abscisse $x$.` },
        { f: String.raw`B_1 = \frac{\mu_0 I_1}{2\pi x}` },
      ] },
    { t: String.raw`Le champ du fil : direction et sens`,
      b: [
        { p: String.raw`Direction : le plan de la feuille $(Oxy)$ contient le fil et le point. C'est un plan de symétrie des courants, donc $\vec B_1$ lui est perpendiculaire : il est selon $\pm\vec e_z$.` },
        { p: String.raw`Sens : main droite, pouce selon le courant $I_1$ (vers le haut de la feuille). Les doigts s'enroulent autour du fil : ils sortent de la feuille à gauche du fil et y rentrent à droite. Pour $x \gt 0$, le champ entre dans la feuille : $-\vec e_z$.` },
        { f: String.raw`\vec B_1 = -\frac{\mu_0 I_1}{2\pi x}\,\vec e_z`, n: String.raw`Contrôle par le calcul : sens du courant $\wedge$ direction du fil vers le point, soit $\vec e_y\wedge\vec e_x = -\vec e_z$.` },
        { svg: figFilSP, cap: String.raw`Le champ $\vec B_1$ du fil (croix : il entre, point : il sort) et les trois vecteurs sur le côté $SP$ : le courant $I_2\,\vec L$ vers le haut, $\vec B_1$ qui entre, la force vers le fil.` },
      ] },
    { t: String.raw`La force de Laplace sur le côté $SP$`,
      b: [
        { p: String.raw`Pour un fil droit dans un champ uniforme, $\vec F = I\,\vec L\wedge\vec B$, où $\vec L$ est orienté dans le sens du courant. Le champ à utiliser est celui du fil infini, pas celui que le cadre crée lui-même.` },
        { p: String.raw`Tous les points de $SP$ ont la même abscisse $x = d$ : le champ y est bien uniforme. Le courant $I_2$ y va vers $+\vec e_y$, donc $I_2\,\vec L = I_2 L\,\vec e_y$.` },
        { f: String.raw`\vec F_{SP} = I_2 L\,\vec e_y\wedge\left(-\frac{\mu_0 I_1}{2\pi d}\,\vec e_z\right) = -\frac{\mu_0 I_1 I_2 L}{2\pi d}\,\big(\vec e_y\wedge\vec e_z\big)` },
      ] },
    { t: String.raw`Le sens du produit vectoriel $\vec e_y\wedge\vec e_z$`,
      b: [
        { p: String.raw`Ordre cyclique $x \to y \to z \to x$ : deux vecteurs qui se suivent donnent le troisième. Donc $\vec e_y\wedge\vec e_z = +\vec e_x$.` },
        { f: String.raw`\vec F_{SP} = -\frac{\mu_0 I_1 I_2 L}{2\pi d}\,\vec e_x` },
        { p: String.raw`Vérification à la main droite sur la figure : pouce selon le courant $I_2$ (vers le haut), index selon $\vec B_1$ (il s'enfonce dans la feuille), le majeur pointe vers la gauche. C'est bien $-\vec e_x$.` },
      ] },
    { t: String.raw`Attraction ou répulsion ?`,
      b: [
        { p: String.raw`Le fil est en $x = 0$ et le côté $SP$ en $x = d \gt 0$. Une force selon $-\vec e_x$ tire $SP$ vers le fil : le fil attire ce côté.` },
        { p: String.raw`On retrouve la règle du cours : deux courants parallèles et de même sens s'attirent, avec une force $\dfrac{\mu_0 I_1 I_2}{2\pi d}$ par unité de longueur.` },
      ] },
  ],
  '3.1': [
    { t: String.raw`Le côté $QR$ : même calcul, deux choses changent`,
      b: [
        { p: String.raw`Sur $QR$, le courant descend : $I_2\,\vec L = -I_2 L\,\vec e_y$. Et le côté est plus loin : $x = d + a$, donc $\vec B_1 = -\dfrac{\mu_0 I_1}{2\pi(d + a)}\,\vec e_z$.` },
        { f: String.raw`\vec F_{QR} = \big(-I_2 L\,\vec e_y\big)\wedge\left(-\frac{\mu_0 I_1}{2\pi(d + a)}\,\vec e_z\right) = +\frac{\mu_0 I_1 I_2 L}{2\pi(d + a)}\,\big(\vec e_y\wedge\vec e_z\big)` },
        { f: String.raw`\vec F_{QR} = +\frac{\mu_0 I_1 I_2 L}{2\pi(d + a)}\,\vec e_x`, n: String.raw`Toujours $\vec e_y\wedge\vec e_z = +\vec e_x$.` },
        { p: String.raw`Les deux signes moins se compensent. Main droite : pouce vers le bas, index dans la feuille, le majeur pointe vers la droite. $QR$ est repoussé : courants de sens opposés.` },
      ] },
    { t: String.raw`Les côtés $PQ$ et $RS$ : le champ n'y est pas uniforme`,
      b: [
        { svg: figForcesCadre, cap: String.raw`Les quatre forces. $\vec F_{SP}$ est deux fois plus longue que $\vec F_{QR}$ quand $a = d$. Les forces sur $PQ$ et $RS$ sont opposées.` },
        { p: String.raw`Sur ces côtés, $x$ varie de $d$ à $d + a$ : il faut raisonner sur un petit morceau $d\vec l$ à l'abscisse $x$, avec $d\vec F = I_2\,d\vec l\wedge\vec B_1$.` },
        { list: [
          String.raw`Sur $PQ$, le courant va vers $+\vec e_x$ : $d\vec l = dx\,\vec e_x$ et $\vec e_x\wedge(-\vec e_z) = +\vec e_y$. La force est vers le haut.`,
          String.raw`Sur $RS$, le courant va vers $-\vec e_x$ : le morceau situé à la même abscisse $x$ voit le même champ, avec un $d\vec l$ opposé. Sa force est l'opposée, vers le bas.`,
        ] },
        { p: String.raw`Les morceaux s'annulent deux par deux, donc $\vec F_{PQ} + \vec F_{RS} = \vec 0$. Pas besoin de calculer l'intégrale.` },
      ] },
    { t: String.raw`La force totale, en littéral`,
      b: [
        { f: String.raw`\vec F = \vec F_{SP} + \vec F_{QR} = -\frac{\mu_0 I_1 I_2 L}{2\pi d}\,\vec e_x + \frac{\mu_0 I_1 I_2 L}{2\pi(d + a)}\,\vec e_x` },
        { p: String.raw`On met $-\dfrac{\mu_0 I_1 I_2 L}{2\pi}$ en facteur :` },
        { f: String.raw`\vec F = -\frac{\mu_0 I_1 I_2 L}{2\pi}\left(\frac{1}{d} - \frac{1}{d + a}\right)\vec e_x` },
      ] },
    { t: String.raw`Réduire la parenthèse au même dénominateur`,
      b: [
        { f: String.raw`\frac{1}{d} - \frac{1}{d + a} = \frac{(d + a) - d}{d\,(d + a)} = \frac{a}{d\,(d + a)} \quad\Longrightarrow\quad \vec F = -\frac{\mu_0 I_1 I_2 L\,a}{2\pi\,d\,(d + a)}\,\vec e_x` },
        { p: String.raw`La parenthèse est positive ($d$ est plus petit que $d + a$) : la force totale est selon $-\vec e_x$. L'attraction du côté proche l'emporte, le cadre est attiré par le fil.` },
      ] },
    { t: String.raw`Application numérique à la main`,
      b: [
        { p: String.raw`Conversions : $L = 0{,}2\ \mathrm{m}$, $d = 0{,}02\ \mathrm{m}$, $d + a = 0{,}04\ \mathrm{m}$. Deux raccourcis :` },
        { f: String.raw`\frac{\mu_0}{2\pi} = \frac{4\pi\cdot 10^{-7}}{2\pi} = 2\cdot 10^{-7} \qquad\qquad \frac{1}{0{,}02} - \frac{1}{0{,}04} = 50 - 25 = 25\ \mathrm{m^{-1}}` },
        { p: String.raw`Puis on multiplie de gauche à droite : $2\cdot 10^{-7}\times 10 = 2\cdot 10^{-6}$ ; fois $5$ : $10^{-5}$ ; fois $0{,}2$ : $2\cdot 10^{-6}$ ; fois $25$ : $50\cdot 10^{-6}$.` },
        { f: String.raw`F = 2\cdot 10^{-7}\times 10\times 5\times 0{,}2\times 25 = 5\cdot 10^{-5}\ \mathrm{N}` },
      ] },
    { t: String.raw`Contrôle`,
      b: [
        { list: [
          String.raw`Avec l'autre forme : $\dfrac{a}{d\,(d + a)} = \dfrac{0{,}02}{0{,}02\times 0{,}04} = \dfrac{1}{0{,}04} = 25\ \mathrm{m^{-1}}$. Même valeur.`,
          String.raw`Avec $a = d$, la force sur $QR$ est la moitié de celle sur $SP$ : $F_{SP} = 10^{-4}\ \mathrm{N}$, $F_{QR} = 5\cdot 10^{-5}\ \mathrm{N}$, différence $5\cdot 10^{-5}\ \mathrm{N}$.`,
          String.raw`Force très faible : normal pour des courants de quelques ampères.`,
        ] },
        { warn: String.raw`Si le champ était uniforme, les forces sur $SP$ et $QR$ se compenseraient aussi et la force totale serait nulle. Ici elle ne l'est pas parce que $B_1$ diminue avec $x$.` },
      ] },
  ],
  '3.2': [
    { t: String.raw`La densité de courant dans la plaquette`,
      b: [
        { p: String.raw`Le courant va selon $\vec e_x$. La section qu'il traverse est perpendiculaire à $\vec e_x$ : c'est un rectangle de côtés $b$ (selon $y$) et $h$ (selon $z$), de surface $S = b\,h$. Le courant est uniforme, donc ici on a le droit d'écrire $I = j\,S$.` },
        { f: String.raw`j = \frac{I}{b\,h}` },
      ] },
    { t: String.raw`Le lien entre $j$ et la vitesse des porteurs`,
      b: [
        { p: String.raw`Rappel : $\vec j = n\,q\,\vec v$, avec $n$ porteurs par unité de volume, de charge $q$ et de vitesse $\vec v$. En norme, avec $|q| = e$ : $j = n\,e\,v$. On isole $v$, puis on remplace $j$ :` },
        { f: String.raw`v = \frac{j}{n\,e} = \frac{I}{n\,e\,b\,h}` },
        { p: String.raw`Unité : $\mathrm{A}$ divisé par $\mathrm{m^{-3}\cdot C\cdot m^2}$ donne $\mathrm{A\cdot m\cdot C^{-1}}$, soit des $\mathrm{m\cdot s^{-1}}$ puisque $1\ \mathrm{A} = 1\ \mathrm{C\cdot s^{-1}}$.` },
      ] },
    { t: String.raw`Le sens de déplacement des électrons`,
      b: [
        { p: String.raw`Dans $\vec j = n\,q\,\vec v$, la charge est $q = -e$, négative : $\vec v$ est de sens opposé à $\vec j$. Le courant va vers $+\vec e_x$, donc les électrons vont vers $-\vec e_x$.` },
        { f: String.raw`\vec v = -v\,\vec e_x \qquad\text{avec}\qquad v = \frac{I}{n\,e\,b\,h} \gt 0` },
      ] },
  ],
  '3.3': [
    { t: String.raw`La force magnétique sur un électron : poser le calcul`,
      b: [
        { p: String.raw`Partie magnétique de la force de Lorentz : $\vec F_m = q\,\vec v\wedge\vec B$. On remplace chaque terme avec son signe : $q = -e$, $\vec v = -v\,\vec e_x$, $\vec B = B\,\vec e_z$.` },
        { f: String.raw`\vec F_m = (-e)\,(-v\,\vec e_x)\wedge(B\,\vec e_z) = e\,v\,B\,\big(\vec e_x\wedge\vec e_z\big)`, n: String.raw`Les deux signes moins se compensent.` },
      ] },
    { t: String.raw`Le sens de $\vec e_x\wedge\vec e_z$, et la face atteinte`,
      b: [
        { p: String.raw`Ordre cyclique $x \to y \to z \to x$ : $\vec e_z\wedge\vec e_x = +\vec e_y$ (le $z$ puis le $x$ se suivent). Ici l'ordre est inversé, donc le signe aussi : $\vec e_x\wedge\vec e_z = -\vec e_y$.` },
        { f: String.raw`\vec F_m = -e\,v\,B\,\vec e_y` },
        { svg: figHallDet(false), cap: String.raw`L'électron va vers la gauche, $\vec B$ vient vers toi, la force $\vec F_m$ pousse l'électron vers la face du bas. Les signes montrent les charges accumulées.` },
        { p: String.raw`Main droite, en deux temps. D'abord $\vec v\wedge\vec B$ : pouce selon $\vec v$ (vers la gauche), index selon $\vec B$ (vers toi), le majeur pointe vers le haut. Puis on multiplie par $q = -e$, négatif : la force est vers le bas. Les électrons sont déviés vers la face $y = -\dfrac{b}{2}$.` },
      ] },
    { t: String.raw`Les charges sur les faces et le sens de $\vec E_H$`,
      b: [
        { p: String.raw`Les électrons s'accumulent sur la face $y = -\dfrac{b}{2}$ : elle devient négative. En face, il manque des électrons : la face $y = +\dfrac{b}{2}$ devient positive.` },
        { p: String.raw`Un champ électrique va toujours des charges positives vers les charges négatives. Le champ de Hall va donc du haut vers le bas : $\vec E_H = -E_H\,\vec e_y$ avec $E_H \gt 0$.` },
      ] },
    { t: String.raw`Le régime permanent : les deux forces se compensent`,
      b: [
        { p: String.raw`Tant que les électrons sont déviés, les charges s'accumulent et $E_H$ grandit. Ça s'arrête quand la force électrique $q\,\vec E_H$ compense exactement la force magnétique : les électrons filent alors tout droit.` },
        { f: String.raw`-e\,\vec E_H + \vec F_m = \vec 0 \qquad\text{soit}\qquad (-e)(-E_H\,\vec e_y) - e\,v\,B\,\vec e_y = \vec 0` },
        { f: String.raw`e\,E_H - e\,v\,B = 0 \qquad\Longrightarrow\qquad E_H = v\,B` },
        { p: String.raw`Contrôle du sens : la force électrique $+e\,E_H\,\vec e_y$ pousse l'électron vers le haut, à l'opposé de $\vec F_m$. Cohérent.` },
      ] },
    { t: String.raw`De $E_H$ à la tension $U_H$`,
      b: [
        { p: String.raw`Le champ $E_H$ est uniforme entre les deux faces, distantes de $b$ : la tension entre elles vaut champ fois distance, $U_H = E_H\times b$. On remplace $E_H$, puis $v$ par le résultat de la question précédente :` },
        { f: String.raw`U_H = v\,B\,b = \frac{I}{n\,e\,b\,h}\times B\times b = \frac{I\,B}{n\,e\,h}`, n: String.raw`Le $b$ du numérateur et celui du dénominateur se simplifient.` },
        { p: String.raw`C'est la formule de ton cours avec la constante de Hall $\dfrac{1}{n\,e}$ : dans le sujet l'épaisseur s'appelle $h$ et $e$ est la charge élémentaire.` },
      ] },
    { t: String.raw`La face au potentiel le plus élevé`,
      b: [
        { p: String.raw`Le champ électrique pointe vers les potentiels décroissants. $\vec E_H$ part de la face $y = +\dfrac{b}{2}$ : c'est elle qui est au potentiel le plus élevé. C'est aussi la face chargée positivement.` },
        { warn: String.raw`La largeur $b$ a disparu de $U_H$. Seule l'épaisseur $h$, mesurée le long de $\vec B$, reste : ne les confonds pas dans l'application numérique.` },
      ] },
  ],
  '3.4': [
    { t: String.raw`Convertir en unités SI`,
      b: [
        { list: [
          String.raw`$I = 1{,}6\ \mathrm{mA} = 1{,}6\cdot 10^{-3}\ \mathrm{A}$.`,
          String.raw`$h = 0{,}1\ \mathrm{mm} = 0{,}1\cdot 10^{-3}\ \mathrm{m} = 10^{-4}\ \mathrm{m}$.`,
          String.raw`$B = 0{,}5\ \mathrm{T}$, $n = 10^{22}\ \mathrm{m^{-3}}$ et $e = 1{,}6\cdot 10^{-19}\ \mathrm{C}$ sont déjà en SI.`,
        ] },
      ] },
    { t: String.raw`Le calcul à la main : nombres d'un côté, puissances de dix de l'autre`,
      b: [
        { f: String.raw`U_H = \frac{I\,B}{n\,e\,h} = \frac{1{,}6\cdot 10^{-3}\times 0{,}5}{10^{22}\times 1{,}6\cdot 10^{-19}\times 10^{-4}}` },
        { list: [
          String.raw`Numérateur : $1{,}6\times 0{,}5 = 0{,}8$, donc $0{,}8\cdot 10^{-3} = 8\cdot 10^{-4}$.`,
          String.raw`Dénominateur : $10^{22}\times 10^{-19}\times 10^{-4} = 10^{22 - 19 - 4} = 10^{-1}$, donc $1{,}6\cdot 10^{-1} = 0{,}16$.`,
        ] },
        { f: String.raw`U_H = \frac{8\cdot 10^{-4}}{0{,}16} = \frac{8}{16}\cdot\frac{10^{-4}}{10^{-2}} = 0{,}5\cdot 10^{-2} = 5\cdot 10^{-3}\ \mathrm{V} = 5\ \mathrm{mV}` },
        { p: String.raw`Astuce : les deux $1{,}6$ se simplifient directement, il reste $\dfrac{0{,}5\cdot 10^{-3}}{10^{-1}} = 5\cdot 10^{-3}$. Quelques millivolts : c'est l'ordre de grandeur attendu dans un semi-conducteur.` },
      ] },
    { t: String.raw`Avec des trous : refaire le produit vectoriel`,
      b: [
        { p: String.raw`Un trou a une charge $q = +e$ et se déplace dans le sens du courant : $\vec v = +v\,\vec e_x$. Deux signes changent par rapport à l'électron (charge et vitesse), donc le produit ne change pas :` },
        { f: String.raw`\vec F_m = (+e)\,(+v\,\vec e_x)\wedge(B\,\vec e_z) = e\,v\,B\,\big(\vec e_x\wedge\vec e_z\big) = -e\,v\,B\,\vec e_y` },
        { svg: figHallDet(true), cap: String.raw`Avec des trous : la force magnétique pousse encore vers la face du bas, mais ce sont des charges positives qui s'y accumulent. $\vec E_H$ change de sens.` },
        { p: String.raw`Main droite : pouce selon $\vec v$ (vers la droite), index selon $\vec B$ (vers toi), le majeur pointe vers le bas. La charge est positive, on ne retourne pas.` },
      ] },
    { t: String.raw`Conséquence pour la tension de Hall`,
      b: [
        { p: String.raw`Les trous vont vers la même face $y = -\dfrac{b}{2}$ que les électrons, mais elle devient positive au lieu de négative. Le champ $\vec E_H$ est maintenant selon $+\vec e_y$, et c'est la face $y = -\dfrac{b}{2}$ qui est au potentiel le plus élevé.` },
        { p: String.raw`La valeur ne change pas ($5\ \mathrm{mV}$, la formule ne contient que $|q| = e$), mais le signe de la tension mesurée entre les deux faces s'inverse. En pratique, le signe de $U_H$ dit si le semi-conducteur est dopé N (électrons) ou P (trous).` },
      ] },
  ],
};

export default {
  'em-td5b': {
    ...ex1,
    ...ex2,
    ...ex3,
    ...ex4,
  },
};

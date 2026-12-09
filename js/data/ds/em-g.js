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

export default {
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

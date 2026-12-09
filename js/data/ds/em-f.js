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

export default {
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

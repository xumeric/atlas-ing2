// Détail pas à pas du DS blanc em-td3 (potentiel et énergie électrostatiques).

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
const path = (pts, c = C, dash = '') =>
  `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join(' ')}" stroke="${c}" fill="none" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// ----- Exercice 1 : deux charges -----
const sDistances = svg(520, 240,
  arr(40, 180, 490, 180) + tx(494, 184, it('x')) +
  arr(260, 225, 260, 22) + tx(268, 28, it('y')) +
  ln(190, 180, 260, 58.8, C, '5 4') + ln(330, 180, 260, 58.8, C, '5 4') +
  dot(190, 180, ACC, 5) + dot(330, 180, SUN, 5) + dot(260, 180, C, 2.5) + dot(260, 58.8, C, 3) +
  tx(190, 203, `${it('A')} : +2${it('q')}`, 'middle', ACC) +
  tx(330, 203, `${it('B')} : −${it('q')}`, 'middle', SUN) +
  tx(268, 197, it('O')) + tx(270, 56, it('C')) +
  tx(225, 172, it('a'), 'middle') + tx(295, 172, it('a'), 'middle') +
  tx(210, 115, `2${it('a')}`, 'end') + tx(310, 115, `2${it('a')}`, 'start'));

const sZones = (() => {
  const y = 95, O = 230, a = 80;
  const A = O - a, B = O + a, z1 = O + a / 3, z2 = O + 3 * a;
  return svg(560, 160,
    arr(20, y, 535, y) + tx(540, y + 4, it('x')) +
    ln(A, 20, A, 140, C, '4 4') + ln(B, 20, B, 140, C, '4 4') +
    dot(A, y, ACC, 5) + dot(B, y, SUN, 5) + ln(O, y - 5, O, y + 5) +
    circ(z1, y, 6) + circ(z2, y, 6) +
    tx(A - 8, y + 22, `${it('A')} (−${it('a')})`, 'end', ACC) + tx(B + 8, y + 22, `${it('B')} (+${it('a')})`, 'start', SUN) +
    tx(O, y + 22, it('O'), 'middle') +
    tx(z1, y - 14, `${it('V')} = 0`, 'middle') + tx(z2, y - 14, `${it('V')} = 0`, 'middle') +
    tx(z1, y + 42, `${it('a')}/3`, 'middle') + tx(z2, y + 22, `3${it('a')}`, 'middle') +
    tx(80, 32, 'à gauche de A', 'middle') + tx(O, 32, 'entre A et B', 'middle') + tx(430, 32, 'à droite de B', 'middle'));
})();

// ----- Exercice 2 : anneau -----
const sAnneauPM = svg(520, 230,
  arr(50, 120, 480, 120) + tx(484, 124, it('z')) +
  `<ellipse cx="160" cy="120" rx="22" ry="80" stroke="${ACC}" fill="none" stroke-width="1.6"/>` +
  ln(160, 120, 160, 40, C, '5 4') + ln(160, 40, 380, 120, SUN) + ln(160, 200, 380, 120, SUN, '5 4') +
  path([[160, 108], [172, 108], [172, 120]]) +
  dot(160, 120, C, 2.5) + dot(380, 120, C, 3) + dot(160, 40, ACC, 3) + dot(160, 200, ACC, 3) +
  tx(132, 136, it('O'), 'end') + tx(384, 140, it('M'), 'middle') + tx(166, 32, it('P')) + tx(166, 218, `${it('P')}'`) +
  tx(152, 86, it('R'), 'end') + tx(270, 136, it('z'), 'middle') +
  tx(280, 62, `${it('PM')} = √(${it('R')}² + ${it('z')}²)`, 'start', SUN) +
  tx(300, 190, `même distance depuis ${it('P')}'`, 'start', SUN));

const sAnneauSym = svg(580, 230,
  arr(50, 120, 545, 120) + tx(550, 124, it('z')) +
  `<ellipse cx="160" cy="120" rx="22" ry="80" stroke="${ACC}" fill="none" stroke-width="1.6"/>` +
  ln(160, 40, 380, 120, C, '5 4') + ln(160, 200, 380, 120, C, '5 4') +
  dot(160, 120, C, 2.5) + dot(160, 40, ACC, 3) + dot(160, 200, ACC, 3) +
  arr(380, 120, 445.8, 143.9, ACC) + arr(380, 120, 445.8, 96.1, ACC) + arr(380, 120, 505, 120, SUN) + dot(380, 120, C, 3) +
  tx(132, 136, it('O'), 'end') + tx(374, 142, it('M'), 'end') + tx(166, 32, it('P')) + tx(166, 218, `${it('P')}'`) +
  tx(440, 166, `champ dû à ${it('P')}`, 'start', ACC) + tx(440, 82, `champ dû à ${it('P')}'`, 'start', ACC) +
  tx(470, 112, 'somme', 'start', SUN) +
  tx(250, 218, `les parties perpendiculaires à l'axe se compensent`, 'start'));

// ----- Exercice 3 : cylindre infini -----
const sCylSym = svg(600, 250,
  ln(40, 90, 500, 90) + ln(40, 170, 500, 170) + ln(12, 90, 40, 90, C, '3 4') + ln(500, 90, 528, 90, C, '3 4') +
  ln(12, 170, 40, 170, C, '3 4') + ln(500, 170, 528, 170, C, '3 4') +
  arr(20, 130, 560, 130, C, '7 4') + tx(566, 134, it('z')) +
  ln(270, 20, 270, 222, SUN, '6 4') +
  arr(270, 62, 270, 24, ACC) + dot(270, 62, C, 3) +
  tx(262, 66, it('M'), 'end') + tx(280, 34, `${it('E')}(${it('M')})`, 'start', ACC) +
  tx(262, 108, it('r'), 'end') +
  tx(70, 116, `charge ${it('ρ')} uniforme`) +
  tx(24, 30, `Π${sb('1')} : le plan de la feuille,`) + tx(24, 48, `il contient l'axe et ${it('M')}`) +
  tx(280, 240, `Π${sb('2')} : plan perpendiculaire à l'axe, passant par ${it('M')}`, 'start', SUN));

const sGaussCote = svg(560, 275,
  ln(40, 90, 500, 90) + ln(40, 170, 500, 170) + ln(12, 90, 40, 90, C, '3 4') + ln(500, 90, 528, 90, C, '3 4') +
  ln(12, 170, 40, 170, C, '3 4') + ln(500, 170, 528, 170, C, '3 4') +
  arr(20, 130, 545, 130, C, '7 4') + tx(548, 122, it('z')) +
  path([[180, 60], [360, 60], [360, 200], [180, 200], [180, 60]], SUN, '6 4') +
  arr(220, 60, 220, 28, ACC) + arr(270, 60, 270, 28, ACC) + arr(320, 60, 320, 28, ACC) +
  arr(220, 200, 220, 232, ACC) + arr(270, 200, 270, 232, ACC) + arr(320, 200, 320, 232, ACC) +
  arr(360, 110, 396, 110) + tx(402, 114, `${it('n')} : disques, flux nul`) +
  tx(334, 40, `surface latérale : ${it('E')} parallèle à ${it('n')}`, 'start', ACC) +
  darr(160, 130, 160, 60) + tx(152, 80, it('r'), 'end') +
  darr(180, 252, 360, 252) + tx(270, 269, it('h'), 'middle') +
  tx(60, 116, `charge ${it('ρ')}`) + tx(24, 30, 'vue de côté') +
  tx(368, 196, 'surface de Gauss', 'start', SUN));

const sGaussCoupe = svg(570, 235,
  circ(140, 105, 70, ACC) + circ(140, 105, 40, SUN, '6 4') + dot(140, 105, C, 2) +
  ln(140, 105, 189.5, 55.5) + tx(196, 50, it('R'), 'start', ACC) +
  ln(140, 105, 100, 105, SUN) + tx(120, 99, it('r'), 'middle', SUN) +
  tx(140, 200, `${it('r')} inférieur à ${it('R')}`, 'middle') +
  tx(140, 220, `charge intérieure : ${it('ρ')} π${it('r')}² ${it('h')}`, 'middle') +
  circ(425, 105, 42, ACC) + circ(425, 105, 74, SUN, '6 4') + dot(425, 105, C, 2) +
  ln(425, 105, 454.7, 75.3) + tx(436, 80, it('R'), 'end', ACC) +
  ln(425, 105, 351, 105, SUN) + tx(368, 99, it('r'), 'middle', SUN) +
  tx(425, 200, `${it('r')} supérieur à ${it('R')}`, 'middle') +
  tx(425, 220, `charge intérieure : ${it('ρ')} π${it('R')}² ${it('h')}`, 'middle'));

// ----- Exercice 4 : atome -----
const sCoquille = svg(560, 260,
  circ(140, 130, 110) + circ(140, 130, 78, SUN, '6 4') + circ(140, 130, 40, ACC) + circ(140, 130, 49, ACC) + dot(140, 130, C, 2.5) +
  tx(132, 146, it('O'), 'end') +
  arr(140, 130, 168.3, 101.7, ACC) + tx(146, 108, `${it('r')}'`, 'end', ACC) +
  ln(224, 60, 300, 44) + tx(306, 48, `boule du nuage, rayon ${it('R')}`) +
  ln(216, 112, 300, 100, SUN) + tx(306, 104, `sphère de rayon ${it('r')} : on compte`, 'start', SUN) + tx(306, 122, 'la charge du nuage qui est dedans', 'start', SUN) +
  ln(181, 152, 300, 176, ACC) + tx(306, 180, `coquille : rayon ${it('r')}', épaisseur ${it('dr')}'`, 'start', ACC) +
  tx(306, 198, `volume 4π${it('r')}'² ${it('dr')}'`, 'start', ACC));

const sGaussSphere = (() => {
  const inward = (cx, cy, r) => [45, 135, 225, 315].map((d) => {
    const t = (d * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
    return arr(cx + r * c, cy + r * s, cx + (r - 22) * c, cy + (r - 22) * s, C);
  }).join('');
  return svg(570, 240,
    circ(140, 105, 78, ACC) + circ(140, 105, 48, SUN, '6 4') + dot(140, 105, C, 2.5) + inward(140, 105, 48) +
    tx(224, 60, it('R'), 'start', ACC) + ln(195.2, 49.8, 220, 56, ACC) +
    tx(140, 205, `${it('r')} inférieur à ${it('R')} : une partie du nuage`, 'middle') +
    tx(140, 225, `charge intérieure ${it('Q')}(${it('r')})`, 'middle') +
    circ(425, 105, 44, ACC) + circ(425, 105, 80, SUN, '6 4') + dot(425, 105, C, 2.5) + inward(425, 105, 80) +
    tx(425, 205, `${it('r')} supérieur à ${it('R')} : tout le nuage`, 'middle') +
    tx(425, 225, `charge intérieure −${it('e')}`, 'middle') +
    tx(286, 24, 'pointillés : sphère de Gauss', 'middle', SUN));
})();

const sAxeR = svg(560, 150,
  arr(50, 95, 530, 95) + tx(536, 99, it('r')) +
  dot(50, 95, C, 3) + ln(300, 88, 300, 102) + ln(160, 88, 160, 102) + ln(300, 20, 300, 135, C, '4 4') +
  tx(50, 118, 'noyau', 'middle') + tx(160, 118, it('r'), 'middle') + tx(308, 118, it('R')) +
  darr(160, 70, 300, 70, SUN) + tx(230, 60, `on intègre ${it('E')} de ${it('r')} à ${it('R')}`, 'middle', SUN) +
  tx(415, 60, `${it('E')} = 0 : ${it('V')} constant`, 'middle', ACC) + tx(415, 78, `égal à ${it('V')}(∞) = 0`, 'middle', ACC) +
  tx(308, 34, `${it('V')}(${it('R')}) = 0`));

export default {
  'em-td3': {
    // =======================================================================
    // Exercice 1 : deux charges ponctuelles
    // =======================================================================
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et avec quel outil`,
        b: [
          { p: String.raw`Tu as deux charges ponctuelles et une référence $V = 0$ à l'infini. Le cours donne le potentiel d'une charge ponctuelle $q$ à la distance $r$ : $V = \dfrac{Kq}{r}$, avec $K = \dfrac{1}{4\pi\varepsilon_0}$.` },
          { p: String.raw`Le potentiel est additif : tu calcules le potentiel de chaque charge seule, puis tu fais la somme. Ce sont des nombres, chacun avec le signe de sa charge.` },
        ] },
      { t: String.raw`Écrire $V(M)$`,
        b: [
          { list: [
            String.raw`Charge en $A$ : $q_A = +2q$, à la distance $r_A$ de $M$. Elle donne $\dfrac{K\,(2q)}{r_A}$.`,
            String.raw`Charge en $B$ : $q_B = -q$, à la distance $r_B$ de $M$. Elle donne $\dfrac{K\,(-q)}{r_B}$.`,
          ] },
          { f: String.raw`V(M) = \frac{2Kq}{r_A} - \frac{Kq}{r_B} = K\left(\frac{2q}{r_A} - \frac{q}{r_B}\right)` },
          { warn: String.raw`Aucune projection, aucun angle : le potentiel n'est pas un vecteur. Seules les distances comptent.` },
        ] },
      { t: String.raw`Lire les distances pour $O$ et pour $C$`,
        b: [
          { svg: sDistances, cap: String.raw`$O$ est à la distance $a$ de chaque charge. $C$ est à la distance $2a$ de chaque charge (c'est l'énoncé : $AC = BC = 2a$).` },
          { p: String.raw`Dans les deux cas $r_A = r_B$ : la parenthèse devient $\dfrac{2q - q}{r} = \dfrac{q}{r}$.` },
        ] },
      { t: String.raw`Calculer $V(O)$ à la main`,
        b: [
          { f: String.raw`V(O) = K\left(\frac{2q}{a} - \frac{q}{a}\right) = \frac{Kq}{a}` },
          { p: String.raw`Convertis d'abord : $q = 2\cdot 10^{-9}\ \mathrm{C}$ et $a = 3\cdot 10^{-2}\ \mathrm{m}$. Le numérateur : $9\cdot 10^{9}\times 2\cdot 10^{-9} = 18$ (les puissances de dix se compensent).` },
          { f: String.raw`V(O) = \frac{18}{3\cdot 10^{-2}} = 6\cdot 10^{2} = 600\ \mathrm{V}` },
        ] },
      { t: String.raw`Calculer $V(C)$ et contrôler`,
        b: [
          { f: String.raw`V(C) = K\left(\frac{2q}{2a} - \frac{q}{2a}\right) = \frac{Kq}{2a} = \frac{V(O)}{2} = 300\ \mathrm{V}` },
          { p: String.raw`Contrôle du signe : à distance égale des deux charges, c'est la plus grosse, $+2q$, qui l'emporte. Les deux potentiels sont bien positifs. Et $C$ est deux fois plus loin que $O$ : potentiel deux fois plus petit.` },
        ] },
    ],
    '0.1': [
      { t: String.raw`Traduire $V = 0$ en une condition sur les distances`,
        b: [
          { p: String.raw`Tu repars de $V(M) = K\left(\dfrac{2q}{r_A} - \dfrac{q}{r_B}\right)$. Comme $K$ et $q$ ne sont pas nuls, $V = 0$ quand la parenthèse est nulle.` },
          { f: String.raw`\frac{2}{r_A} = \frac{1}{r_B} \quad\Longleftrightarrow\quad r_A = 2\,r_B` },
          { p: String.raw`En mots : il faut être deux fois plus loin de la charge $+2q$ que de la charge $-q$.` },
        ] },
      { t: String.raw`Écrire les distances sur l'axe, zone par zone`,
        b: [
          { p: String.raw`Sur l'axe $(Ox)$, $M$ a pour abscisse $x$. Une distance est positive : $r_A = |x + a|$ et $r_B = |x - a|$. Pour enlever les valeurs absolues, tu dois savoir de quel côté de $A$ et de $B$ tu te trouves.` },
          { svg: sZones, cap: String.raw`Les trois zones de l'axe, et les deux points que l'on va trouver (cercles).` },
        ] },
      { t: String.raw`Zone entre $A$ et $B$`,
        b: [
          { p: String.raw`Ici $-a \lt x \lt a$ : $x + a$ est positif, $x - a$ est négatif. Donc $r_A = x + a$ et $r_B = a - x$.` },
          { f: String.raw`x + a = 2\,(a - x) \;\Longrightarrow\; x + a = 2a - 2x \;\Longrightarrow\; 3x = a \;\Longrightarrow\; x = \frac{a}{3}` },
          { p: String.raw`$\dfrac{a}{3}$ est bien entre $-a$ et $a$ : la solution est acceptée.` },
        ] },
      { t: String.raw`Zones extérieures`,
        b: [
          { p: String.raw`À droite de $B$ ($x \gt a$) : $r_A = x + a$ et $r_B = x - a$.` },
          { f: String.raw`x + a = 2\,(x - a) \;\Longrightarrow\; x + a = 2x - 2a \;\Longrightarrow\; x = 3a` },
          { p: String.raw`$3a$ est bien à droite de $B$ : acceptée. À gauche de $A$ ($x \lt -a$) : $r_A = -x - a$ et $r_B = a - x$, donc $-x - a = 2a - 2x$, soit $x = 3a$. Cette valeur n'est pas à gauche de $A$ : rejetée.` },
          { p: String.raw`C'est logique : à gauche de $A$, tu es plus près de la plus grosse charge, son potentiel positif l'emporte toujours.` },
        ] },
      { t: String.raw`Valeurs et contrôle`,
        b: [
          { f: String.raw`x = \frac{a}{3} = \frac{3\ \mathrm{cm}}{3} = 1\ \mathrm{cm} \qquad\text{et}\qquad x = 3a = 9\ \mathrm{cm}` },
          { list: [
            String.raw`En $x = \dfrac{a}{3}$ : $r_A = \dfrac{4a}{3}$ et $r_B = \dfrac{2a}{3}$. On a bien $r_A = 2\,r_B$.`,
            String.raw`En $x = 3a$ : $r_A = 4a$ et $r_B = 2a$. On a bien $r_A = 2\,r_B$.`,
          ] },
        ] },
      { t: String.raw`Le champ en ces deux points`,
        b: [
          { p: String.raw`Rappel : une charge positive crée un champ qui s'éloigne d'elle, une charge négative un champ qui pointe vers elle, de norme $\dfrac{K|q|}{r^2}$.` },
          { list: [
            String.raw`En $x = \dfrac{a}{3}$ (entre les charges) : $+2q$, à gauche, pousse vers la droite ; $-q$, à droite, attire vers la droite. Les deux champs sont selon $+\vec u_x$ : ils s'ajoutent, le total ne peut pas être nul.`,
            String.raw`En $x = 3a$ (à droite des deux charges) : $+2q$, à la distance $4a$, pousse vers la droite ; $-q$, à la distance $2a$, attire vers la gauche.`,
          ] },
          { f: String.raw`E_x(3a) = \frac{K\,(2q)}{(4a)^2} - \frac{Kq}{(2a)^2} = \frac{Kq}{8a^2} - \frac{2Kq}{8a^2} = -\frac{Kq}{8a^2} \neq 0` },
          { warn: String.raw`$V = 0$ ne veut pas dire $\vec E = \vec 0$. Le champ mesure la pente de $V$ ($\vec E = -\overrightarrow{\mathrm{grad}}\,V$), pas sa valeur : $V$ peut passer par zéro en descendant.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`L'outil : travail et différence de potentiel`,
        b: [
          { p: String.raw`Cours : le travail de la force électrostatique sur une charge $q$ qui va de $A$ à $B$ est $W_{AB} = q\,(V_A - V_B)$, potentiel de départ moins potentiel d'arrivée.` },
          { p: String.raw`Ici la charge déplacée est $q_0$, le départ est $C$, l'arrivée est $O$. Les potentiels créés par $q_A$ et $q_B$ sont ceux de la première question : $V_C = 300\ \mathrm{V}$ et $V_O = 600\ \mathrm{V}$.` },
        ] },
      { t: String.raw`Le calcul à la main`,
        b: [
          { f: String.raw`W_{CO} = q_0\,(V_C - V_O) = 5\cdot 10^{-9}\times(300 - 600) = 5\cdot 10^{-9}\times(-300)` },
          { p: String.raw`$5\times 300 = 1500 = 1{,}5\cdot 10^{3}$, puis $10^{3}\times 10^{-9} = 10^{-6}$.` },
          { f: String.raw`W_{CO} = -1{,}5\cdot 10^{-6}\ \mathrm{J} = -1{,}5\ \mathrm{\mu J}` },
          { warn: String.raw`$q_0$ ne figure pas dans $V_C$ ni dans $V_O$ : le potentiel est celui créé par les autres charges, pas par la charge qu'on déplace.` },
        ] },
      { t: String.raw`Le chemin n'intervient pas`,
        b: [
          { p: String.raw`La formule ne contient que $V_C$ et $V_O$. C'est la définition même du potentiel : la circulation de $\vec E$ entre deux points ne dépend pas du chemin suivi. La force $q_0\vec E$ est conservative.` },
          { p: String.raw`Ligne droite de $C$ à $O$ ou détour quelconque : même travail.` },
        ] },
      { t: String.raw`Le signe, puis le travail de l'opérateur`,
        b: [
          { p: String.raw`$W_{CO}$ est négatif : la charge positive $q_0$ va de $300\ \mathrm{V}$ vers $600\ \mathrm{V}$, elle remonte les potentiels. La force électrostatique, qui pousse une charge positive vers les potentiels décroissants, freine ce déplacement.` },
          { p: String.raw`Théorème de l'énergie cinétique entre $C$ et $O$ : deux forces travaillent, la force électrostatique et celle de l'opérateur. La charge est immobile au départ et à l'arrivée, donc $\Delta E_C = 0$.` },
          { f: String.raw`0 = W_{CO} + W_{\text{op}} \;\Longrightarrow\; W_{\text{op}} = -W_{CO} = +1{,}5\ \mathrm{\mu J}` },
        ] },
    ],
    '0.3': [
      { t: String.raw`L'outil : énergie potentielle de deux charges`,
        b: [
          { p: String.raw`Cours : une charge $q$ placée en un point de potentiel $V$ a l'énergie potentielle $E_P = q\,V$. Tu places $q_B$ dans le potentiel créé par $q_A$ au point $B$, qui vaut $\dfrac{K\,q_A}{AB}$.` },
          { f: String.raw`E_P = q_B\times\frac{K\,q_A}{AB} = \frac{K\,q_A\,q_B}{AB}` },
          { p: String.raw`La distance qui compte est celle entre les deux charges : $AB = 2a$ (de $-a$ à $+a$).` },
        ] },
      { t: String.raw`L'expression littérale`,
        b: [
          { f: String.raw`E_P = \frac{K\,(2q)\,(-q)}{2a} = -\frac{2\,K\,q^2}{2a} = -\frac{K\,q^2}{a}` },
          { warn: String.raw`Garde les signes des charges dans le produit $q_A\,q_B$, et ne compte cette énergie qu'une fois : c'est l'énergie de la paire.` },
        ] },
      { t: String.raw`L'application numérique sans calculatrice`,
        b: [
          { p: String.raw`Astuce : $\dfrac{Kq}{a}$ a déjà été calculé, c'est $V(O) = 600\ \mathrm{V}$. Il reste à multiplier par $q$.` },
          { f: String.raw`E_P = -\frac{Kq}{a}\times q = -600\times 2\cdot 10^{-9} = -1200\cdot 10^{-9} = -1{,}2\cdot 10^{-6}\ \mathrm{J}` },
        ] },
      { t: String.raw`Lire le signe`,
        b: [
          { p: String.raw`Le zéro de $E_P$ correspond aux charges infiniment éloignées. $E_P$ négative : le système a moins d'énergie que séparé. Les charges de signes opposés s'attirent, elles se sont rapprochées toutes seules.` },
          { p: String.raw`Pour les séparer jusqu'à l'infini, un opérateur doit fournir $-E_P = 1{,}2\ \mathrm{\mu J}$.` },
        ] },
    ],

    // =======================================================================
    // Exercice 2 : champ et potentiel reliés par le gradient
    // =======================================================================
    '1.0': [
      { t: String.raw`L'unité de $k$`,
        b: [
          { p: String.raw`Regarde une composante : $E_x = k\,y$. Donc $k = \dfrac{E_x}{y}$ : un champ divisé par une longueur.` },
          { f: String.raw`[k] = \frac{\mathrm{V\cdot m^{-1}}}{\mathrm{m}} = \mathrm{V\cdot m^{-2}}` },
        ] },
      { t: String.raw`Poser les trois équations`,
        b: [
          { p: String.raw`Cours, en cartésien : $E_x = -\dfrac{\partial V}{\partial x}$, $E_y = -\dfrac{\partial V}{\partial y}$, $E_z = -\dfrac{\partial V}{\partial z}$. Tu lis les composantes de $\vec E_1$ : $E_x = k\,y$, $E_y = k\,(x + z)$, $E_z = k\,y$. Tu fais passer le signe moins de l'autre côté.` },
          { f: String.raw`\frac{\partial V_1}{\partial x} = -k\,y \qquad \frac{\partial V_1}{\partial y} = -k\,(x + z) \qquad \frac{\partial V_1}{\partial z} = -k\,y` },
          { p: String.raw`Plan : intégrer la première, puis utiliser les deux autres pour trouver ce que la première ne voit pas.` },
        ] },
      { t: String.raw`Intégrer la première par rapport à $x$`,
        b: [
          { p: String.raw`Dans $\dfrac{\partial V_1}{\partial x} = -k\,y$, la variable est $x$ ; $y$ se comporte comme une constante. Une primitive de $-k\,y$ par rapport à $x$ est $-k\,y\,x$.` },
          { f: String.raw`V_1 = -k\,x\,y + g(y, z)` },
          { warn: String.raw`La « constante » d'intégration est tout ce qui disparaît quand on dérive par rapport à $x$ : une fonction quelconque de $y$ et $z$. Si tu écris juste « + cste », tu perds le terme en $y\,z$.` },
        ] },
      { t: String.raw`Utiliser la deuxième équation pour trouver $g$`,
        b: [
          { p: String.raw`Tu dérives ton $V_1$ par rapport à $y$ et tu compares à ce que l'équation impose.` },
          { f: String.raw`\frac{\partial V_1}{\partial y} = -k\,x + \frac{\partial g}{\partial y} \qquad\text{doit valoir}\qquad -k\,x - k\,z` },
          { p: String.raw`Les $-k\,x$ se simplifient : $\dfrac{\partial g}{\partial y} = -k\,z$. Tu intègres par rapport à $y$ ($z$ est constant) : $g = -k\,y\,z + h(z)$. Cette fois la « constante » ne peut plus dépendre que de $z$.` },
          { f: String.raw`V_1 = -k\,x\,y - k\,y\,z + h(z)` },
        ] },
      { t: String.raw`Utiliser la troisième équation, puis la condition en $O$`,
        b: [
          { f: String.raw`\frac{\partial V_1}{\partial z} = -k\,y + h'(z) \qquad\text{doit valoir}\qquad -k\,y` },
          { p: String.raw`Donc $h'(z) = 0$ : $h$ est une vraie constante. En $(0, 0, 0)$ les deux premiers termes sont nuls, il reste $V_1(0,0,0) = h = V_0$.` },
          { f: String.raw`V_1 = V_0 - k\,x\,y - k\,y\,z = V_0 - k\,y\,(x + z)` },
        ] },
      { t: String.raw`Vérifier en redérivant`,
        b: [
          { list: [
            String.raw`$-\dfrac{\partial V_1}{\partial x} = k\,y$ : c'est $E_x$.`,
            String.raw`$-\dfrac{\partial V_1}{\partial y} = k\,(x + z)$ : c'est $E_y$.`,
            String.raw`$-\dfrac{\partial V_1}{\partial z} = k\,y$ : c'est $E_z$.`,
          ] },
          { p: String.raw`Cette vérification prend trente secondes et attrape toutes les erreurs de signe.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`Poser les équations en cylindrique`,
        b: [
          { p: String.raw`L'énoncé rappelle le gradient en cylindrique. Avec $\vec E_2 = -\overrightarrow{\mathrm{grad}}\,V_2$ : $E_r = -\dfrac{\partial V_2}{\partial r}$ et $E_\theta = -\dfrac{1}{r}\,\dfrac{\partial V_2}{\partial \theta}$. Il n'y a pas de composante selon $\vec u_z$ : $V_2$ ne dépend pas de $z$.` },
          { f: String.raw`\frac{\partial V_2}{\partial r} = -\frac{A\cos\theta}{r^2} \qquad\qquad \frac{1}{r}\,\frac{\partial V_2}{\partial \theta} = -\frac{A\sin\theta}{r^2}` },
          { p: String.raw`Multiplie tout de suite la deuxième par $r$ pour l'avoir sous une forme simple : $\dfrac{\partial V_2}{\partial \theta} = -\dfrac{A\sin\theta}{r}$.` },
          { warn: String.raw`Le facteur $\dfrac{1}{r}$ devant la dérivée en $\theta$ est le piège de la question. Sans lui, les deux équations paraissent incompatibles.` },
        ] },
      { t: String.raw`Intégrer la première par rapport à $r$`,
        b: [
          { p: String.raw`$\theta$ est constant pendant cette intégration. Une primitive de $-\dfrac{1}{r^2}$ est $\dfrac{1}{r}$ (vérifie : la dérivée de $\dfrac{1}{r}$ est $-\dfrac{1}{r^2}$).` },
          { f: String.raw`V_2 = \frac{A\cos\theta}{r} + g(\theta)` },
          { p: String.raw`La « constante » est une fonction de $\theta$, la variable qu'on n'a pas touchée.` },
        ] },
      { t: String.raw`Utiliser la deuxième équation pour trouver $g$`,
        b: [
          { p: String.raw`Tu dérives $V_2$ par rapport à $\theta$ : la dérivée de $\cos\theta$ est $-\sin\theta$.` },
          { f: String.raw`\frac{\partial V_2}{\partial \theta} = -\frac{A\sin\theta}{r} + g'(\theta) \qquad\text{doit valoir}\qquad -\frac{A\sin\theta}{r}` },
          { p: String.raw`Donc $g'(\theta) = 0$ : $g$ est une constante, notée $c$.` },
        ] },
      { t: String.raw`Fixer la constante et contrôler`,
        b: [
          { p: String.raw`Quand $r$ tend vers l'infini, $\dfrac{A\cos\theta}{r}$ tend vers $0$ : il reste $V_2 \to c$. L'énoncé impose $V_2 \to 0$, donc $c = 0$.` },
          { f: String.raw`V_2(r, \theta) = \frac{A\cos\theta}{r}` },
          { p: String.raw`Contrôle : $-\dfrac{\partial V_2}{\partial r} = \dfrac{A\cos\theta}{r^2}$, c'est $E_r$ ; $-\dfrac{1}{r}\,\dfrac{\partial V_2}{\partial \theta} = \dfrac{A\sin\theta}{r^2}$, c'est $E_\theta$.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`Ce qu'on cherche, et avec quel outil`,
        b: [
          { p: String.raw`« Calcul direct » veut dire : sommer les potentiels de tous les petits morceaux de charge, sans calculer $\vec E$. C'est permis parce que l'anneau est une distribution finie et que $V$ est nul à l'infini.` },
          { f: String.raw`V(M) = \int \frac{dq}{4\pi\varepsilon_0\,PM}`, n: String.raw`$P$ parcourt l'anneau, $dq$ est la charge portée par le petit morceau situé en $P$.` },
        ] },
      { t: String.raw`La distance $PM$ est la même pour tout l'anneau`,
        b: [
          { svg: sAnneauPM, cap: String.raw`Le triangle $OPM$ est rectangle en $O$ : $OP = R$, $OM = z$.` },
          { p: String.raw`L'axe est perpendiculaire au plan de l'anneau. Pythagore dans le triangle $OPM$ : $PM^2 = R^2 + z^2$. Cela ne dépend pas de la position de $P$ sur l'anneau.` },
        ] },
      { t: String.raw`Sortir la constante et sommer les charges`,
        b: [
          { p: String.raw`Dans l'intégrale, tout est constant sauf $dq$. Tu sors $\dfrac{1}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}$, et il reste $\displaystyle\int dq$, la charge totale $Q$.` },
          { f: String.raw`V(z) = \frac{1}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}\int dq = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + z^2}}` },
          { p: String.raw`Version détaillée si tu préfères : $dq = \lambda\,dl = \lambda\,R\,d\theta$ avec $\lambda = \dfrac{Q}{2\pi R}$, et $\displaystyle\int_0^{2\pi}\lambda\,R\,d\theta = \lambda\times 2\pi R = Q$.` },
        ] },
      { t: String.raw`Contrôler par un cas limite`,
        b: [
          { p: String.raw`Très loin de l'anneau ($|z|$ très grand devant $R$) : $\sqrt{R^2 + z^2} \approx |z|$, donc $V \approx \dfrac{Q}{4\pi\varepsilon_0\,|z|}$. C'est le potentiel d'une charge ponctuelle $Q$ : de loin, l'anneau ressemble à un point.` },
          { p: String.raw`$V$ ne dépend que de $z^2$ : même valeur en $z$ et en $-z$, ce qui est normal puisque l'anneau est symétrique par rapport à son plan.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`La direction du champ par symétrie`,
        b: [
          { p: String.raw`Rappel : $\vec E(M)$ appartient à tout plan de symétrie des charges passant par $M$. Tout plan contenant l'axe $(Oz)$ coupe l'anneau en deux moitiés identiques : c'est un plan de symétrie, et il passe par $M$.` },
          { svg: sAnneauSym, cap: String.raw`Deux morceaux opposés $P$ et $P'$ (ici pour $Q \gt 0$) : il ne reste que la composante selon l'axe.` },
          { p: String.raw`$\vec E(M)$ est dans tous ces plans à la fois, donc sur leur intersection, l'axe : $\vec E(M) = E_z\,\vec u_z$.` },
        ] },
      { t: String.raw`Relier $E_z$ à $V(z)$`,
        b: [
          { p: String.raw`$\vec E = -\overrightarrow{\mathrm{grad}}\,V$ donne $E_z = -\dfrac{\partial V}{\partial z}$. Sur l'axe tu connais $V$ en fonction de $z$, c'est exactement ce qu'il faut. Écris $V$ avec une puissance pour dériver facilement.` },
          { f: String.raw`V(z) = \frac{Q}{4\pi\varepsilon_0}\,\left(R^2 + z^2\right)^{-1/2}` },
          { warn: String.raw`Tu ne connais $V$ que sur l'axe : tu ne peux pas dériver par rapport à $r$ ou $\theta$. Ce sont les symétries qui garantissent que les autres composantes sont nulles sur l'axe.` },
        ] },
      { t: String.raw`Dériver`,
        b: [
          { p: String.raw`Dérivée d'une fonction composée $u^n$ : $n\,u'\,u^{n-1}$, avec $u = R^2 + z^2$, $u' = 2z$ et $n = -\dfrac{1}{2}$.` },
          { f: String.raw`\frac{d}{dz}\left(R^2 + z^2\right)^{-1/2} = -\frac{1}{2}\times 2z\times\left(R^2 + z^2\right)^{-3/2} = -\frac{z}{\left(R^2 + z^2\right)^{3/2}}` },
          { p: String.raw`Le signe moins de $E_z = -\dfrac{dV}{dz}$ compense celui de la dérivée.` },
          { f: String.raw`\vec E(M) = \frac{Q\,z}{4\pi\varepsilon_0\,\left(R^2 + z^2\right)^{3/2}}\,\vec u_z` },
        ] },
      { t: String.raw`Au centre $O$, et contrôle`,
        b: [
          { p: String.raw`Tu fais $z = 0$. Dans $\vec E$, le numérateur s'annule : $\vec E(O) = \vec 0$. Dans $V$ : $\sqrt{R^2} = R$, donc $V(O) = \dfrac{Q}{4\pi\varepsilon_0\,R}$, qui n'est pas nul.` },
          { p: String.raw`Commentaire : en $O$, $\sqrt{R^2 + z^2}$ est minimal, donc $V$ passe par un extremum sur l'axe et sa dérivée est nulle. Le champ s'annule là où $V$ est extrémal, pas là où $V$ vaut zéro. C'est l'inverse de l'exercice 1, où $V = 0$ avec un champ non nul.` },
          { p: String.raw`Contrôles : pour $Q \gt 0$, $E_z$ a le signe de $z$, le champ s'éloigne de l'anneau des deux côtés. Très loin, $(R^2 + z^2)^{3/2} \approx |z|^3$ et la norme devient $\dfrac{Q}{4\pi\varepsilon_0 z^2}$ : la charge ponctuelle.` },
        ] },
    ],

    // =======================================================================
    // Exercice 3 : cylindre infini chargé en volume
    // =======================================================================
    '2.0': [
      { t: String.raw`Les deux règles à appliquer`,
        b: [
          { list: [
            String.raw`Direction : $\vec E(M)$ appartient à tout plan de symétrie des charges qui passe par $M$.`,
            String.raw`Variables : si la distribution est inchangée quand on fait varier une coordonnée, le champ ne dépend pas de cette coordonnée.`,
          ] },
          { p: String.raw`Il faut donc chercher des plans de symétrie passant par $M$ (pas ailleurs), puis les invariances.` },
        ] },
      { t: String.raw`Trouver deux plans de symétrie passant par $M$`,
        b: [
          { svg: sCylSym, cap: String.raw`Le cylindre vu de côté, avec les deux plans de symétrie passant par $M$.` },
          { list: [
            String.raw`$\Pi_1$, le plan qui contient l'axe $(Oz)$ et $M$ : il coupe le cylindre en deux moitiés identiques.`,
            String.raw`$\Pi_2$, le plan perpendiculaire à l'axe passant par $M$ : le cylindre est infini, il y a autant de charges d'un côté que de l'autre, disposées pareil.`,
          ] },
          { warn: String.raw`$\Pi_2$ n'est un plan de symétrie que parce que le cylindre est infini. Pour un cylindre de longueur finie, seul le plan médian le serait.` },
        ] },
      { t: String.raw`En déduire la direction`,
        b: [
          { p: String.raw`$\vec E(M)$ est dans $\Pi_1$ et dans $\Pi_2$, donc sur la droite où ils se coupent. Cette droite passe par $M$, coupe l'axe et lui est perpendiculaire : c'est la droite radiale, dirigée par $\vec u_r$.` },
          { p: String.raw`Le champ n'a donc ni composante selon $\vec u_\theta$, ni composante selon $\vec u_z$.` },
        ] },
      { t: String.raw`Les invariances, puis la conclusion`,
        b: [
          { list: [
            String.raw`Translation le long de $(Oz)$ : le cylindre infini glisse sur lui-même, rien ne change. $E$ ne dépend pas de $z$.`,
            String.raw`Rotation autour de $(Oz)$ : rien ne change non plus. $E$ ne dépend pas de $\theta$.`,
          ] },
          { f: String.raw`\vec E(M) = E(r)\,\vec u_r` },
          { p: String.raw`Il reste une seule fonction inconnue d'une seule variable : c'est ce qui va rendre le théorème de Gauss utilisable.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`L'outil : le théorème de Gauss`,
        b: [
          { p: String.raw`Le flux de $\vec E$ sortant d'une surface fermée vaut la charge intérieure divisée par $\varepsilon_0$.` },
          { f: String.raw`\Phi = \oiint \vec E\cdot d\vec S = \frac{Q_{\text{int}}}{\varepsilon_0}` },
          { p: String.raw`Tu le choisis parce que $\vec E = E(r)\,\vec u_r$ : en prenant une surface sur laquelle $r$ est constant, $E$ sortira de l'intégrale.` },
        ] },
      { t: String.raw`Choisir la surface et calculer le flux`,
        b: [
          { p: String.raw`Surface fermée : un cylindre d'axe $(Oz)$, de rayon $r$ (la distance de $M$ à l'axe) et de hauteur $h$ quelconque, fermé par deux disques.` },
          { svg: sGaussCote, cap: String.raw`Le champ radial traverse la surface latérale et rase les deux disques.` },
          { list: [
            String.raw`Sur les deux disques : la normale est $\pm\vec u_z$, le champ est selon $\vec u_r$. Produit scalaire nul, flux nul.`,
            String.raw`Sur la surface latérale : la normale est $\vec u_r$, comme le champ, donc $\vec E\cdot d\vec S = E(r)\,dS$. $E(r)$ est le même partout sur cette surface, il sort de l'intégrale. Aire latérale : périmètre fois hauteur, $2\pi r\,h$.`,
          ] },
          { f: String.raw`\Phi = E(r)\times 2\pi r\,h` },
        ] },
      { t: String.raw`Compter la charge intérieure dans chaque zone`,
        b: [
          { svg: sGaussCoupe, cap: String.raw`Vue en coupe : le cylindre chargé (trait plein) et la surface de Gauss (pointillés).` },
          { list: [
            String.raw`$r \lt R$ : la surface de Gauss est toute dans la matière chargée. Volume chargé à l'intérieur : $\pi r^2 h$, donc $Q_{\text{int}} = \rho\,\pi r^2 h$.`,
            String.raw`$r \gt R$ : la surface de Gauss dépasse le cylindre. Il n'y a de charge que jusqu'à $R$ : $Q_{\text{int}} = \rho\,\pi R^2 h$.`,
          ] },
          { warn: String.raw`L'erreur classique : écrire $\rho\,\pi r^2 h$ aussi pour $r \gt R$. Entre $R$ et $r$ il n'y a que du vide.` },
        ] },
      { t: String.raw`Résoudre pour $r \lt R$`,
        b: [
          { f: String.raw`E(r)\times 2\pi r\,h = \frac{\rho\,\pi r^2 h}{\varepsilon_0}` },
          { p: String.raw`Tu divises les deux membres par $2\pi r\,h$ : $\pi$ et $h$ se simplifient, et $\dfrac{r^2}{r} = r$.` },
          { f: String.raw`E(r \lt R) = \frac{\rho\,r}{2\varepsilon_0}` },
        ] },
      { t: String.raw`Résoudre pour $r \gt R$`,
        b: [
          { f: String.raw`E(r)\times 2\pi r\,h = \frac{\rho\,\pi R^2 h}{\varepsilon_0}` },
          { p: String.raw`Même division par $2\pi r\,h$ : $\pi$ et $h$ se simplifient, mais cette fois le $r$ reste au dénominateur.` },
          { f: String.raw`E(r \gt R) = \frac{\rho\,R^2}{2\varepsilon_0\,r}` },
        ] },
      { t: String.raw`Contrôler`,
        b: [
          { list: [
            String.raw`$h$ a disparu des deux résultats : normal, c'est une longueur que tu as inventée.`,
            String.raw`En $r = R$ : la première expression donne $\dfrac{\rho R}{2\varepsilon_0}$, la seconde $\dfrac{\rho R^2}{2\varepsilon_0 R} = \dfrac{\rho R}{2\varepsilon_0}$. Le champ est continu, comme pour toute distribution volumique.`,
            String.raw`Sur l'axe, $E(0) = 0$ : par symétrie, aucune direction radiale n'y est privilégiée.`,
            String.raw`À l'extérieur, $\rho\,\pi R^2$ est la charge par unité de longueur $\lambda$ : tu retrouves le champ du fil infini $\dfrac{\lambda}{2\pi\varepsilon_0 r}$.`,
          ] },
        ] },
    ],
    '2.2': [
      { t: String.raw`Regarder comment $V$ se comporte loin du cylindre`,
        b: [
          { p: String.raw`Champ radial : $E(r) = -\dfrac{dV}{dr}$. À l'extérieur, $E = \dfrac{\rho R^2}{2\varepsilon_0}\times\dfrac{1}{r}$. Une primitive de $\dfrac{1}{r}$ est $\ln r$.` },
          { f: String.raw`V(r) = -\frac{\rho R^2}{2\varepsilon_0}\,\ln r + \text{cste}` },
        ] },
      { t: String.raw`Conclure`,
        b: [
          { p: String.raw`Quand $r$ tend vers l'infini, $\ln r$ tend vers l'infini : $V$ tend vers $-\infty$ quelle que soit la constante. Impossible d'imposer $V = 0$ à l'infini.` },
          { p: String.raw`La raison physique : le cylindre s'étend lui-même jusqu'à l'infini (le long de $z$), il y a des charges à l'infini. C'est le même cas que le fil infini du cours, où on fixe la référence à distance finie. Ici ce sera $V(R) = 0$.` },
        ] },
    ],
    '2.3': [
      { t: String.raw`La relation de départ et le sens d'intégration`,
        b: [
          { p: String.raw`Cours : $dV = -\vec E\cdot d\vec l$. Le champ est radial, donc seul le déplacement $dr$ compte : $dV = -E(r)\,dr$.` },
          { p: String.raw`Tu intègres depuis le point où $V$ est connu, $r' = R$, jusqu'au point $r$ où tu le cherches. La variable muette est notée $r'$ pour ne pas la confondre avec la borne.` },
          { f: String.raw`V(r) - V(R) = -\int_R^r E(r')\,dr' \qquad\text{avec}\qquad V(R) = 0` },
          { p: String.raw`Partir de $R$ évite toute constante à déterminer après coup : la référence est déjà dans la borne.` },
        ] },
      { t: String.raw`À l'extérieur, $r \ge R$`,
        b: [
          { p: String.raw`Entre $R$ et $r$ tu es toujours à l'extérieur : tu prends $E = \dfrac{\rho R^2}{2\varepsilon_0 r'}$. La constante sort de l'intégrale.` },
          { f: String.raw`V(r) = -\frac{\rho R^2}{2\varepsilon_0}\int_R^r \frac{dr'}{r'} = -\frac{\rho R^2}{2\varepsilon_0}\,\Big[\ln r'\Big]_R^r` },
          { p: String.raw`Le crochet vaut $\ln r - \ln R = \ln\dfrac{r}{R}$.` },
          { f: String.raw`V(r \ge R) = -\frac{\rho R^2}{2\varepsilon_0}\,\ln\frac{r}{R}` },
        ] },
      { t: String.raw`À l'intérieur, $r \le R$`,
        b: [
          { p: String.raw`Entre $R$ et $r$ tu es maintenant toujours à l'intérieur : tu prends $E = \dfrac{\rho\,r'}{2\varepsilon_0}$. Une primitive de $r'$ est $\dfrac{r'^2}{2}$.` },
          { f: String.raw`V(r) = -\frac{\rho}{2\varepsilon_0}\int_R^r r'\,dr' = -\frac{\rho}{2\varepsilon_0}\left[\frac{r'^2}{2}\right]_R^r = -\frac{\rho}{2\varepsilon_0}\times\frac{r^2 - R^2}{2}` },
          { p: String.raw`Tu fais entrer le signe moins dans la parenthèse : $-(r^2 - R^2) = R^2 - r^2$.` },
          { f: String.raw`V(r \le R) = \frac{\rho\,(R^2 - r^2)}{4\varepsilon_0}` },
          { p: String.raw`La borne du haut $r$ est plus petite que la borne du bas $R$ : ce n'est pas un problème, la formule gère le signe toute seule.` },
        ] },
      { t: String.raw`Vérifier`,
        b: [
          { list: [
            String.raw`En $r = R$ : $\ln 1 = 0$ et $R^2 - R^2 = 0$. Les deux expressions donnent $0$ : la référence est respectée et $V$ est continu.`,
            String.raw`Extérieur : $-\dfrac{dV}{dr} = \dfrac{\rho R^2}{2\varepsilon_0}\times\dfrac{1}{r}$. C'est bien $E(r \gt R)$.`,
            String.raw`Intérieur : $-\dfrac{dV}{dr} = -\dfrac{\rho\,(-2r)}{4\varepsilon_0} = \dfrac{\rho\,r}{2\varepsilon_0}$. C'est bien $E(r \lt R)$.`,
            String.raw`Signes : pour $r \gt R$, $\ln\dfrac{r}{R}$ est positif, donc $V$ est négatif ; pour $r \lt R$, $V$ est positif.`,
          ] },
        ] },
    ],
    '2.4': [
      { t: String.raw`Tracer $E(r)$`,
        b: [
          { list: [
            String.raw`De $0$ à $R$ : $E = \dfrac{\rho}{2\varepsilon_0}\,r$, une droite qui part de l'origine et monte jusqu'à $\dfrac{\rho R}{2\varepsilon_0}$.`,
            String.raw`Après $R$ : $E = \dfrac{\rho R^2}{2\varepsilon_0}\times\dfrac{1}{r}$, une branche d'hyperbole qui redescend vers $0$.`,
            String.raw`En $R$ : les deux morceaux se rejoignent (champ continu), mais la courbe fait un angle. Le maximum de $E$ est là.`,
          ] },
        ] },
      { t: String.raw`Tracer $V(r)$`,
        b: [
          { list: [
            String.raw`De $0$ à $R$ : $V = \dfrac{\rho\,(R^2 - r^2)}{4\varepsilon_0}$, un arc de parabole tourné vers le bas. Tangente horizontale en $r = 0$, puisque la pente vaut $-E(0) = 0$.`,
            String.raw`En $R$ : $V = 0$, la courbe coupe l'axe.`,
            String.raw`Après $R$ : $V = -\dfrac{\rho R^2}{2\varepsilon_0}\ln\dfrac{r}{R}$, négatif, qui descend de plus en plus lentement, sans limite.`,
            String.raw`Pas d'angle en $R$ pour $V$ : sa pente est $-E$, et $E$ est continu.`,
          ] },
          { p: String.raw`La figure du corrigé montre les deux courbes : compare-la à ton tracé.` },
        ] },
      { t: String.raw`Trouver le maximum de $V$`,
        b: [
          { p: String.raw`$\rho \gt 0$ donc $E(r) \ge 0$ partout : le champ pointe vers les $r$ croissants. Or $\vec E$ pointe toujours vers les potentiels décroissants : $V$ diminue dès qu'on s'éloigne de l'axe. Le maximum est donc sur l'axe, en $r = 0$.` },
          { f: String.raw`V(0) = \frac{\rho\,(R^2 - 0)}{4\varepsilon_0} = \frac{\rho R^2}{4\varepsilon_0}` },
        ] },
    ],

    // =======================================================================
    // Exercice 4 : modèle d'atome
    // =======================================================================
    '3.0': [
      { t: String.raw`Pourquoi il faut une intégrale`,
        b: [
          { p: String.raw`La densité $\rho$ change avec $r$ : tu ne peux pas écrire « densité fois volume ». Tu découpes la boule en morceaux assez petits pour que $\rho$ y soit constante, tu écris $dq = \rho\,d\tau$, puis tu sommes.` },
          { warn: String.raw`$Q(r) = \rho(r)\times\dfrac{4}{3}\pi r^3$ est faux ici : cette formule suppose la même densité partout dans la boule.` },
        ] },
      { t: String.raw`Le bon découpage : des coquilles sphériques`,
        b: [
          { svg: sCoquille, cap: String.raw`Sur une coquille de rayon $r'$, la densité a partout la même valeur $\rho(r')$.` },
          { p: String.raw`$\rho$ ne dépend que de la distance à $O$ : tu prends des coquilles sphériques de rayon $r'$ et d'épaisseur $dr'$. Volume d'une coquille : sa surface fois son épaisseur.` },
          { f: String.raw`d\tau = 4\pi r'^2\,dr' \qquad\Longrightarrow\qquad dq = \rho(r')\,4\pi r'^2\,dr'` },
          { p: String.raw`Le prime sert à distinguer le rayon de la coquille, qui varie de $0$ à $r$, du rayon $r$ de la sphère, qui est la borne.` },
        ] },
      { t: String.raw`Poser l'intégrale et développer`,
        b: [
          { f: String.raw`Q(r) = \int_0^r \rho_0\left(1 - \frac{r'^2}{R^2}\right)4\pi r'^2\,dr'` },
          { p: String.raw`Tu sors les constantes $4\pi\rho_0$ et tu distribues $r'^2$ dans la parenthèse : $r'^2\times 1 = r'^2$ et $r'^2\times\dfrac{r'^2}{R^2} = \dfrac{r'^4}{R^2}$.` },
          { f: String.raw`Q(r) = 4\pi\rho_0\int_0^r\left(r'^2 - \frac{r'^4}{R^2}\right)dr'` },
        ] },
      { t: String.raw`Intégrer terme par terme`,
        b: [
          { p: String.raw`Primitive de $r'^2$ : $\dfrac{r'^3}{3}$. Primitive de $r'^4$ : $\dfrac{r'^5}{5}$. En $r' = 0$ les deux primitives sont nulles, il ne reste que la valeur en $r$.` },
          { f: String.raw`Q(r) = 4\pi\rho_0\left[\frac{r'^3}{3} - \frac{r'^5}{5R^2}\right]_0^r = 4\pi\rho_0\left(\frac{r^3}{3} - \frac{r^5}{5R^2}\right)` },
        ] },
      { t: String.raw`Mettre sous la forme demandée`,
        b: [
          { p: String.raw`L'énoncé a mis $\dfrac{r^3}{3}$ en facteur. Fais de même : $\dfrac{r^5}{5R^2} = \dfrac{r^3}{3}\times\dfrac{3r^2}{5R^2}$.` },
          { f: String.raw`Q(r) = 4\pi\rho_0\,\frac{r^3}{3}\left(1 - \frac{3r^2}{5R^2}\right) = \frac{4}{3}\pi\rho_0\,r^3\left(1 - \frac{3r^2}{5R^2}\right)` },
          { p: String.raw`Contrôle : si $r$ est très petit devant $R$, la parenthèse vaut presque $1$ et $Q(r) \approx \rho_0\times\dfrac{4}{3}\pi r^3$. Normal : près du centre la densité vaut presque $\rho_0$, uniforme.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`$Q(r)$ au-delà de $R$`,
        b: [
          { p: String.raw`Pour $r \gt R$ la densité est nulle : agrandir la sphère n'ajoute aucune charge. $Q(r)$ reste bloquée à sa valeur en $R$, qui est la charge totale du nuage. L'énoncé la donne : $-e$.` },
          { f: String.raw`Q(r \ge R) = Q(R) = -e` },
        ] },
      { t: String.raw`En tirer $\rho_0$`,
        b: [
          { p: String.raw`Tu fais $r = R$ dans la formule de la question précédente : $\dfrac{3R^2}{5R^2} = \dfrac{3}{5}$, donc la parenthèse vaut $1 - \dfrac{3}{5} = \dfrac{2}{5}$. Puis $\dfrac{4}{3}\times\dfrac{2}{5} = \dfrac{8}{15}$.` },
          { f: String.raw`Q(R) = \frac{4}{3}\pi\rho_0 R^3\times\frac{2}{5} = \frac{8\pi\rho_0 R^3}{15} = -e` },
          { p: String.raw`Tu isoles $\rho_0$ en multipliant par $\dfrac{15}{8\pi R^3}$.` },
          { f: String.raw`\rho_0 = -\frac{15\,e}{8\pi R^3}` },
          { p: String.raw`Contrôle : $\rho_0$ est négatif (c'est un nuage d'électrons) et s'exprime en charge divisée par un volume, $\mathrm{C\cdot m^{-3}}$.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`Direction et variables`,
        b: [
          { p: String.raw`Le nuage a la symétrie sphérique : sa densité ne dépend que de $r$.` },
          { list: [
            String.raw`Tout plan contenant la droite $(OM)$ est un plan de symétrie des charges. $\vec E_2(M)$ est dans tous ces plans, donc sur leur intersection $(OM)$ : le champ est radial.`,
            String.raw`Toute rotation autour de $O$ laisse le nuage inchangé : la norme ne dépend ni de $\theta$ ni de $\varphi$.`,
          ] },
          { f: String.raw`\vec E_2(M) = E_2(r)\,\vec u_r` },
        ] },
      { t: String.raw`Surface de Gauss et flux`,
        b: [
          { p: String.raw`Surface adaptée : la sphère de centre $O$ et de rayon $r$. En chaque point, la normale sortante est $\vec u_r$, parallèle au champ, et $E_2(r)$ a la même valeur. Le flux est donc $E_2(r)$ fois l'aire de la sphère.` },
          { f: String.raw`\Phi = E_2(r)\times 4\pi r^2 = \frac{Q_{\text{int}}}{\varepsilon_0}` },
          { svg: sGaussSphere, cap: String.raw`Les deux positions de la sphère de Gauss par rapport au nuage. Le champ du nuage, de charge négative, pointe vers $O$.` },
          { warn: String.raw`On demande le champ du nuage seul : ne mets pas la charge $+e$ du noyau dans $Q_{\text{int}}$ pour l'instant.` },
        ] },
      { t: String.raw`Pour $r \lt R$`,
        b: [
          { p: String.raw`La charge intérieure est celle de la première question, $Q(r)$. Tu divises par $4\pi\varepsilon_0 r^2$.` },
          { f: String.raw`E_2(r) = \frac{Q(r)}{4\pi\varepsilon_0 r^2} = \frac{1}{4\pi\varepsilon_0 r^2}\times 4\pi\rho_0\left(\frac{r^3}{3} - \frac{r^5}{5R^2}\right)` },
          { p: String.raw`Les $4\pi$ se simplifient. Tu divises chaque terme par $r^2$ : $\dfrac{r^3}{r^2} = r$ et $\dfrac{r^5}{r^2} = r^3$.` },
          { f: String.raw`\vec E_2(r \lt R) = \frac{\rho_0}{\varepsilon_0}\left(\frac{r}{3} - \frac{r^3}{5R^2}\right)\vec u_r` },
        ] },
      { t: String.raw`Pour $r \gt R$`,
        b: [
          { p: String.raw`La sphère de Gauss contient tout le nuage : $Q_{\text{int}} = -e$.` },
          { f: String.raw`E_2(r)\times 4\pi r^2 = \frac{-e}{\varepsilon_0} \;\Longrightarrow\; \vec E_2(r \gt R) = -\frac{e}{4\pi\varepsilon_0 r^2}\,\vec u_r` },
          { p: String.raw`Vu de l'extérieur, le nuage agit comme une charge ponctuelle $-e$ placée en $O$.` },
        ] },
      { t: String.raw`Contrôler`,
        b: [
          { p: String.raw`Sens : pour $r \lt R$ la parenthèse est positive (car $\dfrac{r^3}{5R^2} \lt \dfrac{r}{5} \lt \dfrac{r}{3}$) et $\rho_0$ est négatif. Dans les deux zones la composante radiale est négative : le champ du nuage pointe vers $O$.` },
          { p: String.raw`Continuité en $r = R$ : l'expression intérieure donne $\dfrac{\rho_0}{\varepsilon_0}\,R\left(\dfrac{1}{3} - \dfrac{1}{5}\right) = \dfrac{2\rho_0 R}{15\,\varepsilon_0}$. Avec $\rho_0 = -\dfrac{15\,e}{8\pi R^3}$ : $-\dfrac{2\times 15\,e\,R}{15\times 8\pi\varepsilon_0 R^3} = -\dfrac{e}{4\pi\varepsilon_0 R^2}$. C'est la valeur extérieure en $R$.` },
        ] },
    ],
    '3.3': [
      { t: String.raw`Le principe de superposition`,
        b: [
          { p: String.raw`Le champ total est la somme vectorielle des champs de chaque distribution prise seule. Les deux sont selon $\vec u_r$ : tu additionnes les composantes radiales.` },
          { f: String.raw`\vec E = \vec E_1 + \vec E_2 \qquad\text{avec le noyau :}\qquad \vec E_1 = \frac{e}{4\pi\varepsilon_0 r^2}\,\vec u_r`, n: String.raw`$\vec E_1$ est le champ d'une charge ponctuelle $+e$ en $O$, valable pour tout $r \gt 0$.` },
        ] },
      { t: String.raw`À l'extérieur, $r \gt R$`,
        b: [
          { f: String.raw`\vec E = \frac{e}{4\pi\varepsilon_0 r^2}\,\vec u_r - \frac{e}{4\pi\varepsilon_0 r^2}\,\vec u_r = \vec 0` },
          { p: String.raw`Tu peux le voir directement par Gauss : une sphère de rayon $r \gt R$ contient $+e - e = 0$. L'atome est neutre, il ne crée aucun champ à l'extérieur.` },
        ] },
      { t: String.raw`À l'intérieur : remplacer $\rho_0$`,
        b: [
          { p: String.raw`Le résultat demandé a $\dfrac{e}{4\pi\varepsilon_0}$ en facteur. Fais apparaître ce facteur dans $\dfrac{\rho_0}{\varepsilon_0}$, en écrivant $8\pi = 4\pi\times 2$.` },
          { f: String.raw`\frac{\rho_0}{\varepsilon_0} = -\frac{15\,e}{8\pi\varepsilon_0 R^3} = -\frac{e}{4\pi\varepsilon_0}\times\frac{15}{2R^3}` },
        ] },
      { t: String.raw`Distribuer, puis ajouter le noyau`,
        b: [
          { p: String.raw`Tu distribues $\dfrac{15}{2R^3}$ sur les deux termes de la parenthèse de $\vec E_2$.` },
          { f: String.raw`\frac{15}{2R^3}\times\frac{r}{3} = \frac{5r}{2R^3} \qquad\qquad \frac{15}{2R^3}\times\frac{r^3}{5R^2} = \frac{3r^3}{2R^5}` },
          { f: String.raw`\vec E_2 = \frac{e}{4\pi\varepsilon_0}\left(-\frac{5r}{2R^3} + \frac{3r^3}{2R^5}\right)\vec u_r`, n: String.raw`Le signe moins de $\rho_0$ a changé les deux signes de la parenthèse.` },
          { p: String.raw`Tu ajoutes $\vec E_1$, qui apporte le terme $\dfrac{1}{r^2}$.` },
          { f: String.raw`\vec E(r \lt R) = \frac{e}{4\pi\varepsilon_0}\left(\frac{1}{r^2} - \frac{5r}{2R^3} + \frac{3r^3}{2R^5}\right)\vec u_r` },
        ] },
      { t: String.raw`Contrôler en $r = R$`,
        b: [
          { p: String.raw`Chaque terme devient un multiple de $\dfrac{1}{R^2}$ : $\dfrac{5R}{2R^3} = \dfrac{5}{2R^2}$ et $\dfrac{3R^3}{2R^5} = \dfrac{3}{2R^2}$.` },
          { f: String.raw`\frac{1}{R^2}\left(1 - \frac{5}{2} + \frac{3}{2}\right) = \frac{1}{R^2}\times 0 = 0` },
          { p: String.raw`Le champ intérieur rejoint bien le champ nul de l'extérieur. Si tu ne trouves pas $0$ ici, cherche une erreur de coefficient avant d'aller plus loin.` },
        ] },
    ],
    '3.4': [
      { t: String.raw`À l'extérieur : champ nul, donc potentiel constant`,
        b: [
          { p: String.raw`$dV = -E\,dr$ avec $E = 0$ pour $r \gt R$ : $V$ ne varie pas, il garde la même valeur de $R$ jusqu'à l'infini. Or $V$ est nul à l'infini.` },
          { f: String.raw`V(r \ge R) = 0` },
          { svg: sAxeR, cap: String.raw`On part de la zone où $V$ est connu (l'extérieur), puis on entre dans l'atome.` },
          { warn: String.raw`« Champ nul » donne seulement « $V$ constant ». C'est la référence à l'infini qui dit que cette constante vaut $0$.` },
        ] },
      { t: String.raw`À l'intérieur : poser l'intégrale`,
        b: [
          { p: String.raw`Le potentiel est continu en $r = R$ (pas de charge surfacique), donc $V(R) = 0$. Tu intègres $dV = -E\,dr'$ de $r$ à $R$.` },
          { f: String.raw`V(R) - V(r) = -\int_r^R E(r')\,dr' \;\Longrightarrow\; V(r) = \int_r^R E(r')\,dr'` },
          { p: String.raw`$E$ est ici le champ total de la question précédente, pour $r' \lt R$.` },
        ] },
      { t: String.raw`Les trois primitives`,
        b: [
          { list: [
            String.raw`$\dfrac{1}{r'^2}$ a pour primitive $-\dfrac{1}{r'}$.`,
            String.raw`$-\dfrac{5r'}{2R^3}$ a pour primitive $-\dfrac{5r'^2}{4R^3}$ (on divise par $2$).`,
            String.raw`$\dfrac{3r'^3}{2R^5}$ a pour primitive $\dfrac{3r'^4}{8R^5}$ (on divise par $4$).`,
          ] },
          { f: String.raw`V(r) = \frac{e}{4\pi\varepsilon_0}\left[-\frac{1}{r'} - \frac{5r'^2}{4R^3} + \frac{3r'^4}{8R^5}\right]_r^R` },
          { p: String.raw`Valeur en $R$ moins valeur en $r$, terme par terme :` },
          { f: String.raw`V(r) = \frac{e}{4\pi\varepsilon_0}\left[\left(\frac{1}{r} - \frac{1}{R}\right) - \frac{5\,(R^2 - r^2)}{4R^3} + \frac{3\,(R^4 - r^4)}{8R^5}\right]` },
        ] },
      { t: String.raw`Regrouper les termes`,
        b: [
          { p: String.raw`Tu développes : $-\dfrac{5R^2}{4R^3} = -\dfrac{5}{4R}$ et $\dfrac{3R^4}{8R^5} = \dfrac{3}{8R}$. Les termes sans $r$ se regroupent au dénominateur commun $8R$.` },
          { f: String.raw`-\frac{1}{R} - \frac{5}{4R} + \frac{3}{8R} = \frac{-8 - 10 + 3}{8R} = -\frac{15}{8R}` },
          { p: String.raw`Les termes en $r$ changent de signe en sortant de leurs parenthèses : $+\dfrac{5r^2}{4R^3}$ et $-\dfrac{3r^4}{8R^5}$.` },
          { f: String.raw`V(r \lt R) = \frac{e}{4\pi\varepsilon_0}\left(\frac{1}{r} - \frac{15}{8R} + \frac{5r^2}{4R^3} - \frac{3r^4}{8R^5}\right)` },
        ] },
      { t: String.raw`Contrôler`,
        b: [
          { list: [
            String.raw`En $r = R$ : $\dfrac{1}{R}\left(1 - \dfrac{15}{8} + \dfrac{5}{4} - \dfrac{3}{8}\right) = \dfrac{1}{R}\times\dfrac{8 - 15 + 10 - 3}{8} = 0$. Le raccord avec l'extérieur est bon.`,
            String.raw`En dérivant : $-\dfrac{dV}{dr}$ redonne $\dfrac{1}{r^2} - \dfrac{5r}{2R^3} + \dfrac{3r^3}{2R^5}$, le champ de la question précédente.`,
            String.raw`Près du noyau ($r$ très petit) : le terme $\dfrac{e}{4\pi\varepsilon_0 r}$ domine. Tu retrouves le potentiel de la charge ponctuelle $+e$ ; le nuage n'ajoute qu'une constante négative.`,
          ] },
        ] },
    ],
  },
};

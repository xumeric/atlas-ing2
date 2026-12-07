// DS blancs Analyse 3 (partie A) : chapitres 0 à 3 (prérequis du DS de décembre)

// --- utilitaires SVG locaux ---
const T = (x, y, s, extra = '') => `<text x="${x}" y="${y}" fill="currentColor" font-size="13" ${extra}>${s}</text>`;
const I = (s) => `<tspan font-style="italic">${s}</tspan>`;
const L = (x1, y1, x2, y2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" fill="none" stroke-width="1.6" ${extra}/>`;
// axes : origine (ox, oy), étendue en pixels, noms des axes
const axes = (ox, oy, x0, x1, y0, y1, nx = 'x', ny = 'y') =>
  L(x0, oy, x1, oy, 'stroke-opacity="0.55"') + L(ox, y1, ox, y0, 'stroke-opacity="0.55"') +
  `<path d="M${x1 - 7} ${oy - 4} L${x1} ${oy} L${x1 - 7} ${oy + 4}" stroke="currentColor" fill="none" stroke-width="1.6" stroke-opacity="0.55"/>` +
  `<path d="M${ox - 4} ${y0 + 7} L${ox} ${y0} L${ox + 4} ${y0 + 7}" stroke="currentColor" fill="none" stroke-width="1.6" stroke-opacity="0.55"/>` +
  T(x1 - 4, oy + 17, I(nx)) + T(ox - 16, y0 + 8, I(ny)) + T(ox - 13, oy + 15, 'O');
const tickX = (x, oy, s) => L(x, oy - 3, x, oy + 3) + T(x, oy + 17, s, 'text-anchor="middle"');
const tickY = (ox, y, s) => L(ox - 3, y, ox + 3, y) + T(ox - 8, y + 4, s, 'text-anchor="end"');
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" stroke="currentColor" fill="currentColor" stroke-width="1.6"/>`;

const svgAbs = `<svg viewBox="0 0 600 260">` +
  axes(150, 150, 20, 285, 20, 240) +
  tickX(70, 150, '−2') + tickX(230, 150, '2') + tickY(150, 110, '') + T(158, 104, '1') +
  `<path d="M30 170 L150 110 L270 170" stroke="var(--acc)" fill="none" stroke-width="2.2"/>` +
  T(150, 252, '|' + I('x') + '| + 2' + I('y') + ' − 2 = 0', 'text-anchor="middle"') +
  axes(430, 150, 330, 585, 20, 240) +
  tickX(390, 150, '−1') + tickX(470, 150, '1') + tickX(550, 150, '3') + tickY(430, 70, '2') + tickY(430, 230, '−2') +
  `<path d="M550 150 L470 70 L390 150 L470 230 Z" stroke="var(--acc)" fill="none" stroke-width="2.2"/>` +
  L(470, 70, 470, 230, 'stroke-dasharray="4 4" stroke-opacity="0.5"') +
  T(458, 252, '|' + I('x') + ' − 1| + |' + I('y') + '| = 2', 'text-anchor="middle"') +
  `</svg>`;

const svgDom = `<svg viewBox="0 0 340 270">` +
  `<path d="M230.7 59.3 A100 100 0 0 0 89.3 200.7 Z" stroke="none" fill="var(--acc)" fill-opacity="0.18"/>` +
  axes(160, 130, 20, 320, 12, 255) +
  `<path d="M230.7 59.3 A100 100 0 0 0 89.3 200.7" stroke="var(--acc)" fill="none" stroke-width="2.2"/>` +
  `<path d="M230.7 59.3 A100 100 0 0 1 89.3 200.7" stroke="currentColor" fill="none" stroke-width="1.6" stroke-opacity="0.35" stroke-dasharray="3 4"/>` +
  L(60, 230, 260, 30, 'stroke-dasharray="6 4"') +
  tickX(260, 130, '') + T(270, 147, '2') + tickX(60, 130, '') + T(34, 147, '−2') + T(168, 24, '2') +
  T(266, 34, I('y') + ' = ' + I('x')) + T(104, 100, I('D')) +
  `</svg>`;

const svgTri = `<svg viewBox="0 0 320 220">` +
  axes(120, 170, 30, 300, 20, 205) +
  `<path d="M80 170 L200 170 L200 50 Z" stroke="var(--acc)" fill="none" stroke-width="2.2"/>` +
  `<path d="M134 164 L147 170 L134 176 Z" stroke="var(--acc)" fill="var(--acc)" stroke-width="1.6"/>` +
  `<path d="M194 116 L200 103 L206 116 Z" stroke="var(--acc)" fill="var(--acc)" stroke-width="1.6"/>` +
  `<path d="M147.5 111 L134 116 L139 102.5 Z" stroke="var(--acc)" fill="var(--acc)" stroke-width="1.6"/>` +
  dot(80, 170) + dot(200, 170) + dot(200, 50) +
  T(70, 190, I('A') + '(−1, 0)', 'text-anchor="middle"') + T(214, 190, I('B') + '(2, 0)', 'text-anchor="middle"') + T(210, 46, I('C') + '(2, 3)') +
  `</svg>`;

const svgEll = `<svg viewBox="0 0 340 270">` +
  axes(170, 200, 30, 320, 14, 255) +
  `<ellipse cx="140" cy="140" rx="60" ry="90" stroke="var(--acc)" fill="none" stroke-width="2.2"/>` +
  L(80, 140, 200, 140, 'stroke-dasharray="4 4" stroke-opacity="0.6"') + L(140, 50, 140, 230, 'stroke-dasharray="4 4" stroke-opacity="0.6"') +
  dot(140, 140) + T(146, 134, 'Ω(−1, 2)') +
  tickX(80, 200, '−3') + tickX(200, 200, '1') + tickY(170, 50, '5') + tickY(170, 230, '') + T(178, 246, '−1') +
  T(92, 156, I('a') + ' = 2') + T(146, 90, I('b') + ' = 3') +
  `</svg>`;

const svgCone = `<svg viewBox="0 0 340 230">` +
  `<path d="M170 160 L250 80 L90 80 Z" stroke="none" fill="var(--acc)" fill-opacity="0.18"/>` +
  axes(170, 200, 40, 310, 20, 220, 'x', 'z') +
  `<path d="M90 80 L170 160 L250 80 Z" stroke="var(--acc)" fill="none" stroke-width="2.2"/>` +
  L(90, 80, 90, 200, 'stroke-dasharray="3 4" stroke-opacity="0.5"') + L(250, 80, 250, 200, 'stroke-dasharray="3 4" stroke-opacity="0.5"') +
  tickX(90, 200, '−2') + tickX(250, 200, '2') + tickY(170, 160, '1') + tickY(170, 80, '') + T(176, 74, '3') +
  T(196, 110, I('V')) +
  `</svg>`;

export default {
  // =====================================================================
  'an-td0': {
    chapter: 'an-0',
    td: 'Chapitre 0',
    title: String.raw`Géométrie du plan et de l'espace`,
    intro: String.raw`Ce sujet vérifie que les outils de base sont automatiques : produit scalaire, produit vectoriel, droites du plan, plans de l'espace. Tout est en calcul exact, sans calculatrice.`,
    calc: false,
    exos: [
      {
        t: String.raw`Produit scalaire sans coordonnées`,
        from: String.raw`dans l'esprit du chapitre 0, exercice 1`,
        enonce: [
          { p: String.raw`Soit $\vec u$ et $\vec v$ deux vecteurs du plan, orthogonaux, de normes $\|\vec u\| = 3$ et $\|\vec v\| = 2$.` },
        ],
        q: [
          { q: String.raw`Calcule $(\vec u + \vec v)^2$, $(\vec u - \vec v)^2$ et $(\vec u + 2\vec v)\cdot(\vec u - \vec v)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Les vecteurs sont orthogonaux, donc $\vec u\cdot\vec v = 0$. On a aussi $\vec u^2 = \|\vec u\|^2 = 9$ et $\vec v^2 = \|\vec v\|^2 = 4$. Le produit scalaire se développe comme un produit.` },
              { f: String.raw`(\vec u + \vec v)^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2 = 9 + 0 + 4 = 13 \qquad (\vec u - \vec v)^2 = 9 - 0 + 4 = 13` },
              { f: String.raw`(\vec u + 2\vec v)\cdot(\vec u - \vec v) = \|\vec u\|^2 - \vec u\cdot\vec v + 2\,\vec v\cdot\vec u - 2\|\vec v\|^2 = 9 - 8 = 1` },
              { warn: String.raw`$(\vec u + \vec v)^2$ est un nombre (un produit scalaire), pas un vecteur. Et ce n'est pas $(3 + 2)^2 = 25$ : les normes ne s'additionnent pas.` },
            ],
            crit: String.raw`Un demi-point par résultat correct : $13$, $13$, $1$.` },
          { q: String.raw`Détermine le réel $x$ tel que $(x\vec u + \vec v)\cdot(\vec u - 3\vec v) = 6$.`, pts: 1,
            corr: [
              { f: String.raw`(x\vec u + \vec v)\cdot(\vec u - 3\vec v) = x\|\vec u\|^2 - 3x\,\vec u\cdot\vec v + \vec v\cdot\vec u - 3\|\vec v\|^2 = 9x - 12` },
              { p: String.raw`L'équation $9x - 12 = 6$ donne $x = 2$.` },
            ],
            crit: String.raw`Développement correct $9x - 12$ (0,5), $x = 2$ (0,5).` },
          { q: String.raw`Détermine les réels $x$ tels que $\|x\vec u - \vec v\| = 2\sqrt{10}$.`, pts: 1.5,
            corr: [
              { p: String.raw`Une norme se calcule par son carré : $\|x\vec u - \vec v\|^2 = (x\vec u - \vec v)\cdot(x\vec u - \vec v)$.` },
              { f: String.raw`\|x\vec u - \vec v\|^2 = x^2\|\vec u\|^2 - 2x\,\vec u\cdot\vec v + \|\vec v\|^2 = 9x^2 + 4` },
              { p: String.raw`Il faut $9x^2 + 4 = (2\sqrt{10})^2 = 40$, donc $x^2 = 4$ : $x = 2$ ou $x = -2$.` },
              { warn: String.raw`N'oublie pas la solution négative, et pense à élever $2\sqrt{10}$ au carré.` },
            ],
            crit: String.raw`Passage au carré de la norme (0,5), $9x^2 + 4 = 40$ (0,5), les deux solutions $x = \pm 2$ (0,5).` },
        ],
      },
      {
        t: String.raw`Droites du plan`,
        from: String.raw`dans l'esprit du chapitre 0, exercice 2`,
        enonce: [
          { p: String.raw`Le plan est muni d'un repère orthonormé $(O,\vec i,\vec j)$. On donne les points $A(-1,5)$, $B(3,-1)$, $C\left(2,\frac{1}{2}\right)$ et $E(4,4)$.` },
        ],
        q: [
          { q: String.raw`Détermine une équation cartésienne de la droite $D$ passant par $A$ et $B$.`, pts: 1.5,
            corr: [
              { p: String.raw`Un vecteur directeur est $\overrightarrow{AB} = (3-(-1),\ -1-5) = (4,-6)$, colinéaire à $(2,-3)$. Un point $M(x,y)$ est sur $D$ si et seulement si $\overrightarrow{AM}$ et $\overrightarrow{AB}$ sont colinéaires :` },
              { f: String.raw`\det(\overrightarrow{AM},\overrightarrow{AB}) = (x+1)(-6) - 4(y-5) = 0 \iff 3x + 2y - 7 = 0` },
              { p: String.raw`Contrôle : $A$ donne $-3 + 10 - 7 = 0$ et $B$ donne $9 - 2 - 7 = 0$. Autre méthode : la pente vaut $\frac{-1-5}{3+1} = -\frac{3}{2}$, puis $y - 5 = -\frac{3}{2}(x+1)$.` },
            ],
            crit: String.raw`Vecteur directeur ou pente (0,5), équation $3x + 2y - 7 = 0$ ou équivalente (1).` },
          { q: String.raw`Le point $C$ appartient-il à $D$ ?`, pts: 0.5,
            corr: [
              { p: String.raw`On remplace : $3\times 2 + 2\times\frac{1}{2} - 7 = 6 + 1 - 7 = 0$. Les coordonnées de $C$ vérifient l'équation, donc $C$ appartient à $D$.` },
            ],
            crit: String.raw`Calcul et conclusion (0,5).` },
          { q: String.raw`Détermine une équation cartésienne de la droite $\Delta$ perpendiculaire à $D$ et passant par $E$.`, pts: 1,
            corr: [
              { p: String.raw`$D$ a pour vecteur normal $(3,2)$ et pour vecteur directeur $(-2,3)$. La droite $\Delta$ est perpendiculaire à $D$ : son vecteur normal est un vecteur directeur de $D$, par exemple $(2,-3)$.` },
              { f: String.raw`2(x - 4) - 3(y - 4) = 0 \iff 2x - 3y + 4 = 0` },
              { warn: String.raw`Erreur classique : garder le vecteur normal $(3,2)$. On obtiendrait alors une parallèle à $D$, pas une perpendiculaire.` },
            ],
            crit: String.raw`Bon vecteur normal (0,5), équation $2x - 3y + 4 = 0$ (0,5).` },
          { q: String.raw`Calcule les coordonnées du point d'intersection $H$ de $D$ et $\Delta$, puis la distance $EH$.`, pts: 1.5,
            corr: [
              { p: String.raw`On résout le système $3x + 2y = 7$ et $2x - 3y = -4$. En multipliant la première par $3$ et la seconde par $2$ puis en additionnant : $13x = 13$, donc $x = 1$, puis $y = 2$.` },
              { f: String.raw`H(1,2) \qquad \overrightarrow{EH} = (-3,-2) \qquad EH = \sqrt{9 + 4} = \sqrt{13}` },
              { p: String.raw`$H$ est le projeté orthogonal de $E$ sur $D$ : $EH$ est la distance de $E$ à la droite $D$.` },
            ],
            crit: String.raw`Résolution du système et $H(1,2)$ (1), $EH = \sqrt{13}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Ensembles définis avec des valeurs absolues`,
        from: String.raw`dans l'esprit du chapitre 0, exercice 3`,
        enonce: [
          { p: String.raw`Le plan est muni d'un repère orthonormé. Représente graphiquement l'ensemble des points $M(x,y)$ dont les coordonnées vérifient l'équation donnée. Justifie en distinguant les cas selon les signes.` },
        ],
        q: [
          { q: String.raw`$|x| + 2y - 2 = 0$.`, pts: 1.5,
            corr: [
              { p: String.raw`On isole $y$ : $y = 1 - \frac{|x|}{2}$. Si $x \geq 0$, c'est la demi-droite $y = 1 - \frac{x}{2}$, qui part de $(0,1)$ et passe par $(2,0)$. Si $x \leq 0$, c'est la demi-droite $y = 1 + \frac{x}{2}$, qui part de $(0,1)$ et passe par $(-2,0)$.` },
              { p: String.raw`L'ensemble est la réunion de ces deux demi-droites : un V renversé de sommet $(0,1)$, symétrique par rapport à l'axe $Oy$ (figure de gauche ci-dessous).` },
            ],
            crit: String.raw`Distinction des deux cas (0,5), deux demi-droites correctes avec sommet $(0,1)$ et passage par $(\pm 2,0)$ (1).` },
          { q: String.raw`$|x - 1| + |y| = 2$.`, pts: 1.5,
            corr: [
              { p: String.raw`On distingue quatre cas selon les signes de $x - 1$ et de $y$. Pour $x \geq 1$ et $y \geq 0$ : $x - 1 + y = 2$, segment de $(3,0)$ à $(1,2)$. Pour $x \leq 1$ et $y \geq 0$ : $1 - x + y = 2$, segment de $(1,2)$ à $(-1,0)$. Les deux autres cas s'obtiennent par symétrie par rapport à l'axe $Ox$ (changer $y$ en $-y$ ne change pas l'équation).` },
              { p: String.raw`L'ensemble est un carré posé sur la pointe, de centre $(1,0)$ et de sommets $(3,0)$, $(1,2)$, $(-1,0)$, $(1,-2)$.` },
              { svg: svgAbs, cap: String.raw`Les deux ensembles demandés.` },
              { warn: String.raw`Ce n'est ni un cercle ni un carré aux côtés parallèles aux axes (ce dernier correspond à $\max(|x-1|,|y|) = 2$). Le centre est $(1,0)$, pas l'origine.` },
            ],
            crit: String.raw`Étude par cas ou symétries (0,5), les quatre sommets (0,5), figure fermée correcte centrée en $(1,0)$ (0,5).` },
        ],
      },
      {
        t: String.raw`Produit scalaire et produit vectoriel dans l'espace`,
        from: String.raw`dans l'esprit du chapitre 0, exercices 4, 5 et 6`,
        enonce: [
          { p: String.raw`L'espace est muni d'un repère orthonormé direct $(O,\vec i,\vec j,\vec k)$. On donne $\vec u = (1,2,2)$, $\vec v = (3,0,4)$ et $\vec w = (0,1,-1)$.` },
        ],
        q: [
          { q: String.raw`Calcule $\vec u\cdot\vec v$ et $\vec u\wedge\vec v$.`, pts: 1.5,
            corr: [
              { f: String.raw`\vec u\cdot\vec v = 1\times 3 + 2\times 0 + 2\times 4 = 11` },
              { f: String.raw`\vec u\wedge\vec v = \begin{pmatrix}1\\2\\2\end{pmatrix}\wedge\begin{pmatrix}3\\0\\4\end{pmatrix} = \begin{pmatrix}2\times 4 - 2\times 0\\ 2\times 3 - 1\times 4\\ 1\times 0 - 2\times 3\end{pmatrix} = \begin{pmatrix}8\\2\\-6\end{pmatrix}` },
              { p: String.raw`Contrôle : $(8,2,-6)\cdot\vec u = 8 + 4 - 12 = 0$ et $(8,2,-6)\cdot\vec v = 24 - 24 = 0$.` },
              { warn: String.raw`La deuxième coordonnée est $zx' - xz'$ (ici $6 - 4 = 2$) et non l'inverse. Le contrôle d'orthogonalité repère tout de suite cette erreur de signe.` },
            ],
            crit: String.raw`$\vec u\cdot\vec v = 11$ (0,5), $\vec u\wedge\vec v = (8,2,-6)$ (1, dont 0,5 si une seule coordonnée fausse).` },
          { q: String.raw`Calcule le vecteur projeté orthogonal $\vec v_{\vec u}$ de $\vec v$ sur $\vec u$, puis $\vec u_{\vec v}$.`, pts: 1,
            corr: [
              { p: String.raw`On a $\|\vec u\|^2 = 1 + 4 + 4 = 9$ et $\|\vec v\|^2 = 9 + 16 = 25$.` },
              { f: String.raw`\vec v_{\vec u} = \frac{\vec u\cdot\vec v}{\|\vec u\|^2}\,\vec u = \frac{11}{9}(1,2,2) \qquad \vec u_{\vec v} = \frac{\vec u\cdot\vec v}{\|\vec v\|^2}\,\vec v = \frac{11}{25}(3,0,4)` },
              { warn: String.raw`On divise par le carré de la norme du vecteur sur lequel on projette, et le résultat est un vecteur colinéaire à celui-ci.` },
            ],
            crit: String.raw`Un demi-point par projeté.` },
          { q: String.raw`Donne un vecteur unitaire normal à la fois à $\vec u$ et à $\vec v$.`, pts: 0.5,
            corr: [
              { p: String.raw`$\vec u\wedge\vec v = (8,2,-6) = 2\,(4,1,-3)$ est orthogonal à $\vec u$ et à $\vec v$. Sa norme vaut $2\sqrt{16 + 1 + 9} = 2\sqrt{26}$. On le divise par sa norme :` },
              { f: String.raw`\vec n = \frac{1}{\sqrt{26}}\,(4,1,-3)`, n: String.raw`L'opposé $-\vec n$ convient aussi.` },
            ],
            crit: String.raw`Division de $\vec u\wedge\vec v$ par sa norme, résultat exact (0,5).` },
          { q: String.raw`Calcule $\vec u\wedge(\vec v\wedge\vec w)$ et $(\vec u\wedge\vec v)\wedge\vec w$, puis $\vec u\cdot(\vec v\wedge\vec w)$ et $(\vec u\wedge\vec v)\cdot\vec w$. Que constates-tu ?`, pts: 1.5,
            corr: [
              { f: String.raw`\vec v\wedge\vec w = \begin{pmatrix}3\\0\\4\end{pmatrix}\wedge\begin{pmatrix}0\\1\\-1\end{pmatrix} = \begin{pmatrix}0 - 4\\ 0 + 3\\ 3 - 0\end{pmatrix} = \begin{pmatrix}-4\\3\\3\end{pmatrix}` },
              { f: String.raw`\vec u\wedge(\vec v\wedge\vec w) = \begin{pmatrix}1\\2\\2\end{pmatrix}\wedge\begin{pmatrix}-4\\3\\3\end{pmatrix} = \begin{pmatrix}6 - 6\\ -8 - 3\\ 3 + 8\end{pmatrix} = \begin{pmatrix}0\\-11\\11\end{pmatrix}` },
              { f: String.raw`(\vec u\wedge\vec v)\wedge\vec w = \begin{pmatrix}8\\2\\-6\end{pmatrix}\wedge\begin{pmatrix}0\\1\\-1\end{pmatrix} = \begin{pmatrix}-2 + 6\\ 0 + 8\\ 8 - 0\end{pmatrix} = \begin{pmatrix}4\\8\\8\end{pmatrix}` },
              { f: String.raw`\vec u\cdot(\vec v\wedge\vec w) = -4 + 6 + 6 = 8 \qquad (\vec u\wedge\vec v)\cdot\vec w = 0 + 2 + 6 = 8` },
              { p: String.raw`Les deux doubles produits vectoriels sont différents : le produit vectoriel n'est pas associatif, les parenthèses sont indispensables. En revanche les deux produits mixtes sont égaux : $\vec u\cdot(\vec v\wedge\vec w) = (\vec u\wedge\vec v)\cdot\vec w$.` },
            ],
            crit: String.raw`Chaque double produit vectoriel (0,5 chacun), les deux produits mixtes et la conclusion (0,5).` },
          { q: String.raw`On pose $\vec a = (t,\ 2,\ t+1)$ et $\vec b = (t-1,\ t,\ -3)$ où $t$ est un réel. Pour quelles valeurs de $t$ ces vecteurs sont-ils orthogonaux ? Existe-t-il des valeurs de $t$ pour lesquelles ils sont colinéaires ?`, pts: 1,
            corr: [
              { f: String.raw`\vec a\cdot\vec b = t(t-1) + 2t - 3(t+1) = t^2 - 2t - 3 = (t-3)(t+1)` },
              { p: String.raw`Les vecteurs sont orthogonaux si et seulement si $t = 3$ ou $t = -1$.` },
              { p: String.raw`Ils sont colinéaires si et seulement si $\vec a\wedge\vec b = \vec 0$. La troisième coordonnée de $\vec a\wedge\vec b$ vaut $t\times t - 2(t-1) = t^2 - 2t + 2 = (t-1)^2 + 1$, qui est toujours strictement positive. Le produit vectoriel n'est donc jamais nul : les vecteurs ne sont colinéaires pour aucune valeur de $t$.` },
            ],
            crit: String.raw`Orthogonalité : $t = 3$ ou $t = -1$ (0,5). Colinéarité : argument valable et conclusion « jamais » (0,5).` },
        ],
      },
      {
        t: String.raw`Plans de l'espace`,
        from: String.raw`dans l'esprit du chapitre 0, exercice 7`,
        enonce: [
          { p: String.raw`L'espace est muni d'un repère orthonormé $(O,\vec i,\vec j,\vec k)$.` },
        ],
        q: [
          { q: String.raw`Détermine une équation cartésienne du plan $P_1$ passant par $A(2,-1,3)$ et orthogonal à la droite de vecteur directeur $\vec n = \vec i - 2\vec j + 2\vec k$.`, pts: 1,
            corr: [
              { p: String.raw`Le plan est orthogonal à la droite : le vecteur directeur $\vec n = (1,-2,2)$ de la droite est un vecteur normal du plan. $M(x,y,z)$ est dans $P_1$ si et seulement si $\overrightarrow{AM}\cdot\vec n = 0$.` },
              { f: String.raw`(x - 2) - 2(y + 1) + 2(z - 3) = 0 \iff x - 2y + 2z - 10 = 0` },
            ],
            crit: String.raw`$\vec n$ utilisé comme vecteur normal (0,5), équation $x - 2y + 2z - 10 = 0$ (0,5).` },
          { q: String.raw`Détermine une équation cartésienne du plan $P_2$ passant par $A(1,0,2)$, $B(3,1,1)$ et $C(0,2,3)$.`, pts: 2,
            corr: [
              { p: String.raw`Deux vecteurs directeurs du plan : $\overrightarrow{AB} = (2,1,-1)$ et $\overrightarrow{AC} = (-1,2,1)$. Un vecteur normal est leur produit vectoriel.` },
              { f: String.raw`\overrightarrow{AB}\wedge\overrightarrow{AC} = \begin{pmatrix}2\\1\\-1\end{pmatrix}\wedge\begin{pmatrix}-1\\2\\1\end{pmatrix} = \begin{pmatrix}1 + 2\\ 1 - 2\\ 4 + 1\end{pmatrix} = \begin{pmatrix}3\\-1\\5\end{pmatrix}` },
              { f: String.raw`3(x - 1) - (y - 0) + 5(z - 2) = 0 \iff 3x - y + 5z - 13 = 0` },
              { p: String.raw`Contrôle : $B$ donne $9 - 1 + 5 - 13 = 0$ et $C$ donne $0 - 2 + 15 - 13 = 0$.` },
              { warn: String.raw`$(3,-1,5)$ est un vecteur normal, pas un vecteur directeur. Prends toujours le temps de vérifier avec les deux autres points : cela coûte dix secondes.` },
            ],
            crit: String.raw`$\overrightarrow{AB}$ et $\overrightarrow{AC}$ (0,5), produit vectoriel $(3,-1,5)$ (1), équation $3x - y + 5z - 13 = 0$ (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1', page: 2, lvl: 1,
          why: String.raw`Tu sais développer un produit scalaire et exploiter l'orthogonalité sans passer par les coordonnées.` },
        { ref: String.raw`Exercice 2`, find: 'Exercice 2', page: 2, lvl: 1,
          why: String.raw`Tu sais écrire une droite par deux points et une perpendiculaire à une droite donnée.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3', page: 2, lvl: 2,
          why: String.raw`Tu sais découper le plan selon les signes pour tracer un ensemble défini avec des valeurs absolues.` },
        { ref: String.raw`Exercice 4`, find: 'Exercice 4', page: 2, lvl: 1,
          why: String.raw`Tu calcules sans erreur de signe produits scalaires, produits vectoriels et projetés, y compris avec un paramètre.` },
        { ref: String.raw`Exercice 6`, find: 'Exercice 6', page: 3, lvl: 1,
          why: String.raw`Tu sais fabriquer un vecteur unitaire normal à deux vecteurs, geste réutilisé pour les flux du chapitre 6.` },
        { ref: String.raw`Exercice 7`, find: 'Exercice 7', page: 3, lvl: 2,
          why: String.raw`Tu sais passer d'un point et d'une normale, ou de trois points, à l'équation cartésienne d'un plan.` },
      ],
    },
  },

  // =====================================================================
  'an-td1': {
    chapter: 'an-1',
    td: 'Chapitre 1',
    title: String.raw`Fonctions de plusieurs variables`,
    intro: String.raw`Ce sujet vérifie que tu sais déterminer un domaine, étudier une limite, calculer des dérivées partielles jusqu'à l'ordre 2, étudier la classe $C^1$ d'une fonction prolongée et écrire une matrice jacobienne.`,
    calc: false,
    exos: [
      {
        t: String.raw`Domaine de définition et limites`,
        from: String.raw`dans l'esprit du chapitre 1, exercice 1, et de l'exercice supplémentaire 2`,
        enonce: [
          { p: String.raw`Les quatre questions sont indépendantes.` },
        ],
        q: [
          { q: String.raw`Détermine et représente le domaine de définition $D$ de $g(x,y) = \sqrt{4 - x^2 - y^2} + \ln(y - x)$.`, pts: 1.5,
            corr: [
              { p: String.raw`La racine demande $4 - x^2 - y^2 \geq 0$, soit $x^2 + y^2 \leq 4$ : disque fermé de centre $O$ et de rayon $2$. Le logarithme demande $y - x \gt 0$, soit $y \gt x$ : demi-plan ouvert situé au-dessus de la droite $y = x$.` },
              { f: String.raw`D = \{(x,y)\in\mathbb{R}^2,\ x^2 + y^2 \leq 4 \ \text{ et } \ y \gt x\}` },
              { svg: svgDom, cap: String.raw`$D$ est le demi-disque situé au-dessus de la droite $y = x$. L'arc de cercle est inclus, le diamètre porté par $y = x$ est exclu.` },
              { warn: String.raw`Inégalité large pour la racine, stricte pour le logarithme. Sur le dessin, cela se traduit par un bord en trait plein et un bord en pointillés.` },
            ],
            crit: String.raw`Les deux conditions avec les bonnes inégalités (1), dessin du demi-disque du bon côté (0,5).` },
          { q: String.raw`Étudie la limite en $(0,0)$ de $f_1(x,y) = \dfrac{3xy}{x^2 + 2y^2}$.`, pts: 1,
            corr: [
              { p: String.raw`On teste les directions usuelles. $f_1(x,0) = 0$ et $f_1(0,y) = 0$ : ces deux chemins donnent $0$. Mais sur la droite $y = x$ :` },
              { f: String.raw`f_1(x,x) = \frac{3x^2}{x^2 + 2x^2} = 1 \quad (x \neq 0)` },
              { p: String.raw`Deux chemins donnent deux limites différentes ($0$ et $1$) : $f_1$ n'a pas de limite en $(0,0)$.` },
              { warn: String.raw`S'arrêter aux deux axes ferait conclure à tort que la limite vaut $0$. Teste toujours aussi $y = x$.` },
            ],
            crit: String.raw`Deux chemins donnant des limites différentes (0,5), conclusion « pas de limite » (0,5).` },
          { q: String.raw`Étudie la limite en $(0,0)$ de $f_2(x,y) = \dfrac{x^3 + y^4}{x^2 + y^2}$.`, pts: 1,
            corr: [
              { p: String.raw`Les trois directions usuelles donnent $0$ : il faut un argument valable pour tous les chemins. En coordonnées polaires $x = r\cos\theta$, $y = r\sin\theta$ :` },
              { f: String.raw`f_2(r\cos\theta,\ r\sin\theta) = \frac{r^3\cos^3\theta + r^4\sin^4\theta}{r^2} = r\cos^3\theta + r^2\sin^4\theta` },
              { p: String.raw`Donc $|f_2(x,y)| \leq r + r^2$, qui tend vers $0$ quand $r$ tend vers $0$, quel que soit $\theta$. Par le théorème des gendarmes, la limite existe et vaut $0$.` },
            ],
            crit: String.raw`Passage en polaires et simplification (0,5), majoration indépendante de $\theta$ et limite $0$ (0,5).` },
          { q: String.raw`Montre, à l'aide des coordonnées polaires centrées au point $(1,-2)$, que $\displaystyle\lim_{(x,y)\to(1,-2)}\frac{xy + 2x - y - 2}{(x-1)^2 + (y+2)^2}$ n'existe pas.`, pts: 1.5,
            corr: [
              { p: String.raw`Le numérateur se factorise : $xy + 2x - y - 2 = (x-1)(y+2)$. On pose $x = 1 + r\cos\theta$ et $y = -2 + r\sin\theta$, de sorte que $(x,y)$ tend vers $(1,-2)$ quand $r$ tend vers $0$.` },
              { f: String.raw`\frac{(x-1)(y+2)}{(x-1)^2 + (y+2)^2} = \frac{r\cos\theta\times r\sin\theta}{r^2} = \cos\theta\sin\theta` },
              { p: String.raw`L'expression ne dépend plus de $r$ mais dépend de $\theta$ : pour $\theta = 0$ elle vaut $0$, pour $\theta = \frac{\pi}{4}$ elle vaut $\frac{1}{2}$. La valeur limite dépend de la direction d'approche, donc la limite n'existe pas.` },
            ],
            crit: String.raw`Factorisation ou calcul direct du numérateur (0,5), changement de variables centré en $(1,-2)$ (0,5), conclusion par dépendance en $\theta$ (0,5).` },
        ],
      },
      {
        t: String.raw`Dérivées partielles, gradient et formule de Taylor`,
        from: String.raw`dans l'esprit du chapitre 1, exercices 2 et 4, et de la formule de Taylor du cours`,
        enonce: [
          { p: String.raw`On considère $\varphi(x,y) = x\ln(y) + x^2y$, définie et de classe $C^2$ sur $U = \{(x,y)\in\mathbb{R}^2,\ y \gt 0\}$ La première question, indépendante, porte sur deux autres fonctions.` },
        ],
        q: [
          { q: String.raw`Calcule les dérivées partielles premières de $f(x,y) = y\,e^{xy}$ sur $\mathbb{R}^2$ et de $g(x,y) = \dfrac{x - y}{x + y}$ pour $x + y \neq 0$.`, pts: 1.5,
            corr: [
              { p: String.raw`Pour $f$ : par rapport à $x$, $y$ est une constante ; par rapport à $y$, c'est un produit.` },
              { f: String.raw`\frac{\partial f}{\partial x} = y^2e^{xy} \qquad \frac{\partial f}{\partial y} = e^{xy} + xy\,e^{xy} = (1 + xy)\,e^{xy}` },
              { p: String.raw`Pour $g$ : dérivée d'un quotient.` },
              { f: String.raw`\frac{\partial g}{\partial x} = \frac{(x+y) - (x-y)}{(x+y)^2} = \frac{2y}{(x+y)^2} \qquad \frac{\partial g}{\partial y} = \frac{-(x+y) - (x-y)}{(x+y)^2} = \frac{-2x}{(x+y)^2}` },
              { warn: String.raw`Dans $\partial_y f$, n'oublie pas que $y$ apparaît deux fois : en facteur et dans l'exponentielle.` },
            ],
            crit: String.raw`$\partial_x f$ (0,25), $\partial_y f$ (0,5), $\partial_x g$ et $\partial_y g$ (0,75).` },
          { q: String.raw`Calcule $\nabla\varphi(x,y)$ puis $\nabla\varphi(1,1)$.`, pts: 1,
            corr: [
              { f: String.raw`\frac{\partial\varphi}{\partial x} = \ln(y) + 2xy \qquad \frac{\partial\varphi}{\partial y} = \frac{x}{y} + x^2` },
              { f: String.raw`\nabla\varphi(x,y) = \left(\ln(y) + 2xy,\ \frac{x}{y} + x^2\right) \qquad \nabla\varphi(1,1) = (2,\ 2)` },
            ],
            crit: String.raw`Les deux dérivées partielles (0,5), valeur du gradient en $(1,1)$ (0,5).` },
          { q: String.raw`Calcule les quatre dérivées partielles secondes de $\varphi$. Que constates-tu, et quel théorème l'explique ?`, pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial^2\varphi}{\partial x^2} = 2y \qquad \frac{\partial^2\varphi}{\partial y^2} = -\frac{x}{y^2}` },
              { f: String.raw`\frac{\partial^2\varphi}{\partial y\,\partial x} = \frac{\partial}{\partial y}\big(\ln(y) + 2xy\big) = \frac{1}{y} + 2x \qquad \frac{\partial^2\varphi}{\partial x\,\partial y} = \frac{\partial}{\partial x}\left(\frac{x}{y} + x^2\right) = \frac{1}{y} + 2x` },
              { p: String.raw`Les deux dérivées croisées sont égales. C'est le théorème de Schwarz : $\varphi$ est de classe $C^2$ sur $U$, donc l'ordre des dérivations n'a pas d'importance.` },
            ],
            crit: String.raw`$\partial^2_{x}\varphi$ et $\partial^2_{y}\varphi$ (0,5), dérivée croisée (0,5), Schwarz cité avec l'hypothèse $C^2$ (0,5).` },
          { q: String.raw`Écris la formule de Taylor à l'ordre 2 de $\varphi$ au point $(1,1)$, c'est-à-dire le développement de $\varphi(1+h,\ 1+k)$.`, pts: 1,
            corr: [
              { p: String.raw`Au point $(1,1)$ : $\varphi = 1$, $\partial_x\varphi = 2$, $\partial_y\varphi = 2$, $\partial^2_x\varphi = 2$, $\partial^2_{xy}\varphi = 3$, $\partial^2_y\varphi = -1$. On remplace dans la formule du cours :` },
              { f: String.raw`\varphi(1+h,\ 1+k) = 1 + 2h + 2k + h^2 + 3hk - \frac{k^2}{2} + o\!\left(\|(h,k)\|^2\right)` },
              { warn: String.raw`Les termes $h^2$ et $k^2$ portent un facteur $\frac{1}{2}$, pas le terme croisé $hk$.` },
            ],
            crit: String.raw`Valeurs des dérivées au point (0,5), formule correcte avec les bons coefficients $\frac{1}{2}$ (0,5).` },
        ],
      },
      {
        t: String.raw`Fonction prolongée en $(0,0)$ : continuité et classe $C^1$`,
        from: String.raw`dans l'esprit du chapitre 1, exercice 3, et de l'exercice supplémentaire 1`,
        enonce: [
          { p: String.raw`On considère la fonction $f$ définie sur $\mathbb{R}^2$ par` },
          { f: String.raw`f(x,y) = \frac{x^3}{x^2 + y^2} \ \text{ si } (x,y)\neq(0,0) \qquad f(0,0) = 0` },
        ],
        q: [
          { q: String.raw`Étudie la continuité de $f$ sur $\mathbb{R}^2$.`, pts: 1.5,
            corr: [
              { p: String.raw`Sur $\mathbb{R}^2\setminus\{(0,0)\}$, $f$ est continue comme quotient de polynômes dont le dénominateur ne s'annule pas.` },
              { p: String.raw`En $(0,0)$ : en polaires, $f(r\cos\theta,\ r\sin\theta) = \frac{r^3\cos^3\theta}{r^2} = r\cos^3\theta$, donc $|f(x,y)| \leq r$, qui tend vers $0$. Ainsi $\lim_{(x,y)\to(0,0)} f(x,y) = 0 = f(0,0)$ : $f$ est continue en $(0,0)$.` },
              { p: String.raw`Conclusion : $f$ est continue sur $\mathbb{R}^2$.` },
            ],
            crit: String.raw`Continuité hors de l'origine justifiée (0,5), limite en $(0,0)$ par polaires ou majoration (0,5), comparaison à $f(0,0)$ et conclusion (0,5).` },
          { q: String.raw`Calcule $\dfrac{\partial f}{\partial x}(x,y)$ et $\dfrac{\partial f}{\partial y}(x,y)$ pour $(x,y) \neq (0,0)$.`, pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial f}{\partial x} = \frac{3x^2(x^2+y^2) - x^3\times 2x}{(x^2+y^2)^2} = \frac{x^4 + 3x^2y^2}{(x^2+y^2)^2}` },
              { f: String.raw`\frac{\partial f}{\partial y} = x^3\times\frac{-2y}{(x^2+y^2)^2} = \frac{-2x^3y}{(x^2+y^2)^2}` },
            ],
            crit: String.raw`$\partial_x f$ simplifiée (1), $\partial_y f$ (0,5).` },
          { q: String.raw`Montre que $f$ admet des dérivées partielles en $(0,0)$ et calcule-les.`, pts: 1,
            corr: [
              { p: String.raw`En un point où la fonction est prolongée, on revient à la définition.` },
              { f: String.raw`\frac{\partial f}{\partial x}(0,0) = \lim_{h\to 0}\frac{f(h,0) - f(0,0)}{h} = \lim_{h\to 0}\frac{h^3/h^2}{h} = 1` },
              { f: String.raw`\frac{\partial f}{\partial y}(0,0) = \lim_{k\to 0}\frac{f(0,k) - f(0,0)}{k} = \lim_{k\to 0}\frac{0 - 0}{k} = 0` },
              { warn: String.raw`Remplacer $(x,y)$ par $(0,0)$ dans les formules de la question précédente n'a pas de sens : elles ne sont valables que hors de l'origine.` },
            ],
            crit: String.raw`Utilisation de la définition (0,5), valeurs $1$ et $0$ (0,5).` },
          { q: String.raw`Les dérivées partielles de $f$ sont-elles continues en $(0,0)$ ? La fonction $f$ est-elle de classe $C^1$ sur $\mathbb{R}^2$ ?`, pts: 1.5,
            corr: [
              { p: String.raw`On compare la limite de $\partial_x f(x,y)$ en $(0,0)$ à la valeur $\partial_x f(0,0) = 1$. Sur l'axe $x = 0$ : $\partial_x f(0,y) = \frac{0}{y^4} = 0$ pour $y \neq 0$, qui tend vers $0 \neq 1$. Donc $\partial_x f$ n'est pas continue en $(0,0)$.` },
              { p: String.raw`De même, sur la droite $y = x$ : $\partial_y f(x,x) = \frac{-2x^4}{4x^4} = -\frac{1}{2}$, qui ne tend pas vers $\partial_y f(0,0) = 0$. Donc $\partial_y f$ n'est pas continue en $(0,0)$ non plus.` },
              { p: String.raw`Conclusion : $f$ est de classe $C^1$ sur $\mathbb{R}^2\setminus\{(0,0)\}$ (quotient de polynômes), mais elle n'est pas de classe $C^1$ sur $\mathbb{R}^2$. Elle est pourtant continue et admet des dérivées partielles partout.` },
              { warn: String.raw`Une seule dérivée partielle non continue suffit pour conclure que $f$ n'est pas $C^1$. Et l'existence des dérivées partielles en $(0,0)$ ne dit rien sur la classe $C^1$.` },
            ],
            crit: String.raw`Un chemin montrant qu'une dérivée partielle n'a pas la bonne limite (1), conclusion « pas $C^1$ sur $\mathbb{R}^2$ » (0,5).` },
        ],
      },
      {
        t: String.raw`Matrice jacobienne et équations aux dérivées partielles`,
        from: String.raw`dans l'esprit du chapitre 1, exercice 5, de la feuille sur les équations aux dérivées partielles (exercice 1) et des exercices supplémentaires 3 et 4`,
        enonce: [
          { p: String.raw`Les quatre questions sont indépendantes.` },
        ],
        q: [
          { q: String.raw`Calcule la matrice jacobienne de $F : \mathbb{R}^2 \to \mathbb{R}^3$, $F(x,y) = \left(x\,e^{y},\ x^2 - y,\ \sin(xy)\right)$.`, pts: 1.5,
            corr: [
              { p: String.raw`Trois composantes et deux variables : la matrice a $3$ lignes et $2$ colonnes. La ligne $i$ est le gradient de la composante $F_i$.` },
              { f: String.raw`J_F(x,y) = \begin{pmatrix} e^{y} & x\,e^{y}\\ 2x & -1\\ y\cos(xy) & x\cos(xy)\end{pmatrix}` },
              { warn: String.raw`Ne transpose pas : une ligne par composante, une colonne par variable.` },
            ],
            crit: String.raw`Bon format $3\times 2$ (0,5), les six coefficients (1, moins 0,5 par ligne fausse).` },
          { q: String.raw`Calcule le jacobien de $\Psi(r,\theta) = (2r\cos\theta,\ 3r\sin\theta)$.`, pts: 1,
            corr: [
              { f: String.raw`J_\Psi(r,\theta) = \begin{pmatrix} 2\cos\theta & -2r\sin\theta\\ 3\sin\theta & 3r\cos\theta\end{pmatrix}` },
              { f: String.raw`\mathrm{Jacobien}(\Psi) = \det J_\Psi = 6r\cos^2\theta + 6r\sin^2\theta = 6r` },
              { p: String.raw`C'est le facteur qui apparaîtra dans une intégrale double sur l'intérieur d'une ellipse de demi-axes $2$ et $3$.` },
            ],
            crit: String.raw`Matrice jacobienne (0,5), déterminant $6r$ (0,5).` },
          { q: String.raw`Vérifie que $u(x,y) = \ln(x^2 + y^2)$ est solution de l'équation de Laplace $\dfrac{\partial^2 u}{\partial x^2} + \dfrac{\partial^2 u}{\partial y^2} = 0$ sur $\mathbb{R}^2\setminus\{(0,0)\}$.`, pts: 1,
            corr: [
              { f: String.raw`\frac{\partial u}{\partial x} = \frac{2x}{x^2+y^2} \qquad \frac{\partial^2 u}{\partial x^2} = \frac{2(x^2+y^2) - 2x\times 2x}{(x^2+y^2)^2} = \frac{2(y^2 - x^2)}{(x^2+y^2)^2}` },
              { p: String.raw`Les rôles de $x$ et $y$ sont symétriques, donc $\frac{\partial^2 u}{\partial y^2} = \frac{2(x^2 - y^2)}{(x^2+y^2)^2}$. La somme des deux est nulle : $u$ est bien solution.` },
            ],
            crit: String.raw`$\partial^2_x u$ correcte (0,5), $\partial^2_y u$ et somme nulle (0,5).` },
          { q: String.raw`Résous l'équation aux dérivées partielles $\dfrac{\partial^2 f}{\partial x^2} = 6xy$, où $f$ est une fonction des variables réelles $x$ et $y$.`, pts: 1,
            corr: [
              { p: String.raw`On intègre une première fois par rapport à $x$, à $y$ fixé : la constante d'intégration est une fonction de $y$.` },
              { f: String.raw`\frac{\partial f}{\partial x} = 3x^2y + g(y)` },
              { p: String.raw`On intègre une seconde fois par rapport à $x$ :` },
              { f: String.raw`f(x,y) = x^3y + x\,g(y) + h(y)`, n: String.raw`où $g$ et $h$ sont deux fonctions quelconques de la seule variable $y$.` },
              { warn: String.raw`Écrire $x^3y + ax + b$ avec $a$ et $b$ réels ne donne qu'une partie des solutions : les « constantes » dépendent de $y$.` },
            ],
            crit: String.raw`Première intégration avec $g(y)$ (0,5), solution générale avec deux fonctions de $y$ (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1', page: 4, lvl: 1,
          why: String.raw`Tu sais donner un domaine et trancher une limite en $(0,0)$ : chemins pour dire non, polaires ou majoration pour dire oui.` },
        { ref: String.raw`Exercice 2`, find: 'Exercice 2', page: 4, lvl: 1,
          why: String.raw`Tu calcules des dérivées partielles de produits, quotients et composées sans hésiter.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3', page: 4, lvl: 2,
          why: String.raw`Tu sais mener l'étude complète d'une fonction prolongée : continuité, dérivées partielles à l'origine par la définition, classe $C^1$.` },
        { ref: String.raw`Exercice 5`, find: 'Exercice 5', page: 4, lvl: 1,
          why: String.raw`Tu écris une matrice jacobienne au bon format, lignes pour les composantes et colonnes pour les variables.` },
        { ref: String.raw`Exercice supplémentaire 2`, find: 'Exercice 2', page: 1, doc: 'an-sup1', lvl: 2,
          why: String.raw`Tu sais étudier une limite ailleurs qu'à l'origine, par deux chemins puis par des polaires recentrées.` },
        { ref: String.raw`Exercice supplémentaire 1`, find: 'Exercice 1', page: 1, doc: 'an-sup1', lvl: 3,
          why: String.raw`Tu relies classe $C^1$, dérivées croisées en $(0,0)$ et théorème de Schwarz dans une même étude.` },
      ],
    },
  },

  // =====================================================================
  'an-td2': {
    chapter: 'an-2',
    td: 'Chapitre 2',
    title: String.raw`Opérateurs vectoriels`,
    intro: String.raw`Ce sujet vérifie que tu calcules sans erreur gradient, divergence, rotationnel et laplacien, et que tu sais reconnaître un champ de gradients ou de rotationnels puis en trouver un potentiel.`,
    calc: false,
    exos: [
      {
        t: String.raw`Les quatre opérateurs`,
        from: String.raw`dans l'esprit du chapitre 2, exercice 5`,
        enonce: [
          { p: String.raw`On considère le champ scalaire $\Phi$ et le champ de vecteurs $\vec A$ définis sur $\mathbb{R}^3$ par` },
          { f: String.raw`\Phi(x,y,z) = x^2y - z^3 \qquad \vec A(x,y,z) = xy\,\vec i - yz^2\,\vec j + x^2z\,\vec k` },
        ],
        q: [
          { q: String.raw`Calcule $\nabla\Phi$ et $\Delta\Phi$.`, pts: 1.5,
            corr: [
              { f: String.raw`\nabla\Phi = \left(\frac{\partial\Phi}{\partial x},\ \frac{\partial\Phi}{\partial y},\ \frac{\partial\Phi}{\partial z}\right) = (2xy,\ x^2,\ -3z^2)` },
              { f: String.raw`\Delta\Phi = \frac{\partial^2\Phi}{\partial x^2} + \frac{\partial^2\Phi}{\partial y^2} + \frac{\partial^2\Phi}{\partial z^2} = 2y + 0 - 6z = 2y - 6z` },
              { warn: String.raw`Le gradient est un vecteur, le laplacien est un scalaire : on additionne les trois dérivées secondes, on ne les range pas dans un triplet.` },
            ],
            crit: String.raw`Gradient (1), laplacien (0,5).` },
          { q: String.raw`Calcule $\mathrm{div}\,\vec A$ et $\mathrm{rot}\,\vec A$.`, pts: 1.5,
            corr: [
              { p: String.raw`Avec $A_1 = xy$, $A_2 = -yz^2$, $A_3 = x^2z$ :` },
              { f: String.raw`\mathrm{div}\,\vec A = \frac{\partial A_1}{\partial x} + \frac{\partial A_2}{\partial y} + \frac{\partial A_3}{\partial z} = y - z^2 + x^2` },
              { f: String.raw`\mathrm{rot}\,\vec A = \left(\frac{\partial A_3}{\partial y} - \frac{\partial A_2}{\partial z},\ \frac{\partial A_1}{\partial z} - \frac{\partial A_3}{\partial x},\ \frac{\partial A_2}{\partial x} - \frac{\partial A_1}{\partial y}\right) = (2yz,\ -2xz,\ -x)` },
              { p: String.raw`Contrôle : $\mathrm{div}(\mathrm{rot}\,\vec A) = 0 + 0 + 0 = 0$.` },
              { warn: String.raw`Les erreurs de signe se concentrent sur la deuxième coordonnée du rotationnel : c'est $\partial_z A_1 - \partial_x A_3$.` },
            ],
            crit: String.raw`Divergence (0,5), rotationnel (1, dont 0,5 si une seule coordonnée fausse).` },
          { q: String.raw`Calcule $\mathrm{div}(\Phi\vec A)$ à l'aide de la formule $\mathrm{div}(p\,\vec u) = p\,\mathrm{div}\,\vec u + \vec u\cdot\nabla p$. Donne le résultat sous forme développée.`, pts: 1.5,
            corr: [
              { f: String.raw`\Phi\,\mathrm{div}\,\vec A = (x^2y - z^3)(x^2 + y - z^2) = x^4y + x^2y^2 - x^2yz^2 - x^2z^3 - yz^3 + z^5` },
              { f: String.raw`\vec A\cdot\nabla\Phi = xy\times 2xy - yz^2\times x^2 + x^2z\times(-3z^2) = 2x^2y^2 - x^2yz^2 - 3x^2z^3` },
              { f: String.raw`\mathrm{div}(\Phi\vec A) = x^4y + 3x^2y^2 - 2x^2yz^2 - 4x^2z^3 - yz^3 + z^5` },
            ],
            crit: String.raw`$\Phi\,\mathrm{div}\,\vec A$ (0,5), $\vec A\cdot\nabla\Phi$ (0,5), somme correcte (0,5).` },
          { q: String.raw`Sans nouveau calcul, donne $\mathrm{rot}(\nabla\Phi)$ et $\mathrm{div}(\mathrm{rot}\,\vec A)$. Parmi $\nabla(\mathrm{div}\,\vec A)$, $\mathrm{rot}(\Delta\Phi)$ et $\mathrm{div}(\nabla\Phi)$, lesquelles ont un sens ?`, pts: 1,
            corr: [
              { p: String.raw`Propriétés du cours, valables pour des champs de classe $C^2$ : $\mathrm{rot}(\nabla\Phi) = \vec 0$ (vecteur nul) et $\mathrm{div}(\mathrm{rot}\,\vec A) = 0$ (nombre nul).` },
              { list: [
                String.raw`$\nabla(\mathrm{div}\,\vec A)$ a un sens : $\mathrm{div}\,\vec A$ est un champ scalaire, on peut en prendre le gradient.`,
                String.raw`$\mathrm{rot}(\Delta\Phi)$ n'a pas de sens : $\Delta\Phi$ est un champ scalaire, or le rotationnel s'applique à un champ de vecteurs.`,
                String.raw`$\mathrm{div}(\nabla\Phi)$ a un sens : c'est $\Delta\Phi$, qui n'est pas nul ici.`,
              ] },
            ],
            crit: String.raw`Les deux identités avec la bonne nature, vecteur ou scalaire (0,5), tri des trois expressions (0,5).` },
        ],
      },
      {
        t: String.raw`Retrouver une fonction à partir de son gradient dans le plan`,
        from: String.raw`dans l'esprit du chapitre 2, exercice 1`,
        enonce: [
          { p: String.raw`On cherche les fonctions $f : D \subset \mathbb{R}^2 \to \mathbb{R}$ dont le gradient est le champ $(P,Q)$ donné.` },
        ],
        q: [
          { q: String.raw`On prend $P(x,y) = 3x^2y^2 - 4y + 2$ et $Q(x,y) = 2x^3y - 4x + \dfrac{1}{y+1}$ sur $D = \{(x,y),\ y \gt -1\}$. Vérifie que la condition nécessaire $\dfrac{\partial Q}{\partial x} = \dfrac{\partial P}{\partial y}$ est satisfaite. Pourquoi peut-on en déduire qu'une telle fonction $f$ existe ?`, pts: 1,
            corr: [
              { f: String.raw`\frac{\partial P}{\partial y} = 6x^2y - 4 \qquad \frac{\partial Q}{\partial x} = 6x^2y - 4` },
              { p: String.raw`Les deux dérivées croisées sont égales : le rotationnel du champ $(P,Q)$ est nul sur $D$. Or $D$ est un demi-plan ouvert, donc un ouvert étoilé, et le champ y est de classe $C^1$. Par le théorème de primitivation, le champ dérive d'un potentiel : $f$ existe.` },
            ],
            crit: String.raw`Égalité des dérivées croisées (0,5), argument « ouvert étoilé » et théorème de primitivation (0,5).` },
          { q: String.raw`Détermine toutes les fonctions $f$ telles que $\nabla f = (P,Q)$ sur $D$.`, pts: 2,
            corr: [
              { p: String.raw`On intègre $\frac{\partial f}{\partial x} = P$ par rapport à $x$ ; la constante d'intégration est une fonction de $y$ :` },
              { f: String.raw`f(x,y) = x^3y^2 - 4xy + 2x + g(y)` },
              { p: String.raw`On dérive par rapport à $y$ et on identifie avec $Q$ :` },
              { f: String.raw`\frac{\partial f}{\partial y} = 2x^3y - 4x + g'(y) = 2x^3y - 4x + \frac{1}{y+1} \implies g'(y) = \frac{1}{y+1}` },
              { p: String.raw`Donc $g(y) = \ln(y+1) + C$ (sur $D$, $y + 1 \gt 0$).` },
              { f: String.raw`f(x,y) = x^3y^2 - 4xy + 2x + \ln(y+1) + C, \quad C\in\mathbb{R}` },
              { warn: String.raw`Ne recompte pas les termes communs : additionner $\int P\,dx$ et $\int Q\,dy$ donnerait deux fois $x^3y^2 - 4xy$. Contrôle toujours en recalculant $\nabla f$.` },
            ],
            crit: String.raw`Intégration en $x$ avec $g(y)$ (0,5), identification et $g'(y)$ (0,5), $g(y) = \ln(y+1) + C$ (0,5), expression finale avec la constante (0,5).` },
          { q: String.raw`Existe-t-il une fonction $f$ de classe $C^2$ sur $\mathbb{R}^2$ telle que $\nabla f = (y^2,\ x^2)$ ?`, pts: 1,
            corr: [
              { p: String.raw`Si une telle $f$ existait, on aurait $\frac{\partial f}{\partial x} = y^2$ et $\frac{\partial f}{\partial y} = x^2$, donc $\frac{\partial^2 f}{\partial y\,\partial x} = 2y$ et $\frac{\partial^2 f}{\partial x\,\partial y} = 2x$. Par le théorème de Schwarz, ces deux dérivées croisées devraient être égales en tout point, ce qui est faux dès que $x \neq y$.` },
              { p: String.raw`Il n'existe donc aucune fonction $f$ convenable : le champ $(y^2, x^2)$ n'est pas un champ de gradients.` },
            ],
            crit: String.raw`Dérivées croisées $2y$ et $2x$ différentes (0,5), conclusion argumentée (0,5).` },
        ],
      },
      {
        t: String.raw`Champ de gradients dans l'espace`,
        from: String.raw`dans l'esprit du chapitre 2, exercices 4, 6 et 9`,
        enonce: [
          { p: String.raw`On considère le champ de vecteurs défini sur $\mathbb{R}^3$ par` },
          { f: String.raw`\vec F = (2xy + z^2)\,\vec i + (x^2 - 3y^2z)\,\vec j + (2xz - y^3 + 2)\,\vec k` },
        ],
        q: [
          { q: String.raw`Calcule $\mathrm{div}\,\vec F$.`, pts: 1,
            corr: [
              { f: String.raw`\mathrm{div}\,\vec F = \frac{\partial}{\partial x}(2xy + z^2) + \frac{\partial}{\partial y}(x^2 - 3y^2z) + \frac{\partial}{\partial z}(2xz - y^3 + 2) = 2y - 6yz + 2x` },
            ],
            crit: String.raw`Trois dérivées correctes et somme (1, dont 0,5 si un seul terme faux).` },
          { q: String.raw`Calcule $\mathrm{rot}\,\vec F$ et montre que $\vec F$ dérive d'un potentiel scalaire.`, pts: 2,
            corr: [
              { p: String.raw`Avec $P = 2xy + z^2$, $Q = x^2 - 3y^2z$, $R = 2xz - y^3 + 2$ :` },
              { f: String.raw`\mathrm{rot}\,\vec F = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z} - \frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) = \left(-3y^2 + 3y^2,\ 2z - 2z,\ 2x - 2x\right) = \vec 0` },
              { p: String.raw`$\vec F$ est de classe $C^1$ sur $\mathbb{R}^3$, qui est un ouvert étoilé, et $\mathrm{rot}\,\vec F = \vec 0$. Par le théorème de primitivation, $\vec F$ dérive d'un potentiel : il existe $f$ telle que $\vec F = \nabla f$.` },
              { warn: String.raw`Le critère porte sur le rotationnel, pas sur la divergence. Et il faut citer l'hypothèse « ouvert étoilé » : sans elle, un rotationnel nul ne suffit pas.` },
            ],
            crit: String.raw`Les trois coordonnées du rotationnel (1), conclusion avec $\mathbb{R}^3$ étoilé et le théorème (1).` },
          { q: String.raw`Détermine le potentiel $f$ de $\vec F$ tel que $f(0,0,0) = 0$.`, pts: 2.5,
            corr: [
              { p: String.raw`On intègre $\frac{\partial f}{\partial x} = 2xy + z^2$ par rapport à $x$ :` },
              { f: String.raw`f(x,y,z) = x^2y + xz^2 + g(y,z)` },
              { p: String.raw`On dérive par rapport à $y$ et on identifie avec $Q$ : $x^2 + \frac{\partial g}{\partial y} = x^2 - 3y^2z$, donc $\frac{\partial g}{\partial y} = -3y^2z$ et $g(y,z) = -y^3z + h(z)$.` },
              { p: String.raw`On dérive $f = x^2y + xz^2 - y^3z + h(z)$ par rapport à $z$ et on identifie avec $R$ : $2xz - y^3 + h'(z) = 2xz - y^3 + 2$, donc $h'(z) = 2$ et $h(z) = 2z + C$.` },
              { p: String.raw`La condition $f(0,0,0) = 0$ donne $C = 0$.` },
              { f: String.raw`f(x,y,z) = x^2y + xz^2 - y^3z + 2z` },
              { p: String.raw`Contrôle : $\nabla f = (2xy + z^2,\ x^2 - 3y^2z,\ 2xz - y^3 + 2) = \vec F$.` },
            ],
            crit: String.raw`Intégration en $x$ avec $g(y,z)$ (0,5), identification en $y$ (0,5), identification en $z$ (0,5), constante fixée (0,5), expression finale exacte (0,5).` },
          { q: String.raw`Sans nouveau calcul de dérivées secondes, donne $\Delta f$.`, pts: 0.5,
            corr: [
              { p: String.raw`$\Delta f = \mathrm{div}(\nabla f) = \mathrm{div}\,\vec F$. D'après la première question : $\Delta f = 2x + 2y - 6yz$.` },
            ],
            crit: String.raw`Lien $\Delta f = \mathrm{div}(\nabla f)$ et résultat (0,5).` },
        ],
      },
      {
        t: String.raw`Champ de rotationnels`,
        from: String.raw`dans l'esprit du chapitre 2, exercice 10`,
        enonce: [
          { p: String.raw`On considère le champ de vecteurs défini sur $\mathbb{R}^3$ par` },
          { f: String.raw`\vec F = x^2\,\vec i + 2yz\,\vec j - (2xz + z^2)\,\vec k` },
        ],
        q: [
          { q: String.raw`Montre que $\vec F$ est un champ de rotationnels.`, pts: 1.5,
            corr: [
              { f: String.raw`\mathrm{div}\,\vec F = \frac{\partial}{\partial x}(x^2) + \frac{\partial}{\partial y}(2yz) + \frac{\partial}{\partial z}(-2xz - z^2) = 2x + 2z - 2x - 2z = 0` },
              { p: String.raw`$\vec F$ est de classe $C^1$ sur $\mathbb{R}^3$, ouvert étoilé, et sa divergence est nulle. Par le théorème de primitivation (cas de la divergence), il existe un champ $\vec G$ tel que $\vec F = \mathrm{rot}\,\vec G$.` },
            ],
            crit: String.raw`Divergence nulle (1), théorème cité avec l'hypothèse « ouvert étoilé » (0,5).` },
          { q: String.raw`Trouve un champ $\vec G = X(x,y,z)\,\vec i + Y(x,y,z)\,\vec j$ tel que $\vec F = \mathrm{rot}\,\vec G$.`, pts: 2.5,
            corr: [
              { p: String.raw`Avec une troisième composante nulle, $\mathrm{rot}\,\vec G = \left(-\frac{\partial Y}{\partial z},\ \frac{\partial X}{\partial z},\ \frac{\partial Y}{\partial x} - \frac{\partial X}{\partial y}\right)$. On identifie avec $\vec F$ :` },
              { list: [
                String.raw`$-\frac{\partial Y}{\partial z} = x^2$, donc $Y = -x^2z + a(x,y)$.`,
                String.raw`$\frac{\partial X}{\partial z} = 2yz$, donc $X = yz^2 + b(x,y)$.`,
                String.raw`$\frac{\partial Y}{\partial x} - \frac{\partial X}{\partial y} = -2xz + \frac{\partial a}{\partial x} - z^2 - \frac{\partial b}{\partial y}$ doit valoir $-2xz - z^2$, donc $\frac{\partial a}{\partial x} = \frac{\partial b}{\partial y}$.`,
              ] },
              { p: String.raw`Le choix le plus simple est $a = b = 0$.` },
              { f: String.raw`\vec G = yz^2\,\vec i - x^2z\,\vec j` },
              { p: String.raw`Contrôle : $\mathrm{rot}\,\vec G = \left(x^2,\ 2yz,\ -2xz - z^2\right) = \vec F$.` },
              { warn: String.raw`Quand tu intègres par rapport à $z$, la « constante » est une fonction de $x$ et $y$. C'est la troisième équation qui dit si le choix $a = b = 0$ est permis.` },
            ],
            crit: String.raw`Expression de $\mathrm{rot}\,\vec G$ avec troisième composante nulle (0,5), $Y$ (0,5), $X$ (0,5), troisième équation exploitée (0,5), un champ $\vec G$ correct (0,5).` },
          { q: String.raw`Le champ $\vec G$ trouvé est-il le seul champ dont le rotationnel vaut $\vec F$ ?`, pts: 0.5,
            corr: [
              { p: String.raw`Non. Pour tout champ scalaire $\varphi$ de classe $C^2$, $\mathrm{rot}(\vec G + \nabla\varphi) = \mathrm{rot}\,\vec G + \vec 0 = \vec F$, puisque le rotationnel d'un gradient est nul. Il y a donc une infinité de solutions.` },
            ],
            crit: String.raw`Réponse « non » justifiée par $\mathrm{rot}(\nabla\varphi) = \vec 0$ ou par un second exemple (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1', page: 7, lvl: 1,
          why: String.raw`Tu sais remonter d'un gradient du plan à la fonction, en gérant la « constante » qui dépend de l'autre variable.` },
        { ref: String.raw`Exercice 5`, find: 'Exercice 5', page: 7, lvl: 1,
          why: String.raw`Tu enchaînes sans erreur gradient, divergence, rotationnel, laplacien et leurs compositions.` },
        { ref: String.raw`Exercice 9`, find: 'Exercice 9', page: 8, lvl: 2,
          why: String.raw`Tu sais prouver qu'un champ de l'espace dérive d'un potentiel et trouver ce potentiel : la méthode sert au chapitre 5.` },
        { ref: String.raw`Exercice 6`, find: 'Exercice 6', page: 8, lvl: 3,
          why: String.raw`Tu fais la même recherche de potentiel avec des fractions et un domaine à surveiller.` },
        { ref: String.raw`Exercice 10`, find: 'Exercice 10', page: 8, lvl: 2,
          why: String.raw`Tu sais reconnaître un champ de rotationnels par sa divergence et construire un potentiel vecteur.` },
      ],
    },
  },

  // =====================================================================
  'an-td3': {
    chapter: 'an-3',
    td: 'Chapitre 3',
    title: String.raw`Courbes, surfaces et solides`,
    intro: String.raw`Ce sujet vérifie que tu sais paramétrer une courbe orientée, réduire une conique, puis reconnaître et décrire un solide en coordonnées cylindriques ou sphériques. Ce sont les gestes dont dépendent les intégrales des chapitres 4 à 6.`,
    calc: false,
    exos: [
      {
        t: String.raw`Courbes paramétrées du plan`,
        from: String.raw`dans l'esprit du chapitre 3, exercices 1 et 2, et des exemples du cours`,
        enonce: [
          { p: String.raw`Le plan est muni d'un repère orthonormé $(O,\vec i,\vec j)$. On considère le triangle de sommets $A(-1,0)$, $B(2,0)$ et $C(2,3)$.` },
          { svg: svgTri, cap: String.raw`Le contour du triangle $ABC$, orienté dans le sens direct.` },
        ],
        q: [
          { q: String.raw`Donne une paramétrisation du contour du triangle $ABC$ orienté dans le sens direct, en partant de $A$.`, pts: 2,
            corr: [
              { p: String.raw`Le sens direct est $A \to B \to C \to A$. Chaque côté est un segment, que l'on paramètre par $\gamma(t) = M_1 + t\,\overrightarrow{M_1M_2}$ avec $t\in[0,1]$.` },
              { list: [
                String.raw`De $A$ vers $B$ : $\overrightarrow{AB} = (3,0)$, donc $\gamma_1(t) = (-1 + 3t,\ 0)$, $t\in[0,1]$.`,
                String.raw`De $B$ vers $C$ : $\overrightarrow{BC} = (0,3)$, donc $\gamma_2(t) = (2,\ 3t)$, $t\in[0,1]$.`,
                String.raw`De $C$ vers $A$ : $\overrightarrow{CA} = (-3,-3)$, donc $\gamma_3(t) = (2 - 3t,\ 3 - 3t)$, $t\in[0,1]$.`,
              ] },
              { p: String.raw`Contrôle : $\gamma_3(0) = C$ et $\gamma_3(1) = A$. D'autres paramétrisations sont possibles, par exemple $\gamma_1(t) = (t,0)$ avec $t\in[-1,2]$.` },
              { warn: String.raw`Le sens compte : $(2 - 3t,\ 3 - 3t)$ va de $C$ vers $A$, alors que $(-1 + 3t,\ 3t)$ parcourt le même côté dans l'autre sens. Dans une intégrale curviligne, cela change le signe.` },
            ],
            crit: String.raw`Ordre $A$, $B$, $C$, $A$ respecté (0,5), puis 0,5 par segment correct avec son intervalle.` },
          { q: String.raw`Quel est l'ensemble des points de coordonnées $(1 + 2t,\ 2 - t)$ lorsque $t$ décrit $\mathbb{R}$ ? Et lorsque $t$ décrit $[-1,2]$ ?`, pts: 1.5,
            corr: [
              { p: String.raw`Pour $t\in\mathbb{R}$ : c'est la droite passant par le point $(1,2)$ (valeur $t = 0$) et de vecteur directeur $(2,-1)$. On élimine $t$ avec $t = 2 - y$ : $x = 1 + 2(2 - y)$, soit $x + 2y - 5 = 0$.` },
              { p: String.raw`Pour $t\in[-1,2]$ : c'est le segment de cette droite allant du point $(-1,3)$ (pour $t = -1$) au point $(5,0)$ (pour $t = 2$).` },
            ],
            crit: String.raw`Droite identifiée par un point et un vecteur directeur ou par son équation (1), segment avec ses deux extrémités (0,5).` },
          { q: String.raw`Décris précisément la courbe paramétrée par $\gamma(\theta) = (3\sin\theta,\ 3\cos\theta)$, $\theta\in[0,\pi]$ : nature, origine, extrémité, sens de parcours.`, pts: 1.5,
            corr: [
              { p: String.raw`On a $x^2 + y^2 = 9\sin^2\theta + 9\cos^2\theta = 9$ : les points sont sur le cercle de centre $O$ et de rayon $3$. Comme $\theta\in[0,\pi]$, $x = 3\sin\theta \geq 0$ : c'est le demi-cercle de droite.` },
              { p: String.raw`Origine $\gamma(0) = (0,3)$, passage par $\gamma\left(\frac{\pi}{2}\right) = (3,0)$, extrémité $\gamma(\pi) = (0,-3)$. Le demi-cercle est parcouru du haut vers le bas en passant par la droite : c'est le sens des aiguilles d'une montre (sens indirect).` },
              { warn: String.raw`Le sinus et le cosinus sont échangés par rapport à la paramétrisation habituelle : le point de départ n'est pas $(3,0)$ et le sens de rotation est inversé. Calcule toujours deux ou trois points.` },
            ],
            crit: String.raw`Cercle de centre $O$ et de rayon $3$ (0,5), demi-cercle $x \geq 0$ avec origine et extrémité (0,5), sens indirect (0,5).` },
        ],
      },
      {
        t: String.raw`Coniques : équation réduite et paramétrisation`,
        from: String.raw`dans l'esprit du chapitre 3, exercice 4`,
        enonce: [
          { p: String.raw`Le plan est muni d'un repère orthonormé. On considère les courbes $C_1$ et $C_2$ d'équations` },
          { f: String.raw`C_1 : \ 9x^2 + 4y^2 + 18x - 16y - 11 = 0 \qquad C_2 : \ y^2 - 4y - x + 1 = 0` },
        ],
        q: [
          { q: String.raw`Donne une équation réduite de $C_1$. Précise sa nature et ses éléments caractéristiques, puis représente-la.`, pts: 2,
            corr: [
              { p: String.raw`On regroupe et on complète les carrés :` },
              { f: String.raw`9(x^2 + 2x) + 4(y^2 - 4y) = 11 \iff 9\big[(x+1)^2 - 1\big] + 4\big[(y-2)^2 - 4\big] = 11` },
              { f: String.raw`9(x+1)^2 + 4(y-2)^2 = 36 \iff \frac{(x+1)^2}{4} + \frac{(y-2)^2}{9} = 1` },
              { p: String.raw`$C_1$ est une ellipse de centre $\Omega(-1,2)$, de demi-axe $a = 2$ dans la direction de $Ox$ et de demi-axe $b = 3$ dans la direction de $Oy$. Ses sommets sont $(-3,2)$, $(1,2)$, $(-1,5)$ et $(-1,-1)$.` },
              { svg: svgEll, cap: String.raw`L'ellipse $C_1$.` },
              { warn: String.raw`Les demi-axes sont les racines des dénominateurs : $a = 2$ et $b = 3$, pas $4$ et $9$. Et le centre est $(-1,2)$ : attention aux signes.` },
            ],
            crit: String.raw`Carrés complétés (0,5), forme réduite (0,5), ellipse avec centre et demi-axes (0,5), dessin cohérent (0,5).` },
          { q: String.raw`Donne une paramétrisation de la courbe $C_1$, puis du domaine plan $9x^2 + 4y^2 + 18x - 16y - 11 \leq 0$.`, pts: 1.5,
            corr: [
              { p: String.raw`Pour la courbe, un seul paramètre :` },
              { f: String.raw`\gamma(\theta) = (-1 + 2\cos\theta,\ 2 + 3\sin\theta), \quad \theta\in[0,2\pi]` },
              { p: String.raw`L'inéquation s'écrit $\frac{(x+1)^2}{4} + \frac{(y-2)^2}{9} \leq 1$ : c'est l'intérieur de l'ellipse, bord compris. Il faut deux paramètres :` },
              { f: String.raw`\Psi(r,\theta) = (-1 + 2r\cos\theta,\ 2 + 3r\sin\theta), \quad r\in[0,1],\ \theta\in[0,2\pi]` },
              { warn: String.raw`Pour le domaine, $r$ va de $0$ à $1$ (et non jusqu'à $2$ ou $3$) : les demi-axes sont déjà dans les coefficients.` },
            ],
            crit: String.raw`Paramétrisation de la courbe avec son intervalle (1), paramétrisation du domaine avec $r\in[0,1]$ (0,5).` },
          { q: String.raw`Identifie la courbe $C_2$ (nature, sommet, axe) et donnes-en une paramétrisation. Est-ce une courbe fermée ?`, pts: 1.5,
            corr: [
              { p: String.raw`On isole $x$ et on complète le carré en $y$ :` },
              { f: String.raw`x = y^2 - 4y + 1 = (y - 2)^2 - 3` },
              { p: String.raw`$C_2$ est une parabole d'axe horizontal $y = 2$, de sommet $(-3,2)$, ouverte vers les $x$ positifs. Comme $x$ est fonction de $y$, on prend $y$ pour paramètre :` },
              { f: String.raw`\gamma(t) = \big((t-2)^2 - 3,\ t\big), \quad t\in\mathbb{R}` },
              { p: String.raw`Une parabole n'est pas une courbe fermée.` },
            ],
            crit: String.raw`Forme $x = (y-2)^2 - 3$ (0,5), parabole avec sommet et axe (0,5), paramétrisation et « non fermée » (0,5).` },
        ],
      },
      {
        t: String.raw`Droite et sphère dans l'espace`,
        from: String.raw`dans l'esprit du chapitre 3, exercices 3, 5 et 6`,
        enonce: [
          { p: String.raw`L'espace est muni d'un repère orthonormé $(O,\vec i,\vec j,\vec k)$.` },
        ],
        q: [
          { q: String.raw`Détermine une paramétrisation de la droite d'intersection des plans d'équations $x + y + z - 3 = 0$ et $x - y + 2z - 1 = 0$.`, pts: 2,
            corr: [
              { p: String.raw`On choisit une coordonnée comme paramètre, par exemple $y = t$, et on résout le système en $x$ et $z$ :` },
              { f: String.raw`\begin{cases} x + z = 3 - t\\ x + 2z = 1 + t\end{cases} \implies z = -2 + 2t, \quad x = 5 - 3t` },
              { f: String.raw`(x,y,z) = (5 - 3t,\ t,\ -2 + 2t), \quad t\in\mathbb{R}` },
              { p: String.raw`Contrôle : $5 - 3t + t - 2 + 2t - 3 = 0$ et $5 - 3t - t - 4 + 4t - 1 = 0$. La droite passe par $(5,0,-2)$ et a pour vecteur directeur $(-3,1,2)$, bien colinéaire à $(1,1,1)\wedge(1,-1,2) = (3,-1,-2)$.` },
              { p: String.raw`Si tu as pris $z = t$, tu obtiens $\left(2 - \frac{3}{2}t,\ 1 + \frac{1}{2}t,\ t\right)$ : c'est la même droite.` },
            ],
            crit: String.raw`Choix d'un paramètre et système posé (0,5), résolution (1), paramétrisation complète avec $t\in\mathbb{R}$ (0,5). Toute paramétrisation correcte est acceptée.` },
          { q: String.raw`Détermine le centre et le rayon de la sphère $S$ d'équation $x^2 + y^2 + z^2 + 4x - 2y - 6z + 5 = 0$.`, pts: 1,
            corr: [
              { f: String.raw`(x+2)^2 - 4 + (y-1)^2 - 1 + (z-3)^2 - 9 + 5 = 0 \iff (x+2)^2 + (y-1)^2 + (z-3)^2 = 9` },
              { p: String.raw`$S$ est la sphère de centre $\Omega(-2,1,3)$ et de rayon $R = 3$.` },
              { warn: String.raw`Le second membre est $R^2$ : le rayon est $3$, pas $9$.` },
            ],
            crit: String.raw`Carrés complétés (0,5), centre et rayon (0,5).` },
          { q: String.raw`Donne une paramétrisation de la sphère $S$, puis de la boule qu'elle délimite. Écris l'inéquation cartésienne de cette boule.`, pts: 1,
            corr: [
              { p: String.raw`On décale les coordonnées sphériques du cours au centre $\Omega$. Pour la sphère, $r = 3$ est fixé :` },
              { f: String.raw`(x,y,z) = (-2 + 3\sin\varphi\cos\theta,\ 1 + 3\sin\varphi\sin\theta,\ 3 + 3\cos\varphi), \quad \theta\in[0,2\pi],\ \varphi\in[0,\pi]` },
              { p: String.raw`Pour la boule $(x+2)^2 + (y-1)^2 + (z-3)^2 \leq 9$, on ajoute le paramètre $r$ :` },
              { f: String.raw`(x,y,z) = (-2 + r\sin\varphi\cos\theta,\ 1 + r\sin\varphi\sin\theta,\ 3 + r\cos\varphi), \quad r\in[0,3],\ \theta\in[0,2\pi],\ \varphi\in[0,\pi]` },
              { warn: String.raw`Convention du cours d'Analyse 3 : $\varphi\in[0,\pi]$ est mesuré depuis l'axe $Oz$ et $\theta\in[0,2\pi]$ tourne autour de $Oz$. Une surface a deux paramètres, un solide en a trois.` },
            ],
            crit: String.raw`Sphère paramétrée avec les bons intervalles (0,5), boule avec $r\in[0,3]$ et inéquation (0,5).` },
        ],
      },
      {
        t: String.raw`Identifier et décrire des surfaces et des solides`,
        from: String.raw`dans l'esprit du chapitre 3, exercice 7, et des exemples du cours`,
        enonce: [
          { p: String.raw`L'espace est muni d'un repère orthonormé $(O,\vec i,\vec j,\vec k)$. On considère la surface $S_1$ et les solides $V$, $B$ et $E$ définis par` },
          { list: [
            String.raw`$S_1 = \{(x,y,z),\ x^2 + z^2 = 4 - y\}$`,
            String.raw`$V = \{(x,y,z),\ x^2 + y^2 \leq (z-1)^2,\ 1 \leq z \leq 3\}$`,
            String.raw`$B = \{(x,y,z),\ x^2 + y^2 + z^2 \leq 9,\ y \geq 0,\ z \leq 0\}$`,
            String.raw`$E = \left\{(x,y,z),\ \frac{x^2}{4} + \frac{y^2}{9} + z^2 \leq 1\right\}$`,
          ] },
          { svg: svgCone, cap: String.raw`Coupe du solide $V$ par le plan $y = 0$.` },
        ],
        q: [
          { q: String.raw`Identifie la surface $S_1$ (nature, axe, sommet) en étudiant ses coupes par les plans $y = k$, puis donnes-en une paramétrisation.`, pts: 1.5,
            corr: [
              { p: String.raw`La variable $y$ joue un rôle à part : l'axe de révolution est $Oy$. La coupe par le plan $y = k$ est $x^2 + z^2 = 4 - k$ : vide si $k \gt 4$, réduite au point $(0,4,0)$ si $k = 4$, et un cercle de rayon $\sqrt{4 - k}$ si $k \lt 4$. Le rayon varie comme une racine : $S_1$ est la surface d'un paraboloïde d'axe $Oy$, de sommet $(0,4,0)$, ouvert vers les $y$ négatifs.` },
              { p: String.raw`On utilise des coordonnées cylindriques d'axe $Oy$ : $x = r\cos\theta$, $z = r\sin\theta$, et l'équation donne $y = 4 - r^2$.` },
              { f: String.raw`(x,y,z) = (r\cos\theta,\ 4 - r^2,\ r\sin\theta), \quad r \geq 0,\ \theta\in[0,2\pi]` },
              { warn: String.raw`Ce n'est pas un cône : pour un cône, le rayon de la coupe serait proportionnel à $|4 - k|$, pas à sa racine.` },
            ],
            crit: String.raw`Coupes circulaires de rayon $\sqrt{4-k}$ (0,5), paraboloïde d'axe $Oy$ et sommet $(0,4,0)$ (0,5), paramétrisation à deux paramètres (0,5).` },
          { q: String.raw`Quelle est la coupe du solide $V$ par le plan $z = k$, pour $1 \leq k \leq 3$ ? Identifie $V$, puis décris-le en coordonnées cylindriques.`, pts: 2,
            corr: [
              { p: String.raw`La coupe par $z = k$ est $x^2 + y^2 \leq (k-1)^2$ : le disque de centre $(0,0,k)$ et de rayon $k - 1$. Le rayon est proportionnel à la distance au point $(0,0,1)$ : $V$ est un cône plein d'axe $Oz$, de sommet $(0,0,1)$, de hauteur $2$ et de base circulaire de rayon $2$ située dans le plan $z = 3$. La figure montre son profil, bordé par les droites $z = 1 + x$ et $z = 1 - x$.` },
              { p: String.raw`En coordonnées cylindriques $x = r\cos\theta$, $y = r\sin\theta$, $z = z$, la condition $x^2 + y^2 \leq (z-1)^2$ devient $r^2 \leq (z-1)^2$, soit $r \leq z - 1$ puisque $z \geq 1$.` },
              { f: String.raw`V : \quad 0 \leq r \leq z - 1, \quad \theta\in[0,2\pi], \quad z\in[1,3]` },
              { warn: String.raw`La borne de $r$ dépend de $z$ : écrire $r\in[0,2]$ avec $z\in[1,3]$ décrirait un cylindre, pas un cône.` },
            ],
            crit: String.raw`Disque de rayon $k - 1$ (0,5), cône de sommet $(0,0,1)$ (0,5), description cylindrique avec $r \leq z - 1$ et les intervalles (1).` },
          { q: String.raw`Décris le solide $B$ en coordonnées sphériques.`, pts: 1.5,
            corr: [
              { p: String.raw`$B$ est une portion de la boule de centre $O$ et de rayon $3$ : $r\in[0,3]$. Avec $x = r\sin\varphi\cos\theta$, $y = r\sin\varphi\sin\theta$, $z = r\cos\varphi$ :` },
              { list: [
                String.raw`$y \geq 0$ : comme $r\sin\varphi \geq 0$, il faut $\sin\theta \geq 0$, donc $\theta\in[0,\pi]$.`,
                String.raw`$z \leq 0$ : il faut $\cos\varphi \leq 0$, donc $\varphi\in\left[\frac{\pi}{2},\pi\right]$.`,
              ] },
              { f: String.raw`B : \quad r\in[0,3], \quad \theta\in[0,\pi], \quad \varphi\in\left[\tfrac{\pi}{2},\pi\right]` },
              { p: String.raw`$B$ est un quart de boule : la moitié inférieure, coupée en deux par le plan $y = 0$.` },
              { warn: String.raw`Ne confonds pas les rôles : la condition sur $z$ se lit sur $\varphi$, la condition sur $x$ ou $y$ se lit sur $\theta$.` },
            ],
            crit: String.raw`$r\in[0,3]$ (0,5), $\theta\in[0,\pi]$ (0,5), $\varphi\in[\frac{\pi}{2},\pi]$ (0,5).` },
          { q: String.raw`Identifie le solide $E$ et donnes-en une paramétrisation.`, pts: 1,
            corr: [
              { p: String.raw`$E$ est un ellipsoïde plein de centre $O$, de demi-axes $2$ (selon $Ox$), $3$ (selon $Oy$) et $1$ (selon $Oz$). On pose $X = \frac{x}{2}$, $Y = \frac{y}{3}$, $Z = z$ : l'inéquation devient $X^2 + Y^2 + Z^2 \leq 1$, la boule de rayon $1$, que l'on paramètre en sphériques.` },
              { f: String.raw`(x,y,z) = (2r\sin\varphi\cos\theta,\ 3r\sin\varphi\sin\theta,\ r\cos\varphi), \quad r\in[0,1],\ \theta\in[0,2\pi],\ \varphi\in[0,\pi]` },
            ],
            crit: String.raw`Ellipsoïde et demi-axes $2$, $3$, $1$ (0,5), paramétrisation avec $r\in[0,1]$ (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1', page: 9, lvl: 1,
          why: String.raw`Tu sais paramétrer un contour fermé segment par segment en respectant le sens de parcours.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3', page: 9, lvl: 2,
          why: String.raw`Tu sais paramétrer la droite d'intersection de deux plans en résolvant un petit système.` },
        { ref: String.raw`Exercice 4`, find: 'Exercice 4', page: 9, lvl: 2,
          why: String.raw`Tu sais compléter les carrés, reconnaître une conique et en déduire une paramétrisation.` },
        { ref: String.raw`Exercice 6`, find: 'Exercice 6', page: 9, lvl: 1,
          why: String.raw`Tu retrouves centre et rayon d'une sphère et tu la paramètres en sphériques avec la convention du cours.` },
        { ref: String.raw`Exercice 7`, find: 'Exercice 7', page: 10, lvl: 2,
          why: String.raw`Tu reconnais paraboloïdes, cônes et boules quel que soit l'axe ou le centre, et tu les paramètres : c'est le point de départ de toute intégrale triple.` },
      ],
    },
  },
};

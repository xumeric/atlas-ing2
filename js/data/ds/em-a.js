// DS blancs d'électromagnétisme : TD0 (outils mathématiques), TD1 (charges), TD2 et TD2 bis (symétries, Coulomb, Gauss).

// ---------- utilitaires SVG ----------
const C = 'currentColor', ACC = 'var(--acc)', SUN = 'var(--sun)';
const DASH = 'stroke-dasharray="5 4"';
const n1 = (v) => Math.round(v * 10) / 10;
const st = (c = C, extra = '') => `stroke="${c}" fill="none" stroke-width="1.6"${extra ? ' ' + extra : ''}`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ln = (x1, y1, x2, y2, c = C, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" ${st(c, extra)}/>`;
const arrow = (x1, y1, x2, y2, c = C) => {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 10, w = 0.4;
  const p = (ang) => `${n1(x2 - s * Math.cos(ang))},${n1(y2 - s * Math.sin(ang))}`;
  return ln(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c)
    + `<polygon points="${n1(x2)},${n1(y2)} ${p(a - w)} ${p(a + w)}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
};
const circ = (cx, cy, r, c = C, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" ${st(c, extra)}/>`;
const ell = (cx, cy, rx, ry, c = C, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${st(c, extra)}/>`;
const path = (d, c = C, extra = '') => `<path d="${d}" ${st(c, extra)}/>`;
const area = (d, c = ACC, extra = '') => `<path d="${d}" fill="${c}" fill-opacity="0.18" stroke="none"${extra ? ' ' + extra : ''}/>`;
const dot = (cx, cy, c = C) => `<circle cx="${cx}" cy="${cy}" r="3.4" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const tx = (x, y, s, anchor = 'start', c = C) => `<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const vec = (s) => `<tspan font-style="italic" font-weight="bold">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;

// ---------- figures ----------
// TD0 : secteur de cylindre (vue de dessus) et calotte sphérique (coupe)
const FIG_GEO = svg(560, 245,
  area('M70 180 L190 180 A120 120 0 0 0 130 76.1 Z')
  + path('M70 180 L190 180 A120 120 0 0 0 130 76.1 Z', ACC)
  + arrow(70, 180, 240, 180) + arrow(70, 180, 70, 30)
  + path('M100 180 A30 30 0 0 0 85 154')
  + tx(106, 164, 'π/3') + tx(246, 184, it('x')) + tx(70, 22, it('y'), 'middle') + tx(60, 196, it('O'), 'end')
  + tx(135, 198, it('R'), 'middle')
  + tx(150, 232, 'Secteur vu de dessus (hauteur ' + it('h') + ' selon ' + it('z') + ')', 'middle')
  + circ(420, 120, 85, C, DASH)
  + area('M420 120 L346.4 77.5 A85 85 0 0 1 493.6 77.5 Z')
  + path('M346.4 77.5 A85 85 0 0 1 493.6 77.5', ACC)
  + ln(420, 120, 346.4, 77.5) + ln(420, 120, 493.6, 77.5)
  + arrow(420, 215, 420, 14)
  + path('M420 88 A32 32 0 0 1 447.7 104')
  + tx(428, 80, 'π/3') + tx(430, 20, it('z')) + tx(410, 138, it('O'), 'end') + tx(466, 112, it('R'))
  + tx(500, 62, 'calotte', 'start', ACC)
  + tx(420, 232, 'Sphère vue en coupe', 'middle'));

// TD0 : cylindre fermé pour le calcul de flux
const FIG_CYL = svg(470, 250,
  ell(190, 60, 80, 20)
  + path('M110 190 A80 20 0 0 0 270 190') + path('M110 190 A80 20 0 0 1 270 190', C, DASH)
  + ln(110, 60, 110, 190) + ln(270, 60, 270, 190)
  + ln(190, 190, 190, 60, C, DASH) + arrow(190, 60, 190, 12)
  + ln(190, 60, 270, 60) + dot(190, 190)
  + tx(200, 20, it('z')) + tx(228, 54, it('a'), 'middle') + tx(180, 186, it('O'), 'end')
  + tx(284, 64, 'base du haut, ' + it('z') + ' = ' + it('h'))
  + tx(284, 130, 'surface latérale, ' + it('r') + ' = ' + it('a'))
  + tx(284, 196, 'base du bas, ' + it('z') + ' = 0'));

// TD1 : tige et demi-cercle
const FIG_FILS = svg(560, 215,
  arrow(30, 120, 255, 120)
  + `<rect x="60" y="116" width="150" height="8" fill="${ACC}" fill-opacity="0.4" stroke="${ACC}" stroke-width="1.6"/>`
  + ln(60, 110, 60, 132) + ln(210, 110, 210, 132)
  + tx(60, 150, it('O'), 'middle') + tx(210, 150, it('L'), 'middle') + tx(262, 124, it('x'))
  + tx(135, 100, 'λ(' + it('x') + ') = λ' + sub('0') + ' ' + it('x') + ' / ' + it('L'), 'middle')
  + tx(135, 196, 'Fil 1 : tige rectiligne', 'middle')
  + arrow(400, 105, 515, 105) + arrow(400, 190, 400, 14)
  + path('M400 175 A70 70 0 0 0 400 35', ACC)
  + ln(400, 105, 457.3, 64.8) + path('M426 105 A26 26 0 0 0 421.3 90.1')
  + dot(457.3, 64.8, ACC)
  + tx(434, 99, 'θ') + tx(466, 60, it('P')) + tx(420, 78, it('a')) + tx(522, 109, it('x')) + tx(410, 20, it('y')) + tx(392, 121, it('O'), 'end')
  + tx(390, 180, 'θ = −π/2', 'end') + tx(390, 40, 'θ = +π/2', 'end')
  + tx(318, 196, 'Fil 2 : demi-cercle', 'middle'));

// TD1 : couronne plane
const FIG_COURONNE = svg(420, 235,
  area('M110 115 a90 90 0 1 0 180 0 a90 90 0 1 0 -180 0 M155 115 a45 45 0 1 0 90 0 a45 45 0 1 0 -90 0', ACC, 'fill-rule="evenodd"')
  + circ(200, 115, 90, ACC) + circ(200, 115, 45, ACC)
  + arrow(200, 115, 330, 115) + arrow(200, 115, 200, 8)
  + ln(200, 115, 168.2, 146.8) + ln(200, 115, 122.1, 70)
  + dot(200, 115)
  + tx(336, 119, it('x')) + tx(210, 16, it('y')) + tx(206, 132, it('O'))
  + tx(176, 126, it('a'), 'middle') + tx(150, 78, '2' + it('a'), 'middle')
  + tx(262, 170, 'σ', 'middle', ACC) + tx(208, 104, 'vide')
  + tx(350, 200, 'plan ' + it('xOy'), 'middle'));

// TD1 : deux charges ponctuelles (avec ou sans les champs en M)
const figCharges = (champs) => svg(460, 245,
  arrow(40, 180, 425, 180) + arrow(230, 225, 230, 12)
  + ln(120, 180, 230, 70, C, DASH) + ln(340, 180, 230, 70, C, DASH)
  + dot(120, 180, ACC) + dot(340, 180, SUN) + dot(230, 70) + dot(230, 180)
  + tx(120, 202, it('A') + ' (−' + it('a') + ', 0)', 'middle') + tx(340, 202, it('B') + ' (' + it('a') + ', 0)', 'middle')
  + tx(120, 166, '+' + it('q'), 'middle', ACC) + tx(340, 166, '−' + it('q'), 'middle', SUN)
  + tx(220, 196, it('O'), 'end') + tx(432, 184, it('x')) + tx(240, 20, it('y'))
  + (champs
    ? arrow(230, 70, 265.4, 34.6, ACC) + arrow(230, 70, 265.4, 105.4, SUN) + arrow(230, 70, 300.7, 70)
      + tx(270, 30, vec('E') + sub('A'), 'start', ACC) + tx(238, 120, vec('E') + sub('B'), 'start', SUN)
      + tx(308, 74, vec('E') + '(' + it('M') + ')') + tx(220, 62, it('M'), 'end')
    : tx(220, 66, it('M') + ' (0, ' + it('a') + ')', 'end')));

// TD2 : anneau chargé, point M sur l'axe
const FIG_ANNEAU = svg(470, 265,
  path('M90 190 A110 30 0 0 0 310 190', ACC) + path('M90 190 A110 30 0 0 1 310 190', ACC, DASH)
  + ln(200, 245, 200, 190) + ln(200, 190, 200, 70, C, DASH) + arrow(200, 70, 200, 12)
  + ln(200, 190, 310, 190) + ln(310, 190, 200, 70, C, DASH)
  + arrow(200, 70, 169.6, 36.8, SUN)
  + path('M200 102 A32 32 0 0 0 221.6 93.6')
  + dot(200, 70) + dot(310, 190, ACC) + dot(200, 190)
  + tx(190, 76, it('M'), 'end') + tx(190, 206, it('O'), 'end') + tx(210, 20, it('z'))
  + tx(320, 186, it('P') + ' (charge ' + it('dq') + ')') + tx(255, 206, it('R'), 'middle')
  + tx(206, 122, 'α') + tx(190, 136, it('z'), 'end')
  + tx(160, 30, it('d') + vec('E'), 'end', SUN)
  + tx(100, 232, 'anneau, densité λ', 'middle', ACC));

// TD2 : cylindres coaxiaux vus en coupe
const FIG_COAX = svg(480, 240,
  `<circle cx="150" cy="120" r="45" fill="${ACC}" fill-opacity="0.18" stroke="${ACC}" stroke-width="1.6"/>`
  + circ(150, 120, 90, SUN)
  + ln(150, 120, 195, 120) + ln(150, 120, 86.4, 56.4)
  + dot(150, 120)
  + tx(140, 136, it('O'), 'end') + tx(174, 114, it('R'), 'middle') + tx(104, 92, '2' + it('R'), 'end')
  + tx(150, 150, 'ρ(' + it('r') + ')', 'middle', ACC) + tx(232, 62, 'σ', 'start', SUN)
  + tx(150, 190, 'vide', 'middle')
  + tx(270, 100, 'Cylindre plein de rayon ' + it('R') + ' :')
  + tx(270, 118, 'charge en volume, ρ(' + it('r') + ') = ρ' + sub('0') + ' ' + it('r') + ' / ' + it('R'))
  + tx(270, 150, 'Cylindre creux de rayon 2' + it('R') + ' :')
  + tx(270, 168, 'charge en surface, σ uniforme')
  + tx(270, 200, 'Axe ' + it('Oz') + ' perpendiculaire à la figure'));

// TD2 : allure de E(r) pour la boule de densité A r
const FIG_ER = (() => {
  let d = 'M170 50';
  for (let s = 1.1; s <= 2.85; s += 0.1) d += ` L${n1(50 + 120 * s)} ${n1(190 - 140 / (s * s))}`;
  return svg(440, 235,
    arrow(50, 190, 415, 190) + arrow(50, 190, 50, 14)
    + path('M50 190 Q110 190 170 50', ACC) + path(d, ACC)
    + ln(170, 50, 170, 190, C, DASH) + ln(50, 50, 170, 50, C, DASH)
    + tx(420, 208, it('r'), 'middle') + tx(60, 22, it('E') + '(' + it('r') + ')') + tx(170, 208, it('R'), 'middle') + tx(46, 208, '0', 'end')
    + tx(180, 46, it('Q') + ' / (4πε' + sub('0') + ' ' + it('R') + '²)')
    + tx(104, 120, 'en ' + it('r') + '²', 'middle', ACC) + tx(300, 122, 'en 1 / ' + it('r') + '²', 'middle', ACC));
})();

export default {
  // =====================================================================================
  'em-td0': {
    chapter: 'em-0',
    td: 'TD0',
    title: String.raw`Outils mathématiques : coordonnées, gradient, flux et circulation`,
    intro: String.raw`Ce DS vérifie que tu sais écrire les éléments d'intégration dans les trois systèmes de coordonnées, puis calculer un gradient, un flux et une circulation. Ce sont les outils de tout le semestre : chaque résultat doit sortir d'un calcul posé.`,
    calc: false,
    exos: [
      {
        t: String.raw`Éléments d'intégration, surfaces et volumes`,
        from: String.raw`dans l'esprit du TD0, exercice 1`,
        enonce: [
          { p: String.raw`On utilise les coordonnées cylindriques $(r, \theta, z)$ et sphériques $(r, \theta, \varphi)$ du cours. Les surfaces et les volumes demandés doivent être obtenus par un calcul d'intégrale, pas par une formule apprise.` },
          { svg: FIG_GEO, cap: String.raw`À gauche, le secteur de cylindre de la question 2. À droite, la calotte et la portion de boule de la question 4.` },
        ],
        q: [
          {
            q: String.raw`En coordonnées cylindriques, donne le vecteur position $\overrightarrow{OM}$, le déplacement élémentaire $d\vec l$, les trois éléments de surface vectoriels et le volume élémentaire $d\tau$. Précise l'unité de chacun et le domaine de variation de $r$, $\theta$ et $z$.`,
            pts: 1,
            corr: [
              { f: String.raw`\overrightarrow{OM} = r\,\vec u_r + z\,\vec u_z \qquad d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + dz\,\vec u_z`, n: String.raw`Deux longueurs, en mètres.` },
              { f: String.raw`d\vec S_1 = r\,dr\,d\theta\,\vec u_z \qquad d\vec S_2 = dr\,dz\,\vec u_\theta \qquad d\vec S_3 = r\,d\theta\,dz\,\vec u_r \qquad d\tau = r\,dr\,d\theta\,dz`, n: String.raw`Surfaces en $\mathrm{m^2}$, volume en $\mathrm{m^3}$.` },
              { p: String.raw`Domaines : $r \ge 0$, $\theta \in [0, 2\pi]$, $z$ réel quelconque. Chaque élément de surface est le produit de deux des trois longueurs de $d\vec l$, porté par le troisième vecteur de la base.` },
              { warn: String.raw`L'angle $\theta$ est sans dimension. La longueur parcourue quand $\theta$ varie est $r\,d\theta$, pas $d\theta$ : sans ce facteur $r$, tes surfaces ne sont plus homogènes.` },
            ],
            crit: String.raw`$\overrightarrow{OM}$ et $d\vec l$ justes (0,5) ; les trois $d\vec S$, $d\tau$, les unités et les domaines (0,5).`,
          },
          {
            q: String.raw`Un secteur de cylindre plein est défini par $0 \le r \le R$, $0 \le \theta \le \dfrac{\pi}{3}$ et $0 \le z \le h$. Calcule par intégration son volume $V$, puis l'aire $S_c$ de sa face courbe (celle située en $r = R$).`,
            pts: 2,
            corr: [
              { p: String.raw`Volume : on intègre $d\tau = r\,dr\,d\theta\,dz$ sur les trois variables. Les bornes sont indépendantes, donc l'intégrale triple est un produit de trois intégrales simples.` },
              { f: String.raw`V = \int_0^R r\,dr \int_0^{\pi/3} d\theta \int_0^h dz = \frac{R^2}{2}\times\frac{\pi}{3}\times h = \frac{\pi R^2 h}{6}` },
              { p: String.raw`Vérification : l'angle $\dfrac{\pi}{3}$ est un sixième du tour complet, et on trouve bien un sixième du volume $\pi R^2 h$ du cylindre entier.` },
              { p: String.raw`Face courbe : $r$ est fixé à $R$, les variables sont $\theta$ et $z$. L'élément de surface est $dS = R\,d\theta\,dz$.` },
              { f: String.raw`S_c = \int_0^{\pi/3}\!\!\int_0^h R\,d\theta\,dz = R\times\frac{\pi}{3}\times h = \frac{\pi R h}{3}` },
              { warn: String.raw`Sur la face courbe, $r$ n'est plus une variable : on n'intègre pas sur $r$. L'erreur classique est d'écrire $r\,dr\,d\theta$ (élément d'une base) à la place de $R\,d\theta\,dz$.` },
            ],
            crit: String.raw`Intégrale triple posée avec le bon $d\tau$ et les bonnes bornes (0,5) ; $V = \frac{\pi R^2 h}{6}$ (0,5) ; $dS = R\,d\theta\,dz$ (0,5) ; $S_c = \frac{\pi R h}{3}$ (0,5).`,
          },
          {
            q: String.raw`En coordonnées sphériques, donne $\overrightarrow{OM}$, $d\vec l$, l'élément de surface d'une sphère de rayon $R$ et le volume élémentaire $d\tau$. Précise le domaine de variation de $r$, $\theta$ et $\varphi$.`,
            pts: 1,
            corr: [
              { f: String.raw`\overrightarrow{OM} = r\,\vec u_r \qquad d\vec l = dr\,\vec u_r + r\,d\theta\,\vec u_\theta + r\sin\theta\,d\varphi\,\vec u_\varphi` },
              { f: String.raw`d\vec S = R^2\sin\theta\,d\theta\,d\varphi\,\vec u_r \qquad d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi`, n: String.raw`Sur la sphère, $r = R$ est fixé : on se déplace de $R\,d\theta$ et de $R\sin\theta\,d\varphi$.` },
              { p: String.raw`Domaines : $r \ge 0$, $\theta \in [0, \pi]$ (angle mesuré depuis l'axe $Oz$), $\varphi \in [0, 2\pi]$ (angle autour de $Oz$).` },
              { warn: String.raw`Le $\theta$ sphérique ne va que de $0$ à $\pi$. Si tu l'intègres de $0$ à $2\pi$, la surface de la sphère sort nulle.` },
            ],
            crit: String.raw`$\overrightarrow{OM}$ et $d\vec l$ (0,5) ; $d\vec S$, $d\tau$ et les trois domaines (0,5).`,
          },
          {
            q: String.raw`Sur la sphère de centre $O$ et de rayon $R$, on considère la calotte définie par $0 \le \theta \le \dfrac{\pi}{3}$. Calcule par intégration l'aire $S$ de cette calotte, puis le volume $V'$ de la portion de boule définie par $0 \le r \le R$ et $0 \le \theta \le \dfrac{\pi}{3}$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Aire de la calotte : on intègre $dS = R^2\sin\theta\,d\theta\,d\varphi$ avec $\theta$ de $0$ à $\dfrac{\pi}{3}$ et $\varphi$ de $0$ à $2\pi$.` },
              { f: String.raw`S = R^2\int_0^{\pi/3}\sin\theta\,d\theta\int_0^{2\pi}d\varphi = R^2\,\big[-\cos\theta\big]_0^{\pi/3}\times 2\pi = R^2\left(1 - \frac12\right)2\pi = \pi R^2` },
              { p: String.raw`Volume : même domaine angulaire, avec en plus $r$ de $0$ à $R$.` },
              { f: String.raw`V' = \int_0^R r^2\,dr\int_0^{\pi/3}\sin\theta\,d\theta\int_0^{2\pi}d\varphi = \frac{R^3}{3}\times\frac12\times 2\pi = \frac{\pi R^3}{3}` },
              { p: String.raw`Vérification : la calotte représente un quart de la sphère ($4\pi R^2$) et la portion un quart de la boule ($\frac43\pi R^3$). Le rapport est le même car les deux calculs partagent la même intégrale angulaire.` },
            ],
            crit: String.raw`Intégrale de surface posée avec $\sin\theta$ et les bonnes bornes (0,5) ; $S = \pi R^2$ (0,5) ; $V' = \frac{\pi R^3}{3}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Gradients et unités`,
        from: String.raw`dans l'esprit du TD0, exercice 2`,
        enonce: [
          { p: String.raw`Dans tout l'exercice, $V$ est un potentiel électrique exprimé en volts et on cherche le champ $\vec E = -\overrightarrow{\mathrm{grad}}\,V$. Les lettres $a$, $b$, $V_0$ et $E_0$ désignent des constantes positives.` },
        ],
        q: [
          {
            q: String.raw`Écris l'expression de l'opérateur gradient appliqué à une fonction $f$ en coordonnées cylindriques, puis en coordonnées sphériques. Quelle est l'unité de cet opérateur ?`,
            pts: 1,
            corr: [
              { f: String.raw`\overrightarrow{\mathrm{grad}}\,f = \frac{\partial f}{\partial r}\,\vec u_r + \frac{1}{r}\frac{\partial f}{\partial \theta}\,\vec u_\theta + \frac{\partial f}{\partial z}\,\vec u_z`, n: String.raw`Cylindriques.` },
              { f: String.raw`\overrightarrow{\mathrm{grad}}\,f = \frac{\partial f}{\partial r}\,\vec u_r + \frac{1}{r}\frac{\partial f}{\partial \theta}\,\vec u_\theta + \frac{1}{r\sin\theta}\frac{\partial f}{\partial \varphi}\,\vec u_\varphi`, n: String.raw`Sphériques.` },
              { p: String.raw`Chaque composante est une dérivée divisée par la longueur du déplacement correspondant dans $d\vec l$ ($dr$, $r\,d\theta$, $r\sin\theta\,d\varphi$). L'opérateur gradient est donc en $\mathrm{m^{-1}}$ : le gradient de $f$ a l'unité de $f$ divisée par des mètres.` },
            ],
            crit: String.raw`Gradient cylindrique (0,5) ; gradient sphérique et unité $\mathrm{m^{-1}}$ (0,5).`,
          },
          {
            q: String.raw`En coordonnées cartésiennes, pour $z \gt 0$, on donne $V(x, y, z) = V_0\left[\dfrac{x^2\,y}{a^3} + \ln\left(\dfrac{z}{a}\right)\right]$. Détermine $\vec E$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`On dérive par rapport à chaque variable en gardant les deux autres constantes.` },
              { f: String.raw`\frac{\partial V}{\partial x} = \frac{2V_0\,x\,y}{a^3} \qquad \frac{\partial V}{\partial y} = \frac{V_0\,x^2}{a^3} \qquad \frac{\partial V}{\partial z} = \frac{V_0}{z}` },
              { f: String.raw`\vec E = -V_0\left[\frac{2\,x\,y}{a^3}\,\vec u_x + \frac{x^2}{a^3}\,\vec u_y + \frac{1}{z}\,\vec u_z\right]` },
              { warn: String.raw`La dérivée de $\ln\left(\frac{z}{a}\right)$ par rapport à $z$ est $\frac{1}{z}$ : la constante $a$ disparaît. Et n'oublie pas le signe moins de $\vec E = -\overrightarrow{\mathrm{grad}}\,V$.` },
            ],
            crit: String.raw`0,5 par composante juste, signe moins compris.`,
          },
          {
            q: String.raw`En coordonnées cylindriques, on donne $V(r, \theta, z) = V_0\left[\dfrac{r^2}{a^2}\cos(2\theta) + \dfrac{z}{a}\right]$. Détermine $\vec E$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial V}{\partial r} = \frac{2V_0\,r}{a^2}\cos(2\theta) \qquad \frac{1}{r}\frac{\partial V}{\partial \theta} = \frac{1}{r}\times\left(-\frac{2V_0\,r^2}{a^2}\sin(2\theta)\right) = -\frac{2V_0\,r}{a^2}\sin(2\theta) \qquad \frac{\partial V}{\partial z} = \frac{V_0}{a}` },
              { f: String.raw`\vec E = \frac{2V_0\,r}{a^2}\Big[-\cos(2\theta)\,\vec u_r + \sin(2\theta)\,\vec u_\theta\Big] - \frac{V_0}{a}\,\vec u_z` },
              { warn: String.raw`La composante selon $\vec u_\theta$ porte le facteur $\frac{1}{r}$. Sans lui, tu trouves un terme en $r^2$ qui n'a pas la même unité que les deux autres composantes.` },
            ],
            crit: String.raw`0,5 par composante juste. La composante selon $\vec u_\theta$ sans le facteur $\frac{1}{r}$ ne rapporte rien.`,
          },
          {
            q: String.raw`En coordonnées sphériques, on donne $V(r, \theta, \varphi) = E_0\,\dfrac{r^2}{b}\,\sin\theta\,\cos\varphi$. Détermine $\vec E$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial V}{\partial r} = \frac{2E_0\,r}{b}\sin\theta\cos\varphi \qquad \frac{1}{r}\frac{\partial V}{\partial \theta} = \frac{E_0\,r}{b}\cos\theta\cos\varphi \qquad \frac{1}{r\sin\theta}\frac{\partial V}{\partial \varphi} = -\frac{E_0\,r}{b}\sin\varphi` },
              { f: String.raw`\vec E = \frac{E_0\,r}{b}\Big[-2\sin\theta\cos\varphi\,\vec u_r - \cos\theta\cos\varphi\,\vec u_\theta + \sin\varphi\,\vec u_\varphi\Big]` },
              { p: String.raw`Dans la troisième composante, le $\sin\theta$ de $V$ se simplifie avec le $\frac{1}{\sin\theta}$ du gradient. Les trois composantes sont bien en $\frac{E_0\,r}{b}$ : même unité partout.` },
            ],
            crit: String.raw`0,5 par composante juste, signe compris.`,
          },
          {
            q: String.raw`Sachant que $V$ est en volts et que $E_0$ est homogène à un champ électrique, donne l'unité de $\vec E$, puis celles des constantes $V_0$, $a$, $E_0$ et $b$.`,
            pts: 1,
            corr: [
              { p: String.raw`$\vec E$ est un gradient de potentiel : des volts divisés par des mètres, soit $\mathrm{V\cdot m^{-1}}$.` },
              { list: [
                String.raw`$a$ : l'argument d'un logarithme est sans dimension, donc $\frac{z}{a}$ est sans dimension et $a$ est en mètres. On vérifie que $\frac{x^2 y}{a^3}$ et $\frac{r^2}{a^2}$ sont alors sans dimension aussi.`,
                String.raw`$V_0$ : il multiplie un crochet sans dimension, donc $V_0$ est en volts.`,
                String.raw`$E_0$ : champ électrique, en $\mathrm{V\cdot m^{-1}}$.`,
                String.raw`$b$ : $E_0\frac{r^2}{b}$ doit être en volts, soit $\mathrm{V\cdot m^{-1}}\times\mathrm{m^2}$ divisé par l'unité de $b$. Donc $b$ est en mètres.`,
              ] },
            ],
            crit: String.raw`Unité de $\vec E$ (0,5) ; les quatre constantes avec une justification (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Flux à travers un cylindre et une sphère`,
        from: String.raw`dans l'esprit du TD0, exercice 3, partie A`,
        enonce: [
          { p: String.raw`Partie A. Un cylindre fermé d'axe $Oz$ et de rayon $a$ s'étend de $z = 0$ à $z = h$ (figure). On considère le champ de vecteurs, écrit en coordonnées cylindriques :` },
          { f: String.raw`\vec A = A_0\,\frac{r}{a}\left[\vec u_r + \frac{z}{h}\,\vec u_z\right]` },
          { svg: FIG_CYL, cap: String.raw`Le cylindre fermé de la partie A et ses trois faces.` },
          { p: String.raw`Partie B. Une sphère de centre $O$ et de rayon $R$ est plongée dans le champ, écrit en coordonnées sphériques, $\vec G = G_0\cos^2\theta\;\vec u_r$.` },
          { p: String.raw`$A_0$ et $G_0$ sont des constantes.` },
        ],
        q: [
          {
            q: String.raw`Partie A. Écris l'élément de surface vectoriel $d\vec S$, orienté vers l'extérieur, pour chacune des trois faces du cylindre.`,
            pts: 0.5,
            corr: [
              { list: [
                String.raw`Surface latérale ($r = a$) : $d\vec S = a\,d\theta\,dz\,\vec u_r$.`,
                String.raw`Base du haut ($z = h$) : $d\vec S = r\,dr\,d\theta\,\vec u_z$.`,
                String.raw`Base du bas ($z = 0$) : $d\vec S = -r\,dr\,d\theta\,\vec u_z$, car la normale sortante pointe vers le bas.`,
              ] },
            ],
            crit: String.raw`Les trois éléments avec la bonne normale sortante (0,5). Le signe moins de la base du bas est exigé.`,
          },
          {
            q: String.raw`Calcule le flux $\Phi_{\text{lat}}$ de $\vec A$ à travers la surface latérale.`,
            pts: 1,
            corr: [
              { p: String.raw`Sur la surface latérale, $r = a$, donc $\vec A = A_0\left[\vec u_r + \frac{z}{h}\vec u_z\right]$. Dans le produit scalaire avec $d\vec S = a\,d\theta\,dz\,\vec u_r$, seule la composante selon $\vec u_r$ compte.` },
              { f: String.raw`\Phi_{\text{lat}} = \int_0^{2\pi}\!\!\int_0^h A_0\,a\,d\theta\,dz = 2\pi A_0\,a\,h` },
              { p: String.raw`La composante radiale vaut $A_0$ partout sur cette face : le flux est simplement $A_0$ multiplié par l'aire latérale $2\pi a h$.` },
            ],
            crit: String.raw`Produit scalaire correct avec $r = a$ (0,5) ; $\Phi_{\text{lat}} = 2\pi A_0 a h$ (0,5).`,
          },
          {
            q: String.raw`Calcule le flux de $\vec A$ à travers chacune des deux bases, puis le flux total $\Phi$ sortant du cylindre.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Base du haut : $z = h$, donc la composante selon $\vec u_z$ vaut $A_0\frac{r}{a}$. Elle dépend de $r$ : elle reste dans l'intégrale.` },
              { f: String.raw`\Phi_{\text{haut}} = \int_0^{2\pi}\!\!\int_0^a A_0\,\frac{r}{a}\;r\,dr\,d\theta = \frac{A_0}{a}\times\frac{a^3}{3}\times 2\pi = \frac{2\pi A_0\,a^2}{3}` },
              { p: String.raw`Base du bas : en $z = 0$, la composante selon $\vec u_z$ est nulle, donc $\Phi_{\text{bas}} = 0$.` },
              { f: String.raw`\Phi = \Phi_{\text{lat}} + \Phi_{\text{haut}} + \Phi_{\text{bas}} = 2\pi A_0\,a\,h + \frac{2\pi A_0\,a^2}{3} = 2\pi A_0\,a\left(h + \frac{a}{3}\right)` },
              { warn: String.raw`Sur la base du haut, le champ n'est pas uniforme : écrire $A_0\times\pi a^2$ est faux. Il faut intégrer $\frac{r}{a}$ avec le facteur $r$ de $dS = r\,dr\,d\theta$.` },
            ],
            crit: String.raw`Flux du haut posé (0,5) et calculé (0,5) ; flux du bas nul et flux total (0,5).`,
          },
          {
            q: String.raw`Partie B. Calcule le flux sortant de $\vec G$ à travers la sphère. Que vaut le flux compté de l'extérieur vers l'intérieur ?`,
            pts: 2,
            corr: [
              { p: String.raw`Sur la sphère, $d\vec S = R^2\sin\theta\,d\theta\,d\varphi\,\vec u_r$ (normale sortante). Le champ est radial, donc $\vec G\cdot d\vec S = G_0\cos^2\theta\,R^2\sin\theta\,d\theta\,d\varphi$.` },
              { f: String.raw`\Phi = G_0 R^2\int_0^{\pi}\cos^2\theta\,\sin\theta\,d\theta\int_0^{2\pi}d\varphi` },
              { p: String.raw`Une primitive de $\cos^2\theta\,\sin\theta$ est $-\frac{\cos^3\theta}{3}$ :` },
              { f: String.raw`\int_0^{\pi}\cos^2\theta\,\sin\theta\,d\theta = \left[-\frac{\cos^3\theta}{3}\right]_0^{\pi} = \frac13 + \frac13 = \frac23 \qquad\Longrightarrow\qquad \Phi = \frac{4\pi G_0 R^2}{3}` },
              { p: String.raw`Le flux compté de l'extérieur vers l'intérieur utilise la normale opposée : il vaut $-\dfrac{4\pi G_0 R^2}{3}$.` },
              { warn: String.raw`$\vec G$ n'a pas la même norme partout sur la sphère : $G_0\times 4\pi R^2$ est faux. On trouve d'ailleurs trois fois moins.` },
            ],
            crit: String.raw`$d\vec S$ et intégrale posée (0,5) ; intégrale sur $\theta$ égale à $\frac23$ (0,5) ; $\Phi = \frac{4\pi G_0 R^2}{3}$ (0,5) ; signe opposé pour le flux entrant (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Circulation sur un cercle`,
        from: String.raw`dans l'esprit du TD0, exercice 3, partie B`,
        enonce: [
          { p: String.raw`Un cercle $\Gamma$ d'axe $Oz$ et de rayon $R$ est tracé dans le plan $z = 0$. Il est parcouru dans le sens trigonométrique ($\theta$ croissant). On travaille en coordonnées cylindriques avec les deux champs :` },
          { f: String.raw`\vec A_1 = A_0\,\frac{r}{R}\cos\theta\;\vec u_r \qquad\qquad \vec A_2 = A_0\cos^2\theta\;\vec u_\theta` },
        ],
        q: [
          {
            q: String.raw`Écris le déplacement élémentaire $d\vec l$ le long du cercle $\Gamma$.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Sur le cercle, $r = R$ et $z = 0$ sont fixés, donc $dr = 0$ et $dz = 0$. Il reste $d\vec l = R\,d\theta\,\vec u_\theta$, avec $\theta$ de $0$ à $2\pi$ pour un tour.` },
            ],
            crit: String.raw`$d\vec l = R\,d\theta\,\vec u_\theta$ (0,5).`,
          },
          {
            q: String.raw`Calcule la circulation $C_1$ de $\vec A_1$ sur le cercle complet.`,
            pts: 0.5,
            corr: [
              { p: String.raw`$\vec A_1$ est porté par $\vec u_r$ et $d\vec l$ par $\vec u_\theta$ : ils sont perpendiculaires en tout point du cercle. Donc $\vec A_1\cdot d\vec l = 0$ et $C_1 = 0$.` },
              { p: String.raw`Aucune intégrale à calculer : un champ radial ne circule pas sur un cercle centré sur l'axe.` },
            ],
            crit: String.raw`$C_1 = 0$ avec l'argument du produit scalaire nul (0,5).`,
          },
          {
            q: String.raw`Calcule la circulation $C_2$ de $\vec A_2$ sur le cercle complet.`,
            pts: 1,
            corr: [
              { f: String.raw`C_2 = \oint_\Gamma \vec A_2\cdot d\vec l = \int_0^{2\pi} A_0\cos^2\theta\;R\,d\theta` },
              { p: String.raw`On linéarise : $\cos^2\theta = \dfrac{1 + \cos(2\theta)}{2}$. Le terme en $\cos(2\theta)$ a une intégrale nulle sur $[0, 2\pi]$.` },
              { f: String.raw`C_2 = A_0 R\left[\frac{\theta}{2} + \frac{\sin(2\theta)}{4}\right]_0^{2\pi} = \pi A_0 R` },
            ],
            crit: String.raw`Intégrale posée avec $d\vec l = R\,d\theta\,\vec u_\theta$ (0,5) ; $C_2 = \pi A_0 R$ (0,5).`,
          },
          {
            q: String.raw`Que vaut la circulation de $\vec A_2$ sur le demi-cercle allant de $\theta = 0$ à $\theta = \pi$ ?`,
            pts: 0.5,
            corr: [
              { f: String.raw`C_2' = A_0 R\left[\frac{\theta}{2} + \frac{\sin(2\theta)}{4}\right]_0^{\pi} = \frac{\pi A_0 R}{2}` },
              { p: String.raw`C'est la moitié de la circulation sur le tour complet, car $\cos^2\theta$ prend les mêmes valeurs sur les deux demi-cercles.` },
            ],
            crit: String.raw`$C_2' = \frac{\pi A_0 R}{2}$ (0,5).`,
          },
          {
            q: String.raw`Le champ $\vec A_2$ peut-il être le gradient d'une fonction scalaire ? Justifie.`,
            pts: 0.5,
            corr: [
              { p: String.raw`Non. La circulation d'un champ de gradient entre deux points ne dépend pas du chemin suivi, donc elle est nulle sur tout contour fermé. Ici $C_2 = \pi A_0 R$ n'est pas nulle : $\vec A_2$ n'est pas un champ de gradient.` },
              { warn: String.raw`L'inverse ne marche pas : $C_1 = 0$ sur ce cercle ne prouve pas que $\vec A_1$ est un gradient. Il faudrait une circulation nulle sur tous les contours fermés.` },
            ],
            crit: String.raw`Réponse non, justifiée par la circulation non nulle sur un contour fermé (0,5).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'em-td0',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1: Systèmes de coordonnées et unités.', page: 1, lvl: 1,
          why: String.raw`Tu sais écrire $\overrightarrow{OM}$, $d\vec l$, $d\vec S$ et $d\tau$ dans les trois systèmes et retrouver par intégration les surfaces et volumes du cylindre et de la sphère.` },
        { ref: String.raw`Exercice 2`, find: 'Exercice 2 : Calculs de gradients et unités.', page: 2, lvl: 1,
          why: String.raw`Tu sais calculer un gradient en cartésien, cylindrique et sphérique, en déduire $\vec E = -\overrightarrow{\mathrm{grad}}\,V$ et trouver l'unité des constantes.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3 : Calculs de flux et de circulation', page: 3, lvl: 2,
          why: String.raw`Tu sais découper une surface fermée, orienter $d\vec S$, calculer un flux, puis une circulation sur un cercle ou un demi-cercle.` },
      ],
    },
  },

  // =====================================================================================
  'em-td1': {
    chapter: 'em-1',
    td: 'TD1',
    title: String.raw`Calculs de charges et champ de charges ponctuelles`,
    intro: String.raw`Ce DS vérifie que tu sais calculer une charge totale pour une densité linéique, surfacique ou volumique, uniforme ou non, dans les trois systèmes de coordonnées. Le dernier exercice teste la loi de Coulomb et la superposition vues en cours.`,
    calc: false,
    exos: [
      {
        t: String.raw`Fils chargés et pavé`,
        from: String.raw`dans l'esprit du TD1, exercices 1 et 2`,
        enonce: [
          { p: String.raw`Les trois objets suivants sont étudiés séparément. $\lambda_0$ et $\rho_0$ sont des constantes positives.` },
          { list: [
            String.raw`Fil 1 : une tige rectiligne posée sur l'axe $Ox$, entre $x = 0$ et $x = L$, de densité linéique $\lambda(x) = \lambda_0\,\dfrac{x}{L}$.`,
            String.raw`Fil 2 : un demi-cercle de centre $O$ et de rayon $a$, dans le plan $xOy$, repéré par l'angle $\theta$ allant de $-\dfrac{\pi}{2}$ à $+\dfrac{\pi}{2}$. Sa densité linéique est $\lambda(\theta) = \lambda_0\cos\theta$.`,
            String.raw`Pavé : il occupe la région $0 \le x \le a$, $0 \le y \le b$, $0 \le z \le c$, avec la densité volumique $\rho(x, y, z) = \rho_0\,\dfrac{x}{a}\,\sin\left(\dfrac{\pi y}{b}\right)$.`,
          ] },
          { svg: FIG_FILS, cap: String.raw`Les deux fils chargés.` },
        ],
        q: [
          {
            q: String.raw`Quelle est l'unité de $\lambda_0$ ? Calcule la charge totale $Q_1$ du fil 1.`,
            pts: 1,
            corr: [
              { p: String.raw`$\frac{x}{L}$ est sans dimension, donc $\lambda_0$ a l'unité d'une densité linéique : $\mathrm{C\cdot m^{-1}}$. Sur la tige, $dq = \lambda\,dl$ avec $dl = dx$.` },
              { f: String.raw`Q_1 = \int_0^L \lambda_0\,\frac{x}{L}\,dx = \frac{\lambda_0}{L}\left[\frac{x^2}{2}\right]_0^L = \frac{\lambda_0 L}{2}` },
              { p: String.raw`C'est la moitié de ce que donnerait une densité uniforme $\lambda_0$ : la densité moyenne de la tige est $\frac{\lambda_0}{2}$.` },
            ],
            crit: String.raw`Unité $\mathrm{C\cdot m^{-1}}$ (0,5) ; $Q_1 = \frac{\lambda_0 L}{2}$ (0,5).`,
          },
          {
            q: String.raw`Écris la longueur élémentaire $dl$ sur le demi-cercle, puis calcule la charge totale $Q_2$ du fil 2.`,
            pts: 1,
            corr: [
              { p: String.raw`Sur le demi-cercle, $r = a$ est fixé : $dl = a\,d\theta$, avec $\theta$ de $-\frac{\pi}{2}$ à $+\frac{\pi}{2}$.` },
              { f: String.raw`Q_2 = \int_{-\pi/2}^{+\pi/2} \lambda_0\cos\theta\;a\,d\theta = \lambda_0\,a\,\big[\sin\theta\big]_{-\pi/2}^{+\pi/2} = 2\lambda_0\,a` },
              { warn: String.raw`La densité n'est pas uniforme : multiplier $\lambda_0$ par la longueur $\pi a$ du demi-cercle est faux. On trouve $2\lambda_0 a$, inférieur à $\pi\lambda_0 a$, ce qui est cohérent puisque $\cos\theta \le 1$.` },
            ],
            crit: String.raw`$dl = a\,d\theta$ avec les bonnes bornes (0,5) ; $Q_2 = 2\lambda_0 a$ (0,5).`,
          },
          {
            q: String.raw`Quelle est l'unité de $\rho_0$ ? Calcule la charge totale $Q_3$ du pavé.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$\frac{x}{a}$ et le sinus sont sans dimension, donc $\rho_0$ est en $\mathrm{C\cdot m^{-3}}$. En cartésiennes, $d\tau = dx\,dy\,dz$ et les bornes sont indépendantes : l'intégrale triple est un produit.` },
              { f: String.raw`Q_3 = \rho_0\int_0^a \frac{x}{a}\,dx\int_0^b \sin\left(\frac{\pi y}{b}\right)dy\int_0^c dz` },
              { f: String.raw`\int_0^a \frac{x}{a}\,dx = \frac{a}{2} \qquad \int_0^b \sin\left(\frac{\pi y}{b}\right)dy = \left[-\frac{b}{\pi}\cos\left(\frac{\pi y}{b}\right)\right]_0^b = \frac{2b}{\pi} \qquad \int_0^c dz = c` },
              { f: String.raw`Q_3 = \rho_0\times\frac{a}{2}\times\frac{2b}{\pi}\times c = \frac{\rho_0\,a\,b\,c}{\pi}` },
            ],
            crit: String.raw`Unité de $\rho_0$ (0,5) ; les trois intégrales simples justes (0,5) ; $Q_3 = \frac{\rho_0 abc}{\pi}$ (0,5).`,
          },
          {
            q: String.raw`On garde la même formule pour $\rho(x, y, z)$, mais le pavé est maintenant centré sur l'origine : $-\dfrac a2 \le x \le \dfrac a2$, $-\dfrac b2 \le y \le \dfrac b2$, $-\dfrac c2 \le z \le \dfrac c2$. Que vaut sa charge totale ? Que conclus-tu ?`,
            pts: 1,
            corr: [
              { p: String.raw`Seules les bornes changent. La fonction $\frac{x}{a}$ est impaire et l'intervalle est symétrique :` },
              { f: String.raw`\int_{-a/2}^{+a/2} \frac{x}{a}\,dx = \left[\frac{x^2}{2a}\right]_{-a/2}^{+a/2} = 0 \qquad\Longrightarrow\qquad Q = 0` },
              { p: String.raw`Le pavé porte autant de charges négatives (du côté $x \lt 0$) que de charges positives. Conclusion : une densité non uniforme est une formule attachée à un repère. Si tu déplaces l'origine sans réécrire la formule, tu décris un autre objet chargé. Seule une densité uniforme donne la même charge quelle que soit l'origine.` },
            ],
            crit: String.raw`$Q = 0$ avec l'intégrale sur $x$ (0,5) ; conclusion sur le lien entre la formule de la densité et le repère (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Couronne chargée en surface`,
        from: String.raw`dans l'esprit du TD1, exercice 3`,
        enonce: [
          { p: String.raw`Une couronne plane sans épaisseur, d'axe $Oz$, occupe dans le plan $xOy$ la région $a \le r \le 2a$ : c'est un disque de rayon $2a$ percé d'un trou de rayon $a$ (figure). $\sigma_0$ est une constante positive.` },
          { svg: FIG_COURONNE, cap: String.raw`La couronne chargée, vue de dessus.` },
        ],
        q: [
          {
            q: String.raw`La couronne porte la densité uniforme $\sigma_0$. Donne l'unité de $\sigma_0$, l'élément de surface adapté avec ses bornes, puis calcule la charge totale $Q_a$.`,
            pts: 1,
            corr: [
              { p: String.raw`$\sigma_0$ est en $\mathrm{C\cdot m^{-2}}$. En cylindriques, dans le plan $z = 0$ : $dS = r\,dr\,d\theta$ avec $r$ de $a$ à $2a$ et $\theta$ de $0$ à $2\pi$.` },
              { f: String.raw`Q_a = \sigma_0\int_0^{2\pi}\!\!\int_a^{2a} r\,dr\,d\theta = \sigma_0\times 2\pi\times\frac{(2a)^2 - a^2}{2} = 3\pi\sigma_0\,a^2` },
              { p: String.raw`Vérification : aire du grand disque moins aire du trou, soit $4\pi a^2 - \pi a^2 = 3\pi a^2$.` },
            ],
            crit: String.raw`Unité et $dS = r\,dr\,d\theta$ avec les bornes (0,5) ; $Q_a = 3\pi\sigma_0 a^2$ (0,5).`,
          },
          {
            q: String.raw`La densité vaut maintenant $\sigma(r) = \sigma_0\,\dfrac{a}{r}$. Calcule la charge totale $Q_b$.`,
            pts: 1,
            corr: [
              { f: String.raw`Q_b = \int_0^{2\pi}\!\!\int_a^{2a} \sigma_0\,\frac{a}{r}\;r\,dr\,d\theta = \sigma_0\,a\times(2a - a)\times 2\pi = 2\pi\sigma_0\,a^2` },
              { p: String.raw`Le $r$ de $dS$ simplifie le $\frac{1}{r}$ de la densité. On trouve moins que $Q_a$ : normal, car $\frac{a}{r} \le 1$ sur toute la couronne.` },
            ],
            crit: String.raw`Intégrale posée avec la densité à l'intérieur (0,5) ; $Q_b = 2\pi\sigma_0 a^2$ (0,5).`,
          },
          {
            q: String.raw`La densité vaut maintenant $\sigma(r, \theta) = \sigma_0\,\dfrac{r}{a}\cos^2\theta$. Calcule la charge totale $Q_c$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La densité est un produit d'une fonction de $r$ par une fonction de $\theta$ : on sépare les deux intégrales.` },
              { f: String.raw`Q_c = \frac{\sigma_0}{a}\int_a^{2a} r^2\,dr\int_0^{2\pi}\cos^2\theta\,d\theta` },
              { f: String.raw`\int_a^{2a} r^2\,dr = \frac{8a^3 - a^3}{3} = \frac{7a^3}{3} \qquad \int_0^{2\pi}\cos^2\theta\,d\theta = \int_0^{2\pi}\frac{1 + \cos(2\theta)}{2}\,d\theta = \pi` },
              { f: String.raw`Q_c = \frac{\sigma_0}{a}\times\frac{7a^3}{3}\times\pi = \frac{7\pi\sigma_0\,a^2}{3}` },
              { warn: String.raw`Deux pièges : oublier le $r$ de $dS$ (on intègre $r^2$, pas $r$), et écrire que l'intégrale de $\cos^2\theta$ sur un tour vaut $2\pi$ ou $0$. Elle vaut $\pi$.` },
            ],
            crit: String.raw`Séparation et intégrale radiale $\frac{7a^3}{3}$ (0,5) ; intégrale angulaire $\pi$ (0,5) ; $Q_c = \frac{7\pi\sigma_0 a^2}{3}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Cylindre : deux modèles pour une même charge`,
        from: String.raw`dans l'esprit du TD1, exercices 4 et 7`,
        enonce: [
          { p: String.raw`Un cylindre plein d'axe $Oz$ et de rayon $R$ s'étend de $z = 0$ à $z = h$. On a mesuré sa charge totale $Q$. On propose deux modèles de répartition de cette charge.` },
          { list: [
            String.raw`Modèle A : la charge est répartie uniformément sur toute la surface du cylindre (surface latérale et les deux bases), avec la densité surfacique $\sigma_0$.`,
            String.raw`Modèle B : la charge est répartie dans le volume, avec la densité $\rho(r, z) = \rho_0\,\dfrac{r}{R}\,\dfrac{z}{h}$.`,
          ] },
        ],
        q: [
          {
            q: String.raw`Modèle A : exprime $Q$ en fonction de $\sigma_0$, $R$ et $h$.`,
            pts: 1,
            corr: [
              { p: String.raw`La densité est uniforme : $Q$ est le produit de $\sigma_0$ par l'aire totale chargée, soit la surface latérale $2\pi R h$ plus deux bases d'aire $\pi R^2$.` },
              { f: String.raw`Q = \sigma_0\left(2\pi R h + 2\pi R^2\right) = 2\pi\sigma_0\,R\,(R + h)` },
              { warn: String.raw`Un cylindre plein chargé en surface a trois faces chargées. Oublier les deux bases est l'erreur la plus fréquente.` },
            ],
            crit: String.raw`Surface latérale (0,5) ; les deux bases et le résultat (0,5).`,
          },
          {
            q: String.raw`Modèle B : donne l'unité de $\rho_0$ et exprime $Q$ en fonction de $\rho_0$, $R$ et $h$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$\frac{r}{R}$ et $\frac{z}{h}$ sont sans dimension : $\rho_0$ est en $\mathrm{C\cdot m^{-3}}$. On intègre avec $d\tau = r\,dr\,d\theta\,dz$.` },
              { f: String.raw`Q = \frac{\rho_0}{R\,h}\int_0^R r^2\,dr\int_0^{2\pi}d\theta\int_0^h z\,dz = \frac{\rho_0}{R\,h}\times\frac{R^3}{3}\times 2\pi\times\frac{h^2}{2} = \frac{\pi\rho_0\,R^2 h}{3}` },
              { p: String.raw`C'est le tiers de la charge $\rho_0\,\pi R^2 h$ qu'aurait le cylindre avec la densité uniforme $\rho_0$.` },
            ],
            crit: String.raw`Unité (0,5) ; intégrale posée avec $r^2$ et $z$ (0,5) ; $Q = \frac{\pi\rho_0 R^2 h}{3}$ (0,5).`,
          },
          {
            q: String.raw`Déduis-en $\sigma_0$ et $\rho_0$ en fonction de la charge mesurée $Q$. Application numérique pour $\rho_0$ avec $Q = 2\pi\cdot 10^{-9}\ \mathrm{C}$, $R = 1\ \mathrm{cm}$ et $h = 6\ \mathrm{cm}$.`,
            pts: 1,
            corr: [
              { f: String.raw`\sigma_0 = \frac{Q}{2\pi R\,(R + h)} \qquad\qquad \rho_0 = \frac{3Q}{\pi R^2 h}` },
              { p: String.raw`Application numérique, en mètres : $R^2 h = 10^{-4}\times 6\cdot 10^{-2} = 6\cdot 10^{-6}\ \mathrm{m^3}$.` },
              { f: String.raw`\rho_0 = \frac{3\times 2\pi\cdot 10^{-9}}{\pi\times 6\cdot 10^{-6}} = 10^{-3}\ \mathrm{C\cdot m^{-3}}` },
              { warn: String.raw`Convertis les centimètres en mètres avant le calcul. Avec $R^2 h$ en $\mathrm{cm^3}$, tu te trompes d'un facteur $10^6$.` },
            ],
            crit: String.raw`Les deux expressions littérales (0,5) ; $\rho_0 = 10^{-3}\ \mathrm{C\cdot m^{-3}}$ avec l'unité (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Boule, sphère creuse et demi-boule`,
        from: String.raw`dans l'esprit du TD1, exercices 5 et 6`,
        enonce: [
          { p: String.raw`Une boule de centre $O$ et de rayon $R$ est chargée en volume. On utilise les coordonnées sphériques $(r, \theta, \varphi)$ du cours. $\rho_0$ est une constante positive.` },
        ],
        q: [
          {
            q: String.raw`La densité vaut $\rho(r) = \rho_0\left(1 - \dfrac{r}{R}\right)$. Calcule la charge totale $Q$ de la boule.`,
            pts: 1.5,
            corr: [
              { p: String.raw`On intègre avec $d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi$. La densité ne dépend que de $r$ : la partie angulaire donne $\int_0^{\pi}\sin\theta\,d\theta\int_0^{2\pi}d\varphi = 4\pi$.` },
              { f: String.raw`Q = 4\pi\rho_0\int_0^R\left(r^2 - \frac{r^3}{R}\right)dr = 4\pi\rho_0\left(\frac{R^3}{3} - \frac{R^3}{4}\right) = 4\pi\rho_0\,\frac{R^3}{12} = \frac{\pi\rho_0 R^3}{3}` },
              { p: String.raw`C'est le quart de la charge $\frac43\pi\rho_0 R^3$ d'une boule uniforme : la densité décroît de $\rho_0$ au centre à $0$ au bord.` },
              { warn: String.raw`$Q$ n'est pas $\rho(r)\times\frac43\pi R^3$ : avec une densité non uniforme, la densité reste dans l'intégrale.` },
            ],
            crit: String.raw`Intégrale posée avec $r^2\sin\theta$ et facteur $4\pi$ (0,5) ; intégrale radiale $\frac{R^3}{12}$ (0,5) ; $Q = \frac{\pi\rho_0 R^3}{3}$ (0,5).`,
          },
          {
            q: String.raw`On entoure cette boule d'une sphère creuse concentrique de rayon $2R$, chargée uniformément en surface avec la densité $\sigma$. Quelle valeur de $\sigma$ rend nulle la charge totale du dispositif ?`,
            pts: 1,
            corr: [
              { p: String.raw`La sphère creuse porte $Q_s = \sigma\times 4\pi(2R)^2 = 16\pi\sigma R^2$. On veut $Q + Q_s = 0$.` },
              { f: String.raw`16\pi\sigma R^2 = -\frac{\pi\rho_0 R^3}{3} \qquad\Longrightarrow\qquad \sigma = -\frac{\rho_0 R}{48}` },
              { p: String.raw`Vérification : $\rho_0 R$ est en $\mathrm{C\cdot m^{-3}}\times\mathrm{m} = \mathrm{C\cdot m^{-2}}$, l'unité d'une densité surfacique. Le signe est négatif, comme attendu pour compenser une boule positive.` },
            ],
            crit: String.raw`Charge de la sphère creuse $16\pi\sigma R^2$ (0,5) ; $\sigma = -\frac{\rho_0 R}{48}$ avec le signe (0,5).`,
          },
          {
            q: String.raw`On considère maintenant la seule demi-boule $z \ge 0$, soit $0 \le \theta \le \dfrac{\pi}{2}$, chargée avec la densité $\rho(r, \theta) = \rho_0\,\dfrac{r}{R}\cos\theta$. Calcule sa charge totale $Q'$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`Q' = \frac{\rho_0}{R}\int_0^R r^3\,dr\int_0^{\pi/2}\cos\theta\,\sin\theta\,d\theta\int_0^{2\pi}d\varphi` },
              { f: String.raw`\int_0^R r^3\,dr = \frac{R^4}{4} \qquad \int_0^{\pi/2}\cos\theta\,\sin\theta\,d\theta = \left[\frac{\sin^2\theta}{2}\right]_0^{\pi/2} = \frac12 \qquad \int_0^{2\pi}d\varphi = 2\pi` },
              { f: String.raw`Q' = \frac{\rho_0}{R}\times\frac{R^4}{4}\times\frac12\times 2\pi = \frac{\pi\rho_0 R^3}{4}` },
              { warn: String.raw`Ici c'est $\theta$ qui s'arrête à $\frac{\pi}{2}$ (demi-boule du haut), pas $\varphi$, qui fait toujours le tour complet. Et le $r$ de la densité s'ajoute au $r^2$ de $d\tau$ : on intègre $r^3$.` },
            ],
            crit: String.raw`Bornes et intégrale posée (0,5) ; les trois intégrales simples (0,5) ; $Q' = \frac{\pi\rho_0 R^3}{4}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Deux charges ponctuelles`,
        from: String.raw`d'après le cours du chapitre 1 (loi de Coulomb, superposition)`,
        enonce: [
          { p: String.raw`Dans le plan $xOy$, une charge $+q$ est placée en $A(-a, 0)$ et une charge $-q$ en $B(+a, 0)$, avec $q \gt 0$ (figure). On note $K = \dfrac{1}{4\pi\varepsilon_0}$.` },
          { svg: figCharges(false), cap: String.raw`Les deux charges et le point de mesure $M$.` },
          { p: String.raw`Données : $q = 2\ \mathrm{nC}$, $a = 3\ \mathrm{cm}$, $K = 9\cdot 10^{9}\ \mathrm{N\cdot m^2\cdot C^{-2}}$, $\sqrt 2 \approx 1{,}41$.` },
        ],
        q: [
          {
            q: String.raw`Donne l'expression vectorielle de la force $\vec F_{A/B}$ exercée par la charge placée en $A$ sur la charge placée en $B$. Est-elle attractive ou répulsive ? Calcule sa norme.`,
            pts: 1,
            corr: [
              { p: String.raw`Loi de Coulomb avec $q_1 = +q$, $q_2 = -q$, la distance $d = AB = 2a$ et le vecteur unitaire de $A$ vers $B$, qui est $\vec u_x$.` },
              { f: String.raw`\vec F_{A/B} = K\,\frac{(+q)(-q)}{(2a)^2}\,\vec u_x = -\frac{K q^2}{4a^2}\,\vec u_x` },
              { p: String.raw`La force sur $B$ pointe vers $A$ : elle est attractive, comme toujours entre deux charges de signes opposés.` },
              { f: String.raw`F = \frac{9\cdot 10^{9}\times(2\cdot 10^{-9})^2}{(6\cdot 10^{-2})^2} = \frac{3{,}6\cdot 10^{-8}}{3{,}6\cdot 10^{-3}} = 10^{-5}\ \mathrm{N}` },
            ],
            crit: String.raw`Expression vectorielle et caractère attractif (0,5) ; $F = 10^{-5}\ \mathrm{N}$ (0,5).`,
          },
          {
            q: String.raw`Détermine le champ $\vec E(O)$ au milieu $O$ du segment $AB$ : expression vectorielle et valeur numérique.`,
            pts: 1,
            corr: [
              { p: String.raw`La charge $+q$ crée en $O$ un champ fuyant, donc dirigé de $A$ vers $O$ : selon $+\vec u_x$. La charge $-q$ crée un champ rentrant, dirigé de $O$ vers $B$ : selon $+\vec u_x$ aussi. Les deux ont la même norme $\dfrac{Kq}{a^2}$.` },
              { f: String.raw`\vec E(O) = \frac{Kq}{a^2}\,\vec u_x + \frac{Kq}{a^2}\,\vec u_x = \frac{2Kq}{a^2}\,\vec u_x` },
              { f: String.raw`\frac{Kq}{a^2} = \frac{9\cdot 10^{9}\times 2\cdot 10^{-9}}{9\cdot 10^{-4}} = 2\cdot 10^{4}\ \mathrm{V\cdot m^{-1}} \qquad\Longrightarrow\qquad E(O) = 4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { warn: String.raw`Avec deux charges de même signe, les deux champs seraient opposés et $\vec E(O)$ serait nul. Ici les signes sont opposés : les champs s'ajoutent.` },
            ],
            crit: String.raw`Sens des deux champs et somme $\frac{2Kq}{a^2}\vec u_x$ (0,5) ; $E(O) = 4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ (0,5).`,
          },
          {
            q: String.raw`Détermine le champ $\vec E(M)$ au point $M(0, a)$ : expression vectorielle, puis norme (valeur numérique).`,
            pts: 1.5,
            corr: [
              { p: String.raw`On utilise la forme $\vec E = \dfrac{Kq}{PM^3}\,\overrightarrow{PM}$ pour chaque charge. Ici $\overrightarrow{AM} = a\,\vec u_x + a\,\vec u_y$ et $\overrightarrow{BM} = -a\,\vec u_x + a\,\vec u_y$, avec $AM = BM = a\sqrt 2$, donc $AM^3 = 2\sqrt 2\,a^3$.` },
              { f: String.raw`\vec E_A = \frac{Kq}{2\sqrt 2\,a^2}\left(\vec u_x + \vec u_y\right) \qquad \vec E_B = \frac{K(-q)}{2\sqrt 2\,a^2}\left(-\vec u_x + \vec u_y\right) = \frac{Kq}{2\sqrt 2\,a^2}\left(\vec u_x - \vec u_y\right)` },
              { f: String.raw`\vec E(M) = \vec E_A + \vec E_B = \frac{Kq}{\sqrt 2\,a^2}\,\vec u_x` },
              { svg: figCharges(true), cap: String.raw`Les composantes selon $\vec u_y$ se compensent, celles selon $\vec u_x$ s'ajoutent.` },
              { f: String.raw`E(M) = \frac{2\cdot 10^{4}}{\sqrt 2} = \sqrt 2\cdot 10^{4} \approx 1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}` },
              { p: String.raw`Vérification par symétrie : le plan médiateur de $AB$ est un plan d'antisymétrie des charges et il contient $M$, donc $\vec E(M)$ lui est perpendiculaire, c'est-à-dire porté par $\vec u_x$.` },
              { warn: String.raw`La superposition est une somme de vecteurs. Chaque champ a pour norme $\frac{Kq}{2a^2} = 10^{4}\ \mathrm{V\cdot m^{-1}}$ : additionner les normes donnerait $2\cdot 10^{4}$, ce qui est faux.` },
            ],
            crit: String.raw`Les deux champs écrits en vecteurs avec la bonne distance $a\sqrt 2$ (0,5) ; somme $\frac{Kq}{\sqrt 2 a^2}\vec u_x$ (0,5) ; valeur $1{,}4\cdot 10^{4}\ \mathrm{V\cdot m^{-1}}$ (0,5).`,
          },
          {
            q: String.raw`On place en $M$ une charge $q' = -1\ \mathrm{nC}$. Donne la force qu'elle subit : direction, sens et norme.`,
            pts: 1,
            corr: [
              { f: String.raw`\vec F = q'\,\vec E(M) = -10^{-9}\times 1{,}4\cdot 10^{4}\;\vec u_x \approx -1{,}4\cdot 10^{-5}\ \mathrm{N}\;\vec u_x` },
              { p: String.raw`La force est portée par l'axe $Ox$, dirigée selon $-\vec u_x$ (sens opposé au champ, car $q'$ est négative), de norme $1{,}4\cdot 10^{-5}\ \mathrm{N}$. C'est logique : $q'$ est attirée par $+q$ et repoussée par $-q$, donc poussée vers la gauche.` },
            ],
            crit: String.raw`$\vec F = q'\vec E(M)$ et sens selon $-\vec u_x$ (0,5) ; norme $1{,}4\cdot 10^{-5}\ \mathrm{N}$ (0,5).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'em-td1',
      items: [
        { ref: String.raw`Exercice 3`, find: `Exercice 3 : Charge d'un disque chargé.`, page: 1, lvl: 1,
          why: String.raw`Tu sais poser $dq = \sigma\,dS$ avec $dS = r\,dr\,d\theta$ et garder une densité non uniforme (en $r$ ou en $\theta$) dans l'intégrale.` },
        { ref: String.raw`Exercice 4`, find: 'Exercice 4 : Charge d’un cylindre plein chargé uniformément.', page: 2, lvl: 1,
          why: String.raw`Tu sais distinguer charge en surface (latérale et deux bases) et charge en volume, avec les bonnes unités.` },
        { ref: String.raw`Exercice 2`, find: 'Exercice 2 : Charge d’un pavé chargé.', page: 1, lvl: 2,
          why: String.raw`Tu sais mener une intégrale triple en cartésiennes et tu comprends pourquoi le résultat change quand on déplace l'origine sans réécrire la densité.` },
        { ref: String.raw`Exercice 5`, find: 'Exercice 5 : Charge d’un ensemble de charges.', page: 2, lvl: 2,
          why: String.raw`Tu sais additionner des charges de surface et de volume en sphérique, y compris avec une densité en $\frac{1}{r}$.` },
        { ref: String.raw`Exercice 7`, find: 'Exercice 7 : Charge dans un quart de cylindre. DM', page: 3, lvl: 3,
          why: String.raw`Tu sais choisir les bornes d'un domaine incomplet et intégrer une densité qui dépend des trois variables.` },
      ],
    },
  },

  // =====================================================================================
  'em-td2': {
    chapter: 'em-2',
    td: 'TD2',
    title: String.raw`Symétries, calcul direct de Coulomb et théorème de Gauss`,
    intro: String.raw`Ce DS vérifie que tu sais trouver la direction et les variables du champ, mener un calcul direct sur un axe, puis appliquer le théorème de Gauss en géométrie cylindrique et sphérique. Il couvre le TD2 et le TD2 bis.`,
    calc: false,
    exos: [
      {
        t: String.raw`Questions de cours : symétries et théorème de Gauss`,
        from: String.raw`dans l'esprit du TD2, exercices 1 et 5`,
        enonce: [
          { p: String.raw`Réponds de façon courte et justifiée. Les trois distributions de la question 2 sont :` },
          { list: [
            String.raw`(a) un plan infini $xOy$ chargé uniformément en surface avec la densité $\sigma$ ;`,
            String.raw`(b) un cylindre infini d'axe $Oz$ et de rayon $R$, chargé en surface avec la densité $\sigma = \sigma_0\cos^2\theta$ ;`,
            String.raw`(c) un fil rectiligne de longueur finie $2a$, porté par l'axe $Oz$ et centré sur $O$, de densité linéique uniforme $\lambda$.`,
          ] },
        ],
        q: [
          {
            q: String.raw`Énonce le théorème de Gauss en définissant chaque terme. À quelle condition sur $\vec E$ peut-on s'en servir pour calculer le champ ?`,
            pts: 1,
            corr: [
              { f: String.raw`\Phi = \oiint_{S_G} \vec E(M)\cdot\vec n\,dS = \frac{Q_{\text{int}}}{\varepsilon_0}` },
              { list: [
                String.raw`$S_G$ : surface de Gauss, fermée et fictive, qui passe par le point de mesure $M$.`,
                String.raw`$\vec n$ : normale à la surface, orientée vers l'extérieur. $\Phi$ est le flux sortant de $\vec E$.`,
                String.raw`$Q_{\text{int}}$ : charge totale contenue à l'intérieur de $S_G$ (somme des $q_i$ ou intégrale de $dq$).`,
                String.raw`$\varepsilon_0$ : permittivité du vide.`,
              ] },
              { p: String.raw`Condition d'emploi : le champ doit avoir une seule direction en tout point, et sa norme ne doit dépendre que d'une seule variable, celle du vecteur unitaire qui le porte. Exemples : $\vec E = E(r)\,\vec u_r$ ou $\vec E = E(z)\,\vec u_z$.` },
            ],
            crit: String.raw`Formule avec surface fermée, normale sortante et $Q_{\text{int}}$ définis (0,5) ; condition « une direction, une variable » (0,5).`,
          },
          {
            q: String.raw`Pour chacune des distributions (a), (b) et (c), donne en un point $M$ quelconque la ou les directions de $\vec E(M)$ et les variables dont dépend sa norme. Dis si le théorème de Gauss permet de calculer le champ.`,
            pts: 1.5,
            corr: [
              { p: String.raw`(a) Plan infini. Tout plan contenant $M$ et perpendiculaire au plan chargé est un plan de symétrie : $\vec E(M)$ est porté par leur intersection, donc par $\vec u_z$. Invariance par translation selon $x$ et $y$ : $E$ ne dépend que de $z$. Donc $\vec E = E(z)\,\vec u_z$ et Gauss est utilisable.` },
              { p: String.raw`(b) Cylindre avec $\sigma_0\cos^2\theta$. Le plan perpendiculaire à $Oz$ passant par $M$ est un plan de symétrie (cylindre infini, densité indépendante de $z$) : pas de composante selon $\vec u_z$. Invariance par translation selon $z$ seulement : la densité dépend de $\theta$, il n'y a plus d'invariance par rotation. Le plan contenant $Oz$ et $M$ n'est pas un plan de symétrie pour un $M$ quelconque. Donc $\vec E = E_r(r, \theta)\,\vec u_r + E_\theta(r, \theta)\,\vec u_\theta$ : deux composantes et deux variables, Gauss est inutilisable.` },
              { p: String.raw`(c) Fil fini. Tout plan contenant $Oz$ et $M$ est un plan de symétrie : pas de composante selon $\vec u_\theta$. Invariance par rotation autour de $Oz$, mais plus d'invariance par translation selon $z$ puisque le fil a des extrémités. Donc $\vec E = E_r(r, z)\,\vec u_r + E_z(r, z)\,\vec u_z$ : Gauss est inutilisable, il faut le calcul direct de Coulomb.` },
              { warn: String.raw`Les plans de symétrie utilisés doivent passer par $M$. Et dès que la densité dépend de $\theta$ ou que l'objet est fini, les invariances du cas « infini et uniforme » tombent : ne les récite pas.` },
            ],
            crit: String.raw`0,5 par distribution : direction(s), variable(s) et conclusion sur Gauss.`,
          },
          {
            q: String.raw`Une charge ponctuelle $q$ est placée au centre d'un cube d'arête $a$. Que vaut le flux de $\vec E$ à travers la surface totale du cube ? À travers une seule face ? On déplace ensuite la charge à l'intérieur du cube, hors du centre : lesquelles de ces deux réponses changent ?`,
            pts: 1,
            corr: [
              { p: String.raw`Le cube est une surface fermée qui contient la charge : d'après le théorème de Gauss, le flux total vaut $\dfrac{q}{\varepsilon_0}$. Il ne dépend ni de la forme de la surface, ni de la valeur de $a$.` },
              { p: String.raw`Charge au centre : les six faces jouent le même rôle, elles reçoivent chacune le même flux, soit $\dfrac{q}{6\varepsilon_0}$.` },
              { p: String.raw`Charge déplacée : elle reste à l'intérieur, donc le flux total vaut toujours $\dfrac{q}{\varepsilon_0}$. En revanche les faces ne sont plus équivalentes : la face la plus proche reçoit plus de flux, la plus éloignée moins. Le flux par face change.` },
            ],
            crit: String.raw`Flux total $\frac{q}{\varepsilon_0}$ et flux par face $\frac{q}{6\varepsilon_0}$ (0,5) ; discussion après déplacement (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Anneau puis couronne : champ sur l'axe par calcul direct`,
        from: String.raw`dans l'esprit du TD2, exercices 3 et 4 (annale DS1 d'octobre 2021)`,
        enonce: [
          { p: String.raw`Un anneau fin de centre $O$, d'axe $Oz$ et de rayon $R$ porte la densité linéique uniforme $\lambda \gt 0$. On cherche le champ en un point $M$ de l'axe, d'altitude $z \gt 0$. On note $P$ un point de l'anneau et $\alpha$ l'angle entre l'axe $Oz$ et la droite $(MP)$ (figure).` },
          { svg: FIG_ANNEAU, cap: String.raw`L'anneau chargé, un point $P$ de l'anneau et le champ élémentaire créé en $M$.` },
          { p: String.raw`Donnée : une primitive de $\dfrac{r}{(r^2 + z^2)^{3/2}}$ par rapport à $r$ est $\dfrac{-1}{\sqrt{r^2 + z^2}}$.` },
        ],
        q: [
          {
            q: String.raw`Calcule la charge totale $Q$ de l'anneau. À l'aide des symétries, détermine la direction de $\vec E(M)$ pour $M$ sur l'axe.`,
            pts: 1,
            corr: [
              { p: String.raw`Densité uniforme : $Q = \lambda\times$ longueur, soit $Q = 2\pi R\,\lambda$ (ou $\int_0^{2\pi}\lambda R\,d\theta$).` },
              { p: String.raw`Tout plan contenant l'axe $Oz$ est un plan de symétrie de l'anneau, et il contient $M$. Le champ $\vec E(M)$ appartient à tous ces plans à la fois : il est porté par leur intersection, l'axe $Oz$. Donc $\vec E(M) = E(z)\,\vec u_z$.` },
            ],
            crit: String.raw`$Q = 2\pi R\lambda$ (0,5) ; direction selon $\vec u_z$ justifiée par les plans de symétrie contenant $Oz$ (0,5).`,
          },
          {
            q: String.raw`Exprime la norme $dE$ du champ élémentaire créé en $M$ par la charge $dq$ située autour de $P$, puis sa composante $dE_z$ selon l'axe.`,
            pts: 1,
            corr: [
              { p: String.raw`Autour de $P$, la charge est $dq = \lambda\,dl = \lambda R\,d\theta$. Le triangle $OPM$ est rectangle en $O$ : $PM^2 = R^2 + z^2$.` },
              { f: String.raw`dE = \frac{dq}{4\pi\varepsilon_0\,PM^2} = \frac{\lambda R\,d\theta}{4\pi\varepsilon_0\,(R^2 + z^2)}` },
              { p: String.raw`D'après la question précédente, seule la composante selon $\vec u_z$ survit. On projette avec $\cos\alpha = \dfrac{OM}{PM} = \dfrac{z}{\sqrt{R^2 + z^2}}$.` },
              { f: String.raw`dE_z = dE\,\cos\alpha = \frac{\lambda R\,z\,d\theta}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}` },
              { warn: String.raw`N'intègre pas la norme $dE$ : les $d\vec E$ n'ont pas tous la même direction. Leurs composantes perpendiculaires à l'axe se compensent deux à deux, il faut projeter avant d'intégrer.` },
            ],
            crit: String.raw`$dq = \lambda R\,d\theta$ et $dE$ avec $PM^2 = R^2 + z^2$ (0,5) ; projection avec $\cos\alpha$ (0,5).`,
          },
          {
            q: String.raw`Intègre pour obtenir $\vec E(M)$. Écris le résultat en fonction de $\lambda$, puis en fonction de $Q$.`,
            pts: 1,
            corr: [
              { p: String.raw`Quand $P$ parcourt l'anneau, $\theta$ varie de $0$ à $2\pi$ et rien d'autre ne change ($R$ et $z$ sont fixés) : l'intégrale revient à multiplier par $2\pi$.` },
              { f: String.raw`\vec E(M) = \frac{\lambda R\,z}{2\varepsilon_0\,(R^2 + z^2)^{3/2}}\,\vec u_z = \frac{Q\,z}{4\pi\varepsilon_0\,(R^2 + z^2)^{3/2}}\,\vec u_z` },
              { p: String.raw`Homogénéité : $\dfrac{Q\,z}{\varepsilon_0 (R^2 + z^2)^{3/2}}$ est une charge divisée par $\varepsilon_0$ et par une longueur au carré, comme le champ d'une charge ponctuelle.` },
            ],
            crit: String.raw`Intégration sur $\theta$ (0,5) ; les deux écritures du résultat (0,5).`,
          },
          {
            q: String.raw`Que vaut le champ au centre $O$ de l'anneau ? Que devient-il pour $z \gg R$ ? Commente les deux résultats.`,
            pts: 1,
            corr: [
              { p: String.raw`En $z = 0$ : $\vec E(O) = \vec 0$. Les champs créés par deux points diamétralement opposés de l'anneau se compensent exactement. On peut aussi dire que le plan de l'anneau est un plan de symétrie passant par $O$ : le champ devrait être à la fois dans ce plan et sur l'axe, il est donc nul.` },
              { p: String.raw`Pour $z \gg R$ : $(R^2 + z^2)^{3/2} \approx z^3$, donc` },
              { f: String.raw`\vec E(M) \approx \frac{Q}{4\pi\varepsilon_0\,z^2}\,\vec u_z` },
              { p: String.raw`Vu de loin, l'anneau se comporte comme une charge ponctuelle $Q$ placée en $O$.` },
            ],
            crit: String.raw`Champ nul en $O$ avec une justification (0,5) ; limite en $\frac{Q}{4\pi\varepsilon_0 z^2}$ et modèle de la charge ponctuelle (0,5).`,
          },
          {
            q: String.raw`On remplace l'anneau par une couronne plane comprise entre les rayons $R_1$ et $R_2$ ($R_1 \lt R_2$), de densité surfacique uniforme $\sigma$. En la découpant en anneaux de rayon $r$ et de largeur $dr$, montre que pour $z \gt 0$ : $\vec E(M) = \dfrac{\sigma\,z}{2\varepsilon_0}\left[\dfrac{1}{\sqrt{z^2 + R_1^2}} - \dfrac{1}{\sqrt{z^2 + R_2^2}}\right]\vec u_z$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Un anneau de rayon $r$ et de largeur $dr$ a pour aire $2\pi r\,dr$ : il porte la charge $dQ = \sigma\,2\pi r\,dr$. D'après la question 3 (avec $R$ remplacé par $r$ et $Q$ par $dQ$), il crée en $M$ le champ :` },
              { f: String.raw`dE = \frac{dQ\;z}{4\pi\varepsilon_0\,(r^2 + z^2)^{3/2}} = \frac{\sigma\,z}{2\varepsilon_0}\,\frac{r\,dr}{(r^2 + z^2)^{3/2}}` },
              { p: String.raw`Tous ces champs sont portés par $\vec u_z$ : on peut les additionner directement, pour $r$ allant de $R_1$ à $R_2$, avec la primitive donnée.` },
              { f: String.raw`E = \frac{\sigma\,z}{2\varepsilon_0}\left[\frac{-1}{\sqrt{r^2 + z^2}}\right]_{R_1}^{R_2} = \frac{\sigma\,z}{2\varepsilon_0}\left[\frac{1}{\sqrt{z^2 + R_1^2}} - \frac{1}{\sqrt{z^2 + R_2^2}}\right]` },
              { p: String.raw`Le crochet est positif car $R_1 \lt R_2$ : pour $\sigma \gt 0$ et $z \gt 0$, le champ est bien selon $+\vec u_z$ (il fuit les charges positives).` },
            ],
            crit: String.raw`$dQ = \sigma\,2\pi r\,dr$ (0,5) ; champ élémentaire de l'anneau (0,5) ; intégration avec les bornes dans le bon ordre (0,5).`,
          },
          {
            q: String.raw`Vérifie cette formule dans le cas $R_1 = 0$ et $R_2 \to \infty$. Quel modèle retrouves-tu ?`,
            pts: 0.5,
            corr: [
              { f: String.raw`E = \frac{\sigma\,z}{2\varepsilon_0}\left[\frac{1}{z} - 0\right] = \frac{\sigma}{2\varepsilon_0}` },
              { p: String.raw`C'est le champ du plan infini uniformément chargé : uniforme, indépendant de $z$, de norme $\dfrac{\sigma}{2\varepsilon_0}$. La couronne sans trou et de rayon infini est bien un plan.` },
            ],
            crit: String.raw`$E = \frac{\sigma}{2\varepsilon_0}$ et identification du plan infini (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Cylindres coaxiaux infinis`,
        from: String.raw`dans l'esprit du TD2, exercices 8 et 10, et de l'annale DS1 2017-2018 (TD2 bis, exercice 3)`,
        enonce: [
          { p: String.raw`Un cylindre plein infini d'axe $Oz$ et de rayon $R$ est chargé en volume avec la densité non uniforme $\rho(r) = \rho_0\,\dfrac{r}{R}$, où $\rho_0$ est une constante positive. Il est entouré d'un cylindre creux coaxial, infini, de rayon $2R$, chargé uniformément en surface avec la densité $\sigma$. Le reste de l'espace est vide.` },
          { svg: FIG_COAX, cap: String.raw`Le dispositif vu en coupe, dans un plan perpendiculaire à l'axe.` },
        ],
        q: [
          {
            q: String.raw`En un point $M$ quelconque, détermine par les symétries et les invariances la direction de $\vec E(M)$ et la variable dont dépend sa norme. Justifie l'emploi du théorème de Gauss, décris la surface de Gauss choisie et exprime le flux de $\vec E$ à travers elle.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Symétries : le plan contenant $Oz$ et $M$ est un plan de symétrie (les densités ne dépendent pas de $\theta$). Le plan perpendiculaire à $Oz$ passant par $M$ en est un aussi (cylindres infinis). $\vec E(M)$ appartient aux deux : il est porté par leur intersection, donc par $\vec u_r$.` },
              { p: String.raw`Invariances : par translation selon $z$ (cylindres infinis) et par rotation d'angle $\theta$. La norme ne dépend que de $r$. Donc $\vec E(M) = E(r)\,\vec u_r$ : une direction, une variable, Gauss est utilisable.` },
              { p: String.raw`Surface de Gauss : un cylindre fermé d'axe $Oz$, de rayon $r$ (il passe par $M$) et de hauteur $h$. Sur les deux bases, $\vec E$ est perpendiculaire à la normale $\pm\vec u_z$ : flux nul. Sur la surface latérale, $\vec E$ est parallèle à la normale et $E(r)$ y est constant.` },
              { f: String.raw`\Phi = E(r)\times 2\pi r\,h` },
              { p: String.raw`Les symétries sont les mêmes que pour un seul cylindre : la surface de Gauss et le flux ne changent pas d'une zone à l'autre. Seule $Q_{\text{int}}$ change.` },
            ],
            crit: String.raw`Deux plans de symétrie et direction $\vec u_r$ (0,5) ; invariances, $E(r)$ et justification de Gauss (0,5) ; surface fermée et flux $E(r)\,2\pi r h$ avec les bases à flux nul (0,5).`,
          },
          {
            q: String.raw`Détermine $\vec E(M)$ pour $r \lt R$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La surface de Gauss de rayon $r \lt R$ ne contient qu'une partie du cylindre plein. La densité n'est pas uniforme : on intègre, en notant $r'$ la variable d'intégration.` },
              { f: String.raw`Q_{\text{int}} = \int_0^h\!\!\int_0^{2\pi}\!\!\int_0^r \rho_0\,\frac{r'}{R}\;r'\,dr'\,d\theta\,dz = \frac{\rho_0}{R}\times\frac{r^3}{3}\times 2\pi\,h = \frac{2\pi\rho_0\,h\,r^3}{3R}` },
              { f: String.raw`E(r)\,2\pi r\,h = \frac{2\pi\rho_0\,h\,r^3}{3\varepsilon_0 R} \qquad\Longrightarrow\qquad \vec E(M) = \frac{\rho_0\,r^2}{3\varepsilon_0 R}\,\vec u_r` },
              { p: String.raw`La hauteur $h$ de la surface fictive disparaît, comme il se doit. Le champ est nul sur l'axe et croît en $r^2$.` },
              { warn: String.raw`Écrire $Q_{\text{int}} = \rho(r)\times\pi r^2 h$ est faux : cela donnerait $\frac{\rho_0 r^2}{2\varepsilon_0 R}$. Avec une densité non uniforme, la densité reste sous l'intégrale.` },
            ],
            crit: String.raw`$Q_{\text{int}}$ posée en intégrale avec $r'^2$ (0,5) ; $Q_{\text{int}} = \frac{2\pi\rho_0 h r^3}{3R}$ (0,5) ; $\vec E = \frac{\rho_0 r^2}{3\varepsilon_0 R}\vec u_r$ (0,5).`,
          },
          {
            q: String.raw`Détermine $\vec E(M)$ pour $R \lt r \lt 2R$. Le champ est-il continu en $r = R$ ?`,
            pts: 1,
            corr: [
              { p: String.raw`La surface de Gauss contient maintenant tout le cylindre plein sur la hauteur $h$, et rien d'autre. On reprend l'intégrale précédente avec la borne $R$ :` },
              { f: String.raw`Q_{\text{int}} = \frac{2\pi\rho_0\,h\,R^2}{3} \qquad\Longrightarrow\qquad \vec E(M) = \frac{\rho_0\,R^2}{3\varepsilon_0\,r}\,\vec u_r` },
              { p: String.raw`En $r = R$, les deux expressions donnent $\dfrac{\rho_0 R}{3\varepsilon_0}$ : le champ est continu, comme toujours à la traversée d'une distribution volumique.` },
            ],
            crit: String.raw`$\vec E = \frac{\rho_0 R^2}{3\varepsilon_0 r}\vec u_r$ (0,5) ; continuité vérifiée en $r = R$ (0,5).`,
          },
          {
            q: String.raw`Détermine $\vec E(M)$ pour $r \gt 2R$, en fonction de $\rho_0$, $\sigma$, $R$ et $r$.`,
            pts: 1,
            corr: [
              { p: String.raw`La surface de Gauss contient en plus la portion de hauteur $h$ du cylindre creux, d'aire $2\pi(2R)h$.` },
              { f: String.raw`Q_{\text{int}} = \frac{2\pi\rho_0\,h\,R^2}{3} + \sigma\,4\pi R\,h` },
              { f: String.raw`E(r)\,2\pi r\,h = \frac{Q_{\text{int}}}{\varepsilon_0} \qquad\Longrightarrow\qquad \vec E(M) = \frac{R\left(\rho_0 R + 6\sigma\right)}{3\varepsilon_0\,r}\,\vec u_r` },
            ],
            crit: String.raw`$Q_{\text{int}}$ avec les deux contributions (0,5) ; expression du champ (0,5).`,
          },
          {
            q: String.raw`Quelle valeur de $\sigma$ annule le champ pour $r \gt 2R$ ? Avec cette valeur, calcule le saut du champ à la traversée de la surface $r = 2R$ et compare-le à $\dfrac{\sigma}{\varepsilon_0}$.`,
            pts: 1,
            corr: [
              { p: String.raw`Le champ extérieur est nul si $\rho_0 R + 6\sigma = 0$, soit $\sigma = -\dfrac{\rho_0 R}{6}$. Cela revient à dire que, sur une même hauteur, le cylindre creux porte une charge opposée à celle du cylindre plein.` },
              { p: String.raw`Juste avant la surface ($r$ un peu inférieur à $2R$) : $E = \dfrac{\rho_0 R^2}{3\varepsilon_0\times 2R} = \dfrac{\rho_0 R}{6\varepsilon_0}$. Juste après : $E = 0$.` },
              { f: String.raw`E(2R^+) - E(2R^-) = -\frac{\rho_0 R}{6\varepsilon_0} = \frac{\sigma}{\varepsilon_0}` },
              { p: String.raw`On retrouve la discontinuité $\dfrac{\sigma}{\varepsilon_0}$ du champ à la traversée d'une surface chargée.` },
            ],
            crit: String.raw`$\sigma = -\frac{\rho_0 R}{6}$ (0,5) ; saut calculé et égal à $\frac{\sigma}{\varepsilon_0}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Boule chargée : ajuster la constante du modèle`,
        from: String.raw`dans l'esprit du TD2 bis, exercice 1`,
        enonce: [
          { p: String.raw`Une boule de centre $O$ et de rayon $R$ porte la charge totale $Q \gt 0$. On modélise sa répartition par la densité volumique $\rho(r) = A\,r$, où $A$ est une constante. L'extérieur de la boule est vide.` },
        ],
        q: [
          {
            q: String.raw`Détermine la direction de $\vec E(M)$ et la variable dont dépend sa norme. Donne la surface de Gauss adaptée et le flux de $\vec E$ à travers elle.`,
            pts: 1,
            corr: [
              { p: String.raw`Tout plan contenant la droite $(OM)$ est un plan de symétrie, car la densité ne dépend que de $r$ : $\vec E(M)$ est porté par $\vec u_r$. Invariance par rotation selon $\theta$ et $\varphi$ : la norme ne dépend que de $r$. Donc $\vec E(M) = E(r)\,\vec u_r$ et Gauss est utilisable.` },
              { p: String.raw`Surface de Gauss : la sphère de centre $O$ et de rayon $r$, qui passe par $M$. Le champ y est parallèle à la normale $\vec u_r$ et de norme constante.` },
              { f: String.raw`\Phi = \oiint E(r)\,r^2\sin\theta\,d\theta\,d\varphi = E(r)\times 4\pi r^2` },
            ],
            crit: String.raw`$\vec E = E(r)\,\vec u_r$ justifié (0,5) ; sphère de rayon $r$ et flux $E(r)\,4\pi r^2$ (0,5).`,
          },
          {
            q: String.raw`Exprime la constante $A$ en fonction de $Q$ et $R$. Quelle est son unité ?`,
            pts: 1,
            corr: [
              { p: String.raw`On calcule la charge totale du modèle. La densité ne dépend que de $r$ : on peut intégrer par coquilles de volume $4\pi r^2\,dr$.` },
              { f: String.raw`Q = \int_0^R A\,r\;4\pi r^2\,dr = 4\pi A\,\frac{R^4}{4} = \pi A R^4 \qquad\Longrightarrow\qquad A = \frac{Q}{\pi R^4}` },
              { p: String.raw`Unité : $\rho = A\,r$ est en $\mathrm{C\cdot m^{-3}}$, donc $A$ est en $\mathrm{C\cdot m^{-4}}$. C'est cohérent avec $\dfrac{Q}{\pi R^4}$.` },
            ],
            crit: String.raw`$Q = \pi A R^4$ (0,5) ; $A = \frac{Q}{\pi R^4}$ en $\mathrm{C\cdot m^{-4}}$ (0,5).`,
          },
          {
            q: String.raw`Détermine $\vec E(M)$ pour $r \lt R$, en fonction de $A$ puis en fonction de $Q$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La sphère de Gauss de rayon $r \lt R$ contient la charge située entre $0$ et $r$ :` },
              { f: String.raw`Q_{\text{int}} = \int_0^r A\,r'\;4\pi r'^2\,dr' = \pi A\,r^4` },
              { f: String.raw`E(r)\,4\pi r^2 = \frac{\pi A\,r^4}{\varepsilon_0} \qquad\Longrightarrow\qquad \vec E(M) = \frac{A\,r^2}{4\varepsilon_0}\,\vec u_r = \frac{Q\,r^2}{4\pi\varepsilon_0 R^4}\,\vec u_r` },
              { warn: String.raw`$Q_{\text{int}}$ n'est ni $Q$ (toute la boule n'est pas dans la surface), ni $A\,r\times\frac43\pi r^3$ (densité non uniforme).` },
            ],
            crit: String.raw`$Q_{\text{int}} = \pi A r^4$ (0,5) ; $E = \frac{A r^2}{4\varepsilon_0}$ (0,5) ; écriture en fonction de $Q$ (0,5).`,
          },
          {
            q: String.raw`Détermine $\vec E(M)$ pour $r \gt R$. Vérifie la continuité en $r = R$ et trace l'allure de $E(r)$.`,
            pts: 1,
            corr: [
              { p: String.raw`Pour $r \gt R$, la sphère de Gauss contient toute la boule : $Q_{\text{int}} = Q$.` },
              { f: String.raw`E(r)\,4\pi r^2 = \frac{Q}{\varepsilon_0} \qquad\Longrightarrow\qquad \vec E(M) = \frac{Q}{4\pi\varepsilon_0\,r^2}\,\vec u_r` },
              { p: String.raw`À l'extérieur, la boule crée le même champ qu'une charge ponctuelle $Q$ placée en $O$. En $r = R$, les deux expressions donnent $\dfrac{Q}{4\pi\varepsilon_0 R^2}$ : le champ est continu (distribution volumique).` },
              { svg: FIG_ER, cap: String.raw`Le champ croît en $r^2$ dans la boule, atteint son maximum à la surface, puis décroît en $\frac{1}{r^2}$.` },
            ],
            crit: String.raw`Champ extérieur et continuité (0,5) ; allure correcte avec le maximum en $r = R$ (0,5).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'em-td2',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1:', page: 1, lvl: 1,
          why: String.raw`Tu sais donner la direction et les variables du champ pour toutes les distributions classiques, et repérer ce qui change quand la densité dépend de $\theta$.` },
        { ref: String.raw`Exercice 9`, find: 'Exercice 9 : Champ crée par un plan infini uniformément chargé', page: 5, lvl: 1,
          why: String.raw`Tu sais dérouler la méthode de Gauss complète sur le plan infini, avec la surface qui traverse le plan et $E(z) = -E(-z)$.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3 :', page: 2, lvl: 2,
          why: String.raw`Tu sais mener un calcul direct de Coulomb sur l'axe d'un disque, justifier que Gauss ne marche pas, et retrouver la charge ponctuelle et le plan infini aux limites.` },
        { ref: String.raw`Exercice 10`, find: 'Exercice 10 : Champ créé par deux cylindres infinis co-axiaux', page: 5, lvl: 2,
          why: String.raw`Tu sais appliquer Gauss zone par zone en cylindrique, avec des charges en surface et en volume, en ne changeant que $Q_{\text{int}}$.` },
        { ref: String.raw`TD2 bis, exercice 1`, doc: 'em-td2bis', find: 'Exercice 1: Champs crées par des sphères chargées.', page: 1, lvl: 2,
          why: String.raw`Tu sais appliquer Gauss en sphérique avec une densité non uniforme et relier la constante du modèle à la charge totale $Q$.` },
        { ref: String.raw`TD2 bis, exercice 3 (annale DS1 2017-2018)`, doc: 'em-td2bis', find: 'Exercice 3: Annale DS1 2017-2018', page: 2, lvl: 3,
          why: String.raw`Un vrai sujet de DS : câble coaxial à quatre zones, résultats à démontrer et condition d'annulation du champ extérieur.` },
      ],
    },
  },
};

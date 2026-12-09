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

export default {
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

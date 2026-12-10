// Détail pas à pas du DS blanc elec-td3 (diodes : état, droite de charge, écrêtage, redressement).

// ---------- outils de dessin (repris du sujet) ----------
const AC = 'var(--acc)', SUN = 'var(--sun)';
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const B = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="start" fill="currentColor" stroke="none" font-size="13" font-weight="bold">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const WC = (c, ...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}" stroke="${c}"/>`;
const dash = (x1, y1, x2, y2, c = 'currentColor') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-dasharray="5 4"/>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="none"/>`;
const pin = (x, y) => `<circle cx="${x}" cy="${y}" r="3"/>`;
const gnd = (x, y) => `<path d="M${x - 11} ${y} L${x + 11} ${y} M${x - 7} ${y + 5} L${x + 7} ${y + 5} M${x - 3} ${y + 10} L${x + 3} ${y + 10}"/>`;
const rh = (x, y) => `<rect x="${x - 22}" y="${y - 8}" width="44" height="16"/>`;
const rv = (x, y) => `<rect x="${x - 8}" y="${y - 22}" width="16" height="44"/>`;
const dio = (x, y, d) => {
  const s = d === 'r' || d === 'd' ? 1 : -1;
  return d === 'r' || d === 'l'
    ? `<path d="M${x - 9 * s} ${y - 9} L${x - 9 * s} ${y + 9} L${x + 9 * s} ${y} Z M${x + 9 * s} ${y - 9} L${x + 9 * s} ${y + 9}"/>`
    : `<path d="M${x - 9} ${y - 9 * s} L${x + 9} ${y - 9 * s} L${x} ${y + 9 * s} Z M${x - 9} ${y + 9 * s} L${x + 9} ${y + 9 * s}"/>`;
};
/** Source de tension verticale (bornes en y - 4 et y + 4), grande plaque = borne +. */
const bat = (x, y, plusTop = true) => {
  const s = plusTop ? -1 : 1;
  return `<path d="M${x - 13} ${y + 4 * s} L${x + 13} ${y + 4 * s} M${x - 6} ${y - 4 * s} L${x + 6} ${y - 4 * s}"/>${T(x + 22, y + 4 * s + (plusTop ? -3 : 12), '+')}`;
};
/** Source de tension horizontale (bornes en x - 4 et x + 4), grande plaque = borne +, à gauche par défaut. */
const bath = (x, y, plusLeft = true) => {
  const s = plusLeft ? 1 : -1;
  return `<path d="M${x - 4 * s} ${y - 13} L${x - 4 * s} ${y + 13} M${x + 4 * s} ${y - 6} L${x + 4 * s} ${y + 6}"/>${T(x - 13 * s, y - 9, '+')}`;
};
/** Interrupteur ouvert vertical (bornes en y - 9 et y + 9) ou horizontal (bornes en x - 9 et x + 9). */
const swv = (x, y) => `<circle cx="${x}" cy="${y - 9}" r="2.5"/><circle cx="${x}" cy="${y + 9}" r="2.5"/><path d="M${x} ${y + 7} L${x + 11} ${y - 7}"/>`;
const swh = (x, y) => `<circle cx="${x - 9}" cy="${y}" r="2.5"/><circle cx="${x + 9}" cy="${y}" r="2.5"/><path d="M${x - 7} ${y} L${x + 7} ${y - 11}"/>`;
const src = (x, y) => `<circle cx="${x}" cy="${y}" r="16"/>${T(x, y - 2, '+')}${T(x, y + 12, '−')}`;
const arrow = (x1, y1, x2, y2, c = 'currentColor') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (da) => `${(x2 - 8 * Math.cos(a + da)).toFixed(1)} ${(y2 - 8 * Math.sin(a + da)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.45)} L${x2} ${y2} L${p(-0.45)}" stroke="${c}"/>`;
};
const cur = (x, y, d) => {
  const [dx, dy] = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] }[d];
  return arrow(x - 5 * dx, y - 5 * dy, x + 5 * dx, y + 5 * dy, AC);
};
const aop = (x, y) => `<path d="M${x} ${y - 35} L${x} ${y + 35} L${x + 60} ${y} Z"/>${T(x + 11, y - 11, '+')}${T(x + 11, y + 19, '−')}`;
const sh = (dx, body) => `<g transform="translate(${dx} 0)">${body}</g>`;

// ---------- exercice 1 : LED derrière un pont diviseur ----------
const L_R1 = `${it('R', '1')} = 300 Ω`, L_R2 = `${it('R', '2')} = 600 Ω`, L_R3 = `${it('R', '3')} = 200 Ω`;
const S_LED_B = svg(560, 240,
  bat(70, 135) + W([70, 131], [70, 60], [128, 60]) + rh(150, 60) + W([172, 60], [298, 60]) + rh(320, 60) + W([342, 60], [430, 60], [430, 114])
  + swv(430, 125) + W([430, 136], [430, 205]) + W([240, 60], [240, 103]) + rv(240, 125) + W([240, 147], [240, 205])
  + W([70, 139], [70, 205], [430, 205]) + W([240, 205], [240, 215]) + gnd(240, 215) + dot(240, 60) + dot(240, 205)
  + T(52, 139, `${it('E')} = 9 V`, 'end') + T(150, 42, L_R1) + T(320, 42, L_R3) + T(256, 130, L_R2, 'start') + T(240, 48, 'A')
  + cur(205, 60, 'r') + cur(240, 88, 'd') + T(228, 92, it('i'), 'end', AC)
  + T(330, 86, '0 V : aucun courant', 'middle', AC)
  + T(416, 166, 'LED bloquée', 'end') + T(416, 184, `${it('i', 'D')} = 0`, 'end')
  + arrow(462, 142, 462, 108, SUN) + T(472, 130, `${it('u', 'D')} = ${it('V', 'A')}`, 'start', SUN));
const S_RTH = svg(560, 240,
  WC(SUN, [70, 60], [70, 205]) + W([70, 60], [128, 60]) + rh(150, 60) + W([172, 60], [298, 60]) + rh(320, 60) + W([342, 60], [430, 60], [430, 105]) + pin(430, 108)
  + pin(430, 160) + W([430, 163], [430, 205]) + W([240, 60], [240, 103]) + rv(240, 125) + W([240, 147], [240, 205]) + W([70, 205], [430, 205]) + dot(240, 60) + dot(240, 205)
  + T(82, 128, `${it('E')} éteinte :`, 'start', SUN) + T(82, 146, 'un fil', 'start', SUN)
  + T(150, 42, L_R1) + T(320, 42, L_R3) + T(256, 130, L_R2, 'start')
  + arrow(500, 134, 446, 134, SUN) + T(508, 128, it('R', 'th'), 'start', SUN) + T(508, 146, 'vue d\'ici', 'start', SUN));
const S_TH = (model) => svg(500, 240,
  bat(110, 135) + W([110, 131], [110, 60], [218, 60]) + rh(240, 60) + W([262, 60], [400, 60], [400, model ? 78 : 116])
  + (model
    ? rv(400, 100) + W([400, 122], [400, 146]) + bat(400, 150) + W([400, 154], [400, 205])
      + T(384, 104, `${it('r')} = 20 Ω`, 'end') + T(380, 160, `${it('V', 'S')} = 1,8 V`, 'end')
      + arrow(450, 160, 450, 74, SUN) + T(460, 122, it('u', 'D'), 'start', SUN)
    : dio(400, 125, 'd') + W([400, 134], [400, 205]) + T(384, 129, 'LED', 'end')
      + arrow(450, 148, 450, 102, SUN) + T(460, 130, it('u', 'D'), 'start', SUN))
  + W([110, 139], [110, 205], [400, 205])
  + T(92, 139, `${it('E', 'th')} = 6 V`, 'end') + T(240, 42, `${it('R', 'th')} = 400 Ω`)
  + cur(330, 60, 'r') + T(330, 48, it('i', 'D'), 'middle', AC)
  + arrow(265, 84, 215, 84, SUN) + T(240, 102, `${it('R', 'th')} ${it('i', 'D')}`, 'middle', SUN));
const GX = (u) => 70 + 65 * u, GY = (i) => 240 - 12.5 * i;
const G_AXES = arrow(60, 240, 498, 240) + arrow(70, 250, 70, 24)
  + [1, 2, 3, 4, 5, 6].map((u) => W([GX(u), 237], [GX(u), 243]) + T(GX(u), 258, String(u))).join('')
  + [5, 10, 15].map((i) => W([67, GY(i)], [73, GY(i)]) + T(60, GY(i) + 4, String(i), 'end')).join('')
  + T(506, 244, `${it('u', 'D')} (V)`, 'start') + T(82, 30, `${it('i', 'D')} (mA)`, 'start');
const S_DC = svg(560, 280,
  G_AXES + W([GX(0), GY(15)], [GX(6), GY(0)])
  + dot(GX(0), GY(15), SUN) + T(84, GY(15) + 2, `${it('u', 'D')} = 0 : 15 mA`, 'start', SUN)
  + dot(GX(6), GY(0), SUN) + T(440, 196, `${it('i', 'D')} = 0 : 6 V`, 'middle', SUN)
  + T(GX(3) + 12, GY(7.5) - 6, `pente −1/${it('R', 'th')}`, 'start'));
const S_Q2 = svg(560, 280,
  G_AXES + W([GX(0), GY(15)], [GX(6), GY(0)]) + T(GX(4.1), GY(6.6), `${it('R', '3')} = 200 Ω`, 'start')
  + dash(GX(0), GY(6 / 0.82), GX(6), GY(0)) + T(80, GY(6 / 0.82) - 9, `${it('R', '3')} = 620 Ω`, 'start')
  + `<path d="M${GX(0)} ${GY(0)} L${GX(1.8)} ${GY(0)} L${GX(2.12)} ${GY(16)}" stroke="${AC}"/>` + T(GX(2.2), GY(15.2), 'caractéristique de la LED', 'start', AC)
  + dash(GX(2), GY(10), GX(0), GY(10), SUN) + dot(GX(2), GY(10), SUN) + T(GX(2) + 10, GY(10) - 6, 'Q (2,0 V ; 10 mA)', 'start', SUN)
  + dash(GX(1.9), GY(5), GX(0), GY(5), SUN) + dot(GX(1.9), GY(5), SUN) + T(GX(1.9) - 10, GY(5) + 18, 'Q′ (1,9 V ; 5 mA)', 'end', SUN));

const EXO1 = {
  '0.0': [
    { t: String.raw`La méthode : supposer un état, calculer, vérifier`,
      b: [
        { p: String.raw`On ne devine pas l'état d'une diode, on le prouve par l'absurde. Tu supposes un état, tu remplaces la diode par le schéma qui va avec, tu calcules, puis tu regardes si le résultat respecte la condition de cet état.` },
        { list: [
          String.raw`Hypothèse bloquée : interrupteur ouvert, $i_D = 0$. À vérifier : $u_D \lt V_S$.`,
          String.raw`Hypothèse passante : modèle du cours à la place de la diode. À vérifier : $i_D \gt 0$ (courant de l'anode vers la cathode).`,
        ] },
        { p: String.raw`L'énoncé demande de montrer que la LED est passante : on suppose donc le contraire (bloquée) et on cherche la contradiction.` },
      ] },
    { t: String.raw`Redessiner le circuit avec la LED remplacée par un interrupteur ouvert`,
      b: [
        { svg: S_LED_B, cap: String.raw`Hypothèse LED bloquée : la branche de droite est coupée, le courant $i$ ne circule que dans $R_1$ puis $R_2$` },
        { p: String.raw`Branche coupée : $i_D = 0$. Or $R_3$ est dans cette branche, elle est donc traversée par un courant nul. Loi d'Ohm : sa tension vaut $R_3 \times 0 = 0\ \mathrm{V}$. Ses deux bornes sont au même potentiel, donc l'anode de la LED est au potentiel $V_A$.` },
        { p: String.raw`La cathode est à la masse ($0\ \mathrm{V}$). Donc $u_D = V_A - 0 = V_A$.` },
      ] },
    { t: String.raw`Calculer $V_A$ avec le pont diviseur`,
      b: [
        { p: String.raw`Comme rien ne part vers la droite au nœud A, le même courant traverse $R_1$ et $R_2$ : elles sont en série. C'est la condition pour appliquer le pont diviseur. $V_A$ est la tension aux bornes de $R_2$ (celle qui touche la masse).` },
        { f: String.raw`V_A = E\,\frac{R_2}{R_1 + R_2} = 9\times\frac{600}{300 + 600} = 9\times\frac{600}{900}` },
        { f: String.raw`\frac{600}{900} = \frac{2}{3} \quad\Rightarrow\quad V_A = 9\times\frac{2}{3} = 6\ \mathrm{V}`, n: String.raw`Donc, si la LED était bloquée, on aurait $u_D = 6\ \mathrm{V}$.` },
      ] },
    { t: String.raw`Comparer au seuil et conclure`,
      b: [
        { p: String.raw`Une diode bloquée doit avoir $u_D \lt V_S$, soit ici $u_D \lt 1{,}8\ \mathrm{V}$. On trouve $6\ \mathrm{V}$, qui est plus grand que $1{,}8\ \mathrm{V}$. La condition n'est pas respectée : l'hypothèse est fausse.` },
        { p: String.raw`Il ne reste qu'un état possible : la LED est passante.` },
        { warn: String.raw`Les $6\ \mathrm{V}$ ne sont pas la vraie tension de la LED. C'est une valeur fictive, calculée dans une hypothèse fausse. La vraie valeur ($2{,}0\ \mathrm{V}$) se calcule à la question 4, avec le modèle passant.` },
      ] },
  ],
  '0.1': [
    { t: String.raw`Ce qu'on cherche : un circuit à une seule maille`,
      b: [
        { p: String.raw`Rappel du cours : quand il y a plusieurs résistances autour de la diode, on remplace tout ce que « voit » la diode par un générateur de Thévenin, une source $E_{th}$ en série avec une résistance $R_{th}$. Il ne reste alors qu'une maille, et la droite de charge s'écrit directement.` },
        { p: String.raw`Première chose à faire : enlever la LED. Les deux bornes laissées libres sont les bornes « vues par la LED ». On calcule $E_{th}$ et $R_{th}$ entre ces deux bornes.` },
      ] },
    { t: String.raw`$E_{th}$ : la tension entre les bornes quand rien n'y est branché`,
      b: [
        { p: String.raw`LED retirée, les bornes sont en l'air : on est exactement dans la situation du schéma de la question 1 (branche de droite ouverte). Aucun courant dans $R_3$, donc $0\ \mathrm{V}$ à ses bornes, et la borne du haut est au potentiel $V_A$.` },
        { f: String.raw`E_{th} = V_A = E\,\frac{R_2}{R_1 + R_2} = 9\times\frac{2}{3} = 6\ \mathrm{V}` },
      ] },
    { t: String.raw`$R_{th}$ : éteindre la source, puis regarder depuis les bornes`,
      b: [
        { p: String.raw`Éteindre une source de tension, c'est imposer $0\ \mathrm{V}$ entre ses bornes : on la remplace par un fil. Ensuite on se place aux bornes de la LED et on cherche la résistance équivalente de ce qu'on voit.` },
        { svg: S_RTH, cap: String.raw`Source éteinte : $R_1$ et $R_2$ ont leurs deux extrémités communes (le point A et la masse), elles sont en parallèle` },
        { p: String.raw`En partant de la borne du haut : on traverse d'abord $R_3$ (passage obligé, donc en série), puis on arrive en A. De A à la masse, deux chemins : par $R_2$ directement, ou par $R_1$ puis le fil. Deux chemins entre les deux mêmes points : $R_1$ et $R_2$ sont en parallèle.` },
      ] },
    { t: String.raw`Le calcul de $R_{th}$, à la main`,
      b: [
        { f: String.raw`R_1 \parallel R_2 = \frac{R_1\,R_2}{R_1 + R_2} = \frac{300\times 600}{900}` },
        { f: String.raw`\frac{300\times 600}{900} = 300\times\frac{600}{900} = 300\times\frac{2}{3} = 200\ \Omega`, n: String.raw`Contrôle : le résultat d'un parallèle est toujours plus petit que la plus petite des deux résistances ($200$ est bien inférieur à $300$).` },
        { f: String.raw`R_{th} = R_3 + (R_1 \parallel R_2) = 200 + 200 = 400\ \Omega` },
      ] },
    { t: String.raw`Pourquoi $R_3$ compte dans $R_{th}$ et pas dans $E_{th}$`,
      b: [
        { p: String.raw`Pour $E_{th}$, les bornes sont ouvertes : $R_3$ n'est parcourue par aucun courant, elle ne fait chuter aucune tension. Pour $R_{th}$, on imagine un courant qui entre par les bornes : il est obligé de traverser $R_3$.` },
        { warn: String.raw`Erreur classique : mettre $R_3$ dans le pont diviseur (écrire $R_2/(R_1 + R_2 + R_3)$), ou l'oublier dans $R_{th}$ et répondre $200\ \Omega$.` },
      ] },
  ],
  '0.2': [
    { t: String.raw`Redessiner le circuit équivalent et flécher les tensions`,
      b: [
        { svg: S_TH(false), cap: String.raw`Circuit équivalent : $E_{th}$, $R_{th}$ et la LED en série, parcourus par le même courant $i_D$` },
        { p: String.raw`La droite de charge, c'est « ce que le circuit impose » à la diode : une relation entre $i_D$ et $u_D$ qui vient de la loi des mailles, sans rien supposer sur la diode elle-même.` },
      ] },
    { t: String.raw`Écrire la loi des mailles`,
      b: [
        { p: String.raw`On fait le tour de la maille : la source fournit $E_{th}$, et cette tension se répartit entre la résistance (loi d'Ohm : $R_{th}\,i_D$) et la LED ($u_D$).` },
        { f: String.raw`E_{th} = R_{th}\,i_D + u_D` },
      ] },
    { t: String.raw`Isoler $i_D$ pour obtenir la forme $a\,u_D + b$`,
      b: [
        { f: String.raw`R_{th}\,i_D = E_{th} - u_D`, n: String.raw`On passe $u_D$ de l'autre côté.` },
        { f: String.raw`i_D = \frac{E_{th} - u_D}{R_{th}} = -\frac{1}{R_{th}}\,u_D + \frac{E_{th}}{R_{th}}`, n: String.raw`On divise par $R_{th}$ et on sépare les deux termes.` },
        { p: String.raw`On lit : $a = -\dfrac{1}{R_{th}} = -\dfrac{1}{400\ \Omega}$ (pente négative : plus la LED prend de tension, moins il en reste pour pousser le courant) et $b = \dfrac{E_{th}}{R_{th}}$.` },
        { f: String.raw`b = \frac{6}{400} = \frac{1{,}5}{100} = 0{,}015\ \mathrm{A} = 15\ \mathrm{mA}` },
      ] },
    { t: String.raw`Les deux points particuliers`,
      b: [
        { list: [
          String.raw`$u_D = 0$ dans l'équation : $i_D = b = \dfrac{E_{th}}{R_{th}} = 15\ \mathrm{mA}$. C'est le courant si la LED était un simple fil.`,
          String.raw`$i_D = 0$ dans la loi des mailles : $E_{th} = 0 + u_D$, donc $u_D = E_{th} = 6\ \mathrm{V}$. C'est la tension à vide (celle de la question 1).`,
        ] },
        { svg: S_DC, cap: String.raw`La droite de charge passe par $(0\ ;\ 15\ \mathrm{mA})$ et $(6\ \mathrm{V}\ ;\ 0)$` },
        { p: String.raw`Astuce d'unités du cours : des volts divisés par des kilo-ohms donnent des milliampères. Avec $R_{th} = 0{,}4\ \mathrm{k\Omega}$ : $i_D = 15 - \dfrac{u_D}{0{,}4}$, avec $i_D$ en mA et $u_D$ en V.` },
      ] },
  ],
  '0.3': [
    { t: String.raw`Deux conditions à vérifier en même temps`,
      b: [
        { p: String.raw`Le point de fonctionnement Q est le couple ($u_D$, $i_D$) qui respecte à la fois ce que le circuit impose (la droite de charge, question 3) et ce que la LED impose (sa caractéristique). Deux équations, deux inconnues.` },
        { p: String.raw`La LED est passante (question 1) et l'énoncé donne le modèle réel. Rappel du cours : une diode réelle passante se remplace par une source $V_S$ en série avec une résistance $r$, donc $u_D = V_S + r\,i_D$.` },
      ] },
    { t: String.raw`Remplacer la LED par son modèle`,
      b: [
        { svg: S_TH(true), cap: String.raw`LED passante, modèle réel : une source $V_S$ (borne $+$ côté anode) en série avec $r$` },
        { p: String.raw`Tout est en série : un seul courant $i_D$ traverse $R_{th}$, $r$ et la source $V_S$.` },
      ] },
    { t: String.raw`Loi des mailles, puis isoler $i_D$`,
      b: [
        { f: String.raw`E_{th} = R_{th}\,i_D + \underbrace{V_S + r\,i_D}_{u_D}` },
        { f: String.raw`E_{th} - V_S = (R_{th} + r)\,i_D`, n: String.raw`On regroupe les termes en $i_D$ à droite.` },
        { f: String.raw`i_D = \frac{E_{th} - V_S}{R_{th} + r}`, n: String.raw`À lire ainsi : la tension qui reste une fois le seuil franchi, divisée par toutes les résistances de la maille.` },
      ] },
    { t: String.raw`Application numérique à la main`,
      b: [
        { f: String.raw`i_D = \frac{6 - 1{,}8}{400 + 20} = \frac{4{,}2}{420}` },
        { f: String.raw`\frac{4{,}2}{420} = \frac{4{,}2}{4{,}2\times 100} = \frac{1}{100} = 0{,}010\ \mathrm{A} = 10\ \mathrm{mA}`, n: String.raw`$420 = 4{,}2\times 100$ : la fraction se simplifie toute seule.` },
        { f: String.raw`u_D = V_S + r\,i_D = 1{,}8 + 20\times 0{,}010 = 1{,}8 + 0{,}2 = 2{,}0\ \mathrm{V}` },
      ] },
    { t: String.raw`Contrôles`,
      b: [
        { list: [
          String.raw`Hypothèse passante : $i_D = 10\ \mathrm{mA}$ est positif, c'est cohérent.`,
          String.raw`Droite de charge : $i_D = 15 - \dfrac{2{,}0}{0{,}4} = 15 - 5 = 10\ \mathrm{mA}$. Le point est bien sur la droite.`,
          String.raw`Ordre de grandeur : $u_D$ est un peu au-dessus du seuil ($2{,}0\ \mathrm{V}$ pour $V_S = 1{,}8\ \mathrm{V}$), et $i_D$ est inférieur aux $15\ \mathrm{mA}$ du point $u_D = 0$. Normal.`,
        ] },
        { p: String.raw`Sur le graphique de la correction, Q est le croisement de la droite de charge et de la caractéristique (plate jusqu'à $1{,}8\ \mathrm{V}$, puis une droite très raide de pente $1/r$).` },
        { warn: String.raw`Avec le modèle parfait (sans $r$), tu trouverais $4{,}2/400 = 10{,}5\ \mathrm{mA}$. L'énoncé donne $r$ : il faut la mettre au dénominateur.` },
      ] },
  ],
  '0.4': [
    { t: String.raw`Ce qui change et ce qui ne change pas quand on modifie $R_3$`,
      b: [
        { list: [
          String.raw`$E_{th} = 6\ \mathrm{V}$ ne change pas : c'est le pont $R_1$, $R_2$ à vide, où $R_3$ n'intervient pas (question 2).`,
          String.raw`La partie $R_1 \parallel R_2 = 200\ \Omega$ ne change pas non plus.`,
          String.raw`Seule $R_{th} = R_3 + 200\ \Omega$ change. La LED reste passante ($5\ \mathrm{mA}$ n'est pas nul), donc son modèle $V_S$, $r$ reste valable.`,
        ] },
        { p: String.raw`On repart donc de la même loi des mailles qu'à la question 4, mais cette fois $i_D$ est connu et c'est la résistance qu'on cherche.` },
      ] },
    { t: String.raw`Isoler la résistance totale de la maille`,
      b: [
        { f: String.raw`E_{th} - V_S = (R_{th} + r)\,i_D \quad\Rightarrow\quad R_{th} + r = \frac{E_{th} - V_S}{i_D}` },
        { f: String.raw`R_{th} + r = \frac{4{,}2}{5\cdot 10^{-3}} = \frac{4{,}2}{5}\times 10^{3} = 0{,}84\times 10^{3} = 840\ \Omega`, n: String.raw`À la main : $4{,}2/5 = 8{,}4/10 = 0{,}84$, et diviser par $10^{-3}$ revient à multiplier par $10^{3}$.` },
        { p: String.raw`Contrôle rapide : on veut un courant deux fois plus petit qu'avant ($5$ au lieu de $10\ \mathrm{mA}$) avec la même tension $4{,}2\ \mathrm{V}$. Il faut une résistance totale deux fois plus grande : $2\times 420 = 840\ \Omega$.` },
      ] },
    { t: String.raw`Retirer ce qui est déjà dans la maille pour trouver $R_3$`,
      b: [
        { p: String.raw`Les $840\ \Omega$ sont la somme de trois morceaux : $R_3$, les $200\ \Omega$ du pont ($R_1 \parallel R_2$) et les $20\ \Omega$ de $r$.` },
        { f: String.raw`R_3 + 200 + 20 = 840 \quad\Rightarrow\quad R_3 = 840 - 220 = 620\ \Omega` },
        { warn: String.raw`Si tu oublies $r$, tu trouves $640\ \Omega$. Si tu oublies les $200\ \Omega$ du pont, tu trouves $820\ \Omega$. Les deux sont faux.` },
      ] },
    { t: String.raw`Vérifier avec le nouveau point de fonctionnement`,
      b: [
        { p: String.raw`Avec $R_3 = 620\ \Omega$ : $R_{th} = 820\ \Omega$, et $u_D = V_S + r\,i_D = 1{,}8 + 20\times 0{,}005 = 1{,}9\ \mathrm{V}$. Sur la nouvelle droite de charge : $i_D = \dfrac{6 - 1{,}9}{820} = \dfrac{4{,}1}{820} = \dfrac{1}{200} = 5\ \mathrm{mA}$. C'est bon.` },
        { svg: S_Q2, cap: String.raw`Augmenter $R_3$ fait pivoter la droite de charge autour du point $(6\ \mathrm{V}\ ;\ 0)$ : le point de fonctionnement descend de Q à Q′ le long de la caractéristique` },
      ] },
  ],
};

// ---------- exercice 2 : quatre circuits à diodes ----------
const S_A = svg(360, 215, sh(60,
  bat(75, 135) + W([75, 131], [75, 60], [108, 60]) + bath(112, 60) + W([116, 60], [184, 60]) + bath(188, 60) + W([192, 60], [215, 60], [215, 103])
  + rv(215, 125) + W([215, 147], [215, 195]) + gnd(215, 195) + W([75, 139], [75, 195]) + gnd(75, 195)
  + T(57, 139, `${it('E')} = 6 V`, 'end') + T(112, 34, '0,7 V') + T(188, 34, '0,7 V') + cur(150, 60, 'r') + T(150, 82, it('i'), 'middle', AC)
  + T(200, 122, it('R'), 'end') + T(200, 139, '2,3 kΩ', 'end') + arrow(240, 147, 240, 103, SUN) + T(250, 130, `${it('S')} = ${it('R')}${it('i')}`, 'start', SUN)));
const S_B = (pass) => svg(360, 215, sh(40,
  bat(75, 135) + W([75, 131], [75, 60], [103, 60]) + rh(125, 60) + W([147, 60], [pass ? 181 : 176, 60])
  + (pass ? bath(185, 60) + W([189, 60], [220, 60], [220, 103]) + T(185, 34, '0,7 V') + cur(162, 60, 'r') + T(162, 82, it('i'), 'middle', AC)
    : swh(185, 60) + W([194, 60], [220, 60], [220, 103]) + T(125, 84, `${it('i')} = 0`, 'middle', AC) + T(166, 84, '3 V', 'middle', SUN) + T(230, 72, '5 V', 'start', SUN)
      + arrow(203, 36, 167, 36, SUN) + T(190, 18, `${it('u', 'D')} = −2 V`, 'middle', SUN))
  + rv(220, 125) + W([220, 147], [220, 186]) + pin(220, 189) + W([75, 139], [75, 195]) + gnd(75, 195)
  + T(57, 139, `${it('E')} = 3 V`, 'end') + T(pass ? 125 : 112, 42, `${it('R', '1')} = 1 kΩ`) + T(205, 130, `${it('R', '2')} = 2 kΩ`, 'end') + T(232, 194, '+5 V', 'start')));
const S_C = svg(380, 225, sh(30,
  bat(80, 150) + W([80, 146], [80, 55], [156, 55]) + swh(165, 55) + W([174, 55], [250, 55], [250, 128])
  + bat(145, 165) + W([145, 161], [145, 100], [191, 100]) + bath(195, 100) + W([199, 100], [250, 100]) + dot(250, 100)
  + rv(250, 150) + W([250, 172], [250, 205]) + gnd(250, 205) + W([80, 154], [80, 205]) + gnd(80, 205) + W([145, 169], [145, 205]) + gnd(145, 205)
  + T(62, 154, `${it('E', '1')} = 3 V`, 'end') + T(160, 192, `${it('E', '2')} = 5 V`, 'start')
  + T(165, 34, `${it('D', '1')} bloquée`) + T(110, 48, '3 V', 'middle', SUN) + T(133, 96, '5 V', 'end', SUN) + T(200, 132, '0,7 V')
  + T(260, 92, 'A : 4,3 V', 'start', SUN) + cur(250, 117, 'd') + T(262, 121, it('i'), 'start', AC)
  + T(236, 150, it('R'), 'end') + T(236, 167, '4,3 kΩ', 'end') + arrow(280, 172, 280, 128, SUN) + T(289, 155, it('S'), 'start', SUN)));
const S_D = svg(400, 225, sh(-280,
  bat(375, 135) + W([375, 131], [375, 60], [403, 60]) + rh(425, 60) + W([447, 60], [555, 60], [555, 121]) + dot(480, 60)
  + W([480, 60], [480, 114]) + swv(480, 125) + W([480, 136], [480, 195]) + gnd(480, 195) + bat(555, 125) + W([555, 129], [555, 195]) + gnd(555, 195)
  + W([375, 139], [375, 195]) + gnd(375, 195)
  + T(357, 139, `${it('E')} = 5 V`, 'end') + T(425, 42, `${it('R')} = 1 kΩ`) + cur(463, 60, 'r') + T(463, 80, it('i'), 'middle', AC)
  + T(470, 104, `${it('i', '1')} = 0`, 'end', AC) + cur(555, 95, 'd') + T(545, 99, it('i', '2'), 'end', AC)
  + T(466, 152, `${it('D', '1')} (Si)`, 'end') + T(466, 169, 'bloquée', 'end') + T(541, 152, '0,3 V', 'end') + T(541, 169, `${it('D', '2')} (Ge)`, 'end')
  + arrow(602, 190, 602, 66, SUN) + T(610, 132, `${it('S')} = 0,3 V`, 'start', SUN)));

const EXO2 = {
  '1.0': [
    { t: String.raw`Choisir l'hypothèse et le modèle`,
      b: [
        { p: String.raw`L'énoncé dit « diodes parfaites » : dans ce cours, cela veut dire avec seuil. Passante, une diode parfaite se remplace par une source de tension $V_S = 0{,}7\ \mathrm{V}$ (borne $+$ côté anode). Bloquée, c'est un interrupteur ouvert.` },
        { p: String.raw`Les deux diodes sont en série : le même courant les traverse, elles sont donc dans le même état. La source de $6\ \mathrm{V}$ pousse le courant dans le sens des flèches des diodes. Hypothèse naturelle : les deux sont passantes.` },
      ] },
    { t: String.raw`Redessiner le circuit avec les deux sources de $0{,}7\ \mathrm{V}$`,
      b: [
        { svg: S_A, cap: String.raw`Hypothèse $D_1$ et $D_2$ passantes : chaque diode devient une source de $0{,}7\ \mathrm{V}$ qui s'oppose à $E$` },
        { p: String.raw`Loi des mailles : la tension $E$ se répartit entre les deux diodes et la résistance.` },
        { f: String.raw`E = V_S + V_S + R\,i` },
      ] },
    { t: String.raw`Isoler $i$, puis calculer à la main`,
      b: [
        { f: String.raw`R\,i = E - 2\,V_S = 6 - 1{,}4 = 4{,}6\ \mathrm{V}`, n: String.raw`C'est déjà la réponse pour $S$, puisque $S = R\,i$ est la tension aux bornes de $R$.` },
        { f: String.raw`i = \frac{4{,}6\ \mathrm{V}}{2{,}3\ \mathrm{k\Omega}} = 2\ \mathrm{mA}`, n: String.raw`$4{,}6 = 2\times 2{,}3$, et des volts divisés par des kilo-ohms donnent des milliampères.` },
      ] },
    { t: String.raw`Vérifier l'hypothèse`,
      b: [
        { p: String.raw`Hypothèse passante : il faut un courant positif dans le sens anode vers cathode. On trouve $i = +2\ \mathrm{mA}$ dans le sens de la flèche, qui est bien ce sens-là pour les deux diodes. L'hypothèse est validée.` },
        { warn: String.raw`Deux diodes en série : deux seuils à retirer. Avec un seul seuil tu trouverais $5{,}3\ \mathrm{V}$ pour $S$, ce qui est faux.` },
      ] },
  ],
  '1.1': [
    { t: String.raw`Premier temps : supposer la diode passante`,
      b: [
        { svg: S_B(true), cap: String.raw`Hypothèse passante : la diode devient une source de $0{,}7\ \mathrm{V}$` },
        { p: String.raw`Attention, le bas de $R_2$ n'est pas à la masse : il est relié à une borne au potentiel $+5\ \mathrm{V}$. On écrit donc un chemin de potentiels, de la masse jusqu'à cette borne.` },
      ] },
    { t: String.raw`Suivre les potentiels le long du chemin`,
      b: [
        { p: String.raw`On part de la masse ($0\ \mathrm{V}$). On monte de $E$ en traversant la source. Puis on suit le courant $i$ : on perd $R_1\,i$ dans $R_1$, on perd $V_S$ dans la diode, on perd $R_2\,i$ dans $R_2$. À l'arrivée on doit être à $5\ \mathrm{V}$.` },
        { f: String.raw`E - R_1\,i - V_S - R_2\,i = 5` },
        { f: String.raw`(R_1 + R_2)\,i = E - V_S - 5 \quad\Rightarrow\quad i = \frac{E - V_S - 5}{R_1 + R_2}` },
        { f: String.raw`i = \frac{3 - 0{,}7 - 5}{1 + 2} = \frac{-2{,}7\ \mathrm{V}}{3\ \mathrm{k\Omega}} = -0{,}9\ \mathrm{mA}` },
      ] },
    { t: String.raw`La contradiction`,
      b: [
        { p: String.raw`$i$ est négatif : le courant irait de la droite vers la gauche, donc de la cathode vers l'anode. Une diode passante ne laisse passer le courant que de l'anode vers la cathode. L'hypothèse passante est fausse : la diode est bloquée.` },
      ] },
    { t: String.raw`Second temps : refaire le circuit avec la diode bloquée`,
      b: [
        { svg: S_B(false), cap: String.raw`Diode bloquée : interrupteur ouvert, plus aucun courant` },
        { p: String.raw`Le circuit est coupé : $i = 0$. Aucune résistance ne fait chuter de tension (loi d'Ohm avec un courant nul). Donc $S = R_2\,i = 0\ \mathrm{V}$.` },
      ] },
    { t: String.raw`Calculer $u_D$ et vérifier`,
      b: [
        { list: [
          String.raw`Anode : reliée à la source $E$ à travers $R_1$, sans chute de tension. Potentiel : $3\ \mathrm{V}$.`,
          String.raw`Cathode : reliée à la borne $+5\ \mathrm{V}$ à travers $R_2$, sans chute de tension. Potentiel : $5\ \mathrm{V}$.`,
        ] },
        { f: String.raw`u_D = V_{anode} - V_{cathode} = 3 - 5 = -2\ \mathrm{V}` },
        { p: String.raw`Condition d'une diode bloquée : $u_D \lt V_S$. Ici $-2\ \mathrm{V}$ est bien inférieur à $0{,}7\ \mathrm{V}$. Cette fois tout est cohérent.` },
        { warn: String.raw`$S = 0$ ne veut pas dire que le haut de $R_2$ est à $0\ \mathrm{V}$ : il est à $5\ \mathrm{V}$, comme le bas. $S$ est une différence de potentiels.` },
      ] },
  ],
  '1.2': [
    { t: String.raw`Repérer la structure : deux cathodes reliées en A`,
      b: [
        { p: String.raw`Les anodes sont tenues par les sources ($3\ \mathrm{V}$ pour $D_1$, $5\ \mathrm{V}$ pour $D_2$), les deux cathodes sont au même point A. Il y a deux diodes, donc quatre combinaisons d'états possibles. On les teste avec la règle habituelle : bloquée veut dire $u_D \lt V_S$, passante veut dire $u_D = V_S$ et courant positif.` },
      ] },
    { t: String.raw`Éliminer les combinaisons impossibles`,
      b: [
        { list: [
          String.raw`Les deux bloquées : aucun courant dans $R$, donc $V_A = 0$. Alors $u_{D_2} = 5 - 0 = 5\ \mathrm{V}$, supérieur au seuil : impossible.`,
          String.raw`$D_1$ passante seule : $V_A = E_1 - V_S = 3 - 0{,}7 = 2{,}3\ \mathrm{V}$. Alors $u_{D_2} = E_2 - V_A = 5 - 2{,}3 = 2{,}7\ \mathrm{V}$, supérieur au seuil alors qu'on la suppose bloquée : impossible.`,
          String.raw`Les deux passantes : $D_1$ imposerait $V_A = 2{,}3\ \mathrm{V}$ et $D_2$ imposerait $V_A = 5 - 0{,}7 = 4{,}3\ \mathrm{V}$. Un point n'a qu'un potentiel : impossible.`,
        ] },
        { p: String.raw`Il ne reste que : $D_2$ passante, $D_1$ bloquée.` },
      ] },
    { t: String.raw`Redessiner et calculer avec $D_2$ passante, $D_1$ bloquée`,
      b: [
        { svg: S_C, cap: String.raw`$D_2$ remplacée par une source de $0{,}7\ \mathrm{V}$, $D_1$ par un interrupteur ouvert` },
        { f: String.raw`S = V_A = E_2 - V_S = 5 - 0{,}7 = 4{,}3\ \mathrm{V}`, n: String.raw`On part de l'anode de $D_2$ ($5\ \mathrm{V}$) et on perd le seuil en traversant la diode.` },
        { f: String.raw`i = \frac{V_A}{R} = \frac{4{,}3\ \mathrm{V}}{4{,}3\ \mathrm{k\Omega}} = 1\ \mathrm{mA}`, n: String.raw`Loi d'Ohm sur $R$, qui a $V_A$ en haut et la masse en bas.` },
      ] },
    { t: String.raw`Vérifier les deux diodes`,
      b: [
        { f: String.raw`u_{D_1} = V_{anode} - V_{cathode} = E_1 - V_A = 3 - 4{,}3 = -1{,}3\ \mathrm{V}` },
        { list: [
          String.raw`$D_1$ : $-1{,}3\ \mathrm{V}$ est inférieur à $0{,}7\ \mathrm{V}$, elle est bien bloquée.`,
          String.raw`$D_2$ : $D_1$ ne prend aucun courant, donc tout le courant de $R$ passe par $D_2$, soit $1\ \mathrm{mA}$ de l'anode vers la cathode. Positif : elle est bien passante.`,
        ] },
        { p: String.raw`Raccourci à retenir : avec des cathodes communes, la diode dont l'anode est au potentiel le plus haut gagne. Elle tire A vers le haut et met l'autre en inverse.` },
      ] },
  ],
  '1.3': [
    { t: String.raw`Repérer la structure : deux diodes en parallèle, deux seuils différents`,
      b: [
        { p: String.raw`$D_1$ et $D_2$ sont branchées entre les deux mêmes points (le fil du haut et la masse) : elles ont la même tension $S$ à leurs bornes. Mais elles n'ont pas le même seuil : $0{,}7\ \mathrm{V}$ pour le silicium, $0{,}3\ \mathrm{V}$ pour le germanium.` },
        { p: String.raw`Une diode parfaite passante impose sa tension de seuil. $S$ ne peut pas valoir $0{,}7\ \mathrm{V}$ et $0{,}3\ \mathrm{V}$ à la fois : les deux diodes ne peuvent pas conduire ensemble.` },
      ] },
    { t: String.raw`Trouver laquelle conduit`,
      b: [
        { list: [
          String.raw`Les deux bloquées : aucun courant dans $R$, donc $S = E = 5\ \mathrm{V}$, au-dessus des deux seuils : impossible.`,
          String.raw`$D_1$ (Si) passante seule : $S = 0{,}7\ \mathrm{V}$. La diode au germanium verrait $0{,}7\ \mathrm{V}$, plus que son seuil de $0{,}3\ \mathrm{V}$, alors qu'on la suppose bloquée : impossible.`,
          String.raw`$D_2$ (Ge) passante seule : $S = 0{,}3\ \mathrm{V}$. La diode au silicium voit $0{,}3\ \mathrm{V}$, moins que son seuil de $0{,}7\ \mathrm{V}$ : elle est bien bloquée. C'est le bon cas.`,
        ] },
      ] },
    { t: String.raw`Redessiner et calculer`,
      b: [
        { svg: S_D, cap: String.raw`$D_2$ (germanium) remplacée par une source de $0{,}3\ \mathrm{V}$, $D_1$ (silicium) par un interrupteur ouvert` },
        { f: String.raw`E = R\,i + S \quad\Rightarrow\quad i = \frac{E - S}{R} = \frac{5 - 0{,}3}{1\ \mathrm{k\Omega}} = 4{,}7\ \mathrm{mA}`, n: String.raw`Loi des mailles : source, $R$, puis la diode au germanium.` },
        { f: String.raw`i = i_1 + i_2 \quad\text{avec}\quad i_1 = 0 \quad\Rightarrow\quad i_2 = i = 4{,}7\ \mathrm{mA}`, n: String.raw`Loi des nœuds en haut des diodes : $D_1$ est ouverte, tout passe dans $D_2$.` },
      ] },
    { t: String.raw`Vérifier`,
      b: [
        { p: String.raw`$i_2 = 4{,}7\ \mathrm{mA}$ est positif, de l'anode vers la cathode : $D_2$ est bien passante. $D_1$ voit $0{,}3\ \mathrm{V}$, inférieur à $0{,}7\ \mathrm{V}$ : bien bloquée.` },
        { warn: String.raw`Ne partage pas le courant en deux ($2{,}35\ \mathrm{mA}$ chacune) : ce ne serait vrai que pour deux diodes identiques. Ici, celle qui a le plus petit seuil prend tout.` },
      ] },
  ],
};

// ---------- exercice 3 : écrêteur à deux seuils ----------
const L_UE = `${it('u', 'e')}(${it('t')})`;
const S_ECR = (d1) => svg(560, 240,
  src(70, 150) + W([70, 134], [70, 60], [118, 60]) + rh(140, 60) + W([162, 60], [477, 60]) + pin(480, 60) + W([70, 166], [70, 210]) + gnd(70, 210)
  + dot(250, 60) + W([250, 60], [250, 94]) + (d1 ? WC(AC, [250, 94], [250, 116]) : swv(250, 105)) + W([250, 116], [250, 156]) + bat(250, 160) + W([250, 164], [250, 210]) + gnd(250, 210)
  + dot(360, 60) + W([360, 60], [360, 94]) + swv(360, 105) + W([360, 116], [360, 156]) + bat(360, 160, false) + W([360, 164], [360, 210]) + gnd(360, 210)
  + gnd(480, 210) + arrow(480, 204, 480, 70, SUN)
  + T(46, 154, L_UE, 'end') + T(140, 42, `${it('R')} = 1 kΩ`)
  + T(230, 176, `${it('E', '1')} = 3 V`, 'end') + T(340, 176, `${it('E', '2')} = 2 V`, 'end') + T(344, 109, it('D', '2'), 'end')
  + (d1
    ? T(234, 109, `${it('D', '1')} : fil`, 'end', AC) + cur(205, 60, 'r') + T(205, 82, it('i'), 'middle', AC) + cur(250, 137, 'd')
      + arrow(165, 84, 115, 84, SUN) + T(140, 104, `${it('u', 'e')} − ${it('E', '1')}`, 'middle', SUN) + T(490, 140, `${it('u', 's')} = ${it('E', '1')}`, 'start', SUN)
    : T(234, 109, it('D', '1'), 'end') + T(140, 86, `${it('i')} = 0`, 'middle', AC) + T(262, 140, '+3 V', 'start', SUN) + T(372, 140, '−2 V', 'start', SUN)
      + T(490, 140, `${it('u', 's')} = ${it('u', 'e')}`, 'start', SUN)));
const S_TRANSF = (() => {
  const X = (u) => 280 + 34 * u, Y = (v) => 150 - 34 * v;
  return svg(560, 250,
    arrow(60, 150, 520, 150) + arrow(280, 242, 280, 20) + T(526, 154, it('u', 'e'), 'start') + T(290, 26, it('u', 's'), 'start')
    + WC(AC, [X(-6), Y(-2)], [X(-2), Y(-2)], [X(3), Y(3)], [X(6), Y(3)])
    + dash(X(3), Y(3), X(3), 150, SUN) + dash(X(3), Y(3), 280, Y(3), SUN) + dash(X(-2), Y(-2), X(-2), 150, SUN) + dash(X(-2), Y(-2), 280, Y(-2), SUN)
    + T(X(3), 167, '3 V') + T(X(-2), 141, '−2 V') + T(272, Y(3) + 4, '3 V', 'end') + T(288, Y(-2) + 4, '−2 V', 'start')
    + T(130, 238, `${it('D', '2')} passante`) + T(440, 38, `${it('D', '1')} passante`) + T(262, 100, 'tout bloqué', 'end'));
})();
/** Chronogramme sur une période : entrée amp·cos, sortie f(entrée), lignes horizontales de seuil. */
const chrono = (amp, f, lines, extra) => {
  const X0 = 70, X1 = 500, Y0 = 130, k = 90 / amp, y = (v) => Y0 - k * v;
  const path = (g) => Array.from({ length: 145 }, (_, j) => `${(X0 + (X1 - X0) * j / 144).toFixed(1)} ${y(g(amp * Math.cos(2 * Math.PI * j / 144))).toFixed(1)}`).join(' L');
  return svg(560, 260,
    arrow(60, Y0, 535, Y0) + arrow(X0, 245, X0, 18) + T(535, Y0 + 18, it('t'), 'end')
    + W([67, y(amp)], [73, y(amp)]) + T(60, y(amp) + 4, `${amp} V`, 'end') + W([67, y(-amp)], [73, y(-amp)]) + T(60, y(-amp) + 4, `−${amp} V`, 'end')
    + W([(X0 + X1) / 2, Y0 - 3], [(X0 + X1) / 2, Y0 + 3]) + W([X1, Y0 - 3], [X1, Y0 + 3])
    + lines.map(([v, lab]) => dash(X0, y(v), X1, y(v), SUN) + T(X1 + 8, y(v) + 4, lab, 'start', SUN)).join('')
    + `<path d="M${path((v) => v)}" stroke-dasharray="5 4"/>` + `<path d="M${path(f)}" stroke="${AC}"/>` + extra);
};
const S_ECR_T = chrono(6, (v) => Math.min(3, Math.max(-2, v)), [[3, '+3 V'], [-2, '−2 V']],
  T(120, 34, `${it('u', 'e')} (pointillés)`, 'start') + T(120, 104, it('u', 's'), 'start', AC)
  + dash(141.7, 85, 141.7, 130) + dash(428.3, 85, 428.3, 130) + dash(200.8, 130, 200.8, 160) + dash(369.2, 130, 369.2, 160)
  + T(141.7, 148, `${it('T')}/6`) + T(428.3, 148, `5${it('T')}/6`) + T(200.8, 122, `0,30 ${it('T')}`) + T(369.2, 122, `0,70 ${it('T')}`)
  + T(285, 148, `${it('T')}/2`, 'middle') + T(497, 148, it('T'), 'end'));
const S_CIRC = svg(420, 240,
  arrow(45, 125, 265, 125) + arrow(150, 228, 150, 22) + `<circle cx="150" cy="125" r="85"/>`
  + `<path d="M192.5 198.6 A85 85 0 0 0 192.5 51.4" stroke="${SUN}" stroke-width="3.2"/>`
  + dash(192.5, 51.4, 192.5, 198.6) + W([150, 125], [192.5, 51.4]) + W([150, 125], [192.5, 198.6])
  + T(200, 44, `${it('ωt')} = π/3`, 'start') + T(200, 216, `${it('ωt')} = −π/3`, 'start') + T(198, 142, '1/2', 'start')
  + T(272, 129, 'cos', 'start') + T(300, 78, 'arc en jaune :', 'start', SUN) + T(300, 96, '2π/3 sur 2π', 'start', SUN));

const EXO3 = {
  '2.0': [
    { t: String.raw`Redessiner le circuit avec les deux diodes ouvertes`,
      b: [
        { p: String.raw`Ici les diodes sont idéales : pas de seuil. Bloquée, c'est un interrupteur ouvert. Passante, c'est un fil ($u_D = 0$). Une diode idéale bloquée devient passante quand sa tension $u_D = V_{anode} - V_{cathode}$ cherche à devenir positive.` },
        { svg: S_ECR(false), cap: String.raw`Les deux diodes bloquées : les deux branches verticales sont coupées` },
      ] },
    { t: String.raw`Trouver $u_s$ quand tout est bloqué`,
      b: [
        { p: String.raw`Le courant qui traverse $R$ n'a nulle part où aller : les deux branches sont ouvertes et la sortie est à vide. Donc $i = 0$ dans $R$, et la tension à ses bornes vaut $R\times 0 = 0$.` },
        { f: String.raw`u_e - u_s = R\,i = 0 \quad\Rightarrow\quad u_s = u_e` },
      ] },
    { t: String.raw`Condition pour $D_1$ : anode sur la ligne, cathode à $+E_1$`,
      b: [
        { p: String.raw`Sous $D_1$, la source $E_1$ a sa borne $+$ en haut et sa borne $-$ à la masse : la cathode de $D_1$ est au potentiel $+E_1 = +3\ \mathrm{V}$. Son anode est sur la ligne de sortie, au potentiel $u_s = u_e$.` },
        { f: String.raw`u_{D_1} = V_{anode} - V_{cathode} = u_e - E_1` },
        { p: String.raw`$D_1$ devient passante quand $u_{D_1}$ devient positive : $u_e - E_1 \gt 0$, soit $u_e \gt E_1 = 3\ \mathrm{V}$.` },
      ] },
    { t: String.raw`Condition pour $D_2$ : anode à $-E_2$, cathode sur la ligne`,
      b: [
        { p: String.raw`Sous $D_2$, la source $E_2$ est retournée : sa borne $+$ est à la masse. Sa borne du haut est donc $2\ \mathrm{V}$ plus bas que la masse : l'anode de $D_2$ est au potentiel $-E_2 = -2\ \mathrm{V}$. Sa cathode est sur la ligne, au potentiel $u_e$.` },
        { f: String.raw`u_{D_2} = V_{anode} - V_{cathode} = -E_2 - u_e` },
        { p: String.raw`$D_2$ devient passante quand $-E_2 - u_e \gt 0$, soit $u_e \lt -E_2 = -2\ \mathrm{V}$.` },
        { warn: String.raw`Deux pièges de signe : le sens de $D_2$ (retournée par rapport à $D_1$) et le sens de $E_2$ (borne $+$ en bas). Écris toujours anode moins cathode avant de conclure.` },
      ] },
  ],
  '2.1': [
    { t: String.raw`Découper selon les deux seuils trouvés`,
      b: [
        { p: String.raw`La question précédente donne les frontières : $D_2$ conduit si $u_e \lt -2\ \mathrm{V}$, $D_1$ conduit si $u_e \gt 3\ \mathrm{V}$. Entre les deux, aucune ne conduit. Ces deux conditions ne peuvent pas être vraies en même temps : les diodes ne conduisent jamais ensemble.` },
      ] },
    { t: String.raw`Cas du milieu : tout est bloqué`,
      b: [
        { p: String.raw`Pour $-2\ \mathrm{V} \lt u_e \lt 3\ \mathrm{V}$, on est dans la situation déjà étudiée : pas de courant dans $R$, donc $u_s = u_e$. La sortie recopie l'entrée.` },
      ] },
    { t: String.raw`Cas $u_e \gt E_1$ : $D_1$ est un fil`,
      b: [
        { p: String.raw`Une diode idéale passante a $0\ \mathrm{V}$ à ses bornes : son anode (la ligne de sortie) est au même potentiel que sa cathode (la borne $+$ de $E_1$). Donc $u_s = E_1 = 3\ \mathrm{V}$, quelle que soit la valeur de $u_e$. Le surplus $u_e - E_1$ se retrouve aux bornes de $R$.` },
      ] },
    { t: String.raw`Cas $u_e \lt -E_2$ : $D_2$ est un fil`,
      b: [
        { p: String.raw`Même raisonnement : la ligne de sortie est reliée par un fil à la borne du haut de $E_2$, qui est à $-2\ \mathrm{V}$. Donc $u_s = -E_2 = -2\ \mathrm{V}$.` },
        { f: String.raw`u_s = \begin{cases} -2\ \mathrm{V} & \text{si } u_e \lt -2\ \mathrm{V} \\ u_e & \text{si } -2\ \mathrm{V} \lt u_e \lt 3\ \mathrm{V} \\ 3\ \mathrm{V} & \text{si } u_e \gt 3\ \mathrm{V} \end{cases}` },
        { svg: S_TRANSF, cap: String.raw`La sortie en fonction de l'entrée : une droite de pente 1 entre les seuils, deux paliers au-delà` },
        { p: String.raw`Contrôle : aux frontières les expressions se raccordent ($u_s = u_e = 3\ \mathrm{V}$ en $u_e = 3\ \mathrm{V}$, et $-2\ \mathrm{V}$ en $u_e = -2\ \mathrm{V}$). Pas de saut : c'est bon signe.` },
      ] },
  ],
  '2.2': [
    { t: String.raw`Tracer d'abord l'entrée`,
      b: [
        { p: String.raw`$u_e(t) = 6\cos(\omega t)$ : un cosinus part de son maximum. À $t = 0$ : $+6\ \mathrm{V}$. À $T/4$ : $0$. À $T/2$ : $-6\ \mathrm{V}$. À $3T/4$ : $0$. À $T$ : $+6\ \mathrm{V}$. Avec $f = 50\ \mathrm{Hz}$, $T = 20\ \mathrm{ms}$.` },
      ] },
    { t: String.raw`Tracer les deux lignes de seuil, puis raboter`,
      b: [
        { p: String.raw`Trace une horizontale à $+3\ \mathrm{V}$ et une à $-2\ \mathrm{V}$. Tant que $u_e$ est entre les deux, $u_s$ est confondue avec $u_e$. Dès que $u_e$ passe au-dessus de $+3\ \mathrm{V}$, $u_s$ reste sur la ligne $+3\ \mathrm{V}$. Dès qu'elle passe sous $-2\ \mathrm{V}$, $u_s$ reste sur la ligne $-2\ \mathrm{V}$.` },
        { svg: S_ECR_T, cap: String.raw`En pointillés $u_e(t)$, en couleur $u_s(t)$, avec les instants où l'on change de régime` },
      ] },
    { t: String.raw`Placer les instants de changement`,
      b: [
        { list: [
          String.raw`Palier $+3\ \mathrm{V}$ : il s'arrête quand $6\cos(\omega t) = 3$, soit $\cos(\omega t) = \dfrac{1}{2}$, donc $\omega t = \dfrac{\pi}{3}$, c'est-à-dire $t = \dfrac{T}{6}$. Par symétrie il reprend à $\dfrac{5T}{6}$.`,
          String.raw`Palier $-2\ \mathrm{V}$ : il commence quand $6\cos(\omega t) = -2$, soit $\cos(\omega t) = -\dfrac{1}{3}$. Ce n'est pas un angle remarquable : sans calculatrice, retiens seulement que c'est un peu après $T/4$ (vers $0{,}30\,T$) et que le palier est centré sur $T/2$.`,
        ] },
        { p: String.raw`Valeurs à écrire sur ta copie : $\pm 6\ \mathrm{V}$ pour l'entrée, les paliers $+3\ \mathrm{V}$ et $-2\ \mathrm{V}$, et $T = 20\ \mathrm{ms}$.` },
        { warn: String.raw`Les deux paliers ne sont pas symétriques : celui du bas est plus long que celui du haut, parce que le seuil $-2\ \mathrm{V}$ est plus proche de zéro que $+3\ \mathrm{V}$.` },
      ] },
  ],
  '2.3': [
    { t: String.raw`Traduire « $D_1$ conduit » en condition sur le cosinus`,
      b: [
        { p: String.raw`D'après la question 1, $D_1$ conduit quand $u_e \gt E_1$.` },
        { f: String.raw`6\cos(\omega t) \gt 3 \quad\Longleftrightarrow\quad \cos(\omega t) \gt \frac{3}{6} = \frac{1}{2}`, n: String.raw`On divise par 6, qui est positif : le sens de l'inégalité ne change pas.` },
      ] },
    { t: String.raw`Résoudre sur le cercle trigonométrique`,
      b: [
        { p: String.raw`Valeur à connaître : $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$. Le cosinus se lit sur l'axe horizontal du cercle. Il est supérieur à $\dfrac{1}{2}$ pour tous les points à droite de la verticale d'abscisse $\dfrac{1}{2}$, c'est-à-dire pour $-\dfrac{\pi}{3} \lt \omega t \lt \dfrac{\pi}{3}$.` },
        { svg: S_CIRC, cap: String.raw`Les angles pour lesquels $\cos(\omega t) \gt 1/2$ : un arc de $2\pi/3$` },
      ] },
    { t: String.raw`Passer de l'angle à la fraction de période`,
      b: [
        { p: String.raw`Une période correspond à un tour complet, soit $2\pi$. L'arc utile mesure $\dfrac{\pi}{3} - \left(-\dfrac{\pi}{3}\right) = \dfrac{2\pi}{3}$.` },
        { f: String.raw`\frac{2\pi/3}{2\pi} = \frac{2\pi}{3}\times\frac{1}{2\pi} = \frac{1}{3}` },
        { p: String.raw`Sur le chronogramme tracé de $0$ à $T$, ce tiers de période est coupé en deux morceaux : de $0$ à $\dfrac{T}{6}$, puis de $\dfrac{5T}{6}$ à $T$. Total : $\dfrac{T}{6} + \dfrac{T}{6} = \dfrac{T}{3}$.` },
      ] },
    { t: String.raw`Durée en millisecondes`,
      b: [
        { f: String.raw`T = \frac{1}{f} = \frac{1}{50} = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}` },
        { f: String.raw`\frac{T}{3} = \frac{20}{3} \approx 6{,}7\ \mathrm{ms}`, n: String.raw`À la main : $3\times 6 = 18$, reste $2$, et $2/3 \approx 0{,}67$.` },
      ] },
  ],
  '2.4': [
    { t: String.raw`Où passe le courant quand $D_1$ conduit`,
      b: [
        { svg: S_ECR(true), cap: String.raw`$D_1$ passante (un fil), $D_2$ bloquée : le courant de $R$ descend en entier dans $D_1$` },
        { p: String.raw`Au nœud sous $R$, trois chemins : la sortie (à vide, courant nul), $D_2$ (bloquée, courant nul) et $D_1$. Loi des nœuds : $i_{D_1} = i$, le courant dans $R$.` },
      ] },
    { t: String.raw`Exprimer ce courant, puis chercher son maximum`,
      b: [
        { p: String.raw`Loi d'Ohm sur $R$ : à gauche le potentiel $u_e$, à droite $u_s = E_1$.` },
        { f: String.raw`i_{D_1} = \frac{u_e - E_1}{R}` },
        { p: String.raw`$E_1$ et $R$ sont fixes : ce courant est le plus grand quand $u_e$ est la plus grande, c'est-à-dire au sommet du cosinus, $u_e = E_0 = 6\ \mathrm{V}$.` },
        { f: String.raw`i_{D_1,max} = \frac{E_0 - E_1}{R} = \frac{6 - 3}{1\ \mathrm{k\Omega}} = 3\ \mathrm{mA}` },
      ] },
    { t: String.raw`Même travail pour $D_2$`,
      b: [
        { p: String.raw`Quand $D_2$ conduit, $u_s = -E_2 = -2\ \mathrm{V}$ et $u_e$ est encore plus basse. Le courant va donc de la sortie vers la source $u_e$ : il monte dans $D_2$ (de l'anode en bas vers la cathode en haut, le bon sens) puis traverse $R$ de droite à gauche.` },
        { f: String.raw`i_{D_2} = \frac{u_s - u_e}{R} = \frac{-E_2 - u_e}{R}` },
        { p: String.raw`Il est maximal quand $u_e$ est la plus basse : $u_e = -E_0 = -6\ \mathrm{V}$.` },
        { f: String.raw`i_{D_2,max} = \frac{-2 - (-6)}{1\ \mathrm{k\Omega}} = \frac{E_0 - E_2}{R} = \frac{4\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 4\ \mathrm{mA}` },
      ] },
    { t: String.raw`Contrôle et rôle de $R$`,
      b: [
        { p: String.raw`Les deux courants sont positifs dans le sens passant de chaque diode : cohérent. $D_2$ a le plus grand courant parce que son seuil ($2\ \mathrm{V}$) est plus loin du sommet ($6\ \mathrm{V}$) que celui de $D_1$ ($3\ \mathrm{V}$).` },
        { p: String.raw`Sans $R$, la source $u_e$ serait reliée directement à $E_1$ par un fil dès que $u_e$ dépasse $3\ \mathrm{V}$ : rien ne limiterait le courant. $R$ absorbe la différence $u_e - u_s$.` },
      ] },
  ],
  '2.5': [
    { t: String.raw`Ce qui change avec une diode parfaite`,
      b: [
        { p: String.raw`Rappel du vocabulaire du cours : idéale veut dire sans seuil, parfaite veut dire avec seuil. Une diode parfaite reste bloquée tant que $u_D \lt V_S$, et quand elle conduit elle garde $u_D = V_S = 0{,}7\ \mathrm{V}$ à ses bornes (au lieu de $0$).` },
      ] },
    { t: String.raw`Nouveau niveau haut ($D_1$)`,
      b: [
        { p: String.raw`$D_1$ passante : son anode (la sortie) est $0{,}7\ \mathrm{V}$ au-dessus de sa cathode (à $+E_1$).` },
        { f: String.raw`u_s - E_1 = V_S \quad\Rightarrow\quad u_s = E_1 + V_S = 3 + 0{,}7 = 3{,}7\ \mathrm{V}` },
      ] },
    { t: String.raw`Nouveau niveau bas ($D_2$)`,
      b: [
        { p: String.raw`$D_2$ passante : son anode (à $-E_2$) est $0{,}7\ \mathrm{V}$ au-dessus de sa cathode (la sortie).` },
        { f: String.raw`-E_2 - u_s = V_S \quad\Rightarrow\quad u_s = -E_2 - V_S = -(2 + 0{,}7) = -2{,}7\ \mathrm{V}` },
        { p: String.raw`Les deux niveaux s'écartent de $0{,}7\ \mathrm{V}$ vers l'extérieur. L'amplitude de $6\ \mathrm{V}$ dépasse toujours les deux : le signal est encore écrêté, un peu moins qu'avant.` },
      ] },
  ],
};

// ---------- exercice 4 : redresseur sans seuil à AOP ----------
const S_AOP = (pass) => svg(560, 245,
  src(70, 165) + W([70, 149], [70, 85], [180, 85]) + W([70, 181], [70, 215]) + gnd(70, 215) + aop(180, 100)
  + W([240, 100], [311, 100]) + (pass ? WC(AC, [311, 100], [329, 100]) : swh(320, 100)) + W([329, 100], [450, 100], [450, 133]) + rv(450, 155) + W([450, 177], [450, 215]) + gnd(450, 215)
  + dot(275, 100) + dot(370, 100) + W([370, 100], [370, 165], [150, 165], [150, 115], [180, 115])
  + T(46, 169, L_UE, 'end') + T(275, 88, 'A') + T(370, 88, 'B') + T(436, 160, it('R'), 'end')
  + T(125, 76, `${it('V')}⁺ = ${it('u', 'e')}`, 'middle', SUN)
  + arrow(478, 177, 478, 133, SUN)
  + (pass
    ? T(320, 124, 'un fil', 'middle', AC) + cur(450, 117, 'u') + T(462, 121, it('i'), 'start', AC) + cur(410, 100, 'l') + cur(257, 100, 'l')
      + T(160, 185, `${it('V')}⁻ = ${it('u', 's')}`, 'start', SUN) + T(488, 160, `${it('u', 's')} = ${it('u', 'e')}`, 'start', SUN)
    : T(320, 124, 'bloquée') + T(436, 178, `${it('i')} = 0`, 'end', AC)
      + T(160, 185, `${it('V')}⁻ = 0`, 'start', SUN) + T(488, 160, `${it('u', 's')} = 0`, 'start', SUN)));
const S_AOP_2 = (() => {
  const one = (x, va, l1, l2, title) => W([x - 70, 70], [x - 9, 70]) + dio(x, 70, 'l') + W([x + 9, 70], [x + 70, 70]) + dot(x - 70, 70) + dot(x + 70, 70)
    + B(x - 110, 24, title) + T(x - 70, 54, `A : ${va}`) + T(x + 70, 54, 'B : 0 V') + T(x, 106, l1, 'middle', SUN) + T(x, 126, l2);
  return svg(540, 145,
    one(135, '+12 V', `${it('u', 'D')} = 0 − 12 = −12 V`, 'négative : bloquée, cohérent', `${it('u', 'e')} positive`)
    + one(405, '−12 V', `${it('u', 'D')} = 0 − (−12) = +12 V`, 'positive : impossible si bloquée', `${it('u', 'e')} négative`));
})();
const S_AOP_T = chrono(2, (v) => Math.min(0, v), [],
  T(120, 34, `${it('u', 'e')} (pointillés)`, 'start') + T(292, 236, it('u', 's'), 'start', AC) + T(292, 122, `${it('T')}/2`, 'start') + T(497, 148, it('T'), 'end')
  + W([177.5, 127], [177.5, 133]) + W([392.5, 127], [392.5, 133]) + T(170, 148, `${it('T')}/4`, 'end') + T(400, 148, `3${it('T')}/4`, 'start'));

const EXO4 = {
  '3.0': [
    { t: String.raw`Redessiner le montage avec la diode ouverte`,
      b: [
        { svg: S_AOP(false), cap: String.raw`Diode bloquée : le lien entre la sortie A de l'AOP et le point B est coupé` },
        { p: String.raw`Deux règles de l'AOP idéal servent ici : ses entrées n'absorbent aucun courant, et il n'est en régime linéaire ($V^+ = V^-$) que s'il existe une contre-réaction, c'est-à-dire un chemin de la sortie vers l'entrée inverseuse.` },
      ] },
    { t: String.raw`Loi des nœuds en B : aucun courant dans $R$`,
      b: [
        { p: String.raw`Trois fils arrivent en B : la diode, l'entrée inverseuse et $R$.` },
        { list: [
          String.raw`La diode est bloquée : courant nul.`,
          String.raw`L'entrée inverseuse d'un AOP idéal : courant nul.`,
        ] },
        { p: String.raw`La somme des courants en B est nulle, donc le courant dans $R$ est nul lui aussi.` },
        { f: String.raw`u_s = R\times 0 = 0\ \mathrm{V}` },
      ] },
    { t: String.raw`En déduire $V^-$`,
      b: [
        { p: String.raw`L'entrée inverseuse est reliée à B par un simple fil, et B est le haut de $R$, là où on mesure $u_s$. Un fil ne fait chuter aucune tension : $V^- = V_B = u_s = 0$.` },
      ] },
    { t: String.raw`Le régime de l'AOP`,
      b: [
        { p: String.raw`Le seul chemin entre la sortie A et l'entrée inverseuse passe par la diode. Elle est ouverte : la boucle de contre-réaction est coupée. Sans contre-réaction, l'AOP n'est pas en régime linéaire : il est en régime saturé et fonctionne en comparateur. Sa sortie ne peut valoir que $+V_{sat}$ ou $-V_{sat}$.` },
        { warn: String.raw`N'écris pas $V^+ = V^-$ ici : cette égalité n'est vraie qu'en régime linéaire. D'ailleurs $V^+ = u_e$ et $V^- = 0$ sont différents.` },
      ] },
  ],
  '3.1': [
    { t: String.raw`Règle du comparateur`,
      b: [
        { p: String.raw`En régime saturé, la sortie dépend du signe de $V^+ - V^-$ : $+V_{sat}$ si $V^+ \gt V^-$, $-V_{sat}$ si $V^+ \lt V^-$.` },
        { f: String.raw`V^+ - V^- = u_e - 0 = u_e`, n: String.raw`$V^+ = u_e$ (fil direct depuis la source) et $V^- = 0$ (question précédente).` },
        { list: [
          String.raw`Si $u_e \gt 0$ : $V_A = +12\ \mathrm{V}$.`,
          String.raw`Si $u_e \lt 0$ : $V_A = -12\ \mathrm{V}$.`,
        ] },
      ] },
    { t: String.raw`Repérer l'anode et la cathode`,
      b: [
        { p: String.raw`L'énoncé insiste : la cathode (la barre du symbole) est du côté de l'AOP, donc au point A. L'anode est au point B. La tension de la diode est donc $u_D = V_B - V_A$, avec $V_B = 0$ tant qu'elle est bloquée.` },
      ] },
    { t: String.raw`Tester l'hypothèse « bloquée » dans chaque cas`,
      b: [
        { svg: S_AOP_2, cap: String.raw`Les potentiels aux bornes de la diode selon le signe de $u_e$, dans l'hypothèse bloquée` },
        { p: String.raw`Une diode idéale bloquée doit avoir $u_D \lt 0$. Pour $u_e \gt 0$ on trouve $-12\ \mathrm{V}$ : l'hypothèse tient. Pour $u_e \lt 0$ on trouve $+12\ \mathrm{V}$ : contradiction, la diode ne peut pas être bloquée.` },
      ] },
    { t: String.raw`Conclusion`,
      b: [
        { p: String.raw`La diode est bloquée seulement quand $u_e \gt 0$. Dans ce cas $V_A = +12\ \mathrm{V}$ et $u_s = 0$. Quand $u_e \lt 0$, elle est forcément passante : c'est la question suivante.` },
      ] },
  ],
  '3.2': [
    { t: String.raw`Redessiner le montage avec la diode remplacée par un fil`,
      b: [
        { svg: S_AOP(true), cap: String.raw`Diode passante (idéale, donc un fil) : la sortie A est reliée à l'entrée inverseuse` },
        { p: String.raw`Le chemin de la sortie vers l'entrée inverseuse est rétabli : il y a contre-réaction. L'AOP fonctionne en régime linéaire.` },
      ] },
    { t: String.raw`Écrire $V^+ = V^-$`,
      b: [
        { list: [
          String.raw`$V^+ = u_e$ : l'entrée non inverseuse est reliée directement à la source.`,
          String.raw`$V^- = V_B = u_s$ : l'entrée inverseuse est reliée par un fil au haut de $R$.`,
        ] },
        { f: String.raw`V^+ = V^- \quad\Rightarrow\quad u_s = u_e \qquad (\text{pour } u_e \lt 0)` },
        { p: String.raw`C'est le montage suiveur : la sortie recopie l'entrée.` },
      ] },
    { t: String.raw`Vérifier que la diode est bien passante`,
      b: [
        { p: String.raw`Il faut un courant de l'anode (B) vers la cathode (A). Ici $u_s = u_e$ est négative : le haut de $R$ est plus bas que la masse. Le courant dans $R$ va du potentiel le plus haut vers le plus bas, donc de la masse vers B : il monte.` },
        { p: String.raw`Arrivé en B, il ne peut pas entrer dans l'AOP par l'entrée inverseuse (courant nul). Il part donc vers A à travers la diode, de B vers A : c'est bien le sens anode vers cathode. L'hypothèse est validée, et la sortie de l'AOP absorbe ce courant.` },
      ] },
  ],
  '3.3': [
    { t: String.raw`Les deux valeurs demandées`,
      b: [
        { list: [
          String.raw`$u_e = +1{,}5\ \mathrm{V}$ est positive : diode bloquée (question 2), donc $u_s = 0$.`,
          String.raw`$u_e = -1{,}5\ \mathrm{V}$ est négative : diode passante (question 3), donc $u_s = u_e = -1{,}5\ \mathrm{V}$.`,
        ] },
        { f: String.raw`u_s = \begin{cases} 0 & \text{si } u_e \gt 0 \\ u_e & \text{si } u_e \lt 0 \end{cases}` },
      ] },
    { t: String.raw`Tracer $u_s(t)$`,
      b: [
        { p: String.raw`Trace $u_e(t) = 2\cos(\omega t)$ : elle part de $+2\ \mathrm{V}$, s'annule à $T/4$, vaut $-2\ \mathrm{V}$ à $T/2$, s'annule à $3T/4$. Là où $u_e$ est positive (de $0$ à $T/4$ et de $3T/4$ à $T$), $u_s$ reste sur l'axe. Là où $u_e$ est négative (de $T/4$ à $3T/4$), $u_s$ est confondue avec $u_e$.` },
        { svg: S_AOP_T, cap: String.raw`En pointillés $u_e(t)$, en couleur $u_s(t)$ : nulle pendant l'alternance positive, égale à $u_e$ pendant l'alternance négative` },
      ] },
    { t: String.raw`Avec une diode parfaite : $u_s$ ne change pas`,
      b: [
        { p: String.raw`Pour $u_e = -1{,}5\ \mathrm{V}$ la diode conduit, la contre-réaction existe toujours, donc on a toujours $V^- = V^+$. Or $V^- = u_s$ est pris en B, après la diode. Donc $u_s = u_e = -1{,}5\ \mathrm{V}$, comme avant.` },
      ] },
    { t: String.raw`C'est $V_A$ qui encaisse le seuil`,
      b: [
        { p: String.raw`Une diode parfaite passante garde $V_S$ entre son anode (B) et sa cathode (A) :` },
        { f: String.raw`V_B - V_A = V_S \quad\Rightarrow\quad V_A = V_B - V_S = -1{,}5 - 0{,}7 = -2{,}2\ \mathrm{V}` },
        { p: String.raw`La sortie de l'AOP descend d'elle-même $0{,}7\ \mathrm{V}$ plus bas pour compenser le seuil. $-2{,}2\ \mathrm{V}$ reste loin de $-12\ \mathrm{V}$ : l'AOP n'est pas saturé, le régime linéaire est possible.` },
        { p: String.raw`D'où le nom « sans seuil » : avec une diode seule, la sortie perdrait $0{,}7\ \mathrm{V}$ et un signal de moins de $0{,}7\ \mathrm{V}$ d'amplitude ne passerait pas du tout.` },
      ] },
  ],
};

export default {
  'elec-td3': { ...EXO1, ...EXO2, ...EXO3, ...EXO4 },
};

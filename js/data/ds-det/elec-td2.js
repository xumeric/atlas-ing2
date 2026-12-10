// Détail pas à pas du DS blanc « Semi-conducteurs : bandes d'énergie, dopage et température » (TD2)

// ---- Petits outils pour dessiner les schémas (SVG)
const AC = 'var(--acc)', SUN = 'var(--sun)';
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const sup = (s) => `<tspan baseline-shift="super" font-size="10">${s}</tspan>`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const box = (x, y, w, h, c = 'currentColor') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}"/>`;
const dash = (x1, y1, x2, y2, c = 'currentColor') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-dasharray="5 4"/>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}" stroke="none"/>`;
const hole = (x, y, c = SUN) => `<circle cx="${x}" cy="${y}" r="3.6" stroke="${c}"/>`;
const arrow = (x1, y1, x2, y2, c = 'currentColor') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (da) => `${(x2 - 8 * Math.cos(a + da)).toFixed(1)} ${(y2 - 8 * Math.sin(a + da)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.45)} L${x2} ${y2} L${p(-0.45)}" stroke="${c}"/>`;
};
const dbl = (x1, y1, x2, y2, c = 'currentColor') => arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c) + arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c);

// ---- Exercice 1 : les trois diagrammes de bandes
const FIG_BANDES = svg(600, 215,
  // métal : les deux bandes se recouvrent
  box(45, 60, 130, 62) + box(45, 104, 130, 62) + T(110, 86, 'BC') + T(110, 152, 'BV')
  + [70, 95, 125, 150].map((x) => dot(x, 113, AC)).join('')
  + T(110, 190, 'métal') + T(110, 207, 'gap nul : recouvrement')
  // semi-conducteur : petit gap
  + box(235, 50, 130, 40) + box(235, 126, 130, 40) + T(262, 75, 'BC') + T(262, 151, 'BV')
  + dot(320, 76, AC) + hole(320, 140) + dbl(345, 92, 345, 124, SUN)
  + T(292, 113, `${it('E', 'g')} ≈ 1 eV`, 'middle', SUN)
  + T(300, 190, 'semi-conducteur') + T(300, 207, 'petit gap')
  // isolant : grand gap
  + box(425, 22, 130, 34) + box(425, 132, 130, 34) + T(490, 44, 'BC') + T(490, 154, 'BV')
  + dbl(535, 58, 535, 130, SUN) + T(478, 98, 'plusieurs eV', 'middle', SUN)
  + T(490, 190, 'isolant') + T(490, 207, 'grand gap'));

// ---- Exercice 1 : un photon fait franchir le gap à un électron
const FIG_PHOTON = svg(580, 220,
  box(190, 30, 230, 40) + box(190, 150, 230, 40) + T(220, 55, 'BC') + T(220, 175, 'BV')
  + `<path d="M30 170 q10 -14 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="${SUN}"/>` + arrow(150, 170, 176, 170, SUN)
  + T(96, 142, `photon : ${it('E')} = ${it('hc')}/${it('λ')}`, 'middle', SUN)
  + arrow(300, 160, 300, 62, AC) + dot(300, 52, AC) + hole(300, 170)
  + T(314, 56, 'électron libre', 'start', AC) + T(314, 175, 'trou', 'start', SUN)
  + dbl(445, 72, 445, 148) + T(456, 114, `${it('E', 'g')} = 2,5 eV`, 'start'));

// ---- Exercice 1 : place des deux LED par rapport à la longueur d'onde limite
const FIG_LAMBDA = (() => {
  const X = (l) => 60 + (l - 400) * 1.6;
  return svg(610, 150,
    arrow(50, 90, 556, 90) + T(562, 94, `${it('λ')} (nm)`, 'start')
    + [400, 500, 600, 700].map((l) => W([X(l), 86], [X(l), 94]) + T(X(l) + (l === 500 ? 8 : 0), 110, String(l))).join('')
    + dash(X(495), 36, X(495), 100, SUN) + T(X(495), 26, `${it('λ', 'max')} = 495 nm`, 'middle', SUN)
    + dot(X(450), 90, AC) + T(X(450) - 6, 72, 'bleu 450', 'middle', AC)
    + dot(X(660), 90, AC) + T(X(660), 72, 'rouge 660', 'middle', AC)
    + T(X(447), 138, 'crée des porteurs') + T(X(600), 138, 'photon trop faible : aucun effet'));
})();

// ---- Exercice 2 : un atome de gallium dans le cristal de silicium
const FIG_GA = (() => {
  const xs = [100, 200, 300], ys = [50, 130, 210];
  let s = '';
  ys.forEach((y) => { s += W([116, y], [184, y]); if (y !== 130) s += W([216, y], [284, y]); });
  xs.forEach((x) => { s += W([x, 66], [x, 114]) + W([x, 146], [x, 194]); });
  s += dash(216, 130, 284, 130, SUN) + hole(250, 130);
  xs.forEach((x) => ys.forEach((y) => {
    const ga = x === 200 && y === 130;
    s += `<circle cx="${x}" cy="${y}" r="16" stroke="${ga ? AC : 'currentColor'}"/>` + T(x, y + 5, ga ? 'Ga' : 'Si', 'middle', ga ? AC : 'currentColor');
  }));
  return svg(540, 250, s
    + T(350, 60, 'Ga : colonne 13,', 'start', AC) + T(350, 78, '3 électrons de valence', 'start', AC)
    + arrow(345, 182, 257, 137, SUN) + T(350, 190, 'liaison incomplète :', 'start', SUN) + T(350, 208, 'il manque un électron', 'start', SUN));
})();

/** Axe logarithmique des concentrations : minoritaires, n_i et majoritaires, à égale distance en décades. */
const portFig = (nE, niE, nLab, niLab, fLab) => {
  const X = (e) => 50 + e * 27, pE = 16.7;
  return svg(610, 130,
    arrow(40, 86, 560, 86) + T(600, 70, `(cm${sup('−3')})`, 'end')
    + [0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((e) => W([X(e), 82], [X(e), 90]) + T(X(e), 112, `10${sup(e)}`)).join('')
    + dot(X(nE), 86, AC) + T(X(nE), 28, nLab, 'middle', AC)
    + dot(X(niE), 86) + T(X(niE), 28, niLab)
    + dot(X(pE), 86, SUN) + T(X(pE), 28, `${it('p')} = 5·10${sup('16')}`, 'middle', SUN)
    + dbl(X(nE) + 7, 66, X(niE) - 7, 66) + T((X(nE) + X(niE)) / 2, 58, `÷ ${fLab}`)
    + dbl(X(niE) + 7, 66, X(pE) - 7, 66) + T((X(niE) + X(pE)) / 2, 58, `× ${fLab}`));
};
const FIG_PORT_T0 = portFig(3.3, 10, `${it('n')} = 2·10${sup('3')}`, `${it('n', 'i')} = 10${sup('10')}`, `5·10${sup('6')}`);
const FIG_PORT_T1 = portFig(5.1, 10.9, `${it('n')} = 1,3·10${sup('5')}`, `${it('n', 'i')} = 8·10${sup('10')}`, `6·10${sup('5')}`);

// ---- Exercice 2 : le barreau, sa longueur et sa section
const FIG_BAR = svg(600, 180,
  W([70, 70], [370, 70], [370, 110], [70, 110], [70, 70]) + W([70, 70], [86, 56], [386, 56], [370, 70]) + W([386, 56], [386, 96], [370, 110])
  + dbl(70, 136, 370, 136) + T(220, 158, `${it('L')} = 1 cm`)
  + arrow(110, 90, 330, 90, AC) + T(220, 84, 'courant', 'middle', AC)
  + arrow(432, 60, 384, 78, SUN) + T(438, 52, `section ${it('S')} = 1 mm${sup('2')}`, 'start', SUN) + T(438, 72, `= 10${sup('−2')} cm${sup('2')}`, 'start', SUN));

// ---- Exercice 4 : bilan des deux zones, diffusion, zone de charge d'espace, barrière de potentiel
const FIG_TYPES = svg(560, 170,
  box(70, 30, 420, 110) + dash(280, 30, 280, 140)
  + T(175, 54, 'zone 1 : type P') + T(175, 82, `trous : ${it('p')} = 5·10${sup('16')}`, 'middle', SUN) + T(175, 102, '(majoritaires)', 'middle', SUN)
  + T(175, 126, `électrons : ${it('n')} = 2·10${sup('3')}`, 'middle', AC)
  + T(385, 54, 'zone 2 : type N') + T(385, 82, `électrons : ${it('n')} = 2·10${sup('16')}`, 'middle', AC) + T(385, 102, '(majoritaires)', 'middle', AC)
  + T(385, 126, `trous : ${it('p')} = 5·10${sup('3')}`, 'middle', SUN)
  + T(280, 160, `concentrations en cm${sup('−3')}`));
const FIG_DIFF = svg(560, 170,
  box(70, 50, 420, 80) + dash(280, 50, 280, 130)
  + T(150, 86, 'zone P') + T(150, 106, 'trous nombreux') + T(410, 86, 'zone N') + T(410, 106, 'électrons nombreux')
  + arrow(322, 76, 238, 76, AC) + dot(330, 76, AC) + arrow(238, 108, 322, 108, SUN) + hole(230, 108)
  + T(280, 34, 'électrons : diffusent de N vers P', 'middle', AC) + T(280, 154, 'trous : diffusent de P vers N', 'middle', SUN));
const FIG_ZCE = svg(560, 190,
  W([70, 50], [490, 50], [490, 130], [70, 130], [70, 50]) + dash(240, 50, 240, 130) + dash(320, 50, 320, 130) + W([280, 50], [280, 130])
  + T(155, 86, 'zone P') + T(155, 106, 'trous majoritaires') + T(405, 86, 'zone N') + T(405, 106, 'électrons majoritaires')
  + [72, 96, 120].map((y) => T(260, y, '−', 'middle', AC) + T(300, y, '+', 'middle', SUN)).join('')
  + arrow(318, 32, 242, 32, AC) + T(332, 36, `${it('E')} interne`, 'start', AC)
  + T(260, 150, 'anions', 'end') + T(300, 150, 'cations', 'start') + T(280, 174, 'zone de charge d’espace : plus de porteurs mobiles'));
const FIG_V0 = svg(620, 205,
  arrow(50, 190, 50, 24) + T(60, 32, 'potentiel', 'start') + arrow(50, 160, 505, 160) + T(505, 178, it('x'), 'end')
  + `<path d="M70 140 L230 140 C280 140 280 60 330 60 L480 60" stroke="${AC}"/>`
  + dash(230, 40, 230, 160) + dash(330, 40, 330, 160) + dash(330, 140, 500, 140, SUN)
  + T(150, 124, 'zone P') + T(280, 180, 'ZCE') + T(405, 84, 'zone N')
  + dbl(500, 138, 500, 62, SUN) + T(512, 104, `${it('V', '0')} ≈ 0,78 V`, 'start', SUN));

export default {
  'elec-td2': {
    // ================= Exercice 1 : bandes d'énergie et photorésistance
    '0.0': [
      { t: String.raw`Le bon critère : la largeur du gap`, b: [
        { p: String.raw`C'est une question de cours. Tout se joue sur deux bandes et sur l'écart entre elles. Rappel du cours :` },
        { list: [
          String.raw`La bande de valence (BV) : ses électrons sont pris dans les liaisons, ils ne conduisent pas.`,
          String.raw`La bande de conduction (BC) : un électron qui y monte devient libre et peut conduire.`,
          String.raw`Le gap $E_g$ (bande interdite) : l'énergie à fournir pour passer de la BV à la BC.`,
        ] },
        { p: String.raw`Pour classer un matériau, tu compares donc $E_g$ à l'énergie que l'agitation thermique peut donner (de l'ordre de $k_B T$, soit $0{,}026\ \mathrm{eV}$ à $300\ \mathrm{K}$).` },
      ] },
      { t: String.raw`Les trois cas, du gap nul au grand gap`, b: [
        { svg: FIG_BANDES, cap: String.raw`Les trois diagrammes de bandes à savoir redessiner` },
        { list: [
          String.raw`Métal : les bandes se recouvrent, $E_g = 0$. Les électrons de valence sont déjà dans la BC : ils circulent sans qu'on leur donne d'énergie.`,
          String.raw`Semi-conducteur : $E_g$ est petit (environ $1\ \mathrm{eV}$). La chaleur fait monter quelques électrons dans la BC.`,
          String.raw`Isolant : $E_g$ vaut plusieurs $\mathrm{eV}$. La chaleur ne suffit pas : la BC reste vide.`,
        ] },
      ] },
      { t: String.raw`Le semi-conducteur pur à 0 K`, b: [
        { p: String.raw`À $0\ \mathrm{K}$, l'agitation thermique est nulle. Plus rien ne peut faire franchir le gap à un électron : la BV est totalement pleine, la BC totalement vide.` },
        { p: String.raw`Sans électron dans la BC et sans trou dans la BV, il n'y a aucun porteur : le semi-conducteur pur se comporte comme un isolant.` },
        { warn: String.raw`Ne réponds pas juste « il conduit mal ». Le barème attend la raison : la bande de conduction est vide.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`La condition à écrire : le photon doit payer le gap`, b: [
        { p: String.raw`Pour qu'un électron passe de la BV à la BC, il doit recevoir au moins l'énergie $E_g$. Ici c'est un photon qui la lui donne, d'un seul coup.` },
        { svg: FIG_PHOTON, cap: String.raw`Le photon est absorbé : un électron monte dans la BC et laisse un trou dans la BV` },
        { f: String.raw`E_{photon} = \frac{h\,c}{\lambda} \ge E_g` },
      ] },
      { t: String.raw`Mettre le gap en joules`, b: [
        { p: String.raw`$h$ est en $\mathrm{J\cdot s}$ : toutes les énergies doivent être en joules. Tu multiplies les $\mathrm{eV}$ par $1{,}6\cdot 10^{-19}$.` },
        { f: String.raw`E_g = 2{,}5\times 1{,}6\cdot 10^{-19} = 4{,}0\cdot 10^{-19}\ \mathrm{J}`, n: String.raw`À la main : $2{,}5\times 1{,}6 = 2\times 1{,}6 + 0{,}5\times 1{,}6 = 3{,}2 + 0{,}8 = 4$.` },
      ] },
      { t: String.raw`Isoler la longueur d'onde`, b: [
        { p: String.raw`Tu multiplies les deux membres par $\lambda$, puis tu divises par $E_g$. Les deux sont positifs : le sens de l'inégalité ne change pas.` },
        { f: String.raw`\frac{h\,c}{\lambda} \ge E_g \iff h\,c \ge E_g\,\lambda \iff \lambda \le \frac{h\,c}{E_g}` },
        { p: String.raw`La longueur d'onde est donc limitée par le haut. La plus grande valeur permise est $\lambda_{max} = \dfrac{h\,c}{E_g}$.` },
        { warn: String.raw`$\lambda$ est au dénominateur de l'énergie : grande longueur d'onde veut dire photon faible. C'est pour cela qu'on trouve un maximum et pas un minimum.` },
      ] },
      { t: String.raw`Application numérique à la main`, b: [
        { p: String.raw`Tu traites les nombres d'un côté, les puissances de dix de l'autre.` },
        { f: String.raw`h\,c = 6{,}6\times 3\cdot 10^{-34+8} = 19{,}8\cdot 10^{-26}\ \mathrm{J\cdot m}` },
        { f: String.raw`\lambda_{max} = \frac{19{,}8\cdot 10^{-26}}{4\cdot 10^{-19}} = \frac{19{,}8}{4}\cdot 10^{-26+19} = 4{,}95\cdot 10^{-7}\ \mathrm{m}` },
        { p: String.raw`Comme $10^{-7}\ \mathrm{m} = 100\ \mathrm{nm}$, cela fait $\lambda_{max} = 495\ \mathrm{nm}$, soit environ $0{,}5\ \mathrm{\mu m}$.` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { list: [
          String.raw`Unité : $\dfrac{\mathrm{J\cdot s}\times\mathrm{m/s}}{\mathrm{J}} = \mathrm{m}$. C'est bien une longueur.`,
          String.raw`Ordre de grandeur : le visible va de $400$ à $800\ \mathrm{nm}$. $495\ \mathrm{nm}$ tombe dedans, dans le bleu-vert.`,
          String.raw`Raccourci du cours : $\lambda\ (\mathrm{nm}) \le \dfrac{1240}{E_g\ (\mathrm{eV})} = \dfrac{1240}{2{,}5} = 496\ \mathrm{nm}$. Même résultat.`,
        ] },
      ] },
    ],
    '0.2': [
      { t: String.raw`La méthode : joules d'abord, électronvolts ensuite`, b: [
        { p: String.raw`Tu appliques $E = \dfrac{h\,c}{\lambda}$ avec $\lambda$ en mètres, ce qui donne des joules. Puis tu divises par $1{,}6\cdot 10^{-19}$ pour passer en $\mathrm{eV}$.` },
        { list: [
          String.raw`$h\,c = 19{,}8\cdot 10^{-26}\ \mathrm{J\cdot m}$ est déjà calculé à la question précédente : tu le réutilises.`,
          String.raw`$1\ \mathrm{nm} = 10^{-9}\ \mathrm{m}$, donc $660\ \mathrm{nm} = 6{,}6\cdot 10^{-7}\ \mathrm{m}$ et $450\ \mathrm{nm} = 4{,}5\cdot 10^{-7}\ \mathrm{m}$.`,
        ] },
      ] },
      { t: String.raw`LED rouge`, b: [
        { f: String.raw`E_{rouge} = \frac{19{,}8\cdot 10^{-26}}{6{,}6\cdot 10^{-7}} = \frac{19{,}8}{6{,}6}\cdot 10^{-26+7} = 3\cdot 10^{-19}\ \mathrm{J}`, n: String.raw`$19{,}8 = 3\times 6{,}6$ : la division tombe juste.` },
        { f: String.raw`E_{rouge} = \frac{3\cdot 10^{-19}}{1{,}6\cdot 10^{-19}} = \frac{3}{1{,}6} = \frac{30}{16} = 1{,}875 \approx 1{,}9\ \mathrm{eV}` },
      ] },
      { t: String.raw`LED bleue`, b: [
        { f: String.raw`E_{bleu} = \frac{19{,}8\cdot 10^{-26}}{4{,}5\cdot 10^{-7}} = \frac{19{,}8}{4{,}5}\cdot 10^{-19} = 4{,}4\cdot 10^{-19}\ \mathrm{J}`, n: String.raw`$4{,}5\times 4 = 18$, il reste $1{,}8 = 4{,}5\times 0{,}4$ : le quotient vaut $4{,}4$.` },
        { f: String.raw`E_{bleu} = \frac{4{,}4}{1{,}6} = \frac{44}{16} = \frac{11}{4} = 2{,}75\ \mathrm{eV}` },
      ] },
      { t: String.raw`Comparer chaque photon au gap`, b: [
        { list: [
          String.raw`Rouge : $1{,}9\ \mathrm{eV}$ est inférieur à $E_g = 2{,}5\ \mathrm{eV}$. Le photon ne peut pas faire franchir le gap : pas de porteurs créés, la résistance ne change pas.`,
          String.raw`Bleu : $2{,}75\ \mathrm{eV}$ est supérieur à $E_g$. Chaque photon absorbé crée une paire électron-trou : la résistance chute.`,
        ] },
        { svg: FIG_LAMBDA, cap: String.raw`La même conclusion lue sur les longueurs d'onde : seul le bleu est en dessous de la limite` },
        { warn: String.raw`Deux photons rouges ne s'additionnent pas pour franchir le gap. Augmenter l'intensité de la LED rouge ne change rien : c'est l'énergie de chaque photon qui compte.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Lumière : de l'absorption à la résistance`, b: [
        { p: String.raw`Déroule la chaîne de causes, maillon par maillon :` },
        { list: [
          String.raw`Un photon d'énergie supérieure ou égale à $E_g$ est absorbé par un électron de la BV.`,
          String.raw`Cet électron monte dans la BC et laisse un trou : une paire électron-trou est créée.`,
          String.raw`Plus de lumière donne plus de paires, donc $n$ et $p$ augmentent.`,
          String.raw`La conductivité $\gamma = e\,(n\,\mu_n + p\,\mu_p)$ augmente, donc $\rho = 1/\gamma$ diminue.`,
          String.raw`La résistance $R = \rho\,\dfrac{L}{S}$ diminue.`,
        ] },
      ] },
      { t: String.raw`Chaleur : le même mécanisme, avec une autre source d'énergie`, b: [
        { p: String.raw`Cette fois c'est l'agitation thermique qui fournit l'énergie. Dans un semi-conducteur pur, $n = p = n_i$, et $n_i$ augmente très vite avec $T$ (à cause de l'exponentielle de la loi $n_i(T)$, voir l'exercice 3).` },
        { f: String.raw`\gamma_i = e\,n_i\,(\mu_n + \mu_p)`, n: String.raw`Si $n_i$ augmente, $\gamma_i$ augmente : la conductivité monte quand on chauffe.` },
      ] },
      { t: String.raw`Le piège : ne pas raisonner comme pour un métal`, b: [
        { p: String.raw`Dans un métal, le nombre de porteurs est fixe. Quand on chauffe, les atomes vibrent plus, la mobilité baisse, et la résistance augmente.` },
        { p: String.raw`Dans un semi-conducteur, la mobilité baisse aussi. Mais le nombre de porteurs augmente beaucoup plus vite : c'est lui qui gagne, et la résistance diminue.` },
        { warn: String.raw`Si tu écris seulement « la conductivité augmente », il manque la moitié des points. Il faut la raison : le nombre de porteurs augmente.` },
      ] },
    ],
    // ================= Exercice 2 : dopage d'un barreau de silicium
    '1.0': [
      { t: String.raw`L'idée : passer par le nombre de moles`, b: [
        { p: String.raw`Tu ne peux pas compter les atomes directement. Tu passes par la masse, puis par les moles. Dans $1\ \mathrm{cm^3}$ :` },
        { list: [
          String.raw`la masse vaut $2{,}33\ \mathrm{g}$ (c'est la masse volumique) ;`,
          String.raw`une mole pèse $M_{Si} = 28\ \mathrm{g}$, donc il y a $\dfrac{2{,}33}{28}$ mole ;`,
          String.raw`chaque mole contient $\mathcal{N}_A$ atomes.`,
        ] },
      ] },
      { t: String.raw`La formule, et son unité`, b: [
        { f: String.raw`N = \mathcal{N}_A\times\frac{\rho_{masse}}{M_{Si}}`, n: String.raw`C'est la formule du cours : $N = \mathcal{N}_A\times$ masse volumique $/\ M$.` },
        { p: String.raw`Contrôle d'unité : $\mathrm{mol^{-1}}\times\dfrac{\mathrm{g/cm^3}}{\mathrm{g/mol}} = \mathrm{mol^{-1}}\times\mathrm{mol/cm^3} = \mathrm{cm^{-3}}$.` },
        { warn: String.raw`Ne confonds pas le nombre d'Avogadro $\mathcal{N}_A$ avec la concentration en accepteurs $N_A$, qui arrive plus loin dans l'exercice.` },
      ] },
      { t: String.raw`Application numérique à la main`, b: [
        { p: String.raw`Tu calcules d'abord le numérateur : $6\times 2{,}33 = 13{,}98$, que tu arrondis à $14$. L'arrondi est fait exprès : $14$ est la moitié de $28$.` },
        { f: String.raw`N \approx \frac{14\cdot 10^{23}}{28} = 0{,}5\cdot 10^{23} = 5\cdot 10^{22}\ \mathrm{cm^{-3}}` },
        { p: String.raw`C'est la valeur à connaître pour le silicium : environ $5\cdot 10^{22}$ atomes par $\mathrm{cm^3}$.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`La formule de la conductivité, version intrinsèque`, b: [
        { p: String.raw`Rappel du cours : les électrons et les trous conduisent tous les deux, chacun avec sa mobilité.` },
        { f: String.raw`\gamma = e\,(n\,\mu_n + p\,\mu_p)` },
        { p: String.raw`Dans un semi-conducteur pur, chaque électron libre a laissé un trou : $n = p = n_i$. Tu mets $n_i$ en facteur.` },
        { f: String.raw`\gamma_i = e\,(n_i\,\mu_n + n_i\,\mu_p) = e\,n_i\,(\mu_n + \mu_p)` },
      ] },
      { t: String.raw`Calcul de la conductivité`, b: [
        { p: String.raw`Somme des mobilités : $1500 + 500 = 2000 = 2\cdot 10^{3}\ \mathrm{cm^2/(V\cdot s)}$. Puis nombres et puissances de dix séparés :` },
        { f: String.raw`\gamma_i = 1{,}6\cdot 10^{-19}\times 10^{10}\times 2\cdot 10^{3} = (1{,}6\times 2)\cdot 10^{-19+10+3} = 3{,}2\cdot 10^{-6}\ \mathrm{S/cm}` },
        { p: String.raw`Unité : $\mathrm{C}\times\mathrm{cm^{-3}}\times\dfrac{\mathrm{cm^2}}{\mathrm{V\cdot s}} = \dfrac{\mathrm{C/s}}{\mathrm{V}}\times\mathrm{cm^{-1}} = \dfrac{\mathrm{A}}{\mathrm{V}}\cdot\mathrm{cm^{-1}} = \mathrm{S/cm}$.` },
        { warn: String.raw`Tout est en centimètres : le résultat est en $\mathrm{S/cm}$, pas en $\mathrm{S/m}$. Et si tu oublies $\mu_p$, tu trouves $2{,}4\cdot 10^{-6}$ au lieu de $3{,}2\cdot 10^{-6}$.` },
      ] },
      { t: String.raw`Résistivité : l'inverse`, b: [
        { f: String.raw`\rho_i = \frac{1}{\gamma_i} = \frac{1}{3{,}2\cdot 10^{-6}} = \frac{1}{3{,}2}\cdot 10^{6}` },
        { p: String.raw`À la main : $\dfrac{1}{3{,}2} = \dfrac{10}{32} = 0{,}3125$ (car $32\times 0{,}3125 = 10$). Donc :` },
        { f: String.raw`\rho_i = 0{,}3125\cdot 10^{6} = 3{,}125\cdot 10^{5} \approx 3{,}1\cdot 10^{5}\ \mathrm{\Omega\cdot cm}` },
      ] },
      { t: String.raw`Passer en ohms mètres`, b: [
        { p: String.raw`$1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$, donc $1\ \mathrm{\Omega\cdot cm} = 10^{-2}\ \mathrm{\Omega\cdot m}$.` },
        { f: String.raw`\rho_i = 3{,}1\cdot 10^{5}\times 10^{-2} = 3{,}1\cdot 10^{3}\ \mathrm{\Omega\cdot m}` },
        { p: String.raw`Ordre de grandeur : un métal est autour de $10^{-8}\ \mathrm{\Omega\cdot m}$. Le silicium pur est $10^{11}$ fois plus résistif : c'est un très mauvais conducteur.` },
        { warn: String.raw`Le nombre devient plus petit en $\mathrm{\Omega\cdot m}$ (on multiplie par $10^{-2}$). Si tu trouves $3{,}1\cdot 10^{7}$, tu as converti dans le mauvais sens.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`Traduire la question en un rapport`, b: [
        { p: String.raw`Dans le silicium pur, chaque électron libre vient d'un atome qui l'a libéré. Il y a $n_i$ électrons libres par $\mathrm{cm^3}$, pour $N$ atomes par $\mathrm{cm^3}$. La fraction cherchée est donc $\dfrac{n_i}{N}$.` },
      ] },
      { t: String.raw`Le calcul`, b: [
        { f: String.raw`\frac{n_i}{N} = \frac{10^{10}}{5\cdot 10^{22}} = \frac{1}{5}\cdot 10^{10-22} = 0{,}2\cdot 10^{-12} = 2\cdot 10^{-13}` },
        { p: String.raw`Dans l'autre sens : $\dfrac{N}{n_i} = 5\cdot 10^{12}$. Un seul atome sur $5\cdot 10^{12}$ a libéré un électron. Le rapport n'a pas d'unité : les deux concentrations sont en $\mathrm{cm^{-3}}$.` },
      ] },
      { t: String.raw`Comparer avec un métal`, b: [
        { p: String.raw`Dans un métal, chaque atome libère au moins un électron (1 pour le cuivre, 3 pour l'aluminium). La fraction vaut 1 ou plus, contre $2\cdot 10^{-13}$ ici.` },
        { p: String.raw`C'est cet écart sur le nombre de porteurs qui explique l'énorme résistivité trouvée à la question précédente.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`Compter les électrons de valence`, b: [
        { p: String.raw`Le réflexe : la colonne donne le nombre d'électrons de valence. Colonne 13 : 3 électrons. Le silicium (colonne 14) en a 4, et chaque atome du cristal fait 4 liaisons.` },
        { svg: FIG_GA, cap: String.raw`Le gallium à la place d'un atome de silicium : trois liaisons complètes, la quatrième incomplète` },
      ] },
      { t: String.raw`Donneur ou accepteur, type N ou P`, b: [
        { list: [
          String.raw`Il manque un électron au gallium pour sa quatrième liaison. Un électron d'une liaison voisine vient combler ce manque : le gallium capte un électron. C'est un accepteur.`,
          String.raw`L'électron qui est venu a laissé une place vide dans sa liaison de départ : un trou, qui peut se déplacer dans le cristal.`,
          String.raw`Le dopage crée donc des trous, des porteurs positifs : le semi-conducteur est de type P.`,
        ] },
        { p: String.raw`Moyen de retenir : colonne 13, un électron de moins, type P comme positif. Colonne 15, un électron de plus, type N comme négatif.` },
      ] },
      { t: String.raw`L'ion fixe`, b: [
        { p: String.raw`L'atome de gallium était neutre. Il a maintenant un électron de plus : sa charge vaut $-e$. Il est tenu par ses liaisons, il ne bouge pas : c'est un ion négatif fixe, un anion.` },
        { warn: String.raw`L'ion (négatif, fixe) et le porteur (le trou, positif, mobile) ont des signes opposés. C'est normal : un trou pour un anion, le matériau reste neutre.` },
      ] },
    ],
    '1.4': [
      { t: String.raw`La concentration en gallium`, b: [
        { p: String.raw`Un atome de gallium pour $10^{6}$ atomes de silicium : il y a $10^{6}$ fois moins de gallium que de silicium. Tu reprends $N$ de la première question.` },
        { f: String.raw`N_A = \frac{N}{10^{6}} = \frac{5\cdot 10^{22}}{10^{6}} = 5\cdot 10^{22-6} = 5\cdot 10^{16}\ \mathrm{cm^{-3}}` },
      ] },
      { t: String.raw`Les majoritaires : les trous`, b: [
        { p: String.raw`Tous les atomes de gallium sont ionisés : chacun a créé un trou. Le dopage apporte donc $N_A = 5\cdot 10^{16}$ trous par $\mathrm{cm^3}$.` },
        { p: String.raw`Le silicium seul en donnait $n_i = 10^{10}$ : c'est $5\cdot 10^{6}$ fois moins. Tu peux négliger les trous d'origine thermique.` },
        { f: String.raw`p \approx N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}`, n: String.raw`La justification attendue par le barème : $N_A \gg n_i$.` },
      ] },
      { t: String.raw`Les minoritaires : la loi d'action de masse`, b: [
        { p: String.raw`Rappel du cours : à l'équilibre, dopé ou non, $n\,p = n_i^2$. Tu connais $p$, tu en tires $n$.` },
        { f: String.raw`n = \frac{n_i^{2}}{p} = \frac{\left(10^{10}\right)^{2}}{5\cdot 10^{16}} = \frac{10^{20}}{5\cdot 10^{16}} = \frac{1}{5}\cdot 10^{4} = 0{,}2\cdot 10^{4} = 2\cdot 10^{3}\ \mathrm{cm^{-3}}` },
        { warn: String.raw`Le carré porte sur l'exposant : $\left(10^{10}\right)^2 = 10^{20}$, pas $10^{100}$ ni $10^{12}$.` },
      ] },
      { t: String.raw`Contrôle : où sont les trois concentrations`, b: [
        { svg: FIG_PORT_T0, cap: String.raw`Sur un axe en puissances de dix, n et p sont à égale distance de part et d'autre de n i` },
        { p: String.raw`Le dopage a multiplié les trous par $5\cdot 10^{6}$ et divisé les électrons par le même facteur : le produit $n\,p$ n'a pas bougé. Et $n$ est bien négligeable devant $p$ ($2\cdot 10^{3}$ contre $5\cdot 10^{16}$) : l'hypothèse $p \approx N_A$ est cohérente.` },
      ] },
    ],
    '1.5': [
      { t: String.raw`Quel terme garder dans la conductivité`, b: [
        { p: String.raw`Tu repars de $\gamma = e\,(n\,\mu_n + p\,\mu_p)$ et tu compares les deux termes de la parenthèse :` },
        { list: [
          String.raw`électrons : $n\,\mu_n = 2\cdot 10^{3}\times 1500 = 3\cdot 10^{6}$ ;`,
          String.raw`trous : $p\,\mu_p = 5\cdot 10^{16}\times 500 = 2{,}5\cdot 10^{19}$.`,
        ] },
        { p: String.raw`Le terme des électrons est $10^{13}$ fois plus petit : tu le laisses tomber. Il reste $\gamma \approx e\,p\,\mu_p$.` },
        { warn: String.raw`En type P, c'est $\mu_p$ qui reste, pas $\mu_n$. Prendre $1500$ au lieu de $500$ donne un résultat trois fois trop grand.` },
      ] },
      { t: String.raw`Calcul de la conductivité`, b: [
        { p: String.raw`Tu écris $500 = 5\cdot 10^{2}$, puis tu sépares nombres et puissances de dix.` },
        { f: String.raw`\gamma = 1{,}6\cdot 10^{-19}\times 5\cdot 10^{16}\times 5\cdot 10^{2} = (1{,}6\times 5\times 5)\cdot 10^{-19+16+2} = 40\cdot 10^{-1} = 4\ \mathrm{S/cm}` },
      ] },
      { t: String.raw`Résistivité`, b: [
        { f: String.raw`\rho = \frac{1}{\gamma} = \frac{1}{4} = 0{,}25\ \mathrm{\Omega\cdot cm}` },
      ] },
      { t: String.raw`Le rapport des résistivités`, b: [
        { p: String.raw`Tu gardes la valeur non arrondie $\rho_i = 3{,}125\cdot 10^{5}\ \mathrm{\Omega\cdot cm}$. Diviser par $0{,}25$, c'est multiplier par $4$.` },
        { f: String.raw`\frac{\rho_i}{\rho} = \frac{3{,}125\cdot 10^{5}}{0{,}25} = 3{,}125\times 4\cdot 10^{5} = 12{,}5\cdot 10^{5} = 1{,}25\cdot 10^{6}` },
        { p: String.raw`Vérification par les conductivités : $\dfrac{\gamma}{\gamma_i} = \dfrac{4}{3{,}2\cdot 10^{-6}} = 1{,}25\cdot 10^{6}$. Même rapport, comme il se doit.` },
      ] },
      { t: String.raw`Conclure`, b: [
        { p: String.raw`Un atome d'impureté pour un million d'atomes de silicium, et la résistivité est divisée par plus d'un million. Le dopage sert à régler la conductivité à la valeur qu'on veut, et à choisir le type de porteurs (trous ici).` },
      ] },
    ],
    '1.6': [
      { t: String.raw`La formule et le barreau`, b: [
        { p: String.raw`Rappel du premier chapitre : la résistance d'un barreau de longueur $L$ et de section $S$ parcouru dans sa longueur vaut $R = \rho\,\dfrac{L}{S}$.` },
        { svg: FIG_BAR, cap: String.raw`Le courant traverse la section S sur la longueur L` },
      ] },
      { t: String.raw`Mettre la géométrie en centimètres`, b: [
        { p: String.raw`Les résistivités sont en $\mathrm{\Omega\cdot cm}$ : le plus simple est de tout mettre en centimètres. $1\ \mathrm{mm} = 10^{-1}\ \mathrm{cm}$, et une surface se convertit au carré.` },
        { f: String.raw`S = 1\ \mathrm{mm^2} = \left(10^{-1}\ \mathrm{cm}\right)^{2} = 10^{-2}\ \mathrm{cm^2} \qquad \frac{L}{S} = \frac{1}{10^{-2}} = 100\ \mathrm{cm^{-1}}` },
        { warn: String.raw`$1\ \mathrm{mm^2}$ ne vaut pas $10^{-1}\ \mathrm{cm^2}$ : le facteur de conversion est au carré.` },
      ] },
      { t: String.raw`Les deux résistances`, b: [
        { f: String.raw`R_{pur} = \rho_i\,\frac{L}{S} = 3{,}125\cdot 10^{5}\times 10^{2} = 3{,}125\cdot 10^{7}\ \Omega \approx 31\ \mathrm{M\Omega}`, n: String.raw`$10^{7}\ \Omega = 10\ \mathrm{M\Omega}$.` },
        { f: String.raw`R_{\text{dopé}} = \rho\,\frac{L}{S} = 0{,}25\times 100 = 25\ \Omega` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { list: [
          String.raw`Unité : $\mathrm{\Omega\cdot cm}\times\mathrm{cm^{-1}} = \Omega$.`,
          String.raw`Même calcul en SI pour le silicium pur : $\rho_i = 3{,}125\cdot 10^{3}\ \mathrm{\Omega\cdot m}$, $L = 10^{-2}\ \mathrm{m}$, $S = 10^{-6}\ \mathrm{m^2}$, donc $\dfrac{L}{S} = 10^{4}\ \mathrm{m^{-1}}$ et $R_{pur} = 3{,}125\cdot 10^{7}\ \Omega$. Identique.`,
          String.raw`Le rapport des deux résistances vaut $1{,}25\cdot 10^{6}$, comme celui des résistivités : la géométrie est la même.`,
        ] },
      ] },
    ],
    // ================= Exercice 3 : silicium pur et température
    '2.0': [
      { t: String.raw`Le principe : les deux membres ont la même unité`, b: [
        { p: String.raw`Une formule est homogène : à gauche $n_i$ est en $\mathrm{cm^{-3}}$, donc le produit de droite aussi. Tu passes en revue les trois facteurs.` },
        { list: [
          String.raw`L'exponentielle : son argument $\dfrac{E_g}{2\,k_B\,T}$ est une énergie divisée par une énergie ($k_B$ en $\mathrm{J/K}$, fois des kelvins). Il n'a pas d'unité, et l'exponentielle non plus.`,
          String.raw`$T^{3/2}$ est en $\mathrm{K^{3/2}}$.`,
          String.raw`$A$ : c'est l'inconnue.`,
        ] },
      ] },
      { t: String.raw`Isoler A`, b: [
        { f: String.raw`A = \frac{n_i}{T^{3/2}\,\exp(\ldots)} \quad\Longrightarrow\quad [A] = \frac{\mathrm{cm^{-3}}}{\mathrm{K^{3/2}}} = \mathrm{cm^{-3}\cdot K^{-3/2}}` },
        { p: String.raw`Si l'énoncé avait donné $n_i$ en $\mathrm{m^{-3}}$, tu aurais trouvé $\mathrm{m^{-3}\cdot K^{-3/2}}$ : c'est l'écriture du cours.` },
        { warn: String.raw`Le facteur 2 du dénominateur est un nombre pur, il ne change rien à l'unité. Et ne donne pas d'unité à l'exponentielle.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`L'astuce : faire un rapport`, b: [
        { p: String.raw`Tu ne connais pas $A$. Mais on ne te demande pas $n_i(T_1)$ : on te demande par combien $n_i$ est multipliée. Tu écris la loi aux deux températures et tu divises.` },
        { f: String.raw`n_i(T_1) = A\,T_1^{3/2}\,\exp\!\left(-\frac{E_g}{2\,k_B\,T_1}\right) \qquad n_i(T_0) = A\,T_0^{3/2}\,\exp\!\left(-\frac{E_g}{2\,k_B\,T_0}\right)` },
      ] },
      { t: String.raw`Diviser membre à membre`, b: [
        { p: String.raw`$A$ se simplifie. Les puissances se regroupent : $\dfrac{T_1^{3/2}}{T_0^{3/2}} = \left(\dfrac{T_1}{T_0}\right)^{3/2}$. Pour les exponentielles, $\dfrac{\exp(a)}{\exp(b)} = \exp(a - b)$ :` },
        { f: String.raw`-\frac{E_g}{2\,k_B\,T_1} - \left(-\frac{E_g}{2\,k_B\,T_0}\right) = \frac{E_g}{2\,k_B}\left(\frac{1}{T_0} - \frac{1}{T_1}\right)` },
        { f: String.raw`\frac{n_i(T_1)}{n_i(T_0)} = \left(\frac{T_1}{T_0}\right)^{3/2}\exp\!\left[\frac{E_g}{2\,k_B}\left(\frac{1}{T_0} - \frac{1}{T_1}\right)\right]` },
        { warn: String.raw`Surveille le signe : c'est $\dfrac{1}{T_0} - \dfrac{1}{T_1}$, positif car $T_1$ est plus grand que $T_0$. L'exponentielle doit être supérieure à 1, puisque $n_i$ augmente.` },
      ] },
      { t: String.raw`Premier facteur`, b: [
        { f: String.raw`\left(\frac{T_1}{T_0}\right)^{3/2} = \left(\frac{330}{300}\right)^{3/2} = 1{,}1^{3/2} \approx 1{,}15`, n: String.raw`C'est l'aide numérique de l'énoncé.` },
      ] },
      { t: String.raw`L'argument de l'exponentielle`, b: [
        { p: String.raw`Tu réduis au même dénominateur :` },
        { f: String.raw`\frac{1}{300} - \frac{1}{330} = \frac{330 - 300}{300\times 330} = \frac{30}{300\times 330} = \frac{1}{10\times 330} = \frac{1}{3300}\ \mathrm{K^{-1}}` },
        { p: String.raw`Puis tu multiplies par $\dfrac{E_g}{2\,k_B} = 6500\ \mathrm{K}$ : les kelvins se simplifient.` },
        { f: String.raw`\frac{6500}{3300} = \frac{65}{33} \approx 1{,}97 \approx 2` },
      ] },
      { t: String.raw`Le produit, à la main`, b: [
        { f: String.raw`\frac{n_i(T_1)}{n_i(T_0)} \approx 1{,}15\times\exp(2) \approx 1{,}15\times 7{,}4` },
        { p: String.raw`Tu décomposes : $1{,}15\times 7{,}4 = 7{,}4 + 0{,}15\times 7{,}4 = 7{,}4 + 1{,}11 = 8{,}51$, soit environ $8{,}5$.` },
      ] },
      { t: String.raw`Conclure et contrôler`, b: [
        { p: String.raw`$n_i$ est bien multipliée par 8 environ : elle passe de $10^{10}$ à environ $8\cdot 10^{10}\ \mathrm{cm^{-3}}$. Sans arrondir l'argument à 2, on trouve $8{,}3$ : l'arrondi joue un peu, pas l'ordre de grandeur.` },
        { p: String.raw`Regarde d'où vient ce facteur : $1{,}15$ pour $T^{3/2}$, $7{,}4$ pour l'exponentielle. Une hausse de $10\ \%$ de la température multiplie les porteurs par 8, presque uniquement à cause de l'exponentielle.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Silicium pur : la résistivité suit n i`, b: [
        { p: String.raw`Tu reprends $\gamma_i = e\,n_i\,(\mu_n + \mu_p)$. Les mobilités sont supposées constantes et $e$ aussi : $\gamma_i$ est proportionnelle à $n_i$.` },
        { f: String.raw`n_i \to 8\,n_i \quad\Longrightarrow\quad \gamma_i \to 8\,\gamma_i \quad\Longrightarrow\quad \rho_i = \frac{1}{\gamma_i} \to \frac{\rho_i}{8}` },
        { p: String.raw`La résistivité du silicium pur est divisée par 8.` },
      ] },
      { t: String.raw`Silicium dopé : l'hypothèse tient-elle encore à T1 ?`, b: [
        { p: String.raw`La relation $p \approx N_A$ repose sur $N_A \gg n_i$. Tu la revérifies avec la nouvelle valeur de $n_i$ :` },
        { f: String.raw`n_i(T_1) \approx 8\cdot 10^{10}\ \mathrm{cm^{-3}} \ll N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}` },
        { p: String.raw`Il reste un facteur $6\cdot 10^{5}$ entre les deux. Les trous viennent toujours du dopage : $p \approx N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}}$, inchangé.` },
      ] },
      { t: String.raw`Les minoritaires à T1`, b: [
        { p: String.raw`La loi d'action de masse reste valable, avec le nouveau $n_i$ : $n_i^2 = \left(8\cdot 10^{10}\right)^2 = 64\cdot 10^{20}$.` },
        { f: String.raw`n = \frac{n_i^{2}}{N_A} = \frac{64\cdot 10^{20}}{5\cdot 10^{16}} = \frac{64}{5}\cdot 10^{4} = 12{,}8\cdot 10^{4} \approx 1{,}3\cdot 10^{5}\ \mathrm{cm^{-3}}` },
        { p: String.raw`À $T_0$ on avait $n = 2\cdot 10^{3}$ : les minoritaires ont été multipliés par $8^2 = 64$.` },
        { svg: FIG_PORT_T1, cap: String.raw`À T1 : n i et n ont monté, p n'a pas bougé` },
      ] },
      { t: String.raw`Conclure sur la résistivité du dopé`, b: [
        { p: String.raw`Dans $\gamma = e\,(n\,\mu_n + p\,\mu_p)$, le terme des électrons vaut $1{,}3\cdot 10^{5}\times 1500 \approx 2\cdot 10^{8}$, contre $2{,}5\cdot 10^{19}$ pour les trous. Il reste négligeable.` },
        { p: String.raw`Donc $\gamma \approx e\,N_A\,\mu_p = 4\ \mathrm{S/cm}$ comme à $T_0$ : la résistivité du silicium dopé ne change pas. Elle n'est pas divisée par 8. Un matériau dopé est bien moins sensible à la température qu'un matériau pur.` },
        { warn: String.raw`L'erreur classique : multiplier $p$ par 8. Les majoritaires sont fixés par le dopage, seuls les minoritaires suivent $n_i^2$.` },
      ] },
    ],
    // ================= Exercice 4 : deux zones dopées, vers la jonction PN
    '3.0': [
      { t: String.raw`La méthode en trois temps`, b: [
        { p: String.raw`Pour chaque zone, tu déroules toujours le même raisonnement :` },
        { list: [
          String.raw`la colonne de l'impureté donne son rôle (colonne 13 : accepteur, colonne 15 : donneur) et donc le type ;`,
          String.raw`les majoritaires viennent du dopage : $p \approx N_A$ en type P, $n \approx N_D$ en type N (valable car le dopage est très grand devant $n_i = 10^{10}\ \mathrm{cm^{-3}}$) ;`,
          String.raw`les minoritaires viennent de la loi d'action de masse $n\,p = n_i^2$, avec $n_i^2 = 10^{20}$.`,
        ] },
      ] },
      { t: String.raw`Zone 1 : gallium`, b: [
        { p: String.raw`Colonne 13 : 3 électrons de valence, il en manque un. Le gallium est un accepteur, il crée des trous : type P. Les trous sont majoritaires.` },
        { f: String.raw`p \approx N_A = 5\cdot 10^{16}\ \mathrm{cm^{-3}} \qquad n = \frac{n_i^{2}}{N_A} = \frac{10^{20}}{5\cdot 10^{16}} = 0{,}2\cdot 10^{4} = 2\cdot 10^{3}\ \mathrm{cm^{-3}}` },
        { p: String.raw`C'est exactement le silicium dopé de l'exercice 2.` },
      ] },
      { t: String.raw`Zone 2 : phosphore`, b: [
        { p: String.raw`Colonne 15 : 5 électrons de valence, un de trop. Le cinquième électron part dans la BC : le phosphore est un donneur, la zone est de type N. Les électrons sont majoritaires.` },
        { f: String.raw`n \approx N_D = 2\cdot 10^{16}\ \mathrm{cm^{-3}} \qquad p = \frac{n_i^{2}}{N_D} = \frac{10^{20}}{2\cdot 10^{16}} = 0{,}5\cdot 10^{4} = 5\cdot 10^{3}\ \mathrm{cm^{-3}}` },
      ] },
      { t: String.raw`Bilan et contrôle`, b: [
        { svg: FIG_TYPES, cap: String.raw`Les quatre concentrations, zone par zone` },
        { p: String.raw`Contrôle : dans chaque zone, le produit $n\,p$ doit redonner $10^{20}$. Zone 1 : $2\cdot 10^{3}\times 5\cdot 10^{16} = 10^{20}$. Zone 2 : $2\cdot 10^{16}\times 5\cdot 10^{3} = 10^{20}$.` },
        { warn: String.raw`Ne croise pas les formules : en zone N, c'est $p$ qui se calcule par $n_i^2/N_D$. La concentration qu'on calcule par la loi d'action de masse est toujours celle des minoritaires.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`Premier temps : les majoritaires diffusent`, b: [
        { p: String.raw`Regarde les concentrations de la question précédente. Il y a $2\cdot 10^{16}$ électrons par $\mathrm{cm^3}$ côté N contre $2\cdot 10^{3}$ côté P, et $5\cdot 10^{16}$ trous côté P contre $5\cdot 10^{3}$ côté N.` },
        { p: String.raw`Des porteurs libres vont spontanément de l'endroit où ils sont nombreux vers l'endroit où ils sont rares : c'est la diffusion.` },
        { svg: FIG_DIFF, cap: String.raw`Chaque type de porteur traverse la frontière vers la zone où il est rare` },
      ] },
      { t: String.raw`Deuxième temps : recombinaison, les ions restent à nu`, b: [
        { p: String.raw`Un électron arrivé côté P rencontre un trou et le comble. Un trou arrivé côté N est comblé par un électron. De part et d'autre de la frontière, les porteurs mobiles disparaissent.` },
        { p: String.raw`Les ions du dopage, eux, sont fixes. Leur charge n'est plus compensée par des porteurs :` },
        { list: [
          String.raw`côté P : les atomes de gallium qui ont capté un électron, des anions (charge négative) ;`,
          String.raw`côté N : les atomes de phosphore qui ont perdu un électron, des cations (charge positive).`,
        ] },
        { svg: FIG_ZCE, cap: String.raw`La zone de charge d'espace : deux couches d'ions fixes, de signes opposés` },
      ] },
      { t: String.raw`Le sens du champ interne`, b: [
        { p: String.raw`Un champ électrique part des charges positives et va vers les charges négatives. Les cations sont côté N, les anions côté P : le champ interne est dirigé de la zone N vers la zone P.` },
        { warn: String.raw`Piège de signe : la zone N porte les ions positifs, la zone P les ions négatifs. N et P désignent les porteurs majoritaires, pas le signe des ions.` },
      ] },
      { t: String.raw`Pourquoi la ZCE s'arrête de grandir`, b: [
        { p: String.raw`Applique la force $\vec F = q\,\vec E$ aux majoritaires qui voudraient encore traverser :` },
        { list: [
          String.raw`un trou ($q = +e$) est poussé dans le sens du champ, donc vers la zone P : il est renvoyé chez lui ;`,
          String.raw`un électron ($q = -e$) est poussé en sens inverse du champ, donc vers la zone N : renvoyé chez lui aussi.`,
        ] },
        { p: String.raw`Le champ s'oppose à la diffusion. Un équilibre s'installe, avec une barrière de potentiel $V_0$ entre les deux zones (question suivante).` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Le rapport dans le logarithme`, b: [
        { p: String.raw`Tu commences par l'intérieur du logarithme, nombres et puissances de dix séparés. Les trois concentrations sont en $\mathrm{cm^{-3}}$ : le rapport n'a pas d'unité.` },
        { f: String.raw`N_A\,N_D = (5\times 2)\cdot 10^{16+16} = 10\cdot 10^{32} = 10^{33}` },
        { f: String.raw`\frac{N_A\,N_D}{n_i^{2}} = \frac{10^{33}}{10^{20}} = 10^{13}` },
      ] },
      { t: String.raw`Le logarithme`, b: [
        { p: String.raw`Propriété : $\ln\left(a^{k}\right) = k\,\ln a$. Avec l'aide $\ln 10 \approx 2{,}3$ :` },
        { f: String.raw`\ln\!\left(10^{13}\right) = 13\times\ln 10 = 13\times 2{,}3 = 29{,}9`, n: String.raw`$13\times 2{,}3 = 13\times 2 + 13\times 0{,}3 = 26 + 3{,}9$.` },
        { warn: String.raw`C'est un logarithme népérien : $\ln(10^{13})$ ne vaut pas 13. Et c'est bien $n_i^2$ au dénominateur, pas $n_i$.` },
      ] },
      { t: String.raw`Le produit, à la main`, b: [
        { f: String.raw`V_0 = 0{,}026\times 29{,}9 \approx 0{,}026\times 30 = 0{,}78\ \mathrm{V}`, n: String.raw`$26\times 3 = 78$, puis tu replaces la virgule. Le calcul sans arrondi donne $0{,}777\ \mathrm{V}$.` },
        { svg: FIG_V0, cap: String.raw`Le potentiel monte de la zone P vers la zone N : la marche vaut V0` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { list: [
          String.raw`Unité : $\dfrac{k_B T}{e}$ est en volts et le logarithme est sans unité : $V_0$ est en volts.`,
          String.raw`Ordre de grandeur : c'est celui de la tension de seuil d'une diode au silicium (environ $0{,}6$ à $0{,}7\ \mathrm{V}$).`,
          String.raw`Cohérence avec le champ : $\vec E$ va de N vers P, donc vers les potentiels décroissants. Le potentiel est bien plus haut côté N.`,
        ] },
      ] },
    ],
  },
};

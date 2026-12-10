// Détail pas à pas du DS blanc « De l'atome à la puce », TD1 (résistivité, vitesse de dérive, condensateur plan)

// ---- Petits outils pour dessiner les schémas (SVG)
const AC = 'var(--acc)', SUN = 'var(--sun)';
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const it = (s, sub = '') => `<tspan font-style="italic">${s}</tspan>${sub ? `<tspan baseline-shift="sub" font-size="10">${sub}</tspan>` : ''}`;
const sup = (s) => `<tspan baseline-shift="super" font-size="10">${s}</tspan>`;
const T = (x, y, s, a = 'middle', c = 'currentColor') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" stroke="none" font-size="13">${s}</text>`;
const W = (...p) => `<path d="M${p.map((q) => q.join(' ')).join(' L')}"/>`;
const dash = (x1, y1, x2, y2, c = 'currentColor') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-dasharray="5 4"/>`;
const dot = (x, y, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="none"/>`;
const arrow = (x1, y1, x2, y2, c = 'currentColor') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (da) => `${(x2 - 8 * Math.cos(a + da)).toFixed(1)} ${(y2 - 8 * Math.sin(a + da)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.45)} L${x2} ${y2} L${p(-0.45)}" stroke="${c}"/>`;
};
const both = (x1, y1, x2, y2, c = 'currentColor') => arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c) + arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c);
/** Électron : petit cercle avec un signe moins. */
const elec = (x, y) => `<circle cx="${x}" cy="${y}" r="9"/>${T(x, y + 4, '−')}`;

// ---- Exercice 1 : le câble
const FIG_CABLE = svg(560, 180,
  W([110, 60], [430, 60]) + W([110, 110], [430, 110]) + `<path d="M110 60 A10 25 0 0 0 110 110"/>`
  + `<ellipse cx="430" cy="85" rx="10" ry="25" stroke="${AC}"/>`
  + T(450, 80, `section ${it('S')}`, 'start', AC) + T(450, 98, `17 mm${sup('2')}`, 'start', AC)
  + arrow(180, 85, 340, 85, SUN) + T(260, 76, `courant le long de ${it('ℓ')}`, 'middle', SUN)
  + both(110, 138, 430, 138) + T(270, 160, `${it('ℓ')} = 1 km = 10${sup('3')} m`)
  + T(270, 40, `cuivre : ${it('ρ', 'Cu')} = 1,7 µΩ·cm`));
const FIG_SECTIONS = svg(560, 190,
  `<circle cx="160" cy="85" r="30" stroke="${SUN}"/><circle cx="400" cy="85" r="38.5" stroke="${AC}"/>`
  + T(160, 24, 'cuivre', 'middle', SUN) + T(400, 24, 'aluminium', 'middle', AC)
  + T(160, 150, `${it('S')} = 17 mm${sup('2')}`) + T(160, 172, `${it('m')} = 153 kg`)
  + T(400, 150, `${it('S')} = 28 mm${sup('2')}`) + T(400, 172, `${it('m')} = 75,6 kg`)
  + T(280, 80, `même ${it('R')} = 1 Ω`) + T(280, 100, `même ${it('ℓ')} = 1 km`));
const FIG_RHO_T = svg(520, 240,
  arrow(70, 200, 470, 200) + arrow(80, 210, 80, 24) + T(478, 204, `${it('T')} (°C)`, 'start') + T(92, 30, it('ρ'), 'start')
  + W([160, 197], [160, 203]) + T(160, 220, '20') + W([400, 197], [400, 203]) + T(400, 220, '70')
  + W([77, 150], [83, 150]) + T(68, 154, it('ρ', '0'), 'end') + W([77, 70], [83, 70]) + T(68, 74, `1,2 ${it('ρ', '0')}`, 'end')
  + dash(160, 150, 160, 200, SUN) + dash(160, 150, 80, 150, SUN) + dash(400, 70, 400, 200, SUN) + dash(400, 70, 80, 70, SUN)
  + `<path d="M160 150 L400 70" stroke="${AC}"/>` + dot(160, 150, AC) + dot(400, 70, AC)
  + both(160, 180, 400, 180) + T(280, 172, `${it('T')} − ${it('T', '0')} = 50 K`)
  + T(290, 96, `pente ${it('α')} ${it('ρ', '0')}`, 'end', AC));

// ---- Exercice 2 : le barreau
const FIG_BAR_U = svg(560, 175,
  W([120, 70], [440, 70], [440, 110], [120, 110], [120, 70]) + W([120, 70], [136, 56], [456, 56], [440, 70]) + W([456, 56], [456, 96], [440, 110])
  + T(104, 95, '32 mV', 'end') + T(472, 86, '0 V', 'start')
  + arrow(200, 98, 360, 98, AC) + T(280, 88, `${it('I')} = 3,2 A`, 'middle', AC)
  + arrow(440, 134, 120, 134, SUN) + T(280, 156, `${it('U')} = 32 mV − 0 V = 32 mV`, 'middle', SUN)
  + T(280, 40, `${it('ℓ')} = 2 m, section ${it('S')} = ${it('a')}${sup('2')} = 4 mm${sup('2')}`));
const FIG_BAR_SENS = svg(560, 170,
  W([120, 60], [440, 60], [440, 120], [120, 120], [120, 60])
  + T(104, 94, '32 mV', 'end') + T(456, 94, '0 V', 'start') + T(120, 44, 'potentiel haut') + T(440, 44, 'potentiel bas')
  + arrow(160, 78, 290, 78, SUN) + T(300, 82, it('E'), 'start', SUN)
  + arrow(160, 104, 290, 104, AC) + T(300, 108, it('j'), 'start', AC)
  + elec(405, 90) + arrow(392, 90, 345, 90)
  + T(280, 146, `électron : force −${it('e')}${it('E')}, il part vers la gauche`));
const FIG_TRANCHE = svg(560, 185,
  W([80, 60], [480, 60]) + W([80, 120], [480, 120]) + dash(230, 60, 230, 120)
  + `<path d="M330 50 L330 130" stroke="${AC}"/>` + T(338, 46, `section ${it('S')}`, 'start', AC)
  + [[250, 76], [282, 100], [262, 108], [300, 80]].map(([x, y]) => dot(x, y, SUN)).join('')
  + arrow(246, 90, 316, 90, SUN) + T(160, 94, `vitesse ${it('v')}`, 'middle', SUN)
  + both(230, 142, 330, 142) + T(280, 162, `${it('v')} Δ${it('t')}`)
  + T(280, 30, `volume de la tranche : ${it('S')} ${it('v')} Δ${it('t')}`, 'end')
  + T(410, 94, 'déjà passés'));

// ---- Exercice 3 : la pastille
const FIG_PASTILLE = svg(560, 200,
  W([200, 50], [360, 50], [360, 150], [200, 150], [200, 50])
  + T(186, 104, '3 V', 'end') + T(374, 104, '0 V', 'start') + T(280, 36, 'silicium')
  + arrow(230, 88, 330, 88, SUN) + T(280, 76, `${it('E')} = ${it('U')}/${it('e')}`, 'middle', SUN)
  + elec(322, 122) + arrow(309, 122, 250, 122) + T(240, 126, it('v'), 'end')
  + both(200, 170, 360, 170) + T(280, 190, `${it('e')} = 0,3 mm = 3·10${sup('−4')} m`));

// ---- Exercice 4 : le condensateur plan
const condo = (diel) => svg(560, 225,
  `<path d="M220 40 L220 160 M340 40 L340 160" stroke-width="3"/>` + W([220, 100], [120, 100]) + W([340, 100], [440, 100])
  + `<circle cx="117" cy="100" r="3"/><circle cx="443" cy="100" r="3"/>`
  + [58, 82, 122, 146].map((y) => T(208, y, '+', 'middle', SUN) + T(352, y, '−', 'middle', AC)).join('')
  + T(165, 90, `+${it('Q')}`, 'middle', SUN) + T(395, 90, `−${it('Q')}`, 'middle', AC)
  + (diel
    ? `<rect x="227" y="44" width="106" height="112" stroke="${AC}" stroke-dasharray="5 4"/>` + T(280, 96, 'diélectrique', 'middle', AC) + T(280, 116, `${it('ε', 'r')} = 5`, 'middle', AC)
    : arrow(240, 70, 320, 70) + arrow(240, 134, 320, 134) + T(280, 106, 'vide'))
  + both(220, 178, 340, 178) + T(280, 196, `${it('e')} = 0,9 mm`)
  + T(280, 218, `armatures de surface ${it('S')} = 100 cm${sup('2')} = 10${sup('−2')} m${sup('2')}`));
const FIG_CONDO = condo(false), FIG_CONDO_D = condo(true);

export default {
  'elec-td1': {
    // ================= Exercice 1 : cuivre ou aluminium
    '0.0': [
      { t: String.raw`Ce qu'on cherche et la formule du cours`, b: [
        { p: String.raw`On connaît le matériau (sa résistivité $\rho$) et la géométrie du câble (longueur $\ell$, section $S$). Le cours relie les trois à la résistance :` },
        { f: String.raw`R = \rho\,\frac{\ell}{S}`, n: String.raw`$\ell$ est la longueur parcourue par le courant, $S$ la surface qu'il traverse.` },
        { svg: FIG_CABLE, cap: String.raw`Le câble : le courant suit la longueur $\ell$ et traverse la section $S$` },
        { p: String.raw`Plus le câble est long, plus il résiste. Plus il est gros, moins il résiste. La formule dit exactement cela.` },
      ] },
      { t: String.raw`Tout convertir en unités SI avant de calculer`, b: [
        { p: String.raw`Sans calculatrice, la seule vraie difficulté est ici. On convertit une grandeur à la fois.` },
        { list: [
          String.raw`Résistivité : $1\ \mathrm{\mu\Omega} = 10^{-6}\ \Omega$ et $1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$, donc $1{,}7\ \mathrm{\mu\Omega\cdot cm} = 1{,}7\cdot 10^{-6}\times 10^{-2} = 1{,}7\cdot 10^{-8}\ \mathrm{\Omega\cdot m}$.`,
          String.raw`Section : $1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$, donc $1\ \mathrm{mm^2} = (10^{-3})^2 = 10^{-6}\ \mathrm{m^2}$ et $S = 17\cdot 10^{-6}\ \mathrm{m^2}$.`,
          String.raw`Longueur : $\ell = 1\ \mathrm{km} = 10^{3}\ \mathrm{m}$.`,
        ] },
        { warn: String.raw`Une surface se convertit avec le carré du facteur : $1\ \mathrm{mm^2}$ vaut $10^{-6}\ \mathrm{m^2}$, pas $10^{-3}$.` },
      ] },
      { t: String.raw`Le calcul, puissances de dix à part`, b: [
        { p: String.raw`On remplace, puis on regroupe d'abord le numérateur.` },
        { f: String.raw`R = \frac{1{,}7\cdot 10^{-8}\times 10^{3}}{17\cdot 10^{-6}} = \frac{1{,}7\cdot 10^{-5}}{17\cdot 10^{-6}}`, n: String.raw`Au numérateur : $10^{-8}\times 10^{3} = 10^{-8+3} = 10^{-5}$.` },
        { p: String.raw`Astuce : $17\cdot 10^{-6} = 1{,}7\times 10\times 10^{-6} = 1{,}7\cdot 10^{-5}$. Le numérateur et le dénominateur sont alors identiques.` },
        { f: String.raw`R = \frac{1{,}7\cdot 10^{-5}}{1{,}7\cdot 10^{-5}} = 1\ \Omega` },
      ] },
      { t: String.raw`Contrôle : unité et ordre de grandeur`, b: [
        { p: String.raw`Unité : $\mathrm{\Omega\cdot m}\times\mathrm{m}/\mathrm{m^2} = \Omega$. C'est bon.` },
        { p: String.raw`Ordre de grandeur : $1\ \Omega$ pour un kilomètre de gros câble en cuivre, c'est raisonnable. Si tu trouves $10^{-3}\ \Omega$ ou $1000\ \Omega$, cherche une conversion oubliée.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Ce qui est imposé, ce qui est cherché`, b: [
        { p: String.raw`Cette fois on impose $R = 1\ \Omega$ et $\ell = 10^{3}\ \mathrm{m}$. Le matériau change ($\rho_{Al}$), et on cherche la section. C'est la même formule, à retourner.` },
      ] },
      { t: String.raw`Isoler la section`, b: [
        { p: String.raw`On part de $R = \rho_{Al}\,\ell/S_{Al}$. On multiplie les deux membres par $S_{Al}$, puis on divise par $R$.` },
        { f: String.raw`R\,S_{Al} = \rho_{Al}\,\ell \quad\Rightarrow\quad S_{Al} = \rho_{Al}\,\frac{\ell}{R}` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`Même conversion qu'à la question 1 : $\rho_{Al} = 2{,}8\ \mathrm{\mu\Omega\cdot cm} = 2{,}8\cdot 10^{-8}\ \mathrm{\Omega\cdot m}$.` },
        { f: String.raw`S_{Al} = \frac{2{,}8\cdot 10^{-8}\times 10^{3}}{1} = 2{,}8\cdot 10^{-5}\ \mathrm{m^2}` },
        { p: String.raw`On revient en $\mathrm{mm^2}$ en faisant apparaître $10^{-6}$ : $2{,}8\cdot 10^{-5} = 28\cdot 10^{-6}\ \mathrm{m^2}$.` },
        { f: String.raw`S_{Al} = 28\ \mathrm{mm^2}` },
      ] },
      { t: String.raw`Contrôle par proportionnalité`, b: [
        { p: String.raw`À $R$ et $\ell$ fixés, $S = \rho\,\ell/R$ est proportionnelle à $\rho$. L'aluminium conduit moins bien, il lui faut donc une section plus grande, dans le rapport des résistivités.` },
        { f: String.raw`\frac{S_{Al}}{S_{Cu}} = \frac{\rho_{Al}}{\rho_{Cu}} = \frac{2{,}8}{1{,}7} \quad\text{et}\quad \frac{28}{17} = \frac{2{,}8}{1{,}7}`, n: String.raw`Les deux rapports sont égaux : le résultat est cohérent.` },
      ] },
    ],
    '0.2': [
      { t: String.raw`La masse d'un câble : masse volumique fois volume`, b: [
        { p: String.raw`Le câble est un cylindre de section $S$ et de longueur $\ell$. Son volume est $S\,\ell$, donc sa masse est :` },
        { f: String.raw`m = m_0\,S\,\ell` },
        { p: String.raw`Conversion de la masse volumique : $1\ \mathrm{g} = 10^{-3}\ \mathrm{kg}$ et $1\ \mathrm{cm^3} = (10^{-2})^3 = 10^{-6}\ \mathrm{m^3}$, donc $1\ \mathrm{g/cm^3} = 10^{-3}/10^{-6} = 10^{3}\ \mathrm{kg/m^3}$.` },
        { list: [
          String.raw`Cuivre : $m_{0,Cu} = 9{,}0\cdot 10^{3}\ \mathrm{kg/m^3}$.`,
          String.raw`Aluminium : $m_{0,Al} = 2{,}7\cdot 10^{3}\ \mathrm{kg/m^3}$.`,
        ] },
      ] },
      { t: String.raw`Masse du câble en cuivre`, b: [
        { f: String.raw`m_{Cu} = 9{,}0\cdot 10^{3}\times 17\cdot 10^{-6}\times 10^{3}` },
        { p: String.raw`Les puissances de dix d'abord : $10^{3}\times 10^{-6}\times 10^{3} = 10^{0} = 1$. Il reste les nombres : $9\times 17 = 9\times 10 + 9\times 7 = 90 + 63 = 153$.` },
        { f: String.raw`m_{Cu} = 153\ \mathrm{kg}` },
      ] },
      { t: String.raw`Masse du câble en aluminium, et choix`, b: [
        { f: String.raw`m_{Al} = 2{,}7\cdot 10^{3}\times 28\cdot 10^{-6}\times 10^{3}` },
        { p: String.raw`Les puissances de dix donnent encore 1. Puis $2{,}7\times 28 = 2{,}7\times 30 - 2{,}7\times 2 = 81 - 5{,}4 = 75{,}6$.` },
        { f: String.raw`m_{Al} = 75{,}6\ \mathrm{kg}` },
        { svg: FIG_SECTIONS, cap: String.raw`À résistance égale, le câble en aluminium est plus gros mais environ deux fois plus léger` },
        { p: String.raw`Une ligne aérienne est suspendue entre des pylônes : c'est le poids qui compte. On choisit l'aluminium.` },
      ] },
      { t: String.raw`Cas général : éliminer la section`, b: [
        { p: String.raw`On veut une formule où n'apparaissent que les grandeurs imposées ($R$, $\ell$) et le matériau. La section n'est pas libre : c'est la résistance qui la fixe, $S = \rho\,\ell/R$ (question 2). On la remplace dans la masse.` },
        { f: String.raw`m = m_0\,S\,\ell = m_0\times\frac{\rho\,\ell}{R}\times\ell = \frac{\rho\,m_0\,\ell^{2}}{R}` },
        { p: String.raw`À $\ell$ et $R$ fixés, $\ell^2/R$ est le même nombre pour les deux câbles. La masse ne dépend donc du matériau que par le produit $\rho\,m_0$ : le plus léger est celui dont le produit est le plus petit.` },
      ] },
      { t: String.raw`Vérifier le critère sur les deux métaux`, b: [
        { p: String.raw`On peut garder les unités de l'énoncé, puisqu'on ne fait que comparer.` },
        { list: [
          String.raw`Cuivre : $\rho\,m_0 = 1{,}7\times 9{,}0 = 15{,}3$.`,
          String.raw`Aluminium : $\rho\,m_0 = 2{,}8\times 2{,}7 = 7{,}56$.`,
        ] },
        { p: String.raw`Rapport : $7{,}56/15{,}3 \approx 0{,}49$. On retrouve bien le rapport des masses, $75{,}6/153 \approx 0{,}49$.` },
        { warn: String.raw`Comparer seulement les masses volumiques ne suffit pas, comparer seulement les résistivités non plus. Le cuivre conduit mieux, mais pas assez pour compenser sa masse volumique.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Le principe : les contributions s'ajoutent`, b: [
        { p: String.raw`Rappel du cours (loi de Matthiessen) : chaque cause de collisions ajoute sa part à la résistivité. Ici on part du cuivre pur et on ajoute la part de chaque impureté.` },
        { f: String.raw`\rho_{com} = \rho_{Cu} + \Delta\rho_{Fe} + \Delta\rho_{Cr} + \Delta\rho_{Ag}` },
        { p: String.raw`Tout est donné en $\mathrm{\mu\Omega\cdot cm}$ : on reste dans cette unité jusqu'au bout, inutile de convertir.` },
      ] },
      { t: String.raw`Chaque contribution par une règle de trois`, b: [
        { p: String.raw`L'énoncé donne l'ajout pour 100 ppm. Pour une teneur $c$ en ppm, l'ajout est (valeur pour 100 ppm) $\times\ c/100$.` },
        { list: [
          String.raw`Fer, 50 ppm : la moitié de 100 ppm, donc $0{,}10\times 50/100 = 0{,}10\times 0{,}5 = 0{,}05\ \mathrm{\mu\Omega\cdot cm}$.`,
          String.raw`Chrome, 200 ppm : le double, donc $0{,}05\times 200/100 = 0{,}05\times 2 = 0{,}10\ \mathrm{\mu\Omega\cdot cm}$.`,
          String.raw`Argent, 400 ppm : le quadruple, donc $0{,}005\times 400/100 = 0{,}005\times 4 = 0{,}02\ \mathrm{\mu\Omega\cdot cm}$.`,
        ] },
      ] },
      { t: String.raw`La résistivité du cuivre du commerce`, b: [
        { f: String.raw`\Delta\rho = 0{,}05 + 0{,}10 + 0{,}02 = 0{,}17\ \mathrm{\mu\Omega\cdot cm}` },
        { f: String.raw`\rho_{com} = 1{,}7 + 0{,}17 = 1{,}87\ \mathrm{\mu\Omega\cdot cm}` },
        { warn: String.raw`Une impureté augmente toujours la résistivité, même l'argent qui est meilleur conducteur que le cuivre. Ne retranche jamais une contribution.` },
      ] },
      { t: String.raw`La résistance sans refaire tout le calcul`, b: [
        { p: String.raw`Le câble garde la même longueur et la même section. Dans $R = \rho\,\ell/S$, seul $\rho$ change : la résistance est multipliée par le même facteur que la résistivité.` },
        { f: String.raw`\frac{R_{com}}{R} = \frac{\rho_{com}}{\rho_{Cu}} = \frac{1{,}87}{1{,}7}` },
        { p: String.raw`Division à la main : $1{,}87 = 1{,}7 + 0{,}17$ et $0{,}17$ est exactement le dixième de $1{,}7$. Donc $1{,}87/1{,}7 = 1 + 0{,}1 = 1{,}1$.` },
        { f: String.raw`R_{com} = 1{,}1\times 1\ \Omega = 1{,}1\ \Omega`, n: String.raw`Les impuretés coûtent $10\ \%$ de résistance en plus.` },
      ] },
    ],
    '0.4': [
      { t: String.raw`Le facteur de température`, b: [
        { p: String.raw`La loi donnée dit que la résistivité est multipliée par $1 + \alpha\,(T - T_0)$. On calcule ce facteur seul.` },
        { p: String.raw`L'écart de température vaut $70 - 20 = 50\ ^\circ\mathrm{C}$. Un écart est le même en degrés Celsius et en kelvins : $T - T_0 = 50\ \mathrm{K}$.` },
        { f: String.raw`\alpha\,(T - T_0) = 4\cdot 10^{-3}\times 50 = 200\cdot 10^{-3} = 0{,}2 \quad\Rightarrow\quad 1 + \alpha\,(T - T_0) = 1{,}2` },
        { svg: FIG_RHO_T, cap: String.raw`La résistivité d'un métal monte en ligne droite avec la température` },
      ] },
      { t: String.raw`De la résistivité à la résistance`, b: [
        { p: String.raw`Comme à la question 4, la géométrie ne change pas : $R$ est multipliée par le même facteur que $\rho$.` },
        { f: String.raw`R(70\ ^\circ\mathrm{C}) = 1{,}2\times R(20\ ^\circ\mathrm{C}) = 1{,}2\times 1\ \Omega = 1{,}2\ \Omega` },
        { warn: String.raw`Ne convertis pas $70\ ^\circ\mathrm{C}$ en kelvins pour le mettre seul dans la formule : c'est la différence $T - T_0$ qui compte.` },
      ] },
      { t: String.raw`Relier le nombre d'électrons par seconde à la résistance`, b: [
        { p: String.raw`Le courant est la charge qui traverse la section par seconde. Chaque électron porte la charge $e$, donc s'il en passe $x$ par seconde, $I = x\,e$.` },
        { f: String.raw`x = \frac{I}{e} \quad\text{avec}\quad I = \frac{U}{R} \quad\Rightarrow\quad x = \frac{U}{R\,e}` },
        { p: String.raw`$U$ et $e$ ne changent pas. Donc $x$ est inversement proportionnel à $R$.` },
      ] },
      { t: String.raw`Le facteur multiplicatif`, b: [
        { p: String.raw`$R$ est multipliée par $1{,}2$, donc $x$ est divisé par $1{,}2$.` },
        { f: String.raw`\frac{x(70\ ^\circ\mathrm{C})}{x(20\ ^\circ\mathrm{C})} = \frac{1}{1{,}2} = \frac{10}{12} = \frac{5}{6} \approx 0{,}83` },
        { p: String.raw`Le débit d'électrons baisse d'environ $17\ \%$. Dans un métal, chauffer ne crée aucun porteur : cela augmente seulement les collisions.` },
      ] },
    ],

    // ================= Exercice 2 : le barreau
    '1.0': [
      { t: String.raw`Lire la figure : tension, courant, section`, b: [
        { p: String.raw`La tension aux bornes du barreau est la différence de potentiel entre ses deux extrémités. Le courant est donné. La section est un carré de côté $a$.` },
        { svg: FIG_BAR_U, cap: String.raw`Le barreau : tension $U$ entre les extrémités, courant $I$ dans la longueur` },
        { f: String.raw`U = 32\ \mathrm{mV} = 32\cdot 10^{-3}\ \mathrm{V} \qquad S = a^2 = (2\ \mathrm{mm})^2 = 4\ \mathrm{mm^2} = 4\cdot 10^{-6}\ \mathrm{m^2}` },
      ] },
      { t: String.raw`La résistance par la loi d'Ohm`, b: [
        { p: String.raw`On connaît $U$ et $I$ : c'est la loi d'Ohm $U = R\,I$, pas besoin du matériau.` },
        { f: String.raw`R = \frac{U}{I} = \frac{32\cdot 10^{-3}}{3{,}2} = \frac{32}{3{,}2}\cdot 10^{-3} = 10\cdot 10^{-3} = 10^{-2}\ \Omega`, n: String.raw`Soit $10\ \mathrm{m\Omega}$.` },
      ] },
      { t: String.raw`La conductivité : retourner la formule de la résistance`, b: [
        { p: String.raw`Rappel du cours : $R = \dfrac{\ell}{\gamma\,S}$, où $\gamma = 1/\rho$ est la conductivité. On multiplie par $\gamma$ et on divise par $R$.` },
        { f: String.raw`\gamma = \frac{\ell}{R\,S} = \frac{2}{10^{-2}\times 4\cdot 10^{-6}} = \frac{2}{4\cdot 10^{-8}}` },
        { p: String.raw`On sépare les nombres et les puissances de dix : $2/4 = 0{,}5$ et $1/10^{-8} = 10^{8}$.` },
        { f: String.raw`\gamma = 0{,}5\cdot 10^{8} = 5\cdot 10^{7}\ \mathrm{S/m}` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`Le cours donne pour le cuivre environ $6\cdot 10^{7}\ \mathrm{S/m}$. Trouver $5\cdot 10^{7}\ \mathrm{S/m}$ pour un métal est donc du bon ordre de grandeur.` },
        { warn: String.raw`Si tu laisses $S = 4$ (en $\mathrm{mm^2}$), tu trouves $\gamma = 50\ \mathrm{S/m}$ : un métal un million de fois trop mauvais conducteur.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Deux définitions à connaître`, b: [
        { list: [
          String.raw`La densité de courant est le courant par unité de surface traversée : $j = I/S$, en $\mathrm{A/m^2}$.`,
          String.raw`Dans un barreau homogène, le champ est uniforme et vaut la tension divisée par la longueur : $E = U/\ell$, en $\mathrm{V/m}$.`,
        ] },
        { p: String.raw`Les grandeurs $U$, $I$, $S$ et $\ell$ sont celles du schéma de la question 1.` },
      ] },
      { t: String.raw`Calcul de la densité de courant`, b: [
        { f: String.raw`j = \frac{I}{S} = \frac{3{,}2}{4\cdot 10^{-6}} = \frac{3{,}2}{4}\cdot 10^{6} = 0{,}8\cdot 10^{6} = 8\cdot 10^{5}\ \mathrm{A/m^2}` },
      ] },
      { t: String.raw`Calcul du champ électrique`, b: [
        { f: String.raw`E = \frac{U}{\ell} = \frac{32\cdot 10^{-3}}{2} = 16\cdot 10^{-3} = 1{,}6\cdot 10^{-2}\ \mathrm{V/m}` },
      ] },
      { t: String.raw`Vérifier la loi d'Ohm locale`, b: [
        { p: String.raw`La loi d'Ohm locale est $\vec j = \gamma\,\vec E$. On calcule $\gamma\,E$ de son côté et on compare à $j$.` },
        { f: String.raw`\gamma\,E = 5\cdot 10^{7}\times 1{,}6\cdot 10^{-2} = (5\times 1{,}6)\cdot 10^{7-2} = 8\cdot 10^{5}\ \mathrm{A/m^2}` },
        { p: String.raw`C'est bien la valeur de $j$. Ce n'est pas un hasard : $j = \gamma E$ est la loi $U = R\,I$ écrite en un point. En effet $\gamma E = \dfrac{\ell}{R\,S}\times\dfrac{U}{\ell} = \dfrac{U}{R\,S} = \dfrac{I}{S}$.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`Le champ descend les potentiels`, b: [
        { p: String.raw`Règle du cours : $\vec E$ est dirigé des potentiels élevés vers les potentiels faibles. La gauche est à $32\ \mathrm{mV}$, la droite à $0\ \mathrm{V}$ : $\vec E$ pointe de la gauche vers la droite.` },
        { svg: FIG_BAR_SENS, cap: String.raw`$\vec E$ et $\vec j$ vers la droite, les électrons vers la gauche` },
      ] },
      { t: String.raw`La densité de courant suit le champ`, b: [
        { p: String.raw`$\vec j = \gamma\,\vec E$ et $\gamma$ est un nombre positif. Multiplier un vecteur par un nombre positif ne change pas son sens : $\vec j$ va aussi de la gauche vers la droite. C'est le sens conventionnel du courant, du potentiel haut vers le potentiel bas.` },
      ] },
      { t: String.raw`Les électrons remontent le champ`, b: [
        { p: String.raw`Une charge $q$ subit la force $\vec F = q\,\vec E$. Pour un électron, $q = -e$ est négative : $\vec F = -e\,\vec E$ est opposée au champ. Les électrons vont donc de la droite vers la gauche, vers le potentiel le plus élevé.` },
        { warn: String.raw`Sens du courant et sens des électrons sont opposés. Et dans un métal, seuls les électrons libres se déplacent : les noyaux restent en place.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`Une densité : un nombre divisé par un volume`, b: [
        { p: String.raw`$n$ est le nombre d'électrons libres par mètre cube. On connaît le nombre total $N$ dans le barreau : il reste à calculer le volume du barreau, en $\mathrm{m^3}$.` },
        { f: String.raw`n = \frac{N}{\text{volume}} = \frac{N}{S\,\ell}` },
      ] },
      { t: String.raw`Le volume du barreau`, b: [
        { p: String.raw`Le barreau est un pavé de section $S = 4\cdot 10^{-6}\ \mathrm{m^2}$ (question 1) et de longueur $\ell = 2\ \mathrm{m}$.` },
        { f: String.raw`S\,\ell = 4\cdot 10^{-6}\times 2 = 8\cdot 10^{-6}\ \mathrm{m^3}`, n: String.raw`Soit $8\ \mathrm{cm^3}$.` },
      ] },
      { t: String.raw`Le calcul et son contrôle`, b: [
        { f: String.raw`n = \frac{8\cdot 10^{23}}{8\cdot 10^{-6}} = \frac{8}{8}\cdot 10^{23-(-6)} = 10^{29}\ \mathrm{m^{-3}}` },
        { p: String.raw`Diviser par $10^{-6}$ revient à multiplier par $10^{6}$ : l'exposant monte de 23 à 29.` },
        { p: String.raw`Contrôle : $1\ \mathrm{m^3} = 10^{6}\ \mathrm{cm^3}$, donc $n = 10^{23}\ \mathrm{cm^{-3}}$. C'est l'ordre de grandeur d'un métal (environ un électron libre par atome).` },
      ] },
    ],
    '1.4': [
      { t: String.raw`D'où vient la relation entre $j$ et la vitesse`, b: [
        { p: String.raw`Pendant une durée $\Delta t$, les électrons avancent de $v\,\Delta t$. Ceux qui traversent la section $S$ sont ceux de la tranche de longueur $v\,\Delta t$ située juste avant elle.` },
        { svg: FIG_TRANCHE, cap: String.raw`Les électrons de la tranche de longueur $v\,\Delta t$ traversent $S$ pendant $\Delta t$` },
        { p: String.raw`Cette tranche contient $n\,S\,v\,\Delta t$ électrons, soit une charge $n\,e\,S\,v\,\Delta t$. Le courant est cette charge divisée par $\Delta t$ : $I = n\,e\,S\,v$. En divisant par $S$ :` },
        { f: String.raw`j = n\,e\,v`, n: String.raw`En norme. Ici $e$ est la charge élémentaire.` },
      ] },
      { t: String.raw`Isoler la vitesse et calculer le dénominateur`, b: [
        { f: String.raw`v = \frac{j}{n\,e}` },
        { p: String.raw`On calcule d'abord $n\,e$, qui resservira : $10^{29}\times 1{,}6\cdot 10^{-19} = 1{,}6\cdot 10^{29-19} = 1{,}6\cdot 10^{10}\ \mathrm{C/m^3}$.` },
      ] },
      { t: String.raw`La vitesse de dérive`, b: [
        { f: String.raw`v = \frac{8\cdot 10^{5}}{1{,}6\cdot 10^{10}} = \frac{8}{1{,}6}\cdot 10^{5-10} = 5\cdot 10^{-5}\ \mathrm{m/s}`, n: String.raw`$8/1{,}6 = 80/16 = 5$.` },
        { p: String.raw`Soit $0{,}05\ \mathrm{mm/s}$ : les électrons dérivent très lentement. Ce n'est pas une erreur, c'est normal pour un métal, car les porteurs sont extrêmement nombreux.` },
      ] },
      { t: String.raw`La mobilité`, b: [
        { p: String.raw`Rappel du cours : la vitesse de dérive est proportionnelle au champ, $v = \mu\,E$. La mobilité $\mu$ dit à quel point les électrons répondent au champ.` },
        { f: String.raw`\mu = \frac{v}{E} = \frac{5\cdot 10^{-5}}{1{,}6\cdot 10^{-2}} = \frac{5}{1{,}6}\cdot 10^{-5-(-2)} = 3{,}125\cdot 10^{-3} \approx 3{,}1\cdot 10^{-3}\ \mathrm{m^2/(V\cdot s)}`, n: String.raw`$5/1{,}6 = 50/16 = 25/8 = 3{,}125$.` },
        { p: String.raw`Unité : $(\mathrm{m/s})/(\mathrm{V/m}) = \mathrm{m^2/(V\cdot s)}$.` },
      ] },
      { t: String.raw`Contrôle par une autre formule du cours`, b: [
        { p: String.raw`Le cours donne aussi $\gamma = n\,e\,\mu$. On doit retrouver la même mobilité avec la conductivité de la question 1.` },
        { f: String.raw`\mu = \frac{\gamma}{n\,e} = \frac{5\cdot 10^{7}}{1{,}6\cdot 10^{10}} = \frac{5}{1{,}6}\cdot 10^{-3} \approx 3{,}1\cdot 10^{-3}\ \mathrm{m^2/(V\cdot s)}` },
      ] },
    ],
    '1.5': [
      { t: String.raw`Nombre d'électrons par seconde`, b: [
        { p: String.raw`Un courant de $I$ ampères, c'est $I$ coulombs qui traversent la section chaque seconde. Chaque électron apporte $e$ coulombs. Le nombre d'électrons par seconde est donc $x = I/e$.` },
        { f: String.raw`x = \frac{I}{e} = \frac{3{,}2}{1{,}6\cdot 10^{-19}} = \frac{3{,}2}{1{,}6}\cdot 10^{19} = 2\cdot 10^{19}\ \text{électrons par seconde}` },
      ] },
      { t: String.raw`Temps de traversée du barreau`, b: [
        { p: String.raw`Un électron avance à la vitesse constante $v = 5\cdot 10^{-5}\ \mathrm{m/s}$ (question 5) sur la longueur $\ell = 2\ \mathrm{m}$. Temps égale distance divisée par vitesse.` },
        { f: String.raw`t = \frac{\ell}{v} = \frac{2}{5\cdot 10^{-5}} = \frac{2}{5}\cdot 10^{5} = 0{,}4\cdot 10^{5} = 4\cdot 10^{4}\ \mathrm{s}` },
      ] },
      { t: String.raw`Convertir en heures, à la main`, b: [
        { p: String.raw`Une heure dure $3600\ \mathrm{s}$. On divise : $40\,000/3600 = 400/36 = 100/9 \approx 11{,}1$.` },
        { f: String.raw`t \approx 11\ \mathrm{h}` },
      ] },
      { t: String.raw`Commentaire attendu`, b: [
        { p: String.raw`Un électron met une demi-journée à traverser $2\ \mathrm{m}$, et pourtant le courant s'établit tout de suite quand on branche le barreau.` },
        { p: String.raw`Il n'y a pas de contradiction. Ce qui se propage très vite, c'est le champ électrique. Dès qu'il est établi, tous les électrons libres du barreau se mettent à dériver presque en même temps. Les électrons qui sortent à un bout ne sont pas ceux qui viennent d'entrer à l'autre.` },
      ] },
    ],

    // ================= Exercice 3 : la thermistance
    '2.0': [
      { t: String.raw`Le schéma : où est le champ, sur quelle distance`, b: [
        { p: String.raw`La tension $U$ est appliquée entre les deux faces du disque. Le courant traverse donc la pastille dans son épaisseur $e$ : c'est $e$ qui joue le rôle de longueur.` },
        { svg: FIG_PASTILLE, cap: String.raw`La pastille vue en coupe : champ de la face à $3\ \mathrm{V}$ vers la face à $0\ \mathrm{V}$, électrons en sens inverse` },
        { warn: String.raw`Dans cet exercice, $e$ est l'épaisseur, pas la charge élémentaire.` },
      ] },
      { t: String.raw`Le champ électrique`, b: [
        { p: String.raw`Champ uniforme : tension divisée par la distance entre les faces. On convertit d'abord $e = 0{,}3\ \mathrm{mm} = 0{,}3\cdot 10^{-3} = 3\cdot 10^{-4}\ \mathrm{m}$.` },
        { f: String.raw`E = \frac{U}{e} = \frac{3}{3\cdot 10^{-4}} = \frac{3}{3}\cdot 10^{4} = 10^{4}\ \mathrm{V/m}` },
        { warn: String.raw`On divise la tension par l'épaisseur. Écrire $E = U\,e$ ou $E = e/U$ est l'erreur classique : vérifie avec l'unité, des volts par mètre.` },
      ] },
      { t: String.raw`La vitesse de dérive`, b: [
        { p: String.raw`L'énoncé rappelle $v = \mu\,E$. On prend la mobilité des électrons $\mu_n$.` },
        { f: String.raw`v = \mu_n\,E = 0{,}15\times 10^{4} = 1{,}5\cdot 10^{3} = 1500\ \mathrm{m/s}` },
        { p: String.raw`Unité : $\mathrm{m^2/(V\cdot s)}\times\mathrm{V/m} = \mathrm{m/s}$.` },
      ] },
      { t: String.raw`Comparer avec le barreau métallique`, b: [
        { p: String.raw`Dans le barreau de l'exercice 2, $v = 5\cdot 10^{-5}\ \mathrm{m/s}$. Ici la vitesse est énorme en comparaison. Deux raisons, qu'on chiffre :` },
        { list: [
          String.raw`La mobilité : $0{,}15/(3{,}1\cdot 10^{-3}) \approx 48$, soit environ 50 fois plus grande dans le silicium.`,
          String.raw`Le champ : $10^{4}/(1{,}6\cdot 10^{-2}) \approx 6\cdot 10^{5}$, soit plusieurs centaines de milliers de fois plus fort (3 V sur une épaisseur minuscule).`,
        ] },
      ] },
    ],
    '2.1': [
      { t: String.raw`Distance, vitesse, temps`, b: [
        { p: String.raw`L'électron traverse l'épaisseur $e$ (voir le schéma de la question 1) à la vitesse constante $v$. Le temps de transit est la distance divisée par la vitesse.` },
        { f: String.raw`t = \frac{e}{v}` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`On écrit la vitesse en puissance de dix : $1500 = 1{,}5\cdot 10^{3}\ \mathrm{m/s}$.` },
        { f: String.raw`t = \frac{3\cdot 10^{-4}}{1{,}5\cdot 10^{3}} = \frac{3}{1{,}5}\cdot 10^{-4-3} = 2\cdot 10^{-7}\ \mathrm{s}` },
        { p: String.raw`En microsecondes : $2\cdot 10^{-7} = 0{,}2\cdot 10^{-6}\ \mathrm{s} = 0{,}2\ \mathrm{\mu s}$.` },
      ] },
      { t: String.raw`Contrôle`, b: [
        { p: String.raw`Ce temps très court dit à quelle vitesse le composant peut réagir. À comparer aux 11 heures du barreau : trajet beaucoup plus court et électrons beaucoup plus rapides.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Remplacer pas à pas jusqu'aux données`, b: [
        { p: String.raw`On veut une formule avec seulement $e$, $\mu_n$ et $U$. On part de $t = e/v$ et on remplace ce qu'on ne veut pas voir : d'abord $v$, puis $E$.` },
        { f: String.raw`t = \frac{e}{v} = \frac{e}{\mu_n\,E}`, n: String.raw`On a remplacé $v = \mu_n\,E$.` },
        { f: String.raw`t = \frac{e}{\mu_n\,\dfrac{U}{e}}`, n: String.raw`On a remplacé $E = U/e$.` },
      ] },
      { t: String.raw`Simplifier la fraction à étages`, b: [
        { p: String.raw`Diviser par $U/e$, c'est multiplier par $e/U$.` },
        { f: String.raw`t = \frac{e}{\mu_n}\times\frac{e}{U} = \frac{e^{2}}{\mu_n\,U}` },
        { p: String.raw`Contrôle numérique : $(3\cdot 10^{-4})^2/(0{,}15\times 3) = 9\cdot 10^{-8}/0{,}45 = 2\cdot 10^{-7}\ \mathrm{s}$. On retrouve la question 2.` },
      ] },
      { t: String.raw`Doubler l'épaisseur`, b: [
        { p: String.raw`$\mu_n$ et $U$ ne changent pas. On remplace $e$ par $2e$ dans la formule.` },
        { f: String.raw`t' = \frac{(2e)^{2}}{\mu_n\,U} = \frac{4\,e^{2}}{\mu_n\,U} = 4\,t = 4\times 0{,}2\ \mathrm{\mu s} = 0{,}8\ \mathrm{\mu s}` },
        { warn: String.raw`Le temps n'est pas multiplié par 2 mais par 4 : n'oublie pas le carré.` },
      ] },
      { t: String.raw`Comprendre le facteur 4`, b: [
        { p: String.raw`Deux effets se cumulent quand l'épaisseur double à tension fixée :` },
        { list: [
          String.raw`Le trajet est deux fois plus long.`,
          String.raw`Le champ $E = U/e$ est deux fois plus faible, donc la vitesse $v = \mu_n E$ est deux fois plus petite : $750\ \mathrm{m/s}$.`,
        ] },
        { p: String.raw`Vérification directe : $t' = 6\cdot 10^{-4}/750 = 8\cdot 10^{-7}\ \mathrm{s}$.` },
      ] },
    ],

    // ================= Exercice 4 : le condensateur plan
    '3.0': [
      { t: String.raw`Le condensateur plan et sa formule`, b: [
        { svg: FIG_CONDO, cap: String.raw`Deux armatures de surface $S$ en regard, séparées par une distance $e$` },
        { p: String.raw`Rappel du cours : $C = \varepsilon_0\,\varepsilon_r\,\dfrac{S}{e}$. Dans le vide, $\varepsilon_r = 1$ :` },
        { f: String.raw`C_0 = \varepsilon_0\,\frac{S}{e}`, n: String.raw`Grande surface et armatures proches : grande capacité.` },
      ] },
      { t: String.raw`Conversions`, b: [
        { list: [
          String.raw`Surface : $1\ \mathrm{cm^2} = (10^{-2})^2 = 10^{-4}\ \mathrm{m^2}$, donc $S = 100\times 10^{-4} = 10^{-2}\ \mathrm{m^2}$.`,
          String.raw`Distance : $e = 0{,}9\ \mathrm{mm} = 0{,}9\cdot 10^{-3} = 9\cdot 10^{-4}\ \mathrm{m}$.`,
        ] },
        { warn: String.raw`$100\ \mathrm{cm^2}$ ne vaut pas $1\ \mathrm{m^2}$. Cette erreur décale le résultat d'un facteur 100.` },
      ] },
      { t: String.raw`Le calcul`, b: [
        { f: String.raw`C_0 = \frac{9\cdot 10^{-12}\times 10^{-2}}{9\cdot 10^{-4}} = \frac{9}{9}\cdot 10^{-12-2+4} = 10^{-10}\ \mathrm{F}` },
        { p: String.raw`L'énoncé a choisi $\varepsilon_0 \approx 9\cdot 10^{-12}$ et $e = 0{,}9\ \mathrm{mm}$ pour que les 9 se simplifient.` },
        { p: String.raw`En picofarads ($1\ \mathrm{pF} = 10^{-12}\ \mathrm{F}$) : $10^{-10} = 100\cdot 10^{-12}\ \mathrm{F} = 100\ \mathrm{pF}$. Un condensateur à air de cette taille fait bien quelques dizaines à centaines de picofarads.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`La relation entre charge et tension`, b: [
        { p: String.raw`Rappel du cours : la charge portée par un condensateur est proportionnelle à la tension à ses bornes, $q = C\,u$. Ici $Q = C_0\,U_0$. On cherche la tension, on divise par $C_0$.` },
        { f: String.raw`U_0 = \frac{Q}{C_0}` },
      ] },
      { t: String.raw`Application numérique`, b: [
        { p: String.raw`$Q = 2\ \mathrm{nC} = 2\cdot 10^{-9}\ \mathrm{C}$ et $C_0 = 10^{-10}\ \mathrm{F}$.` },
        { f: String.raw`U_0 = \frac{2\cdot 10^{-9}}{10^{-10}} = 2\cdot 10^{-9+10} = 2\cdot 10^{1} = 20\ \mathrm{V}` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Ce que change le diélectrique`, b: [
        { svg: FIG_CONDO_D, cap: String.raw`Même géométrie, même charge $Q$, mais un diélectrique entre les armatures` },
        { p: String.raw`Dans $C = \varepsilon_0\,\varepsilon_r\,S/e$, seul $\varepsilon_r$ passe de 1 à 5. La géométrie est la même, donc :` },
        { f: String.raw`C = \varepsilon_r\times\varepsilon_0\,\frac{S}{e} = \varepsilon_r\,C_0` },
      ] },
      { t: String.raw`La nouvelle capacité`, b: [
        { f: String.raw`C = 5\times 100\ \mathrm{pF} = 500\ \mathrm{pF} = 5\cdot 10^{-10}\ \mathrm{F}` },
      ] },
      { t: String.raw`La tension pour la même charge`, b: [
        { p: String.raw`La charge à stocker reste $Q = 2\cdot 10^{-9}\ \mathrm{C}$. On applique $Q = C\,U$ avec la nouvelle capacité.` },
        { f: String.raw`U = \frac{Q}{C} = \frac{2\cdot 10^{-9}}{5\cdot 10^{-10}} = \frac{2}{5}\cdot 10^{1} = 0{,}4\times 10 = 4\ \mathrm{V}` },
        { p: String.raw`Contrôle : à charge fixée, $U = Q/(\varepsilon_r C_0) = U_0/\varepsilon_r = 20/5 = 4\ \mathrm{V}$. Il faut $\varepsilon_r$ fois moins de tension.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`Définition et calcul`, b: [
        { p: String.raw`La densité superficielle de charge est la charge par unité de surface d'armature : $\sigma = Q/S$. La charge $Q$ est répartie sur la surface $S = 10^{-2}\ \mathrm{m^2}$ (voir le schéma de la question 1).` },
        { f: String.raw`\sigma = \frac{Q}{S} = \frac{2\cdot 10^{-9}}{10^{-2}} = 2\cdot 10^{-9+2} = 2\cdot 10^{-7}\ \mathrm{C/m^2}` },
      ] },
      { t: String.raw`Passer en microcoulombs par mètre carré`, b: [
        { p: String.raw`$1\ \mathrm{\mu C} = 10^{-6}\ \mathrm{C}$. On fait apparaître $10^{-6}$ : $2\cdot 10^{-7} = 0{,}2\cdot 10^{-6}$.` },
        { f: String.raw`\sigma = 0{,}2\ \mathrm{\mu C/m^2}` },
        { p: String.raw`Ni $\varepsilon_r$ ni $e$ n'apparaissent dans $\sigma = Q/S$ : la valeur est la même avec ou sans diélectrique, tant que la charge est la même.` },
        { warn: String.raw`Ici $\sigma$ est une densité de charge. Ne la confonds pas avec la conductivité, que certains livres notent aussi $\sigma$ (ton cours la note $\gamma$).` },
      ] },
    ],
    '3.4': [
      { t: String.raw`Repérer ce qui est imposé cette fois`, b: [
        { p: String.raw`Jusqu'ici la charge était imposée ($Q = 2\ \mathrm{nC}$) et on cherchait la tension. Maintenant une source impose la tension, $20\ \mathrm{V}$ (la valeur $U_0$ de la question 2), et on cherche la charge. La capacité est celle avec diélectrique, $C = 500\ \mathrm{pF}$.` },
      ] },
      { t: String.raw`La charge sous 20 V`, b: [
        { f: String.raw`Q' = C\,U_0 = 500\cdot 10^{-12}\times 20 = 10\,000\cdot 10^{-12} = 10^{4}\cdot 10^{-12} = 10^{-8}\ \mathrm{C}` },
        { p: String.raw`En nanocoulombs : $10^{-8} = 10\cdot 10^{-9}\ \mathrm{C} = 10\ \mathrm{nC}$.` },
      ] },
      { t: String.raw`Comparer avec le condensateur à vide`, b: [
        { p: String.raw`À vide sous $20\ \mathrm{V}$, la charge était $C_0\,U_0 = 10^{-10}\times 20 = 2\ \mathrm{nC}$ : c'est exactement la situation de la question 2.` },
        { f: String.raw`\frac{Q'}{Q} = \frac{C\,U_0}{C_0\,U_0} = \frac{C}{C_0} = \varepsilon_r = 5 \qquad\text{et en effet}\qquad \frac{10\ \mathrm{nC}}{2\ \mathrm{nC}} = 5` },
      ] },
      { t: String.raw`Le bilan à retenir`, b: [
        { list: [
          String.raw`Charge imposée : le diélectrique divise la tension par $\varepsilon_r$ (de $20\ \mathrm{V}$ à $4\ \mathrm{V}$).`,
          String.raw`Tension imposée : le diélectrique multiplie la charge par $\varepsilon_r$ (de $2\ \mathrm{nC}$ à $10\ \mathrm{nC}$).`,
        ] },
        { p: String.raw`Dans les deux cas, c'est la même relation $Q = C\,U$ avec $C = \varepsilon_r\,C_0$. Seule change la grandeur que tu gardes fixe.` },
      ] },
    ],
  },
};

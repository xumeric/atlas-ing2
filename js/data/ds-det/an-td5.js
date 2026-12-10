// Détail pas à pas du DS blanc d'Analyse 3, chapitre 5 (intégrales curvilignes).

// ---------- utilitaires SVG ----------
const C = 'currentColor', ACC = 'var(--acc)', SUN = 'var(--sun)';
const DASH = 'stroke-dasharray="5 4"';
const r1 = (v) => Math.round(v * 10) / 10;
const S = (c = C, extra = '') => `stroke="${c}" fill="none" stroke-width="1.6"${extra ? ' ' + extra : ''}`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const line = (x1, y1, x2, y2, c = C, extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" ${S(c, extra)}/>`;
const head = (x, y, a, c = C) => {
  const s = 10, w = 0.4, p = (g) => `${r1(x - s * Math.cos(g))},${r1(y - s * Math.sin(g))}`;
  return `<polygon points="${r1(x)},${r1(y)} ${p(a - w)} ${p(a + w)}" fill="${c}" stroke="${c}" stroke-width="1"/>`;
};
const arrow = (x1, y1, x2, y2, c = C) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return line(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c) + head(x2, y2, a, c);
};
const dot = (x, y, c = C) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="3.2" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const ring = (x, y, c = SUN) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="5" ${S(c)}/>`;
const text = (x, y, s, anchor = 'start', c = C) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

// Repère : (x, y) mathématiques vers les pixels du SVG.
const frame = (ox, oy, ux, uy = ux) => {
  const X = (x) => ox + ux * x, Y = (y) => oy - uy * y;
  const P = ([x, y]) => `${r1(X(x))},${r1(Y(y))}`;
  return {
    X, Y,
    curve: (f, a, b, c = C, extra = '') => `<polyline points="${range(56, (u) => f(a + (b - a) * u)).map(P).join(' ')}" ${S(c, extra)}/>`,
    fill: (pts, c = ACC, op = 0.16) => `<polygon points="${pts.map(P).join(' ')}" fill="${c}" fill-opacity="${op}" stroke="none"/>`,
    seg: (x1, y1, x2, y2, c = C, extra = '') => line(X(x1), Y(y1), X(x2), Y(y2), c, extra),
    arr: (x1, y1, x2, y2, c = C) => arrow(X(x1), Y(y1), X(x2), Y(y2), c),
    headAt: (f, t, c = C) => {
      const [xa, ya] = f(t - 1e-3), [xb, yb] = f(t + 1e-3), [x, y] = f(t);
      return head(X(x), Y(y), Math.atan2(Y(yb) - Y(ya), X(xb) - X(xa)), c);
    },
    dot: (x, y, c = C) => dot(X(x), Y(y), c),
    txt: (x, y, s, dx = 0, dy = 0, anchor = 'start', c = C) => text(X(x) + dx, Y(y) + dy, s, anchor, c),
    axes: (x0, x1, y0, y1, lx = 'x', ly = 'y') => arrow(X(x0), Y(0), X(x1), Y(0)) + arrow(X(0), Y(y0), X(0), Y(y1))
      + text(X(x1) + 6, Y(0) + 4, it(lx)) + text(X(0), Y(y1) - 7, it(ly), 'middle'),
    tickx: (x, label) => line(X(x), Y(0) - 3, X(x), Y(0) + 3) + text(X(x), Y(0) + 17, label, 'middle'),
    ticky: (y, label) => line(X(0) - 3, Y(y), X(0) + 3, Y(y)) + text(X(0) - 8, Y(y) + 4, label, 'end'),
  };
};
const PI = Math.PI, DEG = Math.PI / 180;
const circle = (R, cx = 0, cy = 0) => (t) => [cx + R * Math.cos(t), cy + R * Math.sin(t)];

// ---------- schémas ----------
// Exercice 1 : les deux chemins avec leur paramétrisation.
const SCH_PATHS = (() => {
  const F = frame(110, 222, 170);
  const s1 = (t) => [t, t], s2 = (t) => [t, t * t];
  return svg(500, 250,
    F.axes(-0.2, 1.4, -0.12, 1.2) + F.seg(1, 0, 1, 1, C, DASH) + F.seg(0, 1, 1, 1, C, DASH) + F.tickx(1, '1') + F.ticky(1, '1')
    + F.curve(s1, 0, 1, SUN) + F.curve(s2, 0, 1, ACC) + F.headAt(s1, 0.55, SUN) + F.headAt(s2, 0.62, ACC)
    + F.dot(0, 0) + F.dot(1, 1) + F.txt(0, 0, it('O'), -8, 16, 'end') + F.txt(1, 1, it('A'), 9, -4)
    + F.txt(0.42, 0.42, it('C') + sub('1'), -12, -6, 'end', SUN)
    + F.txt(0.75, 0.56, it('C') + sub('2'), 10, 12, 'start', ACC)
    + text(360, 70, it('C') + sub('1') + ' : (' + it('t') + ', ' + it('t') + ')', 'start', SUN)
    + text(360, 94, it('C') + sub('2') + ' : (' + it('t') + ', ' + it('t') + '²)', 'start', ACC)
    + text(360, 118, it('t') + ' va de 0 à 1')
    + text(360, 142, it('t') + ' = 0 en ' + it('O') + ', ' + it('t') + ' = 1 en ' + it('A')));
})();

// Exercice 1 : la courbe fermée, le domaine et son balayage vertical.
const SCH_GREEN = (() => {
  const F = frame(110, 222, 170);
  const s2 = (t) => [t, t * t], back = (t) => [1 - t, 1 - t], s1 = (t) => [t, t];
  return svg(520, 250,
    F.fill(range(24, (u) => s2(u)))
    + F.axes(-0.2, 1.4, -0.12, 1.2) + F.seg(1, 0, 1, 1, C, DASH) + F.seg(0, 1, 1, 1, C, DASH) + F.tickx(1, '1') + F.ticky(1, '1')
    + F.curve(s1, 0, 1, SUN) + F.curve(s2, 0, 1, ACC) + F.headAt(back, 0.2, SUN) + F.headAt(s2, 0.85, ACC)
    + F.seg(0.55, 0, 0.55, 0.3025, C, DASH) + F.arr(0.55, 0.3025, 0.55, 0.55) + F.txt(0.55, 0, it('x'), 0, 17, 'middle')
    + F.dot(0, 0) + F.dot(1, 1) + F.txt(0, 0, it('O'), -8, 16, 'end') + F.txt(1, 1, it('A'), 9, -4)
    + F.txt(0.3, 0.3, it('C') + sub('1') + '⁻', -12, -8, 'end', SUN)
    + F.txt(0.8, 0.64, it('C') + sub('2'), 10, 12, 'start', ACC)
    + text(360, 70, 'Δ : pour ' + it('x') + ' fixé entre 0 et 1,')
    + text(360, 92, it('y') + ' monte de ' + it('x') + '² à ' + it('x'))
    + text(360, 124, 'bas : ' + it('y') + ' = ' + it('x') + '²', 'start', ACC)
    + text(360, 146, 'haut : ' + it('y') + ' = ' + it('x'), 'start', SUN));
})();

// Exercice 2 : les points A et B dans l'espace, le segment et un autre chemin.
const SCH_3D = (() => {
  const ox = 150, oy = 170;
  const p = (x, y, z) => [ox + 110 * y - 70 * x, oy - 110 * z + 25 * x];
  const A = p(1, 1, 0), B = p(0, 2, 1), O = p(0, 0, 0);
  const mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
  return svg(480, 250,
    arrow(...O, ...p(1.6, 0, 0)) + arrow(...O, ...p(0, 2.5, 0)) + arrow(...O, ...p(0, 0, 1.4))
    + text(30, 216, it('x'), 'end') + text(431, 174, it('y')) + text(160, 22, it('z'))
    + line(...p(1, 0, 0), ...A, C, DASH) + line(...p(0, 1, 0), ...A, C, DASH)
    + line(...p(0, 2, 0), ...B, C, DASH) + line(...p(0, 0, 1), ...B, C, DASH)
    + `<path d="M${A[0]},${A[1]} Q 380,235 ${B[0]},${B[1]}" ${S(SUN, DASH)}/>`
    + line(...A, ...B, ACC) + head(mid[0], mid[1], ang, ACC)
    + dot(...A) + dot(...B)
    + text(78, 185, '1', 'end') + text(264, 187, '1') + text(378, 187, '2') + text(142, 64, '1', 'end') + text(142, 160, it('O'), 'end')
    + text(A[0] - 4, A[1] + 20, it('A') + '(1, 1, 0)', 'middle') + text(B[0] + 9, B[1] - 4, it('B') + '(0, 2, 1)')
    + text(mid[0] - 14, mid[1] - 8, 'segment', 'end', ACC)
    + text(372, 226, 'un autre chemin', 'start', SUN));
})();

// Exercice 3, partie A : disque de rayon 2, bord parcouru dans le sens horaire.
const SCH_DISC = (() => {
  const F = frame(150, 130, 45), cir = circle(2), cw = (t) => cir(-t), a = 40 * DEG;
  return svg(470, 260,
    F.fill(range(60, (u) => cir(2 * PI * u)), ACC, 0.13) + F.axes(-2.7, 2.8, -2.6, 2.6)
    + F.curve(cir, 0, 2 * PI, ACC) + F.headAt(cw, -2.2, ACC) + F.headAt(cw, -2.2 + PI, ACC)
    + F.arr(0, 0, 1.4 * Math.cos(a), 1.4 * Math.sin(a), SUN) + F.curve(circle(0.5), 0, a) + F.txt(0.62, 0.14, 'θ')
    + F.txt(0.7 * Math.cos(a), 0.7 * Math.sin(a), it('r'), -4, -9, 'end', SUN)
    + F.txt(2, 0, '2', 8, 17) + F.txt(-1.1, -0.9, 'Δ', 0, 0, 'middle')
    + F.txt(2 * Math.cos(1.0), 2 * Math.sin(1.0), it('C'), 8, -6, 'start', ACC)
    + text(310, 60, 'sens horaire :', 'start', ACC) + text(310, 80, 'signe moins', 'start', ACC)
    + text(310, 196, '0 ≤ ' + it('r') + ' ≤ 2', 'start', SUN) + text(310, 218, '0 ≤ θ ≤ 2π', 'start', SUN));
})();

// Exercice 3, partie B : demi-disque, sens de parcours et bornes polaires.
const SCH_HALF = (() => {
  const F = frame(170, 190, 60), arc = circle(2), seg = (t) => [t, 0], a = 55 * DEG;
  return svg(490, 230,
    F.fill(range(40, (u) => arc(PI * u)), ACC, 0.13) + F.axes(-2.6, 2.7, -0.3, 2.5)
    + F.curve(arc, 0, PI, ACC) + F.headAt(arc, 2.0, ACC) + F.seg(-2, 0, 2, 0, SUN) + F.headAt(seg, 1.1, SUN)
    + F.arr(0, 0, 2 * Math.cos(a), 2 * Math.sin(a), C) + F.curve(circle(0.45), 0, a) + F.txt(0.52, 0.2, 'θ')
    + F.txt(Math.cos(a), Math.sin(a), it('r'), 9, 6)
    + F.dot(2, 0) + F.dot(-2, 0) + F.txt(2, 0, '2', 0, 18, 'middle') + F.txt(-2, 0, '−2', 0, 18, 'middle')
    + F.txt(2 * Math.cos(2.3), 2 * Math.sin(2.3), it('C') + sub('1'), -8, -6, 'end', ACC) + F.txt(-0.9, 0, it('C') + sub('2'), 0, 19, 'middle', SUN)
    + F.txt(-0.9, 0.8, 'Δ', 0, 0, 'middle')
    + text(362, 70, '0 ≤ ' + it('r') + ' ≤ 2') + text(362, 92, '0 ≤ θ ≤ π') + text(362, 124, it('y') + ' = ' + it('r') + ' sin θ'));
})();

// Exercice 3, partie C : la boucle et quelques valeurs du paramètre.
const SCH_LOOP = (() => {
  const G = frame(330, 125, 230), lp = (t) => [t * t - 1, t * t * t - t];
  return svg(470, 250,
    G.fill(range(40, (u) => lp(-1 + 2 * u)), ACC, 0.13) + G.axes(-1.25, 0.3, -0.5, 0.5)
    + G.curve(lp, -1, 1, ACC) + G.headAt(lp, -0.8, ACC) + G.headAt(lp, -0.2, ACC) + G.headAt(lp, 0.8, ACC)
    + G.dot(0, 0, SUN) + G.dot(-0.75, 0.375, SUN) + G.dot(-1, 0, SUN) + G.dot(-0.75, -0.375, SUN)
    + G.txt(0, 0, it('t') + ' = −1 et ' + it('t') + ' = 1', 9, -12, 'start', SUN)
    + G.txt(-0.75, 0.375, it('t') + ' = −1/2', 0, -10, 'middle', SUN)
    + G.txt(-1, 0, it('t') + ' = 0', -9, -7, 'end', SUN)
    + G.txt(-0.75, -0.375, it('t') + ' = 1/2', 0, 20, 'middle', SUN)
    + G.txt(0, 0, it('O'), 8, 17) + G.txt(-0.5, 0, it('D'), 0, -8, 'middle'));
})();

// Exercice 4 : cercle de rayon 3 et point courant c(t).
const SCH_CIRC = (() => {
  const F = frame(160, 128, 30), cir = circle(3), a = 50 * DEG, M = cir(a);
  return svg(470, 250,
    F.axes(-4, 4.2, -3.7, 3.6)
    + F.curve(cir, 0, 2 * PI, ACC) + F.headAt(cir, 2.3, ACC) + F.headAt(cir, 2.3 + PI, ACC)
    + F.seg(0, 0, M[0], M[1], SUN) + F.dot(M[0], M[1], SUN) + F.curve(circle(0.9), 0, a) + F.txt(1.05, 0.35, it('t'))
    + F.txt(M[0], M[1], it('c') + '(' + it('t') + ') = (3 cos ' + it('t') + ', 3 sin ' + it('t') + ')', 10, -6, 'start', SUN)
    + F.txt(3, 0, '3', 7, 17) + F.txt(3 * Math.cos(2.0), 3 * Math.sin(2.0), it('C'), -8, -6, 'end', ACC)
    + text(300, 190, it('t') + ' va de 0 à 2π') + text(300, 212, 'sens direct'));
})();

// Exercice 4 : le disque limité par C contient l'origine.
const SCH_HOLE = (() => {
  const F = frame(160, 128, 30), cir = circle(3);
  return svg(450, 250,
    F.fill(range(60, (u) => cir(2 * PI * u)), ACC, 0.13) + F.axes(-4, 4.2, -3.7, 3.6)
    + F.curve(cir, 0, 2 * PI, ACC) + F.headAt(cir, PI / 4, ACC) + F.headAt(cir, 5 * PI / 4, ACC)
    + ring(F.X(0), F.Y(0)) + F.txt(3, 0, '3', 7, 17) + F.txt(3 * Math.cos(1.15), 3 * Math.sin(1.15), it('C'), 8, -6, 'start', ACC)
    + line(298, 80, F.X(0) + 6, F.Y(0) - 4, SUN, DASH)
    + text(302, 44, it('x') + '² + ' + it('y') + '² = 0 en ' + it('O') + ' :', 'start', SUN)
    + text(302, 62, it('P') + ' et ' + it('Q') + ' ne sont pas', 'start', SUN) + text(302, 80, 'définis en ' + it('O'), 'start', SUN));
})();

export default {
  'an-td5': {
    // ================= Exercice 1 =================
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et avec quel outil`,
        b: [
          { p: String.raw`$C_1$ est une courbe ouverte et on ne sait rien de spécial sur $F$ : on fait le calcul direct. On paramètre la courbe, puis on remplace tout par des fonctions de $t$.` },
          { f: String.raw`\int_C P\,dx + Q\,dy = \int_a^b \Big(P\big(c(t)\big)\,x'(t) + Q\big(c(t)\big)\,y'(t)\Big)\,dt`, n: String.raw`Ici $P = xy$ et $Q = x+y$.` },
          { svg: SCH_PATHS, cap: String.raw`Les deux chemins vont de $O$ à $A$. Ce schéma sert aussi à la question suivante.` },
        ] },
      { t: String.raw`Paramétrer le segment de $O$ vers $A$`,
        b: [
          { p: String.raw`Formule du cours pour un segment de $O$ vers $A$ : $c(t) = O + t\,(A - O)$, avec $t \in [0,1]$.` },
          { f: String.raw`c_1(t) = (0,0) + t\,(1-0,\ 1-0) = (t,\ t)`, n: String.raw`Donc $x(t) = t$ et $y(t) = t$.` },
          { p: String.raw`Contrôle du sens : $c_1(0) = (0,0) = O$ est bien le départ, $c_1(1) = (1,1) = A$ est bien l'arrivée.` },
          { p: String.raw`On dérive : $x'(t) = 1$ et $y'(t) = 1$. Donc $dx = dt$ et $dy = dt$.` },
        ] },
      { t: String.raw`Remplacer $x$, $y$, $dx$, $dy$ dans l'intégrale`,
        b: [
          { list: [
            String.raw`$P\big(c_1(t)\big) = x(t)\,y(t) = t \cdot t = t^2$`,
            String.raw`$Q\big(c_1(t)\big) = x(t) + y(t) = t + t = 2t$`,
          ] },
          { f: String.raw`P\,x'(t) + Q\,y'(t) = t^2 \cdot 1 + 2t \cdot 1 = t^2 + 2t` },
        ] },
      { t: String.raw`Intégrer en $t$ de $0$ à $1$`,
        b: [
          { p: String.raw`Une primitive de $t^2$ est $\frac{t^3}{3}$, une primitive de $2t$ est $t^2$.` },
          { f: String.raw`\int_{C_1} F\cdot ds = \int_0^1 (t^2 + 2t)\,dt = \left[\frac{t^3}{3} + t^2\right]_0^1 = \frac{1}{3} + 1 - 0 = \frac{4}{3}` },
        ] },
    ],
    '0.1': [
      { t: String.raw`Paramétrer l'arc de parabole de $O$ vers $A$`,
        b: [
          { p: String.raw`$C_2$ est un morceau du graphe $y = g(x)$ avec $g(x) = x^2$. Le cours donne alors $c(t) = (t,\ g(t))$ : on prend $x$ lui-même comme paramètre.` },
          { f: String.raw`c_2(t) = (t,\ t^2), \qquad t \in [0,1]` },
          { p: String.raw`Contrôle du sens : $c_2(0) = (0,0) = O$ et $c_2(1) = (1,1) = A$. Les bornes vont de $0$ à $1$ parce que $x$ va de $0$ (en $O$) à $1$ (en $A$).` },
          { p: String.raw`On dérive : $x'(t) = 1$ et $y'(t) = 2t$. Donc $dx = dt$ et $dy = 2t\,dt$.` },
        ] },
      { t: String.raw`Remplacer, un morceau à la fois`,
        b: [
          { list: [
            String.raw`$P\big(c_2(t)\big) = x(t)\,y(t) = t \cdot t^2 = t^3$, multiplié par $x'(t) = 1$ : cela donne $t^3$.`,
            String.raw`$Q\big(c_2(t)\big) = x(t) + y(t) = t + t^2$, multiplié par $y'(t) = 2t$ : cela donne $(t + t^2)\cdot 2t = 2t^2 + 2t^3$.`,
          ] },
          { f: String.raw`P\,x'(t) + Q\,y'(t) = t^3 + 2t^2 + 2t^3 = 3t^3 + 2t^2` },
          { warn: String.raw`Si tu écris $dy = dt$ au lieu de $2t\,dt$, tu obtiens $t^3 + t + t^2$ et un résultat faux ($\frac{13}{12}$). Remplace d'abord dans $P$ et $Q$, puis multiplie par les dérivées.` },
        ] },
      { t: String.raw`Intégrer et réduire au même dénominateur`,
        b: [
          { f: String.raw`\int_{C_2} F\cdot ds = \int_0^1 (3t^3 + 2t^2)\,dt = \left[\frac{3t^4}{4} + \frac{2t^3}{3}\right]_0^1 = \frac{3}{4} + \frac{2}{3}` },
          { f: String.raw`\frac{3}{4} + \frac{2}{3} = \frac{9}{12} + \frac{8}{12} = \frac{17}{12}` },
          { p: String.raw`Ce n'est pas la valeur trouvée sur $C_1$, puisque $\frac{4}{3} = \frac{16}{12}$. Ce n'est pas une erreur : c'est exactement ce que la question suivante exploite.` },
        ] },
    ],
    '0.2': [
      { t: String.raw`Première façon : comparer les deux chemins`,
        b: [
          { p: String.raw`Rappel du cours : si $F = \nabla f$, alors $\int_C F\cdot ds = f\big(c(b)\big) - f\big(c(a)\big)$. L'intégrale ne dépend que du départ et de l'arrivée, pas du chemin.` },
          { p: String.raw`On raisonne par l'absurde. Si $F$ dérivait d'un potentiel $f$, on aurait à la fois $\int_{C_1} F\cdot ds = f(A) - f(O)$ et $\int_{C_2} F\cdot ds = f(A) - f(O)$, puisque les deux chemins partent de $O$ et arrivent en $A$. Les deux intégrales seraient égales.` },
          { f: String.raw`\int_{C_1} F\cdot ds = \frac{4}{3} = \frac{16}{12} \qquad \ne \qquad \int_{C_2} F\cdot ds = \frac{17}{12}`, n: String.raw`Contradiction : $F$ ne dérive pas d'un potentiel.` },
        ] },
      { t: String.raw`Deuxième façon : le test des dérivées croisées`,
        b: [
          { p: String.raw`Rappel du cours : sur un ouvert étoilé comme $\mathbb{R}^2$, $F = (P,Q)$ dérive d'un potentiel si et seulement si $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$ en tout point.` },
          { list: [
            String.raw`$P = xy$. On dérive par rapport à $y$ en traitant $x$ comme une constante : $\frac{\partial P}{\partial y} = x$.`,
            String.raw`$Q = x + y$. On dérive par rapport à $x$ en traitant $y$ comme une constante : $\frac{\partial Q}{\partial x} = 1$.`,
          ] },
          { p: String.raw`$x$ et $1$ ne sont pas égaux en tout point (par exemple en $O$ : $0$ d'un côté, $1$ de l'autre). Le test échoue, donc $F$ n'est pas un champ de gradient.` },
          { warn: String.raw`L'égalité doit être vraie partout. Ici elle n'a lieu que sur la droite $x = 1$ : cela ne suffit pas.` },
        ] },
    ],
    '0.3': [
      { t: String.raw`Découper $\Gamma$ en deux morceaux déjà calculés`,
        b: [
          { p: String.raw`Deux propriétés du cours. Juxtaposition : $\int_{C_2 \vee C_1^-} = \int_{C_2} + \int_{C_1^-}$. Sens contraire : $\int_{C_1^-} F\cdot ds = -\int_{C_1} F\cdot ds$.` },
          { f: String.raw`\int_\Gamma F\cdot ds = \int_{C_2} F\cdot ds - \int_{C_1} F\cdot ds = \frac{17}{12} - \frac{4}{3} = \frac{17}{12} - \frac{16}{12} = \frac{1}{12}` },
        ] },
      { t: String.raw`Green-Riemann : vérifier les hypothèses une par une`,
        b: [
          { list: [
            String.raw`La courbe est fermée : on part de $O$, on arrive en $A$ par la parabole, on revient en $O$ par le segment.`,
            String.raw`$P = xy$ et $Q = x + y$ sont des polynômes, donc de classe $C^1$ sur tout $\mathbb{R}^2$, en particulier sur $\Delta$.`,
            String.raw`Sens de parcours : la parabole est le bord du bas, on la longe vers la droite ; le segment est le bord du haut, on le longe vers la gauche. On tourne dans le sens trigonométrique, le domaine reste à gauche : $\Gamma$ est orientée positivement.`,
          ] },
          { svg: SCH_GREEN, cap: String.raw`$\Gamma$ entoure $\Delta$ dans le sens trigonométrique. La flèche verticale montre le balayage en $y$ à $x$ fixé.` },
          { f: String.raw`\int_{\Gamma} P\,dx + Q\,dy = \iint_\Delta \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy` },
        ] },
      { t: String.raw`Calculer la fonction à intégrer sur $\Delta$`,
        b: [
          { p: String.raw`Les deux dérivées ont déjà été calculées à la question précédente : $\frac{\partial Q}{\partial x} = 1$ et $\frac{\partial P}{\partial y} = x$.` },
          { f: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - x` },
        ] },
      { t: String.raw`Décrire $\Delta$ et intégrer d'abord en $y$`,
        b: [
          { p: String.raw`Pour $x$ entre $0$ et $1$, on a $x^2 \le x$ : la parabole est sous la droite. Donc, à $x$ fixé, $y$ va de $x^2$ (en bas) à $x$ (en haut). C'est un domaine de type 1.` },
          { f: String.raw`\iint_\Delta (1-x)\,dx\,dy = \int_0^1 \left(\int_{x^2}^{x} (1-x)\,dy\right)dx` },
          { p: String.raw`Dans l'intégrale intérieure, $1 - x$ ne dépend pas de $y$ : il sort, et il reste la longueur de l'intervalle.` },
          { f: String.raw`\int_{x^2}^{x} (1-x)\,dy = (1-x)\,\big[y\big]_{x^2}^{x} = (1-x)(x - x^2)` },
        ] },
      { t: String.raw`Développer, puis intégrer en $x$`,
        b: [
          { f: String.raw`(1-x)(x - x^2) = x - x^2 - x^2 + x^3 = x - 2x^2 + x^3` },
          { f: String.raw`\int_0^1 (x - 2x^2 + x^3)\,dx = \left[\frac{x^2}{2} - \frac{2x^3}{3} + \frac{x^4}{4}\right]_0^1 = \frac{1}{2} - \frac{2}{3} + \frac{1}{4} = \frac{6 - 8 + 3}{12} = \frac{1}{12}` },
          { p: String.raw`On retrouve $\frac{1}{12}$. Le signe est cohérent : sur $\Delta$, $1 - x$ est positif, donc l'intégrale double est positive.` },
          { warn: String.raw`Si tu avais parcouru la courbe dans l'autre sens ($C_1$ puis $C_2^-$), il aurait fallu mettre un signe moins devant l'intégrale double : $-\frac{1}{12}$.` },
        ] },
    ],
    // ================= Exercice 2 =================
    '1.0': [
      { t: String.raw`La formule du rotationnel et les noms des composantes`,
        b: [
          { p: String.raw`On note $P = 2xz + y^2$, $Q = k\,xy + z$ et $R = x^2 + y$. Le rotationnel a trois composantes, chacune est une différence de deux dérivées partielles :` },
          { f: String.raw`\mathrm{rot}\,F = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z} - \frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)` },
          { p: String.raw`Il faut donc six dérivées partielles. Calcule-les une par une avant d'assembler.` },
        ] },
      { t: String.raw`Les six dérivées partielles`,
        b: [
          { p: String.raw`Quand on dérive par rapport à une variable, les deux autres sont des constantes.` },
          { list: [
            String.raw`$\frac{\partial R}{\partial y} = \frac{\partial}{\partial y}(x^2 + y) = 1$ et $\frac{\partial Q}{\partial z} = \frac{\partial}{\partial z}(k\,xy + z) = 1$`,
            String.raw`$\frac{\partial P}{\partial z} = \frac{\partial}{\partial z}(2xz + y^2) = 2x$ et $\frac{\partial R}{\partial x} = \frac{\partial}{\partial x}(x^2 + y) = 2x$`,
            String.raw`$\frac{\partial Q}{\partial x} = \frac{\partial}{\partial x}(k\,xy + z) = k\,y$ et $\frac{\partial P}{\partial y} = \frac{\partial}{\partial y}(2xz + y^2) = 2y$`,
          ] },
        ] },
      { t: String.raw`Assembler`,
        b: [
          { f: String.raw`\mathrm{rot}\,F = \big(1 - 1,\ 2x - 2x,\ k\,y - 2y\big) = \big(0,\ 0,\ (k-2)\,y\big)` },
          { p: String.raw`Les deux premières composantes sont nulles quel que soit $k$. Seule la troisième dépend de $k$.` },
        ] },
      { t: String.raw`Conclure sur $k$`,
        b: [
          { p: String.raw`Rappel du cours : sur un ouvert étoilé (et $\mathbb{R}^3$ en est un), $F$ dérive d'un potentiel si et seulement si $\mathrm{rot}\,F = \vec 0$ en tout point.` },
          { p: String.raw`Il faut donc $(k-2)\,y = 0$ pour tous les $y$. En prenant $y = 1$ on obtient $k - 2 = 0$, soit $k = 2$. Réciproquement, si $k = 2$ le rotationnel est nul partout.` },
          { warn: String.raw`Ne réponds pas « $y = 0$ » : ce n'est pas $y$ qu'on choisit. Le rotationnel doit s'annuler en tout point de l'espace, et le seul réglage possible est $k$.` },
        ] },
    ],
    '1.1': [
      { t: String.raw`Traduire $\nabla f = F$ en trois équations`,
        b: [
          { p: String.raw`Avec $k = 2$, on cherche une fonction $f(x,y,z)$ dont les trois dérivées partielles sont les trois composantes de $F$ :` },
          { f: String.raw`\frac{\partial f}{\partial x} = 2xz + y^2 \qquad \frac{\partial f}{\partial y} = 2xy + z \qquad \frac{\partial f}{\partial z} = x^2 + y` },
          { p: String.raw`Méthode du cours : on intègre la première équation, puis on utilise les deux autres pour trouver ce qui manque.` },
        ] },
      { t: String.raw`Intégrer la première équation par rapport à $x$`,
        b: [
          { p: String.raw`On intègre en $x$ avec $y$ et $z$ fixés : une primitive de $2xz$ est $x^2z$, une primitive de $y^2$ (constante en $x$) est $xy^2$.` },
          { f: String.raw`f(x,y,z) = x^2z + xy^2 + g(y,z)` },
          { warn: String.raw`La « constante » d'intégration ne dépend pas de $x$, mais elle peut dépendre de $y$ et de $z$ : c'est une fonction $g(y,z)$. Si tu l'oublies, tu perds le terme $yz$.` },
        ] },
      { t: String.raw`Utiliser la deuxième équation pour trouver $g$`,
        b: [
          { p: String.raw`On dérive par rapport à $y$ l'expression obtenue : $x^2z$ donne $0$, $xy^2$ donne $2xy$.` },
          { f: String.raw`\frac{\partial f}{\partial y} = 2xy + \frac{\partial g}{\partial y}` },
          { p: String.raw`Cela doit valoir $2xy + z$. Les $2xy$ se simplifient : $\frac{\partial g}{\partial y} = z$. On intègre en $y$ avec $z$ fixé :` },
          { f: String.raw`g(y,z) = yz + h(z)`, n: String.raw`Même idée : la constante ne dépend plus que de $z$.` },
        ] },
      { t: String.raw`Utiliser la troisième équation pour trouver $h$`,
        b: [
          { p: String.raw`À ce stade, $f(x,y,z) = x^2z + xy^2 + yz + h(z)$. On dérive par rapport à $z$ :` },
          { f: String.raw`\frac{\partial f}{\partial z} = x^2 + 0 + y + h'(z)` },
          { p: String.raw`Cela doit valoir $x^2 + y$, donc $h'(z) = 0$ : $h$ est une vraie constante. On demande un potentiel, on prend $h = 0$.` },
          { f: String.raw`f(x,y,z) = x^2z + xy^2 + yz` },
        ] },
      { t: String.raw`Contrôler en redérivant`,
        b: [
          { list: [
            String.raw`$\frac{\partial f}{\partial x} = 2xz + y^2 + 0$ : c'est $P$.`,
            String.raw`$\frac{\partial f}{\partial y} = 0 + 2xy + z$ : c'est $Q$ avec $k = 2$.`,
            String.raw`$\frac{\partial f}{\partial z} = x^2 + 0 + y$ : c'est $R$.`,
          ] },
          { p: String.raw`Ce contrôle prend trente secondes et garantit le résultat. Fais-le toujours.` },
        ] },
    ],
    '1.2': [
      { t: String.raw`L'outil : le théorème du potentiel`,
        b: [
          { p: String.raw`L'énoncé dit « un chemin quelconque » et ne donne que les extrémités : c'est l'indice qu'il faut utiliser le potentiel. Comme $F = \nabla f$ :` },
          { f: String.raw`\int_C F\cdot ds = f\big(c(b)\big) - f\big(c(a)\big) = f(B) - f(A)` },
          { svg: SCH_3D, cap: String.raw`Le segment de $A$ à $B$ ou n'importe quel autre chemin de $A$ à $B$ : la circulation de $F$ est la même.` },
        ] },
      { t: String.raw`Calculer $f(B)$ et $f(A)$ terme par terme`,
        b: [
          { p: String.raw`Avec $f(x,y,z) = x^2z + xy^2 + yz$ :` },
          { list: [
            String.raw`En $B(0,2,1)$ : $f(B) = 0^2 \cdot 1 + 0 \cdot 2^2 + 2 \cdot 1 = 0 + 0 + 2 = 2$.`,
            String.raw`En $A(1,1,0)$ : $f(A) = 1^2 \cdot 0 + 1 \cdot 1^2 + 1 \cdot 0 = 0 + 1 + 0 = 1$.`,
          ] },
          { f: String.raw`\int_C F\cdot ds = f(B) - f(A) = 2 - 1 = 1` },
          { warn: String.raw`L'ordre est arrivée moins départ. Ici le chemin va de $A$ vers $B$, donc $f(B) - f(A)$. L'inverse donne $-1$.` },
        ] },
      { t: String.raw`Le cas d'une courbe fermée`,
        b: [
          { p: String.raw`Une courbe fermée a son origine et son extrémité confondues : $c(a) = c(b)$. La formule donne alors $f\big(c(b)\big) - f\big(c(a)\big) = 0$.` },
          { p: String.raw`La circulation de $F$ le long de toute courbe fermée de $\mathbb{R}^3$ vaut donc $0$.` },
        ] },
    ],
    '1.3': [
      { t: String.raw`Paramétrer le segment de $A$ vers $B$`,
        b: [
          { p: String.raw`Formule du cours : $c(t) = A + t\,(B - A)$ avec $t \in [0,1]$. On calcule d'abord $B - A = (0-1,\ 2-1,\ 1-0) = (-1,\ 1,\ 1)$.` },
          { f: String.raw`c(t) = (1,1,0) + t\,(-1,1,1) = (1-t,\ 1+t,\ t)` },
          { p: String.raw`Contrôle : $c(0) = (1,1,0) = A$ et $c(1) = (0,2,1) = B$. C'est le segment du schéma de la question précédente.` },
          { p: String.raw`On dérive : $c'(t) = (-1,\ 1,\ 1)$, c'est-à-dire $dx = -dt$, $dy = dt$, $dz = dt$.` },
        ] },
      { t: String.raw`Remplacer dans $P$`,
        b: [
          { p: String.raw`On remplace $x$ par $1-t$, $y$ par $1+t$ et $z$ par $t$ dans $P = 2xz + y^2$.` },
          { f: String.raw`P\big(c(t)\big) = 2(1-t)\,t + (1+t)^2 = (2t - 2t^2) + (1 + 2t + t^2) = 1 + 4t - t^2` },
        ] },
      { t: String.raw`Remplacer dans $Q$ et dans $R$`,
        b: [
          { p: String.raw`Pour $Q = 2xy + z$, on reconnaît $(1-t)(1+t) = 1 - t^2$ :` },
          { f: String.raw`Q\big(c(t)\big) = 2(1-t)(1+t) + t = 2(1 - t^2) + t = 2 + t - 2t^2` },
          { p: String.raw`Pour $R = x^2 + y$ :` },
          { f: String.raw`R\big(c(t)\big) = (1-t)^2 + (1+t) = (1 - 2t + t^2) + 1 + t = 2 - t + t^2` },
        ] },
      { t: String.raw`Former $F\big(c(t)\big)\cdot c'(t)$ et regrouper`,
        b: [
          { p: String.raw`On multiplie $P$ par $x'(t) = -1$, $Q$ par $y'(t) = 1$, $R$ par $z'(t) = 1$, puis on additionne.` },
          { f: String.raw`F\big(c(t)\big)\cdot c'(t) = -(1 + 4t - t^2) + (2 + t - 2t^2) + (2 - t + t^2)` },
          { list: [
            String.raw`Constantes : $-1 + 2 + 2 = 3$.`,
            String.raw`Termes en $t$ : $-4t + t - t = -4t$.`,
            String.raw`Termes en $t^2$ : $+t^2 - 2t^2 + t^2 = 0$.`,
          ] },
          { f: String.raw`F\big(c(t)\big)\cdot c'(t) = 3 - 4t` },
          { warn: String.raw`Le signe moins devant $P$ vient de $dx = -dt$. C'est lui qu'on oublie le plus souvent.` },
        ] },
      { t: String.raw`Intégrer et comparer`,
        b: [
          { f: String.raw`\int_C F\cdot ds = \int_0^1 (3 - 4t)\,dt = \big[3t - 2t^2\big]_0^1 = 3 - 2 = 1` },
          { p: String.raw`On retrouve bien $f(B) - f(A) = 1$. Le calcul direct demande cinq étapes, le potentiel une seule ligne : dès que le rotationnel est nul, passe par le potentiel.` },
        ] },
    ],
    // ================= Exercice 3 =================
    '2.0': [
      { t: String.raw`Pourquoi Green-Riemann, et ses hypothèses`,
        b: [
          { p: String.raw`En paramétrant le cercle, il faudrait intégrer $e^{2\cos t}$ et $\sin(2\sin t)$ : impraticable. La courbe est fermée, donc on pense à Green-Riemann, qui remplace $P$ et $Q$ par leurs dérivées.` },
          { list: [
            String.raw`Courbe fermée : oui, un cercle parcouru une fois.`,
            String.raw`$P = e^x - x^2y$ et $Q = xy^2 + \sin y$ sont de classe $C^1$ sur $\mathbb{R}^2$ (exponentielle, sinus, polynômes) : aucun point interdit dans le disque $\Delta$ de centre $O$ et de rayon $2$.`,
            String.raw`Sens de parcours : à traiter à part, voir plus bas.`,
          ] },
        ] },
      { t: String.raw`Calculer $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$`,
        b: [
          { list: [
            String.raw`$\frac{\partial Q}{\partial x} = \frac{\partial}{\partial x}(xy^2 + \sin y) = y^2 + 0$ : le terme $\sin y$ ne dépend pas de $x$, il disparaît.`,
            String.raw`$\frac{\partial P}{\partial y} = \frac{\partial}{\partial y}(e^x - x^2y) = 0 - x^2$ : le terme $e^x$ ne dépend pas de $y$, il disparaît.`,
          ] },
          { f: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = y^2 - (-x^2) = x^2 + y^2` },
        ] },
      { t: String.raw`Tenir compte du sens horaire`,
        b: [
          { p: String.raw`Le théorème est écrit pour le bord orienté positivement (sens trigonométrique). Ici $C$ est parcouru dans le sens des aiguilles d'une montre : c'est $(\partial\Delta)^-$. Par la propriété du sens contraire, on met un signe moins.` },
          { f: String.raw`\int_C P\,dx + Q\,dy = -\iint_\Delta (x^2 + y^2)\,dx\,dy` },
          { svg: SCH_DISC, cap: String.raw`Le disque $\Delta$, son bord parcouru dans le sens horaire, et les coordonnées polaires.` },
        ] },
      { t: String.raw`Passer en polaires`,
        b: [
          { p: String.raw`Le domaine est un disque centré en $O$ et la fonction est $x^2 + y^2$ : les polaires s'imposent. On pose $x = r\cos\theta$, $y = r\sin\theta$.` },
          { list: [
            String.raw`La fonction : $x^2 + y^2 = r^2$.`,
            String.raw`Le jacobien : $dx\,dy = r\,dr\,d\theta$.`,
            String.raw`Les bornes : disque entier de rayon $2$, donc $0 \le r \le 2$ et $0 \le \theta \le 2\pi$.`,
          ] },
          { f: String.raw`\iint_\Delta (x^2+y^2)\,dx\,dy = \int_0^{2\pi}\!\!\int_0^2 r^2 \cdot r\,dr\,d\theta = \int_0^{2\pi} d\theta \times \int_0^2 r^3\,dr`, n: String.raw`Les bornes sont constantes et rien ne dépend de $\theta$ : l'intégrale se sépare en un produit.` },
          { warn: String.raw`À l'intérieur du disque, $x^2 + y^2$ vaut $r^2$, pas $4$. Il ne vaut $4$ que sur le bord.` },
        ] },
      { t: String.raw`Calculer et remettre le signe`,
        b: [
          { f: String.raw`\int_0^{2\pi} d\theta = 2\pi \qquad\qquad \int_0^2 r^3\,dr = \left[\frac{r^4}{4}\right]_0^2 = \frac{16}{4} = 4` },
          { f: String.raw`\iint_\Delta (x^2+y^2)\,dx\,dy = 2\pi \times 4 = 8\pi \qquad\Longrightarrow\qquad \int_C P\,dx + Q\,dy = -8\pi` },
          { p: String.raw`Contrôle du signe : $x^2 + y^2$ est positif, donc l'intégrale double est positive, et le sens horaire rend le résultat négatif.` },
        ] },
    ],
    '2.1': [
      { t: String.raw`Vérifier les hypothèses et le sens de parcours`,
        b: [
          { list: [
            String.raw`$\Gamma = C_1 \vee C_2$ est fermée : $C_1$ finit en $(-2,0)$, où $C_2$ commence, et $C_2$ finit en $(2,0)$, où $C_1$ commence.`,
            String.raw`$P = y^2 + 1$ et $Q = 3xy$ sont des polynômes : de classe $C^1$ partout.`,
            String.raw`Sens : on monte par le demi-cercle de la droite vers la gauche, puis on revient par le diamètre de la gauche vers la droite. Le demi-disque $\Delta$ reste à gauche : c'est le sens trigonométrique, pas de signe à changer.`,
          ] },
          { svg: SCH_HALF, cap: String.raw`Le demi-disque $\Delta$, son bord $\Gamma$ orienté positivement, et ses bornes en polaires.` },
        ] },
      { t: String.raw`Calculer $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$`,
        b: [
          { list: [
            String.raw`$\frac{\partial Q}{\partial x} = \frac{\partial}{\partial x}(3xy) = 3y$`,
            String.raw`$\frac{\partial P}{\partial y} = \frac{\partial}{\partial y}(y^2 + 1) = 2y$`,
          ] },
          { f: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 3y - 2y = y \qquad\Longrightarrow\qquad \int_\Gamma G\cdot ds = \iint_\Delta y\,dx\,dy` },
          { warn: String.raw`C'est $Q$ dérivé en $x$ moins $P$ dérivé en $y$. Dans l'autre ordre tu obtiens $-y$, donc $-\frac{16}{3}$.` },
        ] },
      { t: String.raw`Passer en polaires sur le demi-disque`,
        b: [
          { list: [
            String.raw`La fonction : $y = r\sin\theta$.`,
            String.raw`Le jacobien : $dx\,dy = r\,dr\,d\theta$.`,
            String.raw`Les bornes : $0 \le r \le 2$, et $\theta$ va de $0$ à $\pi$ seulement, parce que $y \ge 0$ (moitié supérieure).`,
          ] },
          { f: String.raw`\iint_\Delta y\,dx\,dy = \int_0^{\pi}\!\!\int_0^2 r\sin\theta \cdot r\,dr\,d\theta = \int_0^2 r^2\,dr \times \int_0^\pi \sin\theta\,d\theta` },
        ] },
      { t: String.raw`Calculer les deux intégrales simples`,
        b: [
          { f: String.raw`\int_0^2 r^2\,dr = \left[\frac{r^3}{3}\right]_0^2 = \frac{8}{3}` },
          { f: String.raw`\int_0^\pi \sin\theta\,d\theta = \big[-\cos\theta\big]_0^\pi = -\cos\pi + \cos 0 = 1 + 1 = 2` },
          { f: String.raw`\int_\Gamma G\cdot ds = \frac{8}{3} \times 2 = \frac{16}{3}` },
          { p: String.raw`Contrôle du signe : $y$ est positif sur le demi-disque supérieur, donc l'intégrale double est positive.` },
        ] },
    ],
    '2.2': [
      { t: String.raw`Paramétrer le diamètre $C_2$`,
        b: [
          { p: String.raw`$C_2$ est le segment horizontal de $(-2,0)$ à $(2,0)$ : $x$ va de $-2$ à $2$ et $y$ reste nul. On prend $x$ comme paramètre.` },
          { f: String.raw`c_2(t) = (t,\ 0), \qquad t \in [-2,\ 2]` },
          { p: String.raw`Contrôle : $c_2(-2) = (-2,0)$ est le départ, $c_2(2) = (2,0)$ est l'arrivée. Dérivées : $x'(t) = 1$ et $y'(t) = 0$, donc $dx = dt$ et $dy = 0$.` },
        ] },
      { t: String.raw`Calculer $\int_{C_2} G\cdot ds$`,
        b: [
          { list: [
            String.raw`$P\big(c_2(t)\big) = y^2 + 1 = 0^2 + 1 = 1$, multiplié par $x'(t) = 1$ : cela donne $1$.`,
            String.raw`$Q\big(c_2(t)\big) = 3xy = 3t \cdot 0 = 0$, et de toute façon il est multiplié par $y'(t) = 0$.`,
          ] },
          { f: String.raw`\int_{C_2} G\cdot ds = \int_{-2}^{2} 1\,dt = 2 - (-2) = 4` },
        ] },
      { t: String.raw`Retirer la contribution du diamètre`,
        b: [
          { p: String.raw`Propriété de juxtaposition, avec $\Gamma = C_1 \vee C_2$ (voir le schéma de la question précédente) :` },
          { f: String.raw`\int_\Gamma G\cdot ds = \int_{C_1} G\cdot ds + \int_{C_2} G\cdot ds \qquad\Longrightarrow\qquad \int_{C_1} G\cdot ds = \int_\Gamma G\cdot ds - \int_{C_2} G\cdot ds` },
          { f: String.raw`\int_{C_1} G\cdot ds = \frac{16}{3} - 4 = \frac{16}{3} - \frac{12}{3} = \frac{4}{3}` },
          { p: String.raw`C'est la méthode à retenir pour une courbe ouverte : on la ferme avec un morceau simple, on applique Green-Riemann à la courbe fermée, puis on retire le morceau ajouté.` },
        ] },
      { t: String.raw`Contrôle par le calcul direct sur le demi-cercle`,
        b: [
          { p: String.raw`$c_1(t) = (2\cos t,\ 2\sin t)$ pour $t \in [0,\pi]$ va bien de $(2,0)$ à $(-2,0)$. Alors $x'(t) = -2\sin t$ et $y'(t) = 2\cos t$.` },
          { list: [
            String.raw`$P\,x'(t) = (4\sin^2 t + 1)(-2\sin t) = -8\sin^3 t - 2\sin t$`,
            String.raw`$Q\,y'(t) = 3 \cdot 2\cos t \cdot 2\sin t \cdot 2\cos t = 24\cos^2 t\,\sin t$`,
          ] },
          { p: String.raw`Trois intégrales utiles sur $[0,\pi]$ : $\int_0^\pi \sin t\,dt = 2$ ; $\int_0^\pi \cos^2 t\,\sin t\,dt = \left[-\frac{\cos^3 t}{3}\right]_0^\pi = \frac{1}{3} + \frac{1}{3} = \frac{2}{3}$ ; et comme $\sin^3 t = \sin t - \cos^2 t\,\sin t$, $\int_0^\pi \sin^3 t\,dt = 2 - \frac{2}{3} = \frac{4}{3}$.` },
          { f: String.raw`\int_{C_1} G\cdot ds = -8 \times \frac{4}{3} - 2 \times 2 + 24 \times \frac{2}{3} = -\frac{32}{3} - 4 + 16 = \frac{-32 + 36}{3} = \frac{4}{3}` },
        ] },
    ],
    '2.3': [
      { t: String.raw`Vérifier que la courbe est fermée`,
        b: [
          { p: String.raw`Définition du cours : la courbe est fermée si $c(a) = c(b)$. Ici $a = -1$ et $b = 1$.` },
          { list: [
            String.raw`$c(-1) = \big((-1)^2 - 1,\ (-1)^3 - (-1)\big) = (1 - 1,\ -1 + 1) = (0,\ 0)$`,
            String.raw`$c(1) = \big(1^2 - 1,\ 1^3 - 1\big) = (0,\ 0)$`,
          ] },
          { p: String.raw`L'origine et l'extrémité sont le même point $O$ : $L$ est fermée.` },
          { svg: SCH_LOOP, cap: String.raw`La boucle $L$ : elle part de $O$ vers le haut, passe par $(-1,0)$ en $t = 0$ et revient en $O$ par le bas. C'est le sens trigonométrique.` },
        ] },
      { t: String.raw`D'où vient la formule, et ce qu'elle devient en $t$`,
        b: [
          { p: String.raw`Green-Riemann avec $P = 0$ et $Q = x$ donne $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - 0 = 1$, donc $\int_{\partial D} x\,dy = \iint_D 1\,dx\,dy = \text{Aire}(D)$. Il faut le bord orienté positivement : l'énoncé l'admet.` },
          { p: String.raw`On remplace comme dans un calcul direct : $x$ devient $x(t) = t^2 - 1$ et $dy$ devient $y'(t)\,dt$, avec $y(t) = t^3 - t$, donc $y'(t) = 3t^2 - 1$.` },
          { f: String.raw`\text{Aire}(D) = \int_{-1}^{1} x(t)\,y'(t)\,dt = \int_{-1}^{1} (t^2 - 1)(3t^2 - 1)\,dt` },
        ] },
      { t: String.raw`Développer le produit`,
        b: [
          { f: String.raw`(t^2 - 1)(3t^2 - 1) = 3t^4 - t^2 - 3t^2 + 1 = 3t^4 - 4t^2 + 1` },
        ] },
      { t: String.raw`Intégrer en utilisant la parité`,
        b: [
          { p: String.raw`$3t^4 - 4t^2 + 1$ ne contient que des puissances paires : c'est une fonction paire. Sur l'intervalle symétrique $[-1,1]$, son intégrale vaut deux fois l'intégrale sur $[0,1]$.` },
          { f: String.raw`\int_{-1}^{1} (3t^4 - 4t^2 + 1)\,dt = 2\left[\frac{3t^5}{5} - \frac{4t^3}{3} + t\right]_0^1 = 2\left(\frac{3}{5} - \frac{4}{3} + 1\right)` },
          { f: String.raw`\frac{3}{5} - \frac{4}{3} + 1 = \frac{9 - 20 + 15}{15} = \frac{4}{15} \qquad\Longrightarrow\qquad \text{Aire}(D) = \frac{8}{15}` },
        ] },
      { t: String.raw`Contrôler le signe et l'ordre de grandeur`,
        b: [
          { p: String.raw`Le résultat est positif : c'est cohérent avec une courbe parcourue dans le sens positif. Dans le sens horaire, on aurait trouvé $-\frac{8}{15}$ et l'aire serait l'opposé.` },
          { p: String.raw`Ordre de grandeur : la boucle tient dans un rectangle de largeur $1$ ($x$ va de $-1$ à $0$) et de hauteur inférieure à $1$, donc d'aire inférieure à $1$. Et $\frac{8}{15}$ vaut un peu plus de $\frac{1}{2}$ : plausible.` },
          { warn: String.raw`$dy$ vaut $y'(t)\,dt = (3t^2 - 1)\,dt$, pas $dt$.` },
        ] },
    ],
    // ================= Exercice 4 =================
    '3.0': [
      { t: String.raw`L'outil : la dérivée d'un quotient`,
        b: [
          { p: String.raw`$P$ et $Q$ sont des quotients de même dénominateur $v = x^2 + y^2$. On utilise $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, en dérivant par rapport à la bonne variable et en traitant l'autre comme une constante.` },
          { p: String.raw`Hors de l'origine, $v$ ne s'annule pas : les dérivées existent.` },
        ] },
      { t: String.raw`Dériver $P$ par rapport à $y$`,
        b: [
          { p: String.raw`$u = x + 2y$ donne $\frac{\partial u}{\partial y} = 2$. $v = x^2 + y^2$ donne $\frac{\partial v}{\partial y} = 2y$.` },
          { f: String.raw`\frac{\partial P}{\partial y} = \frac{2\,(x^2+y^2) - (x+2y)\cdot 2y}{(x^2+y^2)^2}` },
          { p: String.raw`On développe le numérateur : $2x^2 + 2y^2 - 2xy - 4y^2 = 2x^2 - 2xy - 2y^2$.` },
          { f: String.raw`\frac{\partial P}{\partial y} = \frac{2x^2 - 2xy - 2y^2}{(x^2+y^2)^2}` },
        ] },
      { t: String.raw`Dériver $Q$ par rapport à $x$`,
        b: [
          { p: String.raw`$u = y - 2x$ donne $\frac{\partial u}{\partial x} = -2$. $v = x^2 + y^2$ donne $\frac{\partial v}{\partial x} = 2x$.` },
          { f: String.raw`\frac{\partial Q}{\partial x} = \frac{-2\,(x^2+y^2) - (y-2x)\cdot 2x}{(x^2+y^2)^2}` },
          { p: String.raw`On développe le numérateur : $-2x^2 - 2y^2 - 2xy + 4x^2 = 2x^2 - 2xy - 2y^2$.` },
          { f: String.raw`\frac{\partial Q}{\partial x} = \frac{2x^2 - 2xy - 2y^2}{(x^2+y^2)^2}` },
        ] },
      { t: String.raw`Comparer`,
        b: [
          { p: String.raw`Les deux numérateurs sont identiques et les dénominateurs aussi : $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$ en tout point où $x^2 + y^2 \ne 0$, c'est-à-dire en tout point différent de l'origine.` },
          { warn: String.raw`Attention au signe moins de la formule : $-(x+2y)\cdot 2y$ donne $-2xy - 4y^2$, et $-(y-2x)\cdot 2x$ donne $-2xy + 4x^2$.` },
        ] },
    ],
    '3.1': [
      { t: String.raw`Paramétrer le cercle dans le sens direct`,
        b: [
          { p: String.raw`Cours : cercle de centre $O$ et de rayon $R$, sens direct : $c(t) = (R\cos t,\ R\sin t)$, $t \in [0,2\pi]$. Ici $R = 3$.` },
          { f: String.raw`c(t) = (3\cos t,\ 3\sin t), \qquad x'(t) = -3\sin t, \qquad y'(t) = 3\cos t` },
          { svg: SCH_CIRC, cap: String.raw`Le cercle $C$ parcouru une fois dans le sens direct.` },
        ] },
      { t: String.raw`Remplacer dans $P$ et $Q$`,
        b: [
          { p: String.raw`Sur le cercle, le dénominateur est constant : $x^2 + y^2 = 9\cos^2 t + 9\sin^2 t = 9$.` },
          { f: String.raw`P\big(c(t)\big) = \frac{3\cos t + 6\sin t}{9} \qquad\qquad Q\big(c(t)\big) = \frac{3\sin t - 6\cos t}{9}` },
        ] },
      { t: String.raw`Former $P\,x'(t) + Q\,y'(t)$ et simplifier`,
        b: [
          { list: [
            String.raw`$(3\cos t + 6\sin t)(-3\sin t) = -9\cos t\sin t - 18\sin^2 t$`,
            String.raw`$(3\sin t - 6\cos t)(3\cos t) = 9\sin t\cos t - 18\cos^2 t$`,
          ] },
          { p: String.raw`En additionnant, les termes $-9\cos t\sin t$ et $+9\sin t\cos t$ se compensent. Il reste $-18\,(\sin^2 t + \cos^2 t) = -18$.` },
          { f: String.raw`P\,x'(t) + Q\,y'(t) = \frac{-18}{9} = -2` },
        ] },
      { t: String.raw`Intégrer une constante`,
        b: [
          { f: String.raw`\int_C P\,dx + Q\,dy = \int_0^{2\pi} (-2)\,dt = -2 \times 2\pi = -4\pi` },
          { p: String.raw`Le résultat n'est pas nul, alors que la courbe est fermée et que $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$. C'est le sujet de la question suivante.` },
        ] },
    ],
    '3.2': [
      { t: String.raw`L'erreur du camarade : une hypothèse de Green-Riemann manque`,
        b: [
          { p: String.raw`Le théorème demande que $P$ et $Q$ soient de classe $C^1$ sur tout le domaine $\Delta$ limité par la courbe, pas seulement sur la courbe.` },
          { p: String.raw`Ici $\Delta$ est le disque de centre $O$ et de rayon $3$. Il contient l'origine, où le dénominateur $x^2 + y^2$ s'annule : $P$ et $Q$ n'y sont même pas définis. Le théorème ne s'applique pas, et l'égalité de la première question, vraie seulement hors de $O$, ne permet pas d'écrire une intégrale double sur $\Delta$.` },
          { svg: SCH_HOLE, cap: String.raw`Le disque limité par $C$ contient le point où le champ n'est pas défini.` },
        ] },
      { t: String.raw`Le champ dérive-t-il d'un potentiel hors de l'origine ?`,
        b: [
          { p: String.raw`On raisonne par l'absurde. Si $(P,Q) = \nabla f$ sur le plan privé de l'origine, alors la circulation sur toute courbe fermée tracée dans ce domaine vaudrait $f\big(c(b)\big) - f\big(c(a)\big) = 0$.` },
          { p: String.raw`Or $C$ est une courbe fermée qui ne passe pas par $O$, et on a trouvé $\int_C P\,dx + Q\,dy = -4\pi$, qui n'est pas nul. Contradiction : le champ ne dérive pas d'un potentiel sur le plan privé de l'origine.` },
        ] },
      { t: String.raw`Pourquoi le test de la première question ne suffit pas`,
        b: [
          { p: String.raw`Le test $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$ ne garantit un potentiel que sur un ouvert étoilé, c'est-à-dire un domaine sans trou ($\mathbb{R}^2$, un disque, un pavé). Le plan privé de l'origine a un trou en $O$ : il n'est pas étoilé.` },
          { warn: String.raw`Réflexe : dès que $P$ ou $Q$ a un dénominateur, cherche où il s'annule. Si ce point est à l'intérieur de la courbe, pas de Green-Riemann et pas de conclusion sur le potentiel : il faut le calcul direct.` },
        ] },
    ],
  },
};

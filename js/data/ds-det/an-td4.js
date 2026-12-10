// Détail pas à pas du DS blanc d'Analyse 3, chapitre 4 (intégrales doubles et triples).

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
const text = (x, y, s, anchor = 'start', c = C) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="13" text-anchor="${anchor}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const poly = (pts, c = ACC, op = 0.16, stroke = 'none') => `<polygon points="${pts.map((p) => `${r1(p[0])},${r1(p[1])}`).join(' ')}" fill="${c}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.6"/>`;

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
// Case polaire : r entre ra et rb, angle entre ta et tb.
const cell = (ra, rb, ta, tb) => [...range(10, (u) => circle(rb)(ta + (tb - ta) * u)), ...range(10, (u) => circle(ra)(tb - (tb - ta) * u))];

// ---------- exercice 1 ----------
// Le rectangle R balayé verticalement.
const FIG_RECT = (() => {
  const F = frame(80, 190, 170, 130), h = PI / 2;
  return svg(560, 228,
    F.fill([[0, 0], [h, 0], [h, 1], [0, 1]]) + F.axes(-0.2, 1.9, -0.15, 1.3)
    + F.seg(h, 0, h, 1, ACC) + F.seg(0, 1, h, 1, ACC) + F.seg(0, 0, h, 0, ACC) + F.seg(0, 0, 0, 1, ACC)
    + F.tickx(h, 'π/2') + F.ticky(1, '1') + F.txt(0, 0, it('O'), -8, 16, 'end')
    + F.arr(0.9, 0, 0.9, 1, SUN) + F.txt(0.9, 0, it('x'), 0, 17, 'middle', SUN)
    + F.txt(0.45, 0.5, it('R'), 0, 4, 'middle')
    + text(425, 96, 'à ' + it('x') + ' fixé,', 'start', SUN) + text(425, 116, it('y') + ' va de 0 à 1', 'start', SUN));
})();

// Qui est au-dessus entre la droite et la parabole : test en x = 1.
const FIG_ABOVE = (() => {
  const F = frame(70, 235, 90, 45), par = (t) => [t, t * t], dr = (t) => [t, 2 * t];
  return svg(500, 262,
    F.fill(range(24, (u) => par(2 * u))) + F.axes(-0.25, 2.55, -0.3, 4.8)
    + F.seg(2, 0, 2, 4, C, DASH) + F.seg(0, 4, 2, 4, C, DASH)
    + F.curve(par, 0, 2.15, ACC) + F.curve(dr, 0, 2.3, ACC)
    + F.seg(1, 0, 1, 2, SUN, DASH) + F.dot(1, 1) + F.dot(1, 2, SUN)
    + F.tickx(1, '1') + F.tickx(2, '2') + F.ticky(4, '4') + F.dot(2, 4) + F.txt(2, 4, it('A'), 9, 2) + F.txt(0, 0, it('O'), -8, 16, 'end')
    + text(300, 84, 'en ' + it('x') + ' = 1 :') + text(300, 106, 'droite : ' + it('y') + ' = 2', 'start', SUN)
    + text(300, 128, 'parabole : ' + it('y') + ' = 1') + text(300, 150, 'la droite est au-dessus'));
})();

// Le triangle T : les deux balayages possibles.
const FIG_T2 = (() => {
  const panel = (ox, type) => {
    const F = frame(ox, 200, 140);
    const common = F.fill([[0, 0], [0, 1], [1, 1]]) + F.axes(-0.15, 1.3, -0.1, 1.22)
      + F.seg(1, 0, 1, 1, C, DASH)
      + F.seg(0, 0, 0, 1, ACC) + F.seg(0, 1, 1, 1, ACC) + F.seg(0, 0, 1, 1, ACC)
      + F.tickx(1, '1') + F.ticky(1, '1') + F.dot(1, 1) + F.txt(1, 1, it('B'), 9, -4) + F.txt(0, 0, it('O'), -8, 16, 'end');
    if (type === 1) {
      return common + F.seg(0.4, 0, 0.4, 0.4, SUN, DASH) + F.arr(0.4, 0.4, 0.4, 1, SUN) + F.txt(0.4, 0, it('x'), 0, 17, 'middle', SUN)
        + text(ox + 80, 240, 'Type 1 : ' + it('y') + ' va de ' + it('x') + ' à 1', 'middle')
        + text(ox + 80, 258, 'on intègre d\'abord en ' + it('y') + ' : bloqué', 'middle');
    }
    return common + F.arr(0, 0.62, 0.62, 0.62, SUN) + F.txt(0, 0.62, it('y'), -8, 4, 'end', SUN)
      + text(ox + 80, 240, 'Type 2 : ' + it('x') + ' va de 0 à ' + it('y'), 'middle', SUN)
      + text(ox + 80, 258, 'on intègre d\'abord en ' + it('x') + ' : possible', 'middle', SUN);
  };
  return svg(620, 268, panel(70, 1) + panel(370, 2));
})();

// ---------- exercice 2 ----------
// Demi-couronne D1 : les angles limites et une petite case polaire.
const FIG_CELL = (() => {
  const F = frame(110, 142, 52), a = 30 * DEG;
  const reg = [...range(32, (u) => circle(2)(-PI / 2 + PI * u)), ...range(32, (u) => circle(1)(PI / 2 - PI * u))];
  const cl = cell(1.35, 1.7, 20 * DEG, 40 * DEG);
  return svg(480, 282,
    F.fill(reg) + F.axes(-0.6, 2.8, -2.4, 2.4)
    + F.curve(circle(2), -PI / 2, PI / 2, ACC) + F.curve(circle(1), -PI / 2, PI / 2, ACC)
    + F.seg(0, 1, 0, 2, ACC) + F.seg(0, -2, 0, -1, ACC)
    + F.seg(0, 0, 1.35 * Math.cos(a), 1.35 * Math.sin(a), SUN, DASH)
    + poly(cl.map(([x, y]) => [F.X(x), F.Y(y)]), SUN, 0.35, SUN)
    + F.txt(1, 0, '1', 8, 17) + F.txt(2, 0, '2', 8, 17)
    + F.txt(0, 2, 'θ = π/2', 9, -5) + F.txt(0, -2, 'θ = −π/2', 9, 16)
    + text(296, 60, 'petite case :', 'start', SUN) + text(296, 82, 'côtés d' + it('r') + ' et ' + it('r') + ' dθ', 'start', SUN)
    + text(296, 104, 'aire ' + it('r') + ' d' + it('r') + ' dθ', 'start', SUN));
})();

// Demi-disque D2 : la longueur du rayon dépend de l'angle.
const FIG_RAYS = (() => {
  const F = frame(150, 232, 95), cir = circle(1, 0, 1);
  const ray = (deg) => { const a = deg * DEG, R = 2 * Math.sin(a); return F.arr(0, 0, R * Math.cos(a), R * Math.sin(a), SUN); };
  const a = 50 * DEG, R = 2 * Math.sin(a);
  return svg(460, 262,
    F.fill(range(40, (u) => cir(-PI / 2 + PI * u))) + F.axes(-1.3, 1.7, -0.2, 2.3)
    + F.curve(cir, PI / 2, 3 * PI / 2, C, DASH) + F.curve(cir, -PI / 2, PI / 2, ACC) + F.seg(0, 0, 0, 2, ACC)
    + ray(20) + ray(50) + ray(78)
    + F.dot(0, 1) + F.ticky(1, '1') + F.ticky(2, '2')
    + F.txt(R * Math.cos(a), R * Math.sin(a), it('r') + ' = 2 sin θ', 10, 0, 'start', SUN)
    + F.txt(0, 2, 'θ = π/2 : ' + it('r') + ' = 2', 12, -6)
    + F.txt(0, 0, 'θ = 0 : ' + it('r') + ' = 0', 14, 18)
    + F.txt(0, 0, it('O'), -8, 16, 'end'));
})();

// Le rectangle Delta en (r, theta) et l'ellipse D3 en (x, y).
const FIG_ELL = (() => {
  const F = frame(60, 205, 110, 26), G = frame(430, 128, 32);
  const el = (k) => (t) => [2 * k * Math.cos(t), 3 * k * Math.sin(t)];
  return svg(560, 250,
    F.fill([[0, 0], [1, 0], [1, 2 * PI], [0, 2 * PI]]) + F.axes(-0.2, 1.5, -0.5, 7.2, 'r', 'θ')
    + F.seg(1, 0, 1, 2 * PI, ACC) + F.seg(0, 2 * PI, 1, 2 * PI, ACC) + F.seg(0, 0, 1, 0, ACC) + F.seg(0, 0, 0, 2 * PI, ACC)
    + F.tickx(1, '1') + F.ticky(2 * PI, '2π') + F.txt(0.5, PI, 'Δ', 0, 4, 'middle')
    + arrow(240, 128, 310, 128, SUN) + text(275, 116, it('x') + ' = 2' + it('r') + ' cos θ', 'middle', SUN)
    + text(275, 150, it('y') + ' = 3' + it('r') + ' sin θ', 'middle', SUN)
    + G.fill(range(60, (u) => el(1)(2 * PI * u))) + G.axes(-2.8, 2.9, -3.3, 3.4)
    + G.curve(el(1), 0, 2 * PI, ACC) + G.curve(el(0.5), 0, 2 * PI, ACC, DASH)
    + G.txt(2, 0, '2', 8, 17) + G.txt(0, 3, '3', -9, -3, 'end')
    + G.txt(1.2, 1.55, it('D') + sub('3'), 0, 4, 'middle') + G.txt(1.55, 2.3, it('r') + ' = 1', 4, 0, 'start', ACC));
})();

// ---------- exercice 3 ----------
// Perspective du tétraèdre : mêmes axes que la figure de l'énoncé.
const pr = (x, y, z) => [150 - 58 * x + 75 * y, 195 + 45 * x - 75 * z];
const TETRA = (() => {
  const O = pr(0, 0, 0), P = pr(1, 0, 0), Q = pr(0, 2, 0), T = pr(0, 0, 2);
  return poly([P, Q, T], ACC, 0.1)
    + line(...O, ...P, C, DASH) + line(...O, ...Q, C, DASH) + line(...O, ...T, C, DASH)
    + arrow(...P, 58, 266.4) + arrow(...Q, 362, 195) + arrow(...T, 150, 14)
    + line(...P, ...Q, ACC) + line(...Q, ...T, ACC) + line(...T, ...P, ACC)
    + text(50, 262, it('x'), 'end') + text(368, 199, it('y')) + text(160, 20, it('z'))
    + text(82, 234, '1', 'end') + text(300, 214, '2', 'middle') + text(140, 49, '2', 'end');
})();
// Tranche à x fixé et colonne verticale.
const FIG_COL = (() => {
  const x = 0.4, a = 2 - 2 * x, y = 0.5;
  return svg(500, 282,
    TETRA + poly([pr(x, 0, 0), pr(x, a, 0), pr(x, 0, a)], SUN, 0.22, SUN)
    + arrow(...pr(x, y, 0), ...pr(x, y, a - y)) + dot(...pr(x, y, 0))
    + text(265, 92, '2' + it('x') + ' + ' + it('y') + ' + ' + it('z') + ' = 2', 'start', ACC)
    + text(255, 244, 'tranche à ' + it('x') + ' fixé : un triangle', 'start', SUN)
    + text(255, 266, 'colonne : ' + it('z') + ' de 0 à 2 − 2' + it('x') + ' − ' + it('y')));
})();
// Tranche horizontale à la cote z.
const FIG_SLICEZ = (() => {
  const z = 0.8;
  return svg(500, 282,
    TETRA + poly([pr(0, 0, z), pr(1 - z / 2, 0, z), pr(0, 2 - z, z)], SUN, 0.3, SUN)
    + text(112, pr(0, 0, z)[1] + 6, it('z'), 'end', SUN)
    + text(265, 92, 'tranche à la cote ' + it('z'), 'start', SUN)
    + text(265, 114, 'aire (2 − ' + it('z') + ')² / 4', 'start', SUN));
})();

// ---------- exercice 4 ----------
// Vue de dessus du solide : le disque de rayon 2.
const FIG_TOP = (() => {
  const F = frame(150, 135, 44), a = 37 * DEG;
  const cl = cell(1.05, 1.5, 24 * DEG, 50 * DEG);
  return svg(540, 262,
    F.fill(range(60, (u) => circle(2)(2 * PI * u))) + F.axes(-2.6, 2.8, -2.5, 2.5)
    + F.curve(circle(2), 0, 2 * PI, ACC)
    + F.seg(0, 0, 1.05 * Math.cos(a), 1.05 * Math.sin(a), SUN, DASH)
    + poly(cl.map(([x, y]) => [F.X(x), F.Y(y)]), SUN, 0.35, SUN)
    + F.txt(2, 0, '2', 8, 17) + F.txt(0.45, 0.34, it('r'), -4, -8, 'middle', SUN)
    + text(300, 70, 'vue de dessus : disque ' + it('r') + ' ≤ 2')
    + text(300, 100, 'au-dessus de la case :', 'start', SUN)
    + text(300, 122, it('z') + ' monte de ' + it('r') + '² à 8 − ' + it('r') + '²', 'start', SUN)
    + text(300, 144, 'hauteur 8 − 2' + it('r') + '²', 'start', SUN));
})();

// ---------- exercice 5 ----------
const BALL = (F) => F.fill(range(48, (u) => circle(1)(PI * u)), ACC, 0.13)
  + arrow(F.X(-1.3), F.Y(0), F.X(1.35), F.Y(0)) + arrow(F.X(0), F.Y(-0.08), F.X(0), F.Y(1.27))
  + text(F.X(0) + 9, F.Y(1.27) + 6, it('z')) + F.curve(circle(1), 0, PI, ACC)
  + F.tickx(1, it('R')) + F.tickx(-1, '−' + it('R')) + F.txt(0, 1, it('R'), -8, -5, 'end') + F.txt(0, 0, it('O'), -8, 16, 'end');
// L'angle phi balaie de l'axe Oz jusqu'au plan horizontal.
const FIG_PHI = (() => {
  const F = frame(210, 215, 150);
  const p = [0.8 * Math.sin(40 * DEG), 0.8 * Math.cos(40 * DEG)];
  const sweep = (t) => circle(0.42)(PI / 2 - t);
  return svg(450, 242,
    BALL(F) + F.seg(0, 0, ...p, SUN) + F.dot(...p, SUN) + F.txt(...p, it('M'), 9, -3)
    + F.txt(0.74 * p[0], 0.74 * p[1], it('r'), -9, -3, 'end', SUN) + F.txt(0.47, 0.2, 'φ', 0, 0, 'start', SUN)
    + F.curve(sweep, 0, PI / 2 - 0.06, SUN) + F.headAt(sweep, PI / 2 - 0.04, SUN)
    + F.txt(0, 1, 'φ = 0', 10, -6) + F.txt(0.74, 0, 'φ = π/2', 0, -9, 'middle')
    + text(245, 30, 'θ : tour complet autour de ' + it('Oz')));
})();
// Densité moyenne : la cote où elle est atteinte.
const FIG_MOY = (() => {
  const F = frame(210, 215, 150), h = 3 / 8, w = Math.sqrt(1 - h * h);
  return svg(470, 242,
    BALL(F) + F.seg(-w, h, w, h, SUN)
    + F.txt(w, h, it('z') + ' = 3' + it('R') + '/8', 10, 4, 'start', SUN)
    + F.txt(-0.5, 0, 'δ = 0 sur la base', 0, -9, 'middle')
    + F.txt(0, 1, 'δ = ' + it('kR') + ' au sommet', 10, -6));
})();
// Le cône en coupe : triangle rectangle qui donne tan phi.
const FIG_CONE = (() => {
  const F = frame(210, 215, 150), c = Math.cos(30 * DEG);
  const m = [0.6 * c, 0.3];
  return svg(450, 242,
    F.fill([[0, 0], ...range(32, (u) => circle(1)((30 + 120 * u) * DEG))], SUN, 0.2)
    + BALL(F) + F.seg(0, 0, c, 0.5, SUN) + F.seg(0, 0, -c, 0.5, SUN)
    + F.seg(0, m[1], m[0], m[1], C, DASH) + F.seg(m[0], 0, m[0], m[1], C, DASH) + F.dot(...m) + F.txt(...m, it('M'), 0, -9, 'middle')
    + F.txt(m[0] / 2, m[1], it('r') + ' sin φ', 0, -7, 'middle') + F.txt(m[0], 0.11, it('r') + ' cos φ', 8, 4)
    + F.curve(circle(0.17), 30 * DEG, 90 * DEG) + F.txt(0.06, 0.22, 'φ')
    + F.txt(-0.3, 0.72, it('G'), 0, 0, 'middle', SUN)
    + text(290, 34, 'tan φ = ' + it('r') + ' sin φ / ' + it('r') + ' cos φ'));
})();

export default {
  'an-td4': {
    // ================= Exercice 1 =================
    '0.0': [
      { t: String.raw`Ce qu'on cherche, et avec quel outil`,
        b: [
          { p: String.raw`Tu dois intégrer $f(x,y) = x\cos(xy)$ sur le rectangle $R$ : $x$ entre $0$ et $\frac{\pi}{2}$, $y$ entre $0$ et $1$. La fonction $f$ est continue sur $R$. L'outil est le théorème de Fubini sur un rectangle : on calcule deux intégrales simples emboîtées, et l'ordre est libre.` },
          { f: String.raw`\iint_{[a,b]\times[c,d]} f = \int_a^b\left(\int_c^d f(x,y)\,dy\right)dx = \int_c^d\left(\int_a^b f(x,y)\,dx\right)dy` },
          { svg: FIG_RECT, cap: String.raw`Le rectangle $R$. On choisit de fixer $x$ et de laisser $y$ monter de $0$ à $1$.` },
          { warn: String.raw`Le raccourci « produit de deux intégrales » ne marche que si $f(x,y) = g(x)\,h(y)$. Ici $\cos(xy)$ mélange $x$ et $y$ : $f$ n'est pas séparable.` },
        ] },
      { t: String.raw`Choisir l'ordre : lequel donne une primitive immédiate ?`,
        b: [
          { p: String.raw`Essaie d'abord en $y$, avec $x$ traité comme une constante. Dérive $\sin(xy)$ par rapport à $y$ : la dérivée de $\sin(u)$ est $u'\cos(u)$, avec $u = xy$ et $u' = x$.` },
          { f: String.raw`\frac{\partial}{\partial y}\big(\sin(xy)\big) = x\cos(xy)` },
          { p: String.raw`C'est exactement $f$. Le facteur $x$ devant le cosinus est celui qu'il faut : la primitive en $y$ est $\sin(xy)$, sans aucun calcul.` },
          { p: String.raw`Dans l'autre ordre, il faudrait une primitive en $x$ de $x\cos(xy)$ : c'est un produit de deux fonctions de $x$, donc une intégration par parties. On garde l'ordre « $y$ d'abord ».` },
        ] },
      { t: String.raw`Intégrale intérieure, en $y$`,
        b: [
          { f: String.raw`\int_0^1 x\cos(xy)\,dy = \big[\sin(xy)\big]_{y=0}^{y=1}`, n: String.raw`On écrit $y=0$ et $y=1$ sur le crochet pour ne pas remplacer $x$ par erreur.` },
          { f: String.raw`= \sin(x \times 1) - \sin(x \times 0) = \sin x - \sin 0 = \sin x` },
          { p: String.raw`Il ne reste plus de $y$ : c'est normal, on vient de l'intégrer.` },
        ] },
      { t: String.raw`Intégrale extérieure, en $x$`,
        b: [
          { f: String.raw`I_1 = \int_0^{\pi/2} \sin x\,dx = \big[-\cos x\big]_0^{\pi/2}`, n: String.raw`Une primitive de $\sin x$ est $-\cos x$.` },
          { f: String.raw`= -\cos\frac{\pi}{2} - (-\cos 0) = -0 + 1 = 1` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { p: String.raw`Sur $R$, le produit $xy$ reste entre $0$ et $\frac{\pi}{2}$, donc $\cos(xy) \ge 0$ et $f \ge 0$ : le résultat doit être positif. De plus $f \le x$, donc $I_1 \le \iint_R x\,dx\,dy = \int_0^{\pi/2} x\,dx \times \int_0^1 dy = \frac{\pi^2}{8}$, qui vaut environ $1{,}23$. La valeur $1$ est bien entre $0$ et $1{,}23$.` },
        ] },
    ],

    '0.1': [
      { t: String.raw`Points d'intersection : on égale les deux $y$`,
        b: [
          { p: String.raw`Un point commun vérifie à la fois $y = x^2$ et $y = 2x$. Donc :` },
          { f: String.raw`x^2 = 2x \iff x^2 - 2x = 0 \iff x(x-2) = 0 \iff x = 0 \ \text{ou}\ x = 2` },
          { p: String.raw`Puis $y = 2x$ : pour $x = 0$, $y = 0$ ; pour $x = 2$, $y = 4$. Les points sont $O(0,0)$ et $A(2,4)$.` },
          { warn: String.raw`Ne divise pas $x^2 = 2x$ par $x$ : tu perdrais la solution $x = 0$. On factorise.` },
        ] },
      { t: String.raw`Quelle courbe est au-dessus ?`,
        b: [
          { p: String.raw`Entre $x = 0$ et $x = 2$, étudie le signe de la différence :` },
          { f: String.raw`2x - x^2 = x(2-x) \ge 0 \quad \text{pour } 0 \le x \le 2`, n: String.raw`Les deux facteurs $x$ et $2-x$ sont positifs sur $[0,2]$.` },
          { p: String.raw`Donc $x^2 \le 2x$ : la droite est au-dessus, la parabole en dessous. Test rapide en $x = 1$ : la parabole donne $1$, la droite donne $2$.` },
          { svg: FIG_ABOVE, cap: String.raw`Le domaine $D$ est la zone coincée entre la parabole (en bas) et la droite (en haut), de $O$ à $A$.` },
        ] },
      { t: String.raw`Type 1 : on fixe $x$, on balaie verticalement`,
        b: [
          { p: String.raw`Rappel du cours : type 1, $D = \{a \le x \le b,\ y_1(x) \le y \le y_2(x)\}$. Les constantes sont l'ombre de $D$ sur l'axe $Ox$ : ici $x$ va de $0$ à $2$. À $x$ fixé, la verticale entre dans $D$ par la courbe du bas ($y = x^2$) et sort par celle du haut ($y = 2x$).` },
          { f: String.raw`D = \{(x,y),\ 0 \le x \le 2,\ x^2 \le y \le 2x\}` },
        ] },
      { t: String.raw`Type 2 : on fixe $y$, on balaie horizontalement`,
        b: [
          { p: String.raw`Rappel : type 2, $D = \{c \le y \le d,\ x_1(y) \le x \le x_2(y)\}$. L'ombre de $D$ sur l'axe $Oy$ va de $0$ à $4$. Il faut maintenant écrire chaque frontière sous la forme « $x$ en fonction de $y$ » :` },
          { list: [
            String.raw`droite : $y = 2x \iff x = \frac{y}{2}$ ;`,
            String.raw`parabole : $y = x^2$ avec $x \ge 0 \iff x = \sqrt{y}$.`,
          ] },
          { p: String.raw`Laquelle est à gauche ? Test en $y = 1$ : la droite donne $x = \frac{1}{2}$, la parabole donne $x = 1$. La droite est à gauche. Une horizontale entre donc par la droite et sort par la parabole (panneau de droite de la figure de la correction).` },
          { f: String.raw`D = \left\{(x,y),\ 0 \le y \le 4,\ \frac{y}{2} \le x \le \sqrt{y}\right\}` },
        ] },
      { t: String.raw`Contrôle : la même aire avec les deux descriptions`,
        b: [
          { p: String.raw`Avec $f = 1$, l'intégrale double donne l'aire de $D$. Les deux descriptions doivent donner le même nombre.` },
          { f: String.raw`\int_0^2 (2x - x^2)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac{8}{3} = \frac{4}{3}` },
          { f: String.raw`\int_0^4 \left(\sqrt{y} - \frac{y}{2}\right)dy = \left[\frac{2}{3}y^{3/2} - \frac{y^2}{4}\right]_0^4 = \frac{2}{3}\times 8 - 4 = \frac{4}{3}`, n: String.raw`$4^{3/2} = (\sqrt{4})^3 = 8$.` },
        ] },
    ],

    '0.2': [
      { t: String.raw`Poser l'intégrale itérée`,
        b: [
          { p: String.raw`Tu as deux descriptions de $D$. Le type 1 a des bornes polynomiales ($x^2$ et $2x$), le type 2 contient $\sqrt{y}$ : on prend le type 1. Règle du cours : les bornes qui dépendent de $x$ vont sur l'intégrale intérieure (en $y$), les constantes sur l'intégrale extérieure.` },
          { f: String.raw`I_2 = \int_0^2\left(\int_{x^2}^{2x} xy\,dy\right)dx = \int_0^2 x\left(\int_{x^2}^{2x} y\,dy\right)dx`, n: String.raw`Dans l'intégrale en $y$, $x$ est une constante : on le sort.` },
        ] },
      { t: String.raw`Intégrale intérieure, en $y$`,
        b: [
          { f: String.raw`\int_{x^2}^{2x} y\,dy = \left[\frac{y^2}{2}\right]_{y=x^2}^{y=2x} = \frac{(2x)^2}{2} - \frac{(x^2)^2}{2}` },
          { f: String.raw`= \frac{4x^2}{2} - \frac{x^4}{2} = 2x^2 - \frac{x^4}{2}`, n: String.raw`$(2x)^2 = 4x^2$ et $(x^2)^2 = x^4$.` },
          { p: String.raw`On multiplie par le $x$ resté devant :` },
          { f: String.raw`x\left(2x^2 - \frac{x^4}{2}\right) = 2x^3 - \frac{x^5}{2}` },
        ] },
      { t: String.raw`Intégrale extérieure, en $x$`,
        b: [
          { f: String.raw`I_2 = \int_0^2\left(2x^3 - \frac{x^5}{2}\right)dx = \left[2\cdot\frac{x^4}{4} - \frac{1}{2}\cdot\frac{x^6}{6}\right]_0^2 = \left[\frac{x^4}{2} - \frac{x^6}{12}\right]_0^2` },
          { f: String.raw`= \frac{2^4}{2} - \frac{2^6}{12} = \frac{16}{2} - \frac{64}{12} = 8 - \frac{16}{3}`, n: String.raw`$\frac{64}{12}$ se simplifie par $4$.` },
          { f: String.raw`= \frac{24}{3} - \frac{16}{3} = \frac{8}{3}` },
        ] },
      { t: String.raw`Contrôle par l'autre ordre (type 2)`,
        b: [
          { p: String.raw`Avec $0 \le y \le 4$ et $\frac{y}{2} \le x \le \sqrt{y}$ :` },
          { f: String.raw`\int_{y/2}^{\sqrt{y}} x\,dx = \left[\frac{x^2}{2}\right]_{x=y/2}^{x=\sqrt{y}} = \frac{y}{2} - \frac{y^2}{8}`, n: String.raw`$(\sqrt{y})^2 = y$ et $\left(\frac{y}{2}\right)^2 = \frac{y^2}{4}$.` },
          { f: String.raw`\int_0^4 y\left(\frac{y}{2} - \frac{y^2}{8}\right)dy = \int_0^4\left(\frac{y^2}{2} - \frac{y^3}{8}\right)dy = \left[\frac{y^3}{6} - \frac{y^4}{32}\right]_0^4 = \frac{64}{6} - \frac{256}{32} = \frac{32}{3} - 8 = \frac{8}{3}` },
          { p: String.raw`Même valeur. Elle est positive, ce qui est attendu : $xy \ge 0$ sur $D$.` },
        ] },
    ],

    '0.3': [
      { t: String.raw`Lire les trois côtés du triangle`,
        b: [
          { list: [
            String.raw`côté $OA$, de $(0,0)$ à $(0,1)$ : c'est l'axe $Oy$, d'équation $x = 0$ ;`,
            String.raw`côté $AB$, de $(0,1)$ à $(1,1)$ : droite horizontale $y = 1$ ;`,
            String.raw`côté $OB$, de $(0,0)$ à $(1,1)$ : droite $y = x$.`,
          ] },
          { p: String.raw`$T$ est donc au-dessus de la droite $y = x$, à droite de l'axe $Oy$ et sous la droite $y = 1$.` },
        ] },
      { t: String.raw`Les deux ordres possibles : un seul marche`,
        b: [
          { svg: FIG_T2, cap: String.raw`À gauche, balayage vertical : $0 \le x \le 1$ et $x \le y \le 1$. À droite, balayage horizontal : $0 \le y \le 1$ et $0 \le x \le y$.` },
          { p: String.raw`En type 1, l'intégrale intérieure serait $\int_x^1 e^{y^2}\,dy$. Or $y \mapsto e^{y^2}$ n'a pas de primitive qui s'écrive avec les fonctions usuelles : tu es bloqué dès la première ligne.` },
          { p: String.raw`En type 2, on intègre d'abord en $x$ : $e^{y^2}$ ne contient pas $x$, c'est une constante. C'est cet ordre qu'on prend.` },
          { f: String.raw`T = \{(x,y),\ 0 \le y \le 1,\ 0 \le x \le y\}` },
        ] },
      { t: String.raw`Intégrale intérieure, en $x$`,
        b: [
          { f: String.raw`\int_0^y e^{y^2}\,dx = e^{y^2}\int_0^y dx = e^{y^2}\,\big[x\big]_0^y = y\,e^{y^2}` },
          { p: String.raw`Le facteur $y$ vient de la longueur du segment horizontal, qui va de $x = 0$ à $x = y$.` },
        ] },
      { t: String.raw`Intégrale extérieure : changement de variable $u = y^2$`,
        b: [
          { p: String.raw`Il reste $\int_0^1 y\,e^{y^2}\,dy$. On pose $u = y^2$, donc $du = 2y\,dy$, soit $y\,dy = \frac{du}{2}$. Bornes : $y = 0$ donne $u = 0$, $y = 1$ donne $u = 1$.` },
          { f: String.raw`I_3 = \int_0^1 e^{y^2}\,y\,dy = \int_0^1 e^{u}\,\frac{du}{2} = \frac{1}{2}\big[e^u\big]_0^1 = \frac{e^1 - e^0}{2} = \frac{e-1}{2}` },
          { p: String.raw`Sans changement de variable : $y\,e^{y^2}$ est de la forme $\frac{1}{2}u'e^u$, de primitive $\frac{1}{2}e^{y^2}$.` },
          { warn: String.raw`$e^0 = 1$, pas $0$ : la borne du bas compte.` },
        ] },
      { t: String.raw`Contrôle par encadrement`,
        b: [
          { p: String.raw`Sur $T$, $y$ est entre $0$ et $1$, donc $e^{y^2}$ est entre $1$ et $e$. L'aire de $T$ vaut $\frac{1 \times 1}{2} = \frac{1}{2}$. Donc $\frac{1}{2} \le I_3 \le \frac{e}{2}$. Avec $e$ proche de $2{,}72$ : $\frac{e-1}{2}$ vaut environ $0{,}86$, bien entre $0{,}5$ et $1{,}36$.` },
        ] },
    ],

    // ================= Exercice 2 =================
    '1.0': [
      { t: String.raw`Reconnaître le domaine et choisir les polaires`,
        b: [
          { p: String.raw`$x^2+y^2$ est le carré de la distance à $O$. La condition $1 \le x^2+y^2 \le 4$ dit que cette distance est entre $1$ et $2$ : c'est une couronne. Avec $x \ge 0$, on n'en garde que la moitié droite. Le cours dit : disque, couronne ou secteur, passe en polaires.` },
          { f: String.raw`x = r\cos\theta \qquad y = r\sin\theta \qquad x^2+y^2 = r^2 \qquad dx\,dy = r\,dr\,d\theta` },
        ] },
      { t: String.raw`Traduire les deux conditions en bornes`,
        b: [
          { list: [
            String.raw`$1 \le x^2+y^2 \le 4$ devient $1 \le r^2 \le 4$, soit $1 \le r \le 2$ car $r \ge 0$ ;`,
            String.raw`$x \ge 0$ devient $r\cos\theta \ge 0$, soit $\cos\theta \ge 0$ car $r$ est positif. Le cosinus est positif pour $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.`,
          ] },
          { svg: FIG_CELL, cap: String.raw`La demi-couronne $D_1$. Une petite case polaire a pour côtés $dr$ et $r\,d\theta$ : son aire est $r\,dr\,d\theta$, c'est l'origine du jacobien $r$.` },
          { p: String.raw`Le nouveau domaine est le rectangle $\Delta = [1,2] \times \left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ en $(r,\theta)$. Tu peux aussi prendre $\theta$ dans $\left[0,\frac{\pi}{2}\right] \cup \left[\frac{3\pi}{2},2\pi\right]$, mais un seul intervalle est plus simple.` },
        ] },
      { t: String.raw`Réécrire la fonction et poser l'intégrale`,
        b: [
          { p: String.raw`$x^2 = (r\cos\theta)^2 = r^2\cos^2\theta$. On multiplie par le jacobien $r$ :` },
          { f: String.raw`J_1 = \iint_\Delta r^2\cos^2\theta \cdot r\,dr\,d\theta = \iint_\Delta r^3\cos^2\theta\,dr\,d\theta` },
          { p: String.raw`Les bornes sont constantes et la fonction est un produit $g(r)\,h(\theta)$ : on a le droit d'écrire un produit de deux intégrales simples.` },
          { f: String.raw`J_1 = \int_1^2 r^3\,dr \times \int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta` },
        ] },
      { t: String.raw`L'intégrale en $r$`,
        b: [
          { f: String.raw`\int_1^2 r^3\,dr = \left[\frac{r^4}{4}\right]_1^2 = \frac{2^4}{4} - \frac{1^4}{4} = \frac{16}{4} - \frac{1}{4} = \frac{15}{4}` },
          { warn: String.raw`La borne du bas est $1$, pas $0$ : le terme $\frac{1}{4}$ ne disparaît pas.` },
        ] },
      { t: String.raw`L'intégrale en $\theta$ : linéariser $\cos^2\theta$`,
        b: [
          { p: String.raw`$\cos^2\theta$ n'a pas de primitive directe. Formule à connaître : $\cos^2\theta = \frac{1+\cos 2\theta}{2}$.` },
          { f: String.raw`\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta = \int_{-\pi/2}^{\pi/2}\left(\frac{1}{2} + \frac{\cos 2\theta}{2}\right)d\theta = \left[\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right]_{-\pi/2}^{\pi/2}`, n: String.raw`Une primitive de $\cos 2\theta$ est $\frac{\sin 2\theta}{2}$.` },
          { f: String.raw`= \left(\frac{\pi}{4} + \frac{\sin\pi}{4}\right) - \left(-\frac{\pi}{4} + \frac{\sin(-\pi)}{4}\right) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}`, n: String.raw`$\sin\pi = \sin(-\pi) = 0$.` },
        ] },
      { t: String.raw`Résultat et contrôle par symétrie`,
        b: [
          { f: String.raw`J_1 = \frac{15}{4} \times \frac{\pi}{2} = \frac{15\pi}{8}` },
          { p: String.raw`Contrôle. Sur la couronne entière $K$, $x$ et $y$ jouent le même rôle : $\iint_K x^2 = \iint_K y^2$, donc chacune vaut la moitié de $\iint_K (x^2+y^2) = \int_0^{2\pi}d\theta \times \int_1^2 r^3\,dr = 2\pi \times \frac{15}{4} = \frac{15\pi}{2}$, soit $\frac{15\pi}{4}$. La moitié droite de la couronne donne encore la moitié (car $x^2$ est paire en $x$) : $\frac{15\pi}{8}$.` },
        ] },
    ],

    '1.1': [
      { t: String.raw`Faire apparaître un carré : la forme canonique`,
        b: [
          { p: String.raw`Un disque s'écrit $(x-a)^2 + (y-b)^2 \le R^2$. Ici il y a un terme $-2y$ : on complète le carré en $y$.` },
          { f: String.raw`y^2 - 2y = (y^2 - 2y + 1) - 1 = (y-1)^2 - 1` },
          { f: String.raw`x^2 + y^2 - 2y \le 0 \iff x^2 + (y-1)^2 - 1 \le 0 \iff x^2 + (y-1)^2 \le 1` },
          { p: String.raw`C'est le disque de centre $(0,1)$ et de rayon $1$. La condition $x \ge 0$ n'en garde que la moitié droite : $D_2$ est un demi-disque.` },
        ] },
      { t: String.raw`Bornes en polaires centrées en $O$`,
        b: [
          { p: String.raw`On repart de la forme de l'énoncé, $x^2+y^2 \le 2y$, et on remplace $x^2+y^2$ par $r^2$ et $y$ par $r\sin\theta$ :` },
          { f: String.raw`r^2 \le 2r\sin\theta \iff r \le 2\sin\theta`, n: String.raw`On divise par $r$, strictement positif (le point $O$ seul ne change pas l'intégrale).` },
          { p: String.raw`Comme $r \ge 0$, il faut $\sin\theta \ge 0$. Et $x \ge 0$ demande $\cos\theta \ge 0$. Sinus et cosinus positifs en même temps : $0 \le \theta \le \frac{\pi}{2}$.` },
          { svg: FIG_RAYS, cap: String.raw`Chaque rayon part de $O$ et s'arrête sur le cercle. Sa longueur $2\sin\theta$ grandit de $0$ (rayon couché sur l'axe $Ox$, tangent au cercle) à $2$ (rayon vertical, diamètre du cercle).` },
          { f: String.raw`D_2 : \quad 0 \le \theta \le \frac{\pi}{2}, \qquad 0 \le r \le 2\sin\theta` },
        ] },
      { t: String.raw`Poser l'intégrale : $r$ obligatoirement à l'intérieur`,
        b: [
          { p: String.raw`$xy = r\cos\theta \times r\sin\theta = r^2\cos\theta\sin\theta$, et le jacobien ajoute un $r$ : l'intégrande est $r^3\cos\theta\sin\theta$. La borne $2\sin\theta$ dépend de $\theta$, donc l'intégrale en $r$ est à l'intérieur.` },
          { f: String.raw`J_2 = \int_0^{\pi/2}\left(\int_0^{2\sin\theta} r^3\cos\theta\sin\theta\,dr\right)d\theta = \int_0^{\pi/2}\cos\theta\sin\theta\left(\int_0^{2\sin\theta} r^3\,dr\right)d\theta`, n: String.raw`Dans l'intégrale en $r$, $\cos\theta\sin\theta$ est une constante.` },
        ] },
      { t: String.raw`Intégrale intérieure, en $r$`,
        b: [
          { f: String.raw`\int_0^{2\sin\theta} r^3\,dr = \left[\frac{r^4}{4}\right]_0^{2\sin\theta} = \frac{(2\sin\theta)^4}{4} = \frac{16\sin^4\theta}{4} = 4\sin^4\theta` },
          { p: String.raw`On multiplie par $\cos\theta\sin\theta$ :` },
          { f: String.raw`J_2 = \int_0^{\pi/2} 4\sin^4\theta \cdot \cos\theta\sin\theta\,d\theta = 4\int_0^{\pi/2}\sin^5\theta\cos\theta\,d\theta` },
        ] },
      { t: String.raw`Intégrale extérieure : changement de variable $u = \sin\theta$`,
        b: [
          { p: String.raw`On voit une puissance de $\sin\theta$ multipliée par sa dérivée $\cos\theta$. On pose $u = \sin\theta$, $du = \cos\theta\,d\theta$. Bornes : $\theta = 0$ donne $u = 0$, $\theta = \frac{\pi}{2}$ donne $u = 1$.` },
          { f: String.raw`J_2 = 4\int_0^1 u^5\,du = 4\left[\frac{u^6}{6}\right]_0^1 = \frac{4}{6} = \frac{2}{3}` },
        ] },
      { t: String.raw`Contrôle avec des polaires centrées en $(0,1)$`,
        b: [
          { p: String.raw`On pose $x = r\cos t$, $y = 1 + r\sin t$ (jacobien $r$, le décalage ne le change pas). Le demi-disque devient $0 \le r \le 1$, $-\frac{\pi}{2} \le t \le \frac{\pi}{2}$, bornes constantes.` },
          { f: String.raw`xy \cdot r = r\cos t\,(1 + r\sin t)\,r = r^2\cos t + r^3\cos t\sin t` },
          { f: String.raw`\int_0^1 r^2\,dr \times \int_{-\pi/2}^{\pi/2}\cos t\,dt = \frac{1}{3}\times\big[\sin t\big]_{-\pi/2}^{\pi/2} = \frac{1}{3}\times 2 = \frac{2}{3}` },
          { p: String.raw`Le second terme est nul : $\cos t\sin t$ est impaire et l'intervalle en $t$ est symétrique par rapport à $0$. On retrouve $\frac{2}{3}$.` },
        ] },
    ],

    '1.2': [
      { t: String.raw`Pourquoi ce changement de variables`,
        b: [
          { p: String.raw`L'ellipse a pour demi-axes $2$ (selon $x$) et $3$ (selon $y$). En divisant $x$ par $2$ et $y$ par $3$, on la ramène au disque unité, où les polaires marchent. C'est le changement du cours pour l'ellipse pleine, avec $a = 2$ et $b = 3$. Vérification :` },
          { f: String.raw`\frac{x^2}{4} + \frac{y^2}{9} = \frac{4r^2\cos^2\theta}{4} + \frac{9r^2\sin^2\theta}{9} = r^2(\cos^2\theta + \sin^2\theta) = r^2` },
          { p: String.raw`La condition $\frac{x^2}{4}+\frac{y^2}{9} \le 1$ devient $r^2 \le 1$, soit $0 \le r \le 1$, sans condition sur $\theta$ : $D_3$ correspond au rectangle $\Delta = [0,1]\times[0,2\pi]$.` },
          { svg: FIG_ELL, cap: String.raw`Le rectangle $\Delta$ du plan $(r,\theta)$ est envoyé sur l'ellipse pleine $D_3$. Le bord $r = 1$ donne l'ellipse ; en pointillés, la courbe $r = \frac{1}{2}$.` },
        ] },
      { t: String.raw`Le jacobien : quatre dérivées partielles puis un déterminant`,
        b: [
          { p: String.raw`Rappel : $\frac{\partial(x,y)}{\partial(r,\theta)} = \frac{\partial x}{\partial r}\frac{\partial y}{\partial\theta} - \frac{\partial x}{\partial\theta}\frac{\partial y}{\partial r}$. On dérive $x = 2r\cos\theta$ et $y = 3r\sin\theta$ :` },
          { f: String.raw`\frac{\partial x}{\partial r} = 2\cos\theta \qquad \frac{\partial x}{\partial\theta} = -2r\sin\theta \qquad \frac{\partial y}{\partial r} = 3\sin\theta \qquad \frac{\partial y}{\partial\theta} = 3r\cos\theta` },
          { f: String.raw`\begin{vmatrix} 2\cos\theta & -2r\sin\theta \\ 3\sin\theta & 3r\cos\theta \end{vmatrix} = (2\cos\theta)(3r\cos\theta) - (-2r\sin\theta)(3\sin\theta)` },
          { f: String.raw`= 6r\cos^2\theta + 6r\sin^2\theta = 6r(\cos^2\theta + \sin^2\theta) = 6r` },
          { p: String.raw`Dans la formule, c'est la valeur absolue du jacobien qui compte. Ici $r \ge 0$, donc $|6r| = 6r$ : $dx\,dy = 6r\,dr\,d\theta$.` },
        ] },
      { t: String.raw`Réécrire la fonction et poser l'intégrale`,
        b: [
          { p: String.raw`$y^2 = (3r\sin\theta)^2 = 9r^2\sin^2\theta$. On multiplie par le jacobien :` },
          { f: String.raw`J_3 = \iint_\Delta 9r^2\sin^2\theta \cdot 6r\,dr\,d\theta = 54\iint_\Delta r^3\sin^2\theta\,dr\,d\theta` },
          { p: String.raw`Bornes constantes et fonction séparable : produit de deux intégrales simples.` },
          { f: String.raw`J_3 = 54\int_0^1 r^3\,dr \times \int_0^{2\pi}\sin^2\theta\,d\theta` },
        ] },
      { t: String.raw`Les deux intégrales simples`,
        b: [
          { f: String.raw`\int_0^1 r^3\,dr = \left[\frac{r^4}{4}\right]_0^1 = \frac{1}{4}` },
          { p: String.raw`Pour $\sin^2\theta$, on linéarise : $\sin^2\theta = \frac{1-\cos 2\theta}{2}$.` },
          { f: String.raw`\int_0^{2\pi}\sin^2\theta\,d\theta = \left[\frac{\theta}{2} - \frac{\sin 2\theta}{4}\right]_0^{2\pi} = \left(\pi - \frac{\sin 4\pi}{4}\right) - (0 - 0) = \pi`, n: String.raw`Résultat à connaître : sur un tour complet, $\cos^2$ et $\sin^2$ donnent $\pi$.` },
        ] },
      { t: String.raw`Résultat et contrôle`,
        b: [
          { f: String.raw`J_3 = 54 \times \frac{1}{4} \times \pi = \frac{54\pi}{4} = \frac{27\pi}{2}` },
          { p: String.raw`Contrôle du jacobien avec la fonction $1$ : $\iint_\Delta 6r\,dr\,d\theta = \int_0^1 6r\,dr \times 2\pi = 3 \times 2\pi = 6\pi$. C'est bien l'aire de l'ellipse, $\pi ab = \pi \times 2 \times 3$.` },
          { warn: String.raw`Avec le jacobien $r$ des polaires ordinaires, tu trouverais $\frac{9\pi}{4}$, six fois trop petit.` },
        ] },
    ],

    // ================= Exercice 3 =================
    '2.0': [
      { t: String.raw`Repérer le solide : où le plan coupe les axes`,
        b: [
          { p: String.raw`Sur l'axe $Ox$, $y = z = 0$ : l'équation $2x + y + z = 2$ donne $2x = 2$, soit $x = 1$. Sur l'axe $Oy$, $x = z = 0$ : $y = 2$. Sur l'axe $Oz$, $x = y = 0$ : $z = 2$. Le plan passe par $(1,0,0)$, $(0,2,0)$ et $(0,0,2)$, et $E$ est le coin compris entre ce plan et les trois plans de coordonnées.` },
          { p: String.raw`Méthode du cours pour les bornes : une variable entre deux constantes, puis les suivantes entre des fonctions des précédentes. L'énoncé impose l'ordre $x$, puis $y$, puis $z$.` },
        ] },
      { t: String.raw`Bornes de $x$ : l'ombre du solide sur l'axe $Ox$`,
        b: [
          { p: String.raw`On a $x \ge 0$. Pour le maximum : comme $y \ge 0$ et $z \ge 0$, l'inégalité $2x + y + z \le 2$ donne $2x \le 2 - y - z \le 2$, donc $x \le 1$. Et $x = 1$ est atteint (au sommet $(1,0,0)$).` },
          { f: String.raw`0 \le x \le 1` },
        ] },
      { t: String.raw`À $x$ fixé : bornes de $y$, puis de $z$`,
        b: [
          { svg: FIG_COL, cap: String.raw`À $x$ fixé, la tranche de $E$ est un triangle. Dans cette tranche, on fixe $y$ et on monte en $z$ du plan $z = 0$ jusqu'au plan incliné.` },
          { p: String.raw`Bornes de $y$ : on a $y \ge 0$. Comme $z \ge 0$, l'inégalité donne $y \le 2 - 2x - z \le 2 - 2x$. C'est la projection sur le plan $xOy$ (on fait $z = 0$).` },
          { p: String.raw`Bornes de $z$, à $x$ et $y$ fixés : on a $z \ge 0$, et on isole $z$ dans $2x + y + z \le 2$ : $z \le 2 - 2x - y$.` },
          { f: String.raw`E = \{(x,y,z),\ 0 \le x \le 1,\ 0 \le y \le 2-2x,\ 0 \le z \le 2-2x-y\}` },
        ] },
      { t: String.raw`Contrôle sur les sommets`,
        b: [
          { list: [
            String.raw`en $x = 0$, $y = 0$ : $z$ va de $0$ à $2$, on atteint le sommet $(0,0,2)$ ;`,
            String.raw`en $x = 0$ : $y$ va de $0$ à $2$, on atteint le sommet $(0,2,0)$ ;`,
            String.raw`en $x = 1$ : $y$ va de $0$ à $0$, la tranche se réduit à un point, le sommet $(1,0,0)$.`,
          ] },
          { p: String.raw`Les bornes hautes $2-2x$ et $2-2x-y$ restent positives sur tout le domaine : aucune borne n'est « à l'envers ».` },
        ] },
    ],

    '2.1': [
      { t: String.raw`Poser l'intégrale triple`,
        b: [
          { p: String.raw`La densité vaut $1$ : $M = \iiint_E dV$, c'est le volume. On reprend les bornes de la question précédente, la variable aux bornes constantes à l'extérieur.` },
          { f: String.raw`M = \int_0^1\left(\int_0^{2-2x}\left(\int_0^{2-2x-y} dz\right)dy\right)dx` },
          { p: String.raw`On calcule de l'intérieur vers l'extérieur : $z$, puis $y$, puis $x$.` },
        ] },
      { t: String.raw`Intégrale en $z$`,
        b: [
          { f: String.raw`\int_0^{2-2x-y} dz = \big[z\big]_0^{2-2x-y} = 2-2x-y` },
          { p: String.raw`C'est la hauteur de la colonne au-dessus du point $(x,y)$ de la base.` },
        ] },
      { t: String.raw`Intégrale en $y$`,
        b: [
          { p: String.raw`Dans cette intégrale, $x$ est fixé. Pour alléger, note $a = 2-2x$ (une constante) : il faut calculer $\int_0^a (a-y)\,dy$.` },
          { f: String.raw`\int_0^a (a-y)\,dy = \left[ay - \frac{y^2}{2}\right]_0^a = a^2 - \frac{a^2}{2} = \frac{a^2}{2}` },
          { f: String.raw`\frac{a^2}{2} = \frac{(2-2x)^2}{2} = \frac{4(1-x)^2}{2} = 2(1-x)^2`, n: String.raw`$2-2x = 2(1-x)$, donc son carré vaut $4(1-x)^2$.` },
          { p: String.raw`La correction arrive au même résultat en gardant $(2-2x-y)$ en bloc, avec la primitive $-\frac{(2-2x-y)^2}{2}$ : le signe moins vient de la dérivée de $-y$.` },
        ] },
      { t: String.raw`Intégrale en $x$`,
        b: [
          { p: String.raw`On pose $u = 1-x$, donc $du = -dx$. Bornes : $x = 0$ donne $u = 1$, $x = 1$ donne $u = 0$.` },
          { f: String.raw`M = \int_0^1 2(1-x)^2\,dx = \int_1^0 2u^2\,(-du) = \int_0^1 2u^2\,du = \left[\frac{2u^3}{3}\right]_0^1 = \frac{2}{3}`, n: String.raw`Le signe moins sert à remettre les bornes dans l'ordre.` },
        ] },
      { t: String.raw`Contrôle par la géométrie`,
        b: [
          { p: String.raw`Volume d'un tétraèdre : $\frac{1}{3} \times$ aire de la base $\times$ hauteur. La base est le triangle rectangle du plan $xOy$ de côtés $1$ et $2$ : aire $\frac{1 \times 2}{2} = 1$. La hauteur est la cote du sommet $(0,0,2)$, soit $2$. Volume : $\frac{1}{3} \times 1 \times 2 = \frac{2}{3}$.` },
        ] },
    ],

    '2.2': [
      { t: String.raw`Poser l'intégrale et intégrer en $z$`,
        b: [
          { p: String.raw`Mêmes bornes que pour $M$, seule la fonction change : on intègre $z$ au lieu de $1$.` },
          { f: String.raw`\int_0^{2-2x-y} z\,dz = \left[\frac{z^2}{2}\right]_0^{2-2x-y} = \frac{(2-2x-y)^2}{2}` },
          { f: String.raw`\iiint_E z\,dV = \int_0^1\left(\int_0^{2-2x}\frac{(2-2x-y)^2}{2}\,dy\right)dx` },
        ] },
      { t: String.raw`Intégrale en $y$ : primitive d'une puissance en bloc`,
        b: [
          { p: String.raw`Avec $a = 2-2x$ constant, il faut une primitive en $y$ de $(a-y)^2$. On essaie $-\frac{(a-y)^3}{3}$ et on vérifie en dérivant : $-\frac{3(a-y)^2 \times (-1)}{3} = (a-y)^2$. C'est bon.` },
          { f: String.raw`\int_0^a \frac{(a-y)^2}{2}\,dy = \left[-\frac{(a-y)^3}{6}\right]_{y=0}^{y=a} = -\frac{0^3}{6} + \frac{a^3}{6} = \frac{a^3}{6}` },
          { f: String.raw`\frac{a^3}{6} = \frac{(2-2x)^3}{6} = \frac{8(1-x)^3}{6} = \frac{4(1-x)^3}{3}`, n: String.raw`$(2(1-x))^3 = 8(1-x)^3$.` },
          { warn: String.raw`Si tu oublies le signe moins de la primitive, tu trouves un résultat négatif. Or $z \ge 0$ sur $E$ : l'intégrale doit être positive.` },
        ] },
      { t: String.raw`Intégrale en $x$`,
        b: [
          { p: String.raw`Même idée : une primitive de $(1-x)^3$ est $-\frac{(1-x)^4}{4}$. On multiplie par $\frac{4}{3}$ : le $4$ se simplifie.` },
          { f: String.raw`\iiint_E z\,dV = \int_0^1 \frac{4(1-x)^3}{3}\,dx = \left[-\frac{4}{3}\cdot\frac{(1-x)^4}{4}\right]_0^1 = \left[-\frac{(1-x)^4}{3}\right]_0^1 = 0 + \frac{1}{3} = \frac{1}{3}` },
        ] },
      { t: String.raw`La cote du centre de masse`,
        b: [
          { f: String.raw`\bar z = \frac{1}{M}\iiint_E z\,dV = \frac{1/3}{2/3} = \frac{1}{3}\times\frac{3}{2} = \frac{1}{2}`, n: String.raw`Diviser par $\frac{2}{3}$, c'est multiplier par $\frac{3}{2}$.` },
          { p: String.raw`C'est le quart de la hauteur ($2$) : le tétraèdre est large en bas et pointu en haut, son centre de masse est près de la base. Et $\bar z$ est bien entre $0$ et $2$.` },
        ] },
      { t: String.raw`Contrôle par tranches horizontales`,
        b: [
          { svg: FIG_SLICEZ, cap: String.raw`À la cote $z$, la tranche de $E$ est le triangle $x \ge 0$, $y \ge 0$, $2x + y \le 2 - z$.` },
          { p: String.raw`Ce triangle a pour sommets $(0,0)$, $\left(1-\frac{z}{2},0\right)$ et $(0,2-z)$. Son aire est $\frac{1}{2}\left(1-\frac{z}{2}\right)(2-z) = \frac{(2-z)^2}{4}$. On intègre $z$ fois cette aire, pour $z$ de $0$ à $2$ :` },
          { f: String.raw`\int_0^2 z\,\frac{(2-z)^2}{4}\,dz = \frac{1}{4}\int_0^2 (4z - 4z^2 + z^3)\,dz = \frac{1}{4}\left[2z^2 - \frac{4z^3}{3} + \frac{z^4}{4}\right]_0^2`, n: String.raw`$z(2-z)^2 = z(4 - 4z + z^2) = 4z - 4z^2 + z^3$.` },
          { f: String.raw`= \frac{1}{4}\left(8 - \frac{32}{3} + 4\right) = \frac{1}{4}\times\frac{4}{3} = \frac{1}{3}`, n: String.raw`$12 - \frac{32}{3} = \frac{36}{3} - \frac{32}{3} = \frac{4}{3}$. On retrouve la valeur calculée.` },
        ] },
    ],

    // ================= Exercice 4 =================
    '3.0': [
      { t: String.raw`Pourquoi les cylindriques`,
        b: [
          { p: String.raw`Dans la définition de $E$, $x$ et $y$ n'apparaissent que par $x^2+y^2$ : le solide est de révolution autour de l'axe $Oz$. Le cours dit : axe de révolution, coordonnées cylindriques.` },
          { f: String.raw`x = r\cos\theta \qquad y = r\sin\theta \qquad z = z \qquad x^2+y^2 = r^2 \qquad dx\,dy\,dz = r\,dr\,d\theta\,dz` },
        ] },
      { t: String.raw`Traduire le domaine : la borne de $r$ est cachée`,
        b: [
          { p: String.raw`La condition $x^2+y^2 \le z \le 8-x^2-y^2$ devient $r^2 \le z \le 8 - r^2$. Elle donne directement les bornes de $z$. Mais pour qu'un tel $z$ existe, il faut que la borne du bas soit inférieure à celle du haut :` },
          { f: String.raw`r^2 \le 8 - r^2 \iff 2r^2 \le 8 \iff r^2 \le 4 \iff r \le 2`, n: String.raw`Car $r \ge 0$.` },
          { p: String.raw`En $r = 2$, les deux bornes valent $2^2 = 4$ et $8 - 4 = 4$ : les deux paraboloïdes se rejoignent sur le cercle de rayon $2$ à la cote $z = 4$. Aucune condition ne porte sur $\theta$ : tour complet.` },
          { svg: FIG_TOP, cap: String.raw`Vu de dessus, $E$ se projette sur le disque de rayon $2$. Au-dessus de chaque petite case d'aire $r\,dr\,d\theta$, le solide est une colonne de hauteur $8 - 2r^2$.` },
          { f: String.raw`E : \quad 0 \le \theta \le 2\pi, \qquad 0 \le r \le 2, \qquad r^2 \le z \le 8 - r^2` },
        ] },
      { t: String.raw`Poser le volume et intégrer en $z$`,
        b: [
          { p: String.raw`$\text{Vol}(E) = \iiint_E dV$ avec $dV = r\,dr\,d\theta\,dz$. Les bornes de $z$ dépendent de $r$ : l'intégrale en $z$ est à l'intérieur de celle en $r$. Rien ne dépend de $\theta$ : son intégrale se sépare et vaut $2\pi$.` },
          { f: String.raw`\text{Vol}(E) = \int_0^{2\pi}d\theta \times \int_0^2\left(\int_{r^2}^{8-r^2} dz\right) r\,dr` },
          { f: String.raw`\int_{r^2}^{8-r^2} dz = (8 - r^2) - r^2 = 8 - 2r^2` },
          { f: String.raw`(8 - 2r^2)\,r = 8r - 2r^3`, n: String.raw`On multiplie par le jacobien $r$.` },
        ] },
      { t: String.raw`Intégrale en $r$ et résultat`,
        b: [
          { f: String.raw`\int_0^2 (8r - 2r^3)\,dr = \left[8\cdot\frac{r^2}{2} - 2\cdot\frac{r^4}{4}\right]_0^2 = \left[4r^2 - \frac{r^4}{2}\right]_0^2 = 16 - 8 = 8`, n: String.raw`$4 \times 2^2 = 16$ et $\frac{2^4}{2} = 8$.` },
          { f: String.raw`\text{Vol}(E) = 2\pi \times 8 = 16\pi` },
        ] },
      { t: String.raw`Contrôle : comparer à un cylindre`,
        b: [
          { p: String.raw`$E$ tient dans le cylindre de rayon $2$ compris entre $z = 0$ et $z = 8$, de volume $\pi \times 2^2 \times 8 = 32\pi$. On trouve $16\pi$, la moitié : c'est plausible, car le solide est épais sur l'axe (hauteur $8$) et s'amincit jusqu'à une hauteur nulle au bord $r = 2$.` },
        ] },
    ],

    '3.1': [
      { t: String.raw`Poser $I_z$ : même domaine, nouvel intégrande`,
        b: [
          { p: String.raw`$I_z = \iiint_E (x^2+y^2)\,dV$ (densité $1$). En cylindriques, $x^2+y^2 = r^2$, et $dV = r\,dr\,d\theta\,dz$ : l'intégrande est $r^2 \times r = r^3$. Les bornes sont celles de la question précédente.` },
          { f: String.raw`I_z = \int_0^{2\pi}d\theta \times \int_0^2\left(\int_{r^2}^{8-r^2} dz\right) r^3\,dr` },
        ] },
      { t: String.raw`Intégrale en $z$, puis développement`,
        b: [
          { p: String.raw`$r^3$ ne dépend pas de $z$ : l'intégrale en $z$ redonne la hauteur $8 - 2r^2$, déjà calculée.` },
          { f: String.raw`r^3\,(8 - 2r^2) = 8r^3 - 2r^5` },
        ] },
      { t: String.raw`Intégrale en $r$`,
        b: [
          { f: String.raw`\int_0^2 (8r^3 - 2r^5)\,dr = \left[8\cdot\frac{r^4}{4} - 2\cdot\frac{r^6}{6}\right]_0^2 = \left[2r^4 - \frac{r^6}{3}\right]_0^2` },
          { f: String.raw`= 2\times 16 - \frac{64}{3} = 32 - \frac{64}{3} = \frac{96}{3} - \frac{64}{3} = \frac{32}{3}`, n: String.raw`$2^4 = 16$ et $2^6 = 64$.` },
          { f: String.raw`I_z = 2\pi \times \frac{32}{3} = \frac{64\pi}{3}` },
        ] },
      { t: String.raw`Exprimer $I_z$ en fonction de $M$`,
        b: [
          { p: String.raw`La densité vaut $1$, donc la masse est égale au volume : $M = 16\pi$. On forme le rapport pour faire disparaître $\pi$ :` },
          { f: String.raw`\frac{I_z}{M} = \frac{64\pi}{3}\times\frac{1}{16\pi} = \frac{64}{3\times 16} = \frac{4}{3} \qquad\text{donc}\qquad I_z = \frac{4}{3}\,M`, n: String.raw`$64 = 4 \times 16$.` },
        ] },
      { t: String.raw`Contrôle`,
        b: [
          { p: String.raw`$\frac{I_z}{M}$ est la valeur moyenne de $r^2$ sur le solide. Or $r^2$ varie entre $0$ et $4$ dans $E$ : la moyenne $\frac{4}{3}$ est bien dans cet intervalle. Elle est plus proche de $0$ que de $4$, ce qui est logique : la matière est concentrée près de l'axe, là où le solide est le plus haut.` },
        ] },
    ],

    // ================= Exercice 5 =================
    '4.0': [
      { t: String.raw`L'outil : les sphériques du cours`,
        b: [
          { p: String.raw`Le domaine est une (demi-)boule centrée en $O$ : le cours dit sphériques. Attention à la convention de ce cours : $\varphi$ est l'angle entre $Oz$ et $OM$ (de $0$ à $\pi$), $\theta$ tourne autour de $Oz$ (de $0$ à $2\pi$).` },
          { f: String.raw`x^2+y^2+z^2 = r^2 \qquad z = r\cos\varphi \qquad dV = r^2\sin\varphi\,dr\,d\theta\,d\varphi` },
        ] },
      { t: String.raw`Traduire les deux conditions, une par une`,
        b: [
          { list: [
            String.raw`$x^2+y^2+z^2 \le R^2$ devient $r^2 \le R^2$, soit $0 \le r \le R$ ;`,
            String.raw`$z \ge 0$ devient $r\cos\varphi \ge 0$, soit $\cos\varphi \ge 0$. Pour $\varphi$ dans $[0,\pi]$, cela donne $0 \le \varphi \le \frac{\pi}{2}$ ;`,
            String.raw`rien ne limite $\theta$ : $0 \le \theta \le 2\pi$.`,
          ] },
          { svg: FIG_PHI, cap: String.raw`En coupe : $\varphi$ part de $0$ sur l'axe $Oz$ et s'arrête à $\frac{\pi}{2}$ sur le plan $z = 0$. La demi-boule s'obtient en faisant tourner ce quart de disque d'un tour complet.` },
        ] },
      { t: String.raw`Réécrire la densité et poser l'intégrale`,
        b: [
          { p: String.raw`$\delta = k\,z = k\,r\cos\varphi$. On multiplie par le jacobien $r^2\sin\varphi$ :` },
          { f: String.raw`\delta\,dV = k\,r\cos\varphi \cdot r^2\sin\varphi\,dr\,d\theta\,d\varphi = k\,r^3\cos\varphi\sin\varphi\,dr\,d\theta\,d\varphi` },
          { p: String.raw`Les trois bornes sont constantes et la fonction est un produit (une fonction de $r$, fois $1$ pour $\theta$, fois une fonction de $\varphi$) : on écrit un produit de trois intégrales simples.` },
          { f: String.raw`M = k\int_0^R r^3\,dr \times \int_0^{2\pi}d\theta \times \int_0^{\pi/2}\cos\varphi\sin\varphi\,d\varphi` },
        ] },
      { t: String.raw`Les trois intégrales simples`,
        b: [
          { f: String.raw`\int_0^R r^3\,dr = \left[\frac{r^4}{4}\right]_0^R = \frac{R^4}{4} \qquad\qquad \int_0^{2\pi}d\theta = 2\pi` },
          { p: String.raw`Pour la troisième, on voit $\sin\varphi$ fois sa dérivée $\cos\varphi$. On pose $u = \sin\varphi$, $du = \cos\varphi\,d\varphi$ ; $\varphi = 0$ donne $u = 0$, $\varphi = \frac{\pi}{2}$ donne $u = 1$.` },
          { f: String.raw`\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi = \int_0^1 u\,du = \left[\frac{u^2}{2}\right]_0^1 = \frac{1}{2}` },
        ] },
      { t: String.raw`Résultat et contrôle`,
        b: [
          { f: String.raw`M = k \times \frac{R^4}{4} \times 2\pi \times \frac{1}{2} = \frac{2\pi k R^4}{8} = \frac{\pi k R^4}{4}` },
          { p: String.raw`Contrôle d'homogénéité : $\delta = k\,z$ est une masse par unité de volume, donc $k$ est une masse divisée par une longueur à la puissance $4$. Le produit $k R^4$ est bien une masse. Et $M$ est positive, comme il se doit.` },
        ] },
    ],

    '4.1': [
      { t: String.raw`Le volume de la demi-boule`,
        b: [
          { p: String.raw`La formule de la valeur moyenne du cours demande $\text{Vol}(E)$. Pas besoin d'intégrale : le volume de la boule est à connaître, et $E$ en est la moitié.` },
          { f: String.raw`\text{Vol}(E) = \frac{1}{2}\times\frac{4}{3}\pi R^3 = \frac{2}{3}\pi R^3` },
        ] },
      { t: String.raw`La densité moyenne`,
        b: [
          { p: String.raw`L'intégrale $\iiint_E \delta\,dV$ est exactement la masse $M$ de la question précédente. On divise par le volume, c'est-à-dire qu'on multiplie par son inverse :` },
          { f: String.raw`\delta_{moy} = \frac{M}{\text{Vol}(E)} = \frac{\pi k R^4}{4}\times\frac{3}{2\pi R^3} = \frac{3\pi k R^4}{8\pi R^3} = \frac{3kR}{8}`, n: String.raw`$\pi$ se simplifie, et $\frac{R^4}{R^3} = R$.` },
        ] },
      { t: String.raw`La cote où la densité vaut sa moyenne`,
        b: [
          { p: String.raw`On résout $\delta(x,y,z) = \delta_{moy}$ :` },
          { f: String.raw`k\,z = \frac{3kR}{8} \iff z = \frac{3R}{8}`, n: String.raw`On divise par $k$, strictement positif.` },
          { svg: FIG_MOY, cap: String.raw`La densité $k\,z$ croît de $0$ (sur la base) à $kR$ (au sommet). Elle vaut sa moyenne sur le disque horizontal de cote $\frac{3R}{8}$.` },
          { p: String.raw`Contrôle : $\frac{3R}{8}$ est bien entre $0$ et $R$. C'est moins que la mi-hauteur $\frac{R}{2}$ : normal, la demi-boule est plus large en bas, donc les petites valeurs de $z$ pèsent plus dans la moyenne.` },
        ] },
    ],

    '4.2': [
      { t: String.raw`Traduire le cône en sphériques`,
        b: [
          { p: String.raw`On remplace chaque morceau de $x^2+y^2 \le 3z^2$ :` },
          { f: String.raw`x^2+y^2 = r^2\sin^2\varphi\,(\cos^2\theta + \sin^2\theta) = r^2\sin^2\varphi \qquad z^2 = r^2\cos^2\varphi` },
          { f: String.raw`r^2\sin^2\varphi \le 3r^2\cos^2\varphi \iff \sin^2\varphi \le 3\cos^2\varphi`, n: String.raw`On simplifie par $r^2$ : la condition ne porte plus sur $r$.` },
          { p: String.raw`Dans $E$, $\varphi$ est entre $0$ et $\frac{\pi}{2}$. En $\varphi = \frac{\pi}{2}$ l'inégalité s'écrit $1 \le 0$ : faux. Pour les autres valeurs, $\cos\varphi$ est strictement positif et on peut diviser par $\cos^2\varphi$ :` },
          { f: String.raw`\tan^2\varphi \le 3 \iff \tan\varphi \le \sqrt{3} \iff \varphi \le \frac{\pi}{3}`, n: String.raw`$\tan\varphi \ge 0$ ici, la tangente est croissante sur $\left[0,\frac{\pi}{2}\right[$ et $\tan\frac{\pi}{3} = \sqrt{3}$.` },
        ] },
      { t: String.raw`Voir le cône sur la coupe`,
        b: [
          { svg: FIG_CONE, cap: String.raw`Un point $M$ est à la distance $r\sin\varphi$ de l'axe $Oz$ et à la cote $r\cos\varphi$. Le rapport des deux est $\tan\varphi$ : sur le bord du cône il vaut $\sqrt{3}$, donc $\varphi = \frac{\pi}{3}$.` },
          { p: String.raw`$G$ est la partie de la demi-boule entre l'axe $Oz$ et ce cône. Le cône ne touche ni à $r$ ni à $\theta$ :` },
          { f: String.raw`G : \quad 0 \le r \le R, \qquad 0 \le \theta \le 2\pi, \qquad 0 \le \varphi \le \frac{\pi}{3}` },
        ] },
      { t: String.raw`Poser le volume et calculer les trois intégrales`,
        b: [
          { p: String.raw`$\text{Vol}(G) = \iiint_G dV$ avec $dV = r^2\sin\varphi\,dr\,d\theta\,d\varphi$. Bornes constantes, fonction séparable : produit de trois intégrales.` },
          { f: String.raw`\text{Vol}(G) = \int_0^R r^2\,dr \times \int_0^{2\pi}d\theta \times \int_0^{\pi/3}\sin\varphi\,d\varphi` },
          { f: String.raw`\int_0^R r^2\,dr = \frac{R^3}{3} \qquad\qquad \int_0^{2\pi}d\theta = 2\pi` },
          { f: String.raw`\int_0^{\pi/3}\sin\varphi\,d\varphi = \big[-\cos\varphi\big]_0^{\pi/3} = -\cos\frac{\pi}{3} + \cos 0 = -\frac{1}{2} + 1 = \frac{1}{2}` },
        ] },
      { t: String.raw`Résultat et contrôle`,
        b: [
          { f: String.raw`\text{Vol}(G) = \frac{R^3}{3}\times 2\pi\times\frac{1}{2} = \frac{\pi R^3}{3}` },
          { p: String.raw`Contrôle : $G$ est une partie de $E$, son volume doit être inférieur à $\text{Vol}(E) = \frac{2}{3}\pi R^3$. C'est le cas : on trouve exactement la moitié. Autre contrôle : avec $\varphi$ jusqu'à $\frac{\pi}{2}$, la dernière intégrale vaudrait $1$ et on retrouverait $\frac{2}{3}\pi R^3$, le volume de la demi-boule.` },
          { warn: String.raw`$\cos\frac{\pi}{3} = \frac{1}{2}$ et non $\frac{\sqrt{3}}{2}$. Et le crochet donne $-\cos\frac{\pi}{3} + \cos 0$ : le terme $\cos 0 = 1$ ne disparaît pas.` },
        ] },
    ],
  },
};

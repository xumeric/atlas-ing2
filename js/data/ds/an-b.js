// DS blancs d'Analyse 3 : chapitre 4 (intégrales multiples) et chapitre 5 (intégrales curvilignes).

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

// ---------- figures du chapitre 4 ----------
// Domaine entre la parabole y = x² et la droite y = 2x : balayage vertical, puis horizontal.
const FIG_D = (() => {
  const par = (t) => [t, t * t], dr = (t) => [t, 2 * t];
  const panel = (ox, type) => {
    const F = frame(ox, 235, 90, 45);
    const common = F.fill(range(24, (u) => par(2 * u))) + F.axes(-0.25, 2.55, -0.3, 4.8)
      + F.seg(2, 0, 2, 4, C, DASH) + F.seg(0, 4, 2, 4, C, DASH)
      + F.curve(par, 0, 2.15, ACC) + F.curve(dr, 0, 2.3, ACC)
      + F.tickx(2, '2') + F.ticky(4, '4') + F.dot(2, 4) + F.txt(2, 4, it('A'), 9, 2) + F.txt(0, 0, it('O'), -8, 16, 'end');
    if (type === 1) {
      return common + F.seg(1.2, 0, 1.2, 1.44, SUN, DASH) + F.arr(1.2, 1.44, 1.2, 2.4, SUN) + F.txt(1.2, 0, it('x'), 0, 17, 'middle', SUN)
        + F.txt(1.75, 2.6, it('y') + ' = ' + it('x') + '²', 8, 0) + F.txt(0.95, 2.5, it('y') + ' = 2' + it('x'), -8, 0, 'end')
        + text(ox + 100, 266, 'Type 1 : balayage vertical', 'middle');
    }
    return common + F.seg(0, 1.6, 0.8, 1.6, SUN, DASH) + F.arr(0.8, 1.6, Math.sqrt(1.6), 1.6, SUN) + F.txt(0, 1.6, it('y'), -8, 4, 'end', SUN)
      + F.txt(1.75, 2.6, it('x') + ' = √' + it('y'), 8, 0) + F.txt(0.95, 2.5, it('x') + ' = ' + it('y') + '/2', -8, 0, 'end')
      + text(ox + 100, 266, 'Type 2 : balayage horizontal', 'middle');
  };
  return svg(630, 274, panel(50, 1) + panel(365, 2));
})();

// Triangle O(0,0), A(0,1), B(1,1) balayé horizontalement.
const FIG_T = (() => {
  const F = frame(120, 215, 150);
  return svg(430, 245,
    F.fill([[0, 0], [0, 1], [1, 1]]) + F.axes(-0.25, 1.45, -0.12, 1.25)
    + F.seg(1, 0, 1, 1, C, DASH)
    + F.seg(0, 0, 0, 1, ACC) + F.seg(0, 1, 1, 1, ACC) + F.seg(0, 0, 1, 1, ACC)
    + F.tickx(1, '1') + F.ticky(1, '1')
    + F.dot(1, 1) + F.txt(1, 1, it('B'), 9, -4) + F.txt(0, 1, it('A'), 8, -8) + F.txt(0, 0, it('O'), -8, 16, 'end')
    + F.arr(0, 0.62, 0.62, 0.62, SUN) + F.txt(0, 0.62, it('y'), -8, 4, 'end', SUN)
    + F.txt(0.62, 0.62, it('x') + ' va de 0 à ' + it('y'), 12, 4, 'start', SUN)
    + F.txt(0.3, 0.3, it('y') + ' = ' + it('x'), 12, 8)
    + F.txt(0.5, 1, it('y') + ' = 1', 0, -8, 'middle'));
})();

// Demi-couronne D1 en polaires.
const FIG_D1 = (() => {
  const F = frame(110, 142, 52), a = 35 * DEG;
  const reg = [...range(32, (u) => circle(2)(-PI / 2 + PI * u)), ...range(32, (u) => circle(1)(PI / 2 - PI * u))];
  return svg(440, 282,
    F.fill(reg) + F.axes(-0.6, 2.8, -2.4, 2.4)
    + F.curve(circle(2), -PI / 2, PI / 2, ACC) + F.curve(circle(1), -PI / 2, PI / 2, ACC)
    + F.seg(0, 1, 0, 2, ACC) + F.seg(0, -2, 0, -1, ACC)
    + F.seg(0, 0, Math.cos(a), Math.sin(a), SUN, DASH) + F.arr(Math.cos(a), Math.sin(a), 2 * Math.cos(a), 2 * Math.sin(a), SUN)
    + F.curve(circle(0.5), 0, a) + F.txt(0.6, 0.12, 'θ')
    + F.tickx(1, '1') + F.tickx(2, '2')
    + text(290, 66, '1 ≤ ' + it('r') + ' ≤ 2', 'start', SUN) + text(290, 88, '−π/2 ≤ θ ≤ π/2', 'start', SUN));
})();

// Demi-disque décentré D2 : r va de 0 à 2 sin θ.
const FIG_D2 = (() => {
  const F = frame(150, 235, 95), a = 50 * DEG, R = 2 * Math.sin(a), cir = circle(1, 0, 1);
  return svg(440, 262,
    F.fill(range(40, (u) => cir(-PI / 2 + PI * u))) + F.axes(-1.3, 1.7, -0.2, 2.3)
    + F.curve(cir, PI / 2, 3 * PI / 2, C, DASH) + F.curve(cir, -PI / 2, PI / 2, ACC) + F.seg(0, 0, 0, 2, ACC)
    + F.arr(0, 0, R * Math.cos(a), R * Math.sin(a), SUN)
    + F.curve(circle(0.3), 0, a) + F.txt(0.34, 0.1, 'θ')
    + F.dot(0, 1) + F.ticky(1, '1') + F.ticky(2, '2')
    + F.txt(R * Math.cos(a), R * Math.sin(a), it('r') + ' = 2 sin θ', 10, 0, 'start', SUN)
    + F.txt(0, 0, it('O'), -8, 16, 'end'));
})();

// Tétraèdre 2x + y + z = 2 en perspective.
const FIG_TETRA = (() => {
  const O = [150, 195], P = [92, 240], Q = [300, 195], T = [150, 45];
  const pl = (pts) => pts.map((p) => p.join(',')).join(' ');
  return svg(440, 280,
    `<polygon points="${pl([P, Q, T])}" fill="${ACC}" fill-opacity="0.16" stroke="none"/>`
    + line(...O, ...P, C, DASH) + line(...O, ...Q, C, DASH) + line(...O, ...T, C, DASH)
    + arrow(...P, 58, 266.4) + arrow(...Q, 362, 195) + arrow(...T, 150, 14)
    + line(...P, ...Q, ACC) + line(...Q, ...T, ACC) + line(...T, ...P, ACC)
    + dot(...P, ACC) + dot(...Q, ACC) + dot(...T, ACC)
    + text(50, 262, it('x'), 'end') + text(368, 199, it('y')) + text(160, 20, it('z'))
    + text(82, 234, '1', 'end') + text(300, 214, '2', 'middle') + text(140, 49, '2', 'end') + text(157, 189, it('O'))
    + text(246, 108, '2' + it('x') + ' + ' + it('y') + ' + ' + it('z') + ' = 2', 'start', ACC));
})();

// Base du tétraèdre dans le plan xOy.
const FIG_BASE = (() => {
  const F = frame(120, 228, 92);
  return svg(480, 258,
    F.fill([[0, 0], [1, 0], [0, 2]]) + F.axes(-0.3, 1.7, -0.2, 2.3)
    + F.seg(0, 0, 1, 0, ACC) + F.seg(1, 0, 0, 2, ACC) + F.seg(0, 0, 0, 2, ACC)
    + F.tickx(1, '1') + F.ticky(2, '2')
    + F.arr(0.4, 0, 0.4, 1.2, SUN) + F.txt(0.4, 0, it('x'), 0, 17, 'middle', SUN)
    + F.txt(0.5, 1, it('y') + ' = 2 − 2' + it('x'), 10, 0)
    + text(300, 62, it('y') + ' de 0 à 2 − 2' + it('x'), 'start', SUN)
    + text(300, 84, 'puis ' + it('z') + ' de 0 à 2 − 2' + it('x') + ' − ' + it('y'), 'start', SUN));
})();

// Coupe du solide compris entre les paraboloïdes z = x² + y² et z = 8 − x² − y².
const FIG_PARAB = (corr) => {
  const F = frame(200, 245, 48, 24);
  const lo = (t) => [t, t * t], up = (t) => [t, 8 - t * t];
  let s = F.fill([...range(32, (u) => lo(-2 + 4 * u)), ...range(32, (u) => up(2 - 4 * u))])
    + arrow(F.X(-3.1), F.Y(0), F.X(3.2), F.Y(0)) + arrow(F.X(0), F.Y(-0.5), F.X(0), F.Y(9.2))
    + text(F.X(3.2) + 6, F.Y(0) + 4, it('x')) + text(F.X(0) + 9, F.Y(9.2) + 4, it('z'))
    + F.curve(lo, -2.45, 2.45, ACC) + F.curve(up, -2.6, 2.6, ACC)
    + F.txt(0, 8, '8', -8, -6, 'end') + F.txt(0, 0, it('O'), -8, 16, 'end')
    + F.txt(2.45, 6, it('z') + ' = ' + it('x') + '² + ' + it('y') + '²', 7, 4)
    + F.txt(2.6, 1.24, it('z') + ' = 8 − ' + it('x') + '² − ' + it('y') + '²', 7, 4);
  if (corr) {
    s += F.seg(2, 0, 2, 4, C, DASH) + F.seg(0, 4, 2, 4, C, DASH) + F.tickx(2, '2') + F.txt(0, 4, '4', -8, 4, 'end') + F.dot(2, 4)
      + F.seg(1.2, 0, 1.2, 1.44, SUN, DASH) + F.arr(1.2, 1.44, 1.2, 6.56, SUN) + F.txt(1.2, 0, it('r'), 0, 17, 'middle', SUN);
  }
  return svg(460, 272, s);
};

// Coupe de la demi-boule ; avec le cône d'angle π/3 pour la dernière question.
const FIG_BALL = (cone) => {
  const F = frame(210, 215, 150);
  let s = F.fill(range(48, (u) => circle(1)(PI * u)), ACC, 0.13);
  if (cone) s += F.fill([[0, 0], ...range(32, (u) => circle(1)((30 + 120 * u) * DEG))], SUN, 0.22);
  s += arrow(F.X(-1.3), F.Y(0), F.X(1.35), F.Y(0)) + arrow(F.X(0), F.Y(-0.08), F.X(0), F.Y(1.27))
    + text(F.X(0) + 9, F.Y(1.27) + 6, it('z')) + F.curve(circle(1), 0, PI, ACC)
    + F.tickx(1, it('R')) + F.tickx(-1, '−' + it('R')) + F.txt(0, 1, it('R'), -8, -5, 'end') + F.txt(0, 0, it('O'), -8, 16, 'end');
  if (cone) {
    s += F.seg(0, 0, Math.cos(30 * DEG), 0.5, SUN) + F.seg(0, 0, -Math.cos(30 * DEG), 0.5, SUN)
      + F.curve(circle(0.3), 30 * DEG, 90 * DEG) + F.txt(0.2, 0.36, 'π/3', 0, 4)
      + F.txt(-0.3, 0.72, it('G'), 0, 0, 'middle', SUN) + F.txt(Math.cos(30 * DEG), 0.5, 'φ = π/3', 10, 2, 'start', SUN);
  } else {
    const p = [0.8 * Math.sin(40 * DEG), 0.8 * Math.cos(40 * DEG)];
    s += F.seg(0, 0, ...p, SUN) + F.dot(...p, SUN) + F.txt(...p, it('M'), 9, -3)
      + F.curve(circle(0.3), 50 * DEG, 90 * DEG) + F.txt(0.07, 0.37, 'φ') + F.txt(p[0] / 2, p[1] / 2, it('r'), 9, 9, 'start', SUN);
  }
  return svg(450, 242, s);
};

// ---------- figures du chapitre 5 ----------
// Segment C1 et arc de parabole C2 de O à A ; en correction, la courbe fermée et le domaine.
const FIG_PATHS = (corr) => {
  const F = frame(110, 222, 170);
  const s1 = (t) => [t, t], s2 = (t) => [t, t * t], back = (t) => [1 - t, 1 - t];
  let s = corr ? F.fill(range(24, (u) => s2(u))) : '';
  s += F.axes(-0.2, 1.4, -0.12, 1.2) + F.seg(1, 0, 1, 1, C, DASH) + F.seg(0, 1, 1, 1, C, DASH) + F.tickx(1, '1') + F.ticky(1, '1')
    + F.curve(s1, 0, 1, SUN) + F.curve(s2, 0, 1, ACC)
    + (corr ? F.headAt(back, 0.3, SUN) : F.headAt(s1, 0.55, SUN)) + F.headAt(s2, corr ? 0.45 : 0.62, ACC)
    + F.dot(0, 0) + F.dot(1, 1) + F.txt(0, 0, it('O'), -8, 16, 'end') + F.txt(1, 1, it('A'), 9, -4)
    + F.txt(0.42, 0.42, it('C') + sub('1') + (corr ? '⁻' : ''), -12, -6, 'end', SUN)
    + F.txt(0.75, 0.56, it('C') + sub('2'), 10, 12, 'start', ACC);
  if (corr) s += F.txt(0.6, 0.47, 'Δ', 0, 4, 'middle');
  return svg(420, 250, s);
};

// Partie B : bord du demi-disque. Partie C : boucle c(t) = (t² − 1, t³ − t).
const FIG_B = (() => {
  const F = frame(140, 165, 52), G = frame(560, 110, 180);
  const arc = circle(2), seg = (t) => [t, 0], lp = (t) => [t * t - 1, t * t * t - t];
  return svg(630, 215,
    F.fill(range(40, (u) => arc(PI * u)), ACC, 0.13) + F.axes(-2.6, 2.75, -0.4, 2.55)
    + F.curve(arc, 0, PI, ACC) + F.headAt(arc, 1.15, ACC) + F.seg(-2, 0, 2, 0, SUN) + F.headAt(seg, -0.8, SUN)
    + F.dot(2, 0) + F.dot(-2, 0) + F.txt(2, 0, '2', 0, 18, 'middle') + F.txt(-2, 0, '−2', 0, 18, 'middle')
    + F.txt(1.15, 1.64, it('C') + sub('1'), 9, -6, 'start', ACC) + F.txt(-0.9, 0, it('C') + sub('2'), 0, 19, 'middle', SUN)
    + text(140, 208, 'Partie B', 'middle')
    + G.fill(range(40, (u) => lp(-1 + 2 * u)), ACC, 0.13) + G.axes(-1.3, 0.22, -0.5, 0.5)
    + G.curve(lp, -1, 1, ACC) + G.headAt(lp, -0.5, ACC) + G.headAt(lp, 0.5, ACC)
    + G.dot(0, 0) + G.txt(0, 0, it('O'), 8, 16) + G.txt(-1, 0, '−1', -6, 17, 'end') + G.txt(-0.62, 0.42, it('L'), 0, 0, 'middle', ACC)
    + text(470, 208, 'Partie C', 'middle'));
})();

// Cercle de rayon 3 autour de l'origine, où le champ n'est pas défini.
const FIG_HOLE = (() => {
  const F = frame(160, 128, 30), cir = circle(3);
  return svg(450, 250,
    F.fill(range(60, (u) => cir(2 * PI * u)), ACC, 0.13) + F.axes(-4, 4.2, -3.7, 3.6)
    + F.curve(cir, 0, 2 * PI, ACC) + F.headAt(cir, PI / 4, ACC) + F.headAt(cir, 5 * PI / 4, ACC)
    + ring(F.X(0), F.Y(0)) + F.txt(3, 0, '3', 7, 17) + F.txt(3 * Math.cos(1.15), 3 * Math.sin(1.15), it('C'), 8, -6, 'start', ACC)
    + line(298, 80, F.X(0) + 6, F.Y(0) - 4, SUN, DASH)
    + text(302, 62, it('P') + ' et ' + it('Q') + ' ne sont pas', 'start', SUN) + text(302, 80, 'définis en ' + it('O'), 'start', SUN));
})();

export default {
  // =====================================================================================
  'an-td4': {
    chapter: 'an-4',
    td: 'Chapitre 4',
    title: String.raw`Intégrales doubles et triples : bornes, changements de variables, applications`,
    intro: String.raw`Ce DS vérifie que tu sais poser les bornes d'une intégrale double ou triple, choisir entre coordonnées cartésiennes, polaires, cylindriques et sphériques, et en tirer un volume, une masse, un centre de masse ou un moment d'inertie. Tous les résultats sont exacts : fractions et multiples de $\pi$.`,
    calc: false,
    exos: [
      {
        t: String.raw`Intégrales doubles en coordonnées cartésiennes`,
        from: String.raw`dans l'esprit des exercices 1, 4 et 5 du chapitre 4`,
        enonce: [
          { p: String.raw`Les trois calculs sont indépendants.` },
          { list: [
            String.raw`$R$ est le rectangle $\left[0, \frac{\pi}{2}\right] \times [0,1]$.`,
            String.raw`$D$ est le domaine du plan limité par la parabole d'équation $y = x^2$ et la droite d'équation $y = 2x$.`,
            String.raw`$T$ est le triangle plein de sommets $O(0,0)$, $A(0,1)$ et $B(1,1)$.`,
          ] },
        ],
        q: [
          {
            q: String.raw`Calcule $I_1 = \iint_R x\cos(xy)\,dx\,dy$.`,
            pts: 1,
            corr: [
              { p: String.raw`Sur un rectangle, l'ordre d'intégration est libre. Intègre d'abord en $y$ : à $x$ fixé, une primitive de $y \mapsto x\cos(xy)$ est $\sin(xy)$.` },
              { f: String.raw`\int_0^1 x\cos(xy)\,dy = \big[\sin(xy)\big]_{y=0}^{y=1} = \sin x` },
              { f: String.raw`I_1 = \int_0^{\pi/2} \sin x\,dx = \big[-\cos x\big]_0^{\pi/2} = 1` },
              { warn: String.raw`La fonction n'est pas séparable : pas de produit de deux intégrales simples ici. Et dans l'autre ordre, il faudrait une intégration par parties pour $\int x\cos(xy)\,dx$. Regarde toujours quel ordre donne la primitive la plus simple.` },
            ],
            crit: String.raw`Intégrale intérieure en $y$ égale à $\sin x$ (0,5), résultat $I_1 = 1$ (0,5).`,
          },
          {
            q: String.raw`Détermine les points d'intersection de la parabole et de la droite, représente $D$, puis décris $D$ comme un domaine de type 1 (balayage vertical) et comme un domaine de type 2 (balayage horizontal).`,
            pts: 1.5,
            corr: [
              { p: String.raw`$x^2 = 2x$ donne $x = 0$ ou $x = 2$ : les deux courbes se coupent en $O(0,0)$ et $A(2,4)$. Entre les deux, $x^2 \le 2x$ : la parabole est sous la droite.` },
              { svg: FIG_D, cap: String.raw`Le domaine $D$. À gauche, $x$ est fixé et $y$ monte de la parabole à la droite. À droite, $y$ est fixé et $x$ va de la droite à la parabole.` },
              { f: String.raw`D = \{(x,y),\ 0 \le x \le 2,\ x^2 \le y \le 2x\}`, n: String.raw`Type 1 : à $x$ fixé, on entre par la parabole et on sort par la droite.` },
              { f: String.raw`D = \left\{(x,y),\ 0 \le y \le 4,\ \frac{y}{2} \le x \le \sqrt{y}\right\}`, n: String.raw`Type 2 : à $y$ fixé, on entre par la droite ($x = \frac{y}{2}$) et on sort par la parabole ($x = \sqrt{y}$).` },
              { warn: String.raw`Pour le type 2, il faut exprimer $x$ en fonction de $y$ sur chaque frontière. La borne de gauche est la courbe la plus à gauche, ici la droite.` },
            ],
            crit: String.raw`Points $O$ et $A(2,4)$ avec un dessin correct (0,5), description de type 1 (0,5), description de type 2 (0,5).`,
          },
          {
            q: String.raw`Calcule $I_2 = \iint_D xy\,dx\,dy$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Prends la description de type 1 : pas de racine dans les bornes.` },
              { f: String.raw`I_2 = \int_0^2 x\left(\int_{x^2}^{2x} y\,dy\right)dx = \int_0^2 x\left[\frac{y^2}{2}\right]_{x^2}^{2x}dx = \int_0^2 \left(2x^3 - \frac{x^5}{2}\right)dx` },
              { f: String.raw`I_2 = \left[\frac{x^4}{2} - \frac{x^6}{12}\right]_0^2 = 8 - \frac{16}{3} = \frac{8}{3}` },
              { p: String.raw`Contrôle avec le type 2 : $\int_0^4 y\left(\int_{y/2}^{\sqrt{y}} x\,dx\right)dy = \int_0^4 \left(\frac{y^2}{2} - \frac{y^3}{8}\right)dy = \frac{32}{3} - 8 = \frac{8}{3}$.` },
              { warn: String.raw`Les bornes $x^2$ et $2x$ vont sur l'intégrale intérieure. Si ton résultat final contient encore un $x$, tes bornes sont mal placées.` },
            ],
            crit: String.raw`Intégrale itérée bien posée (0,5), intégrale intérieure $2x^3 - \frac{x^5}{2}$ (0,5), résultat $\frac{8}{3}$ (0,5).`,
          },
          {
            q: String.raw`Calcule $I_3 = \iint_T e^{y^2}\,dx\,dy$. Indication : choisis l'ordre d'intégration qui rend le calcul possible.`,
            pts: 1,
            corr: [
              { p: String.raw`$T$ est limité par l'axe $Oy$ ($x = 0$), la droite $y = 1$ et la droite $y = x$. On ne connaît pas de primitive de $y \mapsto e^{y^2}$ : il ne faut donc pas intégrer d'abord en $y$. On décrit $T$ en type 2 : à $y$ fixé dans $[0,1]$, $x$ va de $0$ à $y$.` },
              { svg: FIG_T, cap: String.raw`Le triangle $T$ balayé horizontalement.` },
              { f: String.raw`I_3 = \int_0^1\left(\int_0^y e^{y^2}\,dx\right)dy = \int_0^1 y\,e^{y^2}\,dy = \left[\frac{e^{y^2}}{2}\right]_0^1 = \frac{e-1}{2}` },
              { p: String.raw`L'intégrale intérieure fait apparaître le facteur $y$ : c'est lui qui rend la primitive possible, car $y\,e^{y^2}$ est la dérivée de $\frac{1}{2}e^{y^2}$.` },
            ],
            crit: String.raw`Choix du type 2 avec $0 \le x \le y$ (0,5), résultat $\frac{e-1}{2}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Coordonnées polaires et ellipse`,
        from: String.raw`dans l'esprit des exercices 3 et 5 du chapitre 4`,
        enonce: [
          { p: String.raw`On considère les trois domaines suivants.` },
          { f: String.raw`D_1 = \{(x,y) \in \mathbb{R}^2,\ x \ge 0,\ 1 \le x^2+y^2 \le 4\} \qquad D_2 = \{(x,y) \in \mathbb{R}^2,\ x \ge 0,\ x^2+y^2-2y \le 0\}` },
          { f: String.raw`D_3 = \left\{(x,y) \in \mathbb{R}^2,\ \frac{x^2}{4}+\frac{y^2}{9} \le 1\right\}` },
        ],
        q: [
          {
            q: String.raw`Décris $D_1$ en coordonnées polaires, puis calcule $J_1 = \iint_{D_1} x^2\,dx\,dy$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$D_1$ est la moitié droite de la couronne de rayons $1$ et $2$. En polaires : $1 \le r \le 2$, et la condition $x = r\cos\theta \ge 0$ donne $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.` },
              { svg: FIG_D1, cap: String.raw`La demi-couronne $D_1$ : à $\theta$ fixé, $r$ va de $1$ à $2$.` },
              { p: String.raw`Avec $x^2 = r^2\cos^2\theta$ et $dx\,dy = r\,dr\,d\theta$, les bornes sont constantes et la fonction est séparable :` },
              { f: String.raw`J_1 = \int_1^2 r^3\,dr \times \int_{-\pi/2}^{\pi/2} \cos^2\theta\,d\theta = \left[\frac{r^4}{4}\right]_1^2 \times \left[\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right]_{-\pi/2}^{\pi/2} = \frac{15}{4}\times\frac{\pi}{2} = \frac{15\pi}{8}` },
              { warn: String.raw`Le jacobien $r$ transforme $r^2$ en $r^3$ : sans lui, tu trouves $\frac{7\pi}{6}$. Et $\cos^2\theta$ ne s'intègre pas directement : il faut le linéariser avec $\cos^2\theta = \frac{1+\cos 2\theta}{2}$.` },
            ],
            crit: String.raw`Bornes $1 \le r \le 2$ et $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ (0,5), jacobien et intégrale en $r$ égale à $\frac{15}{4}$ (0,5), intégrale de $\cos^2\theta$ et résultat $\frac{15\pi}{8}$ (0,5).`,
          },
          {
            q: String.raw`Montre que $D_2$ est un demi-disque dont tu préciseras le centre et le rayon. Représente-le, puis calcule $J_2 = \iint_{D_2} xy\,dx\,dy$ en coordonnées polaires.`,
            pts: 2,
            corr: [
              { p: String.raw`$x^2+y^2-2y = x^2+(y-1)^2-1$. La condition $x^2+y^2-2y \le 0$ s'écrit donc $x^2+(y-1)^2 \le 1$ : c'est le disque de centre $(0,1)$ et de rayon $1$. Avec $x \ge 0$, $D_2$ en est la moitié droite.` },
              { p: String.raw`En polaires centrées en $O$, $x^2+y^2 \le 2y$ devient $r^2 \le 2r\sin\theta$, soit $r \le 2\sin\theta$. Le demi-disque est dans le quart de plan $x \ge 0$, $y \ge 0$ : $\theta$ va de $0$ à $\frac{\pi}{2}$.` },
              { svg: FIG_D2, cap: String.raw`Le demi-disque $D_2$ : à $\theta$ fixé, $r$ va de $0$ jusqu'au cercle, atteint pour $r = 2\sin\theta$.` },
              { f: String.raw`J_2 = \int_0^{\pi/2}\left(\int_0^{2\sin\theta} r\cos\theta \cdot r\sin\theta \cdot r\,dr\right)d\theta = \int_0^{\pi/2}\cos\theta\sin\theta\left[\frac{r^4}{4}\right]_0^{2\sin\theta}d\theta = 4\int_0^{\pi/2}\sin^5\theta\cos\theta\,d\theta` },
              { f: String.raw`J_2 = 4\left[\frac{\sin^6\theta}{6}\right]_0^{\pi/2} = \frac{2}{3}` },
              { p: String.raw`Autre méthode acceptée : des polaires centrées en $(0,1)$, $x = r\cos t$, $y = 1 + r\sin t$ avec $0 \le r \le 1$ et $-\frac{\pi}{2} \le t \le \frac{\pi}{2}$ (jacobien $r$). On trouve $\int_{-\pi/2}^{\pi/2}\cos t\,dt \times \int_0^1 r^2\,dr + \int_{-\pi/2}^{\pi/2}\cos t\sin t\,dt \times \int_0^1 r^3\,dr = \frac{2}{3} + 0$.` },
              { warn: String.raw`Ici la borne de $r$ dépend de $\theta$ : l'intégrale en $r$ est obligatoirement à l'intérieur, et on ne peut pas écrire un produit de deux intégrales simples. Écrire $0 \le r \le 1$ avec des polaires centrées en $O$ décrirait le disque unité, pas $D_2$.` },
            ],
            crit: String.raw`Centre $(0,1)$ et rayon $1$ (0,5), bornes $0 \le \theta \le \frac{\pi}{2}$ et $0 \le r \le 2\sin\theta$ (0,5), intégrale en $r$ donnant $4\sin^5\theta\cos\theta$ (0,5), résultat $\frac{2}{3}$ (0,5).`,
          },
          {
            q: String.raw`On pose $x = 2r\cos\theta$ et $y = 3r\sin\theta$ avec $r \in [0,1]$ et $\theta \in [0,2\pi]$. Calcule le jacobien de ce changement de variables, puis $J_3 = \iint_{D_3} y^2\,dx\,dy$.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\frac{\partial(x,y)}{\partial(r,\theta)} = \begin{vmatrix} 2\cos\theta & -2r\sin\theta \\ 3\sin\theta & 3r\cos\theta \end{vmatrix} = 6r\cos^2\theta + 6r\sin^2\theta = 6r` },
              { p: String.raw`Avec ce changement, $\frac{x^2}{4}+\frac{y^2}{9} = r^2$ : l'ellipse pleine $D_3$ correspond au rectangle $\Delta = [0,1]\times[0,2\pi]$. Et $y^2 = 9r^2\sin^2\theta$.` },
              { f: String.raw`J_3 = \iint_\Delta 9r^2\sin^2\theta \cdot 6r\,dr\,d\theta = 54\int_0^1 r^3\,dr \times \int_0^{2\pi}\sin^2\theta\,d\theta = 54 \times \frac{1}{4} \times \pi = \frac{27\pi}{2}` },
              { warn: String.raw`Le jacobien n'est pas $r$ mais $6r$. Contrôle rapide : avec la fonction $1$, tu dois retrouver l'aire de l'ellipse, $\pi \times 2 \times 3 = 6\pi$. Et en effet $\int_0^1 6r\,dr \times 2\pi = 6\pi$.` },
            ],
            crit: String.raw`Déterminant et jacobien $6r$ (0,5), domaine $\Delta$ et intégrale posée (0,5), résultat $\frac{27\pi}{2}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Tétraèdre : volume et centre de masse`,
        from: String.raw`dans l'esprit de l'exercice 10 du chapitre 4 et de l'exercice supplémentaire 3`,
        enonce: [
          { p: String.raw`On considère le solide` },
          { f: String.raw`E = \{(x,y,z) \in \mathbb{R}^3,\ x \ge 0,\ y \ge 0,\ z \ge 0,\ 2x + y + z \le 2\}` },
          { svg: FIG_TETRA, cap: String.raw`Le solide $E$ : un tétraèdre limité par les trois plans de coordonnées et par le plan $2x + y + z = 2$.` },
          { p: String.raw`Sa densité volumique est constante et égale à $1$. Sa masse est $M = \iiint_E dV$ et la cote de son centre de masse est $\bar z = \frac{1}{M}\iiint_E z\,dV$.` },
        ],
        q: [
          {
            q: String.raw`Décris $E$ par des inégalités successives : $x$ entre deux constantes, $y$ entre deux fonctions de $x$, $z$ entre deux fonctions de $x$ et $y$.`,
            pts: 1,
            corr: [
              { p: String.raw`Le plan $2x+y+z = 2$ coupe les axes en $(1,0,0)$, $(0,2,0)$ et $(0,0,2)$. La projection de $E$ sur le plan $xOy$ (on fait $z = 0$) est le triangle $x \ge 0$, $y \ge 0$, $2x + y \le 2$.` },
              { svg: FIG_BASE, cap: String.raw`La base du tétraèdre dans le plan $xOy$, balayée verticalement.` },
              { f: String.raw`E = \{(x,y,z),\ 0 \le x \le 1,\ 0 \le y \le 2-2x,\ 0 \le z \le 2-2x-y\}` },
              { warn: String.raw`Chaque borne ne dépend que des variables situées plus à l'extérieur. Écrire $0 \le y \le 2$ décrirait un prisme, pas le tétraèdre.` },
            ],
            crit: String.raw`$0 \le x \le 1$ et $0 \le y \le 2-2x$ (0,5), $0 \le z \le 2-2x-y$ (0,5).`,
          },
          {
            q: String.raw`Calcule la masse $M$ de $E$ (c'est aussi son volume).`,
            pts: 1,
            corr: [
              { f: String.raw`M = \int_0^1\left(\int_0^{2-2x}\left(\int_0^{2-2x-y} dz\right)dy\right)dx = \int_0^1\left(\int_0^{2-2x}(2-2x-y)\,dy\right)dx` },
              { f: String.raw`\int_0^{2-2x}(2-2x-y)\,dy = \left[-\frac{(2-2x-y)^2}{2}\right]_{y=0}^{y=2-2x} = \frac{(2-2x)^2}{2} = 2(1-x)^2` },
              { f: String.raw`M = \int_0^1 2(1-x)^2\,dx = \left[-\frac{2(1-x)^3}{3}\right]_0^1 = \frac{2}{3}` },
              { p: String.raw`Contrôle : le volume d'un tétraèdre vaut $\frac{1}{3} \times$ aire de la base $\times$ hauteur. La base a pour aire $\frac{1 \times 2}{2} = 1$ et la hauteur vaut $2$ : on retrouve $\frac{2}{3}$.` },
            ],
            crit: String.raw`Intégrales en $z$ puis en $y$ donnant $2(1-x)^2$ (0,5), résultat $M = \frac{2}{3}$ (0,5).`,
          },
          {
            q: String.raw`Calcule $\iiint_E z\,dV$, puis la cote $\bar z$ du centre de masse.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\iiint_E z\,dV = \int_0^1\left(\int_0^{2-2x}\left[\frac{z^2}{2}\right]_0^{2-2x-y}dy\right)dx = \int_0^1\left(\int_0^{2-2x}\frac{(2-2x-y)^2}{2}\,dy\right)dx` },
              { f: String.raw`\int_0^{2-2x}\frac{(2-2x-y)^2}{2}\,dy = \left[-\frac{(2-2x-y)^3}{6}\right]_{y=0}^{y=2-2x} = \frac{(2-2x)^3}{6} = \frac{4(1-x)^3}{3}` },
              { f: String.raw`\iiint_E z\,dV = \int_0^1 \frac{4(1-x)^3}{3}\,dx = \left[-\frac{(1-x)^4}{3}\right]_0^1 = \frac{1}{3} \qquad\qquad \bar z = \frac{1/3}{2/3} = \frac{1}{2}` },
              { p: String.raw`C'est cohérent : le centre de masse est au quart de la hauteur du tétraèdre ($\frac{2}{4}$), plus près de la base que du sommet.` },
              { warn: String.raw`Garde $(2-2x-y)$ en bloc et intègre-le comme une puissance, sans oublier le signe moins qui vient de la dérivée de $-y$. Développer le carré marche aussi, mais c'est long et source d'erreurs.` },
            ],
            crit: String.raw`Intégrale en $z$ (0,5), intégrales en $y$ et en $x$ donnant $\frac{1}{3}$ (0,5), $\bar z = \frac{1}{2}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Solide entre deux paraboloïdes : volume et moment d'inertie`,
        from: String.raw`dans l'esprit de l'exercice 8 du chapitre 4 et des exercices supplémentaires 1 et 4`,
        enonce: [
          { p: String.raw`On considère le solide` },
          { f: String.raw`E = \{(x,y,z) \in \mathbb{R}^3,\ x^2+y^2 \le z \le 8 - x^2 - y^2\}` },
          { svg: FIG_PARAB(false), cap: String.raw`Coupe de $E$ par le plan $y = 0$. Le solide s'obtient en faisant tourner cette région autour de l'axe $Oz$.` },
          { p: String.raw`Ce solide est homogène, de densité volumique constante égale à $1$. Sa masse est $M = \iiint_E dV$ et son moment d'inertie par rapport à l'axe $Oz$ est $I_z = \iiint_E (x^2+y^2)\,dV$.` },
        ],
        q: [
          {
            q: String.raw`Décris $E$ en coordonnées cylindriques, puis calcule son volume.`,
            pts: 1.5,
            corr: [
              { p: String.raw`En cylindriques, $x^2+y^2 = r^2$ : la condition devient $r^2 \le z \le 8 - r^2$. Elle n'est possible que si $r^2 \le 8 - r^2$, soit $r \le 2$. Les deux paraboloïdes se coupent donc le long du cercle $r = 2$, à la cote $z = 4$.` },
              { svg: FIG_PARAB(true), cap: String.raw`À $r$ fixé entre $0$ et $2$, $z$ monte de $r^2$ à $8 - r^2$.` },
              { f: String.raw`E : \quad 0 \le \theta \le 2\pi, \qquad 0 \le r \le 2, \qquad r^2 \le z \le 8 - r^2` },
              { f: String.raw`\text{Vol}(E) = \int_0^{2\pi}d\theta \times \int_0^2\left(\int_{r^2}^{8-r^2} dz\right) r\,dr = 2\pi\int_0^2 (8-2r^2)\,r\,dr = 2\pi\left[4r^2 - \frac{r^4}{2}\right]_0^2 = 16\pi` },
              { warn: String.raw`La borne de $r$ ne se lit pas directement dans l'énoncé : il faut chercher l'intersection des deux surfaces. Et n'oublie pas le jacobien $r$ : sans lui, tu trouves $\frac{64\pi}{3}$.` },
            ],
            crit: String.raw`Bornes $0 \le r \le 2$ et $r^2 \le z \le 8-r^2$ (0,5), intégrale posée avec le jacobien (0,5), résultat $16\pi$ (0,5).`,
          },
          {
            q: String.raw`Calcule $I_z$, puis exprime-le en fonction de la masse $M$ du solide.`,
            pts: 1.5,
            corr: [
              { f: String.raw`I_z = \int_0^{2\pi}d\theta \times \int_0^2 r^2\,(8-2r^2)\,r\,dr = 2\pi\int_0^2 (8r^3 - 2r^5)\,dr = 2\pi\left[2r^4 - \frac{r^6}{3}\right]_0^2 = 2\pi\left(32 - \frac{64}{3}\right) = \frac{64\pi}{3}` },
              { p: String.raw`La densité vaut $1$, donc $M = \text{Vol}(E) = 16\pi$. Alors $\frac{I_z}{M} = \frac{64\pi}{3 \times 16\pi} = \frac{4}{3}$, d'où` },
              { f: String.raw`I_z = \frac{4}{3}\,M` },
              { warn: String.raw`$x^2+y^2$ donne $r^2$ et le jacobien donne encore un $r$ : l'intégrande est en $r^3$, pas en $r^2$.` },
            ],
            crit: String.raw`Intégrande $r^3(8-2r^2)$ (0,5), $I_z = \frac{64\pi}{3}$ (0,5), $I_z = \frac{4}{3}M$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Demi-boule de densité variable`,
        from: String.raw`dans l'esprit des exercices 7 et 9 du chapitre 4 et des exercices supplémentaires 1 et 5`,
        enonce: [
          { p: String.raw`Soient $R$ et $k$ deux réels strictement positifs. On considère la demi-boule` },
          { f: String.raw`E = \{(x,y,z) \in \mathbb{R}^3,\ x^2+y^2+z^2 \le R^2,\ z \ge 0\}` },
          { p: String.raw`Sa densité volumique est $\delta(x,y,z) = k\,z$. On utilise les coordonnées sphériques du cours : $x = r\sin\varphi\cos\theta$, $y = r\sin\varphi\sin\theta$, $z = r\cos\varphi$.` },
          { svg: FIG_BALL(false), cap: String.raw`Coupe de la demi-boule par un plan contenant l'axe $Oz$. L'angle $\varphi$ se mesure à partir de l'axe $Oz$.` },
        ],
        q: [
          {
            q: String.raw`Décris $E$ en coordonnées sphériques, puis calcule sa masse $M = \iiint_E \delta\,dV$ en fonction de $k$ et de $R$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$x^2+y^2+z^2 = r^2 \le R^2$ donne $0 \le r \le R$. La condition $z = r\cos\varphi \ge 0$ donne $0 \le \varphi \le \frac{\pi}{2}$. Il n'y a pas de condition sur $\theta$ : $0 \le \theta \le 2\pi$.` },
              { p: String.raw`Avec $\delta = k\,r\cos\varphi$ et $dV = r^2\sin\varphi\,dr\,d\theta\,d\varphi$, les bornes sont constantes et la fonction est séparable :` },
              { f: String.raw`M = k\int_0^R r^3\,dr \times \int_0^{2\pi}d\theta \times \int_0^{\pi/2}\cos\varphi\sin\varphi\,d\varphi = k \times \frac{R^4}{4} \times 2\pi \times \left[\frac{\sin^2\varphi}{2}\right]_0^{\pi/2} = \frac{\pi k R^4}{4}` },
              { warn: String.raw`Pour la demi-boule $z \ge 0$, c'est $\varphi$ qui s'arrête à $\frac{\pi}{2}$, pas $\theta$. Avec $\varphi \in [0,\pi]$ (boule entière), l'intégrale de $\cos\varphi\sin\varphi$ serait nulle.` },
            ],
            crit: String.raw`Bornes $r \in [0,R]$, $\theta \in [0,2\pi]$, $\varphi \in \left[0,\frac{\pi}{2}\right]$ (0,5), intégrande $k\,r^3\cos\varphi\sin\varphi$ avec le jacobien (0,5), résultat $M = \frac{\pi k R^4}{4}$ (0,5).`,
          },
          {
            q: String.raw`La densité moyenne de $E$ est $\delta_{moy} = \frac{1}{\text{Vol}(E)}\iiint_E \delta\,dV$. Calcule-la. À quelle cote $z$ la densité est-elle égale à cette moyenne ?`,
            pts: 1,
            corr: [
              { p: String.raw`Le volume de la demi-boule est la moitié de $\frac{4}{3}\pi R^3$ : $\text{Vol}(E) = \frac{2}{3}\pi R^3$.` },
              { f: String.raw`\delta_{moy} = \frac{M}{\text{Vol}(E)} = \frac{\pi k R^4}{4} \times \frac{3}{2\pi R^3} = \frac{3kR}{8}` },
              { p: String.raw`$\delta = k\,z = \frac{3kR}{8}$ pour $z = \frac{3R}{8}$.` },
              { p: String.raw`Remarque : $\frac{1}{\text{Vol}(E)}\iiint_E z\,dV$ est aussi la cote du centre de masse de la demi-boule homogène. Il est donc à la hauteur $\frac{3R}{8}$.` },
            ],
            crit: String.raw`Volume $\frac{2}{3}\pi R^3$ (0,5), $\delta_{moy} = \frac{3kR}{8}$, atteinte en $z = \frac{3R}{8}$ (0,5).`,
          },
          {
            q: String.raw`On note $G$ la partie de $E$ située à l'intérieur du cône : $G = \{(x,y,z) \in E,\ x^2+y^2 \le 3z^2\}$. Décris $G$ en coordonnées sphériques et calcule son volume.`,
            pts: 1,
            corr: [
              { p: String.raw`En sphériques, $x^2+y^2 = r^2\sin^2\varphi$ et $z^2 = r^2\cos^2\varphi$. La condition $x^2+y^2 \le 3z^2$ devient $\sin^2\varphi \le 3\cos^2\varphi$, soit $\tan\varphi \le \sqrt{3}$ pour $\varphi$ entre $0$ et $\frac{\pi}{2}$. Donc $0 \le \varphi \le \frac{\pi}{3}$, avec toujours $0 \le r \le R$ et $0 \le \theta \le 2\pi$.` },
              { svg: FIG_BALL(true), cap: String.raw`En coupe, $G$ est le secteur compris entre l'axe $Oz$ et le cône d'angle $\varphi = \frac{\pi}{3}$.` },
              { f: String.raw`\text{Vol}(G) = \int_0^R r^2\,dr \times \int_0^{2\pi}d\theta \times \int_0^{\pi/3}\sin\varphi\,d\varphi = \frac{R^3}{3} \times 2\pi \times \big[-\cos\varphi\big]_0^{\pi/3} = \frac{R^3}{3} \times 2\pi \times \frac{1}{2} = \frac{\pi R^3}{3}` },
              { p: String.raw`$G$ occupe donc exactement la moitié du volume de la demi-boule.` },
              { warn: String.raw`Le cône ne limite pas $r$ : il limite l'angle $\varphi$. Pour une boule coupée par un cône d'axe $Oz$, les trois bornes restent constantes en sphériques.` },
            ],
            crit: String.raw`Traduction du cône en $0 \le \varphi \le \frac{\pi}{3}$ (0,5), résultat $\frac{\pi R^3}{3}$ (0,5).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 5`, find: 'Exercice 5: Calculer l’intégrale double', page: 11, lvl: 1,
          why: String.raw`Tu sais poser les bornes sur un triangle en cartésiennes, puis traiter un quart d'ellipse et une ellipse entière (changement de variables, symétrie).` },
        { ref: String.raw`Exercice 10`, find: 'Exercice 10: Calculer', page: 12, lvl: 1,
          why: String.raw`Tu sais écrire les bornes d'une intégrale triple sur un tétraèdre et sur un quart de cylindre.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3: Calculer les intégrales doubles', page: 11, lvl: 2,
          why: String.raw`Tu sais passer en polaires sur un demi-disque, un disque décentré et un quart de couronne, sans oublier le jacobien $r$.` },
        { ref: String.raw`Exercice 4`, find: 'Exercice 4: Calculer l’intégrale double', page: 11, lvl: 2,
          why: String.raw`Tu sais dessiner un domaine limité par deux paraboles, trouver leur intersection et l'écrire en type 1.` },
        { ref: String.raw`Exercice 7`, find: 'Exercice 7: Calculer', page: 12, lvl: 2,
          why: String.raw`Tu maîtrises les sphériques : symétries sur une boule, ellipsoïde ramené à la boule unité, cône qui borne l'angle $\varphi$.` },
        { ref: String.raw`Exercice 4 (feuille supplémentaire)`, doc: 'an-sup4', find: 'Exercice 4 : Moment d’inertie d’un solide conique', page: 2, lvl: 2,
          why: String.raw`Tu sais décrire un tronc de cône en cylindriques, calculer sa masse et son moment d'inertie $I_z$, puis exprimer l'un en fonction de l'autre.` },
      ],
    },
  },

  // =====================================================================================
  'an-td5': {
    chapter: 'an-5',
    td: 'Chapitre 5',
    title: String.raw`Intégrales curvilignes : circulation, potentiel et Green-Riemann`,
    intro: String.raw`Ce DS vérifie que tu sais paramétrer une courbe orientée, calculer une circulation par le calcul direct, reconnaître un champ de gradient et utiliser son potentiel, et appliquer le théorème de Green-Riemann avec le bon sens de parcours.`,
    calc: false,
    exos: [
      {
        t: String.raw`Deux chemins entre les mêmes points`,
        from: String.raw`dans l'esprit des exercices 2 et 4 du chapitre 5 et de l'exercice supplémentaire 1`,
        enonce: [
          { p: String.raw`Dans le plan, on considère le champ de vecteurs $F(x,y) = (xy,\ x+y)$, c'est-à-dire $P(x,y) = xy$ et $Q(x,y) = x+y$. On note $O(0,0)$ et $A(1,1)$.` },
          { list: [
            String.raw`$C_1$ est le segment allant de $O$ à $A$.`,
            String.raw`$C_2$ est l'arc de la parabole d'équation $y = x^2$ allant de $O$ à $A$.`,
          ] },
          { svg: FIG_PATHS(false), cap: String.raw`Les chemins $C_1$ et $C_2$, tous deux parcourus de $O$ vers $A$.` },
        ],
        q: [
          {
            q: String.raw`Donne une paramétrisation de $C_1$, puis calcule $\int_{C_1} F\cdot ds = \int_{C_1} xy\,dx + (x+y)\,dy$.`,
            pts: 1,
            corr: [
              { p: String.raw`$c_1(t) = (t,t)$ pour $t \in [0,1]$ : on a bien $c_1(0) = O$ et $c_1(1) = A$. Alors $x'(t) = 1$ et $y'(t) = 1$, donc $dx = dt$ et $dy = dt$.` },
              { f: String.raw`\int_{C_1} F\cdot ds = \int_0^1 \big(t \cdot t \cdot 1 + (t+t)\cdot 1\big)\,dt = \int_0^1 (t^2 + 2t)\,dt = \frac{1}{3} + 1 = \frac{4}{3}` },
            ],
            crit: String.raw`Paramétrisation orientée de $O$ vers $A$ (0,5), résultat $\frac{4}{3}$ (0,5).`,
          },
          {
            q: String.raw`Donne une paramétrisation de $C_2$, puis calcule $\int_{C_2} F\cdot ds$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$c_2(t) = (t, t^2)$ pour $t \in [0,1]$. Alors $x'(t) = 1$ et $y'(t) = 2t$, donc $dx = dt$ et $dy = 2t\,dt$.` },
              { f: String.raw`\int_{C_2} F\cdot ds = \int_0^1 \big(t \cdot t^2 \cdot 1 + (t + t^2)\cdot 2t\big)\,dt = \int_0^1 (3t^3 + 2t^2)\,dt = \frac{3}{4} + \frac{2}{3} = \frac{17}{12}` },
              { warn: String.raw`$dy$ n'est pas $dt$ : c'est $y'(t)\,dt = 2t\,dt$. Oublier ce facteur $2t$ est l'erreur la plus fréquente.` },
            ],
            crit: String.raw`$c_2(t) = (t,t^2)$ et $dy = 2t\,dt$ (0,5), intégrande $3t^3 + 2t^2$ (0,5), résultat $\frac{17}{12}$ (0,5).`,
          },
          {
            q: String.raw`Le champ $F$ dérive-t-il d'un potentiel sur $\mathbb{R}^2$ ? Justifie de deux façons : avec les deux questions précédentes, puis avec les dérivées partielles de $P$ et $Q$.`,
            pts: 1,
            corr: [
              { p: String.raw`Si $F$ était un gradient, sa circulation ne dépendrait que des extrémités du chemin. Or $C_1$ et $C_2$ vont tous les deux de $O$ à $A$ et donnent $\frac{4}{3}$ et $\frac{17}{12}$ : deux valeurs différentes. Donc $F$ ne dérive pas d'un potentiel.` },
              { p: String.raw`Par le test : $\frac{\partial P}{\partial y} = x$ et $\frac{\partial Q}{\partial x} = 1$. Ces dérivées ne sont pas égales, donc $F$ n'est pas un champ de gradient.` },
            ],
            crit: String.raw`Argument des deux chemins (0,5), test $\frac{\partial P}{\partial y} \ne \frac{\partial Q}{\partial x}$ (0,5).`,
          },
          {
            q: String.raw`On note $\Gamma = C_2 \vee C_1^-$ la courbe fermée obtenue en parcourant $C_2$ de $O$ à $A$, puis le segment de $A$ à $O$. Déduis des questions précédentes la valeur de $\int_\Gamma F\cdot ds$, puis retrouve-la avec le théorème de Green-Riemann.`,
            pts: 1.5,
            corr: [
              { f: String.raw`\int_\Gamma F\cdot ds = \int_{C_2} F\cdot ds + \int_{C_1^-} F\cdot ds = \int_{C_2} F\cdot ds - \int_{C_1} F\cdot ds = \frac{17}{12} - \frac{4}{3} = \frac{1}{12}` },
              { p: String.raw`$\Gamma$ est le bord du domaine $\Delta = \{(x,y),\ 0 \le x \le 1,\ x^2 \le y \le x\}$. On longe la parabole (en bas) vers la droite, puis on revient par le segment (en haut) : c'est le sens trigonométrique, $\Gamma$ est orientée positivement.` },
              { svg: FIG_PATHS(true), cap: String.raw`La courbe $\Gamma$ entoure $\Delta$ dans le sens trigonométrique.` },
              { f: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - x` },
              { f: String.raw`\int_\Gamma F\cdot ds = \iint_\Delta (1-x)\,dx\,dy = \int_0^1 (1-x)\left(\int_{x^2}^{x} dy\right)dx = \int_0^1 (x - 2x^2 + x^3)\,dx = \frac{1}{2} - \frac{2}{3} + \frac{1}{4} = \frac{1}{12}` },
              { warn: String.raw`Avant d'appliquer Green-Riemann, vérifie toujours le sens de parcours. Dans l'autre sens ($C_1$ puis $C_2^-$), on trouverait $-\frac{1}{12}$.` },
            ],
            crit: String.raw`Valeur $\frac{1}{12}$ par les propriétés de l'intégrale curviligne (0,5), $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - x$ avec l'orientation positive justifiée (0,5), intégrale double égale à $\frac{1}{12}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Champ de gradient dans l'espace`,
        from: String.raw`dans l'esprit des exercices supplémentaires 4 et 5 du chapitre 5`,
        enonce: [
          { p: String.raw`Soit $k$ un réel. On considère le champ de vecteurs de $\mathbb{R}^3$` },
          { f: String.raw`F(x,y,z) = \big(2xz + y^2,\ k\,xy + z,\ x^2 + y\big)` },
          { p: String.raw`On note $A(1,1,0)$ et $B(0,2,1)$.` },
        ],
        q: [
          {
            q: String.raw`Calcule $\mathrm{rot}\,F$. Pour quelle valeur de $k$ le champ $F$ dérive-t-il d'un potentiel sur $\mathbb{R}^3$ ?`,
            pts: 1,
            corr: [
              { p: String.raw`On note $P = 2xz + y^2$, $Q = k\,xy + z$ et $R = x^2 + y$.` },
              { f: String.raw`\mathrm{rot}\,F = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z} - \frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) = \big(1 - 1,\ 2x - 2x,\ ky - 2y\big) = \big(0,\ 0,\ (k-2)\,y\big)` },
              { p: String.raw`$\mathbb{R}^3$ est un ouvert étoilé : $F$ dérive d'un potentiel si et seulement si $\mathrm{rot}\,F = \vec 0$ en tout point, c'est-à-dire pour $k = 2$.` },
            ],
            crit: String.raw`Rotationnel $(0, 0, (k-2)y)$ (0,5), conclusion $k = 2$ (0,5).`,
          },
          {
            q: String.raw`Dans toute la suite, $k = 2$. Détermine un potentiel $f$ de $F$, c'est-à-dire une fonction telle que $\nabla f = F$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`On cherche $f$ telle que $\frac{\partial f}{\partial x} = 2xz + y^2$, $\frac{\partial f}{\partial y} = 2xy + z$ et $\frac{\partial f}{\partial z} = x^2 + y$.` },
              { list: [
                String.raw`On intègre la première égalité par rapport à $x$ : $f(x,y,z) = x^2z + xy^2 + g(y,z)$. La constante d'intégration dépend de $y$ et de $z$.`,
                String.raw`On dérive par rapport à $y$ : $2xy + \frac{\partial g}{\partial y} = 2xy + z$, donc $\frac{\partial g}{\partial y} = z$ et $g(y,z) = yz + h(z)$.`,
                String.raw`On dérive par rapport à $z$ : $x^2 + y + h'(z) = x^2 + y$, donc $h'(z) = 0$. On prend $h = 0$.`,
              ] },
              { f: String.raw`f(x,y,z) = x^2z + xy^2 + yz` },
              { p: String.raw`Contrôle : $\nabla f = (2xz + y^2,\ 2xy + z,\ x^2 + y) = F$.` },
              { warn: String.raw`Après avoir intégré en $x$, la constante d'intégration dépend encore de $y$ et de $z$. Si tu l'oublies, tu perds le terme $yz$.` },
            ],
            crit: String.raw`Intégration en $x$ avec une fonction $g(y,z)$ (0,5), identification de $g$ puis de $h$ (0,5), potentiel $f = x^2z + xy^2 + yz$ contrôlé (0,5).`,
          },
          {
            q: String.raw`Calcule la circulation de $F$ le long d'un chemin quelconque allant de $A$ à $B$. Que vaut la circulation de $F$ le long d'une courbe fermée ?`,
            pts: 1,
            corr: [
              { f: String.raw`\int_C F\cdot ds = f(B) - f(A) = f(0,2,1) - f(1,1,0) = (0 + 0 + 2) - (0 + 1 + 0) = 1` },
              { p: String.raw`Le résultat ne dépend pas du chemin suivi. Sur une courbe fermée, l'origine et l'extrémité sont confondues : la circulation vaut $0$.` },
              { warn: String.raw`C'est $f(\text{arrivée}) - f(\text{départ})$, dans cet ordre. Inverser donne $-1$.` },
            ],
            crit: String.raw`$f(B) - f(A) = 1$ (0,5), circulation nulle sur une courbe fermée (0,5).`,
          },
          {
            q: String.raw`Retrouve la valeur de la question précédente par un calcul direct le long du segment allant de $A$ à $B$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$c(t) = A + t\,(B-A) = (1-t,\ 1+t,\ t)$ pour $t \in [0,1]$, donc $c'(t) = (-1,\ 1,\ 1)$ : $dx = -dt$, $dy = dt$, $dz = dt$.` },
              { list: [
                String.raw`$P(c(t)) = 2(1-t)\,t + (1+t)^2 = 1 + 4t - t^2$`,
                String.raw`$Q(c(t)) = 2(1-t)(1+t) + t = 2 + t - 2t^2$`,
                String.raw`$R(c(t)) = (1-t)^2 + (1+t) = 2 - t + t^2$`,
              ] },
              { f: String.raw`\int_C F\cdot ds = \int_0^1 \big(-(1 + 4t - t^2) + (2 + t - 2t^2) + (2 - t + t^2)\big)\,dt = \int_0^1 (3 - 4t)\,dt = 3 - 2 = 1` },
              { warn: String.raw`Le signe de $dx = -dt$ s'oublie facilement. Remplace d'abord $x$, $y$, $z$ dans $P$, $Q$, $R$, puis multiplie par $x'(t)$, $y'(t)$, $z'(t)$.` },
            ],
            crit: String.raw`Paramétrisation du segment et $c'(t)$ (0,5), intégrande $3 - 4t$ (0,5), résultat $1$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Green-Riemann : cercle, demi-disque et calcul d'aire`,
        from: String.raw`dans l'esprit de l'exercice 3 du chapitre 5 et des exercices supplémentaires 6, 7 et 8`,
        enonce: [
          { p: String.raw`Les trois parties sont indépendantes.` },
          { p: String.raw`Partie A. $C$ est le cercle d'équation $x^2+y^2 = 4$, parcouru une fois dans le sens des aiguilles d'une montre.` },
          { p: String.raw`Partie B. On considère le champ $G(x,y) = (y^2 + 1,\ 3xy)$. $C_1$ est le demi-cercle d'équation $x^2+y^2 = 4$, $y \ge 0$, parcouru de $(2,0)$ à $(-2,0)$. $C_2$ est le segment allant de $(-2,0)$ à $(2,0)$. On note $\Gamma = C_1 \vee C_2$.` },
          { p: String.raw`Partie C. $L$ est la courbe fermée paramétrée par $c(t) = (t^2 - 1,\ t^3 - t)$ pour $t \in [-1,1]$. On admet qu'elle ne se recoupe pas et qu'elle est parcourue dans le sens positif.` },
          { svg: FIG_B, cap: String.raw`À gauche, la courbe $\Gamma = C_1 \vee C_2$ de la partie B. À droite, la boucle $L$ de la partie C.` },
        ],
        q: [
          {
            q: String.raw`Partie A. Calcule $\int_C (e^x - x^2y)\,dx + (xy^2 + \sin y)\,dy$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`La courbe est fermée et $P = e^x - x^2y$, $Q = xy^2 + \sin y$ sont de classe $C^1$ sur $\mathbb{R}^2$ : on applique Green-Riemann sur le disque $\Delta$ de centre $O$ et de rayon $2$.` },
              { f: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = y^2 - (-x^2) = x^2 + y^2` },
              { p: String.raw`Pour le bord orienté positivement, on passe en polaires :` },
              { f: String.raw`\iint_\Delta (x^2+y^2)\,dx\,dy = \int_0^{2\pi}d\theta \times \int_0^2 r^2 \cdot r\,dr = 2\pi \times \frac{16}{4} = 8\pi` },
              { p: String.raw`$C$ est parcouru dans le sens des aiguilles d'une montre, c'est-à-dire le sens négatif : on change le signe.` },
              { f: String.raw`\int_C (e^x - x^2y)\,dx + (xy^2 + \sin y)\,dy = -8\pi` },
              { warn: String.raw`Dans le disque, $x^2+y^2$ vaut $r^2$ et pas $4$ : il ne vaut $4$ que sur le bord. Remarque aussi que le calcul direct serait impraticable à cause de $e^x$ et de $\sin y$ : ces termes disparaissent dans Green-Riemann.` },
            ],
            crit: String.raw`$\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = x^2+y^2$ (0,5), intégrale double $8\pi$ en polaires (0,5), signe moins pour le sens horaire (0,5).`,
          },
          {
            q: String.raw`Partie B. Calcule $\int_\Gamma G\cdot ds$ à l'aide du théorème de Green-Riemann.`,
            pts: 2,
            corr: [
              { p: String.raw`$\Gamma$ est le bord du demi-disque $\Delta = \{(x,y),\ x^2+y^2 \le 4,\ y \ge 0\}$. On parcourt le demi-cercle de droite à gauche par le haut, puis on revient par le diamètre : c'est le sens trigonométrique, $\Gamma$ est orientée positivement.` },
              { p: String.raw`Avec $P = y^2 + 1$ et $Q = 3xy$ :` },
              { f: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 3y - 2y = y` },
              { p: String.raw`En polaires, $\Delta$ se décrit par $0 \le r \le 2$ et $0 \le \theta \le \pi$, et $y = r\sin\theta$ :` },
              { f: String.raw`\int_\Gamma G\cdot ds = \iint_\Delta y\,dx\,dy = \int_0^2 r^2\,dr \times \int_0^\pi \sin\theta\,d\theta = \frac{8}{3} \times 2 = \frac{16}{3}` },
              { warn: String.raw`C'est $\frac{\partial Q}{\partial x}$ moins $\frac{\partial P}{\partial y}$, dans cet ordre : inverser donne $-\frac{16}{3}$. Et pour le demi-disque supérieur, $\theta$ s'arrête à $\pi$.` },
            ],
            crit: String.raw`Orientation positive justifiée (0,5), $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = y$ (0,5), passage en polaires avec $\theta \in [0,\pi]$ et le jacobien (0,5), résultat $\frac{16}{3}$ (0,5).`,
          },
          {
            q: String.raw`Partie B. Calcule directement $\int_{C_2} G\cdot ds$, puis déduis-en $\int_{C_1} G\cdot ds$ sans paramétrer le demi-cercle.`,
            pts: 1.5,
            corr: [
              { p: String.raw`Sur $C_2$ : $c_2(t) = (t, 0)$ pour $t \in [-2,2]$. Donc $y = 0$, $dy = 0$ et $dx = dt$.` },
              { f: String.raw`\int_{C_2} G\cdot ds = \int_{-2}^{2} (0^2 + 1)\,dt = 4` },
              { p: String.raw`Par juxtaposition, $\int_\Gamma G\cdot ds = \int_{C_1} G\cdot ds + \int_{C_2} G\cdot ds$, donc` },
              { f: String.raw`\int_{C_1} G\cdot ds = \frac{16}{3} - 4 = \frac{4}{3}` },
              { p: String.raw`Contrôle par le calcul direct : avec $c_1(t) = (2\cos t, 2\sin t)$, $t \in [0,\pi]$, l'intégrande vaut $-8\sin^3 t - 2\sin t + 24\cos^2 t\sin t$, et son intégrale sur $[0,\pi]$ vaut $-\frac{32}{3} - 4 + 16 = \frac{4}{3}$.` },
              { warn: String.raw`Green-Riemann ne s'applique qu'à une courbe fermée. Pour une courbe ouverte comme $C_1$, on la ferme avec un morceau simple (ici le diamètre), puis on retire la contribution de ce morceau.` },
            ],
            crit: String.raw`$\int_{C_2} G\cdot ds = 4$ (0,5), relation de juxtaposition (0,5), $\int_{C_1} G\cdot ds = \frac{4}{3}$ (0,5).`,
          },
          {
            q: String.raw`Partie C. Vérifie que $L$ est bien une courbe fermée, puis calcule l'aire du domaine $D$ qu'elle délimite à l'aide de la formule $\text{Aire}(D) = \int_{\partial D} x\,dy$.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$c(-1) = (0,0)$ et $c(1) = (0,0)$ : l'origine et l'extrémité coïncident, la courbe est fermée.` },
              { p: String.raw`La formule vient de Green-Riemann avec $P = 0$ et $Q = x$, pour lesquels $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1$. Ici $x(t) = t^2 - 1$ et $y'(t) = 3t^2 - 1$ :` },
              { f: String.raw`\text{Aire}(D) = \int_{-1}^{1} (t^2-1)(3t^2-1)\,dt = \int_{-1}^{1} (3t^4 - 4t^2 + 1)\,dt = 2\left(\frac{3}{5} - \frac{4}{3} + 1\right) = \frac{8}{15}` },
              { p: String.raw`Le résultat est positif : c'est cohérent avec une courbe orientée positivement.` },
              { warn: String.raw`$dy$ vaut $y'(t)\,dt$, pas $dt$. Et si tu trouves une aire négative, c'est que la courbe est parcourue dans le sens horaire : l'aire est alors l'opposé de ton résultat.` },
            ],
            crit: String.raw`Courbe fermée car $c(-1) = c(1)$ (0,5), intégrale $\int_{-1}^{1}(t^2-1)(3t^2-1)\,dt$ posée (0,5), résultat $\frac{8}{15}$ (0,5).`,
          },
        ],
      },
      {
        t: String.raw`Un champ qui n'est pas défini à l'origine`,
        from: String.raw`dans l'esprit de l'exercice 3 d) du chapitre 5`,
        enonce: [
          { p: String.raw`Pour $(x,y) \ne (0,0)$, on pose` },
          { f: String.raw`P(x,y) = \frac{x + 2y}{x^2+y^2} \qquad\qquad Q(x,y) = \frac{y - 2x}{x^2+y^2}` },
          { p: String.raw`$C$ est le cercle de centre $O$ et de rayon $3$, parcouru une fois dans le sens direct.` },
        ],
        q: [
          {
            q: String.raw`Montre que $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$ en tout point différent de l'origine.`,
            pts: 1,
            corr: [
              { f: String.raw`\frac{\partial P}{\partial y} = \frac{2(x^2+y^2) - (x+2y)\cdot 2y}{(x^2+y^2)^2} = \frac{2x^2 - 2xy - 2y^2}{(x^2+y^2)^2}` },
              { f: String.raw`\frac{\partial Q}{\partial x} = \frac{-2(x^2+y^2) - (y-2x)\cdot 2x}{(x^2+y^2)^2} = \frac{2x^2 - 2xy - 2y^2}{(x^2+y^2)^2}` },
              { p: String.raw`Les deux dérivées sont égales partout où elles existent, c'est-à-dire hors de l'origine.` },
            ],
            crit: String.raw`$\frac{\partial P}{\partial y}$ correcte (0,5), $\frac{\partial Q}{\partial x}$ correcte et égalité constatée (0,5).`,
          },
          {
            q: String.raw`Calcule $\int_C P\,dx + Q\,dy$ par un calcul direct.`,
            pts: 1.5,
            corr: [
              { p: String.raw`$c(t) = (3\cos t, 3\sin t)$ pour $t \in [0,2\pi]$ : $dx = -3\sin t\,dt$, $dy = 3\cos t\,dt$, et sur le cercle $x^2+y^2 = 9$.` },
              { f: String.raw`P\,x'(t) + Q\,y'(t) = \frac{(3\cos t + 6\sin t)(-3\sin t) + (3\sin t - 6\cos t)(3\cos t)}{9} = \frac{-18\sin^2 t - 18\cos^2 t}{9} = -2` },
              { f: String.raw`\int_C P\,dx + Q\,dy = \int_0^{2\pi} (-2)\,dt = -4\pi` },
              { p: String.raw`Les termes en $\cos t\sin t$ se compensent : il ne reste que $-18(\sin^2 t + \cos^2 t)$ au numérateur.` },
            ],
            crit: String.raw`Paramétrisation avec $dx$ et $dy$ (0,5), intégrande simplifiée en $-2$ (0,5), résultat $-4\pi$ (0,5).`,
          },
          {
            q: String.raw`Un camarade affirme : « D'après la première question, Green-Riemann donne l'intégrale double de $0$, donc l'intégrale sur $C$ est nulle. » Où est son erreur ? Le champ $(P,Q)$ dérive-t-il d'un potentiel sur le plan privé de l'origine ?`,
            pts: 1,
            corr: [
              { p: String.raw`Green-Riemann demande que $P$ et $Q$ soient de classe $C^1$ sur tout le domaine $\Delta$ limité par la courbe. Ici $\Delta$ est le disque de rayon $3$ : il contient l'origine, où $P$ et $Q$ ne sont même pas définis. Le théorème ne s'applique pas.` },
              { svg: FIG_HOLE, cap: String.raw`Le disque limité par $C$ contient le point où le champ n'est pas défini.` },
              { p: String.raw`Le champ ne dérive pas d'un potentiel sur le plan privé de l'origine : sinon sa circulation serait nulle sur toute courbe fermée, or elle vaut $-4\pi$ sur $C$. L'égalité $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$ ne suffit que sur un domaine sans trou (un ouvert étoilé).` },
              { warn: String.raw`Avant d'utiliser Green-Riemann ou de conclure à l'existence d'un potentiel, regarde si $P$ et $Q$ ont un dénominateur qui s'annule à l'intérieur de la courbe.` },
            ],
            crit: String.raw`Hypothèse de classe $C^1$ non vérifiée en $O$, qui est dans le disque (0,5), pas de potentiel car la circulation sur une courbe fermée n'est pas nulle (0,5).`,
          },
        ],
      },
    ],
    cles: {
      doc: 'an-td',
      items: [
        { ref: String.raw`Exercice 1`, find: 'Exercice 1: Soit', page: 13, lvl: 1,
          why: String.raw`Tu sais mener le calcul direct d'une intégrale curviligne en dimension 3 sur trois paramétrisations différentes, et contrôler avec le potentiel.` },
        { ref: String.raw`Exercice 4`, find: 'Exercice 4: Evaluer', page: 13, lvl: 1,
          why: String.raw`Tu sais paramétrer un cercle, juxtaposer des arcs ou des segments, et repérer les champs de gradient pour éviter le calcul.` },
        { ref: String.raw`Exercice 3`, find: 'Exercice 3: Calculer', page: 13, lvl: 2,
          why: String.raw`Tu sais appliquer Green-Riemann sur un disque, un disque décentré et une lentille, fermer une demi-ellipse, gérer le sens de parcours et voir le piège du champ non défini en $O$.` },
        { ref: String.raw`Exercice 5 (feuille supplémentaire)`, doc: 'an-sup5', find: 'Exercice 5 : Soit le champ de vecteurs', page: 1, lvl: 2,
          why: String.raw`Tu sais trouver le paramètre qui annule le rotationnel, construire le potentiel en dimension 3 et en déduire un travail.` },
        { ref: String.raw`Exercice 8 (feuille supplémentaire)`, doc: 'an-sup5', find: 'Exercice 8 : Calculer', page: 1, lvl: 3,
          why: String.raw`Tu sais calculer une aire par une intégrale curviligne sur une boucle paramétrée, en trouvant toi-même les bornes du paramètre.` },
      ],
    },
  },
};

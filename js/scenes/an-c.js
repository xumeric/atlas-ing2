// Scènes Analyse 3, chapitres 6 et 7 : intégrales de surface (flux, Stokes, Green-Ostrogradsky) et optimisation.
import { THREE, cloud, rnd } from '../engine.js';
import { tex } from '../ui.js';
import { C, fx, add, mul, len, unit } from './em-a.js';

const AN = '#c9a8ff'; // couleur de la matière
const T = (s) => tex(s);
const { PI, sin, cos, sqrt, abs, hypot } = Math;
const TAU = 2 * PI;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nx = (x, d = 2) => fx(x, d).replace(',', '{,}'); // nombre français dans une formule
const vx = (v, d = 2) => `(${v.map((x) => nx(x, d)).join('\\,;\\,')})`;
const arc = (fn, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => fn(a0 + (a1 - a0) * i / n));
const hash = (i) => { const x = sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
const rng = (seed = 7) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const COL = { pos: new THREE.Color(C.pos), neg: new THREE.Color(C.neg), dim: new THREE.Color(C.dim) };
/** Couleur d'un point selon le signe et la taille de val (rose > 0, bleu < 0). */
const signCol = (val, mx) => { const c = abs(val) < 1e-9 * (mx || 1) ? COL.dim : val > 0 ? COL.pos : COL.neg, k = 0.25 + 0.75 * sqrt(Math.min(1, abs(val) / (mx || 1))); return [c.r * k, c.g * k, c.b * k]; };

// Quadrature de Gauss-Legendre à 3 points, composite (exacte pour les polynômes de degré 5 par morceau).
const G3 = [[-sqrt(0.6), 5 / 9], [0, 8 / 9], [sqrt(0.6), 5 / 9]];
function gl(f, a, b, n = 12) {
  let s = 0;
  const h = (b - a) / n;
  for (let i = 0; i < n; i++) { const m = a + (i + 0.5) * h; for (const [x, w] of G3) s += w * f(m + x * h / 2); }
  return s * h / 2;
}
const lim = (c, u) => (typeof c === 'function' ? c(u) : c);
const gl2 = (f, a, b, c, d, n = 12, m = 12) => gl((u) => gl((v) => f(u, v), lim(c, u), lim(d, u), m), a, b, n);

/** Zéros de h sur [a, b] : changements de signe puis dichotomie. */
function zeros(h, a, b, n = 720) {
  const out = [];
  let x0 = a + (b - a) * 0.37 / n, h0 = h(x0);
  for (let i = 1; i <= n; i++) {
    const x1 = a + (b - a) * (i + 0.37) / n, h1 = h(x1);
    if (h0 * h1 < 0) {
      let lo = x0, hi = x1, hl = h0;
      for (let k = 0; k < 48; k++) { const m = (lo + hi) / 2, hm = h(m); if (hl * hm <= 0) hi = m; else { lo = m; hl = hm; } }
      out.push((lo + hi) / 2);
    }
    x0 = x1; h0 = h1;
  }
  return out;
}

/** Points d'une surface paramétrée, répartis uniformément en aire. S : { u:[a,b], vlo(u), vhi(u), psi, tu, tv }. */
function sample(S, nu, nv) {
  const list = [];
  let mw = 0, maxN = 0;
  for (let i = 0; i < nu; i++) {
    const u = S.u[0] + (S.u[1] - S.u[0]) * (i + 0.5) / nu, lo = S.vlo(u), hi = S.vhi(u);
    for (let j = 0; j < nv; j++) {
      const v = lo + (hi - lo) * (j + 0.5) / nv, n = cross(S.tu(u, v), S.tv(u, v)), ln = len(n), w = ln * (hi - lo);
      mw = Math.max(mw, w); maxN = Math.max(maxN, ln);
      list.push({ u, v, n, w });
    }
  }
  const pts = list.filter((q, i) => hash(i) < q.w / (mw || 1));
  pts.forEach((q) => { q.p = S.psi(q.u, q.v); });
  return { pts, maxN };
}

function axes3(stage, o, L) {
  [[L, 0, 0], [0, L, 0], [0, 0, L]].forEach((e, i) => {
    stage.line([o, add(o, e)], { opacity: 0.26 });
    stage.label('xyz'[i], add(o, mul(e, 1.06)), { cls: 'axis' });
  });
}

// Surfaces du cours
const cylS = { psi: (u, v) => [2 * cos(u), 2 * sin(u), v], tu: (u) => [-2 * sin(u), 2 * cos(u), 0], tv: () => [0, 0, 1] };
const sphS = (R) => ({
  psi: (u, v) => [R * cos(u) * sin(v), R * sin(u) * sin(v), R * cos(v)],
  tu: (u, v) => [-R * sin(u) * sin(v), R * cos(u) * sin(v), 0],
  tv: (u, v) => [R * cos(u) * cos(v), R * sin(u) * cos(v), -R * sin(v)],
});

// ============================================================================
const PAR = {
  cyl: {
    opt: 'Cylindre du cours (θ, z)', ul: 'θ', vl: 'z', un: String.raw`\theta`, vn: 'z',
    ptex: String.raw`\Psi(\theta,z)=(2\cos\theta,\,2\sin\theta,\,z)`, dtex: String.raw`[0,2\pi]\times[0,3]`,
    u: [0, TAU], v: [0, 3], sc: 1.3, c: [0, 0, 1.5], maxT: 2, ...cylS,
    out: (p) => [p[0], p[1], 0], area: 12 * PI, atex: String.raw`12\pi`,
    note: String.raw`$T_\theta\wedge T_z=(2\cos\theta,\,2\sin\theta,\,0)$ : norme 2 partout, la surface est régulière.`,
  },
  sph: {
    opt: 'Sphère de rayon 3 (θ, φ)', ul: 'θ', vl: 'φ', un: String.raw`\theta`, vn: String.raw`\varphi`,
    ptex: String.raw`\Psi(\theta,\varphi)=(3\cos\theta\sin\varphi,\,3\sin\theta\sin\varphi,\,3\cos\varphi)`, dtex: String.raw`[0,2\pi]\times[0,\pi]`,
    u: [0, TAU], v: [0, PI], sc: 1, c: [0, 0, 0], maxT: 3, ...sphS(3),
    out: (p) => p, area: 36 * PI, atex: String.raw`36\pi`,
    note: String.raw`Piège : dans cet ordre, $T_\theta\wedge T_\varphi=-3\sin\varphi\,\overrightarrow{OM}$ est rentrant. Il s'annule aux pôles : S n'y est pas régulière.`,
  },
  tore: {
    opt: 'Tore du cours (θ, φ)', ul: 'θ', vl: 'φ', un: String.raw`\theta`, vn: String.raw`\varphi`,
    ptex: String.raw`\Psi(\theta,\varphi)=((1+\cos\varphi)\cos\theta,\,(1+\cos\varphi)\sin\theta,\,\sin\varphi)`, dtex: String.raw`[0,2\pi]\times[0,2\pi]`,
    u: [0, TAU], v: [0, TAU], sc: 2, c: [0, 0, 0], maxT: 2,
    psi: (u, v) => [(1 + cos(v)) * cos(u), (1 + cos(v)) * sin(u), sin(v)],
    tu: (u, v) => [-(1 + cos(v)) * sin(u), (1 + cos(v)) * cos(u), 0],
    tv: (u, v) => [-sin(v) * cos(u), -sin(v) * sin(u), cos(v)],
    out: (p) => { const r = hypot(p[0], p[1]) || 1; return [p[0] - p[0] / r, p[1] - p[1] / r, p[2]]; }, area: 4 * PI * PI, atex: String.raw`4\pi^2`,
    note: String.raw`$T_\theta\wedge T_\varphi=(1+\cos\varphi)\,(\cos\theta\cos\varphi,\,\sin\theta\cos\varphi,\,\sin\varphi)$ : sortant, nul seulement au centre ($\varphi=\pi$).`,
  },
  demi: {
    opt: 'Demi-cylindre y² + z² = 16 (x, θ)', ul: 'x', vl: 'θ', un: 'x', vn: String.raw`\theta`,
    ptex: String.raw`\Psi(x,\theta)=(x,\,4\cos\theta,\,4\sin\theta)`, dtex: String.raw`[-2,4]\times[0,\pi]`,
    u: [-2, 4], v: [0, PI], sc: 0.8, c: [1, 0, 1.6], maxT: 4,
    psi: (u, v) => [u, 4 * cos(v), 4 * sin(v)], tu: () => [1, 0, 0], tv: (u, v) => [0, -4 * sin(v), 4 * cos(v)],
    out: (p) => [0, p[1], p[2]], area: 24 * PI, atex: String.raw`24\pi`,
    note: String.raw`Piège : $T_x\wedge T_\theta=(0,\,-4\cos\theta,\,-4\sin\theta)$ est rentrant. Pour la normale sortante demandée, prends l'opposé (ou $T_\theta\wedge T_x$).`,
  },
};
const param = {
  id: 'an-param', chapters: ['an-6'], title: 'Surface paramétrée : tangents et normale',
  intro: "Une surface, c'est deux paramètres. En M, les vecteurs tangents suivent les deux courbes coordonnées. Leur produit vectoriel est normal à S et sa norme donne l'aire du petit morceau jaune. Déplace M, puis réduis le morceau.",
  view: { r: 16.5, th: 1.1, ph: -0.75 },
  controls: [
    { id: 'surf', type: 'select', label: 'Surface', options: Object.entries(PAR).map(([k, s]) => [k, s.opt]), value: 'sph' },
    { id: 'a', label: (P) => `Position de M selon ${PAR[P.surf].ul}`, min: 0, max: 1, step: 0.01, value: 0.9 },
    { id: 'b', label: (P) => `Position de M selon ${PAR[P.surf].vl}`, min: 0, max: 1, step: 0.01, value: 0.3 },
    { id: 'd', label: 'Taille du morceau (du = dv)', min: 0.05, max: 0.6, step: 0.05, value: 0.4 },
  ],
  build(stage, P) {
    const S0 = PAR[P.surf], S = { ...S0, vlo: () => S0.v[0], vhi: () => S0.v[1] }, d = P.d;
    const W = (p) => [(p[0] - S.c[0]) * S.sc, (p[1] - S.c[1]) * S.sc, (p[2] - S.c[2]) * S.sc];
    const u = S.u[0] + P.a * (S.u[1] - S.u[0] - d), v = S.v[0] + P.b * (S.v[1] - S.v[0] - d);
    axes3(stage, W([0, 0, 0]), 4.2 + (P.surf === 'cyl' ? 1.6 : 0));
    const { pts, maxN } = sample(S, 110, 64);
    stage.points(pts.map((q) => W(q.p)), { color: AN, size: 0.07, opacity: 0.55 });
    // Les deux courbes coordonnées qui passent par M
    stage.line(arc((t) => W(S.psi(t, v)), S.u[0], S.u[1], 140), { color: C.pos, opacity: 0.7 });
    stage.line(arc((t) => W(S.psi(u, t)), S.v[0], S.v[1], 140), { color: C.B, opacity: 0.7 });
    // Morceau de surface : image de [u, u+du] x [v, v+dv]
    const patch = [];
    for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) patch.push(W(S.psi(u + d * i / 12, v + d * j / 12)));
    stage.points(patch, { color: C.sun, size: 0.075, opacity: 0.9 });
    stage.line([...arc((t) => W(S.psi(t, v)), u, u + d, 16), ...arc((t) => W(S.psi(u + d, t)), v, v + d, 16), ...arc((t) => W(S.psi(t, v + d)), u + d, u, 16), ...arc((t) => W(S.psi(u, t)), v + d, v, 16)], { color: C.sun, opacity: 0.9 });
    const M = S.psi(u, v), Tu = S.tu(u, v), Tv = S.tv(u, v), n = cross(Tu, Tv), nn = len(n), Wm = W(M);
    // Parallélogramme porté par Tu du et Tv dv
    const eu = mul(Tu, d * S.sc), ev = mul(Tv, d * S.sc);
    stage.line([Wm, add(Wm, eu), add(add(Wm, eu), ev), add(Wm, ev)], { color: C.white, opacity: 0.75, closed: true });
    const ak = 1.7 / S.maxT, au = mul(Tu, ak), av = mul(Tv, ak), an = mul(unit(n), nn < 1e-9 ? 0 : 2.1 * nn / maxN);
    stage.arrow(Wm, au, { color: C.pos, width: 0.04 });
    stage.arrow(Wm, av, { color: C.B, width: 0.04 });
    stage.arrow(Wm, an, { color: C.sun, width: 0.045 });
    stage.points([Wm], { color: C.white, size: 0.5 });
    stage.label('M', Wm, { dx: -14, dy: 14 });
    if (len(au) > 0.25) stage.label(T(`T_{${S.un}}`), add(Wm, mul(au, 1.18)), { color: C.pos });
    if (len(av) > 0.25) stage.label(T(`T_{${S.vn}}`), add(Wm, mul(av, 1.18)), { color: C.B });
    if (len(an) > 0.25) stage.label(T(`T_{${S.un}}\\wedge T_{${S.vn}}`), add(Wm, mul(an, 1.15)), { color: C.sun, dy: -10 });
    const sOut = dot(n, S.out(M)), sens = nn < 1e-9 ? 'nul : S n\'est pas régulière en ce point' : sOut > 0 ? 'sortant' : 'rentrant';
    const aPatch = gl2((p, q) => len(cross(S.tu(p, q), S.tv(p, q))), u, u + d, v, v + d, 4, 4), aPar = nn * d * d;
    const aTot = gl2((p, q) => len(cross(S.tu(p, q), S.tv(p, q))), S.u[0], S.u[1], S.v[0], S.v[1], 24, 24);
    const ec = aPatch > 1e-9 ? 100 * abs(aPar - aPatch) / aPatch : 0;
    return { info: [
      { k: 'Paramétrisation', v: `$${S.ptex}$ sur $D=${S.dtex}$. Ici $${S.un}=${nx(u)}$, $${S.vn}=${nx(v)}$.` },
      { k: 'Vecteurs tangents en M', v: `$T_{${S.un}}=${vx(Tu)}$, $T_{${S.vn}}=${vx(Tv)}$` },
      { k: 'Vecteur normal', v: `$T_{${S.un}}\\wedge T_{${S.vn}}=${vx(n)}$, de norme $${nx(nn)}$ : ${sens}. ${S.note}` },
      { k: 'Élément d\'aire', v: `Morceau jaune : aire $${nx(aPatch, 3)}$. Parallélogramme $\\|T_{${S.un}}\\wedge T_{${S.vn}}\\|\\,d${S.un}\\,d${S.vn}=${nx(aPar, 3)}$, écart $${nx(ec, 1)}\\,\\%$. ${nn < 1e-9 ? 'En ce point le parallélogramme est aplati.' : 'Réduis le morceau : l\'écart tend vers 0.'}` },
      { k: 'Aire de S', v: `$\\iint_D\\|T_{${S.un}}\\wedge T_{${S.vn}}\\|\\,d${S.un}\\,d${S.vn}=${nx(aTot, 3)}$ (calcul numérique). Valeur exacte : $${S.atex}\\approx${nx(S.area, 3)}$.` },
    ] };
  },
};

// ============================================================================
const FLX = {
  cyl: {
    opt: 'Cours : cylindre, F = (x, 0, y)', F: (x, y) => [x, 0, y], ftex: String.raw`F(x,y,z)=(x,\,0,\,y)`,
    un: String.raw`\theta`, vn: 'z', ul: 'θ', vl: 'z', ptex: String.raw`\Psi(\theta,z)=(2\cos\theta,\,2\sin\theta,\,z)`, ntex: String.raw`T_\theta\wedge T_z=(2\cos\theta,\,2\sin\theta,\,0)`,
    u: [0, TAU], vlo: () => 0, vhi: () => 3, ...cylS, sc: 1.3, c: [0, 0, 1.5], dir: ['sortante', 'rentrante'], exact: 12 * PI, etex: String.raw`12\pi`, itex: String.raw`4\cos^2\theta`,
  },
  plan: {
    opt: 'TD ex. 1 : plan, F = (0, z, z)', F: (x, y, z) => [0, z, z], ftex: String.raw`F(x,y,z)=(0,\,z,\,z)`,
    un: 'x', vn: 'y', ul: 'x', vl: 'y', ptex: String.raw`\Psi(x,y)=(x,\,y,\,6-3x-2y)`, ntex: String.raw`T_x\wedge T_y=(3,\,2,\,1)`,
    u: [0, 2], vlo: () => 0, vhi: (u) => 3 - 1.5 * u, psi: (u, v) => [u, v, 6 - 3 * u - 2 * v], tu: () => [1, 0, -3], tv: () => [0, 1, -2],
    sc: 1, c: [0.7, 1, 2.6], dir: ['vers le haut', 'vers le bas'], exact: 18, etex: '18', itex: String.raw`3\,(6-3x-2y)`,
  },
  cone: {
    opt: 'TD ex. 2 : cône, F = (y, −x, x²)', F: (x, y) => [y, -x, x * x], ftex: String.raw`F(x,y,z)=(y,\,-x,\,x^2)`,
    un: 'r', vn: String.raw`\theta`, ul: 'r', vl: 'θ', ptex: String.raw`\Psi(r,\theta)=(r\cos\theta,\,r\sin\theta,\,r)`, ntex: String.raw`T_r\wedge T_\theta=(-r\cos\theta,\,-r\sin\theta,\,r)`,
    u: [0, 1], vlo: () => 0, vhi: () => TAU, psi: (u, v) => [u * cos(v), u * sin(v), u], tu: (u, v) => [cos(v), sin(v), 1], tv: (u, v) => [-u * sin(v), u * cos(v), 0],
    sc: 3.2, c: [0, 0, 0.55], dir: ['vers le haut (côté axe)', 'vers le bas (côté extérieur)'], exact: PI / 4, etex: String.raw`\dfrac{\pi}{4}`, itex: String.raw`r^3\cos^2\theta`,
  },
  hemi: {
    opt: 'Exo sup. 1 : hémisphère, F = (y, −x, 2z)', F: (x, y, z) => [y, -x, 2 * z], ftex: String.raw`F(x,y,z)=(y,\,-x,\,2z)`,
    un: String.raw`\theta`, vn: String.raw`\varphi`, ul: 'θ', vl: 'φ', ptex: String.raw`\Psi(\theta,\varphi)=(2\cos\theta\sin\varphi,\,2\sin\theta\sin\varphi,\,2\cos\varphi)`, ntex: String.raw`T_\theta\wedge T_\varphi=-2\sin\varphi\,\overrightarrow{OM}`,
    u: [0, TAU], vlo: () => 0, vhi: () => PI / 2, ...sphS(2), sc: 1.5, c: [0, 0, 0.8], dir: ['rentrante, donc vers le bas', 'sortante, donc vers le haut'], exact: -32 * PI / 3, etex: String.raw`-\dfrac{32\pi}{3}`, itex: String.raw`-16\sin\varphi\cos^2\varphi`,
  },
};
const flux = {
  id: 'an-flux', chapters: ['an-6'], title: 'Flux d\'un champ à travers une surface',
  intro: "Les particules suivent le champ F. La surface est rose là où F la traverse dans le sens de la normale choisie, bleue là où il la traverse à contresens. Le flux est le bilan. Déplace M, puis change l'orientation.",
  view: { r: 17, th: 1.1, ph: -0.75 },
  controls: [
    { id: 'cas', type: 'select', label: 'Surface et champ', options: Object.entries(FLX).map(([k, s]) => [k, s.opt]), value: 'cyl' },
    { id: 'or', type: 'select', label: 'Orientation', options: [['p', 'S⁺ : normale Tu ∧ Tv'], ['m', 'S⁻ : normale opposée']], value: 'p' },
    { id: 'a', label: (P) => `Position de M selon ${FLX[P.cas].ul}`, min: 0, max: 1, step: 0.01, value: 0.78 },
    { id: 'b', label: (P) => `Position de M selon ${FLX[P.cas].vl}`, min: 0, max: 1, step: 0.01, value: 0.6 },
  ],
  build(stage, P) {
    const S = FLX[P.cas], sg = P.or === 'p' ? 1 : -1;
    const W = (p) => [(p[0] - S.c[0]) * S.sc, (p[1] - S.c[1]) * S.sc, (p[2] - S.c[2]) * S.sc];
    const Fd = (p, o) => { const f = S.F(p[0] / S.sc + S.c[0], p[1] / S.sc + S.c[1], p[2] / S.sc + S.c[2]); o[0] = f[0]; o[1] = f[1]; o[2] = f[2]; };
    stage.flow({ n: 480, spawn: () => [rnd(-4.2, 4.2), rnd(-4.2, 4.2), rnd(-3.4, 3.4)], field: Fd, speed: 1.1, life: 4, color: AN, size: 0.1, alive: (p) => abs(p[0]) < 4.8 && abs(p[1]) < 4.8 && abs(p[2]) < 4 });
    axes3(stage, W([0, 0, 0]), 1.6);
    const { pts } = sample(S, 110, 60);
    const fn = pts.map((q) => { const l = len(q.n); return l > 1e-9 ? sg * dot(S.F(...q.p), q.n) / l : 0; }), mx = Math.max(1e-9, ...fn.map(abs)), maxF = Math.max(1e-9, ...pts.map((q) => len(S.F(...q.p))));
    stage.points(pts.map((q) => W(q.p)), { colors: pts.map((q, i) => signCol(fn[i], mx)), size: 0.085 });
    // Quelques normales pour lire l'orientation
    const stepN = Math.max(1, Math.floor(pts.length / 11));
    for (let i = Math.floor(stepN / 2); i < pts.length; i += stepN) stage.arrow(W(pts[i].p), mul(unit(pts[i].n), sg * 0.55), { color: C.white, width: 0.018, opacity: 0.55 });
    // Le point M
    const u = S.u[0] + P.a * (S.u[1] - S.u[0]), v = S.vlo(u) + P.b * (S.vhi(u) - S.vlo(u));
    const M = S.psi(u, v), n = mul(cross(S.tu(u, v), S.tv(u, v)), sg), nn = len(n), F = S.F(...M), Wm = W(M), reg = nn > 1e-9;
    const aF = mul(F, 2.3 / maxF), aN = mul(unit(n), reg ? 1.5 : 0);
    stage.points([Wm], { color: C.sun, size: 0.6 });
    stage.label('M', Wm, { dx: -14, dy: 14 });
    stage.arrow(Wm, aN, { color: C.sun, width: 0.045 });
    stage.arrow(Wm, aF, { color: AN, width: 0.045 });
    if (reg) stage.label('N', add(Wm, mul(aN, 1.18)), { color: C.sun });
    if (len(aF) > 0.25) stage.label('F', add(Wm, mul(aF, 1.15)), { color: AN });
    const fN = reg ? dot(F, n) / nn : 0, fT = dot(F, n);
    const val = sg * gl2((p, q) => dot(S.F(...S.psi(p, q)), cross(S.tu(p, q), S.tv(p, q))), S.u[0], S.u[1], S.vlo, S.vhi, 24, 24);
    const lect = !reg ? 'Ici le produit vectoriel est nul : pas de normale en ce point.' : abs(fN) < 0.02 * maxF ? 'F rase la surface en M : contribution nulle.' : fN > 0 ? 'F traverse dans le sens de N : contribution positive.' : 'F traverse à contresens de N : contribution négative.';
    return { info: [
      { k: 'Définition', v: `$\\iint_S F\\cdot dS=\\iint_D F(\\Psi(${S.un},${S.vn}))\\cdot T_{${S.un}}\\wedge T_{${S.vn}}\\;d${S.un}\\,d${S.vn}$` },
      { k: 'Surface et champ', v: `$${S.ftex}$ ; $${S.ptex}$ ; $${S.ntex}$. Normale choisie : ${S.dir[sg > 0 ? 0 : 1]}.` },
      { k: 'En M', v: `$F=${vx(F)}$, $F\\cdot N=${nx(fN)}$. ${lect}` },
      { k: 'Flux', v: `Avec $S^+$, on intègre $${S.itex}$ sur $D$. Calcul numérique : $${nx(val, 3)}$. Valeur exacte : $${sg > 0 ? S.etex : S.etex.startsWith('-') ? S.etex.slice(1) : '-' + S.etex}\\approx${nx(sg * S.exact, 3)}$.` },
      { k: 'Piège', v: String.raw`$\iint_{S^-}F\cdot dS=-\iint_{S^+}F\cdot dS$. Lis dans l'énoncé de quel côté pointe la normale, puis vérifie le sens de $T_u\wedge T_v$.` },
    ] };
  },
};

// ============================================================================
const coneFam = { rho: (s) => s, drho: () => 1, h: (s) => s - 1, dh: () => 1 };
const STK = {
  cours: {
    opt: 'Cours : cône, F = (x²y, z², 0)', F: (x, y, z) => [x * x * y, z * z, 0], rot: (x, y, z) => [-2 * z, 0, -x * x],
    ftex: String.raw`F=(x^2y,\,z^2,\,0)`, rtex: String.raw`\mathrm{rot}F=(-2z,\,0,\,-x^2)`, a: 1, b: 1, zc: 1, ...coneFam, sc: 3, c: [0, 0, 0.7],
    en: 1, enTxt: 'vers le haut (celle de $T_r\\wedge T_\\theta$)', up: -PI / 4, etex: [String.raw`-\dfrac{\pi}{4}`, String.raw`\dfrac{\pi}{4}`], ctex: String.raw`x^2+y^2=1,\ z=1`, nom: 'le cône',
  },
  td4: {
    opt: 'TD ex. 4 : demi-sphère de rayon 4', F: (x, y, z) => [x * x + y - 4, 3 * x * y, 2 * x * z + z * z], rot: (x, y, z) => [0, -2 * z, 3 * y - 1],
    ftex: String.raw`F=(x^2+y-4,\,3xy,\,2xz+z^2)`, rtex: String.raw`\mathrm{rot}F=(0,\,-2z,\,3y-1)`, a: 4, b: 4, zc: 0,
    rho: (s) => sin(s * PI / 2), drho: (s) => PI / 2 * cos(s * PI / 2), h: (s) => 4 * cos(s * PI / 2), dh: (s) => -2 * PI * sin(s * PI / 2), sc: 0.85, c: [0, 0, 0.6],
    en: 1, enTxt: 'vers le haut', up: -16 * PI, etex: [String.raw`-16\pi`, String.raw`16\pi`], ctex: String.raw`x^2+y^2=16,\ z=0`, nom: 'la demi-sphère',
  },
  ds: {
    opt: 'Préparation DS : cône x² + 4y² = z²', F: (x, y, z) => [y - z, x * x, x * y], rot: (x, y) => [x, -1 - y, 2 * x - 1],
    ftex: String.raw`F=(y-z,\,x^2,\,xy)`, rtex: String.raw`\mathrm{rot}F=(x,\,-1-y,\,2x-1)`, a: 1, b: 0.5, zc: 1, ...coneFam, sc: 3, c: [0, 0, 0.7],
    en: -1, enTxt: 'extérieure au cône, donc vers le bas', up: -PI / 2, etex: [String.raw`-\dfrac{\pi}{2}`, String.raw`\dfrac{\pi}{2}`], ctex: String.raw`x^2+4y^2=1,\ z=1`, nom: 'le cône elliptique',
  },
};
const stokes = {
  id: 'an-stokes', chapters: ['an-6'], title: 'Théorème de Stokes',
  intro: "Le flux du rotationnel à travers S est égal à la circulation de F sur le bord C (en jaune). Déforme la surface en gardant son bord : le flux ne bouge pas. Inverse l'orientation : la normale et le sens de parcours changent ensemble.",
  view: { r: 16.5, th: 1.0, ph: -0.9 },
  controls: [
    { id: 'cas', type: 'select', label: 'Exercice', options: Object.entries(STK).map(([k, s]) => [k, s.opt]), value: 'cours' },
    { id: 'k', label: 'Déformation de S (bord fixe)', min: -1, max: 1, step: 0.05, value: 1 },
    { id: 'or', type: 'select', label: 'Orientation', options: [['en', 'Celle de l\'énoncé'], ['op', 'L\'opposée']], value: 'en' },
  ],
  build(stage, P) {
    const cs = STK[P.cas], k = P.k, or = cs.en * (P.or === 'en' ? 1 : -1); // or = signe de la composante verticale de N
    const S = {
      u: [0, 1], vlo: () => 0, vhi: () => TAU,
      psi: (s, t) => [cs.a * cs.rho(s) * cos(t), cs.b * cs.rho(s) * sin(t), cs.zc + k * cs.h(s)],
      tu: (s, t) => [cs.a * cs.drho(s) * cos(t), cs.b * cs.drho(s) * sin(t), k * cs.dh(s)],
      tv: (s, t) => [-cs.a * cs.rho(s) * sin(t), cs.b * cs.rho(s) * cos(t), 0],
    };
    const W = (p) => [(p[0] - cs.c[0]) * cs.sc, (p[1] - cs.c[1]) * cs.sc, (p[2] - cs.c[2]) * cs.sc];
    const { pts } = sample(S, 60, 96);
    const rn = pts.map((q) => { const l = len(q.n); return l > 1e-9 ? or * dot(cs.rot(...q.p), q.n) / l : 0; }), mx = Math.max(1e-9, ...rn.map(abs));
    stage.points(pts.map((q) => W(q.p)), { colors: pts.map((q, i) => signCol(rn[i], mx)), size: 0.085 });
    for (let j = 0; j < 6; j++) { const s = 0.55, t = j * PI / 3 + 0.4, p = W(S.psi(s, t)), n = unit(cross(S.tu(s, t), S.tv(s, t))); stage.arrow(p, mul(n, or * 0.8), { color: C.white, width: 0.022, opacity: 0.7 }); if (j === 1) stage.label('N', add(p, mul(n, or * 1.05))); }
    // Bord C et son sens de parcours
    const cR = (t) => [cs.a * cos(t), cs.b * sin(t), cs.zc], cD = (t) => [-cs.a * sin(t), cs.b * cos(t), 0], Cw = (t) => W(cR(t));
    stage.line(arc(Cw, 0, TAU, 160), { color: C.sun, opacity: 1 });
    stage.points(arc(Cw, 0, TAU, 110), { color: C.sun, size: 0.07, opacity: 0.8 });
    for (let j = 0; j < 4; j++) { const t = j * PI / 2 + 0.3; stage.arrow(Cw(t), mul(unit(cD(t)), or * 0.75), { color: C.sun, width: 0.04 }); }
    stage.label('C', add(Cw(-PI / 2), [0, -0.4, 0.1]), { color: C.sun, dy: 14 });
    const maxF = Math.max(1e-9, ...arc((t) => len(cs.F(...cR(t))), 0, TAU, 40));
    const dotC = stage.points([[0, 0, 0]], { color: C.sun, size: 0.6 }), aF = stage.arrow([0, 0, 0], [0, 0, 0], { color: AN, width: 0.04 }), lF = stage.label('F', [0, 0, 0], { color: AN });
    const place = (tt) => { const t = or * 0.45 * tt + 0.9, p = Cw(t), f = mul(cs.F(...cR(t)), 1.9 / maxF); dotC.position.set(...p); aF.set(p, f); lF.set(add(p, mul(f, 1.2))); };
    place(0);
    stage.onTick(place);
    const fluxR = or * gl2((s, t) => dot(cs.rot(...S.psi(s, t)), cross(S.tu(s, t), S.tv(s, t))), 0, 1, 0, TAU, 24, 32);
    const circ = or * gl((t) => dot(cs.F(...cR(t)), cD(t)), 0, TAU, 48);
    const shape = abs(k - 1) < 1e-9 ? `S est ${cs.nom} de l'énoncé.` : abs(k) < 1e-9 ? 'S est le morceau de plan limité par C : le calcul le plus simple.' : `S est une déformation de ${cs.nom}, de même bord C.`;
    return { info: [
      { k: 'Théorème de Stokes', v: String.raw`$\iint_S \mathrm{rot}F\cdot dS=\int_C F\cdot ds$, avec des orientations compatibles (règle du tire-bouchon).` },
      { k: 'Champ', v: `$${cs.ftex}$, $${cs.rtex}$. Bord $C$ : $${cs.ctex}$.` },
      { k: 'Orientation', v: `Énoncé : normale ${cs.enTxt}. Ici N pointe vers le ${or > 0 ? 'haut, donc C est parcourue dans le sens direct' : 'bas, donc C est parcourue dans le sens horaire'} (vue de dessus).` },
      { k: 'Les deux membres', html: `<table><tr><td>Flux de rot F à travers S</td><td class="hi">${fx(fluxR, 3)}</td></tr><tr><td>Circulation de F sur C</td><td class="hi">${fx(circ, 3)}</td></tr><tr><td>Valeur exacte ${T(cs.etex[or > 0 ? 0 : 1])}</td><td>${fx(or * cs.up, 3)}</td></tr></table>` },
      { k: 'Lecture', v: `${shape} Rose : $\\mathrm{rot}F\\cdot N>0$, bleu : $<0$. La répartition change avec la forme de S, pas le total : il ne dépend que du bord.` },
    ] };
  },
};

// ============================================================================
const OST = {
  cours: {
    opt: 'Cylindre du cours, F = (x, 0, y)', solid: 'cyl', F: (x, y) => [x, 0, y], div: () => 1, ftex: String.raw`F=(x,\,0,\,y)`, dtex: String.raw`\mathrm{div}(F)=1`,
    exact: (R, H) => PI * R * R * H, etex: String.raw`\pi R^2H`,
    note: "Avec $R=2$ et $H=3$, la face latérale donne $12\\pi$ : c'est l'exemple du cours. Les deux disques ne comptent pas (autant de rose que de bleu).",
  },
  bat: {
    opt: 'Exo sup. 3 : batterie, q = (x, y, z²)', solid: 'cyl', F: (x, y, z) => [x, y, z * z], div: (x, y, z) => 2 + 2 * z, ftex: String.raw`q=(kx,\,ky,\,kz^2),\ k=1`, dtex: String.raw`\mathrm{div}(q)=2k+2kz`,
    exact: (R, H) => PI * R * R * H * (2 + H), etex: String.raw`k\pi R^2H\,(2+H)`,
    note: "Rien ne traverse le fond ($q_z=0$ en $z=0$). Latérale : $2k\\pi R^2H$, dessus : $k\\pi R^2H^2$. La somme redonne l'intégrale triple.",
  },
  pompe: {
    opt: 'Exo sup. 4 : pompe, V = (−x, −y, 2z+1)', solid: 'cyl', F: (x, y, z) => [-x, -y, 2 * z + 1], div: () => 0, ftex: String.raw`V=(-ax,\,-ay,\,2az+V_0),\ a=V_0=1`, dtex: String.raw`\mathrm{div}(V)=0`,
    exact: () => 0, etex: '0',
    note: "Divergence nulle : fluide incompressible, ce qui entre ressort. Le flux latéral n'est pas nul ($-2a\\pi R^2H$) : la paroi n'est pas imperméable.",
  },
  boule: {
    opt: 'Cours : boule, F = (xy, y, z)', solid: 'ball', F: (x, y, z) => [x * y, y, z], div: (x, y) => y + 2, ftex: String.raw`F=(xy,\,y,\,z)`, dtex: String.raw`\mathrm{div}(F)=y+2`,
    exact: (R) => 8 * PI * R ** 3 / 3, etex: String.raw`\dfrac{8\pi R^3}{3}`,
    note: "Le terme $y$ s'annule par symétrie : il reste 2 fois le volume. Avec $R=1$ (exemple du cours) : $\\dfrac{8\\pi}{3}$. Bien plus rapide que de paramétrer la sphère.",
  },
};
const ostro = {
  id: 'an-ostro', chapters: ['an-6'], title: 'Théorème de Green-Ostrogradsky',
  intro: "Le flux sortant à travers le bord S d'un solide est égal à l'intégrale de la divergence dans le solide. Rose : F sort, bleu : F entre. Change de champ et de dimensions : les deux membres restent égaux.",
  view: { r: 16.5, th: 1.1, ph: -0.8 },
  controls: [
    { id: 'cas', type: 'select', label: 'Solide et champ', options: Object.entries(OST).map(([k, s]) => [k, s.opt]), value: 'cours' },
    { id: 'R', label: 'Rayon R', min: 1, max: 3, step: 0.1, value: 2 },
    { id: 'H', label: 'Hauteur H', min: 1, max: 4, step: 0.1, value: 3, when: (P) => OST[P.cas].solid === 'cyl' },
  ],
  build(stage, P) {
    const cs = OST[P.cas], R = P.R, H = P.H, cyl = cs.solid === 'cyl', sc = cyl ? 1 : 1.3, z0 = cyl ? H / 2 : 0;
    const W = (p) => [p[0] * sc, p[1] * sc, (p[2] - z0) * sc];
    stage.flow({ n: 480, spawn: () => [rnd(-4.3, 4.3), rnd(-4.3, 4.3), rnd(-3.4, 3.4)], field: (p, o) => { const f = cs.F(p[0] / sc, p[1] / sc, p[2] / sc + z0); o[0] = f[0]; o[1] = f[1]; o[2] = f[2]; }, speed: 1.1, life: 4, color: AN, size: 0.1, alive: (p) => abs(p[0]) < 4.9 && abs(p[1]) < 4.9 && abs(p[2]) < 4 });
    // Bord : points et normale sortante
    const S = [];
    if (cyl) {
      for (const p of cloud.tube(R, 0, H, Math.round(190 * R * H))) S.push([p, [p[0] / R, p[1] / R, 0]]);
      for (const p of cloud.disk(R, Math.round(95 * R * R), H)) S.push([p, [0, 0, 1]]);
      for (const p of cloud.disk(R, Math.round(95 * R * R), 0)) S.push([p, [0, 0, -1]]);
    } else for (const p of cloud.sphere(R, Math.round(330 * R * R))) S.push([p, mul(p, 1 / R)]);
    const fnv = S.map(([p, n]) => dot(cs.F(...p), n)), mx = Math.max(1e-9, ...fnv.map(abs));
    stage.points(S.map(([p]) => W(p)), { colors: fnv.map((v) => signCol(v, mx)), size: 0.095 });
    if (cyl) { for (const z of [0, H]) stage.line(arc((t) => W([R * cos(t), R * sin(t), z]), 0, TAU, 90), { color: C.white, opacity: 0.35 }); const m = stage.mesh(new THREE.CylinderGeometry(R, R, H, 40, 1, false), { color: AN, opacity: 0.05 }); m.rotation.x = PI / 2; } else stage.mesh(new THREE.SphereGeometry(R * sc, 32, 20), { color: AN, opacity: 0.05 });
    // Intérieur : signe de la divergence
    const rd = rng(11), inn = [];
    while (inn.length < 300) { const x = R * (2 * rd() - 1), y = R * (2 * rd() - 1), z = cyl ? H * rd() : R * (2 * rd() - 1); if (x * x + y * y + (cyl ? 0 : z * z) < R * R) inn.push([x, y, z]); }
    const dv = inn.map((p) => cs.div(...p)), md = Math.max(1e-9, ...dv.map(abs));
    stage.points(inn.map(W), { colors: dv.map((v) => mul(signCol(v, md), 0.5)), size: 0.055 });
    const nrm = cyl ? [...[0, 1, 2, 3, 4].map((j) => { const t = j * TAU / 5 + 0.3; return [[R * cos(t), R * sin(t), H / 2], [cos(t), sin(t), 0]]; }), [[0, 0, H], [0, 0, 1]], [[0, 0, 0], [0, 0, -1]]] : cloud.sphere(1, 8).map((n) => [mul(n, R), n]);
    for (const [p, n] of nrm) stage.arrow(W(p), mul(n, 0.8), { color: C.white, width: 0.022, opacity: 0.75 });
    if (cyl) {
      stage.label(T('S_1'), W([R * cos(-1.2), R * sin(-1.2), H / 2]), { dx: 16, dy: 12 });
      stage.label(T('S_3') + ' : z = H', W([0, 0, H + 1.15 / sc]));
      stage.label(T('S_2') + ' : z = 0', W([0, 0, -1.15 / sc]));
    } else stage.label('N sortante', W(mul(unit([0.3, -0.5, 0.8]), R + 1.3)));
    let rows, total;
    if (cyl) {
      const lat = gl2((t, z) => { const f = cs.F(R * cos(t), R * sin(t), z); return (f[0] * cos(t) + f[1] * sin(t)) * R; }, 0, TAU, 0, H, 24, 6);
      const top = gl2((r, t) => cs.F(r * cos(t), r * sin(t), H)[2] * r, 0, R, 0, TAU, 6, 24);
      const bot = gl2((r, t) => -cs.F(r * cos(t), r * sin(t), 0)[2] * r, 0, R, 0, TAU, 6, 24);
      total = lat + top + bot;
      rows = `<tr><td>S₁ latérale</td><td>${fx(lat)}</td></tr><tr><td>S₂ : z = 0, N = (0, 0, −1)</td><td>${fx(bot)}</td></tr><tr><td>S₃ : z = H, N = (0, 0, 1)</td><td>${fx(top)}</td></tr>`;
    } else {
      total = gl2((ph, t) => { const n = [sin(ph) * cos(t), sin(ph) * sin(t), cos(ph)]; return dot(cs.F(...mul(n, R)), n) * R * R * sin(ph); }, 0, PI, 0, TAU, 12, 24);
      rows = '<tr><td>Sphère, N radiale sortante</td><td>' + fx(total) + '</td></tr>';
    }
    const vol = cyl
      ? gl((z) => gl2((r, t) => cs.div(r * cos(t), r * sin(t), z) * r, 0, R, 0, TAU, 5, 16), 0, H, 5)
      : gl((r) => gl2((ph, t) => cs.div(r * sin(ph) * cos(t), r * sin(ph) * sin(t), r * cos(ph)) * r * r * sin(ph), 0, PI, 0, TAU, 8, 16), 0, R, 5);
    return { info: [
      { k: 'Théorème', v: String.raw`$\iint_S F\cdot dS=\iiint_\Omega \mathrm{div}(F)\,dx\,dy\,dz$, avec la normale qui pointe vers l'extérieur.` },
      { k: 'Champ', v: `$${cs.ftex}$, $${cs.dtex}$` },
      { k: 'Flux sortant, face par face', html: `<table>${rows}<tr><th>Total sur S</th><td class="hi">${fx(total)}</td></tr><tr><th>Intégrale triple de div</th><td class="hi">${fx(vol)}</td></tr></table>` },
      { k: 'Valeur exacte', v: `$${cs.etex}${cs.etex === '0' ? '' : '\\approx' + nx(cs.exact(R, H))}$` },
      { k: 'Lecture', v: cs.note },
    ] };
  },
};

// ============================================================================
/** Relief z = f(x, y) sur [-dom, dom]², ramené à la taille de la scène, avec lignes de niveau lumineuses. */
function terrain(stage, f, { dom, half = 3.4, zs = 1, z0 = 0, dz = 0.5, zclip = 2.6, f0 = null, n = 96, inside = null }) {
  const k = half / dom, base = new THREE.Color(AN), hi = new THREE.Color(C.sun), pos = [], cols = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = -dom + 2 * dom * i / (n - 1), y = -dom + 2 * dom * j / (n - 1), v = f(x, y), z = zs * (v - z0);
    if (!(abs(z) < zclip)) continue;
    const fr = v / dz - Math.round(v / dz), sel = f0 != null && abs(v - f0) < dz * 0.085;
    let b = 0.16 + 0.84 * Math.exp(-((fr / 0.09) ** 2));
    if (inside && !inside(x, y)) b *= 0.22;
    const c = sel ? hi : base, kk = sel ? (inside && !inside(x, y) ? 0.3 : 1) : b;
    pos.push(k * x, k * y, z);
    cols.push(c.r * kk, c.g * kk, c.b * kk);
  }
  stage.points(pos, { colors: cols, size: 0.11 });
  const W = (x, y, lift = 0) => { const z = zs * (f(x, y) - z0); return abs(z) < zclip ? [k * x, k * y, z + lift] : null; };
  /** Courbe posée sur le relief, coupée là où il sort du cadre. */
  const run = (xy, opts) => {
    let r = [];
    const flush = () => { if (r.length > 1) stage.line(r, opts); r = []; };
    for (const q of xy) { const w = W(q[0], q[1], 0.04); if (w) r.push(w); else flush(); }
    flush();
  };
  // Axes au sol avec la graduation 1
  stage.line([[-3.8, 0, 0], [4.1, 0, 0]], { opacity: 0.22 }); stage.line([[0, -3.8, 0], [0, 4.1, 0]], { opacity: 0.22 });
  stage.label('x', [4.35, 0, 0], { cls: 'axis' }); stage.label('y', [0, 4.35, 0], { cls: 'axis' });
  stage.line([[k, -0.1, 0], [k, 0.1, 0]], { opacity: 0.5 }); stage.line([[-0.1, k, 0], [0.1, k, 0]], { opacity: 0.5 });
  stage.label('1', [k, 0, 0], { cls: 'axis small', dy: 13 }); stage.label('1', [0, k, 0], { cls: 'axis small', dx: -12 });
  return { k, W, run };
}

/** Nature d'un point critique d'après le théorème de Monge. */
function monge(r, s, t) {
  const D = r * t - s * s;
  if (D > 1e-9) return r > 0 ? ['min', 'minimum local', String.raw`$\Delta>0$ et $r>0$`] : ['max', 'maximum local', String.raw`$\Delta>0$ et $r<0$`];
  if (D < -1e-9) return ['col', 'point col (point selle)', String.raw`$\Delta<0$`];
  return ['?', 'pas de conclusion', String.raw`$\Delta=0$`];
}
/** Valeurs propres et directions propres de la hessienne [[r, s], [s, t]]. */
function eig(r, s, t) {
  const m = (r + t) / 2, q = hypot((r - t) / 2, s), l1 = m + q, l2 = m - q;
  let e = abs(s) > 1e-12 ? [s, l1 - r] : (r >= t ? [1, 0] : [0, 1]);
  const l = hypot(e[0], e[1]);
  e = [e[0] / l, e[1] / l];
  return [[l1, e], [l2, [-e[1], e[0]]]];
}

const CRI = {
  cub: {
    opt: 'x³ + y³ − 3xy (cours)', tex: 'x^3+y^3-3xy', gtex: String.raw`(3x^2-3y,\ 3y^2-3x)`,
    f: (x, y) => x ** 3 + y ** 3 - 3 * x * y, g: (x, y) => [3 * x * x - 3 * y, 3 * y * y - 3 * x], h: (x, y) => [6 * x, -3, 6 * y], crit: [[0, 0], [1, 1]], dom: 1.6, zs: 0.45, z0: 0.5, dz: 0.5,
  },
  selle: {
    opt: 'x² − y² (cours)', tex: 'x^2-y^2', gtex: String.raw`(2x,\ -2y)`,
    f: (x, y) => x * x - y * y, g: (x, y) => [2 * x, -2 * y], h: () => [2, 0, -2], crit: [[0, 0]], dom: 2, zs: 0.55, z0: 0, dz: 0.5,
  },
  bol: {
    opt: 'x² + y² − x − y − 1 (cours)', tex: 'x^2+y^2-x-y-1', gtex: String.raw`(2x-1,\ 2y-1)`,
    f: (x, y) => x * x + y * y - x - y - 1, g: (x, y) => [2 * x - 1, 2 * y - 1], h: () => [2, 0, 2], crit: [[0.5, 0.5]], dom: 2, zs: 0.5, z0: 2, dz: 0.5,
    extra: String.raw`C'est même un minimum global : $f=(x-\tfrac12)^2+(y-\tfrac12)^2-\tfrac32\ge-\tfrac32$.`,
  },
  ln: {
    opt: 'ln(1 + x² + y²) (cours)', tex: String.raw`\ln(1+x^2+y^2)`, gtex: String.raw`\left(\dfrac{2x}{x^2+y^2+1},\ \dfrac{2y}{x^2+y^2+1}\right)`,
    f: (x, y) => Math.log(1 + x * x + y * y), g: (x, y) => { const q = 1 + x * x + y * y; return [2 * x / q, 2 * y / q]; },
    h: (x, y) => { const q = 1 + x * x + y * y; return [(2 * q - 4 * x * x) / (q * q), -4 * x * y / (q * q), (2 * q - 4 * y * y) / (q * q)]; }, crit: [[0, 0]], dom: 2.5, zs: 1.4, z0: 1.2, dz: 0.25,
    extra: String.raw`C'est même un minimum global : $\ln(1+x^2+y^2)\ge\ln 1=0$.`,
  },
  deg: {
    opt: '(x − y)² (cours, cas Δ = 0)', tex: '(x-y)^2', gtex: String.raw`(2(x-y),\ -2(x-y))`,
    f: (x, y) => (x - y) ** 2, g: (x, y) => [2 * (x - y), -2 * (x - y)], h: () => [2, -2, 2], crit: 'line', dom: 2, zs: 0.36, z0: 4, dz: 0.5,
    extra: String.raw`On conclut à la main : $f=(x-y)^2\ge 0=f(x,x)$. Tous les points de la droite $y=x$ sont des minima locaux et globaux.`,
  },
  td: {
    opt: 'x² + xy + y² + x³/4 (TD ex. 5)', tex: String.raw`x^2+xy+y^2+\tfrac14x^3`, gtex: String.raw`(2x+y+\tfrac34x^2,\ x+2y)`,
    f: (x, y) => x * x + x * y + y * y + x ** 3 / 4, g: (x, y) => [2 * x + y + 0.75 * x * x, x + 2 * y], h: (x) => [2 + 1.5 * x, 1, 2], crit: [[0, 0], [-2, 1]], dom: 3, zs: 0.65, z0: 1.5, dz: 0.5,
  },
};
const critiques = {
  id: 'an-critiques', chapters: ['an-7'], title: 'Points critiques et théorème de Monge',
  intro: "Amène M sur un point blanc : le gradient s'annule, c'est un point critique. Sa nature se lit sur r, s, t. Les deux courbes qui s'y croisent montrent les directions où ça monte (rose) et où ça descend (bleu). Essaie aussi la forme quadratique réglable.",
  view: { r: 16.5, th: 0.9, ph: -1.0 },
  controls: [
    { id: 'fn', type: 'select', label: 'Fonction', options: [...Object.entries(CRI).map(([k, s]) => [k, s.opt]), ['quad', 'Forme quadratique : règle r, s, t']], value: 'cub' },
    { id: 'x', label: 'x de M', min: (P) => -(CRI[P.fn]?.dom || 2), max: (P) => CRI[P.fn]?.dom || 2, step: 0.05, value: 0.5, when: (P) => P.fn !== 'quad' },
    { id: 'y', label: 'y de M', min: (P) => -(CRI[P.fn]?.dom || 2), max: (P) => CRI[P.fn]?.dom || 2, step: 0.05, value: 1.5, when: (P) => P.fn !== 'quad' },
    { id: 'r', label: 'r', min: -3, max: 3, step: 0.5, value: 2, when: (P) => P.fn === 'quad' },
    { id: 's', label: 's', min: -3, max: 3, step: 0.5, value: 1, when: (P) => P.fn === 'quad' },
    { id: 't', label: 't', min: -3, max: 3, step: 0.5, value: 1, when: (P) => P.fn === 'quad' },
  ],
  build(stage, P) {
    const qm = P.fn === 'quad';
    const F = qm ? { tex: String.raw`\tfrac12\left(r\,x^2+2s\,xy+t\,y^2\right)`, f: (x, y) => 0.5 * (P.r * x * x + 2 * P.s * x * y + P.t * y * y), g: (x, y) => [P.r * x + P.s * y, P.s * x + P.t * y], h: () => [P.r, P.s, P.t], crit: [[0, 0]], dom: 2, zs: 0.4, z0: 0, dz: 0.5 } : CRI[P.fn];
    const x = qm ? 0 : Math.max(-F.dom, Math.min(F.dom, P.x)), y = qm ? 0 : Math.max(-F.dom, Math.min(F.dom, P.y));
    const f0 = F.f(x, y), g = F.g(x, y), [r, s, t] = F.h(x, y), D = r * t - s * s, gn = hypot(g[0], g[1]), isCrit = gn < 1e-6;
    const tr = terrain(stage, F.f, { dom: F.dom, zs: F.zs, z0: F.z0, dz: F.dz, f0: qm ? null : f0 });
    const crit = F.crit === 'line' ? [] : F.crit, L = 0.42 * F.dom;
    if (F.crit === 'line') tr.run(arc((u) => [u, u], -F.dom, F.dom, 80), { color: C.white, opacity: 0.9 });
    const rows = [];
    crit.forEach(([a, b], i) => {
      const [hr, hs, ht] = F.h(a, b), nat = monge(hr, hs, ht), p = tr.W(a, b, 0.05);
      for (const [l, e] of eig(hr, hs, ht)) tr.run(arc((u) => [a + u * e[0], b + u * e[1]], -L, L, 70), { color: l > 1e-9 ? C.pos : l < -1e-9 ? C.neg : C.white, opacity: 0.95 });
      if (p) { stage.points([p], { color: C.white, size: 0.55 }); if (!qm) stage.label('AB'[i], p, { dy: -15 }); }
      const here = !qm && abs(a - x) < 1e-6 && abs(b - y) < 1e-6, cl = here ? ' class="hi"' : '';
      rows.push(`<tr><td${cl}>${'AB'[i]} (${fx(a, 1)} ; ${fx(b, 1)})</td><td>${fx(hr, 0)}</td><td>${fx(hs, 0)}</td><td>${fx(ht, 0)}</td><td>${fx(hr * ht - hs * hs, 0)}</td><td>${{ min: 'min local', max: 'max local', col: 'point col', '?': '?' }[nat[0]]}</td></tr>`);
    });
    if (F.crit === 'line') rows.push('<tr><td>droite y = x</td><td>2</td><td>−2</td><td>2</td><td>0</td><td>?</td></tr>');
    const Wm = tr.W(x, y, 0.06);
    if (Wm && !qm) {
      stage.points([Wm], { color: C.sun, size: 0.65 });
      stage.label('M', Wm, { dx: 14, dy: 12, color: C.sun });
      if (!isCrit) { const a = mul([g[0] / gn, g[1] / gn, 0], Math.min(2.4, 0.3 + 0.4 * gn)); stage.arrow(Wm, a, { color: C.sun, width: 0.045 }); stage.label(T(String.raw`\nabla f`), add(Wm, mul(a, 1.18)), { color: C.sun }); }
    }
    const nat = monge(r, s, t), mg = `$r=${nx(r)}$, $s=${nx(s)}$, $t=${nx(t)}$, $\\Delta=rt-s^2=${nx(D)}$`;
    if (qm) {
      const [[l1], [l2]] = eig(r, s, t);
      return { info: [
        { k: 'Fonction', v: `$f(x,y)=${F.tex}$ : le terme d'ordre 2 de Taylor autour d'un point critique, ici placé en $(0,0)$.` },
        { k: 'Notations de Monge', v: mg },
        { k: 'Nature', v: nat[0] === '?' ? String.raw`$\Delta=0$ : le théorème ne permet pas de conclure. La forme est plate le long de la courbe blanche, tout dépend des termes d'ordre supérieur.` : `${nat[2]} : ${nat[1]}.` },
        { k: 'Hessienne', v: `$H_f=\\begin{pmatrix}${nx(r, 1)}&${nx(s, 1)}\\\\${nx(s, 1)}&${nx(t, 1)}\\end{pmatrix}$, $\\det H_f=\\Delta$. Valeurs propres : $${nx(l1)}$ et $${nx(l2)}$.` },
        { k: 'Lecture', v: 'Deux courbes roses : ça monte partout, minimum. Deux bleues : maximum. Une de chaque : point col. Augmente $|s|$ jusqu\'à dépasser $\\sqrt{rt}$ : la cuvette devient une selle.' },
      ] };
    }
    const natTxt = !isCrit ? "M n'est pas un point critique : pas d'extremum ici. Le théorème de Monge ne s'applique qu'en un point où le gradient est nul."
      : nat[0] === '?' ? String.raw`$\Delta=0$ : le théorème de Monge ne permet pas de conclure. ` + (F.extra || '')
        : `${nat[2]} : ${nat[1]} en M, où $f=${nx(f0)}$. ${nat[0] === 'min' && F.extra ? F.extra : ''}`;
    return { info: [
      { k: 'Fonction', v: `$f(x,y)=${F.tex}$, $\\nabla f=${F.gtex}$` },
      { k: 'En M', v: `$f(M)=${nx(f0)}$, $\\nabla f(M)=(${nx(g[0])}\\,;\\,${nx(g[1])})$` + (isCrit ? ' : point critique.' : '') },
      { k: 'Notations de Monge en M', v: mg },
      { k: 'Nature', v: natTxt },
      { k: 'Points critiques', html: `<table><tr><th>Point</th><th>r</th><th>s</th><th>t</th><th>Δ</th><th>Nature</th></tr>${rows.join('')}</table>` },
    ] };
  },
};

// ============================================================================
const piT = (t) => `${fx(t / PI, 2)}π`;
const CMP = {
  cours: {
    opt: 'Cours : x² + y² − x − y − 1', tex: 'x^2+y^2-x-y-1', gtex: String.raw`-\sin t-\cos t`,
    f: (x, y) => x * x + y * y - x - y - 1, g: (x, y) => [2 * x - 1, 2 * y - 1], crit: [[0.5, 0.5]], dz: 0.5,
  },
  td2: {
    opt: 'TD ex. 3 : x² + xy + y²', tex: 'x^2+xy+y^2', gtex: String.raw`1+\sin t\cos t`,
    f: (x, y) => x * x + x * y + y * y, g: (x, y) => [2 * x + y, x + 2 * y], crit: [[0, 0]], dz: 0.25,
  },
  td3: {
    opt: 'TD ex. 3 : 3xy − 3x² − y³', tex: '3xy-3x^2-y^3', gtex: String.raw`3\sin t\cos t-3\cos^2t-\sin^3t`,
    f: (x, y) => 3 * x * y - 3 * x * x - y ** 3, g: (x, y) => [3 * y - 6 * x, 3 * x - 3 * y * y], crit: [[0, 0], [0.25, 0.5]], dz: 0.5,
  },
};
const compact = {
  id: 'an-compact', chapters: ['an-7'], title: 'Extrema globaux sur un disque fermé',
  intro: "Sur un compact, f atteint ses bornes : en un point critique de l'intérieur ou sur le bord. Promène M sur le bord : f n'y dépend plus que de t. Puis compare les candidats.",
  view: { r: 15, th: 0.9, ph: -1.0 },
  controls: [
    { id: 'fn', type: 'select', label: 'Fonction', options: Object.entries(CMP).map(([k, s]) => [k, s.opt]), value: 'cours' },
    { id: 't', label: 'Position t de M sur le bord', unit: '°', min: 0, max: 360, step: 1, value: 100 },
  ],
  build(stage, P) {
    const F = CMP[P.fn], t = P.t * PI / 180, inD = (x, y) => x * x + y * y <= 1;
    const gb = (u) => F.f(cos(u), sin(u)), dgb = (u) => { const g = F.g(cos(u), sin(u)); return -g[0] * sin(u) + g[1] * cos(u); };
    // Candidats : points critiques intérieurs, points critiques de g sur le bord, extrémité t = 0
    const cand = F.crit.filter(([a, b]) => a * a + b * b < 1).map(([a, b], i) => ({ nom: `${'AB'[i]} (int.)`, tag: 'AB'[i], x: a, y: b, v: F.f(a, b) }));
    for (const u of zeros(dgb, 0, TAU).map((z) => z % TAU).sort((p, q) => p - q)) cand.push({ nom: `t = ${piT(u)}`, x: cos(u), y: sin(u), v: gb(u) });
    cand.push({ nom: 't = 0', x: 1, y: 0, v: gb(0) });
    const vmax = Math.max(...cand.map((c) => c.v)), vmin = Math.min(...cand.map((c) => c.v));
    const zs = Math.min(1.7, 2.6 / (vmax - vmin)), z0 = (vmax + vmin) / 2;
    const tr = terrain(stage, F.f, { dom: 1.3, zs, z0, dz: F.dz, zclip: 2.2, inside: inD, f0: gb(t) });
    tr.run(arc((u) => [cos(u), sin(u)], 0, TAU, 200), { color: C.white, opacity: 0.95 });
    stage.line(arc((u) => [tr.k * cos(u), tr.k * sin(u), -2.2], 0, TAU, 120), { color: C.white, opacity: 0.25 });
    let nMax = 0, nMin = 0;
    for (const c of cand) {
      const p = tr.W(c.x, c.y, 0.06), isMax = abs(c.v - vmax) < 1e-7, isMin = abs(c.v - vmin) < 1e-7;
      c.mark = isMax ? 'max' : isMin ? 'min' : '';
      if (!p) continue;
      stage.points([p], { color: isMax ? C.pos : isMin ? C.neg : C.white, size: isMax || isMin ? 0.8 : 0.45 });
      if (isMax && !nMax++) stage.label('max', p, { color: C.pos, dy: -16 });
      else if (isMin && !nMin++) stage.label('min', p, { color: C.neg, dy: 17 });
      else if (c.tag) stage.label(c.tag, p, { dy: -14 });
    }
    const Wm = tr.W(cos(t), sin(t), 0.08) || [tr.k * cos(t), tr.k * sin(t), 0];
    stage.line([[Wm[0], Wm[1], -2.2], Wm], { color: C.sun, opacity: 0.5 });
    stage.points([Wm], { color: C.sun, size: 0.7 });
    stage.label('M = c(t)', Wm, { color: C.sun, dx: 34, dy: -12 });
    const gmin = Math.min(...arc(gb, 0, TAU, 360)), sh = gmin < 0 ? -gmin : 0;
    const best = (m) => cand.filter((c) => c.mark === m).map((c) => `$(${nx(c.x)}\\,;\\,${nx(c.y)})$`).join(' et ');
    return {
      info: [
        { k: 'Problème', v: `$f(x,y)=${F.tex}$ sur $D=\\{x^2+y^2\\le 1\\}$, fermé et borné : $f$ y atteint ses bornes.` },
        { k: 'Sur le bord', v: `$c(t)=(\\cos t,\\sin t)$, $g(t)=f(c(t))=${F.gtex}$. En M : $t=${nx(t / PI)}\\pi$, $g(t)=${nx(gb(t))}$, $g'(t)=${nx(dgb(t))}$.` },
        { k: 'Candidats : intérieur (int.), puis bord', html: `<table><tr><th>Point</th><th>(x ; y)</th><th>f</th></tr>${cand.map((c) => `<tr><td>${c.nom}</td><td>(${fx(c.x)} ; ${fx(c.y)})</td><td${c.mark ? ' class="hi"' : ''}>${fx(c.v)} ${c.mark}</td></tr>`).join('')}</table>` },
        { k: 'Conclusion', v: `Maximum global $${nx(vmax, 3)}$ en ${best('max')}. Minimum global $${nx(vmin, 3)}$ en ${best('min')}. On compare toutes les valeurs : un point critique intérieur n'est pas forcément un extremum global.` },
      ],
      plots: [{ title: 'g(t) le long du bord' + (sh ? `, décalée de ${fx(sh)} vers le haut` : ''), f: (u) => gb(u) + sh, x0: 0, x1: TAU, mark: t, xl: 't (rad)', breaks: [{ x: PI, label: 'π' }] }],
    };
  },
};

// ============================================================================
const circle = { per: true, range: [0, TAU], M: (s) => [cos(s), sin(s)], draw: (dom) => [arc((s) => [cos(s), sin(s)], 0, TAU, 200)] };
const LAG = {
  cours: {
    opt: 'Cours : x²+y²−x−y−1 sur le cercle', ...circle, ftex: 'x^2+y^2-x-y-1', gtex: 'x^2+y^2-1',
    f: (x, y) => x * x + y * y - x - y - 1, gf: (x, y) => [2 * x - 1, 2 * y - 1], gg: (x, y) => [2 * x, 2 * y], dom: 1.7, zs: 0.65, z0: 0.5, dz: 0.5,
    note: String.raw`Système : $2x-1=2\lambda x$, $2y-1=2\lambda y$, $x^2+y^2=1$. Il donne $y=x$, donc $\left(\pm\tfrac{\sqrt2}{2},\pm\tfrac{\sqrt2}{2}\right)$ : minimum $-\sqrt2$, maximum $\sqrt2$.`,
  },
  td3: {
    opt: 'TD ex. 3 : x²+xy+y² sur le cercle', ...circle, ftex: 'x^2+xy+y^2', gtex: 'x^2+y^2-1',
    f: (x, y) => x * x + x * y + y * y, gf: (x, y) => [2 * x + y, x + 2 * y], gg: (x, y) => [2 * x, 2 * y], dom: 1.7, zs: 1, z0: 1.5, dz: 0.25,
    note: String.raw`Système : $2x+y=2\lambda x$, $x+2y=2\lambda y$. Quatre points critiques : $y=x$ (maximum $\tfrac32$) et $y=-x$ (minimum $\tfrac12$).`,
  },
  droite: {
    opt: 'TD ex. 7 : x² + y² sur la droite y = 2', per: false, range: [-3, 3], M: (s) => [s, 2], draw: (dom) => [arc((s) => [s, 2], -dom, dom, 80)],
    ftex: 'x^2+y^2', gtex: 'y-2', f: (x, y) => x * x + y * y, gf: (x, y) => [2 * x, 2 * y], gg: () => [0, 1], dom: 3.2, zs: 0.2, z0: 8, dz: 2,
    note: String.raw`Système : $2x=0$, $2y=\lambda$, $y=2$. Un seul point critique, $(0,2)$ avec $\lambda=4$ : le point de la droite le plus proche de l'origine. Pas de maximum, la droite n'est pas bornée.`,
  },
  hyp: {
    opt: 'TD ex. 6 : x − y sur x² − y² = 2', per: false, range: [-1.2, 1.2], M: (s) => [sqrt(2) * Math.cosh(s), sqrt(2) * Math.sinh(s)],
    draw: () => [arc((s) => [sqrt(2) * Math.cosh(s), sqrt(2) * Math.sinh(s)], -1.35, 1.35, 100), arc((s) => [-sqrt(2) * Math.cosh(s), sqrt(2) * Math.sinh(s)], -1.35, 1.35, 100)],
    ftex: 'x-y', gtex: 'x^2-y^2-2', f: (x, y) => x - y, gf: () => [1, -1], gg: (x, y) => [2 * x, -2 * y], dom: 3, zs: 0.36, z0: 0, dz: 0.5,
    note: String.raw`Système : $1=2\lambda x$, $-1=-2\lambda y$, donc $x=y$, impossible sur $x^2-y^2=2$. Aucun point critique : $f=\dfrac{2}{x+y}$ n'a ni maximum ni minimum sur la contrainte.`,
  },
};
const lagrange = {
  id: 'an-lagrange', chapters: ['an-7'], title: 'Extrema liés : multiplicateurs de Lagrange',
  intro: "M doit rester sur la contrainte g = 0 (courbe verte). Fais-le glisser : à l'extremum lié, la ligne de niveau de f (jaune) devient tangente à la contrainte et les deux gradients sont colinéaires.",
  view: { r: 15, th: 0.8, ph: -1.15 },
  controls: [
    { id: 'cas', type: 'select', label: 'Problème', options: Object.entries(LAG).map(([k, s]) => [k, s.opt]), value: 'cours' },
    { id: 'a', label: 'Position de M sur le cercle', unit: '°', min: 0, max: 360, step: 1, value: 100, when: (P) => LAG[P.cas].per },
    { id: 'xl', label: 'x de M', min: -3, max: 3, step: 0.05, value: 1.6, when: (P) => P.cas === 'droite' },
    { id: 'uh', label: 'Paramètre de M sur l\'hyperbole', min: -1.2, max: 1.2, step: 0.02, value: 0.4, when: (P) => P.cas === 'hyp' },
  ],
  build(stage, P) {
    const L = LAG[P.cas], s = L.per ? P.a * PI / 180 : P.cas === 'droite' ? P.xl : P.uh;
    const [x, y] = L.M(s), f0 = L.f(x, y), gf = L.gf(x, y), gg = L.gg(x, y);
    const det = (p) => { const [a, b] = L.M(p), u = L.gf(a, b), v = L.gg(a, b); return u[0] * v[1] - u[1] * v[0]; };
    const tr = terrain(stage, L.f, { dom: L.dom, zs: L.zs, z0: L.z0, dz: L.dz, f0 });
    for (const c of L.draw(L.dom)) tr.run(c, { color: C.B, opacity: 1 });
    // Points critiques du Lagrangien : là où les gradients sont colinéaires
    const fs = (p) => L.f(...L.M(p)), eps = 1e-3;
    const crit = zeros(det, L.range[0], L.range[1]).map((z) => (L.per ? z % TAU : z)).sort((p, q) => p - q).map((z) => {
      const [a, b] = L.M(z), u = L.gf(a, b), v = L.gg(a, b), lam = (u[0] * v[0] + u[1] * v[1]) / (v[0] * v[0] + v[1] * v[1]);
      const nat = fs(z - eps) > fs(z) && fs(z + eps) > fs(z) ? 'min lié' : fs(z - eps) < fs(z) && fs(z + eps) < fs(z) ? 'max lié' : 'aucun';
      return { s: z, x: a, y: b, lam, v: L.f(a, b), nat };
    });
    for (const c of crit) { const p = tr.W(c.x, c.y, 0.06); if (p) { stage.points([p], { color: C.white, size: 0.55 }); stage.label(fx(c.v), p, { dy: -15, cls: 'small' }); } }
    const Wm = tr.W(x, y, 0.08) || [tr.k * x, tr.k * y, 0], big = Math.max(hypot(...gf), hypot(...gg), 1e-9), k = 1.9 / big;
    const aF = [gf[0] * k, gf[1] * k, 0], aG = [gg[0] * k, gg[1] * k, 0];
    stage.arrow(Wm, aG, { color: C.B, width: 0.045 });
    stage.arrow(Wm, aF, { color: C.pos, width: 0.045 });
    stage.points([Wm], { color: C.sun, size: 0.7 });
    stage.label('M', Wm, { color: C.sun, dx: -14, dy: 14 });
    if (len(aG) > 0.3) stage.label(T(String.raw`\nabla g`), add(Wm, mul(aG, 1.2)), { color: C.B });
    if (len(aF) > 0.3) stage.label(T(String.raw`\nabla f`), add(Wm, mul(aF, 1.2)), { color: C.pos });
    const d0 = gf[0] * gg[1] - gf[1] * gg[0], col = abs(d0) < 0.02 * Math.max(1e-9, hypot(...gf) * hypot(...gg)) || hypot(...gf) < 1e-9;
    const lam = (gf[0] * gg[0] + gf[1] * gg[1]) / (gg[0] * gg[0] + gg[1] * gg[1]);
    const vals = arc(fs, L.range[0], L.range[1], 240), vmin = Math.min(...vals), sh = vmin < 0 ? -vmin : 0;
    const tab = crit.length ? `<table><tr><th>(x ; y)</th><th>λ</th><th>f</th><th>Nature</th></tr>${crit.map((c) => `<tr><td${abs(c.x - x) + abs(c.y - y) < 1e-6 ? ' class="hi"' : ''}>(${fx(c.x)} ; ${fx(c.y)})</td><td>${fx(c.lam)}</td><td>${fx(c.v)}</td><td class="ok">${c.nat}</td></tr>`).join('')}</table>` : 'Aucun : les gradients ne sont jamais colinéaires sur la contrainte.';
    return {
      info: [
        { k: 'Lagrangien', v: `$L(x,y,\\lambda)=${L.ftex}-\\lambda\\,(${L.gtex})$. On cherche $\\nabla f=\\lambda\\nabla g$ et $g=0$.` },
        { k: 'En M', v: `$f(M)=${nx(f0)}$, $\\nabla f=(${nx(gf[0])}\\,;\\,${nx(gf[1])})$, $\\nabla g=(${nx(gg[0])}\\,;\\,${nx(gg[1])})$, $\\det(\\nabla f,\\nabla g)=${nx(d0)}$. ` + (col ? `Colinéaires : $\\nabla f=\\lambda\\nabla g$ avec $\\lambda=${nx(lam)}$, M est un point critique de $L$.` : 'Pas colinéaires : en glissant sur la contrainte, $f$ varie encore.') },
        { k: 'Points critiques de L', html: tab },
        { k: 'Lecture', v: L.note },
      ],
      plots: [{ title: 'f le long de la contrainte' + (sh ? `, décalée de ${fx(sh)} vers le haut` : ''), f: (p) => fs(p) + sh, x0: L.range[0], x1: L.range[1], mark: s, xl: L.per ? 'angle (rad)' : P.cas === 'droite' ? 'x' : 'paramètre' }],
    };
  },
};

export default [param, flux, stokes, ostro, critiques, compact, lagrange];

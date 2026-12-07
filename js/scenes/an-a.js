// Scènes Analyse 3, chapitres 0 à 3 (prérequis) : géométrie, fonctions de plusieurs variables,
// opérateurs vectoriels, courbes, surfaces et solides.
// Notations du cours : u ∧ v, ‖u‖, projeté v_u, ∇f ou grad f, div f, rot f,
// cylindriques (r, θ, z), sphériques (r, θ, φ) avec φ mesuré depuis Oz et θ dans le plan xOy.
import { THREE, trace, cloud, rnd, plane2d } from '../engine.js';
import { tex } from '../ui.js';
import { C, deg, fx, add, mul, len, unit, quad } from './em-a.js';

const AN = '#c9a8ff';
const PI = Math.PI;
const R = String.raw;
const T = (s) => tex(s);
const fm = (x, d = 2) => fx(x, d).replace(',', '{,}');
/** Entier affiché sans décimales, sinon d décimales (format français, pour le mode maths). */
const nb = (x, d = 2) => (Math.abs(x - Math.round(x)) < 5e-7 ? String(Math.round(x) + 0) : fm(x, d));
const vec = (v, d = 2) => `(${v.map((x) => nb(x, d)).join(R`\,;\,`)})`;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const seq = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

/** Nuage coloré par bandes de niveau : pos et vals sont des tableaux plats (x, y, z) et (valeur). */
function bands(stage, pos, vals, dz, size = 0.1) {
  const base = new THREE.Color(AN), cols = [];
  for (const v of vals) { const fr = v / dz - Math.round(v / dz), k = 0.16 + 0.84 * Math.exp(-((fr / 0.09) ** 2)); cols.push(base.r * k, base.g * k, base.b * k); }
  return stage.points(pos, { colors: cols, size });
}
/** Trace une ligne en la coupant là où ok(p) est faux. */
function runs(stage, pts, ok, opts) {
  let run = [];
  const flush = () => { if (run.length > 1) stage.line(run, opts); run = []; };
  for (const p of pts) { if (ok(p)) run.push(p); else flush(); }
  flush();
}
/** Petit angle droit entre les directions unitaires d1 et d2, au point o. */
const square = (stage, o, d1, d2, q = 0.26) => stage.line([add(o, d1, q), add(add(o, d1, q), d2, q), add(o, d2, q)], { color: C.white, opacity: 0.6 });
/** Équation ax + by + cz + d = 0 mise en forme. */
function eqPlan(n, d) {
  let s = '';
  [['x', n[0]], ['y', n[1]], ['z', n[2]]].forEach(([name, k]) => {
    if (Math.abs(k) < 5e-7) return;
    const a = Math.abs(k), co = Math.abs(a - 1) < 5e-7 ? '' : nb(a);
    s += (k < 0 ? (s ? ' - ' : '-') : (s ? ' + ' : '')) + co + name;
  });
  if (Math.abs(d) > 5e-7) s += (d < 0 ? ' - ' : ' + ') + nb(Math.abs(d));
  return (s || '0') + ' = 0';
}

// ============================================================================
// Chapitre 0 : produit vectoriel, vecteur normal, équation d'un plan
const VP = {
  cours: { A: [0, 0, 0], u: [1, -2, 3], v: [0, -1, 2] },
  td6: { A: [0, 0, 0], u: [4, 2, 1], v: [-1, -1, 2] },
  td7: { A: [1, 2, 3], u: [-2, -1, -1], v: [-1, -1, -2], abc: true },
};
const vectorielPlan = {
  id: 'an-vectoriel-plan', chapters: ['an-0'], title: 'Produit vectoriel et plan',
  intro: "Deux vecteurs u et v partent de A et dirigent un plan. Leur produit vectoriel est normal à ce plan et sa norme est l'aire du parallélogramme. Fais tourner v : regarde la flèche violette grandir, s'annuler puis se retourner.",
  view: { r: 17, th: 0.95, ph: -0.25 },
  controls: [
    { id: 'cas', type: 'select', label: 'Vecteurs', options: [['libre', 'Réglables (dans le plan xOy)'], ['cours', 'Cours : u(1, −2, 3), v(0, −1, 2)'], ['td6', 'TD ex. 6 : u(4, 2, 1), v(−1, −1, 2)'], ['td7', 'TD ex. 7 : plan (ABC)']], value: 'libre' },
    { id: 'al', label: 'Angle (u, v)', unit: '°', min: 0, max: 360, step: 5, value: 60, when: (P) => P.cas === 'libre' },
    { id: 'nu', label: 'Norme de u', min: 1, max: 3, step: 0.1, value: 3, when: (P) => P.cas === 'libre' },
    { id: 'nv', label: 'Norme de v', min: 1, max: 3, step: 0.1, value: 2, when: (P) => P.cas === 'libre' },
    { id: 'proj', type: 'toggle', label: 'Projeté orthogonal de v sur u', value: false },
  ],
  build(stage, P) {
    const cas = VP[P.cas], al = P.al * deg, A = cas ? cas.A : [0, 0, 0];
    const u = cas ? cas.u : [0, P.nu, 0], v = cas ? cas.v : [-P.nv * Math.sin(al), P.nv * Math.cos(al), 0];
    const w = cross(u, v), nu = len(u), nv = len(v), nw = len(w), uv = dot(u, v);
    const ang = Math.acos(Math.max(-1, Math.min(1, uv / (nu * nv)))), sin = Math.sin(ang), col = nw < 1e-6;
    const s = Math.min(1, 3.4 / Math.max(nu, nv)), kw = cas && nw * s * s <= 4.2 ? 1 : 0.5, a = mul(A, s), U = mul(u, s), V = mul(v, s), W = mul(w, kw * s * s);
    stage.axes(4.2);
    const e1 = unit(u), ev = unit(add(v, e1, -dot(v, e1))), e3 = unit(w);
    if (!col) {
      const ctr = add(a, add(U, V), 0.5);
      stage.points(cloud.rect(6.4, 6.4, 24, 24, (p, q) => add(add(ctr, e1, p), ev, q)), { color: AN, size: 0.06, opacity: 0.45 });
      quad(stage, ctr, mul(U, 0.5), mul(V, 0.5), AN, 0.16);
      square(stage, a, e1, e3); square(stage, a, unit(v), e3);
      stage.line(seq(28, (k) => add(add(a, e1, 0.75 * Math.cos(k * ang)), ev, 0.75 * Math.sin(k * ang))), { color: C.white, opacity: 0.8 });
      stage.label(`${fx(ang / deg, 0)}°`, add(add(a, e1, 1.15 * Math.cos(ang / 2)), ev, 1.15 * Math.sin(ang / 2)), { cls: 'small' });
    }
    stage.arrow(a, U, { color: C.pos, width: 0.045 });
    stage.arrow(a, V, { color: C.neg, width: 0.045 });
    stage.arrow(a, W, { color: AN, width: 0.055 });
    stage.points([a], { color: C.white, size: 0.5 });
    stage.label('A', a, { dx: -6, dy: 18 });
    stage.label(T(R`\vec u`), add(a, U, 0.6), { color: C.pos, dy: 16 });
    stage.label(T(R`\vec v`), add(a, V, 0.6), { color: C.neg, dy: -15 });
    if (cas?.abc) { stage.label('B', add(a, U), { dx: 14 }); stage.label('C', add(a, V), { dx: 14 }); }
    if (!col) stage.label(T(R`\vec u\wedge\vec v`), add(a, W, 1.1), { color: AN, dy: -16 });
    const lam = uv / (nu * nu), vp = mul(u, lam);
    if (P.proj) {
      const VPd = mul(U, lam);
      stage.arrow(a, VPd, { color: C.B, width: 0.065 });
      stage.line([add(a, V), add(a, VPd)], { color: C.white, opacity: 0.55 });
      if (!col) square(stage, add(a, VPd), mul(e1, lam > 0 ? -1 : 1), ev, 0.2);
      stage.label(T(R`\vec v_{\vec u}`), add(a, VPd), { color: C.B, dy: 18 });
    }
    const sens = cas
      ? (P.cas === 'cours' ? `Vérifie comme dans le cours : $\\vec u\\cdot(\\vec u\\wedge\\vec v) = ${nb(dot(u, w))}$ et $\\vec v\\cdot(\\vec u\\wedge\\vec v) = ${nb(dot(v, w))}$.`
        : P.cas === 'td6' ? `Vecteur unitaire normal à $\\vec u$ et $\\vec v$ : $\\dfrac{\\vec u\\wedge\\vec v}{\\|\\vec u\\wedge\\vec v\\|} = ${vec(unit(w))}$.`
          : `$\\vec u = \\overrightarrow{AB}$, $\\vec v = \\overrightarrow{AC}$. Dans l'équation, $B$ donne $${nb(dot(w, add(add(A, u), A, -1)))}$ et $C$ donne $${nb(dot(w, add(add(A, v), A, -1)))}$ : ils sont bien dans le plan.`)
      : col ? 'Vecteurs colinéaires : le parallélogramme est aplati, son aire est nulle.'
        : P.al < 180 ? R`$(\vec u, \vec v, \vec u\wedge\vec v)$ est un trièdre direct, comme $(\vec i, \vec j, \vec k)$ : règle de la main droite.`
          : R`$\vec v$ est passé de l'autre côté de $\vec u$ : la flèche se retourne. C'est la règle $\vec u\wedge\vec v = -\,\vec v\wedge\vec u$.`;
    return { info: [
      { k: 'Produit vectoriel', v: `$\\vec u = ${vec(u)}$, $\\vec v = ${vec(v)}$ donnent $\\vec u\\wedge\\vec v = (yz'-zy',\\ zx'-xz',\\ xy'-yx') = ${vec(w)}$` },
      { k: 'Norme', v: `$\\|\\vec u\\|\\,\\|\\vec v\\|\\,|\\sin(\\vec u,\\vec v)| = ${fm(nu)}\\times${fm(nv)}\\times${fm(sin)} = ${fm(nu * nv * sin)}$, et $\\|\\vec u\\wedge\\vec v\\| = ${fm(nw)}$ : l'aire du parallélogramme.` },
      { k: 'Plan (A, u, v)', v: col ? R`$\vec u\wedge\vec v = \vec 0$ : $\vec u$ et $\vec v$ sont colinéaires, ils ne dirigent pas un plan.` : `vecteur normal $\\vec n = \\vec u\\wedge\\vec v$, point $A${vec(A)}$ : $\\overrightarrow{AM}\\cdot\\vec n = 0$, soit $${eqPlan(w, -dot(w, A))}$` },
      P.proj
        ? { k: 'Projeté', v: `$\\vec u\\cdot\\vec v = ${nb(uv)}$, donc $\\vec v_{\\vec u} = \\dfrac{\\vec u\\cdot\\vec v}{\\|\\vec u\\|^2}\\,\\vec u = ${vec(vp)}$` + (Math.abs(uv) < 1e-9 ? ' : vecteurs orthogonaux.' : '') }
        : { k: 'Lecture', v: sens },
      { k: 'Dessin', v: (s < 1 ? `figure réduite (échelle ${fx(s)})` : 'figure à l\'échelle') + (kw < 1 ? `, sauf la flèche violette, tracée ${s < 1 ? 'encore ' : ''}deux fois plus courte que $\\vec u\\wedge\\vec v$.` : '.') },
    ] };
  },
};

// ============================================================================
// Chapitre 1 : limite en (0, 0), le chemin compte
const LIM = {
  ex6: { opt: 'Cours ex. 6 : (x² − y²)/(x² + y²)', f: (x, y) => (x * x - y * y) / (x * x + y * y), tex: R`\dfrac{x^2-y^2}{x^2+y^2}`, pol: R`\cos^2\theta-\sin^2\theta`, zs: 1.5, dz: 0.25,
    why: R`$f(x,0)\to 1$ mais $f(x,x)\to 0$ : deux chemins, deux limites, donc pas de limite en $(0,0)$. Le cercle blanc garde la même amplitude quand $r\to 0$.` },
  pol: { opt: 'Cours (polaires) : x²y/(x² + y²)', f: (x, y) => x * x * y / (x * x + y * y), tex: R`\dfrac{x^2y}{x^2+y^2}`, pol: R`r\cos^2\theta\,\sin\theta`, zs: 2.6, dz: 0.1,
    why: R`$|f| = r\cos^2\theta\,|\sin\theta| \le r \to 0$ quel que soit $\theta$ : la limite vaut $0$. Le cercle blanc s'aplatit quand $r\to 0$.` },
  ex5: { opt: 'Cours ex. 5 : xy³/(x² + y²)', f: (x, y) => x * y ** 3 / (x * x + y * y), tex: R`\dfrac{xy^3}{x^2+y^2}`, pol: R`r^2\cos\theta\,\sin^3\theta`, zs: 1.9, dz: 0.15,
    why: R`$|f(x,y)| \le y^2$ (cours) et $y^2\to 0$ : par le théorème des gendarmes, la limite vaut $0$.` },
  td2: { opt: 'TD ex. 1 : (x − y)²/(x² + y²)', f: (x, y) => (x - y) ** 2 / (x * x + y * y), tex: R`\dfrac{(x-y)^2}{x^2+y^2}`, pol: R`1-2\cos\theta\,\sin\theta`, zs: 1.4, dz: 0.25,
    why: R`$f(x,0)\to 1$ mais $f(x,x) = 0$ : pas de limite en $(0,0)$.` },
  piege: { opt: 'Piège : x²y/(x⁴ + y²)', f: (x, y) => x * x * y / (x ** 4 + y * y), tex: R`\dfrac{x^2y}{x^4+y^2}`, pol: R`\dfrac{r\cos^2\theta\,\sin\theta}{r^2\cos^4\theta+\sin^2\theta}`, zs: 3.4, dz: 0.1,
    why: R`Sur toute droite la limite vaut $0$, mais sur la parabole $y = x^2$ elle vaut $\tfrac12$ : pas de limite. Des directions usuelles d'accord ne prouvent rien, il faut un argument valable pour tous les chemins.` },
};
const limiteChemins = {
  id: 'an-limite-chemins', chapters: ['an-1'], title: 'Limite en (0, 0) : le chemin compte',
  intro: "La surface est z = f(x, y) autour de l'origine. Le point M descend vers O le long du trait jaune. Change de chemin : si la hauteur d'arrivée change, f n'a pas de limite. Le cercle blanc montre toutes les valeurs de f à la distance r.",
  view: { r: 19.5, th: 0.92, ph: -1.0 },
  controls: [
    { id: 'fn', type: 'select', label: 'Fonction', options: Object.entries(LIM).map(([k, s]) => [k, s.opt]), value: 'ex6' },
    { id: 'chemin', type: 'select', label: 'Chemin vers (0, 0)', options: [['droite', 'Demi-droite d\'angle θ'], ['parab', 'Parabole y = x²']], value: 'droite' },
    { id: 'th', label: 'Angle θ du chemin', unit: '°', min: 0, max: 360, step: 5, value: 25, when: (P) => P.chemin === 'droite' },
    { id: 'r', label: 'Distance r à l\'origine', min: 0.05, max: 2, step: 0.05, value: 1.4, when: (P) => P.chemin === 'droite' },
    { id: 'xp', label: 'Abscisse x de M sur la parabole', min: 0.05, max: 1.25, step: 0.05, value: 1, when: (P) => P.chemin === 'parab' },
  ],
  build(stage, P) {
    const F = LIM[P.fn], f = F.f, S = 1.75, RM = 2, par = P.chemin === 'parab', th = P.th * deg, c = Math.cos(th), s = Math.sin(th);
    const at = (x, y) => [S * x, S * y, F.zs * f(x, y)];
    stage.axes(4.2);
    const pos = [], vals = [];
    for (let i = 1; i <= 46; i++) {
      const r = RM * i / 46, n = Math.max(16, Math.round(2 * PI * r * S / 0.085));
      for (let j = 0; j < n; j++) { const t = 2 * PI * (j + (i % 2) / 2) / n, x = r * Math.cos(t), y = r * Math.sin(t), v = f(x, y); pos.push(S * x, S * y, F.zs * v); vals.push(v); }
    }
    bands(stage, pos, vals, F.dz, 0.095);
    // Directions usuelles x = 0, y = 0, x = y
    for (const d of [[1, 0], [0, 1], [Math.SQRT1_2, Math.SQRT1_2]]) for (const sg of [1, -1]) stage.line(seq(40, (k) => at(sg * d[0] * RM * (0.02 + 0.98 * k), sg * d[1] * RM * (0.02 + 0.98 * k))), { color: C.white, opacity: 0.28 });
    stage.line([[-S * RM * 0.78, -S * RM * 0.78, 0], [S * RM * 0.78, S * RM * 0.78, 0]], { color: C.white, opacity: 0.2 });
    stage.label('x = y', [S * RM * 0.84, S * RM * 0.84, 0], { cls: 'axis small' });
    // Chemin et point M
    const path = par ? (t) => [t, t * t] : (t) => [t * c, t * s], tM = par ? P.xp : P.r, tmax = par ? 1.25 : RM;
    const m = path(tM), M = at(...m), rr = Math.hypot(m[0], m[1]);
    for (const sg of par ? [1, -1] : [1]) {
      stage.line(seq(90, (k) => at(...path(sg * tmax * (0.01 + 0.99 * k)))), { color: C.sun, opacity: 0.95 });
      stage.line(seq(60, (k) => { const q = path(sg * tmax * k); return [S * q[0], S * q[1], 0]; }), { color: C.sun, opacity: 0.35 });
    }
    stage.line(seq(240, (k) => at(rr * Math.cos(2 * PI * k), rr * Math.sin(2 * PI * k))), { color: C.white, opacity: 0.6 });
    stage.line([[M[0], M[1], 0], M], { color: C.white, opacity: 0.4 });
    stage.points([M], { color: C.sun, size: 0.6 });
    stage.label('M', M, { dy: -16, color: C.sun });
    const eps = 1e-7, lp = f(...path(eps)), l3 = [f(0, eps), f(eps, 0), f(eps, eps)];
    stage.points([[0, 0, F.zs * lp]], { color: C.sun, size: 0.45 });
    stage.label(`arrivée : ${fx(lp)}`, [0, 0, F.zs * lp], { cls: 'small', color: C.sun, dx: -52 });
    let mn = Infinity, mx = -Infinity;
    for (let i = 0; i < 1440; i++) { const t = 2 * PI * i / 1440, v = f(rr * Math.cos(t), rr * Math.sin(t)); mn = Math.min(mn, v); mx = Math.max(mx, v); }
    mn = Math.min(mn, f(...m)); mx = Math.max(mx, f(...m));
    const same = Math.abs(l3[0] - l3[1]) < 1e-4 && Math.abs(l3[0] - l3[2]) < 1e-4;
    return { info: [
      { k: 'Fonction', v: `$f(x,y) = ${F.tex}$, non définie en $(0,0)$` },
      { k: 'Sur ce chemin', v: (par ? `$f(x, x^2) = ${fm(f(...m), 3)}$ en M, et tend vers $${fm(lp)}$ quand $x\\to 0$.` : `$f(r\\cos\\theta, r\\sin\\theta) = ${F.pol} = ${fm(f(...m), 3)}$ en M, et tend vers $${fm(lp)}$ quand $r\\to 0$.`) },
      { k: 'Directions usuelles', v: `$x = 0$ : $${fm(l3[0])}$, $y = 0$ : $${fm(l3[1])}$, $x = y$ : $${fm(l3[2])}$. ` + (same ? 'Identiques : on ne peut encore rien conclure.' : 'Deux valeurs différentes : pas de limite.') },
      { k: 'Cercle blanc', v: `à la distance $${fm(rr)}$ de l'origine, $f$ va de $${fm(mn)}$ à $${fm(mx)}$.` },
      { k: 'Conclusion', v: F.why },
    ] };
  },
};

// ============================================================================
// Chapitre 1 : dérivées partielles, gradient, Taylor à l'ordre 1
const DP = {
  cours: { opt: 'Cours : x³ − 3x²y² + y', f: (x, y) => x ** 3 - 3 * x * x * y * y + y, gx: (x, y) => 3 * x * x - 6 * x * y * y, gy: (x, y) => -6 * x * x * y + 1, tex: 'x^3-3x^2y^2+y', tx: '3x^2-6xy^2', ty: '-6x^2y+1', zs: 0.45, c: -1.5, dz: 0.5 },
  xy: { opt: 'TD : xy', f: (x, y) => x * y, gx: (x, y) => y, gy: (x) => x, tex: 'xy', tx: 'y', ty: 'x', zs: 0.9, c: 0, dz: 0.25 },
  para: { opt: 'Paraboloïde : x² + y²', f: (x, y) => x * x + y * y, gx: (x) => 2 * x, gy: (x, y) => 2 * y, tex: 'x^2+y^2', tx: '2x', ty: '2y', zs: 0.55, c: 2, dz: 0.5 },
  cos: { opt: 'TD : x cos x cos y', f: (x, y) => x * Math.cos(x) * Math.cos(y), gx: (x, y) => (Math.cos(x) - x * Math.sin(x)) * Math.cos(y), gy: (x, y) => -x * Math.cos(x) * Math.sin(y), tex: R`x\cos x\,\cos y`, tx: R`(\cos x-x\sin x)\cos y`, ty: R`-x\cos x\,\sin y`, zs: 2.4, c: 0, dz: 0.1 },
};
const deriveesPartielles = {
  id: 'an-derivees-partielles', chapters: ['an-1'], title: 'Dérivées partielles et gradient',
  intro: "On coupe la surface z = f(x, y) par deux plans verticaux qui passent par M. La pente de la coupe rose est la dérivée partielle en x, celle de la coupe bleue la dérivée en y. Réduis h : la sécante blanche rejoint la tangente.",
  view: { r: 16, th: 1.02, ph: -1.05 },
  controls: [
    { id: 'fn', type: 'select', label: 'Fonction', options: Object.entries(DP).map(([k, s]) => [k, s.opt]), value: 'cours' },
    { id: 'x0', label: 'x₀ de M', min: -1, max: 1, step: 0.05, value: 0.5 },
    { id: 'y0', label: 'y₀ de M', min: -1, max: 1, step: 0.05, value: -0.6 },
    { id: 'h', label: 'Pas h du taux d\'accroissement', min: 0.01, max: 0.5, step: 0.01, value: 0.4 },
    { id: 'plan', type: 'toggle', label: 'Plan tangent (Taylor à l\'ordre 1)', value: false },
  ],
  build(stage, P) {
    const F = DP[P.fn], f = F.f, L = 1.5, SX = 1.75, ZM = 2.8, { x0, y0, h } = P;
    const at = (x, y) => [SX * x, SX * y, F.zs * (f(x, y) - F.c)], ok = (p) => Math.abs(p[2]) <= ZM;
    stage.axes(3.6, ['x', 'y', 'z'], 0.2);
    const pos = [], vals = [], n = 84;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = -L + 2 * L * i / (n - 1), y = -L + 2 * L * j / (n - 1), p = at(x, y);
      if (ok(p)) { pos.push(...p); vals.push(f(x, y)); }
    }
    bands(stage, pos, vals, F.dz, 0.09);
    const M = at(x0, y0), f0 = f(x0, y0), gx = F.gx(x0, y0), gy = F.gy(x0, y0);
    const cx = seq(120, (k) => at(-L + 2 * L * k, y0)), cy = seq(120, (k) => at(x0, -L + 2 * L * k));
    runs(stage, cx, ok, { color: C.pos, opacity: 0.85 }); runs(stage, cy, ok, { color: C.neg, opacity: 0.85 });
    const tx = unit([SX, 0, F.zs * gx]), ty = unit([0, SX, F.zs * gy]);
    stage.line([add(M, tx, -1.3), add(M, tx, 1.3)], { color: C.pos, opacity: 1 });
    stage.line([add(M, ty, -1.3), add(M, ty, 1.3)], { color: C.neg, opacity: 1 });
    stage.label(T(R`y = y_0`), add(M, tx, x0 > 0 ? -1.6 : 1.6), { color: C.pos, cls: 'small' });
    stage.label(T(R`x = x_0`), add(M, ty, y0 > 0 ? -1.6 : 1.6), { color: C.neg, cls: 'small' });
    // Sécantes de pas h
    const tauxX = (f(x0 + h, y0) - f0) / h, tauxY = (f(x0, y0 + h) - f0) / h;
    for (const [q, t] of [[at(x0 + h, y0), tauxX, 0], [at(x0, y0 + h), tauxY, 1]]) {
      const d = unit(add(q, M, -1));
      stage.line([add(M, d, -0.9), add(M, d, 1.5)], { color: C.white, opacity: 0.6 });
      stage.points([q], { color: C.white, size: 0.32 });
    }
    if (P.plan) quad(stage, M, [SX * 0.5, 0, F.zs * gx * 0.5], [0, SX * 0.5, F.zs * gy * 0.5], C.white, 0.1);
    const gn = Math.hypot(gx, gy), gl = 2.2 * Math.tanh(gn / 2), G = gn > 1e-9 ? [gx / gn * gl, gy / gn * gl, 0] : [0, 0, 0];
    stage.arrow(M, G, { color: C.sun, width: 0.05 });
    if (gn > 0.05) stage.label(T(R`\nabla f`), add(M, G, 1.15), { color: C.sun, dy: -10 });
    stage.points([M], { color: C.sun, size: 0.6 });
    stage.label('M', M, { dy: 18, color: C.sun });
    const lin = f0 + h * gx + h * gy, vrai = f(x0 + h, y0 + h);
    return { info: [
      { k: 'Fonction', v: `$f(x,y) = ${F.tex}$, $f(M) = ${fm(f0)}$` },
      { k: 'En x (y fixé)', v: `taux $\\dfrac{f(x_0+h,\\,y_0)-f(x_0,\\,y_0)}{h} = ${fm(tauxX, 3)}$, et $\\dfrac{\\partial f}{\\partial x} = ${F.tx} = ${fm(gx, 3)}$` },
      { k: 'En y (x fixé)', v: `taux $\\dfrac{f(x_0,\\,y_0+h)-f(x_0,\\,y_0)}{h} = ${fm(tauxY, 3)}$, et $\\dfrac{\\partial f}{\\partial y} = ${F.ty} = ${fm(gy, 3)}$` },
      { k: 'Gradient', v: `$\\nabla f(M) = \\left(\\dfrac{\\partial f}{\\partial x},\\dfrac{\\partial f}{\\partial y}\\right) = (${fm(gx)}\\,;\\,${fm(gy)})$, de norme $${fm(gn)}$` + (gn < 0.03 ? ' : la surface est à plat en M.' : '.') },
      P.plan
        ? { k: 'Taylor ordre 1', v: `le plan est $f(x_0+h, y_0+k) \\approx f(M) + h\\,\\dfrac{\\partial f}{\\partial x} + k\\,\\dfrac{\\partial f}{\\partial y}$. Pour $h = k = ${fm(h)}$ : $${fm(lin, 3)}$ au lieu de $${fm(vrai, 3)}$. L'écart est d'ordre 2.` }
        : { k: 'Lecture', v: 'On dérive en x en traitant y comme une constante : on reste sur la coupe rose. La flèche jaune (le gradient) se lit dans le plan (x, y) : elle indique la direction où f monte le plus vite.' },
    ] };
  },
};

// ============================================================================
// Chapitre 2 : divergence et rotationnel
const FLD = {
  rad: { opt: 'f = (x, y, z) (cours)', f: (x, y, z) => [x, y, z], tex: R`(x,\ y,\ z)`, div: () => 3, dtex: '1+1+1', rot: () => [0, 0, 0], rtex: R`(0-0,\ 0-0,\ 0-0)`,
    note: R`$\mathrm{rot}\,f = \vec 0$ sur $\mathbb R^3$ (ouvert étoilé) : $f$ dérive d'un potentiel, ici $\tfrac12(x^2+y^2+z^2)$.` },
  g: { opt: 'g = (z, x, y) (cours)', nm: 'g', f: (x, y, z) => [z, x, y], tex: R`(z,\ x,\ y)`, div: () => 0, dtex: '0+0+0', rot: () => [1, 1, 1], rtex: R`(1-0,\ 1-0,\ 1-0)`,
    note: R`$\mathrm{div}\,g = 0$ sur $\mathbb R^3$ : $g$ est un champ de rotationnel. Il ne dérive pas d'un potentiel car $\mathrm{rot}\,g \ne \vec 0$.` },
  tour: { opt: 'Tourbillon (−y, x, 0)', f: (x, y) => [-y, x, 0], tex: R`(-y,\ x,\ 0)`, div: () => 0, dtex: '0+0+0', rot: () => [0, 0, 2], rtex: R`(0,\ 0,\ 1-(-1))`,
    note: R`Même rotationnel partout : il mesure la rotation locale autour de M, pas autour de l'origine.` },
  cis: { opt: 'Cisaillement (y, 0, 0)', f: (x, y) => [y, 0, 0], tex: R`(y,\ 0,\ 0)`, div: () => 0, dtex: '0+0+0', rot: () => [0, 0, -1], rtex: R`(0,\ 0,\ 0-1)`,
    note: R`Piège : les lignes de champ sont droites et pourtant $\mathrm{rot}\,f \ne \vec 0$, car le champ est plus fort d'un côté de M que de l'autre.` },
  cours: { opt: 'f = (x + y², yz + 2, zeˣ) (cours)', f: (x, y, z) => [x + y * y, y * z + 2, z * Math.exp(x)], tex: R`(x+y^2,\ yz+2,\ ze^x)`, div: (x, y, z) => 1 + z + Math.exp(x), dtex: '1+z+e^x', rot: (x, y, z) => [-y, -z * Math.exp(x), -2 * y], rtex: R`(-y,\ -ze^x,\ -2y)`,
    note: 'Ici la divergence et le rotationnel dépendent du point : déplace M et compare avec les formules du cours.' },
  td: { opt: 'F = (x², y², z²) (TD ex. 4)', nm: 'F', f: (x, y, z) => [x * x, y * y, z * z], tex: R`(x^2,\ y^2,\ z^2)`, div: (x, y, z) => 2 * (x + y + z), dtex: '2x+2y+2z', rot: () => [0, 0, 0], rtex: R`(0,\ 0,\ 0)`,
    note: R`$\mathrm{rot}\,F = \vec 0$ sur $\mathbb R^3$ étoilé : champ de gradient, de potentiel $\tfrac13(x^3+y^3+z^3)$. La divergence change de signe avec $x+y+z$.` },
};
const GL = [[-0.8611363116, 0.3478548451], [-0.3399810436, 0.6521451549], [0.3399810436, 0.6521451549], [0.8611363116, 0.3478548451]];
const divRot = {
  id: 'an-div-rot', chapters: ['an-2'], title: 'Divergence et rotationnel',
  intro: "Les particules violettes suivent le champ. Sur la sphère jaune, les flèches claires montrent le champ vu depuis M, soit f(X) − f(M). Si elles s'écartent, la divergence est positive. Si elles tournent, la flèche verte (le rotationnel) est leur axe.",
  view: { r: 16, th: 1.05, ph: -0.9 },
  controls: [
    { id: 'champ', type: 'select', label: 'Champ de vecteurs', options: Object.entries(FLD).map(([k, s]) => [k, s.opt]), value: 'tour' },
    { id: 'mx', label: 'x de M', min: -2, max: 2, step: 0.1, value: 1.2 },
    { id: 'my', label: 'y de M', min: -2, max: 2, step: 0.1, value: 0.8 },
    { id: 'mz', label: 'z de M', min: -2, max: 2, step: 0.1, value: 0.5 },
  ],
  build(stage, P) {
    const F = FLD[P.champ], f = F.f, nm = F.nm || 'f', M = [P.mx, P.my, P.mz], rho = 0.85, B = 3.1;
    stage.axes(4.4, ['x', 'y', 'z'], 0.22);
    const field = (p, o) => { const v = f(p[0], p[1], p[2]); o[0] = v[0]; o[1] = v[1]; o[2] = v[2]; }, out = (p) => Math.max(Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])) > B;
    for (const x of [-2, 0, 2]) for (const y of [-2, 0, 2]) for (const z of [-2, 0, 2]) for (const dir of [1, -1]) {
      const pts = trace(field, [x + 0.3, y - 0.2, z + 0.1], { h: 0.08, max: 60, dir, stop: out });
      if (pts.length > 1) stage.line(pts, { color: AN, opacity: 0.2 });
    }
    stage.flow({ n: 1000, spawn: () => [rnd(-B, B), rnd(-B, B), rnd(-B, B)], field, speed: 1, life: 3.5, color: AN, size: 0.085, alive: (p) => Math.max(Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])) < B + 0.1 });
    // Sphère test et champ relatif f(X) − f(M)
    const fM = f(...M), dirs = cloud.sphere(1, 16), rel = dirs.map((d) => add(f(...add(M, d, rho)), fM, -1)), kmax = Math.max(1e-9, ...rel.map(len));
    stage.mesh(new THREE.SphereGeometry(rho, 28, 18), { color: C.sun, opacity: 0.05 }).position.set(...M);
    stage.points(cloud.sphere(rho, 150, M), { color: C.sun, size: 0.055, opacity: 0.6 });
    dirs.forEach((d, i) => stage.arrow(add(M, d, rho), mul(rel[i], 0.8 / kmax), { color: C.E, width: 0.022 }));
    stage.points([M], { color: C.sun, size: 0.55 });
    stage.label('M', M, { dy: 16, color: C.sun });
    // Valeurs exactes (formules) et mesures sur une petite sphère et un petit cercle
    const dv = F.div(...M), rt = F.rot(...M), nr = len(rt), e = 0.05;
    let flux = 0, circ = 0;
    for (const [mu, wk] of GL) for (let j = 0; j < 16; j++) { const t = 2 * PI * j / 16, sn = Math.sqrt(1 - mu * mu), d = [sn * Math.cos(t), sn * Math.sin(t), mu]; flux += wk * dot(f(...add(M, d, e)), d); }
    flux *= 3 / (32 * e);
    const nh = nr > 1e-9 ? unit(rt) : [0, 0, 1], e1 = unit(cross(nh, Math.abs(nh[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0])), e2 = cross(nh, e1);
    for (let j = 0; j < 32; j++) { const t = 2 * PI * j / 32, q = add(add(M, e1, e * Math.cos(t)), e2, e * Math.sin(t)); circ += dot(f(...q), add(mul(e1, -Math.sin(t)), e2, Math.cos(t))); }
    circ /= 16 * e;
    if (nr > 0.005) {
      const Lr = Math.min(2.6, 0.9 * nr), rr = rho * 1.3, ring = (t) => add(add(M, e1, rr * Math.cos(t)), e2, rr * Math.sin(t));
      stage.arrow(M, mul(nh, Lr), { color: C.B, width: 0.055 });
      stage.label(T(`\\mathrm{rot}\\,${nm}`), add(M, nh, Lr + 0.35), { color: C.B });
      stage.line(seq(64, (k) => ring(2 * PI * k)), { color: C.B, opacity: 0.8 });
      for (const t of [0.4, 0.4 + PI]) stage.arrow(ring(t), mul(add(mul(e1, -Math.sin(t)), e2, Math.cos(t)), 0.45), { color: C.B, width: 0.03 });
    }
    const dtxt = Math.abs(dv) < 0.005 ? 'il entre dans la sphère autant de champ qu\'il en sort' : dv > 0 ? 'il sort de la sphère plus de champ qu\'il n\'en entre' : 'il entre dans la sphère plus de champ qu\'il n\'en sort';
    const rtxt = nr < 0.005 ? 'rien ne tourne' : 'le champ tourne autour de la flèche verte';
    return { info: [
      { k: 'Champ', v: `$${nm}(x,y,z) = ${F.tex}$, $${nm}(M) = ${vec(fM)}$` },
      { k: 'Divergence', v: `$\\mathrm{div}\\,${nm} = \\dfrac{\\partial f_1}{\\partial x}+\\dfrac{\\partial f_2}{\\partial y}+\\dfrac{\\partial f_3}{\\partial z} = ${F.dtex} = ${fm(dv)}$ en M` },
      { k: 'Rotationnel', v: `$\\mathrm{rot}\\,${nm} = \\nabla\\wedge ${nm} = ${F.rtex} = ${vec(rt)}$ en M, de norme $${fm(nr)}$` },
      { k: 'Mesure autour de M', v: `sur une sphère de rayon $0{,}05$, flux sortant / volume $= ${fm(flux)}$. Sur un cercle de rayon $0{,}05$ ${nr > 0.005 ? 'autour de la flèche verte' : 'horizontal'}, circulation / aire $= ${fm(circ)}$.` },
      { k: 'Lecture', v: `Autour de M, ${dtxt} et ${rtxt}. ${F.note}` },
    ] };
  },
};

// ============================================================================
// Chapitre 3 : courbes paramétrées du plan
const CRV = {
  cercle: { opt: 'Cercle de centre O, de rayon 2', a: 0, b: 2 * PI, g: (t) => [2 * Math.cos(t), 2 * Math.sin(t)], nm: R`\theta`, ptex: R`\gamma : [0, 2\pi]\to\mathbb R^2,\ \theta\mapsto(2\cos\theta,\ 2\sin\theta)`, eq: 'x^2+y^2 = 4', chk: (x, y) => `x^2+y^2 = ${fm(x * x + y * y)}`, ctr: [0, 0], sc: 1.15, ang: 1,
    note: R`$\theta$ est l'angle polaire de M. Un tour complet dans le sens direct : le cercle est une courbe fermée.` },
  demi: { opt: 'Cours : (cos θ, sin θ) sur [0, π]', a: 0, b: PI, g: (t) => [Math.cos(t), Math.sin(t)], nm: R`\theta`, ptex: R`\gamma : [0, \pi]\to\mathbb R^2,\ \theta\mapsto(\cos\theta,\ \sin\theta)`, eq: R`x^2+y^2 = 1,\ y\ge 0`, chk: (x, y) => `x^2+y^2 = ${fm(x * x + y * y)}`, ctr: [0, 0.5], sc: 2.5, ang: 1,
    note: R`Arc du demi-cercle supérieur de centre O et de rayon 1, parcouru de $(1, 0)$ vers $(-1, 0)$.` },
  double: { opt: 'Cours : (cos 2θ, sin 2θ) sur [0, π/2]', a: 0, b: PI / 2, g: (t) => [Math.cos(2 * t), Math.sin(2 * t)], nm: R`\theta`, ptex: R`\gamma : \left[0, \tfrac{\pi}{2}\right]\to\mathbb R^2,\ \theta\mapsto(\cos 2\theta,\ \sin 2\theta)`, eq: R`x^2+y^2 = 1,\ y\ge 0`, chk: (x, y) => `x^2+y^2 = ${fm(x * x + y * y)}`, ctr: [0, 0.5], sc: 2.5, ang: 2,
    note: R`Réponse à la question du cours : c'est le même demi-cercle. L'angle polaire de M est $2\theta$, donc $\theta\in[0, \pi/2]$ suffit. Une même courbe a plusieurs paramétrisations.` },
  ellipse: { opt: 'Ellipse a = 3, b = 2', a: 0, b: 2 * PI, g: (t) => [3 * Math.cos(t), 2 * Math.sin(t)], nm: R`\theta`, ptex: R`\gamma : [0, 2\pi]\to\mathbb R^2,\ \theta\mapsto(a\cos\theta,\ b\sin\theta)`, eq: R`\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2} = 1,\ a = 3,\ b = 2`, chk: (x, y) => R`\dfrac{x^2}{9}+\dfrac{y^2}{4} = ` + fm(x * x / 9 + y * y / 4), ctr: [0, 0], sc: 1.05, ell: true },
  parab: { opt: 'Parabole y = ½(x − 1)² − 1', a: -2, b: 4, g: (t) => [t, 0.5 * (t - 1) ** 2 - 1], nm: 't', ptex: R`\gamma : [-2, 4]\to\mathbb R^2,\ t\mapsto\left(t,\ a(t-b)^2+c\right)`, eq: R`y = a(x-b)^2+c,\ a = \tfrac12,\ b = 1,\ c = -1`, chk: (x, y) => `y - a(x-b)^2 - c = ${fm(y - 0.5 * (x - 1) ** 2 + 1)}`, ctr: [1, 1.2], sc: 1.02,
    note: R`On prend $x = t$ comme paramètre. La parabole n'est pas une courbe fermée : sur $\mathbb R$ entier elle n'a ni origine ni extrémité, ici on n'en parcourt qu'un arc.` },
  seg: { opt: 'Cours : segment [A, B], A(1, 2), B(−1, 3)', a: 0, b: 1, g: (t) => [1 - 2 * t, 2 + t], nm: 't', ptex: R`\gamma : [0, 1]\to\mathbb R^2,\ t\mapsto A + t\,\overrightarrow{AB} = (1-2t,\ 2+t)`, eq: R`x+2y-5 = 0,\ -1\le x\le 1`, chk: (x, y) => `x+2y-5 = ${fm(x + 2 * y - 5)}`, ctr: [0, 1.7], sc: 1.7, ab: true,
    note: R`$t = 0$ donne A, $t = 1$ donne B. Le vecteur directeur est $\overrightarrow{AB} = (-2, 1)$.` },
  rect: { opt: 'TD ex. 1 : rectangle ABCD, sens direct', a: 0, b: 4, g: (t) => { const V = [[2, 1], [-1, 1], [-1, -1], [2, -1], [2, 1]], k = Math.min(3, Math.floor(t)), s = t - k; return [V[k][0] + s * (V[k + 1][0] - V[k][0]), V[k][1] + s * (V[k + 1][1] - V[k][1])]; }, nm: 't', ptex: R`[AB] : (2-3t,\ 1),\ \ [BC] : (-1,\ 1-2t),\ \ [CD] : (-1+3t,\ -1),\ \ [DA] : (2,\ -1+2t),\ \ t\in[0,1]`, eq: R`\text{bord de }[-1, 2]\times[-1, 1]`, ctr: [0.5, 0], sc: 1.6, rect: true,
    note: 'Une paramétrisation par côté, chacune sur [0, 1]. Sens direct : on tourne dans le sens trigonométrique, l\'intérieur reste à gauche.' },
};
const courbesParam = {
  id: 'an-courbes-param', chapters: ['an-3'], title: 'Courbes paramétrées : parcours et orientation',
  intro: "Une paramétrisation γ fait correspondre un point du plan à chaque valeur du paramètre. Fais avancer le paramètre : M part de l'origine γ(a) et va vers l'extrémité γ(b). Une courbe paramétrée est orientée.",
  flat: true,
  controls: [
    { id: 'c', type: 'select', label: 'Courbe', options: Object.entries(CRV).map(([k, s]) => [k, s.opt]), value: 'cercle' },
    { id: 'u', label: 'Avancement dans l\'intervalle [a, b]', unit: ' %', min: 0, max: 100, step: 1, value: 30 },
    { id: 'inv', type: 'toggle', label: 'Inverser le sens de parcours', value: false },
  ],
  build(stage, P) {
    const K = CRV[P.c], { a, b } = K, g = P.inv ? (t) => K.g(a + b - t) : K.g, t = a + (b - a) * P.u / 100;
    const hx = 4.7 / K.sc, hy = 3 / K.sc, xr = [K.ctr[0] - hx, K.ctr[0] + hx], yr = [K.ctr[1] - hy, K.ctr[1] + hy];
    const ticks = (r) => { const o = []; for (let i = Math.ceil(r[0] + 0.2); i <= r[1] - 0.2; i++) if (i) o.push(i); return o; };
    const fr = plane2d(stage, { x: xr, y: yr, w: 9.4, h: 6, xl: 'x', yl: 'y', xt: ticks(xr), yt: ticks(yr) });
    const N = 240, full = seq(N, (k) => g(a + (b - a) * k)), done = full.slice(0, Math.floor(N * P.u / 100) + 1), m = g(t);
    fr.poly(full, { color: AN, opacity: 0.32 });
    fr.poly([...done, m], { color: AN, opacity: 1 });
    stage.points([...done, m].map((p) => fr.P(...p)), { color: AN, size: 0.07, opacity: 0.8 });
    for (const q of [0.125, 0.375, 0.625, 0.875]) {
      const tq = a + (b - a) * q, p0 = fr.P(...g(tq - 1e-4)), p1 = fr.P(...g(tq + 1e-4)), d = unit(add(p1, p0, -1));
      stage.arrow(add(fr.P(...g(tq)), d, -0.22), mul(d, 0.44), { color: AN, width: 0.035 });
    }
    const A0 = g(a), B0 = g(b), closed = Math.hypot(A0[0] - B0[0], A0[1] - B0[1]) < 1e-9;
    fr.dot(...A0, { color: C.white, size: 0.4 });
    if (closed) fr.text('origine = extrémité', ...A0, { cls: 'small', dx: -66, dy: K.rect ? 14 : -14 });
    else { fr.dot(...B0, { color: C.white, size: 0.4 }); fr.text('origine' + (K.ab ? (P.inv ? ' B' : ' A') : ''), ...A0, { cls: 'small', dy: -16 }); fr.text('extrémité' + (K.ab ? (P.inv ? ' A' : ' B') : ''), ...B0, { cls: 'small', dy: -16 }); }
    if (K.rect) [['A', 2, 1, 12, -12], ['B', -1, 1, -12, -12], ['C', -1, -1, -12, 12], ['D', 2, -1, 12, 12]].forEach(([nm, x, y, dx, dy]) => fr.text(nm, x, y, { dx, dy: closed && nm === 'A' ? -12 : dy }));
    const pa = Math.atan2(m[1], m[0]), pol = pa < -1e-9 ? pa + 2 * PI : Math.abs(pa) < 1e-9 && P.u > 50 && K.b > 6 && !P.inv ? 2 * PI : Math.max(0, pa);
    if (K.ang || K.ell) fr.seg([0, 0], m, { color: C.white, opacity: 0.45 });
    if (K.ang && !P.inv && pol > 0.02) {
      const ra = 0.3 * Math.hypot(m[0], m[1]) + 0.12;
      fr.poly(seq(48, (k) => [ra * Math.cos(k * pol), ra * Math.sin(k * pol)]), { color: C.white, opacity: 0.85 });
      fr.text(T(K.ang === 2 ? R`2\theta` : R`\theta`), 1.45 * ra * Math.cos(pol / 2), 1.45 * ra * Math.sin(pol / 2), { cls: 'small' });
    }
    fr.dot(...m, { color: C.sun, size: 0.6 });
    fr.text(T(`\\gamma(${K.nm})`), ...m, { color: C.sun, dy: -20 });
    let tl = t, where = '';
    if (K.rect) { const tt = P.inv ? a + b - t : t, k = Math.min(3, Math.floor(tt)); tl = tt - k; where = ` sur $[${['AB', 'BC', 'CD', 'DA'][k]}]$`; }
    const note = K.ell
      ? `Piège : $\\theta$ n'est pas l'angle polaire de M quand $a \\ne b$. Ici le paramètre vaut $${fx((P.inv ? a + b - t : t) / deg, 0)}°$ alors que M est vu depuis O sous l'angle $${fx(pol / deg, 0)}°$.`
      : K.note;
    return { info: [
      { k: 'Paramétrisation', v: `$${K.ptex}$` },
      { k: 'Équation cartésienne', v: `$${K.eq}$` },
      { k: 'Point courant', v: `$${K.nm} = ${fm(tl)}$${where} : $\\gamma(${K.nm}) = (${fm(m[0])}\\,;\\,${fm(m[1])})$` + (K.chk ? `, et on a bien $${K.chk(m[0], m[1])}$.` : '.') },
      { k: 'Parcours', v: `de $(${nb(A0[0])}\\,;\\,${nb(A0[1])})$ vers $(${nb(B0[0])}\\,;\\,${nb(B0[1])})$ : ` + (closed ? 'origine et extrémité confondues, la courbe est fermée.' : 'la courbe n\'est pas fermée.') },
      { k: P.inv ? 'Sens inversé' : 'Lecture', v: P.inv ? `On remplace $${K.nm}$ par $a + b - ${K.nm}$ : mêmes points, parcourus dans l'autre sens. L'origine et l'extrémité s'échangent. L'orientation comptera dans les intégrales curvilignes.` : note },
    ] };
  },
};

// ============================================================================
// Chapitre 3 : décrire un solide en coordonnées cylindriques ou sphériques
const SOL = {
  cyl: { opt: 'Cylindre x² + y² ≤ R²', zmax: 4, rmax: () => 2, rt: 'R', set: R`x^2+y^2\le R^2,\ 0\le z\le b`, cst: R`R = 2,\ b = 4`, bnd: R`r\in[0, R],\ \theta\in[0, 2\pi],\ z\in[0, b]`, slice: 'de rayon constant $R$' },
  par: { opt: 'Paraboloïde x² + y² ≤ z', zmax: 4, rmax: (z) => Math.sqrt(z), rt: R`\sqrt z`, set: R`x^2+y^2\le z,\ 0\le z\le a`, cst: 'a = 4', bnd: R`0\le r\le\sqrt z,\ \theta\in[0, 2\pi],\ z\in[0, a]`, slice: R`de rayon $\sqrt z$` },
  cone: { opt: 'Cône x² + y² ≤ z²', zmax: 3, rmax: (z) => z, rt: 'z', set: R`x^2+y^2\le z^2,\ 0\le z\le a`, cst: 'a = 3', bnd: R`0\le r\le z,\ \theta\in[0, 2\pi],\ z\in[0, a]`, slice: 'de rayon $z$' },
  boule: { opt: 'Boule x² + y² + z² ≤ R²', sph: true, abc: [1, 1, 1], R: 3 },
  ell: { opt: 'Ellipsoïde x²/a² + y²/b² + z²/c² ≤ 1', sph: true, abc: [4, 3, 2], R: 1 },
};
const coordSolides = {
  id: 'an-coord-solides', chapters: ['an-3'], title: 'Solides : cylindriques ou sphériques',
  intro: "Un solide se décrit par des bornes sur les coordonnées d'un point M. Type cylindre : (r, θ, z), et la tranche à la hauteur z est un disque. Type boule : (r, θ, φ). Déplace M et regarde s'il reste dans le solide.",
  view: { r: 17, th: 1.12, ph: -0.7 },
  controls: [
    { id: 'sol', type: 'select', label: 'Solide', options: Object.entries(SOL).map(([k, s]) => [k, s.opt]), value: 'par' },
    { id: 'r', label: 'r', min: 0, max: 3.5, step: 0.1, value: 1.2, when: (P) => !SOL[P.sol].sph },
    { id: 'rs', label: 'r', min: 0, max: 3.5, step: 0.1, value: 2.4, when: (P) => P.sol === 'boule' },
    { id: 're', label: 'r (dans la boule unité)', min: 0.1, max: 1.3, step: 0.05, value: 0.8, when: (P) => P.sol === 'ell' },
    { id: 'th', label: 'θ (depuis Ox, dans le plan xOy)', unit: '°', min: 0, max: 360, step: 5, value: 50 },
    { id: 'z', label: 'z', min: 0, max: 4.5, step: 0.1, value: 2.5, when: (P) => !SOL[P.sol].sph },
    { id: 'ph', label: 'φ (depuis Oz)', unit: '°', min: 0, max: 180, step: 5, value: 55, when: (P) => !!SOL[P.sol].sph },
  ],
  build(stage, P) {
    const K = SOL[P.sol], th = P.th * deg, ct = Math.cos(th), st = Math.sin(th);
    const z0 = K.sph ? 0 : -K.zmax / 2, W = (p) => [p[0], p[1], p[2] + z0], O = W([0, 0, 0]);
    [[4.2, 0, 0], [0, 4.2, 0], [0, 0, K.sph ? 4.2 : K.zmax + 1.2]].forEach((e, i) => { stage.line([O, W(e)], { opacity: 0.28 }); stage.label('xyz'[i], W(mul(e, 1.05)), { cls: 'axis' }); });
    const thArc = (rad, M1, arc = true) => {
      stage.line([O, W(M1)], { color: C.white, opacity: 0.4 });
      if (arc && th > 0.03) { stage.line(seq(48, (k) => W([rad * Math.cos(k * th), rad * Math.sin(k * th), 0])), { color: C.neg, opacity: 0.95 }); stage.label(T(R`\theta`), W([(rad + 0.35) * Math.cos(th / 2), (rad + 0.35) * Math.sin(th / 2), 0]), { color: C.neg }); }
      stage.points([W(M1)], { color: C.white, size: 0.3 });
      stage.label("M'", W(M1), { cls: 'small', dx: 16, dy: 10 });
    };
    if (!K.sph) {
      const r = P.r, z = P.z, pts = [];
      for (let i = 1; i <= 44; i++) { const zz = K.zmax * (P.sol === 'par' ? (i / 44) ** 2 : i / 44), rr = K.rmax(zz), n = Math.max(8, Math.round(2 * PI * rr / 0.13)); for (let j = 0; j < n; j++) { const a = 2 * PI * (j + (i % 2) / 2) / n; pts.push(W([rr * Math.cos(a), rr * Math.sin(a), zz])); } }
      stage.points(pts, { color: AN, size: 0.07, opacity: 0.7 });
      stage.points(cloud.disk(K.rmax(K.zmax), 260, K.zmax + z0), { color: AN, size: 0.06, opacity: 0.4 });
      if (P.sol === 'cyl') stage.points(cloud.disk(2, 260, z0), { color: AN, size: 0.06, opacity: 0.4 });
      const inZ = z <= K.zmax + 1e-9, rm = inZ ? K.rmax(z) : 0, inside = inZ && r <= rm + 1e-9;
      if (inZ) {
        stage.line(cloud.ring(Math.max(rm, 0.01), 96, z + z0), { color: C.white, opacity: 0.9, closed: true });
        stage.points(cloud.disk(rm, Math.round(60 + 110 * rm * rm), z + z0), { color: C.white, size: 0.06, opacity: 0.4 });
      }
      // Méridienne : le profil qu'on fait tourner autour de Oz
      stage.line([O, ...seq(40, (k) => { const zz = K.zmax * k, rr = K.rmax(zz); return W([rr * ct, rr * st, zz]); }), W([0, 0, K.zmax])], { color: C.white, opacity: 0.5 });
      const M = [r * ct, r * st, z], M1 = [M[0], M[1], 0];
      thArc(0.9, M1);
      stage.line([W(M1), W(M)], { color: C.white, opacity: 0.4 });
      stage.line([W([0, 0, z]), W(M)], { color: C.sun, opacity: 0.9 });
      if (r > 0.5) stage.label('r', W([M[0] / 2, M[1] / 2, z]), { color: C.sun, dy: -12 });
      stage.points([W(M)], { color: C.sun, size: 0.62 });
      stage.label('M', W(M), { color: C.sun, dx: 16, dy: -8 });
      return { info: [
        { k: 'Solide', v: `$\\{(x,y,z) : ${K.set}\\}$ avec $${K.cst}$` },
        { k: 'Point M', v: `$x = r\\cos\\theta = ${fm(M[0])}$, $y = r\\sin\\theta = ${fm(M[1])}$, $z = ${fm(z, 1)}$` },
        { k: 'Tranche', v: inZ ? `le plan horizontal $z = ${fm(z, 1)}$ coupe le solide selon un disque ${K.slice}` + (P.sol === 'cyl' ? '.' : ` $= ${fm(rm)}$.`) : 'M est au-dessus du solide : pas de tranche à cette hauteur.' },
        { k: 'Bornes', v: `$${K.bnd}$` },
        { k: 'M dans le solide ?', v: inside ? `Oui : $r = ${fm(r, 1)} \\le ${K.rt} = ${fm(rm)}$.` : inZ ? `Non : $r = ${fm(r, 1)} > ${K.rt} = ${fm(rm)}$. La borne de $r$ dépend de $z$ : c'est elle qu'il faut lire sur la tranche.` : `Non : $z = ${fm(z, 1)}$ dépasse la hauteur $${fm(K.zmax, 0)}$.` },
      ] };
    }
    const [a, b, c] = K.abc, ell = P.sol === 'ell', r = ell ? P.re : P.rs, ph = P.ph * deg, sp = Math.sin(ph), cp = Math.cos(ph);
    const at = (rr, t, f) => [a * rr * Math.sin(f) * Math.cos(t), b * rr * Math.sin(f) * Math.sin(t), c * rr * Math.cos(f)];
    stage.points(cloud.sphere(K.R, 1500).map((p) => [a * p[0], b * p[1], c * p[2]]), { color: AN, size: 0.065, opacity: 0.55 });
    stage.line(seq(96, (k) => at(K.R, 2 * PI * k, PI / 2)), { color: AN, opacity: 0.5 });
    const M = at(r, th, ph), M1 = [M[0], M[1], 0], inside = r <= K.R + 1e-9;
    stage.line(seq(64, (k) => at(r, th, PI * k)), { color: C.white, opacity: 0.4 });
    stage.line(seq(96, (k) => at(r, 2 * PI * k, ph)), { color: C.white, opacity: 0.4 });
    thArc(0.8, M1, !ell);
    stage.line([M1, M], { color: C.white, opacity: 0.4 });
    stage.line([[0, 0, 0], M], { color: C.sun, opacity: 0.9 });
    if (!ell) {
      if (ph > 0.03) { stage.line(seq(40, (k) => at(0.45 * r, th, k * ph)), { color: C.pos, opacity: 0.95 }); stage.label(T(R`\varphi`), at(0.45 * r + 0.35, th, ph / 2), { color: C.pos }); }
      if (r > 0.6) stage.label('r', mul(M, 0.62), { color: C.sun, dx: 12 });
    }
    stage.points([M], { color: C.sun, size: 0.62 });
    stage.label('M', M, { color: C.sun, dx: 16, dy: -8 });
    const q = (M[0] / a) ** 2 + (M[1] / b) ** 2 + (M[2] / c) ** 2;
    return { info: ell ? [
      { k: 'Solide', v: R`$\left\{\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}\le 1\right\}$ avec $a = 4$, $b = 3$, $c = 2$` },
      { k: 'Méthode du cours', v: R`on pose $X = \dfrac xa$, $Y = \dfrac yb$, $Z = \dfrac zc$ : on retrouve la boule $X^2+Y^2+Z^2\le 1$, qu'on paramètre en sphériques.` },
      { k: 'Point M', v: `$x = a\\,r\\sin\\varphi\\cos\\theta = ${fm(M[0])}$, $y = b\\,r\\sin\\varphi\\sin\\theta = ${fm(M[1])}$, $z = c\\,r\\cos\\varphi = ${fm(M[2])}$` },
      { k: 'Bornes', v: R`$r\in[0, 1],\ \theta\in[0, 2\pi],\ \varphi\in[0, \pi]$. Piège : ici $r$, $\theta$, $\varphi$ sont ceux du point $(X, Y, Z)$, pas la distance et les angles de M.` },
      { k: 'M dans le solide ?', v: `$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2} = r^2 = ${fm(q)}$ : ` + (inside ? 'oui, car inférieur ou égal à 1.' : 'non, car supérieur à 1.') },
    ] : [
      { k: 'Solide', v: R`$\{(x,y,z) : x^2+y^2+z^2\le R^2\}$ avec $R = 3$` },
      { k: 'Point M', v: `$x = r\\sin\\varphi\\cos\\theta = ${fm(M[0])}$, $y = r\\sin\\varphi\\sin\\theta = ${fm(M[1])}$, $z = r\\cos\\varphi = ${fm(M[2])}$` },
      { k: 'Bornes', v: R`$r\in[0, R],\ \theta\in[0, 2\pi],\ \varphi\in[0, \pi]$ : chaque point est atteint une seule fois (ou presque).` },
      { k: 'Convention du cours', v: `$\\varphi$ part de l'axe $Oz$, $\\theta$ tourne dans le plan $xOy$, et $OM' = r\\sin\\varphi = ${fm(r * sp)}$. Piège : en électromagnétisme les rôles de $\\theta$ et $\\varphi$ sont échangés.` },
      { k: 'M dans le solide ?', v: `$x^2+y^2+z^2 = r^2 = ${fm(q)}$ : ` + (inside ? `oui, inférieur ou égal à $R^2 = 9$.` : `non, supérieur à $R^2 = 9$.`) },
    ] };
  },
};

export default [vectorielPlan, limiteChemins, deriveesPartielles, divRot, courbesParam, coordSolides];

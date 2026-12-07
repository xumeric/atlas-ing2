// Scènes Analyse 3, chapitres 4 et 5 : intégrales multiples, intégrales curvilignes.
// Notations du cours : type 1 / type 2, polaires (r, θ), sphériques (r, θ, φ) avec φ mesuré depuis Oz,
// chemin c : [a, b] → R², ∫_C F.ds = ∫ F(c(t)).c'(t) dt, Green-Riemann sur ∂Δ orienté positivement.
import { cloud, rnd } from '../engine.js';
import { tex } from '../ui.js';
import { C, deg, fx, relief } from './em-a.js';

const AN = '#c9a8ff';
const PI = Math.PI;
const R = String.raw;
const T = (s) => tex(s);
const fm = (x, d = 2) => fx(x, d).replace(',', '{,}');
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const seq = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const sq = (x) => Math.sqrt(Math.max(0, x));
/** Simpson composite (n pair). */
const simpson = (f, a, b, n = 200) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
/** Reconnaît p/q ou (p/q)π dans une valeur calculée avec précision ; sinon null. */
function nice(v) {
  if (Math.abs(v) < 1e-8) return '0';
  for (const [k, sym] of [[1, ''], [PI, R`\pi`]]) for (let q = 1; q <= 40; q++) {
    const p = Math.round(v * q / k);
    if (!p || Math.abs(v - p * k / q) > 1e-8 * Math.max(1, Math.abs(v))) continue;
    const n = Math.abs(p), num = sym ? (n === 1 ? sym : n + sym) : String(n);
    return (p < 0 ? '-' : '') + (q === 1 ? num : R`\dfrac{${num}}{${q}}`);
  }
  return null;
}
const withExact = (v, d = 3) => { const e = nice(v); return e && e !== '0' && !/^-?\d+$/.test(e) ? `${e} = ${fm(v, d)}` : fm(v, e ? 0 : d); };

/** Repère 2D local (scènes plates, plan y = 0) : échelles s (x) et sy (y), centre c. */
function plan(stage, { x, y, s, sy = s, c = [0, 0], xl = 'x', yl = 'y' }) {
  const xm = (x[0] + x[1]) / 2, ym = (y[0] + y[1]) / 2;
  const X = (v) => c[0] + s * (v - xm), Z = (v) => c[1] + sy * (v - ym), P = (a, b) => [X(a), 0, Z(b)];
  const ox = clamp(0, x[0], x[1]), oy = clamp(0, y[0], y[1]);
  stage.line([P(x[0], oy), P(x[1], oy)], { opacity: 0.35 });
  stage.line([P(ox, y[0]), P(ox, y[1])], { opacity: 0.35 });
  if (xl) stage.label(xl, P(x[1], oy), { cls: 'axis', dx: 12 });
  if (yl) stage.label(yl, P(ox, y[1]), { cls: 'axis', dy: -12 });
  return { X, Z, P, ox, oy, inv: (p) => [xm + (p[0] - c[0]) / s, ym + (p[2] - c[1]) / sy] };
}
/** Petit chevron de sens de parcours en p, tangente t, dans le plan de normale nrm. */
function chevron(stage, p, t, nrm = [0, 1, 0], opts = {}) {
  const l = Math.hypot(...t) || 1, u = t.map((v) => v / l), n = [nrm[1] * u[2] - nrm[2] * u[1], nrm[2] * u[0] - nrm[0] * u[2], nrm[0] * u[1] - nrm[1] * u[0]];
  const a = 0.24, b = 0.12, q = (k) => [p[0] - a * u[0] + k * b * n[0], p[1] - a * u[1] + k * b * n[1], p[2] - a * u[2] + k * b * n[2]];
  stage.line([q(1), p, q(-1)], { opacity: 0.95, ...opts });
}
const rgb = (hex, k = 1) => { const n = parseInt(hex.slice(1), 16); return [((n >> 16) & 255) / 255 * k, ((n >> 8) & 255) / 255 * k, (n & 255) / 255 * k]; };

// ---- Domaines du plan décrits en type 1 (x dehors) et en type 2 (y dehors) ----
const pc = (a, b, at, bt, lo, hi, lot, hit) => ({ a, b, at, bt, lo, hi, lot, hit });
const S5 = Math.sqrt(5);
const DOM = {
  rect: { t1: [pc(-1, 1, '-1', '1', () => 0, () => 1, '0', '1')], t2: [pc(0, 1, '0', '1', () => -1, () => 1, '-1', '1')] },
  tri: { t1: [pc(0, 1, '0', '1', () => 0, (x) => x, '0', 'x')], t2: [pc(0, 1, '0', '1', (y) => y, () => 1, 'y', '1')] },
  coin: { t1: [pc(0, 1, '0', '1', (x) => -2 * x, (x) => 2 * x, '-2x', '2x')], t2: [pc(0, 2, '0', '2', (y) => y / 2, () => 1, R`\frac y2`, '1'), pc(-2, 0, '-2', '0', (y) => -y / 2, () => 1, R`-\frac y2`, '1')] },
  disk: { t1: [pc(-1, 1, '-1', '1', (x) => -sq(1 - x * x), (x) => sq(1 - x * x), R`-\sqrt{1-x^2}`, R`\sqrt{1-x^2}`)], t2: [pc(-1, 1, '-1', '1', (y) => -sq(1 - y * y), (y) => sq(1 - y * y), R`-\sqrt{1-y^2}`, R`\sqrt{1-y^2}`)] },
  parab: { t1: [pc(0, S5, '0', R`\sqrt5`, (x) => x * x, (x) => 10 - x * x, 'x^2', '10-x^2')], t2: [pc(0, 5, '0', '5', () => 0, (y) => sq(y), '0', R`\sqrt y`), pc(5, 10, '5', '10', () => 0, (y) => sq(10 - y), '0', R`\sqrt{10-y}`)] },
  lent: { t1: [pc(0, 1, '0', '1', (x) => x * x, (x) => sq(x), 'x^2', R`\sqrt x`)], t2: [pc(0, 1, '0', '1', (y) => y * y, (y) => sq(y), 'y^2', R`\sqrt y`)] },
};
const span = (ps) => [Math.min(...ps.map((p) => p.a)), Math.max(...ps.map((p) => p.b))];
const pieceAt = (ps, v) => ps.find((p) => v >= p.a && v <= p.b) || ps[0];
const joints = (ps) => { const [A, B] = span(ps); return [...new Set(ps.flatMap((p) => [p.a, p.b]))].filter((v) => v !== A && v !== B); };
const descT = (p, o, i) => R`\{${o}\in[${p.at},${p.bt}],\ ${p.lot}\le ${i}\le ${p.hit}\}`;
const intT = (p, o, i, F) => R`\int_{${p.at}}^{${p.bt}}\!\Big(\int_{${p.lot}}^{${p.hit}} ${F}\,d${i}\Big)d${o}`;
const domInfo = (ps, o, i, F) => [
  { k: o === 'x' ? 'Type 1 : balayage vertical' : 'Type 2 : balayage horizontal', v: ps.length > 1 ? `$D = D_1\\cup D_2$ avec ` + ps.map((p, n) => `$D_${n + 1} = ${descT(p, o, i)}$`).join(' et ') : `$D = ${descT(ps[0], o, i)}$` },
  { k: 'Intégrale', v: `$\\iint_D ${F}\\,dx\\,dy$ ` + ps.map((p, n) => `$${n ? '+' : '='}\\ ${intT(p, o, i, F)}$`).join(' ') },
];
const ORD = [['t1', 'dy puis dx (type 1)'], ['t2', 'dx puis dy (type 2)']];

// ============================================================================
const TR = {
  coin: { ...DOM.coin, f: (x, y) => x * y * y, ft: 'xy^2', exact: 16 / 15, et: R`\dfrac{16}{15}`, sx: 4.4, sy: 1.35, zs: 0.85 },
  tri: { ...DOM.tri, f: (x, y) => x * y, ft: 'xy', exact: 1 / 8, et: R`\dfrac18`, sx: 4.6, sy: 4.6, zs: 3.2 },
  rect: { ...DOM.rect, f: (x, y) => x * x * y + 2 * y ** 3, ft: 'x^2y+2y^3', exact: 4 / 3, et: R`\dfrac43`, sx: 2.7, sy: 3.6, zs: 1.1 },
};
const tranches = {
  id: 'an-tranches', chapters: ['an-4'], title: 'Intégrale double : le volume en tranches',
  intro: "L'intégrale double de f sur D est le volume sous la surface z = f(x, y). On le découpe en tranches : chaque tranche a une aire A, et on additionne les aires. Déplace la tranche, puis change l'ordre d'intégration.",
  view: { r: 15.5, th: 1.08, ph: -0.95 },
  controls: [
    { id: 'dom', type: 'select', label: 'Exemple du cours', options: [['coin', 'D entre y = 2x, y = −2x, x = 1'], ['tri', 'Triangle 0 ≤ y ≤ x ≤ 1'], ['rect', 'Rectangle [−1, 1] × [0, 1]']], value: 'coin' },
    { id: 'ord', type: 'select', label: 'Ordre d\'intégration', options: ORD, value: 't1' },
    { id: 'v', label: (P) => (P.ord === 't1' ? 'Tranche en x =' : 'Tranche en y ='), min: (P) => span(TR[P.dom][P.ord])[0], max: (P) => span(TR[P.dom][P.ord])[1], step: 0.01, value: 0.7 },
  ],
  build(stage, P) {
    const D = TR[P.dom], t1 = P.ord === 't1', ps = D[P.ord], [A, B] = span(ps), v = clamp(P.v, A, B), o = t1 ? 'x' : 'y', i = t1 ? 'y' : 'x';
    const xy = (ov, iv) => (t1 ? [ov, iv] : [iv, ov]);
    const q = D.t1[0], x0 = q.a, x1 = q.b, xs = seq(40, (k) => lerp(x0, x1, k)), y0 = Math.min(...xs.map(q.lo)), y1 = Math.max(...xs.map(q.hi));
    const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, S = (x, y, z = 0) => [D.sx * (x - xm), D.sy * (y - ym), D.zs * z - 1.3];
    // Surface et domaine
    const surf = [], base = [];
    let fmax = 0, top = S(0, 0);
    for (let a = 0; a <= 70; a++) {
      const x = lerp(x0, x1, a / 70), lo = q.lo(x), hi = q.hi(x), nj = Math.max(1, Math.round(46 * (hi - lo) / (y1 - y0)));
      for (let b = 0; b <= nj; b++) {
        const y = lerp(lo, hi, b / nj), z = D.f(x, y);
        if (z > fmax) { fmax = z; top = S(x, y, z); }
        surf.push(S(x, y, z));
        if (a % 2 === 0 && b % 2 === 0) base.push(S(x, y));
        if (hi - lo < 1e-9) break;
      }
    }
    stage.points(surf, { color: AN, size: 0.075, opacity: 0.85 });
    stage.points(base, { color: C.em, size: 0.055, opacity: 0.6 });
    stage.line([...xs.map((x) => S(x, q.lo(x))), ...xs.slice().reverse().map((x) => S(x, q.hi(x)))], { color: C.em, opacity: 0.9, closed: true });
    // Axes passant par l'origine réelle
    const O = S(0, 0);
    stage.line([[S(x0, 0)[0] - 0.5, O[1], O[2]], [S(x1, 0)[0] + 0.9, O[1], O[2]]], { opacity: 0.3 });
    stage.line([[O[0], S(0, y0)[1] - 0.5, O[2]], [O[0], S(0, y1)[1] + 0.9, O[2]]], { opacity: 0.3 });
    stage.line([O, [O[0], O[1], O[2] + D.zs * fmax + 0.7]], { opacity: 0.3 });
    stage.label('x', [S(x1, 0)[0] + 1.15, O[1], O[2]], { cls: 'axis' });
    stage.label('y', [O[0], S(0, y1)[1] + 1.15, O[2]], { cls: 'axis' });
    stage.label('z', [O[0], O[1], O[2] + D.zs * fmax + 0.95], { cls: 'axis' });
    for (const xv of [x0, x1]) if (xv) stage.label(fx(xv, 0), S(xv, 0), { cls: 'axis small', dy: 15 });
    for (const yv of [y0, y1]) if (yv) stage.label(fx(yv, 0), S(0, yv), { cls: 'axis small', dx: -14, dy: 8 });
    // Tranches
    const slice = (ov, n = 30) => { const p = pieceAt(ps, ov), lo = p.lo(ov), hi = p.hi(ov); return [S(...xy(ov, lo)), ...seq(n, (k) => { const [x, y] = xy(ov, lerp(lo, hi, k)); return S(x, y, D.f(x, y)); }), S(...xy(ov, hi))]; };
    for (let k = 0; k < 10; k++) stage.line(slice(lerp(A, B, (k + 0.5) / 10)), { opacity: 0.16, closed: true });
    const p = pieceAt(ps, v), lo = p.lo(v), hi = p.hi(v), fill = [];
    stage.line(slice(v, 48), { color: C.sun, opacity: 1, closed: true });
    let mid = S(...xy(v, (lo + hi) / 2));
    for (let a = 0; a <= 44; a++) {
      const [x, y] = xy(v, lerp(lo, hi, a / 44)), h = D.f(x, y), nz = Math.ceil(D.zs * h / 0.1);
      for (let b = 0; b <= nz; b++) fill.push(S(x, y, nz ? h * b / nz : 0));
      if (a === 22) mid = S(x, y, h);
    }
    stage.points(fill, { color: C.sun, size: 0.085, opacity: 0.9 });
    stage.label(T(`A(${o})`), [mid[0], mid[1], mid[2] + 0.35], { color: C.sun });
    stage.label(T(`z = ${D.ft}`), [top[0], top[1], top[2] + 0.4], { color: AN });
    if (hi - lo > 0.08 * (t1 ? y1 - y0 : x1 - x0)) {
      stage.label(T(`${i} = ${p.lot}`), S(...xy(v, lo)), { color: C.sun, cls: 'small', dy: 15 });
      stage.label(T(`${i} = ${p.hit}`), S(...xy(v, hi)), { color: C.sun, cls: 'small', dy: 15 });
    }
    // Calculs
    const Ap = (pp, ov) => { const l = pp.lo(ov), h = pp.hi(ov); return h - l > 1e-12 ? simpson((iv) => D.f(...xy(ov, iv)), l, h, 60) : 0; };
    const Aof = (ov) => Ap(pieceAt(ps, ov), ov), total = ps.reduce((s, pp) => s + simpson((ov) => Ap(pp, ov), pp.a, pp.b, 120), 0);
    const lecture = P.dom === 'rect' ? "Sur un rectangle les bornes sont des constantes : les deux ordres s'écrivent tout de suite et donnent le même résultat."
      : ps.length > 1 ? "En type 2, il faut couper D en deux : deux intégrales au lieu d'une. Prends le temps de choisir l'ordre avant de calculer."
        : `Les bornes de $${i}$ dépendent de $${o}$ : la tranche change de largeur quand tu la déplaces. L'autre ordre donne le même volume, avec d'autres bornes.`;
    return {
      info: [
        ...domInfo(ps, o, i, D.ft),
        { k: 'Tranche jaune', v: `en $${o} = ${fm(v)}$ : $A(${o}) = \\int_{${p.lot}}^{${p.hit}} ${D.ft}\\,d${i} = ${fm(Aof(v), 3)}$` },
        { k: 'Somme des tranches', v: `$\\int A(${o})\\,d${o} = ${fm(total, 4)}$, valeur exacte $${D.et} = ${fm(D.exact, 4)}$` },
        { k: 'Lecture', v: lecture },
      ],
      plots: [{ title: `Aire de la tranche A(${o})`, f: Aof, x0: A, x1: B, mark: v, xl: o, breaks: joints(ps).map((x) => ({ x, label: fx(x, 0) })) }],
    };
  },
};

// ============================================================================
const BAL = {
  coin: { ...DOM.coin, x: [0, 1], y: [-2, 2], area: 2, at: '2' },
  tri: { ...DOM.tri, x: [0, 1], y: [0, 1], iso: true, area: 0.5, at: R`\dfrac12` },
  disk: { ...DOM.disk, x: [-1, 1], y: [-1, 1], iso: true, area: PI, at: R`\pi` },
  parab: { ...DOM.parab, x: [0, S5], y: [0, 10], area: 20 * S5 / 3, at: R`\dfrac{20\sqrt5}{3}` },
  lent: { ...DOM.lent, x: [0, 1], y: [0, 1], iso: true, area: 1 / 3, at: R`\dfrac13` },
};
const balayage = {
  id: 'an-balayage', chapters: ['an-4'], title: 'Type 1 ou type 2 : lire les bornes',
  intro: "Le même domaine D, balayé par des segments verticaux (type 1) ou horizontaux (type 2). Déplace le segment jaune : ses deux bouts donnent les bornes de l'intégrale intérieure, l'intervalle violet celles de l'intégrale extérieure.",
  flat: true,
  controls: [
    { id: 'dom', type: 'select', label: 'Domaine D', options: [['coin', 'Entre y = 2x, y = −2x, x = 1 (cours)'], ['tri', 'Triangle 0 ≤ y ≤ x ≤ 1 (cours)'], ['disk', 'Disque unité (cours)'], ['parab', 'x > 0, x² < y < 10 − x² (TD)'], ['lent', 'Entre y = x² et x = y² (TD)']], value: 'coin' },
    { id: 'ord', type: 'select', label: 'Balayage', options: [['t1', 'Vertical : type 1, dy puis dx'], ['t2', 'Horizontal : type 2, dx puis dy']], value: 't1' },
    { id: 'v', label: (P) => (P.ord === 't1' ? 'Segment en x =' : 'Segment en y ='), min: (P) => span(BAL[P.dom][P.ord])[0], max: (P) => span(BAL[P.dom][P.ord])[1], step: 0.01, value: 0.7 },
  ],
  build(stage, P) {
    const D = BAL[P.dom], t1 = P.ord === 't1', ps = D[P.ord], [A, B] = span(ps), v = clamp(P.v, A, B), o = t1 ? 'x' : 'y', i = t1 ? 'y' : 'x';
    const xr = D.x[1] - D.x[0], yr = D.y[1] - D.y[0], s = D.iso ? Math.min(7 / xr, 4.3 / yr) : 5 / xr, sy = D.iso ? s : 4.3 / yr;
    const pl = plan(stage, { x: [D.x[0] - 0.55 / s, D.x[1] + 0.8 / s], y: [D.y[0] - 0.35 / sy, D.y[1] + 0.45 / sy], s, sy, c: [0.4, 0.8] });
    const xy = (ov, iv) => (t1 ? [ov, iv] : [iv, ov]), Q = (ov, iv) => pl.P(...xy(ov, iv)), so = t1 ? s : sy, si = t1 ? sy : s;
    // Remplissage et bord
    const fill = [];
    for (const p of ps) {
      const na = Math.max(2, Math.round((p.b - p.a) * so / 0.13));
      for (let a = 0; a < na; a++) { const ov = lerp(p.a, p.b, (a + 0.5) / na), lo = p.lo(ov), hi = p.hi(ov), nb = Math.floor((hi - lo) * si / 0.13); for (let b = 0; b < nb; b++) fill.push(Q(ov, lerp(lo, hi, (b + 0.5) / nb))); }
    }
    stage.points(fill, { color: C.em, size: 0.085, opacity: 0.85 });
    const q = D.t1[0], xs = seq(90, (k) => lerp(q.a, q.b, k));
    stage.line([...xs.map((x) => pl.P(x, q.lo(x))), ...xs.slice().reverse().map((x) => pl.P(x, q.hi(x)))], { opacity: 0.85, closed: true });
    for (let k = 0; k < 11; k++) { const ov = lerp(A, B, (k + 0.5) / 11), p = pieceAt(ps, ov); stage.line([Q(ov, p.lo(ov)), Q(ov, p.hi(ov))], { color: AN, opacity: 0.3 }); }
    for (const j of joints(ps)) { const p = ps[0]; stage.line([Q(j, p.lo(j)), Q(j, p.hi(j))], { opacity: 0.5 }); }
    if (ps.length > 1) ps.forEach((p, n) => { const ov = lerp(p.a, p.b, 0.5); stage.label(T(`D_${n + 1}`), Q(ov, lerp(p.lo(ov), p.hi(ov), 0.72)), { color: C.em }); });
    else { const ov = lerp(A, B, t1 ? 0.5 : 0.3); stage.label(T('D'), Q(ov, lerp(ps[0].lo(ov), ps[0].hi(ov), t1 ? 0.3 : 0.5)), { color: C.em }); }
    // Intervalle extérieur sur l'axe
    const ax = (ov) => (t1 ? pl.P(ov, pl.oy) : pl.P(pl.ox, ov));
    stage.line([ax(A), ax(B)], { color: AN, opacity: 1 });
    stage.points(seq(40, (k) => ax(lerp(A, B, k))), { color: AN, size: 0.13 });
    const bt = new Map(ps.flatMap((p) => [[p.a, p.at], [p.b, p.bt]]));
    for (const [val, t] of bt) stage.label(T(t), ax(val), { color: AN, cls: 'small', dx: t1 ? 0 : -20, dy: t1 ? 16 : 0 });
    // Segment courant
    const p = pieceAt(ps, v), lo = p.lo(v), hi = p.hi(v), e0 = Q(v, lo), e1 = Q(v, hi);
    stage.line([ax(v), e0], { color: C.sun, opacity: 0.3 });
    stage.line([e0, e1], { color: C.sun, opacity: 1 });
    stage.points(seq(30, (k) => Q(v, lerp(lo, hi, k))), { color: C.sun, size: 0.1 });
    stage.points([e0, e1], { color: C.sun, size: 0.42 });
    const bl = (t, val) => T(/[xy]/.test(t) ? `${i} = ${t} = ${fm(val)}` : `${i} = ${t}`);
    if ((hi - lo) * si > 0.5) {
      stage.label(bl(p.lot, lo), e0, { color: C.sun, cls: 'small', dx: t1 ? 74 : -8, dy: t1 ? -9 : -15 });
      stage.label(bl(p.hit, hi), e1, { color: C.sun, cls: 'small', dx: t1 ? 74 : 8, dy: t1 ? 9 : 15 });
    }
    stage.label(T(`${o} = ${fm(v)}`), ax(v), { color: C.sun, cls: 'small', dx: t1 ? -34 : -40, dy: t1 ? 14 : -12 });
    // Calculs
    const len = (ov) => { const pp = pieceAt(ps, ov); return Math.max(0, pp.hi(ov) - pp.lo(ov)); };
    const area = ps.reduce((sum, pp) => sum + simpson((u) => { const ov = pp.a + (pp.b - pp.a) * (3 * u * u - 2 * u ** 3); return (pp.hi(ov) - pp.lo(ov)) * (pp.b - pp.a) * 6 * u * (1 - u); }, 0, 1, 400), 0);
    return {
      info: [
        ...domInfo(ps, o, i, 'f(x,y)'),
        { k: 'Segment jaune', v: `en $${o} = ${fm(v)}$ : $${i}$ va de $${fm(lo)}$ à $${fm(hi)}$, longueur $${fm(hi - lo)}$` },
        { k: 'Aire de D (f = 1)', v: `somme des longueurs : $${fm(area, 4)}$, valeur exacte $${D.at} = ${fm(D.area, 4)}$` },
        { k: 'Piège', v: ps.length > 1 ? "Dans ce sens, les bornes changent de formule en cours de route : il faut couper D en deux, donc deux intégrales. L'autre balayage n'en demande qu'une." : `Les bornes de l'intégrale extérieure sont des constantes. Celles de l'intégrale intérieure dépendent de $${o}$. Si D n'est pas un rectangle, tu ne peux pas échanger les deux $\\int$ sans refaire les bornes.` },
      ],
      plots: [{ title: `Longueur du segment selon ${o}`, f: len, x0: A, x1: B, mark: v, xl: o, breaks: joints(ps).map((x) => ({ x, label: fx(x, 0) })) }],
    };
  },
};

// ============================================================================
const POL = {
  disk: { r0: 0, rmax: 3, Rf: () => 3, th: [0, 2 * PI], mk: 2, f: (x, y) => x ** 4, ft: 'x^4', gt: R`(r\cos\theta)^4`, exact: 729 * PI / 8, et: R`\dfrac{729\pi}{8}`, dt: R`\Delta = [0,3]\times[0,2\pi]`, fx: [-3.3, 3.3], fy: [-3.3, 3.3], tt: [[PI, R`\pi`], [2 * PI, R`2\pi`]] },
  quart: { r0: 1, rmax: 2, Rf: () => 2, th: [0, PI / 2], mk: 1, f: (x, y) => x * y / (x * x + y * y), ft: R`\dfrac{xy}{x^2+y^2}`, gt: R`\cos\theta\sin\theta`, exact: 3 / 4, et: R`\dfrac34`, dt: R`\Delta = [1,2]\times[0,\tfrac\pi2]`, fx: [-0.15, 2.3], fy: [-0.15, 2.3], tt: [[PI / 2, R`\tfrac\pi2`]] },
  demi: { r0: 0, rmax: 2, Rf: (t) => 2 * Math.cos(t), th: [0, PI / 2], mk: 1, f: (x, y) => x * x * y, ft: 'x^2y', gt: R`r^3\cos^2\theta\sin\theta`, exact: 4 / 5, et: R`\dfrac45`, dt: R`\Delta = \{\theta\in[0,\tfrac\pi2],\ 0\le r\le 2\cos\theta\}`, fx: [-0.15, 2.3], fy: [-0.5, 1.6], tt: [[PI / 2, R`\tfrac\pi2`]] },
};
const polaires = {
  id: 'an-polaires', chapters: ['an-4'], title: 'Polaires : pourquoi le r',
  intro: "À gauche le domaine Δ dans le plan (r, θ), à droite son image D par T. Toutes les cases de Δ ont la même aire dr dθ, mais leurs images s'élargissent quand r grandit : côtés dr et r dθ. Déplace la case jaune.",
  flat: true,
  controls: [
    { id: 'dom', type: 'select', label: 'Domaine D', options: [['disk', 'Disque de rayon 3 (cours)'], ['quart', 'Quart de couronne 1 ≤ r ≤ 2 (TD)'], ['demi', 'y ≥ 0, x² + y² − 2x ≤ 0 (TD)']], value: 'disk' },
    { id: 'r', label: 'r de la case', min: (P) => POL[P.dom].r0, max: (P) => POL[P.dom].rmax, step: 0.01, value: 2.1 },
    { id: 'th', label: 'θ de la case', unit: '°', min: 0, max: (P) => Math.round(POL[P.dom].th[1] / deg), step: 1, value: 40 },
    { id: 'n', label: 'Finesse du découpage', min: 4, max: 12, step: 1, value: 6 },
  ],
  build(stage, P) {
    const D = POL[P.dom], n = P.n, m = n * D.mk, [t0, t1] = D.th, dr = (D.rmax - D.r0) / n, dth = (t1 - t0) / m;
    // Deux repères : Δ à gauche, D à droite
    const QX = (r) => -4.55 + 2.3 * r / D.rmax, QZ = (t) => -1.0 + 4.1 * (t - t0) / (t1 - t0), Q = (r, t) => [QX(r), 0, QZ(t)];
    stage.line([Q(0, t0), [QX(D.rmax) + 0.35, 0, QZ(t0)]], { opacity: 0.35 });
    stage.line([Q(0, t0), [QX(0), 0, QZ(t1) + 0.35]], { opacity: 0.35 });
    stage.label('r', [QX(D.rmax) + 0.55, 0, QZ(t0)], { cls: 'axis' });
    stage.label('θ', [QX(0), 0, QZ(t1) + 0.55], { cls: 'axis' });
    stage.label(fx(D.rmax, 0), Q(D.rmax, t0), { cls: 'axis small', dy: 14 });
    if (D.r0) stage.label(fx(D.r0, 0), Q(D.r0, t0), { cls: 'axis small', dy: 14 });
    for (const [tv, tt] of D.tt) stage.label(T(tt), Q(0, tv), { cls: 'axis small', dx: -16 });
    const sD = Math.min(5.2 / (D.fx[1] - D.fx[0]), 5.0 / (D.fy[1] - D.fy[0]));
    const pl = plan(stage, { x: D.fx, y: D.fy, s: sD, c: [1.75, 1.0] }), X = (r, t) => pl.P(r * Math.cos(t), r * Math.sin(t));
    stage.label(T(R`\Delta`), [QX(D.rmax / 2), 0, QZ(t1) + 0.5], { color: AN });
    stage.label(T('D'), pl.P(D.fx[1], D.fy[1]), { color: AN, dx: -24, dy: 6 });
    stage.arrow([-1.95, 0, 1.0], [0.75, 0, 0], { color: C.white, width: 0.03, opacity: 0.8 });
    stage.label(T('T'), [-1.58, 0, 1.3], {});
    // Quadrillages (coupés au bord du domaine)
    const thOk = (r) => seq(80, (k) => lerp(t0, t1, k)).filter((t) => r <= D.Rf(t) + 1e-9);
    for (let a = 0; a <= n; a++) {
      const r = D.r0 + a * dr, ts = thOk(r), edge = a === 0 || a === n;
      if (ts.length < 2) continue;
      stage.line(ts.map((t) => Q(r, t)), { color: AN, opacity: 0.4 });
      stage.line(ts.map((t) => X(r, t)), { color: AN, opacity: edge && P.dom !== 'demi' ? 0 : 0.4 });
    }
    for (let b = 0; b <= m; b++) {
      const t = t0 + b * dth, r1 = D.Rf(t);
      if (r1 - D.r0 < 1e-6) continue;
      stage.line([Q(D.r0, t), Q(r1, t)], { color: AN, opacity: 0.4 });
      stage.line([X(D.r0, t), X(r1, t)], { color: AN, opacity: 0.4 });
    }
    const ts = seq(120, (k) => lerp(t0, t1, k)), full = t1 - t0 > 6;
    stage.line([...ts.map((t) => Q(D.Rf(t), t)), Q(D.r0, t1), Q(D.r0, t0)], { opacity: 0.85, closed: true });
    stage.line(ts.map((t) => X(D.Rf(t), t)), { opacity: 0.85 });
    if (D.r0) stage.line(ts.map((t) => X(D.r0, t)), { opacity: 0.85 });
    if (!full) { stage.line([X(D.r0, t0), X(D.Rf(t0), t0)], { opacity: 0.85 }); if (D.Rf(t1) > D.r0 + 1e-6) stage.line([X(D.r0, t1), X(D.Rf(t1), t1)], { opacity: 0.85 }); }
    // Case jaune
    const j = clamp(Math.floor((P.th * deg - t0) / dth), 0, m - 1), tc = t0 + (j + 0.5) * dth;
    let a = clamp(Math.floor((P.r - D.r0) / dr), 0, n - 1);
    while (a > 0 && D.r0 + (a + 0.5) * dr > D.Rf(tc)) a--;
    const ra = D.r0 + a * dr, rb = ra + dr, rc = ra + dr / 2, ta = t0 + j * dth, tb = ta + dth;
    const cell = (M) => [...seq(12, (k) => M(ra, lerp(ta, tb, k))), ...seq(12, (k) => M(rb, lerp(tb, ta, k)))];
    const inside = (M) => { const o = []; for (let u = 0; u < 7; u++) for (let w = 0; w < 7; w++) o.push(M(lerp(ra, rb, (u + 0.5) / 7), lerp(ta, tb, (w + 0.5) / 7))); return o; };
    for (const M of [Q, X]) { stage.line(cell(M), { color: C.sun, opacity: 1, closed: true }); stage.points(inside(M), { color: C.sun, size: 0.08, opacity: 0.85 }); }
    stage.label(T(R`dr\,d\theta`), Q(rb, tc), { color: C.sun, cls: 'small', dx: 34, dy: -14 });
    const out = X(rb + 0.42 / sD, tc), side = X(rc, ta - 0.3 / (sD * rc));
    stage.label(T(R`r\,d\theta`), out, { color: C.sun, cls: 'small' });
    stage.label(T('dr'), side, { color: C.sun, cls: 'small' });
    // Calculs
    const quad = (g) => simpson((t) => { const r1 = D.Rf(t); return r1 - D.r0 > 1e-12 ? simpson((r) => g(r, t), D.r0, r1, 60) : 0; }, t0, t1, 240);
    const I = quad((r, t) => D.f(r * Math.cos(t), r * Math.sin(t)) * r), aD = quad((r) => r), aDelta = quad(() => 1);
    return { info: [
      { k: 'Changement de variables', v: R`$x = r\cos\theta$, $y = r\sin\theta$, $\left|\dfrac{\partial(x,y)}{\partial(r,\theta)}\right| = r$, donc $dx\,dy = r\,dr\,d\theta$` },
      { k: 'Case jaune', v: `dans $\\Delta$ : $dr\\,d\\theta = ${fm(dr)}\\times${fm(dth)} = ${fm(dr * dth, 3)}$. Dans $D$ : côtés $dr = ${fm(dr)}$ et $r\\,d\\theta = ${fm(rc * dth)}$, aire $r\\,dr\\,d\\theta = ${fm(rc * dr * dth, 3)}$` },
      { k: 'Domaine', v: `$${D.dt}$` },
      { k: 'Exemple', v: `$\\iint_D ${D.ft}\\,dx\\,dy$ $= \\iint_\\Delta ${D.gt}\\;r\\,dr\\,d\\theta$ $= ${fm(I, 3)}$, valeur exacte $${D.et} = ${fm(D.exact, 3)}$` },
      { k: 'Piège', v: `Sans le $r$, tu calcules l'aire de $\\Delta$ ($${fm(aDelta)}$) au lieu de l'aire de $D$ ($${fm(aD)}$).` },
    ] };
  },
};

// ============================================================================
const dvol = {
  id: 'an-dv', chapters: ['an-4'], title: 'Élément de volume : cylindriques et sphériques',
  intro: "Le bloc jaune est ce que balaie M quand chaque coordonnée varie un peu. Ses côtés ne sont pas tous d(coordonnée) : leur produit donne le jacobien. Éloigne le bloc de l'axe, il grossit.",
  view: { r: 16, th: 1.08, ph: -0.8 },
  controls: [
    { id: 'sys', type: 'select', label: 'Coordonnées', options: [['cyl', 'Cylindriques (r, θ, z)'], ['sph', 'Sphériques (r, θ, φ)']], value: 'sph' },
    { id: 'r', label: 'r', min: 1, max: 3.6, step: 0.1, value: 2.9 },
    { id: 'th', label: 'θ (dans le plan xOy)', unit: '°', min: 0, max: 360, step: 5, value: 45 },
    { id: 'z', label: 'z', min: -1.5, max: 2.5, step: 0.1, value: 1.6, when: (P) => P.sys === 'cyl' },
    { id: 'ph', label: 'φ (depuis Oz)', unit: '°', min: 20, max: 160, step: 5, value: 55, when: (P) => P.sys === 'sph' },
    { id: 'k', label: 'Taille du bloc', min: 0.2, max: 1, step: 0.1, value: 1 },
  ],
  build(stage, P) {
    const sph = P.sys === 'sph', r = P.r, th = P.th * deg, w = sph ? P.ph * deg : P.z;
    const dr = 0.8 * P.k, dth = 30 * deg * P.k, dw = (sph ? 24 * deg : 0.8) * P.k;
    const pos = sph ? (a, b, c) => [a * Math.sin(c) * Math.cos(b), a * Math.sin(c) * Math.sin(b), a * Math.cos(c)] : (a, b, c) => [a * Math.cos(b), a * Math.sin(b), c];
    const lo = [r - dr / 2, th - dth / 2, w - dw / 2], hi = [r + dr / 2, th + dth / 2, w + dw / 2];
    stage.axes(3.9);
    const M = pos(r, th, w), Mp = [M[0], M[1], 0], H = [0, 0, M[2]];
    stage.line([[0, 0, 0], M], { opacity: 0.75 });
    stage.line([[0, 0, 0], Mp, M], { opacity: 0.25 });
    stage.line([H, M], { color: AN, opacity: 0.55 });
    stage.label(T(sph ? R`r\sin\varphi` : 'r'), [M[0] / 2, M[1] / 2, M[2]], { color: AN, cls: 'small', dy: -11 });
    if (sph) stage.label(T('r'), [M[0] * 0.45, M[1] * 0.45, M[2] * 0.45], { cls: 'small', dx: 10, dy: 8 });
    stage.line(seq(40, (k) => [0.9 * Math.cos(th * k), 0.9 * Math.sin(th * k), 0]), { color: AN, opacity: 0.9 });
    stage.label(T(R`\theta`), [1.25 * Math.cos(th / 2), 1.25 * Math.sin(th / 2), 0], { color: AN });
    if (sph) {
      stage.line(seq(30, (k) => pos(1.1, th, w * k)), { color: AN, opacity: 0.9 });
      stage.label(T(R`\varphi`), pos(1.45, th, w / 2), { color: AN });
      stage.line(seq(60, (k) => pos(r, th, PI * k)), { color: AN, opacity: 0.3 });
    }
    stage.line(cloud.ring(Math.hypot(M[0], M[1]), 90, M[2]), { color: AN, opacity: 0.3, closed: true });
    // Bloc
    for (let ax = 0; ax < 3; ax++) for (const u of [0, 1]) for (const v of [0, 1]) {
      const [o1, o2] = [0, 1, 2].filter((k) => k !== ax), q = [0, 0, 0];
      q[o1] = u ? hi[o1] : lo[o1]; q[o2] = v ? hi[o2] : lo[o2];
      stage.line(seq(14, (k) => { q[ax] = lerp(lo[ax], hi[ax], k); return pos(...q); }), { color: C.sun, opacity: 0.95 });
    }
    stage.points(Array.from({ length: 280 }, () => pos(rnd(lo[0], hi[0]), rnd(lo[1], hi[1]), rnd(lo[2], hi[2]))), { color: C.sun, size: 0.07, opacity: 0.7 });
    const wEdge = sph ? hi[2] : hi[2];
    stage.label(T('dr'), pos(r, lo[1], sph ? lo[2] : hi[2]), { color: C.sun, cls: 'small', dy: -13 });
    stage.label(T(sph ? R`r\sin\varphi\,d\theta` : R`r\,d\theta`), pos(hi[0] + 0.3, th, wEdge), { color: C.sun, cls: 'small', dy: sph ? 14 : -12 });
    stage.label(T(sph ? R`r\,d\varphi` : 'dz'), pos(hi[0] + 0.25, hi[1], w), { color: C.sun, cls: 'small', dx: 20 });
    // Calculs
    const sides = sph ? [dr, r * dw, r * Math.sin(w) * dth] : [dr, r * dth, dw], prod = sides[0] * sides[1] * sides[2];
    const exact = sph ? (hi[0] ** 3 - lo[0] ** 3) / 3 * (Math.cos(lo[2]) - Math.cos(hi[2])) * dth : (hi[0] ** 2 - lo[0] ** 2) / 2 * dth * dw;
    const ecart = fx(100 * Math.abs(prod / exact - 1), 1);
    return { info: sph ? [
      { k: 'Coordonnées sphériques', v: R`$x = r\sin\varphi\cos\theta$, $y = r\sin\varphi\sin\theta$, $z = r\cos\varphi$, avec $\theta\in[0,2\pi]$ et $\varphi\in[0,\pi]$` },
      { k: 'Côtés du bloc', v: `$dr = ${fm(sides[0])}$, $r\\,d\\varphi = ${fm(sides[1])}$, $r\\sin\\varphi\\,d\\theta = ${fm(sides[2])}$` },
      { k: 'Volume', v: `produit des côtés : $r^2\\sin\\varphi\\,dr\\,d\\theta\\,d\\varphi = ${fm(prod, 3)}$ ; volume exact du bloc : $${fm(exact, 3)}$ (écart ${ecart} %). Réduis la taille : l'écart disparaît.` },
      { k: 'Lecture', v: R`À $dr$, $d\theta$, $d\varphi$ fixés, le bloc grossit comme $r^2$ et s'écrase près de l'axe Oz ($\sin\varphi \to 0$).` },
      { k: 'Piège', v: "Dans ce cours, θ tourne autour de Oz (de 0 à 2π) et φ part de Oz (de 0 à π). En électromagnétisme les deux lettres sont échangées." },
    ] : [
      { k: 'Coordonnées cylindriques', v: R`$x = r\cos\theta$, $y = r\sin\theta$, $z = z$, avec $r \ge 0$ et $\theta\in[0,2\pi]$` },
      { k: 'Côtés du bloc', v: `$dr = ${fm(sides[0])}$, $r\\,d\\theta = ${fm(sides[1])}$, $dz = ${fm(sides[2])}$` },
      { k: 'Volume', v: `produit des côtés : $r\\,dr\\,d\\theta\\,dz = ${fm(prod, 3)}$ ; volume exact du bloc : $${fm(exact, 3)}$` },
      { k: 'Lecture', v: R`Le jacobien vaut $r$ : à $dr$, $d\theta$, $dz$ fixés, le bloc est deux fois plus gros deux fois plus loin de l'axe. Monter ou descendre ne change rien.` },
    ] };
  },
};

// ============================================================================
const S10 = Math.sqrt(10);
const SOL = {
  para: { sys: 'c', set: R`x^2+y^2\le z\le 10`, z: [0, 10], zt: ['0', '10'], Rf: (z) => sq(z), Rt: R`\sqrt z`, bt: R`0\le r\le\sqrt z,\ \theta\in[0,2\pi],\ z\in[0,10]`, V: 50 * PI, Vt: R`50\pi`, s: 1.1, sz: 0.45 },
  cone: { sys: 'c', set: R`x^2+y^2\le z^2,\ 0\le z\le 1`, z: [0, 1], zt: ['0', '1'], Rf: (z) => z, Rt: 'z', bt: R`0\le r\le z,\ \theta\in[0,2\pi],\ z\in[0,1]`, V: PI / 3, Vt: R`\dfrac\pi3`, ex: { ft: 'x^2z', f: (x, y, z) => x * x * z, v: PI / 24, vt: R`\dfrac{\pi}{24}`, src: 'TD' }, s: 3.5, sz: 3.5 },
  cyl: { sys: 'c', set: R`x^2+y^2\le 1,\ 0\le z\le 1`, z: [0, 1], zt: ['0', '1'], Rf: () => 1, Rt: '1', bt: R`r\in[0,1],\ \theta\in[0,2\pi],\ z\in[0,1]`, V: PI, Vt: R`\pi`, ex: { ft: 'z^2', f: (x, y, z) => z * z, v: PI / 3, vt: R`\dfrac\pi3`, src: 'TD' }, s: 2.8, sz: 3.2 },
  calotte: { sys: 'c', set: R`x^2+y^2+z^2\le 10,\ z\ge 2`, z: [2, S10], zt: ['2', R`\sqrt{10}`], Rf: (z) => sq(10 - z * z), Rt: R`\sqrt{10-z^2}`, bt: R`0\le r\le\sqrt{10-z^2},\ \theta\in[0,2\pi],\ z\in[2,\sqrt{10}]`, V: PI * (20 * S10 - 52) / 3, Vt: R`\dfrac\pi3\big(20\sqrt{10}-52\big)`, s: 1.2, sz: 1.2, ghost: S10 },
  boule: { sys: 's', set: R`x^2+y^2+z^2\le 1`, r: [0, 1], phi: [0, PI], bt: R`r\in[0,1],\ \theta\in[0,2\pi],\ \varphi\in[0,\pi]`, V: 4 * PI / 3, Vt: R`\dfrac{4\pi}{3}`, ex: { ft: 'z^2', f: (x, y, z) => z * z, v: 4 * PI / 15, vt: R`\dfrac{4\pi}{15}`, src: 'cours, a = 1' }, s: 3.3, zo: 0 },
  glace: { sys: 's', set: R`x^2+y^2\le z^2,\ x^2+y^2+z^2\le 1,\ z\ge 0`, r: [0, 1], phi: [0, PI / 4], bt: R`r\in[0,1],\ \theta\in[0,2\pi],\ \varphi\in[0,\tfrac\pi4]`, V: 2 * PI / 3 * (1 - Math.SQRT1_2), Vt: R`\dfrac{2\pi}{3}\Big(1-\dfrac{\sqrt2}{2}\Big)`, ex: { ft: 'z', f: (x, y, z) => z, v: PI / 8, vt: R`\dfrac\pi8`, src: 'TD' }, s: 4.6, zo: -2.3 },
  couche: { sys: 's', set: R`1\le x^2+y^2+z^2\le 4`, r: [1, 2], phi: [0, PI], bt: R`r\in[1,2],\ \theta\in[0,2\pi],\ \varphi\in[0,\pi]`, V: 28 * PI / 3, Vt: R`\dfrac{28\pi}{3}`, ex: { ft: R`\sqrt{x^2+y^2+z^2}`, f: (x, y, z) => Math.hypot(x, y, z), v: 15 * PI, vt: R`15\pi`, src: 'exercice supplémentaire 5, R = 1, k = 1' }, s: 1.75, zo: 0 },
};
const TH = (g) => simpson(g, 0, 2 * PI, 16);
const tripleC = (D, g) => simpson((z) => { const r1 = D.Rf(z); return r1 < 1e-12 ? 0 : simpson((r) => r * TH((t) => g(r * Math.cos(t), r * Math.sin(t), z)), 0, r1, 24); }, D.z[0], D.z[1], 120);
const tripleS = (D, g) => simpson((p) => Math.sin(p) * simpson((r) => r * r * TH((t) => g(r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p))), D.r[0], D.r[1], 24), D.phi[0], D.phi[1], 120);
const solides = {
  id: 'an-solides', chapters: ['an-4'], title: 'Intégrale triple : trouver les bornes',
  intro: "Un solide de révolution se décrit en cylindriques (tranches horizontales : un disque dont le rayon dépend de z) ou en sphériques (cônes d'angle φ). Déplace la tranche jaune et lis les bornes. Le volume calculé avec ces bornes est comparé à la valeur exacte.",
  view: { r: 15, th: 1.18, ph: -0.75 },
  controls: [
    { id: 'sol', type: 'select', label: 'Solide', options: [['para', 'Paraboloïde x² + y² ≤ z ≤ 10'], ['cone', 'Cône x² + y² ≤ z², z ≤ 1'], ['cyl', 'Cylindre de rayon 1, hauteur 1'], ['calotte', 'Calotte : boule r² ≤ 10, z ≥ 2'], ['boule', 'Boule de rayon 1'], ['glace', 'Cône dans la boule (z ≥ 0)'], ['couche', 'Couche sphérique 1 ≤ r ≤ 2']], value: 'para' },
    { id: 'z', label: 'Hauteur z de la tranche', min: (P) => SOL[P.sol].z?.[0] ?? 0, max: (P) => +(SOL[P.sol].z?.[1] ?? 1).toFixed(2), step: 0.01, value: 6, when: (P) => SOL[P.sol].sys === 'c' },
    { id: 'ph', label: 'Angle φ du cône', unit: '°', min: 0, max: (P) => Math.round((SOL[P.sol].phi?.[1] ?? PI) / deg), step: 1, value: 40, when: (P) => SOL[P.sol].sys === 's' },
  ],
  build(stage, P) {
    const D = SOL[P.sol], info = [{ k: 'Solide', v: `$${D.set}$` }];
    let plots;
    if (D.sys === 'c') {
      const [z0, z1] = D.z, zc = clamp(P.z, z0, z1), zr = D.ghost ? 0 : (z0 + z1) / 2, Zs = (z) => D.sz * (z - zr), Rc = D.Rf(zc), Zc = Zs(zc);
      const pts = [];
      for (let a = 0; a <= 40; a++) { const z = lerp(z0, z1, a / 40), r1 = D.Rf(z) * D.s, nb = Math.round(64 * r1 / 3.3); for (let b = 0; b < nb; b++) { const t = 2 * PI * (b + (a % 2) / 2) / nb; pts.push([r1 * Math.cos(t), r1 * Math.sin(t), Zs(z)]); } }
      for (const z of [z0, z1]) if (D.Rf(z) > 1e-6) { pts.push(...cloud.disk(D.s * D.Rf(z), 240, Zs(z))); stage.line(cloud.ring(D.s * D.Rf(z), 90, Zs(z)), { color: AN, opacity: 0.7, closed: true }); }
      stage.points(pts, { color: AN, size: 0.075, opacity: 0.85 });
      if (D.ghost) stage.points(cloud.sphere(D.s * D.ghost, 800), { color: C.dim, size: 0.05, opacity: 0.7 });
      const Z0 = D.ghost ? 0 : Zs(z0), L = D.s * Math.max(D.Rf(z0), D.Rf(z1), D.ghost || 0) + 0.6;
      stage.line([[0, 0, Z0], [L, 0, Z0]], { opacity: 0.28 }); stage.label('x', [L + 0.25, 0, Z0], { cls: 'axis' });
      stage.line([[0, 0, Z0], [0, L, Z0]], { opacity: 0.28 }); stage.label('y', [0, L + 0.25, Z0], { cls: 'axis' });
      stage.line([[0, 0, Z0], [0, 0, Zs(z1) + 0.9]], { opacity: 0.28 }); stage.label('z', [0, 0, Zs(z1) + 1.15], { cls: 'axis' });
      [z0, z1].forEach((z, k) => stage.label(T(D.zt[k]), [0, 0, Zs(z)], { cls: 'axis small', dx: -18 }));
      // Tranche
      stage.points(cloud.disk(D.s * Rc, 420, Zc), { color: C.sun, size: 0.08, opacity: 0.85 });
      stage.line(cloud.ring(D.s * Rc, 90, Zc), { color: C.sun, opacity: 1, closed: true });
      const rim = [D.s * Rc * Math.cos(0.82), D.s * Rc * Math.sin(0.82), Zc];
      stage.line([[0, 0, Zc], rim], { color: C.sun, opacity: 1 });
      stage.label(T(`r\\le ${D.Rt}`), rim, { color: C.sun, cls: 'small', dx: 34, dy: 10 });
      stage.label(T(`z = ${fm(zc)}`), [0, 0, Zc], { color: C.sun, cls: 'small', dx: -42, dy: -12 });
      const V = tripleC(D, () => 1);
      info.push({ k: 'Bornes en cylindriques', v: `$${D.bt}$` },
        { k: 'Tranche jaune', v: `à $z = ${fm(zc)}$ : disque de rayon $${D.Rt} = ${fm(Rc)}$, d'aire $${fm(PI * Rc * Rc)}$` },
        { k: 'Volume', v: `$\\iiint r\\,dr\\,d\\theta\\,dz = ${fm(V, 3)}$, valeur exacte $${D.Vt} = ${fm(D.V, 3)}$` });
      if (D.ex) info.push({ k: `Exemple (${D.ex.src})`, v: `$\\iiint ${D.ex.ft}\\,dx\\,dy\\,dz = ${fm(tripleC(D, D.ex.f), 4)}$, valeur exacte $${D.ex.vt} = ${fm(D.ex.v, 4)}$` });
      else info.push({ k: 'Lecture', v: P.sol === 'calotte' ? "Une calotte se coupe mieux en tranches horizontales qu'en sphériques : le rayon du disque suit la sphère." : "Le volume est la somme des aires des disques : c'est l'aire sous la courbe ci-dessous." });
      plots = [{ title: 'Aire du disque selon z', f: (z) => PI * D.Rf(z) ** 2, x0: z0, x1: z1, mark: zc, xl: 'z' }];
    } else {
      const [r0, r1] = D.r, [p0, p1] = D.phi, pc2 = clamp(P.ph * deg, p0, p1), s = D.s, O = [0, 0, D.zo];
      const pos = (r, t, p) => [s * r * Math.sin(p) * Math.cos(t), s * r * Math.sin(p) * Math.sin(t), s * r * Math.cos(p) + D.zo];
      const shell = (rr, nn) => cloud.sphere(s * rr, nn, O).filter((q) => q[2] - D.zo >= s * rr * Math.cos(p1) - 1e-9);
      stage.points(shell(r1, p1 < 1 ? 5200 : 1500), { color: AN, size: 0.07, opacity: 0.75 });
      if (r0) stage.points(shell(r0, 500), { color: AN, size: 0.06, opacity: 0.5 });
      if (p1 < 3) {
        const side = [];
        for (let a = 1; a <= 22; a++) { const rr = lerp(r0, r1, a / 22), nb = Math.round(60 * rr * Math.sin(p1)); for (let b = 0; b < nb; b++) side.push(pos(rr, 2 * PI * (b + (a % 2) / 2) / nb, p1)); }
        stage.points(side, { color: AN, size: 0.06, opacity: 0.6 });
        stage.line(seq(90, (k) => pos(r1, 2 * PI * k, p1)), { color: AN, opacity: 0.7 });
      }
      const L = Math.min(s * r1 + 0.6, 3.8);
      [[L, 0, 0], [0, L, 0], [0, 0, L]].forEach((e, k) => { stage.line([O, [e[0], e[1], e[2] + D.zo]], { opacity: 0.28 }); stage.label('xyz'[k], [e[0] * 1.06, e[1] * 1.06, e[2] * 1.06 + D.zo], { cls: 'axis' }); });
      // Cône φ = constante
      const cone = [];
      for (let a = 0; a <= 16; a++) { const rr = lerp(r0, r1, a / 16), nb = Math.max(1, Math.round(70 * rr * Math.sin(pc2) / r1)); for (let b = 0; b < nb; b++) cone.push(pos(rr, 2 * PI * (b + (a % 2) / 2) / nb, pc2)); }
      stage.points(cone, { color: C.sun, size: 0.08, opacity: 0.85 });
      stage.line(seq(90, (k) => pos(r1, 2 * PI * k, pc2)), { color: C.sun, opacity: 1 });
      const tr = 0.82;
      stage.line([pos(r0, tr, pc2), pos(r1, tr, pc2)], { color: C.sun, opacity: 1 });
      stage.line(seq(24, (k) => pos(0.42 * r1, tr, pc2 * k)), { color: C.sun, opacity: 0.9 });
      stage.label(T(R`\varphi`), pos(0.55 * r1, tr, pc2 / 2), { color: C.sun });
      stage.label(T(`r\\in[${fx(r0, 0)},${fx(r1, 0)}]`), pos(r1, tr, pc2), { color: C.sun, cls: 'small', dx: 38, dy: 8 });
      const V = tripleS(D, () => 1), wgt = (r1 ** 3 - r0 ** 3) / 3 * 2 * PI;
      info.push({ k: 'Bornes en sphériques', v: `$${D.bt}$` },
        { k: 'Cône jaune', v: `$\\varphi = ${fx(pc2 / deg, 0)}°$ : $r$ va de $${fx(r0, 0)}$ à $${fx(r1, 0)}$ dans toutes les directions $\\theta$. Poids de cet angle : $\\sin\\varphi = ${fm(Math.sin(pc2))}$` },
        { k: 'Volume', v: `$\\iiint r^2\\sin\\varphi\\,dr\\,d\\theta\\,d\\varphi = ${fm(V, 3)}$, valeur exacte $${D.Vt} = ${fm(D.V, 3)}$` },
        { k: `Exemple (${D.ex.src})`, v: `$\\iiint ${D.ex.ft}\\,dx\\,dy\\,dz = ${fm(tripleS(D, D.ex.f), 4)}$, valeur exacte $${D.ex.vt} = ${fm(D.ex.v, 4)}$` });
      plots = [{ title: 'Poids de chaque angle φ (en sin φ)', f: (x) => wgt * Math.sin(x * deg), x0: p0 / deg, x1: p1 / deg, mark: pc2 / deg, xl: 'φ (°)' }];
    }
    return { info, plots };
  },
};

// ============================================================================
const MS = {
  prisme: { set: R`x\ge0,\ y\ge0,\ x+2y\le4,\ 0\le z\le3`, map: (u, v, w) => { const x = 4 * u; return [x, v * (4 - x) / 2, 3 * w, 6 * (4 - x)]; }, c: [1.7, 0.8, 1.5], s: 1.35, ax: [4.9, 2.9, 3.9],
    edges: [[[0, 0, 0], [4, 0, 0], [0, 2, 0], [0, 0, 0]], [[0, 0, 3], [4, 0, 3], [0, 2, 3], [0, 0, 3]], [[0, 0, 0], [0, 0, 3]], [[4, 0, 0], [4, 0, 3]], [[0, 2, 0], [0, 2, 3]]],
    M: 12, Mt: '12', Gt: R`\big(\tfrac43,\ \tfrac23,\ \tfrac32\big)` },
  tronc: { set: R`2\le z\le4,\ x^2+y^2\le\dfrac{z^2}{4}`, map: (u, v, w) => { const z = 2 + 2 * u, r = v * z / 2, t = 2 * PI * w; return [r * Math.cos(t), r * Math.sin(t), z, 2 * PI * z * r]; }, c: [0, 0, 2.3], s: 1.45, ax: [2.9, 2.9, 4.9],
    edges: [seq(60, (k) => [Math.cos(2 * PI * k), Math.sin(2 * PI * k), 2]), seq(60, (k) => [2 * Math.cos(2 * PI * k), 2 * Math.sin(2 * PI * k), 4]), ...[0, 1, 2, 3].map((k) => [[Math.cos(k * PI / 2), Math.sin(k * PI / 2), 2], [2 * Math.cos(k * PI / 2), 2 * Math.sin(k * PI / 2), 4]])],
    M: 14 * PI / 3, Mt: R`\dfrac{14\pi}{3}`, Gt: R`\big(0,\ 0,\ \tfrac{45}{14}\big)` },
  dome: { set: R`(x-1)^2+y^2\le4,\ 0\le z\le4-(x-1)^2-y^2`, map: (u, v, w) => { const r = 2 * u, t = 2 * PI * v, h = 4 - r * r; return [1 + r * Math.cos(t), r * Math.sin(t), w * h, 4 * PI * h * r]; }, c: [1, 0, 1.8], s: 1.35, ax: [3.8, 2.9, 4.8],
    edges: [seq(60, (k) => [1 + 2 * Math.cos(2 * PI * k), 2 * Math.sin(2 * PI * k), 0]), ...[0, 1].map((k) => seq(30, (q) => { const r = -2 + 4 * q; return [1 + r * Math.cos(k * PI / 2), r * Math.sin(k * PI / 2), 4 - r * r]; }))],
    M: 8 * PI, Mt: R`8\pi`, Gt: R`\big(1,\ 0,\ \tfrac43\big)` },
};
const DENS = { uni: { f: () => 1, t: '1' }, haut: { f: (x, y, z) => 1 + z, t: '1+z' }, axe: { f: (x, y) => 1 + x * x + y * y, t: '1+x^2+y^2' } };
/** Intégrales sur le solide par Gauss à 2 points par case dans le cube des paramètres. */
function moments(map, dens) {
  const n = 14, g = 0.5 / Math.sqrt(3), nodes = [];
  for (let i = 0; i < n; i++) nodes.push((i + 0.5 - g) / n, (i + 0.5 + g) / n);
  const m = { V: 0, M: 0, x: 0, y: 0, z: 0, I: 0, z2: 0 }, w = 1 / (2 * n) ** 3;
  for (const u of nodes) for (const v of nodes) for (const t of nodes) {
    const [x, y, z, jac] = map(u, v, t), dV = jac * w, dm = dens(x, y, z) * dV;
    m.V += dV; m.z2 += z * z * dV; m.M += dm; m.x += x * dm; m.y += y * dm; m.z += z * dm; m.I += (x * x + y * y) * dm;
  }
  return m;
}
const masse = {
  id: 'an-masse', chapters: ['an-4'], title: 'Masse et centre de masse',
  intro: "Une intégrale triple pondérée par la densité δ. Plus les points sont lumineux, plus le solide est dense à cet endroit. Change la densité : la masse change et le centre de masse G se déplace vers les zones denses.",
  view: { r: 16, th: 1.12, ph: -1.0 },
  controls: [
    { id: 'sol', type: 'select', label: 'Solide (exercices supplémentaires)', options: [['prisme', 'Prisme triangulaire (ex. 3)'], ['tronc', 'Tronc de cône (ex. 4)'], ['dome', 'Dôme parabolique (ex. 1)']], value: 'prisme' },
    { id: 'dens', type: 'select', label: 'Densité δ', options: [['uni', 'δ = 1 (uniforme)'], ['haut', 'δ = 1 + z (plus dense en haut)'], ['axe', 'δ = 1 + x² + y² (dense loin de Oz)']], value: 'uni' },
  ],
  build(stage, P) {
    const D = MS[P.sol], dn = DENS[P.dens], uni = P.dens === 'uni', S = (p) => [D.s * (p[0] - D.c[0]), D.s * (p[1] - D.c[1]), D.s * (p[2] - D.c[2])];
    // Nuage : points uniformes dans le solide, luminosité = densité
    let jmax = 0, dmax = 0;
    for (let a = 0; a < 400; a++) { const q = D.map(Math.random(), Math.random(), Math.random()); jmax = Math.max(jmax, q[3]); dmax = Math.max(dmax, dn.f(q[0], q[1], q[2])); }
    const pts = [], cols = [];
    for (let a = 0; a < 16000 && pts.length < 2600; a++) {
      const q = D.map(Math.random(), Math.random(), Math.random());
      if (Math.random() * jmax > q[3]) continue;
      pts.push(S(q)); cols.push(rgb(AN, uni ? 0.6 : 0.12 + 0.88 * Math.min(1, dn.f(q[0], q[1], q[2]) / dmax) ** 1.6));
    }
    stage.points(pts, { colors: cols, size: 0.075 });
    for (const e of D.edges) stage.line(e.map(S), { opacity: 0.45 });
    const O = [0, 0, 0];
    D.ax.forEach((l, k) => { const e = [0, 0, 0]; e[k] = l; stage.line([S(O), S(e)], { opacity: 0.28 }); e[k] = l + 0.25; stage.label('xyz'[k], S(e), { cls: 'axis' }); });
    const m = moments(D.map, dn.f), G = [m.x / m.M, m.y / m.M, m.z / m.M], Gs = S(G), foot = [G[0], G[1], 0];
    stage.line([Gs, S(foot)], { color: C.sun, opacity: 0.6 });
    stage.line([S([G[0], 0, 0]), S(foot), S([0, G[1], 0])], { color: C.sun, opacity: 0.35 });
    stage.points([Gs], { color: C.sun, size: 0.9 });
    stage.label(T('G'), Gs, { color: C.sun, dx: 14, dy: -12 });
    const m0 = uni ? m : moments(D.map, DENS.uni.f), G0 = [m0.x / m0.M, m0.y / m0.M, m0.z / m0.M];
    if (!uni) { stage.points([S(G0)], { color: C.white, size: 0.5 }); stage.line([S(G0), Gs], { opacity: 0.5 }); stage.label('G pour δ = 1', S(G0), { cls: 'small', dx: -48, dy: 12 }); }
    const info = [
      { k: 'Solide E', v: `$${D.set}$, densité $\\delta = ${dn.t}$` },
      { k: 'Formules', v: R`$M = \iiint_E \delta\,dV$ et $\bar x = \dfrac{M_{yz}}{M}$ avec $M_{yz} = \iiint_E x\,\delta\,dV$ (de même $\bar y$ avec $M_{xz}$, $\bar z$ avec $M_{xy}$)` },
      { k: 'Masse', v: `$M = ${fm(m.M, 3)}$` + (uni ? `, valeur exacte $${D.Mt} = ${fm(D.M, 3)}$` : '') },
      { k: 'Centre de masse', v: `$G = (${fm(G[0], 3)}\\,;\\,${fm(G[1], 3)}\\,;\\,${fm(G[2], 3)})$` + (uni ? `, valeur exacte $${D.Gt}$` : '') },
    ];
    if (P.sol === 'prisme') info.push({ k: 'Moments premiers', v: `$M_{yz} = ${fm(m.x)}$, $M_{xz} = ${fm(m.y)}$, $M_{xy} = ${fm(m.z)}$` });
    if (P.sol === 'tronc') info.push({ k: 'Moment d\'inertie par rapport à Oz', v: `$I_z = \\iiint_E (x^2+y^2)\\,\\delta\\,dV = ${fm(m.I, 3)}$, soit $I_z = ${fm(m.I / m.M, 3)}\\,M$` + (uni ? R` (valeur exacte $\dfrac{93}{70}M$, avec $I_z = \dfrac{31\pi}{5}$)` : '') });
    if (P.sol === 'dome') info.push({ k: 'Température moyenne (ex. 1)', v: `$T_{moy} = \\dfrac{1}{Vol(E)}\\iiint_E (15+z^2)\\,dV = ${fm(15 + m.z2 / m.V, 3)}$, valeur exacte $15+\\dfrac83 = ${fm(15 + 8 / 3, 3)}$` });
    info.push({ k: 'Lecture', v: uni ? 'Densité uniforme : G est le centre géométrique du solide. Une symétrie du solide donne directement une coordonnée de G.' : `G n'est plus au centre géométrique (point blanc) : il est tiré vers les zones denses. Écart : $${fm(Math.hypot(G[0] - G0[0], G[1] - G0[1], G[2] - G0[2]))}$.` });
    return { info };
  },
};

// ============================================================================
const CF = {
  td2: { F: (x, y) => [x - y, x + y], t: R`(x-y,\ x+y)`, rot: () => 2, rt: '2' },
  cours: { F: (x, y) => [y * y, x], t: R`(y^2,\ x)`, rot: (x, y) => 1 - 2 * y, rt: '1-2y' },
  rad: { F: (x, y) => [x, y], t: R`(x,\ y)`, rot: () => 0, rt: '0' },
  td4: { F: (x, y) => [x * y * y, x], t: R`(xy^2,\ x)`, rot: (x, y) => 1 - 2 * x * y, rt: '1-2xy' },
  aire: { F: (x) => [0, x], t: R`(0,\ x)`, rot: () => 1, rt: '1' },
  annale: { F: (x, y) => [2 * x * y - x * x, x + y * y], t: R`(2xy-x^2,\ x+y^2)`, rot: (x) => 1 - 2 * x, rt: '1-2x' },
  td3: { F: (x, y) => [x - y ** 3, x ** 3], t: R`(x-y^3,\ x^3)`, rot: (x, y) => 3 * x * x + 3 * y * y, rt: '3x^2+3y^2' },
};
const CPATH = {
  demi: { a: 0, b: PI, bt: R`\pi`, cuts: [], c: (t) => [Math.cos(t), Math.sin(t)], d: (t) => [-Math.sin(t), Math.cos(t)], ct: R`$c(t) = (\cos t,\ \sin t)$, $t\in[0,\pi]$`, x: [-1.75, 1.75], y: [-0.55, 1.55] },
  c1c2: { a: 0, b: PI + 2, bt: R`\pi+2`, cuts: [PI], c: (t) => (t <= PI ? [Math.cos(t), Math.sin(t)] : [t - PI - 1, 0]), d: (t) => (t <= PI ? [-Math.sin(t), Math.cos(t)] : [1, 0]), ct: R`$c_1\vee c_2(t) = (\cos t,\ \sin t)$ sur $[0,\pi]$, puis $(t-\pi-1,\ 0)$ sur $[\pi,\pi+2]$`, x: [-1.75, 1.75], y: [-0.55, 1.55] },
  cercle: { a: 0, b: 2 * PI, bt: R`2\pi`, cuts: [], c: (t) => [Math.cos(t), Math.sin(t)], d: (t) => [-Math.sin(t), Math.cos(t)], ct: R`$c(t) = (\cos t,\ \sin t)$, $t\in[0,2\pi]$`, x: [-2.2, 2.2], y: [-1.32, 1.32] },
  parab: { a: 0, b: 2, bt: '2', cuts: [1], c: (t) => (t <= 1 ? [t, t * t] : [(2 - t) ** 2, 2 - t]), d: (t) => (t <= 1 ? [1, 2 * t] : [-2 * (2 - t), -1]), ct: R`$(t,\ t^2)$ sur $[0,1]$ (arc $y = x^2$), puis $((2-t)^2,\ 2-t)$ sur $[1,2]$ (arc $x = y^2$)`, x: [-0.6, 1.6], y: [-0.15, 1.17] },
};
/** Intégrale de g sur [a, t], morceau par morceau (g peut sauter aux points de `cuts`). */
const pieceInt = (g, a, t, cuts, n = 400) => { const e = 1e-10; let s = 0, u = a; for (const c of [...cuts.filter((x) => x > a && x < t), t]) { if (c - u > 3 * e) s += simpson(g, u + e, c - e, n); u = c; } return s; };
const circulation = {
  id: 'an-circulation', chapters: ['an-5'], title: 'Circulation d\'un champ le long d\'un chemin',
  intro: "On avance sur C dans le sens du paramétrage c(t). À chaque point, seul compte le produit scalaire F·c'(t) : rose quand le champ pousse dans le sens du parcours, bleu quand il s'y oppose. Déplace le point, puis inverse le sens.",
  flat: true,
  controls: [
    { id: 'field', type: 'select', label: 'Champ F = (P, Q)', options: [['td2', 'F = (x − y, x + y) (TD)'], ['cours', 'F = (y², x) (cours)'], ['rad', 'F = (x, y) : x dx + y dy (TD)'], ['td4', 'F = (xy², x) (TD)']], value: 'td2' },
    { id: 'path', type: 'select', label: 'Chemin C', options: [['demi', 'Demi-cercle (cours)'], ['c1c2', 'Demi-cercle puis segment C₁ ∨ C₂'], ['cercle', 'Cercle unité'], ['parab', 'Arcs y = x² puis x = y² (TD)']], value: 'demi' },
    { id: 'rev', type: 'toggle', label: 'Sens opposé : courbe C⁻', value: false },
    { id: 'u', label: 'Avancement sur le chemin', unit: ' %', min: 0, max: 100, step: 1, value: 35 },
  ],
  build(stage, P) {
    const F = CF[P.field], Cp = CPATH[P.path], { a, b } = Cp, rev = P.rev;
    const c = rev ? (t) => Cp.c(a + b - t) : Cp.c, d = rev ? (t) => Cp.d(a + b - t).map((v) => -v) : Cp.d, cuts = rev ? Cp.cuts.map((x) => a + b - x) : Cp.cuts;
    const s = Math.min(8.8 / (Cp.x[1] - Cp.x[0]), 5.5 / (Cp.y[1] - Cp.y[0])), pl = plan(stage, { x: Cp.x, y: Cp.y, s, c: [0, 0.85] });
    const g = (t) => { const p = c(t), f = F.F(p[0], p[1]), v = d(t); return f[0] * v[0] + f[1] * v[1]; };
    const tc = a + (b - a) * P.u / 100, e = 1e-9, tq = clamp(tc, a + e, b - e), total = pieceInt(g, a, b, cuts, 600), cum = pieceInt(g, a, tc, cuts);
    stage.flow({ n: 560, spawn: () => pl.P(rnd(Cp.x[0], Cp.x[1]), rnd(Cp.y[0], Cp.y[1])), field: (p, o) => { const q = pl.inv(p), f = F.F(q[0], q[1]); o[0] = f[0]; o[1] = 0; o[2] = f[1]; }, speed: 0.8, life: 3.2, color: AN, size: 0.085, alive: (p) => { const q = pl.inv(p); return q[0] > Cp.x[0] && q[0] < Cp.x[1] && q[1] > Cp.y[0] && q[1] < Cp.y[1]; } });
    // Chemin coloré par le signe de F·c'
    const N = 150, pts = [], cols = [], gs = [];
    for (let k = 0; k <= N; k++) gs.push(g(clamp(lerp(a, b, k / N), a + e, b - e)));
    const gm = Math.max(1e-9, ...gs.map(Math.abs));
    for (let k = 0; k <= N; k++) {
      const t = lerp(a, b, k / N), p = c(t), w = Math.abs(gs[k]) / gm, done = t <= tc ? 1 : 0.32;
      pts.push(pl.P(p[0], p[1]));
      cols.push(w < 0.03 ? rgb('#ffffff', 0.4 * done) : rgb(gs[k] > 0 ? C.pos : C.neg, done * (0.6 + 0.4 * w)));
    }
    stage.points(pts, { colors: cols, size: 0.14 });
    stage.line(pts, { opacity: 0.12 });
    const segs = [a, ...cuts.slice().sort((x, y) => x - y), b];
    for (let k = 0; k + 1 < segs.length; k++) for (const fr of [0.3, 0.7]) { const t = lerp(segs[k], segs[k + 1], fr), p = c(t), v = d(t); chevron(stage, pl.P(p[0], p[1]), [v[0], 0, v[1]]); }
    const pa = c(a), pb = c(b), closed = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) < 1e-6;
    stage.points([pl.P(...pa), pl.P(...pb)], { color: C.white, size: 0.4 });
    if (closed) stage.label(T("c(a) = c(b)"), pl.P(...pa), { cls: 'small', dx: 44, dy: 14 });
    else { stage.label(T('c(a)'), pl.P(...pa), { cls: 'small', dy: 16 }); stage.label(T('c(b)'), pl.P(...pb), { cls: 'small', dy: 16 }); }
    // Point courant
    const p = c(tq), f = F.F(p[0], p[1]), v = d(tq), k = 0.42 * s, M = pl.P(p[0], p[1]);
    stage.points([M], { color: C.sun, size: 0.6 });
    stage.arrow(M, [k * f[0], 0, k * f[1]], { color: AN, width: 0.045 });
    stage.arrow(M, [k * v[0], 0, k * v[1]], { color: C.sun, width: 0.045 });
    if (Math.hypot(f[0], f[1]) > 0.05) stage.label(T('F'), [M[0] + 1.15 * k * f[0], 0, M[2] + 1.15 * k * f[1]], { color: AN });
    stage.label(T("c'(t)"), [M[0] + 1.2 * k * v[0], 0, M[2] + 1.2 * k * v[1]], { color: C.sun });
    const gc = f[0] * v[0] + f[1] * v[1];
    return { info: [
      { k: 'Définition', v: R`$\int_C F\cdot ds$ $= \int_a^b F(c(t))\cdot c'(t)\,dt$ $= \int_C P\,dx + Q\,dy$, avec $F = ${F.t}$` },
      { k: rev ? 'Chemin C⁻' : 'Chemin C', v: (rev ? R`$c^-(t) = c(a+b-t)$, où ` : '') + Cp.ct },
      { k: 'Au point jaune', v: `$t = ${fm(tc)}$ : $F = (${fm(f[0])}\\,;\\,${fm(f[1])})$, $c'(t) = (${fm(v[0])}\\,;\\,${fm(v[1])})$, $F\\cdot c'(t) = ${fm(gc)}$` },
      { k: 'Circulation', v: `déjà parcouru : $${fm(cum, 3)}$. Sur tout le chemin : $\\int_{${rev ? 'C^-' : 'C'}} F\\cdot ds = ${withExact(total)}$` },
      { k: 'Lecture', v: rev ? R`Même courbe, parcourue à l'envers : chaque contribution change de signe, donc $\int_{C^-} F\cdot ds = -\int_C F\cdot ds$.` : closed && Math.abs(total) < 1e-7 ? "Courbe fermée et circulation nulle : ce qui est gagné sur une partie est perdu sur l'autre. C'est toujours le cas pour un champ de gradient." : "La valeur ne dépend pas de la vitesse de parcours (du paramétrage), seulement de la courbe et de son sens." },
    ] };
  },
};

// ============================================================================
const PF = {
  cours: { ...CF.cours, F: (x, y) => [2 * x * Math.exp(-y), 2 * y - x * x * Math.exp(-y)], t: R`(2xe^{-y},\ 2y-x^2e^{-y})`, rt: '0', f: (x, y) => x * x * Math.exp(-y) + y * y, pt: R`x^2e^{-y}+y^2`, zs: 0.32, dz: 0.5 },
  rad: { ...CF.rad, f: (x, y) => (x * x + y * y) / 2, pt: R`\dfrac{x^2+y^2}{2}`, zs: 0.6, dz: 0.4 },
  td2: CF.td2,
  vy: CF.cours,
};
const potentiel = {
  id: 'an-potentiel', chapters: ['an-5'], title: 'Champ de gradient : le chemin ne compte pas',
  intro: "Deux façons d'aller de A(1, 0) à B(2, 1) : le segment blanc et le chemin jaune, que tu peux déformer. Si F est un gradient, la circulation vaut le dénivelé f(B) − f(A) sur le relief de f, quel que soit le détour. Sinon elle change avec le chemin.",
  view: { r: 17, th: 0.85, ph: -2.0 },
  controls: [
    { id: 'field', type: 'select', label: 'Champ F = (P, Q)', options: [['cours', 'F = (2xe⁻ʸ, 2y − x²e⁻ʸ) (cours)'], ['rad', 'F = (x, y) (TD)'], ['td2', 'F = (x − y, x + y) (TD)'], ['vy', 'F = (y², x) (cours)']], value: 'cours' },
    { id: 'k', label: 'Détour du chemin jaune', min: -0.9, max: 0.9, step: 0.05, value: 0.6 },
    { id: 'closed', type: 'toggle', label: 'Revenir en A par le segment (courbe fermée)', value: false },
  ],
  build(stage, P) {
    const F = PF[P.field], grad = !!F.f, s = 3.3, cx = 1.5, cy = 0.5, half = 3.96, A = [1, 0], B = [2, 1], nrm = [-Math.SQRT1_2, Math.SQRT1_2];
    const path = (k) => ({ c: (t) => [A[0] + t + k * Math.sin(PI * t) * nrm[0], A[1] + t + k * Math.sin(PI * t) * nrm[1]], d: (t) => [1 + k * PI * Math.cos(PI * t) * nrm[0], 1 + k * PI * Math.cos(PI * t) * nrm[1]] });
    const circ = (k) => { const { c, d } = path(k); return simpson((t) => { const p = c(t), f = F.F(p[0], p[1]), v = d(t); return f[0] * v[0] + f[1] * v[1]; }, 0, 1, 400); };
    const zOf = (x, y) => (grad ? F.zs * F.f(x, y) - 1.2 : 0), G = (p, lift = 0.04) => [s * (p[0] - cx), s * (p[1] - cy), zOf(p[0], p[1]) + lift];
    if (grad) {
      const r = relief(stage, (X, Y) => F.f(X / s + cx, Y / s + cy), { color: C.em, dz: F.dz, zs: F.zs, zclip: [-1, 4.6], n: 84, half });
      r.position.z = -1.2;
    } else {
      stage.line([[-half, -half, 0], [half, -half, 0], [half, half, 0], [-half, half, 0]], { opacity: 0.2, closed: true });
      stage.flow({ n: 420, spawn: () => [rnd(-half, half), rnd(-half, half), 0], field: (p, o) => { const f = F.F(p[0] / s + cx, p[1] / s + cy); o[0] = f[0]; o[1] = f[1]; o[2] = 0; }, speed: 0.9, life: 3.5, color: AN, size: 0.07, alive: (p) => Math.abs(p[0]) < half && Math.abs(p[1]) < half });
    }
    const { c, d } = path(P.k), ts = seq(120, (t) => t), yel = ts.map((t) => G(c(t))), straight = ts.map((t) => G(path(0).c(t)));
    stage.line(straight, { opacity: P.closed ? 0.95 : 0.6, color: P.closed ? C.sun : C.white });
    stage.line(yel, { color: C.sun, opacity: 1 });
    stage.points(yel.filter((_, n) => n % 2 === 0), { color: C.sun, size: 0.1 });
    const tangent = (t, sign = 1, k = P.k) => { const h = 0.01, p1 = G(path(k).c(t - h)), p2 = G(path(k).c(t + h)); return [sign * (p2[0] - p1[0]), sign * (p2[1] - p1[1]), sign * (p2[2] - p1[2])]; };
    for (const t of [0.3, 0.7]) chevron(stage, G(c(t)), tangent(t), [0, 0, 1], { color: C.sun });
    if (P.closed) chevron(stage, G(path(0).c(0.5)), tangent(0.5, -1, 0), [0, 0, 1], { color: C.sun });
    const GA = G(A), GB = G(B);
    stage.points([GA, GB], { color: C.white, size: 0.55 });
    if (grad) for (const q of [GA, GB]) stage.line([[q[0], q[1], -1.2], q], { opacity: 0.45 });
    stage.label(grad ? T(`A,\\ f = ${fm(F.f(...A))}`) : 'A', GA, { dx: grad ? -52 : -14, dy: 6 });
    stage.label(grad ? T(`B,\\ f = ${fm(F.f(...B))}`) : 'B', GB, { dx: grad ? 54 : 14, dy: -8 });
    // Point mobile et champ
    const dot = stage.points([[0, 0, 0]], { color: C.white, size: 0.5 }), aF = stage.arrow([0, 0, 0], [0, 0, 0], { color: AN, width: 0.045 }), lF = stage.label(T('F'), [0, 0, 0], { color: AN });
    const place = (t) => {
      const u = (0.16 * t + 0.42) % 1, p = c(u), f = F.F(p[0], p[1]), q = G(p, 0.08), m = Math.hypot(f[0], f[1]) || 1, L = Math.min(1.7, 0.5 * m) / m;
      dot.position.set(...q); aF.set(q, [f[0] * L, f[1] * L, 0]); lF.set([q[0] + f[0] * L * 1.25, q[1] + f[1] * L * 1.25, q[2] + 0.1]);
    };
    place(0); stage.onTick(place);
    const I = circ(P.k), I0 = circ(0), val = P.closed ? I - I0 : I;
    const info = [
      { k: 'Champ', v: `$F = (P, Q) = ${F.t}$` },
      { k: 'Test', v: `$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y} = ${F.rt}$` + (grad ? ` : $F = \\nabla f$ avec le potentiel $f = ${F.pt}$` : ' : non nul, $F$ ne dérive pas d\'un potentiel') },
      { k: P.closed ? 'Courbe fermée (aller jaune, retour segment)' : 'Le long du chemin jaune', v: `$\\int_C F\\cdot ds = ${fm(val, 3)}$` },
      grad ? { k: 'Avec le potentiel', v: P.closed ? '$f(A) - f(A) = 0$ : sur une courbe fermée, la circulation d\'un gradient est nulle.' : `$f(B)-f(A) = ${fm(F.f(...B), 3)} - ${fm(F.f(...A), 3)} = ${fm(F.f(...B) - F.f(...A), 3)}$` + (P.field === 'cours' ? R` $= \dfrac4e$` : '') }
        : { k: 'Par le segment blanc', v: `$\\int F\\cdot ds = ${fm(I0, 3)}$` + (P.closed ? '' : ` : écart de $${fm(I - I0, 3)}$ avec le chemin jaune`) },
      { k: 'Lecture', v: grad ? "Tu peux tordre le chemin autant que tu veux : la circulation ne bouge pas. Pour la calculer, cherche f puis fais f(arrivée) − f(départ), sans paramétrer." : "La circulation dépend du détour. L'écart entre deux chemins est l'intégrale double de ∂Q/∂x − ∂P/∂y sur la zone qui les sépare (Green-Riemann)." },
    ];
    const ks = seq(36, (q) => circ(lerp(-0.9, 0.9, q)));
    return { info, plots: !P.closed && Math.min(...ks) > 0.05 ? [{ title: 'Circulation selon le détour', f: circ, x0: -0.9, x1: 0.9, mark: P.k, xl: 'détour' }] : [] };
  },
};

// ============================================================================
const tri3 = [[0, 0], [2, 1], [0, 1]];
const GD = {
  disk: { x: [-1.3, 1.3], y: [-1.2, 1.2], bord: () => [{ b: 2 * PI, c: (t) => [Math.cos(t), Math.sin(t)], d: (t) => [-Math.sin(t), Math.cos(t)] }], map: () => (u, v) => [u * Math.cos(2 * PI * v), u * Math.sin(2 * PI * v), 2 * PI * u], bt: R`c(t) = (\cos t,\ \sin t),\ t\in[0,2\pi]` },
  ellipse: { x: [-2.25, 2.25], y: [-1.45, 1.45], bord: (a, b) => [{ b: 2 * PI, c: (t) => [a * Math.cos(t), b * Math.sin(t)], d: (t) => [-a * Math.sin(t), b * Math.cos(t)] }], map: (a, b) => (u, v) => [a * u * Math.cos(2 * PI * v), b * u * Math.sin(2 * PI * v), 2 * PI * a * b * u], bt: R`c(t) = (a\cos t,\ b\sin t),\ t\in[0,2\pi]` },
  lent: { x: [-0.2, 1.3], y: [-0.12, 1.15], bord: () => [{ b: 1, c: (t) => [t, t * t], d: (t) => [1, 2 * t] }, { b: 1, c: (t) => [(1 - t) ** 2, 1 - t], d: (t) => [-2 * (1 - t), -1] }], map: () => (u, v) => { const x = u * u, w = u - u ** 4; return [x, x * x + v * w, 2 * u * w]; }, bt: R`(t,\ t^2)\ \text{puis}\ ((1-t)^2,\ 1-t),\ t\in[0,1]` },
  tri: { x: [-0.3, 2.3], y: [-0.2, 1.3], bord: () => tri3.map((p, k) => { const q = tri3[(k + 1) % 3], v = [q[0] - p[0], q[1] - p[1]]; return { b: 1, c: (t) => [p[0] + t * v[0], p[1] + t * v[1]], d: () => v }; }), map: () => (u, v) => { const x = 2 * u, w = 1 - x / 2; return [x, x / 2 + v * w, 2 * w]; }, bt: R`(0,0)\to(2,1)\to(0,1)\to(0,0)` },
};
const green = {
  id: 'an-green', chapters: ['an-5'], title: 'Green-Riemann : le bord contre l\'intérieur',
  intro: "La circulation de F sur le bord ∂Δ, parcouru dans le sens positif, est égale à l'intégrale double de ∂Q/∂x − ∂P/∂y sur Δ. L'intérieur est coloré par cette quantité : rose si positive, bleu si négative. Compare les deux valeurs, puis inverse le sens.",
  flat: true,
  controls: [
    { id: 'dom', type: 'select', label: 'Domaine Δ', options: [['disk', 'Disque unité (cours)'], ['ellipse', 'Ellipse x²/a² + y²/b² ≤ 1 (cours)'], ['lent', 'Entre y = x² et x = y² (annale)'], ['tri', 'Triangle (0,0), (2,1), (0,1)']], value: 'disk' },
    { id: 'field', type: 'select', label: 'Champ F = (P, Q)', options: [['cours', 'F = (y², x) (cours)'], ['aire', 'F = (0, x) : donne l\'aire (cours)'], ['annale', 'F = (2xy − x², x + y²) (annale)'], ['td3', 'F = (x − y³, x³) (TD)'], ['td2', 'F = (x − y, x + y)'], ['rad', 'F = (x, y)']], value: 'cours' },
    { id: 'sens', type: 'select', label: 'Sens de parcours du bord', options: [['pos', 'Sens direct (positif)'], ['neg', 'Sens des aiguilles d\'une montre']], value: 'pos' },
    { id: 'a', label: 'Demi-axe a', min: 0.5, max: 2, step: 0.1, value: 1.8, when: (P) => P.dom === 'ellipse' },
    { id: 'b', label: 'Demi-axe b', min: 0.5, max: 1.3, step: 0.1, value: 1, when: (P) => P.dom === 'ellipse' },
  ],
  build(stage, P) {
    const D = GD[P.dom], F = CF[P.field], neg = P.sens === 'neg', bord = D.bord(P.a, P.b), map = D.map(P.a, P.b);
    const s = Math.min(6.2 / (D.x[1] - D.x[0]), 5.0 / (D.y[1] - D.y[0])), pl = plan(stage, { x: D.x, y: D.y, s, c: [1.5, 0.9] });
    stage.flow({ n: 460, spawn: () => pl.P(rnd(D.x[0], D.x[1]), rnd(D.y[0], D.y[1])), field: (p, o) => { const q = pl.inv(p), f = F.F(q[0], q[1]); o[0] = f[0]; o[1] = 0; o[2] = f[1]; }, speed: 0.7, life: 3, color: AN, size: 0.08, alive: (p) => { const q = pl.inv(p); return q[0] > D.x[0] && q[0] < D.x[1] && q[1] > D.y[0] && q[1] < D.y[1]; } });
    // Intérieur coloré par ∂Q/∂x − ∂P/∂y, et intégrale double (Gauss 2 points par case)
    const n = 40, g = 0.5 / Math.sqrt(3), nodes = [], pts = [], vals = [];
    for (let k = 0; k < n; k++) nodes.push((k + 0.5 - g) / n, (k + 0.5 + g) / n);
    let dbl = 0, aire = 0, rmax = 1e-9, jmax = 0;
    for (const u of nodes) for (const v of nodes) { const q = map(u, v), r = F.rot(q[0], q[1]); dbl += r * q[2]; aire += q[2]; rmax = Math.max(rmax, Math.abs(r)); jmax = Math.max(jmax, q[2]); }
    dbl /= 4 * n * n; aire /= 4 * n * n;
    for (let k = 0; k < 9000 && pts.length < 1700; k++) { const q = map(Math.random(), Math.random()); if (Math.random() * jmax > q[2]) continue; pts.push(pl.P(q[0], q[1])); vals.push(F.rot(q[0], q[1])); }
    stage.points(pts, { colors: vals.map((r) => (Math.abs(r) < 1e-9 ? rgb('#ffffff', 0.18) : rgb(r > 0 ? C.pos : C.neg, 0.3 + 0.6 * Math.abs(r) / rmax))), size: 0.095 });
    // Bord orienté
    let line = 0;
    const samples = [];
    for (const e of bord) {
      line += simpson((t) => { const p = e.c(t), f = F.F(p[0], p[1]), v = e.d(t); return f[0] * v[0] + f[1] * v[1]; }, 0, e.b, 600);
      const poly = seq(80, (k) => { const p = e.c(e.b * k); return pl.P(p[0], p[1]); });
      stage.line(poly, { opacity: 1 }); samples.push(...poly);
      for (const fr of bord.length > 1 ? [0.5] : [0.12, 0.45, 0.78]) { const p = e.c(e.b * fr), v = e.d(e.b * fr), sg = neg ? -1 : 1; chevron(stage, pl.P(p[0], p[1]), [sg * v[0], 0, sg * v[1]], [0, 1, 0], { color: C.sun }); }
    }
    if (neg) line = -line;
    const dot = stage.points([[0, 0, 0]], { color: C.sun, size: 0.6 }), ns = samples.length;
    const place = (t) => { const u = ((0.07 * t + 0.1) % 1) * (ns - 1), k = neg ? ns - 1 - Math.floor(u) : Math.floor(u); dot.position.set(...samples[clamp(k, 0, ns - 1)]); };
    place(0); stage.onTick(place);
    stage.label(T(R`\partial\Delta`), pl.P(...bord[0].c(bord[0].b * (bord.length > 1 ? 0.75 : 0.9))), { dx: 26, dy: 14 });
    stage.label(T(R`\Delta`), pl.P(...map(0.45, 0.3)), {});
    if (vals.some((r) => r > 1e-9)) stage.label(T(R`\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y} > 0`), [-3.5, 0, 3.0], { color: C.pos });
    if (vals.some((r) => r < -1e-9)) stage.label(T(R`\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y} < 0`), [-3.5, 0, 2.25], { color: C.neg });
    const ex = nice(line), lect = neg ? "Bord parcouru dans le sens des aiguilles d'une montre : c'est ∂Δ à l'envers, la circulation vaut l'opposé de l'intégrale double. Mets le signe moins avant d'appliquer le théorème."
      : P.field === 'aire' ? `Avec $P = 0$ et $Q = x$, l'intégrale double vaut l'aire de $\\Delta$ : $\\int_{\\partial\\Delta} x\\,dy = ${fm(aire, 3)}$` + (P.dom === 'ellipse' ? `, soit $\\pi ab = ${fm(PI * P.a * P.b, 3)}$.` : '.')
        : Math.abs(dbl) < 1e-7 ? "∂Q/∂x − ∂P/∂y est nul partout ou se compense : circulation nulle sur ce bord fermé." : "Les deux calculs donnent le même nombre. Choisis le plus simple : souvent l'intégrale double, surtout si le bord a plusieurs morceaux.";
    return { info: [
      { k: 'Théorème de Green-Riemann', v: R`$\int_{\partial\Delta} P\,dx + Q\,dy$ $= \iint_\Delta\Big(\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}\Big)dx\,dy$, $\partial\Delta$ orienté positivement` },
      { k: 'Champ', v: `$(P, Q) = ${F.t}$, donc $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y} = ${F.rt}$` },
      { k: neg ? 'Sur le bord, sens des aiguilles d\'une montre' : 'Sur le bord, sens positif', v: `$${D.bt}$ : $\\int P\\,dx+Q\\,dy = ${fm(line, 4)}$` + (ex && ex !== '0' && !/^-?\d+$/.test(ex) ? ` $= ${ex}$` : '') },
      { k: 'Sur l\'intérieur', v: `$\\iint_\\Delta (${F.rt})\\,dx\\,dy = ${fm(dbl, 4)}$` + (neg ? ` ; opposé : $${fm(-dbl, 4)}$` : '') },
      { k: neg ? 'Piège' : 'Lecture', v: lect },
    ] };
  },
};

export default [tranches, balayage, polaires, dvol, solides, masse, circulation, potentiel, green];

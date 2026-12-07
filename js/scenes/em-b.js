// Scènes Électromagnétisme, cours 3 à 5 : potentiel, conducteurs et condensateurs, champ magnétique.
import { THREE, trace, cloud, rnd } from '../engine.js';
import { tex } from '../ui.js';
import { C, deg, fx, add, mul, len, unit, coulomb, potential, PRESETS, PRESET_OPTS, relief } from './em-a.js';

const T = (s) => tex(s);

// ============================================================================
const potentiel = {
  id: 'potentiel', chapters: ['em-3'], title: 'Potentiel et équipotentielles',
  intro: "Le relief est le potentiel V dans le plan des charges : une bosse près d'une charge +, un puits près d'une charge −. Les traits brillants sont les équipotentielles. Le champ E descend la pente, perpendiculairement à elles.",
  view: { r: 16, th: 0.95, ph: -1.1 },
  controls: [
    { id: 'preset', type: 'select', label: 'Configuration', options: PRESET_OPTS, value: 'dipole' },
    { id: 'd', label: 'Écart entre les charges', unit: ' cm', min: 1.5, max: 5, step: 0.1, value: 3.4, when: (P) => !['plus', 'moins'].includes(P.preset) },
    { id: 'mx', label: 'x de M', unit: ' cm', min: -3.8, max: 3.8, step: 0.1, value: -0.4 },
    { id: 'my', label: 'y de M', unit: ' cm', min: -3.8, max: 3.8, step: 0.1, value: 1.6 },
  ],
  build(stage, P) {
    const ch = PRESETS[P.preset](P.d), V = potential(ch), zs = 1.5, clip = 3.2;
    const v0 = V(P.mx, P.my), z0 = Math.max(-clip, Math.min(clip, v0 * zs)), M = [P.mx, P.my, z0];
    relief(stage, (x, y) => V(x, y), { color: C.em, dz: 0.22, zs, zclip: [-clip, clip], f0: v0, n: 104 });
    for (const c of ch) {
      const top = [c.p[0], c.p[1], Math.sign(c.q) * clip];
      stage.points([top], { color: c.q > 0 ? C.pos : C.neg, size: 1.0 });
      stage.label(c.q > 0 ? '+' : '−', top, { cls: 'sign' });
    }
    const E = [0, 0, 0];
    coulomb(ch)(M.slice(0, 2).concat(0), E);
    const u = unit([E[0], E[1], 0]);
    stage.points([M], { color: C.white, size: 0.6 });
    stage.label('M', M, { dy: -16 });
    stage.arrow(M, mul(u, 1.7), { color: C.E, width: 0.05 });
    stage.label(T(String.raw`\vec E = -\overrightarrow{\mathrm{grad}}\,V`), add(M, mul(u, 2.1), 1), { color: C.E, dy: -14 });
    return { info: [
      { k: 'Charge ponctuelle', v: String.raw`$V = \dfrac{1}{4\pi\varepsilon_0}\,\dfrac{q}{r}$, nul à l'infini` },
      { k: 'Potentiel en M', v: `$V = ${fx(v0 * 900, 0)}$ V, avec $q = 1$ nC` },
      { k: 'Champ en M', v: `$E = ${fx(len(E) * 90, 1)}$ kV/m` },
      { k: 'Lecture', v: 'Le potentiel est une somme de nombres, pas de vecteurs. Le trait jaune est l\'équipotentielle de M ; E lui est perpendiculaire et pointe vers les potentiels décroissants.' },
    ] };
  },
};

// ============================================================================
const travail = {
  id: 'travail', chapters: ['em-3'], title: 'Circulation de E : indépendante du chemin',
  intro: "Deux chemins de A à B dans le champ d'une charge. Déforme le chemin courbe : la circulation de E ne change pas, elle ne dépend que des potentiels de départ et d'arrivée.",
  view: { r: 15, th: 0.7, ph: -1.0 },
  controls: [
    { id: 'rb', label: 'Distance de B à la charge', unit: ' cm', min: 1.5, max: 4.5, step: 0.1, value: 3.6 },
    { id: 'bulge', label: 'Détour du chemin courbe', min: -2.5, max: 3, step: 0.1, value: 2 },
  ],
  build(stage, P) {
    const ch = PRESETS.plus(), E = coulomb(ch), V = potential(ch), ra = 1.3, ang = 115 * deg;
    const A = [ra, 0, 0], B = [P.rb * Math.cos(ang), P.rb * Math.sin(ang), 0];
    stage.points(cloud.ball(0.16, 60), { color: C.pos, size: 0.22 });
    stage.points([[0, 0, 0]], { color: C.pos, size: 1.1 });
    stage.label('+', [0, 0, 0], { cls: 'sign' });
    stage.flow({ n: 360, spawn: () => cloud.ball(0.3, 1)[0], field: E, speed: 1.1, life: 5.5, color: C.E, size: 0.08, alive: (p) => len(p) < 6 });
    stage.line(cloud.ring(ra, 90), { color: C.em, opacity: 0.5, closed: true });
    stage.line(cloud.ring(P.rb, 110), { color: C.em, opacity: 0.5, closed: true });
    stage.label(T('V_A'), [ra * Math.cos(-0.7), ra * Math.sin(-0.7), 0], { color: C.em, dy: 12 });
    stage.label(T('V_B'), [P.rb * Math.cos(-0.5), P.rb * Math.sin(-0.5), 0], { color: C.em, dy: 12 });
    const mid = mul(add(A, B), 0.5), nrm = unit([-(B[1] - A[1]), B[0] - A[0], 0]), ctrl = add(add(mid, nrm, -P.bulge * 1.6), [0, 0, P.bulge * 0.7]);
    const p1 = (s) => add(mul(A, 1 - s), mul(B, s)), p2 = (s) => add(add(mul(A, (1 - s) ** 2), mul(ctrl, 2 * s * (1 - s))), mul(B, s * s));
    const pts = (f) => Array.from({ length: 81 }, (_, i) => f(i / 80));
    stage.line(pts(p1), { color: C.white, opacity: 0.9 });
    stage.line(pts(p2), { color: C.sun, opacity: 0.95 });
    const integ = (f) => { let s = 0; const N = 2000, e = [0, 0, 0]; for (let i = 0; i < N; i++) { const a = f(i / N), b = f((i + 1) / N); E(mul(add(a, b), 0.5), e); s += e[0] * (b[0] - a[0]) + e[1] * (b[1] - a[1]) + e[2] * (b[2] - a[2]); } return s; };
    const c1 = integ(p1) * 900, c2 = integ(p2) * 900, dv = (V(...A) - V(...B)) * 900;
    [['A', A], ['B', B]].forEach(([n, p]) => { stage.points([p], { color: C.white, size: 0.6 }); stage.label(n, p, { dy: -16 }); });
    const dot = stage.points([[0, 0, 0]], { color: C.sun, size: 0.6 }), aE = stage.arrow(A, [0, 0, 0], { color: C.E, width: 0.04 }), aL = stage.arrow(A, [0, 0, 0], { color: C.sun, width: 0.04 });
    const place = (t) => {
      const s = (0.14 * t + 0.35) % 1, p = p2(s), q = p2(Math.min(1, s + 0.01)), e = [0, 0, 0];
      E(p, e);
      dot.position.set(...p);
      aE.set(p, mul(unit(e), Math.min(1.6, 0.5 + len(e) * 2.5)));
      aL.set(p, mul(unit(add(q, p, -1)), 1));
    };
    place(0);
    stage.onTick(place);
    return { info: [
      { k: 'Chemin droit', v: `$\\displaystyle\\int_A^B \\vec E\\cdot d\\vec l = ${fx(c1, 0)}$ V` },
      { k: 'Chemin courbe', v: `$\\displaystyle\\int_A^B \\vec E\\cdot d\\vec l = ${fx(c2, 0)}$ V` },
      { k: 'Différence de potentiel', v: `$V_A - V_B = ${fx(dv, 0)}$ V` },
      { k: 'Travail de la force', v: String.raw`$W_{A\to B} = q\,(V_A - V_B)$, et sur un contour fermé $\oint \vec E\cdot d\vec l = 0$.` },
    ] };
  },
};

// ============================================================================
const condensateur = {
  id: 'condensateur', chapters: ['em-4'], title: 'Condensateur plan',
  intro: "Deux armatures en influence totale : charges +Q et −Q face à face, champ uniforme entre elles. Change la géométrie et la tension, et regarde ce qui bouge vraiment.",
  view: { r: 15, th: 1.25, ph: -0.75 },
  controls: [
    { id: 'U', label: 'Tension U', unit: ' V', min: 5, max: 100, step: 5, value: 40 },
    { id: 'e', label: 'Écart e entre les armatures', unit: ' mm', min: 1, max: 10, step: 0.5, value: 4 },
    { id: 'S', label: 'Surface S des armatures', unit: ' cm²', min: 20, max: 200, step: 10, value: 100 },
  ],
  build(stage, P) {
    const a = 2.2 + 3.4 * Math.sqrt(P.S / 200), g = 0.7 + 0.36 * P.e, Ef = P.U / P.e; // kV/m
    const Cp = 0.8854 * P.S / P.e, Q = Cp * P.U / 1000, W = 0.5 * Cp * P.U * P.U / 1000;
    const nGrid = 30;
    stage.points(cloud.rect(a, a, nGrid, nGrid, (u, v) => [u, v, g / 2]), { color: C.pos, size: 0.06, opacity: 0.5 });
    stage.points(cloud.rect(a, a, nGrid, nGrid, (u, v) => [u, v, -g / 2]), { color: C.neg, size: 0.06, opacity: 0.5 });
    const nq = Math.round(Math.min(420, 6 + 3.2 * Ef * (a * a) / 12));
    const rndPlate = (z) => Array.from({ length: nq }, () => [rnd(-a / 2, a / 2), rnd(-a / 2, a / 2), z]);
    stage.points(rndPlate(g / 2 + 0.03), { color: C.pos, size: 0.2 });
    stage.points(rndPlate(-g / 2 - 0.03), { color: C.neg, size: 0.2 });
    stage.label('+Q', [a / 2 + 0.5, 0, g / 2], { color: C.pos });
    stage.label('−Q', [a / 2 + 0.5, 0, -g / 2], { color: C.neg });
    stage.flow({ n: Math.round(Math.min(900, 60 + 26 * Ef)), spawn: () => [rnd(-a / 2, a / 2), rnd(-a / 2, a / 2), g / 2], field: (p, o) => { o[0] = 0; o[1] = 0; o[2] = -1; }, speed: 0.5 + g * 0.12, life: 8, color: C.E, size: 0.08, alive: (p) => p[2] > -g / 2 });
    [0.75, 0.5, 0.25].forEach((k) => {
      const z = -g / 2 + k * g, h = a / 2;
      stage.line([[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]], { color: C.em, opacity: 0.4, closed: true });
      stage.label(`${fx(k * P.U, 0)} V`, [-h - 0.6, -h, z], { color: C.em, cls: 'small' });
    });
    stage.arrow([-a / 2 - 0.9, a / 2, g / 2], [0, 0, -g], { color: C.E, width: 0.04 });
    stage.label(T(String.raw`\vec E`), [-a / 2 - 1.3, a / 2, 0], { color: C.E });
    return { info: [
      { k: 'Champ', v: `$E = \\dfrac{U}{e} = ${fx(Ef, 1)}$ kV/m, uniforme, de + vers −` },
      { k: 'Capacité', v: `$C = \\dfrac{\\varepsilon_0 S}{e} = ${fx(Cp, 1)}$ pF` },
      { k: 'Charge', v: `$Q = C\\,U = ${fx(Q, 2)}$ nC` },
      { k: 'Énergie stockée', v: `$W = \\tfrac12 C U^2 = ${fx(W, 1)}$ nJ` },
      { k: 'Lecture', v: 'La capacité ne dépend que de la géométrie : elle ne bouge pas quand tu changes U. Rapprocher les armatures ou les agrandir l\'augmente. Les cadres bleus sont des équipotentielles, régulièrement espacées car E est uniforme.' },
    ] };
  },
};

// ============================================================================
const conducteur = {
  id: 'conducteur', chapters: ['em-4'], title: 'Conducteur à l\'équilibre',
  intro: "Dans un conducteur à l'équilibre, les charges se placent en surface, le champ est nul à l'intérieur et tout le conducteur est au même potentiel. Juste dehors, le champ est normal à la surface.",
  view: { r: 20, th: 1.15, ph: -1.2 },
  controls: [
    { id: 'mode', type: 'select', label: 'Situation', options: [['sphere', 'Sphère conductrice seule'], ['pointe', 'Effet de pointe : deux sphères reliées']], value: 'sphere' },
    { id: 'R', label: (P) => (P.mode === 'sphere' ? 'Rayon R' : 'Rayon de la petite sphère'), unit: ' cm', min: 0.5, max: 2.5, step: 0.1, value: 1.6 },
    { id: 'Q', label: 'Charge Q', unit: ' nC', min: 0.5, max: 5, step: 0.5, value: 2, when: (P) => P.mode === 'sphere' },
  ],
  build(stage, P) {
    if (P.mode === 'sphere') {
      const R = P.R, n = Math.round(60 + 110 * P.Q);
      stage.mesh(new THREE.SphereGeometry(R, 40, 24), { color: C.em, opacity: 0.06 });
      stage.points(cloud.sphere(R, 700), { color: C.em, size: 0.05, opacity: 0.5 });
      stage.points(cloud.sphere(R * 1.01, n), { color: C.pos, size: 0.2 });
      for (const d of cloud.sphere(1, 18)) stage.arrow(mul(d, R * 1.03), mul(d, 0.25 + Math.min(1.5, 0.35 * P.Q / (R * R) * 1.6)), { color: C.E, width: 0.03 });
      stage.flow({ n: 420, spawn: () => mul(unit([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]), R * 1.03), field: (p, o) => { o[0] = p[0]; o[1] = p[1]; o[2] = p[2]; }, speed: 1.1, life: 4.5, color: C.E, size: 0.08, alive: (p) => len(p) < 6.5 });
      stage.label('E = 0, V constant', [0, 0, 0], { color: C.em });
      const Vs = 900 * P.Q / R, Es = 90 * P.Q / (R * R);
      return { info: [
        { k: 'Densité de surface', v: String.raw`$\sigma = \dfrac{Q}{4\pi R^2}$` },
        { k: 'Théorème de Coulomb', v: `$\\vec E = \\dfrac{\\sigma}{\\varepsilon_0}\\,\\vec n$ juste à la surface, soit $${fx(Es, 0)}$ kV/m` },
        { k: 'Potentiel du conducteur', v: `$V = \\dfrac{Q}{4\\pi\\varepsilon_0 R} = ${fx(Vs, 0)}$ V` },
        { k: 'Capacité', v: `$C = \\dfrac{Q}{V} = 4\\pi\\varepsilon_0 R = ${fx(1.113 * R, 2)}$ pF` },
      ], plots: [
        { title: 'E en fonction de r', f: (x) => (x < R ? 0 : P.Q / (x * x)), x0: 0.02, x1: 6, mark: null, xl: 'r', breaks: [{ x: R, label: 'R' }] },
        { title: 'V en fonction de r', f: (x) => (x < R ? P.Q / R : P.Q / x), x0: 0.02, x1: 6, mark: null, xl: 'r', breaks: [{ x: R, label: 'R' }] },
      ] };
    }
    // Effet de pointe : même potentiel, donc Q/R égal, donc σ ∝ 1/R
    const R1 = 2.6, R2 = P.R, c1 = [-2.2, 0, 0], c2 = [R1 - 2.2 + R2 + 1.6, 0, 0], sig1 = 1 / R1, sig2 = 1 / R2;
    [[R1, c1, sig1], [R2, c2, sig2]].forEach(([R, c, sig]) => {
      stage.mesh(new THREE.SphereGeometry(R, 36, 20), { color: C.em, opacity: 0.06 }).position.set(...c);
      stage.points(cloud.sphere(R, Math.round(260 * R)), { color: C.em, size: 0.05, opacity: 0.5 }).position.set(...c);
      stage.points(cloud.sphere(R * 1.01, Math.round(4 * Math.PI * R * R * sig * 9), c), { color: C.pos, size: 0.2 });
      for (const d of cloud.sphere(1, 12)) stage.arrow(add(c, d, R * 1.03), mul(d, 0.2 + 0.75 * sig), { color: C.E, width: 0.03 });
    });
    stage.line([add(c1, [R1, 0, 0]), add(c2, [-R2, 0, 0])], { color: C.sun, opacity: 0.9 });
    stage.label('fil : même potentiel', [(c1[0] + R1 + c2[0] - R2) / 2, 0, 0], { color: C.sun, dy: -14, cls: 'small' });
    stage.label(T('R_1'), add(c1, [0, 0, R1 + 0.5]), { color: C.em });
    stage.label(T('R_2'), add(c2, [0, 0, R2 + 0.5]), { color: C.em });
    return { info: [
      { k: 'Même potentiel', v: String.raw`$\dfrac{Q_1}{4\pi\varepsilon_0 R_1} = \dfrac{Q_2}{4\pi\varepsilon_0 R_2}$` },
      { k: 'Densités', v: String.raw`$\dfrac{\sigma_2}{\sigma_1} = \dfrac{R_1}{R_2}$` + ` $= ${fx(R1 / R2, 1)}$` },
      { k: 'Champ en surface', v: String.raw`$E = \dfrac{\sigma}{\varepsilon_0}$ : ` + `${fx(R1 / R2, 1)} fois plus fort sur la petite sphère` },
      { k: 'Lecture', v: 'Plus le rayon de courbure est petit, plus les charges se serrent et plus le champ est intense. C\'est ce qui se passe au bout d\'une pointe, et le principe du paratonnerre.' },
    ] };
  },
};

// ============================================================================
const lorentz = {
  id: 'lorentz', chapters: ['em-5'], title: 'Particule chargée dans un champ B',
  intro: "La force magnétique est perpendiculaire à la vitesse : elle courbe la trajectoire sans changer la norme de v. Vitesse perpendiculaire à B : un cercle. Avec une composante le long de B : une hélice.",
  view: { r: 17, th: 1.15, ph: -0.9 },
  controls: [
    { id: 'sign', type: 'select', label: 'Charge', options: [['1', 'Positive'], ['-1', 'Négative']], value: '1' },
    { id: 'alpha', label: 'Angle entre v et B', unit: '°', min: 10, max: 90, step: 5, value: 70 },
    { id: 'v', label: 'Vitesse v', min: 1, max: 5, step: 0.25, value: 3 },
    { id: 'B', label: 'Champ B', min: 0.5, max: 3, step: 0.25, value: 1.5 },
  ],
  build(stage, P) {
    const q = +P.sign, a = P.alpha * deg, vp = P.v * Math.sin(a), vz = P.v * Math.cos(a), w = q * P.B, R = vp / w, Tper = 2 * Math.PI / P.B;
    stage.flow({ n: 260, spawn: () => [rnd(-4.5, 4.5), rnd(-4.5, 4.5), -4.5], field: (p, o) => { o[0] = 0; o[1] = 0; o[2] = 1; }, speed: 0.6, life: 15, color: C.B, size: 0.06, alive: (p) => p[2] < 4.5 });
    stage.arrow([-4.4, -4.4, -1.2], [0, 0, 2.4], { color: C.B });
    stage.label(T(String.raw`\vec B`), [-4.4, -4.4, 1.6], { color: C.B });
    const zspan = vz > 0.05 ? 8 : 0, tmax = zspan ? Math.min(zspan / vz, 9 * Tper) : Tper, z0 = zspan ? -Math.min(4, vz * tmax / 2) : 0;
    const pos = (t) => [R * Math.sin(w * t), R * Math.cos(w * t), z0 + vz * t], vel = (t) => [vp * Math.cos(w * t), -vp * Math.sin(w * t), vz];
    stage.line(Array.from({ length: 500 }, (_, i) => pos(tmax * i / 499)), { color: C.white, opacity: 0.55 });
    stage.line([[0, 0, -4.5], [0, 0, 4.5]], { color: C.white, opacity: 0.15 });
    const colr = q > 0 ? C.pos : C.neg, dot = stage.points([[0, 0, 0]], { color: colr, size: 0.8 });
    const aV = stage.arrow([0, 0, 0], [0, 0, 0], { color: C.white, width: 0.04 }), aF = stage.arrow([0, 0, 0], [0, 0, 0], { color: C.sun, width: 0.04 });
    const lV = stage.label(T(String.raw`\vec v`), [0, 0, 0]), lF = stage.label(T(String.raw`\vec F`), [0, 0, 0], { color: C.sun });
    const place = (t) => {
      const tt = (t * 0.55) % tmax, p = pos(tt), v = vel(tt), F = [q * v[1] * P.B, -q * v[0] * P.B, 0];
      const sv = 0.42, sf = Math.min(0.45, 1.6 / (len(F) || 1));
      dot.position.set(...p);
      aV.set(p, mul(v, sv)); aF.set(p, mul(F, sf));
      lV.set(add(p, mul(v, sv * 1.2))); lF.set(add(p, mul(F, sf * 1.25)));
    };
    place(0);
    stage.onTick(place);
    return { info: [
      { k: 'Force de Lorentz', v: String.raw`$\vec F = q\,\vec v\wedge\vec B$, perpendiculaire à $\vec v$ : elle ne travaille pas.` },
      { k: 'Rayon', v: `$R = \\dfrac{m\\,v\\sin\\alpha}{|q|\\,B} = ${fx(Math.abs(R))}$` },
      { k: 'Période', v: `$T = \\dfrac{2\\pi m}{|q|\\,B} = ${fx(Tper)}$, indépendante de la vitesse` },
      { k: 'Pas de l\'hélice', v: `$h = v\\cos\\alpha \\times T = ${fx(vz * Tper)}$` },
      { k: 'Unités', v: 'arbitraires, avec $m = |q| = 1$. Change le signe de la charge : le sens de rotation s\'inverse.' },
    ] };
  },
};

// ============================================================================
/** Champ de Biot et Savart d'une liste de segments [a, b] (µ0/4π = 1). */
const biot = (segs, I) => (p, out) => {
  out[0] = out[1] = out[2] = 0;
  for (const [a, b] of segs) {
    const lx = b[0] - a[0], ly = b[1] - a[1], lz = b[2] - a[2];
    const rx = p[0] - (a[0] + b[0]) / 2, ry = p[1] - (a[1] + b[1]) / 2, rz = p[2] - (a[2] + b[2]) / 2;
    const r2 = rx * rx + ry * ry + rz * rz + 0.012, k = I / (r2 * Math.sqrt(r2));
    out[0] += k * (ly * rz - lz * ry); out[1] += k * (lz * rx - lx * rz); out[2] += k * (lx * ry - ly * rx);
  }
};
const loopSegs = (R, z, n) => Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n; return [[R * Math.cos(a), R * Math.sin(a), z], [R * Math.cos(b), R * Math.sin(b), z]]; });

const biotsavart = {
  id: 'biotsavart', chapters: ['em-5'], title: 'Champ magnétique créé par un courant',
  intro: "Les lignes de champ B tournent autour du courant et se referment sur elles-mêmes. Main droite : le pouce suit le courant, les doigts donnent le sens de B. Inverse le courant pour voir le champ se retourner.",
  view: { r: 17, th: 1.1, ph: -0.85 },
  controls: [
    { id: 'src', type: 'select', label: 'Circuit', options: [['fil', 'Fil rectiligne infini'], ['spire', 'Spire circulaire'], ['sol', 'Solénoïde']], value: 'fil' },
    { id: 'I', label: 'Courant I', unit: ' A', min: -3, max: 3, step: 0.5, value: 2 },
    { id: 'r', label: 'Distance r de M au fil', unit: ' cm', min: 0.6, max: 4.5, step: 0.1, value: 2, when: (P) => P.src === 'fil' },
    { id: 'z', label: 'Position z de M sur l\'axe', unit: ' cm', min: -4, max: 4, step: 0.1, value: 1.5, when: (P) => P.src === 'spire' },
  ],
  build(stage, P) {
    const I = P.I, s = Math.sign(I) || 1, live = Math.abs(I) > 0.01, a = 2;
    let Bf, M, info;
    if (P.src === 'fil') {
      Bf = (p, o) => { const r2 = p[0] * p[0] + p[1] * p[1] + 0.01; o[0] = -I * p[1] / r2; o[1] = I * p[0] / r2; o[2] = 0; };
      const wire = stage.points(cloud.segment([0, 0, -5.4], [0, 0, 5.4], 55), { color: C.sun, size: 0.2 });
      stage.line([[0, 0, -5.5], [0, 0, 5.5]], { color: C.sun, opacity: 0.6 });
      stage.onTick((t) => { wire.position.z = ((t * 0.9 * s) % 0.2); });
      if (live) { stage.arrow([0.35, 0, s * -0.8 + 3.2], [0, 0, s * 1.6], { color: C.sun, width: 0.04 }); stage.label('I', [0.7, 0, 3.2], { color: C.sun }); }
      for (const rr of [1, 2, 3, 4]) stage.line(cloud.ring(rr, 100), { color: C.B, opacity: 0.22, closed: true });
      if (live) stage.flow({ n: 620, spawn: () => { const u = Math.random() * 6.283, rr = rnd(0.5, 4.6); return [rr * Math.cos(u), rr * Math.sin(u), rnd(-3.2, 3.2)]; }, field: Bf, speed: 1.2, life: 3.5, color: C.B, size: 0.09 });
      M = [P.r, 0, 0];
      stage.line(cloud.ring(P.r, 110), { color: C.B, opacity: 0.8, closed: true });
      info = [
        { k: 'Champ du fil infini', v: String.raw`$\vec B = \dfrac{\mu_0 I}{2\pi r}\,\vec e_\theta$` },
        { k: 'En M', v: `$B = ${fx(20 * Math.abs(I) / P.r, 1)}$ µT` },
        { k: 'Par Ampère', v: String.raw`contour = cercle de rayon $r$ : $B \times 2\pi r = \mu_0 I$` },
        { k: 'Lecture', v: 'B est tangent aux cercles centrés sur le fil et décroît en $1/r$. Le plan qui contient le fil et M est un plan de symétrie du courant : B lui est perpendiculaire.' },
      ];
    } else {
      const loops = P.src === 'spire' ? [0] : Array.from({ length: 11 }, (_, i) => -3 + 0.6 * i), Rl = P.src === 'spire' ? a : 1.3;
      const segs = loops.flatMap((z) => loopSegs(Rl, z, P.src === 'spire' ? 48 : 22));
      Bf = biot(segs, I || 1e-9);
      const wires = loops.map((z) => { stage.line(cloud.ring(Rl, 80, z), { color: C.sun, opacity: 0.6, closed: true }); return stage.points(cloud.ring(Rl, 26, z), { color: C.sun, size: 0.18 }); });
      stage.onTick((t) => wires.forEach((w) => { w.rotation.z = t * 0.9 * s; }));
      if (live) {
        stage.arrow([Rl, -0.7 * s, loops.at(-1)], [0, 1.4 * s, 0], { color: C.sun, width: 0.04 });
        stage.label('I', [Rl + 0.45, 0, loops.at(-1)], { color: C.sun });
        const seeds = P.src === 'spire' ? [0.01, 0.5, 1.0, 1.45, -0.5, -1.0, -1.45] : [0.01, 0.45, 0.9, -0.45, -0.9];
        for (const x of seeds) for (const dir of [1, -1]) stage.line(trace(Bf, [x, 0, 0], { h: 0.09, max: 330, dir, stop: (p) => len(p) > 7.5 }), { color: C.B, opacity: 0.3 });
        stage.flow({ n: 460, spawn: () => { const u = Math.random() * 6.283, rr = Rl * 0.92 * Math.sqrt(Math.random()); return [rr * Math.cos(u), rr * Math.sin(u), rnd(-0.1, 0.1)]; }, field: Bf, speed: 1.3, life: 8, color: C.B, size: 0.09, alive: (p) => len(p) < 7.5 });
      }
      stage.line([[0, 0, -5], [0, 0, 5]], { color: C.white, opacity: 0.15 });
      stage.label('z', [0, 0, 5.3], { cls: 'axis' });
      if (P.src === 'spire') {
        M = [0, 0, P.z];
        const Bz = 62.83 * Math.abs(I) * a * a / (a * a + P.z * P.z) ** 1.5;
        info = [
          { k: 'Sur l\'axe', v: String.raw`$\vec B = \dfrac{\mu_0 I}{2}\,\dfrac{R^2}{(R^2+z^2)^{3/2}}\,\vec e_z$` },
          { k: 'En M', v: `$B = ${fx(Bz, 1)}$ µT, avec $R = 2$ cm` },
          { k: 'Au centre', v: String.raw`$B = \dfrac{\mu_0 I}{2R}$, le maximum sur l'axe` },
          { k: 'Lecture', v: 'Tout plan contenant l\'axe est un plan d\'antisymétrie du courant : B lui appartient, donc B est porté par l\'axe.' },
        ];
      } else {
        M = [0, 0, 0];
        info = [
          { k: 'À l\'intérieur', v: String.raw`$\vec B = \mu_0\,n\,I\,\vec e_z$, uniforme, avec $n$ le nombre de spires par mètre` },
          { k: 'À l\'extérieur', v: 'champ très faible : les lignes se referment loin, en s\'écartant.' },
          { k: 'Par Ampère', v: String.raw`contour rectangulaire à cheval sur la paroi : $B\,\ell = \mu_0\,n\,\ell\,I$` },
          { k: 'Lecture', v: 'Chaque spire ajoute son champ sur l\'axe. Plus le solénoïde est long devant son rayon, plus le champ intérieur est uniforme.' },
        ];
      }
    }
    if (live) {
      const b = [0, 0, 0];
      Bf(M, b);
      const u = unit(b);
      stage.points([M], { color: C.white, size: 0.6 });
      stage.label('M', M, { dy: 18 });
      stage.arrow(M, mul(u, 1.5), { color: C.B, width: 0.05 });
      stage.label(T(String.raw`\vec B`), add(M, u, 1.85), { color: C.B });
    } else info.unshift({ k: 'Courant nul', v: 'pas de courant, pas de champ magnétique.' });
    return { info };
  },
};

export default [potentiel, travail, condensateur, conducteur, lorentz, biotsavart];

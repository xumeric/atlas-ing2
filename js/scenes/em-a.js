// Scènes Électromagnétisme, cours 0 à 2 : outils, champ de Coulomb, symétries et Gauss.
import { THREE, trace, cloud, rnd } from '../engine.js';
import { tex } from '../ui.js';

export const C = { pos: '#ff8fb0', neg: '#7fc4ff', E: '#ffe7a3', B: '#8ff0c4', gauss: '#c9a8ff', sun: '#ffd84a', white: '#ffffff', dim: '#6f6f7c', em: '#8fd0ff' };
export const deg = Math.PI / 180;
export const fx = (x, d = 2) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(d).replace('.', ',');
export const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const len = (a) => Math.hypot(a[0], a[1], a[2]);
export const unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const T = (s) => tex(s);

/** Champ de charges ponctuelles (k = 1). */
export const coulomb = (charges) => (p, out) => {
  out[0] = out[1] = out[2] = 0;
  for (const c of charges) {
    const dx = p[0] - c.p[0], dy = p[1] - c.p[1], dz = p[2] - c.p[2];
    const r2 = dx * dx + dy * dy + dz * dz + 1e-4, k = c.q / (r2 * Math.sqrt(r2));
    out[0] += k * dx; out[1] += k * dy; out[2] += k * dz;
  }
};
export const potential = (charges) => (x, y, z = 0) => {
  let v = 0;
  for (const c of charges) v += c.q / Math.sqrt((x - c.p[0]) ** 2 + (y - c.p[1]) ** 2 + (z - c.p[2]) ** 2 + 1e-4);
  return v;
};
export const PRESETS = {
  plus: (d) => [{ q: 1, p: [0, 0, 0] }],
  moins: (d) => [{ q: -1, p: [0, 0, 0] }],
  dipole: (d) => [{ q: 1, p: [-d / 2, 0, 0] }, { q: -1, p: [d / 2, 0, 0] }],
  deuxplus: (d) => [{ q: 1, p: [-d / 2, 0, 0] }, { q: 1, p: [d / 2, 0, 0] }],
  inegal: (d) => [{ q: 2, p: [-d / 2, 0, 0] }, { q: -1, p: [d / 2, 0, 0] }],
};
export const PRESET_OPTS = [['plus', 'Une charge +q'], ['moins', 'Une charge −q'], ['dipole', 'Dipôle +q, −q'], ['deuxplus', 'Deux charges +q'], ['inegal', '+2q et −q']];

export function drawCharges(stage, charges) {
  for (const c of charges) {
    const colr = c.q > 0 ? C.pos : C.neg;
    stage.points(cloud.ball(0.16, 60, c.p), { color: colr, size: 0.22 });
    stage.points([c.p], { color: colr, size: 1.1, opacity: 0.9 });
    stage.label(c.q > 0 ? '+' : '−', c.p, { cls: 'sign' });
  }
}

/** Relief z = f(x,y) en particules, lignes de niveau lumineuses. */
export function relief(stage, f, { color, dz = 0.5, zs = 1, zclip = [-3, 3], f0 = null, n = 96, half = 4.2 }) {
  const base = new THREE.Color(color), hi = new THREE.Color(C.sun), pos = [], cols = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = -half + 2 * half * i / (n - 1), y = -half + 2 * half * j / (n - 1), v = f(x, y);
    const z = Math.max(zclip[0], Math.min(zclip[1], v * zs));
    if (z === zclip[0] || z === zclip[1]) continue;
    const fr = v / dz - Math.round(v / dz), band = Math.exp(-((fr / 0.09) ** 2));
    const k = 0.16 + 0.84 * band;
    const sel = f0 != null && Math.abs(v - f0) < dz * 0.06;
    const c = sel ? hi : base;
    pos.push(x, y, z);
    cols.push(c.r * (sel ? 1 : k), c.g * (sel ? 1 : k), c.b * (sel ? 1 : k));
  }
  return stage.points(pos, { colors: cols, size: 0.11 });
}

const arc = (fn, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => fn(a0 + (a1 - a0) * i / n));

/** Quadrilatère translucide de centre c, demi-axes u et v. */
export function quad(stage, c, u, v, color, opacity = 0.09) {
  const P = [add(add(c, u, -1), v, -1), add(add(c, u), v, -1), add(add(c, u), v), add(add(c, u, -1), v)];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P.flat()), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  stage.mesh(g, { color, opacity });
  stage.line(P, { color, opacity: 0.55, closed: true });
}

// ============================================================================
const coords = {
  id: 'coords', chapters: ['em-0'], title: 'Systèmes de coordonnées',
  intro: 'Le même point M repéré de trois façons. Bouge une coordonnée : la surface dessinée est celle où elle reste constante, et la base locale tourne avec M.',
  view: { r: 15, th: 1.05, ph: 0.6 },
  controls: [
    { id: 'sys', type: 'select', label: 'Système', options: [['cart', 'Cartésiennes'], ['cyl', 'Cylindriques'], ['sph', 'Sphériques']], value: 'sph' },
    { id: 'x', label: 'x', min: -3, max: 3, step: 0.1, value: 2, when: (P) => P.sys === 'cart' },
    { id: 'y', label: 'y', min: -3, max: 3, step: 0.1, value: 1.5, when: (P) => P.sys === 'cart' },
    { id: 'z', label: 'z', min: -3, max: 3, step: 0.1, value: 2, when: (P) => P.sys !== 'sph' },
    { id: 'r', label: 'r', min: 0.5, max: 4, step: 0.1, value: 3, when: (P) => P.sys !== 'cart' },
    { id: 'pol', label: 'θ (depuis Oz)', unit: '°', min: 5, max: 175, step: 1, value: 55, when: (P) => P.sys === 'sph' },
    { id: 'az', label: (P) => (P.sys === 'cyl' ? 'θ (depuis Ox)' : 'φ (depuis Ox)'), unit: '°', min: 0, max: 360, step: 1, value: 40, when: (P) => P.sys !== 'cart' },
  ],
  build(stage, P) {
    stage.axes(4.6);
    const a = P.az * deg, t = P.pol * deg;
    let M, basis, info;
    if (P.sys === 'cart') {
      M = [P.x, P.y, P.z];
      basis = [[[1, 0, 0], String.raw`\vec e_x`], [[0, 1, 0], String.raw`\vec e_y`], [[0, 0, 1], String.raw`\vec e_z`]];
      const [x, y, z] = M;
      [[[x, 0, 0], [x, y, 0]], [[0, y, 0], [x, y, 0]], [[x, y, 0], [x, y, z]], [[0, 0, z], [x, y, z]]].forEach((s) => stage.line(s, { color: C.em, opacity: 0.45 }));
      stage.points(cloud.rect(8, 8, 34, 34, (u, v) => [u, v, z]), { color: C.em, size: 0.07, opacity: 0.5 });
      info = [
        { k: 'Déplacement', v: String.raw`$d\vec l = dx\,\vec e_x + dy\,\vec e_y + dz\,\vec e_z$` },
        { k: 'Volume', v: String.raw`$d\tau = dx\,dy\,dz$` },
        { k: 'Surface dessinée', v: 'le plan $z$ = constante' },
      ];
    } else if (P.sys === 'cyl') {
      M = [P.r * Math.cos(a), P.r * Math.sin(a), P.z];
      basis = [[[Math.cos(a), Math.sin(a), 0], String.raw`\vec e_r`], [[-Math.sin(a), Math.cos(a), 0], String.raw`\vec e_\theta`], [[0, 0, 1], String.raw`\vec e_z`]];
      stage.points(cloud.tube(P.r, -3, 3, 1300), { color: C.em, size: 0.07, opacity: 0.55 });
      stage.line(cloud.ring(P.r, 90, P.z), { color: C.em, opacity: 0.6, closed: true });
      stage.line(arc((u) => [1.1 * Math.cos(u), 1.1 * Math.sin(u), 0], 0, a), { color: C.sun, opacity: 0.9 });
      stage.label(T(String.raw`\theta`), [1.4 * Math.cos(a / 2), 1.4 * Math.sin(a / 2), 0], { color: C.sun });
      info = [
        { k: 'En cartésien', v: `$x = r\\cos\\theta = ${fx(M[0])}$, $y = r\\sin\\theta = ${fx(M[1])}$` },
        { k: 'Déplacement', v: String.raw`$d\vec l = dr\,\vec e_r + r\,d\theta\,\vec e_\theta + dz\,\vec e_z$` },
        { k: 'Volume', v: String.raw`$d\tau = r\,dr\,d\theta\,dz$` },
        { k: 'Surface dessinée', v: String.raw`le cylindre $r$ = constante, d'élément $dS = r\,d\theta\,dz$` },
      ];
    } else {
      const st = Math.sin(t), ct = Math.cos(t);
      M = [P.r * st * Math.cos(a), P.r * st * Math.sin(a), P.r * ct];
      basis = [[[st * Math.cos(a), st * Math.sin(a), ct], String.raw`\vec e_r`], [[ct * Math.cos(a), ct * Math.sin(a), -st], String.raw`\vec e_\theta`], [[-Math.sin(a), Math.cos(a), 0], String.raw`\vec e_\varphi`]];
      stage.points(cloud.sphere(P.r, 1500), { color: C.em, size: 0.07, opacity: 0.55 });
      stage.line(arc((u) => [P.r * Math.sin(u) * Math.cos(a), P.r * Math.sin(u) * Math.sin(a), P.r * Math.cos(u)], 0, Math.PI), { color: C.em, opacity: 0.6 });
      stage.line(cloud.ring(P.r * st, 90, P.r * ct), { color: C.em, opacity: 0.6, closed: true });
      stage.line(arc((u) => [1.2 * Math.sin(u) * Math.cos(a), 1.2 * Math.sin(u) * Math.sin(a), 1.2 * Math.cos(u)], 0, t), { color: C.sun, opacity: 0.9 });
      stage.label(T(String.raw`\theta`), [1.5 * Math.sin(t / 2) * Math.cos(a), 1.5 * Math.sin(t / 2) * Math.sin(a), 1.5 * Math.cos(t / 2)], { color: C.sun });
      stage.line(arc((u) => [1.1 * Math.cos(u), 1.1 * Math.sin(u), 0], 0, a), { color: C.gauss, opacity: 0.9 });
      stage.label(T(String.raw`\varphi`), [1.4 * Math.cos(a / 2), 1.4 * Math.sin(a / 2), 0], { color: C.gauss });
      info = [
        { k: 'En cartésien', v: `$x = ${fx(M[0])}$, $y = ${fx(M[1])}$, $z = r\\cos\\theta = ${fx(M[2])}$` },
        { k: 'Déplacement', v: String.raw`$d\vec l = dr\,\vec e_r + r\,d\theta\,\vec e_\theta + r\sin\theta\,d\varphi\,\vec e_\varphi$` },
        { k: 'Volume', v: String.raw`$d\tau = r^2\sin\theta\,dr\,d\theta\,d\varphi$` },
        { k: 'Surface dessinée', v: String.raw`la sphère $r$ = constante, d'élément $dS = r^2\sin\theta\,d\theta\,d\varphi$` },
      ];
    }
    const H = [M[0], M[1], 0];
    stage.line([[0, 0, 0], M], { color: C.white, opacity: 0.9 });
    stage.line([[0, 0, 0], H, M], { color: C.white, opacity: 0.3 });
    stage.points([M], { color: C.white, size: 0.7 });
    stage.label('M', M, { dy: -16 });
    const colsB = [C.pos, C.B, C.gauss];
    basis.forEach(([v, name], i) => {
      stage.arrow(M, mul(v, 1.15), { color: colsB[i], width: 0.04 });
      stage.label(T(name), add(M, v, 1.4), { color: colsB[i] });
    });
    return { info };
  },
};

// ============================================================================
const flux = {
  id: 'flux', chapters: ['em-0', 'em-2'], title: 'Flux à travers une surface',
  intro: "Le flux compte ce qui traverse la surface. Incline le disque : seul ce qui passe dans le sens de la normale compte, d'où le cosinus.",
  view: { r: 16, th: 1.2, ph: 1.0 },
  controls: [
    { id: 'surf', type: 'select', label: 'Surface', options: [['disk', 'Disque (ouverte)'], ['closed', 'Sphère (fermée)']], value: 'disk' },
    { id: 'alpha', label: 'Angle entre E et la normale', unit: '°', min: 0, max: 180, step: 5, value: 35, when: (P) => P.surf === 'disk' },
    { id: 'E', label: 'Norme du champ E', min: 1, max: 5, step: 0.5, value: 3 },
    { id: 'R', label: 'Rayon R', min: 1, max: 3, step: 0.1, value: 2 },
  ],
  build(stage, P) {
    stage.flow({ n: 160 * P.E, spawn: () => [rnd(-4, 4), rnd(-4, 4), -4.5], field: (p, o) => { o[0] = 0; o[1] = 0; o[2] = 1; }, speed: 1.5, life: 6, color: C.E, size: 0.1, alive: (p) => p[2] < 4.5 });
    stage.arrow([-4.2, -4.2, -1], [0, 0, 2.2], { color: C.E });
    stage.label(T(String.raw`\vec E`), [-4.2, -4.2, 1.6], { color: C.E });
    if (P.surf === 'disk') {
      const a = P.alpha * deg, n = [Math.sin(a), 0, Math.cos(a)], rot = (p) => [p[0] * Math.cos(a), p[1], -p[0] * Math.sin(a)];
      stage.points(cloud.disk(P.R, 700).map(rot), { color: C.gauss, size: 0.09, opacity: 0.9 });
      stage.line(cloud.ring(P.R, 80).map(rot), { color: C.gauss, opacity: 0.9, closed: true });
      const m = stage.mesh(new THREE.CircleGeometry(P.R, 48), { color: C.gauss, opacity: 0.1 });
      m.rotation.y = a;
      stage.arrow([0, 0, 0], mul(n, 1.9), { color: C.gauss, width: 0.045 });
      stage.label(T(String.raw`\vec n`), mul(n, 2.25), { color: C.gauss });
      stage.line(arc((u) => [0.9 * Math.sin(u), 0, 0.9 * Math.cos(u)], 0, a), { color: C.sun, opacity: 0.9 });
      stage.label(T(String.raw`\alpha`), [1.25 * Math.sin(a / 2), 0, 1.25 * Math.cos(a / 2)], { color: C.sun });
      const S = Math.PI * P.R ** 2, phi = P.E * S * Math.cos(a);
      return { info: [
        { k: 'Surface', v: `$S = \\pi R^2 = ${fx(S)}$` },
        { k: 'Flux', v: `$\\Phi = E\\,S\\cos\\alpha = ${fx(phi)}$` },
        { k: 'Lecture', v: Math.abs(Math.cos(a)) < 0.01 ? 'Le champ rase la surface : rien ne la traverse, flux nul.' : phi > 0 ? 'Le champ traverse dans le sens de la normale : flux positif.' : 'Le champ traverse à contresens de la normale : flux négatif.' },
      ] };
    }
    const pts = cloud.sphere(P.R, 1100), top = new THREE.Color(C.pos), bot = new THREE.Color(C.neg);
    stage.points(pts, { colors: pts.map((p) => { const c = p[2] > 0 ? top : bot, k = 0.25 + 0.75 * Math.abs(p[2]) / P.R; return [c.r * k, c.g * k, c.b * k]; }), size: 0.1 });
    stage.mesh(new THREE.SphereGeometry(P.R, 32, 20), { color: C.gauss, opacity: 0.05 });
    [[0, 0, 1], [0, 0, -1], [0.8, 0, 0.6], [-0.8, 0, -0.6]].forEach((n) => stage.arrow(mul(n, P.R), mul(n, 1), { color: n[2] > 0 ? C.pos : C.neg }));
    stage.label('sortant, Φ > 0', [0, 0, P.R + 1.4], { color: C.pos });
    stage.label('entrant, Φ < 0', [0, 0, -P.R - 1.4], { color: C.neg });
    const half = P.E * Math.PI * P.R ** 2;
    return { info: [
      { k: 'Flux entrant (dessous)', v: `$-E\\,\\pi R^2 = ${fx(-half)}$` },
      { k: 'Flux sortant (dessus)', v: `$+E\\,\\pi R^2 = ${fx(half)}$` },
      { k: 'Flux total', v: String.raw`$\oiint \vec E\cdot d\vec S = 0$` },
      { k: 'Lecture', v: "Surface fermée, normale sortante. Tout ce qui entre ressort : aucune charge à l'intérieur, flux nul. C'est le théorème de Gauss avec $Q_{int} = 0$." },
    ] };
  },
};

// ============================================================================
const FIELDS = {
  colline: { f: (x, y) => 3 * Math.exp(-(x * x + y * y) / 5), g: (x, y) => { const v = 3 * Math.exp(-(x * x + y * y) / 5); return [-2 * x / 5 * v, -2 * y / 5 * v]; }, tex: String.raw`f = 3\,e^{-(x^2+y^2)/5}` },
  selle: { f: (x, y) => (x * x - y * y) / 5, g: (x, y) => [2 * x / 5, -2 * y / 5], tex: String.raw`f = \dfrac{x^2 - y^2}{5}` },
  plan: { f: (x, y) => 0.5 * x + 0.25 * y, g: () => [0.5, 0.25], tex: String.raw`f = 0{,}5\,x + 0{,}25\,y` },
};
const gradient = {
  id: 'gradient', chapters: ['em-0'], title: 'Gradient et lignes de niveau',
  intro: "Le relief est la valeur de f. Les traits brillants sont les lignes de niveau. La flèche est le gradient au point M : toujours perpendiculaire à la ligne de niveau, dans le sens de la montée.",
  view: { r: 15, th: 0.95, ph: -0.9 },
  controls: [
    { id: 'field', type: 'select', label: 'Champ scalaire', options: [['colline', 'Colline'], ['selle', 'Selle'], ['plan', 'Plan incliné']], value: 'colline' },
    { id: 'mx', label: 'x de M', min: -3.5, max: 3.5, step: 0.1, value: 1.4 },
    { id: 'my', label: 'y de M', min: -3.5, max: 3.5, step: 0.1, value: -0.8 },
  ],
  build(stage, P) {
    const F = FIELDS[P.field], f0 = F.f(P.mx, P.my), g = F.g(P.mx, P.my), M = [P.mx, P.my, f0];
    relief(stage, F.f, { color: C.em, dz: 0.4, f0 });
    stage.points([M], { color: C.white, size: 0.6 });
    stage.label('M', M, { dy: -16 });
    const gn = Math.hypot(g[0], g[1]);
    stage.arrow(M, [g[0] * 1.6, g[1] * 1.6, 0], { color: C.sun, width: 0.045 });
    if (gn > 0.02) stage.label(T(String.raw`\overrightarrow{\mathrm{grad}}\,f`), add(M, [g[0] * 1.6, g[1] * 1.6, 0.45]), { color: C.sun });
    return { info: [
      { k: 'Champ', v: `$${F.tex}$` },
      { k: 'Valeur en M', v: `$f(M) = ${fx(f0)}$` },
      { k: 'Gradient', v: `$\\left(\\dfrac{\\partial f}{\\partial x},\\dfrac{\\partial f}{\\partial y}\\right) = (${fx(g[0])}\\,;\\,${fx(g[1])})$` },
      { k: 'Norme', v: `$${fx(gn)}$` + (gn < 0.03 ? ' : point où le relief est plat.' : ', plus grande là où les lignes sont serrées.') },
      { k: 'Trait jaune', v: 'la ligne de niveau qui passe par M.' },
    ] };
  },
};

// ============================================================================
const circulation = {
  id: 'circulation', chapters: ['em-0', 'em-5'], title: 'Circulation le long d\'un contour',
  intro: "La circulation additionne la part du champ qui pousse dans le sens du parcours. Compare un champ central et un champ tourbillon sur un contour fermé.",
  view: { r: 15, th: 0.55, ph: -1.2 },
  controls: [
    { id: 'field', type: 'select', label: 'Champ', options: [['unif', 'Uniforme'], ['rad', 'Central (type E d\'une charge)'], ['vort', 'Tourbillon (type B d\'un fil)']], value: 'vort' },
    { id: 'path', type: 'select', label: 'Chemin', options: [['circle', 'Cercle fermé'], ['half', 'Demi-cercle ouvert']], value: 'circle' },
    { id: 'R', label: 'Rayon du contour', min: 1, max: 3, step: 0.1, value: 2 },
    { id: 'x0', label: 'Décalage du centre', min: 0, max: 4, step: 0.1, value: 0 },
  ],
  build(stage, P) {
    const F = {
      unif: (x, y) => [1, 0],
      rad: (x, y) => { const r2 = x * x + y * y + 0.002; return [x / r2, y / r2]; },
      vort: (x, y) => { const r2 = x * x + y * y + 0.002; return [-y / r2, x / r2]; },
    }[P.field];
    stage.flow({ n: 800, spawn: () => [rnd(-5, 5), rnd(-5, 5), 0], field: (p, o) => { const v = F(p[0], p[1]); o[0] = v[0]; o[1] = v[1]; o[2] = 0; }, speed: 0.9, life: 4, color: P.field === 'vort' ? C.B : C.E, size: 0.09, alive: (p) => Math.abs(p[0]) < 5.2 && Math.abs(p[1]) < 5.2 && Math.hypot(p[0], p[1]) > 0.12 });
    if (P.field !== 'unif') { stage.points([[0, 0, 0]], { color: P.field === 'vort' ? C.sun : C.pos, size: 0.9 }); stage.label(P.field === 'vort' ? 'fil (courant vers toi)' : 'charge', [0, 0, 0], { dy: 20 }); }
    const end = P.path === 'circle' ? 2 * Math.PI : Math.PI, at = (u) => [P.x0 + P.R * Math.cos(u), P.R * Math.sin(u), 0];
    stage.line(arc(at, 0, end, 120), { color: C.white, opacity: 0.95 });
    let circ = 0;
    const N = 600;
    for (let i = 0; i < N; i++) { const u = end * (i + 0.5) / N, p = at(u), v = F(p[0], p[1]); circ += (v[0] * -Math.sin(u) + v[1] * Math.cos(u)) * P.R * end / N; }
    const aF = stage.arrow([0, 0, 0], [0, 0, 0], { color: P.field === 'vort' ? C.B : C.E, width: 0.045 }), aL = stage.arrow([0, 0, 0], [0, 0, 0], { color: C.sun, width: 0.045 });
    const dot = stage.points([[0, 0, 0]], { color: C.white, size: 0.55 });
    const lF = stage.label(T(String.raw`\vec F`), [0, 0, 0], { color: P.field === 'vort' ? C.B : C.E }), lL = stage.label(T(String.raw`d\vec l`), [0, 0, 0], { color: C.sun });
    const place = (t) => {
      const u = (0.45 * t + 0.6) % end, p = at(u), v = F(p[0], p[1]), m = Math.hypot(v[0], v[1]) || 1, s = Math.min(1.6, 0.6 + m) / m, tg = [-Math.sin(u), Math.cos(u), 0];
      aF.set(p, [v[0] * s, v[1] * s, 0]); aL.set(p, mul(tg, 1.1));
      dot.position.set(...p);
      lF.set(add(p, [v[0] * s, v[1] * s, 0], 1.25)); lL.set(add(p, tg, 1.45));
    };
    place(0);
    stage.onTick(place);
    if (P.path === 'half') { stage.label('A', at(0), { dy: 16 }); stage.label('B', at(Math.PI), { dy: 16 }); }
    const inside = P.x0 < P.R;
    const lecture = P.field === 'vort'
      ? (P.path === 'circle' ? (inside ? "Le contour entoure le fil : la circulation vaut $2\\pi$ quel que soit le rayon. C'est le théorème d'Ampère, $\\oint \\vec B\\cdot d\\vec l = \\mu_0 I_{enlacé}$." : "Le contour n'entoure plus le fil : courant enlacé nul, circulation nulle.") : 'Sur un chemin ouvert, la circulation dépend du chemin : ce champ ne dérive pas d\'un potentiel.')
      : (P.path === 'circle' ? 'Contour fermé dans un champ conservatif : ce qui est gagné à l\'aller est perdu au retour, circulation nulle.' : 'Champ conservatif : la valeur ne dépend que de A et B, pas du chemin suivi.');
    return { info: [
      { k: 'Définition', v: String.raw`$\mathcal C = \displaystyle\int \vec F\cdot d\vec l$` },
      { k: 'Valeur', v: `$\\mathcal C = ${fx(circ)}$` },
      { k: 'Lecture', v: lecture },
    ] };
  },
};

// ============================================================================
const charges = {
  id: 'charges', chapters: ['em-1'], title: 'Champ de charges ponctuelles',
  intro: 'Les lignes partent des charges + et arrivent sur les charges −. En M, chaque charge apporte son propre champ ; le champ total est leur somme vectorielle.',
  view: { r: 17, th: 1.0, ph: -1.25 },
  controls: [
    { id: 'preset', type: 'select', label: 'Configuration', options: PRESET_OPTS, value: 'dipole' },
    { id: 'd', label: 'Écart entre les charges', unit: ' cm', min: 1, max: 5, step: 0.1, value: 3, when: (P) => !['plus', 'moins'].includes(P.preset) },
    { id: 'mx', label: 'x de M', unit: ' cm', min: -4, max: 4, step: 0.1, value: 0.6 },
    { id: 'my', label: 'y de M', unit: ' cm', min: -4, max: 4, step: 0.1, value: 2.2 },
    { id: 'lines', type: 'toggle', label: 'Lignes de champ', value: true },
  ],
  build(stage, P) {
    const ch = PRESETS[P.preset](P.d), E = coulomb(ch), posC = ch.filter((c) => c.q > 0), negC = ch.filter((c) => c.q < 0);
    drawCharges(stage, ch);
    const near = (p, list, r) => list.some((c) => (p[0] - c.p[0]) ** 2 + (p[1] - c.p[1]) ** 2 + (p[2] - c.p[2]) ** 2 < r * r);
    const src = posC.length ? posC : negC, dir = posC.length ? 1 : -1, sinks = posC.length ? negC : [];
    if (P.lines) {
      for (const c of src) for (const s of cloud.sphere(0.28, Math.round(20 * Math.abs(c.q)), c.p)) {
        const pts = trace(E, s, { h: 0.08, max: 260, dir, stop: (p) => len(p) > 8 || near(p, sinks, 0.2) });
        stage.line(pts, { color: C.E, opacity: 0.2 });
      }
    }
    if (posC.length) {
      stage.flow({ n: 520, spawn: () => { const c = posC[Math.floor(Math.random() * posC.length)]; return cloud.ball(0.3, 1, c.p)[0]; }, field: E, speed: 1.3, life: 6, color: C.E, size: 0.1, alive: (p) => len(p) < 8 && !near(p, negC, 0.22) });
    } else {
      stage.flow({ n: 520, spawn: () => mul(unit([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]), 7.5), field: E, speed: 1.3, life: 7, color: C.E, size: 0.1, alive: (p) => !near(p, negC, 0.25) });
    }
    // Superposition en M
    const M = [P.mx, P.my, 0], parts = ch.map((c) => { const o = [0, 0, 0]; coulomb([c])(M, o); return o; }), tot = [0, 0, 0];
    E(M, tot);
    const big = Math.max(len(tot), ...parts.map(len)), s = 2.0 / big;
    stage.points([M], { color: C.white, size: 0.55 });
    stage.label('M', M, { dy: 16 });
    if (ch.length > 1) parts.forEach((v, i) => stage.arrow(M, mul(v, s), { color: ch[i].q > 0 ? C.pos : C.neg, width: 0.028 }));
    if (ch.length === 2) { stage.line([add(M, mul(parts[0], s)), add(M, mul(tot, s)), add(M, mul(parts[1], s))], { color: C.white, opacity: 0.3 }); }
    stage.arrow(M, mul(tot, s), { color: C.E, width: 0.05 });
    stage.label(T(String.raw`\vec E(M)`), add(M, mul(tot, s * 1.18)), { color: C.E });
    const kv = 90; // q = 1 nC, distances en cm : E en kV/m
    return { info: [
      { k: 'Une charge', v: String.raw`$\vec E = \dfrac{1}{4\pi\varepsilon_0}\,\dfrac{q}{r^2}\,\vec u_r$` },
      { k: 'Champ en M', v: `$E = ${fx(len(tot) * kv, 1)}$ kV/m, avec $q = 1$ nC` },
      { k: 'Composantes', v: `$E_x = ${fx(tot[0] * kv, 1)}$, $E_y = ${fx(tot[1] * kv, 1)}$ kV/m` },
      { k: 'Lecture', v: ch.length > 1 ? 'Flèches fines : le champ de chaque charge, sortant de +, pointant vers −. Flèche épaisse : leur somme. Les normes ne s\'additionnent pas, les vecteurs oui.' : 'Le champ est radial et décroît en $1/r^2$ : deux fois plus loin, quatre fois plus faible.' },
    ] };
  },
};

// ============================================================================
const continu = {
  id: 'continu', chapters: ['em-1'], title: 'Distribution continue : sommer les dE',
  intro: "On découpe l'objet chargé en petits morceaux dq. Chaque morceau crée un petit champ dE en M. Deux morceaux symétriques : leurs composantes de côté s'annulent, seules celles le long de l'axe s'ajoutent.",
  view: { r: 16, th: 1.15, ph: -0.7 },
  controls: [
    { id: 'shape', type: 'select', label: 'Objet chargé', options: [['ring', 'Anneau'], ['wire', 'Fil rectiligne'], ['disk', 'Disque']], value: 'ring' },
    { id: 'R', label: (P) => (P.shape === 'wire' ? 'Demi-longueur L' : 'Rayon R'), min: 1, max: 4, step: 0.1, value: 2 },
    { id: 'z', label: 'Distance de M sur l\'axe', min: 0.3, max: 5, step: 0.1, value: 2 },
  ],
  build(stage, P) {
    const R = P.R, M = [0, 0, P.z];
    stage.line([[0, 0, -1], [0, 0, 5.6]], { color: C.white, opacity: 0.25 });
    stage.label('z', [0, 0, 5.9], { cls: 'axis' });
    if (P.shape === 'ring') stage.points(cloud.ring(R, 260), { color: C.pos, size: 0.14 });
    if (P.shape === 'wire') stage.points(cloud.segment([-R, 0, 0], [R, 0, 0], 180), { color: C.pos, size: 0.14 });
    if (P.shape === 'disk') stage.points(cloud.disk(R, 1300), { color: C.pos, size: 0.09, opacity: 0.8 });
    stage.points([M], { color: C.white, size: 0.6 });
    stage.label('M', M, { dx: 16 });
    const hiRing = P.shape === 'disk' ? stage.line(cloud.ring(1, 80), { color: C.white, opacity: 0.8, closed: true }) : null;
    const e1 = stage.points([[0, 0, 0]], { color: C.white, size: 0.6 }), e2 = stage.points([[0, 0, 0]], { color: C.white, size: 0.6 });
    const l1 = stage.line([[0, 0, 0], [0, 0, 0]], { color: C.white, opacity: 0.35 }), l2 = stage.line([[0, 0, 0], [0, 0, 0]], { color: C.white, opacity: 0.35 });
    const a1 = stage.arrow(M, [0, 0, 0], { color: C.pos, width: 0.03 }), a2 = stage.arrow(M, [0, 0, 0], { color: C.pos, width: 0.03 }), aS = stage.arrow(M, [0, 0, 0], { color: C.E, width: 0.05 });
    const lab = stage.label(T(String.raw`d\vec E_1 + d\vec E_2`), M, { color: C.E, dx: 54 });
    const ldq = stage.label('dq', [0, 0, 0], { dy: 16 });
    const setLine = (L, a, b) => { L.geometry.attributes.position.array.set([...a, ...b]); L.geometry.attributes.position.needsUpdate = true; };
    const place = (t) => {
      let p1, p2;
      if (P.shape === 'wire') { const s = R * (0.12 + 0.88 * Math.abs(Math.sin(0.35 * t + 0.9))); p1 = [s, 0, 0]; p2 = [-s, 0, 0]; }
      else {
        const rho = P.shape === 'disk' ? R * (0.2 + 0.8 * Math.abs(Math.sin(0.23 * t + 1))) : R, a = 0.5 * t + 0.4;
        p1 = [rho * Math.cos(a), rho * Math.sin(a), 0]; p2 = [-p1[0], -p1[1], 0];
        if (hiRing) hiRing.scale.set(rho, rho, 1);
      }
      const d1 = unit(add(M, p1, -1)), d2 = unit(add(M, p2, -1)), k = 1.25;
      e1.position.set(...p1); e2.position.set(...p2);
      setLine(l1, p1, M); setLine(l2, p2, M);
      a1.set(M, mul(d1, k)); a2.set(M, mul(d2, k));
      const sum = add(mul(d1, k), mul(d2, k));
      aS.set(M, sum); lab.set(add(M, sum)); ldq.set(p1);
    };
    place(0);
    stage.onTick(place);
    const z = P.z, cases = {
      ring: { tex: String.raw`E(z) = \dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q\,z}{(z^2+R^2)^{3/2}}`, f: (x) => x / (x * x + R * R) ** 1.5, lim: 'Loin de l\'anneau ($z \\gg R$), on retrouve le champ d\'une charge ponctuelle $Q$. Au centre, le champ est nul.' },
      wire: { tex: String.raw`E(z) = \dfrac{\lambda}{2\pi\varepsilon_0\,z}\,\dfrac{L}{\sqrt{z^2+L^2}}`, f: (x) => 2 * R / (x * Math.sqrt(x * x + R * R)), lim: 'Fil très long ($L \\gg z$) : on retrouve $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 z}$, le résultat du fil infini.' },
      disk: { tex: String.raw`E(z) = \dfrac{\sigma}{2\varepsilon_0}\left(1 - \dfrac{z}{\sqrt{z^2+R^2}}\right)`, f: (x) => 1 - x / Math.sqrt(x * x + R * R), lim: 'Disque très grand ($R \\gg z$) : on retrouve $E = \\dfrac{\\sigma}{2\\varepsilon_0}$, le plan infini. On somme des anneaux de rayon croissant.' },
    }[P.shape];
    return { info: [
      { k: 'Champ sur l\'axe', v: `$${cases.tex}$` },
      { k: 'Direction', v: 'selon l\'axe : les composantes perpendiculaires s\'annulent deux à deux.' },
      { k: 'Limite', v: cases.lim },
    ], plots: [{ title: 'E le long de l\'axe', f: cases.f, x0: 0.05, x1: 5, mark: z, xl: 'z' }] };
  },
};

// ============================================================================
const symetries = {
  id: 'symetries', chapters: ['em-2'], title: 'Symétries : trouver la direction de E',
  intro: "Avant tout calcul : cherche les plans de symétrie des charges qui passent par M. Le champ E appartient à chacun d'eux, donc à leur intersection.",
  view: { r: 17, th: 1.1, ph: -0.9 },
  controls: [
    { id: 'dist', type: 'select', label: 'Distribution', options: [['sphere', 'Boule chargée'], ['fil', 'Fil infini'], ['plan', 'Plan infini']], value: 'fil' },
    { id: 'r', label: 'Distance de M', min: 1.6, max: 4, step: 0.1, value: 2.8 },
    { id: 'u', label: 'Déplacer M', min: -1, max: 1, step: 0.05, value: 0.2 },
  ],
  build(stage, P) {
    let M, dirE, planes, info;
    if (P.dist === 'sphere') {
      stage.points(cloud.ball(1.2, 1100), { color: C.pos, size: 0.08, opacity: 0.8 });
      const t = (0.5 - 0.45 * P.u) * Math.PI, er = [Math.sin(t), 0, Math.cos(t)], et = [Math.cos(t), 0, -Math.sin(t)];
      M = mul(er, P.r); dirE = er;
      planes = [[mul(er, P.r / 2), mul(er, P.r / 2 + 1.6), mul(et, 2.2)], [mul(er, P.r / 2), mul(er, P.r / 2 + 1.6), [0, 2.2, 0]]];
      stage.line([[0, 0, 0], mul(er, 5)], { color: C.white, opacity: 0.25 });
      info = [
        { k: 'Invariances', v: String.raw`par toute rotation autour de O : $E$ ne dépend que de $r$.` },
        { k: 'Plans de symétrie', v: 'tous les plans qui contiennent la droite (OM). Deux sont dessinés.' },
        { k: 'Conclusion', v: String.raw`$\vec E(M) = E(r)\,\vec e_r$` },
      ];
    } else if (P.dist === 'fil') {
      stage.points(cloud.segment([0, 0, -5], [0, 0, 5], 260), { color: C.pos, size: 0.13 });
      const zM = 2.5 * P.u;
      M = [P.r, 0, zM]; dirE = [1, 0, 0];
      planes = [[[P.r / 2, 0, zM], [P.r / 2 + 1.6, 0, 0], [0, 0, 2.4]], [[P.r / 2, 0, zM], [P.r / 2 + 1.6, 0, 0], [0, 2.4, 0]]];
      info = [
        { k: 'Invariances', v: String.raw`translation le long du fil et rotation autour : $E$ ne dépend que de $r$.` },
        { k: 'Plans de symétrie', v: String.raw`$\Pi_1$ contient le fil et M ; $\Pi_2$ est perpendiculaire au fil et passe par M.` },
        { k: 'Conclusion', v: String.raw`$\vec E(M) = E(r)\,\vec e_r$` },
      ];
    } else {
      stage.points(cloud.rect(9, 9, 46, 46), { color: C.pos, size: 0.08, opacity: 0.8 });
      const x0 = 2.5 * P.u, z = P.r - 0.6;
      M = [x0, 0, z]; dirE = [0, 0, 1];
      planes = [[[x0, 0, z / 2], [2.4, 0, 0], [0, 0, z / 2 + 1.5]], [[x0, 0, z / 2], [0, 2.4, 0], [0, 0, z / 2 + 1.5]]];
      info = [
        { k: 'Invariances', v: String.raw`translations parallèles au plan : $E$ ne dépend que de $z$.` },
        { k: 'Plans de symétrie', v: 'tous les plans perpendiculaires au plan chargé qui passent par M. Deux sont dessinés.' },
        { k: 'Conclusion', v: String.raw`$\vec E(M) = E(z)\,\vec e_z$, et le plan chargé lui-même est un plan de symétrie : $E(-z) = -E(z)$.` },
      ];
    }
    quad(stage, planes[0][0], planes[0][1], planes[0][2], C.gauss);
    quad(stage, planes[1][0], planes[1][1], planes[1][2], C.B);
    stage.label(T(String.raw`\Pi_1`), add(add(planes[0][0], planes[0][1], -0.85), planes[0][2], 0.85), { color: C.gauss });
    stage.label(T(String.raw`\Pi_2`), add(add(planes[1][0], planes[1][1], -0.85), planes[1][2], 0.85), { color: C.B });
    stage.points([M], { color: C.white, size: 0.6 });
    stage.label('M', M, { dy: 18 });
    stage.arrow(M, mul(dirE, 1.8), { color: C.E, width: 0.05 });
    stage.label(T(String.raw`\vec E`), add(M, dirE, 2.15), { color: C.E });
    info.push({ k: 'Règle', v: String.raw`$\vec E$ appartient aux plans de symétrie et il est perpendiculaire aux plans d'antisymétrie.` });
    return { info };
  },
};

// ============================================================================
const GA = 1.5; // taille de la distribution
const gauss = {
  id: 'gauss', chapters: ['em-2'], title: 'Théorème de Gauss',
  intro: "La surface violette est la surface de Gauss, de même symétrie que les charges. Fais varier son rayon : seules les charges à l'intérieur comptent (en clair), et le flux donne E directement.",
  view: { r: 17, th: 1.1, ph: -0.8 },
  controls: [
    { id: 'dist', type: 'select', label: 'Distribution', options: [['point', 'Charge ponctuelle'], ['boule', 'Boule chargée en volume'], ['coq', 'Sphère chargée en surface'], ['fil', 'Fil infini'], ['cyl', 'Cylindre plein infini'], ['plan', 'Plan infini']], value: 'boule' },
    { id: 'rg', label: (P) => (P.dist === 'plan' ? 'Demi-hauteur du cylindre de Gauss' : 'Rayon r de la surface de Gauss'), min: 0.4, max: 4.5, step: 0.05, value: 2.6 },
  ],
  build(stage, P) {
    const r = P.rg, R = GA, sph = ['point', 'boule', 'coq'].includes(P.dist), cylc = ['fil', 'cyl'].includes(P.dist);
    const bright = new THREE.Color('#ffd9e4'), faint = new THREE.Color(C.pos).multiplyScalar(0.35);
    const paint = (pts, inside) => stage.points(pts, { colors: pts.map((p) => { const c = inside(p) ? bright : faint; return [c.r, c.g, c.b]; }), size: 0.1 });
    let Efn, info, radial;
    const H = 3.2;
    if (sph) {
      if (P.dist === 'point') { stage.points(cloud.ball(0.14, 60), { color: C.pos, size: 0.22 }); stage.points([[0, 0, 0]], { color: C.pos, size: 1.1 }); }
      if (P.dist === 'boule') paint(cloud.ball(R, 1800), (p) => len(p) < r);
      if (P.dist === 'coq') paint(cloud.sphere(R, 1400), () => r > R);
      stage.mesh(new THREE.SphereGeometry(r, 40, 24), { color: C.gauss, opacity: 0.08 });
      stage.points(cloud.sphere(r, 500), { color: C.gauss, size: 0.07, opacity: 0.7 });
      radial = (p) => unit(p);
      Efn = P.dist === 'point' ? (x) => 1 / (x * x) : P.dist === 'boule' ? (x) => (x < R ? x / R ** 3 : 1 / (x * x)) : (x) => (x < R ? 0 : 1 / (x * x));
      const S = String.raw`$S = 4\pi r^2$`, inR = r < R;
      const q = P.dist === 'point' ? '$Q_{int} = q$' : P.dist === 'boule' ? (inR ? String.raw`$Q_{int} = \rho\,\tfrac43\pi r^3$ (une partie de la boule)` : String.raw`$Q_{int} = \rho\,\tfrac43\pi R^3 = Q$ (toute la boule)`) : (inR ? '$Q_{int} = 0$' : String.raw`$Q_{int} = \sigma\,4\pi R^2 = Q$`);
      const e = P.dist === 'point' ? String.raw`$E = \dfrac{q}{4\pi\varepsilon_0 r^2}$` : P.dist === 'boule' ? (inR ? String.raw`$E = \dfrac{\rho\,r}{3\varepsilon_0}$ : croît avec $r$` : String.raw`$E = \dfrac{\rho R^3}{3\varepsilon_0 r^2} = \dfrac{Q}{4\pi\varepsilon_0 r^2}$`) : (inR ? '$E = 0$ : aucune charge enfermée' : String.raw`$E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$`);
      info = [{ k: 'Surface de Gauss', v: 'sphère de rayon $r$, ' + S }, { k: 'Charge intérieure', v: q }, { k: 'Flux', v: String.raw`$\oiint \vec E\cdot d\vec S = E(r)\,4\pi r^2 = \dfrac{Q_{int}}{\varepsilon_0}$` }, { k: 'Champ', v: e }];
    } else if (cylc) {
      if (P.dist === 'fil') stage.points(cloud.segment([0, 0, -5], [0, 0, 5], 300), { colors: cloud.segment([0, 0, -5], [0, 0, 5], 300).map((p) => { const c = Math.abs(p[2]) < H / 2 ? bright : faint; return [c.r, c.g, c.b]; }), size: 0.13 });
      else { const pts = []; for (let i = 0; i < 2600; i++) { const a = Math.random() * 6.283, s = R * Math.sqrt(Math.random()); pts.push([s * Math.cos(a), s * Math.sin(a), rnd(-5, 5)]); } paint(pts, (p) => Math.hypot(p[0], p[1]) < r && Math.abs(p[2]) < H / 2); }
      const m = stage.mesh(new THREE.CylinderGeometry(r, r, H, 40, 1, false), { color: C.gauss, opacity: 0.08 });
      m.rotation.x = Math.PI / 2;
      stage.points([...cloud.tube(r, -H / 2, H / 2, 420), ...cloud.disk(r, 90, H / 2), ...cloud.disk(r, 90, -H / 2)], { color: C.gauss, size: 0.07, opacity: 0.7 });
      radial = (p) => unit([p[0], p[1], 0]);
      Efn = P.dist === 'fil' ? (x) => 1 / x : (x) => (x < R ? x / (R * R) : 1 / x);
      const inR = r < R;
      const q = P.dist === 'fil' ? String.raw`$Q_{int} = \lambda\,h$` : inR ? String.raw`$Q_{int} = \rho\,\pi r^2 h$` : String.raw`$Q_{int} = \rho\,\pi R^2 h$`;
      const e = P.dist === 'fil' ? String.raw`$E = \dfrac{\lambda}{2\pi\varepsilon_0\,r}$` : inR ? String.raw`$E = \dfrac{\rho\,r}{2\varepsilon_0}$ : croît avec $r$` : String.raw`$E = \dfrac{\rho R^2}{2\varepsilon_0\,r}$`;
      info = [{ k: 'Surface de Gauss', v: 'cylindre de rayon $r$ et de hauteur $h$, fermé par deux disques' }, { k: 'Charge intérieure', v: q }, { k: 'Flux', v: String.raw`nul sur les deux disques ($\vec E \perp d\vec S$), et $E(r)\,2\pi r h$ sur la paroi` }, { k: 'Champ', v: e }];
    } else {
      const pts = cloud.rect(9, 9, 52, 52);
      paint(pts, (p) => Math.hypot(p[0], p[1]) < 1.4);
      const m = stage.mesh(new THREE.CylinderGeometry(1.4, 1.4, 2 * r, 40, 1, false), { color: C.gauss, opacity: 0.08 });
      m.rotation.x = Math.PI / 2;
      stage.points([...cloud.tube(1.4, -r, r, 380), ...cloud.disk(1.4, 140, r), ...cloud.disk(1.4, 140, -r)], { color: C.gauss, size: 0.07, opacity: 0.7 });
      Efn = () => 1;
      info = [{ k: 'Surface de Gauss', v: 'cylindre à cheval sur le plan, bases d\'aire $S$ à la hauteur $\\pm z$' }, { k: 'Charge intérieure', v: String.raw`$Q_{int} = \sigma\,S$` }, { k: 'Flux', v: String.raw`nul sur la paroi, $E\,S$ sur chaque base : $2ES = \dfrac{\sigma S}{\varepsilon_0}$` }, { k: 'Champ', v: String.raw`$E = \dfrac{\sigma}{2\varepsilon_0}$ : il ne dépend pas de la distance au plan.` }];
    }
    // Flèches du champ sur la surface de Gauss
    const Emax = Math.max(...Array.from({ length: 60 }, (_, i) => Efn(0.4 + i * 0.07))), L = (x) => 0.12 + 1.5 * Math.min(1, Efn(x) / Math.min(Emax, 1.2));
    if (sph) for (const d of cloud.sphere(1, 16)) { if (Efn(r) > 1e-6) stage.arrow(mul(d, r), mul(d, L(r)), { color: C.E, width: 0.03 }); }
    else if (cylc) for (const zz of [-1, 0, 1]) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + zz * 0.3, d = [Math.cos(a), Math.sin(a), 0]; if (Efn(r) > 1e-6) stage.arrow(add(mul(d, r), [0, 0, zz]), mul(d, L(r)), { color: C.E, width: 0.03 }); }
    else for (const s of [1, -1]) for (const p of cloud.disk(1.2, 7)) stage.arrow([p[0], p[1], s * r], [0, 0, s * 1.3], { color: C.E, width: 0.03 });
    // Particules de flux
    if (P.dist === 'plan') stage.flow({ n: 500, spawn: () => [rnd(-4.5, 4.5), rnd(-4.5, 4.5), Math.random() < 0.5 ? 0.05 : -0.05], field: (p, o) => { o[0] = 0; o[1] = 0; o[2] = Math.sign(p[2]); }, speed: 1.1, life: 4.5, color: C.E, size: 0.09 });
    else if (sph) stage.flow({ n: 520, spawn: () => (P.dist === 'coq' ? mul(unit([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]), R) : cloud.ball(P.dist === 'point' ? 0.2 : R, 1)[0]), field: (p, o) => { const e = Efn(len(p)) > 1e-6 ? 1 : 0, u = unit(p); o[0] = u[0] * e; o[1] = u[1] * e; o[2] = u[2] * e; }, speed: 1.1, life: 5, color: C.E, size: 0.09, alive: (p) => len(p) < 6.5 && (P.dist !== 'coq' || len(p) >= R * 0.98) });
    else stage.flow({ n: 520, spawn: () => { const a = Math.random() * 6.283, s = P.dist === 'fil' ? 0.1 : R * Math.sqrt(Math.random()); return [s * Math.cos(a), s * Math.sin(a), rnd(-4.5, 4.5)]; }, field: (p, o) => { const u = radial(p); o[0] = u[0]; o[1] = u[1]; o[2] = 0; }, speed: 1.1, life: 5, color: C.E, size: 0.09, alive: (p) => Math.hypot(p[0], p[1]) < 6 });
    stage.label(P.dist === 'plan' ? 'surface de Gauss' : 'r', P.dist === 'plan' ? [1.4, 0, r + 0.5] : sph ? [r * 0.72, -r * 0.72, 0] : [r * 0.72, -r * 0.72, H / 2 + 0.3], { color: C.gauss });
    const plots = P.dist === 'plan' ? [] : [{ title: 'E en fonction de r', f: Efn, x0: 0.25, x1: 4.6, mark: r, xl: 'r', breaks: ['boule', 'coq', 'cyl'].includes(P.dist) ? [{ x: R, label: 'R' }] : [] }];
    return { info, plots };
  },
};

export default [coords, gradient, flux, circulation, charges, continu, symetries, gauss];

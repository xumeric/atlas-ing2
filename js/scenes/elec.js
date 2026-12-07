// Scènes « De l'atome à la puce » (électronique fondamentale), cours 1 à 7.
import { cloud, rnd, plane2d } from '../engine.js';
import { tex } from '../ui.js';
import { C, fx as fx0 } from './em-a.js';

const M = '#ffb86b'; // couleur de la matière : ce que le circuit impose (droite de charge, sortie)
const T = (s) => tex(s);
const R = String.raw;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
/** Nombre pour une formule KaTeX (virgule sans espace). */
const fm = (x, d = 2) => fx0(x, d).replace(',', '{,}');
/** Nombre au format français, avec un vrai signe moins. */
const fx = (x, d = 2) => fx0(x, d).replace('-', '−');

/** Valeur avec préfixe (µ, m, k, M) et virgule française : eng(0.0426, 'A') → « 42,6 mA ». */
const eng = (x, unit, sig = 3) => {
  const a = Math.abs(x);
  if (a < 1e-14) return `0 ${unit}`;
  const pre = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
  const [k, p] = pre.find(([q]) => a >= q * 0.9995) || pre.at(-1);
  const v = x / k, dec = clamp(sig - 1 - Math.floor(Math.log10(Math.abs(v)) + 1e-9), 0, 3);
  return `${fx(v, dec)} ${p}${unit}`;
};
/** Écriture scientifique en LaTeX : 1,5·10^{10}. */
const sci = (x, d = 1) => {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e;
  if (e >= -2 && e <= 2) return fm(x, Math.max(d, d - e));
  return Math.abs(m - 1) < 0.005 ? `10^{${e}}` : `${fm(m, d)}\\cdot10^{${e}}`;
};
/** Graduations « rondes » de 0 (exclu) à max. */
const ticks = (max, n = 4) => {
  const raw = max / n, p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 2.5, 5, 10].find((k) => k * p >= raw) * p, out = [];
  for (let v = s; v <= max * 1.001; v += s) out.push(+v.toPrecision(6));
  return out;
};
/** Racine de f sur [a, b] par dichotomie (f(a) et f(b) de signes opposés). */
const bisect = (f, a, b) => {
  let fa = f(a);
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; }
  return (a + b) / 2;
};

// ---- Utilitaires locaux ------------------------------------------------------
/** plane2d décalé : le repère est centré en (cx, cz) au lieu de l'origine. Q(a, b) donne le point réel. */
function plot(stage, cx, cz, opts) {
  const mv = (p) => [p[0] + cx, p[1], p[2] + cz];
  const sh = { line: (pts, o) => stage.line(pts.map(mv), o), points: (pts, o) => stage.points(pts.map(mv), o), label: (h, p, o) => stage.label(h, mv(p), o) };
  const pl = plane2d(sh, opts);
  pl.Q = (a, b) => mv(pl.P(a, b));
  return pl;
}

/** Porteurs agités : vitesse thermique redistribuée à chaque choc (modèle de Drude) + dérive le long de x. */
function gas(stage, { n, spawn, inside, drift = 0, vth = 1.1, color, size = 0.13, wrap = null }) {
  if (n <= 0) return;
  const pos = new Float32Array(n * 3), vel = new Float32Array(n * 3);
  const kick = (i) => { const a = rnd(0, 2 * Math.PI), c = rnd(-1, 1), s = Math.sqrt(1 - c * c); vel[i * 3] = vth * s * Math.cos(a); vel[i * 3 + 1] = vth * s * Math.sin(a); vel[i * 3 + 2] = vth * c; };
  for (let i = 0; i < n; i++) { pos.set(spawn(), i * 3); kick(i); }
  const obj = stage.points(pos, { color, size });
  stage.onTick((t, dt) => {
    if (!dt) return;
    for (let i = 0; i < n; i++) {
      const k = i * 3;
      if (Math.random() < dt * 4) kick(i);
      let x = pos[k] + (vel[k] + drift) * dt;
      const y = pos[k + 1] + vel[k + 1] * dt, z = pos[k + 2] + vel[k + 2] * dt;
      if (wrap) { if (x < wrap[0]) x += wrap[1] - wrap[0]; else if (x > wrap[1]) x -= wrap[1] - wrap[0]; }
      if (inside(x, y, z)) { pos[k] = x; pos[k + 1] = y; pos[k + 2] = z; } else kick(i);
    }
    obj.geometry.attributes.position.needsUpdate = true;
  });
}

/** Boîte en traits fins. */
function box(stage, x0, x1, y, z0, z1, opts) {
  for (const yy of [-y, y]) stage.line([[x0, yy, z0], [x1, yy, z0], [x1, yy, z1], [x0, yy, z1]], { closed: true, ...opts });
  for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) stage.line([[x, -y, z], [x, y, z]], opts);
}

/**
 * Petite trousse de dessin de schémas (scènes plates, plan y = 0). Les points sont des couples [x, z].
 * Tous les composants à deux bornes se posent entre deux points a → b.
 */
function kit(stage, base = {}) {
  const st = { color: C.white, opacity: 0.62, ...base };
  const V = (p) => [p[0], 0, p[1]];
  const o = (x) => ({ color: x?.color ?? st.color, opacity: x?.opacity ?? st.opacity });
  const wire = (pts, x) => stage.line(pts.map(V), o(x));
  const node = (p, x) => stage.points([V(p)], { color: x?.color ?? st.color, size: 0.15, opacity: 0.9 });
  const txt = (h, p, x = {}) => stage.label(h, V(p), { cls: 'small', ...x });
  const span = (a, b, L) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], d = Math.hypot(dx, dz) || 1, u = [dx / d, dz / d], n = [-u[1], u[0]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const at = (s, t = 0) => [m[0] + u[0] * s + n[0] * t, m[1] + u[1] * s + n[1] * t];
    return { u, n, m, at, p0: at(-L / 2), p1: at(L / 2) };
  };
  const circle = (c, r, x, n = 26) => stage.line(Array.from({ length: n }, (_, i) => V([c[0] + r * Math.cos(2 * Math.PI * i / n), c[1] + r * Math.sin(2 * Math.PI * i / n)])), { ...o(x), closed: true });
  const head = (p, u, x, s = 0.14) => { const n = [-u[1], u[0]]; wire([[p[0] - u[0] * s + n[0] * s * 0.5, p[1] - u[1] * s + n[1] * s * 0.5], p, [p[0] - u[0] * s - n[0] * s * 0.5, p[1] - u[1] * s - n[1] * s * 0.5]], { opacity: 1, ...x }); };
  return {
    wire, node, txt, circle, head,
    /** Résistance en zigzag. */
    res(a, b, x) { const s = span(a, b, 0.9), pts = [a, s.p0]; for (let i = 0; i < 6; i++) pts.push(s.at(-0.375 + 0.15 * i, i % 2 ? -0.12 : 0.12)); pts.push(s.p1, b); wire(pts, x); return s; },
    /** Diode de a (anode) vers b (cathode) ; zener: true pour la barre pliée. */
    diode(a, b, x = {}) {
      const s = span(a, b, 0.4);
      wire([a, s.p0], x); wire([s.p1, b], x); wire([s.at(-0.2, 0.2), s.at(-0.2, -0.2), s.p1, s.at(-0.2, 0.2)], x);
      wire(x.zener ? [s.at(0.1, 0.28), s.at(0.2, 0.2), s.at(0.2, -0.2), s.at(0.3, -0.28)] : [s.at(0.2, 0.2), s.at(0.2, -0.2)], x);
      return s;
    },
    cap(a, b, x) { const s = span(a, b, 0.14); wire([a, s.p0], x); wire([s.p1, b], x); wire([s.at(-0.07, 0.24), s.at(-0.07, -0.24)], x); wire([s.at(0.07, 0.24), s.at(0.07, -0.24)], x); return s; },
    /** Source de a (borne −) vers b (borne +). ac: true pour une source sinusoïdale. */
    src(a, b, x = {}) {
      const s = span(a, b, 0.6);
      wire([a, s.p0], x); wire([s.p1, b], x); circle(s.m, 0.3, x);
      if (x.ac) wire(Array.from({ length: 13 }, (_, i) => [s.m[0] - 0.18 + 0.03 * i, s.m[1] + 0.1 * Math.sin(2 * Math.PI * i / 12)]), x);
      else { txt('+', s.at(0.13), { cls: 'axis small' }); txt('−', s.at(-0.14), { cls: 'axis small' }); }
      return s;
    },
    gnd(p, x) { wire([p, [p[0], p[1] - 0.16]], x); [0.2, 0.13, 0.06].forEach((w, i) => wire([[p[0] - w, p[1] - 0.16 - 0.07 * i], [p[0] + w, p[1] - 0.16 - 0.07 * i]], x)); },
    /** Flèche de courant posée sur un fil, au point p, dans la direction u. */
    cur(p, u, h, x = {}) { head([p[0] + u[0] * 0.08, p[1] + u[1] * 0.08], u, x); if (h) txt(h, [p[0] + (x.lx ?? 0), p[1] + (x.lz ?? 0.26)], { color: x.color }); },
    /** Transistor NPN centré en c. Retourne les bornes { B, C, E }. */
    npn(c, x) {
      const [cx, cz] = c, B = [cx - 0.55, cz], Cc = [cx + 0.22, cz + 0.62], E = [cx + 0.22, cz - 0.62];
      circle([cx + 0.02, cz], 0.44, x); wire([B, [cx - 0.15, cz]], x); wire([[cx - 0.15, cz - 0.27], [cx - 0.15, cz + 0.27]], x);
      wire([[cx - 0.15, cz + 0.1], [cx + 0.22, cz + 0.36], Cc], x); wire([[cx - 0.15, cz - 0.1], [cx + 0.22, cz - 0.36], E], x);
      head([cx + 0.18, cz - 0.33], [0.82, -0.57], x, 0.13);
      return { B, C: Cc, E };
    },
    /** MOSFET (p: true → pMOS avec le rond sur la grille ; jfet: true → JFET canal N). Bornes { G, top, bot }. */
    mos(c, x = {}) {
      const [cx, cz] = c, G = [cx - 0.6, cz], top = [cx + 0.2, cz + 0.5], bot = [cx + 0.2, cz - 0.5], ch = cx - 0.08;
      wire([[ch, cz - 0.26], [ch, cz + 0.26]], x); wire([[ch, cz + 0.2], [cx + 0.2, cz + 0.2], top], x); wire([[ch, cz - 0.2], [cx + 0.2, cz - 0.2], bot], x);
      if (x.jfet) { wire([G, [ch, cz]], x); head([ch, cz], [1, 0], x, 0.13); }
      else { wire([[cx - 0.2, cz - 0.2], [cx - 0.2, cz + 0.2]], x); if (x.p) { circle([cx - 0.27, cz], 0.07, x, 12); wire([G, [cx - 0.34, cz]], x); } else wire([G, [cx - 0.2, cz]], x); }
      return { G, top, bot };
    },
  };
}

// ============================================================================
// Cours 1 : du mouvement des électrons à R = ρℓ/S
// ============================================================================
const E_CH = 1.6e-19;
const MAT = {
  cu: { nom: 'cuivre', g: 59.6e6, mu: E_CH * 3e-14 / 9.1e-31, src: String.raw`$\mu = e\tau/m$ avec $\tau = 3\cdot10^{-14}$ s` },
  al: { nom: 'aluminium', g: 1 / 2.65e-8, mu: 13.1e-4, src: 'μ = 13,1 cm²/(V·s), exercice 2.7 du poly' },
  c: { nom: 'carbone', g: 2.5e4, mu: null },
};
const conduction = {
  id: 'elec-conduction', chapters: ['elec-1'], title: 'Dérive et résistance d\'un fil',
  intro: "Un barreau conducteur sous tension. Les électrons s'agitent dans tous les sens et dérivent lentement vers le +, à contre-sens du champ. Change la longueur, le diamètre et le matériau : regarde R, i et la vitesse de dérive.",
  view: { r: 14, th: 1.25, ph: -1.4, target: [0, 0, -0.8] },
  controls: [
    { id: 'mat', type: 'select', label: 'Matériau', options: [['cu', 'Cuivre (γ = 59,6·10⁶ S/m)'], ['al', 'Aluminium (ρ = 2,65 µΩ·cm)'], ['c', 'Carbone (γ = 2,5·10⁴ S/m)']], value: 'cu' },
    { id: 'U', label: 'Tension u', unit: ' V', min: 1, max: 20, step: 1, value: 10 },
    { id: 'L', label: 'Longueur ℓ', unit: ' m', min: 0.1, max: 10, step: 0.1, value: 10 },
    { id: 'd', label: 'Diamètre d', unit: ' mm', min: 0.2, max: 3, step: 0.1, value: 1 },
  ],
  build(stage, P) {
    const m = MAT[P.mat], S = Math.PI * (P.d * 1e-3) ** 2 / 4, Rr = P.L / (m.g * S), I = P.U / Rr, E = P.U / P.L, j = m.g * E;
    const Lv = 2.4 + 4.2 * (Math.log10(P.L) + 1) / 2, rv = 0.32 + 0.36 * P.d, h = Lv / 2;
    stage.points(cloud.tube(rv, -h, h, Math.round(260 * Lv * rv / 4 + 200)).map((p) => [p[2], p[0], p[1]]), { color: M, size: 0.075, opacity: 0.8 });
    const ring = (x, col, op) => stage.line(cloud.ring(rv, 48).map((p) => [x, p[0], p[1]]), { color: col, opacity: op, closed: true });
    ring(-h, C.sun, 0.9); ring(h, M, 0.6);
    const vd = 0.15 + 0.5 * Math.log10(1 + 3 * E * (m.mu ?? 2e-3) / MAT.cu.mu);
    gas(stage, { n: Math.round(clamp(70 * Lv * rv * rv, 40, 1100)), spawn: () => { const a = rnd(0, 2 * Math.PI), r = rv * Math.sqrt(Math.random()); return [rnd(-h, h), r * Math.cos(a), r * Math.sin(a)]; }, inside: (x, y, z) => y * y + z * z < rv * rv, drift: -vd, color: C.neg, size: 0.11, wrap: [-h, h] });
    const zt = rv + 0.55;
    stage.arrow([-1.2, 0, zt], [2.4, 0, 0], { color: C.E, width: 0.035 });
    stage.label(T(R`\vec E,\ \vec j,\ i`), [0, 0, zt + 0.35], { color: C.E });
    stage.arrow([1.0, 0, -zt - 0.3], [-2.0, 0, 0], { color: C.neg, width: 0.03 });
    stage.label('dérive des électrons', [0, 0, -zt - 0.65], { color: C.neg, cls: 'small' });
    stage.label('<b style="font-size:19px">+</b>', [-h - 0.55, 0, 0], { color: C.pos });
    stage.label('<b style="font-size:19px">−</b>', [h + 0.55, 0, 0], { color: C.neg });
    stage.label(T('S'), [-h, 0, rv + 0.3], { color: C.sun });
    stage.line([[-h, 0, -rv - 0.3], [h, 0, -rv - 0.3]], { opacity: 0.35 });
    stage.label(T(R`\ell`) + ` = ${fx(P.L, 1)} m`, [h - 0.7, 0, -rv - 0.3], { cls: 'axis small', dy: 12 });
    return {
      info: [
        { k: 'Résistance', v: R`$R = \dfrac{\rho\,\ell}{S} = \dfrac{\ell}{\gamma S}$ = ${eng(Rr, 'Ω')}, avec $S = \pi d^2/4$ = ${fx(S * 1e6, 3)} mm² et $\rho = 1/\gamma$ = ${eng(1 / m.g, 'Ω·m')}` },
        { k: 'Courant', v: R`$i = u/R$ = ${eng(I, 'A')} ; $j = \gamma E = i/S$ = ${fx(j / 1e6, j < 1e6 ? 4 : 2)} A/mm²` },
        { k: 'Champ et dérive', v: R`$E = u/\ell$ = ${eng(E, 'V/m')}` + (m.mu ? R` ; $v = \mu E$ = ${eng(m.mu * E, 'm/s')} (${m.src})` : ' ; mobilité non donnée pour le carbone') },
        { k: 'Lecture', v: `Doubler ℓ double R. Doubler d divise R par 4, car S varie comme d². La vitesse de dérive ne dépend que de E = u/ℓ, pas de la section. Elle reste de l'ordre du mm/s alors que l'agitation thermique est vers 10⁶ m/s (non à l'échelle ici).` },
        { k: 'Piège', v: `L'énoncé donne souvent le diamètre, pas le rayon. Les électrons vont du − vers le +, le courant conventionnel du + vers le −.` },
      ],
      plots: [{ title: 'R en fonction de ℓ', f: (x) => x / (m.g * S), x0: 0.1, x1: 10, mark: P.L, xl: 'ℓ (m)' }],
    };
  },
};

// ============================================================================
// Cours 2 : dopage, puis jonction PN
// ============================================================================
const NI = 1.5e10, MUN = 1450, MUP = 450, VT = 0.026; // silicium à 300 K (cm⁻³, cm²/(V·s), V)
const dopage = {
  id: 'elec-dopage', chapters: ['elec-2'], title: 'Dopage N ou P',
  intro: "Un cristal de silicium à 300 K. Les électrons libres sont en bleu, les trous en rose, les ions dopants (fixes) en jaune. Choisis le dopage et sa concentration, puis applique un champ : les deux porteurs dérivent en sens opposés mais leurs courants s'ajoutent.",
  view: { r: 15, th: 1.2, ph: -1.3 },
  controls: [
    { id: 'type', type: 'select', label: 'Silicium', options: [['i', 'Pur (intrinsèque)'], ['n', 'Dopé N (colonne 15, donneurs)'], ['p', 'Dopé P (colonne 13, accepteurs)']], value: 'n' },
    { id: 'x', label: (P) => `Dopage ${P.type === 'p' ? 'N_A' : 'N_D'} = 10^x cm⁻³, x`, min: 13, max: 19, step: 0.5, value: 16, when: (P) => P.type !== 'i' },
    { id: 'E', type: 'toggle', label: 'Appliquer un champ E', value: true },
  ],
  build(stage, P) {
    const N = P.type === 'i' ? 0 : 10 ** P.x, maj = (N + Math.sqrt(N * N + 4 * NI * NI)) / 2, min = NI * NI / maj;
    const n = P.type === 'p' ? min : maj, p = P.type === 'p' ? maj : min;
    const g = E_CH * (n * MUN + p * MUP), X = 2.9, Y = 1.3, Z = 1.3;
    const site = [], seed = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    for (let i = 0; i < 12; i++) for (let jy = 0; jy < 5; jy++) for (let k = 0; k < 5; k++) site.push([-X + 0.3 + (2 * X - 0.6) * i / 11, -Y + 0.25 + (2 * Y - 0.5) * jy / 4, -Z + 0.25 + (2 * Z - 0.5) * k / 4]);
    const nd = P.type === 'i' ? 0 : Math.round(5 + 5 * (P.x - 13)), ions = [];
    const pool = site.slice();
    for (let i = 0; i < nd; i++) ions.push(pool.splice(Math.floor(seed() * pool.length), 1)[0]);
    stage.points(pool, { color: C.dim, size: 0.1, opacity: 0.9 });
    if (nd) stage.points(ions, { color: C.sun, size: 0.2 });
    box(stage, -X, X, Y, -Z, Z, { opacity: 0.16 });
    const cnt = (c) => clamp(Math.round(9 * (Math.log10(c) - 2)), 0, 170);
    const inside = (x, y, z) => Math.abs(y) < Y && Math.abs(z) < Z, spawn = () => [rnd(-X, X), rnd(-Y, Y), rnd(-Z, Z)];
    gas(stage, { n: cnt(n), spawn, inside, drift: P.E ? -0.9 : 0, color: C.neg, wrap: [-X, X] });
    gas(stage, { n: cnt(p), spawn, inside, drift: P.E ? 0.9 * MUP / MUN : 0, color: C.pos, wrap: [-X, X] });
    stage.label(`électrons libres : n = ${T(sci(n))} cm⁻³`, [-1.5, 0, Z + 1.3], { color: C.neg, cls: 'small' });
    stage.label(`trous : p = ${T(sci(p))} cm⁻³`, [1.7, 0, Z + 1.3], { color: C.pos, cls: 'small' });
    if (nd) stage.label(P.type === 'n' ? 'ions donneurs (cations +, fixes)' : 'ions accepteurs (anions −, fixes)', [0, 0, -Z - 0.5], { color: C.sun, cls: 'small' });
    if (P.E) {
      stage.arrow([-1.1, 0, Z + 0.55], [2.2, 0, 0], { color: C.E, width: 0.035 });
      stage.label(T(R`\vec E`), [1.45, 0, Z + 0.55], { color: C.E });
      stage.label(T(R`\vec v_n = -\mu_n\vec E`), [-X - 0.9, 0, 0.3], { color: C.neg, cls: 'small' });
      stage.label(T(R`\vec v_p = +\mu_p\vec E`), [X + 0.8, 0, -0.3], { color: C.pos, cls: 'small' });
    }
    const cas = P.type === 'i' ? R`$n = p = n_i$` : P.type === 'n' ? R`$n \approx N_D$, $p = n_i^2/N_D$` : R`$p \approx N_A$, $n = n_i^2/N_A$`;
    return { info: [
      { k: 'Porteurs', v: `${cas} : $n = ${sci(n)}$ cm⁻³, $p = ${sci(p)}$ cm⁻³. ${P.type === 'i' ? 'Autant d\'électrons que de trous.' : `Majoritaires : ${P.type === 'n' ? 'électrons' : 'trous'}. Il y a $${sci(maj / min, 0)}$ fois moins de minoritaires.`}` },
      { k: 'Loi d\'action de masse', v: R`$n \cdot p = ${sci(n * p, 2)}$ cm⁻⁶, à comparer à $n_i^2 = ${sci(NI * NI, 2)}$ cm⁻⁶` },
      { k: 'Conductivité', v: R`$\gamma = e\,(n\mu_n + p\mu_p) = ${sci(g, 2)}$ S/cm, soit $\rho = 1/\gamma$ = ${eng(1 / g, 'Ω·cm')} ($\mu_n$ = 1450, $\mu_p$ = 450 cm²/(V·s))` },
      { k: 'Lecture', v: `Le nombre de points affichés suit le log de la concentration (sinon les minoritaires seraient invisibles). Plus tu dopes, plus les majoritaires augmentent et plus les minoritaires disparaissent. Les électrons dérivent environ 3 fois plus vite que les trous.` },
      { k: 'Piège', v: `Avec n en cm⁻³ et μ en cm²/(V·s), γ sort en S/cm : multiplie par 100 pour des S/m. Le cristal dopé reste neutre : chaque porteur libéré laisse un ion fixe de signe opposé.` },
    ] };
  },
};

const v0 = (P) => VT * Math.log(10 ** (P.a + P.d) / (NI * NI));
const jonction = {
  id: 'elec-jonction', chapters: ['elec-2'], title: 'Jonction PN et barrière',
  intro: "Côté P à gauche (trous roses), côté N à droite (électrons bleus). Entre les deux, la zone de charge d'espace (ZCE) ne garde que des ions fixes. La courbe jaune est la marche de potentiel. Polarise en direct ou en inverse et regarde la ZCE et la barrière.",
  view: { r: 15, th: 1.36, ph: -1.42, target: [0.45, 0, 0.5] },
  controls: [
    { id: 'V', label: 'Tension appliquée V (P par rapport à N)', unit: ' V', min: -3, max: (P) => Math.floor((v0(P) - 0.12) * 20) / 20, step: 0.05, value: 0 },
    { id: 'a', label: 'Dopage côté P : N_A = 10^x cm⁻³, x', min: 14, max: 18, step: 0.5, value: 16 },
    { id: 'd', label: 'Dopage côté N : N_D = 10^x cm⁻³, x', min: 14, max: 18, step: 0.5, value: 17 },
  ],
  build(stage, P) {
    const NA = 10 ** P.a, ND = 10 ** P.d, V0 = v0(P), Va = Math.min(P.V, Math.floor((V0 - 0.12) * 20) / 20), Vb = V0 - Va; // Va : tension bornée sous V0
    const W = Math.sqrt(2 * 11.7 * 8.85e-14 * Vb / E_CH * (1 / NA + 1 / ND)) * 1e4; // µm (formule hors formulaire, pour l'échelle)
    const wv = clamp(0.5 + 1.15 * Math.log10(W / 0.03), 0.4, 3.6), fp = clamp(ND / (NA + ND), 0.15, 0.85), xp = wv * fp, xn = wv - xp;
    const X = 3.6, Y = 0.8, z0 = -1.1, z1 = 0.7;
    box(stage, -X, X, Y, z0, z1, { opacity: 0.18 });
    for (const x of [-xp, xn]) stage.line([[x, -Y, z0], [x, -Y, z1], [x, Y, z1], [x, Y, z0]], { color: C.sun, opacity: 0.45, closed: true });
    const grid = (xa, xb) => { const a = [], nx = Math.max(1, Math.round((xb - xa) / 0.36)); for (let i = 0; i < nx; i++) for (let jy = 0; jy < 4; jy++) for (let k = 0; k < 4; k++) a.push([xa + (xb - xa) * (i + 0.5) / nx, -Y + 2 * Y * (jy + 0.5) / 4, z0 + (z1 - z0) * (k + 0.5) / 4]); return a; };
    stage.points(grid(-xp, 0), { color: C.neg, size: 0.2, opacity: 0.6 });
    stage.points(grid(0, xn), { color: C.pos, size: 0.24, opacity: 0.9 });
    const zin = (z) => z > z0 && z < z1;
    gas(stage, { n: 90, spawn: () => [rnd(-X, -xp), rnd(-Y, Y), rnd(z0, z1)], inside: (x, y, z) => x > -X && x < -xp && Math.abs(y) < Y && zin(z), color: C.pos, size: 0.12 });
    gas(stage, { n: 90, spawn: () => [rnd(xn, X), rnd(-Y, Y), rnd(z0, z1)], inside: (x, y, z) => x > xn && x < X && Math.abs(y) < Y && zin(z), color: C.neg, size: 0.12 });
    // Porteurs qui franchissent la jonction : diffusion des majoritaires en direct, minoritaires en inverse.
    const nf = Va > 0 ? Math.round(140 * Math.min(1, Math.exp((Va - (V0 - 0.15)) / 0.07))) : 0;
    const cross = (n, from, dir, color, speed) => n > 0 && stage.flow({ n, spawn: () => [from, rnd(-Y, Y), rnd(z0, z1)], field: (p, o) => { o[0] = dir; o[1] = 0; o[2] = 0; }, speed, life: (wv + 2.4) / speed, color, size: 0.1 });
    cross(nf, xn + 0.2, -1, C.neg, 1.3); cross(nf, -xp - 0.2, 1, C.pos, 1.0);
    if (Va <= 0) { cross(3, -xp, 1, C.neg, 0.5); cross(3, xn, -1, C.pos, 0.5); }
    // Marche de potentiel
    const zb = 1.85, kv = 0.55, Vx = (x) => (x <= -xp ? 0 : x >= xn ? Vb : x < 0 ? Vb * fp * ((x + xp) / xp) ** 2 * 1 : Vb * (1 - (1 - fp) * ((xn - x) / xn) ** 2));
    stage.line(Array.from({ length: 161 }, (_, i) => { const x = -X + 2 * X * i / 160; return [x, 0, zb + kv * Vx(x)]; }), { color: C.sun, opacity: 0.95 });
    stage.line([[-X, 0, zb], [X, 0, zb]], { opacity: 0.2 });
    stage.line([[X - 0.2, 0, zb], [X - 0.2, 0, zb + kv * Vb]], { color: C.sun, opacity: 0.5 });
    stage.label(`${T(Va === 0 ? 'V_0' : Va > 0 ? 'V_0 - V' : 'V_0 + |V|')} = ${fx(Vb, 2)} V`, [X - 1.3, 0, zb + kv * Vb], { color: C.sun, cls: 'small', dy: -14 });
    stage.arrow([xn, 0, z1 + 0.35], [-wv, 0, 0], { color: C.E, width: 0.03 });
    stage.label(T(R`\vec E_d`), [0.5 * (xn - xp), 0, z1 + 0.65], { color: C.E, cls: 'small' });
    stage.label('P', [-X + 0.5, -Y, z0 - 0.4], { color: C.pos }); stage.label('N', [X - 0.5, -Y, z0 - 0.4], { color: C.neg });
    stage.label(`<span style="color:${C.neg}">anions −</span> · ZCE · <span style="color:${C.pos}">cations +</span>`, [0.5 * (xn - xp), -Y, z0 - 0.4], { color: C.sun, cls: 'small' });
    stage.label('potentiel', [-X + 0.6, 0, zb], { cls: 'axis small', dy: -10 });
    if (Va !== 0) { stage.label(Va > 0 ? '+' : '−', [-X - 0.45, 0, (z0 + z1) / 2], { cls: 'axis' }); stage.label(Va > 0 ? '−' : '+', [X + 0.45, 0, (z0 + z1) / 2], { cls: 'axis' }); }
    const ratio = Math.exp(Va / VT) - 1;
    return { info: [
      { k: 'Barrière à l\'équilibre', v: R`$V_0 = \dfrac{k_BT}{e}\ln\dfrac{N_A N_D}{n_i^2} = 0{,}026 \times \ln(${sci(NA * ND / (NI * NI), 2)}) = ${fm(V0, 3)}$ V` },
      { k: 'Polarisation', v: Va === 0 ? `Aucune : la diffusion est exactement compensée par le champ $\\vec E_d$ de la ZCE.` : Va > 0 ? R`Directe (P au +) : la barrière baisse à $V_0 - V = ${fm(Vb, 2)}$ V, la ZCE rétrécit, les majoritaires diffusent : jonction passante.` : R`Inverse (N au +) : la barrière monte à $V_0 + |V| = ${fm(Vb, 2)}$ V, la ZCE s'élargit : jonction bloquée, seul le courant des minoritaires passe.` },
      { k: 'Courant (Shockley, η = 1)', v: R`$I_D = I_S\,(e^{V/0{,}026} - 1) = ${Math.abs(ratio) < 1e-9 ? '0' : Math.abs(ratio) < 100 ? fm(ratio, 2) : sci(ratio, 1)}\; I_S$` },
      { k: 'ZCE', v: `Largeur de l'ordre de ${fx(W, W < 0.1 ? 3 : 2)} µm (calcul hors formulaire, dessin en échelle log). Elle s'étend surtout du côté le moins dopé.` },
      { k: 'Piège', v: `N_A est le dopage du côté P (accepteurs), N_D celui du côté N (donneurs). Doper plus augmente V₀. Les ions de la ZCE sont fixes : seuls les porteurs bougent.` },
    ] };
  },
};

// ============================================================================
// Cours 3 : la diode
// ============================================================================
const VS = 0.7;
const IS_REF = 1e-9, ETA = 1.5; // Shockley de référence : I_S = 1 nA, η = 1,5
const diodeCharge = {
  id: 'elec-diode-charge', chapters: ['elec-3'], title: 'Droite de charge de la diode',
  intro: "Une source E, une résistance R et une diode au silicium en série. La droite orange est ce que le circuit impose, la courbe bleue ce que la diode impose selon le modèle choisi. Leur intersection est le point de fonctionnement Q.",
  flat: true,
  controls: [
    { id: 'mod', type: 'select', label: 'Modèle de la diode', options: [['ideale', 'Idéale (V_D = 0)'], ['parfaite', 'Parfaite (V_D = V_S = 0,7 V)'], ['reelle', 'Réelle (V_D = V_S + r·I_D)']], value: 'reelle' },
    { id: 'E', label: 'Source E', unit: ' V', min: -1, max: 6, step: 0.1, value: 5 },
    { id: 'R', label: 'Résistance R', unit: ' Ω', min: 50, max: 500, step: 10, value: 100 },
    { id: 'r', label: 'Résistance dynamique r', unit: ' Ω', min: 1, max: 30, step: 1, value: 1, when: (P) => P.mod === 'reelle' },
  ],
  build(stage, P) {
    const vs = P.mod === 'ideale' ? 0 : VS, r = P.mod === 'reelle' ? P.r : 0, on = P.E > vs;
    const I = on ? (P.E - vs) / (P.R + r) : 0, VD = on ? vs + r * I : P.E; // A, V
    const ymax = 1.2 * 6000 / P.R, pl = plot(stage, 1.55, 0.3, { x: [-1, 6], y: [-0.14 * ymax, ymax], w: 5.4, h: 4.9, xl: T('V_D') + ' (V)', yl: T('I_D') + ' (mA)', xt: [1, 2, 3, 4, 5], yt: ticks(ymax) });
    const shock = (v) => 1e3 * IS_REF * (Math.exp(v / (ETA * VT)) - 1);
    pl.curve(shock, { color: C.white, opacity: 0.28, from: -1, to: 1.2 });
    const xTop = r ? Math.min(6, vs + r * ymax / 1e3) : vs;
    pl.poly([[-1, 0], [vs, 0], [xTop, r ? (xTop - vs) / r * 1e3 : ymax]], { color: C.em, opacity: 0.95 });
    pl.seg([Math.min(P.E, 0), (P.E - Math.min(P.E, 0)) / P.R * 1e3], [Math.max(P.E, 0), (P.E - Math.max(P.E, 0)) / P.R * 1e3], { color: M, opacity: 0.95 });
    if (P.E > 0.3) { pl.text(T('E/R'), 0, P.E / P.R * 1e3, { color: M, cls: 'small', dx: 26, dy: -8 }); pl.text(T('E'), P.E, 0, { color: M, cls: 'small', dy: -12, dx: 6 }); }
    pl.seg([VD, 0], [VD, I * 1e3], { color: C.sun, opacity: 0.35 }); pl.seg([0, I * 1e3], [VD, I * 1e3], { color: C.sun, opacity: 0.35 });
    pl.dot(VD, I * 1e3, { color: C.sun });
    pl.text('Q', VD, I * 1e3, { color: C.sun, dx: 14, dy: -12 });
    pl.text('Shockley', ETA * VT * Math.log(0.6 * ymax / (1e3 * IS_REF)), 0.6 * ymax, { cls: 'axis small', dx: -34 });
    // Schéma
    const k = kit(stage), a = [-4.8, 0.3], b = [-4.8, 2.8], c = [-2.5, 2.8], d = [-2.5, 0.3];
    k.src(a, b); k.wire([b, [-4.3, 2.8]]); k.res([-4.3, 2.8], [-3.1, 2.8]); k.wire([[-3.1, 2.8], c]);
    k.diode(c, d, { color: on ? C.sun : C.em, opacity: 0.9 }); k.wire([d, a]);
    k.txt(`E = ${fx(P.E, 1)} V`, [-4.8, 1.55], { dx: 46 }); k.txt(`R = ${fx(P.R, 0)} Ω`, [-3.7, 3.2]);
    k.cur([-2.85, 2.8], [1, 0], T('I_D'), { color: M, lz: 0.3 });
    k.txt(`${T('V_D')} = ${fx(VD, 2)} V`, [-2.5, 1.55], { color: C.em, dx: 52 });
    k.txt(on ? 'diode passante' : 'diode bloquée (interrupteur ouvert)', [-3.65, -0.15], { color: on ? C.sun : C.em });
    const Vsh = P.E > 0 ? bisect((v) => shock(v) / 1e3 - (P.E - v) / P.R, 0, P.E) : P.E, Ish = P.E > 0 ? (P.E - Vsh) / P.R : 0;
    const eq = { ideale: R`$V_D = 0$ : un fil`, parfaite: R`$V_D = V_S = 0{,}7$ V`, reelle: R`$V_D = V_S + r\,I_D$` }[P.mod];
    return { info: [
      { k: 'Droite de charge', v: R`$I_D = -\dfrac{1}{R}V_D + \dfrac{E}{R}$ : elle passe par (0 ; ${eng(P.E / P.R, 'A')}) et (${fx(P.E, 1)} V ; 0)` },
      { k: 'Modèle', v: `Passante : ${eq}. Bloquée : interrupteur ouvert, $I_D = 0$. Hypothèse passante valable si $E > ${fm(vs, 1)}$ V.` },
      { k: 'Point Q', v: on ? R`$I_D = \dfrac{E - ${P.mod === 'ideale' ? '0' : 'V_S'}}{R${r ? ' + r' : ''}}$ = ${eng(I, 'A')}, $V_D$ = ${fx(VD, 2)} V` : R`Bloquée : $I_D = 0$ et $V_D = E = ${fm(P.E, 1)}$ V (toute la tension est sur la diode)` },
      { k: 'Comparaison', v: `Avec la courbe de Shockley en gris ($I_S$ = 1 nA, η = 1,5), l'intersection donne ${eng(Ish, 'A')} et ${fx(Vsh, 2)} V. ${on ? `Résistance statique au point Q : $V_D/I_D$ = ${I > 0 && VD > 0 ? eng(VD / I, 'Ω') : '0 Ω'}.` : ''}` },
      { k: 'Piège', v: `Idéale = sans seuil, parfaite = avec seuil. On ne fait jamais la loi d'Ohm sur la diode elle-même. Si le circuit est plus compliqué, remplace-le d'abord par son Thévenin.` },
    ] };
  },
};

const redressement = {
  id: 'elec-redressement', chapters: ['elec-3'], title: 'Redressement et filtrage',
  intro: "L'entrée sinusoïdale est en bleu, la tension aux bornes de la charge en orange. Compare la simple alternance et le pont de Graëtz, ajoute un condensateur de filtrage, et déplace l'instant pour voir quelles diodes conduisent (en jaune).",
  flat: true,
  controls: [
    { id: 'm', type: 'select', label: 'Montage', options: [['simple', 'Simple alternance (1 diode)'], ['graetz', 'Pont de Graëtz (4 diodes)']], value: 'graetz' },
    { id: 'A', label: 'Amplitude de v_in', unit: ' V', min: 2, max: 20, step: 0.5, value: 10 },
    { id: 'tau', label: 'Filtrage : RC / T (0 = sans condensateur)', min: 0, max: 20, step: 0.5, value: 0 },
    { id: 't', label: 'Instant t / T', min: 0, max: 1, step: 0.02, value: 0.24 },
  ],
  build(stage, P) {
    const G = P.m === 'graetz', drop = G ? 2 * VS : VS, vin = (t) => P.A * Math.sin(2 * Math.PI * t);
    const rect = (t) => Math.max(0, (G ? Math.abs(vin(t)) : vin(t)) - drop);
    const n = 900, t0 = -3, dt = 6 / n, out = [], cond = [];
    let vc = 0;
    for (let i = 0; i <= n; i++) { const t = t0 + i * dt, rr = rect(t), dec = P.tau ? vc * Math.exp(-dt / P.tau) : 0; cond.push(rr > 0 && rr >= dec); vc = Math.max(rr, dec); out.push(vc); }
    const at = (t) => { const x = clamp((t - t0) / dt, 0, n), i = Math.floor(x), f = x - i; return out[i] + ((out[i + 1] ?? out[i]) - out[i]) * f; };
    const pl = plot(stage, 1.75, 0.3, { x: [0, 3], y: [-22, 22], w: 4.9, h: 4.9, xl: 't / T', yl: 'tension (V)', xt: [1, 2, 3], yt: [-20, -10, 10, 20] });
    pl.curve(vin, { color: C.em, opacity: 0.55 });
    pl.curve(at, { color: M, opacity: 1, n: 600 });
    const tc = 1 + P.t, ic = Math.round((tc - t0) / dt), isOn = cond[ic], pos = vin(tc) >= 0;
    pl.seg([tc, -22], [tc, 22], { color: C.sun, opacity: 0.4 });
    pl.dot(tc, at(tc), { color: C.sun }); pl.dot(tc, vin(tc), { color: C.em, size: 0.35 });
    pl.text(T(R`v_{in}`), 0.25, vin(0.25), { color: C.em, cls: 'small', dy: -12 });
    pl.text(T(R`v_{out}`), 2.5, Math.max(at(2.5), 0), { color: M, cls: 'small', dy: P.tau ? -12 : 14, dx: 26 });
    let lo = Infinity, hi = -Infinity;
    for (let i = n - Math.round(1 / dt); i <= n; i++) { lo = Math.min(lo, out[i]); hi = Math.max(hi, out[i]); }
    // Schéma
    const k = kit(stage), Y = { color: C.sun, opacity: 1 }, st = (b) => (b ? Y : { color: C.em, opacity: 0.75 });
    const xr = -2.25, load = (top, bot) => { k.res([xr, top], [xr, bot]); k.txt('R', [xr, (top + bot) / 2], { dx: -16 }); if (P.tau) { k.wire([[xr, top], [xr + 0.65, top]]); k.cap([xr + 0.65, top], [xr + 0.65, bot]); k.wire([[xr + 0.65, bot], [xr, bot]]); k.txt('C', [xr + 0.65, (top + bot) / 2], { dx: 16 }); } k.txt(T(R`v_{out}`), [xr + 0.3, top + 0.3], { color: M }); k.txt('+', [xr, top], { cls: 'axis small', dx: -10, dy: 12 }); k.txt('−', [xr, bot], { cls: 'axis small', dx: -10, dy: -12 }); };
    if (!G) {
      const a = [-4.8, 0.4], b = [-4.8, 2.6];
      k.src(a, b, { ac: true }); k.wire([b, [-4.3, 2.6]]); k.diode([-4.3, 2.6], [-3.1, 2.6], st(isOn)); k.wire([[-3.1, 2.6], [xr, 2.6]]); load(2.6, 0.4); k.wire([[xr, 0.4], a]);
      k.txt(T(R`v_{in}`), [-4.8, 1.5], { color: C.em, dx: 32 }); k.txt('D', [-3.7, 3.0], st(isOn));
    } else {
      const Tn = [-3.6, 3.0], Bn = [-3.6, 1.0], Lf = [-4.45, 2.0], Rt = [-2.75, 2.0], a = [-4.95, 1.0], b = [-4.95, 3.0];
      k.src(a, b, { ac: true }); k.wire([b, Tn]); k.wire([a, Bn]);
      const D = [[Tn, Rt, isOn && pos, 'D1', 20, -12], [Bn, Rt, isOn && !pos, 'D2', 20, 12], [Lf, Tn, isOn && !pos, 'D3', -20, -12], [Lf, Bn, isOn && pos, 'D4', -20, 12]];
      for (const [p, q, act, name, dx, dy] of D) { const s = k.diode(p, q, st(act)); k.txt(name, s.m, { ...st(act), dx, dy }); }
      k.node(Tn); k.node(Bn); k.node(Lf); k.node(Rt);
      k.wire([Rt, [xr, 2.0]]); load(2.0, 0.0); k.wire([[xr, 0.0], [-4.45, 0.0], Lf]);
      k.txt(T(R`v_{in}`), [-4.95, 2.0], { color: C.em, dy: 34 });
    }
    const who = !isOn ? (P.tau ? 'aucune : le condensateur alimente seul la charge' : 'aucune (entrée sous le seuil ou alternance bloquée)') : !G ? 'D' : pos ? 'D1 et D4 (alternance positive)' : 'D2 et D3 (alternance négative)';
    return { info: [
      { k: 'Sortie', v: (G ? R`Pont de Graëtz : $V_{out} = |V_{in}| - 2V_S$` : R`Simple alternance : $V_{out} = V_{in} - V_S$ si $V_{in} > V_S$, sinon 0`) + R`. Crête : ${fx(P.A, 1)} − ${fx(drop, 1)} = ${fx(Math.max(0, P.A - drop), 1)} V` },
      { k: 'À cet instant', v: R`$v_{in}$ = ${fx(vin(tc), 2)} V, $v_{out}$ = ${fx(at(tc), 2)} V. Diodes passantes : ${who}.` },
      { k: 'Filtrage', v: P.tau ? R`Avec $RC = ${fm(P.tau, 1)}\,T$, la sortie oscille entre ${fx(lo, 2)} V et ${fx(hi, 2)} V : ondulation de ${fx(hi - lo, 2)} V.` : `Sans condensateur, la sortie retombe à 0 ${G ? 'entre deux arches' : 'pendant toute l\'alternance négative'}.` },
      { k: 'Lecture', v: `Plus RC est grand devant la période, plus l'ondulation est faible. Le pont recharge le condensateur deux fois par période : à RC égal, il ondule environ deux fois moins que la simple alternance.` },
      { k: 'Piège', v: `Dans le pont, le courant traverse toujours deux diodes en série : on perd 2 V_S ≈ 1,4 V, pas 0,7 V. Les diodes sont prises avec le modèle parfait (V_S = 0,7 V).` },
    ] };
  },
};

const IZMAX = 20; // mA
const zener = {
  id: 'elec-zener', chapters: ['elec-3'], title: 'Régulateur à diode Zener',
  intro: "Une Zener en inverse, en parallèle sur la charge R_L. Monte la tension d'entrée V_i : tant que la Zener ne conduit pas, la charge voit un pont diviseur ; ensuite la sortie reste collée à V_Z. Regarde comment le courant I_R se partage.",
  flat: true,
  controls: [
    { id: 'Vi', label: 'Tension d\'entrée V_i', unit: ' V', min: 0, max: 30, step: 0.5, value: 12 },
    { id: 'R', label: 'Résistance série R', unit: ' kΩ', min: 0.2, max: 2, step: 0.1, value: 1 },
    { id: 'RL', label: 'Charge R_L', unit: ' kΩ', min: 0.5, max: 5, step: 0.1, value: 2.5 },
    { id: 'VZ', label: 'Tension Zener V_Z', unit: ' V', min: 3, max: 10, step: 0.5, value: 5 },
  ],
  build(stage, P) {
    const div = P.RL / (P.R + P.RL), Vmin = P.VZ / div, Vmax = P.R * IZMAX + P.VZ * (1 + P.R / P.RL);
    const VL = (v) => Math.min(v * div, P.VZ), IZ = (v) => Math.max(0, (v - P.VZ) / P.R - P.VZ / P.RL);
    const reg = P.Vi >= Vmin, vl = VL(P.Vi), IR = (P.Vi - vl) / P.R, IL = vl / P.RL, iz = IZ(P.Vi), dead = iz > IZMAX + 1e-9;
    const pl = plot(stage, 1.75, 0.3, { x: [0, 30], y: [0, 12], w: 4.9, h: 4.9, xl: T('V_i') + ' (V)', yl: T('V_L') + ' (V)', xt: [10, 20, 30], yt: [2, 4, 6, 8, 10] });
    pl.curve((v) => v * div, { color: C.white, opacity: 0.22, to: Math.min(30, 12 / div) });
    pl.curve(VL, { color: C.em, opacity: 0.95, to: Math.min(30, Vmax) });
    if (Vmax < 30) { pl.curve(VL, { color: C.pos, opacity: 0.7, from: Vmax }); pl.seg([Vmax, 0], [Vmax, P.VZ], { color: C.pos, opacity: 0.35 }); pl.text(T(R`V_{i,max}`), Vmax, 0, { color: C.pos, cls: 'small', dy: -12, dx: 4 }); }
    pl.seg([Vmin, 0], [Vmin, P.VZ], { color: C.em, opacity: 0.35 }); pl.text(T(R`V_{i,min}`), Vmin, 0, { color: C.em, cls: 'small', dy: -12, dx: 4 });
    pl.text(T('V_Z'), 0, P.VZ, { color: C.em, cls: 'small', dx: 18, dy: -10 }); pl.seg([0, P.VZ], [Vmin, P.VZ], { color: C.em, opacity: 0.2 });
    pl.seg([P.Vi, 0], [P.Vi, vl], { color: C.sun, opacity: 0.35 }); pl.dot(P.Vi, vl, { color: C.sun });
    pl.text('pont diviseur seul', Math.min(26, 10.5 / div), 11, { cls: 'axis small', dx: -62 });
    // Schéma
    const k = kit(stage), a = [-4.9, 0.4], b = [-4.9, 2.9], A = [-3.3, 2.9], zc = reg ? { color: C.sun, opacity: 1 } : { color: C.em, opacity: 0.8 };
    k.src(a, b); k.wire([b, [-4.7, 2.9]]); k.res([-4.7, 2.9], [-3.6, 2.9]); k.wire([[-3.6, 2.9], A, [-2.2, 2.9]]); k.node(A);
    k.diode([-3.3, 0.4], A, { ...zc, zener: true }); k.res([-2.2, 2.9], [-2.2, 0.4]); k.wire([[-2.2, 0.4], a]); k.node([-3.3, 0.4]);
    k.txt(`${T('V_i')} = ${fx(P.Vi, 1)} V`, [-4.75, 0.4], { dy: 14 }); k.txt('R', [-4.15, 2.9], { dy: 16 });
    k.cur([-3.55, 2.9], [1, 0], `${T('I_R')} = ${fx(IR, 2)} mA`, { color: M, lz: 0.4, lx: -0.5 });
    k.cur([-3.3, 2.4], [0, -1], `${T('I_Z')} = ${fx(iz, 2)} mA`, { ...zc, lx: 0, lz: -2.45 });
    k.cur([-2.2, 2.55], [0, -1], `${T('I_L')} = ${fx(IL, 2)} mA`, { color: C.em, lx: 0.3, lz: -2.9 });
    k.txt(`${T('V_L')} = ${fx(vl, 2)} V`, [-2.2, 3.3], { color: C.sun });
    k.txt(T('R_L'), [-2.2, 1.65], { dx: 22 });
    k.txt(dead ? 'I_Z dépasse I_Z,max : Zener détruite' : reg ? 'Zener passante en inverse : régulation' : 'Zener bloquée : pas de régulation', [-3.5, -0.75], { color: dead ? C.pos : zc.color });
    return {
      info: [
        { k: 'Les trois équations', v: R`$I_R = \dfrac{V_i - V_Z}{R}$, $I_R = I_Z + I_L$, $I_L = \dfrac{V_Z}{R_L}$, avec $0 \le I_Z \le I_{Z,max}$ (ici ${IZMAX} mA)` },
        { k: 'État', v: reg ? R`Régulation : $V_L = V_Z = ${fm(P.VZ, 1)}$ V. $I_R$ = ${fx(IR, 2)} mA = $I_Z$ (${fx(iz, 2)}) + $I_L$ (${fx(IL, 2)})${dead ? '. Attention : $I_Z > I_{Z,max}$, la Zener est détruite.' : ''}` : R`Zener bloquée ($I_Z = 0$) : $V_L = V_i\,\dfrac{R_L}{R + R_L} = ${fm(vl, 2)}$ V $< V_Z$` },
        { k: 'Plage d\'entrée', v: R`$V_{i,min} = V_Z\,\dfrac{R + R_L}{R_L} = ${fm(Vmin, 1)}$ V ; $V_{i,max} = R\,I_{Z,max} + V_Z\left(1 + \dfrac{R}{R_L}\right) = ${fm(Vmax, 1)}$ V` },
        { k: 'Lecture', v: `Une limite se trouve en posant I_Z = 0, l'autre en posant I_Z = I_Z,max. Quand V_i monte, tout le courant en plus passe dans la Zener : I_L ne bouge plus.` },
      ],
      plots: [{ title: 'I_Z en fonction de V_i (mA)', f: IZ, x0: 0, x1: 30, mark: P.Vi, xl: 'V_i (V)', breaks: [{ x: Vmin, label: 'min' }, ...(Vmax < 30 ? [{ x: Vmax, label: 'max' }] : [])] }],
    };
  },
};

// ============================================================================
// Cours 4 : transistor bipolaire en statique
// ============================================================================
const VBE = 0.7, VCESAT = 0.2;
const bjtStatique = {
  id: 'elec-bjt-statique', chapters: ['elec-4'], title: 'Droite de charge et point Q',
  intro: "Émetteur commun polarisé par la base (NPN, silicium). La droite orange est la droite de charge statique, les courbes bleues le réseau I_C(V_CE) du transistor. Joue sur R_B, R_C et β : le point Q glisse du blocage à la saturation.",
  flat: true,
  controls: [
    { id: 'VCC', label: 'Alimentation V_CC', unit: ' V', min: 5, max: 15, step: 1, value: 15 },
    { id: 'VBB', label: 'Source de base V_BB', unit: ' V', min: 0, max: 10, step: 0.1, value: 10 },
    { id: 'RB', label: 'Résistance R_B', unit: ' kΩ', min: 10, max: 500, step: 5, value: 200 },
    { id: 'RC', label: 'Résistance R_C', unit: ' kΩ', min: 1, max: 5, step: 0.1, value: 1 },
    { id: 'beta', label: 'Gain β', min: 50, max: 300, step: 10, value: 100 },
  ],
  build(stage, P) {
    const IB = Math.max(0, (P.VBB - VBE) / P.RB), ICs = (P.VCC - VCESAT) / P.RC; // mA
    const mode = IB <= 0 ? 'bloque' : P.beta * IB >= ICs ? 'sature' : 'lineaire';
    const IC = mode === 'bloque' ? 0 : mode === 'sature' ? ICs : P.beta * IB, VCE = P.VCC - P.RC * IC;
    const ymax = 16, pl = plot(stage, 1.75, 0.3, { x: [0, 16], y: [0, ymax], w: 4.9, h: 4.9, xl: T('V_{CE}') + ' (V)', yl: T('I_C') + ' (mA)', xt: [5, 10, 15], yt: [5, 10, 15] });
    const car = (ib) => (v) => P.beta * ib * Math.min(1, v / VCESAT);
    for (const ib of [20, 40, 60, 80, 100, 120, 140]) if (P.beta * ib / 1e3 < ymax) {
      pl.curve(car(ib / 1e3), { color: C.em, opacity: 0.3, n: 320 });
      if (ib === 20 || ib === 60) pl.text(`${T('I_B')} = ${ib} µA`, 13.2, P.beta * ib / 1e3, { color: C.em, cls: 'small', dy: -9 });
    }
    if (IB > 0 && P.beta * IB < ymax) pl.curve(car(IB), { color: C.em, opacity: 1, n: 320 });
    pl.seg([0, P.VCC / P.RC], [P.VCC, 0], { color: M, opacity: 0.95 });
    pl.text(T(R`V_{CC}/R_C`), 0, P.VCC / P.RC, { color: M, cls: 'small', dx: 34, dy: -9 }); pl.text(T(R`V_{CC}`), P.VCC, 0, { color: M, cls: 'small', dy: -11, dx: 4 });
    pl.seg([VCE, 0], [VCE, IC], { color: C.sun, opacity: 0.35 }); pl.seg([0, IC], [VCE, IC], { color: C.sun, opacity: 0.35 });
    pl.dot(VCE, IC, { color: C.sun }); pl.text('Q', VCE, IC, { color: C.sun, dx: 13, dy: mode === 'sature' ? 16 : -13 });
    pl.text('saturation', 0.2, 0, { cls: 'axis small', dy: 14, dx: 10 }); pl.text('blocage', 12.5, 0, { cls: 'axis small', dy: 14 });
    // Schéma
    const k = kit(stage), t = k.npn([-3.3, 1.5], { color: C.sun, opacity: 1 });
    k.wire([t.E, [-3.08, 0.5]]); k.gnd([-3.08, 0.5]);
    k.res(t.C, [-3.08, 3.3]); k.wire([[-3.4, 3.3], [-2.76, 3.3]]); k.txt(`${T('V_{CC}')} = ${fx(P.VCC, 0)} V`, [-3.08, 3.6]);
    k.src([-4.9, 0.5], [-4.9, 1.5]); k.gnd([-4.9, 0.5]); k.res([-4.9, 1.5], t.B);
    k.txt(`${T('V_{BB}')} = ${fx(P.VBB, 1)} V`, [-4.9, 1.0], { dx: 46, dy: 12 }); k.txt(`${T('R_B')} = ${fx(P.RB, 0)} kΩ`, [-4.35, 1.5], { dy: -34 });
    k.txt(`${T('R_C')} = ${fx(P.RC, 1)} kΩ`, [-3.08, 2.6], { dx: 50 });
    k.cur([-4.0, 1.5], [1, 0], `${T('I_B')} = ${fx(IB * 1e3, 1)} µA`, { color: C.em, lz: -0.32, lx: -0.2 });
    k.cur([-3.08, 2.15], [0, -1], `${T('I_C')} = ${fx(IC, 2)} mA`, { color: M, lx: 0.85, lz: -0.1 });
    k.txt(`${T('V_{CE}')} = ${fx(VCE, 2)} V`, [-2.3, 1.2], { color: C.sun });
    const nom = { bloque: 'bloqué (interrupteur ouvert)', lineaire: 'linéaire (amplification)', sature: 'saturé (interrupteur fermé)' }[mode];
    k.txt(nom, [-3.6, -0.05], { color: C.sun });
    const RBlim = P.VBB > VBE ? P.beta * (P.VBB - VBE) / ICs : 0;
    return {
      info: [
        { k: 'Maille de base', v: P.VBB > VBE ? R`$I_B = \dfrac{V_{BB} - V_{BE}}{R_B} = \dfrac{${fm(P.VBB, 1)} - 0{,}7}{${fx(P.RB, 0)}\text{ k}\Omega}$ = ${fx(IB * 1e3, 1)} µA` : R`$V_{BB} < 0{,}7$ V : la jonction BE est bloquée, $I_B = 0$` },
        { k: 'Droite de charge', v: R`$I_C = \dfrac{V_{CC} - V_{CE}}{R_C}$, de (0 ; $V_{CC}/R_C$ = ${fx(P.VCC / P.RC, 2)} mA) à ($V_{CC}$ = ${fx(P.VCC, 0)} V ; 0)` },
        { k: 'Test de saturation', v: R`$\beta I_B$ = ${fx(P.beta * IB, 2)} mA ${P.beta * IB >= ICs ? '≥' : '<'} $I_{C,sat} = \dfrac{V_{CC} - V_{CE,sat}}{R_C}$ = ${fx(ICs, 2)} mA (avec $V_{CE,sat}$ = 0,2 V)` },
        { k: 'Point Q', v: `Mode ${nom} : $I_C$ = ${fx(IC, 2)} mA, $V_{CE}$ = ${fx(VCE, 2)} V.` + (mode === 'lineaire' && VCE < 0.7 ? ' Attention : $V_{CE} < 0{,}7$ V, la jonction BC devient passante : avec le critère du cours ($V_{BC} \\ge 0$), la saturation commence déjà.' : '') },
        { k: 'Lecture', v: `Diminuer R_B augmente I_B : Q remonte la droite vers la saturation. R_C change la pente de la droite, β l'écartement des courbes. Comme I_C = β I_B, ce montage dépend beaucoup de β : c'est son défaut.` },
      ],
      plots: RBlim > 10 ? [{ title: 'V_CE selon R_B (V), saturé à gauche du trait', f: (rb) => Math.max(VCESAT, P.VCC - P.RC * P.beta * (P.VBB - VBE) / rb), x0: 10, x1: 500, mark: P.RB, xl: 'R_B (kΩ)', breaks: RBlim < 500 ? [{ x: RBlim, label: `${fx(RBlim, 0)} kΩ` }] : [] }] : [],
    };
  },
};

// ============================================================================
// Cours 5 : transistor bipolaire en dynamique (montage de référence du cours)
// ============================================================================
const AMP = { VCC: 10, R1: 10, RC: 3.6, RE: 1 }; // V, kΩ
const bjtDynamique = {
  id: 'elec-bjt-dynamique', chapters: ['elec-5'], title: 'Petit signal, gain et écrêtage',
  intro: "L'émetteur commun du cours (V_CC = 10 V, R1 = 10 kΩ, R_C = 3,6 kΩ, R_E = 1 kΩ). R2 place le point de repos Q, puis le signal fait osciller le transistor autour de Q. Monte l'amplitude ou déplace Q : la sortie finit par s'écrêter.",
  flat: true,
  controls: [
    { id: 'R2', label: 'Résistance R2 (place le point Q)', unit: ' kΩ', min: 1.2, max: 4.4, step: 0.1, value: 2.2 },
    { id: 'vin', label: 'Amplitude crête de v_in', unit: ' mV', min: 1, max: 60, step: 1, value: 10 },
    { id: 'C3', type: 'toggle', label: 'Condensateur C3 (découple R_E)', value: true },
  ],
  build(stage, P) {
    const { VCC, R1, RC, RE } = AMP, VB = VCC * P.R2 / (R1 + P.R2), VE = VB - VBE, sat = VE / RE >= (VCC - VCESAT) / (RC + RE);
    const IC = sat ? (VCC - VCESAT) / (RC + RE) : VE / RE, VCE = VCC - (RC + RE) * IC, rE = 26 / IC / 1e3; // mA, V, kΩ
    const Rac = P.C3 ? RC : RC + RE, Av = -RC / (rE + (P.C3 ? 0 : RE));
    const up = IC * RC, down = (VCE - VCESAT) * RC / Rac; // excursions max de v_out (V) : vers le blocage, vers la saturation
    const ideal = (t) => Av * P.vin / 1e3 * Math.sin(2 * Math.PI * t), vout = (t) => clamp(ideal(t), -down, up);
    const peak = Math.abs(Av) * P.vin / 1e3, clip = peak > Math.min(up, down) + 1e-9;
    // Plan (V_CE, I_C)
    const p1 = plot(stage, 1.75, 2.0, { x: [0, 10.5], y: [0, 2.9], w: 4.9, h: 2.6, xl: T('V_{CE}') + ' (V)', yl: T('I_C') + ' (mA)', xt: [2, 4, 6, 8, 10], yt: [1, 2] });
    p1.seg([0, VCC / (RC + RE)], [VCC, 0], { color: M, opacity: 0.9 });
    p1.curve((v) => IC - (v - VCE) / Rac, { color: C.white, opacity: 0.3, from: VCESAT, to: Math.min(10.5, VCE + IC * Rac) });
    const ia = clamp(peak / RC, 0, down / RC), ib = clamp(peak / RC, 0, up / RC); // excursion de i_c (mA)
    p1.seg([VCE - ia * Rac, IC + ia], [VCE + ib * Rac, IC - ib], { color: C.sun, opacity: 1 });
    p1.dot(VCE - ia * Rac, IC + ia, { color: C.sun, size: 0.28 }); p1.dot(VCE + ib * Rac, IC - ib, { color: C.sun, size: 0.28 });
    p1.dot(VCE, IC, { color: C.sun }); p1.text('Q', VCE, IC, { color: C.sun, dx: 12, dy: -13 });
    p1.text('droite de charge statique', 7.2, 2.6, { color: M, cls: 'small' });
    // Signaux
    const p2 = plot(stage, 1.75, -1.75, { x: [0, 2], y: [-9, 9], w: 4.9, h: 2.9, xl: 't / T', yl: T(R`v_{out}`) + ' (V)', xt: [1, 2], yt: [-8, -4, 4, 8] });
    p2.curve((t) => P.vin / 10 * Math.sin(2 * Math.PI * t), { color: C.em, opacity: 0.6 });
    p2.curve(ideal, { color: C.white, opacity: 0.25 });
    p2.curve(vout, { color: M, opacity: 1, n: 400 });
    if (up < 9) p2.seg([0, up], [2, up], { color: C.sun, opacity: 0.3 });
    if (down < 9) p2.seg([0, -down], [2, -down], { color: C.sun, opacity: 0.3 });
    p2.text('blocage', 2, Math.min(up, 8.6), { cls: 'axis small', dx: -26, dy: -9 }); p2.text('saturation', 2, -Math.min(down, 8.6), { cls: 'axis small', dx: -32, dy: 10 });
    p2.text(`${T(R`v_{in}`)} × 100`, 1.25, P.vin / 10, { color: C.em, cls: 'small', dy: -10 });
    // Schéma
    const k = kit(stage), t = k.npn([-3.3, 1.5]), Y = { color: C.sun, opacity: 1 };
    k.wire([[-4.3, 3.6], [-3.08, 3.6]]); k.txt(`${T('V_{CC}')} = 10 V`, [-3.7, 3.9]);
    k.res([-4.3, 3.6], [-4.3, 1.5]); k.res([-4.3, 1.5], [-4.3, -0.6], Y); k.gnd([-4.3, -0.6]); k.wire([[-4.3, 1.5], t.B]); k.node([-4.3, 1.5]);
    k.res([-3.08, 3.6], t.C); k.res(t.E, [-3.08, -0.6]); k.gnd([-3.08, -0.6]);
    k.cap([-5.0, 1.5], [-4.3, 1.5]); k.txt(T(R`v_{in}`), [-5.0, 1.5], { color: C.em, dy: -14 });
    k.node([-3.08, 2.25]); k.cap([-3.08, 2.25], [-2.3, 2.25]); k.txt(T(R`v_{out}`), [-2.2, 2.25], { color: M, dy: -14 });
    if (P.C3) { k.wire([[-3.08, 0.75], [-2.45, 0.75]]); k.cap([-2.45, 0.75], [-2.45, -0.6]); k.wire([[-2.45, -0.6], [-3.08, -0.6]]); k.txt(T('C_3'), [-2.45, 0.1], { dx: 18 }); }
    k.txt(T('R_1'), [-4.3, 2.55], { dx: -18 }); k.txt(T('R_2'), [-4.3, 0.45], { dx: -18, color: C.sun }); k.txt(T('R_C'), [-3.08, 2.9], { dx: 18 }); k.txt(T('R_E'), [-3.08, 0.0], { dx: -18 });
    return { info: [
      { k: 'Point de repos (DC)', v: R`$V_B = V_{CC}\dfrac{R_2}{R_1 + R_2}$ = ${fx(VB, 2)} V, $V_E = V_B - 0{,}7$ = ${fx(VE, 2)} V, $I_C \approx I_E = V_E/R_E$ = ${fx(IC, 2)} mA, $V_{CE}$ = ${fx(VCE, 2)} V` + (sat ? '. Le transistor est saturé au repos : plus d\'amplification possible.' : '') },
      { k: 'Modèle petit signal', v: R`$r_E = \dfrac{26\text{ mV}}{I_E}$ = ${fx(rE * 1e3, 1)} Ω` },
      { k: 'Gain à vide', v: (P.C3 ? R`$A_V \approx -\dfrac{R_C}{r_E}$` : R`Sans $C_3$ : $A_V \approx -\dfrac{R_C}{R_E + r_E}$`) + ` = ${fx(Av, Math.abs(Av) < 10 ? 2 : 0)}, soit ${fx(20 * Math.log10(Math.abs(Av)), 1)} dB. Le signe moins : sortie en opposition de phase.` },
      { k: 'Sortie', v: R`Crête demandée $|A_V|\,v_{in}$ = ${fx(peak, 2)} V. Excursion possible : ${fx(up, 2)} V vers le blocage ($R_C I_C$), ${fx(Math.max(0, down), 2)} V vers la saturation. ${clip ? 'La sortie est écrêtée.' : 'Pas d\'écrêtage.'}` },
      { k: 'Lecture', v: `On fait toujours le DC avant l'AC : r_E dépend de I_E. Q trop bas : la sortie s'écrête côté blocage. Q trop haut : côté saturation. Le trait gris est la droite suivie en AC (pente −1/R_C quand C3 court-circuite R_E). Modèle linéaire, exact seulement pour de petits signaux.` },
    ] };
  },
};

// ============================================================================
// Cours 6 : JFET, des deux caractéristiques au point de polarisation
// ============================================================================
const JF = { IDSS: 8, VOFF: -4, VDD: 24, R1: 2100, R2: 270 }; // mA, V, kΩ : exemple du cours
const jfetId = (vgs, vds) => {
  const vov = vgs - JF.VOFF, VP = -JF.VOFF;
  if (vov <= 0 || vds <= 0) return 0;
  return vds >= vov ? JF.IDSS * (vov / VP) ** 2 : JF.IDSS * (2 * vov * vds - vds * vds) / (VP * VP);
};
const fet = {
  id: 'elec-fet-polarisation', chapters: ['elec-6'], title: 'JFET : caractéristiques et point Q',
  intro: "JFET canal N du cours (I_DSS = 8 mA, V_GS,off = −4 V, V_DD = 24 V). À gauche la caractéristique de transfert I_D(V_GS), à droite le réseau de sortie I_D(V_DS). Les droites orange viennent du circuit : leur intersection avec les courbes donne le même point Q des deux côtés.",
  flat: true,
  controls: [
    { id: 'pol', type: 'select', label: 'Polarisation', options: [['pont', 'Pont diviseur (R1 = 2,1 MΩ, R2 = 270 kΩ)'], ['auto', 'Autopolarisation (R_G à la masse, V_G = 0)']], value: 'pont' },
    { id: 'RS', label: 'Résistance de source R_S', unit: ' kΩ', min: (P) => (P.pol === 'pont' ? 0.4 : 0.1), max: 3, step: 0.1, value: 1.5 },
    { id: 'RD', label: 'Résistance de drain R_D', unit: ' kΩ', min: 0.5, max: 8, step: 0.1, value: 2.4 },
  ],
  build(stage, P) {
    const { IDSS, VOFF, VDD } = JF, VP = -VOFF, VG = P.pol === 'pont' ? VDD * JF.R2 / (JF.R1 + JF.R2) : 0, Rt = P.RD + P.RS;
    const ID = bisect((i) => jfetId(VG - P.RS * i, VDD - Rt * i) - i, 0, VDD / Rt), VGS = VG - P.RS * ID, VDS = VDD - Rt * ID, active = VDS >= VGS - VOFF;
    // Second degré du cours (hypothèse zone active) : a·V² + b·V + c = 0
    const kq = P.RS * IDSS, a = kq / (VOFF * VOFF), b = 1 - 2 * kq / VOFF, c = kq - VG, dl = Math.sqrt(b * b - 4 * a * c), r1 = (-b - dl) / (2 * a), r2 = (-b + dl) / (2 * a);
    const gm = -(2 * IDSS / VOFF) * (1 - VGS / VOFF), ymax = 9.5, cz = 0.55, hh = 4.5;
    const p1 = plot(stage, -3.3, cz, { x: [-4.6, 3.2], y: [0, ymax], w: 3.2, h: hh, xl: T('V_{GS}'), yl: T('I_D') + ' (mA)', xt: [-4, -2, 2], yt: [2, 4, 8] });
    p1.curve((v) => IDSS * (1 - v / VOFF) ** 2, { color: C.em, opacity: 0.95, from: VOFF, to: 0 });
    p1.curve((v) => (VG - v) / P.RS, { color: M, opacity: 0.95 });
    if (active) p1.curve((v) => ID + gm * (v - VGS), { color: C.white, opacity: 0.35, from: VGS - 0.7, to: VGS + 0.7 });
    p1.dot(VGS, ID, { color: C.sun }); p1.text('Q', VGS, ID, { color: C.sun, dx: -12, dy: -12 });
    p1.text(T(R`I_{DSS}`), 0, IDSS, { color: C.em, cls: 'small', dx: 22 });
    if (VG > 0) p1.text(T('V_G'), VG, 0, { color: M, cls: 'small', dy: -11, dx: 8 });
    const p2 = plot(stage, 2.0, cz, { x: [0, 26], y: [0, ymax], w: 4.5, h: hh, xl: T('V_{DS}') + ' (V)', yl: '', xt: [5, 10, 15, 20, 25], yt: [2, 4, 6, 8] });
    for (const vg of [0, -1, -2, -3]) { p2.curve((v) => jfetId(vg, v), { color: C.em, opacity: 0.3, n: 400 }); p2.text(`${vg} V`, 26, jfetId(vg, 26), { color: C.em, cls: 'small', dx: -14, dy: -8 }); }
    p2.curve((v) => jfetId(VGS, v), { color: C.em, opacity: 1, n: 400 });
    p2.curve((v) => IDSS * (v / VP) ** 2, { color: C.white, opacity: 0.3, to: VP });
    p2.seg([0, VDD / Rt], [VDD, 0], { color: M, opacity: 0.95 });
    p2.dot(VDS, ID, { color: C.sun }); p2.text('Q', VDS, ID, { color: C.sun, dx: 12, dy: -12 });
    stage.line([p1.Q(VGS, ID), p2.Q(VDS, ID)], { color: C.sun, opacity: 0.3 });
    p2.text('ohmique', 1.2, ymax * 0.97, { cls: 'axis small', dx: 20 }); p2.text('zone active', 14, ymax * 0.97, { cls: 'axis small' });
    p2.text(`${T('V_{GS}')} =`, 23.3, IDSS, { color: C.em, cls: 'small', dy: -8, dx: -22 });
    const ok = (v) => v > VOFF && v <= 0;
    return { info: [
      { k: 'Grille', v: P.pol === 'pont' ? R`$I_G = 0$, donc $V_G = V_{Th} = V_{DD}\dfrac{R_2}{R_1 + R_2}$ = ${fx(VG, 3)} V` : R`$I_G = 0$ : aucune chute dans $R_G$, donc $V_G = 0$ et $V_{GS} = -R_S I_D$` },
      { k: 'Deux équations', v: R`$I_D = \dfrac{V_G - V_{GS}}{R_S}$ (droite orange) et $I_D = I_{DSS}\left(1 - \dfrac{V_{GS}}{V_{GS,off}}\right)^2$ (parabole). Second degré : $${fm(a, 3)}\,V_{GS}^2 + ${fm(b, 2)}\,V_{GS} + ${fm(c, 3)} = 0$` },
      { k: 'Racines', v: `$V_{GS}$ = ${fx(r1, 3)} V ou ${fx(r2, 3)} V. On garde celle entre $V_{GS,off}$ = −4 V et 0 : ${ok(r2) ? fx(r2, 3) + ' V' : 'aucune ne convient avec cette hypothèse'}.${active ? '' : ' Mais la vérification de la zone active échoue (voir Régime) : ce résultat est à rejeter, le vrai point Q est ailleurs.'}` },
      { k: 'Point Q', v: R`$V_{GS}$ = ${fx(VGS, 3)} V, $I_D$ = ${fx(ID, 3)} mA, $V_{DS} = V_{DD} - (R_D + R_S)\,I_D$ = ${fx(VDS, 2)} V.${active ? R` Pente de la parabole au point Q : $g_m$ = ${fx(gm, 2)} mS (trait gris).` : ''}` },
      { k: 'Régime', v: active ? R`Zone active : $V_{DS}$ = ${fx(VDS, 2)} V dépasse $V_{GS} - V_{GS,off}$ = ${fx(VGS - VOFF, 2)} V (courbe grise de pincement). Le cours vérifie plus simplement $V_{DS} > V_P$ = 4 V${VDS > VP ? '' : ', test non rempli ici'}.` : R`Zone ohmique : $V_{DS}$ = ${fx(VDS, 2)} V est sous $V_{GS} - V_{GS,off}$ = ${fx(VGS - VOFF, 2)} V. La formule quadratique ne s'applique plus : le JFET se comporte comme une résistance. Diminue $R_D$.` },
    ] };
  },
};

// ============================================================================
// Cours 7 : inverseur et portes CMOS
// ============================================================================
const MOS = { VDD: 5, VT: 1, K: 2.5, RD: 10 }; // V, V, mA/V², kΩ (R_DS ≈ 100 Ω à V_GS = 5 V, comme dans le cours)
const mosId = (vgs, vds) => { const vov = vgs - MOS.VT; return vov <= 0 || vds <= 0 ? 0 : vds >= vov ? MOS.K / 2 * vov * vov : MOS.K * (vov * vds - vds * vds / 2); };
const etat = (vgs, vds) => (vgs <= MOS.VT ? 'bloqué' : vds >= vgs - MOS.VT ? 'passant (zone active)' : 'passant (ohmique)');
const inverseur = {
  id: 'elec-cmos-inverseur', chapters: ['elec-7'], title: 'Inverseur : nMOS + R_D ou CMOS',
  intro: "Deux façons de faire un inverseur sous V_DD = 5 V. Fais varier V_in de 0 à 5 V : la courbe bleue est la sortie V_out, le transistor passant est en jaune. Compare le courant consommé au repos dans les deux montages.",
  flat: true,
  controls: [
    { id: 'm', type: 'select', label: 'Montage', options: [['cmos', 'CMOS (pMOS en haut, nMOS en bas)'], ['rd', 'nMOS et résistance R_D = 10 kΩ']], value: 'cmos' },
    { id: 'vin', label: 'Tension d\'entrée V_in', unit: ' V', min: 0, max: 5, step: 0.05, value: 0 },
  ],
  build(stage, P) {
    const { VDD, VT, RD } = MOS, cm = P.m === 'cmos';
    const out = (vi) => bisect(cm ? (vo) => mosId(vi, vo) - mosId(VDD - vi, VDD - vo) : (vo) => mosId(vi, vo) - (VDD - vo) / RD, 0, VDD);
    const cur = (vi) => { const vo = out(vi); return cm ? Math.min(mosId(vi, vo), mosId(VDD - vi, VDD - vo)) : (VDD - vo) / RD; };
    const vo = out(P.vin), I = cur(P.vin), nOn = P.vin > VT, pOn = VDD - P.vin > VT;
    const pl = plot(stage, 1.75, 0.3, { x: [0, 5.4], y: [0, 5.6], w: 4.9, h: 4.9, xl: T(R`V_{in}`) + ' (V)', yl: T(R`V_{out}`) + ' (V)', xt: [1, 2, 3, 4, 5], yt: [1, 2, 3, 4, 5] });
    pl.curve(out, { color: C.em, opacity: 0.95, n: 540, to: 5 });
    pl.seg([VT, 0], [VT, 5.3], { color: C.white, opacity: 0.18 }); pl.text(T('V_T'), VT, 5.3, { cls: 'axis small', dy: -8 });
    if (cm) { pl.seg([VDD - VT, 0], [VDD - VT, 5.3], { color: C.white, opacity: 0.18 }); pl.text(T(R`V_{DD} - |V_{Tp}|`), VDD - VT, 5.3, { cls: 'axis small', dy: -8 }); }
    pl.seg([P.vin, 0], [P.vin, vo], { color: C.sun, opacity: 0.35 }); pl.seg([0, vo], [P.vin, vo], { color: C.sun, opacity: 0.35 });
    pl.dot(P.vin, vo, { color: C.sun });
    pl.text('sortie à 1', 0.5, 5, { color: C.em, cls: 'small', dy: 14 }); pl.text('sortie à 0', 4.5, cm ? 0 : out(4.5), { color: C.em, cls: 'small', dy: -12 });
    // Schéma
    const k = kit(stage), st = (b) => ({ color: b ? C.sun : C.em, opacity: b ? 1 : 0.45 }), x = -3.3;
    k.wire([[x - 0.5, 3.4], [x + 0.5, 3.4]]); k.txt(`${T('V_{DD}')} = 5 V`, [x, 3.7]);
    const n = k.mos([x - 0.2, 0.3], st(nOn)); k.wire([n.bot, [x, -0.5]]); k.gnd([x, -0.5]);
    if (cm) { const p = k.mos([x - 0.2, 2.2], { ...st(pOn), p: true }); k.wire([p.top, [x, 3.4]]); k.wire([p.bot, n.top]); k.wire([p.G, n.G]); k.txt('pMOS : ' + etat(VDD - P.vin, VDD - vo), [x + 0.25, 2.2], { ...st(pOn), opacity: 1, dx: 62 }); }
    else { k.res([x, 3.4], [x, 1.5]); k.wire([[x, 1.5], n.top]); k.wire([[x - 0.8, 1.25], n.G]); k.txt(T('R_D'), [x, 2.45], { dx: 20 }); }
    k.txt('nMOS : ' + etat(P.vin, vo), [x + 0.25, 0.3], { ...st(nOn), opacity: 1, dx: 62 });
    k.node([x - 0.8, 1.25]); k.wire([[x - 1.6, 1.25], [x - 0.8, 1.25]]); k.txt(`${T(R`V_{in}`)} = ${fx(P.vin, 2)} V`, [x - 1.3, 1.25], { color: C.sun, dy: -14 });
    k.node([x, 1.25]); k.wire([[x, 1.25], [x + 0.9, 1.25]]); k.txt(`${T(R`V_{out}`)} = ${fx(vo, 2)} V`, [x + 1.15, 1.25], { color: C.em, dy: -14 });
    k.cur([x, 2.95], [0, -1], `I = ${eng(I / 1e3, 'A')}`, { color: M, lx: -0.75, lz: 0 });
    const logic = vo > VDD / 2 ? 1 : 0;
    return {
      info: [
        { k: 'État', v: `$V_{in}$ = ${fx(P.vin, 2)} V : nMOS ${etat(P.vin, vo)}${cm ? `, pMOS ${etat(VDD - P.vin, VDD - vo)}` : ''}. $V_{out}$ = ${fx(vo, 2)} V, soit un ${logic} logique.` },
        { k: 'Règle', v: cm ? R`nMOS passant si $V_{GS} > V_T$ (entrée à 1) : il tire la sortie vers 0. pMOS passant si l'entrée est à 0 : il tire la sortie vers $V_{DD}$.` : R`nMOS bloqué : aucun courant dans $R_D$, $V_{out} = V_{DD}$. nMOS passant : pont diviseur, $V_{out} = V_{DD}\dfrac{R_{DS}}{R_{DS} + R_D} \approx 0$ si $R_D \gg R_{DS}$.` },
        { k: 'Consommation', v: R`$I$ = ${eng(I / 1e3, 'A')}, soit $P = V_{DD}\,I$ = ${eng(VDD * I / 1e3, 'W')}` },
        { k: 'Lecture', v: cm ? `Au repos (entrée à 0 ou à 5 V), il y a toujours un interrupteur ouvert entre V_DD et la masse : courant nul. Le CMOS ne consomme que pendant la commutation, au milieu de la courbe.` : `Entrée à 1 : un courant de 0,5 mA passe en permanence dans R_D, soit 2,5 mW par porte même sans rien faire. Et une résistance prend plus de place qu'un MOS. D'où le CMOS.` },
        { k: 'Modèle', v: R`$I_D = \tfrac12 K_n \tfrac{W}{L}(V_{GS} - V_T)^2$ en zone active, avec ici $V_T$ = 1 V et $K_n W/L$ = 2,5 mA/V² (valeurs choisies pour retrouver $R_{DS} \approx 100\ \Omega$).` },
      ],
      plots: [{ title: 'Courant consommé selon V_in (mA)', f: cur, x0: 0, x1: 5, mark: P.vin, xl: 'V_in (V)' }],
    };
  },
};

const GATES = {
  not: { nom: 'NOT', pun: 'un', pdn: 'un', y: (a) => 1 - a, eqP: R`Y = \bar A`, eqN: R`\bar Y = A`, n: 2 },
  nand: { nom: 'NAND', pun: 'par', pdn: 'ser', y: (a, b) => 1 - a * b, eqP: R`Y = \overline{A\cdot B} = \bar A + \bar B`, eqN: R`\bar Y = A\cdot B`, n: 4 },
  nor: { nom: 'NOR', pun: 'ser', pdn: 'par', y: (a, b) => 1 - Math.max(a, b), eqP: R`Y = \overline{A + B} = \bar A\cdot\bar B`, eqN: R`\bar Y = A + B`, n: 4 },
};
const portes = {
  id: 'elec-cmos-portes', chapters: ['elec-7'], title: 'Portes CMOS : NOT, NAND, NOR',
  intro: "Réseau P (pMOS) en haut vers V_DD, réseau N (nMOS) en bas vers la masse. Change les entrées : les transistors passants sont en jaune. Un seul des deux réseaux conduit à la fois, et il impose la sortie Y.",
  flat: true,
  controls: [
    { id: 'g', type: 'select', label: 'Porte', options: [['not', 'NOT (inverseur)'], ['nand', 'NAND'], ['nor', 'NOR']], value: 'nand' },
    { id: 'A', type: 'toggle', label: 'Entrée A = 1', value: true },
    { id: 'B', type: 'toggle', label: 'Entrée B = 1', value: false, when: (P) => P.g !== 'not' },
  ],
  build(stage, P) {
    const G = GATES[P.g], A = P.A ? 1 : 0, B = P.g === 'not' ? A : P.B ? 1 : 0, Y = G.y(A, B), k = kit(stage), x0 = -0.6;
    const zV = 3.3, zO = 0.9, zG = -1.5, sw = (on) => ({ color: on ? C.sun : C.em, opacity: on ? 1 : 0.4 });
    const one = (cx, cz, p, name, val) => { const on = p ? !val : !!val, t = k.mos([cx, cz], { ...sw(on), p }); k.txt(`${name} = ${val}`, t.G, { color: on ? C.sun : C.em, dx: -24 }); return t; };
    /** Réseau entre les cotes zt (haut) et zb (bas) : un transistor, deux en série ou deux en parallèle. */
    const net = (kind, p, zt, zb) => {
      const zm = (zt + zb) / 2;
      if (kind === 'ser') { const a = one(x0 - 0.2, zt - 0.5, p, 'A', A), b = one(x0 - 0.2, zb + 0.5, p, 'B', B); k.wire([a.bot, b.top]); return; }
      const cols = kind === 'un' ? [[x0, 'A', A]] : [[x0 - 1.3, 'A', A], [x0 + 1.3, 'B', B]];
      for (const [cx, name, val] of cols) { const t = one(cx - 0.2, zm, p, name, val); k.wire([t.top, [cx, zt]]); k.wire([t.bot, [cx, zb]]); }
      if (kind === 'par') { k.wire([[x0 - 1.3, zt], [x0 + 1.3, zt]]); k.wire([[x0 - 1.3, zb], [x0 + 1.3, zb]]); }
    };
    k.wire([[x0 - 1.9, zV], [x0 + 1.9, zV]]); k.txt(T('V_{DD}'), [x0 + 2.3, zV]);
    k.wire([[x0, zV], [x0, zV - 0.2]]); net(G.pun, true, zV - 0.2, zO + 0.2); k.wire([[x0, zO + 0.2], [x0, zO - 0.2]]);
    net(G.pdn, false, zO - 0.2, zG + 0.2); k.wire([[x0, zG + 0.2], [x0, zG]]);
    k.wire([[x0 - 1.9, zG], [x0 + 1.9, zG]]); k.gnd([x0, zG]); k.txt('masse', [x0 + 2.4, zG]);
    k.node([x0, zO], { color: M }); k.wire([[x0, zO], [x0 + 2.6, zO]], { color: M, opacity: 0.9 });
    k.txt(`Y = ${Y}`, [x0 + 3.0, zO], { color: M, cls: '' });
    k.txt(`réseau P : ${Y ? 'passant, tire Y vers 1' : 'bloqué'}`, [x0 + 3.1, 2.2], { color: Y ? C.sun : C.em });
    k.txt(`réseau N : ${Y ? 'bloqué' : 'passant, tire Y vers 0'}`, [x0 + 3.1, -0.3], { color: Y ? C.em : C.sun });
    const rows = (P.g === 'not' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map((r) => {
      const y = G.y(r[0], r[1] ?? r[0]), hi = r[0] === A && (r.length === 1 || r[1] === B) ? ' class="hi"' : '';
      return `<tr>${r.map((v) => `<td${hi}>${v}</td>`).join('')}<td${hi || (y ? ' class="ok"' : '')}>${y ? 'passant' : 'bloqué'}</td><td${hi || (y ? '' : ' class="ok"')}>${y ? 'bloqué' : 'passant'}</td><td${hi}>${y}</td></tr>`;
    }).join('');
    return { info: [
      { k: 'Table de vérité', html: `<table><tr><th>A</th>${P.g === 'not' ? '' : '<th>B</th>'}<th>réseau P</th><th>réseau N</th><th>Y</th></tr>${rows}</table>` },
      { k: 'Réseau P (entrées barrées)', v: `$${G.eqP}$ : ${{ un: 'un pMOS', par: 'deux pMOS en parallèle (le +)', ser: 'deux pMOS en série (le ·)' }[G.pun]}` },
      { k: 'Réseau N (complément, entrées non barrées)', v: `$${G.eqN}$ : ${{ un: 'un nMOS', par: 'deux nMOS en parallèle (le +)', ser: 'deux nMOS en série (le ·)' }[G.pdn]}. Total : ${G.n} transistors.` },
      { k: 'Lecture', v: `Les deux réseaux sont duaux : ce qui est en série en haut est en parallèle en bas. Pour chaque combinaison, un seul conduit : jamais de court-circuit entre V_DD et la masse, jamais de sortie en l'air.` },
      { k: 'Piège', v: `La grille du pMOS reçoit A, pas Ā : c'est le pMOS lui-même (le petit rond) qui conduit quand son entrée vaut 0.` },
    ] };
  },
};

export default [conduction, dopage, jonction, diodeCharge, redressement, zener, bjtStatique, bjtDynamique, fet, inverseur, portes];

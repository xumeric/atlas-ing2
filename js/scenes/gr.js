// Scènes Théorie des graphes : représentations, coloration, parcours, Dijkstra, forte connexité, flots, Euler.
// Scènes plates : sommets = amas lumineux, arêtes = traits fins, pas à pas piloté par le curseur « Étape ».
import { THREE } from '../engine.js';
import { C } from './em-a.js';

const GR = '#8ff0c4', DIM = '#6f6f7c', WHITE = '#ffffff', SOFT = '#c8c8d4';
const P3 = (p) => [p[0], 0, p[1]];
const OZ = 0.9; // la carte des réglages occupe le bas à gauche : on remonte les dessins
const clampi = (v, a, b) => Math.min(b, Math.max(a, Math.round(v)));

// ---- Graphes ---------------------------------------------------------------
/**
 * V : { nom: [x, z, options] } dans l'ordre du cours (ordre alphabétique ou numérique).
 * E : [[u, v, poids, options]]. Options d'arête : bend (courbure), loop (angle d'une boucle en degrés), ls (côté de l'étiquette), lt (position).
 */
function mk({ dir = false, V, E }) {
  const names = Object.keys(V), ix = Object.fromEntries(names.map((n, i) => [n, i])), n = names.length;
  const pos = names.map((k) => [V[k][0], V[k][1] + OZ]), opt = names.map((k) => V[k][2] || {});
  const edges = E.map(([u, v, w, o]) => ({ u: ix[u], v: ix[v], w, ...(o || {}) }));
  const succ = names.map(() => []), pred = names.map(() => []), nb = names.map(() => []);
  edges.forEach((e, k) => {
    succ[e.u].push({ to: e.v, k }); pred[e.v].push({ to: e.u, k });
    nb[e.u].push({ to: e.v, k, fwd: true });
    if (e.u !== e.v) nb[e.v].push({ to: e.u, k, fwd: false });
    if (!dir && e.u !== e.v) { succ[e.v].push({ to: e.u, k }); pred[e.u].push({ to: e.v, k }); }
    if (dir && e.bend == null && e.u !== e.v && E.some(([a, b]) => ix[a] === e.v && ix[b] === e.u)) e.bend = 0.13;
  });
  const byTo = (a, b) => a.to - b.to || (b.fwd ? 1 : 0) - (a.fwd ? 1 : 0);
  for (let i = 0; i < n; i++) { succ[i].sort(byTo); pred[i].sort(byTo); nb[i].sort(byTo); }
  return { dir, names, ix, n, pos, opt, edges, succ, pred, nb, m: edges.length };
}
const setOf = (list) => new Set(list.map((x) => x.to));
const tn = (name) => { const m = /^([a-zA-Z])(\d+)$/.exec(name); return m ? `${m[1]}_{${m[2]}}` : /^\d+$/.test(name) ? name : `\\mathrm{${name}}`; };
const tset = (g, ids) => (ids.length ? `\\{${ids.map((i) => tn(g.names[i])).join(',\\,')}\\}` : '\\varnothing');

// ---- Dessin ----------------------------------------------------------------
const ring = (p, R, n = 40) => Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n; return [p[0] + R * Math.cos(t), 0, p[1] + R * Math.sin(t)]; });

/** Tracé d'une arête (segment, arc courbe ou boucle), raccourci aux abords des sommets. */
function edgePath(a, b, e, trim = 0.33) {
  if (a === b || (a[0] === b[0] && a[1] === b[1])) {
    const ang = (e.loop ?? 90) * Math.PI / 180, R = 0.3, c = [a[0] + 0.5 * Math.cos(ang), a[1] + 0.5 * Math.sin(ang)], pts = [];
    for (let i = 0; i <= 30; i++) { const t = ang + Math.PI + 0.75 + (2 * Math.PI - 1.5) * i / 30; pts.push([c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)]); }
    return { pts, mid: [c[0] + R * Math.cos(ang), c[1] + R * Math.sin(ang)], nrm: [Math.cos(ang), Math.sin(ang)] };
  }
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, bend = e.bend || 0;
  const c = [(a[0] + b[0]) / 2 + nx * bend * L * 2, (a[1] + b[1]) / 2 + ny * bend * L * 2];
  const at = (t) => [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]];
  const N = bend ? 22 : 1, t0 = trim / L, t1 = 1 - trim / L, pts = [];
  for (let i = 0; i <= N; i++) pts.push(at(t0 + (t1 - t0) * i / N));
  return { pts, mid: at(e.lt ?? 0.5), nrm: [nx, ny] };
}
const beads = (pts, step = 0.085) => {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step));
    for (let j = 0; j < n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, 0, a[1] + (b[1] - a[1]) * j / n]);
  }
  return out;
};
function arrowHead(stage, pts, color, opacity) {
  const tip = pts[pts.length - 1], q = pts[pts.length - 2], L0 = Math.hypot(tip[0] - q[0], tip[1] - q[1]) || 1;
  const d = [(tip[0] - q[0]) / L0, (tip[1] - q[1]) / L0], L = 0.24, w = 0.085, bx = tip[0] - L * d[0], by = tip[1] - L * d[1];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([tip[0], 0, tip[1], bx - w * d[1], 0, by + w * d[0], bx + w * d[1], 0, by - w * d[0]]), 3));
  stage.mesh(geo, { color, opacity });
}

/**
 * Dessine un graphe. vs(i) -> { color, dim, ring, sub, subColor } ; es(k, e) -> { color, opacity, glow, label, lcolor, rev, hide, nohead }.
 * Par défaut : sommet vert, arête blanche discrète, étiquette d'arête = son poids.
 */
function drawGraph(stage, g, { vs = () => null, es = () => null } = {}) {
  g.edges.forEach((e, k) => {
    const s = { color: WHITE, opacity: 0.34, ...(es(k, e) || {}) };
    if (s.hide) return;
    const a = g.pos[s.rev ? e.v : e.u], b = g.pos[s.rev ? e.u : e.v];
    const { pts, mid, nrm } = edgePath(e.u === e.v ? a : a, e.u === e.v ? a : b, s.rev ? { ...e, bend: -(e.bend || 0), lt: 1 - (e.lt ?? 0.5) } : e);
    stage.line(pts.map(P3), { color: s.color, opacity: s.opacity });
    if (s.glow) stage.points(beads(pts), { color: s.color, size: 0.075, opacity: 0.85 });
    if (g.dir && !s.nohead) arrowHead(stage, pts, s.color, Math.min(1, s.opacity + 0.25));
    const txt = s.label !== undefined ? s.label : (e.w != null ? String(e.w) : null);
    if (txt != null && txt !== '') {
      const side = (e.ls ?? 1) * (s.rev ? -1 : 1) * 0.21;
      stage.label(txt, P3([mid[0] + nrm[0] * side, mid[1] + nrm[1] * side]), { cls: 'small', color: s.lcolor || SOFT });
    }
  });
  g.names.forEach((name, i) => {
    const s = { color: GR, ...(vs(i) || {}) }, p = g.pos[i];
    if (s.dim) {
      stage.points([P3(p)], { color: DIM, size: 0.8, opacity: 0.75 });
      stage.points(ring(p, 0.27, 16), { color: DIM, size: 0.06, opacity: 0.8 });
      stage.label(name, P3(p), { cls: 'small', color: '#d6d6e0' });
    } else {
      stage.points([P3(p)], { color: s.color, size: 1.05, opacity: 1 });
      stage.points([P3(p), P3(p)], { color: s.color, size: 0.5, opacity: 1 });
      stage.points(ring(p, 0.27, 16), { color: s.color, size: 0.06, opacity: 0.7 });
      stage.label(name, P3(p), { cls: 'sign' });
    }
    if (s.ring) stage.line(ring(p, 0.42), { color: C.sun, opacity: 0.95, closed: true });
    if (s.sub != null && s.sub !== '') stage.label(s.sub, P3(p), { cls: 'small', color: s.subColor || SOFT, dx: g.opt[i].sx ?? 0, dy: g.opt[i].sy ?? 25 });
  });
}

// ---- Tableaux HTML ---------------------------------------------------------
/** Cellule : texte, ou [texte, classe, style]. `pad` resserre les cellules des grands tableaux. */
function tbl(head, rows, pad = '', fs = 11) {
  const st = (x) => (pad || x ? ` style="${pad}${x || ''}"` : '');
  const td = (c, tag = 'td') => (Array.isArray(c) ? `<${tag}${c[1] ? ` class="${c[1]}"` : ''}${st(c[2])}>${c[0]}</${tag}>` : `<${tag}${st('')}>${c}</${tag}>`);
  const hd = typeof head === 'string' ? head : `<tr>${head.map((c) => td(c, 'th')).join('')}</tr>`;
  return `<table${pad ? ` style="font-size:${fs}px"` : ''}>${hd}${rows.map((r) => `<tr>${r.map((c) => td(c)).join('')}</tr>`).join('')}</table>`;
}
const TIGHT = 'padding:2px 4px;';
const colr = (c) => `color:${c};`;

// ============================================================================
// gr-1 : un graphe, trois représentations
// ============================================================================
const REP = {
  g1: () => mk({
    V: { s1: [0, 1.9], s2: [0, -1.9], s3: [-3.3, 1.9], s4: [-3.3, -1.9], s5: [3.3, 1.9], s6: [3.3, -1.9] },
    E: [['s1', 's2'], ['s1', 's3'], ['s1', 's5'], ['s2', 's4'], ['s2', 's6'], ['s3', 's4'], ['s5', 's6']],
  }),
  g2: () => mk({
    dir: true,
    V: { B: [-3.3, 1.9], C: [-0.7, 0], D: [3.3, 1.9], E: [3.3, -1.9], F: [-3.3, -1.9] },
    E: [['B', 'C'], ['B', 'D'], ['C', 'B'], ['C', 'D'], ['C', 'E'], ['D', 'E'], ['E', 'D'], ['E', 'F'], ['F', 'C']],
  }),
  g3: () => mk({
    dir: true,
    V: { C: [-2.8, 1.6], D: [2.8, 1.6], E: [2.8, -1.8], F: [-2.8, -1.8] },
    E: [['C', 'C', undefined, { loop: 135 }], ['C', 'D'], ['C', 'E'], ['D', 'D', undefined, { loop: 45 }], ['E', 'D'], ['E', 'F'], ['F', 'C']],
  }),
};
const REP_TXT = { g1: 'Graphe simple non orienté', g2: 'Graphe simple orienté', g3: 'Graphe orienté avec boucles' };

const representations = {
  id: 'gr-representations', chapters: ['gr-1'], title: 'Un graphe, trois représentations', flat: true,
  intro: "Le même graphe sous forme de dessin, de matrice d'adjacence, de listes de successeurs ou de liste d'arêtes. Change de sommet : ses successeurs passent en vert, ses prédécesseurs en bleu, dans le dessin comme dans le tableau.",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe du cours', options: [['g1', 'G1 : non orienté, ordre 6'], ['g2', 'G2 : orienté, ordre 5'], ['g3', 'G3 : orienté avec boucles']], value: 'g2' },
    { id: 'rep', type: 'select', label: 'Représentation', options: [['mat', "Matrice d'adjacence"], ['succ', 'Listes de successeurs'], ['aretes', "Liste d'arêtes"]], value: 'mat' },
    { id: 's', label: 'Sommet choisi (rang)', min: 1, max: (P) => REP[P.g]().n, step: 1, value: 2 },
  ],
  build(stage, P) {
    const g = REP[P.g](), i = clampi(P.s, 1, g.n) - 1, S = setOf(g.succ[i]), Pr = setOf(g.pred[i]), nm = g.names;
    drawGraph(stage, g, {
      vs: (j) => (j === i ? { color: C.sun } : S.has(j) ? { color: GR } : g.dir && Pr.has(j) ? { color: C.neg } : { dim: true }),
      es: (k, e) => (e.u === i || (!g.dir && e.v === i) ? { color: e.u === e.v ? C.sun : GR, opacity: 0.95, glow: true } : e.v === i ? { color: C.neg, opacity: 0.95, glow: true } : null),
    });
    const M = nm.map((_, a) => nm.map((_, b) => (g.succ[a].some((x) => x.to === b) ? 1 : 0)));
    let rep, lecture;
    if (P.rep === 'mat') {
      rep = { k: "Matrice d'adjacence : m(i, j) = 1 si j est un successeur de i", html: tbl(['', ...nm.map((x, b) => [x, b === i ? 'hi' : ''])],
        nm.map((x, a) => [[x, a === i ? 'hi' : ''], ...M[a].map((v, b) => (!v ? [0, 'off'] : a === i ? [1, 'ok'] : b === i ? [1, '', colr(C.neg)] : [1]))])) };
      lecture = g.dir
        ? "Ligne du sommet : ses successeurs. Colonne du sommet : ses prédécesseurs. La matrice occupe n × n cases, même si le graphe a peu d'arcs."
        : "Non orienté : la matrice est symétrique, la ligne et la colonne d'un sommet se lisent pareil. Elle occupe n × n cases, même si le graphe a peu d'arêtes.";
    } else if (P.rep === 'succ') {
      rep = { k: g.dir ? 'Listes de successeurs' : 'Listes de successeurs (ici : les voisins)', html: tbl(['Sommet', g.dir ? 'Successeurs' : 'Voisins'],
        nm.map((x, a) => [[x, a === i ? 'hi' : ''], [g.succ[a].map((y) => (g.dir && y.to === i && a !== i ? `<span style="${colr(C.neg)}">${nm[y.to]}</span>` : nm[y.to])).join(', ') || '(aucun)', a === i ? 'ok' : ''], ])) };
      lecture = g.dir
        ? "Les successeurs se lisent directement. Pour les prédécesseurs, il faut parcourir toutes les listes (ou mémoriser aussi une liste de prédécesseurs)."
        : "Non orienté : chaque arête est mémorisée deux fois, une fois dans la liste de chacune de ses extrémités.";
    } else {
      rep = { k: g.dir ? "Liste d'arcs : chaque arc connaît ses deux extrémités" : "Liste d'arêtes : chaque arête connaît ses deux extrémités", html: tbl(['n°', g.dir ? 'Arc (départ, arrivée)' : 'Arête {u, v}'],
        g.edges.map((e, k) => [`a${k + 1}`, [g.dir ? `(${nm[e.u]}, ${nm[e.v]})` : `{${nm[e.u]}, ${nm[e.v]}}`, e.u === i || (!g.dir && e.v === i) ? 'ok' : '', e.v === i && e.u !== i && g.dir ? colr(C.neg) : '']])) };
      lecture = "Pour savoir si deux sommets sont adjacents ou pour trouver les voisins d'un sommet, il faut parcourir toute la liste. En échange, une arête peut porter plusieurs informations.";
    }
    const loops = g.edges.filter((e) => e.u === e.v).length;
    const adj = [...new Set(g.nb[i].map((x) => x.to))].filter((j) => j !== i).sort((a, b) => a - b), x = tn(nm[i]);
    const sumOut = g.succ.reduce((a, l) => a + l.length, 0);
    return { info: [
      { k: 'Graphe', v: `${REP_TXT[P.g]} : ordre $n = ${g.n}$ (sommets), taille $m = ${g.m}$ (${g.dir ? 'arcs' : 'arêtes'})${loops ? `, dont ${loops} boucles` : ''}.` },
      rep,
      { k: `Sommet ${nm[i]}`, v: g.dir
        ? `$\\mathrm{Succ}(${x}) = ${tset(g, g.succ[i].map((y) => y.to))}$, $\\mathrm{Pred}(${x}) = ${tset(g, g.pred[i].map((y) => y.to))}$, $\\mathrm{Adj}(${x}) = ${tset(g, adj)}$. Demi-degrés : $\\deg^+(${x}) = ${g.succ[i].length}$, $\\deg^-(${x}) = ${g.pred[i].length}$.`
        : `$\\mathrm{Adj}(${x}) = ${tset(g, adj)}$, donc $\\deg(${x}) = ${g.succ[i].length}$.` },
      { k: 'Vérification', v: g.dir
        ? `$\\sum \\deg^+ = \\sum \\deg^- = ${sumOut} = m$ : chaque arc sort d'un sommet et entre dans un sommet.`
        : `$\\sum \\deg(s) = ${sumOut} = 2m$ : chaque arête compte pour ses deux extrémités.` },
      { k: 'Lecture', v: lecture },
    ] };
  },
};


// ============================================================================
// gr-2 : coloration pas à pas (séquentiel, séquentiel ordonné, Welsh et Powell, DSATUR)
// ============================================================================
const PAL = [GR, C.pos, C.neg, C.gauss, C.E, '#ffb38a', '#b8f08f'];
const EXAMS = { An: 'Anglais', Ch: 'Chimie', Cn: 'Chinois', El: 'Électronique', In: 'Informatique', Ma: 'Mathématiques', Mé: 'Mécanique', Ph: 'Physique', SV: 'SVT' };
const cliques = (lists) => { const out = new Set(); for (const c of lists) for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) out.add(c[i] < c[j] ? `${c[i]}|${c[j]}` : `${c[j]}|${c[i]}`); return [...out].map((x) => x.split('|')); };
const COL_G = {
  ex4: () => mk({
    V: { p1: [-4.3, -0.9], p2: [-2.2, 2.4], p3: [0, 0.9], p4: [-2.2, -0.9], p5: [2.2, 2.4], p6: [4.3, 2.4], p7: [0, -2.5], p8: [2.2, -0.9] },
    E: [['p1', 'p4'], ['p2', 'p3'], ['p3', 'p4'], ['p3', 'p5'], ['p3', 'p8'], ['p4', 'p7'], ['p5', 'p6'], ['p7', 'p8']],
  }),
  // Activité 4 : deux examens sont reliés s'ils partagent au moins un étudiant.
  act4: () => mk({
    V: { An: [-1.1, 1.2], Ch: [-4, -1.2], Cn: [3.4, 2.5], El: [-1.1, 2.5], In: [1.9, -2.5], Ma: [1.9, 1.2], Mé: [1.9, -0.1], Ph: [-1.1, -2.5], SV: [0.4, 1.2] },
    E: cliques([['Cn', 'El', 'Ma', 'SV'], ['An', 'Ch', 'El', 'SV'], ['Ch', 'In', 'Ph'], ['Cn', 'In', 'Mé'], ['Ch', 'Ma', 'Mé']]),
  }),
  c6: () => mk({
    V: { s1: [-3.2, 0], s2: [3.2, 0], s3: [1.6, -2.2], s4: [-1.6, 2.2], s5: [1.6, 2.2], s6: [-1.6, -2.2] },
    E: [['s1', 's4'], ['s4', 's5'], ['s5', 's2'], ['s2', 's3'], ['s3', 's6'], ['s6', 's1']],
  }),
};
function colorRun(g, algo) {
  const n = g.n, deg = g.succ.map((l) => l.length), col = Array(n).fill(-1), steps = [];
  const free = (i) => { let c = 0; while (g.succ[i].some((y) => col[y.to] === c)) c++; return c; };
  const sat = (i) => new Set(g.succ[i].map((y) => col[y.to]).filter((c) => c >= 0)).size;
  const put = (i, c, x) => { const used = [...new Set(g.succ[i].map((y) => col[y.to]).filter((v) => v >= 0))].sort((a, b) => a - b); col[i] = c; steps.push({ i, c, used, col: col.slice(), ...x }); };
  const order = [...Array(n).keys()];
  if (algo === 'ord' || algo === 'wp') order.sort((a, b) => deg[b] - deg[a] || a - b); // ex æquo : ordre initial
  if (algo === 'seq' || algo === 'ord') for (const i of order) put(i, free(i));
  else if (algo === 'wp') {
    for (let c = 0; steps.length < n; c++) for (const i of order) if (col[i] < 0 && !g.succ[i].some((y) => col[y.to] === c)) put(i, c);
  } else {
    while (steps.length < n) {
      let b = -1, bs = -1;
      for (let i = 0; i < n; i++) if (col[i] < 0) { const s = sat(i); if (s > bs || (s === bs && deg[i] > deg[b])) { b = i; bs = s; } }
      put(b, free(b), { dsat: bs });
    }
  }
  steps.forEach((st) => { st.sats = st.col.map((c, i) => (c >= 0 ? null : new Set(g.succ[i].map((y) => st.col[y.to]).filter((v) => v >= 0)).size)); });
  return { steps, deg, order };
}
/** Nombre chromatique exact (retour arrière) et taille de la plus grande clique : petits graphes seulement. */
function chromatic(g) {
  const n = g.n, A = g.names.map((_, a) => g.names.map((_, b) => g.succ[a].some((y) => y.to === b)));
  let omega = 1;
  for (let m = 1; m < 1 << n; m++) {
    const S = []; for (let i = 0; i < n; i++) if (m >> i & 1) S.push(i);
    if (S.length > omega && S.every((a, x) => S.every((b, y) => y <= x || A[a][b]))) omega = S.length;
  }
  const col = Array(n).fill(-1);
  const go = (i, k) => { if (i === n) return true; for (let c = 0; c < k; c++) { if (g.succ[i].some((y) => col[y.to] === c)) continue; col[i] = c; if (go(i + 1, k)) return true; col[i] = -1; } return false; };
  let chi = 1; while (!go(0, chi)) chi++;
  return { chi, omega, delta: Math.max(...g.succ.map((l) => l.length)) };
}
const ALGO = {
  seq: { t: 'Séquentiel', p: "On parcourt les sommets dans l'ordre initial. Chacun reçoit la plus petite couleur non utilisée par ses sommets adjacents déjà colorés.", l: "Tout dépend de l'ordre initial. Solution optimale non garantie." },
  ord: { t: 'Séquentiel ordonné', p: "Même règle, mais on prend à chaque fois le sommet non coloré de plus haut degré (à égalité : ordre initial).", l: "Stratégie statique : le tri est fait une fois pour toutes. Solution optimale non garantie." },
  wp: { t: 'Welsh et Powell', p: "Sommets triés par degrés décroissants. On donne la couleur 0 à tous les sommets non colorés sans voisin de cette couleur, dans l'ordre du tri. Puis couleur 1, etc.", l: "On traite une couleur à la fois, pas un sommet à la fois. Stratégie statique, solution optimale non garantie." },
  dsat: { t: 'DSATUR', p: "On colore le sommet non coloré de plus grand degré de saturation (nombre de couleurs différentes chez ses voisins) ; à égalité, celui de plus haut degré. Il reçoit la plus petite couleur possible.", l: "DSAT = nombre de couleurs différentes chez les voisins, pas le nombre de voisins colorés. Solution optimale non garantie." },
};
const coloration = {
  id: 'gr-coloration', chapters: ['gr-2'], title: 'Coloration pas à pas', flat: true,
  intro: "Le sommet entouré en jaune vient d'être coloré, les arêtes jaunes sont les contraintes qui ont compté. Change d'algorithme et compare le nombre de couleurs.",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe', options: [['ex4', 'Exercice 4 : produits chimiques'], ['act4', 'Activité 4 : examens'], ['c6', 'Cycle à 6 sommets mal numéroté']], value: 'ex4' },
    { id: 'algo', type: 'select', label: 'Algorithme', options: [['seq', 'Séquentiel (ordre initial)'], ['ord', 'Séquentiel ordonné'], ['wp', 'Welsh et Powell'], ['dsat', 'DSATUR']], value: 'seq' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => COL_G[P.g]().n, step: 1, value: 4 },
  ],
  build(stage, P) {
    const g = COL_G[P.g](), run = colorRun(g, P.algo), k = clampi(P.k, 0, g.n), st = k ? run.steps[k - 1] : null, nm = g.names, A = ALGO[P.algo];
    const col = st ? st.col : Array(g.n).fill(-1), cur = st ? st.i : -1, rank = Array(g.n).fill(0);
    run.steps.forEach((s, r) => { rank[s.i] = r + 1; });
    drawGraph(stage, g, {
      vs: (i) => (col[i] < 0 ? { dim: true } : { color: PAL[col[i] % PAL.length], ring: i === cur }),
      es: (kk, e) => ((e.u === cur && col[e.v] >= 0) || (e.v === cur && col[e.u] >= 0) ? { color: C.sun, opacity: 0.95 } : null),
    });
    const full = (i) => (P.g === 'act4' ? `${EXAMS[nm[i]]} (${nm[i]})` : nm[i]);
    const list = P.algo === 'dsat' ? [...Array(g.n).keys()] : run.order, dsat = P.algo === 'dsat';
    const rows = list.map((i) => [[full(i), i === cur ? 'hi' : ''], run.deg[i],
      ...(dsat ? [col[i] >= 0 ? ['', 'off'] : st ? st.sats[i] : 0] : []),
      col[i] >= 0 ? [col[i], '', colr(PAL[col[i] % PAL.length])] : '', col[i] >= 0 ? [rank[i], 'off'] : '']);
    const used = new Set(col.filter((c) => c >= 0)).size, X = chromatic(g), total = new Set(run.steps[g.n - 1].col).size;
    let etape = "Aucun sommet coloré. Les couleurs sont numérotées à partir de 0.";
    if (st) {
      const u = st.used.length ? st.used.join(', ') : 'aucune';
      etape = P.algo === 'wp'
        ? `Couleur ${st.c} : ${nm[cur]} est le sommet suivant du tri sans voisin de couleur ${st.c}. Il la reçoit.`
        : `${dsat ? `Plus grand DSAT : ${nm[cur]} (DSAT ${st.dsat}, degré ${run.deg[cur]}). ` : `On colore ${nm[cur]}. `}Couleurs déjà prises par ses voisins : ${u}. Plus petite couleur libre : ${st.c}.`;
    }
    return { info: [
      { k: A.t, v: A.p },
      { k: `Étape ${k} sur ${g.n}`, v: etape },
      { k: dsat ? 'Tableau (DSAT des sommets non encore colorés)' : 'Tableau, dans l\'ordre de traitement', html: tbl(['Sommet', 'Degré', ...(dsat ? ['DSAT'] : []), 'Couleur', 'Rang'], rows) },
      { k: 'Résultat', v: `${k < g.n ? `${used} couleur${used > 1 ? 's' : ''} utilisée${used > 1 ? 's' : ''} pour l'instant, ${total} à la fin.` : `${total} couleurs.`} Encadrement : $\\omega(G) = ${X.omega} \\le \\chi(G) = ${X.chi} \\le \\Delta(G) + 1 = ${X.delta + 1}$. ${total === X.chi ? 'Ici la coloration obtenue est optimale.' : `Ici ${total} couleurs alors que ${X.chi} suffisent : coloration propre mais pas optimale.`}` },
      { k: 'Limite', v: A.l },
    ] };
  },
};

// ============================================================================
// gr-3 : exploration avec une file, une pile ou la récursivité
// ============================================================================
const WIKI = () => mk({
  dir: true,
  V: { A: [-3.9, 0], B: [-1.6, 1.4], C: [-1.6, -0.1], D: [-1.6, -1.8], E: [1.2, 1.7], F: [0.8, -0.5], G: [-3.9, 2.7], H: [2.6, -1.8], I: [4.4, -0.6], J: [2.8, 0.5], K: [3.5, 2.5] },
  E: [['A', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'C'], ['B', 'E'], ['C', 'F'], ['D', 'F'], ['E', 'G'], ['E', 'K'], ['F', 'E'], ['F', 'H'], ['G', 'A'], ['H', 'D'], ['H', 'I'], ['J', 'F'], ['J', 'I']],
});
const EXP_G = {
  wikiB: { g: WIKI, s: 'B' },
  wikiE: { g: WIKI, s: 'E' },
  c6: { g: () => mk({ dir: true, V: { 1: [-4, 0], 2: [-1.5, 0], 3: [1.5, 0], 4: [0, 2.2], 5: [0, -2], 6: [3.8, 1.2] }, E: [['1', '2'], ['2', '3'], ['2', '4'], ['2', '5'], ['4', '3'], ['5', '3'], ['5', '6'], ['6', '4']] }), s: '1' },
  no: { g: () => mk({ V: { A: [-4, 0], B: [-2, 1.9], C: [-2, -1.9], D: [0, 1.9], E: [0, -1.9], F: [2, 1.9], G: [2, -1.9], H: [4, 0] }, E: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['C', 'E'], ['D', 'F'], ['E', 'F'], ['E', 'G'], ['F', 'H'], ['G', 'H']] }), s: 'A' },
};
/** Méthode d'exploration du cours : marquage à la découverte, collection = file (FIFO) ou pile (LIFO). */
function runColl(g, s0, mode, detect = false) {
  const n = g.n, mark = Array(n).fill(0), par = Array(n).fill(-1), pe = Array(n).fill(-1), dist = Array(n).fill(-1), order = [s0], coll = [s0], rows = [];
  const snap = (x) => rows.push({ mark: mark.slice(), coll: coll.slice(), par: par.slice(), pe: pe.slice(), dist: dist.slice(), order: order.slice(), stop: -1, stopK: -1, ...x });
  mark[s0] = 1; dist[s0] = 0;
  snap({ cur: -1, news: [s0], seen: [] });
  while (coll.length) {
    const s = mode === 'file' ? coll.shift() : coll.pop(), news = [], seen = [];
    let stop = -1, stopK = -1;
    for (const y of g.succ[s]) {
      if (mark[y.to]) { if (detect && y.to !== par[s]) { stop = y.to; stopK = y.k; break; } seen.push(y.to); continue; }
      mark[y.to] = 1; par[y.to] = s; pe[y.to] = y.k; dist[y.to] = dist[s] + 1; coll.push(y.to); order.push(y.to); news.push(y.to);
    }
    if (stop < 0) mark[s] = 2;
    snap({ cur: s, news, seen, stop, stopK });
    if (stop >= 0) break;
  }
  return rows;
}
/** DFS récursif du cours : marque 1 à l'appel, 2 quand tous les successeurs ont été traités. */
function runRec(g, s0, detect = false) {
  const n = g.n, mark = Array(n).fill(0), par = Array(n).fill(-1), pe = Array(n).fill(-1), dist = Array(n).fill(-1), order = [], coll = [], rows = [];
  const snap = (x) => rows.push({ mark: mark.slice(), coll: coll.slice(), par: par.slice(), pe: pe.slice(), dist: dist.slice(), order: order.slice(), stop: -1, stopK: -1, news: [], seen: [], ...x });
  let halt = false;
  const dfs = (s) => {
    mark[s] = 1; coll.push(s); order.push(s); snap({ cur: s, type: 'appel', news: [s] });
    for (const y of g.succ[s]) {
      if (detect && mark[y.to] === 1) { halt = true; snap({ cur: s, type: 'stop', stop: y.to, stopK: y.k }); return; }
      if (mark[y.to] === 0) { par[y.to] = s; pe[y.to] = y.k; dist[y.to] = dist[s] + 1; dfs(y.to); if (halt) return; }
    }
    mark[s] = 2; coll.pop(); snap({ cur: s, type: 'fin' });
  };
  dist[s0] = 0; dfs(s0);
  return rows;
}
const COLL_TXT = { file: "File d'attente", pile: 'Pile', rec: "Pile d'appels dfs(…)" };
function markTable(g, rows, k, mode) {
  const from = Math.max(0, k - 11), nm = g.names, body = [];
  if (from > 0) body.push(['…', ...nm.map(() => ''), '']);
  for (let r = from; r <= k; r++) {
    const R = rows[r];
    body.push([[r, r === k ? 'hi' : ''], ...R.mark.map((v, j) => (r === k && j === R.cur ? [v, 'hi'] : v === 2 ? [2, 'ok'] : v === 1 ? [1, '', colr(C.neg)] : [0, 'off'])),
      R.coll.map((j) => nm[j]).join(' ') || (mode === 'rec' ? 'FIN' : 'vide')]);
  }
  return tbl(['Ét.', ...nm, COLL_TXT[mode]], body, TIGHT);
}
function parentTable(g, R, s0) {
  return tbl(['Sommet', ...g.names], [
    ['Parent', ...g.names.map((_, j) => (j === s0 ? '–' : R.par[j] >= 0 ? g.names[R.par[j]] : ['', 'off']))],
    [g.dir ? "Nb d'arcs" : "Nb d'arêtes", ...R.dist.map((d, j) => (R.mark[j] ? d : ['', 'off']))],
  ], TIGHT);
}
function drawExplore(stage, g, R) {
  const tree = new Set(R.pe.filter((x) => x >= 0)), fresh = new Set(R.news.map((j) => R.pe[j]).filter((x) => x >= 0));
  drawGraph(stage, g, {
    vs: (i) => (i === R.cur ? { color: C.sun } : R.mark[i] === 2 ? { color: GR } : R.mark[i] === 1 ? { color: C.neg } : { dim: true }),
    es: (kk) => (kk === R.stopK ? { color: C.pos, opacity: 1, glow: true } : fresh.has(kk) ? { color: C.sun, opacity: 1, glow: true } : tree.has(kk) ? { color: GR, opacity: 0.9, glow: true } : null),
  });
}
const lst = (g, ids) => ids.map((j) => g.names[j]).join(', ');
const exploreRows = (P) => { const X = EXP_G[P.g], g = X.g(), s0 = g.ix[X.s]; return { g, s0, rows: P.c === 'rec' ? runRec(g, s0) : runColl(g, s0, P.c) }; };
const parcours = {
  id: 'gr-parcours', chapters: ['gr-3'], title: 'Explorer : file, pile, récursivité', flat: true,
  intro: "Gris : non marqué (0). Bleu : découvert, en attente (1). Vert : exploré (2). Jaune : le sommet traité à cette étape. Les traits verts forment l'arborescence de parcours. Change la collection et compare l'ordre de découverte.",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe et sommet initial', options: [['wikiB', 'Wiki (activité 6), départ B'], ['wikiE', 'Wiki (activité 6), départ E'], ['c6', 'Graphe du cours à 6 sommets, départ 1'], ['no', 'Exemple non orienté, départ A']], value: 'wikiB' },
    { id: 'c', type: 'select', label: 'Sommets en attente', options: [['file', 'File : parcours en largeur (BFS)'], ['pile', 'Pile : parcours en profondeur (DFS)'], ['rec', 'Récursivité : DFS récursif']], value: 'file' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => exploreRows(P).rows.length - 1, step: 1, value: 3 },
  ],
  build(stage, P) {
    const { g, s0, rows } = exploreRows(P), k = clampi(P.k, 0, rows.length - 1), R = rows[k], nm = g.names, last = k === rows.length - 1, link = g.dir ? 'successeur' : 'voisin';
    drawExplore(stage, g, R);
    let etape;
    if (P.c === 'rec') {
      etape = R.type === 'appel' ? `Appel dfs(${nm[R.cur]}) : ${nm[R.cur]} est découvert (marque 1)${R.par[R.cur] >= 0 ? `, son parent est ${nm[R.par[R.cur]]}` : ''}.` : `Tous les ${link}s de ${nm[R.cur]} sont traités : ${nm[R.cur]} est exploré (marque 2), l'appel se termine.`;
    } else if (R.cur < 0) etape = `On marque le sommet initial ${nm[s0]} et on l'ajoute à la ${P.c}.`;
    else {
      etape = `On retire ${nm[R.cur]} de la ${P.c} et on l'explore. ${R.news.length ? `Découverts (marqués et ajoutés) : ${lst(g, R.news)}.` : `Aucun nouveau sommet.`}${R.seen.length ? ` Déjà marqués : ${lst(g, R.seen)}.` : ''}`;
    }
    const missed = nm.filter((_, j) => !R.mark[j]);
    const fin = last
      ? `Exploration terminée. ${missed.length ? `Non découverts : ${missed.join(', ')}. Ils ne sont pas atteignables depuis ${nm[s0]}.` : `Tous les sommets sont atteignables depuis ${nm[s0]}.`} `
      : '';
    const lecture = P.c === 'file'
      ? "Avec une file, les sommets sont découverts par distance croissante : le chemin reconstruit par les parents a un nombre minimal d'arcs."
      : P.c === 'pile'
        ? "Même algorithme, la file est remplacée par une pile : on retire le dernier sommet ajouté (à droite). Le chemin reconstruit n'est pas forcément le plus court."
        : "La pile est celle des appels. Un sommet passe à 2 seulement quand tous ses successeurs ont été traités. Le chemin reconstruit n'est pas forcément le plus court.";
    return { info: [
      { k: 'Méthode du cours', v: P.c === 'rec'
        ? `dfs(s) : marquer s, puis pour chaque ${link} non marqué, dans l'ordre alphabétique, noter son parent et rappeler dfs dessus. Enfin noter s exploré.`
        : `Tant que la ${P.c} n'est pas vide : retirer un sommet s, puis pour chaque ${link} non marqué, dans l'ordre alphabétique, le marquer et l'ajouter. On marque dès la découverte.` },
      { k: `Étape ${k} sur ${rows.length - 1}`, v: etape },
      { k: 'Marquages (0 non marqué, 1 découvert, 2 exploré)', html: markTable(g, rows, k, P.c) },
      { k: `Parents dans le parcours. Ordre de découverte : ${lst(g, R.order)}`, html: parentTable(g, R, s0) },
      { k: 'Lecture', v: fin + lecture },
    ] };
  },
};

// ---- Composantes connexes --------------------------------------------------
const CC_V = { A: [-4.3, 1.9], B: [-0.7, 2.3], C: [-2.6, 2.4], D: [-3.3, 0.3], E: [1, 2.5], F: [3.3, 2.2], G: [-2.2, -1.3], H: [-0.4, 0], I: [1.4, 0.5], J: [4.1, -0.2] };
const CC_E = [['A', 'C'], ['A', 'D'], ['C', 'D'], ['D', 'G'], ['B', 'E'], ['B', 'H'], ['E', 'I'], ['H', 'I'], ['F', 'J']];
const CC_G = {
  trois: () => mk({ V: CC_V, E: CC_E }),
  ponts: () => mk({ V: CC_V, E: [...CC_E, ['G', 'H'], ['I', 'J']] }),
  wiki: WIKI,
};
const CCOL = [GR, C.neg, C.gauss, C.pos];
function runCC(g) {
  const n = g.n, comp = Array(n).fill(-1), comps = [], tree = new Map(), rows = [{ cur: -1, comp: comp.slice(), comps: [], file: [], tree: new Map(), news: [], c: -1, start: -1 }];
  for (let s0 = 0; s0 < n; s0++) {
    if (comp[s0] >= 0) continue;
    const c = comps.length, file = [s0];
    comp[s0] = c; comps.push([s0]);
    let first = true;
    while (file.length) {
      const s = file.shift(), news = [];
      for (const y of g.nb[s]) if (comp[y.to] < 0) { comp[y.to] = c; comps[c].push(y.to); file.push(y.to); news.push(y.to); tree.set(y.k, c); }
      rows.push({ cur: s, comp: comp.slice(), comps: comps.map((x) => x.slice()), file: file.slice(), tree: new Map(tree), news, c, start: first ? s0 : -1 });
      first = false;
    }
  }
  return rows;
}
const composantes = {
  id: 'gr-composantes', chapters: ['gr-3'], title: 'Composantes connexes', flat: true,
  intro: "Une exploration depuis un sommet découvre exactement sa composante connexe. On recommence depuis le premier sommet non visité tant qu'il en reste : une couleur par exploration. Avance l'étape, puis ajoute deux arêtes pour voir les composantes fusionner.",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe', options: [['trois', 'Graphe non connexe à 10 sommets'], ['ponts', 'Le même avec les arêtes G–H et I–J'], ['wiki', 'Wiki (orienté) : faible connexité']], value: 'trois' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => CC_G[P.g]().n, step: 1, value: 6 },
  ],
  build(stage, P) {
    const g = CC_G[P.g](), rows = runCC(g), k = clampi(P.k, 0, rows.length - 1), R = rows[k], nm = g.names, last = k === rows.length - 1;
    drawGraph(stage, g, {
      vs: (i) => (i === R.cur ? { color: C.sun } : R.comp[i] >= 0 ? { color: CCOL[R.comp[i] % 4] } : { dim: true }),
      es: (kk) => (R.tree.has(kk) ? { color: CCOL[R.tree.get(kk) % 4], opacity: 0.9, glow: true, nohead: true } : { nohead: true }),
    });
    const etape = k === 0 ? "Aucun sommet visité."
      : `${R.start >= 0 ? `Exploration n° ${R.c + 1} : ${nm[R.start]} est le premier sommet non visité. ` : ''}On explore ${nm[R.cur]}. ${R.news.length ? `Découverts : ${lst(g, R.news)}.` : 'Aucun nouveau sommet.'} File : ${lst(g, R.file) || 'vide'}.`;
    const nb = R.comps.length;
    return { info: [
      { k: 'Algorithme', v: `Tant qu'il reste un sommet non visité : en choisir un (ici le premier dans l'ordre alphabétique), explorer depuis ce sommet. Chaque exploration identifie une nouvelle composante connexe.${g.dir ? " Graphe orienté : la faible connexité ignore le sens des arcs, on suit les liens dans les deux sens." : ''}` },
      { k: `Étape ${k} sur ${rows.length - 1}`, v: etape },
      { k: 'Explorations', html: nb ? tbl(['n°', 'Départ', 'Sommets découverts'], R.comps.map((c, j) => [[j + 1, j === R.c && !last ? 'hi' : ''], nm[c[0]], [c.map((x) => nm[x]).join(' '), '', colr(CCOL[j % 4])]])) : '<span>Aucune pour l\'instant.</span>' },
      { k: 'Conclusion', v: last
        ? (nb === 1 ? `Une seule exploration a découvert les ${g.n} sommets : le graphe est ${g.dir ? 'faiblement ' : ''}connexe.` : `${nb} explorations ont été nécessaires : le graphe n'est pas connexe, il possède ${nb} composantes connexes. Par exemple $CC(${tn(nm[0])}) = ${tset(g, R.comps[0].slice().sort((a, b) => a - b))}$.`)
        : `${nb} composante${nb > 1 ? 's' : ''} rencontrée${nb > 1 ? 's' : ''} pour l'instant. Va jusqu'à la dernière étape pour conclure.` },
      { k: 'Lecture', v: "Un graphe est connexe si et seulement si un parcours depuis n'importe quel sommet découvre tous les sommets. Le nombre d'explorations lancées est le nombre de composantes connexes." },
    ] };
  },
};


// ============================================================================
// gr-4 : Dijkstra avec le tableau du cours (M, dp, P)
// ============================================================================
const DJ_G = {
  ex9: { s: 'B', g: () => mk({
    dir: true,
    V: { A: [-1.2, 2.3, { sy: -26 }], B: [-4.1, 0.2], C: [-1.2, -1.8], D: [1.6, 0.3, { sx: 34, sy: 0 }], E: [4, -1.8], F: [4, 2.4, { sy: -26 }] },
    E: [['A', 'B', 4], ['A', 'D', 5], ['A', 'F', 6], ['B', 'A', 6], ['B', 'C', 2], ['C', 'A', 1], ['C', 'D', 2], ['C', 'E', 8], ['D', 'E', 2], ['E', 'F', 10]],
  }) },
  bfs: { s: 'A', g: () => mk({
    dir: true,
    V: { A: [-3.6, -0.6], B: [0.2, -0.6], C: [-1.7, 1.9, { sy: -26 }], D: [3.8, -0.6] },
    E: [['A', 'B', 12], ['A', 'C', 6], ['B', 'D', 3], ['C', 'B', 4]],
  }) },
  no: { s: 'A', g: () => mk({
    V: { A: [-4.1, 0.1], B: [-1.5, 2.1, { sy: -26 }], C: [-1.5, -1.8], D: [1.7, 2.1, { sy: -26 }], E: [1.7, -1.8], F: [4.2, 0.1] },
    E: [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]],
  }) },
};
function runDijkstra(g, s0) {
  const n = g.n, M = Array(n).fill(0), dp = Array(n).fill(Infinity), par = Array(n).fill(-1), pe = Array(n).fill(-1), rows = [];
  const snap = (x) => rows.push({ M: M.slice(), dp: dp.slice(), par: par.slice(), pe: pe.slice(), smin: -1, upd: [], tests: [], ...x });
  dp[s0] = 0;
  snap({});
  for (;;) {
    let s = -1;
    for (let i = 0; i < n; i++) if (!M[i] && dp[i] < Infinity && (s < 0 || dp[i] < dp[s])) s = i; // ex æquo : premier dans l'ordre alphabétique
    if (s < 0) break;
    M[s] = 1;
    const upd = [], tests = [];
    for (const y of g.succ[s]) {
      if (M[y.to]) continue;
      const w = g.edges[y.k].w, nd = dp[s] + w, ok = nd < dp[y.to]; // mise à jour seulement si strictement plus court
      tests.push({ to: y.to, w, nd, old: dp[y.to], ok, k: y.k });
      if (ok) { dp[y.to] = nd; par[y.to] = s; pe[y.to] = y.k; upd.push(y.to); }
    }
    snap({ smin: s, upd, tests });
  }
  return rows;
}
const INF = (d) => (d === Infinity ? '∞' : d);
const DJT = 'padding:2px 3px;';
function djTable(g, rows, k, s0) {
  const nm = g.names, th = (x, a = '') => `<th ${a} style="${DJT}">${x}</th>`;
  const head = `<tr>${th('Ét.', 'rowspan="2"')}${nm.map((x) => th(x, 'colspan="3"')).join('')}</tr><tr>${nm.map(() => th('M') + th('dp') + th('P')).join('')}</tr>`;
  const body = [];
  for (let r = 0; r <= k; r++) {
    const R = rows[r], line = [[r, r === k ? 'hi' : '']];
    nm.forEach((_, j) => {
      const cls = r === k && j === R.smin ? 'hi' : R.M[j] ? 'ok' : R.dp[j] === Infinity ? 'off' : '', st = !cls && R.upd.includes(j) ? colr(C.sun) : '';
      line.push([R.M[j], cls, st], [INF(R.dp[j]), cls, st], [j === s0 ? '-' : R.par[j] < 0 ? '?' : nm[R.par[j]], cls, st]);
    });
    body.push(line);
  }
  return tbl(head, body, DJT, 10.5);
}
const pathTo = (R, s0, t) => { const vs = [t], ks = []; for (let v = t; v !== s0 && R.par[v] >= 0; v = R.par[v]) { ks.unshift(R.pe[v]); vs.unshift(R.par[v]); } return { vs, ks }; };
const arcsTxt = (g, vs) => `<${vs.slice(1).map((v, i) => `(${g.names[vs[i]]}, ${g.names[v]})`).join(', ')}>`;
const dijkstra = {
  id: 'gr-dijkstra', chapters: ['gr-4'], title: 'Dijkstra pas à pas', flat: true,
  intro: "Jaune : le sommet marqué à cette étape. Vert : marqué, distance définitive. Bleu : découvert, distance provisoire. Le chemin vers l'arrivée choisie se lit en remontant les parents (arcs perlés).",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe et sommet initial', options: [['ex9', 'Exercice 9 du cours, départ B'], ['bfs', 'Contre-exemple du BFS, départ A'], ['no', 'Exemple non orienté, départ A']], value: 'ex9' },
    { id: 't', type: 'select', label: 'Arrivée', options: [['', 'Aucune'], ...'ABCDEF'.split('').map((x) => [x, x])], value: 'E' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => { const X = DJ_G[P.g], g = X.g(); return runDijkstra(g, g.ix[X.s]).length - 1; }, step: 1, value: 2 },
  ],
  build(stage, P) {
    const X = DJ_G[P.g], g = X.g(), s0 = g.ix[X.s], rows = runDijkstra(g, s0), k = clampi(P.k, 0, rows.length - 1), R = rows[k], nm = g.names, last = k === rows.length - 1;
    const t = P.t && g.ix[P.t] !== undefined && g.ix[P.t] !== s0 ? g.ix[P.t] : -1, path = t >= 0 && R.dp[t] < Infinity ? pathTo(R, s0, t) : null;
    const onPath = new Set(path ? path.ks : []), hot = new Map(R.tests.map((x) => [x.k, x])), tree = new Map();
    R.pe.forEach((e, j) => { if (e >= 0) tree.set(e, j); });
    drawGraph(stage, g, {
      vs: (i) => ({ ...(i === R.smin ? { color: C.sun } : R.M[i] ? { color: GR } : R.dp[i] < Infinity ? { color: C.neg } : { dim: true }), sub: R.dp[i] < Infinity ? `dp = ${R.dp[i]}` : '', subColor: i === R.smin ? C.sun : R.M[i] ? GR : C.neg }),
      es: (kk) => {
        const h = hot.get(kk), glow = onPath.has(kk);
        if (h && h.ok) return { color: C.sun, opacity: 1, lcolor: C.sun, glow };
        if (tree.has(kk)) return { color: R.M[tree.get(kk)] ? GR : C.neg, opacity: 0.95, glow };
        return h ? { opacity: 0.7 } : null;
      },
    });
    let etape = `Initialisation : $dp(${tn(nm[s0])}) = 0$, les autres distances provisoires valent $\\infty$. Aucun sommet marqué, aucun parent.`;
    if (k > 0) {
      const a = nm[R.smin], da = R.dp[R.smin];
      etape = `On marque ${a} : $dp = ${da}$ est la plus petite distance provisoire parmi les non marqués, elle devient définitive. `
        + (R.tests.length ? R.tests.map((x) => `${nm[x.to]} : $${da} + ${x.w} = ${x.nd} ${x.ok ? '<' : '\\ge'} ${x.old === Infinity ? '\\infty' : x.old}$, ${x.ok ? `mise à jour, parent ${a}` : 'rien ne change'}.`).join(' ') : 'Aucun successeur non marqué.');
    }
    const info = [
      { k: 'Algorithme de Dijkstra', v: "Marquer le sommet non marqué $s_{min}$ de plus petite $dp$ (ex æquo : ordre alphabétique). Pour chaque successeur $s$ non marqué, si $dp(s_{min}) + p(s_{min}, s) < dp(s)$ : mettre à jour $dp(s)$ et $\\mathrm{Parent}(s) = s_{min}$. À égalité, on ne change rien." },
      { k: `Étape ${k} sur ${rows.length - 1}`, v: etape },
      { k: 'Tableau du cours. M : marqué, dp : distance provisoire, P : parent', html: djTable(g, rows, k, s0) },
    ];
    if (t >= 0) {
      info.push({ k: `Chemin vers ${nm[t]}`, v: path
        ? `On remonte les parents : ${path.vs.slice().reverse().map((v) => nm[v]).join(' ← ')}. Chemin ${arcsTxt(g, path.vs)}, longueur pondérée ${R.dp[t]}, ${R.M[t] ? 'définitive' : 'encore provisoire'}.`
        : `${nm[t]} n'est pas encore découvert : $dp = \\infty$.` });
    }
    let lecture = null;
    if (last && t >= 0 && path) {
      const B = runColl(g, s0, 'file'), Rb = B[B.length - 1], pb = pathTo(Rb, s0, t), wb = pb.ks.reduce((a, e) => a + g.edges[e].w, 0);
      lecture = wb > R.dp[t]
        ? `Un BFS aurait reconstruit ${arcsTxt(g, pb.vs)} : ${pb.ks.length} ${g.dir ? 'arcs' : 'arêtes'} seulement, mais longueur pondérée ${wb} contre ${R.dp[t]} ici. Le moins d'${g.dir ? 'arcs' : 'arêtes'} n'est pas le plus court.`
        : `Ici le chemin du BFS, ${arcsTxt(g, pb.vs)}, a la même longueur pondérée ${wb}. Ce n'est pas garanti en général.`;
    }
    if (lecture) info.push({ k: 'Comparaison avec le BFS', v: lecture });
    else if (last) info.push({ k: 'Fin', v: "Il ne reste aucun sommet non marqué de distance finie. Les arcs verts forment l'arborescence des plus courts chemins. Les poids doivent être positifs ou nuls." });
    return { info };
  },
};

// ============================================================================
// gr-5 : composantes fortement connexes, CFC(x) = Desc(x) ∩ Asc(x), graphe réduit
// ============================================================================
const CFC_G = {
  ex10: () => mk({
    dir: true,
    V: { A: [-4.2, 0.2], B: [-2.4, 2.2], C: [-2.4, -1.7], D: [0.3, -1.7], E: [0.3, 2.2], F: [2.3, 0.2], G: [4.2, -1.5], H: [4.2, 2.4] },
    E: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'E'], ['C', 'A'], ['C', 'D'], ['D', 'E'], ['E', 'F'], ['E', 'H'], ['F', 'D'], ['F', 'E'], ['F', 'G']],
  }),
  wiki: WIKI,
  circ: () => mk({
    dir: true,
    V: { A: [-1.5, 1.5], B: [-4.2, 1.5], C: [1.2, 1.5], D: [0.4, -1.6], E: [3.4, -1.6], F: [4.1, 1.5], G: [-2.8, -1.6] },
    E: [['A', 'C'], ['B', 'A'], ['B', 'G'], ['C', 'D'], ['D', 'E'], ['D', 'G'], ['E', 'F'], ['F', 'A', undefined, { bend: -0.17 }], ['G', 'A'], ['G', 'D']],
  }),
};
function bfsSet(g, x, rev) {
  const seen = new Set([x]), order = [x], file = [x], tree = new Set();
  while (file.length) { const s = file.shift(); for (const y of (rev ? g.pred : g.succ)[s]) if (!seen.has(y.to)) { seen.add(y.to); order.push(y.to); file.push(y.to); tree.add(y.k); } }
  return { seen, order, tree };
}
function runCFC(g) {
  const cfc = Array(g.n).fill(-1), list = [], steps = [{ type: 'init', cfc: cfc.slice(), list: [] }];
  for (let x = 0; x < g.n; x++) {
    if (cfc[x] >= 0) continue;
    const D = bfsSet(g, x, false), A = bfsSet(g, x, true), mem = D.order.filter((i) => A.seen.has(i)).sort((a, b) => a - b);
    steps.push({ type: 'desc', x, D, cfc: cfc.slice(), list: list.slice() });
    steps.push({ type: 'asc', x, D, A, cfc: cfc.slice(), list: list.slice() });
    mem.forEach((i) => { cfc[i] = list.length; });
    list.push({ x, D: D.order, A: A.order, mem });
    steps.push({ type: 'inter', x, D, A, mem, cfc: cfc.slice(), list: list.slice() });
  }
  steps.push({ type: 'red', cfc: cfc.slice(), list: list.slice() });
  return steps;
}
function reduced(g, cfc, list) {
  const V = {}, seen = new Set(), E = [];
  list.forEach((c, j) => { V[`C${j + 1}`] = [c.mem.reduce((a, i) => a + g.pos[i][0], 0) / c.mem.length, c.mem.reduce((a, i) => a + g.pos[i][1], 0) / c.mem.length - OZ]; });
  g.edges.forEach((e) => { const a = cfc[e.u], b = cfc[e.v], key = `${a}>${b}`; if (a !== b && !seen.has(key)) { seen.add(key); E.push([`C${a + 1}`, `C${b + 1}`]); } });
  return mk({ dir: true, V, E });
}
const cfcScene = {
  id: 'gr-cfc', chapters: ['gr-5'], title: 'Composantes fortement connexes', flat: true,
  intro: "Pour un sommet x (jaune), un BFS sur G donne ses descendants (vert), un BFS sur le graphe transposé donne ses ascendants (bleu). L'intersection est sa composante fortement connexe (violet). La dernière étape montre le graphe réduit.",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe', options: [['ex10', 'Exercice 10 du cours (8 sommets)'], ['wiki', 'Wiki (activité 6)'], ['circ', 'Graphe des circuits (chapitre 4)']], value: 'ex10' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => runCFC(CFC_G[P.g]()).length - 1, step: 1, value: 3 },
  ],
  build(stage, P) {
    const g = CFC_G[P.g](), steps = runCFC(g), k = clampi(P.k, 0, steps.length - 1), S = steps[k], nm = g.names, x = S.x, set = (ids) => `\\{${ids.map((i) => tn(nm[i])).join(', ')}\\}`;
    const sub = (i) => (S.cfc[i] >= 0 ? `C${S.cfc[i] + 1}` : '');
    let etape, red = null;
    if (S.type === 'red') {
      red = reduced(g, S.cfc, S.list);
      drawGraph(stage, red, { vs: (i) => ({ color: C.gauss, sub: `{${S.list[i].mem.map((j) => nm[j]).join(', ')}}${red.pred[i].length ? '' : ' source'}${red.succ[i].length ? '' : ' puits'}` }), es: () => ({ opacity: 0.8 }) });
      etape = "Graphe réduit : un sommet par CFC, un arc de $C_i$ vers $C_j$ s'il existe au moins un arc d'un sommet de $C_i$ vers un sommet de $C_j$.";
    } else if (S.type === 'init') {
      drawGraph(stage, g);
      etape = "Aucune composante calculée. On prendra pour x le premier sommet, dans l'ordre alphabétique, qui n'a pas encore de CFC.";
    } else if (S.type === 'desc') {
      drawGraph(stage, g, { vs: (i) => ({ ...(i === x ? { color: C.sun } : S.D.seen.has(i) ? { color: GR } : { dim: true }), sub: sub(i), subColor: C.gauss }), es: (kk) => (S.D.tree.has(kk) ? { color: GR, opacity: 0.95, glow: true } : null) });
      etape = `$x = ${tn(nm[x])}$. BFS sur $G$ depuis ${nm[x]} : $\\mathrm{Desc}(${tn(nm[x])}) = ${set(S.D.order)}$ (ordre de découverte, x compris).`;
    } else if (S.type === 'asc') {
      drawGraph(stage, g, { vs: (i) => ({ ...(i === x ? { color: C.sun } : S.A.seen.has(i) ? { color: C.neg } : { dim: true }), sub: sub(i), subColor: C.gauss }), es: (kk) => ({ rev: true, ...(S.A.tree.has(kk) ? { color: C.neg, opacity: 0.95, glow: true } : {}) }) });
      etape = `Graphe transposé : tous les arcs sont inversés. BFS depuis ${nm[x]} : $\\mathrm{Asc}(${tn(nm[x])}) = ${set(S.A.order)}$.`;
    } else {
      const inC = new Set(S.mem);
      drawGraph(stage, g, {
        vs: (i) => ({ ...(inC.has(i) ? { color: C.gauss, ring: i === x } : S.cfc[i] >= 0 ? { color: C.gauss } : S.D.seen.has(i) ? { color: GR } : S.A.seen.has(i) ? { color: C.neg } : { dim: true }), sub: sub(i), subColor: C.gauss }),
        es: (kk, e) => (inC.has(e.u) && inC.has(e.v) ? { color: C.gauss, opacity: 0.95, glow: true } : null),
      });
      etape = `$\\mathrm{CFC}(${tn(nm[x])}) = \\mathrm{Desc}(${tn(nm[x])}) \\cap \\mathrm{Asc}(${tn(nm[x])}) = ${set(S.mem)}$ : c'est $C_{${S.list.length}}$.`;
    }
    const cs = (ids) => ids.map((i) => nm[i]).join('');
    const rows = S.list.map((c, j) => [[`C${j + 1}`, S.type === 'inter' && j === S.list.length - 1 ? 'hi' : ''], nm[c.x], [cs(c.D), '', colr(GR)], [cs(c.A), '', colr(C.neg)], [cs(c.mem), '', colr(C.gauss)]]);
    if (S.type === 'desc' || S.type === 'asc') rows.push([[`C${S.list.length + 1}`, 'hi'], nm[x], [cs(S.D.order), '', colr(GR)], S.type === 'asc' ? [cs(S.A.order), '', colr(C.neg)] : '', '']);
    const nb = S.list.length, done = S.type === 'red';
    return { info: [
      { k: 'Méthode du cours', v: "$\\mathrm{CFC}(x) = \\mathrm{Desc}(x) \\cap \\mathrm{Asc}(x)$. Les descendants de x s'obtiennent par un BFS sur $G$, ses ascendants par un BFS sur le transposé ${}^tG$. On recommence avec un sommet qui n'a pas encore de CFC." },
      { k: `Étape ${k} sur ${steps.length - 1}`, v: etape },
      { k: 'Composantes trouvées', html: rows.length ? tbl(['CFC', 'x', 'Desc(x)', 'Asc(x)', 'CFC(x)'], rows, TIGHT) : "<span>Aucune pour l'instant.</span>" },
      { k: 'Conclusion', v: done
        ? `${nb} composante${nb > 1 ? 's' : ''} fortement connexe${nb > 1 ? 's' : ''} : le graphe ${nb === 1 ? 'est' : "n'est pas"} fortement connexe. L'ordre du graphe réduit est le nombre de CFC.${nb > 1 ? ` Sources : ${red.names.filter((_, i) => !red.pred[i].length).join(', ')}. Puits : ${red.names.filter((_, i) => !red.succ[i].length).join(', ')}.` : ''}`
        : `${nb} CFC trouvée${nb > 1 ? 's' : ''} pour l'instant. Un graphe est fortement connexe si et seulement s'il n'a qu'une seule CFC.` },
      { k: 'Lecture', v: "Le graphe réduit n'a jamais de circuit : il possède au moins une source et un puits. Kosaraju s'appuie sur cette propriété pour trouver toutes les CFC en $O(n + m)$." },
    ] };
  },
};

// ============================================================================
// gr-6 : Ford-Fulkerson, marquage par BFS avec arcs directs et indirects
// ============================================================================
const FF_BIG = () => mk({
  dir: true,
  V: { S: [-4.3, 0.2], A: [-1.7, 2.3, { sy: -26 }], B: [-1.7, -1.8], C: [1.9, -1.8], D: [1.9, 2.3, { sy: -26 }], P: [4.3, 0.2] },
  E: [['S', 'A', 16], ['S', 'B', 13], ['A', 'B', 2], ['A', 'D', 12], ['B', 'A', 4], ['B', 'C', 14], ['C', 'D', 7], ['C', 'P', 4], ['D', 'B', 9], ['D', 'P', 20]],
});
const FF_SMALL = () => mk({
  dir: true,
  V: { S: [-3.8, 0.2], A: [0, 2.3, { sy: -26 }], B: [0, -1.8], P: [3.8, 0.2] },
  E: [['S', 'A', 4], ['S', 'B', 6], ['A', 'B', 2], ['A', 'P', 6], ['B', 'P', 3]],
});
const FF_G = {
  cours: { g: FF_BIG, f: [10, 5, 0, 11, 1, 8, 6, 2, 4, 13] },
  cours0: { g: FF_BIG, f: null },
  petit5: { g: FF_SMALL, f: [4, 1, 2, 2, 3] },
  petit0: { g: FF_SMALL, f: null },
};
function runFF(g, f0) {
  const n = g.n, f = f0 ? f0.slice() : Array(g.m).fill(0), T = n - 1, steps = [{ type: 'init', f: f.slice(), marks: Array(n).fill(null), rows: [], round: 0, cur: -1 }];
  const arc = (u, v) => g.edges.findIndex((e) => e.u === u && e.v === v);
  for (let round = 1; round < 80; round++) {
    const marks = Array(n).fill(null), file = [0], rows = [{ cur: -1, news: [], file: [0] }];
    marks[0] = { root: true };
    let found = false;
    steps.push({ type: 'mark', round, f: f.slice(), marks: marks.slice(), rows: rows.slice(), cur: -1, news: [] });
    while (file.length && !found) {
      const u = file.shift(), news = [];
      for (let v = 0; v < n; v++) {
        if (marks[v]) continue;
        const d = arc(u, v), r = arc(v, u);
        if (d >= 0 && f[d] < g.edges[d].w) marks[v] = { from: u, sign: '+', val: g.edges[d].w - f[d], k: d };       // marquage direct
        else if (r >= 0 && f[r] > 0) marks[v] = { from: u, sign: '−', val: f[r], k: r };                          // marquage indirect
        else continue;
        file.push(v); news.push(v);
        if (v === T) found = true;
      }
      rows.push({ cur: u, news, file: file.slice(), found });
      steps.push({ type: 'mark', round, f: f.slice(), marks: marks.slice(), rows: rows.slice(), cur: u, news, found });
    }
    if (!found) { steps[steps.length - 1].end = true; break; }
    const path = [];
    for (let v = T; v !== 0; v = marks[v].from) path.unshift({ v, ...marks[v] });
    const sigma = Math.min(...path.map((p) => p.val)), before = f.slice();
    path.forEach((p) => { f[p.k] += p.sign === '+' ? sigma : -sigma; });
    steps.push({ type: 'aug', round, f: f.slice(), before, marks: marks.slice(), rows: rows.slice(), path, sigma, cur: -1 });
  }
  return steps;
}
const ffSteps = (P) => { const X = FF_G[P.g], g = X.g(); return { g, steps: runFF(g, X.f) }; };
const flots = {
  id: 'gr-ford-fulkerson', chapters: ['gr-6'], title: 'Ford-Fulkerson pas à pas', flat: true,
  intro: "Sur chaque arc : flux en bleu, capacité en rose. Un BFS marque les sommets (vert), en jaune le sommet exploré. Dès que le puits P est marqué, on augmente le flot de σ le long du chemin. Quand P ne peut plus être marqué, le flot est maximal.",
  controls: [
    { id: 'g', type: 'select', label: 'Réseau et flot de départ', options: [['cours', 'Réseau du cours, flot de valeur 15'], ['cours0', 'Réseau du cours, flot nul'], ['petit5', 'Petit réseau, flot de valeur 5'], ['petit0', 'Petit réseau, flot nul']], value: 'cours' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => ffSteps(P).steps.length - 1, step: 1, value: 4 },
  ],
  build(stage, P) {
    const { g, steps } = ffSteps(P), k = clampi(P.k, 0, steps.length - 1), S = steps[k], nm = g.names, T = g.n - 1;
    const val = (f) => g.succ[0].reduce((a, y) => a + f[y.k], 0) - g.pred[0].reduce((a, y) => a + f[y.k], 0);
    const used = new Set(S.marks.filter((m) => m && !m.root).map((m) => m.k)), fresh = new Set((S.news || []).map((v) => S.marks[v].k));
    const onPath = new Set(S.type === 'aug' ? S.path.map((p) => p.k) : []), X = new Set(S.marks.map((m, i) => (m ? i : -1)).filter((i) => i >= 0));
    const cut = S.end ? g.edges.map((e, i) => (X.has(e.u) && !X.has(e.v) ? i : -1)).filter((i) => i >= 0) : [], back = S.end ? g.edges.map((e, i) => (!X.has(e.u) && X.has(e.v) ? i : -1)).filter((i) => i >= 0) : [];
    drawGraph(stage, g, {
      vs: (i) => {
        const m = S.marks[i], sub = m && !m.root && S.type === 'mark' ? `(${nm[m.from]}, ${m.sign}, ${m.val})` : '';
        if (S.type === 'init') return {};
        return { ...(i === S.cur ? { color: C.sun } : m ? { color: GR } : { dim: true }), sub, subColor: GR };
      },
      es: (kk, e) => {
        const label = `<span style="${colr(C.neg)}">${S.f[kk]}</span>/<span style="${colr(C.pos)}">${e.w}</span>`, sat = S.f[kk] === e.w;
        if (onPath.has(kk)) return { label, color: C.sun, opacity: 1, glow: true };
        if (S.end && cut.includes(kk)) return { label, color: C.pos, opacity: 1, glow: true };
        if (fresh.has(kk)) return { label, color: C.sun, opacity: 1 };
        if (S.type === 'mark' && used.has(kk)) return { label, color: GR, opacity: 0.9 };
        return { label, ...(sat ? { color: C.pos, opacity: 0.75 } : S.f[kk] > 0 ? { color: C.neg, opacity: 0.6 } : {}) };
      },
    });
    let etape, tk = 'Marquage';
    if (S.type === 'init') etape = `Flot de départ ${val(S.f) ? 'réalisable' : 'nul'} : capacités respectées et conservation en chaque sommet autre que S et P.`;
    else if (S.type === 'aug') {
      const chain = ['S', ...S.path.map((p) => nm[p.v])].join(' → '), ind = S.path.filter((p) => p.sign === '−');
      etape = `Chemin augmentant ${chain}. $\\sigma = \\min(${S.path.map((p) => p.val).join(', ')}) = ${S.sigma}$. ${ind.length ? `Arcs directs : flux augmenté de ${S.sigma}. Arc indirect ${ind.map((p) => `${nm[p.v]} → ${nm[p.from]}`).join(', ')} : flux diminué de ${S.sigma}.` : `Tous les arcs sont directs : flux augmenté de ${S.sigma}.`} Le débit passe de ${val(S.before)} à ${val(S.f)}.`;
    } else if (S.cur < 0) etape = `Recherche n° ${S.round} d'un chemin augmentant : on marque la source S et on l'enfile.`;
    else {
      etape = `Recherche n° ${S.round} : on défile ${nm[S.cur]}. ${S.news.length ? S.news.map((v) => `${nm[v]} reçoit (${nm[S.marks[v].from]}, ${S.marks[v].sign}, ${S.marks[v].val})`).join(', ') + '.' : 'Aucun sommet à marquer.'}${S.found ? ' P est marqué : un chemin augmentant existe.' : ''}${S.end ? ' La file est vide et P n\'est pas marqué : plus de chemin augmentant.' : ''}`;
    }
    const body = S.rows.map((r, ri) => [...nm.map((_, j) => (j === r.cur ? ['✓', ri === S.rows.length - 1 && S.type === 'mark' ? 'hi' : 'ok'] : r.news.includes(j) ? [`${nm[S.marks[j].from]},${S.marks[j].sign},${S.marks[j].val}`, '', ri === S.rows.length - 1 && S.type === 'mark' ? colr(C.sun) : ''] : '')),
      (r.file.map((j) => nm[j]).join(' ') || 'vide') + (r.found || (S.end && ri === S.rows.length - 1) ? ' (fin)' : '')]);
    const info = [
      { k: 'Marquage du cours', v: "Depuis $u$ : si l'arc $(u, v)$ n'est pas saturé, on marque $v$ par $(u, +, c(u,v) - f(u,v))$. Si l'arc $(v, u)$ porte un flux non nul, on marque $v$ par $(u, -, f(v,u))$ : c'est un arc indirect." },
      { k: `Étape ${k} sur ${steps.length - 1}`, v: etape },
      { k: S.round ? `Recherche n° ${S.round} : marques et file` : 'Marques et file', html: body.length ? tbl([...nm, 'file'], body, TIGHT) : '<span>La première recherche commence à l\'étape 1.</span>' },
      { k: 'Débit', v: `$d(f) = F^+(\\mathrm{S}) = F^-(\\mathrm{P}) = ${val(S.f)}$.${S.end ? ` Le flot est maximal, de valeur ${val(S.f)}.` : ''}` },
    ];
    if (S.end) {
      info.push({ k: 'Vérification par la coupe', v: `Sommets marqués à la dernière recherche : ${lst(g, [...X])}. Arcs qui en sortent : ${cut.map((i) => `${nm[g.edges[i].u]} → ${nm[g.edges[i].v]} (${g.edges[i].w})`).join(', ')}, tous saturés${back.length ? `. Arcs qui y entrent : flux ${back.map((i) => S.f[i]).join(', ')}` : ''}. Capacité totale ${cut.reduce((a, i) => a + g.edges[i].w, 0)} = valeur du flot.` });
    } else info.push({ k: 'Lecture', v: "Les sommets sont examinés dans l'ordre S, A, B, C, D, P. Un flot est maximal si et seulement s'il n'existe plus de chemin augmentant." });
    return { info };
  },
};

// ============================================================================
// gr-7 : théorème d'Euler et algorithme de Hierholzer
// ============================================================================
const EU_G = {
  tri: () => mk({ V: { A: [-4.2, 1.7], B: [-4.2, -1.1], C: [-2.2, 0.3], D: [-0.8, 2.3], E: [0.6, 0.3], F: [3, 1.7], G: [3, -1.1] }, E: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['C', 'D'], ['C', 'E'], ['D', 'E'], ['E', 'F'], ['E', 'G'], ['F', 'G']] }),
  maison: () => mk({ V: { A: [-2, -1.8], B: [2, -1.8], C: [-2, 0.6], D: [2, 0.6], E: [0, 2.5] }, E: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['C', 'E'], ['D', 'E']] }),
  konig: () => mk({ V: { A: [-1.2, 0.2], B: [-1.2, 2.5], C: [-1.2, -2.1], D: [2.8, 0.2] }, E: [['A', 'B', undefined, { bend: 0.12 }], ['A', 'B', undefined, { bend: -0.12 }], ['A', 'C', undefined, { bend: 0.12 }], ['A', 'C', undefined, { bend: -0.12 }], ['A', 'D'], ['B', 'D'], ['C', 'D']] }),
  orient: () => mk({ dir: true, V: { A: [-3.6, 1.7], B: [-3.6, -1.1], C: [0, 0.3], D: [3.6, 1.7], E: [3.6, -1.1] }, E: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D'], ['D', 'E'], ['E', 'C']] }),
};
function eulerKind(g) {
  const deg = g.nb.map((l) => l.length), odd = deg.map((d, i) => (d % 2 ? i : -1)).filter((i) => i >= 0);
  if (g.dir) {
    const bal = g.succ.every((l, i) => l.length === g.pred[i].length), fc = bfsSet(g, 0, false).seen.size === g.n && bfsSet(g, 0, true).seen.size === g.n;
    return { deg, odd, bal, conn: fc, kind: bal && fc ? 'cycle' : 'none', start: 0 };
  }
  const conn = runCC(g).at(-1).comps.length === 1;
  return { deg, odd, conn, kind: !conn ? 'none' : odd.length === 0 ? 'cycle' : odd.length === 2 ? 'chaine' : 'none', start: odd.length === 2 ? odd[0] : 0 };
}
/** Hierholzer : un pas = une arête marquée. On suit toujours la première arête non marquée (voisins dans l'ordre alphabétique). */
function hierholzer(g, start, chain = false) {
  const used = Array(g.m).fill(-1), steps = [], next = (v) => (g.dir ? g.succ[v] : g.nb[v]).find((y) => used[y.k] < 0);
  let tour = [start], at = 0, c = 0;
  while (at >= 0) {
    const v0 = tour[at], sub = [v0];
    let v = v0;
    for (;;) {
      const y = next(v);
      if (!y) break; // bloqué : n'arrive que pour une chaîne, à l'autre sommet de degré impair
      used[y.k] = c; v = y.to; sub.push(v);
      const closed = (v === v0 && !(chain && c === 0)) || !next(v); // chaîne : le premier parcours va jusqu'au blocage
      if (closed) tour = [...tour.slice(0, at), ...sub, ...tour.slice(at + 1)];
      steps.push({ used: used.slice(), c, sub: sub.slice(), cur: v, v0, closed, tour: tour.slice() });
      if (closed) break;
    }
    c++;
    at = tour.findIndex((x) => next(x));
  }
  return steps;
}
const eulerSteps = (P) => { const g = EU_G[P.g](), K = eulerKind(g); return { g, K, steps: K.kind === 'none' ? [] : hierholzer(g, K.start, K.kind === 'chaine') }; };
const euler = {
  id: 'gr-euler', chapters: ['gr-7'], title: 'Euler et Hierholzer', flat: true,
  intro: "Sous chaque sommet, son degré : vert s'il est pair, rose s'il est impair. Le théorème d'Euler dit si une chaîne ou un cycle eulérien existe. Puis Hierholzer marque une arête par étape (jaune : cycle en cours, vert : cycles déjà fusionnés).",
  controls: [
    { id: 'g', type: 'select', label: 'Graphe', options: [['tri', 'Trois triangles (cycle eulérien)'], ['maison', 'Maison (chaîne eulérienne)'], ['konig', 'Ponts de Königsberg'], ['orient', 'Graphe orienté (circuit eulérien)']], value: 'tri' },
    { id: 'k', label: 'Étape de Hierholzer', min: 0, max: (P) => eulerSteps(P).steps.length, step: 1, value: 5, when: (P) => eulerSteps(P).steps.length > 0 },
  ],
  build(stage, P) {
    const { g, K, steps } = eulerSteps(P), k = clampi(P.k, 0, steps.length), S = k ? steps[k - 1] : null, nm = g.names;
    const even = (i) => (g.dir ? g.succ[i].length === g.pred[i].length : K.deg[i] % 2 === 0);
    drawGraph(stage, g, {
      vs: (i) => ({ color: S && i === S.cur ? C.sun : even(i) ? GR : C.pos, sub: g.dir ? `+${g.succ[i].length} / −${g.pred[i].length}` : `deg ${K.deg[i]}`, subColor: even(i) ? GR : C.pos }),
      es: (kk) => (S && S.used[kk] === S.c ? { color: C.sun, opacity: 1, glow: true } : S && S.used[kk] >= 0 ? { color: GR, opacity: 0.9, glow: true } : null),
    });
    const sep = g.dir ? ' → ' : ' – ', seq = (vs) => vs.map((v) => nm[v]).join(sep);
    const verdict = g.dir
      ? (K.kind === 'cycle' ? "Fortement connexe et $\\deg^+(s) = \\deg^-(s)$ pour tout sommet : le graphe admet un circuit eulérien." : "La condition n'est pas remplie : pas de circuit eulérien.")
      : !K.conn ? "Le graphe n'est pas connexe : ni chaîne ni cycle eulérien."
        : K.odd.length === 0 ? "Connexe et aucun sommet de degré impair : le graphe est eulérien, il admet un cycle eulérien."
          : K.odd.length === 2 ? `Connexe et exactement 2 sommets de degré impair (${lst(g, K.odd)}) : le graphe est semi-eulérien. Il admet une chaîne eulérienne dont les extrémités sont ${nm[K.odd[0]]} et ${nm[K.odd[1]]}, mais pas de cycle eulérien.`
            : `${K.odd.length} sommets de degré impair (${lst(g, K.odd)}) : ni chaîne ni cycle eulérien. On ne peut pas passer une et une seule fois par chaque arête.`;
    const degT = g.dir
      ? tbl(['Sommet', ...nm], [['deg+', ...g.succ.map((l) => l.length)], ['deg−', ...g.pred.map((l) => l.length)]])
      : tbl(['Sommet', ...nm], [['deg', ...K.deg.map((d) => [d, '', colr(d % 2 ? C.pos : GR)])]]);
    const info = [
      { k: "Théorème d'Euler", v: g.dir
        ? "Un graphe orienté admet un circuit eulérien si et seulement s'il est fortement connexe et si $\\deg^+(s) = \\deg^-(s)$ pour tout sommet."
        : "Un graphe non orienté admet une chaîne eulérienne si et seulement s'il est connexe et possède 0 ou 2 sommets de degré impair. Avec 0, c'est un cycle eulérien." },
      { k: `Degrés (somme ${g.dir ? `des deg+ = ${g.m} = m` : `${K.deg.reduce((a, b) => a + b, 0)} = 2m`})`, html: degT },
      { k: 'Verdict', v: verdict },
    ];
    if (steps.length) {
      const what = K.kind === 'chaine' ? 'chaîne' : g.dir ? 'circuit' : 'cycle';
      info.push({ k: `Hierholzer, étape ${k} sur ${steps.length}`, v: !S
        ? `Toutes les ${g.dir ? 'arcs sont non marqués' : 'arêtes sont non marquées'}. Départ : ${nm[K.start]}${K.kind === 'chaine' ? ', un des deux sommets de degré impair' : ''}.`
        : `${S.c === 0 ? `Premier parcours depuis ${nm[S.v0]}` : `Détour n° ${S.c} depuis ${nm[S.v0]}, qui avait encore des ${g.dir ? 'arcs non marqués' : 'arêtes non marquées'}`} : ${seq(S.sub)}${S.closed ? (S.c === 0 ? '. Parcours terminé.' : `. Cycle fermé, inséré à l'emplacement de ${nm[S.v0]}.`) : ' …'} ${k === steps.length ? `Tout est marqué. ${what[0].toUpperCase() + what.slice(1)} eulérien${what === 'chaîne' ? 'ne' : ''} : ${seq(S.tour)}.` : S.closed || S.c > 0 ? `Parcours fusionné : ${seq(S.tour)}.` : ''}` });
      info.push({ k: 'Lecture', v: `Depuis le sommet courant, on suit ${g.dir ? 'le premier arc non marqué' : 'la première arête non marquée'} (voisins dans l'ordre alphabétique) jusqu'à revenir au départ. S'il reste des ${g.dir ? 'arcs' : 'arêtes'}, on repart d'un sommet du cycle qui en possède encore et on insère le détour.${K.kind === 'chaine' ? ' Pour une chaîne, on part d\'un sommet de degré impair et le premier parcours s\'arrête à l\'autre.' : ''}` });
    } else info.push({ k: 'Lecture', v: "Königsberg : A est l'île, B et C les deux rives, D l'autre île. Chaque pont est une arête, d'où un multigraphe. La réponse à la question d'Euler est non." });
    return { info };
  },
};

// ---- Détection d'un cycle (BFS, non orienté) ou d'un circuit (DFS récursif, orienté) ----
const LOS = (dir) => mk({ dir, V: { A: [-3.2, 0.2], B: [0, 2.3], C: [0, -1.9], D: [3.2, 0.2] }, E: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D']] });
const DET = {
  bfsNO: { g: () => LOS(false), mode: 'file' },
  bfsO: { g: () => LOS(true), mode: 'file' },
  dfsO: { g: () => LOS(true), mode: 'rec' },
  dfsC: { g: () => mk({ dir: true, V: { A: [-4, 0.4], B: [-1.6, 2.3], C: [1.6, -1.7], D: [0.9, 0.9], E: [3.9, 0.4], F: [-1.6, -1.7] }, E: [['A', 'B'], ['A', 'F'], ['B', 'D'], ['C', 'B'], ['D', 'E'], ['E', 'C']] }), mode: 'rec' },
};
const detRows = (P) => { const X = DET[P.g], g = X.g(); return { g, mode: X.mode, rows: X.mode === 'rec' ? runRec(g, 0, true) : runColl(g, 0, 'file', true) }; };
const detection = {
  id: 'gr-detection-cycle', chapters: ['gr-7'], title: 'Détecter un cycle ou un circuit', flat: true,
  intro: "Un BFS suffit pour détecter un cycle dans un graphe non orienté. Sur un graphe orienté, la même méthode donne de fausses alertes : il faut un DFS récursif et les trois marques 0, 1, 2. Avance l'étape jusqu'à l'arrêt (arc rose) ou jusqu'à la fin.",
  controls: [
    { id: 'g', type: 'select', label: 'Cas', options: [['bfsNO', 'Losange non orienté, BFS'], ['bfsO', 'Losange orienté, BFS (piège)'], ['dfsO', 'Losange orienté, DFS récursif'], ['dfsC', 'Graphe orienté à 6 sommets, DFS récursif']], value: 'bfsNO' },
    { id: 'k', label: 'Étape', min: 0, max: (P) => detRows(P).rows.length - 1, step: 1, value: 2 },
  ],
  build(stage, P) {
    const { g, mode, rows } = detRows(P), k = clampi(P.k, 0, rows.length - 1), R = rows[k], nm = g.names, last = k === rows.length - 1, stopped = rows.at(-1).stop >= 0;
    drawExplore(stage, g, R);
    // Vérité terrain : un circuit existe si une CFC a plus d'un sommet ; un cycle si m > n - (nombre de composantes).
    const real = g.dir ? runCFC(g).at(-1).list.some((c) => c.mem.length > 1) : g.m > g.n - runCC(g).at(-1).comps.length, what = g.dir ? 'circuit' : 'cycle';
    let etape;
    if (R.stop >= 0) {
      etape = mode === 'rec'
        ? `Dans dfs(${nm[R.cur]}), le successeur ${nm[R.stop]} a la marque 1 : il est découvert mais pas encore exploré, donc encore dans la pile d'appels. STOP, circuit détecté.`
        : `On explore ${nm[R.cur]} : ${nm[R.stop]} est déjà marqué et ce n'est pas le parent de ${nm[R.cur]}${R.par[R.cur] >= 0 ? ` (qui est ${nm[R.par[R.cur]]})` : ''}. STOP, cycle détecté.`;
    } else if (mode === 'rec') {
      etape = R.type === 'appel' ? `Appel dfs(${nm[R.cur]}) : marque 1.` : `Tous les successeurs de ${nm[R.cur]} sont traités sans alerte : marque 2, l'appel se termine.`;
    } else etape = R.cur < 0 ? `On marque ${nm[0]} et on l'enfile.` : `On défile ${nm[R.cur]}. ${R.news.length ? `Marqués et enfilés : ${lst(g, R.news)}.` : 'Aucun nouveau sommet.'}${R.seen.length ? ` ${lst(g, R.seen)} : c'est son parent, on ne fait rien.` : ''}`;
    const concl = !last ? "Va jusqu'à la dernière étape pour conclure."
      : stopped
        ? (real ? `L'algorithme s'arrête sur une alerte, et le graphe contient bien un ${what}.` : `Fausse alerte : ${nm[rows.at(-1).stop]} est atteint par deux chemins différents, mais aucun circuit ne permet de revenir à son point de départ. La méthode du BFS n'est valable que pour un graphe non orienté.`)
        : `FIN sans alerte : le graphe ne contient pas de ${what}${real ? ' atteignable depuis A' : ''}.`;
    return { info: [
      { k: 'Méthode du cours', v: mode === 'rec'
        ? "dfs(s) : marquer s à 1. Pour chaque successeur s' : s'il est à 1, STOP, circuit détecté ; s'il est à 0, noter son parent et rappeler dfs. Enfin marquer s à 2."
        : "BFS avec parents. En explorant s, pour chaque voisin s' : s'il est déjà marqué et que ce n'est pas le parent de s, STOP, cycle détecté. Sinon le marquer, l'enfiler et noter Parent(s') = s." },
      { k: `Étape ${k} sur ${rows.length - 1}`, v: etape },
      { k: 'Marquages (0 non découvert, 1 découvert, 2 exploré)', html: markTable(g, rows, k, mode) },
      { k: 'Parents dans le parcours', html: parentTable(g, R, 0) },
      { k: 'Conclusion', v: concl },
    ] };
  },
};

export default [representations, coloration, parcours, composantes, dijkstra, cfcScene, flots, euler, detection];

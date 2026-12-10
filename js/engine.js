// Moteur de scène : rendu en particules lumineuses, caméra orbitale, étiquettes HTML.
// Repère physique : z vers le haut.
import * as THREE from '../vendor/three.module.min.js';
export { THREE };

const V3 = THREE.Vector3;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

let _glow;
function glowTex() {
  if (_glow) return _glow;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.22, 'rgba(255,255,255,.6)');
  r.addColorStop(0.55, 'rgba(255,255,255,.13)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  _glow = new THREE.CanvasTexture(c);
  return _glow;
}

const flat = (a) => {
  if (a instanceof Float32Array) return a;
  if (a.length && typeof a[0] === 'number') return new Float32Array(a);
  const out = new Float32Array(a.length * 3);
  a.forEach((p, i) => out.set(p, i * 3));
  return out;
};
const col = (c) => (c instanceof THREE.Color ? c : new THREE.Color(c));

export class Stage {
  constructor(host, opts = {}) {
    this.host = host;
    host.classList.add('stage');
    this.ok = true;
    try {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      this.ok = false;
      host.innerHTML = '<p class="stage-fail">La 3D ne démarre pas sur cet appareil (WebGL indisponible). Le résumé et le QCM restent accessibles.</p>';
      return;
    }
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.canvas = this.renderer.domElement;
    host.appendChild(this.canvas);
    this.layer = document.createElement('div');
    this.layer.className = 'stage-labels';
    host.appendChild(this.layer);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.05, 500);
    this.camera.up.set(0, 0, 1);
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.view = { r: opts.r ?? 13, th: opts.th ?? 1.12, ph: opts.ph ?? 0.75, target: new V3(...(opts.target || [0, 0, 0])) };
    this.spin = opts.spin || 0;
    this.maxFit = opts.maxFit;
    this.interactive = opts.interactive !== false;
    this.labels = [];
    this.ticks = [];
    this.t = 0;
    this._last = performance.now();
    this._dead = false;

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(host);
    this.resize();
    if (this.interactive) this._bind();
    this._loop = this._loop.bind(this);
    this._raf = requestAnimationFrame(this._loop);
  }

  resize() {
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
    this.w = w; this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Sur écran étroit, on recule pour garder la scène entière.
    this.fit = w / h < 1 ? Math.min(this.maxFit || 1.9, 1 / (w / h)) : 1;
    // Scène plate sur écran étroit : recule assez pour que toute la largeur utile tienne.
    // Décale l'image quand un panneau recouvre un bord de la scène.
    const sx = this.shift ? this.shift() : 0;
    if (this.flatW && !sx) this.fit = Math.max(this.fit, this.flatW / (2 * Math.tan(Math.PI / 10) * this.flatR * (w / h)));
    if (sx) this.camera.setViewOffset(w, h, sx, 0, w, h); else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  _bind() {
    const c = this.canvas, pts = new Map();
    let pinch = 0, mid = null, multi = false;
    const two = () => { const [a, b] = [...pts.values()]; return [Math.hypot(a[0] - b[0], a[1] - b[1]), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]; };
    c.addEventListener('pointerdown', (e) => {
      // Un premier doigt (ou la souris) : aucun autre contact n'est en cours, on oublie les contacts fantômes.
      if (e.isPrimary) { pts.clear(); multi = false; }
      try { c.setPointerCapture(e.pointerId); } catch {}
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      this.spin = 0;
      if (pts.size === 2) { [pinch, mid] = two(); multi = true; }
    });
    c.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) {
        if (multi) return; // fin de pincement : le doigt restant ne fait pas tourner la scène
        if (this.lock) { // scène plate : on déplace au lieu de tourner
          const u = 2 * Math.tan(Math.PI / 10) * this.view.r * this.fit / this.h;
          this.view.target.x -= (e.clientX - prev[0]) * u; this.view.target.z += (e.clientY - prev[1]) * u;
          return;
        }
        this.view.ph -= (e.clientX - prev[0]) * 0.006;
        this.view.th = Math.min(Math.PI - 0.06, Math.max(0.06, this.view.th - (e.clientY - prev[1]) * 0.006));
      } else if (pts.size === 2) {
        const [d, m] = two();
        if (pinch && d > 20) { this.panBy(m[0] - mid[0], m[1] - mid[1]); this.zoomAt(m[0], m[1], pinch / d); }
        pinch = d; mid = m;
      }
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; if (!pts.size) multi = false; };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    c.addEventListener('lostpointercapture', up);
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoomAt(e.clientX, e.clientY, Math.exp(e.deltaY * 0.0012));
    }, { passive: false });
  }

  /** Zoom d'un facteur k en gardant fixe le point de la scène situé sous (cx, cy). */
  zoomAt(cx, cy, k) {
    const v = this.view, r1 = Math.min(80, Math.max(2, v.r * k));
    if (!this.lock) {
      const q = this.canvas.getBoundingClientRect(), u = 2 * Math.tan(Math.PI / 10) * v.r * this.fit / this.h;
      const P = v.target.clone()
        .addScaledVector(new V3().setFromMatrixColumn(this.camera.matrixWorld, 0), (cx - q.left - q.width / 2) * u)
        .addScaledVector(new V3().setFromMatrixColumn(this.camera.matrixWorld, 1), -(cy - q.top - q.height / 2) * u);
      v.target.sub(P).multiplyScalar(r1 / v.r).add(P);
    }
    v.r = r1;
  }

  /** Déplace la vue de (dx, dy) pixels : la scène suit les doigts. */
  panBy(dx, dy) {
    const v = this.view, u = 2 * Math.tan(Math.PI / 10) * v.r * this.fit / this.h;
    if (this.lock) { v.target.x -= dx * u; v.target.z += dy * u; return; }
    v.target.addScaledVector(new V3().setFromMatrixColumn(this.camera.matrixWorld, 0), -dx * u)
      .addScaledVector(new V3().setFromMatrixColumn(this.camera.matrixWorld, 1), dy * u);
  }

  /** Scène plate : sur écran étroit, recentre et recule pour que toutes les étiquettes tiennent en largeur. */
  frameFlat(on) {
    if (!this.ok) return;
    const T = this.view.target;
    if (!on) {
      if (this._flat) { T.x = this._flat.x; T.z = this._flat.z; this._flat = null; this.flatW = 0; this.resize(); }
      return;
    }
    const F = this._flat ??= { x: T.x, z: T.z, r: this.view.r, cx: null, w: 0 };
    if (this.shift && this.shift()) { if (this.flatW) { this.flatW = 0; this.resize(); } return; }
    const L = this.labels.filter((l) => !l.hidden);
    if (!L.length) return;
    if (F.cx == null) { let a = Infinity, b = -Infinity; for (const l of L) { a = Math.min(a, l.pos.x); b = Math.max(b, l.pos.x); } F.cx = (a + b) / 2; T.x = F.cx; }
    const w = this.w;
    for (const l of L) {
      const half = l.el.offsetWidth / 2 + 6, d = l.pos.x - F.cx;
      const room = d > 0 ? w / 2 - l.dx - half : w / 2 + l.dx - half;
      if (room > 20) F.w = Math.max(F.w, Math.abs(d) * w / room);
    }
    if (F.w !== this.flatW) { this.flatW = F.w; this.flatR = F.r; this.resize(); }
  }

  setView(v) { Object.assign(this.view, v, v.target ? { target: new V3(...v.target) } : {}); }

  _loop(now) {
    if (this._dead) return;
    this._raf = requestAnimationFrame(this._loop);
    if (document.hidden || !this.host.isConnected) return;
    const dt = Math.min(0.05, (now - this._last) / 1000);
    this._last = now;
    const step = REDUCED ? 0 : dt;
    this.t += step;
    if (this.spin) this.view.ph += this.spin * step;
    for (const f of this.ticks) f(this.t, step);
    const { r, th, ph, target } = this.view, R = r * this.fit;
    this.camera.position.set(
      target.x + R * Math.sin(th) * Math.cos(ph),
      target.y + R * Math.sin(th) * Math.sin(ph),
      target.z + R * Math.cos(th));
    this.camera.lookAt(target);
    this.renderer.render(this.scene, this.camera);
    this._placeLabels();
  }

  _placeLabels() {
    const v = new V3();
    for (const L of this.labels) {
      v.copy(L.pos).project(this.camera);
      if (v.z > 1 || L.hidden) { L.el.style.display = 'none'; continue; }
      L.el.style.display = '';
      L.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * this.w + L.dx).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * this.h + L.dy).toFixed(1)}px) translate(-50%,-50%)`;
    }
  }

  /** Vide la scène (garde la caméra). */
  clear() {
    if (!this.ok) return;
    this.root.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material.map !== glowTex()) o.material.dispose?.(); });
    this.root.clear();
    this.labels.forEach((l) => l.el.remove());
    this.labels = [];
    this.ticks = [];
  }

  dispose() {
    this._dead = true;
    if (!this.ok) return;
    cancelAnimationFrame(this._raf);
    this._ro.disconnect();
    this.clear();
    this.renderer.dispose();
    this.renderer.forceContextLoss?.();
    this.canvas.remove();
    this.layer.remove();
  }

  onTick(f) { this.ticks.push(f); }

  /** Nuage de points lumineux. arr : [[x,y,z],…] ou tableau plat. */
  points(arr, { color = 0xffffff, colors, size = 0.12, opacity = 1 } = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(flat(arr), 3));
    if (colors) g.setAttribute('color', new THREE.BufferAttribute(flat(colors), 3));
    const m = new THREE.PointsMaterial({
      size: size * 2.6, map: glowTex(), transparent: true, opacity, depthWrite: false,
      blending: THREE.AdditiveBlending, vertexColors: !!colors, color: colors ? 0xffffff : col(color),
    });
    const o = new THREE.Points(g, m);
    o.frustumCulled = false;
    this.root.add(o);
    return o;
  }

  line(pts, { color = 0xffffff, opacity = 0.5, closed = false } = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(flat(pts), 3));
    const m = new THREE.LineBasicMaterial({ color: col(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
    const o = closed ? new THREE.LineLoop(g, m) : new THREE.Line(g, m);
    o.frustumCulled = false;
    this.root.add(o);
    return o;
  }

  /** Flèche (tige + pointe). Retourne { set(origine, vecteur), obj }. */
  arrow(o, v, { color = 0xffffff, width = 0.035, opacity = 1 } = {}) {
    const mat = new THREE.MeshBasicMaterial({ color: col(color), transparent: true, opacity });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), mat);
    const head = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 14), mat);
    const g = new THREE.Group();
    g.add(shaft, head);
    this.root.add(g);
    const up = new V3(0, 1, 0), d = new V3();
    const api = {
      obj: g,
      set(o2, v2) {
        d.set(...v2);
        const L = d.length();
        g.visible = L > 1e-4;
        if (!g.visible) return api;
        const hl = Math.min(width * 5.5, L * 0.45), hw = Math.min(width * 2.3, hl * 0.5);
        g.position.set(...o2);
        g.quaternion.setFromUnitVectors(up, d.clone().normalize());
        shaft.scale.set(width, L - hl, width);
        shaft.position.set(0, (L - hl) / 2, 0);
        head.scale.set(hw, hl, hw);
        head.position.set(0, L - hl / 2, 0);
        return api;
      },
    };
    return api.set(o, v);
  }

  /** Surface translucide (pour les surfaces de Gauss, plaques…). */
  mesh(geometry, { color = 0xffffff, opacity = 0.07, wire = false } = {}) {
    const m = new THREE.MeshBasicMaterial({ color: col(color), transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, wireframe: wire, blending: THREE.AdditiveBlending });
    const o = new THREE.Mesh(geometry, m);
    this.root.add(o);
    return o;
  }

  /** Étiquette HTML accrochée à un point 3D. `html` peut contenir du KaTeX déjà rendu. */
  label(html, p, { color, dx = 0, dy = 0, cls = '' } = {}) {
    const el = document.createElement('div');
    el.className = 'slabel ' + cls;
    el.innerHTML = html;
    if (color) el.style.color = typeof color === 'number' ? '#' + color.toString(16).padStart(6, '0') : color;
    this.layer.appendChild(el);
    const L = { el, pos: new V3(...p), dx, dy, hidden: false };
    this.labels.push(L);
    return { el, set(p2) { L.pos.set(...p2); }, html(h) { el.innerHTML = h; }, show(b) { L.hidden = !b; } };
  }

  axes(L = 4, names = ['x', 'y', 'z'], opacity = 0.28) {
    [[L, 0, 0], [0, L, 0], [0, 0, L]].forEach((e, i) => {
      this.line([[0, 0, 0], e], { color: 0xffffff, opacity });
      this.label(names[i], e.map((x) => x * 1.06), { cls: 'axis' });
    });
  }

  /**
   * Particules qui suivent un champ. field(p, out) écrit le vecteur dans out.
   * spawn(i) -> [x,y,z]. alive(p) -> false pour recycler la particule.
   */
  flow({ n = 500, spawn, field, speed = 1, life = 4, color = 0xffffff, size = 0.1, alive, dir = 1 }) {
    const pos = new Float32Array(n * 3), cols = new Float32Array(n * 3), age = new Float32Array(n);
    const base = col(color), p = [0, 0, 0], f = [0, 0, 0];
    const adv = (i, dt) => {
      p[0] = pos[i * 3]; p[1] = pos[i * 3 + 1]; p[2] = pos[i * 3 + 2];
      field(p, f);
      const m = Math.hypot(f[0], f[1], f[2]) || 1, k = dir * speed * dt / m;
      p[0] += f[0] * k; p[1] += f[1] * k; p[2] += f[2] * k;
      pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2];
      age[i] += dt;
      if (age[i] > life || (alive && !alive(p))) reset(i);
    };
    const reset = (i) => { pos.set(spawn(i), i * 3); age[i] = 0; };
    for (let i = 0; i < n; i++) {
      reset(i);
      const steps = Math.floor(Math.random() * life / 0.05);
      for (let s = 0; s < steps; s++) adv(i, 0.05);
    }
    const paint = () => {
      for (let i = 0; i < n; i++) {
        const a = age[i] / life, k = Math.min(1, a * 6, (1 - a) * 4);
        cols[i * 3] = base.r * k; cols[i * 3 + 1] = base.g * k; cols[i * 3 + 2] = base.b * k;
      }
    };
    paint();
    const obj = this.points(pos, { colors: cols, size });
    this.onTick((t, dt) => {
      if (!dt) return;
      for (let i = 0; i < n; i++) adv(i, dt);
      paint();
      obj.geometry.attributes.position.needsUpdate = true;
      obj.geometry.attributes.color.needsUpdate = true;
    });
    return obj;
  }
}

/** Intègre une ligne de champ depuis `start`. Retourne [[x,y,z],…]. */
export function trace(field, start, { h = 0.06, max = 500, dir = 1, stop } = {}) {
  const pts = [start.slice()], p = start.slice(), f = [0, 0, 0], q = [0, 0, 0];
  for (let i = 0; i < max; i++) {
    field(p, f);
    let m = Math.hypot(f[0], f[1], f[2]);
    if (m < 1e-9) break;
    q[0] = p[0] + dir * h * 0.5 * f[0] / m; q[1] = p[1] + dir * h * 0.5 * f[1] / m; q[2] = p[2] + dir * h * 0.5 * f[2] / m;
    field(q, f);
    m = Math.hypot(f[0], f[1], f[2]);
    if (m < 1e-9) break;
    p[0] += dir * h * f[0] / m; p[1] += dir * h * f[1] / m; p[2] += dir * h * f[2] / m;
    if (stop && stop(p)) break;
    pts.push(p.slice());
  }
  return pts;
}

// ---- Générateurs de nuages -------------------------------------------------
const G = Math.PI * (3 - Math.sqrt(5));
export const cloud = {
  sphere(R, n, c = [0, 0, 0]) {
    const a = [];
    for (let i = 0; i < n; i++) {
      const z = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - z * z), t = i * G;
      a.push([c[0] + R * r * Math.cos(t), c[1] + R * r * Math.sin(t), c[2] + R * z]);
    }
    return a;
  },
  ball(R, n, c = [0, 0, 0]) {
    const a = [];
    for (let i = 0; i < n; i++) {
      const z = 1 - 2 * Math.random(), r = Math.sqrt(1 - z * z), t = Math.random() * 2 * Math.PI, k = R * Math.cbrt(Math.random());
      a.push([c[0] + k * r * Math.cos(t), c[1] + k * r * Math.sin(t), c[2] + k * z]);
    }
    return a;
  },
  disk(R, n, z = 0) {
    const a = [];
    for (let i = 0; i < n; i++) { const r = R * Math.sqrt((i + 0.5) / n), t = i * G; a.push([r * Math.cos(t), r * Math.sin(t), z]); }
    return a;
  },
  ring(R, n, z = 0) {
    const a = [];
    for (let i = 0; i < n; i++) { const t = 2 * Math.PI * i / n; a.push([R * Math.cos(t), R * Math.sin(t), z]); }
    return a;
  },
  /** Paroi latérale d'un cylindre d'axe z, de z0 à z1. */
  tube(R, z0, z1, n) {
    const a = [], rows = Math.max(2, Math.round(Math.sqrt(n * (z1 - z0) / (2 * Math.PI * R)))), per = Math.max(6, Math.round(n / rows));
    for (let j = 0; j < rows; j++) for (let i = 0; i < per; i++) {
      const t = 2 * Math.PI * (i + (j % 2) * 0.5) / per;
      a.push([R * Math.cos(t), R * Math.sin(t), z0 + (z1 - z0) * j / (rows - 1)]);
    }
    return a;
  },
  rect(w, h, nx, ny, map = (u, v) => [u, v, 0]) {
    const a = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) a.push(map(-w / 2 + w * i / (nx - 1), -h / 2 + h * j / (ny - 1)));
    return a;
  },
  segment(a0, a1, n) {
    const a = [];
    for (let i = 0; i < n; i++) { const k = i / (n - 1); a.push([a0[0] + (a1[0] - a0[0]) * k, a0[1] + (a1[1] - a0[1]) * k, a0[2] + (a1[2] - a0[2]) * k]); }
    return a;
  },
};

export const rnd = (a, b) => a + Math.random() * (b - a);

/**
 * Repère 2D pour les courbes (scènes « à plat », vues de face : x à droite, y vers le haut).
 * x, y : [min, max] en unités réelles. Retourne des aides qui prennent des coordonnées réelles.
 */
export function plane2d(stage, { x, y, w = 10, h = 6.2, xl = '', yl = '', xt = [], yt = [], fmt = (v) => String(v).replace('.', ',') }) {
  const X = (v) => -w / 2 + w * (v - x[0]) / (x[1] - x[0]), Y = (v) => -h / 2 + h * (v - y[0]) / (y[1] - y[0]);
  const P = (a, b) => [X(a), 0, Y(b)];
  const ox = Math.min(Math.max(0, x[0]), x[1]), oy = Math.min(Math.max(0, y[0]), y[1]);
  stage.line([P(x[0], oy), P(x[1], oy)], { opacity: 0.4 });
  stage.line([P(ox, y[0]), P(ox, y[1])], { opacity: 0.4 });
  if (xl) stage.label(xl, P(x[1], oy), { cls: 'axis', dx: 22 });
  if (yl) stage.label(yl, P(ox, y[1]), { cls: 'axis', dy: -14 });
  for (const t of xt) { stage.line([[X(t), 0, Y(oy) - 0.08], [X(t), 0, Y(oy) + 0.08]], { opacity: 0.4 }); stage.label(fmt(t), P(t, oy), { cls: 'axis small', dy: 14 }); }
  for (const t of yt) { stage.line([[X(ox) - 0.08, 0, Y(t)], [X(ox) + 0.08, 0, Y(t)]], { opacity: 0.4 }); stage.label(fmt(t), P(ox, t), { cls: 'axis small', dx: -18 }); }
  return {
    X, Y, P,
    /** Courbe y = fn(x), coupée là où elle sort du cadre. */
    curve(fn, { color = 0xffffff, opacity = 0.95, n = 260, from = x[0], to = x[1] } = {}) {
      let run = [];
      const flush = () => { if (run.length > 1) stage.line(run, { color, opacity }); run = []; };
      for (let i = 0; i <= n; i++) {
        const a = from + (to - from) * i / n, b = fn(a);
        if (Number.isFinite(b) && b >= y[0] && b <= y[1]) run.push(P(a, b)); else flush();
      }
      flush();
    },
    seg(a, b, opts) { return stage.line([P(...a), P(...b)], opts); },
    poly(pts, opts) { return stage.line(pts.map((p) => P(...p)), opts); },
    dot(a, b, opts = {}) { return stage.points([P(a, b)], { size: 0.5, ...opts }); },
    text(html, a, b, opts) { return stage.label(html, P(a, b), opts); },
  };
}

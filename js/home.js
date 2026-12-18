// Accueil : un petit système de planètes à faire tourner, une planète par matière, ses chapitres en lunes.
import { Stage, THREE, rnd } from './engine.js';
import { h, hm, dayLabel, daysUntil, jLabel, paris } from './ui.js';
import { SUBJECTS } from './data/subjects.js';
import { upcoming, evTitle, evMeta } from './planning.js';
import { dsOf } from './data/ds.js';
import { todayCard, offlineCard, flashSums, mastery, subjectMastery, examChapters } from './revise.js';

// Emplacements et styles : pris dans l'ordre des matières, donc valables pour n'importe quel semestre.
const SLOTS = [[-6.4, 3.0, 1.2], [4.6, 5.0, -1.4], [-3.4, -5.4, -1.6], [6.4, -3.4, 1.6], [0, 0.6, 4.6], [0.6, -0.6, -4.8]];
const STYLES = ['ocean', 'lava', 'gas', 'forest', 'ocean', 'gas'];
const SUN = new THREE.Vector3(-0.45, -0.35, 0.82).normalize();

const NOISE = `
vec3 hash3(vec3 p){ p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(p) * 43758.5453); }
float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash3(i).x, b = hash3(i + vec3(1,0,0)).x, c = hash3(i + vec3(0,1,0)).x, d = hash3(i + vec3(1,1,0)).x;
  float e = hash3(i + vec3(0,0,1)).x, g = hash3(i + vec3(1,0,1)).x, h2 = hash3(i + vec3(0,1,1)).x, k = hash3(i + vec3(1,1,1)).x;
  return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h2, k, f.x), f.y), f.z); }
float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }`;
const VERT = `varying vec3 vP; varying vec3 vN; varying vec3 vW;
void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
// Surface : relief procédural dans la couleur de la matière, éclairé par un soleil fixe, bord lumineux.
const FRAG = `uniform vec3 uC; uniform vec3 uSun; uniform float uStyle; uniform float uT; uniform float uHot; uniform float uProg; varying vec3 vP; varying vec3 vN; varying vec3 vW;
${NOISE}
void main(){
  vec3 p = normalize(vP), col; float glow = 0.0;
  vec3 deep = uC * 0.16, mid = uC * 0.72, hi = mix(uC, vec3(1.0), 0.55);
  if (uStyle < 0.5) {            // océan et continents, nuages qui dérivent
    float n = fbm(p * 2.3 + 3.0); float land = smoothstep(0.5, 0.56, n);
    col = mix(mix(deep, mid, smoothstep(0.2, 0.52, n)), mix(mid, hi, smoothstep(0.56, 0.8, n)), land);
    float cl = smoothstep(0.56, 0.78, fbm(p * 3.4 + vec3(uT * 0.03, 0.0, 9.0))); col = mix(col, vec3(0.95), cl * 0.5);
  } else if (uStyle < 1.5) {     // roche sombre parcourue de veines brillantes
    float n = fbm(p * 2.8 + 11.0); float v = 1.0 - abs(2.0 * fbm(p * 4.2 + 2.0) - 1.0); v = smoothstep(0.86, 0.98, v);
    col = mix(deep * 0.7, mid * 0.55, n); glow = v * (0.75 + 0.25 * sin(uT * 1.3 + n * 20.0)); col += hi * glow;
  } else if (uStyle < 2.5) {     // géante gazeuse à bandes
    float w = fbm(p * vec3(1.4, 1.4, 5.0) + 5.0); float b = sin(p.z * 15.0 + w * 5.5 + uT * 0.05);
    col = mix(deep * 1.6, mid, smoothstep(-0.7, 0.3, b)); col = mix(col, hi, smoothstep(0.55, 1.0, b) * 0.75);
    float spot = smoothstep(0.22, 0.0, length(p - normalize(vec3(0.75, 0.5, -0.32)))); col = mix(col, hi, spot * 0.7);
  } else {                       // terres claires, mers sombres
    float n = fbm(p * 3.0 + 21.0); float land = smoothstep(0.46, 0.5, n);
    col = mix(deep, mix(mid * 0.8, hi * 0.85, smoothstep(0.5, 0.78, n)), land);
  }
  float d = dot(normalize(vN), uSun); float lit = smoothstep(-0.15, 0.55, d);
  vec3 V = normalize(cameraPosition - vW); float rim = pow(1.0 - max(dot(normalize(vN), V), 0.0), 3.0);
  vec3 outc = col * (0.2 + 0.95 * lit) + hi * glow * 0.5 * (1.0 - lit) + uC * rim * (0.25 + 0.75 * lit) * 0.9;
  gl_FragColor = vec4(outc * (0.72 + 0.5 * uProg + 0.25 * uHot), 1.0);
}`;
const HALO = `uniform vec3 uC; uniform vec3 uSun; uniform float uHot; uniform float uProg; varying vec3 vN; varying vec3 vW;
void main(){ vec3 V = normalize(cameraPosition - vW); float f = pow(max(dot(normalize(vN), -V), 0.0), 2.6); float lit = 0.35 + 0.65 * smoothstep(-0.4, 0.6, dot(normalize(-vN), uSun));
  gl_FragColor = vec4(uC, f * lit * (0.55 + 0.9 * uProg + 0.5 * uHot)); }`;

function planet(stage, s, c, style, idx) {
  const R = 1.55, grp = new THREE.Group(), spinG = new THREE.Group(), C = new THREE.Color(s.color);
  grp.position.set(...c); grp.rotation.set(0.35 * Math.sin(idx * 2.1), 0.3 * Math.cos(idx * 1.3), 0);
  const uni = { uC: { value: C }, uSun: { value: SUN }, uStyle: { value: ['ocean', 'lava', 'gas', 'forest'].indexOf(style) }, uT: { value: 0 }, uHot: { value: 0 }, uProg: { value: 0 } };
  const body = new THREE.Mesh(new THREE.SphereGeometry(R, 72, 48), new THREE.ShaderMaterial({ uniforms: uni, vertexShader: VERT, fragmentShader: FRAG }));
  body.rotation.x = Math.PI / 2;   // axe des pôles sur z (bandes horizontales)
  const halo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.22, 48, 32), new THREE.ShaderMaterial({ uniforms: uni, vertexShader: VERT, fragmentShader: HALO, side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  spinG.add(body); grp.add(spinG, halo); stage.root.add(grp);
  // Anneau de poussière pour les géantes gazeuses.
  if (style === 'gas') {
    const n = 2600, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const a = Math.random() * 2 * Math.PI, r = R * (1.45 + 0.75 * Math.pow(Math.random(), 0.8)) * (Math.random() < 0.12 ? 1.02 : 1); pos.set([r * Math.cos(a), r * Math.sin(a), rnd(-0.015, 0.015)], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const ring = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.045, color: new THREE.Color(s.color).lerp(new THREE.Color('#ffffff'), 0.35), transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
    ring.rotation.x = 0.42; grp.add(ring); stage.onTick((t, dt) => { ring.rotation.z += dt * 0.03; });
  }
  // Une lune par chapitre, sur deux orbites inclinées.
  const moons = s.chapters.map((ch, i) => {
    const orbit = new THREE.Group(), k = i % 2, rad = R * (1.5 + 0.3 * k + 0.07 * (i % 3)) + (style === 'gas' ? 1.3 : 0);
    orbit.rotation.set(0.5 + 0.9 * k + 0.12 * i, 0.35 * i, 0);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.05 + 0.014 * (i % 3), 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(s.color).lerp(new THREE.Color('#ffffff'), 0.45) }));
    const path = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 96 }, (_, j) => new THREE.Vector3(rad * Math.cos(j / 96 * 2 * Math.PI), rad * Math.sin(j / 96 * 2 * Math.PI), 0))), new THREE.LineBasicMaterial({ color: C, transparent: true, opacity: 0.09 }));
    orbit.add(m, path); grp.add(orbit);
    return { m, rad, ch, a: i * 2.4, w: (0.32 - 0.02 * i) * (k ? -1 : 1) };
  });
  stage.onTick((t, dt) => {
    uni.uT.value = t; spinG.rotation.z += dt * 0.09;
    for (const o of moons) { o.a += o.w * dt * P.slow; o.m.position.set(o.rad * Math.cos(o.a), o.rad * Math.sin(o.a), 0); }
  });
  const P = { s, body, uni, moons, slow: 1, c: new THREE.Vector3(...c), wide: style === 'gas', top: [c[0], c[1], c[2] - R - 1.3] };
  return P;
}

export function mountHome(root) {
  const host = h('div', {}), view = h('div', { class: 'home' }, host);
  root.append(view);
  const stage = new Stage(host, { r: 27, th: 1.15, ph: 0.4, spin: 0.03, maxFit: 2.3 });
  const now = new Date();
  if (stage.ok) {
    // Ciel : étoiles lointaines et quelques étoiles plus vives.
    const far = () => { const a = Math.random() * 2 * Math.PI, z = rnd(-1, 1), r = rnd(26, 60), q = Math.sqrt(1 - z * z); return [r * q * Math.cos(a), r * q * Math.sin(a), r * z]; };
    stage.points(Array.from({ length: 2200 }, far), { color: '#9a9ab4', size: 0.1, opacity: 0.7 });
    stage.points(Array.from({ length: 220 }, far), { color: '#ffffff', size: 0.22, opacity: 0.8 });
    stage.points(Array.from({ length: 500 }, () => [rnd(-14, 14), rnd(-14, 14), rnd(-8, 8)]), { color: '#8b8ba0', size: 0.04, opacity: 0.45 });
    const planets = SUBJECTS.map((s, i) => {
      const P = planet(stage, s, SLOTS[i % SLOTS.length], STYLES[i % STYLES.length], i);
      const d = daysUntil(new Date(s.exam), now);
      P.label = stage.label(`<b>${s.short}</b><small>${[jLabel(d), s.chapters.length + ' chapitres'].filter(Boolean).join(' · ')}</small>`, P.top, { cls: 'ulabel' });
      P.label.el.style.setProperty('--c', s.color);
      P.days = jLabel(d);
      P.label.el.addEventListener('click', () => focus(P));
      P.label.el.addEventListener('pointerenter', () => { P.uni.uHot.value = 1; });
      P.label.el.addEventListener('pointerleave', () => { P.uni.uHot.value = 0; });
      // Points d'accès autour de la planète, visibles une fois qu'on s'en est approché.
      const links = [['Cours', '#' + s.id]];
      if (s.ready) links.push(['Flashcards', `#${s.id}-flash`], ['QCM', `#${s.id}-qcm`]);
      if (dsOf(s.id).length) links.push(['Sujets (DS)', `#${s.id}-sujets`]);
      if (s.id === 'em') links.push(['Atelier', '#em-atelier']);
      P.pins = links.map(([txt, href]) => { const L = stage.label(`<i></i>${txt}`, [0, 0, 0], { cls: 'pin' }); L.el.style.setProperty('--c', s.color); L.el.addEventListener('click', () => visit(href, P)); L.show(false); return L; });
      // Une étiquette par lune : le chapitre.
      P.tags = P.moons.map((o) => { const L = stage.label(o.ch.num.replace('Chapitre', 'Chap.'), [0, 0, 0], { cls: 'mtag', dy: -16 }); L.el.title = o.ch.title; L.el.style.setProperty('--c', s.color); if (s.ready) L.el.addEventListener('click', () => visit('#' + o.ch.id, P)); L.show(false); return L; });
      return P;
    });

    // Progression : une lune s'allume quand son chapitre est maîtrisé (QCM et flashcards), la planète gagne en éclat.
    const GREY = new THREE.Color('#4a4a5c');
    const paint = (sums) => planets.forEach((P) => {
      const s = P.s, sum = sums?.[s.id], inExam = new Set(examChapters(s).map((c) => c.id));
      P.moons.forEach((o, i) => { const m = mastery(o.ch, sum); o.m.material.color.copy(GREY).lerp(new THREE.Color(s.color).lerp(new THREE.Color('#ffffff'), 0.5), Math.pow(m, 0.7)); o.m.scale.setScalar(1 + 0.7 * m);
        P.tags[i].el.classList.toggle('ok', m >= 0.8); P.tags[i].el.classList.toggle('off', !inExam.has(o.ch.id)); P.tags[i].html(o.ch.num.replace('Chapitre', 'Chap.') + (m >= 0.8 ? ' ✓' : m > 0.02 ? ` · ${Math.round(m * 100)} %` : '')); });
      const g = subjectMastery(s, sum); P.uni.uProg.value = g;
      P.label.html(`<b>${s.short}</b><small>${[P.days, Math.round(g * 100) + ' % maîtrisé'].filter(Boolean).join(' · ')}</small><i style="--p:${Math.round(g * 100)}%"></i>`);
    });
    paint(null); flashSums().then(paint, () => {});
    // Ouverture : la caméra arrive de loin et se pose sur le système.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { stage.view.r = 58; stage.view.th = 0.75; }

    // Approche d'une planète : la caméra glisse vers elle, ses points d'accès apparaissent.
    const HOME = { r: 27, t: new THREE.Vector3(0, 0, 0) };
    let cur = null, tw = null, intro = stage.view.r > 40 ? performance.now() : 0;
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const fly = (t, r, d = 1100, e = ease) => { tw = { t0: performance.now(), a: stage.view.target.clone(), b: t.clone(), r0: stage.view.r, r1: r, d, e }; };
    // Visite : la caméra plonge vers la planète, un voile de sa couleur couvre l'écran, puis la page s'ouvre.
    let leaving = false;
    const visit = (href, P) => {
      if (leaving) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { location.hash = href; return; }
      leaving = true;
      const veil = h('div', { class: 'warp', style: { '--c': P.s.color } });
      document.body.append(veil);
      [...P.pins, ...P.tags].forEach((l) => l.show(false)); back.style.display = 'none';
      fly(P.c, 2.3 / stage.fit, 800, (x) => x * x * x);
      requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.add('on')));
      let gone = false; const go = () => { if (gone) return; gone = true; location.hash = href; setTimeout(() => veil.classList.add('out'), 320); setTimeout(() => veil.remove(), 1100); };
      veil.addEventListener('transitionend', go, { once: true }); setTimeout(go, 1300);
    };
    const span = (P) => (P.wide ? 11.5 : 10.5);                       // hauteur de scène visible autour de la planète
    const back = h('button', { class: 'home-back', type: 'button', onclick: () => focus(null) }, 'Recentrer la vue');
    host.append(back);
    function focus(P) {
      intro = 0;
      if (cur) { cur.slow = 1; cur.pins.forEach((l) => l.show(false)); cur.tags.forEach((l) => l.show(false)); }
      cur = P; stage.spin = 0;
      back.textContent = P ? '← Retour au système' : 'Recentrer la vue';
      back.classList.toggle('on', !!P);
      planets.forEach((q) => q.label.show(!P));
      if (!P) return fly(HOME.t, HOME.r);
      P.slow = 0.3; P.pins.forEach((l) => l.show(true)); P.tags.forEach((l) => l.show(true));
      fly(P.c, span(P) / 0.65 / Math.min(1, stage.w / stage.h) / stage.fit);
    }
    const X = new THREE.Vector3(), Y = new THREE.Vector3(), W = new THREE.Vector3();
    stage.onTick(() => {
      if (intro) { const x = Math.min(1, (performance.now() - intro) / 2200), k = 1 - Math.pow(1 - x, 4); stage.view.r = 58 + (HOME.r - 58) * k; stage.view.th = 0.75 + (1.15 - 0.75) * k; if (x >= 1) intro = 0; }
      if (tw) { const x = Math.min(1, (performance.now() - tw.t0) / tw.d), k = tw.e(x); stage.view.target.lerpVectors(tw.a, tw.b, k); stage.view.r = tw.r0 + (tw.r1 - tw.r0) * k; if (x >= 1) tw = null; }
      if (stage.view.target.length() > 16) stage.view.target.setLength(16);
      if (!cur) return;
      // Les points restent disposés autour de la planète, face à la caméra.
      X.setFromMatrixColumn(stage.camera.matrixWorld, 0); Y.setFromMatrixColumn(stage.camera.matrixWorld, 1);
      const u = 2 * Math.tan(Math.PI / 10) * stage.view.r * stage.fit / stage.h, n = cur.pins.length;
      const rx = Math.max(1.9, Math.min(3.5, stage.w * u / 2 - 62 * u)), ry = 2.75;
      cur.pins.forEach((L, i) => { const a = Math.PI / 2 - (i + 0.5) * 2 * Math.PI / n; W.copy(cur.c).addScaledVector(X, rx * Math.cos(a)).addScaledVector(Y, ry * Math.sin(a)); L.set([W.x, W.y, W.z]); });
      cur.tags.forEach((L, i) => { cur.moons[i].m.getWorldPosition(W); L.set([W.x, W.y, W.z]); });
    });
    const onKey = (e) => { if (e.key === 'Escape' && cur) focus(null); };
    addEventListener('keydown', onKey); stage._offKey = () => removeEventListener('keydown', onKey);
    view.addEventListener('gesturestart', (e) => e.preventDefault());

    // Clic (ou appui bref) sur une planète : on s'en approche ; un second clic ouvre la matière. Survol : elle s'éclaire.
    const ray = new THREE.Raycaster(), cv = stage.canvas;
    const hit = (e) => { const q = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - q.left) / q.width * 2 - 1, -((e.clientY - q.top) / q.height) * 2 + 1), stage.camera); const x = ray.intersectObjects(planets.map((p) => p.body))[0]; return x && planets.find((p) => p.body === x.object); };
    let down = null;
    cv.addEventListener('pointerdown', (e) => { intro = 0; if (!leaving) tw = null; down = e.isPrimary ? [e.clientX, e.clientY, performance.now()] : null; });
    cv.addEventListener('pointerup', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 500) { const p = hit(e); if (p) { if (p === cur) visit('#' + p.s.id, p); else focus(p); } } down = null; });
    cv.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons) return; const p = hit(e); cv.style.cursor = p ? 'pointer' : ''; planets.forEach((q) => { q.uni.uHot.value = q === p ? 1 : 0; }); });
    cv.addEventListener('wheel', () => { if (!leaving) tw = null; }, { passive: true });
  }

  const exams = SUBJECTS.slice().sort((a, b) => a.exam.localeCompare(b.exam));
  const nextId = exams.find((s) => new Date(s.exam) > now)?.id;
  const examCard = h('div', { class: 'card rail-card' }, h('h2', {}, 'Partiels'), exams.map((s) => {
    const d = new Date(s.exam);
    return h('a', { class: 'exam' + (s.id === nextId ? ' next' : ''), href: '#' + s.id, style: { '--c': s.color } },
      h('span', { class: 'bar' }), h('span', {}, h('b', {}, s.name), h('small', {}, `${dayLabel(d)}, ${hm(d)}`)), h('span', { class: 'j' }, jLabel(daysUntil(d, now))));
  }));
  const evCard = h('div', { class: 'card rail-card' }, h('h2', {}, 'Prochains créneaux'), h('div', { class: 'none', style: { color: 'var(--dim)' } }, 'Chargement…'));
  view.append(h('div', { class: 'home-ui' },
    h('div', { class: 'home-title' }, h('h1', {}, 'Atlas ING2'), h('p', {}, 'Une planète par matière, une lune par chapitre : elles s’allument à mesure que tu maîtrises. Touche une planète pour t’en approcher.'), h('div', { class: 'home-spacer' })),
    h('div', { class: 'home-rail' }, todayCard(), nextId ? examCard : null, evCard, offlineCard())));

  upcoming(5).then((list) => {
    const today = paris(now).key;
    evCard.replaceChildren(h('h2', {}, 'Prochains créneaux'),
      ...(list.length ? list.map((e) => h('div', { class: 'ev' },
        h('time', {}, (paris(e.start).key === today ? 'auj.' : new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', timeZone: 'Europe/Paris' }).format(e.start).replace('.', '')) + ' ' + hm(e.start)),
        h('span', {}, evTitle(e), h('small', {}, evMeta(e))))) : [h('div', { style: { color: 'var(--dim)', fontSize: '13px' } }, "Plus rien dans l'emploi du temps exporté.")]),
      h('div', { style: { marginTop: '12px' } }, h('a', { class: 'btn', href: '#planning' }, 'Ouvrir le planning')));
  }).catch(() => { evCard.replaceChildren(h('h2', {}, 'Prochains créneaux'), h('div', { style: { color: 'var(--dim)' } }, "L'emploi du temps n'a pas pu être chargé.")); });

  return () => { stage._offKey?.(); stage.dispose(); };
}

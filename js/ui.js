// Petits outils d'interface : création d'éléments, maths, dates en heure de Paris.
export const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') { for (const [p, x] of Object.entries(v)) (p.startsWith('--') ? e.style.setProperty(p, x) : (e.style[p] = x)); }
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function tex(src, display = false) {
  try { return window.katex.renderToString(src, { displayMode: display, throwOnError: false, strict: false }); }
  catch { return `<code>${esc(src)}</code>`; }
}

/** Texte avec maths en ligne entre $…$ → HTML sûr. */
export function rich(s) {
  return String(s).split(/(\$[^$]+\$)/g).map((part) =>
    part.length > 2 && part[0] === '$' && part.at(-1) === '$' ? tex(part.slice(1, -1)) : esc(part)).join('');
}

// ---- Dates (tout est affiché en heure de Paris) ----------------------------
const fmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' });
export function paris(d) {
  const o = {};
  for (const p of fmt.formatToParts(d)) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, hh: +o.hour, mm: +o.minute, key: `${o.year}-${o.month}-${o.day}`, wd: o.weekday };
}
export const hm = (d) => { const p = paris(d); return `${p.hh}h${String(p.mm).padStart(2, '0')}`; };
const dayFmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'long', day: 'numeric', month: 'long' });
export const dayLabel = (d) => dayFmt.format(d);
/** Nombre de jours calendaires (Paris) entre maintenant et d. */
export function daysUntil(d, now = new Date()) {
  const a = paris(now), b = paris(d);
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 864e5);
}
export const jLabel = (n) => (n > 1 ? `J-${n}` : n === 1 ? 'Demain' : n === 0 ? "Aujourd'hui" : '')   // partiel passé : aucune étiquette;

// ---- Mémoire locale (confort uniquement) -----------------------------------
export const store = {
  get(k, def) { try { const v = localStorage.getItem('atlas:' + k); return v ? JSON.parse(v) : def; } catch { return def; } },
  set(k, v) { try { localStorage.setItem('atlas:' + k, JSON.stringify(v)); } catch { /* indisponible : tant pis */ } },
};

// ---- Zoom à deux doigts dans une zone de lecture ---------------------------
/** Pincement (ou Ctrl + molette, ou double tape) pour agrandir le contenu d'une zone défilante. */
export function pinchZoom(sc) {
  const el = sc.firstElementChild;
  if (!el || sc.dataset.zoom) return;
  sc.dataset.zoom = '1';
  let z = 1, g = null, lastTap = 0;
  const chip = h('button', { type: 'button', class: 'zoom-chip', hidden: true, title: 'Revenir à la taille normale', onclick: () => apply(1) });
  sc.after(chip);
  const apply = (nz, cx, cy, fx, fy) => {
    z = Math.min(4, Math.max(1, nz));
    if (z < 1.04) z = 1;
    el.style.zoom = z === 1 ? '' : z;
    el.style.width = z === 1 ? '' : sc.clientWidth + 'px';
    sc.classList.toggle('zoomed', z > 1);
    chip.hidden = z === 1;
    chip.textContent = `× ${z.toFixed(1).replace('.', ',')} · taille normale`;
    if (cx == null) return;
    const r = sc.getBoundingClientRect();
    sc.scrollLeft = fx * z - (cx - r.left);
    sc.scrollTop = fy * z - (cy - r.top);
  };
  const focus = (cx, cy) => { const r = sc.getBoundingClientRect(); return [(sc.scrollLeft + cx - r.left) / z, (sc.scrollTop + cy - r.top) / z]; };
  const mid = (t) => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2, Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)];
  sc.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 2 || e.composedPath().some((n) => n.tagName === 'CANVAS')) { g = null; return; }
    const [cx, cy, d] = mid(e.touches), [fx, fy] = focus(cx, cy);
    g = { d, z, fx, fy };
  }, { passive: true });
  sc.addEventListener('touchmove', (e) => {
    if (!g || e.touches.length !== 2) return;
    e.preventDefault();
    const [cx, cy, d] = mid(e.touches);
    apply(g.z * d / g.d, cx, cy, g.fx, g.fy);
  }, { passive: false });
  sc.addEventListener('touchend', (e) => {
    if (g) { g = null; return; }
    if (e.changedTouches.length !== 1 || e.touches.length || e.target.closest('button, a, input, label, select, canvas, .seg, .atelier-host')) return;
    const now = e.timeStamp, t = e.changedTouches[0];
    if (now - lastTap < 300) { e.preventDefault(); const [fx, fy] = focus(t.clientX, t.clientY); apply(z > 1 ? 1 : 2, t.clientX, t.clientY, fx, fy); lastTap = 0; } else lastTap = now;
  });
  for (const ev of ['gesturestart', 'gesturechange']) sc.addEventListener(ev, (e) => e.preventDefault());
  sc.addEventListener('wheel', (e) => {
    if (!e.ctrlKey || e.composedPath().some((n) => n.tagName === 'CANVAS')) return;
    e.preventDefault();
    const [fx, fy] = focus(e.clientX, e.clientY);
    apply(z * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY, fx, fy);
  }, { passive: false });
}

// ---- Mouvement : entrées en cascade, apparition au défilement, schémas qui se dessinent ----
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT = 'cubic-bezier(.22, 1, .36, 1)';

/** Dessine un schéma SVG trait par trait, dans l'ordre du document ; les textes et les aplats arrivent en fondu. */
export function drawFigure(svg) {
  if (calm() || !svg.animate) return;
  const els = [...svg.querySelectorAll('path, line, polyline, polygon, circle, rect, ellipse, text')].filter((e) => !e.closest('defs, marker, clipPath, pattern'));
  const n = els.length;
  if (!n) return;
  if (n > 320) { svg.animate([{ opacity: 0 }, {}], { duration: 700, easing: OUT }); return; }   // schéma très chargé : simple fondu
  const span = Math.min(1500, 450 + n * 13);
  els.forEach((e, i) => {
    const delay = (i / n) * span;
    if (e.tagName !== 'text' && e.getTotalLength) {
      const cs = getComputedStyle(e);
      if (cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0 && cs.strokeDasharray === 'none') {
        let len = 0;
        try { len = e.getTotalLength(); } catch { /* forme sans longueur */ }
        if (len > 0 && Number.isFinite(len)) {
          const dash = `${len} ${len}`;
          e.animate([{ strokeDasharray: dash, strokeDashoffset: len, opacity: 0 }, { strokeDasharray: dash, strokeDashoffset: len * 0.85, offset: 0.12 }, { strokeDasharray: dash, strokeDashoffset: 0 }], { duration: 800, delay, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'backwards' });
          return;
        }
      }
    }
    e.animate([{ opacity: 0 }, {}], { duration: 450, delay: delay + (e.tagName === 'text' ? 160 : 0), easing: 'ease-out', fill: 'backwards' });
  });
}

/** Anime l'arrivée d'une page : premiers blocs en cascade, puis figures et formules révélées au défilement. */
export function motion(root) {
  if (calm() || !root.animate) return;
  const vh = innerHeight;
  const first = [...root.querySelectorAll('.sub-head, .sub-actions, .rows > .row, .col > .card, .col > .sec-h, .ds > .card, .err-list > *, .fl-tools, .rd-picks, .quiz, .cahier-meta, .home-rail > .card, .home-title > *, .search-in, .fiche-t, .sheet > h2, .cahier > h2')]
    .filter((el) => { const r = el.getBoundingClientRect(); return r.height > 0 && r.top < vh && r.bottom > 0; }).slice(0, 18);
  first.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 40 + i * 45, easing: OUT, fill: 'backwards' }));
  if (!('IntersectionObserver' in window)) return;
  for (const sc of root.querySelectorAll('.scroll')) {
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        const el = e.target; io.unobserve(el); el.classList.remove('rv');
        el.animate([{ opacity: 0, transform: 'translateY(22px) scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 750, easing: OUT });
        const svg = el.matches('figure') && el.querySelector('svg');
        if (svg) drawFigure(svg);
      }
    }, { root: sc, rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (const el of sc.querySelectorAll('.cahier figure.fig, .cahier table, .cahier .tex, .sheet .fbox, .sheet .method, .sheet .warn, .sheet .defn, .ds-fig')) {
      if (el.closest('.rv')) continue;
      el.classList.add('rv'); io.observe(el);
      // Un bouton discret pour rejouer le tracé d'un schéma.
      const svg = el.matches('figure.fig') && el.querySelector('svg');
      if (svg && !el.querySelector('.fig-replay')) el.append(h('button', { type: 'button', class: 'fig-replay', title: 'Rejouer le tracé', 'aria-label': 'Rejouer le tracé du schéma', onclick: () => drawFigure(svg) }, '↻'));
    }
  }
}

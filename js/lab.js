// Onglet « Schémas » : une scène 3D, ses réglages, ses formules.
import { Stage } from './engine.js';
import { h, rich, store } from './ui.js';

const memo = {}; // réglages gardés tant que la page reste ouverte

function plotSVG({ title, f, x0, x1, mark, xl, breaks = [] }) {
  const W = 300, H = 104, L = 8, B = 16, n = 200, xs = [], ys = [];
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; xs.push(x); ys.push(f(x)); }
  const sorted = ys.filter(Number.isFinite).slice().sort((a, b) => a - b);
  const ymax = Math.max(1e-9, sorted[Math.floor(sorted.length * 0.9)] * 1.25, mark != null ? f(mark) * 1.15 : 0);
  const X = (x) => L + (W - L - 4) * (x - x0) / (x1 - x0), Y = (y) => 6 + (H - B - 6) * (1 - Math.min(1.02, y / ymax));
  let d = '';
  ys.forEach((y, i) => { d += `${i ? 'L' : 'M'}${X(xs[i]).toFixed(1)} ${Y(y).toFixed(1)}`; });
  const area = `${d}L${X(x1)} ${H - B}L${X(x0)} ${H - B}Z`;
  const br = breaks.map((b) => `<line x1="${X(b.x)}" x2="${X(b.x)}" y1="6" y2="${H - B}" stroke="rgba(255,255,255,.25)" stroke-dasharray="3 3"/><text x="${X(b.x)}" y="${H - 3}" text-anchor="middle">${b.label}</text>`).join('');
  const mk = mark != null ? `<line x1="${X(mark)}" x2="${X(mark)}" y1="6" y2="${H - B}" stroke="#ffd84a" stroke-opacity=".5"/><circle cx="${X(mark)}" cy="${Y(f(mark))}" r="4" fill="#ffd84a"/>` : '';
  return h('div', { class: 'card plot' }, h('h3', {}, title), h('div', { html:
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"><defs><clipPath id="cp"><rect x="${L}" y="4" width="${W - L - 4}" height="${H - B - 4}"/></clipPath></defs>
      <line x1="${L}" x2="${W - 4}" y1="${H - B}" y2="${H - B}" stroke="rgba(255,255,255,.18)"/>
      <g clip-path="url(#cp)"><path d="${area}" fill="var(--acc)" fill-opacity=".1"/><path d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.6"/></g>
      ${br}${mk}<text x="${W - 4}" y="${H - 3}" text-anchor="end">${xl}</text></svg>` }));
}

export function mountLab(root, scenes) {
  const host = h('div', {}), picks = h('div', { class: 'lab-picks' }), ctrl = h('div', { class: 'card lab-ctrl' }), info = h('div', { class: 'lab-info' });
  const hint = h('div', { class: 'hint' });
  const wrap = h('div', { class: 'lab' }, host, picks, ctrl, info, hint);
  root.append(wrap);
  const stage = new Stage(host);
  if (stage.ok) { stage.shift = () => (innerWidth <= 860 || (wrap.closest('.pane')?.clientWidth ?? 9999) <= 860 ? 0 : 150); stage.resize(); }
  let scene, P, raf = 0;

  const visible = () => scene.controls.filter((c) => !c.when || c.when(P));
  const rebuild = () => {
    raf = 0;
    if (!stage.ok) return;
    stage.clear();
    let out = {};
    try { out = scene.build(stage, P) || {}; } catch (e) { console.error(e); out = { info: [{ k: 'Erreur', v: 'Cette scène a rencontré un problème avec ces réglages.' }] }; }
    stage.frameFlat(!!scene.flat);
    info.replaceChildren(
      h('div', { class: 'card info-card' }, h('h2', {}, scene.title), h('p', {}, scene.intro)),
      out.info?.length ? h('div', { class: 'card info-card' }, h('dl', {}, out.info.map((r) => h('div', { class: 'kv' }, h('dt', {}, r.k), h('dd', { html: r.html ?? rich(r.v) }))))) : null,
      ...(out.plots || []).map(plotSVG));
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(rebuild); };

  const renderCtrl = () => {
    ctrl.replaceChildren(...visible().map((c) => {
      const label = typeof c.label === 'function' ? c.label(P) : c.label, id = `c-${scene.id}-${c.id}`;
      if (c.type === 'select') {
        const sel = h('select', { id, onchange: (e) => { P[c.id] = e.target.value; renderCtrl(); schedule(); } }, c.options.map(([v, t]) => h('option', { value: v, selected: String(P[c.id]) === v }, t)));
        return h('div', { class: 'ctl' }, h('label', { for: id }, label), sel);
      }
      if (c.type === 'toggle') {
        return h('div', { class: 'ctl' }, h('label', { class: 'tog', for: id }, h('input', { type: 'checkbox', id, checked: P[c.id], onchange: (e) => { P[c.id] = e.target.checked; schedule(); } }), label));
      }
      const lim = (v) => (typeof v === 'function' ? v(P) : v), mn = lim(c.min), mx = lim(c.max);
      P[c.id] = Math.min(mx, Math.max(mn, P[c.id]));
      const show = (v) => String(v).replace('.', ',') + (c.unit || '');
      const out = h('output', { for: id }, show(P[c.id]));
      return h('div', { class: 'ctl' }, h('label', { for: id }, h('span', {}, label), out),
        h('input', { type: 'range', id, min: mn, max: mx, step: c.step, value: P[c.id], oninput: (e) => { P[c.id] = +e.target.value; out.textContent = show(P[c.id]); schedule(); } }));
    }));
  };

  const pick = (s) => {
    scene = s;
    P = memo[s.id] ??= Object.fromEntries(s.controls.map((c) => [c.id, c.value]));
    store.set('scene:' + root.dataset.chapter, s.id);
    picks.replaceChildren(...(scenes.length > 1 ? scenes.map((x) => h('button', { class: 'pick' + (x === s ? ' on' : ''), type: 'button', onclick: () => pick(x) }, x.title)) : []));
    if (stage.ok) { stage.frameFlat(false); stage.lock = !!s.flat; stage.setView(s.view || (s.flat ? { r: 15, th: Math.PI / 2, ph: -Math.PI / 2 } : { r: 15, th: 1.1, ph: -0.8 })); }
    wrap.classList.toggle('flat', !!s.flat);
    hint.textContent = `Glisse pour ${s.flat ? 'déplacer' : 'tourner'}, molette ou pincement pour zoomer`;
    renderCtrl();
    rebuild();
  };
  const last = store.get('scene:' + root.dataset.chapter);
  pick(scenes.find((s) => s.id === last) || scenes[0]);
  return () => { cancelAnimationFrame(raf); stage.dispose(); };
}

// Onglet « Cahier » : le cahier de cours affiché dans le site (texte, tableaux, formules, figures).
import { h, tex, store } from './ui.js';
import { CAHIERS } from './data/cahiers.js';
import { mountExosInline } from './exos-inline.js';

const cache = {};
let pending = null;   // section à atteindre à l'ouverture du cahier (posée par le volet)

async function load(key) {
  if (!(key in cache)) { const r = await fetch(`cahiers/${key}.html`); if (!r.ok) throw new Error(r.status); cache[key] = await r.text(); }
  return cache[key];
}
// Notations écrites « i_C », « V_CE,sat » dans le texte : mises en forme avec un vrai indice.
const SUBS = /(?<![A-Za-z])(\p{L}'?)_([\p{L}0-9]+(?:,(?:sat|off|eff|max|min|on|L))?)/gu;
function indices(art) {
  const w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, { acceptNode: (n) => !n.data.includes('_') || n.parentElement.closest('svg, .tex, .katex, code, pre, sub') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const todo = []; while (w.nextNode()) todo.push(w.currentNode);
  for (const n of todo) {
    const frag = document.createDocumentFragment(); let last = 0;
    for (const m of n.data.matchAll(SUBS)) {
      frag.append(n.data.slice(last, m.index), h('i', { class: 'vn' }, m[1]), h('sub', {}, m[2].replace(',', ', ')));
      last = m.index + m[0].length;
    }
    if (last) { frag.append(n.data.slice(last)); n.replaceWith(frag); }
  }
}
const build = (html) => {
  const art = h('article', { class: 'cahier sheet', html });
  for (const el of art.querySelectorAll('.tex')) el.innerHTML = tex(el.dataset.tex, true);
  return art;
};

/** Prépare l'ouverture du cahier complet à une section donnée. */
export const aimSection = (key, idx) => { pending = { key, idx }; };

/** Volet latéral : une seule section d'un cahier, lue sans quitter l'exercice. */
let drawer = null;
// La page se resserre à gauche du volet : l'exercice reste visible à côté du cours.
function push(w) {
  document.body.classList.toggle('cours-open', w > 0);
  document.body.style.setProperty('--cours-w', w + 'px');
  requestAnimationFrame(() => dispatchEvent(new Event('resize')));
}
function closeSection() {
  if (!drawer) return;
  drawer.el.remove(); push(0); removeEventListener('keydown', drawer.key); removeEventListener('hashchange', closeSection);
  drawer.from?.focus?.(); drawer = null;
}
/** Volet latéral générique : titre, contenu, pied facultatif. Rend la zone de contenu. */
export function openDrawer(small, title, footer, label = 'Partie du cours') {
  closeSection();
  const body = h('div', { class: 'cs-body' }, h('p', { class: 'note' }, 'Chargement…'));
  const x = h('button', { type: 'button', class: 'btn', onclick: closeSection }, 'Fermer');
  // Poignée sur le bord gauche : on tire pour régler la largeur (retenue pour la suite) ; flèches au clavier.
  const setW = (w) => { const v = Math.round(Math.max(280, Math.min(innerWidth - 40, w))); el.style.width = v + 'px'; store.set('cours:w', v); push(v); };
  const grip = h('div', { class: 'cs-grip', role: 'separator', tabindex: '0', 'aria-orientation': 'vertical', 'aria-label': 'Largeur du volet', title: 'Tire pour régler la largeur',
    onpointerdown: (e) => { e.preventDefault(); grip.setPointerCapture(e.pointerId); grip.classList.add('on'); },
    onpointermove: (e) => { if (grip.hasPointerCapture(e.pointerId)) setW(innerWidth - e.clientX); },
    onpointerup: (e) => { grip.releasePointerCapture(e.pointerId); grip.classList.remove('on'); },
    onpointercancel: () => grip.classList.remove('on'),
    onkeydown: (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); setW(el.getBoundingClientRect().width + (e.key === 'ArrowLeft' ? 40 : -40)); } } });
  const el = h('aside', { class: 'cours-side', role: 'dialog', 'aria-label': label }, grip,
    h('header', {}, h('div', {}, h('small', {}, small), h('b', {}, title)), x),
    body,
    footer ? h('footer', {}, footer) : null);
  drawer = { el, from: document.activeElement, key: (e) => { if (e.key === 'Escape') closeSection(); } };
  const w0 = store.get('cours:w'); if (w0) el.style.width = Math.max(280, Math.min(innerWidth - 40, w0)) + 'px';
  document.body.append(el); addEventListener('keydown', drawer.key); addEventListener('hashchange', closeSection);
  push(Math.round(el.getBoundingClientRect().width));
  x.focus({ preventScroll: true });
  return body;
}
export async function openSection(key, idx) {
  const meta = CAHIERS[key];
  const body = openDrawer(meta.title, meta.toc[idx], h('a', { class: 'btn', href: `#${key}-cahier`, onclick: () => { pending = { key, idx }; } }, 'Ouvrir le cahier complet à cet endroit'));
  try {
    const art = build(await load(key)), heads = [...art.querySelectorAll('h2[id]')], keep = [];
    for (let n = heads[idx]?.nextElementSibling; n && !(n.tagName === 'H2' && n.id); n = n.nextElementSibling) keep.push(n);
    art.replaceChildren(...keep);
    if (key.startsWith('elec-')) indices(art);
    body.replaceChildren(art);
  } catch (e) {
    console.error(e);
    body.replaceChildren(h('p', { class: 'note' }, "Cette partie du cours n'a pas pu être chargée. Recharge la page."));
  }
}

export async function mountCahier(root, key) {
  const meta = CAHIERS[key];
  let html;
  try {
    html = await load(key);
  } catch (e) {
    console.error(e);
    root.append(h('p', { class: 'note' }, "Ce cahier n'a pas pu être chargé. Recharge la page", meta.url ? [", ou ouvre l'original : ", h('a', { href: meta.url, target: '_blank', rel: 'noopener' }, 'cahier ↗')] : '.'));
    return null;
  }
  const art = build(html);
  if (/^elec-[4-7]$/.test(key)) mountExosInline(art, key, openDrawer);   // énoncés et réponses dépliables dans les blocs « Exos »
  if (key.startsWith('elec-')) indices(art);
  const heads = [...art.querySelectorAll('h2[id]')];
  const links = meta.toc.map((t, i) => h('button', { type: 'button', onclick: () => heads[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, t));
  root.append(h('div', { class: 'cahier-wrap' },
    h('div', { class: 'cahier-main' },
      h('div', { class: 'cahier-meta' }, h('span', {}, meta.gen ? (key.endsWith('-plan') ? 'Rédigé à partir de tes 14 annales et de leurs corrigés' : 'Cahier rédigé à partir de ton poly et de tes TD') : meta.date ? `Ton cahier · ${meta.date}` : 'Ton cahier'), meta.url ? h('a', { class: 'btn', href: meta.url, target: '_blank', rel: 'noopener' }, 'Original ↗') : null),
      art),
    links.length > 1 ? h('nav', { class: 'toc', 'aria-label': 'Sommaire du cahier' }, h('b', {}, 'Sommaire'), links) : null));
  if (pending?.key === key) { const t = heads[pending.idx]; requestAnimationFrame(() => t?.scrollIntoView({ block: 'start' })); }
  pending = null;
  if (!('IntersectionObserver' in window) || links.length < 2) return null;
  const seen = new Set();
  const io = new IntersectionObserver((es) => {
    for (const e of es) (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    const cur = heads.findIndex((x) => seen.has(x));
    if (cur >= 0) links.forEach((l, i) => l.classList.toggle('on', i === cur));
  }, { root: root.closest('.scroll'), rootMargin: '0px 0px -60% 0px' });
  heads.forEach((x) => io.observe(x));
  return () => io.disconnect();
}

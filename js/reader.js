// Onglet « Exos » et page d'annales : les pages des PDF du cours, à lire dans le site.
import { h, tex, rich, store } from './ui.js';
import { DOCS } from './data/exos.js';
import { CLES_POS } from './data/cles-pos.js';
import { AIDES } from './data/aides.js';
import { AIDES_COURS, AIDES_METH } from './data/aides-cours.js';
import { CAHIERS } from './data/cahiers.js';
import { openSection, openDrawer } from './cahier.js';

const LVL = { 1: 'Base', 2: 'Niveau partiel', 3: 'Pour viser haut' };
const AID = [['indice', 'Indice'], ['etape', 'Étape clé'], ['rep', 'Réponse']];

/** Coups de pouce d'une page : pour chaque question, indice, étape clé et réponse, cachés tant qu'on ne les demande pas. */
// Sous le nom de l'exo : la ou les parties du cours qu'il fait travailler. Un clic ouvre cette partie dans un volet.
function coursLinks(doc, ex) {
  const refs = AIDES_COURS[`${doc}|${ex.page}|${ex.ref}`];
  if (!refs?.length) return null;
  return h('div', { class: 'aid-cours' }, h('span', {}, 'Cours'), refs.map(([key, i]) => {
    const ch = CAHIERS[key].title.match(/(Cours|Chapitre) \d+/)?.[0];
    return h('button', { type: 'button', class: 'aid-sec', title: 'Lire cette partie du cours', onclick: () => openSection(key, i) }, ch ? h('small', {}, ch) : null, h('span', {}, CAHIERS[key].toc[i]));
  }));
}

/** Méthode d'un exercice, aérée : une carte par étape, l'amorce en gras, les longues formules sur leur propre ligne. */
function methBody(steps) {
  const step = (s, i) => {
    const parts = s.split('$'), body = h('div', { class: 'ms-body' });
    let line = null; const text = (t) => { if (!t) return; (line ||= body.appendChild(h('p', {}))).append(t); };
    const cut = parts[0].indexOf(' : ');
    if (cut > 0 && cut < 64) { text(h('b', {}, parts[0].slice(0, cut))); parts[0] = parts[0].slice(cut); }
    parts.forEach((x, j) => {
      if (j % 2 === 0) return x.split(' ; ').forEach((t, k) => { if (k) line = null; text(t); });
      if (x.length > 42) { body.append(h('div', { class: 'ms-eq', html: tex(x, true) })); line = null; const nx = parts[j + 1]; if (nx) parts[j + 1] = nx.replace(/^\s*[.,;:]\s*/, ''); }
      else text(h('span', { html: tex(x) }));
    });
    body.querySelectorAll('p').forEach((p) => { if (!p.textContent.trim()) p.remove(); });
    return h('li', { class: 'ms' }, h('span', { class: 'ms-n' }, String(i + 1)), body);
  };
  return h('div', { class: 'meth' }, h('p', { class: 'meth-note' }, "Le plan d'attaque, dans l'ordre. Il ne donne pas la réponse : elle reste dans « Indices et réponses »."), h('ol', {}, steps.map(step)));
}

function aidPanel(list, doc) {
  return h('aside', { class: 'aid', 'aria-label': 'Coups de pouce' },
    h('div', { class: 'aid-head' }, h('b', {}, 'Coups de pouce'), h('span', {}, 'Cherche d\'abord. Si tu bloques : relis la partie du cours, puis déplie les indices.')),
    list.map((ex) => h('section', { class: 'aid-ex' },
      h('h3', {}, h('span', { html: rich(ex.ref) }), ex.t ? h('small', { html: rich(ex.t) }) : null),
      coursLinks(doc, ex),
      AIDES_METH[`${doc}|${ex.page}|${ex.ref}`] ? h('button', { type: 'button', class: 'aid-meth', onclick: () => openDrawer(ex.ref.replace(/\$/g, '') + (ex.t ? ' · ' + ex.t.replace(/\$/g, '') : ''), 'Méthode', null, 'Méthode').replaceChildren(methBody(AIDES_METH[`${doc}|${ex.page}|${ex.ref}`])) }, h('span', {}, 'Méthode'), h('small', {}, "le plan d'attaque, à côté")) : null,
      h('details', { class: 'aid-more' }, h('summary', {}, h('span', {}, 'Indices et réponses'), h('small', {}, `${ex.q.length} question${ex.q.length > 1 ? 's' : ''}`)), ex.q.map((qq) => {
        const out = h('div', { class: 'aid-out' });
        const btns = AID.filter(([k]) => qq[k]).map(([k, label]) => {
          const box = h('div', { class: 'aid-txt ' + k, hidden: true }, h('b', {}, label), h('span', { html: rich(qq[k]) }));
          out.append(box);
          const b = h('button', { type: 'button', class: 'aid-btn', 'aria-expanded': 'false', onclick: () => { box.hidden = !box.hidden; b.classList.toggle('on', !box.hidden); b.setAttribute('aria-expanded', String(!box.hidden)); } }, label);
          return b;
        });
        return h('div', { class: 'aid-q' }, h('div', { class: 'aid-row' }, qq.n ? h('span', { class: 'aid-n', html: rich(qq.n) }) : null, h('span', { class: 'aid-btns' }, btns)), out);
      })))));
}

export function mountReader(root, items, { key, cles = [] }) {
  let idx = Math.min(items.length - 1, Math.max(0, store.get('exo:' + key) ?? 0)), cor = false, dark = store.get('exo:dark') ?? true;
  const bar = h('div', { class: 'rd-bar' }), keys = h('div', {}), pages = h('div', { class: 'rd-pages' });
  root.append(h('div', { class: 'reader' }, bar, keys, pages));
  const seg = (opts, cur, set, label) => h('div', { class: 'seg', role: 'group', 'aria-label': label }, opts.map(([v, t]) => h('button', { type: 'button', class: v === cur ? 'on' : '', 'aria-pressed': String(v === cur), onclick: () => set(v) }, t)));
  const draw = (top) => {
    const it = items[idx], [doc, a, b] = cor && it.cor ? it.cor : it.src, d = DOCS[doc];
    bar.replaceChildren(
      items.length > 1 ? h('div', { class: 'rd-picks' }, items.map((x, i) => h('button', { type: 'button', class: 'pick' + (i === idx ? ' on' : ''), onclick: () => { idx = i; cor = false; store.set('exo:' + key, i); draw(true); } }, x.t))) : h('div', { class: 'rd-title' }, it.t),
      h('div', { class: 'rd-tools' },
        it.cor ? seg([[false, 'Sujet'], [true, 'Corrigé']], cor, (v) => { cor = v; draw(false); }, 'Version') : null,
        seg([[true, 'Sombre'], [false, 'Clair']], dark, (v) => { dark = v; store.set('exo:dark', v); draw(false); }, 'Affichage des pages'),
        h('span', { class: 'rd-count num' }, `${b - a + 1} page${b > a ? 's' : ''}`)));
    pages.classList.toggle('dark', dark);
    // Exos clés du TD affiché : liste à cocher, et surlignage sur la page.
    const mine = cor && it.cor ? [] : cles.filter((c) => c.doc === doc && c.page >= a && c.page <= b).sort((x, y) => x.page - y.page);
    const aides = cor && it.cor ? [] : (AIDES[doc] || []).filter((x) => x.page >= a && x.page <= b);
    root.querySelector('.reader').classList.toggle('has-aid', aides.length > 0);
    const marks = new Map(), figs = [];
    for (let n = a; n <= b; n++) {
      // Document en bandes (d.s pages par image) : on montre la tranche de la bande qui correspond à la page.
      const k = d.s ? (n - 1) % d.s : 0, m = d.s ? Math.min(d.s, d.n - (n - 1 - k)) : 1;
      const img = h('img', { src: d.s ? `exos/${doc}/s${(n - 1 - k) / d.s + 1}.webp` : `exos/${doc}/${n}.webp`, loading: n < a + 2 ? 'eager' : 'lazy', decoding: 'async', width: 1240, height: Math.round(1240 * d.r) * m, alt: `${d.t}, page ${n}` });
      if (d.s) Object.assign(img.style, { height: `${m * 100}%`, top: `${-k * 100}%` });
      const inner = h('div', { class: 'pg-in' + (d.s ? ' strip' : ''), style: d.s ? { aspectRatio: `1 / ${d.r}` } : {} }, img);
      for (const c of mine.filter((x) => x.page === n)) {
        const pos = CLES_POS[`${doc}:${n}:${c.find}`];
        if (!pos) continue;
        const [y0, y1, y2] = pos, band = h('div', { class: 'hl', style: { top: `${y0 * 100}%`, height: `${(y1 - y0) * 100}%` } }, h('span', {}, 'À savoir faire'));
        inner.append(h('div', { class: 'hl-bar', style: { top: `${y0 * 100}%`, height: `${(y2 - y0) * 100}%` } }), band);
        marks.set(c, band);
      }
      const fig = h('figure', { class: 'pg' }, inner, h('figcaption', {}, `${d.t} · page ${n} sur ${d.n}`));
      for (const c of mine.filter((x) => x.page === n)) if (!marks.has(c)) marks.set(c, fig);
      const mineAid = aides.filter((x) => x.page === n);
      figs.push(mineAid.length ? h('div', { class: 'pg-row' }, fig, aidPanel(mineAid, doc)) : fig);
    }
    if (mine.length) {
      const ck = (c) => `cle:${doc}:${c.page}:${c.find}`, count = h('span', { class: 'chip num' });
      const upd = () => {
        const ok = mine.filter((c) => store.get(ck(c))).length, core = mine.filter((c) => c.lvl < 3);
        const done = core.length && core.every((c) => store.get(ck(c)));
        count.textContent = done ? 'TD maîtrisé' : `${ok} sur ${mine.length} réussis seul`;
        count.classList.toggle('sun', !!done);
      };
      keys.replaceChildren(h('section', { class: 'card cles' },
        h('header', {}, h('div', {}, h('h2', {}, 'Les exos à savoir faire'), h('p', {}, "Si tu réussis ceux-là seul, sans regarder la correction, tu maîtrises ce TD. Coche-les au fur et à mesure. Ils sont surlignés en jaune sur les pages.")), count),
        h('ul', {}, mine.map((c) => {
          const id = 'k' + Math.random().toString(36).slice(2), box = h('input', { type: 'checkbox', id, onchange: (e) => { store.set(ck(c), e.target.checked); upd(); } });
          box.checked = !!store.get(ck(c));
          return h('li', {}, box,
            h('label', { for: id }, h('b', { html: rich(c.ref) }), h('span', { class: 'chip' + (c.lvl === 1 ? ' acc' : '') }, LVL[c.lvl]), h('span', { class: 'cle-why', html: rich(c.why) })),
            h('button', { type: 'button', class: 'btn', onclick: () => marks.get(c)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, `Voir · p. ${c.page - a + 1}`));
        }))));
      upd();
    } else keys.replaceChildren();
    pages.replaceChildren(...figs);
    if (top) root.closest('.scroll')?.scrollTo({ top: 0 });
  };
  draw(false);
}

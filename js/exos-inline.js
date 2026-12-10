// Blocs « Exos » des cahiers : l'énoncé de chaque exercice cité s'ouvre sur place, la réponse se révèle à la demande.
import { h, rich } from './ui.js';
import { DOCS } from './data/exos.js';
import { AIDES } from './data/aides.js';
import { POLY, MASQUES, PARTIELS, CONTEXTE } from './data/exos-inline.js';

const AID = [['indice', 'Indice'], ['etape', 'Étape clé'], ['rep', 'Réponse']];
const toggleBtn = (label, box, cls = 'aid-btn') => {
  const b = h('button', { type: 'button', class: cls, 'aria-expanded': 'false', onclick: () => { box.hidden = !box.hidden; b.classList.toggle('on', !box.hidden); b.setAttribute('aria-expanded', String(!box.hidden)); } }, label);
  return b;
};

/** Une tranche de page du poly, avec les zones de correction recouvertes (un appui découvre la zone). */
function slice(doc, [page, y0, y1], covers) {
  const d = DOCS[doc], span = y1 - y0;
  const img = h('img', { src: `exos/${doc}/${page}.webp`, loading: 'lazy', decoding: 'async', alt: `${d.t}, page ${page}` });
  Object.assign(img.style, { height: `${100 / span}%`, top: `${-y0 / span * 100}%` });
  const box = h('div', { class: 'exi-pg', style: { aspectRatio: `1 / ${d.r * span}` } }, img);
  for (const [a, b] of MASQUES[page] || []) {
    const m0 = Math.max(a, y0), m1 = Math.min(b, y1);
    if (m1 - m0 < 0.004) continue;
    const c = h('button', { type: 'button', class: 'exi-cover', title: 'Afficher cette partie de la correction', style: { top: `${(m0 - y0) / span * 100}%`, height: `${(m1 - m0) / span * 100}%` }, onclick: () => c.classList.add('off') },
      (m1 - m0) > 0.022 ? h('span', {}, 'Correction masquée · touche pour voir') : null);
    covers.push(c); box.append(c);
  }
  return box;
}

function polyPanel(num) {
  const segs = POLY[num], covers = [];
  const pages = segs.map((s) => slice('elec-poly', s, covers));
  const aide = (AIDES['elec-poly'] || []).find((x) => x.ref === `Exercice ${num}`);
  let shown = false;
  const all = covers.length ? h('button', { type: 'button', class: 'btn exi-all', onclick: () => { shown = !shown; covers.forEach((c) => c.classList.toggle('off', shown)); all.textContent = shown ? 'Remasquer la correction' : 'Afficher toute la correction'; } }, 'Afficher toute la correction') : null;
  return [
    h('p', { class: 'exi-note' }, covers.length ? 'Voici l\'énoncé du poly. La correction écrite dessous est masquée : fais l\'exercice, puis touche une zone pour la découvrir.' : 'Voici l\'énoncé du poly.'),
    h('div', { class: 'exi-pages' }, pages),
    all,
    aide ? h('div', { class: 'exi-aid' }, h('b', {}, 'Si tu bloques'), aide.q.map((qq) => {
      const out = h('div', { class: 'aid-out' });
      const btns = AID.filter(([k]) => qq[k]).map(([k, label]) => {
        const box = h('div', { class: 'aid-txt ' + k, hidden: true }, h('b', {}, label), h('span', { html: rich(qq[k]) }));
        out.append(box);
        return toggleBtn(label, box);
      });
      return h('div', { class: 'aid-q' }, h('div', { class: 'aid-row' }, qq.n ? h('span', { class: 'aid-n', html: rich(qq.n) }) : null, h('span', { class: 'aid-btns' }, btns)), out);
    })) : null,
  ];
}

const pageOf = (ends, q) => ends.findIndex((e) => q <= e) + 1;
function fullPage(doc, n) {
  const d = DOCS[doc];
  return h('figure', { class: 'pg' }, h('img', { src: `exos/${doc}/${n}.webp`, loading: 'lazy', decoding: 'async', width: 1240, height: Math.round(1240 * d.r), alt: `${d.t}, page ${n}` }), h('figcaption', {}, `${d.t} · page ${n}`));
}
function partielPanel(year, q0, q1) {
  const [doc, cor, ends] = PARTIELS[year];
  const a = CONTEXTE[`${year}:${q0}`] || pageOf(ends, q0), b = pageOf(ends, q1), ns = [];
  for (let n = a; n <= b; n++) ns.push(n);
  const corBox = h('div', { class: 'exi-pages rd-pages dark', hidden: true });
  const btn = h('button', { type: 'button', class: 'btn exi-all', 'aria-expanded': 'false', onclick: () => {
    if (!corBox.childNodes.length) corBox.append(...ns.map((n) => fullPage(cor, n)));
    corBox.hidden = !corBox.hidden; btn.setAttribute('aria-expanded', String(!corBox.hidden));
    btn.textContent = corBox.hidden ? 'Voir le corrigé' : 'Cacher le corrigé';
  } }, 'Voir le corrigé');
  return [
    h('p', { class: 'exi-note' }, `Sujet du partiel ${year}, ${q0 === q1 ? `question ${q0}` : `questions ${q0} à ${q1}`}${ns.length > 1 ? ` (pages ${a} à ${b})` : ` (page ${a})`}. Réponds, puis ouvre le corrigé.`),
    h('div', { class: 'exi-pages rd-pages dark' }, ns.map((n) => fullPage(doc, n))),
    btn, corBox,
  ];
}

/** Exercice rédigé dans le cahier (« À toi », « Exercice C ») : l'énoncé recopié ici, la correction repliée. */
function coursPanel(h3) {
  const nodes = [];
  for (let n = h3.nextElementSibling; n && !/^H[23]$/.test(n.tagName) && !n.dataset?.exos; n = n.nextElementSibling) nodes.push(n);
  let cut = nodes.findIndex((n) => n.tagName === 'P' && /^Correction/.test(n.querySelector('strong')?.textContent || '') && n.textContent.trim().length < 16);
  let from = cut + 1;
  if (cut < 0) { cut = nodes.findIndex((n) => /^Correction/.test(n.querySelector(':scope > strong')?.textContent || '')); from = cut; }
  if (cut < 0) { cut = Math.min(1, nodes.length); from = cut; }
  const copy = (list) => list.map((n) => n.cloneNode(true));
  const ans = h('div', { class: 'exi-ans', hidden: true }, copy(nodes.slice(from)));
  const btn = h('button', { type: 'button', class: 'btn exi-all', 'aria-expanded': 'false', onclick: () => { ans.hidden = !ans.hidden; btn.setAttribute('aria-expanded', String(!ans.hidden)); btn.textContent = ans.hidden ? 'Voir la correction' : 'Cacher la correction'; } }, 'Voir la correction');
  return [h('div', { class: 'exi-enonce' }, h('b', {}, h3.textContent), copy(nodes.slice(0, cut))), nodes.length > from ? btn : null, ans];
}

/** Repère les exercices cités dans un item : [libellé du bouton, fabrique du panneau]. */
function refs(li, art, block) {
  const out = [], h3s = [...art.querySelectorAll('h3')];
  const cours = (h3, label) => { if (h3) out.push([label, () => coursPanel(h3)]); };
  for (const s of li.querySelectorAll('strong')) {
    const t = s.textContent.trim();
    let m;
    if (/^Ex\.? ?\d/.test(t) || /^Ex \./.test(t)) {
      for (const num of t.match(/\d+\.\d+/g) || []) if (POLY[num]) out.push([`Ex ${num}`, () => polyPanel(num)]);
    } else if ((m = t.match(/(20\d\d-20\d\d)/)) && PARTIELS[m[1]]) {
      const q = t.match(/Q(\d+)(?:\s*(?:à|et)\s*Q?(\d+))?/);
      const fet = !q && /Partiel 2022-2023/.test(t) ? [24, 24] : null;   // « pourquoi des FET pour la logique »
      const [q0, q1] = q ? [+q[1], +(q[2] || q[1])] : fet || [];
      if (q0) out.push([`Partiel ${m[1]} · Q${q0}${q1 > q0 ? `–${q1}` : ''}`, () => partielPanel(m[1], q0, q1)]);
    } else if (/À toi/.test(t)) {
      const name = t.replace(/[«»]/g, '').trim();
      cours(h3s.find((x) => x.textContent.trim().startsWith(name)), name);
    } else if ((m = t.match(/^Exercices? ([A-K])(?: (et|à) ([A-K]))?(?: et ([A-K]))?$/))) {
      let letters = [m[1]];
      if (m[2] === 'à') { letters = []; for (let c = m[1].charCodeAt(0); c <= m[3].charCodeAt(0); c++) letters.push(String.fromCharCode(c)); }
      else if (m[3]) letters.push(m[3]);
      if (m[4]) letters.push(m[4]);
      for (const L of letters) cours(h3s.find((x) => x.textContent.trim().startsWith(`Exercice ${L} :`)), `Exercice ${L}`);
    } else if (/^exercice du cours$/i.test(t)) {
      cours(h3s.filter((x) => /^Exercice du cours/.test(x.textContent.trim()) && (x.compareDocumentPosition(block) & Node.DOCUMENT_POSITION_FOLLOWING)).pop(), 'Exercice du cours');
    }
  }
  return out;
}

export function mountExosInline(art) {
  for (const block of art.querySelectorAll('p[data-exos]')) {
    const ol = block.nextElementSibling;
    if (ol?.tagName !== 'OL') continue;
    for (const li of ol.children) {
      const list = refs(li, art, block);
      if (!list.length) continue;
      const panel = h('div', { class: 'exi-panel', hidden: true });
      let cur = -1;
      const chips = list.map(([label, make], i) => h('button', { type: 'button', class: 'exi-chip', 'aria-expanded': 'false', onclick: () => {
        const open = cur !== i;
        cur = open ? i : -1;
        chips.forEach((c, j) => { c.classList.toggle('on', j === cur); c.setAttribute('aria-expanded', String(j === cur)); });
        panel.hidden = !open;
        if (open) panel.replaceChildren(...make().flat().filter(Boolean));
      } }, h('small', {}, 'Énoncé'), label));
      li.append(h('div', { class: 'exi-chips' }, chips), panel);
    }
  }
}

// Flashcards « formules à connaître par cœur » : une carte à retourner, puis « je savais » ou « à revoir ».
import { h, rich, store } from './ui.js';

const key = (c) => { let x = 5381; for (const ch of c.ch + '|' + c.q) x = ((x << 5) + x + ch.charCodeAt(0)) | 0; return (x >>> 0).toString(36); };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const OK = 2;   // nombre de bonnes réponses d'affilée pour dire qu'une carte est sue

export async function mountFlash(root, sub) {
  const box = h('div', { class: 'flash' }, h('p', { class: 'note' }, 'Chargement des cartes…'));
  root.append(box);
  let all;
  try { all = ((await import('./data/flash.js')).FLASH[sub.id] || []).map((c) => ({ ...c, id: key(c) })); }
  catch (e) { console.error(e); box.replaceChildren(h('p', { class: 'note' }, "Les cartes n'ont pas pu être chargées. Recharge la page.")); return null; }
  const sk = 'flash:' + sub.id, lvl = store.get(sk, {}) || {};
  const save = () => store.set(sk, lvl);
  const known = (c) => (lvl[c.id] || 0) >= OK;
  const chs = sub.chapters.filter((c) => all.some((x) => x.ch === c.id));
  const num = (id) => sub.chapters.find((c) => c.id === id)?.num || '';
  let ch = store.get(sk + ':ch', 'all'), only = false, list = false, queue = [], cur = null, back = false, done = 0, total = 0;
  if (ch !== 'all' && !chs.some((c) => c.id === ch)) ch = 'all';
  const pool = () => all.filter((c) => (ch === 'all' || c.ch === ch) && (!only || !known(c)));
  const start = () => { queue = shuffle(pool()).sort((a, b) => (lvl[a.id] || 0) - (lvl[b.id] || 0)); total = queue.length; done = 0; cur = queue.shift() || null; back = false; draw(); };
  const answer = (good) => {
    if (!cur || !back) return;
    if (good) { lvl[cur.id] = Math.min(OK, (lvl[cur.id] || 0) + 1); done++; }
    else { lvl[cur.id] = 0; queue.splice(Math.min(queue.length, 4), 0, cur); }   // elle revient quelques cartes plus tard
    save(); cur = queue.shift() || null; back = false; draw();
  };
  const flip = () => { if (cur) { back = !back; draw(); } };

  const draw = () => {
    const scope = all.filter((c) => ch === 'all' || c.ch === ch), nk = scope.filter(known).length;
    const chip = (id, label, n) => h('button', { type: 'button', class: 'pick' + (ch === id ? ' on' : ''), onclick: () => { ch = id; store.set(sk + ':ch', id); start(); } }, label, h('small', {}, String(n)));
    const tools = h('div', { class: 'fl-tools' },
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Cartes à travailler' },
        [[false, 'Toutes'], [true, 'À revoir seulement']].map(([v, t]) => h('button', { type: 'button', class: only === v ? 'on' : '', 'aria-pressed': String(only === v), onclick: () => { only = v; start(); } }, t))),
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Affichage' },
        [[false, 'Cartes'], [true, 'Liste']].map(([v, t]) => h('button', { type: 'button', class: list === v ? 'on' : '', 'aria-pressed': String(list === v), onclick: () => { list = v; draw(); } }, t))),
      h('span', { class: 'chip num' }, `${nk} / ${scope.length} sues`),
      nk ? h('button', { type: 'button', class: 'btn', onclick: () => { if (confirm('Remettre à zéro les cartes sues de cette sélection ?')) { scope.forEach((c) => delete lvl[c.id]); save(); start(); } } }, 'Remettre à zéro') : null);
    const head = [h('div', { class: 'rd-picks fl-chs' }, chip('all', 'Tout', all.length), chs.map((c) => chip(c.id, c.num, all.filter((x) => x.ch === c.id).length))), tools,
      h('div', { class: 'quiz-bar fl-bar' }, h('i', { style: { width: `${scope.length ? nk / scope.length * 100 : 0}%` } }))];
    if (list) {
      const items = pool();
      box.replaceChildren(...head, h('div', { class: 'fl-list' }, items.length ? items.map((c) => h('div', { class: 'fl-row' + (known(c) ? ' ok' : '') },
        h('div', { class: 'fl-rq' }, h('small', {}, num(c.ch)), h('span', { html: rich(c.q) })),
        h('div', { class: 'fl-ra' }, h('span', { html: rich(c.a) }), c.n ? h('small', { html: rich(c.n) }) : null))) : h('p', { class: 'note' }, 'Aucune carte dans cette sélection.')));
      return;
    }
    if (!cur) {
      box.replaceChildren(...head, h('div', { class: 'fl-end' },
        h('h2', {}, total ? 'Série terminée' : (only ? 'Plus rien à revoir ici' : 'Aucune carte dans cette sélection')),
        total ? h('p', {}, `${done} carte${done > 1 ? 's' : ''} vue${done > 1 ? 's' : ''}. ${nk} sue${nk > 1 ? 's' : ''} sur ${scope.length} dans cette sélection.`) : null,
        h('div', { class: 'fl-acts' }, h('button', { type: 'button', class: 'btn solid', onclick: () => { only = false; start(); } }, 'Refaire toutes les cartes'),
          scope.length > nk ? h('button', { type: 'button', class: 'btn', onclick: () => { only = true; start(); } }, `Seulement les ${scope.length - nk} à revoir`) : null)));
      return;
    }
    const card = h('button', { type: 'button', class: 'fl-card' + (back ? ' back' : ''), 'aria-label': back ? 'Réponse. Touche pour revoir la question.' : 'Question. Touche pour voir la réponse.', onclick: flip },
      h('span', { class: 'fl-top' }, h('small', {}, num(cur.ch)), h('small', {}, back ? 'Réponse' : 'Question')),
      h('span', { class: 'fl-q', html: rich(cur.q) }),
      back ? h('span', { class: 'fl-a', html: rich(cur.a) }) : h('span', { class: 'fl-hint' }, 'Dis la formule à voix haute ou écris-la, puis touche la carte.'),
      back && cur.n ? h('span', { class: 'fl-n', html: rich(cur.n) }) : null);
    box.replaceChildren(...head,
      h('div', { class: 'fl-count num' }, `Carte ${done + 1} · encore ${queue.length + 1} dans la série`),
      card,
      back ? h('div', { class: 'fl-acts' },
        h('button', { type: 'button', class: 'btn fl-no', onclick: () => answer(false) }, 'À revoir'),
        h('button', { type: 'button', class: 'btn solid fl-yes', onclick: () => answer(true) }, 'Je savais'))
        : h('div', { class: 'fl-acts' }, h('button', { type: 'button', class: 'btn solid', onclick: flip }, 'Voir la réponse')),
      h('p', { class: 'fl-keys' }, 'Clavier : Espace retourne la carte, ← à revoir, → je savais. Une carte est « sue » après deux bonnes réponses.'));
  };
  const onKey = (e) => {
    if (list || e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest?.('button, a')) return; e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight' && back) { e.preventDefault(); answer(true); }
    else if (e.key === 'ArrowLeft' && back) { e.preventDefault(); answer(false); }
  };
  addEventListener('keydown', onKey);
  start();
  return () => removeEventListener('keydown', onKey);
}

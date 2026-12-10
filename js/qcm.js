// QCM : une question à la fois, correction immédiate, meilleur score gardé sur cet appareil.
import { h, rich, store } from './ui.js';

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const bestScore = (key) => store.get('qcm:' + key, null);
/** Identifiant stable d'une question (son énoncé). */
export const qid = (q) => { let x = 5381; for (const ch of q.q) x = ((x << 5) + x + ch.charCodeAt(0)) | 0; return (x >>> 0).toString(36); };
/** Carnet d'erreurs : { idQuestion: { ch, n, d } }, vidé question par question quand on y répond juste. */
export const qcmErrors = () => store.get('err:qcm', {}) || {};
function note(q, key, ok) {
  const ch = q.ch || (/^[a-z]+-\d+$/.test(key || '') ? key : null);
  if (!ch) return;
  const E = qcmErrors(), id = qid(q);
  if (ok) { if (!E[id]) return; delete E[id]; } else E[id] = { ch, n: (E[id]?.n || 0) + 1, d: Date.now() };
  store.set('err:qcm', E);
}

export function mountQuiz(root, questions, { key, limit = questions.length, onDone } = {}) {
  const box = h('div', { class: 'quiz' });
  root.append(box);
  let deck, i, good, missed;

  const start = () => {
    deck = shuffle(questions).slice(0, limit).map((q) => {
      const order = shuffle(q.choices.map((_, k) => k));
      return { ...q, order, right: order.indexOf(q.answer) };
    });
    i = 0; good = 0; missed = [];
    ask();
  };

  const ask = () => {
    const q = deck[i];
    const foot = h('div', { class: 'quiz-foot' }), why = h('div', {});
    const btns = q.order.map((k, pos) => h('button', { class: 'choice', type: 'button', onclick: () => answer(pos) },
      h('span', { class: 'k' }, 'ABCD'[pos]), h('span', { html: rich(q.choices[k]) })));
    const answer = (pos) => {
      const ok = pos === q.right;
      btns.forEach((b, p) => { b.disabled = true; if (p === q.right) b.classList.add('ok'); else if (p === pos) b.classList.add('ko'); });
      if (ok) good++; else missed.push(q);
      note(q, key, ok);
      why.replaceWith(h('div', { class: 'why ' + (ok ? 'ok' : 'ko') }, h('b', {}, ok ? 'Bonne réponse' : 'Pas tout à fait'), h('span', { html: rich(q.why) })));
      const next = h('button', { class: 'btn solid', type: 'button', onclick: () => { i++; i < deck.length ? ask() : end(); } }, i + 1 < deck.length ? 'Question suivante' : 'Voir le score');
      foot.append(next);
      next.focus();
    };
    box.replaceChildren(
      h('div', { class: 'quiz-top' }, h('span', { class: 'num' }, `${i + 1} / ${deck.length}`), h('div', { class: 'quiz-bar' }, h('i', { style: { width: `${100 * i / deck.length}%` } })), q.from ? h('span', { class: 'chip' }, q.from) : null),
      h('h2', { html: rich(q.q) }), h('div', { class: 'choices' }, btns), why, foot);
  };

  const end = () => {
    const prev = bestScore(key), rec = { best: Math.max(good, prev?.best ?? 0), total: deck.length, last: good };
    if (key && !key.startsWith('!')) store.set('qcm:' + key, rec);
    onDone?.(rec);
    const pct = good / deck.length;
    box.replaceChildren(
      h('div', { class: 'score num' }, String(good), h('small', {}, ` / ${deck.length}`)),
      h('p', { style: { color: 'var(--mute)' } }, pct === 1 ? 'Sans faute.' : pct >= 0.7 ? 'Solide. Reprends les questions ci-dessous pour verrouiller.' : 'À retravailler : relis le résumé du chapitre, puis recommence.'),
      h('div', { class: 'quiz-foot', style: { justifyContent: 'flex-start' } }, h('button', { class: 'btn solid', type: 'button', onclick: start }, 'Recommencer')),
      missed.length ? h('div', { class: 'miss' }, h('h3', { class: 'sec-h' }, 'À revoir'), h('dl', { class: 'card info-card' }, missed.map((q) =>
        h('div', { class: 'kv' }, h('dt', { html: rich(q.q) }), h('dd', { html: '<b style="font-weight:500;color:var(--good)">' + rich(q.choices[q.answer]) + '</b><br>' + rich(q.why) })))) ) : null);
  };
  start();
}

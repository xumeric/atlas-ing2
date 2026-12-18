// Révisions guidées : progression, programme du jour, carnet d'erreurs, recherche, fiche de veille de partiel, mode hors ligne.
import { h, rich, store, daysUntil } from './ui.js';
import { SUBJECTS, byChapter, bySubject } from './data/subjects.js';
import { bestScore, qcmErrors, qid, mountQuiz } from './qcm.js';
import { flashSummary, dayNum } from './flash.js';
import { DS, dsOf } from './data/ds.js';
import { CAHIERS } from './data/cahiers.js';
import { aimSection } from './cahier.js';

// ---- Contenus (résumés et QCM), chargés à la demande ----------------------
const PARTS = { elec: ['elec-content-a', 'elec-content-b'], an: ['an-content-a', 'an-content-b'], gr: ['gr-content-a', 'gr-content-b'] };
const content = {};
export function loadContent(id) {
  return content[id] ||= Promise.all((PARTS[id] || [id + '-content']).map((f) => import(`./data/${f}.js`)))
    .then((ms) => Object.assign({}, ...ms.map((m) => m.default)), (e) => { console.error(e); return null; });
}

// ---- Progression ----------------------------------------------------------
/** Chapitres qui comptent pour le partiel (tous, sauf si la matière en désigne certains). */
export const examChapters = (s) => (s.chapters.some((c) => c.exam) ? s.chapters.filter((c) => c.exam) : s.chapters);
/** Bilan des flashcards de chaque matière (charge les cartes). */
export const flashSums = () => import('./data/flash.js').then((m) => Object.fromEntries(SUBJECTS.map((s) => [s.id, flashSummary(m.FLASH[s.id] || [], store.get('flash:' + s.id, {}) || {})])));
const qcmRatio = (c) => { const b = bestScore(c.id); return b ? b.best / b.total : 0; };
/** Maîtrise d'un chapitre entre 0 et 1 : moitié meilleur score au QCM, moitié flashcards sues. */
export function mastery(c, sum) {
  const f = sum?.ch?.[c.id];
  return f && f[1] ? 0.5 * qcmRatio(c) + 0.5 * f[0] / f[1] : qcmRatio(c);
}
export const subjectMastery = (s, sum) => { const L = examChapters(s); return L.reduce((a, c) => a + mastery(c, sum), 0) / (L.length || 1); };

// ---- Programme du jour ----------------------------------------------------
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
export function todayTasks(sums, now = new Date()) {
  // Hors période de partiels : toutes les matières prêtes, sans échéance.
  const fut = SUBJECTS.filter((s) => s.ready && new Date(s.exam) > now).sort((a, b) => a.exam.localeCompare(b.exam));
  const up = fut.length ? fut : SUBJECTS.filter((s) => s.ready);
  const out = [], nErr = Object.keys(qcmErrors()).length;
  for (const s of up.slice(0, 2)) {
    const F = sums?.[s.id];
    if (fut.length && daysUntil(new Date(s.exam), now) <= 1) out.push({ t: 'Relire la fiche de veille de partiel', s, href: `#${s.id}-fiche` });
    if (F?.due) out.push({ t: `${plural(F.due, 'flashcard')} à réviser`, s, href: `#${s.id}-flash` });
    else if (F?.fresh) out.push({ t: `Apprendre ${Math.min(15, F.fresh)} nouvelles flashcards`, s, href: `#${s.id}-flash` });
    const weak = examChapters(s).map((c) => [qcmRatio(c), c]).sort((a, b) => a[0] - b[0])[0];
    if (weak && weak[0] < 0.8) out.push({ t: `QCM · ${weak[1].num} : ${weak[1].title}`, s, href: `#${weak[1].id}-qcm` });
  }
  if (nErr) out.splice(Math.min(out.length, 2), 0, { t: `Refaire mes ${plural(nErr, 'erreur')} de QCM`, href: '#erreurs' });
  return out.slice(0, 7);
}
/** Carte « Aujourd'hui » de l'accueil : reprise de la dernière page, puis les tâches du jour à cocher. */
export function todayCard() {
  const box = h('div', { class: 'card rail-card today' }), dk = 'today:' + dayNum();
  const draw = (sums) => {
    const done = store.get(dk, []) || [], last = store.get('last', null), tasks = todayTasks(sums);
    box.replaceChildren(...[h('h2', {}, "Aujourd'hui"),
      last ? h('a', { class: 'resume', href: last.h }, h('small', {}, 'Reprendre'), h('b', {}, last.t), h('span', { 'aria-hidden': 'true' }, '→')) : null,
      ...tasks.map((t) => h('a', { class: 'task' + (done.includes(t.href) ? ' done' : ''), href: t.href, style: { '--c': t.s?.color || 'var(--sun)' }, onclick: () => { if (!done.includes(t.href)) store.set(dk, [...done, t.href]); } },
        h('i', {}), h('span', {}, h('b', {}, t.t), t.s ? h('small', {}, t.s.short) : null))),
      !tasks.length && !sums ? h('p', { class: 'today-wait' }, 'Calcul du programme…') : null,
      !tasks.length && sums ? h('p', { class: 'today-wait' }, 'Rien à signaler : choisis une planète et avance à ton rythme.') : null].filter(Boolean));
  };
  draw(null);
  flashSums().then(draw, () => draw({}));
  return box;
}

// ---- Carnet d'erreurs -----------------------------------------------------
export async function mountErrors(root) {
  const col = h('div', { class: 'col errs' }, h('p', { class: 'note' }, 'Chargement…'));
  root.append(col);
  const subs = SUBJECTS.filter((s) => s.ready), datas = await Promise.all(subs.map((s) => loadContent(s.id)));
  const bank = {};   // idQuestion → question, avec son chapitre
  subs.forEach((s, i) => { for (const c of s.chapters) for (const q of datas[i]?.[c.id]?.qcm || []) bank[qid(q)] = { ...q, ch: c.id, from: `${s.short} · ${c.num}` }; });
  let sums = {};
  try { sums = await flashSums(); } catch { /* cartes indisponibles : la section est simplement absente */ }
  let pick = 'all';
  const draw = () => {
    const E = qcmErrors(), qs = Object.keys(E).filter((id) => bank[id]).map((id) => ({ ...bank[id], n: E[id].n })).filter((q) => pick === 'all' || byChapter[q.ch].subject.id === pick);
    // Questions de sujets notées « Raté » ou « À moitié »
    const ds = [];
    for (const [id, d] of Object.entries(DS)) {
      const m = (store.get('ds:' + id, {}) || {}).marks || {}, sid = d.chapter.split('-')[0];
      if (pick !== 'all' && sid !== pick) continue;
      d.exos.forEach((e, i) => e.q.forEach((q, j) => { const v = m[`${i}.${j}`]; if (v != null && v < q.pts) ds.push({ id, d, sid, i, j, q, v }); }));
    }
    const fl = subs.filter((s) => (pick === 'all' || s.id === pick) && sums[s.id]?.missed);
    const kids = [
      h('div', { class: 'sub-head' }, h('h1', {}, 'Mes erreurs'), h('p', {}, "Tout ce que tu as raté, au même endroit : questions de QCM, questions de sujets notées « Raté » ou « À moitié », flashcards manquées. Une question de QCM sort du carnet dès que tu y réponds juste.")),
      h('div', { class: 'rd-picks' }, [['all', 'Tout'], ...subs.map((s) => [s.id, s.short])].map(([id, t]) => h('button', { type: 'button', class: 'pick' + (pick === id ? ' on' : ''), onclick: () => { pick = id; draw(); } }, t)))];
    if (!qs.length && !ds.length && !fl.length) kids.push(h('p', { class: 'note' }, "Rien ici pour l'instant. Fais un QCM, des flashcards ou note un sujet : ce que tu rates viendra s'y ranger."));
    if (qs.length) {
      kids.push(h('h2', { class: 'sec-h' }, `QCM · ${plural(qs.length, 'question')} à refaire`),
        h('div', { class: 'sub-actions' }, h('button', { type: 'button', class: 'btn solid', onclick: () => {
          const box = h('div', {});
          col.replaceChildren(h('div', { class: 'sub-actions' }, h('button', { type: 'button', class: 'btn', onclick: draw }, '← Retour au carnet')), box);
          mountQuiz(box, qs, { key: '!erreurs' });
        } }, `Refaire mes ${plural(qs.length, 'erreur')}`)),
        h('div', { class: 'err-list' }, qs.map((q) => h('details', { class: 'err' },
          h('summary', {}, h('small', {}, q.from + (q.n > 1 ? ` · ratée ${q.n} fois` : '')), h('span', { html: rich(q.q) })),
          h('div', { class: 'err-a' }, h('b', { html: rich(q.choices[q.answer]) }), h('span', { html: rich(q.why) }))))));
    }
    if (ds.length) {
      kids.push(h('h2', { class: 'sec-h' }, `Sujets · ${plural(ds.length, 'question')} à reprendre`),
        h('div', { class: 'err-list' }, ds.map((x) => {
          const chap = x.d.chapter.includes('-'), key = chap ? x.d.chapter : x.d.chapter + '-sujets';
          return h('a', { class: 'err err-ds', href: chap ? `#${x.d.chapter}-ds` : `#${x.d.chapter}-sujets`, onclick: () => store.set('ds:pick:' + key, Math.max(0, dsOf(x.d.chapter).findIndex((y) => y.id === x.id))) },
            h('small', {}, `${bySubject[x.sid]?.short || ''} · ${x.d.td} · exercice ${x.i + 1}, question ${x.j + 1} · ${x.v ? 'à moitié' : 'ratée'}`), h('span', { html: rich(x.q.q) }));
        })));
    }
    if (fl.length) kids.push(h('h2', { class: 'sec-h' }, 'Flashcards manquées'),
      h('div', { class: 'sub-actions' }, fl.map((s) => h('a', { class: 'btn', href: `#${s.id}-flash` }, `${s.short} · ${plural(sums[s.id].missed, 'carte')}`))));
    col.replaceChildren(...kids);
  };
  draw();
}

// ---- Recherche ------------------------------------------------------------
const fold = (s) => s.replace(/[À-ɏ]/g, (ch) => ch.normalize('NFD')[0]).toLowerCase();
/** Coupe un texte vers n caractères, hors d'une formule $…$. */
function cut(t, n) {
  if (t.length <= n) return t;
  let math = false;
  for (let i = 0; i < t.length; i++) { if (t[i] === '$') math = !math; if (i >= n && !math && t[i] === ' ') return t.slice(0, i) + ' …'; }
  return t;
}
let index = null, lastQ = '';
function buildIndex() {
  return index ||= (async () => {
    const items = [], add = (o) => { o.n = fold(o.title + ' \n ' + (o.text || '')); o.nt = fold(o.title); items.push(o); };
    for (const s of SUBJECTS) for (const c of s.chapters) add({ k: 'Chapitre', s, title: `${c.num} · ${c.title}`, href: '#' + (s.ready ? c.id : s.id), w: 4 });
    const jobs = [];
    for (const s of SUBJECTS.filter((x) => x.ready)) jobs.push(loadContent(s.id).then((data) => {
      for (const c of s.chapters) { let head = c.title; for (const b of data?.[c.id]?.resume || []) {
        if (b.h) { head = b.h; continue; }
        const text = b.p || b.is || b.warn || (b.steps || b.list || []).join(' ') || b.n || '';
        if (text) add({ k: 'Résumé', s, title: `${c.num} · ${b.def || b.method || head}`, text, math: true, href: `#${c.id}-resume`, w: 2 });
      } }
    }));
    jobs.push(import('./data/flash.js').then((m) => { for (const s of SUBJECTS) for (const c of m.FLASH[s.id] || []) add({ k: 'Formule', s, title: c.q, text: c.a + (c.n ? ' ' + c.n : ''), card: c, href: `#${s.id}-flash`, w: 3 }); }));
    for (const [key, meta] of Object.entries(CAHIERS)) {
      const s = bySubject[key.split('-')[0]];
      jobs.push(fetch(`cahiers/${key}.html`).then((r) => (r.ok ? r.text() : '')).then((html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        [...doc.querySelectorAll('h2[id]')].forEach((h2, idx) => {
          const title = `${meta.title} · ${h2.textContent.trim()}`;
          add({ k: 'Cours', s, title, text: '', go: [key, idx], w: 3 });
          for (let n = h2.nextElementSibling; n && !(n.tagName === 'H2' && n.id); n = n.nextElementSibling) {
            if (n.tagName === 'FIGURE') { const cap = n.querySelector('figcaption')?.textContent.trim(); if (cap) add({ k: 'Cours', s, title, text: 'Schéma : ' + cap, go: [key, idx], w: 1 }); continue; }
            const text = n.textContent.replace(/\s+/g, ' ').trim();
            if (text.length > 12) add({ k: 'Cours', s, title, text, go: [key, idx], w: 1 });
          }
        });
      }).catch(() => {}));
    }
    for (const [id, d] of Object.entries(DS)) { const s = bySubject[d.chapter.split('-')[0]], chap = d.chapter.includes('-');
      add({ k: 'Sujet', s, title: `${d.td} · ${d.title}`, text: d.exos.map((e) => e.t).join(' · '), math: true, href: chap ? `#${d.chapter}-ds` : `#${d.chapter}-sujets`, pick: [chap ? d.chapter : d.chapter + '-sujets', d.chapter, id], w: 2 }); }
    await Promise.all(jobs);
    return items;
  })();
}
const KINDS = ['Chapitre', 'Formule', 'Cours', 'Résumé', 'Sujet'];
export function mountSearch(root) {
  const input = h('input', { type: 'search', class: 'search-in', placeholder: 'Gauss, point de repos, Dijkstra, jacobien…', 'aria-label': 'Rechercher dans tout le site', autocomplete: 'off', spellcheck: 'false' });
  const out = h('div', { class: 'search-out' }), picks = h('div', { class: 'rd-picks' });
  root.append(h('div', { class: 'col search' }, h('div', { class: 'sub-head' }, h('h1', {}, 'Rechercher'), h('p', {}, 'Dans les cahiers, les résumés, les flashcards et les sujets de toutes les matières.')), input, picks, out));
  let pick = 'all', items = null, timer = 0;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const snippet = (o, toks) => {
    if (o.math) return rich(cut(o.text, 260));
    const n = fold(o.text); let at = -1;
    for (const t of toks) { const i = n.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; }
    if (at < 0) return esc(cut(o.text, 180));
    const a = Math.max(0, at - 70), b = Math.min(o.text.length, at + 150), part = o.text.slice(a, b), np = fold(part);
    const marks = []; for (const t of toks) for (let i = np.indexOf(t); i >= 0; i = np.indexOf(t, i + t.length)) marks.push([i, i + t.length]);
    marks.sort((x, y) => x[0] - y[0]);
    let html = '', p = 0; for (const [x, y] of marks) { if (x < p) continue; html += esc(part.slice(p, x)) + '<mark>' + esc(part.slice(x, y)) + '</mark>'; p = y; }
    return (a ? '… ' : '') + html + esc(part.slice(p)) + (b < o.text.length ? ' …' : '');
  };
  const draw = () => {
    picks.replaceChildren(...[['all', 'Tout'], ...SUBJECTS.map((s) => [s.id, s.short])].map(([id, t]) => h('button', { type: 'button', class: 'pick' + (pick === id ? ' on' : ''), onclick: () => { pick = id; draw(); } }, t)));
    const toks = fold(input.value).split(/\s+/).filter((t) => t.length >= 2);
    lastQ = input.value;
    if (!toks.length) { out.replaceChildren(h('p', { class: 'note' }, 'Tape au moins deux lettres. Raccourci : la touche / ouvre la recherche depuis n\'importe quelle page.')); return; }
    if (!items) { out.replaceChildren(h('p', { class: 'note' }, "Préparation de l'index (quelques secondes la première fois)…")); return; }
    const hits = items.filter((o) => (pick === 'all' || o.s?.id === pick) && toks.every((t) => o.n.includes(t)))
      .map((o) => [toks.reduce((a, t) => a + (o.nt.includes(t) ? 3 : 1), 0) * o.w, o]).sort((a, b) => b[0] - a[0]);
    if (!hits.length) { out.replaceChildren(h('p', { class: 'note' }, 'Aucun résultat. Essaie un mot plus court ou une autre matière.')); return; }
    const kids = [];
    for (const k of KINDS) {
      const L = hits.filter(([, o]) => o.k === k); if (!L.length) continue;
      // Dans un cahier, une seule ligne par section : la meilleure.
      const seen = new Set(), rows = [];
      for (const [, o] of L) { const id = o.go ? o.go.join(':') + (o.text ? '' : '') : null; if (id) { if (seen.has(id)) continue; seen.add(id); } rows.push(o); if (rows.length >= 12) break; }
      kids.push(h('h2', { class: 'sec-h' }, `${k === 'Cours' ? 'Cahiers de cours' : k + 's'} · ${L.length > rows.length && !seen.size ? `${rows.length} sur ${L.length}` : rows.length}`),
        h('div', { class: 'err-list' }, rows.map((o) => (o.card
          ? h('details', { class: 'err' }, h('summary', {}, h('small', { style: { color: o.s.color } }, `${o.s.short} · ${o.s.chapters.find((c) => c.id === o.card.ch)?.num || ''}`), h('span', { html: rich(o.card.q) })),
            h('div', { class: 'err-a' }, h('b', { html: rich(o.card.a) }), o.card.n ? h('span', { html: rich(o.card.n) }) : null))
          : h('a', { class: 'err err-ds', href: o.go ? (CAHIERS[o.go[0]] && byChapter[o.go[0]] ? `#${o.go[0]}-cahier` : '#' + o.go[0]) : o.href,
            onclick: () => { if (o.go) aimSection(o.go[0], o.go[1]); if (o.pick) store.set('ds:pick:' + o.pick[0], Math.max(0, dsOf(o.pick[1]).findIndex((y) => y.id === o.pick[2]))); } },
            h('small', { style: { color: o.s?.color } }, `${o.s?.short || ''} · ${o.title}`), o.text ? h('span', { html: snippet(o, toks) }) : null)))));
    }
    out.replaceChildren(...kids);
  };
  input.value = lastQ;
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(draw, 120); });
  draw();
  buildIndex().then((x) => { items = x; draw(); });
  requestAnimationFrame(() => input.focus());
  return () => clearTimeout(timer);
}

// ---- Fiche de veille de partiel -------------------------------------------
export async function mountFiche(root, s, renderSheet) {
  const data = await loadContent(s.id), col = h('div', { class: 'col sheet fiche' });
  root.append(col);
  if (!data) { col.append(h('p', { class: 'note' }, "La fiche n'a pas pu être préparée. Recharge la page.")); return; }
  col.append(h('div', { class: 'card sheet-top' }, h('span', {}, 'Formules, définitions, méthodes et pièges de chaque chapitre au programme, tirés des résumés. À relire la veille, pas à apprendre la veille.'), h('button', { type: 'button', class: 'btn', onclick: () => print() }, 'Imprimer')),
    h('h1', { class: 'fiche-t' }, `${s.name} · veille de partiel`));
  for (const c of examChapters(s)) {
    const keep = (data[c.id]?.resume || []).filter((b) => b.f || b.warn || b.method || b.def);
    if (!keep.length) continue;
    col.append(h('h2', {}, `${c.num} · ${c.title}`), ...renderSheet(keep));
  }
}

// ---- Mode hors ligne ------------------------------------------------------
const CACHE = 'atlas-v1';
let sw = null;
/** Installe le service worker quand le navigateur et l'hébergement le permettent. */
export function registerSW() {
  if (!('serviceWorker' in navigator) || !('caches' in window)) return (sw = Promise.resolve(false));
  return (sw = navigator.serviceWorker.register('sw.js').then(() => true, () => false));
}
export function offlineCard() {
  const box = h('div', { class: 'card rail-card offline', hidden: true });
  const draw = (state, msg) => {
    const got = store.get('offline', null);
    box.replaceChildren(h('h2', {}, 'Hors ligne'),
      h('p', {}, msg || (got ? `Le site est enregistré sur cet appareil (${new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' }).format(new Date(got.d))}). Tu peux réviser sans réseau.` : 'Enregistre tout le site sur cet appareil pour réviser sans réseau (environ 55 Mo).')),
      state === 'busy' ? '' : h('button', { type: 'button', class: 'btn', onclick: run }, got ? 'Mettre à jour la copie' : 'Enregistrer pour le hors-ligne'));
  };
  async function run() {
    draw('busy', 'Préparation…');
    try {
      const { FILES } = await import('./data/files.js'), cache = await caches.open(CACHE);
      let done = 0, bad = 0; const queue = ['./', ...FILES];
      const worker = async () => { for (let f; (f = queue.shift());) { try { const r = await fetch(f, { cache: 'no-cache' }); if (r.ok) await cache.put(f, r); else bad++; } catch { bad++; } done++; if (done % 8 === 0) draw('busy', `Enregistrement… ${done} / ${FILES.length + 1} fichiers`); } };
      await Promise.all(Array.from({ length: 6 }, worker));
      if (bad) return draw('idle', `${bad} fichiers n'ont pas pu être enregistrés. Vérifie ta connexion et réessaie.`);
      store.set('offline', { d: Date.now(), n: done }); draw('idle');
    } catch (e) { console.error(e); draw('idle', "L'enregistrement a échoué. Vérifie ta connexion et réessaie."); }
  }
  (sw || registerSW()).then((ok) => { if (ok) { box.hidden = false; draw('idle'); } });
  return box;
}

// Onglet « DS » : un DS blanc d'1 h 30 par TD, avec chrono, corrigé masqué et auto-notation.
import { h, rich, tex, store } from './ui.js';
import { DOCS } from './data/exos.js';

const DUREE_DEF = 90;   // minutes, sauf si le sujet précise `duree`
const fr = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
// Question de QCM : « énoncé A. … B. … C. … D. … » -> énoncé puis une proposition cliquable par ligne.
// `c` : { ans (indice choisi), good (indice juste), shown (corrigé affiché), pick(i) }.
const qcm = (t, c) => {
  const m = /^([\s\S]*?)\sA\.\s([\s\S]*?)\sB\.\s([\s\S]*?)\sC\.\s([\s\S]*?)\sD\.\s([\s\S]*)$/.exec(t);
  if (!m) return h('div', { html: rich(t) });
  return h('div', {}, h('div', { html: rich(m[1]) }), h('div', { class: 'ds-qcm', role: 'group' }, [2, 3, 4, 5].map((k, i) => {
    const on = c.ans === i, cls = c.shown && c.good >= 0 ? (i === c.good ? ' ok' : on ? ' ko' : '') : '';
    return h('button', { type: 'button', class: 'ds-opt' + (on ? ' on' : '') + cls, 'aria-pressed': String(on), onclick: () => c.pick(i) }, h('b', {}, 'ABCD'[i]), h('span', { html: rich(m[k]) }));
  })));
};
const pts = (x) => `${fr(x)} pt${x > 1 ? 's' : ''}`;

/** Blocs d'énoncé et de correction → éléments. */
// Tableau de Dijkstra du cours : une ligne par étape et, pour chaque sommet, M (marqué), dp (distance provisoire), P (parent).
// `g` : { from, e: [[u, v, poids], …], dir } ; à égalité de dp, le premier sommet dans l'ordre alphabétique est marqué.
function dijTable(g) {
  const V = [...new Set(g.e.flatMap((x) => [x[0], x[1]]))].sort(), adj = {};
  V.forEach((v) => (adj[v] = []));
  g.e.forEach(([u, v, w]) => { adj[u].push([v, w]); if (!g.dir) adj[v].push([u, w]); });
  const M = {}, dp = {}, P = {};
  V.forEach((v) => { M[v] = 0; dp[v] = Infinity; P[v] = ''; });
  dp[g.from] = 0;
  const cell = (v, hot, chg) => [h('td', { class: 'dj-m' + (hot ? ' hot' : '') }, String(M[v])), h('td', { class: (hot ? 'hot' : '') + (chg ? ' chg' : '') }, dp[v] === Infinity ? '∞' : String(dp[v])), h('td', { class: 'dj-p' + (hot ? ' hot' : '') + (chg ? ' chg' : '') }, P[v] || '–')];
  const rows = [h('tr', {}, h('th', {}, 'Init.'), ...V.flatMap((v) => cell(v, false, false)))];
  for (let k = 1; ; k++) {
    const s = V.filter((v) => !M[v] && dp[v] < Infinity).sort((a, b) => dp[a] - dp[b] || (a < b ? -1 : 1))[0];
    if (!s) break;
    M[s] = 1;
    const chg = new Set();
    adj[s].forEach(([v, w]) => { if (!M[v] && dp[s] + w < dp[v]) { dp[v] = dp[s] + w; P[v] = s; chg.add(v); } });
    rows.push(h('tr', {}, h('th', {}, `${k} · ${s}`), ...V.flatMap((v) => cell(v, v === s, chg.has(v)))));
  }
  return h('figure', { class: 'ds-fig dj' }, h('div', { class: 'dj-wrap' }, h('table', { class: 'dj-t num' },
    h('thead', {}, h('tr', {}, h('th', { rowspan: 2 }, 'Étape'), ...V.map((v) => h('th', { colspan: 3, class: 'dj-v' }, v))), h('tr', {}, ...V.flatMap(() => [h('th', {}, 'M'), h('th', {}, 'dp'), h('th', {}, 'P')]))),
    h('tbody', {}, rows))),
    h('figcaption', { html: 'Tableau du cours. M : 0 non marqué, 1 marqué · dp : distance provisoire · P : parent. Dans la colonne Étape : numéro puis sommet marqué (surligné). En couleur : les cases modifiées à cette étape.' }));
}

export function dsBlocks(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.p) out.push(h('p', { html: rich(b.p) }));
    else if (b.f) out.push(h('div', { class: 'fbox' }, h('div', { html: tex(b.f, true) }), b.n ? h('small', { html: rich(b.n) }) : null));
    else if (b.list) out.push(h('ul', {}, b.list.map((x) => h('li', { html: rich(x) }))));
    else if (b.warn) out.push(h('div', { class: 'warn' }, h('b', {}, 'Piège'), h('span', { html: rich(b.warn) })));
    else if (b.dij) out.push(dijTable(b.dij));
    else if (b.svg) out.push(h('figure', { class: 'ds-fig' }, h('div', { class: 'ds-svg', html: b.svg }), b.cap ? h('figcaption', { html: rich(b.cap) }) : null));
    else if (b.fig) {
      const [doc, page] = b.fig, d = DOCS[doc], [y0, y1] = b.crop || [0, 1];
      // Recadrage : la boîte a le rapport de la bande voulue, l'image est décalée vers le haut.
      const img = h('img', { src: `exos/${doc}/${page}.webp`, loading: 'lazy', decoding: 'async', alt: b.cap || `${d.t}, page ${page}`, style: { top: `${(-y0 / (y1 - y0)) * 100}%` } });
      out.push(h('figure', { class: 'ds-fig' }, h('div', { class: 'ds-crop', style: { aspectRatio: `1 / ${(d.r * (y1 - y0)).toFixed(4)}` } }, img), b.cap ? h('figcaption', { html: rich(b.cap) }) : null));
    }
  }
  return out;
}

// ---- Détail pas à pas d'une correction : un fichier par sujet, chargé seulement quand on ouvre le corrigé.
const detCache = {};
const loadDet = (id) => detCache[id] ||= /^(an|gr)-partiel/.test(id) ? Promise.resolve({}) : import(`./data/ds-det/${/^em-partiel[3-9]$/.test(id) ? 'em-partiels' : id}.js`).then((m) => m.default[id] || {}, () => ({}));
function mountDet(el, steps) {
  let n = 0;
  const draw = (focus) => {
    if (!n) { el.replaceChildren(h('button', { type: 'button', class: 'btn det-open', onclick: () => { n = 1; draw(true); } }, 'Détail pas à pas', h('span', { class: 'num' }, `${steps.length} étapes`))); return; }
    const items = steps.slice(0, n).map((s, i) => h('li', { class: 'det-step' }, h('div', { class: 'det-t' }, h('span', { class: 'num' }, String(i + 1)), h('b', { html: rich(s.t) })), h('div', { class: 'det-b' }, dsBlocks(s.b))));
    el.replaceChildren(h('div', { class: 'det-h' }, h('b', {}, 'Détail pas à pas'), h('span', { class: 'num' }, `${n} / ${steps.length}`)),
      h('ol', { class: 'det-list' }, items),
      h('div', { class: 'det-nav' },
        n < steps.length ? h('button', { type: 'button', class: 'btn solid', onclick: () => { n++; draw(true); } }, 'Étape suivante') : null,
        n < steps.length ? h('button', { type: 'button', class: 'btn', onclick: () => { n = steps.length; draw(false); } }, 'Tout afficher') : null,
        h('button', { type: 'button', class: 'btn', onclick: () => { n = 0; draw(false); } }, 'Replier')));
    if (focus) items[n - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  draw(false);
}

const VERDICTS = [
  [14, 'TD maîtrisé', 'Tu peux passer au suivant. Garde les questions ratées pour une relecture la veille.'],
  [10, 'Presque', "Les bases sont là mais c'est fragile. Refais les questions ratées demain, sans le corrigé."],
  [0, 'À reprendre', 'Relis le résumé, refais les exos clés du TD, puis retente ce DS dans quelques jours.'],
];

export function mountDS(root, list, { key }) {
  let idx = Math.min(list.length - 1, Math.max(0, store.get('ds:pick:' + key) ?? 0)), cor = false, timer = 0, watch = null;
  const open = new Set();   // questions dont on a demandé le corrigé une par une
  const wrap = h('div', { class: 'ds col' });
  root.append(wrap);
  const stop = () => { clearInterval(timer); timer = 0; };
  const unwatch = () => { watch?.disconnect(); watch = null; };

  const draw = (top) => {
    stop();
    const d = list[idx], sk = 'ds:' + d.id, st = store.get(sk, {}) || {};
    const DUREE = (d.duree || DUREE_DEF) * 60 * 1000, dureeTxt = `${Math.floor(DUREE / 3600000)} h${DUREE % 3600000 ? ' ' + String(DUREE % 3600000 / 60000).padStart(2, '0') : ''}`;
    st.marks ||= {};
    const save = () => store.set(sk, st);
    const all = d.exos.flatMap((e, i) => e.q.map((q, j) => ({ id: `${i}.${j}`, pts: q.pts, exo: i })));
    const total = all.reduce((s, q) => s + q.pts, 0);

    // ---- Chrono
    const clock = h('div', { class: 'ds-clock num', role: 'timer' }), go = h('button', { type: 'button', class: 'btn solid' }), reset = h('button', { type: 'button', class: 'btn' }, 'Remettre à zéro');
    // Chrono flottant : reste visible en haut quand le grand chrono sort de l'écran.
    const mClock = h('span', { class: 'num' }), mGo = h('button', { type: 'button', 'aria-label': 'Pause ou reprise du chrono' });
    const mini = h('div', { class: 'ds-mini', hidden: true }, h('div', { class: 'ds-mini-in', role: 'timer' }, mClock, mGo));
    const left = () => (st.end ? Math.max(0, st.end - Date.now()) : st.left ?? DUREE);
    const tick = () => {
      const ms = left(), s = Math.ceil(ms / 1000);
      clock.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      clock.classList.toggle('run', !!st.end && ms > 0);
      clock.classList.toggle('over', ms === 0);
      go.textContent = ms === 0 ? 'Temps écoulé' : st.end ? 'Pause' : ms < DUREE ? 'Reprendre' : 'Lancer le chrono';
      go.disabled = ms === 0;
      mClock.textContent = clock.textContent;
      mini.classList.toggle('run', !!st.end && ms > 0); mini.classList.toggle('over', ms === 0);
      mGo.textContent = st.end ? 'Pause' : ms < DUREE ? 'Reprendre' : 'Lancer'; mGo.hidden = ms === 0;
      reset.hidden = ms === DUREE && !st.end;
      if (ms === 0 && st.end) { st.end = null; st.left = 0; save(); stop(); }
    };
    go.onclick = () => {
      if (st.end) { st.left = left(); st.end = null; stop(); } else { st.end = Date.now() + left(); st.left = null; timer = setInterval(tick, 500); }
      save(); tick();
    };
    mGo.onclick = () => go.click();
    watch?.disconnect();
    watch = new IntersectionObserver(([e]) => { mini.hidden = e.isIntersecting; }, { root: root.closest('.scroll') || null });
    watch.observe(clock);
    reset.onclick = () => { st.end = null; st.left = null; save(); stop(); tick(); };
    if (st.end) timer = setInterval(tick, 500);
    tick();

    // ---- Note
    const scoreBox = h('div', { class: 'card ds-score' });
    const score = () => {
      const done = all.filter((q) => st.marks[q.id] != null), got = done.reduce((s, q) => s + st.marks[q.id], 0);
      const kids = [h('div', { class: 'ds-note' }, h('span', { class: 'num big' }, fr(got)), h('span', { class: 'num' }, ` / ${fr(total)}`), h('span', { class: 'ds-left' }, done.length === all.length ? 'toutes les questions sont notées' : `${done.length} question${done.length > 1 ? 's' : ''} notée${done.length > 1 ? 's' : ''} sur ${all.length}`))];
      kids.push(h('div', { class: 'ds-bars' }, d.exos.map((e, i) => {
        const qs = all.filter((q) => q.exo === i), p = qs.reduce((s, q) => s + q.pts, 0), g = qs.reduce((s, q) => s + (st.marks[q.id] ?? 0), 0), seen = qs.some((q) => st.marks[q.id] != null);
        return h('div', { class: 'ds-bar' }, h('span', {}, `Exercice ${i + 1}`), h('i', {}, h('b', { style: { width: `${(g / p) * 100}%` } })), h('span', { class: 'num' }, seen ? `${fr(g)} / ${fr(p)}` : `sur ${fr(p)}`));
      })));
      if (done.length === all.length) {
        const [, t, msg] = VERDICTS.find(([min]) => got / total * 20 >= min);
        kids.push(h('div', { class: 'ds-verdict' }, h('b', {}, t), h('span', {}, msg)));
        const weak = d.exos.map((e, i) => ({ e, i, r: all.filter((q) => q.exo === i).reduce((s, q) => s + st.marks[q.id], 0) / all.filter((q) => q.exo === i).reduce((s, q) => s + q.pts, 0) })).filter((x) => x.r < 0.5);
        if (weak.length) kids.push(h('p', { class: 'ds-weak' }, `À retravailler en priorité : ${weak.map((x) => `exercice ${x.i + 1} (${x.e.t})`).join(', ')}.`));
      } else if (!done.length) kids.push(h('p', { class: 'ds-weak' }, 'Passe en mode Corrigé une fois le DS terminé, puis note chaque question : la note et le verdict apparaissent ici.'));
      if (done.length) kids.push(h('button', { type: 'button', class: 'btn', onclick: () => { st.marks = {}; st.ans = {}; save(); draw(false); } }, 'Effacer ma notation'));
      scoreBox.replaceChildren(...kids);
    };

    // ---- Sujet
    const exos = d.exos.map((e, i) => {
      const p = e.q.reduce((s, q) => s + q.pts, 0);
      return h('section', { class: 'card ds-exo' },
        h('header', {}, h('div', {}, h('div', { class: 'eyebrow' }, `Exercice ${i + 1}`), h('h3', { html: rich(e.t) })),
          h('div', { class: 'ds-hbtn' }, cor ? null : (() => { const ids = e.q.map((_, j) => `${i}.${j}`), allOn = ids.every((x) => open.has(x)); return h('button', { type: 'button', class: 'btn ds-one' + (allOn ? ' on' : ''), 'aria-pressed': String(allOn), onclick: () => { ids.forEach((x) => (allOn ? open.delete(x) : open.add(x))); draw(false); } }, allOn ? "Masquer le corrigé" : "Corrigé de l'exercice"); })(), h('span', { class: 'chip num' }, pts(p)))),
        h('p', { class: 'ds-from', html: rich(e.from) }),
        ...dsBlocks(e.enonce),
        h('ol', { class: 'ds-q' }, e.q.map((q, j) => {
          const id = `${i}.${j}`;
          const rate = (v) => { st.marks[id] = st.marks[id] === v ? null : v; if (st.marks[id] == null) delete st.marks[id]; save(); draw(false); };
          // QCM : la bonne lettre est lue dans la correction (« Réponse B. … ») ; cocher une proposition note la question.
          const good = 'ABCD'.indexOf((/^Réponse ([A-D])\b/.exec(q.corr?.[0]?.p || '') || [])[1] ?? '?');
          const pick = (k) => { st.ans ||= {}; if (st.ans[id] === k) { delete st.ans[id]; delete st.marks[id]; } else { st.ans[id] = k; if (good >= 0) st.marks[id] = k === good ? q.pts : 0; } save(); draw(false); };
          const opts = q.pts > 0.5 ? [[0, 'Raté'], [q.pts / 2, 'À moitié'], [q.pts, 'Réussi']] : [[0, 'Raté'], [q.pts, 'Réussi']];
          return h('li', {},
            h('div', { class: 'ds-ql' }, qcm(q.q, { ans: st.ans?.[id], good, shown: cor || open.has(id), pick }), h('span', { class: 'ds-qr' }, h('span', { class: 'ds-pts num' }, pts(q.pts)),
              cor ? null : h('button', { type: 'button', class: 'pick ds-one' + (open.has(id) ? ' on' : ''), 'aria-pressed': String(open.has(id)), 'aria-label': `Corrigé de la question ${j + 1}`, onclick: () => { open.has(id) ? open.delete(id) : open.add(id); draw(false); } }, open.has(id) ? 'Masquer' : 'Corrigé'))),
            cor || open.has(id) ? h('div', { class: 'ds-corr' },
              h('b', {}, 'Correction'), ...dsBlocks(q.corr),
              h('div', { class: 'ds-det', 'data-q': id, hidden: true }),
              h('p', { class: 'ds-crit', html: '<b>Barème.</b> ' + rich(q.crit) }),
              h('div', { class: 'ds-rate', role: 'group', 'aria-label': `Ma note pour la question ${j + 1}` }, h('span', {}, 'Ma copie :'), opts.map(([v, t]) => h('button', { type: 'button', class: 'pick' + (st.marks[id] === v ? ' on' : ''), 'aria-pressed': String(st.marks[id] === v), onclick: () => rate(v) }, `${t} · ${fr(v)}`)))) : null);
        })));
    });

    // ---- En-tête d'examen, visible seulement à l'impression
    const MAT = { em: 'Électromagnétisme', elec: "De l'atome à la puce", an: 'Analyse 3', gr: 'Théorie des graphes' };
    const np = /^Partiel blanc(?: (\d+))?$/.exec(d.td);
    const titre = np ? `Entraînement au partiel n° ${np[1] || 1}` : `Devoir surveillé d'entraînement · ${d.td}`;
    const cut = d.intro.indexOf('Constantes pour tout le sujet');
    const exam = h('div', { class: 'ds-exam' },
      h('div', { class: 'ex-top' }, h('span', {}, `${MAT[d.id.split('-')[0]] || ''} · ING2 · Semestre 3`), h('span', {}, 'Année 2026-2027')),
      h('div', { class: 'ex-box' }, h('b', {}, titre + (cor ? ' · Corrigé' : '')), h('span', {}, `Durée : ${dureeTxt}`)),
      h('p', { class: 'ex-rules' }, `Documents non autorisés. ${d.calc ? 'Calculatrice autorisée.' : 'Calculatrice non autorisée.'} Téléphones et objets connectés interdits.`),
      h('p', {}, `Le sujet comporte ${d.exos.length} exercices indépendants, notés sur ${fr(total)} points. Le barème est donné à titre indicatif. Toute réponse doit être justifiée ; la clarté de la rédaction est prise en compte.`),
      cut >= 0 ? h('p', {}, h('b', {}, 'Données. '), h('span', { html: rich(d.intro.slice(cut)) })) : null);
    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Sujet ou corrigé' }, [[false, 'Sujet'], [true, 'Corrigé']].map(([v, t]) => h('button', { type: 'button', class: v === cor ? 'on' : '', 'aria-pressed': String(v === cor), onclick: () => { if (cor !== v) { cor = v; open.clear(); draw(false); } } }, t)));
    wrap.replaceChildren(...[
      mini,
      exam,
      list.length > 1 ? h('div', { class: 'rd-picks' }, list.map((x, i) => h('button', { type: 'button', class: 'pick' + (i === idx ? ' on' : ''), onclick: () => { idx = i; cor = false; open.clear(); store.set('ds:pick:' + key, i); draw(true); } }, x.td))) : null,
      h('div', { class: 'card ds-head' },
        h('div', { class: 'ds-ttl' },
          h('div', { class: 'eyebrow' }, d.chapter.includes('-') ? `DS blanc · ${d.td}` : d.td),
          h('h2', { html: rich(d.title) }),
          h('p', { html: rich(d.intro) }),
          h('div', { class: 'ds-chips' }, h('span', { class: 'chip' }, dureeTxt), h('span', { class: 'chip' }, `${fr(total)} points`), h('span', { class: 'chip' }, `${d.exos.length} exercices`), h('span', { class: 'chip' }, d.calc ? 'Calculatrice autorisée' : 'Sans calculatrice'), h('span', { class: 'chip' }, 'Sans document'))),
        h('div', { class: 'ds-timer' }, clock, h('div', { class: 'ds-tbtn' }, go, reset))),
      h('div', { class: 'ds-mode' }, seg, h('span', {}, cor ? 'Note chaque question avec le barème : sois aussi sévère qu\'un correcteur.' : 'Fais-le sur feuille, en conditions réelles. Le corrigé reste caché : affiche-le question par question, par exercice, ou en entier ici.'), h('button', { type: 'button', class: 'btn ds-print', onclick: () => window.print() }, 'Imprimer')),
      ...exos,
      scoreBox].filter(Boolean));
    score();
    if (cor || open.size) loadDet(d.id).then((det) => wrap.querySelectorAll('.ds-det').forEach((el) => { const steps = det[el.dataset.q]; if (steps?.length && !el.firstChild) { el.hidden = false; mountDet(el, steps); } }));
    if (top) root.closest('.scroll')?.scrollTo({ top: 0 });
  };
  draw(false);
  return () => { stop(); unwatch(); };
}

/** Dernière note enregistrée pour un DS, ou null. */
export function dsScore(d) {
  const m = (store.get('ds:' + d.id, {}) || {}).marks || {}, n = d.exos.reduce((s, e) => s + e.q.length, 0);
  const v = Object.values(m);
  return v.length === n && n ? v.reduce((s, x) => s + x, 0) : null;
}

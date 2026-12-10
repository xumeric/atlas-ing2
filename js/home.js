// Accueil : le prochain partiel en grand, une carte animée par matière, les créneaux à venir sur le côté.
import { Stage, rnd } from './engine.js';
import { h, hm, dayLabel, daysUntil, jLabel, paris, store } from './ui.js';
import { SUBJECTS } from './data/subjects.js';
import { upcoming, evTitle, evMeta } from './planning.js';
import { bestScore } from './qcm.js';
import { dsOf } from './data/ds.js';

const svg = (inner, label) => { const d = h('div', { class: 'emb', role: 'img', 'aria-label': label }); d.innerHTML = `<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`; return d; };
// Un dessin par matière, tracé dans sa couleur (var(--c)) et animé doucement.
const EMBLEM = {
  // Charge ponctuelle : lignes de champ radiales et équipotentielles qui s'éloignent.
  em: () => svg(`<g fill="none" stroke="var(--c)">${[0, 1, 2, 3].map((i) => `<circle class="e-ring" style="animation-delay:${-i * 1.5}s" cx="160" cy="65" r="14"/>`).join('')}
    <g stroke-width="1" opacity=".55">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); return `<path class="e-line" d="M${160 + 20 * c} ${65 + 20 * s}L${160 + 170 * c} ${65 + 170 * s}"/>`; }).join('')}</g></g>
    <circle cx="160" cy="65" r="11" fill="var(--c)"/><path d="M154 65h12M160 59v12" stroke="#0b0b0f" stroke-width="2.2" stroke-linecap="round"/>`, 'Charge et lignes de champ'),
  // Transistor NPN : un petit signal entre par la base, un grand sort au collecteur.
  elec: () => svg(`<g fill="none" stroke="var(--c)" stroke-linecap="round" stroke-linejoin="round">
    <path class="w-in" stroke-width="1.6" d="M0 65 ${Array.from({ length: 13 }, (_, i) => `Q${5 + i * 10} ${i % 2 ? 71 : 59} ${10 + i * 10} 65`).join(' ')}"/>
    <path class="w-out" stroke-width="1.8" d="M190 38 ${Array.from({ length: 13 }, (_, i) => `Q${195 + i * 10} ${i % 2 ? 12 : 64} ${200 + i * 10} 38`).join(' ')}"/>
    <g stroke-width="1.8"><circle cx="160" cy="65" r="26" opacity=".5"/><path d="M130 65h18M148 47v36M148 57l20-14v-24M148 73l20 14v24"/><path d="M168 87l-9-1 5-7z" fill="var(--c)"/></g></g>`, 'Transistor qui amplifie un signal'),
  // Intégrale : l'aire sous une courbe qui se remplit.
  an: () => svg(`<defs><clipPath id="an-clip"><rect class="a-fill" x="40" y="0" width="240" height="130"/></clipPath></defs>
    <path d="M40 112C80 112 96 30 140 30S200 84 232 70 268 40 280 36V112Z" fill="var(--c)" opacity=".2" clip-path="url(#an-clip)"/>
    <g fill="none" stroke="var(--c)" stroke-linecap="round"><path stroke-width="2" d="M40 112C80 112 96 30 140 30S200 84 232 70 268 40 280 36"/>
    <path stroke-width="1" opacity=".5" d="M28 112H296M40 14V118"/><g class="a-bars" stroke-width="1" opacity=".45">${Array.from({ length: 11 }, (_, i) => `<path d="M${60 + i * 20} 112V${[98, 66, 38, 30, 38, 58, 74, 74, 66, 50, 40][i]}"/>`).join('')}</g></g>
    <text x="58" y="48" font-size="30" fill="var(--c)" opacity=".8" font-family="Georgia, serif" font-style="italic">∫</text>`, 'Aire sous une courbe'),
  // Graphe : un parcours qui allume les sommets l'un après l'autre.
  gr: () => { const P = [[52, 66], [112, 28], [118, 100], [180, 62], [236, 26], [244, 102], [290, 62]], E = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 5], [2, 5], [4, 6], [5, 6]], ORD = [0, 1, 2, 3, 4, 5, 6];
    return svg(`<g stroke="var(--c)" stroke-width="1.2" opacity=".4">${E.map(([a, b]) => `<path d="M${P[a]}L${P[b]}"/>`).join('')}</g>
    <g fill="none" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round">${[[0, 1], [1, 3], [3, 5], [5, 6]].map(([a, b], i) => `<path class="g-path" pathLength="1" style="animation-delay:${i * 0.9}s" d="M${P[a]}L${P[b]}"/>`).join('')}</g>
    ${P.map((p, i) => `<circle class="g-node" style="animation-delay:${ORD.indexOf(i) * 0.55}s" cx="${p[0]}" cy="${p[1]}" r="7" fill="#0b0b0f" stroke="var(--c)" stroke-width="1.8"/>`).join('')}`, 'Graphe parcouru'); },
};

const left = (d, now) => { const ms = d - now; if (ms <= 0) return null; const m = Math.floor(ms / 60000), j = Math.floor(m / 1440), hh = Math.floor((m % 1440) / 60), mm = m % 60; return [[j, 'j'], [hh, 'h'], [mm, 'min']]; };

export function mountHome(root) {
  const host = h('div', {}), view = h('div', { class: 'home' }, host);
  root.append(view);
  // Fond : un ciel de points discrets qui tourne lentement.
  const stage = new Stage(host, { r: 22, th: 1.15, ph: 0.4, spin: 0.02, maxFit: 2.3 });
  if (stage.ok) {
    stage.points(Array.from({ length: 1500 }, () => [rnd(-18, 18), rnd(-18, 18), rnd(-10, 10)]), { color: '#8b8ba0', size: 0.055, opacity: 0.55 });
    stage.points(Array.from({ length: 160 }, () => [rnd(-18, 18), rnd(-18, 18), rnd(-10, 10)]), { color: '#ffffff', size: 0.1, opacity: 0.6 });
  }
  const now = new Date();
  const exams = SUBJECTS.slice().sort((a, b) => a.exam.localeCompare(b.exam));
  const next = exams.find((s) => new Date(s.exam) > now);

  // Prochain partiel : compte à rebours mis à jour chaque demi-minute.
  const count = h('div', { class: 'hero-count num' });
  const tick = () => { const t = next && left(new Date(next.exam), new Date()); count.replaceChildren(...(t ? t.map(([v, u]) => h('span', {}, h('b', {}, String(v).padStart(2, '0')), h('small', {}, u))) : [h('span', {}, h('small', {}, "c'est maintenant"))])); };
  tick(); const timer = setInterval(tick, 30000);
  const hero = next ? h('a', { class: 'card hero', href: '#' + next.id, style: { '--c': next.color } },
    h('div', {}, h('small', { class: 'hero-k' }, 'Prochain partiel'), h('b', { class: 'hero-n' }, next.name), h('span', { class: 'hero-d' }, `${dayLabel(new Date(next.exam))}, ${hm(new Date(next.exam))}`)), count)
    : h('div', { class: 'card hero' }, h('div', {}, h('small', { class: 'hero-k' }, 'Partiels'), h('b', { class: 'hero-n' }, 'Tous les partiels sont passés')));

  const cards = SUBJECTS.map((s) => {
    const d = new Date(s.exam), n = daysUntil(d, now);
    const qcm = s.chapters.filter((c) => bestScore(c.id)).length;
    const sues = Object.values(store.get('flash:' + s.id, {}) || {}).filter((v) => v >= 2).length;
    const go = (e) => { if (!e.target.closest('a')) location.hash = s.id; };
    const link = (href, t) => h('a', { href }, t);
    return h('article', { class: 'card subj', style: { '--c': s.color }, onclick: go },
      (EMBLEM[s.id] || EMBLEM.gr)(),
      h('div', { class: 'subj-b' },
        h('div', { class: 'subj-h' }, h('h2', {}, h('a', { href: '#' + s.id }, s.name)), h('span', { class: 'subj-j' + (s.id === next?.id ? ' next' : '') }, jLabel(n))),
        h('p', { class: 'subj-d' }, `${dayLabel(d)}, ${hm(d)}`),
        h('div', { class: 'subj-s num' }, h('span', {}, `${s.chapters.length} chapitres`), h('span', {}, `QCM ${qcm}/${s.chapters.length}`), sues ? h('span', {}, `${sues} carte${sues > 1 ? 's' : ''} sue${sues > 1 ? 's' : ''}`) : null),
        h('div', { class: 'subj-l' }, link('#' + s.chapters[0].id, 'Cours'), link(`#${s.id}-flash`, 'Flashcards'), link(`#${s.id}-qcm`, 'QCM'), dsOf(s.id).length ? link(`#${s.id}-sujets`, 'Sujets') : null)));
  });

  const nextId = next?.id;
  const examCard = h('div', { class: 'card rail-card' }, h('h2', {}, 'Calendrier des partiels'), exams.map((s) => {
    const d = new Date(s.exam);
    return h('a', { class: 'exam' + (s.id === nextId ? ' next' : ''), href: '#' + s.id, style: { '--c': s.color } },
      h('span', { class: 'bar' }), h('span', {}, h('b', {}, s.name), h('small', {}, `${dayLabel(d)}, ${hm(d)}`)), h('span', { class: 'j' }, jLabel(daysUntil(d, now))));
  }));
  const evCard = h('div', { class: 'card rail-card' }, h('h2', {}, 'Prochains créneaux'), h('div', { class: 'none', style: { color: 'var(--dim)' } }, 'Chargement…'));
  view.append(h('div', { class: 'home-ui' },
    h('div', { class: 'home-main' },
      h('header', { class: 'home-title' }, h('h1', {}, 'Atlas ING2'), h('p', {}, 'Semestre 3 · tes quatre matières, du cours au partiel.')),
      hero,
      h('div', { class: 'subjs' }, cards)),
    h('div', { class: 'home-rail' }, examCard, evCard)));

  upcoming(5).then((list) => {
    const today = paris(now).key;
    evCard.replaceChildren(h('h2', {}, 'Prochains créneaux'),
      ...(list.length ? list.map((e) => h('div', { class: 'ev' },
        h('time', {}, (paris(e.start).key === today ? 'auj.' : new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', timeZone: 'Europe/Paris' }).format(e.start).replace('.', '')) + ' ' + hm(e.start)),
        h('span', {}, evTitle(e), h('small', {}, evMeta(e))))) : [h('div', { style: { color: 'var(--dim)', fontSize: '13px' } }, "Plus rien dans l'emploi du temps exporté.")]),
      h('div', { style: { marginTop: '12px' } }, h('a', { class: 'btn', href: '#planning' }, 'Ouvrir le planning')));
  }).catch(() => { evCard.replaceChildren(h('h2', {}, 'Prochains créneaux'), h('div', { style: { color: 'var(--dim)' } }, "L'emploi du temps n'a pas pu être chargé.")); });

  return () => { clearInterval(timer); stage.dispose(); };
}

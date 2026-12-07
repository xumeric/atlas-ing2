// Accueil : l'univers des matières en fond, les partiels et les prochains créneaux par-dessus.
import { Stage, rnd } from './engine.js';
import { h, hm, dayLabel, daysUntil, jLabel, paris } from './ui.js';
import { SUBJECTS } from './data/subjects.js';
import { upcoming, evTitle, evMeta } from './planning.js';

const CENTERS = { em: [-4.6, 2.6, 1.2], elec: [3.4, 3.6, -1.2], an: [-2.6, -3.8, -1.4], gr: [4.6, -2.4, 1.4] };
const gauss = () => { let s = 0; for (let i = 0; i < 4; i++) s += Math.random(); return (s - 2) * 1.1; };

export function mountHome(root) {
  const host = h('div', {}), view = h('div', { class: 'home' }, host);
  root.append(view);
  const stage = new Stage(host, { r: 22, th: 1.15, ph: 0.4, spin: 0.035, maxFit: 2.3 });
  const now = new Date();
  if (stage.ok) {
    stage.points(Array.from({ length: 1400 }, () => [rnd(-16, 16), rnd(-16, 16), rnd(-9, 9)]), { color: '#8b8ba0', size: 0.06, opacity: 0.7 });
    for (const s of SUBJECTS) {
      const c = CENTERS[s.id], pts = [];
      s.chapters.forEach((ch, i) => {
        const a = 2.4 * i, o = [c[0] + 1.5 * Math.cos(a), c[1] + 1.5 * Math.sin(a), c[2] + 0.9 * Math.sin(1.7 * i)];
        for (let k = 0; k < 230; k++) pts.push([o[0] + 0.55 * gauss(), o[1] + 0.55 * gauss(), o[2] + 0.55 * gauss()]);
      });
      for (let k = 0; k < 500; k++) pts.push([c[0] + 1.5 * gauss(), c[1] + 1.5 * gauss(), c[2] + 1.1 * gauss()]);
      stage.points(pts, { color: s.color, size: 0.13, opacity: 0.85 });
      stage.points(pts.filter((_, k) => k % 9 === 0), { color: '#ffffff', size: 0.2, opacity: 0.7 });
      const d = daysUntil(new Date(s.exam), now);
      const L = stage.label(`<b>${s.short}</b><small>${jLabel(d)} · ${s.chapters.length} chapitres</small>`, [c[0], c[1], c[2] + 2.6], { cls: 'ulabel' });
      L.el.style.setProperty('--c', s.color);
      L.el.addEventListener('click', () => { location.hash = s.id; });
    }
  }

  const exams = SUBJECTS.slice().sort((a, b) => a.exam.localeCompare(b.exam));
  const nextId = exams.find((s) => new Date(s.exam) > now)?.id;
  const examCard = h('div', { class: 'card rail-card' }, h('h2', {}, 'Partiels'), exams.map((s) => {
    const d = new Date(s.exam);
    return h('a', { class: 'exam' + (s.id === nextId ? ' next' : ''), href: '#' + s.id, style: { '--c': s.color } },
      h('span', { class: 'bar' }), h('span', {}, h('b', {}, s.name), h('small', {}, `${dayLabel(d)}, ${hm(d)}`)), h('span', { class: 'j' }, jLabel(daysUntil(d, now))));
  }));
  const evCard = h('div', { class: 'card rail-card' }, h('h2', {}, 'Prochains créneaux'), h('div', { class: 'none', style: { color: 'var(--dim)' } }, 'Chargement…'));
  view.append(h('div', { class: 'home-ui' },
    h('div', { class: 'home-title' }, h('h1', {}, 'Atlas ING2'), h('p', {}, 'Tes quatre matières du semestre 3, en figures que tu fais tourner. Chaque nuage est une matière : clique dessus pour y entrer.'), h('div', { class: 'home-spacer' })),
    h('div', { class: 'home-rail' }, examCard, evCard)));

  upcoming(5).then((list) => {
    const today = paris(now).key;
    evCard.replaceChildren(h('h2', {}, 'Prochains créneaux'),
      ...(list.length ? list.map((e) => h('div', { class: 'ev' },
        h('time', {}, (paris(e.start).key === today ? 'auj.' : new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', timeZone: 'Europe/Paris' }).format(e.start).replace('.', '')) + ' ' + hm(e.start)),
        h('span', {}, evTitle(e), h('small', {}, evMeta(e))))) : [h('div', { style: { color: 'var(--dim)', fontSize: '13px' } }, "Plus rien dans l'emploi du temps exporté.")]),
      h('div', { style: { marginTop: '12px' } }, h('a', { class: 'btn', href: '#planning' }, 'Ouvrir le planning')));
  }).catch(() => { evCard.replaceChildren(h('h2', {}, 'Prochains créneaux'), h('div', { style: { color: 'var(--dim)' } }, "L'emploi du temps n'a pas pu être chargé.")); });

  return () => stage.dispose();
}

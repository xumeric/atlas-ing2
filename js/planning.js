// Emploi du temps : vue semaine (grand écran) et liste par jour (petit écran).
import { h, paris, hm, dayLabel, daysUntil, jLabel } from './ui.js';
import { SUBJECTS } from './data/subjects.js';

let _edt;
export async function loadEdt() {
  if (!_edt) {
    const raw = await (await fetch('data/edt.json')).json();
    _edt = raw.map((e) => {
      const allDay = e.s.length === 10, s = new Date(allDay ? e.s + 'T00:00:00Z' : e.s), en = new Date(allDay ? e.e + 'T00:00:00Z' : e.e);
      const sub = SUBJECTS.find((x) => e.m.includes(x.icsName));
      return { ...e, start: s, end: en, allDay, key: allDay ? e.s : paris(s).key, sub, exam: e.t === 'EVALUATION' };
    });
  }
  return _edt;
}

const TYPES = { 'CRS-TD': 'TD', 'CRS-CM': 'Cours magistral', 'CRS-TP': 'TP', 'CRS-TD-CV': 'TD en visio', 'CRS-CM-CV': 'Cours en visio', ELEARNING: 'E-learning', EVALUATION: 'Partiel', 'EVENEMENTS-CV': 'Visio', EVENEMENTS: 'Événement', CRS: 'Séance', 'CRS-ATLIER': 'Atelier' };
export const evTitle = (e) => (e.exam ? 'Partiel · ' : '') + e.m.replace('Anglais : Professional and business English', 'Anglais').replace("Projet d'Étude et d'Exploration", 'Projet PEE');
export const evMeta = (e) => [e.exam ? null : TYPES[e.t] || e.t, e.memo && !e.exam ? e.memo : null, e.r?.length ? e.r.join(', ') : e.exam && e.nr ? 'salle affichée sur Hyperplanning' : null].filter(Boolean).join(' · ');
const color = (e) => e.sub?.color || '#8b8b98';

const DAY = 864e5, H0 = 8, H1 = 20, HH = 46;
const keyOf = (d) => d.toISOString().slice(0, 10);
const mondayOf = (key) => { const d = new Date(key + 'T00:00:00Z'); return new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * DAY); };

export async function mountPlanning(root) {
  const edt = await loadEdt(), now = new Date(), todayKey = paris(now).key;
  const head = h('div', { class: 'plan-head' }), body = h('div', { class: 'scroll' });
  root.append(head, body);
  let monday = mondayOf(todayKey);
  const firstExam = edt.find((e) => e.exam && e.end > now);

  const render = () => {
    const days = Array.from({ length: 6 }, (_, i) => new Date(monday.getTime() + i * DAY));
    const byDay = days.map((d) => edt.filter((e) => e.key === keyOf(d)));
    const nDays = byDay[5].length ? 6 : 5;
    const fmtD = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
    head.replaceChildren(
      h('h1', {}, `Semaine du ${fmtD.format(monday)}`),
      h('div', { class: 'plan-nav' },
        h('button', { class: 'btn', type: 'button', 'aria-label': 'Semaine précédente', onclick: () => { monday = new Date(monday.getTime() - 7 * DAY); render(); } }, '‹'),
        h('button', { class: 'btn', type: 'button', onclick: () => { monday = mondayOf(todayKey); render(); } }, "Aujourd'hui"),
        h('button', { class: 'btn', type: 'button', 'aria-label': 'Semaine suivante', onclick: () => { monday = new Date(monday.getTime() + 7 * DAY); render(); } }, '›'),
        firstExam ? h('button', { class: 'btn', type: 'button', onclick: () => { monday = mondayOf(firstExam.key); render(); } }, 'Semaine des partiels') : null));

    // --- Grille ---
    const week = h('div', { class: 'week', style: { '--days': nDays, '--hh': HH + 'px' } });
    week.append(h('div', { class: 'dh' }));
    const wd = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: 'UTC' });
    for (let i = 0; i < nDays; i++) week.append(h('div', { class: 'dh' + (keyOf(days[i]) === todayKey ? ' today' : '') }, wd.format(days[i]).replace('.', ''), h('b', {}, String(days[i].getUTCDate()))));
    const hours = h('div', { class: 'hours', style: { height: (H1 - H0) * HH + 'px' } });
    for (let hr = H0; hr <= H1; hr++) hours.append(h('span', { style: { top: (hr - H0) * HH + 'px' } }, hr + 'h'));
    week.append(hours);
    for (let i = 0; i < nDays; i++) {
      const col = h('div', { class: 'day', style: { height: (H1 - H0) * HH + 'px' } });
      const timed = byDay[i].filter((e) => !e.allDay).sort((a, b) => a.start - b.start);
      byDay[i].filter((e) => e.allDay).forEach((e) => col.append(h('div', { class: 'allday' }, e.m)));
      // colonnes pour les créneaux qui se chevauchent
      const lanes = [];
      timed.forEach((e) => { let l = lanes.findIndex((end) => end <= e.start); if (l < 0) { l = lanes.length; lanes.push(0); } lanes[l] = e.end; e._lane = l; });
      timed.forEach((e) => {
        const a = paris(e.start), b = paris(e.end), top = (a.hh + a.mm / 60 - H0) * HH, hgt = Math.max(22, (b.hh + b.mm / 60 - a.hh - a.mm / 60) * HH - 2);
        const overl = timed.filter((o) => o.start < e.end && o.end > e.start), nl = Math.max(...overl.map((o) => o._lane)) + 1;
        const el = h(e.exam && e.sub ? 'a' : 'div', { class: 'evt' + (e.exam ? ' is-exam' : '') + (e.end < now ? ' past' : ''), href: e.exam && e.sub ? '#' + e.sub.id : null, title: `${evTitle(e)} · ${hm(e.start)}–${hm(e.end)}${evMeta(e) ? ' · ' + evMeta(e) : ''}`,
          style: { top: top + 'px', height: hgt + 'px', '--c': color(e), left: `calc(${100 * e._lane / nl}% + 3px)`, right: `calc(${100 * (nl - e._lane - 1) / nl}% + 3px)` } },
          h('b', {}, evTitle(e)), h('small', {}, `${hm(e.start)}–${hm(e.end)}`), hgt > 58 ? h('small', {}, evMeta(e)) : null);
        col.append(el);
      });
      if (keyOf(days[i]) === todayKey) { const p = paris(now), y = (p.hh + p.mm / 60 - H0) * HH; if (y > 0 && y < (H1 - H0) * HH) col.append(h('div', { class: 'nowline', style: { top: y + 'px' } })); }
      week.append(col);
    }

    // --- Liste (petit écran) ---
    const agenda = h('div', { class: 'agenda' });
    days.slice(0, nDays).forEach((d, i) => {
      agenda.append(h('h2', { class: keyOf(d) === todayKey ? 'today' : '' }, dayLabel(new Date(d.getTime() + 12 * 36e5)) + (keyOf(d) === todayKey ? " · aujourd'hui" : '')));
      if (!byDay[i].length) agenda.append(h('div', { class: 'none' }, 'Rien de prévu.'));
      byDay[i].slice().sort((a, b) => a.start - b.start).forEach((e) => agenda.append(h('div', { class: 'ev', style: { '--c': color(e) } },
        h('time', {}, e.allDay ? 'Journée' : `${hm(e.start)}–${hm(e.end)}`), h('i', {}), h('span', {}, evTitle(e), h('small', {}, evMeta(e))))));
    });
    body.replaceChildren(week, agenda);
  };
  render();
}

/** Prochains créneaux à partir de maintenant. */
export async function upcoming(n = 5) {
  const edt = await loadEdt(), now = new Date();
  return edt.filter((e) => !e.allDay && e.end > now).slice(0, n);
}
export { daysUntil, jLabel };

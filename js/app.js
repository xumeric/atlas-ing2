// Navigation (par ancre), barre latérale, pages matière et chapitre.
import { h, rich, tex, hm, dayLabel, daysUntil, jLabel, store, pinchZoom, motion } from './ui.js';
import { SUBJECTS, bySubject, byChapter, EDT_EXPORT, VIDEOS } from './data/subjects.js';
import { scenesFor } from './scenes/index.js';
import { mountLab } from './lab.js';
import { mountQuiz, bestScore } from './qcm.js';
import { mountPlanning } from './planning.js';
import { mountHome } from './home.js';
import { CAHIERS } from './data/cahiers.js';
import { CHAPTER_EXOS, SUBJECT_DOCS } from './data/exos.js';
import { mountReader } from './reader.js';
import { mountCahier } from './cahier.js';
import { mountAtelier, ATELIER } from './atelier.js';
import { dsOf, CLES } from './data/ds.js';
import { mountDS } from './ds.js';
import { mountFlash } from './flash.js';
import { loadContent, mountErrors, mountSearch, mountFiche, registerSW } from './revise.js';
import { qcmErrors } from './qcm.js';

const side = document.getElementById('side'), main = document.getElementById('main');
let cleanup = null;
registerSW();

// ---- Route ----------------------------------------------------------------
function parse() {
  const hsh = location.hash.replace(/^#/, '');
  if (!hsh || hsh === 'accueil') return { view: 'home' };
  if (hsh === 'planning') return { view: 'planning' };
  if (hsh === 'recherche') return { view: 'search' };
  if (hsh === 'erreurs') return { view: 'errors' };
  const mfi = hsh.match(/^([a-z]+)-fiche$/);
  if (mfi && bySubject[mfi[1]]?.ready) return { view: 'fiche', sub: bySubject[mfi[1]] };
  if (bySubject[hsh]) return { view: 'subject', sub: bySubject[hsh] };
  if (hsh === 'em-atelier') return { view: 'atelier', sub: bySubject.em };
  const ms = hsh.match(/^([a-z]+)-sujets$/);
  if (ms && bySubject[ms[1]] && dsOf(ms[1]).length) return { view: 'sujets', sub: bySubject[ms[1]] };
  const mf = hsh.match(/^([a-z]+)-flash$/);
  if (mf && bySubject[mf[1]]?.ready) return { view: 'flash', sub: bySubject[mf[1]] };
  const mt = hsh.match(/^([a-z]+)-td$/);
  if (mt && bySubject[mt[1]] && tdOf(bySubject[mt[1]]).length) return { view: 'td', sub: bySubject[mt[1]] };
  const mq = hsh.match(/^([a-z]+)-(qcm|docs|plan)$/);
  if (mq && bySubject[mq[1]] && mq[2] === 'qcm') return { view: 'allquiz', sub: bySubject[mq[1]] };
  if (mq && SUBJECT_DOCS[mq[1]] && mq[2] === 'docs') return { view: 'docs', sub: bySubject[mq[1]] };
  if (mq && CAHIERS[hsh]) return { view: 'plan', sub: bySubject[mq[1]], key: hsh };
  const m = hsh.match(/^([a-z]+-\d+)(?:-(resume|cahier|exos|ds|atelier|qcm))?$/);
  if (m && byChapter[m[1]] && byChapter[m[1]].subject.ready) return { view: 'chapter', ch: byChapter[m[1]], sub: byChapter[m[1]].subject, tab: m[2] || 'schemas' };
  return { view: 'home' };
}

// Menu latéral masquable : caché, il réapparaît au survol (ou au toucher) du bord gauche.
const sideOff = () => document.body.classList.contains('side-off');
let lastRoute = null, touchNav = false;
function setSide(off) {
  document.body.classList.toggle('side-off', off);
  document.body.classList.remove('peek');
  store.set('side:off', off);
  if (lastRoute) renderSide(lastRoute);
  requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
}
{
  document.body.classList.toggle('side-off', !!store.get('side:off', false));
  const hot = h('button', { type: 'button', id: 'side-hot', 'aria-label': 'Afficher le menu', title: 'Afficher le menu' }, h('span', {}));
  document.body.append(hot);
  const peek = (on) => document.body.classList.toggle('peek', on && sideOff());
  hot.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') peek(true); });
  hot.addEventListener('click', () => peek(true));
  hot.addEventListener('focus', () => peek(true));
  const sideEl = document.getElementById('side');
  sideEl.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && e.clientX > sideEl.getBoundingClientRect().right - 2) peek(false); });
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && document.body.classList.contains('peek') && e.clientX > sideEl.getBoundingClientRect().right + 24) peek(false); });
  sideEl.addEventListener('pointerdown', (e) => { touchNav = e.pointerType !== 'mouse'; });
  document.getElementById('main').addEventListener('pointerdown', () => peek(false));
  addEventListener('hashchange', () => { if (touchNav) peek(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') peek(false); });
}

function renderSide(route) {
  lastRoute = route;
  const now = new Date(), pill = (on) => (on ? h('span', { class: 'pillbg' }) : null), nErr = Object.keys(qcmErrors()).length;
  const inv = (c) => '#' + c.slice(1).match(/../g).map((x) => (255 - parseInt(x, 16)).toString(16).padStart(2, '0')).join('');
  const kids = [
    h('div', { class: 'brand' }, h('div', {}, h('b', {}, 'Atlas ING2'), h('span', {}, 'Semestre 3 · révisions')),
      h('button', { type: 'button', class: 'side-tog', 'aria-pressed': String(sideOff()), title: sideOff() ? 'Garder le menu affiché' : 'Masquer le menu (il revient quand tu passes la souris sur le bord gauche)', 'aria-label': sideOff() ? 'Garder le menu affiché' : 'Masquer le menu', onclick: () => setSide(!sideOff()) },
        h('span', { class: 'side-ico' + (sideOff() ? ' pin' : '') }))),
    h('a', { class: 'nav' + (route.view === 'home' ? ' on' : ''), href: '#accueil' }, h('span', { class: 'lbl' }, 'Accueil'), pill(route.view === 'home')),
    h('a', { class: 'nav' + (route.view === 'planning' ? ' on' : ''), href: '#planning' }, h('span', { class: 'lbl' }, 'Planning'), pill(route.view === 'planning')),
    h('a', { class: 'nav' + (route.view === 'search' ? ' on' : ''), href: '#recherche', title: 'Raccourci : touche /' }, h('span', { class: 'lbl' }, 'Rechercher'), pill(route.view === 'search')),
    h('a', { class: 'nav' + (route.view === 'errors' ? ' on' : ''), href: '#erreurs' }, h('span', { class: 'lbl' }, 'Mes erreurs'), nErr ? h('span', { class: 'j' }, String(nErr)) : null, pill(route.view === 'errors')),
    h('div', { class: 'side-h' }, 'Matières'),
  ];
  for (const s of SUBJECTS) {
    const open = route.sub === s;
    const onS = open && route.view === 'subject';
    kids.push(h('a', { class: 'nav' + (onS ? ' on' : ''), href: '#' + s.id, style: { '--c': onS ? inv(s.color) : s.color } },
      h('span', { class: 'dot' }), h('span', { class: 'lbl' }, s.short), jLabel(daysUntil(new Date(s.exam), now)) ? h('span', { class: 'j' }, jLabel(daysUntil(new Date(s.exam), now))) : null, pill(onS)));
    if (open && s.ready) {
      s.chapters.forEach((c, i) => kids.push(h('a', { class: 'nav sub' + (route.ch?.id === c.id ? ' on' : ''), href: '#' + c.id, title: c.title }, h('span', { class: 'n' }, c.num.match(/\d+/)?.[0] ?? String(i)), h('span', { class: 'lbl' }, c.title), pill(route.ch?.id === c.id))));
      kids.push(h('a', { class: 'nav sub' + (route.view === 'allquiz' ? ' on' : ''), href: `#${s.id}-qcm` }, h('span', { class: 'n' }, '?'), h('span', { class: 'lbl' }, 'QCM de toute la matière'), pill(route.view === 'allquiz')));
      kids.push(h('a', { class: 'nav sub' + (route.view === 'flash' ? ' on' : ''), href: `#${s.id}-flash` }, h('span', { class: 'n' }, '▤'), h('span', { class: 'lbl' }, 'Flashcards formules'), pill(route.view === 'flash')));
      kids.push(h('a', { class: 'nav sub' + (route.view === 'fiche' ? ' on' : ''), href: `#${s.id}-fiche` }, h('span', { class: 'n' }, '★'), h('span', { class: 'lbl' }, 'Fiche veille de partiel'), pill(route.view === 'fiche')));
      if (tdOf(s).length) kids.push(h('a', { class: 'nav sub' + (route.view === 'td' ? ' on' : ''), href: `#${s.id}-td` }, h('span', { class: 'n' }, '▦'), h('span', { class: 'lbl' }, 'Tous les TD'), pill(route.view === 'td')));
      if (SUBJECT_DOCS[s.id]) kids.push(h('a', { class: 'nav sub' + (route.view === 'docs' ? ' on' : ''), href: `#${s.id}-docs` }, h('span', { class: 'n' }, '≡'), h('span', { class: 'lbl' }, s.id === 'elec' ? 'Annales et révisions' : s.id === 'gr' ? 'Annales corrigées' : 'Tous les exercices'), pill(route.view === 'docs')));
      if (dsOf(s.id).length) kids.push(h('a', { class: 'nav sub' + (route.view === 'sujets' ? ' on' : ''), href: `#${s.id}-sujets` }, h('span', { class: 'n' }, '∑'), h('span', { class: 'lbl' }, 'Sujets de synthèse'), pill(route.view === 'sujets')));
      if (s.id === 'em') kids.push(h('a', { class: 'nav sub' + (route.view === 'atelier' ? ' on' : ''), href: '#em-atelier' }, h('span', { class: 'n' }, '◎'), h('span', { class: 'lbl' }, 'Atelier'), pill(route.view === 'atelier')));
      for (const l of s.links || []) if (l.u[0] !== '#') kids.push(h('a', { class: 'nav sub', href: l.u, target: '_blank', rel: 'noopener', title: 'Ouvre une autre page, dans un nouvel onglet' }, h('span', { class: 'n' }, '↗'), h('span', { class: 'lbl' }, l.t.replace(/ · Électromagnétisme$| Électromagnétisme$/, ''))));
    }
  }
  kids.push(h('div', { class: 'side-foot' }, `Emploi du temps : export Hyperplanning du ${new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' }).format(new Date(EDT_EXPORT))}.`));
  side.replaceChildren(...kids);
  side.querySelector('.nav.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

const examLine = (s) => { const d = new Date(s.exam); return `Partiel ${dayLabel(d)} à ${hm(d)}`; };
const scoreChip = (key) => { const b = bestScore(key); return b ? h('span', { class: 'chip acc num' }, `meilleur ${b.best}/${b.total}`) : null; };

// ---- Page matière ---------------------------------------------------------
async function viewSubject(root, s) {
  const data = s.ready ? await loadContent(s.id) : null, now = new Date();
  const pad = h('div', { class: 'pad' }), col = h('div', { class: 'col' });
  root.append(h('div', { class: 'scroll' }, pad));
  pad.append(col);
  col.append(h('div', { class: 'sub-head' },
    h('div', { class: 'eyebrow' }, h('span', { class: 'dot' }), ...(new Date(s.exam) > now || jLabel(daysUntil(new Date(s.exam), now)) ? [examLine(s), h('span', { class: 'chip sun num' }, jLabel(daysUntil(new Date(s.exam), now)))] : [`${s.chapters.length} chapitres`])),
    h('h1', {}, s.name), h('p', {}, 'Au programme : ' + s.program.charAt(0).toLowerCase() + s.program.slice(1) + '.')));
  if (s.ready) col.append(h('div', { class: 'sub-actions' }, h('a', { class: 'btn solid', href: `#${s.id}-qcm` }, 'QCM de toute la matière'), h('a', { class: 'btn', href: `#${s.id}-flash` }, 'Flashcards formules'), h('a', { class: 'btn', href: `#${s.id}-fiche` }, 'Fiche veille de partiel'), SUBJECT_DOCS[s.id] ? h('a', { class: 'btn', href: `#${s.id}-docs` }, s.id === 'elec' ? 'Annales et révisions' : s.id === 'gr' ? 'Annales corrigées' : 'Tous les exercices') : null, h('a', { class: 'btn', href: '#' + s.chapters[0].id }, 'Commencer par le ' + s.chapters[0].num.toLowerCase())));
  else col.append(h('p', { class: 'note' }, "Les schémas interactifs et les QCM intégrés de cette matière arrivent dans la prochaine version du site. En attendant, tes cahiers et tes pages d'entraînement sont rassemblés ici."));
  col.append(h('h2', { class: 'sec-h' }, 'Chapitres'));
  col.append(h('div', { class: 'rows' }, s.chapters.map((c) => {
    const nS = s.ready ? scenesFor(c.id).length : 0, nQ = data?.[c.id]?.qcm?.length || 0;
    const bits = [nS ? `${nS} schéma${nS > 1 ? 's' : ''}` : null, data?.[c.id]?.resume ? 'résumé' : null, CAHIERS[c.id] ? 'cahier' : null, CHAPTER_EXOS[c.id] ? 'exos' : null, nQ ? `${nQ} questions` : null, c.exam ? 'au programme du partiel' : null].filter(Boolean);
    const sub = bits.length ? bits.join(' · ') : null;
    const title = s.ready ? h('a', { href: '#' + c.id, style: { textDecoration: 'none' } }, c.title) : c.title;
    return h('div', { class: 'row' }, h('span', { class: 'n' }, c.num), h('span', { class: 't' }, title, sub ? h('small', {}, sub) : null),
      h('span', { class: 'r' }, scoreChip(c.id), CAHIERS[c.id] ? h('a', { class: 'btn', href: `#${c.id}-cahier` }, 'Cahier') : null, s.ready ? h('a', { class: 'btn', href: '#' + c.id }, 'Ouvrir') : null));
  })));
  if (s.links.length) {
    col.append(h('h2', { class: 'sec-h' }, 'Déjà dans ton espace'));
    col.append(h('div', { class: 'rows' }, s.links.map((l) => (l.u[0] === '#'
      ? h('a', { class: 'row', href: l.u }, h('span', { class: 'n' }, l.k), h('span', { class: 't' }, l.t), h('span', { class: 'r' }, 'Lire ici'))
      : h('a', { class: 'row', href: l.u, target: '_blank', rel: 'noopener' }, h('span', { class: 'n' }, l.k), h('span', { class: 't' }, l.t), h('span', { class: 'r' }, '↗'))))));
  }
}

// ---- Page chapitre --------------------------------------------------------
function renderSheet(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.h) out.push(h('h2', { html: rich(b.h) }));
    else if (b.p) out.push(h('p', { html: rich(b.p) }));
    else if (b.f) out.push(h('div', { class: 'fbox' }, h('div', { html: tex(b.f, true) }), b.n ? h('small', { html: rich(b.n) }) : null));
    else if (b.list) out.push(h('ul', {}, b.list.map((x) => h('li', { html: rich(x) }))));
    else if (b.warn) out.push(h('div', { class: 'warn' }, h('b', {}, 'Piège'), h('span', { html: rich(b.warn) })));
    else if (b.def) out.push(h('div', { class: 'defn' }, h('b', {}, 'Définition · ' + b.def), h('span', { html: rich(b.is) })));
    else if (b.method) out.push(h('div', { class: 'method' }, h('b', { html: rich('Méthode · ' + b.method) }), h('ol', {}, b.steps.map((x) => h('li', { html: rich(x) })))));
  }
  return out;
}

const TAB_ORDER = { schemas: 0, resume: 1, cahier: 2, exos: 3, ds: 4, atelier: 5, qcm: 6 };
const subHead = (sub, what, title) => h('header', { class: 'chap-head' }, h('div', { class: 'ttl' }, h('div', { class: 'eyebrow' }, h('span', { class: 'dot' }), h('a', { href: '#' + sub.id, style: { textDecoration: 'none' } }, sub.short), h('span', {}, '· ' + what)), h('h1', { title }, title)));

const SPLIT_ICON = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.5v11" stroke="currentColor" stroke-width="1.4"/></svg>';

async function viewChapter(root, { ch, sub, tab }) {
  const data = (await loadContent(sub.id))?.[ch.id], scenes = scenesFor(ch.id), exos = CHAPTER_EXOS[ch.id], cah = CAHIERS[ch.id], ds = dsOf(ch.id);
  const T = [scenes.length ? ['schemas', 'Schémas'] : null, data?.resume ? ['resume', 'Résumé'] : null, cah ? ['cahier', 'Cahier'] : null, exos ? ['exos', 'Exos'] : null, ds.length ? ['ds', 'DS'] : null, ATELIER[ch.id] ? ['atelier', 'Atelier'] : null, data?.qcm?.length ? ['qcm', 'QCM'] : null].filter(Boolean);
  if (!T.some((t) => t[0] === tab)) tab = T[0]?.[0];
  const href = (id) => '#' + (id === 'schemas' ? ch.id : `${ch.id}-${id}`);
  const head = subHead(sub, ch.num, ch.title);
  const split = T.length > 1 && !!store.get('split', false);
  if (T.length > 1) head.append(
    h('nav', { class: 'tabs', 'aria-label': 'Contenu du chapitre' }, T.map(([id, label]) => h('a', { href: href(id), class: tab === id ? 'on' : '', 'aria-current': tab === id ? 'page' : null }, h('span', {}, label), tab === id ? h('span', { class: 'pillbg' }) : null))),
    h('button', { type: 'button', class: 'btn split-btn' + (split ? ' on' : ''), 'aria-pressed': String(split), title: split ? 'Revenir à une seule page' : 'Afficher deux pages côte à côte, par exemple le cours et les exos', onclick: () => { store.set('split', !split); go(); } }, h('span', { html: SPLIT_ICON }), h('span', {}, split ? 'Vue simple' : 'Scinder')));
  const body = h('div', { class: 'chap-body' });
  root.append(head, body);
  if (!tab) { body.append(h('div', { class: 'pad' }, h('p', { class: 'note' }, "Ce chapitre n'a pas encore de contenu."))); return null; }

  /** Monte le contenu d'un onglet dans une boîte ; renvoie sa fonction de nettoyage (ou null). */
  const mountTab = async (box, id) => {
    if (id === 'schemas') {
      const lab = h('div', { class: 'lab-host' });
      lab.dataset.chapter = ch.id;
      box.append(lab);
      return mountLab(lab, scenes);
    }
    const pad = h('div', { class: 'pad' }), sc = h('div', { class: 'scroll' }, pad);
    if (id !== 'qcm') sc.dataset.pos = `${ch.id}-${id}`;
    box.append(sc);
    if (id === 'resume') {
      pad.append(h('div', { class: 'col sheet' },
        cah ? h('div', { class: 'card sheet-top' }, h('span', {}, "L'essentiel à savoir par cœur. Le détail est dans ton cahier."), h('a', { class: 'btn', href: href('cahier') }, 'Lire le cahier')) : null,
        VIDEOS[ch.id] ? h('button', { type: 'button', class: 'btn vids-go', onclick: () => pad.querySelector('.vids')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, `▶ Vidéos pour comprendre (${VIDEOS[ch.id].length})`) : null,
        ...renderSheet(data.resume),
        VIDEOS[ch.id] ? h('div', { class: 'vids' }, h('h3', {}, 'Vidéos pour comprendre'), h('p', { class: 'vids-note' }, "Elles s'ouvrent sur YouTube. Les notations peuvent différer de celles de ton cours."), h('div', { class: 'rows' }, VIDEOS[ch.id].map(([t, v, k]) => h('a', { class: 'row', href: 'https://www.youtube.com/watch?v=' + v, target: '_blank', rel: 'noopener' }, h('span', { class: 'n' }, k), h('span', { class: 't' }, t), h('span', { class: 'r' }, '▶ YouTube'))))) : null,
        h('div', { class: 'sub-actions' }, data.qcm?.length ? h('a', { class: 'btn solid', href: href('qcm') }, 'Passer au QCM') : null, exos ? h('a', { class: 'btn', href: href('exos') }, 'Faire les exos') : null, ds.length ? h('a', { class: 'btn', href: href('ds') }, 'Tenter le DS blanc') : null, scenes.length ? h('a', { class: 'btn', href: href('schemas') }, 'Revoir les schémas') : null)));
      return null;
    }
    if (id === 'cahier') return mountCahier(pad, ch.id);
    if (id === 'exos') { mountReader(pad, exos, { key: ch.id, cles: CLES }); return null; }
    if (id === 'ds') return mountDS(pad, ds, { key: ch.id });
    if (id === 'atelier') { pad.classList.add('pad-atelier'); return mountAtelier(pad, ATELIER[ch.id]); }
    mountQuiz(pad, data.qcm, { key: ch.id });
    return null;
  };

  if (!split) return mountTab(body, tab);

  // ---- Vue scindée : l'onglet choisi à gauche, une deuxième page au choix à droite.
  body.classList.add('split');
  const names = Object.fromEntries(T), others = T.map((t) => t[0]).filter((id) => id !== tab);
  const pref = ['schemas', 'resume', 'cahier'].includes(tab) ? ['exos', 'ds', 'qcm', 'atelier', 'cahier', 'resume', 'schemas'] : ['cahier', 'resume', 'schemas', 'exos', 'ds', 'atelier', 'qcm'];
  let right = store.get('split:right');
  if (!others.includes(right)) right = pref.find((id) => others.includes(id));
  const boxA = h('div', { class: 'pane-box' }), boxB = h('div', { class: 'pane-box' }), barB = h('div', { class: 'pane-bar' });
  const A = h('div', { class: 'pane' }, h('div', { class: 'pane-bar' }, h('span', { class: 'pane-name' }, names[tab]), h('span', { class: 'pane-hint' }, 'se change avec les onglets du haut')), boxA);
  const B = h('div', { class: 'pane' }, barB, boxB);
  const grip = h('div', { class: 'grip', role: 'separator', 'aria-label': 'Largeur des deux pages', title: 'Glisse pour régler la largeur. Double-clic : moitié-moitié.' });
  body.append(A, grip, B);
  const size = (r) => { A.style.flex = `${r} 1 0`; B.style.flex = `${1 - r} 1 0`; };
  let ratio = Math.min(0.75, Math.max(0.25, store.get('split:ratio', 0.5)));
  size(ratio);
  grip.addEventListener('pointerdown', (e) => {
    grip.setPointerCapture(e.pointerId); body.classList.add('dragging');
    const move = (ev) => {
      const r = body.getBoundingClientRect(), col = getComputedStyle(body).flexDirection === 'column';
      ratio = Math.min(0.75, Math.max(0.25, col ? (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width));
      size(ratio);
    };
    const up = () => { grip.removeEventListener('pointermove', move); body.classList.remove('dragging'); store.set('split:ratio', ratio); };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', up, { once: true });
    grip.addEventListener('pointercancel', up, { once: true });
  });
  grip.addEventListener('dblclick', () => { ratio = 0.5; size(ratio); store.set('split:ratio', ratio); });

  let cleanB = null, turn = 0;
  const setRight = async (id) => {
    const mine = ++turn;
    for (const el of boxB.querySelectorAll('.scroll')) savePos(el);
    cleanB?.(); cleanB = null;
    right = id; store.set('split:right', id);
    barB.replaceChildren(
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Page affichée à droite' }, others.map((o) => h('button', { type: 'button', class: o === id ? 'on' : '', 'aria-pressed': String(o === id), onclick: () => { if (o !== right) setRight(o); } }, names[o]))),
      h('button', { type: 'button', class: 'pane-x', 'aria-label': 'Fermer la page de droite', title: 'Revenir à une seule page', onclick: () => { store.set('split', false); go(); } }, '×'));
    boxB.replaceChildren();
    const c = await mountTab(boxB, id);
    if (mine !== turn) { c?.(); return; }
    cleanB = c;
    trackScroll(boxB);
    motion(boxB);
  };
  const cleanA = await mountTab(boxA, tab);
  await setRight(right);
  return () => { turn++; cleanA?.(); cleanB?.(); };
}

async function viewAtelier(root, sub) {
  const pad = h('div', { class: 'pad pad-atelier' });
  root.append(subHead(sub, 'simulateurs', 'Atelier'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad)));
  return mountAtelier(pad);
}

/** Tous les TD d'une matière, sans doublon, avec le chapitre d'origine. */
function tdOf(sub) {
  const seen = new Set(), out = [];
  for (const c of sub.chapters || []) for (const it of CHAPTER_EXOS[c.id] || []) {
    const k = it.src.join(':');
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ k, it, t: /^(Exercices|Stokes|Préparation)/.test(it.t) ? `${c.num} · ${it.t}` : it.t.replace(' · calculs directs', '') });
  }
  return out;
}
function viewTD(root, sub) {
  const all = tdOf(sub), pad = h('div', { class: 'pad' }), bar = h('div', { class: 'td-bar' }), list = h('div', { class: 'td-list' });
  let sel = new Set((store.get('td:' + sub.id) || []).filter((k) => all.some((x) => x.k === k)));
  if (!sel.size) sel = new Set([all[0].k]);
  const draw = () => {
    store.set('td:' + sub.id, [...sel]);
    bar.replaceChildren(
      h('div', { class: 'rd-picks', role: 'group', 'aria-label': 'TD à afficher' }, all.map((x) => h('button', { type: 'button', class: 'pick' + (sel.has(x.k) ? ' on' : ''), 'aria-pressed': String(sel.has(x.k)), onclick: () => { sel.has(x.k) ? sel.delete(x.k) : sel.add(x.k); draw(); } }, x.t))),
      h('div', { class: 'td-tools' },
        h('span', { class: 'num' }, `${sel.size} sur ${all.length} affiché${sel.size > 1 ? 's' : ''}`),
        h('button', { type: 'button', class: 'btn', onclick: () => { sel = new Set(all.map((x) => x.k)); draw(); } }, 'Tout'),
        h('button', { type: 'button', class: 'btn', onclick: () => { sel = new Set(); draw(); } }, 'Aucun')));
    const shown = all.filter((x) => sel.has(x.k));
    list.replaceChildren(...(shown.length ? shown.map((x) => { const box = h('section', { class: 'td-one' }, h('h2', {}, x.t)); mountReader(box, [x.it], { key: 'td-' + x.k, cles: CLES }); return box; })
      : [h('p', { class: 'note' }, 'Choisis un ou plusieurs TD ci-dessus : ils s’affichent à la suite.')]));
  };
  pad.append(bar, list);
  root.append(subHead(sub, 'toute la matière', 'Tous les TD'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad)));
  draw();
}

function viewDocs(root, sub) {
  const pad = h('div', { class: 'pad' });
  root.append(subHead(sub, 'documents du cours', sub.id === 'elec' ? 'Annales et révisions' : sub.id === 'gr' ? 'Annales corrigées' : 'Tous les exercices'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad)));
  mountReader(pad, SUBJECT_DOCS[sub.id], { key: sub.id + '-docs', cles: CLES });
}

// Sujets qui couvrent plusieurs chapitres (partiel blanc, feuilles thématiques) : mêmes outils que l'onglet DS.
function viewSujets(root, sub) {
  const pad = h('div', { class: 'pad' });
  root.append(subHead(sub, 'toute la matière', 'Sujets de synthèse'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad)));
  return mountDS(pad, dsOf(sub.id), { key: sub.id + '-sujets' });
}

async function viewPlan(root, sub, key) {
  const pad = h('div', { class: 'pad' });
  root.append(subHead(sub, 'cahier', CAHIERS[key].title), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad)));
  return mountCahier(pad, key);
}

async function viewAllQuiz(root, sub) {
  const data = await loadContent(sub.id), pad = h('div', { class: 'pad' });
  root.append(subHead(sub, 'tous les chapitres', 'QCM de toute la matière'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad)));
  if (!data) { pad.append(h('p', { class: 'note' }, "Les questions n'ont pas pu être chargées. Recharge la page.")); return; }
  const all = sub.chapters.flatMap((c) => (data[c.id]?.qcm || []).map((q) => ({ ...q, from: c.num, ch: c.id })));
  mountQuiz(pad, all, { key: sub.id + '-all', limit: 20 });
}

// ---- Boucle ---------------------------------------------------------------
let token = 0, last = null, started = false;
// Position de lecture de chaque zone défilante, gardée sur l'appareil.
const tracked = new Set();
const savePos = (el) => { if (el.isConnected && el.dataset.pos) store.set('pos:' + el.dataset.pos, Math.round(el.scrollTop)); };
const saveAll = () => { for (const el of tracked) savePos(el); };
function trackScroll(scope, fallback) {
  for (const sc of scope.querySelectorAll('.scroll')) {
    pinchZoom(sc);
    if (tracked.has(sc)) continue;
    if (!sc.dataset.pos && fallback) sc.dataset.pos = fallback;
    if (!sc.dataset.pos) continue;
    tracked.add(sc);
    const y = store.get('pos:' + sc.dataset.pos, 0);
    if (y > 0) sc.scrollTop = y;
    let t = 0;
    sc.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => savePos(sc), 250); }, { passive: true });
  }
}
addEventListener('pagehide', saveAll);

async function render(route) {
  const mine = ++token;
  saveAll(); tracked.clear();
  cleanup?.(); cleanup = null;
  document.documentElement.style.setProperty('--acc', route.sub?.color || '#8fd0ff');
  renderSide(route);
  const root = h('div', { class: 'view' });
  main.replaceChildren(root);
  let c = null;
  if (route.view === 'home') c = mountHome(root);
  else if (route.view === 'planning') await mountPlanning(root).catch((e) => { console.error(e); root.append(h('div', { class: 'pad' }, h('p', { class: 'note' }, "L'emploi du temps n'a pas pu être chargé. Recharge la page."))); });
  else if (route.view === 'subject') await viewSubject(root, route.sub);
  else if (route.view === 'chapter') c = await viewChapter(root, route);
  else if (route.view === 'allquiz') await viewAllQuiz(root, route.sub);
  else if (route.view === 'td') viewTD(root, route.sub);
  else if (route.view === 'docs') viewDocs(root, route.sub);
  else if (route.view === 'sujets') c = viewSujets(root, route.sub);
  else if (route.view === 'flash') { const pad = h('div', { class: 'pad' }); root.append(subHead(route.sub, 'toute la matière', 'Flashcards : formules à connaître par cœur'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad))); c = await mountFlash(pad, route.sub); }
  else if (route.view === 'atelier') c = await viewAtelier(root, route.sub);
  else if (route.view === 'search') { const pad = h('div', { class: 'pad' }); root.append(h('div', { class: 'scroll' }, pad)); c = mountSearch(pad); }
  else if (route.view === 'errors') { const pad = h('div', { class: 'pad' }); root.append(h('div', { class: 'scroll' }, pad)); await mountErrors(pad); }
  else if (route.view === 'fiche') { const pad = h('div', { class: 'pad' }); root.append(subHead(route.sub, 'toute la matière', 'Fiche veille de partiel'), h('div', { class: 'chap-body' }, h('div', { class: 'scroll' }, pad))); await mountFiche(pad, route.sub, renderSheet); }
  else if (route.view === 'plan') c = await viewPlan(root, route.sub, route.key);
  if (mine !== token) { c?.(); return; }
  cleanup = c;
  // Reprend la lecture là où elle s'était arrêtée (cahier, résumé, exos, DS).
  trackScroll(root, route.view === 'chapter' || route.view === 'allquiz' ? null : location.hash.replace(/^#/, ''));
  motion(root);
  document.title = 'Atlas ING2';
  // Dernière page de travail, proposée sur l'accueil (« Reprendre »).
  const W = { chapter: () => `${route.sub.short} · ${route.ch.num} · ${{ schemas: 'schémas', resume: 'résumé', cahier: 'cahier', exos: 'exos', ds: 'DS', atelier: 'atelier', qcm: 'QCM' }[route.tab] || ''}`, flash: () => `${route.sub.short} · flashcards`, sujets: () => `${route.sub.short} · sujets de synthèse`, docs: () => `${route.sub.short} · annales et exercices`, td: () => `${route.sub.short} · tous les TD`, plan: () => `${route.sub.short} · ${CAHIERS[route.key].title}`, allquiz: () => `${route.sub.short} · QCM de toute la matière`, fiche: () => `${route.sub.short} · fiche veille de partiel` }[route.view];
  if (W) store.set('last', { h: location.hash, t: W() });
}

// Changement de page animé : la pastille glisse, le contenu suit le sens de l'onglet.
async function go() {
  const route = parse(), here = route.view === 'chapter' ? { ch: route.ch.id, tab: TAB_ORDER[route.tab] } : null;
  const dir = here && last && last.ch === here.ch && here.tab !== last.tab ? (here.tab > last.tab ? 'fwd' : 'back') : 'page';
  last = here;
  document.documentElement.dataset.nav = dir;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (started && document.startViewTransition && !calm) {
    try { await document.startViewTransition(() => render(route)).updateCallbackDone; } catch (e) { console.error(e); }
  } else await render(route);
  started = true;
}
addEventListener('hashchange', go);
// Touche / : ouvre la recherche depuis n'importe quelle page.
addEventListener('keydown', (e) => { if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.('input, textarea, select, [contenteditable]')) { e.preventDefault(); location.hash = 'recherche'; } });
go();

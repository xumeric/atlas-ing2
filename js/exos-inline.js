// Blocs « Exos » des cahiers : l'énoncé de chaque exercice cité s'ouvre sur place, la réponse se révèle à la demande.
import { h, rich, tex } from './ui.js';
import { DOCS } from './data/exos.js';
import { AIDES } from './data/aides.js';
import { FORMULES } from './data/aides/elec-d.js';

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

function polyPanel(num, todo) {
  const segs = POLY[num], covers = [];
  const pages = segs.map((s) => slice('elec-poly', s, covers));
  const aide = (AIDES['elec-poly'] || []).find((x) => x.ref === `Exercice ${num}`);
  let shown = false;
  const all = covers.length ? h('button', { type: 'button', class: 'btn exi-all', onclick: () => { shown = !shown; covers.forEach((c) => c.classList.toggle('off', shown)); all.textContent = shown ? 'Remasquer la correction' : 'Afficher toute la correction'; } }, 'Afficher toute la correction') : null;
  const qs = aide?.q || [], mine = todo ? qs.filter((q) => todo.includes(q.n)) : qs, rest = todo ? qs.filter((q) => !todo.includes(q.n)) : [];
  const names = qs.map((q) => q.n);
  const row = (qq) => {
    const out = h('div', { class: 'aid-out' });
    const btns = AID.filter(([k]) => qq[k]).map(([k, label]) => {
      const box = h('div', { class: 'aid-txt ' + k, hidden: true }, h('b', {}, label), h('span', { html: rich(qq[k]) }));
      if (k === 'rep' && qq.fig) box.append(h('figure', { class: 'aid-fig' }, h('div', { class: 'aid-svg', html: schema(qq.fig) }), qq.fig.cap ? h('figcaption', { html: rich(qq.fig.cap) }) : null));
      out.append(box);
      return toggleBtn(label, box);
    });
    return h('div', { class: 'aid-q' }, h('div', { class: 'aid-row' }, qq.n ? h('span', { class: 'aid-n', html: rich(qq.n) }) : null, h('span', { class: 'aid-btns' }, btns)), out);
  };
  return [
    h('p', { class: 'exi-todo' }, h('b', {}, 'À faire ici'), todo ? `${todo.join(', ')}` : names.length > 1 ? `tout l'exercice : ${names[0]} ${names.length > 2 ? 'à' : 'et'} ${names.at(-1)}` : names.length ? `tout l'exercice : ${names[0]}` : "tout l'exercice",
      todo ? h('small', {}, "Le reste de l'exercice sert dans une autre partie du cours : pas besoin de le faire maintenant.") : null),
    h('p', { class: 'exi-note' }, covers.length ? 'Voici l\'énoncé du poly. La correction écrite dessous est masquée : fais l\'exercice, puis touche une zone pour la découvrir.' : 'Voici l\'énoncé du poly.'),
    h('div', { class: 'exi-pages' }, pages),
    all,
    mine.length ? h('div', { class: 'exi-aid' }, h('b', {}, 'Si tu bloques'), mine.map(row)) : null,
    rest.length ? h('details', { class: 'exi-rest' }, h('summary', {}, `Les autres questions de l'exercice (${rest.length})`), rest.map(row)) : null,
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
  // Les copies ne doivent pas garder l'état « pas encore révélé » des animations du cahier, sinon elles restent invisibles.
  const copy = (list) => list.map((n) => { const c = n.cloneNode(true); if (c.classList) { c.classList.remove('rv'); c.querySelectorAll('.rv').forEach((x) => x.classList.remove('rv')); c.querySelectorAll('.fig-replay').forEach((x) => x.remove()); } return c; });
  const ans = h('div', { class: 'exi-ans', hidden: true }, copy(nodes.slice(from)));
  const btn = h('button', { type: 'button', class: 'btn exi-all', 'aria-expanded': 'false', onclick: () => { ans.hidden = !ans.hidden; btn.setAttribute('aria-expanded', String(!ans.hidden)); btn.textContent = ans.hidden ? 'Voir la correction' : 'Cacher la correction'; } }, 'Voir la correction');
  return [h('div', { class: 'exi-enonce' }, h('b', {}, h3.textContent), copy(nodes.slice(0, cut))), nodes.length > from ? btn : null, ans];
}

/** Repère les exercices cités dans un item : [libellé du bouton, fabrique du panneau]. */
function refs(li, art, block, key) {
  let sec = block; while (sec && !(sec.tagName === 'H2' && sec.id)) sec = sec.previousElementSibling;
  const faire = FAIRE[key]?.[sec?.id] || {};
  const out = [], h3s = [...art.querySelectorAll('h3')];
  const cours = (h3, label) => { if (h3) out.push([label, () => coursPanel(h3)]); };
  for (const s of li.querySelectorAll('strong')) {
    const t = s.textContent.trim();
    let m;
    if (/^Ex\.? ?\d/.test(t) || /^Ex \./.test(t)) {
      for (const num of t.match(/\d+\.\d+/g) || []) if (POLY[num]) out.push([`Ex ${num}`, () => polyPanel(num, faire[num]), faire[num]?.join(', ')]);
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

/** Fiche « Formules et méthode » d'une partie, ouverte dans le volet à côté de l'exercice. */
function ficheBody(f, label) {
  const list = (items, cls) => h('ol', { class: cls }, items.map((t) => h('li', { html: rich(t) })));
  const pairs = (items) => h('dl', { class: 'fm-tr' }, items.flatMap(([a, b]) => [h('dt', { html: rich(a) }), h('dd', { html: rich(b) })]));
  return h('div', { class: 'fm' },
    f.dem?.[label] ? h('section', { class: 'fm-ex fm-dem' }, h('h4', {}, 'Ce que la question te demande'), h('small', {}, label), pairs(f.dem[label])) : null,
    f.ex?.[label] ? h('section', { class: 'fm-ex' }, h('h4', {}, 'Plan d’attaque'), h('small', {}, label), list(f.ex[label], 'fm-steps')) : null,
    f.traduire?.length ? h('section', {}, h('h4', {}, 'Traduire un énoncé'), pairs(f.traduire)) : null,
    h('section', {}, h('h4', {}, 'Formules'),
      f.formules.map((x) => h('div', { class: 'fm-f' }, h('b', { html: rich(x.t) }), h('div', { class: 'fm-eq', html: tex(x.f, true) }), h('p', { html: rich(x.d) })))),
    h('section', {}, h('h4', {}, 'Ce que veut dire chaque lettre'),
      h('dl', { class: 'fm-not' }, f.notations.flatMap(([s, d]) => [h('dt', { html: tex(s) }), h('dd', { html: rich(d) })]))),
    h('section', {}, h('h4', {}, 'Méthode'), list(f.methode, 'fm-steps')),
    f.pieges?.length ? h('section', {}, h('h4', {}, 'Pièges'), h('ul', { class: 'fm-pieges' }, f.pieges.map((t) => h('li', { html: rich(t) })))) : null);
}

export function mountExosInline(art, key, openDrawer) {
  for (const block of art.querySelectorAll('p[data-exos]')) {
    const ol = block.nextElementSibling;
    if (ol?.tagName !== 'OL') continue;
    let sec = block; while (sec && !(sec.tagName === 'H2' && sec.id)) sec = sec.previousElementSibling;
    const fiche = FORMULES[key]?.[sec?.id];
    for (const li of ol.children) {
      const list = refs(li, art, block, key);
      if (!list.length) continue;
      const panel = h('div', { class: 'exi-panel', hidden: true });
      let cur = -1;
      const fm = (label) => fiche && openDrawer ? h('div', { class: 'fm-bar' }, h('button', { type: 'button', class: 'btn fm-open', onclick: () => {
        openDrawer(sec.textContent, 'Formules et méthode', null, 'Formules et méthode').replaceChildren(ficheBody(fiche, label));
        setTimeout(() => panel.scrollIntoView({ block: 'start' }), 60);   // la page se resserre : on revient sur l'exercice
      } }, 'Formules et méthode')) : null;
      const chips = list.map(([label, make, todo], i) => h('button', { type: 'button', class: 'exi-chip', 'aria-expanded': 'false', onclick: () => {
        const open = cur !== i;
        cur = open ? i : -1;
        chips.forEach((c, j) => { c.classList.toggle('on', j === cur); c.setAttribute('aria-expanded', String(j === cur)); });
        panel.hidden = !open;
        if (open) panel.replaceChildren(...[fm(label), ...make()].flat().filter(Boolean));
      } }, h('small', {}, 'Énoncé'), label, todo ? h('em', {}, todo) : null));
      li.append(h('div', { class: 'exi-chips' }, chips), panel);
    }
  }
}

// Énoncés affichés dans les blocs « Exos » des cahiers d'électronique : découpe des pages du poly,
// zones de correction à masquer, et page de chaque question des partiels.
const POLY = {"5.1":[[43,0.2201,0.925],[44,0.084,0.925],[45,0.084,0.925]],"5.2":[[46,0.084,0.925],[47,0.084,0.925]],"5.3":[[48,0.084,0.925],[49,0.084,0.6363]],"5.4":[[49,0.6636,0.925],[50,0.084,0.3307]],"5.5":[[50,0.3307,0.925]],"5.6":[[51,0.1106,0.925]],"5.7":[[52,0.084,0.6716]],"5.8":[[52,0.6716,0.925],[53,0.084,0.925],[54,0.084,0.695]],"5.9":[[54,0.695,0.925],[55,0.084,0.7948]],"5.10":[[55,0.7948,0.925],[56,0.084,0.925],[57,0.084,0.925]],"6.1":[[58,0.2372,0.925],[59,0.084,0.925]],"6.2":[[60,0.084,0.7275]],"6.3":[[60,0.7275,0.925],[61,0.084,0.3666]],"6.4":[[61,0.394,0.925],[62,0.084,0.3655]],"6.5":[[62,0.3655,0.925]],"6.6":[[63,0.084,0.925],[64,0.084,0.925],[65,0.084,0.925],[66,0.084,0.925],[67,0.084,0.122]],"7.1":[[67,0.2212,0.925],[68,0.084,0.2896]],"7.2":[[68,0.2896,0.925],[69,0.084,0.5091]],"7.3":[[69,0.5091,0.925],[70,0.084,0.3746]],"7.4":[[70,0.4002,0.925]],"7.5":[[71,0.084,0.5291]],"7.6":[[71,0.5291,0.925],[72,0.084,0.3991]],"7.7":[[72,0.4265,0.925],[73,0.084,0.925],[74,0.084,0.4322]],"7.8":[[74,0.4322,0.925],[75,0.084,0.925],[76,0.084,0.4356]],"7.9":[[76,0.4356,0.925],[77,0.084,0.925],[78,0.084,0.925]],"7.10":[[79,0.0832,0.925],[80,0.084,0.4715]],"7.11":[[80,0.4715,0.925],[81,0.084,0.925]],"8.1":[[82,0.2109,0.925],[83,0.084,0.925],[84,0.084,0.4014]],"8.2":[[84,0.4014,0.925],[85,0.084,0.925],[86,0.084,0.925]],"8.3":[[87,0.1106,0.925]],"8.4":[[88,0.11,0.925],[89,0.084,0.925],[90,0.084,0.925]],"9.1":[[91,0.1847,0.925],[92,0.084,0.6499]],"9.2":[[92,0.6499,0.925],[93,0.084,0.925],[94,0.084,0.2816]],"9.3":[[94,0.2816,0.925],[95,0.084,0.37]],"9.4":[[95,0.37,0.925]],"9.5":[[96,0.0844,0.5325]],"9.6":[[96,0.5325,0.925]],"9.7":[[97,0.1117,0.6847]],"9.8":[[97,0.6847,0.925],[98,0.084,0.5582]],"9.9":[[98,0.5582,0.925],[99,0.084,0.7013]],"9.10":[[99,0.7013,0.925],[100,0.084,0.925]],"10.1":[[101,0.2235,0.925]],"10.2":[[102,0.084,0.5046]],"10.3":[[102,0.5046,0.925]],"10.4":[[103,0.1112,0.925],[104,0.084,0.6152]],"10.5":[[104,0.6152,0.925],[105,0.084,0.925],[106,0.084,0.1904]],"10.6":[[106,0.1904,0.925],[107,0.084,0.5399]],"10.7":[[107,0.5399,0.925],[108,0.084,0.925],[109,0.084,0.925]],"11.1":[[110,0.191,0.6619]],"11.2":[[110,0.6619,0.925],[111,0.084,0.4282]],"11.3":[[111,0.4544,0.925],[112,0.084,0.925],[113,0.084,0.925],[114,0.084,0.925],[115,0.084,0.4333]],"11.4":[[115,0.4333,0.925],[116,0.084,0.925],[117,0.084,0.925],[118,0.084,0.925],[119,0.084,0.4812]],"11.5":[[119,0.4812,0.925],[120,0.084,0.925],[121,0.084,0.925],[122,0.084,0.925],[123,0.084,0.925],[124,0.084,0.2919]],"11.6":[[124,0.2919,0.925],[125,0.084,0.925],[126,0.084,0.925]]};
const MASQUES = {"43":[[0.6676,0.9008]],"44":[[0.0815,0.3119],[0.3826,0.5564],[0.5918,0.8837]],"45":[[0.1477,0.2708],[0.3398,0.4852],[0.7292,0.8341]],"46":[[0.5513,0.9025]],"47":[[0.0815,0.4247],[0.5217,0.8905]],"48":[[0.5131,0.8871]],"49":[[0.134,0.2965],[0.3472,0.3677],[0.4162,0.6021]],"50":[[0.1767,0.3016]],"51":[[0.5239,0.6009],[0.6414,0.8352]],"52":[[0.4139,0.6414]],"53":[[0.1665,0.2799],[0.3404,0.8672]],"54":[[0.0832,0.1055],[0.1574,0.4624],[0.5046,0.6824]],"55":[[0.268,0.3227],[0.3666,0.4401],[0.4749,0.5291],[0.5616,0.6357],[0.6887,0.7777]],"56":[[0.5029,0.7754]],"57":[[0.2138,0.2503],[0.3421,0.5604],[0.6397,0.7429]],"58":[[0.5861,0.9139]],"59":[[0.1095,0.4031],[0.4493,0.7024],[0.7623,0.8877]],"60":[[0.3717,0.7018]],"61":[[0.1454,0.3324]],"63":[[0.6003,0.622],[0.8124,0.8922]],"64":[[0.0832,0.9019]],"65":[[0.0815,0.6608],[0.7218,0.8683]],"66":[[0.0832,0.4031],[0.4669,0.6083]],"67":[[0.7184,0.8717]],"68":[[0.0821,0.2634]],"69":[[0.3489,0.4835]],"70":[[0.2092,0.3472]],"73":[[0.1169,0.9042]],"74":[[0.0832,0.4259]],"75":[[0.1169,0.9128]],"76":[[0.0827,0.4379]],"77":[[0.3808,0.4019],[0.4356,0.6893],[0.7298,0.8415]],"78":[[0.1385,0.8101]],"79":[[0.4875,0.8387],[0.8717,0.8934]],"80":[[0.1283,0.1494],[0.1921,0.2942],[0.3193,0.4481],[0.7412,0.9008]],"81":[[0.0832,0.7965]],"82":[[0.6984,0.8979]],"83":[[0.0832,0.5701],[0.6288,0.8757]],"84":[[0.0838,0.4042]],"85":[[0.1083,0.5559],[0.5878,0.9133]],"86":[[0.1083,0.6688],[0.7007,0.8751]],"88":[[0.6243,0.9133]],"89":[[0.0838,0.5068],[0.5827,0.9156]],"90":[[0.0815,0.2662],[0.3005,0.3233],[0.3552,0.3934],[0.4709,0.5382]],"91":[[0.3067,0.5661],[0.6009,0.8626]],"92":[[0.0821,0.634]],"93":[[0.0832,0.7486],[0.793,0.8483]],"94":[[0.0821,0.26],[0.354,0.8769]],"95":[[0.0832,0.3438],[0.4846,0.7052]],"97":[[0.4031,0.5673],[0.5975,0.6186]],"98":[[0.0827,0.1226],[0.1659,0.5336],[0.6152,0.7794],[0.8324,0.9173]],"99":[[0.0792,0.3404],[0.4031,0.6693],[0.8774,0.9025]],"100":[[0.0821,0.3751],[0.4128,0.6745]],"103":[[0.5422,0.5639],[0.6995,0.9059]],"104":[[0.0838,0.1482],[0.203,0.2913],[0.3398,0.516],[0.5593,0.6083]],"105":[[0.1442,0.3101],[0.3535,0.5011],[0.5502,0.5718],[0.6334,0.8267]],"106":[[0.0838,0.175],[0.2908,0.3307],[0.3808,0.4384],[0.512,0.5696],[0.7799,0.8558]],"107":[[0.4076,0.5125],[0.6465,0.6881],[0.732,0.7908]],"108":[[0.0832,0.2223],[0.4487,0.6659],[0.7303,0.9076]],"109":[[0.0838,0.3312]],"112":[[0.1169,0.9054]],"113":[[0.0832,0.8278]],"114":[[0.0867,0.9082]],"115":[[0.0838,0.4151]],"116":[[0.0804,0.7235],[0.7828,0.8067]],"117":[[0.0924,0.2064],[0.2423,0.8917]],"118":[[0.0815,0.2902],[0.3518,0.6887],[0.7338,0.7708]],"119":[[0.0867,0.4635]],"120":[[0.7588,0.7987]],"121":[[0.0878,0.2013],[0.3244,0.9162]],"122":[[0.0832,0.4504],[0.496,0.7719],[0.8067,0.9128]],"123":[[0.0832,0.187],[0.2486,0.7338],[0.874,0.9116]],"124":[[0.0827,0.2685],[0.74,0.797]],"125":[[0.0918,0.9151]],"126":[[0.0832,0.459]]};
// Par partiel : document du sujet, document du corrigé, dernière question de chaque page.
const PARTIELS = {"2020-2021":["elec-p2021","elec-p2021c",[2,5,8,11,14,17,20]],"2022-2023":["elec-p2223","elec-p2223c",[4,8,12,17,19,21,24,28]],"2023-2024":["elec-p2324","elec-p2324c",[7,11,13,21,30,35,38,48]]};
// Figure de l'énoncé sur la page précédente : première page à montrer pour ces questions.
const CONTEXTE = {'2022-2023:9':2,'2022-2023:13':3,'2023-2024:25':4};
// Questions à faire pour chaque exercice cité, selon la partie du cahier. Absent = tout l'exercice.
const FAIRE = {
  'elec-4': {
    s2: { '5.1': ['AD5.1'], '5.3': ['AD5.6', 'AD5.7'] },
    s3: { '5.1': ['AD5.1', 'AD5.2.a', 'AD5.2.b', 'AD5.2.c'] },
    s5: { '5.1': ['AD5.3.a', 'AD5.3.b', 'AD5.3.c'] },
  },
  'elec-5': {
    s2: { '6.1': ['AD6.2'] },
    s3: { '6.1': ['AD6.1'], '6.4': ['Q6.2', 'Q6.5'] },
    s4: { '6.1': ['AD6.3', 'AD6.4'], '6.4': ['Q6.3', 'Q6.4', 'Q6.6', 'Q6.7', 'Q6.8', 'Q6.9'] },
  },
  'elec-6': {
    s2: { '7.9': ['ES7.3'] },
    s3: { '7.9': ['ES7.3', 'ES7.4'], '7.10': ['ES7.6'] },
  },
  'elec-7': {
    s1: { '9.9': ['ES9.6'], '9.10': ['ES9.8'] },
    s2: { '10.6': ['ES10.9', 'ES10.10', 'ES10.11'] },
    s3: { '9.10': ['ES9.8'] },
    s4: { '9.6': ['Q9.3'] },
    s5: { '9.2': ['AD9.3'], '9.6': ['Q9.4'], '9.10': ['ES9.9'] },
  },
};

// ---- Schémas des réponses (« Réponse » qui décrit un circuit à dessiner) ----
const SW = 'stroke="#dfe6f2" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const ln = (...p) => `<polyline points="${p.join(' ')}" ${SW}/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#dfe6f2"/>`;
const term = (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" ${SW} fill="#0b0d12"/>`;
/** Étiquette : « R_C », « (β+1)·r_e », « A' » (barre au-dessus). */
function lab(x, y, s, anchor = 'start', color = '#f3f6fb') {
  const bar = s.endsWith("'"); if (bar) s = s.slice(0, -1);
  let out = '', dy = 0, n = 0;
  s.split(/(_\{[^}]*\}|_[A-Za-z0-9]+)/).forEach((part) => {
    if (!part) return;
    if (part[0] === '_') { const t = part.replace(/^_\{?|\}$/g, ''); out += `<tspan dy="${4 - dy}" font-size="9.5">${t}</tspan>`; dy = 4; n += t.length * .7; }
    else { out += `<tspan dy="${-dy}">${part}</tspan>`; dy = 0; n += part.length; }
  });
  const w = n * 7.4, x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="13.5" font-style="italic" fill="${color}" font-family="Georgia, 'Times New Roman', serif">${out}</text>` + (bar ? `<line x1="${x0}" y1="${y - 12}" x2="${x0 + Math.min(w, 9)}" y2="${y - 12}" stroke="${color}" stroke-width="1.2"/>` : '');
}
const resV = (x, y1, y2, name, side = 1) => { const m = (y1 + y2) / 2; return ln(`${x},${y1}`, `${x},${m - 17}`) + `<rect x="${x - 6}" y="${m - 17}" width="12" height="34" ${SW}/>` + ln(`${x},${m + 17}`, `${x},${y2}`) + (name ? lab(x + side * 11, m + 5, name, side > 0 ? 'start' : 'end') : ''); };
const resH = (x1, x2, y, name) => { const m = (x1 + x2) / 2; return ln(`${x1},${y}`, `${m - 17},${y}`) + `<rect x="${m - 17}" y="${y - 6}" width="34" height="12" ${SW}/>` + ln(`${m + 17},${y}`, `${x2},${y}`) + (name ? lab(m, y - 12, name, 'middle') : ''); };
const arrow = (x1, y1, x2, y2, c = '#8fd0ff') => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${(x2 - 7 * Math.cos(a - d)).toFixed(1)},${(y2 - 7 * Math.sin(a - d)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.4"/><polygon points="${x2},${y2} ${p(.4)} ${p(-.4)}" fill="${c}"/>`; };
const srcI = (x, y1, y2, name) => { const m = (y1 + y2) / 2; return ln(`${x},${y1}`, `${x},${m - 15}`) + `<circle cx="${x}" cy="${m}" r="15" ${SW}/>` + arrow(x, m - 9, x, m + 9, '#ffd27a') + ln(`${x},${m + 15}`, `${x},${y2}`) + lab(x - 20, m + 5, name, 'end', '#ffd27a'); };
const srcV = (x, y1, y2, name, side = -1) => { const m = (y1 + y2) / 2; return ln(`${x},${y1}`, `${x},${m - 15}`) + `<circle cx="${x}" cy="${m}" r="15" ${SW}/><text x="${x}" y="${m - 3}" text-anchor="middle" font-size="12" fill="#ffd27a">+</text><text x="${x}" y="${m + 11}" text-anchor="middle" font-size="13" fill="#ffd27a">−</text>` + ln(`${x},${m + 15}`, `${x},${y2}`) + lab(x + side * 20, m + 5, name, side > 0 ? 'start' : 'end', '#ffd27a'); };
const gnd = (x, y) => ln(`${x},${y}`, `${x},${y + 8}`) + ln(`${x - 9},${y + 8}`, `${x + 9},${y + 8}`) + ln(`${x - 5},${y + 12}`, `${x + 5},${y + 12}`) + ln(`${x - 2},${y + 16}`, `${x + 2},${y + 16}`);
const volt = (x, y1, y2, name, side = -1) => arrow(x, y2 - 8, x, y1 + 8, '#8ff0c4') + lab(x + side * 8, (y1 + y2) / 2 + 5, name, side > 0 ? 'start' : 'end', '#8ff0c4');
const wrap = (w, hh, body) => `<svg viewBox="0 0 ${w} ${hh}" width="${w}" role="img" style="max-width:100%;height:auto;display:block">${body}</svg>`;

/** Schéma équivalent en petits signaux d'un émetteur commun. */
function figSS({ in: ins = [], rb = '(β+1)·r_e', re, out = [], ue = 'u_e', us = 'u_s' }) {
  const T = 44, G = 184, E = re ? 112 : G; let x = 34, s = term(x, T) + term(x, G) + volt(x, T, G, ue, -1);
  const x0 = x; ins.forEach((r) => { x += 68; s += resV(x, T, G, r) + dot(x, T) + dot(x, G); });
  x += 74; const xb = x; s += ln(`${x0 + 4},${T}`, `${xb},${T}`) + resV(xb, T, E, rb) + arrow(xb - 34, T - 10, xb - 10, T - 10) + lab(xb - 22, T - 16, 'i_b', 'middle', '#8fd0ff') + lab(xb - 4, T - 26, 'B', 'middle', '#9aa6b8');
  if (re) s += dot(xb, E) + resV(xb, E, G, re) + lab(xb - 10, E + 5, 'E', 'end', '#9aa6b8');
  x += 150; const xs = x; s += srcI(xs, T, E, 'β·i_b') + lab(xs, T - 10, 'C', 'middle', '#9aa6b8');
  if (re) s += ln(`${xs},${E}`, `${xb},${E}`);
  out.forEach((r) => { x += 68; s += resV(x, T, G, r) + dot(x, T) + dot(x, G); });
  x += 62; s += ln(`${xs},${T}`, `${x - 4},${T}`) + ln(`${x0 + 4},${G}`, `${x - 4},${G}`) + term(x, T) + term(x, G) + volt(x, T, G, us, 1) + gnd(xb + 75, G) + dot(xb + 75, G);
  if (!re) s += dot(xb, G) + dot(xs, G); else s += dot(xb, G);
  return wrap(x + 46, 212, s);
}
/** Modèle d'amplificateur : impédance d'entrée, source commandée, impédance de sortie. */
function figAmp({ zi = 'Z_i', zo = 'Z_o', src = 'A_v·u_e', ue = 'u_e', us = 'u_s' }) {
  const T = 44, G = 164;
  return wrap(430, 196, term(34, T) + term(34, G) + volt(34, T, G, ue, -1) + ln(`38,${T}`, `110,${T}`) + resV(110, T, G, zi) + dot(110, G)
    + srcV(230, T, G, src, -1) + dot(230, G) + resH(230, 340, T, zo) + ln(`340,${T}`, `386,${T}`) + ln(`38,${G}`, `386,${G}`) + term(390, T) + term(390, G) + volt(390, T, G, us, 1) + gnd(170, G) + dot(170, G));
}
/** Transistor NPN attaqué par un générateur de Thévenin sur la base. */
function figThev({ vth = 'V_Th', rth = 'R_Th', rc = 'R_C', vcc = 'V_CC', led }) {
  const G = 214, by = 122, cx = 232; let s = '';
  s += srcV(52, by, G, vth, 1) + resH(52, 190, by, rth) + ln(`190,${by}`, `${cx - 14},${by}`);
  s += `<circle cx="${cx}" cy="${by}" r="25" ${SW}/>` + `<line x1="${cx - 14}" y1="${by - 15}" x2="${cx - 14}" y2="${by + 15}" stroke="#dfe6f2" stroke-width="3"/>`;
  s += ln(`${cx - 14},${by - 7}`, `${cx + 10},${by - 22}`, `${cx + 10},40`) + ln(`${cx - 14},${by + 7}`, `${cx + 10},${by + 22}`, `${cx + 10},${G}`) + arrow(cx - 6, by + 12, cx + 8, by + 21, '#dfe6f2');
  s += lab(cx - 24, by - 12, 'B', 'end', '#9aa6b8') + lab(cx + 18, by - 26, 'C', 'start', '#9aa6b8') + lab(cx + 18, by + 36, 'E', 'start', '#9aa6b8');
  const xr = 360; s += ln(`${cx + 10},40`, `${xr},40`);
  if (led) s += resV(xr, 40, 96, rc) + ln(`${xr},96`, `${xr},104`) + `<polygon points="${xr - 9},120 ${xr + 9},120 ${xr},104" ${SW}/>` + ln(`${xr - 9},104`, `${xr + 9},104`) + ln(`${xr},120`, `${xr},128`) + arrow(xr + 13, 114, xr + 25, 104, '#8ff0c4') + lab(xr + 30, 118, 'LED', 'start', '#8ff0c4') + srcV(xr, 128, G, vcc, 1);
  else s += resV(xr, 40, 110, rc) + srcV(xr, 110, G, vcc, 1);
  s += ln(`52,${G}`, `${xr},${G}`) + gnd(cx + 10, G) + dot(cx + 10, G);
  return wrap(440, 244, s);
}
/** Porte CMOS : réseaux P et N décrits par un arbre { s: [...] } (série) ou { p: [...] } (parallèle). */
function figCMOS({ p, n, out = 'Y', cap }) {
  const CW = 78, CH = 62, kids = (t) => t.s || t.p;
  const size = (t) => { if (typeof t === 'string') return [1, 1]; const z = kids(t).map(size); return t.s ? [Math.max(...z.map((a) => a[0])), z.reduce((a, b) => a + b[1], 0)] : [z.reduce((a, b) => a + b[0], 0), Math.max(...z.map((a) => a[1]))]; };
  const mos = (cx, y, hh, name, isP) => { const cy = y + hh / 2; return ln(`${cx},${y}`, `${cx},${cy - 11}`, `${cx - 10},${cy - 11}`) + ln(`${cx - 10},${cy - 14}`, `${cx - 10},${cy + 14}`) + ln(`${cx - 10},${cy + 11}`, `${cx},${cy + 11}`, `${cx},${y + hh}`) + ln(`${cx - 16},${cy - 10}`, `${cx - 16},${cy + 10}`) + (isP ? `<circle cx="${cx - 20.5}" cy="${cy}" r="3.6" ${SW}/>` + ln(`${cx - 24.5},${cy}`, `${cx - 31},${cy}`) : ln(`${cx - 16},${cy}`, `${cx - 31},${cy}`)) + lab(cx - 34, cy + 5, name, 'end', isP ? '#ffb3c7' : '#8fd0ff'); };
  const draw = (t, x, y, w, hh, isP) => {
    const cx = x + w * CW / 2;
    if (typeof t === 'string') return mos(cx, y, hh * CH, t, isP);
    let s = '';
    if (t.s) { let yy = y; const z = kids(t).map(size), extra = hh - z.reduce((a, b) => a + b[1], 0); kids(t).forEach((k, i) => { const kh = z[i][1] + (i === z.length - 1 ? extra : 0); s += draw(k, cx - z[i][0] * CW / 2, yy, z[i][0], kh, isP); yy += kh * CH; }); }
    else { let xx = x; const cs = []; kids(t).forEach((k) => { const [kw] = size(k); s += draw(k, xx, y, kw, hh, isP); cs.push(xx + kw * CW / 2); xx += kw * CW; }); const a = Math.min(cs[0], cx), b = Math.max(cs.at(-1), cx); s += ln(`${a},${y}`, `${b},${y}`) + ln(`${a},${y + hh * CH}`, `${b},${y + hh * CH}`) + cs.map((c) => dot(c, y) + dot(c, y + hh * CH)).join(''); }
    return s;
  };
  const [pw, ph] = size(p), [nw, nh] = size(n), W = Math.max(pw, nw), X0 = 34, cx = X0 + W * CW / 2, yP = 40, yY = yP + ph * CH + 16, yN = yY + 16, yG = yN + nh * CH + 12, right = X0 + W * CW + 18;
  let s = ln(`${cx - 46},24`, `${cx + 46},24`) + ln(`${cx},24`, `${cx},${yP}`) + lab(cx + 52, 29, 'V_DD', 'start', '#ffd27a');
  s += draw(p, cx - pw * CW / 2, yP, pw, ph, true) + ln(`${cx},${yP + ph * CH}`, `${cx},${yN}`) + dot(cx, yY) + ln(`${cx},${yY}`, `${right + (cap ? 44 : 14)},${yY}`) + term(right + (cap ? 48 : 18), yY) + lab(right + (cap ? 56 : 26), yY + 5, out, 'start', '#8ff0c4');
  s += draw(n, cx - nw * CW / 2, yN, nw, nh, false) + ln(`${cx},${yN + nh * CH}`, `${cx},${yG}`) + gnd(cx, yG);
  s += lab(X0 - 26, yP + ph * CH / 2 + 4, 'P', 'start', '#ffb3c7').replace('font-style="italic"', '') + lab(X0 - 26, yN + nh * CH / 2 + 4, 'N', 'start', '#8fd0ff').replace('font-style="italic"', '');
  if (cap) { const xc = right + 18, m = yY + 44; s += dot(xc, yY) + ln(`${xc},${yY}`, `${xc},${m - 4}`) + ln(`${xc - 11},${m - 4}`, `${xc + 11},${m - 4}`) + ln(`${xc - 11},${m + 4}`, `${xc + 11},${m + 4}`) + ln(`${xc},${m + 4}`, `${xc},${m + 30}`) + gnd(xc, m + 30) + lab(xc + 16, m + 5, cap, 'start'); }
  return wrap(right + 110, yG + 26, s);
}
export function schema(f) { return f.ss ? figSS(f.ss) : f.amp ? figAmp(f.amp) : f.thev ? figThev(f.thev) : f.cmos ? figCMOS(f.cmos) : ''; }

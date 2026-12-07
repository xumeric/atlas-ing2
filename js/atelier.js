// Atelier d'électromagnétisme : simulateurs et méthodes pas à pas, isolés dans un shadow root.
// Une seule instance est créée ; elle est déplacée dans la page qui l'affiche.
import { h } from './ui.js';

/** Onglet de l'atelier ouvert par défaut depuis chaque chapitre. */
export const ATELIER = { 'em-0': 'coordonnees', 'em-1': 'charges', 'em-2': 'symetries', 'em-3': 'champ', 'em-4': 'conducteurs', 'em-5': 'symb' };

let inst = null;

const script = (src) => new Promise((ok, ko) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = () => ko(new Error('script ' + src));
  document.head.append(s);
});
const text = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.text(); };

async function create(box, tab) {
  const [css, html] = await Promise.all([text('atelier/em.css'), text('atelier/em.html')]);
  if (!window.THREE) await script('vendor/three-r128.min.js');
  if (!window.__atelierEM) await script('atelier/em.js');
  const host = h('div', { class: 'atelier-host' }), root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${css}</style><div class="at-root">${html}</div>`;
  box.append(host); // les scènes mesurent leur taille : l'atelier doit être dans la page avant de démarrer
  const api = window.__atelierEM(root, host, { tab });
  return { host, api };
}

export async function mountAtelier(box, tab) {
  const wait = h('p', { class: 'note' }, "Ouverture de l'atelier…");
  box.append(wait);
  try {
    if (!inst) inst = create(box, tab);
    const a = await inst;
    wait.remove();
    if (a.host.parentNode !== box) box.append(a.host);
    a.api.open(tab);
    return () => { if (a.host.parentNode === box) a.host.remove(); };
  } catch (e) {
    console.error(e);
    inst = null;
    wait.textContent = "L'atelier n'a pas pu s'ouvrir. Recharge la page.";
    return null;
  }
}

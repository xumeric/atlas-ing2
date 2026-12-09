// DS blancs (un par TD, plus des sujets bis) et exos clés. Chaque lot vit dans son fichier.
import emA from './ds/em-a.js';
import emB from './ds/em-b.js';
import emC from './ds/em-c.js';
import emD from './ds/em-d.js';
import emE from './ds/em-e.js';
import emF from './ds/em-f.js';
import emG from './ds/em-g.js';
import elecA from './ds/elec-a.js';
import elecB from './ds/elec-b.js';
import elecC from './ds/elec-c.js';
import elecD from './ds/elec-d.js';
import anA from './ds/an-a.js';
import anB from './ds/an-b.js';
import anC from './ds/an-c.js';

export const DS = { ...emA, ...emB, ...emC, ...emF, ...emE, ...emG, ...emD, ...elecA, ...elecB, ...elecC, ...elecD, ...anA, ...anB, ...anC };
/** DS d'un chapitre, dans l'ordre des TD. */
export const dsOf = (chapter) => Object.entries(DS).filter(([, d]) => d.chapter === chapter).map(([id, d]) => ({ id, ...d }));
/** Tous les exos clés, avec leur document et leur TD. */
export const CLES = Object.values(DS).flatMap((d) => (d.cles?.items || []).map((it) => ({ ...it, doc: it.doc || d.cles.doc, td: d.td })));

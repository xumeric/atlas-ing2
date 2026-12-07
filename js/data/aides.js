// Coups de pouce des TD : indice, étape clé, réponse, par exercice et par question (fichiers dans ./aides/).
import emA from './aides/em-a.js';
import emB from './aides/em-b.js';
import elecA from './aides/elec-a.js';
import elecB from './aides/elec-b.js';
import elecC from './aides/elec-c.js';
import elecD from './aides/elec-d.js';
import anA from './aides/an-a.js';
import anB from './aides/an-b.js';
import anC from './aides/an-c.js';

/** { document: [ { page, ref, t, q: [ { n, indice, etape, rep } ] } ] } */
export const AIDES = {};
for (const part of [emA, emB, elecA, elecB, elecC, elecD, anA, anB, anC]) {
  for (const [doc, list] of Object.entries(part || {})) (AIDES[doc] ||= []).push(...list);
}

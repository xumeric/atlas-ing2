// Matières, chapitres, liens vers les cahiers et pages déjà créés.
const A = (id) => `https://claude.ai/artifact/${id}`;

export const SUBJECTS = [
  {
    id: 'em', name: 'Électromagnétisme', short: 'Électromag', color: '#8fd0ff', icsName: 'Electromagnétisme',
    exam: '2026-12-14T08:00:00Z', program: "Tout le programme",
    ready: true,
    chapters: [
      { id: 'em-0', num: 'Cours 0', title: 'Outils mathématiques', cahier: A('9bJYCS7QvDAhFkjAxGjSKo') },
      { id: 'em-1', num: 'Cours 1', title: 'Charges et champ de Coulomb', cahier: A('Agnqz3HWAXaJyWuUjXjvdG') },
      { id: 'em-2', num: 'Cours 2', title: 'Symétries, invariances et théorème de Gauss', cahier: A('8j4X1XHaUdBqJXsgrrgoi9') },
      { id: 'em-3', num: 'Cours 3', title: 'Potentiel et énergie', cahier: A('FaWt1nwziXk9nGY38P1TU5') },
      { id: 'em-4', num: 'Cours 4', title: 'Conducteurs et condensateurs', cahier: A('4hRcWyFimCku2U5KgH4JsG') },
      { id: 'em-5', num: 'Cours 5', title: 'Champ magnétique', cahier: A('FycqkbKt8VRu3Cqfd959cB') },
    ],
    links: [
      { t: 'Sujets de synthèse : partiel blanc et spécial fil infini', u: '#em-sujets', k: 'Entraînement' },
      { t: 'Partiel blanc · Électromagnétisme', u: A('LBLfsvpxMEYDhwty7EhFsY'), k: 'Entraînement' },
      { t: 'Atelier : simulateurs et méthodes pas à pas', u: '#em-atelier', k: 'Atelier' },
    ],
  },
  {
    id: 'elec', name: "De l'atome à la puce", short: 'Électronique', color: '#ffb86b', icsName: "De l'atome à la puce",
    exam: '2026-12-14T10:00:00Z', program: "Tout le programme",
    ready: true,
    chapters: [
      { id: 'elec-1', num: 'Cours 1', title: 'Conducteurs et composants', cahier: A('XwekhbFqndmBaFLYTixS1a') },
      { id: 'elec-2', num: 'Cours 2', title: 'Semi-conducteurs et jonction PN', cahier: A('S9wwt5ufwV8SGsu4pf65Fj') },
      { id: 'elec-3', num: 'Cours 3', title: 'La diode', cahier: A('28wGLDYZiPfPxBGGK2DDx2') },
      { id: 'elec-4', num: 'Cours 4', title: 'Le transistor bipolaire en statique', cahier: A('P2MVdjvcawWT9avAgnRAKs') },
      { id: 'elec-5', num: 'Cours 5', title: 'Le transistor bipolaire en dynamique', cahier: A('Au3FwUFGtc8BFMbEbkcTcf') },
      { id: 'elec-6', num: 'Cours 6', title: 'Le transistor à effet de champ (FET)', cahier: A('EgkjgcQfgfpACxzwUZqfjZ') },
      { id: 'elec-7', num: 'Cours 7', title: 'Logique CMOS et circuits intégrés', cahier: A('TAVsKZz9YVP6tK3EYGnukP') },
    ],
    links: [
      { t: 'Fiche formules · Atome à la puce', u: A('VtMx2UqjFPfxD46ZmePAtt'), k: 'Fiche' },
      { t: 'QCM formules · Atome à la puce', u: A('2RVGaz5NEkTCpUbLaTkrzh'), k: 'QCM' },
      { t: 'QCM transistor bipolaire', u: A('JykhQqZiAWCgffm39yCYXt'), k: 'QCM' },
      { t: 'Partiel blanc électronique', u: A('DgXrZBW6198Ya3biL2gsHo'), k: 'Entraînement' },
      { t: 'Partiel : le plan de bataille', u: '#elec-plan', k: 'Cahier' },
      { t: "De l'atome à la puce", u: A('Vot4cLZ4w3yqXNivHBtCj3'), k: 'Page' },
    ],
  },
  {
    id: 'an', name: 'Analyse 3', short: 'Analyse 3', color: '#c9a8ff', icsName: 'Analyse 3',
    exam: '2026-12-17T10:00:00Z', program: 'Intégrales triples, curvilignes, de surface et optimisation',
    ready: true,
    chapters: [
      { id: 'an-0', num: 'Chapitre 0', title: "Géométrie du plan et de l'espace" },
      { id: 'an-1', num: 'Chapitre 1', title: 'Fonctions de plusieurs variables' },
      { id: 'an-2', num: 'Chapitre 2', title: 'Opérateurs vectoriels' },
      { id: 'an-3', num: 'Chapitre 3', title: 'Courbes, surfaces et solides' },
      { id: 'an-4', num: 'Chapitre 4', title: 'Intégrales multiples', exam: true },
      { id: 'an-5', num: 'Chapitre 5', title: 'Intégrales curvilignes', exam: true, cahier: A('3Rngk5WXMMweFQemUDMtaV') },
      { id: 'an-6', num: 'Chapitre 6', title: 'Intégrales de surface', exam: true },
      { id: 'an-7', num: 'Chapitre 7', title: 'Optimisation', exam: true },
    ],
    links: [],
  },
  {
    id: 'gr', name: 'Théorie des graphes', short: 'Graphes', color: '#8ff0c4', icsName: 'Théorie des graphes',
    exam: '2026-12-17T08:00:00Z', program: "Tout le programme",
    ready: true,
    chapters: [
      { id: 'gr-1', num: 'Cours 1', title: 'Définitions, modélisation et représentations', cahier: A('KabX1SJ7vMaWvPPWP172C4') },
      { id: 'gr-2', num: 'Cours 2', title: 'Coloration de graphes', cahier: A('7cqwN6wvwSW7Je5tT1jV1B') },
      { id: 'gr-3', num: 'Cours 3', title: 'Explorer un graphe : BFS, DFS, chemins, connexité', cahier: A('EKT2VM77seKeChTdoEb3kC') },
      { id: 'gr-4', num: 'Cours 4', title: 'Plus courts chemins pondérés : Dijkstra', cahier: A('21aEGcauJzzrzawn1Buxkh') },
      { id: 'gr-5', num: 'Cours 5', title: 'Forte connexité' },
      { id: 'gr-6', num: 'Cours 6', title: 'Flots et coupes' },
      { id: 'gr-7', num: 'Cours 7', title: 'Cycles et circuits eulériens' },
    ],
    links: [
      { t: 'Partiel : le plan de bataille (14 annales analysées)', u: '#gr-plan', k: 'Cahier' },
      { t: 'QCM par cours · Théorie des graphes', u: A('Y6B73eZFF3zC1p7RX7G363'), k: 'QCM' },
      { t: 'Interro blanche · graphes', u: A('RrBGVmVHcU3CXRnza3MvzY'), k: 'Entraînement' },
      { t: 'Partiel blanc · Théorie des graphes', u: A('Vi4cbQbY1XtcqyyEv1KwEN'), k: 'Entraînement' },
      { t: 'Ford-Fulkerson pas à pas', u: A('6kHsx4gHnfZ3bQFD5xJmjX'), k: 'Page' },
    ],
  },
];

export const bySubject = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
export const byChapter = {};
for (const s of SUBJECTS) for (const c of s.chapters) byChapter[c.id] = { ...c, subject: s };
export const EDT_EXPORT = '2026-12-04';

/** Vidéos YouTube par chapitre : [titre, identifiant de la vidéo, type]. */
export const VIDEOS = {
 "an-4": [[ "Changement de variables : polaires, cylindriques, sphériques", "HAjj64KrzE8", "Cours"],[ "Intégrales triples", "yj13EK95I6g", "Cours"],[ "Intégrale double en polaires", "lLtXcLH5prg", "Exercice"],[ "Intégrale triple en cylindriques", "M1qDp8tWEPo", "Exercice"],[ "Intégrale triple en sphériques", "JsoIcPjrrpI", "Exercice"]],
 "an-5": [[ "Intégrales curvilignes et formule de Green-Riemann", "TKE13cBxTAg", "Cours"],[ "Calculer la circulation d'un champ de vecteurs", "EjVwj5qmXxw", "Méthode"],[ "Green-Riemann : passer à une intégrale double", "_ojQmceYtsA", "Exercice"]],
 "an-6": [[ "Théorèmes de Green, Stokes et Green-Ostrogradsky", "XfWIhIUDfss", "Cours"],[ "Intégrales de surface et théorème de Stokes", "lwG0XTaZgzs", "Résumé + exo"],[ "Calcul de flux avec Ostrogradsky", "FZUQoAwPid4", "Exercice"]],
 "an-7": [[ "Points critiques et extremums locaux (notations de Monge)", "NbTwJJpQ_c8", "Cours"],[ "Extremum d'une fonction de deux variables", "L-3MEUTKUkY", "Exercice"],[ "Les multiplicateurs de Lagrange", "W7kzp927xXc", "Cours"],[ "Multiplicateurs de Lagrange : exemple", "vfgIsCeinIw", "Exercice"]],
 "gr-1": [[ "Graphe, multigraphe, adjacence, degré", "SZr4uTsYXTo", "Cours"],[ "Matrice d'adjacence d'un graphe", "Yzw-V6XcRX4", "Cours"]],
 "gr-2": [[ "Coloration des graphes", "bAKPXKu47ZA", "Cours"],[ "Coloriage d'un graphe (Welsh-Powell)", "hzDxMDNcBVY", "Méthode"]],
 "gr-3": [[ "Parcours en largeur (BFS)", "WK4zbPFKVt0", "Cours"],[ "Parcours en profondeur (DFS), version détaillée", "nfRsSozzAKY", "Cours"],[ "Parcours en largeur : exercices", "JuHYeSwem9I", "Exercice"]],
 "gr-4": [[ "Dijkstra, le plus court chemin dans un graphe", "J8AntuTp1K4", "Cours"],[ "Algorithme de Dijkstra", "JPeCmKFrKio", "Exemple"]],
 "gr-5": [[ "Algorithme de Tarjan : composantes fortement connexes", "SXJfTZ1fguw", "Cours"]],
 "gr-6": [[ "Ford-Fulkerson avec exercice pas à pas", "_sgObg_BiHs", "Méthode"],[ "Flots : construire un flot maximal", "eL3fTl4mykY", "Cours"],[ "Flots : choix des chaînes améliorantes", "AJdRuNj9-r4", "Cours"]],
 "gr-7": [[ "Parcours eulérien et théorème d'Euler", "DXuuJ0fFWN8", "Cours"],[ "Chaînes et cycles eulériens", "56Xo-0jCy8I", "Cours"],[ "Trouver une chaîne eulérienne (algorithme d'Euler)", "9TG_qODBSN8", "Méthode"]]
};

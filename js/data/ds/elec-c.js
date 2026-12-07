// DS blancs d'électronique fondamentale : TD7 (polarisation du JFET) et TD8 (le FET en régime dynamique).

// ---------------------------------------------------------------------------
// Petits outils SVG : schémas de circuits à fils droits et symboles normalisés.
// Dans les étiquettes, « R_{D} » donne un R italique avec D en indice.
// ---------------------------------------------------------------------------
const fmt = (s) => s.replace(/([A-Za-z]+)_\{([^}]*)\}/g, '<tspan font-style="italic">$1</tspan><tspan baseline-shift="sub" font-size="10">$2</tspan>');

function circuit(w, h, build) {
  const wires = [], extra = [], solid = [], texts = [];
  const n = (v) => +v.toFixed(1);
  const c = {
    /** Fil passant par une suite de points [x, y]. */
    wire(...p) { wires.push('M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')); return c; },
    raw(s) { extra.push(s); return c; },
    dot(x, y) { solid.push(`<circle cx="${x}" cy="${y}" r="2.8"/>`); return c; },
    term(x, y) { extra.push(`<circle cx="${x}" cy="${y}" r="3.5"/>`); return c; },
    text(x, y, s, anchor = 'start', color = '', size = 0) {
      texts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}"${color ? ` fill="${color}"` : ''}${size ? ` font-size="${size}"` : ''}>${fmt(s)}</text>`);
      return c;
    },
    gnd(x, y) { return c.wire([x - 11, y], [x + 11, y]).wire([x - 7, y + 5], [x + 7, y + 5]).wire([x - 3, y + 10], [x + 3, y + 10]); },
    /** Borne d'alimentation : triangle posé en (x, y), pointe en haut (ou en bas). */
    rail(x, y, label, down = false) {
      wires.push(`M${x - 6} ${y}L${x + 6} ${y}L${x} ${y + (down ? 10 : -10)}Z`);
      return c.text(x + 13, y + (down ? 13 : -1), label);
    },
    /** Résistance (rectangle) centrée en (x, y) ; o = 'v' ou 'h'. */
    res(x, y, o, name, val = '', side = 'r') {
      if (o === 'v') {
        extra.push(`<rect x="${x - 8}" y="${y - 20}" width="16" height="40"/>`);
        const tx = side === 'r' ? x + 15 : x - 15, a = side === 'r' ? 'start' : 'end';
        if (val) c.text(tx, y - 6, name, a).text(tx, y + 14, val, a); else c.text(tx, y + 4, name, a);
      } else {
        extra.push(`<rect x="${x - 20}" y="${y - 8}" width="40" height="16"/>`);
        c.text(x, y - 15, name, 'middle'); if (val) c.text(x, y + 24, val, 'middle');
      }
      return c;
    },
    /** Condensateur centré en (x, y) : o = 'h' (sur un fil horizontal) ou 'v'. */
    cap(x, y, o, name) {
      if (o === 'h') { c.wire([x - 4, y - 11], [x - 4, y + 11]).wire([x + 4, y - 11], [x + 4, y + 11]).text(x, y - 17, name, 'middle'); }
      else { c.wire([x - 11, y - 4], [x + 11, y - 4]).wire([x - 11, y + 4], [x + 11, y + 4]).text(x + 17, y + 5, name); }
      return c;
    },
    /** Source de tension alternative (cercle de rayon 13). */
    src(x, y, name) {
      extra.push(`<circle cx="${x}" cy="${y}" r="13"/><path d="M${x - 7} ${y}q3.5 -7 7 0t7 0"/>`);
      return c.text(x - 19, y + 4, name, 'end');
    },
    /** Source de tension continue, borne moins en haut. */
    bat(x, y, name) {
      c.wire([x - 6, y - 4], [x + 6, y - 4]).wire([x - 11, y + 4], [x + 11, y + 4]);
      return c.text(x - 17, y + 5, name, 'end').text(x + 16, y - 5, '−').text(x + 16, y + 15, '+');
    },
    /** Source de courant commandée (cercle de rayon 13) ; o = 'v' (flèche vers le bas) ou 'l' (vers la gauche). */
    isrc(x, y, o, label) {
      extra.push(`<circle cx="${x}" cy="${y}" r="13"/>`);
      if (o === 'v') { c.wire([x, y - 7], [x, y + 7]).wire([x - 4, y + 2], [x, y + 7], [x + 4, y + 2]).text(x + 19, y + 4, label); }
      else { c.wire([x + 7, y], [x - 7, y]).wire([x - 2, y - 4], [x - 7, y], [x - 2, y + 4]).text(x, y - 24, label, 'middle'); }
      return c;
    },
    /** JFET canal N : drain en (xd, y - 24), source en (xd, y + 24), grille en (xd - 40, y) (côté droit si mir). */
    jfet(xd, y, mir = false, pins = true) {
      const s = mir ? -1 : 1, xb = xd - 14 * s;
      extra.push(`<path d="M${xb} ${y - 15}L${xb} ${y + 15}" stroke-width="3"/>`);
      c.wire([xb, y - 9], [xd, y - 9], [xd, y - 24]).wire([xb, y + 9], [xd, y + 9], [xd, y + 24]).wire([xd - 40 * s, y], [xb - 3 * s, y]);
      solid.push(`<path d="M${xb - 2 * s} ${y}L${xb - 11 * s} ${y - 4.5}L${xb - 11 * s} ${y + 4.5}Z"/>`);
      if (pins) { const a = mir ? 'end' : 'start'; c.text(xd + 6 * s, y - 13, 'D', a, '', 11).text(xd + 6 * s, y + 21, 'S', a, '', 11).text(xd - 33 * s, y - 6, 'G', 'middle', '', 11); }
      return c;
    },
    /** MOSFET canal N à enrichissement (substrat relié à la source) : mêmes broches que le JFET. */
    mos(xd, y) {
      const xg = xd - 20, xb = xd - 14;
      extra.push(`<path d="M${xb} ${y - 16}L${xb} ${y - 7}M${xb} ${y - 4.5}L${xb} ${y + 4.5}M${xb} ${y + 7}L${xb} ${y + 16}" stroke-width="2.4"/>`);
      c.wire([xg, y - 12], [xg, y + 12]).wire([xd - 40, y], [xg, y]);
      c.wire([xb, y - 11.5], [xd, y - 11.5], [xd, y - 24]).wire([xb, y + 11.5], [xd, y + 11.5], [xd, y + 24]).wire([xb + 3, y], [xd, y], [xd, y + 11.5]);
      solid.push(`<path d="M${xb + 2} ${y}L${xb + 10} ${y - 4}L${xb + 10} ${y + 4}Z"/>`);
      return c.text(xd + 6, y - 13, 'D', 'start', '', 11).text(xd + 6, y + 21, 'S', 'start', '', 11).text(xd - 31, y - 6, 'G', 'middle', '', 11);
    },
    /** Flèche de courant (couleur d'accent) posée sur un fil : dir = 'd' (vers le bas) ou 'r' (vers la droite). */
    cur(x, y, dir, label) {
      if (dir === 'd') { extra.push(`<path d="M${x - 4.5} ${y - 3}L${x} ${y + 3}L${x + 4.5} ${y - 3}" stroke="var(--acc)"/>`); c.text(x - 11, y + 3, label, 'end', 'var(--acc)'); }
      else { extra.push(`<path d="M${x - 3} ${y - 4.5}L${x + 3} ${y}L${x - 3} ${y + 4.5}" stroke="var(--acc)"/>`); c.text(x, y - 13, label, 'middle', 'var(--acc)'); }
      return c;
    },
  };
  build(c);
  return `<svg viewBox="0 0 ${w} ${h}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${wires.join('')}"/>${extra.join('')}</g><g fill="currentColor" stroke="none">${solid.join('')}</g><g fill="currentColor" font-size="13">${texts.join('')}</g></svg>`;
}

// ------------------------------- Figures du TD7 -------------------------------
const F7_SOURCE = circuit(440, 285, (c) => {
  c.rail(260, 34, 'V_{DD} = 14 V').wire([260, 34], [260, 54]).res(260, 74, 'v', 'R_{D}', '2 kΩ').wire([260, 94], [260, 126]);
  c.jfet(260, 150).wire([260, 174], [260, 250]).cur(260, 111, 'd', 'I_{D}');
  c.wire([220, 150], [150, 150], [150, 162]).res(150, 182, 'v', 'R_{G}', '1 MΩ', 'l').wire([150, 202], [150, 221]).bat(150, 225, 'E = 2 V').wire([150, 229], [150, 250], [260, 250]);
  c.dot(260, 250).wire([260, 250], [260, 260]).gnd(260, 260);
});

const F7_AUTO = circuit(440, 315, (c) => {
  c.rail(260, 34, 'V_{DD} = 18 V').wire([260, 34], [260, 54]).res(260, 74, 'v', 'R_{D}', '2 kΩ').wire([260, 94], [260, 126]);
  c.jfet(260, 150).wire([260, 174], [260, 196]).res(260, 216, 'v', 'R_{S}', '1 kΩ').wire([260, 236], [260, 280]).cur(260, 111, 'd', 'I_{D}');
  c.wire([220, 150], [150, 150], [150, 196]).res(150, 216, 'v', 'R_{G}', '1 MΩ', 'l').wire([150, 236], [150, 280], [260, 280]);
  c.dot(260, 280).wire([260, 280], [260, 290]).gnd(260, 290);
});

const F7_PONT = circuit(460, 325, (c) => {
  c.wire([150, 56], [280, 56]).dot(215, 56).wire([215, 56], [215, 44]).rail(215, 44, 'V_{DD} = 15 V');
  c.wire([150, 56], [150, 72]).res(150, 92, 'v', 'R_{1}', '400 kΩ', 'l').wire([150, 112], [150, 192]).dot(150, 150).wire([150, 150], [240, 150]);
  c.res(150, 212, 'v', 'R_{2}', '100 kΩ', 'l').wire([150, 232], [150, 286], [280, 286]);
  c.wire([280, 56], [280, 68]).res(280, 88, 'v', 'R_{D}', '1,5 kΩ').wire([280, 108], [280, 126]);
  c.jfet(280, 150).wire([280, 174], [280, 196]).res(280, 216, 'v', 'R_{S}', '1 kΩ').wire([280, 236], [280, 286]);
  c.dot(215, 286).wire([215, 286], [215, 296]).gnd(215, 296);
});

const F7_OHM = circuit(460, 250, (c) => {
  c.wire([90, 220], [412, 220]).wire([90, 220], [90, 26]).wire([406, 215], [412, 220], [406, 225]).wire([85, 32], [90, 26], [95, 32]);
  c.raw('<path d="M330 220L330 50M90 50L330 50M90 163.3L330 163.3M90 201.1L330 201.1" stroke-dasharray="3 4" stroke-width="1"/>');
  c.wire([90, 220], [346, 38.7]);
  c.raw('<path d="M90 220L346 159.6" stroke="var(--acc)"/><path d="M90 220L346 199.9" stroke="var(--sun)"/>');
  c.dot(330, 50).dot(330, 163.3).dot(330, 201.1);
  c.text(82, 54, '0,9 mA', 'end').text(82, 167, '0,3 mA', 'end').text(82, 205, '0,1 mA', 'end').text(82, 237, '0', 'end').text(330, 238, '90 mV', 'middle');
  c.text(100, 32, 'I_{D}').text(418, 224, 'V_{DS}');
  c.text(354, 42, 'V_{GS} = 0 V').text(354, 163, 'V_{GS} = −1 V', 'start', 'var(--acc)').text(354, 204, 'V_{GS} = −2 V', 'start', 'var(--sun)');
});

const F7_ATT = circuit(460, 190, (c) => {
  c.term(100, 60).wire([103.5, 60], [160, 60]).res(180, 60, 'h', 'R_{} = 300 Ω').wire([200, 60], [356.5, 60]).term(360, 60).dot(280, 60);
  c.wire([280, 60], [280, 86]).jfet(280, 110).wire([280, 134], [280, 158]).gnd(280, 158);
  c.wire([240, 110], [203.5, 110]).term(200, 110);
  c.text(90, 64, 'u_{e}', 'end').text(370, 64, 'u_{s}').text(190, 114, 'V_{GS}', 'end');
});

const F7_PAIRE = circuit(520, 335, (c) => {
  c.rail(200, 34, 'V_{DD} = 9 V').wire([200, 34], [200, 54]).res(200, 74, 'v', 'R_{D1}', '3 kΩ', 'l').wire([200, 94], [200, 126]);
  c.rail(320, 34, 'V_{DD} = 9 V').wire([320, 34], [320, 54]).res(320, 74, 'v', 'R_{D2}', '3 kΩ').wire([320, 94], [320, 126]);
  c.jfet(200, 150, false, false).jfet(320, 150, true, false).text(210, 155, 'T_{1}').text(310, 155, 'T_{2}', 'end');
  c.wire([200, 174], [200, 204], [320, 204], [320, 174]).dot(260, 204).text(260, 196, 'S', 'middle');
  c.wire([260, 204], [260, 222]).res(260, 242, 'v', 'R_{}').wire([260, 262], [260, 296]).cur(260, 280, 'd', 'I_{}').rail(260, 296, 'V_{EE} = −9 V', true);
  c.wire([160, 150], [120, 150], [120, 176]).gnd(120, 176);
  c.wire([360, 150], [400, 150], [400, 176]).gnd(400, 176);
  c.cur(200, 111, 'd', 'I_{D1}').cur(320, 111, 'd', 'I_{D2}');
});

// ------------------------------- Figures du TD8 -------------------------------
const F8_JFET = circuit(600, 365, (c) => {
  c.src(70, 240, 'v_{i}').wire([70, 227], [70, 150], [106, 150]).cap(110, 150, 'h', 'C_{1}').wire([114, 150], [260, 150]).dot(180, 150).cur(86, 150, 'r', 'i_{i}');
  c.wire([180, 150], [180, 220]).res(180, 240, 'v', 'R_{G}', '300 kΩ', 'l').wire([180, 260], [180, 334]);
  c.rail(300, 34, 'V_{DD} = 15 V').wire([300, 34], [300, 50]).res(300, 70, 'v', 'R_{D}', '6 kΩ').wire([300, 90], [300, 126]).dot(300, 108);
  c.wire([300, 108], [376, 108]).cap(380, 108, 'h', 'C_{2}').wire([384, 108], [470, 108], [470, 200]).cur(430, 108, 'r', 'i_{o}').res(470, 220, 'v', 'R_{L}', '3 kΩ').wire([470, 240], [470, 334]);
  c.jfet(300, 150).wire([300, 174], [300, 186]).res(300, 206, 'v', 'R_{S1}', '500 Ω').wire([300, 226], [300, 262]).dot(300, 244);
  c.res(300, 282, 'v', 'R_{S2}', '1,5 kΩ', 'l').wire([300, 302], [300, 334]);
  c.wire([300, 244], [372, 244], [372, 284]).cap(372, 288, 'v', 'C_{S}').wire([372, 292], [372, 334]);
  c.wire([70, 253], [70, 334], [470, 334]).dot(180, 334).dot(300, 334).dot(372, 334).wire([300, 334], [300, 342]).gnd(300, 342);
  c.text(480, 100, 'v_{o}');
});

const F8_SUIVEUR = circuit(600, 345, (c) => {
  c.wire([180, 56], [300, 56]).dot(240, 56).wire([240, 56], [240, 44]).rail(240, 44, 'V_{DD} = 10 V');
  c.src(70, 240, 'v_{i}').wire([70, 227], [70, 150], [106, 150]).cap(110, 150, 'h', 'C_{1}').wire([114, 150], [260, 150]).dot(180, 150);
  c.wire([180, 56], [180, 76]).res(180, 96, 'v', 'R_{1}', '', 'l').wire([180, 116], [180, 220]).res(180, 240, 'v', 'R_{2}', '', 'l').wire([180, 260], [180, 316]);
  c.mos(300, 150).wire([300, 126], [300, 56]);
  c.wire([300, 174], [300, 222]).dot(300, 198).res(300, 242, 'v', 'R_{S}').wire([300, 262], [300, 316]);
  c.wire([300, 198], [376, 198]).cap(380, 198, 'h', 'C_{2}').wire([384, 198], [466.5, 198]).term(470, 198).text(480, 202, 'v_{o}');
  c.wire([70, 253], [70, 316], [300, 316]).dot(180, 316).wire([300, 316], [300, 324]).gnd(300, 324);
});

const F8_GC = circuit(600, 330, (c) => {
  c.rail(300, 34, '+V_{DD} = +5 V').wire([300, 34], [300, 50]).res(300, 70, 'v', 'R_{D}', '4 kΩ').wire([300, 90], [300, 126]).dot(300, 108);
  c.wire([300, 108], [376, 108]).cap(380, 108, 'h', 'C_{2}').wire([384, 108], [470, 108], [470, 150]).res(470, 170, 'v', 'R_{L}', '4 kΩ').wire([470, 190], [470, 210]).gnd(470, 210);
  c.text(482, 122, 'v_{o}');
  c.mos(300, 150).wire([260, 150], [232, 150], [232, 170]).gnd(232, 170);
  c.wire([300, 174], [300, 236]).dot(300, 212).res(300, 256, 'v', 'R_{S}', '2 kΩ').wire([300, 276], [300, 300]).rail(300, 300, '−V_{SS} = −5 V', true);
  c.wire([300, 212], [164, 212]).cap(160, 212, 'h', 'C_{1}').wire([156, 212], [90, 212], [90, 237]).src(90, 250, 'v_{i}').wire([90, 263], [90, 284]).gnd(90, 284);
  c.cur(125, 212, 'r', 'i_{i}');
});

const F8_SC = circuit(600, 365, (c) => {
  c.wire([180, 44], [300, 44]).dot(240, 44).wire([240, 44], [240, 32]).rail(240, 32, 'V_{DD} = 20 V');
  c.src(70, 240, 'v_{i}').wire([70, 227], [70, 150], [106, 150]).cap(110, 150, 'h', 'C_{1}').wire([114, 150], [260, 150]).dot(180, 150).cur(86, 150, 'r', 'i_{i}');
  c.wire([180, 44], [180, 76]).res(180, 96, 'v', 'R_{1}', '300 kΩ', 'l').wire([180, 116], [180, 220]).res(180, 240, 'v', 'R_{2}', '100 kΩ', 'l').wire([180, 260], [180, 334]);
  c.wire([300, 44], [300, 52]).res(300, 72, 'v', 'R_{D}', '6 kΩ').wire([300, 92], [300, 126]).dot(300, 110);
  c.wire([300, 110], [376, 110]).cap(380, 110, 'h', 'C_{2}').wire([384, 110], [470, 110], [470, 200]).cur(430, 110, 'r', 'i_{o}').res(470, 220, 'v', 'R_{L}', '20 kΩ').wire([470, 240], [470, 334]);
  c.mos(300, 150).wire([300, 174], [300, 230]).dot(300, 200).res(300, 250, 'v', 'R_{S}', '1 kΩ').wire([300, 270], [300, 334]);
  c.wire([300, 200], [372, 200], [372, 262]).cap(372, 266, 'v', 'C_{S}').wire([372, 270], [372, 334]);
  c.wire([70, 253], [70, 334], [470, 334]).dot(180, 334).dot(300, 334).dot(372, 334).wire([300, 334], [300, 342]).gnd(300, 342);
  c.text(480, 102, 'v_{o}');
});

// Schémas équivalents en petits signaux (corrections).
const P8_JFET = circuit(580, 240, (c) => {
  c.src(70, 130, 'v_{i}').wire([70, 117], [70, 60], [236.5, 60]).term(240, 60).dot(150, 60).wire([150, 60], [150, 110]).res(150, 130, 'v', 'R_{G}').wire([150, 150], [150, 200]);
  c.isrc(330, 94, 'v', 'g_{m} v_{gs}').wire([330, 81], [330, 60], [510, 60]).dot(430, 60);
  c.wire([330, 107], [330, 132]).res(330, 152, 'v', 'R_{S1}').wire([330, 172], [330, 200]);
  c.wire([430, 60], [430, 110]).res(430, 130, 'v', 'R_{D}').wire([430, 150], [430, 200]);
  c.wire([510, 60], [510, 110]).res(510, 130, 'v', 'R_{L}').wire([510, 150], [510, 200]);
  c.wire([70, 143], [70, 200], [510, 200]).dot(150, 200).dot(330, 200).dot(430, 200).dot(250, 200).wire([250, 200], [250, 208]).gnd(250, 208);
  c.text(240, 48, 'G', 'middle').text(330, 50, 'D', 'middle').text(320, 124, 'S', 'end').text(524, 64, 'v_{o}');
  c.text(280, 96, 'v_{gs}', 'middle', 'var(--acc)');
});

const P8_SUIVEUR = circuit(560, 250, (c) => {
  c.src(70, 140, 'v_{i}').wire([70, 127], [70, 70], [216.5, 70]).term(220, 70).dot(140, 70).wire([140, 70], [140, 120]).res(140, 140, 'v', 'R_{1} // R_{2}').wire([140, 160], [140, 210]);
  c.isrc(360, 92, 'v', 'g_{m} v_{gs}').wire([360, 79], [360, 50], [290, 50], [290, 210]);
  c.wire([360, 105], [360, 130], [466.5, 130]).term(470, 130).dot(360, 130).wire([360, 130], [360, 150]).res(360, 170, 'v', 'R_{S}').wire([360, 190], [360, 210]);
  c.wire([70, 153], [70, 210], [360, 210]).dot(140, 210).dot(290, 210).dot(215, 210).wire([215, 210], [215, 218]).gnd(215, 218);
  c.text(220, 58, 'G', 'middle').text(368, 46, 'D').text(350, 126, 'S', 'end').text(480, 134, 'v_{o}');
  c.text(254, 104, 'v_{gs}', 'middle', 'var(--acc)');
});

const P8_GC = circuit(580, 250, (c) => {
  c.src(70, 140, 'v_{i}').wire([70, 127], [70, 70], [257, 70]).dot(150, 70).wire([150, 70], [150, 120]).res(150, 140, 'v', 'R_{S}').wire([150, 160], [150, 210]).cur(110, 70, 'r', 'i_{i}');
  c.isrc(270, 70, 'l', 'g_{m} v_{gs}').wire([283, 70], [500, 70]).dot(400, 70);
  c.wire([400, 70], [400, 120]).res(400, 140, 'v', 'R_{D}').wire([400, 160], [400, 210]);
  c.wire([500, 70], [500, 120]).res(500, 140, 'v', 'R_{L}').wire([500, 160], [500, 210]);
  c.wire([70, 153], [70, 210], [500, 210]).dot(150, 210).dot(400, 210).dot(270, 210).wire([270, 210], [270, 218]).gnd(270, 218);
  c.text(212, 60, 'S', 'middle').text(326, 60, 'D', 'middle').text(288, 232, 'G (à la masse)').text(514, 74, 'v_{o}');
});

// Rappels réutilisés dans les énoncés.
const LOI_JFET = { f: String.raw`I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_{GS,off}}\right)^2`, n: String.raw`Loi du JFET en zone à courant constant (zone active). Cette zone est atteinte si $V_{DS} \ge V_{GS} - V_{GS,off}$.` };
const LOI_MOS_TD = { f: String.raw`I_D = K_n\,(V_{GS} - V_{Th})^2`, n: String.raw`Loi du MOSFET en zone active, écriture du TD. Cette zone est atteinte si $V_{GS} \gt V_{Th}$ et $V_{DS} \ge V_{GS} - V_{Th}$.` };

export default {
  // =========================================================================
  'elec-td7': {
    chapter: 'elec-6',
    td: 'TD7',
    title: String.raw`Polarisation du JFET`,
    intro: String.raw`Ce DS vérifie que tu sais trouver le point de repos d'un JFET dans les trois montages de polarisation (source de grille, autopolarisation, pont), contrôler la zone de fonctionnement, dimensionner les résistances, et utiliser le JFET en résistance commandée ou en source de courant. Partout, $V_{GS,off}$ est la tension de blocage, négative : c'est elle que le poly de TD note $V_P$.`,
    calc: false,
    exos: [
      // ------------------------------------------------------------------
      {
        t: String.raw`Grille polarisée par une source de tension`,
        from: String.raw`dans l'esprit du TD7, exercices 7.3 et 7.4`,
        enonce: [
          { p: String.raw`On étudie le montage de la figure. Le JFET canal N a pour caractéristiques $I_{DSS} = 16\ \mathrm{mA}$ et $V_{GS,off} = -4\ \mathrm{V}$. On donne $V_{DD} = 14\ \mathrm{V}$, $R_D = 2\ \mathrm{k\Omega}$, $R_G = 1\ \mathrm{M\Omega}$ et $E = 2\ \mathrm{V}$ (la borne moins de la source $E$ est du côté de la grille).` },
          { svg: F7_SOURCE, cap: String.raw`JFET canal N à grille polarisée négativement` },
          LOI_JFET,
        ],
        q: [
          { q: String.raw`Avec la loi rappelée, calcule $I_D$ pour $V_{GS} = 0$, $-1$, $-2$, $-3$ et $-4\ \mathrm{V}$. Que représentent physiquement les deux valeurs extrêmes ?`, pts: 1,
            corr: [
              { p: String.raw`Ici $\frac{V_{GS}}{V_{GS,off}} = \frac{V_{GS}}{-4}$, donc la parenthèse vaut $1 + \frac{V_{GS}}{4}$ : elle prend les valeurs $1$, $\frac{3}{4}$, $\frac{1}{2}$, $\frac{1}{4}$ et $0$.` },
              { f: String.raw`I_D = 16 \times \left\{1 \,;\ \tfrac{9}{16} \,;\ \tfrac{1}{4} \,;\ \tfrac{1}{16} \,;\ 0\right\} = 16 \,;\ 9 \,;\ 4 \,;\ 1 \,;\ 0\ \mathrm{mA}`, n: String.raw`Pour $V_{GS} = 0$, $-1$, $-2$, $-3$ et $-4\ \mathrm{V}$ : c'est la caractéristique de transfert, un arc de parabole.` },
              { p: String.raw`À $V_{GS} = 0$, le canal est grand ouvert : le courant est maximal et vaut $I_{DSS}$. À $V_{GS} = V_{GS,off}$, les zones désertées ferment le canal : $I_D = 0$, le transistor est bloqué.` },
              { warn: String.raw`$V_{GS}$ et $V_{GS,off}$ sont tous les deux négatifs : leur rapport est positif et la parenthèse reste entre 0 et 1. Si tu trouves un courant plus grand que $I_{DSS}$, tu as fait une erreur de signe.` },
            ],
            crit: String.raw`Les cinq valeurs (0,5 ; enlève 0,25 par valeur fausse), sens de $I_{DSS}$ et de $V_{GS,off}$ (0,5).` },
          { q: String.raw`Dans le montage, que vaut le courant dans $R_G$ ? Déduis-en $V_{GS}$, puis $I_D$.`, pts: 1,
            corr: [
              { p: String.raw`La jonction grille-canal est polarisée en inverse : $I_G \approx 0$. Il n'y a donc aucune chute de tension dans $R_G$ et le potentiel de grille est celui de la borne moins de la source : $V_G = -E = -2\ \mathrm{V}$.` },
              { p: String.raw`La source du transistor est à la masse ($V_S = 0$), donc $V_{GS} = V_G - V_S = -2\ \mathrm{V}$.` },
              { f: String.raw`I_D = 16\left(1 - \frac{-2}{-4}\right)^2 = 16 \times \frac{1}{4} = 4\ \mathrm{mA}` },
            ],
            crit: String.raw`$I_G = 0$ donc pas de chute de tension dans $R_G$ (0,5), $V_{GS} = -2\ \mathrm{V}$ et $I_D = 4\ \mathrm{mA}$ (0,5).` },
          { q: String.raw`Calcule $V_{DS}$ et vérifie que le transistor est bien en zone à courant constant.`, pts: 1,
            corr: [
              { p: String.raw`Maille de drain : $V_{DD} = R_D\,I_D + V_{DS}$.` },
              { f: String.raw`V_{DS} = V_{DD} - R_D\,I_D = 14 - 2 \times 4 = 6\ \mathrm{V}`, n: String.raw`En kilo-ohms et milliampères, le produit est directement en volts.` },
              { p: String.raw`Condition : $V_{GS} - V_{GS,off} = -2 - (-4) = 2\ \mathrm{V}$. Comme $V_{DS} = 6\ \mathrm{V} \ge 2\ \mathrm{V}$, le transistor est bien en zone à courant constant et la loi utilisée est légitime.` },
            ],
            crit: String.raw`Maille et $V_{DS} = 6\ \mathrm{V}$ (0,5), comparaison à $V_{GS} - V_{GS,off} = 2\ \mathrm{V}$ et conclusion (0,5).` },
          { q: String.raw`On garde $E = 2\ \mathrm{V}$. Jusqu'à quelle valeur peut-on augmenter $R_D$ sans quitter la zone à courant constant ?`, pts: 1,
            corr: [
              { p: String.raw`Tant qu'on reste dans cette zone, $I_D$ ne dépend que de $V_{GS}$ : il reste égal à $4\ \mathrm{mA}$ quelle que soit $R_D$. C'est $V_{DS}$ qui baisse quand $R_D$ augmente.` },
              { f: String.raw`V_{DS} = 14 - 4\,R_D \ge 2 \iff R_D \le \frac{14 - 2}{4} = 3\ \mathrm{k\Omega}` },
              { p: String.raw`Au-delà de $3\ \mathrm{k\Omega}$, le transistor passe en zone ohmique : le courant devient inférieur à $4\ \mathrm{mA}$ et la loi quadratique ne s'applique plus.` },
            ],
            crit: String.raw`$I_D$ indépendant de $R_D$ dans la zone (0,5), $R_D \le 3\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`On remplace la source $E$ par un fil (la grille est reliée à la masse à travers $R_G$) et on prend $R_D = 500\ \Omega$. Quelle valeur minimale de $V_{DD}$ garde le transistor en zone à courant constant ?`, pts: 0.5,
            corr: [
              { p: String.raw`Maintenant $V_{GS} = 0$, donc $I_D = I_{DSS} = 16\ \mathrm{mA}$. La condition devient $V_{DS} \ge 0 - (-4) = 4\ \mathrm{V}$ : c'est la tension de pincement, $|V_{GS,off}|$.` },
              { f: String.raw`V_{DD} = V_{DS} + R_D\,I_{DSS} \ge 4 + 0{,}5 \times 16 = 12\ \mathrm{V}` },
            ],
            crit: String.raw`$I_D = I_{DSS}$ et $V_{DS} \ge 4\ \mathrm{V}$ (0,25), $V_{DD,min} = 12\ \mathrm{V}$ (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Autopolarisation`,
        from: String.raw`dans l'esprit du TD7, exercices 7.1, 7.5 et 7.7`,
        enonce: [
          { p: String.raw`Le JFET canal N de la figure a pour caractéristiques $I_{DSS} = 12\ \mathrm{mA}$ et $V_{GS,off} = -6\ \mathrm{V}$. On donne $V_{DD} = 18\ \mathrm{V}$, $R_D = 2\ \mathrm{k\Omega}$, $R_S = 1\ \mathrm{k\Omega}$ et $R_G = 1\ \mathrm{M\Omega}$. On suppose le transistor en zone à courant constant.` },
          { svg: F7_AUTO, cap: String.raw`Polarisation automatique` },
          LOI_JFET,
        ],
        q: [
          { q: String.raw`Montre que $V_{GS} = -R_S\,I_D$.`, pts: 0.5,
            corr: [
              { p: String.raw`$I_G = 0$ : aucun courant dans $R_G$, donc aucune chute de tension, et $V_G = 0$. Comme $I_S = I_D$, le potentiel de source vaut $V_S = R_S\,I_D$.` },
              { f: String.raw`V_{GS} = V_G - V_S = -R_S\,I_D`, n: String.raw`C'est $R_S$ qui rend $V_{GS}$ négatif, sans source auxiliaire.` },
            ],
            crit: String.raw`$V_G = 0$ justifié par $I_G = 0$ (0,25), $V_S = R_S\,I_D$ et conclusion (0,25).` },
          { q: String.raw`Reporte cette relation dans la loi du JFET, établis l'équation du second degré vérifiée par $I_D$ (en mA), puis résous-la.`, pts: 2,
            corr: [
              { p: String.raw`On travaille en volts, milliampères et kilo-ohms : $V_{GS} = -I_D$.` },
              { f: String.raw`I_D = 12\left(1 - \frac{-I_D}{-6}\right)^2 = 12\left(1 - \frac{I_D}{6}\right)^2 = 12 - 4\,I_D + \frac{I_D^2}{3}` },
              { f: String.raw`\frac{I_D^2}{3} - 5\,I_D + 12 = 0 \iff I_D^2 - 15\,I_D + 36 = 0` },
              { f: String.raw`\Delta = 15^2 - 4 \times 36 = 81 = 9^2 \qquad I_D = \frac{15 \pm 9}{2} = 3\ \mathrm{mA}\ \text{ou}\ 12\ \mathrm{mA}` },
              { warn: String.raw`Le piège est le signe : $\frac{V_{GS}}{V_{GS,off}} = \frac{-I_D}{-6} = +\frac{I_D}{6}$. La parenthèse est donc $1 - \frac{I_D}{6}$, et non $1 + \frac{I_D}{6}$.` },
            ],
            crit: String.raw`Mise en équation avec le bon signe (1), forme $I_D^2 - 15\,I_D + 36 = 0$ (0,5), les deux racines (0,5).` },
          { q: String.raw`Quelle racine faut-il garder ? Justifie, puis donne $V_{GS}$.`, pts: 1,
            corr: [
              { p: String.raw`Avec $I_D = 12\ \mathrm{mA}$, on aurait $V_{GS} = -12\ \mathrm{V}$, plus négatif que $V_{GS,off} = -6\ \mathrm{V}$ : le transistor serait bloqué et le courant nul. Contradiction, on rejette cette racine.` },
              { p: String.raw`Avec $I_D = 3\ \mathrm{mA}$, $V_{GS} = -3\ \mathrm{V}$ est bien compris entre $V_{GS,off}$ et 0.` },
              { f: String.raw`I_D = 3\ \mathrm{mA} \qquad V_{GS} = -3\ \mathrm{V}`, n: String.raw`Vérification : $12\left(1 - \frac{3}{6}\right)^2 = 12 \times \frac{1}{4} = 3\ \mathrm{mA}$.` },
            ],
            crit: String.raw`Rejet de $12\ \mathrm{mA}$ avec l'argument $V_{GS} \lt V_{GS,off}$ (0,5), $I_D = 3\ \mathrm{mA}$ et $V_{GS} = -3\ \mathrm{V}$ (0,5).` },
          { q: String.raw`Calcule les potentiels $V_S$ et $V_D$, puis $V_{DS}$. L'hypothèse de départ est-elle vérifiée ?`, pts: 1,
            corr: [
              { f: String.raw`V_S = R_S\,I_D = 3\ \mathrm{V} \qquad V_D = V_{DD} - R_D\,I_D = 18 - 2 \times 3 = 12\ \mathrm{V}` },
              { f: String.raw`V_{DS} = V_D - V_S = 9\ \mathrm{V}`, n: String.raw`On retrouve la droite de charge : $V_{DS} = V_{DD} - (R_D + R_S)\,I_D = 18 - 3 \times 3$.` },
              { p: String.raw`Condition : $V_{GS} - V_{GS,off} = -3 + 6 = 3\ \mathrm{V}$, et $V_{DS} = 9\ \mathrm{V} \ge 3\ \mathrm{V}$. Le transistor est bien en zone à courant constant.` },
              { warn: String.raw`N'oublie pas $R_S$ dans la maille de drain : écrire $V_{DS} = V_{DD} - R_D\,I_D$ donne $12\ \mathrm{V}$, qui est $V_D$ et non $V_{DS}$.` },
            ],
            crit: String.raw`$V_S$ et $V_D$ (0,5), $V_{DS} = 9\ \mathrm{V}$ et vérification de la zone (0,5).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Polarisation par pont diviseur : analyse puis conception`,
        from: String.raw`dans l'esprit du TD7, exercices 7.8, 7.10 et 7.11`,
        enonce: [
          { p: String.raw`Le JFET canal N de la figure a pour caractéristiques $I_{DSS} = 9\ \mathrm{mA}$ et $V_{GS,off} = -3\ \mathrm{V}$. On donne $V_{DD} = 15\ \mathrm{V}$, $R_1 = 400\ \mathrm{k\Omega}$, $R_2 = 100\ \mathrm{k\Omega}$, $R_D = 1{,}5\ \mathrm{k\Omega}$ et $R_S = 1\ \mathrm{k\Omega}$.` },
          { svg: F7_PONT, cap: String.raw`Polarisation par pont diviseur` },
          LOI_JFET,
        ],
        q: [
          { q: String.raw`Calcule le potentiel de grille $V_G$. Pourquoi la formule du pont diviseur est-elle exacte ici ?`, pts: 0.5,
            corr: [
              { p: String.raw`$I_G = 0$ : $R_1$ et $R_2$ sont parcourues par le même courant, le pont n'est pas chargé par la grille. La formule du diviseur s'applique donc sans approximation.` },
              { f: String.raw`V_G = V_{DD}\,\frac{R_2}{R_1 + R_2} = 15 \times \frac{100}{500} = 3\ \mathrm{V}` },
            ],
            crit: String.raw`Argument $I_G = 0$ (0,25), $V_G = 3\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Exprime $I_D$ en fonction de $V_{GS}$ de deux façons (maille grille-source, puis loi du JFET). Déduis-en l'équation du second degré en $V_{GS}$, résous-la et choisis la bonne racine.`, pts: 2,
            corr: [
              { p: String.raw`Maille grille-source : $V_{GS} = V_G - R_S\,I_D$, soit en volts, milliampères et kilo-ohms $I_D = 3 - V_{GS}$.` },
              { p: String.raw`Loi du JFET : $I_D = 9\left(1 - \frac{V_{GS}}{-3}\right)^2 = 9\left(\frac{3 + V_{GS}}{3}\right)^2 = (3 + V_{GS})^2$.` },
              { f: String.raw`(3 + V_{GS})^2 = 3 - V_{GS} \iff V_{GS}^2 + 7\,V_{GS} + 6 = 0 \iff (V_{GS} + 1)(V_{GS} + 6) = 0` },
              { p: String.raw`Les racines sont $-1\ \mathrm{V}$ et $-6\ \mathrm{V}$. La seconde est plus négative que $V_{GS,off} = -3\ \mathrm{V}$ : le transistor serait bloqué, on la rejette.` },
              { f: String.raw`V_{GS} = -1\ \mathrm{V}` },
            ],
            crit: String.raw`Les deux expressions de $I_D$ (0,5), équation $V_{GS}^2 + 7\,V_{GS} + 6 = 0$ (0,5), racines (0,5), choix justifié (0,5).` },
          { q: String.raw`Donne le point de repos complet : $I_D$, $V_S$, $V_D$ et $V_{DS}$. Vérifie la zone de fonctionnement.`, pts: 1,
            corr: [
              { f: String.raw`I_D = 3 - (-1) = 4\ \mathrm{mA}`, n: String.raw`Vérification par la loi : $9\left(1 - \frac{1}{3}\right)^2 = 9 \times \frac{4}{9} = 4\ \mathrm{mA}$.` },
              { f: String.raw`V_S = R_S\,I_D = 4\ \mathrm{V} \qquad V_D = 15 - 1{,}5 \times 4 = 9\ \mathrm{V} \qquad V_{DS} = 5\ \mathrm{V}` },
              { p: String.raw`Condition : $V_{GS} - V_{GS,off} = -1 + 3 = 2\ \mathrm{V}$, et $V_{DS} = 5\ \mathrm{V} \ge 2\ \mathrm{V}$ : zone à courant constant confirmée.` },
              { warn: String.raw`$V_G = 3\ \mathrm{V}$ est positif, mais $V_{GS}$ reste négatif car la source est à $4\ \mathrm{V}$. Avec un pont, ne confonds jamais $V_G$ et $V_{GS}$.` },
            ],
            crit: String.raw`$I_D = 4\ \mathrm{mA}$ (0,25), $V_S$ et $V_D$ (0,25), $V_{DS} = 5\ \mathrm{V}$ (0,25), zone vérifiée (0,25).` },
          { q: String.raw`Conception. On garde le même JFET et $V_{DD} = 15\ \mathrm{V}$, mais on veut maintenant le point de repos $I_D = 1\ \mathrm{mA}$ et $V_{DS} = 6\ \mathrm{V}$. On impose $R_S = 3\ \mathrm{k\Omega}$ et $R_1 + R_2 = 600\ \mathrm{k\Omega}$. Calcule $V_{GS}$, puis $R_1$, $R_2$ et $R_D$.`, pts: 2,
            corr: [
              { p: String.raw`On inverse la loi du JFET : $\left(1 - \frac{V_{GS}}{V_{GS,off}}\right)^2 = \frac{I_D}{I_{DSS}} = \frac{1}{9}$. Dans la zone utile, la parenthèse est positive, donc elle vaut $\frac{1}{3}$.` },
              { f: String.raw`V_{GS} = V_{GS,off}\left(1 - \sqrt{\frac{I_D}{I_{DSS}}}\right) = -3 \times \frac{2}{3} = -2\ \mathrm{V}` },
              { p: String.raw`Potentiel de source : $V_S = R_S\,I_D = 3\ \mathrm{V}$. Potentiel de grille : $V_G = V_{GS} + V_S = 1\ \mathrm{V}$.` },
              { f: String.raw`R_2 = (R_1 + R_2)\,\frac{V_G}{V_{DD}} = \frac{600}{15} = 40\ \mathrm{k\Omega} \qquad R_1 = 600 - 40 = 560\ \mathrm{k\Omega}` },
              { f: String.raw`R_D = \frac{V_{DD} - V_{DS} - V_S}{I_D} = \frac{15 - 6 - 3}{1} = 6\ \mathrm{k\Omega}` },
              { p: String.raw`Vérification : $V_{GS} - V_{GS,off} = 1\ \mathrm{V}$ et $V_{DS} = 6\ \mathrm{V}$ est bien au-dessus.` },
              { warn: String.raw`Prendre la parenthèse égale à $-\frac{1}{3}$ donnerait $V_{GS} = -4\ \mathrm{V}$, au-delà du blocage : c'est la racine parasite, la même que celle qu'on rejette dans le second degré.` },
            ],
            crit: String.raw`$V_{GS} = -2\ \mathrm{V}$ (0,5), $V_S$ et $V_G$ (0,5), $R_1$ et $R_2$ (0,5), $R_D$ (0,5).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`JFET en résistance commandée`,
        from: String.raw`dans l'esprit du TD7, exercice 7.2`,
        enonce: [
          { p: String.raw`On utilise un JFET canal N dans sa région ohmique, c'est-à-dire pour de très petites tensions $V_{DS}$. Ses caractéristiques sont alors des droites passant par l'origine. Pour $V_{DS} = 90\ \mathrm{mV}$, on lit $I_D = 0{,}9\ \mathrm{mA}$, $0{,}3\ \mathrm{mA}$ ou $0{,}1\ \mathrm{mA}$ selon la valeur de $V_{GS}$.` },
          { svg: F7_OHM, cap: String.raw`Caractéristiques du JFET en région ohmique` },
          { p: String.raw`Ce transistor est placé dans le montage atténuateur ci-dessous, avec $R = 300\ \Omega$. La tension d'entrée $u_e$ est sinusoïdale, d'amplitude $40\ \mathrm{mV}$. La tension continue $V_{GS}$ est appliquée sur la grille.` },
          { svg: F7_ATT, cap: String.raw`Atténuateur commandé par $V_{GS}$ (tensions référencées à la masse)` },
        ],
        q: [
          { q: String.raw`Détermine la résistance $r_{DS}$ du canal, entre drain et source, pour chacune des trois valeurs de $V_{GS}$.`, pts: 1,
            corr: [
              { p: String.raw`Chaque caractéristique est une droite passant par l'origine : le canal se comporte comme une résistance $r_{DS} = \frac{V_{DS}}{I_D}$, l'inverse de la pente.` },
              { f: String.raw`r_{DS} = \frac{90\ \mathrm{mV}}{0{,}9\ \mathrm{mA}} = 100\ \Omega \qquad \frac{90}{0{,}3} = 300\ \Omega \qquad \frac{90}{0{,}1} = 900\ \Omega`, n: String.raw`Pour $V_{GS} = 0$, $-1\ \mathrm{V}$ et $-2\ \mathrm{V}$. Des millivolts divisés par des milliampères donnent directement des ohms.` },
            ],
            crit: String.raw`Méthode $r_{DS} = \frac{V_{DS}}{I_D}$ (0,25), trois valeurs (0,25 chacune).` },
          { q: String.raw`Exprime $u_s$ en fonction de $u_e$, $R$ et $r_{DS}$. Calcule l'atténuation $\frac{u_s}{u_e}$ et l'amplitude de $u_s$ dans les trois cas.`, pts: 1,
            corr: [
              { p: String.raw`La sortie est à vide : $R$ et $r_{DS}$ sont en série et forment un pont diviseur.` },
              { f: String.raw`u_s = u_e\,\frac{r_{DS}}{r_{DS} + R}` },
              { list: [
                String.raw`$V_{GS} = 0$ : $\frac{100}{400} = 0{,}25$, soit $u_s = 10\ \mathrm{mV}$.`,
                String.raw`$V_{GS} = -1\ \mathrm{V}$ : $\frac{300}{600} = 0{,}5$, soit $u_s = 20\ \mathrm{mV}$.`,
                String.raw`$V_{GS} = -2\ \mathrm{V}$ : $\frac{900}{1200} = 0{,}75$, soit $u_s = 30\ \mathrm{mV}$.`,
              ] },
              { warn: String.raw`La sortie est prise aux bornes du transistor : c'est $r_{DS}$ qui va au numérateur, pas $R$.` },
            ],
            crit: String.raw`Formule du pont (0,25), trois atténuations et amplitudes (0,25 chacune).` },
          { q: String.raw`Explique pourquoi $r_{DS}$ augmente quand $V_{GS}$ devient plus négatif. Que vaut $u_s$ si $V_{GS}$ atteint $V_{GS,off}$ ?`, pts: 0.5,
            corr: [
              { p: String.raw`Plus $V_{GS}$ est négatif, plus la jonction grille-canal est polarisée en inverse : les zones désertées s'élargissent, le canal se rétrécit et sa résistance augmente.` },
              { p: String.raw`À $V_{GS} = V_{GS,off}$, le canal est fermé : $r_{DS}$ devient infinie, plus aucun courant ne traverse $R$ et $u_s = u_e$ (amplitude $40\ \mathrm{mV}$, atténuation égale à 1).` },
            ],
            crit: String.raw`Canal qui se rétrécit (0,25), $u_s = u_e$ au blocage (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Paire de JFET à sources reliées`,
        from: String.raw`dans l'esprit du TD7, exercice 7.6 (miroir de courant)`,
        enonce: [
          { p: String.raw`Les deux JFET canal N $T_1$ et $T_2$ sont identiques : $I_{DSS} = 4\ \mathrm{mA}$ et $V_{GS,off} = -2\ \mathrm{V}$. Leurs grilles sont à la masse et leurs sources sont reliées au point $S$. On donne $V_{DD} = 9\ \mathrm{V}$, $V_{EE} = -9\ \mathrm{V}$ et $R_{D1} = R_{D2} = 3\ \mathrm{k\Omega}$. Les deux transistors travaillent en zone à courant constant.` },
          { svg: F7_PAIRE, cap: String.raw`Deux JFET identiques polarisés par une résistance commune $R$` },
          LOI_JFET,
        ],
        q: [
          { q: String.raw`Montre que $V_{GS1} = V_{GS2}$, puis que les deux courants de drain sont égaux.`, pts: 0.5,
            corr: [
              { p: String.raw`Les deux grilles sont à la masse ($V_{G1} = V_{G2} = 0$) et les deux sources sont au même potentiel $V_S$. Donc $V_{GS1} = V_{GS2} = -V_S$.` },
              { p: String.raw`Les transistors sont identiques et tous deux en zone à courant constant, où $I_D$ ne dépend que de $V_{GS}$ : $I_{D1} = I_{D2}$.` },
            ],
            crit: String.raw`Égalité des $V_{GS}$ (0,25), égalité des courants avec l'argument « même loi, même $V_{GS}$ » (0,25).` },
          { q: String.raw`On veut $I_{D1} = I_{D2} = 1\ \mathrm{mA}$. Calcule $V_{GS}$, le potentiel $V_S$, puis la résistance $R$ nécessaire.`, pts: 1,
            corr: [
              { p: String.raw`Loi du JFET : $\left(1 - \frac{V_{GS}}{-2}\right)^2 = \frac{1}{4}$, donc $1 + \frac{V_{GS}}{2} = \frac{1}{2}$ et $V_{GS} = -1\ \mathrm{V}$.` },
              { p: String.raw`Comme $V_G = 0$ : $V_S = -V_{GS} = +1\ \mathrm{V}$. La résistance $R$ est traversée par la somme des deux courants de source : $I = I_{D1} + I_{D2} = 2\ \mathrm{mA}$.` },
              { f: String.raw`R = \frac{V_S - V_{EE}}{I} = \frac{1 - (-9)}{2} = 5\ \mathrm{k\Omega}` },
              { warn: String.raw`Deux pièges : le courant dans $R$ est $2\ \mathrm{mA}$ et non $1\ \mathrm{mA}$, et la tension à ses bornes est $V_S - V_{EE} = 10\ \mathrm{V}$, pas $9\ \mathrm{V}$.` },
            ],
            crit: String.raw`$V_{GS} = -1\ \mathrm{V}$ et $V_S = 1\ \mathrm{V}$ (0,5), courant $2\ \mathrm{mA}$ et $R = 5\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`Donne le potentiel de chaque nœud par rapport à la masse (grilles, point $S$, drains), puis $V_{DS}$. La zone à courant constant est-elle confirmée ?`, pts: 1,
            corr: [
              { list: [
                String.raw`Grilles : $V_{G1} = V_{G2} = 0$.`,
                String.raw`Point $S$ : $V_S = 1\ \mathrm{V}$.`,
                String.raw`Drains : $V_{D1} = V_{D2} = V_{DD} - R_D\,I_D = 9 - 3 \times 1 = 6\ \mathrm{V}$.`,
              ] },
              { f: String.raw`V_{DS} = 6 - 1 = 5\ \mathrm{V} \ge V_{GS} - V_{GS,off} = -1 + 2 = 1\ \mathrm{V}`, n: String.raw`Les deux transistors sont bien en zone à courant constant.` },
            ],
            crit: String.raw`Potentiels des drains (0,5), $V_{DS} = 5\ \mathrm{V}$ et vérification (0,5).` },
          { q: String.raw`On remplace $R_{D2}$ par une résistance plus grande. Pourquoi $I_{D2}$ ne change-t-il pas ? Jusqu'à quelle valeur de $R_{D2}$ est-ce vrai ?`, pts: 0.5,
            corr: [
              { p: String.raw`Les équations qui fixent $V_{GS}$ et $I_D$ (loi du JFET et maille de $R$) ne contiennent pas $R_{D2}$. Tant que $T_2$ reste en zone à courant constant, il impose $1\ \mathrm{mA}$ dans sa charge : c'est une source de courant.` },
              { f: String.raw`V_{DS2} \ge 1\ \mathrm{V} \iff V_{D2} = 9 - R_{D2} \times 1 \ge V_S + 1 = 2\ \mathrm{V} \iff R_{D2} \le 7\ \mathrm{k\Omega}` },
            ],
            crit: String.raw`Argument de la source de courant (0,25), $R_{D2} \le 7\ \mathrm{k\Omega}$ (0,25).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 7.2 : Région ohmique d'un JFET`, find: 'Exercice 7.2 : Région ohmique d’un JFET', page: 68, lvl: 1,
          why: String.raw`Tu sais lire $r_{DS}$ sur les caractéristiques et utiliser le JFET comme résistance commandée dans un pont diviseur.` },
        { ref: String.raw`Exercice 7.4 : Polarisation d'un JFET`, find: 'Exercice 7.4 : Polarisation d’un JFET', page: 70, lvl: 1,
          why: String.raw`Tu sais relier $V_{GS} = 0$ à $I_{DSS}$ et écrire la condition de zone à courant constant pour trouver la tension $V_{DD}$ minimale.` },
        { ref: String.raw`Exercice 7.5 : Polarisation automatique`, find: 'Exercice 7.5 : Polarisation automatique', page: 71, lvl: 2,
          why: String.raw`L'exercice type : $V_{GS} = -R_S\,I_D$, second degré, choix de la racine physique, puis $V_{DS}$ par la maille de drain.` },
        { ref: String.raw`Exercice 7.6 : Miroir de courant`, find: 'Exercice 7.6 : Miroir de courant', page: 71, lvl: 2,
          why: String.raw`Tu sais raisonner sur deux JFET identiques avec une alimentation négative et donner le potentiel de chaque nœud.` },
        { ref: String.raw`Exercice 7.8 : Polarisation par diviseur de tension`, find: 'Exercice 7.8 : Polarisation par diviseur de tension', page: 74, lvl: 2,
          why: String.raw`Même méthode avec $V_G$ non nul. Refais les calculs toi-même : la correction du poly contient des coquilles dans les valeurs numériques.` },
        { ref: String.raw`Exercice 7.11 : Conception d'un amplificateur à polarisation par pont`, find: 'Exercice 7.11 : Conception d’un amplificateur à polarisation par pont', page: 80, lvl: 3,
          why: String.raw`Le problème inverse : partir du point de repos voulu, inverser la loi du JFET et dimensionner $R_1$, $R_2$ et $R_D$.` },
      ],
    },
  },

  // =========================================================================
  'elec-td8': {
    chapter: 'elec-6',
    td: 'TD8',
    title: String.raw`Le FET en régime dynamique`,
    intro: String.raw`Ce DS vérifie que tu sais passer du point de repos au schéma équivalent en petits signaux d'un amplificateur à JFET ou à MOSFET, puis calculer la transconductance, les gains en tension et en courant et les résistances d'entrée et de sortie, pour les montages source commune, drain commun et grille commune. La loi du transistor à utiliser est rappelée dans chaque énoncé.`,
    calc: false,
    exos: [
      // ------------------------------------------------------------------
      {
        t: String.raw`Amplificateur à JFET, résistance de source partiellement découplée`,
        from: String.raw`dans l'esprit du TD8, exercice 8.3`,
        enonce: [
          { p: String.raw`Le JFET canal N de la figure a pour caractéristiques $I_{DSS} = 9\ \mathrm{mA}$, $V_{GS,off} = -3\ \mathrm{V}$ (tension de blocage, notée $V_P$ dans le poly) et $\lambda = 0$ (résistance $r_0$ infinie). On donne $V_{DD} = 15\ \mathrm{V}$, $R_G = 300\ \mathrm{k\Omega}$, $R_D = 6\ \mathrm{k\Omega}$, $R_{S1} = 500\ \Omega$, $R_{S2} = 1{,}5\ \mathrm{k\Omega}$ et $R_L = 3\ \mathrm{k\Omega}$. Aux fréquences de travail, les trois condensateurs se comportent comme des courts-circuits.` },
          { svg: F8_JFET, cap: String.raw`Amplificateur source commune à JFET` },
          LOI_JFET,
        ],
        q: [
          { q: String.raw`Étude statique. Vérifie que $I_D = 1\ \mathrm{mA}$ est bien le courant de repos, puis donne $V_{GS}$ et $V_{DS}$ et contrôle la zone de fonctionnement.`, pts: 1,
            corr: [
              { p: String.raw`En continu, les condensateurs sont des circuits ouverts : le générateur, $R_L$ et $C_S$ disparaissent, et la résistance de source vaut $R_{S1} + R_{S2} = 2\ \mathrm{k\Omega}$. Comme $I_G = 0$, $V_G = 0$ et $V_{GS} = -(R_{S1} + R_{S2})\,I_D$.` },
              { p: String.raw`Avec $I_D = 1\ \mathrm{mA}$ : $V_{GS} = -2\ \mathrm{V}$. La loi du JFET donne alors $9\left(1 - \frac{-2}{-3}\right)^2 = 9 \times \frac{1}{9} = 1\ \mathrm{mA}$ : les deux relations sont satisfaites, c'est bien le point de repos.` },
              { f: String.raw`V_{DS} = V_{DD} - (R_D + R_{S1} + R_{S2})\,I_D = 15 - 8 \times 1 = 7\ \mathrm{V}`, n: String.raw`$V_{GS} - V_{GS,off} = 1\ \mathrm{V}$ et $7\ \mathrm{V} \ge 1\ \mathrm{V}$ : zone à courant constant.` },
              { warn: String.raw`En statique, $C_S$ est un circuit ouvert : $R_{S2}$ compte dans la polarisation. Elle n'est court-circuitée qu'en alternatif.` },
            ],
            crit: String.raw`$V_{GS} = -2\ \mathrm{V}$ avec les deux résistances de source (0,25), cohérence avec la loi (0,25), $V_{DS} = 7\ \mathrm{V}$ (0,25), zone (0,25).` },
          { q: String.raw`Établis l'expression de la transconductance $g_m = \frac{dI_D}{dV_{GS}}$ à partir de la loi du JFET, puis calcule-la au point de repos.`, pts: 1,
            corr: [
              { p: String.raw`On dérive $I_{DSS}\left(1 - \frac{V_{GS}}{V_{GS,off}}\right)^2$ par rapport à $V_{GS}$ : le carré donne un facteur 2 et la dérivée de la parenthèse vaut $-\frac{1}{V_{GS,off}}$.` },
              { f: String.raw`g_m = -\frac{2\,I_{DSS}}{V_{GS,off}}\left(1 - \frac{V_{GS}}{V_{GS,off}}\right) = \frac{2 \times 9}{3} \times \frac{1}{3} = 2\ \mathrm{mS}`, n: String.raw`Des milliampères par volt : $2\ \mathrm{mS} = 2\ \mathrm{mA/V}$. Le résultat est positif car $V_{GS,off}$ est négatif.` },
            ],
            crit: String.raw`Expression littérale (0,5), $g_m = 2\ \mathrm{mS}$ (0,5).` },
          { q: String.raw`Dessine le schéma équivalent en petits signaux du montage.`, pts: 0.5,
            corr: [
              { list: [
                String.raw`Condensateurs remplacés par des fils, $V_{DD}$ reliée à la masse.`,
                String.raw`Entre G et S : rien (circuit ouvert, $I_G = 0$). Entre D et S : la source de courant $g_m\,v_{gs}$, dirigée du drain vers la source.`,
                String.raw`$R_{S2}$ est court-circuitée par $C_S$ : il ne reste que $R_{S1}$ entre la source et la masse. $R_D$ et $R_L$ se retrouvent en parallèle entre le drain et la masse.`,
              ] },
              { svg: P8_JFET, cap: String.raw`Schéma équivalent en petits signaux ($v_{gs}$ est la tension entre G et S)` },
            ],
            crit: String.raw`Source de courant bien placée et grille ouverte (0,25), $R_{S1}$ seule côté source et $R_D /\!/ R_L$ côté drain (0,25).` },
          { q: String.raw`Exprime $v_{gs}$ en fonction de $v_i$, puis établis le gain en tension $A_v = \frac{v_o}{v_i}$. Fais l'application numérique.`, pts: 1.5,
            corr: [
              { p: String.raw`Maille d'entrée : $R_{S1}$ est traversée par le courant $g_m\,v_{gs}$, donc $v_i = v_{gs} + R_{S1}\,g_m\,v_{gs}$.` },
              { f: String.raw`v_{gs} = \frac{v_i}{1 + g_m\,R_{S1}}` },
              { p: String.raw`Côté sortie, le courant $g_m\,v_{gs}$ descend du drain vers la source : il est tiré à travers $R_D /\!/ R_L = \frac{6 \times 3}{6 + 3} = 2\ \mathrm{k\Omega}$, d'où $v_o = -g_m\,v_{gs}\,(R_D /\!/ R_L)$.` },
              { f: String.raw`A_v = -\frac{g_m\,(R_D /\!/ R_L)}{1 + g_m\,R_{S1}} = -\frac{2 \times 2}{1 + 2 \times 0{,}5} = -2`, n: String.raw`Le signe moins traduit l'opposition de phase entre la sortie et l'entrée.` },
              { warn: String.raw`Ici $v_{gs}$ n'est pas égal à $v_i$ : une partie de $v_i$ se retrouve aux bornes de $R_{S1}$. Et la charge du drain est $R_D /\!/ R_L$, pas $R_D$ seule.` },
            ],
            crit: String.raw`Relation entre $v_{gs}$ et $v_i$ (0,5), expression littérale du gain avec $R_D /\!/ R_L$ et le signe (0,5), $A_v = -2$ (0,5).` },
          { q: String.raw`Détermine la résistance d'entrée $R_i$ vue par le générateur, la résistance de sortie $R_o$ vue par la charge $R_L$, puis le gain en courant $A_i = \frac{i_o}{i_i}$ ($i_i$ est le courant fourni par le générateur, $i_o$ le courant dans $R_L$).`, pts: 1,
            corr: [
              { p: String.raw`Entrée : la grille ne consomme aucun courant, le générateur ne débite que dans $R_G$. Donc $R_i = R_G = 300\ \mathrm{k\Omega}$.` },
              { p: String.raw`Sortie : on éteint $v_i$. Alors $v_{gs}\,(1 + g_m\,R_{S1}) = 0$, donc $v_{gs} = 0$ et la source de courant est éteinte (circuit ouvert). Vu de $R_L$, il ne reste que $R_D$ : $R_o = R_D = 6\ \mathrm{k\Omega}$.` },
              { f: String.raw`A_i = \frac{i_o}{i_i} = \frac{v_o / R_L}{v_i / R_G} = A_v\,\frac{R_G}{R_L} = -2 \times \frac{300}{3} = -200` },
            ],
            crit: String.raw`$R_i$ (0,25), $R_o$ (0,25), expression de $A_i$ et valeur $-200$ (0,5).` },
          { q: String.raw`On déplace $C_S$ pour découpler toute la résistance de source, $R_{S1}$ comprise. Que devient $A_v$ ? Quel est donc l'effet de $R_{S1}$ ?`, pts: 0.5,
            corr: [
              { p: String.raw`La source est alors à la masse en alternatif : $v_{gs} = v_i$ et $A_v = -g_m\,(R_D /\!/ R_L) = -2 \times 2 = -4$.` },
              { p: String.raw`La résistance non découplée $R_{S1}$ divise le gain par $1 + g_m\,R_{S1} = 2$. En échange, le gain dépend moins de $g_m$, donc du transistor et du point de repos.` },
            ],
            crit: String.raw`$A_v = -4$ (0,25), rôle de $R_{S1}$ : gain divisé par $1 + g_m\,R_{S1}$ (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Suiveur à MOSFET : conception puis étude dynamique`,
        from: String.raw`dans l'esprit du TD8, exercice 8.2`,
        enonce: [
          { p: String.raw`Le MOSFET canal N à enrichissement de la figure est monté en drain commun : la sortie est prise sur la source.` },
          { svg: F8_SUIVEUR, cap: String.raw`Montage drain commun (source suiveuse)` },
          LOI_MOS_TD,
          { p: String.raw`Données : $K_n = 0{,}25\ \mathrm{mA/V^2}$, $V_{Th} = 1\ \mathrm{V}$, $\lambda = 0$ et $V_{DD} = 10\ \mathrm{V}$. On veut le point de repos $I_D = 1\ \mathrm{mA}$ et $V_{DS} = 6\ \mathrm{V}$, et on impose $R_1 /\!/ R_2 = 210\ \mathrm{k\Omega}$. Les condensateurs sont des courts-circuits en alternatif.` },
        ],
        q: [
          { q: String.raw`Calcule $R_S$, puis la tension $V_{GS}$ nécessaire. Vérifie la zone de fonctionnement.`, pts: 1,
            corr: [
              { p: String.raw`Le drain est relié directement à $V_{DD}$ : $V_S = V_{DD} - V_{DS} = 4\ \mathrm{V}$, et comme $I_S = I_D$ :` },
              { f: String.raw`R_S = \frac{V_S}{I_D} = \frac{4}{1} = 4\ \mathrm{k\Omega}` },
              { p: String.raw`Loi du MOSFET : $(V_{GS} - V_{Th})^2 = \frac{I_D}{K_n} = 4$. Le transistor conduit, donc $V_{GS} - V_{Th} = +2\ \mathrm{V}$.` },
              { f: String.raw`V_{GS} = 3\ \mathrm{V}`, n: String.raw`Zone active : $V_{GS} \gt V_{Th}$ et $V_{DS} = 6\ \mathrm{V} \ge V_{GS} - V_{Th} = 2\ \mathrm{V}$.` },
            ],
            crit: String.raw`$R_S = 4\ \mathrm{k\Omega}$ (0,5), $V_{GS} = 3\ \mathrm{V}$ avec le choix de la racine positive (0,25), zone (0,25).` },
          { q: String.raw`Déduis-en $V_G$, puis $R_1$ et $R_2$.`, pts: 1.5,
            corr: [
              { f: String.raw`V_G = V_{GS} + V_S = 3 + 4 = 7\ \mathrm{V}` },
              { p: String.raw`$I_G = 0$, donc le pont n'est pas chargé : $\frac{R_2}{R_1 + R_2} = \frac{V_G}{V_{DD}} = 0{,}7$.` },
              { p: String.raw`Astuce : $R_1 /\!/ R_2 = R_1 \times \frac{R_2}{R_1 + R_2} = 0{,}7\,R_1$.` },
              { f: String.raw`R_1 = \frac{210}{0{,}7} = 300\ \mathrm{k\Omega} \qquad 0{,}3\,R_2 = 0{,}7\,R_1 \Rightarrow R_2 = 700\ \mathrm{k\Omega}`, n: String.raw`Vérification : $\frac{300 \times 700}{1000} = 210\ \mathrm{k\Omega}$.` },
            ],
            crit: String.raw`$V_G = 7\ \mathrm{V}$ (0,5), $R_1 = 300\ \mathrm{k\Omega}$ (0,5), $R_2 = 700\ \mathrm{k\Omega}$ (0,5).` },
          { q: String.raw`Calcule la transconductance $g_m$ au point de repos.`, pts: 0.5,
            corr: [
              { f: String.raw`g_m = \frac{dI_D}{dV_{GS}} = 2\,K_n\,(V_{GS} - V_{Th}) = 2 \times 0{,}25 \times 2 = 1\ \mathrm{mS}` },
              { warn: String.raw`Le facteur 2 vient de la dérivée du carré. Il dépend de l'écriture de la loi : redérive toujours $g_m$ à partir de la formule de l'énoncé.` },
            ],
            crit: String.raw`Dérivée correcte (0,25), $g_m = 1\ \mathrm{mS}$ (0,25).` },
          { q: String.raw`Dessine le schéma équivalent en petits signaux, puis établis le gain en tension à vide $A_v = \frac{v_o}{v_i}$. Fais l'application numérique.`, pts: 1.5,
            corr: [
              { svg: P8_SUIVEUR, cap: String.raw`Schéma équivalent : le drain est à la masse en alternatif, la sortie est sur la source` },
              { p: String.raw`La grille est au potentiel $v_i$ et la source au potentiel $v_o$ : $v_{gs} = v_i - v_o$. Le courant $g_m\,v_{gs}$ traverse $R_S$ : $v_o = R_S\,g_m\,v_{gs} = g_m\,R_S\,(v_i - v_o)$.` },
              { f: String.raw`A_v = \frac{g_m\,R_S}{1 + g_m\,R_S} = \frac{1 \times 4}{1 + 4} = 0{,}8`, n: String.raw`Gain positif et un peu inférieur à 1 : la sortie suit l'entrée, d'où le nom de suiveur.` },
            ],
            crit: String.raw`Schéma avec drain à la masse et source de courant (0,5), $v_{gs} = v_i - v_o$ et mise en équation (0,5), $A_v = 0{,}8$ (0,5).` },
          { q: String.raw`Montre que la résistance de sortie vaut $R_o = R_S /\!/ \frac{1}{g_m}$ et calcule-la. On branche ensuite une charge $R_L = 4\ \mathrm{k\Omega}$ entre la sortie et la masse : que devient le gain ?`, pts: 1,
            corr: [
              { p: String.raw`On éteint $v_i$ (grille à la masse) et on applique une tension $v_t$ sur la sortie : $v_{gs} = -v_t$. Le courant fourni vaut $i_t = \frac{v_t}{R_S} - g_m\,v_{gs} = v_t\left(\frac{1}{R_S} + g_m\right)$.` },
              { f: String.raw`R_o = \frac{v_t}{i_t} = \left(\frac{1}{R_S} + g_m\right)^{-1} = R_S /\!/ \frac{1}{g_m} = \frac{4 \times 1}{4 + 1} = 0{,}8\ \mathrm{k\Omega} = 800\ \Omega` },
              { p: String.raw`Avec la charge, $R_S$ est remplacée par $R_S /\!/ R_L = 2\ \mathrm{k\Omega}$ dans la formule du gain :` },
              { f: String.raw`A_v = \frac{1 \times 2}{1 + 1 \times 2} = \frac{2}{3} \approx 0{,}67`, n: String.raw`Vérification par le générateur de Thévenin de sortie : $0{,}8 \times \frac{R_L}{R_L + R_o} = 0{,}8 \times \frac{4}{4{,}8} = \frac{2}{3}$.` },
            ],
            crit: String.raw`Démonstration de $R_o$ (0,5), $R_o = 800\ \Omega$ (0,25), gain en charge $\frac{2}{3}$ (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Grille commune à alimentation symétrique`,
        from: String.raw`dans l'esprit du TD8, exercice 8.1`,
        enonce: [
          { p: String.raw`Le montage de la figure est alimenté entre $+V_{DD} = +5\ \mathrm{V}$ et $-V_{SS} = -5\ \mathrm{V}$. La grille du MOSFET canal N à enrichissement est reliée à la masse et le signal d'entrée est appliqué sur la source. On donne $R_D = 4\ \mathrm{k\Omega}$, $R_S = 2\ \mathrm{k\Omega}$ et $R_L = 4\ \mathrm{k\Omega}$. Les condensateurs sont des courts-circuits en alternatif.` },
          { svg: F8_GC, cap: String.raw`Amplificateur grille commune à alimentation symétrique` },
          LOI_MOS_TD,
          { p: String.raw`Données du transistor : $K_n = 1\ \mathrm{mA/V^2}$, $V_{Th} = 2\ \mathrm{V}$ et $\lambda = 0$.` },
        ],
        q: [
          { q: String.raw`Étude statique. Écris la relation entre $V_{GS}$ et $I_D$ imposée par le circuit, puis détermine $V_{GS}$ et $I_D$ au repos (équation du second degré, racine à justifier).`, pts: 2,
            corr: [
              { p: String.raw`En continu, $V_G = 0$. La source est reliée à $-V_{SS}$ par $R_S$ : $V_S = -V_{SS} + R_S\,I_D$, donc $V_{GS} = V_{SS} - R_S\,I_D = 5 - 2\,I_D$ (volts, milliampères, kilo-ohms).` },
              { p: String.raw`On pose $x = V_{GS} - V_{Th}$. La loi donne $I_D = x^2$, et la relation du circuit devient $x + 2 = 5 - 2\,x^2$.` },
              { f: String.raw`2\,x^2 + x - 3 = 0 \qquad \Delta = 1 + 24 = 25 \qquad x = \frac{-1 \pm 5}{4} = 1\ \text{ou}\ -1{,}5` },
              { p: String.raw`Le transistor ne conduit que si $V_{GS} \gt V_{Th}$, donc $x \gt 0$ : on garde $x = 1\ \mathrm{V}$. L'autre racine donnerait $V_{GS} = 0{,}5\ \mathrm{V}$, sous le seuil : transistor bloqué.` },
              { f: String.raw`V_{GS} = 3\ \mathrm{V} \qquad I_D = 1\ \mathrm{mA}` },
              { warn: String.raw`L'alimentation négative n'est pas la masse : la tension aux bornes de $R_S$ est $V_S - (-V_{SS}) = V_S + 5$, pas $V_S$.` },
            ],
            crit: String.raw`Relation $V_{GS} = 5 - 2\,I_D$ (0,5), équation du second degré (0,5), racines (0,5), choix justifié et résultat (0,5).` },
          { q: String.raw`Calcule $V_S$, $V_D$ et $V_{DS}$, vérifie la zone active, puis calcule $g_m$.`, pts: 1,
            corr: [
              { f: String.raw`V_S = -V_{GS} = -3\ \mathrm{V} \qquad V_D = V_{DD} - R_D\,I_D = 5 - 4 = 1\ \mathrm{V} \qquad V_{DS} = 4\ \mathrm{V}`, n: String.raw`On retrouve $V_S = -5 + 2 \times 1 = -3\ \mathrm{V}$. Zone active : $V_{DS} = 4\ \mathrm{V} \ge V_{GS} - V_{Th} = 1\ \mathrm{V}$.` },
              { f: String.raw`g_m = 2\,K_n\,(V_{GS} - V_{Th}) = 2 \times 1 \times 1 = 2\ \mathrm{mS}` },
            ],
            crit: String.raw`$V_S$, $V_D$ et $V_{DS}$ (0,5), zone vérifiée (0,25), $g_m = 2\ \mathrm{mS}$ (0,25).` },
          { q: String.raw`Dessine le schéma équivalent en petits signaux. Exprime $v_{gs}$ en fonction de $v_i$, puis établis le gain $A_v = \frac{v_o}{v_i}$ et calcule-le. Le montage est-il inverseur ?`, pts: 1.5,
            corr: [
              { svg: P8_GC, cap: String.raw`Schéma équivalent : la grille est à la masse, l'entrée arrive sur la source` },
              { p: String.raw`La grille est à la masse et la source est au potentiel $v_i$ : $v_{gs} = v_g - v_s = -v_i$.` },
              { p: String.raw`Le courant $g_m\,v_{gs}$ va du drain vers la source ; il est tiré à travers $R_D /\!/ R_L = 2\ \mathrm{k\Omega}$ : $v_o = -g_m\,v_{gs}\,(R_D /\!/ R_L) = +g_m\,(R_D /\!/ R_L)\,v_i$.` },
              { f: String.raw`A_v = +g_m\,(R_D /\!/ R_L) = 2 \times 2 = +4`, n: String.raw`Gain positif : le montage grille commune n'est pas inverseur.` },
              { warn: String.raw`Les deux signes moins se compensent. Dans le poly, la valeur numérique de l'exercice 8.1 est imprimée avec un signe moins alors que la formule établie juste au-dessus est positive : c'est une coquille.` },
            ],
            crit: String.raw`Schéma (0,5), $v_{gs} = -v_i$ (0,25), expression du gain (0,25), $A_v = +4$ et montage non inverseur (0,5).` },
          { q: String.raw`Détermine la résistance d'entrée $R_i = \frac{v_i}{i_i}$ vue par le générateur. Compare avec un montage attaqué sur la grille.`, pts: 1,
            corr: [
              { p: String.raw`Loi des nœuds à la source : le générateur fournit le courant de $R_S$ et celui que le transistor tire, soit $i_i = \frac{v_i}{R_S} - g_m\,v_{gs} = v_i\left(\frac{1}{R_S} + g_m\right)$.` },
              { f: String.raw`R_i = \left(\frac{1}{R_S} + g_m\right)^{-1} = R_S /\!/ \frac{1}{g_m} = \frac{2 \times 0{,}5}{2 + 0{,}5} = 0{,}4\ \mathrm{k\Omega} = 400\ \Omega` },
              { p: String.raw`C'est très faible : en attaquant par la source, on perd la grande résistance d'entrée du FET. Quand l'entrée est sur la grille (source commune, drain commun), $R_i$ vaut $R_G$ ou $R_1 /\!/ R_2$, soit des centaines de kilo-ohms.` },
            ],
            crit: String.raw`Expression de $i_i$ (0,5), $R_i = 400\ \Omega$ (0,25), comparaison (0,25).` },
        ],
      },
      // ------------------------------------------------------------------
      {
        t: String.raw`Source commune à MOSFET avec résistance de sortie $r_0$`,
        from: String.raw`dans l'esprit du TD8, exercice 8.4`,
        enonce: [
          { p: String.raw`Le MOSFET canal N à enrichissement de la figure est polarisé par pont, et sa résistance de source est entièrement découplée par $C_S$. On utilise cette fois l'écriture du cours :` },
          { f: String.raw`I_D = \frac{1}{2}\,K_n\,\frac{W}{L}\,(V_{GS} - V_T)^2`, n: String.raw`Loi du MOSFET en zone active, atteinte si $V_{GS} \gt V_T$ et $V_{DS} \ge V_{GS} - V_T$.` },
          { svg: F8_SC, cap: String.raw`Amplificateur source commune à MOSFET` },
          { p: String.raw`Données : $K_n\,\frac{W}{L} = 1\ \mathrm{mA/V^2}$, $V_T = 1\ \mathrm{V}$ et tension d'Early $V_A = 60\ \mathrm{V}$ ; la résistance de sortie du transistor vaut $r_0 = \frac{V_A}{I_D}$. On donne $V_{DD} = 20\ \mathrm{V}$, $R_1 = 300\ \mathrm{k\Omega}$, $R_2 = 100\ \mathrm{k\Omega}$, $R_D = 6\ \mathrm{k\Omega}$, $R_S = 1\ \mathrm{k\Omega}$ et $R_L = 20\ \mathrm{k\Omega}$. Les condensateurs sont des courts-circuits en alternatif.` },
        ],
        q: [
          { q: String.raw`Étude statique. Calcule $V_G$, puis vérifie que $V_{GS} = 3\ \mathrm{V}$ est bien le point de repos. Donne $I_D$ et $V_{DS}$.`, pts: 1,
            corr: [
              { f: String.raw`V_G = V_{DD}\,\frac{R_2}{R_1 + R_2} = 20 \times \frac{100}{400} = 5\ \mathrm{V}` },
              { p: String.raw`Si $V_{GS} = 3\ \mathrm{V}$, la loi donne $I_D = \frac{1}{2} \times 1 \times (3 - 1)^2 = 2\ \mathrm{mA}$. Côté circuit, $V_S = R_S\,I_D = 2\ \mathrm{V}$ et $V_{GS} = V_G - V_S = 5 - 2 = 3\ \mathrm{V}$ : les deux relations sont cohérentes.` },
              { f: String.raw`I_D = 2\ \mathrm{mA} \qquad V_{DS} = V_{DD} - (R_D + R_S)\,I_D = 20 - 7 \times 2 = 6\ \mathrm{V}`, n: String.raw`Zone active : $V_{DS} = 6\ \mathrm{V} \ge V_{GS} - V_T = 2\ \mathrm{V}$.` },
              { warn: String.raw`N'oublie pas le facteur $\frac{1}{2}$ de cette écriture : sans lui, tu trouves $4\ \mathrm{mA}$ et plus rien n'est cohérent.` },
            ],
            crit: String.raw`$V_G = 5\ \mathrm{V}$ (0,25), cohérence loi et circuit (0,25), $I_D = 2\ \mathrm{mA}$ (0,25), $V_{DS} = 6\ \mathrm{V}$ (0,25).` },
          { q: String.raw`Calcule $g_m$ et $r_0$.`, pts: 0.5,
            corr: [
              { f: String.raw`g_m = \frac{dI_D}{dV_{GS}} = K_n\,\frac{W}{L}\,(V_{GS} - V_T) = 1 \times 2 = 2\ \mathrm{mS}`, n: String.raw`Avec cette écriture, le $\frac{1}{2}$ compense le 2 de la dérivée. On peut aussi écrire $g_m = \frac{2\,I_D}{V_{GS} - V_T}$.` },
              { f: String.raw`r_0 = \frac{V_A}{I_D} = \frac{60}{2} = 30\ \mathrm{k\Omega}` },
            ],
            crit: String.raw`$g_m = 2\ \mathrm{mS}$ (0,25), $r_0 = 30\ \mathrm{k\Omega}$ (0,25).` },
          { q: String.raw`Établis le gain en tension $A_v = \frac{v_o}{v_i}$ en tenant compte de $r_0$, puis calcule-le.`, pts: 1,
            corr: [
              { p: String.raw`En alternatif, $C_S$ met la source à la masse : $v_{gs} = v_i$. La source de courant $g_m\,v_{gs}$ voit en parallèle $r_0$ (entre drain et source), $R_D$ et $R_L$. C'est le schéma du premier exercice sans $R_{S1}$, avec $r_0$ en plus.` },
              { f: String.raw`R_L' = r_0 /\!/ R_D /\!/ R_L : \quad r_0 /\!/ R_D = \frac{30 \times 6}{36} = 5\ \mathrm{k\Omega}, \quad 5 /\!/ 20 = \frac{5 \times 20}{25} = 4\ \mathrm{k\Omega}` },
              { f: String.raw`A_v = -g_m\,R_L' = -2 \times 4 = -8` },
            ],
            crit: String.raw`$v_{gs} = v_i$ et mise en parallèle des trois résistances (0,5), $R_L' = 4\ \mathrm{k\Omega}$ (0,25), $A_v = -8$ (0,25).` },
          { q: String.raw`Donne la résistance d'entrée $R_i$, la résistance de sortie $R_o$ vue par $R_L$, puis le gain en courant $A_i = \frac{i_o}{i_i}$.`, pts: 1,
            corr: [
              { p: String.raw`Entrée : la grille est ouverte, le générateur voit le pont, dont les deux résistances sont en parallèle en alternatif ($V_{DD}$ à la masse).` },
              { f: String.raw`R_i = R_1 /\!/ R_2 = \frac{300 \times 100}{400} = 75\ \mathrm{k\Omega} \qquad R_o = r_0 /\!/ R_D = 5\ \mathrm{k\Omega}`, n: String.raw`Pour $R_o$ : générateur éteint, donc $v_{gs} = 0$ et la source de courant est ouverte ; il reste $r_0$ et $R_D$.` },
              { f: String.raw`A_i = \frac{v_o / R_L}{v_i / R_i} = A_v\,\frac{R_i}{R_L} = -8 \times \frac{75}{20} = -30` },
            ],
            crit: String.raw`$R_i = 75\ \mathrm{k\Omega}$ (0,25), $R_o = 5\ \mathrm{k\Omega}$ (0,25), $A_i = -30$ (0,5).` },
        ],
      },
    ],
    cles: {
      doc: 'elec-poly',
      items: [
        { ref: String.raw`Exercice 8.2 : Amplificateur MOSFET`, find: 'Exercice 8.2 : Amplificateur MOSFET', page: 84, lvl: 1,
          why: String.raw`Tu sais dimensionner $R_S$, $R_1$ et $R_2$ pour un point de repos imposé, calculer $g_m$ et établir le gain d'un suiveur.` },
        { ref: String.raw`Exercice 8.3 : Amplificateur JFET`, find: 'Exercice 8.3 : Amplificateur JFET', page: 87, lvl: 2,
          why: String.raw`L'exercice complet du TD : $g_m$ du JFET, schéma en petits signaux avec une résistance de source en partie découplée, $A_v$, $A_i$, résistances d'entrée et de sortie.` },
        { ref: String.raw`Exercice 8.1 : Amplificateur MOSFET à alimentation symétrique`, find: 'Exercice 8.1 : Amplificateur MOSFET à alimentation symétrique', page: 82, lvl: 2,
          why: String.raw`Tu sais mener l'étude statique avec deux alimentations (second degré, choix de la racine) puis l'étude dynamique d'un montage attaqué par la source.` },
        { ref: String.raw`Exercice 8.4 : Amplificateur MOSFET`, find: 'Exercice 8.4 : Amplificateur MOSFET', page: 88, lvl: 3,
          why: String.raw`Tu sais tenir compte de $r_0 = \frac{V_A}{I_D}$ et d'une résistance $R_G$ entre drain et grille, y compris pour la résistance d'entrée.` },
      ],
    },
  },
};

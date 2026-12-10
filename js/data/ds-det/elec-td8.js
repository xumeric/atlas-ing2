// Détail pas à pas du DS blanc d'électronique TD8 (le FET en régime dynamique).

// ---------------------------------------------------------------------------
// Petits outils SVG : schémas de circuits à fils droits et symboles normalisés.
// Dans les étiquettes, « R_{D} » donne un R italique avec D en indice.
// ---------------------------------------------------------------------------
const ACC = 'var(--acc)', SUN = 'var(--sun)';
const fmt = (s) => s.replace(/([A-Za-z]+)_\{([^}]*)\}/g, '<tspan font-style="italic">$1</tspan><tspan baseline-shift="sub" font-size="10">$2</tspan>');

function circuit(w, h, build) {
  const wires = [], extra = [], solid = [], texts = [];
  const n = (v) => +v.toFixed(1);
  const c = {
    wire(...p) { wires.push('M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')); return c; },
    raw(s) { extra.push(s); return c; },
    dot(x, y) { solid.push(`<circle cx="${x}" cy="${y}" r="2.8"/>`); return c; },
    term(x, y) { extra.push(`<circle cx="${x}" cy="${y}" r="3.5"/>`); return c; },
    text(x, y, s, anchor = 'start', color = '', size = 0) {
      texts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}"${color ? ` fill="${color}"` : ''}${size ? ` font-size="${size}"` : ''}>${fmt(s)}</text>`);
      return c;
    },
    gnd(x, y) { return c.wire([x - 11, y], [x + 11, y]).wire([x - 7, y + 5], [x + 7, y + 5]).wire([x - 3, y + 10], [x + 3, y + 10]); },
    rail(x, y, label, down = false) {
      wires.push(`M${x - 6} ${y}L${x + 6} ${y}L${x} ${y + (down ? 10 : -10)}Z`);
      return c.text(x + 13, y + (down ? 13 : -1), label);
    },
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
    src(x, y, name) {
      extra.push(`<circle cx="${x}" cy="${y}" r="13"/><path d="M${x - 7} ${y}q3.5 -7 7 0t7 0"/>`);
      return c.text(x - 19, y + 4, name, 'end');
    },
    /** Source de courant commandée, flèche vers le bas (du drain vers la source). */
    isrc(x, y, label) {
      extra.push(`<circle cx="${x}" cy="${y}" r="13"/>`);
      c.wire([x, y - 7], [x, y + 7]).wire([x - 4, y + 2], [x, y + 7], [x + 4, y + 2]);
      if (label) c.text(x + 19, y + 4, label);
      return c;
    },
    jfet(xd, y) {
      const xb = xd - 14;
      extra.push(`<path d="M${xb} ${y - 15}L${xb} ${y + 15}" stroke-width="3"/>`);
      c.wire([xb, y - 9], [xd, y - 9], [xd, y - 24]).wire([xb, y + 9], [xd, y + 9], [xd, y + 24]).wire([xd - 40, y], [xb - 3, y]);
      solid.push(`<path d="M${xb - 2} ${y}L${xb - 11} ${y - 4.5}L${xb - 11} ${y + 4.5}Z"/>`);
      return c.text(xd + 6, y - 13, 'D', 'start', '', 11).text(xd + 6, y + 21, 'S', 'start', '', 11).text(xd - 33, y - 6, 'G', 'middle', '', 11);
    },
    mos(xd, y) {
      const xg = xd - 20, xb = xd - 14;
      extra.push(`<path d="M${xb} ${y - 16}L${xb} ${y - 7}M${xb} ${y - 4.5}L${xb} ${y + 4.5}M${xb} ${y + 7}L${xb} ${y + 16}" stroke-width="2.4"/>`);
      c.wire([xg, y - 12], [xg, y + 12]).wire([xd - 40, y], [xg, y]);
      c.wire([xb, y - 11.5], [xd, y - 11.5], [xd, y - 24]).wire([xb, y + 11.5], [xd, y + 11.5], [xd, y + 24]).wire([xb + 3, y], [xd, y], [xd, y + 11.5]);
      solid.push(`<path d="M${xb + 2} ${y}L${xb + 10} ${y - 4}L${xb + 10} ${y + 4}Z"/>`);
      return c.text(xd + 6, y - 13, 'D', 'start', '', 11).text(xd + 6, y + 21, 'S', 'start', '', 11).text(xd - 31, y - 6, 'G', 'middle', '', 11);
    },
    /** Flèche de courant (couleur d'accent) sur un fil : dir = 'd', 'u', 'r' ou 'l' ; side = côté de l'étiquette pour un fil vertical. */
    cur(x, y, dir, label, side = 'l') {
      const P = { d: `M${x - 4.5} ${y - 3}L${x} ${y + 3}L${x + 4.5} ${y - 3}`, u: `M${x - 4.5} ${y + 3}L${x} ${y - 3}L${x + 4.5} ${y + 3}`,
        r: `M${x - 3} ${y - 4.5}L${x + 3} ${y}L${x - 3} ${y + 4.5}`, l: `M${x + 3} ${y - 4.5}L${x - 3} ${y}L${x + 3} ${y + 4.5}` };
      extra.push(`<path d="${P[dir]}" stroke="${ACC}"/>`);
      if (dir === 'd' || dir === 'u') c.text(side === 'l' ? x - 11 : x + 11, y + 4, label, side === 'l' ? 'end' : 'start', ACC);
      else c.text(x, y - 16, label, 'middle', ACC);
      return c;
    },
    /** Flèche de tension (jaune) verticale, de y1 vers y2 (la pointe est en y2). */
    volt(x, y1, y2, label, side = 'r') {
      const s = y2 < y1 ? 1 : -1;
      extra.push(`<path d="M${x} ${y1}L${x} ${y2}M${x - 4} ${y2 + 6 * s}L${x} ${y2}L${x + 4} ${y2 + 6 * s}" stroke="${SUN}"/>`);
      return c.text(side === 'r' ? x + 8 : x - 8, (y1 + y2) / 2 + 4, label, side === 'r' ? 'start' : 'end', SUN);
    },
  };
  build(c);
  return `<svg viewBox="0 0 ${w} ${h}"><g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${wires.join('')}"/>${extra.join('')}</g><g fill="currentColor" stroke="none">${solid.join('')}</g><g fill="currentColor" font-size="13">${texts.join('')}</g></svg>`;
}

// ------------------------------- Exercice 1 -------------------------------
const A_STAT = circuit(520, 330, (c) => {
  c.rail(300, 34, 'V_{DD} = 15 V').wire([300, 34], [300, 50]).res(300, 70, 'v', 'R_{D}', '6 kΩ').wire([300, 90], [300, 126]);
  c.jfet(300, 150).wire([300, 174], [300, 196]).res(300, 216, 'v', 'R_{S1} + R_{S2}', '2 kΩ').wire([300, 236], [300, 290]);
  c.wire([260, 150], [180, 150], [180, 196]).res(180, 216, 'v', 'R_{G}', '300 kΩ', 'l').wire([180, 236], [180, 290], [300, 290]);
  c.dot(300, 290).wire([300, 290], [300, 300]).gnd(300, 300);
  c.cur(300, 108, 'd', 'I_{D} = 1 mA');
  c.text(150, 142, 'V_{G} = 0 V', 'end', SUN).text(332, 122, 'V_{D} = 9 V', 'start', SUN).text(332, 186, 'V_{S} = 2 V', 'start', SUN);
  c.text(222, 170, 'I_{G} = 0', 'middle', ACC);
});

const A_MODELE = circuit(400, 200, (c) => {
  c.term(70, 100).wire([73.5, 100], [156.5, 100]).term(160, 100).text(70, 86, 'G', 'middle');
  c.isrc(260, 100, 'g_{m} v_{gs}').wire([260, 87], [260, 53.5]).term(260, 50).wire([260, 113], [260, 146.5]).term(260, 150);
  c.wire([256.5, 150], [160, 150]).text(274, 54, 'D').text(274, 156, 'S');
  c.volt(160, 146, 108, 'v_{gs}', 'l');
});

const A_PS = circuit(580, 240, (c) => {
  c.src(70, 130, 'v_{i}').wire([70, 117], [70, 60], [236.5, 60]).term(240, 60).dot(150, 60).wire([150, 60], [150, 110]).res(150, 130, 'v', 'R_{G}').wire([150, 150], [150, 200]);
  c.isrc(330, 94, '').wire([330, 81], [330, 60], [510, 60]).dot(430, 60);
  c.wire([330, 107], [330, 132]).res(330, 152, 'v', 'R_{S1}').wire([330, 172], [330, 200]);
  c.wire([430, 60], [430, 110]).res(430, 130, 'v', 'R_{D}').wire([430, 150], [430, 200]);
  c.wire([510, 60], [510, 110]).res(510, 130, 'v', 'R_{L}').wire([510, 150], [510, 200]);
  c.wire([70, 143], [70, 200], [510, 200]).dot(150, 200).dot(330, 200).dot(430, 200).dot(250, 200).wire([250, 200], [250, 208]).gnd(250, 208);
  c.text(240, 48, 'G', 'middle').text(318, 50, 'D', 'middle').text(340, 126, 'S').text(524, 64, 'v_{o}');
  c.text(278, 98, 'v_{gs}', 'middle', SUN);
  c.volt(308, 172, 134, 'R_{S1} g_{m} v_{gs}', 'l');
  c.cur(382, 60, 'l', 'g_{m} v_{gs}').cur(330, 118, 'd', '', 'r');
});

const A_RO = circuit(500, 230, (c) => {
  c.raw(`<circle cx="130" cy="94" r="13" stroke="${ACC}" stroke-dasharray="3 3"/>`);
  c.wire([130, 81], [130, 60], [396.5, 60]).wire([130, 107], [130, 120]).res(130, 140, 'v', 'R_{S1}', '', 'l').wire([130, 160], [130, 180], [396.5, 180]);
  c.dot(290, 60).dot(290, 180).wire([290, 60], [290, 100]).res(290, 120, 'v', 'R_{D}', '6 kΩ').wire([290, 140], [290, 180]);
  c.term(400, 60).term(400, 180).dot(210, 180).wire([210, 180], [210, 188]).gnd(210, 188);
  c.text(150, 98, 'g_{m} v_{gs} = 0', 'start', ACC);
  c.raw(`<path d="M462 120L414 120M421 115L414 120L421 125" stroke="${SUN}"/>`).text(440, 106, 'R_{o} = R_{D}', 'middle', SUN);
});

const A_DEC = circuit(540, 230, (c) => {
  c.src(70, 130, 'v_{i}').wire([70, 117], [70, 60], [196.5, 60]).term(200, 60).dot(130, 60).wire([130, 60], [130, 110]).res(130, 130, 'v', 'R_{G}').wire([130, 150], [130, 190]);
  c.isrc(290, 110, 'g_{m} v_{gs}').wire([290, 97], [290, 60], [470, 60]).wire([290, 123], [290, 190]).dot(390, 60);
  c.wire([390, 60], [390, 110]).res(390, 130, 'v', 'R_{D}').wire([390, 150], [390, 190]);
  c.wire([470, 60], [470, 110]).res(470, 130, 'v', 'R_{L}').wire([470, 150], [470, 190]);
  c.wire([70, 143], [70, 190], [470, 190]).dot(130, 190).dot(290, 190).dot(390, 190).dot(210, 190).wire([210, 190], [210, 198]).gnd(210, 198);
  c.text(200, 48, 'G', 'middle').text(290, 50, 'D', 'middle').text(280, 152, 'S', 'end').text(484, 64, 'v_{o}');
  c.text(232, 104, 'v_{gs} = v_{i}', 'middle', SUN);
});

// ------------------------------- Exercice 2 -------------------------------
const B_STAT = circuit(520, 345, (c) => {
  c.wire([180, 56], [300, 56]).dot(240, 56).wire([240, 56], [240, 44]).rail(240, 44, 'V_{DD} = 10 V');
  c.wire([180, 56], [180, 76]).res(180, 96, 'v', 'R_{1}', '', 'l').wire([180, 116], [180, 220]).res(180, 240, 'v', 'R_{2}', '', 'l').wire([180, 260], [180, 316]);
  c.dot(180, 150).wire([180, 150], [260, 150]).mos(300, 150).wire([300, 126], [300, 56]);
  c.wire([300, 174], [300, 222]).res(300, 242, 'v', 'R_{S}').wire([300, 262], [300, 316], [180, 316]);
  c.dot(240, 316).wire([240, 316], [240, 324]).gnd(240, 324);
  c.cur(300, 208, 'd', 'I_{D} = 1 mA', 'r');
  c.text(312, 96, 'V_{D} = 10 V', 'start', SUN).text(338, 150, 'V_{DS} = 6 V', 'start', SUN).text(338, 180, 'V_{S} = 4 V', 'start', SUN).text(218, 138, 'V_{G}', 'middle', SUN);
});

const B_PONT = circuit(400, 270, (c) => {
  c.rail(200, 40, 'V_{DD} = 10 V').wire([200, 40], [200, 60]).res(200, 80, 'v', 'R_{1}', '', 'l').wire([200, 100], [200, 160]).res(200, 180, 'v', 'R_{2}', '', 'l').wire([200, 200], [200, 230]).gnd(200, 230);
  c.dot(200, 130).wire([200, 130], [296.5, 130]).term(300, 130).text(310, 134, 'V_{G} = 7 V', 'start', SUN);
  c.text(250, 120, 'I_{G} = 0', 'middle', ACC);
  c.volt(224, 100, 62, '3 V').volt(224, 200, 162, '7 V');
});

const B_PS = circuit(560, 250, (c) => {
  c.src(70, 140, 'v_{i}').wire([70, 127], [70, 70], [216.5, 70]).term(220, 70).dot(140, 70).wire([140, 70], [140, 120]).res(140, 140, 'v', 'R_{1} // R_{2}').wire([140, 160], [140, 210]);
  c.isrc(360, 92, 'g_{m} v_{gs}').wire([360, 79], [360, 50], [290, 50], [290, 210]);
  c.wire([360, 105], [360, 130], [466.5, 130]).term(470, 130).dot(360, 130).wire([360, 130], [360, 150]).res(360, 170, 'v', 'R_{S}').wire([360, 190], [360, 210]);
  c.wire([70, 153], [70, 210], [360, 210]).dot(140, 210).dot(290, 210).dot(215, 210).wire([215, 210], [215, 218]).gnd(215, 218);
  c.text(220, 58, 'G : v_{i}', 'middle', SUN).text(368, 46, 'D').text(350, 124, 'S : v_{o}', 'end', SUN).text(480, 134, 'v_{o}');
  c.text(318, 96, 'v_{gs}', 'middle', SUN);
  c.cur(360, 141, 'd', 'g_{m} v_{gs}', 'r');
});

const B_RO = circuit(520, 250, (c) => {
  c.term(150, 100).wire([150, 103.5], [150, 210]).text(150, 88, 'G', 'middle');
  c.isrc(260, 92, 'g_{m} v_{gs}').wire([260, 79], [260, 50], [205, 50], [205, 210]);
  c.wire([260, 105], [260, 130], [410, 130], [410, 157]).dot(260, 130).wire([260, 130], [260, 150]).res(260, 170, 'v', 'R_{S}', '', 'l').wire([260, 190], [260, 210]);
  c.src(410, 170, 'v_{t}').wire([410, 183], [410, 210], [150, 210]).dot(205, 210).dot(260, 210).dot(330, 210).wire([330, 210], [330, 218]).gnd(330, 218);
  c.text(268, 46, 'D').text(250, 126, 'S', 'end');
  c.cur(370, 130, 'l', 'i_{t}').cur(260, 141, 'd', 'v_{t} / R_{S}', 'r');
  c.text(40, 30, 'Grille à la masse : v_{gs} = 0 − v_{t}', 'start', SUN);
});

// ------------------------------- Exercice 3 -------------------------------
const C_STAT = circuit(520, 335, (c) => {
  c.rail(300, 34, '+V_{DD} = +5 V').wire([300, 34], [300, 50]).res(300, 70, 'v', 'R_{D}', '4 kΩ').wire([300, 90], [300, 126]);
  c.mos(300, 150).wire([260, 150], [232, 150], [232, 170]).gnd(232, 170);
  c.wire([300, 174], [300, 236]).res(300, 256, 'v', 'R_{S}', '2 kΩ').wire([300, 276], [300, 300]).rail(300, 300, '−V_{SS} = −5 V', true);
  c.cur(300, 196, 'd', 'I_{D}');
  c.text(222, 142, 'V_{G} = 0', 'end', SUN).text(332, 116, 'V_{D} = 5 − 4 I_{D}', 'start', SUN).text(332, 206, 'V_{S} = −5 + 2 I_{D}', 'start', SUN);
  c.volt(278, 276, 238, 'R_{S} I_{D}', 'l');
});

const C_PS = circuit(580, 250, (c) => {
  c.src(70, 140, 'v_{i}').wire([70, 127], [70, 70], [257, 70]).dot(150, 70).wire([150, 70], [150, 120]).res(150, 140, 'v', 'R_{S}').wire([150, 160], [150, 210]).cur(110, 70, 'r', 'i_{i}');
  c.raw('<circle cx="270" cy="70" r="13"/>').wire([277, 70], [263, 70]).wire([268, 66], [263, 70], [268, 74]).wire([283, 70], [500, 70]).dot(400, 70);
  c.wire([400, 70], [400, 120]).res(400, 140, 'v', 'R_{D}').wire([400, 160], [400, 210]);
  c.wire([500, 70], [500, 120]).res(500, 140, 'v', 'R_{L}').wire([500, 160], [500, 210]);
  c.wire([70, 153], [70, 210], [500, 210]).dot(150, 210).dot(400, 210).dot(270, 210).wire([270, 210], [270, 218]).gnd(270, 218);
  c.text(206, 60, 'S', 'middle').text(298, 60, 'D', 'middle').text(288, 232, 'G (à la masse)').text(514, 74, 'v_{o}');
  c.text(270, 44, 'g_{m} v_{gs}', 'middle').cur(350, 70, 'l', 'g_{m} v_{gs}');
  c.text(232, 112, 'v_{gs} = 0 − v_{i}', 'middle', SUN);
});

const C_NOEUD = circuit(440, 210, (c) => {
  c.wire([60, 80], [380, 80]).dot(210, 80).wire([210, 80], [210, 112]).res(210, 132, 'v', 'R_{S}', '', 'l').wire([210, 152], [210, 172]).gnd(210, 172);
  c.cur(130, 80, 'r', 'i_{i}').cur(300, 80, 'r', '−g_{m} v_{gs} = g_{m} v_{i}').cur(210, 100, 'd', 'v_{i} / R_{S}', 'r');
  c.text(210, 64, 'S', 'middle').text(60, 104, 'générateur').text(380, 104, 'transistor', 'end');
  c.text(210, 30, 'Potentiel du nœud S : v_{i}', 'middle', SUN);
});

// ------------------------------- Exercice 4 -------------------------------
const D_STAT = circuit(520, 365, (c) => {
  c.wire([180, 44], [300, 44]).dot(240, 44).wire([240, 44], [240, 32]).rail(240, 32, 'V_{DD} = 20 V');
  c.wire([180, 44], [180, 76]).res(180, 96, 'v', 'R_{1}', '300 kΩ', 'l').wire([180, 116], [180, 220]).res(180, 240, 'v', 'R_{2}', '100 kΩ', 'l').wire([180, 260], [180, 334]);
  c.dot(180, 150).wire([180, 150], [260, 150]);
  c.wire([300, 44], [300, 52]).res(300, 72, 'v', 'R_{D}', '6 kΩ').wire([300, 92], [300, 126]);
  c.mos(300, 150).wire([300, 174], [300, 230]).res(300, 250, 'v', 'R_{S}', '1 kΩ').wire([300, 270], [300, 334], [180, 334]);
  c.dot(240, 334).wire([240, 334], [240, 342]).gnd(240, 342);
  c.cur(300, 110, 'd', 'I_{D}');
  c.text(220, 138, 'V_{G} = 5 V', 'middle', SUN).text(332, 118, 'V_{D} = 20 − 6 I_{D}', 'start', SUN).text(332, 206, 'V_{S} = 1 × I_{D}', 'start', SUN);
});

const D_PS = circuit(600, 240, (c) => {
  c.src(70, 130, 'v_{i}').wire([70, 117], [70, 60], [216.5, 60]).term(220, 60).dot(140, 60).wire([140, 60], [140, 110]).res(140, 130, 'v', 'R_{1} // R_{2}').wire([140, 150], [140, 200]);
  c.isrc(300, 110, 'g_{m} v_{gs}').wire([300, 97], [300, 60], [540, 60]).wire([300, 123], [300, 200]).dot(400, 60).dot(470, 60);
  c.wire([400, 60], [400, 110]).res(400, 130, 'v', 'r_{0}').wire([400, 150], [400, 200]);
  c.wire([470, 60], [470, 110]).res(470, 130, 'v', 'R_{D}').wire([470, 150], [470, 200]);
  c.wire([540, 60], [540, 110]).res(540, 130, 'v', 'R_{L}').wire([540, 150], [540, 200]);
  c.wire([70, 143], [70, 200], [540, 200]).dot(140, 200).dot(300, 200).dot(400, 200).dot(470, 200).dot(220, 200).wire([220, 200], [220, 208]).gnd(220, 208);
  c.text(220, 48, 'G', 'middle').text(300, 50, 'D', 'middle').text(290, 152, 'S', 'end').text(548, 50, 'v_{o}');
  c.text(240, 104, 'v_{gs} = v_{i}', 'middle', SUN);
});

export default {
  'elec-td8': {
    // ===================== Exercice 1 : JFET, source partiellement découplée =====================
    '0.0': [
      { t: String.raw`Redessiner le montage en continu`, b: [
        { p: String.raw`Le point de repos se calcule en continu. Un condensateur ne laisse passer aucun courant continu : tu le remplaces par un circuit ouvert. $C_1$ isole le générateur, $C_2$ isole $R_L$, et $C_S$ disparaît. Il reste $V_{DD}$, $R_D$, le JFET, $R_G$ et les deux résistances de source en série.` },
        { svg: A_STAT, cap: String.raw`Le montage en continu. En jaune : les potentiels par rapport à la masse, trouvés dans les étapes suivantes.` },
        { warn: String.raw`$C_S$ ne court-circuite $R_{S2}$ qu'en alternatif. En continu, la source voit $R_{S1} + R_{S2} = 0{,}5 + 1{,}5 = 2\ \mathrm{k\Omega}$.` },
      ] },
      { t: String.raw`Le potentiel de grille, puis $V_{GS}$`, b: [
        { p: String.raw`Règle du cours : le courant de grille est nul, $I_G = 0$. Aucun courant dans $R_G$, donc aucune tension à ses bornes : la grille est au potentiel de la masse.` },
        { f: String.raw`V_G = R_G\,I_G = 0\ \mathrm{V}` },
        { p: String.raw`Tout le courant du drain ressort par la source ($I_S = I_D$). Il traverse $R_{S1} + R_{S2}$ et remonte la source au-dessus de la masse. On travaille en volts, milliampères et kilo-ohms :` },
        { f: String.raw`V_S = (R_{S1} + R_{S2})\,I_D = 2 \times 1 = 2\ \mathrm{V} \qquad V_{GS} = V_G - V_S = 0 - 2 = -2\ \mathrm{V}` },
      ] },
      { t: String.raw`Contrôler avec la loi du JFET`, b: [
        { p: String.raw`Le point de repos doit vérifier deux relations à la fois : celle du circuit (étape précédente) et celle du transistor. On injecte $V_{GS} = -2\ \mathrm{V}$ dans la loi et on regarde si on retombe sur $1\ \mathrm{mA}$.` },
        { f: String.raw`1 - \frac{V_{GS}}{V_{GS,off}} = 1 - \frac{-2}{-3} = 1 - \frac{2}{3} = \frac{1}{3}` },
        { f: String.raw`I_D = I_{DSS}\left(\frac{1}{3}\right)^2 = 9 \times \frac{1}{9} = 1\ \mathrm{mA}`, n: String.raw`On retrouve le courant annoncé : c'est bien le point de repos.` },
        { warn: String.raw`Deux signes moins dans la fraction : $\frac{-2}{-3} = +\frac{2}{3}$. Si tu trouves une parenthèse plus grande que 1, tu as perdu un signe.` },
      ] },
      { t: String.raw`$V_{DS}$ par la maille du drain`, b: [
        { p: String.raw`On part de $V_{DD}$ et on descend jusqu'à la masse en passant par $R_D$, le transistor et les résistances de source. Le même courant $I_D$ traverse tout.` },
        { f: String.raw`V_{DD} = R_D\,I_D + V_{DS} + (R_{S1} + R_{S2})\,I_D` },
        { f: String.raw`V_{DS} = V_{DD} - (R_D + R_{S1} + R_{S2})\,I_D = 15 - (6 + 2) \times 1 = 7\ \mathrm{V}`, n: String.raw`Autre chemin : $V_D = 15 - 6 = 9\ \mathrm{V}$, $V_S = 2\ \mathrm{V}$, donc $V_{DS} = 9 - 2 = 7\ \mathrm{V}$.` },
      ] },
      { t: String.raw`Contrôler la zone de fonctionnement`, b: [
        { p: String.raw`La loi utilisée n'est valable qu'en zone à courant constant. La condition est rappelée dans l'énoncé : $V_{DS} \ge V_{GS} - V_{GS,off}$.` },
        { f: String.raw`V_{GS} - V_{GS,off} = -2 - (-3) = 1\ \mathrm{V} \qquad V_{DS} = 7\ \mathrm{V} \ge 1\ \mathrm{V}` },
        { p: String.raw`La condition est vérifiée. De plus $V_{GS} = -2\ \mathrm{V}$ est bien compris entre $V_{GS,off} = -3\ \mathrm{V}$ et $0$ : le canal n'est pas fermé. Le JFET est en zone active.` },
      ] },
    ],
    '0.1': [
      { t: String.raw`Ce que représente $g_m$ et comment l'obtenir`, b: [
        { p: String.raw`La transconductance est la pente de la courbe $I_D = f(V_{GS})$ au point de repos : elle dit de combien varie le courant quand la tension de grille varie un peu. On l'obtient en dérivant la loi du JFET par rapport à $V_{GS}$.` },
        { p: String.raw`La loi est un carré. Règle de dérivation : $(u^2)' = 2\,u\,u'$, avec ici $u = 1 - \frac{V_{GS}}{V_{GS,off}}$.` },
      ] },
      { t: String.raw`La dérivée, ligne par ligne`, b: [
        { f: String.raw`u = 1 - \frac{V_{GS}}{V_{GS,off}} \quad\Rightarrow\quad u' = \frac{du}{dV_{GS}} = -\frac{1}{V_{GS,off}}`, n: String.raw`Le 1 est une constante, sa dérivée est nulle. $V_{GS,off}$ est une constante du transistor.` },
        { f: String.raw`g_m = \frac{dI_D}{dV_{GS}} = I_{DSS} \times 2\,u \times u' = I_{DSS} \times 2\left(1 - \frac{V_{GS}}{V_{GS,off}}\right) \times \left(-\frac{1}{V_{GS,off}}\right)` },
        { f: String.raw`g_m = -\frac{2\,I_{DSS}}{V_{GS,off}}\left(1 - \frac{V_{GS}}{V_{GS,off}}\right)`, n: String.raw`C'est la formule du cours.` },
      ] },
      { t: String.raw`Application numérique à la main`, b: [
        { p: String.raw`On calcule les deux facteurs séparément, en milliampères et en volts.` },
        { f: String.raw`-\frac{2\,I_{DSS}}{V_{GS,off}} = -\frac{2 \times 9}{-3} = +6\ \mathrm{mA/V} \qquad 1 - \frac{V_{GS}}{V_{GS,off}} = \frac{1}{3}`, n: String.raw`La parenthèse a déjà été calculée à la question précédente.` },
        { f: String.raw`g_m = 6 \times \frac{1}{3} = 2\ \mathrm{mA/V} = 2\ \mathrm{mS}` },
      ] },
      { t: String.raw`Contrôle : signe, unité, autre écriture`, b: [
        { list: [
          String.raw`Signe : $g_m$ doit être positif (si $V_{GS}$ monte, le canal s'ouvre et $I_D$ monte). Le moins de la formule est compensé par $V_{GS,off}$ négatif.`,
          String.raw`Unité : un courant divisé par une tension, donc des siemens. Des milliampères par volt donnent des millisiemens.`,
          String.raw`Recoupement : en combinant la formule de $g_m$ et la loi, on obtient $g_m = \frac{2\,I_D}{V_{GS} - V_{GS,off}} = \frac{2 \times 1}{1} = 2\ \mathrm{mS}$. Même valeur.`,
        ] },
      ] },
    ],
    '0.2': [
      { t: String.raw`Les trois règles pour passer en petits signaux`, b: [
        { p: String.raw`En alternatif, on ne garde que les variations autour du point de repos. Méthode du cours :` },
        { list: [
          String.raw`Chaque condensateur devient un fil (l'énoncé dit qu'ils se comportent comme des courts-circuits).`,
          String.raw`Chaque source de tension continue est éteinte : $V_{DD}$ ne varie pas, donc sa borne est reliée à la masse.`,
          String.raw`Le transistor est remplacé par son modèle petit signal.`,
        ] },
        { svg: A_MODELE, cap: String.raw`Modèle petit signal du FET avec $r_0$ infinie : rien entre G et S (circuit ouvert, car le courant de grille est nul), une source de courant $g_m\,v_{gs}$ du drain vers la source.` },
      ] },
      { t: String.raw`Suivre chaque branche du montage`, b: [
        { list: [
          String.raw`$C_1$ devient un fil : le générateur $v_i$ est branché directement sur la grille.`,
          String.raw`$R_G$ reste entre la grille et la masse, donc en parallèle sur le générateur.`,
          String.raw`$C_S$ devient un fil en parallèle sur $R_{S2}$ : $R_{S2}$ est court-circuitée. Entre la source et la masse, il ne reste que $R_{S1}$.`,
          String.raw`Le haut de $R_D$ était à $V_{DD}$, il est maintenant à la masse : $R_D$ est entre le drain et la masse.`,
          String.raw`$C_2$ devient un fil : $R_L$ est aussi entre le drain et la masse, donc en parallèle avec $R_D$.`,
        ] },
      ] },
      { t: String.raw`Assembler et contrôler le schéma`, b: [
        { p: String.raw`Tu places les trois bornes G, D et S, tu poses le modèle entre elles, puis tu accroches les éléments de l'étape précédente. Tu obtiens le schéma de la correction. Avant de continuer, contrôle trois points :` },
        { list: [
          String.raw`Aucun composant ne relie G au reste du transistor : la grille est en l'air côté transistor.`,
          String.raw`La flèche de la source de courant va de D vers S, et la tension de commande $v_{gs}$ est orientée de S vers G (pointe sur G).`,
          String.raw`$R_{S2}$ et les trois condensateurs ont disparu, $V_{DD}$ aussi.`,
        ] },
        { warn: String.raw`$R_{S1}$ n'est pas découplée : la source S n'est pas à la masse. C'est ce qui rendra $v_{gs}$ différent de $v_i$ à la question suivante.` },
      ] },
    ],
    '0.3': [
      { t: String.raw`Repérer les courants et les tensions sur le schéma`, b: [
        { p: String.raw`Le gain se trouve en deux temps : la maille d'entrée donne $v_{gs}$ en fonction de $v_i$, puis le côté drain donne $v_o$ en fonction de $v_{gs}$.` },
        { svg: A_PS, cap: String.raw`Le courant $g_m\,v_{gs}$ (flèches) arrive par $R_D$ et $R_L$, traverse la source de courant de D vers S, puis descend dans $R_{S1}$. En jaune : les deux tensions de la maille d'entrée.` },
      ] },
      { t: String.raw`Maille d'entrée : $v_{gs}$ en fonction de $v_i$`, b: [
        { p: String.raw`La grille ne prend aucun courant. Le seul courant qui traverse $R_{S1}$ est donc celui de la source commandée, $g_m\,v_{gs}$. Le potentiel de S vaut $R_{S1}\,g_m\,v_{gs}$.` },
        { p: String.raw`Le potentiel de G vaut $v_i$. En allant de la masse à G en passant par S, on additionne les deux tensions jaunes :` },
        { f: String.raw`v_i = v_{gs} + R_{S1}\,g_m\,v_{gs} = v_{gs}\,(1 + g_m\,R_{S1})` },
        { f: String.raw`v_{gs} = \frac{v_i}{1 + g_m\,R_{S1}} \qquad g_m\,R_{S1} = 2\ \mathrm{mS} \times 0{,}5\ \mathrm{k\Omega} = 1 \quad\Rightarrow\quad v_{gs} = \frac{v_i}{2}`, n: String.raw`Des millisiemens fois des kilo-ohms : les puissances de dix se compensent, le produit est sans unité.` },
      ] },
      { t: String.raw`Côté drain : $v_o$ en fonction de $v_{gs}$`, b: [
        { p: String.raw`Entre le drain et la masse, $R_D$ et $R_L$ sont en parallèle :` },
        { f: String.raw`R_D /\!/ R_L = \frac{R_D\,R_L}{R_D + R_L} = \frac{6 \times 3}{6 + 3} = \frac{18}{9} = 2\ \mathrm{k\Omega}` },
        { p: String.raw`Le courant $g_m\,v_{gs}$ quitte le nœud D vers le bas. Il vient donc de la masse et remonte à travers $R_D /\!/ R_L$. Dans une résistance, le courant va du potentiel haut vers le potentiel bas : le drain est en dessous de la masse.` },
        { f: String.raw`v_o = -(R_D /\!/ R_L)\,g_m\,v_{gs}` },
      ] },
      { t: String.raw`Assembler le gain et faire l'application numérique`, b: [
        { p: String.raw`On remplace $v_{gs}$ par son expression, puis on divise par $v_i$.` },
        { f: String.raw`v_o = -g_m\,(R_D /\!/ R_L) \times \frac{v_i}{1 + g_m\,R_{S1}} \quad\Rightarrow\quad A_v = \frac{v_o}{v_i} = -\frac{g_m\,(R_D /\!/ R_L)}{1 + g_m\,R_{S1}}` },
        { f: String.raw`A_v = -\frac{2 \times 2}{1 + 2 \times 0{,}5} = -\frac{4}{2} = -2` },
      ] },
      { t: String.raw`Contrôle du résultat`, b: [
        { list: [
          String.raw`Unité : millisiemens fois kilo-ohms en haut et en bas, le gain est sans unité.`,
          String.raw`Signe : négatif, comme pour tout montage source commune. Quand $v_i$ monte, le courant de drain monte, la chute dans la charge augmente et $v_o$ descend (opposition de phase).`,
          String.raw`Cas limite : si $R_{S1} = 0$, le dénominateur vaut 1 et on retrouve la formule du cours $A_v = -g_m\,R$ avec $R$ la charge du drain.`,
        ] },
        { warn: String.raw`Deux oublis classiques : écrire $v_{gs} = v_i$ alors que $R_{S1}$ n'est pas découplée, et prendre $R_D$ seule au lieu de $R_D /\!/ R_L$.` },
      ] },
    ],
    '0.4': [
      { t: String.raw`Résistance d'entrée : ce que débite le générateur`, b: [
        { p: String.raw`Par définition, $R_i = \frac{v_i}{i_i}$. Sur le schéma en petits signaux, le courant $i_i$ arrive au nœud de grille. Il a deux chemins possibles : $R_G$ ou la grille. La grille est un circuit ouvert, donc tout passe dans $R_G$.` },
        { f: String.raw`i_i = \frac{v_i}{R_G} \quad\Rightarrow\quad R_i = \frac{v_i}{i_i} = R_G = 300\ \mathrm{k\Omega}` },
      ] },
      { t: String.raw`Résistance de sortie : la méthode`, b: [
        { p: String.raw`$R_o$ est la résistance du générateur de Thévenin vu par la charge. Méthode : tu enlèves $R_L$, tu éteins le générateur indépendant ($v_i = 0$, remplacé par un fil), tu gardes la source commandée, et tu regardes ce qu'il reste entre le drain et la masse.` },
        { p: String.raw`Avec $v_i = 0$, la relation de la maille d'entrée devient $0 = v_{gs}\,(1 + g_m\,R_{S1})$. Le facteur $1 + g_m\,R_{S1} = 2$ n'est pas nul, donc $v_{gs} = 0$. La source commandée débite $g_m \times 0 = 0$ : c'est un circuit ouvert.` },
        { svg: A_RO, cap: String.raw`Générateur éteint : la source de courant ne débite plus (pointillés), la branche de $R_{S1}$ est coupée. Entre les bornes de sortie il ne reste que $R_D$.` },
        { f: String.raw`R_o = R_D = 6\ \mathrm{k\Omega}` },
      ] },
      { t: String.raw`Gain en courant : tout ramener aux tensions`, b: [
        { p: String.raw`On connaît déjà $A_v$. On écrit chaque courant avec la loi d'Ohm : $i_o$ est le courant dans $R_L$, soumise à $v_o$ ; $i_i$ est le courant dans $R_i = R_G$, soumise à $v_i$.` },
        { f: String.raw`i_o = \frac{v_o}{R_L} \qquad i_i = \frac{v_i}{R_G}` },
        { f: String.raw`A_i = \frac{i_o}{i_i} = \frac{v_o}{R_L} \times \frac{R_G}{v_i} = \frac{v_o}{v_i} \times \frac{R_G}{R_L} = A_v\,\frac{R_G}{R_L}` },
        { f: String.raw`A_i = -2 \times \frac{300}{3} = -2 \times 100 = -200`, n: String.raw`Les deux résistances sont en kilo-ohms : le rapport est sans unité.` },
      ] },
      { t: String.raw`Contrôle : ordres de grandeur`, b: [
        { p: String.raw`Le gain en tension est modeste (2 en valeur absolue), mais le gain en courant est grand. C'est normal : le générateur ne fournit presque aucun courant, car il ne voit que $R_G = 300\ \mathrm{k\Omega}$, alors que la charge de $3\ \mathrm{k\Omega}$ en demande cent fois plus pour une même tension. Le signe moins de $A_i$ vient de celui de $A_v$.` },
      ] },
    ],
    '0.5': [
      { t: String.raw`Le nouveau schéma en petits signaux`, b: [
        { p: String.raw`$C_S$ est maintenant en parallèle sur $R_{S1} + R_{S2}$. En alternatif c'est un fil : toute la résistance de source est court-circuitée et la source S est reliée directement à la masse.` },
        { svg: A_DEC, cap: String.raw`Source entièrement découplée : S est à la masse, la tension de commande est directement celle du générateur.` },
        { f: String.raw`v_s = 0 \quad\Rightarrow\quad v_{gs} = v_g - v_s = v_i` },
      ] },
      { t: String.raw`Le nouveau gain`, b: [
        { p: String.raw`Le côté drain n'a pas changé : $v_o = -(R_D /\!/ R_L)\,g_m\,v_{gs}$ avec $R_D /\!/ R_L = 2\ \mathrm{k\Omega}$. On remplace $v_{gs}$ par $v_i$.` },
        { f: String.raw`A_v = -g_m\,(R_D /\!/ R_L) = -2 \times 2 = -4`, n: String.raw`C'est la formule générale de la question 4 avec $R_{S1} = 0$. Le point de repos ne change pas ($C_S$ reste ouvert en continu), donc $g_m$ vaut toujours $2\ \mathrm{mS}$.` },
      ] },
      { t: String.raw`Comparer : le rôle de $R_{S1}$`, b: [
        { f: String.raw`\frac{A_v\ \text{sans}\ R_{S1}}{A_v\ \text{avec}\ R_{S1}} = \frac{-4}{-2} = 2 = 1 + g_m\,R_{S1}` },
        { p: String.raw`La résistance non découplée prend une partie de $v_i$ : seule la fraction $\frac{1}{1 + g_m\,R_{S1}}$ commande le transistor. Le gain est donc divisé par $1 + g_m\,R_{S1}$.` },
        { p: String.raw`Ce qu'on gagne en échange : si $g_m\,R_{S1}$ devient grand devant 1, le gain tend vers $-\frac{R_D /\!/ R_L}{R_{S1}}$, un rapport de résistances où $g_m$ n'apparaît plus. Le gain dépend alors moins du transistor et du point de repos.` },
      ] },
    ],
    // ===================== Exercice 2 : suiveur à MOSFET =====================
    '1.0': [
      { t: String.raw`Poser les potentiels sur le montage en continu`, b: [
        { p: String.raw`C'est une question de conception : le point de repos est imposé ($I_D = 1\ \mathrm{mA}$, $V_{DS} = 6\ \mathrm{V}$) et on cherche les composants. En continu, les condensateurs sont ouverts : le générateur et la sortie disparaissent.` },
        { svg: B_STAT, cap: String.raw`Le montage en continu. Le drain est relié directement à $V_{DD}$ : son potentiel est connu, on en déduit celui de la source.` },
      ] },
      { t: String.raw`$R_S$ par la loi d'Ohm`, b: [
        { p: String.raw`Il n'y a aucune résistance entre $V_{DD}$ et le drain, donc $V_D = V_{DD} = 10\ \mathrm{V}$. On descend de $V_{DS}$ pour trouver la source :` },
        { f: String.raw`V_S = V_D - V_{DS} = 10 - 6 = 4\ \mathrm{V}` },
        { p: String.raw`Le courant de grille est nul, donc $I_S = I_D$. Cette tension de $4\ \mathrm{V}$ est celle aux bornes de $R_S$, traversée par $1\ \mathrm{mA}$ :` },
        { f: String.raw`R_S = \frac{V_S}{I_D} = \frac{4\ \mathrm{V}}{1\ \mathrm{mA}} = 4\ \mathrm{k\Omega}`, n: String.raw`Des volts divisés par des milliampères donnent des kilo-ohms.` },
      ] },
      { t: String.raw`$V_{GS}$ en inversant la loi du MOSFET`, b: [
        { p: String.raw`Le courant est imposé : la loi $I_D = K_n\,(V_{GS} - V_{Th})^2$ donne la tension de commande nécessaire. On isole le carré.` },
        { f: String.raw`(V_{GS} - V_{Th})^2 = \frac{I_D}{K_n} = \frac{1}{0{,}25} = 4\ \mathrm{V^2} \quad\Rightarrow\quad V_{GS} - V_{Th} = +2\ \mathrm{V}\ \ \text{ou}\ \ -2\ \mathrm{V}` },
        { p: String.raw`Un carré a deux racines, il faut choisir. Le transistor ne conduit que si $V_{GS} \gt V_{Th}$ : on garde $+2\ \mathrm{V}$. L'autre racine donnerait $V_{GS} = -1\ \mathrm{V}$, sous le seuil : transistor bloqué, en contradiction avec $I_D = 1\ \mathrm{mA}$.` },
        { f: String.raw`V_{GS} = V_{Th} + 2 = 1 + 2 = 3\ \mathrm{V}` },
      ] },
      { t: String.raw`Vérifier la zone active`, b: [
        { p: String.raw`Méthode du cours en deux comparaisons : $V_{GS}$ avec le seuil, puis $V_{DS}$ avec $V_{GS} - V_{Th}$.` },
        { f: String.raw`V_{GS} = 3\ \mathrm{V} \gt V_{Th} = 1\ \mathrm{V} \qquad V_{DS} = 6\ \mathrm{V} \ge V_{GS} - V_{Th} = 2\ \mathrm{V}`, n: String.raw`Les deux conditions sont vraies : zone active, la loi utilisée était la bonne.` },
      ] },
    ],
    '1.1': [
      { t: String.raw`Le potentiel de grille`, b: [
        { p: String.raw`$V_{GS}$ est une différence de potentiels : $V_{GS} = V_G - V_S$. On connaît $V_{GS}$ et $V_S$, on en tire $V_G$.` },
        { f: String.raw`V_G = V_{GS} + V_S = 3 + 4 = 7\ \mathrm{V}` },
      ] },
      { t: String.raw`Le pont diviseur n'est pas chargé`, b: [
        { p: String.raw`$I_G = 0$ : aucun courant ne quitte le point milieu du pont. $R_1$ et $R_2$ sont traversées par le même courant, et la formule du diviseur s'applique exactement.` },
        { svg: B_PONT, cap: String.raw`Le pont de grille : $7\ \mathrm{V}$ aux bornes de $R_2$, les $3\ \mathrm{V}$ restants aux bornes de $R_1$.` },
        { f: String.raw`V_G = V_{DD}\,\frac{R_2}{R_1 + R_2} \quad\Rightarrow\quad \frac{R_2}{R_1 + R_2} = \frac{V_G}{V_{DD}} = \frac{7}{10} = 0{,}7` },
      ] },
      { t: String.raw`$R_1$ grâce à la résistance imposée`, b: [
        { p: String.raw`On a deux inconnues et deux équations : le rapport ci-dessus et $R_1 /\!/ R_2 = 210\ \mathrm{k\Omega}$. Astuce : la formule de la mise en parallèle contient déjà ce rapport.` },
        { f: String.raw`R_1 /\!/ R_2 = \frac{R_1\,R_2}{R_1 + R_2} = R_1 \times \frac{R_2}{R_1 + R_2} = 0{,}7\,R_1` },
        { f: String.raw`R_1 = \frac{210}{0{,}7} = \frac{2100}{7} = 300\ \mathrm{k\Omega}` },
      ] },
      { t: String.raw`$R_2$ avec le rapport du diviseur`, b: [
        { p: String.raw`On repart de $\frac{R_2}{R_1 + R_2} = 0{,}7$ et on isole $R_2$.` },
        { f: String.raw`R_2 = 0{,}7\,(R_1 + R_2) \quad\Rightarrow\quad R_2 - 0{,}7\,R_2 = 0{,}7\,R_1 \quad\Rightarrow\quad 0{,}3\,R_2 = 0{,}7\,R_1` },
        { f: String.raw`R_2 = \frac{0{,}7}{0{,}3}\,R_1 = \frac{7}{3} \times 300 = 700\ \mathrm{k\Omega}`, n: String.raw`Logique : même courant dans les deux résistances, $7\ \mathrm{V}$ sur $R_2$ et $3\ \mathrm{V}$ sur $R_1$, donc $\frac{R_2}{R_1} = \frac{7}{3}$.` },
      ] },
      { t: String.raw`Contrôler les deux conditions`, b: [
        { f: String.raw`\frac{R_2}{R_1 + R_2} = \frac{700}{1000} = 0{,}7 \qquad R_1 /\!/ R_2 = \frac{300 \times 700}{1000} = \frac{210\,000}{1000} = 210\ \mathrm{k\Omega}`, n: String.raw`Le potentiel de grille et la résistance imposée sont tous les deux retrouvés.` },
      ] },
    ],
    '1.2': [
      { t: String.raw`Dériver la loi de l'énoncé`, b: [
        { p: String.raw`$g_m$ est la dérivée de $I_D$ par rapport à $V_{GS}$. La loi est $K_n\,u^2$ avec $u = V_{GS} - V_{Th}$, et $u' = 1$. La règle $(u^2)' = 2\,u\,u'$ donne :` },
        { f: String.raw`g_m = \frac{dI_D}{dV_{GS}} = K_n \times 2\,(V_{GS} - V_{Th}) \times 1 = 2\,K_n\,(V_{GS} - V_{Th})` },
        { warn: String.raw`Dans ton cours, la loi s'écrit avec un facteur $\frac{1}{2}$ devant, et le 2 de la dérivée disparaît. Ici l'énoncé n'a pas ce $\frac{1}{2}$ : le 2 reste. Redérive toujours à partir de la loi donnée.` },
      ] },
      { t: String.raw`Application numérique et recoupement`, b: [
        { f: String.raw`g_m = 2 \times 0{,}25 \times (3 - 1) = 0{,}5 \times 2 = 1\ \mathrm{mA/V} = 1\ \mathrm{mS}`, n: String.raw`Unité : des $\mathrm{mA/V^2}$ fois des volts donnent des $\mathrm{mA/V}$.` },
        { p: String.raw`Recoupement avec l'autre forme du cours, qui ne dépend pas de l'écriture de la loi : $g_m = \frac{2\,I_D}{V_{GS} - V_{Th}} = \frac{2 \times 1}{2} = 1\ \mathrm{mS}$.` },
      ] },
    ],
    '1.3': [
      { t: String.raw`Construire le schéma en petits signaux`, b: [
        { list: [
          String.raw`$C_1$ devient un fil : $v_i$ est appliqué sur la grille. $V_{DD}$ va à la masse : $R_1$ et $R_2$ se retrouvent toutes les deux entre la grille et la masse, donc en parallèle.`,
          String.raw`Le drain était relié à $V_{DD}$ : il est à la masse en alternatif. C'est pour cela qu'on parle de drain commun.`,
          String.raw`$R_S$ reste entre la source et la masse. $C_2$ devient un fil : la sortie $v_o$ est le potentiel de la source. À vide, rien d'autre n'est branché sur la sortie.`,
        ] },
        { svg: B_PS, cap: String.raw`Schéma en petits signaux annoté. La source de courant va de D (à la masse) vers S, et son courant descend dans $R_S$.` },
      ] },
      { t: String.raw`La tension de commande $v_{gs}$`, b: [
        { p: String.raw`$v_{gs}$ est la différence entre le potentiel de la grille et celui de la source. La grille est à $v_i$, la source à $v_o$.` },
        { f: String.raw`v_{gs} = v_g - v_s = v_i - v_o` },
        { warn: String.raw`Ici $v_{gs}$ n'est pas $v_i$ : la source n'est pas à la masse, elle porte la sortie.` },
      ] },
      { t: String.raw`La tension de sortie aux bornes de $R_S$`, b: [
        { p: String.raw`La grille ne prend pas de courant et la sortie est à vide : tout le courant $g_m\,v_{gs}$ de la source commandée descend dans $R_S$, de S vers la masse. Loi d'Ohm, sans signe moins cette fois puisque le courant entre par la borne où l'on mesure $v_o$ :` },
        { f: String.raw`v_o = R_S\,g_m\,v_{gs} = g_m\,R_S\,(v_i - v_o)` },
      ] },
      { t: String.raw`Isoler $v_o$ : l'algèbre pas à pas`, b: [
        { p: String.raw`$v_o$ apparaît des deux côtés. On développe, on regroupe les $v_o$ à gauche, on factorise.` },
        { f: String.raw`v_o = g_m\,R_S\,v_i - g_m\,R_S\,v_o \quad\Rightarrow\quad v_o + g_m\,R_S\,v_o = g_m\,R_S\,v_i \quad\Rightarrow\quad v_o\,(1 + g_m\,R_S) = g_m\,R_S\,v_i` },
        { f: String.raw`A_v = \frac{v_o}{v_i} = \frac{g_m\,R_S}{1 + g_m\,R_S}` },
        { f: String.raw`g_m\,R_S = 1\ \mathrm{mS} \times 4\ \mathrm{k\Omega} = 4 \quad\Rightarrow\quad A_v = \frac{4}{1 + 4} = \frac{4}{5} = 0{,}8` },
      ] },
      { t: String.raw`Contrôle du résultat`, b: [
        { list: [
          String.raw`Signe : positif, la sortie est en phase avec l'entrée.`,
          String.raw`Valeur : le numérateur est toujours plus petit que le dénominateur, donc le gain est toujours inférieur à 1. C'est la formule du drain commun de ton cours.`,
          String.raw`Cas limite : si $g_m\,R_S$ est très grand devant 1, $A_v$ tend vers 1. La sortie suit l'entrée, d'où le nom de suiveur.`,
        ] },
      ] },
    ],
    '1.4': [
      { t: String.raw`La méthode de la source de test`, b: [
        { p: String.raw`Pour une résistance de sortie avec une source commandée, on ne peut pas juste regarder les résistances. Méthode du cours : on éteint $v_i$ (la grille se retrouve à la masse), on impose une tension $v_t$ sur la sortie, on calcule le courant $i_t$ que cette source fournit. Alors $R_o = \frac{v_t}{i_t}$.` },
        { svg: B_RO, cap: String.raw`Circuit de test : la source $v_t$ impose le potentiel de S. Les résistances $R_1$ et $R_2$, court-circuitées par le générateur éteint, ne sont pas dessinées.` },
        { f: String.raw`v_{gs} = v_g - v_s = 0 - v_t = -v_t` },
      ] },
      { t: String.raw`Loi des nœuds à la source S`, b: [
        { p: String.raw`Au nœud S, deux courants arrivent : $i_t$ (fourni par la source de test) et $g_m\,v_{gs}$ (la source commandée, fléchée de D vers S). Un courant repart : celui de $R_S$, soit $\frac{v_t}{R_S}$.` },
        { f: String.raw`i_t + g_m\,v_{gs} = \frac{v_t}{R_S} \quad\Rightarrow\quad i_t = \frac{v_t}{R_S} - g_m\,v_{gs}` },
        { p: String.raw`On remplace $v_{gs}$ par $-v_t$ : le moins devient un plus.` },
        { f: String.raw`i_t = \frac{v_t}{R_S} + g_m\,v_t = v_t\left(\frac{1}{R_S} + g_m\right)` },
      ] },
      { t: String.raw`Reconnaître une mise en parallèle, puis calculer`, b: [
        { f: String.raw`R_o = \frac{v_t}{i_t} = \frac{1}{\dfrac{1}{R_S} + g_m} = \frac{1}{\dfrac{1}{R_S} + \dfrac{1}{1/g_m}}`, n: String.raw`L'inverse d'une somme d'inverses : c'est la mise en parallèle de $R_S$ et d'une résistance de valeur $\frac{1}{g_m}$. Donc $R_o = R_S /\!/ \frac{1}{g_m}$.` },
        { f: String.raw`\frac{1}{g_m} = \frac{1}{1\ \mathrm{mS}} = 1\ \mathrm{k\Omega} \qquad R_o = \frac{4 \times 1}{4 + 1} = \frac{4}{5} = 0{,}8\ \mathrm{k\Omega} = 800\ \Omega` },
        { p: String.raw`Contrôle : une mise en parallèle est plus petite que la plus petite des deux résistances, ici $1\ \mathrm{k\Omega}$. C'est bien le cas, et c'est l'intérêt du suiveur : une sortie de faible résistance.` },
      ] },
      { t: String.raw`Gain en charge : remplacer $R_S$ par $R_S /\!/ R_L$`, b: [
        { p: String.raw`$R_L$ est branchée entre la sortie (la source S) et la masse, exactement comme $R_S$ : les deux sont en parallèle. Le calcul du gain est identique, avec $R_S /\!/ R_L$ à la place de $R_S$.` },
        { f: String.raw`R_S /\!/ R_L = \frac{4 \times 4}{4 + 4} = 2\ \mathrm{k\Omega} \qquad A_v = \frac{g_m\,(R_S /\!/ R_L)}{1 + g_m\,(R_S /\!/ R_L)} = \frac{1 \times 2}{1 + 1 \times 2} = \frac{2}{3} \approx 0{,}67` },
      ] },
      { t: String.raw`Recoupement par le générateur de Thévenin`, b: [
        { p: String.raw`Vue de la charge, la sortie est un générateur de tension à vide $0{,}8\,v_i$ et de résistance interne $R_o = 0{,}8\ \mathrm{k\Omega}$. La charge forme un diviseur avec $R_o$.` },
        { f: String.raw`A_v = 0{,}8 \times \frac{R_L}{R_L + R_o} = 0{,}8 \times \frac{4}{4{,}8} = 0{,}8 \times \frac{5}{6} = \frac{4}{6} = \frac{2}{3}`, n: String.raw`Même résultat par deux chemins : $R_o$ et le gain à vide sont cohérents.` },
      ] },
    ],
    // ===================== Exercice 3 : grille commune =====================
    '2.0': [
      { t: String.raw`Le montage en continu et ses potentiels`, b: [
        { p: String.raw`En continu, $C_1$ et $C_2$ sont ouverts : le générateur et $R_L$ disparaissent. Il reste une seule branche, de $+V_{DD}$ à $-V_{SS}$, et la grille à la masse.` },
        { svg: C_STAT, cap: String.raw`Le montage en continu. Le bas de $R_S$ est à $-5\ \mathrm{V}$, pas à la masse.` },
      ] },
      { t: String.raw`La relation imposée par le circuit`, b: [
        { p: String.raw`La grille est reliée à la masse : $V_G = 0$. Le courant $I_D$ descend dans $R_S$, du potentiel $V_S$ vers le potentiel $-V_{SS}$. La tension aux bornes de $R_S$ est la différence de ces deux potentiels.` },
        { f: String.raw`V_S - (-V_{SS}) = R_S\,I_D \quad\Rightarrow\quad V_S = -V_{SS} + R_S\,I_D = -5 + 2\,I_D` },
        { f: String.raw`V_{GS} = V_G - V_S = 0 - (-5 + 2\,I_D) = 5 - 2\,I_D`, n: String.raw`En volts, avec $I_D$ en milliampères et $R_S$ en kilo-ohms.` },
        { warn: String.raw`L'erreur classique est d'écrire $V_S = R_S\,I_D$ comme si le bas de $R_S$ était à la masse.` },
      ] },
      { t: String.raw`Combiner avec la loi du transistor`, b: [
        { p: String.raw`Deux inconnues ($V_{GS}$ et $I_D$), deux équations : celle du circuit et la loi $I_D = K_n\,(V_{GS} - V_{Th})^2$. Pour alléger, on pose $x = V_{GS} - V_{Th}$, soit $V_{GS} = x + 2$. Avec $K_n = 1\ \mathrm{mA/V^2}$, la loi devient $I_D = x^2$.` },
        { f: String.raw`V_{GS} = 5 - 2\,I_D \quad\Rightarrow\quad x + 2 = 5 - 2\,x^2 \quad\Rightarrow\quad 2\,x^2 + x - 3 = 0` },
      ] },
      { t: String.raw`Résoudre le second degré`, b: [
        { p: String.raw`Avec $a = 2$, $b = 1$, $c = -3$ :` },
        { f: String.raw`\Delta = b^2 - 4\,a\,c = 1 - 4 \times 2 \times (-3) = 1 + 24 = 25 \qquad \sqrt{\Delta} = 5` },
        { f: String.raw`x = \frac{-b \pm \sqrt{\Delta}}{2\,a} = \frac{-1 \pm 5}{4} \quad\Rightarrow\quad x_1 = \frac{4}{4} = 1 \qquad x_2 = \frac{-6}{4} = -1{,}5` },
      ] },
      { t: String.raw`Choisir la racine physique`, b: [
        { p: String.raw`La loi quadratique n'est valable que si le transistor conduit, donc si $V_{GS} \gt V_{Th}$, c'est-à-dire $x \gt 0$. On garde $x = 1\ \mathrm{V}$.` },
        { p: String.raw`Preuve que l'autre racine est absurde : $x = -1{,}5$ donnerait $V_{GS} = 0{,}5\ \mathrm{V}$, sous le seuil de $2\ \mathrm{V}$. Le transistor serait bloqué, avec un courant nul, alors que l'équation prétend $I_D = x^2 = 2{,}25\ \mathrm{mA}$.` },
      ] },
      { t: String.raw`Résultat et contrôle`, b: [
        { f: String.raw`V_{GS} = x + V_{Th} = 1 + 2 = 3\ \mathrm{V} \qquad I_D = x^2 = 1\ \mathrm{mA}` },
        { p: String.raw`Contrôle dans l'équation du circuit : $5 - 2\,I_D = 5 - 2 \times 1 = 3\ \mathrm{V}$. On retrouve $V_{GS}$ : les deux relations sont satisfaites.` },
      ] },
    ],
    '2.1': [
      { t: String.raw`Le potentiel de source`, b: [
        { p: String.raw`La grille est à la masse, donc $V_{GS} = 0 - V_S$.` },
        { f: String.raw`V_S = -V_{GS} = -3\ \mathrm{V}`, n: String.raw`Recoupement par la branche de source : $V_S = -5 + 2 \times 1 = -3\ \mathrm{V}$.` },
      ] },
      { t: String.raw`Le potentiel de drain, puis $V_{DS}$`, b: [
        { p: String.raw`On part de $+V_{DD}$ et on retire la chute de tension dans $R_D$.` },
        { f: String.raw`V_D = V_{DD} - R_D\,I_D = 5 - 4 \times 1 = 1\ \mathrm{V}` },
        { f: String.raw`V_{DS} = V_D - V_S = 1 - (-3) = 4\ \mathrm{V}` },
        { warn: String.raw`Soustraire un potentiel négatif revient à ajouter : $1 - (-3) = 4$, pas $-2$.` },
      ] },
      { t: String.raw`Vérifier la zone active`, b: [
        { f: String.raw`V_{GS} = 3\ \mathrm{V} \gt V_{Th} = 2\ \mathrm{V} \qquad V_{DS} = 4\ \mathrm{V} \ge V_{GS} - V_{Th} = 1\ \mathrm{V}`, n: String.raw`Le transistor conduit et il est en zone active.` },
      ] },
      { t: String.raw`La transconductance`, b: [
        { p: String.raw`Même loi que dans l'exercice du suiveur (sans le facteur $\frac{1}{2}$), donc même dérivée : $g_m = 2\,K_n\,(V_{GS} - V_{Th})$.` },
        { f: String.raw`g_m = 2 \times 1 \times (3 - 2) = 2\ \mathrm{mS}`, n: String.raw`Recoupement : $\frac{2\,I_D}{V_{GS} - V_{Th}} = \frac{2 \times 1}{1} = 2\ \mathrm{mS}$.` },
      ] },
    ],
    '2.2': [
      { t: String.raw`Construire le schéma en petits signaux`, b: [
        { list: [
          String.raw`Les deux alimentations sont des tensions continues : $+V_{DD}$ et $-V_{SS}$ vont toutes les deux à la masse. $R_D$ est entre le drain et la masse, $R_S$ entre la source et la masse.`,
          String.raw`$C_1$ devient un fil : le générateur est branché sur la source S. $C_2$ devient un fil : $R_L$ est en parallèle avec $R_D$.`,
          String.raw`La grille est à la masse. Le modèle du transistor se réduit à la source de courant $g_m\,v_{gs}$, de D vers S.`,
        ] },
        { svg: C_PS, cap: String.raw`Schéma en petits signaux annoté. La source de courant est fléchée de D vers S ; le courant qu'elle appelle vient de $R_D$ et $R_L$.` },
      ] },
      { t: String.raw`$v_{gs}$ en fonction de $v_i$`, b: [
        { p: String.raw`Toujours la même définition : potentiel de grille moins potentiel de source. La grille est à la masse et la source est branchée sur le générateur.` },
        { f: String.raw`v_{gs} = v_g - v_s = 0 - v_i = -v_i` },
      ] },
      { t: String.raw`$v_o$ en fonction de $v_{gs}$`, b: [
        { p: String.raw`Le côté drain est le même que dans le premier exercice : le courant $g_m\,v_{gs}$ quitte le nœud D, il est donc tiré depuis la masse à travers $R_D /\!/ R_L$, ce qui met le drain sous la masse.` },
        { f: String.raw`R_D /\!/ R_L = \frac{4 \times 4}{4 + 4} = 2\ \mathrm{k\Omega} \qquad v_o = -(R_D /\!/ R_L)\,g_m\,v_{gs}` },
      ] },
      { t: String.raw`Le gain et son signe`, b: [
        { p: String.raw`On remplace $v_{gs}$ par $-v_i$ : les deux signes moins se compensent.` },
        { f: String.raw`v_o = -(R_D /\!/ R_L)\,g_m \times (-v_i) = +g_m\,(R_D /\!/ R_L)\,v_i` },
        { f: String.raw`A_v = \frac{v_o}{v_i} = +g_m\,(R_D /\!/ R_L) = 2 \times 2 = +4` },
        { p: String.raw`Gain positif : le montage n'est pas inverseur. Contrôle physique : si $v_i$ monte, la source monte, $v_{gs}$ diminue, le courant de drain diminue, la chute dans $R_D$ diminue, donc $v_o$ monte. Sortie et entrée varient dans le même sens.` },
      ] },
    ],
    '2.3': [
      { t: String.raw`Ce qu'on cherche : le courant débité par le générateur`, b: [
        { p: String.raw`$R_i = \frac{v_i}{i_i}$. Le générateur est branché sur le nœud S. Contrairement aux montages attaqués par la grille, ce nœud n'est pas un circuit ouvert : deux branches en partent.` },
        { svg: C_NOEUD, cap: String.raw`Le nœud de source : le courant du générateur se partage entre $R_S$ et le transistor.` },
      ] },
      { t: String.raw`Loi des nœuds à la source`, b: [
        { p: String.raw`Dans $R_S$, soumise à $v_i$, il part $\frac{v_i}{R_S}$. La source commandée est fléchée de D vers S : elle amène $g_m\,v_{gs}$ au nœud. Ce qui part vers le transistor vaut donc $-g_m\,v_{gs}$.` },
        { f: String.raw`i_i = \frac{v_i}{R_S} - g_m\,v_{gs}` },
        { p: String.raw`Avec $v_{gs} = -v_i$ :` },
        { f: String.raw`i_i = \frac{v_i}{R_S} + g_m\,v_i = v_i\left(\frac{1}{R_S} + g_m\right)` },
      ] },
      { t: String.raw`La résistance d'entrée et sa valeur`, b: [
        { f: String.raw`R_i = \frac{v_i}{i_i} = \frac{1}{\dfrac{1}{R_S} + g_m} = R_S /\!/ \frac{1}{g_m}`, n: String.raw`Même forme que la résistance de sortie du suiveur : vu de sa source, le transistor se comporte comme une résistance $\frac{1}{g_m}$.` },
        { f: String.raw`\frac{1}{g_m} = \frac{1}{2\ \mathrm{mS}} = 0{,}5\ \mathrm{k\Omega} \qquad R_i = \frac{2 \times 0{,}5}{2 + 0{,}5} = \frac{1}{2{,}5} = 0{,}4\ \mathrm{k\Omega} = 400\ \Omega` },
      ] },
      { t: String.raw`Comparer avec une attaque sur la grille`, b: [
        { p: String.raw`$400\ \Omega$, c'est très faible, et plus petit que $\frac{1}{g_m} = 500\ \Omega$ comme toute mise en parallèle. Quand le signal entre par la grille (source commune du premier exercice, suiveur du deuxième), le générateur ne voit que les résistances de polarisation : $R_G = 300\ \mathrm{k\Omega}$ ou $R_1 /\!/ R_2 = 210\ \mathrm{k\Omega}$. En entrant par la source, on perd le grand avantage du FET, sa résistance d'entrée élevée.` },
      ] },
    ],
    // ===================== Exercice 4 : source commune avec r0 =====================
    '3.0': [
      { t: String.raw`Le potentiel de grille par le pont`, b: [
        { p: String.raw`En continu, les condensateurs sont ouverts. Comme $I_G = 0$, le pont $R_1$, $R_2$ n'est pas chargé et la formule du diviseur donne directement $V_G$.` },
        { svg: D_STAT, cap: String.raw`Le montage en continu : la grille est fixée par le pont, la source remonte avec le courant.` },
        { f: String.raw`V_G = V_{DD}\,\frac{R_2}{R_1 + R_2} = 20 \times \frac{100}{300 + 100} = 20 \times \frac{1}{4} = 5\ \mathrm{V}` },
      ] },
      { t: String.raw`Premier temps : on suppose $V_{GS} = 3\ \mathrm{V}$ et on calcule le courant`, b: [
        { p: String.raw`L'énoncé propose une valeur : on évite ainsi le second degré. On la prend comme hypothèse et on applique la loi du transistor, sans oublier le facteur $\frac{1}{2}$ de cette écriture.` },
        { f: String.raw`I_D = \frac{1}{2}\,K_n\,\frac{W}{L}\,(V_{GS} - V_T)^2 = \frac{1}{2} \times 1 \times (3 - 1)^2 = \frac{1}{2} \times 4 = 2\ \mathrm{mA}` },
      ] },
      { t: String.raw`Deuxième temps : on vérifie que le circuit redonne bien $3\ \mathrm{V}$`, b: [
        { p: String.raw`Ce courant traverse $R_S$ et fixe le potentiel de source. On recalcule alors $V_{GS}$ côté circuit.` },
        { f: String.raw`V_S = R_S\,I_D = 1 \times 2 = 2\ \mathrm{V} \qquad V_{GS} = V_G - V_S = 5 - 2 = 3\ \mathrm{V}`, n: String.raw`On retombe sur la valeur supposée : l'hypothèse est validée, c'est le point de repos.` },
        { warn: String.raw`Sans le $\frac{1}{2}$, tu trouves $4\ \mathrm{mA}$, puis $V_S = 4\ \mathrm{V}$ et $V_{GS} = 1\ \mathrm{V}$ : rien ne se referme.` },
      ] },
      { t: String.raw`$V_{DS}$ et la zone active`, b: [
        { p: String.raw`Maille du drain, de $V_{DD}$ à la masse : $V_{DD} = R_D\,I_D + V_{DS} + R_S\,I_D$.` },
        { f: String.raw`V_{DS} = V_{DD} - (R_D + R_S)\,I_D = 20 - (6 + 1) \times 2 = 20 - 14 = 6\ \mathrm{V}` },
        { f: String.raw`V_{GS} = 3\ \mathrm{V} \gt V_T = 1\ \mathrm{V} \qquad V_{DS} = 6\ \mathrm{V} \ge V_{GS} - V_T = 2\ \mathrm{V}`, n: String.raw`Zone active : la loi quadratique était légitime.` },
      ] },
    ],
    '3.1': [
      { t: String.raw`$g_m$ avec l'écriture du cours`, b: [
        { p: String.raw`On dérive $\frac{1}{2}\,K_n\,\frac{W}{L}\,u^2$ avec $u = V_{GS} - V_T$ : le 2 de la dérivée du carré se simplifie avec le $\frac{1}{2}$.` },
        { f: String.raw`g_m = \frac{dI_D}{dV_{GS}} = \frac{1}{2}\,K_n\,\frac{W}{L} \times 2\,(V_{GS} - V_T) = K_n\,\frac{W}{L}\,(V_{GS} - V_T)` },
        { f: String.raw`g_m = 1 \times (3 - 1) = 2\ \mathrm{mS}`, n: String.raw`Recoupement par la forme rapide du cours : $\frac{2\,I_D}{V_{GS} - V_T} = \frac{2 \times 2}{2} = 2\ \mathrm{mS}$.` },
      ] },
      { t: String.raw`$r_0$ avec la tension d'Early`, b: [
        { p: String.raw`La formule est donnée dans l'énoncé. On prend le courant de repos trouvé à la question précédente.` },
        { f: String.raw`r_0 = \frac{V_A}{I_D} = \frac{60\ \mathrm{V}}{2\ \mathrm{mA}} = 30\ \mathrm{k\Omega}`, n: String.raw`Des volts divisés par des milliampères donnent des kilo-ohms.` },
      ] },
    ],
    '3.2': [
      { t: String.raw`Le schéma en petits signaux avec $r_0$`, b: [
        { list: [
          String.raw`$C_S$ devient un fil en parallèle sur $R_S$ : la source S est à la masse, donc $v_{gs} = v_i$.`,
          String.raw`$V_{DD}$ va à la masse : $R_1$ et $R_2$ sont en parallèle sur l'entrée, $R_D$ est entre le drain et la masse. $C_2$ devient un fil : $R_L$ aussi.`,
          String.raw`Nouveauté : $r_0$ se place entre D et S, en parallèle sur la source de courant. Comme S est à la masse, $r_0$ est elle aussi entre le drain et la masse.`,
        ] },
        { svg: D_PS, cap: String.raw`Schéma en petits signaux : la source de courant voit trois résistances en parallèle entre le drain et la masse.` },
      ] },
      { t: String.raw`La charge équivalente du drain, deux par deux`, b: [
        { p: String.raw`On note $R_L' = r_0 /\!/ R_D /\!/ R_L$. À la main, on regroupe les résistances deux par deux avec la formule produit sur somme (en kilo-ohms).` },
        { f: String.raw`r_0 /\!/ R_D = \frac{30 \times 6}{30 + 6} = \frac{180}{36} = 5\ \mathrm{k\Omega}` },
        { f: String.raw`R_L' = 5 /\!/ 20 = \frac{5 \times 20}{5 + 20} = \frac{100}{25} = 4\ \mathrm{k\Omega}`, n: String.raw`Recoupement par les conductances : $\frac{1}{30} + \frac{1}{6} + \frac{1}{20} = \frac{2 + 10 + 3}{60} = \frac{15}{60} = \frac{1}{4}$, donc $R_L' = 4\ \mathrm{k\Omega}$.` },
      ] },
      { t: String.raw`Le gain`, b: [
        { p: String.raw`Même raisonnement que pour le premier exercice : le courant $g_m\,v_{gs}$ quitte le nœud D et il est tiré depuis la masse à travers $R_L'$, d'où le signe moins. Et ici $v_{gs} = v_i$.` },
        { f: String.raw`v_o = -R_L'\,g_m\,v_{gs} = -g_m\,R_L'\,v_i \quad\Rightarrow\quad A_v = -g_m\,R_L' = -2 \times 4 = -8` },
      ] },
      { t: String.raw`Contrôle : l'effet de $r_0$`, b: [
        { p: String.raw`Sans $r_0$, la charge serait $R_D /\!/ R_L = \frac{6 \times 20}{26} \approx 4{,}6\ \mathrm{k\Omega}$ et le gain environ $-9{,}2$. Ajouter une résistance en parallèle diminue la charge, donc $r_0$ réduit un peu le gain : $-8$ est cohérent. Le signe moins est celui de tout montage source commune.` },
      ] },
    ],
    '3.3': [
      { t: String.raw`Résistance d'entrée`, b: [
        { p: String.raw`Sur le schéma de la question précédente, la grille est un circuit ouvert. Le générateur ne débite que dans $R_1$ et $R_2$, toutes les deux reliées à la masse en alternatif, donc en parallèle.` },
        { f: String.raw`R_i = R_1 /\!/ R_2 = \frac{300 \times 100}{300 + 100} = \frac{30\,000}{400} = 75\ \mathrm{k\Omega}` },
      ] },
      { t: String.raw`Résistance de sortie vue par $R_L$`, b: [
        { p: String.raw`Même méthode qu'au premier exercice : on enlève $R_L$ et on éteint le générateur. Alors $v_{gs} = v_i = 0$, la source commandée débite $g_m \times 0 = 0$ : elle se comporte comme un circuit ouvert. Entre le drain et la masse, il reste $r_0$ et $R_D$ en parallèle.` },
        { f: String.raw`R_o = r_0 /\!/ R_D = \frac{30 \times 6}{36} = 5\ \mathrm{k\Omega}`, n: String.raw`Valeur déjà calculée à la question précédente. Sans $r_0$, on aurait trouvé $R_D = 6\ \mathrm{k\Omega}$.` },
        { warn: String.raw`$R_L$ ne fait pas partie de $R_o$ : c'est la résistance vue par la charge, pas avec la charge.` },
      ] },
      { t: String.raw`Gain en courant`, b: [
        { p: String.raw`On écrit les deux courants avec la loi d'Ohm : $i_o = \frac{v_o}{R_L}$ dans la charge et $i_i = \frac{v_i}{R_i}$ à l'entrée.` },
        { f: String.raw`A_i = \frac{i_o}{i_i} = \frac{v_o}{R_L} \times \frac{R_i}{v_i} = A_v\,\frac{R_i}{R_L}` },
        { f: String.raw`A_i = -8 \times \frac{75}{20} = -8 \times \frac{15}{4} = -2 \times 15 = -30`, n: String.raw`On simplifie $\frac{75}{20}$ par 5, puis le 8 avec le 4 : pas besoin de calculatrice.` },
      ] },
    ],
  },
};

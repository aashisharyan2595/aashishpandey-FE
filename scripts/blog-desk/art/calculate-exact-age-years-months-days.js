// Concept file: exact age guide. Dark palette. Cover: a month grid with a start day, an end day and one day in question. In-post: the same four days counted two ways (3 days or 4).
const { head, mk, svg } = require('../art.js');
const BG = '#101733', INK = '#f6efe0', AMB = '#f5b867', TEAL = '#7ff3e1', CARD = '#1d2750', LINE = '#33427f';
const cell = (x, y, fill, txt, tc) => `<rect x="${x}" y="${y}" width="62" height="58" rx="12" fill="${fill}" stroke="${LINE}" stroke-width="3"/>${txt ? `<text x="${x + 31}" y="${y + 40}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="32" fill="${tc || INK}">${txt}</text>` : ''}`;
const grid = () => {
  let o = `<rect x="640" y="90" width="500" height="440" rx="30" fill="${CARD}" stroke="${LINE}" stroke-width="6"/><rect x="640" y="90" width="500" height="76" rx="30" fill="${LINE}"/><rect x="640" y="130" width="500" height="36" fill="${LINE}"/>`;
  let n = 1;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    const x = 662 + c * 64, y = 190 + r * 80;
    if (n === 3) o += cell(x, y, TEAL, '3', BG);
    else if (n === 9) o += cell(x, y, AMB, '9', BG);
    else if (n === 8) o += `<rect x="${x}" y="${y}" width="62" height="58" rx="12" fill="none" stroke="${AMB}" stroke-width="5" stroke-dasharray="10 8"/><text x="${x + 31}" y="${y + 42}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="36" fill="${AMB}">?</text>`;
    else o += cell(x, y, BG, String(n));
    n++;
  }
  return o;
};
const box = (x, n, fill, tc) => `<rect x="${x}" y="250" width="200" height="120" rx="22" fill="${fill}" stroke="${LINE}" stroke-width="5"/><text x="${x + 100}" y="330" text-anchor="middle" font-family="Geist" font-weight="900" font-size="64" fill="${tc}">${n}</text>`;
const bar = (y, w, col, txt) => `<rect x="150" y="${y}" width="${w}" height="16" rx="8" fill="${col}"/><text x="150" y="${y + 62}" font-family="Geist" font-weight="800" font-size="40" fill="${col}">${txt}</text>`;
module.exports = {
  slug: 'calculate-exact-age-years-months-days',
  palette: 'dark',
  cover: { alt: 'Age and date calculator: calendar with a start date, an end date and one day in question, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(grid())}
${head(`Off by one <i style="color:${AMB}">day?</i>`, { c: INK, k: AMB, kick: 'AGE AND DATE MATHS', t: 150, w: 520, font: "400 112px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'end-date', alt: 'Counting days from the 1st to the 4th: 3 days without the end date, 4 days with it', caption: 'From the 1st to the 4th is 3 days if the end date is left out and 4 days if it is counted, according to timeanddate.', before: 'Does the last day count?',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${box(150, '1', CARD, INK)}${box(380, '2', CARD, INK)}${box(610, '3', CARD, INK)}${box(840, '4', AMB, BG)}${bar(410, 640, TEAL, '3 days: end date left out')}${bar(500, 890, AMB, '4 days: end date counted')}`)}
${head(`Does the last <i style="color:${AMB}">day</i> count?`, { c: INK, k: AMB, kick: 'THE 1ST TO THE 4TH', t: 30, w: 1000, font: "400 80px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

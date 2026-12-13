// Concept file: CGPA to percentage guide. Cream ground, green accent, one big multiplier.
const { head, mk, svg } = require('../art.js');
const CREAM = '#f6efe3', INK = '#16181d', GRN = '#1d7a4a', PALE = '#e9e2d3', WHITE = '#fffaf0';
const big = `<g transform="translate(900,300)"><circle r="196" fill="${GRN}" stroke="${INK}" stroke-width="7"/><circle r="170" fill="none" stroke="${CREAM}" stroke-width="3" stroke-dasharray="3 14" stroke-linecap="round"/><text y="40" text-anchor="middle" font-family="Geist" font-weight="900" font-size="150" fill="${CREAM}" letter-spacing="-4">×9.5</text><text y="100" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" letter-spacing="4" fill="${CREAM}">CGPA → %</text></g>`;
const box = (x, t, sub, fill, col) => `<g transform="translate(${x},350)"><rect width="190" height="150" rx="20" fill="${fill}" stroke="${INK}" stroke-width="6"/><text x="95" y="96" text-anchor="middle" font-family="Geist" font-weight="900" font-size="${t.length > 4 ? 50 : 64}" fill="${col}">${t}</text><text x="95" y="-16" text-anchor="middle" font-family="Geist" font-weight="800" font-size="30" letter-spacing="3" fill="${INK}">${sub}</text></g>`;
const op = (x, t) => `<text x="${x}" y="445" text-anchor="middle" font-family="Geist" font-weight="900" font-size="72" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'cgpa-to-percentage-formula-examples',
  palette: 'light',
  cover: { alt: 'CGPA to percentage guide: a green circle showing the CBSE multiplier ×9.5, Aashish Pandey blog',
    html: `<div id="g" style="background:${CREAM};color:${INK}">${svg(big)}
${head(`Why <i style="color:${GRN}">9.5?</i>`, { c: INK, k: GRN, kick: 'CGPA TO PERCENTAGE', t: 120, w: 520, font: "400 150px/.9 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'formula', alt: 'CGPA 8.4 times 9.5 equals 79.8 percent, shown as a three-part formula', caption: 'A CGPA of 8.4 under the CBSE rule.', before: 'Where 9.5 comes from',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${box(110, '8.4', 'CGPA', WHITE, INK)}${op(345, '×')}${box(400, '9.5', 'CBSE', WHITE, INK)}${op(635, '=')}${box(690, '79.8%', 'PERCENT', GRN, CREAM)}`)}
${head(`One rule,<br><i style="color:${GRN}">one answer.</i>`, { c: INK, k: GRN, kick: 'THE CBSE METHOD', t: 40, w: 760, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

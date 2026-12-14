// Concept file: time card guide. Lavender-white ground, purple accent, a weekly bar split at 40 hours.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f3eefb', INK = '#16181d', PUR = '#6a3fb5', PALE = '#e4dbf3', WHITE = '#fdfaff';
const bars = (x, y, w, h) => `<g transform="translate(${x},${y})"><rect width="${w * .72}" height="${h}" rx="${h / 2}" fill="${WHITE}" stroke="${INK}" stroke-width="6"/><rect x="${w * .72 - h / 2}" width="${w * .28 + h / 2}" height="${h}" rx="${h / 2}" fill="${PUR}" stroke="${INK}" stroke-width="6"/><path d="M${w * .72} -22 V${h + 22}" stroke="${INK}" stroke-width="6" stroke-dasharray="3 10" stroke-linecap="round"/><text x="${w * .36}" y="${h / 2 + 15}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="44" fill="${INK}">40 h</text><text x="${w * .86}" y="${h / 2 + 15}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="44" fill="${WHITE}">×1.5</text></g>`;
module.exports = {
  slug: 'time-card-hours-overtime-how-to',
  palette: 'light',
  cover: { alt: 'Time card calculator guide: a weekly hours bar split at 40 hours, the part after it marked ×1.5, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(bars(60, 400, 1060, 110))}
${head(`After 40,<br><i style="color:${PUR}">it's 1.5×.</i>`, { c: INK, k: PUR, kick: 'US WEEKLY OVERTIME', t: 70, w: 700 })}${mk()}</div>` },
  art: [{ name: 'week-split', alt: 'One work week as a bar: the first 40 hours are regular time, the hours after are overtime at time and a half', caption: 'The US federal rule for covered, non-exempt staff.', before: 'Working hours in the UK',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${bars(80, 330, 1040, 120)}<text x="${80 + 1040 * .36}" y="520" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" letter-spacing="3" fill="${INK}">REGULAR TIME</text><text x="${80 + 1040 * .86}" y="520" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" letter-spacing="3" fill="${PUR}">OVERTIME</text>`)}
${head(`Where the week<br><i style="color:${PUR}">turns over.</i>`, { c: INK, k: PUR, kick: 'TIME AND ONE-HALF', t: 30, w: 760, font: "400 90px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

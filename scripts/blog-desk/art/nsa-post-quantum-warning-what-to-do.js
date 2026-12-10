// Concept file: NSA post-quantum warning + Chrome P-256 deadline. Light cream ground, brick-red accent.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f4ede1', INK = '#14182b', RED = '#c2412f', PALE = '#efe3d6', CREAM = '#fffaf0';
const card = (x, y, w, h, title, sub, hot) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${hot ? RED : CREAM}" stroke="${INK}" stroke-width="6"/><text y="-8" text-anchor="middle" font-family="Geist" font-weight="800" font-size="38" fill="${hot ? CREAM : INK}">${title}</text><text y="40" text-anchor="middle" font-family="Geist" font-weight="600" font-size="32" fill="${hot ? CREAM : INK}" opacity=".85">${sub}</text></g>`;
module.exports = {
  slug: 'nsa-post-quantum-warning-what-to-do',
  palette: 'light',
  cover: { alt: 'NSA post-quantum cryptography warning: calendar page for March 15 with a padlock, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`<g transform="translate(900,330)"><rect x="-150" y="-150" width="300" height="300" rx="26" fill="${CREAM}" stroke="${INK}" stroke-width="7"/><rect x="-150" y="-150" width="300" height="74" rx="26" fill="${RED}" stroke="${INK}" stroke-width="7"/><text y="-98" text-anchor="middle" font-family="Geist" font-weight="800" font-size="40" fill="${CREAM}">MAR 2027</text><text y="78" text-anchor="middle" font-family="Instrument Serif" font-size="190" fill="${INK}">15</text><circle cx="-80" cy="-150" r="11" fill="${INK}"/><circle cx="80" cy="-150" r="11" fill="${INK}"/><g transform="translate(120,130)"><rect x="-52" y="-6" width="104" height="84" rx="14" fill="${INK}"/><path d="M-30 -6 V-34 a30 30 0 0 1 60 0 V-6" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><circle cx="0" cy="34" r="10" fill="${CREAM}"/></g></g>`)}
${head(`A padlock with<br><i style="color:${RED}">a due date.</i>`, { c: INK, k: RED, kick: 'POST-QUANTUM WARNING', t: 80, w: 620 })}${mk()}</div>` },
  art: [{ name: 'who-moves-when', alt: 'Two cards on post-quantum cryptography: US national security systems move now, everyone else follows the NIST 2035 schedule', caption: 'The NSA order is immediate for national security systems. For everyone else, NIST plans to remove quantum-vulnerable algorithms by 2035.', before: 'What changes, and for whom?',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${card(300, 400, 440, 190, 'National security', 'Move now', 1)}${card(840, 400, 440, 190, 'Everyone else', 'NIST: by 2035', 0)}`)}
${head(`Same warning.<br><i style="color:${RED}">Different clocks.</i>`, { c: INK, k: RED, kick: 'WHO MOVES WHEN', t: 40, w: 900, font: "400 92px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

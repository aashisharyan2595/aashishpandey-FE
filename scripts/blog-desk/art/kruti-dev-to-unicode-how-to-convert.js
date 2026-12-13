// Concept file: Kruti Dev to Unicode guide. Light palette, vermilion accent, one word shown as two codes.
const { head, mk, svg } = require('../art.js');
const CREAM = '#f6efe3', INK = '#16181d', RED = '#b8431d', PALE = '#e9e2d3', WHITE = '#fffaf0';
const card = (x, y, w, label, big, fam, fill = WHITE, col = INK, fs = 120) => `<g transform="translate(${x},${y})"><rect width="${w}" height="210" rx="22" fill="${fill}" stroke="${INK}" stroke-width="6"/><text x="${w / 2}" y="${fs > 100 ? 140 : 130}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${fs}" fill="${col}">${big}</text><text x="${w / 2}" y="-18" text-anchor="middle" font-family="Geist" font-weight="800" font-size="32" letter-spacing="3" fill="${INK}">${label}</text></g>`;
const arrow = (x, y) => `<g transform="translate(${x},${y})"><path d="M0 0 H56" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M56 0 l-20 -18 M56 0 l-20 18" stroke="${INK}" stroke-width="9" stroke-linecap="round"/></g>`;
const pair = `${card(668, 250, 214, 'TYPED', 'esjk', 'Geist', WHITE, INK, 78)}${arrow(894, 355)}${card(970, 250, 214, 'SEEN', 'मेरा', "'Noto Sans Devanagari','Mangal',Geist,sans-serif", RED, WHITE, 78)}`;
module.exports = {
  slug: 'kruti-dev-to-unicode-how-to-convert',
  palette: 'light',
  cover: { alt: 'Kruti Dev to Unicode guide: the typed letters esjk turning into the Hindi word मेरा, Aashish Pandey blog',
    html: `<div id="g" style="background:${CREAM};color:${INK}">${svg(pair)}
${head(`Same word,<br><i style="color:${RED}">two codes.</i>`, { c: INK, k: RED, kick: 'KRUTI DEV VS UNICODE', t: 80, w: 560 })}${mk()}</div>` },
  art: [{ name: 'font-on-off', alt: 'With the Kruti Dev font on, esjk shows as मेरा; without the font you only see esjk', caption: 'The same stored text, with the font on and off.', before: 'What Unicode changes',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${card(150, 340, 300, 'FONT ON', 'मेरा', "'Noto Sans Devanagari','Mangal',Geist,sans-serif", RED, WHITE, 110)}${card(750, 340, 300, 'FONT OFF', 'esjk', 'Geist', WHITE, INK, 110)}<text x="600" y="456" text-anchor="middle" font-family="Geist" font-weight="800" font-size="40" fill="${INK}">same text</text>`)}
${head(`The font is<br><i style="color:${RED}">the decoder.</i>`, { c: INK, k: RED, kick: 'WHERE KRUTI DEV BREAKS', t: 40, w: 760, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

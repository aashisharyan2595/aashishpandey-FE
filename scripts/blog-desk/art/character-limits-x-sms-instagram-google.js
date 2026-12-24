// Concept file: character limits guide. Dark palette (experiment slot). Cover: an SMS bubble with one smiley, the limit 160 falling to 70. In-post: what X counts a letter, an emoji and a link as.
const { head, mk, svg } = require('../art.js');
const BG = '#101733', INK = '#f6efe0', AMB = '#f5b867', TEAL = '#7ff3e1', CARD = '#1d2750', LINE = '#33427f';
const smiley = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${AMB}"/><circle cx="${-r * .35}" cy="${-r * .2}" r="${r * .1}" fill="${BG}"/><circle cx="${r * .35}" cy="${-r * .2}" r="${r * .1}" fill="${BG}"/><path d="M${-r * .45} ${r * .15} Q0 ${r * .65} ${r * .45} ${r * .15}" stroke="${BG}" stroke-width="${r * .12}" fill="none" stroke-linecap="round"/></g>`;
const bubble = `<g transform="translate(850 190)"><path d="M-170 -80 H170 a28 28 0 0 1 28 28 V50 a28 28 0 0 1 -28 28 H-120 L-170 128 V78 a28 28 0 0 1 -28 -28 V-52 a28 28 0 0 1 28 -28 Z" fill="${CARD}" stroke="${LINE}" stroke-width="6" stroke-linejoin="round"/><rect x="-150" y="-40" width="230" height="16" rx="8" fill="${INK}" opacity=".55"/><rect x="-150" y="-6" width="170" height="16" rx="8" fill="${INK}" opacity=".35"/>${smiley(110, 8, 34)}</g>`;
const counter = `<g transform="translate(850 440)"><text x="-120" y="30" text-anchor="middle" font-family="Geist" font-weight="900" font-size="92" fill="${INK}" opacity=".5">160</text><path d="M-200 8 L-40 8" stroke="${AMB}" stroke-width="9" stroke-linecap="round"/><path d="M-10 6 H46" stroke="${AMB}" stroke-width="9" stroke-linecap="round"/><path d="M30 -18 L58 6 L30 30" stroke="${AMB}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="165" y="38" text-anchor="middle" font-family="Geist" font-weight="900" font-size="120" fill="${TEAL}">70</text></g>`;
const chip = (x, w, sym, num, label) => `<g transform="translate(${x} 280)"><rect x="${-w / 2}" y="-110" width="${w}" height="220" rx="26" fill="${CARD}" stroke="${LINE}" stroke-width="6"/>${sym}<text y="78" text-anchor="middle" font-family="Geist" font-weight="900" font-size="64" fill="${TEAL}">${num}</text></g><text x="${x}" y="470" text-anchor="middle" font-family="Geist" font-weight="700" font-size="34" fill="${INK}">${label}</text>`;
const letter = `<text y="-14" text-anchor="middle" font-family="Instrument Serif" font-size="110" fill="${INK}">a</text>`;
const link = `<text y="-14" text-anchor="middle" font-family="Geist" font-weight="700" font-size="46" fill="${AMB}">t.co/…</text>`;
module.exports = {
  slug: 'character-limits-x-sms-instagram-google',
  palette: 'dark',
  cover: { alt: 'Character limits: SMS bubble with one emoji dropping the limit from 160 to 70, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${bubble}${counter}`)}
${head(`Emoji change the <i style="color:${AMB}">maths.</i>`, { c: INK, k: AMB, kick: 'CHARACTER COUNTER GUIDE', t: 150, w: 480, font: "400 98px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'x-weights', alt: 'How X counts characters: a letter counts 1, an emoji counts 2 and a link counts 23', caption: 'X counts a letter as 1, an emoji as 2 and any link as 23 characters, whatever its real length.', before: 'Our counter treats an emoji as one character',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${chip(220, 300, letter, '1', 'a letter')}${chip(600, 300, smiley(0, -46, 46), '2', 'an emoji')}${chip(980, 300, link, '23', 'any link')}`)}
${head(`What X <i style="color:${AMB}">counts.</i>`, { c: INK, k: AMB, kick: 'THREE WEIGHTS', t: 30, w: 900, font: "400 80px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

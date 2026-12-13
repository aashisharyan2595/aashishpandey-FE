// Concept file: Morse code guide. Pale amber ground, ink and amber, SOS as blocks.
const { head, mk, svg } = require('../art.js');
const GROUND = '#fbf0d9', INK = '#16181d', AMB = '#c46f06', PALE = '#f1e2bf', WHITE = '#fffaf0';
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="${INK}"/>`;
const dash = (x, y) => `<rect x="${x}" y="${y - 26}" width="104" height="52" rx="26" fill="${INK}"/>`;
const sos = `${dot(660, 330)}${dot(750, 330)}${dot(840, 330)}${dash(960, 330)}${dash(1086, 330)}`;
const bar = (y, w, t, v, fill) => `<g transform="translate(120,${y})"><rect width="${w}" height="64" rx="16" fill="${fill}" stroke="${INK}" stroke-width="6"/><text x="${w + 24}" y="46" font-family="Geist" font-weight="900" font-size="40" fill="${INK}">${t}</text><text x="-18" y="46" text-anchor="end" font-family="Geist" font-weight="800" font-size="34" fill="${INK}">${v}</text></g>`;
module.exports = {
  slug: 'translate-morse-code-text-guide',
  palette: 'light',
  cover: { alt: 'Morse code translator guide: dots and dashes as black blocks on a warm cream background, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`<g>${dot(700, 190)}${dot(790, 190)}${dot(880, 190)}</g><g>${dash(660, 320)}${dash(790, 320)}${dash(920, 320)}</g><g>${dot(700, 450)}${dot(790, 450)}${dot(880, 450)}</g>`)}
${head(`Read the <i style="color:${AMB}">gaps.</i>`, { c: INK, k: AMB, kick: 'MORSE CODE TRANSLATOR', t: 120, w: 520, font: "400 130px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'timing', alt: 'Morse timing bars: a dot is 1 unit, a dash 3, a letter gap 3 and a word gap 7', caption: 'Relative lengths in ITU International Morse.', before: 'What the standard covers',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${bar(270, 70, 'dot', '1', INK)}${bar(350, 210, 'dash', '3', AMB)}${bar(430, 210, 'gap between letters', '3', WHITE)}${bar(510, 490, 'gap between words', '7', WHITE)}`.replace(/translate\(120,/g, 'translate(150,'))}
${head(`Timing is<br><i style="color:${AMB}">the code.</i>`, { c: INK, k: AMB, kick: 'ONE UNIT = ONE DOT', t: 30, w: 760, font: "400 90px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

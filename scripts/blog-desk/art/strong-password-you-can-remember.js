// Concept file: strong password you can remember. Light cream ground, green accent. Cover: a padlock chained to six word tiles; in-post: six tiles drawn from a 7,776-word list.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f5efe3', INK = '#16192b', GREEN = '#1c8a5a', PALE = '#e3ecdd', CREAM = '#fcf8ef';
const tile = (x, y, w, t, hot) => `<g><rect x="${x}" y="${y}" width="${w}" height="72" rx="16" fill="${hot ? GREEN : CREAM}" stroke="${INK}" stroke-width="6"/><text x="${x + w / 2}" y="${y + 47}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="34" fill="${hot ? CREAM : INK}">${t}</text></g>`;
const lock = (x, y) => `<g transform="translate(${x},${y})"><path d="M-46 -20 v-34 a46 46 0 0 1 92 0 v34" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><rect x="-74" y="-20" width="148" height="116" rx="22" fill="${GREEN}" stroke="${INK}" stroke-width="8"/><circle cx="0" cy="36" r="14" fill="${CREAM}"/><rect x="-5" y="40" width="10" height="26" rx="5" fill="${CREAM}"/></g>`;
const words = ['panoramic', 'nectar', 'precut', 'smith', 'banana', 'handclap'];
const grid = words.map((w, i) => tile(i % 2 ? 880 : 590, 250 + Math.floor(i / 2) * 92, 250, w, i === 5)).join('');
const chain = `<path d="M860 205 V245" stroke="${INK}" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>`;
const row = words.map((w, i) => `<rect x="${60 + i * 178}" y="350" width="150" height="110" rx="18" fill="${i === 5 ? GREEN : CREAM}" stroke="${INK}" stroke-width="6"/><text x="${135 + i * 178}" y="418" text-anchor="middle" font-family="Geist" font-weight="900" font-size="44" fill="${i === 5 ? CREAM : INK}">${i + 1}</text>${i < 5 ? `<text x="${60 + i * 178 + 164}" y="418" text-anchor="middle" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">+</text>` : ''}`).join('');
module.exports = {
  slug: 'strong-password-you-can-remember',
  palette: 'light',
  cover: { alt: 'Strong password: six word tiles on a chain leading to a padlock, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${chain}${lock(860, 130)}${grid}`)}
${head(`Six random<br><i style="color:${GREEN}">words?</i>`, { c: INK, k: GREEN, kick: 'PASSPHRASE VS PASSWORD', t: 110, w: 520, font: "400 104px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'six-words', alt: 'Six tiles each picked from a list of 7,776 words, giving about 2 to the power of 77 possible passphrases', caption: 'The EFF suggests six words from its 7,776-word list, which gives about 2 to the power of 77 possible passphrases.', before: 'Why a password you can remember',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`<text x="60" y="318" font-family="Geist" font-weight="700" font-size="34" fill="${INK}">Each tile is one pick from 7,776 words</text>${row}<text x="60" y="545" font-family="Geist" font-weight="700" font-size="34" fill="${GREEN}">About 2 to the power of 77 possible phrases</text>`)}
${head(`Six words,<br><i style="color:${GREEN}">one story</i>`, { c: INK, k: GREEN, kick: 'THE EFF METHOD', t: 40, w: 560, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

// Concept file: exam photo resizer guide. Off-white ground, blue accent, a file-size gauge.
const { head, mk, svg } = require('../art.js');
const GROUND = '#eef2fb', INK = '#16181d', BLU = '#2457d6', PALE = '#dde5f6', WHITE = '#fbfcff';
const gauge = (x, y, w) => `<g transform="translate(${x},${y})"><rect width="${w}" height="58" rx="29" fill="${WHITE}" stroke="${INK}" stroke-width="6"/><rect x="${w * .3}" y="0" width="${w * .4}" height="58" fill="${BLU}" stroke="${INK}" stroke-width="6"/><g transform="translate(${w * .52},-20)"><path d="M0 0 l-18 -26 h36 z" fill="${INK}"/></g><text x="${w * .3}" y="104" text-anchor="middle" font-family="Geist" font-weight="800" font-size="32" letter-spacing="3" fill="${INK}">MIN</text><text x="${w * .7}" y="104" text-anchor="middle" font-family="Geist" font-weight="800" font-size="32" letter-spacing="3" fill="${INK}">MAX</text></g>`;
const step = (x, n, t) => `<g transform="translate(${x},340)"><rect width="300" height="170" rx="22" fill="${WHITE}" stroke="${INK}" stroke-width="6"/><circle cx="50" cy="52" r="26" fill="${BLU}"/><text x="50" y="63" text-anchor="middle" font-family="Geist" font-weight="900" font-size="32" fill="${WHITE}">${n}</text><text x="150" y="128" text-anchor="middle" font-family="Geist" font-weight="900" font-size="40" fill="${INK}">${t}</text></g>`;
module.exports = {
  slug: 'resize-photo-50kb-exam-form',
  palette: 'light',
  cover: { alt: 'Exam photo resizer guide: a file size gauge with the allowed range in blue and the file inside it, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(gauge(640, 360, 500))}
${head(`Not too big.<br><i style="color:${BLU}">Not too small.</i>`, { c: INK, k: BLU, kick: 'EXAM PHOTO RESIZER', t: 80, w: 560 })}${mk()}</div>` },
  art: [{ name: 'three-steps', alt: 'Three steps for an exam form photo: pick the size, frame the picture, wait for the gauge to turn green', caption: 'The whole job in three moves.', before: 'A few habits that',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${step(60, '1', 'PICK SIZE')}${step(450, '2', 'FRAME IT')}${step(840, '3', 'GO GREEN')}<path d="M370 425 h60 M760 425 h60" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`)}
${head(`Three moves,<br><i style="color:${BLU}">one upload.</i>`, { c: INK, k: BLU, kick: 'RESIZING FOR A FORM', t: 40, w: 760, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

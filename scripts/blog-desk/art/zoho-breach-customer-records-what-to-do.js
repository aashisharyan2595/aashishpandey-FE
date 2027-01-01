// Concept file: Zoho breach. Pale mint ground, amber accent. Cover: an invoice with a fishing hook on its payment line. In-post: what Zoho says was copied vs not copied.
const { head, mk, svg } = require('../art.js');
const GROUND = '#e7f2ec', INK = '#12263a', AMBER = '#d9800b', PAPER = '#fbfefc', PALE = '#dcebe3';
const invoice = (x, y) => `<g transform="translate(${x},${y}) rotate(5)"><rect x="-150" y="-200" width="300" height="400" rx="16" fill="${PAPER}" stroke="${INK}" stroke-width="8"/><rect x="-110" y="-160" width="120" height="20" rx="8" fill="${INK}"/><rect x="-110" y="-110" width="220" height="14" rx="7" fill="${PALE}"/><rect x="-110" y="-76" width="180" height="14" rx="7" fill="${PALE}"/><rect x="-110" y="-42" width="200" height="14" rx="7" fill="${PALE}"/><rect x="-110" y="40" width="220" height="64" rx="12" fill="${AMBER}" stroke="${INK}" stroke-width="6"/><text x="-90" y="84" font-family="Geist" font-weight="800" font-size="34" fill="${PAPER}">PAY NOW</text><path d="M120 -260 V-30 Q120 20 80 20" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M80 20 l-14 -22 M80 20 l-20 2" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
const row = (x, y, w, t, hot) => `<g><rect x="${x}" y="${y}" width="${w}" height="64" rx="14" fill="${hot ? AMBER : PAPER}" stroke="${INK}" stroke-width="5"/><text x="${x + 22}" y="${y + 42}" font-family="Geist" font-weight="700" font-size="30" fill="${hot ? PAPER : INK}">${t}</text></g>`;
const left = ['Name and job title', 'Email and phone', 'Invoices and renewals'].map((t, i) => row(60, 300 + i * 80, 500, t, true)).join('');
const right = ['Data inside Zoho apps', 'Card and bank numbers', 'Passwords and tokens'].map((t, i) => row(640, 300 + i * 80, 500, t, false)).join('');
module.exports = {
  slug: 'zoho-breach-customer-records-what-to-do',
  palette: 'light',
  cover: { alt: 'Invoice with a hook on the payment line, Zoho breach warning, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(invoice(900, 330))}
${head(`Real invoice,<br><i style="color:${AMBER}">fake</i> bill`, { c: INK, k: AMBER, kick: 'ZOHO BREACH', t: 110, w: 620, font: "400 100px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'copied-vs-not', alt: 'Two lists: what Zoho says may have been copied, and what it says was not exposed, Zoho breach', caption: 'Zoho says contact, subscription and invoice records may have been copied, while data inside its apps, card and bank numbers and passwords were not.', before: 'What does Zoho say was not exposed?',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`<text x="60" y="270" font-family="Geist" font-weight="700" font-size="32" fill="${AMBER}">May have been copied</text><text x="640" y="270" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">Not exposed, says Zoho</text>${left}${right}`)}
${head(`Two <i style="color:${AMBER}">lists</i>`, { c: INK, k: AMBER, kick: 'ZOHO NOTICE', t: 40, w: 560, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

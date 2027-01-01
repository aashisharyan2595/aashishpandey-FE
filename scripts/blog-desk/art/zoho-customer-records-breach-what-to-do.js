// Concept file: Zoho customer records breach. Light warm ground, red-orange accent. Cover: an invoice sheet with a duplicate copy behind it; in-post: real vs fake bank line on an invoice.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f6efe2', INK = '#1d2433', RED = '#d9412b', PAPER = '#fffdf8', PALE = '#ece3d2';
const sheet = (x, y, r, c) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-150" y="-200" width="300" height="400" rx="16" fill="${c}" stroke="${INK}" stroke-width="8"/>${[-130, -90, -50].map((o) => `<rect x="-105" y="${o}" width="${o === -130 ? 120 : 210}" height="16" rx="8" fill="${INK}" opacity=".75"/>`).join('')}<rect x="-105" y="10" width="210" height="16" rx="8" fill="${INK}" opacity=".35"/><rect x="-105" y="60" width="210" height="70" rx="12" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="14 10"/></g>`;
const row = (x, y, w, t, hot) => `<g><rect x="${x}" y="${y}" width="${w}" height="74" rx="14" fill="${hot ? RED : PAPER}" stroke="${INK}" stroke-width="5"/><text x="${x + 24}" y="${y + 48}" font-family="Geist" font-weight="700" font-size="32" fill="${hot ? PAPER : INK}">${t}</text></g>`;
module.exports = {
  slug: 'zoho-customer-records-breach-what-to-do',
  palette: 'light',
  cover: { alt: 'Zoho breach: an invoice sheet with a second copy behind it and a dashed red box, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${sheet(960, 330, 8, PALE)}${sheet(900, 300, -5, PAPER)}`)}
${head(`Copied,<br>so <i style="color:${RED}">verify</i>`, { c: INK, k: RED, kick: 'ZOHO BREACH', t: 110, w: 520, font: "400 104px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'real-vs-fake', alt: 'Two boxes: bank details you already have, pay as usual; a message saying we changed our bank, stop and verify', caption: 'Zoho warns that a request to pay a different bank account, even one quoting a real invoice, should be verified before you pay.', before: 'What does this mean for you?',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`<text x="60" y="270" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">Bank details you already have</text>${row(60, 300, 500, 'Pay as usual', false)}<text x="640" y="270" font-family="Geist" font-weight="700" font-size="32" fill="${RED}">"We changed our bank"</text>${row(640, 300, 500, 'Stop and verify', true)}`)}
${head(`Check <i style="color:${RED}">first</i>`, { c: INK, k: RED, kick: 'BEFORE YOU PAY', t: 40, w: 560, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

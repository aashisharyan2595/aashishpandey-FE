// Cover: a parcel with a shipping label, sender and receiver lines left open to view, hook "Sender. Receiver. Exposed." In-post: customers (5 million, three fields) vs staff (335,000, more fields). Light ground, one blue accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f4f1ea', INK = '#14182b', AC = '#2457d6';
const box = `<rect x="640" y="190" width="460" height="300" rx="14" fill="#e3c79a" stroke="${INK}" stroke-width="8"/><path d="M640 250 h460" stroke="${INK}" stroke-width="6" opacity=".35"/><rect x="840" y="190" width="60" height="70" fill="#cfa96c" stroke="${INK}" stroke-width="6"/>`;
const label = `<g transform="rotate(-4 790 390)"><rect x="680" y="290" width="380" height="170" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><text x="702" y="324" font-family="Geist" font-weight="700" font-size="22" fill="${AC}">FROM</text><rect x="702" y="336" width="190" height="12" rx="6" fill="${INK}"/><rect x="702" y="358" width="140" height="10" rx="5" fill="${INK}" opacity=".4"/><text x="702" y="404" font-family="Geist" font-weight="700" font-size="22" fill="${AC}">TO</text><rect x="702" y="416" width="230" height="12" rx="6" fill="${INK}"/><rect x="702" y="438" width="170" height="10" rx="5" fill="${INK}" opacity=".4"/><circle cx="990" cy="372" r="34" fill="none" stroke="${AC}" stroke-width="8"/><path d="M1014 396 l30 30" stroke="${AC}" stroke-width="10" stroke-linecap="round"/></g>`;
const card = (y, big, title, items, col) => `<rect x="540" y="${y}" width="620" height="186" rx="20" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="572" y="${y + 74}" font-family="Instrument Serif" font-size="68" fill="${col}">${big}</text><text x="572" y="${y + 108}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${title}</text><text x="572" y="${y + 150}" font-family="Geist" font-weight="500" font-size="30" fill="${INK}" opacity=".75">${items}</text>`;
module.exports = {
  slug: 'australia-post-data-breach-5-million',
  palette: 'light',
  cover: { alt: 'A parcel with a shipping label showing sender and receiver lines, headline "Sender. Receiver. Exposed."',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${box}${label}`)}
${head(`Sender.<br>Receiver.<br><i style="color:${AC}">Exposed.</i>`, { c: INK, k: AC, kick: 'AUSTRALIA POST BREACH', t: 90, w: 520 })}${mk()}</div>` },
  art: [{ name: 'customers-vs-staff', alt: 'Australia Post breach: customer data limited to name, address and email, staff data also covers phone, birth date and pay details', caption: 'Australia Post says customer data was limited to name, address and email, while staff records can include more.', before: 'What was taken, and what was not',
    html: `<div id="g" style="background:${BG}">${svg(`${card(70, '5 million', 'Customers', 'Name, address, email', AC)}${card(290, '335,000', 'Current and former staff', 'Plus phone, birth date, pay', INK)}`)}
${head(`Who is<br><i style="color:${AC}">affected.</i>`, { c: INK, k: AC, kick: 'WHAT AUSTRALIA POST SAYS', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

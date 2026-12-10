// Cover: a torn-off calendar page "19" with a ransom tag, headline "Pay by the 19th". In-post: what Foxconn confirmed vs what is only claimed. Light ground, one red-orange accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f6f0e6', INK = '#16192b', AC = '#d9411e';
const row = (y, ok, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${ok ? AC : '#fff'}" stroke="${INK}" stroke-width="4"/><text x="604" y="${y + 64}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="34" fill="${ok ? '#fff' : INK}">${ok ? '✓' : '?'}</text><text x="662" y="${y + 62}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'foxconn-breach-whitearmor-15-million-ransom',
  palette: 'light',
  cover: { alt: 'Foxconn breach and ransom demand: calendar page with a $15 million ransom tag, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`<rect x="600" y="110" width="440" height="400" rx="26" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="600" y="110" width="440" height="100" rx="26" fill="${AC}" stroke="${INK}" stroke-width="8"/><text x="820" y="182" text-anchor="middle" font-family="Geist" font-weight="800" font-size="52" fill="#fff">DEC</text><text x="820" y="420" text-anchor="middle" font-family="Instrument Serif" font-size="230" fill="${INK}">19</text><rect x="930" y="440" width="250" height="70" rx="35" fill="${INK}" transform="rotate(-8 1055 475)"/><text x="1055" y="488" text-anchor="middle" font-family="Geist" font-weight="800" font-size="36" fill="#fff" transform="rotate(-8 1055 475)">$15M</text>`)}
${head(`Pay by<br>the <i style="color:${AC}">19th.</i>`, { c: INK, k: AC, kick: 'FOXCONN BREACH', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'confirmed-vs-claimed', alt: 'What Foxconn confirmed about the breach versus what WhiteArmor only claims', caption: 'Foxconn confirmed a server breach and data on the dark web; the 55 GB and the file contents are WhiteArmor claims.', before: 'What is confirmed, and what is only a claim',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, true, 'Servers were breached')}${row(176, true, 'Data is on the dark web')}${row(292, false, '55 GB stolen: claim')}${row(408, false, 'ID numbers inside: claim')}`)}
${head(`Confirmed,<br>or just <i style="color:${AC}">claimed?</i>`, { c: INK, k: AC, kick: 'FOXCONN BREACH', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

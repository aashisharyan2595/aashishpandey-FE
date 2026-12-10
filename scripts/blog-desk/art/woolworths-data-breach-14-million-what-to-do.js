// Cover: a drawn shopping trolley with loyalty cards spilling out, hook "Your rewards card?". In-post: what the attackers reached vs what was not affected. Light ground, one coral accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f6f1e7', INK = '#14182b', AC = '#d6452c';
const card = (x, y, r, fill) => `<g transform="rotate(${r} ${x + 70} ${y + 44})"><rect x="${x}" y="${y}" width="140" height="88" rx="14" fill="${fill}" stroke="${INK}" stroke-width="5"/><rect x="${x + 14}" y="${y + 16}" width="46" height="12" rx="6" fill="${INK}" opacity=".85"/><rect x="${x + 14}" y="${y + 40}" width="100" height="8" rx="4" fill="${INK}" opacity=".35"/><rect x="${x + 14}" y="${y + 58}" width="70" height="8" rx="4" fill="${INK}" opacity=".35"/></g>`;
const trolley = `<path d="M560 150 h70 l50 250 h330 l60 -190 h-420" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M700 250 h390 M715 320 h350" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="720" cy="470" r="30" fill="${INK}"/><circle cx="1000" cy="470" r="30" fill="${INK}"/>`;
const row = (y, ok, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${ok ? '#2f7d4f' : AC}"/><path d="${ok ? `M588 ${y + 52} l12 14 l22 -26` : `M590 ${y + 36} l30 32 M620 ${y + 36} l-30 32`}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><text x="662" y="${y + 63}" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'woolworths-data-breach-14-million-what-to-do',
  palette: 'light',
  cover: { alt: 'Woolworths data breach: shopping trolley with loyalty cards spilling out, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${trolley}${card(700, 130, -12, AC)}${card(860, 110, 8, '#fff')}${card(1000, 150, 20, '#fff')}`)}
${head(`Your<br>rewards <i style="color:${AC}">card?</i>`, { c: INK, k: AC, kick: 'WOOLWORTHS DATA BREACH', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'taken-vs-safe', alt: 'What the Woolworths attackers reached, such as name and phone, versus card details and passwords that were not affected', caption: 'Woolworths says names, contact details and card numbers were accessed, while payment details and passwords were not.', before: 'What was taken, and what was not',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, false, 'Name, birth date, address')}${row(176, false, 'Email, phone, rewards card no.')}${row(292, true, 'Bank and credit card details')}${row(408, true, 'Passwords and ID documents')}`)}
${head(`Taken,<br>and <i style="color:${AC}">not.</i>`, { c: INK, k: AC, kick: 'WHAT WOOLWORTHS SAYS', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

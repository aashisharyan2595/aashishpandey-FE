// Cover: a drawn webmail envelope with a warning mark, hook "Patch? Not yet.". In-post: mitigation checklist. Light ground, one blue accent.
const { head, mk, svg } = require('../art.js');
const BG = '#eef3fb', INK = '#14182b', AC = '#1f5fd1';
const env = `<g transform="rotate(-6 860 300)"><rect x="620" y="170" width="480" height="300" rx="24" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M630 190 L860 360 L1090 190" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g><circle cx="1070" cy="190" r="70" fill="${AC}" stroke="${INK}" stroke-width="8"/><rect x="1060" y="145" width="20" height="55" rx="8" fill="#fff"/><circle cx="1070" cy="225" r="12" fill="#fff"/>`;
const row = (y, ok, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${ok ? '#2f7d4f' : AC}"/><path d="${ok ? `M588 ${y + 52} l12 14 l22 -26` : `M590 ${y + 36} l30 32 M620 ${y + 36} l-30 32`}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><text x="662" y="${y + 63}" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'exchange-owa-zero-day-no-patch-mitigation',
  palette: 'light',
  cover: { alt: 'A webmail envelope with a warning mark, headline "Patch? Not yet."',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(env)}
${head(`Patch?<br>Not <i style="color:${AC}">yet.</i>`, { c: INK, k: AC, kick: 'EXCHANGE ZERO-DAY', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'who-is-hit', alt: 'Which Exchange versions the new Outlook Web Access flaw affects: Subscription Edition and old 2016 and 2019 yes, Exchange Online no', caption: 'Microsoft says Exchange SE is affected, 2016 and 2019 are permanently vulnerable, and Exchange Online is not.', before: 'What is confirmed, and what is not',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, false, 'Exchange SE, any update')}${row(176, false, 'Exchange 2016 / 2019, no fix')}${row(292, true, 'Exchange Online (cloud)')}${row(408, false, 'Mitigation is a stopgap only')}`)}
${head(`Who is<br>at <i style="color:${AC}">risk.</i>`, { c: INK, k: AC, kick: 'WHAT MICROSOFT SAYS', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

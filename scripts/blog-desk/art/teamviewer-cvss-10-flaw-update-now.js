// Cover: a drawn monitor showing a 10.0 score badge, hook "Score: 10.0". In-post: which builds are fixed. Light warm ground, one orange accent.
const { head, mk, svg } = require('../art.js');
const BG = '#fbf1e4', INK = '#14182b', AC = '#d9480f';
const mon = `<g transform="rotate(4 860 320)"><rect x="600" y="130" width="500" height="320" rx="26" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="630" y="160" width="440" height="230" rx="12" fill="#eef1f8" stroke="${INK}" stroke-width="4"/><path d="M780 450 L760 520 M920 450 L940 520 M720 520 L980 520" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M800 230 L800 330 L826 306 L848 352 L870 342 L848 296 L884 292 Z" fill="${INK}"/></g><circle cx="1060" cy="170" r="84" fill="${AC}" stroke="${INK}" stroke-width="8"/><text x="1060" y="190" text-anchor="middle" font-family="Geist" font-weight="800" font-size="52" fill="#fff">10.0</text>`;
const row = (y, ok, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${ok ? '#2f7d4f' : AC}"/><path d="M588 ${y + 52} l12 14 l22 -26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><text x="662" y="${y + 63}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'teamviewer-cvss-10-flaw-update-now',
  palette: 'light',
  cover: { alt: 'A computer monitor with a cursor and a 10.0 severity badge, headline "Score: 10.0"',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(mon)}
${head(`Score:<br><i style="color:${AC}">10.0.</i>`, { c: INK, k: AC, kick: 'TEAMVIEWER FLAW', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'fixed-builds', alt: 'The TeamViewer builds that fix CVE-2026-125690: 15.84.7 on desktop, 15.64.12 on Windows 7 and 8, 14.7.48883 on version 14.7, and mobile app updates', caption: 'TeamViewer lists a fixed build for every supported line, and the oldest ones update only from inside the app.', before: 'What should you do today?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, true, 'Desktop: 15.84.7')}${row(176, true, 'Windows 7 and 8: 15.64.12')}${row(292, true, 'Version 14.7: 14.7.48883')}${row(408, true, 'Mobile: update in the app store')}`)}
${head(`Which build<br>is <i style="color:${AC}">fixed.</i>`, { c: INK, k: AC, kick: 'FIXED VERSIONS', t: 110, w: 480, font: "400 84px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

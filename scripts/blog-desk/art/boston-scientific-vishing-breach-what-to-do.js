// Cover: a drawn phone handset with a file folder pulled out of the earpiece, hook "It started with a call". In-post: where the reports disagree. Dark ground, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#10162b', INK = '#f4efe4', AC = '#f5b867', LINE = '#f4efe4';
const handset = `<path d="M640 330 C610 250 640 190 720 175 L790 165 C830 160 850 190 846 230 L840 270 C836 292 816 304 796 308 L770 313 C790 380 840 430 910 450 L918 424 C922 404 940 390 962 392 L1004 398 C1040 404 1056 436 1046 470 C1030 550 960 590 880 570 C760 540 670 450 640 330 Z" fill="none" stroke="${LINE}" stroke-width="16" stroke-linejoin="round"/>`;
const folder = `<g transform="rotate(-8 1000 220)"><path d="M900 150 h70 l30 36 h140 a14 14 0 0 1 14 14 v150 a14 14 0 0 1 -14 14 h-240 a14 14 0 0 1 -14 -14 v-186 a14 14 0 0 1 14 -14 z" fill="${AC}" stroke="${LINE}" stroke-width="8"/><rect x="930" y="230" width="150" height="10" rx="5" fill="${BG}" opacity=".7"/><rect x="930" y="262" width="110" height="10" rx="5" fill="${BG}" opacity=".7"/></g>`;
const row = (y, hot, t, s) => `<rect x="540" y="${y}" width="620" height="120" rx="18" fill="#1b2340" stroke="${hot ? AC : LINE}" stroke-width="4"/><text x="580" y="${y + 52}" font-family="Geist" font-weight="700" font-size="34" fill="${INK}">${t}</text><text x="580" y="${y + 94}" font-family="Geist" font-size="28" fill="${hot ? AC : '#b9bfd6'}">${s}</text>`;
module.exports = {
  slug: 'boston-scientific-vishing-breach-what-to-do',
  palette: 'dark',
  cover: { alt: 'Boston Scientific data breach: phone handset with a file folder pulled out of it, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${handset}${folder}`)}
${head(`It started<br>with a <i style="color:${AC}">call</i>`, { c: INK, k: AC, kick: 'BOSTON SCIENTIFIC BREACH', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'reports-disagree', alt: 'Boston Scientific breach: reports give 177,789 or 117,789 people and disagree on Social Security numbers', caption: 'Outlets give 177,789 or 117,789 people, and the sample letter says Social Security numbers were not affected while some reports list them.', before: 'Were Social Security numbers taken?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(40, false, 'People affected: 177,789', 'Help Net, SecurityWeek, teiss, BreachNews')}${row(176, false, 'People affected: 117,789', 'BleepingComputer, CXO Digitalpulse')}${row(312, true, 'Social Security: listed', 'Texas filing, as reported')}${row(448, true, 'Social Security: not affected', 'Company sample letter')}`)}
${head(`Reports<br><i style="color:${AC}">disagree</i>`, { c: INK, k: AC, kick: 'READ YOUR OWN LETTER', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

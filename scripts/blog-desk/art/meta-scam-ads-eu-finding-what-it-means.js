// Cover: a phone showing a fake celebrity investment ad with a warning flag, hook "Who pays for scam ads?". In-post: the four things the Commission wants Meta to do. Light ground, one cobalt accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f3efe6', INK = '#14182b', AC = '#2a5bd7', WARN = '#e0902a';
const phone = `<rect x="640" y="40" width="330" height="560" rx="46" fill="#fff" stroke="${INK}" stroke-width="10"/><rect x="760" y="62" width="90" height="12" rx="6" fill="${INK}"/>
<rect x="672" y="110" width="266" height="40" rx="10" fill="${INK}" opacity=".12"/><text x="690" y="138" font-family="Geist" font-weight="700" font-size="22" fill="${INK}">Sponsored</text>
<circle cx="805" cy="270" r="74" fill="${AC}" opacity=".18" stroke="${INK}" stroke-width="6"/><circle cx="805" cy="252" r="26" fill="${INK}"/><path d="M752 322 q53 -52 106 0" fill="${INK}"/>
<rect x="690" y="372" width="230" height="22" rx="11" fill="${INK}" opacity=".85"/><rect x="690" y="410" width="170" height="14" rx="7" fill="${INK}" opacity=".35"/>
<rect x="690" y="470" width="230" height="70" rx="16" fill="${AC}"/><text x="805" y="517" text-anchor="middle" font-family="Geist" font-weight="700" font-size="30" fill="#fff">Invest now</text>`;
const flag = `<g transform="rotate(12 1010 150)"><path d="M1000 70 v220" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M1005 78 h150 l-34 44 l34 44 h-150z" fill="${WARN}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><text x="1062" y="140" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" fill="${INK}">!</text></g>`;
const coin = (x, y) => `<circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="${INK}" stroke-width="6"/><text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="34" fill="${INK}">€</text>`;
const row = (y, n, t) => `<rect x="520" y="${y}" width="660" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="584" cy="${y + 52}" r="34" fill="${AC}"/><text x="584" y="${y + 64}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" fill="#fff">${n}</text><text x="640" y="${y + 63}" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'meta-scam-ads-eu-finding-what-it-means',
  palette: 'light',
  cover: { alt: 'A phone showing a fake celebrity investment ad with a warning flag, headline "Who pays for scam ads?"',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${phone}${flag}${coin(560, 470)}${coin(1090, 480)}`)}
${head(`Who pays<br>for <i style="color:${AC}">scam ads?</i>`, { c: INK, k: AC, kick: 'EU VS META', t: 110, w: 520 })}${mk()}</div>` },
  art: [{ name: 'four-asks', alt: 'The four things the EU Commission wants Meta to do about scam ads: verify advertisers, ease reporting, share signals with banks, train reviewers', caption: 'The Commission wants advertiser checks, easier reporting, shared signals with banks and better trained reviewers.', before: 'What does the Commission want Meta to do?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, 1, 'Verify who is behind an ad')}${row(176, 2, 'Make bulk reporting easy')}${row(292, 3, 'Share signals with banks')}${row(408, 4, 'Train human reviewers')}`)}
${head(`Four<br>asks for <i style="color:${AC}">Meta.</i>`, { c: INK, k: AC, kick: 'THE COMMISSION SAYS', t: 110, w: 440, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

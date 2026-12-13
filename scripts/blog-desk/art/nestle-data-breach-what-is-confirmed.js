// Cover: a coffee bean split open with a padlock and file icons falling out, hook "Claimed vs confirmed". In-post: what Nestle confirmed versus what the two groups claim. Dark ground, cream ink, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#12142b', INK = '#fff4e0', AC = '#ffb93b', PL = '#2b3060';
const half = (dx, dy, r, clip) => `<g transform="translate(${dx} ${dy}) rotate(${r} 860 270)"><clipPath id="${clip}"><path d="${clip === 'cl' ? 'M700 60 H860 L835 160 L880 220 L840 290 L875 360 L850 490 H700 Z' : 'M860 60 H1020 V490 H850 L875 360 L840 290 L880 220 L835 160 Z'}"/></clipPath><g clip-path="url(#${clip})"><ellipse cx="860" cy="270" rx="140" ry="185" fill="${PL}" stroke="${INK}" stroke-width="6"/></g></g>`;
const doc = (x, y, r) => `<g transform="rotate(${r} ${x + 34} ${y + 44})"><rect x="${x}" y="${y}" width="68" height="88" rx="8" fill="${INK}"/><rect x="${x + 12}" y="${y + 18}" width="44" height="7" rx="3" fill="${BG}" opacity=".7"/><rect x="${x + 12}" y="${y + 36}" width="34" height="7" rx="3" fill="${BG}" opacity=".5"/><rect x="${x + 12}" y="${y + 54}" width="40" height="7" rx="3" fill="${BG}" opacity=".5"/></g>`;
const lock = `<g transform="translate(820 470)"><path d="M16 40 V22 a24 24 0 0 1 48 0" fill="none" stroke="${AC}" stroke-width="9" stroke-linecap="round" transform="rotate(-25 40 22)"/><rect x="0" y="40" width="80" height="62" rx="12" fill="${AC}"/><circle cx="40" cy="70" r="8" fill="${BG}"/></g>`;
const bean = `${half(-38, 0, -8, 'cl')}${half(38, 0, 8, 'cr')}${doc(780, 470, -14)}${doc(930, 480, 12)}${doc(1050, 440, 22)}${lock.replace('translate(820 470)', 'translate(1040 120)')}`;
const row = (y, ok, t, s) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="${PL}"/><circle cx="604" cy="${y + 52}" r="30" fill="${ok ? AC : 'none'}" stroke="${ok ? AC : INK}" stroke-width="5" ${ok ? '' : 'stroke-dasharray="9 9"'}/><text x="662" y="${y + 48}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${t}</text><text x="662" y="${y + 82}" font-family="Geist" font-weight="500" font-size="26" fill="${INK}" opacity=".75">${s}</text>`;
module.exports = {
  slug: 'nestle-data-breach-what-is-confirmed',
  palette: 'dark',
  cover: { alt: 'Nestlé data breach: a coffee bean split open with a padlock and file icons falling out, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(bean)}
${head(`Claimed<br>vs <i style="color:${AC}">confirmed.</i>`, { c: INK, k: AC, kick: 'NESTLÉ DATA BREACH', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'confirmed-vs-claimed', alt: 'Nestlé data breach: what Nestlé confirmed versus what two hacking groups claim about files, records and ransom', caption: 'Nestlé confirmed access to employee data and certain consumer and partner data. The file counts, the record counts and the $80 million demand are the hackers’ claims.', before: 'What do the hackers claim to have?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(40, true, 'Confirmed by Nestlé', 'Employee data, some consumer and partner data')}${row(156, false, 'Claimed: 51 GB, 360,000 files', 'Emperador, not confirmed')}${row(272, false, 'Claimed: 987,400 records', 'The CABAL, directory sample matches')}${row(388, false, 'Claimed: $80 million demand', 'Reported ransom, not confirmed')}`)}
${head(`Said by Nestlé.<br>Said by <i style="color:${AC}">hackers.</i>`, { c: INK, k: AC, kick: 'WHO SAYS WHAT', t: 110, w: 480, font: "400 72px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

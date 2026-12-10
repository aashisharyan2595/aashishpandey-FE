// Concept file: RBI debit hold rules (money mule accounts). Light cream ground, vermilion accent.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f7efe1', INK = '#1d1a24', RED = '#c4432b', CREAM = '#fffaf0', PALE = '#efe3cf', SAND = '#e3d2b4';
const card = `<g transform="translate(900,330) rotate(-7)"><rect x="-230" y="-140" width="460" height="280" rx="26" fill="${CREAM}" stroke="${INK}" stroke-width="7"/><rect x="-230" y="-80" width="460" height="52" fill="${INK}"/><rect x="-190" y="40" width="150" height="16" rx="6" fill="${INK}" opacity=".55"/><rect x="-190" y="76" width="260" height="16" rx="6" fill="${INK}" opacity=".3"/><circle cx="170" cy="86" r="26" fill="${SAND}" stroke="${INK}" stroke-width="5"/></g>`;
const lock = `<g transform="translate(940,360)"><path d="M-46 -20 V-62 a46 46 0 0 1 92 0 V-20" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><rect x="-78" y="-26" width="156" height="120" rx="20" fill="${RED}" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="26" r="15" fill="${INK}"/><rect x="-6" y="30" width="12" height="36" rx="5" fill="${INK}"/></g>`;
const badge = `<g transform="translate(1040,170) rotate(8)"><circle r="62" fill="${INK}"/><text y="-2" text-anchor="middle" font-family="Geist" font-weight="900" font-size="70" fill="${CREAM}">7</text><text y="36" text-anchor="middle" font-family="Geist" font-weight="800" font-size="26" letter-spacing="3" fill="${CREAM}">DAYS</text></g>`;
const step = (x, n, t) => `<g transform="translate(${x},400)"><circle r="46" fill="${n === '31' ? RED : CREAM}" stroke="${INK}" stroke-width="6"/><text y="14" text-anchor="middle" font-family="Geist" font-weight="900" font-size="${n === '31' ? 40 : 44}" fill="${n === '31' ? CREAM : INK}">${n}</text><text y="102" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" fill="${INK}">${t}</text></g>`;
module.exports = {
  slug: 'rbi-debit-hold-rules-money-mule-accounts',
  palette: 'light',
  cover: { alt: 'RBI\'s debit hold rules for mule accounts: bank card with a red padlock and a 7 days badge, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${card}${lock}${badge}`)}
${head(`Frozen on<br>suspicion?<br><i style="color:${RED}">You get 7 days.</i>`, { c: INK, k: RED, kick: 'RBI DEBIT HOLD RULES', t: 70, w: 640 })}${mk()}</div>` },
  art: [{ name: 'hold-timeline', alt: 'Debit hold timeline: notice, 7 days to reply, 7 days for the bank, release on day 31', caption: 'The debit hold steps in the RBI directions that start on 1 July 2027.', before: 'How is this different',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`<line x1="170" y1="400" x2="1030" y2="400" stroke="${INK}" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>${step(170, '1', 'Notice')}${step(420, '7', 'You reply')}${step(670, '7', 'Bank decides')}${step(1030, '31', 'Release')}`)}
${head(`Seven, seven,<br><i style="color:${RED}">then day 31.</i>`, { c: INK, k: RED, kick: 'THE HOLD CLOCK', t: 40, w: 760, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

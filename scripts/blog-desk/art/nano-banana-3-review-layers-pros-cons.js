// Cover: three stacked image layers, the middle one lifted and highlighted, hook "Edit one thing only". In-post: precise-edit scores 0.701, 0.794, 0.824. Dark ground, cream ink, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#12142b', INK = '#fff4e0', AC = '#ffb93b', PL = '#2b3060';
const layer = (x, y, fill, stroke, w) => `<g transform="translate(${x} ${y}) skewX(-18)"><rect width="440" height="170" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/></g>`;
const stack = `${layer(640, 330, PL, INK, 5)}${layer(600, 210, AC, INK, 7)}<circle cx="760" cy="290" r="26" fill="${BG}"/><path d="M880 270 l60 -30 l60 30 l-60 30 z" fill="${BG}" opacity=".85"/>${layer(560, 90, PL, INK, 5)}<path d="M1070 160 l50 -50 M1120 110 v36 M1120 110 h-36" fill="none" stroke="${AC}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
const bar = (y, w, col, label, v) => `<rect x="540" y="${y}" width="480" height="96" rx="18" fill="${PL}"/><rect x="540" y="${y}" width="${w}" height="96" rx="18" fill="${col}"/><text x="568" y="${y + 60}" font-family="Geist" font-weight="700" font-size="32" fill="${col === AC ? BG : INK}">${label}</text><text x="1048" y="${y + 64}" font-family="Geist" font-weight="800" font-size="42" fill="${col === AC ? AC : INK}">${v}</text>`;
module.exports = {
  slug: 'nano-banana-3-review-layers-pros-cons',
  palette: 'dark',
  cover: { alt: 'Nano Banana 3 review: three stacked image layers with one layer lifted out for editing, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(stack)}
${head(`Edit one<br>thing <i style="color:${AC}">only.</i>`, { c: INK, k: AC, kick: 'NANO BANANA 3', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'edit-scores', alt: 'Nano Banana 3 precise-edit scores in Google tests: 0.824 against 0.794 for GPT-Image-2.5 and 0.701 for Nano Banana 2.1', caption: "On Google's own precise-edit test, Nano Banana 3 Thinking scored 0.824, GPT-Image-2.5 Sunburst 0.794 and Nano Banana 2.1 Thinking 0.701.", before: 'What are the pros?',
    html: `<div id="g" style="background:${BG}">${svg(`${bar(60, 408, '#6b72b8', 'Nano Banana 2.1', '0.701')}${bar(176, 462, '#6b72b8', 'GPT-Image-2.5', '0.794')}${bar(292, 480, AC, 'Nano Banana 3', '0.824')}`)}
${head(`Google's test.<br>Google's <i style="color:${AC}">numbers.</i>`, { c: INK, k: AC, kick: 'PRECISE EDITS', t: 110, w: 480, font: "400 72px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

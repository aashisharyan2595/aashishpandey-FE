// Concept file: GPT-6.2 Astra and Sol. Cream ground, orange accent. Cover = an old tall coin stack (dashed) beside a shorter solid one with a -20% arrow. In-post = three independent index scores as dots on a line.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f6efe1', INK = '#16182b', ORANGE = '#d4601a', PALE = '#ece3d0', CREAM = '#fffaf0';
const coin = (x, y, fill, dash) => `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round" ${dash ? 'stroke-dasharray="14 12" opacity=".5"' : ''}><rect x="${x - 96}" y="${y - 26}" width="192" height="30" fill="${fill}"/><ellipse cx="${x}" cy="${y + 4}" rx="96" ry="26" fill="${fill}"/><ellipse cx="${x}" cy="${y - 26}" rx="96" ry="26" fill="${fill}"/></g>`;
const stack = (x, base, n, fill, dash) => Array.from({ length: n }, (_, i) => coin(x, base - i * 34, fill, dash)).join('');
const row = (y, label, val, fill, hero) => { const x = 420 + (val - 50) * 36; return `<g><text x="60" y="${y + 14}" font-family="Geist" font-weight="800" font-size="34" fill="${INK}">${label}</text><line x1="420" x2="${x}" y1="${y}" y2="${y}" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${hero ? 34 : 28}" fill="${fill}" stroke="${INK}" stroke-width="6"/><text x="${x + 54}" y="${y + 18}" font-family="Instrument Serif" font-size="${hero ? 78 : 62}" fill="${INK}">${val}</text></g>`; };
module.exports = {
  slug: 'gpt-6-2-astra-sol-what-changed',
  palette: 'light',
  cover: { alt: 'A tall dashed stack of coins beside a shorter orange stack with a minus 20 percent arrow, headline "20% cheaper. Smarter?"',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${stack(740, 470, 6, CREAM, true)}${stack(990, 470, 5, ORANGE, false)}
<path d="M840 215 C870 205 890 215 902 240" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M886 232 L904 246 L918 226" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<text x="990" y="582" text-anchor="middle" font-family="Instrument Serif" font-size="64" fill="${INK}">-20%</text>`)}
${head(`20% cheaper.<br><i style="color:${ORANGE}">Smarter?</i>`, { c: INK, k: ORANGE, kick: 'GPT-6.2 ASTRA AND SOL', t: 70, w: 620 })}${mk()}</div>` },
  art: [{ name: 'index-dots', alt: 'Three independent index scores: Claude Fable 5.2 at 65, GPT-6.2 Astra at 62, Gemini 4 Carbon at 60', caption: 'On the Artificial Analysis Intelligence Index, as BetaNews reports it, Astra scores 62, behind Claude Fable 5.2 at 65 and ahead of Gemini 4 Carbon at 60.', before: 'What do independent tests and users say?',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${row(300, 'Fable 5.2', 65, CREAM, false)}${row(400, 'GPT-6.2 Astra', 62, ORANGE, true)}${row(500, 'Gemini 4 Carbon', 60, CREAM, false)}`)}
${head(`Second place,<br><i style="color:${ORANGE}">not first.</i>`, { c: INK, k: ORANGE, kick: 'INDEPENDENT INDEX SCORE', t: 40, w: 700, font: "400 84px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

// Cover: a code window with a check badge next to a black box with a question mark, hook "Proof or black box?". In-post: what is settled and what is open. Bold teal ground, cream ink, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#0e7c6b', INK = '#fff7e6', DK = '#0b1f1b', AC = '#ffc233';
const win = `<g transform="rotate(-4 800 280)"><rect x="590" y="90" width="460" height="300" rx="24" fill="${INK}" stroke="${DK}" stroke-width="8"/><rect x="590" y="90" width="460" height="56" rx="24" fill="${DK}"/><circle cx="628" cy="118" r="9" fill="${AC}"/><circle cx="660" cy="118" r="9" fill="${INK}"/><path d="M626 190 h200 M626 226 h290 M626 262 h150 M626 298 h250 M626 334 h190" stroke="${DK}" stroke-width="12" stroke-linecap="round" opacity=".75"/></g><circle cx="1050" cy="110" r="70" fill="${AC}" stroke="${DK}" stroke-width="8"/><path d="M1018 112 l24 26 l42 -50" fill="none" stroke="${DK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
const box = `<g transform="rotate(5 940 460)"><rect x="800" y="350" width="260" height="220" rx="22" fill="${DK}" stroke="${INK}" stroke-width="8"/><text x="930" y="510" text-anchor="middle" font-family="Instrument Serif" font-style="italic" font-size="170" fill="${AC}">?</text></g>`;
const row = (y, mark, col, t) => `<rect x="520" y="${y}" width="640" height="112" rx="20" fill="${INK}" stroke="${DK}" stroke-width="5"/><circle cx="588" cy="${y + 56}" r="36" fill="${col}"/>${mark === 'ok' ? `<path d="M570 ${y + 56} l14 16 l26 -30" fill="none" stroke="${DK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : `<text x="588" y="${y + 72}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" fill="${DK}">?</text>`}<text x="646" y="${y + 66}" font-family="Geist" font-weight="700" font-size="31" fill="${DK}">${t}</text>`;
module.exports = {
  slug: 'riemann-hypothesis-ai-proof-explained',
  palette: 'bold',
  cover: { alt: 'AI proof of the Riemann hypothesis: checked code window beside a black box, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(win + box)}
${head(`Proof or<br><i style="color:${AC}">black box?</i>`, { c: INK, k: AC, kick: 'RIEMANN HYPOTHESIS', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'checked-vs-open', alt: 'Three rows on the AI Riemann hypothesis proof: machine-checked in 48 hours, human understanding and Clay verdict still open', caption: 'A computer verified the proof in under 48 hours, but human understanding and the Clay Institute verdict are still open.', before: 'What is not settled?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, 'ok', AC, 'Machine-checked in under 48h')}${row(196, 'q', INK, 'Understood by humans: not yet')}${row(332, 'q', INK, 'Clay says solved: not yet')}`)}
${head(`Checked,<br>not yet <i style="color:${AC}">understood.</i>`, { c: INK, k: AC, kick: 'WHERE IT STANDS', t: 110, w: 480, font: "400 76px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

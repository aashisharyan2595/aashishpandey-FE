// Cover: a lattice of dots with one link snapped, "Quantum only. Not yet." In-post: what the attack needs. Light ground, one teal accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f3f0e6', INK = '#13202b', TL = '#0d7a6c';
const dots = [], lines = [];
for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const x = 600 + c * 76 + r * 18, y = 150 + r * 76; dots.push([x, y, r, c]); }
dots.forEach(([x, y, r, c]) => { if (c < 6 && !(r === 2 && c === 3)) lines.push(`<line x1="${x}" y1="${y}" x2="${x + 76}" y2="${y}" stroke="${INK}" stroke-width="4" opacity=".55"/>`); if (r < 4) lines.push(`<line x1="${x}" y1="${y}" x2="${x + 18}" y2="${y + 76}" stroke="${INK}" stroke-width="4" opacity=".55"/>`); });
const pts = dots.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r === 2 && (c === 3 || c === 4) ? 13 : 10}" fill="${r === 2 && (c === 3 || c === 4) ? TL : INK}"/>`).join('');
const gap = `<path d="M${600 + 3 * 76 + 18 * 2 + 22} 302 l14 -14 m0 0 l14 14 M${600 + 3 * 76 + 18 * 2 + 22} 302 l14 14" stroke="${TL}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>`;
const chip = (y, n, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="600" cy="${y + 52}" r="26" fill="${TL}"/><text x="600" y="${y + 63}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="32" fill="#fff">${n}</text><text x="650" y="${y + 62}" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'anthropic-lattice-cryptography-attack-what-we-know',
  palette: 'light',
  cover: { alt: 'Anthropic\'s lattice cryptography attack: grid of linked dots with one link cut, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${lines.join('')}${pts}${gap}`)}
${head(`Quantum only.<br><i style="color:${TL}">Not yet.</i>`, { c: INK, k: TL, kick: 'LATTICE ENCRYPTION ATTACK', t: 110, w: 520 })}${mk()}</div>` },
  art: [{ name: 'what-it-needs', alt: 'What the reported Anthropic lattice attack needs: a big quantum computer, far more computation, no classical gain', caption: 'What the cryptographers say about the attack: it needs large-scale quantum computing and far more computation than the best earlier attacks, and no classical attack got better.', before: 'What it means',
    html: `<div id="g" style="background:${BG}">${svg(`${chip(110, '1', 'Large quantum computer')}${chip(246, '2', 'Far more computation')}${chip(382, '3', 'No better classical attack')}`)}
${head(`What it<br><i style="color:${TL}">needs.</i>`, { c: INK, k: TL, kick: 'THE REPORTED ATTACK', t: 110, w: 480, font: "400 104px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

// Cover: nine medals in a 3 by 3 grid, eight filled brass and one dashed empty (Art Direction), hook "Eight wins. One miss." In-post: GTA 6's nine nominations as a scoreboard. Bold teal ground, cream ink, brass accent.
const { head, mk, svg } = require('../art.js');
const BG = '#0e7c86', INK = '#fbf3e2', BRASS = '#f3c96b', DARK = '#0a4f56';
const medal = (x, y, won) => won
  ? `<g transform="translate(${x},${y})"><circle r="58" fill="${BRASS}" stroke="${DARK}" stroke-width="7"/><path d="M0 -30 L9 -9 L32 -7 L14 8 L20 31 L0 19 L-20 31 L-14 8 L-32 -7 L-9 -9 Z" fill="${INK}" stroke="${DARK}" stroke-width="5" stroke-linejoin="round"/></g>`
  : `<g transform="translate(${x},${y})"><circle r="58" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="10 14" stroke-linecap="round"/><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="${INK}" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>`;
const grid = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => medal(740 + c * 150, 130 + r * 150, !(r === 2 && c === 2)))).join('');
const row = (y, t, s, won) => `<rect x="540" y="${y}" width="620" height="62" rx="14" fill="${won ? DARK : 'none'}" stroke="${won ? 'none' : INK}" stroke-width="4" stroke-dasharray="${won ? '0' : '8 10'}"/><circle cx="578" cy="${y + 31}" r="18" fill="${won ? BRASS : 'none'}" stroke="${won ? 'none' : INK}" stroke-width="4"/><text x="614" y="${y + 41}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${t}</text><text x="1140" y="${y + 41}" text-anchor="end" font-family="Geist" font-weight="500" font-size="26" fill="${won ? BRASS : INK}">${s}</text>`;
const names = ['Game of the Year', 'Game Direction', 'Narrative', 'Score and Music', 'Audio Design', 'Action/Adventure', 'Best Performance', "Players' Voice"];
const rows = names.map((n, i) => row(28 + i * 64, n, 'Won', true)).join('') + row(28 + 8 * 64, 'Art Direction', 'Lost to Zelda', false);
module.exports = {
  slug: 'game-awards-2026-gta-6-wins-reveals',
  palette: 'bold',
  cover: { alt: 'Game Awards 2026 GTA 6 wins: nine medals, eight gold and one empty dashed circle, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(grid)}
${head(`Eight wins.<br><i style="color:${BRASS}">One</i> miss.`, { c: INK, k: BRASS, kick: 'GTA 6 AT THE GAME AWARDS', t: 110, w: 560 })}${mk()}</div>` },
  art: [{ name: 'nine-nominations', alt: 'Game Awards 2026 GTA 6 results: eight categories won and Best Art Direction lost to Ocarina of Time', caption: 'GTA 6 won eight of its nine nominations; Best Art Direction went to The Legend of Zelda: Ocarina of Time.', before: 'Which award did GTA 6 lose',
    html: `<div id="g" style="background:${BG}">${svg(rows)}
${head(`Nine nominations.<br><i style="color:${BRASS}">One</i> loss.`, { c: INK, k: BRASS, kick: 'THE GAME AWARDS 2026', t: 110, w: 480, font: "400 64px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

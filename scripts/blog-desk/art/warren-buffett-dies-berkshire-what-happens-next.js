// Cover: three name plates, Buffett's faded and handed on to Abel (CEO) and Howard (chairman). In-post: his stake, 30% of votes but 13.7% of the economics.
// Light ground, one teal accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f4efe3', INK = '#14141f', TL = '#0f8f86', GR = '#c9c2b0';
const plate = (x, y, w, name, role, on) => `<rect x="${x}" y="${y}" width="${w}" height="110" rx="14" fill="${on ? INK : 'none'}" stroke="${on ? INK : GR}" stroke-width="5" ${on ? '' : 'stroke-dasharray="10 10"'}/>
<text x="${x + w / 2}" y="${y + 50}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="40" fill="${on ? BG : GR}">${name}</text>
<text x="${x + w / 2}" y="${y + 86}" text-anchor="middle" font-family="Geist" font-weight="600" font-size="26" fill="${on ? TL : GR}">${role}</text>`;
const bar = (y, pct, label, fill) => `<rect x="560" y="${y}" width="540" height="64" rx="12" fill="none" stroke="${INK}" stroke-width="4"/><rect x="560" y="${y}" width="${540 * pct / 100}" height="64" rx="12" fill="${fill}"/>
<text x="560" y="${y - 16}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${label}</text>`;
module.exports = {
  slug: 'warren-buffett-dies-berkshire-what-happens-next',
  palette: 'light',
  cover: { alt: 'Three name plates: Buffett faded, handing on to Abel as CEO and Howard Buffett as chairman, headline "The handover came first."',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${plate(560, 140, 540, 'Buffett', 'chairman emeritus', false)}
<path d="M830 270 L830 330 M830 330 L690 330 M830 330 L970 330 M690 330 L690 372 M970 330 L970 372" fill="none" stroke="${TL}" stroke-width="6" stroke-linecap="round"/>${plate(560, 380, 260, 'Abel', 'CEO', true)}${plate(840, 380, 260, 'Howard', 'chairman', true)}`)}
${head(`The handover<br><i style="color:${TL}">came first.</i>`, { c: INK, k: TL, kick: 'BUFFETT, 1930 TO 2026', t: 120, w: 500 })}${mk()}</div>` },
  art: [{ name: 'stake', alt: 'Two bars: Buffett held about 30% of Berkshire votes but 13.7% of its economic interest', caption: 'As of 4 March 2026, Buffett held about 30% of Berkshire\'s voting power but 13.7% of its economic interest (Stock Titan, citing the proxy).', before: 'What happens to his shares',
    html: `<div id="g" style="background:${BG}">${svg(`${bar(210, 30, 'Voting power: about 30%', TL)}${bar(380, 13.7, 'Economic interest: 13.7%', INK)}`)}
${head(`Votes<br><i style="color:${TL}">outrun</i> money.`, { c: INK, k: TL, kick: 'HIS BERKSHIRE STAKE', t: 120, w: 480 })}${mk('right:auto;left:64px')}</div>` }],
};

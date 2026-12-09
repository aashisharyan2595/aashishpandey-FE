// Cover: a grid of grey squares (the flaws) with four lit blue ones, hook "Ignore the count. Fix these four." In-post: the four jobs as a checklist. Light cream ground, one blue accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f3efe6', INK = '#14182b', AC = '#2457d6', PALE = '#e4e9f7';
const lit = new Set([14, 31, 52, 77]);
let grid = '';
for (let r = 0; r < 9; r++) for (let c = 0; c < 12; c++) {
  const i = r * 12 + c, x = 540 + c * 50, y = 80 + r * 50, on = lit.has(i);
  grid += `<rect x="${x}" y="${y}" width="38" height="38" rx="9" fill="${on ? AC : INK}" opacity="${on ? 1 : .16}"${on ? ` stroke="${INK}" stroke-width="4"` : ''}/>`;
}
const row = (y, n, t, s) => `<g transform="translate(0,${y})"><rect x="520" y="0" width="640" height="104" rx="20" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="578" cy="52" r="26" fill="${AC}"/><text x="578" y="63" text-anchor="middle" font-family="Geist" font-weight="800" font-size="32" fill="#fff">${n}</text><text x="626" y="48" font-family="Geist" font-weight="700" font-size="34" fill="${INK}">${t}</text><text x="626" y="84" font-family="Geist" font-weight="500" font-size="26" fill="${INK}" opacity=".7">${s}</text></g>`;
module.exports = {
  slug: 'microsoft-december-patch-tuesday-update-now',
  palette: 'light',
  cover: { alt: 'A grid of grey squares for the flaws, four of them lit blue, headline "Ignore the count. Fix these four."',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(grid)}
${head(`Ignore the count.<br><i style="color:${AC}">Fix these four.</i>`, { c: INK, k: AC, kick: 'DECEMBER PATCH TUESDAY', t: 90, w: 500 })}${mk()}</div>` },
  art: [{ name: 'four-jobs', alt: 'Four jobs after Microsoft December Patch Tuesday: Windows update, Azure secrets, Exchange mitigation, .NET on IIS', caption: 'The short list: the Windows update, Azure API Management secrets, the Exchange mitigation and .NET on IIS servers.', before: 'What is confirmed',
    html: `<div id="g" style="background:${PALE}">${svg(`${row(40, 1, 'Install KB5135566', 'KB5135564 on Windows 11 26H1')}${row(170, 2, 'Rotate Azure API secrets', 'Fixed Nov 19, old keys not cancelled')}${row(300, 3, 'Check Exchange mitigation', 'Per server, do not assume')}${row(430, 4, 'Patch .NET on IIS', 'CVE-2026-142748, NemesIIS')}`)}
${head(`The short<br><i style="color:${AC}">list.</i>`, { c: INK, k: AC, kick: 'WHAT TO DO', t: 90, w: 440, font: "400 100px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

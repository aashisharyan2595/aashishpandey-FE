// Cover: a Mac window with a ghost cursor working inside it and the user's cursor outside, "Who holds the mouse?". In-post: the three permission choices Gemini offers per app. Light ground, orange accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f6f2ea', INK = '#14182b', AC = '#d9531e';
const cur = (x, y, f, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 L0 120 L32 92 L52 140 L74 130 L54 84 L98 84 Z" fill="${f}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
const win = `<rect x="560" y="90" width="560" height="360" rx="26" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M560 150 H1120" stroke="${INK}" stroke-width="6"/><circle cx="600" cy="120" r="9" fill="${AC}"/><circle cx="632" cy="120" r="9" fill="${INK}"/><circle cx="664" cy="120" r="9" fill="#cfc8b8"/><rect x="600" y="190" width="250" height="26" rx="13" fill="#e8e2d4"/><rect x="600" y="240" width="400" height="26" rx="13" fill="#e8e2d4"/><rect x="600" y="290" width="330" height="26" rx="13" fill="#e8e2d4"/><rect x="900" y="360" width="170" height="56" rx="28" fill="${AC}" stroke="${INK}" stroke-width="5"/>`;
const opt = (y, n, t, f, c) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="${f}" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${c === '#fff' ? AC : INK}"/><text x="604" y="${y + 62}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="26" fill="#fff">${n}</text><text x="662" y="${y + 62}" font-family="Geist" font-weight="700" font-size="32" fill="${c}">${t}</text>`;
module.exports = {
  slug: 'gemini-mac-computer-use-pros-cons',
  palette: 'light',
  cover: { alt: 'A Mac window with an orange cursor working inside it and a second cursor waiting outside, headline "Who holds the mouse?"',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${win}${cur(930, 340, AC, 1)}${cur(520, 400, '#fff', 1.1)}`)}
${head(`Who holds<br>the <i style="color:${AC}">mouse?</i>`, { c: INK, k: AC, kick: 'GEMINI ON MAC', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'permission-choices', alt: 'The three choices Gemini gives for each new app: deny, allow once, allow on an ongoing basis', caption: 'Gemini asks before controlling a new app: deny it, allow it once, or allow it on an ongoing basis.', before: 'How does it work in practice?',
    html: `<div id="g" style="background:${BG}">${svg(`${opt(80, '1', 'Deny access', '#fff', INK)}${opt(210, '2', 'Allow once', '#fff', INK)}${opt(340, '3', 'Allow on an ongoing basis', INK, '#fff')}`)}
${head(`Ask first,<br>every <i style="color:${AC}">app.</i>`, { c: INK, k: AC, kick: 'APP PERMISSIONS', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

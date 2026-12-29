// Concept file: Claude Desktop hidden device check. Light cool ground, coral accent. Cover: a laptop with a power switch turned off; in-post: two lists side by side (Anthropic's list vs what the researchers' offline run asked for).
const { head, mk, svg } = require('../art.js');
const GROUND = '#eaf0f6', INK = '#14213d', CORAL = '#e0472b', PAPER = '#fbfdff', PALE = '#dde6f0';
const laptop = (x, y) => `<g transform="translate(${x},${y})"><rect x="-190" y="-130" width="380" height="250" rx="22" fill="${PAPER}" stroke="${INK}" stroke-width="9"/><path d="M-250 120 H250 L220 160 H-220 Z" fill="${INK}"/><circle cx="0" cy="-5" r="62" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-100 -5 Q0 -75 100 -5 Q0 65 -100 -5 Z" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="0" cy="-5" r="20" fill="${INK}"/></g>`;
const toggle = (x, y) => `<g transform="translate(${x},${y})"><rect x="-80" y="-38" width="160" height="76" rx="38" fill="${CORAL}" stroke="${INK}" stroke-width="8"/><circle cx="-40" cy="0" r="27" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><path d="M38 -16 l24 32 M62 -16 l-24 32" stroke="${PAPER}" stroke-width="9" stroke-linecap="round"/></g>`;
const row = (x, y, w, t, hot) => `<g><rect x="${x}" y="${y}" width="${w}" height="64" rx="14" fill="${hot ? CORAL : PAPER}" stroke="${INK}" stroke-width="5"/><text x="${x + 22}" y="${y + 42}" font-family="Geist" font-weight="700" font-size="30" fill="${hot ? PAPER : INK}">${t}</text></g>`;
const left = ['Machine IDs', 'Disk encryption', 'VPN or proxy'].map((t, i) => row(60, 300 + i * 80, 500, t, false)).join('');
const right = ['Usernames', 'Open network ports', 'Key and mouse counts'].map((t, i) => row(640, 300 + i * 80, 500, t, true)).join('');
module.exports = {
  slug: 'claude-desktop-hidden-device-check',
  palette: 'light',
  cover: { alt: 'Claude Desktop hidden device check: laptop with a scanning eye above a switched off toggle, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${laptop(880, 250)}${toggle(880, 480)}`)}
${head(`Scanned,<br>then <i style="color:${CORAL}">pulled</i>`, { c: INK, k: CORAL, kick: 'CLAUDE DESKTOP', t: 110, w: 520, font: "400 104px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'two-lists', alt: 'Two lists: details Anthropic named, and extra items the researchers found the code could query', caption: 'Anthropic named machine IDs, disk encryption and VPN use; the researchers also saw queries for usernames, open ports and keyboard and mouse counts.', before: 'What is confirmed',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`<text x="60" y="270" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">On Anthropic's list</text><text x="640" y="270" font-family="Geist" font-weight="700" font-size="32" fill="${CORAL}">Only in the researchers' run</text>${left}${right}`)}
${head(`Two <i style="color:${CORAL}">lists</i>`, { c: INK, k: CORAL, kick: 'ANTHROPIC VS RESEARCHERS', t: 40, w: 560, font: "400 96px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

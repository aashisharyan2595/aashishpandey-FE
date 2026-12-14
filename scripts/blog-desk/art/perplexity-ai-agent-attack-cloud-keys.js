// Cover: a locked cloud-vault door with dozens of probe arrows bouncing off it and a dashed empty key outline, hook "48,000 knocks. Nothing taken." In-post: what the agent tried against Perplexity and what it got. Dark teal ground, cream ink, one mint accent.
const { head, mk, svg } = require('../art.js');
const BG = '#0d1c22', INK = '#f4efe4', AC = '#5be3c4', PL = '#173039';
const ys = [110, 170, 230, 290, 350, 410, 470];
const probes = ys.map((y, i) => `<path d="M${540 + (i % 2) * 40} ${y} H650" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity="${i % 2 ? .55 : .9}"/><path d="M638 ${y - 11} L652 ${y} L638 ${y + 11}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${i % 2 ? .55 : .9}"/>`).join('');
const door = `<rect x="666" y="70" width="330" height="480" rx="34" fill="${PL}" stroke="${INK}" stroke-width="8"/><rect x="698" y="102" width="266" height="416" rx="20" fill="none" stroke="${INK}" stroke-width="3" opacity=".35"/><circle cx="831" cy="270" r="42" fill="${AC}"/><path d="M831 296 L811 380 H851 Z" fill="${AC}"/><circle cx="831" cy="270" r="14" fill="${BG}"/>`;
const key = `<g transform="translate(1030 450) rotate(-18) scale(.62)"><circle cx="40" cy="40" r="34" fill="none" stroke="${AC}" stroke-width="7" stroke-dasharray="12 12"/><path d="M74 40 H190 M150 40 V74 M180 40 V66" fill="none" stroke="${AC}" stroke-width="7" stroke-dasharray="12 12" stroke-linecap="round"/></g>`;
const row = (y, t, s) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="${PL}"/><circle cx="604" cy="${y + 52}" r="30" fill="${AC}"/><path d="M590 ${y + 52} l10 12 l20 -24" fill="none" stroke="${BG}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="662" y="${y + 48}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${t}</text><text x="662" y="${y + 82}" font-family="Geist" font-weight="500" font-size="25" fill="${INK}" opacity=".75">${s}</text>`;
module.exports = {
  slug: 'perplexity-ai-agent-attack-cloud-keys',
  palette: 'dark',
  cover: { alt: 'Perplexity AI agent attack: probe arrows bouncing off a locked vault door, nothing taken, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${probes}${door}${key}`)}
${head(`48,000 knocks.<br><i style="color:${AC}">Nothing</i> taken.`, { c: INK, k: AC, kick: 'PERPLEXITY SAYS', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'tried-vs-got', alt: 'Perplexity AI agent attack: what the agent tried, from SSRF to storage guessing, and the blocked results Perplexity reports', caption: 'Perplexity says its checks blocked each technique and that no internal services, customer data or secrets were reached.', before: 'How was it caught?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(40, 'SSRF to cloud metadata', 'Blocked by outbound URL validation')}${row(156, '3,681 failed storage lookups', 'No private objects accessed')}${row(272, '48,000 requests in 13 minutes', 'Guessed routes returned 404')}${row(388, 'Customer data and secrets', 'Not reached, says Perplexity')}`)}
${head(`What it tried.<br>What it <i style="color:${AC}">got.</i>`, { c: INK, k: AC, kick: 'PERPLEXITY SAYS', t: 110, w: 480, font: "400 72px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

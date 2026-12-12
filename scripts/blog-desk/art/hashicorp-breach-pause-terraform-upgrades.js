// Cover: a big pause button with a cracked key beside it, hook "Pause the upgrade". In-post: four dates of the HashiCorp incident. Pale sage ground, one green accent.
const { head, mk, svg } = require('../art.js');
const BG = '#e8f1ea', INK = '#14182b', AC = '#0f7a55';
const pause = `<circle cx="880" cy="300" r="190" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="810" y="210" width="52" height="180" rx="14" fill="${INK}"/><rect x="898" y="210" width="52" height="180" rx="14" fill="${INK}"/><path d="M1076 150 V84 M1046 112 l30-30 30 30" fill="none" stroke="${AC}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
const key = `<g transform="translate(-400,40)"><circle cx="1000" cy="500" r="38" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="1000" cy="500" r="11" fill="${INK}"/><path d="M1038 500 H1150 M1112 500 v30 M1136 500 v22" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M984 466 l14 18 -14 14 16 22" fill="none" stroke="${AC}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const step = (y, d, t, last) => `${last ? '' : `<path d="M586 ${y + 22} V${y + 140}" stroke="${INK}" stroke-opacity=".3" stroke-width="4"/>`}<circle cx="586" cy="${y}" r="16" fill="${AC}"/><text x="630" y="${y - 6}" font-family="Geist" font-weight="800" font-size="34" fill="${AC}">${d}</text><text x="630" y="${y + 34}" font-family="Geist" font-weight="600" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'hashicorp-breach-pause-terraform-upgrades',
  palette: 'light',
  cover: { alt: 'HashiCorp breach: a large pause button next to a cracked signing key, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${pause}${key}`)}
${head(`Pause the<br><i style="color:${AC}">upgrade.</i>`, { c: INK, k: AC, kick: 'HASHICORP BREACH', t: 110, w: 540 })}${mk()}</div>` },
  art: [{ name: 'four-dates', alt: 'HashiCorp incident timeline: CI activity found Dec 5, Aikido report Dec 7, HCP Terraform paused Dec 9, customers told Dec 11', caption: 'The HashiCorp incident in four dates, as reported by HashiCorp, BleepingComputer and The Hacker News.', before: 'What is confirmed and what is not',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${step(96, 'Dec 5', 'HashiCorp spots CI activity')}${step(236, 'Dec 7', 'Aikido publishes its findings')}${step(376, 'Dec 9', 'HCP Terraform is suspended')}${step(516, 'Dec 11', 'A small subset told directly', true)}`)}
${head(`Four dates,<br><i style="color:${AC}">one incident.</i>`, { c: INK, k: AC, kick: 'HASHICORP, 2026', t: 110, w: 480, font: "400 92px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

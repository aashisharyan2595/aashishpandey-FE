// Concept file: Huang Senate hearing. Light paper ground, terracotta accent. Cover = a chip that leaks; art 1 = the supply chain Huang described; art 2 = the 17 December date.
const { head, mk, svg } = require('../art.js');
const GROUND = '#f6efe3', INK = '#1a1a1f', RED = '#c8461e', PALE = '#fbe9dc', CREAM = '#fffaf0', MINT = '#e4efe6';
const chip = (x, y) => `<g transform="translate(${x},${y})">${[-90, -45, 0, 45, 90].map((p) => `<rect x="${p - 7}" y="-150" width="14" height="30" rx="4" fill="${INK}"/><rect x="${p - 7}" y="120" width="14" height="30" rx="4" fill="${INK}"/><rect x="-150" y="${p - 7}" width="30" height="14" rx="4" fill="${INK}"/><rect x="120" y="${p - 7}" width="30" height="14" rx="4" fill="${INK}"/>`).join('')}<rect x="-120" y="-120" width="240" height="240" rx="26" fill="${CREAM}" stroke="${INK}" stroke-width="7"/><rect x="-62" y="-62" width="124" height="124" rx="14" fill="${INK}"/><rect x="-40" y="-40" width="80" height="80" rx="8" fill="none" stroke="${CREAM}" stroke-width="5" opacity=".6"/></g>`;
const drop = (x, y, s) => `<path transform="translate(${x},${y}) scale(${s})" d="M0 -26 C16 -4 20 6 20 14 a20 20 0 0 1 -40 0 C-20 6 -16 -4 0 -26 Z" fill="${RED}" stroke="${INK}" stroke-width="5"/>`;
const node = (x, y, t, s, dash) => `<g transform="translate(${x},${y})"><rect x="-118" y="-50" width="236" height="100" rx="16" fill="${dash ? 'none' : CREAM}" stroke="${dash ? RED : INK}" stroke-width="6" ${dash ? 'stroke-dasharray="14 10"' : ''}/><text y="-2" text-anchor="middle" font-family="Geist" font-weight="900" font-size="23" fill="${dash ? RED : INK}">${t}</text><text y="30" text-anchor="middle" font-family="Geist" font-weight="600" font-size="22" fill="${INK}" opacity=".7">${s}</text></g>`;
module.exports = {
  slug: 'huang-senate-hearing-nvidia-chips-china',
  palette: 'light',
  cover: { alt: 'A chip with red drops falling from its pins, headline "Sources of leakages"',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${chip(930, 250)}${drop(870, 470, 1)}${drop(960, 520, .8)}${drop(1020, 455, .65)}${drop(915, 585, .55)}`)}
${head(`Sources of<br><i style="color:${RED}">leakages.</i>`, { c: INK, k: RED, kick: 'HUANG AT THE SENATE', t: 90, w: 620 })}${mk()}</div>` },
  art: [
    { name: 'supply-chain', alt: 'Chain from Nvidia to computer makers to data centers, then a dashed box for the unknown end', caption: 'Huang told senators that chips pass through computer makers and data centers, and that the leaks happen along that path.', before: 'Did Huang admit',
      html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${node(165, 400, 'Nvidia', 'sells chips')}${node(455, 400, 'Computer makers', 'build systems')}${node(745, 400, 'Data centers', 'and clouds')}${node(1035, 400, 'End user?', 'hard to track', 1)}<path d="M290 400 H330 M580 400 H620 M870 400 H910" stroke="${INK}" stroke-width="6"/>${drop(600, 330, .6)}${drop(890, 335, .6)}`)}
${head(`Where chips<br><i style="color:${RED}">can slip out.</i>`, { c: INK, k: RED, kick: 'HUANG TESTIMONY', t: 30, w: 900, font: "400 92px/.92 'Instrument Serif'" })}${mk()}</div>` },
    { name: 'dec-17', alt: 'Calendar page showing 17 December, the date of the next Senate Banking hearing with Howard Lutnick', caption: 'Commerce Secretary Howard Lutnick is due before the Senate Banking Committee on 17 December.', before: 'What should you watch',
      html: `<div id="g" style="background:${MINT};color:${INK}">${svg(`<g transform="translate(900,330) rotate(4)"><rect x="-170" y="-200" width="340" height="400" rx="26" fill="${CREAM}" stroke="${INK}" stroke-width="7"/><path d="M-170 -110 H170" stroke="${INK}" stroke-width="7"/><rect x="-170" y="-200" width="340" height="90" rx="26" fill="${RED}" stroke="${INK}" stroke-width="7"/><text y="-134" text-anchor="middle" font-family="Geist" font-weight="900" font-size="38" letter-spacing="6" fill="${CREAM}">DEC</text><text y="80" text-anchor="middle" font-family="Instrument Serif" font-size="210" fill="${INK}">17</text></g>`)}
${head(`Next stop:<br><i style="color:${RED}">Lutnick.</i>`, { c: INK, k: RED, kick: 'WHAT TO WATCH', t: 90, w: 560 })}${mk()}</div>` },
  ],
};

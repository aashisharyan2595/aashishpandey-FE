// Cover: two padlocks, both open, one tagged exploited, "Did you patch both?" In-post: the build that fixes both flaws for each vCenter branch. Light ground, one indigo accent.
const { head, mk, svg } = require('../art.js');
const BG = '#f4f1ea', INK = '#14182b', AC = '#4a3fc7';
const lock = (x, y, open, fill) => `<path d="M${x + 40} ${y + 70} v-${open ? 30 : 46} a60 60 0 0 1 120 0 v${open ? 6 : 46}" transform="${open ? `rotate(-22 ${x + 40} ${y + 70})` : ''}" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><rect x="${x}" y="${y + 70}" width="200" height="170" rx="26" fill="${fill}" stroke="${INK}" stroke-width="8"/><circle cx="${x + 100}" cy="${y + 140}" r="20" fill="${INK}"/><rect x="${x + 91}" y="${y + 150}" width="18" height="52" rx="8" fill="${INK}"/>`;
const tag = (x, y, t, f, c) => `<rect x="${x}" y="${y}" width="230" height="60" rx="30" fill="${f}" stroke="${INK}" stroke-width="4"/><text x="${x + 115}" y="${y + 40}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="28" fill="${c}">${t}</text>`;
const chip = (y, n, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${AC}"/><text x="604" y="${y + 62}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="26" fill="#fff">${n}</text><text x="662" y="${y + 62}" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'vmware-vcenter-two-auth-bypass-patch',
  palette: 'light',
  cover: { alt: 'Two critical VMware vCenter flaws: two open padlocks tagged exploited and public exploit, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${lock(560, 130, true, AC)}${lock(850, 130, true, '#fff')}${tag(545, 400, 'EXPLOITED', AC, '#fff')}${tag(850, 400, 'PUBLIC PoC', '#fff', INK)}`)}
${head(`Did you<br>patch <i style="color:${AC}">both?</i>`, { c: INK, k: AC, kick: 'VMWARE VCENTER FLAWS', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'fixing-build', alt: 'Which vCenter build fixes both authentication bypass flaws, for each product branch', caption: 'The vCenter build that fixes both flaws: 8.0 U3m, 9.1.2, 9.0.2.0300, or 5.2.5 on Cloud Foundation 5.x.', before: 'Which versions fix which flaw',
    html: `<div id="g" style="background:${BG}">${svg(`${chip(60, '8.0', 'vCenter 8.0: U3m')}${chip(176, '9.1', 'Foundation 9.1.x: 9.1.2')}${chip(292, '9.0', 'Foundation 9.0.x: 9.0.2.0300')}${chip(408, '5.x', 'Cloud Foundation 5.x: 5.2.5')}`)}
${head(`The build<br>that fixes <i style="color:${AC}">both.</i>`, { c: INK, k: AC, kick: 'VCENTER PATCH GUIDE', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

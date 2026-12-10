// Concept file: GTA 6 PC port leak. Pale sky ground, magenta accent. Cover = a PC monitor showing a settings screen next to a dashed, empty play triangle. In-post = four steps, three solid and the last one dashed.
const { head, mk, svg } = require('../art.js');
const GROUND = '#e8f0f8', INK = '#14182b', MAG = '#c2306b', PALE = '#d6e3f1', CREAM = '#fbfdff';
const step = (i, label, done) => { const x = 120 + i * 270, h = 190 + i * 62, y = 520 - h; return `<g><rect x="${x}" y="${y}" width="240" height="${h}" rx="16" fill="${done ? CREAM : 'none'}" stroke="${INK}" stroke-width="6" ${done ? '' : `stroke-dasharray="16 12"`}/><text x="${x + 120}" y="${y + 52}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" fill="${INK}">${label}</text>${done ? `<path d="M${x + 86} ${y + 92} l24 26 l44 -50" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : `<text x="${x + 120}" y="${y + 150}" text-anchor="middle" font-family="Instrument Serif" font-size="96" fill="${MAG}">?</text>`}</g>`; };
module.exports = {
  slug: 'gta-6-pc-port-leak-playable-yet',
  palette: 'light',
  cover: { alt: 'GTA 6 PC port leak: pC monitor showing a settings screen next to a dashed play triangle, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`<g transform="translate(-70,0)"><g stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><rect x="660" y="150" width="330" height="240" rx="22" fill="${CREAM}"/><path d="M825 390 V450 M760 454 H890" fill="none"/>
<circle cx="740" cy="230" r="30" fill="none"/><circle cx="740" cy="230" r="10" fill="none"/><path d="M700 300 H780 M700 332 H800 M700 364 H760" fill="none" stroke-width="9"/></g>
<path d="M1060 210 L1160 300 L1060 390 Z" fill="none" stroke="${MAG}" stroke-width="9" stroke-dasharray="16 14" stroke-linejoin="round"/></g>`)}
${head(`Boots.<br><i style="color:${MAG}">Plays?</i>`, { c: INK, k: MAG, kick: 'GTA 6 PC LEAK', t: 130, w: 520 })}${mk()}</div>` },
  art: [{ name: 'four-steps', alt: 'Four steps of the GTA 6 PC leak: files leaked, executable leaked, settings screens reached, playable not shown', caption: 'The leaked Xbox build has reached the initial settings screens on a PC, but no playable areas have been shown, according to TweakTown.', before: 'Can GTA 6 run on PC now?',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${step(0, 'Files', true)}${step(1, '.exe', true)}${step(2, 'Settings', true)}${step(3, 'Playable', false)}`)}
${head(`Three steps done.<br><i style="color:${MAG}">One to go.</i>`, { c: INK, k: MAG, kick: 'WHERE THE PC PORT STANDS', t: 40, w: 760, font: "400 76px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

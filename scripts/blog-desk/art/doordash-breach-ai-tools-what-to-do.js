// Cover: a drawn delivery bag with a map pin on it and an open padlock beside it, hook "Who has your address?". In-post: four dates of the breach. Dark warm ground, one orange-red accent.
const { head, mk, svg } = require('../art.js');
const BG = '#14110f', CR = '#f4efe6', AC = '#ff5a36';
const bag = `<path d="M830 300 q0-70 40-70 M970 300 q0-70-40-70" fill="none" stroke="${CR}" stroke-width="10" stroke-linecap="round"/><path d="M760 300 h280 l-26 232 a24 24 0 0 1-24 22 h-180 a24 24 0 0 1-24-22 z" fill="#211c18" stroke="${CR}" stroke-width="7" stroke-linejoin="round"/><path d="M768 356 h264" stroke="${CR}" stroke-width="6" opacity=".5"/><path d="M900 384 c-34 0-58 25-58 56 0 42 58 94 58 94 s58-52 58-94 c0-31-24-56-58-56z" fill="${AC}"/><circle cx="900" cy="440" r="20" fill="${CR}"/>`;
const lock = `<g transform="translate(0,-70)"><path d="M1076 478 v-52 a32 32 0 0 1 64 0" fill="none" stroke="${CR}" stroke-width="10" stroke-linecap="round"/><rect x="1056" y="478" width="104" height="82" rx="14" fill="${CR}"/><circle cx="1108" cy="518" r="10" fill="${BG}"/></g>`;
const leak = `<path d="M1036 400 h90 M1036 440 h50" stroke="${AC}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>`;
const step = (y, d, t, last) => `${last ? '' : `<path d="M586 ${y + 22} V${y + 140}" stroke="${CR}" stroke-opacity=".35" stroke-width="4"/>`}<circle cx="586" cy="${y}" r="16" fill="${AC}"/><text x="630" y="${y - 6}" font-family="Geist" font-weight="800" font-size="34" fill="${AC}">${d}</text><text x="630" y="${y + 34}" font-family="Geist" font-weight="600" font-size="32" fill="${CR}">${t}</text>`;
module.exports = {
  slug: 'doordash-breach-ai-tools-what-to-do',
  palette: 'dark',
  cover: { alt: 'DoorDash breach: a delivery bag with a map pin and an open padlock, Aashish Pandey blog',
    html: `<div id="g" style="background:radial-gradient(circle at 75% 45%,#2a211b,${BG} 62%);color:${CR}">${svg(`${bag}${lock}${leak}`)}
${head(`Who has<br>your <i style="color:${AC}">address?</i>`, { c: CR, k: AC, kick: 'DOORDASH DATA BREACH', t: 110, w: 560 })}${mk()}</div>` },
  art: [{ name: 'four-dates', alt: 'DoorDash breach timeline: probing from October 22, notice December 3, leak claim December 4, HIBP count December 7', caption: 'The DoorDash breach in four dates, as reported by DoorDash, BleepingComputer and SecurityWeek.', before: 'What data was exposed?',
    html: `<div id="g" style="background:${BG};color:${CR}">${svg(`${step(96, 'Oct 22 to Nov 25', 'Attackers probe the systems')}${step(236, 'Dec 3', 'DoorDash tells users')}${step(376, 'Dec 4', 'The Cabal claims the data')}${step(516, 'Dec 7', 'HIBP counts 273.9M emails', true)}`)}
${head(`Four dates,<br><i style="color:${AC}">one breach.</i>`, { c: CR, k: AC, kick: 'DOORDASH, 2026', t: 110, w: 480, font: "400 92px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

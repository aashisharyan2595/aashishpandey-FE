// Cover: a big power button switched off, hook "Shut down on purpose". In-post: five dates from first suspicious activity to the SEC filing. Bold cobalt ground, cream ink, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#2b3fb8', INK = '#fff7e6', DK = '#0d1440', AC = '#ffc233';
const power = `<g transform="translate(880,315)"><circle r="215" fill="none" stroke="${INK}" stroke-width="3" opacity=".28"/><circle r="180" fill="none" stroke="${INK}" stroke-width="3" opacity=".45"/><circle r="140" fill="${INK}" stroke="${DK}" stroke-width="9"/><path d="M-60 -52 A80 80 0 1 0 60 -52" fill="none" stroke="${DK}" stroke-width="22" stroke-linecap="round"/><path d="M0 -100 V-8" stroke="${AC}" stroke-width="22" stroke-linecap="round"/></g>`;
const row = (y, date, t, hot) => `<rect x="520" y="${y}" width="640" height="96" rx="18" fill="${hot ? AC : INK}" stroke="${DK}" stroke-width="5"/><text x="552" y="${y + 60}" font-family="Geist" font-weight="800" font-size="30" fill="${DK}">${date}</text><text x="672" y="${y + 60}" font-family="Geist" font-weight="700" font-size="29" fill="${DK}">${t}</text>`;
module.exports = {
  slug: 'allstate-ai-cyberattack-outage-what-we-know',
  palette: 'bold',
  cover: { alt: 'Allstate AI cyberattack outage: a power button icon, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(power)}
${head(`Shut down<br><i style="color:${AC}">on purpose.</i>`, { c: INK, k: AC, kick: 'ALLSTATE OUTAGE', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'five-dates', alt: 'Allstate outage timeline from November 18 to the December 15 SEC filing naming AI-driven attacks', caption: 'Allstate says suspicious activity began on November 18; TechCrunch dates the outage from November 23, and the SEC filing naming AI-driven attacks is dated December 15.', before: 'What is still unknown?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(36, 'Nov 18', 'Suspicious activity begins')}${row(144, 'Nov 23', 'Outage hits customers')}${row(252, 'Dec 1', 'Virtually all support back')}${row(360, 'Dec 7', 'Agent systems still down')}${row(468, 'Dec 15', 'SEC filing names AI', 1)}`)}
${head(`A shutdown, then<br>a stated <i style="color:${AC}">cause.</i>`, { c: INK, k: AC, kick: 'THE TIMELINE', t: 110, w: 440, font: "400 76px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

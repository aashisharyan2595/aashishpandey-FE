// Cover: a broadcast microphone, solid sound bars on one side and dashed "recreated" bars on the other; hook "Who can say yes?". In-post: who agreed, who objects. Bold amber ground, navy ink, one cream accent (palette experiment).
const { head, mk, svg } = require('../art.js');
const BG = '#f5b867', INK = '#14182b', AC = '#fff4de';
const bars = (xs, dash) => xs.map((x, i) => { const h = [110, 190, 140][i]; return `<rect x="${x}" y="${330 - h / 2}" width="28" height="${h}" rx="14" fill="${dash ? 'none' : INK}" stroke="${INK}" stroke-width="6" ${dash ? 'stroke-dasharray="2 13" stroke-linecap="round"' : ''}/>`; }).join('');
const mic = `<rect x="800" y="150" width="130" height="230" rx="65" fill="${AC}" stroke="${INK}" stroke-width="9"/>${[200, 235, 270, 305].map((y) => `<path d="M806 ${y} H924" stroke="${INK}" stroke-width="5"/>`).join('')}<path d="M760 300 Q760 440 865 440 Q970 440 970 300" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M865 440 V520 M800 520 H930" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
const row = (y, ok, t) => `<rect x="540" y="${y}" width="620" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="604" cy="${y + 52}" r="34" fill="${ok ? '#2f7d4f' : '#b3481f'}"/><path d="${ok ? `M588 ${y + 52} l12 14 l22 -26` : `M590 ${y + 36} l30 32 M620 ${y + 36} l-30 32`}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><text x="662" y="${y + 63}" font-family="Geist" font-weight="700" font-size="30" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'john-motson-ai-voice-ea-fc-27',
  palette: 'bold',
  cover: { alt: 'John Motson AI voice in EA Sports FC 27: microphone between solid and dashed sound bars, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${bars([590, 640, 690], false)}${mic}${bars([1010, 1060, 1110], true)}`)}
${head(`Who can<br>say <i style="color:${AC}">yes?</i>`, { c: INK, k: INK, kick: 'EA SPORTS FC 27', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'who-said-what', alt: 'Who said what on the AI John Motson voice: family agreed and EA paid, a campaigner objects, terms not disclosed', caption: 'EA and the Motson family agreed and the voice is optional, a campaigner says only Motson could consent, and the terms are unpublished.', before: 'What don\'t we know yet?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, true, 'Family agreed, EA paid')}${row(176, true, 'Optional in the audio settings')}${row(292, false, 'Campaigner: only he could agree')}${row(408, false, 'Terms of the deal: not disclosed')}`)}
${head(`Who said<br><i style="color:${AC}">what.</i>`, { c: INK, k: INK, kick: 'THE CONSENT QUESTION', t: 110, w: 480, font: "400 96px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

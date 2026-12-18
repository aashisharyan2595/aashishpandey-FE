// Cover: three signposts pointing the same way, one tilted, hook "Same alarm?". In-post: three agencies, three emphases.
const { head, mk, svg } = require('../art.js');
const BG = '#eef2f7', INK = '#14182b', AC = '#1f6fd1';
const sign = (y, r, t, fill, tc) => `<g transform="rotate(${r} 880 ${y + 50})"><path d="M600 ${y} h360 l70 50 l-70 50 h-360 z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><text x="640" y="${y + 66}" font-family="Geist" font-weight="700" font-size="44" fill="${tc}">${t}</text></g>`;
const post = `<rect x="560" y="120" width="26" height="420" rx="10" fill="${INK}"/>`;
const row = (y, tag, t) => `<rect x="540" y="${y}" width="640" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="566" y="${y + 26}" width="84" height="52" rx="12" fill="${AC}"/><text x="608" y="${y + 62}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="30" fill="#fff">${tag}</text><text x="676" y="${y + 62}" font-family="Geist" font-weight="700" font-size="32" fill="${INK}">${t}</text>`;
module.exports = {
  slug: 'uk-germany-nsa-post-quantum-reaction',
  palette: 'light',
  cover: { alt: 'Three signposts pointing the same way, headline "Same alarm?"',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${post}${sign(150, -3, 'UK', '#fff', INK)}${sign(280, 0, 'GERMANY', AC, '#fff')}${sign(410, 3, 'NETHERLANDS', '#fff', INK)}`)}
${head(`Same <i style="color:${AC}">alarm?</i>`, { c: INK, k: AC, kick: 'UK · GERMANY · NETHERLANDS', t: 110, w: 480 })}${mk()}</div>` },
  art: [{ name: 'three-answers', alt: 'The UK keeps its 2031 date, Germany warns timelines may shrink, the Netherlands stresses data stolen now and read later', caption: 'All three agencies say keep moving; they stress different things.', before: 'Where do they agree, and where do they differ?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, 'UK', 'Keep the 2031 date')}${row(190, 'DE', 'Timelines may shrink')}${row(320, 'NL', 'Stolen now, read later')}`)}
${head(`Three<br>accents, <i style="color:${AC}">one</i><br>message.`, { c: INK, k: AC, kick: 'THE EUROPEAN REPLY', t: 90, w: 480, font: "400 84px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

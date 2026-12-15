// Concept file: signature maker guide. Dark navy ground, teal accent, a signature floating free of its box.
const { head, mk, svg } = require('../art.js');
const NAVY = '#0f1530', INK = '#f4efe6', TEAL = '#7ff3e1', PAPER = '#fffaf0', DARK = '#16181d', CHK1 = '#2a3260', CHK2 = '#1c2347';
const sig = `<path d="M0 60 C30 -40 60 -10 70 40 C78 82 96 8 120 20 C140 30 118 72 150 52 C176 36 188 18 210 44 C226 62 240 46 262 30" fill="none" stroke="${DARK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
const sigTeal = sig.replace(DARK, TEAL);
const cells = (() => { let s = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 40}" y="${r * 40}" width="40" height="40" fill="${(r + c) % 2 ? CHK1 : CHK2}"/>`; return s; })();
const cover = `<g transform="translate(560,120)"><g transform="rotate(-4 180 150)"><rect width="360" height="300" rx="14" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><rect x="36" y="40" width="200" height="12" rx="6" fill="#d9d1c0"/><rect x="36" y="72" width="270" height="12" rx="6" fill="#d9d1c0"/><rect x="36" y="104" width="240" height="12" rx="6" fill="#d9d1c0"/><line x1="36" y1="240" x2="320" y2="240" stroke="${DARK}" stroke-width="4"/><g transform="translate(46,170) scale(1)">${sig}</g></g></g>
<g transform="translate(620,430)"><clipPath id="c"><rect width="360" height="110" rx="14"/></clipPath><g clip-path="url(#c)">${cells}</g><rect width="360" height="110" rx="14" fill="none" stroke="${TEAL}" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/><g transform="translate(40,26) scale(.95)">${sigTeal.replace('stroke-width="9"', 'stroke-width="8"')}</g></g>`;
const art = `<g transform="translate(150,235) scale(.8)"><g><rect width="330" height="240" rx="14" fill="${PAPER}"/><line x1="30" y1="190" x2="290" y2="190" stroke="${DARK}" stroke-width="4"/><g transform="translate(30,118) scale(.95)">${sig}</g></g>
<text x="440" y="135" text-anchor="middle" font-family="Geist" font-weight="900" font-size="80" fill="${TEAL}">→</text>
<g transform="translate(490,0)"><clipPath id="d"><rect width="270" height="240" rx="14"/></clipPath><g clip-path="url(#d)">${cells}</g><g transform="translate(5,100) scale(.95)">${sigTeal}</g></g></g>`;
module.exports = {
  slug: 'make-transparent-signature-png-for-pdf-forms',
  palette: 'dark',
  cover: { alt: 'Signature maker guide: a signature lifted off a paper form onto a transparent checkerboard, Aashish Pandey blog',
    html: `<div id="g" style="background:${NAVY};color:${INK}">${svg(cover)}
${head(`No box,<br><i style="color:${TEAL}">just ink.</i>`, { c: INK, k: TEAL, kick: 'TRANSPARENT SIGNATURE', t: 120, w: 520, font: "400 120px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'ink-only', alt: 'A signature on a white form line next to the same signature on a transparent background', caption: 'A transparent PNG keeps only the ink, so no white box lands on your PDF.', before: 'How to make the PNG',
    html: `<div id="g" style="background:${NAVY};color:${INK}">${svg(art)}
${head(`Only the <i style="color:${TEAL}">ink</i> stays.`, { c: INK, k: TEAL, kick: 'PNG WITH NO BACKGROUND', t: 40, w: 760, font: "400 88px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

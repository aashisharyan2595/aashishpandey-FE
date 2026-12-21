// Concept file: images to one PDF guide. Bold teal ground (palette experiment), cream and amber. Cover: four photo cards flowing into one PDF page. In-post: the three page-size choices.
const { head, mk, svg } = require('../art.js');
const BG = '#0f766e', INK = '#fbf3e2', AMB = '#f5b867', DK = '#0a3f3b', CARD = '#fffaf0';
const photo = (x, y, r, tone) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-70" y="-52" width="140" height="104" rx="12" fill="${CARD}" stroke="${DK}" stroke-width="6"/><rect x="-56" y="-38" width="112" height="76" rx="6" fill="${tone}"/><circle cx="-26" cy="-14" r="10" fill="${CARD}"/><path d="M-56 38 L-20 0 L6 24 L26 6 L56 38 Z" fill="${DK}" opacity=".55"/></g>`;
const page = `<g transform="translate(985 300)"><path d="M-110 -200 H60 L110 -150 V200 a14 14 0 0 1 -14 14 H-96 a14 14 0 0 1 -14 -14 Z" fill="${CARD}" stroke="${DK}" stroke-width="8" stroke-linejoin="round"/><path d="M60 -200 V-150 H110" fill="#ead9b8" stroke="${DK}" stroke-width="8" stroke-linejoin="round"/><rect x="-76" y="-120" width="150" height="86" rx="8" fill="${AMB}"/><path d="M-76 -34 L-34 -80 L-2 -52 L26 -76 L74 -34 Z" fill="${DK}" opacity=".5"/><rect x="-76" y="0" width="150" height="14" rx="7" fill="${DK}" opacity=".25"/><rect x="-76" y="30" width="110" height="14" rx="7" fill="${DK}" opacity=".25"/><rect x="-76" y="130" width="86" height="46" rx="10" fill="${BG}"/><text x="-33" y="165" text-anchor="middle" font-family="Geist" font-weight="900" font-size="30" fill="${INK}">PDF</text></g>`;
const arrow = `<path d="M730 300 H800" stroke="${AMB}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M780 272 L812 300 L780 328" stroke="${AMB}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const stack = `${photo(560, 190, -9, '#f5b867')}${photo(640, 250, 6, '#7ff3e1')}${photo(570, 340, -4, '#f2a28c')}${photo(655, 415, 8, '#b9c9ff')}`;
const sheet = (x, w, h, label, sub, pic) => `<g transform="translate(${x} 300)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="${CARD}" stroke="${DK}" stroke-width="6"/>${pic(w, h)}<text y="${h / 2 + 62}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="38" fill="${INK}">${label}</text><text y="${h / 2 + 100}" text-anchor="middle" font-family="Geist" font-weight="600" font-size="30" fill="${INK}" opacity=".85">${sub}</text></g>`;
const fill = (w, h) => `<rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" rx="4" fill="${AMB}"/>`;
const inset = (w, h, iw, ih) => `<rect x="${-iw / 2}" y="${-ih / 2}" width="${iw}" height="${ih}" rx="4" fill="${AMB}"/>`;
module.exports = {
  slug: 'images-to-one-pdf-free-no-upload',
  palette: 'bold',
  cover: { alt: 'Image to PDF guide: four photos flowing into one PDF page, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`<g transform="translate(50 0)">${stack}${arrow}${page}</g>`)}
${head(`Many photos, <i style="color:${AMB}">one</i> PDF.`, { c: INK, k: AMB, kick: 'IMAGE TO PDF GUIDE', t: 150, w: 480, font: "400 100px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'page-sizes', alt: 'Image to PDF page sizes: a page that fits the picture, an A4 page with a margin, and A4 automatic', caption: 'Fit to each picture matches the page to the photo, while A4 puts it on a standard sheet with a margin.', before: 'Using the browser tool on any phone or laptop',
    html: `<div id="g" style="background:${DK};color:${INK}">${svg(`${sheet(250, 230, 150, 'Fit to picture', 'page matches photo', fill)}${sheet(600, 170, 240, 'A4 with margin', 'standard sheet', (w, h) => inset(w, h, 120, 90))}${sheet(950, 170, 240, 'A4, automatic', 'sideways or upright', (w, h) => inset(w, h, 120, 170))}`)}
${head(`Pick the <i style="color:${AMB}">page.</i>`, { c: INK, k: AMB, kick: 'THREE PAGE CHOICES', t: 30, w: 900, font: "400 80px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

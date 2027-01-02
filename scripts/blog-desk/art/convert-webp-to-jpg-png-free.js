// Concept file: convert WebP to JPG or PNG. Light pale-blue ground, orange accent. Cover: one .webp file tile with an arrow to .jpg and .png tiles; in-post: which format suits what.
const { head, mk, svg } = require('../art.js');
const GROUND = '#e9f0f7', INK = '#16192b', ORANGE = '#e8590c', CREAM = '#fcf8ef', PALE = '#f6e9dc', SKY = '#b9d4ee';
const tile = (x, y, ext, hot, w = 180, h = 220) => `<g transform="translate(${x},${y})"><path d="M16 0 h${w - 58} l58 58 v${h - 74} a16 16 0 0 1 -16 16 h-${w - 32} a16 16 0 0 1 -16 -16 v-${h - 32} a16 16 0 0 1 16 -16 z" fill="${hot ? ORANGE : CREAM}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${w - 58} 0 v42 a16 16 0 0 0 16 16 h42" fill="${hot ? '#f59a63' : SKY}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="${w * 0.36}" cy="${h * 0.38}" r="14" fill="${hot ? CREAM : ORANGE}"/><path d="M26 ${h * 0.66} l${w * 0.24} -${h * 0.2} l${w * 0.18} ${h * 0.13} l${w * 0.16} -${h * 0.09} l${w * 0.2} ${h * 0.16} z" fill="${hot ? INK : SKY}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><text x="${w / 2}" y="${h - 24}" text-anchor="middle" font-family="Geist" font-weight="900" font-size="38" fill="${hot ? CREAM : INK}">${ext}</text></g>`;
const arrow = `<path d="M800 270 H870" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M852 250 L874 270 L852 290" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
const row = (x, ext, note, hot) => `${tile(x, 240, ext, hot, 220, 260)}<text x="${x + 110}" y="545" text-anchor="middle" font-family="Geist" font-weight="700" font-size="34" fill="${INK}">${note}</text>`;
module.exports = {
  slug: 'convert-webp-to-jpg-png-free',
  palette: 'light',
  cover: { alt: 'WebP to JPG converter: a WebP file tile turning into JPG and PNG file tiles, Aashish Pandey blog',
    html: `<div id="g" style="background:${GROUND};color:${INK}">${svg(`${tile(600, 160, '.webp', true, 200, 250)}${arrow}${tile(900, 70, '.jpg', false, 190, 220)}${tile(900, 310, '.png', false, 190, 220)}`)}
${head(`Saved as<br><i style="color:${ORANGE}">WebP?</i>`, { c: INK, k: ORANGE, kick: 'FREE IMAGE CONVERTER', t: 110, w: 520, font: "400 120px/.92 'Instrument Serif'" })}${mk()}</div>` },
  art: [{ name: 'which-format', before: 'Which format should you pick?', alt: 'PNG, JPG and WebP file tiles showing which image format suits logos, photos and the smallest files', caption: 'The converter\u2019s guide: PNG for logos and screenshots, JPG for photos, WebP for the smallest file.',
    html: `<div id="g" style="background:${PALE};color:${INK}">${svg(`${row(100, 'PNG', 'Logos, screenshots', false)}${row(490, 'JPG', 'Photos', false)}${row(880, 'WebP', 'Smallest file', true)}`)}
${head(`One file,<br><i style="color:${ORANGE}">three jobs</i>`, { c: INK, k: ORANGE, kick: 'WHICH FORMAT?', t: 30, w: 700, font: "400 78px/.92 'Instrument Serif'" })}${mk()}</div>` }],
};

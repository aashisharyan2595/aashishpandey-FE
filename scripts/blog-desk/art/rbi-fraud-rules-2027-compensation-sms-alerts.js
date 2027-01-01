// Cover: a phone with a shield and a rupee tag, hook "Get ₹25,000 back?". In-post: three cases (bank at fault, third-party breach, tricked under ₹50,000) and what each gets. Bold deep teal ground, cream ink, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#0f5f5a', INK = '#fff7e6', DK = '#06302d', AC = '#ffc233';
const phone = `<g transform="translate(880,315)"><rect x="-120" y="-230" width="240" height="460" rx="38" fill="${INK}" stroke="${DK}" stroke-width="9"/><rect x="-36" y="-206" width="72" height="12" rx="6" fill="${DK}"/><path d="M0 -150 L78 -118 V-30 C78 30 40 70 0 88 C-40 70 -78 30 -78 -30 V-118 Z" fill="${BG}" stroke="${DK}" stroke-width="8"/><path d="M-34 -28 L-8 0 L38 -64" fill="none" stroke="${AC}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><rect x="-92" y="120" width="184" height="64" rx="16" fill="${AC}" stroke="${DK}" stroke-width="6"/><text x="0" y="165" text-anchor="middle" font-family="Geist" font-weight="900" font-size="38" fill="${DK}">₹25,000</text></g>`;
const row = (y, label, out, hot) => `<rect x="520" y="${y}" width="640" height="130" rx="20" fill="${hot ? AC : INK}" stroke="${DK}" stroke-width="5"/><text x="552" y="${y + 55}" font-family="Geist" font-weight="700" font-size="32" fill="${DK}">${label}</text><text x="552" y="${y + 100}" font-family="Geist" font-weight="900" font-size="36" fill="${DK}">${out}</text>`;
module.exports = {
  slug: 'rbi-fraud-rules-2027-compensation-sms-alerts',
  palette: 'bold',
  cover: { alt: 'RBI fraud rules: a phone with a shield and a ₹25,000 refund tag, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(phone)}
${head(`Get ₹25,000<br><i style="color:${AC}">back?</i>`, { c: INK, k: AC, kick: 'RBI FRAUD RULES 2027', t: 110, w: 520 })}${mk()}</div>` },
  art: [{ name: 'three-cases', alt: 'Three RBI fraud cases: bank at fault, third-party breach, tricked for ₹50,000 or less, and what each gets back', caption: 'What you get back depends on who was at fault: a full reversal, zero liability with a five-day report, or 85% of the loss up to ₹25,000.', before: 'What should you do in the first five days?',
    html: `<div id="g" style="background:${BG}">${svg(`${row(60, 'Bank at fault', 'Full reversal')}${row(210, 'Third-party breach', 'Zero liability, report in 5 days')}${row(360, 'Tricked, loss ₹50,000 or less', '85% back, up to ₹25,000', 1)}`)}
${head(`Fault decides<br>the <i style="color:${AC}">refund.</i>`, { c: INK, k: AC, kick: 'THREE CASES', t: 110, w: 440, font: "400 72px/.92 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

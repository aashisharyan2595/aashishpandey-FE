// Cover: a real build-agent card and a dashed amber copy of it, with a key sliding across, hook "Fake agent. Real secrets." In-post: the log check, empty token versus non-empty token. Dark ground, cream ink, one amber accent.
const { head, mk, svg } = require('../art.js');
const BG = '#12142b', INK = '#fff4e0', AC = '#ffb93b', PL = '#2b3060';
const chip = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="64" height="64" rx="12" fill="none" stroke="${c}" stroke-width="6"/><rect x="18" y="18" width="28" height="28" rx="5" fill="${c}"/>${[10, 27, 44].map((o) => `<path d="M${o + 4} -12 V0 M${o + 4} 64 V76 M-12 ${o + 4} H0 M64 ${o + 4} H76" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
const card = (x, y, fake) => `<rect x="${x}" y="${y}" width="270" height="170" rx="24" fill="${fake ? 'none' : PL}" stroke="${fake ? AC : INK}" stroke-width="6" ${fake ? 'stroke-dasharray="14 12"' : ''}/>${chip(x + 34, y + 44, fake ? AC : INK)}<text x="${x + 130}" y="${y + 84}" font-family="Geist" font-weight="800" font-size="34" fill="${fake ? AC : INK}">agent 1</text><text x="${x + 130}" y="${y + 120}" font-family="Geist" font-weight="500" font-size="25" fill="${INK}" opacity=".75">${fake ? 'not really' : 'runner'}</text>`;
const key = `<g transform="translate(990 175) rotate(32)"><circle cx="0" cy="0" r="36" fill="${AC}"/><circle cx="0" cy="0" r="13" fill="${BG}"/><rect x="30" y="-9" width="120" height="18" rx="6" fill="${AC}"/><rect x="104" y="9" width="14" height="26" rx="3" fill="${AC}"/><rect x="128" y="9" width="14" height="20" rx="3" fill="${AC}"/></g>`;
const log = (y, ok, tok, s) => `<rect x="440" y="${y}" width="720" height="124" rx="18" fill="${PL}"/><text x="476" y="${y + 46}" font-family="Geist" font-weight="700" font-size="25" fill="${INK}">...different authorization token</text><text x="476" y="${y + 90}" font-family="Geist" font-weight="800" font-size="34" fill="${ok ? INK : AC}">${tok}</text><text x="1136" y="${y + 90}" text-anchor="end" font-family="Geist" font-weight="700" font-size="25" fill="${ok ? INK : AC}" opacity="${ok ? '.7' : '1'}">${s}</text>`;
module.exports = {
  slug: 'teamcity-build-agent-flaw-patch',
  palette: 'dark',
  cover: { alt: 'TeamCity CVE-2026-136858 flaw: a dashed copy of a build agent card with a key sliding across to it, Aashish Pandey blog',
    html: `<div id="g" style="background:${BG};color:${INK}">${svg(`${card(640, 90, false)}${card(850, 330, true)}${key}`)}
${head(`Fake agent.<br>Real <i style="color:${AC}">secrets.</i>`, { c: INK, k: AC, kick: 'TEAMCITY FLAW', t: 110, w: 520 })}${mk()}</div>` },
  art: [{ name: 'log-check', alt: 'TeamCity log check: an empty token in the log line is normal, a non-empty token may mean an agent takeover attempt', caption: 'In teamcity-server.log, an empty token is expected. A non-empty token after that text may mean someone tried to take over an existing build agent.', before: 'How do you check whether you were hit?',
    html: `<div id="g" style="background:${BG}">${svg(`${log(130, true, '"" (empty)', 'ignore')}${log(280, false, '"a1b2c3..."', 'check this')}`)}
${head(`Empty is fine.<br>Not empty? <i style="color:${AC}">Look.</i>`, { c: INK, k: AC, kick: 'THE LOG CHECK', t: 170, w: 380, font: "400 60px/.95 'Instrument Serif'" })}${mk('right:auto;left:64px')}</div>` }],
};

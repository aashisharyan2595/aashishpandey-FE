#!/usr/bin/env node
/*
 * Site header and footer, written once.
 *
 * Every page that shows the site chrome carries a marked region:
 *     <!-- ap-nav:start --> ... <!-- ap-nav:end -->
 *     <!-- ap-foot:start --> ... <!-- ap-foot:end -->
 * This script rebuilds those regions from the data below, so a menu item, a
 * description or a link is edited here and nowhere else. Run it after any change:
 *     node scripts/chrome.cjs            write every page
 *     node scripts/chrome.cjs --check    exit 1 if a page is out of date
 * It also runs first in the Vercel build (vercel.json), so production never drifts
 * from this file even if someone forgets to run it before committing.
 * Active state (current page and its menu) comes from the vercel.json rewrites.
 * Every page, 404.html included, also gets the shared <head> tags in <!-- ap-head:start --> ... <!-- ap-head:end -->,
 * added just before </head> on first run, and <html lang="en"> where the tag has no lang.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const ICONS = JSON.parse(fs.readFileSync(path.join(__dirname, 'chrome-icons.json'), 'utf8'));
const CHECK = process.argv.includes('--check');
const YEAR = 2026;
const NAV_CSS = 46; // bump when assets/nav.css changes: assets are cached for 30 days
const NAV_JS = 10;  // same for assets/nav.js (search, menu images, footer on phones)
// Other names people use for each tool (scripts/tool-search.json): menu search terms (data-sk), the "Also called" line
// on each tool page (<!-- ap-aka:start --> ... <!-- ap-aka:end -->) and alternateName/keywords in its SoftwareApplication schema.
const SEARCH = JSON.parse(fs.readFileSync(path.join(__dirname, 'tool-search.json'), 'utf8')); delete SEARCH._about;

const BOOK = 'https://bookings.cloud.microsoft/bookwithme/user/21d85864cd9e44ad8e0b02c8924d50a0@aashishpandey.com/meetingtype/GSQs53Xp5k-9OwIn67Xxow2?anonymous&ismsaljsauthenabled&ep=mlink';
const WA = 'https://wa.me/917558415031';
const LI = 'https://www.linkedin.com/in/aashish-kumar-pandey';
const CV = '/assets/Aashish-Pandey-Resume.pdf';
const MAIL = 'mailto:hello@aashishpandey.com';

// Tags every page carries in its <head>. Ahrefs Web Analytics is cookieless, like Vercel Web Analytics, so it loads
// without waiting for the cookie choice (see the cookie policy, "No cookies").
// The content-language tag is the "meta language" Bing Webmaster checks for; <html lang="en"> is set by headTags() below.
const HEAD = '<meta http-equiv="content-language" content="en">\n<script src="https://analytics.ahrefs.com/analytics.js" data-key="NLMsfOMIs451GqBmVggYOA" async></script>';

/* ---------- the menus ---------- */
// item: href, t (title), d (description), ic (icon key), f (footer label, defaults to t), b (badge), x (external), dl (download)
const MENUS = {
  work: {
    label: 'Work',
    note: '50+ sites and platforms since 2018',
    cta: { href: '/case-studies', label: 'All case studies' },
    cols: [
      [{ h: 'Start here', items: [
        { href: '/portfolio', t: 'Portfolio', d: 'Client sites, products and career', ic: 'portfolio' },
        { href: '/case-studies', t: 'Case studies', d: 'Four programs, with the numbers', ic: 'case' },
      ] }],
      [{ h: 'Programs', items: [
        { href: '/work-liquid-iv', t: 'Liquid I.V.', d: 'Shopify rollout across 15 markets', ic: 'store' },
        { href: '/work-talenti', t: 'Talenti', d: 'Canada site in 20 days', ic: 'store' },
        { href: '/work-storynest', t: 'StoryNest', d: '100K to 400K users', ic: 'chart' },
        { href: '/work-ceat-specialty', t: 'CEAT Specialty', d: 'AEM handover, zero downtime', ic: 'layout' },
      ] }],
    ],
  },
  services: {
    label: 'Services',
    note: 'Open to freelance and contract work',
    cta: { href: '/services', label: 'All services' },
    cols: [
      [{ h: 'Build', items: [
        { href: '/shopify-developer', t: 'Shopify developer', d: 'Stores, themes, multi-market', ic: 'store' },
        { href: '/full-stack-developer', t: 'Full-stack developer', d: 'Custom builds end to end', ic: 'code' },
        { href: '/wordpress-webflow-developer', t: 'WordPress & Webflow', d: 'CMS sites that are easy to run', ic: 'layout' },
      ] }, { h: 'Grow and design', items: [
        { href: '/seo-consultant', t: 'SEO consultant', d: 'Technical SEO and GEO', ic: 'search' },
        { href: '/ui-ux-design', t: 'UI and UX design', d: 'Interfaces and prototypes', ic: 'pen' },
      ] }],
      [{ h: 'Advise and deliver', items: [
        { href: '/freelance-project-manager', t: 'Freelance project manager', d: 'Launches, rollouts, handovers', ic: 'kanban', f: 'Freelance project manager' },
        { href: '/tech-consultant', t: 'Tech consultant', d: 'Architecture and delivery', ic: 'compass' },
        { href: '/services', t: 'All services', d: 'How I can help', ic: 'grid' },
      ] }],
    ],
  },
  tools: {
    label: 'Tools',
    note: 'Free · no sign-up · runs in your browser',
    href: '/tools', // the "Tools" button in the header is a link to the tools page; hover or focus still opens the menu
    search: true,
    cta: { href: '/tools', label: null /* "All N tools" */ },
    pop: ['/tools/qr-code-generator', '/tools/resume-maker', '/tools/invoice-generator', '/tools/image-resizer'],
    rail: true, // two panes: a list of groups on the left, the hovered group's tools on the right (see mega())
    cols: [
      [
      { h: 'PDF & files', items: [
        { href: '/tools/pdf-merge-split-sign', t: 'PDF Merge, Split & Sign', d: 'Combine, trim and sign, on-device'  },
        { href: '/tools/compress-pdf-to-size', t: 'Compress PDF to Size', d: 'Hit 100, 200 or 300 KB, on-device'  },
        { href: '/tools/image-to-pdf', t: 'Image to PDF', d: 'Photos to one PDF, on-device'  },
        { href: '/tools/pdf-to-jpg', t: 'PDF to JPG', d: 'Pages to images, on-device'  },
        { href: '/tools/signature-maker', t: 'Signature Maker', d: 'Draw or type, get a transparent PNG' , b: 'New' },
        { href: '/tools/p2p-file-sharing', t: 'P2P File Sharing', d: 'Device to device, nothing stored'  },
      ] },
      { h: 'Images', items: [
        { href: '/tools/image-resizer', t: 'Image Resizer', d: 'WebP, AVIF, JPEG and PNG'  },
        { href: '/tools/exam-photo-resizer', t: 'Exam Photo Resizer', d: 'Exact pixels and KB for forms'  },
        { href: '/tools/background-remover', t: 'Background Remover', d: 'Transparent PNG, no upload'  },
        { href: '/tools/image-converter-webp-png-jpg', t: 'Image Converter', d: 'WebP, PNG and JPG' , b: 'New' },
        { href: '/tools/image-flip-invert-pixelate', t: 'Image Flip & Effects', d: 'Flip, invert, pixelate, circle' , b: 'New' },
        { href: '/tools/image-color-picker', t: 'Image Color Picker', d: 'HEX, RGB, HSL from a photo' , b: 'New' },
        { href: '/tools/favicon-generator', t: 'Favicon Generator', d: 'ICO and PNG icons, one ZIP' , b: 'New' },
        { href: '/tools/exif-editor', t: 'Photo Metadata Editor', d: 'Edit GPS, date, copyright, keywords'  },
      ] },
      { h: 'Resume & career', items: [
        { href: '/tools/resume-maker', t: 'Resume Maker', d: 'ATS templates, PDF and Word'  },
        { href: '/tools/resume-keyword-matcher', t: 'Resume Keyword Matcher', d: 'Match a resume to a job post'  },
        { href: '/tools/sop-maker', t: 'SOP Maker', d: '116 SOP templates, Word and PDF'  },
      ] },
      { h: 'QR codes & links', items: [
        { href: '/tools/qr-code-generator', t: 'QR Code Generator', d: 'Static codes that never expire'  },
        { href: '/tools/qr-code-checker', t: 'QR Code Checker', d: 'See if a code is dynamic', f: 'QR Code Autopsy'  },
        { href: '/tools/barcode-generator', t: 'Barcode Generator', d: 'Code 128, EAN-13, UPC-A, PNG or SVG' , b: 'New' },
        { href: '/tools/url-shortener', t: 'URL Shortener', d: 'Short link with its own QR'  },
      ] },
      { h: 'Business & projects', items: [
        { href: '/tools/invoice-generator', t: 'Invoice Generator', d: 'GST, VAT, discount and logo'  },
        { href: '/tools/project-estimate-calculator', t: 'Project Estimate', d: 'Best, likely and worst case', f: 'Project Estimate Calculator'  },
        { href: '/tools/project-management-tool', t: 'Project Board', d: 'Kanban, Gantt, calendar', f: 'Project Management Tool'  },
        { href: '/tools/online-whiteboard', t: 'Online Whiteboard', d: 'Diagrams, mind maps, sticky notes'  },
        { href: '/tools/raci-matrix-builder', t: 'RACI Matrix Builder', d: 'Who does what, exportable'  },
        { href: '/tools/website-launch-checklist', t: 'Launch Checklist', d: 'Go-live templates'  },
        { href: '/tools/pad', t: 'Online Notepad', d: 'Markdown, autosave, share'  },
      ] },
      { h: 'Time & calculators', items: [
        { href: '/tools/age-and-date-calculator', t: 'Age & Date Calculator', d: 'Age and days between dates'  },
        { href: '/tools/online-timer', t: 'Online Timers', d: 'Pomodoro, countdown, stopwatch'  },
        { href: '/tools/time-zone-meeting-planner', t: 'Time Zone Planner', d: 'Convert a time across cities', f: 'Time Zone Planner'  },
        { href: '/tools/time-card-calculator', t: 'Time Card Calculator', d: 'Hours, breaks and overtime' , b: 'New' },
        { href: '/tools/cgpa-to-percentage-calculator', t: 'CGPA to Percentage Calculator', d: 'CGPA, SGPA and percentage, both ways' , b: 'New' },
      ] },
      { h: 'Text & writing', items: [
        { href: '/tools/character-counter', t: 'Character Counter', d: 'Characters, words and limits as you type' , b: 'New' },
        { href: '/tools/text-compare', t: 'Text Compare', d: 'Diff two texts side by side' , b: 'New' },
        { href: '/tools/kruti-dev-to-unicode-converter', t: 'Kruti Dev to Unicode Converter', d: 'Kruti Dev, Mangal and Unicode Hindi' , b: 'New' },
        { href: '/tools/stylish-name-generator', t: 'Stylish Name Generator', d: 'Free Fire, BGMI and Instagram names' , b: 'New' },
        { href: '/tools/text-to-handwriting-converter', t: 'Text to Handwriting Converter', d: 'Typed text to handwritten pages' , b: 'New' },
        { href: '/tools/lorem-ipsum-generator', t: 'Lorem Ipsum', d: 'Text, HTML or Markdown', f: 'Lorem Ipsum Generator'  },
      ] },
      { h: 'Games & fun', items: [
        { href: '/tools/dice-roller', t: 'Dice Roller', d: 'd20, advantage, coin flip' , b: 'New' },
        { href: '/tools/morse-code-translator', t: 'Morse Code Translator', d: 'Text, sound and light' , b: 'New' },
        { href: '/tools/random-word-generator', t: 'Random Word Generator', d: 'Charades, pictionary, names' , b: 'New' },
        { href: '/tools/secret-santa-generator', t: 'Secret Santa Generator', d: 'Private links, no emails' , b: 'New' },
        { href: '/tools/bingo-card-generator', t: 'Bingo Card Generator', d: 'Printable cards, any words' , b: 'New' },
      ] },
      { h: 'Audio & device tests', items: [
        { href: '/tools/click-speed-test', t: 'Click Speed Test (CPS Test)', d: 'Clicks per second, 1 to 60 seconds' , b: 'New' },
        { href: '/tools/mic-webcam-keyboard-test', t: 'Mic, Webcam and Keyboard Test', d: 'Check mic, camera, keys, gamepad, speakers' , b: 'New' },
        { href: '/tools/audio-trimmer', t: 'Audio Trimmer', d: 'Cut a clip from a song or recording' , b: 'New' },
      ] },
      { h: 'Security & privacy', items: [
        { href: '/tools/password-generator', t: 'Password Generator', d: 'Made on your device'  },
        { href: '/tools/file-hash-checker', t: 'File Hash Checker', d: 'MD5, SHA-1, SHA-256'  },
        { href: '/tools/exif-remover', t: 'Photo Metadata Remover', d: 'Strip GPS and camera data'  },
      ] },
      { h: 'SEO & developer', items: [
        { href: '/tools/robots-txt-generator', t: 'Robots.txt Generator', d: 'Block AI bots, test pages'  },
        { href: '/tools/llms-txt-generator', t: 'llms.txt Generator', d: 'Describe your site for AI'  },
        { href: '/tools/json-ld-schema-generator', t: 'JSON-LD Schema', d: 'FAQ, product, article, event'  },
        { href: '/tools/llm-token-counter', t: 'LLM Token Counter', d: 'Tokens, window fit and cost'  },
      ] },
      ],
    ],
  },
};
// a picture and one line in the wide menus (shown from 1180px up; the image loads on first hover)
MENUS.work.promo = { href: '/work-liquid-iv', t: 'Liquid I.V. rollout', d: '15 markets on Shopify, 9 new EU markets live in H1 2026.', img: '/assets/nav/promo-work.webp', w: 480, h: 281 };
MENUS.services.promo = { href: '/shopify-developer', t: 'Shopify developer', d: 'Stores I built, like Copper Chocs, and a 15-market rollout I ran.', img: '/assets/nav/promo-services.webp', w: 480, h: 300 };
const FOOT = {
  tagline: 'Project Manager and Creative Technologist in Bangalore. 50+ sites and platforms shipped since 2018.',
  status: 'Open to PM roles & freelance',
  soc: [
    { href: MAIL, label: 'Email Aashish', ic: 'mail' },
    { href: BOOK, label: 'Book a 20-minute call', ic: 'cal', x: true },
    { href: LI, label: 'LinkedIn', ic: 'in', x: true },
    { href: WA, label: 'WhatsApp', ic: 'chat', x: true },
  ],
  work: [['/case-studies', 'Case studies'], ['/work-liquid-iv', 'Liquid I.V.'], ['/work-talenti', 'Talenti'], ['/work-storynest', 'StoryNest'], ['/work-ceat-specialty', 'CEAT Specialty'], ['/portfolio', 'Portfolio']],
  more: [['/', 'The 3D ride'], ['/blog', 'Blog'], ['/how-this-site-was-built', 'How this site was built'], [CV, 'Résumé (PDF)'], ['/contact?from=start-project', 'Start a project']],
};

/* ---------- helpers ---------- */
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = (it) => (it.x ? ' target="_blank" rel="noopener"' : '') + (it.dl ? ' download' : '');
const svg = (inner, sz = 16, sw = 2) => `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const icon = (it) => svg(ICONS.tools[it.href] || ICONS.extra[it.ic] || ICONS.extra.grid);
const ARROW = svg('<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>', 14);
const SEARCH_SVG = svg('<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>', 17, 2);
const CARET = '<svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="ap-dd__caret"><path d="m6 9 6 6 6-6"></path></svg>';
const CHEV = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="ap-ms__chev"><path d="m6 9 6 6 6-6"></path></svg>';
const toolCount = MENUS.tools.cols.flat().reduce((n, g) => n + g.items.length, 0);
const flat = (m) => m.cols.flat().flatMap((g) => g.items);
{ // every tool in the menu needs its other names, and every entry must be a tool in the menu
  const inMenu = new Set(flat(MENUS.tools).map((it) => it.href)), bad = [];
  for (const h of inMenu) if (!SEARCH[h] || !SEARCH[h].aka.length || !SEARCH[h].k) bad.push(`${h}: add it to scripts/tool-search.json`);
  for (const h of Object.keys(SEARCH)) if (!inMenu.has(h)) bad.push(`${h}: in tool-search.json but not in the Tools menu`);
  if (bad.length) { console.error('chrome: ' + bad.join('\n  ')); process.exit(1); }
}

/* ---------- header ---------- */
// search terms for a menu item: the tool's other names, then the extra words (assets/nav.js reads data-sk)
const terms = (href) => { const s = SEARCH[href]; return s ? [...s.aka, ...s.k.split(',')].map((x) => x.trim().toLowerCase()).filter((x, i, a) => x && a.indexOf(x) === i).join(',') : ''; };
// picture for the side card when a row is hovered (assets/nav/pi-*.webp; tools use their own assets/tool-art/<slug>.svg)
const PI = {
  '/portfolio': '/assets/nav/pi-portfolio.webp', '/case-studies': '/assets/nav/promo-work.webp',
  '/work-liquid-iv': '/assets/nav/pi-liquid-iv.webp', '/work-talenti': '/assets/nav/pi-talenti.webp', '/work-storynest': '/assets/nav/pi-storynest.webp', '/work-ceat-specialty': '/assets/nav/pi-ceat.webp',
  '/shopify-developer': '/assets/nav/promo-services.webp', '/full-stack-developer': '/assets/nav/pi-fullstack.webp', '/wordpress-webflow-developer': '/assets/nav/pi-wordpress.webp',
  '/seo-consultant': '/assets/nav/pi-seo.webp', '/ui-ux-design': '/assets/nav/pi-uiux.webp', '/freelance-project-manager': '/assets/nav/pi-liquid-iv.webp', '/tech-consultant': '/assets/nav/pi-ceat.webp', '/services': '/assets/nav/promo-services.webp',
};
const piFor = (href) => {
  if (PI[href]) return PI[href];
  const m = href.match(/^\/tools\/([a-z0-9-]+)$/);
  return m && fs.existsSync(path.join(ROOT, 'assets/tool-art', m[1] + '.svg')) ? `/assets/tool-art/${m[1]}.svg` : '';
};
function megaItem(it, R) {
  const k = terms(it.href), pi = piFor(it.href);
  return `<a class="ap-mega__it"${R} href="${e(it.href)}"${ext(it)} title="${e(it.d)}"${k ? ` data-sk="${e(k)}"` : ''}${pi ? ` data-pi="${e(pi)}"` : ''}><span class="ap-mega__ic">${icon(it)}</span><span class="ap-mega__tx"><span class="ap-mega__t">${e(it.t)}${it.b ? `<span class="ap-mega__b">${e(it.b)}</span>` : ''}</span><span class="ap-mega__d">${e(it.d)}</span></span></a>`;
}
function mega(key) {
  const m = MENUS[key], n = m.cols.length;
  const R = m.search ? '' : ' role="menuitem"'; // a menu with a search box is a labelled group of links, not an ARIA menu
  // a "rail" menu (Tools): group names in a list on the left, the tools of the hovered or focused group on the right (nav.css, nav.js)
  const railGroups = m.rail ? m.cols.flat() : [];
  const rail = `<div class="ap-mega__rail">${railGroups.map((g) => `<div class="ap-tg ap-mega__g"><button type="button" class="ap-tg__h"><span>${e(g.h)}</span><span class="ap-tg__n">${g.items.length}</span></button><div class="ap-tg__p">${g.items.map((it) => megaItem(it, R)).join('')}</div></div>`).join('')}</div>`;
  const cols = m.cols.map((col) => `<div class="ap-mega__col">${col.map((g) => `<div class="ap-mega__g"><p class="ap-mega__h">${e(g.h)}</p>${g.items.map((it) => megaItem(it, R)).join('')}</div>`).join('')}</div>`).join('');
  const cta = m.cta.label === null ? `All ${toolCount} tools` : m.cta.label;
  const feat = m.feat ? `<a class="ap-mega__feat"${R} href="${e(m.feat.href)}"><span class="ap-mega__fic">${icon(m.feat)}</span><span class="ap-mega__ftx"><span class="ap-mega__ft">${e(m.feat.t)}<span class="ap-mega__b">${e(m.feat.b)}</span></span><span class="ap-mega__fd">${e(m.feat.d)}</span></span><span class="ap-mega__fgo">${e(m.feat.cta)}${ARROW}</span></a>` : '';
  const byHref = Object.fromEntries(flat(m).map((it) => [it.href, it]));
  // m.pop is the default for new visitors; nav.js swaps in the visitor's own tools and the site-wide top tools (see popTools there)
  const pop = m.pop ? `<div class="ap-mega__pop" data-ap-pop><p class="ap-mega__h">Most used</p><div class="ap-mega__tiles">${m.pop.map((h) => { const it = byHref[h]; return `<a class="ap-mega__tile"${R} href="${e(it.href)}"><span class="ap-mega__ic">${icon(it)}</span><span class="ap-mega__tx"><span class="ap-mega__t">${e(it.t)}</span><span class="ap-mega__d">${e(it.d)}</span></span></a>`; }).join('')}</div></div>` : '';
  const pr = m.promo ? `<a class="ap-mega__promo"${R} href="${e(m.promo.href)}"><span class="ap-mega__pimg"><img data-src="${e(m.promo.img)}" alt="" width="${m.promo.w}" height="${m.promo.h}" decoding="async"></span><span class="ap-mega__pt">${e(m.promo.t)}</span><span class="ap-mega__pd">${e(m.promo.d)}</span><span class="ap-mega__pgo">Open${ARROW}</span></a>` : '';
  const bar = m.search ? `<div class="ap-mega__bar"><label class="ap-mega__find">${SEARCH_SVG}<input type="search" data-ap-tfind placeholder="Find a tool: pdf, qr code, resume" aria-label="Find a tool" autocomplete="off" autocapitalize="off" spellcheck="false"></label><a class="ap-mega__all" href="${e(m.cta.href)}">${e(cta)}${ARROW}</a></div><div class="ap-mega__res" data-ap-tres hidden></div>` : '';
  const btn = m.href ? `<a class="ap-dd__btn" href="${e(m.href)}" aria-haspopup="true">${e(m.label)}<span class="ap-dd__tag">${toolCount} free</span>${CARET}</a>` : `<button type="button" class="ap-dd__btn" aria-haspopup="true">${e(m.label)}${CARET}</button>`;
  const foot = m.search ? `<div class="ap-mega__foot"><span class="ap-mega__note"><span class="ap-mega__dot"></span>${e(m.note)}</span><a class="ap-mega__news" href="/newsletter">One new tool a month, by email${ARROW}</a></div>` : `<div class="ap-mega__foot"><span class="ap-mega__note"><span class="ap-mega__dot"></span>${e(m.note)}</span><a class="ap-mega__all"${R} href="${e(m.cta.href)}"${ext(m.cta)}>${e(cta)}${ARROW}</a></div>`;
  return `<div class="ap-dd ap-dd--mega">${btn}<div class="ap-mega ap-mega--${n}${m.promo ? ' ap-mega--promo' : ''}${m.search ? ' ap-mega--tools' : ''}"${m.search ? ' aria-label="' + e(m.label) + '"' : ' role="menu"'}>${bar}<div class="ap-mega__body">${feat}${pop}<div class="ap-mega__main">${m.rail ? rail : `<div class="ap-mega__cols ap-mega__cols--${n}">${cols}</div>`}${pr}</div></div>${foot}</div></div>`;
}
// phone menu: one simple list. Each row has an icon, a name and one line about what is inside; one group opens at a time (assets/nav.js)
const SHEET = { work: ['case', 'Case studies and programs'], services: ['code', 'Shopify, full-stack, SEO, design'], tools: ['grid', `${toolCount} free tools, no sign-up`] };
const sheetHead = (ic, t, sub) => `<span class="ap-ms__ic">${svg(ICONS.extra[ic], 18)}</span><span class="ap-ms__tt">${e(t)}<small>${e(sub)}</small></span>`;
function sheetGroup(key) {
  const m = MENUS[key], [ic, sub] = SHEET[key];
  let body;
  if (key === 'tools') {
    const byHref = Object.fromEntries(flat(m).map((it) => [it.href, it]));
    const pop = `<div class="ap-ms__pop" data-ap-pop><p class="ap-ms__h">Most used</p><div class="ap-ms__tiles">${m.pop.map((h) => { const it = byHref[h]; return `<a class="ap-ms__tile" href="${e(it.href)}"><span class="ap-mega__ic">${icon(it)}</span><span>${e(it.t)}</span></a>`; }).join('')}</div></div>`;
    body = `<a class="ap-ms__all" href="/tools">All ${toolCount} tools${ARROW}</a>${pop}`;
  } else {
    const feat = m.feat ? `<a class="ap-ms__feat" href="${e(m.feat.href)}"><span class="ap-mega__ic">${icon(m.feat)}</span><span class="ap-ms__ftx"><span class="ap-ms__rt">${e(m.feat.t)}</span><span class="ap-ms__rd">${e(m.feat.d)}</span></span>${ARROW}</a>` : '';
    body = feat + flat(m).map((it) => `<a class="ap-ms__row" href="${e(it.href)}"${ext(it)}><span class="ap-ms__rt">${e(it.t)}</span><span class="ap-ms__rd">${e(it.d)}</span></a>`).join('');
  }
  return `<details class="ap-ms__grp"><summary>${sheetHead(ic, m.label, sub)}${CHEV}</summary><div class="ap-ms__body">${body}</div></details>`;
}
function header() {
  const book = `<a class="ap-nav__book" href="${e(BOOK)}" target="_blank" rel="noopener"><span class="ap-nav__dot"></span>Book a call</a>`;
  const search = `<button type="button" class="ap-nav__search" data-ap-search aria-label="Search the site" aria-haspopup="dialog">${SEARCH_SVG}<span class="ap-nav__stxt">Search</span><kbd class="ap-nav__kbd" aria-hidden="true">\u2318K</kbd></button>`;
  const sheet = `<details class="ap-nav__menu ap-ms"><summary aria-label="Open menu"><span class="ap-ms__burger" aria-hidden="true"><span></span><span></span></span><span class="ap-ms__lbl">Menu</span></summary><div class="ap-ms__sheet">`
    + `<button type="button" class="ap-ms__search" data-ap-search>${SEARCH_SVG}<span>Search the site</span></button>`
    + `<div class="ap-ms__list">${sheetGroup('tools')}<a class="ap-ms__top" href="/blog">${sheetHead('file', 'Blog', 'Notes on delivery, Shopify and tools')}${ARROW}</a>${sheetGroup('work')}${sheetGroup('services')}<a class="ap-ms__top" href="/portfolio">${sheetHead('portfolio', 'About', 'Who I am, client sites and career')}${ARROW}</a><a class="ap-ms__news" href="/newsletter"><b>One new free tool a month</b><span>At most one email, plus a practical tip. Subscribe</span></a></div>`
    + `<div class="ap-ms__ctas"><a class="ap-ms__cta ap-ms__cta--pri" href="${e(BOOK)}" target="_blank" rel="noopener"><span class="ap-nav__dot"></span>Book a 20-min call</a><a class="ap-ms__cta" href="${e(WA)}" target="_blank" rel="noopener">WhatsApp</a></div></div></details>`;
  return `<nav class="ap-nav" aria-label="Main"><div class="ap-nav__in"><a class="ap-nav__logo" href="/"><span class="ap-nav__badge" aria-hidden="true"></span><span class="ap-nav__name">Aashish Pandey</span></a><div class="ap-nav__pill">${mega('tools')}<a href="/blog">Blog</a>${mega('work')}${mega('services')}<a href="/portfolio">About</a></div><div class="ap-nav__right">${search}${book}${sheet}</div></div></nav>`;
}

/* ---------- footer ---------- */
// Plain text columns, quiet colours, one legal row: the pattern the large sites use (Vercel, Stripe, Linear).
// Desktop: brand on the left; Work, Services and Contact in three columns, the tools as one full-width band under them.
// Phones: each list folds up (nav.js). Labels are sentence case, the same as every other column.
const FOOT_TOOLS = [
  ['/tools/resume-maker', 'Resume maker'], ['/tools/resume-keyword-matcher', 'Resume keyword matcher'], ['/tools/qr-code-generator', 'QR code generator'],
  ['/tools/invoice-generator', 'Invoice generator'], ['/tools/sop-maker', 'SOP maker'], ['/tools/password-generator', 'Password generator'],
  ['/tools/p2p-file-sharing', 'P2P file sharing'], ['/tools/image-resizer', 'Image resizer'], ['/tools/exam-photo-resizer', 'Exam photo resizer'],
  ['/tools/robots-txt-generator', 'Robots.txt generator'], ['/tools/json-ld-schema-generator', 'JSON-LD schema generator'], ['/tools/llm-token-counter', 'LLM token counter'],
  ['/tools/url-shortener', 'URL shortener'], ['/tools/lorem-ipsum-generator', 'Lorem ipsum generator'], ['/tools/pad', 'Online notepad'],
  ['/tools/time-zone-meeting-planner', 'Time zone planner'], ['/tools/file-hash-checker', 'File hash checker'], ['/tools/exif-remover', 'Photo metadata remover'],
  ['/tools/project-estimate-calculator', 'Project estimate calculator'], ['/tools/project-management-tool', 'Project management tool'], ['/tools/online-whiteboard', 'Online whiteboard'], ['/tools/raci-matrix-builder', 'RACI matrix builder'],
  ['/tools/pdf-merge-split-sign', 'PDF merge, split and sign'], ['/tools/qr-code-checker', 'QR code checker'], ['/tools/llms-txt-generator', 'llms.txt generator'], ['/tools/website-launch-checklist', 'Website launch checklist'],
  ['/tools/age-and-date-calculator', 'Age & Date Calculator'], ['/tools/online-timer', 'Online Timers'], ['/tools/compress-pdf-to-size', 'Compress PDF to Size'], ['/tools/image-to-pdf', 'Image to PDF'], ['/tools/pdf-to-jpg', 'PDF to JPG'], ['/tools/background-remover', 'Background Remover'], ['/tools/exif-editor', 'Photo metadata editor'], ['/tools/time-card-calculator', 'Time card calculator'], ['/tools/text-compare', 'Text compare'], ['/tools/morse-code-translator', 'Morse code translator'], ['/tools/dice-roller', 'Dice roller'], ['/tools/random-word-generator', 'Random word generator'], ['/tools/secret-santa-generator', 'Secret Santa generator'], ['/tools/bingo-card-generator', 'Bingo card generator'], ['/tools/image-flip-invert-pixelate', 'Image flip and effects'], ['/tools/image-converter-webp-png-jpg', 'Image converter'], ['/tools/favicon-generator', 'Favicon generator'],
  ['/tools/kruti-dev-to-unicode-converter', 'Kruti Dev to Unicode Converter'], ['/tools/stylish-name-generator', 'Stylish Name Generator'], ['/tools/signature-maker', 'Signature Maker'], ['/tools/click-speed-test', 'Click Speed Test (CPS Test)'], ['/tools/mic-webcam-keyboard-test', 'Mic, Webcam and Keyboard Test'], ['/tools/audio-trimmer', 'Audio Trimmer'], ['/tools/image-color-picker', 'Image Color Picker'], ['/tools/barcode-generator', 'Barcode Generator'], ['/tools/text-to-handwriting-converter', 'Text to Handwriting Converter'], ['/tools/cgpa-to-percentage-calculator', 'CGPA to Percentage Calculator'], ['/tools/character-counter', 'Character Counter'],
];
const HEART = '<svg class="ap-foot__heart" aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.3 4.5c2.1 0 3.8 1.2 5.7 3.3 1.9-2.1 3.6-3.3 5.7-3.3 3.6 0 5.4 3.9 3.9 7.3C19.5 16.4 12 21 12 21z"></path></svg>';
function footer() {
  const known = new Set(flat(MENUS.tools).map((t) => t.href));
  for (const [h] of FOOT_TOOLS) if (!known.has(h)) throw new Error('footer tool not in the Tools menu: ' + h);
  if (FOOT_TOOLS.length !== toolCount) throw new Error(`footer lists ${FOOT_TOOLS.length} tools, the Tools menu has ${toolCount}`);
  const link = ([h, t, x]) => `<a href="${e(h)}"${x ? ' target="_blank" rel="noopener"' : ''}>${e(t)}</a>`;
  const col = (h, inner, cls = '') => `<details class="ap-foot__col${cls}" open><summary class="ap-foot__h">${h}</summary><div class="ap-foot__links">${inner}</div></details>`;
  const order = ['/shopify-developer', '/full-stack-developer', '/wordpress-webflow-developer', '/seo-consultant', '/ui-ux-design', '/freelance-project-manager', '/tech-consultant'];
  const svc = [['/services', 'All services'], ...flat(MENUS.services).filter((i) => i.href !== '/services').sort((a, b) => order.indexOf(a.href) - order.indexOf(b.href)).map((i) => [i.href, i.f || i.t])];
  const tools = `<div class="ap-foot__tools">${FOOT_TOOLS.map(link).join('')}</div><a class="ap-foot__all" href="/tools">All ${toolCount} tools</a>`;
  const work = [['/portfolio', 'Portfolio'], ...FOOT.work.filter(([h]) => h !== '/portfolio')];
  const contact = [[MAIL, 'hello@aashishpandey.com'], [BOOK, 'Book a 20-minute call', 1], ['/contact?from=start-project', 'Start a project'], [WA, 'WhatsApp', 1], [LI, 'LinkedIn', 1]];
  const more = [['/', 'The 3D ride'], ['/blog', 'Blog'], ['/newsletter', 'Newsletter'], ['/how-this-site-was-built', 'How this site was built'], [CV, 'Résumé (PDF)']];
  return `<footer class="ap-foot" aria-label="Site footer"><div class="ap-foot__in"><div class="ap-foot__top"><div class="ap-foot__brand"><a class="ap-nav__logo" href="/"><span class="ap-nav__badge" aria-hidden="true"></span><span class="ap-nav__name">Aashish Pandey</span></a><p>${e(FOOT.tagline)}</p><a class="ap-foot__status" href="/contact"><span class="ap-nav__dot"></span>${e(FOOT.status)}</a><form class="ap-foot__news" data-news="footer" novalidate><label for="ap-news-e">New free tools, at most one email a month</label><input id="ap-news-n" type="text" name="name" placeholder="First name (optional)" autocomplete="given-name" maxlength="60"><div class="ap-foot__nrow"><input id="ap-news-e" type="email" name="email" placeholder="you@example.com" autocomplete="email" required maxlength="254"><button type="submit">Subscribe</button></div><input class="ap-hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p data-news-msg role="status" aria-live="polite">Plus one practical tip. Unsubscribe in one click. <a href="/newsletter">What you get</a> · <a href="/privacy">Privacy</a></p></form></div>`
    + `<nav class="ap-foot__cols" aria-label="Footer">${col('Work', work.map(link).join(''))}${col('Services', svc.map(link).join(''))}<div class="ap-foot__stack">${col('Get in touch', contact.map(link).join(''))}${col('More', more.map(link).join(''))}</div></nav></div>${col(`Free tools <span class="ap-foot__n">${toolCount}</span>`, tools, ' ap-foot__col--tools')}`
    + `<div class="ap-foot__base"><p class="ap-foot__copy">© ${YEAR} Aashish Pandey (also written Ashish Pandey)<span class="ap-foot__sep" aria-hidden="true">·</span><span class="ap-foot__credits">Designed and built with passion ${HEART}</span></p><nav class="ap-foot__legal" aria-label="Legal"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/cookies">Cookies</a><a href="/image-license">Image licence</a><button type="button" data-cookie-settings>Cookie settings</button></nav><a href="#" class="ap-foot__up">Back to top<span aria-hidden="true">↑</span></a></div></div></footer>`;
}

/* ---------- closing contact panel ---------- */
// One panel closes every page that asks for work: the Night Ride horizon and road, a headline, and every way to get
// in touch. A page marks where it goes with <!-- ap-close:start --><!-- ap-close:end -->; only the headline and the
// line under it change from page to page (CLOSE below). Styles: .ap-close in assets/nav.css.
const C_WORK = { h: 'Got a program that', em: 'needs landing?', p: 'Hiring full-time: I am open to Program and Project Manager roles. Freelance: send a short brief and I will come back with scope, timeline and a quote.' };
const C_SERVICE = { h: 'Working', em: 'together.', p: 'Freelance: send a short brief and I will come back with scope, timeline and a quote. Full-time: I am open to Program Manager roles. Either way, the fastest start is a 20-minute call.' };
const C_TOOLS = { h: 'Need a custom tool,', em: 'site or store?', p: 'I scope, design and build tools, websites and Shopify stores for teams in India and abroad. Send a short brief and I will reply within 48 hours.' };
const TOOL_NEXT = {
  '/tools/project-estimate-calculator': { service: 'Project management', h: 'Planning a project?', em: 'make it real.', p: 'If the estimate has turned into a real launch, send the context and I can help turn the numbers into a plan.' },
  '/tools/project-management-tool': { service: 'Project management', h: 'Need someone to run', em: 'the programme?', p: 'I take over launches, vendors and delivery rhythms when a board is not enough.' },
  '/tools/website-launch-checklist': { service: 'Project management', h: 'Want the launch', em: 'to land cleanly?', p: 'Send the context and I can help turn the checklist into a launch plan your team can actually run.' },
  '/tools/json-ld-schema-generator': { service: 'SEO consulting', h: 'Need more than markup?', em: 'let us fix the system.', p: 'I can help connect technical SEO, content and the pages that need to earn their way into search.' },
  '/tools/raci-matrix-builder': { service: 'Project management', h: 'Need the roles', em: 'to hold in real life?', p: 'A matrix only helps if people agree to it. Send the context and I can help run the kickoff, sort ownership and keep delivery on track.' },
  '/tools/online-whiteboard': { service: 'UI and UX design', h: 'Have a flow worth', em: 'making clearer?', p: 'Send the rough idea, screenshots or board and I can help turn it into an interface that ships.' },
};
const C_DEFAULT = { h: 'I plan, build and ship things', em: 'like this for clients.', p: 'Program management for multi-market launches, or a hands-on build for your next site or experiment.' };
const CLOSE = {
  '/services': { h: 'Not sure which one', em: 'you need?', p: 'Tell me what is stuck and I will say which of these fits, or whether it is a mix. Freelance briefs get a scope, timeline and quote within 48 hours.' },
  '/case-studies': { h: 'Have a program', em: 'like these?', p: 'Send a short brief. Freelance briefs get a scope, timeline and quote within 48 hours, and I am open to full-time Program Manager roles.' },
  '/blog': { h: 'Have something', em: 'to build or fix?', p: 'Send a short brief. Freelance briefs get a scope, timeline and quote within 48 hours, and I am open to full-time Program Manager roles.' },
  '/work': C_WORK,
  '/portfolio': C_WORK, '/work-liquid-iv': C_WORK, '/work-talenti': C_WORK, '/work-storynest': C_WORK, '/work-ceat-specialty': C_WORK,
};
for (const h of flat(MENUS.services)) if (h.href !== '/services') CLOSE[h.href] = C_SERVICE;
function close(p) {
  const next = TOOL_NEXT[p], c = CLOSE[p] || next || (p && p.startsWith('/tools') ? C_TOOLS : C_DEFAULT);
  const from = (p || '').replace(/^\//, '').replace(/\//g, '-').slice(0, 40) || 'site';
  const contact = '/contact?from=' + from + (next && next.service ? '&service=' + encodeURIComponent(next.service) : '');
  const GO = svg('<path d="M7 17 17 7"></path><path d="M7 7h10v10"></path>', 16);
  const chip = (href, ic, t, more = '') => `<a href="${e(href)}"${more}>${svg(ICONS.extra[ic], 15)}${t}</a>`;
  return `<div class="ap-quotes" data-ap-quotes hidden></div><div class="ap-close"><div class="ap-close__copy"><span class="ap-close__chip" data-ap-avail>Available for full-time and freelance</span>`
    + `<h2 id="ap-close-h" class="ap-close__h" data-ap-ch>${e(c.h)} <span class="ap-close__em" data-ap-ce>${e(c.em)}</span></h2><p class="ap-close__p" data-ap-cp>${e(c.p)}</p></div>`
    + `<div class="ap-close__links"><a class="ap-close__book" href="${e(BOOK)}" target="_blank" rel="noopener">${svg(ICONS.extra.cal, 22)}<span class="ap-close__bt"><b>Book a 20-min call</b><span>Pick a slot that suits you</span></span>${GO}</a>`
    + `<a class="ap-close__mail" href="${e(MAIL)}">${svg(ICONS.extra.mail, 20)}<span class="ap-close__bt"><b>hello@aashishpandey.com</b></span>${GO}</a>`
    + `<div class="ap-close__chips">${chip(contact, 'send', 'Start a project')}${chip(CV, 'file', 'Résumé', ' download')}${chip(LI, 'in', 'LinkedIn', ' target="_blank" rel="noopener"')}${chip(WA, 'chat', 'WhatsApp', ' target="_blank" rel="noopener"')}</div></div></div>`;
}

/* ---------- a tool's other names on its own page ---------- */
// Visible line under the intro (shown on the page, so the schema below describes what a reader can see)
const lower = (x) => (/^[A-Z][a-z]/.test(x) ? x[0].toLowerCase() + x.slice(1) : x);
function aka(p) {
  const s = SEARCH[p]; if (!s) return '';
  return `<p class="tl-aka">Also called ${s.aka.map((x) => e(lower(x))).join(s.aka.length > 2 ? ', ' : ' or ').replace(/, ([^,]*)$/, ' or $1')}.</p>`;
}
// alternateName and keywords on the page's SoftwareApplication / WebApplication node
function schema(src, p) {
  const s = SEARCH[p]; if (!s) return src;
  return src.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, body, b) => {
    let j; try { j = JSON.parse(body); } catch (err) { return m; }
    const nodes = j['@graph'] || [j]; let hit = false;
    for (const n of nodes) {
      const t = [].concat(n['@type'] || []);
      if (!t.includes('SoftwareApplication') && !t.includes('WebApplication')) continue;
      hit = true;
      const names = [].concat(n.alternateName || []);
      for (const x of s.aka) if (!names.some((y) => y.toLowerCase() === x.toLowerCase())) names.push(x);
      n.alternateName = names;
      const kw = String(n.keywords || '').split(',').map((x) => x.trim()).filter(Boolean);
      for (const x of s.aka) if (!kw.some((y) => y.toLowerCase() === x.toLowerCase())) kw.push(x.toLowerCase());
      n.keywords = kw.join(', ');
    }
    return hit ? a + JSON.stringify(j) + b : m;
  });
}

/* ---------- active state ---------- */
const rewrites = {};
for (const r of JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')).rewrites || []) {
  if (r.destination.endsWith('.dc.html')) { const k = path.basename(r.destination); rewrites[k] = rewrites[k] || r.source; }
}
function activate(html, p) {
  if (!p) return html;
  const hrefs = new Set([...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]));
  let target = hrefs.has(p) ? p : null;
  const exact = !!target;
  if (!target) for (const h of hrefs) if (h !== '/' && p.startsWith(h + '/') && (!target || h.length > target.length)) target = h;
  if (!target) return html;
  const re = () => new RegExp(`<a ([^>]*?)href="${target.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')}"([^>]*)>`, 'g');
  // 1. open the menu group that holds the page (positions taken from the untouched string, applied last to first)
  const marks = new Set();
  // /portfolio has its own top-level link; do not light the Work menu as well
  for (const m of (target === '/portfolio' ? [] : html.matchAll(re()))) {
    const cls = (m[0].match(/class="([^"]*)"/) || [, ''])[1];
    if (cls === '' || cls === 'ap-ms__top' || cls.includes('ap-nav__logo')) continue;
    if (cls.includes('ap-dd__btn')) { marks.add('b' + m.index); continue; } // the Tools button is itself a link to /tools
    const before = html.slice(0, m.index);
    const i1 = Math.max(before.lastIndexOf('<button type="button" class="ap-dd__btn"'), before.lastIndexOf('<a class="ap-dd__btn"')), i2 = before.lastIndexOf('<details class="ap-ms__grp"');
    if (i1 > i2 && i1 >= 0) marks.add('b' + i1); else if (i2 >= 0) marks.add('d' + i2);
  }
  for (const k of [...marks].sort((x, y) => +y.slice(1) - +x.slice(1))) {
    const i = +k.slice(1);
    html = k[0] === 'b'
      ? html.slice(0, i) + html.slice(i).replace('aria-haspopup="true">', 'aria-haspopup="true" data-current="true">')
      : html.slice(0, i) + html.slice(i).replace('<details class="ap-ms__grp">', '<details class="ap-ms__grp" data-current="true">');
  }
  // 2. mark the page's own links
  if (exact) for (const m of [...html.matchAll(re())].reverse()) html = html.slice(0, m.index) + m[0].slice(0, -1) + ' aria-current="page">' + html.slice(m.index + m[0].length);
  return html;
}

/* ---------- apply ---------- */
function region(name, build, src, p) {
  const re = new RegExp(`(<!-- ap-${name}:start -->)[\\s\\S]*?(<!-- ap-${name}:end -->)`, 'g');
  let n = 0;
  const out = src.replace(re, (_, a, b) => { n++; return `${a}\n${activate(build(), p)}\n${b}`; });
  return [out, n];
}
function wrapLegacyNav(src) {
  return src.replace(/(?<!<!-- ap-nav:start -->\s*)<nav class="ap-nav"[\s\S]*?<\/nav>(?!\s*<!-- ap-nav:end -->)/g, (m) => `<!-- ap-nav:start -->\n${m}\n<!-- ap-nav:end -->`);
}
function wrapLegacyFooter(src) {
  // first run only: put markers round footers that do not have them yet
  return src.replace(/(?<!<!-- ap-foot:start -->\s*)<footer class="ap-foot"[\s\S]*?<\/footer>(?!\s*<!-- ap-foot:end -->)/g, (m) => `<!-- ap-foot:start -->\n${m}\n<!-- ap-foot:end -->`);
}
function headTags(src) {
  src = src.replace(/<html(?![^>]*\blang=)([^>]*)>/i, '<html lang="en"$1>');
  if (!src.includes('<!-- ap-head:start -->')) return src.replace('</head>', '<!-- ap-head:start --><!-- ap-head:end -->\n</head>').replace(/(<!-- ap-head:start -->)[\s\S]*?(<!-- ap-head:end -->)/, `$1\n${HEAD}\n$2`);
  return src.replace(/(<!-- ap-head:start -->)[\s\S]*?(<!-- ap-head:end -->)/, `$1\n${HEAD}\n$2`);
}
let changed = 0, stale = [];
const pages = [...require('./pages.cjs').list(), { name: '404.html', abs: path.join(ROOT, '404.html') }];
for (const { name: f, abs: fp } of pages) {
  const src = fs.readFileSync(fp, 'utf8');
  const head = headTags(src);
  if (!/<!-- ap-(nav|foot|close):start -->/.test(src) && !src.includes('<footer class="ap-foot"')) {
    if (head !== src) { changed++; stale.push(f); if (!CHECK) fs.writeFileSync(fp, head); }
    continue;
  }
  const p = rewrites[f];
  let out = wrapLegacyFooter(wrapLegacyNav(head)), a, b;
  [out, a] = region('nav', header, out, p);
  [out, b] = region('foot', footer, out, p);
  out = out.replace(/(<!-- ap-close:start -->)[\s\S]*?(<!-- ap-close:end -->)/g, (_, a1, b1) => `${a1}\n${close(p)}\n${b1}`);
  out = out.replace(/(<!-- ap-aka:start -->)[\s\S]*?(<!-- ap-aka:end -->)/g, (_, a1, b1) => `${a1}${aka(p)}${b1}`);
  out = schema(out, p);
  out = out.replace(/nav\.css\?v=\d+/g, `nav.css?v=${NAV_CSS}`);
  // the script that opens search and loads the menu pictures sits beside the stylesheet, with the same path style
  if (/nav\.js\?v=\d+/.test(out)) out = out.replace(/nav\.js\?v=\d+/g, `nav.js?v=${NAV_JS}`);
  else out = out.replace(/(<link rel="stylesheet" href=")((?:\/|\.\/)?)(assets\/nav\.css\?v=\d+)(">)/, (m, a, pre, c, d) => `${m}\n<script src="${pre}assets/nav.js?v=${NAV_JS}" defer></script>`);
  if (out !== src) { changed++; stale.push(f); if (!CHECK) fs.writeFileSync(fp, out); }
}
if (CHECK) { if (stale.length) { console.error('Out of date, run: node scripts/chrome.cjs\n  ' + stale.join('\n  ')); process.exit(1); } console.log('chrome: all pages current'); }
else console.log(`chrome: ${changed} page(s) updated`);

/* ---------- the same pieces for pages the server draws (blog, case studies): api/_site/chrome.json ---------- */
// The site function cannot read the page files, so the header, footer and closing panel are saved as JSON that it can require.
if (!CHECK) {
  const pack = (p, c) => ({ nav: activate(header(), p), close: close(c || p) });
  const j = { head: HEAD, navCss: NAV_CSS, navJs: NAV_JS, foot: footer(), blog: pack('/blog'), work: pack('/case-studies', '/work') };
  const outp = path.join(ROOT, 'api', '_site', 'chrome.json'), txt = JSON.stringify(j);
  fs.mkdirSync(path.dirname(outp), { recursive: true });
  if (!fs.existsSync(outp) || fs.readFileSync(outp, 'utf8') !== txt) { fs.writeFileSync(outp, txt); console.log('chrome: api/_site/chrome.json written'); }
}

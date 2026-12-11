// Regenerates sitemap.xml (an index) and the per-type sitemaps sitemap-pages/case-studies/services/tools.xml. A page's <lastmod> only moves when its content really changes:
// we hash each source file (minus the prerendered #ap-pre block, which is derived) and compare with scripts/lastmod.json.
// Run by hand before committing:  node scripts/sitemap.cjs      (first run: node scripts/sitemap.cjs --init YYYY-MM-DD)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), stateFile = path.join(__dirname, 'lastmod.json');
const SITE = 'https://aashishpandey.com';
const P = [
  ['/', 'Portfolio.dc.html', ['/assets/og-image.jpg', '/assets/me-portrait.webp']],
  ['/portfolio', 'Proof-v3.dc.html', ['/assets/me-portrait.webp', '/assets/me-ride.webp']],
  ['/case-studies', 'Case-Studies.dc.html'],
  ['/work-liquid-iv', 'Work-Liquid-IV.dc.html'], ['/work-talenti', 'Work-Talenti.dc.html'],
  ['/work-storynest', 'Work-StoryNest.dc.html'], ['/work-ceat-specialty', 'Work-CEAT-Specialty.dc.html'],
  ['/services', 'Services.dc.html', ['/assets/og/og-services.jpg']],
  ['/shopify-developer', 'Shopify-Developer.dc.html'], ['/full-stack-developer', 'Full-Stack-Developer.dc.html'], ['/wordpress-webflow-developer', 'Wordpress-Webflow-Developer.dc.html', ['/assets/og/og-svc-wordpress-webflow.jpg']],
  ['/seo-consultant', 'SEO-Consultant.dc.html'], ['/freelance-project-manager', 'Freelance-Project-Manager.dc.html'], ['/image-license', 'Image-License.dc.html'], ['/newsletter', 'Newsletter.dc.html'], ['/contact', 'Contact.dc.html'], ['/terms', 'Legal-Terms.dc.html'], ['/privacy', 'Legal-Privacy.dc.html'], ['/cookies', 'Legal-Cookies.dc.html'], ['/ui-ux-design', 'UI-UX-Design.dc.html'], ['/tech-consultant', 'Tech-Consultant.dc.html'],
  ['/tools', 'Tools-v3.dc.html'], ['/tools/pad', 'Tools-Pad-v2.dc.html'], ['/tools/url-shortener', 'Tools-Shortener.dc.html'],
  ['/tools/image-resizer', 'Tools-Image.dc.html'], ['/tools/lorem-ipsum-generator', 'Tools-Lorem.dc.html'], ['/tools/qr-code-generator', 'Tools-QR.dc.html', ['/assets/og/og-tool-qr.jpg']], ['/tools/qr-code-checker', 'Tools-QR-Check.dc.html', ['/assets/og/og-tool-qr-check.jpg']], ['/tools/website-launch-checklist', 'Tools-Checklist.dc.html'],
  ['/tools/project-management-tool', 'Tools-Board.dc.html', ['/assets/og/og-tool-board.jpg']], ['/tools/online-whiteboard', 'Tools-Whiteboard.dc.html', ['/assets/og/og-tool-whiteboard.jpg']], ['/tools/raci-matrix-builder', 'Tools-RACI.dc.html', ['/assets/og/og-tool-raci.jpg']],
  ['/tools/exif-remover', 'Tools-Exif.dc.html', ['/assets/og/og-tool-exif.jpg']], ['/tools/exif-editor', 'Tools-ExifEditor.dc.html', ['/assets/og/og-tool-exif-editor.jpg']], ['/tools/morse-code-translator', 'Tools-Morse.dc.html', ['/assets/og/og-tool-morse.jpg']], ['/tools/dice-roller', 'Tools-Dice.dc.html', ['/assets/og/og-tool-dice.jpg']], ['/tools/time-card-calculator', 'Tools-TimeCard.dc.html', ['/assets/og/og-tool-time-card.jpg']], ['/tools/text-compare', 'Tools-TextCompare.dc.html', ['/assets/og/og-tool-text-compare.jpg']], ['/tools/random-word-generator', 'Tools-RandomWord.dc.html', ['/assets/og/og-tool-random-word.jpg']], ['/tools/image-flip-invert-pixelate', 'Tools-ImageFx.dc.html', ['/assets/og/og-tool-image-fx.jpg']], ['/tools/favicon-generator', 'Tools-Favicon.dc.html', ['/assets/og/og-tool-favicon.jpg']], ['/tools/secret-santa-generator', 'Tools-SecretSanta.dc.html', ['/assets/og/og-tool-secret-santa.jpg']], ['/tools/image-converter-webp-png-jpg', 'Tools-ImageConvert.dc.html', ['/assets/og/og-tool-image-convert.jpg']], ['/tools/bingo-card-generator', 'Tools-Bingo.dc.html', ['/assets/og/og-tool-bingo.jpg']], ['/tools/kruti-dev-to-unicode-converter', 'Tools-KrutiDev.dc.html', ['/assets/og/og-tool-kruti-dev.jpg']], ['/tools/stylish-name-generator', 'Tools-StylishName.dc.html', ['/assets/og/og-tool-stylish-name.jpg']], ['/tools/signature-maker', 'Tools-Signature.dc.html', ['/assets/og/og-tool-signature.jpg']], ['/tools/click-speed-test', 'Tools-ClickSpeed.dc.html', ['/assets/og/og-tool-click-speed.jpg']], ['/tools/mic-webcam-keyboard-test', 'Tools-DeviceTest.dc.html', ['/assets/og/og-tool-device-test.jpg']], ['/tools/audio-trimmer', 'Tools-AudioTrimmer.dc.html', ['/assets/og/og-tool-audio-trimmer.jpg']], ['/tools/image-color-picker', 'Tools-ColorPicker.dc.html', ['/assets/og/og-tool-color-picker.jpg']], ['/tools/barcode-generator', 'Tools-Barcode.dc.html', ['/assets/og/og-tool-barcode.jpg']], ['/tools/text-to-handwriting-converter', 'Tools-Handwriting.dc.html', ['/assets/og/og-tool-handwriting.jpg']], ['/tools/cgpa-to-percentage-calculator', 'Tools-CGPA.dc.html', ['/assets/og/og-tool-cgpa.jpg']], ['/tools/character-counter', 'Tools-CharCount.dc.html', ['/assets/og/og-tool-char-count.jpg']], ['/tools/file-hash-checker', 'Tools-Hash.dc.html', ['/assets/og/og-tool-hash.jpg']], ['/tools/pdf-merge-split-sign', 'Tools-PDF.dc.html', ['/assets/og/og-tool-pdf.jpg']], ['/tools/age-and-date-calculator', 'Tools-AgeDate.dc.html', ['/assets/og/og-tool-age-date.jpg']], ['/tools/online-timer', 'Tools-Timers.dc.html', ['/assets/og/og-tool-timers.jpg']], ['/tools/compress-pdf-to-size', 'Tools-PDFCompress.dc.html', ['/assets/og/og-tool-pdf-compress.jpg']], ['/tools/image-to-pdf', 'Tools-ImageToPDF.dc.html', ['/assets/og/og-tool-image-to-pdf.jpg']], ['/tools/pdf-to-jpg', 'Tools-PDFToJPG.dc.html', ['/assets/og/og-tool-pdf-to-jpg.jpg']], ['/tools/background-remover', 'Tools-BgRemover.dc.html', ['/assets/og/og-tool-bg-remover.jpg']], ['/tools/exam-photo-resizer', 'Tools-Exam.dc.html', ['/assets/og/og-tool-exam.jpg']], ['/tools/resume-keyword-matcher', 'Tools-Match.dc.html', ['/assets/og/og-tool-rk.jpg']], ['/tools/robots-txt-generator', 'Tools-Robots.dc.html', ['/assets/og/og-tool-robots.jpg']], ['/tools/llms-txt-generator', 'Tools-Llms.dc.html', ['/assets/og/og-tool-llms.jpg']], ['/tools/json-ld-schema-generator', 'Tools-Schema.dc.html', ['/assets/og/og-tool-schema.jpg']], ['/tools/llm-token-counter', 'Tools-Tokens.dc.html', ['/assets/og/og-tool-tokens.jpg']], ['/tools/p2p-file-sharing', 'Tools-P2P.dc.html', ['/assets/og/og-tool-p2p.jpg']], ['/tools/password-generator', 'Tools-Password.dc.html', ['/assets/og/og-tool-password.jpg']], ['/tools/time-zone-meeting-planner', 'Tools-Timezone.dc.html', ['/assets/og/og-tool-timezone.jpg']], ['/tools/project-estimate-calculator', 'Tools-Estimate.dc.html', ['/assets/og/og-tool-estimate.jpg']], ['/tools/invoice-generator', 'Tools-Invoice.dc.html', ['/assets/og/og-tool-invoice.jpg']], ['/tools/sop-maker', 'Tools-SOP.dc.html', ['/assets/og/og-tool-sop.jpg']], ['/tools/sop-maker/templates', 'Tools-SOP-Templates.dc.html'], ['/tools/sop-maker/guide', 'Tools-SOP-Guide.dc.html'], ['/tools/resume-maker', 'Tools-Resume.dc.html', ['/assets/og/og-tool-resume.jpg']], ['/tools/resume-maker/templates', 'Tools-Resume-Templates.dc.html'], ['/tools/resume-maker/examples', 'Tools-Resume-Examples.dc.html'], ['/tools/resume-maker/guide', 'Tools-Resume-Guide.dc.html'], ['/tools/resume-maker/examples/software-engineer', 'Tools-Resume-Ex-SoftwareEngineer.dc.html'], ['/tools/resume-maker/examples/ux-ui-designer', 'Tools-Resume-Ex-UxUiDesigner.dc.html'], ['/tools/resume-maker/examples/project-manager', 'Tools-Resume-Ex-ProjectManager.dc.html'], ['/tools/resume-maker/examples/data-analyst', 'Tools-Resume-Ex-DataAnalyst.dc.html'], ['/tools/resume-maker/examples/marketing-manager', 'Tools-Resume-Ex-MarketingManager.dc.html'], ['/tools/resume-maker/examples/sales-manager', 'Tools-Resume-Ex-SalesManager.dc.html'], ['/tools/resume-maker/examples/mechanical-engineer', 'Tools-Resume-Ex-MechanicalEngineer.dc.html'], ['/tools/resume-maker/examples/graduate', 'Tools-Resume-Ex-Graduate.dc.html'],
  ['/how-this-site-was-built', 'How-This-Site-Was-Built.dc.html', ['/assets/build/aashish-pandey-3d-portfolio-bangalore-highway-intro.jpg']],
];
const args = process.argv.slice(2), i = args.indexOf('--init');
const initDate = i >= 0 ? args[i + 1] : null;
const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};
const today = new Date().toISOString().slice(0, 10);
const PAGE = require('./pages.cjs').map();
const hash = f => crypto.createHash('sha1').update(fs.readFileSync(path.join(root, PAGE[f]), 'utf8').replace(/<div id="ap-pre"[\s\S]*?<!-- \/ap-pre -->\n?/, '')).digest('hex');
let changed = [];
for (const [, file] of P) {
  const h = hash(file), s = state[file];
  if (!s) { state[file] = { hash: h, lastmod: initDate || today }; changed.push(file + ' (new)'); }
  else if (s.hash !== h) { state[file] = { hash: h, lastmod: today }; changed.push(file); }
}
fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + '\n');
// One sitemap per kind of page, tied together by an index at /sitemap.xml (the only one robots.txt names).
const GROUPS = [
  ['sitemap-pages.xml', loc => loc === '/' || loc === '/portfolio' || loc === '/how-this-site-was-built' || ['/contact', '/newsletter', '/image-license', '/terms', '/privacy', '/cookies'].includes(loc)],
  ['sitemap-case-studies.xml', loc => loc === '/case-studies' || loc.startsWith('/work-')],
  ['sitemap-services.xml', loc => loc === '/services' || ['/shopify-developer', '/full-stack-developer', '/wordpress-webflow-developer', '/seo-consultant', '/freelance-project-manager', '/ui-ux-design', '/tech-consultant'].includes(loc)],
  ['sitemap-resume.xml', loc => loc.startsWith('/tools/resume-maker')],
  ['sitemap-tools.xml', loc => loc === '/tools' || (loc.startsWith('/tools/') && !loc.startsWith('/tools/resume-maker'))],
];
// Every content image a page shows is listed with it, found in the page source (img tags, data and JSON-LD) so a new picture needs no list to edit.
// Interface art (menu promos, icons, logos, favicons) is left out: it says nothing about the page.
const IMG_RE = /(?:https:\/\/aashishpandey\.com)?\/?(assets\/(?:work|build|resume|og|aashish-pandey|me-)[A-Za-z0-9_\/.-]*\.(?:webp|jpe?g|png))/g;
const pageImages = (file, extra) => {
  const out = new Set((extra || []).map(x => x.replace(/^\//, '')));
  for (const m of fs.readFileSync(path.join(root, PAGE[file]), 'utf8').matchAll(IMG_RE)) out.add(m[1]);
  return [...out].filter(x => fs.existsSync(path.join(root, x))).slice(0, 100).map(x => '/' + x);
};
const entry = ([loc, file, imgs = []]) => { imgs = pageImages(file, imgs); return `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${state[file].lastmod}</lastmod>\n${imgs.map(x => `    <image:image><image:loc>${SITE}${x}</image:loc></image:image>\n`).join('')}  </url>\n`; };
const used = new Set(), index = [];
for (const [name, test] of GROUPS) {
  const rows = P.filter(r => test(r[0]));
  rows.forEach(r => used.add(r[0]));
  fs.writeFileSync(path.join(root, 'seo', name), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${rows.map(entry).join('')}</urlset>\n`);
  index.push(`  <sitemap>\n    <loc>${SITE}/${name}</loc>\n    <lastmod>${rows.map(r => state[r[1]].lastmod).sort().pop()}</lastmod>\n  </sitemap>\n`);
  console.log(name, rows.length + ' urls');
}
// blog posts and the extra case studies live in the database, so their sitemap is drawn by the site function (/sitemap-posts.xml in vercel.json).
// The file here is only an empty placeholder so the repo checks see every sitemap the index lists.
const postsMap = path.join(root, 'seo', 'sitemap-posts.xml');
if (!fs.existsSync(postsMap)) fs.writeFileSync(postsMap, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n');
index.push(`  <sitemap>\n    <loc>${SITE}/sitemap-posts.xml</loc>\n  </sitemap>\n`);
const missed = P.filter(r => !used.has(r[0])).map(r => r[0]);
if (missed.length) throw new Error('not in any sitemap group: ' + missed.join(', '));
fs.writeFileSync(path.join(root, 'seo', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index.join('')}</sitemapindex>\n`);
console.log(changed.length ? 'lastmod moved for: ' + changed.join(', ') : 'no content changes, dates untouched');

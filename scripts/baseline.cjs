// Visual + console baseline for refactors.
//   node scripts/baseline.cjs save <dir>      snapshot every static page into <dir>
//   node scripts/baseline.cjs compare <dir>   re-snapshot and report differences from <dir>
// Builds a temp copy (same buildCommand as Vercel), serves it with vercel.json rewrites
// that point at files (api routes are skipped), and uses the pre-installed Playwright.
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), cp = require('child_process'), crypto = require('crypto');
const { chromium } = require('playwright');
const [mode, outDir] = process.argv.slice(2);
if (!['save', 'compare'].includes(mode) || !outDir) { console.error('usage: baseline.cjs save|compare <dir>'); process.exit(2); }

const root = path.resolve(__dirname, '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'baseline-'));
fs.cpSync(root, tmp, { recursive: true, filter: f => !/[\\/](\.git|node_modules)([\\/]|$)/.test(f) });
const vj = JSON.parse(fs.readFileSync(path.join(tmp, 'vercel.json'), 'utf8'));
cp.execSync(vj.buildCommand, { cwd: tmp, stdio: 'ignore' });

const rules = vj.rewrites.filter(r => !r.has && !/^\/api/.test(r.destination) && !/[:(*]/.test(r.source));
const route = new Map(rules.map(r => [r.source, r.destination]));
const mime = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', wasm: 'application/wasm', onnx: 'application/octet-stream', txt: 'text/plain', xml: 'text/xml', woff2: 'font/woff2', mp3: 'audio/mpeg', ogg: 'audio/ogg' };
const server = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p.startsWith('/api/')) { s.writeHead(200, { 'content-type': 'application/json' }); return s.end('{}'); }
  p = route.get(p) || p;
  let f = path.join(tmp, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { s.writeHead(404); return s.end('nf'); }
  s.writeHead(200, { 'content-type': mime[f.split('.').pop()] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://localhost:' + server.address().port;
  const urls = [...route.keys()].filter(u => route.get(u).endsWith('.html') && !/(kd2ozfuew9n4uaciyl1j|flint-cosmos)/.test(u));
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const results = {};
  fs.mkdirSync(outDir, { recursive: true });
  for (const u of urls) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const errors = [], failed = [];
    page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
    page.on('requestfailed', r => failed.push(r.url().replace(base, '')));
    page.on('response', r => { if (r.status() >= 400 && !r.url().includes('/api/')) failed.push(r.status() + ' ' + r.url().replace(base, '')); });
    try { await page.goto(base + u, { waitUntil: 'load', timeout: 20000 }); await page.waitForTimeout(u === '/' ? 3000 : 600); } catch (e) { errors.push('goto: ' + e.message.slice(0, 100)); }
    const name = (u === '/' ? 'home' : u.replace(/\W+/g, '_')) + '.png';
    const shot = await page.screenshot({ fullPage: u !== '/' }).catch(() => Buffer.alloc(0));
    const dest = mode === 'save' ? path.join(outDir, name) : path.join(tmp, '_cur_' + name);
    fs.writeFileSync(dest, shot);
    const text = await page.evaluate(() => document.body ? document.body.innerText.length : 0).catch(() => 0);
    results[u] = { errors: [...new Set(errors)], failed: [...new Set(failed)], text, hash: crypto.createHash('md5').update(shot).digest('hex'), file: name };
    await page.close();
  }
  await browser.close(); server.close();
  if (mode === 'save') { fs.writeFileSync(path.join(outDir, 'baseline.json'), JSON.stringify(results, null, 1)); console.log('saved', urls.length, 'pages to', outDir); }
  else {
    const base0 = JSON.parse(fs.readFileSync(path.join(outDir, 'baseline.json'), 'utf8'));
    let bad = 0;
    for (const u of Object.keys(base0)) {
      const a = base0[u], b = results[u], why = [];
      if (!b) why.push('page missing');
      else {
        const newErr = b.errors.filter(e => !a.errors.includes(e)), newFail = b.failed.filter(e => !a.failed.includes(e));
        if (newErr.length) why.push('new console errors: ' + newErr.join(' | '));
        if (newFail.length) why.push('new failed requests: ' + newFail.join(' | '));
        if (Math.abs(a.text - b.text) > 0) why.push(`text length ${a.text} -> ${b.text}`);
        if (a.hash !== b.hash && u !== '/') why.push('pixels differ (see ' + b.file + ')');
        if (a.hash !== b.hash) fs.copyFileSync(path.join(tmp, '_cur_' + b.file), path.join(outDir, 'diff-' + b.file));
      }
      if (why.length) { bad++; console.log(u, '\n  ' + why.join('\n  ')); }
    }
    console.log(bad ? `${bad} page(s) differ` : 'all pages match baseline');
    process.exitCode = bad ? 1 : 0;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
})();

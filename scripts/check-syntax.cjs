// Syntax check with no dependencies: every .js/.cjs/.mjs file and every inline <script> in pages and admin.
// Run: node scripts/check-syntax.cjs   (also part of: npm run check)
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const root = path.resolve(__dirname, '..');
const files = cp.execSync('git ls-files', { cwd: root, maxBuffer: 1 << 26 }).toString().split('\n').filter(Boolean);
const skip = /^(assets\/vendor\/|gifpacks\/|private\/)/;
const bad = [];
let n = 0;
for (const f of files) {
  if (skip.test(f)) continue;
  const full = path.join(root, f), src = () => fs.readFileSync(full, 'utf8');
  if (/\.(js|cjs|mjs)$/.test(f)) {
    // ES modules are checked by Node itself; plain scripts by vm.Script
    n++;
    const r = cp.spawnSync(process.execPath, ['--check', full], { encoding: 'utf8' });
    if (r.status) bad.push(f + ': ' + (r.stderr.split('\n').find(l => /Error/.test(l)) || 'syntax error'));
  } else if (/\.html$/.test(f)) {
    const re = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g; let m, i = 0;
    while ((m = re.exec(src()))) {
      i++;
      if (/type\s*=\s*["']?(application\/(ld\+)?json|text\/template|text\/html|importmap)/i.test(m[1]) || !m[2].trim()) continue;
      const tmp = path.join(require('os').tmpdir(), 'chk-' + process.pid + '.mjs');
      fs.writeFileSync(tmp, m[2]);
      n++;
      const asModule = /type\s*=\s*["']?module/i.test(m[1]);
      const r = asModule ? cp.spawnSync(process.execPath, ['--check', tmp], { encoding: 'utf8' }) : { status: (() => { try { new vm.Script(m[2]); return 0; } catch (e) { return e; } })() };
      if (r.status) bad.push(f + ' script #' + i + ': ' + String((r.status.message || r.stderr || '').split('\n').find(l => l.trim()) || 'syntax error').slice(0, 120));
      fs.rmSync(tmp, { force: true });
    }
  }
}
if (bad.length) { console.error(bad.join('\n')); console.error(bad.length + ' syntax problem(s) in ' + n + ' scripts'); process.exit(1); }
console.log('syntax ok: ' + n + ' scripts');

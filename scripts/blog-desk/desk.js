#!/usr/bin/env node
// The blog desk's tools. No API keys and no accounts: a scheduled Claude session does the reading, deciding and writing (see docs/BLOG-DESK.md and
// docs/blog-desk-runbook.md) and uses this script for the parts that must be exact. Everything it writes goes into the repo and is published by git.
//
//   node scripts/blog-desk/desk.js feeds                          new items from the news feeds (JSON on stdout); remembers what it has shown
//   node scripts/blog-desk/desk.js fetch <dir> <url> [url...]     read pages into <dir> and label each outlet (left/centre/right, region, primary)
//   node scripts/blog-desk/desk.js pick <dir> <kind> [--trade]              choose the spread of sources and say whether it is enough (kind: review|news|explainer|breaking)
//   node scripts/blog-desk/desk.js check <draft.json> <dir>       clean the draft, then report style, copy overlap and unsupported numbers or quotes
//   node scripts/blog-desk/desk.js humanize <before.json> <after.json>   fact lock after the humanizer rewrite: numbers, links, quotes, names and fixed fields must not change
//   node scripts/blog-desk/desk.js build <draft.json> <dir> --kind K --at <ISO time|now> [--email <file>] [--photo <photo.json>]
//                                                                 draw the images, assemble the page, write content/blog/<slug>.json and assets/blog/*
//   node scripts/blog-desk/desk.js rebanner [slug]   redraw cover and thumbnail in the current banner style (style C)
//   node scripts/blog-desk/desk.js rephoto <slug> --photo <photo.json> --caption "who, where"   add a free-licence photo (see photo.js) to a post that exists
//   node scripts/blog-desk/desk.js videos [--days 14]                  live posts that still have no video
//   node scripts/blog-desk/desk.js yt <slug>                           the YouTube title, description, tags and settings for a post's Short
//   node scripts/blog-desk/desk.js ping                           tell IndexNow search engines about posts that went live (optional, free, no account)
//   node scripts/blog-desk/desk.js learn [--force]                 weekly review: freeze closed-window posts with their view counts, update topic nudges, print what is working (see learn.js)
//   node scripts/blog-desk/desk.js next                            exploit or experiment slot, and the title style, length, banner hook and picture to try for the next post
//   node scripts/blog-desk/desk.js exp start <slug> <seo_title|seo_description|title|excerpt> "<new text>" [--why "..."] | exp review | exp keep <id> | exp revert <id>   SEO experiments with a changelog and one-step revert (exp.js)
//   node scripts/blog-desk/desk.js og                              the share image (og:image) of every post must be its cover; fails on a mismatch
//   node scripts/blog-desk/desk.js days                           what the calendar holds, and what is live
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const CONTENT = path.join(ROOT, 'content', 'blog');
const checks = require('./checks'), sources = require('./sources');
const SITE = 'https://aashishpandey.com';
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const writeJ = (f, v) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 2) + '\n'); };
const arg = (name) => { const i = process.argv.indexOf('--' + name); return i > -1 ? process.argv[i + 1] : ''; };
const when = (ms) => new Date(ms).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }) + ' IST';

/* ---------- feeds ---------- */
const tag = (x, t) => { const m = new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'i').exec(x); return m ? checks.strip(m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')) : ''; };
function parseFeed(xml, name, topic) {
  const out = [], blocks = String(xml).match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi) || [];
  for (const b of blocks.slice(0, 30)) {
    let link = tag(b, 'link'); if (!link) { const m = /<link[^>]+href=["']([^"']+)["']/i.exec(b); link = m ? m[1] : ''; }
    link = checks.safeUrl(link.trim()); if (!link) continue;
    out.push({ feed: name, topic, title: tag(b, 'title').slice(0, 200), url: link, at: Date.parse(tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || '') || Date.now(), summary: (tag(b, 'description') || tag(b, 'summary')).slice(0, 220) });
  }
  return out;
}
async function feeds() {
  const all = [];
  await Promise.all(sources.FEEDS.map(async (f) => {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
    try { const r = await fetch(f.url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; AashishPandeyBlogDesk/1.0)' }, signal: ctl.signal }); if (r.ok) all.push(...parseFeed(await r.text(), f.name, f.topic)); else console.error('feed skipped:', f.name, r.status); }
    catch (e) { console.error('feed failed:', f.name); } finally { clearTimeout(t); }
  }));
  const stateFile = path.join(CONTENT, 'state.json'), st = readJ(stateFile, { seen: {} }), now = Date.now(), cutoff = now - 36 * 3600e3;
  for (const [u, t] of Object.entries(st.seen)) if (now - t > 10 * 864e5) delete st.seen[u];
  const fresh = all.filter((x) => x.at >= cutoff && !st.seen[x.url]).sort((a, b) => b.at - a.at).slice(0, 120);
  fresh.forEach((x) => { st.seen[x.url] = now; }); writeJ(stateFile, st);
  console.log(JSON.stringify(fresh.map((x, i) => ({ n: i + 1, ...x, at: new Date(x.at).toISOString() })), null, 1));
  console.error(`${all.length} items from ${sources.FEEDS.length} feeds, ${fresh.length} new`);
}

/* ---------- reading pages ---------- */
async function fetchPages(dir, urls) {
  fs.mkdirSync(dir, { recursive: true }); const have = fs.readdirSync(dir).filter((f) => /^\d+\.json$/.test(f)).length; let n = have;
  const seen = new Set(fs.readdirSync(dir).filter((f) => /^\d+\.json$/.test(f)).map((f) => readJ(path.join(dir, f)).url));
  const list = [...new Set(urls)].filter((u) => !seen.has(u));
  for (let i = 0; i < list.length; i += 6) {
    const got = await Promise.all(list.slice(i, i + 6).map((u) => checks.fetchPage(u)));
    got.forEach((p, k) => {
      if (!p) { console.log('x  unreadable (blocked, paywalled or empty):', list[i + k]); return; }
      const meta = sources.outletOf(p.finalUrl || p.url); n++;
      writeJ(path.join(dir, String(n).padStart(2, '0') + '.json'), { ...p, meta });
      console.log(`${String(n).padStart(2, '0')} ${(meta.outlet || meta.host).padEnd(26)} lean=${meta.lean || '-'} region=${meta.region || '-'} ${meta.primary ? 'PRIMARY ' : ''}words=${p.text.split(/\s+/).length}  ${p.title.slice(0, 70)}`);
    });
  }
}
const loadPages = (dir) => fs.readdirSync(dir).filter((f) => /^\d+\.json$/.test(f)).sort().map((f) => ({ file: f, ...readJ(path.join(dir, f)) }));
function pick(dir, kind) {
  const pages = loadPages(dir), chosen = checks.pickSources(pages), div = checks.diversity(chosen, kind || 'news', process.argv.indexOf('--trade') > -1);
  writeJ(path.join(dir, 'picked.json'), chosen.map((p) => p.file));
  console.log('picked:'); chosen.forEach((p) => console.log(`  ${p.file} ${p.meta.outlet} (${p.meta.lean || 'primary'}${p.meta.region ? ', ' + p.meta.region : ''})`));
  console.log('enough:', div.ok ? 'YES' : 'NO', div.ok ? '' : '- ' + div.problems.join('; '));
  console.log('summary:', JSON.stringify({ sources: div.count, outlets: div.outlets, leans: div.leans, primary: div.primary, nonUs: div.nonUs }));
  if (!div.ok) console.log('missing leans to search for:', ['L', 'C', 'R'].filter((l) => !div.leans.includes(l)).join(',') || 'none');
}
const pickedPages = (dir) => { const names = readJ(path.join(dir, 'picked.json'), null); const all = loadPages(dir); return names ? all.filter((p) => names.includes(p.file)) : all; };

/* ---------- draft: clean, check, build ---------- */
const deepScrub = (o) => (typeof o === 'string' ? checks.scrub(o) : Array.isArray(o) ? o.map(deepScrub) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deepScrub(v)])) : o);
const cleanLinks = (body, allowed) => body.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => (href.startsWith('/') || href.startsWith(SITE) || allowed.has(href.replace(/#.*$/, '')) ? m : label));
const norm = (s) => String(s).toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
const numsOf = (s) => (String(s).match(/\d[\d,]*(?:\.\d+)?%?/g) || []).map((x) => x.replace(/,/g, '')).filter((x) => x.replace(/\D/g, '').length >= 2 || /%/.test(x));
function analyse(draft, pages) {
  const allowed = new Set(pages.flatMap((p) => [p.url, p.finalUrl].filter(Boolean).map((u) => u.replace(/#.*$/, ''))));
  draft = deepScrub(draft); draft.body_markdown = cleanLinks(draft.body_markdown, allowed);
  const full = [draft.tldr, draft.body_markdown, ...(draft.faq || []).map((f) => f.q + ' ' + f.a)].join('\n\n');
  const l = checks.lint(full), ov = checks.overlap(full, pages.map((p) => p.text)), byUrl = {}; pages.forEach((p) => { byUrl[p.url.replace(/#.*$/, '')] = p; if (p.finalUrl) byUrl[p.finalUrl.replace(/#.*$/, '')] = p; });
  const unsupported = [];
  for (const c of draft.claims || []) {
    const src = byUrl[String(c.source_url).replace(/#.*$/, '')]; if (!src) { unsupported.push({ claim: c.claim, why: 'its source_url is not one of the picked pages' }); continue; }
    const text = src.text.replace(/,/g, ''), miss = numsOf(c.claim).filter((n) => !text.includes(n.replace(/%$/, '')));
    if (miss.length) unsupported.push({ claim: c.claim, why: 'number(s) not found in that source: ' + miss.join(', ') });
  }
  const allText = norm(pages.map((p) => p.text).join(' '));
  for (const m of full.matchAll(/"([^"\n]{12,300})"/g)) if (!allText.includes(norm(m[1]).replace(/[.,;:!?]+$/, ''))) unsupported.push({ claim: 'quote: "' + m[1].slice(0, 80) + '"', why: 'not found word for word in any source' });
  return { draft, full, lint: l, overlap: ov, unsupported, words: checks.words(full).length };
}
function check(draftFile, dir) {
  const a = analyse(readJ(draftFile), pickedPages(dir)); writeJ(draftFile.replace(/\.json$/, '') + '.clean.json', a.draft);
  { const t = String(a.draft.thumb_text || '').replace(/\|/g, ' ').trim(), w = t ? t.split(/\s+/).length : 0, ti = String(a.draft.title || '').toLowerCase();
    if (w < 2 || w > 5 || t.length > 30) a.lint.issues.push('thumb_text must be 2 to 5 words and at most 30 characters (the hook on the banner and video thumbnail, not the title)');
    else if (ti.includes(t.toLowerCase().replace(/[?.!]/g, ''))) a.lint.issues.push('thumb_text repeats the title: make it a hook or a number that adds something'); }
  { const al = String(a.draft.image_alt || '').trim(), kws = [...(a.draft.tags || []), ...(a.draft.about || [])].map((k) => String(k).toLowerCase());
    if (al.length < 30 || al.length > 125) a.lint.issues.push('image_alt must be 30 to 125 characters: what the picture shows plus the main topic (see runbook Image alt text)');
    else if (!/aashish pandey/i.test(al)) a.lint.issues.push('image_alt must end with ", Aashish Pandey blog"');
    else if (!kws.some((k) => al.toLowerCase().includes(k))) a.lint.issues.push('image_alt must name the post topic (one of its tags or about terms)'); }
  console.log(`words: ${a.words}`); console.log(`style: ${a.lint.issues.length ? a.lint.issues.join('; ') : 'ok'} (sentence length spread ${a.lint.sd})`);
  console.log(`copy overlap with sources: ${a.overlap.pct}%  (limit 10%)${a.overlap.flagged.length ? '\n  passages to rewrite in your own words:\n   - ' + a.overlap.flagged.map((s) => s.slice(0, 150)).join('\n   - ') : ''}`);
  console.log(`unsupported numbers/quotes: ${a.unsupported.length ? '\n   - ' + a.unsupported.map((u) => u.claim.slice(0, 100) + ' => ' + u.why).join('\n   - ') : 'none'}`);
  console.log('cleaned draft written to', draftFile.replace(/\.json$/, '') + '.clean.json');
  console.log('RESULT:', !a.lint.issues.length && a.overlap.pct < 10 && !a.unsupported.length ? 'PASS' : a.overlap.pct >= 10 || a.unsupported.length ? 'FIX NEEDED' : 'STYLE NOTES (one rewrite pass advised)');
}
// fact lock for the humanize pass: the rewrite may change the voice only. Numbers, links, quoted words, names in the claims and the fixed fields must come out the same.
function humanize(beforeFile, afterFile) {
  const b = readJ(beforeFile), a = readJ(afterFile), txt = (d) => [d.tldr, d.body_markdown, ...(d.faq || []).map((f) => f.q + ' ' + f.a)].join('\n\n'), tb = txt(b), ta = txt(a), bad = [];
  const setOf = (t, re) => new Set((t.match(re) || []).map((x) => x.replace(/,/g, '').toLowerCase()));
  const lost = (re, label) => { const x = setOf(tb, re), y = setOf(ta, re); [...x].filter((v) => !y.has(v)).forEach((v) => bad.push('lost ' + label + ': ' + v)); [...y].filter((v) => !x.has(v)).forEach((v) => bad.push('new ' + label + ': ' + v)); };
  lost(/\d[\d,]*(?:\.\d+)?%?/g, 'number'); lost(/https?:\/\/[^\s)\]]+/g, 'link'); lost(/"[^"\n]{3,400}"/g, 'quote');
  const caps = (t) => (t.replace(/(^|[.!?]\s+|\n)[A-Z][a-z]+/g, '$1').match(/\b[A-Z][A-Za-z0-9]+(?:\s[A-Z][A-Za-z0-9]+)*\b/g) || []);
  const cb = new Set(caps(tb)), ca = new Set(caps(ta)); [...cb].filter((v) => !ca.has(v)).forEach((v) => bad.push('name no longer appears: ' + v)); [...ca].filter((v) => !cb.has(v)).forEach((v) => bad.push('new name: ' + v));
  ['title', 'slug', 'seo_title', 'seo_description', 'claims'].forEach((k) => { if (JSON.stringify(b[k]) !== JSON.stringify(a[k])) bad.push('changed field: ' + k + ' (allowed only when every claim stays accurate)'); });
  console.log(bad.length ? 'FACTS CHANGED, check each line is deliberate and still true:\n  - ' + bad.join('\n  - ') : 'FACTS LOCKED: numbers, links, quotes, names and fixed fields are the same');
}
// a free-licence photo from photo.js: copy it into assets/blog and describe it. The photo is shown in the banner and as a captioned figure near the top of the post.
function usePhoto(file, slug) {
  if (!file) return null; const j = readJ(file, null), jpg = file.replace(/\.json$/, '.jpg'); if (!j || !fs.existsSync(jpg)) throw new Error('--photo needs the .json and .jpg that photo.js fetch wrote');
  const f = `${slug}-photo.jpg`; fs.mkdirSync(path.join(ROOT, 'assets', 'blog'), { recursive: true }); fs.copyFileSync(jpg, path.join(ROOT, 'assets', 'blog', f));
  return { src: '/assets/blog/' + f, credit: j.credit, license: j.license, licenseUrl: j.licenseUrl, artist: j.artist, page: j.page, title: j.title };
}
function addFigure(body, photo, caption) {
  const cap = `${String(caption || '').replace(/["\n]/g, ' ').trim().replace(/\.$/, '')}. ${photo.credit}`.replace(/^\. /, ''), fig = `![${String(caption || 'Photo').replace(/[\[\]\n]/g, ' ').slice(0, 140)}](${photo.src} "${cap}")`;
  const m = /^##\s/m.exec(body); return m ? body.slice(0, m.index) + fig + '\n\n' + body.slice(m.index) : body.replace(/\n\n/, '\n\n' + fig + '\n\n');
}

// redraw the cover and thumbnail of existing posts in the current banner style: desk.js rebanner [slug] (no slug = every post file)
async function rebanner(slug) {
  const graphics = require('./graphics'), slugs = slug ? [slug] : fs.readdirSync(CONTENT).filter((f) => f.endsWith('.json') && !['calendar.json', 'state.json', 'learn.json'].includes(f)).map((f) => f.replace(/\.json$/, ''));
  for (const sl of slugs) {
    const p = readJ(path.join(CONTENT, sl + '.json'), null); if (!p || !p.title) continue;
    const x = p.extra || {}, th = x.thumb || {}, variant = arg('variant') || th.variant || '', ph = x.photo && x.photo.src ? { file: x.photo.src.slice(1), credit: x.photo.credit } : undefined;
    const seo = p.seo || {}, hook = String(th.text || '').replace(/\|/g, ' '), alt = (p.cover && p.cover.alt) || `${seo.title || p.title}: ${hook}. ${th.sub || ''}`.replace(/\s+/g, ' ').trim().slice(0, 125), meta = { title: seo.title || p.title, alt, description: seo.description || p.excerpt, keywords: [...(p.tags || []), ...(x.about || [])], url: SITE + '/blog/' + sl };
    const imgs = await graphics.makeImages({ slug: sl, title: p.title, category: p.category, tags: p.tags, kind: x.kind || 'news', thumb_text: th.text, image_headline: th.headline, banner_tag: th.tag, banner_sub: th.sub, banner_variant: variant, photo: ph, meta });
    if (arg('variant')) { p.extra = { ...x, thumb: { ...th, variant: variant === 'paper' ? undefined : variant } }; }
    for (const im of imgs) if (im.role === 'cover' || im.role === 'thumb') fs.writeFileSync(path.join(ROOT, 'assets', 'blog', `${sl}-${im.role}.jpg`), im.buf);
    p.cover = { ...(p.cover || {}), src: `/assets/blog/${sl}-cover.jpg`, alt: meta.alt }; writeJ(path.join(CONTENT, sl + '.json'), p);
    console.log('banner redrawn:', sl);
  }
}
// add or change the photo on a post that already exists: desk.js rephoto <slug> --photo <photo.json> --caption "who, where" [--thumb-text "hook words"]
async function rephoto(slug) {
  const f = path.join(CONTENT, slug + '.json'), p = readJ(f, null); if (!p) throw new Error('no such post file: ' + f);
  const photo = usePhoto(arg('photo'), slug), caption = arg('caption') || '', th = p.extra && p.extra.thumb || {};
  const graphics = require('./graphics'), imgs = await graphics.makeImages({ slug, title: p.title, category: p.category, tags: p.tags, kind: (p.extra || {}).kind || 'news', thumb_text: arg('thumb-text') || th.text, banner_variant: th.variant, image_headline: th.headline, photo: { file: photo.src.slice(1), credit: photo.credit } });
  for (const im of imgs) if (im.role !== 'proscons') fs.writeFileSync(path.join(ROOT, 'assets', 'blog', `${slug}-${im.role}.jpg`), im.buf);
  let body = p.body.replace(/\n*!\[[^\]]*\]\(\/assets\/blog\/[^)\s]*-photo\.jpg[^)]*\)\n*/g, '\n\n');
  const quick = /^(>[^\n]*\n)+/.exec(body); const head = quick ? quick[0] : '', rest = quick ? body.slice(head.length) : body;
  body = head + addFigure(rest.replace(/^\n+/, '\n\n'), photo, caption).replace(/^\n+/, '\n');
  body = body.replace(/^\d+\. \[[^\]]*\]\(https:\/\/commons\.wikimedia\.org[^\n]*\n?/gm, '');
  body = body.replace(/\n*$/, '\n') + `${(body.match(/^\d+\. /gm) || []).length + 1}. [${photo.title}](${photo.page}), ${photo.credit.replace(/^Photo: /, 'photo by ')}\n`;
  if (false) body = body.replace(/\n*$/, '\n') + `${(body.match(/^\d+\. /gm) || []).length + 1}. [${photo.title}](${photo.page}), ${photo.credit.replace(/^Photo: /, 'photo by ')}\n`;
  p.body = body; p.updated = Date.now(); p.extra = { ...(p.extra || {}), photo }; p.cover = { src: `/assets/blog/${slug}-cover.jpg`, alt: p.cover && p.cover.alt || p.title };
  const r = require(path.join(ROOT, 'api/_site/md')).render(body, { noWords: false }); p.words = r.words; writeJ(f, p); console.log('photo added to', f, '\n' + photo.credit);
}
async function build(draftFile, dir) {
  const kind = arg('kind') || 'news', at = arg('at'), pages = pickedPages(dir), a = analyse(readJ(draftFile), pages), d = a.draft;
  if (a.overlap.pct >= 10) throw new Error(`copy overlap is ${a.overlap.pct}%, rewrite first`);
  if (a.unsupported.length) throw new Error('unsupported numbers or quotes remain, fix first');
  const div = checks.diversity(pages, kind, process.argv.indexOf('--trade') > -1); if (!div.ok && process.argv.indexOf('--allow-thin-sources') < 0) throw new Error('sources are not enough: ' + div.problems.join('; '));
  const slug = slugify(d.slug || d.title), publishAt = at === 'now' || !at ? Date.now() : Date.parse(at);
  if (!Number.isFinite(publishAt)) throw new Error('--at must be an ISO time or "now"');
  if (fs.existsSync(path.join(CONTENT, slug + '.json')) && process.argv.indexOf('--overwrite') < 0) throw new Error('content/blog/' + slug + '.json exists (use --overwrite to replace)');
  const graphics = require('./graphics'); fs.mkdirSync(path.join(ROOT, 'assets', 'blog'), { recursive: true });
  const photo = usePhoto(arg('photo'), slug), imgs = await graphics.makeImages({ ...d, kind, photo: photo && { file: photo.src.slice(1), credit: photo.credit }, meta: { title: d.seo_title || d.title, alt: d.image_alt, description: d.seo_description, keywords: [...(d.tags || []), ...(d.about || [])], url: SITE + '/blog/' + slug } }), ref = {};
  for (const im of imgs) { const f = `${slug}-${im.role}.jpg`; fs.writeFileSync(path.join(ROOT, 'assets', 'blog', f), im.buf); ref[im.role] = { src: '/assets/blog/' + f, alt: (im.role === 'cover' ? d.image_alt : im.role === 'thumb' ? d.image_alt + ' (video thumbnail)' : `Pros and cons of ${d.product || d.title} at a glance`).slice(0, 125) }; }
  let body = d.body_markdown;
  if (ref.proscons) { const fig = `![${ref.proscons.alt}](${ref.proscons.src} "Pros and cons at a glance")`, m = /^##\s+(pros|the pros|what works)/im.exec(body); body = m ? body.slice(0, m.index) + fig + '\n\n' + body.slice(m.index) : body.replace(/\n\n/, '\n\n' + fig + '\n\n'); }
  if (photo) body = addFigure(body, photo, d.photo_caption || d.image_alt);
  const cite = pages.map((p, i) => `${i + 1}. [${(p.title || p.meta.outlet).replace(/\s*[|\-–—:]\s*[^|\-–—:]{2,40}$/, '').slice(0, 110)}](${p.url}), ${p.meta.outlet}`);
  const full = `> **Quick answer.** ${d.tldr}\n\n${body.trim()}\n\n## Frequently asked questions\n\n${d.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}\n\n## Sources\n\n${cite.join('\n')}${photo ? `\n${cite.length + 1}. [${photo.title}](${photo.page}), ${photo.credit.replace(/^Photo: /, 'photo by ')}` : ''}\n`;
  const md = require(path.join(ROOT, 'api/_site/md')), r = md.render(full, { noWords: false });
  const post = { title: d.title.slice(0, 120), slug, excerpt: d.excerpt.slice(0, 300), body: full, cover: { src: ref.cover.src, alt: ref.cover.alt }, category: d.category, tags: d.tags.slice(0, 8), publishAt, updated: Date.now(), words: r.words, mins: Math.max(1, Math.round(r.words / 200)),
    seo: { title: d.seo_title.slice(0, 70), description: d.seo_description.slice(0, 180), ogImage: ref.cover.src }, extra: { topic: d.topic, faq: d.faq, sources: pages.map((p) => ({ url: p.url, title: (p.title || '').slice(0, 200), outlet: p.meta.outlet })), kind, about: d.about, auto: true, thumb: { text: d.thumb_text, headline: d.image_headline, tag: d.banner_tag, sub: d.banner_sub, ...(['bold', 'clean'].includes(d.banner_variant) ? { variant: d.banner_variant } : {}) }, ...(photo ? { photo } : {}) } };
  writeJ(path.join(CONTENT, slug + '.json'), post);
  const report = { sources: `${div.count} pages from ${div.outlets} outlets (viewpoints: ${div.leans.split('').map((c) => ({ L: 'left', C: 'centre', R: 'right' }[c])).join(', ') || 'none'}${div.primary ? ', plus a primary source' : ''}${div.nonUs ? ', non-US included' : ''})`, overlap: `${a.overlap.pct}% against its sources`, words: r.words, notes: a.lint.issues };
  const emailFile = arg('email');
  if (emailFile) fs.writeFileSync(emailFile, emailHtml(post, r.html, report, kind, publishAt));
  console.log(JSON.stringify({ file: `content/blog/${slug}.json`, url: `${SITE}/blog/${slug}`, title: post.title, publishAt: new Date(publishAt).toISOString(), goesLive: when(publishAt), images: Object.values(ref).map((x) => x.src), report }, null, 1));
}
function emailHtml(p, html, rep, kind, at) {
  const b = kind === 'breaking' ? `<b>Breaking news post published just now.</b> To take it down, tell Claude in your project thread: "stop ${esc(p.slug)}".` : `<b>Goes live ${esc(when(at))}.</b> You do not need to do anything. To stop it before then, tell Claude in your project thread: "stop ${esc(p.slug)}". To change it, tell Claude what to change.`;
  const rows = [['Sources', rep.sources], ['Copy overlap', rep.overlap], ['Length', rep.words + ' words']];
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1a1d33;max-width:680px;margin:0 auto">
<p style="color:#6b6f8f;font-size:13px;margin:0 0 6px">Blog desk</p><h1 style="font-size:24px;line-height:1.25;margin:0 0 10px">${esc(p.title)}</h1>
<p style="background:#e8f7ee;border:1px solid #9bd3b0;border-radius:8px;padding:12px 14px">${b}</p>
<table style="border-collapse:collapse;width:100%;font-size:14px;margin:14px 0">${rows.map((x) => `<tr><td style="padding:6px 10px;border:1px solid #e3e5f0;background:#f6f7fb;width:130px"><b>${esc(x[0])}</b></td><td style="padding:6px 10px;border:1px solid #e3e5f0">${esc(x[1])}</td></tr>`).join('')}</table>
${rep.notes.length ? `<p style="font-size:14px"><b>Notes:</b> ${rep.notes.map(esc).join('; ')}</p>` : ''}
<p style="font-size:14px;color:#555a7a">Cover image and the post as it will appear:</p>
<img src="${SITE}${p.cover.src}" alt="" style="width:100%;height:auto;border-radius:10px;margin:0 0 14px"><hr style="border:0;border-top:1px solid #e3e5f0">
${html.replace(/<img /g, '<img style="max-width:100%;height:auto" ').replace(/src="\//g, `src="${SITE}/`).replace(/href="\//g, `href="${SITE}/`)}</div>`;
}

/* ---------- videos: which live posts still need one, and the YouTube fields for each ---------- */
const livePosts = () => fs.readdirSync(CONTENT).filter((n) => /^[a-z0-9-]+\.json$/.test(n) && n !== 'calendar.json' && n !== 'state.json' && n !== 'learn.json').map((n) => readJ(path.join(CONTENT, n))).filter((p) => p && p.slug && p.publishAt <= Date.now());
function videos() {
  const days = Number(arg('days') || 14), need = livePosts().filter((p) => Date.now() - p.publishAt < days * 864e5 && !fs.existsSync(path.join(CONTENT, 'videos', p.slug + '-ig.json'))).sort((a, b) => a.publishAt - b.publishAt);
  console.log(need.length ? `posts live in the last ${days} days that have no video yet (oldest first):` : 'every live post has a video'); need.forEach((p) => console.log(' ', p.slug, '|', (p.extra || {}).kind || '', '|', p.title, p.extra && p.extra.photo ? '| has photo: ' + p.extra.photo.src : ''));
}
// the YouTube upload fields for a post's Short, as markdown: desk.js yt <slug> [--title "..."]
function yt(slug) {
  const p = readJ(path.join(CONTENT, slug + '.json'), null); if (!p) throw new Error('no such post: ' + slug); const v = readJ(path.join(CONTENT, 'videos', slug + '-ig.json'), null) || readJ(path.join(CONTENT, 'videos', slug + '-3d.json'), {}), x = p.extra || {}, url = `${SITE}/blog/${slug}`;
  const title = (arg('title') || (v.yt_title || p.title)).replace(/\s*#shorts$/i, '').slice(0, 90) + ' #Shorts', tags = [...new Set([...(p.tags || []), ...(x.about || []), 'Aashish Pandey'])]; let tl = []; for (const t of tags) if ((tl.join(', ') + ', ' + t).length < 480) tl.push(t);
  const hash = [...new Set((p.tags || []).slice(0, 4).map((t) => '#' + t.replace(/[^A-Za-z0-9]/g, '')).concat(['#Shorts']))].filter((h) => h.length > 2).join(' ');
  const desc = [p.excerpt, '', `Full sources and details: ${url}`, 'More from the blog: https://aashishpandey.com/blog', ...(x.photo ? ['', x.photo.credit + (x.photo.licenseUrl ? ` (${x.photo.licenseUrl})` : '')] : []), '', hash].join('\n');
  console.log(`# YouTube fields: ${p.title}\n\n**Title** (${title.length} chars)\n${title}\n\n**Description**\n${desc}\n\n**Tags** (${tl.join(', ').length} chars)\n${tl.join(', ')}\n\n**Other fields**\n- Visibility: Public (or schedule it)\n- Audience: No, not made for kids\n- Category: ${/news|breaking/.test(x.kind || '') ? 'News & Politics' : 'Science & Technology'}\n- Language: English (India)\n- Altered or synthetic content: Yes (synthetic voice, generated visuals)\n- Comments: allowed; pin a comment with ${url}\n- Captions: upload the .srt as English\n- Thumbnail: upload one of the <slug>-thumbN-youtube.png files (16:9); for Shorts pick the frame or use a -shorts.png\n- Location: India\n\nWhen it is up, send the link in the project thread and Claude embeds it in the post.`);
}

/* ---------- search engines and a glance at the calendar ---------- */
async function ping() {
  const st = readJ(path.join(CONTENT, 'state.json'), { seen: {} }), done = new Set(st.pinged || []), now = Date.now();
  const live = fs.readdirSync(CONTENT).filter((n) => /^[a-z0-9-]+\.json$/.test(n) && n !== 'calendar.json' && n !== 'state.json' && n !== 'learn.json').map((n) => readJ(path.join(CONTENT, n))).filter((p) => p && p.publishAt <= now && !done.has(p.slug));
  if (!live.length) return console.log('nothing new to send');
  const keyFile = fs.readdirSync(ROOT).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)); if (!keyFile) return console.log('no IndexNow key file');
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'aashishpandey.com', key: keyFile.replace('.txt', ''), keyLocation: `${SITE}/${keyFile}`, urlList: live.map((p) => `${SITE}/blog/${p.slug}`).concat([`${SITE}/blog`, `${SITE}/sitemap-posts.xml`]) }) });
  console.log('IndexNow', r.status); if (r.status < 300) { st.pinged = [...done, ...live.map((p) => p.slug)].slice(-200); writeJ(path.join(CONTENT, 'state.json'), st); }
}
function days() {
  const cal = readJ(path.join(CONTENT, 'calendar.json'), { slots: {} });
  Object.keys(cal.slots).sort().forEach((d) => console.log(d, (cal.slots[d].status || 'planned').padEnd(8), (cal.slots[d].kind || '').padEnd(9), cal.slots[d].title));
  const files = fs.readdirSync(CONTENT).filter((n) => /^[a-z0-9-]+\.json$/.test(n) && n !== 'calendar.json' && n !== 'state.json' && n !== 'learn.json');
  const mix = {}; files.map((n) => readJ(path.join(CONTENT, n))).filter((p) => p && p.slug).forEach((p) => { const t = sources.topicOf(p); mix[t] = (mix[t] || 0) + 1; });
  console.log('\ntopic mix of all posts (topic: count, weight):', Object.entries(mix).map(([t, n]) => `${t}: ${n} (+${require('./learn').weightOf(sources.TOPIC_WEIGHT, t)})`).join(', '));
  console.log(`\n${files.length} post file(s):`); files.forEach((n) => { const p = readJ(path.join(CONTENT, n)); console.log(' ', new Date(p.publishAt).toISOString(), p.publishAt > Date.now() ? 'scheduled' : 'live     ', p.slug); });
}

// The share picture (og:image) must be the picture on the page: the cover itself, or its 1200-wide -cover-v2.jpg copy. Exits 1 on any mismatch.
function ogcheck() {
  const bad = fs.readdirSync(CONTENT).filter((n) => /^[a-z0-9-]+\.json$/.test(n) && !['calendar.json', 'state.json', 'learn.json'].includes(n)).map((n) => readJ(path.join(CONTENT, n))).filter((p) => p && p.slug).map((p) => {
    const cover = p.cover && p.cover.src, og = p.seo && p.seo.ogImage, ok = [cover, cover && cover.replace(/-cover-hd\.jpg$/, '-cover-v2.jpg')];
    return !og ? p.slug + ': no seo.ogImage' : !ok.includes(og) ? `${p.slug}: og image ${og} is not the cover ${cover}` : !fs.existsSync(path.join(ROOT, og)) ? `${p.slug}: ${og} does not exist` : '';
  }).filter(Boolean);
  console.log(bad.length ? 'OG IMAGE MISMATCH\n' + bad.join('\n') : 'og image = cover on every post: PASS'); if (bad.length) process.exit(1);
}

// Every post needs its OWN single-idea cover (Aashish's unique-banner rule, 2026-11-16 and 2026-11-27). Fails when a post still has the D2 build cover or when two posts use the same picture
// (same path, or same pixels: JPEG metadata segments are stripped before hashing, so a copy with other EXIF still matches).
function uniquecheck() {
  const pix = (f) => { const b = fs.readFileSync(path.join(ROOT, f)); let i = 2; const keep = [b.subarray(0, 2)]; while (i < b.length && b[i] === 0xff && b[i + 1] !== 0xda) { const n = b.readUInt16BE(i + 2); if (!(b[i + 1] >= 0xe0 && b[i + 1] <= 0xef) && b[i + 1] !== 0xfe) keep.push(b.subarray(i, i + 2 + n)); i += 2 + n; } keep.push(b.subarray(i)); return require('crypto').createHash('sha1').update(Buffer.concat(keep)).digest('hex'); };
  const posts = fs.readdirSync(CONTENT).filter((n) => /^[a-z0-9-]+\.json$/.test(n) && !['calendar.json', 'state.json', 'learn.json'].includes(n)).map((n) => readJ(path.join(CONTENT, n))).filter((p) => p && p.slug);
  const bad = [], seen = {};
  for (const p of posts) {
    const cover = p.cover && p.cover.src, imgs = [cover, ...[...(p.body || '').matchAll(/\((\/assets\/blog\/[^\s)]+-art-[^\s)]+\.jpg)/g)].map((m) => m[1])].filter(Boolean);
    if (!/-cover-(hd|v2)\.jpg$/.test(cover || '')) bad.push(`${p.slug}: cover ${cover} is the D2 build cover, make its own cover-v2 (art.js) before publishing`);
    for (const f of imgs) { if (!fs.existsSync(path.join(ROOT, f))) { bad.push(`${p.slug}: ${f} does not exist`); continue; } const k = pix(f); if (seen[k] && seen[k][0] !== p.slug) bad.push(`${p.slug}: ${f} is the same picture as ${seen[k][1]} (${seen[k][0]})`); else seen[k] = [p.slug, f]; }
  }
  console.log(bad.length ? 'DUPLICATE OR MISSING BANNER ART\n' + bad.join('\n') : `every post has its own cover and art (${posts.length} posts): PASS`); if (bad.length) process.exit(1);
}

const cmd = process.argv[2], a1 = process.argv[3], a2 = process.argv[4];
const run = { feeds, og: ogcheck, unique: uniquecheck, fetch: () => fetchPages(a1, process.argv.slice(4).filter((x) => !x.startsWith('--'))), pick: () => pick(a1, a2), check: () => check(a1, a2), humanize: () => humanize(a1, a2), build: () => build(a1, a2), rebanner: () => rebanner(a1), rephoto: () => rephoto(a1), videos, yt: () => yt(a1), ping, days, exp: () => { const e = require('./exp'); return a1 === 'start' ? e.start(a2, process.argv[5], process.argv[6], arg('why')) : a1 === 'review' ? e.review() : a1 === 'keep' ? e.close(a2, 'kept') : a1 === 'revert' ? e.close(a2, 'reverted') : Promise.reject(new Error('exp start|review|keep|revert')); }, learn: () => require('./learn').learn(process.argv.includes('--force')), next: () => require('./learn').next() };
if (!run[cmd]) { console.error('usage: desk.js feeds | fetch <dir> <urls> | pick <dir> <kind> | check <draft> <dir> | humanize <before> <after> | build <draft> <dir> --kind K --at T | ping | days'); process.exit(2); }
Promise.resolve(run[cmd]()).then(() => process.exit(0), (e) => { console.error('desk:', e.message); process.exit(1); });

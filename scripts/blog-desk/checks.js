// Checks that run in code, not in a model: reading source pages, picking a spread of sources, copy overlap, and the "does this read like a person" pass.
const { outletOf } = require('./sources');

const UA = 'Mozilla/5.0 (compatible; AashishPandeyBlogDesk/1.0; +https://aashishpandey.com)';
const safeUrl = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && !/^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(x.hostname) && !x.hostname.endsWith('.internal') && !x.username ? x.href : ''; } catch (e) { return ''; } };
const strip = (html) => String(html || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<nav[\s\S]*?<\/nav>|<footer[\s\S]*?<\/footer>|<aside[\s\S]*?<\/aside>|<!--[\s\S]*?-->/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/\s+/g, ' ').trim();
const titleOf = (html) => { const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html || ''); return m ? strip(m[1]).slice(0, 200) : ''; };

async function fetchPage(url, ms) {
  const u = safeUrl(url); if (!u) return null;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms || 12000);
  try {
    const r = await fetch(u, { headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml' }, redirect: 'follow', signal: ctl.signal });
    if (!r.ok || !/html|text/i.test(r.headers.get('content-type') || 'text/html')) return null;
    const html = (await r.text()).slice(0, 900000), text = strip(html);
    if (text.length < 400) return null;   // blocked, paywalled or empty
    return { url: u, finalUrl: r.url || u, title: titleOf(html), text: text.slice(0, 60000) };
  } catch (e) { return null; } finally { clearTimeout(t); }
}

// choose up to `max` of the fetched pages with a spread: each lean group, a non-US outlet, a primary source, at most 2 per outlet
function pickSources(pages, max) {
  max = max || 8; const chosen = [], per = {}, has = (p) => chosen.includes(p);
  const add = (p) => { if (!p || has(p) || chosen.length >= max) return; const k = p.meta.outlet; if ((per[k] || 0) >= 2) return; per[k] = (per[k] || 0) + 1; chosen.push(p); };
  ['L', 'C', 'R'].forEach((g) => add(pages.find((p) => p.meta.lean === g)));
  add(pages.find((p) => p.meta.region && p.meta.region !== 'US' && !has(p) && p.meta.lean));
  add(pages.find((p) => p.meta.region === 'IN' && !has(p)));
  pages.filter((p) => p.meta.primary).slice(0, 2).forEach(add);
  pages.forEach(add);
  return chosen;
}
function diversity(sources, kind, trade) {
  const outlets = new Set(sources.map((s) => s.meta.outlet)), leans = new Set(sources.map((s) => s.meta.lean).filter(Boolean)), primary = sources.some((s) => s.meta.primary), nonUs = sources.some((s) => s.meta.region && s.meta.region !== 'US');
  const need = kind === 'breaking' ? { n: 3, o: 2, l: 1 } : { n: 5, o: 3, l: kind === 'review' ? 1 : 2 };
  if (trade) { need.n = 4; need.o = 3; need.l = 0; }   // technical, security or developer-tool topics only trade outlets cover: official source + 3 independent outlets, no political spread
  const problems = [];
  if (sources.length < need.n) problems.push(`only ${sources.length} readable sources (need ${need.n})`);
  if (outlets.size < need.o) problems.push(`only ${outlets.size} different outlets (need ${need.o})`);
  if (leans.size < need.l) problems.push(`viewpoint spread too narrow (${[...leans].join('/') || 'none'})`);
  if ((kind === 'review' || trade) && !primary) problems.push('no primary source (the maker\'s own page, a paper or a filing)');
  return { ok: !problems.length, problems, outlets: outlets.size, leans: [...leans].sort().join(''), primary, nonUs, count: sources.length };
}

/* ---------- copy overlap ---------- */
const words = (s) => String(s).toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(Boolean);
const N = 8;
// share of the article's 8-word runs that also appear in a source, ignoring text inside quotation marks (a short quote is allowed)
function overlap(article, sourceTexts) {
  const noQuotes = String(article).replace(/"[^"\n]{3,300}"/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'), w = words(noQuotes);
  if (w.length < N + 5) return { pct: 0, worst: null, flagged: [] };
  const key = (a, i) => a.slice(i, i + N).join(' '), union = new Set(); let worst = { pct: 0, i: -1 };
  const grams = []; for (let i = 0; i + N <= w.length; i++) grams.push(key(w, i));
  sourceTexts.forEach((t, si) => {
    const sw = words(t), set = new Set(); for (let i = 0; i + N <= sw.length; i++) set.add(key(sw, i));
    let h = 0; grams.forEach((g) => { if (set.has(g)) { h++; union.add(g); } });
    const p = (h / grams.length) * 100; if (p > worst.pct) worst = { pct: p, i: si };
  });
  const covered = new Array(w.length).fill(false); grams.forEach((g, gi) => { if (union.has(g)) for (let k = 0; k < N; k++) covered[gi + k] = true; });
  const flagged = noQuotes.split(/(?<=[.!?])\s+|\n+/).filter((sn) => { const sw = words(sn); if (sw.length < N) return false; let h = 0, n = 0; for (let i = 0; i + N <= sw.length; i++) { n++; if (union.has(key(sw, i))) h++; } return n && h / n >= 0.3; }).slice(0, 8);
  return { pct: Math.round((covered.filter(Boolean).length / w.length) * 1000) / 10, worst: worst.i, flagged };
}
async function copyscape(text) {
  const u = process.env.COPYSCAPE_USER, k = process.env.COPYSCAPE_KEY; if (!u || !k) return null;
  try {
    const r = await fetch(`https://www.copyscape.com/api/?u=${encodeURIComponent(u)}&k=${encodeURIComponent(k)}&o=csearch&e=UTF-8&c=3&f=json`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 't=' + encodeURIComponent(text.slice(0, 30000)) });
    const j = await r.json(); if (j.error) throw new Error(j.error);
    const total = Math.max(1, (j.querywords || words(text).length)), top = (j.result || []).reduce((m, x) => Math.max(m, Number(x.percentmatched) || 0), 0);
    return { pct: top, count: (j.result || []).length, url: top ? ((j.result || [])[0] || {}).url : '' };
  } catch (e) { console.error('copyscape failed:', e.message); return { error: e.message }; }
}

/* ---------- human-sounding text ---------- */
const BANNED = ['delve', 'tapestry', 'in today\'s fast-paced', 'in the ever-evolving', 'ever-changing landscape', 'game-changer', 'game changer', 'revolutionize', 'unlock the power', 'it\'s worth noting', 'it is worth noting', 'in conclusion', 'in summary,', 'navigate the complexities', 'a testament to', 'seamless', 'cutting-edge', 'embark on', 'dive into', 'dive deep', 'landscape of', 'harness the', 'at the end of the day', 'stands as a', 'rich tapestry', 'paradigm shift', 'moreover,', 'furthermore,', 'as an ai', 'i hope this helps', 'leverage', 'robust'];
function scrub(t) {
  return String(t)
    .replace(/[​-‏‪-‮⁠-⁤﻿­᠎]/g, '')       // invisible characters some tools leave behind
    .replace(/[     ]/g, ' ')
    .replace(/(\d)\s?[–—]\s?(\d)/g, '$1 to $2')
    .replace(/\s?[—–]\s?/g, ', ')                                         // dashes used as breaks read as machine-made
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...')
    .replace(/,\s*,/g, ',').replace(/[ \t]+\n/g, '\n').replace(/[ ]{2,}/g, ' ');
}
// Built-in humanizer rules: the pattern tables from the humanizer, humanize-writing and writing-enforcer skills (all MIT), boiled down to what a regex can see.
// They run on every `desk.js check`, so the pass happens even in a session where the skills are not installed. Rules in prose: docs/humanize-rules.md.
const TELLS = [
  [/\b(?:it'?s|it is|this is|that'?s) not (?:just |only |about )?[^.!?\n]{2,60}?[,;:] ?(?:it'?s|it is|this is|that'?s|but) (?:about )?/i, 'contrast frame ("it\'s not X, it\'s Y"): say the second half plainly'],
  [/\b(?:not just|not only|more than just) [^.!?\n]{2,50}, (?:but|it)\b/i, 'contrast frame ("not just X, but Y")'],
  [/(?:^|[.!?]\s+)(?:the (?:result|catch|upshot|kicker|problem|answer|takeaway)|why (?:does|should) (?:it|this|that) matter|so what)\? /i, 'self-answered question: state the answer as a sentence'],
  [/\b(?:here'?s the thing|let'?s (?:dive|break|unpack|explore)|let me explain|in this (?:article|post|guide)|buckle up|without further ado)\b/i, 'announcing the text: start with what follows it'],
  [/\b(?:in today'?s (?:world|digital|fast)|rest assured|i hope this (?:finds|helps)|feel free to|stay tuned|exciting times|only time will tell|the future (?:looks|is) bright|watch this space)\b/i, 'stock opener or closer: cut'],
  [/\b(?:i know (?:this|it) (?:may|might|can) be|we truly appreciate|your patience and understanding)\b/i, 'pre-emptive empathy: cut'],
  [/, (?:so you can (?:focus|get back|spend)|which means (?:less|more|fewer) |helping (?:teams|you|users|businesses) |allowing (?:teams|you|users) to )/i, 'payoff clause tacked on a fact: keep the fact, cut the tail'],
  [/\b(?:pivotal|multifaceted|vibrant|testament|plays? a (?:key|vital|crucial|pivotal) role|marks a (?:significant|major|new) (?:shift|milestone|moment)|stark reminder|serves as a|stands as a|reshap(?:e|es|ing) the (?:future|landscape)|foster(?:s|ing)?|empower(?:s|ing)?|streamlin(?:e|es|ing)|elevat(?:e|es|ing)|navigat(?:e|es|ing) the)\b/i, 'stock AI word or inflated significance: say the plain fact'],
  [/\b(?:experts (?:agree|say|warn)|studies (?:show|suggest)|many (?:businesses|people|users) (?:find|say))\b/i, 'vague authority: name who says it or cut the claim'],
  [/\b(?:may|might|could) (?:potentially|possibly|perhaps)\b/i, 'stacked qualifiers: keep one'],
  // added from humanizer v4.0.0 (blader/humanizer, MIT): sections 2, 3, 4, 5, 12, 15, 16, 18
  [/\b(?:that'?s|that is) the real (?:win|story|point)\b|\b(?:read that again|let that sink in|that distinction matters)\b/i, 'one-line closer: cut it or add a new fact'],
  [/\b(?:the real question is|at its core|what really matters|the heart of the matter|the deeper issue)\b/i, 'saying that sounds deep: state the specific claim'],
  [/\b(?:the (?:hard|new|slow|tricky|interesting|important) part is|the part (?:that|worth) )|(?:^|[.!?]\s+)(?:honestly|look)[?,.] /i, 'staged run-up: name the thing or state the point'],
  [/\b(?:i'?m not saying|to be clear|don'?t get me wrong|this is not to say|a tempting approach|one might be tempted|you might think)\b|\bthis isn'?t (?:mainly |really )?about\b/i, 'arguing with no one: state the claim, drop the defence'],
  [/\b(?:delve[sd]?|tapestry|underscor(?:e|es|ed|ing)|showcas(?:e|es|ed|ing)|meticulous(?:ly)?|intricat(?:e|ies)|garner(?:s|ed)?|bolster(?:s|ed)?|interplay|enduring)\b/i, 'stock AI word: say the plain fact'],
  [/, (?:highlighting|underscoring|emphasi[sz]ing|showcasing|symboli[sz]ing|cultivating|fostering|reflecting (?:a|the|its|their)) /i, 'shallow -ing phrase tacked on a fact: keep the fact, cut the tail'],
  [/\b(?:nestled|breathtaking|must-visit|renowned|groundbreaking|stunning|boasts)\b|\b(?:serves|stands|functions|operates) as an?\b/i, 'sales language or "serves as": use is, are, has'],
  [/[\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF\u3164]|[\u00A0\u2000-\u200A\u202F\u205F\u3000]/, 'invisible or exotic space character in the text: retype it with a normal space or remove it']
];
function lint(text) {
  const plain = String(text).replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#>*_`|]/g, ' '), low = plain.toLowerCase(), issues = [];
  BANNED.forEach((b) => { if (low.includes(b)) issues.push(`avoid "${b.trim()}"`); });
  const unquoted = plain.replace(/"[^"\n]{3,400}"/g, ' ');   // quoted words stay as the source said them
  TELLS.forEach(([re, why]) => { const m = re.exec(unquoted); if (m) issues.push(`${why}: "${m[0].trim().slice(0, 60)}"`); });
  const bold = (String(text).match(/^\s*(?:[-*]|\d+\.)?\s*\*\*[^*\n]{2,60}\*\*[.:]?\s/gm) || []).length; if (bold > 4) issues.push('bold run-in labels on lists or paragraphs; fold the point into the sentence');
  const sents = plain.split(/(?<=[.!?])\s+/).map((s) => words(s).length).filter((n) => n > 2), mean = sents.reduce((a, b) => a + b, 0) / (sents.length || 1);
  const sd = Math.sqrt(sents.reduce((a, b) => a + (b - mean) ** 2, 0) / (sents.length || 1));
  if (sents.length > 8 && sd < 5.5) issues.push('sentences are all about the same length; mix short and long ones');
  if (sents.length > 8 && !/\b(i'd|i'm|i've|don't|doesn't|isn't|it's|that's|can't|won't|you'll|we're|they're|here's)\b/i.test(plain)) issues.push('use everyday contractions (it\'s, don\'t, I\'d)');
  const lists = (String(text).match(/^\s*[-*]\s/gm) || []).length; if (lists > 18) issues.push('too many bullet points; write more of it as sentences');
  const colonHeads = (String(text).match(/^#{2,3}\s.*:\s/gm) || []).length; if (colonHeads > 2) issues.push('headings with colons everywhere look templated');
  return { issues, sd: Math.round(sd * 10) / 10, sentences: sents.length };
}
module.exports = { fetchPage, pickSources, diversity, overlap, copyscape, scrub, lint, outletOf, words, strip, safeUrl };

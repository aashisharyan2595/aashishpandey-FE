/* Site header and footer behaviour: search (Cmd/Ctrl+K, "/"), menu pictures that load on first hover, and the footer lists that fold up on phones.
   Everything is read from the header and footer already on the page, so a menu edit in scripts/chrome.cjs shows up in search too. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var txt = function (el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); };

  /* The page runtime may rebuild the body after this script runs, so everything below listens on the document
     (or is applied again when new nodes appear) instead of binding to elements once. */

  /* ---------- menu pictures: fetched the first time a menu is touched ---------- */
  var loadPics = function (e) {
    var dd = e.target.closest && e.target.closest('.ap-dd--mega'); if (!dd) return;
    dd.querySelectorAll('img[data-src]').forEach(function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); });
  };
  ['mouseover', 'focusin', 'touchstart'].forEach(function (ev) { d.addEventListener(ev, loadPics, { passive: true, capture: true }); });

  /* ---------- footer: lists fold up on phones, always open on larger screens ---------- */
  var mq = window.matchMedia('(max-width:620px)'), applied = null;
  // Applies the current screen size to the lists. The size is re-read on load, resize, page show, tab focus and shortly after
  // start, because a page opened in a background tab or a window that is still resizing can report the wrong size at first.
  // A person's own open or close on a phone is kept: lists are only reset when the screen size class changes.
  function sync() {
    var small = window.innerWidth <= 620 || mq.matches, changed = small !== applied;
    d.querySelectorAll('.ap-foot__col').forEach(function (c) {
      if (changed || !c.hasAttribute('data-f')) { c.open = !small; c.setAttribute('data-f', '1'); }
    });
    applied = small;
  }
  sync();
  if (window.MutationObserver) {
    var mo = new MutationObserver(sync);
    mo.observe(d.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 8000);
  }
  ['load', 'resize', 'pageshow', 'orientationchange'].forEach(function (ev) { window.addEventListener(ev, sync); });
  d.addEventListener('visibilitychange', sync);
  [300, 1500, 4000].forEach(function (ms) { setTimeout(sync, ms); });
  if (mq.addEventListener) mq.addEventListener('change', sync); else if (mq.addListener) mq.addListener(sync);
  d.addEventListener('click', function (e) { var s = e.target.closest && e.target.closest('.ap-foot__col > summary'); if (s && window.innerWidth > 620) e.preventDefault(); });

  /* ---------- search ---------- */
  var index = null;
  function build() {
    var out = [], seen = {};
    var add = function (o) { var k = o.href + '|' + o.t; if (!o.href || !o.t || seen[k]) return; seen[k] = 1; out.push(o); };
    d.querySelectorAll('.ap-nav__pill > a').forEach(function (a) { var h = a.getAttribute('href'); add({ t: txt(a), href: h, d: h === '/blog' ? 'Notes on delivery, Shopify and tools' : 'Who I am, client sites and career', g: 'Pages' }); });
    d.querySelectorAll('.ap-dd--mega').forEach(function (dd) {
      var mb = dd.querySelector('.ap-dd__btn').cloneNode(true), tg = mb.querySelector('.ap-dd__tag'); if (tg) tg.remove(); var menu = txt(mb);
      var feat = dd.querySelector('.ap-mega__feat');
      if (feat) add({ t: txt(feat.querySelector('.ap-mega__ft')).replace(/Interactive$/, '').trim(), href: feat.getAttribute('href'), d: txt(feat.querySelector('.ap-mega__fd')), g: menu });
      dd.querySelectorAll('.ap-mega__g').forEach(function (g) {
        var h = txt(g.querySelector('.ap-mega__h, .ap-tg__h span'));
        g.querySelectorAll('.ap-mega__it').forEach(function (a) {
          var t = a.querySelector('.ap-mega__t').cloneNode(true), b = t.querySelector('.ap-mega__b'); if (b) b.remove();
          add({ t: txt(t), href: a.getAttribute('href'), d: txt(a.querySelector('.ap-mega__d')), g: menu, k: h, x: a.target === '_blank', dl: a.hasAttribute('download'), a: a.getAttribute('data-sk') || '' });
        });
      });
    });
    d.querySelectorAll('.ap-foot__links a').forEach(function (a) { var h = a.getAttribute('href') || ''; if (/^\/(newsletter|how-this-site|contact|$)|^mailto:|bookings\.cloud|wa\.me|linkedin|Resume/.test(h)) add({ t: txt(a), href: h, d: 'More ways to reach me', g: 'Pages', x: a.target === '_blank', dl: a.hasAttribute('download') }); });
    d.querySelectorAll('.ap-foot__legal a').forEach(function (a) { add({ t: txt(a), href: a.getAttribute('href'), d: 'Legal', g: 'Pages' }); });
    return out;
  }
  var SUGGEST = ['/portfolio', '/case-studies', '/services', '/tools', '/contact', '/tools/resume-maker'];

  var pal, input, list, opener, items = [], sel = 0;
  function make() {
    pal = d.createElement('div'); pal.className = 'ap-pal'; pal.hidden = true;
    pal.innerHTML = '<div class="ap-pal__box" role="dialog" aria-modal="true" aria-label="Search the site">'
      + '<div class="ap-pal__in"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>'
      + '<input type="search" placeholder="Search pages and tools" aria-label="Search pages and tools" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="ap-pal-list">'
      + '<button type="button" class="ap-pal__x" aria-label="Close search">Esc</button></div>'
      + '<div class="ap-pal__list" id="ap-pal-list" role="listbox"></div>'
      + '<div class="ap-pal__foot" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div></div>';
    d.body.appendChild(pal);
    input = pal.querySelector('input'); list = pal.querySelector('.ap-pal__list');
    pal.addEventListener('mousedown', function (e) { if (e.target === pal) close(); });
    pal.querySelector('.ap-pal__x').addEventListener('click', close);
    input.addEventListener('input', render);
    input.addEventListener('keydown', key);
    list.addEventListener('mousemove', function (e) { var a = e.target.closest && e.target.closest('.ap-pal__it'); if (a) pick(+a.getAttribute('data-i'), false); });
    list.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.ap-pal__it'); if (!a) return; e.preventDefault(); go(+a.getAttribute('data-i')); });
  }
  /* ---------- matching ----------
     A tool is found by its name, by the other names listed for it in scripts/tool-search.json (they arrive here as data-sk on its menu link),
     or by its short description, in that order of weight. Typos are forgiven (one slip in a short word, two in a long one), a run-together word
     such as "timezone" matches "time zone", and every word typed has to match something. Used by this search box and by the /tools page. */
  var norm = function (v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  var STOP = ' a an the my me i we to for of and or in on with how do can what is online free tool tools make create get best want need would like please way some into from that this just quickly easily make ';
  var words = function (v) { // typed text as words, without filler such as "free" or "my" (unless that leaves nothing)
    var all = norm(v).split(' ').filter(Boolean), keep = all.filter(function (w) { return STOP.indexOf(' ' + w + ' ') < 0; });
    return keep.length ? keep : all;
  };
  function dist(a, b, max) { // Damerau-Levenshtein (a swap of two letters counts as one slip), gives up above max
    var la = a.length, lb = b.length; if (Math.abs(la - lb) > max) return max + 1;
    var p2 = null, p1 = [], i, j, c, row;
    for (j = 0; j <= lb; j++) p1[j] = j;
    for (i = 1; i <= la; i++) {
      row = [i]; var low = i;
      for (j = 1; j <= lb; j++) {
        c = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        row[j] = Math.min(p1[j] + 1, row[j - 1] + 1, p1[j - 1] + c);
        if (i > 1 && j > 1 && a.charCodeAt(i - 1) === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1)) row[j] = Math.min(row[j], p2[j - 2] + 1);
        if (row[j] < low) low = row[j];
      }
      if (low > max) return max + 1;
      p2 = p1; p1 = row;
    }
    return p1[lb];
  }
  function prep(it) {
    if (it.P) return it.P;
    var ph = (it.a ? it.a.split(',') : []).map(norm).filter(Boolean), tk = {}, add = function (x) { x.split(' ').forEach(function (w) { if (w) tk[w] = 1; }); };
    ph.forEach(add);
    var nm = norm(it.t), ds = norm(it.d + ' ' + (it.k || '') + ' ' + it.g);
    return (it.P = { nm: nm, nt: nm.split(' '), ph: ph, at: Object.keys(tk), ds: ds, dt: ds.split(' '), sq: [nm.replace(/ /g, '')].concat(ph.map(function (x) { return x.replace(/ /g, ''); })) });
  }
  // how well one typed word matches one tool (0 = not at all). fuzz = how many slips to forgive (loosened for the "closest tools" list)
  function wordScore(P, w, fuzz) {
    var best = 0, i, t, sc, tol = w.length < 4 ? 0 : w.length < 10 ? 1 : 2; if (fuzz && w.length > 5) tol = Math.min(3, tol + 1);
    for (i = 0; i < P.nt.length; i++) { t = P.nt[i]; sc = t === w ? 100 : t.indexOf(w) === 0 ? 92 : t.indexOf(w) > 0 && w.length > 2 ? 70 : 0; if (sc > best) best = sc; }
    if (best >= 92) return best;
    if (P.ph.some(function (x) { return x === w; }) || P.at.indexOf(w) >= 0) best = Math.max(best, 66);
    else for (i = 0; i < P.at.length; i++) { t = P.at[i]; if (t.indexOf(w) === 0) best = Math.max(best, 58); else if (w.length > 2 && t.indexOf(w) > 0) best = Math.max(best, 40); }
    if (best < 58) for (i = 0; i < P.sq.length; i++) { t = P.sq[i]; if (t.indexOf(w) === 0 && w.length > 3) best = Math.max(best, i ? 56 : 88); else if (w.length > 3 && t.indexOf(w) > 0) best = Math.max(best, 38); }
    if (best < 50) for (i = 0; i < P.dt.length; i++) { t = P.dt[i]; if (t.indexOf(w) === 0) best = Math.max(best, 22); else if (w.length > 2 && t.indexOf(w) > 0) best = Math.max(best, 12); }
    if (!best && tol && w.length > 3) { // typos: against the name words, the other names' words and the run-together forms
      var d, m = tol + 1;
      P.nt.forEach(function (x) { d = dist(w, x, tol); if (d < m) m = d; });
      P.at.forEach(function (x) { d = dist(w, x.slice(0, w.length + 1), tol); if (d < m) m = d; d = dist(w, x, tol); if (d < m) m = d; });
      P.sq.forEach(function (x) { d = dist(w, x, tol); if (d < m) m = d; });
      if (m <= tol) best = 46 - 8 * m;
    }
    return best;
  }
  // Nearby words. A typed word also tries its stem ("resizing" -> "resiz") and the words people use for the same job, a little weaker than an exact hit.
  var SYN = {};
  [['shrink','compress','reduce','smaller','minimize','optimize','lighten','squeeze','downsize','resize'], ['photo','picture','pic','pics','image','photograph','jpg','jpeg','png','webp'],
   ['remove','delete','erase','strip','clear','wipe','clean','cutout'], ['convert','change','turn','transform','switch','export'], ['merge','combine','join','append'], ['split','separate','extract','divide'],
   ['sign','signature','esign','autograph'], ['resume','cv','biodata'], ['invoice','bill','receipt'], ['password','passcode'], ['qr','qrcode'], ['timer','countdown','stopwatch','pomodoro','alarm'],
   ['calculator','calculate','compute'], ['compare','diff','difference','changes'], ['draw','sketch','doodle'], ['mic','microphone','audio','sound','voice','recording'], ['webcam','camera','cam'],
   ['random','pick','shuffle'], ['game','play','fun','party'], ['count','counter','length','limit','characters'], ['hash','checksum','verify','integrity'],
   ['gps','location','metadata','exif','geotag'], ['send','share','transfer'], ['link','url','shorten','short'], ['meeting','timezone'], ['hours','timesheet','payroll','overtime','shift'],
   ['kanban','board','tracker'], ['handwriting','handwritten','cursive'], ['age','birthday','dob','birthdate'], ['grade','gpa','cgpa','sgpa','percentage','marks'],
   ['background','bg','transparent'], ['hindi','unicode','kruti','devlys','mangal'], ['name','nickname','username','gamertag'], ['favicon','icon','ico'], ['barcode','ean','upc','isbn'],
   ['dice','roll','d20','dnd','rpg'], ['click','cps','clicker'], ['bingo','housie','tambola'], ['robots','crawler','sitemap','googlebot'], ['llm','gpt','chatgpt','claude','tokens','token'],
   ['schema','jsonld'], ['whiteboard','diagram','flowchart','brainstorm'], ['notes','notepad','memo','scratchpad'], ['estimate','quote','budget','cost','price'], ['exam','passport','visa']
  ].forEach(function (g) { g.forEach(function (w) { (SYN[w] = SYN[w] || []).push.apply(SYN[w], g.filter(function (x) { return x !== w; })); }); });
  var stem = function (w) { return w.length > 5 ? w.replace(/(ing|ers|er|ed|es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w; };
  function bestScore(P, w, fuzz) {
    var best = wordScore(P, w, fuzz), st = stem(w), v, c, i;
    if (best >= 90) return best;
    if (st !== w) { v = wordScore(P, st, fuzz) * 0.9; if (v > best) best = v; }
    c = (SYN[w] || []).concat(st !== w ? SYN[st] || [] : []);
    for (i = 0; i < c.length; i++) { v = wordScore(P, c[i], false) * 0.8; if (v > best) best = v; }
    return best;
  }
  function score(it, q, any) { // q = words; every word must match unless any is set (closest-tools list)
    var P = prep(it), s = 0, hit = 0, i, v;
    for (i = 0; i < q.length; i++) { v = bestScore(P, q[i], any); if (v) { s += v; hit++; } else if (!any) return -1; }
    if (!hit) return -1;
    var whole = q.join(' ');
    if (P.nm === whole) s += 60; else if (P.nm.indexOf(whole) === 0) s += 25;
    return s - (any ? 20 * (q.length - hit) : 0);
  }
  var getIndex = function () { if (!index || !index.length) index = build(); return index; };
  function rank(q, any) {
    return getIndex().map(function (it, n) { return { it: it, s: score(it, q, any), n: n }; }).filter(function (r) { return r.s >= 0; })
      .sort(function (a, b) { return b.s - a.s || a.n - b.n; });
  }
  // for the /tools page: tool links in best-first order for what was typed ([] when nothing matches)
  // tool links, best first. Tools that match every word come first; when that is a short list, tools that match some of the words follow (the .strict count says where they start)
  window.apToolMatch = function (text) {
    var q = words(text); if (!q.length) return null;
    var isTool = function (r) { return /^\/tools\/[^?#]/.test(r.it.href) || r.it.href === '/tools/pad'; };
    var strict = rank(q).filter(isTool).map(function (r) { return r.it.href; }), out = strict.slice();
    if (strict.length < 6 && q.length > 1) rank(q, true).forEach(function (r) { if (r.s >= 45 && isTool(r) && out.indexOf(r.it.href) < 0) out.push(r.it.href); });
    out.strict = strict.length; return out;
  };
  // The phrases people type for a job ("shrink pdf for email") live in assets/tool-intents.json, fetched on first use so every page stays light.
  var intents = null;
  window.apToolsLoad = function () {
    if (intents) return; intents = {};
    fetch('/assets/tool-intents.json?v=1').then(function (r) { return r.json(); }).then(function (j) {
      intents = j; getIndex().forEach(function (it) { if (j[it.href]) { it.a = (it.a ? it.a + ',' : '') + j[it.href].join(','); it.P = null; } });
      d.dispatchEvent(new Event('ap-intents'));
    }).catch(function () { /* the other names still work */ });
  };
  ['focusin', 'pointerdown', 'keydown'].forEach(function (ev) { d.addEventListener(ev, function () { window.apToolsLoad(); }, { once: true, passive: true }); });
  window.apToolNear = function (text, n) { // nearest tools when nothing matches: [{href, t}]
    var q = words(text), out = [];
    rank(q, true).forEach(function (r) { if (r.s >= 30 && out.length < (n || 4) && /^\/tools\//.test(r.it.href)) out.push({ href: r.it.href, t: r.it.t }); });
    return out;
  };
  function row(it, i) {
    return '<a class="ap-pal__it" role="option" id="ap-pal-' + i + '" data-i="' + i + '" href="' + it.href + '"' + (it.x ? ' target="_blank" rel="noopener"' : '') + '><span class="ap-pal__t">' + esc(it.t) + '</span><span class="ap-pal__d">' + esc(it.d) + '</span><span class="ap-pal__g">' + esc(it.g) + '</span></a>';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function render() {
    var q = words(input.value), html = '';
    getIndex();
    if (!q.length) {
      items = SUGGEST.map(function (h) { return index.filter(function (x) { return x.href === h; })[0]; }).filter(Boolean);
      html = '<p class="ap-pal__h">Suggested</p>' + items.map(row).join('');
    } else {
      items = rank(q).slice(0, 12).map(function (r) { return r.it; });
      if (items.length) html = items.map(row).join('');
      else {
        // nothing matched even with typos allowed: offer the nearest tools, or the popular ones
        items = rank(q, true).filter(function (r) { return r.s >= 30 && /^\/tools\//.test(r.it.href); }).slice(0, 4).map(function (r) { return r.it; });
        var near = !!items.length;
        if (!near) items = ['/tools/resume-maker', '/tools/qr-code-generator', '/tools/invoice-generator', '/tools/image-resizer'].map(function (h) { return index.filter(function (x) { return x.href === h; })[0]; }).filter(Boolean);
        html = '<p class="ap-pal__none">No tool is called that. ' + (near ? 'Closest:' : 'Popular tools:') + '</p>' + items.map(row).join('')
          + '<p class="ap-pal__none">Missing one? <a href="/contact">Tell me what you need</a>.</p>';
      }
    }
    list.innerHTML = html; sel = 0; pick(0, true);
  }
  function pick(i, scroll) {
    if (!items.length) { input.removeAttribute('aria-activedescendant'); return; }
    sel = (i + items.length) % items.length;
    list.querySelectorAll('.ap-pal__it').forEach(function (a) { a.setAttribute('aria-selected', +a.getAttribute('data-i') === sel ? 'true' : 'false'); });
    var cur = d.getElementById('ap-pal-' + sel); input.setAttribute('aria-activedescendant', 'ap-pal-' + sel);
    if (scroll && cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }
  function go(i) {
    var it = items[i]; if (!it) return;
    if (it.x) window.open(it.href, '_blank', 'noopener'); else { close(); location.href = it.href; }
  }
  function key(e) {
    if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey)) { e.preventDefault(); pick(sel + 1, true); }
    else if (e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey)) { e.preventDefault(); pick(sel - 1, true); }
    else if (e.key === 'Enter') { e.preventDefault(); go(sel); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  }
  function open(from) {
    if (!pal) { index = build(); make(); }
    opener = from || d.activeElement;
    var sheet = d.querySelector('details.ap-ms'); if (sheet) sheet.open = false;
    pal.hidden = false; root.style.overflow = 'hidden'; input.value = ''; render(); input.focus();
  }
  function close() { if (!pal || pal.hidden) return; pal.hidden = true; root.style.overflow = ''; if (opener && opener.focus) opener.focus(); }
  d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ap-search]'); if (b) { e.preventDefault(); open(b); } });
  d.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); pal && !pal.hidden ? close() : open(); }
    else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); open(); }
  });

  /* ---------- header menus: open, close, and the Tools search ----------
     Hover and keyboard focus open a menu with CSS alone. This adds what CSS cannot do:
     "Tools" is a link to /tools, so on touch screens (no hover) the first tap opens the menu and the second follows the link;
     Escape closes an open menu and returns focus to its button; aria-expanded follows the state; the Tools menu has a small search. */
  var coarse = window.matchMedia('(hover: none)');
  var menus = function () { return d.querySelectorAll('.ap-dd--mega'); };
  function syncMenus() {
    menus().forEach(function (dd) {
      var b = dd.querySelector('.ap-dd__btn'); if (!b) return;
      var open = !dd.classList.contains('ap-esc') && (dd.classList.contains('is-open') || dd.matches(':hover') || dd.matches(':focus-within'));
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  function resetFind(dd) {
    var i = dd.querySelector('[data-ap-tfind]'); if (!i || !i.value || dd.contains(d.activeElement)) return;
    i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true }));
  }
  ['mouseover', 'mouseout', 'focusin', 'focusout', 'click', 'keyup'].forEach(function (ev) {
    d.addEventListener(ev, function (e) {
      var to = e.relatedTarget;
      menus().forEach(function (dd) {
        var inside = dd.contains(e.target), moved = inside && !dd.contains(to);
        if (moved && (ev === 'mouseover' || ev === 'focusin')) dd.classList.remove('ap-esc'); // coming back in opens it again after Escape
        if (moved && (ev === 'mouseout' || ev === 'focusout')) setTimeout(function () { resetFind(dd); }, 0);
        if (ev === 'click' && dd.classList.contains('is-open') && !dd.contains(e.target)) dd.classList.remove('is-open');
      });
      setTimeout(syncMenus, 0);
    }, true);
  });
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.ap-dd__btn'); if (!a || !coarse.matches) return;
    var dd = a.parentNode;
    if (!dd.classList.contains('is-open')) { e.preventDefault(); dd.classList.remove('ap-esc'); dd.classList.add('is-open'); }
  });
  // side card of a wide menu follows the row under the pointer (or keyboard focus); it goes back to its default when the menu closes
  (function () {
    var done = {};
    function card(e) {
      var it = e.target.closest && e.target.closest('.ap-mega--promo .ap-mega__it[data-pi]'); if (!it) return;
      var mega = it.closest('.ap-mega'), p = mega.querySelector('.ap-mega__promo'); if (!p) return;
      var img = p.querySelector('img'), t = p.querySelector('.ap-mega__pt'), dsc = p.querySelector('.ap-mega__pd');
      if (!p.hasAttribute('data-def')) p.setAttribute('data-def', JSON.stringify({ h: p.getAttribute('href'), s: img.getAttribute('src') || img.getAttribute('data-src'), t: t.textContent, d: dsc.textContent }));
      if (p.getAttribute('data-cur') === it.getAttribute('href')) return;
      p.setAttribute('data-cur', it.getAttribute('href'));
      var tt = it.querySelector('.ap-mega__t').cloneNode(true), b = tt.querySelector('.ap-mega__b'); if (b) b.remove();
      swap(p, img, it.getAttribute('data-pi'), it.getAttribute('href'), txt(tt), it.getAttribute('title') || txt(it.querySelector('.ap-mega__d')));
    }
    function swap(p, img, src, href, title, desc) {
      p.setAttribute('href', href); p.querySelector('.ap-mega__pt').textContent = title; p.querySelector('.ap-mega__pd').textContent = desc;
      if (img.getAttribute('src') === src) return;
      img.style.opacity = '0.15';
      var n = new Image(); n.onload = n.onerror = function () { img.src = src; img.style.opacity = ''; }; n.src = src;
    }
    function reset(e) {
      var dd = e.target.closest && e.target.closest('.ap-dd--mega'); if (!dd || (e.relatedTarget && dd.contains(e.relatedTarget))) return;
      var p = dd.querySelector('.ap-mega__promo'); if (!p || !p.hasAttribute('data-def')) return;
      var o = JSON.parse(p.getAttribute('data-def')); p.removeAttribute('data-cur');
      swap(p, p.querySelector('img'), o.s, o.h, o.t, o.d);
    }
    function preload(e) {
      var dd = e.target.closest && e.target.closest('.ap-dd--mega'); if (!dd || done[dd.querySelector('.ap-dd__btn').textContent]) return;
      done[dd.querySelector('.ap-dd__btn').textContent] = 1;
      dd.querySelectorAll('.ap-mega--promo .ap-mega__it[data-pi]').forEach(function (a) { new Image().src = a.getAttribute('data-pi'); });
    }
    d.addEventListener('mouseover', function (e) { preload(e); card(e); }, true);
    d.addEventListener('focusin', card, true);
    d.addEventListener('mouseout', reset, true);
  })();
  // Tools menu: hover or focus picks a group in CSS; a tap (touch, and Safari buttons that never take focus) picks it here
  d.addEventListener('click', function (e) {
    var h = e.target.closest && e.target.closest('.ap-tg__h'); if (!h) return;
    [].forEach.call(h.closest('.ap-mega__rail').children, function (g) { g.classList.toggle('is-on', g === h.parentNode); });
  });
  // phone menu: opening one group closes the others and brings it into view
  d.addEventListener('toggle', function (e) {
    var g = e.target; if (!g.matches || !g.matches('.ap-ms__grp') || !g.open) return;
    d.querySelectorAll('.ap-ms__grp[open]').forEach(function (o) { if (o !== g) o.open = false; });
    setTimeout(function () { g.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
  }, true);
  function find(inp) {
    var mega = inp.closest('.ap-mega'), res = mega.querySelector('[data-ap-tres]'), body = mega.querySelector('.ap-mega__body'), q = inp.value.trim();
    if (!q) { res.hidden = true; body.hidden = false; return; }
    var hits = window.apToolMatch ? window.apToolMatch(q) || [] : [];
    res.textContent = '';
    hits.slice(0, 12).forEach(function (h) {
      var src = body.querySelector('.ap-mega__g .ap-mega__it[href="' + h + '"]'); if (src) res.appendChild(src.cloneNode(true));
    });
    if (!res.children.length) {
      var p = d.createElement('p'), a = d.createElement('a'); p.className = 'ap-mega__none';
      p.appendChild(d.createTextNode('No tool matches \u201c' + q + '\u201d. ')); a.href = '/tools'; a.textContent = 'Browse all tools'; p.appendChild(a); res.appendChild(p);
    }
    res.hidden = false; body.hidden = true;
  }
  d.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('[data-ap-tfind]')) find(e.target); });
  d.addEventListener('keydown', function (e) {
    var t = e.target, inp = t.matches && t.matches('[data-ap-tfind]') ? t : null, mega = inp && inp.closest('.ap-mega');
    if (inp && e.key === 'Enter') { var f = mega.querySelector('[data-ap-tres] a.ap-mega__it'); if (f) { e.preventDefault(); location.href = f.getAttribute('href'); } return; }
    if (inp && e.key === 'ArrowDown') { var n = mega.querySelector('[data-ap-tres]:not([hidden]) a, .ap-mega__body:not([hidden]) a'); if (n) { e.preventDefault(); n.focus(); } return; }
    if (e.key !== 'Escape') return;
    if (inp && inp.value) { e.preventDefault(); inp.value = ''; find(inp); return; }
    var ae = d.activeElement, dd = (ae && ae.closest && ae.closest('.ap-dd--mega')) || d.querySelector('.ap-dd--mega:hover'); if (!dd) return;
    var b = dd.querySelector('.ap-dd__btn'); if (b && ae !== b && dd.contains(ae)) b.focus(); // before the panel hides, or the browser drops focus
    dd.classList.remove('is-open'); dd.classList.add('ap-esc');
    setTimeout(syncMenus, 0);
  });

  /* ---------- "Most used" tools in the Tools menu ----------
     The four tiles are filled in this order, without repeats:
       1. tools this visitor opened before, most used first (fades with time, so recent visits count more)
       2. the site-wide top tools of the last 30 days (/api/config?a=top, cached by the CDN and here for 12 hours)
       3. the defaults written into the page by scripts/chrome.cjs
     Visits are kept only in this browser (localStorage key apTools) and are never sent anywhere. The menu is closed
     while this runs, so nothing moves on screen; if storage is blocked the defaults simply stay. */
  var KEY = 'apTools', TOPKEY = 'apToolsTop', HALF = 30 * 864e5, SLOTS = 4;
  var store = function (k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  var known = function () { var o = {}; d.querySelectorAll('.ap-mega__g .ap-mega__it').forEach(function (a) { o[a.getAttribute('href')] = 1; }); return o; };
  (function remember() {
    var m = /^\/tools\/([a-z0-9-]+)/.exec(location.pathname), h = m && '/tools/' + m[1];
    if (!h || !known()[h]) return;
    var all = store(KEY) || {}, now = Date.now(), it = all[h] || { s: 0, t: now };
    if (now - it.t < 30 * 6e4 && it.s) { it.t = now; } else { it.s = it.s * Math.pow(0.5, (now - it.t) / HALF) + 1; it.t = now; }   // a reload within 30 minutes is the same visit
    all[h] = it;
    var keys = Object.keys(all).sort(function (a, b) { return all[b].t - all[a].t; });
    keys.slice(40).forEach(function (k) { delete all[k]; });
    store(KEY, all);
  }());
  function popTools(defs) {
    var ok = known(), out = [], mine = 0, all = store(KEY) || {}, now = Date.now(), top = store(TOPKEY);
    var add = function (h) { if (out.length < SLOTS && ok[h] && out.indexOf(h) < 0) { out.push(h); return true; } };
    Object.keys(all).map(function (h) { return { h: h, s: all[h].s * Math.pow(0.5, (now - all[h].t) / HALF) }; })
      .sort(function (a, b) { return b.s - a.s; }).forEach(function (r) { if (add(r.h)) mine++; });
    ((top && top.list) || []).forEach(add); defs.forEach(add);
    return { list: out, mine: mine };
  }
  function tile(h, phone) {
    var src = d.querySelector('.ap-mega__g .ap-mega__it[href="' + h + '"]'); if (!src) return null;
    var a = d.createElement('a'), ic = src.querySelector('.ap-mega__ic'), t = src.querySelector('.ap-mega__t'), name = t ? txt(t.firstChild) : txt(src);
    a.href = h;
    if (phone) { a.className = 'ap-ms__tile'; a.innerHTML = ic.outerHTML + '<span></span>'; a.lastChild.textContent = name; return a; }
    a.className = 'ap-mega__tile'; if (src.getAttribute('role')) a.setAttribute('role', src.getAttribute('role'));
    a.innerHTML = ic.outerHTML + '<span class="ap-mega__tx"><span class="ap-mega__t"></span><span class="ap-mega__d"></span></span>';
    a.querySelector('.ap-mega__t').textContent = name; a.querySelector('.ap-mega__d').textContent = txt(src.querySelector('.ap-mega__d'));
    return a;
  }
  function fillPop() {
    d.querySelectorAll('[data-ap-pop]').forEach(function (box) {
      var phone = box.classList.contains('ap-ms__pop'), grid = box.querySelector(phone ? '.ap-ms__tiles' : '.ap-mega__tiles'), head = box.querySelector('p');
      if (!grid || !head) return;
      if (!box.getAttribute('data-def')) box.setAttribute('data-def', [].map.call(grid.children, function (a) { return a.getAttribute('href'); }).join(' '));
      var r = popTools(box.getAttribute('data-def').split(' ')), sig = r.list.join(' ') + '|' + r.mine;
      if (box.getAttribute('data-sig') === sig) return;
      var tiles = r.list.map(function (h) { return tile(h, phone); });
      if (tiles.some(function (x) { return !x; })) return;
      grid.textContent = ''; tiles.forEach(function (x) { grid.appendChild(x); });
      head.textContent = !r.mine ? 'Most used' : r.mine >= SLOTS ? 'Your tools' : 'Your tools and most used';
      box.setAttribute('data-sig', sig);
    });
  }
  fillPop();
  ['mouseover', 'focusin', 'touchstart'].forEach(function (ev) { d.addEventListener(ev, function (e) { if (e.target.closest && e.target.closest('.ap-dd--mega, .ap-ms')) fillPop(); }, { passive: true, capture: true }); });
  window.addEventListener('pageshow', fillPop);
  // site-wide top tools: one small CDN-cached request at most every 12 hours, after the page has settled
  var top = store(TOPKEY);
  if (!(top && Date.now() - top.t < 12 * 36e5) && window.fetch && !/^(localhost|127\.)/.test(location.hostname)) {
    var later = window.requestIdleCallback || function (f) { setTimeout(f, 2500); };
    window.addEventListener('load', function () { later(function () {
      fetch('/api/config?a=top').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (j && j.tools) { store(TOPKEY, { t: Date.now(), list: j.tools.map(function (k) { return '/tools/' + k; }) }); fillPop(); }
      }).catch(function () { /* the defaults stay */ });
    }); });
  }
}());

/* Photo editor: everything runs on canvases in the browser, nothing is uploaded.
   src = the full-size picture being edited. Crop, rotate, resize, text, brush, blur and pixelate change src (with undo).
   Adjust and Filter sliders preview live on a small copy and are baked into src when you move on or export. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = $('#pe'); if (!root) return;
  var MAXPX = 4096, HIST = 12;
  var src = null, small = null, hist = [], redo = [], fmt = 'image/png', origName = 'photo', tab = 'crop', busy = false;
  var adj = { bright: 0, contrast: 0, sat: 0, warm: 0, blur: 0, sharp: 0, filter: 'none', fi: 100 };
  var crop = null, aspect = 0, txt = null, brush = { mode: 'draw', size: 24, color: '#f5b867' }, pick = false, orig = null, showOrig = false;
  var view = $('#peView'), vctx = view.getContext('2d'), stage = $('#peStage'), live = $('#peLive');

  function say(m) { live.textContent = ''; setTimeout(function () { live.textContent = m; }, 30); }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function copy(c) { var d = mk(c.width, c.height); d.getContext('2d').drawImage(c, 0, 0); return d; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function track(a) { if (window.apTrack) try { window.apTrack('photo_editor', { action: a }); } catch (e) {} }

  /* ---------- history ---------- */
  function push() { hist.push(copy(src)); if (hist.length > HIST) hist.shift(); redo = []; syncBtns(); }
  function undo() { if (!hist.length) return; commitLive(true); redo.push(copy(src)); src = hist.pop(); afterChange(); say('Undone'); }
  function redoIt() { if (!redo.length) return; hist.push(copy(src)); src = redo.pop(); afterChange(); say('Redone'); }
  function syncBtns() {
    $('#peUndo').disabled = !hist.length; $('#peRedo').disabled = !redo.length;
    $$('[data-needs]').forEach(function (b) { b.disabled = !src; });
  }
  function afterChange() { buildSmall(); crop = null; resetAdj(false); drawAll(); syncBtns(); sizeNote(); estimate(); }

  /* ---------- opening ---------- */
  function openFile(f) {
    if (!f || !/^image\//.test(f.type)) { say('That file is not a picture.'); return; }
    var url = URL.createObjectURL(f), im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, MAXPX / Math.max(w, h));
      src = mk(w * k, h * k); src.getContext('2d').drawImage(im, 0, 0, src.width, src.height); URL.revokeObjectURL(url);
      orig = copy(src); hist = []; redo = []; origName = (f.name || 'photo').replace(/\.[^.]+$/, '') || 'photo';
      $('#peStart').hidden = true; $('#peWork').hidden = false; resetAdj(false); buildSmall(); setTab('crop'); drawAll(); syncBtns(); sizeNote();
      say('Picture opened. ' + src.width + ' by ' + src.height + ' pixels' + (k < 1 ? ', scaled down to fit' : '') + '.'); track('open');
    };
    im.onerror = function () { say('That picture could not be opened.'); URL.revokeObjectURL(url); };
    im.src = url;
  }

  /* ---------- pixel maths ---------- */
  function buildSmall() {
    var k = Math.min(1, 1100 / Math.max(src.width, src.height)); small = mk(src.width * k, src.height * k);
    var x = small.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, small.width, small.height);
  }
  function boxBlur(d, w, h, r) {
    r = Math.round(r); if (r < 1) return;
    var t = new Uint8ClampedArray(d.length), pass;
    for (pass = 0; pass < 2; pass++) {
      var i, x, y, c, acc, n = r * 2 + 1;
      for (y = 0; y < h; y++) for (c = 0; c < 4; c++) {
        acc = 0; for (x = -r; x <= r; x++) acc += d[(y * w + clamp(x, 0, w - 1)) * 4 + c];
        for (x = 0; x < w; x++) { t[(y * w + x) * 4 + c] = acc / n; acc += d[(y * w + clamp(x + r + 1, 0, w - 1)) * 4 + c] - d[(y * w + clamp(x - r, 0, w - 1)) * 4 + c]; }
      }
      for (x = 0; x < w; x++) for (c = 0; c < 4; c++) {
        acc = 0; for (y = -r; y <= r; y++) acc += t[(clamp(y, 0, h - 1) * w + x) * 4 + c];
        for (y = 0; y < h; y++) { d[(y * w + x) * 4 + c] = acc / n; acc += t[(clamp(y + r + 1, 0, h - 1) * w + x) * 4 + c] - t[(clamp(y - r, 0, h - 1) * w + x) * 4 + c]; }
      }
    }
  }
  var FILTERS = {
    none: null,
    bw: function (r, g, b) { var l = .299 * r + .587 * g + .114 * b; return [l, l, l]; },
    noir: function (r, g, b) { var l = (.299 * r + .587 * g + .114 * b - 128) * 1.35 + 120; return [l, l, l]; },
    sepia: function (r, g, b) { return [.393 * r + .769 * g + .189 * b, .349 * r + .686 * g + .168 * b, .272 * r + .534 * g + .131 * b]; },
    vintage: function (r, g, b) { var s = [.393 * r + .769 * g + .189 * b, .349 * r + .686 * g + .168 * b, .272 * r + .534 * g + .131 * b]; return [s[0] * .7 + r * .3 + 14, s[1] * .7 + g * .3 + 8, s[2] * .7 + b * .3 + 20]; },
    warm: function (r, g, b) { return [r * 1.08 + 8, g * 1.02, b * .9]; },
    cool: function (r, g, b) { return [r * .92, g * 1.01, b * 1.1 + 8]; },
    fade: function (r, g, b) { return [r * .85 + 34, g * .85 + 34, b * .85 + 38]; },
    vivid: function (r, g, b) { var l = .299 * r + .587 * g + .114 * b; return [(l + (r - l) * 1.5 - 128) * 1.1 + 128, (l + (g - l) * 1.5 - 128) * 1.1 + 128, (l + (b - l) * 1.5 - 128) * 1.1 + 128]; },
    invert: function (r, g, b) { return [255 - r, 255 - g, 255 - b]; }
  };
  function adjusted(c) {
    var o = copy(c), x = o.getContext('2d'), id = x.getImageData(0, 0, o.width, o.height), d = id.data, n = d.length, i;
    var fn = FILTERS[adj.filter], t = adj.fi / 100, br = adj.bright * 2.55, ct = adj.contrast * 2.55, cf = (259 * (ct + 255)) / (255 * (259 - ct)), sa = 1 + adj.sat / 100, wm = adj.warm * .6;
    var plain = !fn && !adj.bright && !adj.contrast && !adj.sat && !adj.warm;
    if (!plain) for (i = 0; i < n; i += 4) {
      var r = d[i], g = d[i + 1], b = d[i + 2];
      if (fn) { var f = fn(r, g, b); r += (f[0] - r) * t; g += (f[1] - g) * t; b += (f[2] - b) * t; }
      r += br + wm; g += br; b += br - wm;
      if (adj.contrast) { r = cf * (r - 128) + 128; g = cf * (g - 128) + 128; b = cf * (b - 128) + 128; }
      if (adj.sat) { var l = .299 * r + .587 * g + .114 * b; r = l + (r - l) * sa; g = l + (g - l) * sa; b = l + (b - l) * sa; }
      d[i] = r; d[i + 1] = g; d[i + 2] = b;
    }
    if (adj.blur || adj.sharp) {
      var w = o.width, h = o.height, scale = Math.max(1, Math.max(w, h) / 1000);
      if (adj.blur) boxBlur(d, w, h, adj.blur * scale / 4);
      if (adj.sharp) { var bl = new Uint8ClampedArray(d); boxBlur(bl, w, h, 2 * scale); var am = adj.sharp / 50; for (i = 0; i < n; i += 4) { d[i] += (d[i] - bl[i]) * am; d[i + 1] += (d[i + 1] - bl[i + 1]) * am; d[i + 2] += (d[i + 2] - bl[i + 2]) * am; } }
    }
    x.putImageData(id, 0, 0); return o;
  }
  function adjDirty() { return adj.bright || adj.contrast || adj.sat || adj.warm || adj.blur || adj.sharp || adj.filter !== 'none'; }
  function resetAdj(redraw) {
    adj = { bright: 0, contrast: 0, sat: 0, warm: 0, blur: 0, sharp: 0, filter: 'none', fi: 100 };
    $$('[data-adj]').forEach(function (r) { r.value = 0; var o = $('#' + r.id + 'V'); if (o) o.textContent = '0'; });
    var fi = $('#peFi'); if (fi) { fi.value = 100; $('#peFiV').textContent = '100'; }
    $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === 'none' ? 'true' : 'false'); });
    if (redraw) drawAll();
  }
  function commitLive(skipPush) {
    if (!src || !adjDirty()) return;
    if (!skipPush) push(); src = adjusted(src); resetAdj(false); buildSmall(); drawAll(); sizeNote(); track('apply');
  }

  /* ---------- drawing the stage ---------- */
  function drawAll() {
    if (!src) return;
    var base = showOrig && orig ? orig : (adjDirty() ? adjusted(small) : null), maxW = stage.clientWidth || 700, maxH = Math.min(window.innerHeight * .72, 640);
    var w = (showOrig && orig ? orig : src).width, h = (showOrig && orig ? orig : src).height, k = Math.min(1, maxW / w, maxH / h);
    view.width = Math.max(1, Math.round(w * k)); view.height = Math.max(1, Math.round(h * k));
    vctx.imageSmoothingQuality = 'high'; vctx.clearRect(0, 0, view.width, view.height);
    vctx.drawImage(showOrig && orig ? orig : (base || src), 0, 0, view.width, view.height);
    if (txt && tab === 'text' && !showOrig) paintText(vctx, view.width, view.height, txt);
    drawCrop();
  }
  function sizeNote() { if (src) { $('#peSize').textContent = src.width + ' × ' + src.height + ' px'; var rw = $('#peW'), rh = $('#peH'); if (rw && document.activeElement !== rw) rw.value = src.width; if (rh && document.activeElement !== rh) rh.value = src.height; } }

  /* ---------- crop ---------- */
  var cropEl = $('#peCrop');
  function drawCrop() {
    if (tab !== 'crop' || !crop || showOrig) { cropEl.hidden = true; return; }
    cropEl.hidden = false; var s = viewScale();
    cropEl.style.left = view.offsetLeft + crop.x * s + 'px'; cropEl.style.top = view.offsetTop + crop.y * s + 'px';
    cropEl.style.width = crop.w * s + 'px'; cropEl.style.height = crop.h * s + 'px';
    $('#peCropInfo').textContent = Math.round(crop.w) + ' × ' + Math.round(crop.h);
  }
  function viewScale() { return view.clientWidth / src.width; }
  function startCrop() {
    var w = src.width, h = src.height, cw = w * .8, ch = h * .8;
    if (aspect) { if (cw / ch > aspect) cw = ch * aspect; else ch = cw / aspect; }
    crop = { x: (w - cw) / 2, y: (h - ch) / 2, w: cw, h: ch }; drawCrop();
  }
  function fitAspect() {
    if (!crop || !aspect) return; var w = src.width, h = src.height, cx = crop.x + crop.w / 2, cy = crop.y + crop.h / 2, nw = crop.w, nh = nw / aspect;
    if (nh > h) { nh = h; nw = nh * aspect; } if (nw > w) { nw = w; nh = nw / aspect; }
    crop = { x: clamp(cx - nw / 2, 0, w - nw), y: clamp(cy - nh / 2, 0, h - nh), w: nw, h: nh }; drawCrop();
  }
  (function () {
    var drag = null;
    cropEl.addEventListener('pointerdown', function (e) {
      if (!crop) return; e.preventDefault(); cropEl.setPointerCapture(e.pointerId);
      drag = { h: e.target.dataset.h || 'move', sx: e.clientX, sy: e.clientY, c: { x: crop.x, y: crop.y, w: crop.w, h: crop.h } };
    });
    cropEl.addEventListener('pointermove', function (e) {
      if (!drag) return; var s = viewScale(), dx = (e.clientX - drag.sx) / s, dy = (e.clientY - drag.sy) / s, c = drag.c, W = src.width, H = src.height, n;
      if (drag.h === 'move') { crop.x = clamp(c.x + dx, 0, W - c.w); crop.y = clamp(c.y + dy, 0, H - c.h); }
      else {
        var x1 = c.x, y1 = c.y, x2 = c.x + c.w, y2 = c.y + c.h, hh = drag.h;
        if (hh.indexOf('w') >= 0) x1 = clamp(c.x + dx, 0, x2 - 20); if (hh.indexOf('e') >= 0) x2 = clamp(x2 + dx, x1 + 20, W);
        if (hh.indexOf('n') >= 0) y1 = clamp(c.y + dy, 0, y2 - 20); if (hh.indexOf('s') >= 0) y2 = clamp(y2 + dy, y1 + 20, H);
        var nw = x2 - x1, nh = y2 - y1;
        if (aspect) {
          if (hh.length === 2 || hh === 'e' || hh === 'w') { nh = nw / aspect; } else { nw = nh * aspect; }
          if (hh.indexOf('n') >= 0) y1 = y2 - nh; else y2 = y1 + nh; if (hh.indexOf('w') >= 0) x1 = x2 - nw; else x2 = x1 + nw;
          if (y1 < 0 || y2 > H || x1 < 0 || x2 > W) return;
        }
        crop = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      }
      drawCrop();
    });
    var end = function () { drag = null; }; cropEl.addEventListener('pointerup', end); cropEl.addEventListener('pointercancel', end);
  })();
  function applyCrop(circle) {
    if (!crop) { startCrop(); }
    push(); var c = crop, o = mk(c.w, c.h), x = o.getContext('2d');
    if (circle) { var d = Math.min(c.w, c.h); o = mk(d, d); x = o.getContext('2d'); x.beginPath(); x.arc(d / 2, d / 2, d / 2, 0, Math.PI * 2); x.clip(); x.drawImage(src, c.x + (c.w - d) / 2, c.y + (c.h - d) / 2, d, d, 0, 0, d, d); fmtSet('image/png'); }
    else x.drawImage(src, c.x, c.y, c.w, c.h, 0, 0, o.width, o.height);
    src = o; afterChange(); startCrop(); say((circle ? 'Cropped to a circle. ' : 'Cropped. ') + 'Now ' + src.width + ' by ' + src.height + '.'); track(circle ? 'circle' : 'crop');
  }

  /* ---------- transforms ---------- */
  function transform(kind) {
    commitLive(false); push(); var w = src.width, h = src.height, o, x;
    if (kind === 'fh' || kind === 'fv') { o = mk(w, h); x = o.getContext('2d'); if (kind === 'fh') { x.translate(w, 0); x.scale(-1, 1); } else { x.translate(0, h); x.scale(1, -1); } x.drawImage(src, 0, 0); }
    else { o = mk(h, w); x = o.getContext('2d'); if (kind === 'rr') { x.translate(h, 0); x.rotate(Math.PI / 2); } else { x.translate(0, w); x.rotate(-Math.PI / 2); } x.drawImage(src, 0, 0); }
    src = o; afterChange(); if (tab === 'crop') startCrop(); track(kind);
  }
  function straighten(deg) {
    commitLive(false); push(); var w = src.width, h = src.height, a = deg * Math.PI / 180, nw = Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a)), nh = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a));
    var o = mk(nw, nh), x = o.getContext('2d'); x.translate(nw / 2, nh / 2); x.rotate(a); x.drawImage(src, -w / 2, -h / 2); src = o; afterChange(); startCrop(); say('Turned by ' + deg + ' degrees. The corners are transparent, so crop them off.');
  }
  function resize(w, h) {
    w = Math.round(w); h = Math.round(h); if (!(w > 0 && h > 0) || w > 8000 || h > 8000) { say('Pick a size between 1 and 8000 pixels.'); return; }
    commitLive(false); push(); var o = mk(w, h), x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h); src = o; afterChange(); say('Resized to ' + w + ' by ' + h + '.'); track('resize');
  }
  function pixelateAll(block) {
    commitLive(false); push(); var w = src.width, h = src.height, k = Math.max(1, block), t = mk(Math.ceil(w / k), Math.ceil(h / k)), x = t.getContext('2d');
    x.imageSmoothingEnabled = true; x.drawImage(src, 0, 0, t.width, t.height); var o = mk(w, h), y = o.getContext('2d'); y.imageSmoothingEnabled = false; y.drawImage(t, 0, 0, w, h); src = o; afterChange(); track('pixelate');
  }
  function invertAll() { commitLive(false); push(); var x = src.getContext('2d'), id = x.getImageData(0, 0, src.width, src.height), d = id.data; for (var i = 0; i < d.length; i += 4) { d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2]; } x.putImageData(id, 0, 0); afterChange(); track('invert'); }
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function recolor(from, to, tol, clearIt) {
    commitLive(false); push(); var x = src.getContext('2d'), id = x.getImageData(0, 0, src.width, src.height), d = id.data, f = hex(from), t = hex(to), lim = tol * tol * 3 * 2.2, n = 0;
    for (var i = 0; i < d.length; i += 4) { var dr = d[i] - f[0], dg = d[i + 1] - f[1], db = d[i + 2] - f[2]; if (dr * dr + dg * dg + db * db <= lim) { n++; if (clearIt) d[i + 3] = 0; else { d[i] = t[0]; d[i + 1] = t[1]; d[i + 2] = t[2]; } } }
    x.putImageData(id, 0, 0); afterChange(); if (clearIt) fmtSet('image/png'); say(n + ' pixels changed.'); track('recolor');
  }
  function splitGrid(rows, cols) {
    var tiles = $('#peTiles'); tiles.textContent = ''; var tw = Math.floor(src.width / cols), th = Math.floor(src.height / rows), n = 0;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var o = mk(tw, th); o.getContext('2d').drawImage(src, c * tw, r * th, tw, th, 0, 0, tw, th); n++;
      (function (o, n) { var a = document.createElement('a'), im = new Image(); a.href = o.toDataURL('image/png'); a.download = origName + '-part-' + n + '.png'; a.title = 'Download part ' + n; im.src = a.href; im.alt = 'Part ' + n; a.appendChild(im); tiles.appendChild(a); })(o, n);
    }
    say('Split into ' + n + ' pieces. Click a piece to download it.'); track('split');
  }

  /* ---------- text ---------- */
  var FONTS = { sans: "'Geist', 'Helvetica Neue', Arial, sans-serif", serif: "Georgia, 'Times New Roman', serif", mono: "'Courier New', monospace", impact: "Impact, 'Arial Black', sans-serif", script: "'Brush Script MT', 'Segoe Script', cursive" };
  function paintText(x, W, H, t) {
    if (!t.s) return; var px = t.size / 100 * H; x.save(); x.font = (t.bold ? '700 ' : '400 ') + px + 'px ' + FONTS[t.font]; x.textAlign = 'center'; x.textBaseline = 'middle';
    var lines = t.s.split('\n'), lh = px * 1.15, y0 = t.y * H - (lines.length - 1) * lh / 2;
    lines.forEach(function (ln, i) { var X = t.x * W, Y = y0 + i * lh; if (t.stroke) { x.lineWidth = px / 8; x.strokeStyle = t.strokeColor; x.lineJoin = 'round'; x.strokeText(ln, X, Y); } x.fillStyle = t.color; x.fillText(ln, X, Y); });
    x.restore();
  }
  function readText() { txt = { s: $('#peTxt').value, font: $('#peFont').value, size: +$('#peTxtSize').value, color: $('#peTxtColor').value, bold: $('#peBold').checked, stroke: $('#peStroke').checked, strokeColor: $('#peStrokeColor').value, x: txt ? txt.x : .5, y: txt ? txt.y : .5 }; drawAll(); }
  function applyText() { if (!txt || !txt.s.trim()) { say('Type some text first.'); return; } commitLive(false); push(); paintText(src.getContext('2d'), src.width, src.height, txt); txt = null; $('#peTxt').value = ''; afterChange(); say('Text added.'); track('text'); }

  /* ---------- brush: draw, blur and pixelate areas ---------- */
  function dab(x, y, r, mode) {
    var c = src.getContext('2d');
    if (mode === 'draw') { c.fillStyle = brush.color; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); return; }
    var x0 = Math.max(0, Math.floor(x - r)), y0 = Math.max(0, Math.floor(y - r)), w = Math.min(src.width, Math.ceil(x + r)) - x0, h = Math.min(src.height, Math.ceil(y + r)) - y0; if (w < 2 || h < 2) return;
    var id = c.getImageData(x0, y0, w, h), d = id.data, o = new Uint8ClampedArray(d), i, j;
    if (mode === 'blur') { var b = new Uint8ClampedArray(d); boxBlur(b, w, h, Math.max(2, r / 3)); o = b; }
    else { var k = Math.max(4, Math.round(r / 3)); for (var by = 0; by < h; by += k) for (var bx = 0; bx < w; bx += k) { var rr = 0, gg = 0, bb = 0, n = 0, yy, xx; for (yy = by; yy < Math.min(h, by + k); yy++) for (xx = bx; xx < Math.min(w, bx + k); xx++) { j = (yy * w + xx) * 4; rr += d[j]; gg += d[j + 1]; bb += d[j + 2]; n++; } rr /= n; gg /= n; bb /= n; for (yy = by; yy < Math.min(h, by + k); yy++) for (xx = bx; xx < Math.min(w, bx + k); xx++) { j = (yy * w + xx) * 4; o[j] = rr; o[j + 1] = gg; o[j + 2] = bb; } } }
    for (var py = 0; py < h; py++) for (var px = 0; px < w; px++) { var dx = x0 + px - x, dy = y0 + py - y; if (dx * dx + dy * dy <= r * r) { i = (py * w + px) * 4; d[i] = o[i]; d[i + 1] = o[i + 1]; d[i + 2] = o[i + 2]; } }
    c.putImageData(id, x0, y0);
  }
  (function () {
    var down = false, last = null;
    function pt(e) { var r = view.getBoundingClientRect(), s = src.width / r.width; return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s, s: s }; }
    view.addEventListener('pointerdown', function (e) {
      if (!src || showOrig) return;
      if (pick) { var p = pt(e), d = src.getContext('2d').getImageData(Math.round(p.x), Math.round(p.y), 1, 1).data; $('#peFrom').value = '#' + [d[0], d[1], d[2]].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); pick = false; stage.classList.remove('pe-pick'); say('Colour picked.'); return; }
      if (tab === 'text' && txt) { var q = pt(e); txt.x = q.x / src.width; txt.y = q.y / src.height; drawAll(); down = 'text'; view.setPointerCapture(e.pointerId); return; }
      if (tab !== 'brush') return; e.preventDefault(); commitLive(false); push(); down = 'brush'; view.setPointerCapture(e.pointerId); last = null; stroke(e);
    });
    function stroke(e) {
      var p = pt(e), r = brush.size / 2 * p.s, ls = last; last = p;
      if (brush.mode === 'draw' && ls) { var c = src.getContext('2d'); c.strokeStyle = brush.color; c.lineWidth = r * 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(ls.x, ls.y); c.lineTo(p.x, p.y); c.stroke(); }
      if (brush.mode === 'draw') dab(p.x, p.y, r, 'draw'); else { if (ls) { var dist = Math.hypot(p.x - ls.x, p.y - ls.y), steps = Math.max(1, Math.ceil(dist / (r * .6))); for (var i = 1; i <= steps; i++) dab(ls.x + (p.x - ls.x) * i / steps, ls.y + (p.y - ls.y) * i / steps, r, brush.mode); } else dab(p.x, p.y, r, brush.mode); }
      vctx.drawImage(src, 0, 0, view.width, view.height);
    }
    view.addEventListener('pointermove', function (e) {
      if (down === 'brush') stroke(e); else if (down === 'text') { var q = pt(e); txt.x = clamp(q.x / src.width, 0, 1); txt.y = clamp(q.y / src.height, 0, 1); drawAll(); }
    });
    var up = function () { if (down === 'brush') { buildSmall(); sizeNote(); syncBtns(); track('brush'); } down = false; last = null; };
    view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
  })();

  /* ---------- export ---------- */
  function fmtSet(f) { fmt = f; $$('[data-fmt]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.fmt === f ? 'true' : 'false'); }); $('#peQWrap').hidden = f === 'image/png'; estimate(); }
  var estT; function estimate() {
    clearTimeout(estT); if (!src) return; estT = setTimeout(function () { var c = flatOf(adjDirty() ? adjusted(src) : src); c.toBlob(function (b) { if (b) $('#peEst').textContent = 'File size about ' + (b.size > 1048576 ? (b.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b.size / 1024)) + ' KB'); }, fmt, +$('#peQ').value / 100); }, 250);
  }
  function flatOf(c) { if (fmt !== 'image/jpeg') return c; var o = mk(c.width, c.height), x = o.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0); return o; }
  function flat() { commitLive(false); return flatOf(src); }
  function download() {
    if (!src) return; var c = flat(); c.toBlob(function (b) {
      if (!b) { say('Could not save that picture.'); return; } var a = document.createElement('a'), ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[fmt];
      a.href = URL.createObjectURL(b); a.download = origName + '-edited.' + ext; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); say('Downloaded ' + a.download); track('download');
    }, fmt, +$('#peQ').value / 100);
  }
  function copyImg() {
    if (!src) return; commitLive(false); src.toBlob(function (b) { try { navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]).then(function () { say('Copied to the clipboard.'); }, function () { say('Your browser blocked copying. Use Download instead.'); }); } catch (e) { say('Your browser cannot copy pictures. Use Download instead.'); } }, 'image/png');
  }

  /* ---------- tabs and wiring ---------- */
  function setTab(t) {
    if (src && t !== 'adjust' && t !== 'filters') commitLive(false);
    tab = t; $$('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false'); b.tabIndex = b.dataset.tab === t ? 0 : -1; });
    $$('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== t; }); stage.classList.toggle('pe-brush', t === 'brush');
    if (!src) return; if (t === 'crop' && !crop) startCrop(); if (t === 'text') { if (!txt) { txt = null; readText(); } } else if (txt) { txt = null; }
    drawAll();
  }
  $$('[data-tab]').forEach(function (b) {
    b.addEventListener('click', function () { setTab(b.dataset.tab); });
    b.addEventListener('keydown', function (e) { var tabs = $$('[data-tab]'), i = tabs.indexOf(b); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); setTab(n.dataset.tab); } });
  });
  var drop = $('#peDrop'), file = $('#peFile');
  file.addEventListener('change', function () { openFile(file.files[0]); file.value = ''; });
  ['dragenter', 'dragover'].forEach(function (ev) { root.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { root.addEventListener(ev, function () { drop.classList.remove('over'); }); });
  root.addEventListener('drop', function (e) { e.preventDefault(); if (e.dataTransfer.files[0]) openFile(e.dataTransfer.files[0]); });
  document.addEventListener('paste', function (e) { var it = e.clipboardData && Array.prototype.find.call(e.clipboardData.items, function (i) { return /^image\//.test(i.type); }); if (it) { e.preventDefault(); openFile(it.getAsFile()); } });
  $('#peNew').addEventListener('click', function () { file.click(); });
  $('#peUndo').addEventListener('click', undo); $('#peRedo').addEventListener('click', redoIt);
  $('#peReset').addEventListener('click', function () { if (!orig) return; push(); src = copy(orig); afterChange(); setTab(tab); say('Back to the original picture.'); });
  var cmp = $('#peCmp'); ['pointerdown', 'keydown'].forEach(function (ev) { cmp.addEventListener(ev, function (e) { if (ev === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return; showOrig = true; drawAll(); }); });
  ['pointerup', 'pointerleave', 'keyup', 'blur'].forEach(function (ev) { cmp.addEventListener(ev, function () { if (showOrig) { showOrig = false; drawAll(); } }); });
  document.addEventListener('keydown', function (e) { if (!src || !(e.ctrlKey || e.metaKey) || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return; if (e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redoIt() : undo(); } else if (e.key.toLowerCase() === 'y') { e.preventDefault(); redoIt(); } });
  $$('[data-op]').forEach(function (b) { b.addEventListener('click', function () { var o = b.dataset.op; if (o === 'fh' || o === 'fv' || o === 'rl' || o === 'rr') transform(o); else if (o === 'inv') invertAll(); }); });
  $$('[data-asp]').forEach(function (b) { b.addEventListener('click', function () { aspect = +b.dataset.asp; $$('[data-asp]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); if (!crop) startCrop(); else fitAspect(); }); });
  $('#peApplyCrop').addEventListener('click', function () { applyCrop(false); });
  $('#peCircle').addEventListener('click', function () { applyCrop(true); });
  $('#peStr').addEventListener('input', function () { $('#peStrV').textContent = this.value; });
  $('#peStrGo').addEventListener('click', function () { var v = +$('#peStr').value; if (v) { straighten(v); $('#peStr').value = 0; $('#peStrV').textContent = '0'; } });
  $$('[data-adj]').forEach(function (r) { r.addEventListener('input', function () { adj[r.dataset.adj] = +r.value; var o = $('#' + r.id + 'V'); if (o) o.textContent = r.value; drawAll(); }); });
  $('#peAuto').addEventListener('click', function () {
    if (!small) return; var d = small.getContext('2d').getImageData(0, 0, small.width, small.height).data, lo = 255, hi = 0, hist = new Array(256).fill(0), i, n = 0;
    for (i = 0; i < d.length; i += 16) { var l = Math.round(.299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]); hist[l]++; n++; }
    var acc = 0; for (i = 0; i < 256; i++) { acc += hist[i]; if (acc > n * .01) { lo = i; break; } } acc = 0; for (i = 255; i >= 0; i--) { acc += hist[i]; if (acc > n * .01) { hi = i; break; } }
    var mean = 0; for (i = 0; i < 256; i++) mean += i * hist[i]; mean /= n; adj.contrast = clamp(Math.round((255 / Math.max(40, hi - lo) - 1) * 60), 0, 60); adj.bright = clamp(Math.round((125 - mean) / 2.55 * .6), -30, 30); adj.sat = 12;
    $$('[data-adj]').forEach(function (r) { r.value = adj[r.dataset.adj]; var o = $('#' + r.id + 'V'); if (o) o.textContent = r.value; }); drawAll(); say('Auto enhance set the sliders. Adjust them if you like.');
  });
  $('#peApplyAdj').addEventListener('click', function () { commitLive(false); say('Applied.'); });
  $('#peResetAdj').addEventListener('click', function () { resetAdj(true); });
  $$('[data-filter]').forEach(function (b) { b.addEventListener('click', function () { adj.filter = b.dataset.filter; $$('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawAll(); }); });
  $('#peFi').addEventListener('input', function () { adj.fi = +this.value; $('#peFiV').textContent = this.value; drawAll(); });
  ['peTxt', 'peFont', 'peTxtSize', 'peTxtColor', 'peBold', 'peStroke', 'peStrokeColor'].forEach(function (id) { $('#' + id).addEventListener('input', function () { if (tab === 'text') readText(); if (id === 'peTxtSize') $('#peTxtSizeV').textContent = this.value; }); });
  $('#peTxtGo').addEventListener('click', applyText);
  $$('[data-bm]').forEach(function (b) { b.addEventListener('click', function () { brush.mode = b.dataset.bm; $$('[data-bm]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); $('#peBrushColorWrap').hidden = brush.mode !== 'draw'; }); });
  $('#peBs').addEventListener('input', function () { brush.size = +this.value; $('#peBsV').textContent = this.value; });
  $('#peBc').addEventListener('input', function () { brush.color = this.value; });
  var lock = true, ratio = 1;
  $('#peLock').addEventListener('change', function () { lock = this.checked; });
  $('#peW').addEventListener('input', function () { if (lock && src) $('#peH').value = Math.round(this.value * src.height / src.width); });
  $('#peH').addEventListener('input', function () { if (lock && src) $('#peW').value = Math.round(this.value * src.width / src.height); });
  $('#peResize').addEventListener('click', function () { resize(+$('#peW').value, +$('#peH').value); });
  $$('[data-pct]').forEach(function (b) { b.addEventListener('click', function () { if (src) resize(src.width * b.dataset.pct / 100, src.height * b.dataset.pct / 100); }); });
  $$('[data-long]').forEach(function (b) { b.addEventListener('click', function () { if (!src) return; var k = b.dataset.long / Math.max(src.width, src.height); resize(src.width * k, src.height * k); }); });
  $('#pePxGo').addEventListener('click', function () { pixelateAll(+$('#pePx').value); });
  $('#pePx').addEventListener('input', function () { $('#pePxV').textContent = this.value; });
  $('#peTol').addEventListener('input', function () { $('#peTolV').textContent = this.value; });
  $('#peRep').addEventListener('click', function () { recolor($('#peFrom').value, $('#peTo').value, +$('#peTol').value, false); });
  $('#peClr').addEventListener('click', function () { recolor($('#peFrom').value, $('#peTo').value, +$('#peTol').value, true); });
  $('#pePick').addEventListener('click', function () { pick = true; stage.classList.add('pe-pick'); say('Click the colour you want on the picture.'); });
  $('#peSplit').addEventListener('click', function () { splitGrid(clamp(+$('#peRows').value || 1, 1, 10), clamp(+$('#peCols').value || 1, 1, 10)); });
  $$('[data-fmt]').forEach(function (b) { b.addEventListener('click', function () { fmtSet(b.dataset.fmt); }); });
  $('#peQ').addEventListener('input', function () { $('#peQV').textContent = this.value; estimate(); });
  $('#peSave').addEventListener('click', download); $('#peCopy').addEventListener('click', copyImg);
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (src) drawAll(); }, 120); });
  syncBtns(); setTab('crop'); fmtSet('image/png');
})();

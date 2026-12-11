/* Shared site script: clean-URL routing in preview, analytics, focus trap. Loaded in <head> of every page. */
(function () {
  var ROUTES = {
    '/': '/pages/site/Portfolio.dc.html',
    '/portfolio': '/pages/work/Proof-v3.dc.html',
    '/case-studies': '/pages/work/Case-Studies.dc.html',
    '/services': '/pages/services/Services.dc.html',
    '/tech-consultant': '/pages/services/Tech-Consultant.dc.html',
    '/ui-ux-design': '/pages/services/UI-UX-Design.dc.html',
    '/seo-consultant': '/pages/services/SEO-Consultant.dc.html',
    '/freelance-project-manager': '/pages/services/Freelance-Project-Manager.dc.html',
    '/image-license': '/pages/site/Image-License.dc.html',
    '/contact': '/pages/site/Contact.dc.html',
    '/terms': '/pages/legal/Legal-Terms.dc.html',
    '/privacy': '/pages/legal/Legal-Privacy.dc.html',
    '/cookies': '/pages/legal/Legal-Cookies.dc.html',
    '/full-stack-developer': '/pages/services/Full-Stack-Developer.dc.html',
    '/wordpress-webflow-developer': '/pages/services/Wordpress-Webflow-Developer.dc.html',
    '/shopify-developer': '/pages/services/Shopify-Developer.dc.html',
    '/how-this-site-was-built': '/pages/site/How-This-Site-Was-Built.dc.html',
    '/work-liquid-iv': '/pages/work/Work-Liquid-IV.dc.html',
    '/work-talenti': '/pages/work/Work-Talenti.dc.html',
    '/work-storynest': '/pages/work/Work-StoryNest.dc.html',
    '/work-ceat-specialty': '/pages/work/Work-CEAT-Specialty.dc.html',
    '/tools': '/pages/tools/Tools-v3.dc.html',
    '/tools/pad': '/pages/tools/Tools-Pad-v2.dc.html',
    '/tools/url-shortener': '/pages/tools/Tools-Shortener.dc.html',
    '/tools/image-resizer': '/pages/tools/Tools-Image.dc.html',
    '/tools/lorem-ipsum-generator': '/pages/tools/Tools-Lorem.dc.html',
    '/tools/qr-code-generator': '/pages/tools/Tools-QR.dc.html',
    '/tools/qr-code-checker': '/pages/tools/Tools-QR-Check.dc.html',
    '/tools/website-launch-checklist': '/pages/tools/Tools-Checklist.dc.html',
    '/tools/exif-remover': '/pages/tools/Tools-Exif.dc.html',
    '/tools/exif-editor': '/pages/tools/Tools-ExifEditor.dc.html',
    '/tools/morse-code-translator': '/pages/tools/Tools-Morse.dc.html',
    '/tools/dice-roller': '/pages/tools/Tools-Dice.dc.html',
    '/tools/time-card-calculator': '/pages/tools/Tools-TimeCard.dc.html',
    '/tools/text-compare': '/pages/tools/Tools-TextCompare.dc.html',
    '/tools/random-word-generator': '/pages/tools/Tools-RandomWord.dc.html',
    '/tools/image-flip-invert-pixelate': '/pages/tools/Tools-ImageFx.dc.html',
    '/tools/favicon-generator': '/pages/tools/Tools-Favicon.dc.html',
    '/tools/secret-santa-generator': '/pages/tools/Tools-SecretSanta.dc.html',
    '/tools/image-converter-webp-png-jpg': '/pages/tools/Tools-ImageConvert.dc.html',
    '/tools/bingo-card-generator': '/pages/tools/Tools-Bingo.dc.html',
    '/tools/kruti-dev-to-unicode-converter': '/pages/tools/Tools-KrutiDev.dc.html',
    '/tools/stylish-name-generator': '/pages/tools/Tools-StylishName.dc.html',
    '/tools/signature-maker': '/pages/tools/Tools-Signature.dc.html',
    '/tools/click-speed-test': '/pages/tools/Tools-ClickSpeed.dc.html',
    '/tools/mic-webcam-keyboard-test': '/pages/tools/Tools-DeviceTest.dc.html',
    '/tools/audio-trimmer': '/pages/tools/Tools-AudioTrimmer.dc.html',
    '/tools/image-color-picker': '/pages/tools/Tools-ColorPicker.dc.html',
    '/tools/barcode-generator': '/pages/tools/Tools-Barcode.dc.html',
    '/tools/text-to-handwriting-converter': '/pages/tools/Tools-Handwriting.dc.html',
    '/tools/cgpa-to-percentage-calculator': '/pages/tools/Tools-CGPA.dc.html',
    '/tools/character-counter': '/pages/tools/Tools-CharCount.dc.html',
    '/tools/file-hash-checker': '/pages/tools/Tools-Hash.dc.html',
    '/tools/pdf-merge-split-sign': '/pages/tools/Tools-PDF.dc.html',
    '/tools/age-and-date-calculator': '/pages/tools/Tools-AgeDate.dc.html',
    '/tools/online-timer': '/pages/tools/Tools-Timers.dc.html',
    '/tools/compress-pdf-to-size': '/pages/tools/Tools-PDFCompress.dc.html',
    '/tools/image-to-pdf': '/pages/tools/Tools-ImageToPDF.dc.html',
    '/tools/pdf-to-jpg': '/pages/tools/Tools-PDFToJPG.dc.html',
    '/tools/background-remover': '/pages/tools/Tools-BgRemover.dc.html',
    '/tools/exam-photo-resizer': '/pages/tools/Tools-Exam.dc.html',
    '/tools/resume-keyword-matcher': '/pages/tools/Tools-Match.dc.html',
    '/tools/robots-txt-generator': '/pages/tools/Tools-Robots.dc.html',
    '/tools/llms-txt-generator': '/pages/tools/Tools-Llms.dc.html',
    '/tools/json-ld-schema-generator': '/pages/tools/Tools-Schema.dc.html',
    '/tools/llm-token-counter': '/pages/tools/Tools-Tokens.dc.html',
    '/tools/p2p-file-sharing': '/pages/tools/Tools-P2P.dc.html',
    '/tools/password-generator': '/pages/tools/Tools-Password.dc.html',
    '/tools/time-zone-meeting-planner': '/pages/tools/Tools-Timezone.dc.html',
    '/tools/project-estimate-calculator': '/pages/tools/Tools-Estimate.dc.html',
    '/tools/project-management-tool': '/pages/tools/Tools-Board.dc.html',
    '/tools/online-whiteboard': '/pages/tools/Tools-Whiteboard.dc.html',
    '/tools/raci-matrix-builder': '/pages/tools/Tools-RACI.dc.html',
    '/tools/invoice-generator': '/pages/tools/Tools-Invoice.dc.html',
    '/tools/sop-maker': '/pages/tools/sop/Tools-SOP.dc.html',
    '/tools/sop-maker/build': '/pages/tools/sop/Tools-SOP-Build.dc.html',
    '/tools/sop-maker/templates': '/pages/tools/sop/Tools-SOP-Templates.dc.html',
    '/tools/sop-maker/guide': '/pages/tools/sop/Tools-SOP-Guide.dc.html',
    '/tools/resume-maker': '/pages/tools/resume/Tools-Resume.dc.html',
    '/tools/resume-maker/build': '/pages/tools/resume/Tools-Resume-Build.dc.html',
    '/tools/resume-maker/templates': '/pages/tools/resume/Tools-Resume-Templates.dc.html',
    '/tools/resume-maker/examples': '/pages/tools/resume/Tools-Resume-Examples.dc.html',
    '/tools/resume-maker/guide': '/pages/tools/resume/Tools-Resume-Guide.dc.html',
    '/tools/resume-maker/examples/software-engineer': '/pages/tools/resume/Tools-Resume-Ex-SoftwareEngineer.dc.html',
    '/tools/resume-maker/examples/ux-ui-designer': '/pages/tools/resume/Tools-Resume-Ex-UxUiDesigner.dc.html',
    '/tools/resume-maker/examples/project-manager': '/pages/tools/resume/Tools-Resume-Ex-ProjectManager.dc.html',
    '/tools/resume-maker/examples/data-analyst': '/pages/tools/resume/Tools-Resume-Ex-DataAnalyst.dc.html',
    '/tools/resume-maker/examples/marketing-manager': '/pages/tools/resume/Tools-Resume-Ex-MarketingManager.dc.html',
    '/tools/resume-maker/examples/sales-manager': '/pages/tools/resume/Tools-Resume-Ex-SalesManager.dc.html',
    '/tools/resume-maker/examples/mechanical-engineer': '/pages/tools/resume/Tools-Resume-Ex-MechanicalEngineer.dc.html',
    '/tools/resume-maker/examples/graduate': '/pages/tools/resume/Tools-Resume-Ex-Graduate.dc.html'
  };
  // Set a GA4 measurement ID (e.g. 'G-XXXXXXX') to enable Google Analytics. Vercel Web Analytics loads automatically in production.
  var GA_ID = 'G-H9J2D0RHRT';
  // Microsoft Clarity (session replay and heatmaps). Production only, loaded when idle, and not on the pages where visitors type their own
  // text or personal details (notepad, resume and SOP builders, invoice, file sharing), because those pages promise the data stays on the device.
  var CLARITY_ID = 'yr4j64clj0';
  var NO_CLARITY = /^\/tools\/(pad|invoice-generator|resume-maker\/build|sop-maker\/build|password-generator|exif-remover|exif-editor|text-compare|image-flip-invert-pixelate|image-converter-webp-png-jpg|favicon-generator|secret-santa-generator|time-card-calculator|kruti-dev-to-unicode-converter|signature-maker|mic-webcam-keyboard-test|audio-trimmer|image-color-picker|barcode-generator|text-to-handwriting-converter|cgpa-to-percentage-calculator|character-counter|file-hash-checker|pdf-merge-split-sign|compress-pdf-to-size|image-to-pdf|pdf-to-jpg|background-remover|exam-photo-resizer|resume-keyword-matcher|llm-token-counter|p2p-file-sharing|estimate|project-estimate-calculator|project-management-tool|online-whiteboard)/;

  var dev = /\.dc\.html$/.test(location.pathname);
  window.__apRoute = function (p) {
    if (!dev) return p;
    var h = p.split('#'), f = ROUTES[h[0]];
    return f ? f + (h[1] ? '#' + h[1] : '') : p;
  };

  // ---- analytics ----
  window.dataLayer = window.dataLayer || [];
  window.apTrack = function (name, props) {
    props = props || {};
    props.page = location.pathname;
    window.dataLayer.push(Object.assign({ event: name }, props));
    if (window.gtag) window.gtag('event', name, props);
    if (window.va) window.va('event', { name: name, data: props });
    if (window.apJourney) window.apJourney.event(name, props);
    if (dev && window.console) console.info('[track]', name, props);
  };
  // A short, first-party session trail explains how someone arrived at a brief
  // (for example: blog → tool → service → contact). It never stores typed text,
  // names, emails or third-party URLs, and disappears when the tab is closed.
  var JOURNEY_KEY = 'apJourneyV1';
  function journeyRead() { try { return JSON.parse(sessionStorage.getItem(JOURNEY_KEY) || 'null'); } catch (e) { return null; } }
  function journeyWrite(v) { try { sessionStorage.setItem(JOURNEY_KEY, JSON.stringify(v)); } catch (e) {} }
  var journey = journeyRead() || { v: 1, entry: location.pathname, started: Date.now(), steps: [] };
  function journeyStep(kind, target) {
    var step = { k: String(kind || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 36), p: location.pathname, t: Math.min(86399, Math.round((Date.now() - journey.started) / 1000)) };
    if (target) step.to = String(target).replace(/[^a-z0-9_?&=/#.-]/gi, '').slice(0, 120);
    var last = journey.steps[journey.steps.length - 1];
    if (last && last.k === step.k && last.p === step.p && last.to === step.to) return;
    journey.steps.push(step); journey.steps = journey.steps.slice(-18); journeyWrite(journey);
  }
  window.apJourney = {
    event: function (name, props) { if (/^(tool_open|case_study_open|proof_open|case_studies_open|build_guide_open|book_call|brief_sent|newsletter_signup)$/.test(name)) journeyStep(name, props && props.href); },
    snapshot: function () { return JSON.stringify({ entry: journey.entry, steps: journey.steps.slice(-12) }); }
  };
  journeyStep('view');
  /* ---- consent: Google Analytics and Clarity are separate choices, both off until the visitor turns them on ----
     Stored in localStorage apConsent as { v: 2, s: { stats, replay }, a, p, t }. A choice lasts 12 months, then the panel asks again.
     A v1 "reject" (one Accept/Reject choice) is kept as a reject; a v1 "accept" is asked again, because it did not name each tool. */
  var CONSENT_KEY = 'apConsent', POLICY_V = '2026-11-07', YEAR = 365 * 864e5;
  var gpc = navigator.globalPrivacyControl === true;   // a Global Privacy Control signal counts as "reject all"
  function getConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null'), age = c && Date.now() - (+c.t || 0);
      if (!c || !(age >= 0 && age < YEAR)) return null;
      if (c.v === 2 && c.s) return { s: { stats: c.s.stats === true, replay: c.s.replay === true }, t: c.t };
      if (c.a === false) return { s: { stats: false, replay: false }, t: c.t };
    } catch (e) { /* no stored choice */ }
    return null;
  }
  function setConsent(s) {
    s = { stats: !!s.stats, replay: !!s.replay };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: 2, s: s, a: s.stats || s.replay, p: POLICY_V, t: Date.now() })); } catch (e) {}
  }
  function allowed(k) { var c = getConsent(); return !gpc && !!(c && c.s[k]); }
  function whenIdle(fn, ms) {
    var done = false, run = function () { if (done) return; done = true; fn(); };
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { addEventListener(ev, run, { once: true, passive: true }); });
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: ms }); else setTimeout(run, ms - 1000);
  }
  var gaOn = false, clOn = false;
  function startAnalytics() {
    if (dev) return;
    if (GA_ID && !gaOn && allowed('stats')) {
      gaOn = true; window['ga-disable-' + GA_ID] = false;
      if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'granted' });
      else {
        // GA is queued now and its script loads when the page is idle, so it never competes with first paint.
        // Consent covers statistics only, so advertising storage and signals stay denied.
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
        window.gtag('js', new Date()); window.gtag('config', GA_ID);
        whenIdle(function () { if (!allowed('stats')) return; var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(g); }, 4000);
      }
    }
    if (CLARITY_ID && !clOn && allowed('replay') && !NO_CLARITY.test(location.pathname)) {
      clOn = true;
      if (window.clarity) { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }); return; }
      whenIdle(function () {
        if (!allowed('replay')) { clOn = false; return; }
        (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', CLARITY_ID);
        // Clarity needs an explicit consent signal for visitors in the EEA, UK and Switzerland (enforced since 31 October 2025)
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      }, 9000);
    }
  }
  function dropCookies(re) {
    var host = location.hostname.split('.').slice(-2).join('.');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (re.test(n)) ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d; });
    });
  }
  function stopAnalytics() {
    if (!allowed('stats')) {
      gaOn = false; window['ga-disable-' + GA_ID] = true;
      if (window.gtag) { try { window.gtag('consent', 'update', { analytics_storage: 'denied' }); } catch (e) {} }
      dropCookies(/^(_ga|_gid|_gat)/);
    }
    if (!allowed('replay')) {
      clOn = false;
      if (window.clarity) { try { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }); window.clarity('consent', false); } catch (e) {} }
      dropCookies(/^(_clck|_clsk|MUID|CLID|ANONCHK|SM|_uetsid|_uetvid)/);
    }
  }
  if (!dev) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var v = document.createElement('script'); v.defer = true; v.src = '/_vercel/insights/script.js'; document.head.appendChild(v);   // cookieless
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
    var si = document.createElement('script'); si.defer = true; si.src = '/_vercel/speed-insights/script.js'; document.head.appendChild(si);   // Speed Insights: cookieless page speed scores
    startAnalytics();
  }

  /* ---- privacy choices panel: first layer (Reject all / Choose / Accept all), second layer with a switch per tool ---- */
  function noticeCss() {
    if (document.getElementById('ap-cc-css')) return;
    var st = document.createElement('style'); st.id = 'ap-cc-css';
    st.textContent = '#ap-cc{position:fixed;z-index:95;left:16px;bottom:16px;width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:18px 18px 16px;border-radius:20px;background:rgba(15,20,51,.98);border:1px solid rgba(244,239,230,.18);box-shadow:0 24px 70px rgba(0,0,0,.55);color:#f4efe6;font:400 14px/1.55 Geist,system-ui,sans-serif;animation:apccIn .5s cubic-bezier(.16,1,.3,1) both}'
      + '#ap-cc *{box-sizing:border-box}#ap-cc h2{margin:0 0 6px;font:600 16px/1.2 Geist,system-ui,sans-serif;letter-spacing:-.02em}#ap-cc p{margin:0 0 14px;color:#cfc9d8}#ap-cc a{color:#f5b867;text-decoration:underline;text-underline-offset:3px}'
      + '#ap-cc .apcc-row{display:flex;gap:10px;flex-wrap:wrap}#ap-cc .apcc-row button{flex:1 1 120px;min-height:44px;padding:0 16px;border-radius:999px;font:600 14px Geist,system-ui,sans-serif;cursor:pointer;border:1px solid #f4efe6;background:#f4efe6;color:#1a1420;transition:background .2s,border-color .2s}'
      + '#ap-cc .apcc-row button:hover{background:#fff;border-color:#fff}#ap-cc .apcc-row button[data-cc=choose],#ap-cc .apcc-row button[data-cc=save]{background:rgba(244,239,230,.08);border-color:rgba(244,239,230,.35);color:#f4efe6}#ap-cc .apcc-row button[data-cc=choose]:hover,#ap-cc .apcc-row button[data-cc=save]:hover{background:rgba(244,239,230,.16);border-color:#f4efe6}'
      + '#ap-cc .apcc-list{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}#ap-cc .apcc-item{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;align-items:center;padding:11px 13px;border-radius:14px;background:rgba(244,239,230,.05);border:1px solid rgba(244,239,230,.1)}'
      + '#ap-cc .apcc-item b{font-weight:600;font-size:14px}#ap-cc .apcc-item span{grid-column:1;font-size:12.5px;line-height:1.45;color:#b9b3c6}#ap-cc .apcc-item .apcc-sw{grid-column:2;grid-row:1/span 2}'
      + '#ap-cc .apcc-fixed{grid-column:2;grid-row:1/span 2;font-style:normal;font:500 11px/1 "Geist Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#7ff3e1;white-space:nowrap}'
      + '#ap-cc .apcc-sw{position:relative;display:inline-block;width:46px;height:28px}#ap-cc .apcc-sw input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}'
      + '#ap-cc .apcc-sw i{position:absolute;inset:0;border-radius:99px;background:rgba(244,239,230,.18);transition:background .2s;pointer-events:none}#ap-cc .apcc-sw i:after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#f4efe6;transition:transform .2s cubic-bezier(.16,1,.3,1)}'
      + '#ap-cc .apcc-sw input:checked+i{background:#f5b867}#ap-cc .apcc-sw input:checked+i:after{transform:translateX(18px);background:#1a1420}#ap-cc .apcc-sw input:disabled{cursor:not-allowed}#ap-cc .apcc-sw input:disabled+i{opacity:.45}#ap-cc .apcc-sw input:focus-visible+i{outline:2px solid #7ff3e1;outline-offset:2px}'
      + '#ap-cc:not(.apcc-bar) .apcc-row{position:sticky;bottom:-16px;margin:0 -18px -16px;padding:12px 18px 16px;background:linear-gradient(rgba(15,20,51,.9),#0f1433 30%);border-top:1px solid rgba(244,239,230,.1)}'
      + '#ap-cc .apcc-note{margin:-4px 0 14px;font-size:12.5px;line-height:1.45;color:#b9b3c6}#ap-cc .apcc-note strong{color:#f4efe6}'
      + '@media(max-width:899px){#ap-cc{left:10px;bottom:10px;width:calc(100vw - 20px);max-height:calc(100dvh - 20px);padding:14px 14px 12px;border-radius:16px}#ap-cc h2{font-size:14.5px;margin-bottom:4px}#ap-cc p{font-size:12.5px;line-height:1.45;margin-bottom:10px}#ap-cc .apcc-row{gap:8px}#ap-cc .apcc-row button{flex:1 1 0;min-height:42px;padding:0 10px;font-size:13.5px}#ap-cc .apcc-item{padding:10px 11px}#ap-cc:not(.apcc-bar) .apcc-row{bottom:-12px;margin:0 -14px -12px;padding:10px 14px 12px}}'
      + '@media(min-width:900px){#ap-cc.apcc-bar{left:16px;right:16px;margin:0 auto;width:auto;max-width:1080px;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:2px 28px;padding:14px 14px 14px 22px;border-radius:18px}#ap-cc.apcc-bar h2{grid-column:1;margin:0;font-size:14.5px}#ap-cc.apcc-bar p{grid-column:1;margin:0;font-size:13.5px;line-height:1.5}#ap-cc.apcc-bar .apcc-row{grid-column:2;grid-row:1/span 2;flex-wrap:nowrap}#ap-cc.apcc-bar .apcc-row button{flex:0 0 auto;min-height:42px;padding:0 18px}}'
      + '#ap-cc :focus-visible{outline:2px solid #7ff3e1;outline-offset:2px}@keyframes apccIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){#ap-cc{animation:none}#ap-cc .apcc-sw i,#ap-cc .apcc-sw i:after{transition:none}}';
    document.head.appendChild(st);
  }
  var noticeFrom = null;
  function showNotice(fromFooter, detail) {
    var old = document.getElementById('ap-cc'); if (old) old.remove();
    noticeCss();
    var cur = getConsent(), s = cur ? cur.s : { stats: false, replay: false }, box = document.createElement('div');
    box.id = 'ap-cc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'apcc-h');
    var links = 'More in the <a href="/cookies">cookie policy</a> and the <a href="/privacy">privacy policy</a>.';
    var when = cur ? new Date(cur.t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    if (!detail) {
      box.className = 'apcc-bar';
      box.innerHTML = '<h2 id="apcc-h">Your privacy choices</h2><p>With your OK, I use Google Analytics (pages you visit, device, rough location) and Microsoft Clarity (clicks and scrolls, as heatmaps and replays) to see what works on this site. Both stay off unless you turn them on, and every tool works without them. ' + links + '</p>'
        + '<div class="apcc-row"><button type="button" data-cc="reject">Reject all</button><button type="button" data-cc="choose">Choose</button><button type="button" data-cc="accept">Accept all</button></div>';
    } else {
      var sw = function (k, on) { return '<label class="apcc-sw"><input type="checkbox" role="switch" data-k="' + k + '"' + (on ? ' checked' : '') + (gpc ? ' disabled' : '') + ' aria-describedby="apcc-' + k + '"><i></i></label>'; };
      box.innerHTML = '<h2 id="apcc-h">Privacy choices</h2>'
        + '<p>Turn each tool on or off. You can change this at any time from Cookie settings at the bottom of every page, and turning a tool off is as quick as turning it on.</p>'
        + (gpc ? '<p class="apcc-note"><strong>Your browser sends a Global Privacy Control signal</strong>, so both stay off on this site.</p>' : '')
        + (cur ? '<p class="apcc-note">Your choice was saved on ' + when + '.</p>' : '')
        + '<ul class="apcc-list">'
        + '<li class="apcc-item"><b id="apcc-l-st">Statistics: Google Analytics</b><span id="apcc-stats">Pages you visit, how you found the site, your device and browser, and your approximate location. Sets cookies (_ga) for up to two years. Never used for ads.</span>' + sw('stats', s.stats) + '</li>'
        + '<li class="apcc-item"><b>Heatmaps and replays: Microsoft Clarity</b><span id="apcc-replay">How you click, scroll and move on a page. Sets cookies (_clck, _clsk) for up to a year. Switched off on tools where you type your own text.</span>' + sw('replay', s.replay) + '</li>'
        + '<li class="apcc-item"><b>Needed for the site</b><span>Remembers this choice, your drafts, settings and the tools you open, in your own browser. Never sent to me.</span><em class="apcc-fixed">Always on</em></li>'
        + '<li class="apcc-item"><b>Cookieless counts</b><span>Ahrefs and Vercel count page views and page speed with no cookies and nothing that identifies you.</span><em class="apcc-fixed">Always on</em></li>'
        + '</ul><p class="apcc-note">Under 18? Please leave both off. ' + links + '</p>'
        + '<div class="apcc-row"><button type="button" data-cc="reject">Reject all</button><button type="button" data-cc="save">Save choices</button><button type="button" data-cc="accept">Accept all</button></div>';
    }
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-cc]'); if (!b) return;
      var act = b.getAttribute('data-cc');
      if (act === 'choose') { showNotice(true, true); return; }
      var pick = act === 'accept' ? { stats: true, replay: true } : act === 'reject' ? { stats: false, replay: false } : {
        stats: !!(box.querySelector('input[data-k=stats]') || {}).checked, replay: !!(box.querySelector('input[data-k=replay]') || {}).checked };
      setConsent(pick); box.remove();
      stopAnalytics(); startAnalytics();
      if (noticeFrom && document.contains(noticeFrom)) { try { noticeFrom.focus(); } catch (e) {} }
      noticeFrom = null;
    });
    box.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && (fromFooter || detail)) { box.remove(); if (noticeFrom) { try { noticeFrom.focus(); } catch (e) {} } noticeFrom = null; } });
    document.body.appendChild(box);
    if (fromFooter || detail) { var f = box.querySelector('input:not([disabled]), button'); if (f) f.focus(); }
  }
  function initNotice() { if (!getConsent() && !gpc) showNotice(false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initNotice); else initNotice();
  document.addEventListener('click', function (ev) { var t = ev.target.closest && ev.target.closest('[data-cookie-settings]'); if (t) { ev.preventDefault(); noticeFrom = t; showNotice(true, true); } });

  /* ---- newsletter forms (footer, tool pages, /newsletter): any form[data-news], its value names the place ---- */
  var T0 = Date.now();
  document.addEventListener('submit', function (ev) {
    var f = ev.target; if (!f || !f.matches || !f.matches('form[data-news]')) return;
    ev.preventDefault();
    var msg = f.querySelector('[data-news-msg]'), btn = f.querySelector('button[type=submit]') || f.querySelector('button'), email = (f.email.value || '').trim();
    var via = (f.getAttribute('data-news') || 'form').replace(/[^a-z0-9-]/g, '').slice(0, 20) || 'form';   // which sign-up place this is (footer, after-use, card, inline, page), so the list shows what works
    var say = function (t, cls) { msg.textContent = t; msg.className = cls || ''; };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say('That email address does not look right.', 'is-err'); f.email.focus(); return; }
    var extra = {}, bad = '';   // answers to the extra fields a pop-up asks for (checked again on the server)
    [].forEach.call(f.querySelectorAll('[data-f],[name=name][data-req]'), function (n) { var v = n.type === 'checkbox' ? (n.checked ? 'yes' : '') : (n.value || '').trim(); if (n.getAttribute('data-f')) extra[n.getAttribute('data-f')] = v; if (n.getAttribute('data-req') && !v && !bad) bad = n.getAttribute('data-label') || 'this field'; });
    if (bad) { say('Please fill in: ' + bad + '.', 'is-err'); return; }
    btn.disabled = true; say('Sending…');
    window.apToken().then(function (tk) {
      if (!tk && window.apTokenStuck) return { ok: false, j: { error: VERIFY_MSG } };
      return fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email, hp: f.hp.value, ts: T0, page: location.pathname, via: via, fields: extra, name: ((f.elements['name'] && f.elements['name'].value) || '').trim().slice(0, 60), cf: tk }) }).then(asResult);
    })
      .then(function (x) {
        btn.disabled = false;
        if (!x.ok) return say(x.j.error || 'Could not subscribe. Please try again later.', 'is-err');
        f.email.value = ''; if (f.elements['name']) f.elements['name'].value = ''; say((f.getAttribute('data-ok') && /^You are subscribed/.test(x.j.message || '') ? f.getAttribute('data-ok') : x.j.message) || 'You are subscribed.', 'is-ok');
        try { localStorage.setItem('apNlDone', '1'); } catch (e) { /* storage off: the prompts may ask again, nothing breaks */ }
        if (window.apTrack) window.apTrack('newsletter_signup', { via: via });
      })
      .catch(function () { btn.disabled = false; say('Could not reach the server. Please try again later.', 'is-err'); });
  });
  /* ---- Cloudflare Turnstile (optional): runs only when TURNSTILE_SITEKEY is set in Vercel; stays invisible unless Cloudflare needs a click ---- */
  var tsLoading = null, tsWidget = null, tsKey = '', tsResolve = null, tsCache = null;
  window.apVerifyMsg = 'Please tick the small "Verify you are human" box at the bottom right, then press send again.';
  window.apTokenStuck = false;   // true when the check is still waiting for a tick after the wait: forms must not send without a token then
  var VERIFY_MSG = 'Please tick the small "Verify you are human" box at the bottom right, then press send again.';
  function tsLoad() {
    if (tsLoading) return tsLoading;
    tsLoading = fetch('/api/config').then(function (r) { return r.json(); }).then(function (c) {
      if (!c.turnstile) return null; tsKey = c.turnstile;
      return new Promise(function (ok) {
        var sc = document.createElement('script'); sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; sc.async = true;
        sc.onload = function () { ok(window.turnstile || null); }; sc.onerror = function () { ok(null); }; setTimeout(function () { ok(null); }, 8000); document.head.appendChild(sc);
      });
    }).catch(function () { return null; });
    return tsLoading;
  }
  document.addEventListener('focusin', function f(e) { if (e.target && e.target.closest && e.target.closest('form')) { document.removeEventListener('focusin', f); tsLoad(); } });
  window.apToken = function () {
    window.apTokenStuck = false;
    if (tsCache && Date.now() - tsCache.t < 240000) { var c = tsCache.tok; tsCache = null; return Promise.resolve(c); }   // the visitor ticked after we stopped waiting: tokens last 5 minutes and work once
    return tsLoad().then(function (t) {
      if (!t) return '';   // Turnstile is not set up or could not load: the server scores a missing token as a warning sign
      return new Promise(function (resolve) {
        var done = false, fin = function (v, timedOut) { if (!done) { done = true; tsResolve = null; window.apTokenStuck = !!timedOut && !v; resolve(v || ''); } };
        tsResolve = fin;
        var box = document.getElementById('ap-ts');
        if (!box) { box = document.createElement('div'); box.id = 'ap-ts'; box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:96'; document.body.appendChild(box); }
        var onTok = function (tok) { if (tsResolve) tsResolve(tok); else tsCache = { tok: tok, t: Date.now() }; };
        if (tsWidget === null) tsWidget = t.render(box, { sitekey: tsKey, execution: 'execute', appearance: 'interaction-only', callback: onTok, 'error-callback': function () { if (tsResolve) tsResolve(''); } });
        else t.reset(tsWidget);
        t.execute(tsWidget);
        setTimeout(function () { fin('', true); }, 8000);
      });
    });
  };
  function asResult(r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); }
  // shared by every brief form: same rules as the newsletter (honeypot, time check, JSON POST, inline result)
  window.apSend = function (d) {
    d.hp = ''; d.ts = T0; d.page = location.pathname;
    if (window.apJourney) d.journey = window.apJourney.snapshot();
    try { var rf = new URL(document.referrer); d.ref = rf.origin === location.origin ? rf.pathname : rf.hostname; } catch (e) { /* no referrer */ }
    return window.apToken().then(function (tk) {
      if (!tk && window.apTokenStuck) return { ok: false, j: { error: VERIFY_MSG } };   // never send without a token while the check is waiting for a tick
      d.cf = tk; return fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }).then(asResult);
    })
      .catch(function () { return { ok: false, j: { error: 'Could not reach the server. Please try again, or email hello@aashishpandey.com.' } }; });
  };
  function classify(a) {
    var h = a.getAttribute('href') || '', t = (a.textContent || '').trim();
    if (a.getAttribute('data-track')) return a.getAttribute('data-track');
    if (/bookings\.cloud\.microsoft/.test(h)) return 'book_call';
    if (/resume\.pdf/i.test(h)) return 'resume_download';
    if (/^mailto:/.test(h)) return /brief/i.test(h) ? 'send_brief' : 'email_click';
    if (/wa\.me/.test(h)) return 'whatsapp_click';
    if (/linkedin\.com/.test(h)) return 'linkedin_click';
    if (h === '#pf-contact' || /^hire me$/i.test(t)) return 'hire_me';
    if (/^\/work-/.test(h)) return 'case_study_open';
    if (/^\/portfolio/.test(h)) return 'proof_open';
    if (/^\/case-studies/.test(h)) return 'case_studies_open';
    if (h === '/how-this-site-was-built') return 'build_guide_open';
    if (/^\/tools/.test(h)) return 'tool_open';
    return null;
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a');
    if (!a) return;
    var n = classify(a);
    if (n) window.apTrack(n, { href: a.getAttribute('href'), label: (a.textContent || '').trim().slice(0, 60) });
    var h = a.getAttribute('href') || '';
    if (dev && h.charAt(0) === '/') { var r = window.__apRoute(h); if (r !== h) { e.preventDefault(); location.href = r; } }
  }, true);

  /* ---- free-tool usage counter: no cookies and no ids, one count for the visit and one when the tool is first used ---- */
  if (!dev && /^\/tools\/./.test(location.pathname) && !navigator.webdriver) {
    var ev = function (k) { var d = JSON.stringify({ k: k, p: location.pathname, r: k === 'view' ? document.referrer : '' }); try { if (!(navigator.sendBeacon && navigator.sendBeacon('/api/config?a=ev', d))) fetch('/api/config?a=ev', { method: 'POST', body: d, keepalive: true }); } catch (e) { /* counting must never break a tool */ } };
    ev('view');
    var used = false, onUse = function (e) {
      if (used || !e.target || !e.target.closest || e.target.closest('.ap-nav, .ap-foot, .ap-close, .ap-quotes, .ap-notice, #ap-cc, header, footer')) return;
      if (e.type === 'pointerdown' && !e.target.closest('button, input, select, textarea, label, a[download], [role=button], canvas')) return;
      used = true; ['pointerdown', 'input', 'change'].forEach(function (t) { document.removeEventListener(t, onUse, true); }); ev('use');
    };
    ['pointerdown', 'input', 'change'].forEach(function (t) { document.addEventListener(t, onUse, true); });
  }

  /* ---- content set in the admin: availability line, notice bar, testimonials ---- */
  function applyContent(c) {
    if (!c) return;
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]; }); };
    var n = c.notice && Object.assign({}, c.notice), nk = n ? 'apNotice:' + n.text + '|' + (n.link || '') : '';
    var gone = false; try { gone = !!nk && localStorage.getItem('apNoticeX') === nk; } catch (e) { /* show it */ }
    if (n && n.scope === 'tools' && !/^\/tools(\/|$)/.test(location.pathname)) n = null;   // a notice for the tools pages only
    if (n && !gone && location.pathname !== '/' && !document.querySelector('.ap-notice')) {
      var bar = document.createElement('div'); bar.className = 'ap-notice' + (n.style === 'info' || n.style === 'alert' ? ' ap-notice--' + n.style : ''); bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Notice');
      var safe = n.link && /^(https:\/\/|\/)/.test(n.link) ? n.link : '';
      bar.innerHTML = '<span>' + esc(n.text) + '</span>' + (safe ? '<a href="' + esc(safe) + '">' + esc(n.linkText || 'Read more') + '</a>' : '') + '<button type="button" aria-label="Hide this notice">&times;</button>';
      bar.querySelector('button').onclick = function () { bar.remove(); try { localStorage.setItem('apNoticeX', nk); } catch (e) { /* fine */ } };
      document.body.insertBefore(bar, document.body.firstChild);
    }
    fillContent(c);
    // pages drawn from a template render their closing panel after this runs, so fill new copies as they appear
    if (window.MutationObserver && !applyContent.watch) {
      var t = 0;
      applyContent.watch = new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { fillContent(c); }, 60); });
      applyContent.watch.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { applyContent.watch.disconnect(); }, 15000);
    }
  }
  function fillContent(c) {
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]; }); };
    if (c.avail) [].forEach.call(document.querySelectorAll('[data-ap-avail]'), function (el) { if (el.textContent !== c.avail) el.textContent = c.avail; if (c.availStatus) el.setAttribute('data-status', c.availStatus); });
    var cl = c.closing;   // closing panel copy set in the admin; an empty field keeps the built-in text
    if (cl) {
      [].forEach.call(document.querySelectorAll('[data-ap-ch]'), function (h) { var em = h.querySelector('[data-ap-ce]'); if (cl.head) { var tn = h.firstChild; if (tn && tn.nodeType === 3) tn.nodeValue = cl.head + ' '; } if (em && cl.em) em.textContent = cl.em; });
      [].forEach.call(document.querySelectorAll('[data-ap-cp]'), function (p) { if (cl.text) p.textContent = cl.text; });
    }
    var qs = c.quotes || [];
    if (qs.length) [].forEach.call(document.querySelectorAll('[data-ap-quotes]'), function (box) {
      if (box.children.length) return;
      box.innerHTML = qs.map(function (q) {
        var who = [q.role, q.company].filter(Boolean).join(', ');
        return '<figure class="ap-quote">' + (q.rating ? '<span class="ap-quote__stars" aria-label="' + q.rating + ' out of 5">' + new Array(q.rating + 1).join('★') + '</span>' : '') + '<blockquote>' + esc(q.quote) + '</blockquote><figcaption><b>' + esc(q.name) + '</b>' + esc(who) + '</figcaption></figure>';
      }).join('');
      box.hidden = false;
    });
  }
  if (!dev) {
    var loadContent = function () { fetch('/api/config?a=content').then(function (r) { return r.ok ? r.json() : null; }).then(applyContent).catch(function () { /* the built-in text stays */ }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadContent); else loadContent();
  }

  // ---- keep Tab focus inside an open dialog ----
  window.apTrap = function (e, box) {
    if (e.key !== 'Tab' || !box) return;
    var f = box.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1], act = document.activeElement;
    if (!box.contains(act)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && act === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && act === last) { e.preventDefault(); first.focus(); }
  };
})();

/* ---- pop-ups: built in the admin desk (Pop-ups tab) ----
   This file decides IF and WHEN a pop-up shows (rules, triggers, how often); assets/popups.js draws it and is only fetched at the moment one is about to show.
   Settings come from /api/config?a=popups (cached at the edge for 5 minutes). If that call fails or is slow, the built-in newsletter card below applies, so a pop-up never depends on the network.
   Whatever the layout, a pop-up can always be closed (the cross, "No thanks" or Escape), takes no focus, never locks scrolling, waits for the cookie notice on phones,
   for open menus and for typing, and phones get a bottom sheet instead of a blocking card. Storage (in the visitor's own browser, listed in the cookie policy):
   apNlX = when each pop-up was closed (and the settings version), apNlDone = subscribed, apNlSeen = pop-ups shown this visit. */
(function () {
  var DEFBLOCKS = [{ t: 'heading', text: 'New free tools, by email' }, { t: 'text', text: 'At most one email a month, plus one practical tip. Unsubscribe in one click.' }, { t: 'email', placeholder: 'you@example.com' }, { t: 'button', text: 'Subscribe', action: 'subscribe' }, { t: 'links' }];
  var DEFPOP = {
    id: 'news', name: 'Newsletter card', on: true, layout: 'corner-right', look: { theme: 'dusk', accent: 'amber', radius: 'soft', width: 'normal', backdrop: false }, blocks: DEFBLOCKS, success: '', dismiss: 'No thanks',
    rules: { types: { blog: true, services: true, cases: true, tools: true, other: true }, include: [], exclude: ['/', '/portfolio'], devices: { desktop: true, phone: true } },
    triggers: [{ k: 'scroll', n: 40, min: 12 }, { k: 'use', n: 12 }, { k: 'delay', n: 45 }], freq: { perVisit: 1, quietDays: 60, again: 0 },
    style: { bg: '#0f1433', fg: '#f4efe6', mute: '#b9b3c6', line: '#f4efe62e', field: '#f4efe60d', accent: '#f5b867', ink: '#1a1420', link: '#f5b867' }
  };
  var DEF = { on: true, ver: 1, inline: { on: true, head: 'Done. Want the next free tool too?' }, popups: [DEFPOP], never: ['/contact', '/privacy', '/terms', '/cookies', '/image-license', '/newsletter', '/api', '/kd2ozfuew9n4uaciyl1j'] };
  var RV = 1;   // version of assets/popups.js (it is cached for a long time, so bump it when that file changes)
  var ls = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del: function (k) { try { localStorage.removeItem(k); } catch (e) {} } };
  var ss = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} } };
  var path = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  var m0 = /[?&]nl=([a-z0-9]+)/.exec(location.search), force = !!m0, forceId = m0 && m0[1] !== 'show' ? m0[1] : '';   // ?nl=show (or ?nl=<pop-up id>) clears this browser's memory and shows a pop-up after a moment, for testing
  if (force) { ls.del('apNlX'); ls.del('apNlDone'); ss.del('apNlSeen'); }
  var num = function (v, lo, hi, d) { v = Math.round(Number(v)); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
  var okUrl = function (u) { return typeof u === 'string' && /^(https:\/\/|\/(?!\/))[^\s<>"'\\]{0,300}$/.test(u); };
  var txt = function (v, d, n) { return typeof v === 'string' ? v.replace(/[<>]/g, '').slice(0, n) : d; };
  var list = function (a) { return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string' && /^\/[a-z0-9\-_.~\/%]*$/.test(x); }).slice(0, 40) : []; };
  function cleanPopup(p) {   // the server's answer, checked again here
    if (!p || typeof p !== 'object' || !/^[a-z0-9]{3,12}$/.test(p.id || '')) return null;
    var R = p.rules || {}, F = p.freq || {}, L = p.look || {};
    var blocks = (Array.isArray(p.blocks) ? p.blocks : []).slice(0, 14).filter(function (b) { return b && typeof b.t === 'string'; }).map(function (b) {
      var o = { t: b.t, text: txt(b.text, '', 300), placeholder: txt(b.placeholder, '', 40), kind: b.kind, label: txt(b.label, '', 40), required: b.required === true, action: b.action === 'link' ? 'link' : 'subscribe', id: /^f\d$/.test(b.id || '') ? b.id : '', alt: txt(b.alt, '', 120) };
      o.options = Array.isArray(b.options) ? b.options.slice(0, 10).map(function (x) { return txt(x, '', 40); }) : [];
      o.href = okUrl(b.href) ? b.href : ''; o.src = okUrl(b.src) ? b.src : '';
      return o;
    });
    var trig = (Array.isArray(p.triggers) ? p.triggers : []).slice(0, 5).filter(function (t) { return t && /^(load|delay|scroll|exit|use|idle)$/.test(t.k); }).map(function (t) { return { k: t.k, n: num(t.n, 0, 3600, 0), min: num(t.min, 0, 3600, 0) }; });
    if (!blocks.length || !trig.length) return null;
    return { id: p.id, name: txt(p.name, '', 40), on: p.on !== false, layout: p.layout, look: { theme: L.theme, accent: L.accent, radius: L.radius, width: L.width, backdrop: L.backdrop === true }, blocks: blocks, success: txt(p.success, '', 160), dismiss: txt(p.dismiss, 'No thanks', 24) || 'No thanks', style: p.style && typeof p.style === 'object' ? p.style : DEFPOP.style,
      rules: { types: R.types || {}, include: list(R.include), exclude: list(R.exclude), devices: { desktop: !R.devices || R.devices.desktop !== false, phone: !R.devices || R.devices.phone !== false } }, triggers: trig,
      freq: { perVisit: num(F.perVisit, 0, 50, 1), quietDays: num(F.quietDays, 0, 365, 60), again: num(F.again, 0, 3600, 0) } };
  }
  function merge(c) {
    if (!c || typeof c !== 'object' || !Array.isArray(c.popups)) return JSON.parse(JSON.stringify(DEF));   // nothing saved yet, or the call failed: the built-in card
    var o = { on: c.on !== false, ver: num(c.ver, 1, 1e6, 1), inline: { on: !c.inline || c.inline.on !== false, head: txt(c.inline && c.inline.head, DEF.inline.head, 100) || DEF.inline.head }, never: DEF.never, popups: [] };
    o.popups = c.popups.map(cleanPopup).filter(Boolean);
    return o;
  }
  var cur = null, waiting = null;
  function load(cb) {
    if (cur) return cb(cur);
    if (waiting) return waiting.push(cb);
    waiting = [cb];
    var fin = function (c) { if (cur) return; cur = merge(c); var w = waiting; waiting = null; w.forEach(function (f) { try { f(cur); } catch (e) {} }); };
    setTimeout(function () { fin(null); }, 3000);   // slow or failed: the defaults, so the offer never depends on the network
    try { fetch('/api/config?a=popups').then(function (r) { return r.ok ? r.json() : null; }).then(fin).catch(function () { fin(null); }); } catch (e) { fin(null); }
  }
  function typeOf(p) { return /^\/tools(\/|$)/.test(p) ? 'tools' : /^\/blog(\/|$)/.test(p) ? 'blog' : /^\/(services|freelance|full-stack|seo-|shopify|tech-consult|ui-ux|wordpress)/.test(p) ? 'services' : /^\/(case-studies|work(-[a-z0-9-]+)?)(\/|$)/.test(p) ? 'cases' : 'other'; }
  function covers(rule, p) { return rule === '/' ? p === '/' : p === rule || p.indexOf(rule + '/') === 0; }
  var phone = function () { return innerWidth < 760; };
  var toolPage = /^\/tools\/[^/]+(\/build)?$/.test(path) && !/^\/tools\/(resume-maker|sop-maker)$/.test(path);
  var json = function (v) { try { var o = JSON.parse(v); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } };
  function dismissed() {   // { id: time, _v: settings version }, also reading the older "time" and "time:version" forms
    var raw = ls.get('apNlX'), o = json(raw), m;
    if (o) return o;
    if (raw && (m = /^(\d+)(?::(\d+))?$/.exec(raw))) { var r = { _v: +(m[2] || 1) }; r.news = +m[1]; return r; }
    return {};
  }
  function seenMap() { var raw = ss.get('apNlSeen'), o = json(raw); if (o) return o; return raw && /^\d+$/.test(raw) ? { news: +raw } : {}; }
  var seenN = function (id) { return Number(seenMap()[id]) || 0; };
  var hasEmail = function (p) { return p.blocks.some(function (b) { return b.t === 'email'; }); };
  // the page, the device and the rules allow this pop-up (nothing about this visitor's history)
  function allowed(c, p) {
    if (!c.on || !p.on) return false;
    if (c.never.some(function (r) { return covers(r, path); })) return false;
    if (forceId === p.id) return true;
    if (p.rules.exclude.some(function (r) { return covers(r, path); })) return false;
    if (phone() ? !p.rules.devices.phone : !p.rules.devices.desktop) return false;
    var inc = p.rules.include.some(function (r) { return covers(r, path); });
    return p.rules.types[typeOf(path)] !== false || inc;
  }
  function quiet(c, id, q) {
    var d = dismissed(), t = d[id];
    return !!t && (d._v || 1) >= c.ver && Date.now() - t < (q === undefined ? 60 : q) * 864e5;
  }
  function can(c, p, again) {
    if (!allowed(c, p) || (window.matchMedia && matchMedia('print').matches)) return false;
    if (hasEmail(p) && ls.get('apNlDone') === '1') return false;   // already subscribed: only pop-ups with no sign-up box (announcements) can still show
    if (!again && quiet(c, p.id, p.freq.quietDays)) return false;
    return !p.freq.perVisit || seenN(p.id) < p.freq.perVisit;
  }
  function ev(k, id) { try { var d = JSON.stringify({ k: k, s: id, p: path }); if (!(navigator.sendBeacon && navigator.sendBeacon('/api/config?a=pev', d))) fetch('/api/config?a=pev', { method: 'POST', body: d, keepalive: true }); } catch (e) { /* counting must never break a page */ } }
  function mark(c, id) { var m = seenMap(); m[id] = (Number(m[id]) || 0) + 1; ss.set('apNlSeen', JSON.stringify(m)); ev('shown', id); }
  function dismiss(c, id) { var d = dismissed(); if ((d._v || 1) < c.ver) d = {}; d[id] = Date.now(); d._v = c.ver; ls.set('apNlX', JSON.stringify(d)); }
  var lastKey = 0;   // typing: nothing appears while someone is in the middle of it (a text field in focus and a key pressed in the last 3 seconds)
  document.addEventListener('keydown', function () { lastKey = Date.now(); }, true);
  var busy = function () { var a = document.activeElement; return !!(a && (/^(INPUT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable) && !(a.closest && a.closest('#ap-rc')) && Date.now() - lastKey < 3000); };
  var open = null;   // the pop-up on screen: only one at a time

  function loadRenderer(cb) {
    if (window.apPopRender) return cb();
    var s = document.createElement('script'); s.src = '/assets/popups.js?v=' + RV; s.async = true; s.onload = function () { if (window.apPopRender) cb(); }; document.head.appendChild(s);
  }
  function closeNow(c, p, remember) {
    if (!open || open.p !== p) return;
    var o = open; open = null; document.removeEventListener('keydown', o.esc);
    if (o.root.parentNode) o.root.parentNode.removeChild(o.root);
    document.body.style.paddingBottom = o.pad; document.body.style.paddingTop = o.padTop;
    if (remember) { dismiss(c, p.id); ev('dismiss', p.id); }
  }
  function render(c, p, again) {
    loadRenderer(function () {
      if (open || !can(c, p, again)) return;
      var ph = phone(), lay = window.apPopRender.layoutOf(p, ph), tool = toolPage && innerWidth < 900;
      var r = window.apPopRender.build(p, { phone: ph, lift: tool && (lay === 'corner-right' || lay === 'corner-left' || lay === 'sheet'), onClose: function (rem) { closeNow(c, p, rem !== false); if (rem !== false && p.freq.again) later(c, p, p.freq.again * 1000); }, onClick: function () { ev('click', p.id); dismiss(c, p.id); } });
      document.body.appendChild(r.root);
      var cc = document.getElementById('ap-cc');
      if (cc && (lay === 'corner-right' || lay === 'corner-left' || lay === 'sheet' || lay === 'bar-bottom')) { var b = cc.getBoundingClientRect(); r.card.style.bottom = Math.max(lay === 'bar-bottom' ? 0 : 16, innerHeight - b.top + 12) + 'px'; }   // wide screens: just above the cookie notice
      var esc = function (e) { if (e.key === 'Escape') { closeNow(c, p, true); if (p.freq.again) later(c, p, p.freq.again * 1000); } };
      document.addEventListener('keydown', esc);
      open = { p: p, root: r.root, esc: esc, pad: document.body.style.paddingBottom, padTop: document.body.style.paddingTop };
      if (lay === 'bar-bottom') document.body.style.paddingBottom = Math.ceil(r.card.getBoundingClientRect().height) + 'px';   // a bar never hides the end of the page
      if (lay === 'bar-top') document.body.style.paddingTop = Math.ceil(r.card.getBoundingClientRect().height) + 'px';
      mark(c, p.id);
      new MutationObserver(function () { if (r.card.querySelector('[data-news-msg].is-ok')) setTimeout(function () { closeNow(c, p, false); }, 3500); }).observe(r.card, { subtree: true, attributes: true, attributeFilter: ['class'] });
      requestAnimationFrame(function () { r.card.classList.add('is-on'); if (r.bd) r.bd.classList.add('is-on'); });
    });
  }
  // try to show it now; if the visitor is busy (cookie notice on a phone, an open menu, typing, a hidden tab), try again in a few seconds
  function fire(c, p, again, tries) {
    tries = tries || 0;
    if (open || !can(c, p, again)) return;
    var cc = document.getElementById('ap-cc');
    if (tries < 20 && ((cc && innerWidth < 900) || document.querySelector('.ap-nav__dd[open], .ap-nav [aria-expanded="true"]') || busy() || document.hidden)) return void setTimeout(function () { fire(c, p, again, tries + 1); }, 4000);
    render(c, p, again);
  }
  function later(c, p, ms) { setTimeout(function () { fire(c, p, true); }, ms); }

  // wire the triggers of every pop-up that may show on this page
  var signals = {};
  function arm(c, p) {
    var t0 = Date.now(), done = false, at = function (min) { return Math.max(0, (min || 0) * 1000 - (Date.now() - t0)); };
    var go = function () { if (done) return; done = true; fire(c, p, false); };
    p.triggers.forEach(function (t) {
      if (t.k === 'load') setTimeout(go, at(t.min));
      else if (t.k === 'delay') setTimeout(go, at(t.n));
      else if (t.k === 'scroll') {
        var chk = function () {
          if (done) return;
          var d = document.documentElement, max = d.scrollHeight - innerHeight;
          if (max < 300) return;   // a short page: nothing to scroll
          var deep = (window.pageYOffset || d.scrollTop) / max >= Math.min(100, t.n + (innerWidth < 640 && t.n < 90 ? 10 : 0)) / 100, wait = at(t.min);
          if (deep && wait <= 0) go(); else if (deep) setTimeout(chk, wait + 50);
        };
        addEventListener('scroll', chk, { passive: true });
      } else if (t.k === 'exit') {
        document.addEventListener('mouseout', function (e) {   // the pointer leaves through the top of the window (desktop only)
          if (done || e.relatedTarget || e.clientY > 0 || phone() || !(window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches)) return;
          if (at(t.min) <= 0) go();
        });
      } else if (t.k === 'use') {
        if (toolPage) (signals.use = signals.use || []).push(function () { setTimeout(go, Math.max(t.n * 1000, at(t.min))); });
      } else if (t.k === 'idle') {
        var it = null, rearm = function () { clearTimeout(it); if (!done) it = setTimeout(go, Math.max(t.n * 1000, at(t.min))); };
        ['keydown', 'pointerdown', 'mousemove', 'scroll', 'touchstart'].forEach(function (k) { addEventListener(k, rearm, { passive: true }); }); rearm();
      }
    });
    if (force && (!forceId || forceId === p.id)) { done = false; setTimeout(go, 1500); }
  }
  // the first use of a tool: a click on a control, or typing (not the menu, footer or the pop-up itself)
  if (toolPage) {
    var onUse = function (e) {
      var t = e.target; if (!t || !t.closest || t.closest('.ap-nav, .ap-foot, .ap-close, .ap-quotes, .ap-notice, #ap-cc, header, footer, .tl-next, #ap-rc')) return;
      if (e.type === 'pointerdown' && !t.closest('button, input, select, textarea, label, a[download], [role=button], canvas')) return;
      ['pointerdown', 'input', 'change'].forEach(function (k) { document.removeEventListener(k, onUse, true); });
      (signals.use || []).forEach(function (f) { f(); });
    };
    ['pointerdown', 'input', 'change'].forEach(function (k) { document.addEventListener(k, onUse, true); });
  }
  function start() {
    if (/^\/api\//.test(path)) return;
    load(function (c) {
      var ps = c.popups.filter(function (p) { return forceId ? p.id === forceId && allowed(c, p) : can(c, p); });
      if (force && !forceId) ps = ps.slice(0, 1);
      ps.forEach(function (p) { arm(c, p); });
    });
  }

  window.apPop = {
    cfg: load, ev: ev, mark: mark, dismiss: dismiss, force: force,
    // the small offer inside a tool page after copy, download or print (assets/tools.js): once per visit, only where pop-ups are allowed at all
    inlineOk: function (c) { return !!c.on && c.inline.on && ls.get('apNlDone') !== '1' && !open && !quiet(c, 'inline', 60) && !seenN('inline') && !c.never.some(function (r) { return covers(r, path); }); }
  };
  start();
})();

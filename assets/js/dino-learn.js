// MujaSauros learner: a very small habit model that lives on the rider's device.
// Counts and averages only. No network, no model, nothing leaves localStorage (key apDinoLearn).
// It learns which hours the rider shows up, which region they tend to go to next, how long they
// usually stay parked, which kinds of dino chatter they respond to, which lines it already said
// (so it doesn't repeat itself across visits) and a few moments from the last visit.
const KEY = 'apDinoLearn', clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const today = () => Math.floor(Date.now() / 864e5);
const hash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (Math.imul(h, 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };

export function createLearner(store) {
  const d = Object.assign({ v: 1, min: [], tr: {}, stop: { n: 0, avg: 0 }, say: {}, act: {}, hits: 0 }, store.get(KEY, {}));
  if (!Array.isArray(d.min) || d.min.length !== 24) d.min = new Array(24).fill(0);
  d.seen = d.seen || {}; d.liked = d.liked || {};
  // last visit's moments move to prev when a new visit starts
  if (d.now && Object.keys(d.now).length) d.prev = d.now; d.now = {}; d.prev = d.prev || {};
  let cur = null, bet = null, streak = 0, stopT = 0, since = 0, pending = null;

  // halve a count table once it gets big, so old habits fade and new ones can win
  const fade = (o, cap) => { let s = 0; for (const k in o) s += o[k]; if (s > cap) for (const k in o) o[k] = Math.round(o[k] / 2); };

  return {
    data: d,
    save() { since = 0; store.set(KEY, d); },
    // minutes ridden per hour of the day
    time(hour, sec) { d.min[hour] += sec / 60; since += sec; if (since > 30) this.save(); },
    // 'usual' if this hour (+-1) holds a big share of past riding, 'odd' if hardly any
    hourFit(hour) {
      let total = 0; for (const m of d.min) total += m; if (total < 25) return null;
      const share = (d.min[(hour + 23) % 24] + d.min[hour] + d.min[(hour + 1) % 24]) / total;
      return share >= 0.45 ? 'usual' : share <= 0.06 ? 'odd' : null;
    },
    // first-order Markov chain over regions
    region(id) {
      if (id === cur) return null;
      const from = cur; cur = id; d.now.reg = id; if (!from) return null;
      const row = d.tr[from] || (d.tr[from] = {}); row[id] = (row[id] || 0) + 1; fade(row, 60);
      let out = null;
      if (bet) { out = { hit: bet === id, streak: 0 }; streak = out.hit ? streak + 1 : 0; out.streak = streak; if (out.hit) d.hits++; bet = null; }
      return out;
    },
    // the most likely next region, only when the history is solid
    predict(id) {
      const row = d.tr[id]; if (!row) return null;
      let n = 0, best = null; for (const k in row) { n += row[k]; if (!best || row[k] > row[best]) best = k; }
      return n >= 4 && row[best] / n >= 0.5 ? { to: best, p: row[best] / n } : null;
    },
    placeBet(to) { bet = to; },
    // how long the rider usually stays parked (seconds, moving average)
    speed(v, dt) {
      if (v < 0.3) { stopT += dt; return; }
      if (stopT >= 2) { const s = Math.min(stopT, 120), S = d.stop; S.avg = S.n ? S.avg * 0.8 + s * 0.2 : s; S.n++; }
      stopT = 0;
    },
    patience() { const S = d.stop; return S.n < 4 ? 'normal' : S.avg < 7 ? 'short' : S.avg > 25 ? 'long' : 'normal'; },
    // how far the dino wanders from the bike: stays close for riders who never park for long
    roamK() { const p = this.patience(); return p === 'short' ? 0.6 : p === 'long' ? 1.4 : 1; },
    // true when this stop has run about as long as the rider's usual one, so the dino heads back to the bike
    leaving() { return d.stop.n >= 4 && stopT > 3 && stopT >= d.stop.avg * 0.8; },
    // what the rider does to the dino; a reaction soon after a line counts as that line landing
    act(kind, T) {
      d.act[kind] = (d.act[kind] || 0) + 1; fade(d.act, 400);
      if (pending && T - pending.T < 14) { if (pending.cat) d.say[pending.cat][1]++; if (pending.h) d.liked[pending.h] = (d.liked[pending.h] || 0) + 1; pending = null; }
    },
    // raw: the line as written (before {r} style fill-ins), so the same line is recognised next visit
    said(cat, T, raw) {
      if (cat) { const s = d.say[cat] || (d.say[cat] = [0, 0]); s[0]++; if (s[0] > 200) { s[0] = Math.round(s[0] / 2); s[1] = Math.round(s[1] / 2); } }
      pending = { cat, T, h: raw ? hash(raw) : null };
    },
    // line memory: a line said in the last 4 days is stale; one the rider reacted to may come back after 1
    heard(raw) {
      d.seen[hash(raw)] = today(); const ks = Object.keys(d.seen);
      if (ks.length > 400) { const cut = today() - 14; for (const k of ks) if (d.seen[k] < cut) delete d.seen[k]; if (Object.keys(d.seen).length > 400) d.seen = {}; }
    },
    fresh(raw) { const h = hash(raw), s = d.seen[h]; return s == null || today() - s >= (d.liked[h] ? 1 : 4); },
    note(k, v) { d.now[k] = v; },
    // what happened last visit, handed out once
    recall() { const p = d.prev; d.prev = {}; return p; },
    rate(cat) { const s = d.say[cat] || [0, 0]; return (s[1] + 1) / (s[0] + 3); },
    // 80% the topic that lands best, 20% a random one, and anything tried under 3 times goes first
    pick(cats, rnd = Math.random) {
      const fresh = cats.filter(c => (d.say[c] || [0])[0] < 3); if (fresh.length) return fresh[Math.floor(rnd() * fresh.length)];
      if (rnd() < 0.2) return cats[Math.floor(rnd() * cats.length)];
      return cats.reduce((a, b) => this.rate(b) > this.rate(a) ? b : a);
    },
    // chatter gap multiplier: a rider who rarely reacts gets a quieter dino, one who does gets more
    appetite() {
      let shown = 0, hit = 0; for (const k in d.say) { shown += d.say[k][0]; hit += d.say[k][1]; }
      return shown < 12 ? 1 : clamp(2.2 - 3.6 * ((hit + 1) / (shown + 3)), 0.7, 2);
    },
    favAct() {
      let total = 0, top = null; for (const k in d.act) { total += d.act[k]; if (!top || d.act[k] > d.act[top]) top = k; }
      return total >= 6 && d.act[top] / total >= 0.45 ? top : null;
    },
    // things the dino can honestly say about this rider right now
    insights(hour, favReg) {
      const o = [], hf = this.hourFit(hour), fa = this.favAct(), p = this.patience();
      if (hf) o.push('hour_' + hf);
      if (fa) o.push('act_' + fa);
      if (p !== 'normal') o.push('stop_' + p);
      if (favReg) o.push('region');
      return o;
    }
  };
}

// Renders the ride's adventure theme to assets/audio/ride-theme.mp3.
// Everything is synthesized here (no samples, no outside services). Run: node scripts/score/render.cjs
// Needs ffmpeg on the PATH for the mp3 step.
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const SR = 32000, BAR = 2.2, E8 = BAR / 6; // 6/8, dotted quarter ~ 54.5 bpm
let seed = 20261216; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

// D major with a lydian touch. Each chord is one bar: bass first, then voicing.
const C = {
  D9: [50, 57, 61, 64, 66], Bm11: [47, 54, 57, 62, 64], G7s: [43, 50, 54, 59, 61], A9s: [45, 52, 55, 59, 62],
  DF: [42, 50, 57, 62, 66], Em9: [40, 47, 55, 62, 66], G9: [43, 50, 54, 59, 64], A: [45, 52, 57, 61, 64],
};
const P1 = ['D9', 'Bm11', 'G7s', 'A9s', 'DF', 'Em9', 'G9', 'A'];
const P2 = ['G9', 'DF', 'Em9', 'Bm11', 'G7s', 'D9', 'Em9', 'A9s'];
const PB = ['Bm11', 'G9', 'DF', 'A9s', 'Bm11', 'G7s', 'D9', 'A'];
// Melodies: per bar, [eighth, length in eighths, midi]. Pentatonic, so it sits on every chord.
const MA = [[[0, 3, 78], [3, 2, 81], [5, 1, 78]], [[0, 3, 76], [3, 3, 74]], [[0, 2, 71], [2, 2, 74], [4, 2, 78]], [[0, 3, 81], [3, 3, 76]],
  [[0, 2, 74], [2, 1, 78], [3, 3, 83]], [[0, 3, 83], [3, 2, 81], [5, 1, 78]], [[0, 3, 78], [3, 3, 76]], [[0, 4, 76], [4, 2, 74]]];
const MA2 = MA.slice(0, 7).concat([[[0, 6, 74]]]);
const MC = [[[0, 3, 83], [3, 3, 86]], [[0, 3, 86], [3, 2, 85], [5, 1, 81]], [[0, 3, 83], [3, 3, 78]], [[0, 2, 78], [2, 2, 81], [4, 2, 83]],
  [[0, 3, 86], [3, 3, 83]], [[0, 3, 81], [3, 3, 86]], [[0, 2, 83], [2, 2, 81], [4, 2, 78]], [[0, 6, 81]]];
const MB = [[[0, 3, 71], [3, 3, 74]], [[0, 3, 78], [3, 3, 74]], [[0, 3, 81], [3, 3, 78]], [[0, 6, 76]],
  [[0, 3, 74], [3, 3, 78]], [[0, 3, 81], [3, 3, 83]], [[0, 3, 81], [3, 2, 78], [5, 1, 76]], [[0, 6, 74]]];

// Form. Each section: chords, melody, lead instrument, and which layers play (0..1 level).
const FORM = [
  { ch: P1.slice(0, 4), harp: 0.7, pad: 0.6 },                                                     // intro, the world wakes
  { ch: P1, mel: MA, lead: 'flute', harp: 0.85, pad: 0.7, bass: 0.7 },                             // theme
  { ch: P1, mel: MA2, lead: 'flute', harp: 0.9, pad: 0.8, bass: 0.8, echo: 'piano', glock: 0.5 },  // theme, answered
  { ch: P2, mel: MC, lead: 'flute', harp: 1, pad: 1, bass: 0.9, strings: 0.8, glock: 0.7 },         // it opens up
  { ch: PB, mel: MB, lead: 'piano', harp: 0.35, pad: 0.75, bass: 0.6 },                            // quiet clearing
  { ch: P2, mel: MC, lead: 'strings', dbl: 'flute', harp: 1, pad: 1, bass: 1, strings: 1, glock: 0.9 }, // full, still gentle
  { ch: P1, mel: MA2, lead: 'piano', harp: 0.8, pad: 0.8, bass: 0.7, glock: 0.4 },                  // home again
  { ch: ['G9', 'A9s', 'D9', 'D9'], harp: 0.6, pad: 0.7, bass: 0.5, outro: 1 },                     // settle, loops to intro
];
const BARS = FORM.reduce((n, s) => n + s.ch.length, 0), LEN = Math.round(BARS * BAR * SR), TAIL = 9 * SR;
const dry = [new Float32Array(LEN + TAIL), new Float32Array(LEN + TAIL)], wet = [new Float32Array(LEN + TAIL), new Float32Array(LEN + TAIL)];

// One voice writer: partials [mult, amp, decaySec|0 for sustain], plus envelope and stereo placement.
function voice(t0, dur, f, vel, pan, send, partials, { atk = 0.004, rel = 0.3, vib = 0, vibD = 0, breath = 0, detune = 0 } = {}) {
  t0 = Math.max(0, t0); const s0 = Math.floor(t0 * SR), long = Math.max(...partials.map(p => p[2] || 0)) * 5;
  const N = Math.max(Math.floor((dur + rel) * SR), Math.floor(long * SR));
  const gl = Math.cos((pan + 1) * Math.PI / 4) * vel, gr = Math.sin((pan + 1) * Math.PI / 4) * vel, ph = partials.map(() => rnd() * 6.28);
  let bz = 0, bw = 0; const end = Math.min(N, dry[0].length - s0);
  for (let i = 0; i < end; i++) {
    const t = i / SR; let env = t < atk ? (i + 1) / (atk * SR) : 1; if (t > dur) env *= Math.max(0, 1 - (t - dur) / rel); if (env <= 0) break;
    const v = vib ? 1 + vib * Math.sin(2 * Math.PI * 5.1 * t) * Math.min(1, t / (vibD || 0.6)) : 1; let x = 0;
    for (let k = 0; k < partials.length; k++) { const [m, a, d] = partials[k]; const e = d ? Math.exp(-t / d) : 1; if (e < 1e-4) continue;
      x += a * e * Math.sin(2 * Math.PI * f * m * v * (1 + detune * (k % 3 - 1)) * t + ph[k]); }
    if (breath) { const w = rnd() * 2 - 1; bz = bz * 0.6 + (w - bw) * 0.4; bw = w; x += breath * bz * (0.6 + 0.4 * Math.sin(2 * Math.PI * f * t)); } // airy, follows the tone
    x *= env; const j = s0 + i; dry[0][j] += x * gl; dry[1][j] += x * gr; wet[0][j] += x * gl * send; wet[1][j] += x * gr * send;
  }
}
const INST = {
  harp: (t, d, m, v, p) => { const f = hz(m), T = 2.6 * Math.min(1.4, 300 / f + 0.5); voice(t, Math.max(d, T * 2.2), f, v * 0.2, p, 0.55, [[1, 1, T], [2, 0.45, T * 0.5], [3, 0.2, T * 0.3], [4, 0.1, T * 0.2], [5, 0.05, T * 0.14]], { atk: 0.003, rel: 0.05 }); },
  piano: (t, d, m, v, p) => { const f = hz(m), T = 3.2 * Math.min(1.5, 400 / f + 0.6); voice(t, d * 1.6 + 0.4, f, v * 0.2, p, 0.5, [[1, 1, T], [2, 0.38, T * 0.45], [3, 0.16, T * 0.3], [4.01, 0.07, T * 0.2], [6.02, 0.025, T * 0.1]], { atk: 0.006, rel: 0.6 }); },
  flute: (t, d, m, v, p) => voice(t, d, hz(m), v * 0.16, p, 0.6, [[1, 1, 0], [2, 0.18, 0], [3, 0.05, 0]], { atk: 0.14, rel: 0.45, vib: 0.0045, vibD: 0.7, breath: 0.05 }),
  strings: (t, d, m, v, p) => { const ps = []; for (let h = 1; h <= 7; h++) for (let k = 0; k < 3; k++) ps.push([h, 0.33 / Math.pow(h, 1.5), 0]);
    voice(t, d, hz(m), v * 0.07, p, 0.75, ps, { atk: 1.1, rel: 1.6, vib: 0.0025, vibD: 1.2, detune: 0.0022 }); },
  pad: (t, d, m, v, p) => voice(t, d, hz(m), v * 0.05, p, 0.85, [[1, 1, 0], [2, 0.2, 0], [1.003, 0.6, 0]], { atk: 1.8, rel: 2.2 }),
  bass: (t, d, m, v, p) => voice(t, d, hz(m), v * 0.2, p, 0.3, [[1, 1, 0], [2, 0.3, 0], [3, 0.08, 0]], { atk: 0.2, rel: 1.0, vib: 0.0015, vibD: 1.5 }),
  glock: (t, d, m, v, p) => { const f = hz(m); voice(t, Math.max(d, 4), f, v * 0.06, p, 0.8, [[1, 1, 2.6], [2, 0.26, 1.1], [3.01, 0.07, 0.5], [4.2, 0.035, 0.3]], { atk: 0.002, rel: 0.05 }); },
};
const hum = () => (rnd() - 0.5) * 0.024, vel = (b = 1) => b * (0.88 + rnd() * 0.18);

let bar = 0;
for (const S of FORM) {
  S.ch.forEach((name, bi) => {
    const t = bar * BAR, c = C[name], last = bi === S.ch.length - 1;
    if (S.pad) c.slice(1).forEach((m, k) => INST.pad(t, BAR + 0.4, m, S.pad * (k ? 0.8 : 1), (k - 2) * 0.25));
    if (S.bass) { INST.bass(t + 0.02, BAR * 0.92, c[0], vel(S.bass), -0.05); if (bi % 2 && !S.outro) INST.bass(t + BAR * 0.5, BAR * 0.45, c[0] + 7, vel(S.bass * 0.5), 0.05); }
    if (S.strings) c.slice(2).forEach((m, k) => INST.strings(t, BAR + 0.2, m + 12, S.strings * (0.8 + 0.1 * k), (k - 1) * 0.5));
    if (S.harp) { // rolling arpeggio, up and back
      const up = c.map(m => m + 12), pat = S.outro && last ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 2];
      pat.forEach((ix, e) => INST.harp(t + e * E8 + hum(), E8 * 2, up[ix] + (ix === 4 && e === 4 && S.harp > 0.9 ? 12 : 0), vel(S.harp) * (e === 0 ? 1.15 : 0.9), -0.45 + (ix / 4) * 0.9));
    }
    if (S.mel) {
      S.mel[bi].forEach(([e, l, m], ni) => {
        const tt = t + e * E8 + hum(), dd = l * E8;
        INST[S.lead](tt, S.lead === 'strings' ? dd + 0.3 : dd, S.lead === 'piano' ? m - 12 : m, vel(S.lead === 'strings' ? 1.6 : 1), 0.08);
        if (S.dbl) INST[S.dbl](tt + 0.01, dd, m, vel(0.7), -0.1);
        if (S.echo && ni === S.mel[bi].length - 1) INST[S.echo](tt + dd + E8 * 0.5, E8 * 2, m - 12, vel(0.6), 0.35); // a soft answer
        if (S.glock && e === 0 && rnd() < S.glock * 0.8) INST.glock(tt + E8 * 3, E8, m + 12, vel(S.glock), (rnd() - 0.5) * 1.2);
      });
    }
    if (S.outro && last) INST.glock(t + E8 * 2, E8 * 3, 86, 0.6, 0.4);
    bar++;
  });
}

// Reverb: Schroeder-style stereo hall (lowpassed combs + allpasses), about 3 s.
function hall(inp, sp) {
  const out = new Float32Array(inp.length), combs = [1557, 1617, 1491, 1422, 1277, 1356].map(d => Math.round((d + sp) * SR / 44100 * 1.6));
  for (const d of combs) { const b = new Float32Array(d); let i = 0, lp = 0; const fb = 0.86, damp = 0.35;
    for (let n = 0; n < inp.length; n++) { const y = b[i]; lp = y * (1 - damp) + lp * damp; b[i] = inp[n] + lp * fb; out[n] += y / combs.length; if (++i >= d) i = 0; } }
  for (const d of [225, 556, 441, 341].map(d => Math.round((d + sp) * SR / 44100))) { const b = new Float32Array(d); let i = 0;
    for (let n = 0; n < out.length; n++) { const bo = b[i], x = out[n]; const y = -x + bo; b[i] = x + bo * 0.5; out[n] = y; if (++i >= d) i = 0; } }
  return out;
}
const pre = Math.round(0.025 * SR), rv = [hall(wet[0], 0), hall(wet[1], 23)];
const mix = [0, 1].map(c => { const o = new Float32Array(LEN + TAIL); for (let n = 0; n < o.length; n++) o[n] = (process.env.PART === 'wet' ? 0 : dry[c][n] * 0.8) + (process.env.PART === 'dry' ? 0 : (n >= pre ? rv[c][n - pre] : 0) * 0.55); return o; });
// Wrap the tail onto the start so the loop is seamless, then trim.
const fin = mix.map(o => { const a = o.slice(0, LEN); for (let n = 0; n < TAIL; n++) a[n] += o[LEN + n]; return a; });
// Gentle warmth: one-pole highpass at ~30 Hz, then normalise and soft-limit.
fin.forEach(a => { let px = 0, py = 0; for (let n = 0; n < a.length; n++) { const y = 0.994 * (py + a[n] - px); px = a[n]; py = y; a[n] = y; } });
let peak = 0; fin.forEach(a => a.forEach(v => { peak = Math.max(peak, Math.abs(v)); }));
const g = 0.8 / peak, pcm = Buffer.alloc(LEN * 4);
for (let n = 0; n < LEN; n++) for (let c = 0; c < 2; c++) pcm.writeInt16LE(Math.round(Math.tanh(fin[c][n] * g) * 32000), (n * 2 + c) * 2);
const wav = Buffer.alloc(44); wav.write('RIFF', 0); wav.writeUInt32LE(36 + pcm.length, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(pcm.length, 40);
const tmp = path.join(require('os').tmpdir(), 'ride-theme.wav'), out = path.join(__dirname, '../../assets/audio/ride-theme.mp3');
fs.writeFileSync(tmp, Buffer.concat([wav, pcm])); fs.mkdirSync(path.dirname(out), { recursive: true });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '112k', '-metadata', 'title=Night Ride (ride theme)', '-metadata', 'artist=Aashish Pandey',
  '-metadata', 'copyright=(c) Aashish Pandey', '-metadata', 'comment=aashishpandey.com', out]);
console.log(`${BARS} bars, ${(LEN / SR).toFixed(1)} s -> ${path.relative(process.cwd(), out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB), wav at ${tmp}`);

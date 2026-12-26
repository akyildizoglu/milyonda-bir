// Ses: dosya yok, her şey WebAudio ile üretilir.
// Müzik 9/8'lik aksak ritimde hicaz bir döngü; darbukanın "düm"ü kalp atışıdır.
(function (root) {
  const SP = (root.SP = root.SP || {});
  let ctx = null, master, music, noise, on = true, calsin = true, timer = null, next = 0, step = 0, level = 0, tempo = 1, ton = 1, tarz = ''; // haritaya göre değişir

  const HICAZ = [293.66, 311.13, 369.99, 392, 440, 466.16, 523.25, 587.33];
  const MELODY = [
    [0, 1, 2, 3, 2, 1, 2, null, null], [3, 4, 3, 2, 3, 2, 1, null, 1], [2, 3, 4, 5, 4, 3, 4, null, null], [4, 3, 2, 3, 2, 1, 0, null, null],
    [4, null, 4, 5, 4, 3, 4, null, 3], [3, null, 3, 4, 3, 2, 3, null, 2], [7, null, 6, 5, 4, 5, 4, 3, 2], [3, 2, 1, 2, 1, 0, 0, null, null],
  ];
  const DRUM = 'D.T.D.TtT'; // düm tek düm tek-e-tek (2+2+2+3)
  const BASS = [146.83, null, null, null, 146.83, null, 220, null, null];
  // Sevgililer Günü'nün valsi: aynı dokuz vuruş üç üçlüye bölünür, majör dizi, her ölçüde bir bas iki akor sesi
  const _ = null, VALS = {
    dizi: [293.66, 329.63, 369.99, 392, 440, 493.88, 554.37, 587.33, 659.26], davul: 'D..T..T.t',
    ezgi: [[4, _, _, 2, _, _, 4, _, 7], [5, _, _, _, _, 5, 4, _, 2], [3, _, _, 5, _, _, 7, _, 5], [4, _, _, _, _, 4, 6, _, 8], [7, _, _, 4, _, _, 2, _, 4], [5, _, _, 7, _, _, 5, _, 4], [3, _, 4, 5, _, 4, 3, _, 1], [1, _, 2, 1, _, _, 0, _, _]],
    bas: [[146.83, 370, 440], [123.47, 293.66, 370], [196, 293.66, 392], [220, 329.63, 440], [146.83, 370, 440], [123.47, 293.66, 370], [196, 293.66, 392], [220, 329.63, 392]],
  };

  function init() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = on ? 0.8 : 0;
      const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
      music = ctx.createGain(); music.gain.value = calsin ? 0.34 : 0; music.connect(master);
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noise = buf;
    } catch (e) { ctx = null; }
  }

  function tone(f0, f1, dur, type, vol, when = 0, out = master) {
    if (!ctx) return;
    const t = Math.max(ctx.currentTime, when || ctx.currentTime), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.03);
  }
  function hiss(freq, dur, vol, when = 0, out = master, q = 1.2) {
    if (!ctx) return;
    const t = Math.max(ctx.currentTime, when || ctx.currentTime), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.02);
  }

  const FX = {
    say: () => tone(440, 440, 0.16, 'square', 0.16),
    basla: () => { tone(880, 880, 0.5, 'square', 0.18); hiss(1200, 0.4, 0.3); },
    atp: () => tone(700, 1150, 0.09, 'triangle', 0.22),
    boost: () => { tone(120, 330, 0.28, 'sawtooth', 0.12); hiss(700, 0.3, 0.22); },
    turbo: () => { tone(110, 700, 0.6, 'sawtooth', 0.18); hiss(1500, 0.6, 0.35); },
    serit: () => { tone(260, 980, 0.3, 'square', 0.1); hiss(1800, 0.3, 0.25); },
    havalan: () => tone(300, 760, 0.35, 'sine', 0.22),
    in: () => { tone(130, 55, 0.16, 'sine', 0.55); hiss(500, 0.08, 0.25); },
    carpma: () => { tone(170, 60, 0.16, 'sine', 0.5); hiss(300, 0.1, 0.3); },
    supur: (n = 1) => { const k = 2 ** (Math.min(n - 1, 11) / 12); tone(420 * k, 880 * k, 0.09, 'triangle', 0.3); hiss(1500, 0.06, 0.16); }, // bilye gibi: her çarpılanda yarım ses tizleşir
    tosla: () => { tone(240, 130, 0.12, 'sine', 0.3); hiss(500, 0.08, 0.14); },
    omuz: () => { tone(150, 70, 0.14, 'sine', 0.55); hiss(700, 0.12, 0.35); },
    kilpayi: (n = 1) => { const k = 2 ** (Math.min(n - 1, 7) / 6); hiss(2600, 0.2, 0.3, 0, master, 4); tone(900 * k, 1500 * k, 0.12, 'sine', 0.14); }, // seri uzadıkça tizleşir
    odul: () => { const t = ctx.currentTime; [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.3, t + i * 0.09)); },
    pat: () => { tone(900, 160, 0.13, 'sine', 0.35); hiss(2600, 0.08, 0.2); },
    yapis: () => { tone(210, 90, 0.3, 'triangle', 0.34); tone(160, 240, 0.2, 'sine', 0.2, ctx.currentTime + 0.12); },
    yakala: () => { const t = ctx.currentTime; [0, 0.13, 0.26].forEach((d) => tone(1900, 1750, 0.1, 'square', 0.09, t + d)); tone(300, 70, 0.4, 'sawtooth', 0.18); },
    sikis: () => { tone(260, 90, 0.4, 'triangle', 0.4); hiss(380, 0.35, 0.4, 0, master, 2); tone(180, 420, 0.16, 'sine', 0.25, ctx.currentTime + 0.36); },
    girdap: () => { tone(520, 80, 0.55, 'sine', 0.35); hiss(600, 0.5, 0.35, 0, master, 3); },
    soluk: () => hiss(900, 0.3, 0.2, 0, master, 0.8),
    vurus: () => { tone(520, 70, 0.45, 'sawtooth', 0.25); hiss(900, 0.25, 0.4); },
    at: () => { tone(300, 900, 0.18, 'square', 0.12); },
    kalkan: () => { tone(500, 1000, 0.25, 'sine', 0.25); tone(750, 1500, 0.3, 'sine', 0.13); },
    dalga: () => { hiss(420, 0.5, 0.6, 0, master, 0.6); tone(70, 130, 0.5, 'sine', 0.4); },
    uyari: () => { const t = ctx.currentTime; [0, 0.2].forEach((d) => tone(330, 330, 0.14, 'square', 0.12, t + d)); },
    del: () => { tone(230 + Math.random() * 60, 420, 0.06, 'square', 0.12); },
    dolle: () => { const t = ctx.currentTime; [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.35, 'triangle', 0.28, t + i * 0.09)); hiss(3000, 0.7, 0.2); },
    bolun: () => tone(380 + Math.random() * 120, 620, 0.12, 'sine', 0.3),
    dogum: () => { const t = ctx.currentTime; [392, 523, 659, 784].forEach((f) => tone(f, f, 1.2, 'triangle', 0.15, t)); for (let i = 0; i < 3; i++) tone(620, 480, 0.28, 'sawtooth', 0.05, t + 0.35 + i * 0.34); },
    // Haritaların kendi engelleri
    alyuvar: () => { tone(260, 90, 0.2, 'sine', 0.5); hiss(500, 0.12, 0.3); },
    biber: () => { tone(420, 1300, 0.22, 'sawtooth', 0.12); hiss(3200, 0.4, 0.35); },
    virus: () => { tone(200, 620, 0.12, 'square', 0.12); tone(620, 180, 0.2, 'triangle', 0.3, ctx.currentTime + 0.1); },
    kalp: () => { const t = ctx.currentTime; tone(560, 150, 0.32, 'triangle', 0.32); [0, 0.04, 0.09].forEach((d) => hiss(3400 - d * 9000, 0.05, 0.4, t + d, master, 3)); }, // çat
    opucuk: () => { const t = ctx.currentTime; [0, 0.17, 0.32].forEach((d, i) => { tone(420 + i * 60, 1500 + i * 180, 0.09, 'sine', 0.3, t + d); hiss(3600, 0.04, 0.35, t + d + 0.08, master, 5); }); },
    gumgum: () => { const t = ctx.currentTime; [0, 0.17, 0.5, 0.67].forEach((d, i) => tone(i % 2 ? 130 : 160, 46, 0.18, 'sine', i % 2 ? 0.45 : 0.6, t + d)); hiss(420, 0.5, 0.4, 0, master, 0.6); },
    cekirdek: () => { const t = ctx.currentTime; [0, 0.05, 0.1].forEach((d) => { hiss(1700, 0.05, 0.5, t + d, master, 3); tone(240, 150, 0.06, 'square', 0.12, t + d); }); },
    gayzer: () => { hiss(900, 0.55, 0.6, 0, master, 0.7); tone(160, 640, 0.4, 'sine', 0.3); },
    hapsu: () => { const t = ctx.currentTime; tone(420, 760, 0.3, 'sine', 0.14); hiss(1500, 0.6, 0.8, t + 0.28, master, 0.6); tone(700, 160, 0.3, 'sawtooth', 0.14, t + 0.28); },
    tik: () => tone(620, 700, 0.05, 'triangle', 0.18),
  };

  // Kuyruk: hıza göre sıklaşan su hışırtısı
  let motor = null;
  function engine(v, hard) {
    if (!ctx) return;
    if (!motor) {
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), am = ctx.createGain(), lfo = ctx.createOscillator(), dep = ctx.createGain(), g = ctx.createGain();
      src.buffer = noise; src.loop = true; f.type = 'bandpass'; f.Q.value = 1.1; am.gain.value = 0.55; dep.gain.value = 0.42; g.gain.value = 0;
      src.connect(f); f.connect(am); lfo.connect(dep); dep.connect(am.gain); am.connect(g); g.connect(master); src.start(); lfo.start(); motor = { f, lfo, g };
    }
    const t = ctx.currentTime;
    motor.lfo.frequency.setTargetAtTime(4 + v * 11 + (hard ? 4 : 0), t, 0.06); motor.f.frequency.setTargetAtTime(260 + v * 700 + (hard ? 700 : 0), t, 0.08); motor.g.gain.setTargetAtTime(v > 0.01 ? 0.1 + v * 0.16 + (hard ? 0.1 : 0) : 0, t, 0.08);
  }

  function schedule() {
    if (!ctx || ctx.state !== 'running') return;
    if (next < ctx.currentTime - 0.3) next = ctx.currentTime + 0.06;
    while (next < ctx.currentTime + 0.22) {
      const beat = (0.168 - level * 0.0085) * tempo, k = step % 9, bar = Math.floor(step / 9) % 8, V = tarz === 'vals' ? VALS : null, d = (V ? V.davul : DRUM)[k], bas = V ? (k % 3 ? null : V.bas[bar][k / 3]) : BASS[k];
      if (d === 'D') tone(330, 130, 0.06, 'triangle', 0.32, next, music); // tokmak: telefon hoparlörü kalını duyurmaz
      if (d === 'D') { tone(120, 48, 0.2, 'sine', 0.95, next, music); if (k === 0) tone(92, 42, 0.16, 'sine', 0.55, next + beat * 0.55, music); }
      if (d === 'T' || (d === 't' && level > 0)) hiss(2300, 0.06, d === 'T' ? 0.5 : 0.25, next, music, 2);
      if (level > 2 && (V ? k % 3 === 2 : k % 2)) hiss(6500, 0.03, 0.14, next, music, 2);
      if (bas) tone((bas * ton) / 2, (bas * ton) / 2, beat * 1.7, 'triangle', V && k ? 0.26 : 0.5, next, music);
      const n = (V ? V.ezgi : MELODY)[bar][k], f = (V ? V.dizi : HICAZ)[n] * ton;
      if (n !== null && level > 0) { tone(f, f, beat * 1.5, 'square', 0.085, next, music); tone(f * 2, f * 2, beat, 'triangle', 0.13, next, music); }
      else if (n !== null && k % 3 === 0) tone(f, f, beat * 2.5, 'triangle', 0.16, next, music);
      next += beat; step++;
    }
  }

  SP.sound = {
    init,
    fx(name, n) { if (ctx && on && FX[name]) try { FX[name](n); } catch (e) { /* ses çalınamadıysa oyun sürsün */ } },
    // 0: menü, 1-5: yarış bölgeleri (hızlanır)
    music(l) { level = l; if (l === null) { clearInterval(timer); timer = null; } else if (!timer) { next = 0; step = 0; timer = setInterval(schedule, 60); } },
    harita(m) { [tempo, ton, tarz = ''] = m ? m.muzik : [1, 1]; },
    motor: engine,
    pause(p) { if (ctx) (p ? ctx.suspend() : ctx.resume()).catch(() => {}); },
    set muzik(v) { calsin = v; if (music) music.gain.setTargetAtTime(v ? 0.34 : 0, ctx.currentTime, 0.03); },
    get on() { return on; },
    set on(v) { on = v; if (master) master.gain.setTargetAtTime(v ? 0.8 : 0, ctx.currentTime, 0.03); },
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

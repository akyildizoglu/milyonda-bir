// Ortak yardımcılar. Bütün dosyalar klasik <script> olarak yüklenir ki
// index.html çift tıklamayla (file://) da çalışsın; paylaşım SP üzerinden.
(function (root) {
  const SP = (root.SP = root.SP || {});

  SP.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  SP.lerp = (a, b, t) => a + (b - a) * t;
  SP.smooth = (t) => { t = SP.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  SP.TAU = Math.PI * 2;

  // Tohumlu rastgelelik (mulberry32): aynı tohum aynı parkuru üretir.
  SP.rng = function (seed) {
    let a = seed >>> 0;
    const f = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.range = (lo, hi) => lo + (hi - lo) * f();
    f.int = (lo, hi) => Math.floor(f.range(lo, hi + 1));
    f.pick = (arr) => arr[Math.floor(f() * arr.length)];
    f.chance = (p) => f() < p;
    f.shuffle = (arr) => {
      const out = arr.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(f() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    };
    return f;
  };

  // Konuma bağlı sabit gürültü (0..1): çizimde doku için.
  SP.hash = (x, y) => {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };

  const parse = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  SP.mix = (a, b, t) => {
    const A = parse(a), B = parse(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  SP.alpha = (c, a) => { const [r, g, b] = parse(c); return `rgba(${r},${g},${b},${a})`; };

  SP.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  SP.time = (sec) => {
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60), d = Math.floor((sec * 10) % 10);
    return `${m}:${String(s).padStart(2, '0')},${d}`;
  };

  // Eski Safari ve Android'de yuvarlak köşeli dikdörtgen yok
  const C2D = root.CanvasRenderingContext2D && root.CanvasRenderingContext2D.prototype;
  if (C2D && !C2D.roundRect) C2D.roundRect = function (x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath();
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

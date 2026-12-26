// 2B çizimler: menüdeki aksesuar önizlemesi, yumurtanın yüzü ve doğum sahnesi.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const { smooth, TAU, mix, alpha, hash } = SP;
  const INK = '#3b0a1c', MILK = '#fff6ea';
  const DISPLAY = '"Rammetto One", "Arial Black", sans-serif';

  const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); };
  const oval = (c, x, y, a, b, rot = 0) => { c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); };
  function curve(c, pts, from = 0, to = pts.length - 1) {
    c.beginPath(); c.moveTo(pts[from][0], pts[from][1]);
    for (let i = from + 1; i < to; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    c.lineTo(pts[to][0], pts[to][1]);
  }

  // ───────── Sperm ─────────
  function accessory(c, acc, color, t) {
    c.lineWidth = 2.4; c.strokeStyle = INK; c.lineJoin = 'round';
    const accent = mix(color, '#000000', 0.12);
    if (acc === 'kep') {
      c.fillStyle = mix(color, '#000000', 0.28); c.beginPath(); c.roundRect(-28, -9, 15, 18, 6); c.fill(); c.stroke();
      c.fillStyle = accent; disc(c, -6, 0, 12.5); c.fill(); c.stroke();
      c.fillStyle = MILK; disc(c, -6, 0, 2.6); c.fill();
    } else if (acc === 'kask') {
      c.fillStyle = accent; oval(c, -5, 0, 16, 16.5); c.fill(); c.stroke();
      c.fillStyle = MILK; c.beginPath(); c.roundRect(-20.5, -3.6, 31, 7.2, 3); c.fill();
      c.strokeStyle = alpha('#ffffff', 0.6); c.lineWidth = 2; c.beginPath(); c.arc(-5, 0, 11.5, -2.5, -1.3); c.stroke();
    } else if (acc === 'tac') {
      c.fillStyle = '#ffc93c'; c.beginPath();
      for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = i % 2 ? 9 : 14.5; c[i ? 'lineTo' : 'moveTo'](-6 + Math.cos(a) * r, Math.sin(a) * r); }
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#d9234e'; disc(c, -6, 0, 4.6); c.fill(); c.stroke();
    } else if (acc === 'bandana') {
      c.fillStyle = accent;
      const f = Math.sin(t * 9) * 3;
      c.beginPath(); c.moveTo(-9, 12); c.lineTo(-27, 17 + f); c.lineTo(-23, 10 + f); c.lineTo(-30, 6 - f); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(3, -16); c.quadraticCurveTo(8, 0, 3, 16); c.lineTo(-8, 15.5); c.quadraticCurveTo(-4, 0, -8, -15.5); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = MILK; for (const y of [-9, 0, 9]) { disc(c, 0.5 - Math.abs(y) * 0.1, y, 1.9); c.fill(); }
    } else if (acc === 'papyon') {
      c.fillStyle = accent; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-27, -13); c.lineTo(-13, -13); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-20, 0); c.lineTo(-27, 13); c.lineTo(-13, 13); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = MILK; disc(c, -20, 0, 3.6); c.fill(); c.stroke();
    } else if (acc === 'kulaklik') {
      c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(-4, -15); c.quadraticCurveTo(-11, 0, -4, 15); c.stroke();
      c.strokeStyle = accent; c.lineWidth = 3.4; c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.4; c.fillStyle = accent;
      for (const s of [-1, 1]) { oval(c, -3, s * 16.5, 8, 5); c.fill(); c.stroke(); }
    } else if (acc === 'gozluk') {
      c.fillStyle = '#1d1420'; c.lineWidth = 3; c.beginPath(); c.moveTo(12, -4); c.lineTo(12, 4); c.stroke();
      for (const s of [-1, 1]) { oval(c, 10, s * 8, 6.6, 7.4); c.fill(); c.stroke(); c.save(); c.strokeStyle = '#fff'; c.lineWidth = 1.8; c.beginPath(); c.arc(10, s * 8, 3.8, -0.6, 0.7); c.stroke(); c.restore(); }
      c.beginPath(); c.moveTo(6, -14); c.lineTo(-10, -14.5); c.moveTo(6, 14); c.lineTo(-10, 14.5); c.stroke();
    } else if (acc === 'pervane') {
      for (let i = 0; i < 6; i++) { c.fillStyle = ['#ff5a5f', '#ffc93c', '#2f9bff'][i % 3]; c.beginPath(); c.moveTo(-6, 0); c.arc(-6, 0, 12.5, (i / 6) * TAU, ((i + 1) / 6) * TAU); c.fill(); } disc(c, -6, 0, 12.5); c.stroke();
      c.save(); c.translate(-6, 0); c.rotate(0.6 + t * 3); for (const s of [-1, 1]) { c.fillStyle = s > 0 ? '#ff5a5f' : '#2f9bff'; oval(c, s * 9, 0, 9, 3.6); c.fill(); c.stroke(); } c.restore();
    } else if (acc === 'simit') {
      c.lineWidth = 13; oval(c, -8, 0, 7, 20); c.stroke(); c.lineWidth = 8.4; c.strokeStyle = '#ffffff'; c.stroke(); c.strokeStyle = '#ff4b3e'; c.setLineDash([11, 11]); c.stroke(); c.setLineDash([]);
    } else if (acc === 'asci') {
      c.fillStyle = '#ffffff'; c.beginPath(); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; c.moveTo(-6 + Math.cos(a) * 9 + 6.5, Math.sin(a) * 9); c.arc(-6 + Math.cos(a) * 9, Math.sin(a) * 9, 6.5, 0, TAU); } c.stroke(); c.fill(); disc(c, -6, 0, 9); c.fill();
    } else if (acc === 'viking') {
      c.fillStyle = MILK; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-10, s * 11); c.quadraticCurveTo(-8, s * 24, 4, s * 26); c.quadraticCurveTo(-1, s * 19, -1, s * 11); c.closePath(); c.fill(); c.stroke(); }
      c.fillStyle = '#9aa3b5'; disc(c, -6, 0, 13); c.fill(); c.stroke(); c.fillStyle = '#ffc93c'; c.beginPath(); c.roundRect(-19, -2.4, 26, 4.8, 2); c.fill(); c.stroke();
    } else if (acc === 'fanus') {
      c.fillStyle = 'rgba(190,240,255,.42)'; c.strokeStyle = '#b87a22'; c.lineWidth = 4; disc(c, 0, 0, 23); c.fill(); c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 17, -1.2, -0.2); c.stroke();
    } else if (acc === 'huni') {
      for (const [r, k] of [[15, '#a9a5bd'], [11, '#c9c6d6'], [6, '#e8e6f0'], [2.6, '#5d586f']]) { c.fillStyle = k; disc(c, -6, 0, r); c.fill(); if (r > 14) c.stroke(); }
    } else if (acc === 'kovboy') {
      c.fillStyle = '#a2652c'; oval(c, -6, 0, 15, 21); c.fill(); c.stroke(); c.fillStyle = '#5a2f18'; oval(c, -6, 0, 11.5, 10.5); c.fill(); c.fillStyle = '#c98848'; oval(c, -6, 0, 9.5, 8.5); c.fill(); c.strokeStyle = '#8a5524'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-12, 0); c.lineTo(0, 0); c.stroke();
    } else if (acc === 'gul') { // tepeden: sarmal yapraklar, iki yeşil yaprak
      c.fillStyle = '#4fae5c'; for (const [x, y, a] of [[-14, 5, 0.5], [6, 20, 1.2]]) { c.save(); c.translate(x, y); c.rotate(a); oval(c, 0, 0, 8, 4.4); c.fill(); c.stroke(); c.restore(); }
      c.fillStyle = '#e01648'; c.beginPath(); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + 0.3, x = -3 + Math.cos(a) * 6.5, y = 11 + Math.sin(a) * 6.5; c.moveTo(x + 6.6, y); c.arc(x, y, 6.6, 0, TAU); } c.stroke(); c.fill(); disc(c, -3, 11, 7); c.fill();
      c.strokeStyle = '#8f0828'; c.lineWidth = 2.2; c.beginPath(); for (let i = 0; i < 26; i++) { const a = i * 0.42, r = 0.8 + i * 0.32; c[i ? 'lineTo' : 'moveTo'](-3 + Math.cos(a) * r, 11 + Math.sin(a) * r); } c.stroke();
    } else if (acc === 'takke') {
      c.fillStyle = '#ffffff'; disc(c, -5, 0, 14.5); c.fill(); c.stroke(); c.fillStyle = '#5b7bd5'; c.beginPath(); c.moveTo(-5, -11); c.quadraticCurveTo(-24, -9, -29, 9); c.quadraticCurveTo(-20, 7, -14, 9); c.arc(-5, 0, 11, 2.4, -Math.PI / 2, true); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffffff'; disc(c, -29, 11, 4.6); c.fill(); c.stroke();
    } else if (acc === 'hale') {
      c.lineWidth = 7.5; oval(c, -6, 0, 13, 13); c.stroke(); c.strokeStyle = '#ffe27a'; c.lineWidth = 3.8; c.stroke();
    }
  }

  // Kuyruk izinin menüdeki önizlemesi
  const IZ_RENK = { yildiz: ['#ffc93c'], kalp: ['#ff5a8a'], baloncuk: ['#7fdcf5'], alev: ['#ff7a1f'], simsek: ['#ffd21f'], gokkusagi: ['#ff4b4b', '#ff9a2b', '#ffe14a', '#4bd86a', '#3aa0ff', '#a45cff'] };
  SP.drawIz = function (c, kim, x, y, r) {
    const L = IZ_RENK[kim]; if (!L) { c.strokeStyle = '#3b0a1c66'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - r * 0.6, y + r * 0.6); c.lineTo(x + r * 0.6, y - r * 0.6); c.stroke(); return; }
    if (kim === 'gokkusagi') { c.lineCap = 'round'; c.lineWidth = r * 0.24; L.forEach((k, i) => { c.strokeStyle = k; c.beginPath(); c.moveTo(x - r * 1.1, y + (i - 2.5) * r * 0.25 + r * 0.25); c.quadraticCurveTo(x - r * 0.2, y + (i - 2.5) * r * 0.25 - r * 0.5, x + r * 1.1, y + (i - 2.5) * r * 0.25); c.stroke(); }); return; }
    for (const [dx, dy, k] of [[-0.75, 0.45, 0.42], [0.1, -0.35, 0.72], [0.8, 0.5, 0.52]]) {
      const X = x + dx * r, Y = y + dy * r, q = k * r; c.fillStyle = L[0]; c.strokeStyle = INK; c.lineWidth = 2; c.lineJoin = 'round'; c.beginPath();
      if (kim === 'yildiz') for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU - Math.PI / 2, R = i % 2 ? q * 0.45 : q; c[i ? 'lineTo' : 'moveTo'](X + Math.cos(a) * R, Y + Math.sin(a) * R); }
      else if (kim === 'kalp') { c.moveTo(X, Y + q * 0.9); c.bezierCurveTo(X - q * 1.5, Y - q * 0.1, X - q * 0.8, Y - q * 1.1, X, Y - q * 0.4); c.bezierCurveTo(X + q * 0.8, Y - q * 1.1, X + q * 1.5, Y - q * 0.1, X, Y + q * 0.9); }
      else if (kim === 'simsek') [[0.35, -1.2], [-0.75, 0.15], [-0.1, 0.15], [-0.4, 1.2], [0.75, -0.25], [0.1, -0.25]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](X + a * q, Y + b * q));
      else if (kim === 'alev') { c.moveTo(X + q * 0.1, Y - q * 1.25); c.bezierCurveTo(X + q * 1.3, Y - q * 0.1, X + q * 0.9, Y + q * 0.95, X, Y + q * 0.95); c.bezierCurveTo(X - q * 0.95, Y + q * 0.95, X - q * 1.05, Y, X - q * 0.45, Y - q * 0.45); c.quadraticCurveTo(X - q * 0.1, Y - q * 0.4, X + q * 0.1, Y - q * 1.25); }
      else c.arc(X, Y, q, 0, TAU);
      c.closePath(); c.fill(); c.stroke(); if (kim === 'alev') { c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(X, Y + q * 0.4, q * 0.36, q * 0.42, 0, 0, TAU); c.fill(); }
    }
  };

  // Yerel eksende, +x yönüne bakan kafa
  const HEAD = new Path2D('M22 0C21 -13 6 -18 -5 -16C-17 -14 -20 -7 -20 0C-20 7 -17 14 -5 16C6 18 21 13 22 0Z');
  function drawHead(c, color, acc, mood = 'normal', t = 0) {
    const base = mix(MILK, color, 0.4), shade = mix(MILK, color, 0.72);
    c.lineWidth = 2.8; c.strokeStyle = INK;
    c.fillStyle = color; c.beginPath(); c.roundRect(-26, -6, 14, 12, 5); c.fill(); c.stroke();
    c.fillStyle = base; c.fill(HEAD);
    c.save(); c.clip(HEAD); c.fillStyle = shade; c.beginPath(); c.ellipse(-2, 15, 28, 11, 0.06, 0, TAU); c.fill();
    c.fillStyle = alpha('#ffffff', 0.7); oval(c, 0, -11.5, 9, 2.6, 0.1); c.fill(); c.restore();
    c.stroke(HEAD);
    if (acc !== 'gozluk') {
      for (const s of [-1, 1]) {
        if (mood === 'hurt') {
          c.lineWidth = 2.6; c.beginPath(); c.moveTo(6, s * 8 - 4); c.lineTo(14, s * 8 + 4); c.moveTo(14, s * 8 - 4); c.lineTo(6, s * 8 + 4); c.stroke();
        } else if (mood === 'happy') {
          c.lineWidth = 2.8; c.beginPath(); c.arc(8, s * 8, 4.2, -1.4, 1.4); c.stroke();
        } else {
          c.fillStyle = '#fff'; c.lineWidth = 2; oval(c, 10, s * 8, mood === 'boost' ? 4 : 5.6, 5.8); c.fill(); c.stroke();
          c.fillStyle = INK; disc(c, 12, s * 7.6, 2.9); c.fill();
          c.fillStyle = '#fff'; disc(c, 13, s * 7.6 - 1, 1); c.fill();
          if (mood === 'boost') { c.lineWidth = 2.6; c.beginPath(); c.moveTo(4, s * 3); c.lineTo(9, s * 13); c.stroke(); }
        }
      }
    }
    c.fillStyle = alpha('#ff5a7a', 0.45); for (const s of [-1, 1]) { disc(c, 2, s * 12, 3); c.fill(); }
    accessory(c, acc, color, t);
    c.strokeStyle = INK;
  }

  const TAIL_N = 15;
  function drawTail(c, chain, color, t, power) {
    const pts = [];
    for (let i = 0; i < chain.length; i++) {
      const a = chain[Math.max(0, i - 1)], b = chain[Math.min(chain.length - 1, i + 1)];
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      const k = i / (chain.length - 1), off = Math.sin(t * (9 + power * 11) - i * 0.72) * (1.5 + k * (9 + power * 5));
      pts.push([chain[i][0] - (dy / d) * off, chain[i][1] + (dx / d) * off]);
    }
    c.lineCap = 'round'; c.lineJoin = 'round';
    const n = pts.length - 1, cuts = [0, Math.round(n * 0.34), Math.round(n * 0.7), n], w = [8.5, 6, 3.6];
    c.strokeStyle = INK;
    for (let i = 0; i < 3; i++) { c.lineWidth = w[i] + 4.6; curve(c, pts, cuts[i], cuts[i + 1]); c.stroke(); }
    for (let i = 2; i >= 0; i--) { c.strokeStyle = mix(color, MILK, i * 0.36); c.lineWidth = w[i]; curve(c, pts, cuts[i], cuts[i + 1]); c.stroke(); }
  }
  function makeChain(x, y, ang, len = 8) { const a = []; for (let i = 0; i < TAIL_N; i++) a.push([x - Math.cos(ang) * (22 + i * len), y - Math.sin(ang) * (22 + i * len)]); return a; }
  // Tek başına duran sperm (menü, önizleme)
  SP.drawSperm = function (c, { x, y, ang = 0, scale = 1, color, acc = 'yok', mood = 'normal', t = 0, power = 0.3 }) {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(scale, scale);
    drawTail(c, makeChain(0, 0, 0), color, t, power); drawHead(c, color, acc, mood, t);
    c.restore();
  };

  // ───────── Yumurta ─────────
  // Yumurtanın yüzü (dik çizilir)
  function eggFace(c, r, t, mood) {
    c.strokeStyle = '#7a2b1a'; c.fillStyle = '#7a2b1a'; c.lineWidth = r * 0.045; c.lineCap = 'round';
    const blink = Math.sin(t * 0.9) > 0.985 || mood === 'uyku';
    for (const s of [-1, 1]) {
      if (mood === 'asik') { c.save(); c.translate(s * r * 0.3, -r * 0.05); c.scale(r * 0.011, r * 0.011); c.fillStyle = '#e02757'; c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-18, -5, -9, -17, 0, -7); c.bezierCurveTo(9, -17, 18, -5, 0, 8); c.fill(); c.restore(); }
      else if (blink) { c.beginPath(); c.arc(s * r * 0.3, -r * 0.08, r * 0.1, 0.3, Math.PI - 0.3); c.stroke(); }
      else { oval(c, s * r * 0.3, -r * 0.05, r * 0.075, r * 0.11); c.fill(); c.save(); c.fillStyle = '#fff'; disc(c, s * r * 0.3 + r * 0.025, -r * 0.09, r * 0.03); c.fill(); c.restore(); }
      c.save(); c.fillStyle = alpha('#ff6a5a', 0.45); oval(c, s * r * 0.5, r * 0.14, r * 0.11, r * 0.07); c.fill(); c.restore();
    }
    c.beginPath(); c.arc(0, r * 0.1, r * (mood === 'asik' ? 0.17 : 0.11), 0.25, Math.PI - 0.25); c.stroke();
  }

  function drawBaby(c, x, y, r, color, t, i) {
    const skin = ['#f6c9a0', '#e9b184', '#d99c6d'][i % 3];
    c.save(); c.translate(x, y + Math.sin(t * 3 + i) * r * 0.03);
    c.fillStyle = color; c.strokeStyle = INK; c.lineWidth = r * 0.05; c.lineJoin = c.lineCap = 'round';
    c.beginPath(); c.moveTo(-r * 0.95, r * 1.3); c.quadraticCurveTo(-r, r * 0.55, 0, r * 0.6); c.quadraticCurveTo(r, r * 0.55, r * 0.95, r * 1.3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = skin; for (const s of [-1, 1]) { disc(c, s * r * 0.86, r * 0.05, r * 0.16); c.fill(); c.stroke(); }
    oval(c, 0, 0, r * 0.88, r * 0.82); c.fill(); c.stroke();
    // Kuyruktan kalan tek bukle
    c.strokeStyle = INK; c.lineWidth = r * 0.2; const curl = () => { c.beginPath(); c.moveTo(0, -r * 0.8); c.bezierCurveTo(-r * 0.35, -r * 1.25, r * 0.3, -r * 1.45, r * 0.28, -r * 1.12); c.bezierCurveTo(r * 0.26, -r * 0.95, r * 0.05, -r * 1.02, r * 0.12, -r * 1.14); c.stroke(); };
    curl(); c.strokeStyle = color; c.lineWidth = r * 0.11; curl();
    c.strokeStyle = INK; c.fillStyle = INK; c.lineWidth = r * 0.05;
    for (const s of [-1, 1]) { oval(c, s * r * 0.33, 0, r * 0.085, r * 0.12); c.fill(); c.save(); c.fillStyle = '#fff'; disc(c, s * r * 0.33 + r * 0.03, -r * 0.045, r * 0.035); c.fill(); c.fillStyle = alpha('#ff5a5a', 0.4); oval(c, s * r * 0.55, r * 0.24, r * 0.14, r * 0.09); c.fill(); c.restore(); }
    c.fillStyle = '#fff'; oval(c, 0, r * 0.4, r * 0.24, r * 0.17); c.fill(); c.stroke(); c.fillStyle = color; disc(c, 0, r * 0.4, r * 0.09); c.fill(); c.stroke();
    c.restore();
  }
  SP.eggFace = eggFace;

  // ───────── Doğum sahnesi ─────────
  const STAGE = (SP.BIRTH_STAGE = 0.46);
  SP.BirthScene = function (canvas) {
    const c = canvas.getContext('2d'); let W = 1, H = 1, dpr = 1, T = 0;
    function resize() {
      const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, d = Math.min(root.devicePixelRatio || 1, 2);
      if (w !== W || h !== H || d !== dpr) { W = w; H = h; dpr = d; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
    }
    // Yarış sonrası: 1 → 2 → 4 → 8 → bebek
    function drawBirth(t, dt, top) {
      T += dt; resize(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#5a0f33'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 24; i++) { c.fillStyle = alpha('#ffffff', 0.05); disc(c, hash(i, 1) * W, ((hash(i, 2) * H - T * 14 * (0.4 + hash(i, 3))) % H + H) % H, 8 + hash(i, 4) * 40); c.fill(); }
      const n = top.length, tall = W < H * 0.9, R = tall ? Math.min(W * 0.19, H * (n > 3 ? 0.052 : 0.066)) : Math.min(W * (n > 3 ? 0.09 : 0.115), H * 0.19), stage = Math.floor(t / STAGE), order = (tall ? [0, 1, 2, 3] : [1, 0, 2, 3]).slice(0, n);
      order.forEach((k, slot) => {
        const r = top[k].racer, first = k === 0;
        const x = tall ? W / 2 : W * (0.5 + (slot - (n - 1) / 2) * (n > 3 ? 0.235 : 0.29)), y = tall ? H * (n > 3 ? 0.22 + slot * 0.195 : 0.28 + slot * 0.24) : H * ((first ? 0.44 : 0.5) + (H < 500 ? 0.065 : 0)), q = R * (first ? 1.14 : 0.95);
        const inStage = (t / STAGE) % 1, bounce = 1 + Math.sin(Math.min(1, inStage * 2) * Math.PI) * 0.07;
        if (stage < 5) {
          const g = c.createRadialGradient(x, y, q * 0.4, x, y, q * 1.7); g.addColorStop(0, alpha('#ffc24a', 0.4)); g.addColorStop(1, alpha('#ffc24a', 0)); c.fillStyle = g; disc(c, x, y, q * 1.7); c.fill();
          c.fillStyle = alpha('#ffe9ad', 0.3); c.strokeStyle = '#ffd257'; c.lineWidth = 4; disc(c, x, y, q * 1.12); c.fill(); c.stroke();
          const n = 2 ** stage, cr = ((q * 0.98) / Math.sqrt(n)) * (n === 1 ? 0.92 : n === 2 ? 0.8 : 0.95);
          for (let i = 0; i < n; i++) { const a = i * 2.39996 + 0.4, d = n === 1 ? 0 : n === 2 ? q * 0.42 : n === 4 ? q * 0.46 : Math.sqrt((i + 0.5) / n) * q * 0.8, ax = n <= 4 ? (i / n) * TAU + 0.5 : a; c.fillStyle = mix('#ffd9a0', r.color, 0.35 + (i % 3) * 0.1); c.strokeStyle = INK; c.lineWidth = 2.6; disc(c, x + Math.cos(ax) * d, y + Math.sin(ax) * d, cr * bounce); c.fill(); c.stroke(); }
        } else drawBaby(c, x, y, q * (0.92 + 0.08 * smooth((t - STAGE * 5) * 3)), r.color, T, k);
        c.font = `400 ${Math.round(q * (tall ? 0.38 : 0.3))}px ${DISPLAY}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = ['#ffd23f', '#f3e6da', '#ff9d6b', '#8ff0e4'][k]; c.fillText(`${top[k].rank}. ${r.name}`, x, y + q * (tall ? 1.68 : 1.78));
      });
    }

    return { draw: drawBirth };
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

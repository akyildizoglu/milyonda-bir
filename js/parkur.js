// Yolculuğun üretimi: js/haritalar.js'teki tariften kanalı kurar, üstüne her yarışta yeni engeller dizer.
// Yarış mantığı kanalın tabanında iki boyutludur: x kanal boyunca yol,
// y orta çizgiden yana uzaklık (sağ +, kenarlarda duvara tırmanır), h tabandan yükseklik.
// Kanalın uzaydaki şekli (viraj, tepe, eğim, atlama) çerçeve dizilerinde durur;
// surface() bu ikisini birleştirip 3B noktayı verir. DOM'a ve three.js'e dokunmaz.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const { clamp, smooth, lerp } = SP;

  const X_MIN = -900, STEP = 20;

  // Bölümleri [yarı genişlik, düz pay, kenar açısı, yan boşluk, tavan] yumuşak geçişlerle birbirine bağlar
  function profiles(map, lay) {
    const [z1, z2, z3] = map.z, K = map.kesit, yer = [['asit', -300, z1 - 280], ['serviks', z1 + 220, z2 - 450], ['rahim', z2 + 450, z3 - 500], ['catal', lay.forkA, lay.forkB], ['oluk', lay.forkB + 600, lay.arena - 500], ['oda', lay.arena + 300, lay.eggX + 700]];
    return ['ws', 'fs', 'cs', 'ss', 'rs'].map((key, k) => {
      const out = [[X_MIN, [120, K.asit[1], K.asit[2], 0, 50][k]]], genis = k > 2; // boşluk ve tavan geniş bölümlerde geç açılır, erken kapanır
      for (const [ad, a, b] of yer) {
        const v = K[ad][k], g = genis && ad === 'rahim';
        if (k === 4 && ad === 'serviks') out.push([z1 + 20, v * 0.64]); // bölge kapıları: tavan alçalır
        if (k === 4 && ad === 'rahim') out.push([z2 - 150, K.serviks[4] * 0.79]);
        out.push([a + (g ? 450 : genis && ad === 'oda' ? 200 : 0), v], [b - (g ? 550 : 0), v]);
      }
      out.push([lay.max, [120, K.oda[1], K.oda[2], 0, 60][k]]);
      return [key, out];
    });
  }
  function knots(list, x) {
    for (let i = 1; i < list.length; i++) if (x <= list[i][0]) {
      const [xa, va] = list[i - 1], [xb, vb] = list[i];
      return lerp(va, vb, smooth((x - xa) / (xb - xa)));
    }
    return list[list.length - 1][1];
  }
  const sample = (arr, x) => {
    const f = clamp((x - X_MIN) / STEP, 0, arr.length - 1.001), i = f | 0;
    return arr[i] + (arr[i + 1] - arr[i]) * (f - i);
  };
  SP.half = (T, x) => sample(T.ws, x); // tabanın yarı genişliği, duvara tırmanan kısım dahil
  SP.side = (T, x) => sample(T.ss, x); SP.roof = (T, x) => sample(T.rs, x); // çizim için: kenardan sonraki boşluk ve tavan
  SP.island = (T, x) => (x <= T.lay.forkA || x >= T.lay.forkB ? 0 : sample(T.is, x));
  SP.bend = (T, x) => sample(T.ks, x); // + sağ viraj
  SP.zoneAt = (T, x) => { let i = 0; while (i < T.zones.length - 1 && x >= T.zones[i].x1) i++; return i; };
  SP.gapAt = (T, x) => T.gaps.find((g) => x > g.a && x < g.b);

  // Kanalın parçaları. Virajların boyu, açısı ve yönü tohumdan gelir ama gidişat hep ileri kalır,
  // böylece kanal kendi üstüne kıvrılmaz.
  function pieces(rnd, map, lay, T) {
    const [z1, z2, z3, z4] = map.z, out = [], jumps = []; let yaw = 0;
    const jump = (a, gap) => { const p = { kind: 'atlama', a, b: a + 700 + gap, gap }; jumps.push(p); out.push(p); };
    const slope = (a, b, amp) => out.push({ kind: 'egim', a, b, amp }); // + çıkış, - iniş
    jump(z1 - 830, 420); jump(z2 - 500, 640); // bölgeden bölgeye hep uçarak geçilir
    const span = [[900, z1 - 900], [z1 + 500, z2 - 560], [z2 + 1000, z3 - 100], [z3, z4 - 100]];
    for (const [z, gap] of map.atla) { const [a, b] = z === 3 ? [lay.forkB + 700, z4 - 1700] : span[z]; jump(Math.round(rnd.range(lerp(a, b, 0.3), lerp(a, b, 0.7) - 350)), gap); }
    slope(z2 - 2500, z2 - 1600, -0.14); slope(z3 - 1000, z3 + 500, 0.3); slope(z4 - 2100, z4 - 800, -0.16);
    const engel = jumps.concat(out.filter((p) => p.kind === 'egim'));
    span.forEach(([a, b], z) => {
      const [La, Lb, da, db] = map.viraj[z]; let x = a;
      while (x < b - 550) {
        const J = jumps.find((p) => p.b > x && p.a < x + La); if (J) { x = J.b; continue; } // atlamada viraj olmaz
        const next = Math.min(b, ...jumps.filter((p) => p.a >= x).map((p) => p.a)); let L = rnd.range(La, Lb); if (next - x - L < 550) L = Math.min(next - x, Lb * 1.15);
        const dis = sample(T.ws, x + L / 2) + sample(T.ss, x + L / 2), deg = Math.min(rnd.range(da, db) * Math.PI / 180, (0.86 * L) / (2 * dis)); // iç duvar kendine değmesin
        const s = yaw > 0.35 ? -1 : yaw < -0.35 ? 1 : rnd.chance(0.5) ? 1 : -1; yaw += s * deg; out.push({ kind: 'viraj', a: x, b: x + L, ang: s * deg }); x += L + rnd.range(30, 160);
      }
      for (let h = a + rnd.range(0, 900); h < b - 1000; h += rnd.range(1500, 2600)) { const L = rnd.range(1050, 1500); if (h + L < b && !engel.some((p) => h < p.b && h + L > p.a)) out.push({ kind: 'tepe', a: h, b: h + L, amp: rnd.range(...map.tepe) * (rnd.chance(0.75) ? 1 : -1) }); }
    });
    return out;
  }

  function buildPath(T, n) {
    const yawRate = new Float32Array(n), pitch = new Float32Array(n);
    for (const p of T.pieces) {
      const L = p.b - p.a;
      for (let i = Math.max(0, Math.floor((p.a - X_MIN) / STEP)); i < n; i++) {
        const s = X_MIN + i * STEP, t = (s - p.a) / L;
        if (t < 0) continue;
        if (t > 1) break;
        if (p.kind === 'viraj') yawRate[i] += (p.ang * (1 - Math.cos(t * SP.TAU))) / L;
        else if (p.kind === 'tepe') pitch[i] += p.amp * Math.sin(t * SP.TAU);
        else if (p.kind === 'egim') pitch[i] += p.amp * Math.sin(t * Math.PI) ** 2;
        else if (p.kind === 'atlama') { const up = 350 / L, dn = 1 - up; pitch[i] += 0.3 * (t < up ? smooth(t / up) : t > dn ? -smooth((1 - t) / up) : Math.cos(((t - up) / (dn - up)) * Math.PI)); }
      }
    }
    for (const k of ['P', 'F', 'U', 'S']) T[k] = new Float32Array(n * 3);
    let yaw = 0, px = 0, py = 0, pz = 0;
    for (let i = 0; i < n; i++) {
      yaw += yawRate[i] * STEP; T.ks[i] = yawRate[i];
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch[i]), sp = Math.sin(pitch[i]);
      const f = [cp * cy, sp, cp * sy], u = [-sp * cy, cp, -sp * sy], r = [-sy, 0, cy]; // r = f × u
      const b = clamp(yawRate[i] * 95, -0.2, 0.2), cb = Math.cos(b), sb = Math.sin(b); // viraj içine yatar
      for (let k = 0; k < 3; k++) { T.F[i * 3 + k] = f[k]; T.U[i * 3 + k] = u[k] * cb + r[k] * sb; T.S[i * 3 + k] = r[k] * cb - u[k] * sb; }
      T.P[i * 3] = px; T.P[i * 3 + 1] = py; T.P[i * 3 + 2] = pz;
      px += f[0] * STEP; py += f[1] * STEP; pz += f[2] * STEP;
    }
  }

  // Tabandaki noktanın 3B konumu ve yerel eksenleri: p konum, f ileri, n zeminden dışarı, s sağ
  const blank = () => ({ p: [0, 0, 0], f: [0, 0, 0], n: [0, 0, 0], s: [0, 0, 0], a: 0 });
  SP.frame = blank;
  SP.surface = function (T, x, y = 0, h = 0, out = blank()) {
    const g = clamp((x - X_MIN) / STEP, 0, T.ws.length - 1.001), i = g | 0, t = g - i, A = i * 3, B = A + 3;
    const w = lerp(T.ws[i], T.ws[i + 1], t), flat = w * lerp(T.fs[i], T.fs[i + 1], t), curl = lerp(T.cs[i], T.cs[i + 1], t);
    const ay = Math.abs(y), sg = y < 0 ? -1 : 1, a = ay <= flat || curl < 0.01 ? 0 : ((ay - flat) * curl) / (w - flat), rad = a ? (w - flat) / curl : 0;
    const u = a ? sg * (flat + rad * Math.sin(a)) : y, v = a ? rad * (1 - Math.cos(a)) : 0, ca = Math.cos(a), sa = Math.sin(a) * sg;
    for (let k = 0; k < 3; k++) {
      const S = lerp(T.S[A + k], T.S[B + k], t), U = lerp(T.U[A + k], T.U[B + k], t);
      out.f[k] = lerp(T.F[A + k], T.F[B + k], t); out.n[k] = U * ca - S * sa; out.s[k] = S * ca + U * sa;
      out.p[k] = lerp(T.P[A + k], T.P[B + k], t) + S * u + U * v + out.n[k] * h;
    }
    out.a = a * sg;
    return out;
  };

  // Kanal kendine yaklaşmasın: uzak iki nokta arasında hep boşluk kalır
  function crossed(T) {
    const P = []; for (let i = 15; i < T.ws.length; i += 5) P.push([T.P[i * 3], T.P[i * 3 + 1], T.P[i * 3 + 2]]);
    for (let i = 0; i < P.length; i++) for (let j = i + 14; j < P.length; j++) if (Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]) < 1000) return true;
    return false;
  }

  // harita: SP.MAPS anahtarı. Aynı tohum aynı kanalı ve aynı engelleri verir
  SP.makeTrack = function (rnd, diff, harita) {
    const map = SP.MAPS[harita] || SP.MAPS.sakin, [z1, z2, z3, z4] = map.z, forkA = z3 + 600;
    // forkA..forkB rahimden iki tüpe ayrılan bölüm, arena yumurtanın odası, eggR yumurtanın tabandaki yarıçapı
    const lay = { forkA, forkB: forkA + map.catal, arena: z4 + 200, eggX: z4 + 1500, end: z4 + 2100, max: z4 + 3200, eggR: 225 };
    const n = Math.ceil((lay.max - X_MIN) / STEP) + 1, T = { X_MIN, X_MAX: lay.max, STEP, length: lay.eggX, map, lay };
    T.zones = map.bolge.map(([name, pal], i) => ({ name, pal, x0: i ? map.z[i - 1] : 0, x1: i < 4 ? map.z[i] : lay.eggX + 200, tip: i === 3 ? 'Işık gelen tüpe gir' : i === 4 ? 'İlk delen kazanır' : '' }));
    for (const [k, list] of profiles(map, lay)) { T[k] = new Float32Array(n); for (let i = 0; i < n; i++) T[k][i] = knots(list, X_MIN + i * STEP); }
    T.is = new Float32Array(n); T.ks = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = X_MIN + i * STEP, t = Math.min(x - forkA, lay.forkB - x); T.is[i] = t <= 0 ? 0 : 88 * smooth(t / 420); }
    for (let k = 0; k < 20; k++) { T.pieces = pieces(rnd, map, lay, T); buildPath(T, n); if (!crossed(T)) break; }
    T.jumps = T.pieces.filter((p) => p.kind === 'atlama').sort((a, b) => a.a - b.a);
    T.gaps = T.jumps.map((p) => ({ a: p.a + 350, b: p.b - 350 }));
    T.flatAt = (x) => sample(T.fs, x); T.curlAt = (x) => sample(T.cs, x);
    T.goodSide = rnd.chance(0.5) ? 1 : -1;
    T.dalga = map.dalga && map.dalga.hep ? { x0: 300, x1: lay.arena - 600, sure: map.dalga.sure } : { x0: z2, x1: z3, sure: 7 };
    T.egg = { x: lay.eggX, y: 0, r: lay.eggR, owner: null, t: 0 };
    // Kısa bölgeye denk gelip zorunlu engellerden biri sığmadıysa baştan dizilir
    const eksik = () => !['kapak', 'makas'].every((k) => T.gates.some((g) => g.kind === k)) || T.sutunlar.length + T.girdaplar.length < 2;
    for (let i = 0; i < 12; i++) { for (const z of T.zones.slice(0, 3)) z.tip = ''; dress(T, rnd, SP.DIFFS[diff].hazard); if (!eksik()) break; }
    return T;
  };

  // ───────── Engeller ─────────
  const HUNI = (SP.HUNI = 0.85), KOL = Math.hypot(1, HUNI); // kapı kollarının yatıklığı
  // Her bölge için o yarışa özel birkaç engel türü çekilir, sonra yol boyunca rastgele dizilişlerle sıralanır.
  // Dizilişler: serpme, çit (tek boşluklu sıra), slalom, koridor, ok. Her birinden geçen bir yol hep vardır.
  function dress(T, rnd, hz) {
    const { map, lay } = T, half = (x) => SP.half(T, x), calm = (x, pad = 160) => !T.jumps.some((p) => x > p.a - pad && x < p.b + pad);
    for (const k of ['bubbles', 'clouds', 'gates', 'cells', 'antibodies', 'currents', 'pickups', 'pads', 'ramps', 'toplar', 'gayzer', 'sutunlar', 'girdaplar', 'suru']) T[k] = [];
    const pick = (type, x, y, h = 0, extra) => T.pickups.push(Object.assign({ type, x, y, h, cd: 0, r: type === 'guc' ? 25 : 14 }, extra));
    // Şimşek dizileri akıcı bir çizgi çizer: izleyen boşluğu da doğru bulur
    const atpLine = (x, y, count = 6, gap = 70, to = y) => { for (let i = 0; i < count; i++) pick('atp', x + i * gap, lerp(y, to, smooth(i / Math.max(1, count - 1)))); };

    const w0 = (x, m) => half(x) - m, any = (x, m) => rnd.range(-w0(x, m), w0(x, m));
    let sinir = 0; // diziliş kendi parçasından taşmaz: sonrası atlama ya da yol ayrımı
    const KOY = {
      balon: { ara: 58, m: 46, koy: (x, y, o) => { if (x > sinir) return; const r = rnd.range(21, 27), m = Math.max(0, Math.min(o ? o.amp : rnd.range(0, 60), w0(x, r) - Math.abs(y))); T.bubbles.push({ x, y0: y, r, amp: m, sp: o ? o.sp : rnd.range(0.8, 1.9), ph: o ? o.ph : rnd.range(0, 6.28), cd: 0 }); } },
      antikor: { ara: 46, m: 40, koy: (x, y) => { if (x < sinir) T.antibodies.push({ x, y, ph: rnd.range(0, 6.28), cd: 0 }); } },
    };
    const SEKIL = {
      serpme(k, x) { const L = rnd.range(650, 900), n = Math.round((L * hz) / (k.ara * 3)); for (let i = 0; i < n; i++) { const q = x + (L * (i + rnd.range(0.1, 0.9))) / n; k.koy(q, any(q, k.m)); } return L; },
      cit(k, x) {
        const n = rnd.int(1, 3); let g = any(x, 90);
        for (let i = 0; i < n; i++) { const q = x + 40 + i * 360, w = w0(q, 26), bos = 92 - 14 * hz, o = { amp: 0, sp: 1, ph: 0 }; g = clamp(g + rnd.pick([-1, 1]) * rnd.range(80, 160), 80 - w, w - 80); for (let y = -w; y <= w; y += k.ara) if (Math.abs(y - g) > bos) k.koy(q, y, o); if (rnd.chance(0.6)) atpLine(q - 120, g, 4, 62); }
        return 80 + (n - 1) * 360;
      },
      slalom(k, x) { const n = rnd.int(3, 5), d = Math.max(330 - 40 * hz, half(x) * 1.2); let s = rnd.pick([-1, 1]); for (let i = 0; i < n; i++, s = -s) { const q = x + 40 + i * d, w = w0(q, 26); for (let y = w; y > w * (0.32 - 0.34 * hz); y -= k.ara) k.koy(q + (w - y) * 0.25, s * y, { amp: 0, sp: 1, ph: 0 }); } return 80 + (n - 1) * d; },
      koridor(k, x) { const L = rnd.range(620, 860), A = rnd.pick([-1, 1]) * rnd.range(40, 110), f = rnd.range(1, 2), bos = 100 - 14 * hz; for (let q = 0; q <= L; q += 84) { const y = A * Math.sin((q / L) * f * Math.PI), w = w0(x + q, 24); for (const s of [-1, 1]) if (Math.abs(y + s * bos) < w) k.koy(x + q, y + s * bos, { amp: 0, sp: 1, ph: 0 }); if (q % 168 === 0) pick('atp', x + q + 42, y); } return L; },
      ok(k, x) { const n = rnd.int(1, 2), s = rnd.pick([-1, 1]); for (let i = 0; i < n; i++) { const q = x + i * 420, w = w0(q, 100); for (let y = 0; y <= w; y += k.ara) { k.koy(q + (s > 0 ? y : w - y) * 1.1, y, { amp: 0, sp: 1, ph: 0 }); if (y) k.koy(q + (s > 0 ? y : w - y) * 1.1, -y, { amp: 0, sp: 1, ph: 0 }); } } return 260 + (n - 1) * 420; },
    };
    const dizi = (k) => (x) => SEKIL[rnd.pick(['serpme', 'cit', 'slalom', 'koridor', 'ok'])](KOY[k], x);

    const nabiz = map.nabiz === 'kalp' ? 1.35 : map.nabiz === 'nefes' ? 0.8 : 1;
    let last = 0; // bir önceki boşluk: sıradaki ondan uzağa düşsün
    const gate = (kind, x) => {
      const w = half(x), pay = kind === 'kapak' ? 70 : 84; let g = kind === 'kapak' ? rnd.range(-70, 70) : rnd.range(-w + pay, w - pay); if (Math.abs(g - last) < 60) g = clamp(g > 0 ? g - 110 : g + 110, -w + pay, w - pay);
      atpLine(x - 330, last, 5, 72, g); last = g;
      if (kind === 'kapak') T.gates.push({ kind, x, gap: g, gh: 66 - 6 * hz, open: 54, it: 0, tut: 0, pay: 30, kal: 30, amp: rnd.range(0, 50), sp: rnd.range(1.2, 1.7) * nabiz, ph: rnd.range(0, 6.28), holes: [], seed: T.gates.length });
      else T.gates.push({ kind, x, gap: g, gh: 104 - 20 * hz, it: 0, pay: 8, kal: 9, amp: rnd.chance(0.45) ? rnd.range(16, 40) : 0, sp: rnd.range(0.7, 1.2), ph: rnd.range(0, 6.28), holes: [], seed: rnd.int(0, 999) });
    };
    const cell = (x, y, r = rnd.range(38, 50)) => x < sinir && T.cells.push({ x, y, hx: x, hy: y, vx: 0, vy: 0, r, state: 'devriye', t: rnd.range(0, 5), ph: rnd.range(0, 6.28), uyku: !!(map.polis && map.polis.uyur), hiz: (map.polis && map.polis.hiz) || 1 });
    const kapilar = (kind) => (x, son) => { const n = rnd.int(1, 3); let q = x + 60 + half(x) * 1.06; for (let i = 0; i < n && q < son - 60; i++) { gate(kind, q); q += rnd.range(600, 740); } return Math.max(260, q - x - 480); };

    const DUZEN = {
      balon: dizi('balon'), antikor: dizi('antikor'), perde: kapilar('perde'), kapak: kapilar('kapak'),
      birikinti(x) { const n = rnd.int(2, 4); for (let i = 0; i < n; i++) { const q = x + 60 + i * 190; if (q < sinir) T.clouds.push({ x: q, y: any(q, 90), r: rnd.range(54, 82) }); if (rnd.chance(0.5 * hz)) KOY.balon.koy(q + 90, any(q + 90, 46)); } return n * 190; },
      polis(x) { const n = Math.max(1, Math.round(rnd.range(1.2, 3.2) * hz)); for (let i = 0; i < n; i++) { const q = x + 150 + i * rnd.range(260, 380); cell(q, any(q, 80)); if (rnd.chance(0.5)) KOY.antikor.koy(q + 130, any(q + 130, 40)); } return 200 + n * 330; },
      top(x) {
        const o = map.top, sec = rnd.pick(o.yol), yol = sec === 'kars' && x + 950 > sinir ? 'yan' : sec, n = Math.max(2, Math.round(rnd.range(2.4, 4.6) * hz)), sp = rnd.range(0.85, 1.35) * (o.hiz || 1), ph = rnd.range(0, 6.28), sira = rnd.chance(0.5);
        for (let i = 0; i < n; i++) {
          const r = rnd.range(...o.r), q = x + 80 + i * (yol === 'kars' ? 130 : 270);
          if (q < sinir) T.toplar.push({ kind: o.id, yol, x: q, y: yol === 'kars' ? any(q, r + 30) : 0, r, sp: sira ? sp : sp * rnd.range(0.8, 1.25), ph: sira ? ph + i * 1.3 : rnd.range(0, 6.28), boy: 900, X: q, Y: 0, H: 0, cd: 0 });
        }
        return yol === 'kars' ? 950 : 160 + (n - 1) * 270;
      },
      // Çapraz kaslar: bir sağ, bir sol duvardan çıkıp yolun üçte ikisini kapatır. Kolun dibinden öteki kolun ucuna zikzak
      makas(x, son) {
        const n = rnd.int(3, 5), sp = rnd.range(1.1, 1.5) * nabiz, ph = rnd.range(0, 6.28), sira = rnd.chance(0.6), cok = 0.66 + 0.05 * hz; let s = rnd.pick([-1, 1]), q = x + 60 + half(x) * 1.2;
        for (let i = 0; i < n && q < son - 60; i++, s = -s) {
          const w = half(q); T.gates.push({ kind: 'makas', yan: s, x: q, w, az: 0.16, cok, gap: 0, gh: 0, amp: 0, it: 0, tut: 0, pay: 30, kal: 30, sp, ph: sira ? ph + i * 1.2 : rnd.range(0, 6.28), holes: [], seed: T.gates.length });
          if (rnd.chance(0.7)) for (const d of [-60, 0, 60]) pick('atp', q + d, -s * w * cok); q += HUNI * 2 * w * cok + 120;
        }
        return Math.max(260, q - x - 380);
      },
      // Doku sütunları: tabandan tavana katı direkler, sıralar şaşırtmalı; bazen sıra sıra sallanırlar
      sutun(x) {
        const n = rnd.int(3, 6), D = rnd.range(150, 178) - 16 * hz, ara = rnd.range(205, 245), salla = rnd.chance(0.5), sp = rnd.range(0.9, 1.5), ph = rnd.range(0, 6.28), kay = rnd.range(-20, 20);
        for (let i = 0; i < n; i++) {
          const q = x + 60 + i * ara, w = half(q), r = rnd.range(23, 31), amp = salla ? rnd.range(22, 44) : 0; if (q > sinir) break;
          for (let y = kay + (i % 2 ? D / 2 : 0) - 4 * D; y < w; y += D) if (w - Math.abs(y) - r - amp > (i % 2 ? 58 + r : 46)) T.sutunlar.push({ x: q + rnd.range(-14, 14), y0: y, y, r, amp, sp, ph: ph + i * Math.PI });
          if (i % 2) for (const s of [-1, 1]) T.sutunlar.push({ x: q, y0: s * (w - 4), y: s * (w - 4), r: r + 8, amp: 0, sp: 0, ph: 0 });
        }
        return 120 + (n - 1) * ara;
      },
      // Bez ağzı: çevresindeki girdap yana çeker, ortasına düşen yavaşlar
      girdap(x) { const n = rnd.int(2, 4); for (let i = 0; i < n; i++) { const q = x + 90 + i * 270; if (q < sinir) T.girdaplar.push({ x: q, y: any(q, 95), r: rnd.range(125, 155) + 12 * hz, yon: rnd.pick([-1, 1]) }); if (rnd.chance(0.5 * hz)) KOY.antikor.koy(q + 135, any(q + 135, 40)); } return 120 + (n - 1) * 270; },
      gayzer(x) { const n = rnd.int(3, 5), sira = rnd.chance(0.5), per = rnd.range(1.9, 2.7); for (let i = 0; i < n && x + 100 + i * 170 < sinir; i++) { const q = x + 60 + i * 170; for (let k = 0; k < (half(q) > 270 ? 3 : 2); k++) if (rnd.chance(0.55 + 0.35 * hz)) T.gayzer.push({ x: q + rnd.range(-40, 40), y: any(q, 60), r: 44, per, ph: sira ? -i * 0.35 + k * per * 0.4 : rnd.range(0, per), on: false }); } return 120 + (n - 1) * 170; },
    };

    // Ağırlıklı çekiliş
    const cek = (W, list) => { let t = rnd() * list.reduce((a, k) => a + (W[k] || 1), 0); for (const k of list) if ((t -= W[k] || 1) <= 0) return k; return list[list.length - 1]; };
    const secim = (W) => { let left = Object.keys(W); const out = []; while (left.length && out.length < 3) { const k = cek(W, left); out.push(k); left = left.filter((q) => q !== k); } return out; };
    function doldur(a, b, z, tur) {
      const cuts = T.jumps.filter((p) => p.b > a && p.a < b), parts = []; let s = a;
      for (const p of cuts) { parts.push([s, p.a - 250]); s = p.b + 200; } parts.push([s, b]);
      let son = null; const sirada = rnd.shuffle(tur.slice()); // çekilen her tür en az bir kez çıksın
      for (const [p0, p1] of parts) for (let x = p0; x < p1 - 420;) {
        sinir = p1; const KAS = (q) => q === 'kapak' || q === 'makas', yer = p1 - x > 640, i = !yer ? sirada.findIndex((q) => !KAS(q)) : b - x < 1200 + 1900 * sirada.filter(KAS).length ? Math.max(0, sirada.findIndex(KAS)) : 0; // kaslar geniş yer ister, sona kalmasınlar
        const k = sirada[i] ?? cek(map.duzen[z], tur.filter((q) => (q !== son || tur.length < 2) && (yer || !KAS(q))).concat(yer ? [] : 'balon')), n = DUZEN[k](x, p1); if (sirada[i]) sirada.splice(i, 1);
        if (!T.zones[z].tip) T.zones[z].tip = k === 'top' ? map.top.uyari : k === 'polis' && map.polis && map.polis.uyur ? 'Turbo akyuvarları uyandırır' : SP.TIP[k];
        son = k; x += n + rnd.range(190, 310);
      }
    }
    const [z1, z2, z3] = map.z, bolge = [[1000, z1 - 1000], [z1 + 700, z2 - 750], [z2 + 1100, z3 + 250], [lay.forkB + 350, lay.arena - 250]];
    T.turler = map.duzen.map(secim);
    // Kapanan kas, çapraz kaslar ve sütun ya da girdap her yarışta bir yerde mutlaka çıkar
    for (const grup of [['kapak'], ['makas'], [rnd.pick(['sutun', 'girdap'])]]) if (!T.turler.some((L) => L.includes(grup[0]))) { const z = rnd.pick([0, 1, 2, 3].filter((i) => map.duzen[i][grup[0]])), L = T.turler[z]; L[L.findIndex((k) => !['kapak', 'makas'].includes(k))] = grup[0]; }
    bolge.forEach(([a, b], z) => doldur(a, b, z, T.turler[z]));

    sinir = lay.forkB;
    // Yol ayrımı: birinden yumurtanın ışığı gelir, ötekinde akıntı ters
    const S = T.goodSide, fa = lay.forkA + 250, fb = lay.forkB - 200, orta = (x, s) => (s * (half(x) + SP.island(T, x))) / 2;
    T.currents.push({ x0: fa, x1: fb, side: S, push: 160 }, { x0: fa, x1: fb, side: -S, push: -130 });
    for (let i = 0, n = rnd.int(1, 2); i < n; i++) { const x = rnd.range(fa + 500, fb - 700) + i * 160; cell(x, -S * rnd.range(150, 270), 40); }
    for (let x = fa + 700; x < fb - 300; x += rnd.range(420, 700) / hz) { const s = rnd.chance(0.65) ? S : -S, k = rnd.pick(['balon', 'antikor']); KOY[k].koy(x, orta(x, s) + rnd.pick([-1, 1]) * rnd.range(34, 70), { amp: 0, sp: 1, ph: 0 }); }
    atpLine(fa + 200, S * 200, 6); atpLine(rnd.range(fa + 1000, fb - 700), S * 170, 7, 70, S * 250);
    for (let x = fa + 700; x < fb - 100; x += rnd.range(1000, 1400)) T.pads.push({ x, y: S * rnd.range(185, 225), len: 170, w: 42 });
    pick('guc', rnd.range(fa + 900, fb - 500), -S * 205, 0, { kind: 'turbo' }); // yanlış tüpün tesellisi

    // ── Ödüller: engelin üstüne düşmeyecek yer aranır ──
    const ardi = (g, x, y, r) => x < g.x + r && x > g.x - HUNI * Math.max(0, g.yan ? g.yan * y - g.w * (1 - 2 * g.cok) + 10 : Math.abs(y - g.gap) + g.amp - g.gh + (g.open || 0) + 10) - r; // kapı kolunun üstünde ya da ulaşılmaz arkasında
    const kapida = (x, on = 340, ar = 130) => T.gates.some((g) => x > g.x - on && x < g.x + ar);
    const sutunda = (x, y, r) => T.sutunlar.some((b) => Math.abs(b.x - x) < b.r + r && Math.abs(b.y0 - y) < b.r + b.amp + r);
    const uzak = (x, y, r) => calm(x, 60) && !T.gates.some((g) => ardi(g, x, y, r + 60)) && !sutunda(x, y, r + 10) && ![T.bubbles, T.antibodies, T.clouds, T.cells, T.gayzer, T.girdaplar].some((L) => L.some((b) => Math.hypot(b.x - x, (b.y ?? b.y0) - y) < r + (b.r || 14)));
    const bul = (x, m, r) => { for (let i = 0; i < 9; i++) { const y = any(x, m); if (uzak(x, y, r)) return y; } return null; };
    const fork = (x) => x > lay.forkA - 150 && x < lay.forkB + 100;
    // Yan yana üç güç: hangisine değersen o an çalışır
    const powers = (x) => { const w = half(x); rnd.shuffle(Object.keys(SP.POWERS)).forEach((kind, i) => pick('guc', x + (i % 2) * 40, (i - 1) * 0.55 * w, 0, { kind })); };
    for (let x = 900; x < lay.arena - 200; x += rnd.range(1500, 2150)) { let q = x; while (q < x + 900 && (fork(q) || !calm(q, 40) || kapida(q) || T.sutunlar.some((b) => Math.abs(b.x - q) < 100))) q += 60; if (!fork(q) && calm(q, 40)) powers(q); }
    for (let x = 620; x < lay.arena - 300; x += rnd.range(900, 1500) / (map.serit || 1)) if (!fork(x) && calm(x, 40)) { const y = bul(x, 70, 60); if (y !== null) T.pads.push({ x, y, len: 170, w: 42 }); }
    // Kıvrım: üstünden geçen havalanır, havada bir güç bekler
    for (let x = rnd.range(1500, 2600); x < z3 - 700; x += rnd.range(2300, 4200)) if (calm(x, 420) && !kapida(x, 720) && !T.sutunlar.some((b) => b.x > x - 60 && b.x < x + 480)) { const y = bul(x, 90, 70); if (y !== null) { T.ramps.push({ x, y, len: 130, w: 52, top: 34 }); pick('guc', x + 330, y, 64, { kind: rnd.pick(['turbo', 'kalkan']) }); } }
    for (const p of T.jumps) { T.pads.push({ x: p.a - 200, y: 0, len: 170, w: 42 }); atpLine(p.b + 80, rnd.pick([-60, 0, 60])); }
    for (let x = 700; x < lay.arena - 600; x += rnd.range(560, 900)) if (!fork(x) && !fork(x + 420) && calm(x) && calm(x + 420)) { const a = bul(x, 70, 30), b = bul(x + 350, 70, 30); if (a !== null && b !== null) atpLine(x, a, 6, 70, b); }
    atpLine(lay.arena + 50, -170, 6, 70, -60); atpLine(lay.arena + 50, 170, 6, 70, 60);
    T.pickups = T.pickups.filter((p) => !T.gates.some((g) => ardi(g, p.x, p.y, 12)) && !sutunda(p.x, p.y, 12)).sort((a, b) => a.x - b.x);
    kalabalik(T, hz, calm);
  }

  // Yorgun sürü: engeller arasında boş kalan yerlerde soluklanan sıradan spermler. Turboyla dalan savurur, turbosuz dalan yavaşlar.
  // Aralarından geçen bir yol hep vardır. Kendi tohumunu kullanır, öteki engellerin yeri değişmez
  function kalabalik(T, hz, calm) {
    const { lay } = T, rnd = SP.rng(Math.round(T.gates.reduce((a, g) => a + g.x * 7 + g.gap, T.pickups.length * 31)));
    const X = [[330, 330], [lay.arena - 150, lay.arena - 150]]; // dolu yerler: [baş, son]
    for (const g of T.gates) X.push([g.x - 300 - half2(T, g.x), g.x]); for (const L of [T.bubbles, T.cells, T.sutunlar, T.antibodies, T.gayzer, T.girdaplar, T.toplar, T.clouds]) for (const o of L) X.push([o.x, o.x]);
    for (const r of T.ramps) X.push([r.x - 120, r.x + 460]); for (const p of T.jumps) X.push([p.a - 260, p.b + 160]); X.push([lay.forkA - 240, lay.forkA + 200]); X.sort((a, b) => a[0] - b[0]);
    for (let i = 1, son = X[0][1]; i < X.length; i++) {
      const a = son + 170, b = X[i][0] - 170; son = Math.max(son, X[i][1]); if (b - a < 260) continue;
      for (let x = a + rnd.range(0, 60); x < b - 180; x += rnd.range(210, 330)) { // öbek öbek, aralarında nefes payı
        const n = Math.min(rnd.int(3, 5), Math.floor((b - x) / 88) + 1), w0 = SP.half(T, x) - 90; let g = rnd.range(-w0, w0); const g1 = clamp(g + rnd.range(-130, 130), -w0, w0), sik = rnd.range(0.34, 0.6) * (0.75 + 0.35 * hz);
        for (let k = 0; k < n; k++, x += 88) {
          const w = SP.half(T, x) - 26, isl = SP.island(T, x), y0 = lerp(g, g1, k / Math.max(1, n - 1)); if (!calm(x, 40)) continue;
          for (let y = -w + (k % 2) * 33; y <= w; y += 66) if (Math.abs(y - y0) > 68 && !(isl > 0 && (Math.abs(y) < isl + 40 || Math.abs(Math.abs(y) - (w + isl) / 2) < 60)) && rnd.chance(sik)) T.suru.push({ x: x + rnd.range(-22, 22), y0: y + rnd.range(-9, 9), y, r: 14, amp: rnd.range(4, 13), sp: rnd.range(0.8, 1.7), ph: rnd.range(0, 6.28), cd: 0, yon: 1, hiz: 0 });
        }
      }
    }
    T.suru.sort((a, b) => a.x - b.x);
  }
  const half2 = (T, x) => SP.half(T, x) * 0.8;

  // Yuvarlanan, zıplayan engelin t anındaki yeri: o.X yol, o.Y yan, o.H yükseklik
  SP.topAt = function (T, o, t, out = o) {
    if (o.yol === 'kars') { // yolun ilerisinden sana doğru gelir, başa dönünce yeniden çıkar
      const q = (((t * 190 * o.sp) / o.boy + o.ph / 6.28) % 1 + 1) % 1, w = SP.half(T, o.x) - o.r - 12; out.k = Math.min(1, q * 8, (1 - q) * 8);
      out.X = o.x + o.boy * (0.95 - q); out.Y = clamp(o.y + Math.sin(t * 1.7 + o.ph) * 55, -w, w); out.H = Math.abs(Math.sin(t * 5 + o.ph)) * 10;
    } else {
      const w = SP.half(T, o.x) - o.r - 12, a = t * o.sp + o.ph; out.k = 1; out.X = o.x; out.Y = w * Math.sin(a); out.H = o.yol === 'sek' ? Math.abs(Math.sin(t * 3.4 + o.ph)) * 96 : 0;
    }
    return out;
  };
  // Fışkıran delik: döngünün son üçte birinde açık; hemen öncesinde kabarcık çıkarır
  SP.gayzerAt = (g, t) => { const q = (((t + g.ph) / g.per) % 1 + 1) % 1; return q > 0.64 ? 1 : q > 0.4 ? (q - 0.4) / 0.24 * 0.5 : 0; };

  // Kasın nabzı -1..1: açıkken bekler, hızla kapanır, kapalıyken bekler
  const nabizAt = (g, t) => Math.tanh(2.2 * (Math.sin(t * g.sp * 1.7 + g.ph) - (g.kind === 'kapak' ? 0.3 : 0)));
  // Çapraz kasın ucu: kendi duvarından öbür duvara doğru uzanır; karşı kol duvarın içinde sayılır
  const ucAt = (g, t) => g.w * (1 - 2 * (g.az + (g.cok - g.az) * (0.5 + 0.5 * nabizAt(g, t)))) + g.it;
  SP.gateY = (T, g, t) => { if (g.yan) return (g.yan * (ucAt(g, t) - g.w - 140)) / 2; const w = SP.half(T, g.x) - g.gh + 40; return clamp(g.gap + g.amp * Math.sin(t * g.sp + g.ph), -w, w); };

  // Boşluğun yarı genişliği: mukus sabit, kas kapağı nabız gibi açılıp kapanır; turboyla gelen kası iter (g.it)
  SP.gateHalf = (g, t) => (g.yan ? (ucAt(g, t) + g.w + 140) / 2 : g.gh + g.it + (g.open ? g.open * nabizAt(g, t) : 0));
  // Kapının iki kolu huni gibi geriye yatar ve katıdır: y yanındaki kolun yol üstündeki yeri
  SP.gateX = (T, g, y, t) => g.x - HUNI * Math.max(0, Math.abs(y - SP.gateY(T, g, t)) - SP.gateHalf(g, t) - g.pay);
  // (x, y)'nin kola uzaklığı. s hangi kol, q kol boyunca yer (eksiyse uçtayız), d uzaklık (eksiyse kolun arkası), nx/ny kolun dışına yön
  SP.gateSep = function (T, g, x, y, t, out = {}) {
    const dy = y - SP.gateY(T, g, t), s = dy < 0 ? -1 : 1, X = x - g.x, D = s * dy - SP.gateHalf(g, t) - g.pay, q = (D - HUNI * X) / KOL;
    if (q > 0) { out.nx = -1 / KOL; out.ny = (-s * HUNI) / KOL; out.d = -(X + HUNI * D) / KOL; }
    else { const L = Math.hypot(X, D) || 1; out.nx = X / L; out.ny = (s * D) / L; out.d = L; }
    out.s = s; out.q = q; out.tx = HUNI / KOL; out.ty = -s / KOL; // t: kol boyunca boşluğa doğru
    return out;
  };

  // Bir noktadaki akıntının ileri itişi (birim/sn)
  SP.currentAt = function (T, x, y) {
    let push = 0;
    for (const c of T.currents) if (x >= c.x0 && x <= c.x1 && Math.sign(y) === c.side) push += c.push;
    return push;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

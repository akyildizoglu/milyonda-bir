// Yolculuğun çevresi: kanalın canlı dokusu, tüycükler, damarlar, yüzen hücreler ve sperm sürüsü.
// Kanalın çerçevesine göre dizilir; yarışın mantığına dokunmaz.
(function (root) {
  const SP = (root.SP = root.SP || {}), THREE = root.THREE;
  if (!THREE) return;
  const { clamp, lerp, smooth, hash, half, TAU } = SP, { plastic, glow, fuse } = SP.M3, { pool } = SP.World;
  const F = SP.frame(), COL = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3();

  // ───────── Bölge renkleri: komşu bölgeye yumuşak geçiş ─────────
  const GEC = 420, PAL = new WeakMap();
  const pal = (T) => { let p = PAL.get(T); if (!p) PAL.set(T, (p = T.zones.map((z) => Object.fromEntries(Object.entries(z.pal).map(([k, c]) => [k, new THREE.Color(c)]))))); return p; };
  function blend(T, x) {
    const i = SP.zoneAt(T, x), z = T.zones[i];
    if (i < T.zones.length - 1 && z.x1 - x < GEC) return [i, i + 1, 0.5 * smooth(1 - (z.x1 - x) / GEC)];
    if (i && x - z.x0 < GEC) return [i, i - 1, 0.5 * smooth(1 - (x - z.x0) / GEC)];
    return [i, i, 0];
  }
  SP.palette = (T, x, key, out) => { const [i, j, k] = blend(T, x), P = pal(T); return out.copy(P[i][key]).lerp(P[j][key], k); };

  // ───────── Doku: hücreli, damarlı, ıslak ─────────
  // Kırmızı kanal hücre kabartısı, yeşil damar ağı, mavi akıntı çizgisi. Kenarları birbirine eklenir.
  function tissueMap() {
    const N = 256, px = new Uint8Array(N * N * 4);
    const worley = (x, y, g, seed) => { // en yakın iki noktaya uzaklık
      const cx = Math.floor(x * g), cy = Math.floor(y * g); let a = 9, b = 9;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const gx = (cx + i + g) % g, gy = (cy + j + g) % g, dx = cx + i + 0.15 + hash(gx + seed, gy) * 0.7 - x * g, dy = cy + j + 0.15 + hash(gx, gy + seed + 9) * 0.7 - y * g, d = Math.hypot(dx, dy); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
      return [a, b];
    };
    const soft = (x, y, gx, gy, s) => { const a = x * gx, b = y * gy, i = Math.floor(a), j = Math.floor(b), u = smooth(a - i), v = smooth(b - j), h = (p, q) => hash((p % gx) + s, (q % gy) + s); return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = i / N, y = j / N, wob = soft(x, y, 6, 6, 40) * 0.05, [a, b] = worley(x, y, 7, 3), [c, d] = worley((x + wob) % 1, (y + wob) % 1, 3, 20), o = (j * N + i) * 4;
      px[o] = 255 * clamp(1.05 - a * a * 1.15 + (b - a) * 0.12, 0, 1); px[o + 1] = 255 * smooth(1 - (d - c) / 0.11) * (0.5 + soft(x, y, 5, 5, 60) * 0.5); px[o + 2] = 255 * soft(x, y, 24, 3, 80); px[o + 3] = 255;
    }
    const t = new THREE.DataTexture(px, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
    return t;
  }
  const U = (SP.doku = { t: { value: 0 }, sis: { value: new THREE.Color() }, isik: { value: new THREE.Color() }, damar: { value: new THREE.Color() }, ara: { value: new THREE.Vector2(350, 2600) }, doku: { value: null }, sade: { value: 0 } });
  const tissue = (akis) => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: Object.assign({ akis: { value: akis } }, U),
    vertexShader: `attribute vec3 renk; attribute float oynak; uniform float t; varying vec2 vU; varying vec3 vC, vP, vN;
      void main(){ vec3 q = position + normal * oynak * (sin(uv.y * 2.1 - t * 2.4) * 7.0 + sin(uv.x * 5.0 + uv.y * 3.7 + t * 1.3) * 3.0); vec4 m = modelViewMatrix * vec4(q, 1.0); vU = uv; vC = renk; vP = m.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `uniform sampler2D doku; uniform float t, akis, sade; uniform vec3 sis, isik, damar; uniform vec2 ara; varying vec2 vU; varying vec3 vC, vP, vN;
      void main(){
        float uz = length(vP); vec3 bak = -vP / uz, n = normalize(vN); if (dot(n, bak) < 0.0) n = -n;
        vec4 d = texture2D(doku, vU); float yakin = 1.0 - smoothstep(500.0, 1500.0, uz);
        vec3 px = dFdx(vP), py = dFdy(vP); vec2 ux = dFdx(vU), uy = dFdy(vU); float det = ux.x * uy.y - ux.y * uy.x;
        if (sade < 0.5 && yakin > 0.01 && abs(det) > 1e-12) { vec3 T = normalize((px * uy.y - py * ux.y) * sign(det)), B = normalize((py * ux.x - px * uy.x) * sign(det)); float hx = texture2D(doku, vU + vec2(0.008, 0.0)).r - d.r, hy = texture2D(doku, vU + vec2(0.0, 0.008)).r - d.r; n = normalize(n - (T * hx + B * hy) * 1.5 * yakin); }
        float on = max(dot(n, normalize(bak + vec3(0.0, 0.45, 0.0))), 0.0), kenar = pow(1.0 - max(dot(n, bak), 0.0), 2.6);
        vec3 c = vC * (0.36 + 0.74 * on) * (0.86 + 0.2 * d.r); c = mix(c, damar, d.g * 0.5);
        c += isik * kenar * 0.34 + vec3(1.0, 0.95, 0.9) * pow(on, 38.0) * 0.5 * yakin;
        c += isik * 0.16 * smoothstep(0.86, 1.0, sin(vU.y * 0.55 - t * 3.2));
        if (akis > 0.5) { float s = texture2D(doku, vec2(vU.x * 0.8, vU.y * 0.22 - t * 0.55)).b; c += isik * smoothstep(0.62, 0.95, s) * 0.34; }
        vec3 dip = sis + isik * 0.42 * pow(max(-vP.z / uz, 0.0), 14.0);
        gl_FragColor = vec4(mix(c, dip, smoothstep(ara.x, ara.y, uz)), 1.0); }`,
  });

  // ───────── Kesit: tabanın kenarından tavana ─────────
  const lump = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = smooth(x - i), v = smooth(z - j); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
  // Kıvrım çeşitleri: halka, sarmal, yumru, boyuna kat, yaprak. Hangi bölgede hangisi: haritanın `kat` listesi
  const FOLD = [
    (x, q) => 24 * Math.abs(Math.sin(x / 88 + lump(x / 400, q * 3) * 2)) ** 0.7 + 18 * lump(x / 120, q * 7),
    (x, q, s) => 20 * Math.abs(Math.sin(x / 64 + s * q * 4.5)) ** 0.8 + 14 * lump(x / 90, q * 6),
    (x, q, s) => 96 * lump(x / 300 + s * 7, q * 6) + 34 * lump(x / 95, q * 15 + s * 3),
    (x, q) => 20 * Math.abs(Math.sin(q * 17 + lump(x / 420, 1) * 4)) ** 0.8 + 10 * Math.sin(x / 150) + 8 * lump(x / 70, q * 9),
    (x, q, s) => 70 * Math.abs(Math.sin(q * 9 + lump(x / 500, 5) * 2)) ** 0.8 + 50 * lump(x / 220 + s * 5, q * 6),
  ];
  const W = { u: 0, v: 0, r: 0, ue: 0, ve: 0 };
  // q: 0 tabanın kenarı, 0.1 kıvrımlı dudak, 0.24'e kadar yana açılan yamaç, 1 tavanın ortası; sd: -1 sol, +1 sağ
  function wall(T, x, q, sd) {
    const w = half(T, x), c = Math.max(0.02, T.curlAt(x)), fl = w * T.flatAt(x), rad = (w - fl) / c, ue = fl + rad * Math.sin(c), ve = rad * (1 - Math.cos(c)), ex = SP.side(T, x), H = SP.roof(T, x);
    let u, v; const kk = Math.min(1, H / 150);
    if (q < 0.1) { u = ue + 200 * q; v = ve + Math.sin(q * 10 * Math.PI) * 26 * kk; }
    else if (q < 0.24) { const k = (q - 0.1) / 0.14; u = ue + 20 + ex * k; v = ve + ex * 0.2 * k * k; }
    else { const a = ((q - 0.24) / 0.76) * (Math.PI / 2); u = (ue + 20 + ex) * Math.cos(a); v = ve + ex * 0.2 + H * Math.sin(a); }
    const [i, j, k] = blend(T, x), K = T.map.kat, f = (k ? lerp(FOLD[K[i]](x, q, sd), FOLD[K[j]](x, q, sd), k) : FOLD[K[i]](x, q, sd)) * smooth((q - 0.1) / 0.1) * kk, vc = ve + H * 0.35, L = Math.hypot(u, v - vc) || 1;
    W.u = (u - (u / L) * f) * sd; W.v = v - ((v - vc) / L) * f; W.r = f; W.ue = ue; W.ve = ve;
    return W;
  }
  const local = (f, u, v, out) => { for (let k = 0; k < 3; k++) out[k] = f.p[k] + f.s[k] * u + f.n[k] * v; return out; };
  SP.kesit = { wall, local };

  // x satırları ve enine sütunlardan yüzey; fn(x, satırÇerçevesi, j, o) o.p konum, o.a/o.b doku, o.w oynaklık, COL renk doldurur
  function skin(T, xs, cols, fn) {
    const n = xs.length * cols, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), renk = new Float32Array(n * 3), oyn = new Float32Array(n), idx = new Uint32Array((xs.length - 1) * (cols - 1) * 6), o = { p: [0, 0, 0], a: 0, b: 0, w: 0 };
    let q = 0;
    xs.forEach((x, i) => {
      SP.surface(T, x, 0, 0, F); const f = { p: F.p.slice(), s: F.s.slice(), n: F.n.slice() };
      for (let j = 0; j < cols; j++) { const k = i * cols + j; fn(x, f, j, o); pos.set(o.p, k * 3); uv[k * 2] = o.a; uv[k * 2 + 1] = o.b; renk[k * 3] = COL.r; renk[k * 3 + 1] = COL.g; renk[k * 3 + 2] = COL.b; oyn[k] = o.w; if (i && j) { const a = k - cols - 1, b = k - cols, c = k - 1; idx[q++] = a; idx[q++] = b; idx[q++] = c; idx[q++] = b; idx[q++] = k; idx[q++] = c; } }
    });
    const g = new THREE.BufferGeometry(); g.setIndex(new THREE.BufferAttribute(idx, 1));
    for (const [k, a, s] of [['position', pos, 3], ['uv', uv, 2], ['renk', renk, 3], ['oynak', oyn, 1]]) g.setAttribute(k, new THREE.BufferAttribute(a, s));
    g.computeVertexNormals(); return g;
  }

  let P = null;
  function props() {
    if (P) return P;
    const lo = new THREE.SphereGeometry(1, 12, 8), xs = new THREE.SphereGeometry(1, 7, 5), cap = new THREE.SphereGeometry(1, 14, 5, 0, TAU, 0, Math.PI / 2), ring = new THREE.TorusGeometry(1, 0.34, 6, 14), cyl = new THREE.CylinderGeometry(0.3, 1, 1, 5, 1, true); // yüzlercesi çizilir: az üçgen
    const helix = new THREE.Curve(); helix.getPoint = (t, o = new THREE.Vector3()) => o.set(Math.cos(t * 17) * 17 * (1 - t * 0.5), t * 150 - 12, Math.sin(t * 17) * 17 * (1 - t * 0.5));
    const G = SP.M3.topGeo(true); // yuvarlanan engellerin biçimi uzakta süs olarak da yüzer
    const rbc = [[0, 0.1], [0.35, 0.12], [0.7, 0.26], [0.92, 0.22], [1, 0], [0.92, -0.22], [0.7, -0.26], [0.35, -0.12], [0, -0.1]].map(([x, y]) => new THREE.Vector2(x, y)).reverse();
    P = {
      bez: fuse([[cap, '#ff9f86', [0, -8, 0], [52, 34, 52]], [ring, '#d64a63', [0, 24, 0], [15, 15, 12], [Math.PI / 2, 0, 0]], [xs, '#6d1634', [0, 23, 0], [13, 5, 13]]]), // rahim bezi ağzı
      damar: fuse([[new THREE.TubeGeometry(helix, 44, 6, 5), '#ff3f55']]),
      yelpaze: fuse([-3, -2, -1, 0, 1, 2, 3].flatMap((i) => { const a = i * 0.3, L = 104 - Math.abs(i) * 9; return [[cyl, '#ff7d9c', [Math.sin(a) * L * 0.46, Math.cos(a) * L * 0.46 - 6, 0], [4.5, L, 4.5], [0, 0, -a]], ...[0.55, 0.8].map((k, n) => [cyl, '#ffa9b8', [Math.sin(a) * L * k + (n ? 7 : -7), Math.cos(a) * L * k + 8, 0], [2.4, 34, 2.4], [0, 0, -a + (n ? -0.7 : 0.7)]])]; })),
      basil: fuse([0, 1, 2, 3].map((i) => [lo, i % 2 ? '#a6dc4c' : '#8fcb3c', [(i - 1.5) * 23, Math.sin(i * 1.3) * 5, 0], [13.5, 7, 7], [0, 0, Math.cos(i * 1.3) * 0.25]])), // laktobasil zinciri
      tuy: (() => { const g = new THREE.ConeGeometry(1, 1, 4, 4, true); g.translate(0, 0.5, 0); return g; })(),
      tel: (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 5, 6, true); g.translate(0, 0.5, 0); const A = g.attributes.position; for (let i = 0; i < A.count; i++) { const k = 0.28 + 1.1 * Math.abs(A.getY(i) - 0.5) ** 2 * 3; A.setX(i, A.getX(i) * k); A.setZ(i, A.getZ(i) * k); } g.computeVertexNormals(); return g; })(),
      alyuvar: new THREE.LatheGeometry(rbc, 20), biber: G.biber, virus: G.virus, cekirdek: G.cekirdek, sevgi: SP.M3.kalpGeo(16, 3), gul: SP.M3.gulGeo(),
      yaprak: fuse([[new THREE.SphereGeometry(1, 7, 4), '#ffffff', [0, 0, 0], [1, 0.12, 0.74], [0, 0, 0.12]]]),
      kelebek: fuse([[xs, '#5a2340', [0, 0, 0], [0.62, 0.11, 0.11]], ...[-1, 1].flatMap((k) => [[xs, '#ffffff', [0.26, 0.05, k * 0.56], [0.46, 0.05, 0.54], [0, k * -0.5, 0]], [xs, '#ffd9ee', [-0.34, 0.05, k * 0.42], [0.34, 0.05, 0.4], [0, k * 0.5, 0]], [xs, '#ff5f9e', [0.32, 0.09, k * 0.66], [0.17, 0.04, 0.2]]])]),
      kalpdal: fuse([[-24, 58, 0.34, 15], [2, 92, 0, 20], [25, 66, -0.32, 16]].flatMap(([z, H, e, r]) => [[cyl, '#4fae5c', [0, H * 0.48 - 6, z * 0.55], [3, H, 3], [-e, 0, 0]], [SP.M3.kalpGeo(16, 3), '#ff2e63', [0, H, z], r], [xs, '#3f9a4e', [0, H * 0.4, z * 0.5 + 7], [2, 5, 9], [0.6, 0, 0]]])), // dalında kalpler
      kor: xs, yildiz: new THREE.OctahedronGeometry(1), top: new THREE.SphereGeometry(1, 16, 12),
      sperm: fuse([[lo, '#fff4e4', [0, 0, 0], [15, 10, 11]], [new THREE.CylinderGeometry(0.7, 3.6, 92, 4, 11, true), '#ffe3d2', [-54, 0, 0], 1, [0, 0, Math.PI / 2]]]),
      yorgun: fuse([[new THREE.SphereGeometry(1, 22, 14), '#fff4e4', [0, 0, 0], [15, 10, 11]], [new THREE.CylinderGeometry(0.7, 3.6, 92, 7, 14, true), '#ffe3d2', [-54, 0, 0], 1, [0, 0, Math.PI / 2]]]), // yoldaki sürü: yakından görülür
      duz: new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.12, side: THREE.DoubleSide }),
      lam: new THREE.MeshLambertMaterial({ vertexColors: true, color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.12 }),
    };
    // Tüycükler hep birlikte dalgalanır
    P.tuyMat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffd9a8', emissiveIntensity: 0.25, side: THREE.DoubleSide });
    P.tuyMat.onBeforeCompile = (s) => { s.uniforms.zaman = U.t; s.vertexShader = 'uniform float zaman;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; { float b = position.y * position.y; vec3 o = instanceMatrix[3].xyz; float f = zaman * 5.5 - (o.x + o.z) * 0.014; transformed.x += (0.7 + sin(f) * 0.9) * b * 11.0; transformed.y -= b * 0.16 * (1.0 + sin(f)); }'); };
    // Sürüdeki spermlerin kuyruğu gölgelendiricide çırpar
    P.surMat = new THREE.MeshLambertMaterial({ vertexColors: true, color: '#ffffff', emissive: '#ffcdb8', emissiveIntensity: 0.3 });
    P.surMat.onBeforeCompile = (s) => { s.uniforms.zaman = U.t; s.vertexShader = 'uniform float zaman;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; { float k = clamp((-position.x - 6.0) / 94.0, 0.0, 1.0); float f = position.x * 0.085 + zaman * 19.0 + instanceMatrix[3].y * 0.4 + instanceMatrix[3].z * 0.2; transformed.z += sin(f) * k * 17.0; transformed.y += cos(f * 0.7) * k * 7.0; }'); };
    return P;
  }

  SP.Scenery = function (T, group, own) {
    const G = props(), { map, lay: LAY } = T, [z1, z2, z3, z4] = map.z, rnd = SP.rng(Math.round(Math.abs(T.P[3000]) * 1e3) + 7), xs = []; for (let x = T.X_MIN + 20; x <= LAY.max - 20; x += 25) xs.push(x);
    if (!U.doku.value) U.doku.value = tissueMap();
    const matF = own(tissue(1)), matW = own(tissue(0)), strips = [];
    const strip = (rows, cols, mat, fn) => { const m = new THREE.Mesh(own(skin(T, rows, cols, fn)), mat); m.frustumCulled = false; group.add(m); strips.push({ m, rows, cols }); };
    const tone = (x, y) => { // yol ayrımında iyi tüp ışıklı, öteki soğuk
      const k = smooth((x - LAY.forkA + 160) / 260) * smooth((LAY.forkB + 200 - x) / 300); if (k <= 0) return; const good = smooth((y * T.goodSide) / 60 + 0.5);
      COL.lerp(V.r = V.r || new THREE.Color('#ffe39a'), 0.36 * good * k); COL.lerp(V.g = V.g || new THREE.Color('#4d5a8c'), 0.62 * (1 - good) * k);
    };
    const acid = new THREE.Color(map.renk.cukur), tmp = new THREE.Color();

    // ── Taban ──
    strip(xs, 19, matF, (x, f, j, o) => {
      const k = (j / 18) * 2 - 1, w = half(T, x), y = k * w, g = SP.gapAt(T, x), dip = g ? Math.sin(((x - g.a) / (g.b - g.a)) * Math.PI) ** 0.6 * 52 * (1 - k * k * 0.6) : 0, rib = Math.abs(Math.sin(x / 88));
      SP.surface(T, x, y, -dip - (1 - rib) * 2.5, F); o.p[0] = F.p[0]; o.p[1] = F.p[1]; o.p[2] = F.p[2]; o.a = y / 230; o.b = x / 230; o.w = 0;
      SP.palette(T, x, 'floor', COL).multiplyScalar(0.84 + rib * 0.2); if (dip) COL.lerp(acid, Math.min(0.85, dip / 40)); tone(x, y);
    });
    // ── Duvar ve tavan ──
    const QS = [0, 0.034, 0.067, 0.1, 0.135, 0.17, 0.205, 0.24, 0.3, 0.37, 0.44, 0.52, 0.6, 0.69, 0.78, 0.89], ROW = [...QS.map((q) => [q, 1]), [1, 1], ...QS.slice().reverse().map((q) => [q, -1])];
    strip(xs, ROW.length, matW, (x, f, j, o) => {
      const [q, sd] = ROW[j], a = wall(T, x, q, sd); local(f, a.u, a.v, o.p);
      const L = (SP.side(T, x) + SP.roof(T, x) + 200) / 230; o.a = sd * (q * L * 1.25 + 0.4); o.b = x / 230; o.w = smooth((q - 0.24) / 0.2);
      SP.palette(T, x, 'floor', tmp); SP.palette(T, x, 'wall', COL).lerp(tmp, 0.55 * (1 - smooth(q / 0.2))).multiplyScalar(0.7 + clamp(a.r / 60, 0, 1) * 0.5); tone(x, sd * 100);
    });
    // ── İki tüpü ayıran perde: tabandan tavana ──
    const fork = []; for (let x = LAY.forkA + 10; x <= LAY.forkB - 10; x += 25) fork.push(x);
    strip(fork, 17, matW, (x, f, j, o) => {
      const k = j / 16, up = 1 - Math.abs(k * 2 - 1), sd = k < 0.5 ? -1 : 1, H = SP.roof(T, x) + wall(T, x, 0, 1).ve + 12, isl = SP.island(T, x), kab = (up * 2 - 0.9) ** 4, wide = isl * (1 + (up < 0.45 ? 0.06 : 0.9) * kab) - 8; // dibi çarpışma sınırını aşmasın: sperm duvarın içine girmiş görünür
      local(f, j === 8 ? 0 : sd * (wide + 7 * Math.abs(Math.sin(x / 88)) * Math.min(1, isl / 40)), up * H - 4, o.p); o.a = sd * (up * 1.4 + 3); o.b = x / 230; o.w = 0; SP.palette(T, x, 'wall', COL); tone(x, sd * 100);
    });

    // ── Üstünden atlanan kıvrımlar: yavaş yükselen, ucu dönük doku ──
    const bumps = T.ramps.map((p) => {
      const rows = []; for (let i = 0; i <= 16; i++) rows.push(p.x - 14 + (p.len + 78) * (i / 16));
      const m = new THREE.Mesh(own(skin(T, rows, 13, (x, f, j, o) => { const k = (j / 12) * 2 - 1, q = (x - p.x) / p.len, up = q <= 1 ? clamp(q, 0, 1) : 1 - smooth((q - 1) / 0.42), h = p.top * up * (1 - Math.abs(k) ** 5) - 2; SP.surface(T, x, p.y + k * p.w * 1.35, h, F); o.p[0] = F.p[0]; o.p[1] = F.p[1]; o.p[2] = F.p[2]; o.a = k * 0.3; o.b = x / 230; o.w = 0; SP.palette(T, x, 'glow', COL).lerp(SP.palette(T, x, 'floor', tmp), 0.45 + 0.35 * Math.abs(k)); })), matF); group.add(m); return { m, x: p.x };
    });
    // Kas kapağı: iki etli kol, js/sim.js'teki katı kollarla birebir aynı yerde. fn(g, t) her karede yeniden yerleştirir
    function flap(g) {
      const A = 13, B = 15, n = A * B * 2, pos = new Float32Array(n * 3), uv = [], renk = [], idx = [], F0 = SP.frame(), F1 = SP.frame(), h = SP.HUNI, K = Math.hypot(1, h);
      SP.palette(T, g.x, 'wall', tmp); const lip = SP.palette(T, g.x, 'glow', new THREE.Color()).clone();
      for (let s = 0; s < 2; s++) for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) {
        const d = Math.abs((j / (B - 1)) * 2 - 1); uv.push(d * 1.8, i / 6.5); COL.copy(tmp).lerp(lip, 0.6 * (1 - smooth(d / 0.6))); renk.push(COL.r, COL.g, COL.b);
        if (i && j) { const o = s * A * B + i * B + j; idx.push(o - B - 1, o - B, o - 1, o - B, o, o - 1); }
      }
      const ge = own(new THREE.BufferGeometry()); ge.setIndex(idx); for (const [k, a, s] of [['position', pos, 3], ['uv', uv, 2], ['renk', renk, 3], ['oynak', new Float32Array(n), 1]]) ge.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), s));
      const m = new THREE.Mesh(ge, matW), P = ge.attributes.position; m.frustumCulled = false; group.add(m);
      m.userData.yerles = (t, cek) => {
        const gy = SP.gateY(T, g, t), gh = SP.gateHalf(g, t) + g.pay + cek, es = g.deg === undefined ? 0 : Math.exp(-6 * (t - g.deg)) * Math.cos(22 * (t - g.deg)) * 13;
        for (let s = 0; s < 2; s++) { const sd = s ? 1 : -1, son = Math.max(60, half(T, g.x) + 70 + SP.side(T, g.x) * 0.9 - sd * gy - gh) * K; if (g.yan && sd !== g.yan) continue; // çapraz kasın tek kolu var
          for (let j = 0; j < B; j++) {
            const k = (j / (B - 1)) * 2 - 1, d = Math.abs(k), yon = Math.sign(k), uc = d < 0.5, a = d * Math.PI, L = uc ? 0 : ((d - 0.5) * 2) ** 1.3 * son;
            // (ux, uy) kol boyunca dışa, (nx, ny) kola dik; uçta yarım yuvarlak
            const ux = -h / K, uy = 1 / K, nx = 1 / K, ny = h / K, al = uc ? -Math.cos(a) * g.kal : L, en = uc ? Math.sin(a) * g.kal * yon : yon * g.kal, bx = al * ux + en * nx, by = gh + al * uy + en * ny;
            const x = g.x + bx, y = sd * by + gy, w = half(T, x), yk = clamp(y, -w, w), it = es * Math.exp(-(((y - (g.degY || 0)) / 60) ** 2)); SP.surface(T, x, 0, 0, F0); SP.surface(T, x, yk, 0, F1);
            let u = y - yk; for (let q = 0; q < 3; q++) u += (F1.p[q] - F0.p[q]) * F0.s[q];
            for (let i = 0; i < A; i++) { const H = -60 + (i / (A - 1)) * 420, bog = yon * (uc ? 1 : 1 + d) * 3.5 * Math.sin(H / 19 + d * 2) + it, o = s * A * B + i * B + j; P.setXYZ(o, F0.p[0] + F0.s[0] * u + F0.n[0] * H + F0.f[0] * bog, F0.p[1] + F0.s[1] * u + F0.n[1] * H + F0.f[1] * bog, F0.p[2] + F0.s[2] * u + F0.n[2] * H + F0.f[2] * bog); }
          } }
        P.needsUpdate = true; ge.computeVertexNormals();
      };
      return m;
    }

    // Doku sütunu: dibi ve tepesi yayılan, tavana kadar çıkan katı direk
    function column(b) {
      const A = 11, B = 12, tall = SP.roof(T, b.x) + 130, pos = [], uv = [], renk = [], idx = [], f = hash(b.x, 7) * TAU;
      SP.palette(T, b.x, 'wall', tmp); const lip = SP.palette(T, b.x, 'floor', new THREE.Color()).clone().multiplyScalar(1.06);
      for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) {
        const k = i / (A - 1), H = -14 + (k ** 1.5) * tall, a = (j / (B - 1)) * TAU, yay = 1 + 0.55 * Math.exp(-(H + 14) / 16) + 1.5 * Math.max(0, k - 0.6) ** 1.6, r = b.r * yay * (1 + 0.07 * Math.sin(H / 15 + f + 2 * Math.sin(a)));
        pos.push(Math.cos(a) * r, H, Math.sin(a) * r); uv.push((j / (B - 1)) * 0.9, H / 230 + f); COL.copy(tmp).lerp(lip, 0.75 * (1 - smooth((H - 6) / 190))); renk.push(COL.r, COL.g, COL.b);
        if (i && j) { const o = i * B + j; idx.push(o - B - 1, o - B, o - 1, o - B, o, o - 1); }
      }
      const g = own(new THREE.BufferGeometry()); g.setIndex(idx); for (const [k, a, s] of [['position', pos, 3], ['uv', uv, 2], ['renk', renk, 3], ['oynak', new Float32Array(A * B), 1]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), s)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, matW); m.frustumCulled = false; group.add(m); return m;
    }

    // ── Duran süsler: 900 birimlik öbekler hâlinde, sadece yakındakiler çizilir ──
    const chunks = [];
    function scatter(geo, mat, items) {
      const by = {}; for (const o of items) (by[Math.floor(o.x / 900)] = by[Math.floor(o.x / 900)] || []).push(o);
      for (const k in by) { const L = by[k], im = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((o, i) => { im.setMatrixAt(i, o.m); im.setColorAt(i, COL.set(o.c || '#ffffff')); }); im.frustumCulled = false; im.visible = false; group.add(im); chunks.push({ im, n: L.length, a: k * 900, b: k * 900 + 900 }); }
    }
    // Duvarın (q, sd) noktasına, içeri bakacak biçimde diker
    const pa = [0, 0, 0], pb = [0, 0, 0];
    function plant(x, q, sd, yaw, sx, sy = sx, sz = sx, sink = 0) {
      SP.surface(T, x, 0, 0, F); let a = wall(T, x, q, sd); const cu = 0, cv = a.ve + SP.roof(T, x) * 0.4; local(F, a.u, a.v, pa); const du = cu - a.u, dv = cv - a.v; a = wall(T, x, q + 0.012, sd); local(F, a.u, a.v, pb);
      V2.set(F.f[0], F.f[1], F.f[2]); V.set(pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]).normalize(); V3.crossVectors(V2, V).normalize();
      if (V3.x * (F.s[0] * du + F.n[0] * dv) + V3.y * (F.s[1] * du + F.n[1] * dv) + V3.z * (F.s[2] * du + F.n[2] * dv) < 0) V3.negate();
      V.crossVectors(V2, V3).normalize(); const m = new THREE.Matrix4().makeBasis(V2, V3, V); m.setPosition(pa[0] - V3.x * sink, pa[1] - V3.y * sink, pa[2] - V3.z * sink);
      return m.multiply(M.makeRotationY(yaw)).scale(V2.set(sx, sy, sz));
    }
    // Tüycükler: fallop tüpünde her yanda, öteki bölgelerde sadece kenar dudağında
    const hair = [];
    for (let x = 200; x < z4 + 600; x += x > z3 && x < z4 - 100 ? 15 : 34) for (const sd of [-1, 1]) {
      const tup = x > z3 - 200 && x < z4 + 100, R = map.tuy; hair.push({ x, m: plant(x + rnd.range(-6, 6), 0.055, sd, rnd.range(-0.4, 0.4), 2.3, tup ? 46 : 24, 2.3, 4), c: tup ? R[3] : x < z1 + 120 ? R[0] : x < z2 + 300 ? R[1] : R[2] });
      if (tup) for (let i = 0; i < 4; i++) hair.push({ x, m: plant(x + rnd.range(-8, 8), rnd.range(0.13, 0.97), sd, rnd.range(-0.4, 0.4), 2.4, rnd.range(38, 66), 2.4, 4), c: rnd.pick(R.slice(3)) });
    }
    scatter(G.tuy, G.tuyMat, rnd.shuffle(hair)); // karışık sıra: hafif kipte ilk yarısı çizilince her yandan eşit seyrelir
    // Rahmin yamaçları: bez ağızları, sarmal damarlar, yelpaze kılcallar
    const bez = [], damar = [], yel = [];
    for (let x = z2 + 400; x < z3 + 200; x += 38) for (const sd of [-1, 1]) {
      const r = rnd(), q = rnd.range(0.12, r < 0.55 ? 0.42 : 0.23);
      if (r < 0.5) bez.push({ x, m: plant(x, q, sd, 0, rnd.range(0.6, 1.5), rnd.range(0.7, 1.3), rnd.range(0.6, 1.5)), c: rnd.pick(map.bitki[0]) });
      else if (r < 0.66) damar.push({ x, m: plant(x, q, sd, rnd.range(0, 6), rnd.range(0.8, 1.7)), c: rnd.pick(map.bitki[1]) });
      else if (r < 0.95) yel.push({ x, m: plant(x, q, sd, rnd.range(-1.9, -1.2), rnd.range(0.7, 1.7)), c: rnd.pick(map.bitki[2]) });
    }
    if (map.gul) { // sevgililer günü: bez ağızları gül, kılcallar kalpli dal olur; yol boyunca kenarda güller açar
      const gul = [...bez, ...damar].map((o) => ({ x: o.x, c: o.c, m: o.m.multiply(M.makeScale(44, 44, 44)) }));
      for (let x = 260; x < z4 + 500; x += x > z2 && x < z3 ? 84 : 118) for (const sd of [-1, 1]) if (rnd.chance(x < z2 ? 0.3 : 0.12)) yel.push({ x, m: plant(x, rnd.range(0.08, 0.14), sd, -1.55 + rnd.range(-0.5, 0.5), rnd.range(0.55, 0.95)), c: rnd.pick(map.bitki[2]) }); else if (rnd.chance(0.8)) gul.push({ x, m: plant(x + rnd.range(-20, 20), rnd.range(0.05, 0.11), sd, rnd.range(0, 6), rnd.range(15, 25)), c: rnd.pick(map.bitki[0]) });
      scatter(G.gul, G.lam, gul); scatter(G.kalpdal, G.lam, yel.map((o) => ({ x: o.x, c: o.c, m: o.m.multiply(M.makeRotationY(1.55)) })));
    } else { scatter(G.bez, G.lam, bez); scatter(G.damar, G.lam, damar); scatter(G.yelpaze, G.lam, yel); }
    // Duvardan duvara gerilen mukus telleri: çoğu haritada serviks, nezlede her yer
    const tel = [], susu = [], pc = new THREE.Vector3();
    const ARA = [[300, z1 - 200], [z1 + 220, z2 - 600], [z2 + 300, z3 + 300], [z3 + 500, z4]];
    for (const z of map.tel) for (let x = ARA[z][0]; x < ARA[z][1]; x += z === 1 ? 62 : 104) {
      if (SP.island(T, x) > 0) continue; const q1 = rnd.range(0.26, 0.6), q2 = rnd.range(0.3, 0.95), s1 = rnd.chance(0.5) ? 1 : -1; SP.surface(T, x, 0, 0, F); let a = wall(T, x, q1, s1); if (a.v < 105) continue; local(F, a.u, a.v, pa); const x2 = x + rnd.range(-60, 60); SP.surface(T, x2, 0, 0, F); a = wall(T, x2, q2, -s1); if (a.v < 105) continue; local(F, a.u, a.v, pb);
      V.set(pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]); const L = V.length(), r = rnd.range(5, 10); Q.setFromUnitVectors(V2.set(0, 1, 0), V.normalize()); tel.push({ x, m: new THREE.Matrix4().compose(pc.set(...pa), Q, V3.set(r, L, r)), c: rnd.pick(map.renk.perde) });
      if (map.gul) for (const k of [0.3, 0.5, 0.7]) { SP.surface(T, x, 0, 0, F); if (pa.reduce((h, v, i) => h + (lerp(v, pb[i], k) - F.p[i]) * F.n[i], 0) < 165) continue; susu.push({ x, c: rnd.pick(['#ff2e63', '#ffffff', '#ffd23f']), m: new THREE.Matrix4().makeBasis(V.set(...F.f), V2.set(...F.n), V3.set(...F.s)).setPosition(...pa.map((v, i) => lerp(v, pb[i], k))).scale(V.setScalar(rnd.range(11, 17))) }); } // ipe dizili kalpler, kameranın yolunda değil
    }
    scatter(G.sevgi, G.duz, susu);
    scatter(G.tel, own(plastic('#ffffff', { transparent: true, opacity: 0.62, shininess: 120, specular: 0xffffff, depthWrite: false })), tel);

    // ── Sıvıda yüzenler ──
    const float = [], put = (kind, x, u, v, s, c) => { SP.surface(T, x, 0, 0, F); float.push({ kind, x, p: local(F, u, v, [0, 0, 0]), s, c, yon: Math.atan2(-F.f[2], F.f[0]), r: rnd.range(0, TAU), w: rnd.range(-0.7, 0.7) }); };
    const drift = (kind, a, b, step, size, cols, low = 0.35) => { for (let x = a; x < b; x += rnd.range(0.5, 1.5) * step) { const e = wall(T, x, 0.24, 1), an = rnd.range(0.12, 0.88) * Math.PI, k = rnd.range(low, 0.84), H = SP.roof(T, x); let u = Math.cos(an) * (e.ue + SP.side(T, x)) * k; const v = e.ve + 50 + Math.sin(an) * H * k, isl = SP.island(T, x); if (isl > 2 && Math.abs(u) < isl + 40) u = Math.sign(u || 1) * (isl + 40); put(kind, x, u, v, rnd.range(...size), rnd.pick(cols)); } };
    map.yuzen.forEach((L, z) => L.forEach(([kind, step, size, cols]) => drift(kind, ...ARA[z], step, size, cols)));
    // Yumurtanın çevresinde yıldız gibi dağılan bakım hücreleri
    for (let i = 0; i < 190; i++) { const a = rnd.range(0, TAU), b = Math.acos(rnd.range(-0.25, 1)), d = rnd.range(330, 760), x = LAY.eggX + Math.cos(a) * Math.sin(b) * d, u = Math.sin(a) * Math.sin(b) * d, v = 150 + Math.cos(b) * d; if (x < LAY.eggX + 120 && v < 230) continue; put('hucre', x, u, v, rnd.range(9, 26), rnd.pick(['#ffcf6e', '#ffb562', '#ffe3a0'])); float[float.length - 1].on = d > 420 && x < LAY.eggX + 80; }
    float.sort((a, b) => a.x - b.x);
    const soft = own(plastic('#ffffff', { transparent: true, opacity: 0.5, shininess: 130, specular: 0xffffff, depthWrite: false }));
    const fl = { basil: pool(G.basil, G.lam, 70), alyuvar: pool(G.alyuvar, own(plastic('#ffffff', { shininess: 40 })), 90), top: pool(G.top, soft, 110), hucre: pool(map.gul ? G.sevgi : G.top, own(plastic('#ffffff', { shininess: 60, emissive: '#c46a10', emissiveIntensity: 0.4 })), 200) };
    for (const k of ['kor', 'yildiz']) fl[k] = pool(G[k], own(glow('#ffffff')), 150);
    for (const k of ['biber', 'virus', 'cekirdek', 'kelebek']) fl[k] = pool(G[k], G.lam, 60); fl.yaprak = pool(G.yaprak, G.duz, 150); fl.sevgi = pool(G.sevgi, own(plastic('#ffffff', { shininess: 110, emissive: '#ff2e63', emissiveIntensity: 0.16 })), 90);
    for (const k in fl) if (k !== 'hucre' && !map.yuzen.some((L) => L.some((q) => q[0] === k))) delete fl[k];
    group.add(...Object.values(fl));

    // ── Sürü: 250 milyonun geri kalanı. Yarışçılardan yavaştır, aralarından geçersin ──
    const swarm = pool(G.sperm, G.surMat, 430), KAL = [[-900, 430], [z1 - 680, 380], [z1 + 320, 230], [z2 - 500, 170], [z2 + 1400, 120], [z3 - 100, 70], [LAY.forkB, 34], [z4 - 100, 16], [z4 + 1000, 0]], alive = (x) => { for (let i = 1; i < KAL.length; i++) if (x < KAL[i][0]) return lerp(KAL[i - 1][1], KAL[i][1], clamp((x - KAL[i - 1][0]) / (KAL[i][0] - KAL[i - 1][0]), 0, 1)); return 0; };
    const fish = Array.from({ length: 430 }, (_, i) => ({ d: hash(i, 101), a: 0.04 + hash(i, 102) * 0.92, k: 0.5 + hash(i, 103) * 0.36, v: 150 + hash(i, 104) * 190, s: 0.75 + hash(i, 105) * 0.55, w: hash(i, 106) * TAU })), SPAN = 3300; group.add(swarm);

    let bitis = 0; // zafer turunda kameranın önünde kalan hücreler çekilir
    function update(race, t, px, camX, front) {
      U.t.value = t; bitis += ((race.over ? 1 : 0) - bitis) * 0.12;
      const sade = !!SP.sade, far = SP.side(T, px) > 40 ? (sade ? 4100 : 4600) : sade ? 2700 : 3300; // sade: zayıf cihaz için seyrek süs
      for (const { m, rows, cols } of strips) { const a = clamp(Math.floor((px - 700 - rows[0]) / 25), 0, rows.length - 1), b = clamp(Math.ceil((px + far - rows[0]) / 25), 0, rows.length - 1); m.visible = b > a; m.geometry.setDrawRange(a * (cols - 1) * 6, (b - a) * (cols - 1) * 6); }
      for (const b of bumps) b.m.visible = b.x > px - 700 && b.x < px + far;
      for (const c of chunks) { c.im.visible = c.b > px - 420 && c.a < px + far - 900; c.im.count = sade ? Math.ceil(c.n * 0.5) : c.n; }
      for (const k in fl) fl[k].begin();
      let sira = 0; for (const o of float) { if (o.x < px - 500 || (sade && sira++ % 2)) continue; if (o.x > px + far) break; let yy = Math.sin(t * 0.9 + o.r) * 14, s = o.on ? o.s * (1 - bitis) + 0.001 : o.s;
        if (o.kind === 'kelebek') M.makeRotationY(o.yon + Math.sin(t * 0.8 + o.r) * 0.7).multiply(N4.makeRotationZ(1.05)).scale(V.set(s, s, s * (0.25 + 0.75 * Math.abs(Math.cos(t * 9 + o.r * 3))))); // sırtı sana dönük kanat çırpar
        else { if (o.kind === 'yaprak') { const q = (t * 0.13 + o.r) % 1; yy = 120 * (0.5 - q); s *= Math.sin(q * Math.PI) ** 0.5 + 0.001; } M.makeRotationFromEuler(E.set(o.r + t * o.w, o.r * 2, t * o.w * 0.7)).scale(V.setScalar(s)); } // yapraklar süzülerek düşer
        M.setPosition(o.p[0], o.p[1] + yy, o.p[2]); fl[o.kind].push(M, o.c); }
      for (const k in fl) fl[k].end();
      swarm.begin(); const n = alive(px) * (sade ? 0.4 : 1), go = race.phase === 'geri' ? 0 : race.t;
      for (let i = 0; i < n; i++) {
        const q = fish[i], base = q.d * SPAN + go * q.v, x = px - 700 + ((((base - px) % SPAN) + SPAN) % SPAN); if (x < T.X_MIN + 250 || x > LAY.eggX - 500 || (!front && x > camX - 60 && x < px + 30)) continue;
        const e = wall(T, x, 0.3, 1), ex = SP.side(T, x), H = SP.roof(T, x), an = q.a * Math.PI, isl = SP.island(T, x), wob = Math.sin(t * 1.4 + q.w); let u = Math.cos(an) * (e.ue + ex * 0.75) * (q.k + 0.12) + wob * 9; const v = e.ve + Math.max(48, Math.sin(an) * H * q.k) + 16 + Math.cos(t * 1.1 + q.w) * 7;
        if (isl > 2 && Math.abs(u) < isl + 45) u = Math.sign(u || 1) * (isl + 45);
        SP.surface(T, x, 0, 0, F); M.set(F.f[0], F.n[0], F.s[0], 0, F.f[1], F.n[1], F.s[1], 0, F.f[2], F.n[2], F.s[2], 0, 0, 0, 0, 1); local(F, u, v, pa); M.setPosition(pa[0], pa[1], pa[2]); M.multiply(N4.makeRotationY(-wob * 0.16).scale(V.setScalar(q.s))); swarm.push(M, i % 5 ? '#ffffff' : '#ffd9c8');
      }
      swarm.end();
    }
    return { update, flap, column, sperm: [G.yorgun, G.surMat] };
  };
  const N4 = new THREE.Matrix4();
})(typeof globalThis !== 'undefined' ? globalThis : window);

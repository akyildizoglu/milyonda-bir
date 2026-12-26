// 3B modeller: sperm, aksesuarlar, akyuvar, yumurta ve ortak doku/malzeme yardımcıları.
// Yerel eksenler: +X ileri, +Y yukarı, +Z sağ.
(function (root) {
  const SP = (root.SP = root.SP || {}), THREE = root.THREE;
  if (!THREE) return;
  const { mix, clamp, lerp, TAU, alpha } = SP;
  const INK = '#3b0a1c', MILK = '#fff6ea', DISPLAY = '"Rammetto One", "Arial Black", sans-serif';
  const M3 = (SP.M3 = {});

  // ───────── Doku ve malzeme ─────────
  const tex = (M3.tex = function (w, h, draw, repeat) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(cv); t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
  const plastic = (M3.plastic = (color, o = {}) => new THREE.MeshPhongMaterial(Object.assign({ color, shininess: 70, specular: 0x4a4a4a }, o)));
  const glow = (M3.glow = (color, opacity = 1, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 }, o)));
  const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
  const inkFlat = plastic(INK);

  // Dik duran yazı etiketi
  M3.label = function (text, { color = '#ffffff', size = 24, border = INK, font = DISPLAY } = {}) {
    const px = 64, m = document.createElement('canvas').getContext('2d'); m.font = `400 ${px}px ${font}`;
    const w = Math.ceil(m.measureText(text).width) + 40, h = 104;
    const map = tex(w, h, (c) => { c.font = `400 ${px}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = border; c.strokeText(text, w / 2, h / 2 + 3); c.fillStyle = color; c.fillText(text, w / 2, h / 2 + 3); });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false }));
    s.userData.w = (size * w) / h * 1.6; s.userData.h = size * 1.6; s.scale.set(s.userData.w, s.userData.h, 1);
    return s;
  };

  // ───────── Ortak geometriler ─────────
  const ball = new THREE.SphereGeometry(1, 26, 18), small = new THREE.SphereGeometry(1, 14, 10), mini = new THREE.SphereGeometry(1, 8, 6);
  const headGeo = new THREE.SphereGeometry(1, 30, 22); headGeo.rotateZ(-Math.PI / 2); // kutuplar önde ve arkada, u=0 tepe
  const cone = new THREE.ConeGeometry(1, 1, 14), tube = new THREE.CylinderGeometry(1, 1, 1, 18), box = new THREE.BoxGeometry(1, 1, 1);
  const dome = new THREE.SphereGeometry(1, 26, 12, 0, TAU, 0, Math.PI / 2);
  const ring = new THREE.TorusGeometry(1, 0.13, 8, 30), band = new THREE.TorusGeometry(19.5, 2.3, 8, 24, Math.PI); // band: kulaklık kemeri
  const mesh = (M3.mesh = (geo, mat, p, s, r) => { const m = new THREE.Mesh(geo, mat); if (p) m.position.set(...p); if (s) (Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s)); if (r) m.rotation.set(...r); return m; });
  M3.geo = { ball, small, cone, tube, box, dome, ring };

  // ───────── Parçaları köşe renkleriyle tek geometride birleştirir: [geometri, renk, konum, ölçek, dönüş] ─────────
  const COL = new THREE.Color(), MX = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), VA = new THREE.Vector3(), VB = new THREE.Vector3(), N3 = new THREE.Matrix3();
  const fuse = (M3.fuse = function (parts) {
    const pos = [], nor = [], col = [], idx = [];
    for (const [g, color, p = [0, 0, 0], s = 1, r = [0, 0, 0]] of parts) {
      const A = g.attributes.position, N = g.attributes.normal, base = pos.length / 3; COL.set(color);
      MX.compose(VA.set(...p), QT.setFromEuler(EU.set(...r)), Array.isArray(s) ? VB.set(...s) : VB.setScalar(s)); N3.getNormalMatrix(MX);
      for (let i = 0; i < A.count; i++) { VA.fromBufferAttribute(A, i).applyMatrix4(MX); pos.push(VA.x, VA.y, VA.z); VA.fromBufferAttribute(N, i).applyMatrix3(N3).normalize(); nor.push(VA.x, VA.y, VA.z); col.push(COL.r, COL.g, COL.b); }
      for (let i = 0; i < (g.index ? g.index.count : A.count); i++) idx.push(base + (g.index ? g.index.getX(i) : i));
    }
    const out = new THREE.BufferGeometry(); out.setIndex(idx);
    for (const [k, a] of [['position', pos], ['normal', nor], ['color', col]]) out.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), 3));
    return out;
  });

  // ───────── Kabarık kalp: düzlemi YZ, yüzü -X ve +X, yarıçapı 1 ─────────
  const kalpEgri = (a) => [Math.sin(a) ** 3, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 + 0.14];
  M3.kalpGeo = function (nt = 26, nr = 5, kal = 0.5) {
    const pos = [], idx = [], n = nr * 2;
    for (let i = 0; i <= n; i++) for (let j = 0; j < nt; j++) { const f = (i / n) * Math.PI, [z, y] = kalpEgri((j / nt) * TAU); pos.push(-Math.cos(f) * kal, y * Math.sin(f), z * Math.sin(f)); }
    for (let i = 0; i < n; i++) for (let j = 0; j < nt; j++) { const a = i * nt + j, b = i * nt + ((j + 1) % nt); idx.push(a, b, a + nt, b, b + nt, a + nt); }
    const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.computeVertexNormals(); return g;
  };
  // Kalbin ön yüzünde (z, y) noktasının derinliği
  const kalpOn = (z, y, kal) => { const d = Math.hypot(z, y - 0.14), a0 = Math.atan2(z, y - 0.14); let r = 1, en = 9; for (let i = 0; i < 240; i++) { const [q, v] = kalpEgri((i / 240) * TAU), f = Math.abs(Math.atan2(q, v - 0.14) - a0); if (f < en) { en = f; r = Math.hypot(q, v - 0.14); } } return -kal * Math.sqrt(Math.max(0.02, 1 - (d / r) ** 2)); };
  // Gül: ağzı +Y'ye açılır, yarıçapı 1, dibinde iki yaprak
  M3.gulGeo = function () {
    const yap = new THREE.SphereGeometry(1, 7, 5), P = [];
    for (const [n, r, y, egik, en, boy, renk, kay] of [[5, 0.62, 0.4, 0.62, 0.52, 0.56, '#e01648', 0], [4, 0.41, 0.58, 0.36, 0.42, 0.54, '#f02a5c', 0.5], [3, 0.2, 0.7, 0.16, 0.27, 0.46, '#c20d3a', 0.2]]) for (let i = 0; i < n; i++) { const a = ((i + kay) / n) * TAU; P.push([yap, renk, [Math.cos(a) * r, y, -Math.sin(a) * r], [0.13, boy, en], [0, a, -egik]]); }
    P.push([yap, '#8f0828', [0, 0.86, 0], [0.13, 0.22, 0.13]]); for (const a of [0.4, 2.7]) P.push([yap, '#3f9a4e', [Math.cos(a) * 0.95, 0.06, -Math.sin(a) * 0.95], [0.5, 0.06, 0.26], [0, a, 0.2]]);
    return donder(P);
  };
  // fuse dönüşü XYZ sırasıyla uygular; burada önce eğilip sonra çevrilsin
  const donder = (P) => fuse(P.map(([g, c, p, s, r]) => { if (!r) return [g, c, p, s]; const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r[1], 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, r[2])))); return [g, c, p, s, [e.x, e.y, e.z]]; }));

  // ───────── Haritaların yuvarlanan engelleri: yarıçapı 1, yüzü -X'te (sana bakar) ─────────
  const TOP = {};
  // uzak: süs olarak uzakta yüzenlerin seyrek örgülü hâli
  M3.topGeo = function (uzak = false) {
    if (TOP[+uzak]) return TOP[+uzak];
    const lo = new THREE.SphereGeometry(1, uzak ? 9 : 18, uzak ? 6 : 12), xs = new THREE.SphereGeometry(1, uzak ? 5 : 9, uzak ? 4 : 7), cyl = new THREE.CylinderGeometry(1, 1, 1, uzak ? 4 : 7), P = Math.PI, goz = (x, y, z, s, kiz = 0) => [-1, 1].flatMap((k) => [[xs, '#ffffff', [x, y, k * z], s], [xs, INK, [x - s * 0.62, y - s * 0.05, k * z * 0.9], s * 0.52], ...(kiz ? [[cyl, INK, [x - s * 0.5, y + s * 1.05, k * z], [s * 0.2, s * 1.9, s * 0.2], [P / 2 + k * kiz, 0, 0]]] : [])]);
    const rbc = new THREE.LatheGeometry([[0, 0.1], [0.35, 0.12], [0.7, 0.26], [0.92, 0.22], [1, 0], [0.92, -0.22], [0.7, -0.26], [0.35, -0.12], [0, -0.1]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(), uzak ? 12 : 26);
    // Biber: geniş omuz, kıvrılan sivri uç, yeşil şapka
    const bib = new THREE.LatheGeometry([[0, -1.25], [0.12, -1.1], [0.3, -0.72], [0.5, -0.25], [0.66, 0.2], [0.72, 0.5], [0.6, 0.74], [0.3, 0.84], [0, 0.82]].map(([x, y]) => new THREE.Vector2(x, y)), uzak ? 10 : 20), A = bib.attributes.position;
    for (let i = 0; i < A.count; i++) { const q = Math.max(0, -A.getY(i) - 0.1); A.setZ(i, A.getZ(i) + q * q * 0.62); } bib.computeVertexNormals();
    const diken = Array.from({ length: 18 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 18, q = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * q, y, Math.sin(a) * q]; }).filter(([x, y]) => !(x < -0.55 && Math.abs(y) < 0.7));
    TOP[+uzak] = {
      alyuvar: fuse([[rbc, '#f0384f', [0, 0, 0], 1, [0, 0, P / 2]], [new THREE.TorusGeometry(0.62, 0.07, uzak ? 3 : 6, uzak ? 12 : 22), '#ff8a90', [-0.2, 0, 0], 1, [0, P / 2, 0]], [new THREE.TorusGeometry(0.62, 0.07, uzak ? 3 : 6, uzak ? 12 : 22), '#ff8a90', [0.2, 0, 0], 1, [0, P / 2, 0]]]),
      biber: fuse([[bib, '#f0231a'], [lo, '#3f9a2e', [0, 0.78, 0], [0.5, 0.2, 0.5]], [cyl, '#2f7d22', [0, 1.06, 0.06], [0.1, 0.5, 0.1], [0.3, 0, 0]], ...goz(-0.58, 0.32, 0.26, 0.23, 0.5), [xs, INK, [-0.62, -0.08, 0], [0.06, 0.09, 0.22]], [xs, '#ffd0a0', [-0.3, 0.5, -0.5], [0.09, 0.16, 0.08]]]),
      virus: fuse([[lo, '#7bcf3a', [0, 0, 0], 0.72], ...diken.flatMap(([x, y, z]) => { const m = new THREE.Vector3(x, y, z), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), m)); return [[cyl, '#4f9a24', [x * 0.82, y * 0.82, z * 0.82], [0.06, 0.34, 0.06], [e.x, e.y, e.z]], [xs, '#ff5f9e', [x, y, z], 0.15]]; }), ...goz(-0.62, 0.14, 0.27, 0.21, -0.5), [xs, INK, [-0.68, -0.24, 0], [0.07, 0.1, 0.26]], [xs, '#ffffff', [-0.72, -0.18, 0.1], [0.05, 0.06, 0.05]]]),
      // Kırık kalp: ortasından çatlak, tepesi bantlı, keyifsiz
      kalp: (() => {
        const k = 0.52, on = (z, y, d = 0.02) => [kalpOn(z, y, k) - d, y, z], kutu = new THREE.BoxGeometry(1, 1, 1), cat = [[0, 0.42], [0.12, 0.26], [-0.1, 0.1], [0.1, -0.06], [-0.03, -0.18]];
        const cizgi = cat.slice(1).map(([z, y], i) => { const [z0, y0] = cat[i]; return [kutu, INK, on((z + z0) / 2, (y + y0) / 2, 0), [0.08, Math.hypot(z - z0, y - y0) + 0.05, 0.065], [Math.atan2(z - z0, y - y0), 0, 0]]; });
        return fuse([[M3.kalpGeo(uzak ? 14 : 30, uzak ? 3 : 6, k), '#f21d4e'], ...cizgi, ...goz(-0.47, 0.2, 0.38, 0.19, 0.5), [new THREE.TorusGeometry(0.17, 0.045, 5, 10, P), INK, on(0, -0.42), 1, [0, P / 2, 0]],
          ...[-0.35, 1.1].map((a) => [lo, '#ffe3c2', on(0.6, 0.5, -0.01), [0.07, 0.25, 0.085], [a, 0, -0.45]]), [xs, '#ffb3c6', on(-0.55, 0.5, 0), [0.05, 0.15, 0.1], [-0.5, 0, 0]]]);
      })(),
      cekirdek: fuse([[lo, '#7d4322', [0, 0, 0], [1.12, 0.86, 0.86]], ...[-1, 1].flatMap((k) => [[lo, '#2c1208', [0, 0, k * 0.5], [1.04, 0.085, 0.4]], [lo, '#a2623a', [0, 0.17, k * 0.42], [0.9, 0.1, 0.42]], [lo, '#a2623a', [0, -0.17, k * 0.42], [0.9, 0.1, 0.42]]])]),
    };
    return TOP[+uzak];
  };

  // ───────── Aksesuarlar ─────────
  // Duran parçalar tek geometride birleşir; sallanan ve dönenler ayrı kalır (userData.flap, userData.don)
  const accMat = plastic('#ffffff', { vertexColors: true, shininess: 110 }), P2 = Math.PI / 2;
  function accessory(id, color) {
    const g = new THREE.Group(), dark = mix(color, '#000000', 0.28), main = mix(color, '#000000', 0.08), gold = '#ffc21f', S = [], put = (...p) => S.push(p);
    if (id === 'kep') {
      put(dome, main, [-3, 7, 0], [17, 15, 17.5]); put(tube, dark, [13, 9, 0], [12, 2.4, 13]); put(small, MILK, [-3, 22, 0], 2.6); put(ring, dark, [-3, 8, 0], [17.4, 17.4, 14], [P2, 0, 0]);
    } else if (id === 'kask') {
      put(ball, main, [-4, 4, 0], [22, 19.5, 20.5]); put(ring, MILK, [-4, 4, 0], [20.6, 19.4, 26]); put(box, dark, [16, 9, 0], [4, 3, 24]);
    } else if (id === 'tac') {
      put(tube, gold, [-3, 17, 0], [12.5, 7, 12.5]);
      for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; put(cone, gold, [-3 + Math.cos(a) * 11, 24.5, Math.sin(a) * 11], [3.6, 10, 3.6]); put(mini, i % 2 ? '#e0244f' : '#2f9bff', [-3 + Math.cos(a) * 11, 30, Math.sin(a) * 11], 2); }
    } else if (id === 'bandana') {
      put(ring, main, [2, 4, 0], [18.2, 18.6, 50], [0, P2, 0]); put(small, dark, [-15, 10, 0], 4.4);
      for (const s of [-1, 1]) { const f = mesh(cone, plastic(main), [-20, 9, s * 5], [5, 24, 1.6], [0, s * 0.35, P2 + 0.2]); f.userData.flap = s; g.add(f); }
    } else if (id === 'papyon') {
      for (const s of [-1, 1]) put(cone, main, [-19, 11, s * 8.5], [8.5, 15, 5], [-s * P2, 0, 0]); put(small, MILK, [-20, 11, 0], 4.2);
    } else if (id === 'kulaklik') {
      put(band, dark, [-2, 4, 0], 1, [0, P2, 0]); for (const s of [-1, 1]) { put(tube, main, [-2, 3, s * 19.5], [8.5, 6.5, 8.5], [P2, 0, 0]); put(tube, MILK, [-2, 3, s * 23], [4.5, 1.4, 4.5], [P2, 0, 0]); }
    } else if (id === 'gozluk') {
      for (const s of [-1, 1]) put(ball, '#15101c', [18.5, 11, s * 8], [4.2, 7, 7.8]); put(box, '#15101c', [20, 12, 0], [2, 2, 6]); put(ring, '#15101c', [-1, 8, 0], [21, 18, 9], [P2, 0, 0]);
    } else if (id === 'pervane') { // hızlandıkça dönen pervaneli kep
      for (let i = 0; i < 6; i++) put(new THREE.SphereGeometry(1, 6, 8, (i / 6) * TAU, TAU / 6, 0, P2), ['#ff5a5f', '#ffc93c', '#2f9bff'][i % 3], [-3, 8, 0], [17, 14, 17.5]);
      put(ring, '#fff6ea', [-3, 9, 0], [17.2, 17.2, 12], [P2, 0, 0]); put(tube, INK, [-3, 25, 0], [1.4, 8, 1.4]);
      const f = new THREE.Mesh(fuse([[box, '#ff5a5f', [8, 0, 0], [15, 1.4, 5], [0.35, 0, 0]], [box, '#2f9bff', [-8, 0, 0], [15, 1.4, 5], [-0.35, 0, 0]], [mini, '#ffc93c', [0, 0, 0], 3]]), accMat); f.position.set(-3, 29.5, 0); f.userData.don = 1; g.add(f);
    } else if (id === 'fanus') { // dalgıç fanusu: arkası metal, önü cam
      put(ring, '#d9a13a', [-16, 2, 0], [19, 19, 30], [0, P2, 0]); put(tube, '#d9a13a', [-12, 23, 0], [4, 6, 4]); for (const s of [-1, 1]) put(tube, '#b87a22', [-10, 4, s * 23], [6, 5, 6], [P2, 0, 0]);
      g.add(mesh(ball, glow('#c8f6ff', 0.24), [2, 3, 0], [28, 25, 26]), mesh(mini, glow('#ffffff', 0.75), [14, 21, 9], [6, 3, 4], [0, 0, -0.6]));
    } else if (id === 'simit') { // can simidi
      for (let i = 0; i < 8; i++) put(new THREE.TorusGeometry(24, 6.4, 8, 5, TAU / 8), i % 2 ? '#ffffff' : '#ff4b3e', [-7, -1, 0], 1, [(i / 8) * TAU, P2, 0]);
    } else if (id === 'hale') {
      const f = mesh(ring, glow('#ffe27a'), [-2, 34, 0], [15, 15, 13], [P2, 0, 0]); f.userData.yuz = 34; g.add(f);
    } else if (id === 'viking') {
      put(dome, '#9aa3b5', [-3, 7, 0], [18, 16, 18.5]); put(ring, gold, [-3, 8, 0], [18, 18.4, 18], [P2, 0, 0]); put(box, gold, [6, 17, 0], [18, 3, 4], [0, 0, -0.85]);
      for (const s of [-1, 1]) { put(cone, '#fff6ea', [-3, 17, s * 22], [5, 16, 5], [s * 1.15, 0, 0]); put(cone, '#fff6ea', [-3, 27, s * 27.5], [3.6, 14, 3.6], [s * 0.1, 0, 0]); }
    } else if (id === 'huni') { // ters dönmüş huni
      put(cone, '#c3c0d2', [-3, 28, 0], [17, 30, 17]); put(ring, '#8f8ba4', [-3, 13.5, 0], [17, 17, 16], [P2, 0, 0]); put(tube, '#e4e2ee', [-3, 42, 0], [2.8, 13, 2.8]); put(ring, '#ffffff', [-3, 25, 0], [10.6, 10.6, 9], [P2, 0, 0]);
    } else if (id === 'kovboy') {
      put(tube, '#a2652c', [-3, 13, 0], [22, 2.6, 25]); put(dome, '#b5763a', [-3, 13, 0], [15, 19, 13.5]); put(ring, '#5a2f18', [-3, 16.5, 0], [14.6, 13.3, 22], [P2, 0, 0]); for (const s of [-1, 1]) put(ball, '#a2652c', [-3, 16, s * 24], [19, 3.4, 4.4], [s * -0.5, 0, 0]);
    } else if (id === 'takke') { // ucu ponponlu gece takkesi
      put(dome, '#5b7bd5', [-3, 8, 0], [17.4, 17, 18]); put(ring, '#ffffff', [-3, 9, 0], [17.2, 17.6, 30], [P2, 0, 0]); put(cone, '#5b7bd5', [-15, 24, 0], [11, 28, 11], [0, 0, 0.95]); put(cone, '#4967bd', [-28, 27, 0], [6, 18, 6], [0, 0, 2.0]);
      const f = mesh(small, plastic('#ffffff'), [-36, 23, 0], 5.4); f.userData.yuz = 23; g.add(f);
    } else if (id === 'gul') { // kulağının arkasında bir gül
      const f = mesh(M3.gulGeo(), accMat, [-7, 13, 13], 12, [0.85, 0, 0.1]); g.add(f);
    } else if (id === 'asci') {
      put(tube, '#ffffff', [-4, 18, 0], [13, 12, 13]); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; put(small, '#ffffff', [-4 + Math.cos(a) * 9, 28, Math.sin(a) * 9], 8.5); } put(small, '#ffffff', [-4, 31, 0], 9.5); put(ring, dark, [-4, 13, 0], [13.2, 13.2, 14], [P2, 0, 0]);
    }
    if (S.length) g.add(new THREE.Mesh(fuse(S), accMat));
    return g;
  }
  M3.accessory = accessory;

  // ───────── Kuyruk: her karede bükülen boru ─────────
  const TN = 15, TK = 7, SEG = 7.4;
  function tailMesh(color, extra, mat) {
    const geo = new THREE.BufferGeometry(), pos = new Float32Array(TN * TK * 3), nor = new Float32Array(TN * TK * 3), col = new Float32Array(TN * TK * 3), idx = [], c = new THREE.Color();
    for (let i = 0; i < TN; i++) for (let k = 0; k < TK; k++) {
      c.set(mix(color, MILK, clamp((i / (TN - 1)) * 0.9 - 0.05, 0, 1))); col.set([c.r, c.g, c.b], (i * TK + k) * 3);
      if (i) { const a = (i - 1) * TK + k, b = (i - 1) * TK + ((k + 1) % TK), d = i * TK + k, e = i * TK + ((k + 1) % TK); idx.push(a, b, d, b, e, d); }
    }
    geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(geo, mat || plastic('#ffffff', { vertexColors: true })); m.frustumCulled = false; m.userData.extra = extra;
    return m;
  }
  const W = Array.from({ length: TN }, () => new THREE.Vector3()), t3 = new THREE.Vector3(), a3 = new THREE.Vector3(), b3 = new THREE.Vector3(), nn = Array.from({ length: TN }, () => new THREE.Vector3());
  function fillTail(m) {
    const P = m.geometry.attributes.position, N = m.geometry.attributes.normal;
    for (let i = 0; i < TN; i++) {
      t3.subVectors(W[Math.max(0, i - 1)], W[Math.min(TN - 1, i + 1)]).normalize(); a3.crossVectors(t3, nn[i]).normalize(); b3.crossVectors(a3, t3);
      const k = i / (TN - 1), r = lerp(6, 1.7, Math.pow(k, 0.7)) + m.userData.extra;
      for (let q = 0; q < TK; q++) { const an = (q / TK) * TAU, ca = Math.cos(an), sa = Math.sin(an), o = i * TK + q; const x = a3.x * ca + b3.x * sa, y = a3.y * ca + b3.y * sa, z = a3.z * ca + b3.z * sa; N.setXYZ(o, x, y, z); P.setXYZ(o, W[i].x + x * r, W[i].y + y * r, W[i].z + z * r); }
    }
    P.needsUpdate = N.needsUpdate = true;
  }

  // ───────── Sperm ─────────
  const blob = tex(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, 'rgba(30,0,20,.62)'); g.addColorStop(0.6, 'rgba(30,0,20,.4)'); g.addColorStop(1, 'rgba(30,0,20,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  const shadowGeo = new THREE.PlaneGeometry(1, 1); shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  M3.shadow = [shadowGeo, shadowMat];
  // Hız izi: önde parlak, arkaya doğru sönen saydam koni
  const trailMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying float k; varying vec3 n, p; void main(){ k = 0.5 - position.y; vec4 m = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; p = m.xyz; gl_Position = projectionMatrix * m; }',
    fragmentShader: 'varying float k; varying vec3 n, p; void main(){ float f = abs(dot(normalize(n), normalize(-p))); gl_FragColor = vec4(vec3(1.0, 0.86, 0.5) * k * k * f * 0.42, 1.0); }' });
  const fr = SP.frame(), fr2 = SP.frame(), mat4 = new THREE.Matrix4(), vx = new THREE.Vector3(), vy = new THREE.Vector3(), vz = new THREE.Vector3();
  // Nesneyi kanalın tabanına oturtur
  const seat = (M3.seat = function (o, T, x, y, h, yaw = 0, roll = 0, pitch = 0) {
    SP.surface(T, x, y, h, fr2);
    mat4.makeBasis(vx.set(...fr2.f), vy.set(...fr2.n), vz.set(...fr2.s));
    o.quaternion.setFromRotationMatrix(mat4).normalize(); o.position.set(...fr2.p);
    if (yaw) o.rotateY(-yaw); if (pitch) o.rotateZ(pitch); if (roll) o.rotateX(roll);
  });

  // Göz: ak, bebek ve parıltı tek parça
  let gozG = null; const gozler = () => gozG || (gozG = Object.fromEntries([-1, 1].map((s) => [s, fuse([[small, '#ffffff', [0, 0, 0], 7], [mini, INK, [4.6, 1.2, -s * 0.8], 3.6], [mini, '#ffffff', [7.4, 2.8, -s * 0.2], 1.3]])])));

  M3.racer = function (def, { label = false, renk } = {}) {
    const color = def.color, root3 = new THREE.Group(), body = new THREE.Group(); root3.add(body);
    const skin = mix(MILK, color, 0.66), belly = mix(MILK, color, 0.2);
    const map = tex(256, 128, (c, w, h) => { // u: kafanın çevresi, v: arkadan öne
      c.fillStyle = skin; c.fillRect(0, 0, w, h); c.fillStyle = belly; c.fillRect(w * 0.33, 0, w * 0.34, h);
      c.fillStyle = MILK; for (const u of [0.028, 0.972]) c.fillRect(w * u - w * 0.014, 0, w * 0.028, h); // yarış şeridi
      c.fillStyle = mix(color, '#000000', 0.1); c.fillRect(0, h * 0.86, w, h * 0.14);
    });
    const headMat = plastic('#ffffff', { map }); 
    body.add(mesh(headGeo, headMat, [0, 0, 0], [23, 16.5, 18]), mesh(headGeo, inkMat, [0, 0, 0], [25, 18.4, 20]));
    const govde = fuse([[tube, color, [-23, 0, 0], [7, 12, 7], [0, 0, P2]], ...[-1, 1].map((k) => [mini, '#ff7d8e', [15, -1, k * 11.5], [3, 2.6, 3]])]); body.add(new THREE.Mesh(govde, accMat)); // boyun ve yanaklar
    const eyes = [];
    if (def.acc !== 'gozluk') for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(11, 12, s * 8.4); e.add(new THREE.Mesh(gozler()[s], accMat), mesh(small, inkMat, null, 8)); body.add(e); eyes.push(e); }
    const acc = accessory(def.acc, color); body.add(acc);
    const trail = [0, 1, 2].map((i) => { const f = mesh(cone, trailMat, [-16, 0, 0], 1, [0, 0, Math.PI / 2]); f.visible = false; f.userData.i = i; body.add(f); return f; }); // hızlanınca arkada kalan ışıklı su izi
    const shield = mesh(ball, glow('#7deaff', 0.3, { side: THREE.DoubleSide }), null, 33), shieldRing = mesh(ring, glow('#d8fbff', 0.9), null, [33, 33, 14]); shield.visible = shieldRing.visible = false; body.add(shield, shieldRing);
    const goo = new THREE.Group(); [[-6, 12, 6, 9], [6, 9, -9, 7], [-14, 4, -8, 8]].forEach(([x, y, z, r]) => goo.add(mesh(small, plastic('#fff0c2', { transparent: true, opacity: 0.9 }), [x, y, z], r))); goo.visible = false; body.add(goo);
    const bugs = [0, 1, 2].map((i) => { const b = M3.antibody(); b.position.set(-8 + i * 7, 17 - Math.abs(i - 1) * 3, (i - 1) * 12); b.rotation.x = (i - 1) * 0.8; b.scale.setScalar(0.8); b.visible = false; body.add(b); return b; });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat); shadow.scale.set(74, 1, 56);
    const tail = tailMesh(color, 0), tailInk = tailMesh(INK, 1.7, inkMat);
    const name = label ? M3.label(def.name, { size: 15, color: renk }) : null; if (name) { name.position.set(0, 44, 0); body.add(name); }
    const group = new THREE.Group(); group.add(root3, tail, tailInk, shadow);
    let chain = null, lean = 0, sikma = 0;

    function update(T, r, t, dt, lift = 0) {
      const hurt = r.hit > 0 ? r.hit / 0.6 : 0, fast = r.boosting || r.turbo > 0, wig = r.drill ? Math.sin(t * 45) * 0.09 : 0;
      lean += ((r.steer || 0) * 0.34 - lean) * Math.min(1, dt * 9);
      const yaw = r.ang * 0.9 + wig, h = r.h + 19 + Math.sin(t * 7 + r.i) * 1.2 + lift;
      seat(root3, T, r.x, r.y, h, yaw, lean, clamp((r.vh || 0) / 900, -0.4, 0.4));
      const sq = 1 + (fast ? 0.08 : 0); body.scale.set(sq, 2 - sq, 2 - sq);
      if (hurt) { const w = Math.sin(t * 38) * 0.16 * hurt; body.scale.x *= 1 - w; body.scale.y *= 1 + w; body.scale.z *= 1 + w; } // darbede pelte gibi titrer
      sikma += ((r.sik > 0 ? 1 : 0) - sikma) * Math.min(1, dt * 14); if (sikma > 0.01) { body.scale.x *= 1 + sikma * 0.34; body.scale.y *= 1 + sikma * 0.12; body.scale.z *= 1 - sikma * 0.36; } // kasın arasında macun gibi uzar
      eyes.forEach((e, i) => { e.scale.set(1, hurt ? 0.35 : fast ? 0.75 : Math.sin(t * 0.8 + r.i) > 0.985 ? 0.12 : 1, 1); });
      trail.forEach((f, i) => { f.visible = fast; if (fast) { const L = (r.turbo > 0 ? 150 : 100) * (1 - i * 0.24) * (0.9 + Math.sin(t * 31 + i * 2) * 0.1), w = (19 - i * 5) * (1 + Math.sin(t * 23 + i) * 0.12); f.scale.set(w, L, w); f.position.x = -10 - L / 2; } });
      acc.children.forEach((m) => { if (m.userData.don) m.rotation.y = t * 9 + r.x * 0.05; else if (m.userData.yuz) m.position.y = m.userData.yuz + Math.sin(t * 3) * 2; else if (m.userData.flap) m.rotation.y = m.userData.flap * 0.35 + Math.sin(t * 16 + m.userData.flap) * 0.25; });
      shield.visible = shieldRing.visible = r.shield > 0 && !(r.shield < 1.2 && Math.sin(t * 24) > 0.2); if (shieldRing.visible) shieldRing.rotation.set(t * 2, t * 3, 0);
      goo.visible = r.goo > 0; bugs.forEach((b, i) => { b.visible = i < r.antib; });
      seat(shadow, T, r.x, r.y, 1.6); const k = clamp(1 - r.h / 260, 0.25, 1); shadow.scale.set(74 * k, 1, 56 * k); shadow.visible = !SP.gapAt(T, r.x);

      // Kuyruk tabanın üstünde arkadan sürüklenir, yokuşu ve virajı izler
      const cy = Math.cos(yaw), sy = Math.sin(yaw), bx = r.x - cy * 28, by = r.y - sy * 28;
      if (!chain || Math.hypot(chain[0][0] - bx, chain[0][1] - by) > 160) chain = Array.from({ length: TN }, (_, i) => [bx - cy * i * SEG, by - sy * i * SEG, h]);
      chain[0][0] = bx; chain[0][1] = by; chain[0][2] = h;
      for (let i = 1; i < TN; i++) { const p = chain[i - 1], q = chain[i], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1; q[0] = p[0] + (dx / d) * SEG; q[1] = p[1] + (dy / d) * SEG; q[2] += (p[2] - q[2]) * Math.min(1, dt * 22); }
      const pw = r.drill ? 1 : clamp(r.speed / 620, 0.15, 1.1);
      for (let i = 0; i < TN; i++) {
        const k2 = i / (TN - 1), ph = t * (11 + pw * 11) - i * 0.62, amp = k2 * (7 + pw * 8);
        SP.surface(T, chain[i][0], chain[i][1] + Math.sin(ph + r.i) * amp, Math.max(5, chain[i][2] + Math.cos(ph * 0.5) * amp * 0.3 + k2 * 3), fr);
        W[i].set(...fr.p); nn[i].set(...fr.n);
      }
      fillTail(tail); fillTail(tailInk);
    }
    function dispose() { map.dispose(); headMat.dispose(); govde.dispose(); acc.traverse((m) => { if (m.isMesh && m.material === accMat) m.geometry.dispose(); }); for (const m of [tail, tailInk]) m.geometry.dispose(); if (name) { name.material.map.dispose(); name.material.dispose(); } }
    return { group, root: root3, name, update, dispose, tint: skin };
  };

  // ───────── Antikor (Y harfi) ─────────
  const yGeo = (() => { const s = new THREE.Shape(); [[-3, -14], [3, -14], [3, 0], [13, 11], [8.5, 15], [0, 6], [-8.500, 15], [-13, 11], [-3, 0]].forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); const g = new THREE.ExtrudeGeometry(s, { depth: 5, bevelEnabled: true, bevelSize: 1.4, bevelThickness: 1.4, bevelSegments: 1 }); g.translate(0, 0, -2.5); g.rotateY(Math.PI / 2); return g; })();
  const yMat = plastic('#ff4f9a'); M3.antibodyGeo = yGeo; M3.antibodyMat = yMat;
  M3.antibody = () => new THREE.Mesh(yGeo, yMat);

  // ───────── Akyuvar polisi ─────────
  const BEYAZ = '#f3ecff', cellBody = plastic(BEYAZ, { shininess: 40 }), cellMat = plastic('#ffffff', { vertexColors: true, shininess: 40 }), kalpMat = plastic('#ff2e63', { shininess: 110 }); let hucreG = null;
  let yazi = null; // 'DUR!' ve 'Canım!' bütün akyuvarlarda aynı doku
  // asik: Sevgililer Günü'nün akyuvarı. Kalp gözlü, kaşları çatık değil, durdurmak değil sarılmak ister
  M3.cell = function (asik) {
    yazi = yazi || { dur: M3.label('DUR!', { color: '#ff2447', border: '#ffffff', size: 0.7 }), canim: M3.label('Canım!', { color: '#ff2e7a', border: '#ffffff', size: 0.7 }) };
    const g = new THREE.Group(), b = new THREE.Group(); g.add(b);
    if (!hucreG) {
      const lob = Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, y = 0.35 + (i / 11) * 1.1, r = Math.sqrt(Math.max(0, 1 - (y - 0.95) ** 2)); return [small, BEYAZ, [Math.cos(a) * r * 0.9, y, Math.sin(a) * r * 0.95], 0.24]; }), yan = [-1, 1];
      const govde = (sapka, yuz) => fuse([[ball, BEYAZ, [0, 0.95, 0], [0.95, 1, 1]], ...lob, ...yuz, [tube, sapka, [0, 1.92, 0], [0.62, 0.28, 0.62]], [tube, sapka, [0, 2.12, 0], [0.78, 0.16, 0.78]], [tube, INK, [0.42, 1.8, 0], [0.5, 0.05, 0.5]], [mini, '#ffc21f', [0.63, 1.98, 0], 0.13]]);
      hucreG = {
        govde: govde('#1d3f94', yan.map((s) => [box, INK, [0.98, 1.5, s * 0.34], [0.1, 0.09, 0.42], [s * -0.4, 0, 0]])), asikGovde: govde('#c2185b', yan.map((s) => [mini, '#ff9ebb', [0.86, 0.86, s * 0.56], [0.1, 0.1, 0.16]])), kalp: M3.kalpGeo(18, 4),
        acik: fuse(yan.flatMap((s) => [[small, '#ffffff', [0.8, 1.2, s * 0.34], 0.27], [mini, INK, [1.02, 1.2, s * 0.3], 0.13]])), kalpGoz: fuse(yan.map((s) => [M3.kalpGeo(18, 4), '#ff1f55', [0.93, 1.26, s * 0.37], [0.34, 0.34, 0.34]])),
      };
    }
    b.add(new THREE.Mesh(asik ? hucreG.asikGovde : hucreG.govde, cellMat), new THREE.Mesh(asik ? hucreG.kalpGoz : hucreG.acik, cellMat), mesh(ball, inkMat, [0, 0.95, 0], [1, 1.05, 1.05]));
    for (const s of [-1, 1]) { const arm = mesh(small, cellBody, [0.55, 0.75, s * 1.15], [0.34, 0.28, 0.4]); arm.userData.arm = s; b.add(arm); }
    const mouth = mesh(mini, inkFlat, [0.96, 0.78, 0], [0.12, 0.16, 0.24]); b.add(mouth);
    const siren = mesh(small, glow('#ff2b4a'), [0, 2.32, 0], 0.17), stop = (asik ? yazi.canim : yazi.dur).clone(), kalpler = asik ? [0, 0.5].map(() => mesh(hucreG.kalp, kalpMat, null, 0)) : []; stop.position.set(0, 3, 0); siren.visible = !asik; b.add(siren, stop, ...kalpler);
    return { group: g, update(t, c) {
      const full = c.state === 'hazim', chase = !!c.prey && !full, w = Math.sin(t * (chase ? 11 : 4) + c.ph);
      kalpler.forEach((m, i) => { const q = (t * 0.55 + c.ph + i * 0.5) % 1; m.position.set(0, 2.3 + q * 1.5, (i ? -0.45 : 0.45) + Math.sin(q * 6) * 0.2); m.scale.setScalar(0.34 * Math.sin(q * Math.PI)); });
      b.scale.set(1 + w * 0.04 + (full ? 0.2 : 0), 1 - w * 0.05, 1 + w * 0.04 + (full ? 0.2 : 0)); b.position.y = chase ? Math.abs(w) * 0.14 : 0;
      siren.material.color.set(chase && Math.sin(t * 18) > 0 ? '#2f7dff' : '#ff2b4a'); stop.visible = chase; mouth.scale.y = chase ? 0.24 : full ? 0.03 : 0.08;
      b.children.forEach((m) => { if (m.userData.arm) m.position.y = chase ? 1.5 + Math.sin(t * 14 + m.userData.arm) * 0.25 : 0.75; });
    } };
  };

  // ───────── Yumurta ─────────
  function face(mood) {
    return tex(1024, 512, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff2b8'); g.addColorStop(0.5, '#ffd34a'); g.addColorStop(1, '#f08a24'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${0.05 + SP.hash(i, 3) * 0.1})`; c.beginPath(); c.arc(SP.hash(i, 1) * w, SP.hash(i, 2) * h, 6 + SP.hash(i, 5) * 22, 0, TAU); c.fill(); }
      c.translate(w / 2, h * 0.5); SP.eggFace(c, 150, 1, mood);
    }, true);
  }
  let faces = null;
  M3.egg = function (r) {
    if (!faces) { faces = {}; for (const m of ['uyku', 'uyanik', 'asik']) { faces[m] = face(m); faces[m].offset.x = 0.5; } }
    const g = new THREE.Group(), mat = plastic('#ffffff', { map: faces.uyku, emissive: '#7a4a10', emissiveIntensity: 0.5 }), body = new THREE.SphereGeometry(1, 48, 32);
    // Zar: delinen saydam kabuk. Biri girince sertleşip renk değiştirir
    const zarMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color('#fff0b0') }, k: { value: 0 }, t: { value: 0 } },
      vertexShader: 'uniform float t; varying vec3 n, p; void main(){ vec3 q = position * (1.0 + 0.012 * sin(position.y * 9.0 + t * 2.0) * sin(position.z * 8.0 - t * 1.6)); vec4 m = modelViewMatrix * vec4(q, 1.0); n = normalMatrix * normal; p = m.xyz; gl_Position = projectionMatrix * m; }',
      fragmentShader: 'uniform vec3 c; uniform float k; varying vec3 n, p; void main(){ float f = pow(1.0 - abs(dot(normalize(n), normalize(-p))), 1.8); gl_FragColor = vec4(mix(c, vec3(1.0), f * 0.5), 0.08 + 0.8 * f + k * 0.25); }' });
    const core = mesh(body, mat, null, r * 0.93), zar = mesh(body, zarMat, null, r * 1.03); g.add(core, zar);
    const N = 230, fuzzMat = plastic('#ffb45e', { emissive: '#a34e10', emissiveIntensity: 0.35 }), fuzz = new THREE.InstancedMesh(small, fuzzMat, N), m = new THREE.Matrix4();
    for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996, x = Math.cos(a) * q, s = r * (0.05 + SP.hash(i, 8) * 0.05), d = r * (1.05 + SP.hash(i, 9) * 0.07); if (x < -0.3 && Math.abs(y) < 0.8 && Math.abs(Math.sin(a) * q) < 0.86) m.makeScale(0, 0, 0); else m.makeScale(s, s, s).setPosition(x * d, y * d, Math.sin(a) * q * d); fuzz.setMatrixAt(i, m); }
    g.add(fuzz);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: M3.haloTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6, fog: false, color: '#ffcf6b' })); halo.scale.setScalar(r * 4.6); halo.position.x = r * 0.9; g.add(halo);
    let mood = 'uyku', kap = 0;
    return { group: g, dispose() { body.dispose(); mat.dispose(); zarMat.dispose(); fuzzMat.dispose(); fuzz.dispose(); halo.material.dispose(); }, update(t, e, awake, shaking) {
      const m2 = e.owner ? 'asik' : awake ? 'uyanik' : 'uyku'; if (m2 !== mood) { mood = m2; mat.map = faces[m2]; }
      const w = 1 + Math.sin(t * 1.8) * 0.012 + (shaking && !e.owner ? Math.sin(t * 34) * 0.004 : 0); core.scale.set(r * 0.93 * w, r * 0.93 * (2 - w), r * 0.93 * w); fuzz.rotation.x = Math.sin(t * 0.6) * 0.03;
      if (e.owner) { kap = Math.min(1, kap + 0.02); zarMat.uniforms.c.value.set('#fff0b0').lerp(halo.material.color.set(e.owner.color), kap * 0.8); zar.scale.setScalar(r * (1.03 + Math.sin(kap * Math.PI) * 0.12)); }
      zarMat.uniforms.t.value = t; zarMat.uniforms.k.value = kap; halo.material.opacity = 0.5 + Math.sin(t * 3) * 0.1 + kap * 0.3;
    } };
  };
  let haloT = null; M3.haloTex = () => haloT || (haloT = tex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 63); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }));
  // Kuyruk izlerinin biçimleri
  const yassi = (s) => { const g = new THREE.ShapeGeometry(s, 6); g.computeBoundingSphere(); return g; }; let yildizG, kalpG, simsekG;
  M3.sekil = {
    yildiz: () => yildizG || (yildizG = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + P2, r = i % 2 ? 0.48 : 1.15; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return yassi(s); })()),
    simsek: () => simsekG || (simsekG = (() => { const s = new THREE.Shape(); [[0.35, 1.3], [-0.75, -0.15], [-0.1, -0.15], [-0.4, -1.3], [0.75, 0.25], [0.1, 0.25]].forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); return yassi(s); })()),
    kalp: () => kalpG || (kalpG = (() => { const s = new THREE.Shape(); s.moveTo(0, -1); s.bezierCurveTo(-1.6, 0.1, -0.9, 1.15, 0, 0.45); s.bezierCurveTo(0.9, 1.15, 1.6, 0.1, 0, -1); return yassi(s); })()),
  };
  M3.INK = INK; M3.MILK = MILK; M3.DISPLAY = DISPLAY; M3.alpha = alpha;
})(typeof globalThis !== 'undefined' ? globalThis : window);

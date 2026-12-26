// Yolun üstündekiler: akıntılar, mukus perdeleri, kas kapakları, engeller, güçler ve yumurta.
// Kanalın kendisi js/cevre3b.js'te; burada hareketliler her karede yerine konur.
(function (root) {
  const SP = (root.SP = root.SP || {}), THREE = root.THREE;
  if (!THREE) return;
  const { clamp, smooth, hash, half, island, TAU } = SP, M3 = SP.M3, { tex, plastic, glow, seat, geo } = M3;
  const fr = SP.frame(), fc = SP.frame(), M = new THREE.Matrix4(), L = new THREE.Matrix4(), E = new THREE.Euler(), V = new THREE.Vector3(), COL = new THREE.Color();

  // Tabandaki bir noktaya oturan örnek (instance) matrisi
  function at(T, x, y, h, yaw = 0, sx = 1, sy = sx, sz = sx, pitch = 0, roll = 0) {
    const { f, n, s, p } = SP.surface(T, x, y, h, fr);
    M.set(f[0], n[0], s[0], p[0], f[1], n[1], s[1], p[1], f[2], n[2], s[2], p[2], 0, 0, 0, 1);
    return M.multiply(L.makeRotationFromEuler(E.set(roll, -yaw, pitch, 'YZX')).scale(V.set(sx, sy, sz)));
  }
  // Aynısı, ama duvarda bile dik durur (tavana uzanan teller için)
  function upright(T, x, y, sx, sy, sz, sink = 0) {
    const { p } = SP.surface(T, x, y, 0, fr), { f, n, s } = SP.surface(T, x, 0, 0, fc);
    M.set(f[0], n[0], s[0], p[0] - n[0] * sink, f[1], n[1], s[1], p[1] - n[1] * sink, f[2], n[2], s[2], p[2] - n[2] * sink, 0, 0, 0, 1);
    return M.scale(V.set(sx, sy, sz));
  }

  // x listesi boyunca enine bir profili süpüren yüzey. fn(x, j) -> [y, h, u, v]
  function sweep(T, xs, cols, fn) {
    const n = xs.length * cols, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = [];
    for (let i = 0; i < xs.length; i++) for (let j = 0; j < cols; j++) {
      const o = i * cols + j, q = fn(xs[i], j); SP.surface(T, xs[i], q[0], q[1], fr); pos.set(fr.p, o * 3); uv[o * 2] = q[2]; uv[o * 2 + 1] = q[3];
      if (i && j) idx.push(o - cols - 1, o - cols, o - 1, o - cols, o, o - 1);
    }
    const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals();
    return g;
  }
  const span = (a, b, step = 20) => { const n = Math.max(1, Math.ceil((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); };

  // ───────── Kalıcı dokular ve biçimler ─────────
  let S = null;
  function shared() {
    if (S) return S;
    S = {};
    // Akıntı: ileri akan ışıklı ipçikler
    S.flow = tex(128, 256, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.lineCap = 'round'; for (let i = 0; i < 30; i++) { const x = 12 + hash(i, 61) * (w - 24), y = hash(i, 62) * h, n = 40 + hash(i, 63) * 90, k = 1 - Math.abs(x / w - 0.5) * 1.5; for (const o of [-h, 0, h]) { const g = c.createLinearGradient(0, y + o, 0, y + o + n); g.addColorStop(0, `rgba(255,255,255,${0.95 * k})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.lineWidth = 2 + hash(i, 64) * 6; c.beginPath(); c.moveTo(x, y + o); c.lineTo(x, y + o + n); c.stroke(); } } }, true);
    S.pad = new THREE.MeshBasicMaterial({ map: S.flow, color: '#fff2a8', blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    S.guc = {}; for (const k in SP.POWERS) {
      const icon = tex(128, 128, (c) => { c.translate(16, 16); c.scale(4, 4); const p = new Path2D(SP.ICONS[k]); c.lineJoin = 'round'; c.lineWidth = 4.6; c.strokeStyle = M3.INK; c.stroke(p); c.fillStyle = '#ffffff'; c.fill(p, 'evenodd'); });
      S.guc[k] = { icon: new THREE.SpriteMaterial({ map: icon, depthWrite: false }), halo: new THREE.SpriteMaterial({ map: M3.haloTex(), color: SP.POWERS[k].color, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.8, depthWrite: false }) };
    }
    const bolt = new THREE.Shape(); [[3, 15], [-9, -2], [-1, -2], [-4, -15], [9, 3], [1, 3]].forEach(([x, y], i) => bolt[i ? 'lineTo' : 'moveTo'](x, y));
    S.boltGeo = new THREE.ExtrudeGeometry(bolt, { depth: 4, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.2, bevelSegments: 1 }); S.boltGeo.translate(0, 0, -2); S.boltGeo.rotateY(Math.PI / 2);
    const drip = [[1.5, 0], [1.02, 0.1], [0.8, 0.3], [0.55, 0.56], [0.36, 0.78], [0.2, 0.94], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y)); S.dripGeo = new THREE.LatheGeometry(drip, 9);
    S.tel = new THREE.CylinderGeometry(1, 1, 1, 6, 8, true); S.tel.translate(0, 0.5, 0); { const A = S.tel.attributes.position; for (let i = 0; i < A.count; i++) { const k = 0.34 + 5.2 * Math.abs(A.getY(i) - 0.5) ** 2.4; A.setX(i, A.getX(i) * k); A.setZ(i, A.getZ(i) * k); } S.tel.computeVertexNormals(); }
    S.wave = new THREE.TorusGeometry(1, 0.16, 10, 34, Math.PI); S.wave.rotateY(Math.PI / 2);
    // Fışkıran delik: kabarık ağız ve yukarı açılan sütun
    S.agiz = new THREE.TorusGeometry(0.86, 0.3, 9, 24); S.agiz.rotateX(Math.PI / 2); S.agiz.scale(1, 0.9, 1);
    S.sutun = new THREE.LatheGeometry([[0.62, 0], [0.5, 0.16], [0.48, 0.45], [0.62, 0.78], [0.98, 1], [0.7, 1.12], [0, 1.18]].map(([x, y]) => new THREE.Vector2(x, y)), 16);
    S.puddle = new THREE.CircleGeometry(1, 26); S.puddle.rotateX(-Math.PI / 2);
    // Girdap: ortası koyu, içeri kıvrılan kollar
    S.burgu = tex(256, 256, (c, w) => {
      c.translate(w / 2, w / 2); const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, 'rgba(40,8,48,0.95)'); g.addColorStop(0.45, 'rgba(70,20,80,0.62)'); g.addColorStop(1, 'rgba(90,30,90,0)'); c.fillStyle = g; c.fillRect(-w / 2, -w / 2, w, w); c.lineCap = 'round';
      for (let k = 0; k < 5; k++) for (let i = 0; i < 40; i++) { const q = i / 40, a = (k / 5) * TAU + q * 4.4, r = w * 0.48 * (1 - q); c.strokeStyle = `rgba(255,255,255,${0.75 * Math.sin(Math.min(1, q * 1.6 + 0.12) * Math.PI * 0.62)})`; c.lineWidth = 2 + 8 * Math.sin(q * Math.PI); c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); const b = a + 0.12, d = w * 0.48 * (1 - q - 0.026); c.lineTo(Math.cos(b) * d, Math.sin(b) * d); c.stroke(); }
    });
    S.zar = new THREE.PlaneGeometry(1, 1); S.zar.translate(0.5, 0.5, 0);
    S.streak = new THREE.CircleGeometry(1, 10); S.streak.rotateX(-Math.PI / 2);
    return S;
  }

  // Her karede baştan doldurulan örnek grubu
  function pool(g, mat, max) {
    const m = new THREE.InstancedMesh(g, mat, Math.max(1, max)); m.frustumCulled = false; m.count = 0;
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, max) * 3).fill(1), 3); // baştan olmalı, sonradan eklenirse gölgelendirici rengi görmez
    m.push = (mx, color) => { if (m.count >= max) return; if (color) m.setColorAt(m.count, COL.set(color)); m.setMatrixAt(m.count++, mx); };
    m.begin = () => { m.count = 0; }; m.end = () => { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; };
    return m;
  }

  SP.World = function (T) {
    const S = shared(), { map, lay: LAY } = T, R = map.renk, TOPG = M3.topGeo(), group = new THREE.Group(), trash = [], own = (o) => { trash.push(o); return o; };
    const scenery = SP.Scenery(T, group, own);

    // ── Akıntı şeritleri ──
    const pads = T.pads.map((p) => { const m = new THREE.Mesh(own(sweep(T, span(p.x - p.len / 2 - 25, p.x + p.len / 2 + 45), 9, (x, j) => { const k = (j / 8) * 2 - 1; return [p.y + k * p.w * 1.15, 5, (k + 1) / 2, (x - p.x) / 190]; })), S.pad); group.add(m); return { p, m }; });
    const laneY = (x, sd) => sd * (half(T, x) + island(T, x)) / 2, laneW = (x) => (half(T, x) - island(T, x)) / 2;

    // ── Hareketliler ──
    const lit = (c, o = {}) => own(new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }, o)));
    const streak = pool(S.streak, lit('#ffffff', { opacity: 0.6, side: THREE.DoubleSide }), 130);
    const bubble = pool(geo.ball, own(plastic(R.balon, { transparent: true, opacity: 0.74, shininess: 140, specular: 0xffffff, emissive: R.balonDip, emissiveIntensity: 0.5 })), T.bubbles.length + 4), core = pool(geo.small, own(glow(R.balonIc, 0.8)), T.bubbles.length + 4);
    const cloud = pool(S.puddle, own(glow(R.birikinti, 0.55, { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })), T.clouds.length + 2), fizz = pool(geo.small, own(plastic(R.kopuk, { transparent: true, opacity: 0.75 })), T.clouds.length * 5 + T.girdaplar.length * 6 + 140);
    const slime = own(plastic('#ffffff', { transparent: true, opacity: 0.8, shininess: 150, specular: 0xffffff, emissive: R.perdeDip, emissiveIntensity: 0.22 })), tel = pool(S.tel, slime, 190), drip = pool(S.dripGeo, slime, 190), rim = pool(S.tel, own(glow('#fff6b0', 0.95)), 24);
    const zar = pool(S.zar, own(new THREE.MeshPhongMaterial({ color: '#ffffff', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, shininess: 120, specular: 0x999999, emissive: R.perdeDip, emissiveIntensity: 0.25 })), 190), za = new THREE.Vector3(), zb = new THREE.Vector3(), zu = new THREE.Vector3(), ze = new THREE.Vector3(), zn = new THREE.Vector3();
    const anti = pool(M3.antibodyGeo, M3.antibodyMat, T.antibodies.length + 2), bolt = pool(S.boltGeo, own(plastic('#ffd21f', { emissive: '#c77800', emissiveIntensity: 0.7 })), 90);
    const shot = pool(geo.ball, own(glow('#a8ff4a')), 40), film = pool(geo.ball, own(plastic('#ffffff', { transparent: true, opacity: 0.36, shininess: 160, specular: 0xffffff, depthWrite: false })), 40);
    // Haritanın kendi engelleri: yuvarlananlar ve fışkıran delikler
    const lam = own(new THREE.MeshPhongMaterial({ vertexColors: true, color: '#ffffff', shininess: map.top.id === 'koyun' ? 8 : 90, specular: 0x555555, emissive: '#ffffff', emissiveIntensity: 0.07 }));
    const tops = pool(TOPG[map.top.id], lam, T.toplar.length + 1), topInk = pool(TOPG[map.top.id], own(new THREE.MeshBasicMaterial({ color: M3.INK, side: THREE.BackSide })), T.toplar.length + 1), golge = pool(...M3.shadow, T.toplar.length + T.suru.length + 1), suru = pool(...scenery.sperm, T.suru.length + 1);
    const agiz = pool(S.agiz, own(plastic(R.birikinti, { emissive: R.balonDip, emissiveIntensity: 0.35 })), T.gayzer.length + 1), delik = pool(S.puddle, own(glow(R.gayzer || '#ffffff', 0.9)), T.gayzer.length + T.girdaplar.length + 1), sutun = pool(S.sutun, own(glow(R.gayzer || '#ffffff', 0.34)), T.gayzer.length * 2 + 1);
    const burgu = pool(S.puddle, own(new THREE.MeshBasicMaterial({ map: S.burgu, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })), T.girdaplar.length * 2 + 1);
    const bez = pool(S.agiz, own(plastic(R.dalga, { emissive: '#7a1f3a', emissiveIntensity: 0.35 })), T.girdaplar.length + 1);
    group.add(suru, burgu, bez, tops, topInk, golge, agiz, delik, sutun, streak, bubble, core, cloud, fizz, tel, drip, zar, rim, anti, bolt, shot, film);
    const powers = T.pickups.filter((p) => p.type === 'guc').map((p) => { const icon = new THREE.Sprite(S.guc[p.kind].icon), halo = new THREE.Sprite(S.guc[p.kind].halo); icon.visible = halo.visible = false; group.add(halo, icon); return { p, icon, halo }; });
    const atps = T.pickups.filter((p) => p.type === 'atp');
    const cells = T.cells.map((c) => { const m = M3.cell(); group.add(m.group); return { c, m }; });
    // Kas kapakları: iki yandan kapanan etli kollar
    const valves = T.gates.filter((g) => g.kind !== 'perde').map((g) => ({ g, m: scenery.flap(g) }));
    const columns = T.sutunlar.map((b) => ({ b, m: scenery.column(b) }));
    const EGG = LAY.eggR * 1.34, eggM = M3.egg(EGG); seat(eggM.group, T, T.egg.x, T.egg.y, 14 + Math.sqrt(EGG * EGG - LAY.eggR * LAY.eggR)); group.add(eggM.group);
    const waveM = new THREE.Mesh(S.wave, lit(R.dalga, { opacity: 0.26, side: THREE.DoubleSide })); waveM.visible = false; waveM.frustumCulled = false; waveM.matrixAutoUpdate = false; group.add(waveM);

    // Doğru tüpün içinden yumurtanın ışığı vurur
    const lamp = new THREE.Sprite(own(new THREE.SpriteMaterial({ map: M3.haloTex(), color: '#ffd257', blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }))); SP.surface(T, LAY.forkA + 330, laneY(LAY.forkA + 330, T.goodSide), 80, fr); lamp.position.set(...fr.p); lamp.scale.set(360, 360, 1); group.add(lamp);

    const FAR = 3000, all = [suru, burgu, bez, tops, topInk, golge, agiz, delik, sutun, streak, bubble, core, cloud, fizz, tel, drip, zar, rim, anti, bolt, shot, film];
    function update(race, t, px, camX, front) {
      // front: kamera önden bakıyorsa oyuncuyla arasına bir şey girmesin
      const near = (x, back = 420) => x > px - back && x < px + FAR && !(front && x > px - 40 && x < px + 340), grow = (x) => smooth((px + FAR - x) / 500);
      all.forEach((p) => p.begin()); S.flow.offset.y = -((t * 2.1) % 1); scenery.update(race, t, px, camX, front);
      for (const { p, m } of pads) m.visible = p.x > px - 700 && p.x < px + FAR;
      for (const b of T.bubbles) if (b.cd <= 0 && near(b.x)) { const w = Math.sin(t * 5 + b.ph) * 0.06, r = b.r * grow(b.x), y = b.y ?? b.y0, h = r * 0.95 + Math.sin(t * 2.2 + b.ph) * 4; bubble.push(at(T, b.x, y, h, 0, r * (1 + w), r * (1 - w), r * (1 + w))); core.push(at(T, b.x - r * 0.45, y - r * 0.3, h + r * 0.45, 0, r * 0.2)); }
      for (const b of T.clouds) if (near(b.x)) { cloud.push(at(T, b.x, b.y, 3, t * 0.2, b.r * (1 + Math.sin(t * 2 + b.x) * 0.04), 1, b.r)); for (let i = 0; i < 5; i++) { const k = (t * 0.8 + hash(i, b.x)) % 1, a = i * 2.4 + b.x; fizz.push(at(T, b.x + Math.cos(a) * b.r * 0.6, b.y + Math.sin(a) * b.r * 0.6, k * 46, 0, 7 * Math.sin(k * Math.PI) + 0.01)); } }
      for (const o of T.toplar) {
        const kac = o.cd > 0 ? (4 - o.cd) / 0.9 : 0; if (kac > 1 || !near(o.X) || o.X < camX + 100) continue; // çarpılan havaya fırlar
        const a = race.t * o.sp + o.ph, r = o.r * o.k * grow(o.X) * smooth((o.X - camX - 100) / 90) * (1 - kac * kac) + 0.01, H = o.H + Math.sin(kac * 1.6) * 240, kars = o.yol === 'kars', ez = o.yol === 'sek' ? 1 - 0.28 * smooth(1 - o.H / 22) : 1, w = Math.cos(a);
        let yaw = 0, roll = 0, pitch = 0;
        if (o.kind === 'koyun') { yaw = kars ? Math.PI : Math.PI - 1.2 * clamp(w * 3, -1, 1); pitch = kac * 9 + (o.H > 4 ? 0.22 * Math.cos(race.t * 3.4 + o.ph) * Math.sign(Math.sin(race.t * 3.4 + o.ph)) : 0); }
        else if (o.kind === 'biber' || o.kind === 'virus') { roll = 0.42 * Math.sin(race.t * 5 + o.ph) + kac * 9; yaw = 0.35 * Math.sin(race.t * 2.2 + o.ph); }
        else { yaw = kars ? Math.PI / 2 : 0; roll = (kars ? race.t * 7 : (o.Y / o.r)) + kac * 9; } // yuvarlananlar yolunca döner
        const h = r * (o.kind === 'biber' ? 1.15 : 0.94) * ez + H; tops.push(at(T, o.X, o.Y, h, yaw, r * (2 - ez), r * ez, r * (2 - ez), pitch, roll)); topInk.push(at(T, o.X, o.Y, h, yaw, r * (2 - ez) * 1.07, r * ez * 1.07, r * (2 - ez) * 1.07, pitch, roll));
        if (!SP.gapAt(T, o.X)) golge.push(at(T, o.X, o.Y, 1.8, 0, r * 2.7 * clamp(1 - H / 260, 0.3, 1), 1));
      }
      // Yorgun sürü: çarpılan takla atıp yana uçar
      for (const b of T.suru) {
        if (b.x > px + FAR) break; const kac = b.cd > 0 ? (6 - b.cd) / 0.75 : 0; if (kac > 1 || !near(b.x)) continue;
        const X = b.x + kac * b.hiz * 0.5, k = 1.5 * grow(b.x) * smooth((X - camX - 90) / 80) * (1 - kac ** 3); if (k < 0.02) continue; const H = 17 + Math.sin(t * 2.4 + b.ph) * 3 + Math.sin(kac * 2.6) * 95;
        suru.push(at(T, X, b.y + b.yon * kac * 190, H, Math.cos(t * b.sp + b.ph) * 0.2 + b.yon * kac * 5, k, k, k, kac * 4, kac * b.yon * 6), b.ph > 4 ? '#ffe2b0' : '#fff6e0'); if (!kac) golge.push(at(T, X, b.y, 1.8, 0, 44 * grow(b.x), 1, 34 * grow(b.x)));
      }
      for (const g of T.gayzer) if (near(g.x)) {
        const q = SP.gayzerAt(g, race.t), k = grow(g.x), once = q > 0 && q < 1 ? q * 2 : 0, titre = once * Math.sin(t * 40 + g.x) * 0.05; agiz.push(at(T, g.x, g.y, 3, 0, g.r * 0.8 * k * (1 + titre))); delik.push(at(T, g.x, g.y, 5, 0, g.r * 0.66 * k, 1), q ? '#ffffff' : R.balonDip);
        g.boy = g.boy || 0; g.boy += ((g.on ? 1 : once * 0.12) - g.boy) * 0.3; if (g.boy > 0.03 && g.x > camX + 150) { const w = g.r * (0.85 + Math.sin(t * 23 + g.x) * 0.08) * k; sutun.push(at(T, g.x, g.y, 2, t * 3, w, 165 * g.boy, w)); sutun.push(at(T, g.x, g.y, 2, -t * 4, w * 0.6, 140 * g.boy, w * 0.6)); }
        if (q && g.x > camX + 150) for (let i = 0; i < 4; i++) { const z = (t * (g.on ? 1.9 : 1.1) + hash(i, g.x)) % 1, a = i * 1.9 + g.x; fizz.push(at(T, g.x + Math.cos(a) * z * 34, g.y + Math.sin(a) * z * 34, 10 + z * (g.on ? 175 : 40), 0, (g.on ? 13 : 6) * Math.sin(z * Math.PI) * k + 0.01)); }
      }
      for (const pit of T.gaps) if (near(pit.a, 1200)) for (let i = 0; i < 40; i++) { const k = (t * 0.55 + hash(i, 77)) % 1, x = pit.a + 30 + hash(i, 78) * (pit.b - pit.a - 60); fizz.push(at(T, x, (hash(i, 79) * 2 - 1) * half(T, x) * 0.8, -46 + k * 90, 0, (5 + hash(i, 80) * 11) * Math.sin(k * Math.PI) + 0.01)); }
      // Perde, js/sim.js'teki katı kollar boyunca dizilir: teller, aralarında zar. Kamera içinden geçerken önünü kapatmaz
      for (const g of T.gates) if (g.kind === 'perde' && near(g.x)) {
        const zt = race.t, gy = SP.gateY(T, g, zt), gh = SP.gateHalf(g, zt) + g.pay, w = half(T, g.x), k = grow(g.x), tall = (SP.roof(T, g.x) + 80) * k, es = g.deg === undefined ? 0 : Math.exp(-6 * (zt - g.deg)) * Math.cos(22 * (zt - g.deg)) * 16;
        for (const s of [-1, 1]) {
          let bitisik = false;
          for (let i = 0, y = gy + s * gh; s * y < w - 2; i++, y = gy + s * (gh + i * 15)) {
            const x = SP.gateX(T, g, y, zt) + es * Math.exp(-(((y - (g.degY || 0)) / 55) ** 2)); if (x < camX + 60 || g.holes.some((h) => Math.abs(h - y) < 44)) { bitisik = false; continue; }
            const q = hash(i + (s > 0 ? 40 : 0), g.seed), sway = Math.sin(t * 1.6 + y * 0.05) * 3, c = R.perde[q > 0.55 ? 0 : 1];
            const m = upright(T, x + sway, y, i ? 9 + q * 4 : 10, tall, i ? 9 : 10, 6); if (i) tel.push(m, c); else rim.push(m);
            zb.setFromMatrixPosition(m); zu.setFromMatrixColumn(m, 1);
            if (bitisik) { ze.subVectors(zb, za); zn.crossVectors(ze, zu).normalize(); zar.push(M.makeBasis(ze, zu, zn).setPosition(za), c); }
            za.copy(zb); bitisik = true; drip.push(at(T, x, y, -4, 0, 13 + q * 5, (40 + q * 60 + sway) * k, 13), c);
          }
        }
      }
      // Oyuncu ucu geçince kas arkasında geri çekilir (yalnız görüntüde): kameranın önünü kapatmaz
      for (const v of valves) {
        const { g, m } = v; if (px < g.x - 6) v.t0 = null; else v.t0 = v.t0 ?? race.t; const cek = v.t0 == null ? 0 : (race.t - v.t0) * 1500;
        m.visible = near(g.x, 420) && cek < 700; if (m.visible) m.userData.yerles(race.t, cek);
      }
      for (const { b, m } of columns) {
        const k = grow(b.x) * smooth((b.x - camX - 120) / 30); m.visible = near(b.x, 200) && k > 0.3; if (!m.visible) continue;
        const { f, n, s } = SP.surface(T, b.x, 0, 0, fc), { p } = SP.surface(T, b.x, b.y, 0, fr), es = b.deg === undefined ? 0 : Math.exp(-5 * (race.t - b.deg)) * Math.cos(26 * (race.t - b.deg)) * 0.13;
        m.matrixAutoUpdate = false; m.matrix.set(f[0], n[0], s[0], p[0], f[1], n[1], s[1], p[1], f[2], n[2], s[2], p[2], 0, 0, 0, 1).scale(V.set(k * (1 - es), 1, k * (1 + es)));
      }
      for (const g of T.girdaplar) if (near(g.x)) {
        const k = grow(g.x); burgu.push(at(T, g.x, g.y, 3.5, g.yon * t * 3.4, g.r * k, 1), '#ffffff'); burgu.push(at(T, g.x, g.y, 5, g.yon * t * 6.5, g.r * 0.5 * k, 1), R.dalga); delik.push(at(T, g.x, g.y, 6, 0, 25 * k, 1), '#2a0f2e'); bez.push(at(T, g.x, g.y, 4, 0, 30 * k));
        for (let i = 0; i < 6; i++) { const z = (t * 0.7 + hash(i, g.x)) % 1, a = g.yon * (z * 7 + i * 1.05), q = g.r * (1 - z) * 0.95; fizz.push(at(T, g.x + Math.cos(a) * q, g.y - Math.sin(a) * q, 7, 0, 6 * Math.sin(z * Math.PI) * k + 0.01)); }
      }
      for (const b of T.antibodies) if (b.cd <= 0 && near(b.x)) anti.push(at(T, b.x, b.y, 26 + Math.sin(t * 3 + b.ph) * 5, t * 1.6 + b.ph, 1.2 * grow(b.x)));
      for (const p of atps) if (p.cd <= 0 && near(p.x)) bolt.push(at(T, p.x, p.y, p.h + 25 + Math.sin(t * 4 + p.x) * 3, t * 3 + p.x * 0.01, 1.05 * grow(p.x)));
      for (const { p, icon, halo } of powers) {
        const on = p.cd <= 0 && near(p.x) && p.x > camX + 90; icon.visible = halo.visible = on; if (!on) continue;
        const k = Math.max(0.01, grow(p.x)), h = p.h + 34 + Math.sin(t * 3 + p.y) * 4, w = Math.sin(t * 4 + p.x) * 0.05; film.push(at(T, p.x, p.y, h, 0, 29 * k * (1 + w), 29 * k * (1 - w), 29 * k * (1 + w)), SP.POWERS[p.kind].color);
        icon.position.set(...fr.p); halo.position.set(...fr.p); icon.scale.setScalar(42 * k); halo.scale.setScalar(108 * k);
      }
      for (const { c, m } of cells) { m.group.visible = near(c.x, 700) && c.x > camX + 110; if (m.group.visible) { seat(m.group, T, c.x, c.y, 0, Math.PI + (c.prey ? Math.atan2(c.prey.y - c.y, Math.min(-60, c.prey.x - c.x)) - Math.PI : Math.sin(t + c.ph) * 0.4)); m.group.scale.setScalar(c.r * 1.05 * Math.max(0.01, grow(c.x) * smooth((c.x - camX - 110) / 90))); m.update(t, c); } }
      for (const s of race.shots) if (s.x > camX + 130 && near(s.x)) { shot.push(at(T, s.x, s.y, 22, 0, 12 + Math.sin(t * 30) * 2)); shot.push(at(T, s.x - 20, s.y, 22, 0, 8)); shot.push(at(T, s.x - 36, s.y, 22, 0, 5)); }
      // Tüplerdeki akıntı: iyisi yumurtaya doğru akar, kötüsü üstüne gelir
      for (const c of T.currents) { const n = 56, D = c.x1 - c.x0; if (px < c.x0 - FAR || px > c.x1 + 500) continue; for (let i = 0; i < n; i++) { const v = 1.5 + hash(i, 91) * 1.6, q = (((hash(i, 92) + (t * c.push * v) / D) % 1) + 1) % 1, x = c.x0 + q * D; if (!near(x) || x < camX + 170) continue; const k = Math.sin(q * Math.PI) ** 0.4; streak.push(at(T, x, laneY(x, c.side) + (hash(i, 93) * 2 - 1) * laneW(x) * 0.82, 6 + hash(i, 94) ** 2 * 90, 0, (50 + hash(i, 95) * 60) * k, 1, (2 + hash(i, 96) * 2.4) * k), c.push > 0 ? '#ffe28a' : '#7f8fd6'); } }
      { const d = LAY.forkA + 330 - px; lamp.visible = d > 60 && d < 2400; lamp.material.opacity = (0.8 + Math.sin(t * 3) * 0.12) * smooth((d - 60) / 350) * smooth((2400 - d) / 700); }
      waveM.visible = !!race.wave && near(race.wave.x, 900); if (waveM.visible) { const x = race.wave.x; waveM.matrix.copy(at(T, x, 0, 0, 0, 420, SP.roof(T, x) + 60, half(T, x) + SP.side(T, x))); }
      eggM.group.visible = px > LAY.eggX - 4300; if (eggM.group.visible) eggM.update(t, T.egg, race.racers.some((r) => r.x > LAY.arena), race.racers.some((r) => r.drill));
      all.forEach((p) => p.end());
    }
    return { group, update, dispose() { trash.forEach((o) => o.dispose()); eggM.dispose(); group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); } };
  };
  Object.assign(SP.World, { at, pool, sweep, span, shared });
})(typeof globalThis !== 'undefined' ? globalThis : window);

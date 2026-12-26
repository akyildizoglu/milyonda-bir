// Yarış sahnesi: takip kamerası, sıvının derinliği, parçacıklar ve hız çizgileri.
(function (root) {
  const SP = (root.SP = root.SP || {}), THREE = root.THREE;
  const { clamp, lerp, smooth, TAU, half, mix } = SP;

  SP.Renderer = function (canvas) {
    const M3 = SP.M3, reduce = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); // WebGL yoksa hata fırlatır, oyun.js yakalar
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, 6, 5600);
    scene.fog = new THREE.Fog('#ffffff', 350, 2600);
    const hemi = new THREE.HemisphereLight('#ffffff', '#c77', 0.6), sun = new THREE.DirectionalLight('#ffffff', 0.48), fill = new THREE.DirectionalLight('#ffffff', 0.14); scene.add(hemi, sun, sun.target, fill, fill.target);

    // Derinlik: ileride hafif bir ışık, gerisi bölgenin karanlığı. Kanalın sisiyle aynı formül (js/cevre3b.js)
    const DOKU = SP.doku, sky = new THREE.Mesh(new THREE.SphereGeometry(5200, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sis: DOKU.sis, isik: DOKU.isik },
      vertexShader: 'varying vec3 d; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.0); d = m.xyz; gl_Position = projectionMatrix * m; }',
      fragmentShader: 'varying vec3 d; uniform vec3 sis, isik; void main(){ gl_FragColor = vec4(sis + isik * 0.42 * pow(max(-normalize(d).z, 0.0), 14.0), 1.0); }' })); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

    // Parçacıklar tek örnek grubunda; hız çizgileri de öyle
    let parts = [], W = 1, H = 1, dpr = 1, world = null, racers = [], race = null, T = 0, frames = 0, slow = 0, quality = 1;
    const pool = SP.World.pool, dots = pool(M3.geo.small, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 360), dashes = pool(M3.geo.box, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.42, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), 70); scene.add(dots, dashes);
    const lines = Array.from({ length: 70 }, (_, i) => ({ z: SP.hash(i, 7) * 1400, a: i * 2.4, d: 130 + SP.hash(i, 9) * 200 }));
    const fr = SP.frame(), mx = new THREE.Matrix4(), donuk = new THREE.Matrix4(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), up = new THREE.Vector3(), pos = new THREE.Vector3(), look = new THREE.Vector3();
    // Her oyuncunun kendi kamerası: C o an çizilen, kim o an izlenen. İki kişilik yarışta ekran bölünür
    const yeniC = () => ({ x: 0, u: 0, v: 0, a: 0, fov: 62, shake: 0, kick: 0, spin: 0, dist: 190 }), kameralar = [yeniC(), yeniC()]; let C = kameralar[0], kim = null;

    function resize() {
      W = canvas.clientWidth || root.innerWidth || 1; H = canvas.clientHeight || root.innerHeight || 1; dpr = Math.min(root.devicePixelRatio || 1, 2) * quality;
      gl.setPixelRatio(dpr); gl.setSize(W, H, false); cam.aspect = W / H;
    }
    // Yavaş makinede önce çözünürlük, sonra süs kademe kademe azalır. İki kademe işe yaramadıysa (ekran zaten 30 Hz) geri alıp bırakır.
    // Oyuncu "hafif" ya da "tam" seçtiyse kademe sabittir.
    const KADEME = [[1, 0], [0.82, 0], [0.82, 1], [0.68, 1], [0.55, 1]]; // [çözünürlük, sade]
    let probe = 0, before = 0, locked = false, seviye = 0, bos = 0;
    function kademe(n) { seviye = clamp(n, 0, KADEME.length - 1); quality = KADEME[seviye][0]; SP.sade = !!KADEME[seviye][1]; DOKU.sade.value = +SP.sade; frames = 0; resize(); }
    function kalite(k, n = 0) { locked = k !== 'oto'; probe = slow = bos = 0; kademe(k === 'hafif' ? 3 : k === 'tam' ? 0 : n); }
    function pace(ms) {
      if (locked || ++frames < 40 || ms > 200) return;
      slow = lerp(slow || ms, ms, 0.04);
      if (probe) { if (frames > 140) { if (slow > probe * 0.93) { if (++bos > 1) { locked = true; kademe(before); } } else { bos = 0; before = seviye; } probe = 0; } }
      else if (slow > 21 && seviye < KADEME.length - 1) { if (!bos) before = seviye; probe = slow; kademe(seviye + 1); }
    }

    // Hayalet: aynı parkurda daha önce yüzenin saydam gölgesi. Çarpışmaz, yalnız görünür
    let hayalet = null;
    function hayaletKur(g) {
      if (hayalet) { scene.remove(hayalet.m.group); hayalet.m.dispose(); hayalet = null; } if (!g) return;
      const m = M3.racer({ name: g.ad, color: g.color, acc: g.acc }, { label: true }), eski = new Map();
      m.group.traverse((o) => { if (!o.isMesh || o.material.isShaderMaterial) return; if (o.material.side === THREE.BackSide) { o.visible = false; return; } if (!eski.has(o.material)) { const q = o.material.clone(); q.transparent = true; q.opacity *= 0.38; if (q.emissive) q.emissive.set('#5fb8d8'); eski.set(o.material, q); } o.material = eski.get(o.material); });
      m.group.renderOrder = 2; scene.add(m.group);
      hayalet = { g, m, r: { i: 5, x: 0, y: 0, h: 0, vh: 0, ang: 0, steer: 0, speed: 500, hit: 0, sik: 0, shield: 0, goo: 0, antib: 0, turbo: 0, boosting: false, drill: null } };
    }
    function hayaletCiz(rc, dt, camX) {
      const H = hayalet, r = H.r, p = SP.hayaletAt(H.g, rc.t), x0 = r.x, y0 = r.y; r.x = p.x; r.y = p.y; r.h = SP.hayaletH(rc.track, p.x);
      if (dt > 0) { r.speed = lerp(r.speed, clamp((r.x - x0) / dt, 0, 900), 0.1); r.ang = lerp(r.ang, clamp(Math.atan2(r.y - y0, Math.max(1, r.x - x0)), -0.8, 0.8), 0.15); }
      H.m.group.visible = rc.phase !== 'geri' && !rc.over && r.x > camX + C.dist * 0.7 && r.x < C.x + 3600; if (!H.m.group.visible) return;
      H.m.update(rc.track, r, T, dt); const d = r.x - rc.player.x, q = clamp((d + 190) / 620, 0.42, 1.15); H.m.name.visible = d > -60 && d < 2200; H.m.name.scale.set(H.m.name.userData.w * q, H.m.name.userData.h * q, 1);
    }

    // Kareler arası geçiş: oyun saniyede 60 adım atar, 90-120 Hz ekranda aradaki yeri buluruz
    function araya(rc, k) { for (const r of rc.racers) { const o = r.once; if (!o) continue; o.s = [r.x, r.y, r.h, r.ang]; if (Math.abs(r.x - o.x) > 60 || Math.abs(r.y - o.y) > 60) continue; r.x = lerp(o.x, r.x, k); r.y = lerp(o.y, r.y, k); r.h = lerp(o.h, r.h, k); r.ang = lerp(o.a, r.ang, k); } }
    function geri(rc) { for (const r of rc.racers) if (r.once && r.once.s) { [r.x, r.y, r.h, r.ang] = r.once.s; r.once.s = null; } }

    // Kuyruk izi: yalnız süs, oyuncunun arkasından dökülür
    const IZ = { yildiz: ['#ffe27a', '#ffffff', '#ffb84a'], kalp: ['#ff5a8a', '#ff9ab8', '#ffffff'], baloncuk: ['#c8f6ff', '#ffffff', '#9fe8ff'], gokkusagi: ['#ff4b4b', '#ff9a2b', '#ffe14a', '#4bd86a', '#3aa0ff', '#a45cff'], alev: ['#ffe27a', '#ff9a1f', '#ff4d1a'], simsek: ['#ffe14a', '#ffffff', '#ffd21f'] };
    let izP = null, izKim = '', izSay = 0;
    function izKur(kim) {
      if (izKim === kim) return; izKim = kim; if (izP) { scene.remove(izP); izP.material.dispose(); izP.dispose(); izP = null; } if (!IZ[kim]) return;
      izP = pool(M3.sekil[kim] ? M3.sekil[kim]() : M3.geo.small, kim === 'baloncuk' ? M3.plastic('#ffffff', { transparent: true, opacity: 0.55, shininess: 160, specular: 0xffffff }) : M3.glow('#ffffff', 1, { side: THREE.DoubleSide }), 160); scene.add(izP);
    }
    function izDok(rc, dt) {
      const p = rc.player, L = IZ[izKim]; if (!izP || !L || rc.phase !== 'yaris' || p.drill || p.place || p.speed < 200) return;
      const hizli = p.boosting || p.turbo > 0, gok = izKim === 'gokkusagi'; izSay += dt * (gok ? 48 : 20) * (hizli ? 2 : 1);
      for (; izSay >= 1 && parts.length < 340; izSay--) {
        const n = izTur++ % L.length, a = Math.cos(p.ang * 0.9), b = Math.sin(p.ang * 0.9), yan = gok ? (n - 2.5) * 5.5 : (Math.random() - 0.5) * 22, x = p.x - a * 62 - b * yan, y = p.y - b * 62 + a * yan; SP.surface(rc.track, x, y, p.h + (gok ? 17 : 12 + Math.random() * 16), fr);
        const it = gok ? 0 : 40; parts.push({ iz: 1, p: fr.p.slice(), v: [0, 1, 2].map((j) => fr.f[j] * p.speed * 0.25 + fr.n[j] * (it * Math.random() + (izKim === 'baloncuk' ? 45 : izKim === 'alev' ? 70 : 0)) + fr.s[j] * (Math.random() - 0.5) * it), g: [0, 0, 0], life: gok ? 0.55 : 0.9, age: 0, r: gok ? 4.4 : 6 + Math.random() * 5, don: Math.random() * TAU, color: L[n] });
      }
    }
    let izTur = 0;

    function clearRace() { if (world) { scene.remove(world.group); world.dispose(); world = null; } racers.forEach((m) => { scene.remove(m.group); m.dispose(); }); racers = []; parts = []; }
    function beginRace(rc, { labels = true, golge = null, iz = 'yok', ezeli = null } = {}) {
      clearRace(); hayaletKur(golge); izKur(iz); race = rc; world = SP.World(rc.track); scene.add(world.group); racers = rc.racers.map((r) => { const m = M3.racer(r, { label: labels && (!r.isPlayer || !!rc.player2), renk: r.id === ezeli ? '#ffc93c' : undefined }); scene.add(m.group); return m; });
      C = kameralar[0]; kim = rc.player; [rc.player, rc.player2].forEach((p, i) => { if (p) Object.assign(kameralar[i], yeniC(), { x: p.x }); });
      isit();
    }
    // Isınma: sahnedeki her şey bir kez gizli, tek piksellik bir yüzeye çizilir. Yoksa yumurta gibi ilk kez görünen nesneler
    // yarışın ortasında derlenir ve telefonda görüntü bir an takılır
    const gizli = new THREE.WebGLRenderTarget(1, 1);
    function isit() {
      const eski = []; scene.traverse((o) => { eski.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
      try { gl.setRenderTarget(gizli); gl.render(scene, cam); } finally { gl.setRenderTarget(null); for (const [o, v, f] of eski) { o.visible = v; o.frustumCulled = f; } }
    }
    // Menüde görünüş değişince sadece oyuncunun modeli yenilenir
    function reskin(r) { const i = r.i; if (!racers[i]) return; scene.remove(racers[i].group); racers[i].dispose(); racers[i] = M3.racer(r); scene.add(racers[i].group); }

    // ───────── Parçacıklar ─────────
    function puff(x, y, h, n, color, o = {}) {
      if (!race) return; SP.surface(race.track, x, y, h, fr);
      for (let i = 0; i < n && parts.length < 350; i++) {
        const a = Math.random() * TAU, z = Math.random(), v = (o.v || 160) * (0.3 + Math.random()), k = (j) => fr.p[j], fwd = (Math.cos(a) * (1 - z * 0.5) + (o.back ? -1.4 : 0)) * v, side = Math.sin(a) * (1 - z * 0.5) * v, lift = (o.lift ?? 1) * z * v;
        parts.push({ p: [k(0), k(1), k(2)], v: [0, 1, 2].map((j) => fr.f[j] * (fwd + (o.carry || 0)) + fr.s[j] * side + fr.n[j] * lift), g: [0, 1, 2].map((j) => -fr.n[j] * (o.g ?? 420)), life: (o.life || 0.6) * (0.6 + Math.random() * 0.7), age: 0, r: (o.r || 5) * (0.5 + Math.random() * 0.8), color });
      }
    }
    const TOZ = { alyuvar: '#ff6a78', biber: '#ff5a1a', virus: '#a8f05a', koyun: '#ffffff', cekirdek: '#8a4f28' };
    function fx(e, rc) {
      const r = e.r, me = r && r.oyuncu ? kameralar[r.oyuncu - 1] : null, benden = e.by && e.by.oyuncu ? kameralar[e.by.oyuncu - 1] : null, seen = (x) => Math.abs(x - rc.player.x) < 2600 || (rc.player2 && Math.abs(x - rc.player2.x) < 2600), carry = r ? r.speed * 0.8 : 0;
      if (e.type === 'dolle') { for (const col of [r.color, '#ffd23f', '#ffffff', '#ff5fb4']) puff(r.x - 20, r.y, 60, 40, col, { v: 460, life: 1.8, r: 8, g: 60, back: true }); kameralar[0].shake = me ? 1 : 0.3; return; }
      if (r ? !seen(r.x) : !seen(e.x ?? 0)) return;
      if (e.type === 'topla') puff(e.x, e.y, e.h, e.kind === 'atp' ? 3 : 16, e.kind === 'atp' ? '#ffd23f' : SP.POWERS[e.power].color, { v: 170, r: 4, carry });
      else if (e.type === 'patla') puff(e.x, e.y, 24, 12, rc.track.map.renk.balon, { v: 210, r: 6 });
      else if (e.type === 'eri') { puff(e.x, e.y, 34, 20, rc.track.map.renk.perde[0], { v: 260, r: 8, carry: carry * 0.7 }); if (me) me.shake = 0.5; }
      else if (e.type === 'top') { puff(e.x, e.y, 26, 14, TOZ[rc.track.map.top.id], { v: 240, r: 6, carry: carry * 0.6 }); if (me) me.shake = 0.8; }
      else if (e.type === 'gayzer') { puff(r.x, r.y, 10, 18, rc.track.map.renk.gayzer, { v: 260, r: 6, carry }); if (me) { me.shake = 0.8; me.kick = 0.6; } }
      else if (e.type === 'sikis') { puff(r.x, r.y, 26, 16, '#ffd0c0', { v: 230, r: 5, carry }); if (me) me.shake = 0.7; }
      else if (e.type === 'girdap') { puff(r.x, r.y, 12, 18, rc.track.map.renk.dalga, { v: 240, r: 5, carry }); if (me) me.shake = 0.8; }
      else if (e.type === 'supur') { puff(e.x, e.y, 20, 5, '#fff0d8', { v: 260, r: 4.5, carry }); if (me) { me.shake = Math.max(me.shake, 0.22); me.kick = Math.max(me.kick, 0.35); } }
      else if (e.type === 'tosla') { puff(e.x, e.y, 18, 4, '#fff0d8', { v: 150, r: 4, carry: carry * 0.6 }); if (me) me.shake = Math.max(me.shake, 0.2); }
      else if (e.type === 'uyandi') puff(e.x, e.y, 60, 10, '#ffffff', { v: 180, r: 5 });
      else if (e.type === 'carpma') { puff(r.x, r.y, 20, 9, '#ffe08a', { v: 200, r: 3.5, carry }); if (me) me.shake = 0.5; }
      else if (e.type === 'vurus') { puff(r.x, r.y, 24, 22, '#b8f04a', { v: 260, carry }); if (me) me.shake = 1; }
      else if (e.type === 'yakala') { puff(r.x, r.y, 24, 14, '#e9dcff', { v: 190 }); if (me) me.shake = 0.9; }
      else if (e.type === 'omuz') { puff(r.x, r.y, 22, 12, '#ffffff', { v: 240, r: 4, carry }); for (const g of [me, benden]) if (g) g.shake = 0.45; }
      else if (e.type === 'kilpayi') { if (me) { puff(r.x, r.y, 22, 8, '#aef6ff', { v: 200, r: 3, carry, back: true }); me.kick = 1; } }
      else if (e.type === 'dalga') { puff(r.x - 20, r.y, 22, 10, rc.track.map.renk.dalga, { v: 240, r: 5, carry, back: true }); if (me) { me.shake = 0.7; me.kick = 1; } }
      else if (e.type === 'yapis') puff(r.x, r.y, 18, 10, '#fff1d6', { v: 150, r: 7, carry: carry * 0.4 });
      else if (e.type === 'asit') { if (me) me.shake = 0.5; }
      else if (e.type === 'savustur') puff(r.x, r.y, 24, 14, '#8ff3ff', { v: 260, carry });
      else if (e.type === 'in') { if (r.airT > 0.35) puff(r.x, r.y, 4, 10, '#ffffff', { v: 170, r: 4, carry }); if (me) me.shake = 0.35; }
      else if (e.type === 'serit' || e.type === 'roket' || (e.type === 'guc' && e.kind === 'turbo')) puff(r.x - 30, r.y, 18, 14, '#ffd23f', { v: 260, r: 5, carry, back: true });
      else if (e.type === 'kapida') puff(r.x, r.y, 30, 12, '#ffffff', { v: 220 });
    }
    function particles(dt) {
      dots.begin(); if (izP) izP.begin(); parts = parts.filter((p) => (p.age += dt) < p.life);
      for (const p of parts) { const k = 1 - p.age / p.life, uz = Math.hypot(p.p[0] - cam.position.x, p.p[1] - cam.position.y, p.p[2] - cam.position.z), s = p.r * (0.25 + k) * clamp((uz - 60) / 140, 0.02, 1); // merceğe yapışan parçacık büyümesin
        for (let j = 0; j < 3; j++) { p.v[j] += p.g[j] * dt; p.p[j] += p.v[j] * dt; }
        if (p.iz) { if (izP) izP.push(mx.makeRotationZ(p.don + p.age * 3).premultiply(donuk.makeRotationFromQuaternion(cam.quaternion)).scale(v1.setScalar(s)).setPosition(p.p[0], p.p[1], p.p[2]), p.color); continue; }
        mx.makeScale(s, s, s).setPosition(p.p[0], p.p[1], p.p[2]); dots.push(mx, p.color); }
      dots.end(); if (izP) izP.end();
    }
    // Hız çizgileri kameraya bağlı: ufuk noktasından dışarı akar
    function speedLines(on, dt) {
      dashes.begin();
      if (on > 0 && !reduce) for (const l of lines) {
        l.z -= dt * 1700; if (l.z < 60) { l.z = 500 + Math.random() * 900; l.a = Math.random() * TAU; }
        mx.makeTranslation(Math.cos(l.a) * l.d, Math.sin(l.a) * l.d * 0.8, -l.z).scale(v1.set(1.1, 1.1, 130 * on)).premultiply(cam.matrixWorld); dashes.push(mx);
      }
      dashes.end();
    }

    // ───────── Renk geçişi ─────────
    const glowC = new THREE.Color(), wallC = new THREE.Color(), WHITE = new THREE.Color('#ffffff');
    function atmosphere(x) {
      const T = race.track; SP.palette(T, x, 'deep', DOKU.sis.value); SP.palette(T, x, 'glow', DOKU.isik.value); SP.palette(T, x, 'vein', DOKU.damar.value);
      const open = clamp(SP.side(T, x) / 420, 0, 1), a = lerp(320, 650, open), b = lerp(2500, 4000, open); DOKU.ara.value.set(a, b); scene.fog.near = a; scene.fog.far = b; scene.fog.color.copy(DOKU.sis.value);
      hemi.color.copy(WHITE).lerp(glowC.copy(DOKU.isik.value), 0.4); hemi.groundColor.copy(SP.palette(T, x, 'wall', wallC)).lerp(WHITE, 0.4); sky.position.copy(cam.position);
      sun.target.position.copy(cam.position); sun.position.copy(cam.position).add(v1.set(-300, 900, 420)); fill.target.position.copy(look); fill.position.copy(cam.position);
    }

    // ───────── Kamera ─────────
    // Kanalın çerçevesine bağlıdır: virajda ve tepede onunla birlikte yatar, tavana ve ara perdeye girmez.
    const frameAt = (x, out) => SP.surface(race.track, x, 0, 0, out), F1 = SP.frame(), F2 = SP.frame(), F3 = SP.frame();
    function lateral(p) { const s = SP.surface(race.track, p.x, p.y, p.h, F1), c = frameAt(p.x, F2); let u = 0, v = 0; for (let k = 0; k < 3; k++) { const d = s.p[k] - c.p[k]; u += d * c.s[k]; v += d * c.n[k]; } return { u, v, a: s.a }; }
    const from = (f, a, b, c, out) => out.set(f.p[0] + f.f[0] * a + f.n[0] * b + f.s[0] * c, f.p[1] + f.f[1] * a + f.n[1] * b + f.s[1] * c, f.p[2] + f.f[2] * a + f.n[2] * b + f.s[2] * c);
    function chase(p, dt, snap) {
      if (Math.abs(p.x - C.x) > 600) snap = true;
      const l = lateral(p), k = (r) => (snap ? 1 : 1 - Math.exp(-r * dt)), tall = cam.aspect < 0.92, arena = smooth((p.x - race.track.lay.arena) / 500), fast = clamp((p.speed - SP.BASE * 0.95) / 340, 0, 1);
      C.dist = lerp(C.dist, (tall ? 205 : 168) + fast * 40 + arena * 60, k(3)); C.x += (p.x - C.x) * k(16); C.u += (l.u - C.u) * k(9); C.v += (l.v - C.v) * k(8); C.a += (l.a * 0.5 - C.a) * k(6);
      const high = (tall ? 104 : 82) + arena * 34, sa = Math.sin(C.a), ca = Math.cos(C.a), b = frameAt(C.x - C.dist, F1), bx = C.x - C.dist, e = SP.kesit.wall(race.track, bx, 1, 1), roofV = e.v, ue = e.ue, ve = e.ve, isl = SP.island(race.track, bx);
      let side = clamp(C.u * 0.9 - sa * high * 0.9, -ue * 0.86, ue * 0.86); if (isl > 0) { const s = Math.sign(C.u || side || 1); side = s * Math.max(side * s, isl * 1.9 + 34); }
      const rise = Math.min(C.v * 0.8 + ca * high, ve + (roofV - ve) * Math.sqrt(1 - Math.min(0.95, (side / (ue + 20 + SP.side(race.track, bx))) ** 2)) - 42);
      from(b, 0, rise, side, pos); up.set(...[0, 1, 2].map((i) => b.n[i] * ca - b.s[i] * sa));
      from(frameAt(C.x + 130, F2), 0, C.v * 0.85 + 30, C.u * 0.92 + (p.steer || 0) * 14, look);
      C.kick = Math.max(0, (C.kick || 0) - dt * 2.5); C.fov += (63 + fast * 24 + C.kick * 7 - C.fov) * k(5);
    }
    // Hedefin çevresinde dönen kamera: start, menü ve yumurta sevinci
    function orbit(p, ang, dist, high, aim = 20) {
      const T = race.track, l = lateral({ x: p.x, y: p.y, h: 0 }); from(SP.surface(T, p.x, p.y, 0, F3), 0, aim, 0, look); up.set(...F3.n);
      // Dar kanalda duvarın içine girmesin: yana en çok kenar dudağına, yukarı en çok tavana kadar
      const bx = clamp(p.x - Math.cos(ang) * dist, T.X_MIN + 60, T.lay.max - 60), e = SP.kesit.wall(T, bx, 1, 1), roofV = e.v, ue = e.ue, ve = e.ve, lim = ue * 0.88 + SP.side(T, bx) * 0.7;
      const side = clamp(l.u + Math.sin(ang) * dist, -lim, lim), kenar = smooth((Math.abs(side) / ue - 0.45) / 0.5);
      from(frameAt(bx, F2), 0, Math.min(Math.max(l.v + high, ve * kenar + 46), ve + (roofV - ve) * Math.sqrt(1 - Math.min(0.95, side / (ue + 20 + SP.side(T, bx))) ** 2) - 34), side, pos);
    }
    function apply(shift) {
      const need = 2 * Math.atan(Math.tan(clamp(C.fov * 0.44, 20, 40) * Math.PI / 180) / cam.aspect) * 180 / Math.PI; // dar ekranda yatay açı korunur
      cam.fov = Math.min(100, Math.max(C.fov, need)); if (shift) cam.setViewOffset(W, H, shift[0], shift[1], W, H); else cam.clearViewOffset();
      if (C.shake > 0 && !reduce) { const s = C.shake * 7; pos.x += (Math.random() - 0.5) * s; pos.y += (Math.random() - 0.5) * s; pos.z += (Math.random() - 0.5) * s; }
      cam.position.copy(pos); cam.up.copy(up); cam.lookAt(look); cam.updateProjectionMatrix();
    }

    function draw(dt, x, camX, alone) {
      // Kamerayla oyuncu arasına girenler görüntüyü kapatmasın
      racers.forEach((m, i) => { const r = race.racers[i], on = race.track.egg.owner !== r && (r === kim || (alone ? Math.abs(r.x - x) > 330 : r.x > camX + C.dist * 0.7)) && r.x < C.x + 4200; m.group.visible = on; if (on) { m.update(race.track, r, T, dt); if (m.name) { const d = r.x - kim.x; m.name.visible = r !== kim && race.phase !== 'geri' && d > -60 && d < 1400; if (m.name.visible) { const q = clamp((d + 190) / 620, 0.42, 1.15); m.name.scale.set(m.name.userData.w * q, m.name.userData.h * q, 1); } } } });
      if (hayalet) hayaletCiz(race, dt, camX); world.update(race, T, x, camX, alone); particles(dt); cam.updateMatrixWorld(); speedLines(race.phase === 'yaris' && !kim.drill ? clamp((kim.speed - 560) / 220, 0, 1) : 0, dt); atmosphere(x); gl.render(scene, cam);
    }

    // k: son adımla bir öncekinin arasında nerede olduğumuz (0-1)
    function drawRace(rc, dt, k = 1) { if (k < 1) araya(rc, k); try { cizYaris(rc, dt); } finally { geri(rc); } }
    function cizYaris(rc, dt) {
      T += dt; izDok(rc, dt);
      if (!rc.player2 || rc.over) { bolge(0, 0, W, H); return gor(rc, rc.player, 0, dt, dt); }
      // Yan ekranda sol ve sağ, dik ekranda alt ve üst
      const yan = W >= H, w = yan ? W / 2 : W, h = yan ? H : H / 2; gl.setScissorTest(true);
      bolge(0, 0, w, h); gor(rc, rc.player, 0, dt, dt); bolge(W - w, H - h, w, h); gor(rc, rc.player2, 1, dt, 0); gl.setScissorTest(false);
    }
    function bolge(x, y, w, h) { gl.setViewport(x, y, w, h); gl.setScissor(x, y, w, h); cam.aspect = w / h; }
    // p'nin gözünden bir görüntü. dt kamerayı, adim parçacıkları ve engelleri ilerletir (ikinci görüntüde 0)
    function gor(rc, p, no, dt, adim) {
      C = kameralar[no]; kim = p; C.shake = Math.max(0, C.shake - dt * 2.4);
      if (p.drill && Math.random() < dt * 40) puff(p.x + 20, p.y, 30, 1, '#ffd257', { v: 220, r: 5 });
      if (rc.over) { C.spin += dt * 0.35; orbit(rc.track.egg, Math.sin(C.spin) * 0.7, 640, 250, 170); C.fov = 62; }
      else {
        chase(p, dt, rc.phase === 'geri');
        if (rc.phase === 'geri') { // start: yüzlerin önünden arkaya dolanır
          const q = smooth((4.4 - rc.count) / 3); if (q < 1) { const a = pos.clone(), b = look.clone(), n = up.clone(); orbit(p, (1 - q) * 2.7, lerp(240, C.dist, q), lerp(92, 88, q), 22); const w = smooth((q - 0.55) / 0.45); pos.lerp(a, w); look.lerp(b, w); up.lerp(n, w).normalize(); }
        }
      }
      apply(); draw(adim, p.x, rc.over || rc.phase === 'geri' ? -1e9 : C.x - C.dist);
    }
    // Menü: kendi spermin tanıtım turunda, kamera önünde
    // yer: sahnenin menü panelinden kaçmak için ne kadar kaydığı [x, y], ekranın oranı olarak
    function drawMenu(rc, dt, yer = [0, 0.25]) {
      bolge(0, 0, W, H); C = kameralar[0]; kim = rc.player;
      T += dt; const p = rc.player, LAY = rc.track.lay; C.x = p.x; izDok(rc, dt); const wide = W > H, dar = smooth((p.x - LAY.forkA + 500) / 300) * smooth((LAY.forkB + 200 - p.x) / 300); C.spin += dt; // yol ayrımında kamera perdeye girmesin
      C.fov = 50; C.shake = 0; orbit(p, Math.PI + (Math.sin(C.spin * 0.35) * 0.4 - 0.62) * (1 - dar), (wide ? 165 : 190) * (H < 500 ? 1.15 : 1), 46, 20); apply([W * yer[0], H * yer[1]]); draw(dt, p.x, -1e9, true);
    }
    root.addEventListener('resize', resize); resize();
    return { cam, resize, beginRace, reskin, drawRace, drawMenu, fx, pace, kalite, izKur, get seviye() { return seviye; }, info: () => Object.assign({ quality, seviye }, gl.info.render, { geo: gl.info.memory.geometries, tex: gl.info.memory.textures }) };
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

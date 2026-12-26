// Yarış simülasyonu. DOM'a ve canvas'a dokunmaz; sabit adımla (1/60 sn) ilerler.
// Olan biten race.events dizisine yazılır; çizim, ses ve spiker oradan okur.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const { clamp, half, island, bend, lerp } = SP;

  const R = (SP.RADIUS = 17);
  const BASE = (SP.BASE = 550);
  const G = 1050; // havadayken aşağı çekiş
  const TURBO = (SP.TURBO = 1.1); // tek seferde en uzun turbo, saniye

  function makeRacer(def, i, slot) {
    return {
      i, id: def.id, name: def.name, nick: def.nick || def.name, chrom: def.chrom, color: def.color, acc: def.acc,
      isPlayer: !!def.isPlayer, oyuncu: def.isPlayer ? 1 : def.oyuncu || 0, auto: !def.isPlayer && !def.oyuncu, line: def.line || '', // oyuncu: 1, 2 ya da 0 (rakip)
      ai: { fav: def.fav || null, aggr: def.aggr ?? 0.4, skill: def.skill ?? 0.75, late: def.late || 0, think: 0, y: 0, boosting: false, fork: 0, slot: slot * 48 - 168 },
      k: { speed: def.speed ?? 1, turn: def.turn ?? 1 },
      maxEnergy: 100 * (def.energy ?? 1), energy: 60 * (def.energy ?? 1),
      x: -40 - (slot % 2) * 95, y: ((slot >> 1) - 1.5) * 84 + (slot % 2 ? 22 : -22), h: 0, vh: 0, slot,
      speed: 0, ang: 0, steer: 0, slide: 0, airT: 0, vx: 0, vy: 0, kx: 0, ky: 0, push: 0,
      boosting: false,
      hit: 0, slow: 0, inv: 0, shield: 0, turbo: 0, antib: 0, antibT: 0, goo: 0, sik: 0, draft: 0, isi: 0, soluk: 0, seri: 0, seriT: 0, sut: null,
      drill: null, progress: 0, place: 0, time: 0, rank: i + 1, heldBy: null,
      stats: { bumps: 0, boost: 0, hits: 0, powers: 0, atp: 0, near: 0, rams: 0, hurt: 0, acid: 0, grabbed: 0, goo: 0, sikis: 0, girdap: 0, supur: 0, suru: 0, antib: 0, lead: 0, last: 0, surf: 0, yuvar: 0, uyandi: 0, draft: 0, wall: 0, air: 0, passes: 0, wrongTube: 0, top: 0, worst: 1, seri: 0 },
      bumpCd: 0, supur: 0, supurT: 0, serit: null, gate: null, ramp: null, gap: null, airB: false,
    };
  }

  SP.createRace = function ({ seed = 1, diff = 'normal', harita = 'sakin', player, player2 = null, auto = false, countdown = 4.4, kural = '' }) {
    const rnd = SP.rng(seed);
    const track = SP.makeTrack(rnd, diff, harita);
    const insan = (p, o) => { const cls = SP.CLASSES[p.cls] || SP.CLASSES.dengeli; return Object.assign(o, { skill: 0.85, speed: cls.speed, turn: cls.turn, energy: cls.energy }, p); };
    const defs = [insan(player, { id: 'oyuncu', isPlayer: true }), ...(player2 ? [insan(player2, { id: 'oyuncu2', oyuncu: 2 })] : []), ...SP.renkAyir(SP.RIVALS.filter((_, i) => !player2 || i !== seed % SP.RIVALS.length), player2 ? [player.color, player2.color] : [player.color])]; // iki kişide bir rakip yerini verir
    const slots = rnd.shuffle(defs.map((_, i) => i));
    const race = {
      seed, diff, kural, harita: track.map.id, rnd, track, t: 0, count: countdown, phase: 'geri', events: [], shots: [], wave: null, waveT: 4, izler: [], // izler: kim kimi omuzladı, kim kime enzim attı (js/hikaye.js okur)
      racers: defs.map((d, i) => makeRacer(d, i, slots[i])), placed: 0, over: false, startPress: [null, null],
    };
    race.player = race.racers[0]; race.player2 = player2 ? race.racers[1] : null; kuralKoy(race);
    if (auto) race.player.auto = true;
    race.order = race.racers.slice();
    return race;
  };

  function kuralKoy({ kural, track: T, racers }) {
    if (kural === 'enzim' || kural === 'zar') for (const p of T.pickups) if (p.type === 'guc') p.kind = kural === 'zar' ? 'kalkan' : 'enzim';
    if (kural === 'akinti') for (const r of racers) r.k.speed *= 1.1;
    if (kural === 'ofke') for (const c of T.cells) { c.hiz *= 1.7; c.uyku = false; }
    if (kural === 'kramp') for (const g of T.gates) g.sp *= 1.4;
  }

  const BOZAR = new Set(['carpma', 'yapis', 'sikis', 'girdap', 'asit', 'antikor', 'yakala', 'vurus', 'top', 'gayzer']); // seriyi bozan olaylar
  const emit = (race, type, data) => { race.events.push(Object.assign({ type, t: race.t }, data)); if (data.r && BOZAR.has(type)) data.r.seri = data.r.seriT = 0; };
  // Seri: art arda kıl payı ve omuz, araya çarpma girmedikçe daha çok enerji verir
  function seri(r, enerji) {
    r.seri = r.seriT > 0 ? r.seri + 1 : 1; r.seriT = 5; r.stats.seri = Math.max(r.stats.seri, r.seri);
    r.energy = Math.min(r.maxEnergy, r.energy + enerji + Math.min(r.seri - 1, 4) * 3);
  }

  // ---- Zarar verme ----
  function guarded(race, r) {
    if (r.inv > 0) return true;
    if (r.shield > 0) { r.shield = Math.min(r.shield, 0.25); r.inv = 0.8; emit(race, 'savustur', { r }); return true; }
    return false;
  }

  // Darbe: sperm ne durur ne döner, bir an sendeleyip yoluna devam eder
  function stagger(race, r, by) {
    if (r.drill || r.place || guarded(race, r)) return false;
    r.hit = 0.45; r.slow = Math.max(r.slow, 0.6); r.speed *= 0.86; r.inv = 1.6; r.stats.hurt++;
    if (by) { by.stats.hits++; race.izler.push({ tip: 'enzim', by: by.i, r: r.i }); }
    return true;
  }

  // ---- Güçler: değdiğin an çalışır, saklanmaz ----
  function power(race, r, kind) {
    r.stats.powers++;
    if (kind === 'turbo') r.turbo = Math.max(r.turbo, 1.1);
    else if (kind === 'kalkan') r.shield = 5;
    else for (const vy of [-260, 0, 260]) race.shots.push({ x: r.x + 40, y: r.y, vy: vy + Math.sin(r.ang) * 300, life: 1.1, owner: r, lock: !vy });
    emit(race, 'guc', { r, kind });
  }

  // ---- Yapay zekâ ----
  function think(race, r) {
    const T = race.track, LAY = T.lay, a = r.ai, rnd = race.rnd;
    if (r.x > LAY.arena - 350) {
      // Yumurtanın çevresinde boş bir yer: kalabalıktan kaçar
      let score = 1e9; const want = a.slot;
      for (let y = -200; y <= 200; y += 40) {
        let s = Math.abs(y - want) + Math.abs(y - r.y) * 0.5;
        for (const o of race.racers) if (o !== r && o.x > r.x && Math.abs(o.y - y) < 40) s += 120;
        if (s < score) { score = s; a.y = y; }
      }
      a.danger = false;
      return;
    }
    if (!a.fork && r.x > LAY.forkA - 1100) a.fork = rnd.chance(0.5 + a.skill * 0.42) ? T.goodSide : -T.goodSide;
    if (r.x > LAY.forkB) a.fork = 0;

    const la = 210 + r.speed * 0.5, X = r.x + la;
    const w = (half(T, X) - R) * 0.94, isl = island(T, X), here = island(T, r.x);
    const side = Math.sign(r.y) || 1;
    let best = -1e9, bestY = r.y, bestDanger = 0;
    const near = (o, pad) => o.x > r.x - 20 && o.x < X + pad;
    const distTo = (yt, px, py) => { const t = clamp((px - r.x) / la, 0, 1); return Math.hypot(px - (r.x + la * t), py - (r.y + (yt - r.y) * t)); };

    // Hareketli engellerin, yanına varınca nerede olacağı
    const seen = [], hizi = Math.max(260, r.speed);
    for (const o of T.toplar) if (o.cd <= 0 && o.X > r.x - 20 && o.X < X + 260) { const q = SP.topAt(T, o, race.t + Math.max(0, o.X - r.x) / (hizi + (o.yol === 'kars' ? 190 : 0)), {}); if (q.H < 50) seen.push({ x: q.X, y: q.Y, r: o.r }); }
    for (const b of T.sutunlar) if (b.x > r.x - 20 && b.x < X + 80) seen.push({ x: b.x, y: b.y0 + (b.amp && Math.sin((race.t + (b.x - r.x) / hizi) * b.sp + b.ph) * b.amp), r: b.r - 4 });
    for (const g of T.girdaplar) if (g.x > r.x - 20 && g.x < X + 60) seen.push({ x: g.x, y: g.y, r: 42 });
    for (const g of T.gayzer) if (g.x > r.x - 20 && g.x < X + 40 && SP.gayzerAt(g, race.t + (g.x - r.x) / hizi) > 0.4) seen.push({ x: g.x, y: g.y, r: g.r });
    const yumusak = []; if (!r.boosting && r.turbo <= 0 && r.shield <= 0) for (const b of T.suru) { if (b.x > X + 40) break; if (b.cd <= 0 && b.x > r.x - 10) yumusak.push(b); }
    for (let i = 0; i <= 14; i++) {
      const off = -w + (2 * w * i) / 14;
      if (isl > 4 && Math.abs(off) < isl + R + 8) continue;
      if (here > 4 && Math.sign(off) !== side) continue;
      const yt = off;
      let s = -Math.abs(yt - r.y) * 0.17 - Math.abs(off) * 0.05, danger = 0;
      if (a.fork && here <= 4 && Math.sign(off) !== a.fork) s -= 220;
      for (const b of T.bubbles) if (b.cd <= 0 && near(b, 60)) { const d = distTo(yt, b.x, b.y ?? b.y0); if (d < b.r + 26) { danger += 90; } }
      for (const b of T.clouds) if (near(b, 60) && distTo(yt, b.x, b.y) < b.r) danger += 55;
      for (const b of T.cells) if (b.state !== 'hazim' && near(b, 110)) { const d = distTo(yt, b.x, b.y); if (d < b.r + 60) danger += 130 - d * 0.5; }
      for (const b of T.antibodies) if (b.cd <= 0 && near(b, 40) && distTo(yt, b.x, b.y) < 32) danger += 40;
      for (const b of seen) if (distTo(yt, b.x, b.y) < b.r + 30) danger += 85;
      for (const b of yumusak) if (distTo(yt, b.x, b.y) < 34) s -= 26 * a.skill; // sürü can yakmaz, yalnız yavaşlatır
      for (const g of T.gates) if (g.x > r.x - 10 && g.x < X + 170) {
        const gy = SP.gateY(T, g, race.t + (g.x - r.x) / 600);
        const t = Math.min(1, (g.x - r.x) / la), yy = r.y + (yt - r.y) * t;
        const miss = Math.abs(yy - gy) - (SP.gateHalf(g, race.t + (g.x - r.x) / 600) - 26);
        if (miss > 0) { s -= Math.min(150, miss * 1.3); if (miss > 12) danger += 25; }
      }
      s -= danger * lerp(0.35, 1.1, a.skill);
      for (const p of T.pickups) {
        if (p.x > X + 60) break;
        if (p.cd > 0 || !near(p, 40) || distTo(yt, p.x, p.y) > 30) continue;
        s += p.type === 'guc' ? 55 : 6 + 16 * (1 - r.energy / r.maxEnergy);
      }
      for (const p of T.pads) if (near(p, 40) && distTo(yt, p.x, p.y) < p.w) s += 45;
      for (const p of T.ramps) if (near(p, 40) && distTo(yt, p.x, p.y) < p.w) s += 30;
      s += SP.currentAt(T, X, yt) * 0.35;
      s += rnd.range(-1, 1) * (1 - a.skill) * 70;
      if (s > best) { best = s; bestY = yt; bestDanger = danger; }
    }
    a.y = bestY; a.danger = bestDanger > 60;
  }

  function aiControl(race, r, dt) {
    const a = r.ai, rnd = race.rnd, LAY = race.track.lay;
    if (a.late > 0) { a.late -= dt; return { ang: 0, idle: true }; }
    a.think -= dt;
    if (a.think <= 0) { think(race, r); a.think = rnd.range(0.1, 0.2) + (1 - a.skill) * 0.12; }
    const ahead = r.x > LAY.arena - 350 ? Math.max(80, LAY.eggX - LAY.eggR - r.x) : 140 + r.speed * 0.36;
    const ang = Math.atan2(a.y - r.y, ahead) - Math.atan2(r.slide, Math.max(150, r.speed)) * a.skill;
    // Kuyruk gücü: deposu dolunca basar, son düzlükte hepsini harcar.
    const late = r.x > LAY.arena - 1400;
    if (a.boosting) { if (r.energy < 8 || a.danger || r.soluk > 0) a.boosting = false; }
    else if (!a.danger && (r.energy > r.maxEnergy * (late ? 0.15 : 0.62)) && rnd.chance(dt * (late ? 5 : 1.1))) a.boosting = true;
    if (race.wave && race.wave.x < r.x && r.x - race.wave.x < 260 && r.energy > 15) a.boosting = true;
    return { ang, gas: true, boost: a.boosting };
  }

  // ---- Yumurta delme ----
  function drillStep(race, r, ctl, dt) {
    const d = r.drill, e = race.track.egg;
    let rate;
    if (r.auto) rate = SP.DIFFS[race.diff].drill * d.k;
    else { rate = ctl.boost ? 0.2 : 0.05; r.progress += (ctl.taps || 0) * 0.062; }
    r.progress += rate * dt;
    r.x = e.x + Math.cos(d.a) * (e.r + R - 4 - r.progress * 34);
    r.y = e.y + Math.sin(d.a) * (e.r + R - 4 - r.progress * 34);
    r.ang = Math.atan2(e.y - r.y, e.x - r.x);
    r.speed = 60; r.vx = r.vy = 0; r.h = 0;
    if (r.progress >= 1) finish(race, r);
  }
  // Biri girince zar sertleşir: yarış biter, ikinci ve üçüncü o andaki sırayla belli olur
  function finish(race, win) {
    const e = race.track.egg; e.owner = win; e.t = 0; win.progress = 1;
    ranking(race, 0);
    race.order.slice(0, 3).forEach((r, i) => { r.place = i + 1; r.time = race.t; });
    for (const r of race.racers) r.boosting = false;
    race.over = true; race.phase = 'bitti'; emit(race, 'dolle', { r: win, egg: e, place: 1 }); emit(race, 'bitti', {});
  }

  function moveRacer(race, r, ctl, dt) {
    const T = race.track, LAY = T.lay, arena = r.x > LAY.arena;
    for (const k of ['hit', 'slow', 'inv', 'shield', 'turbo', 'goo', 'sik', 'soluk', 'bumpCd'])
      if (r[k] > 0) r[k] = Math.max(0, r[k] - dt);
    if (r.antib > 0) {
      r.antibT -= dt * (r.boosting ? 3 : 1); // silkelenme
      if (r.antibT <= 0) { r.antib--; r.antibT = 2.2; }
    }

    const limit = arena ? 1.35 : 1;
    let want = clamp(ctl.ang, -limit, limit);
    const air = r.h > 1 || !!SP.gapAt(T, r.x), free = !ctl.idle;
    const turn = 6.6 * r.k.turn * (air ? 0.45 : 1) * dt;
    r.ang += clamp(want - r.ang, -turn, turn);
    r.steer += (clamp(want / 0.62, -1, 1) - r.steer) * Math.min(1, 9 * dt);

    // Turbo kısa solukludur: depoyu çabuk yer, basılı tutulsa da TURBO saniye sürer, sonra nefes ister
    r.boosting = free && !!ctl.boost && r.energy > 0.5 && r.soluk <= 0;
    r.seriT = Math.max(0, r.seriT - dt);
    if (r.boosting) { r.energy = Math.max(0, r.energy - 55 * dt); r.stats.boost += dt; r.isi += dt; if (r.isi >= TURBO) { r.isi = 0; r.soluk = 1.4; emit(race, 'soluk', { r }); } }
    else { r.energy = Math.min(r.maxEnergy, r.energy + 13 * dt); r.isi = Math.max(0, r.isi - dt * 0.8); }

    // Rüzgâraltı: hemen öndekinin kuyruk suyuna girmek hız ve enerji verir
    r.draft = 0;
    if (free) for (const o of race.racers) {
      const dx = o.x - r.x;
      if (o !== r && !o.place && dx > 55 && dx < 340 && Math.abs(o.y - r.y) < 32) { r.draft = 1; r.energy = Math.min(r.maxEnergy, r.energy + 11 * dt); r.stats.draft += dt; break; }
    }

    let target = BASE * T.map.hiz * r.k.speed;
    if (r.auto && !race.player.auto) {
      const D = SP.DIFFS[race.diff];
      const q = race.player2, hedef = q && Math.abs(q.x - r.x) < Math.abs(race.player.x - r.x) ? q : race.player, d = clamp((hedef.x - r.x) / 1500, -1, 1); // öndekiler bekler, arkadakiler yetişir; iki kişide en yakın oyuncuya bakarlar
      target *= (D.ai + d * D.band * (d > 0 ? 0.6 : 1)) * (T.map.rakip || 1);
    }
    if (race.player2 && r.oyuncu) { const o = r === race.player ? race.player2 : race.player; target *= 1 + clamp((o.x - r.x - 250) / 12000, 0, 0.08); } // yan yana oynarken geride kalan kopmasın
    if (r.boosting) target *= 1.45;
    if (r.turbo > 0) target = Math.max(target, BASE * T.map.hiz * 1.66);
    if (r.draft) target *= 1.1;
    if (r.slow > 0) target *= 0.72;
    if (r.sik > 0) target = Math.min(target, 315);
    target *= 1 - 0.11 * r.antib;
    if (arena) target = Math.min(target, BASE * 1.05);
    if (!ctl.gas && !r.boosting && r.turbo <= 0) target = 0;
    if (ctl.brake) target = 0;
    if (!free) target = 0;
    const acc = target > r.speed ? (r.turbo > 0 || r.boosting ? 3.4 : 2.3) : r.sik > 0 ? 11 : ctl.brake ? 3.2 : !ctl.gas && free ? 0.9 : 3.4;
    r.speed += (target - r.speed) * Math.min(1, acc * dt);
    if (r.speed > r.stats.top) r.stats.top = r.speed;

    r.push *= Math.exp(-1.5 * dt);
    const damp = Math.exp(-4.2 * dt); r.kx *= damp; r.ky *= damp;
    const cur = SP.currentAt(T, r.x, r.y);
    // Virajda dışa savrulma ve oluk duvarından aşağı kayma
    const w0 = half(T, r.x), flat = w0 * T.flatAt(r.x), climb = (Math.max(0, Math.abs(r.y) - flat) / (w0 - flat)) * Math.min(1, T.curlAt(r.x));
    const out = -bend(T, r.x) * r.speed * r.speed * 0.1 * (air ? 0.4 : 1), down = -Math.sign(r.y) * climb * 130;
    if (climb > 0.12 && !air) r.stats.wall += dt;
    r.slide += (out + down - r.slide) * Math.min(1, 6 * dt);
    r.vx = r.speed * Math.cos(r.ang * 0.8) + r.push + cur + r.kx;
    r.vy = r.speed * Math.sin(r.ang) * 0.92 + r.slide + r.ky;
    if (!r.auto) { // oyuncuya kenar tamponu: duvara ve adaya yaklaştıkça yana kayma yumuşar
      const s = Math.sign(r.vy), isl0 = island(T, r.x), room = isl0 > 0 && r.y * s < 0 ? Math.abs(r.y) - isl0 - R : w0 - R - r.y * s;
      r.vy *= clamp(room / 48, 0.38, 1);
    }
    r.x += r.vx * dt; r.y += r.vy * dt;
    if (cur < 0) r.stats.wrongTube += dt;

    // Kıvrım, çukur, yerçekimi
    const rp = T.ramps.find((p) => r.x > p.x && r.x < p.x + p.len && Math.abs(r.y - p.y) < p.w + 8), gap = SP.gapAt(T, r.x);
    for (const p of T.ramps) { const q = (r.x - p.x) / p.len - 1; if (q > 0 && q < 0.42 && Math.abs(r.y - p.y) < p.w + 8) r.h = Math.max(r.h, p.top * (1 - SP.smooth(q / 0.42))); } // sırtın arka yüzü de katıdır
    if (rp && r.vh <= 0 && r.h < rp.top + 6) { r.h = Math.max(r.h, ((r.x - rp.x) / rp.len) * rp.top); r.ramp = rp; }
    else {
      if (r.ramp) { r.vh = 350; r.ramp = null; emit(race, 'havalan', { r }); }
      if (gap && r.gap !== gap) { r.gap = gap; r.vh = Math.max(r.vh, clamp(110 + (r.speed - 380) * 0.75, 110, 340)); r.airB = true; emit(race, 'havalan', { r, big: true }); }
      if (r.h > 0 || r.vh > 0) {
        r.vh -= G * (r.airB ? 0.45 : 1) * dt; r.h += r.vh * dt;
        if (r.h <= 0) { r.h = 0; r.vh = 0; r.airB = false; if (r.airT > 0.35) emit(race, 'in', { r }); }
      }
    }
    if (r.h > 1 || gap) { r.airT += dt; r.stats.air += dt; } else r.airT = 0;

    const serit = free && r.h < 12 ? T.pads.find((p) => r.x > p.x - p.len / 2 && r.x < p.x + p.len / 2 && Math.abs(r.y - p.y) < p.w + 10) || null : null;
    if (serit) { if (r.serit !== serit) emit(race, 'serit', { r }); r.turbo = Math.max(r.turbo, 0.5); } r.serit = serit;

    // Duvarlar
    const w = half(T, r.x) - R, isl = island(T, r.x);
    let hit = 0;
    if (r.y > w) { r.y = w; hit = -1; } else if (r.y < -w) { r.y = -w; hit = 1; }
    if (isl > 0 && Math.abs(r.y) < isl + R) { const sd = Math.sign(r.y) || (r.i % 2 ? 1 : -1); r.y = sd * (isl + R); hit = sd; }
    if (hit) {
      if (r.vy * hit < -110 && r.bumpCd <= 0) {
        r.bumpCd = 0.8; r.speed *= 0.94; r.ky = hit * 90; r.stats.bumps++;
        emit(race, 'carpma', { r });
      }
      r.slide *= 0.5; if (r.ang * hit < 0) r.ang *= Math.exp(-7 * dt); // duvar boyunca kayar
    }
    // Yumurtanın çekimi: yandan geçip giden olmasın
    if (r.x > LAY.eggX - 900 && Math.abs(r.y) > LAY.eggR * 0.6) r.y -= Math.sign(r.y) * Math.min(420, (Math.abs(r.y) - LAY.eggR * 0.6) * 4) * dt;
    if (r.x > LAY.end) { r.x = LAY.end; r.kx = -760; }
  }

  function shove(race, by, r, dir) {
    if (r.drill || r.shield > 0 || r.bumpCd > 0) return;
    r.ky += dir * (race.kural === 'omuz' ? 640 : 330); r.slow = Math.max(r.slow, 0.35); r.bumpCd = 0.7; by.stats.rams++; seri(by, 10);
    race.izler.push({ tip: 'omuz', by: by.i, r: r.i }); emit(race, 'omuz', { r, by, n: by.seri });
  }
  // Kıl payı: engelin dibinden geçene enerji ve küçük bir itiş
  function graze(race, r, b, reach, px) {
    if (b.x > px && b.x <= r.x && r.h < 30 && r.inv <= 0 && r.shield <= 0 && r.speed > BASE * 0.7 && Math.abs((b.y ?? b.y0) - r.y) < reach) { r.stats.near++; seri(r, 9); r.push += 110; emit(race, 'kilpayi', { r, n: r.seri }); }
  }

  // Mukus perdesi ve kas kapağı: kolları katıdır ama çarpan durmaz, kol boyunca boşluğa kayar.
  // Yoldan alınan turbo ve kalkan perdeyi yırtar, kası iki yana iter.
  const SEP = {};
  // Tuşa basarak yarmak depodan yer; yoldan alınan güç ve zar bedava
  function depodan(r, g) { if (r.yaran === g) return; r.yaran = g; if (r.turbo <= 0 && r.shield <= 0) r.energy = Math.max(0, r.energy - 22); }
  function kapi(race, r, g, dt) {
    const T = race.track, t = race.t, perde = g.kind === 'perde', c = SP.gateSep(T, g, r.x, r.y, t, SEP), rad = g.kal + 12, guclu = r.turbo > 0 || r.shield > 0 || (perde && r.boosting); // turbo tuşu perdeyi yırtar ama kası açmaya yetmez
    if (c.q > 0 && c.d < -rad) return;
    // Kapanmış kasın ağzı: gövdeye yapışıp sıkar, sperm yavaşlayarak ama durmadan geçer
    if (g.kind === 'kapak' && !guclu) {
      const X = r.x - g.x, dar = SP.gateHalf(g, t) - g.it;
      if (dar < 30 && X > -78 && X < 62 && Math.abs(r.y - SP.gateY(T, g, t)) < 70) {
        g.it = Math.max(g.it, Math.min(25 - dar, g.it + 420 * dt)); g.tut = 0.08; r.sik = 0.1;
        if (r.sikGate !== g) { r.sikGate = g; r.gate = g; r.stats.sikis++; r.energy = Math.max(0, r.energy - 15); r.slow = Math.max(r.slow, 0.8); r.hit = Math.max(r.hit, 0.4); emit(race, 'sikis', { r }); }
        SP.gateSep(T, g, r.x, r.y, t, SEP);
      }
    }
    if (!perde && guclu && c.d < 170) {
      const ek = Math.abs(r.y - SP.gateY(T, g, t)) + rad + 14 - SP.gateHalf(g, t) - g.pay; g.tut = 0.6;
      if (ek > 0) { g.it += Math.min(2800 * dt, ek); SP.gateSep(T, g, r.x, r.y, t, SEP); }
    }
    const giren = rad - c.d; if (giren <= 0) return;
    if (perde) {
      if (g.holes.some((h) => Math.abs(h - r.y) < 40)) return;
      if (guclu) { g.holes.push(r.y); r.speed *= 0.95; depodan(r, g); emit(race, 'eri', { x: r.x + 20, y: r.y, r }); return; }
    }
    r.x += c.nx * giren; r.y += c.ny * giren;
    if (c.q > 0) {
      const eksik = r.speed * 0.94 - (r.vx * c.tx + r.vy * c.ty); if (eksik > 0) { r.x += c.tx * eksik * dt; r.y += c.ty * eksik * dt; }
      if (r.ky * c.s > 0) r.ky = 0;
      r.slide *= 0.5; if (r.ang * c.s > 0) r.ang *= Math.exp(-7 * dt);
    }
    g.deg = t; g.degY = r.y; if (perde) r.goo = 0.5; // çizim: kol esner, gövdeye mukus bulaşır
    if (r.gate !== g) { r.gate = g; r.speed *= 0.95; r.stats[perde ? 'goo' : 'bumps']++; emit(race, perde ? 'yapis' : 'carpma', { r }); }
  }

  // Doku sütunu katıdır: çarpan çevresinden dolanır. Duvarla arası dar olan yana değil, öbür yana
  function direk(race, r, b, dt) {
    const rad = b.r + R - 3, dx = r.x - b.x, dy = r.y - b.y, d = Math.hypot(dx, dy) || 1; if (d >= rad) return;
    let s = Math.sign(dy) || (r.i % 2 ? 1 : -1); if (half(race.track, b.x) - s * b.y - b.r < 2 * R + 2) s = -s;
    const px = dx / d, py = dy / d, tx = s * py, ty = -s * px; r.x = b.x + px * rad; r.y = b.y + py * rad;
    const eksik = r.speed * 0.94 - (r.vx * tx + r.vy * ty); if (eksik > 0) { r.x += tx * eksik * dt; r.y += ty * eksik * dt; }
    if (r.ky * s < 0) r.ky = 0; r.slide *= 0.5; if (r.ang * s < 0) r.ang *= Math.exp(-9 * dt);
    b.deg = race.t;
    if (r.sut !== b) { r.sut = b; if (dx < 0 && Math.abs(dy) < rad * 0.85) { r.speed *= 0.86; r.slow = Math.max(r.slow, 0.3); r.stats.bumps++; emit(race, 'carpma', { r }); } }
  }

  // Akyuvar yumuşaktır: dokunulmaz sperm içinden geçmez, onu yana iter; kenara sıkışırsa kendisi kayar
  function it(T, b, r) {
    const rad = b.r + R - 6, dx = b.x - r.x; if (r.h > 60 || Math.abs(dx) >= rad || Math.abs(b.y - r.y) >= rad) return;
    const yan = Math.sqrt(rad * rad - dx * dx), o = yan - Math.abs(b.y - r.y); if (o <= 0) return;
    const s = Math.sign(b.y - r.y) || 1, w = half(T, b.x) - b.r, isl = island(T, b.x), y = r.y + s * yan;
    b.y = clamp(y, -w, w); if (isl > 0) { const q = Math.sign(b.hy) || 1; if (b.y * q < isl + b.r) b.y = q * (isl + b.r); }
    r.y -= s * Math.abs(y - b.y);
  }

  function collide(race, dt) {
    const T = race.track, L = race.racers;
    for (let i = 0; i < L.length; i++) {
      const a = L[i];
      if (a.place) continue;
      for (let j = i + 1; j < L.length; j++) {
        const b = L[j];
        if (b.place) continue;
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        if (d >= R * 2 || Math.abs(a.h - b.h) > 34) continue;
        const nx = dx / d, ny = dy / d, o = (R * 2 - d) / 2;
        const ma = a.drill ? 0 : b.drill ? 2 : 1, mb = b.drill ? 0 : a.drill ? 2 : 1;
        a.x -= nx * o * ma; a.y -= ny * o * ma; b.x += nx * o * mb; b.y += ny * o * mb;
        // Omuz: hızla gelen ötekini yana savurur ve enerji kazanır
        const rush = (r) => r.boosting || r.turbo > 0;
        if (rush(a) && !rush(b)) shove(race, a, b, Math.sign(ny || 1)); else if (rush(b) && !rush(a)) shove(race, b, a, -Math.sign(ny || 1));
      }
    }

    for (const r of L) {
      if (r.place) continue;
      if (!r.drill) {
        const e = T.egg, dx = r.x - e.x, dy = r.y - e.y;
        if (Math.hypot(dx, dy) < e.r + R) { r.drill = { a: Math.atan2(dy, dx), k: race.rnd.range(0.88, 1.14) }; r.turbo = r.shield = 0; emit(race, 'delme', { r }); }
      }
      if (r.drill) continue;

      for (const p of T.pickups) {
        if (p.x < r.x - 60) continue;
        if (p.x > r.x + 60) break;
        if (p.cd > 0 || Math.hypot(r.x - p.x, r.y - p.y) > R + p.r + 4 || Math.abs(r.h - p.h) > 44) continue;
        emit(race, 'topla', { r, kind: p.type, power: p.kind, x: p.x, y: p.y, h: p.h + 24 });
        if (p.type === 'guc') { power(race, r, p.kind); p.cd = 0.9; } else { r.energy = Math.min(r.maxEnergy, r.energy + (race.kural === 'simsek' ? 18 : 9)); r.stats.atp++; p.cd = 1.1; }
      }

      const px = r.x - Math.max(0, r.vx) * dt;
      const low = r.h < 30; // havadayken yerdekiler dokunamaz
      for (const b of T.bubbles) if (low && b.cd <= 0 && Math.abs(b.x - r.x) < 70 && Math.hypot(b.x - r.x, b.y - r.y) < b.r + R - 5) {
        b.cd = 5; emit(race, 'patla', { x: b.x, y: b.y, r2: b.r });
        if (!guarded(race, r)) { r.slow = 0.6; r.hit = 0.35; r.energy = Math.max(0, r.energy - 12); r.inv = 0.5; r.stats.acid++; emit(race, 'asit', { r }); }
      }
      for (const b of T.clouds) if (low && Math.hypot(b.x - r.x, b.y - r.y) < b.r && r.shield <= 0) { r.slow = Math.max(r.slow, 0.12); r.energy = Math.max(0, r.energy - 12 * dt); }
      for (const g of T.gates) if (r.x > g.x - 640 && r.x < g.x + 80) kapi(race, r, g, dt);
      for (const b of T.sutunlar) if (Math.abs(b.x - r.x) < 70 && Math.abs(b.y - r.y) < 70) direk(race, r, b, dt);
      for (const g of T.girdaplar) if (low && r.inv <= 0 && r.shield <= 0 && Math.abs(g.x - r.x) < g.r) {
        const dy = g.y - r.y, d = Math.hypot(g.x - r.x, dy); if (d >= g.r) continue;
        r.y += Math.sign(dy) * Math.min(Math.abs(dy), 270 * Math.sqrt(1 - d / g.r) * dt);
        if (d < 40) { r.inv = 1.1; r.hit = 0.45; r.slow = Math.max(r.slow, 0.9); r.speed *= 0.84; r.energy = Math.max(0, r.energy - 18); r.stats.girdap++; r.stats.hurt++; emit(race, 'girdap', { r }); }
      }
      for (const b of T.antibodies) if (low && b.cd <= 0 && Math.abs(b.x - r.x) < 40 && Math.hypot(b.x - r.x, b.y - r.y) < R + 13) {
        b.cd = 6;
        if (!guarded(race, r) && r.antib < 3) { r.antib++; r.antibT = 3; r.stats.antib++; emit(race, 'antikor', { r }); }
      }
      // Haritanın kendi engeli: çarpan sendeler, engel havaya fırlar
      for (const o of T.toplar) {
        if (o.cd > 0 || Math.abs(o.X - r.x) > 90 || Math.abs(r.h - o.H) > 46 || Math.hypot(o.X - r.x, o.Y - r.y) > o.r + R - 5) continue;
        o.cd = 4; const s = Math.sign(r.y - o.Y) || 1; if (stagger(race, r)) { r.ky += s * 130; r.stats.yuvar++; }
        emit(race, 'top', { r, x: o.X, y: o.Y });
      }
      // Yorgun sürü: hızlı gelen savurup enerji kazanır, yavaş gelen aralarında oyalanır
      if (r.supurT > 0) r.supurT -= dt; else r.supur = 0;
      const dalis = r.boosting || r.turbo > 0 || r.shield > 0, genis = R + (dalis ? 26 : 12); // dalarken önündeki su da iter
      if (low) for (const b of T.suru) {
        if (b.x < r.x - 45) continue; if (b.x > r.x + 45) break; if (b.cd > 0 || Math.hypot(b.x - r.x, b.y - r.y) > genis) continue;
        b.cd = 6; b.yon = Math.sign(b.y - r.y) || (b.ph > 3 ? 1 : -1); b.hiz = r.speed;
        if (dalis) { r.supur++; r.supurT = 0.9; r.stats.supur++; r.energy = Math.min(r.maxEnergy, r.energy + 4); emit(race, 'supur', { r, x: b.x, y: b.y, n: r.supur }); }
        else { r.slow = Math.max(r.slow, 0.22); r.speed *= 0.95; r.ky -= b.yon * 45; r.stats.suru++; emit(race, 'tosla', { r, x: b.x, y: b.y }); }
      }
      // Fışkıran delik: üstünden geçeni havaya atar
      for (const g of T.gayzer) if (g.on && r.h < 26 && Math.abs(g.x - r.x) < 70 && Math.hypot(g.x - r.x, g.y - r.y) < g.r + 6 && r.x > 0 && !guarded(race, r)) {
        r.vh = 330; r.h = Math.max(r.h, 2); r.push += 90; r.hit = 0.35; r.slow = Math.max(r.slow, 0.45); r.energy = Math.max(0, r.energy - 10); r.inv = 1.2; r.stats.acid++; emit(race, 'gayzer', { r });
      }
      for (const b of T.bubbles) if (b.cd <= 0) graze(race, r, b, b.r + R + 24, px);
      for (const b of T.cells) if (b.state !== 'hazim') graze(race, r, b, b.r + R + 34, px);
      for (const b of T.sutunlar) if (r.sut !== b) graze(race, r, b, b.r + R + 16, px);
      for (const b of T.antibodies) if (b.cd <= 0) graze(race, r, b, R + 34, px);
      for (const o of T.toplar) if (o.cd <= 0 && o.H < 60) graze(race, r, { x: o.X, y: o.Y }, o.r + R + 26, px);
    }
  }

  function hazards(race, dt) {
    const T = race.track, t = race.t, L = race.racers;
    for (const b of T.bubbles) { b.y = b.y0 + Math.sin(t * b.sp + b.ph) * b.amp; if (b.cd > 0) b.cd -= dt; }
    for (const p of T.pickups) if (p.cd > 0) p.cd -= dt;
    for (const b of T.antibodies) { if (b.cd > 0) b.cd -= dt; }
    for (const b of T.suru) { if (b.cd > 0) b.cd -= dt; else b.y = b.y0 + Math.sin(t * b.sp + b.ph) * b.amp; }
    T.egg.t += dt;
    for (const b of T.sutunlar) if (b.amp) b.y = b.y0 + Math.sin(t * b.sp + b.ph) * b.amp;
    for (const o of T.toplar) { if (o.cd > 0) o.cd = Math.max(0, o.cd - dt); SP.topAt(T, o, t); }
    for (const g of T.gayzer) g.on = SP.gayzerAt(g, t) >= 1;
    for (const g of T.gates) if (g.tut > 0) g.tut -= dt; else if (g.it > 0) g.it = Math.max(0, g.it - 240 * dt); // itilen kas biraz bekleyip kapanır

    for (const b of T.cells) {
      b.t += dt;
      if (b.state === 'hazim') {
        b.y = clamp(b.y + b.vy * dt, b.r - half(T, b.x), half(T, b.x) - b.r); b.vy *= Math.exp(-3 * dt); // çarpışmada yana sekti
        for (const r of L) if (!r.place && !r.drill) it(T, b, r);
        if (b.t > 3.6) { b.state = 'devriye'; b.t = 0; }
        continue;
      }
      if (b.uyku) { const kim = L.find((r) => !r.place && (r.boosting || r.turbo > 0) && Math.hypot(r.x - b.x, r.y - b.y) < 250); if (kim) { b.uyku = false; b.t = 0; kim.stats.uyandi++; emit(race, 'uyandi', { r: kim, x: b.x, y: b.y }); } }
      let prey = null, dist = b.uyku ? 0 : 460;
      for (const r of L) {
        if (r.place || r.h > 60) continue;
        if (r.inv > 0 || r.shield > 0) { it(T, b, r); continue; }
        const d = Math.hypot(r.x - b.x, r.y - b.y);
        if (d < b.r + R - 6) {
          b.uyku = false;
          const s = Math.sign(b.y - r.y) || 1; b.state = 'hazim'; b.t = 0; b.vy = s * 900; prey = null;
          r.hit = 0.6; r.slow = Math.max(r.slow, 0.9); r.speed *= 0.72; r.ky = -s * 150; r.inv = 2.4; r.stats.grabbed++; r.stats.hurt++;
          emit(race, 'yakala', { r }); break;
        }
        // Yanından geçip gideni kovalamaz
        if (d < dist && r.x < b.x + 60) { dist = d; prey = r; }
      }
      if (b.state === 'hazim') continue;
      if (prey && !b.prey) emit(race, 'dur', { x: b.x, y: b.y, r: prey });
      b.prey = prey;
      if (b.uyku) continue; // yerinde horlar
      const tx = prey ? Math.max(b.hx - 120, prey.x + 120) : b.hx + Math.cos(b.ph + b.t * 0.5) * 60, ty = prey ? prey.y : b.hy + Math.sin(b.ph + b.t * 0.7) * 110;
      const d = Math.hypot(tx - b.x, ty - b.y) || 1, sp = (prey ? 170 : 60) * b.hiz;
      b.vx += ((tx - b.x) / d * sp - b.vx) * 3 * dt; b.vy += ((ty - b.y) / d * sp - b.vy) * 3 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt;
      const w = half(T, b.x) - b.r, isl = island(T, b.x);
      b.y = clamp(b.y, -w, w);
      if (isl > 0) { const s = Math.sign(b.hy) || 1; if (b.y * s < isl + b.r) b.y = s * (isl + b.r); }
    }

    // Kasılma dalgası: arkadan gelir, herkesi iter; kuyruk gücüyle binen daha çok kazanır
    const Z = T.dalga, inZone = L.some((r) => !r.place && r.x > Z.x0 && r.x < Z.x1 - 300);
    if (race.wave) {
      const x0 = race.wave.x; race.wave.x += 1700 * dt;
      for (const r of L) if (!r.place && !race.wave.hit.has(r) && r.x > x0 - 60 && r.x <= race.wave.x) {
        race.wave.hit.add(r);
        r.push += r.boosting ? 560 : 320;
        if (r.boosting) r.stats.surf++;
        emit(race, 'dalga', { r, surf: r.boosting });
      }
      if (race.wave.x > Z.x1 + 200) race.wave = null;
    } else if (inZone) {
      const before = race.waveT; race.waveT -= dt;
      if (before > 1.6 && race.waveT <= 1.6) emit(race, 'dalgaUyari', {});
      if (race.waveT <= 0) { const tail = Math.min(...L.filter((r) => !r.place && r.x > Z.x0).map((r) => r.x)); race.wave = { x: Math.max(Z.x0 - 200, tail - 900), hit: new Set() }; race.waveT = Z.sure; }
    }

    for (const s of race.shots) {
      s.life -= dt; s.x += 1500 * dt;
      let tgt = null, bd = 1100;
      for (const r of L) if (r !== s.owner && !r.place && !r.drill && r.x > s.x - 10 && r.x - s.x < bd) { bd = r.x - s.x; tgt = r; }
      if (tgt && s.lock) s.vy += clamp((tgt.y - s.y) * 6 - s.vy, -1500 * dt, 1500 * dt);
      else s.vy *= Math.exp(-2 * dt);
      s.y += s.vy * dt;
      const w = half(T, s.x) - 8, isl = island(T, s.x);
      if (Math.abs(s.y) > w || (isl > 0 && Math.abs(s.y) < isl)) { s.life = 0; emit(race, 'patla', { x: s.x, y: s.y, r2: 20 }); continue; }
      for (const r of L) if (r !== s.owner && !r.place && !r.drill && Math.hypot(r.x - s.x, r.y - s.y) < R + 18) {
        s.life = 0; if (stagger(race, r, s.owner)) emit(race, 'vurus', { r, by: s.owner }); break;
      }
      for (const g of T.gates) if (Math.abs(SP.gateX(T, g, s.y, t) - s.x) < 24 && Math.abs(s.y - SP.gateY(T, g, t)) > SP.gateHalf(g, t)) {
        if (g.kind !== 'perde') { g.it = Math.max(g.it, 70); g.tut = 0.6; s.life = 0; emit(race, 'patla', { x: s.x, y: s.y, r2: 20 }); } // kas irkilir, açılır
        else if (!g.holes.some((h) => Math.abs(h - s.y) < 30)) { g.holes.push(s.y); emit(race, 'eri', { x: s.x, y: s.y }); }
      }
      for (const b of T.bubbles) if (b.cd <= 0 && Math.hypot(b.x - s.x, b.y - s.y) < b.r + 10) { b.cd = 6; emit(race, 'patla', { x: b.x, y: b.y, r2: b.r }); }
      for (const b of T.cells) if (b.state !== 'hazim' && Math.hypot(b.x - s.x, b.y - s.y) < b.r + 10) { b.state = 'hazim'; b.t = 0; b.vy = 0; s.life = 0; emit(race, 'patla', { x: b.x, y: b.y, r2: b.r }); }
      for (const o of T.toplar) if (o.cd <= 0 && Math.hypot(o.X - s.x, o.Y - s.y) < o.r + 12) { o.cd = 4; s.life = 0; emit(race, 'top', { r: null, x: o.X, y: o.Y }); }
      for (const b of T.antibodies) if (b.cd <= 0 && Math.abs(b.x - s.x) < 40 && Math.abs(b.y - s.y) < 34) { b.cd = 6; emit(race, 'patla', { x: b.x, y: b.y, r2: 14 }); }
    }
    race.shots = race.shots.filter((s) => s.life > 0);
  }

  function ranking(race, dt) {
    const key = (r) => (r.place ? 1e7 - r.place : r.drill ? 1e6 + r.progress * 1e4 : r.x);
    const order = race.racers.slice().sort((a, b) => key(b) - key(a));
    order.forEach((r, i) => {
      const rank = i + 1;
      if (rank !== r.rank) {
        if (rank < r.rank && race.t > 2 && !r.place) { r.stats.passes++; emit(race, rank === 1 ? 'lider' : 'gecis', { r, rank }); }
        r.rank = rank;
      }
      if (!r.place && race.t > 3) {
        if (rank === 1) r.stats.lead += dt;
        if (rank === order.length) r.stats.last += dt;
        if (rank > r.stats.worst) r.stats.worst = rank;
      }
    });
    race.order = order;
  }

  SP._ai = aiControl; // denge testlerinde oyuncunun yerine geçer

  // Çizimin kareler arasında yumuşak geçmesi için adımdan önceki yer
  SP.onceki = (race) => { for (const r of race.racers) { const o = (r.once = r.once || {}); o.x = r.x; o.y = r.y; o.h = r.h; o.a = r.ang; } };

  // input: { ang, gas, brake, boost, taps, launch }; input2: ikinci oyuncununki
  SP.stepRace = function (race, input, dt, input2) {
    const insanlar = race.player2 ? [[race.player, input], [race.player2, input2 || input]] : [[race.player, input]];
    if (race.phase === 'geri') {
      const before = Math.ceil(race.count); race.count -= dt;
      if (Math.ceil(race.count) !== before && race.count > 0 && race.count <= 3) emit(race, 'say', { n: Math.ceil(race.count) });
      // Gaza tam zamanında basan roket gibi çıkar, biraz erken basanın kuyruğu dolanır
      insanlar.forEach(([, g], i) => { const press = g.launch ?? g.boost; if (!press) race.startPress[i] = null; else if (race.startPress[i] === null) race.startPress[i] = race.count; });
      if (race.count <= 0) {
        race.phase = 'yaris'; emit(race, 'basla', {});
        insanlar.forEach(([p], i) => {
          const b = race.startPress[i]; if (p.auto || b === null) return;
          if (b < 0.6) { p.turbo = 1.1; emit(race, 'roket', { r: p }); }
          else if (b < 1.6) { p.slow = 0.8; emit(race, 'erken', { r: p }); }
        });
        for (const r of race.racers) if (r.auto && !r.ai.late && race.rnd.chance(r.ai.skill * 0.35)) r.turbo = 0.7;
      }
      return;
    }
    if (race.phase !== 'yaris') return;
    race.t += dt;
    hazards(race, dt);
    for (const r of race.racers) {
      const ctl = r.auto ? aiControl(race, r, dt) : r === race.player2 ? input2 || input : input;
      if (r.drill) { drillStep(race, r, ctl, dt); if (race.over) break; }
      else moveRacer(race, r, ctl, dt);
    }
    collide(race, dt);
    ranking(race, dt);
  };

  // Biyolojik sayaç: 250 milyondan bir avuç kahramana
  SP.aliveAt = function (T, x) {
    const [z1, z2, z3, z4] = T.map.z, ALIVE = [[0, 250e6], [z1, 40e6], [z2 - 700, 900e3], [z3 - 300, 9000], [T.lay.forkB, 600], [z4, 60], [z4 + 1200, 8]];
    if (x <= 0) return ALIVE[0][1];
    for (let i = 1; i < ALIVE.length; i++) if (x < ALIVE[i][0]) {
      const [xa, va] = ALIVE[i - 1], [xb, vb] = ALIVE[i];
      return Math.round(Math.exp(lerp(Math.log(va), Math.log(vb), (x - xa) / (xb - xa))));
    }
    return 8;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

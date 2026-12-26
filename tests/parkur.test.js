// Parkur üretimi: şekil, duvarlar, rastgele dizilen engeller
const test = require('node:test');
const assert = require('node:assert');
const { SP, run, ENGEL } = require('./yukle.js');

test('yarışçılar hiçbir an duvarın dışında kalmaz', () => {
  for (const harita of SP.MAP_IDS) {
    const race = SP.createRace({ seed: 21, harita, player: { name: 'A' }, auto: true });
    for (let i = 0; i < 60 * 120 && !race.over; i++) {
      SP.stepRace(race, { ang: 0 }, 1 / 60);
      race.events.length = 0;
      for (const r of race.racers) if (!r.place && !r.drill && r.x > 0) {
        assert.ok(Math.abs(r.y) < SP.half(race.track, r.x) + 25, `${harita}, ${r.name} dışarıda: x=${r.x | 0} y=${r.y | 0}`);
        assert.ok(r.h >= 0 && r.h < 400, `${harita}, ${r.name} yükseklik ${r.h}`);
      }
    }
  }
});

test('kanal kendi üstünden geçmez, hiçbir yerde ters dönmez, atlamaları tamdır', () => {
  for (const harita of SP.MAP_IDS) for (let seed = 1; seed <= 4; seed++) {
    const T = SP.makeTrack(SP.rng(seed * 7), 'normal', harita), pts = [];
    assert.equal(T.jumps.length, 2 + T.map.atla.length, harita);
    for (let x = -600; x < T.lay.eggX + 200; x += 100) {
      const q = SP.surface(T, x, 0, 0), dot = q.f[0] * q.n[0] + q.f[1] * q.n[1] + q.f[2] * q.n[2];
      assert.ok(q.p.every(Number.isFinite) && Math.abs(dot) < 0.05, 'çerçeve bozuk: ' + x);
      assert.ok(q.n[1] > 0.85, `yol fazla yatık: ${x}`);
      pts.push(q.p);
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 14; j < pts.length; j++)
      assert.ok(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2]) > 900, `${harita} ${seed}: ${i} ile ${j} çok yakın`);
  }
});

test('engeller her yarışta baştan dizilir, aynı tohumda aynı kalır', () => {
  const dizi = (seed, harita) => { const T = SP.makeTrack(SP.rng(seed), 'normal', harita); return ENGEL.map((k) => k + ':' + T[k].map((o) => Math.round(o.x)).join(',')).join(' '); };
  for (const harita of SP.MAP_IDS) {
    const seen = new Set(), turler = new Set();
    for (let seed = 1; seed <= 12; seed++) { seen.add(dizi(seed, harita)); turler.add(JSON.stringify(SP.makeTrack(SP.rng(seed), 'normal', harita).turler)); }
    assert.equal(seen.size, 12, harita); assert.ok(turler.size > 8, `${harita}: ${turler.size} ayrı engel karışımı`);
    assert.equal(dizi(5, harita), dizi(5, harita));
  }
});

test('duran engellerin arasından hep bir yol geçer', () => {
  for (const harita of SP.MAP_IDS) for (let seed = 1; seed <= 10; seed++) {
    const T = SP.makeTrack(SP.rng(seed * 7), 'zor', harita), ys = Array.from({ length: 106 }, (_, i) => -420 + i * 8);
    const st = [...T.bubbles.map((b) => ({ x: b.x, y: b.y0, r: b.r + 12 })), ...T.antibodies.map((b) => ({ x: b.x, y: b.y, r: 28 })), ...T.sutunlar.filter((b) => !b.amp).map((b) => ({ x: b.x, y: b.y0, r: b.r + 15 }))];
    let ok = ys.map((y) => Math.abs(y) < 100); // ok[i]: bu noktaya bir yoldan varılabiliyor
    for (let x = 200; x < T.lay.arena; x += 16) {
      const w = SP.half(T, x) - 17, isl = SP.island(T, x), near = st.filter((b) => Math.abs(b.x - x) < b.r);
      ok = ys.map((y, i) => Math.abs(y) <= w && !(isl > 0 && Math.abs(y) < isl + 17) && !near.some((b) => Math.hypot(b.x - x, b.y - y) < b.r) && (ok[i] || ok[i - 1] || ok[i + 1] || false));
      assert.ok(ok.some(Boolean), `${harita} ${seed}: x=${x} kapalı`);
    }
  }
});

test('kapanan kas, çapraz kas ve sütun ya da girdap her yarışta çıkar', () => {
  for (const harita of SP.MAP_IDS) for (let s = 1; s <= 25; s++) { const T = SP.makeTrack(SP.rng(s * 17), 'normal', harita), ad = `${harita} ${s}`; assert.ok(T.gates.some((g) => g.kind === 'kapak'), ad + ': kas yok'); assert.ok(T.gates.some((g) => g.kind === 'makas'), ad + ': çapraz kas yok'); assert.ok(T.sutunlar.length + T.girdaplar.length > 1, ad); }
});

test('kapı kollarının arkasında ulaşılmaz ödül olmaz', () => {
  for (const harita of SP.MAP_IDS) for (let s = 1; s <= 6; s++) { const T = SP.makeTrack(SP.rng(s * 41), 'normal', harita); for (const g of T.gates) for (const p of T.pickups) if (p.x < g.x) for (let t = 0; t < 6; t++) assert.ok(p.x < SP.gateX(T, g, p.y, t) - 4, `${harita} ${s}: ${p.type} ${p.x | 0}`); }
});

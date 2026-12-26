const test = require('node:test');
const assert = require('node:assert');
const { SP, run, solo, player } = require('./yukle.js');

for (const diff of Object.keys(SP.DIFFS)) {
  test(`${diff}: yarış biter, tek yumurtaya tek sperm girer`, () => {
    for (let seed = 1; seed <= 8; seed++) {
      const { race } = run({ seed: seed * 31, diff, auto: true });
      assert.ok(race.over, 'bitmedi: tohum ' + seed);
      assert.ok(race.t > 32 && race.t < 75, 'süre ' + race.t);
      assert.deepEqual(race.racers.map((r) => r.place).filter(Boolean).sort(), [1, 2, 3]);
      assert.equal(race.track.egg.owner, race.order[0]);
      assert.equal(race.track.egg.owner.place, 1);
      for (const r of race.racers) for (const k of ['x', 'y', 'speed', 'energy', 'progress']) assert.ok(Number.isFinite(r[k]), k);
    }
  });
}

test('her haritada yarış 35-70 saniyede biter', () => {
  assert.equal(SP.MAP_IDS.length, 5);
  for (const harita of SP.MAP_IDS) for (let seed = 1; seed <= 5; seed++) {
    const { race } = run({ seed: seed * 13, harita, auto: true });
    assert.equal(race.harita, harita);
    assert.ok(race.over && race.t > 32 && race.t < 70, `${harita}: ${race.t}`);
    assert.deepEqual(race.racers.map((r) => r.place).filter(Boolean).sort(), [1, 2, 3], harita);
  }
});

test('aynı tohum aynı yarışı üretir', () => {
  const a = run({ seed: 4, harita: 'kebap', auto: true }).race, b = run({ seed: 4, harita: 'kebap', auto: true }).race;
  assert.equal(a.t, b.t);
  assert.deepEqual(a.order.map((r) => r.id), b.order.map((r) => r.id));
});

test('gaz hızlandırır, bırakınca yavaşlar, fren durdurur', () => {
  assert.ok(solo({ ang: 0 }, 1).speed < 5, 'gazsız gitti');
  const full = solo({ ang: 0, gas: true }, 1).speed;
  assert.ok(full > 300, 'gazda hız ' + full);
  const coast = solo((p, i) => ({ ang: 0, gas: i < 60 }), 2).speed, brake = solo((p, i) => ({ ang: 0, gas: i < 60, brake: i >= 60 }), 2).speed;
  assert.ok(brake < coast && coast < full, `${brake} ${coast} ${full}`);
});
test('turbo basılı tutulsa da kısa sürer, sonra nefes ister', () => {
  let sure = 0, enUzun = 0, toplam = 0;
  solo((p) => { p.energy = 100; if (p.boosting) { sure += 1 / 60; toplam += 1 / 60; enUzun = Math.max(enUzun, sure); } else sure = 0; return { ang: 0, gas: true, boost: true }; }, 5);
  assert.ok(enUzun <= SP.TURBO + 0.03 && enUzun > 0.9, `tek seferde ${enUzun.toFixed(2)} sn`); assert.ok(toplam < 2.9, `5 saniyede ${toplam.toFixed(1)} sn turbo`);
});
test('turbo enerji harcar, bırakınca dolar', () => {
  const b = solo({ ang: 0, gas: true, boost: true }, 1);
  assert.ok(b.energy < 15 && b.stats.boost > 0.9 && b.speed > SP.BASE);
  assert.ok(solo({ ang: 0, gas: true }, 1, (p) => { p.energy = 10; }).energy > 20);
});
test('güç değdiği an çalışır, saklanmaz; toplanacak eşya ve gen yoktur', () => {
  const T = SP.makeTrack(SP.rng(5), 'normal');
  assert.deepEqual([...new Set(T.pickups.map((p) => p.type))].sort(), ['atp', 'guc']);
  for (const kind of Object.keys(SP.POWERS)) {
    const race = SP.createRace({ seed: 2, player: { name: 'A' }, countdown: 0.05 }), p = race.player, seen = [];
    for (const r of race.racers) if (r !== p) r.ai.late = 999;
    race.track.pickups = [{ type: 'guc', kind, x: 520, y: 0, h: 0, r: 25, cd: 0 }]; p.x = 400; p.y = 0; p.speed = 400;
    for (let i = 0; i < 40; i++) { SP.stepRace(race, { ang: 0, gas: true }, 1 / 60); seen.push(...race.events); race.events.length = 0; }
    assert.ok(seen.some((e) => e.type === 'guc' && e.kind === kind && e.r === p), kind);
    if (kind === 'turbo') assert.ok(p.turbo > 0); else if (kind === 'kalkan') assert.ok(p.shield > 0); else assert.ok(race.shots.length === 3);
    assert.ok(!('item' in p) && !('genes' in p));
  }
});
test('turboyla çarpan rakibini savurur ve enerji kazanır', () => {
  const race = SP.createRace({ seed: 2, player: { name: 'A' }, countdown: 0.05 }), p = race.player, o = race.racers.find((r) => r !== p), seen = [];
  for (const r of race.racers) if (r !== p) r.ai.late = 999;
  o.x = 480; o.y = 12; p.x = 400; p.y = 0; p.speed = 700; p.turbo = 1;
  for (let i = 0; i < 20; i++) { SP.stepRace(race, { ang: 0, gas: true }, 1 / 60); seen.push(...race.events); race.events.length = 0; }
  assert.ok(seen.some((e) => e.type === 'omuz' && e.by === p && e.r === o)); assert.equal(p.stats.rams, 1);
});
test('atlamada hızlı giren havalanır', () => {
  let top = 0;
  const race = SP.createRace({ seed: 2, player: { name: 'A' }, countdown: 0.05 }), p = race.player, g = race.track.gaps[0];
  p.x = g.a - 260; p.y = 0; p.speed = 700;
  for (let i = 0; i < 130; i++) { SP.stepRace(race, { ang: 0, gas: true }, 1 / 60); race.events.length = 0; top = Math.max(top, p.h); }
  assert.ok(top > 25 && p.x > g.b, `yükseklik ${top}`);
});

test('hiç dokunmayan oyuncu yarışı kilitlemez', () => {
  const { race } = run({ seed: 3 }, () => ({ ang: 0 }));
  assert.ok(race.over);
});

test('hızlı basan oyuncu yumurtayı deler ve kazanabilir', () => {
  // Basit bir insan taklidi: orta şeridi izler, yumurtaya değince saniyede 7 kez basar.
  let best = 9;
  for (let seed = 1; seed <= 6; seed++) {
    const { race } = run({ seed, diff: 'kolay' }, (rc, i) => {
      const p = rc.player, y = SP.island(rc.track, p.x + 300) * 1.8 * rc.track.goodSide;
      return { ang: Math.atan2(y - p.y, 200), gas: true, boost: p.energy > 30 || p.drill, taps: i % 9 === 0 ? 1 : 0 };
    });
    if (race.player.place) best = Math.min(best, race.player.place);
  }
  assert.ok(best <= 3, 'en iyi derece ' + best);
});

test('iki kişi: ikisi de kendi girdisiyle yüzer, ikisinin de hayatı yazılır', () => {
  const kur = (seed) => SP.createRace({ seed, harita: SP.MAP_IDS[seed % 5], diff: 'kolay', player: { name: 'Ada', color: '#fff', acc: 'yok', cls: 'dengeli' }, player2: { name: 'Can', color: '#000', acc: 'yok', cls: 'dengeli', chrom: 'Y' } });
  const bos = { ang: 0, gas: false }, gaz = { ang: 0, gas: true, taps: 1 };
  let r = kur(3); assert.equal(r.racers.length, 8); assert.equal(new Set(r.racers.map((x) => x.id)).size, 8); assert.equal(r.player2.auto, false); assert.deepEqual(r.racers.map((x) => x.oyuncu), [1, 2, 0, 0, 0, 0, 0, 0]);
  for (let i = 0; i < 600; i++) SP.stepRace(r, bos, 1 / 60, gaz); assert.ok(r.player.x < 100 && r.player2.x > 1000, 'yalnız ikinci basıyor');
  r = kur(4); while (r.phase === 'geri') SP.stepRace(r, { ang: 0, launch: r.count < 0.4 }, 1 / 60, { ang: 0, launch: r.count < 1.2 }); assert.ok(r.player.turbo > 0 && r.player2.slow > 0, 'start ayrı ayrı sayılır');
  const gorulen = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    r = kur(seed); r.player.auto = r.player2.auto = true; r.player2.k.speed = seed % 2 ? 0.8 : 1; for (let i = 0; i < 9000 && !r.over; i++) SP.stepRace(r, bos, 1 / 60, bos); assert.ok(r.over);
    const { stories } = SP.writeStories(r), ben = stories.filter((s) => s.me); assert.deepEqual(ben.map((s) => s.oyuncu).sort(), [1, 2]); assert.equal(new Set(stories.map((s) => s.id)).size, stories.length); gorulen.add(stories.length); assert.deepEqual(stories.slice(0, 3).map((s) => s.place), [1, 2, 3]);
  }
  assert.ok(gorulen.has(5) || gorulen.has(4), [...gorulen].join());
});

test('rakiplerin rengi oyuncununkiyle karışmaz, birbirini de tekrar etmez', () => {
  const uzak = (a, b) => Math.hypot(...[1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)));
  for (const color of SP.COLORS) for (const iki of [null, ...SP.COLORS.filter((c) => c !== color)]) {
    const { racers } = SP.createRace({ seed: 4, player: player({ color }), player2: iki && player({ color: iki, name: 'Ece' }) }), ben = racers.filter((r) => r.oyuncu), o = racers.filter((r) => !r.oyuncu);
    assert.equal(ben[0].color, color); assert.equal(new Set(o.map((r) => r.color)).size, o.length);
    for (const b of ben) for (const r of o) assert.ok(uzak(b.color, r.color) > 60, `${SP.RENK_AD[b.color]} ile ${r.name} ${r.color}`);
  }
});

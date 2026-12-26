const test = require('node:test');
const assert = require('node:assert');
const { SP, run } = require('./yukle.js');
const plain = (stories) => stories.flatMap((s) => [s.name, s.title, s.headline, ...s.marks, ...s.works, s.quote, s.end, ...s.line.map((e) => e.age + ' ' + e.text)]).join('\n');

test('her huy için derece başına beş iyi, ayrıca yedi kötü hayat; alanları eksiksiz', () => {
  assert.equal(SP.LIVES.length, 144);
  for (const g of SP.GENE_IDS) {
    for (const rank of [1, 2, 3]) assert.equal(SP.LIVES.filter((l) => l.gene === g && l.rank === rank).length, 5, g + rank);
    assert.equal(SP.LIVES.filter((l) => l.gene === g && l.kotu).length, 7, g + ' kötü');
  }
  for (const g of ['yok', 'hepsi']) assert.deepEqual(SP.LIVES.filter((l) => l.gene === g).map((l) => !!l.kotu).sort(), [false, false, false, true, true, true]);
  assert.equal(new Set(SP.LIVES.map((l) => l.id)).size, SP.LIVES.length);
  for (const l of SP.LIVES) {
    assert.equal(l.yas.length, 4, l.id);
    assert.equal(l.isler.length, 3, l.id);
    for (const k of ['title', 'headline', 'hat', 'hand', 'soz', 'son']) assert.ok(l[k], l.id + '.' + k);
    assert.ok(parseInt(l.son, 10) > l.yas[3][0], l.id + ': ölümden sonra olay');
    assert.doesNotMatch(JSON.stringify(l), /kardeş|üçüz/i, l.id);
  }
});

test('ilk üçün ve oyuncunun hayatı yazılır, iyi de kötü de çıkar', () => {
  const seen = { 3: 0, 4: 0 }, mood = { iyi: 0, kotu: 0 }, mine = { iyi: 0, kotu: 0 };
  const races = [];
  for (let seed = 1; seed <= 60 && races.length < 6; seed++) { // oyuncunun ilk üçe girdiği üç, giremediği üç yarış
    const { race } = run({ seed, harita: SP.MAP_IDS[seed % 5], auto: true });
    if (races.filter((r) => !!r.player.place === !!race.player.place).length < 3) races.push(race);
  }
  for (const race of races) {
    for (let u = 0; u < 40; u++) {
      const { stories } = SP.writeStories(race, u), me = stories.filter((s) => s.me); seen[stories.length]++;
      assert.deepEqual(stories.map((s) => s.place), race.player.place ? [1, 2, 3] : [1, 2, 3, 0]);
      assert.equal(me.length, 1); assert.equal(me[0].racer, race.player); assert.equal(me[0].rank, race.player.place || race.player.rank);
      assert.equal(new Set(stories.map((s) => s.id)).size, stories.length);
      for (const s of stories) {
        mood[s.kotu ? 'kotu' : 'iyi']++; if (s.me) mine[s.kotu ? 'kotu' : 'iyi']++;
        assert.ok(s.line.length >= 7, 'olay sayısı ' + s.line.length);
        assert.equal(s.line[0].age, 0);
        for (let i = 1; i < s.line.length; i++) assert.ok(s.line[i].age > s.line[i - 1].age);
        assert.ok(s.line[s.line.length - 1].age <= parseInt(s.end, 10), `${s.id}: ${s.end} ama son olay ${s.line[s.line.length - 1].age}`);
      }
      assert.doesNotMatch(plain(stories), /[{}]|undefined|NaN/); assert.doesNotMatch(plain(stories), /kardeş|üçüz/i);
      const texts = stories.flatMap((s) => s.line.map((e) => e.text));
      assert.equal(new Set(texts).size, texts.length, 'tekrarlanan olay');
    }
  }
  assert.ok(seen[3] && seen[4], JSON.stringify(seen));
  const k = mood.kotu / (mood.kotu + mood.iyi); assert.ok(k > 0.25 && k < 0.6, 'kötü oranı ' + k);
  assert.ok(mine.iyi && mine.kotu, JSON.stringify(mine));
});

test('soyu sürenin çocukluğuna bir önceki kuşaktan anı düşer', () => {
  const { race } = run({ seed: 9, auto: true }), ata = { title: 'Ada kralı', headline: 'Tuvaleti sormak için indi, kral ilan edildi' };
  for (const chrom of ['X', 'Y']) for (let u = 0; u < 16; u++) {
    const me = SP.writeStories(race, u, { ...ata, chrom }).stories.find((s) => s.me), sade = SP.writeStories(race, u).stories.find((s) => s.me), yeni = me.line.filter((e) => /Ada kralı|kral ilan edildi/.test(e.text));
    assert.equal(yeni.length, 1); assert.equal(me.id, sade.id); assert.equal(me.line.length, sade.line.length + 1); assert.doesNotMatch(plain([me]), /[{}]|undefined/); for (let i = 1; i < me.line.length; i++) assert.ok(me.line[i].age > me.line[i - 1].age);
  }
});

test('mesleği yarışma huyu belirler', () => {
  const { race } = run({ seed: 9, auto: true }), win = race.order.find((r) => r.place === 1);
  const zero = () => { for (const r of race.racers) for (const k in r.stats) r.stats[k] = 0; };
  const HUYLAR = { zeka: { near: 12 }, kas: { rams: 12 }, sanat: { wall: 15 }, karizma: { lead: 30 }, mizah: { bumps: 14 }, istah: { atp: 90 } };
  for (const g of SP.GENE_IDS) {
    zero(); Object.assign(win.stats, HUYLAR[g]);
    const s = SP.writeStories(race).stories[0]; assert.equal(s.gene, g); assert.match(s.marks[0], /\d/);
  }
  const puan = (v) => Object.fromEntries(SP.GENE_IDS.map((g) => [g, v]));
  assert.equal(SP.dominant(puan(-1)).main, 'yok'); assert.equal(SP.dominant(puan(1)).main, 'hepsi');
});

test('rastgele yarışlarda altı huy da çıkar', () => {
  const seen = {};
  for (let seed = 1; seed <= 12; seed++) { const { race } = run({ seed: seed * 17, auto: true }), m = SP.temper(race); for (const r of race.racers) { const k = SP.dominant(m.get(r)).main; seen[k] = (seen[k] || 0) + 1; } }
  for (const g of SP.GENE_IDS) assert.ok(seen[g] >= 4, `${g}: ${JSON.stringify(seen)}`);
});

test('hayat yarışı hatırlar: haritadan bir çocukluk, omuzlaşanlar yıllar sonra', () => {
  const { HARITA, KIN } = SP.OLAYLAR, parca = (list) => list.map((t) => t.split(/\{o(?::\w+)?\}/).map((x) => x.replace('{m}', '')).sort((a, b) => b.length - a.length)[0].replace(/^ \(\) ?/, ''));
  const kin = parca(Object.values(KIN).flatMap((k) => [...k.yiyen, ...k.atan]));
  for (const harita of SP.MAP_IDS) {
    assert.equal(HARITA[harita].length, 6, harita);
    const { race } = run({ seed: 5, harita, auto: true }), [a, b] = race.order;
    for (let i = 0; i < 4; i++) race.izler.push({ tip: 'omuz', by: a.i, r: b.i });
    let hatira = 0, rast = 0;
    for (let u = 0; u < 12; u++) {
      const { stories } = SP.writeStories(race, u), texts = stories.flatMap((s) => s.line.map((e) => e.text));
      hatira += texts.filter((t) => HARITA[harita].some((h) => h[1] === t)).length;
      rast += texts.filter((t) => kin.some((k) => t.includes(k))).length;
      assert.ok(stories.some((s) => s.marks.some((m) => / kez omuz (attı|yedi)$/.test(m))) || u, harita);
    }
    assert.equal(hatira, 12, harita); assert.ok(rast >= 6, `${harita}: ${rast}`);
  }
});

test('aynı evren aynı hikâyeyi, başka evren başka hikâyeyi verir', () => {
  const { race } = run({ seed: 12, auto: true });
  const text = (u) => plain(SP.writeStories(race, u).stories), a = text(0);
  assert.equal(a, text(0));
  assert.notEqual(a, text(1));
});

test('oyuncunun gördüğü hayat ve cümleler sona kalır', () => {
  const say = {}, hayat = {}; let kart = 0;
  for (let i = 1; i <= 15; i++) {
    const { race } = run({ seed: i * 977 + 3, harita: SP.MAP_IDS[i % 5], auto: true }), { stories, izler } = SP.writeStories(race, 0, null, (t) => say[t] || 0);
    for (const t of izler) say[t] = (say[t] || 0) + 1; for (const s of stories) { kart++; hayat[s.id] = (hayat[s.id] || 0) + 1; assert.ok(izler.includes(s.id)); }
  }
  assert.ok(Object.keys(hayat).length >= kart * 0.8, `${kart} kartta ${Object.keys(hayat).length} ayrı hayat`); assert.ok(Math.max(...Object.values(say)) <= 4, JSON.stringify(Object.entries(say).filter(([, n]) => n > 4)));
});

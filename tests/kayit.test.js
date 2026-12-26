// Günün yarışı, hayalet, meydan okuma kodu, kupa, görevler ve çevrimdışı dosya listesi
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { SP, run, player } = require('./yukle.js');
const KOK = path.join(__dirname, '..');

function kos(opt) {
  const race = SP.createRace(Object.assign({ auto: true, player: player(opt.player) }, opt, { player: player(opt.player) })), iz = SP.Izci();
  while (!race.over && race.t < 200) { SP.stepRace(race, { ang: 0 }, 1 / 60); race.events.length = 0; iz.adim(race); }
  return { race, iz: iz.iz };
}

test('günün yarışı gün boyu aynı, ertesi gün başka', () => {
  const a = SP.gun(new Date(2027, 0, 5, 0, 5)), b = SP.gun(new Date(2027, 0, 5, 23, 55)), c = SP.gun(new Date(2027, 0, 6, 0, 5));
  assert.equal(a.seed, b.seed); assert.equal(a.harita, b.harita); assert.equal(c.no, a.no + 1); assert.notEqual(a.seed, c.seed); assert.notEqual(a.harita, c.harita);
  assert.equal(new Set(Array.from({ length: 7 }, (_, i) => SP.gun(new Date(2027, 2, 27 + i)).kural)).size, 7, 'yedi günde yedi kural');
  assert.equal(new Set(Array.from({ length: 5 }, (_, i) => SP.gun(new Date(2027, 2, 27 + i)).harita)).size, 5, 'beş günde beş harita');
});

test('gün serisi aynı gün artmaz, gün atlayınca başa döner', () => {
  let k = SP.gunSerisi(null, 10); assert.deepEqual(k, { son: 10, seri: 1 }); k = SP.gunSerisi(k, 10); assert.equal(k.seri, 1); k = SP.gunSerisi(k, 11); assert.equal(k.seri, 2); assert.equal(SP.gunSerisi(k, 13).seri, 1);
});

test('meydan okuma kodu bozulmadan döner, hayalet yolda kalır', () => {
  for (const [i, harita] of SP.MAP_IDS.entries()) {
    const { race, iz } = kos({ seed: 90 + i, harita, diff: 'normal' }), v = { harita, diff: 'normal', seed: 4000000000 + i, sure: race.t, yer: race.player.rank, kural: ['', ...Object.keys(SP.KURALLAR)][i], ad: ' Çağrı <b>Ş</b>', color: SP.COLORS[i], acc: 'viking', iz };
    const kod = SP.kodYaz(v), k = SP.kodOku(`Hayaletimi geçebilir misin? https://ornek.com/#d=${kod}\nhadi`);
    assert.match(kod, /^[A-Za-z0-9_-]+$/); assert.ok(kod.length < 420, 'kod uzun: ' + kod.length);
    for (const a of ['harita', 'diff', 'seed', 'yer', 'color', 'acc', 'kural']) assert.equal(k[a], v[a], a);
    assert.equal(k.ad, 'Çağrı <b>Ş</b>'); assert.ok(Math.abs(k.sure - v.sure) < 0.01);
    for (let t = 0; t < race.t; t += 0.37) { const g = SP.hayaletAt(k, t); assert.ok(Math.abs(g.y) < SP.half(race.track, g.x) + 25, `${harita}: hayalet duvarda ${g.y}`); }
    assert.ok(Math.abs(SP.hayaletFark(k, SP.hayaletAt(k, 20).x, 20)) < 0.05); assert.ok(SP.hayaletFark(k, SP.hayaletAt(k, 20).x, 22) > 1.9);
  }
});

test('günün kuralı uygulanır, yarış yine biter', () => {
  for (const kural of Object.keys(SP.KURALLAR)) {
    const { race } = kos({ seed: 21, harita: 'ask', kural }), sade = kos({ seed: 21, harita: 'ask' }).race; assert.ok(race.over && race.t > 30 && race.t < 75, `${kural}: ${race.t}`);
    const guc = new Set(race.track.pickups.filter((p) => p.type === 'guc').map((p) => p.kind)); if (kural === 'zar') assert.deepEqual([...guc], ['kalkan']); if (kural === 'enzim') assert.deepEqual([...guc], ['enzim']);
    if (kural === 'akinti') assert.ok(race.t < sade.t); if (kural === 'ofke') assert.ok(race.track.cells.length && race.track.cells.every((c) => c.hiz > 1.6));
  }
});

test('bozuk, eksik ve eski kodlar oyunu bozmaz', () => {
  const { race, iz } = kos({ seed: 5 }), kod = SP.kodYaz({ harita: 'sakin', diff: 'zor', seed: 1, sure: 50, yer: 1, ad: 'A', color: SP.COLORS[0], acc: 'yok', iz });
  assert.ok(race.over && SP.kodOku(kod));
  assert.deepEqual(SP.kodOku(SP.kodYaz({ harita: 'uyku', diff: 'zor', seed: 1, sure: 50, yer: 1, ad: 'A', color: SP.COLORS[0], acc: 'yok', iz })), { eski: true }); // kaldırılan harita
  for (const s of ['', null, 'merhaba', 'a'.repeat(300), kod.slice(0, -5), kod.slice(3), kod.replace(/.(?=.{40}$)/, (c) => (c === 'A' ? 'B' : 'A')), kod.slice(0, 60) + ' ' + kod.slice(60)]) assert.equal(SP.kodOku(s), null, String(s).slice(0, 20));
  const p = SP.PARKUR; assert.equal(p, 1);
});

// Paylaşılan kodlar ve günün yarışı parkurun değişmemesine güvenir. Bu sayılar değişirse js/kayit.js içindeki PARKUR artırılmalı
test('parkur sürümü: aynı tohum yıllar sonra da aynı parkuru verir', () => {
  const ozet = SP.MAP_IDS.map((h) => { const T = SP.makeTrack(SP.rng(12345), 'normal', h); return Math.round([...T.gates, ...T.cells, ...T.bubbles, ...T.sutunlar, ...T.pickups, ...T.suru].reduce((a, o) => a + o.x * 3 + (o.y ?? o.y0 ?? 0), T.lay.eggX)); });
  assert.deepEqual({ surum: SP.PARKUR, ozet }, { surum: 1, ozet: OZET });
});
const OZET = [13325505, 13276092, 11558385, 13800719, 16341901];

test('kupa: puanlar toplanır, sıra puana göre, hayatlar kupa sırasından yazılır', () => {
  const K = SP.kupaKur('normal', 77); assert.deepEqual(K.haritalar.slice().sort(), SP.MAP_IDS.slice().sort()); let race;
  for (let i = 0; i < 5; i++) { race = kos({ seed: K.seed + i, harita: K.haritalar[i] }).race; SP.kupaIsle(K, race); JSON.parse(JSON.stringify(K)); }
  assert.equal(Object.values(K.puan).reduce((a, b) => a + b), 5 * SP.KUPA_PUAN.reduce((a, b) => a + b));
  SP.kupaBitir(K, race); const p = race.order.map((r) => K.puan[r.id]); assert.deepEqual(p, p.slice().sort((a, b) => b - a)); assert.deepEqual(race.order.map((r) => r.place), [1, 2, 3, 0, 0, 0, 0, 0]);
  const s = SP.writeStories(race, 0).stories; assert.equal(s[0].racer, race.order[0]); assert.ok(s.some((x) => x.me));
});

test('görevler: süsler var olan şeyleri açar, bir kez kazanılır, hiçbiri hız vermez', () => {
  for (const g of SP.GOREVLER) assert.ok({ acc: SP.ACCS, iz: SP.IZLER, color: SP.RENK_AD }[g.odul[0]][g.odul[1]], g.id);
  for (const a of ['yok', 'kep', 'tac', 'kask', 'gozluk']) assert.equal(SP.kilitli('acc', a, {}), null, a + ' hep açık kalmalı');
  const { race } = kos({ seed: 3 }), a = {}, o = { r: race.player, s: race.player.stats, race, yer: 1, gunSeri: 0, meydan: false, kupa: 0, haritalar: {}, toplam: { surf: 0, supur: 0 }, galip: 1, kusak: 1, album: 4 };
  const ilk = SP.gorevBak(o, a).map((g) => g.id); assert.ok(ilk.includes('dogum') && ilk.includes('galip')); assert.ok(!ilk.includes('kupa') && !ilk.includes('meydan')); assert.deepEqual(SP.gorevBak(o, a), []); assert.equal(SP.kilitli('acc', 'pervane', a), null);
  // Zamana yayılanlar: eşikte açılır, her ödül tek görevindir, kod numaralarına sığar
  const b = Object.assign({}, a); assert.deepEqual(SP.gorevBak(Object.assign({}, o, { toplam: { surf: 20, supur: 300 }, galip: 3, kusak: 5, album: 60 }), b).map((g) => g.id).sort(), ['cig', 'dalgaci', 'koklu', 'nufus', 'seri']);
  assert.equal(new Set(SP.GOREVLER.map((g) => g.odul.join())).size, SP.GOREVLER.length); assert.ok(SP.COLORS.length <= 16 && Object.keys(SP.ACCS).length <= 32);
});

test('derece: galibiyet her şeyden iyi, galipler süreyle yarışır', () => {
  assert.ok(SP.dahaIyi({ yer: 1, sure: 60 }, { yer: 2, sure: 40 })); assert.ok(SP.dahaIyi({ yer: 1, sure: 41 }, { yer: 1, sure: 42 })); assert.ok(!SP.dahaIyi({ yer: 3, sure: 40 }, { yer: 3, sure: 50 })); assert.ok(SP.dahaIyi({ yer: 8, sure: 40 }, null));
});

test('seri: art arda kıl payı büyür, çarpınca sıfırlanır', () => {
  let enUzun = 0; for (let s = 1; s <= 6; s++) { const { race, seen } = run({ seed: s * 7, auto: true }); assert.ok(seen.kilpayi > 0); for (const r of race.racers) enUzun = Math.max(enUzun, r.stats.seri); }
  assert.ok(enUzun >= 3 && enUzun < 15, 'en uzun seri ' + enUzun);
});

test('çevrimdışı liste sayfanın yüklediği her dosyayı içerir', () => {
  const html = fs.readFileSync(path.join(KOK, 'index.html'), 'utf8'), css = fs.readFileSync(path.join(KOK, 'css/style.css'), 'utf8'), sw = fs.readFileSync(path.join(KOK, 'sw.js'), 'utf8');
  const L = new Function(`${sw.slice(sw.indexOf('const DOSYALAR'), sw.indexOf('self.add'))}; return DOSYALAR;`)();
  for (const f of L) if (f !== './') assert.ok(fs.existsSync(path.join(KOK, f)), f + ' yok');
  for (const m of html.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g)) assert.ok(L.includes(m[1]), m[1] + ' listede yok');
  for (const m of css.matchAll(/url\(\.\.\/([^)]+)\)/g)) assert.ok(L.includes(m[1]), m[1] + ' listede yok');
  for (const i of JSON.parse(fs.readFileSync(path.join(KOK, 'manifest.json'), 'utf8')).icons) assert.ok(L.includes(i.src));
});

test('soy ilk üçe girdikçe uzar, giremeyince kopar; en uzunu kalır', () => {
  let k = null; const kisi = (yer) => ({ yer, id: 'x', ad: 'Umut', chrom: 'Y', color: '#fff', acc: 'yok' });
  for (let i = 1; i <= 15; i++) { k = SP.soyIsle(k, kisi(1 + (i % 3))); assert.equal(k.n, i); assert.equal(k.en, i); assert.equal(k.bitti, 0); assert.equal(k.dal.length, Math.min(12, i)); }
  k = SP.soyIsle(k, kisi(4)); assert.deepEqual([k.n, k.en, k.bitti, k.dal.length], [0, 15, 15, 0]);
  k = SP.soyIsle(k, kisi(8)); assert.deepEqual([k.n, k.en, k.bitti], [0, 15, 0]); k = SP.soyIsle(k, kisi(2)); assert.deepEqual([k.n, k.en], [1, 15]);
});

test('ezeli rakip, en çok burun buruna bitirilen olur', () => {
  let k = {}; const { race } = kos({ seed: 5 }), p = race.player, [a, b] = race.racers.filter((r) => !r.isPlayer), koy = (yer) => race.racers.forEach((r) => { r.rank = yer.get(r) || 8; });
  assert.equal(SP.ezeli(k), null); for (let i = 0; i < 2; i++) { koy(new Map([[p, 3], [a, 2], [b, 5]])); k = SP.rakipIsle(k, race); } assert.equal(SP.ezeli(k), null, 'iki yarış yetmez');
  koy(new Map([[p, 3], [a, 4], [b, 1]])); k = SP.rakipIsle(k, race); const e = SP.ezeli(k); assert.equal(e.id, a.id); assert.deepEqual([e.sen, e.o, e.yakin], [1, 2, 3]);
});

test('az kaldı: kazanana, zarda kalana ve yolda kalana ayrı cümle', () => {
  const { race } = kos({ seed: 5 }), p = race.player, koy = (sira, prog, uzak) => { const o = race.order.filter((r) => r !== p); o.splice(sira - 1, 0, p); race.order = o; o.forEach((r, i) => { r.place = i < 3 ? i + 1 : 0; }); o[1].drill = {}; o[1].progress = 0.95; p.drill = uzak ? null : {}; p.progress = prog; if (uzak) p.x = race.track.lay.eggX - race.track.lay.eggR - uzak; return SP.azKaldi(race); };
  assert.match(koy(1, 1), /kıl payı fark attın$/); assert.equal(koy(2, 0.97), 'Birinciliği yüzde 97’de kaçırdın'); assert.equal(koy(5, 0.8), 'Zarı delerken yüzde 80’de kaldın');
  assert.equal(koy(5, 0.2), ''); assert.equal(koy(6, 0, 600), 'Yumurtaya 1,0 saniye kalmıştı'); assert.equal(koy(8, 0, 6000), '');
});

test('biriken görevler kayıttan okunur, boş kayıtta da çalışır', () => {
  const bos = SP.birikenler((k, d) => d); for (const g of SP.GOREVLER) if (g.biriken) { const [n, h] = g.say(bos); assert.equal(n, 0, g.id); assert.ok(h > 0); }
  const K = { album: { [SP.LIVES[0].id]: {}, [SP.LIVES[1].id]: {}, yokBoyle: {} }, toplam: { surf: 7, galip: 2 }, soy: { n: 3 }, ilk3: { sakin: 1 }, gun: { seri: { son: SP.gun().no - 3, seri: 9 } } }, B = SP.birikenler((k, d) => K[k] ?? d);
  assert.deepEqual([B.album, B.toplam.surf, B.toplam.supur, B.galip, B.kusak, B.gunSeri], [2, 7, 0, 2, 3, 0]);
});

test('hapşırık haberi yumurtayı delerken verilmez', () => {
  const race = SP.createRace({ seed: 3, harita: 'nezle', player: player() }), p = race.player, L = race.track.lay, el = { textContent: '' }, a = SP.Announcer(el);
  const de = (x) => { a.reset(); p.x = x; a.event({ type: 'dalgaUyari' }, race); return el.textContent; };
  assert.match(de(6000), /turboya bas/); assert.equal(de(L.eggX - L.eggR - 40), ''); p.place = 4; assert.equal(de(6000), '');
});

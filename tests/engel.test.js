// Engellere çarpınca ne olur
const test = require('node:test');
const assert = require('node:assert');
const { SP, run, solo, kapiKoy, sutunKoy } = require('./yukle.js');

// Duvar, enzim, akyuvar, asit, omuz, perde, kas, haritanın kendi engeli, fışkıran delik: hiçbiri durdurmaz, hiçbiri döndürmez
test('darbe alan sperm durmaz ve dönmez', () => {
  const HALLER = {
    duvar: [(p) => { p.y = 150; }, { ang: 0.78, gas: true }],
    enzim: [(p, rc) => { const o = rc.racers.find((r) => r !== p); for (let i = 0; i < 3; i++) rc.shots.push({ x: p.x - 200 - i * 900, y: 0, vy: 0, life: 9, owner: o, lock: true }); }],
    akyuvar: [(p, rc) => { rc.track.cells = [{ x: 700, y: 10, hx: 700, hy: 10, vx: 0, vy: 0, r: 45, state: 'devriye', t: 0, ph: 0, hiz: 1 }]; }],
    asit: [(p, rc) => { rc.track.bubbles = [{ x: 700, y0: 0, r: 30, amp: 0, sp: 1, ph: 0, cd: 0 }]; }],
    top: [(p, rc) => { rc.track.toplar = [{ kind: 'alyuvar', yol: 'yan', x: 760, y: 0, r: 34, sp: 0.001, ph: 0, X: 760, Y: 0, H: 0, k: 0, cd: 0 }]; }],
    gayzer: [(p, rc) => { rc.track.gayzer = [{ x: 700, y: 0, r: 40, per: 0.02, ph: 0, on: true }]; }],
    perde: [(p, rc) => { p.y = 200; rc.track.gates = [kapiKoy('perde')]; }],
    kapak: [(p, rc) => { p.y = -200; rc.track.gates = [kapiKoy('kapak')]; }],
    'kapalı kas': [(p, rc) => { rc.track.gates = [Object.assign(kapiKoy('kapak'), { gh: 6 })]; }],
    sütun: [(p, rc) => { rc.track.sutunlar = [sutunKoy(760, 0)]; }],
    girdap: [(p, rc) => { rc.track.girdaplar = [{ x: 760, y: 20, r: 140, yon: 1 }]; }],
    omuz: [(p, rc) => { const o = rc.racers.find((r) => r !== p); o.x = 330; o.y = 8; o.speed = 900; o.turbo = 2; o.ai.late = 0; }],
  };
  for (const [ad, [prep, input = { ang: 0, gas: true }]] of Object.entries(HALLER)) {
    let low = 1e9, tilt = 0, seen = 0, havada = false;
    solo((p) => { low = Math.min(low, p.speed); tilt = Math.max(tilt, Math.abs(p.ang)); seen += p.hit > 0 || p.stats.bumps > 0 || p.stats.goo > 0 || p.slow > 0; if (p.h > 2) havada = true; return input; }, 1.6, (p, rc) => { p.speed = 520; prep(p, rc); });
    assert.ok(seen, ad + ' hiç olmadı'); assert.ok(low > 300, `${ad}: hız ${low | 0} oldu`); assert.ok(tilt <= 0.8, `${ad}: ${tilt} döndü`);
    assert.equal(havada, ad === 'gayzer', ad + ': yükseklik');
  }
});

// İçinden geçilen duvar olmasın: kola çarpan arkasına geçemez, kol boyunca ilerleyip boşluktan çıkar
test('mukus perdesi ve kas kapağı katıdır', () => {
  for (const kind of ['perde', 'kapak']) for (const y of [-225, -150, 130, 225]) for (const ang of [0, 0.7 * Math.sign(y)]) {
    const ad = `${kind} ${y} ${ang}`, g = kapiKoy(kind); let onde = false, degdi = 0, yol = 0, onceki = 0;
    const p = solo((p, i, rc) => {
      if (p.x < g.x - 220) p.y = y; // viraj savurmasın
      const c = SP.gateSep(rc.track, g, p.x, p.y, rc.t);
      if (c.q > 0) { assert.ok(!(onde && c.d < 0), ad + ': içinden geçti'); onde = c.d > 0; if (c.d < g.kal + 13) { degdi++; yol += p.x - onceki; } } else onde = false;
      onceki = p.x; return { ang: p.x > g.x - 60 ? 0 : ang, gas: true };
    }, 2.4, (p, rc) => { p.speed = 520; p.y = y; rc.track.gates = [g]; });
    assert.ok(degdi > 3, ad + ': hiç değmedi'); assert.ok(p.x > g.x + 150, `${ad}: ${p.x | 0} konumunda kaldı`); assert.ok((yol / degdi) * 60 > 220, `${ad}: kolda ${((yol / degdi) * 60) | 0} hızla ilerledi`);
  }
});

test('turbo ve kalkan perdeyi yırtar, kası iter', () => {
  for (const guc of ['turbo', 'shield']) for (const kind of ['perde', 'kapak']) {
    const g = kapiKoy(kind); let itme = 0, ic = 0;
    const p = solo((p, i, rc) => { if (p.x < g.x - 220) p.y = 180; itme = Math.max(itme, g.it); const c = SP.gateSep(rc.track, g, p.x, p.y, rc.t); if (c.q > 0 && Math.abs(c.d) < g.kal && !g.holes.some((h) => Math.abs(h - p.y) < 44)) ic++; return { ang: 0, gas: true }; }, 1.6, (p, rc) => { p.speed = 700; p.y = 180; p[guc] = 3; rc.track.gates = [g]; });
    assert.ok(p.x > g.x + 300, `${guc} ${kind}: ${p.x | 0} konumunda kaldı`); assert.equal(ic, 0, `${guc} ${kind}: kolun içinde ${ic} adım`);
    if (kind === 'perde') assert.ok(g.holes.length); else assert.ok(itme > 50);
  }
});

test('dokunulmaz sperm akyuvarın içinden geçmez', () => {
  for (const guc of ['inv', 'shield']) for (const y of [-190, 6, 190]) {
    const b = { x: 800, y, hx: 800, hy: y, vx: 0, vy: 0, r: 45, state: 'devriye', t: 0, ph: 0, hiz: 1 }; let yakin = 1e9;
    const p = solo((p) => { yakin = Math.min(yakin, Math.hypot(b.x - p.x, b.y - p.y)); return { ang: 0, gas: true }; }, 1.6, (p, rc) => { p.speed = 520; p.y = y; p[guc] = 5; rc.track.cells = [b]; });
    assert.ok(yakin > 38, `${guc} ${y}: merkezler ${yakin | 0} yaklaştı`); assert.ok(p.x > 1000, `${guc} ${y}: ${p.x | 0} konumunda kaldı`);
  }
});

test('kapanan kas sıkıştırır: yavaşlatır, turbo tuşu açmaz, yine de geçilir', () => {
  const gec = (boost, gh) => { const g = Object.assign(kapiKoy('kapak'), { gh }); let en = 1e9; const p = solo((p) => { if (p.x > g.x - 90 && p.x < g.x + 90) en = Math.min(en, p.speed); return { ang: 0, gas: true, boost, launch: false }; }, 2, (p, rc) => { p.speed = 520; p.energy = 100; rc.track.gates = [g]; }); return { p, en }; };
  for (const boost of [false, true]) { const { p, en } = gec(boost, 6); assert.equal(p.stats.sikis, 1); assert.ok(en > 300 && en < 420, `en düşük hız ${en | 0}`); assert.ok(p.x > 1100, `${p.x | 0} konumunda kaldı`); }
  assert.equal(gec(false, 110).p.stats.sikis, 0, 'açık kas sıkıştırdı');
});

test('çapraz kas katıdır, kolundan kayıp ucundan geçilir', () => {
  for (const yan of [-1, 1]) {
    const g = { kind: 'makas', yan, x: 1000, w: 0, az: 0.7, cok: 0.7, gap: 0, gh: 0, amp: 0, it: 0, tut: 0, pay: 30, kal: 30, sp: 1, ph: 0, holes: [], seed: 1 }; let onde = false, uc = 0;
    const p = solo((p, i, rc) => { const c = SP.gateSep(rc.track, g, p.x, p.y, rc.t); if (c.q > 0) { assert.ok(!(onde && c.d < 0), 'içinden geçti'); onde = c.d > 0; } else onde = false; if (p.x < g.x) uc = p.y; return { ang: 0, gas: true }; }, 2.4, (p, rc) => { p.speed = 520; p.y = yan * 60; g.w = SP.half(rc.track, 1000); rc.track.gates = [g]; });
    assert.ok(p.x > g.x + 150, `${p.x | 0} konumunda kaldı`); assert.ok(uc * yan < -g.w * 0.4, `uçtan geçmedi: ${uc | 0}`);
  }
});

test('doku sütunu katıdır: çarpan çevresinden dolanır, sütunların arasında sıkışıp kalmaz', () => {
  for (const y of [-34, -12, 0, 12, 34]) { const b = sutunKoy(900, y); let yakin = 1e9; const p = solo((p) => { yakin = Math.min(yakin, Math.hypot(p.x - b.x, p.y - b.y)); return { ang: 0, gas: true }; }, 1.6, (p, rc) => { p.speed = 520; rc.track.sutunlar = [b]; }); assert.ok(yakin > 34, `merkezler ${yakin | 0} yaklaştı`); assert.ok(p.x > 1050, `${p.x | 0} konumunda kaldı`); }
  for (const harita of SP.MAP_IDS) for (let s = 1; s <= 12; s++) for (const T = SP.makeTrack(SP.rng(s * 53), 'zor', harita), L = T.sutunlar; L.length;) { const a = L.pop(); for (const b of L) assert.ok(Math.abs(a.x - b.x) > 150 || Math.hypot(a.x - b.x, a.y0 - b.y0) - a.r - b.r > 2 * SP.RADIUS + 2, `${harita} ${s}: iki sütunun arası dar`); }
});

test('girdap yana çeker, ortasına düşen yavaşlar ama durmaz', () => {
  const koy = (y) => { let en = 1e9; const p = solo((p) => { en = Math.min(en, p.speed); return { ang: 0, gas: true }; }, 1.2, (p, rc) => { p.speed = 520; rc.track.girdaplar = [{ x: 760, y, r: 150, yon: 1 }]; }); return { p, en }; };
  assert.ok(koy(110).p.y > koy(900).p.y + 15, 'çekmedi'); const { p, en } = koy(10); assert.equal(p.stats.girdap, 1); assert.ok(en > 300);
});

test('âşık akyuvar uzaktan görür, sarılınca sayılır, ötekiler görmez', () => {
  const kos = (ek) => { let kovaladi = false, b; const p = solo((q) => { if (b && b.prey) kovaladi = true; return { ang: 0, gas: true }; }, 0.25, (q, rc) => { q.speed = 400; b = Object.assign({ x: q.x + 640, y: 60, hx: q.x + 640, hy: 60, vx: 0, vy: 0, r: 45, state: 'devriye', t: 0, ph: 0, hiz: 1 }, ek); rc.track.cells = [b]; }); return { p, kovaladi }; };
  assert.ok(kos({ asik: true, gor: 640 }).kovaladi); assert.ok(!kos({}).kovaladi);
  const p = solo({ ang: 0, gas: true }, 1.4, (q, rc) => { q.speed = 500; rc.track.cells = [{ x: 700, y: 10, hx: 700, hy: 10, vx: 0, vy: 0, r: 45, state: 'devriye', t: 0, ph: 0, hiz: 1, asik: true, gor: 640 }]; });
  assert.equal(p.stats.sarildi, 1); assert.equal(p.stats.grabbed, 1);
  const T = SP.makeTrack(SP.rng(3), 'normal', 'ask'); assert.ok(T.cells.length && T.cells.every((c) => c.asik && c.gor === 640)); assert.ok(SP.makeTrack(SP.rng(3), 'normal', 'sakin').cells.every((c) => !c.asik && c.gor === 460));
});

// Yorgun sürü: turboyla gelen savurur ve enerji kazanır, turbosuz gelen yavaşlar; ikisi de durmaz
test('sürü: turboyla savrulur, turbosuz oyalar, kimseyi durdurmaz', () => {
  const dik = (T) => { for (let i = 0; i < 5; i++) T.suru.push({ x: 900 + i * 70, y0: 0, y: 0, r: 14, amp: 0, sp: 1, ph: 0, cd: 0, yon: 1, hiz: 0 }); };
  const kos = (turbo) => { let en = 1e9, ilk = 0; const p = solo((q, i) => { if (q.x > 700) { en = Math.min(en, q.speed); if (turbo) q.turbo = 0.3; } if (i === 0) ilk = q.energy = 50; return { ang: 0, gas: true }; }, 2.2, (q, race) => dik(race.track)); return { p, en, ilk }; };
  const hizli = kos(true), yavas = kos(false);
  assert.ok(hizli.p.stats.supur >= 4, 'turbo savurmalı: ' + hizli.p.stats.supur); assert.equal(hizli.p.stats.suru, 0);
  assert.ok(yavas.p.stats.suru >= 1); assert.equal(yavas.p.stats.supur, 0); assert.ok(yavas.en > 150, 'durmamalı: ' + yavas.en); assert.ok(hizli.p.x > yavas.p.x + 100);
});

test('sürünün içinden dokunmadan geçilen bir yol hep vardır', () => {
  for (const h of SP.MAP_IDS) for (let s = 1; s <= 25; s++) {
    const T = SP.makeTrack(SP.rng(s * 977), 'zor', h); let acik = null;
    for (const b of T.suru) assert.ok(Number.isFinite(b.x + b.y0) && Math.abs(b.y0) < SP.half(T, b.x), 'yolun içinde olmalı');
    // Yol boyunca 20 birimlik adımlarla ulaşılabilen yan yerler
    for (let x = 300; x < T.lay.arena; x += 20) {
      const w = SP.half(T, x) - 14, isl = SP.island(T, x), yakin = T.suru.filter((b) => Math.abs(b.x - x) < 32), yeni = [];
      for (let y = -w; y <= w; y += 8) if (!(isl > 4 && Math.abs(y) < isl + 14) && yakin.every((b) => Math.hypot(b.x - x, b.y0 - y) > 28) && (!acik || acik.some((q) => Math.abs(q - y) <= 14))) yeni.push(y);
      assert.ok(yeni.length, `${h} ${s}: ${x} kapalı`); acik = yeni;
    }
  }
});

test('hız şeridi her girişte bir kez haber verir', () => {
  let n = 0; solo((q, i, race) => { n += race.events.filter((e) => e.type === 'serit').length; return { ang: 0, gas: true }; }, 2, (q, race) => { race.track.pads.push({ x: 800, y: 0, len: 170, w: 42 }); const asil = race.events.push; race.events.push = function (e) { if (e.type === 'serit') n++; return asil.apply(this, arguments); }; });
  assert.equal(n, 1);
});

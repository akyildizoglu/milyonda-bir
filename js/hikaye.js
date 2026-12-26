// Hayat hikâyesi motoru: yarışta olanlardan (yarışma huyu, sakarlıklar, derece) ilk üçün
// ve oyuncunun hayatını kurar. Hayat iyi de çıkabilir kötü de; önde bitirmek garanti değildir.
// Aynı yarış + aynı "evren" numarası aynı hikâyeyi verir.
(function (root) {
  const SP = (root.SP = root.SP || {});

  // Kötü hayat ihtimali; 0 = ilk üçe giremeyen oyuncu
  const KOTU = (SP.KOTU = { 1: 0.32, 2: 0.4, 3: 0.45, 0: 0.5 });

  const { BIRTH, HARITA, CHILD, HOBBY, ASK, DERT, TRAITS, LATE, MEET, KIN } = SP.OLAYLAR;
  const EVLI = /evlen|evlili|nikâh|düğün|sevdiği|boşan|(^| )eşi(ne|yle|nin)?[ .,]/i; // mesleğin kendi aşk hikâyesi varsa üstüne yenisi yazılmaz

  // Huy: nasıl yarıştıysan osun. ham: yarıştan ölçü, pay: altı huy yakın sıklıkta çıksın diye denge, iz: hayat penceresindeki açıklama
  const HUY = (SP.HUY = {
    zeka: { pay: -0.35, ham: (s) => s.near + s.draft * 0.6, iz: (s) => `${s.near} engeli kıl payı sıyırdı, ${Math.round(s.draft)} saniye rakiplerinin akıntısında gitti` },
    kas: { pay: 0.1, ham: (s) => s.rams + s.boost * 0.3, iz: (s) => `${s.rams} rakibini omuzladı, ${Math.round(s.boost)} saniye kuyruğuna yüklendi` },
    sanat: { pay: -0.15, ham: (s) => s.wall, iz: (s) => `Kanalın duvarlarında ${Math.round(s.wall)} saniye süzüldü` },
    karizma: { pay: 0, ham: (s) => s.lead + s.passes * 0.5, iz: (s) => `${Math.round(s.lead)} saniye önde gitti, ${s.passes} kez öne geçti` },
    mizah: { pay: -0.15, ham: (s) => s.hurt + s.bumps + s.goo + s.sikis + s.acid + s.antib, iz: (s) => `Yolda ${s.hurt + s.bumps + s.goo + s.sikis + s.acid + s.antib} kez çarptı, takıldı ya da yapıştı` },
    istah: { pay: 0.25, ham: (s) => s.atp, iz: (s) => `Yolda ${s.atp} şimşek yuttu` },
  });

  // Herkesin huy puanı yarıştaki ortalamaya göredir; rakiplerin kendi huyu biraz ağır basar.
  // Belirgin bir huyu olmayan "yok", her konuda ortalamanın üstünde olan "hepsi" olur.
  SP.temper = function (race) {
    const out = new Map(race.racers.map((r) => [r, {}]));
    for (const g of SP.GENE_IDS) {
      const v = race.racers.map((r) => HUY[g].ham(r.stats)), mean = v.reduce((a, b) => a + b, 0) / v.length, sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length) || 1;
      race.racers.forEach((r, i) => { out.get(r)[g] = (v[i] - mean) / (sd + mean * 0.08 + 0.2) + (r.ai.fav === g ? 0.6 : 0) + HUY[g].pay; });
    }
    return out;
  };
  SP.dominant = function (puan) {
    const order = SP.GENE_IDS.slice().sort((a, b) => puan[b] - puan[a]), top = puan[order[0]], low = puan[order[5]];
    return { main: top < 0.3 ? 'yok' : low > -0.35 && top - low < 1.7 ? 'hepsi' : order[0], second: puan[order[1]] > 0.2 ? order[1] : null };
  };

  // Önce istenen talih, yoksa öteki
  function pickLife(place, gene, bad, enAz, used) {
    for (const k of [bad, !bad]) {
      const pool = SP.LIVES.filter((l) => l.gene === gene && !!l.kotu === k && (l.rank === 0 || l.rank === (place || 3)) && !used.has(l.id));
      if (pool.length) return enAz(pool, (l) => l.id);
    }
    return null;
  }

  // race: bitmiş yarış, universe: "başka bir hayat" düğmesiyle artan sayı
  // İlk üç sırayla gelir; oyuncu ilk üçte değilse dördüncü olarak eklenir (place: 0)
  // ata: oyuncunun soyunda bir önceki kuşak { title, headline, chrom }, çocukluğuna bir anı bırakır
  // gordu(anahtar): oyuncu bu hayatı ya da cümleyi kaç kez gördü; en az görülenler önce gelir. Kullanılanlar izler'de döner
  SP.writeStories = function (race, universe = 0, ata = null, gordu = () => 0) {
    const rnd = SP.rng((race.seed ^ 0x5bd1e995) + universe * 7919 + Math.round(race.t * 10));
    const cast = race.order.filter((r) => r.place).sort((a, b) => a.place - b.place);
    for (const p of [race.player, race.player2]) if (p && !p.place) cast.push(p);
    const used = new Set(), usedTraits = new Set(), usedText = new Set();
    const enAz = (L, key) => { const n = L.map((v) => gordu(key(v))), az = Math.min(...n); return rnd.pick(L.filter((_, i) => n[i] === az)); };
    const fresh = (list, key = (v) => v) => { const left = list.filter((v) => !usedText.has(key(v))); const v = enAz(left.length ? left : list, key); usedText.add(key(v)); return v; };
    const unused = (list) => list.some((v) => !usedText.has(Array.isArray(v) ? v[1] : v));
    // Bir huyun olayları bittiyse başka huydan al: aynı ekranda tekrar olmasın
    const from = (book, g) => (unused(book[g]) ? book[g] : book[rnd.shuffle(SP.GENE_IDS).find((k) => unused(book[k])) || g]);

    const huy = SP.temper(race);
    const people = cast.map((r) => {
      let { main, second } = SP.dominant(huy.get(r));
      const bad = rnd.chance(KOTU[r.place]);
      let life = pickLife(r.place, main, bad, enAz, used);
      if (!life) { main = second && second !== main ? second : rnd.pick(SP.GENE_IDS); life = pickLife(r.place, main, bad, enAz, used); }
      used.add(life.id);
      return { r, main, second, life };
    });

    const shift = rnd.int(1, people.length - 1); // herkes başka birine rastlasın
    const map = race.track.map, hatira = rnd.int(0, people.length - 1); // çocukluğuna haritanın huyu bulaşan kişi
    const olaylar = (t) => (Array.isArray(t.olay) ? t.olay : t.olay[map.top.id]);
    // Yarışta en çok kiminle itiştiyse: { o, tip, rol, n }
    const hasim = (r) => {
      let best = null;
      for (const o of people) for (const tip in KIN) for (const [rol, by, to] of [['yiyen', o.r, r], ['atan', r, o.r]]) {
        const n = o.r === r ? 0 : race.izler.filter((z) => z.tip === tip && z.by === by.i && z.r === to.i).length;
        if (n > (best ? best.n : 0) && unused(KIN[tip][rol])) best = { o, tip, rol, n };
      }
      return best;
    };
    const stories = people.map((p, idx) => {
      const { r, life, main, second } = p;
      const traits = TRAITS.map((t) => ({ t, v: t.puan(r.stats, r) * (usedTraits.has(t.id) ? 0.45 : 1) }))
        .filter((x) => x.v >= 0.4 && unused(olaylar(x.t))).map((x) => ({ t: x.t, v: x.v * 0.75 ** Math.min(...olaylar(x.t).map((o) => gordu(o[1]))) })).sort((a, b) => b.v - a.v).slice(0, 2).map((x) => x.t);
      traits.forEach((t) => usedTraits.add(t.id));

      const ev = [[0, fresh(BIRTH[r.place])]];
      ev.push(fresh(idx === hatira ? HARITA[map.id] : from(CHILD, main), (v) => v[1]));
      for (const t of traits) ev.push(fresh(olaylar(t), (v) => v[1]));
      life.yas.forEach((e) => ev.push(e));
      if (ata && r === race.player) ev.push([9, SP.fill(SP.OLAYLAR.ATA[(race.seed + universe) % SP.OLAYLAR.ATA.length], Object.assign({ m: ata.title, h: ata.headline }, ata.chrom === 'X' ? { senin: 'Annen', Onun: 'Annesinin', onun_gibi: 'annesi gibi', Ondan: 'Annesinden' } : { senin: 'Baban', Onun: 'Babasının', onun_gibi: 'babası gibi', Ondan: 'Babasından' }))]);
      const h = second && second !== main ? second : rnd.pick(SP.GENE_IDS), stop = parseInt(life.son, 10) - 1; // öldükten sonra olay yazılmasın
      const evli = EVLI.test(life.yas.map((e) => e[1]).join(' '));
      if (!evli && rnd.chance(0.5)) ev.push([rnd.int(26, 36), fresh(life.kotu ? ASK.kotu : ASK.iyi)]);
      else ev.push([rnd.int(42, 47), fresh(life.kotu ? DERT.filter((d) => !evli || !EVLI.test(d)) : from(HOBBY, h))]);
      const kin = rnd.chance(0.8) ? hasim(r) : null, other = kin ? kin.o : people[(idx + shift) % people.length];
      ev.push([rnd.int(Math.min(65, stop - 4), Math.min(69, stop - 2)), SP.fill(fresh(kin ? KIN[kin.tip][kin.rol] : MEET), { o: other.r.name, m: other.life.title })]);
      if (stop >= 72) ev.push([rnd.int(72, Math.min(77, stop)), fresh(life.kotu ? LATE.kotu : LATE[r.place])]);

      ev.sort((a, b) => a[0] - b[0]);
      const line = [];
      for (const [age, text] of ev) { // aynı yaşa iki olay düşmesin
        const prev = line.length ? line[line.length - 1].age : -1;
        line.push({ age: Math.max(age, prev + 1), text });
      }

      const marks = [main === 'yok' ? 'Yarışı sakin sakin yüzerek geçti' : main === 'hepsi' ? 'Her şeyden biraz yaptı' : HUY[main].iz(r.stats)];
      const own = { sanat: ['duvarci'], kas: ['omuzcu', 'gazci'], zeka: ['kilpayi', 'beles'], karizma: ['lider'] }[main] || []; // aynı şeyi iki kez yazma
      traits.forEach((t) => { if (!own.includes(t.id)) marks.push(t.iz(r.stats, map)); });
      if (kin) marks.push(SP.fill(kin.rol === 'yiyen' ? `{o:den} ${kin.n} kez ${kin.tip === 'omuz' ? 'omuz' : 'enzim'} yedi` : `{o:e} ${kin.n} kez ${kin.tip === 'omuz' ? 'omuz attı' : 'enzim fırlattı'}`, { o: other.r.name }));

      return {
        racer: r, name: r.name, place: r.place, rank: r.place || r.rank, me: !!r.oyuncu, oyuncu: r.oyuncu, kotu: !!life.kotu, chrom: r.chrom, color: r.color, acc: r.acc,
        id: life.id, gene: main, title: life.title, headline: life.headline, hat: life.hat, hand: life.hand,
        marks, line, works: life.isler, quote: life.soz, end: life.son,
      };
    });
    return { stories, izler: [...used, ...usedText] };
  };

})(typeof globalThis !== 'undefined' ? globalThis : window);

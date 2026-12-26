// Maç spikeri: yarış olaylarını tek satırlık anlatıma çevirir.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const LINES = {
    basla: ['Ve başladı! 250 milyon sperm, tek yumurta!', 'Kuyruklar çalıştı, yarış başladı sayın seyirciler!'],
    roket: ['{r} roket gibi çıktı! Bu bir start değil, kaçış!'],
    erken: ['{r} erken bastı, kuyruğu birbirine dolandı.'],
    lider: ['{r} öne geçti! Arkası sperm denizi!', 'Yeni lider {r}! Arkasında 250 milyon kıskanç bakış.', '{r} zirvede! Kuyruğuna sağlık.'],
    gecis: ['{r}, {n}. sıraya yükseldi!', '{r} bir kişiyi daha geride bıraktı, şimdi {n}.'],
    carpma: ['{r} duvara çarptı. Duvar yumuşak, gururu değil.', '{r} virajı alamadı, viraj {r:i} aldı.', '{r:den} duvara sıcak bir selam!'],
    yakala: ['Akyuvar {r:i} tuttu, {r} silkelenip kaçtı!', '{r} kimlik göstermeden sıyrıldı!', 'Güvenlik {r:in} kuyruğuna asıldı, tutamadı.'],
    yapis: ['{r} mukus perdesine tosladı! Kapı yandaydı sayın seyirciler.', '{r} perdeyi yüzüyle açmayı denedi. Olmadı.'],
    sikis: ['Kas {r:i} kıstırdı! {r} macun gibi çıktı.', '{r} kapanan kasa denk geldi. Kapı da kapıydı.'],
    girdap: ['{r} bez ağzına düştü, üç tur atıp çıktı.', 'Girdap {r:i} yuttu, tadını beğenmedi.'],
    vurus: ['{by:den} tam isabet! {r} sendeledi.', 'Enzim {r:i} buldu, {by} gülüyor!'],
    omuz: ['{by} omzu koydu, {r} kenara!', '{by} geliyorum demedi, {r} yana savruldu!'],
    supur: ['{r} sürüyü bilye gibi dağıttı!', '{r} kalabalığa “yol ver” dedi, verdiler!', 'Strayk! {r} sürünün ortasından geçti!'],
    tosla: ['{r} kalabalığa daldı, “pardon” diye diye ilerliyor.', '{r} metrobüs saatine denk geldi.'],
    asit: ['{r} asit baloncuğuna girdi. Mis gibi yandı.', 'Cos diye bir ses geldi, {r} bu.'],
    antikor: ['{r:in} üstüne antikor yapıştı. Turbo silkeler.'],
    havalan: ['{r} uçuyor! Aşağısı asit!', '{r} havada! Kemerleri bağlayın.'],
    turbo: ['{r} enerjiyi yuttu, kuyruk görünmüyor!'],
    kalkan: ['{r} zırhlandı! Önüne çıkan düşünsün!'],
    enzim: ['{r} enzim püskürttü, önü bir anda açıldı!'],
    dalgaUyari: ['Kasılma geliyor! Dalga değince turboya bas!'],
    dalga: ['{r} dalgaya bindi, sörf tahtası yok ama stil var!'],
    top: ['{r} yoldaki yuvarlağa tosladı!'],
    gayzer: ['{r} deliğe denk geldi, asansör oldu!', 'Fışş! {r} havalandı!'],
    uyandi: ['{r} akyuvarı uyandırdı!'],
    delme: ['{r} yumurtanın kapısında, zarı zorluyor!'],
    dolle: ['{r} İÇERİDE! Zar kapandı, yarış bitti!'],
  };
  // Öncelik: büyük olan ekrandakini keser
  const PRI = { basla: 4, roket: 4, erken: 4, dolle: 6, delme: 3, dalgaUyari: 5, yakala: 3, vurus: 2, lider: 2, omuz: 1, supur: 1, tosla: 1, carpma: 1, yapis: 1, asit: 1, antikor: 1, havalan: 0, dalga: 1, top: 2, gayzer: 2, sikis: 3, girdap: 2, uyandi: 3, turbo: 1, kalkan: 1, enzim: 1, gecis: 0 };
  const MINE = ['gecis', 'supur', 'tosla', 'antikor', 'dalga', 'turbo', 'kalkan', 'enzim', 'omuz', 'asit', 'delme', 'havalan', 'top', 'gayzer', 'sikis', 'girdap']; // sadece oyuncuya olunca

  SP.Announcer = function (el) {
    let until = 0, pri = 0, now = 0; const used = {};
    function say(text, p = 1, dur = 2.6) { if (now < until && p <= pri) return; el.textContent = text; until = now + dur; pri = p; }
    return {
      reset() { el.textContent = ''; until = now = pri = 0; },
      say,
      tick(dt) { now += dt; if (now > until && el.textContent) { el.textContent = ''; pri = 0; } },
      event(e, race) {
        let type = e.type; const me = e.r === race.player || e.by === race.player;
        if (type === 'guc') type = e.kind;
        if (!(type in PRI)) return;
        let p = PRI[type];
        if (!me && MINE.includes(type)) return;
        if (type === 'havalan' && !e.big) return;
        if (type === 'dalga' && !e.surf) return;
        if (type === 'dalgaUyari' && !SP.dalgaDuyulur(race)) return;
        if (type === 'supur' && e.n !== 4) return;
        if (me) p += 1;
        const key = type, list = race.track.map.soz[key] || LINES[key]; // haritanın kendi sözü varsa o
        used[key] = (used[key] ?? Math.floor(Math.random() * list.length)) + 1;
        say(SP.fill(list[used[key] % list.length], { r: e.r ? e.r.name : '', by: e.by ? e.by.name : '', n: e.rank }), p, p > 4 ? 3.4 : 2.5);
      },
    };
  };
  // Dalga haberi yalnızca oyuncu dalganın geçeceği yerdeyse verilir; yumurtanın başında turbo değil dokunma vakti
  SP.dalgaDuyulur = (race) => [race.player, race.player2].some((p) => p && !p.place && p.x > race.track.dalga.x0 - 300 && p.x < Math.min(race.track.dalga.x1, race.track.lay.arena));
  SP._lines = LINES;
})(typeof globalThis !== 'undefined' ? globalThis : window);

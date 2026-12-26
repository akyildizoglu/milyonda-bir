// Oyunun sabit verileri: huylar, güçler, yarışçılar, zorluklar, simgeler.
(function (root) {
  const SP = (root.SP = root.SP || {});

  // 24x24 kutuya çizilmiş simgeler; hem canvas (Path2D) hem SVG kullanır.
  SP.ICONS = {
    zeka: 'M12 2a7 7 0 0 0-4.2 12.600c.7.6 1.200 1.400 1.200 2.400h6c0-1 .5-1.800 1.200-2.400A7 7 0 0 0 12 2zM9 18.200h6V20H9zM10 21h4v1.500h-4z',
    kas: 'M1.500 9.500H4V7h3v3.700h10V7h3v2.500h2.500v5H20V17h-3v-3.700H7V17H4v-2.500H1.500z',
    sanat: 'M9 3.500L20 1.500V15.500a3.500 3.500 0 1 1-2.500-3.350V6.200L11.500 7.300v11.200A3.500 3.500 0 1 1 9 15.150z',
    karizma: 'M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-.9z',
    mizah: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.500 7a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600zM15.500 7a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600zM6 13h12a6 6 0 0 1-12 0z',
    istah: 'M4.500 2H6v6h1V2h1.500v6h1V2H11v7.500a3.200 3.200 0 0 1-2 3V22H6.500v-9.500a3.200 3.200 0 0 1-2-3zM15 2c3 0 4.500 3 4.500 7 0 2.500-.8 4-2 4.600V22H15z',
    atp: 'M13.500 1L4 13.500h6L8.500 23 20 9.500h-7z',
    turbo: 'M1.500 4h5l7 8-7 8h-5l7-8zM10.500 4h5l7 8-7 8h-5l7-8z',
    kalkan: 'M12 1.500l9 3.500v6.500c0 5.500-3.800 9.300-9 11-5.200-1.700-9-5.500-9-11V5z',
    enzim: 'M15.500 5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM1 7.500h7l-1.500 2H1zM0 11.200h6v2H0zM1 15h5.500L8 17H1z',
    ses: 'M3 9v6h4l6 5V4L7 9zM15.500 8a5 5 0 0 1 0 8zM15.500 3.500a9 9 0 0 1 0 17v-2.300a7 7 0 0 0 0-12.400z',
    sessiz: 'M3 9v6h4l6 5V4L7 9zM15 9.400L16.400 8 19 10.600 21.600 8 23 9.400 20.400 12l2.600 2.600-1.400 1.400-2.600-2.600-2.600 2.600L15 14.600l2.600-2.600z',
    dur: 'M6 4h4v16H6zM14 4h4v16h-4z',
    ayar: 'M10.300 1.500h3.400l.6 2.700 1.700.7 2.400-1.500 2.400 2.400-1.500 2.400.7 1.700 2.700.6v3.400l-2.700.6-.7 1.700 1.500 2.400-2.400 2.400-2.400-1.500-1.700.7-.6 2.700h-3.400l-.6-2.700-1.700-.7-2.400 1.500-2.400-2.400 1.500-2.400-.7-1.700-2.700-.6v-3.400l2.700-.6.7-1.700L3.200 5.800l2.400-2.400L8 4.900l1.700-.7zM12 8.300a3.700 3.700 0 1 0 0 7.400 3.700 3.700 0 0 0 0-7.400z',
    takvim: 'M6.500 1.500h2.200V4h6.600V1.500h2.200V4H20a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2.500zM4.500 9.500v10h15v-10z',
    kupa: 'M6 2h12v2h4v3.500a5 5 0 0 1-4.700 5A6.500 6.500 0 0 1 13.200 16v3H17v3H7v-3h3.800v-3a6.500 6.500 0 0 1-4.100-3.500A5 5 0 0 1 2 7.500V4h4zM4 6v1.500a3 3 0 0 0 2 2.800V6zM18 6v4.300a3 3 0 0 0 2-2.800V6z',
    paylas: 'M12 1.500l5.500 5.500-1.600 1.600-2.700-2.700V15h-2.400V5.900L8.100 8.600 6.500 7zM4 11h3.500v2.300H6.300v6.400h11.400v-6.400h-1.200V11H20v11H4z',
    rozet: 'M12 1.500l2.600 2 3.200-.2.9 3.100 2.700 1.800-1.200 3 1.200 3-2.700 1.800-.6 2V22.500L12 20l-6.100 2.500V18l-.6-2-2.700-1.800 1.200-3-1.200-3 2.700-1.800.9-3.100 3.200.2zM12 7a4.200 4.200 0 1 0 0 8.400A4.200 4.200 0 0 0 12 7z',
    kitap: 'M3 3h7a2.500 2.500 0 0 1 2 1 2.500 2.500 0 0 1 2-1h7v16h-7.500a1.500 1.500 0 0 0-1.500 1.200A1.500 1.500 0 0 0 10.500 19H3zM5.200 5.200v11.600h5.600V6.500a1.300 1.300 0 0 0-1.300-1.300zM18.800 5.200h-4.300a1.300 1.300 0 0 0-1.300 1.300v10.300h5.600z',
    sperm: 'M7.500 2.500a6 5 45 0 1 5.300 8.900c1.300 1 2.200 2 1.300 3.500-1 1.600.3 2 1.500 1.700 2-.5 3.200.6 2.900 2.300-.2 1 .6 1.300 2.500 1l.4 2.300c-3.500.7-5.700-.6-5.300-3.200-3 .6-5-1.300-4-3.900.3-.8 0-1.300-.9-2A6 5 45 0 1 2.500 7.500a5.600 5.600 0 0 1 5-5zM6.700 5.500a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400z',
    kilit: 'M12 1.500A5.500 5.500 0 0 1 17.500 7v3H19a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 19 22H5a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 5 10h1.500V7A5.500 5.500 0 0 1 12 1.500zM12 4a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3z',
    ev: 'M12 2l10 9h-3v10.500h-5.200v-6.500h-3.600v6.500H5V11H2z',
    yon: 'M7.500 5v4.500h9V5L23.500 12l-7 7v-4.500h-9V19L.500 12z',
    tik: 'M9.200 19.500L2.500 12.800l2.700-2.700 4 4L18.800 4.500l2.700 2.700z',
    ekran: 'M2.500 2.500H10v3H5.500V10h-3zM14 2.500h7.500V10h-3V5.500H14zM2.500 14h3v4.500H10v3H2.500zM18.500 14h3v7.500H14v-3h4.500z',
    evren: 'M12 4.500a7.500 7.500 0 0 1 7.300 5.800l2.200-.8-1.500 5.800-5-3.200 2-.7A5.100 5.100 0 0 0 7.500 9.700L5.300 8.400A7.500 7.500 0 0 1 12 4.500zM4.200 8.900l5 3.200-2 .7a5.100 5.100 0 0 0 9.300 1.500l2.200 1.300A7.500 7.500 0 0 1 4.700 13.700l-2.200.8z',
    kalp: 'M12 21.500C5 15.500 1.500 12.300 1.500 8A5.600 5.600 0 0 1 12 5.300 5.600 5.600 0 0 1 22.500 8c0 4.300-3.500 7.500-10.500 13.500z',
    biber: 'M14.200 5.200c-.2-1.800.8-3.400 2.800-4l.8 1.900c-.8.3-1.200.9-1.200 1.700 2.900.4 4.600 2.500 4.300 5.800C20.300 17 13.500 22 3 22.500c5-2.300 7.200-5.300 7.700-10.200.3-3.500 1.200-5.900 3.500-7.100z',
    virus: 'M10.700 1h2.600v3.100a8 8 0 0 1 3.300 1.400l2.200-2.200 1.900 1.900-2.200 2.200a8 8 0 0 1 1.400 3.300H23v2.600h-3.100a8 8 0 0 1-1.400 3.300l2.200 2.200-1.900 1.900-2.200-2.200a8 8 0 0 1-3.300 1.400V23h-2.600v-3.100a8 8 0 0 1-3.300-1.400l-2.200 2.200-1.900-1.900 2.200-2.200a8 8 0 0 1-1.400-3.300H1v-2.600h3.100a8 8 0 0 1 1.400-3.300L3.300 5.200l1.900-1.900 2.200 2.200a8 8 0 0 1 3.300-1.400zM9.300 8.500a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM14.800 9a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zM12.500 13.500a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400z',
    ask: 'M12 20.600C6 15.700 3 12.900 3 9.300A4.700 4.700 0 0 1 12 7.100 4.700 4.700 0 0 1 21 9.300c0 3.600-3 6.400-9 11.300zM2.900 15.300L16.700 7.300 15.700 5.600 22.300 4.900 18.900 10.600 17.900 9 4.100 17 2.300 18.300.300 17.900 1.300 16.700.600 15.200z',
    fincan: 'M3 9h14v1.500h1.500a3.700 3.700 0 0 1 0 7.400h-2.100A6 6 0 0 1 11.500 21h-3A5.500 5.500 0 0 1 3 15.500zM17 12.700v3h1.400a1.500 1.500 0 0 0 0-3zM6.200 2h2v5h-2zM10.800 2h2v5h-2z',
    zar: 'M5 2.500h14A2.500 2.500 0 0 1 21.500 5v14a2.500 2.500 0 0 1-2.500 2.500H5A2.500 2.500 0 0 1 2.500 19V5A2.500 2.500 0 0 1 5 2.500zM7.500 5.700a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM16.500 5.700a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM12 10.200a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM7.500 14.700a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM16.500 14.700a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600z',
  };
  SP.svg = (name, size = 24, color = 'currentColor') =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="${color}" fill-rule="evenodd" d="${SP.ICONS[name]}"/></svg>`;

  // Huylar: yolda toplanmaz, nasıl yarıştığından çıkar (js/hikaye.js, SP.temper) ve mesleği belirler.
  SP.GENES = {
    zeka: { name: 'Zekâ', color: '#1f6fe0' },
    kas: { name: 'Kas', color: '#d92b2b' },
    sanat: { name: 'Sanat', color: '#8a3ad6' },
    karizma: { name: 'Karizma', color: '#d99a00' },
    mizah: { name: 'Mizah', color: '#0f9a6a' },
    istah: { name: 'İştah', color: '#ee6a10' },
  };
  SP.GENE_IDS = Object.keys(SP.GENES);

  // Güçler: değdiğin an kendiliğinden çalışır
  SP.POWERS = {
    turbo: { name: 'Enerji', desc: 'Kuyruğun iki kat hızlı çırpar.', color: '#ff9a1f' },
    kalkan: { name: 'Zar', desc: 'Beş saniye hiçbir şey seni durduramaz.', color: '#35d6ff' },
    enzim: { name: 'Enzim', desc: 'Önündeki engeli eritir, rakibi savurur.', color: '#a6f02a' },
  };

  // Günün kuralı: günün yarışında her gün biri geçerli olur (js/sim.js uygular)
  SP.KURALLAR = {
    simsek: { ad: 'Şimşek bolluğu', ne: 'Şimşekler iki kat enerji verir' },
    enzim: { ad: 'Enzim savaşı', ne: 'Yoldaki bütün güçler enzim' },
    akinti: { ad: 'Kuvvetli akıntı', ne: 'Herkes daha hızlı yüzer' },
    ofke: { ad: 'Öfkeli akyuvarlar', ne: 'Akyuvarlar bugün çok hızlı' },
    omuz: { ad: 'Omuz günü', ne: 'Omuz iki kat savurur' },
    kramp: { ad: 'Kas krampı', ne: 'Kaslar daha sık kapanır' },
    zar: { ad: 'Zar günü', ne: 'Yoldaki bütün güçler zar' },
  };

  SP.CLASSES = {
    dengeli: { name: 'Dengeli', desc: 'Her işten biraz anlar.', speed: 1, turn: 1, energy: 1, stat: [3, 3, 3] },
    sprinter: { name: 'Sprinter', desc: 'Düz yolda uçar, virajda dua eder.', speed: 1.04, turn: 0.8, energy: 0.92, stat: [5, 2, 2] },
    kivrak: { name: 'Kıvrak', desc: 'İğne deliğinden geçer.', speed: 0.985, turn: 1.4, energy: 1, stat: [2, 5, 3] },
    dayanikli: { name: 'Dayanıklı', desc: 'Deposu büyük, çabuk toparlanır.', speed: 0.99, turn: 0.95, energy: 1.4, stat: [2, 3, 5] },
  };

  SP.RENK_AD = { '#12b5a6': 'Turkuaz', '#ff5a5f': 'Mercan', '#2f7de1': 'Mavi', '#ffb300': 'Sarı', '#8a4be0': 'Mor', '#e84fa8': 'Pembe', '#5aa832': 'Yeşil', '#6b4a3a': 'Kahve', '#2b2f45': 'Gece', '#f2c230': 'Altın', '#f4eee2': 'İnci', '#b7e23b': 'Fosfor', '#a3122f': 'Vişne' };
  SP.COLORS = Object.keys(SP.RENK_AD);
  SP.ACCS = { yok: 'Sade', kep: 'Kep', gozluk: 'Güneş gözlüğü', bandana: 'Bandana', papyon: 'Papyon', tac: 'Taç', kask: 'Kask', kulaklik: 'Kulaklık', pervane: 'Pervaneli şapka', simit: 'Can simidi', asci: 'Aşçı şapkası', viking: 'Viking miğferi', fanus: 'Dalgıç fanusu', hale: 'Hale', huni: 'Huni', kovboy: 'Kovboy şapkası', takke: 'Gece takkesi', gul: 'Gül' }; // sıra bozulmasın: paylaşılan kodlar numarasını taşır
  SP.IZLER = { yok: 'İz yok', baloncuk: 'Baloncuk', yildiz: 'Yıldız', kalp: 'Kalp', gokkusagi: 'Gökkuşağı', alev: 'Alev', simsek: 'Şimşek' }; // kuyruk izi: yalnız süs

  SP.RIVALS = [
    { id: 'tayfun', name: 'Tayfun', nick: 'Turbo Tayfun', chrom: 'Y', color: '#ff4b3e', acc: 'kask', fav: 'kas', speed: 1.03, turn: 0.85, energy: 1, aggr: 0.5, skill: 0.62, line: 'Fren mi? O ne?' },
    { id: 'feride', name: 'Feride', nick: 'Filozof Feride', chrom: 'X', color: '#3c8dff', acc: 'gozluk', fav: 'zeka', speed: 0.995, turn: 1.15, energy: 1, aggr: 0.2, skill: 0.92, line: 'Kazanmak nedir ki? Ama kazanacağım.' },
    { id: 'tuncay', name: 'Tuncay', nick: 'Torpilli Tuncay', chrom: 'Y', color: '#f2b705', acc: 'papyon', fav: 'karizma', speed: 1, turn: 1, energy: 1, aggr: 0.4, skill: 0.72, line: 'Dayım yumurtalıkta müdür.' },
    { id: 'defne', name: 'Defne', nick: 'Diva Defne', chrom: 'X', color: '#ec4fb0', acc: 'tac', fav: 'sanat', speed: 1.01, turn: 1.05, energy: 0.95, aggr: 0.35, skill: 0.78, line: 'Işığı bana tutun.' },
    { id: 'kemal', name: 'Kemal', nick: 'Geç Kalan Kemal', chrom: 'Y', color: '#8ccf2f', acc: 'kep', fav: 'mizah', speed: 1.04, turn: 1, energy: 1.05, aggr: 0.3, skill: 0.74, late: 1.1, line: 'Başladı mı? Neyse, yetişirim.' },
    { id: 'osman', name: 'Osman', nick: 'Obur Osman', chrom: 'Y', color: '#ff8a1f', acc: 'kulaklik', fav: 'istah', speed: 0.98, turn: 0.9, energy: 1.45, aggr: 0.25, skill: 0.7, line: 'Yolda büfe var mı?' },
    { id: 'kubra', name: 'Kübra', nick: 'Kaos Kübra', chrom: 'X', color: '#7a4be0', acc: 'bandana', fav: null, speed: 1.005, turn: 1.1, energy: 1, aggr: 1, skill: 0.76, line: 'Arkama geçme. Önüme de geçme.' },
  ];

  // “Hangisi benim?” dedirtmemek için: rengi oyuncununkine yakın rakip, boştaki en farklı renge geçer
  const uzak = (a, b) => { const [r, g, m] = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)); return Math.hypot(r * 1.4, g * 2, m * 1.5); };
  SP.renkAyir = function (rakipler, benim) {
    benim = benim.filter(Boolean);
    const alinan = [...benim, ...rakipler.map((r) => r.color)];
    return rakipler.map((r) => {
      if (Math.min(...benim.map((c) => uzak(c, r.color))) > 120) return r;
      const color = [SP.COLORS[0], '#2b2f45', '#6b4a3a', ...SP.COLORS].map((c) => [c, Math.min(...alinan.map((o) => uzak(c, o)))]).find(([, d]) => d > 105)?.[0] || r.color;
      alinan.push(color); return Object.assign({}, r, { color });
    });
  };

  SP.DIFFS = {
    kolay: { name: 'Kolay', desc: 'Rakipler daha uykulu.', ai: 0.7, band: 0.1, drill: 0.17, hazard: 0.65 },
    normal: { name: 'Normal', desc: 'Dişe diş yarış.', ai: 0.825, band: 0.1, drill: 0.23, hazard: 0.9 },
    zor: { name: 'Zor', desc: 'Kimse sana acımaz.', ai: 0.865, band: 0.09, drill: 0.28, hazard: 1.15 },
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

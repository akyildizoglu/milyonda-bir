// Yarışlar arasında süren şeyler: günün yarışı, hayalet, meydan okuma kodu, görevler ve kupa.
// DOM'a ve depoya dokunmaz; kaydı js/oyun.js tutar.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const { clamp, lerp } = SP;

  // Parkur üretimi değişince artar: eski kodlar başka bir parkura düşmesin diye reddedilir
  const PARKUR = (SP.PARKUR = 1);
  // Kodun içindeki harita numarası. Yeri değişmez: yeni harita sona yazılır, kaldırılan (uyku) burada kalır
  const HARITA_NO = ['sakin', 'kebap', 'nezle', 'uyku', 'kahve', 'ask'];

  // ───────── Günün yarışı: aynı gün herkese aynı parkur ─────────
  const ILK_GUN = Date.UTC(2026, 11, 25);
  SP.gun = function (d = new Date()) {
    const no = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - ILK_GUN) / 864e5) + 1; // cihazın kendi takvim günü
    const n = SP.MAP_IDS.length, sira = (((no * 2) % n) + n) % n; // art arda iki gün aynı harita gelmez
    const K = Object.keys(SP.KURALLAR), kural = K[((no % K.length) + K.length) % K.length];
    return { no, kural, seed: (Math.imul(no + 77, 2654435761) ^ 0x3f1d) >>> 0, harita: SP.MAP_IDS[sira], diff: 'normal', ad: d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) };
  };
  // Üst üste kaç gün koşuldu. kayit: { son: gün no, seri: n }
  SP.gunSerisi = (kayit, no) => (!kayit || !kayit.son ? { son: no, seri: 1 } : kayit.son === no ? kayit : { son: no, seri: kayit.son === no - 1 ? kayit.seri + 1 : 1 });

  // ───────── Hayalet: yolun düzenli aralıklarla alınmış izi ─────────
  const ARALIK = (SP.ARALIK = 0.6); // saniye
  SP.Izci = function () {
    const iz = []; let n = 0;
    return { iz, adim(race) { while (race.t >= n * ARALIK - 1e-6 && n < 400) { iz.push(Math.round(race.player.x), Math.round(race.player.y)); n++; } } };
  };
  // t anındaki yer; aradaki noktalar yumuşak eğriyle bulunur
  SP.hayaletAt = function (g, t) {
    const L = g.iz, n = L.length / 2, q = clamp(t / ARALIK, 0, n - 1), i = Math.min(n - 2, Math.floor(q)), u = q - i, at = (k, c) => L[clamp(k, 0, n - 1) * 2 + c];
    if (n < 2) return { x: L[0] || 0, y: L[1] || 0 };
    const f = (c) => { const a = at(i - 1, c), b = at(i, c), d = at(i + 1, c), e = at(i + 2, c); return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u); };
    return { x: f(0), y: f(1) };
  };
  // Oyuncu hayaletin kaç saniye gerisinde (eksi: önünde)
  SP.hayaletFark = function (g, x, t) {
    const L = g.iz, n = L.length / 2; let i = g.i || 0; if (i && L[i * 2] > x) i = 0; while (i < n - 2 && L[i * 2 + 2] < x) i++; g.i = i;
    return t - (i + clamp((x - L[i * 2]) / Math.max(1, L[i * 2 + 2] - L[i * 2]), 0, 1)) * ARALIK;
  };
  // Yüksekliği kayda girmez, yolun biçiminden bulunur: çukurun üstünden uçar, kıvrımdan sıçrar
  SP.hayaletH = function (T, x, y = 0) {
    const c = SP.gapAt(T, x); if (c) { const q = (x - c.a) / (c.b - c.a); return 95 * 4 * q * (1 - q); }
    for (const p of T.ramps) if (Math.abs(y - p.y) < p.w + 8 && x > p.x && x < p.x + p.len + 360) { const q = (x - p.x) / p.len; if (q < 1) return p.top * q; const u = (x - p.x - p.len) / 360; return p.top * (1 - u) + 58 * 4 * u * (1 - u); }
    return 0;
  };

  // ───────── Meydan okuma kodu ─────────
  // Parkurun tohumu, süre, isim ve hayalet; adres çubuğuna sığacak kadar kısa (≈250 harf)
  const HARF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', DIFF = ['kolay', 'normal', 'zor'];
  const metne = (b) => { let s = ''; for (let i = 0; i < b.length; i += 3) { const v = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0); s += HARF[v >> 18] + HARF[(v >> 12) & 63] + (i + 1 < b.length ? HARF[(v >> 6) & 63] : '') + (i + 2 < b.length ? HARF[v & 63] : ''); } return s; };
  const baytlara = (s) => { const b = []; for (let i = 0; i < s.length; i += 4) { const q = [0, 1, 2, 3].map((k) => (i + k < s.length ? HARF.indexOf(s[i + k]) : 0)), v = (q[0] << 18) | (q[1] << 12) | (q[2] << 6) | q[3]; b.push(v >> 16); if (i + 2 < s.length) b.push((v >> 8) & 255); if (i + 3 < s.length) b.push(v & 255); } return b; };
  const ozet = (b, n) => { let a = 7, c = 3; for (let i = 0; i < n; i++) { a = (a * 31 + b[i]) & 0xff; c = (c + a + i) & 0xff; } return [a, c]; };
  const temizAd = (s) => Array.from(String(s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, '').trim()).slice(0, 14).join('') || 'Biri';

  SP.kodYaz = function ({ harita, diff, kural = '', seed, sure, yer, ad, color, acc, iz }) {
    const ACC = Object.keys(SP.ACCS), t = Math.round(clamp(sure, 0, 655) * 100), isim = Array.from(new TextEncoder().encode(temizAd(ad))).slice(0, 40);
    const b = [PARKUR, (HARITA_NO.indexOf(harita) << 4) | DIFF.indexOf(diff), seed >>> 24, (seed >>> 16) & 255, (seed >>> 8) & 255, seed & 255, t >> 8, t & 255, (clamp(yer, 1, 8) << 4) | (Math.max(0, SP.COLORS.indexOf(color)) & 15), Math.max(0, ACC.indexOf(acc)) | ((Object.keys(SP.KURALLAR).indexOf(kural) + 1) << 5), isim.length, ...isim]; // aksesuar 5, kural 3 bit
    const n = Math.min(200, iz.length / 2), y8 = (y) => clamp(Math.round(y / 4) + 128, 0, 255); let x = -2 * clamp(Math.round(-iz[0] / 2), 0, 255);
    b.push(n, -x / 2, y8(iz[1]));
    for (let i = 1; i < n; i++) { const d = clamp(Math.round((iz[i * 2] - x) / 3), 0, 255); x += d * 3; b.push(d, y8(iz[i * 2 + 1])); } // yuvarlama hatası bir sonrakine aktarılır
    return metne([...b, ...ozet(b, b.length)]) + 'k'; // sondaki harf: bağlantı algılayıcılar tireyle biten adresi kırpıyor
  };
  function coz(s) {
    const b = baytlara(s), n = b.length - 2; if (n < 16) return null; const o = ozet(b, n); if (o[0] !== b[n] || o[1] !== b[n + 1]) return null;
    if (b[0] !== PARKUR) return { eski: true };
    const harita = HARITA_NO[b[1] >> 4], diff = DIFF[b[1] & 15], L = b[10], k = 11 + L, m = b[k]; if (!harita || !diff || !(m > 1) || k + 1 + m * 2 !== n) return null;
    if (!SP.MAPS[harita]) return { eski: true };
    const ad = temizAd(new TextDecoder().decode(new Uint8Array(b.slice(11, k)))), iz = [-2 * b[k + 1], (b[k + 2] - 128) * 4];
    for (let i = 1; i < m; i++) iz.push(iz[i * 2 - 2] + b[k + 1 + i * 2] * 3, (b[k + 2 + i * 2] - 128) * 4);
    return { harita, diff, seed: ((b[2] << 24) | (b[3] << 16) | (b[4] << 8) | b[5]) >>> 0, sure: ((b[6] << 8) | b[7]) / 100, yer: clamp(b[8] >> 4, 1, 8), color: SP.COLORS[b[8] & 15] || SP.COLORS[0], acc: Object.keys(SP.ACCS)[b[9] & 31] || 'yok', kural: Object.keys(SP.KURALLAR)[(b[9] >> 5) - 1] || '', ad, iz };
  }
  // Yapıştırılan mesajın içinden kodu bulur. Yoksa null, eski sürümünse { eski: true }
  SP.kodOku = function (metin) {
    for (const s of String(metin || '').slice(0, 5000).match(/[A-Za-z0-9_-]{24,}/g) || []) { try { const k = s.endsWith('k') && coz(s.slice(0, -1)); if (k) return k; } catch (e) { /* bozuk kod */ } }
    return null;
  };

  // Hangi derece daha iyi: önce galibiyet, galipler arasında süre, ötekilerde sıra
  SP.derece = (d) => (d.yer === 1 ? 1000 - d.sure : 100 - d.yer);
  SP.dahaIyi = (a, b) => !b || SP.derece(a) > SP.derece(b);

  // ───────── Soy: ilk üçe girdikçe kuşak sürer, giremeyince yeni soy başlar ─────────
  // k: { dal: son kuşaklar, n: kaçıncı kuşak, en: en uzunu, bitti: az önce kopan soyun boyu }; kisi: { yer, id, ad, chrom, color, acc }
  SP.soyIsle = function (k, kisi) {
    const o = k || { dal: [], n: 0, en: 0 }; if (!(kisi.yer >= 1 && kisi.yer <= 3)) return { dal: [], n: 0, en: o.en, bitti: o.n };
    return { dal: [...o.dal, kisi].slice(-12), n: o.n + 1, en: Math.max(o.en, o.n + 1), bitti: 0 };
  };

  // ───────── Ezeli rakip: en çok burun buruna bitirdiğin ─────────
  // k: { rakip kimliği: [sen öndeydin, o öndeydi, burun buruna] }
  SP.rakipIsle = function (k, race) {
    const p = race.player.rank, y = Object.assign({}, k); for (const r of race.racers) if (!r.isPlayer) { const [a, b, c] = y[r.id] || [0, 0, 0]; y[r.id] = [a + (r.rank > p), b + (r.rank < p), c + (Math.abs(r.rank - p) === 1)]; } return y;
  };
  // Ne kadar az kalmıştı: bir daha denemek isteten tek cümle
  SP.azKaldi = function (race) {
    const p = race.player, L = race.track.lay, iki = race.order[1];
    if (race.order[0] === p) return iki.drill && iki.progress > 0.8 ? SP.fill('{a:e} kıl payı fark attın', { a: iki.name }) : '';
    if (p.drill) return p.progress >= 0.5 ? SP.fill(p.place ? 'Birinciliği yüzde {n:de} kaçırdın' : 'Zarı delerken yüzde {n:de} kaldın', { n: Math.min(99, Math.round(p.progress * 100)) }) : '';
    const sn = Math.max(0.1, (L.eggX - L.eggR - p.x) / 600); return sn < 2.5 ? `Yumurtaya ${sn.toFixed(1).replace('.', ',')} saniye kalmıştı` : '';
  };
  SP.ezeli = function (k) {
    let en = null; for (const r of SP.RIVALS) { const v = (k || {})[r.id]; if (v && v[1] && v[2] >= 3 && (!en || v[2] > en.yakin)) en = { id: r.id, ad: r.name, sen: v[0], o: v[1], yakin: v[2] }; } return en;
  };

  // ───────── Kupa: beş harita, beş yarış, tek şampiyon ─────────
  const PUAN = (SP.KUPA_PUAN = [10, 8, 6, 5, 4, 3, 2, 1]);
  SP.kupaKur = (diff, seed) => ({ diff, seed: seed >>> 0, i: 0, haritalar: SP.rng(seed).shuffle(SP.MAP_IDS), puan: {}, son: {}, stats: {}, izler: [] });
  SP.kupaIsle = function (K, race) {
    race.order.forEach((r, i) => {
      K.puan[r.id] = (K.puan[r.id] || 0) + PUAN[i]; K.son[r.id] = PUAN[i];
      const s = (K.stats[r.id] = K.stats[r.id] || {}); for (const k in r.stats) s[k] = k === 'top' || k === 'worst' || k === 'seri' ? Math.max(s[k] || 0, r.stats[k]) : (s[k] || 0) + r.stats[k];
    });
    K.izler.push(...race.izler); K.i++;
    return K;
  };
  // Eşit puanda son yarışta önde olan üstte
  SP.kupaSira = (K, race) => race.order.slice().sort((a, b) => K.puan[b.id] - K.puan[a.id]);
  // Son yarışı kupa sonucuna çevirir ki hayatlar beş yarışın toplamından yazılsın
  SP.kupaBitir = function (K, race) {
    race.order = SP.kupaSira(K, race); race.izler = K.izler;
    race.order.forEach((r, i) => { r.rank = i + 1; r.place = i < 3 ? i + 1 : 0; Object.assign(r.stats, K.stats[r.id]); });
    return race;
  };

  // ───────── Görevler: her biri görünüşe bir şey katar, yarışa etkisi yoktur ─────────
  // o: { r, s, race, yer, gunSeri, meydan, kupa, haritalar }
  const ILK3 = (o) => o.yer >= 1 && o.yer <= 3;
  SP.GOREVLER = [
    { id: 'dogum', ad: 'İlk kulaç', ne: 'Bir yarışı bitir', odul: ['iz', 'baloncuk'], olur: () => true },
    { id: 'galip', ad: 'Milyonda bir', ne: 'Bir yarış kazan', odul: ['acc', 'pervane'], olur: (o) => o.yer === 1 },
    { id: 'geriden', ad: 'Küllerinden', ne: 'Sonuncu sıraya düş, yine de ilk üçe gir', odul: ['acc', 'simit'], olur: (o) => ILK3(o) && o.s.worst === 8 },
    { id: 'kilpayi', ad: 'Saç teli', ne: 'Bir yarışta 8 engeli kıl payı sıyır', odul: ['iz', 'yildiz'], olur: (o) => o.s.near >= 8, say: (o) => [o.s.near, 8] },
    { id: 'obur', ad: 'Obur', ne: 'Bir yarışta 35 şimşek yut', odul: ['acc', 'asci'], olur: (o) => o.s.atp >= 35, say: (o) => [o.s.atp, 35] },
    { id: 'omuz', ad: 'Müsaadenizle', ne: 'Bir yarışta 7 kez omuz at', odul: ['acc', 'viking'], olur: (o) => o.s.rams >= 7, say: (o) => [o.s.rams, 7] },
    { id: 'supur', ad: 'Yol açın', ne: 'Bir yarışta 12 yorgun spermi savur', odul: ['color', '#f4eee2'], olur: (o) => o.s.supur >= 12, say: (o) => [o.s.supur, 12] },
    { id: 'gezgin', biriken: 1, ad: 'Gezgin', ne: 'Beş haritanın hepsinde ilk üçe gir', odul: ['acc', 'fanus'], olur: (o) => SP.MAP_IDS.every((m) => o.haritalar[m]), say: (o) => [SP.MAP_IDS.filter((m) => o.haritalar[m]).length, SP.MAP_IDS.length] },
    { id: 'temiz', ad: 'Melek gibi', ne: 'En çok iki kez çarparak ilk üçe gir', odul: ['acc', 'hale'], olur: (o) => ILK3(o) && o.s.bumps + o.s.goo + o.s.sikis + o.s.hurt + o.s.acid <= 2 },
    { id: 'gunluk', biriken: 1, ad: 'Müdavim', ne: 'Günün yarışını üç gün üst üste koş', odul: ['iz', 'kalp'], olur: (o) => o.gunSeri >= 3, say: (o) => [o.gunSeri, 3] },
    { id: 'zorlu', ad: 'Acımasız', ne: 'Zor rakiplere karşı kazan', odul: ['iz', 'gokkusagi'], olur: (o) => o.yer === 1 && o.race.diff === 'zor' },
    { id: 'meydan', ad: 'Hodri meydan', ne: 'Bir meydan okumada arkadaşını geç', odul: ['color', '#2b2f45'], olur: (o) => o.meydan },
    { id: 'kupa', ad: 'Kupa beyi', ne: 'Kupayı kazan', odul: ['color', '#f2c230'], olur: (o) => o.kupa === 1 },
    // Zamana yayılanlar
    { id: 'seri', biriken: 1, ad: 'Durdurulamaz', ne: 'Üst üste üç yarış kazan', odul: ['iz', 'alev'], olur: (o) => o.galip >= 3, say: (o) => [o.galip, 3] },
    { id: 'sessiz', ad: 'Parmak ucunda', ne: 'Turboya en çok üç saniye basıp ilk üçe gir', odul: ['acc', 'takke'], olur: (o) => ILK3(o) && o.s.boost <= 3 },
    { id: 'bekar', ad: 'Müzmin bekâr', ne: 'Sevgililer Günü’nde kimse sana sarılmadan kazan', odul: ['acc', 'gul'], olur: (o) => o.yer === 1 && o.race.harita === 'ask' && o.s.sarildi === 0 },
    { id: 'koklu', biriken: 1, ad: 'Köklü aile', ne: 'Soyunu beş kuşak sürdür', odul: ['acc', 'kovboy'], olur: (o) => o.kusak >= 5, say: (o) => [o.kusak, 5] },
    { id: 'nufus', biriken: 1, ad: 'Nüfus memuru', ne: 'Hayatlar albümünde 60 ayrı hayat topla', odul: ['acc', 'huni'], olur: (o) => o.album >= 60, say: (o) => [o.album, 60] },
    { id: 'dalgaci', biriken: 1, ad: 'Dalgacı', ne: 'Toplam 20 dalgada sörf yap', odul: ['iz', 'simsek'], olur: (o) => o.toplam.surf >= 20, say: (o) => [o.toplam.surf, 20] },
    { id: 'cig', biriken: 1, ad: 'Çığ', ne: 'Toplam 150 yorgun spermi savur', odul: ['color', '#b7e23b'], olur: (o) => o.toplam.supur >= 150, say: (o) => [o.toplam.supur, 150] },
    { id: 'sampiyon', ad: 'Şampiyonlar şampiyonu', ne: 'Kupayı zor rakiplere karşı kazan', odul: ['color', '#a3122f'], olur: (o) => o.kupa === 1 && o.race.diff === 'zor' },
  ];
  // Yarıştan yarışa biriken görevlerin sayıları; al(anahtar, yoksa) kayıttan okur
  SP.birikenler = (al) => { const a = al('album', {}), t = Object.assign({ surf: 0, supur: 0, galip: 0 }, al('toplam', {})), g = al('gun', {}), s = al('soy', null); return { haritalar: al('ilk3', {}), toplam: t, galip: t.galip, kusak: s ? s.n : 0, album: SP.LIVES.filter((l) => a[l.id]).length, gunSeri: g.seri && g.seri.son >= SP.gun().no - 1 ? g.seri.seri : 0 }; };
  // Yeni başarılanları döndürür ve alinan'a ekler
  SP.gorevBak = (o, alinan) => SP.GOREVLER.filter((g) => !alinan[g.id] && g.olur(o)).map((g) => { alinan[g.id] = 1; return g; });
  // Bitmesine en az kalan görev, hiçbiri yarılanmadıysa null
  SP.gorevYakin = (o, alinan) => { let en = null; for (const g of SP.GOREVLER) if (g.say && !alinan[g.id]) { const [n, hedef] = g.say(o); if (n / hedef >= 0.5 && (!en || n / hedef > en.n / en.hedef)) en = { g, n, hedef }; } return en; };
  SP.kilitli = (tur, deger, alinan) => SP.GOREVLER.find((g) => g.odul[0] === tur && g.odul[1] === deger && !alinan[g.id]) || null;
  SP.odulAdi = (g) => (g.odul[0] === 'acc' ? SP.ACCS[g.odul[1]] : g.odul[0] === 'iz' ? `${SP.IZLER[g.odul[1]]} izi` : `${SP.RENK_AD[g.odul[1]]} rengi`);
})(typeof globalThis !== 'undefined' ? globalThis : window);

// Paylaşma: hayat kartı ve soy afişi görselleri, mesaj metni ve meydan okuma bağlantısı.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const INK = '#3b0a1c', MILK = '#fff6ea', YOLK = '#ffc93c', SHOW = '"Rammetto One", "Arial Black", sans-serif', YAZI = 'Grandstander, "Trebuchet MS", sans-serif';

  // Oyun kendi adresinde açıksa bağlantı verilir. Dosyadan ya da başka sayfanın içinden açıldıysa yalnız kod
  const adres = () => { try { return /^https?:$/.test(location.protocol) && root.top === root ? location.href.split(/[?#]/)[0] : ''; } catch (e) { return ''; } };
  const sure = (t) => SP.time(t);

  // o: { tur, ad, yer, sure, harita, hikaye, gun, seri, kod, rakip }; tur 'soy' ise { ad, n, dal: hayatlar }
  SP.paylasMetni = function (o) {
    const madalya = ['', '🥇', '🥈', '🥉'][o.yer] || '🏁', url = adres(), h = o.hikaye, derece = o.yer === 1 ? 'Yumurtayı ben kaptım' : `${o.yer}. oldum`, L = [];
    if (o.tur === 'soy') return ['🥚 Milyonda Bir', `🌳 Soyum ${o.n} kuşaktır ilk üçte`, ...o.dal.map((l, i) => `${o.n - o.dal.length + i + 1}. ${l.title}`), url].filter(Boolean).join('\n');
    if (o.tur === 'gun') L.push(`🥚 Milyonda Bir, günün yarışı #${o.gun.no}`); else if (o.tur === 'kupa') L.push('🏆 Milyonda Bir Kupası'); else L.push('🥚 Milyonda Bir');
    if (o.tur === 'iki') L.push(`👥 ${SP.fill('{a}, {b:i} geçti', { a: o.once.name, b: o.geride.name })}, skor ${Math.max(...o.skor)}-${Math.min(...o.skor)}`);
    else L.push(o.tur === 'kupa' ? `${madalya} 5 yarışın sonunda ${o.yer}. oldum` : `${madalya} ${derece} (${SP.MAPS[o.harita].name}, ${sure(o.sure)})`);
    if (o.tur === 'gun' && o.seri > 1) L.push(`🔥 ${o.seri} gün üst üste`);
    if (o.rakip) L.push(o.rakip.gecti ? `👻 ${o.rakip.ad} geride kaldı` : `👻 ${o.rakip.ad} beni geçti, rövanş isterim`);
    L.push(`👶 ${o.tur === 'iki' ? `${h.name} büyüyünce` : 'Büyüyünce'}: ${h.title}. ${h.headline}`);
    if (o.kod) L.push(url ? `Hayaletimi geçebilir misin? ${url}#d=${o.kod}` : `Hayaletimi geçebilir misin? Oyunda "Meydan oku"ya bas, bu mesajı yapıştır.\n${o.kod}`); else if (url) L.push(url);
    return L.join('\n');
  };

  const resim = (svg) => new Promise((ok, hata) => { const i = new Image(); i.onload = () => ok(i); i.onerror = hata; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="720" ')); });
  // Satırlara böler; sığmazsa yazıyı küçültür
  function yaz(c, metin, x, y, en, { boy, font, renk, satir = 3, ara = 1.16, agirlik = 400, kenar = 0 }) {
    let L; for (; ; boy *= 0.93) {
      c.font = `${agirlik} ${boy}px ${font}`; L = ['']; for (const k of metin.split(' ')) { const d = L[L.length - 1] ? `${L[L.length - 1]} ${k}` : k; if (c.measureText(d).width > en && L[L.length - 1]) L.push(k); else L[L.length - 1] = d; }
      if ((L.length <= satir && L.every((l) => c.measureText(l).width <= en)) || boy < 22) break;
    }
    if (kenar) { c.strokeStyle = '#b3173f'; c.lineWidth = kenar; L.forEach((l, i) => c.strokeText(l, x, y + boy * 0.8 + i * boy * ara)); }
    c.fillStyle = renk; L.forEach((l, i) => c.fillText(l, x, y + boy * 0.8 + i * boy * ara)); return y + L.length * boy * ara;
  }
  // Ortak zemin: arkada yüzen sürü, üstte başlık
  const W = 1080, H = 1350;
  async function tuval(baslik) {
    const cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.width = W; cv.height = H;
    if (document.fonts) await Promise.all([document.fonts.load('400 60px "Rammetto One"', 'Aşğİı'), document.fonts.load('700 40px Grandstander', 'Aşğİı')]).catch(() => {});
    c.fillStyle = '#b3173f'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { const x = SP.hash(i, 3) * W, y = SP.hash(i, 9) * H; c.globalAlpha = 0.16; SP.drawSperm(c, { x, y, ang: -0.9 + SP.hash(i, 5) * 0.5, scale: 1 + SP.hash(i, 7) * 1.3, color: '#ffd9c8', t: i }); } c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = c.lineCap = 'round';
    let b = 74; do c.font = `400 ${b}px ${SHOW}`; while (c.measureText(baslik).width > W - 120 && (b -= 4) > 30);
    c.lineWidth = 18; c.strokeStyle = INK; c.strokeText(baslik, W / 2, 118); c.fillStyle = MILK; c.fillText(baslik, W / 2, 118); return c;
  }
  const altyazi = (c, on = '') => { const url = adres().replace(/^https?:\/\//, '').replace(/\/(index\.html)?$/, ''); c.font = `700 34px ${YAZI}`; c.fillStyle = '#ffd9c8'; c.fillText(on + (url && url.length < 48 ? url : '250 milyon aday, tek yumurta'), W / 2, 1304); };
  // 1080x1350 kart: portre, meslek, başa gelen
  SP.hayatKarti = async function (o) {
    const c = await tuval('Milyonda Bir'), cv = c.canvas, h = o.hikaye;
    // Kart
    const kx = 70, ky = 168, kw = W - 140, kh = 1010; c.fillStyle = INK; c.beginPath(); c.roundRect(kx, ky + 16, kw, kh, 58); c.fill(); c.fillStyle = ['#a9efe4', YOLK, '#ffe1d6', '#f58f63'][h.place]; c.lineWidth = 11; c.beginPath(); c.roundRect(kx, ky, kw, kh, 58); c.fill(); c.stroke();
    const p = await resim(SP.portrait(h)), pb = 500, px = W / 2 - pb / 2, py = ky + 46; c.save(); c.beginPath(); c.roundRect(px, py, pb, pb, 44); c.clip(); c.drawImage(p, px, py, pb, pb); c.restore(); c.beginPath(); c.roundRect(px, py, pb, pb, 44); c.stroke();
    c.fillStyle = MILK; c.beginPath(); c.arc(px + 6, py + 12, 66, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = `400 72px ${SHOW}`; c.fillText(String(h.rank), px + 6, py + 38);
    let y = py + pb + 30; y = yaz(c, h.name, W / 2, y, kw - 90, { boy: 70, font: SHOW, renk: INK, satir: 1 }); y = yaz(c, `Büyüyünce: ${h.title}`, W / 2, y + 2, kw - 90, { boy: 44, font: YAZI, renk: INK, satir: 1, agirlik: 800 });
    const kotu = h.kotu ? 'Kötü hayat' : 'İyi hayat'; c.font = `800 34px ${YAZI}`; const g = c.measureText(kotu).width + 48; c.fillStyle = h.kotu ? '#4a5166' : '#0c7f75'; c.beginPath(); c.roundRect(W / 2 - g / 2, y + 8, g, 56, 26); c.fill(); c.fillStyle = '#fff'; c.fillText(kotu, W / 2, y + 48); y += 86;
    yaz(c, h.headline, W / 2, y, kw - 110, { boy: 52, font: SHOW, renk: INK, satir: 3 });
    c.fillStyle = MILK; c.font = `800 40px ${YAZI}`; c.fillText(o.tur === 'kupa' ? 'Kupa: beş harita, beş yarış' : `${SP.MAPS[o.harita].name}, ${sure(o.sure)}${o.tur === 'gun' ? `, günün yarışı #${o.gun.no}` : ''}`, W / 2, 1250);
    altyazi(c); return cv;
  };
  // Soy afişi: kuşaklar yılan gibi dizilir, hepsini tek bir kuyruk bağlar
  SP.soyAfisi = async function (o) {
    const c = await tuval(SP.fill('{a:in} soyu', { a: o.ad })), n = o.dal.length, en = n <= 4 ? 2 : 3, boy = Math.ceil(n / en), gx = (W - 100) / en, gy = Math.min(480, 1010 / boy), b = Math.min(gx - 60, gy - (boy > 3 ? 102 : 116), 330), y0 = 214 + (1010 - gy * boy) / 2;
    c.font = `800 44px ${YAZI}`; c.fillStyle = YOLK; c.fillText(`${o.n} kuşaktır ilk üçte`, W / 2, 184);
    const yer = o.dal.map((_, i) => { const r = Math.floor(i / en), k = i % en, son = r === boy - 1 ? n - r * en : en, kol = r % 2 ? en - 1 - k : k; return [50 + gx * (kol + 0.5) + (son < en ? (r % 2 ? -1 : 1) * ((en - son) * gx) / 2 : 0), y0 + r * gy + b / 2 + 6]; });
    const bag = new Path2D(); yer.forEach(([x, y], i) => { if (!i) return bag.moveTo(x, y); const [px, py] = yer[i - 1]; if (Math.abs(y - py) < 5) bag.bezierCurveTo(px + (x - px) * 0.4, y - 90, px + (x - px) * 0.6, y + 90, x, y); else bag.bezierCurveTo(px + (px < W / 2 ? -160 : 160), py + gy * 0.55, x + (x < W / 2 ? -160 : 160), y - gy * 0.4, x, y); });
    c.strokeStyle = INK; c.lineWidth = 34; c.stroke(bag); c.strokeStyle = MILK; c.lineWidth = 16; c.stroke(bag);
    for (let i = 0; i < n; i++) {
      const l = o.dal[i], [x, y] = yer[i], s = b / 2; c.fillStyle = c.strokeStyle = INK; c.lineWidth = 9; const p = await resim(SP.portrait(l));
      c.save(); c.beginPath(); c.roundRect(x - s, y - s, b, b, b * 0.13); c.clip(); c.drawImage(p, x - s, y - s, b, b); c.restore(); c.beginPath(); c.roundRect(x - s, y - s, b, b, b * 0.13); c.stroke();
      const q = Math.max(26, b * 0.13); c.fillStyle = YOLK; c.beginPath(); c.arc(x - s + 6, y - s + 8, q, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = `400 ${q * 1.05}px ${SHOW}`; c.fillText(String(o.n - n + i + 1), x - s + 6, y - s + 8 + q * 0.38);
      yaz(c, l.title, x, y + s + 14, gx - 24, { boy: boy > 3 ? 30 : boy > 2 ? 34 : 42, font: YAZI, renk: MILK, satir: 2, ara: 1.08, agirlik: 800, kenar: 16 });
    }
    altyazi(c, 'Milyonda Bir, '); return c.canvas;
  };
  SP.oyunAdresi = adres;
})(typeof globalThis !== 'undefined' ? globalThis : window);

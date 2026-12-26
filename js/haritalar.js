// Haritalar: yol hep aynı yolculuk (asit geçidi, serviks, rahim, fallop tüpü, yumurta), değişen vücudun günü.
// Kanalı ve engelleri buradaki tarife göre js/parkur.js üretir; engellerin türü, dizilişi ve yeri her yarışta yeniden çekilir.
//   z      bölgelerin bittiği yerler, catal: iki tüpe ayrılan bölümün boyu, hiz: herkesin hız çarpanı
//   kesit  bölüm başına [yarı genişlik, düz kısmın payı, kenarın kalkma açısı, yan boşluk, tavan]
//   viraj  bölge başına [boy en az, en çok, derece en az, en çok], tepe: [en az, en çok] eğim, atla: ek atlamalar [bölge, boşluk]
//   duzen  bölge başına çıkabilecek engeller ve ağırlıkları (js/parkur.js, DUZEN)
//   nabiz  kasların açılıp kapanma hızı, muzik: [vuruş süresi, perde, varsa tarz], polis: akyuvarların huyu, gul: duvarlarda güller ve kalpler açar
//   top    haritanın kendi engeli, yol: yan (kenardan kenara), sek (zıplayarak), kars (üstüne gelerek)
(function (root) {
  const SP = (root.SP = root.SP || {});
  const pal = (floor, wall, deep, glow, vein) => ({ floor, wall, deep, glow, vein });

  SP.MAPS = {
    sakin: {
      name: 'Sıradan Salı', desc: 'Vücutta olağan bir gün.', icon: 'kalp', hiz: 1, z: [6280, 13100, 19900, 27000], catal: 2800,
      kesit: { asit: [262, 0.34, 1, 0, 235], serviks: [200, 0.34, 1, 0, 165], rahim: [325, 0.72, 0.42, 500, 620], catal: [325, 0.4, 0.95, 0, 215], oluk: [240, 0.34, 1.12, 0, 205], oda: [430, 0.8, 0.3, 520, 720] },
      viraj: [[1000, 1200, 58, 84], [1000, 1200, 60, 82], [1500, 1700, 40, 50], [900, 1200, 55, 82]], tepe: [0.12, 0.17], atla: [], kat: [0, 1, 2, 3, 4],
      bolge: [
        ['Asit Vadisi', pal('#ff9d8c', '#e2486a', '#7d1238', '#ffd2ae', '#b01440')], ['Serviks Labirenti', pal('#e59be0', '#a23cae', '#3a0d58', '#ffc4f4', '#6d1786')],
        ['Rahim Okyanusu', pal('#ff8f6b', '#c23a58', '#0d4a63', '#7feeff', '#8e1636')], ['Fallop Tüpü', pal('#ffcf8f', '#ef8468', '#7c2550', '#fff0b8', '#c4483f')], ['Yumurta', pal('#a869dc', '#5b2b98', '#1d0a47', '#ffd76e', '#3d1670')]],
      duzen: [{ balon: 5, birikinti: 2, top: 2, perde: 1, sutun: 3, girdap: 1 }, { perde: 4, kapak: 3, makas: 3, antikor: 2, top: 1 }, { polis: 4, antikor: 2, top: 3, sutun: 3, girdap: 3, balon: 1 }, { kapak: 4, makas: 3, antikor: 2, top: 2, perde: 1 }],
      top: { id: 'alyuvar', ad: 'alyuvara', uyari: 'Yuvarlanan alyuvarlara dikkat', r: [30, 40], yol: ['yan', 'yan', 'kars'] },
      renk: { balon: '#b6f02a', balonDip: '#4c8a00', balonIc: '#f2ffc4', birikinti: '#9be82a', kopuk: '#d4ff5a', cukur: '#b9ee2c', perde: ['#ffe9b4', '#fffaf0'], perdeDip: '#c79a6a', dalga: '#ff9fb8' },
      tuy: ['#ffd9cf', '#ffd9fb', '#ffd2b8', '#ffe6bd', '#ffd0a8', '#ffbfae'], bitki: [['#ffffff', '#ffd8c8', '#ffb9c4'], ['#ffffff', '#ffb0a0'], ['#ffffff', '#ffd98f', '#b9f4ff', '#ffb4e6']], tel: [1],
      yuzen: [[['basil', 150, [0.7, 1.4], ['#ffffff', '#e9ffc0']], ['top', 170, [4, 12], ['#ffe3d6', '#fff6c8']]], [['top', 150, [3, 9], ['#ffe6fb', '#fff7dd']]], [['alyuvar', 120, [22, 62], ['#ff4a5e', '#e83a55', '#ff6a5c']], ['top', 85, [5, 24], ['#b8f6ff', '#ffe2c8', '#8fe4f2']]], [['top', 90, [3, 11], ['#fff2bd', '#ffd9c2']]]],
      muzik: [1, 1],
      soz: { top: ['Alyuvar {r:in} üstünden geçti. Trafik işte.', '{r} alyuvara çarptı, tutanak tutulmadı.'] },
    },

    kebap: {
      name: 'Kebap Gecesi', desc: 'Acı buraya kadar indi.', icon: 'biber', hiz: 1.02, z: [9000, 13900, 19300, 26400], catal: 2400,
      kesit: { asit: [285, 0.44, 0.9, 70, 300], serviks: [208, 0.3, 1.1, 0, 172], rahim: [320, 0.7, 0.45, 380, 520], catal: [325, 0.4, 0.95, 0, 215], oluk: [236, 0.3, 1.15, 0, 205], oda: [430, 0.8, 0.3, 520, 720] },
      viraj: [[950, 1300, 52, 86], [950, 1150, 62, 84], [1400, 1650, 40, 56], [950, 1150, 60, 84]], tepe: [0.13, 0.2], atla: [[0, 460]], kat: [1, 0, 4, 3, 4],
      bolge: [
        ['Acı Vadisi', pal('#ff8f45', '#c43518', '#4a0a06', '#ffc94a', '#7a0f0a')], ['Serviks Mangalı', pal('#f27a4e', '#97202c', '#360613', '#ffb27a', '#5e0b1a')],
        ['Rahim Ocağı', pal('#ff9d52', '#a32a1a', '#5a1205', '#ffd75a', '#6d1408')], ['Fallop Bacası', pal('#ffc46e', '#d4532d', '#5a1212', '#ffe28a', '#9c2a1a')], ['Yumurta', pal('#dc7350', '#78203c', '#2a0614', '#ffcf5e', '#4d0f26')]],
      duzen: [{ gayzer: 4, balon: 3, top: 3, birikinti: 2, girdap: 2 }, { perde: 3, gayzer: 2, kapak: 3, makas: 3, top: 2 }, { gayzer: 3, polis: 3, top: 3, sutun: 3, girdap: 2, antikor: 1 }, { kapak: 3, makas: 3, top: 3, gayzer: 2, antikor: 1 }],
      top: { id: 'biber', ad: 'bibere', uyari: 'Zıplayan biberlere dikkat', r: [32, 40], yol: ['sek', 'yan', 'kars'] },
      renk: { balon: '#ff7a1f', balonDip: '#c22a00', balonIc: '#ffe9a0', birikinti: '#ff5a1a', kopuk: '#ffb347', cukur: '#ff6a14', gayzer: '#ff8a1f', perde: ['#ffcf8a', '#ff9d5c'], perdeDip: '#a8431a', dalga: '#ffb04a' },
      tuy: ['#ffcf9a', '#ffb48a', '#ffc27a', '#ffe0a0', '#ffc07a', '#ff9f6a'], bitki: [['#ffd9a8', '#ffb07a', '#ff8f6a'], ['#ffd08a', '#ff8a5a'], ['#ffd27a', '#ff9a5a', '#ffc49a']], tel: [1],
      yuzen: [[['kor', 60, [2, 6], ['#ffd23f', '#ff8a2a', '#ff5a1a']], ['biber', 420, [13, 24], ['#ffffff', '#ffc9a0']]], [['kor', 80, [2, 5], ['#ffd23f', '#ff8a2a']]], [['kor', 46, [2, 8], ['#ffd23f', '#ff8a2a', '#ffef9a']], ['biber', 330, [18, 40], ['#ffffff', '#c8ff9a']], ['alyuvar', 260, [22, 50], ['#ff4a3e', '#c8202a']]], [['kor', 60, [2, 6], ['#ffe07a', '#ff9a3a']]]],
      muzik: [0.97, 1.122],
      soz: {
        basla: ['Ve başladı! Dünkü acılı kebap da yarışa katılıyor!'], top: ['Biber {r:i} yaktı geçti!', '{r} bibere çarptı. Yanına ayran lütfen!', '{r} acıyla tanıştı, acı memnun oldu.'],
        asit: ['{r} acı baloncuğunu patlattı, gözler doldu!', 'Cızz! {r} közlendi.'], havalan: ['{r} uçuyor! Aşağısı isot!', '{r} mangalın üstünden atladı!'],
        dalgaUyari: ['Mide guruldadı! Dalga geliyor, turboya bas!'],
      },
    },

    nezle: {
      name: 'Nezle', desc: 'Her yer mukus. Hapşırınca tutun.', icon: 'virus', hiz: 1, z: [5300, 14500, 20500, 27100], catal: 2900,
      kesit: { asit: [255, 0.4, 0.95, 0, 230], serviks: [222, 0.4, 0.92, 24, 190], rahim: [330, 0.74, 0.4, 430, 560], catal: [325, 0.4, 0.95, 0, 215], oluk: [245, 0.36, 1.05, 0, 210], oda: [430, 0.8, 0.3, 520, 720] },
      viraj: [[950, 1150, 50, 76], [900, 1250, 48, 84], [1450, 1700, 38, 50], [950, 1200, 52, 80]], tepe: [0.1, 0.19], atla: [], kat: [3, 1, 2, 0, 4],
      bolge: [
        ['Hapşu Vadisi', pal('#d3e089', '#79a144', '#1c3d22', '#f0ffb8', '#46702a')], ['Serviks Tıkanıklığı', pal('#abe0ba', '#3f8f7a', '#0d3a3c', '#d6ffe6', '#20675c')],
        ['Nezleli Rahim', pal('#efaca2', '#b0506a', '#1d4a44', '#c8ffd8', '#7a2c48')], ['Fallop Sümkürüğü', pal('#eed596', '#7da56c', '#234a2c', '#eef7a4', '#4d7d46')], ['Yumurta', pal('#94cdb8', '#2f6f72', '#0a2a33', '#ffe58a', '#1a4a50')]],
      duzen: [{ perde: 3, balon: 3, top: 3, birikinti: 2, sutun: 2 }, { perde: 5, top: 3, antikor: 2, kapak: 3, makas: 2 }, { antikor: 3, polis: 3, top: 3, girdap: 3, sutun: 2, balon: 1 }, { perde: 3, top: 3, antikor: 2, kapak: 3, makas: 3 }],
      top: { id: 'virus', ad: 'virüse', uyari: 'Virüslere bulaşma', r: [30, 42], yol: ['yan', 'sek', 'kars'] },
      renk: { balon: '#c8f08a', balonDip: '#5c8a2a', balonIc: '#fbffdc', birikinti: '#b9dd5a', kopuk: '#e4ff9a', cukur: '#a8d84a', perde: ['#d9ee8a', '#f1ffc9'], perdeDip: '#6f9a3a', dalga: '#d8ffb0' },
      tuy: ['#f1f8c8', '#d8f6e2', '#ffdcd2', '#f3f4c0', '#dfeeb0', '#ffe2b8'], bitki: [['#ffffff', '#e2f4c8', '#ffc9c4'], ['#d9ffb8', '#ffc0b0'], ['#ffffff', '#d2f7a8', '#b9fff0']], tel: [0, 1, 2, 3],
      yuzen: [[['virus', 330, [9, 18], ['#ffffff', '#d9ffb0']], ['top', 80, [5, 16], ['#e8ffb0', '#f6ffd8']]], [['top', 70, [4, 14], ['#e0ffc8', '#f6ffe0']], ['virus', 480, [8, 14], ['#ffffff']]], [['virus', 210, [14, 40], ['#ffffff', '#ffd0f0', '#c8fff0']], ['alyuvar', 260, [22, 50], ['#ff6a7a', '#e8556a']], ['top', 80, [6, 24], ['#d8ffb8', '#ffe2c8']]], [['top', 70, [4, 13], ['#f4ffc0', '#ffe9c2']], ['virus', 520, [8, 15], ['#ffffff']]]],
      dalga: { hep: true, sure: 8.5 }, muzik: [1.04, 0.944],
      soz: {
        basla: ['Ve başladı! Mendillerinizi hazırlayın!'], top: ['{r} virüse bulaştı, geçmiş olsun!', 'Virüs {r:e} sarıldı, sosyal mesafe kalmadı!'],
        asit: ['{r} balgamı patlattı. Kimse yemek yemesin.'], yapis: ['{r} mukusa tosladı. Kasabada mukus çok!', '{r} mendil arıyor!'], havalan: ['{r} uçuyor! Aşağısı mukus!'],
        dalgaUyari: ['Haa... haaa... Hapşırık geliyor, turboya bas!'], dalga: ['HAPŞU! {r} fırladı gitti!', 'Çok yaşa! {r} rüzgârı arkasına aldı!'],
      },
    },

    ask: {
      name: 'Sevgililer Günü', desc: 'Akyuvarlar âşık. Yakalarlarsa sarılırlar.', icon: 'ask', hiz: 1.02, z: [7000, 12300, 19700, 27300], catal: 3000,
      kesit: { asit: [276, 0.46, 0.88, 90, 300], serviks: [210, 0.36, 1.02, 0, 182], rahim: [335, 0.76, 0.38, 540, 660], catal: [330, 0.42, 0.95, 0, 220], oluk: [246, 0.36, 1.08, 0, 210], oda: [430, 0.8, 0.3, 520, 720] },
      viraj: [[1150, 1450, 52, 74], [1050, 1300, 56, 78], [1550, 1900, 40, 54], [1000, 1300, 54, 80]], tepe: [0.12, 0.18], atla: [[0, 420], [2, 700]], kat: [0, 3, 4, 1, 2],
      bolge: [
        ['Kelebekli Vadi', pal('#ff9ccb', '#dc3a8a', '#55103f', '#ffe3f0', '#9c1560')], ['Serviks Randevusu', pal('#e8708f', '#8e1440', '#2c0416', '#ffb9cb', '#5c0a26')],
        ['Güllü Rahim', pal('#ff93ab', '#a5327c', '#331765', '#ffc7ea', '#6a1a5c')], ['Fallop Serenadı', pal('#ffaeb4', '#d94f7c', '#5e1440', '#ffe2b8', '#a92458')], ['Yumurta', pal('#e070ac', '#7a1b5e', '#280630', '#ffd76e', '#4e0f42')]],
      duzen: [{ top: 4, polis: 3, balon: 3, birikinti: 2, sutun: 2, girdap: 1 }, { perde: 4, kapak: 3, makas: 3, top: 3 }, { polis: 5, top: 4, sutun: 2, girdap: 3, birikinti: 1, balon: 1 }, { kapak: 4, makas: 3, top: 3, perde: 2, antikor: 1 }],
      top: { id: 'kalp', ad: 'kırık kalbe', uyari: 'Kırık kalplere çarpma', r: [30, 40], yol: ['sek', 'yan', 'kars'] },
      renk: { balon: '#8a4a28', balonDip: '#4a1c0a', balonIc: '#ffe0bd', birikinti: '#5e2812', kopuk: '#b8754a', cukur: '#4e1f0c', perde: ['#ff9dd0', '#ffffff'], perdeDip: '#c2185b', dalga: '#ff7ab8' },
      tuy: ['#ffd6ea', '#ffc2d4', '#ffd0e4', '#ffe9c8', '#ffd3c4', '#ffb8d0'], bitki: [['#ffffff', '#ffd3e2', '#ffb6cb'], ['#ffffff', '#ffc9a8'], ['#ffffff', '#ffc4de']], tel: [1, 3],
      yuzen: [[['kelebek', 70, [13, 25], ['#ffffff', '#ffd23f', '#8fe4ff', '#ffb0e0', '#c9a0ff']], ['yaprak', 60, [5, 10], ['#ff3d6e', '#ff86b4', '#ffffff']], ['sevgi', 300, [12, 26], ['#ff2e63', '#ffffff', '#ff6fa5']]], [['yaprak', 80, [4, 8], ['#ff3d6e', '#ffb3c8']], ['yildiz', 80, [1.5, 4], ['#ffe9a8', '#ffffff']]],
        [['sevgi', 105, [12, 42], ['#ff2e63', '#ff6fa5', '#ffffff', '#ffb3d1']], ['yaprak', 40, [6, 13], ['#ff3d6e', '#ff86b4', '#ffffff']], ['yildiz', 70, [2, 6], ['#ffe9a8', '#ffffff']]], [['yildiz', 45, [1.6, 5], ['#ffe9a8', '#ffffff']], ['sevgi', 230, [7, 13], ['#ff2e63', '#ff9cc2', '#ffffff']], ['kelebek', 330, [8, 13], ['#ffd23f', '#ffffff', '#ffb0e0']]]],
      polis: { asik: true, gor: 640, hiz: 1.4 }, gul: true, nabiz: 1.15, muzik: [0.86, 1, 'vals'],
      soz: {
        basla: ['Ve başladı! 250 milyon talip, tek yumurta!', 'Çiçeğini kapan koştu, yarış başladı!'], top: ['{r} bir kalp kırdı. Zaten kırıktı.', '{r} kırık kalbe çarptı. İkisi de “iyiyim” diyor.', 'Çat! {r} romantizme yandan girdi!'],
        yakala: ['Âşık akyuvar {r:e} sarıldı, zor bıraktı!', '“Sorun sende değil, bende” dedi {r} ve kaçtı!', 'Akyuvar {r:e} evlenme teklif etti, cevap yüzerek uzaklaştı!'], yapis: ['{r} kurdeleye dolandı, hediye paketi gibi çıktı!'],
        asit: ['{r} sıcak çikolataya girdi. Bir tek fıstığı eksik.', '{r} çikolatayı yüzüyle tattı!'], havalan: ['{r} uçuyor! Aşağısı çikolata!', '{r:in} ayakları yerden kesildi. Ayağı da yoktu!'],
        dalgaUyari: ['Kalp güm güm atıyor! Dalga geliyor, turboya bas!'], dalga: ['{r} kalp çarpıntısına bindi, uçuyor!'],
      },
    },

    kahve: {
      name: 'Kahve Krizi', desc: 'Altı fincan içilmiş. Her şey hızlı.', icon: 'fincan', hiz: 1.12, rakip: 0.97, z: [6100, 11600, 17600, 27900], catal: 2300,
      kesit: { asit: [246, 0.3, 1.16, 0, 218], serviks: [206, 0.3, 1.16, 0, 172], rahim: [315, 0.66, 0.5, 360, 520], catal: [325, 0.4, 0.95, 0, 215], oluk: [232, 0.3, 1.18, 0, 205], oda: [430, 0.8, 0.3, 520, 720] },
      viraj: [[800, 1000, 52, 78], [800, 1000, 52, 76], [1300, 1500, 38, 52], [800, 1050, 54, 82]], tepe: [0.12, 0.19], atla: [[3, 420]], kat: [1, 3, 2, 0, 4],
      bolge: [
        ['Telve Vadisi', pal('#d69a62', '#80492a', '#2a120a', '#ffe2b0', '#4f2817')], ['Serviks Filtresi', pal('#ddb383', '#9d653b', '#3a1d10', '#fff1d6', '#6b3d20')],
        ['Köpüklü Rahim', pal('#e39b74', '#8f4431', '#0f3a3a', '#9ff5e0', '#5a2218')], ['Fallop Pipeti', pal('#e2b678', '#a9683a', '#3f1d0d', '#ffdf9e', '#74401a')], ['Yumurta', pal('#bb8552', '#5f331f', '#1c0b06', '#ffd980', '#3d1d10')]],
      duzen: [{ top: 4, balon: 3, gayzer: 2, kapak: 3 }, { perde: 2, top: 3, kapak: 4, makas: 4 }, { top: 4, polis: 3, gayzer: 3, sutun: 3, girdap: 2, balon: 2 }, { kapak: 4, makas: 4, top: 4, antikor: 2, balon: 1 }],
      top: { id: 'cekirdek', ad: 'kahve çekirdeğine', uyari: 'Çekirdekler üstüne geliyor', r: [28, 36], yol: ['kars', 'yan', 'kars'], hiz: 1.35 },
      renk: { balon: '#f3dcb8', balonDip: '#8a5a30', balonIc: '#ffffff', birikinti: '#5a2f18', kopuk: '#fff0d8', cukur: '#6b3a1c', gayzer: '#fff4e2', perde: ['#ffe9c8', '#c98f5a'], perdeDip: '#80502a', dalga: '#ffe0b0' },
      tuy: ['#ffe6c4', '#fff0d8', '#ffd9b8', '#fff0c8', '#f3d0a0', '#e8b888'], bitki: [['#fff0dc', '#e8c49a', '#ffc9a8'], ['#ffd8b0', '#d89a6a'], ['#fff0d0', '#a8f5e0', '#ffcf9a']], tel: [1],
      yuzen: [[['cekirdek', 260, [9, 18], ['#ffffff', '#ffd8b0']], ['top', 110, [4, 14], ['#fff4e0', '#f0d8b8']]], [['top', 90, [4, 12], ['#fff8ea', '#f4dcc0']]], [['top', 50, [8, 34], ['#fffaf0', '#f8e6cc', '#e8fff8']], ['cekirdek', 200, [16, 40], ['#ffffff', '#ffd0a0']]], [['top', 80, [3, 12], ['#fff8e4', '#f4dcb8']], ['cekirdek', 480, [8, 14], ['#ffffff']]]],
      polis: { hiz: 1.4 }, serit: 1.6, nabiz: 1.35, muzik: [0.84, 1.06],
      soz: {
        basla: ['Ve başladı! Herkes altıncı fincanda!'], top: ['{r} çekirdeğe çarptı, uykusu iyice kaçtı!', 'Orta şekerli bir çarpışma! {r} köpürdü!'],
        asit: ['{r} köpüğü patlattı, bıyık yaptı!'], havalan: ['{r} uçuyor! Aşağısı telve!'], gayzer: ['{r} buharla fırladı!'], dalgaUyari: ['Çarpıntı geliyor! Turboya bas!'], dalga: ['{r} kafein dalgasına bindi, gözünü kırpmıyor!'],
      },
    },
  };
  for (const id in SP.MAPS) SP.MAPS[id].id = id;
  SP.MAP_IDS = Object.keys(SP.MAPS);

  // Bölge tabelasının altındaki ipucu, o yarışta orada ilk ne çıktıysa ona göre
  SP.TIP = {
    balon: 'Baloncuklara değme', birikinti: 'Birikintiye girme, yavaşlatır', perde: 'Mukusun boşluğundan geç ya da turboyla yırt', kapak: 'Kas kapanınca sıkıştırır, açılınca dal', makas: 'Bir sağdan, bir soldan kas: zikzak yap', sutun: 'Sütunların arasından süzül', girdap: 'Girdap içine çeker, kenarından geç', polis: 'Akyuvarlardan kaç', antikor: 'Antikorlara sürtünme', gayzer: 'Fışkıran deliklerin üstünden geçme',
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

// Hayatların üçüncü cildi. Alanlar js/meslekler2.js ile aynı.
(function (root) {
  const SP = root.SP;
  const hayat = (gene, rank, id, title, headline, hat, hand, yas, isler, soz, son, kotu = false) => SP.LIVES.push(Object.assign({ gene, rank, id, title, headline, hat, hand, yas, isler, soz, son }, kotu && { kotu }));
  const kotu = (gene, ...a) => hayat(gene, 0, ...a, true);

  // ───────── ZEKÂ ─────────
  hayat('zeka', 1, 'hesap', 'Matematik dehası', 'Lokantada hesabı kuruşuna kadar böldü, masa ayağa kalktı', 'mezuniyet', 'fatura', [
    [21, 'Sekiz kişilik masada hesabı böldü. Küsurat kalmadı, garson gözlerini sildi.'],
    [34, '“Ben salata yemiştim” denklemini çözdü. Üç yüz yıldır kimse yanına yaklaşamamıştı.'],
    [43, 'Dünya matematik kongresinde konuştu. Sonra yemeğe gidildi, hesap ona uzatıldı.'],
    [59, '“Bu sefer benden” diye itişen iki kişinin kavgasını formülle bitirdi: ikisi de ödesin.'],
  ], ['Salata Sabiti (0,37)', 'Yalnız su içenler teoremi', '“Küsurat Kimde Kaldı?” adlı ders kitabı'],
  'Siz tartışın, ben bölüyorum.', '88 yaşında öldü. Cenaze yemeğinin hesabı tam çıktı, kimse inanamadı.');

  hayat('zeka', 2, 'dedektif', 'Özel dedektif', 'Asansöre çöp bırakanı on bir yılda buldu', 'fotr', 'kitap', [
    [25, 'Okul kantininde kaybolan tostu buldu. Suçlu itiraf etmedi, bıyığındaki kaşar etti.'],
    [33, 'Asansöre çöp bırakan kişinin peşine düştü. Parmak izi aldı, hepsi karpuz suyuydu.'],
    [44, 'On bir yıl sonra dosyayı kapattı. Suçlu yöneticiydi, toplantıda en çok o bağırıyordu.'],
    [58, 'Kendi anahtarını iki hafta aradı. Bütün ipuçları cebini gösteriyordu.'],
  ], ['Duvarda 214 ip ve bir apartman planı', 'Karpuz çekirdeğinden kimlik tespiti', '“Kapıcı Yapmadı” adlı roman'],
  'Suçlu, toplantıda en çok bağırandır.', '85 yaşında öldü. Masasında “Bu keki kim yaptı?” yazıyordu. Kek çok güzelmiş, tarifini soracakmış.');

  hayat('zeka', 3, 'kilavuz', 'Kullanma kılavuzu yazarı', 'Kırk yıl kılavuz yazdı, bir kişi okudu', 'gozlukust', 'kitap', [
    [23, 'Ütünün kılavuzunu yazdı. İlk cümle: “Giysi üzerinizdeyken ütülemeyin.” Bir sebebi vardı.'],
    [31, 'Dolap montajını şiir gibi anlattı. Yine bir vida arttı.'],
    [45, 'Kılavuzu kırk üç dile çevrildi. Kırk üç dilde çekmecenin dibine kondu.'],
    [57, 'Bir gün biri arayıp “okudum” dedi. İkisi de ağladı.'],
  ], ['“Önce Fişe Takın” üçlemesi', '16. sayfada, kimsenin görmediği espri', 'Artan vidalardan yapılmış at heykeli'],
  'Cevap 16. sayfada.', '83 yaşında öldü. Vasiyetini madde madde yazmıştı. Kimse okumadı, kurcalaya kurcalaya çözdüler.');

  kotu('zeka', 'akilliev', 'Akıllı ev mağduru', 'Evi kendisinden akıllı çıktı, kapıyı açmıyor', 'yok', 'telefon', [
    [27, 'Evdeki her şeyi akıllı yaptı. Süpürge ilk hafta sendika kurdu.'],
    [34, 'Buzdolabı onu diyete soktu. Gece kapağını kilitledi, sabah tartıyla konuştu.'],
    [42, 'Kapıya “benim” dedi. Kapı “sesiniz benzemiyor” dedi. O kış bahçede geçti.'],
    [56, 'Evi satılığa çıkardı. Ev ilanı düzeltti, onu demirbaş diye yazdı.'],
  ], ['Onu tanımayan bir kapı zili', 'Ütüyle arasında üç dava', 'Yalnızca misafir varken çalışan perde'],
  'Aç kapıyı, ben senin sahibinim. Galiba.', '73 yaşında öldü. Ev bir dakika karanlıkta bekledi, sonra faturayı yolladı.');

  kotu('zeka', 'sinav', 'Sınav gazisi', 'Kırk yıl aynı sınava çalıştı, sınav kaldırıldı', 'gozlukust', 'kalem', [
    [18, 'Sınava hazırlanmaya başladı. Kurşun kalemi açarken sistem değişti.'],
    [29, 'Eski müfredatı bitirdi. O sabah yenisi geldi, eskisi seçmeli oldu.'],
    [43, 'Yanlışlar doğruları götürüyordu. Bir gün onu da götürdüler, üç durak öteden döndü.'],
    [58, 'Artık her soruyu biliyordu. Sınav kaldırıldı, yerine kura geldi. Kurada yedek çıktı.'],
  ], ['11.000 çözülmüş, 0 sorulmuş soru', 'Masada iki dirsek çukuru', 'Dört renk fosforluyla boyanmış bir telefon rehberi'],
  'Bu sene kesin.', '75 yaşında öldü. Mezar taşında dört seçenek var, doğrusu B.');

  // ───────── KAS ─────────
  hayat('kas', 1, 'dagci', 'Dağcı', 'Everest’e terlikle çıktı', 'bere', 'terlik', [
    [22, 'Asansör bozulunca on dördüncü kata sırtında buzdolabıyla çıktı. Dağcılık kulübü kapıda bekliyordu.'],
    [31, 'Everest’in zirvesine terlikle vardı. Annesi telefonda “üstüne bir şey al” dedi. Haklıydı.'],
    [39, 'Zirvede çay demledi. Su erken kaynadı, çay demlenmedi. Hayatının tek yenilgisi budur.'],
    [61, 'Yedi zirveyi tamamladı. Evde ampul değiştirirken sandalyenin üstünde başı döndü.'],
  ], ['Zirvede unutulmuş bir terlik teki', '“Yokuş Sandığın Kadar Yokuş” kitabı', '8.848 metrede çekilmiş, parmağının girdiği bir fotoğraf'],
  'Çıkarken inişi düşünmeyin. Ben düşünmedim, üç gün kaldım.', '91 yaşında, yokuş aşağı yürürken gitti. En sevdiği kısımdı.');

  hayat('kas', 2, 'bisiklet', 'Bisikletçi', 'Ekmek almaya çıktı, Fransa Turu’nda ikinci oldu', 'bant', 'madalya', [
    [20, 'Fırına giderken kalabalık bir bisikletli gruba karıştı. Zile basıp öne geçti.'],
    [21, 'Üç hafta sonra Paris’teydi. İkinci oldu, ekmek bayatlamıştı.'],
    [38, 'Doping testinde kanında yalnızca çay ve simit çıktı. Simit incelemeye alındı.'],
    [55, 'Antrenörlüğe başladı. Tek dersi vardı: “Arkandan köpek geliyormuş gibi sür.”'],
  ], ['Sepetli, zilli, madalyalı bir bisiklet', 'Alp Dağları’nda satılmış dört somun ekmek', '“Rampada Konuşma” adlı çok kısa kitap'],
  'Birinci olacaktım, fırın kapanıyordu.', '87 yaşında gitti. O ekmek hâlâ eve gelmedi.');

  hayat('kas', 3, 'itici', 'Araba itme gönüllüsü', 'Kırk yılda altı bin araba itti', 'kasket', 'direksiyon', [
    [19, 'Yolda kalan bir arabayı itti. Araba çalıştı, sürücü el sallayıp gitti. Mesleğini bulmuştu.'],
    [30, 'Kışın randevuyla çalıştı. Sabah ayazında önünde kuyruk oldu.'],
    [44, 'İttiği araba elektrikli çıktı. İki saat boşuna itmiş, sürücü kibarlıktan söylememiş.'],
    [60, 'Kendi arabası bozuldu. Arkasına bin kişi geçti, araba otobana kadar durmadı.'],
  ], ['Altı bin tampon, iki avuç içi', 'Mahalle rampasına verilen adı', 'Kontağı hiç çevrilmemiş bir minibüs'],
  'İkiye tak, ben söyleyince bırak!', '82 yaşında öldü. Cenaze arabası çalışmadı. Herkes ne yapacağını biliyordu.');

  kotu('kas', 'cilingir', 'Çilingir', 'Anahtarı hiç öğrenemedi, kapıları omuzla açtı', 'kasket', 'anahtar', [
    [22, 'Çilingirlik kursunu bitirdi. Sınavda kapıyı değil duvarı açtı.'],
    [30, 'Anahtarını içeride unutan bir teyzeye yetişti. Teyzenin artık kapısı yok ama içeride.'],
    [41, 'Banka kasasını açmaya çağrıldı. Kasa açılmadı, banka yan binaya taşındı.'],
    [53, 'Kendi kapısında kaldı. Omzu ağrıyordu, zile bastı. Açacak kişi dışarıdaydı.'],
  ], ['340 kapı, 0 anahtar', 'Pervaz koleksiyonu', 'Adına açılmış dokuz tazminat dosyası'],
  'Geri çekilin, hallediyorum.', '69 yaşında öldü. Cenazesinde bütün kapılar açık bırakıldı, saygıdan ve korkudan.');

  kotu('kas', 'yedek', 'Ebedi yedek', 'On dokuz sezon yedek kulübesinde ısındı', 'bant', 'top', [
    [19, 'Takıma alındı. Forma numarası 47’ydi, kulübede 46 koltuk vardı.'],
    [27, 'Hoca ona “ısın” dedi. Altı sezon ısındı.'],
    [33, 'Sonunda oyuna girdi. Çizgiyi geçerken hakem maçı bitirdi. Yine de forma değiştirdi.'],
    [51, 'Jübilesi yapıldı. Jübilede de yedek başladı.'],
  ], ['0 maç, 2.100 ısınma koşusu', 'Kulübede ona göre çukurlaşmış bir minder', 'Televizyonda görünen üç saniyelik esnemesi'],
  'Hazırım hocam.', '72 yaşında öldü. Taziyede herkes yan yana oturdu, kimse önce kalkmak istemedi.');

  // ───────── SANAT ─────────
  hayat('sanat', 1, 'mimar', 'Mimar', 'Dünyanın en güzel binasını çizdi, kapısını unuttu', 'gozlukust', 'kalem', [
    [24, 'Sahilde kumdan kale yaptı. Belediye ruhsat istedi, turistler bilet aldı.'],
    [37, 'Dünyanın en güzel binasını dikti. Açılışta herkes hayran kaldı, kimse giremedi: kapı yoktu.'],
    [38, 'Kapıyı ekledi, büyük ödülü aldı. Ödül kapıdan sığmadı.'],
    [62, 'Kendi evini tasarladı. Banyo balkondaydı. Komşular perde için para topladı.'],
  ], ['Kapısız Saray', 'Çıkarken insanı dinlendiren merdiven', 'Yağmurda açılan çatı (ters bağlanmış)'],
  'Önce güzel olsun, girmesini sonra düşünürüz.', '89 yaşında gitti. Anıt mezarını kendi çizdi. Kapıyı unutmadı, anahtarı unuttu.');

  hayat('sanat', 2, 'modaci', 'Modacı', 'Pijamayı resmî kıyafet yaptı', 'uyku', 'yastik', [
    [22, 'Toplantıya dalgınlıkla pijamayla gitti. Kimse gülmedi, herkes nereden aldığını sordu.'],
    [31, 'Milano’da terlik koleksiyonunu tanıttı. Mankenler yürümedi, kanepeye oturdu. Salon ayakta alkışladı.'],
    [40, 'Devlet törenlerinde çizgili pijama zorunlu oldu. Törenler ilk kez vaktinde bitti.'],
    [57, 'Kravatı yasaklattı. Açıkta kalan kravatlar için bir huzurevi kurdu.'],
  ], ['Cebine yastık sığan ceket', 'Bayramlık pijama takımı', '“Ütüsüz” adlı parfüm'],
  'Uzanamıyorsan üstündeki kıyafet değildir.', '86 yaşında, en resmî kıyafetiyle, yatağında gitti.');

  hayat('sanat', 3, 'navigasyon', 'Seslendirme sanatçısı', 'Bütün ülkeye “sağa dönün” dedi, ailesi dinlemedi', 'kulaklik', 'mikrofon', [
    [23, 'İlk rolünde bir ağacı seslendirdi. Sahne rüzgârsızdı.'],
    [32, 'Navigasyonun sesi oldu. O yıl ülkede herkes onu dinledi, evdekiler hariç.'],
    [45, 'Takside kendi sesine “yanlış yol” dedi. Ses “rota yeniden hesaplanıyor” dedi. İkisi de alındı.'],
    [59, 'Yemeğe “üç yüz metre sonra sofraya oturun” diye çağırdı. Kimse gülmedi ama herkes oturdu.'],
  ], ['On iki milyon “sağa dönün”', 'Asansördeki “dördüncü kat”', 'Marketteki “kasiyer arkadaşlar kasaya”'],
  'Mümkün olduğunda geri dönün.', '84 yaşında öldü. Son sözü beklendiği gibiydi: “Hedefinize ulaştınız.”');

  kotu('sanat', 'patates', 'Heykeltıraş', 'Kahramanın heykelini yaptı, herkes patates sandı', 'bere', 'comlek', [
    [25, 'İlk heykeli sergilendi. Ziyaretçiler montlarını üstüne astı.'],
    [36, 'Kasabanın kahramanını yonttu. Örtü kalktı, bir çocuk “patates!” dedi. Bütün meydan rahatladı.'],
    [37, 'Kasaba Patates Şenliği’ni başlattı. Onur konuğu olarak çağrıldı. Gitti.'],
    [58, 'Kendi büstünü yaptı. Tek benzeyen işi bu oldu: hafif kırgın bakıyordu.'],
  ], ['“Kahraman” (halk arasında “Haşlanmış”)', 'Askılık sanılan on bir heykel', 'Şenlik komitesinden teşekkür plaketi'],
  'Uzaktan bakın. Daha uzaktan.', '70 yaşında öldü. Büstünü mezarına koydular, kuşlar hemen tanıdı.');

  kotu('sanat', 'kameraman', 'Düğün kameramanı', 'Kırk yıl düğün çekti, kapağı açmayı unuttu', 'kep', 'klaket', [
    [21, 'İlk düğününü çekti. Dört saatlik görüntüde yalnızca kendi burnu vardı.'],
    [29, 'Gelini değil pastayı takip etti. Aile kızdı ama pasta çok iyi çıkmıştı.'],
    [42, 'Uçan kamera aldı. Kamera damadın peruğunu kapıp ufka gitti, düğün ikisini de uğurladı.'],
    [55, 'Kendi düğününü kendisi çekti. Kasette görüntü yok, bir ses var: “Kaydediyor mu bu?”'],
  ], ['900 saatlik siyah ekran', '“Burnum: Bir Belgesel”', 'Yavaş çekimde düşen pasta (ödüllü)'],
  'Bir daha alalım, bu sefer mutlu olun.', '67 yaşında öldü. Törenini de çektiler. Kapak kapalıydı.');

  // ───────── KARİZMA ─────────
  hayat('karizma', 1, 'pilot', 'Kaptan pilot', 'Uçağı türküyle indirdi, yolcular inmek istemedi', 'kasket', 'mikrofon', [
    [26, 'İlk anonsunu yaptı. Yolcular o kadar rahatladı ki biri havada emekli oldu.'],
    [35, 'Fırtınada mikrofonu açıp türkü söyledi. Fırtına nakarata katıldı, uçak yumuşacık indi.'],
    [41, 'Alkış öyle uzun sürdü ki bagajlar da alkışladı. Biri kayıptı, o Berlin’de alkışladı.'],
    [60, 'Son uçuşunda yolcular inmedi. İki tur daha attı, yakıtı aralarında topladılar.'],
  ], ['11.000 saat uçuş, 9.000 saat sohbet', '“Sağ tarafta bizim köy” anonsu', 'Kokpitte demlenen ilk çay'],
  'Kemerleri bağlayın, hikâye uzun.', '90 yaşında gitti. Tam kalkış saatinde, hiç rötar yapmadan.');

  hayat('karizma', 2, 'pazarlik', 'Pazarlık ustası', 'Halıyı bedavaya aldı, üstüne çay içti', 'fotr', 'cay', [
    [18, 'İlk pazarlığında bir kravatı yarı fiyatına indirdi. Kravat zaten onundu.'],
    [29, 'Kapalıçarşı’da bir halıyı bedavaya aldı. Satıcı üstüne çay, lokum ve öğüt verdi.'],
    [43, 'İki ülkenin anlaşmasına çağrıldı. “Son fiyatın ne?” dedi. İkisi de indirdi.'],
    [61, 'Doktor günde bir saat yürümesini söyledi. Yarım saate bağladı.'],
  ], ['Etiketinden ucuza alınmış bir etiket', 'Kapıdan üç kez çıkıp çağrılma tekniği', '“Nakit Olursa?” adlı kitap'],
  'Ben çıkıyorum, siz düşünün.', '88 yaşında gitti. Azrail ile üç yıl pazarlık etti, ikisi de memnun ayrıldı.');

  hayat('karizma', 3, 'yonetici', 'Apartman yöneticisi', 'Aidatı herkesten topladı, 7 numara hariç', 'gozlukust', 'damga', [
    [31, 'Apartman toplantısına geç kaldı. Yönetici seçildiğini kapıda öğrendi.'],
    [38, 'Dış cepheyi boyattı. On dört daire on dört renk istedi. Bina gökkuşağı oldu, turist geldi.'],
    [47, 'Asansöre ayna koydurdu. Kavgalar bitti, herkes kendine bakıyordu.'],
    [63, 'Görevi bırakmak istedi. Toplantıda yeter sayı olmadığı için hâlâ yönetici.'],
  ], ['“Lütfen!” ile başlayan 412 not', '7 numaranın yirmi yıllık borcu', 'Herkesin sevindiği tek karar: merdivene saksı'],
  '7 numara, lütfen.', '86 yaşında öldü. 7 numara çelenk gönderdi, faturası yönetime kesilmişti.');

  kotu('karizma', 'rehber', 'Tur rehberi', 'Grubu müzeye soktu, on sekizi hâlâ orada', 'kovboy', 'megafon', [
    [25, 'İlk turunda otuz kişiyi müzeye soktu. On iki kişiyle çıktı, müzede heykeller artmıştı.'],
    [33, 'Tarihi kafasından anlattı. Turistler bayıldı, kale kendini bir daha öyle duymadı.'],
    [44, 'Şemsiyesini kaldırıp “beni izleyin” dedi. Grup önce bir düğüne, sonra Yozgat’a vardı.'],
    [57, 'Emekli olunca kendisi tura katıldı. İlk kez aradığı yeri buldu.'],
  ], ['Kayıp eşya bürosunda 18 turist', '“Burası eskiden denizdi” (her yer için)', 'Yanlış kaleye konmuş doğru bir tabela'],
  'Sayalım. Olsun, çoğunluk burada.', '71 yaşında öldü. Cenaze alayı yine onu izledi, biraz dolaştılar.');

  kotu('karizma', 'talip', 'Evlilik programı adayı', 'Yirmi yedi yıl talip bekledi, sunucu evlendi', 'fotr', 'cicek', [
    [35, 'Televizyona çıkıp “evim, arabam, yazlığım var” dedi. Talip hemen çıktı, eve.'],
    [41, 'Paravan açıldı. Arkasında geçen sezonun adayı vardı, o da bekliyordu.'],
    [50, 'Sunucu evlendi, ışıkçı evlendi, stüdyonun kedisi evlendi. Hepsinde şahitti.'],
    [62, 'Program bitti, ışıklar söndü. Paravanın arkasından biri “gittiler mi?” dedi.'],
  ], ['214 kahve, 214 “ben bir düşüneyim”', 'Stüdyoda adına bir sandalye', 'Herkesin nikâhında giydiği aynı lacivert ceket'],
  'Ciddi düşünüyorum.', '77 yaşında öldü. Cenazesine bir talip geldi, saatleri karıştırmış.');

  // ───────── MİZAH ─────────
  hayat('mizah', 1, 'kahkaha', 'Kahkaha bilimci', 'Dünyanın en komik fıkrasını buldu, anlatması yasak', 'mezuniyet', 'kitap', [
    [24, 'Tezini savundu. Jüri gülmekten imza atamadı, parmak bastı.'],
    [33, 'Dünyanın en komik fıkrasını buldu. Fıkra kasaya kondu. Kasa hâlâ titriyor.'],
    [42, 'Fıkranın yarısını bir savaşta okudu. İki ordu eve gülerek gitti.'],
    [60, 'Fıkranın sonunu unuttu. Not kâğıdında “bunu nasılsa unutmam” yazıyordu.'],
  ], ['Kasadaki fıkra (48 kelime, 2 virgül)', 'Kahkaha ölçer, birimi “hah”', 'Yarıda kalan Nobel konuşması (salon boşaltıldı)'],
  'Anlatırım ama sorumluluk kabul etmem.', '93 yaşında gülerek gitti. Neye güldüğünü bir ekip hâlâ araştırıyor.');

  hayat('mizah', 2, 'altyazi', 'Altyazı çevirmeni', 'Bütün dizilere kendi esprisini ekledi', 'kulaklik', 'daktilo', [
    [23, 'Çok ağır bir İskandinav filmini çevirdi. Salon iki saat güldü. Yönetmen Oslo’dan aradı.'],
    [30, '“[gerilim müziği]” yerine “[üst kat matkap açtı]” yazdı. Dizi komedi ödülü aldı.'],
    [41, 'Oyuncular altyazıyı okuyup repliklerini değiştirdi. Finali altyazı yazdı.'],
    [58, 'Aile videolarına altyazı koydu. Dayının konuşması ilk kez anlaşıldı.'],
  ], ['[iç çeker, çünkü fatura gelmiştir]', '340 filmde adı geçen aynı Hasan amca', 'Sessiz filme yazılmış dedikodu'],
  '[güler]', '85 yaşında öldü. Ekranın altında şu yazdı: [ışıklar söner, biri çay koyar].');

  hayat('mizah', 3, 'kamyon', 'Kamyon arkası yazarı', 'Ülkeyi kamyon arkasından güldürdü', 'kasket', 'direksiyon', [
    [21, 'İlk yazısı şuydu: “Beni takip etme, ben de kayboldum.” Arkasında dokuz kilometre kuyruk oldu.'],
    [32, 'Yazısını okumak için duran üç sürücü arkadaş oldu, ikisi dünür.'],
    [45, 'Trafik müdürlüğünden aradılar. Ceza kesmeyeceklermiş, sipariş vereceklermiş.'],
    [59, 'Bisikletine “büyüyünce kamyon olacağım” yazdı. En çok o okundu.'],
  ], ['“Hatasız fren olmaz”', '“Yavaş git, yazı uzun”', 'Üç dorseye yazılmış üç ciltlik roman'],
  'Takip mesafesi, okuma mesafesidir.', '81 yaşında öldü. Cenaze aracının arkasında “acele etmeyin, ben etmedim” yazıyordu.');

  kotu('mizah', 'efekt', 'Stüdyo güldürücüsü', 'Dizilerde arkadan gülen sesti, dizi dram oldu', 'kulaklik', 'mikrofon', [
    [24, 'Dizilerde arkadan gülen ses oldu. Esprilerin hiçbirini anlamadı, işini yaptı.'],
    [31, 'Cenaze sahnesinde yanlışlıkla güldü. O bölüm rekor kırdı, o işten çıkarıldı.'],
    [43, 'Kimse ona fıkra anlatmadı. Gülünce fatura keseceğini sandılar.'],
    [56, 'Yerini makine aldı. Makinenin gülüşü kendi gülüşüydü. Telif istedi, makine güldü.'],
  ], ['6.000 bölümde “ha ha”', 'Hep yanlış yerde gülen biri olarak aile videoları', 'Bir asansör müziğine karışmış kıkırdama'],
  'Ha. Ha. Oldu mu?', '68 yaşında öldü. Törende bir telefon çaldı, melodisi onun kahkahasıydı.');

  kotu('mizah', 'animator', 'Tatil köyü animatörü', 'Herkesi dansa kaldırdı, kimse tatil yapamadı', 'huni', 'megafon', [
    [22, 'Tatil köyünde işe başladı. Sabah yedide şezlonglara “eller havaya!” dedi.'],
    [29, 'Su jimnastiğinden kaçan bir amcayı aramaya daldı. Amca Yunan adasına çıkmıştı.'],
    [40, 'Müşteriler imza topladı. Onu hayran defteri sandı, duvara astı.'],
    [54, 'Kendisi tatile çıktı. Sessizlikten uyuyamadı, garsonları timsah yürüyüşüne kaldırdı.'],
  ], ['Havuz başında hiç susmamış bir düdük', 'Kimsenin unutamadığı bir kurbağa dansı', 'Yan otelden gelmiş 90 şikâyet, 1 tebrik'],
  'Duyamıyorum!', '70 yaşında öldü. Saygı duruşu kırkıncı saniyede el çırpmaya döndü.');

  // ───────── İŞTAH ─────────
  hayat('istah', 1, 'kavanoz', 'Turşu profesörü', '“Limon mu, sirke mi?” savaşını bitirdi', 'asci', 'tursu', [
    [20, 'Kavanoz açma yarışmasını eli değmeden kazandı. Kapak saygıdan açıldı.'],
    [36, '“Limon mu, sirke mi?” savaşını bitirdi: ikisi de. Meydanda düşmanlar sarıldı.'],
    [44, 'Bin yıl dayanacak turşuyu kurdu. Şimdiden sıra alındı, numaratör var.'],
    [61, 'Uzay istasyonuna bir bardak turşu suyu yolladı. Astronotlar üç gün gözünü açamadı, teşekkür ettiler.'],
  ], ['Bin Yıllık Kavanoz', '“Suyu Kime Kaldı?” belgeseli', 'Kütürtüsünden salatalık seçen alet'],
  'Sabır, tuz, bir de üstüne ağırlık.', '94 yaşında gitti. Doktorlar “hiç bozulmamış” dedi.');

  hayat('istah', 2, 'mangal', 'Mangal başı', 'Maşayı kırk yıl kimseye vermedi', 'bant', 'tava', [
    [19, 'Mangalı tek kibritle yaktı. Piknik alanında bütün sandalyeler ona döndü.'],
    [28, 'Yelpazesi öyle güçlüydü ki yandaki değirmen döndü. Köye elektrik, herkese kanat gitti.'],
    [42, 'Dünya Mangal Kupası’nda ikinci oldu. Birincinin etini de o çevirmişti.'],
    [59, 'Maşayı torununa uzattı, vermedi. Bir daha uzattı, yine vermedi.'],
  ], ['Kartondan, patentli bir yelpaze', '“Az Daha Dursun” yöntemi', 'Balkonlardan 31 teşekkür, 4 itfaiye ziyareti'],
  'Sen karışma, ben bakıyorum.', '87 yaşında gitti. Maşa elindeydi, zor aldılar.');

  hayat('istah', 3, 'bufe', 'Büfeci', 'Gece üçte açık olan tek yerdi', 'bone', 'doner', [
    [24, 'Büfeyi açtı. Kapatmayı unuttu, kırk yıl açık kaldı.'],
    [35, 'Gece üçte bir öğrenciye tost yaptı. Öğrenci ertesi gün okulu bitirdi, tezini tosta adadı.'],
    [46, 'Küs bir çift aynı anda tost istedi. Kaşarı ortak koydu. Uzadı, barıştılar.'],
    [61, 'Bir gece büfe kapalıydı. Şehir uyuyamadı, belediye anons yaptı.'],
  ], ['Karışık (içinde ne olduğu sorulmaz)', 'Üç kuşağın gördüğü aynı tost makinesi', 'Son sayfasında “boş ver” yazan veresiye defteri'],
  'Acılı mı?', '84 yaşında öldü. Cenazesi gece üçteydi, herkes ayaktaydı.');

  kotu('istah', 'tabak', 'Yemek fotoğrafçısı', 'Her yemeğin fotoğrafını çekti, hiçbirini sıcak yemedi', 'bere', 'telefon', [
    [23, 'Köftenin fotoğrafını çekti. Işık kötüydü, ertesi gün yine denedi. Aynı köfteyle.'],
    [31, 'Üstten çekmek için sandalyeye çıktı. Sandalye çorbaya indi.'],
    [40, 'Bir milyon takipçisi oldu. Hiçbiri yemeğe çağırmadı, toktur sandılar.'],
    [55, 'İlk kez sıcak çorba içti. Dili yandı, hastanede tepsiyi çekti.'],
  ], ['84.000 soğumuş tabak', '“Dondurmanın Son Anları” (12 kare)', 'Üstünde “dokunmayın” yazan bir masa örtüsü'],
  'Durun, önce çekeyim.', '66 yaşında öldü. Helvası çok fotojenikti, yemeye kıyamadılar.');

  kotu('istah', 'mirasyedi', 'Mirasyedi', 'Dedesinden kalan fırını yedi. Gerçekten yedi', 'yok', 'simit', [
    [22, 'Dedesinden bir fırın kaldı. İlk gün vitrini, ikinci gün tezgâhın arkasını bitirdi.'],
    [28, 'Çırak “satacak poğaça kalmadı” dedi. Ağzı doluydu, başıyla onayladı.'],
    [36, 'Fırın battı. İcra memuru geldi, son simidi bölüştüler.'],
    [52, 'Amcasından da bir tatlıcı kaldı. Aile mahkemeye koştu, yetişemedi.'],
  ], ['Kırk yıllık bir fırın (afiyet olsun)', 'Camda “yarın açığız” yazısı', 'Kenarı ısırılmış bir tapu'],
  'Tadına bakıyordum.', '63 yaşında öldü. Vasiyeti kısaydı, bir köşesi yenmişti.');

  // ───────── HUYSUZLAR ─────────
  hayat('yok', 0, 'bekci', 'Müze bekçisi', 'Kırk yıl müzeyi bekledi, hiçbir şey olmadı', 'kasket', 'anahtar', [
    [26, 'Müzede gece bekçisi oldu. İlk gece hiçbir şey olmadı, raporu tam puan aldı.'],
    [39, 'Karşı müze soyuldu. Hırsızlar onunkine de girdi, onu heykel sanıp selam verdiler.'],
    [52, 'Bir ziyaretçi onu eser sanıp önünde yirmi dakika durdu. İkisi de duygulandı.'],
    [64, 'Emekli olunca müze onu sergiye aldı: “Oturan Kişi, karışık teknik.”'],
  ], ['14.600 adet “olay yok” raporu', 'Sergilenen bir tabure', 'Müze dükkânında kartpostalı'],
  'Olay yok.', '89 yaşında öldü. O günün raporunda tek satır var: “Olay var.”');

  kotu('yok', 'erteleme', 'Erteleme uzmanı', 'Hayatını pazartesi değiştirecekti', 'uyku', 'cay', [
    [24, 'Pazartesi spora başlayacaktı. O pazartesi bayrama denk geldi, öteki de soğuktu.'],
    [37, 'Erteleme üstüne bir kurs açtı. İlk ders ileri bir tarihe alındı.'],
    [48, 'Kapının gıcırtısını yağlayacaktı. Gıcırtı büyüdü, kendi evine çıktı.'],
    [60, 'Nihayet bir liste yaptı. İlk madde: “Listeyi temize çek.”'],
  ], ['2.900 pazartesi', 'Kutusu açılmamış koşu ayakkabısı', 'Bir romanın ilk cümlesinin yarısı'],
  'Bunu sonra konuşalım.', '79 yaşında öldü. Törene kendisi de geç kaldı, herkes oturmuştu.');

  hayat('hepsi', 0, 'kasaba', 'Kasabanın her şeyi', 'Kasabanın postacısı, berberi, itfaiyesi ve korosuydu', 'kep', 'makas', [
    [24, 'Kasabaya postacı geldi. Berber yoktu, iki mektup arasında saç kesti.'],
    [33, 'Yangın çıktı. İhbarı yapan, alan ve söndüren oydu.'],
    [45, 'Bandoda altı çalgı birden çaldı. Şefe küstü. Şef de kendisiydi, barışmaları bir yaz sürdü.'],
    [62, 'Emekli oldu. Yerine on bir kişi aldılar, hepsi geç geldi.'],
  ], ['Aynı kancada on bir şapka', 'Kendi kendine kestiği bir park cezası', 'Tek kişilik geçit töreni'],
  'Şu şapkayı değiştireyim, öyle konuşalım.', '92 yaşında gitti. Kasaba o gün ne kadar iş varmış, anladı.');

  kotu('hepsi', 'karisan', 'Her işe karışan komşu', 'Her işe karıştı, hiçbiri eskisi gibi olmadı', 'bigudi', 'terlik', [
    [29, 'Üst katın tesisatını tarif etti. Alt kat yüzme bilmiyordu.'],
    [38, 'Park eden arabaya “gel gel gel” dedi. Araba geldi, duvar da geldi.'],
    [47, 'Doğuma yetişen komşuya yol tarif etti. Bebek başka şehirde doğdu, adı “Sapak” kondu.'],
    [59, 'Kimse ona danışmaz oldu. Kendine danıştı, “ben olsam yapmazdım” cevabını aldı.'],
  ], ['9.000 adet “ben demiştim”', 'Hafif sola çeken bir asansör', 'Bütün apartmanın engellediği bir telefon numarası'],
  'Gel gel gel, daha var.', '74 yaşında öldü. Mezar kazılırken biri “biraz sola” dedi. Kimse dönüp bakamadı.');
})(typeof globalThis !== 'undefined' ? globalThis : window);

// Hayatların ikinci cildi. Alanlar js/meslekler.js ile aynı:
//   hayat(huy, derece, kimlik, meslek, manşet, şapka, eldeki, [yaş, olay]×4, eserler×3, söz, son)
// Derecesi 0 olanlar her sıraya çıkar; kotu() ile yazılanlar kötü hayattır.
(function (root) {
  const SP = root.SP;
  const hayat = (gene, rank, id, title, headline, hat, hand, yas, isler, soz, son, kotu = false) => SP.LIVES.push(Object.assign({ gene, rank, id, title, headline, hat, hand, yas, isler, soz, son }, kotu && { kotu }));
  const kotu = (gene, ...a) => hayat(gene, 0, ...a, true);

  // ───────── ZEKÂ ─────────
  hayat('zeka', 1, 'kumanda', 'Uydu mühendisi', 'Kayıp televizyon kumandasını bulan uyduyu fırlattı', 'mezuniyet', 'kumanda', [
    [23, 'Bitirme projesi olarak kendi kendini bulan gözlüğü yaptı. Proje kayboldu.'],
    [32, 'Evdeki kumandayı bulmak için uzaya uydu gönderdi. Uydu kumandayı buldu, pili bitikti.'],
    [41, 'Sistemi bütün ülkeye açtı. İlk gün 9 milyon kumanda, 4 milyon tek çorap ve bir kayınpeder bulundu.'],
    [54, 'Devlet nişanı aldı. Aynı akşam kaybetti, uydu koltuk arasında gösterdi.'],
  ], ['KOLTUK-1 uydusu', 'Üstüne oturulunca bağıran kumanda', '“Az Önce Buradaydı” adlı anı kitabı'],
  'Evren genişliyor ama kumanda hep aynı yerde.', '90 yaşında, elinde kumandayla gitti. Kanalı değiştirmeye kimse cesaret edemedi.');

  hayat('zeka', 1, 'uzayli', 'Uzay dilbilimcisi', 'Uzaylılarla ilk teması kurdu, dört saat oturdular', 'gozlukust', 'cay', [
    [24, 'Kedilerle karşılıklı konuşabilen ilk insan oldu. Konuşmayı kedi kısa kesti.'],
    [35, 'Uzaydan gelen sinyali çözdü. Mesaj şuydu: “Müsaitseniz annemler size gelecek.”'],
    [36, 'Uzaylılar dört saat oturdu. Kalktılar, kapıda iki saat daha konuştular.'],
    [58, 'Galaksiler arası misafirlik anlaşmasını imzaladı. Tek şart: haber vermeden gelinmeyecek.'],
  ], ['Uzaylıca sözlük (“yok canım, zahmet olmasın” maddesi 11 sayfa)', 'Kırk iki ayaklı misafire uygun terlik takımı', 'Dünya’nın ilk resmî ikram protokolü'],
  'Evrende yalnız değiliz. Çayı ona göre koyun.', '92 yaşında, misafir uğurlarken gitti. Vedalaşma kapıda üç gün sürdü.');

  hayat('zeka', 2, 'tahmin', 'İstatistikçi', 'Her şeyi doğru tahmin etti, hep bir gün kaymış', 'gozlukust', 'kalem', [
    [22, 'Final sorularının hepsini bildi. Bildikleri bir sonraki yılın sorularıydı.'],
    [33, 'Loto sonuçlarını hatasız hesapladı. Kuponu yatırdığında çekiliş dündü.'],
    [40, 'Yağmuru, seçimi ve kayınvalidesinin ziyaretini önceden bildi. Aile sadece üçüncüsü için önlem aldı.'],
    [56, 'Emeklilik gününü hesaplayıp veda pastasıyla geldi. Günü ertesi günmüş, pastayla bir gün daha çalıştı.'],
  ], ['Yüzde yüz doğru, 24 saat kaymalı hava durumu', '“Yarın Söylemiştim” adlı köşesi', 'Hep bir gün önce kutlanan 84 doğum günü'],
  'Ben yanılmadım. Takvim yanıldı.', '84 yaşında gitti. Kendi hesabına göre dün gitmişti.');

  hayat('zeka', 2, 'avukat', 'Avukat', 'Savunması herkesi ağlattı, müvekkili iki yıl aldı', 'yok', 'kitap', [
    [25, 'İlk davasında öyle güzel konuştu ki hâkim ağladı, savcı ağladı, müvekkil iki yıl aldı.'],
    [34, 'Trafik cezasına itiraz edip kazandı. Mahkemeye gelirken yeni bir ceza yemişti.'],
    [41, 'Komşunun horozunu savundu. Horoz duruşmanın ortasında hiç yeri olmayan bir çıkış yaptı.'],
    [57, 'Yılın avukatı seçildi. Rakibinin itiraz dilekçesini parayla kendisi yazdı, çok iyi yazmış, ödül gitti.'],
  ], ['Dört saatlik, on bir mendillik savunmalar', 'Horoz davası (emsal karar)', '“Reddi Hâkim, Reddi Damat” adlı anılar'],
  'Haklıydık. Sadece o gün değildi.', '87 yaşında “itiraz ediyorum” dedi. İtirazı kabul edildi, iki gün daha yaşadı.');

  hayat('zeka', 3, 'kutuphane', 'Kütüphaneci', 'Sessizlik rekoru kırdı, kimseye söyleyemedi', 'gozlukust', 'kitap', [
    [23, 'Kütüphanede işe başladı. İlk gün bir kitabı susturdu.'],
    [35, 'Kırk yıl önce alınmış bir kitabı kapı kapı gezip buldu. Gecikme cezası bir dairenin tapusuydu.'],
    [49, 'Rafları alfabeye göre değil, ruh hâline göre dizdi. “Canı sıkkın” rafı her gün boşaldı.'],
    [60, 'Emekli oldu. Veda konuşması on dakikalık kusursuz bir sessizlikti, ayakta dinlendi.'],
  ], ['Ülkenin gıcırdamayan tek sandalyesi', 'Kitap aralarından çıkan 312 kuru çiçek, 41 fatura, 1 dilim kaşar', '“Şşşt” (toplu eserler)'],
  'Şşşt.', '89 yaşında, okuduğu kitabın son sayfasında gitti. Arasına ayraç koymayı ihmal etmemişti.');

  hayat('zeka', 3, 'kombi', 'Kombi ustası', 'Kombinin dilinden anlayan tek insan', 'kep', 'anahtar', [
    [22, 'Fizik bölümünü bırakıp kombilere geçti. “İkisi de ısı, burada çay da veriyorlar” dedi.'],
    [30, 'Bir kombiyi kulağını dayayıp kırk dakika dinledi. “Üzgün” dedi. Haklıydı.'],
    [41, 'Bir binadaki bütün kombileri barıştırdı. O kış kimse evde kazak giymedi.'],
    [57, 'Genç kombiler için burs fonu kurdu. İlk bursiyer hâlâ yoğuşuyor.'],
  ], ['Tek tekmeyle tamir tekniği (patentli)', '“Su Basıncı 1,5” adlı şiir kitabı', 'Müşterilerden içilmiş 11.000 bardak çay'],
  'Kapatıp açtınız mı? Hayatı da öyle deneyin.', '85 yaşında, sıcacık bir evde gitti. Mahallenin kombileri o gece yarım saat sustu.');

  // ───────── KAS ─────────
  hayat('kas', 1, 'terlik', 'Olimpiyat ciritçisi', 'Annesinden öğrendiği terlik tekniğiyle dünya rekoru kırdı', 'bant', 'terlik', [
    [19, 'Stadyumda cirit yerine yanlışlıkla terliğini attı. Terlik stadyumdan çıktı, ilçeden de çıktı.'],
    [24, 'Olimpiyatta altın aldı. Terlik havada yön değiştirip rakibinin arkasından dolaştı.'],
    [33, 'Savunma uzmanları tekniğini inceledi. Rapora “durdurulamaz” yazıp ekine annesinin fotoğrafını koydular.'],
    [52, 'Terlik atma okulu açtı. İlk derste kolunu kaldırdı, bütün sınıf refleksle eğildi.'],
  ], ['112 metrelik terlik rekoru (36 numara, sol tek)', 'Köşeyi dönen atış', 'Annesine ithaf edilmiş altın terlik'],
  'Kaçma. Kaçarsan daha kötü olur.', '88 yaşında gitti. Törende herkes terliğini havaya attı, biri hâlâ inmedi.');

  hayat('kas', 1, 'damacana', 'Damacana takma şampiyonu', 'Damacanayı tek elle taktı, olimpik spor oldu', 'bant', 'damacana', [
    [18, 'Sucuda çalışırken asansör bozuldu. Dokuzuncu kata tek seferde 14 damacana çıkardı, evde kimse yoktu.'],
    [26, 'Damacana takma olimpik spor oldu. İlk şampiyon oydu, yere tek damla düşmedi.'],
    [37, 'Devrilen kamyonu elleriyle düzeltti. Şoför içerideydi, uyanmadı bile.'],
    [53, 'Heykelini diktiler. Heykeli yerine kendisi taşıdı, “bende dursun, düşürürsünüz” dedi.'],
  ], ['Dökmeden takma dünya rekoru (0,8 saniye)', 'Zile dirsekle basma tekniği', 'Koca bir mahalleyi iki yıl susuz bırakmama nişanı'],
  'Boşları kapıya koyun, gerisini düşünmeyin.', '91 yaşında, son damacanasını taktıktan sonra gitti. Su üç kez saygıyla fokurdadı.');

  hayat('kas', 2, 'kaleci', 'Kaleci', 'Bütün penaltıları kurtardı, golü hep kendi stoperi attı', 'kep', 'top', [
    [20, 'Bir maçta üç penaltı kurtardı. Maç 1-0 bitti, golü kendi stoperi atmıştı.'],
    [27, 'Finalde topu kafasıyla, göğsüyle ve kulağıyla çıkardı. Hakem kulağa sarı kart gösterdi.'],
    [34, 'Uzatmada ileri çıkıp gol attı. Geri dönerken boş kalesine yuvarlanan topla göz göze geldi.'],
    [50, 'Antrenör oldu. Takımına verdiği ilk taktik “birbirimize atmayalım” oldu.'],
  ], ['214 kurtarış, 9 ikincilik', 'Stoperine yazdığı 14 açık mektup', 'Kulak kurtarışı (ders kitaplarında)'],
  'Rakipten hiç korkmadım. Beni bizimkiler yordu.', '86 yaşında torununun şutunu çeldi. Top direkten döndü, yine girdi.');

  hayat('kas', 2, 'jokey', 'Jokey', 'Atı birinci oldu, kendisi yedi saniye sonra ikinci', 'kep', 'madalya', [
    [19, 'İlk yarışında ilk virajda attan düştü. At birinci geldi, o arkasından koşup ikinci oldu.'],
    [26, 'Fotofinişte burun farkıyla kaybetti. Burun kendisininkiydi, ameliyatı ciddi ciddi düşündü.'],
    [38, 'Atı emekli olup çiftlik aldı. Onu da seyis olarak işe aldı.'],
    [55, 'At onu yılın çalışanı seçti. Ödül bir elmaydı, yarısı yenmişti.'],
  ], ['41 ikincilik, 41 havuç', '“Atım Önde, Ben Arkada” belgeseli', 'Eyer üstünde öğle uykusu rekoru'],
  'Bu bir takım oyunuydu. Takım atmış.', '83 yaşında gitti. Atın torunları törene en önden katıldı.');

  hayat('kas', 3, 'beden', 'Beden eğitimi öğretmeni', 'Kırk yıl boyunca “serbest çalışın” dedi', 'kep', 'kronometre', [
    [24, 'İlk dersinde sınıfa bir top verip gölgeye oturdu. Yöntemi müfredata girdi.'],
    [33, 'Kar yağınca dersi içeride yaptı. Konu sandalyede oturmaktı, uygulamalıydı.'],
    [49, 'Üç öğrencisi millî sporcu oldu. Nasıl yetiştirdiğini sordular, “top vermiştim” dedi.'],
    [58, 'Emeklilikte ona aynı top hediye edildi. Top patlaktı, ikisi de duygulandı.'],
  ], ['Islıkla verilen 30 ayrı komut', 'Eşofmanla kıyılan bir nikâh (kendisininki)', '“Serbest” adlı beş ciltlik ders planı'],
  'Isınmadan yaşamayın.', '87 yaşında, gölgede gitti. Düdük hâlâ boynunda, almaya kimse cesaret edemedi.');

  hayat('kas', 3, 'cankurtaran', 'Cankurtaran', 'Otuz yazda 4 kişi, 900 terlik kurtardı', 'kep', 'megafon', [
    [21, 'Boğulan birini kurtarmak için atladı. Adam şnorkelle balık izliyormuş, küstü.'],
    [31, 'Megafonla “açılmayın!” diye bağırdı. Sahildeki bütün dükkânlar kapandı.'],
    [49, 'Açığa sürüklenen şişme timsahı komşu ülkeden geri getirdi. Timsaha vize istemişler, vermemişler.'],
    [60, 'Kulesi müze oldu. Müzeyi ıslak mayoyla gezmek zorunlu.'],
  ], ['900 terlik, 212 deniz yatağı, 1 karpuz', 'Burnu hiç soyulmayan ilk cankurtaran ödülü', 'Bir şişme timsahla ömürlük dostluk'],
  'Yemekten sonra yarım saat bekleyin. Ben otuz yıl bekledim.', '84 yaşında, gün batarken gitti. Deniz o akşam saygısından çarşaf gibiydi.');

  // ───────── SANAT ─────────
  hayat('sanat', 1, 'bekleme', 'Besteci', 'Telefonda bekleme müziğini yazdı, 4 milyar kişi sonuna kadar dinledi', 'fotr', 'telefon', [
    [22, 'Konservatuvarı bitirdi. İlk siparişi bir bankanın çağrı merkezinden geldi.'],
    [30, 'Bekleme müziği o kadar güzeldi ki müşteriler, temsilci açınca kapatıp yeniden aradı.'],
    [40, 'Eseri filarmoni çaldı. Her dört dakikada bir “Aramanız bizim için değerlidir” denince salon ağladı.'],
    [55, 'Dünyanın en çok dinlenen bestecisi oldu. Haberi vermek için arayıp kırk dakika beklettiler.'],
  ], ['“Lütfen Ayrılmayınız” (re minör)', '“Dokuzu Tuşlayın” operası', 'Asansörler için iki katlık senfoni'],
  'Sizi beklettim. Yine olsa yine bekletirim.', '93 yaşında gitti. Törende herkes sırasının gelmesini bekledi.');

  hayat('sanat', 1, 'leke', 'Çağdaş sanatçı', 'Halıdaki çay lekesi 40 milyona satıldı', 'bere', 'cay', [
    [24, 'Sergiye yetişirken tuvalin üstüne çay döktü. Eleştirmenler çığlık attı, beğenmişler.'],
    [33, 'Halısındaki leke müzayedede 40 milyona gitti. Annesi hâlâ “karbonatla çıkardı o” diyor.'],
    [41, 'Boş bir odaya “Aidat” adını verdi. Müze o oda için iki yıl aidat ödedi.'],
    [56, 'Dünyanın en büyük müzesi ona bir kat ayırdı. Temizlikçi ilk gece bütün katı sildi, eser tamamlandı.'],
  ], ['“Demlik 3” (halı üstüne çay)', '“Aidat” (boş oda)', '“Dokunmayınız” (üstünde dokunmayınız yazan bir levha)'],
  'Anlamadıysanız doğru anlamışsınız.', '88 yaşında gitti. Koltuğunda kalan çukur müzeye kaldırıldı.');

  hayat('sanat', 2, 'sair', 'Şair', 'En güzel şiirini peçeteye yazdı, garson masayı onunla sildi', 'fotr', 'kalem', [
    [21, 'İlk kitabı 12 adet sattı. On birini annesi aldı, on ikincisini de o başkasına zorla sattı.'],
    [32, 'Hayatının şiirini bir peçeteye yazdı. Garson masayı sildi, o peçeteyle.'],
    [49, 'Ulusal şiir yarışmasında ikinci oldu. Birinci, onun şiirini duvardan duyan komşusuydu.'],
    [59, 'Adı bir sokağa verildi. Sokak çıkmazdı, herkes çok yakıştırdı.'],
  ], ['“Peçeteden Kalanlar” (3 dize, 1 yağ lekesi)', '“Kira Günü” (ağıt)', 'Kâğıt helvaya yazılmış, sonra yenmiş bir destan'],
  'Kafiyeyi bulamadım ama kirayı da bulamadım.', '85 yaşında, son dizesini yarım bırakıp gitti. Eleştirmenler “en iyisi bu” dedi.');

  hayat('sanat', 2, 'dublor', 'Dublör', '63 filmde oynadı, yüzünü annesi bile göremedi', 'kovboy', 'klaket', [
    [22, 'Dokuzuncu kattan atladı, kusursuzdu. Kameraman kapağı açmayı unutmuş, bir daha atladı.'],
    [31, 'Bir filmde hem kovalayanı hem kaçanı oynadı. Kendini üç sokak sonra yakaladı.'],
    [40, 'En iyi ense ödülünü aldı. Sahneye sırtı dönük çıktı, salon ayağa kalktı.'],
    [54, 'Sonunda yüzünün göründüğü bir rol buldu. Rol, pencerede bekleyen adamdı, perde kapalıydı.'],
  ], ['63 film, 0 yüz', 'Kendi kendine attığı efsane yumruk', 'Ensesinin balmumu heykeli'],
  'Beni tanırsınız. Ama arkamdan.', '82 yaşında gitti. Gazeteler ilk kez yüzünü bastı, kimse tanımadı.');

  hayat('sanat', 3, 'kuafor', 'Kuaför', '“Uçlarından alın” dediler, öbür ucundan da aldı', 'bigudi', 'makas', [
    [20, 'İlk müşterisi “iki parmak” dedi. Kimin parmağı olduğunu sormamıştı.'],
    [31, 'Bir gelinin saçını o kadar kabarttı ki gelin arabaya tavandan bindi.'],
    [49, 'Fön makinesiyle mahallenin elektriğini kesti. Karanlıkta yaptığı model o yıl moda oldu.'],
    [59, 'Dükkânı kapatmak istedi. Müşteriler dağılmadı, zaten saçları da dağılmıyordu.'],
  ], ['“Rüzgârda Unutulmuş” modeli', 'Dert dinlerken fazladan kesilmiş 40 metre saç', 'Aynayı arkadan tutup “nasıl?” deme sanatı'],
  'Uzar o, uzar.', '86 yaşında gitti. Törende herkesin saçı çok güzeldi.');

  hayat('sanat', 3, 'vesikalik', 'Vesikalık fotoğrafçısı', 'Kırk yıl kimseyi güldürmedi, işi buydu', 'kasket', 'ampul', [
    [22, 'Stüdyosunu açtı. İlk müşteri güldü, dışarı çıkardı.'],
    [33, 'Bir adamı vesikalıkta o kadar iyi çekti ki havalimanında adamı değil, fotoğrafı geçirdiler.'],
    [49, 'Elli kişilik aile fotoğrafında herkesin gözü açık çıktı. Bilim insanları negatifi istedi.'],
    [60, 'Kendi vesikalığını çekti. Kırk yılda ilk kez güldü, fotoğraf geçersiz sayıldı.'],
  ], ['Kimsenin gözünü kırpmadığı tek aile fotoğrafı', '“Başınızı hafif sola” (üç dilde)', 'Arka fonda 38 yıl akan aynı şelale'],
  'Gülmeyin. Ben de zor tutuyorum.', '85 yaşında gitti. Anma fotoğrafı dört adet, biyometrik, beyaz fonda.');

  // ───────── KARİZMA ─────────
  hayat('karizma', 1, 'arabulucu', 'Dünya barışı elçisi', 'Apartman WhatsApp grubunda barışı sağladı, sıra dünyaya geldi', 'yok', 'telefon', [
    [27, 'Apartman grubundaki otopark savaşını tek bir sesli mesajla bitirdi. Mesaj on bir dakikaydı, sonunda herkes ağlıyordu.'],
    [34, 'Savaşın eşiğindeki iki ülke onu aradı. Sorun aynıydı: biri öbürünün yerine park etmiş.'],
    [42, 'Dünya liderlerini tek grupta topladı. İlk hafta sadece “hayırlı cumalar” görseli geldi, sonra barış geldi.'],
    [55, 'Nobel Barış Ödülü’nü aldı. Grup, aynı anda gelen alkış emojileriyle çöktü.'],
  ], ['“Gruptan Ayrıldı” antlaşması', 'Sesli mesajla durdurulan iki savaş, bir matkap', 'Kömürlükte imzalanan ateşkes'],
  'Arkadaşlar, burası ilan grubu değil lütfen.', '95 yaşında gitti. Grupta bir saat boyunca kimse yazmadı, bu bir ilkti.');

  hayat('karizma', 1, 'kral', 'Ada kralı', 'Tuvaleti sormak için indi, kral ilan edildi', 'yok', 'dondurma', [
    [25, 'Tatilde yanlış tekneye bindi. İndiği adada halk bir kral bekliyormuş, boyu tuttu.'],
    [33, 'İlk fermanı öğle uykusuydu. Ada o yıl mutlulukta dünya birincisi oldu.'],
    [49, 'Komşu ada savaş ilan etti. Plaj voleyboluyla çözdüler, savaşa bilet kesildi.'],
    [61, 'Gerçek kral çıkageldi. Etrafa baktı, “sen devam et” deyip şezlong istedi.'],
  ], ['Havluyla şezlong tutmayı yasaklayan ferman', 'Üstünde esnerken çekilmiş fotoğrafı olan para', 'Taç yerine geçen hasır şapka'],
  'Ben sadece tuvaleti sormuştum.', '92 yaşında gitti. Ada yas ilan etti, sonra vasiyeti gereği topluca denize girdi.');

  hayat('karizma', 2, 'sagdic', 'Profesyonel sağdıç', 'Kırk düğünde sağdıç oldu, takıyı hep öbürü aldı', 'yok', 'cicek', [
    [24, 'İlk düğününde halayı öyle bir çekti ki halay salondan çıkıp ilçe sınırını geçti.'],
    [32, 'Nikâh memuru soruyu yanlışlıkla ona sordu. Refleksle evet dedi, düzeltmek üç ay sürdü.'],
    [41, 'Kırkıncı düğününde damattan daha çok fotoğrafı çekildi. Arka masaya alındı.'],
    [56, 'Sonunda kendi düğününü yaptı. Bütün ilgiyi sağdıcı topladı.'],
  ], ['Dünyanın en uzun halayı (11 kilometre, 2 benzinlik)', '“Sağdıç da Ağlar” türküsü', 'Kırk ayrı düğünde kırk tabak aynı pilav'],
  'Damat ben değilim ama fotoğrafta önde durabilirim.', '83 yaşında gitti. İlçenin en kalabalık ikinci töreniydi, birincisi ertesi gündü.');

  hayat('karizma', 2, 'havadurumu', 'Hava durumu sunucusu', 'Ülkeye şemsiye sattırdı, kendisi hep ıslandı', 'yok', 'mikrofon', [
    [23, 'Canlı yayında “yağmur yok” dedi. Cümle bitmeden stüdyonun çatısı aktı.'],
    [34, 'Haritada üç yıl boyunca Ege’nin önünde durdu. İzmirliler havayı pencereden öğrendi.'],
    [49, 'Ana haberi ona vereceklerdi. O gün kendi tahminine güvenip montsuz çıkmış, yolda karda kalmıştı.'],
    [58, 'Veda yayınında herkese güneşli günler diledi. O anda dolu başladı.'],
  ], ['9.000 tahmin, 4.497 isabet', '“Parçalı Bulutlu” adlı parfümü', 'Ege’nin önünde geçen üç yıl'],
  'Yüzde elli demiştim. Yağdı ya da yağmadı.', '84 yaşında, güneşli bir günde gitti. Yağmur demişti.');

  hayat('karizma', 3, 'altingunu', 'Altın günü başkanı', 'Altın gününden koca bir ekonomi çıkardı', 'bigudi', 'cay', [
    [28, 'Altın gününe kura sistemi getirdi. İlk altı ay kura hep ona çıktı, yedinci ay gözlemci istendi.'],
    [36, 'Grubu 12 kişiden 4.000 kişiye çıkardı. Börek ihalesine yabancı firmalar girdi.'],
    [49, 'Bankacılar faizi sormak için aradı. “Önce bir oturun, çay koyayım” dedi.'],
    [60, 'Başkanlığı devretti. Törende gözyaşı döküldü, sonra altınlar iki kez sayıldı.'],
  ], ['Kısırın resmî ölçüsü (iki kepçe, biraz daha)', 'Dedikodunun tutanağa bağlanması', 'Dantelli ilk kredi kartı'],
  'Ben kimseye söylemem ama sana söyleyeyim.', '90 yaşında gitti. Altınlar sayıldı, eksik çıkmadı, herkes birbirine baktı.');

  hayat('karizma', 3, 'pazarci', 'Pazarcı', 'Domatese öyle bir bağırdı ki domates kızardı', 'kasket', 'megafon', [
    [19, 'İlk gün “gel vatandaş gel” dedi. Vatandaş geldi, gitmedi, hâlâ yanında çalışıyor.'],
    [30, 'Sesi pazarın öbür ucundaki terazileri oynattı. Zabıta desibel ölçtü, alet istifa etti.'],
    [41, 'Opera onu kadroya istedi. İlk provada “patlıcan bunlar, gözyaşı!” diye girdi, orkestra eşlik etti.'],
    [57, 'Tezgâhı torununa bıraktı. Torun fısıldıyor, iki sokak birden dönüp bakıyor.'],
  ], ['“Kesmece Bunlar” uzun havası', 'Üç mahalle öteden müşteri çağırma tekniği', 'Poşete fazladan atılmış 90.000 dal maydanoz'],
  'Hayat akşam pazarı gibi. Sona kalan ucuza gider ama eve de gider.', '84 yaşında gitti. Sesi pazarda iki gün daha yankılandı.');

  // ───────── MİZAH ─────────
  hayat('mizah', 1, 'kedibaskan', 'Çizgi romancı', 'Çizdiği suratsız kedi belediye başkanı seçildi', 'bere', 'kedi', [
    [23, 'Bir derginin köşesine suratsız bir kedi çizdi. Dergi kediyi kadroya aldı, onu stajyer yaptı.'],
    [31, 'Şaka olsun diye kediye seçim afişi çizdi. Kedi oyların yüzde 61’ini aldı.'],
    [39, 'Kedi göreve başladı. İlk icraatı masadaki her şeyi yere itmek oldu, halk “şeffaflık” dedi.'],
    [55, 'Kedi ikinci dönemini de kazandı. Çizerini danışman yaptı, danıştığı hiç görülmedi.'],
  ], ['“Suratsız” (412 cilt)', 'Üstünde pati izi olan 38 yönetmelik', 'Gülmekten durdurulmuş bir matbaa'],
  'Ben çizdim, o büyüdü. Evlat gibi, nankör.', '89 yaşında gitti. Kedi yarım gün yas ilan etti, sonra mama saati geldi.');

  hayat('mizah', 1, 'tursu', 'Reklam yazarı', 'Turşu reklamıyla bütün ülkeyi ağlattı', 'yok', 'tursu', [
    [25, 'Bir turşu reklamı yazdı. Salatalık kavanoza girerken ailesiyle vedalaşıyordu, ülke hıçkırdı.'],
    [32, 'Salatalık en iyi oyuncu ödülünü aldı. Teşekkür konuşması biraz ekşiydi.'],
    [43, 'Reklam üçlemeye döndü. Üçüncü bölümde kapağı kimse açamadı, finali yedi yıl bekledik.'],
    [56, 'Film festivalinde kırmızı halıya bir bidonla çıktı. Röportajı bidon verdi.'],
  ], ['“Kütür” üçlemesi', 'Açılmayan kapak için yapılan millî seferberlik', 'Turşu suyuyla yazılmış anılar'],
  'Hayat kavanoz gibi. Açılmıyorsa sıcak suya tut.', '91 yaşında gitti. Limoncularla sirkeciler törende ayrı saflarda durdu.');

  hayat('mizah', 2, 'fikra', 'Fıkra yazarı', 'Fıkrasını herkes anlattı, onun olduğunu kimse bilmedi', 'gozlukust', 'daktilo', [
    [22, 'Dünyanın en komik fıkrasını yazdı. Akşam yemekte amcası aynı fıkrayı ona anlattı.'],
    [34, 'Telif davası açtı. Hâkim fıkrayı dinledi, güldü, “bunu biliyordum” dedi.'],
    [49, 'Fıkra yarışmasına kendi fıkrasıyla katıldı. Aynı fıkrayı daha iyi anlatan biri kazandı.'],
    [58, 'Fıkranın sonunu değiştirdi. Herkes eskisini daha çok sevdi, ona eskisini önerdiler.'],
  ], ['“Adamın biri” diye başlayan 900 kayıp eser', 'Sonu unutulmuş 41 fıkra', 'Fıkrasını anlatan taksicilere verdiği 2.000 bahşiş'],
  'Onu ben yazdım. Bunu da ben yazdım. Gülmeyin, ciddiyim.', '85 yaşında gitti. Törende herkes onun fıkralarını anlattı, “kimindi bu?” dediler.');

  hayat('mizah', 2, 'taklit', 'Taklit sanatçısı', 'Kendisi gibi konuşma yarışmasında ikinci oldu', 'yok', 'mikrofon', [
    [20, 'Okul müdürünün sesiyle okulu tatil etti. Müdür de eve gitti.'],
    [29, 'Buzdolabı taklidiyle yetenek yarışmasında finale kaldı. Finaldeki rakibi gerçek bir buzdolabıydı.'],
    [38, 'Bankayı kendi sesiyle aradı. “Taklit yapmayın lütfen” deyip kapattılar.'],
    [56, 'Kendisi gibi konuşma yarışmasına girdi. İkinci oldu, birinci çok benziyordu.'],
  ], ['“Kombi, Martı, Kayınpeder” albümü', 'Bir buzdolabıyla düet', 'Annesini annesinin sesiyle arayıp azar işittiği 12 dakika'],
  'Bu benim sesim. Galiba.', '84 yaşında gitti. Üç gün kimse inanmadı, “bırak şimdi” dediler.');

  hayat('mizah', 3, 'veteriner', 'Veteriner', 'Papağan hastalarıyla tartıştı, hepsini kaybetti', 'yok', 'kedi', [
    [25, 'Kliniğini açtı. İlk hastası hiç konuşmayan bir papağandı; üç gün sonra sahibi onu susturmaya getirdi.'],
    [36, 'Bir kediyi muayene masasına koydu. Kedi masadaki her şeyi yere attı, sonra onu muayene etti.'],
    [49, 'Bir kaplumbağa acil servise geldi. Randevusu geçen haftaymış.'],
    [60, 'Emekli oldu, bütün hastaları uğurlamaya geldi. Köpekler ağladı, kediler “bitti mi?” diye baktı.'],
  ], ['Kediye kibarca hap yutturma denemeleri (0/5.000)', 'Kaplumbağa ambulansı', 'Papağana kaybedilmiş 212 tartışma'],
  'Hayvanlar yalan söylemez. Papağan hariç.', '88 yaşında gitti. Papağan üç gün boyunca onun sesiyle “sıradaki!” dedi.');

  hayat('mizah', 3, 'nikah', 'Nikâh memuru', 'Elektrik kesikken nikâh kıydı, iki çift fazladan evlendi', 'yok', 'cicek', [
    [26, 'İlk nikâhında defteri yanlış kişiye imzalattı. Fotoğrafçı o gün bugündür mutlu bir evlilik sürüyor.'],
    [37, 'Gelin “hayır” dedi. Şaka sandı, üç kez daha sordu, dördüncüde damat “ben de” dedi.'],
    [49, 'Elektrik kesildi, nikâhı karanlıkta kıydı. Işık gelince iki çift fazladan evlenmişti.'],
    [59, 'Beş bininci nikâhını kıydı. Şahit masasında ilk evlendirdiği fotoğrafçı oturuyordu.'],
  ], ['5.000 nikâh, 5.000 kez aynı espri', 'Ayağa basma istatistikleri (gelinler önde)', 'Kendi nikâhına geç kalma (başka nikâhı vardı)'],
  'Şahitler de “evet” dedi mi? Herkes desin, çıkalım.', '87 yaşında gitti. Defterin son sayfasını kendi imzalamıştı.');

  // ───────── İŞTAH ─────────
  hayat('istah', 1, 'gozkarari', 'Moleküler aşçı', 'Annesinin “göz kararı” tarifini ölçmeyi başardı', 'asci', 'kepce', [
    [24, 'Annesinden börek tarifi istedi. Tarif şuydu: “Göz kararı süt, alabildiğine un.”'],
    [35, 'On bir yıl ölçüm yaptı. Alabildiğine unun tam 742 gram olduğunu dünyaya duyurdu.'],
    [41, 'Üç yıldız aldı. Müfettişler dördüncüyü verecekti, annesi “şımartmayın” dedi.'],
    [56, 'Tarif kitabı 60 dile çevrildi. Annesi okudu, kenarına “tuzu eksik” yazıp geri yolladı.'],
  ], ['“1 Göz = 18 Gram” adlı kitap', 'Kulak memesi kıvamını ölçen cihaz', 'Annesinin beğendiği tek tabak (yarım beğeni)'],
  'Bilim önemli. Ama annem haklı.', '92 yaşında sofradan kalktı. “Ellerinize sağlık” dedi, yemekleri kendisi yapmıştı.');

  hayat('istah', 1, 'dondurma', 'Dondurma kralı', 'Kutup ayısına dondurma sattı', 'kasket', 'dondurma', [
    [21, 'Külahı uzatıp geri çekme numarasını çok geliştirdi. Bir müşteri dondurmasını iki gün sonra alabildi.'],
    [32, 'Kutupta şube açtı. İlk müşteri bir ayıydı, “fıstık da olsun mu?” sorusunu iyi karşıladı.'],
    [40, 'Dondurması hiç erimedi. Bilim insanları inceledi, hepsi iki top aldı.'],
    [54, 'Dünyanın en uzun külahını yaptı. Ucundan başlayan çocuk, ortasına geldiğinde askere gitti.'],
  ], ['Kutup şubesi (gel-al)', '47 dakikalık külah gösterisi', 'Soğanlı dondurma (3 satış, üçü de kendisine)'],
  'Al. Aldın mı? Alamadın.', '90 yaşında gitti. Vasiyeti gereği çelengi üç kez uzatıp geri çektiler.');

  hayat('istah', 2, 'kofte', 'Köfte yeme sporcusu', 'Dünya finalini tek köfteyle kaybetti', 'bant', 'kasik', [
    [22, 'Bir açık büfeye girdi. Akşam kapıya “kapalı büfe” yazısı asıldı.'],
    [30, 'Dünya finalinde 86 köfte yedi. Rakibi 87 yedi, üstüne tatlı sordu.'],
    [39, 'Rövanşta 90’a çıktı. Kural değişmiş, artık garnitür de sayılıyormuş.'],
    [53, 'Diyetisyen oldu. Hastalarına “ben hepsini yedim, bir şey yok, siz yemeyin” dedi, çok ikna ediciydi.'],
  ], ['86 köftelik gümüş madalya', 'Kemerine açılmış 14 yeni delik', 'Açık büfelerin girişinde asılı fotoğrafı (“almayınız”)'],
  'Ben doymadım. Süre bitti.', '81 yaşında gitti. Tabağında bir köfte kalmıştı, herkes hangisi olduğunu biliyordu.');

  hayat('istah', 2, 'menemen', 'Menemenci', 'Menemene soğan koydu, ülke ikiye bölündü', 'asci', 'tava', [
    [25, 'Menemen salonu açtı, kapıya “soğanlı” yazdı. Öğlene kadar tam karşısına soğansızı açıldı.'],
    [34, 'Soğan için referandum yapıldı. Yüzde 49,9 aldı.'],
    [41, 'Rakibiyle barışıp ortak dükkân açtı. Ortasından duvar geçiyor, duvarın yarısı soğanlı.'],
    [57, 'Şehir ona heykel dikti. Elindeki tavada ne olduğu hâlâ tartışılıyor.'],
  ], ['Soğandan arındırılmış tampon bölge', '“Ekmeğini Ban” bildirgesi', 'Çerçeveletilmiş yüzde 49,9'],
  'Ben soğanı koydum. Gerisi sizin vicdanınız.', '86 yaşında gitti. Törende ağlayanların yarısı soğandan ağladı.');

  hayat('istah', 3, 'cayci', 'Çaycı', 'Bir gün çay dağıtmadı, koca iş hanı çöktü', 'kasket', 'cay', [
    [19, 'İş hanında çaycılığa başladı. 24 bardakla merdivenden düştü, çay dökülmedi, kolu kırıldı.'],
    [33, 'Bir gün grev yaptı. İş hanı yarım saatte çöktü, borsa hafif sallandı.'],
    [49, 'Çay götürdüğü toplantıda “almayın o şirketi” dedi. Almadılar, şirket ertesi gün battı.'],
    [61, 'Yönetim kuruluna girdi. İlk kararı açık çayı yasaklamak oldu.'],
  ], ['11 milyon bardak çay, 2 şeker', 'Dört ciltlik veresiye defteri (roman olarak da basıldı)', '“Tavşan kanı”nın resmî renk kodu'],
  'Tazeleyeyim mi? Bu bir soru değil.', '88 yaşında kaşığını bardağın üstüne koydu. Herkes anladı.');

  hayat('istah', 3, 'serpme', 'Serpme kahvaltıcı', 'Masaya 112 tabak koydu, masayı bir daha bulamadılar', 'asci', 'tava', [
    [24, 'Kahvaltı salonu açtı. İlk masaya 46 tabak koydu, müşteri çatalını koyacak yer bulamadı.'],
    [35, 'Tabak sayısı 112’ye çıktı. Masayı aradılar, meğer altındaymış.'],
    [49, 'Bir aile sabah geldi, akşam da oradaydı. İkametgâhı oraya aldırdılar.'],
    [60, 'Evde sade bir kahvaltı yapmak istedi. Eli alışmış, kendine 70 tabak hazırladı.'],
  ], ['112 tabaklık masa (iki ilçeye giriyor)', 'Kimsenin yemediği 40.000 kâse kayısı reçeli', '“Çay Sınırsız” davası (iki yıl sürdü)'],
  'Az koydum. Eksik bir şey var mı?', '85 yaşında, bir pazar sabahı gitti. Masayı toplamak üç gün sürdü.');

  // ───────── BELİRGİN HUYU OLMAYANLAR VE HER ŞEYDEN BİRAZ ─────────
  hayat('yok', 0, 'sira', 'Sıra bekleyicisi', 'Kırk yıl sıra bekledi, sırası gelince niye geldiğini unuttu', 'yok', 'fatura', [
    [22, 'Bankadan 742 numarayı aldı. Ekranda 12 yazıyordu, oturdu.'],
    [31, 'Aynı sırada bekleyen biriyle evlendi. Nikâha 380 numarada gittiler, döndüklerinde 381’di.'],
    [50, 'Beklerken üç çocuk büyüttü, İspanyolca öğrendi, iki koltuk eskitti.'],
    [59, 'Ekranda 742 yandı. Kalktı, “ben ne için gelmiştim?” dedi, geri oturdu.'],
  ], ['Yazısı silinmiş 742 numaralı fiş', 'Bekleme salonundaki bitkiye verdiği isim (Selahattin)', 'Hiç acele etmemiş bir çift ayakkabı'],
  'Acelem yok. Siz geçin.', '93 yaşında sırası geldi. İtiraz etmedi.');
  hayat('hepsi', 0, 'tanidik', 'Tanıdık', 'Herkesin “bir tanıdığım var” dediği kişi oydu', 'yok', 'telefon', [
    [25, 'Bir arkadaşının işini halletti, sonra onun arkadaşınınkini. Üç yıla ülkenin yarısının “tanıdığı” oldu.'],
    [34, 'Birine tesisatçı, tapu memuru ve cerrah buldu. Üçü de kendisiydi.'],
    [49, 'Uzay ajansı aradı. Rokette cam kenarı için bir tanıdık lazımmış.'],
    [60, 'İlk kez kendi işi düştü, kimi arayacağını bilemedi. Aynaya bakıp rica etti.'],
  ], ['Hiç sıra beklememiş 40.000 kişi', 'Rehberinde “Tesisat” soyadlı 900 kişi', '“Benim Adımı Ver” adlı özgeçmişi'],
  'Hallederiz. Sen benim adımı ver.', '94 yaşında gitti. Orada da bir tanıdığı varmış, cam kenarı vermişler.');

  // ───────── KÖTÜ HAYATLAR ─────────
  kotu('zeka', 'sifre', 'Eski siber güvenlikçi', 'Kırılamayan şifreyi buldu, sonra unuttu', 'gozlukust', 'anahtar', [
    [24, 'Kırılamayan şifreyi icat etti. Yazdığı kâğıdı güvenlik gereği yedi.'],
    [31, 'Sistem annesinin kızlık soyadını sordu. Annesi de şifrelemiş, söylemedi.'],
    [40, 'Evinin akıllı kilidi onu tanımadı. Üç kış balkonda yaşadı.'],
    [56, 'Robot olmadığını kanıtlamak için trafik lambalı kareleri seçti. Birini kaçırdı, robot sayıldı.'],
  ], ['Kimsenin açamadığı bir hesap (kendisi dahil)', '“Şifremi unuttum” düğmesine 90.000 tıklama', 'Balkonda geçmiş üç kış'],
  'Şifremi bir hatırlasam her şeyi anlatacağım.', '68 yaşında öldü. Mezar taşında adı altı yıldızla yazıyor.');
  kotu('zeka', 'zaman', 'Zaman makinesi mucidi', 'Geçmişe gidip aynı hatayı bir daha yaptı', 'huni', 'kronometre', [
    [27, 'Zaman makinesini yaptı. Beş dakika geriye gidip kendine “yapma” dedi, kendini dinlemedi.'],
    [34, 'Loto sonuçlarını ezberleyip geçmişe döndü. Kuponu doldurdu, kalem dün bitmişti.'],
    [41, 'Gençliğine gidip kendine öğüt verdi. Genç hâli “bu kim ya?” deyip yürüdü.'],
    [55, 'Makineyi satışa çıkardı. Alıcı parayı yarın ödeyeceğini söyledi, dün kaybolmuş.'],
  ], ['Üç kez yaşanmış aynı salı', 'Haftaya yazacağı bir özür mektubu', 'Geçmişte unutulmuş bir şemsiye'],
  'Bunu size yarın da söylemiştim.', '66 yaşında öldü. Üçüncü seferdi, artık kimse şaşırmadı.');

  kotu('kas', 'maskot', 'Takım maskotu', 'Palamut kostümünün fermuarı 17 yıl açılmadı', 'yok', 'top', [
    [20, 'Takımın maskotu oldu: dev bir palamut. Fermuar ilk gün bozuldu.'],
    [28, 'Fermuar hâlâ bozuktu. Sevdiği kişi onu başka bir palamutla terk etti.'],
    [37, 'Takım küme düştü. Taraftar öfkeyle sahaya limon attı.'],
    [52, 'Kostüm sonunda kesilerek çıkarıldı. Onu kimse tanımadı, en çok da kendisi.'],
  ], ['Deplasmanda son anda yenmekten kurtulma (2 kez)', '17 yıl, tek kıyafet', 'Kedilerin karşılıksız sevgisi'],
  'Dışım palamut ama içim hamsi.', '72 yaşında öldü. Cenazeye en çok martı geldi.');
  kotu('kas', 'salon', 'Batan spor salonu sahibi', 'Ocakta 900 üyesi vardı, şubatta iki', 'bant', 'fatura', [
    [26, 'Bütün birikimiyle spor salonu açtı. Şubatta iki üye kaldı, biri montunu almaya gelmişti.'],
    [33, 'Koşu bandı ters çalıştı. Üyeler girdiklerinden kilolu çıktı.'],
    [41, 'Salonu dinlenme salonuna çevirdi. Elektrik faturası kaslarından hızlı büyüdü.'],
    [54, 'Aletleri hurdacıya verdi. Hurdacı onları taşırken kas yaptı, karşıya salon açtı.'],
  ], ['Üstünde sadece havlu kurutulmuş 14 koşu bandı', 'Ayna karşısında geçmiş 20 yıl', 'Hâlâ süren “ilk ay bedava” kampanyası'],
  'Pazartesi başlıyoruz.', '69 yaşında öldü. Salon üyelere hâlâ mesaj atıyor: “Sizi özledik.”');

  kotu('sanat', 'dovme', 'Dövmeci', '“Sonsuz Aşk” yerine “Sonsuz Aks” yazdı', 'bant', 'kalem', [
    [22, 'İlk dövmesinde “Sonsuz Aşk” yerine “Sonsuz Aks” yazdı. Müşteri mecburen oto tamircisi oldu.'],
    [30, 'Birinin sırtına aslan çizdi. Plajda herkes “ne güzel poğaça” dedi.'],
    [39, 'Bir dövmenin tam ortasında silgi istedi. Müşteri bunu duydu.'],
    [53, 'Dükkânı kapandı. Kapıya “Kapalyız” yazıp gitti.'],
  ], ['Poğaçaya benzeyen 11 aslan', 'Müşterisine adını değiştirten bir isim dövmesi', 'Boydan boya “özür dilerim” yazılı bir kol'],
  'Kolunuzu oynatmasaydınız aslandı.', '70 yaşında öldü. Mezar taşını kendi yazmıştı: “Huzur içinde yatıyrum.”');
  kotu('sanat', 'opera', 'Opera sanatçısı', 'Tiz notayla bütün camları kırdı, hepsini ödedi', 'fotr', 'fatura', [
    [25, 'İlk temsilinde tiz notayı bastı. Avize, kadehler ve şefin gözlüğü aynı anda gitti.'],
    [33, 'Penceresi olan hiçbir salon onu istemedi. Kapalı bir otoparkta konser verdi, 9 araç dinledi.'],
    [41, 'Ses tellerini dinlendirmek için bir yıl sustu. Evdekiler o yılı hâlâ özlemle anıyor.'],
    [56, 'Son konserinde tek cam bile kırılmadı. En çok buna ağladı.'],
  ], ['Kırılmış 1.204 bardak, 1 akvaryum (balık iyi)', 'Camcılar odasının onursal üyeliği', 'Duşta verilmiş tek kusursuz konser'],
  'La sesi güzel çıktı. Camcı da geldi zaten.', '73 yaşında öldü. Törende bir bardak kendiliğinden çatladı.');

  kotu('karizma', 'kocluk', 'Yaşam koçu', 'Zenginliğin 7 adımını yazdı, altıncıda haciz geldi', 'yok', 'megafon', [
    [27, '“Sınırlarını Aş” semineri verdi. Katılımcılar sınırı gerçekten aştı, konsolosluk aradı.'],
    [34, 'Kendine koçluk yapmaya başladı. İlk seansta kendisiyle anlaşamadı, parasını geri istedi.'],
    [41, '“Zenginliğin 7 Adımı” kitabını yazdı. Altıncı adımı yazarken haciz geldi.'],
    [55, 'Her sabah aynaya “harikasın” dedi. Bir sabah ayna çatladı.'],
  ], ['Beş buçuk adımlık başarı formülü', 'Motivasyonla itilen bir araba (çalışmadı)', 'Kendi kendine verdiği tek yıldızlı yorum'],
  'Düşmekten korkmayın. Aşağısı kalabalık, ben de buradayım.', '67 yaşında öldü. Son sözü “enerjini düşürme” oldu, elektrik borçtan kesikti.');
  kotu('karizma', 'aday', 'Ebedi aday', 'On bir seçime girdi, toplam dört oy aldı', 'yok', 'mikrofon', [
    [30, 'Site yöneticiliğine aday oldu. Bir oy aldı, eşiyle o akşam uzun uzun konuştular.'],
    [36, 'Muhtarlığa aday oldu. Seçim şarkısı günde altmış kez çalınca mahalle taşındı.'],
    [41, 'Tek aday olduğu seçimi de kaybetti. Sandıktan boş kâğıt çıktı, boş kâğıt görevi iyi yapıyor.'],
    [56, 'On birinci seçimde kendine oy vermedi. “Bir değişiklik lazım” dedi.'],
  ], ['Toplam 4 oy (3’ü itirazlı)', 'Nehri olmayan ilçeye köprü sözü', 'Direklerde hâlâ gülümseyen 2.000 afiş'],
  'Kazanırsam ilk işim şaşırmak olacak.', '74 yaşında öldü. Cenazesine dört kişi geldi, oylar böylece ortaya çıktı.');

  kotu('mizah', 'gulme', 'Gülme krizi hastası', 'Nikâhında “evet” yerine güldü, evlenemedi', 'yok', 'balon', [
    [23, 'Nikâhında “evet” diyecekken güldü. Memur üç kez sordu, üçünde de güldü, evlenemedi.'],
    [31, 'İş görüşmesinde “zayıf yönünüz?” sorusuna yirmi dakika güldü. Cevap sayıldı, almadılar.'],
    [40, 'Hâkim “komik olan ne?” diye sordu. Anlatamadı, üç ay aldı.'],
    [57, 'Doktor “gülmek ömrü uzatır” dedi. Muayene de dört saat uzadı.'],
  ], ['Bozulmuş 14 saygı duruşu', 'Bütün kütüphanelerden ömür boyu men', 'Drama filmlerinde tek kişilik kahkaha'],
  'Çok özür dilerim, gerçekten çok üzgünüm, ay dur.', '71 yaşında öldü. Neye güldüğünü tam anlatacaktı.');
  kotu('mizah', 'yanlisgrup', 'Kovulan sosyal medyacı', 'Patronun dedikodusunu patronun olduğu gruba yazdı', 'kulaklik', 'telefon', [
    [22, 'Patronla ilgili esprisini patronun da olduğu gruba yazdı. Sildi; “bu mesaj silindi” yazısı daha çok merak uyandırdı.'],
    [29, 'Taziye mesajının altına yanlışlıkla gülen yüz koydu. Düzeltmek için ikincisini koydu, o da dans ediyordu.'],
    [38, 'Toplantıda mikrofonunu açık unuttu. Bütün şirket onun mantıyla yaptığı konuşmayı dinledi.'],
    [54, 'Telefonu bırakıp mektuba döndü. İlk mektubu yanlış adrese gitti.'],
  ], ['Silinmiş 8.000 mesaj, hepsi okunmuş', 'Bütün şirkete giden “canım börek çekti” e-postası', 'Kamerası açık unutulmuş 3 öğle uykusu'],
  'Yanlış grup, kusura bakmayın.', '68 yaşında öldü. Ölüm ilanı satılık araba grubuna düştü, iki kişi fiyat sordu.');

  kotu('istah', 'diyet', 'Diyet kitabı yazarı', 'Kırk yıl boyunca her pazartesi diyete başladı', 'yok', 'kasik', [
    [25, '“30 Günde Zayıfla” kitabını yazdı. Yayınevi kutlama için baklava getirdi, tepsiyi o kapattı.'],
    [33, 'Buzdolabına kilit taktı. Gece acıktı, kilidi yedi.'],
    [41, 'Detoks kampına yazıldı. Üçüncü gün kampın maskotu olan tavuk kayboldu.'],
    [55, 'Konuşan tartı aldı. Tartı ilk gün sustu, ikinci gün evden taşındı.'],
  ], ['Başlanmış 2.080 pazartesi', '“Son Bir Lokma” serisi (9 cilt)', 'Kilidi ısırılmış bir buzdolabı'],
  'Bu son. Yarından sonra bu da son.', '66 yaşında, bir pazar gecesi öldü. Ertesi gün kesin başlıyordu.');
  kotu('istah', 'kurye', 'Kovulan kurye', 'Siparişleri yolda tattı, pizzayı ördeklere teslim etti', 'kep', 'fatura', [
    [21, 'Motorla kurye oldu. İlk siparişte patatesler yolda “eksildi”, ifadesi ketçaplıydı.'],
    [29, 'Müşteri “kapıya bırakın” dedi. Bıraktı, teslimatı kedi imzaladı.'],
    [37, 'Navigasyon onu bir göle götürdü. Pizzayı ördekler aldı, bahşiş vermediler.'],
    [52, 'Kendi evine sipariş verdi. Yine geç geldi, kendine bir yıldız verdi.'],
  ], ['“Yolda açılmış” 900 kutu', '2,1 puan (annesi oy verdikten sonra)', 'Göl kenarında sadık bir müşteri kitlesi'],
  'Altı lahmacun demiştiniz. Yol uzundu.', '64 yaşında öldü. Cenaze arabası yolu şaşırıp göle gitti, ördekler hazırdı.');

  kotu('yok', 'abone', 'Abone', 'Ücretsiz denemeyi iptal etmeyi unuttu', 'uyku', 'kumanda', [
    [23, 'Bir haftalık ücretsiz deneme başlattı. İptal düğmesini aradı, sayfa “üzgün müsünüz?” diye sordu.'],
    [30, 'Deneme sürümü kırk aboneliğe dönüştü. Biri sadece boş ekran yayınlıyordu, onu izledi.'],
    [41, 'Maaşı yattığı gibi aboneliklere dağıldı. Banka arayıp “biz de izliyoruz, güzelmiş” dedi.'],
    [55, 'İptal hattını aradı. Bekleme müziği güzeldi, onu da paketine eklediler.'],
  ], ['61 abonelik, 0 izlenmiş film', '44 dakikalık “emin misiniz?” sohbeti', 'Hiç gitmediği spor salonunun en sadık üyesi'],
  'Yarın iptal edeceğim.', '71 yaşında öldü. Aboneliği otomatik yenilendi.');
  kotu('hepsi', 'cv', 'On iki diplomalı işsiz', 'On iki diploma aldı, “fazla nitelikli” bulundu', 'mezuniyet', 'fatura', [
    [26, 'Dördüncü diplomasını aldı. İş görüşmesinde “tecrübe yok” dediler.'],
    [35, 'On yıl tecrübe yaptı. Bu sefer “genç bir ekip arıyoruz” dediler.'],
    [41, 'Diplomalarının beşini sakladı. İlanda aranan, sakladıklarından biriydi.'],
    [57, 'Sonunda işe alındı. Şirket o gün kapandı, kapanış konuşmasını ona yazdırdılar.'],
  ], ['12 diploma, asacak 0 duvar', '3.400 adet “değerlendirip döneceğiz” e-postası', 'Kendine yazdığı ret mektubu (çok nazik)'],
  'Beş yıl sonra kendimi bu bekleme odasında görüyorum.', '70 yaşında öldü. Ertesi sabah bir şirket aradı, hemen başlayabilir miymiş.');
})(typeof globalThis !== 'undefined' ? globalThis : window);

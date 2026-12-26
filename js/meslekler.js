// Doğacak hayatların ilk cildi (devamı js/meslekler2.js ve meslekler3.js). Her huy için derece başına beş hayat var, ikisi burada:
//   1. olan destan yazar, 2. olan hep kıl payı kaçırır, 3. ve sonrası keyfine bakar.
// Dosyanın sonundaki kötü hayatlar dereceye bakmaz, birinciye de çıkabilir.
// yas: [yaş, olay]
(function (root) {
  const SP = (root.SP = root.SP || {});
  const L = (SP.LIVES = []);
  const add = (gene, rank, id, title, headline, hat, hand, d) => L.push(Object.assign({ gene, rank, id, title, headline, hat, hand }, d));

  // ───────── ZEKÂ ─────────
  add('zeka', 1, 'mars', 'Uzay mühendisi', 'Mars’a ilk çay ocağını kurdu', 'astronot', 'cay', {
    yas: [
      [24, 'Uçak mühendisliğini birincilikle bitirdi. Mezuniyet konuşması dört saniye sürdü: “Acelem var.”'],
      [31, 'Yarım depo yakıtla iki kat uzağa giden roket motorunu tasarladı. Sırrını soranlara “Kuyruğu sağa sola sallıyor” dedi.'],
      [39, 'Mars’a inen ilk ekibe komuta etti. Yüzeye basınca ilk sözü “Burada oksijen yok ama çay var” oldu.'],
      [52, 'Olympus Dağı’nın eteğinde kırk kişilik çay ocağı açtı. Haritada 4,9 puanı var; tek şikâyet: “Servis yedi ay sürdü.”'],
    ],
    isler: ['Sarmal Kuyruk roket motoru', 'Yerçekimsiz ortamda dökülmeyen ince belli bardak', 'Mars’ın ilk ve tek okey masası'],
    soz: '250 milyon kişiyi solladım. Uzay trafiği bana vız gelir.',
    son: '91 yaşında veda etti. Adı Mars’ta bir kratere verildi; kraterin içi hâlâ demli kokuyor.',
  });
  add('zeka', 1, 'pazartesi', 'Nobel ödüllü bilim insanı', 'Pazartesi sendromunun tedavisini buldu', 'mezuniyet', 'tup', {
    yas: [
      [22, 'Tıp fakültesinde anatomi hocasının kitabında üç hata buldu. Hoca kitabı ona yeniden yazdırdı.'],
      [33, '1.412 başarısız denemeden sonra pazartesi sendromunu durduran proteini ayrıştırdı. Tarih: bir pazartesi.'],
      [38, 'Nobel Tıp Ödülü’nü aldı. Kürsüde dans etti, çünkü artık haftanın her günü cumaydı.'],
      [55, 'Formülü bedavaya bütün dünyaya verdi. Patronlar ağladı, işçiler heykelini dikti.'],
    ],
    isler: ['Pazartesin adlı ilaç (tek yan etkisi ıslık çalmak)', 'Alarmı kapatınca gerçekten uyandıran yastık', '“Beş Dakika Daha: Bir Uyku Kuramı” kitabı'],
    soz: 'Deney 1.411’de bıraksaydım bugün hâlâ pazartesiydi.',
    son: '94 yaşında, bir cuma akşamüstü, tam mesai biterken gözlerini yumdu.',
  });
  add('zeka', 2, 'satranc', 'Satranç büyükustası', '59 kişiyi aynı anda yendi, altmışıncısı dokuz yaşındaydı', 'yok', 'satranc', {
    yas: [
      [23, 'Aynı anda 60 kişiyle satranç oynadı. 59’unu yendi, altmışıncısı dokuz yaşındaydı.'],
      [30, 'İlk dünya şampiyonluğu maçında rakibine “iyi misin?” diye sordu. Rakip iyiymiş.'],
      [41, 'Beşinci finalini de kaybetti. Gazeteler “Satrancın ebedi veliahtı” yazdı, kesip duvarına astı.'],
      [56, 'Kendi adıyla anılan bir açılış buldu. Açılışın özelliği, güzel başlayıp ikincilikle bitmesi.'],
    ],
    isler: ['Beş gümüş madalya, tertemiz parlatılmış', '“İki Hamle Sonrası” adlı çok satan kitap', 'Parktaki emeklilere karşı 3 galibiyet, 418 yenilgi'],
    soz: 'Şah mat olmadım. Ben sadece çok uzun düşünüyorum.',
    son: '88 yaşında, sıra kendisindeyken uyuyakaldı. Rakibi beraberliği kabul etti.',
  });
  add('zeka', 2, 'mucit', 'Mucit', 'Her şeyi icat etti, patent ofisine hep ikinci vardı', 'gozlukust', 'ampul', {
    yas: [
      [21, 'Kendi kendine toplanan şemsiyeyi icat etti. Patent ofisine vardığında önündeki kişi aynı şemsiyeyi tutuyordu.'],
      [34, 'Bulaşığı kendi yıkayan tabağı yaptı. Aynı hafta biri “yenilebilir tabak” çıkardı.'],
      [46, 'Işınlanma cihazını tamamladı. Patent ofisine ışınlandı ama öğle arasıydı.'],
      [57, 'Dünyanın en hızlı patent başvuru sistemini icat etti. Bunu ilk kez zamanında tescil ettirdi.'],
    ],
    isler: ['112 icat, 111 “az önce verildi” damgası', 'Tek çorap üreten çamaşır makinesi', 'Patent ofisinde adına ayrılmış bekleme koltuğu'],
    soz: 'Fikir benimdi. Taksi geç geldi.',
    son: '86 yaşında, ölümsüzlük iksirini bulduktan bir gün sonra öldü. Tarif buzdolabının üstündeydi.',
  });
  add('zeka', 3, 'ogretmen', 'Matematik öğretmeni', 'Üç kuşağa x’i buldurdu, kendisi gözlüğünü bulamadı', 'yok', 'kitap', {
    yas: [
      [23, 'İlk dersinde “Bu bilgi hayatta ne işimize yarayacak?” sorusuna 40 dakika güldü.'],
      [32, 'Pisagor’u pide keserek anlattı. Sınıf ortalaması 38’den 91’e, kilo ortalaması 4 kilo yukarı çıktı.'],
      [44, 'Bir öğrencisi bakan, biri pilot, biri de okulun karşısında dönerci oldu. En çok dönerciyle gurur duydu.'],
      [59, 'Emeklilik töreninde 1.300 eski öğrencisi geldi. Hepsine sürpriz yazılı yaptı.'],
    ],
    isler: ['7.400 öğrenci, sıfır nefret mektubu', 'Tahtaya bakmadan fırlatılan, hedefi hep bulan tebeşir', '“Kesirler ve Künefe” ders kitabı'],
    soz: 'Kaçıncı olduğun önemli değil. İşlemi göster, yeter.',
    son: '93 yaşında huzurla göçtü. Mezar taşında kalan ömrü değil, işlemin sağlaması yazıyor.',
  });
  add('zeka', 3, 'bulmaca', 'Bulmaca yazarı', 'Ülkeyi her sabah “soldan sağa yedi harf”e kilitledi', 'kasket', 'kalem', {
    yas: [
      [25, 'Gazeteye ilk bulmacasını sattı. Cevaplardan biri kendi adıydı, kimse bulamadı.'],
      [33, '“Eski dilde su” sorusunu emekliye ayırdı. Aynı gün 4.000 teşekkür mektubu aldı.'],
      [45, 'Evlenme teklifini bulmacayla yaptı. Karşı taraf 12 dakikada çözdü, “evet” dört harfti.'],
      [61, 'Bir pazar ekine çözülemez bir bulmaca koydu. Ülkede o pazar kimse kahvaltıdan kalkmadı.'],
    ],
    isler: ['16.200 bulmaca, bir tane yanlış ipucu', 'Kahvehanelerde “usta” diye anılma onuru', 'Kareli defterden örülmüş battaniye'],
    soz: 'Hayat dediğin beş harf. Fazla kurcalama.',
    son: '90 yaşında son karesini doldurdu. Son sözü yukarıdan aşağıya altı harfti: “Mutlu.”',
  });

  // ───────── KAS ─────────
  add('kas', 1, 'yuzucu', 'Olimpiyat yüzücüsü', '11 altın madalya: “Ben bu işe doğmadan başladım”', 'bone', 'madalya', {
    yas: [
      [16, 'Ülke rekorunu kırdı. Antrenörü tekniğini sordu, “kuyruğum varmış gibi yapıyorum” dedi.'],
      [22, 'İlk olimpiyatında dört altın aldı. Rakipleri havluyu hem gerçekten hem mecazen attı.'],
      [30, 'İstanbul Boğazı’nı gidiş dönüş yüzdü, çünkü karşıda simidini unutmuştu.'],
      [48, 'Yüzme bilmeyen kimse kalmasın diye her mahalleye havuz kampanyası başlattı.'],
    ],
    isler: ['11 olimpiyat altını, 1 kayıp bone', '100 metre serbestte 40 yıl kırılamayan rekor', '“Sperm Stili” adıyla ders kitaplarına giren kulaç'],
    soz: 'İlk yarışımda 250 milyon rakibim vardı. Olimpiyat finali sekiz kişi, dinlenme gibi.',
    son: '95 yaşında, havuzdan çıkmayı reddederek ayrıldı. Havuza onun adı verildi.',
  });
  add('kas', 1, 'futbolcu', 'Futbol efsanesi', '90+5’te attığı golle bir ülkeyi uykusuz bıraktı', 'bant', 'top', {
    yas: [
      [17, 'A takıma çıktı. İlk maçında kale direğine, hakeme ve gole çarptı. Üçü de sayıldı.'],
      [26, 'Dünya Kupası finalinde 90+5’te gol attı. O gece ülkede kornasız tek araç denizaltıydı.'],
      [33, 'Yılın futbolcusu ödülünü üçüncü kez aldı ve heykelciği annesine kapı tamponu yaptı.'],
      [49, 'Teknik direktör oldu. Taktik tahtasına tek ok çizdi: ileri.'],
    ],
    isler: ['812 gol, 3 tanesi kendi kalesine', 'Dünya Kupası ve onunla içilen çorba', 'Forma numarasını emekli eden dört kulüp'],
    soz: 'Ceza sahasına girince eski günler aklıma geliyor: kalabalık, dar alan, tek hedef.',
    son: '87 yaşında uzatmaları oynarken veda etti. Stadyum 90 dakika ayakta alkışladı.',
  });
  add('kas', 2, 'pehlivan', 'Başpehlivan adayı', 'Yedi final, yedi “seneye inşallah”', 'yok', 'halter', {
    yas: [
      [19, 'İlk büyük güreşinde rakibini tuşa getirdi, sevinçten kendisi de düştü. Hakem iki tuşu da saydı.'],
      [27, 'Finalde altı saat güreşti. Yedinci saatte rakibi “Çay içelim mi?” dedi, kanıp minderden çıktı.'],
      [36, 'Yedinci finalini de kaybetti. Seyirci onu omuzlarda taşıdı, kazanan yürüyerek gitti.'],
      [50, 'Güreş okulu açtı. Duvarda tek kural yazılı: “Çay teklif edene güvenme.”'],
    ],
    isler: ['Yedi gümüş kemer, evde perde kordonu olarak kullanılıyor', 'Elle kavanoz açma bölge şampiyonluğu', '43 öğrenci, 9’u başpehlivan'],
    soz: 'Yenilmedim. Sırtım yeri merak etti.',
    son: '89 yaşında Azrail’le bir el güreşti. Tanıklara göre maç uzatmaya gitti.',
  });
  add('kas', 2, 'maraton', 'Maraton koşucusu', '42 kilometreyi hep bir ayakkabı farkla kaybetti', 'bant', 'kronometre', {
    yas: [
      [21, 'İlk maratonunda birinci gidiyordu. Son 100 metrede bağcığı çözüldü, durup fiyonk attı.'],
      [29, 'Üst üste dördüncü kez ikinci oldu. Kürsünün ikinci basamağına adı yazıldı.'],
      [38, 'Bağcıksız koşu ayakkabısını tasarladı. Onu giyen rakibi kendisini geçti.'],
      [54, 'Dünyayı koşarak turladı. Bitişte önünde bir kaplumbağa vardı.'],
    ],
    isler: ['31 maraton, 19 ikincilik', 'Cırt cırtlı ayakkabı satışlarında devrim', 'Belediye otobüsüne karşı 7-2’lik üstünlük'],
    soz: 'Birincinin sırtını benim kadar iyi tanıyan yoktur.',
    son: '92 yaşında bitiş çizgisini ikinci geçti. Birinci hâlâ anma koşusunu düzenliyor.',
  });
  add('kas', 3, 'halisaha', 'Halı saha efsanesi', 'Golü göbeğiyle attı, göbeğini sigortalattı', 'bant', 'top', {
    yas: [
      [22, 'Amatör ligde bir maç oynadı, “çok koşuluyor” deyip halı sahaya geçti.'],
      [31, 'Göbeğiyle durdurduğu topu gole çevirdi. O göbek o günden sonra sigortalandı.'],
      [43, '1.000. halı saha maçında adam eksikti. Sahanın bekçisini oynattı, 9-8 kazandılar.'],
      [58, 'Diz ameliyatından sonra kaleye geçti. Bir daha kimse ondan kaleyi alamadı.'],
    ],
    isler: ['1.840 maç, 0 lisans', 'Halı sahaya adının verildiği soyunma odası', '“Son golü atan kazanır” kuralının mucidi'],
    soz: 'Profesyoneller para için koşar. Ben maçtan sonraki çorba için.',
    son: '85 yaşında, “adam lazım” mesajına “geliyorum” yazdıktan sonra göçtü.',
  });
  add('kas', 3, 'nakliyeci', 'Nakliyeci', 'Dört kişilik çekyatı tek başına yedinci kata çıkardı', 'kasket', 'koli', {
    yas: [
      [20, 'Asansöre sığmayan piyanoyu merdivenden taşıdı. Her sahanlıkta bir parça çaldı.'],
      [30, 'Kendi nakliye şirketini kurdu. Sloganı: “Kırılırsa zaten eskimişti.”'],
      [42, 'Bir evi eşyasıyla değil, eviyle taşıdı. Komşular sabah yan parselde uyandı.'],
      [57, 'Şehirdeki her dairenin kapı ölçüsünü ezbere bilen tek kişi olarak belediyeye danışman oldu.'],
    ],
    isler: ['6.100 taşınma, 1 kırık vazo (vazo suçluydu)', 'Çekyatı kapıdan geçirme açısı: 37 derece', 'Taşıdığı her aileden bir tabak börek'],
    soz: 'Hayatta en ağır yük, içinde kitap yazan küçük kolidir.',
    son: '88 yaşında taşındı. Tabutu taşıyanlar “hafifmiş” dedi, alkış koptu.',
  });

  // ───────── SANAT ─────────
  add('sanat', 1, 'yonetmen', 'Film yönetmeni', 'Altın heykelciği altı saatlik sessiz filmle aldı', 'bere', 'klaket', {
    yas: [
      [23, 'İlk kısa filmini babasının düğün kamerasıyla çekti. İçinde yanlışlıkla iki halay da vardı, jüri bayıldı.'],
      [32, '“Mukus” adlı gerilim filmiyle gişeyi salladı. Seyirci iki saat boyunca yerinden kalkamadı.'],
      [40, 'Altı saatlik sessiz filmi en iyi film seçildi. Teşekkür konuşmasını da sessiz yaptı.'],
      [56, 'Kendi hayatını çekti. Açılış sahnesi karanlık bir tünelde 250 milyon figüranla geçiyor.'],
    ],
    isler: ['“Tüp Geçit”, “Mukus”, “Üç Yumurta” üçlemesi', 'Sinema tarihinin en uzun çay demleme sahnesi', 'İki altın heykelcik, biri kapı süsü'],
    soz: 'İlk filmimin senaryosu basitti: herkes koşuyor, biri varıyor.',
    son: '90 yaşında “Kestik!” dedi. Bu kez kimse tekrar almadı.',
  });
  add('sanat', 1, 'rockci', 'Dünya yıldızı müzisyen', 'Kemençe-tekno ile stadyumları doldurdu', 'kulaklik', 'gitar', {
    yas: [
      [18, 'Garajda grup kurdu. Komşular şikâyete geldi, ikisi davulcu olarak kaldı.'],
      [25, 'Kemençeyi amfiye bağladı. O gece mahallenin, ertesi yıl dünyanın bütün camları titredi.'],
      [34, '80 bin kişilik stadyumda horon çektirdi. Zemin üç ay sonra tamir edilebildi.'],
      [51, 'Senfoni orkestrasıyla albüm yaptı. Şef ilk provada sakızını yuttu.'],
    ],
    isler: ['“Kuyruk Sallama” – 74 ülkede bir numara', 'Dünyanın en kalabalık horonu rekoru', 'Kırılmış 41 kemençe, hepsi törenle gömüldü'],
    soz: 'Ritim bende doğuştan var. Kalp atışını dinleye dinleye yüzdüm ben.',
    son: '83 yaşında, üçüncü bisten sonra sahneden indi ve bir daha çıkmadı. Işıklar hâlâ yanıyor.',
  });
  add('sanat', 2, 'dizi', 'Dizi oyuncusu', '214 bölüm boyunca başrolün en yakın arkadaşını oynadı', 'yok', 'mikrofon', {
    yas: [
      [22, 'Başrol seçmelerine girdi. “Harikasın” dediler, “arkadaşı rolü için.”'],
      [29, '214 bölüm boyunca “Abi, o kız sana göre değil” dedi. Cümle sokakta slogan oldu.'],
      [40, 'En iyi yardımcı oyuncu ödülünü aldı. Ödülü takdim eden kişi adını yanlış okudu.'],
      [53, 'Nihayet başrol aldı. Dizi ikinci bölümde kalktı ama o iki bölüm efsanedir.'],
    ],
    isler: ['214 bölüm, 214 omuza el koyma', '“O kız sana göre değil” tişörtlerinden gelen telif', 'Yardımcı oyuncular derneği onursal ikinci başkanlığı'],
    soz: 'Başrol gider, arkadaşı kalır.',
    son: '88 yaşında perde indi. Cenazesinde başrol oyuncusu bir adım geride durdu.',
  });
  add('sanat', 2, 'ressam', 'Ressam', 'Tablosu rekor kırdı; kendisi bir hafta önce 200 liraya satmıştı', 'bere', 'palet', {
    yas: [
      [24, 'İlk sergisini açtı. Gelen altı kişinin beşi yağmurdan kaçıyordu, biri tabloyu ters astı.'],
      [35, '“Karanlıkta Kalabalık” tablosunu 200 liraya sattı. Bir hafta sonra müzayedede 41 milyona gitti.'],
      [44, 'Aynı tabloyu yeniden yaptı. Uzmanlar “sahte” dedi.'],
      [58, 'Müzede kendi tablosunun önünde güvenlikten uyarı aldı: “Sanata bu kadar yaklaşmayın.”'],
    ],
    isler: ['“Karanlıkta Kalabalık” (41 milyon, ona kalan 200)', 'Kahvehanenin tavanına çizdiği devasa yumurta', 'Bütün aileyi hafif yamuk gösteren portre serisi'],
    soz: 'Değerim sonradan anlaşılır. Genelde bir hafta sonra.',
    son: '84 yaşında gitti. Ertesi sabah bütün eserleri on katına çıktı, tam da tahmin ettiği gibi.',
  });
  add('sanat', 3, 'dugun', 'Düğün şarkıcısı', '4.200 düğünde aynı neşeyle “Bir daha!” dedi', 'fotr', 'mikrofon', {
    yas: [
      [20, 'Kuzeninin düğününde solist gelmeyince sahneye çıktı. Bir daha da inmedi.'],
      [31, 'Bir gecede üç düğüne yetişti. İkincisinde gelinin adını birincininkiyle karıştırdı, kimse fark etmedi.'],
      [45, 'Hiç durmadan 6 saat halay çektirdi. Üç damat, bir belediye başkanı bayıldı.'],
      [60, 'Zamanında düğününde söylediği çiftin torununun düğününde söyledi. Aynı ceketle.'],
    ],
    isler: ['4.200 düğün, 4.198 mutlu son', 'Pistten kimseyi oturtmayan 38 dakikalık potpuri', 'Pullu ceket (kendi başına ayakta durabiliyor)'],
    soz: 'Stadyum istemem. Bana bir org, bir de kalkmaya niyeti olmayan dayı yeter.',
    son: '86 yaşında “Son şarkımız” dedi. Gerçekten de öyleydi. Herkes bir daha istedi.',
  });
  add('sanat', 3, 'seramik', 'Çömlek ustası', 'Yamuk çömlekleri akım oldu; aslında masası eğriydi', 'yok', 'comlek', {
    yas: [
      [25, 'Şehri bırakıp Kapadokya’ya yerleşti. İlk çömleği o kadar yamuktu ki içine konan su utandı.'],
      [34, 'Bir turist yamuk çömleğe “bu bir başkaldırı” dedi. Fiyata bir sıfır ekledi.'],
      [47, 'Paris’te sergi açtı. Eleştirmenler eğriliğin felsefesini yazdı, o masanın altına kâğıt sıkıştırdı.'],
      [62, 'Masa düzelince çömlekler de düzeldi. Satışlar düştü, kâğıdı geri çıkardı.'],
    ],
    isler: ['“Eğri Ama Dürüst” koleksiyonu', 'Peri bacasında tek kişilik atölye ve üç kedi', 'Hiçbir rafa düz oturmayan 9.000 çömlek'],
    soz: 'Dünya da tam yuvarlak değil, kimse şikâyet etmiyor.',
    son: '91 yaşında toprağa karıştı. “Nihayet malzemenin içindeyim” diye not bırakmış.',
  });

  // ───────── KARİZMA ─────────
  add('karizma', 1, 'bm', 'BM Genel Sekreteri', 'Dünya barışını bir tepsi baklavayla sağladı', 'yok', 'baklava', {
    yas: [
      [24, 'Trafikte kavga eden iki şoförü barıştırdı. İkisi şimdi dünür.'],
      [36, 'En genç büyükelçi oldu. İlk işi elçilikte ayakkabıyla girilmeyecek diye tabela asmaktı.'],
      [47, 'Genel Sekreter seçildi. 40 yıllık sınır anlaşmazlığını bir tepsi baklavayı tam ortadan keserek çözdü.'],
      [58, 'Kürsüden “Tabağını bitirmeyen kalkmasın” dedi. Tarihin en uzun ateşkesi o gün başladı.'],
    ],
    isler: ['Baklava Antlaşması (48 ülke, 48 dilim)', 'Toplantılarda telefon toplama sepeti', 'İki Nobel Barış Ödülü, biri annesinin vitrininde'],
    soz: '250 milyon kişinin itişip kakıştığı yerden geldim. İki ülke nedir ki?',
    son: '92 yaşında dünyadan ayrıldı. 193 ülke aynı anda bir dakika sustu, bu da bir ilkti.',
  });
  add('karizma', 1, 'girisimci', 'Girişimci', 'Kuyruğu bitirdi, hissesi için kuyruk oldu', 'yok', 'telefon', {
    yas: [
      [21, 'Banka sırasında 97 kişi beklerken aklına bir fikir geldi. Sıra ona geldiğinde kredi istedi.'],
      [27, '“Kuyruksuz” uygulamasını kurdu. İlk yatırımcısı, arkasında bekleyen adamdı.'],
      [35, 'Şirketi milyar dolara ulaştı. İronik biçimde, hisse almak isteyenler kuyruğa girdi.'],
      [50, 'Servetinin yarısıyla ülkedeki her okula laboratuvar yaptırdı. Diğer yarısıyla ada aldı, adayı da okul yaptı.'],
    ],
    isler: ['Kuyruksuz: 2 milyar kullanıcı, 0 sıra', '1.900 okul laboratuvarı', 'Hiç giyilmemiş tek takım elbise'],
    soz: 'Kuyruğumu doğarken bıraktım. Millet de bıraksın istedim.',
    son: '89 yaşında, sırasını beklemeden gitti. Cenazesine randevuyla gelindi.',
  });
  add('karizma', 2, 'baskanyrd', 'Belediye başkan yardımcısı', 'Dört dönem kurdeleyi o tuttu, hep başkası kesti', 'yok', 'makas', {
    yas: [
      [28, 'Seçimde bir oyla ikinci oldu. O gün kendisi oy vermeyi unutmuştu.'],
      [37, '300. açılışında kurdeleyi yine o tuttu. Fotoğrafta sadece parmakları görünüyor.'],
      [46, 'Başkan hastalanınca bir gün vekâlet etti. O gün şehirde ne çukur kaldı ne korna. Kimse sebebini anlamadı.'],
      [59, 'Kendi adı bir çıkmaz sokağa verildi. “Olsun, sakin” dedi.'],
    ],
    isler: ['412 kurdele tutma, 0 kesme', 'Şehirdeki bütün parkların gerçek mimarı', 'Yanlışlıkla en sevilen yönetici anketinde birincilik'],
    soz: 'Kurdeleyi kesen değil, gergin tutan önemlidir.',
    son: '87 yaşında veda etti. Törende bir kurdele vardı, kesmeye kimse kıyamadı.',
  });
  add('karizma', 2, 'sunucu', 'Televizyon sunucusu', 'Yılbaşı geri sayımını bir saniye erken bitirdi', 'yok', 'mikrofon', {
    yas: [
      [23, 'Hava durumunu sunarken “güneşli” dedi, stüdyonun çatısı aktı. İzlenme üçe katlandı.'],
      [33, 'Canlı yayında yılbaşını bir saniye erken kutladı. Ülke o yıla iki kez girdi.'],
      [42, 'Yarışma programında “Son kararınız mı?” sorusuna 11 dakika sessizlik verdi. Televizyon tarihine geçti.'],
      [55, 'Emekli oldum dedi. Üç gün sonra sabah programında börek açarken görüldü.'],
    ],
    isler: ['9.300 canlı yayın, 1 erken yılbaşı', 'Reklam arasını özleten ses tonu', 'Gümüş Kumanda ödülü (altını rakibi aldı)'],
    soz: 'Az sonra. Hep az sonra.',
    son: '90 yaşında “Bizden ayrılmayın” dedi ve kendisi ayrıldı.',
  });
  add('karizma', 3, 'muhtar', 'Mahalle muhtarı', 'Yedi dönem muhtar, sıfır rakip, sonsuz çay', 'kasket', 'cay', {
    yas: [
      [29, 'Mahallenin kayıp kedisini bulunca oy birliğiyle muhtar seçildi. Kedi de oy verdi diyenler var.'],
      [38, 'İkametgâh kuyruğuna çay servisi koydu. İşi bitenler gitmedi, kuyruk büyüdü.'],
      [50, 'Büyükşehir başkanlığı teklif edildi. “Oradan bizim fırın görünmüyor” deyip reddetti.'],
      [64, 'Yedinci dönemini kutladı. Mahallede küs kimse kalmayınca mecburen iki kişiyi küstürdü, sonra barıştırdı.'],
    ],
    isler: ['Yedi dönem, 212.000 bardak çay', 'Bütün çocukların adını, bütün kedilerin huyunu bilmek', 'Mühürle açılan tek ceviz kırma rekoru'],
    soz: 'Dünyayı yönetmek kolay. Sen gel şu apartman toplantısını yönet.',
    son: '94 yaşında mührünü bıraktı. Mahalle üç gün ocağı söndürmedi.',
  });
  add('karizma', 3, 'emlakci', 'Emlakçı', '“Denize sıfır” kavramını 14 kilometreye kadar esnetti', 'fotr', 'anahtar', {
    yas: [
      [24, 'İlk evini penceresiz bodrum olarak devraldı, “ışıktan korunaklı, yeraltı konseptli” diye sattı.'],
      [35, 'Denize 14 kilometre uzaktaki daireye “martı sesi garantili” dedi. Balkona martı bağladı.'],
      [48, 'Kendi evini satarken kendini ikna etti ve kendisi aldı. İki taraftan da komisyon aldı.'],
      [60, 'Bir müşterisine gerçeği söyledi. Ev aynı gün satıldı. O günden sonra hep doğruyu söyledi.'],
    ],
    isler: ['3.300 satış, 3.300 “bugün kapora veren var”', '“Potansiyeli yüksek” sözünün isim hakkı', 'Şehrin en geniş 1+0 dairesi'],
    soz: 'Rahim mi? Merkezi konum, ısıtmalı, dokuz ay kira garantili.',
    son: '88 yaşında taşındı. Mezar taşında “Sahibinden, manzaralı” yazıyor.',
  });

  // ───────── MİZAH ─────────
  add('mizah', 1, 'komedyen', 'Stand-up komedyeni', '80 bin kişiyi aynı anda güldürüp rekorlar kitabına girdi', 'yok', 'mikrofon', {
    yas: [
      [20, 'Açık mikrofon gecesinde sahneye yanlışlıkla çıktı, tuvaleti arıyordu. Sekiz dakika ayakta alkışlandı.'],
      [28, 'Tek kişilik gösterisi 900 kez kapalı gişe oynadı. Ön sıradaki aynı adam 900 kez geldi, babasıymış.'],
      [37, 'Stadyumda 80 bin kişiyi aynı anda güldürdü. Karşı mahalle ne olduğunu anlamadan güldü.'],
      [53, 'Hastanelerde bedava gösteri yaptı. Doktorlar reçeteye “haftada iki” diye adını yazdı.'],
    ],
    isler: ['“Bir Kuyruk Meselesi” gösterisi (900 gece)', 'Aynı anda gülen en kalabalık topluluk rekoru', 'Cenazede bile güldürme konusunda özel izin'],
    soz: 'Hayatımın en iyi esprisi ilk esprimdi: 250 milyonda bir ihtimal, o da ben çıktım.',
    son: '93 yaşında son şakasını yaptı. Seyirci bir türlü inanmadı, yarım saat alkışladı.',
  });
  add('mizah', 1, 'marti', 'Karikatürist', 'Çizdiği beceriksiz martı 90 dile çevrildi', 'bere', 'kalem', {
    yas: [
      [19, 'Ders notlarının kenarına uçmayı beceremeyen bir martı çizdi. Hocası notlara değil martıya geçer not verdi.'],
      [29, '“Martı Necati” gazetede yayımlandı. Pazar günleri ülkede gazeteler ters taraftan okunmaya başladı.'],
      [41, 'Necati sinemaya uyarlandı. İkinci yarıda bile uçamadı, salonlar gözyaşına boğuldu.'],
      [57, 'Son sayıda Necati nihayet uçtu. O gün 90 ülkede borsalar iki saat geç açıldı.'],
    ],
    isler: ['Martı Necati: 90 dil, 61 cilt', 'Vapurlarda Necati’ye ayrılan özel simit', 'Kendi imzasını çizerken üç dakika harcama rekoru'],
    soz: 'Beceriksizlik evrenseldir. Uçmak yerel.',
    son: '88 yaşında silgisini bıraktı. O sabah iskeledeki martılar simide dokunmadı.',
  });
  add('mizah', 2, 'senarist', 'Senarist', 'En komik replikleri yazdı, alkışı hep oyuncular aldı', 'gozlukust', 'daktilo', {
    yas: [
      [24, 'İlk skecini yazdı. Oyuncu metni unuttu, doğaçladı ve ödül aldı. Ödül kısa bir teşekkür içeriyordu: “Kendime.”'],
      [33, 'Ülkenin en sevilen komedi dizisini yazdı. Jenerikte adı, reklam bandının altında kaldı.'],
      [45, 'Bir düğünde kendi esprisini duydu. Anlatan kişi “bunu ben buldum” dedi, o da güldü.'],
      [56, 'Yılın senaristi ödülünü aldı. Sahneye çıkamadı, teşekkür konuşmasını sunucu için yazmıştı.'],
    ],
    isler: ['380 bölüm senaryo, 1 doğru yazılmış jenerik', 'Halkın atasözü sandığı 14 replik', 'Çekmecede bekleyen “asıl filmim” (1.100 sayfa)'],
    soz: 'Bu cümleyi de birazdan başkası söyleyecek.',
    son: '86 yaşında son noktayı koydu. Sonra silip üç nokta yaptı…',
  });
  add('mizah', 2, 'fenomen', 'İnternet fenomeni', '900 milyon izlenen videoda arkadan geçen kişi', 'kep', 'telefon', {
    yas: [
      [19, 'Bir kedi videosunda dört saniyeliğine arkadan geçti ve tökezledi. Video 900 milyon izlendi.'],
      [26, '“Arkadan geçen” adıyla kanal açtı. Ünlülerin videolarında arkadan geçerek geçindi.'],
      [36, 'Kedi yılın yıldızı seçildi. Törende kedinin arkasından geçti, salon yıkıldı.'],
      [52, 'Haber bültenlerinde 1.000 kez arkadan geçti. Bir kere de öne geçti, kimse tanımadı.'],
    ],
    isler: ['4 saniyelik kariyerin 40 yıllık kirası', 'Profesyonel tökezleme atölyeleri', 'Kediyle ortak ıslak mama markası'],
    soz: 'Önde olmak şart değil. Kadrajda ol yeter.',
    son: '82 yaşında sessizce kadrajdan çıktı. Video hâlâ dönüyor.',
  });
  add('mizah', 3, 'taksici', 'Taksici', 'Taksimetreyi fıkra bitince açan şoför', 'kasket', 'direksiyon', {
    yas: [
      [26, 'İlk müşterisi gülmekten ineceği yeri kaçırdı. İkinci tur bedavaydı, üçüncüyü müşteri istedi.'],
      [35, 'Trafik sıkışınca yan araçlara da fıkra anlattı. O köprüde ilk kez korna yerine kahkaha duyuldu.'],
      [47, 'Takside bir doğum yaptırdı. Bebek ağlamadı, güldü. Adını ona verdiler.'],
      [63, 'Direksiyonu bıraktı ama durağı bırakmadı. Müşteriler hâlâ sadece oturup dinlemeye geliyor.'],
    ],
    isler: ['1,9 milyon kilometre, 40 bin fıkra', 'Arka koltukta çözülen 300 küslük', '“Buradan gidelim, manzara var” güzergâhı'],
    soz: 'Kestirme yol bilirim ama fıkra yarım kalır.',
    son: '89 yaşında son yolculuğuna çıktı. Taksimetre kapalıydı.',
  });
  add('mizah', 3, 'memur', 'Nüfus memuru', 'Sıra numarası alan işi bitince çıkmak istemedi', 'yok', 'damga', {
    yas: [
      [25, 'İlk iş gününde “Sistem yok” yerine “Sistem var ama şu an duygusal” dedi. Salon alkışladı.'],
      [36, 'Kimlik fotoğraflarında insanları güldürmeyi başardı. Ülkenin en mutlu kimlikleri o ilçeden çıktı.'],
      [49, 'Bir bebeğe “Yarış” adını koymak isteyen babaya kendi doğum hikâyesini anlattı. Bebeğin adı Umut oldu.'],
      [61, 'Emekli oldu. Ertesi sabah sıra numarası alıp geldi, 40 dakika kendi yerini eleştirdi.'],
    ],
    isler: ['212 bin nüfus kaydı, 0 asık surat', 'Mesai bitiminde bile kapanmayan tek gişe', '“Yan masaya sorun” cümlesini tarihe gömmek'],
    soz: 'Herkesin kaydını yaptım. Kendi numaram ezberimde: 250 milyonda bir.',
    son: '91 yaşında kaydı kapandı. Damga biraz yamuk basılmış, o olsa gülerdi.',
  });

  // ───────── İŞTAH ─────────
  add('istah', 1, 'sef', 'Şef', 'Üç yıldızı lahmacunla aldı', 'asci', 'tava', {
    yas: [
      [18, 'Paris’te aşçılık okuluna girdi. İlk ödevi sufleydi, o menemen yaptı. Hoca ikinci tabağı istedi.'],
      [30, 'Sekiz masalı lokantasını açtı. Rezervasyon listesi üç yıl sonraya, maydanoz limon bedava.'],
      [38, 'Lahmacunla üç yıldız aldı. Gizli müfettiş lahmacunu elle yiyince kimliği ortaya çıktı.'],
      [54, 'Kimsenin aç yatmadığı bir mahalle mutfağı kurdu. Model 60 şehre yayıldı.'],
    ],
    isler: ['Üç yıldızlı tek lahmacun', 'Anne köftesini bilimsel olarak ikinci yapan tarif (birinci hâlâ anne)', '60 şehirde bedava mahalle mutfağı'],
    soz: 'Yumurtayı kırmayı doğmadan öğrendim.',
    son: '90 yaşında ocağın altını kıstı. Tencere hâlâ sıcak.',
  });
  add('istah', 1, 'doner', 'Döner zinciri kurucusu', 'Güney Kutbu’nda bile şube açtı', 'asci', 'doner', {
    yas: [
      [19, 'Okul harçlığını biriktirip bir döner tezgâhı aldı. İlk gün 40 müşterinin 11’i kendisiydi.'],
      [29, '“Dönerken Dön” markasını kurdu. Şubeler o kadar hızlı açıldı ki harita uygulamaları güncellemeye yetişemedi.'],
      [42, 'Güney Kutbu’nda şube açtı. Penguenler ayranı sevdi, kuyruk düzenleri örnek gösterildi.'],
      [55, 'Dünyanın en büyük dönerini yaptı. Kesmesi dokuz gün, yemesi kırk dakika sürdü.'],
    ],
    isler: ['71 ülkede 8.400 şube, 1 penguen kadrosu', 'Kendi ekseninde dönen 18 katlı genel merkez', 'Porsiyona “az” yazanı nazikçe uyaran menü'],
    soz: 'Dünya dönüyor. Ben sadece yanına pilav koydum.',
    son: '85 yaşında sakince durdu. O gün bütün şubelerde dönerler bir dakika ters döndü.',
  });
  add('istah', 2, 'yarisma', 'Yemek yarışması ikincisi', 'Yarışmayı kaybetti, jüri hâlâ sosu soruyor', 'asci', 'kasik', {
    yas: [
      [25, 'Büyük yemek yarışmasında finale kaldı. Tabağı kusursuzdu, tuzu da kendisi gibi ikinci kaldı.'],
      [32, 'Şampiyonun adını kimse hatırlamıyor. Onun “İkinci Bahar Sosu” ise her buzdolabında.'],
      [43, 'Aynı yarışmaya jüri oldu. Bütün ikincilere kendi cebinden kupa yaptırdı.'],
      [56, 'Sos fabrikasını çalışanlarına devretti. Kendine sadece bir şişe ve bir kaşık ayırdı.'],
    ],
    isler: ['İkinci Bahar Sosu (yılda 90 milyon şişe)', 'İkinciler Kupası, 24 yıldır düzenleniyor', 'Hiçbir tarifte yazmayan o gizli tutam'],
    soz: 'İkinci tabak hep daha lezzetlidir.',
    son: '88 yaşında sofradan kalktı. Son sözü “Üstüne bir şey ister misiniz?” oldu.',
  });
  add('istah', 2, 'elestirmen', 'Restoran eleştirmeni', 'Kaşığını bıraktığı an lokantalar nefesini tuttu', 'fotr', 'kasik', {
    yas: [
      [24, 'Kendi lokantasını açtı, kendi yemeğini eleştirdi, kendini batırdı. Yazı ödül aldı.'],
      [33, 'Bir mercimek çorbasına dört sayfa yazdı. Ülkede üç gün mercimek bulunamadı.'],
      [44, 'Tanınmamak için takma bıyık kullandı. Bıyık çorbaya düştü, tam puan verdi.'],
      [58, 'Yirmi yıl sonra ilk kez 10 üzerinden 10 yazdı. Lokanta annesinin mutfağıydı.'],
    ],
    isler: ['5.200 lokanta, 1 tam puan', '“Bir Kaşık Daha” köşesi', 'Dünyanın en geniş takma bıyık koleksiyonu'],
    soz: 'İkinci porsiyon istiyorsam iyidir. Üçüncüyü istiyorsam ev sahibi oluyorum.',
    son: '87 yaşında hesabı istedi. Bahşişi bol bırakmış.',
  });
  add('istah', 3, 'esnaf', 'Esnaf lokantacısı', 'Kuru fasulyesi için başka şehirden otobüs kalkıyor', 'asci', 'kepce', {
    yas: [
      [23, 'Dedesinin dükkânını devraldı. Menüde tek yemek vardı, bir de “bugün ne varsa o”.'],
      [34, 'Fasulyesi yüzünden komşu ilden günlük otobüs seferi kondu. Dönüş bileti daha ucuzdu, kimse zamanında dönmedi.'],
      [46, 'Zincir olma teklifini geri çevirdi: “Fasulye kalabalığı sever, ben sevmem.”'],
      [62, 'Öğle 13.10’da bittiği için kapanan dükkânın kapısına yastık kondu. Sırada uyuyanlar için.'],
    ],
    isler: ['Her gün 13.10’da biten bir kazan fasulye', 'Veresiye defterinden silinen 2.000 öğrenci borcu', 'Pilavı tane tane sayan gurmelere sabır'],
    soz: 'Önde olmak şart değil. Tencerenin dibi en lezzetli yeridir.',
    son: '92 yaşında kepengi indirdi. Tarifi yanına aldı ama kaşığı bıraktı.',
  });
  add('istah', 3, 'simitci', 'Simitçi', 'Martıların bile sıraya girdiği simitçi', 'kasket', 'simit', {
    yas: [
      [21, 'Sabah 05.00’te vapur iskelesine tezgâh kurdu. İlk müşterisi bir martıydı, para üstü istemedi.'],
      [33, 'Susamı iki kat koydu. Rakipler casus gönderdi, casus kadrolu müşteri oldu.'],
      [45, 'Vapur kaçıranlara “üzülme simidi” verdi. İnsanlar vapuru bilerek kaçırmaya başladı.'],
      [60, 'Tezgâhın 39. yılında iskelenin adı değişti: Simit İskelesi. Martılar açılışta uçuş gösterisi yaptı.'],
    ],
    isler: ['11 milyon simit, tek tek göz teması', 'Martılarla imzalanmış centilmenlik anlaşması', 'Yağmurda bile çıtır kalan sır'],
    soz: 'Ortası boş ama kimse şikâyet etmiyor. Hayat da öyle.',
    son: '86 yaşında sabahın beşinde göçtü. O gün vapurlar düdüğünü üç kez uzun çaldı.',
  });

  // ───────── ÖZEL HAYATLAR ─────────
  add('yok', 0, 'uykucu', 'Yatak test uzmanı', 'Uyuyarak ev, araba ve iki yazlık aldı', 'uyku', 'yastik', {
    yas: [
      [22, 'İş görüşmesinde uyuyakaldı. Görüşme yatak firmasıylaydı, o an işe alındı.'],
      [31, 'Mesaiye kalıp 31 saat uyudu. Ayın elemanı seçildi, plaketi uyandırmadan yanına bıraktılar.'],
      [44, 'Dünya Uyuma Şampiyonası’nı kazandığını iki gün sonra öğrendi.'],
      [58, 'Emekli oldu. Aradaki farkı kimse anlamadı.'],
    ],
    isler: ['412 yatağa verilmiş horlamalı rapor', 'Şampiyonluk kupası (yastık kılıfı takılı)', '“Beş dakika daha” cümlesinin tescili'],
    soz: 'Yarışta hiç acele etmedim. Çok yorucu görünüyordu.',
    son: '97 yaşında uykusunda gitti. Haftalarca kimse emin olamadı.',
  });
  add('hepsi', 0, 'ronesans', 'Rönesans insanı', 'Aynı hafta bir köprü, bir opera ve bir börek yaptı', 'bere', 'palet', {
    yas: [
      [23, 'Üç fakülteyi aynı anda bitirdi. Mezuniyette cübbeleri üst üste giyince kapıdan sığmadı.'],
      [32, 'Tasarladığı köprünün açılışında kendi bestesini çaldı, ikramları kendisi pişirdi.'],
      [43, 'Olimpiyat madalyasını Nobel törenine takıp gitti. İki heyet de yanlış salona geldiğini sandı.'],
      [57, 'Bir günlüğüne hiçbir şey yapmadı. O gün meditasyonda dünya rekoru kırdı.'],
    ],
    isler: ['7 köprü, 3 opera, 1 efsane su böreği', 'Kendi heykelini kendi yapan ilk kişi (mütevazı ölçülerde)', 'Kartvizit yerine verdiği 12 sayfalık broşür'],
    soz: 'Yolda her şeyden biraz yaptım. Hangisini bırakacaktım ki?',
    son: '96 yaşında, işi bittiği için gitti. Yapılacaklar listesinde tek satır kalmıştı: “Dinlen.”',
  });

  // ───────── KÖTÜ HAYATLAR ─────────
  const kotu = (gene, id, title, headline, hat, hand, yas, isler, soz, son) => add(gene, 0, id, title, headline, hat, hand, { kotu: true, yas, isler, soz, son });

  kotu('zeka', 'kripto', 'Batık kripto dâhisi', 'Kendi parasını çıkardı, bütün mahalleyi batırdı', 'yok', 'telefon', [
    [23, 'Kendi kripto parasını çıkardı: KuyrukCoin. İlk hafta on katına çıktı, mahalle altınları bozdurdu.'],
    [26, 'KuyrukCoin bir gecede sıfırlandı. Kendisi aynı gece yurt dışından konum attı.'],
    [35, 'Yakalandı. Savunması 140 slayttı, hâkim üçüncü slaytta karar verdi.'],
    [54, 'Tahliye oldu. Eski komşuları kapıda bekliyordu, ellerinde dekontlarla.'],
  ], ['Değeri sıfır olan 40 milyar KuyrukCoin', '312 kızgın komşu', 'Kimsenin okumadığı özür blogu'], 'Formül doğruydu. Eksi işaretini geç gördüm.', '71 yaşında göçtü. Cenazeye gelenlerin yarısı alacaklıydı. Öbür yarısı da.');
  kotu('zeka', 'komplo', 'Komplo teorisyeni', 'Herkese kanıt gösterdi, kimseyi ikna edemedi', 'kasket', 'kitap', [
    [22, 'Fizik bölümünü bıraktı. Gerekçesi: “Yer çekimi bir reklam kampanyası.”'],
    [31, 'Evin bütün camlarını folyoyla kapladı. Ev fırına benzedi, yazın gerçekten pişti.'],
    [40, 'Kuşların pilli olduğunu kanıtlamak için bir martıyı kovaladı. İkisi de karakola gitti, martı serbest kaldı.'],
    [58, 'Sonunda bir konuda haklı çıktı. O gün kimse onu dinlemiyordu.'],
  ], ['1.900 saat izlenmemiş video', 'Kırmızı iplerle kaplı bir salon', 'Ailesiyle 22 yıllık küslük'], 'Bu hikâyeyi de size onlar yazdırdı.', '74 yaşında gitti. Raporda “doğal sebepler” yazıyor. O olsa inanmazdı.');
  kotu('zeka', 'intihal', 'Unvanı alınan profesör', 'Tezini öyle güzel kopyaladı ki yazım hataları bile aynıydı', 'mezuniyet', 'kitap', [
    [27, 'Tezini bir gecede bitirdi. Asıl yazarın bitirmesi altı yıl sürmüştü.'],
    [38, 'Profesör oldu. Derste soru sorulunca yangın alarmına basıyordu.'],
    [46, 'Kopya, teşekkür sayfasından anlaşıldı: Başkasının annesine teşekkür etmişti.'],
    [55, 'Dershanede sınav gözetmeni oldu. Kopya çekeni ilk o görüyor, gözü doluyordu.'],
  ], ['Başkasına ait üç kitap', 'İade edilen 11 plaket', 'Okulda onun adıyla anılan bir disiplin maddesi'], 'Bu sözü bir yerden aldım ama nereden, söylemem.', '79 yaşında göçtü. Mezar taşındaki söz yan mezardan alıntı.');

  kotu('kas', 'doping', 'Madalyası alınan halterci', 'Dünya rekoru 11 dakika sürdü', 'bant', 'halter', [
    [19, 'Kulüpteki herkesi geçti. Antrenörünün verdiği “vitaminleri” hiç sormadı.'],
    [25, 'Dünya rekorunu kırdı. Test sonucu marş bitmeden geldi.'],
    [26, 'Ömür boyu men cezası aldı. Madalyayı kargoyla, karşı ödemeli geri yolladı.'],
    [49, 'Dizleri hava durumunu söylemeye başladı. Hep yağmur.'],
  ], ['11 dakikalık dünya rekoru', 'Spor salonunda ters asılı bir poster', 'Kapıları açamayan iki omuz'], 'Ağır olan halter değildi.', '68 yaşında veda etti. Rekor defterinde adının üstü tek çizgiyle çizili, altından okunuyor.');
  kotu('kas', 'sakat', 'Sakatlanan yıldız adayı', 'İlk maçına ısınırken sakatlandı', 'kep', 'top', [
    [18, 'Büyük takıma imza attı. İmza töreninde bileğini burktu.'],
    [20, 'İlk maçına çıktı. Isınırken dizinin bağları koptu, tribün gösteri sanıp alkışladı.'],
    [29, 'Yedinci ameliyattan sonra bıraktı. Sahada toplam dört dakika kalmıştı, ikisi uzatmaydı.'],
    [45, 'Stat önünde atkı sattı. Üstünde kendi adı yazan son formayı kimse almadı.'],
  ], ['Dört dakikalık profesyonel kariyer', 'Yedi ameliyat, 23 vida', 'Havaalanında her seferinde öten dizler'], 'Potansiyelim hâlâ duruyor. Dizimde, üçüncü vidanın yanında.', '77 yaşında göçtü. Tabutu taşıyanlardan biri bileğini burktu.');
  kotu('kas', 'define', 'Kaçak defineci', 'Kırk yıl kazdı, bir tek belediyenin su borusunu buldu', 'kasket', 'kurek', [
    [24, 'Kahvede bir define haritası satın aldı. Haritayı çizen yan masada oturuyordu.'],
    [33, 'Kendi evinin altını kazdı. Ev de çukurun içinde bulundu.'],
    [41, 'Ana su borusunu patlattı. İlçe üç gün susuz kaldı, onu artık herkes tanıyordu.'],
    [60, 'Sonunda bir sandık buldu. İçinden tek bir not çıktı: “Geç kaldın.”'],
  ], ['212 çukur, sıfır altın', 'Satılan bir tarla, bir traktör, iki bilezik', 'Haritadan silinen bir bahçe'], 'Bir metre daha kazsaydım…', '73 yaşında son çukuruna girdi. Bu kez başkası kazdı.');

  kotu('sanat', 'sahte', 'Tablo sahtecisi', 'Müzenin yarısını o boyadı, altı yılını hücrede geçirdi', 'bere', 'palet', [
    [23, 'Kendi resimlerini satamadı. Üstüne ünlü bir imza attı, aynı gün üç alıcı çıktı.'],
    [34, 'Müzede kendi sahtesinin önünde rehberin yanlışını düzeltti. Rehber müdürü, müdür polisi çağırdı.'],
    [36, 'Altı yıl hapis yedi. Koğuşun duvarına bir kapı çizdi, iki kişi açmaya çalıştı.'],
    [52, 'İlk kez kendi adıyla sergi açtı. Eleştirmenler “taklit” dedi.'],
  ], ['41 sahte başyapıt', 'Duvarda çok inandırıcı bir kapı', 'Kendi imzasını taşıyan tek tablo (satılmadı)'], 'Tablolar sahteydi. Ceza gerçekti.', '76 yaşında göçtü. Ölüm belgesini iki ayrı uzmana inceletmişler.');
  kotu('sanat', 'tekhit', 'Tek şarkılık şöhret', 'Bir yaz herkes onu söyledi, sonra kimse aramadı', 'kulaklik', 'mikrofon', [
    [21, '“Yengeç Dansı” adlı şarkısı bütün yaz çaldı. İki villa aldı, ikisi de taksitliydi.'],
    [23, 'İkinci albümünü çıkardı. Bir tane annesi aldı, sonra iade etti.'],
    [37, 'Villalar gitti. Alışveriş merkezi açılışlarında yengeç kostümüyle söyledi.'],
    [56, 'Taksiye bindi, radyoda şarkısı çaldı. Şoför kanalı değiştirdi.'],
  ], ['Bir adet Yengeç Dansı', '38 bin satılmamış CD', 'Aynanın karşısında verilmiş 400 konser'], 'İçimde bir şarkı daha vardı. Kimse sormadı.', '69 yaşında veda etti. Törende şarkısı çalındı, iki kişi elinde olmadan yan yan yürüdü.');
  kotu('sanat', 'romanci', 'Hiç basılmayan romancı', '1.100 sayfa yazdı, toplam üç kişi okudu', 'yok', 'daktilo', [
    [25, 'Roman yazmak için memurluğu bıraktı. “Altı aya biter” dedi.'],
    [44, 'Romanı bitirdi. 62 yayınevi geri çevirdi, biri yanlışlıkla iki kez.'],
    [51, 'Kendi parasıyla 500 adet bastırdı. 497’si hâlâ koridorda, banyoya yan yan gidiliyor.'],
    [63, 'Bir eleştirmen kitabı sonunda okudu. Kapının altından geri attı.'],
  ], ['1.100 sayfa, üç okur', 'Kitap kolilerinden yapılma bir koltuk', '62 ret mektubuyla kaplı bir duvar'], 'Sonunu çok seveceksiniz. Oraya varabilirseniz.', '78 yaşında son cümlesini yazdı. Ev sahibi koridoru geri dönüşüme verdi.');

  kotu('karizma', 'saadet', 'Saadet zinciri kurucusu', 'Herkesi zengin edecekti, bir tek avukatını zengin etti', 'fotr', 'kelepce', [
    [24, 'Yaşam koçu oldu. Kendi hayatı için başka bir koça gidiyordu.'],
    [32, 'Üye üstüne üye getirilen bir tencere işi kurdu. Ortada tencere yoktu.'],
    [38, 'Zincir koptu. 14 bin kişi aynı sabah kapısına geldi, hiçbiri tencere istemiyordu.'],
    [39, '12 yıl yedi. Koğuşta da üyelik satmaya kalktı, ilk üye gardiyan oldu, o da rapor yazdı.'],
  ], ['14 bin mağdur', '“Başarının 7 Halkası” kitabı (delil dosyasında)', 'Olmayan tencereye verilmiş ömür boyu garanti'], 'İnanırsanız olur dedim. Ben inanmıyordum.', '70 yaşında göçtü. Cenazeye iki arkadaşını getirene bir şey verilmedi.');
  kotu('karizma', 'heykel', 'Düşen belediye başkanı', 'Kendi heykelini diktirdi, heykel makam aracına düştü', 'fotr', 'damga', [
    [36, 'Belediye başkanı seçildi. İlk işi kendine 11 metrelik bir heykel ısmarlamak oldu.'],
    [39, 'Parkları otoparka çevirdi. Arabası olmayanlara da park cezası yazdı.'],
    [43, 'Açılışta heykel devrildi. Kendisi kurtuldu, makam aracı kurtulamadı.'],
    [44, 'Görevden alındı. Veda konuşmasına sadece şoförü geldi, o da içeride kalan maaşı için.'],
  ], ['Hiçbir yere çıkmayan bir üst geçit', '11 metrelik heykelden kalan sağ ayakkabı', 'Hâlâ süren 34 dava'], 'Halk beni çok seviyordu. Hangi halktı, bulamadım.', '75 yaşında göçtü. Adını verdiği caddenin tabelası ertesi sabah değişti.');
  kotu('karizma', 'supurge', 'Kapı kapı süpürge satıcısı', '48 bin kapı çaldı, 31’i açıldı', 'kep', 'koli', [
    [22, '“Altı ayda müdür olursun” dediler. Altı ayda üç ayakkabı eskitti.'],
    [30, 'Süpürgeyi tanıtırken müşterinin papağanını çekti. Papağan kurtuldu, olayı hâlâ anlatıyor.'],
    [41, 'Firma battı. Tazminatını 60 adet süpürge olarak verdiler.'],
    [57, 'Dizleri merdivene küstü. Sadece giriş katlarına gitti, giriş katları da onu tanıyordu.'],
  ], ['48 bin kapı, 31 satış', 'Evde tavana kadar dizili 60 süpürge', 'Şehirdeki bütün zil seslerinin taklidi'], 'İki dakikanızı alabilir miyim? Kimse vermedi.', '72 yaşında göçtü. Kapıyı bu kez o kapattı.');

  kotu('mizah', 'linc', 'Küsülen komedyen', 'Tek bir mantı şakasıyla bütün ülkeyi küstürdü', 'yok', 'mikrofon', [
    [24, 'İlk gösterisinde salon doldu. Seyircinin çoğu yan salonun biletiyle gelmişti.'],
    [33, 'Canlı yayında bir mantı şakası yaptı. Reklam arasında kanal kapısına üç otobüs geldi.'],
    [34, 'Özür diledi. Özrü de şaka sanıldı, üç otobüs daha geldi.'],
    [50, 'Boş salona oynadı. Işıkçı bir kez güldü, sonra öksürdüğü anlaşıldı.'],
  ], ['81 ilin 80’ine girememe', 'Yayımlanmayan altı gösteri', 'Dava dosyasında “komik değildir” diyen bilirkişi raporu'], 'Şaka yaptım. Yani, yapmıştım.', '71 yaşında göçtü. Kimse gülmedi. Bu kez gerçekten yeri değildi.');
  kotu('mizah', 'palyaco', 'Çocukları ağlatan palyaço', '900 doğum günü partisine gitti, hiçbirine ikinci kez çağrılmadı', 'bone', 'balon', [
    [20, 'Palyaço oldu. İlk partide 14 çocuk ve bir dede ağladı.'],
    [28, 'Balondan köpek yaptı. Balon patladı, gerçek köpek ısırdı.'],
    [39, 'Pastadan fırlama gösterisinde yanlış eve gitti. Evde taziye vardı.'],
    [52, 'Kırmızı burnunu çıkarmayı bıraktı. Kimse fark etmedi.'],
  ], ['900 parti, sıfır ikinci davet', 'Tavşana benzemeyen 3.000 balon tavşan', 'Mahalledeki çocuk psikoloğuna kazandırdığı ev'], 'Gülen boyaydı, ben değil.', '66 yaşında göçtü. Kırmızı burnu müzeye önerildi, müze istemedi.');
  kotu('mizah', 'sakaci', 'Eşek şakacısı', 'Şakaları yüzünden 17 işten kovuldu', 'kasket', 'telefon', [
    [17, 'Okulun saatini iki saat ileri aldı. Kendi sınavını kaçırdı.'],
    [29, 'Patronun masasına sahte istifa mektubu bıraktı. Mektupta kendi adı yazıyordu, patron kabul etti.'],
    [38, '“Kurt var!” diye bağırdı, köy üç kez toplandı. Dördüncüde gerçekten kurt vardı.'],
    [54, 'Kendi ölüm ilanını verdi. Arayan olmadı, ilan parasını da geri vermediler.'],
  ], ['17 iş, 17 kovulma', 'Tuzluğuyla şekerliği değişmiş 400 lokanta', 'Sol bacakta bir kurt izi'], 'Şaka şaka.', '69 yaşında göçtü. Üç gün boyunca kimse inanmadı.');

  kotu('istah', 'zehir', 'Kapatılan lokantanın sahibi', 'Açılış günü 63 müşterisini hastaneye uğurladı', 'asci', 'tava', [
    [28, 'Lokanta açtı. Menüde 140 yemek, mutfakta tek buzdolabı vardı, o da çalışmıyordu.'],
    [29, 'Yaz ikramı midyeydi. Eğlence acil serviste devam etti.'],
    [35, 'Aynı lokantayı yeni isimle açtı: “Bu Sefer Taze”. Kimse rahatlamadı.'],
    [48, 'Üçüncü iflastan sonra büfede tost yaptı. Ekmek denetimden geçti, peynir geçmedi.'],
  ], ['63 imzalı bir şikâyet dilekçesi', 'Üç tabela, üç mühür', 'Hijyen eğitim videosunda “yapmayın” bölümü'], 'Midye tazeydi. Hangi ay, sormadılar.', '70 yaşında göçtü. Helvasını başkası kavurdu, herkes rahat rahat yedi.');
  kotu('istah', 'kumar', 'Lokantasını kumarda kaybeden aşçı', 'Dededen kalma lokantayı tek maça yatırdı', 'kasket', 'fatura', [
    [25, 'Dedesinin 80 yıllık lokantasını devraldı. Dedesi “Bir tek deftere dokunma” dedi, ilk ona dokundu.'],
    [31, 'Lokantayı bir maça yatırdı. Top direkten döndü.'],
    [32, 'Eski lokantasında bulaşıkçı oldu. Yeni sahibi tarifleri ondan soruyordu.'],
    [53, 'Bir daha oynamayacağına yemin etti. Yemini tutacağına bahse girdi, onu da kaybetti.'],
  ], ['80 yıllık bir lokanta (artık telefoncu)', '9 bin yatmış kupon', 'Dört kişiye ayrı ayrı rehin verilmiş tek saat'], 'Haftaya kesin.', '67 yaşında göçtü. Son kuponu ertesi gün tuttu.');
  kotu('istah', 'tepsi', 'Yeme yarışmacısı', 'Baklava rekorunu kırdı, bir daha baklava göremedi', 'bant', 'baklava', [
    [22, 'Sucuk yeme yarışmasını kazandı. Ödül sucuktu.'],
    [30, 'Bir oturuşta dokuz tepsi baklava yedi. Rekoru hastanede tescil ettiler.'],
    [31, 'Doktor şekeri, tuzu, yağı ve “bir tadına bakayım” demeyi yasakladı.'],
    [47, 'Haşlanmış kabakla 16. yılını kutladı. Mumu üfledi, kabağa baktı, ağladı.'],
  ], ['Dokuz tepsilik rekor', 'Acil serviste adına ayrılmış bir yatak', 'Koklanıp geri verilmiş 5.000 tabak'], 'Dokuzuncu tepsi hataydı. Sekizincisi güzeldi.', '61 yaşında göçtü. Mevlidinde baklava dağıtıldı. Ayıp.');

  kotu('yok', 'kanepe', 'Kanepe mahkûmu', 'Hayatı “yarın başlarım” derken bitti', 'uyku', 'yastik', [
    [20, 'Üniversiteyi kazandı. Kayıt günü uyuyordu.'],
    [31, 'İş buldu. İlk gün asansörü bekledi, gelmeyince eve döndü.'],
    [45, 'Kanepe onun şeklini aldı. Taşınırken ikisini ayıramadılar.'],
    [60, 'Hayatını yazmaya karar verdi. Kitap tek sayfa sürdü, o da boştu.'],
  ], ['Hepsi yarım 11 bin dizi bölümü', 'Hiç gidilmemiş bir spor salonu üyeliği', 'Kanepede 30 santimlik bir çukur'], 'Pazartesi başlıyorum.', '73 yaşında göçtü. Kumanda elindeydi, dizi devam ediyordu.');
  kotu('hepsi', 'yarim', 'Yarım işler ustası', '31 işe başladı, hiçbirini bitirmedi', 'yok', 'anahtar', [
    [21, 'Aynı yıl üç fakülteye yazıldı. Üçünden de aynı gün atıldı.'],
    [30, 'Evini kendi yaptı. Çatı, ilk yağmurda aklına geldi.'],
    [42, 'Köprüye, operaya ve böreğe aynı gün başladı. Köprü yarım, opera sessiz, börek çiğ kaldı.'],
    [59, 'Borçları yüzünden yarım evi satıldı. Alıcı orayı otopark sandı.'],
  ], ['31 yarım proje', 'Tek kanatlı bir uçak', 'Ortasında biten bir köprü'], 'Aslında hepsini bitirecektim ama tam o sırada', '72 yaşında göçtü. Mezar taşının ikinci satırı hâlâ bekleniyor.');
})(typeof globalThis !== 'undefined' ? globalThis : window);

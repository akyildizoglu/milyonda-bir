// Olayların ikinci cildi: js/olaylar.js içindeki havuzlara eklenir, biçim aynı.
(function (root) {
  const O = root.SP.OLAYLAR, ekle = (havuz, ek) => { for (const k in ek) havuz[k].push(...ek[k]); };

  ekle(O.BIRTH, {
    1: ['Ebe “ıkının” demeye kalmadan çıktı. Cümle havada kaldı, hâlâ orada.', 'Doğum odasına annesinden önce girdi. Tıp açıklayamadı, güvenlik kamerasına bakılıyor.',
      'Göbek bağını kurdele sandı. Kesilince etrafa el salladı.', 'Hemşire bileğine künye taktı. O boynunu uzatmıştı, madalya bekliyordu.'],
    2: ['İsmi bile ikinci tercihti. Birincisini koridordaki bebek kapmıştı.', 'Bebek fotoğrafı yarışmasında ikinci oldu. Birinci olan bebek bir köpekti.',
      'Doğum odasının kapısında “sizden önce bir kişi var” dediler. Duyduğu ilk cümle buydu, hâlâ rüyasında duyar.', 'Saat 23.59’da doğdu. Yeni yılın ilk bebeği bir dakika sonra geldi, televizyona o çıktı.'],
    3: ['Doğarken önce ayağını uzattı, suya baktı. Ilıkmış, geldi.', 'Doğduğunda uyuyordu. Popo tokadına da uyanmadı, beş dakika daha istedi.',
      'Üçüncü katta, üçüncü odada, üç kilo doğdu. Aile sayısal oynadı, üç tutturdu.', 'Doğumu resmî tatile denk geldi. Bir daha hiçbir işi aceleye getirmedi.'],
    0: ['Geç kaldığı için doğum odası doluydu. Danışmada doğdu, danışma memnun kaldı.', 'Yumurtayı bulduğunda kapıda “birazdan döneceğim” yazıyordu. Oturdu, bekledi.',
      'Dokuz ay yetmedi, on gün de uzatma aldı. Hakem itiraz etmedi.', 'Yedek listesinden girdi. Asil üye gelmedi ama hâlâ kapıya bakar, ya gelirse.'],
  });

  ekle(O.HARITA, {
    sakin: [[4, 'Kreşte ondan bahsederken “hani şu” dediler. Kimse devamını getiremedi.'], [6, 'Ödev “başımdan geçen ilginç bir olay”dı. Boş kâğıt verdi, dürüstlük ödülü aldı.'], [7, 'Sıradan bir gün dilek tuttu. Kabul oldu, kendisi de fark etmedi.']],
    kebap: [[3, 'Soğan doğranırken hiç ağlamadı. Soğan ağladı.'], [5, 'Doğum günü pastasını şişte istedi. Pastacı denedi, şimdi üç şubesi var.'], [6, 'Ateşi 39 çıktı. Babası bakıp “az pişmiş” dedi.']],
    nezle: [[2, 'Emziği her hapşırıkta karşı apartmana uçtu. Karşı apartman hepsini saklamış, düğününde geri verdi.'], [4, 'Mumları hapşırarak söndürdü. Pastayı kimse yemedi, hepsi ona kaldı.'], [7, 'Burnunu çekerken ritim tutturdu. Okul bandosuna davul olarak alındı.']],
    ask: [[2, 'Kalp şeklinde kurabiye verdiler. Ucundan ısırdı, “kırdım” diye bir gün ağladı.'], [4, 'Gördüğü herkese sarıldı. Postacı, kapıcı ve bir trafik konisi onu hâlâ sorar.'], [5, 'Annesine kavşaktan çiçek topladı. Belediyenin “HOŞ GELDİNİZ” yazısı o gün “HOŞ” kaldı.']],
    kahve: [[2, 'Beşiğini sallamadılar, kendisi sallanıyordu. Babası ucuna bir ampul bağladı, yandı.'], [4, 'Masalı yarıda kesip sonunu söyledi. Işığı kapattı, babasını uyuttu.'], [6, 'Saklambaç, istop ve yakalamacayı aynı anda oynadı. Üçünü de kazandı, nabzı hâlâ düşmedi.']],
  });

  ekle(O.CHILD, {
    zeka: [[3, 'Yapbozu ters çevirip arkasından yaptı. Arkası daha kolaymış, resmi sonra gördü.'], [7, 'Satranç bilgisayarını yendi. Bilgisayar “elektrik gitti” yazdı, gitmemişti.'], [5, '“Dünya yuvarlaksa niye düşmüyoruz?” diye sordu. Dedesi koltuğa tutundu, bir daha bırakmadı.'], [6, 'Okul kitabında bir hata buldu. Yayınevi teşekkür mektubu yolladı, mektupta iki tane daha vardı.']],
    kas: [[3, 'Oyuncak arabasını “it bakalım” dediler. Araba çarşıda bulundu.'], [6, 'Halat çekmede karşı takımı, hakemi ve bir bankı çekti.'], [5, 'Salıncağı tam tur döndürdü. İnince “bir daha” dedi, dünya biraz yana kaymıştı.'], [7, 'Pazar arabasını eve kadar taşıdı. İçinde anneannesi de varmış, fark etmedi.']],
    sanat: [[2, 'Mamayla masaya soyut bir resim yaptı. Masayı sildiler, hâlâ pişmanlar.'], [5, 'Evcilik için perde, ışık ve dekor istedi. Evcilik üç perde sürdü, arada gazoz satıldı.'], [7, 'Sınıfın duvarına bir güneş çizdi. O sınıf bir daha kalorifer yakmadı.'], [3, 'Ninniyi beğenmedi, kendi bestesini söyledi. Annesi uyudu.']],
    karizma: [[2, 'El salladı, otobüs durdu. Binmeyecekti, şoför yine de teşekkür etti.'], [6, 'Sokağın kedilerini sıraya soktu. Kediler bu konuda konuşmak istemiyor.'], [7, 'Harçlığına zam için sunum yaptı. Babası zammı verdi, üstüne staj önerdi.'], [4, 'Doğum gününe kimseyi çağırmadı. Altmış kişi geldi, biri belediye başkanıydı.']],
    mizah: [[2, 'Aynada kendine güldü. Aynadaki biraz geç güldü, o günden beri takılıyorlar.'], [5, 'Dişçiye “sizinki de çürük” dedi. Dişçi aynaya baktı, kendine randevu verdi.'], [6, 'Sınıfta tek kaşını kaldırdı, otuz kişi güldü. Öğretmen kaşı deftere işledi.'], [7, 'Bir fıkrayı yanlış anlattı, doğrusundan komik oldu. Fıkra artık öyle anlatılıyor.']],
    istah: [[2, 'Mamayı tattı, tuzluğu gösterdi. Konuşamıyordu ama haklıydı.'], [6, 'Anneannesine “doydum” dedi. Kelime anneannenin sözlüğünde yokmuş, bir tabak daha geldi.'], [7, 'Okul gezisinde çikolata fabrikasına gitti. Fabrika o gün iki vardiya çalıştı, yetişemedi.'], [4, 'Sofra bezinin kırıntılarını saydı. Eksik çıktı, soruşturma açtı.']],
    yok: [[3, 'Oyuncağın kutusunu açmadı. Kutuya baktı, kutu yetti.'], [6, 'Körebede ebe oldu, gözünü bir daha açmadı. Öğle uykusuna denk getirmişti.']],
    hepsi: [[3, 'Aynı gün itfaiyeci, astronot ve börek olmak istedi. Üçüncüsüne çok yaklaştı.'], [7, 'Okul maçında kaleciydi, forvetti, hakemdi. Kendine penaltı verdi, kurtardı.']],
  });

  ekle(O.HOBBY, {
    zeka: ['Parkta satranca oturdu. Güvercin taşları devirip üstünde gezindi, beraberliğe razı oldu.', 'Bulmacada soldan sağa yedi harfliyi bulmak için üç ülkeyle yazıştı.', 'Uyku düzenini tabloya döktü. Tabloyu yaparken üç gece uyumadı.', 'Yarışma programlarını evden kazandı. Toplam ödülü dört milyon, televizyon ödemiyor.'],
    kas: ['Eve ağırlık aldı. Ağırlık altı yıldır kapıyı açık tutuyor, işini iyi yapıyor.', 'Yogada “zihninizi boşaltın” dediler, boşalttı. Arabayı nereye koyduğunu hâlâ bulamadı.', 'Masa tenisine başladı. İlk maçta masa kırıldı, top sağlam.', 'Dağ bisikleti aldı. Dağ uzaktı, apartman otoparkını fethetti.'],
    sanat: ['Fotoğrafa merak sardı. Gün batımını ayarlarken üç gün batımı kaçırdı.', 'Koroya girdi. Şef “sen dudağını oynat” dedi, yılın dudağı seçildi.', 'Kilden kendi büstünü yaptı. Misafirler büste selam verip ona “siz kimsiniz?” dedi.', 'Roman yazmaya başladı. Kahramanı ikinci sayfada emekli oldu, ikisi de rahatladı.'],
    karizma: ['Berberde sıra beklerken üç kişiyi barıştırdı, birini işe soktu. Saçı kesilmedi.', 'Köpek gezdirdi. Mahalle köpeğin değil onun adını ezberledi, köpek alındı.', 'Kahvede tavla hakemi oldu. Kararlarına kimse itiraz etmedi, zarlar da uydu.', 'Düğünde yanlış masaya oturdu. Masadan iki ortak, bir de dünürle kalktı.'],
    mizah: ['Kapı ziline kendi sesini kaydetti: “Evde yokuz.” Evdeyken de gelen olmadı.', 'Bahçe cücesi aldı, komşu da aldı. Cüceler konuşmuyor, ortam gergin.', 'Torununa parayı yok etme numarası yaptı. Para gerçekten yok oldu, hâlâ arıyorlar.', 'Buzdolabına “arkamı oku” yazan bir not astı. Arkasında da “önümü oku” yazıyordu, aile bir saat ayakta kaldı.'],
    istah: ['Mangal yaktı. Duman üç mahalleyi topladı, köfte iki mahalleye yetti.', 'Reçel yaptı. Bir kaşık tadına baktı, bir kavanoz tadına baktı, reçel bitti.', 'Televizyondan tarif yazdı. Kâğıda sos damlamıştı, onu da yedi.', 'Gece “sadece bakacağım” diye buzdolabını açtı. Bakması kırk dakika, iki kap sürdü.'],
  });

  ekle(O.ASK, {
    iyi: ['Köpekleri parkta kavga etti, sahipleri evlendi. Köpekler hâlâ karşı.', 'Taşınırken koltuk merdivende sıkıştı, yardıma üst komşu geldi. Koltuk hâlâ orada, nikâh önünde kıyıldı.', 'Sinemada yanlış koltuğa oturdu, koltuğun sahibi ses etmedi. Kırk yıldır aynı koltuk için atışıyorlar.', 'İlk buluşmada karşısındakinin üstüne ayran döktü. “Köpüğü güzelmiş” cevabını duyunca nikâh günü aldı.', 'Kan bağışında yan yana yattılar. Aynı gruptanmışlar, meyve suyunu da paylaştılar.'],
    kotu: ['Sevgilisine şiir yazdı. Şiir yazım hataları işaretlenmiş olarak geri geldi, notu 40.', 'Aşkını bir ağaca kazıdı. Belediye ağaçtan bank yaptı, üstüne başka çiftler oturuyor.', 'Burçları uydu, saatleri uymadı. Biri kalkarken öteki yatıyordu, buzdolabındaki notlarla ayrıldılar.', 'Mektubunu güvercinle yolladı. Güvercin alıcıyla kaldı.', 'Barışmak için kapıda gül tuttu. Kapıyı açan yeni kiracıydı, gülü beğendi.'],
  });

  O.DERT.push('Saç ektirdi. Saçlar tuttu ama yönünü şaşırdı, rüzgâr hep arkadan esiyor gibi.', 'Köpeğini eğitim kursuna yazdırdı. Kursu köpek bitirdi, kendisi kaldı.', 'Bankada on dört saat sıra bekledi. Sırası geldi, şube kapandı, numarayı çerçeveletti.', 'Balığa çıktı. Olta şimdi balıkta.',
    'Kumarı bıraktı, borsaya girdi. Aynı bina, asansörü daha güzel.', 'Rüyasında dedesi altı sayı söyledi. Oynadı, tutmadı. Dedesi ertesi gece gelip güldü.', 'Komşunun horozundan davacı oldu. Horoz duruşmaya vaktinde geldi, kendisi uyanamadı.', 'Evi böceğe karşı ilaçlattı. Böcekler kaldı, kendisi üç gün otelde yattı.');

  ekle(O.LATE, {
    1: ['Forma meslek diye “birinci” yazdı. Memur itiraz etti, sonra yoruldu.', 'Mahalle koşusunda başlangıç tabancasını ona verdiler. Ateşledi ve koştu.', 'Doktora randevudan önce, doktordan da önce vardı. Önlüğü giyip iki hastaya baktı.', 'Duvara çentik atmaya başladı, “bunlar geçtiklerim” dedi. Badanacı 250 milyonu duyunca işi bıraktı.'],
    2: ['Torununa “önemli olan katılmak” dedi. Gözü seğirdi.', 'Bilgi yarışmasında ikinci oldu, ütü kazandı. Birinciye kitap vermişler, ütü çok iyi.', 'Ülkenin en uzun yaşayan ikinci kişisi seçildi. Birinciye selam yolladı, sağlığını sordu.', 'Anılarını yazdı, kitapçıda ikinci rafa koydular. Gülümsedi, o raf güneş alıyordu.'],
    3: ['Kahvaltıyı öğlene, öğleni akşama kaydırdı. Akşam yemeği hâlâ boşta.', 'Doktor “stresten uzak durun” dedi. Doktora bir daha gitmedi.', 'Kaplumbağa aldı. Yürüyüşe birlikte çıktılar, kaplumbağa köşede bekledi.', 'Bankta otururken omzuna kuş kondu. Kalkmadı, bir mevsim öyle idare ettiler.'],
    0: ['Saatini on dakika ileri aldı. Kendini tanıdığı için on beş dakika geç kaldı.', 'Yılbaşını ertesi gün kutladı. Pasta indirimdeydi, kimse de bağırmıyordu.', 'Kapanmak üzere olan dükkâna girdi, “tam vaktinde” dediler. O fişi hâlâ cüzdanında taşıyor.', 'Yürüyen merdivende durdu, koşanlara baktı. Hepsi yukarıda aynı kapıda bekliyordu.'],
    kotu: ['Falında yol çıktı. Yol çalışmasıydı, kapısının önünde iki yıl sürdü.', 'Maaşına zam geldi. Sevinip simit aldı, zam simide de gelmişti.', 'Akvaryum aldı. Balıklar onu üç gün izledi, sonra arkalarını döndüler.', 'Kendi kendine satranç oynadı. Kaybetti.'],
  });

  O.MEET.push('{o} ({m}) ile aynı dişçide bekledi. “Önce siz buyurun” yarışını ikisi de kazanmak istedi.', 'Kaplıcada {o} ({m}) yanına oturdu. Sıcak suya girince ikisi de sebepsiz yere ileriye baktı.', '{o:in} ({m}) torunuyla kendi torunu aynı sınıfa düştü. İkisi de torununa “onu geç” dedi.',
    'Vapurda {o} ({m}) ile simidini bölüştü. Martı ikisini de geçti, laf etmediler.', '{o} ({m}) ile yürüyen merdivende yan yana durdu. Kimse bir şey demedi ama ikisi de yürümeye başladı.');

  ekle(O.KIN.omuz, {
    yiyen: ['Asansörde {o} ({m}) ile yan yana düştü. Omzunu duvara yasladı, tedbirdi.', '{o:den} ({m}) tatil kartpostalı aldı. Kartta deniz yoktu, bir dirsek çizilmişti.', 'Maçta {o} ({m}) yan koltuğa oturdu. İkinci yarıda kolçak kavgası başladı, kırk yıllık hesapmış.', 'Röntgende omzunda küçük bir iz çıktı. Doktor sordu, “{o}” dedi ({m}). Neden dediğini bilmiyor.', '{o} ({m}) ile dar bir koridorda karşılaştı. Üç dakika bakıştılar, ikisi de geri geri gitti.'],
    atan: ['Kapıdan geçerken {o:i} ({m}) gördü, omzunu içeri çekti. Ömründe ilk kez denedi, güzelmiş.', '{o} ({m}) onun şirketine sigorta sattı. Poliçenin adı “omuz”du, okumadan imzaladı.', 'Metrobüste {o:e} ({m}) yerini verdi. {o} oturmadı, “bunda bir iş var” dedi.', '{o:in} ({m}) omzuna yaslanıp uyuyakaldı. Uyandığında ikisi de barışmış gibiydi, küs değillerdi oysa.'],
  });
  ekle(O.KIN.enzim, {
    yiyen: ['Çiçekçide {o} ({m}) yaprakları suluyordu. Fısfısı görünce tezgâhın altına girdi, çıkarken bir kaktüs aldı.', '{o:in} ({m}) pet şişe açma sesini üç masa öteden tanıdı. Garson peçeteyle yetişti.'],
    atan: ['{o:e} ({m}) parfüm hediye etti. {o} kutuyu eldivenle açtı.', 'Araba yıkatırken {o} ({m}) camın önünden geçti. Hortum o anda kaçtı, kimseyi inandıramadı.'],
  });

  const iz = (id, ...olay) => O.TRAITS.find((t) => t.id === id).olay.push(...olay);
  iz('girdapci', [9, 'Yolunu şaşırıp aynı parkı dört kez turladı. Bekçi onu kadroya aldı.'], [17, 'Dönel kavşakta çıkışı kaçırdı, on dokuz tur attı. Yirmincide benzin bitti, manzara güzelmiş.']);
  iz('sikisan', [6, 'Kazağın kol deliğinden kafasını çıkardı. O kış öyle geçti, moda sandılar.'], [11, 'Okul sırasıyla duvarın arasında kaldı. Ders bitti, sınıf değişti, o yıl iki kez okudu.'], [16, 'Metro kapısı çantasını kaptı. Üç durak kapıyla birlikte gitti, kapıya isim taktı.'], [20, 'Kabinde gömleğin yarısında kaldı. Mağaza kapandı, sabah güvenlik çıkardı, gömleği hediye ettiler.']);
  iz('carpisma', [7, 'Aynada kendine yol verdi. Karşıdaki de verdi, akşama kadar beklediler.'], [19, 'Paralel park ederken üç arabayı hizaya soktu. Hizayı beğenen olmadı.'], [12, 'Buz pateninde durmayı öğrenmedi. Pist kenarındaki kantin onun için kapıyı açık tutuyor.']);
  iz('gazci', [12, 'Bayrak yarışında bayrağı almadan koştu. Birinci geldi, bayrak hâlâ yolda.'], [16, 'Film izlerken ileri sardı. İki saatlik aşk filmini dört dakikada ağlayarak bitirdi.']);
  iz('omuzcu', [8, 'Misafir çocuğuyla koltuğu paylaştı. Koltuk onda, misafirler taşındı.'], [15, 'Konserde öne geçti, daha öne geçti, davulcunun yanında durdu.']);
  iz('kilpayi', [10, 'Topu camdan bir parmak ötede durdurdu. Cam o sevinçle kendi kendine çatladı.'], [19, 'Uçağa kapı kapanırken bindi. Uçak kapıyı sırf onun için hep biraz geç kapatıyor.']);
  iz('yapiskan', [10, 'Uhu ile maket yaptı. Üç gün maketle dolaştı, maket gemiydi.'], [18, 'Sinema koltuğundaki sakıza oturdu. Filmi üç seans izledi, sonunda sevdi.']);
  iz('yakalanan', [8, 'Bahçeden erik çaldı. Bahçe kendilerininmiş, dedesi yine de tutanak tuttu.'], [15, 'Kopya kâğıdını ağzına attı. Öğretmen “afiyet olsun” dedi, sorular oradaydı.']);
  iz('sarilan', [9, 'Teyzesi sarılınca hiç kıpırdamadı. Teyzesi onu “ne uslu çocuk” diye anlatır, bayılmıştı.'], [15, 'Gol olunca herkes onun üstüne atladı. Golü o atmamıştı, maçta da değildi.']);
  iz('temiz', [6, 'Kum havuzundan tertemiz çıktı. Kum biraz kirlenmiş.'], [17, 'Boyası yaş banka oturdu. Boya ondan çekinip yana kaydı.']);
})(typeof globalThis !== 'undefined' ? globalThis : window);

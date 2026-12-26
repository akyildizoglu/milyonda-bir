# Milyonda Bir

Tarayıcıda çalışan 3B sperm yarışı. Asit vadisinden, serviksten, rahimden ve fallop tüpünden geçip yedi rakibinden önce yumurtaya girmeye çalışırsın. Beş harita var ve engeller her yarışta baştan dizilir. İlk üç spermin ve senin ileride ne olduğunuz, neler yaptığınız yazılır. Hayat iyi de çıkabilir kötü de.

`index.html` dosyasına çift tıklamak yeterli. Kurulum, derleme ya da internet gerekmez; tarayıcıda WebGL açık olmalı.

## Kumanda

| | Klavye | Telefon |
|---|---|---|
| Gaz, fren | ↑ ↓ veya W S | Gaz kendiliğinden, Fren düğmesi |
| Direksiyon | ← → veya A D | Parmağını ekranda nereye koyarsan orada başlar, sağa sola sürükle |
| Turbo | Boşluk veya X | Turbo düğmesi, ikinci parmak ya da yukarı fiske |
| Mola, ses | P veya Esc, M | Sağ üstteki düğmeler |

Ayarlardan direksiyonu ok düğmelerine ya da telefonu eğmeye çevirebilir, hassasiyeti, titreşimi, sol el düzenini ve görüntü kalitesini seçebilirsin. Telefon dik de tutulur yatay da.

- Yoldaki güçler (enerji, zar, enzim) değdiğin an kendiliğinden çalışır.
- Turboyla rakibe çarparsan onu kenara savurursun. Engelin dibinden sıyrılmak ve öndekinin arkasına girmek enerji verir.
- Rahimden iki tüpe ayrılırsın. Işık gelen tüpte akıntı seni iter, ötekinde üstüne gelir.
- Turbo depoyu çabuk yer ve basılı tutsan da en çok 1,1 saniye sürer, sonra kısa bir nefes ister (`js/sim.js`, `TURBO`). Bırakınca dolar, şimşekler onu hızlı doldurur.
- Çarpmak, vurulmak ya da akyuvara değmek seni durdurmaz ve döndürmez, sadece kısa bir an yavaşlatır.
- Mukus perdeleri ve kas kapakları katıdır, içlerinden geçilmez. Huni gibi durdukları için çarpınca kol boyunca boşluğa kayarsın. Turbo ya da kalkan perdeyi yırtar. Kası yalnız yoldan alınan turbo gücü ve kalkan iter, turbo tuşu yetmez.
- Kas kapağı neredeyse tamamen kapanır. Kapalıyken gelirsen seni sıkıştırıp yavaşlatır, açılmasını kolla. Çapraz kaslar bir sağdan bir soldan çıkar, doku sütunlarının arasından süzülürsün, girdap seni içine çeker.
- Yorgun sperm sürüsünü turboyla yararsan sürü savrulur ve enerji kazanırsın. Turbosuz dalarsan oyalanırsın.
- Geri sayım biterken gaza basarsan roket gibi çıkarsın.
- Yumurtaya değince hızlı hızlı bas. Tek yumurta var: ilk giren kazanır, ikinci ve üçüncü o andaki sırayla belli olur.
- Mesleğini nasıl yarıştığın belirler: önde giden karizmatik, çarpıp takılan komik, duvarlarda süzülen sanatçı olur (`js/hikaye.js`, `HUY`). Kötü hayat ihtimali birinci için 0,32, ilk üçe giremeyen için 0,5 (`js/hikaye.js`, `KOTU`). 144 farklı hayat var, gördüklerin albümde birikir. Yarışta omuzlaştıkların yıllar sonra karşına çıkar.

## Oyun modları

- **Tek yarış:** Harita ve rakip zorluğu seçilir, 45-60 saniye sürer.
- **Günün yarışı:** Aynı gün herkes aynı parkurda, günün kuralıyla yarışır (enzim savaşı, omuz günü, öfkeli akyuvarlar gibi yedi kural sırayla döner). Kendi en iyi koşun hayalet olarak yanında yüzer, üst üste kaç gün koştuğun sayılır.
- **Kupa:** Beş haritada beş yarış, puanlar toplanır. Yarıda bırakırsan kaldığın yerden sürer.
- **Meydan oku:** Koşunu bağlantıya ya da koda çevirir. Arkadaşın aynı parkurda senin hayaletine karşı yarışır. Sunucu yoktur, hayaletin izi kodun içindedir.
- **İki kişi, tek ekran:** Bilgisayarda A D S Boşluk ve ← → ↓ Enter; telefonda ve tablette ekranın iki yarısı.

Yarışlar birbirine bağlanır: 21 görev yeni şapka, renk ve kuyruk izi açar; ilk üçe girdikçe soyun kuşak kuşak sürer ve yeni sperm bir önceki kuşaktan çocukluk anısı taşır; en çok çekiştiğin rakip ezeli rakibin olur. Hayat kartın ve soyunun afişi görsel olarak paylaşılır. Hepsi tarayıcının kendi deposunda durur, dışarıya bir şey gitmez.

## Haritalar

Yol hep aynı yolculuk, değişen vücudun günü. Her haritanın kendi kanalı, rengi, müziği ve kendi engeli var. Menüde "Sürpriz" seçiliyse her yarışta başka biri gelir.

| Harita | Farkı |
|---|---|
| Sıradan Salı | Yuvarlanan alyuvarlar |
| Kebap Gecesi | Zıplayan biberler, fışkıran delikler, uzun acı vadisi, üç atlama |
| Nezle | Virüsler, uzun ve tıkalı serviks, yol boyunca hapşırık dalgası |
| Sevgililer Günü | Zıplayan kırık kalpler, seni uzaktan görüp sarılmaya koşan âşık akyuvarlar, erimiş çikolata çukurları, dört atlama, vals |
| Kahve Krizi | Üstüne gelen kahve çekirdekleri, sık virajlar, yüzde 12 daha hızlı yarış |

Engelleri `js/parkur.js` yarışın tohumundan üretir: her bölge için tür çekilir, sonra serpme, sıra, slalom, koridor ve ok dizilişleri rastgele sıralanır. Aralarından geçen bir yol her zaman kalır (testi var). Yeni harita eklemek için `js/haritalar.js` dosyasına bir tarif, `js/olaylar.js` içindeki `HARITA` listesine de o haritadan kalan birkaç çocukluk olayı eklenir. `js/kayit.js` içindeki `HARITA_NO` listesinin sonuna da adı yazılır, meydan okuma kodları haritayı oradaki sırasıyla tanır.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `js/veri.js` | Huylar, güçler, rakipler, zorluklar |
| `js/haritalar.js` | Beş haritanın tarifi: kanal, renk, engel ağırlıkları, müzik, anlatım |
| `js/parkur.js` | Kanalın ve engellerin üretimi, uzaydaki şekli (`SP.surface`) |
| `js/sim.js` | Sürüş, rakipler, engeller. Ekrana dokunmaz, aynı tohum aynı yarışı verir |
| `js/meslekler.js`, `js/meslekler2.js`, `js/meslekler3.js` | 144 hayat |
| `js/olaylar.js`, `js/olaylar2.js` | Doğum, çocukluk, aşk, dert, yaşlılık ve yarıştan kalan izler |
| `js/hikaye.js`, `js/turkce.js` | Yarıştan hayat hikâyesi yazma ve Türkçe ekler |
| `js/model3b.js`, `js/dunya3b.js` | 3B modeller, yoldaki engeller, güçler ve yumurta |
| `js/cevre3b.js` | Kanalın canlı dokusu, tüycükler, damarlar, yüzen hücreler ve sperm sürüsü |
| `js/sahne3b.js` | Kamera, ışık, derinlik ve çizim |
| `js/cizim.js`, `js/portre.js` | Doğum sahnesi ve portreler |
| `js/ses.js`, `js/spiker.js` | WebAudio ile üretilen ses ve yarış anlatımı |
| `js/oyun.js` | Oyun döngüsü, ekranlar, göstergeler, sonuç |
| `js/girdi.js`, `js/ikili.js` | Klavye, dokunma, eğme; iki kişilik yarışın tuşları ve göstergeleri |
| `js/menu.js`, `js/paylas.js` | Menü ve pencereler; hayat kartı ve soy afişi, meydan okuma mesajı |
| `js/kayit.js` | Günün yarışı, hayalet, meydan okuma kodu, görevler, kupa, soy |
| `sw.js`, `manifest.json` | Çevrimdışı oynama ve ana ekrana ekleme |

Parkur üretimi değişirse `js/kayit.js` içindeki `PARKUR` bir artırılır; yoksa eski meydan okuma kodları başka bir parkura düşer (testi uyarır). Yeni süsler listelerin sonuna eklenir, çünkü kod sıra numarasını taşır.

Zorluk ayarı `js/veri.js` içindeki `SP.DIFFS` satırlarında: `ai` rakip hızı, `drill` rakiplerin yumurta delme hızı, `hazard` engel sıklığı.

## Test

```bash
npm test
```

Node 18 veya üstü yeterli, paket kurulmaz.

## İnternete koymak

Derleme yok, klasör olduğu gibi yayınlanır. GitHub Pages için:

1. Depo herkese açık olmalı (ücretsiz hesapta gizli depoda Pages çalışmaz).
2. Settings → Pages → Source: "Deploy from a branch", Branch: `main`, klasör: `/ (root)`, Save.
3. Bir iki dakika sonra oyun https://akyildizoglu.github.io/milyonda-bir/ adresinde açılır. `main`'e giren her değişiklik kendiliğinden yayınlanır.

Orada oyun telefona uygulama gibi kurulur, internetsiz açılır ve meydan okuma bağlantıyla gider. Adres değişirse `index.html` içindeki `og:url` ve `og:image` de değişmeli; bağlantı önizlemesindeki resim oradan gelir.

## Lisanslar

- `vendor/three.min.js`: three.js r149, MIT (`vendor/three-LICENSE.txt`)
- `fonts/`: Rammetto One ve Grandstander, SIL OFL

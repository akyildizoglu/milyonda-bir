// Menü, Spermim ekranı ve pencereler: ayarlar, görevler, hayat albümü, meydan okuma, paylaşma.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const $ = (id) => document.getElementById(id), { esc } = SP;
  const KAPAT = '<button type="button" class="kapat" data-kapat>Kapat</button>';
  const HUY_YOLU = { zeka: 'Kıl payı sıyrıl, öndekinin arkasına gir', kas: 'Omuz at, turboya yüklen', sanat: 'Duvarlara tırmanıp süzül', karizma: 'Önde git, sık sık öne geç', mizah: 'Çarp, takıl, yapış', istah: 'Şimşekleri yut', ozel: 'Olaysız ya da her şeyden biraz yapılan yarışlarda çıkar' };
  const rekorAdi = (harita, diff) => (harita === 'sakin' ? diff : `${harita}-${diff}`); // ilk haritanın eski kayıtları geçerli kalsın
  const talih = (s) => `<span class="talih${s.kotu ? ' kotu' : ''}">${s.kotu ? 'Kötü hayat' : 'İyi hayat'}</span>`;
  SP.rekorAdi = rekorAdi; SP.talihRozeti = talih;

  // o: { store, look, girdi, kaydet, degisti(ne), basla(mod), tik() }
  SP.Menu = function (o) {
    const { store, look } = o, M = {}, alinan = () => store.get('gorev', {}), form = $('kurulum');
    const gomulu = (() => { try { return root.top !== root; } catch (e) { return true; } })(); // başka sayfanın içinde
    const ACCS = Object.keys(SP.ACCS), IZLER = Object.keys(SP.IZLER);
    const radio = (name, value, inner, label, kapali) => `<label${label ? ` title="${label}"` : ''}${kapali ? ` data-kilit="${kapali.id}" class="kilitli"` : ''}><input type="radio" name="${name}" id="${name}-${value.replace('#', '')}" value="${value}"${look[name] === value ? ' checked' : ''}${kapali ? ' disabled' : ''}${label ? ` aria-label="${label}${kapali ? ', kilitli' : ''}"` : ''}>${inner}${kapali ? SP.svg('kilit', 16) : ''}</label>`;
    const secim = (name, L, deger) => `<div class="zorluk" style="--n:${L.length}">${L.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${String(deger) === String(v) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;

    // ───── Ana ekran ve Spermim ─────
    function kur() {
      const names = ['Hız', 'Kıvraklık', 'Enerji'];
      document.querySelector('.siniflar').innerHTML = Object.entries(SP.CLASSES).map(([k, v]) => radio('cls', k, `<span>${v.name}${v.stat.map((s, i) => `<i style="--v:${s * 20}%"><em title="${names[i]}">${names[i][0]}</em></i>`).join('')}</span>`)).join('');
      $('siniflar').insertAdjacentHTML('beforeend', '<p id="sinif-aciklama"></p>');
      $('zorluklar').innerHTML = Object.entries(SP.DIFFS).map(([k, v]) => radio('diff', k, `<span>${v.name}</span>`)).join('');
      $('haritalar').innerHTML = [...SP.MAP_IDS.map((k) => [k, SP.MAPS[k]]), ['surpriz', { name: 'Sürpriz', icon: 'zar' }]].map(([k, v]) => radio('harita', k, `<span${v.name.split(' ').some((s) => s.length > 8) ? ' class="uzun"' : ''}${v.bolge ? ` style="--a:${v.bolge[0][1].floor}"` : ''}>${SP.svg(v.icon, 24)}<b>${v.name}</b></span>`)).join('');
      for (const [id, ic] of [['btn-gun', 'takvim'], ['btn-kupa', 'kupa'], ['btn-meydan', 'kalkan'], ['btn-sperm', 'sperm'], ['btn-gorev', 'rozet'], ['btn-album', 'kitap'], ['btn-ayar', 'ayar']]) $(id).querySelector('i').innerHTML = SP.svg(ic, 25);
      $('ad').value = look.name; $('chrom-' + look.chrom.toLowerCase()).checked = true;
      susler(); form.addEventListener('input', oku); oku();
    }
    // Renk, aksesuar ve izler: kilitli olanlar nasıl açılacağını söyler
    function susler() {
      const a = alinan();
      $('renkler').innerHTML = SP.COLORS.map((v) => radio('color', v, `<span style="--c:${v}"></span>`, SP.RENK_AD[v], SP.kilitli('color', v, a))).join('');
      $('akslar').innerHTML = ACCS.map((k) => radio('acc', k, '<span><canvas width="88" height="88"></canvas></span>', SP.ACCS[k], SP.kilitli('acc', k, a))).join('');
      $('izler').innerHTML = IZLER.map((k) => radio('iz', k, '<span><canvas width="88" height="72"></canvas></span>', SP.IZLER[k], SP.kilitli('iz', k, a))).join('');
      document.querySelectorAll('#izler canvas').forEach((cv, i) => SP.drawIz(cv.getContext('2d'), IZLER[i], 44, 36, 24));
    }
    const etiket = (id, metin) => { const l = $(id).parentElement.querySelector('legend'); l.querySelector('span') || l.insertAdjacentHTML('beforeend', '<span></span>'); l.querySelector('span').textContent = metin; };
    function oku() {
      const f = new FormData(form); look.name = String(f.get('ad') || '').trim() || 'Umut';
      for (const k of ['chrom', 'cls', 'color', 'acc', 'iz', 'diff', 'harita']) look[k] = f.get(k) || look[k];
      $('sinif-aciklama').textContent = `${SP.CLASSES[look.cls].desc} (H: hız, K: kıvraklık, E: enerji)`; $('harita-aciklama').textContent = SP.MAPS[look.harita] ? SP.MAPS[look.harita].desc : 'Nereye düşeceğin belli olmaz.';
      document.querySelectorAll('#akslar canvas').forEach((cv, i) => { const x = cv.getContext('2d'); x.clearRect(0, 0, 88, 88); SP.drawSperm(x, { x: 49, y: 44, scale: 1.55, color: look.color, acc: ACCS[i], t: 0.4 }); });
      etiket('renkler', SP.RENK_AD[look.color]); etiket('akslar', SP.ACCS[look.acc]); etiket('izler', SP.IZLER[look.iz]);
      o.degisti('gorunus'); o.kaydet();
    }
    form.addEventListener('click', (e) => { const l = e.target.closest('[data-kilit]'); if (!l) return; const g = SP.GOREVLER.find((x) => x.id === l.dataset.kilit), alan = l.parentElement.id; etiket(alan, `${SP.odulAdi(g)}: ${g.ne}`); });
    M.bolum = (b) => { $('s-ana').hidden = b !== 'ana'; $('s-sperm').hidden = b !== 'sperm'; document.body.classList.toggle('sperm-sec', b === 'sperm'); };
    $('btn-sperm').onclick = () => { o.tik(); susler(); oku(); M.bolum('sperm'); }; $('btn-tamam').onclick = () => { o.tik(); M.bolum('ana'); };

    // Ana ekrandaki küçük bilgiler
    M.yenile = function () {
      const a = store.get('album', {}), g = SP.gun(), k = store.get('gun', {}), K = store.get('kupa', null), ac = alinan(), bugun = k.no === g.no && k.en;
      $('album-say').textContent = SP.LIVES.filter((l) => a[l.id]).length || ''; $('gorev-say').textContent = `${SP.GOREVLER.filter((x) => ac[x.id]).length}/${SP.GOREVLER.length}`;
      const seri = k.seri && k.seri.son >= g.no - 1 ? k.seri.seri : 0;
      $('gun-bilgi').textContent = bugun ? `${k.en.yer}. oldun${seri > 1 ? `, ${seri} gün` : ''}` : seri ? `${seri} günlük seri` : SP.KURALLAR[g.kural].ad; $('btn-gun').classList.toggle('yeni', !bugun);
      const soy = store.get('soy', {}); $('soy-bilgi').textContent = soy.n ? `${soy.n + 1}. kuşak yola çıkıyor` : ''; // soy sürüyorsa bozmak istemezsin
      $('kupa-bilgi').textContent = K ? `${K.i + 1}. yarış bekliyor` : '5 harita, 5 yarış';
    };
    // Günün yarışı: bugünün haritası, kuralı ve varsa derecen
    $('btn-gun').onclick = () => {
      o.tik(); const g = SP.gun(), k = store.get('gun', {}), en = k.no === g.no && k.en, seri = k.seri && k.seri.son >= g.no - 1 ? k.seri.seri : 0, d = $('d-gun');
      d.innerHTML = `${KAPAT}<h2 id="gun-baslik">Günün yarışı</h2><p>${g.ad}. Bugün herkes aynı parkurda yarışıyor.</p>${esya([[SP.MAPS[g.harita].icon, SP.MAPS[g.harita].name, SP.MAPS[g.harita].desc, `--c:${SP.MAPS[g.harita].bolge[0][1].floor}`], ['takvim', SP.KURALLAR[g.kural].ad, SP.KURALLAR[g.kural].ne, '--c:#ffc93c']])}
        <p class="gun-durum">${en ? `Bugünkü en iyin: <b>${en.yer === 1 ? `${SP.time(en.sure)} ile birinci` : `${en.yer}. sıra`}</b>. Hayaletin yanında yüzecek.` : 'Bugün henüz koşmadın.'}${seri > 1 ? ` <b>${seri} gün üst üste.</b>` : seri === 1 && !en ? ' Dün koştun, seriyi bozma.' : ''}</p><div class="dugmeler"><button type="button" class="ana" data-is="gun">${en ? 'Yine dene' : 'Yarışa gir'}</button></div>`;
      d.showModal(); d.scrollTop = 0;
    };
    $('d-gun').addEventListener('click', (e) => { if (e.target.closest('[data-is=gun]')) { $('d-gun').close(); o.basla({ tur: 'gun' }); } });
    $('btn-kupa').onclick = () => { o.tik(); o.basla({ tur: 'kupa' }); };

    // ───── Nasıl oynanır ─────
    const esya = (L) => `<div class="esyalar">${L.map(([ic, ad, ne, stil]) => `<div><i style="${stil}">${SP.svg(ic, 25)}</i><span><b>${ad}</b>${ne}</span></div>`).join('')}</div>`;
    $('d-nasil').innerHTML = `${KAPAT}<h2 id="nasil-baslik">Nasıl oynanır?</h2><p>Asitten, mukustan ve akyuvarlardan geç, doğru tüpü seç, yumurtanın zarını herkesten önce del. Engeller her yarışta yeniden dizilir.</p>
      <h3>Telefonda</h3><p>Gaz kendiliğinden basılı. Parmağını ekranın herhangi bir yerine koyup sağa sola sürükle. Turbo için düğmeye bas, ikinci parmağınla dokun ya da yönlendiren parmağını yukarı fiskele. Ayarlardan ok düğmelerini ya da telefonu eğmeyi seçebilirsin.</p>
      <h3>Bilgisayarda</h3><dl class="tuslar"><dt>Gaz, fren</dt><dd><kbd>↑</kbd> <kbd>↓</kbd> veya <kbd>W</kbd> <kbd>S</kbd></dd><dt>Direksiyon</dt><dd><kbd>←</kbd> <kbd>→</kbd> veya <kbd>A</kbd> <kbd>D</kbd></dd><dt>Turbo</dt><dd><kbd>Boşluk</kbd> veya <kbd>X</kbd></dd><dt>Mola, ses</dt><dd><kbd>P</kbd> ve <kbd>M</kbd></dd></dl>
      <h3>Püf noktaları</h3><ul><li>Geri sayım biterken gaza ya da turboya basarsan roket gibi çıkarsın.</li><li>Turbo kısa sürer ve enerji harcar. Enerji kendiliğinden dolar, şimşekler hızlı doldurur.</li><li>Yolda soluklanan sürüye turboyla dal: savrulan her sperm enerji verir. Turbosuz dalarsan oyalanırsın.</li><li>Engelin dibinden sıyrılmak ve turboyla omuz atmak enerji verir. Çarpmadan üst üste yaparsan seri büyür, daha çok enerji gelir.</li><li>Yumurtaya değince hızlı hızlı bas; ilk giren kazanır.</li></ul>
      <h3>Güçler</h3><p style="margin-bottom:10px">Değdiğin an kendiliğinden çalışır.</p>${esya(Object.entries(SP.POWERS).map(([k, v]) => [k, v.name, v.desc, `--c:${v.color}`]))}
      <h3>Haritalar</h3>${esya(SP.MAP_IDS.map((m) => SP.MAPS[m]).map((m) => [m.icon, m.name, m.desc, `--c:${m.bolge[0][1].floor}`]))}
      <h3>Nasıl yarışırsan öyle biri olursun</h3>${esya(SP.GENE_IDS.map((g) => [g, SP.GENES[g].name, HUY_YOLU[g], `--c:#fff;--k:${SP.GENES[g].color}`]))}
      <p style="margin-top:10px">Hayatının iyi mi kötü mü geçeceği talihe kalmış.</p>`;
    M.nasil = () => { $('d-nasil').showModal(); $('d-nasil').scrollTop = 0; };

    // ───── Hayat albümü ─────
    $('btn-album').onclick = () => {
      o.tik(); const a = store.get('album', {}), k = store.get('rekor', {}), d = $('d-album');
      const rec = SP.MAP_IDS.map((m) => { const L = Object.entries(SP.DIFFS).filter(([x]) => k[rekorAdi(m, x)]).map(([x, v]) => `${v.name.toLocaleLowerCase('tr')} ${SP.time(k[rekorAdi(m, x)])}`); return L.length ? `<li><b>${SP.MAPS[m].name}:</b> ${L.join(', ')}</li>` : ''; }).join('');
      const kart = (l) => `<div${l.kotu ? ' class="kotu"' : ''}><b>${l.title}</b>${l.headline}<small>${a[l.id].n} kez yaşandı, son yaşayan ${esc(a[l.id].ad)}</small></div>`;
      const grup = (g) => {
        const all = SP.LIVES.filter((l) => (g === 'ozel' ? !SP.GENES[l.gene] : l.gene === g)), seen = all.filter((l) => a[l.id]), left = all.length - seen.length;
        return `<h3>${g === 'ozel' ? 'Özel hayatlar' : SP.GENES[g].name} <small>${seen.length}/${all.length}</small></h3><div class="albumler">${seen.map(kart).join('')}${left ? `<div class="kilit"><b>${left} hayat saklı</b>${HUY_YOLU[g]}</div>` : ''}</div>`;
      };
      const soy = store.get('soy', {}), ez = SP.ezeli(store.get('rakip', {})), soyDal = (soy.dal || []).map((s) => { const l = SP.LIVES.find((x) => x.id === s.id); return l && Object.assign({}, l, { name: s.ad, place: s.yer, chrom: s.chrom, color: s.color, acc: s.acc }); }).filter(Boolean);
      const dal = soyDal.map((l, i) => `<li>${SP.portrait(l)}<b>${soy.n - soyDal.length + i + 1}. kuşak</b>${l.title}</li>`).join('');
      const soyu = `<h3>Soyun${soy.en > 1 ? ` <small>en uzunu ${soy.en} kuşak</small>` : ''}</h3>${dal ? `<ol class="soy" tabindex="0">${dal}</ol>` : ''}${soyDal.length > 1 ? `<div class="dugmeler"><button type="button" id="btn-soy">${SP.svg('paylas', 22)}<span>Soyunu paylaş</span></button></div>` : ''}<p>İlk üçe girdikçe soyun bir kuşak uzar, giremezsen yenisi başlar.</p>`;
      d.innerHTML = `${KAPAT}<h2 id="album-baslik">Hayatlar</h2>${soyu}${rec ? `<h3>En hızlı galibiyetlerin</h3><ul class="rekorlar">${rec}</ul>` : ''}${ez ? `<h3>Ezeli rakibin</h3><p>${ez.ad}: sen ${ez.sen} kez önde bitirdin, o ${ez.o} kez.</p>` : ''}<h3>Bütün hayatlar <small>${SP.LIVES.filter((l) => a[l.id]).length}/${SP.LIVES.length}</small></h3><p>Hangisinin çıkacağı nasıl yarıştığına, dereceye ve biraz da talihe bağlı.</p>${[...SP.GENE_IDS, 'ozel'].map(grup).join('')}`;
      d.showModal(); d.scrollTop = 0; const dl = d.querySelector('.soy'); if (dl) dl.scrollLeft = 1e5; const sp = $('btn-soy'); if (sp) sp.onclick = () => { o.tik(); M.paylas({ tur: 'soy', ad: look.name, n: soy.n, dal: soyDal }); };
    };

    // ───── Görevler ─────
    const odulResmi = '<canvas width="88" height="88"></canvas>';
    function odulCiz(cv, g) { const c = cv.getContext('2d'); if (g.odul[0] === 'iz') SP.drawIz(c, g.odul[1], 44, 44, 25); else SP.drawSperm(c, { x: 49, y: 44, scale: 1.55, color: g.odul[0] === 'color' ? g.odul[1] : look.color, acc: g.odul[0] === 'acc' ? g.odul[1] : 'yok', t: 0.4 }); }
    M.odulCiz = odulCiz;
    $('btn-gorev').onclick = () => {
      o.tik(); const a = alinan(), d = $('d-gorev'), B = SP.birikenler(store.get), ora = (g) => (g.biriken && !a[g.id] ? g.say(B) : null), puan = (g) => (a[g.id] ? -1 : ora(g) ? ora(g)[0] / ora(g)[1] : 0), L = SP.GOREVLER.slice().sort((x, y) => puan(y) - puan(x)); // bitmeye en yakın olan üstte
      d.innerHTML = `${KAPAT}<h2 id="gorev-baslik">Görevler</h2><p>Her görev spermine yeni bir süs açar. Süsler hız vermez, sadece yakışır.</p><ul class="gorevler">${L.map((g) => `<li class="${a[g.id] ? 'tamamlandi' : ''}">${odulResmi}<span><b>${g.ad}</b>${g.ne}<small>${SP.odulAdi(g)}</small></span>${a[g.id] ? SP.svg('tik', 26) : ora(g) ? `<em style="--o:${Math.min(1, puan(g))}">${ora(g)[0]}/${ora(g)[1]}</em>` : ''}</li>`).join('')}</ul>`;
      d.querySelectorAll('canvas').forEach((cv, i) => odulCiz(cv, L[i])); d.showModal(); d.scrollTop = 0;
    };
    // Yeni açılan süsü takar
    M.tak = (g) => { look[g.odul[0]] = g.odul[1]; o.kaydet(); susler(); oku(); };

    // ───── Ayarlar ─────
    let kurulum = null; root.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); kurulum = e; });
    const KUMANDA = { surukle: 'Parmağını nereye koyarsan direksiyon orada.', dugme: 'Solda iki ok düğmesi.', eg: 'Telefonu sağa sola eğ, turbo için ekrana dokun.' };
    M.ayarlar = function () {
      const d = $('d-ayar'), dok = matchMedia('(any-pointer: coarse)').matches || document.body.classList.contains('dokun'), tam = document.fullscreenEnabled || document.webkitFullscreenEnabled;
      const kutu = (k, ad) => `<label class="kutu"><input type="checkbox" name="${k}"${look[k] ? ' checked' : ''}><span></span>${ad}</label>`;
      d.innerHTML = `${KAPAT}<h2 id="ayar-baslik">Ayarlar</h2><form>
        ${dok ? `<fieldset><legend>Direksiyon</legend>${secim('kumanda', [['surukle', 'Sürükle'], ['dugme', 'Düğme'], ['eg', 'Eğ']], look.kumanda)}<p id="kumanda-bilgi">${KUMANDA[look.kumanda]}</p></fieldset>
        <fieldset><legend>Hassasiyet</legend>${secim('hassas', [[0.75, 'Az'], [1, 'Orta'], [1.4, 'Çok']], look.hassas)}</fieldset>` : ''}
        <fieldset><legend>Görüntü</legend>${secim('kalite', [['oto', 'Kendi ayarlar'], ['hafif', 'Hafif'], ['tam', 'Tam']], look.kalite)}</fieldset>
        <div class="kutular">${kutu('ses', 'Ses')}${kutu('muzik', 'Müzik')}${dok && navigator.vibrate ? kutu('titre', 'Titreşim') : ''}${dok ? kutu('solak', 'Solak düzeni') : ''}</div></form>
        <div class="dugmeler">${kurulum ? '<button type="button" data-is="kur">Ana ekrana ekle</button>' : ''}${tam ? `<button type="button" data-is="ekran">${document.fullscreenElement || document.webkitFullscreenElement ? 'Tam ekrandan çık' : 'Tam ekran'}</button>` : ''}<button type="button" data-is="nasil">Nasıl oynanır?</button></div>`;
      d.showModal(); d.scrollTop = 0;
    };
    $('d-ayar').addEventListener('change', async (e) => {
      const t = e.target, k = t.name; if (!k) return; let v = t.type === 'checkbox' ? t.checked : k === 'hassas' ? +t.value : t.value;
      if (k === 'kumanda' && v === 'eg' && !(await o.girdi.egimAc())) { v = look.kumanda === 'eg' ? 'surukle' : look.kumanda; $('d-ayar').querySelector(`[name=kumanda][value=${v}]`).checked = true; $('kumanda-bilgi').textContent = gomulu ? 'Eğme bu sayfanın içinde çalışmıyor.' : 'Bu cihazda eğme algılanmadı ya da izin verilmedi.'; }
      else if (k === 'kumanda') $('kumanda-bilgi').textContent = KUMANDA[v];
      look[k] = v; o.kaydet(); o.degisti(k);
    });
    M.tamEkran = async function () {
      const E = document.documentElement; try { if (document.fullscreenElement || document.webkitFullscreenElement) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else { await (E.requestFullscreen || E.webkitRequestFullscreen).call(E, { navigationUI: 'hide' }); } } catch (e) { /* tarayıcı izin vermedi */ }
    };
    $('d-ayar').addEventListener('click', async (e) => {
      const b = e.target.closest('[data-is]'); if (!b) return; const ne = b.dataset.is;
      if (ne === 'nasil') M.nasil(); else if (ne === 'ekran') { await M.tamEkran(); $('d-ayar').close(); } else if (ne === 'kur' && kurulum) { kurulum.prompt(); kurulum = null; $('d-ayar').close(); }
    });
    $('btn-ayar').onclick = $('btn-ayar2').onclick = () => { o.tik(); M.ayarlar(); };

    // ───── Meydan okuma ─────
    const rakipBilgi = (k) => `<p class="rakip"><canvas width="88" height="88"></canvas><span><b>${esc(k.ad)}</b>${SP.MAPS[k.harita].name}, ${SP.DIFFS[k.diff].name.toLocaleLowerCase('tr')} rakipler${k.kural ? `, ${SP.KURALLAR[k.kural].ad.toLocaleLowerCase('tr')}` : ''}<br>${k.yer === 1 ? `${SP.time(k.sure)} ile kazandı` : `${k.yer}. oldu`}</span></p>`;
    let gelen = null;
    // k: açılan kod. Yoksa kod yapıştırma ekranı
    M.meydan = function (k) {
      const d = $('d-meydan'); gelen = k && !k.eski ? k : null;
      d.innerHTML = gelen ? `${KAPAT}<h2 id="meydan-baslik">${esc(SP.fill('{a:den} meydan okuma!', { a: gelen.ad }))}</h2>${rakipBilgi(gelen)}<p>Aynı parkur, aynı engeller. Hayaleti yanında yüzecek.</p><div class="dugmeler"><button type="button" class="ana" data-is="kabul">Kabul et</button></div>`
        : `${KAPAT}<h2 id="meydan-baslik">Meydan oku</h2>${k && k.eski ? '<p class="uyari">Bu kod oyunun eski bir sürümünden, parkuru artık yok. Arkadaşından yenisini iste.</p>' : ''}
        <h3>Yan yanaysanız</h3><p>Aynı ekranda iki kişi yarışın, ekran ikiye bölünür.</p><div class="dugmeler"><button type="button" class="ana" data-is="iki">İki kişi oyna</button></div>
        <h3>Uzaktaysa</h3><p>Bir yarış koş, bitince <b>Paylaş</b>’a bas. Arkadaşın aynı parkurda hayaletine karşı yarışır.</p><h3>Sana mesaj mı geldi?</h3><textarea id="kod" rows="3" placeholder="Gelen mesajı buraya yapıştır" aria-label="Meydan okuma mesajı"></textarea><p id="kod-bilgi" role="status"></p>
        <div class="dugmeler"><button type="button" data-is="ac">Mesajdaki yarışı aç</button></div>`;
      if (gelen) SP.drawSperm(d.querySelector('canvas').getContext('2d'), { x: 49, y: 44, scale: 1.55, color: gelen.color, acc: gelen.acc, t: 0.4 });
      if (!d.open) d.showModal(); d.scrollTop = 0;
    };
    $('btn-meydan').onclick = () => { o.tik(); M.meydan(); };
    $('d-meydan').addEventListener('click', (e) => {
      const b = e.target.closest('[data-is]'); if (!b) return; o.tik();
      if (b.dataset.is === 'iki') { $('d-meydan').close(); return M.iki(); }
      if (b.dataset.is === 'kabul') { $('d-meydan').close(); o.basla({ tur: 'meydan', k: gelen }); return; }
      const v = $('kod').value, k = SP.kodOku(v); if (k) M.meydan(k); else $('kod-bilgi').textContent = v.trim() ? 'Bu mesajda çalışan bir kod bulamadım. Mesajın tamamını yapıştır.' : 'Önce mesajı yapıştır.';
    });

    // ───── İki kişi yan yana ─────
    M.iki = function () {
      const d = $('d-iki'), S = store.get('iki', {}), dok = document.body.classList.contains('dokun'), yan = innerWidth >= innerHeight, renkler = SP.COLORS.filter((c) => c !== look.color && !SP.kilitli('color', c, alinan()));
      const p2 = { name: S.ad || 'Deniz', color: renkler.includes(S.renk) ? S.renk : renkler[0], acc: look.acc === 'gozluk' ? 'bandana' : 'gozluk', cls: look.cls }; // iki oyuncu aynı tarzda yüzer ki yarış adil olsun
      const tus = (n) => (dok ? `<p>${n ? (yan ? 'Ekranın sağ yarısı' : 'Ekranın üst yarısı') : yan ? 'Ekranın sol yarısı' : 'Ekranın alt yarısı'}</p>` : `<p>${SP.IKI_TUS[n].map((t, i) => `<span>${t.map((k) => `<kbd>${k}</kbd>`).join(' ')} ${['dön', 'fren', 'turbo'][i]}</span>`).join('')}</p>`);
      const kutu = (n, ad, icerik) => `<div class="oyuncu"><canvas width="88" height="88"></canvas><div><b>${ad}</b>${icerik}${tus(n)}</div></div>`;
      d.innerHTML = `${KAPAT}<h2 id="iki-baslik">İki kişi</h2><p>Gaz kendiliğinden basılı. ${dok ? 'Kendi yarında parmağını sürükle, düğmeyle turbo yap.' : 'Direksiyon ve turbo sizde.'}</p>
        ${kutu(0, esc(look.name), '')}${kutu(1, '<label for="ad2">İkinci oyuncu</label>', `<input id="ad2" maxlength="14" spellcheck="false" autocomplete="off" enterkeyhint="done"><div class="renkler">${renkler.map((c) => `<label title="${SP.RENK_AD[c]}"><input type="radio" name="renk2" value="${c}" aria-label="${SP.RENK_AD[c]}"${c === p2.color ? ' checked' : ''}><span style="--c:${c}"></span></label>`).join('')}</div>`)}
        <div class="dugmeler"><button type="button" class="ana" data-is="basla">Yarışa girin</button></div>`;
      $('ad2').value = p2.name; const ciz = () => d.querySelectorAll('canvas').forEach((cv, i) => { const x = cv.getContext('2d'); x.clearRect(0, 0, 88, 88); SP.drawSperm(x, { x: 49, y: 44, scale: 1.55, color: i ? p2.color : look.color, acc: i ? p2.acc : look.acc, t: 0.4 }); }); ciz();
      d.onchange = (e) => { if (e.target.name === 'renk2') { p2.color = e.target.value; ciz(); } };
      d.onclick = (e) => { if (!e.target.closest('[data-is=basla]')) return; p2.name = $('ad2').value.trim() || 'Deniz'; if (p2.name === look.name) p2.name += ' 2'; store.set('iki', Object.assign(store.get('iki', {}), { ad: p2.name, renk: p2.color })); o.tik(); d.close(); o.basla({ tur: 'iki', p2 }); };
      d.showModal(); d.scrollTop = 0; d.querySelector('.ana').focus({ preventScroll: true });
    };

    // ───── Paylaşma ─────
    let kartUrl = '';
    M.paylas = async function (p) {
      const d = $('d-paylas'), metin = SP.paylasMetni(p), web = !gomulu && navigator.share, iPar = matchMedia('(pointer: coarse)').matches;
      d.innerHTML = `${KAPAT}<h2 id="paylas-baslik">Paylaş</h2><div class="kart-resim"><p>Kart hazırlanıyor…</p></div><div class="dugmeler">${web ? '<button type="button" class="ana" data-is="gonder">Gönder</button>' : ''}<button type="button"${web ? '' : ' class="ana"'} data-is="kopyala">Mesajı kopyala</button>${gomulu ? '' : '<a class="dugme" data-is="indir" download="milyonda-bir.jpg" hidden>Resmi indir</a>'}</div>
        <p id="paylas-bilgi" role="status">${p.kod ? 'Mesajda yarışının kodu var: arkadaşın aynı parkurda hayaletine karşı yarışabilir.' : ''}</p><textarea id="paylas-metin" readonly rows="3" aria-label="Mesaj"></textarea>`;
      $('paylas-metin').value = metin; d.showModal(); d.scrollTop = 0; let dosya = null;
      const bilgi = (s) => { $('paylas-bilgi').textContent = s; };
      d.onclick = async (e) => {
        const b = e.target.closest('[data-is]'); if (!b) return;
        if (b.dataset.is === 'kopyala') { try { await navigator.clipboard.writeText(metin); bilgi('Kopyalandı. Arkadaşına yapıştır.'); } catch (err) { const t = $('paylas-metin'); t.focus(); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* eski yol da yok */ } bilgi(ok ? 'Kopyalandı. Arkadaşına yapıştır.' : 'Mesajı buradan seçip kopyala.'); } }
        else if (b.dataset.is === 'gonder') { const v = { text: metin }; if (dosya && navigator.canShare && navigator.canShare({ files: [dosya] })) v.files = [dosya]; try { await navigator.share(v); } catch (err) { if (err.name !== 'AbortError') bilgi('Gönderilemedi. Mesajı kopyalayıp yapıştırabilirsin.'); } }
      };
      try {
        const cv = await (p.tur === 'soy' ? SP.soyAfisi(p) : SP.hayatKarti(p)), blob = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', 0.9)), img = new Image(); dosya = new File([blob], 'milyonda-bir.jpg', { type: 'image/jpeg' });
        img.alt = p.hikaye ? `${p.hikaye.name}, ${p.hikaye.title}: ${p.hikaye.headline}` : metin; img.src = cv.toDataURL('image/jpeg', 0.9); const yer = d.querySelector('.kart-resim'); yer.textContent = ''; yer.append(img);
        const a = d.querySelector('[data-is=indir]'); if (a) { URL.revokeObjectURL(kartUrl); a.href = kartUrl = URL.createObjectURL(blob); a.hidden = false; } else if (iPar) bilgi('Resmi kaydetmek için üstüne basılı tut.');
      } catch (e) { d.querySelector('.kart-resim').innerHTML = '<p>Kart çizilemedi, mesajı yine de gönderebilirsin.</p>'; }
    };

    // ───── Bir hayatın tamamı ─────
    M.hayat = function (s) {
      const d = $('d-hayat'), g = SP.GENES[s.gene];
      d.innerHTML = `${KAPAT}<h2 id="hayat-baslik">${esc(s.name)}</h2><p class="meslek">${s.title}</p>${talih(s)}${g ? ` <span class="gen" style="--c:${g.color}">${SP.svg(s.gene, 17)}${g.name}</span>` : ''}
        <ol class="zaman">${s.line.map((e) => `<li><b>${e.age || 'Doğum'}</b><span>${esc(e.text)}</span></li>`).join('')}</ol><blockquote>“${s.quote}”</blockquote><p>${s.end}</p>
        <h3>Yarıştan kalanlar</h3><ul>${s.marks.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`;
      d.showModal(); d.scrollTop = 0;
    };
    document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target.closest('[data-kapat]') || (e.target === d && d.id !== 'd-dur')) d.close(); }));
    M.kur = kur; return M;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

// Oyunun akışı: menü → yarış → (kupada ara tablo) → doğum → hayat hikâyeleri. Göstergeler de burada.
{
  const SP = globalThis.SP, $ = (id) => document.getElementById(id), { esc, clamp } = SP, sound = SP.sound;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('mb-' + k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { if (v === null) localStorage.removeItem('mb-' + k); else localStorage.setItem('mb-' + k, JSON.stringify(v)); } catch (e) { /* gizli pencere: kaydetmeden oyna */ } },
  };
  const canvas = $('sahne'), birth = SP.BirthScene($('dogum-sahne')), spiker = SP.Announcer($('spiker'));
  let R = null; try { R = SP.Renderer(canvas); } catch (e) { /* WebGL yok: aşağıda menüde söylenir */ }
  const STEP = 1 / 60, nf = new Intl.NumberFormat('tr-TR'), tohum = () => (Math.random() * 2 ** 32) >>> 0;
  const ustte = (() => { try { return window.top === window; } catch (e) { return false; } })(); // başka sayfanın içinde değil
  let screen = 'menu', race = null, demo = null, acc = 0, last = 0, paused = false, endT = 0, yavasT = 0, birthT = 0, birthStage = -1, universe = 0;
  let mod = { tur: 'serbest' }, golge = null, izci = null, result = null, kayit = null, ready = false;

  // ───── Ayarlar ─────
  const look = Object.assign({ name: 'Umut', chrom: 'Y', cls: 'dengeli', color: SP.COLORS[0], acc: 'kep', iz: 'yok', diff: 'kolay', harita: 'surpriz', ses: true, muzik: true, titre: true, solak: false, kumanda: 'surukle', hassas: 1, kalite: 'oto' }, store.get('ayar', {}));
  for (const [k, L, d] of [['cls', SP.CLASSES, 'dengeli'], ['diff', SP.DIFFS, 'kolay'], ['acc', SP.ACCS, 'yok'], ['iz', SP.IZLER, 'yok'], ['color', SP.RENK_AD, SP.COLORS[0]], ['kumanda', { surukle: 1, dugme: 1, eg: 1 }, 'surukle'], ['kalite', { oto: 1, hafif: 1, tam: 1 }, 'oto']]) if (!(look[k] in L)) look[k] = d;
  if (!SP.MAPS[look.harita]) look.harita = 'surpriz';
  const kaydet = () => store.set('ayar', look);
  sound.on = look.ses; sound.muzik = look.muzik;
  // Sürpriz: son koşulandan başka bir harita
  const pickMap = () => { if (SP.MAPS[look.harita]) return look.harita; const son = store.get('harita', ''), L = SP.MAP_IDS.filter((m) => m !== son); return L[(Math.random() * L.length) | 0]; };
  const dokunmatik = () => document.body.classList.contains('dokun');
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('dokun');
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') document.body.classList.add('dokun'); }, { capture: true });

  const ikili = SP.Ikili($('gozler'), look);
  const girdi = SP.Girdi({ aktif: () => screen === 'yaris' && !paused, dokun: () => sound.init(), ayar: look });
  const menu = SP.Menu({ store, look, girdi, kaydet, basla, tik: () => { sound.init(); sound.fx('tik'); }, degisti });
  function degisti(k) {
    if (k === 'gorunus') {
      if (demo && (demo.player.color !== look.color || demo.player.acc !== look.acc)) { demo.player.color = look.color; demo.player.acc = look.acc; R.reskin(demo.player); }
      if (R) R.izKur(look.iz);
      if (demo && SP.MAPS[look.harita] && demo.harita !== look.harita) demo = null; // arkadaki tanıtım seçilen haritaya geçer
    } else if (k === 'ses') { sound.init(); sound.on = look.ses; soundButtons(); } else if (k === 'muzik') { sound.init(); sound.muzik = look.muzik; } else if (k === 'kalite') { if (R) R.kalite(look.kalite); } else if (k === 'titre') titre(40); else duzen();
  }
  function duzen() { for (const k of ['surukle', 'dugme', 'eg']) document.body.classList.toggle('k-' + k, look.kumanda === k); document.body.classList.toggle('solak', !!look.solak); }
  function soundButtons() { document.querySelectorAll('.ses-dugme').forEach((b) => { b.innerHTML = SP.svg(sound.on ? 'ses' : 'sessiz', 24); b.setAttribute('aria-pressed', sound.on); }); }
  function toggleSound() { sound.init(); look.ses = sound.on = !sound.on; kaydet(); soundButtons(); }
  function titre(p) { if (look.titre && dokunmatik() && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* desteklenmiyor */ } }

  // Yarışta ekran kararmasın
  let uyanik = null;
  async function uyanikTut(on) { try { if (on && !uyanik && navigator.wakeLock) { uyanik = await navigator.wakeLock.request('screen'); uyanik.addEventListener('release', () => { uyanik = null; }); } else if (!on && uyanik) { await uyanik.release(); } } catch (e) { uyanik = null; } }

  addEventListener('keydown', (e) => {
    if (screen === 'dogum' && !e.repeat && ['Space', 'Enter', 'Escape'].includes(e.code)) { e.preventDefault(); if (birthT > 0.7) showResults(); return; } // zarı delerken basılan son tuşlar doğumu atlamasın
    if ((screen === 'sonuc' || screen === 'ara') && e.code === 'Enter' && !e.repeat && !document.querySelector('dialog[open]') && !e.target.closest('button')) { e.preventDefault(); return $(screen).querySelector('.ana').click(); }
    if (screen !== 'yaris') return;
    if (e.code === 'KeyM' && !e.repeat) return toggleSound();
    if (paused || e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) { e.preventDefault(); return pause(true); }
    girdi.tusBas(e);
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ───── Yarış ─────
  // m: { tur: 'serbest' | 'gun' | 'kupa' | 'meydan', k? }
  function basla(m = { tur: 'serbest' }) {
    if (!R) return; mod = m; golge = null; let seed = tohum(), harita, diff = look.diff, kural = '';
    if (m.tur === 'gun') { const g = (m.gun = SP.gun()), k = store.get('gun', {}); ({ seed, harita, diff, kural } = g); if (k.no === g.no && k.en && k.en.iz) golge = Object.assign({}, k.en, { ad: 'En iyin' }); }
    else if (m.tur === 'meydan') { ({ seed, harita, diff, kural } = m.k); golge = m.k; }
    else if (m.tur === 'iki') { harita = m.harita || pickMap(); store.set('harita', harita); }
    else if (m.tur === 'kupa') { const K = (m.K = store.get('kupa', null) || SP.kupaKur(look.diff, tohum())); K.haritalar = K.haritalar.map((h) => (SP.MAPS[h] ? h : 'ask')); store.set('kupa', K); harita = K.haritalar[K.i]; diff = K.diff; seed = (K.seed + K.i * 7919) >>> 0; } // eski kupada kaldırılmış harita olabilir
    else { harita = m.harita || pickMap(); store.set('harita', harita); }
    race = SP.createRace({ seed, diff, harita, kural, player: { name: look.name, chrom: look.chrom, color: look.color, acc: look.acc, cls: look.cls }, player2: m.tur === 'iki' ? Object.assign({ chrom: 'X' }, m.p2) : null });
    girdi.iki = race.player2 ? ikili : null; if (girdi.iki) ikili.basla(race); $('hud').classList.toggle('iki', !!race.player2);
    acc = endT = yavasT = 0; universe = 0; result = kayit = null; demo = null; paused = false; izci = SP.Izci(); girdi.sifirla();
    if (look.kumanda === 'eg' && dokunmatik() && !race.player2) girdi.egimAc().then((ok) => { if (!ok) { look.kumanda = 'surukle'; duzen(); pop('Eğme yok, sürükle', '', '#ffffff'); } });
    const ez = golge || race.player2 ? null : SP.ezeli(store.get('rakip', {}));
    $('hud').classList.toggle('golgeli', !!golge); show('yaris'); R.beginRace(race, { golge, iz: look.iz, ezeli: ez && ez.id }); spiker.reset(); uyanikTut(true); gecmisAc();
    const quoters = SP.rng(race.seed).shuffle(race.racers.slice(1)); spiker.say(golge ? (m.tur === 'gun' ? 'Bugünkü en iyi hâlin yanında yüzüyor.' : SP.fill('{a:in} hayaleti hazır.', { a: golge.ad })) : ez ? `Ezeli rakibin ${ez.ad} yanında: sen ${ez.sen}, o ${ez.o}.` : `${quoters[0].nick}: “${quoters[0].line}”`, 1, 3.3);
    $('h-noktalar').innerHTML = race.racers.map((r) => `<i class="${r.oyuncu ? 'ben' : ez && ez.id === r.id ? 'ezeli' : ''}" style="--c:${r.color}"></i>`).join('') + (golge ? '<i class="golge"></i>' : '');
    Object.assign(hud, { zone: -1, rank: 0, farkT: 0, suru: store.get('supurdu', 0) < 2 }); $('pop').className = ''; $('h-fark').textContent = ''; afis(); $('h-tuslar').classList.remove('git'); $('orta').className = ''; $('orta').innerHTML = '';
    const T = race.track, L = T.map; $('h-bolgeler').innerHTML = T.zones.map((z, i) => `<i style="flex:${Math.min(z.x1, T.lay.eggX) - z.x0};background:${i === 4 ? '#ffc93c' : z.pal.wall}"></i>`).join('');
    afis(L.name, kural ? `${SP.KURALLAR[kural].ad}: ${SP.KURALLAR[kural].ne.toLocaleLowerCase('tr')}` : m.tur === 'kupa' ? `Kupa, ${m.K.i + 1}. yarış` : m.tur === 'meydan' ? `Rakibin ${m.k.ad}` : m.tur === 'iki' ? `${race.player.name} ve ${race.player2.name}` : L.desc, 9); sound.harita(L); sound.music(1);
    ogretBasla(); durgun = 0;
  }

  const hud = { zone: -1, rank: 0, afisT: 0, farkT: 0 };
  function afis(title, text, dur = 3.6) { const el = $('afis'); el.classList.toggle('acik', !!title); $('hud').classList.toggle('afisli', !!title); if (title) { el.firstElementChild.textContent = title; el.lastElementChild.textContent = text; hud.afisT = dur; } }
  // Kaptığın güç, omuz ve kıl payı: ekranın altında bir an parlar
  function pop(text, icon, color, no) { const el = race && race.player2 && no ? ikili.pop(no) : $('pop'), ad = el.id ? '' : 'g-pop '; el.innerHTML = (icon ? SP.svg(icon, 30) : '') + `<b>${text}</b>`; el.style.setProperty('--c', color); el.className = ad; void el.offsetWidth; el.className = ad + 'acik'; }
  function middle(text) { $('orta').innerHTML = text ? `<b>${text}</b>` : ''; }

  // ───── İlk yarışta öğretme: yaptıkça ilerler ─────
  let ogr = null;
  const OGRET = {
    yon: { surukle: 'Parmağını sürükle', dugme: 'Oklarla dön', eg: 'Telefonu yana eğ' },
    turbo: { surukle: 'Turboya bas!', dugme: 'Turboya bas!', eg: 'Ekrana dokun: turbo' },
  };
  function ogretYaz(k) { const el = $('ogret'); el.hidden = !k; if (k) { el.className = k; el.firstElementChild.innerHTML = SP.svg(k === 'yon' ? 'yon' : 'turbo', 40); el.lastElementChild.textContent = OGRET[k][look.kumanda]; } }
  function ogretBasla() { ogr = !race.player2 && !store.get('ogrendi', 0) && dokunmatik() ? { k: 'yon', t: 0, n: 0 } : null; ogretYaz(ogr && 'yon'); }
  // Klavyede gaza hiç basmayan yarışın başında durur kalır: tuşu göster
  let durgun = 0;
  function durdu(dt) {
    const p = race.player, vardi = durgun > 1.4; durgun = race.phase === 'yaris' && !race.over && !race.player2 && !dokunmatik() && !p.drill && p.speed < 60 ? durgun + dt : 0; if (durgun > 1.4 === vardi) return;
    $('orta').classList.toggle('dur', !vardi); $('h-tuslar').classList.toggle('git', vardi); middle(vardi ? '' : 'Yukarı oka basılı tut');
  }
  function ogret(dt) {
    if (!ogr || race.phase === 'geri') return; if (race.over) { ogr = null; return ogretYaz(null); } ogr.t += dt;
    if (ogr.k === 'yon') { if (Math.abs(girdi.yon) > 0.35) ogr.n += dt; if (ogr.n > 0.7 || ogr.t > 9) { ogr = { k: 'ara', t: 0, n: 0 }; ogretYaz(null); } }
    else if (ogr.k === 'ara') { if (ogr.t > 1.2 && race.player.energy > 25 && race.player.soluk <= 0) { ogr = { k: 'turbo', t: 0, n: 0 }; ogretYaz('turbo'); } }
    else if (race.player.boosting || ogr.t > 9) { ogr = null; ogretYaz(null); store.set('ogrendi', 1); }
  }

  function updateHud(dt) {
    const p = race.player;
    if (hud.rank !== p.rank) { const b = $('h-sira'); b.textContent = p.rank; b.classList.remove('zip'); void b.offsetWidth; b.classList.add('zip'); hud.rank = p.rank; }
    $('h-sure').textContent = SP.time(race.t); $('h-kalan').textContent = nf.format(SP.aliveAt(race.track, p.x));
    const e = (p.energy / p.maxEnergy).toFixed(3); $('hud').style.setProperty('--e', e); $('hud').classList.toggle('turboda', p.boosting || p.turbo > 0); $('hud').classList.toggle('nefes', p.soluk > 0 && !p.drill); $('h-hiz').textContent = Math.round(p.speed / 10);
    const dots = $('h-noktalar').children, EX = race.track.lay.eggX; race.racers.forEach((r, i) => { dots[i].style.left = clamp((r.drill || r.place === 1 ? EX : r.x) / EX, 0, 1) * 100 + '%'; });
    if (golge) {
      dots[race.racers.length].style.left = clamp(SP.hayaletAt(golge, race.t).x / EX, 0, 1) * 100 + '%';
      if ((hud.farkT -= dt) <= 0 && race.phase === 'yaris' && !p.drill && !race.over && p.x > 300) { hud.farkT = 0.25; const f = SP.hayaletFark(golge, p.x, race.t), el = $('h-fark'); el.textContent = `${f > 0 ? '+' : '−'}${Math.abs(f).toFixed(1).replace('.', ',')}`; el.className = f > 0 ? 'geride' : 'onde'; }
    }
    if (race.player2) ikili.goster(race);
    if (hud.suru && race.t > 1.5 && race.track.suru.some((b) => b.x > p.x + 500 && b.x < p.x + 900)) { hud.suru = false; spiker.say('Önde yorgun bir sürü! Turboyla dal, savrulsunlar.', 4, 3); }
    const z = SP.zoneAt(race.track, race.player2 ? Math.max(p.x, race.player2.x) : p.x);
    if (race.phase === 'yaris' && z !== hud.zone && !p.place) { hud.zone = z; afis(race.track.zones[z].name, race.track.zones[z].tip); sound.music(z + 1); }
    if (hud.afisT > 0 && (hud.afisT -= dt) <= 0) afis();
    const drilling = !!p.drill && !race.over && !race.player2; if (drilling !== $('orta').classList.contains('del')) { $('orta').classList.toggle('del', drilling); middle(drilling ? (dokunmatik() ? 'Hızlı hızlı dokun!' : 'Boşluğa hızlı hızlı bas!') : ''); if (drilling) { afis(); if (ogr) { ogr = null; ogretYaz(null); } } }
    if (drilling) $('h-del').firstElementChild.style.width = clamp(p.progress, 0, 1) * 100 + '%';
    const q = race.player2; sound.motor(race.over || race.phase !== 'yaris' ? 0 : clamp((q ? Math.max(p.speed, q.speed) : p.speed) / 760, 0.02, 1), p.boosting || p.turbo > 0 || !!(q && (q.boosting || q.turbo > 0)));
  }

  const SFX = { savustur: 'kalkan', patla: 'pat', eri: 'pat', carpma: 'carpma', omuz: 'omuz', yakala: 'yakala', vurus: 'vurus', yapis: 'yapis', roket: 'turbo', erken: 'yapis', asit: 'pat', antikor: 'pat', serit: 'serit', tosla: 'tosla', havalan: 'havalan', in: 'in', gayzer: 'gayzer', sikis: 'sikis', girdap: 'girdap', soluk: 'soluk' };
  const TITRE = { carpma: 28, yapis: 35, sikis: [40, 30, 40], girdap: [30, 25, 30, 25, 30], yakala: [50, 30, 50], vurus: 45, asit: 30, antikor: 20, gayzer: 40, top: 35, roket: 60, kilpayi: 10, serit: 12, tosla: 12, savustur: 20, in: 14 };
  const POP = { sikis: ['Sıkıştın!', '#ffb3a0'], girdap: ['Girdap yuttu!', '#c9b8ff'], yakala: ['Yakalandın!', '#ffffff'], roket: ['Roket çıkış!', '#ffc93c'] };
  function onEvent(e) {
    const me = !!(e.r && e.r.oyuncu), benden = !!(e.by && e.by.oyuncu), no = e.r ? e.r.oyuncu : 0; R.fx(e, race); spiker.event(e, race);
    if (e.type === 'say') { middle(e.n); sound.fx('say'); } else if (e.type === 'basla') { middle('Yüz!'); sound.fx('basla'); setTimeout(() => { $('h-tuslar').classList.add('git'); ikili.tusGizle(); }, store.get('ogrendi', 0) && !race.player2 ? 0 : 5000); setTimeout(() => { if (!$('orta').classList.contains('del')) middle(''); }, 800); }
    else if (e.type === 'topla' && me) { if (e.kind === 'atp') sound.fx('atp'); } else if (e.type === 'dolle') sound.fx('dolle'); else if (e.type === 'dalgaUyari') { if (SP.dalgaDuyulur(race)) sound.fx('uyari'); }
    else if (e.type === 'dalga' && me) sound.fx({ nezle: 'hapsu', ask: 'gumgum' }[race.harita] || 'dalga'); else if (e.type === 'top') { if (me) sound.fx(race.track.map.top.id); } else if (e.type === 'guc' && me) { sound.fx({ turbo: 'turbo', kalkan: 'kalkan', enzim: 'at' }[e.kind]); titre(18); pop(SP.POWERS[e.kind].name, e.kind, SP.POWERS[e.kind].color, no); }
    else if (e.type === 'supur' && me) { sound.fx('supur', e.n); titre(9); if (e.n > 1) pop(`Savur ×${e.n}`, '', e.n > 4 ? '#ffc93c' : '#ffffff', no); if (e.n === 5) store.set('supurdu', store.get('supurdu', 0) + 1); }
    else if (e.type === 'kilpayi' && me) { sound.fx('kilpayi', e.n); pop(e.n > 1 ? `Kıl payı ×${e.n}` : 'Kıl payı!', '', e.n > 2 ? '#ffc93c' : '#aef6ff', no); }
    else if (SFX[e.type] && (me || benden)) sound.fx(e.type === 'yakala' && race.track.map.gul ? 'opucuk' : SFX[e.type]);
    if (me && TITRE[e.type]) titre(TITRE[e.type]); if (me && POP[e.type]) { const [yazi, renk] = e.type === 'yakala' && race.track.map.gul ? ['Sarıldı!', '#ff9ccb'] : POP[e.type]; pop(yazi, '', renk, no); }
    if (e.type === 'omuz' && benden) { titre(35); pop(e.n > 1 ? `Omuz ×${e.n}` : 'Omuz!', '', e.n > 2 ? '#ffc93c' : '#ffffff', e.by.oyuncu); }
    if (e.type === 'dolle' && race.player2) { yavasT = 1; titre(90); const [a, b] = [race.player, race.player2].sort((x, y) => x.rank - y.rank); afis(`${a.name} önde!`, `${a.rank}. ${a.name}, ${b.rank}. ${b.name}`, 5); }
    else if (e.type === 'dolle') { const p = race.player; yavasT = 1; titre(me ? [60, 50, 60, 50, 160] : 90); afis(me ? 'Kazandın!' : 'Zar kapandı!', me ? 'Yumurta senin' : p.place ? `${p.place}. oldun` : `${p.rank}. kaldın`, 5); $('h-fark').textContent = ''; }
  }

  let wasBoost = false;
  function raceFrame(dt) {
    const hiz = yavasT > 0 ? 0.35 : 1, gt = paused ? 0 : dt * hiz; // zar kapandığı an yavaş çekim
    if (!paused) {
      yavasT = Math.max(0, yavasT - dt); acc += gt;
      while (acc >= STEP) {
        acc -= STEP; const [input, input2] = race.player2 ? ikili.oku(race, STEP) : [girdi.oku(race, STEP)]; if ((race.player.drill && input.taps) || (input2 && race.player2.drill && input2.taps)) { sound.fx('del'); titre(8); }
        SP.onceki(race); SP.stepRace(race, input, STEP, input2); izci.adim(race); for (const e of race.events) onEvent(e); race.events.length = 0;
      }
      const yuk = race.player.boosting || !!(race.player2 && race.player2.boosting); if (yuk && !wasBoost) { sound.fx('boost'); titre(16); } wasBoost = yuk;
      spiker.tick(dt); updateHud(dt); ogret(dt); durdu(dt);
      if (race.over && (endT += dt) > 3) return bitti();
    }
    R.drawRace(race, gt, acc / STEP);
  }
  // Menünün arkasında senin sperminin koştuğu tanıtım turu
  function menuFrame(dt) {
    if (!demo || demo.player.place || demo.over) { demo = SP.createRace({ seed: tohum(), diff: 'normal', harita: pickMap(), auto: true, countdown: 0.05, player: { name: look.name, color: look.color, acc: look.acc, cls: 'dengeli' } }); R.beginRace(demo, { labels: false, iz: look.iz }); acc = 0; }
    if (document.querySelector('dialog[open]')) return;
    for (acc += dt; acc >= STEP; acc -= STEP) { SP.stepRace(demo, { ang: 0 }, STEP); demo.events.length = 0; }
    R.drawMenu(demo, dt, menuYer);
  }
  // Sperm, panelden arta kalan boşluğun ortasında dursun: [x, y] kayması, ekranın oranı olarak
  let menuYer = [0, 0.25], kare = 0;
  const olc = () => {
    const k = $('kurulum').getBoundingClientRect(), W = innerWidth, H = innerHeight;
    if (k.width < W * 0.75) { const sol = k.left, sag = W - k.right; menuYer = [clamp(0.5 - (sag > sol ? k.right + sag / 2 : sol / 2) / W, -0.34, 0.36), H < 500 ? -0.1 : 0]; } // panel yanda
    else menuYer = [0, clamp(0.5 - ((k.top + $('menu').querySelector('header').getBoundingClientRect().bottom) / 2) / H, 0.05, 0.4)];
  };
  function pause(on) {
    if (screen !== 'yaris' || race.over || on === paused) return; paused = on; girdi.birak(); sound.pause(on); $('btn-bastan').hidden = mod.tur === 'kupa';
    if (on) { if (!$('d-dur').open) $('d-dur').showModal(); } else { $('d-dur').close(); last = performance.now(); uyanikTut(true); } // ekran kilidi arka planda düşmüş olabilir
  }

  // ───── Yarış bitince: kayıtlar ─────
  function bitti() {
    if (race.player2) return bittiIki();
    const p = race.player, yer = p.place || p.rank; uyanikTut(false); sound.motor(0);
    kayit = { tur: mod.tur, harita: race.harita, diff: race.diff, kural: race.kural, seed: race.seed, sure: race.t, yer, ad: look.name, color: look.color, acc: look.acc, iz: izci.iz.slice() }; kayit.yeni = [];
    const iyi = golge && SP.dahaIyi(kayit, golge); if (golge) kayit.rakip = { ad: golge.ad, gecti: iyi };
    if (yer === 1) { const k = store.get('rekor', {}), ad = SP.rekorAdi(race.harita, race.diff); if (!k[ad] || race.t < k[ad]) { kayit.rekor = !!k[ad]; k[ad] = +race.t.toFixed(2); store.set('rekor', k); } }
    const ust = yer === 1 && mod.tur === 'serbest' && race.diff !== 'zor' ? store.get('ust', 0) + 1 : 0; if (mod.tur === 'serbest') store.set('ust', ust); kayit.kolayGeldi = ust >= 2; // üst üste kazanana zoru, üst üste geride kalana kolayı öner
    const alt = mod.tur === 'serbest' && yer > 5 && race.diff !== 'kolay' ? store.get('alt', 0) + 1 : 0; if (mod.tur === 'serbest') store.set('alt', alt); kayit.zorGeldi = alt >= 2;
    const rk = SP.rakipIsle(store.get('rakip', {}), race), ez = SP.ezeli(rk); store.set('rakip', rk); if (ez && Math.abs(race.racers.find((r) => r.id === ez.id).rank - p.rank) === 1) kayit.ezeli = ez;
    if (yer <= 3) { const m = store.get('ilk3', {}); m[race.harita] = 1; store.set('ilk3', m); }
    kayit.az = SP.azKaldi(race); let gunSeri = 0;
    const top = store.get('toplam', {}); for (const k of ['supur', 'surf']) top[k] = (top[k] || 0) + p.stats[k]; top.yaris = (top.yaris || 0) + 1; top.galip = yer === 1 ? (top.galip || 0) + 1 : 0; store.set('toplam', top);
    if (mod.tur === 'gun') {
      const k = store.get('gun', {}), no = mod.gun.no; k.seri = SP.gunSerisi(k.seri, no); gunSeri = k.seri.seri; kayit.gun = mod.gun; kayit.seri = gunSeri;
      if (k.no !== no) { k.no = no; k.en = null; } if (SP.dahaIyi(kayit, k.en)) { kayit.enIyi = !!k.en; k.en = { sure: +race.t.toFixed(2), yer, color: look.color, acc: look.acc, iz: kayit.iz }; } store.set('gun', k);
    }
    let kupa = 0;
    if (mod.tur === 'kupa') {
      const K = SP.kupaIsle(mod.K, race), son = K.i >= K.haritalar.length; if (son) { SP.kupaBitir(K, race); kupa = p.rank; kayit.yer = kupa; store.set('kupa', null); } else store.set('kupa', K);
      if (!son) { gorevler({ yer, gunSeri, kupa }); return araEkran(K); }
    }
    const soy = store.get('soy', null), son = soy && soy.dal[soy.dal.length - 1], L = son && SP.LIVES.find((l) => l.id === son.id); kayit.ata = L ? { title: L.title, headline: L.headline, chrom: son.chrom } : null;
    result = SP.writeStories(race, 0, kayit.ata, gordu()); saveAlbum(result); const ben = result.stories.find((s) => s.me); kayit.soy = SP.soyIsle(soy, { yer: kayit.yer, id: ben.id, ad: look.name, chrom: look.chrom, color: look.color, acc: look.acc }); kayit.soy.rekor = !!soy && kayit.soy.en > Math.max(2, soy.en); store.set('soy', { dal: kayit.soy.dal, n: kayit.soy.n, en: kayit.soy.en }); gorevler({ yer, gunSeri, kupa }); birthT = 0; birthStage = -1; show('dogum'); sound.music(0);
  }
  // Yan yana yarış: rekor ve görev sayılmaz, aranızdaki skor tutulur
  function bittiIki() {
    uyanikTut(false); sound.motor(0); const [a, b] = [race.player, race.player2].sort((x, y) => x.rank - y.rank), S = store.get('iki', {}), eski = S.kim === race.player.name + '/' + race.player2.name ? S.skor : [0, 0]; eski[a.oyuncu - 1]++;
    store.set('iki', Object.assign(S, { kim: race.player.name + '/' + race.player2.name, skor: eski }));
    kayit = { tur: 'iki', harita: race.harita, diff: race.diff, seed: race.seed, sure: race.t, yer: a.rank, yeni: [], skor: eski, once: a, geride: b };
    result = SP.writeStories(race, 0, null, gordu()); saveAlbum(result); birthT = 0; birthStage = -1; show('dogum'); sound.music(0);
  }
  function gorevler({ yer, gunSeri, kupa }) {
    const a = store.get('gorev', {}), p = race.player, o = { r: p, s: p.stats, race, yer, gunSeri, meydan: mod.tur === 'meydan' && kayit.rakip.gecti, kupa }; for (const [k, v] of Object.entries(SP.birikenler(store.get))) if (k !== 'gunSeri') o[k] = v; kayit.yeni = SP.gorevBak(o, a); store.set('gorev', a); if (!kupa) kayit.yakin = SP.gorevYakin(o, a);
  }
  // Açılan süsler: dokununca hemen takılır
  const yeniler = () => { const Y = kayit.yeni; return Y.length ? `<div class="yeniler">${Y.map((g, i) => `<button type="button" data-is="tak" data-no="${i}" aria-label="${SP.odulAdi(g)}, tak"><canvas width="88" height="88"></canvas></button>`).join('')}<p><b>${Y.length === 1 ? `${SP.odulAdi(Y[0])} açıldı!` : `${Y.length} yeni süs açıldı!`}</b><span>Takmak için dokun</span></p></div>` : kayit.yakin ? `<div class="yeniler yakin"><canvas width="88" height="88"></canvas><p><b>${kayit.yakin.g.ad} <em>${kayit.yakin.n}/${kayit.yakin.hedef}</em></b><span>${kayit.yakin.g.ne}</span></p></div>` : ''; };
  function yeniCiz(el) { el.querySelectorAll('.yeniler canvas').forEach((cv, i) => menu.odulCiz(cv, kayit.yeni.length ? kayit.yeni[i] : kayit.yakin.g)); if (kayit.yeni.length) sound.fx('odul'); }
  function takTikla(b) { const g = kayit.yeni[+b.dataset.no]; menu.tak(g); b.classList.add('takili'); b.parentElement.querySelector('span').textContent = `${SP.odulAdi(g)} takıldı`; }

  // Kupada iki yarış arası puan tablosu
  function araEkran(K) {
    show('ara'); sound.music(0); const sira = SP.kupaSira(K, race), m = SP.MAPS[K.haritalar[K.i]];
    $('ara').innerHTML = `<header><h1 tabindex="-1">Kupa, ${K.i}. yarış bitti</h1></header><ol class="puanlar">${sira.map((r, i) => `<li class="${r.isPlayer ? 'ben' : ''}" style="--c:${r.color};--i:${i}"><b>${i + 1}</b><i></i><span>${esc(r.name)}</span><em>+${K.son[r.id]}</em><strong>${K.puan[r.id]}</strong></li>`).join('')}</ol>${yeniler()}
      <div class="dugmeler"><button type="button" class="ana" data-is="sirada">Sırada ${m.name}</button><button type="button" data-is="menu">Menü</button></div>`;
    yeniCiz($('ara')); $('ara').querySelector('h1').focus({ preventScroll: true });
  }
  $('ara').addEventListener('click', (e) => { const b = e.target.closest('[data-is]'); if (!b) return; sound.init(); sound.fx('tik'); if (b.dataset.is === 'sirada') basla({ tur: 'kupa' }); else if (b.dataset.is === 'tak') takTikla(b); else show('menu'); });

  // ───── Doğum ve sonuç ─────
  function birthFrame(dt) {
    birthT += dt; const s = Math.floor(birthT / SP.BIRTH_STAGE), top = result.stories;
    if (s !== birthStage) { birthStage = s; if (s > 0 && s < 5) sound.fx('bolun'); if (s === 5) sound.fx('dogum'); $('dogum-yazi').textContent = s < 5 ? 'Dokuz ay geçiyor…' : `Önce ${top[0].name} doğdu, sonra ötekiler`; }
    birth.draw(birthT, dt, top); if (birthT > 4.2) showResults();
  }
  // Görülen hayat ve cümleler sayılır, hikâyeler önce görülmemişlerden seçilir
  const iz = (t) => { let h = 7; for (let i = 0; i < t.length; i++) h = (Math.imul(h, 31) + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const gordu = () => { const g = store.get('gordu', {}); return (t) => g[iz(t)] || 0; };
  function saveAlbum(res) {
    const g = store.get('gordu', {}); for (const t of res.izler) g[iz(t)] = (g[iz(t)] || 0) + 1; store.set('gordu', g);
    const a = store.get('album', {}); res.fresh = new Set();
    for (const s of res.stories) { if (!a[s.id]) res.fresh.add(s.id); const old = a[s.id] || { n: 0 }; a[s.id] = { n: old.n + 1, ad: s.name, yer: s.rank }; }
    store.set('album', a);
  }

  // Sonuç ekranı kısa: ilk üç ve sen, ne oldunuz. Hayatın tamamı isteyene ayrı pencerede.
  const card = (s, i) => `<article class="kart k${s.place}${s.me ? ' ben' : ''}"><div class="foto">${SP.portrait(s)}<span class="no">${s.rank}</span>${result.fresh.has(s.id) ? '<span class="ilk">Yeni</span>' : ''}</div>
      <div class="yazi"><h2>${esc(s.name)}${s.me ? ` <small>${kayit.tur === 'iki' ? `${s.oyuncu}. oyuncu` : 'sen'}</small>` : ''} ${SP.talihRozeti(s)}</h2><p class="meslek">${s.title}</p><p class="olay">${s.headline}</p><button type="button" data-is="hayat" data-no="${i}">Hayatını oku</button></div></article>`;
  function basliklar() {
    if (kayit.tur === 'iki') return [esc(SP.fill('{a}, {b:i} geçti!', { a: kayit.once.name, b: kayit.geride.name })), `Aranızdaki skor: ${esc(race.player.name)} ${kayit.skor[0]}, ${esc(race.player2.name)} ${kayit.skor[1]}`];
    const S = kayit.soy, ez = kayit.ezeli, soy = S.n > 1 ? `soyun ${S.n}. kuşakta${S.rekor ? ', yeni rekor' : ''}` : S.bitti > 1 ? `soyun ${S.bitti}. kuşakta bitti` : '', buyuk = (s) => s[0].toLocaleUpperCase('tr') + s.slice(1);
    const n = esc(race.player.name), k = kayit, sure = SP.time(k.sure), derece = k.yer === 1 ? `${n} kazandı!` : k.yer <= 3 ? `${n} ${k.yer}. oldu!` : `${n} ${k.yer}. kaldı`;
    if (k.tur === 'kupa') return [k.yer === 1 ? `${n} kupayı aldı!` : `Kupada ${k.yer}. oldun`, `Beş yarışta ${mod.K.puan[race.player.id]} puan`];
    if (k.tur === 'meydan') return [esc(SP.fill(k.rakip.gecti ? '{a:i} geçtin!' : '{a} önde kaldı', { a: k.rakip.ad })), k.yer === 1 ? `${sure} ile kazandın` : `${k.yer}. oldun`];
    if (k.tur === 'gun') return [derece, `Günün yarışı${k.yer === 1 ? `, ${sure}` : ''}${k.enIyi ? ', bugünkü en iyin' : ''}${k.seri > 1 ? `, ${k.seri} gün üst üste` : ''}`];
    return [derece, k.yer === 1 ? `${sure}${k.rekor ? ', bu haritadaki en hızlı galibiyetin' : k.kolayGeldi ? `, sıra ${k.diff === 'kolay' ? 'normal' : 'zor'} rakiplerde` : k.az ? `, ${esc(k.az)}` : soy ? `, ${soy}` : ''}` : k.zorGeldi ? `İstersen ${k.diff === 'zor' ? 'normal' : 'kolay'} rakiplerle ısın` : k.az ? esc(k.az) : soy ? buyuk(soy) : ez ? `Ezeli rakibin ${ez.ad}: sen ${ez.sen}, o ${ez.o}` : 'Peki sonra ne oldular?'];
  }
  function renderResults(ilk) {
    const [title, note] = basliklar(), son = { serbest: 'Tekrar yarış', gun: 'Yine dene', meydan: 'Rövanş', kupa: 'Yeni kupa', iki: 'Rövanş' }[kayit.tur];
    $('sonuc').innerHTML = `<header><h1 tabindex="-1">${title}</h1><p>${universe ? `${universe + 1}. paralel evren` : note}</p></header>${ilk ? yeniler() : ''}<div class="kartlar n${result.stories.length}">${result.stories.map(card).join('')}</div>
      <div class="dugmeler"><button type="button" class="ana" data-is="tekrar">${son}</button><button type="button" data-is="paylas">${SP.svg('paylas', 22)}<span>Paylaş</span></button><button type="button" data-is="evren" aria-label="Başka evrende ne olurlardı?">${SP.svg('evren', 22)}<span>Başka evren</span></button><button type="button" data-is="menu">${SP.svg('ev', 22)}<span>Menü</span></button></div>`;
    if (ilk) yeniCiz($('sonuc'));
  }
  function showResults() { if (screen !== 'dogum') return; show('sonuc'); renderResults(true); scrollTo(0, 0); $('sonuc').querySelector('h1').focus({ preventScroll: true }); }
  $('sonuc').addEventListener('click', (e) => {
    const b = e.target.closest('[data-is]'); if (!b) return; sound.init(); sound.fx('tik'); const what = b.dataset.is;
    if (what === 'tekrar') basla(mod.tur === 'meydan' ? { tur: 'meydan', k: mod.k } : mod.tur === 'iki' ? { tur: 'iki', p2: mod.p2 } : { tur: mod.tur }); else if (what === 'menu') show('menu');
    else if (what === 'evren') { universe++; const keep = result; result = SP.writeStories(race, universe, kayit.ata, gordu()); result.fresh = keep.fresh; renderResults(); scrollTo({ top: 0 }); }
    else if (what === 'hayat') menu.hayat(result.stories[+b.dataset.no]); else if (what === 'tak') takTikla(b);
    else if (what === 'paylas') menu.paylas(Object.assign({}, kayit, { hikaye: result.stories.find((s) => s.me), kod: kayit.tur === 'kupa' || kayit.tur === 'iki' ? '' : SP.kodYaz(kayit) }));
  });

  // ───── Düğmeler, geri tuşu, odak ─────
  $('d-dur').addEventListener('cancel', (e) => { e.preventDefault(); pause(false); });
  $('btn-devam').onclick = () => pause(false);
  $('btn-bastan').onclick = () => { pause(false); basla(mod); };
  $('btn-menu').onclick = () => { pause(false); show('menu'); };
  $('btn-dur').innerHTML = SP.svg('dur', 22); $('btn-dur').onclick = () => pause(true); $('dogum').onclick = () => { if (birthT > 0.7) showResults(); };
  document.querySelectorAll('.ses-dugme').forEach((b) => b.addEventListener('click', (e) => { toggleSound(); e.currentTarget.blur(); }));
  $('btn-basla').onclick = () => { sound.init(); basla(); }; // form gönderimi değil: korumalı çerçevede (sandbox) gönderim yasak
  $('kurulum').addEventListener('submit', (e) => e.preventDefault());
  $('ad').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  // Telefon arka planda görüntü belleğini silebilir: mola ver, geri gelmezse sayfayı yenile (dakikada en çok bir)
  let kayip = false, bekci = 0;
  const bekle = () => { clearTimeout(bekci); if (kayip && !document.hidden) bekci = setTimeout(() => { if (Date.now() - store.get('yenile', 0) > 6e4) { store.set('yenile', Date.now()); location.reload(); } }, 4000); };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); kayip = true; pause(true); bekle(); });
  canvas.addEventListener('webglcontextrestored', () => { kayip = false; clearTimeout(bekci); });
  document.addEventListener('visibilitychange', bekle);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(true); sound.pause(true); } else if (!paused) sound.pause(false); });
  addEventListener('blur', () => { girdi.birak(); if (!dokunmatik()) pause(true); }); // bilgisayarda başka pencereye geçince yarış beklesin
  // iPhone sesi ancak parmak kalkınca açar, o yüzden üçü de dinlenir
  for (const t of ['pointerdown', 'pointerup', 'touchend']) addEventListener(t, () => { sound.init(); if (screen === 'menu') sound.music(0); }, { capture: true, passive: true });
  // Telefonun geri tuşu: yarışta mola, öteki ekranlarda bir geri
  let gecmis = false;
  function gecmisAc() { if (!ustte || gecmis) return; try { history.pushState({ mb: 1 }, ''); gecmis = true; } catch (e) { /* izin yok */ } }
  addEventListener('popstate', () => {
    if (!gecmis) return; gecmis = false; const d = [...document.querySelectorAll('dialog[open]')].pop();
    if (screen === 'yaris' && !race.over && !paused) { pause(true); gecmisAc(); } else if (d && d.id !== 'd-dur') { d.close(); gecmisAc(); } else if (screen !== 'menu') { if (paused) pause(false); show('menu'); }
  });

  function show(s) {
    screen = s; for (const [id, k] of [['menu', 'menu'], ['hud', 'yaris'], ['dogum', 'dogum'], ['ara', 'ara'], ['sonuc', 'sonuc']]) $(id).hidden = s !== k; canvas.hidden = s !== 'menu' && s !== 'yaris';
    document.body.classList.toggle('yarista', s === 'yaris' || s === 'dogum'); if (document.activeElement && s === 'yaris') document.activeElement.blur();
    if (s === 'menu') { demo = null; golge = null; uyanikTut(false); menu.bolum('ana'); menu.yenile(); sound.harita(); sound.motor(0); sound.music(0); scrollTo(0, 0); } if (R && !canvas.hidden) R.resize();
  }
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (R && (screen === 'yaris' || screen === 'menu') && !document.hidden) R.pace(dt * 1000); // çizimden önce: çözünürlük değişince tuval silinir
    if (screen === 'yaris') raceFrame(dt); else if (screen === 'dogum') birthFrame(dt); else if (screen === 'menu' && R && ready) { if (++kare % 15 === 1) olc(); menuFrame(dt); }
  }
  SP.oyun = { get race() { return race; }, get screen() { return screen; }, get R() { return R; }, get kayit() { return kayit; }, iz: () => izci.adim(race), startRace: basla, pause, look };

  // Bağlantıdaki meydan okuma kodu
  function baglanti() { const h = location.hash; if (h.length < 30) return; const k = SP.kodOku(h.replace(/^#d=/, '')); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* dosyadan açıldı */ } if (screen !== 'menu') return; menu.meydan(k || { eski: true }); }
  addEventListener('hashchange', baglanti);
  const fonts = document.fonts ? document.fonts.load('400 40px "Rammetto One"', 'Aşğİı') : Promise.resolve(); // isim etiketleri yazı tipi yüklenince çizilsin
  Promise.race([fonts, new Promise((ok) => setTimeout(ok, 1500))]).catch(() => {}).then(() => { ready = true; });
  duzen(); menu.kur(); soundButtons(); show('menu');
  if (R) { R.kalite(look.kalite, dokunmatik() && (navigator.hardwareConcurrency || 8) <= 4 ? 1 : 0); baglanti(); }
  else { $('btn-basla').disabled = true; $('btn-basla').insertAdjacentHTML('beforebegin', '<p class="uyari">Oyun 3B çizim (WebGL) istiyor ama bu tarayıcıda kapalı görünüyor. Başka bir tarayıcıda dene.</p>'); }
  if (ustte && /^https?:$/.test(location.protocol) && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  requestAnimationFrame(frame);
}

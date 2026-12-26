// İki kişilik yarış: aynı ekranda iki oyuncunun tuşları, parmakları ve göstergeleri.
// Yan ekranda sol yarı birinci, sağ yarı ikinci oyuncunun; dik ekranda alt yarı birincinin, üst yarı ikincinin.
// Gaz kendiliğindendir: çoğu klavye aynı anda üç dörtten fazla tuşu göremez.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const { clamp } = SP;
  const TUS = {
    KeyA: [0, 'sol'], KeyD: [0, 'sag'], KeyS: [0, 'fren'], KeyW: [0, 'gaz'], Space: [0, 'turbo'],
    ArrowLeft: [1, 'sol'], ArrowRight: [1, 'sag'], ArrowDown: [1, 'fren'], ArrowUp: [1, 'gaz'], Enter: [1, 'turbo'], NumpadEnter: [1, 'turbo'], Numpad0: [1, 'turbo'],
  };
  SP.IKI_TUS = [[['A', 'D'], ['S'], ['Boşluk']], [['←', '→'], ['↓'], ['Enter']]]; // dön, fren, turbo

  // el: göstergelerin konduğu kutu, ayar: { hassas }
  SP.Ikili = function (el, ayar) {
    el.innerHTML = [0, 1].map((n) => `<div class="goz g${n + 1}"><div class="g-alt"><b class="g-sira"></b><p><span class="g-ad"></span><i class="g-enerji"><i></i></i></p></div><div class="g-pop"></div><div class="g-del"><b></b><i><i></i></i></div><p class="g-tus"><span>${SP.IKI_TUS[n][0].map((t) => `<kbd>${t}</kbd>`).join('')}Dön</span><span><kbd>${SP.IKI_TUS[n][1]}</kbd>Fren</span><span><kbd>${SP.IKI_TUS[n][2]}</kbd>Turbo</span></p><div class="g-yon"><b></b></div><button type="button" class="g-turbo" tabindex="-1"><span>Turbo</span></button></div>`).join('');
    const P = [...el.children].map((k) => ({ k, bul: (s) => k.querySelector(s), tus: new Set(), taps: 0, steer: 0, id: null, tid: null, dugme: false, x0: 0, y0: 0, xf: 0, yf: 0, t0: 0, parmak: 0, fiske: 0, sira: 0 }));
    const erim = () => 44 / (ayar.hassas || 1), I = {};

    // ── Tuşlar ──
    I.tus = (e) => { const t = TUS[e.code]; if (!t) return false; e.preventDefault(); if (e.repeat) return true; document.body.classList.remove('dokun'); const p = P[t[0]]; p.tus.add(t[1]); if (t[1] === 'turbo' || t[1] === 'gaz') p.taps++; return true; };
    addEventListener('keyup', (e) => { const t = TUS[e.code]; if (t) P[t[0]].tus.delete(t[1]); });

    // ── Parmaklar ── Yarıya basan parmak o oyuncunun direksiyonu, ikinci parmağı turbosu
    const yarim = (e) => P[(innerWidth >= innerHeight ? e.clientX < innerWidth / 2 : e.clientY > innerHeight / 2) ? 0 : 1];
    const topuz = (p) => { const y = p.bul('.g-yon'), r = p.k.getBoundingClientRect(); y.classList.toggle('bas', p.id !== null); y.style.left = `${p.x0 - r.left}px`; y.style.top = `${p.y0 - r.top}px`; y.style.setProperty('--s', p.parmak); };
    I.bas = (e) => {
      if (e.pointerType === 'mouse') return; const p = yarim(e); p.taps++;
      if (p.id === null) { Object.assign(p, { id: e.pointerId, x0: e.clientX, y0: e.clientY, xf: e.clientX, yf: e.clientY, t0: e.timeStamp, parmak: 0 }); topuz(p); } else if (p.tid === null) p.tid = e.pointerId;
    };
    addEventListener('pointermove', (e) => {
      const p = P.find((q) => q.id === e.pointerId); if (!p) return; const R = erim(), x = e.clientX, y = e.clientY; let d = x - p.x0; if (Math.abs(d) > R) { p.x0 = x - Math.sign(d) * R; d = Math.sign(d) * R; }
      p.parmak = Math.abs(d) < R * 0.07 ? 0 : d / R; if (e.timeStamp - p.t0 > 220) { p.xf = x; p.yf = y; p.t0 = e.timeStamp; } else if (p.yf - y > 44 && p.yf - y > Math.abs(x - p.xf) * 1.3 && !p.fiske) { p.fiske = SP.TURBO; p.taps++; } topuz(p);
    });
    const kalk = (e) => { for (const p of P) { if (p.id === e.pointerId) { p.id = null; p.parmak = 0; topuz(p); } if (p.tid === e.pointerId) p.tid = null; } };
    addEventListener('pointerup', kalk); addEventListener('pointercancel', kalk);
    for (const p of P) {
      const b = p.bul('.g-turbo'), son = () => { p.dugme = false; b.classList.remove('bas'); };
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); p.dugme = true; p.taps++; b.classList.add('bas'); try { b.setPointerCapture(e.pointerId); } catch (err) { /* önemli değil */ } }); b.addEventListener('pointerup', son); b.addEventListener('pointercancel', son);
    }

    I.birak = () => { for (const p of P) { p.tus.clear(); p.id = p.tid = null; p.parmak = p.fiske = 0; p.dugme = false; p.bul('.g-turbo').classList.remove('bas'); topuz(p); } };
    // İki oyuncunun bu adımdaki girdisi: [birinci, ikinci]
    I.oku = (race, dt) => P.map((p, i) => {
      const r = i ? race.player2 : race.player; if (p.fiske > 0) { p.fiske = Math.max(0, p.fiske - dt); if (r.soluk > 0 || r.energy < 1) p.fiske = 0; }
      const t = p.tus, boost = t.has('turbo') || p.dugme || p.tid !== null || p.fiske > 0, brake = t.has('fren'), want = clamp((t.has('sag') ? 1 : 0) - (t.has('sol') ? 1 : 0) + p.parmak, -1, 1);
      const hiz = (p.id !== null ? 14 : want === 0 || want * p.steer < 0 ? 9 : 5.5) * dt; p.steer += clamp(want - p.steer, -hiz, hiz);
      const o = { ang: p.steer * (r.x > race.track.lay.arena ? 1.1 : 0.78), gas: !brake, launch: t.has('gaz') || boost, brake, boost, taps: p.taps }; p.taps = 0; return o;
    });

    // ── Göstergeler ──
    I.basla = (race) => {
      I.birak(); [race.player, race.player2].forEach((r, i) => { const p = P[i]; p.taps = p.steer = p.sira = 0; p.k.style.setProperty('--c', r.color); p.bul('.g-ad').textContent = r.name; p.bul('.g-pop').className = 'g-pop'; p.bul('.g-pop').innerHTML = ''; p.bul('.g-tus').classList.remove('git'); p.k.classList.remove('del'); });
    };
    I.tusGizle = () => P.forEach((p) => p.bul('.g-tus').classList.add('git'));
    I.pop = (no) => P[no - 1].bul('.g-pop');
    I.goster = (race) => [race.player, race.player2].forEach((r, i) => {
      const p = P[i], k = p.k; if (p.sira !== r.rank) { const b = p.bul('.g-sira'); b.textContent = p.sira = r.rank; b.classList.remove('zip'); void b.offsetWidth; b.classList.add('zip'); }
      k.style.setProperty('--e', (r.energy / r.maxEnergy).toFixed(3)); k.classList.toggle('turboda', r.boosting || r.turbo > 0); k.classList.toggle('nefes', r.soluk > 0 && !r.drill);
      const del = !!r.drill && !race.over; if (del !== k.classList.contains('del')) { k.classList.toggle('del', del); p.bul('.g-del b').textContent = document.body.classList.contains('dokun') ? 'Hızlı hızlı dokun!' : `${i ? 'Enter' : 'Boşluk'}, hızlı hızlı!`; } if (del) p.bul('.g-del i i').style.width = clamp(r.progress, 0, 1) * 100 + '%';
    });
    return I;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

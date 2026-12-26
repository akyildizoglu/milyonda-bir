// Girdi: klavye, dokunmatik (sürükle, ok düğmeleri) ve telefonu eğme.
// Dokunmatikte gaz kendiliğinden basılıdır. Parmak ekranın neresine konursa direksiyon orada başlar;
// ikinci parmak nereye basarsa bassın turbodur; tek elle oynarken yukarı fiske de turbo yapar.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const { clamp } = SP, $ = (id) => document.getElementById(id);
  const TUS = { ArrowUp: 'gaz', KeyW: 'gaz', ArrowDown: 'fren', KeyS: 'fren', ArrowLeft: 'sol', KeyA: 'sol', ArrowRight: 'sag', KeyD: 'sag', Space: 'turbo', KeyZ: 'turbo', KeyX: 'turbo', KeyK: 'turbo' };

  // aktif(): yarış sürüyor mu; dokun(): ilk dokunuşta ses gibi izin isteyen işler; ayar: { kumanda, hassas }
  SP.Girdi = function ({ aktif, dokun, ayar }) {
    const keys = new Set(), alan = $('t-alan'), topuz = $('t-yon'), G = { taps: 0, yon: 0 };
    const S = { id: null, x0: 0, y0: 0, t0: 0, steer: 0, fiske: 0 }, T = { id: null }, bas = { turbo: false, fren: false, sol: false, sag: false };
    let steer = 0, egim = 0, egimVar = false, dinliyor = false;
    const dokunmatik = () => document.body.classList.contains('dokun');
    const erim = () => 48 / (ayar.hassas || 1); // tam dönüş için kaç piksel

    // ── Klavye ──
    G.tusBas = (e) => { if (G.iki) return G.iki.tus(e); const k = TUS[e.code]; if (!k) return false; e.preventDefault(); if (e.repeat) return true; document.body.classList.remove('dokun'); keys.add(k); if (k === 'turbo' || k === 'gaz') G.taps++; return true; };
    addEventListener('keyup', (e) => { if (TUS[e.code]) keys.delete(TUS[e.code]); });

    // ── Sürükleyerek yönlendirme ──
    function ciz() { topuz.classList.toggle('bas', S.id !== null); topuz.style.setProperty('--s', S.steer); if (S.id !== null) { topuz.style.left = `${S.x0}px`; topuz.style.top = `${S.y0}px`; } else topuz.style.left = topuz.style.top = ''; }
    function surukle(x, y, t) {
      const R = erim(); let d = x - S.x0; if (Math.abs(d) > R) { S.x0 = x - Math.sign(d) * R; d = Math.sign(d) * R; } // topuz parmağı izler: ters yöne dönüş hemen başlar
      const k = Math.abs(d) / R; S.steer = k < 0.07 ? 0 : Math.sign(d) * ((k - 0.07) / 0.93) ** 1.12;
      if (t - S.t0 > 220) { S.yf = y; S.xf = x; S.t0 = t; } else if (S.yf - y > 44 && S.yf - y > Math.abs(x - S.xf) * 1.3 && !S.fiske) { S.fiske = SP.TURBO; G.taps++; }
      ciz();
    }
    alan.addEventListener('pointerdown', (e) => {
      if (G.iki) { e.preventDefault(); dokun(); return G.iki.bas(e); }
      e.preventDefault(); dokun(); G.taps++; try { alan.setPointerCapture(e.pointerId); } catch (err) { /* önemli değil */ }
      if (e.pointerType === 'mouse') return;
      if (S.id === null && ayar.kumanda === 'surukle') { Object.assign(S, { id: e.pointerId, x0: e.clientX, y0: e.clientY, xf: e.clientX, yf: e.clientY, t0: e.timeStamp, steer: 0 }); ciz(); }
      else if (T.id === null) { T.id = e.pointerId; $('t-turbo').classList.add('bas'); }
    });
    alan.addEventListener('pointermove', (e) => { if (e.pointerId === S.id) surukle(e.clientX, e.clientY, e.timeStamp); });
    const birak = (e) => { if (e.pointerId === S.id) { S.id = null; S.steer = 0; ciz(); } else if (e.pointerId === T.id) { T.id = null; if (!bas.turbo) $('t-turbo').classList.remove('bas'); } };
    alan.addEventListener('pointerup', birak); alan.addEventListener('pointercancel', birak);

    // ── Düğmeler ──
    for (const k in bas) {
      const b = $('t-' + k), son = () => { bas[k] = false; b.classList.remove('bas'); };
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); dokun(); bas[k] = true; G.taps++; b.classList.add('bas'); try { b.setPointerCapture(e.pointerId); } catch (err) { /* önemli değil */ } });
      b.addEventListener('pointerup', son); b.addEventListener('pointercancel', son);
    }
    // Kenardan geri kaydırma ve sayfa esnemesi direksiyonu bozmasın
    for (const t of ['touchstart', 'touchmove']) $('hud').addEventListener(t, (e) => { if (aktif() && e.cancelable && !e.target.closest('.simge')) e.preventDefault(); }, { passive: false });
    $('hud').addEventListener('contextmenu', (e) => e.preventDefault());

    // ── Eğerek yönlendirme ──
    function egildi(e) {
      if (e.beta === null || e.gamma === null) return; egimVar = true;
      const D = Math.PI / 180, a = (root.screen && screen.orientation ? screen.orientation.angle : root.orientation || 0), b = Math.sin(e.beta * D), g = Math.sin(e.gamma * D) * Math.cos(e.beta * D), v = a === 90 ? b : a === 270 || a === -90 ? -b : a === 180 ? -g : g;
      const q = Math.asin(clamp(v, -1, 1)) / D, k = clamp((Math.abs(q) - 1.5) / (20 / (ayar.hassas || 1)), 0, 1); egim = Math.sign(q) * k;
    }
    // Algılayıcıyı açar; yoksa ya da izin verilmezse false döner. Dokunma olayının içinden çağrılmalı (iOS izni)
    G.egimAc = async function () {
      const O = root.DeviceOrientationEvent; if (!O) return false;
      try { if (O.requestPermission && (await O.requestPermission()) !== 'granted') return false; } catch (e) { return false; }
      if (!dinliyor) { dinliyor = true; addEventListener('deviceorientation', egildi); }
      for (let i = 0; i < 12 && !egimVar; i++) await new Promise((ok) => setTimeout(ok, 80));
      return egimVar;
    };

    G.iki = null; // iki kişilik yarışta js/ikili.js girdiyi devralır
    G.birak = function () { if (G.iki) G.iki.birak(); keys.clear(); S.id = T.id = null; S.steer = S.fiske = 0; for (const k in bas) bas[k] = false; document.querySelectorAll('#hud .t').forEach((b) => b.classList.remove('bas')); ciz(); };
    G.sifirla = () => { G.birak(); steer = 0; G.taps = 0; };
    G.oku = function (race, dt) {
      const p = race.player, dok = dokunmatik(); if (S.fiske > 0) { S.fiske = Math.max(0, S.fiske - dt); if (p.soluk > 0 || p.energy < 1) S.fiske = 0; }
      const boost = keys.has('turbo') || bas.turbo || T.id !== null || S.fiske > 0, brake = keys.has('fren') || bas.fren;
      const want = clamp((keys.has('sag') || bas.sag ? 1 : 0) - (keys.has('sol') || bas.sol ? 1 : 0) + S.steer + (dok && ayar.kumanda === 'eg' ? egim : 0), -1, 1), ince = S.id !== null || (dok && ayar.kumanda === 'eg');
      const rate = (ince ? 14 : want === 0 || want * steer < 0 ? 9 : 5.5) * dt; steer += clamp(want - steer, -rate, rate); // tuşta yumuşatılır, parmakta neredeyse birebir
      const o = { ang: steer * (p.x > race.track.lay.arena ? 1.1 : 0.78), gas: keys.has('gaz') || (dok && !brake), launch: keys.has('gaz') || boost, brake, boost, taps: G.taps }; G.yon = steer; G.taps = 0; return o;
    };
    return G;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

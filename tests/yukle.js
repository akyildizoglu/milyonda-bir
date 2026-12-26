// Oyunun mantık dosyalarını tarayıcı olmadan yükler.
const path = require('node:path');
for (const f of ['util', 'turkce', 'veri', 'haritalar', 'parkur', 'sim', 'kayit', 'meslekler', 'meslekler2', 'meslekler3', 'olaylar', 'olaylar2', 'hikaye', 'spiker']) require(path.join(__dirname, '..', 'js', f + '.js'));
const SP = globalThis.SP;
const player = (over) => Object.assign({ name: 'Umut', cls: 'dengeli', color: '#12b5a6', acc: 'yok', chrom: 'Y' }, over);
function run(opt, control) {
  const race = SP.createRace(Object.assign({ player: player(opt.player) }, opt, { player: player(opt.player) }));
  const seen = {};
  for (let i = 0; i < 60 * 200 && !race.over; i++) {
    SP.stepRace(race, control ? control(race, i) : { ang: 0, gas: true }, 1 / 60);
    for (const e of race.events) seen[e.type] = (seen[e.type] || 0) + 1;
    race.events.length = 0;
  }
  return { race, seen };
}
const ENGEL = ['bubbles', 'clouds', 'gates', 'cells', 'antibodies', 'toplar', 'gayzer', 'sutunlar', 'girdaplar', 'suru'];
// Düz yolda tek başına giden oyuncu; rakipler start çizgisinde bekler
function solo(input, sec, prep) {
  const race = SP.createRace({ seed: 2, player: { name: 'A' }, countdown: 0.05 });
  const p = race.player; p.y = 0; p.x = 400;
  for (const r of race.racers) if (r !== p) r.ai.late = 999;
  for (const k of [...ENGEL, 'pickups', 'pads', 'ramps', 'currents']) race.track[k] = []; // sadece kumanda ölçülsün
  if (prep) prep(p, race);
  for (let i = 0; i < 60 * sec; i++) { SP.stepRace(race, typeof input === 'function' ? input(p, i, race) : input, 1 / 60); race.events.length = 0; }
  return p;
}
const kapiKoy = (kind, x = 900) => ({ kind, x, gap: 0, gh: 92, open: 0, it: 0, pay: kind === 'kapak' ? 30 : 8, kal: kind === 'kapak' ? 30 : 9, amp: 0, sp: 1, ph: 0, holes: [], seed: 1 });
const sutunKoy = (x, y) => ({ x, y0: y, y, r: 28, amp: 0, sp: 0, ph: 0 });
module.exports = { SP, run, player, ENGEL, solo, kapiKoy, sutunKoy };

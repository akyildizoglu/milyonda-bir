// Özel adlara gelen Türkçe ekler: Umut'un, Defne'ye, Kübra'dan, Osman'la...
// Oyuncu istediği adı yazabildiği için ekler ünlü uyumuna göre hesaplanır.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const VOWELS = 'aeıioöuüâîû';
  const HARD = 'fstkçşhp';
  const ONES = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];

  // Kalın ünlüyle bitse de ince ek alan adlar (ince l): Kemal'i, Hilal'e.
  const SOFT = new Set(['kemal', 'cemal', 'celal', 'bilal', 'hilal', 'iclal', 'meral', 'nihal', 'zuhal', 'ikbal', 'resul']);

  // Sonu rakamla biten adlar okunuşuna göre ek alır (Umut2'nin).
  function spoken(name) {
    const m = name.match(/(\d+)$/);
    if (!m) return name.toLocaleLowerCase('tr');
    const d = m[1];
    if (!d.endsWith('0') || d === '0') return ONES[+d.slice(-1)];
    if (d.endsWith('000')) return 'bin';
    if (d.endsWith('00')) return 'yüz';
    return TENS[+d.slice(-2, -1)];
  }

  SP.ek = function (name, kind) {
    const word = spoken(name).replace(/[^a-zçğıöşüâîû]/g, '');
    const last = word.slice(-1) || 'e';
    const vowel = [...word].reverse().find((ch) => VOWELS.includes(ch)) || 'e';
    const back = 'aıouâû'.includes(vowel) && !SOFT.has(word);
    const round = 'oöuüû'.includes(vowel);
    const endsVowel = VOWELS.includes(last);
    const A = back ? 'a' : 'e';
    const I = back ? (round ? 'u' : 'ı') : (round ? 'ü' : 'i');
    const D = HARD.includes(last) ? 't' : 'd';
    const suffix = {
      in: (endsVowel ? 'n' : '') + I + 'n',
      i: (endsVowel ? 'y' : '') + I,
      e: (endsVowel ? 'y' : '') + A,
      de: D + A,
      den: D + A + 'n',
      le: (endsVowel ? 'y' : '') + 'l' + A,
    }[kind];
    if (suffix === undefined) throw new Error('Bilinmeyen ek: ' + kind);
    return `${name}’${suffix}`;
  };

  // "{ad:in} kuyruğu" gibi şablonları doldurur.
  SP.fill = (tpl, vars) => tpl.replace(/\{(\w+)(?::(\w+))?\}/g, (all, key, kind) => {
    if (!(key in vars)) return all;
    return kind ? SP.ek(String(vars[key]), kind) : String(vars[key]);
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);

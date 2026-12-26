const test = require('node:test');
const assert = require('node:assert');
const { SP } = require('./yukle.js');

test('özel ad ekleri ünlü uyumuna uyar', () => {
  const cases = [
    ['Umut', 'in', 'Umut’un'], ['Umut', 'e', 'Umut’a'], ['Umut', 'den', 'Umut’tan'], ['Umut', 'le', 'Umut’la'],
    ['Defne', 'in', 'Defne’nin'], ['Defne', 'e', 'Defne’ye'], ['Defne', 'i', 'Defne’yi'], ['Defne', 'le', 'Defne’yle'],
    ['Kübra', 'den', 'Kübra’dan'], ['Tuncay', 'in', 'Tuncay’ın'], ['Osman', 'de', 'Osman’da'], ['Kemal', 'i', 'Kemal’i'],
    ['Gül', 'in', 'Gül’ün'], ['Işık', 'den', 'Işık’tan'], ['İPEK', 'e', 'İPEK’e'], ['Umut2', 'in', 'Umut2’nin'],
    ['Ali40', 'den', 'Ali40’tan'], ['Blk', 'in', 'Blk’in'], ['Can100', 'e', 'Can100’e'],
  ];
  const wrong = cases.filter(([n, k, want]) => SP.ek(n, k) !== want).map(([n, k, want]) => `${SP.ek(n, k)} ≠ ${want}`);
  assert.deepStrictEqual(wrong, []);
});

test('şablon doldurma', () => {
  assert.equal(SP.fill('{a:in} ve {b:e}', { a: 'Feride', b: 'Tayfun' }), 'Feride’nin ve Tayfun’a');
});

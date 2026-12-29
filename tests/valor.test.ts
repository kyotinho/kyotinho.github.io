import { test } from 'node:test';
import assert from 'node:assert/strict';
import { valorPerpetuo } from '../src/lib/valor.ts';

const perto = (a: number, b: number, folga = 1) => assert.ok(Math.abs(a - b) < folga, `${a} não é ${b}`);

test('Aurora: R$ 1 milhão, 17,5% exigidos e 5% de crescimento dão R$ 8 milhões', () => {
  perto(valorPerpetuo({ lucro: 1e6, retorno: 0.175, crescimento: 0.05 }), 8e6);
});

test('crescer menos ou exigir mais derruba o valor', () => {
  perto(valorPerpetuo({ lucro: 1e6, retorno: 0.175, crescimento: 0.03 }), 6_896_552);
  perto(valorPerpetuo({ lucro: 1e6, retorno: 0.2, crescimento: 0.05 }), 6_666_667);
});

test('a fórmula é a soma dos lucros futuros trazidos para hoje', () => {
  let soma = 0;
  for (let ano = 1; ano <= 400; ano++) soma += (1e6 * 1.05 ** (ano - 1)) / 1.175 ** ano;
  perto(soma, valorPerpetuo({ lucro: 1e6, retorno: 0.175, crescimento: 0.05 }));
});

test('se o crescimento alcança o retorno exigido, a conta não tem resposta', () => {
  assert.equal(valorPerpetuo({ lucro: 1e6, retorno: 0.1, crescimento: 0.1 }), Infinity);
  assert.equal(valorPerpetuo({ lucro: 1e6, retorno: 0.1, crescimento: 0.12 }), Infinity);
});

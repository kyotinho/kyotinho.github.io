import { test } from 'node:test';
import assert from 'node:assert/strict';
import { depoisDaOferta } from '../src/lib/diluicao.ts';

// Padaria Aurora: vale R$ 8 milhões, tem 1 milhão de ações e levanta R$ 2 milhões.
const aurora = { valor: 8e6, acoes: 1e6, levantado: 2e6 };
const perto = (a: number, b: number, folga = 0.005) => assert.ok(Math.abs(a - b) < folga, `${a} não é ${b}`);

test('pelo valor justo, a fatia cai e o dinheiro da dona fica igual', () => {
  const r = depoisDaOferta({ ...aurora, preco: 8 });
  assert.equal(r.novas, 250_000);
  assert.equal(r.fatia, 0.8);
  assert.equal(r.porAcao, 8);
  assert.equal(r.parte, 8e6);
  assert.equal(r.diferenca, 0);
});

test('abaixo do valor, a dona perde', () => {
  const r = depoisDaOferta({ ...aurora, preco: 6.4 });
  assert.equal(r.novas, 312_500);
  perto(r.porAcao, 7.62);
  perto(r.diferenca / 1e6, -0.381);
});

test('acima do valor, a dona ganha', () => {
  const r = depoisDaOferta({ ...aurora, preco: 10 });
  assert.equal(r.novas, 200_000);
  perto(r.porAcao, 8.33);
  perto(r.diferenca / 1e6, 0.333);
});

test('dona e novos sócios somam a empresa inteira, com o caixa novo', () => {
  for (const preco of [4, 6.4, 8, 11.3, 14]) {
    const r = depoisDaOferta({ ...aurora, preco });
    perto(r.parte + r.novas * r.porAcao, 10e6, 1);
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estacaoDe } from '../src/lib/estacoes.ts';

const d = (a: number, m: number, dia: number) => new Date(a, m - 1, dia, 12);

test('natal vai de 1º a 31 de dezembro', () => {
  assert.equal(estacaoDe(d(2026, 12, 1)), 'natal');
  assert.equal(estacaoDe(d(2026, 12, 31)), 'natal');
});

test('ano-novo vai de 1º a 6 de janeiro', () => {
  assert.equal(estacaoDe(d(2027, 1, 1)), 'anonovo');
  assert.equal(estacaoDe(d(2027, 1, 6)), 'anonovo');
  assert.equal(estacaoDe(d(2027, 1, 7)), null);
});

test('fora da época não há estação', () => {
  assert.equal(estacaoDe(d(2026, 11, 30)), null);
  assert.equal(estacaoDe(d(2027, 1, 7)), null);
  assert.equal(estacaoDe(d(2026, 3, 15)), null);
});

test('?estacao= força ou desliga; valor desconhecido é ignorado', () => {
  assert.equal(estacaoDe(d(2026, 3, 15), 'natal'), 'natal');
  assert.equal(estacaoDe(d(2026, 12, 20), 'nenhuma'), null);
  assert.equal(estacaoDe(d(2026, 12, 20), 'carnaval'), 'natal');
  assert.equal(estacaoDe(d(2026, 3, 15), null), null);
  assert.equal(estacaoDe(d(2026, 3, 15), 'anonovo'), 'anonovo');
  assert.equal(estacaoDe(d(2027, 1, 2), 'natal'), 'natal');
});

test('serializável para o script inline do <head>', () => {
  const copia = new Function('return ' + estacaoDe.toString())();
  assert.equal(copia(d(2026, 12, 25), null), 'natal');
  assert.equal(copia(d(2026, 3, 15), 'natal'), 'natal');
  assert.equal(copia(d(2026, 3, 15), null), null);
  assert.equal(copia(d(2027, 1, 3), null), 'anonovo');
});

test('páscoa: domingo de ramos até a segunda depois', () => {
  assert.equal(estacaoDe(new Date(2027, 2, 20)), null);
  assert.equal(estacaoDe(new Date(2027, 2, 21)), 'pascoa');
  assert.equal(estacaoDe(new Date(2027, 2, 28)), 'pascoa');
  assert.equal(estacaoDe(new Date(2027, 2, 29, 23, 59)), 'pascoa');
  assert.equal(estacaoDe(new Date(2027, 2, 30)), null);
});

test('páscoa em outros anos (gregoriana)', () => {
  for (const [a, m, d] of [[2026, 3, 5], [2028, 3, 16], [2029, 2, 31], [2030, 3, 21], [2038, 3, 25], [2285, 2, 22]])
    assert.equal(estacaoDe(new Date(a, m, d)), 'pascoa', `${a}-${m + 1}-${d}`);
});

test('?estacao=pascoa força', () => assert.equal(estacaoDe(new Date(2027, 6, 1), 'pascoa'), 'pascoa'));

test('cópia serializada acha a páscoa', () => {
  const f = new Function(`return (${estacaoDe.toString()})`)();
  assert.equal(f(new Date(2027, 2, 25)), 'pascoa');
});

test('1º de abril, só no dia', () => {
  assert.equal(estacaoDe(new Date(2027, 3, 1)), 'abril');
  assert.equal(estacaoDe(new Date(2027, 3, 2)), null);
  assert.equal(estacaoDe(new Date(2027, 2, 31)), null);
});

test('2029: 1º de abril vence a Páscoa só no dia', () => {
  assert.equal(estacaoDe(new Date(2029, 3, 1)), 'abril');
  assert.equal(estacaoDe(new Date(2029, 2, 31)), 'pascoa');
  assert.equal(estacaoDe(new Date(2029, 3, 2)), 'pascoa');
});

test('?estacao=abril força', () => assert.equal(estacaoDe(new Date(2027, 6, 1), 'abril'), 'abril'));

test('halloween: outubro inteiro', () => {
  assert.equal(estacaoDe(new Date(2027, 9, 1)), 'halloween');
  assert.equal(estacaoDe(new Date(2027, 9, 15)), 'halloween');
  assert.equal(estacaoDe(new Date(2027, 9, 31, 23, 59)), 'halloween');
  assert.equal(estacaoDe(new Date(2027, 8, 30)), null);
  assert.equal(estacaoDe(new Date(2027, 10, 1)), null);
  assert.equal(estacaoDe(new Date(2027, 6, 1), 'halloween'), 'halloween');
});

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
  assert.equal(estacaoDe(d(2026, 12, 20), 'pascoa'), 'natal');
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

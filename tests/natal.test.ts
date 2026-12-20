import { test } from 'node:test';
import assert from 'node:assert/strict';
import { svgLuzes } from '../src/lib/natal.ts';

const conta = (s: string, sub: string) => s.split(sub).length - 1;

test('svgLuzes: uma lâmpada a cada 32px a partir de 16', () => {
  assert.equal(conta(svgLuzes(320), 'class="lampada"'), 10);
  assert.equal(conta(svgLuzes(64), 'class="lampada"'), 2);
});

test('svgLuzes: tem o fio e a largura pedida', () => {
  const s = svgLuzes(320);
  assert.match(s, /<path[^>]+class="fio"/);
  assert.match(s, /width="320"/);
});

test('svgLuzes: determinístico e com cores em ciclo', () => {
  assert.equal(svgLuzes(500), svgLuzes(500));
  assert.match(svgLuzes(320), /#ff5a4e/);
  assert.match(svgLuzes(320), /#5aa8ff/);
});

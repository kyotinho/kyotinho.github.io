import { test } from 'node:test';
import assert from 'node:assert/strict';
import { svgLuzes, svgPixel } from '../src/lib/natal.ts';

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

test('svgPixel: um rect por pixel com cor, escala no tamanho', () => {
  const s = svgPixel(['ab', '.a'], { a: '#f00', b: '#0f0' }, 4);
  assert.equal(conta(s, '<rect'), 3);
  assert.match(s, /width="8"/);
  assert.match(s, /height="8"/);
  assert.match(s, /shape-rendering="crispEdges"/);
});

test('svgPixel: caractere fora da paleta não desenha nada', () => {
  assert.equal(conta(svgPixel(['xyz'], { a: '#f00' }, 2), '<rect'), 0);
});

test('svgPixel: classe opcional por caractere (enfeites que piscam)', () => {
  const s = svgPixel(['ar'], { a: '#f00', r: '#00f' }, 1, { r: 'enfeite' });
  assert.equal(conta(s, 'class="enfeite"'), 1);
});

test('svgLuzes: fio com pathLength 1 (para ser desenhado da esquerda para a direita)', () => {
  assert.match(svgLuzes(320), /<path[^>]+class="fio"[^>]+pathLength="1"/);
});

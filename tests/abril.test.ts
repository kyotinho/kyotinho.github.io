import { test } from 'node:test';
import assert from 'node:assert/strict';
import { embaralhar, partes } from '../src/lib/abril.ts';

test('embaralhar nunca devolve a mesma ordem e mantém os elementos', () => {
  for (let i = 0; i < 100; i++) {
    const r = embaralhar([1, 2, 3], Math.random);
    assert.notDeepEqual(r, [1, 2, 3]);
    assert.deepEqual([...r].sort(), [1, 2, 3]);
  }
  assert.notDeepEqual(embaralhar(['a', 'b'], () => 0.99), ['a', 'b']);
  assert.deepEqual(embaralhar(['x'], Math.random), ['x']);
  assert.deepEqual(embaralhar([], Math.random), []);
});

test('partes divide por caractere, sem quebrar acentos nem chinês', () => {
  assert.equal(partes('Blog do Kioto').length, 13);
  assert.equal(partes('你好，黑客').length, 5);
  assert.deepEqual(partes('não'), ['n', 'ã', 'o']);
  assert.equal(partes('😀a').length, 2);
});
